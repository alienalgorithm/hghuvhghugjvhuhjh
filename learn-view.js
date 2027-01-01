/**
 * 一步一步学一个知识点（全屏，一屏只有一件事），还有“把一道真题放进页面里”的通用写法。
 * 顺序：看一个小点 → 马上考一下 → 试卷上考这个小点的题 → 下一个小点 …… → 刚才错的再来 → 把要记住的想一遍 → 结束，排好下次哪天再练。
 * 网址 #/knowledge/学科/编号/learn，由 topic-view.js 打开；讲解的内容在 data/know-*.js。
 */
(function () {
  "use strict";
  const D = window.QCData, E = window.QuanchengExamEngine, C = window.QCCore, M = window.QCMe;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const ABC = "ABCDEFGH";

  // ---------- 文字：公式、粗体 ----------
  function tx(str, sub) {
    str = String(str ?? ""); if (str.split("**").length % 2 === 0) str = str.replace(/\*\*/g, "");
    const keep = [], raw = (C.typo ? C.typo(str, sub) : str).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, a, b) => { keep.push(`<span class="mx${a ? " mx-display" : ""}" data-tex="${esc(a || b)}">${esc(a || b)}</span>`); return `\u0001${keep.length - 1}\u0002`; });
    return esc(raw).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n+/g, "<br>").replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
  }
  const math = (el) => E.typesetMath && E.typesetMath(el);

  // ---------- 一个小点的内容：短句、表格、例子 ----------
  function partHTML(p, sub, step) {
    const t = (x) => tx(x, sub);
    const pic = p.x ? p.x.map((x) => (window.QCGram ? window.QCGram.block(x) : "")).join("") : "";   // 英语的图放最前面，下面的短句就是在说它
    return `${pic}${p.pts ? `<dl class="kl-pts${p.pts.some((x) => x[0]) ? "" : " is-no"}">${p.pts.map(([a, b]) => `<div>${a ? `<dt>${t(a)}</dt>` : ""}<dd>${t(b)}</dd></div>`).join("")}</dl>` : ""}
      ${p.tb ? `<div class="kl-tb"><table><thead><tr>${p.tb.h.map((x) => `<th>${t(x)}</th>`).join("")}</tr></thead><tbody>${p.tb.r.map((r) => `<tr>${r.map((x, i) => (i ? `<td>${t(x)}</td>` : `<th scope="row">${t(x)}</th>`)).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
      ${p.eg ? `<div class="kl-eg"><b>例</b><p>${t(p.eg)}</p></div>` : ""}
      ${p.mk && !step ? p.mk.map((x) => window.QCGram.mk(x)).join("") : ""}`;
  }

  // ---------- 一道真题 ----------
  async function find(key) { const [pid, sid, num] = key.split("|"); await D.load(pid); const p = D.get(pid), s = p && (p.sections || []).find((x) => x.id === sid), q = s && (s.questions || []).find((x) => String(x.num) === num); return q ? { p, s, q, key } : null; }
  const isPick = (x) => Array.isArray(x.q.options) && x.q.options.length >= 2 && /mcq|cloze/.test(x.s.type || "mcq");
  function stemHTML(x) {
    const { p, s, q } = x, sub = p.subject, v = C.getQuestionVisualId(p, s, q), sv = C.getSectionVisualId(p, s), pic = (id) => { const h = id && E.getIllustrationSVG(id); if (!h) return ""; const m = h.match(/<img[^>]*?width="(\d+)"/); return `<div class="x-fig" style="width:min(100%,${m ? Math.min(460, Math.max(160, Math.round(+m[1] / 1.4))) : 380}px)" data-wzoom="${esc(id)}"><div class="x-fig-in">${h}</div></div>`; };
    const mat = s.passage && s.type !== "blank" ? `<details class="xf-fold kl-mat"${sub === "英语" || String(s.passage).length < 400 ? " open" : ""}><summary>${sub === "英语" ? "短文" : "材料"}</summary><div>${E.renderRichText(C.plainPassage ? C.plainPassage(s.passage) : s.passage, sub)}</div></details>` : "";
    return `${mat}<div class="x-stem">${E.renderRichText(q.stem || "", sub)}</div>${pic(v) || (sv && !v ? pic(sv) : "")}`;
  }
  const right = (x) => { const a = String(x.q.answer || "").toUpperCase().replace(/[^A-H]/g, ""); return new Set(a); };
  const srcHTML = (x, nw) => `<a class="kl-src"${nw ? ' target="_blank" rel="noopener"' : ""} href="#/p/${encodeURIComponent(x.p.id)}/${encodeURIComponent(x.s.id)}/${encodeURIComponent(x.q.num)}">${esc(window.QCFind.label(x.p))} 第 ${esc(x.q.num)} 题</a>`;
  // 放进页面当例题：先看题，点一下再看做法
  async function example(box, key) {
    let x = null; try { x = await find(key); } catch { /* 下面提示 */ } if (!box.isConnected) return;
    if (!x) { box.innerHTML = '<p class="xf-note">这道题没有加载出来，看看网络再试一次。</p>'; return; }
    const o = x.q.options || []; box.innerHTML = `<div class="kl-ex">${stemHTML(x)}${o.length ? `<div class="wb-opts">${o.map((t) => `<span>${E.renderRichText(t, x.p.subject)}</span>`).join("")}</div>` : ""}<details class="xf-fold"><summary>看答案和做法</summary><div class="kl-ana"></div></details><p class="xf-note">${srcHTML(x)}</p></div>`;
    optPics(box, x); math(box); box.querySelector("details:last-of-type").addEventListener("toggle", (e) => { const a = e.target.querySelector(".kl-ana"); if (e.target.open && !a.firstChild) { a.innerHTML = E.renderAnswerFor(x.p.id, x.s.id, x.q.num); math(a); } });
  }
  function optPics(box, x) { const m = C.getOptionVisualMap(x.p, x.s, x.q); if (!m) return; box.querySelectorAll(".wb-opts > span, .kl-ops button > span").forEach((el, i) => { const id = m[ABC[i]] || m[i], h = id && E.getIllustrationSVG(id); if (h) el.insertAdjacentHTML("beforeend", `<div class="kl-op">${h}</div>`); }); }

  // ==================== 一步一步学 ====================
  let R = null, box = null;
  const shut = () => { if (!box) return; box.remove(); box = null; R = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  function open(o, sub, back) {
    shut(); box = document.createElement("div"); box.className = "wd-run kl"; box.tabIndex = -1; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", o.name); document.body.appendChild(box); document.documentElement.style.overflow = "hidden";
    const q = []; o.s.parts.forEach((p, i) => { q.push({ k: "see", i }); if (p.ck) q.push({ k: "ck", i }); if (p.mk) p.mk.forEach((m) => q.push({ k: "mk", i, m })); const l = (p.q || []).slice(0, 4); if (sub === "英语") l.slice(0, 2).forEach((k) => q.push({ k: "gq", i, l: k })); else if (l.length) q.push({ k: "real", i, l }); });
    if ((o.s.rem || []).length) q.push({ k: "rem", i: 0 }); R = { o, s: o.s, sub, back, q, n: 0, ok: 0, all: 0, miss: [], total: q.length, used: [] };
    box.addEventListener("click", onClick); document.addEventListener("keydown", onKey); show(); box.focus();
  }
  const leave = () => { const b = R && R.back; shut(); if (b) location.hash = b; };
  const frame = (h, act, cls) => { box.innerHTML = `<div class="wd-top"><button type="button" class="wd-x" data-l="x" aria-label="先不学了">${E.ICO.cross || "×"}</button><div class="wd-pg"><i style="width:${Math.round((R.n / R.q.length) * 100)}%"></i></div><span>${esc(R.o.name)}</span></div><div class="wd-stage kl-st${cls ? ` ${cls}` : ""}">${h}<div class="wd-act is-c">${act}</div></div>`; box.scrollTop = 0; math(box); const b = box.querySelector(".btn-primary"); if (b) b.focus({ preventScroll: true }); };
  const act = (h) => { const a = box.querySelector(".wd-stage > .wd-act"); a.innerHTML = h; const b = a.querySelector(".btn-primary"); if (b) b.focus({ preventScroll: true }); };
  const NEXT = '<button type="button" class="btn btn-primary btn-lg" data-l="next">下一步</button>';
  function show() {
    const x = R.q[R.n]; if (!x) { finish(); return; } const p = R.s.parts[x.i], t = (v) => tx(v, R.sub); R.x = x; x.done = false;
    if (x.k === "see") frame(`<p class="kl-n">第 ${x.i + 1} 个，一共 ${R.s.parts.length} 个</p><h2>${t(p.t)}</h2><p class="kl-say">${t(p.say)}</p>${partHTML(p, R.sub, 1)}`, `${x.i && !x.again ? '<button type="button" class="btn btn-lg" data-l="prev">上一个</button>' : ""}<button type="button" class="btn btn-primary btn-lg" data-l="next">${p.ck && !x.again ? "看懂了，考一下" : "看懂了"}</button>`);
    else if (x.k === "ck") frame(`<p class="kl-n">${x.again ? "刚才错的，再来一遍" : "考一下"}：${t(p.t)}</p><div class="kl-q">${t(p.ck.q)}</div><div class="wd-ops kl-ops">${p.ck.o.map((o, i) => `<button type="button" data-l="ck" data-v="${i}"><i>${ABC[i]}</i><span>${t(o)}</span></button>`).join("")}</div><div class="kl-v"></div>`, '<button type="button" class="btn-link" data-l="look">再看一眼讲解</button>');
    else if (x.k === "rem") { x.at = 0; frame(`<p class="kl-n">最后一步</p><h2>要记住的</h2><p class="kl-say">先自己想，想好了点开对一对。</p><ul class="kl-rem">${R.s.rem.map(([a, b]) => `<li><button type="button" data-l="rem"><b>${t(a)}</b><span>${t(b)}</span></button></li>`).join("")}</ul>`, '<button type="button" class="btn btn-primary btn-lg" data-l="next">都记住了</button>'); }
    else if (x.k === "mk") frame(`<p class="kl-n">用它造一句话：${t(p.t)}</p>${window.QCGram.mk(x.m)}`, NEXT);
    else if (x.k === "gq") gram(x);
    else real(x);
  }
  // 英语语法：试卷上的一句话，填一个空（题在 data/gram/，写法在 gram-view.js）
  async function gram(x) {
    frame('<div class="x-load"><i></i></div>', ""); const me = R, G = window.QCGram; let d = null; try { d = await G.load(R.o.id); } catch { /* 跳过这一步 */ } if (R !== me || R.x !== x) return;
    const r = d && d.q.find((y) => y[0] === x.l); if (!r) { R.n++; show(); return; } x.z = G.item(r);
    frame(`<p class="kl-n">${x.again ? "刚才错的，再来一遍" : "试卷上这样考"}</p>${G.qHTML(x.z)}`, `${G.kindOf(x.z) === "pick" ? "" : '<button type="button" class="btn btn-primary btn-lg" data-l="gsure">写好了</button>'}<button type="button" class="btn-link" data-l="gidk">不会，看答案</button>`);
    const i = box.querySelector(".kg-in,.kg-ta"); if (i) i.focus({ preventScroll: true });
  }
  function gramAns(giveUp, pick) {
    const x = R.x, ok = window.QCGram.judge(box, x.z, giveUp, pick); if (ok === null) return; x.done = true;
    if (ok === "self") { act('<button type="button" class="btn btn-lg" data-l="gself" data-v="1">意思和语法都对</button><button type="button" class="btn btn-primary btn-lg" data-l="gself" data-v="0">有错</button>'); return; }
    gramEnd(ok); act(NEXT); const v = box.querySelector(".kl-v").getBoundingClientRect(); if (v.bottom > box.clientHeight - 90) box.scrollBy({ top: v.top - box.clientHeight * 0.4, behavior: "smooth" });
  }
  function gramEnd(ok) { const x = R.x; if (x.again) return; score(ok ? 1 : 0, x.z.k); if (!ok) { const at = R.q.findIndex((y) => y.k === "rem"); R.q.splice(at < 0 ? R.q.length : at, 0, { k: "gq", i: x.i, l: x.l, again: 1 }); } }
  // 试卷上的题：优先用选择题，能马上判对错；没有选择题，就看完答案自己判
  async function real(x) {
    frame('<div class="x-load"><i></i></div>', ""); const me = R, l = []; for (const k of x.l) { try { const q = await find(k); if (q) l.push(q); } catch { /* 换下一道 */ } if (l.some(isPick)) break; }
    if (R !== me || R.x !== x) return; const z = l.find(isPick) || l[0]; if (!z) { R.n++; show(); return; } x.z = z; const multi = right(z).size > 1 || z.s.type === "multi_mcq", ck = isPick(z);
    frame(`<p class="kl-n">试卷上这样考</p><div class="kl-real">${stemHTML(z)}</div>${ck ? `${multi ? '<p class="kl-tip">不止一个对，选好再点“选好了”</p>' : ""}<div class="wd-ops kl-ops is-real">${z.q.options.map((o, i) => `<button type="button" data-l="opt" data-v="${ABC[i]}"><i>${ABC[i]}</i><span>${E.renderRichText(String(o).replace(/^\s*[A-H]\s*[.．、:：]\s*/, ""), R.sub)}</span></button>`).join("")}</div>` : ""}<div class="kl-v"></div><p class="xf-note kl-from">${srcHTML(z, 1)}</p>`, ck ? (multi ? '<button type="button" class="btn btn-primary btn-lg" data-l="sure">选好了</button>' : '<button type="button" class="btn-link" data-l="look">再看一眼讲解</button>') : '<button type="button" class="btn btn-primary btn-lg" data-l="ans">写在纸上，写好了看答案</button>', "is-real");
    optPics(box, z);
  }
  function score(ok, part) { R.all++; if (ok === 1) R.ok++; if (part) M.addMarks([[part, Math.round(ok * 100)]]); }
  function verdict(ok, h) { const v = box.querySelector(".kl-v"); v.innerHTML = `<p class="wd-v ${ok ? "ok" : "bad"}">${ok ? "对了" : "这道错了"}</p>${h}`; math(v); act(NEXT); const y = v.getBoundingClientRect().top - box.clientHeight * 0.5; if (v.getBoundingClientRect().bottom > box.clientHeight - 90 && y > 0) box.scrollBy({ top: y, behavior: "smooth" }); }
  const ana = (z) => `<div class="kl-ana">${E.renderAnswerFor(z.p.id, z.s.id, z.q.num)}</div>`;
  function judge(sel) {
    const x = R.x, z = x.z, A = right(z), ok = sel.length === A.size && sel.every((a) => A.has(a)), part = !ok && A.size > 1 && sel.length && sel.every((a) => A.has(a)); x.done = true;
    box.querySelectorAll('[data-l="opt"]').forEach((b) => { b.disabled = true; b.classList.remove("on"); if (A.has(b.dataset.v)) b.classList.add("ok"); else if (sel.includes(b.dataset.v)) b.classList.add("bad"); });
    score(ok ? 1 : part ? 0.5 : 0, z.key); verdict(ok, ana(z));
  }
  function onClick(e) {
    const go = e.target.closest("button[data-go]"); if (go) { if (R.x.k === "gq" && !R.x.done) gramAns(false, +go.dataset.go); return; }
    const b = e.target.closest("button[data-l]"); if (!b) { const z = e.target.closest("[data-wzoom]"); if (z) E.openZoomModal(z.dataset.wzoom, "题目配图", z); return; }
    const k = b.dataset.l, x = R.x;
    if (k === "x") { leave(); return; }
    if (k === "next") { R.n++; show(); return; }
    if (k === "prev") { let n = R.n - 1; while (n > 0 && R.q[n].k !== "see") n--; R.n = n; show(); return; }
    if (k === "look") { const p = R.s.parts[x.i], d = document.createElement("dialog"); d.className = "kl-look"; d.innerHTML = `<h2>${tx(p.t, R.sub)}</h2><p class="kl-say">${tx(p.say, R.sub)}</p>${partHTML(p, R.sub)}<div class="wd-act is-c"><button type="button" class="btn btn-primary">看好了</button></div>`; box.appendChild(d); math(d); d.addEventListener("click", (v) => { v.stopPropagation(); if (v.target === d || v.target.closest("button")) d.close(); }); d.addEventListener("close", () => d.remove()); d.showModal(); return; }
    if (k === "rem") { b.classList.toggle("on"); return; }
    if (k === "gsure") { gramAns(false); return; } if (k === "gidk") { gramAns(true); return; } if (k === "gself") { gramEnd(b.dataset.v === "1"); R.n++; show(); return; }
    if (k === "ck" && !x.done) {
      const p = R.s.parts[x.i], ok = +b.dataset.v === p.ck.a; x.done = true; box.querySelectorAll('[data-l="ck"]').forEach((y, i) => { y.disabled = true; if (i === p.ck.a) y.classList.add("ok"); else if (y === b) y.classList.add("bad"); });
      if (!x.again) score(ok ? 1 : 0); if (!ok && (x.again || 0) < 2) { const at = R.q.findIndex((y) => y.k === "rem"), g = (x.again || 0) + 1, add = [{ k: "see", i: x.i, again: g }, { k: "ck", i: x.i, again: g }]; R.q.splice(at < 0 ? R.q.length : at, 0, ...add); }
      verdict(ok, `<p class="kl-why">${tx(p.ck.why, R.sub)}</p>`); return;
    }
    if (k === "opt" && !x.done) { if (right(x.z).size > 1 || x.z.s.type === "multi_mcq") b.classList.toggle("on"); else judge([b.dataset.v]); return; }
    if (k === "sure") { const s = [...box.querySelectorAll('[data-l="opt"].on')].map((y) => y.dataset.v); if (s.length) judge(s); return; }
    if (k === "ans") { const v = box.querySelector(".kl-v"); v.innerHTML = ana(x.z); math(v); act('<button type="button" class="btn btn-primary btn-lg" data-l="self" data-v="1">我做对了</button><button type="button" class="btn btn-lg" data-l="self" data-v="0.5">对了一部分</button><button type="button" class="btn btn-lg" data-l="self" data-v="0">没做对</button>'); return; }
    if (k === "self") { score(+b.dataset.v, x.z.key); R.n++; show(); return; }
    if (k === "do") { const o = R.o, s = R.sub, bk = R.back; shut(); if (o.gram) { history.replaceState(null, "", bk); window.QCGram.run(o, 5, 1); return; } M.startDoing({ sub: s, id: o.id, name: o.name, step: 1 }); window.QCPractice.startCustom(o.name, M.rowsFor(o, 1), 5); return; }
    if (k === "day") { shut(); location.hash = "#/study"; }
  }
  function finish() {
    const o = R.o, can = o.gram || o.rows.some((r) => !r.wr), had = (M.plan().st[`${R.sub}|${o.id}`] || {}).k || 0;
    if (!R.saved) { R.saved = 1; if (had < 1 || !can) M.stepDone(R.sub, o.id, o.name, 0, R.ok, R.all, !can); else M.taskDone(R.sub, o.id, R.ok, R.all); }
    const s = M.plan().st[`${R.sub}|${o.id}`] || {}, d = s.due ? M.gap(M.today(), s.due) : 0, day = d <= 0 ? "今天" : d === 1 ? "明天" : d === 2 ? "后天" : `${+s.due.slice(5, 7)} 月 ${+s.due.slice(8)} 日`, good = R.all ? R.ok / R.all : 1;
    R.n = R.q.length; frame(`<h2>${good >= 0.8 ? "这个知识点看懂了" : "看完了，还有一点不牢"}</h2><p class="wd-line">${R.all ? `一共考了 ${R.all} 次，对了 ${R.ok} 次。` : ""}${can ? (s.k >= 3 ? "以前已经学会，这次又过了一遍。" : `${day}再练 5 道题，${s.k >= 2 ? "过了就算真的会了。" : "过几天再考一次，过了才算真的会了。"}`) : "写作要动笔才会进步，挑一道作文题写一篇。"}</p>`, `${can ? '<button type="button" class="btn btn-primary btn-lg" data-l="do">现在就练 5 道</button>' : ""}<button type="button" class="btn btn-lg" data-l="day">今天要做的</button><button type="button" class="btn btn-lg" data-l="x">回到${esc(o.name)}</button>`, "is-end");
  }
  function onKey(e) {
    if (!box || box.querySelector("dialog[open]")) return; if (e.key === "Escape") { leave(); return; } if (/INPUT|TEXTAREA/.test((e.target || {}).tagName || "")) { if (e.key === "Enter" && !e.isComposing && R.x.k === "gq" && !R.x.done) { e.preventDefault(); gramAns(false); } return; } const i = "1234".indexOf(e.key) >= 0 ? +e.key - 1 : ABC.indexOf(e.key.toUpperCase()); if (e.key.length === 1 && i >= 0 && i < 8) { const b = box.querySelectorAll('[data-l="ck"],[data-l="opt"],[data-go]')[i]; if (b && !b.disabled) b.click(); }
  }
  window.addEventListener("hashchange", () => { if (box && !/\/learn$/.test(location.hash)) shut(); });
  window.QCLearn = { open, close: shut, example, partHTML, tx };
})();
