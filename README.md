# Asmae Badaoui, portfolio

A bilingual (French and English) portfolio: 31 case studies in 9 disciplines, 88 static pages.

## See it now, without installing anything

Double-click **`OPEN-SITE.cmd`**. The site opens in your browser; close the black window to stop it.

Opening `dist/index.html` directly will not work, because the pages need a web address.

## Put it online

The site is made for **GitHub Pages**, free and without a bank card. GitHub builds it and puts it online by itself (`.github/workflows/publish.yml`): build command `npm run build`, output folder `dist`.

1. Create an account on github.com. The user name becomes the address: `https://user-name.github.io`
2. Install GitHub Desktop (desktop.github.com) and sign in.
3. File > Add local repository, choose this folder, then "create a repository" and Create repository.
4. Publish repository. Name: `user-name.github.io`, exactly. Untick "Keep this code private".
5. On github.com, in the repository: Settings > Pages > Source: **GitHub Actions**.
6. Actions > Publish the site > Run workflow. The site is online when the mark turns green.

To update the site: change the files, then in GitHub Desktop write a few words, Commit to main, Push origin.

The site must sit at the root of its address, not in a subfolder (`https://user-name.github.io/portfolio/`): that is why the name in step 4 matters. The address is added to the canonical links, the link previews and the sitemap during publication.

On another host, copy the *contents* of `dist` to the root folder of the domain, after writing the address in `site.config.json` and running `npm run build`. The host must be able to send films in pieces (HTTP range requests), or they will not play on iPhone: Cloudflare Pages does not.

## Change the site

You need [Node.js](https://nodejs.org) 22.12 or later. In this folder:

```
npm install        installs the tools, once
npm run dev        opens a live version at http://localhost:5173
npm run build      checks the code and rebuilds dist
npm run preview    shows the rebuilt site at http://localhost:4173
```

| To change | Open |
| --- | --- |
| A case study | `src/data/projects/` : `motion.ts` (3D, AI, spots), `brand.ts` (branding, packaging), `paper.ts` (print, social), `screen.ts` (UI/UX, XR) |
| Menus, buttons, home page texts | `src/i18n.ts` |
| CV content, contact, skills | `src/data/profile.ts` |
| Names and texts of the nine disciplines | `src/data/disciplines.ts` |
| The colours of the site | the top of `src/styles/base.css`: the four colours, then what each one is for in the dark and in the light theme (the four colours are also in `scripts/identity.mjs` for the icons and in `public/site.webmanifest`) |
| The text sizes | `--h1`, `--h2`, `--h3`, `--p` and `--ui`, just below the colours |
| The monogram | `src/components/Mark.tsx`, and `scripts/identity.mjs` for the icons of the browser tab |
| The nine discipline icons | `src/components/Icon.tsx` |
| LinkedIn, e-mail and WhatsApp addresses | `contact` in `src/data/profile.ts` |
| Image descriptions for screen readers | `src/data/alts.ts` |
| Projects on the home page | `selected` in `src/data/projects/index.ts` |
| The CV files | Replace the PDFs in `public/cv/`, keeping their names |

Every text exists twice, side by side: `{ fr: '…', en: '…' }`.

### Add a visual

1. Put the original in its folder of `Portfolio_Projects` and add a line for it in `scripts/images.mjs`.
2. Run `node scripts/images.mjs "<Portfolio_Projects folder>" "<profile photo>"`. It writes lighter WebP copies to `public/m`. It never crops or recolours, and never touches the original.
3. Use the new name in a project, and describe the image in `src/data/alts.ts`.

`node scripts/identity.mjs "<profile photo>"` prepares the photo of the site, its cut-out for the arch of the home page (`scripts/cutout.mjs`) and the dots it shows on hover, the link preview image and the browser icons. The colours of the photo are never changed.

Films go in `public/v` as MP4 (H.264). GitHub refuses a file over 100 MB, and a published site over 1 GB.

## How it is organised

```
dist/          the finished site, ready to upload
public/        images (m), films (v), CVs, icons
src/data/      all content, in both languages
src/pages/     home, projects, discipline, case study, about, contact, 404
src/blocks/    the parts of a case study: film, storyboard, palette, prompt lab, noise map
src/components/ monogram, icons, contact links, card, image, full-screen viewer, photo with its circle, name, dotted passages, skills, message writer
src/app/       header, footer, page transition, cursor
src/lib/       address of each page, theme, entrances, magnetic buttons, scrolling
src/styles/    base, shell, home, pages, case
scripts/       images, portrait and browser icons, static pages, local servers
docs/          private notes, kept on this computer only
```

Built with React, TypeScript, Vite, GSAP and Lenis. Fonts: Unbounded and Inter, both under the SIL Open Font License. The site uses no analytics, no cookies and no outside service. It only remembers the chosen language and theme, on the visitor's own device.
