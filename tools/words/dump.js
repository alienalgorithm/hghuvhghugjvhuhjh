// 把每套卷的英文句子（带中文、生词标注）和题目文字导出来，给下一步统计
const fs=require("fs");const {papers,meta}=require("./load.js")();
const code=p=>{const m=meta.get(p.id),g={七年级:7,八年级:8,九年级:9}[m.grade];if(!g)return "gz";const t=[m.term,m.examType,p.id].join(" ");
 if(/中考真题/.test([m.term,m.examType].join(" "))&&/zhongkao/.test(p.id))return "zk";
 if(/中考|一模|二模|三模|mokao|zk-sit/.test(t)&&g===9)return "mk";
 if(/-b-|下册|下学期/.test(t))return g+"2";return g+"1"};
const clean=s=>String(s||"").replace(/\[\[[^|\]]*\|([^\]]*)\]\]/g,"$1").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&#39;/g,"'");
const out=papers.map(p=>{const S=[],T=[];(p.sections||[]).forEach(s=>{const wr=s.type==="writing"||s.writingGuide;(wr?[]:s.translation||[]).forEach(x=>S.push([s.id,clean(x.en),x.zh||"",(x.words||[]).map(w=>[w.w,w.pos||"",w.zh||""])]));
 (s.questions||[]).forEach(q=>{T.push([s.id,String(q.num||q.id),clean(q.stem),(q.options||[]).map(clean),q.stemZh||"",q.optionsZh||null,String(q.answer||"")])});
 const g=s.writingGuide;if(g&&g.keyVocab)S.push([s.id,"","",g.keyVocab.map(w=>[w.w,w.pos||"",w.zh||""])]);});
 return {id:p.id,t:code(p),title:p.shortTitle||p.title,S,T}});
fs.writeFileSync(__dirname+"/dump.json",JSON.stringify(out));
const c={};out.forEach(o=>c[o.t]=(c[o.t]||0)+1);console.log(c,out.reduce((a,o)=>a+o.S.length,0),"句",out.reduce((a,o)=>a+o.T.length,0),"题");
console.log(out.filter(o=>o.t=="zk"||o.t=="gz").map(o=>o.id+" "+o.title).join("\n"));
