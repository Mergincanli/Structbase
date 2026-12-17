#!/usr/bin/env python3
"""Build a compact digest of the 22 type entries for the finish writer."""
import re, glob, os
PARTS = "/home/claude/reports/run4_parts"
OUT = "/home/claude/reports/run4_parts/00_digest_for_finish.md"
FIELDS = ['1. Name, region and typifying places','2. Buildings','3. Streets','4. Street furniture and village features',
          '5. Landscape and vegetation by season','6. Weather, atmosphere and palette','7. Wartime state, 1944–45',
          '8. Proportions','9. Real examples','10. Nano Banana 3 prompt','11. Sources and confidence']
media = open(os.path.join(PARTS,'01_media.md'),encoding='utf-8').read()
mrows = [l for l in media.split('\n') if l.startswith('| ') and not l.startswith('| Work') and not l.startswith('|---')]
def media_for(tid):
    out=[]
    for r in mrows:
        cells=[c.strip() for c in r.strip('|').split('|')]
        if len(cells)>=4:
            for seg in re.split(r'[;,]', cells[3]):
                if re.search(r'(^|[ (])'+re.escape(tid)+r'($|[ )])', seg.strip()):
                    flag = ('fan' in seg.lower() or 'name only' in seg.lower())
                    out.append(cells[0]+(' (fan claim or by name only)' if flag else ''))
                    break
    return out
lines=["# Digest of the 22 type entries (for the finish writer)","",
       "Built by script from the region chapters. Bold lead-ins are the bullet headings of each field, so they show what each field covers, not the facts themselves. Read the full entry in its chapter before writing about a type.",""]
for p in sorted(glob.glob(os.path.join(PARTS,'0[3-9]_*.md'))):
    t=open(p,encoding='utf-8').read()
    chap=re.search(r'^## (.+)$',t,flags=re.M).group(1)
    table=[l for l in t.split('\n') if re.match(r'^\| [A-Z]+-[A-Z0-9]+ \|',l)]
    lines.append(f"## {chap}  (file: {os.path.basename(p)})"); lines.append("")
    for part in re.split(r'\n(?=### )',t):
        m=re.match(r'### ([A-Z]+-[A-Z0-9]+) · (.+)',part)
        if not m: continue
        tid,name=m.group(1),m.group(2).strip()
        kind=re.search(r'^\*\*Kind:\*\* (.+)$',part,flags=re.M).group(1)
        lines.append(f"### {tid}: {name}")
        lines.append(f"- Kind: {kind}")
        row=[r for r in table if r.startswith(f'| {tid} |')]
        if row: lines.append(f"- Chapter table row: {row[0]}")
        lines.append(f"- Reference works matched to this ID in the media table: {', '.join(media_for(tid)) or 'none'}")
        secs={}
        for i,f in enumerate(FIELDS):
            a=part.split('#### '+f,1)[1]
            nxt=FIELDS[i+1] if i+1<len(FIELDS) else None
            secs[f]=a.split('#### '+nxt,1)[0] if nxt else a
        wc={f.split('.')[0]: len(re.sub(r'\]\([^)]*\)',']',secs[f]).split()) for f in FIELDS}
        lines.append("- Words per field (citation URLs removed): "+", ".join(f"{k}:{v}" for k,v in wc.items()))
        f1=re.sub(r'\]\([^)]*\)',']',secs[FIELDS[0]]).strip()
        lines.append("- Field 1 (full, links removed):"); lines.append("")
        lines.append(f1); lines.append("")
        for f in FIELDS[1:8]:
            leads=re.findall(r'^\s*- \*\*([^*]+)\*\*',secs[f],flags=re.M)
            lines.append(f"- Field {f}: lead-ins: "+("; ".join(x.strip().rstrip('.') for x in leads) if leads else "(no bold lead-ins)"))
        f8=re.sub(r'\]\([^)]*\)',']',secs[FIELDS[7]]).strip().split('\n')
        lines.append("- Field 8, last paragraph: "+f8[-1][:700])
        ex=re.findall(r'^- \*\*([^*]+)\*\*',secs[FIELDS[8]],flags=re.M)
        ph=re.findall(r'^\s+- 1940s photos: (.*)$',secs[FIELDS[8]],flags=re.M)
        nv=sum(1 for x in ph if x.lower().startswith('none'))
        lines.append(f"- Examples: {'; '.join(ex)} ({len(ph)-nv} of {len(ph)} with a verified photo page)")
        conf=re.search(r'\*\*Confidence: (High|Medium|Low)\.\*\*(.*)$',secs[FIELDS[10]],flags=re.M)
        lines.append(f"- Confidence: {conf.group(1)}.{re.sub(r'\]\([^)]*\)',']',conf.group(2))}")
        lines.append("")
open(OUT,'w',encoding='utf-8').write('\n'.join(lines)+'\n')
print(OUT, len('\n'.join(lines).split()), 'words')
