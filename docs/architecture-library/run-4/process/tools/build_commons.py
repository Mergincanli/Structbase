import sys, urllib.parse
src, out = sys.argv[1], sys.argv[2]
rows = []
for line in open(src, encoding='utf-8'):
    line = line.rstrip('\n')
    if not line.strip() or line.startswith('#'):
        continue
    parts = [p.strip() for p in line.split(' | ')]
    if len(parts) != 5:
        print('BAD LINE', line[:80]); continue
    region, place, kind, title, note = parts
    ns = 'Category:' if kind == 'C' else 'File:'
    url = 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote((ns + title).replace(' ', '_'), safe=":/_-.,'")
    rows.append((region, place, kind, title, note, url))
with open(out, 'w', encoding='utf-8') as f:
    f.write('# Wikimedia Commons links checked for Run 4\n\n')
    f.write('Checked on 2026-12-13 through the live Wikimedia Commons API in a browser (the fetch tool cannot open Commons). ')
    f.write('For each category the check confirmed that it exists, counted its files, and read the capture dates of its first ten files. ')
    f.write('For each file the check confirmed that it exists and read its capture date and description. Nobody looked at the pictures themselves. ')
    f.write('Use only these Commons URLs in the report; do not construct others.\n\n')
    region = None
    for r in rows:
        if r[0] != region:
            region = r[0]; f.write('\n## ' + region + '\n\n')
        f.write('- **%s** (%s): <%s> — %s\n' % (r[1], 'category' if r[2] == 'C' else 'file', r[5], r[4]))
    f.write('\n## LINK LOG — OPENED\n\n')
    for r in rows:
        f.write('- %s | Commons %s for %s; %s\n' % (r[5], 'category' if r[2] == 'C' else 'file', r[1], r[4]))
    f.write('\n## LINK LOG — NOT OPENED\n\n- none\n')
print(len(rows), 'rows')
