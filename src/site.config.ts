// ─────────────────────────────────────────────────────────────────────────────
// EVERYTHING ABOUT YOU LIVES HERE. Fill in the fields marked TODO, then rebuild.
// Anything left empty is simply not shown (no empty links, no made-up text).
// Fields still in [square brackets] are placeholders and are listed as warnings
// when you run `npm run build`.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  // Your domain, no trailing slash (the /JarrarMajeed sub-path is set as `base` in astro.config.mjs). Used for og:image, canonical URLs,
  // sitemap.xml and robots.txt (social previews need an absolute URL).
  // If you deploy to GitHub Pages without a custom domain, this is
  // https://<github-username>.github.io
  url: 'https://hummus03.github.io',

  name: 'Majeed Jarrar',
  initials: 'MJ', // used in the favicon and the home og image
  role: '', // optional: leave empty to hide it
  intro:
    "I have a background in computer science, and these are a few of my projects. Outside of code, I enjoy watching and playing sports.",

  contact: {
    email: 'majeed.h.jarrar@gmail.com',
    linkedin: 'https://www.linkedin.com/in/majeed-jarrar/',
    // shown as a tap-to-call link; set to '' to hide it
    phone: { display: '(805) 400-8782', tel: '+18054008782' },
    github: 'https://github.com/hummus03', // from the project kits; confirm it is yours
    resume: '', // TODO optional: put resume.pdf in /public and set this to '/resume.pdf'
  },

  // Project order on the site. The first entries listed in `featured` are shown
  // large at the top of the home page; the rest appear as cards.
  order: ['touchline-takes', 'wildlens', 'orbital-tracker'],
  featured: ['touchline-takes', 'wildlens', 'orbital-tracker'],
} as const;

export const isPlaceholder = (v: string) => /^\[.*\]$/.test(v.trim());
