from auto import *
df,capn,alln,forms=build();T=['71','72','81','82','91','9b'];N=collections.Counter('9b' if d['t'] in('mk','zk') else d['t'] for d in D)
tot={k:sum(len(v.get(t,())) for t in T) for k,v in df.items()};z={k:len(v.get('9b',())) for k,v in df.items()}
KEEP=set('however besides unlike therefore secondly unfortunately thankfully internet lastly moreover meanwhile firstly'.split())
def term(k):
    r={t:len(df[k].get(t,()))/N[t] for t in T}
    for t in T:
        if r[t]>=.1 and len(df[k].get(t,()))>=3:return t
    for t in T:
        if len(df[k].get(t,()))>=2:return t
    return max(T,key=lambda t:r[t])
K=[k for k in df if (tot[k]>=4 or (tot[k]>=3 and z[k]>=1) or (tot[k]>=2 and len(df[k].get('zk',()))>=1)) and len(k)>1 and zf(k,'en')>1.3 and (capn[k]<=.8*alln[k] or k in KEEP)]
pickle.dump(dict(df={k:{t:sorted(s) for t,s in df[k].items()} for k in K},forms={k:dict(forms[k]) for k in K},tot={k:tot[k] for k in K},z={k:z[k] for k in K},term={k:term(k) for k in K},auto={k:auto(k,forms) for k in K},alln={k:alln[k] for k in K}),open('list.pkl','wb'))
if __name__=='__main__':
    print(len(K),sorted(collections.Counter(map(term,K)).items()))
    print(' '.join(sorted([k for k in K if term(k)=='71' ],key=lambda k:-tot[k])))
