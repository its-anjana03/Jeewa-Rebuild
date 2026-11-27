"""Collect every image URL from the captured pages, download originals, write SOURCES.md."""
import json, os, re, sys, glob, urllib.parse, subprocess, hashlib

ROOT = sys.argv[1]
RAW = os.path.join(ROOT, 'content/raw')
OUT = os.path.join(ROOT, 'assets/original')
BASE = 'https://www.jeewaeducation.lk'
EXT = r'(?:png|jpe?g|webp|gif|svg|avif|ico)'

found = {}  # url -> set(pages)

def norm(u):
    u = u.replace('\\u0026', '&').replace('&amp;', '&').replace('\\/', '/')
    if '/_next/image' in u:
        q = urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
        if 'url' in q:
            u = q['url'][0]
    if u.startswith('/'):
        u = BASE + u
    u = u.split('?')[0] if 'wp-content' in u or '/images/' in u else u
    return u

for f in glob.glob(os.path.join(RAW, '*.html')):
    page = os.path.basename(f)[:-5]
    html = open(f, encoding='utf-8', errors='ignore').read()
    pats = [
        r'https://jeewa-education-wordpress\.graphocreativestudio\.work/wp-content/uploads/[^"\'\s\\)]+?\.' + EXT,
        r'(?<![A-Za-z0-9])/images/[^"\'\s\\)]+?\.' + EXT,
        r'/_next/image\?url=[^"\'\s\\)]+',
        r'https?://[^"\'\s\\)]+?\.' + EXT,
    ]
    for p in pats:
        for m in re.findall(p, html, flags=re.I):
            u = norm(m)
            if not re.search(r'\.' + EXT + r'$', u, re.I):
                continue
            found.setdefault(u, set()).add(page)

def local_path(u):
    p = urllib.parse.urlparse(u)
    path = urllib.parse.unquote(p.path)
    if 'wp-content/uploads' in path:
        rel = 'wp/' + path.split('wp-content/uploads/')[1]
    elif path.startswith('/images/jeewa/'):
        rel = 'site/' + path[len('/images/jeewa/'):]
    elif path.startswith('/images/'):
        rel = 'site/' + path[len('/images/'):]
    else:
        rel = 'external/' + p.netloc + path
    return rel

rows = []
for u in sorted(found):
    rel = local_path(u)
    dest = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    status = 'ok'
    if not os.path.exists(dest) or os.path.getsize(dest) == 0:
        r = subprocess.run(['curl', '-sS', '-f', '--max-time', '60', '-o', dest, u], capture_output=True, text=True)
        if r.returncode != 0:
            status = 'FAILED: ' + (r.stderr.strip().splitlines() or ['?'])[-1][:120]
            if os.path.exists(dest):
                os.remove(dest)
    size = os.path.getsize(dest) if os.path.exists(dest) else 0
    rows.append(dict(url=u, file=rel, pages=sorted(found[u]), status=status, bytes=size))
    print(status[:6], rel)

json.dump(rows, open(os.path.join(OUT, 'images.json'), 'w'), indent=1)
