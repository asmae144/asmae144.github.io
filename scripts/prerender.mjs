// Writes one ready-to-read HTML page per address and language, plus sitemap and robots.
// SITE_URL (for example https://asmaebadaoui.com) adds absolute links for search engines and social networks:
//   edit site.config.json, or set the SITE_URL environment variable.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'

const site = (process.env.SITE_URL || JSON.parse(readFileSync('site.config.json', 'utf8')).url || '').replace(/\/$/, '')
const { render, allRoutes, metaFor, urlOf, src } = await import(pathToFileURL(join(process.cwd(), '.ssr/entry-server.js')).href)
const shell = readFileSync('dist/index.html', 'utf8')
// The two main fonts are requested first, so that text does not move when they arrive.
const fonts = readdirSync('dist/assets').filter((f) => /^(unbounded-latin-wght-normal|inter-latin-wght-normal)-.*\.woff2$/.test(f))
// The browser bar takes the ground of the theme: the two colours are read where they are written.
const css = readFileSync('src/styles/base.css', 'utf8'), named = (n) => css.match(new RegExp(`--${n}: (#[0-9a-f]{6})`))[1]
// Link previews: LinkedIn asks for JPG or PNG. Each cover is shown whole on the ground of the site, never cropped.
const shared = new Set()
const preview = (id) => { shared.add(id); return `/og/${id}.jpg` }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(route, url) {
  const m = metaFor(route), other = route.lang === 'fr' ? 'en' : 'fr'
  const abs = (p) => site + p
  const image = m.image ? preview(m.image) : '/og.jpg'
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:locale" content="${route.lang === 'fr' ? 'fr_FR' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${other === 'fr' ? 'fr_FR' : 'en_US'}" />`,
    `<meta property="og:image" content="${abs(image)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="theme-color" content="${named('espresso')}" data-light="${named('ivory')}" />`,
    ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`),
  ]
  if (route.name === 'notfound') head.push('<meta name="robots" content="noindex" />')
  else {
    if (site) head.push(`<link rel="canonical" href="${abs(url)}" />`, `<meta property="og:url" content="${abs(url)}" />`)
    for (const l of ['fr', 'en']) head.push(`<link rel="alternate" hreflang="${l}" href="${abs(urlOf(route, l))}" />`)
    head.push(`<link rel="alternate" hreflang="x-default" href="${abs(urlOf(route, 'fr'))}" />`)
  }
  if (route.name === 'home') head.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Asmae Badaoui', jobTitle: 'Interactive Designer', email: 'mailto:asmaeouss12@gmail.com', telephone: '+212673033448', sameAs: ['https://www.linkedin.com/in/asmae-badaoui-0b0b26256/'], address: { '@type': 'PostalAddress', addressLocality: 'Rabat', addressCountry: 'MA' }, knowsLanguage: ['ar', 'fr', 'en', 'tr'], ...(site && { url: site }) })}</script>`)
  return shell.replace('<html lang="fr"', `<html lang="${route.lang}"`).replace('<!--meta-->', head.join('\n    ')).replace('<!--app-->', () => render(url))
}
const save = (file, html) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html) }

const routes = allRoutes()
for (const r of routes) {
  const url = urlOf(r), html = page(r, url)
  save(join('dist', url, 'index.html'), html)
  // Also as "projets.html": GitHub Pages then answers at /projets directly, without a detour by /projets/
  if (url !== '/') save(join('dist', `${url}.html`), html)
}
save('dist/404.html', page({ name: 'notfound', lang: 'fr' }, '/404'))
save('dist/en/404.html', page({ name: 'notfound', lang: 'en' }, '/en/404'))

mkdirSync('dist/og', { recursive: true })
await Promise.all([...shared].map((id) => sharp(join('dist', src(id, 1200))).resize(1200, 630, { fit: 'contain', background: named('espresso') }).flatten({ background: named('espresso') }).jpeg({ quality: 84, mozjpeg: true }).toFile(`dist/og/${id}.jpg`)))

if (site) {
  const today = new Date().toISOString().slice(0, 10)
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${routes.map((r) => `<url><loc>${site}${urlOf(r)}</loc><lastmod>${today}</lastmod>${['fr', 'en'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site}${urlOf(r, l)}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`)
}
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
rmSync('.ssr', { recursive: true, force: true })
console.log(`${routes.length} pages + 404${site ? ' + sitemap' : ' (set the address in site.config.json to add canonical links and a sitemap)'}`)
