# 生成网站用的单词数据 → data/words/
import json,re,pickle,collections,sys,os
import choose as C
from choose import G,W,T,TI,term,exam,zk,code
from wordfreq import zipf_frequency as zf
import famdo
DST=sys.argv[1] if len(sys.argv)>1 else __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)),"../../data/words");S=G['S'];P=G['P']
_,Q,occ=pickle.load(open('final0.pkl','rb'));M=pickle.load(open('M.pkl','rb'));sel={k:[[s['pos'],s['zh'],[(0,i,h,w) for i,w,h in s['ex']]] for s in v] for k,v in M.items()};IRR=pickle.load(open('irr.pkl','rb'))
def title(t):
    t=re.sub(r'英语(真题)?$','',t.strip());t=re.sub(r'^(\d\d\.\d+)\s*',r'\1 ',t);return t.replace('英语','').strip()
def sec(t,ty):
    m=re.search(r'([A-E])\s*篇',t) or re.search(r'(?:阅读理解|阅读)\s*([A-E])\b',t)
    if '听力' in t:return '听力'
    if '七选五' in t:return '阅读七选五'
    if '完形' in t:return '完形填空'
    if '补全对话' in t or '对话' in t and not m:return '补全对话'
    if m:return f'阅读 {m[1]} 篇'
    for a in('单句填空','短文填空','阅读填空','阅读表达','汉译英','翻译句子','情境运用','情景应用','书面表达'):
        if a in t:return a
    if re.search('单项选择|单项填空|单选',t):return '单项选择'
    if '填空' in t:return '阅读填空'
    t=re.sub(r'（.*$|\(.*$','',t);t=re.split(r'[·.、]',t)[-1].strip();t=re.sub(r'^(?:第[一二三四五六七]+[节部分]+\s*)+','',t);return {'作文':'书面表达','写作':'书面表达','短文写作':'书面表达','情景运用':'情境运用'}.get(t,t[:12]) or '阅读'
secs=collections.Counter()
used=sorted({p for k in sel for p in occ[k]}|{S[x[1]]['p'] for v in sel.values() for r in v for x in r[2]}|{q[2] for k in sel for q in Q.get(k,[])});PI={p:i for i,p in enumerate(used)}
pj=[]
for p in used:
    a,t,c,ss=P[p];L=[[s[0],sec(s[1],s[2])] for s in ss];secs.update(x[1] for x in L);pj.append([a,title(t),2 if c=='zk' else 1 if c=='mk' else 0,L])
ZK=sorted([p for p in used if zk[p]],key=lambda p:re.search(r'20\d\d',P[p][0])[0]);ZY=[re.search(r'20\d\d',P[p][0])[0] for p in ZK]
# 难度：越少见、越长、越晚学的越难
diff={}
for k in sel:
    n=len(k.replace('-',''));d=(5.0-zf(k,'en'))*1.0+.16*(n-6)+.22*TI[term[k]];diff[k]=d
v=sorted(diff.values());a,b=v[int(len(v)*.38)],v[int(len(v)*.78)];DL={k:0 if d<a else 1 if d<b else 2 for k,d in diff.items()}
# 构成、词族
F=famdo.fam();GL=dict(x.split('=') for x in open('gloss.txt').read().split())
def g1(w):
    if w in GL:return GL[w]
    if w in sel:return re.sub(r'（[^）]*）','',re.split(r'[；;]',sel[w][0][1])[0]).strip()
    if w in W:return re.sub(r'（[^）]*）','',re.split(r'[；;]',C.parse(W[w])[0][1])[0]).strip()
    return ''
miss=set();par={}
def root(w):
    while par.get(w,w)!=w:w=par[w]
    return w
how={}
for w,(x,y) in F.items():
    if w not in sel:continue
    if y[0]=='+':
        c=y[1:]
        if not g1(x) or not g1(c):miss|={z for z in(x,c) if not g1(z)};continue
        how[w]=f'{x}（{g1(x)}）＋ {c}（{g1(c)}）'
    else:
        if not g1(x):miss.add(x);continue
        aff={'-ful':'充满','-less':'没有','un-':'不','dis-':'不','im-':'不','in-':'不','re-':'再，重新','mis-':'错','over-':'过度','super-':'超级'}.get(y,'')
        af=y.strip('-')+(f'（{aff}）' if aff else '')
        how[w]=f'{af} ＋ {x}（{g1(x)}）' if y.endswith('-') else f'{x}（{g1(x)}）＋ {af}'
        par[root(w)]=root(x)
fam=collections.defaultdict(list)
for w in sel:fam[root(w)].append(w)
FAM={w:[x for x in sorted(l,key=len) if x!=w] for l in fam.values() if len(l)>1 for w in l}
BADIRR=set('beef equal fit rid kid map log self blend'.split())
FIXIRR={'broadcast':'过去式和过去分词 broadcast','lie':'躺：lay，lain　撒谎：lied，lied','light':'过去式和过去分词 lit','quit':'过去式和过去分词 quit','ski':'','lean':'','smell':'过去式和过去分词 smelled 或 smelt','spell':'过去式和过去分词 spelled 或 spelt','wake':'过去式 woke，过去分词 woken','shy':'','hide':'过去式 hid，过去分词 hidden','sheep':'复数还是 sheep','deer':'复数还是 deer','fish':'复数还是 fish','mouse':'复数 mice','bear':'过去式 bore，过去分词 borne','potato':'复数 potatoes','tomato':'复数 tomatoes'}
def irr(w):
    if w in FIXIRR:return FIXIRR[w]
    if w in BADIRR or w not in IRR:return ''
    o=[]
    for x in IRR[w]:
        if x[0]=='v':o.append(f'过去式和过去分词 {x[1]}' if x[1]==x[2] else f'过去式 {x[1]}，过去分词 {x[2]}')
        elif x[0]=='n':o.append(f'复数 {x[1]}')
        elif x[0]=='c':o.append(f'比较级 {x[1]}')
    return '；'.join(o)
ALT={}
from auto import VAR
for a,b in VAR.items():
    if b in sel and zf(a,'en')>2 and b not in('dad','mom','parent','bike','check','television','math','story','practice','license','program','tire','dialogue','catalogue','airplane') and a[:2]==b[:2]:ALT[b]=a
ALT.update({k:v for k,v in {'practice':'practise（动词）','program':'programme','tire':'tyre','license':'licence','math':'maths','airplane':'aeroplane'}.items() if k in sel})
ez={k:sum(1 for p in occ[k] if exam[p]) for k in sel}
def order(t):
    ks=[k for k in sel if term[k]==t];ks.sort(key=lambda k:(-(ez[k]>=20),-(ez[k]>=8),-(ez[k]>=3),len(sel[k])>=4,DL[k],-ez[k],k));out=[];seen=set()
    for k in ks:
        if k in seen:continue
        for x in [k]+[y for y in FAM.get(k,[]) if y in sel and term[y]==t]:
            if x not in seen:seen.add(x);out.append(x)
    return out
idxw=[];NOTE=C.NOTE
for t in T:
    det={};oc={}
    for k in order(t):
        rr=sel[k];zm=sum(1<<i for i,p in enumerate(ZK) if p in occ[k])
        idxw.append([k,TI[t],ez[k],zm,DL[k],len(occ[k]),[r[0]+'|'+r[1] for r in rr],how.get(k,''),irr(k),ALT.get(k,''),FAM.get(k,[])])
        es=[]
        for j,r in enumerate(rr):
            for x in r[2]:
                s=S[x[1]];es.append([j,x[3],s['en'],s['zh'],x[2] or '',PI[s['p']],s['s']])
        qs=[]
        for q in Q.get(k,[]):
            _,kd,p,si,xi,num,en,zh,a,o,oz,hint=q
            op=[re.sub(r'^[A-G][.．、]?\s*','',x).strip() for x in o];oo=[(oz or {}).get('ABCDEFG'[i],'') for i in range(len(op))]
            qs.append([{'cloze':0,'single':1,'fill':2}[kd],PI[p],si,num,en,zh,a,op,oo if any(oo) else 0,hint])
        det[k]={'e':es,'q':qs} if qs else {'e':es}
        ps=sorted(occ[k].items(),key=lambda a:(-zk[a[0]],-exam[a[0]],-P[a[0]][1].__len__()*0,a[0]))
        oc[k]=' '.join(f"{PI[p]}.{S[i]['s']}.{S[i]['x'] if S[i]['x']>=0 else 'q'+str(S[i].get('n'))}" for p,i in ps)
    for nm,o in((t,det),('o'+t,oc)):
        js=json.dumps(o,ensure_ascii=False,separators=(',',':'));open(f'{DST}/{nm}.js','w').write(f'(window.QC_WD=window.QC_WD||{{}})["{nm}"]={js};\n');print(nm,len(o),round(len(js.encode())/1024),'KB')
js=json.dumps(dict(n=len(idxw),ex=sum(1 for p in used if exam[p]),zk=ZY,papers=pj,w=idxw),ensure_ascii=False,separators=(',',':'));open(f'{DST}/index.js','w').write('window.QC_WORDS='+js+';\n');print('index',len(idxw),round(len(js.encode())/1024),'KB')
print('缺基础词意思',sorted(miss));print(secs);print('中考卷',ZY,'难度',collections.Counter(DL.values()))
print(collections.Counter((('高' if ez[k]>=20 else '中' if ez[k]>=8 else '低' if ez[k]>=3 else '少' if ez[k] else '无'),DL[k]) for k in sel))
pickle.dump((DL,how,FAM),open('x.pkl','wb'))
if len(sys.argv)>2:
    import random;random.seed(2)
    for d in(0,1,2):print(d,' '.join(random.sample([k for k in sel if DL[k]==d],45)))
    for k in random.sample(sorted(how),25):print(k,':',how[k],'|',irr(k),'|',FAM.get(k))
    print('英式',ALT)
