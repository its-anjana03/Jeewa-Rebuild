"""Build content/content.md from content/raw/*.md + audit/crawl-*.json."""
import json, os, re, sys, glob, urllib.parse

ROOT = sys.argv[1]
RAW = os.path.join(ROOT, 'content/raw')
BASE = 'https://www.jeewaeducation.lk'

crawl = {}
for f in glob.glob(os.path.join(ROOT, 'audit/crawl-*.json')):
    crawl.update(json.load(open(f)))

imgs = {r['url']: r['file'] for r in json.load(open(os.path.join(ROOT, 'assets/original/images.json')))}

def img_repl(m):
    alt, u = m.group(1), m.group(2)
    if '/_next/image' in u:
        q = urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
        u = q.get('url', [u])[0]
    if u.startswith('/'):
        u = BASE + u
    u2 = u.split('?')[0]
    loc = imgs.get(u2)
    tag = f'assets/original/{loc}' if loc else u
    return f'![{alt}]({tag})'

ORDER = ['home', 'about', 'destinations', 'destinations__australia', 'destinations__new-zealand',
         'destinations__united-kingdom', 'destinations__canada', 'destinations__malaysia',
         'destinations__singapore', 'services', 'ielts-pte', 'scholarships', 'students-in-australia',
         'online-consultancy', 'events']
pages = [p[:-3] for p in sorted(os.listdir(RAW)) if p.endswith('.md')]
events = sorted(p for p in pages if p.startswith('events__'))
rest = [p for p in pages if p not in ORDER and p not in events]
seq = [p for p in ORDER if p in pages] + events + rest

def split(text):
    """return header, body, footer by the section markers the extractor wrote"""
    main_i = text.find('<!-- main -->')
    # site footer = last "<!-- footer -->" block that contains the copyright line
    foot_i = text.rfind('<!-- footer -->\n<link href="/">')
    header = text[:main_i] if main_i > 0 else ''
    body = text[main_i + len('<!-- main -->'): foot_i if foot_i > 0 else None]
    footer = text[foot_i:] if foot_i > 0 else ''
    return header, body, footer

out = ['# Jeewa Education (jeewaeducation.lk): content inventory',
       '',
       f'Captured from the live site with a headless browser on 2026-11-27. Text is copied as rendered, '
       'in page order, including typos and casing, so it can be checked against the source. '
       'Images point to the downloaded copies in `assets/original/` (see `assets/SOURCES.md`).',
       '',
       'Notation: `<link href="…">` … `</link>` wraps a block that is one clickable card; '
       '`[text](href)` is a link; `[BUTTON: …]` is a button (empty = icon-only); '
       '`[FIELD …]` is a form field; `<!-- section -->` marks a new section.',
       '']

hdr, _, ftr = split(open(os.path.join(RAW, 'home.md')).read())
hdr = re.sub(r'!\[([^\]]*)\]\(([^)]+)\)', img_repl, hdr)
ftr = re.sub(r'!\[([^\]]*)\]\(([^)]+)\)', img_repl, ftr)
out += ['## Global header (all pages)', '', '```text', hdr.strip(), '```', '',
        '## Global footer (all pages)', '', '```text', ftr.strip(), '```', '']

for p in seq:
    text = open(os.path.join(RAW, p + '.md')).read()
    _, body, _ = split(text)
    body = re.sub(r'!\[([^\]]*)\]\(([^)]+)\)', img_repl, body)
    body = re.sub(r'\n{3,}', '\n\n', body).strip()
    c = crawl.get(p, {})
    m = c.get('meta', {})
    path = '/' if p == 'home' else '/' + p.replace('__', '/')
    out += ['---', '', f'## Page: `{path}`', '',
            f'- HTTP status: {c.get("status", "?")}',
            f'- `<title>`: {m.get("title", "")}',
            f'- Meta description: {m.get("description", "") or "(none)"}',
            f'- OG image: {m.get("ogImage", "") or "(none)"}',
            '', '```text', body, '```', '']

open(os.path.join(ROOT, 'content/content.md'), 'w').write('\n'.join(out))
print('pages', len(seq))
