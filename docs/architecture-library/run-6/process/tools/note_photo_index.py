#!/usr/bin/env python3
"""Fold the app's photo index into research-notes/commons_verified.md.

Usage: python3 note_photo_index.py [photos.json]     (default: app/data/photos.json)

The Photo index workflow reads the Commons API for every link of the CSV files. After it has run, this script
drops links that hold no picture (Commons redirects) when another link is left, notes the years of pictures dated
1850 to 1945 behind the others, and reports links the index does not know. Then run fill_commons.py again.
"""
import json, os, re, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
NOTES = os.path.join(HERE, '..', '..', 'research-notes', 'commons_verified.md')
INDEX = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..', '..', '..', '..', 'app', 'data', 'photos.json')
photos = json.load(open(INDEX, encoding='utf-8'))
LINK = re.compile(r'\[Commons: ([^\n]+?)\]\((https://commons\.wikimedia\.org/wiki/\S+?)\) \(([^()]*(?:\([^()]*\)[^()]*)*)\)(?= ·| \(pick|$)')


def title(url):
    return urllib.parse.unquote(url.split('/wiki/', 1)[1]).replace('_', ' ')


head, log = open(NOTES, encoding='utf-8').read().split('## LINK LOG', 1)
out, dropped, unknown, old = [], [], [], 0
for line in head.split('\n'):
    if line.startswith('  - Commons: ['):
        keep = []
        for name, url, what in LINK.findall(line):
            pics = photos.get(title(url))
            what = re.sub(r', some pictures dated .*$', '', what)
            if pics is None:
                unknown.append(title(url))
            elif not pics:
                dropped.append(title(url))
                continue
            years = sorted({p['y'] for p in pics or [] if p.get('y') and 1850 <= p['y'] <= 1945})
            if years:
                old += 1
                what += f', some pictures dated {years[0]}' + (f' to {years[-1]}' if len(years) > 1 else '')
            keep.append(f'[Commons: {name}]({url}) ({what})')
        if not keep:
            sys.exit(f'no picture behind any link of: {line}')
        line = '  - Commons: ' + ' · '.join(keep) + ' (pick photographs from before 1945)'
    out.append(line)
open(NOTES, 'w', encoding='utf-8').write('\n'.join(out) + '## LINK LOG' + log)
print(f'{old} links with pictures dated 1850 to 1945; dropped (empty): {dropped or "none"}; not in the index: {unknown or "none"}')
