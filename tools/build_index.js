#!/usr/bin/env node
/**
 * 生成网站索引（每次新增 / 修改 papers/*.js 或 illustrations-*.js 之后都要运行）：
 *     node tools/build_index.js
 * 产出：
 *   data/index.js        全部试卷的卡片信息（首页只加载它，不再加载全部试卷）
 *   data/vis/<id>.js     该试卷自己的配图（打开试卷时才加载）
 *   data/conv/<id>.js    旧格式（EXAM_PAPERS）试卷转换后的版本
 *   data/parts.js        每套试卷的题型和分值（按题型填分、按题型练）
 *   data/bank.js         专项练习用的题目目录（题号 + 知识点，不含题目正文）
 *   data/dict.js         划词释义用的小词典
 * 如果忘记运行：在 index.html 里用 <script> 引入的新试卷仍能显示，只是首页会变慢。
 */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} }, setTimeout() {}, document: { addEventListener() {}, querySelectorAll: () => [], getElementById: () => null } });
ctx.window = ctx; ctx.globalThis = ctx;
const run = (f) => { try { vm.runInContext(rd(f), ctx, { filename: f }); } catch (e) { throw new Error(`${f}: ${e.message}`); } };

const fileOf = {}, isConv = new Set();
for (const f of fs.readdirSync(path.join(ROOT, "papers")).filter((x) => x.endsWith(".js")).sort()) {
  const n0 = (ctx.JINAN_PAPERS || []).length, e0 = (ctx.EXAM_PAPERS || []).length;
  run("papers/" + f);
  (ctx.JINAN_PAPERS || []).slice(n0).forEach((p) => { fileOf[p.id] = "papers/" + f; });
  (ctx.EXAM_PAPERS || []).slice(e0).forEach((p) => { fileOf[p.id] = "papers/" + f; isConv.add(p.id); });
}
["illustrations-g7.js", "illustrations-g8.js", "illustrations-g9.js", "illustrations-phy9.js", "illustrations-zk-sit.js", "illustrations-hd-overrides.js"].forEach(run);
if (fs.existsSync(path.join(ROOT, "vis"))) {
  fs.readdirSync(path.join(ROOT, "vis")).filter((f) => f.endsWith(".js")).sort().forEach((f) => run("vis/" + f));
}
run("paper-core.js");
const C = ctx.QCCore, T = require("../topics.js"), F = require("../paper-find.js"), KIND = require("./paper_kind.json"), badKind = []; ctx.QCTopics = T;
const { withSize } = require("./figsize.js");                     // 配图显示多宽：按图里字的大小算
// 给每张配图补上真实宽高（打开页面时不再跳动，并据此决定放在题干右侧还是下方），去掉写死的行内样式
const dimCache = {};
function dims(src) {
  const f = path.join(ROOT, decodeURI(src.split("?")[0]));
  if (f in dimCache) return dimCache[f];
  let r = null;
  try {
    const b = fs.readFileSync(f);
    if (b.readUInt32BE(0) === 0x89504e47) r = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b[0] === 0xff && b[1] === 0xd8) { let i = 2; while (i < b.length) { if (b[i] !== 0xff) { i++; continue; } const m = b[i + 1]; if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { r = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; } i += 2 + b.readUInt16BE(i + 2); } }
    else if (/\.svg$/i.test(f)) { const m = b.toString("utf8").match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/); if (m) r = [+m[1], +m[2]]; }
    else if (b.toString("latin1", 8, 12) === "WEBP") { const t = b.toString("latin1", 12, 16); r = t === "VP8X" ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : t === "VP8L" ? [1 + (b.readUInt32LE(21) & 0x3fff), 1 + ((b.readUInt32LE(21) >> 14) & 0x3fff)] : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; }
  } catch { missing.push(src); }
  return (dimCache[f] = r);
}
const missing = [];
const fixImg = (h) => h.replace(/<img\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g, (m, a) => {
  const src = (a.match(/src="([^"]+)"/) || [])[1]; if (!src) return m;
  const d = dims(src), alt = (a.match(/alt="([^"]*)"/) || [])[1] || "";
  return `<img src="${src}"${d ? ` width="${d[0]}" height="${d[1]}"` : ""} alt="${alt}" loading="lazy" decoding="async">`;
});
const seen = new Set();
const all = [...ctx.JINAN_PAPERS, ...(ctx.JINAN_EXAMS || [])].filter((p) => p && p.id && !seen.has(p.id) && seen.add(p.id));

for (const d of ["data/vis", "data/conv"]) { fs.rmSync(path.join(ROOT, d), { recursive: true, force: true }); fs.mkdirSync(path.join(ROOT, d), { recursive: true }); }
const FIELDS = ["id", "title", "shortTitle", "stage", "stageLabel", "grade", "term", "subject", "year", "schoolYear", "district", "districts", "examDate", "examType", "examTime", "duration", "totalScore"];
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);
let visTotal = 0, qTotal = 0;
const bank = [], rest = [];
const index = all.map((p) => {
  const rawForConv = isConv.has(p.id) ? JSON.stringify(p) : "";
  C.normalizePaper(p);
  const VM = ctx.JINAN_PAPER_VISUAL_MAP || {}, map = {}, ids = new Set(), plainAlt = {}, ansIds = new Set();
  ["sections", "questions", "options", "answers"].forEach((k) => {
    Object.entries(VM[k] || {}).forEach(([key, v]) => { if (key.startsWith(p.id + "::")) (map[k] = map[k] || {})[key] = v; });
  });
  (p.sections || []).forEach((s) => {
    ids.add(C.getSectionVisualId(p, s));
    (s.questions || []).forEach((q) => {
      ids.add(C.getQuestionVisualId(p, s, q)); ids.add(C.getAnswerVisualId(p, s, q)); ansIds.add(C.getAnswerVisualId(p, s, q));
      Object.entries(C.getOptionVisualMap(p, s, q) || {}).forEach(([k, x]) => { ids.add(x); plainAlt[x] = `第${q.num}题选项${k}的图`; });
      plainAlt[C.getQuestionVisualId(p, s, q)] = plainAlt[C.getQuestionVisualId(p, s, q)] || `第${q.num}题的图`;
    });
  });
  // 图片说明在图没加载出来时会显示给学生看：选项图只写“第几题选项几的图”，题图说明里说破对错的也换成中性的
  const hideAnswer = (h, t) => (t ? h.replace(/(alt|aria-label)="([^"]*)"/g, (m, a, v) => (/选项/.test(t) || /正确|错误|答案|(?:轴|中心|非|双重)对称图/.test(v) ? `${a}="${t}"` : m)) : h);
  const ill = {};
  ids.forEach((id) => { const h = id && C.getIllustrationSVG(id); if (h) ill[id] = withSize(ansIds.has(id) ? fixImg(h) : hideAnswer(fixImg(h), plainAlt[id])); });
  const visJS = Object.keys(ill).length || Object.keys(map).length ? `QCData.vis(${JSON.stringify(ill)},${JSON.stringify(map)});\n` : "";
  if (visJS) fs.writeFileSync(path.join(ROOT, "data/vis", p.id + ".js"), visJS);
  let src = fileOf[p.id], body;
  if (isConv.has(p.id)) { src = `data/conv/${p.id}.js`; body = `window.JINAN_PAPERS.push(${rawForConv});\n`; fs.writeFileSync(path.join(ROOT, src), body); }
  else body = rd(src);
  const c = C.getPaperMetaCounts(p); visTotal += c.visualCount; qTotal += c.qCount + c.listenCount + c.writingCount;
  const m = {};
  FIELDS.forEach((k) => { if (p[k] !== undefined && p[k] !== "" && p[k] !== null) m[k] = p[k]; });
  // 是哪种考试：标题、学期、考试名里只像一种的直接用；看不出来或者像两种的，必须在 tools/paper_kind.json 里写明
  { const l = F.kindsIn(p); m.k = KIND.k[p.id] || (l.length === 1 ? l[0] : ""); if (!F.KIND_NAME[m.k]) badKind.push(`${p.id}  ${l.join("+") || "看不出来"}  ${p.title}`); }
  if (KIND.same[p.id]) m.same = KIND.same[p.id];
  if (KIND.name[p.id]) m.nm = KIND.name[p.id];
  { const z = C.shownSize(p); if (z.off) m.off = [z.off, z.pts]; }          // 没有录音的听力：几道题、多少分（页面上折叠，不算进题数和满分）
  m.n = [c.qCount, c.writingCount, c.visualCount, (p.sections || []).length];
  const secs = p.sections || [];
  const anaF = `analysis/${p.id}.js`, ana = fs.existsSync(path.join(ROOT, anaF)) ? rd(anaF) : ""; // 精讲内容，打开试卷时一起加载
  if (ana) m.ana = hash(ana);
  const enF = `data/en/${p.id}.js`; if (fs.existsSync(path.join(ROOT, enF))) m.en = hash(rd(enF)); // 完形填空逐词精讲
  m.f = (ana || secs.some((s) => (s.questions || []).some((q) => q.solution)) ? "s" : "")       // 分步精解
    + (secs.some((s) => (s.translation || []).length) ? "t" : "")                         // 逐句翻译
    + (secs.some((s) => (s.translation || []).some((x) => (x.grammar || []).length)) ? "g" : "")
    + (secs.some((s) => s.writingGuide) ? "w" : "")
    + (p.listeningAudio || secs.some((s) => s.audio) ? "l" : "")                         // 原卷真实听力录音
    + (secs.some((s) => !C.listenOff(p, s) && (s.questions || []).some((q) => String(q.answer || "").trim() === "" && s.type !== "writing" && q.mode !== "draw")) ? "p" : "");
  m.src = src; m.v = hash(body + visJS); if (visJS) m.vis = 1;
  T.tagPaper(p).forEach((r) => bank.push([p.id, ...r])); T.restPaper(p).forEach((r) => rest.push([p.id, ...r]));
  return m;
});
{ // 年级、学科、地区也要是站里有的，不然首页筛不出来
  const bad = index.filter((p) => !F.GRADES.includes(p.grade) || !F.SUBJECTS.includes(p.subject) || !F.districts(p).length || F.districts(p).some((d) => !F.DISTRICTS.includes(d)));
  if (badKind.length || bad.length) { console.error("是哪种考试说不清的：\n  " + badKind.join("\n  ") + "\n年级、学科、地区不对的：\n  " + bad.map((p) => `${p.id} ${p.grade} ${p.subject} ${p.district}`).join("\n  ")); process.exit(1); }
}
fs.writeFileSync(path.join(ROOT, "data/bank.js"), `/* 由 tools/build_index.js 生成，请勿手改：[试卷, 大题, 题号(整篇为空), 知识点, 解答题, 分值]；w 是听力和作文：[试卷, 大题, 名字, 分值] */\nwindow.QC_BANK=${JSON.stringify(T.pack(bank, rest))};\n`);
// 每套试卷有哪些题型、各几分：记成绩的时候按它列题型（tools/parts.js）
fs.writeFileSync(path.join(ROOT, "data/parts.js"), `/* 由 tools/build_index.js 生成，请勿手改，格式见 tools/parts.js */\nwindow.QC_PARTS=${JSON.stringify(require("./parts.js").pack(index.filter((m) => !m.same).map((m) => [all.find((p) => p.id === m.id), F.isZk(m) || F.isMock(m)])))};\n`);
// 划词释义用的小词典：取自全站逐句翻译的生词和作文词汇，同一个词取出现次数最多的释义
const dic = {}, nk = (w) => String(w || "").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/^[\s"'(]+|[\s"'.,!?;:)]+$/g, "").trim();
all.forEach((p) => (p.sections || []).forEach((s) => [...(s.translation || []).flatMap((x) => x.words || []), ...((s.writingGuide && s.writingGuide.keyVocab) || [])].forEach((x) => { const k = x && nk(x.w); if (!k || !x.zh) return; const d = (dic[k] = dic[k] || {}), z = `${x.pos || ""}\t${x.zh}`; (d[z] = d[z] || { w: x.w, n: 0 }).n++; })));
const dictOut = {};
Object.keys(dic).sort().forEach((k) => { const [z, v] = Object.entries(dic[k]).sort((a, b) => b[1].n - a[1].n)[0], [pos, zh] = z.split("\t"); dictOut[k] = [v.w === k ? "" : v.w, pos, zh]; });
fs.writeFileSync(path.join(ROOT, "data/dict.js"), `/* 由 tools/build_index.js 生成，请勿手改 */\nwindow.QC_DICT=${JSON.stringify(dictOut)};\n`);
// fv：其他数据文件按内容给版本号，内容变了网址就变，来过的人不会看到旧的。改了 data/ 里任何一个文件，都要重跑这个脚本
const fv = {}; fs.readdirSync(path.join(ROOT, "data")).filter((f) => f.endsWith(".js") && f !== "index.js").sort().forEach((f) => { fv[f.slice(0, -3)] = hash(rd(`data/${f}`)); });
const GR = path.join(ROOT, "data/gram"); if (fs.existsSync(GR)) fs.readdirSync(GR).sort().forEach((f) => { fv[`gram/${f.slice(0, -3)}`] = hash(rd(`data/gram/${f}`)); });
fs.writeFileSync(path.join(ROOT, "data/index.js"), `/* 由 tools/build_index.js 生成，请勿手改 */\nwindow.QC_INDEX=${JSON.stringify({ built: new Date().toISOString().slice(0, 10), questions: qTotal, visuals: visTotal, fv, papers: index })};\n`);
if (missing.length) console.log("缺少的图片文件：", missing.length, missing.slice(0, 5));
const zlib = require("zlib"), gz = (f) => Math.round(zlib.gzipSync(fs.readFileSync(path.join(ROOT, f))).length / 1024) + " KB";
console.log(`${index.length} papers, ${qTotal} questions, ${visTotal} visuals; index ${gz("data/index.js")} gz, bank ${gz("data/bank.js")} gz, dict ${gz("data/dict.js")} gz (${Object.keys(dictOut).length} words)`);
