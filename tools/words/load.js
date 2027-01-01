// 读入全部英语试卷，供统计用
const fs=require("fs"),path=require("path"),vm=require("vm");const R=require("path").resolve(__dirname,"../..");
module.exports=()=>{const c=vm.createContext({console:{log(){},warn(){},error(){}},setTimeout(){},document:{addEventListener(){},querySelectorAll:()=>[],getElementById:()=>null}});c.window=c;c.globalThis=c;
const run=f=>vm.runInContext(fs.readFileSync(path.join(R,f),"utf8"),c,{filename:f});
run("data/index.js");const ids=new Map(c.QC_INDEX.papers.filter(p=>p.subject==="英语").map(p=>[p.id,p]));
run("paper-core.js");
for(const m of ids.values())run(m.src);
const all=[...(c.JINAN_PAPERS||[]),...(c.JINAN_EXAMS||[])].filter(p=>ids.has(p.id));all.forEach(p=>c.QCCore.normalizePaper(p));
return {papers:all,meta:ids,c};};
