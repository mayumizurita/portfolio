// Same checks on both layouts. Run: npm run build && npm run check
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));
const base = 'http://localhost:4173/portfolio/';
const shots = process.env.SHOTS || 'evidence';
mkdirSync(shots, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
const results = [];
const rec = (v, name, ok, note = '') => { results.push({ v, name, ok, note }); };

const versions = { A: 'one-page.html', B: '' };
for (const [v, path] of Object.entries(versions)) {
  // Desktop
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base + path);
  await page.waitForSelector('h1');
  await page.screenshot({ path: `${shots}/version-${v.toLowerCase()}-desktop.png` });

  const text = await page.locator('body').innerText();
  rec(v, 'Intro names major, school and class year', /Business & Information Systems/.test(text) && /NJIT/.test(text) && /Class of 2029/.test(text));
  rec(v, 'Target role and Pace task shown', /Forward Deployed Engineer intern at Pace/.test(text) && /understand their operations/.test(text));

  // Find T-shirt case study, FixWise contribution and résumé from the home page.
  await page.getByRole('link', { name: 'Read the case study' }).first().click();
  await page.waitForTimeout(300);
  rec(v, 'T-shirt case study opens as its own page', /My part/i.test(await page.locator('main').innerText()) && !(await page.locator('#work-title').count()));
  await page.goto(base + path);
  await page.getByRole('link', { name: 'Read the case study' }).nth(1).click();
  await page.waitForTimeout(300);
  const fw = await page.locator('main').innerText();
  rec(v, 'FixWise labeled finished, shows my part and live site', /Finished/i.test(fw) && /15 repairs/.test(fw) && !/coming soon/i.test(fw) && (await page.locator('main a[href="https://mayumizurita.github.io/fixwise-car-repair-research/"]').count()) > 0);
  await page.goto(base + path);
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Résumé' }).click();
  await page.waitForTimeout(300);
  rec(v, 'Résumé reachable from navigation; no phone or email', /Work experience/i.test(await page.locator('main').innerText()) && !/201-687|@gmail/.test(await page.content()));

  if (v === 'B') {
    await page.goto(base + path);
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' }).click();
    await page.waitForTimeout(300);
    const h1 = await page.locator('h1').innerText();
    await page.getByRole('link', { name: 'Read the case study' }).nth(1).click();
    await page.waitForTimeout(300);
    rec(v, 'Header Projects opens a projects page; FixWise opens from it', h1 === 'Projects' && /FixWise/.test(await page.locator('h1').innerText()));
  }

  await page.goto(base + path);
  const ct = await page.locator('#contact-title').innerText();
  rec(v, 'Get in touch section links to LinkedIn and GitHub issues', ct === 'Get in touch.' && (await page.locator('.contact a[href*="linkedin.com"]').count()) === 1 && (await page.locator('.contact a[href$="/issues/new"]').count()) === 1);

  await page.goto(base + path);
  const cards = page.locator('.project-row');
  const n = await cards.count();
  let ok = n === 4;
  for (let i = 0; i < n; i++) {
    const c = cards.nth(i);
    ok = ok && (await c.getByRole('link', { name: 'View code' }).count()) === 1 && (await c.locator('.badge').count()) === 1 && (await c.locator('.tags li').count()) >= 2 && (await c.getByText(/Live site/).count()) === 1;
  }
  rec(v, 'Every project: status badge, who-did-what tags, Live site and View code', ok);
  for (const id of ['tshirt', 'fixwise', 'portfolio']) {
    await page.goto(base + path + '#/' + id);
    await page.waitForTimeout(300);
    const m = page.locator('main');
    const t = await m.innerText();
    const issues = await m.locator('a[href*="/issues/"]').count();
    rec(v, `${id} article: what I built, peer review issues, what changed, live and code`, /Peer review/i.test(t) && /What changed/i.test(t) && issues > 0 && (await m.getByRole('link', { name: 'View code' }).count()) === 1 && (await m.getByRole('link', { name: 'Live site' }).count()) >= 1);
  }
  await page.goto(base + path);
  await page.waitForTimeout(300);
  rec(v, 'Hero shows target role and links to this site’s code', /Forward Deployed Engineer intern at Pace/.test(await page.locator('.hero').innerText()) && (await page.locator('.hero .site-code a[href="https://github.com/mayumizurita/portfolio"]').count()) === 1 && (await page.locator('.hero-profiles a').count()) === 2);
  rec(v, 'Hero has LinkedIn and GitHub links', (await page.locator('.hero-profiles a[href*="linkedin.com"]').count()) === 1 && (await page.locator('.hero-profiles a[href="https://github.com/mayumizurita"]').count()) === 1);
  rec(v, 'Hero has Download résumé (PDF); skills strip shown', (await page.getByRole('link', { name: /Download résumé \(PDF\)/ }).count()) === 1 && /Tools I’ve used/i.test(await page.locator('.skills').innerText()));
  rec(v, 'Footer: name, year, LinkedIn and GitHub icons', /© 2026 Mayumi Zurita/.test(await page.locator('footer').innerText()) && (await page.locator('footer [aria-label="LinkedIn"]').count()) === 1 && (await page.locator('footer [aria-label="GitHub"]').count()) === 1);

  // Required links present.
  await page.goto(base + path);
  const hrefs = await page.$$eval('a', (as) => as.map((a) => a.href));
  const need = ['linkedin.com/in/mayumi-zurita-6a15633a8', 'github.com/mayumizurita', 'github.com/mayumizurita/is117brand_studio', 'github.com/mayumizurita/fixwise-car-repair-research', 'github.com/mayumizurita/portfolio', 'files/Mayumi-Zurita-Resume.pdf'];
  const missing = need.filter((n) => !hrefs.some((h) => h.includes(n)));
  rec(v, 'LinkedIn, GitHub, 3 repositories and résumé PDF linked', missing.length === 0, missing.join(', '));
  const pdf = await page.request.get(base + 'files/Mayumi-Zurita-Resume.pdf');
  rec(v, 'Résumé PDF loads', pdf.ok());

  // Keyboard: first Tab is the skip link, Enter moves focus to main.
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => document.activeElement.textContent);
  await page.keyboard.press('Enter');
  const after = await page.evaluate(() => document.activeElement.id);
  rec(v, 'Keyboard: skip link first, jumps to content', first === 'Skip to content' && after === 'main');
  let reached = 0;
  for (let i = 0; i < 40; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement.tagName === 'A')) reached++; }
  rec(v, 'Keyboard: Tab reaches links in order', reached >= 20, `${reached} links reached in 40 presses`);

  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  rec(v, 'Accessibility scan (axe WCAG 2.1 AA)', axe.violations.length === 0, axe.violations.map((x) => x.id).join(', '));
  rec(v, 'No page errors', errors.length === 0, errors.join('; '));
  await ctx.close();

  // Phone
  const pctx = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const phone = await pctx.newPage();
  await phone.goto(base + path);
  await phone.waitForSelector('h1');
  await phone.screenshot({ path: `${shots}/version-${v.toLowerCase()}-phone.png` });
  const wide = await phone.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  rec(v, 'Phone 375px: no sideways scrolling', !wide);
  const firstScreen = await phone.evaluate(() => document.querySelector('h1').getBoundingClientRect().bottom < window.innerHeight);
  rec(v, 'Phone: name and intro on first screen', firstScreen);
  await phone.getByRole('link', { name: 'Read the case study' }).nth(1).click();
  await phone.waitForTimeout(300);
  rec(v, 'Phone: FixWise code link visible in case study', await phone.getByRole('link', { name: 'View code' }).first().isVisible());
  if (v === 'B') await phone.screenshot({ path: `${shots}/version-b-case-phone.png`, fullPage: false });
  await pctx.close();
}
await browser.close();
server.kill();
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.v}  ${r.name}${r.note ? '  (' + r.note + ')' : ''}`);
process.exit(results.every((r) => r.ok) ? 0 : 1);
