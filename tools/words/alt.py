# 用法：alt.py 词#号 …  列出这个意思可换的真题句子（带编号）
import sys,pickle
from choose import G
sel,Q,occ=pickle.load(open('final.pkl','rb'));S=G['S']
for a in sys.argv[1:]:
    k,j=a.split('#');pos,gl,e,c=sel[k][int(j)-1];print(a,pos,gl)
    for n,x in enumerate(c):print(f"  [{n}] {S[x[1]]['en']} | {S[x[1]]['zh']} | {x[2] or '？'}")
