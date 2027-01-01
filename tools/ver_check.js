#!/usr/bin/env node
// 发布前查一遍：index.html 里带 ?v= 的文件，内容改了，版本号有没有跟着改（没改的话，来过的人还会看到旧的）
// 用法：node tools/ver_check.js 线上版本的提交号
const { execFileSync: x } = require("child_process"), fs = require("fs"), path = require("path"), R = path.join(__dirname, ".."), old = process.argv[2];
const git = (...a) => x("git", a, { cwd: R, maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }).toString();
const map = (t) => new Map([...t.matchAll(/(?:src|href)="([^"?:]+)\?v=([^"]+)"/g)].map((m) => [m[1], m[2]]));
const a = map(git("show", `${old}:index.html`)), b = map(fs.readFileSync(path.join(R, "index.html"), "utf8")), bad = [];
for (const [f, v] of b) { if (a.get(f) !== v) continue; let o = ""; try { o = git("rev-parse", `${old}:${f}`).trim(); } catch { /* 新文件 */ } if (o && o !== git("hash-object", f).trim()) bad.push(f); }
if (bad.length) { console.error("这些文件改了，index.html 里的 ?v= 没加一：" + bad.join("、")); process.exit(1); }
const w = {}; new Function("window", fs.readFileSync(path.join(R, "data/index.js"), "utf8"))(w);
const h = (f) => require("crypto").createHash("sha1").update(fs.readFileSync(path.join(R, f), "utf8")).digest("hex").slice(0, 8), late = Object.entries(w.QC_INDEX.fv).filter(([k, v]) => h(`data/${k}.js`) !== v).map((x) => x[0]);
if (late.length) { console.error("data/ 里这几个文件改过，要重跑 node tools/build_index.js：" + late.join("、")); process.exit(1); }
console.log("版本号都对");
