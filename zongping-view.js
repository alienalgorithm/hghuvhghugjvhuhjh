/*
 * 综合评价招生（以前叫推荐生）：
 *   #/zongping            招生政策、报名条件自查、12 所高中考核说明
 *   #/zongping/bank       推荐生专属题库（与主题库完全独立，进度单独存在 quancheng_zp_prog_v1_*）
 *   #/zongping/p/<id>     打开推荐生专属试卷（复用做题引擎，不混入主题库/错题本/收藏/做题历史）
 *   #/zongping/interview  面试真题、分校模拟与热点素材
 *
 * 政策资料在 data/highschools.js 的 zongping2026；
 * 推荐生题库索引在 zongping/index.js，试卷在 zongping/papers/，精讲在 zongping/analysis/，配图在 zongping/vis/。
 */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ZP_VER = 4;

  // 招生政策状态
  const S = { bio: "", geo: "", zs: "", open: "" };
  // 推荐生题库筛选状态（仅初升高真正推荐生 / 综合评价 / 自主招生 / 贯通班）
  const B = { school: "", subject: "", type: "", year: "", status: "", q: "" };
  // 小升初独立栏目筛选状态（#/xsc，与推荐生项目及初中主库完全分开）
  const X = { stage: "", school: "", subject: "", year: "", status: "", q: "" };
  // 面试真题筛选状态
  const I = { tab: "mock", school: "", q: "" };

  let LIST = [], SUM = {}, rootEl = null, bound = false;
  let lastListHash = "#/zongping/bank";
  let zpIndexJob = null, zpInterviewJob = null;
  const zpPaperJobs = new Map();

  // 学校 ID 到题库学校名称的映射（仅映射真正有初升高推荐生真题的高中）
  const HS_TO_BANK_SCHOOL = {
    "hs-shengshiyan": "山东省实验中学",
    "hs-licheng-erzhong-tangye": "历城二中",
    "hs-jnfls": "济南外国语学校",
    "hs-jinan-yizhong": "济南一中"
  };

  function loadScript(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => { s.remove(); ok(); };
      s.onerror = () => { s.remove(); fail(new Error("加载失败：" + src)); };
      document.head.appendChild(s);
    });
  }

  function ensureZpIndex() {
    if (window.QC_ZP_INDEX) return Promise.resolve(window.QC_ZP_INDEX);
    if (!zpIndexJob) {
      zpIndexJob = loadScript(`zongping/index.js?v=${ZP_VER}`)
        .then(() => window.QC_ZP_INDEX || { papers: [] })
        .catch((e) => { zpIndexJob = null; throw e; });
    }
    return zpIndexJob;
  }

  function ensureZpInterview() {
    if (window.QC_ZP_INTERVIEW) return Promise.resolve(window.QC_ZP_INTERVIEW);
    if (!zpInterviewJob) {
      zpInterviewJob = loadScript(`zongping/interview.js?v=${ZP_VER}`)
        .then(() => window.QC_ZP_INTERVIEW || null)
        .catch((e) => { zpInterviewJob = null; throw e; });
    }
    return zpInterviewJob;
  }

  function applyZpAna(p) {
    const a = (window.QC_ZP_ANA || {})[p.id];
    if (!a || p._ana) return;
    p._ana = true;
    (p.sections || []).forEach((s) => {
      const x = a.s && a.s[s.id];
      if (s.handout && !a.keepHandout) delete s.handout;
      if (x) {
        Object.assign(s, x);
        if (x.essay) s.modelEssay = [x.essay.title, ...x.essay.paras.map((y) => y[0].replace(/\*\*/g, ""))].join("\n\n");
      }
      (s.questions || []).forEach((q) => {
        const y = a.q && (a.q[`${s.id}|${q.num}`] || a.q[q.num]);
        if (y) q.solution = y;
      });
    });
  }

  async function loadZpPaper(id) {
    const idx = await ensureZpIndex();
    const meta = (idx.papers || []).find((p) => p.id === id);
    if (!meta) throw new Error("没有找到这套推荐生试卷");
    const cache = (window.QC_ZP_PAPERS = window.QC_ZP_PAPERS || {});
    if (cache[id] && cache[id]._zpReady) return cache[id];
    if (zpPaperJobs.has(id)) return zpPaperJobs.get(id);
    const v = meta.v || ZP_VER;
    const job = Promise.all([
      cache[id] ? null : loadScript(`${meta.src || `zongping/papers/${id}.js`}?v=${v}`),
      meta.vis ? loadScript(`${meta.visSrc || `zongping/vis/${id}.js`}?v=${v}`).catch(() => null) : null,
      meta.ana ? loadScript(`${meta.anaSrc || `zongping/analysis/${id}.js`}?v=${meta.ana}`).catch(() => null) : null
    ]).then(() => {
      const p = cache[id];
      if (!p) throw new Error("试卷内容为空");
      p._zongping = true;
      p._xsc = meta.stage === "小升初" || meta.stage === "初一英才班";
      p._zpMeta = meta;
      applyZpAna(p);
      window.QCCore.normalizePaper(p);
      p._zpReady = true;
      zpPaperJobs.delete(id);
      return p;
    }).catch((e) => {
      zpPaperJobs.delete(id);
      throw e;
    });
    zpPaperJobs.set(id, job);
    return job;
  }

  // ==================== 推荐生顶部二级标签（纯正初升高推荐生 3 标签） ====================
  function isXscItem(p) {
    return p && (p.stage === "小升初" || p.stage === "初一英才班");
  }

  function splitStages(all) {
    const xsc = (all || []).filter(isXscItem);
    const high = (all || []).filter((p) => !isXscItem(p));
    return { high, xsc };
  }

  function subTabsHTML(active) {
    const all = (window.QC_ZP_INDEX && window.QC_ZP_INDEX.papers) || [];
    const { high } = splitStages(all);
    const nHigh = high.length ? `<small>${high.length} 套</small>` : "";
    const tabs = [
      ["bank", "#/zongping/bank", `推荐生题库${nHigh}`],
      ["policy", "#/zongping", "招生政策与选校"],
      ["interview", "#/zongping/interview", "面试真题与备考"]
    ];
    return `<nav class="xf-nav wd-nav zp-nav" aria-label="推荐生栏目">${tabs.map(([k, h, t]) =>
      `<a href="${h}" class="${active === k ? "on" : ""}"${active === k ? ' aria-current="page"' : ""}>${t}</a>`
    ).join("")}</nav>`;
  }

  // ==================== 1. 招生政策与选校 (#/zongping) ====================
  const LV = ["A", "B", "C", "D"], up = (v, min) => LV.indexOf(v) <= LV.indexOf(min);
  const REQ = {
    bothA: ["两科都是 A", (b, g) => b === "A" && g === "A"],
    eitherA_or_B: ["一科 A，另一科 B 或更好", (b, g) => (b === "A" && up(g, "B")) || (g === "A" && up(b, "B"))],
    bioA_geoC: ["一科 A，另一科 C 或更好", (b, g) => (b === "A" && up(g, "C")) || (g === "A" && up(b, "C"))],
    bothB: ["两科都是 B 或更好", (b, g) => up(b, "B") && up(g, "B")]
  };
  const reqOf = (sc) => REQ[sc.zongping2026.req] || REQ[Object.keys(REQ).find((k) => String(sc.zongping2026.req).startsWith(k))] || ["看招生简章", () => true];
  const sideOf = (sc) => (sc.id !== "hs-ssfz" ? "" : S.bio === "A" && S.geo === "A" ? "" : S.bio === "A" ? "科学方向" : "人文方向");
  const ready = () => S.bio && S.geo && S.zs;
  const can = (sc) => S.zs === "A" && reqOf(sc)[1](S.bio, S.geo);
  const maybe = (sc) => sc.id === "hs-shengshiyan" && S.zs === "A" && !can(sc);

  function schoolPaperCount(schoolName) {
    const ps = (window.QC_ZP_INDEX && window.QC_ZP_INDEX.papers) || [];
    return ps.filter((p) => p.school === schoolName && !isXscItem(p)).length;
  }

  function rowHTML(sc) {
    const z = sc.zongping2026, ok = ready() ? can(sc) : null, line = sc.id === "hs-jnfls" ? "另算" : (sc.scores || {}).y2026 || "—";
    const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : "");
    const bankSchool = HS_TO_BANK_SCHOOL[sc.id] || "";
    const bankCnt = bankSchool ? schoolPaperCount(bankSchool) : 0;
    const bankLink = bankCnt ? `<a href="#/zongping/bank?school=${encodeURIComponent(bankSchool)}">做这所学校的推荐生真题（${bankCnt} 套）→</a>` : "";
    return `<details class="xf-zr${ok === false && !maybe(sc) ? " is-no" : ""}" data-zp="${esc(sc.id)}"${S.open === sc.id ? " open" : ""}>
      <summary><b>${esc(sc.name)}</b><span class="is-n"><i>招</i>${z.quota2026} 人</span><span class="is-r"><i>生物、地理</i>${reqOf(sc)[0]}</span><span class="is-l"><i>统招线</i>${line}</span>${ok === null ? "" : `<em class="rx-v ${ok ? "is-yes" : maybe(sc) ? "is-part" : "is-none"}">${ok ? `能报${sideOf(sc)}` : maybe(sc) ? "有特长才行" : "报不了"}</em>`}</summary>
      <div><dl class="xf-dl">${row("招谁", z.scope)}${row("条件", z.need)}${row("笔试", z.written)}${row("面试", z.interview)}${row("怎么录取", z.pick)}</dl>
        <p class="xf-links"><a href="#/schools/hs/${esc(sc.id)}">看这所学校 →</a>${bankLink}</p></div>
    </details>`;
  }

  function listHTML() {
    const l = ready() ? [...LIST.filter(can), ...LIST.filter((x) => !can(x))] : LIST, n = ready() ? LIST.filter(can).length : 0;
    const say = !ready() ? "" : S.zs !== "A" ? "<b>这 12 所都要求综合素质评价总评是 A，所以都报不了。</b>还可以走指标生和统招，那两条路不要求 A。"
      : n ? `<b>能报的有 ${n} 所${n > 1 ? "，一般只能从里面选 1 所" : ""}。</b>${n < LIST.length ? "报不了的排在后面。" : ""}`
        : "<b>生物、地理的等级不够，这 12 所一般都报不了。</b>只有省实验的“双高”项目，对有特长的学生可以放宽。还可以走指标生和统招，那两条路对等级的要求低一些。";
    return `${say ? `<p class="xf-p xf-zs">${say}</p>` : ""}
      <div class="xf-zl${ready() ? " is-ck" : ""}"><p class="xf-zh" aria-hidden="true"><span>高中</span><span>招多少人</span><span>生物、地理要求</span><span>统招线</span></p>${l.map(rowHTML).join("")}</div>
      <p class="xf-note">点一所学校，看它怎么考。“统招线”是这所高中 2026 年中考统招的最低分，可以用来比较考进去有多难；济南外国语学校的分数要加外语测试，不能直接比，所以写“另算”。济南中学两个校区用同一份卷子，合在一起算一所。</p>`;
  }

  function pickHTML() {
    const g = (k, t, l) => `<div class="xf-fr"><span>${t}</span><div role="group" aria-label="${t}">${l.map(([v, n]) => `<button type="button" class="${S[k] === v ? "on" : ""}" aria-pressed="${S[k] === v}" data-zp-k="${k}" data-zp-v="${v}">${n}</button>`).join("")}</div></div>`;
    const lv = [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D 或更低"]];
    return `<div class="zp-pick" id="zpPick">${g("bio", "生物等级", lv)}${g("geo", "地理等级", lv)}${g("zs", "综合素质评价", [["A", "总评是 A"], ["X", "不是 A"]])}</div>`;
  }

  function renderPolicyPage(el) {
    const idx = window.QC_ZP_INDEX || { papers: [] };
    const { high } = splitStages(idx.papers || []);
    const cnt = high.length;
    const dl = (l) => `<dl class="xf-dl">${l.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
    const sec = (t, h, id) => `<section class="xf-sec"${id ? ` id="${id}"` : ""}><h2>${t}</h2><div>${h}</div></section>`;
    const tr = (a, b, c) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`;
    const pr = (s, t) => `<a href="#/zongping/bank?subject=${encodeURIComponent(s)}">${t}</a>`;
    el.innerHTML = `${subTabsHTML("policy")}
      <header class="xf-h zp-head">
        <div>
          <h1>综合评价招生<small>以前叫“推荐生”</small></h1>
          <p>12 所高中在 5 月先考一次。<b>录上了，就不用参加 6 月的中考；没录上，照常参加中考，什么都不影响。</b>2026 年一共招 ${SUM.total.toLocaleString()} 人，比 2025 年的 ${SUM.last} 人多。</p>
        </div>
        <div class="zp-head-act">
          <a class="btn btn-primary" href="#/zongping/bank">进入推荐生专属题库${cnt ? `（${cnt} 套）` : ""}</a>
          <a class="btn" href="#/zongping/interview">看历年面试真题</a>
        </div>
      </header>
      <article class="panel xf-sheet">
        ${sec("谁能报", dl([
      ["哪里的学生", "市区的应届初三学生：历下、市中、槐荫、天桥、历城、高新、南部山区。大学城实验高中还给长清区的学生留了 90 个名额。"],
      ["综合素质评价", "初中三年的总评要是 <b>A</b>。"],
      ["生物、地理", "初二考的等级要够。每所高中要求不一样，最严的两科都要 A，最松的两科 B 就行。"],
      ["四项考查", "信息科技、综合实验操作、艺术、综合实践活动，都要合格。"],
      ["还要交什么", "报名表、自荐信、成长记录和老师的推荐信，由自己的初中审核同意。从 2026 年起，不再给每所初中分推荐名额，符合条件的学生都可以报。"],
      ["能报几所", "只能报 <b>1</b> 所。有两组例外，可以两所一起报：济钢高中和济南实验高级中学，济南西城实验中学和济南医学中心实验中学。"]
    ]))}
        ${sec("能报哪几所", `<p class="xf-big">选生物、地理和综合素质评价的等级，看哪几所能报。</p>${pickHTML()}<div id="zpList">${listHTML()}</div>`, "zpWho")}
        ${sec("什么时候考", `<ol class="xf-when">${[
      ["5 月 7 日前后", "出招生简章", "12 所高中同时公布招多少人、要什么条件、怎么考。"],
      ["5 月 11 日—12 日", "网上报名", "每天 9:00—17:00，在济南市教育招生考试院的网站报名，上传材料。初中先审核，高中再审核。"],
      ["5 月 16 日—17 日", "笔试和面试", "16 日笔试。笔试成绩在前面的，当天或者第二天面试。"],
      ["5 月 17 日—21 日", "公布名单", "名单公布 3 个工作日，没有问题就正式录取。"]
    ].map(([a, b, c]) => `<li><span>${a}</span><div><h3>${b}</h3><p>${c}</p></div></li>`).join("")}</ol>`)}
        ${sec("和中考有什么不一样", `<div class="xf-tb is-vs"><table><thead><tr><td></td><th scope="col">综合评价招生</th><th scope="col">中考</th></tr></thead><tbody>
          ${tr("谁出题", "每所高中自己出题、自己改卷", "全市用同一份卷子")}
          ${tr("考什么", "语文、数学、英语、物理、化学，各校侧重不同。历城二中只考数学、物理、化学", "这五科，再加体育")}
          ${tr("题目难度", "不只考课本，更看重灵活运用和推理", "以课本为主")}
          ${tr("有没有面试", "有", "没有")}
          ${tr("分数线", "各校自己定，不对外公布", "每所高中都公布")}
        </tbody></table></div>`)}
        ${sec("怎么准备", dl([
      ["初二", "先把生物、地理考好。等级不够，初三成绩再好也报不了。"],
      ["三年都要注意", "综合素质评价的总评要到 A。平时的活动、实验、社会实践，都要认真完成。"],
      ["初三笔试", `推荐生笔试比中考难，重点刷各校历年推荐生真题和样题，把拓展题型练熟。<span class="xf-links">${pr("数学", "刷推荐生数学 →")}${pr("物理", "刷推荐生物理 →")}${pr("化学", "刷推荐生化学 →")}${pr("英语", "刷推荐生英语 →")}${pr("理科综合", "刷理科综合 →")}</span>`],
      ["面试", `准备 2 分钟的自我介绍，讲一件自己真正做过的事。平时练习把想法分成几点，一点一点说清楚。报济南外国语学校的，还要练习用英语表达。<span class="xf-links"><a href="#/zongping/interview">看各校历年面试真题与答题思路 →</a></span>`],
      ["两手准备", "没录上，还有中考。所以一边准备它，一边照常准备中考。"]
    ]))}
      </article>
      <p class="xf-foot">以上是 2026 年的规定，每年都会变。新一年的招生简章一般在 5 月上旬公布，报名时以当年的为准。</p>`;
    document.title = "综合评价招生（推荐生） - 济南本地题库";
  }

  // ==================== 2. 推荐生专属题库 (#/zongping/bank) & 济外/名校小升初专项 (#/zongping/xsc) ====================
  const SCHOOL_ORDER = ["山东省实验中学", "历城二中", "济南振声学校", "济南外国语学校", "济南一中", "山师附中", "章丘区 / 长清一中", "济南一类高中"];
  const SUBJECT_ORDER = ["数学", "物理", "化学", "语文", "英语", "理科综合", "小升初综合", "语言综合"];
  const TYPE_ORDER = ["真题", "样题", "模拟"];

  function zpProg(id) {
    const E = window.QuanchengExamEngine;
    return E && E.loadZpPaperProgress ? E.loadZpPaperProgress(id) : null;
  }

  function paperStatus(p) {
    const pr = zpProg(p.id);
    if (!pr || (!pr.submitted && !(pr.answeredCount > 0))) return "todo";
    return pr.submitted ? "done" : "doing";
  }

  function renderPaperRowsHTML(list, totalCount, hasFilter, resetAttr, isoLabel, routePrefix) {
    const pref = routePrefix || "#/zongping/p/";
    if (!list.length) {
      return `<div class="empty"><h3>没有符合条件的试卷</h3><p>换个学校、科目或年份试试。</p>${hasFilter ? `<button type="button" class="btn btn-primary" ${resetAttr}>清空筛选</button>` : ""}</div>`;
    }
    const row = (p) => {
      const pr = zpProg(p.id);
      const st = paperStatus(p);
      let stHTML = '<span class="zp-st">未开始</span>';
      let btnText = "开始做题";
      if (st === "done") {
        const acc = pr.gradableCount > 0 ? Math.round((pr.correctCount / pr.gradableCount) * 100) : null;
        stHTML = `<span class="zp-st is-done">${acc !== null ? `已完成 · 正确率 ${acc}%` : "已完成自评"}</span>`;
        btnText = "查看解析";
      } else if (st === "doing") {
        stHTML = `<span class="zp-st is-doing">已答 ${pr.answeredCount}/${pr.totalCount || p.qCount}</span>`;
        btnText = "继续作答";
      }
      const meta = [
        p.school,
        p.track && p.track !== "综合评价" ? p.track : "",
        `${p.year} 年`,
        p.subject,
        p.examType,
        `${p.qCount} 题`,
        p.totalScore ? `满分 ${p.totalScore} 分` : "",
        p.duration ? `${p.duration} 分钟` : ""
      ].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join(" · ");
      return `<div class="xf-row zp-row">
        <div class="xf-row-m">
          <h3><a href="${pref}${esc(p.id)}">${esc(p.title)}</a></h3>
          <p class="xf-meta">${meta}</p>
          ${p.summary ? `<p class="xf-sum">${esc(p.summary)}</p>` : ""}
        </div>
        <div class="zp-row-r">
          ${stHTML}
          <div class="zp-row-act">
            <a class="btn btn-sm ${st === "done" ? "" : "btn-primary"}" href="${pref}${esc(p.id)}">${btnText}</a>
            <button type="button" class="btn btn-sm" data-zpb-dl="${esc(p.id)}" title="下载原卷或原题＋精讲">下载</button>
          </div>
        </div>
      </div>`;
    };
    return `<div class="xf-lh"><span>共 <b>${list.length}</b> 套${hasFilter ? `（本栏目共 ${totalCount} 套）` : ""}${hasFilter ? `<button type="button" class="btn-link" ${resetAttr}>清空筛选</button>` : ""}</span><span class="zp-iso-note">${esc(isoLabel)}</span></div>
      <div class="panel xf-list">${list.map(row).join("")}</div>`;
  }

  function filteredBankPapers(high) {
    const kw = String(B.q || "").trim().toLowerCase();
    return high.filter((p) => {
      if (B.school && p.school !== B.school) return false;
      if (B.subject && p.subject !== B.subject) return false;
      if (B.type && p.examType !== B.type) return false;
      if (B.year && String(p.year) !== String(B.year)) return false;
      if (B.status && paperStatus(p) !== B.status) return false;
      if (kw) {
        const hay = [p.title, p.school, p.track, p.subject, p.year, p.examType, p.summary, ...(p.tags || [])].join(" ").toLowerCase();
        if (!kw.split(/\s+/).every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }

  function bankListHTML(high) {
    const list = filteredBankPapers(high);
    const hasFilter = Boolean(B.school || B.subject || B.type || B.year || B.status || B.q);
    return renderPaperRowsHTML(list, high.length, hasFilter, "data-zpb-reset", "独立题库 · 仅收录济南初升高推荐生/自招真题", "#/zongping/p/");
  }

  function filteredXscPapers(xsc) {
    const kw = String(X.q || "").trim().toLowerCase();
    return xsc.filter((p) => {
      if (X.stage && p.stage !== X.stage) return false;
      if (X.school && p.school !== X.school) return false;
      if (X.subject && p.subject !== X.subject) return false;
      if (X.year && String(p.year) !== String(X.year)) return false;
      if (X.status && paperStatus(p) !== X.status) return false;
      if (kw) {
        const hay = [p.title, p.school, p.stage, p.track, p.subject, p.year, p.examType, p.summary].join(" ").toLowerCase();
        if (!kw.split(/\s+/).every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }

  function xscListHTML(xsc) {
    const list = filteredXscPapers(xsc);
    const hasFilter = Boolean(X.stage || X.school || X.subject || X.year || X.status || X.q);
    return renderPaperRowsHTML(list, xsc.length, hasFilter, "data-zpx-reset", "独立小栏目 · 与初中主库及推荐生项目完全分开", "#/xsc/p/");
  }

  function renderBankPage(el) {
    const idx = window.QC_ZP_INDEX || { papers: [] };
    const { high } = splitStages(idx.papers || []);
    const schools = SCHOOL_ORDER.filter((x) => high.some((p) => p.school === x));
    high.forEach((p) => { if (p.school && !schools.includes(p.school)) schools.push(p.school); });
    const subjects = SUBJECT_ORDER.filter((x) => high.some((p) => p.subject === x));
    high.forEach((p) => { if (p.subject && !subjects.includes(p.subject)) subjects.push(p.subject); });
    const years = [...new Set(high.map((p) => String(p.year)).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
    const types = TYPE_ORDER.filter((x) => high.some((p) => p.examType === x));

    let doneN = 0, doingN = 0, totalQ = 0;
    high.forEach((p) => {
      totalQ += Number(p.qCount) || 0;
      const st = paperStatus(p);
      if (st === "done") doneN++;
      else if (st === "doing") doingN++;
    });

    const chipRow = (label, key, items, mapLabel) => {
      if (!items.length) return "";
      return `<div class="xf-fr"><span>${label}</span><div role="group" aria-label="${label}">
        <button type="button" class="${!B[key] ? "on" : ""}" data-zpb-k="${key}" data-zpb-v="">全部</button>
        ${items.map((v) => `<button type="button" class="${B[key] === v ? "on" : ""}" data-zpb-k="${key}" data-zpb-v="${esc(v)}">${esc(mapLabel ? mapLabel(v) : v)}</button>`).join("")}
      </div></div>`;
    };

    el.innerHTML = `${subTabsHTML("bank")}
      <header class="xf-h zp-head">
        <div>
          <h1>推荐生专属题库<small>${high.length} 套 · 共 ${totalQ} 题</small></h1>
          <p>专注收录济南各高中综合评价招生（推荐生）、自主招生及初升高贯通班历年笔试真题、样题与模拟卷，配逐题零跳步精讲。<b>本库与主试卷库、小升初栏目完全隔离</b>，作答进度单独保存。</p>
        </div>
        <div class="zp-stat-strip">
          <span><b>${doneN}</b> / ${high.length} 已完成</span>
          ${doingN ? `<span><b>${doingN}</b> 套进行中</span>` : ""}
          ${doneN + doingN ? '<button type="button" class="btn-link" data-zpb-clear-prog>清空推荐生作答记录</button>' : ""}
        </div>
      </header>
      <section class="xf-filter zp-filter">
        <div class="wd-tools zp-tools">
          <div class="wd-q"><input type="search" id="zpbSearch" value="${esc(B.q)}" placeholder="搜索学校、科目、年份或题型…" aria-label="搜索推荐生试卷" /></div>
          <div class="xf-ds" role="group" aria-label="按作答状态筛选">
            ${[["", "全部状态"], ["todo", "未开始"], ["doing", "进行中"], ["done", "已完成"]].map(([v, t]) =>
      `<button type="button" class="${B.status === v ? "on" : ""}" data-zpb-k="status" data-zpb-v="${v}">${t}</button>`
    ).join("")}
          </div>
        </div>
        <div class="xf-fp zp-fp">
          ${chipRow("学校 / 地区", "school", schools)}
          ${chipRow("科目", "subject", subjects)}
          ${chipRow("类型", "type", types)}
          ${chipRow("年份", "year", years, (y) => `${y} 年`)}
        </div>
      </section>
      <div id="zpbList">${bankListHTML(high)}</div>
      <p class="xf-foot">试题整理自济南各高中历年综合评价招生（推荐生）及自主招生笔试真题，全部配逐题零跳步精讲，仅供备考练习使用。</p>`;
    document.title = "推荐生专属题库 - 综合评价招生 - 济南本地题库";
  }

  function renderXscPage(el) {
    const idx = window.QC_ZP_INDEX || { papers: [] };
    const { xsc } = splitStages(idx.papers || []);
    const stages = ["小升初", "初一英才班"].filter((x) => xsc.some((p) => p.stage === x));
    const schools = SCHOOL_ORDER.filter((x) => xsc.some((p) => p.school === x));
    xsc.forEach((p) => { if (p.school && !schools.includes(p.school)) schools.push(p.school); });
    const subjects = SUBJECT_ORDER.filter((x) => xsc.some((p) => p.subject === x));
    xsc.forEach((p) => { if (p.subject && !subjects.includes(p.subject)) subjects.push(p.subject); });
    const years = [...new Set(xsc.map((p) => String(p.year)).filter(Boolean))].sort((a, b) => Number(b) - Number(a));

    let doneN = 0, doingN = 0, totalQ = 0;
    xsc.forEach((p) => {
      totalQ += Number(p.qCount) || 0;
      const st = paperStatus(p);
      if (st === "done") doneN++;
      else if (st === "doing") doingN++;
    });

    const chipRow = (label, key, items, mapLabel) => {
      if (!items.length) return "";
      return `<div class="xf-fr"><span>${label}</span><div role="group" aria-label="${label}">
        <button type="button" class="${!X[key] ? "on" : ""}" data-zpx-k="${key}" data-zpx-v="">全部</button>
        ${items.map((v) => `<button type="button" class="${X[key] === v ? "on" : ""}" data-zpx-k="${key}" data-zpx-v="${esc(v)}">${esc(mapLabel ? mapLabel(v) : v)}</button>`).join("")}
      </div></div>`;
    };

    el.innerHTML = `
      <header class="xf-h zp-head">
        <div>
          <h1>小升初与名校选拔<small>${xsc.length} 套 · 共 ${totalQ} 题</small></h1>
          <p>专门收录<b>济南外国语学校小升初真题</b>、<b>山师附中项目班（星航计划）初赛</b>及<b>济外初一英才班选拔</b>等非初中常规学业选拔试题，全部配高清矢量图与零跳步精讲。<b>本栏目独立归档</b>，与初中主试卷库、高中推荐生项目完全分开。</p>
        </div>
        <div class="zp-stat-strip">
          <span><b>${doneN}</b> / ${xsc.length} 已完成</span>
          ${doingN ? `<span><b>${doingN}</b> 套进行中</span>` : ""}
          ${doneN + doingN ? '<button type="button" class="btn-link" data-zpx-clear-prog>清空本栏作答记录</button>' : ""}
        </div>
      </header>
      <section class="xf-filter zp-filter">
        <div class="wd-tools zp-tools">
          <div class="wd-q"><input type="search" id="zpxSearch" value="${esc(X.q)}" placeholder="搜索济外小升初、山师附中、年份或题型…" aria-label="搜索小升初真题" /></div>
          <div class="xf-ds" role="group" aria-label="按作答状态筛选">
            ${[["", "全部状态"], ["todo", "未开始"], ["doing", "进行中"], ["done", "已完成"]].map(([v, t]) =>
      `<button type="button" class="${X.status === v ? "on" : ""}" data-zpx-k="status" data-zpx-v="${v}">${t}</button>`
    ).join("")}
          </div>
        </div>
        <div class="xf-fp zp-fp">
          ${stages.length > 1 ? chipRow("阶段 / 类型", "stage", stages, (v) => (v === "小升初" ? "小升初择校" : v)) : ""}
          ${chipRow("目标学校", "school", schools)}
          ${chipRow("科目", "subject", subjects)}
          ${chipRow("年份", "year", years, (y) => `${y} 年`)}
        </div>
      </section>
      <div id="zpxList">${xscListHTML(xsc)}</div>
      <p class="xf-foot">小升初及初一英才班选拔试题独立成栏，作答记录单独保存，不混入初中常规试卷库及高中推荐生项目。</p>`;
    document.title = "小升初与名校选拔 - 济南本地题库";
  }

  // ==================== 3. 面试真题与备考 (#/zongping/interview) ====================
  function renderInterviewBody(data) {
    const kw = String(I.q || "").trim().toLowerCase();
    const matchKw = (txt) => !kw || kw.split(/\s+/).every((t) => String(txt || "").toLowerCase().includes(t));

    if (I.tab === "topics") {
      const list = (data.hotTopics || []).filter((t) => matchKw([t.title, t.tag, t.summary, ...(t.points || []), ...(t.quotes || [])].join(" ")));
      if (!list.length) return `<div class="empty"><h3>没有找到相关热点素材</h3></div>`;
      return `<article class="panel xf-sheet">${list.map((t) => `
        <section class="xf-sec">
          <h2>${esc(t.title)}${t.tag ? `<small class="zp-iv-sub">${esc(t.tag)}</small>` : ""}</h2>
          <div>
            ${t.summary ? `<p class="xf-big">${esc(t.summary)}</p>` : ""}
            ${(t.points || []).length ? `<ul class="zp-iv-ul">${t.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${(t.quotes || []).length ? `<div class="zp-iv-quotes"><h4>可引用的观点与金句</h4><ul>${t.quotes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
            ${t.angle ? `<p class="xf-note"><b>面试怎么用：</b>${esc(t.angle)}</p>` : ""}
          </div>
        </section>`).join("")}</article>`;
    }

    const src = I.tab === "real" ? (data.realQuestions || []) : (data.mockQuestions || []);
    const schools = [...new Set(src.map((g) => g.school))];
    if (I.school && !schools.includes(I.school)) I.school = "";
    const groups = src.filter((g) => !I.school || g.school === I.school).map((g) => ({
      ...g,
      items: (g.items || []).filter((it) => matchKw([g.school, g.year, it.q, it.a, it.tip, it.tag].join(" ")))
    })).filter((g) => g.items.length);

    const schoolBar = `<div class="xf-ds is-in" role="group" aria-label="按学校筛选面试题">
      <button type="button" class="${!I.school ? "on" : ""}" data-zpi-school="">全部学校</button>
      ${schools.map((sc) => `<button type="button" class="${I.school === sc ? "on" : ""}" data-zpi-school="${esc(sc)}">${esc(sc)}</button>`).join("")}
    </div>`;

    if (!groups.length) return `${schoolBar}<div class="empty"><h3>没有找到符合条件的面试题</h3></div>`;

    return `${schoolBar}<article class="panel xf-sheet">${groups.map((g) => `
      <section class="xf-sec">
        <h2>${esc(g.school)}${g.note ? `<small class="zp-iv-sub">${esc(g.note)}</small>` : ""}</h2>
        <div>
          ${g.format ? `<p class="xf-p zp-iv-fmt"><b>面试形式：</b>${esc(g.format)}</p>` : ""}
          <div class="zp-iv-list">${g.items.map((it, idx) => `
            <div class="zp-iv-item">
              <p class="zp-iv-q"><b>${it.label ? esc(it.label) : `第 ${idx + 1} 题`}</b><span>${esc(it.q)}</span>${it.tag ? `<em>${esc(it.tag)}</em>` : ""}</p>
              ${it.a ? `<details class="xf-fold zp-iv-ans"><summary>先自己试着说一遍，再点开看参考思路</summary><div class="zp-iv-abox"><p>${esc(it.a).replace(/\n/g, "<br>")}</p>${it.tip ? `<p class="xf-note"><b>表达提示：</b>${esc(it.tip)}</p>` : ""}</div></details>` : it.tip ? `<p class="xf-note"><b>切入提示：</b>${esc(it.tip)}</p>` : ""}
            </div>`).join("")}</div>
        </div>
      </section>`).join("")}</article>`;
  }

  function renderInterviewPage(el, data) {
    el.innerHTML = `${subTabsHTML("interview")}
      <header class="xf-h">
        <h1>推荐生面试真题与备考</h1>
        <p>汇总济南各高中综合评价招生历年面试真题、分校高频模拟题与五大热点素材。建议<b>先自己计时开口说 1—2 分钟，再点开对照参考思路</b>。</p>
      </header>
      <div class="wd-tools zp-tools">
        <div class="xf-ds" role="group" aria-label="面试内容分类">
          ${[["mock", "2026 分校模拟题"], ["real", "2020–2025 历年真题"], ["topics", "五大热点素材"]].map(([k, t]) =>
      `<button type="button" class="${I.tab === k ? "on" : ""}" data-zpi-tab="${k}">${t}</button>`
    ).join("")}
        </div>
        <div class="wd-q"><input type="search" id="zpiSearch" value="${esc(I.q)}" placeholder="搜索学校、关键词或话题…" aria-label="搜索面试真题" /></div>
      </div>
      <div id="zpiBody">${renderInterviewBody(data)}</div>
      <p class="xf-foot">面试内容整理自近年济南各校综合评价面试回忆与热点备考素材，答题重在有条理、讲真实经历，切忌机械背诵。</p>`;
    document.title = "面试真题与备考 - 综合评价招生 - 济南本地题库";
  }

  // ==================== 打开推荐生试卷 (#/zongping/p/<id>) ====================
  let openTicket = 0;
  async function openPaper(paperId, targetSecId, targetQNum) {
    const E = window.QuanchengExamEngine;
    const root = document.getElementById("examWorkspace");
    const ticket = ++openTicket;
    if (E.getCurrentPaper() && E.getCurrentPaper().id !== paperId) E.closePaper(true);
    document.body.classList.add("exam-mode-active");
    root.classList.remove("hidden");
    root.innerHTML = `<div class="x-load"><i></i><p>正在打开推荐生试卷…</p></div>`;
    window.scrollTo({ top: 0, behavior: "instant" });
    try {
      const paper = await loadZpPaper(paperId);
      if (ticket !== openTicket) return false;
      E.openZongpingPaper(paper, targetSecId || "", targetQNum);
      return true;
    } catch (e) {
      if (ticket !== openTicket) return false;
      console.error(e);
      root.innerHTML = `<div class="x-load"><p>${esc(e && e.message ? e.message : "推荐生试卷没有加载出来，请检查网络。")}</p><button type="button" class="btn btn-primary" id="zpRetry">重新加载</button> <a class="btn" href="#/zongping/bank">返回推荐生题库</a></div>`;
      const btn = root.querySelector("#zpRetry");
      if (btn) btn.onclick = () => openPaper(paperId, targetSecId, targetQNum);
      return false;
    }
  }

  // ==================== 事件绑定 ====================
  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", async (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;

      // 招生政策资格勾选
      const b = e.target.closest("[data-zp-k]");
      if (b) {
        const k = b.dataset.zpK;
        S[k] = S[k] === b.dataset.zpV ? "" : b.dataset.zpV;
        b.parentNode.querySelectorAll("button").forEach((x) => { const on = x.dataset.zpV === S[k]; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
        const box = rootEl.querySelector("#zpList");
        if (box) box.innerHTML = listHTML();
        return;
      }

      // 题库筛选按钮
      const fb = e.target.closest("[data-zpb-k]");
      if (fb) {
        const k = fb.dataset.zpbK, v = fb.dataset.zpbV;
        B[k] = B[k] === v && v !== "" ? "" : v;
        renderBankPage(rootEl);
        return;
      }

      // 清空题库筛选
      if (e.target.closest("[data-zpb-reset]")) {
        Object.assign(B, { school: "", subject: "", type: "", year: "", status: "", q: "" });
        renderBankPage(rootEl);
        return;
      }

      // 小升初专项筛选按钮
      const fx = e.target.closest("[data-zpx-k]");
      if (fx) {
        const k = fx.dataset.zpxK, v = fx.dataset.zpxV;
        X[k] = X[k] === v && v !== "" ? "" : v;
        renderXscPage(rootEl);
        return;
      }

      // 清空小升初专项筛选
      if (e.target.closest("[data-zpx-reset]")) {
        Object.assign(X, { stage: "", school: "", subject: "", year: "", status: "", q: "" });
        renderXscPage(rootEl);
        return;
      }

      // 清空小升初独立作答记录
      if (e.target.closest("[data-zpx-clear-prog]")) {
        const UI = window.QCUI, E = window.QuanchengExamEngine;
        if (!(await UI.confirm({ title: "清空小升初栏目的作答记录？", body: "只会清空小升初与名校选拔栏目里的进度，不影响初中主试卷库和推荐生题库。", ok: "清空", cancel: "取消", danger: true }))) return;
        splitStages((window.QC_ZP_INDEX && window.QC_ZP_INDEX.papers) || []).xsc.forEach((p) => { if (E.clearZpPaperProgress) E.clearZpPaperProgress(p.id); });
        renderXscPage(rootEl);
        UI.toast("本栏作答记录已清空");
        return;
      }

      // 下载推荐生试卷
      const dl = e.target.closest("[data-zpb-dl]");
      if (dl) {
        const pid = dl.dataset.zpbDl;
        const UI = window.QCUI, E = window.QuanchengExamEngine;
        UI.toast("正在准备试卷…");
        try {
          const paper = await loadZpPaper(pid);
          E.openExportModal(paper);
        } catch {
          UI.toast("试卷加载失败，请检查网络后再试");
        }
        return;
      }

      // 清空推荐生独立作答记录
      if (e.target.closest("[data-zpb-clear-prog]")) {
        const UI = window.QCUI, E = window.QuanchengExamEngine;
        if (!(await UI.confirm({ title: "清空推荐生题库的作答记录？", body: "只会清空推荐生专属题库里的进度，不影响主试卷库、小升初栏目和错题本。", ok: "清空", cancel: "取消", danger: true }))) return;
        splitStages((window.QC_ZP_INDEX && window.QC_ZP_INDEX.papers) || []).high.forEach((p) => { if (E.clearZpPaperProgress) E.clearZpPaperProgress(p.id); });
        renderBankPage(rootEl);
        UI.toast("推荐生作答记录已清空");
        return;
      }

      // 面试页切标签 / 选学校
      const itab = e.target.closest("[data-zpi-tab]");
      if (itab && window.QC_ZP_INTERVIEW) {
        I.tab = itab.dataset.zpiTab;
        I.school = "";
        renderInterviewPage(rootEl, window.QC_ZP_INTERVIEW);
        return;
      }
      const isc = e.target.closest("[data-zpi-school]");
      if (isc && window.QC_ZP_INTERVIEW) {
        I.school = I.school === isc.dataset.zpiSchool && isc.dataset.zpiSchool !== "" ? "" : isc.dataset.zpiSchool;
        const body = rootEl.querySelector("#zpiBody");
        if (body) body.innerHTML = renderInterviewBody(window.QC_ZP_INTERVIEW);
        return;
      }
    });

    let qTimer = 0;
    document.addEventListener("input", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "zpbSearch") {
        B.q = e.target.value;
        clearTimeout(qTimer);
        qTimer = setTimeout(() => {
          const box = rootEl.querySelector("#zpbList");
          if (box && window.QC_ZP_INDEX) box.innerHTML = bankListHTML(splitStages(window.QC_ZP_INDEX.papers || []).high);
        }, 120);
      } else if (e.target.id === "zpxSearch") {
        X.q = e.target.value;
        clearTimeout(qTimer);
        qTimer = setTimeout(() => {
          const box = rootEl.querySelector("#zpxList");
          if (box && window.QC_ZP_INDEX) box.innerHTML = xscListHTML(splitStages(window.QC_ZP_INDEX.papers || []).xsc);
        }, 120);
      } else if (e.target.id === "zpiSearch") {
        I.q = e.target.value;
        clearTimeout(qTimer);
        qTimer = setTimeout(() => {
          const box = rootEl.querySelector("#zpiBody");
          if (box && window.QC_ZP_INTERVIEW) box.innerHTML = renderInterviewBody(window.QC_ZP_INTERVIEW);
        }, 120);
      }
    });

    document.addEventListener("toggle", (e) => {
      const d = e.target;
      if (d.matches && d.matches(".xf-zr") && rootEl && rootEl.contains(d)) {
        S.open = d.open ? d.dataset.zp : (S.open === d.dataset.zp ? "" : S.open);
      }
    }, true);
  }

  // ==================== 路由总入口 ====================
  async function render(el, subPath, queryStr) {
    rootEl = el;
    const H = window.QCSchools && window.QCSchools._h;
    if (H && H.setInactive) H.setInactive();
    bind();

    const sub = String(subPath || "").split("/")[0];
    const params = new URLSearchParams(queryStr || "");

    if (sub === "bank") {
      lastListHash = "#/zongping/bank";
      if (params.has("school")) B.school = params.get("school") || "";
      if (params.has("subject")) B.subject = params.get("subject") || "";
      if (params.has("type")) B.type = params.get("type") || "";
      if (params.has("year")) B.year = params.get("year") || "";
      el.innerHTML = `${subTabsHTML("bank")}<div class="page-t"><div><h1>推荐生专属题库</h1></div></div><div class="x-load"><i></i></div>`;
      try {
        await ensureZpIndex();
      } catch {
        el.innerHTML = `${subTabsHTML("bank")}<div class="empty"><h3>推荐生题库没有加载出来</h3><p>请检查网络，再试一次。</p><a class="btn btn-primary" href="#/zongping">回到招生政策</a></div>`;
        return;
      }
      if (rootEl !== el) return;
      renderBankPage(el);
      return;
    }

    if (sub === "xsc") {
      const qs = queryStr ? `?${queryStr}` : "";
      location.replace(`#/xsc${qs}`);
      return;
    }

    if (sub === "interview") {
      lastListHash = "#/zongping/interview";
      if (params.get("tab")) I.tab = params.get("tab");
      if (params.get("school")) I.school = params.get("school");
      el.innerHTML = `${subTabsHTML("interview")}<div class="page-t"><div><h1>推荐生面试真题与备考</h1></div></div><div class="x-load"><i></i></div>`;
      try {
        await Promise.all([ensureZpIndex().catch(() => null), ensureZpInterview()]);
      } catch {
        el.innerHTML = `${subTabsHTML("interview")}<div class="empty"><h3>面试资料没有加载出来</h3><p>请检查网络，再试一次。</p><a class="btn btn-primary" href="#/zongping">回到招生政策</a></div>`;
        return;
      }
      if (rootEl !== el) return;
      renderInterviewPage(el, window.QC_ZP_INTERVIEW);
      return;
    }

    // 默认：招生政策与选校 (#/zongping)
    lastListHash = "#/zongping";
    const to = params.get("target") || "";
    S.open = to;
    if (!LIST.length) {
      el.innerHTML = `${subTabsHTML("policy")}<div class="page-t"><div><h1>综合评价招生</h1></div></div><div class="x-load"><i></i></div>`;
      try {
        const [d] = await Promise.all([
          window.QCHighSchools.ensureLoaded(),
          H && H.ensureLoaded ? H.ensureLoaded() : null,
          ensureZpIndex().catch(() => null)
        ]);
        SUM = d.zongping2026;
        const l = d.schools.filter((x) => x.zongping2026 && x.zongping2026.quota2026);
        const tie = l.find((x) => x.id === "hs-jinan-zhongxue-tieyi");
        LIST = l.filter((x) => x !== tie).map((x) => (tie && x.id === "hs-jinan-zhongxue-tangye"
          ? { ...x, name: "山东省济南中学", zongping2026: { ...x.zongping2026, quota2026: x.zongping2026.quota2026 + tie.zongping2026.quota2026 }, scores: { y2026: `${tie.scores.y2026}～${x.scores.y2026}` } }
          : x));
        const key = (x) => (x.id === "hs-jnfls" ? 581 : parseInt(String(x.scores.y2026).split("～").pop(), 10));
        LIST.sort((a, b) => key(b) - key(a));
      } catch {
        el.innerHTML = `<div class="page-t"><h1>综合评价招生</h1></div><div class="empty"><h3>资料没有加载出来</h3><p>请检查网络，再试一次。</p><a class="btn btn-primary" href="#/schools/hs">看济南的高中</a></div>`;
        return;
      }
    } else {
      await ensureZpIndex().catch(() => null);
    }
    if (rootEl !== el) return;
    if (to === "hs-jinan-zhongxue-tieyi") S.open = "hs-jinan-zhongxue-tangye";
    if (to === "hs-shengshiyan-quehua") S.open = "hs-shengshiyan";
    renderPolicyPage(el);
    const t = S.open && el.querySelector(`[data-zp="${CSS.escape(S.open)}"]`);
    if (t) setTimeout(() => t.scrollIntoView({ block: "start" }), 60);
  }

  async function renderXscStandalone(el, _subPath, queryStr) {
    rootEl = el;
    const H = window.QCSchools && window.QCSchools._h;
    if (H && H.setInactive) H.setInactive();
    bind();
    lastListHash = "#/xsc";
    const params = new URLSearchParams(queryStr || "");
    if (params.has("stage")) X.stage = params.get("stage") || "";
    if (params.has("school")) X.school = params.get("school") || "";
    if (params.has("subject")) X.subject = params.get("subject") || "";
    if (params.has("year")) X.year = params.get("year") || "";
    el.innerHTML = `<div class="page-t"><div><h1>小升初与名校选拔</h1></div></div><div class="x-load"><i></i></div>`;
    try {
      await ensureZpIndex();
    } catch {
      el.innerHTML = `<div class="empty"><h3>小升初题库没有加载出来</h3><p>请检查网络，再试一次。</p><a class="btn btn-primary" href="#/">回到首页</a></div>`;
      return;
    }
    if (rootEl !== el) return;
    renderXscPage(el);
  }

  async function openXscPaper(paperId, targetSecId, targetQNum) {
    lastListHash = "#/xsc";
    return openPaper(paperId, targetSecId, targetQNum);
  }

  window.QCZongping = {
    render,
    openPaper,
    backHash: () => lastListHash || "#/zongping/bank",
    loadPaper: loadZpPaper
  };

  window.QCXsc = {
    render: renderXscStandalone,
    openPaper: openXscPaper,
    backHash: () => "#/xsc",
    loadPaper: loadZpPaper
  };
})();
