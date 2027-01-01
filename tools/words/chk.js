const fs=require("fs"),path=require("path").resolve(__dirname,"../..");global.window={};
for(const f of fs.readdirSync(path+"/data/words"))eval(fs.readFileSync(path+"/data/words/"+f,"utf8"));
eval(fs.readFileSync(path+"/audio/manifest.js","utf8"));
const W=window.QC_WORDS,A=window.QC_AUDIO;const T=["71","72","81","82","91","9b"];let bad=0;const say=(...a)=>{bad++;if(bad<60)console.log(...a)};
const seen=new Set();const {papers}=require("./load.js")();const PP=new Map(papers.map(p=>[p.id,p]));
const strip=en=>String(en).replace(/\s*[（(][^（()）]*[\u4e00-\u9fff][^（()）]*[)）](?=[A-Za-z])/g," ").replace(/\s*[（(][^（()）]*[\u4e00-\u9fff][^（()）]*[)）]/g,"").replace(/^\s*(?:[•·●▪]\s*|\d{1,2}\s*[.．、]\s*)/,"");
const clean=s=>String(s||"").replace(/\[\[\d+\|([^\]]+?)\]\]/g,"$1").replace(/<\/?u>/gi,"").replace(/\*\*/g,"").replace(/\s+/g," ").trim();
const sents=new Map();for(const p of papers)p.sections.forEach((s,i)=>{const wr=s.type==="writing"||s.writingGuide;(s.translation||[]).forEach(t=>sents.set(p.id+"|"+i+"|"+clean(t.en),wr?0:t.zh));});
let ne=0,nq=0,nt=0;
for(const w of W.w){const k=w[0];if(seen.has(k))say("重复",k);seen.add(k);const d=window.QC_WD[T[w[1]]][k];if(!d){say("没有例句",k);continue}
 w[6].forEach((s,j)=>{const z=s.split("|");if(!/^(n|v|adj|adv|prep|conj|pron|num|int)\.$/.test(z[0]))say("词性",k,s);if(!z[1]||/[;,]|；$/.test(z[1]))say("释义",k,s);if(!d.e.some(x=>x[0]===j))say("意思没有例句",k,s)});
 for(const x of d.e){ne++;const [j,f,en,zh,h,p,s]=x;const re=new RegExp("(^|[^A-Za-z])("+f.replace(/[-']/g,"\\$&")+")(?![A-Za-z])","i");if(!re.test(strip(en)))say("句子里没有词形",k,f,en);if(h&&!zh.includes(h))say("译文里没有",k,h,zh);const P=W.papers[p];const key=P[0]+"|"+s+"|"+en;if(!sents.has(key)){const q=PP.get(P[0]).sections[s].questions.some(q=>clean(q.stem)===en||(q.options||[]).some(o=>clean(o).replace(/^[A-D][.．、]\s*/,"")===en));if(!q)say("试卷里找不到这句",k,en,P[0],s)}else if(!sents.get(key))say("来自范文",k,en)}
 for(const q of d.q||[]){nq++;const P=PP.get(W.papers[q[1]][0]),S=P.sections[q[2]],Q=S.questions.find(x=>String(x.num)===q[3]);if(!Q)say("没有这道题",k,q);else if(q[0]<2&&q[7].filter(o=>o.toLowerCase()===q[6].toLowerCase()).length!==1)say("选项对不上",k,q[6],q[7]);if(q[4].split("____").length!==2)say("空",k,q[4])}
 const o=window.QC_WD["o"+T[w[1]]][k].split(" ");nt+=o.length;if(o.length!==w[5])say("套数",k);for(const x of o){const [p,s,i]=x.split(".");const S=PP.get(W.papers[p][0]).sections[s];if(!S||(i[0]==="q"?!S.questions.some(q=>String(q.num)===i.slice(1)):!S.translation[i]))say("出处",k,x);if(S.writingGuide||S.type==="writing")say("出处是写作",k,x)}}
console.log("词",W.w.length,"例句",ne,"真题小题",nq,"出处",nt,"问题",bad);
