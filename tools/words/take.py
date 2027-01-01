# 从 list.json 生成 M.pkl：按“试卷＋大题＋原句”找到句子，找不到就报出来
import pickle,json
S=json.load(open('tag.json'))['S'];I={}
for i,s in enumerate(S):I.setdefault((s['p'],s['s'],s['en']),i)
M={};bad=0
for k,v in json.load(open('list.json')).items():
    M[k]=[]
    for pos,zh,ex in v:
        e=[]
        for p,s,en,w,h in ex:
            i=I.get((p,s,en))
            if i is None or (h and h not in S[i]['zh']):bad+=1;print('例句对不上',k,p,s,en)
            else:e.append((i,w,h))
        if e:M[k].append(dict(pos=pos,zh=zh,ex=e))
        else:print('没有例句',k,pos,zh)
pickle.dump(M,open('M.pkl','wb'));print(len(M),'个词，对不上的例句',bad)
