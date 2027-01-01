import sys,re
from choose import G,base,code
S=G['S']
for p in sys.argv[1:]:
    r=[(len(s['en']),i) for i,s in enumerate(S) if re.search(p,s['en'],re.I) and s['x']>=0 and len(s['en'])<110 and code[s['p']]!='gz'];r.sort();print('==',p,len(r))
    for _,i in r[:7]:print('  ',i,S[i]['en'],'|',S[i]['zh'])
