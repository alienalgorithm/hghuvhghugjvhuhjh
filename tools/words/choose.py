# 给每个词的每个意思挑真题原句、真题小题
import json,pickle,re,collections
from auto import L,S as ST
P=pickle.load(open('list.pkl','rb'));W=pickle.load(open('W.pkl','rb'));G=json.load(open('tag.json'));BAS=set(open('excl.txt').read().split())
T=['71','72','81','82','91','9b'];TI={t:i for i,t in enumerate(T)};code=[('9b' if p[2] in('mk','zk') else p[2]) for p in G['P']];zk=[p[2]=='zk' for p in G['P']];exam=[p[2] in('zk','mk') for p in G['P']]
POS={'n.':('NOUN','PROPN'),'v.':('VERB','AUX'),'adj.':('ADJ',),'adv.':('ADV','PART'),'prep.':('ADP','SCONJ','ADV'),'conj.':('SCONJ','CCONJ','ADV','ADP'),'pron.':('PRON','DET','ADJ'),'num.':('NUM','ADJ','NOUN')}
def parse(z):
    out=[]
    for x in z.split(' / '):
        m=re.match(r'([a-z]+\.)(.*)',x);out.append((m[1],m[2]))
    return out
def keys(g):                       # 一个意思里可以在中文句子里找到的说法
    r=[]
    for a in re.split('[；;]',re.sub(r'（[^）]*[A-Za-z][^）]*）|\([^)]*\)','',g)):
        a=re.sub(r'（[^）]*）','',a).strip();
        b=a.replace('……','|').replace('（','').replace('）','')
        ps=[q.strip() for q in b.split('|') if q.strip()]
        for q in ps:
            q2=re.sub(r'(的|地)$','',q) if len(q)>1 else q
            if q2:r.append((q2,len(ps)>1))
    return r
idx=collections.defaultdict(list)
for i,s in enumerate(G['S']):
    seen={}
    for w,p in s['tk']:
        k=L(w.lower().replace('’',"'").split("'")[0])
        if k in W and k not in seen: seen[k]=(w,p)
        elif k in W and w.islower() and not seen[k][0].islower(): seen[k]=(w,p)
    for k,v in seen.items():idx[k].append((i,v))
term=P['term'];NOTE=re.compile(r'\s*[（(][^（()）]*[\u4e00-\u9fff][^（()）]*[)）]');BAD=re.compile(r'_{2,}|\bhttp|[\u4e00-\u9fff]|\*|\d{4,}:|…|\.\.\.')
def base(i,k):                     # 句子本身好不好（和意思无关）
    s=G['S'][i];en=NOTE.sub('',s['en']);n=len([1 for x in s['tk'] if x[1]!='HY']);sc=0
    if BAD.search(en) or s['h'] or n<4 or n>26 or not re.search(r'[.!?]["”’]?$',en):return -99
    if re.match(r'^["“]?[A-Z]{1}[a-z]*:|^[A-Z]:|^\W*\(?\d+[.)]',en):sc-=4
    if not re.match(r'^["“‘\']?[A-Z]',en):return -99
    if len(re.findall(r'[.!?]["”’]?\s+["“]?[A-Z]',en))>0:sc-=3
    if re.search(r'^["“]',en) and not re.search(r'["”]$|["”],? ',en):sc-=2
    if en.count('"')%2 or ('“' in en)!=('”' in en):sc-=6
    sc-=abs(n-10)*.25 if n<=14 else 1+(n-14)*.55
    t=TI[term[k]];hard=0
    for w,p in s['tk']:
        q=L(w.lower());
        if q==k or len(q)<2 or p in('PROPN','HY'):continue
        if q in W:
            if TI[term[q]]>t:hard+=1+.3*(TI[term[q]]-t)
        elif q not in BAS and w.islower():hard+=1.6
    sc-=hard*.9
    if en!=s['en']:sc-=1.5
    if re.search(r'[（(]',en) or re.search(r'[（(]',s['zh']):sc-=2.5
    if s.get('q'):sc-=2.5 if s['q']=='stem' else 4
    c=code[s['p']]
    if c==term[k]:sc+=1.6
    elif c in TI and TI[c]<t:sc+=.3
    elif c=='gz':sc-=2
    if re.match(r'^(And|But|So|Then|It|They|He|She|This|That|These|Those)\b',en):sc-=.8
    return sc
def sense(i,k,wp,pos,gl):          # 这句里的词是不是这个意思
    s=G['S'][i];zh=s['zh'];w,p=wp;sc=0;hit=''
    ks=keys(gl)
    for q,frag in sorted(ks,key=lambda x:-len(x[0])):
        if q in zh:
            hit=q;sc+=5 if len(q)>1 else 2.8;break
    okp=p in POS.get(pos,()) or p=='HY'
    for aw,ap,az in s['w']:
        if L(aw.lower())==k and ' ' not in aw:
            same=ap.startswith(pos.rstrip('.'))
            ov=any(q in az for q,_ in ks)
            if same and ov:sc+=6
            elif ov:sc+=3
            elif same:sc-=1
            else:sc-=5
            if not hit and same and ov:
                for a in re.split('[；;，、]',re.sub(r'（[^）]*）','',az)):
                    a=a.strip().rstrip('的地')
                    if a and a in zh:hit=a;break
    m=re.search(r'（([a-z][a-z \-]+)）',gl)
    if m:
        ph=m[1].replace('be ','').strip()
        if ph.split()[0] in s['en'].lower() and re.search(r'\b'+re.escape(ph).replace('\\ ',r'\s+(?:\w+\s+)?'),s['en'].lower()):sc+=6
        else:sc-=4
    if okp:sc+=3
    elif pos=='adj.' and re.search('(ed|ing|en|n)$',w) and p=='VERB':sc+=1
    else:sc-=4
    return sc,hit
if __name__=='__main__':
    out={};bad=[];nobase=[]
    for k,z in W.items():
        ss=parse(z);used=set();res=[]
        B={i:base(i,k) for i,_ in idx[k]}
        for pos,gl in ss:
            c=[]
            for i,wp in idx[k]:
                if B[i]<=-90:continue
                a,h=sense(i,k,wp,pos,gl)
                if a<(4.6 if len(ss)>1 else -1):continue
                c.append((a*1.0+B[i]+(1.5 if h else -3),i,h,wp[0],a))
            c.sort(reverse=True)
            c=[x for x in c if G['S'][x[1]]['en'] not in used]
            if not c:bad.append((k,pos+gl));continue
            used.add(G['S'][c[0][1]]['en']);res.append([pos,gl,c[:12]])
        out[k]=res
        if not res:nobase.append(k)
    pickle.dump(out,open('sel.pkl','wb'))
    print(len(W),'意思',sum(len(v) for v in out.values()),'没有句子的',len(bad));print('整个词没有句子的',len(nobase),' '.join(nobase))
