import pickle,re
from wordfreq import zipf_frequency as zf
W=pickle.load(open('W.pkl','rb'));B=set(open('excl.txt').read().split());V=set(W)|{b for b in B if len(b)>2}
SUF=[('fully',''),('ly',''),('ful',''),('less',''),('ness',''),('ment',''),('ation',''),('ition',''),('ion',''),('or',''),('er',''),('ist',''),('ian',''),('able',''),('ible',''),('al',''),('ous',''),('ive',''),('ity',''),('ship',''),('hood',''),('en',''),('ance',''),('ence',''),('y',''),('ing',''),('ed',''),('ward',''),('wards',''),('th',''),('ese',''),('ism',''),('ize',''),('ry',''),('dom','')]
PRE=['un','dis','im','in','ir','re','over','mis','non','inter','en','under','pre','self','mid','super','a']
def stems(w):
    o=[]
    for s,_ in SUF:
        if w.endswith(s) and len(w)-len(s)>=3:
            r=w[:-len(s)];c=[r,r+'e']
            if r.endswith('i'):c.append(r[:-1]+'y')
            if len(r)>3 and r[-1]==r[-2]:c.append(r[:-1])
            if s=='ly' and r.endswith('b') or s=='ly' and r.endswith('p') or s=='ly' and r.endswith('t'):c.append(r+'le')
            if s in('ion','ation') : c+= [r+'t',r+'te',r+'y']
            if s=='y' and r.endswith('l'):c.append(r+'e')
            for x in c:
                if x in V and x!=w:o.append((x,'-'+s));break
    for p in PRE:
        if w.startswith(p) and w[len(p):] in V and len(w)-len(p)>=3:o.append((w[len(p):],p+'-'))
    for i in range(3,len(w)-2):
        a,b=w[:i],w[i:].lstrip('-')
        if a in V and b in V:o.append((a,'+'+b))
    return o
if __name__=='__main__':
    R=[]
    for w in sorted(W):
        o=stems(w)
        if o:R.append(w+'='+'|'.join(a+b for a,b in o))
    print(len(R));print('  '.join(R))
