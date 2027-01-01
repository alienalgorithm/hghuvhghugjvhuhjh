#!/usr/bin/env node
/*
 * 指标生名额：docs/handoff/学府资料/指标生名额2026.json → data/quota.js
 * 每所高中分出去的名额加起来，必须等于官方公布的计划数，对不上就停下来不写文件。
 */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const src = JSON.parse(fs.readFileSync(path.join(root, "docs/handoff/学府资料/指标生名额2026.json"), "utf8"));
global.window = {};
require(path.join(root, "data/schools.js")); require(path.join(root, "data/highschools.js"));
const S = window.QC_SCHOOLS.schools, H = window.QC_HIGHSCHOOLS.schools, bad = [];
const sBy = new Map(S.map((x) => [x.id, x])), hBy = new Map(H.map((x) => [x.id, x]));
src.highs.forEach((h, i) => {
  if (h.id && !hBy.has(h.id)) bad.push(`高中编号不存在：${h.id}`);
  const sum = src.juniors.reduce((t, j) => t + (j.v[i] || 0), 0);
  if (sum !== h.plan) bad.push(`${h.n}：表里合计 ${sum}，官方计划 ${h.plan}`);
  if (h.got > h.plan) bad.push(`${h.n}：录取人数比计划多`);
});
const all = src.highs.reduce((t, h) => t + h.plan, 0), got = src.highs.reduce((t, h) => t + h.got, 0);
if (all !== src.total) bad.push(`总计划 ${all}，官方 ${src.total}`);
if (got !== src.got) bad.push(`总录取 ${got}，官方 ${src.got}`);
const seen = new Set();
src.juniors.forEach((j) => {
  if (j.v.length !== src.highs.length) bad.push(`${j.n}：数字个数不对`);
  if (j.id) { if (!sBy.has(j.id)) bad.push(`初中编号不存在：${j.n} ${j.id}`); if (seen.has(j.id)) bad.push(`初中重复：${j.id}`); seen.add(j.id); j.d = sBy.get(j.id).district; }
});
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
const out = { year: src.year, total: src.total, got: src.got,
  highs: src.highs.map((h) => { const s = hBy.get(h.id); return { id: h.id, n: h.n, all: h.all, plan: h.plan, got: h.got, avg: h.avg, line: (s && s.scores && s.scores.y2026) || null }; }),
  juniors: src.juniors.map((j) => ({ id: j.id, n: j.n, d: j.d, v: j.v })) };
fs.writeFileSync(path.join(root, "data/quota.js"), `window.QC_QUOTA=${JSON.stringify(out)};\n`);
console.log(`${out.juniors.length} 所初中 × ${out.highs.length} 所高中，合计 ${all} 个名额，和官方一致`);
