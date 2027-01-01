/**
 * “我的”“今天要做的”“薄弱点”几个页面，以及倒计时页面里的学习安排。数据和算法都在 me-data.js。
 *   #/me              档案
 *   #/me/scores       成绩档案（?s=数学 只看一科）
 *   #/me/add          记一次成绩（?id= 改一条）
 *   #/me/score/<id>   一科成绩：是哪套卷子、每题得分、丢分的知识点、卷子照片
 *   #/me/set          背景和备份
 *   #/study           今天要做的
 *   #/study/weak      薄弱点
 */
(function () {
  "use strict";
  const M = window.QCMe, D = window.QCData, UI = window.QCUI, E = window.QuanchengExamEngine;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const day = (s, y) => { const [a, b, c] = String(s).split("-").map(Number); return `${y === false ? "" : `${a} 年 `}${b} 月 ${c} 日`; };
  const n1 = (x) => String(Math.round(x * 10) / 10);
  const pc = (x) => `${Math.round(x * 100)}%`;
  const KINDS = ["期中", "期末", "月考", "单元测验", "一模", "二模", "三模", "中考", "自己测验"];
  const DIST = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "长清区", "章丘区"];
  const know = (sub, id, tail) => `#/knowledge/${encodeURIComponent(sub)}/${id}${tail || ""}`;
  const nav = (l, on, label) => `<nav class="xf-nav" aria-label="${label}">${l.map(([h, t]) => `<a href="${h}"${h === on ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
  const meNav = (on) => nav([["#/me", "档案"], ["#/me/scores", "成绩档案"], ["#/me/set", "设置和备份"]], on, "我的");
  const studyNav = (on) => nav([["#/study", "今天要做的"], ["#/study/weak", "薄弱点"], ["#/study/memorize", "要背的"], ["#/study/hot", "压轴题"]], on, "飞速进步");
  const sec = (t, h, id) => `<section class="xf-sec"${id ? ` id="${id}"` : ""}><h2>${t}</h2><div>${h}</div></section>`;
  const chips = (k, arr, v) => `<div class="xf-ds is-pick">${arr.map((x) => { const [a, t] = Array.isArray(x) ? x : [x, x]; return `<button type="button" class="${String(a) === String(v) ? "on" : ""}" data-m="${k}" data-v="${esc(a)}">${esc(t)}</button>`; }).join("")}</div>`;
  const wait = '<div class="x-load"><i></i></div>';
  const recName = (r) => r.name || (r.type === "自己测验" ? "自己测验" : r.type === "中考" ? "中考" : `${r.type}${/考$|模$|测验$/.test(r.type) ? "" : "考试"}`);
  let root = null, at = "", bound = false;
  const $ = (s) => root.querySelector(s);
  const here = (h) => root && root.isConnected && location.hash.split("?")[0].startsWith(h);
  const title = (t) => { document.title = `${t} - 济南本地题库`; };

  // ==================== 档案 ====================
  const lineOf = (u) => { const a = M.age(u), l = [a ? `${a} 岁` : "", u.grade, u.school || u.district].filter(Boolean).join("，"); return l ? esc(l) : "填好年级和地区，网站就按你的年级、你们区的卷子来安排。"; };
  async function drawProfile() {
    const u = M.profile(), a = M.age(u), [by, bm] = String(u.birth || "-").split("-"), y = new Date().getFullYear();
    root.innerHTML = `${meNav("#/me")}<div class="xf-h wd-h"><div><h1>${esc(u.name || "我的档案")}</h1><p>${lineOf(u)}</p></div></div>
      ${u.up && u.was && M.gap(u.up, M.today()) < 60 ? `<p class="me-tip">新学年开始了，年级已经从${esc(u.was)}改成${esc(u.grade)}。<button type="button" class="btn-link" data-m="grade" data-v="${esc(u.was)}">不对，改回${esc(u.was)}</button></p>` : ""}
      <div class="panel xf-sheet">
      ${sec("档案", `<div class="me-form">
        <label><span>姓名</span><input type="text" data-pf="name" maxlength="12" value="${esc(u.name || "")}" placeholder="怎么称呼你" autocomplete="off" /></label>
        <label><span>学校</span><input type="text" data-pf="school" maxlength="30" list="meSch" value="${esc(u.school || "")}" placeholder="输入两个字，从下面选" autocomplete="off" /></label><datalist id="meSch"></datalist>
        <div><span>出生年月</span><div class="me-two"><select data-pf="by" aria-label="哪一年出生"><option value="">年</option>${Array.from({ length: 14 }, (_, i) => y - 8 - i).map((v) => `<option${String(v) === by ? " selected" : ""}>${v}</option>`).join("")}</select><select data-pf="bm" aria-label="几月出生"><option value="">月</option>${Array.from({ length: 12 }, (_, i) => `<option value="${String(i + 1).padStart(2, "0")}"${+bm === i + 1 ? " selected" : ""}>${i + 1}</option>`).join("")}</select>${a ? `<em>今年 ${a} 岁</em>` : ""}</div></div>
        <div><span>年级</span>${chips("grade", M.GRADES.slice(0, 3), u.grade)}</div>
        <div><span>所在区</span>${chips("district", DIST, u.district)}</div></div>
        <p class="xf-note">年级每年 8 月自动升一级，不用自己改。这些只存在这台设备的浏览器里，别人看不到。</p>`)}
      ${sec("成绩", '<div id="meSc"></div>')}
      ${sec("现在最该补的", `<div id="meWk">${wait}</div>`)}
      ${sec("给你挑的卷子", `<div id="mePp">${wait}</div>`)}
      ${sec("做过的", doneHTML())}</div>`;
    title("我的档案");
    $("#meSc").innerHTML = brief();
    D.schools().then((s) => { const l = (s && s.schools) || (window.QC_SCHOOLS || {}).schools || [], d = $("#meSch"); if (d) d.innerHTML = l.map((x) => `<option value="${esc(x.name)}">${esc(x.district)}</option>`).join(""); }).catch(() => 0);
    fillLists();
  }
  async function fillLists() {
    const u = M.profile(), ov = await M.overview(); if (!$("#meWk")) return;
    $("#meWk").innerHTML = ov.subs.some((s) => s.n) ? `<ol class="me-wl">${best(ov, 4).map(weakLine).join("")}</ol><div class="wd-act is-s"><a class="btn btn-primary" href="#/study">看今天要做的</a><a class="btn" href="#/study/weak">所有薄弱点</a></div>` : noData();
    const subs = ov.subs.slice().sort((a, b) => (a.avg ?? 0.7) - (b.avg ?? 0.7)).slice(0, 4), name = ov.key === "zk" ? "中考和模拟" : ov.exam.name.replace(/^.年级|考试$/g, "");
    $("#mePp").innerHTML = `<p class="kp-p">${u.grade ? "" : "还没选年级，先按九年级挑。"}${esc(name)}卷，先挑${u.district ? `${esc(u.district)}的、` : ""}新的、你没做过的。做的时候按考试时间来，做完把成绩记下来。</p><dl class="me-pp">${subs.map((s) => `<div><dt>${s.sub}</dt><dd>${M.papersFor(s.sub, ov.grade, ov.key, 2).map((p) => `<a href="#/p/${encodeURIComponent(p.id)}">${esc(window.QCFind.label(p))}</a>`).join("")}</dd></div>`).join("")}</dl>`;
  }
  const noData = () => `<p class="kp-p">还没有成绩，也没有做题记录，看不出哪里弱。做完下面任何一件事，就能看出来：</p><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记一次成绩</a><a class="btn" href="#/study/weak">做 10 道摸底题</a></div>`;
  function doneHTML() {
    let n = 0, q = 0, t = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("quancheng_paper_prog_v1_")) try { const g = JSON.parse(localStorage.getItem(k)); if (g.submitted) n++; q += g.answeredCount || 0; t += g.elapsedSec || 0; } catch { /* 坏的跳过 */ } }
    const m = Math.round(t / 60);
    return `<p class="kp-p">${q ? `交过 ${n} 套卷子，答过 ${q} 道题${m ? `，用了 ${m >= 60 ? `${Math.floor(m / 60)} 小时 ${m % 60} 分` : `${m} 分`}钟` : ""}。` : "还没有做过题。"}</p><p class="xf-links"><a href="#/history">做题记录</a><a href="#/wrong">错题本</a><a href="#/fav">收藏</a><a href="#/vocab">单词本</a></p>`;
  }

  // ==================== 成绩档案 ====================
  const stat = (l) => { const r = l.map(M.rate); return { n: l.length, last: r[0], avg: r.reduce((a, b) => a + b, 0) / r.length, max: Math.max(...r), diff: r.length > 1 ? r[0] - r[1] : null }; };
  const diffT = (d) => (d === null ? "" : Math.abs(d) < 0.005 ? "没变" : `${d > 0 ? "高了" : "低了"} ${Math.round(Math.abs(d) * 100) || 1} 个百分点`);
  function subTable(l) {
    const subs = M.SUBJECTS.filter((s) => l.some((r) => r.sub === s));
    return `<table class="xf-tb me-tb"><thead><tr><th>学科</th><th>最近一次</th><th>平均得分率</th><th>和上一次比</th></tr></thead><tbody>${subs.map((s) => { const x = l.filter((r) => r.sub === s), t = stat(x); return `<tr><td><a href="#/me/scores?s=${encodeURIComponent(s)}">${s}</a></td><td data-t="最近一次"><b>${n1(x[0].got)}</b> / ${n1(x[0].full)}</td><td data-t="平均得分率">${pc(t.avg)}</td><td data-t="和上一次比">${diffT(t.diff) || "只记过一次"}</td></tr>`; }).join("")}</tbody></table>`;
  }
  const brief = () => { const l = M.scores(); return l.length ? `${subTable(l)}<div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记一次成绩</a><a class="btn" href="#/me/scores">所有成绩</a></div>` : `<p class="kp-p">每次考完，把各科分数填进来。能填每道题得几分最好，网站就知道分丢在哪个知识点。</p><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记一次成绩</a></div>`; };
  // 得分率的变化：一条线，不同满分的考试也能放在一起看
  function curve(box, l) {
    const p = l.slice().reverse(), W = Math.max(300, box.clientWidth), H = W < 560 ? 200 : 240, L = 44, R = 46, T = 18, B = 34, v = p.map((r) => M.rate(r) * 100), lo = Math.max(0, Math.floor((Math.min(...v) - 6) / 10) * 10), t0 = M.toD(p[0].date), span = M.gap(p[0].date, p[p.length - 1].date) || 1, same = new Set(p.map((r) => r.date)).size < p.length;
    const X = p.map((r, i) => L + 6 + ((W - L - R - 12) * (same ? i / (p.length - 1) : M.gap(p[0].date, r.date) / span))), Y = (n) => T + ((100 - n) / (100 - lo)) * (H - T - B), step = 100 - lo > 50 ? 20 : 10, g = []; for (let n = 100; n >= lo; n -= step) g.push(n);
    const lab = (i) => { const [, m, d] = p[i].date.split("-"); return `${+m}月${+d}日`; }, show = []; X.forEach((x, i) => { if (i === p.length - 1 || ((!show.length || x - X[show[show.length - 1]] > 74) && X[p.length - 1] - x > 74)) show.push(i); });
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="得分率变化，从 ${Math.round(v[0])}% 到 ${Math.round(v[v.length - 1])}%">${g.map((n) => `<line class="g" x1="${L}" x2="${W - R}" y1="${Y(n)}" y2="${Y(n)}"/><text x="${L - 10}" y="${Y(n) + 4}" text-anchor="end">${n}%</text>`).join("")}${show.map((i) => `<text x="${X[i]}" y="${H - 8}" text-anchor="middle">${lab(i)}</text>`).join("")}<line class="c" x1="0" x2="0" y1="${T}" y2="${H - B}"/><polyline points="${X.map((x, i) => `${x},${Y(v[i])}`).join(" ")}"/>${X.map((x, i) => `<circle cx="${x}" cy="${Y(v[i])}" r="4.5"/>`).join("")}<text class="e" x="${X[X.length - 1] + 11}" y="${Y(v[v.length - 1]) + 5}">${Math.round(v[v.length - 1])}%</text></svg><div class="me-cv-t" hidden></div>`;
    const tip = box.querySelector(".me-cv-t"), c = box.querySelector(".c"), svg = box.firstChild;
    const move = (e) => { const b = svg.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * W; let k = 0; X.forEach((a, i) => { if (Math.abs(a - x) < Math.abs(X[k] - x)) k = i; }); c.setAttribute("x1", X[k]); c.setAttribute("x2", X[k]); c.classList.add("on"); tip.hidden = false; tip.innerHTML = `<b>${n1(p[k].got)} / ${n1(p[k].full)}，${Math.round(v[k])}%</b>${esc(recName(p[k]))}，${day(p[k].date)}`; const w = tip.offsetWidth; tip.style.left = `${Math.min(W - w, Math.max(0, X[k] - w / 2))}px`; tip.style.top = `${Math.max(0, Y(v[k]) - tip.offsetHeight - 14)}px`; };
    svg.addEventListener("pointermove", move); svg.addEventListener("pointerdown", move); svg.addEventListener("pointerleave", () => { tip.hidden = true; c.classList.remove("on"); });
  }
  const recLine = (r, withSub) => `<li><a href="#/me/score/${r.id}"><b>${withSub ? r.sub : esc(recName(r))}</b><span>${withSub ? "" : day(r.date)}</span><strong>${n1(r.got)}<small> / ${n1(r.full)}</small></strong><em>${r.q || (r.t || []).length ? "看丢分的地方" : r.src === "site" ? "站内做的" : "填每题得分"}</em></a></li>`;
  function drawScores(qs) {
    const all = M.scores(), s = new URLSearchParams(qs || "").get("s") || "", l = s ? all.filter((r) => r.sub === s) : all, subs = M.SUBJECTS.filter((x) => all.some((r) => r.sub === x));
    const head = `${meNav("#/me/scores")}<div class="xf-h wd-h"><div><h1>成绩档案</h1><p>每次考试、每次自己测验都记在这里。</p></div>${M.scores().length ? `<div class="wd-act"><a class="btn btn-primary" href="#/me/add${s ? `?s=${encodeURIComponent(s)}` : ""}">记一次成绩</a></div>` : ""}</div>`;
    title("成绩档案");
    if (!all.length) { root.innerHTML = `${head}<div class="panel xf-sheet">${sec("怎么记", `<ol class="me-how"><li><b>填分数</b><span>选什么考试、哪一天，各科得了多少分。只填总分也行。</span></li><li><b>找卷子</b><span>网站按你的年级、地区和日期找出那套卷子。题库里没有的，可以拍照存下来。</span></li><li><b>填每题得分</b><span>点一下丢分的题就行。填完就能看到分丢在哪几个知识点，学习安排也跟着变。</span></li></ol><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记第一次成绩</a></div>`)}</div>`; return; }
    const g = []; l.forEach((r) => { const k = `${r.date}|${recName(r)}`; let x = g.find((y) => y.k === k); if (!x) g.push((x = { k, r, l: [] })); x.l.push(r); });
    const t = s ? stat(l) : null;
    root.innerHTML = `${head}<div class="xf-ds me-sub" role="group" aria-label="学科">${["", ...subs].map((x) => `<a class="${x === s ? "on" : ""}" href="#/me/scores${x ? `?s=${encodeURIComponent(x)}` : ""}">${x || "全部"}</a>`).join("")}</div><div class="panel xf-sheet">
      ${s ? sec("变化", `<dl class="me-st"><div><dt>平均得分率</dt><dd>${pc(t.avg)}</dd></div><div><dt>最高的一次</dt><dd>${pc(t.max)}</dd></div><div><dt>最近一次</dt><dd>${pc(t.last)}</dd></div><div><dt>和上一次比</dt><dd class="is-t">${diffT(t.diff) || "只记过一次"}</dd></div></dl>${l.length > 1 ? '<div class="me-cv" id="meCv"></div>' : '<p class="xf-note">再记一次，这里就能看到变化的曲线。</p>'}`) + sec("每一次", `<ul class="me-rl">${l.map((r) => recLine(r)).join("")}</ul><div class="wd-act is-s"><a class="btn" href="#/study/weak?s=${encodeURIComponent(s)}">${s}的薄弱点</a></div>`)
        : sec("各科现在怎样", subTable(l)) + sec("每次考试", g.map((x) => `<div class="me-ex"><h3>${esc(recName(x.r))}<small>${day(x.r.date)}${x.l.length > 1 ? `，${x.l.length} 科一共 ${n1(x.l.reduce((a, r) => a + r.got, 0))} 分` : ""}</small></h3><ul class="me-rl is-s">${x.l.sort((a, b) => M.SUBJECTS.indexOf(a.sub) - M.SUBJECTS.indexOf(b.sub)).map((r) => recLine(r, 1)).join("")}</ul></div>`).join(""))}</div>`;
    const c = $("#meCv"); if (c) curve(c, l);
  }

  // ==================== 记一次成绩 ====================
  let A = null;
  function drawAdd(qs) {
    const p = new URLSearchParams(qs || ""), id = p.get("id"), r = id && M.scores().find((x) => x.id === id), u = M.profile();
    A = { id: r ? r.id : "", type: r ? r.type : "", date: r ? r.date : M.today(), name: r ? r.name || "" : "", only: r ? r.sub : p.get("s") || "" };
    const subs = r ? [r.sub] : M.subjects(u.grade || "九年级"), site = r ? [] : siteDone().slice(0, 4);
    root.innerHTML = `${meNav("#/me/scores")}<p class="xf-crumb"><a href="#/me/scores">成绩档案</a><span>${r ? "改这次成绩" : "记一次成绩"}</span></p><div class="xf-h wd-h"><div><h1>${r ? `改${r.sub}成绩` : "记一次成绩"}</h1>${r ? "" : "<p>考了哪几科就填哪几科，没考的空着。</p>"}</div></div>
      <form class="panel xf-sheet" id="meAdd">
      ${sec("什么考试", `${chips("type", KINDS, A.type)}<div class="me-form is-2"><label><span>哪一天</span><input type="date" name="date" value="${A.date}" max="${M.today()}" required /></label><label><span>名字（可以不填）</span><input type="text" name="name" maxlength="20" value="${esc(A.name)}" placeholder="比如 第二次月考" autocomplete="off" /></label></div>`)}
      ${sec("得了多少分", `<div class="me-in">${subs.map((s) => `<div${A.only === s ? ' class="on"' : ""}><b>${s}</b><input type="number" inputmode="decimal" step="0.5" min="0" max="200" name="g_${s}" value="${r ? n1(r.got) : ""}" aria-label="${s}得分" placeholder="得分" /><i>满分</i><input type="number" inputmode="numeric" step="1" min="1" max="200" name="f_${s}" value="${r ? n1(r.full) : M.FULL[s]}" aria-label="${s}满分" /></div>`).join("")}</div>`)}
      <div class="wd-act"><button type="submit" class="btn btn-primary btn-lg">存好</button><a class="btn btn-lg" href="#/me/scores">不记了</a></div></form>
      ${site.length ? `<div class="panel xf-sheet me-site">${sec("站内做完的", `<p class="kp-p">这几套在网站上做完了，还没记进成绩档案。</p><ul class="me-rl is-b">${site.map((x) => `<li><div><b>${esc(window.QCFind.label(x.p))}</b><span>${day(x.date)}</span><strong>${n1(x.got)}<small> / ${n1(x.full)}</small></strong><button type="button" class="btn btn-sm" data-m="site" data-v="${esc(x.p.id)}">记进档案</button></div></li>`).join("")}</ul>`)}</div>` : ""}`;
    title(r ? "改成绩" : "记一次成绩");
    const f = A.only && !r && root.querySelector(`[name="g_${A.only}"]`); if (f) f.focus();
  }
  // 站内交过的整套卷子，客观题和自己判的题都有结果的，能算出总分
  function siteDone() {
    const had = new Set(M.scores().map((r) => r.pid)), l = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith("quancheng_paper_prog_v1_")) continue; const id = k.slice(24), p = D.get(id); if (!p || had.has(id)) continue; try { const g = JSON.parse(localStorage.getItem(k)); if (g.submitted && g.gradableCount && g.answeredCount >= (g.totalCount || 1) * 0.6) { const full = +p.totalScore || M.FULL[p.subject] || 100; l.push({ p, g, full, got: Math.round((full * g.correctCount) / g.gradableCount), date: M.iso(new Date(g.updatedAt || Date.now())), at: g.updatedAt || 0 }); } } catch { /* 坏的跳过 */ } }
    return l.sort((a, b) => b.at - a.at);
  }
  function saveAdd(f) {
    const v = new FormData(f), date = String(v.get("date")), name = String(v.get("name") || "").trim(), subs = M.SUBJECTS.filter((s) => String(v.get("g_" + s) || "").trim() !== "");
    if (!A.type) { UI.toast("先选是什么考试"); $("#meAdd").scrollIntoView({ block: "start" }); return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > M.today()) { UI.toast("日期不对，看一下"); return; }
    if (!subs.length) { UI.toast("至少填一科的得分"); return; }
    for (const s of subs) { const g = +v.get("g_" + s), F = +v.get("f_" + s); if (!(F > 0) || g < 0 || g > F) { UI.toast(`${s}的得分比满分还高，看一下`); return; } }
    const old = A.id && M.scores().find((x) => x.id === A.id);
    const out = subs.map((s, i) => M.putScore(Object.assign({}, old || {}, { id: old ? old.id : `s${Date.now().toString(36)}${i}`, sub: s, type: A.type, date, name, got: +v.get("g_" + s), full: +v.get("f_" + s), g: old ? old.g : M.gradeAt(date) })));
    M.clear();
    if (old || out.length === 1) location.hash = `#/me/score/${out[0].id}`; else { UI.toast(`记好了 ${out.length} 科。点一科，接着填每题得分`); location.hash = "#/me/scores"; }
  }

  // ==================== 一科成绩 ====================
  let P = null;
  // 按学科、年级、考试、日期、地区找最像的卷子
  function guess(r, kw) {
    const F = window.QCFind, g = r.g || M.gradeAt(r.date), d = M.profile().district || "", y = +r.date.slice(0, 4), m = +r.date.slice(5, 7), down = m >= 2 && m <= 7;
    const k = { 期中: "mid", 期末: "final", 月考: "mon", 单元测验: "unit", 一模: "ym1", 二模: "ym2", 三模: "ym3", 中考: "zk" }[r.type];
    return window.QC_INDEX.papers.filter((p) => p.subject === r.sub && !p.same && (kw ? F.test(p, kw) : p.grade === g && F.kind(p) === k && F.info(p).down === down)).map((p) => {
      const t = F.info(p); return [p, (p.grade === g ? 20 : 0) + (t.kind === k ? 40 : 0) + (d && t.ds.includes(d) ? 18 : 0) + Math.max(0, 16 - Math.abs(t.y * 12 + t.mo - y * 12 - m)) + (t.down === down ? 8 : 0)];
    }).sort((a, b) => b[1] - a[1]).slice(0, kw ? 12 : 4).map((x) => x[0]);
  }
  async function drawScore(id) {
    const r = M.scores().find((x) => x.id === id); if (!r) { location.replace("#/me/scores"); return; }
    const p = r.pid && D.get(r.pid); P = { r, q: Object.fromEntries(Object.entries(r.q || {}).filter(([, v]) => v[0] < v[1])), on: "", kw: "", find: !r.pid && !(r.t || []).length };
    title(`${r.sub} ${n1(r.got)} 分`);
    root.innerHTML = `${meNav("#/me/scores")}<p class="xf-crumb"><a href="#/me/scores">成绩档案</a><span>${esc(recName(r))}，${day(r.date)}</span></p>
      <div class="xf-h wd-h"><div><h1>${r.sub} ${n1(r.got)} 分<small>满分 ${n1(r.full)}，得分率 ${pc(M.rate(r))}</small></h1></div><div class="wd-act"><a class="btn" href="#/me/add?id=${r.id}">改分数</a><button type="button" class="btn" data-m="del" data-v="${r.id}">删掉</button></div></div>
      <div class="panel xf-sheet">
      ${sec("是哪套卷子", `<div id="mePick">${pickHTML()}</div>`)}
      <div id="meQ">${p ? sec("每题得了几分", wait) : manualHTML()}</div>
      <div id="meLost"></div>
      ${sec("卷子照片", `<p class="kp-p">把自己的卷子拍下来，以后好对照。一次拍一页，放平、光线亮，字要能看清。</p><div class="me-ph" id="mePh"></div><label class="btn me-up"><input type="file" accept="image/*" multiple data-ph />拍照或者选照片</label><p class="xf-note">照片只存在这台设备的浏览器里，不会传到网上。</p>`)}</div>`;
    photosHTML(); if (p) await loadQ(); lostHTML();
  }
  function pickHTML() {
    const r = P.r, p = r.pid && D.get(r.pid);
    if (p && !P.find) return `<p class="xf-big"><a href="#/p/${encodeURIComponent(p.id)}">${esc(p.title)}</a></p><p class="xf-links"><button type="button" class="btn-link" data-m="find">不是这套，换一套</button></p>`;
    const l = guess(r, P.kw);
    return `<p class="kp-p">${P.kw ? `搜到 ${l.length} 套。` : l.length ? "看看是不是下面这几套。都不是，就搜一下地区、年份。" : "题库里暂时没有很像的，搜一下试试。"}</p><ul class="me-find">${l.map((x) => `<li><a href="#/p/${encodeURIComponent(x.id)}" target="_blank" rel="noopener">${esc(window.QCFind.label(x))}</a><button type="button" class="btn btn-sm" data-m="pick" data-v="${esc(x.id)}">就是这套</button></li>`).join("")}</ul>
      <form class="me-s" data-find><input type="search" name="kw" value="${esc(P.kw)}" placeholder="比如 历下 2026 期末" aria-label="搜试卷" /><button type="submit" class="btn">搜试卷</button></form><p class="xf-note">都没有也没关系：在下面写上丢分的题，再把卷子拍下来。</p>`;
  }
  const fullOf = (s, q) => window.QCTopics.ptsOf(s, q);
  async function loadQ() {
    const r = P.r; try { await D.load(r.pid); } catch { $("#meQ").innerHTML = sec("每题得了几分", '<p class="kp-p">卷子没有加载出来，看看网络，再打开一次。</p>'); return; }
    const p = D.get(r.pid); if (!P || P.r !== r || !$("#meQ")) return; P.p = p;
    P.secs = (p.sections || []).map((s) => { const qs = s.questions || []; if (s.type === "writing" || !qs.length) { const f = parseFloat(s.score || s.points || (String(s.title).match(/(\d+)\s*分/) || [])[1]) || qs.reduce((a, q) => a + fullOf(s, q), 0); return f ? { s, l: [[`${s.id}|`, "作文", f, 0]] } : null; } return { s, l: qs.map((q) => [`${s.id}|${q.num}`, String(q.num), fullOf(s, q), s.type === "multi_mcq" ? 1 : 0]).filter((x) => x[2] > 0) }; }).filter((x) => x && x.l.length);
    if (!r.q) { const g = E.loadPaperProgress ? E.loadPaperProgress(p.id) : null; if (g && g.submitted) E.gradeSaved(p, g).forEach(([s, n, v]) => { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === `${s}|${n}`); if (x && v < 100) P.q[x[0]] = [Math.round((x[2] * v) / 100), x[2]]; }); }
    gridHTML();
  }
  const sumQ = () => P.secs.flatMap((x) => x.l).reduce((a, x) => a + (P.q[x[0]] ? P.q[x[0]][0] : x[2]), 0);
  function gridHTML() {
    const all = P.secs.flatMap((x) => x.l), full = all.reduce((a, x) => a + x[2], 0), sum = sumQ(), d = Math.round((P.r.got - sum) * 10) / 10, near = Math.abs(full - P.r.full) <= 1;
    $("#meQ").innerHTML = sec("每题得了几分", `<p class="kp-p">点一下丢分的题，没点的都算全对。分多的题点开以后选得了几分。</p>${P.secs.map(({ s, l }) => { const on = l.find((x) => x[0] === P.on); return `<div class="me-g"><h3>${esc(window.QCCore && window.QCCore.getShortSectionTitle ? window.QCCore.getShortSectionTitle(s.title) : s.title)}</h3><div>${l.map(([k, n, f]) => { const v = P.q[k]; return `<button type="button" class="${v ? "is-lost" : ""}${k === P.on ? " on" : ""}" data-m="q" data-v="${esc(k)}"><b>${esc(n)}</b><i>${v ? `${n1(v[0])}/${n1(f)}` : n1(f)}</i></button>`; }).join("")}</div>${on ? `<div class="me-pt"><span>${/^\d/.test(on[1]) ? `第 ${esc(on[1])} 题` : esc(on[1])}得了几分</span>${on[2] <= 20 ? `<div>${Array.from({ length: Math.floor(on[2]) + 1 }, (_, i) => `<button type="button" class="${(P.q[on[0]] ? P.q[on[0]][0] : on[2]) === i ? "on" : ""}" data-m="pt" data-v="${i}">${i}</button>`).join("")}</div>` : `<input type="number" inputmode="decimal" min="0" max="${on[2]}" step="0.5" value="${P.q[on[0]] ? P.q[on[0]][0] : ""}" placeholder="满分 ${on[2]}" data-pt aria-label="得分" />`}</div>` : ""}</div>`; }).join("")}
      <div class="me-sum"><p>每题加起来 <b>${n1(sum)}</b> 分，你填的总分是 <b>${n1(P.r.got)}</b> 分。${!near ? `<span>这套卷子在题库里能记的题一共 ${n1(full)} 分，对不齐没关系，丢分的题点对就行。</span>` : Math.abs(d) < 0.3 ? "<span>对上了。</span>" : `<span>${d > 0 ? `多点了 ${n1(d)} 分` : `还差 ${n1(-d)} 分没点出来`}，再看一眼。</span>`}</p><button type="button" class="btn btn-primary" data-m="saveq">存好，看分丢在哪</button></div>`);
  }
  // 题库里没有的卷子：自己写丢分的题
  function manualHTML() {
    const l = P.r.t || [], tp = P.topics;
    if (!tp) M.ready(P.r.sub).then((d) => { const g = new Map(); d.list.filter((o) => !String(o.key).startsWith("__")).forEach((o) => { if (!g.has(o.kind)) g.set(o.kind, []); g.get(o.kind).push(o.key); }); if (["语文", "英语"].includes(P.r.sub)) g.set("其他", P.r.sub === "英语" ? ["听力", "作文"] : ["作文"]); P.topics = g; if ($("#meQ") && !P.r.pid) $("#meQ").innerHTML = manualHTML(); });
    return sec("丢分的题", `<p class="kp-p">把丢分的题一道一道写上，选它考的是什么。</p>${l.length ? `<ul class="me-tl">${l.map(([t, g, f, n], i) => `<li><b>${n ? `第 ${esc(n)} 题` : ""}</b><span>${esc(t)}</span><strong>${n1(g)}<small> / ${n1(f)}</small></strong><button type="button" class="btn-link" data-m="tdel" data-v="${i}">去掉</button></li>`).join("")}</ul>` : ""}
      <form class="me-tf" data-tadd><label><span>题号</span><input type="text" name="n" maxlength="6" autocomplete="off" /></label><label><span>满分</span><input type="number" name="f" min="1" max="60" step="0.5" inputmode="decimal" required /></label><label><span>得了</span><input type="number" name="g" min="0" max="60" step="0.5" inputmode="decimal" required /></label><label class="is-w"><span>考的是什么</span><select name="t" required><option value="">${tp ? "选一个知识点" : "正在准备"}</option>${tp ? [...tp].map(([k, v]) => `<optgroup label="${esc(k)}">${v.map((x) => `<option>${esc(x)}</option>`).join("")}</optgroup>`).join("") : ""}</select></label><button type="submit" class="btn btn-primary">加上</button></form>`);
  }
  async function lostHTML() {
    const r = P.r, box = $("#meLost"); if (!box) return; if (!r.q && !(r.t || []).length) { box.innerHTML = ""; return; }
    const l = await M.lostOf(r), pk = M.plan().pick; if (!$("#meLost") || P.r !== r) return; const sum = l.reduce((a, x) => a + x.lost, 0);
    $("#meLost").innerHTML = sec("分丢在哪里", l.length ? `<p class="xf-big">${l.length > 1 ? `丢的 ${n1(sum)} 分在 ${l.length} 个地方，${esc(l[0].t)}丢得最多。` : `丢的 ${n1(sum)} 分都在${esc(l[0].t)}。`}</p><ul class="me-ll">${l.map((x) => `<li><div>${x.id ? `<a href="${know(r.sub, x.id)}">${esc(x.t)}</a>` : `<b>${esc(x.t)}</b>`}<span>${x.nums.length ? `${x.nums.slice(0, 6).map((n) => (r.pid ? `<a href="#/p/${encodeURIComponent(r.pid)}/${encodeURIComponent(n[0])}/${encodeURIComponent(n[1])}">第 ${esc(n[1])} 题</a>` : `第 ${esc(n[1])} 题`)).join("")}` : ""}</span></div><strong>丢 ${n1(x.lost)} 分</strong>${x.id ? `<button type="button" class="btn btn-sm${pk.includes(`${r.sub}|${x.id}`) ? " on" : ""}" data-m="want" data-v="${esc(`${r.sub}|${x.id}`)}">${pk.includes(`${r.sub}|${x.id}`) ? "已排进计划" : "排进计划"}</button>` : "<span></span>"}</li>`).join("")}</ul><div class="wd-act is-s"><a class="btn btn-primary" href="#/study">看今天要做的</a><a class="btn" href="#/study/weak?s=${encodeURIComponent(r.sub)}">${r.sub}的薄弱点</a></div>` : '<p class="xf-big">这次没有丢分。</p>', "meLostS");
  }
  // 照片：缩小到一边 1700 像素以内，太糊、太暗、太小的提醒重拍
  function shrink(file) {
    return new Promise((ok, no) => {
      const u = URL.createObjectURL(file), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); no(); };
      im.onload = () => {
        const k = Math.min(1, 1700 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        const s = Math.min(1, 900 / c.width), t = document.createElement("canvas"); t.width = Math.round(c.width * s); t.height = Math.round(c.height * s); const x = t.getContext("2d", { willReadFrequently: true }); x.drawImage(c, 0, 0, t.width, t.height);
        const d = x.getImageData(0, 0, t.width, t.height).data, W = t.width, n = W * t.height, g = new Float32Array(n); let sum = 0; for (let i = 0; i < n; i++) { g[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11; sum += g[i]; }
        let a = 0, b = 0, m = 0; for (let y = 1; y < t.height - 1; y += 2) for (let q = 1; q < W - 1; q += 2) { const i = y * W + q, v = g[i - 1] + g[i + 1] + g[i - W] + g[i + W] - 4 * g[i]; a += v; b += v * v; m++; }
        const sharp = b / m - (a / m) ** 2, light = sum / n, bad = Math.max(im.naturalWidth, im.naturalHeight) < 1000 ? "太小了，字可能看不清" : light < 75 ? "太暗了" : sharp < 45 ? "有点糊，字可能看不清" : "";
        URL.revokeObjectURL(u); c.toBlob((z) => (z ? ok({ z, bad }) : no()), "image/jpeg", 0.82);
      }; im.src = u;
    });
  }
  async function addPhotos(fs) {
    const id = P.r.id, l = await M.photos.get(id); let bad = "", n = 0;
    for (const f of fs.slice(0, 12)) { try { const r = await shrink(f); if (r.bad && !(await UI.confirm({ title: `这张照片${r.bad}`, body: "建议放平、靠近一点、开亮灯，重新拍一张。", ok: "还是用这张", cancel: "重新拍" }))) continue; l.push(r.z); n++; } catch { bad = "1"; } }
    if (bad) UI.toast("有一张打不开，换成 JPG 或者 PNG 的照片试试");
    if (n) try { await M.photos.put(id, l); } catch { UI.toast("浏览器的存储空间不够，照片没有存上"); }
    photosHTML();
  }
  const urls = [];
  async function photosHTML() {
    const id = P.r.id, l = await M.photos.get(id), b = $("#mePh"); if (!b || P.r.id !== id) return; urls.splice(0).forEach((u) => URL.revokeObjectURL(u));
    b.innerHTML = l.map((z, i) => { const u = URL.createObjectURL(z); urls.push(u); return `<figure><a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="卷子第 ${i + 1} 张照片" /></a><button type="button" class="btn-link" data-m="phdel" data-v="${i}">删掉</button></figure>`; }).join("");
  }

  // ==================== 薄弱点 ====================
  const where = (x) => (x.o ? know(x.sub, x.id) : "");
  const evid = (x) => (x.n ? `做过 ${x.n} 题，得了 ${n1(x.got)}/${n1(x.full)} 分` : x.self ? "你自己选的" : "还没做过");
  const lostT = (x) => (x.per < 0.5 ? "" : x.st === "few" ? `一套卷子大约考 ${n1(x.per)} 分` : x.lost >= 0.5 ? `每套卷子大约丢 ${n1(x.lost)} 分` : `一套卷子大约考 ${n1(x.per)} 分`);
  const weakLine = (x) => `<li>${where(x) ? `<a href="${where(x)}">${esc(x.nm)}</a>` : `<b>${esc(x.nm)}</b>`}<span>${x.sub}，${evid(x)}</span><em>${x.self ? "你自己排的" : lostT(x)}</em></li>`;
  const best = (ov, n) => ov.subs.filter((a) => !a.off).flatMap((a) => a.pts.filter((x) => x.o && (x.st === "weak" || x.st === "mid")).map((x) => [x, x.gph * a.f])).sort((a, b) => (b[0].self ? 1 : 0) - (a[0].self ? 1 : 0) || b[1] - a[1]).slice(0, n).map((x) => x[0]);
  const W = { sub: "", all: false };
  async function drawWeak(qs) {
    const p = new URLSearchParams(qs || "").get("s"), u = M.profile(), c = M.target(), subs = M.subjects(c.grade); if (p && subs.includes(p)) W.sub = p; if (!subs.includes(W.sub)) W.sub = (M.scores()[0] || {}).sub || "数学"; if (!subs.includes(W.sub)) W.sub = "数学";
    const head = `${studyNav("#/study/weak")}<div class="xf-h wd-h"><div><h1>薄弱点</h1><p>点名字，去看讲解、做这一类题。自己觉得哪个不会，也可以直接排进计划。</p></div></div><div class="xf-ds me-sub" role="group" aria-label="学科">${subs.map((s) => `<button type="button" class="${s === W.sub ? "on" : ""}" data-m="wsub" data-v="${s}">${s}</button>`).join("")}</div>`;
    if (!$("#meWeak")) root.innerHTML = `${head}<div id="meWeak">${wait}</div>`; else { const y = window.scrollY; root.querySelector(".me-sub").outerHTML = head.slice(head.indexOf('<div class="xf-ds me-sub"')); window.scrollTo({ top: y, behavior: "instant" }); }
    title("薄弱点"); const ov = { key: c.main.key === "my" ? "zk" : c.main.key }, s = W.sub; let a;
    try { a = await M.analyse(s, c.grade, ov.key); } catch { if ($("#meWeak")) $("#meWeak").innerHTML = '<div class="empty"><h3>没有加载出来</h3><p>看看网络，再试一次。</p></div>'; return; }
    if (!$("#meWeak") || W.sub !== s) return; const pk = M.plan().pick, st = M.plan().st;
    const row = (x) => { const k = `${x.sub}|${x.id}`, on = pk.includes(k), lg = st[k]; return `<li><div>${where(x) ? `<a href="${where(x)}">${esc(x.t)}</a>` : `<b>${esc(x.t)}</b>`}<span>${evid(x)}${lg && lg.k ? `，${lg.k >= 3 ? "已经学会" : `学到第 ${lg.k} 步`}` : ""}</span></div><em>${lostT(x)}</em>${x.o ? `<button type="button" class="btn btn-sm${on ? " on" : ""}" data-m="want" data-v="${esc(k)}">${on ? "已排进计划" : "排进计划"}</button>` : "<span></span>"}</li>`; };
    const G = (k) => a.pts.filter((x) => x.st === k && (x.per >= 0.3 || x.n || x.self)), few = G("few").sort((x, y) => y.per - x.per), ul = (l) => `<ul class="me-wk">${l.map(row).join("")}</ul>`, weak = G("weak"), mid = G("mid"), ok = G("ok");
    $("#meWeak").innerHTML = `<div class="panel xf-sheet">${weak.length ? sec("没学会", ul(weak)) : ""}${mid.length ? sec("不太稳", ul(mid)) : ""}${!weak.length && !mid.length ? sec("现在的情况", `<p class="xf-big">${a.n ? "做过的题里，还没有看出明显的薄弱点。" : a.exams ? `${s}只记过总分，看不出分丢在哪里。把每题得分填上，或者做 10 道摸底题。` : `${s}还没有成绩和做题记录，看不出哪里弱。`}</p><div class="wd-act is-s"><button type="button" class="btn btn-primary" data-m="probe">做 10 道摸底题</button><a class="btn" href="#/me/${a.exams ? "scores" : "add"}?s=${encodeURIComponent(s)}">${a.exams ? "填每题得分" : "记一次成绩"}</a></div>`) : ""}
      ${few.length ? sec("还看不准", `<p class="kp-p">这些做的题太少，先不下结论。按考得多少分排的。</p>${ul(few.slice(0, W.all ? 99 : 8))}<div class="wd-act is-s">${weak.length || mid.length ? '<button type="button" class="btn btn-primary" data-m="probe">做 10 道摸底题</button>' : ""}${few.length > 8 && !W.all ? `<button type="button" class="btn" data-m="wall">看全部 ${few.length} 个</button>` : ""}</div>`) : ""}
      ${ok.length ? sec("会了的", `<details class="xf-fold"><summary>${ok.length} 个，做的题得分都在八成以上</summary>${ul(ok)}</details>`) : ""}
      ${sec("怎么判断的", `<p class="kp-p">看两样：你填的考试每题得分，还有在网站上做过的题。</p><ul class="me-why"><li>分值大的题、最近做的题、学校考试的题，算得重一些。</li><li>得分不到六成算没学会，六成到八成算不太稳，八成以上算会了。</li><li>一个知识点做过不到 3 道题，就写“还看不准”，不会因为错一道题就说你不会。</li><li>“一套卷子大约考几分”，是把${a.papers} 套济南的卷子一题一题加起来算的。</li></ul>`)}</div>`;
  }

  // ==================== 今天要做的 ====================
  async function drawToday() {
    if (!$("#meDay")) root.innerHTML = `${studyNav("#/study")}<div id="meDay">${wait}</div>`; title("今天要做的");
    const { ov, p, list } = await M.todayTasks(); if (!$("#meDay")) return;
    const blank = !ov.subs.some((s) => s.n || s.exams), left = list.filter((x) => !x.ok), min = left.reduce((a, x) => a + x.min, 0), pt = (x) => { const a = ov.subs.find((s) => s.sub === x.sub); return a && a.pts.find((y) => y.id === x.id); };
    const go = (x, i) => (x.ok ? `<span class="me-ok">做完了${x.r && x.r[1] ? `，对 ${x.r[0]}/${x.r[1]}` : ""}</span>` : `<button type="button" class="btn btn-primary" data-m="go" data-v="${i}">开始</button>`);
    const doing = Object.entries(p.st).filter(([, s]) => s.k > 0 && s.k < 3).sort((a, b) => (a[1].due < b[1].due ? -1 : 1)), ok = Object.values(p.st).filter((s) => s.k >= 3).length;
    $("#meDay").innerHTML = `<div class="xf-h wd-h"><div><h1>${list.length && !left.length ? "今天的做完了" : "今天要做的"}</h1><p>离${esc(ov.exam.name)}还有 ${ov.days} 天。${esc(ov.phase.say)}<a href="#/countdown">看到考试为止的安排</a></p></div></div>
      ${blank ? `<div class="panel xf-sheet me-b">${sec("先做这个", noData())}</div>` : ""}
      <div class="panel xf-sheet">
      ${sec("今天", list.length ? `<ol class="me-day">${list.map((x, i) => { const y = pt(x); return `<li class="${x.ok ? "ok" : ""}"><div><b>${esc(x.name)}</b><span>${x.sub}，${M.STEP[x.step].t}，${x.min} 分钟</span>${y && !x.ok ? `<em>${y.self ? "你自己排的" : lostT(y)}</em>` : ""}</div>${go(x, i)}</li>`; }).join("")}</ol><p class="xf-note">${left.length ? `还剩 ${left.length} 件，大约 ${min} 分钟。做完会自己记上。` : "明天再来，会有新的。"}${left.length ? '<button type="button" class="btn-link" data-m="swap">换一批</button>' : ""}</p>` : `<p class="xf-big">${ov.days === 0 ? "今天考试，不安排了。" : "今天没有要做的。"}</p>`)}
      ${sec("每天多长时间", `${chips("min", [[20, "20 分钟"], [30, "30 分钟"], [45, "45 分钟"], [60, "1 小时"], [90, "1 个半小时"], [120, "2 小时"]], p.min)}<h3>排哪几科</h3><div class="xf-ds is-pick">${ov.subs.map((a) => `<button type="button" class="${a.off ? "" : "on"}" data-m="off" data-v="${a.sub}" aria-pressed="${!a.off}">${a.sub}</button>`).join("")}</div>`)}
      ${doing.length || ok ? sec("正在学的", `${doing.length ? `<ul class="me-wk is-3">${doing.map(([k, s]) => { const [sub, id] = k.split("|"); return `<li><div>${sub === "英语" && !/^e\d/.test(id) ? `<b>${esc(s.name)}</b>` : `<a href="${know(sub, id)}">${esc(s.name)}</a>`}<span>${sub}，${s.k === 1 ? "讲解看过了" : "练过一次了"}</span></div><em>${s.due <= M.today() ? "今天" : day(s.due, false)}${s.k === 1 ? "再练 5 题" : "考自己 5 题"}</em></li>`; }).join("")}</ul>` : ""}${ok ? `<p class="xf-note">已经学会 ${ok} 个。</p>` : ""}`) : ""}
      ${sec("怎么排的", `<ul class="me-why"><li>先排每小时能多拿分最多的：考得多、又不太会的排在前面。</li><li>一个知识点分三次：先看讲解，过两三天再练 5 题，再过几天考自己 5 题。对了八成才往下走，没到八成第二天再练。</li><li>离考试越近，越只做快要会的，不碰完全不会的。</li></ul>`)}</div>`;
  }
  async function start(x) {
    if (x.step === 0 && (x.sub !== "英语" || /^e\d/.test(x.id))) { location.hash = know(x.sub, x.id, "/learn"); return; }
    if (x.step === 3) { M.stepSeen(x.sub, x.id); location.hash = know(x.sub, x.id, "/rem"); return; }
    const d = await M.ready(x.sub), o = d.list.find((y) => y.id === x.id); if (!o) return;
    if (o.gram) { window.QCGram.run(o, 5, x.step); return; }
    M.startDoing({ sub: x.sub, id: x.id, name: x.name, step: x.step });
    window.QCPractice.startCustom(x.name, M.rowsFor(o, x.step), x.sub === "英语" ? 1 : 5);
  }

  // ==================== 倒计时页面里的安排 ====================
  async function advice(box) {
    box.innerHTML = `<section class="xf-sec"><h2>这段时间怎么学</h2><div>${wait}</div></section>`;
    let ov; try { ov = await M.overview(); } catch { box.innerHTML = ""; return; } if (!box.isConnected) return;
    const ph = ov.phase, p = M.plan(), sh = M.share(ov), rd = M.roadmap(ov), blank = !ov.subs.some((s) => s.n || s.exams), b = best(ov, 6), top = b.length >= 3 ? b : ov.subs.filter((a) => !a.off).flatMap((a) => a.pts.filter((x) => x.o).slice(0, 2).map((x) => [x, x.gph * a.f])).sort((x, y) => y[1] - x[1]).slice(0, 6).map((x) => x[0]);
    const rows = ov.subs.map((a) => ({ a, lost: a.pts.reduce((n, x) => n + x.lost, 0), m: Math.round(((sh.find((x) => x.sub === a.sub) || { w: 0 }).w * p.min * 7) / 10) * 10 })).sort((x, y) => y.m - x.m || y.lost * y.a.f - x.lost * x.a.f);
    const list = (l) => `<ul class="me-do">${l.map((x) => `<li>${x}</li>`).join("")}</ul>`, when = (r) => (r.from === r.to ? day(r.from, false) : `${day(r.from, false)}到${day(r.to, false)}`);
    box.innerHTML = `${sec("这段时间怎么学", `<p class="xf-big">${esc(ph.t)}：${esc(ph.say)}</p>${list(ph.do)}<p class="xf-warn">${esc(ph.not)}</p>
      <details class="xf-fold"><summary>别的时候怎么学</summary><div class="me-ph2">${M.PHASE.slice().reverse().filter((x) => x !== ph).map((x) => `<div><h3>${esc(x.t)}</h3><p>${esc(x.say)}</p>${list(x.do)}<p class="is-n">${esc(x.not)}</p></div>`).join("")}</div></details>`)}
      ${sec("哪一科先花时间", `${blank ? '<p class="kp-p">还没有你的成绩，下面先按一般情况排。<a href="#/me/add">记一次成绩</a>，就会按你自己的情况重新排。</p>' : ""}<table class="xf-tb me-tb"><thead><tr><th>学科</th><th>现在大约</th><th>每套卷子丢</th><th>每周给它</th></tr></thead><tbody>${rows.map(({ a, lost, m }) => `<tr><td><a href="#/study/weak?s=${encodeURIComponent(a.sub)}">${a.sub}</a></td><td data-t="现在大约">${a.avg === null ? "还没有成绩" : `得 ${Math.round(a.avg * 100)}%`}</td><td data-t="每套卷子丢">${a.avg === null ? "看不出来" : `${Math.round(lost)} 分`}</td><td data-t="每周给它">${a.off ? "没排" : m ? `<b>${m} 分钟</b>` : ph.band ? "先不排" : "看一遍要记住的"}</td></tr>`).join("")}</tbody></table><p class="xf-note">按每天 ${p.min} 分钟算的，<a href="#/study">要改点这里</a>。排在前面的，是同样花一小时能多拿分最多的学科，不一定是分最低的学科。</p>`)}
      ${top.length ? sec("先补这几个", `<ol class="me-wl is-n">${top.map(weakLine).join("")}</ol><div class="wd-act is-s"><a class="btn btn-primary" href="#/study">开始今天的</a><a class="btn" href="#/study/weak">所有薄弱点</a></div>`) : ""}
      ${rd && rd.rows.length ? sec("到考试为止的安排", `<p class="kp-p">一共补 ${rd.n} 个知识点。${ov.days > 7 ? "每个周末留出时间做一套卷子，把成绩记下来，后面的安排会跟着变。" : ""}</p><ol class="me-rd">${rd.rows.map((r, i) => `<li${i > 3 ? " hidden" : ""}><b>${when(r)}</b><span>${r.l.map((x) => `<a href="${where(x) || "#/study"}">${x.sub}<i>${esc(x.nm)}</i></a>`).join("")}</span></li>`).join("")}<li><b>${rd.last[0] === rd.last[1] ? day(rd.last[0], false) : `${day(rd.last[0], false)}到${day(rd.last[1], false)}`}</b><span class="is-t">${rd.tail === 1 ? "只看要记住的和做错的题，不做新题，早点睡。" : "不学新的了。把要记住的过一遍，错题再看一遍，最后一天早点睡。"}</span></li></ol>${rd.rows.length > 4 ? `<button type="button" class="btn" data-more-rd>看后面 ${rd.rows.length - 4} 段</button>` : ""}`) : ""}`;
    const m = box.querySelector("[data-more-rd]"); if (m) m.onclick = () => { box.querySelectorAll(".me-rd li[hidden]").forEach((x) => { x.hidden = false; }); m.remove(); };
  }

  // ==================== 点击 ====================
  function bind() {
    if (bound) return; bound = true;
    root.addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-m]"); if (!b || !(here("#/me") || here("#/study"))) return; const k = b.dataset.m, v = b.dataset.v;
      if (k === "grade" || k === "district") { M.saveProfile({ [k]: v }); if (k === "grade") window.QCApp.setUserGrade(v); drawProfile(); return; }
      if (k === "type") { A.type = v; b.parentNode.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); return; }
      if (k === "site") { const x = siteDone().find((y) => y.p.id === v); if (!x) return; const r = M.putScore({ sub: x.p.subject, type: "自己测验", date: x.date, name: "", got: x.got, full: x.full, pid: x.p.id, src: "site", g: M.gradeAt(x.date) }); M.clear(); location.hash = `#/me/score/${r.id}`; return; }
      if (k === "del") { if (await UI.confirm({ title: "删掉这次成绩？", body: "分数、每题得分和卷子照片都会删掉，找不回来。", ok: "删掉", cancel: "不删", danger: true })) { M.delScore(v); M.clear(); location.hash = "#/me/scores"; } return; }
      if (k === "find") { P.find = true; $("#mePick").innerHTML = pickHTML(); return; }
      if (k === "pick") { const r = M.putScore(Object.assign({}, P.r, { pid: v, q: v === P.r.pid ? P.r.q : undefined, t: undefined })); M.clear(); await drawScore(r.id); const q = $("#meQ"); if (q) q.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
      if (k === "q") { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === v), y = window.scrollY; if (x[2] <= 5 && !x[3] && !(x[2] > 3 && !/mcq|cloze|gap/.test(P.secs.find((s) => s.l.includes(x)).s.type))) { if (P.q[v]) delete P.q[v]; else P.q[v] = [0, x[2]]; P.on = ""; } else P.on = P.on === v ? "" : v; gridHTML(); window.scrollTo({ top: y, behavior: "instant" }); return; }
      if (k === "pt") { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === P.on), y = window.scrollY; if (+v >= x[2]) delete P.q[P.on]; else P.q[P.on] = [+v, x[2]]; P.on = ""; gridHTML(); window.scrollTo({ top: y, behavior: "instant" }); return; }
      if (k === "saveq") { const q = {}; P.secs.flatMap((x) => x.l).forEach((x) => { q[x[0]] = P.q[x[0]] || [x[2], x[2]]; }); P.r = M.putScore(Object.assign({}, P.r, { q, src: undefined })); M.clear(); await lostHTML(); const t = $("#meLostS"); if (t) t.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
      if (k === "tdel") { P.r = M.putScore(Object.assign({}, P.r, { t: P.r.t.filter((_, i) => i !== +v) })); M.clear(); $("#meQ").innerHTML = manualHTML(); lostHTML(); return; }
      if (k === "phdel") { const l = await M.photos.get(P.r.id); l.splice(+v, 1); await M.photos.put(P.r.id, l); photosHTML(); return; }
      if (k === "want") { const [s, id] = v.split("|"), on = M.togglePick(s, id); b.classList.toggle("on", on); b.textContent = on ? "已排进计划" : "排进计划"; return; }
      if (k === "wsub") { W.sub = v; W.all = false; drawWeak(); return; }
      if (k === "wall") { W.all = true; drawWeak(); return; }
      if (k === "probe") { const c = M.target(), a = await M.analyse(W.sub, c.grade, c.main.key === "my" ? "zk" : c.main.key), l = M.probe(a, W.sub === "英语" ? 2 : 10); if (!l.length) { UI.toast("这一科都做过了，不用摸底"); return; } window.QCPractice.startCustom(`${W.sub}摸底`, l, l.length); return; }
      if (k === "min") { M.savePlan({ min: +v }); M.clear(); drawToday(); return; }
      if (k === "off") { const p = M.plan(), on = p.off.includes(v); if (!on && M.subjects(M.target().grade).filter((s) => !p.off.includes(s)).length < 2) { UI.toast("至少留一科"); return; } M.savePlan({ off: on ? p.off.filter((x) => x !== v) : [...p.off, v] }); M.clear(); drawToday(); return; }
      if (k === "swap") { await M.todayTasks(true, true); drawToday(); return; }
      if (k === "go") { const { list } = await M.todayTasks(); if (list[+v]) start(list[+v]); return; }
      if (k === "theme") { E.setPref("theme", v); drawSet(); }
    });
    root.addEventListener("change", (e) => {
      const t = e.target; if (t.matches("[data-ph]") && here("#/me")) { addPhotos([...t.files]); t.value = ""; return; } // 先抄一份：清空选择框的时候，原来那份也会变空
      if (t.matches("[data-pt]") && P) { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === P.on), v = parseFloat(t.value); if (x && v >= 0 && v <= x[2]) { if (v === x[2]) delete P.q[P.on]; else P.q[P.on] = [v, x[2]]; P.on = ""; gridHTML(); } return; }
      const k = t.dataset && t.dataset.pf; if (!k || !here("#/me")) return;
      if (k === "by" || k === "bm") { const y = $('[data-pf="by"]').value, m = $('[data-pf="bm"]').value; M.saveProfile({ birth: y && m ? `${y}-${m}` : "" }); if (y && m) drawProfile(); return; }
      const x = { [k]: t.value.trim() }; if (k === "school") { const s = ((window.QC_SCHOOLS || {}).schools || []).find((y) => y.name === x.school || y.shortName === x.school); if (s) { x.school = s.name; x.district = s.district; } }
      // 只改上面的名字和选中的区，不整页重画：填完名字直接去点年级，那一下不会落空
      const u = M.saveProfile(x); $(".xf-h h1").textContent = u.name || "我的档案"; $(".xf-h p").innerHTML = lineOf(u);
      if (k === "school") { t.value = u.school || ""; root.querySelectorAll('[data-m="district"]').forEach((b) => b.classList.toggle("on", b.dataset.v === u.district)); fillLists(); }
    });
    root.addEventListener("submit", (e) => {
      if (e.target.id === "meAdd") { e.preventDefault(); saveAdd(e.target); }
      else if (e.target.matches("[data-find]")) { e.preventDefault(); P.kw = new FormData(e.target).get("kw").trim(); $("#mePick").innerHTML = pickHTML(); }
      else if (e.target.matches("[data-tadd]")) { e.preventDefault(); const v = new FormData(e.target), f = +v.get("f"), g = +v.get("g"); if (g > f) { UI.toast("得分比满分还高，看一下"); return; } P.r = M.putScore(Object.assign({}, P.r, { t: [...(P.r.t || []), [String(v.get("t")), g, f, String(v.get("n")).trim()]] })); M.clear(); $("#meQ").innerHTML = manualHTML(); lostHTML(); const n = root.querySelector('[data-tadd] [name="n"]'); if (n) n.focus(); }
    });
  }
  function drawSet() {
    const pf = E.getPrefs(); title("设置和备份");
    root.innerHTML = `${meNav("#/me/set")}<div class="xf-h wd-h"><div><h1>设置和备份</h1></div></div><div class="panel xf-sheet">${sec("背景", chips("theme", [["light", "白色"], ["paper", "护眼"], ["dark", "夜间"]], pf.theme || "light"))}
      ${sec("备份", `<p class="kp-p">档案、成绩、作答、错题、单词和收藏都只存在这台设备的浏览器里，清理浏览器数据会丢掉。换手机、换电脑，或者清理以前，先存一份。</p><div class="wd-act is-s"><button type="button" class="btn btn-primary" data-backup>存一份备份</button><button type="button" class="btn" data-restore>用备份恢复</button></div><p class="xf-note">卷子照片不在备份里。</p>`)}</div>`;
  }
  async function render(el, path, qs) {
    root = el; bind(); const s = String(path || "").split("/"); at = s[0]; root.innerHTML = ""; M.profile();
    if (at === "scores") drawScores(qs); else if (at === "add") drawAdd(qs); else if (at === "score") await drawScore(s[1]); else if (at === "set") drawSet(); else await drawProfile();
  }
  async function study(el, path, qs) { root = el; bind(); root.innerHTML = ""; M.profile(); await (path === "weak" ? drawWeak(qs) : drawToday()); M.backfill().then((n) => { if (n && here("#/study")) (path === "weak" ? drawWeak() : 0); }); }
  window.QCMeView = { render, study, advice, studyNav };
})();
