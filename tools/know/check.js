#!/usr/bin/env node
// 检查写好的讲解。平时用：node tools/know/check.js（查 src 里全部，题目编号和 data/bank.js 对）
// 刚按材料写完时用：node tools/know/check.js 材料目录 成品目录 [编号…]（题目编号只能用材料里给的）
const fs = require("fs"), path = require("path"), [, , IN, OUT = path.join(__dirname, "src"), ...only] = process.argv;
const ALL = IN ? null : (() => { const window = {}; eval(fs.readFileSync(path.join(__dirname, "../../data/bank.js"), "utf8")); const b = window.QC_BANK; return new Set(b.r.map((r) => `${b.p[r[0]]}|${r[1]}|${r[2]}`)); })();
let katex = null; try { katex = require(path.join(__dirname, "../../vendor/katex/katex.min.js")); } catch { /* 没装就只查括号 */ }
const len = (s) => String(s).replace(/\$[^$]*\$/g, "口口口").length, BAN = /必杀|秒杀|王牌|铁律|雷区|避坑|母题|吃透|闭环|赋能|底层逻辑|核心考点|高频|满分|硬核|终极|万能|口诀|必考|同学们|孩子|！|「|」|【|】|[\u{1F300}-\u{1FAFF}]/u;
let bad = 0, n = 0;
(only.length ? only : fs.readdirSync(OUT).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5))).forEach((id) => {
  const E = [], e = (m) => E.push(m); let d, m;
  try { d = JSON.parse(fs.readFileSync(path.join(OUT, id + ".json"), "utf8")); m = IN && JSON.parse(fs.readFileSync(path.join(IN, id + ".json"), "utf8")); } catch (x) { console.log(id, "读不了：" + x.message); bad++; return; }
  n++; const ks = ALL || new Set([...m.选择题, ...m.填空和大题].map((x) => x.k)), lim = (s, k, w) => { if (typeof s !== "string" || !s.trim()) e(w + " 是空的"); else if (len(s) > k) e(`${w} 有 ${len(s)} 字，超过 ${k}：${s.slice(0, 24)}…`); };
  const walk = (o) => { if (typeof o === "string") { if (BAN.test(o)) e(`不该用的词“${o.match(BAN)[0]}”：${o.slice(0, 30)}`); if ((o.match(/\$/g) || []).length % 2) e("$ 没有成对：" + o.slice(0, 30)); (o.match(/\$[^$]+\$/g) || []).forEach((t) => { const c = t.slice(1, -1); if (/[\u4e00-\u9fff]/.test(c)) e("公式里有中文：" + t); if (katex) try { katex.renderToString(c, { throwOnError: true }); } catch (x) { e("公式写错：" + t); } }); } else if (o && typeof o === "object") Object.entries(o).forEach(([k, v]) => { if (!(k === "q" && Array.isArray(v)) && k !== "note") walk(v); }); };
  walk(d); if (d.id !== id) e("id 不对"); lim(d.say, 50, "say");
  if (!Array.isArray(d.parts) || d.parts.length < 4 || d.parts.length > 7) e("小点要 4～7 个"); const seen = new Set();
  (d.parts || []).forEach((p, i) => { const w = `第 ${i + 1} 个小点`; lim(p.t, 16, w + "名字"); lim(p.say, 48, w + " say"); lim(p.eg, 130, w + " eg");
    if (!p.pts && !p.tb) e(w + " 没有 pts 也没有 tb"); if (p.pts && (p.pts.length < 2 || p.pts.length > 6)) e(w + " pts 行数不对"); (p.pts || []).forEach((x) => { if (x.length !== 2) e(w + " pts 格式不对"); else { if (len(x[0]) > 10) e(w + " 标签太长：" + x[0]); lim(x[1], 68, w + " pts"); } });
    if (p.tb) { if (p.tb.r.some((r) => r.length !== p.tb.h.length)) e(w + " 表格列数不齐"); if (p.tb.r.length > 9 || p.tb.h.length > 4) e(w + " 表格太大"); }
    const c = p.ck || {}; lim(c.q, 75, w + " ck.q"); lim(c.why, 75, w + " ck.why"); if (!Array.isArray(c.o) || c.o.length !== 3 || !(c.a >= 0 && c.a <= 2) || new Set(c.o).size !== 3) e(w + " ck 选项不对");
    if (!Array.isArray(p.q)) e(w + " 缺 q"); (p.q || []).forEach((k) => { if (!ks.has(k)) e(w + " 没有这道题：" + k); if (seen.has(k)) e(w + " 题目重复：" + k); seen.add(k); }); });
  if (new Set((d.parts || []).map((p) => (p.ck || {}).a)).size < 2) e("ck 的正确答案都在同一个位置");
  const two = (l, a, b, x, y, w) => { if (!Array.isArray(l) || l.length < a || l.length > b) e(`${w} 要 ${a}～${b} 条`); else l.forEach((r) => { if (r.length !== 2) e(w + " 格式不对"); else { lim(r[0], x, w); lim(r[1], y, w); } }); };
  two(d.rem, 3, 8, 20, 85, "rem"); two(d.err, 3, 6, 58, 62, "err");
  if (!Array.isArray(d.ask) || d.ask.length < 1 || d.ask.length > 4) e("ask 要 2～4 种"); else d.ask.forEach((a) => { lim(a.t, 18, "ask.t"); lim(a.how, 95, "ask.how"); (a.q || []).forEach((k) => { if (!ks.has(k)) e("ask 没有这道题：" + k); }); });
  if (E.length) { bad++; console.log(`${id}（${m.name}）\n  ` + E.join("\n  ")); }
});
console.log(`查了 ${n} 个，有问题 ${bad} 个`);
