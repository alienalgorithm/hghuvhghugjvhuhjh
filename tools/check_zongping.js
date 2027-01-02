#!/usr/bin/env node
/**
 * 推荐生专属题库自动质检工具：
 *   node tools/check_zongping.js              # 检查全部推荐生试卷、精讲、配图与面试库，以及与主题库的隔离性
 *   node tools/check_zongping.js <paperId>    # 单独检查某一套推荐生试卷
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const ZP_DIR = path.join(ROOT, "zongping");

const FORBIDDEN = [
  /【来源】/,
  /内部资料/,
  /\{#\{/,
  /学科网|菁优网|猿辅导|作业帮|思跃|zxxk|jyeoo/i,
  /官方答案|官答/,
  /原卷扫描/,
  /秒杀|绝杀|满分模板/,
  /泉城题库/,
  /学生记忆版本/
];

function makeSandbox() {
  const sb = {
    window: null,
    console,
    QC_ZP_PAPERS: {},
    QC_ZP_ANA: {},
    JINAN_ILLUSTRATIONS: {},
    JINAN_PAPER_VISUAL_MAP: { sections: {}, questions: {}, options: {}, answers: {} }
  };
  sb.window = sb;
  sb.QCData = {
    vis(ill, map) {
      Object.assign(sb.JINAN_ILLUSTRATIONS, ill || {});
      Object.keys(map || {}).forEach((k) => {
        sb.JINAN_PAPER_VISUAL_MAP[k] = Object.assign(sb.JINAN_PAPER_VISUAL_MAP[k] || {}, map[k]);
      });
    }
  };
  return sb;
}

function loadJs(filePath, sb) {
  const code = fs.readFileSync(filePath, "utf8");
  vm.runInNewContext(code, sb, { filename: filePath });
  return code;
}

function checkBalancedDollars(str) {
  if (typeof str !== "string") return true;
  const cleaned = str.replace(/\\\$/g, "");
  const count = (cleaned.match(/\$/g) || []).length;
  return count % 2 === 0;
}

function checkStringForbidden(str, ctx, errs) {
  if (typeof str !== "string") return;
  for (const re of FORBIDDEN) {
    if (re.test(str)) {
      errs.push(`${ctx}: 命中禁用词 ${re}`);
    }
  }
}

function walkStrings(obj, fn, prefix = "") {
  if (typeof obj === "string") { fn(obj, prefix); return; }
  if (Array.isArray(obj)) { obj.forEach((v, i) => walkStrings(v, fn, `${prefix}[${i}]`)); return; }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) walkStrings(v, fn, prefix ? `${prefix}.${k}` : k);
  }
}

function checkPaperById(id, meta, errs, warns) {
  const sb = makeSandbox();
  const paperFile = path.join(ZP_DIR, "papers", `${id}.js`);
  const anaFile = path.join(ZP_DIR, "analysis", `${id}.js`);
  const visFile = path.join(ZP_DIR, "vis", `${id}.js`);

  if (!fs.existsSync(paperFile)) {
    errs.push(`[${id}] 缺少试卷文件 zongping/papers/${id}.js`);
    return { qCount: 0 };
  }
  try { loadJs(paperFile, sb); } catch (e) { errs.push(`[${id}] 试卷 JS 语法错: ${e.message}`); return { qCount: 0 }; }

  const p = sb.QC_ZP_PAPERS[id];
  if (!p) { errs.push(`[${id}] 未注册到 window.QC_ZP_PAPERS["${id}"]`); return { qCount: 0 }; }

  if (fs.existsSync(visFile)) {
    try { loadJs(visFile, sb); } catch (e) { errs.push(`[${id}] 配图 JS 语法错: ${e.message}`); }
  } else if (meta && meta.vis) {
    errs.push(`[${id}] index.js 标记 vis=1 但缺少 zongping/vis/${id}.js`);
  }

  if (fs.existsSync(anaFile)) {
    try { loadJs(anaFile, sb); } catch (e) { errs.push(`[${id}] 精讲 JS 语法错: ${e.message}`); }
  } else {
    errs.push(`[${id}] 缺少精讲文件 zongping/analysis/${id}.js`);
  }

  const ana = sb.QC_ZP_ANA[id] || { q: {}, s: {} };
  walkStrings(p, (s, k) => {
    checkStringForbidden(s, `[${id}] paper.${k}`, errs);
    if (p.subject !== "英语" && !checkBalancedDollars(s)) errs.push(`[${id}] paper.${k} 公式 $ 未成对`);
  });
  walkStrings(ana, (s, k) => {
    checkStringForbidden(s, `[${id}] ana.${k}`, errs);
    if (p.subject !== "英语" && !checkBalancedDollars(s)) errs.push(`[${id}] ana.${k} 公式 $ 未成对`);
  });

  // Check all registered images exist on disk
  for (const [vk, html] of Object.entries(sb.JINAN_ILLUSTRATIONS)) {
    const m = String(html).matchAll(/src="([^"]+)"/g);
    for (const hit of m) {
      const imgPath = path.join(ROOT, hit[1]);
      if (!fs.existsSync(imgPath)) errs.push(`[${id}] 配图 ${vk} 引用的图片不存在: ${hit[1]}`);
    }
  }

  let qCount = 0;
  let wCount = 0;
  const secs = p.sections || [];
  if (!secs.length) errs.push(`[${id}] sections 为空`);

  for (const sec of secs) {
    if (sec.visualId && !sb.JINAN_ILLUSTRATIONS[sec.visualId]) {
      errs.push(`[${id}] 大题 ${sec.id} 配图未注册: ${sec.visualId}`);
    }
    if (sec.type === "writing") {
      wCount++;
      const sa = (ana.s && ana.s[sec.id]) || {};
      if (!sec.passage && !(sec.questions && sec.questions[0] && sec.questions[0].stem)) {
        errs.push(`[${id}] 作文大题 ${sec.id} 缺少题干/材料`);
      }
      if (!sec.modelEssay && !sa.essay && !sa.modelEssay) {
        warns.push(`[${id}] 作文大题 ${sec.id} 缺少范文`);
      }
      continue;
    }

    for (const q of sec.questions || []) {
      qCount++;
      const qid = `${id}::${sec.id}::${q.num}`;
      const sol = (ana.q && (ana.q[`${sec.id}|${q.num}`] || ana.q[String(q.num)])) || q.solution;

      if (!q.stem || !String(q.stem).trim()) errs.push(`[${qid}] 缺少题干 stem`);
      if (q.imageId && !sb.JINAN_ILLUSTRATIONS[q.imageId]) {
        errs.push(`[${qid}] 配图 imageId=${q.imageId} 未在 zongping/vis/${id}.js 注册`);
      }
      const optMap = (sb.JINAN_PAPER_VISUAL_MAP.options || {})[qid];
      if (optMap) {
        for (const [ol, ov] of Object.entries(optMap)) {
          if (!sb.JINAN_ILLUSTRATIONS[ov]) errs.push(`[${qid}] 选项 ${ol} 配图未注册: ${ov}`);
        }
      }
      if (q.answer === undefined || q.answer === null || String(q.answer).trim() === "") {
        errs.push(`[${qid}] 缺少参考答案 answer`);
      }

      if (!sol) {
        errs.push(`[${qid}] 缺少精讲 solution`);
        continue;
      }

      if (!Array.isArray(sol.knowledge) || !sol.knowledge.length) {
        errs.push(`[${qid}] solution 缺少 knowledge`);
      }
      if (!sol.idea || !String(sol.idea).trim()) {
        warns.push(`[${qid}] solution 缺少 idea`);
      }

      // Check MCQ options
      const isMcq = Array.isArray(q.options) && q.options.length > 0 && sec.type !== "gap75";
      if (isMcq) {
        if (!Array.isArray(sol.options) || sol.options.length !== q.options.length) {
          errs.push(`[${qid}] 选择题 solution.options 数量(${(sol.options || []).length}) 与选项数(${q.options.length})不一致`);
        }
      }

      // Check keys & end non-overlap
      const keys = Array.isArray(sol.keys) ? sol.keys : [];
      const steps = Array.isArray(sol.steps) ? sol.steps : [];
      const atByStepLine = new Map();
      keys.forEach((k, ki) => {
        if (!k.q) { errs.push(`[${qid}] keys[${ki}] 缺少 q`); return; }
        if (!k.src && !String(q.stem || "").includes(k.q)) {
          warns.push(`[${qid}] keys[${ki}].q "${k.q}" 未在题干中逐字出现（若在大题干/题图请加 src）`);
        }
        (k.at || []).forEach(([w, txt]) => {
          if (typeof w === "number") {
            const st = steps[w - 1];
            if (!st) { errs.push(`[${qid}] keys[${ki}].at 指向不存在的步骤 ${w}`); return; }
            const wk = [].concat(st.work || []);
            const li = wk.findIndex((line) => String(line).includes(txt));
            if (li >= 0) {
              const sk = `${w}:${li}`;
              (atByStepLine.get(sk) || atByStepLine.set(sk, []).get(sk)).push(txt);
            } else if (!String(st.why || "").includes(txt) && !String(st.title || "").includes(txt)) {
              warns.push(`[${qid}] keys[${ki}].at[${w}] "${txt}" 未匹配到该步骤文本`);
            }
          }
        });
      });

      if (sol.end) {
        const [ew, etxt] = sol.end;
        const st = steps[ew - 1];
        if (!st) {
          errs.push(`[${qid}] end 指向不存在的步骤 ${ew}`);
        } else {
          const wk = [].concat(st.work || []);
          let found = -1;
          for (let i = wk.length - 1; i >= 0; i--) {
            if (String(wk[i]).includes(etxt)) { found = i; break; }
          }
          if (found < 0) {
            warns.push(`[${qid}] end "${etxt}" 未在第 ${ew} 步 work 中找到`);
          } else {
            const line = String(wk[found]);
            const aStart = line.lastIndexOf(etxt);
            const aEnd = aStart + etxt.length;
            const ats = atByStepLine.get(`${ew}:${found}`) || [];
            for (const atTxt of ats) {
              const bStart = line.indexOf(atTxt);
              const bEnd = bStart + atTxt.length;
              if (bStart >= 0 && Math.max(aStart, bStart) < Math.min(aEnd, bEnd)) {
                errs.push(`[${qid}] end "${etxt}" 与第 ${ew} 步同行 keys.at "${atTxt}" 区间重叠（会导致运行时嵌套 <mark>）`);
              }
            }
          }
        }
      }
    }
  }

  if (meta && meta.qCount !== undefined && meta.qCount !== qCount + wCount && meta.qCount !== qCount) {
    warns.push(`[${id}] index.js qCount=${meta.qCount} 与实际题数(客观/解答=${qCount}, 作文=${wCount})不符`);
  }
  return { qCount, wCount };
}

(function main() {
  const targetId = process.argv[2] || "";
  const errs = [];
  const warns = [];

  if (targetId) {
    const r = checkPaperById(targetId, null, errs, warns);
    console.log(`Checked ${targetId}: ${r.qCount} questions, ${r.wCount || 0} essays | errors=${errs.length}, warnings=${warns.length}`);
    errs.forEach((e) => console.error("  ✗", e));
    warns.forEach((w) => console.warn("  !", w));
    process.exit(errs.length ? 1 : 0);
  }

  // Full check: index + isolation + all papers + interview
  const idxPath = path.join(ZP_DIR, "index.js");
  if (!fs.existsSync(idxPath)) {
    console.error("✗ 缺少 zongping/index.js");
    process.exit(1);
  }
  const sb = makeSandbox();
  loadJs(idxPath, sb);
  const zpPapers = (sb.QC_ZP_INDEX && sb.QC_ZP_INDEX.papers) || [];
  if (!zpPapers.length) errs.push("zongping/index.js 中 papers 为空");

  // Isolation check against main data/index.js
  const mainIdxPath = path.join(ROOT, "data", "index.js");
  if (fs.existsSync(mainIdxPath)) {
    const msb = makeSandbox();
    loadJs(mainIdxPath, msb);
    const mainIds = new Set(((msb.QC_INDEX && msb.QC_INDEX.papers) || []).map((x) => x.id));
    for (const p of zpPapers) {
      if (mainIds.has(p.id)) errs.push(`隔离破坏: 推荐生试卷 ${p.id} 出现在主题库 data/index.js 中！`);
    }
    const mainPaperFiles = new Set(fs.readdirSync(path.join(ROOT, "papers")));
    for (const p of zpPapers) {
      if (mainPaperFiles.has(`${p.id}.js`)) errs.push(`隔离破坏: 推荐生试卷 ${p.id}.js 出现在主题库 papers/ 中！`);
    }
  }

  let totalQ = 0, totalW = 0;
  for (const meta of zpPapers) {
    const r = checkPaperById(meta.id, meta, errs, warns);
    totalQ += r.qCount || 0;
    totalW += r.wCount || 0;
  }

  // Check interview.js
  const ivPath = path.join(ZP_DIR, "interview.js");
  if (fs.existsSync(ivPath)) {
    const isb = makeSandbox();
    try {
      loadJs(ivPath, isb);
      if (!isb.QC_ZP_INTERVIEW) errs.push("zongping/interview.js 未设置 window.QC_ZP_INTERVIEW");
      else walkStrings(isb.QC_ZP_INTERVIEW, (s, k) => checkStringForbidden(s, `interview.${k}`, errs));
    } catch (e) {
      errs.push(`zongping/interview.js 语法错: ${e.message}`);
    }
  } else {
    warns.push("尚未创建 zongping/interview.js");
  }

  console.log(`推荐生题库质检完成: ${zpPapers.length} 套试卷, ${totalQ} 道题, ${totalW} 篇作文 | errors=${errs.length}, warnings=${warns.length}`);
  errs.forEach((e) => console.error("  ✗", e));
  warns.forEach((w) => console.warn("  !", w));
  process.exit(errs.length ? 1 : 0);
})();
