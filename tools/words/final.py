import json,pickle,re,collections
import choose as C
from choose import G,W,idx,parse,base,sense,term,TI,T,code,zk,exam,NOTE,BAS
from auto import L
from wordfreq import zipf_frequency as zf
S=G['S'];P=G['P'];BAN=[l.rstrip('\n').split('|') for l in open('ban.txt') if '|' in l]
def banned(k,pos,en):return any(a==k and (not b or b==pos) and c in en for a,b,c in BAN)
# 每个词在哪些试卷出现：每套留一句（优先有译文、最像生词表里标过的）
occ={}
for k in W:
    d={}
    for i,wp in idx[k]:
        s=S[i];p=s['p']
        if code[p]=='gz':continue
        v=(s['x']>=0,not s['h'],any(L(a.lower())==k for a,_,_ in s['w']),-abs(len(s['tk'])-12))
        if p not in d or v>d[p][0]:d[p]=(v,i)
    occ[k]={p:i for p,(_,i) in d.items()}
def pick():
    out={}
    for k,z in W.items():
        ss=parse(z);B={i:base(i,k) for i,_ in idx[k]};used=set();res=[]
        for pos,gl in ss:
            c=[]
            for i,wp in idx[k]:
                if B[i]<=-90 or code[S[i]['p']]=='gz' or banned(k,pos,S[i]['en']):continue
                a,h=sense(i,k,wp,pos,gl)
                if a<(4.6 if len(ss)>1 else -1):continue
                c.append((a+B[i]+(1.5 if h else -3),i,h,wp[0],a))
            c.sort(reverse=True);c=[x for x in c if S[x[1]]['en'] not in used]
            if not c:continue
            a=c[0];used.add(S[a[1]]['en'])
            b=[x for x in c[1:] if x[2] and x[4]>=8 and exam[S[x[1]]['p']] and S[x[1]]['p']!=S[a[1]]['p'] and S[x[1]]['en'] not in used and x[0]>a[0]-9]
            b.sort(key=lambda x:-(x[0]+(3 if zk[S[x[1]]['p']] else 0)))
            e=[a]+b[:1]
            if b:used.add(S[b[0][1]]['en'])
            res.append([pos,gl,e,c[:14]])
        if res:out[k]=res
    return out
# 真题小题
SX={(s['p'],s['s'],s['x']):i for i,s in enumerate(S) if s['x']>=0};blank=re.compile(r'\[\[(\d+)\|([^\]]+?)\]\]')
def quest():
    Q=collections.defaultdict(list)
    for q in G['Q']:
        if q['k'] not in('cloze','fill','single') or code[q['p']]=='gz':continue
        if q['k']=='single':
            m=[o for o in q['o'] if o.strip().startswith(q['ans'][:1])]
            if not m:continue
            a=re.sub(r'^[A-D][.．、]?\s*','',m[0]).strip();en=re.sub(r'_{2,}','____',q['raw']);i=None
        else:
            a=q['a'].strip();i=SX.get((q['p'],q['s'],q['x']))
            en=blank.sub(lambda m:'____' if m[1]==q['n'] else m[2],q['raw'])
        en=re.sub(r'</?u>|\*\*','',en).strip();zh=q['zh']
        if q['k']=='cloze' and len([o for o in q['o'] if re.sub(r'^[A-D][.．、]?\s*','',re.sub(r'</?u>|\*\*','',o)).strip().lower()==a.lower()])!=1:continue
        if q['k']!='fill' and re.search(r'[\u4e00-\u9fff]',''.join(q['o'])):continue
        if en.count('____')!=1 or not zh or not a or len(en)<12:continue
        n=len(re.findall(r"[A-Za-z]+",en))
        if n>30 or n<4:continue
        t=a.split()
        if len(t)>1 and q['k']!='cloze':continue
        ks={L(x.lower()) for x in t if x[0].isalpha()}&set(W)
        if len(t)>1:ks={x for x in ks if len(t)<=3 and t[0].lower() and L(t[0].lower())==x}
        for k in ks:
            hint=''
            if q['k']=='fill':
                m=re.search(r'[（(]\s*([a-zA-Z]+)\s*[)）]',q.get('stem') or '');hint=m[1] if m else ''
            sc=-(abs(n-11)*.3)+(base(i,k) if i is not None and base(i,k)>-90 else -4)+(3 if zk[q['p']] else 1.5 if exam[q['p']] else 0)
            if q['oz'] and q['k']!='fill':sc+=1
            if code[q['p']]==term[k]:sc+=1
            Q[k].append((sc,q['k'],q['p'],q['s'],q['x'] if 'x' in q else -1,q['n'],en,zh,a,q['o'],q['oz'],hint))
    out={}
    for k,v in Q.items():
        v.sort(key=lambda x:-x[0]);r=[];seen=set()
        for kind in(('cloze','single'),('fill',)):
            for x in v:
                if x[1] in kind and x[6] not in seen:r.append(x);seen.add(x[6]);break
        out[k]=r
    return out
if __name__=='__main__':
    sel=pick();Q=quest();pickle.dump((sel,Q,occ),open('final0.pkl','wb'))
    print('词',len(sel),'意思',sum(map(len,sel.values())),'有真题小题',sum(1 for k in sel if Q.get(k)),'有选择',sum(1 for k in sel if any(x[1]!='fill' for x in Q.get(k,[]))),'有填空',sum(1 for k in sel if any(x[1]=='fill' for x in Q.get(k,[]))),'两句',sum(1 for v in sel.values() for r in v if len(r[2])>1))
    ez={k:sum(1 for p in occ[k] if exam[p]) for k in sel};b=collections.Counter('20+' if n>=20 else '8-19' if n>=8 else '3-7' if n>=3 else '1-2' if n else '0' for n in ez.values());print('中考频率',b)
    print('没选上',[k for k in W if k not in sel]);print(collections.Counter(term[k] for k in sel))
    import random;random.seed(3)
    for k in random.sample(sorted(Q),8):print(k,Q[k][0][1:])
