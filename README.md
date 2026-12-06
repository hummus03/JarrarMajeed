# Portfolio site

Live at **https://hummus03.github.io/JarrarMajeed/** (served from this repo, so `base` in
`astro.config.mjs` is `/JarrarMajeed`).

Static site built with [Astro](https://astro.build). No client framework; the only JavaScript is a
small inline script for the theme toggle and for starting videos when they scroll into view.

## Fill in first

Everything about you is in **`src/site.config.ts`**: domain, name, initials, role, intro, email,
LinkedIn, resume, project order and featured projects. Then run `npm run og` to regenerate the home
page's social image (`public/og-image.jpg`) and the PNG favicons with your name.

Project text lives in **`src/data/projects.ts`**, taken from each kit's PROJECT_FACTS.md, COPY.md and
CREDITS.md. Look for `TODO` comments: team/solo role, and Code links once repos are public.

## Commands

| Command | What it does |
|---|---|
| `npm install` | install Astro |
| `npm run dev` | local dev server at http://localhost:4321 |
| `npm run build` | build to `dist/` (warns if name/role/intro are still placeholders) |
| `npm run preview` | serve the built `dist/` locally |
| `npm run og` | re-render `public/og-image.jpg` + favicons (needs Playwright) |
| `npm run media -- <kits-folder>` | re-copy media from the unzipped kits (needs ImageMagick) |

## Layout

```
src/site.config.ts          your details (edit this)
src/data/projects.ts        all project text, links, alt text, credits
src/layouts/Base.astro      <head> meta/OG tags, header, footer, theme + video script
src/components/             Video, Img, ProjectCard, LinkButtons
src/pages/index.astro       home page
src/pages/projects/[slug].astro   one page per project
src/pages/sitemap.xml.ts, robots.txt.ts, favicon.svg.ts
src/styles/global.css       the design system (tokens, buttons, tags, cards, frames)
public/projects/<slug>/     og-image.jpg, card-square.jpg, video/, img/ (resized), full/ (originals)
```

## Deploy (GitHub Pages, free)

1. Create a repo. For `https://<user>.github.io` name it `<user>.github.io`; any other name serves at
   `https://<user>.github.io/<repo>/` and then you must set `base: '/<repo>'` in `astro.config.mjs`.
2. Push this folder to the `main` branch.
3. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow in
   `.github/workflows/deploy.yml` builds and publishes on every push.
4. Custom domain (optional): Settings → Pages → Custom domain, add the DNS records GitHub shows, tick
   "Enforce HTTPS", and set `url` in `src/site.config.ts` to the domain.

Netlify / Vercel alternative: import the repo; build command `npm run build`, output folder `dist`.
