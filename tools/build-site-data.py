"""
Builds the per-page data files for the Next.js site from the live-site capture.

Inputs : decoded page payloads (RSC text) + content/content.md + local original images
Outputs: site/src/content/generated/*.json and optimised WebP images in site/public/images/

Run:  python3 tools/build-site-data.py <rsc_dir> <originals_dir>
       <rsc_dir> holds one decoded payload per page (<page>.txt), made by decoding the self.__next_f.push
       chunks of each captured page HTML (content/raw/*.html from tools/capture.js).
Every string comes from the live site; the only edit is content/corrections.md #1 (20 -> 23 years).
"""
import json, os, re, sys, subprocess, urllib.parse, hashlib
from PIL import Image

RSC, ORIG = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'site/public/images')
OUT = os.path.join(ROOT, 'site/src/content/generated')
os.makedirs(OUT, exist_ok=True)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extract  # noqa: E402
extract.R = RSC.rstrip('/') + '/'
from extract import get, text_rows  # noqa: E402

images_index = {r['url']: r['file'] for r in json.load(open(os.path.join(ROOT, 'assets/original/images.json')))}
CONTENT = open(os.path.join(ROOT, 'content/content.md')).read()


def img(url, folder, maxw=1600, q=80):
    """Copy (or download) an image, convert to WebP, return its public path."""
    if not url:
        return None
    url = url.split('?')[0]
    if url.startswith('/'):
        url = 'https://www.jeewaeducation.lk' + url
    name = os.path.basename(urllib.parse.unquote(urllib.parse.urlparse(url).path)).rsplit('.', 1)[0]
    name = re.sub(r'[^A-Za-z0-9_-]+', '-', name)[:80]
    rel = f'{folder}/{name}.webp'
    dst = os.path.join(PUB, rel)
    if not os.path.exists(dst):
        src = os.path.join(ORIG, images_index[url]) if url in images_index else None
        if not src or not os.path.exists(src):
            src = f'/tmp/dl-{hashlib.md5(url.encode()).hexdigest()}'
            if not os.path.exists(src):
                r = subprocess.run(['curl', '-sSf', '--max-time', '60', '-o', src, url])
                if r.returncode != 0:
                    print('  MISSING', url)
                    return None
        im = Image.open(src)
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        if im.size[0] > maxw:
            im = im.resize((maxw, int(im.size[1] * maxw / im.size[0])), Image.LANCZOS)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im.save(dst, quality=q, method=6)
    return '/images/' + rel


def first(page, key):
    res = sorted(get(page, key), key=lambda o: -len(json.dumps(o)))
    return res[0] if res else None


def page_text(path):
    m = re.search(r'## Page: `%s`.*?```text\n(.*?)\n```' % re.escape(path), CONTENT, re.S)
    return m.group(1) if m else ''


def save(name, data):
    json.dump(data, open(os.path.join(OUT, name + '.json'), 'w'), indent=1, ensure_ascii=False)
    print('wrote', name)


ABOUT_BODY = None  # the corrected "About Jeewa Education" paragraph (shared)

# ---------------------------------------------------------------- destinations
dest = []
for slug in ['australia', 'new-zealand', 'united-kingdom', 'canada', 'malaysia', 'singapore']:
    o = next(x for x in get('destinations__' + slug, 'institutes') if x.get('slug') == slug)
    body = o['about']['body']
    if isinstance(body, str) and body.startswith('$'):
        body = ''
    if not body:
        t = page_text('/destinations/' + slug)
        m = re.search(r'\n(A better life comes with good choices.*?)\n', t)
        body = m.group(1) if m else ''
    body = body.replace('legacy that marks 20 years', 'legacy that marks 23 years')  # corrections.md #1
    ABOUT_BODY = ABOUT_BODY or body
    d = {
        'slug': slug,
        'name': o['name'],
        'heroTitle': o['heroTitle'],
        'heroImage': img(o['heroImage'], 'dest-hero', 2000),
        'heroAlt': o.get('heroAlt', ''),
        'aboutSubtitle': o['about'].get('subtitle', ''),
        'overview': {
            'title': o['overview']['title'],
            'body': o['overview']['body'],
            'cards': [{'title': c['title'], 'body': c['body'], 'icon': c.get('icon'), 'href': c.get('href')} for c in o['overview']['cards']],
        },
        'facts': [{'label': f['label'], 'value': re.sub(r'\s*\r?\n\s*', ', ', f['value']).strip()} for f in o['facts']],
        'requirements': o['requirements'],
        'scholarshipsBody': o.get('scholarshipsBody', ''),
        'institutes': [
            {'name': i['name'], 'provider': i.get('provider', ''), 'href': i.get('href', ''), 'image': img(i.get('image'), 'logos', 400, 88)}
            for i in o['institutes']
        ],
    }
    dest.append(d)
    print(slug, len(d['institutes']), 'institutes')
save('destinations', {'aboutBody': ABOUT_BODY, 'list': dest})

# destinations overview page
ov = page_text('/destinations')
choose = re.findall(r'\n(\d)\n### ([^\n]+)\n([^\n]+)', ov)
rows = re.search(r'Open country\n(.*?)\n(?:<!--|OVERVIEW)', ov, re.S).group(1)
cmp_rows = re.findall(r'([A-Z][^\n]+)\n([^\n]+)\n([^\n]+)\n([^\n]+)\n\[\]\((/destinations/[a-z-]+)\)', rows)
save('destinations-overview', {
    'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/09/hero.jpg', 'heroes', 2000),
    'comparisonUpdated': 'August 2026',
    'comparison': [{'country': a, 'advantage': b, 'areas': c, 'intakes': d, 'href': e} for a, b, c, d, e in cmp_rows],
    'chooseSteps': [{'title': t, 'text': x} for _, t, x in choose],
    'faqs': first('destinations', 'faqs')['faqs'],
    'helpServices': first('destinations', 'services')['services'],
})

# ---------------------------------------------------------------- services
st = first('services', 'stories')['stories']
save('services', {
    'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/09/hero-1.jpg', 'heroes', 2000),
    'intro': 'From counselling to admissions, Jeewa provides seamless support designed around your goals. Our team ensures clarity, accuracy, and care, helping you navigate options easily and make informed decisions for your future.',
    'services': first('services', 'services')['services'],
    'faqs': first('services', 'faqs')['faqs'],
    'faqImage': img('https://www.jeewaeducation.lk/images/jeewa/services/faq.jpg', 'heroes', 1200),
    'awards': {s['name']: (s.get('scholarship') or '').strip() for s in st},
})

# ---------------------------------------------------------------- IELTS & PTE
it = page_text('/ielts-pte')
paras = [p for p in re.findall(r'\n([A-Z][^\n]{180,})', it.split('COURSE PREPARATION')[0])]
reqs = first('ielts-pte', 'requirements')['requirements']
save('ielts', {
    'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/D-_LEVEL-UP-ENGLISH-WITH-JEEWA-WEB-TOP-WIDE.jpg', 'heroes', 2000),
    'lead': 'Achieved required band scores with classes tailored for Sri Lankan students',
    'paragraphs': paras,
    'sideImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/LEVEL-UP-ENGLISH-WITH-JEEWA-WEB.jpg', 'ielts', 1400),
    'schedule': img('https://www.jeewaeducation.lk/images/jeewa/ielts/ielts-class-schedule.png', 'ielts', 1600),
    'prep': [
        {'name': 'IELTS Prep', 'text': 'General & Academic modules. Focus on writing structure and speaking fluency', 'href': 'https://www.britishcouncil.lk/exam/ielts/prepare', 'image': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/ChatGPT-Image-Oct-7-2026-04_03_14-PM.png', 'ielts', 1200)},
        {'name': 'PTE Academic', 'text': 'Computer-based strategy training, mock testing software, and task timing', 'href': 'https://www.pearsonpte.com/preparation', 'image': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/ChatGPT-Image-Oct-7-2026-04_02_59-PM.png', 'ielts', 1200)},
    ],
    'requirements': [{'id': r['id'], 'name': r['name'], 'items': [{'title': i['title'], 'body': i['body'].replace('\r', '')} for i in r['items']]} for r in reqs],
    'comparison': [
        {'feature': 'Format', 'ielts': 'Paper, or computer-delivered options', 'pte': '100% computer-based test'},
        {'feature': 'Duration', 'ielts': '4 Weeks / 8 Weeks', 'pte': '4 Weeks / 8 Weeks'},
        {'feature': 'Mode', 'ielts': 'In-person (Kandy / Battaramulla) or online', 'pte': 'In-person or online'},
        {'feature': 'Best for', 'ielts': 'Traditional test-takers', 'pte': 'Tech-comfortable students needing fast results'},
    ],
    'programs': [{'category': p['category'], 'title': p['title'], 'date': p['date'], 'image': img(p['image'], 'ielts', 1000)} for p in first('ielts-pte', 'programs')['programs']],
    'registerImage': img('https://www.jeewaeducation.lk/images/jeewa/ielts/register.jpg', 'heroes', 1600),
    'branches': ['Battaramulla', 'Panadura', 'Kandy', 'Brisbane', 'Melbourne', 'Perth'],
    'courses': ['IELTS Prep Course', 'PTE Academic Prep Course'],
    'months': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
})

# ---------------------------------------------------------------- scholarships
save('scholarships', {
    'heroImage': img('https://www.jeewaeducation.lk/images/jeewa/scholarships/hero.jpg', 'heroes', 2000),
    'programs': [{'title': s['title'], 'university': s['university'], 'image': img(s['image'], 'logos', 400, 88)} for s in first('scholarships', 'scholarships')['scholarships']],
})

# ---------------------------------------------------------------- students in Australia
save('onshore', {
    'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/09/students-hero.jpg', 'heroes', 2000),
    'intro': 'We Don’t Stop When You Get Your Visa. Jeewa’s Brisbane, Melbourne, and Perth teams are ready to support your post-arrival needs.',
    'serviceOptions': ['Stays & Accommodation', 'Air Tickets & Airport Pickups', 'Socials', 'General Guidance'],
    'formImage': img('https://www.jeewaeducation.lk/images/jeewa/students/form.jpg', 'heroes', 1600),
})

# ---------------------------------------------------------------- events
ev = first('events', 'events')['events']
events = []
for e in ev:
    paras = e.get('overview', {}).get('paragraphs') or []
    if isinstance(paras, str):
        paras = []
    events.append({
        'slug': e['slug'], 'title': e['title'], 'heroTitle': e.get('heroTitle', e['title']),
        'heroImage': img(e.get('heroImage'), 'events', 2000), 'heroAlt': e.get('heroAlt', ''),
        'image': img(e.get('image'), 'events', 1000),
        'weekday': e.get('weekday'), 'day': e.get('day'), 'monthLabel': e.get('monthLabel'), 'dayLabel': e.get('dayLabel'),
        'dateLabel': e.get('dateLabel'), 'location': e.get('location', ''), 'excerpt': e.get('excerpt', ''),
        'startsAt': e.get('startsAt'), 'endsAt': e.get('endsAt'), 'paragraphs': paras,
    })
print(len(events), 'events')
save('events', {'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/AER-1000-x-200-px-3000-x-1000-px-7-scaled.jpg', 'heroes', 2000), 'list': events})

# AER
aer_years = get('events__australian-education-roadshow', 'year')
seen, years = set(), []
for y in aer_years:
    if y['year'] in seen:
        continue
    seen.add(y['year'])
    years.append({'year': y['year'], 'photos': [p for p in (img(s['src'], 'aer', 1400) for s in y['slides'][:12]) if p]})
aer_t = page_text('/events/australian-education-roadshow')
aer_paras = re.findall(r'\n((?:International students|This is a perfect|Why Australian Education)[^\n]+)', aer_t)
aer_partners = first('events__australian-education-roadshow', 'partners')['partners']
save('aer', {
    'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/AER-1000-x-200-px-3000-x-1000-px-3-scaled.jpg', 'heroes', 2000),
    'paragraphs': aer_paras,
    'introImages': [img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/2.png', 'aer', 1200), img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/10/1.png', 'aer', 1200)],
    'years': years,
    'partners': [{'name': p['name'], 'image': img(p['image'], 'logos', 400, 88)} for p in aer_partners],
})

# ---------------------------------------------------------------- about
ab = page_text('/about')
t = open(os.path.join(RSC, 'about.txt')).read()
milestones = []
dec = json.JSONDecoder()
for m in re.finditer(r'\["\$","article","([^"]+)",\{"className":"border-b border-\[#d5e0e0\][^\n]*?"children":"([^"]+)"\}\],null\]\}\],\["\$","div",null,\{"className":"lg:justify-self-end","children":\["\$","\$L[0-9a-f]+",null,\{"images":', t):
    date, title = m.group(1), m.group(2)
    ims, _ = dec.raw_decode(t, m.end())
    milestones.append({'date': date, 'title': title, 'image': img(ims[0]['src'], 'about', 1000) if ims else None})
# every milestone from the page text, with a photo where the live site has one
photo = {m['date']: m['image'] for m in milestones}
milestones = [{'date': d, 'title': t_, 'image': photo.get(d)} for d, t_ in re.findall(r'\n([^\n]*\d{4})\n### ([^\n]+)', ab.split('## Our Story Timeline')[1].split('CURRENT PARTNERS')[0])]
print(len(milestones), 'milestones')


def people(section_text):
    out = []
    for role, name in re.findall(r'\n([A-Z][A-Z &()/-]+)\n### ([^\n]+)', section_text):
        out.append({'name': name.strip(), 'role': role.title().replace('Ielts', 'IELTS')})
    return out


lead_sec = ab.split('## Our Leadership Team')[1]
leaders = []
for role, name, msg in re.findall(r'\n(MESSAGE FROM [A-Z ]+)\n### ([^\n]+)\n([^\n]+)', lead_sec):
    leaders.append({'name': name, 'role': role.replace('MESSAGE FROM ', '').title(), 'message': msg})
managers = people(lead_sec.split('## Team Members')[0].split('### Mr. Collin Fernando')[1])
team = people(lead_sec.split('## Team Members')[1])
about_imgs = {os.path.basename(r['file']).rsplit('.', 1)[0]: r['url'] for r in json.load(open(os.path.join(ROOT, 'assets/original/images.json'))) if 'about' in r['pages']}


def portrait(name):
    key = re.sub(r'^(Mrs?\.|Ms\.)\s+', '', name).lower().replace(' ', '-')
    for cand in [key, key.split('-')[0]]:
        if cand in about_imgs:
            return img(about_imgs[cand], 'team', 900)
    return None


for p in leaders + managers + team:
    p['image'] = portrait(p['name'])
vision = re.search(r'### Our Vision\n([^\n]+)', ab).group(1)
mission = re.search(r'### Our Mission\n([^\n]+)', ab).group(1)
partners_about = first('about', 'partners')['partners']
save('about', {
    'heroImage': img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/09/Web-Banner-1920-x-635-px-1.png', 'heroes', 2000),
    'subtitle': 'Pioneering Australian Educational Consultancy in Sri Lanka',
    'body': ABOUT_BODY,
    'vision': vision, 'mission': mission,
    'milestones': milestones,
    'leaders': leaders, 'managers': managers, 'team': team,
    'partners': [{'name': p['name'], 'image': img(p['image'], 'logos', 400, 88)} for p in partners_about],
    'achievementImages': [img(s['src'], 'about', 1400) for s in first('about', 'slides')['slides']],
    'storyImages': [img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/09/XY_MSIJ_0093-scaled.jpg', 'about', 1400), img('https://jeewa-education-wordpress.graphocreativestudio.work/wp-content/uploads/2026/09/XY_MSIJ_0039-scaled.jpg', 'about', 1400)],
})

# ---------------------------------------------------------------- contact
maps = {}
for name, url in re.findall(r'### JEEWA ([A-Z]+)\n(?:[^\n]*\n){1,6}?\[IFRAME: (https://www\.google\.com/maps/embed[^\]]+)\]', page_text('/contact')):
    maps[name.title()] = url
save('contact', {
    'heroImage': img('https://www.jeewaeducation.lk/images/jeewa/contact/form.jpg', 'heroes', 2000),
    'maps': maps,
    'nearbyOffices': first('contact', 'nearbyOffices')['nearbyOffices'],
    'consultImage': img('https://www.jeewaeducation.lk/images/jeewa/online-consultancy/form.jpg', 'heroes', 1600),
})
print('done')
