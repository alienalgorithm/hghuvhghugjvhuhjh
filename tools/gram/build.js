#!/usr/bin/env node
/**
 * 把英语语法讲解合成网站用的文件：node tools/gram/build.js ，跑完接着跑 node tools/build_index.js
 *   data/know-en.js        讲解（来自 tools/gram/src/编号.json）和每个语法点有哪些题（rows）
 *   data/gram/编号.js      这个语法点的真题句子和题，打开时才加载
 */
const fs = require("fs"), path = require("path"), G = require("./points.js"), R = path.join(__dirname, "../.."), SRC = path.join(__dirname, "src"), OUT = path.join(R, "data/gram");
const { FROM } = G;
const d = require("./collect.js")(), wc = (s) => s.split(/\s+/).length, even = (l, n) => (l.length <= n ? l : Array.from({ length: n }, (_, i) => l[Math.floor((i * l.length) / n)]));
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const pids = [], pi = new Map(), rows = {}, miss = [], all = [], byKey = new Map(); Object.values(d).forEach((x) => x.q.forEach((q) => byKey.set(q.k, q))); let size = 0, far = 0; const FAR = /[上下前后]一?句[“"「（(说是提的中里]|[前后上下]文|全文|文章|短文|本文|文中|语篇|本段|第\s*[一二三四五六\d]+\s*段|这篇/;
G.P.forEach(([id, name, kind]) => {
  const f = path.join(SRC, id + ".json"); if (!fs.existsSync(f)) { miss.push(id); return; } const j = JSON.parse(fs.readFileSync(f, "utf8").replace(/([A-Za-z]+)\*\*'/g, "**$1'")); // It**'s** 整个词一起加粗，不然撇号会显示成中文的
  const sList = (j.s || []).slice(), pool = FROM[id] ? FROM[id].flatMap((x) => even(rank(d[x].s), 12)) : rank(d[id].s), q = FROM[id] ? FROM[id].flatMap((x) => even(d[x].q.filter((y) => !y.long).sort((a, b) => b.ex - a.ex), 24)) : d[id].q.slice();
  // 解释里说到上一句、全文的，离开短文做不出来，不要；讲解里点名用的留着
  const named = new Set([...j.parts.flatMap((p) => p.q || []), ...(j.ask || []).flatMap((a) => a.q || [])]), all0 = q.length; for (let i = q.length; i--; ) if (!named.has(q[i].k) && FAR.test(q[i].why)) q.splice(i, 1); far += all0 - q.length;
  const have = new Set(q.map((x) => x.k)); [...j.parts.flatMap((p) => p.q || []), ...(j.ask || []).flatMap((a) => a.q || [])].forEach((k) => { if (!have.has(k) && byKey.has(k)) { have.add(k); q.push(byKey.get(k)); } });
  const first = sList.map((k) => pool.find((x) => x.k === k)).filter(Boolean), sent = [...first, ...pool.filter((x) => !first.includes(x))].slice(0, 60);
  const body = `/* 由 tools/gram/build.js 生成，请勿手改 */\n(window.QC_GRAM=window.QC_GRAM||{}).${id}=${JSON.stringify({ s: sent.map((x) => [x.k, x.en, x.zh, x.part, x.note]), q: q.map((x) => [x.k, x.st, x.zh, x.a, x.why, x.long, x.ex, x.gr, ...(x.o ? [x.o] : [])]) })};\n`;
  fs.writeFileSync(path.join(OUT, id + ".js"), body); size += body.length;
  const l = (FROM[id] ? [] : d[id].q).map((x) => { const [p, s, n] = x.k.split("|"); if (!pi.has(p)) { pi.set(p, pids.length); pids.push(p); } return [pi.get(p), s, n, x.pts]; }); if (l.length) rows[id] = l;
  const hit = new Set((FROM[id] || [id]).flatMap((k) => [...d[k].s, ...d[k].q]).filter((x) => x.ex).map((x) => x.k.split("|")[0])).size;
  all.push({ id, name, kind, sn: sent.length, qn: q.length, hit, say: j.say, parts: j.parts.map((p) => ({ t: p.t, say: p.say, pts: p.pts, tb: p.tb, x: p.x, eg: p.eg, ck: p.ck, mk: p.mk, q: p.q })), rem: j.rem, err: j.err, ask: j.ask, dr: j.dr });
});
// 句子：短的、模拟考和中考的排前面；太长的不要，学生看不下去
function rank(l) { return l.filter((x) => wc(x.en) >= 4 && wc(x.en) <= 28 && x.note).sort((a, b) => Math.abs(wc(a.en) - 11) - Math.abs(wc(b.en) - 11) || b.ex - a.ex); }
const out = `/* 由 tools/gram/build.js 生成，请改 tools/gram/src/ 里的文件 */\n(window.QC_KNOW=window.QC_KNOW||{}).en=${JSON.stringify(all)};\nwindow.QC_KNOW.enRows=${JSON.stringify({ p: pids, r: rows })};\n`;
fs.writeFileSync(path.join(R, "data/know-en.js"), out); console.log(`语法点 ${all.length} 个，know-en.js ${Math.round(out.length / 1024)} KB，data/gram 共 ${Math.round(size / 1024)} KB；离开短文做不出的题去掉 ${far} 道`, miss.length ? "还没写：" + miss.join(" ") : "");
