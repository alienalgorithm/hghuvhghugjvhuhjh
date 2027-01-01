// 每个英文句子（不含我们自己写的范文）标上词性；顺便收集完形、单选里的小题
const fs=require("fs");const {papers}=require("./load.js")();const model=require("wink-eng-lite-web-model"),nlp=require("wink-nlp")(model),its=nlp.its;
const code=new Map(JSON.parse(fs.readFileSync(__dirname+"/dump.json")).map(o=>[o.id,o.t]));
const clean=s=>String(s||"").replace(/\[\[\d+\|([^\]]+?)\]\]/g,"$1").replace(/<\/?u>/gi,"").replace(/\*\*/g,"").replace(/\s+/g," ").trim();
const S=[],Q=[];let n=0;
papers.forEach((p,pi)=>{(p.sections||[]).forEach((s,si)=>{const wr=s.type==="writing"||s.writingGuide;
 const qs=new Map((s.questions||[]).map(q=>[String(q.num),q]));
 if(!wr)(s.translation||[]).forEach((x,xi)=>{if(!x.en||!x.zh)return;const en=clean(x.en);if(!/[a-z]/.test(en))return;
  const d=nlp.readDoc(en).tokens(),w=d.out(),pos=d.out(its.pos),tk=[];w.forEach((t,i)=>{if(/^[A-Za-z]/.test(t))tk.push([t,pos[i]])});
  for(const m of en.matchAll(/[A-Za-z]+(?:-[A-Za-z]+)+/g))tk.push([m[0],"HY"]);
  S.push({p:pi,s:si,x:xi,en,zh:x.zh,h:x.heading?1:0,w:(x.words||[]).map(a=>[a.w,a.pos||"",a.zh||""]),tk});
  for(const m of x.en.matchAll(/\[\[(\d+)\|([^\]]+?)\]\]/g)){const q=qs.get(m[1]);if(q)Q.push({k:s.type,p:pi,s:si,x:xi,n:m[1],a:m[2],raw:x.en,zh:x.zh,o:q.options||[],oz:q.optionsZh||null,ans:String(q.answer||""),stem:q.stem||""});}
 });
 const add=(en0,zh,kind,num)=>{const en=clean(en0).replace(/^[A-D][.．、]\s*/,"");if(!zh||!/^[A-Z"“].*[.!?]["”]?$/.test(en)||/_{2,}/.test(en)||!/[a-z]/.test(en))return;
  const d=nlp.readDoc(en).tokens(),w=d.out(),pos=d.out(its.pos),tk=[];w.forEach((t,i)=>{if(/^[A-Za-z]/.test(t))tk.push([t,pos[i]])});for(const m of en.matchAll(/[A-Za-z]+(?:-[A-Za-z]+)+/g))tk.push([m[0],"HY"]);
  S.push({p:pi,s:si,x:-1,n:num,q:kind,en,zh:String(zh).replace(/^[A-D][.．、]\s*/,""),h:0,w:[],tk});};
 if(!wr)(s.questions||[]).forEach(q=>{const st=clean(q.stem);if(st===st.replace(/[\u4e00-\u9fff]/g,""))add(st,q.stemZh,"stem",String(q.num));if(q.optionsZh)(q.options||[]).forEach(o=>add(o,q.optionsZh[clean(o)[0]],"opt",String(q.num)))});
 if(s.type==="mcq")(s.questions||[]).forEach(q=>{if(/_{2,}/.test(q.stem||"")&&(q.options||[]).length>=3&&q.options.every(o=>/^[A-D][.．、]?\s*[A-Za-z' -]{1,22}$/.test(clean(o))))Q.push({k:"single",p:pi,s:si,n:String(q.num),raw:clean(q.stem),zh:q.stemZh||"",o:q.options,oz:q.optionsZh||null,ans:String(q.answer||"")})});
})});
fs.writeFileSync(__dirname+"/tag.json",JSON.stringify({P:papers.map(p=>[p.id,p.shortTitle||p.title,code.get(p.id),p.sections.map(s=>[s.id,s.title,s.type])]),S,Q}));
const c={};Q.forEach(q=>c[q.k]=(c[q.k]||0)+1);console.log(S.length,c);console.log(JSON.stringify(Q.filter(q=>q.k=="single").slice(0,3)),JSON.stringify(Q.filter(q=>q.k=="fill").slice(100,104)).slice(0,1500));
