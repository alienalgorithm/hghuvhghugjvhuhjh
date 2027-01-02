/* 英语听力还缺什么：node tools/listen_todo.js   （不改网站文件；重写 docs/handoff/听力待补.md）
   三张表：没有录音的（题目都在，页面上默认折叠、不算分）；没有听力答案的；试卷文件里还没有听力题的 */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, ".."), rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const run = (f) => { const w = {}; w.window = w; vm.createContext(w); vm.runInContext(rd(f), w); return w; };
const C = run("paper-core.js").QCCore, Q = require("../paper-find.js"), off = [], noAns = [], none = [], ok = [];
for (const m of run("data/index.js").QC_INDEX.papers) {
  if (m.subject !== "英语" || m.same) continue;
  const s = rd(m.src), p = run(m.src).JINAN_PAPERS.find((x) => x.id === m.id), L = (p.sections || []).filter(C.isListening), row = [Q.label(m), m.src];
  if (!L.length) { none.push([...row, /含\s*(?:\d+\s*分)?听力|听力\s*\d+\s*分/.test(s) ? "原卷有听力" : ""]); continue; }
  (C.listenOff(p, L[0]) ? off : ok).push(row);
  const q = L.flatMap((x) => x.questions || []), n = q.filter((x) => !String(x.answer || "").trim()).length; if (n) noAns.push([...row, `${n} 题`]);
}
const sort = (l) => l.sort((a, b) => a[1].localeCompare(b[1])), table = (h, l) => `| ${h.join(" | ")} |\n|${h.map(() => "---").join("|")}|\n${sort(l).map((r) => `| ${r.join(" | ")} |`).join("\n")}\n`;
fs.writeFileSync(path.join(ROOT, "docs/handoff/听力待补.md"), `# 英语听力还缺什么

这个文件由 \`node tools/listen_todo.js\` 生成，补完以后重跑一遍。怎么补，看 \`交接文件.md\` 第二十二节。

有录音、正常算分的：${ok.length} 套。

## 一、有题目，没有录音（${off.length} 套）

页面上默认折叠，不算分。找到录音以后填上，就自动恢复正常。

${table(["试卷", "文件"], off)}
## 二、有题目，原卷没有附听力答案（${noAns.length} 套）

${table(["试卷", "文件", "缺答案"], noAns)}
## 三、试卷文件里还没有听力题（${none.length} 套）

录进来的时候就只录了笔试。要照原卷补，不能自己编题。

${table(["试卷", "文件", "备注"], none)}`);
console.log(`有录音 ${ok.length}，没录音（折叠）${off.length}，缺答案 ${noAns.length}，还没有听力题 ${none.length}（其中写明原卷有听力的 ${none.filter((x) => x[2]).length}）`);
