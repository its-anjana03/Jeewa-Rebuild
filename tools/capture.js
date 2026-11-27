// Capture: full-page screenshots (375 + 1440), structured content, image inventory
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = process.argv[2];
const urls = fs.readFileSync(process.argv[3], 'utf8').trim().split('\n');
const BASE = 'https://www.jeewaeducation.lk';

function slug(u) {
  const p = new URL(u).pathname.replace(/\/$/, '');
  return p === '' ? 'home' : p.slice(1).replace(/\//g, '__');
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 250));
    }
    await new Promise(r => setTimeout(r, 1500));
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 600));
  });
}

// DOM -> markdown-ish structured text
const extractFn = () => {
  const out = [];
  const imgs = [];
  const skip = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'TEMPLATE', 'IFRAME']);
  const clean = s => s.replace(/\s+/g, ' ').trim();
  const seenText = new Set();
  function push(line) { if (line && !seenText.has(line)) { out.push(line); } }
  function walk(el, region) {
    if (skip.has(el.tagName)) {
      if (el.tagName === 'IFRAME') push(`[IFRAME: ${el.src}]`);
      return;
    }
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const t = el.tagName;
    if (/^H[1-6]$/.test(t)) { push(`${'#'.repeat(+t[1])} ${clean(el.innerText)}`); return; }
    if (t === 'IMG') {
      const src = el.currentSrc || el.src;
      imgs.push({ src, alt: el.alt, w: el.naturalWidth, h: el.naturalHeight });
      push(`![${el.alt || ''}](${src})`);
      return;
    }
    if (t === 'A') {
      const txt = clean(el.innerText);
      const inner = el.querySelectorAll('img, h1, h2, h3, h4, p, div').length;
      if (!inner) { push(`[${txt}](${el.getAttribute('href')})`); return; }
      push(`<link href="${el.getAttribute('href')}">`);
      for (const c of el.children) walk(c, region);
      push(`</link>`);
      return;
    }
    if (t === 'BUTTON') { push(`[BUTTON: ${clean(el.innerText)}]`); return; }
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') {
      const lbl = el.labels && el.labels[0] ? clean(el.labels[0].innerText) : '';
      let opts = '';
      if (t === 'SELECT') opts = ' options=' + [...el.options].map(o => o.text).join(' | ');
      push(`[FIELD ${t.toLowerCase()} type=${el.type || ''} name=${el.name || ''} label="${lbl}" placeholder="${el.placeholder || ''}"${el.required ? ' required' : ''}${opts}]`);
      return;
    }
    if (t === 'P' || t === 'LI' || t === 'BLOCKQUOTE' || t === 'LABEL' || t === 'FIGCAPTION' || t === 'DT' || t === 'DD') {
      const hasBlock = el.querySelector('h1,h2,h3,h4,img,ul,ol,div,p');
      if (!hasBlock) {
        const links = [...el.querySelectorAll('a')].map(a => ` <${a.getAttribute('href')}>`).join('');
        push(`${t === 'LI' ? '- ' : ''}${clean(el.innerText)}${links}`);
        return;
      }
    }
    // background images
    if (cs.backgroundImage && cs.backgroundImage.startsWith('url(')) {
      const m = cs.backgroundImage.match(/url\("?(.*?)"?\)/);
      if (m) { imgs.push({ src: m[1], alt: '(background)', w: 0, h: 0 }); push(`![background](${m[1]})`); }
    }
    if (t === 'SECTION' || t === 'HEADER' || t === 'FOOTER' || t === 'NAV' || t === 'MAIN' || t === 'FORM') {
      push(`\n<!-- ${t.toLowerCase()}${el.id ? ' #' + el.id : ''} -->`);
    }
    // leaf text nodes in divs/spans
    let own = '';
    for (const n of el.childNodes) if (n.nodeType === 3) own += n.textContent;
    own = clean(own);
    if (own && el.children.length === 0) { push(own); return; }
    if (own) push(own);
    for (const c of el.children) walk(c, region);
  }
  walk(document.body);
  const meta = {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content || '',
    ogImage: document.querySelector('meta[property="og:image"]')?.content || '',
    canonical: document.querySelector('link[rel="canonical"]')?.href || '',
    h1count: document.querySelectorAll('h1').length,
    headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => h.tagName),
    imgsNoAlt: [...document.querySelectorAll('img')].filter(i => !i.alt).map(i => i.currentSrc || i.src),
    links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
    docWidth: document.documentElement.scrollWidth,
    lang: document.documentElement.lang,
    jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
  };
  return { text: out.join('\n'), imgs, meta };
};

(async () => {
  const browser = await chromium.launch();
  const results = {};
  for (const url of urls) {
    const s = slug(url);
    results[s] = { url };
    for (const w of [1440, 375]) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: w === 375 ? 812 : 900 },
        deviceScaleFactor: 1,
        isMobile: w === 375, hasTouch: w === 375,
        userAgent: w === 375
          ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
          : undefined,
      });
      const page = await ctx.newPage();
      const consoleErr = [];
      const failed = [];
      page.on('console', m => { if (m.type() === 'error') consoleErr.push(m.text().slice(0, 200)); });
      page.on('response', r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
      const t0 = Date.now();
      let status = 0;
      try {
        const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
        status = resp ? resp.status() : 0;
      } catch (e) { console.log('nav err', url, e.message); }
      const loadMs = Date.now() - t0;
      await autoScroll(page);
      await page.waitForTimeout(800);
      try {
        await page.screenshot({ path: path.join(OUT, 'audit/before', `${s}--${w}.png`), fullPage: true });
      } catch (e) { console.log('shot err', s, w, e.message); }
      if (w === 1440) {
        const ex = await page.evaluate(extractFn);
        fs.writeFileSync(path.join(OUT, 'content/raw', `${s}.md`), ex.text);
        fs.writeFileSync(path.join(OUT, 'content/raw', `${s}.html`), await page.content());
        Object.assign(results[s], { status, loadMs, meta: ex.meta, imgs: ex.imgs, consoleErr, failed });
      } else {
        const m = await page.evaluate(() => ({
          docWidth: document.documentElement.scrollWidth,
          imgs: [...document.querySelectorAll('img')].map(i => i.currentSrc || i.src),
          smallTaps: [...document.querySelectorAll('a,button')].filter(e => {
            const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 44 || r.width < 44);
          }).length,
        }));
        results[s].mobile = { ...m, consoleErr, failed };
      }
      await ctx.close();
      console.log('done', s, w, status, loadMs + 'ms');
    }
  }
  fs.writeFileSync(path.join(OUT, 'audit', process.argv[4] || 'crawl.json'), JSON.stringify(results, null, 2));
  await browser.close();
})();
