#!/usr/bin/env node
/*
 * 怎么进初中：docs/handoff/入学资料/*.json → data/admission.js
 * 一个区一个文件（lixia.json……），民办.json 是全市的民办初中。做完一个区就放一个文件，网站上自动多一个区。
 * 有一处对不上就停下来，不写文件。
 */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), dir = path.join(root, "docs/handoff/入学资料");
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
global.window = {};
require(path.join(root, "data/schools.js"));
const by = new Map(window.QC_SCHOOLS.schools.map((s) => [s.id, s])), bad = [];
const out = { year: 0, hint: "", districts: {}, schools: {}, primaries: [], privates: read("民办.json") };
const ORDER = ["lixia", "shizhong", "huaiyin", "tianqiao", "licheng", "gaoxin", "zhangqiu", "changqing"];
const files = fs.readdirSync(dir).filter((f) => /^[a-z]+\.json$/.test(f)).sort((a, b) => ORDER.indexOf(a.slice(0, -5)) - ORDER.indexOf(b.slice(0, -5)));
// 网站上不写“孩子”（学生自己也在看，写“学生”）；不写“没查到”，没有就说“暂无相关信息”；也不写资料是从哪里来的
const WORDS = /孩子|没查到|未查到|查不到|查无|据悉|官网|网传|来源[:：]|核实|公示显示|https?:|undefined|null/;
const look = (v, at) => { if (typeof v === "string") { if (WORDS.test(v)) bad.push(`${at}：用词不对 → ${v.slice(0, 40)}`); } else if (v && typeof v === "object") Object.keys(v).forEach((k) => look(v[k], `${at}.${k}`)); };
const hints = [];
for (const f of files) {
  const j = read(f), names = new Set(j.primaries.map((p) => p.n));
  look(j, j.d);
  if (names.size !== j.primaries.length) bad.push(`${j.d}：小学重名`);
  out.year = Math.max(out.year, j.year); hints.push(...j.hint.split("、").slice(0, files.length > 1 ? 2 : 3));
  out.districts[j.d] = j.rules;
  ["how", "own", "lease", "house", "transfer", "phone"].forEach((k) => { if (!j.rules[k] || !j.rules[k].a) bad.push(`${j.d}：少了 ${k}`); });
  for (const s of by.values()) if (s.district === j.d && !j.schools[s.id]) bad.push(`${j.d}：${s.name} 没有写怎么进`);
  for (const [id, s] of Object.entries(j.schools)) {
    if (!by.has(id)) { bad.push(`没有这所初中：${id}`); continue; }
    if (!s.line || !Array.isArray(s.ways)) bad.push(`${id}：少了一句话说明`);
    s.ways.forEach((w) => (w.from || []).forEach((n) => {
      const p = j.primaries.find((x) => x.n === n);
      if (!p) bad.push(`${id}：没有这所小学 ${n}`); else if (!s.head && !(p.to || []).includes(id)) bad.push(`${id} 和 ${n} 两边对不上`);
    }));
    out.schools[id] = s;
  }
  j.primaries.forEach((p) => {
    (p.to || []).forEach((id) => { if (!j.schools[id] || !j.schools[id].ways.some((w) => (w.from || []).includes(p.n))) bad.push(`${p.n} → ${id} 两边对不上`); });
    // 初中按住址划片的区：by = [[地段, 初中 id 或者空, 说明]]，初中那边要有 zone
    (p.by || []).forEach(([z, id]) => { if (!z) bad.push(`${p.n}：by 少了地段`); if (id && !(j.schools[id] && j.schools[id].ways.some((w) => w.t === "zone"))) bad.push(`${p.n}：${id} 没有写按住址的招生范围`); });
    if (!(p.to || []).length && !p.toNote) bad.push(`${p.n}：没有写升哪所初中`);
    // 学区图：看图用小的（名字.webp），放大看用大的（名字-b.webp），两张都要在，宽高要写对版面才不会跳
    if (p.m) { ["", "-b"].forEach((x) => { if (!fs.existsSync(path.join(root, `${p.m.f}${x}.webp`))) bad.push(`${p.n}：少了学区图 ${p.m.f}${x}.webp`); }); if (!p.m.w || !p.m.h || !p.m.cap) bad.push(`${p.n}：学区图没有写宽高或者说明`); }
    if (!p.l && !p.z) bad.push(`${p.n}：没有写学区`);
    out.primaries.push(p);
  });
}
out.hint = hints.join("、");
out.privates.forEach((p) => { look(p, p.n); if (p.id && !by.has(p.id)) bad.push(`民办：没有这所学校 ${p.id}`); });
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
fs.writeFileSync(path.join(root, "data/admission.js"), `window.QC_ADMISSION=${JSON.stringify(out)};\n`);
console.log(`${files.length} 个区，${Object.keys(out.schools).length} 所初中，${out.primaries.length} 所小学，${out.primaries.reduce((a, p) => a + (p.l || []).length, 0)} 处小区和街巷，${Math.round(fs.statSync(path.join(root, "data/admission.js")).size / 1024)} KB`);
