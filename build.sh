#!/bin/bash
# gen/*.js 를 index.html 의 스크립트 태그와 sw.js 캐시 목록에 반영해요.
cd "$(dirname "$0")"
python3 - <<'P'
import glob,re,os
gens=sorted(glob.glob('gen/*.js'))
tags=''.join('<script src="%s"></script>\n'%g for g in gens)
s=open('index.html').read()
s=re.sub(r'(<!--GEN-->).*?(<!--/GEN-->)',lambda m:m.group(1)+'\n'+tags+m.group(2),s,flags=re.S)
open('index.html','w').write(s)
w=open('sw.js').read()
lst=''.join("'%s',"%g for g in gens)
w=re.sub(r"/\*GEN\*/.*?/\*/GEN\*/","/*GEN*/"+lst+"/*/GEN*/",w,flags=re.S)
open('sw.js','w').write(w)
print(len(gens),'files')
P
