import json,re,collections,pickle
from lemminflect import getAllLemmas
from wordfreq import zipf_frequency as zf
D=json.load(open('dump.json'))
tok=re.compile(r"[A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*")
# 生词标注：词 -> (词性,中文) 次数
ann=collections.defaultdict(collections.Counter)
for d in D:
    for s in d['S']:
        for w,p,z in s[3]:
            w=w.strip()
            if re.fullmatch(r"[A-Za-z][a-z'-]*",w): ann[w.lower()][(p,z)]+=1
IR=dict(better='better',best='best',worse='worse',worst='worst',more='more',most='most',less='less',least='least',people='people',left='left',felt='feel',saw='see',found='find',lives='life',men='man',women='woman',feet='foot',teeth='tooth',mice='mouse',children='child')
cap=collections.Counter();low=collections.Counter();df=collections.defaultdict(lambda:collections.defaultdict(set));cnt=collections.Counter();forms=collections.defaultdict(collections.Counter)
memo={}
def lem(w):
    if w in memo:return memo[w]
    r=None
    if w in IR:r=IR[w]
    else:
        L=getAllLemmas(w);c=set(x.lower() for v in L.values() for x in v)
        # 分词做形容词等：词本身被标成生词，而且不是动词变形时保留
        if not c:r=w
        else:
            c=sorted(c,key=lambda x:(-zf(x,'en'),len(x)))
            if w in c and not (w.endswith('ing') or w.endswith('ed') or w.endswith('s')): r=w
            else:r=c[0]
    memo[w]=r;return r
for i,d in enumerate(D):
    txt=[(s[0],s[1]) for s in d['S'] if s[1]]+[(t[0],' . '.join([t[2]]+t[3])) for t in d['T']]
    for sec,t in txt:
        for m in tok.finditer(t):
            w=m.group(0).replace('’',"'");
            if "'" in w: w=w.split("'")[0]
            if not w or len(w)<2: continue
            l=w.lower()
            if w[0].isupper() and w!=w.upper():
                cap[l]+=1
            else: low[l]+=1
            k=lem(l);df[k][d['t']].add(i);cnt[k]+=1;forms[k][l]+=1
N=collections.Counter(d['t'] for d in D)
pickle.dump(dict(ann={k:dict(v) for k,v in ann.items()},cap=cap,low=low,df={k:{t:sorted(s) for t,s in v.items()} for k,v in df.items()},cnt=cnt,forms={k:dict(v) for k,v in forms.items()},N=N,memo=memo),open('stat.pkl','wb'))
T=['71','72','81','82','91','mk','zk']
tot={k:sum(len(v.get(t,())) for t in T) for k,v in df.items()}
print(len(df),[ (n,sum(1 for v in tot.values() if v>=n)) for n in (1,2,3,4,5,6,8,10)])
# 去掉专名
def name(k):return sum(cap[f] for f in forms[k])>0.8*(sum(cap[f]+low[f] for f in forms[k]))
K=[k for k in df if not name(k) and zf(k,'en')>1.5 and len(k)>1]
print('去专名',len(K),[ (n,sum(1 for k in K if tot[k]>=n)) for n in (1,2,3,4,5,6,8,10)])
z={k:len(df[k].get('zk',()))+len(df[k].get('mk',())) for k in K}
print('中考',[ (n,sum(1 for k in K if z[k]>=n)) for n in (1,2,3,5,8,10,15,20,30,40)])
first=collections.Counter()
for k in K:
    if tot[k]<4:continue
    for t in T:
        if len(df[k].get(t,()))>=2:first[t]+=1;break
    else:first['none']+=1
print(first)
import random;random.seed(1)
for lo,hi in((3,3),(4,5),(6,9),(10,20)):print(lo,hi,' '.join(random.sample([k for k in K if lo<=tot[k]<=hi],60)))
