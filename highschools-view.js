/**
 * 济南学府里和高中有关的几页：高中列表、高中学校页、分数能上哪、中考政策
 * 资料在 data/highschools.js。版面规矩写在 交接文件.md 的“学府”一节。
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const arr = (v) => (Array.isArray(v) ? v : []);

  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区"];
  const ZONES = ["市区统招", "章丘区招生", "长清区招生", "面向全市"];
  const SCORE_BANDS = [
    { key: "575+", label: "575分以上", min: 575, max: 660 },
    { key: "560-574", label: "560–574分", min: 560, max: 574 },
    { key: "535-559", label: "535–559分", min: 535, max: 559 },
    { key: "500-534", label: "500–534分", min: 500, max: 534 },
    { key: "460-499", label: "460–499分", min: 460, max: 499 },
    { key: "below460", label: "459分及以下", min: 250, max: 459 }
  ];

  // 济南中考660分制6科元数据（计分公式：语150+数150+英150+物100*0.9四舍五入+化100*0.6四舍五入+体60）
  const SUB_META = [
    { key: "cn",   name: "语文", rawMax: 150, weight: 1.0, maxWeighted: 150, capMax: 138, gainCap: 18, elasticity: 0.72, paperSub: "语文", tip: "先把古诗文默写和文言文实词的分拿稳，现代文按题型练答法，作文备好两三个写熟的题材。" },
    { key: "math", name: "数学", rawMax: 150, weight: 1.0, maxWeighted: 150, capMax: 145, gainCap: 28, elasticity: 1.18, paperSub: "数学", tip: "先保证选择、填空和前面的解答题不丢分，再练最后两道大题的第一、二问。" },
    { key: "en",   name: "英语", rawMax: 150, weight: 1.0, maxWeighted: 150, capMax: 145, gainCap: 26, elasticity: 1.15, paperSub: "英语", tip: "每天背单词，听力和阅读 A、B 篇争取全对，作文把常用句型写熟。" },
    { key: "phy",  name: "物理", rawMax: 100, weight: 0.9, maxWeighted: 90,  capMax: 96,  gainCap: 24, elasticity: 1.12, paperSub: "物理", tip: "重点练压强、浮力、电路和实验题。卷子多 10 分，总分多 9 分。" },
    { key: "chem", name: "化学", rawMax: 100, weight: 0.6, maxWeighted: 60,  capMax: 96,  gainCap: 24, elasticity: 1.25, paperSub: "化学", tip: "把化学方程式背熟、配平，再练酸碱盐推断和实验题。卷子多 10 分，总分多 6 分。" },
    { key: "pe",   name: "体育", rawMax: 60,  weight: 1.0, maxWeighted: 60,  capMax: 60,  gainCap: 15, elasticity: 1.60, paperSub: "",     tip: "体育考多少分，总分就加多少分。平时坚持练长跑和自己选的项目，比别的科目容易拿分。" }
  ];

  function calcTotalFromSubs(subs) {
    return (Number(subs.cn) || 0)
      + (Number(subs.math) || 0)
      + (Number(subs.en) || 0)
      + Math.round((Number(subs.phy) || 0) * 0.9)
      + Math.round((Number(subs.chem) || 0) * 0.6)
      + (Number(subs.pe) || 0);
  }

  function subsFromTotal(total) {
    const t = Math.max(300, Math.min(660, Math.round(Number(total) || 545)));
    const pe = t >= 520 ? 58 : (t >= 450 ? 56 : 54);
    const acad = Math.max(240, t - pe); // out of 600 weighted
    const r = Math.min(0.98, Math.max(0.42, acad / 600));
    const subs = {
      cn:   Math.min(150, Math.max(40, Math.round(150 * Math.min(0.92, r * 0.96)))),
      math: Math.min(150, Math.max(40, Math.round(150 * Math.min(0.97, r * 1.01)))),
      en:   Math.min(150, Math.max(40, Math.round(150 * Math.min(0.97, r * 1.02)))),
      phy:  Math.min(100, Math.max(30, Math.round(100 * Math.min(0.97, r * 1.00)))),
      chem: Math.min(100, Math.max(30, Math.round(100 * Math.min(0.97, r * 1.01)))),
      pe
    };
    // 微调语文/数学使6科折算总分精确等于t
    let diff = t - calcTotalFromSubs(subs);
    if (diff !== 0) {
      const nextCn = Math.min(150, Math.max(30, subs.cn + diff));
      subs.cn = nextCn;
      diff = t - calcTotalFromSubs(subs);
      if (diff !== 0) subs.math = Math.min(150, Math.max(30, subs.math + diff));
    }
    return subs;
  }

  const HS = { q: "", band: "", zone: "", district: "", nature: "", onlyPilot: false, onlyGaokao: false, more: false, sort: "score26", map3d: true, mapScope: "all", pane: "list", focusId: "" };
  const PATH = { juniorId: "", seniorId: "", score: 545, open6: false, subs: subsFromTotal(545) };

  let RAW = null, LIST = [], BY_ID = new Map();
  let GUIDE = { y2024: 450, y2025: 460, y2026: 435, full: 660 };
  let GK_LINES = { full: 750, y2026: { special: 525, specialRank: 146675, tier1: 442, tier1Rank: 355637, tier2: 150 }, y2025: { special: 521, tier1: 441, tier2: 150 }, y2024: { special: 521, tier1: 444, tier2: 150 }, note: "" };
  let bound = false, rootEl = null, curMode = "", curId = "";

  function getHelpers() { return window.QCSchools && window.QCSchools._h ? window.QCSchools._h : null; }

  function hasGaokaoHighlight(sc) {
    const g = sc && sc.gaokao;
    return Boolean(g && (arr(g.baosongRecords).length || arr(g.olympiadRecords).length));
  }

  async function ensureLoaded() {
    if (RAW) return RAW;
    const raw = await D.highschools();
    RAW = raw || { schools: [] };
    if (RAW.guidanceLines) GUIDE = Object.assign({}, GUIDE, RAW.guidanceLines);
    if (RAW.shandongGaokaoLines) GK_LINES = Object.assign({}, GK_LINES, RAW.shandongGaokaoLines);
    LIST = (RAW.schools || []).map((x) => {
      const o = Object.assign({}, x);
      const gk = o.gaokao || {};
      o._hay = [
        o.name, o.shortName, ...arr(o.aliases), o.district, (o.district || "").replace(/[区县]$/, ""),
        o.admissionZone, o.nature, o.group, o.address, ...arr(o.campuses), ...arr(o.honors), o.summary, o.features, o.code, gk.boyaOrTsinghua
      ].filter(Boolean).join(" ").toLowerCase();
      return o;
    });
    BY_ID = new Map();
    LIST.forEach((x) => BY_ID.set(x.id, x));
    return RAW;
  }

  function latestScore(sc) {
    const s = sc.scores || {};
    if (typeof s.y2026 === "number") return { y: 2026, v: s.y2026, g: GUIDE.y2026 };
    if (typeof s.y2025 === "number") return { y: 2025, v: s.y2025, g: GUIDE.y2025 };
    if (typeof s.y2024 === "number") return { y: 2024, v: s.y2024, g: GUIDE.y2024 };
    return null;
  }

  function isNormal660(sc) { return !sc.scoreType || sc.scoreType === "统招文化分"; }

  function scoreSortVal(sc) {
    if (!isNormal660(sc)) {
      const s = sc.scores || {};
      return (s.y2026 || s.y2025 || s.y2024) ? 584 : 0;
    }
    const s = sc.scores || {};
    return (typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 20 : (typeof s.y2024 === "number" ? s.y2024 - 10 : 0)));
  }

  function topTabsHTML(active) {
    const way = window.QCAdmission && window.QCAdmission.ready();
    const t = [["junior", "#/schools", "初中"], way ? ["ruxue", "#/schools/ruxue", "怎么进初中"] : null, ["senior", "#/schools/hs", "高中"],
      ["path", "#/schools/path", "分数能上哪"], ["quota", "#/schools/quota", "指标生名额"], ["policy", "#/schools/policy", "中考政策"]].filter(Boolean);
    return `<nav class="xf-nav" aria-label="济南学府的栏目">${t.map(([k, h, n]) => `<a href="${h}"${active === k ? ' class="on" aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;
  }

  // ==================== 高中学府地图（和初中用同一套画法） ====================
  const hsMapDist = () => HS.district || (HS.focusId && BY_ID.get(HS.focusId) ? BY_ID.get(HS.focusId).district : "");

  function hsMapOpts() {
    const counts = {};
    LIST.forEach((x) => { if (hsPass(x, "district")) counts[x.district] = (counts[x.district] || 0) + 1; });
    return {
      pool: LIST, counts, match: (x) => hsPass(x, "district"), district: hsMapDist(), scope: HS.mapScope, map3d: HS.map3d,
      focus: HS.focusId ? BY_ID.get(HS.focusId) : null, distAttr: "data-hs-map-dist", pinAttr: "data-hs-map-pin", unit: "所高中", label: "济南八个区的高中分布地图"
    };
  }

  const hsMini = (sc) => ({ pool: [], focus: sc, mini: true, map3d: HS.map3d, label: `${sc.name}的位置` });

  const ZONE_TXT = { "市区统招": "招市区学生", "章丘区招生": "招章丘学生", "长清区招生": "招长清学生", "面向全市": "面向全市招生" };
  const hsFactLine = (sc, withDist) => [withDist ? sc.district : "", sc.nature, sc.zoneText || ZONE_TXT[sc.admissionZone] || sc.admissionZone, (sc.boarding || "").split(/[（(，,；]/)[0]].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join(" · ");
  const zpNum = (sc) => (sc.zongping2026 && sc.zongping2026.quota2026) || 0;

  function hsMapInfoHTML() {
    const H = getHelpers(), sc = HS.focusId ? BY_ID.get(HS.focusId) : null;
    if (!sc) return `<div class="xf-mi"><p>${hsMapDist() || HS.mapScope === "urban" ? "点一个圆点，看是哪所高中。" : "点一个区，只看这个区的高中。"}</p></div>`;
    const s = sc.scores || {}, line = [2026, 2025, 2024].filter((y) => s[`y${y}`] != null).map((y) => `${y} 年 <b>${s[`y${y}`]}</b>`).join("，");
    return `<div class="xf-mi">
      <div class="xf-mi-h"><h3><a href="#/schools/hs/${esc(sc.id)}">${esc(sc.name)}</a></h3><button type="button" class="sc-spot-x" data-hs-unfocus aria-label="取消选中这所学校">${E.ICO.x}</button></div>
      <p>${hsFactLine(sc, true)}</p>
      ${line ? `<p>统招线：${line}</p>` : ""}
      <p>${esc(sc.address || sc.district)}</p>
      <p class="xf-links"><a href="#/schools/hs/${esc(sc.id)}">看这所学校 →</a><a href="${esc(H.amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德地图 ↗</a></p>
    </div>`;
  }

  function hsMapHTML() {
    const H = getHelpers();
    if (!H || !H.geo()) return "";
    const seg = (on, attr, t) => `<button type="button" class="${on ? "on" : ""}" aria-pressed="${on}" ${attr}>${t}</button>`;
    return `<aside class="sc-side" id="hsAtlas" aria-label="济南高中地图"><div class="panel sc-mp">
      <div class="sc-mp-bar">
        ${hsMapDist()
    ? `<b>${esc(hsMapDist())}</b><button type="button" class="sc-mp-back" data-hs-scope="all">看八个区</button>`
    : `<b>学校在哪里</b><div class="sc-view-seg" role="group" aria-label="地图范围">${seg(HS.mapScope === "all", 'data-hs-scope="all"', "八个区")}${seg(HS.mapScope === "urban", 'data-hs-scope="urban"', "主城六区")}</div>`}
      </div>
      <div class="sc-mp-box" id="hsMapBox"></div>
      <div id="hsMapInfo">${hsMapInfoHTML()}</div>
      <p class="xf-key"><span><i class="k-ok"></i>准确位置</span><span><i></i>大概位置</span></p>
    </div></aside>`;
  }

  function refreshHSAtlas() {
    const old = rootEl && rootEl.querySelector("#hsAtlas");
    if (!old) return;
    const t = document.createElement("div");
    t.innerHTML = hsMapHTML();
    old.querySelector(".sc-mp-bar").replaceWith(t.querySelector(".sc-mp-bar"));
    old.querySelector("#hsMapInfo").replaceWith(t.querySelector("#hsMapInfo"));
    getHelpers().paintMap(old.querySelector("#hsMapBox"), hsMapOpts());
  }

  function setHSView(v) {
    HS.pane = v;
    const sp = rootEl && rootEl.querySelector("#hsSplit");
    if (!sp) return;
    sp.dataset.view = v;
    sp.querySelectorAll("[data-hs-pane]").forEach((b) => b.classList.toggle("on", b.dataset.hsPane === v));
    if (v === "map") refreshHSAtlas();
  }

  function bandKeyOf(sc) {
    if (!isNormal660(sc)) return "special";
    const s = sc.scores || {};
    const v = typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 10 : (typeof s.y2024 === "number" ? s.y2024 - 10 : null));
    if (v == null) return "unlisted";
    const hit = SCORE_BANDS.find((b) => v >= b.min && v <= b.max);
    return hit ? hit.key : "below460";
  }

  // ==================== 高中学府列表 ====================
  function hsPass(sc, skip) {
    if (skip !== "band" && HS.band && bandKeyOf(sc) !== HS.band && !(HS.band === "575+" && bandKeyOf(sc) === "special")) return false;
    if (skip !== "zone" && HS.zone && sc.admissionZone !== HS.zone && !(sc.lines && HS.zone in sc.lines)) return false;
    if (skip !== "district" && HS.district && sc.district !== HS.district) return false;
    if (skip !== "nature" && HS.nature && sc.nature !== HS.nature) return false;
    if (skip !== "onlyPilot" && HS.onlyPilot && !zpNum(sc)) return false;
    if (skip !== "onlyGaokao" && HS.onlyGaokao && !hasGaokaoHighlight(sc)) return false;
    if (HS.q.trim()) {
      const tks = HS.q.trim().toLowerCase().split(/[\s,，、+/]+/).filter(Boolean);
      if (!tks.every((t) => sc._hay.includes(t))) return false;
    }
    return true;
  }

  function hsFiltered() {
    const rk = (x) => (bandKeyOf(x) === "special" ? 1e4 : 0) + scoreSortVal(x);
    return LIST.filter((x) => hsPass(x)).sort((a, b) => {
      if (HS.sort === "name") return a.name.localeCompare(b.name, "zh");
      if (HS.sort === "nature") return a.nature.localeCompare(b.nature, "zh") || scoreSortVal(b) - scoreSortVal(a);
      return rk(b) - rk(a) || a.name.localeCompare(b.name, "zh");
    });
  }

  // 一行一所：左边学校，右边近三年统招线
  function hsRowHTML(sc) {
    const s = sc.scores || {}, n = zpNum(sc);
    const cell = (y) => `<div class="xf-sc${y === 2026 ? " is-now" : ""}"><i>${y}</i><b>${s[`y${y}`] != null ? s[`y${y}`] : "—"}</b>${y === 2026 && sc.rank2026 ? `<small>第 ${sc.rank2026} 名</small>` : ""}</div>`;
    return `<li class="xf-row is-hs${HS.focusId === sc.id ? " is-focused" : ""}" data-sc-card="${esc(sc.id)}">
      <div class="xf-row-m">
        <h3><a href="#/schools/hs/${esc(sc.id)}">${esc(sc.name)}</a></h3>
        <p class="xf-meta">${hsFactLine(sc, !HS.district)}</p>
        ${n ? `<p class="xf-way"><b>不用中考</b>综合评价招生，2026 年招 ${n} 人</p>` : ""}
        ${sc.lineText ? `<p class="xf-way"><b>分数线</b>${esc(sc.lineText)}</p>` : ""}
        ${!isNormal660(sc) ? '<p class="xf-way"><b>满分 810</b>中考 660 分，再加 150 分外语测试</p>' : ""}
      </div>
      ${cell(2026)}${cell(2025)}${cell(2024)}
    </li>`;
  }

  function hsFiltersHTML() {
    const btn = (k, v, label) => `<button type="button" class="${HS[k] === v ? "on" : ""}" data-hf="${k}" data-hv="${esc(v)}" aria-pressed="${HS[k] === v}">${esc(label)}</button>`;
    const row = (t, h) => `<div class="xf-fr"><span>${t}</span><div>${h}</div></div>`;
    const sort = (v, t) => `<button type="button" class="${HS.sort === v ? "on" : ""}" data-hs-sortby="${v}" aria-pressed="${HS.sort === v}">${t}</button>`;
    const used = ["band", "zone", "nature"].filter((k) => HS[k]).length + (HS.onlyPilot ? 1 : 0) + (HS.onlyGaokao ? 1 : 0) + (HS.sort !== "score26" ? 1 : 0);
    return `<div class="xf-filter" id="hsFilters">
      <div class="xf-ds" role="group" aria-label="选一个区">
        ${btn("district", "", "全部")}${DISTRICTS.filter((d) => LIST.some((x) => x.district === d)).map((d) => btn("district", d, d.replace(/区$/, ""))).join("")}
        <button type="button" class="xf-more${HS.more ? " is-open" : ""}${used ? " has" : ""}" data-hs-morebtn aria-expanded="${Boolean(HS.more)}">筛选${used ? ` ${used}` : ""}</button>
      </div>
      ${HS.more ? `<div class="xf-fp">
        ${row("分数线", SCORE_BANDS.map((b) => btn("band", b.key, b.label)).join(""))}
        ${row("公办民办", btn("nature", "公办", "公办") + btn("nature", "民办", "民办"))}
        ${row("招哪里", ZONES.filter((z) => LIST.some((x) => x.admissionZone === z)).map((z) => btn("zone", z, ZONE_TXT[z] || z)).join(""))}
        ${row("特点", `<button type="button" class="${HS.onlyPilot ? "on" : ""}" data-hs-pilot aria-pressed="${HS.onlyPilot}">有综合评价招生</button><button type="button" class="${HS.onlyGaokao ? "on" : ""}" data-hs-gaokao aria-pressed="${HS.onlyGaokao}">有竞赛奖或保送生</button>`)}
        ${row("排列", sort("score26", "分数线从高到低") + sort("nature", "公办在前") + sort("name", "按校名"))}
      </div>` : ""}
    </div>`;
  }

  function hsListBodyHTML() {
    const list = hsFiltered();
    const any = HS.q.trim() || HS.band || HS.zone || HS.district || HS.nature || HS.onlyPilot || HS.onlyGaokao;
    if (!list.length) return `<div class="empty"><h3>没有符合条件的高中</h3><p>少选一个条件，或者换个更短的词再搜。</p><button type="button" class="btn btn-primary" data-hs-reset>清空条件</button></div>`;
    const ul = (l) => `<ul class="xf-list panel">${l.map(hsRowHTML).join("")}</ul>`;
    let body = ul(list);
    if (HS.sort === "score26" && !HS.q.trim()) {
      const bands = [{ key: "special", label: "另加外语测试" }, ...SCORE_BANDS, { key: "unlisted", label: "没有单独的统招线" }];
      body = bands.map((b) => { const l = list.filter((x) => bandKeyOf(x) === b.key); return l.length ? `<h2 class="xf-gh">${esc(b.label)}<small>${l.length} 所</small></h2>${ul(l)}` : ""; }).join("");
    }
    return `<div class="xf-lh">
        <span>${HS.district && !HS.q.trim() ? esc(HS.district) : "共"} <b>${list.length}</b> 所${any ? '<button type="button" class="btn-link" data-hs-reset>清空条件</button>' : ""}</span>
        <div class="sc-view-seg sc-vt" role="group" aria-label="列表或地图"><button type="button" class="${HS.pane === "list" ? "on" : ""}" data-hs-pane="list">列表</button><button type="button" class="${HS.pane === "map" ? "on" : ""}" data-hs-pane="map">地图</button></div>
      </div>${body}`;
  }

  function renderHSList(el) {
    const pub = LIST.filter((x) => x.nature === "公办").length;
    el.innerHTML = `${topTabsHTML("senior")}
      <header class="xf-h"><h1>济南的高中</h1><p>八个区 ${LIST.length} 所：公办 ${pub} 所，民办 ${LIST.length - pub} 所。右边的数字是每年统招的最低分；2026 年满分 660，普高线 ${GUIDE.y2026}。</p></header>
      <div class="sc-split" id="hsSplit" data-view="${HS.pane}">
        <div class="sc-main">
          <div class="search sc-search">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
            <input type="search" id="hsQ" value="${esc(HS.q)}" placeholder="搜高中的名字" autocomplete="off" enterkeyhint="search" aria-label="搜索济南的高中" />
            <button type="button" class="x-ic ${HS.q ? "" : "hidden"}" data-hs-clearq aria-label="清空搜索">${E.ICO.x}</button>
          </div>
          ${hsFiltersHTML()}
          <div id="hsList">${hsListBodyHTML()}</div>
        </div>
        ${hsMapHTML()}
      </div>
      <p class="xf-foot">分数线每年都会变，往年的只能做参考。“第几名”是 2026 年统招最后一名在全市的名次。</p>`;
    const H = getHelpers();
    if (H) H.mountMap(el.querySelector("#hsMapBox"), hsMapOpts);
    document.title = "济南的高中和近三年分数线 - 济南学府 - 济南本地题库";
  }

  // 高考和竞赛：只放得奖、保送和大学生源基地，不写升学率
  function hsGaokaoHTML(sc) {
    const gk = sc.gaokao || {};
    const rec = (l) => `<ul class="xf-recs">${l.map((r) => `<li><b>${esc(r.year)} 年</b><span>${esc(r.detail)}</span></li>`).join("")}</ul>`;
    const dl = (l) => `<dl class="xf-dl">${l.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
    const b = arr(gk.baosongRecords), o = arr(gk.olympiadRecords), base = arr(gk.bases);
    // 最近一年的露在外面，往年的和名单收起来
    const top = [
      b.length ? ["保送生", rec(b.slice(0, 1))] : null,
      o.length ? ["学科竞赛", rec(o.slice(0, 1))] : null,
      gk.note ? ["竞赛和保送", esc(gk.note)] : null,
      gk.boyaOrTsinghua ? ["北大清华", esc(gk.boyaOrTsinghua)] : null
    ].filter(Boolean);
    const more = [
      b.length > 1 ? ["往年保送生", rec(b.slice(1))] : null,
      o.length > 1 ? ["往年竞赛", rec(o.slice(1))] : null,
      base.length ? ["生源基地", `${base.map(esc).join("、")}<br><small>大学给这所高中挂过“优质生源基地”的牌子，不等于考这些大学能加分。</small>`] : null
    ].filter(Boolean);
    if (!top.length && !more.length) return "";
    return `<section class="xf-sec"><h2>高考和竞赛</h2><div>${top.length ? dl(top) : ""}${more.length ? (top.length ? `<details class="xf-fold"><summary>看${more.map(([k]) => k).join("、")}</summary>${dl(more)}</details>` : dl(more)) : ""}</div></section>`;
  }

  // ==================== 高中学府详情页 ====================
  // 济南外国语学校：怎么考进公办高中（济外高中、三箭分校、济外初中、集团初中的页面都用）
  function flsExamHTML(mode) {
    const own = mode === "main";
    return `<section class="xf-sec"><h2>${own ? "三种考法，别弄混" : "怎么考进济外高中"}</h2><div>
      ${mode === "junior" ? '<p class="xf-big">读了济外的初中，不等于直升济外的高中。初三还要和别的学校的学生一起考。</p>' : ""}
      <div class="xf-tb is-k"><table><thead><tr><th scope="col">考法</th><th scope="col">满分</th><th scope="col">考什么</th><th scope="col">什么时候</th><th scope="col">进哪里</th></tr></thead><tbody>
        <tr><th scope="row">综合评价招生</th><td data-t="满分">500</td><td class="is-t" data-t="考什么">笔试 440 分：语言 200，数理 240。面试 60 分，中英文都要说。</td><td data-t="什么时候">5 月中旬</td><td data-t="进哪里">公办高中，2026 年招 113 人。录上了就不用参加中考。</td></tr>
        <tr><th scope="row">统招</th><td data-t="满分">810</td><td class="is-t" data-t="考什么">中考 660 分，再加外语及学习能力测试 150 分。测试只有笔试，2 个半小时，没有面试。</td><td data-t="什么时候">6 月中考，7 月 2 日测试</td><td data-t="进哪里">公办高中，2026 年的分数线是 626。</td></tr>
        <tr><th scope="row">国际、多语课程</th><td class="is-e">—</td><td class="is-t" data-t="考什么">看中考成绩，再加 60 分英语面试。</td><td data-t="什么时候">中考以后</td><td data-t="进哪里">国际课程 180 人，多语课程 80 人，学费高。</td></tr>
      </tbody></table></div>
      <p class="xf-warn">国际、多语课程最先录取。被它录上，就不能再报别的普通高中。只想读公办高中的，不要顺手报这一项。</p>
      <h3>626 分为什么比省实验还高</h3>
      <p class="xf-p">两个分数不能直接比。济外的 626 分，满分是 810；省实验的 585 分，满分是 660。比如一个学生中考 536 分，外语及学习能力测试 95 分，加起来 631 分，就过了济外的线。</p>
      <h3>没学过小语种，能考吗</h3>
      <p class="xf-p">能。三种考法考的都是英语，不考小语种。</p>
      ${own ? "" : '<p class="xf-links"><a href="#/schools/hs/hs-jnfls">看济南外国语学校高中部 →</a><a href="#/zongping?target=hs-jnfls">看综合评价招生怎么准备 →</a></p>'}
    </div></section>`;
  }

  // 济南外国语学校：144 个外语类保送名额
  function flsSendHTML(mode) {
    return `<section class="xf-sec"><h2>不用高考的保送生</h2><div>
      <p class="xf-big">济外公办高中每年有 <b>144</b> 个外语类保送名额。录上了，不用参加高考。</p>
      ${mode === "sanjian" ? '<p class="xf-warn">这 144 个名额只给济外公办高中的学生。三箭分校是民办学校，学籍不在公办高中，不能算在里面。</p>' : ""}
      <dl class="xf-dl" style="margin-top:18px">
        <div><dt>谁能拿到</dt><dd>高一到高三上学期的成绩加起来，排在全年级前 144 名。要有济外公办高中的学籍，一直在这里读，而且没有出国留学的打算。</dd></div>
        <div><dt>拿到以后</dt><dd>高三寒假到大学参加考试，一般考语文、数学、英语或者小语种，还有面试。大学录取了，才算保送成功；没有录取，照常参加高考。</dd></div>
        <div><dt>读什么专业</dt><dd>从 2024 年起，北京外国语大学、上海外国语大学、外交学院还有少量英语专业的名额，别的大学都读小语种专业。入学以后，不能转到外语以外的专业。</dd></div>
        <div><dt>没学过小语种</dt><dd>也可以。高中学英语，照样能拿保送名额，小语种到大学再从零学起。</dd></div>
        <div><dt>适合谁</dt><dd>语文、数学、英语都好，也愿意在大学读小语种的学生。想读计算机、电子、医学的，走高考更合适。</dd></div>
      </dl></div></section>`;
  }

  function renderHSDetail(el, id) {
    const H = getHelpers(), sc = BY_ID.get(id);
    if (!sc) {
      el.innerHTML = `<nav class="xf-crumb"><a href="#/schools/hs">← 济南的高中</a></nav>
        <div class="empty"><h3>没有找到这所高中</h3><p>可以回到列表，按名字再找一次。</p><a class="btn btn-primary" href="#/schools/hs">看全部高中</a></div>`;
      return;
    }
    const s = sc.scores || {}, zp = sc.zongping2026 || null, normal = isNormal660(sc), url = H ? H.safeUrl(sc.website) : "";
    const juniors = H ? arr(sc.linkedJuniorIds).map((x) => H.juniorById(x)).filter(Boolean) : [];
    const alias = arr(sc.aliases).filter((x) => x !== sc.name).slice(0, 4);
    const ext = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`;
    const dl = (l) => `<dl class="xf-dl">${l.filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
    const years = [2026, 2025, 2024], has = years.some((y) => s[`y${y}`] != null);
    const quota = window.QCQuota ? window.QCQuota.hsSectionHTML(sc) : "";

    el.innerHTML = `<nav class="xf-crumb" aria-label="返回"><a href="#/schools/hs?d=${encodeURIComponent(sc.district)}">← ${esc(sc.district)}的高中</a></nav>
      <article class="panel xf-sheet">
        <header class="xf-hero">
          <div>
            <h1>${esc(sc.name)}</h1>
            <p class="xf-facts">${hsFactLine(sc, true)}${sc.founded ? ` · <span>${esc(sc.founded.split(/[（(]/)[0])}建校</span>` : ""}</p>
            ${sc.summary ? `<p class="xf-lead">${esc(sc.summary)}</p>` : ""}
            ${alias.length ? `<p class="xf-alias">也叫：${esc(alias.join("、"))}</p>` : ""}
          </div>
          ${H && H.geo() ? '<div class="xf-map" id="hsMiniMap"></div>' : ""}
        </header>
        <section class="xf-sec"><h2>统招分数线</h2><div>
          ${has ? `<div class="xf-3y">${years.map((y) => { const v = s[`y${y}`], g = GUIDE[`y${y}`]; return `<div><i>${y} 年</i><b>${v != null ? v : "—"}</b><span>${v == null ? "暂无相关信息" : (!normal ? "满分 810" : v === g ? `和普高线 ${g} 一样` : `比普高线 ${g} ${v > g ? "高" : "低"} ${Math.abs(v - g)} 分`)}</span></div>`; }).join("")}</div>` : `<p class="xf-p">这所学校的分数线，暂无相关信息。2026 年全市的普高线是 ${GUIDE.y2026} 分。</p>`}
          ${sc.scoreNote || sc.rank2026 ? `<p class="xf-note">${sc.rank2026 && s.y2026 ? `${s.y2026} 分，在全市排第 <b>${sc.rank2026}</b> 名。` : ""}${esc(sc.scoreNote)}</p>` : ""}
          ${normal ? `<p class="xf-links"><a href="#/schools/path?senior=${encodeURIComponent(sc.id)}">看分数够不够 →</a></p>` : ""}
        </div></section>
        <section class="xf-sec"><h2>怎么招生</h2><div>${dl([
      sc.admission ? ["招哪些学生", esc(sc.admission)] : null,
      sc.quotaNote ? ["还要知道", esc(sc.quotaNote)] : null,
      zp ? ["综合评价招生", `${zp.quota2026 ? `2026 年招 <b>${zp.quota2026}</b> 人。` : ""}${esc(zp.scope)}<br>5 月先考一次，录上了就不用参加中考。`] : null,
      sc.tuition ? ["学费", `${esc(sc.tuition)}${/普惠/.test(sc.tuition + sc.admission) ? "<br><small>普惠名额就是学费低的名额，数量有限，按分数从高到低录取。</small>" : ""}`] : null,
      sc.code ? ["招生代码", `${esc(sc.code)}<br><small>填志愿时用，这是 2026 年的。</small>`] : null
    ])}${zp ? `<details class="xf-fold"><summary>看综合评价招生的条件、笔试和面试</summary>${dl([
      ["要什么条件", esc(zp.need)], ["笔试", esc(zp.written)], ["面试", esc(zp.interview)], ["怎么录取", esc(zp.pick)]
    ])}</details><p class="xf-links"><a href="#/zongping?target=${encodeURIComponent(sc.id)}">看综合评价招生怎么准备 →</a></p>` : ""}</div></section>
        ${flsHTML(sc.id)}
        ${quota}
        ${hsGaokaoHTML(sc)}
        <section class="xf-sec"><h2>学校情况</h2><div>${dl([
      sc.features ? ["特色", esc(sc.features)] : null,
      arr(sc.honors).length ? ["荣誉", sc.honors.map(esc).join("、")] : null,
      sc.boarding ? ["住校", esc(sc.boarding)] : null,
      sc.group ? ["教育集团", esc(sc.group)] : null,
      arr(sc.campuses).length > 1 ? ["校区", sc.campuses.map(esc).join("<br>")] : null,
      ["地址", `${esc(sc.address || `济南市${sc.district}`)}${H ? `<span class="xf-links">${ext(H.amapUrl(sc), "高德地图")}${ext(H.baiduMapUrl(sc), "百度地图")}</span>` : ""}`],
      sc.wechat ? ["公众号", esc(sc.wechat)] : null,
      url ? ["网站", ext(url, url.replace(/^https?:\/\//, "").replace(/\/$/, ""))] : null
    ])}</div></section>
        ${juniors.length ? `<section class="xf-sec"><h2>有联系的初中</h2><div>${H.nameGrid(juniors)}</div></section>` : ""}
      </article>
      <p class="xf-foot">分数线、学费和招生规定每年都会变，报志愿以前请再看一次学校当年的招生简章。</p>`;
    document.title = `${sc.name} - 济南学府 - 济南本地题库`;
    if (H && H.geo()) H.mountMap(el.querySelector("#hsMiniMap"), () => hsMini(sc));
  }

  // 济南外国语学校：加试和保送单独讲
  const FLS_SHOW = { "hs-jnfls": "main", "hs-lc-jiwai-sanjian": "sanjian", "lc-jiwai": "junior", "lc-jiwai-sanjian": "junior" };
  const flsHTML = (id) => (FLS_SHOW[id] ? flsExamHTML(FLS_SHOW[id]) + flsSendHTML(FLS_SHOW[id]) : "");

  // ==================== 6 科分差补足规划 & 全站 716 套真题精准配卷引擎 ====================

  function buildSubjectGapPlan(subs, curTotal, targetScore, targetName) {
    const rawGap = targetScore - curTotal;
    const needGain = rawGap > 0 ? rawGap : Math.min(12, Math.max(0, 625 - curTotal));
    const isStretch = rawGap <= 0;

    const rows = SUB_META.map((m) => {
      const curRaw = Math.max(0, Math.min(m.rawMax, Number(subs[m.key]) || 0));
      const curW = Math.round(curRaw * m.weight);
      const rate = curRaw / m.rawMax;
      const realisticCap = Math.min(m.rawMax, Math.max(curRaw, Math.min(m.capMax, curRaw + m.gainCap)));
      const headRoom = Math.max(0, realisticCap - curRaw);
      let status = "稳健优势", cls = "is-ok";
      if (m.key === "pe" && curRaw < 58) { status = "优先拿满"; cls = "is-hot"; }
      else if (rate < 0.70) { status = "短板主攻"; cls = "is-hot"; }
      else if (rate < 0.84) { status = "提分快车道"; cls = "is-mid"; }
      return { m, curRaw, curW, rate, realisticCap, headRoom, addRaw: 0, addW: 0, status, cls };
    });

    // 1. 迭代分配补分：先拿满体育至58-60（若缺口存在且体育<58），再按 (短板程度 * 弹性 * 折算权重) 逐分分配文化5科
    let remain = needGain;
    const peRow = rows.find((r) => r.m.key === "pe");
    if (remain > 0 && peRow && peRow.curRaw < 59) {
      const addPe = Math.min(remain, 59 - peRow.curRaw);
      peRow.addRaw += addPe;
      peRow.addW = Math.round((peRow.curRaw + peRow.addRaw) * peRow.m.weight) - peRow.curW;
      remain = needGain - rows.reduce((s, r) => s + r.addW, 0);
    }

    let guard = 0;
    while (remain > 0 && guard < 260) {
      guard++;
      let best = null, bestScore = -1;
      for (const r of rows) {
        if (r.m.key === "pe" && r.curRaw + r.addRaw >= 60) continue;
        if (r.curRaw + r.addRaw >= r.realisticCap) continue;
        const nowRate = (r.curRaw + r.addRaw) / r.m.rawMax;
        const urgency = Math.max(0.08, 1.02 - nowRate);
        const sc = urgency * r.m.elasticity * r.m.weight;
        if (sc > bestScore) { bestScore = sc; best = r; }
      }
      if (!best) break;
      best.addRaw += 1;
      best.addW = Math.round((best.curRaw + best.addRaw) * best.m.weight) - best.curW;
      remain = needGain - rows.reduce((s, r) => s + r.addW, 0);
    }

    const totalPlannedGain = rows.reduce((s, r) => s + r.addW, 0);
    const topAcademic = rows
      .filter((r) => r.m.paperSub)
      .slice()
      .sort((a, b) => b.addW - a.addW || a.rate - b.rate)
      .slice(0, 3);

    return { rows, topAcademic, rawGap, needGain, totalPlannedGain, targetScore, targetName, isStretch };
  }

  // ==================== 免中考：2026 综合评价招生（原推荐生）12 校 1,392 名额全览 ====================

  // ==================== 初升高路径参考仪主输出 ====================
  function zoneForJunior(j) {
    if (!j) return "市区统招";
    if (j.district === "章丘区") return "章丘区招生";
    if (j.district === "长清区") return "长清区招生";
    return "市区统招";
  }

  // 有的高中给市区和本区的学生划两条线：按学生所在的区取
  function lineFor(x, zone) {
    if (x.lines) return zone in x.lines ? x.lines[zone] : null;
    const ok = x.admissionZone === "面向全市" || x.admissionZone === zone || (zone === "长清区招生" && x.admissionZone === "市区统招");
    return ok ? (x.scores || {}).y2026 : null;
  }

  function renderPathOutputHTML() {
    const H = getHelpers();
    const junior = PATH.juniorId && H ? H.juniorById(PATH.juniorId) : null, target = PATH.seniorId ? BY_ID.get(PATH.seniorId) : null;
    const score = Math.max(300, Math.min(660, Number(PATH.score) || 545)), zone = zoneForJunior(junior);
    const pool = LIST.filter(isNormal660).map((x) => ({ sc: x, line: lineFor(x, zone) })).filter((x) => typeof x.line === "number").sort((a, b) => b.line - a.line);
    const sure = pool.filter((x) => score - x.line >= 10), edge = pool.filter((x) => score - x.line >= -5 && score - x.line < 10), hard = pool.filter((x) => x.line - score > 5 && x.line - score <= 30).reverse();
    const g = score - GUIDE.y2026;
    const li = (x) => { const d = score - x.line; return `<li><a href="#/schools/hs/${esc(x.sc.id)}"><span>${esc(x.sc.shortName || x.sc.name)}</span><b>${x.line}</b><i class="${d > 0 ? "is-up" : d < 0 ? "is-down" : ""}">${d > 0 ? `高 ${d}` : d < 0 ? `差 ${-d}` : "一样"}</i></a></li>`; };
    const col = (t, sub, l, none) => `<section class="xf-col"><h3>${t}<small>${l.length} 所</small></h3><p>${sub}</p>${l.length ? `<ul>${l.slice(0, 8).map(li).join("")}</ul>${l.length > 8 ? `<details class="xf-fold"><summary>再看 ${l.length - 8} 所</summary><ul>${l.slice(8).map(li).join("")}</ul></details>` : ""}` : `<p class="xf-none">${none}</p>`}</section>`;

    // 想上的那一所：差几分，分到哪几科
    let want = "";
    if (target) {
      const line = target.lines ? lineFor(target, zone) : (target.scores || {}).y2026, nm = esc(target.shortName || target.name);
      if (!isNormal660(target)) want = `<p class="xf-p">${nm}在中考 660 分以外，还要加 150 分外语测试，不能直接比。<a href="#/schools/hs/${esc(target.id)}">看它怎么招生 →</a></p>`;
      else if (typeof line !== "number") want = `<p class="xf-p">${nm}${zone === "长清区招生" && target.lines ? "面向长清学生的" : "的"}分数线，暂无相关信息。2026 年普高线是 ${GUIDE.y2026} 分。<a href="#/schools/hs/${esc(target.id)}">看这所学校 →</a></p>`;
      else if (score >= line) want = `<p class="xf-big">够了：比${nm} 2026 年的统招线 ${line} 分高 <b>${score - line}</b> 分。</p>`;
      else {
        const plan = buildSubjectGapPlan(PATH.subs, score, line, "");
        const rows = plan.rows.filter((r) => r.addRaw > 0).sort((a, b) => b.addW - a.addW), left = line - score - plan.totalPlannedGain;
        want = `<p class="xf-big">离${nm} 2026 年的统招线 ${line} 分，还差 <b>${line - score}</b> 分。</p>
          <p class="xf-p">按六科现在的成绩，可以这样一科一科补：</p>
          <div class="xf-tb"><table><thead><tr><th scope="col">科目</th><th scope="col">现在</th><th scope="col">提到</th><th scope="col">总分多几分</th><th scope="col">从哪里下手</th></tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r.m.name}</th><td>${r.curRaw}</td><td><b>${r.curRaw + r.addRaw}</b></td><td>${r.addW}</td><td class="is-t">${esc(r.m.tip)}${r.m.paperSub ? `<a href="#/?s=${encodeURIComponent(r.m.paperSub)}&g=${encodeURIComponent("九年级")}">做${r.m.name}真题 →</a>` : ""}</td></tr>`).join("")}</tbody></table></div>
          ${left > 0 ? `<p class="xf-note">这样补还差 ${left} 分。可以同时看一看指标生：只和本校同学比分数，需要的分数一般会少一些。</p>` : ""}`;
      }
    }
    if (target && want && isNormal660(target) && lineFor(target, zone) == null && /章丘|长清/.test(target.admissionZone) && target.admissionZone !== zone && !target.lines) want += `<p class="xf-warn">${esc(target.shortName || target.name)}主要招${target.admissionZone.slice(0, 2)}的学生。</p>`;
    const q = junior && window.QCQuota && window.QCQuota.ready() ? window.QCQuota.sumOf(junior.id) : 0;
    return `<section class="xf-sec"><h2>${score} 分能上哪</h2><div>
        <p class="xf-big">${g >= 0 ? `过了 2026 年普高线 ${GUIDE.y2026} 分，高 <b>${g}</b> 分。` : `离 2026 年普高线 ${GUIDE.y2026} 分，还差 <b>${-g}</b> 分。`}</p>
        <p class="xf-note">下面是 2026 年${zone === "市区统招" ? "市区学生" : `${zone.slice(0, 2)}学生`}能报的高中，数字是统招最低分。分数线每年会上下变，只能做参考。${zone === "长清区招生" ? "长清一中、长清中学面向长清学生的线，暂无相关信息，所以没有列出来。" : ""}</p>
        <div class="xf-cols">
          ${col("把握比较大", "比分数线高 10 分以上", sure, "暂时没有")}
          ${col("差不多", "高 9 分以内，或者差 5 分以内", edge, "这个分数附近没有学校")}
          ${col("还差一点", "差 6～30 分", hard, "没有更高的学校了")}
        </div></div></section>
      ${want ? `<section class="xf-sec"><h2>想上${esc(target.shortName || target.name)}</h2><div>${want}</div></section>` : ""}
      <section class="xf-sec"><h2>还有两条路</h2><div><dl class="xf-dl">
        <div><dt>指标生</dt><dd>一些高中从招生名额里拿出一部分，提前分给各所初中，专门录取这所初中的学生，通过这些名额录取的就叫指标生。它在统招之前录取，只和本校同学比分数，录上了就不用再参加统招。${q ? `${esc(junior.shortName || junior.name)} 2026 年有 <b>${q}</b> 个名额。` : ""}<a href="#/schools/quota${junior ? `?s=${encodeURIComponent(junior.id)}` : ""}">${q ? "看是哪些高中给的" : "查自己的初中有几个名额"} →</a></dd></div>
        <div><dt>综合评价招生</dt><dd>12 所高中 5 月先考一次，录上了就不用参加中考，没录上照常考。<a href="#/zongping">看报名条件和考法 →</a></dd></div>
      </dl></div></section>`;
  }

  // 下拉框里的分数线，跟着学生所在的区走
  function seniorOpts() {
    const H = getHelpers(), zone = zoneForJunior(PATH.juniorId && H ? H.juniorById(PATH.juniorId) : null);
    return LIST.slice().sort((a, b) => scoreSortVal(b) - scoreSortVal(a)).map((h) => {
      const line = h.lines ? lineFor(h, zone) : (h.scores || {}).y2026;
      return `<option value="${esc(h.id)}"${h.id === PATH.seniorId ? " selected" : ""}>${esc(h.shortName || h.name)}${line ? `（${line} 分）` : ""}</option>`;
    }).join("");
  }

  function renderPathPage(el) {
    const H = getHelpers(), js = H ? H.juniorList() : [];
    const opt = (v, t, on) => `<option value="${esc(v)}"${on ? " selected" : ""}>${esc(t)}</option>`;
    el.innerHTML = `${topTabsHTML("path")}
      <header class="xf-h"><h1>中考分数，能上哪所高中</h1><p>填一个总分就能看。用最近一次模拟考试的分数，满分 660。</p></header>
      <section class="panel xf-form">
        <div class="xf-f is-score"><label for="pathScoreNum">总分</label><div><input type="number" inputmode="numeric" id="pathScoreNum" min="300" max="660" value="${esc(PATH.score)}" /><input type="range" id="pathScoreRange" min="320" max="645" step="1" value="${esc(PATH.score)}" aria-label="拖动改总分" /></div></div>
        <div class="xf-f"><label for="pathJunior">在哪所初中<small>可以不选</small></label><select id="pathJunior" class="sel hs-sel">${opt("", "不选", !PATH.juniorId)}${DISTRICTS.map((d) => `<optgroup label="${d}">${js.filter((j) => j.district === d).map((j) => opt(j.id, j.shortName || j.name, j.id === PATH.juniorId)).join("")}</optgroup>`).join("")}</select></div>
        <div class="xf-f"><label for="pathSenior">想上哪所高中<small>可以不选</small></label><select id="pathSenior" class="sel hs-sel">${opt("", "不选", !PATH.seniorId)}${seniorOpts()}</select></div>
        <details class="xf-fold xf-6"${PATH.open6 ? " open" : ""}><summary>不知道总分？填六科卷面分，自动算</summary>
          <div class="xf-6g">${SUB_META.map((m) => `<label><span>${m.name}<small>满分 ${m.rawMax}</small></span><input type="number" inputmode="numeric" min="0" max="${m.rawMax}" value="${esc(PATH.subs[m.key])}" data-path-sub="${m.key}" /></label>`).join("")}</div>
          <p class="xf-note">物理卷面分乘 0.9，化学卷面分乘 0.6，再加起来。</p></details>
      </section>
      <div class="panel xf-sheet" id="hsPathOut">${renderPathOutputHTML()}</div>`;
    document.title = "中考分数能上哪所高中 - 济南学府 - 济南本地题库";
  }

  function syncSubInputsDOM() {
    SUB_META.forEach((m) => {
      const inp = rootEl && rootEl.querySelector(`[data-path-sub="${m.key}"]`);
      if (inp && document.activeElement !== inp) inp.value = PATH.subs[m.key];
    });
  }

  // ==================== 初升高政策解读 #/schools/policy（第二部分“什么是指标生”在 quota-view.js） ====================
  function renderPolicyPage(el, queryStr) {
    const y = (k) => GK_LINES[k] || {};
    const when = (l) => `<ol class="xf-when">${l.map(([t, h, p, a]) => `<li><span>${t}</span><div><h3>${h}</h3><p>${p}</p>${a ? `<p class="xf-links"><a href="${a[0]}">${a[1]}</a></p>` : ""}</div></li>`).join("")}</ol>`;
    const dl = (l) => `<dl class="xf-dl">${l.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
    el.innerHTML = `${topTabsHTML("policy")}
      <header class="xf-h"><h1>中考政策</h1><p>济南的初中生怎么上高中，分数怎么算，志愿怎么填。按 2026 年的规定写，新一年的规定一般在 5 月公布。</p></header>
      <article class="panel xf-sheet">
        <section class="xf-sec"><h2>上高中有五次机会</h2><div>
          <p class="xf-p">按时间从早到晚排。前面录上了，后面就不再报；没录上，等下一批开始时自己再填。</p>
          ${when([
      ["5 月", "综合评价招生：不用参加中考", "省实验中学、历城二中、山师附中等 12 所高中，5 月先招一批学生，2026 年一共 1392 人。5 月 11 日—12 日网上报名，5 月 16 日—17 日到高中参加笔试和面试。录上了，不用参加 6 月的中考；没录上，照常参加中考，没有影响。", ["#/zongping", "看 12 所高中的报名条件和考法 →"]],
      ["7 月 9 日—10 日", "艺体特长生和“3+4”", "有音乐、美术、体育特长，并且通过了高中的专业测试，可以报 2 所，文化课分数线一般比统招低。“3+4”是先读 3 年中职，考核合格后再读 4 年本科，可以填 1 个。"],
      ["7 月 9 日—10 日", "指标生：高中专门留给自己初中的名额", "一些高中从招生名额里拿出一部分，提前分给各所初中，专门录取这所初中的学生，通过这些名额录取的就叫指标生。和上面一起填，最多填 3 所。只和自己初中的同学比分数，不和全市比。录上了，就不用再参加后面的统招。大部分应届初三学生都能报，不是只给成绩最好的学生。", ["#/schools/policy?to=zbs", "谁能报、怎么录取 ↓"]],
      ["7 月 19 日—20 日", "统招：和全市考生一起比分数", "没有报指标生，或者指标生没录上，都走这一条。最多填 7 个志愿，公办高中、综合高中、民办高中、职业学校可以放在一起填。"],
      ["7 月 27 日", "征集志愿：没招满的学校补招", "前面录完以后，没招满的高中和职业学校会公布还差多少人。还没有录上的学生，最多再填 5 个志愿。"]
    ])}</div></section>
        ${window.QCQuota ? window.QCQuota.explainHTML() : ""}
        <section class="xf-sec"><h2>660 分怎么算</h2><div>
          <ul class="xf-660">${[["语文", 150, ""], ["数学", 150, ""], ["英语", 150, "听力占 30 分"], ["物理", 90, "卷子 100 分，乘 0.9"], ["化学", 60, "卷子 100 分，乘 0.6"], ["体育", 60, ""]].map(([n, v, t]) => `<li><span>${n}</span><b>${v}</b>${t ? `<small>${t}</small>` : ""}</li>`).join("")}</ul>
          ${dl([
      ["不算分的科目", "生物、地理、历史、道德与法治只给等级，不算进总分。但是等级不够，分数再高也报不了：<br>报统招，这几科和综合素质评价总评都要 D 级或者更好，有的高中要求更高；<br>报指标生，都要 C 级或者更好；<br>报综合评价招生，综合素质评价总评要 A，还要看初二考的生物和地理：省实验中学、历城二中、西城实验中学要两科都是 A；大学城实验高中、济南外国语学校、济钢高中、济南一中、历城一中要一个 A、一个 B+；山师附中要有一科是 A；济南中学要两科都是 B+。"],
      ["分数一样先录谁", "按顺序比：语文加数学的总分，语文和数学里更高的那一科，英语，物理，化学，体育。谁先高出来，就先录谁。"],
      ["普高线", `全称是“普通高中志愿填报指导线”，中考总分到了这条线，才能报公办普通高中。2024 年 ${GUIDE.y2024} 分，2025 年 ${GUIDE.y2025} 分，2026 年 ${GUIDE.y2026} 分。`],
      ["济南外国语学校", '在 660 分以外，还要加考 150 分的外语测试，满分 810 分。<a href="#/schools/hs/hs-jnfls">看它怎么招生 →</a>']
    ])}</div></section>
        <section class="xf-sec"><h2>志愿怎么填</h2><div>${dl([
      ["什么是平行志愿", "电脑先按分数给学生排队，轮到谁，就按谁填的顺序一所一所往下看，遇到还有名额的就录取，后面的不再看。所以要把最想去的放在前面，再往后填比较有把握的学校，不要全都填比自己分数高很多的。"],
      ["能报别的区吗", "历下、市中、槐荫、天桥、历城、高新、南部山区的学生，可以报市区所有的公办高中。章丘、长清的公办高中主要招本区学生，章丘四中、长清一中、长清中学另外有一部分名额招市区的学生。招生范围写着“面向全市”的民办高中，都可以报。"],
      ["“普惠”是什么", "有些民办高中把名额分成两种。普惠的学费低，报的人多，分数线一般高一些；非普惠的学费高，分数线一般低一些。两种的招生代码不一样，填的时候要看清楚。"]
    ])}</div></section>
        <section class="xf-sec"><h2>什么时候做什么</h2><div>
          ${when([
      ["初二 6 月", "考生物、地理", "只给等级，不算进 660 分。想报综合评价招生，这两科很重要。"],
      ["初三 4 月", "体育考试、一模", "体育 60 分，算进中考总分。一模成绩可以看出自己在本校大概排第几。"],
      ["初三 5 月", "综合评价招生", "5 月 7 日看各高中的招生简章，11 日—12 日网上报名，16 日—17 日笔试和面试。"],
      ["初三 6 月", "中考", "6 月中旬考试。报艺体特长生的学生，6 月底参加高中的专业测试。"],
      ["7 月上旬", "出分数，填指标生", "6 月底公布每所初中分到的名额。7 月 9 日—10 日填第一批：指标生、特长生。"],
      ["7 月中下旬", "填统招、征集志愿", "7 月 19 日—20 日填统招。没招满的学校，7 月 27 日再填一次。"]
    ])}
          <p class="xf-note">日期是 2026 年的，每年会差几天，以当年公布的为准。</p></div></section>
        <section class="xf-sec"><h2>三年后的高考线</h2><div>
          <p class="xf-p">山东高考满分 750。2020 年起不再分一本、二本：特招线大致是以前的一本线，一段线就是能上本科的线。</p>
          <div class="xf-tb is-n"><table><thead><tr><th scope="col">年份</th><th scope="col">特招线</th><th scope="col">一段线</th></tr></thead><tbody>${["y2026", "y2025", "y2024"].map((k) => `<tr><th scope="row">${k.slice(1)} 年</th><td>${y(k).special}</td><td>${y(k).tier1}</td></tr>`).join("")}</tbody></table></div></div></section>
      </article>`;
    document.title = "中考政策 - 济南学府 - 济南本地题库";
    if (/(^|&)to=zbs(&|$)/.test(queryStr || "")) setTimeout(() => { const t = document.getElementById("polQuota"); if (t) t.scrollIntoView({ block: "start" }); }, 60);
  }

  // ==================== 供初中详情页调用的双向衔接卡 ====================
  function juniorBridgeCardHTML(junior) {
    const linked = LIST.filter((h) => arr(h.linkedJuniorIds).includes(junior.id)), zone = zoneForJunior(junior);
    return `<h3>分数线</h3><p class="xf-p">2026 年普高线是 <b>${GUIDE.y2026}</b> 分（满分 660 分），到了才能报公办高中。${zone === "市区统招" ? "" : `${esc(junior.district)}的公办高中主要招本区学生。`}<a href="#/schools/path?junior=${encodeURIComponent(junior.id)}">看多少分能上哪些高中 →</a></p>
      ${linked.length ? `<h3>有联系的高中</h3><ul class="xf-names">${linked.map((h) => `<li><a href="#/schools/hs/${esc(h.id)}">${esc(h.shortName || h.name)}</a>${h.scores && h.scores.y2026 ? `<small>${h.scores.y2026} 分</small>` : ""}</li>`).join("")}</ul>` : ""}`;
  }

  function refreshHSList(keepFilters, keepAtlas) {
    if (!rootEl || curMode !== "list") return;
    if (!keepAtlas) refreshHSAtlas();
    if (!keepFilters) { const f = rootEl.querySelector("#hsFilters"); if (f) f.outerHTML = hsFiltersHTML(); }
    const l = rootEl.querySelector("#hsList");
    if (l) l.innerHTML = hsListBodyHTML();
  }

  function bindEvents() {
    if (bound) return;
    bound = true;
    let qt = 0;
    document.addEventListener("input", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "hsQ") {
        HS.q = e.target.value;
        const clr = rootEl.querySelector("[data-hs-clearq]");
        if (clr) clr.classList.toggle("hidden", !HS.q);
        clearTimeout(qt);
        qt = setTimeout(() => refreshHSList(false, true), 120);
      } else if (e.target.dataset && "pathSub" in e.target.dataset) {
        const k = e.target.dataset.pathSub;
        const meta = SUB_META.find((x) => x.key === k);
        if (!meta) return;
        const v = Math.max(0, Math.min(meta.rawMax, Number(e.target.value) || 0));
        PATH.subs[k] = v;
        PATH.score = Math.max(300, Math.min(660, calcTotalFromSubs(PATH.subs)));
        const r = rootEl.querySelector("#pathScoreRange"), n = rootEl.querySelector("#pathScoreNum");
        if (r) r.value = PATH.score;
        if (n) n.value = PATH.score;
        syncSubInputsDOM();
        rootEl.querySelector("#hsPathOut").innerHTML = renderPathOutputHTML();
      } else if (e.target.id === "pathScoreRange" || e.target.id === "pathScoreNum") {
        PATH.score = Math.max(300, Math.min(660, Number(e.target.value) || 545));
        PATH.subs = subsFromTotal(PATH.score);
        const r = rootEl.querySelector("#pathScoreRange"), n = rootEl.querySelector("#pathScoreNum");
        if (r && e.target !== r) r.value = PATH.score;
        if (n && e.target !== n) n.value = PATH.score;
        syncSubInputsDOM();
        rootEl.querySelector("#hsPathOut").innerHTML = renderPathOutputHTML();
      }
    });

    document.addEventListener("change", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "pathJunior") {
        PATH.juniorId = e.target.value;
        const sel = rootEl.querySelector("#pathSenior");
        if (sel) sel.innerHTML = `<option value="">不选</option>${seniorOpts()}`;
        const out = rootEl.querySelector("#hsPathOut");
        if (out) out.innerHTML = renderPathOutputHTML();
      } else if (e.target.id === "pathSenior") {
        PATH.seniorId = e.target.value;
        const out = rootEl.querySelector("#hsPathOut");
        if (out) out.innerHTML = renderPathOutputHTML();
      }
    });

    document.addEventListener("click", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      const pinEl = e.target.closest("[data-hs-map-pin]");
      if (pinEl && curMode === "list") { e.preventDefault(); HS.focusId = HS.focusId === pinEl.dataset.hsMapPin ? "" : pinEl.dataset.hsMapPin; refreshHSList(true, false); return; }
      const distEl = e.target.closest("[data-hs-map-dist]");
      if (distEl && curMode === "list") {
        const dn = distEl.dataset.hsMapDist;
        if (dn === hsMapDist()) return;
        HS.district = dn;
        HS.focusId = "";
        refreshHSList(false, false); return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("hsMorebtn" in d) { HS.more = !HS.more; refreshHSList(false, true); return; }
      if ("hsSortby" in d) { HS.sort = d.hsSortby; refreshHSList(false, true); return; }
      if ("hsScope" in d) { HS.district = ""; HS.focusId = ""; HS.mapScope = d.hsScope; refreshHSList(false, false); return; }
      if ("hsUnfocus" in d) { HS.focusId = ""; refreshHSList(true, false); return; }
      if ("hsPane" in d) { setHSView(d.hsPane); return; }
      if ("hf" in d) {
        HS[d.hf] = HS[d.hf] === d.hv ? "" : d.hv;
        if (d.hf === "district") HS.focusId = "";
        refreshHSList(false, false); return;
      }
      if ("hsPilot" in d) { HS.onlyPilot = !HS.onlyPilot; refreshHSList(false, false); return; }
      if ("hsGaokao" in d) { HS.onlyGaokao = !HS.onlyGaokao; refreshHSList(false, false); return; }
      if ("hsReset" in d) {
        Object.assign(HS, { q: "", band: "", zone: "", district: "", nature: "", onlyPilot: false, onlyGaokao: false, focusId: "", mapScope: "all" });
        const inp = rootEl.querySelector("#hsQ"); if (inp) inp.value = "";
        const clr = rootEl.querySelector("[data-hs-clearq]"); if (clr) clr.classList.add("hidden");
        refreshHSList(false, false); return;
      }
      if ("hsClearq" in d) {
        HS.q = "";
        const inp = rootEl.querySelector("#hsQ"); if (inp) { inp.value = ""; inp.focus(); }
        b.classList.add("hidden"); refreshHSList(false, false); return;
      }
    });
  }

  async function render(el, mode, id, queryStr) {
    rootEl = el; curMode = mode; curId = id || "";
    bindEvents();
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (mode === "path") {
        if (p.has("junior")) PATH.juniorId = p.get("junior") || "";
        if (p.has("senior")) PATH.seniorId = p.get("senior") || "";
        if (p.has("score")) {
          const sVal = Number(p.get("score"));
          if (sVal >= 300 && sVal <= 660) { PATH.score = sVal; PATH.subs = subsFromTotal(sVal); }
        }
      } else if (mode === "list") {
        if (p.has("d")) HS.district = p.get("d") || "";
        if (p.has("z")) HS.zone = p.get("z") || "";
      }
    }
    if (!RAW) {
      el.innerHTML = `<div class="page-t"><div><h1>${{ path: "中考分数，能上哪所高中", policy: "中考政策" }[mode] || "济南的高中"}</h1><p>正在打开…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureLoaded(); } catch {
        el.innerHTML = `<div class="page-t"><h1>济南的高中</h1></div><div class="empty"><h3>高中的资料没有打开</h3><p>请检查网络，再刷新一次。</p><a class="btn btn-primary" href="#/schools">看初中</a></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (mode === "detail") renderHSDetail(el, id);
    else if (mode === "path") renderPathPage(el);
    else if (mode === "policy") renderPolicyPage(el, queryStr);
    else renderHSList(el);
  }

  window.QCHighSchools = { render, ensureLoaded, topTabsHTML, juniorBridgeCardHTML, flsHTML, count: () => LIST.length };
})();
