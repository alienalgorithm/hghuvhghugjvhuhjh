#!/usr/bin/env node
/*
 * 把网站拆成五份，每份都远小于 GitLab 的 1 GB 上限。图片和声音原样搬过去，不压缩、不改动。
 *   node tools/build_split.js <网站文件夹> <输出文件夹> --at https://tikucity-group.gitlab.io
 * 输出五个文件夹，名字就是 GitLab 上的项目名。每个里面有 public/（网站文件）和 .gitlab-ci.yml，推上去就自动上线。
 *   <组名>.gitlab.io 网页、题目、程序     tiku-img1 图片 assets/exams     tiku-img2 其余图片
 *   tiku-audio1 句子的声音 audio/s        tiku-audio2 单词和整篇连读的声音
 */
const fs = require("fs"), path = require("path");
const a = process.argv.slice(2), at = a.indexOf("--at"), AT = at < 0 ? "" : a.splice(at, 2)[1].replace(/\/+$/, ""), [SRC, OUT] = a, LIMIT = 1000 * 1000 * 1000;
if (!AT || !SRC || !OUT || !fs.existsSync(path.join(SRC, "index.html"))) { console.error("用法：node tools/build_split.js <网站文件夹> <输出文件夹> --at https://tikucity-group.gitlab.io"); process.exit(1); }
if (fs.existsSync(OUT) && fs.readdirSync(OUT).length) { console.error("输出文件夹不是空的，请换一个：" + OUT); process.exit(1); }
const SITE = "tikucity-group.gitlab.io", IMG = { exams: "tiku-img1", papers: "tiku-img2", "hd-diagrams": "tiku-img2" }, AUD = { s: "tiku-audio1", w: "tiku-audio2", l: "tiku-audio2" };
const PARTS = ["tiku-img1", "tiku-img2", "tiku-audio1", "tiku-audio2", SITE], OLD = "https://brainoralgorithm.github.io/TutorialWebsite/", TEXT = /\.(js|html|css|json|xml|txt|svg|webmanifest)$/;
const pub = (n) => path.join(OUT, n, "public");
const linkOrCopy = (s, t) => { try { fs.linkSync(s, t); } catch { fs.copyFileSync(s, t); } };
const copy = (from, to) => {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name), t = path.join(to, e.name);
    e.isDirectory() ? copy(s, t) : linkOrCopy(s, t);
  }
};
// 硬链接省空间：只读不改，要改的文件另写一份（跨平台纯 Node 实现）
for (const d in IMG) if (fs.existsSync(path.join(SRC, "assets", d))) copy(path.join(SRC, "assets", d), path.join(pub(IMG[d]), "assets", d));
for (const d of fs.readdirSync(path.join(SRC, "audio"))) if (d !== "manifest.js") { if (!AUD[d]) throw new Error("audio 里有不认识的文件夹：" + d); copy(path.join(SRC, "audio", d), path.join(pub(AUD[d]), d)); }
const RE = new RegExp(`(["'(=\\s\`])(?:\\.\\./)*assets/(${Object.keys(IMG).join("|")})/`, "g");
const RE_AUD = new RegExp(`(["'(=\\s\`])(?:\\.\\./)*audio/(${Object.keys(AUD).join("|")})/`, "g");
let changed = 0;
const put = (rel) => {
  const s = path.join(SRC, rel), t = path.join(pub(SITE), rel); fs.mkdirSync(path.dirname(t), { recursive: true });
  if (!TEXT.test(rel)) return linkOrCopy(s, t);
  const old = fs.readFileSync(s, "utf8");
  let x = old.replace(RE, (m, q, d) => `${q}${AT}/${IMG[d]}/assets/${d}/`)
    .replace(RE_AUD, (m, q, d) => `${q}${AT}/${AUD[d]}/${d}/`);
  if (rel === "qc-audio.js") {
    x = x.replace(/BASE \+ "([a-z])\//g, (m, d) => { if (!AUD[d]) throw new Error("qc-audio.js 里有不认识的声音地址：" + d); return `"${AT}/${AUD[d]}/${d}/`; });
    if (x === old || /BASE \+/.test(x)) throw new Error("qc-audio.js 里的声音地址没有全部改到，写法可能变了");
  }
  x = x.split(OLD).join(AT + "/").split(OLD.replace(/^https:\/\/|\/$/g, "")).join(AT.replace(/^https?:\/\//, ""));
  if (x === old) return linkOrCopy(s, t);
  fs.writeFileSync(t, x); changed++;
};
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(SRC, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, e.name);
    if (e.name === ".git" || (dir === "assets" && IMG[e.name]) || (dir === "audio" && AUD[e.name])) continue;
    e.isDirectory() ? walk(rel) : put(rel);
  }
})("");
const CI = `# 推上来就自动上线。文件已经准备好，都在 public 里，不需要加工\ncreate-pages:\n  stage: deploy\n  image: busybox:stable\n  variables:\n    GIT_DEPTH: "1"\n  script:\n    - test -d public\n  pages: true\n  artifacts:\n    paths:\n      - public\n    expire_in: 1 day\n  rules:\n    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH\n`;
// 核对：原来有的图片、声音一个不少
const count = (d) => { let n = 0, b = 0; (function w(p) { for (const e of fs.readdirSync(p, { withFileTypes: true })) { if (e.name === ".git") continue; const f = path.join(p, e.name); if (e.isDirectory()) w(f); else { n++; b += fs.statSync(f).size; } } })(d); return { n, b }; };
const src = count(SRC), all = { n: 0 }; let bad = 0;
for (const n of PARTS) {
  fs.mkdirSync(pub(n), { recursive: true }); const c = count(pub(n)); all.n += c.n; fs.writeFileSync(path.join(OUT, n, ".gitlab-ci.yml"), CI);
  if (c.b > LIMIT) bad = 1; console.log(`${n.padEnd(25)}${String(c.n).padStart(6)} 个文件 ${(c.b / 1e6).toFixed(0).padStart(5)} MB（上限 1000 MB）${c.b > LIMIT ? "  超了，上不了线" : c.b > LIMIT * 0.85 ? "  快满了，要再拆一份" : ""}`);
}
if (all.n !== src.n) { bad = 1; console.log(`文件数对不上：原来 ${src.n}，拆完 ${all.n}`); } else console.log(`一共 ${all.n} 个文件，和原来一样；改了地址的有 ${changed} 个`);
process.exit(bad);
