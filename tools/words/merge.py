import pickle,re
P=pickle.load(open('list.pkl','rb'));X=set(open('excl.txt').read().split());F={};dup=[]
for t in('71','72','81','82','91','9b','new','last'):
    for l in open(f'fix{t}.txt'):
        l=l.strip()
        if l.startswith('x '):X|=set(l[2:].split());continue
        if not l or l[0]=='#' or '|' not in l:continue
        k,z=l.split('|',1)
        if k in F and F[k]!=z:dup.append(k)
        F[k]=z
for k in F:X.discard(k)
W={k:F.get(k) or P['auto'][k] for k in P['tot'] if k not in X}
miss=[k for k in F if k not in P['tot']];empty=[k for k in W if not W[k]]
if __name__=='__main__':
    print(len(W),'重复写的',dup,'\n词表里没有的',miss,'\n没有释义的',empty)
    import collections;print(collections.Counter(P['term'][k] for k in W))
pickle.dump(W,open('W.pkl','wb'))
