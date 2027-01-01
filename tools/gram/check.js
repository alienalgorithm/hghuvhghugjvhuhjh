#!/usr/bin/env node
// 检查写好的语法讲解：node tools/gram/check.js [编号…]。查字数、格式、不该用的词，还查标了出处的句子和试卷里的原句是不是一字不差
const fs = require("fs"), path = require("path"), vm = require("vm"), G = require("./points.js"), ROOT = path.join(__dirname, "../.."), SRC = path.join(__dirname, "src"), only = process.argv.slice(2);
const d = require("./collect.js")(), ks = new Set(Object.values(d).flatMap((x) => x.q.map((q) => q.k)));
const len = (s) => Math.round([...String(s).replace(/\*\*/g, "")].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? 0.5 : 1), 0)), norm = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\[\[\d+\|([^\]]*)\]\]/g, "$1").replace(/[（(][^）)]*[\u4e00-\u9fa5][^）)]*[）)]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const BAN = /必杀|秒杀|王牌|铁律|雷区|避坑|母题|吃透|闭环|赋能|底层逻辑|核心考点|高频|满分|硬核|终极|万能|口诀|必考|同学们|孩子|！|「|」|【|】|[\u{1F300}-\u{1FAFF}]/u;
// 试卷里的全部句子
const idx = {}, ctx = vm.createContext({ console: { log() {} } }); ctx.window = ctx; vm.runInContext(fs.readFileSync(path.join(ROOT, "data/index.js"), "utf8"), ctx); const src = new Map(ctx.QC_INDEX.papers.map((p) => [p.id, p.src]));
const sent = (k) => { const [pid, sid, i] = k.split("|"); if (!idx[pid]) { idx[pid] = {}; if (!src.has(pid)) return null; const c = vm.createContext({ console: { log() {} } }); c.window = c; c.JINAN_PAPERS = []; vm.runInContext(fs.readFileSync(path.join(ROOT, src.get(pid)), "utf8"), c); const p = [...c.JINAN_PAPERS, ...(c.JINAN_EXAMS || [])].find((x) => x.id === pid); (p ? p.sections : []).forEach((s) => { idx[pid][s.id] = { t: (s.translation || []).map((x) => norm(x.en)), all: norm(JSON.stringify([s.passage, s.questions, s.translation])) }; }); } const s = idx[pid][sid]; return s ? { one: s.t[+i], all: s.all } : null; };
let bad = 0, n = 0;
(only.length ? only : fs.readdirSync(SRC).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5))).forEach((id) => {
  const E = [], e = (m) => E.push(m); let j; try { j = JSON.parse(fs.readFileSync(path.join(SRC, id + ".json"), "utf8")); } catch (x) { console.log(id, "读不了：" + x.message); bad++; return; } n++;
  const lim = (s, k, w) => { if (typeof s !== "string" || !s.trim()) e(w + " 是空的"); else if (len(s) > k) e(`${w} 有 ${len(s)} 字，超过 ${k}：${s.slice(0, 30)}…`); };
  const real = (en, k, w) => { const s = sent(k); if (!s) e(`${w} 出处不存在：${k}`); else if (s.one !== norm(en) && !(norm(en).length > 12 && s.all.includes(norm(en)))) e(`${w} 和试卷原句不一样：${en.slice(0, 60)}（${k}）`); };
  (function walk(o) { if (typeof o === "string") { if (BAN.test(o)) e(`不该用的词“${o.match(BAN)[0]}”：${o.slice(0, 30)}`); if (o.split("**").length % 2 === 0) e("** 没有成对：" + o.slice(0, 30)); } else if (o && typeof o === "object") Object.values(o).forEach(walk); })(j);
  if (j.id !== id) e("id 不对"); lim(j.say, 46, "say"); if (!Array.isArray(j.parts) || j.parts.length < 4 || j.parts.length > 9) e("小点要 4～9 个");
  const seen = new Set(); let cuts = 0, mks = 0;
  (j.parts || []).forEach((p, i) => { const w = `第 ${i + 1} 个小点`; lim(p.t, 16, w + "名字"); lim(p.say, 46, w + " say"); if (p.eg) lim(p.eg, 120, w + " eg"); if (!p.pts && !p.tb) e(w + " 没有 pts 也没有 tb");
    if (p.pts && (p.pts.length < 2 || p.pts.length > 7)) e(w + " pts 行数不对"); (p.pts || []).forEach((x) => { if (x.length !== 2) e(w + " pts 格式不对"); else { if (len(x[0]) > 9) e(w + " 标签太长：" + x[0]); lim(x[1], 62, w + " pts"); } });
    if (p.tb) { if (p.tb.r.some((r) => r.length !== p.tb.h.length)) e(w + " 表格列数不齐"); if (p.tb.r.length > 10 || p.tb.h.length > 4) e(w + " 表格太大"); p.tb.r.flat().forEach((c) => { if (len(c) > 42) e(w + " 表格格子太长：" + c.slice(0, 24)); }); }
    const c = p.ck || {}; lim(c.q, 80, w + " ck.q"); lim(c.why, 75, w + " ck.why"); if (!Array.isArray(c.o) || c.o.length !== 3 || !(c.a >= 0 && c.a <= 2) || new Set(c.o).size !== 3) e(w + " ck 选项不对");
    (p.q || []).forEach((k) => { if (!ks.has(k)) e(w + " 没有这道题：" + k); if (seen.has(k)) e(w + " 题目重复：" + k); seen.add(k); });
    (p.x || []).forEach((x) => { const v = `${w} ${x.k}`;
      if (x.k === "cut") { cuts++; const en = x.en.map((y) => y[0]).join(" "); if (x.en.length < 2 || x.en.length > 8) e(v + " 块数不对"); x.en.forEach((y) => { if (!y[0] || !y[1]) e(v + " 每一块都要有词和名字"); if (len(y[1]) > 9) e(v + " 名字太长：" + y[1]); if (y[2] && norm(y[2].map((z) => z[0]).join(" ")) !== norm(y[0])) e(v + " 再拆开的和原来对不上：" + y[0]); }); lim(x.zh, 60, v + " zh"); if (x.src) real(en, x.src, v); }
      else if (x.k === "time") { const K = { dot: 3, ref: 3, dots: 3, bar: 4, go: 4 }, l = x.m.filter((m) => m[0] !== "ref"); if (!l.length || l.length > 4) e(v + " 要 1～4 行"); x.m.forEach((m) => { if (K[m[0]] !== m.length) e(v + " 格式不对：" + JSON.stringify(m)); m.slice(1, -1).flat().forEach((z) => { if (typeof z !== "number" || z < -3 || z > 3) e(v + " 刻度要在 -3～3"); }); if (len(m[m.length - 1]) > 15) e(v + " 字太长：" + m[m.length - 1]); }); lim(x.say, 60, v + " say"); }
      else if (x.k === "join") { lim(x.a, 50, v); lim(x.b, 50, v); if (x.st.length < 2 || x.st.length > 5) e(v + " 步数不对"); x.st.forEach((s) => { if (len(s[0]) > 5) e(v + " 步骤名太长：" + s[0]); lim(s[1], 80, v); }); lim(x.zh, 60, v); }
      else if (x.k === "tree") { ["main", "node", "leaf", "zh"].forEach((y) => lim(x[y], 62, v + y)); }
      else e(v + " 没有这种图"); });
    (p.mk || []).forEach((m) => { mks++; lim(m.zh, 40, w + " mk.zh"); if (!Array.isArray(m.w) || m.w.length < 3 || m.w.length > 8) e(w + " mk 词块要 3～8 个"); if (norm(m.w.join(" ")) !== norm(m.en)) e(w + " mk 词块拼起来和 en 不一样"); if (m.src) real(m.en, m.src, w + " mk"); }); });
  if (new Set((j.parts || []).map((p) => (p.ck || {}).a)).size < 3) e("ck 的正确答案位置要三个都用到"); if (!mks) e("至少要有一个造句 mk");
  const two = (l, a, b, x, y, w) => { if (!Array.isArray(l) || l.length < a || l.length > b) e(`${w} 要 ${a}～${b} 条`); else l.forEach((r) => { if (r.length !== 2) e(w + " 格式不对"); else { lim(r[0], x, w); lim(r[1], y, w); } }); }; two(j.rem, 3, 9, 18, 70, "rem"); two(j.err, 3, 7, 50, 60, "err");
  if (!Array.isArray(j.ask) || j.ask.length < 1 || j.ask.length > 4) e("ask 要 1～4 种"); else j.ask.forEach((a) => { lim(a.t, 16, "ask.t"); lim(a.how, 90, "ask.how"); (a.q || []).forEach((k) => { if (!ks.has(k)) e("ask 没有这道题：" + k); }); });
  const dr = j.dr || []; if (dr.length < 4) e("dr 至少 4 道"); dr.forEach((x, i) => { const w = `dr 第 ${i + 1} 道`; if ((x.q.match(/_{6,}/g) || []).length !== 1) e(w + " 要正好一个空，写六条下划线"); if (!Array.isArray(x.a) || !x.a.length) e(w + " a 要是列表"); lim(x.zh, 60, w + " zh"); lim(x.why, 90, w + " why"); if (x.src) real(x.q.replace(/_{6,}(\s*\([^)]*\))?/, x.a[0]), x.src, w); });
  if (E.length) { bad++; console.log(`${id}\n  ` + E.join("\n  ")); }
});
console.log(`查了 ${n} 个，有问题 ${bad} 个`);
