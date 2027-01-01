#!/usr/bin/env node
// 把 tools/know/src/ 里每个知识点的讲解，合成网站用的 data/know-*.js（每科一个文件）：node tools/know/build.js
// 名字、年级、对应题库里的哪个知识点，取自 tools/know/old/*-ladder.js（以前的讲解，网站不再用）
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "../.."), O = path.join(__dirname, "old"), SRC = path.join(__dirname, "src");
global.window = {}; let n = 0, miss = [];
fs.readdirSync(O).filter((f) => f.endsWith("-ladder.js")).forEach((f) => {
  const k = f.replace("-ladder.js", ""), before = new Set(Object.keys(window)); eval(fs.readFileSync(path.join(O, f), "utf8")); const L = window[Object.keys(window).find((x) => !before.has(x))];
  const steps = L.steps.map((s) => { const g = path.join(SRC, s.id + ".json"); if (!fs.existsSync(g)) { miss.push(s.id); return null; } const d = JSON.parse(fs.readFileSync(g, "utf8")); n++; return { id: s.id, bankTopic: s.bankTopic, bankMode: s.bankMode, stage: s.stage, say: d.say, parts: d.parts.map((p) => ({ t: p.t, say: p.say, pts: p.pts, tb: p.tb, eg: p.eg, ck: p.ck, q: p.q })), rem: d.rem, err: d.err, ask: d.ask }; }).filter(Boolean);
  const out = `/* 由 tools/know/build.js 生成，请改 tools/know/src/ 里的文件 */\n(window.QC_KNOW=window.QC_KNOW||{}).${k}=${JSON.stringify(steps)};\n`; fs.writeFileSync(path.join(R, "data", `know-${k}.js`), out); console.log(k, steps.length, Math.round(out.length / 1024) + " KB");
});
console.log(`一共 ${n} 个`, miss.length ? "还没写：" + miss.join(" ") : "");
