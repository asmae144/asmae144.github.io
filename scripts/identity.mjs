// Prepares everything that carries the identity outside the pages, from the original photo (which is never modified).
//   public/hero/photo.webp        the photo itself: same size, same colours, only a lighter file
//   public/hero/cut.webp          the same photo without its grey backdrop, for the arch of the home page
//   src/data/portrait.json       its lights and shadows, for the dots that appear on hover
//   public/og.jpg                 image shown when the site is shared
//   public/favicon.svg, icon-*.png, apple-touch-icon.png   the AB monogram
// Usage: node scripts/identity.mjs "<photo>"
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { cutout } from './cutout.mjs'

const BORDEAUX = '#4d0c12', CREAM = '#f6f3e4'
/** Same drawing as src/components/Mark.tsx */
const MARK = 'M4.500 90L42 10V59.500H60V69.500H42V90Z M42 10H69A19.500 19.500 0 0 1 77.780 46.920A22 22 0 0 1 71.500 90H62.800Z'

const photo = process.argv[2]
mkdirSync('public/hero', { recursive: true })
await sharp(photo).removeAlpha().webp({ quality: 95, effort: 6, smartSubsample: true }).toFile('public/hero/photo.webp')
await (await cutout(photo)).webp({ quality: 95, alphaQuality: 100, effort: 6, smartSubsample: true }).toFile('public/hero/cut.webp')

/* Dots: one sign per point, from 0 (no dot) to z (largest dot). Size follows the light; the studio backdrop is left empty. */
{
  const { data, info: { width: W, height: H } } = await sharp(photo).removeAlpha().raw().toBuffer({ resolveWithObject: true }), N = W * H
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const light = new Float32Array(N), colour = new Float32Array(N)
  for (let i = 0; i < N; i++) { const [r, g, b] = data.subarray(i * 3, i * 3 + 3); light[i] = (0.3 * r + 0.59 * g + 0.11 * b) / 255; colour[i] = (Math.max(r, g, b) - Math.min(r, g, b)) / 255 }
  const gauss = (a, k) => sharp(Buffer.from(a.map((v) => v * 255)), { raw: { width: W, height: H, channels: 1 } }).blur(k).extractChannel(0).raw().toBuffer()

  // The backdrop: the grey that can be reached from the edges of the photo, and the small gaps between the strands of hair
  const back = new Uint8Array(N), todo = []
  const add = (i) => { if (!back[i] && colour[i] < 0.075 && light[i] > 0.26 && light[i] < 0.86) { back[i] = 1; todo.push(i) } }
  for (let x = 0; x < W; x++) add(x)
  for (let y = 0; y < H; y++) { add(y * W); add(y * W + W - 1) }
  while (todo.length) { const i = todo.pop(), x = i % W; if (x) add(i - 1); if (x < W - 1) add(i + 1); if (i >= W) add(i - W); if (i < N - W) add(i + W) }
  for (let i = 0; i < W * Math.round(H * 0.62); i++) if (colour[i] < 0.05 && light[i] > 0.4 && light[i] < 0.8) back[i] = 1
  const rim = await gauss(back, 3), on = new Float32Array(N).map((_, i) => (rim[i] < 40 ? 1 : 0))

  /** Light around each pixel, the backdrop left out */
  const around = async (k) => { const [a, b] = await Promise.all([gauss(light.map((v, i) => v * on[i]), k), gauss(on, k)]); return (i) => (b[i] > 6 ? a[i] / b[i] : 0) }
  const [far, near, sheen] = await Promise.all([around(16), around(6), around(4)])
  const w = 128, h = Math.round((w * H) / W), c = W / w
  let r = ''
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const cx = (x + 0.5) * c, cy = (y + 0.5) * c, i = Math.min(H - 1, Math.floor(cy)) * W + Math.min(W - 1, Math.floor(cx))
    let l = 0, n = 0, m = 0
    for (let v = Math.max(0, Math.floor(cy - c * 0.6)); v <= Math.min(H - 1, cy + c * 0.6); v++) for (let u = Math.max(0, Math.floor(cx - c * 0.6)); u <= Math.min(W - 1, cx + c * 0.6); u++) { const k = v * W + u; m++; if (on[k]) { l += light[k]; n++ } }
    if (n < m * 0.55) { r += '0'; continue }
    // Skin: the light, with its details drawn out. Hair and jacket: fine dots that follow their sheen.
    l /= n
    const skin = 0.95 * Math.max(0, Math.min(1, (l + 0.6 * (l - far(i)) + 0.6 * (l - near(i)) - 0.14) / 0.9)) ** 0.95, dark = 0.14 + 0.235 * smooth(0.08, 0.19, sheen(i))
    r += Math.round(Math.max(skin, dark) * 35).toString(36)
  }
  writeFileSync('src/data/portrait.json', JSON.stringify({ w, h, r }) + '\n')
}

/* Sharing image: monogram on the left, the whole photo on the right */
const mark = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="330" height="295" viewBox="4.500 10 89.500 80"><path fill="${CREAM}" d="${MARK}"/></svg>`)
const right = await sharp(photo).removeAlpha().resize({ height: 630 }).toBuffer({ resolveWithObject: true })
await sharp({ create: { width: 1200, height: 630, channels: 3, background: BORDEAUX } }).composite([{ input: right.data, left: 1200 - right.info.width, top: 0 }, { input: mark, left: Math.round((1200 - right.info.width - 330) / 2), top: 168 }]).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile('public/og.jpg')

/* Icons: the ivory monogram on a bordeaux tile */
const tile = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="${BORDEAUX}" d="M0 0H100V100H0Z"/><path fill="${CREAM}" transform="translate(${pad} ${(100 - ((100 - 2 * pad) * 80) / 89.5) / 2}) scale(${(100 - 2 * pad) / 89.5}) translate(-4.500 -10)" d="${MARK}"/></svg>`
writeFileSync('public/favicon.svg', tile(9))
for (const [name, size, pad] of [['icon-48', 48, 9], ['icon-192', 192, 16], ['icon-512', 512, 16], ['apple-touch-icon', 180, 16]]) await sharp(Buffer.from(tile(pad)), { density: 600 }).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/${name}.png`)
console.log('identity ready')
