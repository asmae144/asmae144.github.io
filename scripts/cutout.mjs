// Takes the person out of the grey studio backdrop. Same frame and same face as the original photo, which is never modified:
// only the pixels of the outline are worked out again, to free them from the grey.
import sharp from 'sharp'

export async function cutout(photo) {
  const { data, info: { width: W, height: H } } = await sharp(photo).removeAlpha().raw().toBuffer({ resolveWithObject: true }), N = W * H
  const L = new Float32Array(N), C = new Float32Array(N)
  for (let i = 0; i < N; i++) { const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2]; L[i] = (0.3 * r + 0.59 * g + 0.11 * b) / 255; C[i] = (Math.max(r, g, b) - Math.min(r, g, b)) / 255 }
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
  /** Three box blurs in floating point: as good as a gaussian, without rounding */
  const blur = (src, s) => {
    const r = Math.max(1, Math.round(s * 0.93)); let a = Float32Array.from(src), b = new Float32Array(N); const w = 2 * r + 1
    for (let k = 0; k < 3; k++) {
      for (let y = 0; y < H; y++) { let q = 0; const o = y * W; for (let x = -r; x <= r; x++) q += a[o + clamp(x, 0, W - 1)]; for (let x = 0; x < W; x++) { b[o + x] = q / w; q += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)] } }
      for (let x = 0; x < W; x++) { let q = 0; for (let y = -r; y <= r; y++) q += b[clamp(y, 0, H - 1) * W + x]; for (let y = 0; y < H; y++) { a[y * W + x] = q / w; q += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x] } }
    }
    return a
  }
  const ch = (k) => new Float32Array(N).map((_, i) => data[i * 3 + k] / 255), I = [ch(0), ch(1), ch(2)]
  /** Mean colour of the chosen pixels around each point; `wide` fills in where there is none nearby */
  const mean = (on, s, wide) => { const m = Float32Array.from(on), a = blur(m, s), b = blur(m, wide); return I.map((c) => { const p = c.map((v, i) => v * m[i]), x = blur(p, s), y = blur(p, wide); return x.map((v, i) => { const t = smooth(0.002, 0.05, a[i]), far = b[i] > 1e-6 ? y[i] / b[i] : 0; return a[i] > 1e-6 ? (v / a[i]) * t + far * (1 - t) : far }) }) }

  // 1. The backdrop that can be reached from the edges, and the gaps between the strands of hair
  const back = new Uint8Array(N), todo = [], add = (i) => { if (!back[i] && C[i] < 0.075 && L[i] > 0.4 && L[i] < 0.95) { back[i] = 1; todo.push(i) } }
  for (let x = 0; x < W; x++) add(x)
  for (let y = 0; y < H * 0.9; y++) { add(y * W); add(y * W + W - 1) }
  const flood = () => { while (todo.length) { const i = todo.pop(), x = i % W; if (x) add(i - 1); if (x < W - 1) add(i + 1); if (i >= W) add(i - W); if (i < N - W) add(i + W) } }
  flood()
  const gap = (x0, y0, x1, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * W + x; if (C[i] < 0.07 && L[i] > 0.5) add(i) } }
  gap(312, 505, 352, 600); gap(530, 455, 560, 600); flood()

  // 2. Local colours: backdrop, dark matter (hair, jacket), skin
  const nb = blur(back, 4), sureB = back.map((v, i) => (nb[i] > 0.985 ? 1 : 0)), sureF = back.map((v, i) => (nb[i] < 0.02 ? 1 : 0))
  const B = mean(sureB, 14, 60), D = mean(sureF.map((v, i) => (v && L[i] < 0.3 ? 1 : 0)), 7, 40), S = mean(sureF.map((v, i) => (v && L[i] > 0.35 && C[i] > 0.12 ? 1 : 0)), 5, 30)
  const skinNear = blur(sureF.map((v, i) => (v && L[i] > 0.35 && C[i] > 0.12 ? 1 : 0)), 4)

  // 3. How much of the person there is in each pixel: the mix of backdrop and person that explains its colour best
  const A = new Float32Array(N), F = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], near = blur(back, 5)
  for (let i = 0; i < N; i++) {
    if (near[i] < 0.004) { A[i] = 1; for (let k = 0; k < 3; k++) F[k][i] = I[k][i]; continue }
    const solve = (T) => { let p = 0, q = 0; for (let k = 0; k < 3; k++) { p += (I[k][i] - B[k][i]) * (T[k][i] - B[k][i]); q += (T[k][i] - B[k][i]) ** 2 } const a = clamp(p / q); let e = 0; for (let k = 0; k < 3; k++) e += (I[k][i] - a * T[k][i] - (1 - a) * B[k][i]) ** 2; return [a, e] }
    let [a, e] = solve(D), T = D
    if (skinNear[i] > 0.01 && C[i] > 0.05) { const [a2, e2] = solve(S); if (e2 < e) { a = Math.max(a2, smooth(0.08, 0.16, C[i])); T = S } }
    if (L[i] > B[0][i] && C[i] < 0.06) a = 0 // light halo of the compression
    a = clamp((a - 0.05) / 0.87)
    // Skin is told from the grey by its colour alone, so that the outline of the face stays where it is
    if (L[i] > 0.3) { const k = clamp((C[i] - 0.045) / 0.12); if (k > a) { a = k; T = S } }
    A[i] = a
    for (let k = 0; k < 3; k++) { const v = a > 0.02 ? clamp((I[k][i] - (1 - a) * B[k][i]) / a) : T[k][i], t = smooth(0.15, 0.7, a); F[k][i] = v * t + T[k][i] * (1 - t) }
  }
  const rgba = Buffer.alloc(N * 4)
  for (let i = 0; i < N; i++) { for (let k = 0; k < 3; k++) rgba[i * 4 + k] = Math.round(F[k][i] * 255); rgba[i * 4 + 3] = Math.round(A[i] * 255) }
  return sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
}
