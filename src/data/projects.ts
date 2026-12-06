// All project text comes from each kit's PROJECT_FACTS.md, COPY.md and CREDITS.md.
// Don't add claims that aren't in those files.
//
// Strings in `html` fields are rendered as HTML (used for links and emphasis only).

export type Img = {
  /** path prefix: `${base}-${width}.jpg` is the file */
  base: string;
  widths: number[];
  /** natural pixel size of the original, for aspect ratio */
  w: number;
  h: number;
  alt: string;
  /** full-size file opened when the image is clicked */
  full?: string;
};

export type Video = {
  /** path without extension: `${src}.mp4`, `${src}.webm`, `${src}-poster.jpg` */
  src: string;
  w: number;
  h: number;
  label: string; // aria-label, from the kit's alt-text column
  caption?: string;
};

export type Link = { label: string; href: string; kind: 'live' | 'store' | 'code' };

export type ThemeColors = { accent: string; accentText: string; soft: string; ink: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  oneLiner: string;
  tags: string[];
  /** your part in the project; null until you confirm it */
  role: string | null;
  links: Link[];
  /** shown under the buttons when a link is deliberately missing */
  linkNote?: string;
  seo: { title: string; description: string; ogTitle: string; ogDescription: string; ogImageAlt: string };
  cardAlt: string;
  /** per-project accent colour and icon (light and dark values) */
  theme: { icon: 'ball' | 'planet' | 'leaf'; light: ThemeColors; dark: ThemeColors };
  overview: string[];
  mainVideo: Video;
  feature: { heading: string; intro: string; steps: string[]; video: Video };
  phone: { heading: string; text: string[]; video: Video };
  gallery: { desktop: Img[]; phone: Img[]; noteHtml?: string };
  features: { heading: string; items: { title: string; text: string }[] };
  pipeline?: { heading: string; intro: string; rows: { name: string; text: string; kind: string }[] };
  stats?: { heading: string; asOf: string; items: { value: string; label: string }[]; noteHtml: string };
  bullets?: { heading: string; items: string[] };
  stack: { group: string; items: string }[];
  credits: { heading: string; html: string[] };
};

const P = (slug: string) => `/projects/${slug}`;
const desk = [640, 1024, 1600];
const phone = [300, 600];

// ─────────────────────────────── Touchline Takes ───────────────────────────────
const TT = P('touchline-takes');
const touchline: Project = {
  slug: 'touchline-takes',
  theme: {
    icon: 'ball', // football
    light: { accent: '#7a1f31', accentText: '#ffffff', soft: '#f6e4e7', ink: '#6e1a2a' },
    dark: { accent: '#f2a7b5', accentText: '#1a0b0f', soft: '#3a1820', ink: '#f7c4ce' },
  },
  title: 'Touchline Takes',
  tagline: 'An AI football newsroom that checks every claim against its source.',
  oneLiner:
    'An AI football newsroom: eight agents write original takes, check every claim against its source, and a human approves each one.',
  tags: ['Python', 'LangGraph', 'Claude API', 'scikit-learn', 'Expo / React Native'],
  // From COPY.md. The kit asks you to confirm it.
  role: 'Designed and built the whole project: the agent pipeline, fact-checker, prediction model, website, iPhone app and deployment.',
  links: [
    { label: 'Live site', href: 'https://touchlinetakes.com/', kind: 'live' },
    { label: 'App Store', href: 'https://apps.apple.com/app/id6841189899', kind: 'store' },
    { label: 'Code', href: 'https://github.com/hummus03/Touchline-Takes', kind: 'code' },
  ],
  seo: {
    title: 'Touchline Takes: an AI football newsroom that checks every claim',
    description:
      'An AI football newsroom: eight agents write original takes, check every claim against its source, and a human approves each one.',
    ogTitle: 'Touchline Takes',
    ogDescription:
      'An AI football newsroom: eight agents write original takes, check every claim against its source, and a human approves each one.',
    ogImageAlt:
      'Touchline Takes: a match report on the website and the app\'s Latest screen, with the line "An AI football newsroom that checks every claim against its source."',
  },
  cardAlt:
    'Touchline Takes: a match report on the website and the app\'s Latest screen, with the line "An AI football newsroom that checks every claim against its source."',
  overview: [
    'Touchline Takes is a football news site and iPhone app run by a multi-agent pipeline. Twice a day it reads the news, has Claude write original takes that cite their evidence, checks every factual sentence against its source with a rule-based fact-checker, and sends each draft to a human editor as a pull request.',
    'A LangGraph pipeline of eight agents runs on GitHub Actions twice a day: it pulls the BBC Sport, Guardian and Sky Sports feeds, tags each story, retrieves related past coverage, predicts upcoming fixtures with a logistic-regression model, and has Claude Haiku write an original take from an evidence pack.',
  ],
  mainVideo: {
    src: `${TT}/video/walkthrough-desktop`,
    w: 1920,
    h: 1080,
    label:
      'Walkthrough of the Touchline Takes website: the home page, an article with its sources, the How we check page and a club page.',
    caption: 'Website tour: home, an article with its sources, How we check, Clubs and the Arsenal page.',
  },
  feature: {
    heading: 'Every claim cites its source',
    intro: 'Clicking the S1, ST1 and S2 markers in a match report jumps to and highlights each cited source.',
    steps: [
      '<b>Cite.</b> Every sentence with a name or a number must cite its evidence: a story, a form table, a fixture or a model prediction.',
      '<b>Check.</b> A rule-based fact-checker tests each claim: the names and numbers must be there, a score must match the result and the winner, and a statistic must belong to the right club. Unsupported lines are cut, and wrong facts send the draft back for a rewrite.',
      '<b>Show readers.</b> Every published take lists its sources, so a reader can click any marker and check the claim for themselves.',
    ],
    video: {
      src: `${TT}/video/feature-sources`,
      w: 1440,
      h: 900,
      label:
        'Clicking the source markers in a match report highlights the cited report or form table in the Sources and data list.',
    },
  },
  phone: {
    heading: 'iPhone app',
    text: [
      'Published takes also appear in an Expo iPhone app on the App Store, which reads the site\'s JSON feed and sends push alerts for followed clubs through Firebase topics, with no stored device tokens.',
      'The recording shows scrolling the Latest feed, opening a take, following Arsenal and Chelsea, and the My clubs feed. It is the app\'s own code exported for web and rendered at iPhone size in a browser, not filmed on a device. Push alerts aren\'t shown.',
    ],
    video: {
      src: `${TT}/video/tour-phone-app`,
      w: 780,
      h: 1688,
      label:
        'The iPhone app: scrolling the Latest feed, opening a take, following Arsenal and Chelsea, and the My clubs feed.',
    },
  },
  gallery: {
    desktop: [
      ['desktop-1-home', 'Website home page: a "Football takes, checked line by line" header, fact-checking numbers, the latest takes and upcoming fixtures with probability bars.'],
      ['desktop-2-article', 'A Brentford 2-2 Arsenal match report on the website, with source markers after each claim.'],
      ['desktop-3-sources', 'A match report with source markers, the "Touchline Take" verdict box and the Sources and data list.'],
      ['desktop-4-preview', "A Chelsea v Liverpool preview citing the fixture, the prediction model's probabilities and both clubs' form."],
      ['desktop-5-how-we-check', 'The How we check page with tiles for newsroom runs, drafts, published articles and fact-checking totals.'],
      ['desktop-6-club', 'The Arsenal club page listing its takes and an upcoming fixture with probabilities.'],
      ['desktop-7-home-dark', 'The website home page in dark mode.'],
    ].map(([n, alt]) => ({ base: `${TT}/img/${n}`, widths: desk, w: 3840, h: 2160, alt, full: `${TT}/full/${n}.jpg` })),
    phone: [
      ['phone-app-1-latest', 'App: the Latest tab with the Touchline Takes wordmark and a list of takes.'],
      ['phone-app-2-clubs', 'App: the Clubs tab with search and Premier League clubs, Arsenal and Chelsea starred.'],
      ['phone-app-3-my-clubs', 'App: My clubs showing takes about Arsenal and Chelsea.'],
      ['phone-app-4-article', 'App: the Brentford 2-2 Arsenal take with Follow buttons for both clubs.'],
      ['phone-app-5-sources', 'App: the verdict box and the Sources and data list at the end of a take.'],
    ].map(([n, alt]) => ({ base: `${TT}/img/${n}`, widths: phone, w: 780, h: 1688, alt, full: `${TT}/full/${n}.jpg` })),
  },
  features: {
    heading: 'Highlights',
    items: [
      { title: '8-agent pipeline', text: 'A LangGraph pipeline of eight agents; only the writer uses generative AI.' },
      { title: 'Citation-grounded fact-checking', text: 'Tests scores, winners and statistics, not just words.' },
      { title: 'Human in the loop', text: 'Every article is a GitHub pull request that a person approves; merging it publishes the article.' },
      { title: 'Free infrastructure', text: 'GitHub Actions and GitHub Pages; about $0.32 of Claude usage for the first 163 articles.' },
      { title: 'iPhone app', text: 'Expo (React Native) on the App Store, with push alerts through Firebase topics and no stored device tokens.' },
      { title: 'Tested', text: '207 offline tests; pylint 10/10.' },
    ],
  },
  pipeline: {
    heading: 'How it works',
    intro: 'A LangGraph StateGraph runs eight agents in order, with a conditional rewrite loop (at most 2 rewrites). Only the Writer makes model calls.',
    rows: [
      { name: 'Ingest', kind: 'Rules', text: "Pulls the BBC Sport, Guardian and Sky Sports RSS feeds; drops duplicates (same URL, or 80%+ TF-IDF similarity); sets aside live blogs, videos, newsletters, other sports and women's football." },
      { name: 'Classifier', kind: 'Rules', text: 'Tags league, clubs and topic using rules and a club directory.' },
      { name: 'Research', kind: 'Rules', text: "RAG over the newsroom's own archive of stored stories (TF-IDF vectors; Chroma locally, an in-memory store in the scheduled runs)." },
      { name: 'Analyst', kind: 'Machine learning', text: 'Win/draw/loss predictions: logistic regression on Elo difference and recent form, chronological train/test split.' },
      { name: 'Writer', kind: 'Generative AI', text: 'Claude Haiku 5.5 writes an original take from an evidence pack; every factual sentence cites an id.' },
      { name: 'Fact-checker', kind: 'Rules', text: 'Tests each claim against its cited evidence: names and numbers present, score and winner match, statistics tied to the right club, units match. Unsupported lines are cut; wrong facts send the draft back.' },
      { name: 'Editor', kind: 'Rules', text: 'Length, tone, a headline that names a club, a real opinion, and no 10-word run copied from a source.' },
      { name: 'Publisher', kind: 'Rules', text: 'Writes the article file and opens a GitHub pull request with its sources and a "Post to X" link.' },
    ],
  },
  stats: {
    heading: 'In production',
    asOf: 'As of 4 December 2026 (records since 11 November 2026)',
    items: [
      { value: '163', label: 'takes published' },
      { value: '2,083', label: 'factual claims checked' },
      { value: '437', label: 'unsupported claims caught' },
      { value: '~$0.002', label: 'Claude usage per published article' },
    ],
    noteHtml: 'These numbers change as the newsroom runs. See the live figures on the <a href="https://touchlinetakes.com/how-we-check/">How we check</a> page.',
  },
  stack: [
    { group: 'Newsroom', items: 'Python 3.13, LangGraph 1.2, Anthropic API (Claude Haiku 5.5), scikit-learn 1.9, pandas, SQLite, feedparser, ChromaDB' },
    { group: 'Website and hosting', items: 'Flask and Jinja templates rendered to a static site; GitHub Pages; GitHub Actions (newsroom at 07:23 and 19:23 UTC, deploy on merge); state on a git branch' },
    { group: 'iPhone app', items: 'Expo SDK 58, React Native 0.88, Expo Router, TypeScript; reads the JSON feed written by the site build; Firebase Cloud Messaging topics; built and submitted with EAS' },
    { group: 'Quality', items: '207 automated tests that run offline (no network or API keys); pylint 10/10; CI also typechecks the app' },
  ],
  credits: {
    heading: 'Credits and notes',
    html: [
      '<b>No photos.</b> Every image and video here is a screenshot or screen recording of the running project; no stock or third-party photos were used.',
      '<b>Not demo data.</b> The articles, clubs, fixtures and numbers in the captures are real Touchline Takes output, published on touchlinetakes.com and captured on 4–5 December 2026.',
      'The takes cite and link to reports by <b>BBC Sport</b>, <b>The Guardian</b> and <b>Sky Sports</b>; those reports and the headlines quoted as attribution belong to their publishers. Results and Bet365 odds: <b>Football-Data.co.uk</b>. Fixtures: <b>football-data.org</b>. Touchline Takes is independent and not affiliated with any club, league or news organisation.',
      'The website was captured from a production build served locally. The app captures are the Expo app\'s code exported for web at iPhone size in a browser, not a recording from a physical device. Videos are trimmed to remove loading time; the phone tour plays at 1.25× speed, and a small gold ring marks the pointer.',
      'Fonts in the captures: DM Sans (SIL Open Font License 1.1) and Yellowtail (Apache License 2.0).',
    ],
  },
};

// ─────────────────────────────── Orbital Tracker ───────────────────────────────
const OT = P('orbital-tracker');
const orbital: Project = {
  slug: 'orbital-tracker',
  theme: {
    icon: 'planet', // space
    light: { accent: '#4338ca', accentText: '#ffffff', soft: '#e6e7fb', ink: '#3730a3' },
    dark: { accent: '#a5b4fc', accentText: '#0d1030', soft: '#1f2350', ink: '#c7d2fe' },
  },
  title: 'Orbital Tracker',
  tagline: 'Where is the ISS right now, and when does it pass over you?',
  oneLiner:
    'A Flask app that tracks satellites from CelesTrak TLEs with SGP4, predicts passes over any location and charts recent launch outcomes.',
  tags: ['Python', 'Flask', 'Skyfield (SGP4)', 'Leaflet', 'Three.js'],
  role: null, // TODO: confirm whether you built it alone or with a team
  // No live demo yet: add one here once it's deployed. Never link to a placeholder.
  links: [{ label: 'Code', href: 'https://github.com/hummus03/Orbital-Tracker', kind: 'code' }],
  seo: {
    title: 'Orbital Tracker: live satellite tracking and pass prediction',
    description:
      'A Flask app that tracks satellites from CelesTrak TLEs with SGP4, predicts passes over any location and charts recent launch outcomes.',
    ogTitle: 'Orbital Tracker',
    ogDescription:
      'Live satellite tracking, pass prediction, 3D orbits and launch outcomes. Flask + Skyfield (SGP4), Leaflet, Three.js, Chart.js.',
    ogImageAlt: 'Orbital Tracker dashboard showing the ISS ground track on a world map and pass predictions for Greenwich.',
  },
  cardAlt: 'Orbital Tracker dashboard showing the ISS ground track on a world map and pass predictions for Greenwich.',
  overview: [
    "Orbital Tracker is a Python/Flask web app for following satellites. Search CelesTrak by name and it fetches the satellite's latest two-line element set (TLE), propagates it with the SGP4 model through Skyfield, and shows the live sub-satellite point, altitude and the age of the orbital data, plus one full orbit as a ground track on a Leaflet/OpenStreetMap map.",
    "The pass predictor takes any latitude and longitude and lists rise, peak and set times for the next 1–14 days above a chosen minimum elevation, then draws the best pass on the map. A Three.js page renders one revolution of the orbit in 3D, and a missions page aggregates recent launches from The Space Devs' Launch Library 2 into monthly outcome charts and a provider table.",
    'The backend is a small JSON API with in-memory caches for the rate-limited public data sources; the frontend is plain JavaScript with no build step.',
  ],
  mainVideo: {
    src: `${OT}/video/desktop-walkthrough`,
    w: 1920,
    h: 1080,
    label:
      'Walkthrough: searching for the ISS, predicting passes over Greenwich, rotating the 3D orbit and scrolling the launch outcome charts.',
    caption: 'Search, live position, pass prediction, 3D orbit and launch charts: a real recording of the production build.',
  },
  feature: {
    heading: 'Pass predictor',
    intro: 'Predicting ISS passes over Greenwich and drawing the best pass over London.',
    steps: [
      '<b>Find a satellite.</b> Search CelesTrak by name (here ISS (ZARYA), NORAD 25544) to see its live position, updated every minute, and its next orbit as a ground track.',
      '<b>Pick a place.</b> Enter any latitude and longitude (here the Royal Observatory Greenwich), a minimum elevation and 1–14 days.',
      '<b>Get the passes.</b> Rise, peak and set times with azimuths, from Skyfield\'s <code>find_events</code>. The best pass, the one with the highest maximum elevation, is drawn in orange on the map.',
    ],
    video: {
      src: `${OT}/video/feature-pass-predictor`,
      w: 1920,
      h: 1080,
      label:
        'Searching for ISS (ZARYA), seeing its live position and orbit, entering the Greenwich coordinates, predicting passes, and zooming into the orange ground track over London.',
    },
  },
  phone: {
    heading: 'On a phone',
    text: [
      'The same three pages at phone width: the tracker with pass results and map, the 3D orbit viewer, and the launch outcome charts on a 390 pixel wide screen.',
      'Mission tables scroll sideways on small screens instead of being clipped.',
    ],
    video: {
      src: `${OT}/video/phone-tour`,
      w: 780,
      h: 1688,
      label:
        'Phone tour: tracker with pass results and map, the 3D orbit viewer, and the launch outcome charts on a 390 pixel wide screen.',
    },
  },
  gallery: {
    desktop: (
      [
        ['desktop-01-tracker-live', 1080, 'Orbital Tracker dashboard: live ISS position readout beside a world map showing the ISS marker and its next orbit as a blue ground track.'],
        ['desktop-02-pass-predictor', 1080, 'Pass predictor results for an observer at the Royal Observatory Greenwich: a table of upcoming ISS passes and the best pass drawn as an orange ground track.'],
        ['desktop-03-pass-track-zoom', 1080, 'Map zoomed in on Western Europe showing the orange ground track of the highest ISS pass crossing over London, with the observer marked in green.'],
        ['desktop-04-orbit-3d', 1080, '3D orbit viewer: a dark-blue globe with one revolution of the ISS orbit drawn as a blue ring and the current position as a white dot.'],
        ['desktop-05-missions', 1080, 'Mission outcomes page: summary cards, a monthly stacked bar chart and a doughnut chart of launch outcomes for 2026 from Launch Library 2.'],
        ['desktop-06-missions-full', 1509, 'Full mission outcomes page including the top providers table and the table of recent launch failures with notes.'],
      ] as const
    ).map(([n, h, alt]) => ({ base: `${OT}/img/${n}`, widths: desk, w: 1920, h, alt, full: `${OT}/full/${n}.png` })),
    phone: [
      ['phone-01-tracker', 'Phone view of the tracker: search box, live ISS position readout and the pass predictor form with results.'],
      ['phone-02-map', 'Phone view of the map with the ISS orbit, the Greenwich pass track and the map key.'],
      ['phone-03-pass-table', 'Phone view of the pass prediction table listing ISS passes over Greenwich for the next 7 days.'],
      ['phone-04-orbit-3d', 'Phone view of the 3D orbit viewer with the ISS orbit around the globe and the TLE epoch status line.'],
      ['phone-05-missions', 'Phone view of the mission outcomes summary cards and the monthly bar chart.'],
      ['phone-06-missions-charts', 'Phone view of the monthly outcomes chart and the total-mix doughnut chart.'],
    ].map(([n, alt]) => ({ base: `${OT}/img/${n}`, widths: phone, w: 780, h: 1688, alt, full: `${OT}/full/${n}.png` })),
    noteHtml:
      'Map imagery © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Click any screenshot for the full-size original.',
  },
  features: {
    heading: 'Features',
    items: [
      { title: 'Live satellite position', text: 'SGP4 propagation via Skyfield; live (updates every minute), with the age of the orbital data and a warning when the TLE is more than 14 days old.' },
      { title: 'One-orbit ground track', text: 'One full orbital period drawn on a Leaflet/OpenStreetMap map, with tracks that cross ±180° longitude unwrapped.' },
      { title: 'Pass predictor', text: 'Rise, peak and set times with azimuths for any location, above a chosen minimum elevation, for the next 1–14 days.' },
      { title: 'Best-pass ground track', text: 'The pass with the highest maximum elevation, drawn in orange on the map.' },
      { title: 'Subsolar point', text: 'Where the Sun is at the zenith, from the JPL DE421 ephemeris.' },
      { title: '3D orbit viewer', text: 'One revolution of the orbit rendered in Three.js, computed when the page loads.' },
      { title: 'Launch outcome charts', text: 'Monthly success / failure charts and a provider table from Launch Library 2 (Chart.js).' },
      { title: 'Optional extras', text: 'Provider filter and longer windows on the missions page, browser geolocation, and custom TLEs in the 3D viewer.' },
    ],
  },
  bullets: {
    heading: 'What I built and learned',
    // TODO: from COPY.md ("edit to match your experience"). Check these are accurate for you.
    items: [
      "Built a Flask JSON API around Skyfield's SGP4 propagation: live position, ground tracks, 3D orbit samples and pass events.",
      "Predicted satellite passes for any observer with Skyfield's find_events, and drew the best pass as a ground track.",
      'Handled real-world data issues: stale TLEs (age warning), ground tracks crossing the antimeridian, rate-limited and flaky public APIs (caching and retries).',
      'Visualised the same orbit three ways: a Leaflet map, a Three.js scene and Chart.js launch statistics.',
    ],
  },
  stack: [
    { group: 'Backend', items: 'Python 3, Flask 3, requests, Skyfield 1.55 (sgp4), gunicorn' },
    { group: 'Frontend', items: 'Server-rendered HTML with vanilla JavaScript and CSS, no build step; Leaflet 1.9.4 with OpenStreetMap tiles; Three.js 0.160.0 with OrbitControls; Chart.js 4.4.1' },
    { group: 'Data sources', items: 'CelesTrak GP data (TLE format), Launch Library 2 (The Space Devs), JPL DE421 ephemeris, OpenStreetMap tiles. All public and keyless.' },
  ],
  credits: {
    heading: 'Credits and notes',
    html: [
      '<b>No photos.</b> Every image and video is a screen capture of Orbital Tracker running locally in production mode on 4 December 2026 (UTC).',
      '<b>Demo data.</b> The inputs were chosen for the recordings: the ISS (ZARYA), NORAD 25544, and an observer at the Royal Observatory Greenwich, a public landmark. There are no user accounts or personal data in the app. The values on screen (positions, pass times, launch counts) are real public data as fetched on 4 December 2026 and will differ when the app runs again. The launch figures are Launch Library\'s numbers for that day, not metrics about this app.',
      'Map imagery © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Orbital elements from <a href="https://celestrak.org/">CelesTrak</a>. Launch records from Launch Library 2 by <a href="https://thespacedevs.com">The Space Devs</a>. Sun position from the JPL DE421 ephemeris (NASA JPL) via Skyfield.',
      'The white dot in the desktop videos is a pointer overlay added during capture; it is not part of the app. Network wait time was cut from the videos; no frames were added or reordered.',
    ],
  },
};

// ─────────────────────────────── WildLens ───────────────────────────────
const WL = P('wildlens');
const wildlens: Project = {
  slug: 'wildlens',
  theme: {
    icon: 'leaf', // nature
    light: { accent: '#2f6b4f', accentText: '#ffffff', soft: '#e2efe7', ink: '#245a41' },
    dark: { accent: '#8fd1ae', accentText: '#0b1f15', soft: '#173326', ink: '#b4e3c9' },
  },
  title: 'WildLens',
  tagline: 'Every sighting finds its place on the map.',
  oneLiner:
    'A full-stack app where wildlife photos pin themselves to a shared map using their GPS metadata, with an optional ML check that keeps non-wildlife photos off the map.',
  tags: ['Next.js', 'TypeScript', 'Prisma', 'Google Maps API', 'Tailwind CSS'],
  role: null, // TODO: confirm whether you built it alone or with a team
  // There is no live demo; the recordings are the demo.
  links: [{ label: 'Code', href: 'https://github.com/hummus03/wildlens', kind: 'code' }],
  seo: {
    title: 'WildLens: community wildlife mapping',
    description:
      'A full-stack app where wildlife photos pin themselves to a shared map using their GPS metadata, with an optional ML check that keeps non-wildlife photos off the map.',
    ogTitle: 'WildLens: community wildlife mapping',
    ogDescription:
      'Upload a wildlife photo and its GPS metadata pins it to a shared map. Next.js, TypeScript, Prisma, Google Maps.',
    ogImageAlt: 'WildLens: Every sighting finds its place on the map. The sightings map and the feed on a phone.',
  },
  cardAlt: 'WildLens project card: the sightings map on desktop and the feed on a phone.',
  overview: [
    'WildLens turns the photos people already take into a shared, living field guide. Instead of dropping pins by hand, users upload a photo and the app reads the location straight from its EXIF metadata, including iPhone HEIC files. An optional Flask-based image classifier can screen posts before they go live, so the map stays full of foxes and herons, not selfies and screenshots.',
    'Sightings show up on a Google Maps view with species and time-window filters (last 24 hours, 7 days, 30 days) and in a community feed, where every post has its own page for likes and comments. Tap any sighting to get directions to the spot.',
    "It's built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma over SQLite, and NextAuth credentials auth. The ML service is pluggable: Next.js API routes proxy to Flask, and the app keeps working when the model isn't running.",
  ],
  mainVideo: {
    src: `${WL}/video/explore-map-and-feed`,
    w: 1280,
    h: 800,
    label: 'WildLens walkthrough: filtering the sightings map, opening a sighting, and browsing the community feed',
    caption: 'Filtering the map, opening a sighting, browsing the feed and a post page.',
  },
  feature: {
    heading: 'Post a sighting',
    intro: "The photo's GPS location fills in automatically.",
    steps: [
      '<b>Choose a photo.</b> WildLens reads its GPS coordinates straight from the EXIF metadata, including iPhone HEIC files. When a photo has no location, the form shows step-by-step help.',
      '<b>Add a caption and species</b> from a catalog of about 90 animals.',
      '<b>Publish.</b> The sighting appears at the top of the feed and as a pin on the map.',
    ],
    video: {
      src: `${WL}/video/post-a-sighting`,
      w: 1280,
      h: 800,
      label: "Posting a sighting in WildLens: the photo's GPS location fills in automatically",
    },
  },
  phone: {
    heading: 'On a phone',
    text: ['A phone layout with bottom navigation: the feed, a sighting page and the map.'],
    video: {
      src: `${WL}/video/mobile-tour`,
      w: 390,
      h: 664,
      label: 'WildLens on a phone: feed, sighting page and map',
    },
  },
  gallery: {
    desktop: (
      [
        ['map-sighting', 1200, 'Sightings map with a great horned owl sighting open'],
        ['map', 1200, 'Sightings map with species and time filters'],
        ['feed', 1200, 'Community feed showing recent wildlife sightings'],
        ['post', 1200, 'Sighting page with likes and comments'],
        ['new-post', 1396, 'New post form with latitude and longitude read from the photo'],
        ['profile', 1200, "Profile page with the user's sightings"],
      ] as const
    ).map(([n, h, alt]) => ({ base: `${WL}/img/${n}`, widths: desk, w: 1920, h, alt, full: `${WL}/full/${n}.jpg` })),
    phone: [
      ['phone-feed', 'WildLens feed on a phone'],
      ['phone-map', 'WildLens map on a phone'],
      ['phone-post', 'WildLens sighting page on a phone'],
    ].map(([n, alt]) => ({ base: `${WL}/img/${n}`, widths: phone, w: 780, h: 1328, alt, full: `${WL}/full/${n}.jpg` })),
    noteHtml: 'Wildlife photos from iNaturalist; see the photo credits below. Map data © Google.',
  },
  features: {
    heading: 'Features',
    items: [
      { title: 'Live sightings map', text: 'Google Maps with a custom marker for every post; clicking one opens the photo, species, poster and time.' },
      { title: 'Species and time filters', text: 'Last 24 hours, 7 days, 30 days, or all time.' },
      { title: 'Automatic GPS', text: 'Location is read from photo EXIF data (JPEG and HEIC) with exifr.' },
      { title: 'Optional ML wildlife check', text: "A Flask classifier, proxied through /api/ml/*, can block photos that aren't wildlife. Not shown in the recordings." },
      { title: 'Community feed', text: 'Likes and comments on every sighting.' },
      { title: 'Directions', text: 'Route from where you are to any sighting.' },
      { title: 'Accounts and profiles', text: 'NextAuth credentials with bcrypt and avatar uploads.' },
    ],
  },
  bullets: {
    heading: 'Engineering highlights',
    items: [
      'A relational data model in Prisma (users, posts, species, comments, likes as a many-to-many relation) behind REST endpoints.',
      'Location metadata extracted from photos in the browser, including the HEIC format iPhones use, so users never drop pins by hand.',
      'The ML check designed as a pluggable service behind an API proxy, with a fallback so the core app never depends on it.',
      'Production-only bugs fixed: authentication redirects that broke rendering, and uploads that returned 404 under next start. Uploads are now served through a validated API route that blocks path traversal and accepts only image types.',
    ],
  },
  stack: [
    { group: 'Frontend', items: 'Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Radix UI primitives, lucide icons' },
    { group: 'Backend', items: 'Next.js API routes (REST): posts, users, profiles, species, uploads, auth, ML proxy, status' },
    { group: 'Data and auth', items: 'Prisma ORM over SQLite (5 models); NextAuth credentials provider with bcrypt' },
    { group: 'Maps and geodata', items: 'Google Maps JavaScript API (@react-google-maps/api); exifr for GPS from JPEG and HEIC' },
    { group: 'ML (optional)', items: 'API routes proxy to a separate Flask image classifier; the app keeps working when it is offline' },
  ],
  credits: {
    heading: 'Photo credits',
    html: [
      'The wildlife photos in the screenshots and videos are from iNaturalist:',
      `<ul class="credit-list">
<li>Gray fox: iNaturalist observation <a href="https://www.inaturalist.org/observations/119372267">119372267</a>, CC0</li>
<li>California ground squirrel: © Skyler K, <a href="https://www.inaturalist.org/observations/292980807">iNaturalist</a>, CC BY</li>
<li>Great horned owl: © zr217, <a href="https://www.inaturalist.org/observations/280448060">iNaturalist</a>, CC BY</li>
<li>Mule deer: © Hawk T., <a href="https://www.inaturalist.org/observations/105755435">iNaturalist</a>, CC BY</li>
<li>Mallard ducklings: © Nicole, <a href="https://www.inaturalist.org/observations/145138965">iNaturalist</a>, CC BY</li>
<li>Anna's hummingbird: © Hawk T., <a href="https://www.inaturalist.org/observations/105821443">iNaturalist</a>, CC BY</li>
<li>Monarch: iNaturalist observation <a href="https://www.inaturalist.org/observations/17954220">17954220</a>, CC0</li>
<li>Raccoon: © Hawk T., <a href="https://www.inaturalist.org/observations/135637531">iNaturalist</a>, CC BY</li>
<li>Pond turtle: iNaturalist observation <a href="https://www.inaturalist.org/observations/176211036">176211036</a>, CC0</li>
<li>Desert cottontail: © Hawk T., <a href="https://www.inaturalist.org/observations/110714268">iNaturalist</a>, CC BY</li>
<li>Coyote: © Millie Basden, <a href="https://www.inaturalist.org/observations/253326509">iNaturalist</a>, CC BY</li>
<li>Great blue heron: © Hawk T., <a href="https://www.inaturalist.org/observations/141873111">iNaturalist</a>, CC BY</li>
<li>Acorn woodpeckers: iNaturalist observation <a href="https://www.inaturalist.org/observations/383734244">383734244</a>, CC0</li>
</ul>`,
      '<em>Photos are resized from the originals. The usernames, captions, likes and comments are demo data created for these recordings; map data © Google.</em>',
      "The recordings were made with the ML service off, so the classifier isn't shown.",
    ],
  },
};

const all: Record<string, Project> = {
  'touchline-takes': touchline,
  'orbital-tracker': orbital,
  wildlens,
};

import { site } from '../site.config';
export const projects: Project[] = site.order.map((s) => all[s]);
export const getProject = (slug: string) => all[slug];

/** inline style that sets a project's theme variables (see .themed in global.css) */
export const themeStyle = (p: Project) => {
  const { light: l, dark: d } = p.theme;
  return `--pl-accent:${l.accent};--pl-accent-text:${l.accentText};--pl-soft:${l.soft};--pl-ink:${l.ink};` +
    `--pd-accent:${d.accent};--pd-accent-text:${d.accentText};--pd-soft:${d.soft};--pd-ink:${d.ink}`;
};
