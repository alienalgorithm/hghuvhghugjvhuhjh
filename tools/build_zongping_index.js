#!/usr/bin/env node
/**
 * 扫描 zongping/papers/*.js 自动生成推荐生专属题库索引 zongping/index.js
 * 与主题库 tools/build_index.js 完全隔离，绝不触碰 data/index.js 或 papers/。
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const ZP = path.join(ROOT, "zongping");
const PAPERS_DIR = path.join(ZP, "papers");
const VIS_DIR = path.join(ZP, "vis");
const ANA_DIR = path.join(ZP, "analysis");

const SCHOOL_RANK = {
  "山东省实验中学": 1,
  "历城二中": 2,
  "济南外国语学校": 3,
  "章丘区 / 长清一中": 4,
  "济南一类高中": 5
};

const SUBJECT_RANK = {
  "数学": 1,
  "物理": 2,
  "化学": 3,
  "理科综合": 4,
  "语文": 5,
  "英语": 6,
  "语言综合": 7
};

const files = fs.readdirSync(PAPERS_DIR).filter((f) => f.endsWith(".js")).sort();
const entries = [];

for (const file of files) {
  const full = path.join(PAPERS_DIR, file);
  const sb = { window: null, QC_ZP_PAPERS: {} };
  sb.window = sb;
  vm.runInNewContext(fs.readFileSync(full, "utf8"), sb, { filename: full });
  const id = file.replace(/\.js$/, "");
  const p = sb.QC_ZP_PAPERS[id];
  if (!p) throw new Error(`${file} 未注册 window.QC_ZP_PAPERS["${id}"]`);

  let qCount = 0;
  let writingCount = 0;
  (p.sections || []).forEach((s) => {
    if (s.type === "writing") writingCount += 1;
    else qCount += (s.questions || []).length;
  });

  const hasVis = fs.existsSync(path.join(VIS_DIR, `${id}.js`));
  const hasAna = fs.existsSync(path.join(ANA_DIR, `${id}.js`));

  let school = p.district || "";
  if (/省实验|山东省实验/.test(p.title + school)) school = "山东省实验中学";
  else if (/历城二中|历城第二中学/.test(p.title + school)) school = "历城二中";
  else if (/外国语/.test(p.title + school)) school = "济南外国语学校";
  else if (/章丘|长清/.test(p.title + school)) school = "章丘区 / 长清一中";
  else if (/一类高中/.test(p.title + school)) school = "济南一类高中";

  entries.push({
    id,
    title: p.title,
    shortTitle: p.shortTitle || p.title,
    school,
    subject: p.subject,
    year: String(p.year || ""),
    examType: p.examType || "真题",
    totalScore: p.totalScore || 0,
    duration: p.duration || 0,
    qCount: qCount + writingCount,
    writingCount,
    summary: p.summary || "",
    src: `zongping/papers/${id}.js`,
    vis: hasVis ? 1 : 0,
    ana: hasAna ? 1 : 0,
    v: 1
  });
}

entries.sort((a, b) => {
  const yd = Number(b.year || 0) - Number(a.year || 0);
  if (yd) return yd;
  const sd = (SCHOOL_RANK[a.school] || 99) - (SCHOOL_RANK[b.school] || 99);
  if (sd) return sd;
  const subD = (SUBJECT_RANK[a.subject] || 99) - (SUBJECT_RANK[b.subject] || 99);
  if (subD) return subD;
  return a.id.localeCompare(b.id);
});

const out = `/* 推荐生专属题库索引 · 由 tools/build_zongping_index.js 自动生成，与主题库完全隔离 */\nwindow.QC_ZP_INDEX = ${JSON.stringify({
  papers: entries,
  totalPapers: entries.length,
  totalQuestions: entries.reduce((n, x) => n + x.qCount, 0)
}, null, 2)};\n`;

fs.writeFileSync(path.join(ZP, "index.js"), out, "utf8");
console.log(`Generated zongping/index.js: ${entries.length} papers, ${entries.reduce((n, x) => n + x.qCount, 0)} items`);
