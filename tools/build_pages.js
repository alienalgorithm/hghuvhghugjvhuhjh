/**
 * 生成静态目录页 p/index.html、每套试卷一页 p/<id>.html 和 sitemap.xml，方便搜索引擎收录与直接分享。
 * 用法（在仓库根目录）：先 node tools/build_index.js，再 node tools/build_pages.js
 * 页面里只有试卷信息和题干（不含答案），点“在线作答”进入 #/p/<id>。
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), BASE = "https://alienalgorithm.github.io/hghuvhghugjvhuhjh/";
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
run("data/index.js"); run("paper-core.js");
const Q = require("../paper-find.js"), CSSV = (fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/site\.css\?v=(\d+)/) || [])[1] || 1;
const P = ctx.QC_INDEX.papers, C = ctx.QCCore;
const SUBS = /([A-Za-zρηΔλΩ]{1,3})_([浮合](?:[甲乙丙]|[a-z\d](?![A-Za-z0-9]))|醒后|睡前|乌龟|食用油|煤油|酱油|盐水|淡水|海水|黄河水|酒精|四边形|干木柴|小鸭|大鸭|铌合金|冬枣|樱桃|滑动|[甲乙丙丁铜铁铝水浮压总冰液汞额热吸放拉排人动盐地支煤]|max|min|[A-Z]{1,2}|[a-z]{1,2}|\d)(?![A-Za-z0-9])/g; // 和 exam-engine.js 里的 SUBS 一样
const sub = (s, k) => (k === "物理" || k === "数学" ? s.replace(SUBS, "$1<sub>$2</sub>") : s);
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const plain = (s) => String(s || "").replace(/\n\s*\|[^\n]*\|[ \t]*(?=\n|$)/g, "").replace(/<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>/g, "").replace(/\*\*/g, "").replace(/\$/g, "").replace(/_{3,}/g, "____").replace(/\s+/g, " ").replace(/（ *）/g, "（\u00a0\u00a0）").trim();
const head = (title, desc, url, up) => `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}" /><link rel="canonical" href="${url}" />
<link rel="icon" href="${up}favicon.ico?v=2" sizes="any" /><link rel="icon" type="image/png" sizes="32x32" href="${up}assets/brand/favicon-32.png?v=2" /><link rel="icon" type="image/png" sizes="64x64" href="${up}assets/brand/favicon-64.png?v=2" /><link rel="stylesheet" href="${up}assets/fonts/fonts.css?v=1" /><link rel="stylesheet" href="${up}site.css?v=${CSSV}" /></head>
<body><header class="site-h"><div class="wrap"><a class="brand" href="${up}index.html"><img src="${up}assets/brand/logo-hd.webp?v=2" alt="" width="76" height="48" decoding="async" /><span class="brand-txt"><b class="brand-name">济南本地题库</b><span class="brand-rule" aria-hidden="true"></span><span class="brand-url"><span class="brand-url-lbl">网址:</span><span class="brand-url-dom">tiku<em class="brand-dot">.</em>city</span></span></span></a></div></header><main class="page"><div class="wrap sp">`;
const foot = `</div></main><footer class="site-f"><div class="wrap"><span>试题版权归原命题单位所有，本站整理供学习使用。</span><a href="index.html">全部试卷目录</a></div></footer></body></html>\n`;
const out = path.join(ROOT, "p"); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const title = (p) => C.typo(Q.name(p)); // 名字和首页、做题页一样
P.forEach((p) => {
  const c2 = { JINAN_PAPERS: [], console }; c2.window = c2; vm.createContext(c2);
  let full = null;
  try { vm.runInContext(fs.readFileSync(path.join(ROOT, p.src), "utf8"), c2); full = [...(c2.JINAN_PAPERS || []), ...(c2.JINAN_EXAMS || [])].find((x) => x.id === p.id); } catch { /* 只列基本信息 */ }
  if (full) try { C.normalizePaper(full); } catch { /* 忽略 */ }
  const t = title(p), m = Q.info(p), when = `${m.y} 年 ${m.mo} 月`, z = C.shownSize(p), info = [when, p.duration ? `${z.mins} 分钟` : "", p.totalScore ? `满分 ${z.full} 分` : "", `${p.n[0]} 题`].filter(Boolean).join("，");
  const secs = ((full && full.sections) || []).map((s) => `<h2>${esc(C.typo(s.title))}</h2><ol class="sp-q">${(s.questions || []).filter((q) => plain(q.stem)).slice(0, 40).map((q) => `<li value="${parseInt(q.num, 10) || 1}">${sub(esc(C.typo(plain(q.stem).slice(0, 160), p.subject)), p.subject)}</li>`).join("")}</ol>`).join("");
  fs.writeFileSync(path.join(out, `${p.id}.html`), `${head(`${when}${t} - 济南本地题库`, `${t}，${info}。在线作答、对答案、看解析。`, `${BASE}p/${p.id}.html`, "../")}<div class="page-t"><div><h1>${esc(t)}</h1><p>${esc(info)}</p></div><div class="acts"><a class="btn btn-primary" href="../index.html#/p/${p.id}">在线作答，看答案解析</a></div></div>${secs ? `<section class="is-q">${secs}</section>` : ""}${foot}`);
});
// 目录：年级 → 学科 → 考试；名字、归类和首页完全一样（paper-find.js），一套都不能漏
const L = P.filter((p) => !p.same), sec = [];
let shown = 0;
["九年级", "八年级", "七年级", "高一", "高二", "高三"].forEach((g) => Q.SUBJECTS.forEach((s) => {
  const a = L.filter((p) => p.grade === g && p.subject === s); if (!a.length) return;
  const rows = Q.KINDS.map(([k, t]) => { const b = a.filter((p) => p.k === k).sort((x, y) => Q.month(y) - Q.month(x) || Q.name(x).localeCompare(Q.name(y), "zh")); shown += b.length; return b.length ? `<h4>${t}</h4><ul>${b.map((p) => `<li><a href="${p.id}.html">${esc(C.typo(Q.label(p)))}</a></li>`).join("")}</ul>` : ""; }).join("");
  sec.push([`${g}${s}`, g, s, `<section id="${g}${s}"><h2 class="sec-h">${g}${s}<small>${a.length} 套</small></h2>${rows}</section>`]);
}));
if (shown !== L.length) { console.error(`目录里漏了 ${L.length - shown} 套试卷：${L.filter((p) => !sec.some((x) => x[1] === p.grade && x[2] === p.subject)).map((p) => p.id).join("、")}`); process.exit(1); }
const nav = [...new Set(sec.map((x) => x[1]))].map((g) => `<div><b>${g}</b>${sec.filter((x) => x[1] === g).map((x) => `<a href="#${x[0]}">${x[2]}</a>`).join("")}</div>`).join("");
fs.writeFileSync(path.join(out, "index.html"), `${head("济南初中真题目录 - 济南本地题库", `济南各区 ${L.length} 套初中期中、期末、一模、二模、三模和中考真题目录。`, `${BASE}p/`, "../")}<div class="page-t"><div><h1>全部试卷目录</h1><p>共 ${L.length} 套，先选年级和学科。</p></div></div><nav class="sp-nav" aria-label="年级和学科">${nav}</nav>${sec.map((x) => x[3]).join("")}${foot}`);
const day = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[BASE, `${BASE}p/`, ...P.map((p) => `${BASE}p/${p.id}.html`)].map((u) => `<url><loc>${u}</loc><lastmod>${day}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
console.log(P.length, "pages");
