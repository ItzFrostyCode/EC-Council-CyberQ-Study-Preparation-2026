#!/usr/bin/env python3
"""Dump CyberQ PDF text lines with page, y-position and bold flags (read-only).
Usage: python3 tools/extract-cyberq-pdf-lines.py "CyberQ Questions (PDF Version).pdf" out.json"""
import sys,pypdf,json
r=pypdf.PdfReader(sys.argv[1])
out=[]
for pn,p in enumerate(r.pages,1):
    frags=[]
    def v(text,cm,tm,fd,fs):
        name=(fd.get('/BaseFont') if fd else '') or ''
        # effective y: combine cm and tm
        y=tm[5]*cm[3]+cm[5] if cm else tm[5]
        x=tm[4]*cm[0]+cm[4] if cm else tm[4]
        if text.strip()=='' and text!=' ': 
            if not text: return
        frags.append((round(y,1),round(x,1),name,text))
    p.extract_text(visitor_text=v)
    lines={}
    order=[]
    for y,x,name,t in frags:
        key=None
        for k in order:
            if abs(k-y)<3: key=k;break
        if key is None: key=y; order.append(y); lines[key]=[]
        lines[key].append((x,name,t))
    for k in order:
        parts=lines[k]
        txt=''.join(t for _,_,t in parts).replace('\n',' ')
        txt=' '.join(txt.split())
        if not txt: continue
        nonspace=[(n) for _,n,t in parts if t.strip()]
        bold=sum('Bold' in n for n in nonspace); 
        out.append({'p':pn,'y':k,'bold':bold==len(nonspace),'partbold':0<bold<len(nonspace),'fonts':sorted(set(n.split('+')[-1] for n in nonspace)),'t':txt})
json.dump(out,open(sys.argv[2],'w'),indent=0)
print(len(out))
