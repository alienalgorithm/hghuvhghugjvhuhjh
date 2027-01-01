import pickle,re,warnings;warnings.filterwarnings('ignore')
from lemminflect import getInflection as I
W=pickle.load(open('W.pkl','rb'));P=pickle.load(open('list.pkl','rb'));V='aeiou'
def reg(w,t):
    if t=='VBD':
        if w.endswith('e'):return {w+'d'}
        if re.search(r'[^aeiou]y$',w):return {w[:-1]+'ied'}
        return {w+'ed'}
    if t=='NNS':
        if re.search(r'(s|x|ch|sh)$',w):return {w+'es'}
        if re.search(r'[^aeiou]y$',w):return {w[:-1]+'ies'}
        return {w+'s'}
    if t=='JJR':
        if w.endswith('e'):return {w+'r'}
        if re.search(r'[^aeiou]y$',w):return {w[:-1]+'ier'}
        return {w+'er'}
out={}
for w,z in W.items():
    if '-' in w:continue
    r=[]
    pos=re.findall(r'(?:^| / )([a-z]+\.)',z)
    if 'v.' in pos:
        a=I(w,'VBD');b=I(w,'VBN')
        if a and b and (a[0] not in reg(w,'VBD') or b[0] not in reg(w,'VBD')):r.append(('v',a[0],b[0]))
    if 'n.' in pos:
        a=I(w,'NNS')
        if a and a[0] not in reg(w,'NNS') and a[0]!=w:r.append(('n',a[0]))
    if 'adj.' in pos or 'adv.' in pos:
        f=P['forms'][w]
        for x in f:
            if x!=w and re.search('er$',x) and x not in reg(w,'JJR'):r.append(('c',x))
    if r:out[w]=r
pickle.dump(out,open('irr.pkl','wb'))
print(len(out));print('  '.join(k+':'+'/'.join(','.join(x) for x in v) for k,v in sorted(out.items())))
