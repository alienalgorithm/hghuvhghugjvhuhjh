/**
 * 存生词：试卷里生词旁的“+”、划词加入、词典查询、导出 Word。
 * 存下的词在 localStorage 的 quancheng_vocab_v1；单词本页面、背词练习和学习进度都在 words-view.js。
 */
(function () {
  "use strict";

  const STORE_KEY = "quancheng_vocab_v1";
  const titleOf = (p) => { const x = !p.virtual && window.QCFind && window.QCData && window.QCData.get(p.id); return x && x.k ? window.QCFind.label(x) : p.shortTitle || p.title; };
  const DEFAULT_BOOK = { id: "default", name: "我的单词本" };
  // ==================== 存储与记忆模型迁移 ====================
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function normalizeEntry(e) {
    if (!e || typeof e !== "object") return e;
    if (!Array.isArray(e.examples)) e.examples = [];
    if (typeof e.stage !== "number" || Number.isNaN(e.stage)) {
      e.stage = e.status === "known" ? 6 : (Number(e.right) > 0 ? Math.min(3, Number(e.right)) : 0);
    }
    e.stage = Math.max(0, Math.min(6, Math.round(e.stage)));
    if (e.stage >= 6) e.status = "known";
    else if (e.status === "known") { e.stage = 6; }
    if (typeof e.nextReviewAt !== "number") {
      if (e.stage >= 6) e.nextReviewAt = 0;
      else if (e.stage === 0) e.nextReviewAt = Number(e.addedAt) || Date.now();
      else e.nextReviewAt = (Number(e.lastReview) || Number(e.addedAt) || Date.now()) + [0, 12, 24, 72, 168, 360, 720][e.stage] * 3600e3;
    }
    if (typeof e.lapses !== "number") e.lapses = Number(e.wrong) || 0;
    if (typeof e.note !== "string") e.note = "";
    return e;
  }

  function loadStore() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = {};
    if (!Array.isArray(s.books) || !s.books.length) s.books = [{ ...DEFAULT_BOOK, createdAt: Date.now() }];
    if (!Array.isArray(s.entries)) s.entries = [];
    s.entries.forEach(normalizeEntry);
    if (!s.lastBook || !s.books.some((b) => b.id === s.lastBook)) s.lastBook = s.books[0].id;
    if (!s.stats || typeof s.stats !== "object") s.stats = { todayKey: todayStr(), todayCount: 0, goal: 20, totalReviews: 0, streak: 0, lastActiveDay: "" };
    if (s.stats.todayKey !== todayStr()) { s.stats.todayKey = todayStr(); s.stats.todayCount = 0; }
    if (!s.prefs || typeof s.prefs !== "object") s.prefs = { autoSpeak: true, listenLoop: 2, listenRate: 0.9 };
    return s;
  }
  let store = loadStore();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { toast("浏览器存不下了，单词没有存上"); }
    updateBadges();
  }
  window.addEventListener("storage", (e) => {
    if (e.key === STORE_KEY) { store = loadStore(); updateBadges(); if (window.QCWords && isViewVisible()) window.QCWords.render(); }
  });

  // ==================== 工具 ====================
  function esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function normKey(w) {
    return String(w || "").toLowerCase().replace(/[’‘ʼ]/g, "'").replace(/\s+/g, " ").replace(/^[\s"'(]+|[\s"'.,!?;:)]+$/g, "").trim();
  }
  function uid() { return "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function bridge() { return window.QuanchengBridge || null; }
  function toast(msg) { window.QCUI.toast(msg); }
  function bookById(id) { return store.books.find((b) => b.id === id) || null; }
  function papers() { return window.JINAN_PAPERS || []; }
  function paperById(id) { return papers().find((p) => p.id === id) || null; }
  function shortSecTitle(t) {
    return String(t || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").replace(/\s*·\s*$/, "").trim();
  }
  function cleanEn(en) {
    return String(en || "").replace(/\[\[\d+\|([^\]]+?)\]\]/g, "$1").replace(/<\/?u>/gi, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  }

  const STOP = new Set(["be", "do", "sth", "sb", "one's", "oneself", "the", "a", "an", "to", "of", "in", "on", "at", "for", "with", "and", "or", "sth.", "sb."]);
  const noLead = (x) => String(x || "").replace(/^\s*(?:[•·●▪]\s*|\d{1,2}\s*[.．、]\s*(?=[A-Za-z"“\u4e00-\u9fff]))/, "");
  function highlight(sentence, w) {
    sentence = String(sentence || "").replace(/'/g, "’");
    const text = esc(sentence);
    const word = String(w || "").trim();
    if (!word) return text;
    const exact = new RegExp("(^|[^A-Za-z])(" + word.replace(/'/g, "’").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i");
    if (exact.test(sentence)) return text.replace(exact, "$1<mark>$2</mark>");
    const src = String(sentence || "");
    const S = []; const reTok = /[A-Za-z][A-Za-z'’-]*/g; let mt;
    while ((mt = reTok.exec(src))) S.push({ t: mt[0].toLowerCase().replace(/’/g, "'"), s: mt.index, e: mt.index + mt[0].length });
    const P = word.toLowerCase().split(/\s+/).map((t) => t.replace(/[^a-z'-]/g, "")).filter(Boolean);
    const HOLE = /^(sb|sth|somebody|something|one's|oneself|doing|do)$/;
    const tokMatch = (tok, p) => tok === p || lemmas(tok).includes(p) || (p.length > 4 && tok.startsWith(p.slice(0, -1)));
    for (let i = 0; P.length && i < S.length; i++) {
      if (HOLE.test(P[0]) || !tokMatch(S[i].t, P[0])) continue;
      let j = i, ok = true;
      for (let k = 1; k < P.length && ok; k++) {
        if (HOLE.test(P[k])) continue;
        let found = -1;
        for (let n = j + 1; n <= Math.min(S.length - 1, j + 3); n++) if (tokMatch(S[n].t, P[k])) { found = n; break; }
        if (found < 0) ok = false; else j = found;
      }
      if (ok) return esc(src.slice(0, S[i].s)) + "<mark>" + esc(src.slice(S[i].s, S[j].e)) + "</mark>" + esc(src.slice(S[j].e));
    }
    const toks = word.split(/\s+/).map((t) => t.replace(/[^A-Za-z'-]/g, "")).filter((t) => t.length > 1 && !STOP.has(t.toLowerCase()));
    let out = text;
    toks.forEach((t) => {
      const stem = t.length > 4 ? t.slice(0, t.length - (/(e|y)$/i.test(t) ? 1 : 0)) : t;
      const re = new RegExp("(^|[^A-Za-z>])(" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[A-Za-z]*)", "i");
      out = out.replace(re, "$1<mark>$2</mark>");
    });
    return out;
  }

  function blankSentence(sentence, w) {
    const h = highlight(noLead(sentence), w);
    if (h.includes("<mark>")) return h.replace(/<mark>[\s\S]*?<\/mark>/g, '<span class="vb-sp-blank">________</span>');
    return esc(noLead(sentence));
  }

  function highlightZh(zh, mean) {
    const f = window.QCEn ? window.QCEn.zhOf(mean, String(zh || "")) : "", k = f ? zh.indexOf(f) : -1;
    return k < 0 ? esc(zh) : `${esc(zh.slice(0, k))}<mark>${esc(f)}</mark>${esc(zh.slice(k + f.length))}`;
  }
  const matched = (en, w) => [...highlight(en, w).matchAll(/<mark>(.*?)<\/mark>/g)].map((m) => m[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&"));

  // ==================== 词典（试卷里标过的生词） ====================
  let dict = null;
  let dictArr = null;
  let dictJob = null;

  function ensureDict() {
    return dictJob || (dictJob = new Promise((ok) => {
      if (window.QC_DICT) {
        buildDictIndex();
        ok();
        return;
      }
      const sc = document.createElement("script");
      sc.src = "data/dict.js?v=" + (((window.QC_INDEX || {}).fv || {}).dict || "1");
      sc.onload = () => { buildDictIndex(); ok(); };
      sc.onerror = () => { dictJob = null; ok(); };
      document.head.appendChild(sc);
    }));
  }

  // 解析单条真题溯源列表：优先展示用户「收藏原卷」，自动补足全站 168 套济南英语真题出处（最多 3 套）
  function resolveRealPaperSource(paper, sec, qNum) {
    if (!paper) return null;
    if (!paper.virtual && paperById(paper.id)) {
      return { paperId: paper.id, paperTitle: titleOf(paper), secId: (sec && sec.id) || "", secTitle: shortSecTitle(sec && sec.title), q: qNum || "" };
    }
    if (sec && sec.fromPaper && paperById(sec.fromPaper.paperId)) {
      const fp = sec.fromPaper;
      const qHit = qNum ? (sec.questions || []).find((q) => String(q.num) === String(qNum) && q.from) : null;
      return { paperId: fp.paperId, paperTitle: fp.title, secId: fp.secId, secTitle: shortSecTitle(fp.secTitle), q: qHit ? String(qHit.from.num || "") : "" };
    }
    const qHit = (sec && sec.questions || []).find((q) => (qNum ? String(q.num) === String(qNum) : true) && q.from && paperById(q.from.paperId));
    if (qHit && qHit.from) {
      return { paperId: qHit.from.paperId, paperTitle: qHit.from.title, secId: qHit.from.secId, secTitle: shortSecTitle(qHit.from.secTitle), q: String(qHit.from.num || "") };
    }
    return { paperId: "", paperTitle: titleOf(paper), secId: (sec && sec.id) || "", secTitle: shortSecTitle(sec && sec.title), q: qNum || "" };
  }
  function buildDictIndex() {
    if (dict) return;
    dict = new Map();
    dictArr = [];
    Object.entries(window.QC_DICT || {}).forEach(([k, v]) => {
      const obj = { k, w: v[0] || k, pos: v[1] || "", zh: v[2] || "" };
      dict.set(k, obj);
      if (obj.zh && /^[a-zA-Z]/.test(obj.w) && !/\.\.\.|…/.test(obj.w)) dictArr.push(obj);
    });
  }

  const IRREG = { went: "go", gone: "go", fell: "fall", fallen: "fall", took: "take", taken: "take", made: "make", gave: "give", given: "give", saw: "see", seen: "see", ate: "eat", eaten: "eat", got: "get", came: "come", ran: "run", sat: "sit", stood: "stand", told: "tell", said: "say", found: "find", felt: "feel", kept: "keep", left: "leave", lost: "lose", met: "meet", paid: "pay", sent: "send", spent: "spend", thought: "think", taught: "teach", brought: "bring", bought: "buy", caught: "catch", built: "build", held: "hold", heard: "hear", knew: "know", known: "know", wrote: "write", written: "write", began: "begin", begun: "begin", broke: "break", broken: "break", chose: "choose", chosen: "choose", drove: "drive", flew: "fly", grew: "grow", hid: "hide", led: "lead", meant: "mean", rode: "ride", rose: "rise", sang: "sing", slept: "sleep", spoke: "speak", stole: "steal", swam: "swim", threw: "throw", understood: "understand", woke: "wake", won: "win", wore: "wear", better: "good", best: "good", worse: "bad", worst: "bad", children: "child", men: "man", women: "woman", feet: "foot", teeth: "tooth", mice: "mouse", was: "be", were: "be", is: "be", are: "be", been: "be", did: "do", does: "do", done: "do", had: "have", has: "have" };
  const IRREG_FORMS = {
    go: "go → went → gone", fall: "fall → fell → fallen", take: "take → took → taken", make: "make → made → made",
    give: "give → gave → given", see: "see → saw → seen", eat: "eat → ate → eaten", get: "get → got → got",
    come: "come → came → come", run: "run → ran → run", stand: "stand → stood → stood", tell: "tell → told → told",
    find: "find → found → found", feel: "feel → felt → felt", keep: "keep → kept → kept", leave: "leave → left → left",
    lose: "lose → lost → lost", meet: "meet → met → met", pay: "pay → paid → paid", send: "send → sent → sent",
    spend: "spend → spent → spent", think: "think → thought → thought", teach: "teach → taught → taught",
    bring: "bring → brought → brought", buy: "buy → bought → bought", catch: "catch → caught → caught",
    build: "build → built → built", hold: "hold → held → held", hear: "hear → heard → heard",
    know: "know → knew → known", write: "write → wrote → written", begin: "begin → began → begun",
    break: "break → broke → broken", choose: "choose → chose → chosen", drive: "drive → drove → driven",
    fly: "fly → flew → flown", grow: "grow → grew → grown", hide: "hide → hid → hidden", lead: "lead → led → led",
    mean: "mean → meant → meant", rise: "rise → rose → risen", speak: "speak → spoke → spoken",
    spread: "spread → spread → spread", throw: "throw → threw → thrown", understand: "understand → understood → understood",
    win: "win → won → won", wear: "wear → wore → worn", deal: "deal → dealt → dealt", stick: "stick → stuck → stuck"
  };

  function lemmas(w) {
    const k = normKey(w);
    const out = [k];
    if (IRREG[k]) out.push(IRREG[k]);
    if (/ies$/.test(k)) out.push(k.slice(0, -3) + "y");
    if (/ied$/.test(k)) out.push(k.slice(0, -3) + "y");
    if (/es$/.test(k)) out.push(k.slice(0, -2));
    if (/s$/.test(k)) out.push(k.slice(0, -1));
    if (/ed$/.test(k)) { out.push(k.slice(0, -2)); out.push(k.slice(0, -1)); if (/(.)\1ed$/.test(k)) out.push(k.slice(0, -3)); }
    if (/ing$/.test(k)) { out.push(k.slice(0, -3)); out.push(k.slice(0, -3) + "e"); if (/(.)\1ing$/.test(k)) out.push(k.slice(0, -4)); }
    if (/er$/.test(k)) out.push(k.slice(0, -2));
    if (/est$/.test(k)) out.push(k.slice(0, -3));
    if (/ly$/.test(k)) out.push(k.slice(0, -2));
    return Array.from(new Set(out.filter(Boolean)));
  }
  function lookup(w) {
    if (!dict) return null;
    for (const k of lemmas(w)) { const hit = dict.get(k); if (hit) return hit; }
    return null;
  }

  // 智能拆解：从 9,723 条济南真题词库实时提取真实高频搭配、同族词与词缀规律
  function findExample(paperId, secId, w, hint) {
    const p = paperById(paperId);
    const sec = p && (p.sections || []).find((s) => s.id === secId);
    const items = (sec && Array.isArray(sec.translation)) ? sec.translation : [];
    const keys = lemmas(w);
    const hintN = normKey(hint || "");
    if (hintN) {
      const byHint = items.find((it) => normKey(cleanEn(it.en)).includes(hintN.slice(0, 50)));
      if (byHint) return byHint;
    }
    const k0 = normKey(w);
    let hit = items.find((it) => (it.words || []).some((x) => keys.includes(normKey(x.w))));
    if (hit) return hit;
    hit = items.find((it) => normKey(cleanEn(it.en)).includes(k0));
    if (hit) return hit;
    const first = k0.split(" ").find((t) => t.length > 2 && !STOP.has(t)) || k0;
    return items.find((it) => new RegExp("(^|[^a-z])" + first.replace(/[^a-z'-]/g, "").slice(0, Math.max(3, first.length - 2)), "i").test(cleanEn(it.en))) || null;
  }

  // ==================== 数据操作 ====================
  function entriesOf(bookId) { return bookId === "all" ? store.entries : store.entries.filter((e) => e.bookId === bookId); }
  function isSaved(w) { const k = normKey(w); return store.entries.some((e) => e.key === k); }
  function booksHaving(w) { const k = normKey(w); return store.entries.filter((e) => e.key === k).map((e) => e.bookId); }

  function addEntry(payload, bookId) {
    const k = normKey(payload.w);
    if (!k) return null;
    const ex = payload.ex || null;
    let e = store.entries.find((x) => x.key === k && x.bookId === bookId);
    if (e) {
      if (ex && ex.en && !e.examples.some((x) => normKey(x.en) === normKey(ex.en))) e.examples.push(ex);
      if (!e.zh && payload.zh) e.zh = payload.zh;
      if (!e.pos && payload.pos) e.pos = payload.pos;
    } else {
      const now = Date.now();
      e = normalizeEntry({
        id: uid(), bookId, key: k, w: String(payload.w).trim(), pos: payload.pos || "", zh: payload.zh || "",
        examples: ex ? [ex] : [], addedAt: now, status: "new", right: 0, wrong: 0, lastReview: 0,
        stage: 0, nextReviewAt: now, lapses: 0, note: ""
      });
      store.entries.unshift(e);
    }
    store.lastBook = bookId;
    save();
    return e;
  }
  function removeWord(w, bookId) {
    const k = normKey(w);
    store.entries = store.entries.filter((e) => !(e.key === k && (!bookId || e.bookId === bookId)));
    save();
  }
  function createBook(name) {
    const n = String(name || "").trim().slice(0, 20);
    if (!n) return null;
    const exist = store.books.find((b) => b.name === n);
    if (exist) return exist;
    const b = { id: "b" + Date.now().toString(36), name: n, createdAt: Date.now() };
    store.books.push(b);
    save();
    return b;
  }
  function suggestBook(paper) {
    const g = paper && paper.grade ? String(paper.grade) : "";
    const byGrade = g && store.books.find((b) => b.name.includes(g));
    if (byGrade) return byGrade.id;
    if (paper && paper.stage === "zhongkao") { const zk = store.books.find((b) => /中考/.test(b.name)); if (zk) return zk.id; }
    return store.lastBook;
  }
  // ==================== 页面上“已在单词本”的状态同步 ====================
  function syncButtons(w) {
    const k = normKey(w);
    document.querySelectorAll("[data-vb-add]").forEach((btn) => {
      if (normKey(btn.dataset.vbW) !== k) return;
      const saved = isSaved(btn.dataset.vbW);
      btn.classList.toggle("is-saved", saved);
      btn.textContent = saved ? "✓" : "+";
      btn.title = saved ? "已在单词本中（点击管理）" : "加入单词本";
    });
  }
  function updateBadges() {
    const n = store.entries.length;
    if (n !== updateBadges.n) { updateBadges.n = n; window.dispatchEvent(new Event("qc-vocab")); }
  }

  // ==================== 弹出菜单（选择单词本 / 管理 / 划词加入） ====================
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function placePop(node, rect) {
    document.body.appendChild(node);
    const w = node.offsetWidth, h = node.offsetHeight;
    let left = rect.left + window.scrollX;
    let top = rect.bottom + window.scrollY + 6;
    left = Math.max(8 + window.scrollX, Math.min(left, window.scrollX + document.documentElement.clientWidth - w - 8));
    if (rect.bottom + h + 12 > window.innerHeight) top = rect.top + window.scrollY - h - 6;
    node.style.left = left + "px";
    node.style.top = top + "px";
  }
  document.addEventListener("mousedown", (e) => { if (pop && !pop.contains(e.target) && !e.target.closest("[data-vb-add]") && !e.target.closest(".vb-sel-btn")) closePop(); }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePop(); const em = document.getElementById("vbExpModal"); if (em) em.remove(); } });

  function payloadFromButton(btn) {
    const eng = window.QuanchengExamEngine;
    const paper = eng && eng.getCurrentPaper ? eng.getCurrentPaper() : null;
    const secId = btn.dataset.vbSec || "";
    const sec = paper && (paper.sections || []).find((s) => s.id === secId);
    const realSrc = resolveRealPaperSource(paper, sec, btn.dataset.vbQ || "");
    let en = btn.dataset.vbEn || "", enzh = btn.dataset.vbEnzh || "";
    if (!en && paper) {
      const hit = findExample((realSrc && realSrc.paperId) || paper.id, (realSrc && realSrc.secId) || secId, btn.dataset.vbW);
      if (hit) { en = cleanEn(hit.en); enzh = hit.zh || ""; }
    }
    return {
      w: btn.dataset.vbW, pos: btn.dataset.vbPos || "", zh: btn.dataset.vbZh || "",
      ex: realSrc ? { en, zh: enzh, wzh: btn.dataset.vbZh || "", q: realSrc.q || "", paperId: realSrc.paperId, paperTitle: realSrc.paperTitle, secId: realSrc.secId, secTitle: realSrc.secTitle, at: Date.now() } : null,
      paper
    };
  }

  function bookMenuHTML(payload, title) {
    const sug = suggestBook(payload.paper);
    const have = new Set(booksHaving(payload.w));
    return `
      <div class="vb-pop-title">${esc(title)}</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b>${payload.pos ? ` <i>${esc(payload.pos)}</i>` : ""} ${esc(payload.zh || "")}</div>
      <div class="vb-pop-books">
        ${store.books.map((b) => `<button type="button" class="vb-pop-book${b.id === sug ? " is-sug" : ""}${have.has(b.id) ? " is-in" : ""}" data-vb-pick="${esc(b.id)}">${have.has(b.id) ? "✓ " : ""}${esc(b.name)}</button>`).join("")}
      </div>
      <div class="vb-pop-new"><input type="text" maxlength="20" placeholder="新建单词本，如：八年级单词本" data-vb-newname /><button type="button" class="btn btn-primary btn-xs" data-vb-create>新建并加入</button></div>`;
  }

  function openBookMenu(anchorRect, payload, title, onDone) {
    closePop();
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = bookMenuHTML(payload, title);
    pop.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-vb-pick]");
      if (pick) {
        const b = bookById(pick.dataset.vbPick);
        if (b) { addEntry(payload, b.id); toast(`已加入《${b.name}》`); closePop(); onDone && onDone(); }
        return;
      }
      if (e.target.closest("[data-vb-create]")) {
        const inp = pop.querySelector("[data-vb-newname]");
        const b = createBook(inp && inp.value);
        if (!b) { toast("先起个名字"); inp && inp.focus(); return; }
        addEntry(payload, b.id); toast(`已新建《${b.name}》并加入`); closePop(); onDone && onDone();
      }
    });
    pop.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-vb-newname]")) { e.preventDefault(); pop.querySelector("[data-vb-create]").click(); } });
    placePop(pop, anchorRect);
  }

  function openSavedMenu(anchorRect, payload) {
    closePop();
    const ids = booksHaving(payload.w);
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = `
      <div class="vb-pop-title">已在单词本中</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b> ${esc(payload.zh || "")}</div>
      <div class="vb-pop-in">${ids.map((id) => { const b = bookById(id); return b ? `<span>《${esc(b.name)}》<button type="button" class="vb-pop-link" data-vb-remove="${esc(id)}">移出</button></span>` : ""; }).join("")}</div>
      <div class="vb-pop-actions">
        <button type="button" class="btn btn-xs" data-vb-also>也加入其他单词本</button>
        <button type="button" class="btn btn-xs" data-vb-goto>打开单词本</button>
      </div>`;
    pop.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-vb-remove]");
      if (rm) { const b = bookById(rm.dataset.vbRemove); removeWord(payload.w, rm.dataset.vbRemove); toast(`已从《${b ? b.name : "单词本"}》移出`); syncButtons(payload.w); closePop(); return; }
      if (e.target.closest("[data-vb-also]")) { const r = pop.getBoundingClientRect(); openBookMenu(r, payload, "加入哪个单词本？", () => syncButtons(payload.w)); return; }
      if (e.target.closest("[data-vb-goto]")) { closePop(); openView(); }
    });
    placePop(pop, anchorRect);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-vb-add]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const payload = payloadFromButton(btn);
    const rect = btn.getBoundingClientRect();
    if (isSaved(payload.w)) { openSavedMenu(rect, payload); return; }
    if (store.books.length === 1) {
      const b = store.books[0];
      addEntry(payload, b.id);
      syncButtons(payload.w);
      toast(`已加入《${b.name}》`);
      return;
    }
    openBookMenu(rect, payload, "加入哪个单词本？", () => syncButtons(payload.w));
  }, true);

  // ==================== 划词加入 ====================
  let selBtn = null;
  function hideSelBtn() { if (selBtn) { selBtn.remove(); selBtn = null; } }
  const SENT_ABBR = /\b(?:Mr|Mrs|Ms|Dr|St|Prof|Jr|Sr|No|vs|etc|e\.g|i\.e|a\.m|p\.m)\.["”’)]*$/i;
  function rangeText(r) {
    const f = r.cloneContents();
    f.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
    f.querySelectorAll("p, div, li, h1, h2, h3, h4, h5, h6, tr").forEach((b) => b.append("\n"));
    return f.textContent;
  }
  function sentenceAround(range, node) {
    const block = node && (node.closest("p, li, td, .exam-q-stem, .mcq-opt-text, .option-bank-item, .exam-passage, div") || node);
    if (!block) return "";
    try {
      const pre = document.createRange(); pre.setStart(block, 0); pre.setEnd(range.startContainer, range.startOffset);
      const post = document.createRange(); post.setStart(range.endContainer, range.endOffset); post.setEnd(block, block.childNodes.length);
      const a = rangeText(pre), mid = range.toString(), z = rangeText(post);
      let start = 0;
      const reA = /[.!?。！？]["”’)]*(?=\s)|\n/g; let m;
      while ((m = reA.exec(a))) { const end = m.index + m[0].length; if (m[0] === "\n" || !SENT_ABBR.test(a.slice(0, end))) start = end; }
      let stop = z.length;
      const reZ = /[.!?。！？]["”’)]*(?=\s|$)|\n/g;
      while ((m = reZ.exec(z))) {
        if (m[0] === "\n") { stop = m.index; break; }
        const end = m.index + m[0].length;
        if (!SENT_ABBR.test(a + mid + z.slice(0, end))) { stop = end; break; }
      }
      return (a.slice(start) + mid + z.slice(0, stop)).replace(/\s+/g, " ").replace(/^[•·*\-–—]\s*/, "").trim();
    } catch (e) { return ""; }
  }
  function selectionPayload(range, text) {
    const eng = window.QuanchengExamEngine;
    const paper = eng && eng.getCurrentPaper ? eng.getCurrentPaper() : null;
    if (!paper) return null;
    const node = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
    const secEl = node && node.closest('[id^="sec_"]');
    const secId = secEl ? secEl.id.slice(4) : "";
    const sec = (paper.sections || []).find((s) => s.id === secId);
    let en = "", enzh = "", zh = "", pos = "";
    const trSent = node && node.closest(".tr-sent");
    if (trSent) {
      const enEl = trSent.querySelector(".tr-en"), zhEl = trSent.querySelector(".tr-zh");
      en = enEl ? enEl.textContent.replace(/\s+/g, " ").trim() : "";
      enzh = zhEl ? zhEl.textContent.trim() : "";
    } else {
      en = sentenceAround(range, node);
    }
    const realSrc = resolveRealPaperSource(paper, sec, "");
    const item = findExample((realSrc && realSrc.paperId) || paper.id, (realSrc && realSrc.secId) || secId, text, en);
    if (item) {
      const itemEn = cleanEn(item.en);
      if (!en || (en && normKey(itemEn).includes(normKey(en).slice(0, 40)))) en = itemEn;
      if (!enzh && normKey(cleanEn(item.en)).includes(normKey(en).slice(0, 40))) enzh = item.zh || "";
      const wd = (item.words || []).find((x) => lemmas(text).includes(normKey(x.w)));
      if (wd) { zh = wd.zh; pos = wd.pos || ""; }
    }
    if (!zh) { const d = lookup(text); if (d) { zh = d.zh; pos = pos || d.pos; } }
    return { w: text, pos, zh, ex: { en, zh: enzh, wzh: zh, q: (realSrc && realSrc.q) || "", paperId: (realSrc && realSrc.paperId) || "", paperTitle: (realSrc && realSrc.paperTitle) || titleOf(paper), secId: (realSrc && realSrc.secId) || secId, secTitle: (realSrc && realSrc.secTitle) || shortSecTitle(sec && sec.title), at: Date.now() }, paper };
  }
  function onSelectionEnd() {
    setTimeout(() => {
      const ws = document.getElementById("examWorkspace");
      const sel = window.getSelection();
      if (!ws || ws.classList.contains("hidden") || !sel || sel.isCollapsed || !sel.rangeCount) { hideSelBtn(); return; }
      const text = sel.toString().replace(/\s+/g, " ").trim().replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "");
      const range = sel.getRangeAt(0);
      if (!ws.contains(range.commonAncestorContainer) || !/^[A-Za-z][A-Za-z'’ -]{0,38}$/.test(text) || text.split(" ").length > 4) { hideSelBtn(); return; }
      const rect = range.getBoundingClientRect();
      hideSelBtn();
      selBtn = document.createElement("button");
      selBtn.type = "button";
      selBtn.className = "vb-sel-btn";
      selBtn.textContent = isSaved(text) ? "✓ 已在单词本" : "＋ 加入单词本";
      selBtn.style.left = (rect.left + window.scrollX + rect.width / 2) + "px";
      selBtn.style.top = (rect.top + window.scrollY - 40) + "px";
      selBtn.addEventListener("mousedown", (e) => e.preventDefault());
      ensureDict();
      selBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        await ensureDict();
        const payload = selectionPayload(range, text);
        hideSelBtn();
        if (!payload) return;
        if (isSaved(payload.w)) { openSavedMenu(rect, payload); return; }
        openSelectionMenu(rect, payload);
      });
      document.body.appendChild(selBtn);
    }, 10);
  }
  function openSelectionMenu(rect, payload) {
    closePop();
    const sug = suggestBook(payload.paper);
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = `
      <div class="vb-pop-title">加入单词本</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b>${payload.pos ? ` <i>${esc(payload.pos)}</i>` : ""}</div>
      <label class="vb-pop-label">本页释义${payload.zh ? "" : "（站内词库未收录，可自己填写）"}</label>
      <input type="text" class="vb-pop-input" maxlength="60" value="${esc(payload.zh)}" placeholder="例如：摔倒；跌倒" data-vb-zhinput />
      ${payload.ex && payload.ex.en ? `<div class="vb-pop-ex">${highlight(noLead(payload.ex.en), payload.w)}${payload.ex.zh ? `<div class="vb-pop-exzh">${highlightZh(noLead(payload.ex.zh), payload.zh)}</div>` : ""}</div>` : ""}
      <label class="vb-pop-label">放进</label>
      <select class="vb-pop-select" data-vb-bookselect>${store.books.map((b) => `<option value="${esc(b.id)}"${b.id === sug ? " selected" : ""}>${esc(b.name)}</option>`).join("")}</select>
      <div class="vb-pop-actions"><button type="button" class="btn btn-primary btn-xs" data-vb-confirm>加入</button><button type="button" class="btn btn-xs" data-vb-cancel>取消</button></div>`;
    pop.addEventListener("click", (e) => {
      if (e.target.closest("[data-vb-cancel]")) { closePop(); return; }
      if (e.target.closest("[data-vb-confirm]")) {
        payload.zh = pop.querySelector("[data-vb-zhinput]").value.trim();
        if (payload.ex) payload.ex.wzh = payload.zh;
        const b = bookById(pop.querySelector("[data-vb-bookselect]").value) || store.books[0];
        addEntry(payload, b.id);
        syncButtons(payload.w);
        toast(`已加入《${b.name}》`);
        closePop();
        const s = window.getSelection(); if (s) s.removeAllRanges();
      }
    });
    placePop(pop, rect);
    const inp = pop.querySelector("[data-vb-zhinput]"); if (inp && !inp.value) inp.focus();
  }
  document.addEventListener("mouseup", (e) => { if (!e.target.closest(".vb-sel-btn") && !e.target.closest(".vb-pop")) onSelectionEnd(); });
  document.addEventListener("touchend", (e) => { if (!e.target.closest(".vb-sel-btn") && !e.target.closest(".vb-pop")) onSelectionEnd(); });
  window.addEventListener("scroll", (e) => { hideSelBtn(); if (pop && !(e.target && e.target.nodeType === 1 && pop.contains(e.target))) closePop(); }, true);

  // ==================== 发音 ====================
  function speak(text, rate) {
    try {
      if (!window.speechSynthesis) { toast("这个浏览器不能朗读"); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || "").replace(/\bsth\.?/g, "something").replace(/\bsb\.?/g, "somebody"));
      u.lang = "en-US";
      u.rate = rate || store.prefs.listenRate || 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }
  function playWordNow(e) {
    if (!e) return;
    if (window.QCAudio) window.QCAudio.playWord(e.w, e.pos);
    else speak(e.w);
  }

  // ==================== 单词本页面 ====================
  function viewEl() { return document.getElementById("vocabView"); }
  function isViewVisible() { const v = viewEl(); return Boolean(v && !v.classList.contains("hidden")); }
  function openView() {
    const b = bridge();
    if (b && b.setView) b.setView("vocab");
  }

  // ==================== Word 导出（完整记忆表 & 自测默写卷） ====================
  function exportDoc(bookId, mode) {
    const list = entriesOf(bookId).slice().sort((a, b) => b.addedAt - a.addedAt);
    const baseName = bookId === "all" ? "全部单词" : (bookById(bookId) || {}).name || "单词本";
    const name = mode === "dictation" ? `${baseName}-默写` : `${baseName}-单词表`;
    const html = mode === "dictation"
      ? `<h1>${esc(baseName)}（默写）</h1><p class="sub-meta">共 ${list.length} 个单词，看着中文意思和句子，把单词写出来</p><table class="score-tbl" data-cols="28,28,44"><tr><th>写单词</th><th>意思</th><th>试卷里的原句</th></tr>${list.map((e, i) => {
          const x = e.examples[0] || {};
          const blankEx = x.en ? blankSentence(x.en, e.w).replace(/<span class="vb-sp-blank">________<\/span>/g, "______________") : "";
          return `<tr><td><p data-jc="left">${i + 1}. ___________________</p></td><td><p data-jc="left"><span class="dim">${esc(e.pos || "")}</span> ${esc(e.zh || "")}</p></td><td>${blankEx ? `<p data-jc="left">${blankEx}</p>` : ""}${x.zh ? `<p data-jc="left"><span class="dim">${esc(noLead(x.zh))}</span></p>` : ""}</td></tr>`;
        }).join("")}</table>`
      : `<h1>${esc(baseName)}</h1><p class="sub-meta">共 ${list.length} 个单词</p><table class="score-tbl" data-cols="24,24,52"><tr><th>单词</th><th>意思</th><th>试卷里的原句</th></tr>${list.map((e, i) => {
          const x = e.examples[0] || {};
          return `<tr><td><p data-jc="left">${i + 1}. <b>${esc(e.w)}</b> <span class="dim">${esc(e.pos || "")}</span></p></td><td><p data-jc="left">${esc(e.zh || "")}</p>${e.note ? `<p data-jc="left"><span class="dim">助记：${esc(e.note)}</span></p>` : ""}</td><td>${x.en ? `<p data-jc="left">${highlight(noLead(x.en), e.w).replace(/<(\/?)mark>/g, "<$1u>")}</p>` : ""}${x.zh ? `<p data-jc="left"><span class="dim">${highlightZh(noLead(x.zh), x.wzh || e.zh).replace(/<(\/?)mark>/g, "<$1u>")}</span></p>` : ""}${x.paperTitle ? `<p data-jc="left"><span class="dim">${esc(x.paperTitle)}</span></p>` : ""}</td></tr>`;
        }).join("")}</table>`;
    window.QuanchengExamEngine.loadDocx().then(() => window.QCDocx.save(html, name)).catch(() => toast("没有下载成功，看看网络再试一次"));
  }

  function openExportPicker(bookId) {
    const old = document.getElementById("vbExpModal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "vbExpModal";
    m.className = "modal-backdrop";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = `<div class="modal-card">
      <div class="modal-h"><div><h3>导出 Word</h3><p>两种都可以打印出来用。</p></div><button type="button" class="x-ic" data-ve-close aria-label="关闭">${window.QuanchengExamEngine.ICO.x}</button></div>
      <div class="exp">
        <button type="button" data-ve-go="full"><b>单词表</b><span>单词、意思和试卷里的原句，拿来背</span>${window.QuanchengExamEngine.ICO.down}</button>
        <button type="button" data-ve-go="dictation"><b>默写</b><span>只给中文意思，句子里的单词空着，拿来写</span>${window.QuanchengExamEngine.ICO.down}</button>
      </div>
    </div>`;
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest("[data-ve-close]")) { m.remove(); return; }
      const go = e.target.closest("[data-ve-go]");
      if (go) { m.remove(); exportDoc(bookId, go.dataset.veGo); }
    });
    document.body.appendChild(m);
  }

  // ==================== 对外接口 ====================
  window.QuanchengVocab = {
    matched,
    isSaved,
    openView,
    lookup,
    ensureDict,
    addEntry,
    removeWord,
    createBook,
    data: () => store,
    saveData: save,
    exportWord: openExportPicker,
    count: () => (window.QCWords ? window.QCWords.todo() : 0),
    returnFromTrace: (c) => window.QCWords && window.QCWords.back(c)
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateBadges); else updateBadges();
})();
