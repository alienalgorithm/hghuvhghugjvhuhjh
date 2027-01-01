#!/usr/bin/env node
/**
 * 给“重写知识点讲解”准备材料：每个知识点一份 JSON，里面有旧讲解和能用来检查它的试卷真题。
 *     node tools/know/make_in.js 输出目录
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "../.."), OUT = process.argv[2];
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} }, setTimeout() {}, document: { addEventListener() {}, querySelectorAll: () => [], getElementById: () => null } });
ctx.window = ctx; ctx.globalThis = ctx;
const run = (f) => vm.runInContext(rd(f), ctx, { filename: f });
fs.readdirSync(path.join(ROOT, "papers")).filter((x) => x.endsWith(".js")).sort().forEach((f) => run("papers/" + f));
run("paper-core.js"); run("data/index.js"); run("data/bank.js");
const SUB = { MATH: ["数学", "math"], PHYSICS: ["物理", "physics"], CHEM: ["化学", "chem"], CN: ["语文", "cn"], HIS: ["历史", "his"], DF: ["道法", "df"], GEO: ["地理", "geo"], BIO: ["生物", "bio"] };
Object.values(SUB).forEach((s) => run(`tools/know/old/${s[1]}-ladder.js`));
const C = ctx.QCCore, B = ctx.QC_BANK, IDX = new Map(ctx.QC_INDEX.papers.map((p) => [p.id, p]));
const P = new Map([...(ctx.JINAN_PAPERS || []), ...(ctx.JINAN_EXAMS || [])].filter((p) => p && p.id).map((p) => [p.id, p]));
const txt = (s, n) => { const t = String(s || "").replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n) + "…" : t; };
const Q = require("../../paper-find.js"), isEx = (p) => (Q.isZk(p) || Q.isMock(p) ? 1 : 0);
const rows = {};
B.r.forEach((r) => {
  const ip = IDX.get(B.p[r[0]]), p = P.get(B.p[r[0]]); if (!ip || !p) return;
  const sec = (p.sections || []).find((s) => s.id === r[1]), q = sec && (sec.questions || []).find((x) => String(x.num) === String(r[2])); if (!q) return;
  const x = { k: `${ip.id}|${r[1]}|${r[2]}`, g: Q.label(ip), gr: ip.grade, ex: isEx(ip), big: r[4] ? 1 : 0, pas: sec.passage ? 1 : 0, sec, q, t: B.t[r[3]] };
  const add = (k) => (rows[`${ip.subject}/${k}`] = rows[`${ip.subject}/${k}`] || []).push(x);
  add(x.t);
  if (ip.subject === "物理") { if (/exp|实验|探究/i.test(x.sec.id) || x.t === "实验与综合") add("__sec_exp"); if (/calc|draw|comp|计算|作图/i.test(x.sec.id) || x.big) add("__sec_calc"); }
  const e = { 历史: "his", 道法: "df", 地理: "geo", 生物: "bio" }[ip.subject]; if (x.big && e) add(`__${e}_essay`);
});
const opt = (q) => { const o = q.options; if (!o) return null; const l = Array.isArray(o) ? o.map((v) => (typeof v === "string" ? v : v.text || v.label || "")) : Object.entries(o).map(([k, v]) => `${k}. ${v}`); return l.map((v) => txt(v, 40)); };
const spread = (l, n) => { if (l.length <= n) return l; const o = []; for (let i = 0; i < n; i++) o.push(l[Math.floor((i * l.length) / n)]); return o; };
fs.mkdirSync(OUT, { recursive: true }); let n = 0, sz = 0; const list = [];
for (const [K, [sub]] of Object.entries(SUB)) ctx[`QC_${K}_LADDER`].steps.forEach((s) => {
  const l = (rows[`${sub}/${s.bankMode ? "__" + s.bankMode : s.bankTopic}`] || []).filter((x) => String(x.q.answer || "").trim() && txt(x.q.stem, 999).length > 8);
  const ch = l.filter((x) => !x.big && opt(x.q) && opt(x.q).length >= 3).sort((a, b) => a.pas - b.pas || b.ex - a.ex), big = l.filter((x) => x.big || !opt(x.q)).sort((a, b) => b.ex - a.ex);
  const f = (x) => ({ k: x.k, g: x.g, s: txt(x.q.stem, x.big ? 170 : 140), ...(x.pas ? { pas: 1 } : {}), ...(x.q.visual || x.q.visualId ? { 图: 1 } : {}), ...(opt(x.q) ? { o: opt(x.q) } : {}), a: txt(x.q.answer, x.big ? 90 : 40) });
  const o = { id: s.id, sub, name: s.bankTopic, title: s.title, summary: s.summary, focus: s.jinanFocus, concepts: s.concepts, formulas: s.formulas, pitfalls: s.pitfalls, 选择题: spread(ch, 24).map(f), 填空和大题: spread(big, 7).map(f) };
  const t = JSON.stringify(o, null, 1); fs.writeFileSync(path.join(OUT, s.id + ".json"), t); n++; sz += t.length; list.push([s.id, sub, t.length, o.选择题.length, o.填空和大题.length]);
});
console.log(n, "个，平均", Math.round(sz / n), "字；选择题少于 6 道的：", list.filter((x) => x[3] < 6).map((x) => x[0] + ":" + x[3] + "+" + x[4]).join(" "));
