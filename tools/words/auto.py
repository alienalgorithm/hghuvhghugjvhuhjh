import pickle,collections,re,json

S=pickle.load(open('stat.pkl','rb'));D=json.load(open('dump.json'))
from wordfreq import zipf_frequency as zf
SEP=set('''reading interesting interested surprised surprising worried lost feeling excited exciting relaxed relaxing saying glasses bored boring drawing painting building meaning understanding meeting scared including finding closed stressed gardening fixed challenging experienced hidden crowded pleased missing tiring tired shocked focused organized latest filling endangered embarrassed amazed amazing satisfied loving touching balanced manners chopsticks recording headphones goods greeting willing crossing lasting skilled promising located impressed fried lyrics freezing detailed packaging annoying moved touched aged parking woods frightened confused married shopping cooking disappointed disappointing used following according clothes trousers pants shorts sunglasses scissors noodles snacks thanks belongings spelling printing advertising training beginning ending wedding clothing housing lighting engineering exhausted educated united polluted wounded injured broken frozen forgotten spoken written'''.split())
VAR=dict(grey='gray',honour='honor',traveller='traveler',recognise='recognize',colourful='colorful',behaviour='behavior',kilometre='kilometer',metre='meter',realise='realize',theatre='theater',favourite='favorite',programme='program',neighbourhood='neighborhood',neighbour='neighbor',humour='humor',centre='center',colour='color',mummy='mom',mommy='mom',mum='mom',licence='license',maths='math',organise='organize',organisation='organization',apologise='apologize',flavour='flavor',harbour='harbor',centimetre='centimeter',parents='parent',dad='dad',daddy='dad',storey='story',tyre='tire',aeroplane='airplane',practise='practice',cheque='check',cosy='cozy',sceptical='skeptical',labour='labor',litre='liter',dialog='dialogue',catalog='catalogue',analyse='analyze',bike='bike',tv='television')
# 人工指定的原形（工具认错的）
LEM=dict(data='data',media='media',bacteria='bacteria',dice='dice',pajamas='pajamas',species='species',series='series',news='news',physics='physics',politics='politics',mathematics='mathematics',sports='sport',politeness='politeness',mars='mars',bored='bored',born='born',during='during',something='something',nothing='nothing',anything='anything',everything='everything',morning='morning',evening='evening',ceiling='ceiling',pudding='pudding',sibling='sibling',darling='darling',spring='spring',string='string',bring='bring',king='king',ring='ring',thing='thing',wing='wing',swing='swing',sing='sing',red='red',bed='bed',need='need',feed='feed',seed='seed',speed='speed',hundred='hundred',indeed='indeed',bus='bus',gas='gas',yes='yes',less='less',thus='thus',plus='plus',virus='virus',campus='campus',focus='focus',means='mean',works='work',left='left',further='further',farther='far',elder='elder',hers='hers',others='other',ours='ours',theirs='theirs',yours='yours',older='old',shaped='shape',calories='calorie',mooncakes='mooncake',websites='website',smartphones='smartphone',workmates='workmate',figurines='figurine',missed='miss',chatbots='chatbot')
LEM.update({'passers-by':'passer-by','e-books':'e-book','hardworking':'hard-working','environment-friendly':'eco-friendly','hand-made':'handmade','home-made':'homemade','dumplings':'dumpling','expectations':'expectation','labs':'lab'})
def L(l):
    if l in SEP:r=l
    elif l in LEM:r=LEM[l]
    else:r=S['memo'].get(l,l)
    return VAR.get(l) or VAR.get(r,r)
def build():
    df=collections.defaultdict(lambda:collections.defaultdict(set));capn=collections.Counter();alln=collections.Counter();forms=collections.defaultdict(collections.Counter)
    tok=re.compile(r"[A-Za-z]+(?:['’][A-Za-z]+)?(?:-[A-Za-z]+)*")
    for i,d in enumerate(D):
        t='9b' if d['t'] in('mk','zk') else d['t']
        for x in [s[1] for s in d['S'] if s[1]]+[' . '.join([q[2]]+q[3]) for q in d['T']]:
            for m in tok.finditer(x):
                w=m.group(0).replace('’',"'").split("'")[0]
                if len(w)<2:continue
                l=w.lower();k=L(l);df[k][t].add(i);alln[k]+=1;forms[k][l]+=1
                if w[0].isupper() and w!=w.upper():capn[k]+=1
                if d['t']=='zk':df[k]['zk'].add(i)
    return df,capn,alln,forms
ORD=['n.','pron.','v.','adj.','adv.','prep.','conj.','num.','int.']
def npos(p):
    p=p.lower().replace('modal ','').replace('aux. ','').replace('link ','')
    for o in('pron.','prep.','conj.','num.','int.','adj.','adv.','n.','v.'):
        if p.startswith(o.rstrip('.')):return o
    if p.startswith('vt') or p.startswith('vi'):return 'v.'
    return None
def pieces(z):
    z=re.sub(r'〔[^〕]*〕|（[^）]*）|\([^)]*\)|\[[^\]]*\]','',z)
    return [x.strip(' 。.…') if len(x)>2 and '……' not in x else x.strip(' 。') for x in re.split(r'[；;，,/]',z) if x.strip(' 。')]
def auto(k,forms):
    W=collections.defaultdict(collections.Counter)
    for f in set(list(forms[k])+[k]):
        if f!=k and not (L(f)==k):continue
        for (p,z),n in S['ann'].get(f,{}).items():
            q=npos(p)
            if not q:continue
            if f!=k and q!='v.' and re.search(r'(ing|ed)$',f):continue
            for i,x in enumerate(pieces(z)[:3]):W[q][x]+=n*(1,.75,.5)[i]
    tot=sum(sum(c.values()) for c in W.values())
    if not tot:return ''
    out=[]
    for q,c in sorted(W.items(),key=lambda x:-sum(x[1].values())):
        s=sum(c.values())
        if s<.15*tot or (s<2 and out):continue
        top=c.most_common(1)[0][1];P=[]
        for x,n in c.most_common(8):
            if n<.28*top:break
            if any(x.rstrip('的地') in y or y.rstrip('的地') in x for y in P):continue
            P.append(x)
            if len(P)==3:break
        out.append(q+'；'.join(P))
    return ' / '.join(out)
