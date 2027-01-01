import re,pickle
from fam import stems,V,B
W=pickle.load(open('W.pkl','rb'));bad={x for x in open('fambad.txt').read().split() if not x.endswith('_')}
AFF={'-ful':'充满……的','-less':'没有……的','-ness':'变成名词，表示一种状态','-ment':'变成名词，表示行为或结果','-ion':'变成名词，表示行为或结果','-ation':'变成名词，表示行为或结果','-ition':'变成名词，表示行为或结果','-or':'做这件事的人或东西','-er':'做这件事的人或东西','-ist':'做这一行的人','-ian':'做这一行的人','-able':'可以……的','-ible':'可以……的','-al':'变成形容词，……的','-ous':'变成形容词，……的','-ive':'变成形容词，……的','-ity':'变成名词，表示性质','-ship':'变成名词，表示关系或身份','-hood':'变成名词，表示时期或身份','-en':'变成动词，使……','-ance':'变成名词','-ence':'变成名词','-y':'变成形容词，……的','-ing':'','-ed':'','-wards':'向……','-ward':'向……','-th':'变成名词','-ry':'变成名词','-ly':'变成副词，……地','-ize':'变成动词，使……','-dom':'变成名词','-ism':'变成名词',
'un-':'不；相反','dis-':'不；相反','im-':'不','in-':'不','re-':'再；重新','mis-':'错误地','over-':'过度','inter-':'在……之间；互相','en-':'变成动词，使……','under-':'在……下面','super-':'超级','self-':'自己'}
FIX={'beautifully':('beautiful','-ly'),'carefully':('careful','-ly'),'cheerfully':('cheerful','-ly'),'hopefully':('hopeful','-ly'),'painfully':('painful','-ly'),'peacefully':('peaceful','-ly'),'successfully':('successful','-ly'),'thankfully':('thankful','-ly'),'wonderfully':('wonderful','-ly'),'disability':('ability','dis-'),'disagreement':('disagree','-ment'),'mistake':('take','mis-'),'missing':('miss','-ing'),'misunderstanding':('misunderstand','-ing'),'unluckily':('unlucky','-ly'),'reaction':('react','-ion'),'interactive':('interact','-ive'),'donation':('donate','-ion'),'selfless':('self','-less'),'underground':('under','+ground'),'underwater':('under','+water'),'overall':('over','+all'),'overnight':('over','+night'),'overcome':('over','+come'),'oversleep':('sleep','over-'),'overweight':('weight','over-'),'superhero':('hero','super-'),'supermarket':('market','super-'),'inside':('in','+side'),'outside':('out','+side'),'indoor':('in','+door'),'income':('in','+come'),'spaceship':('space','+ship'),'international':('national','inter-'),'friendship':('friend','-ship'),'championship':('champion','-ship'),'leadership':('leader','-ship'),'worriedly':('worried','-ly'),'priceless':('price','-less')}
ADJEN=set('wooden golden fallen'.split())
def fam():
    out={}
    for w in W:
        if w in bad:continue
        if w in FIX:out[w]=FIX[w];continue
        o=stems(w)
        o=[(a,b) for a,b in o if not(b=='a-')]
        if not o:continue
        # 前缀优先于复合
        a,b=o[0]
        if b=='-y' and re.match(r'(.*)(ly)$',w) and len(o)>1:a,b=o[-1]
        out[w]=(a,b)
    return out
if __name__=='__main__':
    F=fam();import collections
    g=collections.defaultdict(list)
    for w,(a,b) in F.items():g[b if b[0]!='+' else '+'].append(f"{a}>{w}")
    for b,l in sorted(g.items()):print(b,len(l),' '.join(sorted(l)))
    need=sorted({a for a,b in F.values() if a not in W}|{b[1:] for a,b in F.values() if b[0]=='+' and b[1:] not in W});print('要写意思的基础词',len(need),' '.join(need))
