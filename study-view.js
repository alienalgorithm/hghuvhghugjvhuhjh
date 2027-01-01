/**
 * 飞速进步里的“要背的”和“压轴题”，还有每天做题的记录。“今天要做的”和“薄弱点”在 me-view.js。
 *   #/study            今天要做的
 *   #/study/weak       薄弱点
 *   #/study/memorize   要背的：语文默写、化学方程式、物理公式、英语句子
 *   #/study/hot        压轴题：每科最难的那几类，一次做几道
 */
(function () {
  "use strict";
  const D = window.QCData, UI = window.QCUI;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const ls = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { UI.toast("浏览器的存储空间不够，这次没有存上"); } };
  const CK = "quancheng_checkin_v1", MEMO = "quancheng_memo_v1", GRADES = ["七年级", "八年级", "九年级"];
  const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  // ---------- 每天做了几道题（做满 5 道算学了一天），成绩单海报上写连续几天 ----------
  const checkin = () => { const c = ls(CK, {}); return c && c.days ? c : { days: {} }; };
  const isDone = (r) => Boolean(r && (r.checked || (r.qCount || 0) >= 5));
  function computeCheckinStats() {
    const days = checkin().days, t = new Date(), today = isDone(days[key(t)]), d = new Date(t); let n = 0;
    if (!today) d.setDate(d.getDate() - 1);
    while (isDone(days[key(d)]) && n < 2000) { n++; d.setDate(d.getDate() - 1); }
    return { streak: n, todayChecked: today, totalQs: Object.values(days).reduce((a, r) => a + (Number(r.qCount) || 0), 0) };
  }
  window.addEventListener("qc-graded", (e) => {
    const l = ((e.detail || {}).records || []).filter((r) => r.id); if (!l.length) return;
    const c = checkin(), k = key(new Date()), r = c.days[k] || { qCount: 0, correct: 0, seenIds: [] }, seen = new Set(r.seenIds || []);
    l.forEach((x) => { if (seen.has(x.id)) return; seen.add(x.id); r.qCount++; if (x.correct) r.correct++; });
    r.seenIds = [...seen].slice(-300); if (r.qCount >= 5) r.checked = true;
    Object.keys(c.days).forEach((d) => { if (d !== k) delete c.days[d].seenIds; }); c.days[k] = r; put(CK, c);
    window.dispatchEvent(new CustomEvent("qc-study"));
  });

  let root = null, tab = "", memo = null;
  const live = () => root && root.isConnected && location.hash.startsWith("#/study/" + tab);
  const chips = (k, arr, v) => `<div class="xf-ds">${arr.map(([a, t]) => `<button type="button" class="${a === v ? "on" : ""}" data-s="${k}" data-v="${esc(a)}">${esc(t)}</button>`).join("")}</div>`;
  const head = (t, p) => `${window.QCMeView.studyNav("#/study/" + tab)}<div class="xf-h wd-h"><div><h1>${t}</h1><p>${p}</p></div></div>`;

  // ---------- 要背的 ----------
  const B = { s: "cn", g: "", f: "todo", i: 0, open: false, res: null, off: new Set() };
  const SUBS = [["cn", "古诗文默写"], ["chem", "化学方程式"], ["phys", "物理公式"], ["en", "英语句子"]];
  function memoList() { const st = ls(MEMO, {}), all = (memo[B.s] || []).filter((x) => B.s !== "cn" || !B.g || x.grade === B.g); return { st, all, l: all.filter((x) => B.f === "all" || (B.f === "ok") === (st[x.id] === 1)) }; }
  // 一个字一个字对：漏的、多的、错的标出来
  function diff(input, ans) {
    const P = /[\s，。？！、；：“”‘’.,?!]/g, a = [...String(input).replace(P, "")], b = [...String(ans).replace(P, "")];
    if (a.join("") === b.join("")) return { ok: true, h: `<span>${esc(ans)}</span>` };
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    let i = 0, j = 0, h = ""; while (i < m || j < n) { if (i < m && j < n && a[i] === b[j]) { h += `<span>${esc(b[j])}</span>`; i++; j++; } else if (i < m && j < n && d[i + 1][j] === d[i][j + 1]) { h += `<s>${esc(a[i])}</s><b>${esc(b[j])}</b>`; i++; j++; } else if (j < n && (i === m || d[i][j + 1] >= d[i + 1][j])) h += `<b>${esc(b[j++])}</b>`; else h += `<s>${esc(a[i++])}</s>`; }
    return { ok: false, h };
  }
  function drawMemo() {
    const { st, all, l } = memoList(), ok = all.filter((x) => st[x.id] === 1).length; if (B.i >= l.length) B.i = Math.max(0, l.length - 1); const x = l[B.i], cn = B.s === "cn";
    root.innerHTML = `${head("要背的", "看着题自己先想，再看答案。没记住的会一直留着。")}${chips("s", SUBS, B.s)}
      <div class="panel xf-sheet mm"><div class="mm-h"><div>${chips("f", [["todo", "没记住的"], ["ok", "记住了的"], ["all", "全部"]], B.f)}${cn ? chips("g", [["", "三个年级"], ...GRADES.map((g) => [g, g])], B.g) : ""}</div><p>记住了 <b>${ok}</b> 个，一共 ${all.length} 个</p></div>
      ${x ? `<div class="mm-c"><p class="mm-t">${esc(cn ? `${x.title}　${x.author}` : x.mod)}<i>${B.i + 1} / ${l.length}</i></p><p class="mm-q">${esc(cn ? x.prompt : x.q)}</p>
        ${cn ? `<form data-mm><input type="text" name="v" autocomplete="off" value="${esc(B.res ? B.res.v : "")}" placeholder="写出空着的那一句" aria-label="写出空着的那一句" /><button type="submit" class="btn btn-primary">对一对</button></form>` : ""}
        ${B.res ? `<div class="mm-r ${B.res.ok ? "ok" : ""}"><p>${B.res.ok ? "全对。" : "红的是写错或者漏掉的字："}</p><div>${B.res.h}</div></div>` : ""}
        ${B.open ? `<div class="mm-a"><p>${esc(cn ? x.ans : x.a)}</p></div>` : ""}${(B.open || B.res) && (x.tip || x.note) ? `<p class="xf-note">${esc(x.tip || x.note)}</p>` : ""}
        <div class="wd-act is-c">${B.open || B.res ? `<button type="button" class="btn btn-primary btn-lg" data-s="mark" data-v="1">记住了</button><button type="button" class="btn btn-lg" data-s="mark" data-v="0">没记住，过会儿再来</button>` : `<button type="button" class="btn btn-lg${cn ? "" : " btn-primary"}" data-s="open">看答案</button>`}</div>
        <div class="mm-n"><button type="button" class="btn-link" data-s="go" data-v="-1"${B.i ? "" : " disabled"}>上一个</button><button type="button" class="btn-link" data-s="go" data-v="1"${B.i < l.length - 1 ? "" : " disabled"}>下一个</button></div></div>` : `<div class="mm-c"><p class="mm-q">${B.f === "todo" ? "这里的都记住了。" : "这里还没有。"}</p></div>`}</div>`;
    document.title = "要背的 - 济南本地题库";
  }

  // ---------- 压轴题 ----------
  const last = (x, n) => x.qType === "解答与计算" && Number(x.qNum) >= n;
  const HARD = [
    ["数学", "最后三道大题", "二次函数、相似、圆、规律，都在这几道里", 3, (x) => last(x, 23) || (x.qType === "解答与计算" && /二次函数|相似|圆/.test(x.topic))],
    ["物理", "计算题", "电功率、欧姆定律、压强和浮力", 4, (x) => x.qType === "解答与计算"],
    ["物理", "实验题", "看图、读数、写结论、说原因", 4, (x) => x.qType === "实验与探究"],
    ["化学", "推断和实验", "框图推断、流程、实验探究", 4, (x) => x.qType === "实验与探究"],
    ["化学", "计算题", "化学方程式、溶质质量分数", 4, (x) => x.qType === "解答与计算"],
    ["英语", "情景运用", "看图写话，和中考的样子一样", 2, (x) => x.qType === "情景运用（看图写话）"],
    ["语文", "现代文阅读", "概括、赏析、人物、主旨", 2, (x) => x.qType === "现代文阅读"],
    ["语文", "文言文和诗词", "实词、翻译、比较阅读", 3, (x) => x.qType === "古诗文与名著"]
  ];
  let items = null;
  async function drawHard() {
    root.innerHTML = `${head("压轴题", "一科已经能拿到八成五以上，再来做这些。没到的，先去补薄弱点，同样的时间能多拿分。")}<div class="panel xf-sheet" id="stHard"><div class="x-load"><i></i></div></div>`; document.title = "压轴题 - 济南本地题库";
    try { items = items || (await window.QCZujuan.getItems()); } catch { if (live()) root.querySelector("#stHard").innerHTML = '<div class="empty"><h3>没有加载出来</h3><p>看看网络，再试一次。</p></div>'; return; }
    if (!live()) return; const subs = [...new Set(HARD.map((h) => h[0]))];
    root.querySelector("#stHard").innerHTML = subs.map((s) => `<section class="xf-sec"><h2>${s}</h2><div><ul class="me-wk">${HARD.map((h, i) => [h, i]).filter(([h]) => h[0] === s).map(([h, i]) => `<li><div><b>${h[1]}</b><span>${h[2]}</span></div><em>${items.filter((x) => x.subject === s && h[4](x)).length} 道</em><button type="button" class="btn btn-sm btn-primary" data-s="hard" data-v="${i}">做 ${h[3]} 道</button></li>`).join("")}</ul></div></section>`).join("");
  }
  async function hard(i) {
    const [s, t, , n, f] = HARD[i], g = ls("quancheng_user_pref_v1", {}).grade, all = items.filter((x) => x.subject === s && f(x)), own = all.filter((x) => x.grade === (g || "九年级")), l = (own.length >= n ? own : all).slice().sort((a, b) => (b.year || 0) - (a.year || 0) + (Math.random() - 0.5) * 6).slice(0, n); if (!l.length) return;
    UI.toast("正在准备题目"); const p = await window.QCZujuan.buildPaperFromKeys(`${s}${t}`, l.map((x) => x.key), s); if (p) window.QCApp.openCustomPaper(p);
  }

  let bound = false;
  function bind() {
    if (bound) return; bound = true;
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-s]"); if (!b || !live()) return; const k = b.dataset.s, v = b.dataset.v, y = window.scrollY;
      if (k === "hard") { hard(+v); return; }
      const clear = () => { B.open = false; B.res = null; };
      if (k === "open") B.open = true; else if (k === "go") { B.i += +v; clear(); } else if (k === "mark") { const { st, l } = memoList(); st[l[B.i].id] = +v; put(MEMO, st); if (B.f !== "todo" || v === "0") B.i = B.i + 1 < l.length ? B.i + 1 : 0; clear(); } else { B[k] = v; B.i = 0; clear(); }
      drawMemo(); window.scrollTo({ top: y, behavior: "instant" });
    });
    root.addEventListener("submit", (e) => { if (!e.target.matches("[data-mm]") || !live()) return; e.preventDefault(); const { l } = memoList(), v = new FormData(e.target).get("v").trim(), y = window.scrollY; if (!v) return; B.res = Object.assign({ v }, diff(v, l[B.i].ans)); drawMemo(); window.scrollTo({ top: y, behavior: "instant" }); });
  }
  async function render(el, path, qs) {
    root = el; bind(); tab = String(path || "").split("/")[0];
    if (tab === "diagnosis") { location.replace(`#/study/weak${qs ? `?${qs}` : ""}`); return; }
    if (tab === "hot") { drawHard(); return; }
    if (tab !== "memorize") { window.QCMeView.study(el, tab, qs); return; }
    if (!memo) { el.innerHTML = '<div class="x-load"><i></i></div>'; try { memo = await D.memorize(); } catch { el.innerHTML = `${head("要背的", "")}<div class="empty"><h3>没有加载出来</h3><p>看看网络，再试一次。</p></div>`; return; } const g = ls("quancheng_user_pref_v1", {}).grade; B.g = GRADES.includes(g) ? g : ""; if (!live()) return; }
    drawMemo();
  }
  window.QCStudy = { render, computeCheckinStats };
})();
