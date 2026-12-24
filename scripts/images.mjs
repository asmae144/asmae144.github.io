/**
 * Responsive images. Reads the original files, never crops or recolours them,
 * and writes WebP versions to public/m plus a manifest (src/data/media.json).
 *
 *   node scripts/images.mjs "<folder Portfolio_Projects>" "<profile photo>" ["<folder with film stills>"]
 */
import sharp from 'sharp';
import { mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename, extname } from 'node:path';

const [root, portrait, stills] = process.argv.slice(2);
const out = 'public/m';
mkdirSync(out, { recursive: true });

const AI = 'AI in art/', BR = 'Branding/', PK = 'packaging/', PR = 'Print & Signage/', SO = 'Social Media & Posts/', UI = 'UI& UX Design/', XR = 'XR & Virtual Reality/';
const FILES = {
  'exu-1': AI + 'exuvie.jpeg', 'exu-2': AI + 'exuvie-p1.jpeg', 'exu-3': AI + 'exuvie-p10.jpg', 'exu-4': AI + 'exuvie-p11.jpg',
  'exu-5': AI + 'exuvie-p11.jpeg', 'exu-6': AI + 'exuvie-p15.jpg', 'exu-7': AI + 'exuvie-p16.jpg', 'exu-8': AI + 'exuvie-p17.jpg', 'exu-9': AI + 'exuvie-p18.jpg',
  'agro-wall': BR + 'AGRO_EXPORT1.jpeg', 'agro-logo': BR + 'AGRO_EXPORT2.jpeg', 'agro-line': BR + 'AGRO_EXPORT3.jpeg',
  'agro-key': BR + 'AGRO_EXPORT4.jpeg', 'agro-polo': BR + 'AGRO_EXPORT5.jpeg', 'agro-container': BR + 'AGRO_EXPORT6.jpeg',
  'full-1': BR + 'FULL_INDUSTRY_CHARTE_GRAPHIQUE.jpeg', 'gala-1': BR + 'GALA_CHARTE_GRAPHIQUE2.jpg', 'gala-2': BR + 'GALA_CHARTE_GRAPHIQUE.jpg',
  'rosella-1': BR + 'ROSELLA_Moodboard.jpeg', 'temara-1': BR + 'TEMATA_ENSEIGNE_CHARTE_GRAPHIQUE2.jpg', 'temara-2': BR + 'TEMATA_ENSEIGNE_CHARTE_GRAPHIQUE.jpg',
  'agro-pouch': PK + 'AGRO_EXPORT.png', 'agro-box': PK + 'BOITE_AGRO_EXPORT.png', 'gala-box': PK + 'BOITE_GALA.jpeg', 'strof-1': PK + 'carta-strof.png',
  'glam-range': PK + 'GLAMCHIC_PACK.png', 'glam-shampoo': PK + 'GLAMCHIC_SHAMPOING.jpg', 'jamila-1': PK + 'JAMILA_POP.png', 'glam-mask': PK + 'MASQUE_GLAMCHIC.png',
  'agro-poster': PR + 'AFFICHAGE PUBLICITAIRE — AGRO EXPORT.jpg', 'agro-card': PR + 'AGRO_EXPORT_CARTE.jpeg', 'agro-badge': PR + 'BADGE & SAC  — AGRO EXPORT.jpg',
  'belk-badge': PR + 'BADGES_ASSURANCE_BELKAHIA.jpeg', 'belk-billboard': PR + 'BILLBOARD — ASSURANCE BELKAHIA.jpeg', 'belk-kit': PR + 'KIT DE PAPETERIE — ASSURANCE BELKAHIA.jpeg',
  'induko-1': PR + 'BROCHURE COMMERCIALE — INDUKO AFRICA.jpeg', 'gala-cards': PR + 'CARTERIE — GALA.jpeg', 'gala-stationery': PR + "DÉCLINAISONS D'IDENTITÉ — GALA.jpeg",
  'gala-stickers': PR + 'STICKERS & ÉTIQUETTES — GALA.jpeg', 'agro-truck': PR + 'HABILLAGE_AGRO_EXPORT.jpg', 'agro-van': PR + 'HABILLAGE_AGRO_EXPORT2.jpg',
  'fixli-1': PR + 'LOGO_FIX_LI.jpg', 'agro-metro': PR + 'outdoor_AGRO EXPORT.jpg', 'agro-panel': PR + 'PANNEAU_AGRO_EXPORT.jpg', 'cards-1': PR + 'ROSELLA & INDUKO AFRICA.png', 'agro-totem': PR + 'TOTEM — AGRO EXPORT.jpg',
  'vox-1': SO + '2.png', 'cpm-360': SO + '3.jpeg', 'cpm-refresh': SO + '4.jpeg', 'cpm-f5': SO + '5.jpeg', 'cpm-8mars': SO + '6.jpeg', 'cpm-logos': SO + '7.jpeg', 'cpm-why': SO + '8.jpeg', 'agro-feed': SO + 'AGRO EXPORT.jpeg',
  'agro-mobile': UI + 'AGRO EXPORT_UI.jpeg', 'agro-web': UI + 'AGRO EXPORT_web.png', 'food-1': UI + 'FOODUP_UI.jpeg', 'food-2': UI + 'FOODUP_UI2.jpeg', 'food-3': UI + 'FOODUP_UI3.jpeg',
  'life-1': UI + 'LIFE_FLOW1.png', 'life-2': UI + 'LIFE_FLOW2.png', 'life-3': UI + 'LIFE_FLOW3.jpeg', 'life-4': UI + 'LIFE_FLOW4.jpeg',
  'temapp-1': UI + 'TÉMARA ENSEIGNE3.png', 'temapp-2': UI + 'TÉMARA ENSEIGNE2.png', 'temapp-3': UI + 'TÉMARA ENSEIGNE_UI.png', 'temapp-web': UI + 'TÉMARA ENSEIGNE_web.png',
  'ham-1': XR + 'HAMMAM_ESCAPE1.jpeg', 'ham-2': XR + 'HAMMAM_ESCAPE2.jpeg', 'ham-3': XR + 'HAMMAM_ESCAPE3.jpeg', 'ham-4': XR + 'HAMMAM_ESCAPE4.jpeg',
  'ham-5': XR + 'HAMMAM_ESCAPE5.jpeg', 'ham-6': XR + 'HAMMAM_ESCAPE6.jpeg', 'ham-7': XR + 'HAMMAM_ESCAPE7.jpeg', 'ham-8': XR + 'HAMMAM_ESCAPE8.jpeg',
};

const list = Object.entries(FILES).map(([id, f]) => [id, join(root, f)]);
list.push(['portrait', portrait]);
if (stills && existsSync(stills)) for (const f of readdirSync(stills)) list.push([basename(f, extname(f)), join(stills, f)]);

const missing = list.filter(([, f]) => !existsSync(f));
if (missing.length) { console.error('Missing originals:\n' + missing.map(m => m[1]).join('\n')); process.exit(1); }

const WIDTHS = [480, 900, 1500, 2400];
// Entries already prepared (for example film stills) are kept when their originals are not given.
const manifest = existsSync('src/data/media.json') ? JSON.parse(readFileSync('src/data/media.json', 'utf8')) : {};
let i = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (i < list.length) {
    const [id, file] = list[i++];
    const { width: w, height: h, hasAlpha } = await sharp(file).metadata();
    const ws = WIDTHS.filter(x => x < w * 0.92);
    if (w <= 2600) ws.push(w); else if (!ws.includes(2400)) ws.push(2400);
    for (const x of ws) await sharp(file).resize({ width: x, withoutEnlargement: true }).webp({ quality: x > 1000 ? 84 : 80, smartSubsample: true, effort: 4 }).toFile(join(out, `${id}-${x}.webp`));
    const st = await sharp(file).resize(1, 1).flatten({ background: '#ffffff' }).raw().toBuffer();
    manifest[id] = { w, h, s: ws, c: '#' + [...st.subarray(0, 3)].map(v => v.toString(16).padStart(2, '0')).join('') };
  }
}));
mkdirSync('src/data', { recursive: true });
writeFileSync('src/data/media.json', JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a < b ? -1 : 1)), null, 0).replace(/},/g, '},\n'));
console.log(`${list.length} images, ${Object.values(manifest).reduce((n, m) => n + m.s.length, 0)} files`);
