/**
 * 知识点（#/knowledge）：看讲解和练这一类真题，合在一个板块。以前的“所有知识点”和“专项练习”都在这里。
 * #/knowledge/数学            目录：左边大类，右边一行一个知识点
 * #/knowledge/数学/m09        一个知识点：讲解 → 例题 → 练试卷里考它的题
 * 讲解在 data/know-*.js（由 tools/know/build.js 合成），题目在 data/bank.js，两边用同一个名字（bankTopic）对上。
 * 一步一步学的全屏页面在 learn-view.js，学到哪一步、哪天再练记在 me-data.js。
 * 英语先是语法（data/know-en.js，由 tools/gram/build.js 合成；图、造句、单句练习在 gram-view.js），后面是按题型练。
 */
(function () {
  "use strict";
  const D = window.QCData, E = window.QuanchengExamEngine, C = window.QCCore, T = window.QCTopics, M = window.QCMe, L = window.QCLearn;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const ls = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 存不下就算了 */ } };
  const DONE = "quancheng_kn_done_v1", PREF = "quancheng_kn_pref_v1";
  const SUB = { 数学: ["math", T.MATH], 英语: ["en", []], 物理: ["physics", T.PHYS], 化学: ["chem", T.CHEM], 语文: ["cn", T.CN], 历史: ["his", T.HIS], 道法: ["df", T.DF], 地理: ["geo", T.GEO], 生物: ["bio", T.BIO] };
  const BOOK = { g7a: "七上", g7b: "七下", g8a: "八上", g8b: "八下", g9a: "九上", g9b: "九下", zk: "中考复习", p8a: "八上", p8b: "八下", p9a: "九上", p9b: "九下", pzk: "中考复习", c9a: "九上", c9b: "九下", czk: "中考复习", d7: "七年级", d8a: "八上", d8b: "八下", d9a: "九上", d9b: "九下", h7a: "七上", h7b: "七下", h8a: "八上", h8b: "八下", h9a: "九上", h9b: "九下", geo7a: "七上", geo7b: "七下", geo8a: "八上", geo8b: "八下", bio7a: "七上", bio7b: "七下", bio8a: "八上", bio8b: "八下" };
  const FULL = { 七上: "七年级上册", 七下: "七年级下册", 八上: "八年级上册", 八下: "八年级下册", 九上: "九年级上册", 九下: "九年级下册" };
  const FREQ = [[80, "几乎每套都考"], [50, "经常考"], [20, "有时考"], [-1, "较少单独考"]];
  const EN_TYPES = { 阅读理解: "读一篇短文，回答 4～5 个选择题", 完形填空: "短文里挖 10～15 个空，从四个选项里选", "还原选句（七选五）": "把五个句子放回短文里", 阅读填空: "短文里的空要自己写，有的给了提示词", 补全对话: "把对话里缺的句子补上", 情景运用: "看图或看情景，写一句英语", 词汇与句子: "根据首字母、中文写单词，或者改写句子", 单项选择: "一句话一个空，从选项里选" };

  let root = null, bank = null, at = null;
  const mem = {};
  const old = new Set(ls(DONE, []));   // 以前手动标的“学会了”
  const st = (o, sub) => M.plan().st[`${sub || at.sub}|${o.id}`] || {}, isOk = (o) => (st(o).k || 0) >= 3 || (old.has(o.id) && !st(o).k);
  const pref = Object.assign({ sub: "数学", by: "kind", size: 10 }, ls(PREF, {}));
  const S = { q: "", f: {}, more: 0 };
  const me = () => ls("quancheng_user_pref_v1", {});

  // ---------- 资料 ----------
  const script = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const { isZk, isMock } = window.QCFind;
  async function need(sub) {
    if (mem[sub]) return mem[sub];
    const c = SUB[sub];
    const [bk] = await Promise.all([bank || D.bank(), c && !(window.QC_KNOW || {})[c[0]] ? script(`data/know-${c[0]}.js?v=${window.QC_INDEX.fv[`know-${c[0]}`]}`) : 0]);
    bank = bk;
    const en = sub === "英语", ps = ((window.QC_INDEX && window.QC_INDEX.papers) || []).filter((p) => p.subject === sub && !p.same), zk = new Set(ps.filter(isZk).map((p) => p.id)), mk = new Set(ps.filter(isMock).map((p) => p.id));
    const rows = new Map(), add = (k, r) => { if (!rows.has(k)) rows.set(k, []); rows.get(k).push(r); };
    const mine = new Map(ps.map((p) => [p.id, p]));
    bank.r.forEach((r) => {
      const p = mine.get(bank.p[r[0]]); if (!p) return;
      const t = bank.t[r[3]], x = { paperId: p.id, secId: r[1], num: r[2], big: Boolean(r[4]), pts: r[5] || 0, ex: zk.has(p.id) ? 2 : mk.has(p.id) ? 1 : 0, p };
      add(t, x);
      if (sub === "物理") { if (/exp|实验|探究/i.test(x.secId) || t === "实验与综合") add("__sec_exp", x); if (/calc|draw|comp|计算|作图/i.test(x.secId) || x.big) add("__sec_calc", x); }
      if (x.big && ["历史", "道法", "地理", "生物"].includes(sub)) add("__" + { 历史: "his", 道法: "df", 地理: "geo", 生物: "bio" }[sub] + "_essay", x);
    });
    if (sub === "语文") ps.forEach((p) => { if (p.n && p.n[1]) add("__cn_writing", { paperId: p.id, secId: "", num: "", wr: true, ex: zk.has(p.id) ? 2 : mk.has(p.id) ? 1 : 0, p }); });
    const exN = zk.size + mk.size, all = exN < 5, cat = new Map(c[1]), types = (l) => l.filter((t) => rows.has(t)).map((t, i) => ({ id: `t${i + 1}`, name: t, key: t, kind: "按题型练", book: "", line: EN_TYPES[t], s: null }));
    if (en) { const { p: pid, r: of } = window.QC_KNOW.enRows; Object.entries(of).forEach(([id, l]) => l.forEach(([i, sec, num, pts]) => { const p = mine.get(pid[i]); if (p) add(id, { paperId: p.id, secId: sec, num, big: false, pts, ex: zk.has(p.id) ? 2 : mk.has(p.id) ? 1 : 0, p }); })); }
    const list = en ? [...window.QC_KNOW.en.map((s) => ({ id: s.id, name: s.name, key: s.name, kind: s.kind, book: "", line: s.say, gram: true, s })), ...types(Object.keys(EN_TYPES))] : window.QC_KNOW[c[0]].map((s) => ({ id: s.id, name: s.bankTopic, key: s.bankMode ? `__${s.bankMode}` : s.bankTopic, kind: cat.get(s.bankTopic) || { __cn_writing: "写作", __sec_exp: "实验和综合", __sec_calc: "实验和综合", __his_essay: "材料大题", __df_essay: "材料大题", __geo_essay: "读图大题", __bio_essay: "读图和实验大题" }[`__${s.bankMode}`] || "综合", book: BOOK[s.stage] || "", s }));
    list.forEach((o) => {
      o.rows = (rows.get(o.gram ? o.id : o.key) || []).sort((a, b) => b.ex - a.ex || Number(b.p.year || 0) - Number(a.p.year || 0) || a.paperId.localeCompare(b.paperId) || parseInt(a.num, 10) - parseInt(b.num, 10));
      const hit = new Set(o.rows.filter((r) => all || r.ex).map((r) => r.paperId));
      o.zk = new Set(o.rows.filter((r) => r.ex === 2).map((r) => r.paperId)).size; o.mk = new Set(o.rows.filter((r) => r.ex === 1).map((r) => r.paperId)).size; o.hit = o.gram ? o.s.hit : hit.size;
      o.pct = Math.round((o.hit / ((all ? ps.length : exN) || 1)) * 100); o.fr = FREQ.findIndex((f) => o.pct >= f[0]);
      o.avg = o.rows.filter((r) => all || r.ex).length / (hit.size || 1);
    });
    return (mem[sub] = { list, zkN: zk.size, mkN: mk.size, all, n: ps.length, en });
  }

  // ---------- 文字 ----------
  const tx = L.tx;
  const href = (sub, id) => `#/knowledge/${encodeURIComponent(sub)}${id ? "/" + id : ""}`;
  const unit = (o) => (at.sub === "英语" && !o.gram ? "篇" : o.key === "__cn_writing" ? "套" : "题");

  // ---------- 目录 ----------
  const subs = () => `<nav class="xf-nav kp-nav" aria-label="学科">${Object.keys(SUB).map((s) => `<a href="${href(s)}"${s === at.sub ? ' class="on" aria-current="page"' : ""}>${s}</a>`).join("")}</nav>`;
  const row = (o) => `<a class="kp-r${o.line ? " is-ln" : ""}${at.sub === "英语" ? " is-en" : ""}" href="${href(at.sub, o.id)}"><b>${esc(o.name)}${isOk(o) ? "<em>学会了</em>" : ""}</b>${o.line ? `<span class="kp-ln">${esc(o.line)}</span>` : `<span class="kp-bk">${esc(pref.by === "book" ? o.kind : o.book)}</span><span class="kp-fq${o.fr < 2 ? " is-hi" : ""}">${FREQ[o.fr][1]}</span>`}<span class="kp-n">${o.gram ? o.s.qn + (o.s.dr || []).length : o.rows.length} ${unit(o)}</span></a>`;
  function listHTML(d) {
    const q = S.q.trim().toLowerCase(), l = q ? d.list.filter((o) => (o.name + o.kind + (o.s ? o.s.say + o.s.parts.map((c) => c.t).join("") : "")).toLowerCase().includes(q)) : d.list;
    if (!l.length) return '<div class="empty"><h3>没有这个知识点</h3><p>换个说法试试，或者换一个学科。</p></div>';
    const by = d.en ? "kind" : pref.by === "book" && !d.list.some((o) => o.book) ? "kind" : pref.by, g = [];
    const key = (o) => (by === "book" ? FULL[o.book] || o.book : by === "freq" ? FREQ[o.fr][1] : o.kind);
    (by === "freq" ? l.slice().sort((a, b) => b.pct - a.pct || b.rows.length - a.rows.length) : l).forEach((o) => { const k = key(o); let x = g.find((y) => y.k === k); if (!x) g.push((x = { k, l: [] })); x.l.push(o); });
    if (by === "kind") { const od = [...new Set((SUB[at.sub] ? SUB[at.sub][1] : []).map((y) => y[1]))]; g.sort((a, b) => (od.indexOf(a.k) + 1 || 99) - (od.indexOf(b.k) + 1 || 99)); }
    return `<div class="panel xf-sheet kp-sheet">${g.map((x) => `<section class="xf-sec"><h2>${esc(x.k)}</h2><div class="kp-list">${x.l.map(row).join("")}</div></section>`).join("")}</div>`;
  }
  function home(d) {
    const book = d.list.some((o) => o.book), ok = d.list.filter((o) => isOk(o)).length;
    return `${subs()}<div class="xf-h wd-h"><div><h1>${at.sub}知识点</h1><p>${d.en ? `先学语法，一共 ${d.list.filter((o) => o.gram).length} 个，从上往下学最顺。例句和题都来自济南的试卷。最下面可以按题型练。${ok ? `已经学会 ${ok} 个。` : ""}` : `一共 ${d.list.length} 个。点开一个，先看讲解和例题，再练济南试卷里考它的题。${ok ? `已经学会 ${ok} 个。` : ""}`}</p></div></div>
      <div class="wd-tools kp-tools">${d.en ? "" : `<div class="xf-ds" role="group" aria-label="怎样排">${[["kind", "按内容分"], book && ["book", "按年级分"], ["freq", "按考得多少分"]].filter(Boolean).map(([k, t]) => `<button type="button" class="${pref.by === k || (k === "kind" && pref.by === "book" && !book) ? "on" : ""}" data-kp-by="${k}">${t}</button>`).join("")}</div>`}<label class="wd-q"><input type="search" value="${esc(S.q)}" placeholder="找知识点" aria-label="找知识点" data-kp-q /></label></div>
      <div id="kpList">${listHTML(d)}</div>${d.en ? "" : `<p class="xf-note kp-note">“考得多少”是数出来的：${d.all ? `${d.n} 套济南试卷里，有几套考了它。` : `${d.zkN ? `${d.zkN} 套济南中考真题和` : ""} ${d.mkN} 套一模、二模、三模里，有几套考了它。八成以上写“几乎每套都考”，五成以上写“经常考”，两成以上写“有时考”。`}</p>`}`;
  }

  // ---------- 一个知识点 ----------
  const picked = (o) => o.rows.filter((r) => (!S.f.g || r.p.grade === S.f.g) && (!S.f.x || r.ex) && (!S.f.t || (S.f.t === "big") === Boolean(r.big)));
  function drill(o) {
    if (o.gram) return `<div class="xf-ds is-in">${[5, 10, 20].map((n) => `<button type="button" class="${pref.size === n ? "on" : ""}" data-kp-f="n" data-v="${n}">${n} 题</button>`).join("")}</div><div class="wd-act is-s"><button type="button" class="btn btn-primary btn-lg" data-kp-go>开始练</button><p class="kp-cnt">一共 ${o.s.qn + (o.s.dr || []).length} 题，先出没做过的</p></div>`;
    const fresh = window.QCPractice.fresh, l = picked(o), nw = l.filter((r) => fresh(r)).length, en = at.sub === "英语";
    const seg = (k, arr) => `<div class="xf-ds is-in">${arr.map(([v, t]) => `<button type="button" class="${String(k === "n" ? pref.size : S.f[k] || "") === String(v) ? "on" : ""}" data-kp-f="${k}" data-v="${v}">${t}</button>`).join("")}</div>`;
    const gs = ["七年级", "八年级", "九年级", "高一", "高二", "高三"].filter((g) => o.rows.some((r) => r.p.grade === g)), ex = o.rows.filter((r) => r.ex).length, big = o.rows.filter((r) => r.big).length;
    const line = [];
    if (gs.length > 1) line.push(["年级", seg("g", [["", "都要"], ...gs.map((g) => [g, g])])]);
    if (ex && ex < o.rows.length) line.push(["范围", seg("x", [["", "所有试卷"], [1, "只要中考和模拟考"]])]);
    if (big && big < o.rows.length && !en) line.push(["题型", seg("t", [["", "都要"], ["small", "选择、填空"], ["big", "解答题"]])]);
    if (!en) line.push(["题数", seg("n", [[5, "5 题"], [10, "10 题"], [20, "20 题"]])]);
    return `<dl class="kp-pick">${line.map(([t, h]) => `<div><dt>${t}</dt><dd>${h}</dd></div>`).join("")}</dl>
      <div class="wd-act is-s"><button type="button" class="btn btn-primary btn-lg" data-kp-go${l.length ? "" : " disabled"}>开始练</button><p class="kp-cnt">${l.length ? `符合的有 ${l.length} ${unit(o)}，${nw === l.length ? "都没做过" : nw ? `其中 ${nw} ${unit(o)}没做过，先出这些` : "都做过了，再练一遍"}` : "这样选没有题，换一个条件"}</p></div>`;
  }
  function papersHTML(o) {
    const g = []; o.rows.forEach((r) => { let x = g.find((y) => y.id === r.paperId); if (!x) g.push((x = { id: r.paperId, p: r.p, l: [] })); x.l.push(r); });
    const n = S.more || 24;
    return `<div class="wd-ps kp-ps">${g.slice(0, n).map((x) => `<a class="wd-src" href="#/p/${encodeURIComponent(x.id)}${x.l[0].secId ? `/${encodeURIComponent(x.l[0].secId)}${x.l[0].num ? "/" + encodeURIComponent(x.l[0].num) : ""}` : ""}">${esc(window.QCFind.label(x.p))}${x.l[0].num ? `<small>第 ${esc(x.l.slice(0, 4).map((r) => r.num).join("、"))}${x.l.length > 4 ? " 等" : ""} 题</small>` : ""}</a>`).join("")}</div>${g.length > n ? `<p class="wd-moreb"><button type="button" class="btn" data-kp-more>再看 ${Math.min(60, g.length - n)} 套</button></p>` : ""}`;
  }
  // 学会一个知识点的三步，做到哪一步、哪天该做下一步
  const DAY = (d) => { const n = M.gap(M.today(), d); return n <= 0 ? "今天" : n === 1 ? "明天" : n === 2 ? "后天" : `${+d.slice(5, 7)} 月 ${+d.slice(8)} 日`; };
  function steps(o) {
    const s = st(o), k = isOk(o) ? 3 : s.k || 0, wr = o.key === "__cn_writing", l = [["一步一步学", `一屏只讲一件事，看完马上考一下。大约 ${Math.max(5, Math.round(o.s.parts.length * 2.5))} 分钟`, "learn"], wr ? ["写一篇", "挑一道济南的作文题，写完对照范文看", "papers"] : ["再练 5 道", "都是济南试卷里的题，隔几天再做，看看还会不会", "do1"], wr ? null : ["考自己 5 道", "再隔几天，对 4 道以上才算真的会了", "do2"]].filter(Boolean);
    return `<ol class="kp-step">${l.map(([t, w, a], i) => { const ok = k > i, now = k === i || (wr && i === 1 && k >= 1), lg = now && i < 3; return `<li class="${ok ? "ok" : now ? "on" : ""}"><i>${ok ? E.ICO.check || "✓" : i + 1}</i><div><b>${t}</b><span>${ok && i === 0 && k < 3 && s.due && !wr ? "看懂了" : w}${now && i && s.due ? `。${M.gap(M.today(), s.due) <= 0 ? "今天就可以做" : `${DAY(s.due)}做最合适`}` : ""}</span></div>${ok || lg ? `<button type="button" class="btn${now && !(ok && wr) ? " btn-primary" : ""}" data-kp-do="${a}">${ok ? "再来一遍" : "开始"}</button>` : ""}</li>`; }).join("")}</ol>${k < 3 ? '<p class="xf-note">已经会了？<button type="button" class="btn-link" data-kp-ok>直接标成学会了</button></p>' : '<p class="kp-okd">这个知识点学会了。<button type="button" class="btn-link" data-kp-ok>还想再学一遍</button></p>'}`;
  }
  const oftenT = (d, o) => (o.gram ? (o.rows.length > 4 ? `济南的试卷里，有 ${o.rows.length} 道题直接考它。` : "试卷上很少单独考它，读句子、写句子都要用到。") : d.all ? `${d.n} 套济南试卷里，${o.hit} 套考了它。` : [d.zkN && o.zk ? `${d.zkN} 套济南中考真题里 ${o.zk} 套考了它` : "", `${d.mkN} 套一模、二模、三模里 ${o.mk} 套考了它`].filter(Boolean).join("，") + "。");
  function one(d, o) {
    const s = o.s, sub = at.sub, i = d.list.indexOf(o), a = d.list[i - 1], b = d.list[i + 1], wr = o.key === "__cn_writing", t = (x) => tx(x, sub);
    return `<p class="xf-crumb"><a href="${href(sub)}">${sub}知识点</a><span>${esc(o.kind)}</span></p>
      <div class="xf-h wd-h"><div><h1>${esc(o.name)}</h1><p>${s ? t(s.say) : esc(o.line)}</p>${s && (!o.gram || o.rows.length) ? `<p class="kp-of">${o.gram ? "" : `${FREQ[o.fr][1]}。`}${oftenT(d, o)}</p>` : ""}</div></div>
      <div class="panel xf-sheet kp-one">
      ${s ? `<section class="xf-sec"><h2>${wr ? "两步" : "三步"}学会它</h2><div id="kpStep">${steps(o)}</div></section>
      <section class="xf-sec"><h2>讲解</h2><div><p class="kp-hd"><span>一共 ${s.parts.length} 个小点，点开看</span><button type="button" class="btn-link" data-kp-all>全部展开</button></p><div class="kp-ls">${s.parts.map((p, n) => `<details class="kp-pt"><summary><i>${n + 1}</i><b>${t(p.t)}</b><span>${t(p.say)}</span>${E.ICO.chev || ""}</summary><div class="kl-in">${L.partHTML(p, sub)}</div></details>`).join("")}</div></div></section>
      ${(s.rem || []).length ? `<section class="xf-sec" id="kpRem"><h2>要记住的</h2><div><p class="kp-hd"><span>先自己想，想好了点开对一对</span><button type="button" class="btn-link" data-kp-rem>全部打开</button></p><ul class="kl-rem">${s.rem.map(([x, y]) => `<li><button type="button" data-kp-one><b>${t(x)}</b><span>${t(y)}</span></button></li>`).join("")}</ul><div class="wd-act is-s" id="kpSeen"></div></div></section>` : ""}
      ${(s.err || []).length ? `<section class="xf-sec"><h2>容易错的</h2><ul class="kp-err">${s.err.map(([x, y]) => `<li><p class="no"><i>${E.ICO.cross || "×"}</i><span>${t(x)}</span></p><p class="ok"><i>${E.ICO.check || "✓"}</i><span>${t(y)}</span></p></li>`).join("")}</ul></section>` : ""}
      ${(s.ask || []).length ? `<section class="xf-sec"><h2>试卷上怎么考</h2><div class="kp-ls">${s.ask.map((x) => `<details class="kp-pt is-ask"${x.q && x.q[0] ? ` data-eg="${esc(x.q[0])}"` : ""}><summary><b>${t(x.t)}</b><span>${t(x.how)}</span>${x.q && x.q[0] ? `<u>看例题</u>` : ""}</summary><div class="kl-in"><div class="x-load"><i></i></div></div></details>`).join("")}</div></section>` : ""}` : ""}
      ${o.gram && s.sn ? `<section class="xf-sec"><h2>试卷里的句子</h2><div id="kpSents"><div class="x-load"><i></i></div></div></section>` : ""}
      <section class="xf-sec" id="kpDrill"><h2>${wr ? "试卷里的作文题" : s ? "想多练一些" : "练这一类题"}</h2><div>${wr ? papersHTML(o) : `<div id="kpPick">${drill(o)}</div>${o.gram && !o.rows.length ? "" : `<details class="xf-fold kp-where"><summary>这些题在哪些试卷里</summary><div id="kpPs">${papersHTML(o)}</div></details>`}`}</div></section></div>
      <nav class="kp-pn">${a ? `<a href="${href(sub, a.id)}"><small>上一个</small>${esc(a.name)}</a>` : "<span></span>"}${b ? `<a href="${href(sub, b.id)}"><small>下一个</small>${esc(b.name)}</a>` : ""}</nav>`;
  }

  // ---------- 点击 ----------
  let bound = false;
  function bind() {
    if (bound) return; bound = true;
    const live = () => root && root.isConnected && at && /^#\/knowledge/.test(location.hash);
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || !live()) return; const d = b.dataset, K = mem[at.sub], o = K && K.list.find((x) => x.id === at.id);
      if ("kpBy" in d) { pref.by = d.kpBy; put(PREF, pref); draw(); return; }
      if ("kpF" in d) { if (d.kpF === "n") { pref.size = +d.v; put(PREF, pref); } else S.f[d.kpF] = d.v; $("#kpPick").innerHTML = drill(o); return; }
      if (d.kpDo === "learn") { location.hash = `${href(at.sub, o.id)}/learn`; return; }
      if (d.kpDo === "papers") { $("#kpDrill").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (d.kpDo) { const n = d.kpDo === "do2" ? 2 : 1; if (o.gram) { window.QCGram.run(o, 5, n); return; } M.startDoing({ sub: at.sub, id: o.id, name: o.name, step: n }); window.QCPractice.startCustom(o.name, M.rowsFor(o, n), 5); return; }
      if ("kpAll" in d) { const l = [...root.querySelectorAll(".kp-pt:not(.is-ask)")], on = l.some((x) => !x.open); l.forEach((x) => { x.open = on; }); b.textContent = on ? "全部收起" : "全部展开"; return; }
      if ("kpOne" in d) { b.classList.toggle("on"); return; }
      if ("kpRem" in d) { const l = [...root.querySelectorAll("[data-kp-one]")], on = l.some((x) => !x.classList.contains("on")); l.forEach((x) => x.classList.toggle("on", on)); b.textContent = on ? "全部盖住" : "全部打开"; return; }
      if ("kpSeen" in d) { M.stepSeen(at.sub, o.id); location.hash = "#/study"; return; }
      if ("kpMore" in d) { S.more = (S.more || 24) + 60; const box = $("#kpPs"); if (box) box.innerHTML = papersHTML(o); else draw(); return; }
      if ("kpOk" in d) { const ok = isOk(o), p = M.plan(); if (ok) { delete p.st[`${at.sub}|${o.id}`]; M.savePlan(p); old.delete(o.id); put(DONE, [...old]); M.clear(); } else M.stepDone(at.sub, o.id, o.name, 0, 1, 1, true); $("#kpStep").innerHTML = steps(o); return; }
      if ("kpGo" in d && o.gram) window.QCGram.run(o, pref.size, 0);
      else if ("kpGo" in d) window.QCPractice.startCustom(o.name, picked(o), at.sub === "英语" ? (o.name === "阅读理解" ? 2 : 1) : pref.size);
    });
    root.addEventListener("toggle", (e) => { const b = e.target; if (live() && b.matches && b.matches(".is-ask[data-eg]") && b.open && !b.dataset.ok) { b.dataset.ok = 1; const g = b.querySelector(".kl-in"); if (at.sub === "英语") window.QCGram.example(g, at.id, b.dataset.eg); else L.example(g, b.dataset.eg); } }, true);
    root.addEventListener("input", (e) => { if (live() && e.target.matches("[data-kp-q]")) { S.q = e.target.value; $("#kpList").innerHTML = listHTML(mem[at.sub]); } });
  }
  const $ = (s) => root.querySelector(s);
  function draw() {
    const d = mem[at.sub], o = at.id && d.list.find((x) => x.id === at.id);
    root.innerHTML = o ? one(d, o) : home(d);
    document.title = o ? `${o.name} - ${at.sub}知识点 - 济南本地题库` : `${at.sub}知识点 - 济南本地题库`;
    if (o && o.gram && $("#kpSents")) window.QCGram.sents($("#kpSents"), o.id, 5);
    if (o && E.typesetMath) requestAnimationFrame(() => E.typesetMath(root));
  }
  // 以前的网址也要能用：#/knowledge/math、#/knowledge?s=物理&step=p05、#/knowledge/m09
  const OLD = { math: "数学", physics: "物理", phy: "物理", chemistry: "化学", chem: "化学", chinese: "语文", cn: "语文", history: "历史", his: "历史", daofa: "道法", politics: "道法", df: "道法", geography: "地理", geo: "地理", biology: "生物", bio: "生物", english: "英语", en: "英语" }, IDS = { m: "数学", p: "物理", c: "化学", cn: "语文", h: "历史", d: "道法", g: "地理", b: "生物", e: "英语" };
  async function render(el, path, qs) {
    root = el; bind();
    const seg = String(path || "").split("/").filter(Boolean), p = new URLSearchParams(qs || ""), all = [...seg, p.get("s") || p.get("sub") || "", p.get("step") || ""];
    let sub = "", id = "";
    all.forEach((x) => { const y = x.toLowerCase(), m = y.match(/^([a-z]{1,2})(\d+)$/); if (x in SUB) sub = x; else if (OLD[y]) sub = OLD[y]; else if (m && IDS[m[1]]) { sub = sub || IDS[m[1]]; id = y; } else if (m && m[1] === "t") id = y; else if (x && seg[1] === x) id = x; });
    sub = sub || pref.sub || "数学"; if (sub !== pref.sub) S.q = "";
    pref.sub = sub; put(PREF, pref);
    if (!at || at.id !== id || at.sub !== sub) { S.more = 0; const g = p.get("g") || me().grade || ""; S.f = { g: "", x: "", t: "" }; S.g0 = g; }
    const act = seg[seg.length - 1]; at = { sub, id };
    if (!mem[sub]) {
      el.innerHTML = `${subs()}<div class="x-load"><i></i></div>`;
      try { await need(sub); } catch { if (root === el) el.innerHTML = `${subs()}<div class="empty"><h3>没有加载出来</h3><p>看看网络，再试一次。</p><a class="btn btn-primary" href="" onclick="location.reload();return false">重新加载</a></div>`; return; }
      if (at.sub !== sub || at.id !== id || !/^#\/knowledge/.test(location.hash)) return;
    }
    const o = mem[sub].list.find((x) => x.id === id);
    if (o && S.g0 && o.rows.filter((r) => r.p.grade === S.g0).length >= 5) S.f.g = S.g0;
    draw();
    if (o && o.s && act === "learn") L.open(o, sub, href(sub, id));
    if (o && o.s && act === "rem") { const x = $("#kpRem"); if (x) { x.scrollIntoView({ block: "start" }); $("#kpSeen").innerHTML = '<button type="button" class="btn btn-primary" data-kp-seen>都记住了</button>'; } }
  }
  window.QCKnowledge = { render, subs: () => subs(), need };
})();
