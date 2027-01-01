/**
 * 知识点（#/knowledge）：看讲解和练这一类真题，合在一个板块。以前的“所有知识点”和“专项练习”都在这里。
 * #/knowledge/数学            目录：左边大类，右边一行一个知识点
 * #/knowledge/数学/m09        一个知识点：讲解 → 例题 → 练试卷里考它的题
 * 讲解在 data/*-ladder.js，题目在 data/bank.js，两边用同一个名字（bankTopic）对上。英语语法在 grammar-view.js。
 */
(function () {
  "use strict";
  const D = window.QCData, E = window.QuanchengExamEngine, UI = window.QCUI, C = window.QCCore, T = window.QCTopics;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const ls = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 存不下就算了 */ } };
  const V = "2", DONE = "quancheng_kn_done_v1", PREF = "quancheng_kn_pref_v1";
  const SUB = {
    数学: ["MATH", "math", T.MATH], 英语: null, 物理: ["PHYSICS", "physics", T.PHYS], 化学: ["CHEM", "chem", T.CHEM], 语文: ["CN", "cn", T.CN],
    历史: ["HIS", "his", T.HIS], 道法: ["DF", "df", T.DF], 地理: ["GEO", "geo", T.GEO], 生物: ["BIO", "bio", T.BIO]
  };
  const BOOK = { g7a: "七上", g7b: "七下", g8a: "八上", g8b: "八下", g9a: "九上", g9b: "九下", zk: "中考复习", p8a: "八上", p8b: "八下", p9a: "九上", p9b: "九下", pzk: "中考复习", c9a: "九上", c9b: "九下", czk: "中考复习", d7: "七年级", d8a: "八上", d8b: "八下", d9a: "九上", d9b: "九下", h7a: "七上", h7b: "七下", h8a: "八上", h8b: "八下", h9a: "九上", h9b: "九下", geo7a: "七上", geo7b: "七下", geo8a: "八上", geo8b: "八下", bio7a: "七上", bio7b: "七下", bio8a: "八上", bio8b: "八下" };
  const FULL = { 七上: "七年级上册", 七下: "七年级下册", 八上: "八年级上册", 八下: "八年级下册", 九上: "九年级上册", 九下: "九年级下册" };
  const FREQ = [[80, "几乎每套都考"], [50, "经常考"], [20, "有时考"], [-1, "较少单独考"]];
  const EN_TYPES = { 阅读理解: "读一篇短文，回答 4～5 个选择题", 完形填空: "短文里挖 10～15 个空，从四个选项里选", "还原选句（七选五）": "把五个句子放回短文里", 阅读填空: "短文里的空要自己写，有的给了提示词", 补全对话: "把对话里缺的句子补上", 情景运用: "看图或看情景，写一句英语", 词汇与句子: "根据首字母、中文写单词，或者改写句子", 单项选择: "一句话一个空，从选项里选" };

  let root = null, bank = null, at = null;
  const mem = {};
  const done = new Set(ls(DONE, []));
  const pref = Object.assign({ sub: "数学", by: "kind", size: 10 }, ls(PREF, {}));
  const S = { q: "", f: {}, more: 0 };
  const me = () => ls("quancheng_user_pref_v1", {});

  // ---------- 资料 ----------
  const script = (src) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const isZk = (p) => /中考真题|zhongkao|\bzk\b/i.test(`${p.term || ""} ${p.examType || ""} ${p.id}`) && !/模/.test(`${p.term || ""} ${p.title || ""}`);
  const isMock = (p) => !isZk(p) && !/-a-/.test(p.id) && !/期中|期末|月考|学情自测|开学|摸底|周测|单元|贯通/.test(`${p.term || ""} ${p.examType || ""} ${p.id} ${p.title || ""}`) && /一模|二模|三模|mock|ym[123]|中考模拟|学考.*模拟|冲刺联考/i.test(`${p.term || ""} ${p.examType || ""} ${p.id} ${p.title || ""}`);
  async function need(sub) {
    if (mem[sub]) return mem[sub];
    const c = SUB[sub];
    const [bk] = await Promise.all([bank || D.bank(), c && !window[`QC_${c[0]}_LADDER`] ? script(`data/${c[1]}-ladder.js?v=${V}`) : 0]);
    bank = bk;
    const ps = ((window.QC_INDEX && window.QC_INDEX.papers) || []).filter((p) => p.subject === sub), zk = new Set(ps.filter(isZk).map((p) => p.id)), mk = new Set(ps.filter(isMock).map((p) => p.id));
    const rows = new Map(), add = (k, r) => { if (!rows.has(k)) rows.set(k, []); rows.get(k).push(r); };
    const mine = new Map(ps.map((p) => [p.id, p]));
    bank.r.forEach((r) => {
      const p = mine.get(bank.p[r[0]]); if (!p) return;
      const t = bank.t[r[3]], x = { paperId: p.id, secId: r[1], num: r[2], big: Boolean(r[4]), ex: zk.has(p.id) ? 2 : mk.has(p.id) ? 1 : 0, p };
      add(t, x);
      if (sub === "物理") { if (/exp|实验|探究/i.test(x.secId) || t === "实验与综合") add("__sec_exp", x); if (/calc|draw|comp|计算|作图/i.test(x.secId) || x.big) add("__sec_calc", x); }
      if (x.big && ["历史", "道法", "地理", "生物"].includes(sub)) add("__" + { 历史: "his", 道法: "df", 地理: "geo", 生物: "bio" }[sub] + "_essay", x);
    });
    if (sub === "语文") ps.forEach((p) => { if (p.n && p.n[1]) add("__cn_writing", { paperId: p.id, secId: "", num: "", wr: true, ex: zk.has(p.id) ? 2 : mk.has(p.id) ? 1 : 0, p }); });
    const exN = zk.size + mk.size, all = exN < 5, cat = new Map(c ? c[2] : []);
    const list = c ? window[`QC_${c[0]}_LADDER`].steps.map((s) => ({ id: s.id, name: s.bankTopic, key: s.bankMode ? `__${s.bankMode}` : s.bankTopic, kind: cat.get(s.bankTopic) || { __cn_writing: "写作", __sec_exp: "实验和综合", __sec_calc: "实验和综合", __his_essay: "材料大题", __df_essay: "材料大题", __geo_essay: "读图大题", __bio_essay: "读图和实验大题" }[`__${s.bankMode}`] || "综合", book: BOOK[s.stage] || "", s }))
      : Object.keys(EN_TYPES).filter((t) => rows.has(t)).map((t, i) => ({ id: `t${i + 1}`, name: t, key: t, kind: "按题型练", book: "", line: EN_TYPES[t], s: null }));
    list.forEach((o) => {
      o.rows = (rows.get(o.key) || []).sort((a, b) => b.ex - a.ex || Number(b.p.year || 0) - Number(a.p.year || 0) || a.paperId.localeCompare(b.paperId) || parseInt(a.num, 10) - parseInt(b.num, 10));
      const hit = new Set(o.rows.filter((r) => all || r.ex).map((r) => r.paperId));
      o.zk = new Set(o.rows.filter((r) => r.ex === 2).map((r) => r.paperId)).size; o.mk = new Set(o.rows.filter((r) => r.ex === 1).map((r) => r.paperId)).size; o.hit = hit.size;
      o.pct = Math.round((hit.size / ((all ? ps.length : exN) || 1)) * 100); o.fr = FREQ.findIndex((f) => o.pct >= f[0]);
      o.avg = o.rows.filter((r) => all || r.ex).length / (hit.size || 1);
    });
    return (mem[sub] = { list, zkN: zk.size, mkN: mk.size, all, n: ps.length, en: !c });
  }

  // ---------- 文字 ----------
  function tx(str, sub) {
    str = String(str ?? ""); if (str.split("**").length % 2 === 0) str = str.replace(/\*\*/g, "");
    const keep = [], raw = (C.typo ? C.typo(String(str ?? ""), sub) : String(str ?? "")).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, a, b) => { keep.push(`<span class="mx${a ? " mx-display" : ""}" data-tex="${esc(a || b)}">${esc(a || b)}</span>`); return `\u0001${keep.length - 1}\u0002`; });
    return esc(raw).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n+/g, "<br>").replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
  }
  // 一段里有 ①②③ 的，拆成一条一条；没有的，超过两句就一句一行
  function para(str, sub) {
    const t = String(str || "").trim(), m = t.split(/(?=[①②③④⑤⑥⑦⑧⑨⑩])/);
    if (m.length > 2) {
      const head = /^[①-⑩]/.test(m[0]) ? "" : m.shift();
      const last = m.pop(), k = last.search(/。(?=[^。]{6,})/), tail = k > 0 ? last.slice(k + 1) : "";
      m.push(k > 0 ? last.slice(0, k + 1) : last);
      return `${head ? `<p>${tx(head, sub)}</p>` : ""}<ol>${m.map((x) => `<li>${tx(x.replace(/^[①-⑩]\s*/, "").replace(/[；;，,]\s*$/, "。"), sub)}</li>`).join("")}</ol>${tail ? `<p>${tx(tail, sub)}</p>` : ""}`;
    }
    const s = t.split(/(?<=。)(?=[^”’）)」』])/).filter(Boolean);
    return s.length > 2 ? `<ul>${s.map((x) => `<li>${tx(x, sub)}</li>`).join("")}</ul>` : `<p>${tx(t, sub)}</p>`;
  }
  const lead = (x, sub) => { const m = String(x).match(/^([^：:$]{2,34})[：:]([\s\S]+)$/); return m ? `<b>${tx(m[1], sub)}</b><span>${tx(m[2].trim(), sub)}</span>` : `<span>${tx(x, sub)}</span>`; };
  const href = (sub, id) => `#/knowledge/${encodeURIComponent(sub)}${id ? "/" + id : ""}`;
  const unit = (o) => (at.sub === "英语" ? "篇" : o.key === "__cn_writing" ? "套" : "题");

  // ---------- 目录 ----------
  const subs = () => `<nav class="xf-nav kp-nav" aria-label="学科">${Object.keys(SUB).map((s) => `<a href="${href(s)}"${s === at.sub ? ' class="on" aria-current="page"' : ""}>${s}</a>`).join("")}</nav>`;
  const row = (o) => `<a class="kp-r${o.line ? " is-ln" : ""}" href="${href(at.sub, o.id)}"><b>${esc(o.name)}${done.has(o.id) ? "<em>学会了</em>" : ""}</b>${o.line ? `<span class="kp-ln">${esc(o.line)}</span>` : `<span class="kp-bk">${esc(pref.by === "book" ? o.kind : o.book)}</span><span class="kp-fq${o.fr < 2 ? " is-hi" : ""}">${FREQ[o.fr][1]}</span>`}<span class="kp-n">${o.rows.length} ${unit(o)}</span></a>`;
  function listHTML(d) {
    const q = S.q.trim().toLowerCase(), l = q ? d.list.filter((o) => (o.name + o.kind + (o.s ? o.s.title + o.s.chapter + (o.s.concepts || []).map((c) => c.name).join("") : "")).toLowerCase().includes(q)) : d.list;
    if (!l.length) return '<div class="empty"><h3>没有这个知识点</h3><p>换个说法试试，或者换一个学科。</p></div>';
    const by = d.en ? "kind" : pref.by === "book" && !d.list.some((o) => o.book) ? "kind" : pref.by, g = [];
    const key = (o) => (by === "book" ? FULL[o.book] || o.book : by === "freq" ? FREQ[o.fr][1] : o.kind);
    (by === "freq" ? l.slice().sort((a, b) => b.pct - a.pct || b.rows.length - a.rows.length) : l).forEach((o) => { const k = key(o); let x = g.find((y) => y.k === k); if (!x) g.push((x = { k, l: [] })); x.l.push(o); });
    if (by === "kind") { const od = [...new Set((SUB[at.sub] ? SUB[at.sub][2] : []).map((y) => y[1]))]; g.sort((a, b) => (od.indexOf(a.k) + 1 || 99) - (od.indexOf(b.k) + 1 || 99)); }
    return `<div class="panel xf-sheet kp-sheet">${g.map((x) => `<section class="xf-sec"><h2>${esc(x.k)}</h2><div class="kp-list">${x.l.map(row).join("")}</div></section>`).join("")}</div>`;
  }
  function home(d) {
    const book = d.list.some((o) => o.book), ok = d.list.filter((o) => done.has(o.id)).length, gr = window.QCGrammar && d.en ? window.QCGrammar.listHTML() : "";
    return `${subs()}<div class="xf-h wd-h"><div><h1>${at.sub}知识点</h1><p>${d.en ? (gr ? "先把语法学明白，再按题型练。题目都来自济南的试卷。" : "挑一种题型，只练这一种。题目都来自济南的试卷，先出没做过的。") : `一共 ${d.list.length} 个。点开一个，先看讲解和例题，再练济南试卷里考它的题。${ok ? `已经学会 ${ok} 个。` : ""}`}</p></div></div>
      ${gr}${d.en ? "" : `<div class="wd-tools kp-tools"><div class="xf-ds" role="group" aria-label="怎样排">${[["kind", "按内容分"], book && ["book", "按年级分"], ["freq", "按考得多少分"]].filter(Boolean).map(([k, t]) => `<button type="button" class="${pref.by === k || (k === "kind" && pref.by === "book" && !book) ? "on" : ""}" data-kp-by="${k}">${t}</button>`).join("")}</div><label class="wd-q"><input type="search" value="${esc(S.q)}" placeholder="找知识点" aria-label="找知识点" data-kp-q /></label></div>`}
      <div id="kpList">${listHTML(d)}</div>${d.en ? "" : `<p class="xf-note kp-note">“考得多少”是数出来的：${d.all ? `${d.n} 套济南试卷里，有几套考了它。` : `${d.zkN ? `${d.zkN} 套济南中考真题和` : ""} ${d.mkN} 套一模、二模、三模里，有几套考了它。八成以上写“几乎每套都考”，五成以上写“经常考”，两成以上写“有时考”。`}</p>`}`;
  }

  // ---------- 一个知识点 ----------
  const picked = (o) => o.rows.filter((r) => (!S.f.g || r.p.grade === S.f.g) && (!S.f.x || r.ex) && (!S.f.t || (S.f.t === "big") === Boolean(r.big)));
  function drill(o) {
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
    return `<div class="wd-ps kp-ps">${g.slice(0, n).map((x) => `<a class="wd-src" href="#/p/${encodeURIComponent(x.id)}${x.l[0].secId ? `/${encodeURIComponent(x.l[0].secId)}${x.l[0].num ? "/" + encodeURIComponent(x.l[0].num) : ""}` : ""}">${esc(x.p.shortTitle || x.p.title)}${x.l[0].num ? `<small>第 ${esc(x.l.slice(0, 4).map((r) => r.num).join("、"))}${x.l.length > 4 ? " 等" : ""} 题</small>` : ""}</a>`).join("")}</div>${g.length > n ? `<p class="wd-moreb"><button type="button" class="btn" data-kp-more>再看 ${Math.min(60, g.length - n)} 套</button></p>` : ""}`;
  }
  function one(d, o) {
    const s = o.s, sub = at.sub, i = d.list.indexOf(o), a = d.list[i - 1], b = d.list[i + 1], ok = done.has(o.id), wr = o.key === "__cn_writing";
    const often = d.all ? `${d.n} 套济南试卷里，${o.hit} 套考了它，考到的卷子平均每套 ${o.avg.toFixed(1)} 题。` : [d.zkN ? `${d.zkN} 套济南中考真题里，${o.zk ? `${o.zk} 套考了它` : "没有单独考它"}` : "", `${d.mkN} 套一模、二模、三模里，${o.mk} 套考了它`].filter(Boolean).join("；") + "。";
    return `<p class="xf-crumb"><a href="${href(sub)}">${sub}知识点</a><span>${esc(o.kind)}</span></p>
      <div class="xf-h wd-h"><div><h1>${esc(o.name)}</h1><p>${s ? tx(s.summary, sub) : esc(o.line)}</p></div><div class="wd-act">${wr ? "" : `<button type="button" class="btn btn-primary" data-kp-jump>练这一类题</button>`}${s ? `<button type="button" class="btn${ok ? " on" : ""}" data-kp-ok>${ok ? "学会了" : "标成学会了"}</button>` : ""}</div></div>
      <div class="panel xf-sheet kp-one">
      ${s ? `<section class="xf-sec"><h2>考得多不多</h2><div><p class="xf-big">${FREQ[o.fr][1]}</p><p class="kp-p">${often}</p><div class="kp-t">${para(s.jinanFocus, sub)}</div></div></section>
      <section class="xf-sec"><h2>先弄懂</h2><div>${s.concepts.map((c) => `<div class="kp-c"><h3>${tx(c.name, sub)}</h3><div class="kp-t">${para(c.detail, sub)}</div></div>`).join("")}</div></section>
      ${(s.formulas || []).length ? `<section class="xf-sec"><h2>要记住的</h2><ul class="kp-rem">${s.formulas.map((f) => `<li>${lead(f, sub)}</li>`).join("")}</ul></section>` : ""}
      ${(s.pitfalls || []).length ? `<section class="xf-sec"><h2>容易错的</h2><ul class="kp-rem">${s.pitfalls.map((f) => `<li>${lead(f, sub)}</li>`).join("")}</ul></section>` : ""}
      <section class="xf-sec"><h2>例题</h2><div>${s.examples.map((x, k) => `<div class="kp-ex"><h3>例 ${k + 1}</h3><p class="kp-stem">${tx(x.stem, sub)}</p><details class="xf-fold kp-sol"><summary>看做法</summary><div><p>${tx(x.idea, sub)}</p><ol>${(x.steps || []).map((y) => `<li>${tx(y.replace(/^第[一二三四五六七八]步[：:]\s*/, "").replace(/^第[一二三四五六七八]步[（(]([^）)]*)[）)][：:]?\s*/, "$1："), sub)}</li>`).join("")}</ol><p class="kp-ans"><b>答案</b><span>${tx(x.answer, sub)}</span></p><p class="kp-ans"><b>记住</b><span>${tx(x.takeaway, sub)}</span></p></div></details></div>`).join("")}</div></section>` : ""}
      <section class="xf-sec" id="kpDrill"><h2>${wr ? "试卷里的作文题" : "练这一类题"}</h2><div>${wr ? papersHTML(o) : `<div id="kpPick">${drill(o)}</div><details class="xf-fold kp-where"><summary>这些题在哪些试卷里</summary><div id="kpPs">${papersHTML(o)}</div></details>`}</div></section>
      ${s ? `<section class="xf-sec"><h2>前后的知识</h2><dl class="wd-facts kp-ba"><div><dt>先要会</dt><dd>${tx(s.prereq, sub)}</dd></div><div><dt>后面用在</dt><dd>${tx(s.nextLink, sub)}</dd></div></dl></section>` : ""}</div>
      <nav class="kp-pn">${a ? `<a href="${href(sub, a.id)}"><small>上一个</small>${esc(a.name)}</a>` : "<span></span>"}${b ? `<a href="${href(sub, b.id)}"><small>下一个</small>${esc(b.name)}</a>` : ""}</nav>`;
  }

  // ---------- 点击 ----------
  let bound = false;
  function bind() {
    if (bound) return; bound = true;
    const live = () => root && root.isConnected && at && /^#\/knowledge/.test(location.hash);
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || !live()) return; const d = b.dataset, M = mem[at.sub], o = M && M.list.find((x) => x.id === at.id);
      if ("kpBy" in d) { pref.by = d.kpBy; put(PREF, pref); draw(); return; }
      if ("kpF" in d) { if (d.kpF === "n") { pref.size = +d.v; put(PREF, pref); } else S.f[d.kpF] = d.v; $("#kpPick").innerHTML = drill(o); return; }
      if ("kpJump" in d) { $("#kpDrill").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if ("kpMore" in d) { S.more = (S.more || 24) + 60; const box = $("#kpPs"); if (box) box.innerHTML = papersHTML(o); else draw(); return; }
      if ("kpOk" in d) { const was = done.has(o.id); was ? done.delete(o.id) : done.add(o.id); put(DONE, [...done]); b.textContent = was ? "标成学会了" : "学会了"; b.classList.toggle("on", !was); return; }
      if ("kpGo" in d) window.QCPractice.startCustom(o.name, picked(o), at.sub === "英语" ? (o.name === "阅读理解" ? 2 : 1) : pref.size);
    });
    root.addEventListener("input", (e) => { if (live() && e.target.matches("[data-kp-q]")) { S.q = e.target.value; $("#kpList").innerHTML = listHTML(mem[at.sub]); } });
  }
  const $ = (s) => root.querySelector(s);
  function draw() {
    const d = mem[at.sub], o = at.id && d.list.find((x) => x.id === at.id);
    root.innerHTML = o ? one(d, o) : home(d);
    document.title = o ? `${o.name} - ${at.sub}知识点 - 济南本地题库` : `${at.sub}知识点 - 济南本地题库`;
    if (o && E.typesetMath) requestAnimationFrame(() => E.typesetMath(root));
  }
  // 以前的网址也要能用：#/knowledge/math、#/knowledge?s=物理&step=p05、#/knowledge/m09
  const OLD = { math: "数学", physics: "物理", phy: "物理", chemistry: "化学", chem: "化学", chinese: "语文", cn: "语文", history: "历史", his: "历史", daofa: "道法", politics: "道法", df: "道法", geography: "地理", geo: "地理", biology: "生物", bio: "生物", english: "英语", en: "英语" }, IDS = { m: "数学", p: "物理", c: "化学", cn: "语文", h: "历史", d: "道法", g: "地理", b: "生物" };
  async function render(el, path, qs) {
    root = el; bind();
    const seg = String(path || "").split("/").filter(Boolean), p = new URLSearchParams(qs || ""), all = [...seg, p.get("s") || p.get("sub") || "", p.get("step") || ""];
    let sub = "", id = "";
    all.forEach((x) => { const y = x.toLowerCase(), m = y.match(/^([a-z]{1,2})(\d+)$/); if (x in SUB) sub = x; else if (OLD[y]) sub = OLD[y]; else if (m && IDS[m[1]]) { sub = sub || IDS[m[1]]; id = y; } else if (m && m[1] === "t") id = y; else if (x && seg[1] === x) id = x; });
    sub = sub || pref.sub || "数学"; if (sub !== pref.sub) S.q = "";
    pref.sub = sub; put(PREF, pref);
    if (!at || at.id !== id || at.sub !== sub) { S.more = 0; const g = p.get("g") || me().grade || ""; S.f = { g: "", x: "", t: "" }; S.g0 = g; }
    at = { sub, id };
    if (sub === "英语" && window.QCGrammar && id && window.QCGrammar.has(id)) { window.QCGrammar.render(el, id); return; }
    if (!mem[sub]) {
      el.innerHTML = `${subs()}<div class="x-load"><i></i></div>`;
      try { await need(sub); } catch { if (root === el) el.innerHTML = `${subs()}<div class="empty"><h3>没有加载出来</h3><p>看看网络，再试一次。</p><a class="btn btn-primary" href="" onclick="location.reload();return false">重新加载</a></div>`; return; }
      if (at.sub !== sub || at.id !== id || !/^#\/knowledge/.test(location.hash)) return;
    }
    const o = mem[sub].list.find((x) => x.id === id);
    if (o && S.g0 && o.rows.filter((r) => r.p.grade === S.g0).length >= 5) S.f.g = S.g0;
    draw();
  }
  window.QCKnowledge = { render, subs: () => subs(), need };
})();
