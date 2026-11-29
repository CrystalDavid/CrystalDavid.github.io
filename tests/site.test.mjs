import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const publications = [
  {
    "authors": [
      "Qianqian Wang",
      "Yunshan Li",
      "Dawei Huang",
      "Wenwu Gong",
      "Lili Yang"
    ],
    "title": "ProME: Prototype-Margin Environments with Repair-Aware Selection for Group-Robust Learning",
    "coverImage": "prome-framework.webp",
    "coverAlt": "The two-stage ProME training, classifier-repair and deployment framework from the paper"
  },
  {
    "authors": [
      "Qianqian Wang",
      "Dawei Huang",
      "Hang Fu",
      "Wenwu Gong",
      "Yunshan Li",
      "Lili Yang"
    ],
    "title": "GRA-Flow: Gain-Risk Aligned Rectified-Flow Refinement for Task-Free OOD Image Restoration",
    "coverImage": "gra-flow-correction.webp",
    "coverAlt": "Figure 2 from GRA-Flow: image-space correction decomposition under low-light and spatial haze, including channel-mean and centered components and pixelwise error changes."
  },
  {
    "authors": [
      "Qianqian Wang",
      "Wenwu Gong",
      "Dawei Huang",
      "Hang Fu",
      "Yunshan Li",
      "Lili Yang"
    ],
    "title": "Controlled Residual Transport for Frozen-Backbone All-in-One Image Restoration",
    "coverImage": "recast-framework.webp",
    "coverAlt": "Figure 1 from RECAST: residual-transport training, full- and half-resolution inference, scale-consistency fusion and view averaging on a frozen backbone."
  }
];
const home = await readFile(path.join(dist, 'index.html'), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const site = new URL(process.env.SITE_URL || 'https://crystaldavid.github.io');

test('the single-page profile preserves education, publications and section navigation', () => {
  const headings = [...home.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(match => match[1]);
  assert.deepEqual(headings, ['About Me', 'Education', 'Research Interests', 'Publications', 'Projects']);
  const education = home.match(/<section\b[^>]*id="education"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(education, 'Missing Education section');
  assert.match(education, />Southern University of Science and Technology</);
  assert.match(education, /Bachelor’s degree in Data Science and Big Data Technology/);
  assert.match(home, /Southern University of Science and Technology/);
  assert.match(home, /2023 - 2027/);
  for (const id of ['about', 'education', 'interests', 'publications', 'projects']) {
    assert.ok(home.includes(`href="#${id}"`), `Missing section link: ${id}`);
    assert.ok(home.includes(`id="${id}"`), `Missing section: ${id}`);
  }
  const numbers = [...home.matchAll(/<span class="nav-number"[^>]*>(\d{2})<\/span>/g)].map(match => match[1]);
  assert.deepEqual(numbers, ['01', '02', '03', '04', '05']);
  assertResponsiveImage('ppt-agent-welcome.webp');
  assertResponsiveImage('evidence-tracker-workflow.webp');
  assert.equal(publications.length, 3);
  for (const publication of publications) {
    assert.ok(home.includes(escape(publication.title)));
    assert.ok(home.includes(`alt="${escape(publication.coverAlt)}"`));
    assertResponsiveImage(publication.coverImage);
    for (const author of publication.authors) assert.ok(home.includes(escape(author)));
  }
  assert.match(home, /href="mailto:g2811459442@gmail.com"/);
  assert.match(home, /href="https:\/\/github.com\/CrystalDavid\/PPT-Agent"/);
  assert.match(home, /href="https:\/\/github.com\/CrystalDavid\/OpenClaw-Evidence-Tracker"/);
  assert.doesNotMatch(home, /Beyond Research|Publications &amp; Manuscripts|profile-school|profile-major/);
});

function assertResponsiveImage(filename) {
  const stem = path.parse(filename).name;
  assert.match(home, new RegExp(`srcset="[^\"]*${stem}[^\"]+240w[^\"]+480w[^\"]+720w`), `${filename}: missing responsive image sizes`);
}

test('the build contains one HTML page and its sitemap lists the homepage', async () => {
  const files = await readdir(dist, { recursive: true });
  assert.deepEqual(files.filter(file => file.endsWith('.html')), ['index.html']);
  assert.ok(!files.some(file => file.endsWith('.pdf')));
  assert.ok(!files.includes('robots.txt'));
  const sitemapIndex = await readFile(path.join(dist, 'sitemap-index.xml'), 'utf8');
  const sitemapUrl = new URL(attribute(sitemapIndex, /<loc>([^<]+)<\/loc>/));
  assert.equal(sitemapUrl.origin, site.origin);
  const sitemap = await readFile(path.join(dist, sitemapUrl.pathname), 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), [site.href]);
  assert.ok(home.includes('href="https://arxiv.org/abs/2608.13190"'));
  assert.doesNotMatch(home, /Submitted to|In preparation for submission|href="[^"]*\.pdf/i);
});

function attribute(markup, pattern) {
  const match = markup.match(pattern);
  assert.ok(match, `Missing markup matching ${pattern}`);
  return match[1];
}

test('homepage links, responsive image candidates and anchor targets resolve', async () => {
  const ids = [...home.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs');
  for (const [, href] of home.matchAll(/(?:href|src)="([^"<>]+)"/g)) {
    const url = new URL(href, site);
    if (url.origin !== site.origin) continue;
    if (url.pathname === '/') {
      if (url.hash) assert.ok(ids.includes(decodeURIComponent(url.hash.slice(1))), href);
    } else {
      assert.ok((await stat(path.join(dist, url.pathname))).isFile(), href);
    }
  }
  const pictures = [...home.matchAll(/<picture\b[^>]*>([\s\S]*?)<\/picture>/g)];
  assert.equal(pictures.length, 6, 'Avatar and five thumbnails');
  for (const [, picture] of pictures) {
    assert.match(picture, /type="image\/avif"/);
    assert.match(picture, /<img\b[^>]*src="[^"]+\.webp"/);
    for (const [, srcset] of picture.matchAll(/srcset="([^"]+)"/g)) {
      for (const candidate of srcset.split(',')) {
        const [url] = candidate.trim().split(/\s+/);
        await access(path.join(dist, url));
      }
    }
  }
  assert.match(home, /<html\b[^>]*lang="en"/);
  assert.match(home, /name="color-scheme" content="light"/);
  assert.doesNotMatch(home, /file:\/\/|localhost|127\.0\.0\.1/);
});

test('the declared favicon, share card and font licenses ship at their generated URLs', async () => {
  const icon = attribute(home, /<link rel="icon" href="([^"]+)"/);
  const share = new URL(attribute(home, /property="og:image" content="([^"]+)"/));
  assert.equal(share.origin, site.origin);
  for (const [url, width, height] of [[icon, 32, 32], [share.pathname, 1200, 630]]) {
    const png = await readFile(path.join(dist, url));
    assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    assert.equal(png.readUInt32BE(16), width);
    assert.equal(png.readUInt32BE(20), height);
  }
  const fonts = [...home.matchAll(/<link\b[^>]*as="font"[^>]*>/g)];
  assert.equal(fonts.length, 2);
  const license = await readFile(path.join(root, 'src/fonts/nunito-license.txt'));
  for (const [tag] of fonts) {
    const url = attribute(tag, /data-license="([^"]+)"/);
    assert.deepEqual(await readFile(path.join(dist, url)), license);
    const font = await readFile(path.join(dist, attribute(tag, /href="([^"]+)"/)));
    assert.equal(font.toString('ascii', 0, 4), 'wOF2');
  }
});

test('the static site keeps the browser JavaScript small and has no React hydration runtime', async () => {
  const assets = path.join(dist, '_astro');
  const scripts = (await readdir(assets)).filter(name => name.endsWith('.js'));
  let raw = 0;
  let compressed = 0;
  for (const name of scripts) {
    const source = await readFile(path.join(assets, name));
    raw += source.length;
    compressed += gzipSync(source).length;
    assert.doesNotMatch(source.toString(), /react-dom|smooth-scrollbar|ScrollMagic|gsap/);
  }
  // Astro inlines small scripts, so count those too instead of just asset files.
  const inlineScripts = new Set();
  for (const [, attributes, source] of home.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!attributes.includes('src=') && source.trim()) inlineScripts.add(source);
  }
  for (const source of inlineScripts) {
    raw += Buffer.byteLength(source);
    compressed += gzipSync(source).length;
    assert.doesNotMatch(source, /david-site-language|data-lang-toggle|colorScheme\s*=/);
  }
  assert.ok(raw < 4_000, `Browser JS is ${raw} bytes`);
  assert.ok(compressed < 2_000, `Gzipped browser JS is ${compressed} bytes`);
  console.log(`Browser JavaScript: ${raw} bytes raw / ${compressed} bytes gzip (${scripts.length} files + ${inlineScripts.size} unique inline scripts).`);
});
