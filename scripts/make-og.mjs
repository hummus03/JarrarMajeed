// Renders public/og-image.jpg (home page social preview, 1200x630) and the PNG favicons
// from src/site.config.ts. Re-run after you change your name or role: `npm run og`.
// Needs Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfgSrc = readFileSync(path.join(root, 'src/site.config.ts'), 'utf8');
const pick = (k) => (cfgSrc.match(new RegExp(`\\b${k}:\\s*'([^']*)'`)) || [])[1] ?? '';
const name = pick('name'), role = pick('role') || 'Projects', initials = pick('initials');
const order = [...cfgSrc.matchAll(/order:\s*\[([^\]]*)\]/g)][0][1].match(/'([^']+)'/g).map((s) => s.slice(1, -1));
const titles = { 'touchline-takes': 'Touchline Takes', 'orbital-tracker': 'Orbital Tracker', wildlens: 'WildLens' };

let playwright;
try { playwright = await import('playwright'); }
catch { playwright = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright'); }
const browser = await playwright.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(root, 'og/home.html')).href);
await page.evaluate(({ name, role, initials, cards }) => {
  document.getElementById('name').textContent = name;
  document.getElementById('role').textContent = role;
  document.getElementById('ini').textContent = initials;
  document.getElementById('cards').innerHTML = cards
    .map((c) => `<div class="card"><img src="${c.img}" alt=""></div>`).join('');
}, {
  name, role, initials,
  cards: order.map((s) => ({ title: titles[s] ?? s, img: pathToFileURL(path.join(root, `public/projects/${s}/img/card-600.jpg`)).href })),
});
await page.evaluate(() => document.fonts.ready);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: path.join(root, 'public/og-image.jpg'), type: 'jpeg', quality: 85 });

// Favicons (PNG fallbacks for the SVG one)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2b55c9"/><text x="32" y="42" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="28" font-weight="700" fill="#fff">${initials.slice(0, 2)}</text></svg>`;
for (const [file, size, rx] of [['favicon-32.png', 32, true], ['apple-touch-icon.png', 180, false]]) {
  const p = await browser.newPage({ viewport: { width: size, height: size } });
  const s = rx ? svg : svg.replace('rx="14"', 'rx="0"');
  await p.setContent(`<style>@font-face{font-family:'DM Sans';src:url('${pathToFileURL(path.join(root, 'public/fonts/dm-sans-latin.woff2')).href}')}html,body{margin:0;background:transparent}</style>${s.replace('<svg ', `<svg width="${size}" height="${size}" `)}`);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(100);
  await p.screenshot({ path: path.join(root, 'public', file), omitBackground: true });
}
await browser.close();
console.log(`Wrote public/og-image.jpg (${name} · ${role}) and favicons.`);
