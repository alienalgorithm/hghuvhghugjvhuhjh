/* 每套试卷由哪些题型组成、各占几分。build_index.js 用它生成 data/parts.js，“记一次成绩”按它列题型，“按题型看”按它找题。
   partsOf(卷子) → { parts: [{ k: 题型, n: 满分, s: [[大题 id, [题号…] 或 ""（整个大题）], …], no: "1～10" }, …], full: 满分, ok: 加起来对不对得上 }，次序照原卷
   单独运行 node tools/parts.js：逐套核对各题型加起来是不是满分 */
const T = require("../topics.js");
const text = (x) => String(x === undefined || x === null ? "" : typeof x === "object" ? JSON.stringify(x) : x).replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
const r1 = (x) => Math.round(x * 10) / 10;
// 大题标题里写的总分：“满分 25 分”“共 40 分”“（第 15 题，9 分）”
function said(s) {
  const h = `${text(s.title)} ｜ ${text(s.subtitle)} ｜ ${text(s.instruction)}`;
  const m = h.match(/(?:共|满分|计)\s*(\d+(?:\.\d+)?)\s*分/) || text(s.title).match(/[，,（(]\s*(\d+(?:\.\d+)?)\s*分/);
  return m ? +m[1] : parseFloat(s.score || s.points) || 0;
}
const sum = (s, l) => r1((l || s.questions || []).reduce((a, q) => a + T.ptsOf(s, q), 0));
const CN = [["作文", /作文|写作|心灵之旅/, /writing|essay/], ["默写", /默写/, /dict|moxie/], ["诗歌鉴赏", /诗歌|古诗|诗词|探古诗/, /poem/], ["文学文化常识", /文化常识|文学常识/, /culture/], ["文言文阅读", /文言/, /wy/], ["名著阅读", /名著|整本书|读经典/, /classic|book|comp-q/], ["实用类文本", /非连续|说明文|议论文|实用类|新闻阅读/, /nf|info|arg/], ["文学类文本", /文学类|现代文|记叙文|散文|小说|赏美文/, /lit|^sec\d*-(?:ex|r\d|rd\d|read\d|modern)/]];
function cnPart(s, q) {
  const t = text(s.title), id = String(s.id || ""), st = text(q && q.stem);
  if (s.type === "writing") return "作文";
  const own = t.replace(/《[^》]*》/g, ""), head = own.split(/[·｜]/)[0], hits = (x) => CN.filter(([, re]) => re.test(x)), hit = hits(head).length ? hits(head) : hits(own);      // 先看大题自己的名字，后面的内容说明（“写作手法”之类）不算
  if (hit.some((x) => x[0] === "默写") && hit.some((x) => x[0] === "诗歌鉴赏")) return q && T.tagQuestion({ subject: "语文", grade: "" }, s, q).t === "古诗文名句默写" ? "默写" : "诗歌鉴赏";
  if (/积累|基础知识|语言之美|语言运用|语言表达|综合性学习/.test(t) && !/文言|名著/.test(t.slice(0, 8)) && !/默写/.test(t)) return "积累与运用";
  const by = hit[0] || CN.find(([, , re]) => re.test(id));
  if (by) return by[0];
  return /活动|任务/.test(t) || /lang|base|act|task/.test(id) || !st ? "积累与运用" : "积累与运用";
}
// 数学解答题：按考什么分
const MA = [["计算题", /有理数的运算|实数与二次根式|整式的加减|幂的运算|乘法公式|因式分解|^分式$|一元一次方程|二元一次方程组|^分式方程|一元二次方程|不等式/], ["统计与概率", /数据的收集|概率/], ["应用题", /应用题/], ["函数题", /函数/], ["圆", /^圆$/], ["几何题", /./]];
function maPart(p, s, q, zk, last) {
  const t = T.tagQuestion(p, s, q).t, st = text(q.stem), pts = T.ptsOf(s, q);
  const bare = st.replace(/^\s*(?:[（(][^（()）]*分[^（()）]*[）)]|[（(]?\d+[）)]|[①②])\s*/, "").trim(), read = /阅读|材料|定义|规律|观察下列|新运算|解答过程|解题过程|小明|小颖|方法/.test(st);
  if (last) return "压轴题";
  // 题面自己写明了做什么的，按题面
  if (!/阅读|材料/.test(st) && /^(?:（\d）)?(?:计算|化简|先化简|解方程|解不等式|解下列|分解因式|因式分解|用(?:简便|适当|配方|合适)|在数轴上|把下列各(?:数|式))/.test(bare)) return "计算题";
  if (/频数|扇形统计图|条形统计图|折线统计图|中位数|众数|抽样调查|问卷调查|随机抽取|随机调查|概率/.test(st)) return "统计与概率";
  if (/解应用题|进价|售价|购进|购买|利润/.test(st) && pts >= 5) return "应用题";
  if (!/函数|直角坐标/.test(st) && /空地|喷泉|游乐场|绿地|游客|旅游|每天|原计划|检修|出租车|快递|超重|水果店|超市/.test(st) && pts >= 5 && !/概率/.test(t)) return "应用题";
  if (/规律探究|有理数与数轴|平面直角坐标系|命题|尺规/.test(t)) return read && pts >= 8 ? "阅读探究题" : /坐标系/.test(t) ? "函数题" : /尺规|命题/.test(t) ? "几何题" : "计算题";
  if (t === "锐角三角函数") return /计算|°\s*[+\-−×]|sin\s*\d|tan\s*\d|cos\s*\d/.test(st) && pts <= 7 && !/如图|△|测量/.test(st) ? "计算题" : zk ? "解直角三角形" : "几何题";
  const k = (MA.find(([, re]) => re.test(t)) || ["几何题"])[0];
  if (k === "计算题" && pts >= 8 && /元|购买|工程|利润|进价|售价|速度|千米|商店|超市|每件|每个|租|运输|车间/.test(st)) return "应用题";
  if (k === "计算题" && pts >= 8 && read) return "阅读探究题";
  if (k === "计算题" && pts >= 6 && (st.match(/[\u4e00-\u9fa5]/g) || []).length >= 45) return "应用题";      // 题面长、又是方程和不等式的，是应用题
  if (k === "应用题" && !/元|千米|米|吨|件|个|名|人|天|小时|分钟|棵|套|箱|车/.test(st)) return "计算题";
  return k === "圆" && !zk ? "几何题" : k;
}
// 小问分开录的（23(1)、23(2)）合成一道大题来看
function whole(s) {
  const g = new Map(); (s.questions || []).forEach((q) => { const n = (String(q.num).match(/^\d+/) || [String(q.num)])[0]; if (!g.has(n)) g.set(n, []); g.get(n).push(q); });
  const as = new Map(); g.forEach((l) => { const o = l.length === 1 ? l[0] : Object.assign({}, l[0], { stem: l.map((q) => text(q.stem)).join(" "), keyPoint: l.map((q) => text(q.keyPoint)).join(" "), knowledgePoint: l.map((q) => text(q.knowledgePoint)).join(" "), points: sum(s, l), options: l.some((q) => (q.options || []).length > 1) ? l.find((q) => (q.options || []).length > 1).options : l[0].options }); l.forEach((q) => as.set(q, o)); });
  return as;
}
function phPart(s, q) {
  const t = text(s.title), st = text(q.stem), pts = T.ptsOf(s, q);
  if (s.type === "multi_mcq" || /多选|多项/.test(t)) return "多选题";
  if (s.type === "mcq" || (/选择|单选/.test(t) && !/非选择/.test(t))) return "单选题";
  const PH = { 填空: "填空题", 作图: "作图题", 计算: "计算题", 实验: "实验探究题" }, one = Object.keys(PH).filter((k) => t.includes(k)); if (one.length === 1) return PH[one[0]];
  if (one.length === 2 && one[1] === "作图" || one.join() === "作图,计算") return /画出|作出|画在|完成光路|画|设计.{0,12}电路/.test(st) && !/_{3,}|求[：:]/.test(st) && pts <= 4 ? "作图题" : PH[one.find((k) => k !== "作图")];      // “填空与作图”“作图与计算”
  if (q.mode === "draw" && pts <= 4 && /画|作出/.test(st)) return "作图题";
  if (/画出|作出|画在|完成光路/.test(st) && pts <= 4) return "作图题";
  if (/实验|探究|测量|装置|小组|猜想/.test(st) && pts >= 5 && !/求[：:]|求(?:出)?[（(]1/.test(st)) return "实验探究题";
  if (pts <= 4 && /_{2,}|选填/.test(st)) return "填空题";
  return /求|计算|多少|多大/.test(st) ? "计算题" : pts >= 5 ? "实验探究题" : "填空题";
}
function chPart(s, q) {
  const t = text(s.title), st = text(q.stem);
  if (s.type === "multi_mcq" || /多选|多项|不定项/.test(t)) return "多选题";
  if (s.type === "mcq" || (/选择|单选/.test(t) && !/非选择/.test(t))) return "单选题";
  if (/计算题/.test(t)) return "计算题"; if (/实验/.test(t) && !/计算|推断/.test(t)) return "实验探究题";
  const a = st.slice(0, 160);
  if (/化学符号|化学用语|化学式(?:填空|填在|表示)|书写化学式|写出下列.*(?:方程式|化学式|符号表达式)|选择合适的物质|选取合适的物质|选适当的物质|选择适当的物质|用数字/.test(a)) return "化学用语题";
  if (/实验室|装置|仪器|小组|做实验|进行实验|以实验|验证|活动一|猜想|提出问题|实验探究|项目式|探究(?:活动|学习|实验|物质)|制取/.test(a)) return "实验探究题";
  return "综合应用题";
}
// 原卷分值录得不全、或者和满分对不上的几套，按卷面写明的改
const FIX = { "jn-7-eng-b-zhangqiu-fin-2025": { 阅读理解: 30 }, "jn-9-his-huaiyin-ym1-2025": { 材料题: 52 }, "jn-9-math-b-licheng-mock1-2025": { 应用题: 10 }, "jn-9-zhongkao-phy-2026": { 填空题: 16, 作图题: 6, 计算题: 18, 实验探究题: 20 } };
const NAME = { 道法: "材料分析题", 历史: "材料题", 地理: "读图综合题", 生物: "非选择题" };
function keyOf(p, s, q, zk, last) {
  if (p.subject === "英语") { const k = T.enSection(s), t = text(s.title); return k === "作文" && /续写/.test(t) ? "读后续写" : k === "词汇与句子" && /汉译英|翻译|汉语意思/.test(t) ? "汉译英" : k; }
  if (p.subject === "语文") return cnPart(s, q);
  if (p.subject === "物理") return phPart(s, q);
  if (p.subject === "化学") return chPart(s, q);
  const t = text(s.title), pick = ["mcq", "multi_mcq"].includes(s.type) || (Array.isArray(q.options) && q.options.length > 1);
  if (p.subject === "数学") return pick ? (s.type === "multi_mcq" ? "多选题" : "选择题") : /填空/.test(t) ? "填空题" : maPart(p, s, q, zk, last);
  return pick ? "选择题" : NAME[p.subject] || "非选择题";
}
// 题号写成“16、17”“1～10”
function nos(l) {
  const a = [...new Set(l.map((n) => (String(n).match(/^\d+/) || [""])[0]).filter(Boolean).map(Number))].sort((x, y) => x - y); if (!a.length) return "";
  const g = []; a.forEach((n) => { const e = g[g.length - 1]; if (e && n === e[1] + 1) e[1] = n; else g.push([n, n]); });
  return `${g.map(([x, y]) => (x === y ? x : y === x + 1 ? `${x}、${y}` : `${x}～${y}`)).join("、")}`;
}
function partsOf(p, zk) {
  const full = parseFloat(p.totalScore) || 0, en = p.subject === "英语" && (full === 120 || full === 130), want = en ? 150 : full, secs = (p.sections || []).filter((s) => !/不计入总分/.test(text(s.title))).map((s) => {
    const qs = s.questions || [], by = new Map();
    if (s.type === "writing" || !qs.length) by.set(keyOf(p, s, {}, zk), qs);
    else { const as = ["数学", "物理", "化学"].includes(p.subject) ? whole(s) : null, tail = as && p.subject === "数学" && /解答/.test(text(s.title)) ? [...new Set([...as.values()])].slice(-2).filter((x, i, l) => T.ptsOf(s, x) >= (i === l.length - 1 ? 10 : 12)) : [];      // 最后两道、每道 12 分的是压轴题
      qs.forEach((q) => { const o = as ? as.get(q) : q, k = keyOf(p, s, o, zk, tail.includes(o)); if (!by.has(k)) by.set(k, []); by.get(k).push(q); }); }
    return { s, by, say: said(s), all: sum(s), wr: s.type === "writing" || !qs.length };
  });
  // 分值有三种写法：标题里的总分、每题分值加起来。先信标题，对不上满分再换
  const tries = [(x) => x.say || x.all, (x) => (x.say && Math.abs(x.say - x.all) < Math.max(3, x.say * 0.12) ? x.say : x.all || x.say), (x) => x.all || x.say].map((f) => {
    const m = new Map(); if (en && !secs.some((x) => x.by.has("听力"))) m.set("听力", { k: "听力", n: 150 - full, s: [], nums: [] });      // 当初只录了笔试的：原卷有听力
    secs.forEach((x) => {
      const tot = f(x), left = tot - x.all;
      x.by.forEach((l, k) => {
        if (!m.has(k)) m.set(k, { k, n: 0, s: [], nums: [] }); const y = m.get(k), one = x.by.size === 1; let n = one ? tot : sum(x.s, l);
        if (!one && Math.abs(left) > 0.5 && x.by.has("作图题") && x.by.size === 2) { const d = new Set(x.by.get("作图题").map((q) => parseInt(q.num, 10))).size * 3; n = k === "作图题" ? d : tot - d; }      // 填空和作图放在一个大题里：作图每题 3 分
        y.n += n; y.s.push([x.s.id, one ? "" : l.map((q) => String(q.num))]); y.nums.push(...l.map((q) => q.num));
      });
    });
    const out = [...m.values()], got = () => r1(out.reduce((a, x) => a + x.n, 0)), d = r1(want - got());
    const zero = out.filter((x) => !x.n); Object.entries(FIX[p.id] || {}).forEach(([k, n]) => { if (m.has(k)) m.get(k).n = n; });
    if (d > 0 && zero.length === 1 && !FIX[p.id]) zero[0].n = d; else if (!FIX[p.id] && d && Math.abs(d) < 1 && out.length) { const x = out.reduce((a, y) => (y.n > a.n ? y : a), out[0]); x.n = r1(x.n + d); }
    out.forEach((x) => { x.n = r1(x.n); });
    return { parts: out, full: want, sum: got(), ok: Math.abs(got() - want) < 0.6 && out.length > 1 && out.every((x) => x.n > 0) };
  });
  const r = tries.find((x) => x.ok) || tries[1]; r.parts.forEach((x) => { x.no = nos(x.nums); delete x.nums; }); return r;
}
// 存进 data/parts.js 的样子：t 题型名；p 每套卷子 [[题型, 满分, 题号, [[大题, "16,17" 或 0（整个大题一起做的）], …]], …]；x 加起来对不上满分的，不拿来当样子
function pack(list) {
  const t = [], ti = (k) => { let i = t.indexOf(k); if (i < 0) i = t.push(k) - 1; return i; }, p = {}, x = [];
  list.forEach(([paper, zk]) => {
    const r = partsOf(paper, zk); if (!r.parts.length || !r.parts.some((y) => y.n)) return; if (!r.ok) x.push(paper.id);
    const sec = new Map(paper.sections.map((s) => [s.id, s]));
    p[paper.id] = r.parts.map((y) => [ti(y.k), y.n, y.no, y.s.map(([id, l]) => { const s = sec.get(id); return [id, l === "" && (paper.subject === "英语" || s.passage || s.optionBank || s.type === "writing" || !(s.questions || []).length) ? 0 : (l || s.questions.map((q) => q.num)).join(",")]; })]);
  });
  return { t, p, x };
}
module.exports = { partsOf, pack };
if (require.main === module) {
  const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, ".."), run = (f) => { const w = {}; w.window = w; vm.createContext(w); vm.runInContext(fs.readFileSync(path.join(R, f), "utf8"), w); return w; }, F = require("../paper-find.js");
  const by = {}, bad = [], sig = {};
  for (const m of run("data/index.js").QC_INDEX.papers) { if (m.same) continue; const p = run(m.src).JINAN_PAPERS.find((x) => x.id === m.id), r = partsOf(p, F.isZk(m) || F.isMock(m)); const b = (by[m.subject] = by[m.subject] || [0, 0]); b[r.ok ? 0 : 1]++; const line = r.parts.map((x) => `${x.k}${x.n}`).join(" "); if (!r.ok) bad.push(`${m.subject} ${m.id} 满分 ${r.full}，加起来 ${r1(r.parts.reduce((a, x) => a + x.n, 0))}：${line}`); const g = `${m.subject} ${/^ym|^zk|^m/.test(m.k) ? "中考模拟" : m.grade}`; ((sig[g] = sig[g] || {})[line] = (sig[g][line] || 0) + 1); }
  console.log(Object.entries(by).map(([k, [a, b]]) => `${k} 对得上 ${a}，对不上 ${b}`).join("\n")); if (process.argv[2] === "-v") { console.log(bad.join("\n")); Object.entries(sig).forEach(([g, o]) => console.log(`\n【${g}】\n${Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 7).map((x) => `${x[1]}  ${x[0]}`).join("\n")}`)); }
}
