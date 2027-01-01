/**
 * 英语语法用的几种图和练习（讲解的内容在 data/know-en.js，真题句子和题在 data/gram/编号.js，都由 tools/gram/ 合成）。
 *   block(x)   讲解里的一块：cut 拆句子、time 时间轴、join 两句合成一句、tree 树干树枝图、mk 造句
 *   page(o)    语法点页面上多出来的两段：真题里的句子、造句
 *   run(o, n)  全屏练习：一屏一道，填完马上知道对不对；错的最后再来一遍
 */
(function () {
  "use strict";
  const E = window.QuanchengExamEngine, M = window.QCMe, L = window.QCLearn, F = window.QCFind, A = window.QCAudio;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const tx = (s) => L.tx(s, "英语"), say = (en, pid) => A.sentenceBtnHTML(en, pid || "", "kg-say");

  // ---------- 讲解里的图 ----------
  // 句子成分的颜色：同一种成分，全站同一种颜色；下面都写着名字，不只靠颜色
  const ROLE = [[/引导词|连词|关系|疑问词/, "j"], [/^(?:定语|.*定语从句|同位语)/, "a"], [/状语/, "d"], [/谓语|系动词|助动词|情态动词|^be|动词$/, "v"], [/主语/, "s"], [/宾语补足语|宾补|补语/, "c"], [/宾语|表语/, "o"], [/从句/, "a"], [/主句/, "s"]];
  const role = (t) => (ROLE.find(([re]) => re.test(t || "")) || [0, "n"])[1];
  const chunks = (l) => l.map(([w, t]) => `<span class="kg-c is-${role(t)}"><b>${esc(w)}</b><i>${esc(t || "")}</i></span>`).join("");
  const join = (l) => l.map((x) => x[0]).join(" ").replace(/\s+([,.!?;:])/g, "$1");
  const link = (k) => { if (!k) return ""; const [pid, sid] = k.split("|"), p = window.QCData.get(pid); return p ? `<a class="kl-src" href="#/p/${encodeURIComponent(pid)}/${encodeURIComponent(sid)}">${esc(F.label(p))}</a>` : ""; };
  function cut(x) {
    const en = join(x.en), pid = (x.src || "").split("|")[0];
    return `<div class="kg-cut"><div class="kg-cs">${chunks(x.en)}${say(en, pid)}</div>${x.en.filter((c) => c[2]).map((c) => `<div class="kg-sub"><span>${esc(role(c[1]) === "n" ? c[0] : c[1])}再拆开</span><div class="kg-cs">${chunks(c[2])}</div></div>`).join("")}<p class="kg-zh">${tx(x.zh)}</p>${x.src ? `<p class="kg-src">${link(x.src)}</p>` : ""}</div>`;
  }
  // 时间轴：最左是过去，中间是现在，最右是将来；刻度从 -3 到 3
  const at = (v) => `${(((Math.max(-3, Math.min(3, v)) + 3) / 6) * 100).toFixed(1)}%`;
  function time(x) {
    const refs = x.m.filter((m) => m[0] === "ref"), rows = x.m.filter((m) => m[0] !== "ref");
    const cell = (m) => {
      const [k, p] = m, txt = (l) => `<b style="left:clamp(${(m[m.length - 1].length * 0.5 + 0.6).toFixed(1)}em,${at(l)},calc(100% - ${(m[m.length - 1].length * 0.5 + 0.6).toFixed(1)}em))">${esc(m[m.length - 1])}</b>`;
      if (k === "dot") return `${txt(p)}<i class="d" style="left:${at(p)}"></i>`;
      if (k === "dots") return `${txt((p[0] + p[p.length - 1]) / 2)}${p.map((v) => `<i class="d" style="left:${at(v)}"></i>`).join("")}`;
      const q = m[2], go = k === "go"; return `${txt((p + q) / 2)}<i class="b${go ? " is-go" : ""}" style="left:${at(p)};right:calc(100% - ${at(q)})"></i>`;
    };
    return `<figure class="kg-time" role="img" aria-label="${esc(x.say || rows.map((m) => m[m.length - 1]).join("，"))}"><div class="kg-tx"><div class="ax"><span>过去</span><span>现在</span><span>将来</span></div>${refs.length ? `<div class="rf">${refs.map((m) => `<b style="left:${at(m[1])}">${esc(m[2])}</b>`).join("")}</div>` : ""}<div class="bd"><u class="now" style="left:50%"></u>${refs.map((m) => `<u style="left:${at(m[1])}"></u>`).join("")}${rows.map((m) => `<div class="r">${cell(m)}</div>`).join("")}</div></div>${x.say ? `<figcaption>${tx(x.say)}</figcaption>` : ""}</figure>`;
  }
  const joinB = (x) => `<div class="kg-join"><p class="two"><b>${tx(x.a)}</b><b>${tx(x.b)}</b></p><ol>${x.st.map(([t, c]) => `<li><span>${esc(t)}</span><p>${tx(c)}</p></li>`).join("")}</ol>${x.zh ? `<p class="kg-zh">${tx(x.zh)}</p>` : ""}</div>`;
  const TREE = '<svg viewBox="0 0 220 190" aria-hidden="true"><path class="lf" d="M58 74c-22-4-34-22-27-39 5-13 20-19 33-15 6-14 25-20 40-12 14-6 31 1 35 15 14 2 22 15 18 28-5 15-22 21-36 17z"/><path class="tk" d="M84 186c5-34 4-76 0-116l24 0c-5 40-5 82 1 116z"/><path class="br" d="M103 126c26-3 44-14 60-32l9 7c-17 24-38 37-68 41z"/><path class="lf" d="M160 99c-7-11-3-25 9-29 10-9 27-4 30 8 10 5 11 20 1 27-9 8-31 8-40-6z"/><circle class="nd" cx="104" cy="134" r="10"/></svg>';
  const tree = (x) => `<div class="kg-tree">${TREE}<dl><div class="is-s"><dt>树干：主句</dt><dd>${tx(x.main)}</dd></div><div class="is-j"><dt>树节：引导词</dt><dd>${tx(x.node)}</dd></div><div class="is-a"><dt>树枝：从句</dt><dd>${tx(x.leaf)}</dd></div></dl>${x.zh ? `<p class="kg-zh">${tx(x.zh)}</p>` : ""}</div>`;

  // ---------- 造句：把词块排成一句话 ----------
  const mix = (l) => { const a = l.map((w, i) => [w, i]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.some((x, i) => x[1] !== i) || a.length < 2 ? a : a.reverse(); };
  const norm = (s) => String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
  const mk = (x) => `<div class="kg-mk" data-gk='${esc(JSON.stringify({ w: x.w, alt: x.alt || [], en: x.en }))}'><p class="ask"><span>造句</span>${tx(x.zh)}</p><div class="to" aria-live="polite"></div><div class="from">${mix(x.w).map(([w, i]) => `<button type="button" data-gw="${i}">${esc(w)}</button>`).join("")}</div><div class="end"></div></div>`;
  function mkClick(b) {
    const box = b.closest(".kg-mk"), d = JSON.parse(box.dataset.gk), to = box.querySelector(".to"), from = box.querySelector(".from"), end = box.querySelector(".end");
    if (b.dataset.gm === "again") { [...to.children].forEach((y) => { from.appendChild(y); }); box.classList.remove("ok", "bad"); end.innerHTML = ""; return; }
    if (b.dataset.gm === "show") { [...to.children, ...from.children].sort((p, q) => p.dataset.gw - q.dataset.gw).forEach((y) => to.appendChild(y)); box.classList.remove("bad"); box.classList.add("ok"); end.innerHTML = `<p class="kg-zh">${say(d.en)}就是这样说的。</p>`; return; }
    if (box.classList.contains("ok")) return;
    (b.parentElement === to ? from : to).appendChild(b); box.classList.remove("bad"); end.innerHTML = ""; if (from.children.length) return;
    const s = norm([...to.children].map((y) => y.textContent).join(" ")), ok = [d.w.join(" "), d.en, ...d.alt].some((y) => norm(y) === s);
    box.classList.add(ok ? "ok" : "bad"); end.innerHTML = ok ? `<p class="kg-zh">${say(d.en)}<b>${esc(d.en)}</b></p>` : '<p class="kg-no">次序还不对。点一下词块可以拿下来重排。</p><button type="button" class="btn btn-sm" data-gm="again">重新排</button><button type="button" class="btn-link" data-gm="show">看答案</button>';
    if (ok) A.playSentence(d.en, "");
  }
  const block = (x) => (x.k === "cut" ? cut(x) : x.k === "time" ? time(x) : x.k === "join" ? joinB(x) : x.k === "tree" ? tree(x) : x.k === "mk" ? mk(x) : "");
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest(".kg-mk button[data-gw], .kg-mk button[data-gm]"); if (b) mkClick(b); });

  // ---------- 真题里的句子和题 ----------
  const jobs = {};
  const load = (id) => jobs[id] || (jobs[id] = new Promise((ok, no) => { if ((window.QC_GRAM || {})[id]) { ok(window.QC_GRAM[id]); return; } const s = document.createElement("script"); s.src = `data/gram/${id}.js?v=${window.QC_INDEX.fv[`gram/${id}`] || 1}`; s.onload = () => ok(window.QC_GRAM[id]); s.onerror = () => { delete jobs[id]; s.remove(); no(new Error("gram")); }; document.head.appendChild(s); }));
  const hi = (en, part) => { const i = part ? en.toLowerCase().indexOf(part.toLowerCase().replace(/\s*(?:…|\.\.\.).*$/, "")) : -1, n = part ? part.replace(/\s*(?:…|\.\.\.).*$/, "").length : 0; return i < 0 || !n ? esc(en) : `${esc(en.slice(0, i))}<mark>${esc(en.slice(i, i + n))}</mark>${esc(en.slice(i + n))}`; };
  const sentHTML = ([k, en, zh, part, note]) => `<li><p class="en">${hi(en, part)}${say(en, k.split("|")[0])}</p><p class="zh">${esc(zh)}</p><p class="nt">${tx(note)}</p><p class="kg-src">${link(k)}</p></li>`;
  async function sents(box, id, n) {
    let d; try { d = await load(id); } catch { box.innerHTML = '<p class="xf-note">这一段没有加载出来，看看网络再试一次。</p>'; return; } if (!box.isConnected) return;
    box.innerHTML = `<ul class="kg-sents">${d.s.slice(0, n).map(sentHTML).join("")}</ul>${d.s.length > n ? `<button type="button" class="btn" data-gs="${n + 10}" data-id="${id}">再看 ${Math.min(10, d.s.length - n)} 句</button>` : ""}`;
  }
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("button[data-gs]"); if (b) sents(b.parentElement, b.dataset.id, +b.dataset.gs); });

  // ==================== 全屏练习 ====================
  let R = null, box = null;
  const SEEN = "quancheng_gram_seen_v1", seen = () => { try { return new Set(JSON.parse(localStorage.getItem(SEEN)) || []); } catch { return new Set(); } };
  const shut = () => { if (!box) return; A.stop(); box.remove(); box = null; R = null; document.documentElement.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  // 挑题：没做过的先出；考自己的时候，中考和模拟考的题先出。写整句的题最多占两成
  function choose(d, o, n, step) {
    const s = seen(), g = M.profile().grade, sh = (l) => mix(l).map((x) => x[0]), own = (o.s.dr || []).map((x, i) => ({ k: `${o.id}|dr|${i}`, st: x.q, a: x.a, zh: x.zh, why: x.why, src: x.src })), real = d.q.map(item);
    const sc = (x) => (s.has(x.k) ? 0 : 4) + (x.ex && step === 2 ? 2 : 0) + (x.gr && x.gr === g ? 1 : 0), rank = (l) => sh(l).sort((a, b) => sc(b) - sc(a));
    const fill = rank(real.filter((x) => !x.long)), lon = rank(real.filter((x) => x.long)), mine = rank(own), want = Math.min(fill.length, Math.max(Math.ceil(n * 0.6), n - mine.length)), l = [...fill.slice(0, want), ...lon.slice(0, Math.min(lon.length, Math.round(n * 0.2)))];
    const out = [...l, ...mine].slice(0, n); if (out.length < n) out.push(...fill.slice(want, want + n - out.length)); return out;
  }
  async function run(o, n, step) {
    let d; try { d = await load(o.id); } catch { window.QCUI.toast("题目没有加载出来，看看网络再试一次"); return; }
    shut(); const q = choose(d, o, n, step); if (!q.length) { window.QCUI.toast("这个语法点暂时没有题"); return; }
    R = { o, q, n: 0, ok: 0, all: q.length, step }; box = document.createElement("div"); box.className = "wd-run kl kg-run"; box.tabIndex = -1; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", o.name); document.body.appendChild(box); document.documentElement.style.overflow = "hidden";
    box.addEventListener("click", onClick); document.addEventListener("keydown", onKey); show();
  }
  const frame = (h, act) => { box.innerHTML = `<div class="wd-top"><button type="button" class="wd-x" data-g="x" aria-label="先不练了">${E.ICO.cross || "×"}</button><div class="wd-pg"><i style="width:${Math.round((R.n / R.q.length) * 100)}%"></i></div><span>${esc(R.o.name)}</span></div><div class="wd-stage kl-st">${h}<div class="wd-act is-c">${act}</div></div>`; box.scrollTop = 0; };
  const BL = /_{6,}/, ABC = "ABCDE", kindOf = (x) => (x.o ? "pick" : x.long || !BL.test(x.st) ? "long" : "fill");
  const item = ([k, st, zh, a, why, long, ex, gr, o]) => ({ k, st, zh, a, why, long, ex, gr, o, src: k });
  function qHTML(x) {
    const t = esc(x.st).replace(/\n/g, "<br>"), k = kindOf(x);
    if (k === "fill") return `<div class="kg-q">${t.replace(BL, `<input class="kg-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="填在这里" size="${Math.min(22, Math.max(8, x.a[0].length + 4))}">`)}</div><div class="kl-v"></div>`;
    if (k === "pick") return `<div class="kg-q">${t.replace(BL, "______")}</div><div class="wd-ops kl-ops">${x.o.map((o, i) => `<button type="button" data-go="${i}"><i>${ABC[i]}</i><span>${esc(o)}</span></button>`).join("")}</div><div class="kl-v"></div>`;
    return `<div class="kg-q">${t.replace(/_{6,}/g, "______")}</div><textarea class="kg-ta" rows="2" spellcheck="false" aria-label="写在这里" placeholder="写一句完整的英语"></textarea><div class="kl-v"></div>`;
  }
  const full = (x) => (BL.test(x.st) && !x.long ? x.st.replace(/(_{6,})(\s*[（(][^）)]*[）)])?/, () => `\u0001${x.a[0]}\u0002`) : "");
  // 判对错，把答案写出来。返回 null 表示还没写；"self" 表示是写整句的题，要自己对
  function judge(el, x, giveUp, pickI) {
    const i = el.querySelector(".kg-in,.kg-ta"), v = i ? i.value : pickI >= 0 ? x.o[pickI] : "", long = kindOf(x) === "long"; if (!giveUp && !v.trim()) { if (i) i.focus(); return null; }
    const ok = !giveUp && x.a.some((a) => norm(a) === norm(v)); if (i) { i.disabled = true; i.classList.add(ok ? "ok" : "bad"); } else el.querySelectorAll("[data-go]").forEach((b) => { b.disabled = true; if (x.o[+b.dataset.go] === x.a[0]) b.classList.add("ok"); else if (+b.dataset.go === pickI) b.classList.add("bad"); });
    const s = seen(); s.add(x.k); try { localStorage.setItem(SEEN, JSON.stringify([...s].slice(-3000))); } catch { /* 存不下就算了 */ }
    const f = full(x), right = f ? esc(f).replace("\u0001", "<mark>").replace("\u0002", "</mark>").replace(/\n/g, "<br>") : x.a.slice(0, 3).map(esc).join("<br>"), plain = f ? f.replace(/[\u0001\u0002]/g, "") : x.a[0];
    el.querySelector(".kl-v").innerHTML = `<p class="wd-v ${ok ? "ok" : "bad"}">${ok ? "对了" : long ? "和答案对一对" : giveUp ? "答案是这样" : "这道错了"}</p><div class="kg-an"><p class="en">${right}${say(plain, (x.src || "").split("|")[0])}</p>${!long && x.a.length > 1 ? `<p class="zh">也可以填：${x.a.slice(1, 4).map(esc).join("、")}</p>` : ""}${x.zh ? `<p class="zh">${esc(x.zh)}</p>` : ""}${x.why ? `<p class="why">${tx(x.why)}</p>` : ""}${x.src ? `<p class="kg-src">${link(x.src)}</p>` : ""}</div>`;
    return long && !ok && !giveUp ? "self" : ok;
  }
  // 放在页面里当例题：先自己填，再看答案
  async function example(el, id, k) {
    let d; try { d = await load(id); } catch { /* 下面提示 */ } if (!el.isConnected) return; const r = d && d.q.find((x) => x[0] === k); if (!r) { el.innerHTML = '<p class="xf-note">这道题没有加载出来，看看网络再试一次。</p>'; return; }
    const x = item(r); el.innerHTML = `<div class="kg-eg">${qHTML(x)}<div class="end"><button type="button" class="btn btn-sm" data-ge="1">${kindOf(x) === "pick" ? "看答案" : "写好了，看答案"}</button></div></div>`;
    const go = (p) => { const i = el.querySelector(".kg-in,.kg-ta"); if (judge(el, x, p === undefined && !(i && i.value.trim()), p) !== null) el.querySelector(".end").remove(); };
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-ge],[data-go]"); if (b && !b.disabled) go(b.dataset.go ? +b.dataset.go : undefined); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing && e.target.matches(".kg-in")) { e.preventDefault(); if (el.querySelector("[data-ge]")) go(); } });
  }
  function show() {
    const x = R.q[R.n]; if (!x) { finish(); return; } R.x = x; R.done = false; const k = kindOf(x);
    frame(`<p class="kl-n">${x.again ? "刚才错的，再来一遍" : `第 ${Math.min(R.n + 1, R.all)} 题，一共 ${R.all} 题`}</p>${qHTML(x)}`, `${k === "pick" ? "" : '<button type="button" class="btn btn-primary btn-lg" data-g="sure">写好了</button>'}<button type="button" class="btn-link" data-g="idk">不会，看答案</button>`);
    const i = box.querySelector(".kg-in,.kg-ta"); if (i) i.focus({ preventScroll: true });
  }
  function answer(giveUp, pickI) {
    const ok = judge(box, R.x, giveUp, pickI); if (ok === null) return; R.done = true; const a = box.querySelector(".wd-stage > .wd-act");
    if (ok === "self") a.innerHTML = '<button type="button" class="btn btn-lg" data-g="self" data-v="1">意思和语法都对</button><button type="button" class="btn btn-primary btn-lg" data-g="self" data-v="0">有错</button>';
    else { mark(ok); a.innerHTML = '<button type="button" class="btn btn-primary btn-lg" data-g="next">下一题</button>'; a.firstChild.focus({ preventScroll: true }); }
    const y = box.querySelector(".kl-v").getBoundingClientRect(); if (y.bottom > box.clientHeight - 90) box.scrollBy({ top: y.top - box.clientHeight * 0.4, behavior: "smooth" });
  }
  function mark(ok) { const x = R.x; if (!x.again) { if (ok) R.ok++; if (!/\|dr\|/.test(x.k)) M.addMarks([[x.k, ok ? 100 : 0]]); } if (!ok && !x.again) R.q.push(Object.assign({}, x, { again: 1 })); }
  function finish() {
    const o = R.o, good = R.ok / R.all >= 0.8, sub = "英语"; if (R.step) M.stepDone(sub, o.id, o.name, R.step, R.ok, R.all); const s = M.plan().st[`${sub}|${o.id}`] || {}, n = s.due ? M.gap(M.today(), s.due) : 0, day = n <= 0 ? "今天" : n === 1 ? "明天" : n === 2 ? "后天" : `${+s.due.slice(5, 7)} 月 ${+s.due.slice(8)} 日`;
    const t = !R.step ? (good ? "做得不错" : "再看一遍讲解，会更稳") : s.k >= 3 ? "这个语法点学会了" : good ? "过了这一关" : "还差一点";
    frame(`<h2>${t}</h2><p class="wd-line">${R.all} 道对了 ${R.ok} 道。${!R.step || s.k >= 3 ? "" : good ? `${day}再考自己 5 道，过了就算真的会了。` : `${day}再练一次。`}</p>`, `${good ? "" : '<button type="button" class="btn btn-lg" data-g="read">再看讲解</button>'}<button type="button" class="btn btn-lg" data-g="more">再来 5 道</button><button type="button" class="btn btn-primary btn-lg" data-g="x">练好了</button>`); box.querySelector(".wd-stage").classList.add("is-end"); R.n = R.q.length;
  }
  function onClick(e) {
    const c = e.target.closest("button[data-go]"); if (c && R && !R.done) { answer(false, +c.dataset.go); return; }
    const b = e.target.closest("button[data-g]"); if (!b || !R) return; const k = b.dataset.g, o = R.o;
    if (k === "x") { shut(); window.dispatchEvent(new HashChangeEvent("hashchange")); return; }
    if (k === "sure") { answer(false); return; } if (k === "idk") { answer(true); return; }
    if (k === "self") { mark(b.dataset.v === "1"); R.n++; show(); return; } if (k === "next") { R.n++; show(); return; }
    if (k === "more") { run(o, 5, 0); return; } if (k === "read") { shut(); location.hash = `#/knowledge/${encodeURIComponent("英语")}/${o.id}/learn`; }
  }
  function onKey(e) { if (!box) return; if (e.key === "Escape") { shut(); return; } if (e.key === "Enter" && !e.isComposing && R && !R.done && /INPUT|TEXTAREA/.test((e.target || {}).tagName || "")) { e.preventDefault(); answer(false); } }
  window.addEventListener("hashchange", () => { if (box && !/^#\/(?:knowledge|study)/.test(location.hash)) shut(); });
  window.QCGram = { block, mk, sents, run, load, qHTML, judge, item, kindOf, example };
})();
