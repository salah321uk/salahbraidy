/**
 * Generates the brand assets from public/favicon.svg and site.ts (Node 22.18+):
 *   public/images/logo.svg, public/site.webmanifest
 *   public/images/og-image.png   (1200×630 social sharing image)
 *   public/favicon-32x32.png, public/apple-touch-icon.png,
 *   public/icon-192.png, public/icon-512.png
 *   public/cv/salah-breidi-cv.pdf (DEMO placeholder CV)
 *
 * Only needed if you change the name/title/colours. Run:
 *   npm install --no-save playwright && npx playwright install chromium
 *   node scripts/generate-assets.mjs --brand-only
 * Omit --brand-only only if the demo CV should also be regenerated.
 */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { brand, nav, person } from '../src/content/site.ts';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = (p) => join(root, 'public', p);
const mark = readFileSync(pub('favicon.svg'), 'utf8').trim();
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 64" role="img" aria-label="${brand}, ${nav.specialty}">
  ${mark.replace('<svg ', '<svg width="64" height="64" ')}
  <text x="74" y="36" textLength="190" lengthAdjust="spacingAndGlyphs" font-family="Georgia, serif" font-size="34" font-weight="bold" letter-spacing="-1" fill="#10263a">${brand}</text>
  <text x="76" y="55" textLength="182" lengthAdjust="spacingAndGlyphs" font-family="Arial, sans-serif" font-size="12" font-weight="bold" letter-spacing="1.8" fill="#805924">${nav.specialty.toUpperCase()}</text>
</svg>\n`;

// Embed the self-hosted fonts as data URIs so rendering matches the site
const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(join(root, 'node_modules', pkg, 'files', file)).toString('base64')}`;
const fontCss = `
@font-face{font-family:'Serif';font-weight:200 900;src:url(${font('@fontsource-variable/source-serif-4', 'source-serif-4-latin-wght-normal.woff2')}) format('woff2');}
@font-face{font-family:'Sans';font-weight:100 900;src:url(${font('@fontsource-variable/inter', 'inter-latin-wght-normal.woff2')}) format('woff2');}
*{margin:0;box-sizing:border-box}
`;

const pattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='104' viewBox='0 0 120 104'%3E%3Cg fill='none' stroke='%23ad8348' stroke-width='1' stroke-opacity='0.35'%3E%3Cpath d='M30 2l26 15v30L30 62 4 47V17z'/%3E%3Cpath d='M56 47l26 15M82 62l26-15v-30M82 62v30'/%3E%3C/g%3E%3Cg fill='%23ad8348' fill-opacity='0.45'%3E%3Ccircle cx='30' cy='2' r='2'/%3E%3Ccircle cx='56' cy='47' r='2'/%3E%3Ccircle cx='82' cy='62' r='2'/%3E%3Ccircle cx='108' cy='17' r='2'/%3E%3C/g%3E%3C/svg%3E")`;

const ogHtml = `<html><head><style>${fontCss}
body{width:1200px;height:630px;background:linear-gradient(135deg,#15334b,#081927);font-family:'Sans';color:#fff;position:relative;overflow:hidden}
.pat{position:absolute;inset:0;background-image:${pattern};background-size:120px 104px;opacity:.55;-webkit-mask-image:linear-gradient(to left,#000 10%,transparent 65%)}
.wrap{position:absolute;inset:0;padding:84px 90px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:18px;font:600 64px/1 'Serif';letter-spacing:-.045em}
.brand svg{width:104px}
.brand small{display:block;margin-top:9px;font:600 21px/1 'Sans';letter-spacing:.15em;color:#edca92;text-transform:uppercase}
h1{font-family:'Serif';font-weight:500;font-size:68px;line-height:1.05;margin-top:54px;letter-spacing:-1.5px;max-width:920px}
.pn{margin-top:14px;font-size:22px;letter-spacing:3px;color:#edca92;font-weight:600}
.title{margin-top:auto;font-family:'Serif';font-size:34px;color:#e8edf5}
.rule{position:absolute;left:90px;right:90px;bottom:64px;height:1px;background:rgba(237,202,146,.35)}
</style></head><body><div class="pat"></div><div class="wrap">
<div class="brand">${mark}<div>${brand}<small>${nav.specialty}</small></div></div>
<h1>${person.jobTitle}</h1>
<div class="title">${person.name}</div>
<div class="pn">${person.postNominals}</div>
</div><div class="rule"></div></body></html>`;

const iconHtml = (size) => `<body style="margin:0;background:#081927;padding:${size === 32 ? 0 : '7%'}">${mark}</body>`;

const cvHtml = `<html><head><style>${fontCss}
body{font-family:'Sans';color:#192f43;padding:64px 70px;font-size:12.5px;line-height:1.6}
h1{font-family:'Serif';font-size:34px;color:#0b253f}
h2{font-family:'Serif';font-size:17px;color:#0b253f;margin-top:26px;padding-bottom:6px;border-bottom:1px solid #d9e4ea}
.pn{color:#006a70;font-weight:600;letter-spacing:1.5px;margin-top:4px}
.demo{margin-top:22px;padding:12px 16px;border:1px dashed #006a70;background:#e0f5f3;color:#006a70;font-weight:600}
ul{padding-left:18px;margin-top:8px} li{margin-top:3px}
.row{display:flex;justify-content:space-between;gap:20px} .row span:last-child{color:#536779;white-space:nowrap}
</style></head><body>
<h1>Dr Salah Breidi</h1>
<div class="pn">PhD, FRSC, FIBMS, HCPC, ERT</div>
<div>Forensic Toxicology Expert &amp; Laboratory Consultant · Bath, England</div>
<div class="demo">DEMO PLACEHOLDER – replace this file with Dr Breidi’s approved CV (public/cv/salah-breidi-cv.pdf).</div>
<h2>Career</h2>
<ul>
<li class="row"><span>Venture Lead &amp; Director, AttoLife</span><span>2024 – present</span></li>
<li class="row"><span>Forensic Toxicologist &amp; Expert Witness, Experts Reports, Oxford</span><span>2022 – present</span></li>
<li class="row"><span>General Manager, Eurofins Forensic Services, London</span><span>2023 – 2024</span></li>
<li class="row"><span>Toxicology Director &amp; Laboratory Director, Katalyst Laboratories</span><span>2022 – 2023</span></li>
<li class="row"><span>Head of Toxicology &amp; Expert Witness, DNA Legal</span><span>2017 – 2022</span></li>
<li class="row"><span>Laboratory Director, DNA Workplace, Somerset</span><span>2020 – 2022</span></li>
<li class="row"><span>Forensic Toxicologist, DNA Worldwide Group</span><span>2016 – 2018</span></li>
<li class="row"><span>Lecturer in Analytical &amp; Physical Chemistry, Kingston University</span><span>2013 – 2022</span></li>
<li class="row"><span>Scientific Researcher, Kingston University</span><span>2010 – 2016</span></li>
<li class="row"><span>Lab Supervisor &amp; Lab Demonstrator, Kingston University</span><span>2010 – 2015</span></li>
</ul>
<h2>Education</h2>
<ul><li>PhD in Toxicology, Kingston University London</li><li>MSc in Forensic and Chemical Analysis</li><li>BSc in Medical Laboratory Sciences, University of Balamand</li><li>Teaching qualification in UK Higher Education</li></ul>
<h2>Professional registrations &amp; memberships</h2>
<ul><li>Fellow of the Royal Society of Chemistry (FRSC), 2025</li><li>Registered with the Health and Care Professions Council (HCPC), 2021</li><li>Fellow of the Institute of Biomedical Science (FIBMS), 2021</li><li>Member, International Alliance of Clinical and Forensic Toxicologists (MIACFT), 2021</li><li>Forensic Scientist certification, Justice Rapid Response with IAFS, 2014</li><li>EUROTOX (ERT), TIAFT, BTS, EWDTS, SoHT, MCSFS</li></ul>
</body></html>`;

// Use Playwright's Chromium, or fall back to an installed Google Chrome
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const shot = async (html, w, h, out) => {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out });
  await page.close();
  console.log('✓', out);
};

mkdirSync(pub('images'), { recursive: true });
writeFileSync(pub('images/logo.svg'), logo);
const manifest = JSON.parse(readFileSync(pub('site.webmanifest'), 'utf8'));
manifest.name = `${brand}, ${nav.specialty}`;
manifest.short_name = brand;
writeFileSync(pub('site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
mkdirSync(pub('cv'), { recursive: true });
await shot(ogHtml, 1200, 630, pub('images/og-image.png'));
await shot(iconHtml(32), 32, 32, pub('favicon-32x32.png'));
await shot(iconHtml(180), 180, 180, pub('apple-touch-icon.png'));
await shot(iconHtml(192), 192, 192, pub('icon-192.png'));
await shot(iconHtml(512), 512, 512, pub('icon-512.png'));

if (!process.argv.includes('--brand-only')) {
  const page = await browser.newPage();
  await page.setContent(cvHtml);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: pub('cv/salah-breidi-cv.pdf'), format: 'A4', printBackground: true });
  console.log('✓', pub('cv/salah-breidi-cv.pdf'));
}

await browser.close();
