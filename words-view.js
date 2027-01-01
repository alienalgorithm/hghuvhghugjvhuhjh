/**
 * 单词本（#/vocab）：今日背词、年级词表、中考冲刺、我的生词、背词练习。
 *
 * 数据：data/words/index.js（全部词的索引）、data/words/71.js…9b.js（例句和真题小题）、data/words/o71.js…（在哪些试卷里出现过）。
 *       由 tools/words/ 里的脚本生成，例句全部是本站试卷里的原句，不要手写例句。
 * 记录：localStorage 的 quancheng_words_v1。同一个词不管在哪张表里，只有一份记录，所以不会重复背。
 *       w[词] = [第几步, 下次哪天复习, 错几次, 对几次, 哪天开始学, 最近哪天练]；第 0 步没学会，1～5 在学，6 会了。
 */
(function () {
  "use strict";
  const V = "1", KEY = "quancheng_words_v1", TK = ["71", "72", "81", "82", "91", "9b"];
  const TN = ["七年级上册", "七年级下册", "八年级上册", "八年级下册", "九年级上册", "九年级下册"], TS = ["七上", "七下", "八上", "八下", "九上", "九下"];
  const DN = ["基础", "中等", "较难"], FN = ["高频", "中频", "低频", "少见"], FT = ["20 套以上", "8～19 套", "3～7 套", "1～2 套"];
  const GAP = [0, 1, 2, 4, 8, 15], MAX = 6, GROUP = 5;            // 学会后第 1、3、7、15、30 天各复习一次
  const $ = (s, r) => (r || document).querySelector(s), esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const typo = (s) => String(s || "").replace(/'/g, "’");
  const norm = (w) => String(w || "").toLowerCase().replace(/[’‘ʼ]/g, "'").replace(/\s+/g, " ").trim();
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const E = () => window.QuanchengExamEngine, A = () => window.QCAudio, toast = (m) => window.QCUI.toast(m);
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
  const dateOf = (n) => { const d = new Date(n * 864e5); const y = d.getUTCFullYear(); return `${y === new Date().getFullYear() ? "" : y + " 年 "}${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`; };
  const WD = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const svg = (d, n) => `<svg viewBox="0 0 24 24" width="${n || 18}" height="${n || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { say: '<path d="M5 9.5v5h3.2L13 18.5v-13L8.200 9.500zM16.500 9a4.200 4.200 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', go: '<path d="M7 17L17 7M9 7h8v8"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', down: '<path d="M6 9l6 6 6-6"/>' };

  // ==================== 数据 ====================
  let D = null, byW = new Map();
  const jobs = {};
  function script(src) {
    return jobs[src] || (jobs[src] = new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = src + "?v=" + V; s.onload = () => ok(); s.onerror = () => { delete jobs[src]; s.remove(); no(new Error(src)); }; document.head.appendChild(s);
    }));
  }
  async function need(...terms) {
    await script("data/words/index.js");
    if (!D) {
      const q = window.QC_WORDS; D = q;
      q.w = q.w.map((a, i) => { const o = { w: a[0], t: a[1], z: a[2], zk: a[3], d: a[4], n: a[5], s: a[6].map((x) => { const k = x.indexOf("|"); return { pos: x.slice(0, k), zh: x.slice(k + 1) }; }), how: a[7], irr: a[8], alt: a[9], fam: a[10], i, f: a[2] >= 20 ? 0 : a[2] >= 8 ? 1 : a[2] >= 3 ? 2 : a[2] ? 3 : 4 }; byW.set(o.w, o); return o; });
      for (const o of q.w) if (o.alt && /^[a-z-]+$/.test(o.alt)) byW.has(o.alt) || byW.set(o.alt, o);
      q.T = TK.map((_, t) => q.w.filter((o) => o.t === t));
      q.Z = q.w.filter((o) => o.z).sort((a, b) => a.f - b.f || a.d - b.d || b.z - a.z || a.i - b.i);
    }
    await Promise.all([...new Set(terms)].map((t) => script(`data/words/${TK[t] || t}.js`)));
  }
  const det = (o) => o.own || (((window.QC_WD || {})[TK[o.t]] || {})[o.w]) || { e: [] };
  const paperOf = (i) => D.papers[i];

  // ==================== 记录 ====================
  let st = load();
  function load() {
    let s = null; try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { s = null; }
    s = s && typeof s === "object" ? s : {};
    if (!s.w || typeof s.w !== "object") s.w = {};
    if (!s.log || typeof s.log !== "object") s.log = {};
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { toast("浏览器的存储空间满了，这次没有存上"); } window.dispatchEvent(new Event("qc-vocab")); }
  window.addEventListener("storage", (e) => { if (e.key === KEY) { st = load(); if (!S && visible()) paint(); } });
  const mine = () => (window.QuanchengVocab ? window.QuanchengVocab.data().entries : []);
  function migrate() {          // 旧单词本里学过的进度，接到新的记录上（只做一次）
    if (st.m) return;
    for (const e of mine()) { const k = norm(e.w); if (!k || st.w[k] || !(e.stage > 0)) continue; st.w[k] = [Math.min(MAX, e.stage), e.stage >= 6 ? 0 : Math.floor(((e.nextReviewAt || Date.now()) - new Date().getTimezoneOffset() * 6e4) / 864e5), e.wrong || 0, e.right || 0, today(), today()]; }
    st.m = 1; save();
  }
  const rec = (w) => st.w[norm(w)] || null;
  const lev = (w) => { const r = rec(w); return r ? r[0] : 0; };
  const state = (w) => { const l = lev(w); return l >= MAX ? 2 : l > 0 ? 1 : 0; };
  const isDue = (w) => { const r = rec(w); return Boolean(r && r[0] > 0 && r[0] < MAX && r[1] <= today()); };
  const logOf = (d) => st.log[d] || [0, 0];
  function touch(w) { const k = norm(w); return st.w[k] || (st.w[k] = [0, 0, 0, 0, today(), today()]); }
  function bump(i) { const d = today(), l = st.log[d] || (st.log[d] = [0, 0]); l[i]++; const ks = Object.keys(st.log); if (ks.length > 400) ks.sort((a, b) => a - b).slice(0, ks.length - 400).forEach((k) => delete st.log[k]); }
  function learned(w, level) { const r = touch(w), d = today(); if (r[0] === 0) bump(0); r[0] = level || 1; r[1] = d + (GAP[r[0]] || 15); r[5] = d; r[3]++; save(); }
  function reviewed(w, ok) {
    const r = touch(w), d = today(); r[5] = d;
    if (ok) { r[3]++; r[0] = Math.min(MAX, r[0] + 1); r[1] = r[0] >= MAX ? 0 : d + GAP[r[0]]; }
    else { r[0] = Math.max(1, r[0] - 2); r[1] = d + 1; }
    bump(1); save();
  }
  const missed = (w) => { const r = touch(w); r[2]++; r[5] = today(); save(); };

  // 生词本里的词：在词表里就用词表的那一条，不在就用收藏时的原句
  function itemOf(e) {
    const o = byW.get(norm(e.w)); if (o) return o;
    const ex = (e.examples || []).filter((x) => x.en && x.paperId && (window.JINAN_PAPERS || []).some((p) => p.id === x.paperId));
    return { w: e.w, s: [{ pos: e.pos || "", zh: e.zh || "" }], t: -1, z: 0, n: 0, d: 1, f: 4, fam: [], own: { e: ex.slice(0, 2).map((x) => [0, (window.QuanchengVocab.matched(x.en, e.w)[0] || ""), x.en, x.zh || "", x.wzh && (x.zh || "").includes(x.wzh) ? x.wzh : "", { id: x.paperId, t: x.paperTitle || "", s: x.secId || "", st: x.secTitle || "" }, 0]) } };
  }

  // ==================== 计划 ====================
  const planTerms = () => (st.plan && st.plan.src !== "zk" ? TK.map((_, i) => i).slice(TK.indexOf(st.plan.src)) : []);
  function planList() {
    if (!st.plan) return [];
    return st.plan.src === "zk" ? D.Z : planTerms().flatMap((t) => D.T[t]);
  }
  const curList = () => (st.plan.src === "zk" ? D.Z : D.T[(planTerms().find((t) => D.T[t].some((o) => !state(o.w)))) ?? TK.indexOf(st.plan.src)]);
  const dueWords = (day) => { const d = day ?? today(); return Object.keys(st.w).filter((k) => st.w[k][0] > 0 && st.w[k][0] < MAX && st.w[k][1] <= d); };
  function newQuota() {         // 今天还要学几个新词；该复习的太多时自动少学
    if (!st.plan) return 0;
    const per = st.plan.per, over = dueWords().length + logOf(today())[1] - per * 6;
    return Math.max(0, Math.max(Math.min(per, 5), per - Math.max(0, Math.ceil(over / 5))) - logOf(today())[0]);
  }
  function newWords(n) {
    const seen = new Set(), out = [], put = (o) => { const k = norm(o.w); if (out.length < n && !seen.has(k) && !state(o.w)) { seen.add(k); out.push(o); } };
    mine().slice().reverse().forEach((e) => put(itemOf(e)));
    planList().forEach(put);
    return out;
  }
  const findItem = (k) => { const o = byW.get(k); if (o) return o; const e = mine().find((x) => norm(x.w) === k); return e ? itemOf(e) : null; };
  const mins = (n, r) => Math.max(1, Math.round((n * 42 + r * 8) / 60));
  const todo = () => { const d = dueWords().length; return st.plan ? d + newQuota() : d; };

  // ==================== 页面 ====================
  let root = null, R = { tab: "", sub: "" }, ui = { q: "", s: "", d: "", hide: "", open: new Set(), cell: "", book: "all", more: 1, set: null };
  const visible = () => root && !root.classList.contains("hidden") && /^#\/vocab/.test(location.hash);
  function render(el, parts) {
    root = el || root || document.getElementById("vocabView");
    const a = (parts && parts[0]) || "", tab = TK.includes(a) ? "list" : a === "list" ? "list" : a === "zk" || a === "mine" ? a : "";
    const sub = TK.includes(a) ? a : "";
    if (tab !== R.tab || sub !== R.sub) { ui.q = ""; ui.s = ""; ui.d = ""; ui.cell = ""; ui.more = 1; ui.open.clear(); ui.set = null; }
    R = { tab, sub };
    if (!D) root.innerHTML = `<div class="x-load"><i></i><p>正在打开单词本</p></div>`;
    need().then(() => { migrate(); paint(); }).catch(() => { root.innerHTML = `<div class="x-load"><p>单词表没有加载出来，请检查网络。</p><button type="button" class="btn btn-primary" data-wd-retry>重新加载</button></div>`; });
  }
  const cnt = (l) => { let a = 0, b = 0; for (const o of l) { const s = state(o.w); if (s === 2) b++; else if (s === 1) a++; } return [a, b, l.length - a - b]; };
  const bar = (l) => { const [a, b] = cnt(l), n = l.length || 1; return `<span class="wd-bar" role="img" aria-label="会了 ${b} 个，在学 ${a} 个，共 ${l.length} 个"><i class="k2" style="width:${(b / n) * 100}%"></i><i class="k1" style="width:${(a / n) * 100}%"></i></span>`; };
  function paint() {
    if (!visible() || !D) return;
    const nav = [["", "今日背词"], ["list", "年级词表"], ["zk", "中考冲刺"], ["mine", "我的生词"]];
    root.innerHTML = `<nav class="xf-nav wd-nav" aria-label="单词本">${nav.map(([k, t]) => `<a href="#/vocab${k ? "/" + k : ""}"${R.tab === k ? ' class="on" aria-current="page"' : ""}>${t}${k === "mine" && mine().length ? `<small>${mine().length}</small>` : ""}</a>`).join("")}</nav><div id="wdBody">${({ "": todayHTML, list: R.sub ? termHTML : termsHTML, zk: zkHTML, mine: mineHTML })[R.tab]()}</div>`;
  }
  const keep = (fn) => { const y = window.scrollY; fn(); window.scrollTo({ top: y, behavior: "instant" }); };

  // ---------- 今日背词 ----------
  function guessTerm() {
    let g = ""; try { g = (JSON.parse(localStorage.getItem("quancheng_user_pref_v1") || "{}").grade) || ""; } catch (e) { /* 没选年级 */ }
    const m = new Date().getMonth() + 1, down = m >= 2 && m <= 7, i = { "七年级": 0, "八年级": 2, "九年级": 4 }[g];
    return i === undefined ? "71" : TK[i + (down ? 1 : 0)];
  }
  function setupHTML() {
    const s = ui.set || (ui.set = st.plan ? { src: st.plan.src, per: st.plan.per } : { src: guessTerm(), per: 15 });
    const l = s.src === "zk" ? D.Z : D.T[TK.indexOf(s.src)], left = l.filter((o) => !state(o.w)).length, days = Math.ceil(left / s.per);
    const name = s.src === "zk" ? "中考冲刺" : TN[TK.indexOf(s.src)];
    return `<div class="xf-h"><h1>${st.plan ? "调整计划" : "定一个背词计划"}</h1><p>${D.n} 个词，全部从济南的初中英语试卷里整理出来，每个词只出现一次，配的都是试卷里的原句。选好从哪儿开始、每天背几个，剩下的每天照着背就行。</p></div>
    <div class="panel xf-sheet">
      <section class="xf-sec"><h2>从哪儿开始</h2><div>
        <div class="wd-pick" role="radiogroup" aria-label="从哪儿开始">${TK.map((k, i) => `<button type="button" role="radio" aria-checked="${s.src === k}" class="${s.src === k ? "on" : ""}" data-wd-src="${k}"><b>${TN[i]}</b><span>${D.T[i].length} 个词</span></button>`).join("")}<button type="button" role="radio" aria-checked="${s.src === "zk"}" class="${s.src === "zk" ? "on" : ""}" data-wd-src="zk"><b>中考冲刺</b><span>${D.Z.length} 个词</span></button></div>
        <p class="xf-note">${s.src === "zk" ? `先背中考和模拟卷里最常见的，再背少见的；一样常见的，先背容易的。前面年级已经背会的词不会再出现。` : `按学校的顺序往后背：这一册背完，自动接着背下一册，一直到九年级下册。同一册里，中考常考的排在前面。`}</p>
      </div></section>
      <section class="xf-sec"><h2>每天背几个新词</h2><div>
        <div class="xf-ds is-pick" role="group" aria-label="每天背几个新词">${[5, 10, 15, 20, 30].map((n) => `<button type="button" class="${s.per === n ? "on" : ""}" data-wd-per="${n}">${n} 个</button>`).join("")}${[5, 10, 15, 20, 30].includes(s.per) ? "" : `<button type="button" class="on" data-wd-per="${s.per}">${s.per} 个</button>`}</div>
        <p class="xf-big wd-sum">${left ? `${name}还有 <b>${left}</b> 个没背，每天 ${s.per} 个，<b>${days}</b> 天背完，到 ${dateOf(today() + days - 1)}。` : `${name}已经全部背过了。`}</p>
        <p class="xf-note">加上复习，每天大约 ${mins(s.per, s.per * 5)} 分钟。</p>
        <p class="xf-note wd-by"><label>想赶在某一天之前背完：<input type="date" data-wd-by min="${new Date((today() + 1) * 864e5).toISOString().slice(0, 10)}" /></label></p>
      </div></section>
      <section class="xf-sec"><h2>每天怎么背</h2><div>
        <ol class="xf-steps is-4">
          <li><b>先认识</b>一次 5 个。听读音，看意思，再看这个词在试卷里是怎么用的。</li>
          <li><b>马上练</b>选意思，把词填回原句。这个词考过完形或填空的，直接做那道真题。</li>
          <li><b>错了再来</b>做错的词，隔几道题会再出现一次，直到做对。</li>
          <li><b>到日子复习</b>学会以后，第 1、3、7、15、30 天各见一次，一次比一次难一点。五次都过了，就算会了。</li>
        </ol>
      </div></section>
      <div class="wd-act"><button type="button" class="btn btn-primary btn-lg" data-wd-save${left ? "" : " disabled"}>${st.plan ? "就按这个背" : "开始背"}</button>${st.plan ? `<button type="button" class="btn" data-wd-cancel>不改了</button>` : ""}</div>
    </div>`;
  }
  function todayHTML() {
    if (!st.plan || ui.set) return setupHTML();
    const due = dueWords().length, nq = newWords(newQuota()).length, [dn, dr] = logOf(today()), l = curList(), [a, b, c] = cnt(l), name = st.plan.src === "zk" ? "中考冲刺" : TN[l[0].t];
    const all = due + nq, left = planList().filter((o) => !state(o.w)).length, tleft = c, days = Math.ceil(tleft / st.plan.per);
    const wrong = Object.keys(st.w).filter((k) => st.w[k][2] >= 2 && st.w[k][0] < MAX).sort((x, y) => st.w[y][2] - st.w[x][2]).slice(0, 30);
    const head = all
      ? `<h1>${dn || dr ? "今天还剩" : "今天要背"}</h1><p class="wd-nums"><span><b>${nq}</b>个新词</span><span><b>${due}</b>个复习</span><span><b>${mins(nq, due)}</b>分钟左右</span></p>${dn || dr ? `<p class="wd-did">今天已经学了 ${dn} 个新词，复习了 ${dr} 个。</p>` : ""}<div class="wd-act"><button type="button" class="btn btn-primary btn-lg" data-wd-go>${dn || dr ? "接着背" : "开始背"}</button>${due && nq ? `<button type="button" class="btn" data-wd-rev>只复习</button>` : ""}</div>`
      : left
        ? `<h1>今天的背完了</h1><p class="wd-did">${dn || dr ? `学了 ${dn} 个新词，复习了 ${dr} 个。` : ""}明天要复习 ${dueWords(today() + 1).length} 个。</p><div class="wd-act"><button type="button" class="btn" data-wd-extra>再背 5 个新词</button></div>`
        : `<h1>这份计划里的词都背过了</h1><p class="wd-did">剩下的只有到日子的复习。可以换一张词表接着背。</p><div class="wd-act"><button type="button" class="btn btn-primary" data-wd-edit>换一张词表</button></div>`;
    return `<div class="panel xf-sheet">
      <div class="wd-hero"><div>${head}</div>
        <div class="wd-now"><p class="wd-now-t">${esc(name)}<button type="button" class="btn-link" data-wd-edit>调整计划</button></p>${bar(l)}<p class="wd-leg"><span class="k2">会了 ${b}</span><span class="k1">在学 ${a}</span><span>没学 ${c}</span></p><p class="xf-note">${tleft ? `每天 ${st.plan.per} 个，${days > 1 ? `还要 ${days} 天，${dateOf(today() + days - 1)}背完` : "今天就能背完"}${st.plan.src === "zk" || l[0].t === 5 ? "。" : `，然后接着背${TN[l[0].t + 1]}。`}` : ""}</p></div>
      </div>
      <section class="xf-sec"><h2>接下来一周</h2><div>${weekHTML()}<p class="xf-note">哪天没背也没关系，第二天接着来。该复习的攒多了，新词会自动少几个。</p></div></section>
      ${wrong.length ? `<section class="xf-sec"><h2>容易错的词</h2><div><p class="wd-chips">${wrong.map((k) => `<button type="button" data-wd-see="${esc(k)}">${esc((findItem(k) || { w: k }).w)}<i>错 ${st.w[k][2]} 次</i></button>`).join("")}</p><div class="wd-act is-s"><button type="button" class="btn" data-wd-wrong>只练这 ${wrong.length} 个</button></div></div></section>` : ""}
      <section class="xf-sec"><h2>六册词表</h2><div>${D.T.map((x, i) => { const [p, q] = cnt(x); return `<a class="wd-book" href="#/vocab/${TK[i]}"><b>${TN[i]}</b>${bar(x)}<span>${q || p ? `会了 ${q}，在学 ${p}，` : ""}共 ${x.length} 个</span></a>`; }).join("")}</div></section>
    </div>`;
  }
  function weekHTML() {
    const d0 = today(), per = st.plan.per, left = planList().filter((o) => !state(o.w)).length, rows = [], add = {};
    let used = 0;
    for (let i = 0; i < 7; i++) {
      const d = d0 + i, n = Math.min(i ? per : newQuota(), Math.max(0, left - used)); used += n;
      if (i || n) [1, 3, 7].forEach((g) => { add[d + g] = (add[d + g] || 0) + n; });
      const r = (i ? Object.values(st.w).filter((x) => x[0] > 0 && x[0] < MAX && x[1] === d).length : dueWords().length) + (add[d] || 0);
      rows.push(`<li><span>${i === 0 ? "今天" : i === 1 ? "明天" : WD[(d + 4) % 7]}</span><b>${n}</b><b>${r}</b><i>${n || r ? mins(n, r) + " 分钟" : "休息"}</i></li>`);
    }
    return `<ol class="wd-week"><li class="h"><span></span><b>新词</b><b>复习</b><i>大约</i></li>${rows.join("")}</ol>`;
  }

  // ---------- 年级词表 ----------
  function termsHTML() {
    return `<div class="xf-h"><h1>年级词表</h1><p>${D.n} 个词按年级学期分成六册，来自 ${D.papers.length} 套济南初中英语试卷。一个词在哪个学期的试卷里先常见起来，就放在哪一册，后面不再重复。</p></div>
      <div class="panel xf-list">${D.T.map((l, i) => { const [a, b] = cnt(l); return `<div class="xf-row"><div class="xf-row-m"><h3><a href="#/vocab/${TK[i]}">${TN[i]}</a><small>${l.length} 个词</small></h3><p class="xf-sum wd-pre">${l.slice(0, 9).map((o) => esc(o.w)).join(", ")} …</p></div><div class="wd-row-p">${b || a ? bar(l) : ""}<span>${b || a ? `会了 ${b}，在学 ${a}` : "还没开始"}</span></div></div>`; }).join("")}</div>`;
  }
  const filt = (l) => { const q = norm(ui.q); return l.filter((o) => (!ui.s || String(state(o.w)) === ui.s) && (!ui.d || String(o.d) === ui.d) && (!q || o.w.toLowerCase().includes(q) || (o.alt || "").includes(q) || o.s.some((x) => x.zh.includes(ui.q.trim())))); };
  function toolHTML(l, ph) {
    const [a, b, c] = cnt(l), B = (k, v, t) => `<button type="button" class="${ui[k] === v ? "on" : ""}" data-wd-f="${k}" data-v="${v}">${t}</button>`;
    return `<div class="wd-tools"><div class="wd-q"><input type="search" data-wd-q placeholder="${ph || "找单词或中文意思"}" value="${esc(ui.q)}" aria-label="找单词" /></div>
      <div class="xf-ds">${B("s", "", "全部")}${B("s", "0", `没学 ${c}`)}${B("s", "1", `在学 ${a}`)}${B("s", "2", `会了 ${b}`)}</div>
      ${ui.nod ? "" : `<div class="xf-ds">${B("d", "", "难易都看")}${DN.map((t, i) => B("d", String(i), t)).join("")}</div>`}
      <div class="xf-ds wd-hide">${B("hide", ui.hide === "zh" ? "" : "zh", "遮住中文").replace('class=""', ui.hide === "zh" ? 'class="on"' : 'class=""')}${B("hide", ui.hide === "en" ? "" : "en", "遮住英文").replace('class=""', ui.hide === "en" ? 'class="on"' : 'class=""')}</div></div>`;
  }
  const freqText = (o) => (o.z ? `中考卷和模拟卷 ${D.ex} 套里有 ${o.z} 套出现过` : "中考卷和模拟卷里还没出现过");
  function rowHTML(o, extra) {
    const k = norm(o.w), s = state(o.w), open = ui.open.has(k);
    return `<li class="wd-w${open ? " is-open" : ""}" data-w="${esc(k)}"><div class="wd-l" data-wd-row="${esc(k)}">
      <div class="wd-en"><button type="button" class="wd-name" aria-expanded="${open}">${esc(o.w)}</button>${A().wordBtnHTML(o.w, o.s[0].pos, "wd-say")}</div>
      <div class="wd-zh">${o.s.map((x) => `<span><em>${esc(x.pos)}</em>${esc(x.zh)}</span>`).join("")}</div>
      <div class="wd-tag">${extra || (o.t < 0 ? "" : `<span title="${freqText(o)}">${o.z ? `中考 ${o.z} 套` : ""}</span><span>${DN[o.d]}</span>`)}<span class="wd-st k${s}">${["", "在学", "会了"][s]}</span></div>
    </div>${open ? `<div class="wd-more">${moreHTML(o)}</div>` : ""}</li>`;
  }
  const strip = (en) => String(en).replace(/\s*[（(][^（()）]*[\u4e00-\u9fff][^（()）]*[)）](?=[A-Za-z])/g, " ").replace(/\s*[（(][^（()）]*[\u4e00-\u9fff][^（()）]*[)）]/g, "").replace(/^\s*(?:[•·●▪]\s*|\d{1,2}\s*[.．、]\s*)/, "");
  const re = (f) => new RegExp("(^|[^A-Za-z])(" + String(f).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i");
  const markEn = (en, f) => { const t = esc(typo(strip(en))); return f ? t.replace(re(esc(typo(f))), "$1<mark>$2</mark>") : t; };
  const blankEn = (en, f) => esc(typo(strip(en))).replace(re(esc(typo(f))), '$1<span class="wd-blank">　　　　</span>');
  const markZh = (zh, h) => { const t = String(zh || ""), i = h ? t.indexOf(h) : -1; return i < 0 ? esc(t) : `${esc(t.slice(0, i))}<mark>${esc(h)}</mark>${esc(t.slice(i + h.length))}`; };
  function srcOf(x) {           // 例句出自哪套试卷、哪道大题
    if (typeof x[5] === "object") return { id: x[5].id, t: x[5].t.replace(/英语.*$/, ""), s: x[5].s, st: x[5].st.replace(/[（(].*$/, "") };
    const p = paperOf(x[5]), s = p[3][x[6]]; return { id: p[0], t: p[1], s: s[0], st: s[1] };
  }
  const srcBtn = (o, x, t) => { const s = srcOf(x); return `<button type="button" class="wd-src" data-wd-open data-p="${esc(s.id)}" data-s="${esc(s.s)}" data-en="${esc(x[2])}" data-w="${esc(o.w)}">${t || `${esc(s.t)} · ${esc(s.st)}`}${svg(I.go, 15)}</button>`; };
  const sentHTML = (o, x) => `<div class="wd-s"><p class="en">${markEn(x[2], x[1])}${A().sentenceBtnHTML(x[2], srcOf(x).id, "wd-say")}</p>${x[3] ? `<p class="zh">${markZh(x[3], x[4])}</p>` : ""}<p>${srcBtn(o, x)}</p></div>`;
  function factsHTML(o) {
    const r = [];
    if (o.how) r.push(["怎么记", esc(o.how)]);
    if (o.irr) r.push(["变形", esc(o.irr)]);
    if (o.alt) r.push(["英式拼写", esc(o.alt)]);
    const f = (o.fam || []).filter((w) => byW.has(w)).slice(0, 8);
    if (f.length) r.push(["同一家", f.map((w) => `<button type="button" class="wd-fam" data-wd-see="${esc(w)}">${esc(w)}</button><small>${esc(byW.get(w).s[0].zh.split(/[；;]/)[0].replace(/（[^）]*）/g, ""))}</small>`).join("")]);
    return r.length ? `<dl class="wd-facts">${r.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>` : "";
  }
  function moreHTML(o) {
    const d = det(o), e = mine().find((x) => norm(x.w) === norm(o.w)), zk = o.zk ? D.zk.filter((_, i) => o.zk & (1 << i)) : [];
    const body = o.s.map((x, j) => `<div class="wd-sense">${o.s.length > 1 ? `<h4><em>${esc(x.pos)}</em>${esc(x.zh)}</h4>` : ""}${d.e.filter((y) => y[0] === j).map((y) => sentHTML(o, y)).join("")}</div>`).join("");
    return `${body}${(d.q || []).length ? `<div class="wd-sense"><h4>这个词考过的题</h4>${d.q.map((q) => { const p = paperOf(q[1]); return `<div class="wd-s"><p class="en">${esc(typo(q[4])).replace("____", '<span class="wd-blank">　　　　</span>')}</p><p><button type="button" class="wd-src" data-wd-open data-p="${esc(p[0])}" data-s="${esc(p[3][q[2]][0])}" data-q="${esc(q[3])}" data-w="${esc(o.w)}">去做这道题：${esc(p[1])} · ${esc(p[3][q[2]][1])}第 ${esc(q[3])} 题${svg(I.go, 15)}</button></p></div>`; }).join("")}</div>` : ""}
      ${factsHTML(o)}
      ${o.n ? `<details class="xf-fold wd-occ" data-wd-occ="${esc(o.w)}"><summary>出现在 ${o.n} 套试卷里${zk.length ? `，${zk.join("、")} 年中考卷里有它` : ""}</summary><div></div></details>` : ""}
      <div class="wd-act is-s"><button type="button" class="btn btn-primary" data-wd-one="${esc(norm(o.w))}">练这个词</button>${state(o.w) < 2 ? `<button type="button" class="btn" data-wd-know="${esc(o.w)}">我会了</button>` : `<button type="button" class="btn" data-wd-unknow="${esc(o.w)}">重新学</button>`}${e ? `<button type="button" class="btn" data-wd-del="${esc(e.id)}">移出我的生词</button>` : `<button type="button" class="btn" data-wd-add="${esc(o.w)}">加到我的生词</button>`}</div>`;
  }
  async function fillOcc(dt) {
    const o = byW.get(norm(dt.dataset.wdOcc)), box = dt.lastElementChild; if (!o || box.dataset.ok) return;
    box.textContent = "正在找";
    try { await script(`data/words/o${TK[o.t]}.js`); } catch (e) { box.textContent = "没有加载出来，请检查网络后再点一次。"; return; }
    box.dataset.ok = 1;
    const l = (window.QC_WD["o" + TK[o.t]][o.w] || "").split(" ").filter(Boolean).map((x) => x.split(".")), G = [["中考真题", 2], ["一模、二模、三模", 1], ["期中、期末和月考", 0]];
    box.innerHTML = G.map(([t, k]) => { const g = l.filter((x) => paperOf(x[0])[2] === k); return g.length ? `<h5>${t}<small>${g.length} 套</small></h5><ul class="wd-ps">${g.map(([p, s, x]) => { const P = paperOf(p); return `<li><button type="button" class="wd-src" data-wd-open data-p="${esc(P[0])}" data-s="${esc(P[3][s][0])}" ${x[0] === "q" ? `data-q="${esc(x.slice(1))}"` : `data-x="${x}"`} data-w="${esc(o.w)}">${esc(P[1])}<small>${esc(P[3][s][1])}</small></button></li>`; }).join("")}</ul>` : ""; }).join("");
  }
  const PER = 80;
  function listHTML(l, grouped) {
    const n = PER * ui.more, show = l.slice(0, n); let h = "", g = -1;
    if (!l.length) return `<div class="empty"><h3>这里没有词</h3><p>换一个条件看看。</p></div>`;
    const T = ["中考常考", "中考比较常见", "中考偶尔出现", "中考很少出现", "中考卷里还没出现过，平时考试会用到"];
    for (const o of show) { if (grouped && o.f !== g) { if (g >= 0) h += "</ul>"; g = o.f; h += `<h3 class="xf-gh">${T[g]}<small>${g < 4 ? `${D.ex} 套中考卷和模拟卷里出现 ${FT[g]}` : ""}　${l.filter((x) => x.f === g).length} 个</small></h3><ul class="panel wd-list">`; } else if (!grouped && g < 0) { g = 0; h += `<ul class="panel wd-list">`; } h += rowHTML(o); }
    return h + "</ul>" + (l.length > n ? `<div class="wd-moreb"><button type="button" class="btn" data-wd-more>再看 ${Math.min(PER, l.length - n)} 个（还有 ${l.length - n} 个）</button></div>` : "");
  }
  // 家族词会带着往前排，分组显示时按频率重新归好
  const byF = (l) => l.slice().sort((a, b) => a.f - b.f || a.i - b.i);
  function termHTML() {
    const t = TK.indexOf(R.sub), l = D.T[t], [a, b, c] = cnt(l); ui.nod = false;
    return `<p class="xf-crumb"><a href="#/vocab/list">年级词表</a></p><div class="xf-h wd-h"><div><h1>${TN[t]}</h1><p>${l.length} 个词。点开一个词，能看到它在试卷里的原句，也能直接回到那套试卷。</p></div><div class="wd-act"><button type="button" class="btn btn-primary" data-wd-learn="${TK[t]}"${c ? "" : " disabled"}>学 ${Math.min(5, c)} 个新词</button><button type="button" class="btn" data-wd-plan="${TK[t]}">按这一册定计划</button></div></div>
      <div class="xf-ds is-in wd-terms">${TK.map((k, i) => `<a href="#/vocab/${k}" class="${i === t ? "on" : ""}">${TS[i]}</a>`).join("")}</div>${toolHTML(l)}<div id="wdList">${listHTML(byF(filt(l)), true)}</div>`;
  }

  // ---------- 中考冲刺 ----------
  function zkHTML() {
    const c = ui.cell ? ui.cell.split("-").map(Number) : null, cell = (f, d) => D.Z.filter((o) => (f === -1 || o.f === f) && (d === -1 || o.d === d));
    const td = (f, d) => { const l = cell(f, d), [, b] = cnt(l); return `<td><button type="button" class="${ui.cell === f + "-" + d ? "on" : ""}" data-wd-cell="${f}-${d}"${l.length ? "" : " disabled"}><b>${l.length}</b><span>${b ? `会了 ${b}` : ""}</span></button></td>`; };
    const l = c ? cell(c[0], c[1]) : D.Z, left = l.filter((o) => !state(o.w)).length, [ya, yb, yc] = D.zk.map((_, i) => D.w.filter((o) => o.zk & (1 << i)).length); ui.nod = true;
    return `<div class="xf-h wd-h"><div><h1>中考冲刺</h1><p>${D.zk.join("、")} 年 3 套济南中考真题，加上 ${D.ex - 3} 套一模、二模、三模，一共 ${D.ex} 套，里面用到的词都在这里。左边看它常不常见，上面看它难不难。</p></div><div class="wd-act"><button type="button" class="btn btn-primary" data-wd-plan="zk">定冲刺计划</button></div></div>
      <div class="panel wd-mx-w"><table class="wd-mx"><thead><tr><th></th>${DN.map((t) => `<th>${t}</th>`).join("")}<th>合计</th></tr></thead><tbody>${FN.map((t, f) => `<tr><th><b>${t}</b><span>${FT[f]}</span></th>${[0, 1, 2, -1].map((d) => td(f, d)).join("")}</tr>`).join("")}</tbody></table>
      <p class="xf-note">点一个数字，下面只看这一类。先拿下“高频、基础”，再往右、往下走。难易按词的长短、平时见得多不多、哪个年级学来分。中考真题里，${D.zk.map((y, i) => `${y} 年用到 ${[ya, yb, yc][i]} 个`).join("，")}。</p></div>
      <div class="xf-lh"><span><b>${c ? `${FN[c[0]]}${c[1] < 0 ? "" : "、" + DN[c[1]]}` : "全部"}</b>　${l.length} 个词</span><span>${c ? `<button type="button" class="btn-link" data-wd-cell="">看全部</button>` : ""}${left ? `<button type="button" class="btn-link" data-wd-learn="cell">学 ${Math.min(5, left)} 个新词</button>` : ""}</span></div>${toolHTML(l)}<div id="wdList">${listHTML(filt(l), !c)}</div>`;
  }

  // ---------- 我的生词 ----------
  function mineRows() {
    const q = norm(ui.q); return mine().filter((e) => (ui.book === "all" || e.bookId === ui.book) && (!ui.s || String(state(e.w)) === ui.s) && (!q || norm(e.w).includes(q) || (e.zh || "").includes(ui.q.trim())));
  }
  function mineHTML() {
    const VB = window.QuanchengVocab, bs = VB.data().books, es = mine(); ui.nod = true;
    if (!bs.some((b) => b.id === ui.book)) ui.book = "all";
    const scope = es.filter((e) => ui.book === "all" || e.bookId === ui.book), items = scope.map(itemOf), left = items.filter((o) => !state(o.w)).length, due = items.filter((o) => isDue(o.w)).length, l = mineRows();
    return `<div class="xf-h wd-h"><div><h1>我的生词</h1><p>做英语题时点生词旁边的“+”，或者选中一个词，就会存到这里。背词的时候，这里的词排在最前面。</p></div><div class="wd-act">${es.length ? `<button type="button" class="btn btn-primary" data-wd-mine${left || due ? "" : " disabled"}>${left || due ? `背这里的词` : "都背过了"}</button><button type="button" class="btn" data-wd-exp>导出 Word</button>` : ""}</div></div>
      <form class="wd-new" data-wd-new><input type="text" name="w" maxlength="50" placeholder="自己加一个词，比如 encourage" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="英文" /><input type="text" name="zh" maxlength="80" placeholder="中文意思，可以不填" autocomplete="off" aria-label="中文意思" /><button type="submit" class="btn">加进来</button></form>
      <div class="xf-ds is-in wd-books">${bs.length > 1 ? `<button type="button" class="${ui.book === "all" ? "on" : ""}" data-wd-book="all">全部 ${es.length}</button>${bs.map((b) => `<button type="button" class="${ui.book === b.id ? "on" : ""}" data-wd-book="${esc(b.id)}">${esc(b.name)} ${es.filter((e) => e.bookId === b.id).length}</button>`).join("")}` : ""}<button type="button" data-wd-nb>新建一本</button>${ui.book !== "all" ? `<button type="button" data-wd-rn>改名</button><button type="button" data-wd-db>删掉这本</button>` : ""}</div>
      ${es.length ? toolHTML(items) : ""}<div id="wdList">${mineList(l)}</div>`;
  }
  function mineList(l) {
    if (!mine().length) return `<div class="empty"><h3>还没有存下生词</h3><p>去做一套英语试卷，遇到不认识的词点“+”；也可以在年级词表里挑。</p><p><a class="btn" href="#/?s=英语">去做英语试卷</a></p></div>`;
    return l.length ? `<ul class="panel wd-list">${l.slice(0, PER * ui.more).map((e) => rowHTML(itemOf(e))).join("")}</ul>${l.length > PER * ui.more ? `<div class="wd-moreb"><button type="button" class="btn" data-wd-more>再看一些（还有 ${l.length - PER * ui.more} 个）</button></div>` : ""}` : `<div class="empty"><h3>这里没有词</h3><p>换一个条件看看。</p></div>`;
  }
  function relist() {
    const b = $("#wdList", root); if (!b) { paint(); return; }
    if (R.tab === "mine") b.innerHTML = mineList(mineRows());
    else if (R.tab === "zk") { const c = ui.cell ? ui.cell.split("-").map(Number) : null; b.innerHTML = listHTML(filt(c ? D.Z.filter((o) => o.f === c[0] && (c[1] < 0 || o.d === c[1])) : D.Z), !c); }
    else b.innerHTML = listHTML(byF(filt(D.T[TK.indexOf(R.sub)])), true);
  }
  async function toggle(k, force) {
    const o = byW.get(k) || findItem(k); if (!o) return;
    const on = force ?? !ui.open.has(k); on ? ui.open.add(k) : ui.open.delete(k);
    if (on && o.t >= 0) await need(o.t).catch(() => toast("例句没有加载出来，请检查网络"));
    const li = root.querySelector(`.wd-w[data-w="${CSS.escape(k)}"]`); if (!li) return;
    const t = document.createElement("ul"); t.innerHTML = rowHTML(o); li.replaceWith(t.firstElementChild);
  }
  async function see(k) {       // 跳到某个词：不在当前表里就打开它所在的那一册
    k = norm(k); const o = byW.get(k) || findItem(k); if (!o) return;
    if (S) return;
    const here = root.querySelector(`.wd-w[data-w="${CSS.escape(norm(o.w))}"]`);
    if (!here) { const h = o.t >= 0 ? `#/vocab/${TK[o.t]}` : "#/vocab/mine"; if (location.hash !== h) { location.hash = h; await new Promise((r) => setTimeout(r, 60)); } ui.q = ""; ui.s = ""; ui.d = ""; const l = o.t >= 0 ? byF(D.T[o.t]) : mine(); ui.more = Math.ceil((l.findIndex((x) => norm(x.w) === norm(o.w)) + 1) / PER) || 1; paint(); }
    await toggle(norm(o.w), true);
    const li = root.querySelector(`.wd-w[data-w="${CSS.escape(norm(o.w))}"]`); if (li) { li.scrollIntoView({ block: "center", behavior: "instant" }); li.classList.add("is-flash"); setTimeout(() => li.classList.remove("is-flash"), 1800); }
  }

  // ==================== 练习 ====================
  let S = null, paused = null, timer = 0;
  const secs = (o) => det(o).e;
  const first = (o, j) => secs(o).find((x) => x[0] === j) || null;
  async function start(rev, fresh, opt) {
    const all = [...rev, ...fresh]; if (!all.length) { toast("现在没有要背的词"); return; }
    try { await need(...all.filter((o) => o.t >= 0).map((o) => o.t)); } catch (e) { toast("例句没有加载出来，请检查网络后再试"); return; }
    const q = [];
    shuffle(rev).forEach((o) => q.push({ k: pickKind(o), o, r: 1 }));
    for (let i = 0; i < fresh.length; i += GROUP) {
      const g = fresh.slice(i, i + GROUP);
      g.forEach((o) => q.push({ k: "intro", o }));
      shuffle(g).forEach((o) => q.push({ k: "mean", o }));
      shuffle(g).forEach((o) => q.push({ k: useKind(o), o, end: 1, g }));
    }
    if (fresh.length > 2) shuffle(fresh).forEach((o) => q.push({ k: "listen", o, last: 1 }));
    S = { q, i: 0, opt: opt || {}, nf: fresh.length, nr: rev.length, miss: new Set(), wrongIn: new Set(), a: null, doneNew: new Set(), y: window.scrollY };
    mount(); step();
  }
  const useKind = (o) => { const q = (det(o).q || []); return q.some((x) => x[0] < 2) ? "real" : secs(o).some((x) => x[1]) ? "blank" : "listen"; };
  function pickKind(o) {        // 复习：一次比一次难一点
    const l = lev(o.w), q = det(o).q || [], has = secs(o).some((x) => x[1] && x[3]);
    if (l <= 1) return "mean";
    if (l === 2) return "listen";
    if (l === 3) return useKind(o);
    if (l === 5 && q.some((x) => x[0] === 2)) return "form";
    return has ? "spell" : "mean";
  }
  function mount() {
    let m = $("#wdS"); if (!m) { m = document.createElement("div"); m.id = "wdS"; m.className = "wd-run"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "背单词"); m.addEventListener("click", onRun); m.addEventListener("submit", onSpell); document.body.appendChild(m); }
    document.body.classList.add("vb-review-open");
  }
  function close(keepS) { clearTimeout(timer); if (A()) A().stop(); const m = $("#wdS"); if (m) m.remove(); document.body.classList.remove("vb-review-open"); if (!keepS) { S = null; if (visible()) paint(); } }
  const clean = (z) => z.replace(/（[^）]*[A-Za-z][^）]*）/g, "").trim() || z;
  function sameIdea(a, b) { const x = new Set(clean(a).replace(/[；;，、的地了（）…]/g, "")); let n = 0; for (const c of new Set(clean(b).replace(/[；;，、的地了（）…]/g, ""))) if (x.has(c)) n++; return n >= 2 || (n && Math.min(clean(a).length, clean(b).length) < 3); }
  function wrongZh(o, j) {
    const me = o.s[j], out = [], pool = o.t >= 0 ? D.T[o.t] : D.w, put = (z) => { if (out.length < 3 && ![me.zh, ...out].some((x) => x === z || sameIdea(x, z))) out.push(z); };
    for (let n = 0; n < 400 && out.length < 3; n++) { const c = pool[Math.floor(Math.random() * pool.length)]; if (c === o || (o.fam || []).includes(c.w)) continue; const x = c.s[0]; if (n < 260 && x.pos !== me.pos) continue; if (o.s.some((y) => sameIdea(y.zh, x.zh))) continue; put(x.zh); }
    return out;
  }
  function wrongEn(o, j, g) {
    const pos = o.s[j].pos, out = [], ok = (c) => c !== o && !out.includes(c) && !(o.fam || []).includes(c.w) && !c.s.some((x) => o.s.some((y) => sameIdea(x.zh, y.zh))), pool = o.t >= 0 ? D.T[o.t] : D.w;
    shuffle(g || []).forEach((c) => { if (out.length < 2 && ok(c) && c.s.some((x) => x.pos === pos)) out.push(c); });
    for (let n = 0; n < 500 && out.length < 3; n++) { const c = pool[Math.floor(Math.random() * pool.length)]; if (ok(c) && (n > 300 || c.s[0].pos === pos)) out.push(c); }
    return out.map((c) => c.w);
  }
  function build(t) {           // 准备这一步的题
    const o = t.o, n = o.s.length, r = rec(o.w), j = n > 1 ? ((r ? r[3] : 0) + (t.again || 0)) % n : 0;
    if (t.k === "intro") { t.b = { j: 0 }; return; }
    if (t.k === "real") { const q = det(o).q.find((x) => x[0] < 2); t.b = { q, ops: q[7].map((x, i) => ({ t: x, ok: norm(x) === norm(q[6]), zh: q[8] ? q[8][i] : "" })) }; if (t.b.ops.filter((x) => x.ok).length === 1) return; t.k = "blank"; }
    if (t.k === "form") { t.b = { q: det(o).q.find((x) => x[0] === 2) }; return; }
    const withS = o.s.map((_, i) => i).filter((i) => first(o, i) && first(o, i)[1]), jj = (t.k === "blank" || t.k === "spell") && withS.length && !withS.includes(j) ? withS[0] : j, xs = secs(o).filter((x) => x[0] === jj), x = xs.length ? xs[((r ? r[3] : 0) + (t.end ? 1 : 0)) % xs.length] : null;
    if (t.k === "mean" || t.k === "listen") t.b = { j: jj, x, ops: shuffle([{ t: o.s[jj].zh, ok: true }, ...wrongZh(o, jj).map((z) => ({ t: z }))]) };
    else if (t.k === "blank") t.b = { j: jj, x: first(o, jj) ? x : null, ops: shuffle([{ t: o.w, ok: true }, ...wrongEn(o, jj, t.g).map((w) => ({ t: w }))]) };
    else t.b = { j: jj, x };
  }
  function step() {
    clearTimeout(timer); if (!S) return;
    S.a = null; const t = S.q[S.i];
    if (!t) { S.end = 1; draw(); return; }
    build(t); draw(); const w = t.o.w, p = t.o.s[t.b.j || 0].pos;
    if (t.k === "intro" || t.k === "mean" || t.k === "listen") timer = setTimeout(() => A().playWord(w, p), 220);
    const inp = $("#wdS input"); if (inp) inp.focus({ preventScroll: true }); else { const m = $("#wdS"); m.tabIndex = -1; m.focus({ preventScroll: true }); }
    $("#wdS").scrollTop = 0;
  }
  const opsHTML = (ops, en) => `<div class="wd-ops${en ? " is-en" : ""}">${ops.map((x, i) => `<button type="button" data-wd-a="${i}" class="${S.a ? (x.ok ? "ok" : S.a.i === i ? "bad" : "") : ""}"${S.a ? " disabled" : ""}><i>${"ABCD"[i]}</i><span>${esc(typo(x.t))}${S.a && x.zh ? `<small>${esc(x.zh)}</small>` : ""}</span></button>`).join("")}</div>`;
  const bigW = (o, j) => `<div class="wd-big"><h2>${esc(o.w)}</h2>${A().wordBtnHTML(o.w, o.s[j || 0].pos, "wd-say is-big")}</div>`;
  const ansHTML = (o, j) => `<p class="wd-ans"><b>${esc(o.w)}</b>${A().wordBtnHTML(o.w, o.s[j || 0].pos, "wd-say")}<em>${esc(o.s[j || 0].pos)}</em>${esc(o.s[j || 0].zh)}</p>`;
  const nextB = (t) => `<div class="wd-act is-c"><button type="button" class="btn btn-primary btn-lg" data-wd-next>${t || "继续"}</button></div>`;
  function verdict(ok, o) { return ok ? `<p class="wd-v ok">对了</p>` : `<p class="wd-v bad">再记一下，待会儿还会见到它</p>`; }
  function body(t) {
    const o = t.o, b = t.b, a = S.a;
    if (t.k === "intro") {
      return `${bigW(o)}${o.s.map((x, j) => { const e = first(o, j); return `<div class="wd-card"><p class="wd-m"><em>${esc(x.pos)}</em>${esc(x.zh)}</p>${e ? sentHTML(o, e) : ""}</div>`; }).join("")}${factsHTML(o)}<div class="wd-act is-c"><button type="button" class="btn btn-primary btn-lg" data-wd-next>记住了，下一个</button><button type="button" class="btn" data-wd-had>早就会了</button></div>`;
    }
    if (t.k === "mean") {
      return `<p class="wd-ask">这个词是什么意思？</p>${bigW(o, b.j)}${b.x ? `<p class="wd-line">${markEn(b.x[2], b.x[1])}</p>` : ""}${opsHTML(b.ops)}${a ? `${verdict(a.ok, o)}${b.x && b.x[3] ? `<p class="wd-line zh">${markZh(b.x[3], b.x[4])}</p><p class="c">${srcBtn(o, b.x)}</p>` : ""}${a.ok ? "" : nextB()}` : ""}`;
    }
    if (t.k === "listen") {
      return `<p class="wd-ask">听一听，是哪个意思？</p><div class="wd-big is-ear">${a ? `<h2>${esc(o.w)}</h2>` : ""}${A().wordBtnHTML(o.w, o.s[b.j].pos, "wd-say is-ear")}</div>${opsHTML(b.ops)}${a ? `${verdict(a.ok, o)}${b.x ? `<p class="wd-line">${markEn(b.x[2], b.x[1])}</p>${b.x[3] ? `<p class="wd-line zh">${markZh(b.x[3], b.x[4])}</p>` : ""}` : ""}${a.ok ? "" : nextB()}` : ""}`;
    }
    if (t.k === "blank") {
      return `<p class="wd-ask">空着的地方是哪个词？</p><p class="wd-line is-l">${a ? markEn(b.x[2], b.x[1]) : blankEn(b.x[2], b.x[1])}</p>${b.x[3] ? `<p class="wd-line zh">${markZh(b.x[3], b.x[4])}</p>` : ""}${opsHTML(b.ops, 1)}${a ? `${verdict(a.ok, o)}${ansHTML(o, b.j)}<p class="c">${A().sentenceBtnHTML(b.x[2], srcOf(b.x).id, "wd-say")}${srcBtn(o, b.x)}</p>${nextB()}` : ""}`;
    }
    if (t.k === "real") {
      const q = b.q, p = paperOf(q[1]), s = p[3][q[2]], parts = typo(q[4]).split("____");
      return `<p class="wd-ask">${esc(p[1])}真题，${esc(s[1])}第 ${esc(q[3])} 题</p><p class="wd-line is-l">${esc(parts[0])}${a ? `<mark>${esc(typo(q[6]))}</mark>` : '<span class="wd-blank">　　　　</span>'}${esc(parts[1])}</p>${a ? `<p class="wd-line zh">${esc(q[5])}</p>` : ""}${opsHTML(b.ops, 1)}${a ? `${verdict(a.ok, o)}${ansHTML(o, 0)}<p class="c"><button type="button" class="wd-src" data-wd-open data-p="${esc(p[0])}" data-s="${esc(s[0])}" data-q="${esc(q[3])}" data-w="${esc(o.w)}">到试卷里看这道题${svg(I.go, 15)}</button></p>${nextB()}` : ""}`;
    }
    const q = b.q, form = t.k === "form", ans = form ? q[6] : b.x[1], parts = form ? typo(q[4]).split("____") : null, p = form ? paperOf(q[1]) : null, hint = form ? q[9] : "";
    const en = form ? `${esc(parts[0])}${a ? `<mark>${esc(typo(ans))}</mark>` : '<span class="wd-blank">　　　　</span>'}${hint && !a ? `<span class="wd-hint">（${esc(hint)}）</span>` : ""}${esc(parts[1])}` : a ? markEn(b.x[2], b.x[1]) : blankEn(b.x[2], b.x[1]);
    return `<p class="wd-ask">${form ? `${esc(p[1])}真题，${esc(p[3][q[2]][1])}第 ${esc(q[3])} 题` : "把这个词写出来"}</p><p class="wd-line is-l">${en}</p><p class="wd-line zh">${form ? esc(q[5]) : markZh(b.x[3], b.x[4])}</p>
      <form class="wd-form">${a ? `<p class="wd-typed ${a.ok ? "ok" : "bad"}">${esc(a.v || "没有写")}</p>` : `<input type="text" name="v" value="${form && hint ? "" : esc(t.v ?? "")}" placeholder="${esc(ans[0])}${"·".repeat(Math.max(0, ans.length - 1))}" maxlength="40" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="写出这个词" /><p class="wd-tip">${t.tip || `${ans.length} 个字母，${esc(ans[0])} 开头${form && hint ? "，要把括号里的词变成合适的样子" : ""}`}</p><div class="wd-act is-c"><button type="submit" class="btn btn-primary">写好了</button><button type="button" class="btn" data-wd-giveup>想不起来</button></div>`}</form>
      ${a ? `${verdict(a.ok, o)}${a.ok ? "" : `<p class="wd-right">${esc(ans)}</p>`}${ansHTML(o, b.j || 0)}${form ? "" : `<p class="c">${srcBtn(o, b.x)}</p>`}${nextB()}` : ""}`;
  }
  function draw() {
    const m = $("#wdS"); if (!m || !S) return;
    if (S.end) { m.innerHTML = endHTML(); return; }
    const t = S.q[S.i], lab = t.r ? "复习" : t.k === "intro" ? "认识新词" : t.last ? "最后过一遍" : "练一练";
    m.innerHTML = `<div class="wd-top"><button type="button" class="x-ic" data-wd-quit aria-label="先背到这里">${svg(I.x, 20)}</button><div class="wd-pg"><i style="width:${Math.round((S.i / S.q.length) * 100)}%"></i></div><span>${lab}</span></div><div class="wd-stage k-${t.k}">${body(t)}</div>`;
  }
  function endHTML() {
    const w = [...S.miss], d = today(), tm = dueWords(d + 1).length, more = S.opt.day && newQuota();
    return `<div class="wd-top"><button type="button" class="x-ic" data-wd-quit aria-label="回单词本">${svg(I.x, 20)}</button><div class="wd-pg"><i style="width:100%"></i></div><span></span></div><div class="wd-stage is-end"><h2>${S.opt.day ? "今天的背完了" : "这一组练完了"}</h2><p class="wd-line">${[S.nf ? `${S.doneNew.size} 个新词` : "", S.nr ? `${S.nr} 个复习` : ""].filter(Boolean).join("，")}${tm ? `。明天有 ${tm} 个要复习` : ""}。</p>${w.length ? `<h3>刚才错过的</h3><ul class="wd-miss">${w.map((k) => { const o = findItem(k); return o ? `<li>${A().wordBtnHTML(o.w, o.s[0].pos, "wd-say")}<b>${esc(o.w)}</b><span>${o.s.map((x) => `${esc(x.pos)}${esc(x.zh)}`).join("　")}</span></li>` : ""; }).join("")}</ul>` : ""}<div class="wd-act is-c">${w.length ? `<button type="button" class="btn btn-primary btn-lg" data-wd-again>把错过的再练一遍</button>` : more ? `<button type="button" class="btn btn-primary btn-lg" data-wd-go>接着背</button>` : ""}<button type="button" class="btn btn-lg" data-wd-quit>回单词本</button></div></div>`;
  }
  function answer(ok, extra) {
    const t = S.q[S.i], o = t.o, k = norm(o.w); S.a = Object.assign({ ok }, extra);
    if (!ok) {
      S.miss.add(k); missed(o.w);
      const again = { k: t.k === "form" ? "blank" : t.k === "spell" ? "spell" : t.k, o, end: t.end, g: t.g, last: t.last, r: 0, again: (t.again || 0) + 1, back: t.r || t.back }; if (again.k === "blank" && !secs(o).some((x) => x[1])) again.k = "mean";
      S.q.splice(Math.min(S.q.length, S.i + 4), 0, again);
      if (t.r) reviewed(o.w, false);
    } else if (t.check) { learned(o.w, 5); S.doneNew.add(k); S.q = S.q.filter((x, i) => i <= S.i || x.o !== o); } else if (t.r) reviewed(o.w, true);
    else if (t.end && state(o.w) === 0) { learned(o.w); S.doneNew.add(k); }
    draw(); const p = o.s[(t.b && t.b.j) || 0].pos;
    if (t.k !== "listen" || !ok) A().playWord(o.w, p);
    if (ok && (t.k === "mean" || t.k === "listen")) timer = setTimeout(next, t.b.x && t.b.x[3] ? 1900 : 1200);
    else { const b = $("#wdS [data-wd-next]"); if (b) { b.focus({ preventScroll: true }); const r = b.getBoundingClientRect(); if (r.bottom > innerHeight) b.scrollIntoView({ block: "end", behavior: "smooth" }); } }
  }
  function next() { clearTimeout(timer); if (!S) return; S.i++; step(); }
  function onSpell(e) {
    e.preventDefault(); if (!S || S.a) return; const t = S.q[S.i], inp = $("#wdS input"), v = inp ? inp.value.trim() : "", ans = t.k === "form" ? t.b.q[6] : t.b.x[1]; if (!v) { inp.focus(); return; }
    if (norm(v) === norm(ans)) { answer(true, { v }); return; }
    if (!t.tip && norm(v) === norm(t.o.w)) { t.v = v; t.tip = "词写对了。再看看句子，这里要变一下形式。"; draw(); const i2 = $("#wdS input"); if (i2) { i2.focus(); i2.select(); } return; }
    answer(false, { v });
  }
  function onRun(e) {
    const t = e.target, q = (s) => t.closest(s); if (!S) return;
    const o = q("[data-wd-open]"); if (o) { openPaper(o, true); return; }
    if (q("[data-wd-quit]")) { const y = S.y; close(); window.scrollTo({ top: y, behavior: "instant" }); return; }
    if (q("[data-wd-next]")) { next(); return; }
    if (q("[data-wd-had]")) { const c = S.q[S.i]; S.q.splice(S.i + 1, 0, { k: "mean", o: c.o, check: 1 }); next(); return; }
    const a = q("[data-wd-a]"); if (a && !S.a) { const i = Number(a.dataset.wdA); answer(Boolean(S.q[S.i].b.ops[i].ok), { i }); return; }
    if (q("[data-wd-giveup]")) { answer(false, { v: "" }); return; }
    if (q("[data-wd-again]")) { const l = [...S.miss].map(findItem).filter(Boolean); close(); practise(l); return; }
    if (q("[data-wd-go]")) { close(); go(); return; }
    const f = q("[data-wd-see]"); if (f) { const w = byW.get(f.dataset.wdSee); if (w) A().playWord(w.w, w.s[0].pos); return; }
    if (S.a && S.a.ok && (S.q[S.i].k === "mean" || S.q[S.i].k === "listen") && !q("button")) next();
  }
  document.addEventListener("keydown", (e) => {
    if (!S || !$("#wdS")) return;
    const inp = /INPUT|TEXTAREA/.test(e.target.tagName || ""), t = S.q[S.i];
    if (e.key === "Escape") { if ($(".dlg")) return; close(); return; }
    if (S.end || !t) return;
    if (!inp && !S.a && t.b && t.b.ops && /^[1-4a-dA-D]$/.test(e.key) && !e.ctrlKey && !e.metaKey) { const i = /\d/.test(e.key) ? e.key - 1 : e.key.toLowerCase().charCodeAt(0) - 97; if (t.b.ops[i]) { e.preventDefault(); answer(Boolean(t.b.ops[i].ok), { i }); } return; }
    if (!inp && e.key === " ") { e.preventDefault(); A().playWord(t.o.w, t.o.s[(t.b && t.b.j) || 0].pos); return; }
    if (!inp && e.key === "Enter" && (S.a || t.k === "intro") && !/BUTTON/.test(e.target.tagName || "")) { e.preventDefault(); next(); }
  });
  function go(only) {
    const due = dueWords().map(findItem).filter(Boolean), fresh = only ? [] : newWords(newQuota());
    start(due, fresh, { day: 1 });
  }
  // 单独练：没学过的从头学，学过的直接出题；没到日子的词做对了不改进度，做错了从头复习
  async function practise(l) {
    const fresh = l.filter((o) => !state(o.w)), old = l.filter((o) => state(o.w)); if (!l.length) return;
    const due = old.filter((o) => isDue(o.w)), rest = old.filter((o) => !isDue(o.w));
    await start(due, fresh, {}); if (!S && !rest.length) return;
    if (!S) { try { await need(...rest.filter((o) => o.t >= 0).map((o) => o.t)); } catch (e) { toast("例句没有加载出来，请检查网络后再试"); return; } S = { q: [], i: 0, opt: {}, nf: 0, nr: 0, miss: new Set(), a: null, doneNew: new Set(), y: window.scrollY }; }
    S.nr += rest.length; const two = [...shuffle(rest).map((o) => ({ k: "mean", o })), ...shuffle(rest).map((o) => ({ k: useKind(o), o }))]; S.q.push(...two);
    if (rest.length) { mount(); step(); }
  }

  // ==================== 去试卷、从试卷回来 ====================
  function openPaper(b, run) {
    const d = b.dataset; if (run) { clearTimeout(timer); paused = S; close(true); S = null; }
    E().openPaperAt(d.p, d.s, d.en || "", { qNum: d.q || "", tx: d.x === undefined ? -1 : Number(d.x), plain: Boolean(d.q), word: d.w, wordId: norm(d.w), fromVocab: true, fromReview: run });
  }
  function back(c) {
    if (c && c.fromReview && paused) { S = paused; paused = null; mount(); draw(); return; }
    paused = null; if (c && c.word) need().then(() => see(c.word));
  }

  // ==================== 点击 ====================
  document.addEventListener("click", (e) => {
    if (!root || !root.contains(e.target)) return;
    const t = e.target, q = (s) => t.closest(s), ds = (s) => { const x = t.closest(`[data-wd-${s}]`); return x ? x.getAttribute(`data-wd-${s}`) : null; };
    let v;
    if (q("[data-say-w],[data-say-s]")) return;
    if (q("[data-wd-retry]")) { render(); return; }
    if ((v = ds("src")) !== null) { ui.set.src = v; keep(paint); return; }
    if ((v = ds("per")) !== null) { ui.set.per = Number(v); keep(paint); return; }
    if (q("[data-wd-save]")) { const old = st.plan; st.plan = { src: ui.set.src, per: ui.set.per, on: (old && old.on) || today() }; ui.set = null; save(); paint(); window.scrollTo({ top: 0, behavior: "instant" }); if (!old) go(); return; }
    if (q("[data-wd-cancel]")) { ui.set = null; paint(); return; }
    if (q("[data-wd-edit]")) { ui.set = { src: st.plan.src, per: st.plan.per }; paint(); window.scrollTo({ top: 0, behavior: "instant" }); return; }
    if ((v = ds("plan")) !== null) { const s = { src: v, per: st.plan ? st.plan.per : 15 }; location.hash = "#/vocab"; setTimeout(() => { ui.set = s; paint(); }, 60); return; }
    if (q("[data-wd-go]")) { go(); return; }
    if (q("[data-wd-rev]")) { go(true); return; }
    if (q("[data-wd-extra]")) { start([], newWords(5), {}); return; }
    if (q("[data-wd-wrong]")) { practise(Object.keys(st.w).filter((k) => st.w[k][2] >= 2 && st.w[k][0] < MAX).sort((x, y) => st.w[y][2] - st.w[x][2]).slice(0, 30).map(findItem).filter(Boolean)); return; }
    if ((v = ds("learn")) !== null) { const c = ui.cell ? ui.cell.split("-").map(Number) : null, l = v === "cell" ? D.Z.filter((o) => !c || (o.f === c[0] && (c[1] < 0 || o.d === c[1]))) : D.T[TK.indexOf(v)]; start([], l.filter((o) => !state(o.w)).slice(0, 5), {}); return; }
    if ((v = ds("one")) !== null) { const o = findItem(v); if (o) practise([o]); return; }
    if ((v = ds("know")) !== null) { const r = touch(v); r[0] = MAX; r[1] = 0; save(); refreshRow(v); toast(`${v} 记成“会了”，不再安排复习`); return; }
    if ((v = ds("unknow")) !== null) { const r = touch(v); r[0] = 0; r[1] = 0; save(); refreshRow(v); toast(`${v} 会重新排进新词`); return; }
    if ((v = ds("add")) !== null) { const o = byW.get(norm(v)); if (!o) return; const x = det(o).e[0], s = x && srcOf(x), VB = window.QuanchengVocab; VB.addEntry({ w: o.w, pos: o.s[0].pos, zh: o.s.map((y) => y.zh).join("；"), ex: x ? { en: x[2], zh: x[3], wzh: x[4], paperId: s.id, paperTitle: s.t, secId: s.s, secTitle: s.st, at: Date.now() } : null }, VB.data().lastBook); refreshRow(v); toast(`${o.w} 已经加到我的生词`); return; }
    if ((v = ds("del")) !== null) { const VB = window.QuanchengVocab, en = VB.data().entries.find((x) => x.id === v); if (en) { VB.removeWord(en.w, en.bookId); toast(`${en.w} 已经移出`); R.tab === "mine" ? keep(paint) : refreshRow(en.w); } return; }
    if ((v = ds("cell")) !== null) { ui.cell = ui.cell === v ? "" : v; ui.more = 1; keep(paint); return; }
    const f = q("[data-wd-f]"); if (f) { ui[f.dataset.wdF] = f.dataset.v; if (f.dataset.wdF !== "hide") ui.more = 1; root.classList.toggle("is-hz", ui.hide === "zh"); root.classList.toggle("is-he", ui.hide === "en"); keep(paint); return; }
    if (q("[data-wd-more]")) { ui.more++; keep(relist); return; }
    if ((v = ds("see")) !== null) { see(v); return; }
    const op = q("[data-wd-open]"); if (op) { openPaper(op, false); return; }
    if (q("[data-wd-mine]")) { const it = mine().filter((x) => ui.book === "all" || x.bookId === ui.book).map(itemOf), fr = it.filter((o) => !state(o.w)).slice(0, 10), du = it.filter((o) => isDue(o.w)); start(du, fr, {}); return; }
    if (q("[data-wd-exp]")) { window.QuanchengVocab.exportWord(ui.book); return; }
    if ((v = ds("book")) !== null) { ui.book = v; ui.more = 1; keep(paint); return; }
    if (q("[data-wd-nb]")) { window.QCUI.confirm({ title: "新建一本", input: "", ok: "建好" }).then((n) => { const b = n && window.QuanchengVocab.createBook(n); if (b) { ui.book = b.id; paint(); } }); return; }
    if (q("[data-wd-rn]")) { const VB = window.QuanchengVocab, b = VB.data().books.find((x) => x.id === ui.book); window.QCUI.confirm({ title: "改个名字", input: b.name, ok: "存好" }).then((n) => { if (n && String(n).trim()) { b.name = String(n).trim().slice(0, 20); VB.saveData(); paint(); } }); return; }
    if (q("[data-wd-db]")) { const VB = window.QuanchengVocab, d = VB.data(), b = d.books.find((x) => x.id === ui.book), n = d.entries.filter((x) => x.bookId === b.id).length; window.QCUI.confirm({ title: `删掉《${b.name}》？`, body: n ? `里面的 ${n} 个词会一起删掉，不能恢复。` : "", ok: "删掉", danger: true }).then((y) => { if (!y) return; d.books = d.books.filter((x) => x.id !== b.id); if (!d.books.length) d.books.push({ id: "default", name: "我的单词本", createdAt: Date.now() }); d.entries = d.entries.filter((x) => x.bookId !== b.id); d.lastBook = d.books[0].id; ui.book = "all"; VB.saveData(); paint(); }); return; }
    const row = q("[data-wd-row]"); if (row) { if ((ui.hide === "zh" && q(".wd-zh")) || (ui.hide === "en" && q(".wd-name"))) { const c = ui.hide === "zh" ? row.querySelector(".wd-zh") : row.querySelector(".wd-name"); if (!c.classList.contains("is-show")) { c.classList.add("is-show"); return; } } toggle(row.dataset.wdRow); }
  });
  function refreshRow(w) { const k = norm(w), o = findItem(k), li = root.querySelector(`.wd-w[data-w="${CSS.escape(k)}"]`); if (o && li) { const t = document.createElement("ul"); t.innerHTML = rowHTML(o); li.replaceWith(t.firstElementChild); } }
  document.addEventListener("toggle", (e) => { if (root && root.contains(e.target) && e.target.matches("[data-wd-occ]") && e.target.open) fillOcc(e.target); }, true);
  document.addEventListener("input", (e) => { if (root && root.contains(e.target) && e.target.matches("[data-wd-q]")) { ui.q = e.target.value; ui.more = 1; relist(); } });
  document.addEventListener("change", (e) => {
    if (!root || !root.contains(e.target) || !e.target.matches("[data-wd-by]")) return;
    const d = Math.floor(Date.parse(e.target.value + "T00:00:00Z") / 864e5) - today(); if (!(d > 0)) return;
    const l = ui.set.src === "zk" ? D.Z : D.T[TK.indexOf(ui.set.src)], left = l.filter((o) => !state(o.w)).length, n = Math.ceil(left / d);
    if (n > 60) { toast(`要赶在那天前背完，每天得背 ${n} 个，太多了。换个晚一点的日子，或者先背高频的`); return; }
    ui.set.per = Math.max(1, n); keep(paint);
  });
  document.addEventListener("submit", (e) => {
    if (!root || !root.contains(e.target) || !e.target.matches("[data-wd-new]")) return; e.preventDefault();
    const f = e.target, w = f.w.value.trim(), VB = window.QuanchengVocab; if (!w) { f.w.focus(); return; }
    if (!/^[A-Za-z][A-Za-z' ’-]*$/.test(w)) { toast("这里填英文单词"); return; }
    const o = byW.get(norm(w)), d = VB.lookup(w), put = (x) => { VB.addEntry({ w: o ? o.w : w, pos: o ? o.s[0].pos : (x && x.pos) || "", zh: f.zh.value.trim() || (o ? o.s.map((y) => y.zh).join("；") : (x && x.zh) || ""), ex: null }, ui.book === "all" ? VB.data().lastBook : ui.book); paint(); toast(`${w} 已经加进来`); const i = $("[data-wd-new] input", root); if (i) i.focus(); };
    if (o || d) put(d); else VB.ensureDict().then(() => put(VB.lookup(w)));
  });

  window.QCWords = { render, todo, back, practise, need, now: () => S && S.q[S.i], get: (w) => byW.get(norm(w)) || null };
})();
