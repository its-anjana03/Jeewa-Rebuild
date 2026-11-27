import re, json, sys, os
R = 'rsc/'  # overridden by build-site-data.py

def text_rows(t):
    """RSC text rows: '<id>:T<hexlen>,<text>' (length is UTF-8 bytes)."""
    rows = {}
    for m in re.finditer(r'(?:^|\n)([0-9a-f]+):T([0-9a-f]+),', t):
        start = m.end(); n = int(m.group(2), 16)
        b = t[start:].encode('utf-8')[:n].decode('utf-8', errors='ignore')
        rows['$' + m.group(1)] = b
    return rows

def objects_with(t, key):
    out = []
    for m in re.finditer(re.escape('"%s":' % key), t):
        i = m.start(); depth = 0; j = i
        while j > 0:
            c = t[j]
            if c == '}': depth += 1
            elif c == '{':
                if depth == 0: break
                depth -= 1
            j -= 1
        d = 0; k = j; instr = False; esc = False
        while k < len(t):
            c = t[k]
            if instr:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == '"': instr = False
            else:
                if c == '"': instr = True
                elif c == '{': d += 1
                elif c == '}':
                    d -= 1
                    if d == 0: break
            k += 1
        try: out.append(json.loads(t[j:k+1]))
        except Exception: pass
    return out

def resolve(o, rows):
    if isinstance(o, dict): return {k: resolve(v, rows) for k, v in o.items()}
    if isinstance(o, list): return [resolve(v, rows) for v in o]
    if isinstance(o, str) and re.fullmatch(r'\$[0-9a-f]+', o) and o in rows: return rows[o]
    return o

def get(page, key):
    t = open(R + page + '.txt').read(); rows = text_rows(t)
    return [resolve(o, rows) for o in objects_with(t, key)]

if __name__ == '__main__':
    page, key = sys.argv[1], sys.argv[2]
    res = get(page, key)
    # keep the largest distinct object
    res = sorted(res, key=lambda o: -len(json.dumps(o)))
    print(json.dumps(res[0] if res else None, indent=1, ensure_ascii=False)[: int(sys.argv[3]) if len(sys.argv) > 3 else 4000])
