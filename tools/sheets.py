"""SOURCES.md + contact sheet PNGs from assets/original/images.json"""
import json, os, sys, collections
from PIL import Image, ImageDraw, ImageFont, ImageOps
Image.MAX_IMAGE_PIXELS = None

ROOT = sys.argv[1]
A = os.path.join(ROOT, 'assets/original')
rows = json.load(open(os.path.join(A, 'images.json')))

for r in rows:
    try:
        with Image.open(os.path.join(A, r['file'])) as im:
            r['dim'] = f'{im.size[0]}×{im.size[1]}'
    except Exception:
        r['dim'] = '?'

def group(r):
    f = r['file']
    if f.startswith('site/'):
        return 'Site bundle: ' + f.split('/')[1]
    if f.startswith('external/'):
        return 'Social share images'
    pages = r['pages']
    if any(p.startswith('destinations') for p in pages) and not any(p in ('home',) for p in pages):
        return 'WordPress: destination pages (cities, universities, logos)'
    if any(p.startswith('events') for p in pages):
        return 'WordPress: events'
    if 'about' in pages:
        return 'WordPress: about (team, office, history)'
    return 'WordPress: other pages'

for r in rows:
    r['group'] = group(r)

# ---------- SOURCES.md
L = ['# Image sources',
     '',
     'Every image below was downloaded on 2026-11-27 from the live site **jeewaeducation.lk** or its WordPress '
     'media host (`jeewa-education-wordpress.graphocreativestudio.work`). Filenames are unchanged; folders mirror '
     'the source path (`site/` = `/images/jeewa/…` in the Next.js bundle, `wp/` = `wp-content/uploads/…`).',
     '',
     '**Licence status.** These are Jeewa\'s own published images. A few look like stock or agency photography '
     '(marked *check licence*): they are on the live site, but we should confirm with Grapho that the licence covers '
     'reuse in a redesign. No new stock images have been added. Any added later will be listed under '
     '"Stock (added by redesign)".',
     '',
     f'Total: {len(rows)} files, {sum(r["bytes"] for r in rows)/1e6:.0f} MB.',
     '']
CHECK = {'site/hero/photo.jpg', 'site/cta/raw1.jpg', 'site/countries/australia-hero.jpg',
         'site/students/form.jpg', 'site/contact/form.jpg', 'site/online-consultancy/form.jpg',
         'site/services/faq.jpg', 'site/destinations/faq.jpg', 'site/scholarships/hero.jpg'}
by = collections.defaultdict(list)
for r in rows:
    by[r['group']].append(r)
for g in sorted(by):
    L += [f'## {g} ({len(by[g])})', '', '| File | Size | Used on | Source URL | Note |', '|---|---|---|---|---|']
    for r in sorted(by[g], key=lambda x: x['file']):
        pages = ', '.join('/' if p == 'home' else '/' + p.replace('__', '/') for p in r['pages'][:4])
        if len(r['pages']) > 4:
            pages += f' +{len(r["pages"]) - 4}'
        note = 'check licence' if r['file'] in CHECK else ''
        if r['status'] != 'ok':
            note = r['status']
        L.append(f'| `{r["file"]}` | {r["dim"]} | {pages} | {r["url"]} | {note} |')
    L.append('')
L += ['## Stock (added by redesign)', '', 'None yet.', '']
open(os.path.join(ROOT, 'assets/SOURCES.md'), 'w').write('\n'.join(L))

# ---------- contact sheets
OUTD = os.path.join(ROOT, 'audit/contact-sheet')
os.makedirs(OUTD, exist_ok=True)
TW, TH, COLS, PAD, LAB = 200, 150, 8, 12, 30
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 11)
    hfont = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except Exception:
    font = hfont = ImageFont.load_default()

def sheet(name, items, title):
    per = 64
    for part in range(0, len(items), per):
        chunk = items[part:part + per]
        nrows = (len(chunk) + COLS - 1) // COLS
        W = COLS * (TW + PAD) + PAD
        H = 50 + nrows * (TH + LAB + PAD) + PAD
        sh = Image.new('RGB', (W, H), (246, 245, 242))
        d = ImageDraw.Draw(sh)
        n = part // per + 1
        tot = (len(items) + per - 1) // per
        d.text((PAD, 14), f'{title}  ({len(items)} images)' + (f'  · sheet {n}/{tot}' if tot > 1 else ''), fill=(20, 20, 20), font=hfont)
        for i, r in enumerate(chunk):
            x = PAD + (i % COLS) * (TW + PAD)
            y = 50 + (i // COLS) * (TH + LAB + PAD)
            try:
                with Image.open(os.path.join(A, r['file'])) as im:
                    im = im.convert('RGBA')
                    im.thumbnail((TW, TH))
                    bg = Image.new('RGB', (TW, TH), (226, 224, 219))
                    bg.paste(im, ((TW - im.size[0]) // 2, (TH - im.size[1]) // 2), im)
                    sh.paste(bg, (x, y))
            except Exception:
                d.rectangle([x, y, x + TW, y + TH], outline=(200, 0, 0))
            fn = os.path.basename(r['file'])
            if len(fn) > 32:
                fn = fn[:29] + '…'
            d.text((x, y + TH + 3), fn, fill=(40, 40, 40), font=font)
            d.text((x, y + TH + 16), r.get('dim', ''), fill=(120, 120, 120), font=font)
        sh.save(os.path.join(OUTD, f'{name}-{n}.png'))

slug = lambda g: g.lower().replace('wordpress: ', 'wp-').replace('site bundle: ', 'site-').split(' (')[0].replace(' ', '-').replace(',', '')
site = [r for r in rows if r['file'].startswith(('site/', 'external/'))]
sheet('00-site-bundle', sorted(site, key=lambda r: r['file']), 'Site bundle, logos and share images')
for g in sorted(by):
    if g.startswith('WordPress'):
        sheet(slug(g), sorted(by[g], key=lambda r: r['file']), g)
print(sorted(os.listdir(OUTD)))
print({g: len(v) for g, v in by.items()})
