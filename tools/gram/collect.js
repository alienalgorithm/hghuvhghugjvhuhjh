/**
 * 从试卷里收集英语语法的真题句子和填空题，按 tools/gram/points.js 的规则分到每个语法点。
 * 自己跑：node tools/gram/collect.js 输出目录      给每个语法点写一份材料（写讲解用）
 * 别的脚本用：require("./collect.js")()          返回 { 编号: { s: 句子, q: 题 } }
 */
const fs = require("fs"), path = require("path"), vm = require("vm"), G = require("./points.js"), F = require("../../paper-find.js");
const ROOT = path.join(__dirname, "../.."), rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const clean = (s) => String(s || "").replace(/\[\[\d+\|([^\]]*)\]\]/g, "$1").replace(/<[^>]+>/g, "").replace(/\*\*?/g, "").replace(/\s+/g, " ").trim();
const wc = (s) => clean(s).split(/\s+/).length;
// 一道填空题变成单独一句话：只留要填的那一个空，别的空把答案填回去
function one(q, sec) {
  let t = String(q.stem || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/\*\*?/g, "").trim();
  t = t.replace(/^\s*第\s*\d+\s*空\s*(?:（[^）]*）)?\s*[：:.]?\s*/, "").replace(/^\s*\(?\d{1,3}\)?\s*[.．、]\s*/, "").replace(/^(?:汉译英|翻译)\s*[：:]\s*/, "").replace(/\s*（(?:无提示词|汉译英)[^）]*）\s*/g, " ").trim();
  const by = new Map((sec.questions || []).map((x) => [String(x.num), G.first(x.answer)]));
  // 先认出自己的空
  const num = String(q.num); let me = false;
  t = t.replace(/\((\d{1,3})\)\s*_{3,}|_{2,}(\d{1,3})_{2,}|_{3,}/g, (m, a, b) => { const n = a || b; if (n && n !== num && by.has(n)) return by.get(n); if (!n && me) return "____"; me = true; return "______"; });
  if ((t.match(/_{6,}/g) || []).length > 1) { let k = 0; t = t.replace(/_{6,}/g, (m) => (k++ ? "____" : m)); }
  return t.replace(/[ \t]+/g, " ").trim();
}
// 解析只留“为什么”，去掉最后的代入验证和题号
const why = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\*\*/g, "").split(/\n+/).map((x) => x.trim()).filter((x) => x && !/代入|验证|通顺|检查|^结论/.test(x.slice(0, 14))).map((x) => x.replace(/[，。；]?\s*(?:故填|故答案[为是]|(?:结论：)?(?:官方|参考)答案[：为是])[^。]*。?\s*$/, "。").replace(/^[①②③④]\s*/, "").replace(/`/g, "").replace(/官方。?$/, "").replace(/^。$/, "").trim()).filter(Boolean).join("\n").slice(0, 420);
// 讲解放在三个地方：试卷的 sit（单句题）、试卷的 analysis、data/en/卷子.js（短文里的题）
const tell = (q, E) => { const d = q.sit, e = E[q.num]; if (d && d.ask) return String(d.ask).slice(0, 420); return why(q.analysis) || (e ? [e.l, e.r].filter(Boolean).join("\n").slice(0, 420) : ""); };
const flat = (t) => clean(t).toLowerCase().replace(/[^a-z0-9]/g, "");
module.exports = function collect() {
  const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} }, setTimeout() {}, document: { addEventListener() {}, querySelectorAll: () => [], getElementById: () => null } }); ctx.window = ctx; ctx.globalThis = ctx;
  const run = (f) => vm.runInContext(rd(f), ctx, { filename: f }); run("data/index.js"); run("paper-core.js");
  const C = ctx.QCCore, out = {}; G.P.forEach(([id]) => { out[id] = { s: [], q: [] }; }); const seenS = new Set(), seenQ = new Set();
  ctx.QC_INDEX.papers.filter((p) => p.subject === "英语" && !p.same && /^[七八九]年级$/.test(p.grade)).forEach((m) => {
    const c2 = vm.createContext({ console: { log() {}, warn() {}, error() {} } }); c2.window = c2; c2.JINAN_PAPERS = []; vm.runInContext(rd(m.src), c2);
    const p = [...(c2.JINAN_PAPERS || []), ...(c2.JINAN_EXAMS || [])].find((x) => x.id === m.id); if (!p) return; C.normalizePaper(p); const ex = F.isZk(m) ? 2 : F.isMock(m) ? 1 : 0;
    const E = {}; if (fs.existsSync(path.join(ROOT, `data/en/${m.id}.js`))) { const c3 = vm.createContext({}); c3.window = c3; vm.runInContext(rd(`data/en/${m.id}.js`), c3); Object.assign(E, c3.QC_EN[m.id]); }
    (p.sections || []).forEach((s) => {
      const zhOf = new Map((s.translation || []).map((x) => [flat(x.en), clean(x.zh)]));
      (s.translation || []).forEach((x, i) => (x.grammar || []).forEach((z) => {
        const t = G.pickG(z.g), en = clean(x.en), k = t + en; if (!t || seenS.has(k) || !x.zh) return; seenS.add(k);
        out[t].s.push({ k: `${m.id}|${s.id}|${i}`, gr: m.grade, ex, en, zh: clean(x.zh), part: clean(z.part), g: z.g, note: clean(z.note).replace(/^第\s*\d+\s*空\s*[：:]\s*/, "") });
      }));
      if (s.type === "fill") (s.questions || []).forEach((q) => {
        const t = G.pick(q); if (!t) return; const st = one(q, s), a = G.first(q.answer), see = q.visual || q.imageId, long = a.split(/\s+/).length > 4 || /situation|transl/.test(s.id), k = st + a; if (seenQ.has(k)) return;
        if (!long && (!/_{6,}/.test(st) || wc(st) < 4 || st.length > 330)) return; if (see || /图|表格|短文|文中/.test(st) || (long && /图|表格|海报|名片/.test(q.analysis || ""))) return; // 要看图才能答的不要 seenQ.add(k);
        const al = [...new Set([...String(q.answer).split("|"), ...(Array.isArray(q.accept) ? q.accept : [])].map((y) => clean(y)).filter(Boolean))];
        out[t].q.push({ k: `${m.id}|${s.id}|${q.num}`, gr: m.grade, ex, st, zh: zhOf.get(flat(st.replace(/_{6,}(?:\s*[（(][^）)]*[）)])?/, a))) || (/_{3,}/.test(String(q.stemZh || "")) || long ? "" : clean(q.stemZh).replace(/^第\s*\d+\s*空\s*[：:]\s*/, "")), a: al, kp: q.knowledgePoint, why: tell(q, E), long: long ? 1 : 0, pts: +q.score || 0 });
      });
      // 一句话一个空、从选项里选的题
      if (/mcq/.test(s.type || "") && !s.passage && /choice/.test(s.id)) (s.questions || []).forEach((q) => {
        const o = (q.options || []).map((x) => clean(typeof x === "string" ? x : x.text || x.en || "").replace(/^[A-D]\s*[.．、]\s*/, "")), i = "ABCD".indexOf(q.answer), right = o[i]; if (o.length < 3 || !right) return;
        const t = G.pick(Object.assign({}, q, { answer: right })); if (!t) return; const st = one(q, s), k = st + right; if (seenQ.has(k) || !/_{6,}/.test(st)) return; seenQ.add(k);
        out[t].q.push({ k: `${m.id}|${s.id}|${q.num}`, gr: m.grade, ex, st, zh: zhOf.get(flat(st.replace(/_{6,}/, right))) || clean(q.stemZh).replace(/_{3,}/g, "").length < 2 || /_{3,}/.test(q.stemZh || "") ? "" : clean(q.stemZh), a: [right], kp: q.knowledgePoint, why: tell(q, E), long: 0, pts: +q.score || 0, o });
      });
    });
  });
  return out;
};
if (require.main === module) {
  const dir = process.argv[2], d = module.exports(); fs.mkdirSync(dir, { recursive: true });
  const spread = (l, n) => { if (l.length <= n) return l; const o = []; for (let i = 0; i < n; i++) o.push(l[Math.floor((i * l.length) / n)]); return o; };
  G.P.forEach(([id, name, kind]) => {
    const fr = G.FROM[id], src = fr ? { s: fr.flatMap((k) => spread(d[k].s.filter((x) => wc(x.en) <= 20), Math.ceil(60 / fr.length))), q: fr.flatMap((k) => spread(d[k].q, Math.ceil(50 / fr.length))) } : d[id];
    const s = src.s.filter((x) => wc(x.en) <= 26).sort((a, b) => b.ex - a.ex || wc(a.en) - wc(b.en)), q = src.q;
    const o = { id, name, kind, 真题里的句子: spread(s, 60).map((x) => ({ k: x.k, en: x.en, zh: x.zh, 看哪里: x.part, 语法: x.g, 说明: x.note })), 填空题: spread(q.filter((x) => !x.long).sort((a, b) => b.ex - a.ex), 30).map((x) => ({ k: x.k, s: x.st, a: x.a.join(" / "), zh: x.zh, 考点: x.kp })), 写句子的题: spread(q.filter((x) => x.long), 10).map((x) => ({ k: x.k, s: x.st, a: x.a[0], 考点: x.kp })) };
    fs.writeFileSync(path.join(dir, id + ".json"), JSON.stringify(o, null, 1)); console.log(id, name, "句", d[id].s.length, "填空", q.filter((x) => !x.long).length, "写句", q.filter((x) => x.long).length, Math.round(JSON.stringify(o).length / 1024) + "KB");
  });
}
