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
    $("#meSc").innerHTML = brief(); fillWeak();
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
    return `<table class="xf-tb me-tb"><thead><tr><th>学科</th><th>最近一次</th><th>平均得分率</th><th>和上一次比</th><th>最弱的题型</th></tr></thead><tbody>${subs.map((s) => { const x = l.filter((r) => r.sub === s), t = stat(x); return `<tr><td><a href="#/me/scores?s=${encodeURIComponent(s)}">${s}</a></td><td data-t="最近一次"><b>${n1(x[0].got)}</b> / ${n1(x[0].full)}</td><td data-t="平均得分率">${pc(t.avg)}</td><td data-t="和上一次比">${diffT(t.diff) || "只记过一次"}</td><td data-t="最弱的题型" data-wk="${s}"></td></tr>`; }).join("")}</tbody></table>`;
  }
  const brief = () => { const l = M.scores(); return l.length ? `${subTable(l)}<div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记一次成绩</a><a class="btn" href="#/me/scores">所有成绩</a></div>` : `<p class="kp-p">每次考完，把各科分数填进来。按题型填最好，网站就知道你哪种题型弱，给你排哪种题型的练习。</p><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记一次成绩</a></div>`; };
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
  const recLine = (r, withSub) => `<li><a href="#/me/score/${r.id}"><b>${withSub ? r.sub : esc(recName(r))}</b><span>${withSub ? "" : day(r.date)}</span><strong>${n1(r.got)}<small> / ${n1(r.full)}</small></strong><em>${r.q || r.p || (r.t || []).length ? "看丢分的地方" : r.src === "site" ? "站内做的" : "按题型填分"}</em></a></li>`;
  // 一科历次考试每种题型的情况
  async function typeTable(s) {
    let t; try { t = await M.types(s, ...mine()); } catch { const b = $("#meTs"); if (b) b.innerHTML = '<p class="kp-p">没有加载出来，看看网络，再打开一次。</p>'; return; } const b = $("#meTs"), r = lastRec(s); if (!b || !r) return; const l = t.list.filter((x) => x.n || x.site);
    b.innerHTML = l.length ? `<p class="xf-big">${esc(sayAll(t) || "填的还少，再记一次就看得准了。")}</p>${typeList(l)}` : `<p class="kp-p">只记过总分，看不出哪种题型弱。把最近一次的按题型填上就能看出来。</p><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add?id=${r.id}&w=p">按题型填分</a></div>`;
  }
  const typeList = (l, want) => `<ul class="me-ty is-all${want ? " is-w" : ""}">${l.map((x) => `<li><b>${esc(x.nm)}</b><span>${[x.n ? `考过 ${x.n} 次` : "", x.last ? `最近 ${n1(x.last[0])}/${n1(x.last[1])}` : "", x.diff !== null && Math.abs(x.diff) >= 0.005 ? `比上次${x.diff > 0 ? "高" : "低"} ${Math.round(Math.abs(x.diff) * 100)} 个百分点` : "", x.site ? `站内做过 ${x.site} 题` : ""].filter(Boolean).join("，") || `一套卷子大约考 ${n1(x.per)} 分`}</span><div>${x.raw === null ? "" : bar(x.raw)}</div><em>${x.raw === null ? "还没做过" : x.st === "few" ? "还看不准" : x.drop >= 0.5 ? `一套大约丢 ${n1(x.drop)} 分` : "几乎不丢分"}</em><p>${doT(x.sub, x.k)}${want ? want(x) : ""}</p></li>`).join("")}</ul>`;
  function drawScores(qs) {
    const all = M.scores(), s = new URLSearchParams(qs || "").get("s") || "", l = s ? all.filter((r) => r.sub === s) : all, subs = M.SUBJECTS.filter((x) => all.some((r) => r.sub === x));
    const head = `${meNav("#/me/scores")}<div class="xf-h wd-h"><div><h1>成绩档案</h1><p>每次考试、每次自己测验都记在这里。</p></div>${M.scores().length ? `<div class="wd-act"><a class="btn btn-primary" href="#/me/add${s ? `?s=${encodeURIComponent(s)}` : ""}">记一次成绩</a></div>` : ""}</div>`;
    title("成绩档案");
    if (!all.length) { root.innerHTML = `${head}<div class="panel xf-sheet">${sec("怎么记", `<ol class="me-how"><li><b>按题型填分</b><span>选什么考试、哪一天，每种题型得了几分，总分自己加出来。只填总分也行。</span></li><li><b>看哪种题型弱</b><span>填完马上看到最弱的是完形还是阅读，是计算还是几何，点一下就去练这种题。</span></li><li><b>再细一点</b><span>找到那套卷子，点一下丢分的题，就能看到分丢在哪几个知识点。题库里没有的，可以拍照存下来。</span></li></ol><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add">记第一次成绩</a></div>`)}</div>`; return; }
    const g = []; l.forEach((r) => { const k = `${r.date}|${recName(r)}`; let x = g.find((y) => y.k === k); if (!x) g.push((x = { k, r, l: [] })); x.l.push(r); });
    const t = s ? stat(l) : null;
    root.innerHTML = `${head}<div class="xf-ds me-sub" role="group" aria-label="学科">${["", ...subs].map((x) => `<a class="${x === s ? "on" : ""}" href="#/me/scores${x ? `?s=${encodeURIComponent(x)}` : ""}">${x || "全部"}</a>`).join("")}</div><div class="panel xf-sheet">
      ${s ? sec("变化", `<dl class="me-st"><div><dt>平均得分率</dt><dd>${pc(t.avg)}</dd></div><div><dt>最高的一次</dt><dd>${pc(t.max)}</dd></div><div><dt>最近一次</dt><dd>${pc(t.last)}</dd></div><div><dt>和上一次比</dt><dd class="is-t">${diffT(t.diff) || "只记过一次"}</dd></div></dl>${l.length > 1 ? '<div class="me-cv" id="meCv"></div>' : '<p class="xf-note">再记一次，这里就能看到变化的曲线。</p>'}`) + sec("每种题型", `<div id="meTs">${wait}</div>`) + sec("每一次", `<ul class="me-rl">${l.map((r) => recLine(r)).join("")}</ul><div class="wd-act is-s"><a class="btn" href="#/study/weak?s=${encodeURIComponent(s)}">${s}的薄弱点</a></div>`)
        : sec("各科现在怎样", subTable(l)) + sec("每次考试", g.map((x) => `<div class="me-ex"><h3>${esc(recName(x.r))}<small>${day(x.r.date)}${x.l.length > 1 ? `，${x.l.length} 科一共 ${n1(x.l.reduce((a, r) => a + r.got, 0))} 分` : ""}</small></h3><ul class="me-rl is-s">${x.l.sort((a, b) => M.SUBJECTS.indexOf(a.sub) - M.SUBJECTS.indexOf(b.sub)).map((r) => recLine(r, 1)).join("")}</ul></div>`).join(""))}</div>`;
    const c = $("#meCv"); if (c) curve(c, l); if (s) typeTable(s); else fillWeak();
  }

  // ==================== 记一次成绩 ====================
  // 两种填法：按题型填（总分自己加出来）；只填总分。A.v[学科] = { rows: [{ k 题型, n 满分, no 题号, g 得分 }], tp 照着哪套卷子列的, l 可以换的卷子, tot 自己填的总分, full 只填总分时的满分 }
  let A = null;
  const num = (x) => (String(x ?? "").trim() === "" ? null : +x), r1 = (x) => Math.round(x * 10) / 10;
  const wayOf = () => { try { return localStorage.getItem("quancheng_add_way_v1") === "t" ? "t" : "p"; } catch { return "p"; } };
  async function drawAdd(qs) {
    const p = new URLSearchParams(qs || ""), id = p.get("id"), r = id && M.scores().find((x) => x.id === id), u = M.profile(), subs = r ? [r.sub] : M.subjects(u.grade || "九年级"), only = r ? r.sub : p.get("s") || "";
    A = { id: r ? r.id : "", r: r || null, type: r ? r.type : "", date: r ? r.date : M.today(), name: r ? r.name || "" : "", subs, sub: subs.includes(only) ? only : subs[0], way: p.get("w") || wayOf(), v: {}, ok: true };
    const site = r ? [] : siteDone().slice(0, 4), me = A;
    root.innerHTML = `${meNav("#/me/scores")}<p class="xf-crumb"><a href="#/me/scores">成绩档案</a><span>${r ? "改这次成绩" : "记一次成绩"}</span></p><div class="xf-h wd-h"><div><h1>${r ? `改${r.sub}成绩` : "记一次成绩"}</h1>${r ? "" : "<p>考了哪几科就填哪几科，没考的空着。</p>"}</div></div>
      <form class="panel xf-sheet" id="meAdd" novalidate autocomplete="off">
      ${sec("什么考试", `${chips("type", KINDS, A.type)}<div class="me-form is-2"><label><span>哪一天</span><input type="date" name="date" value="${A.date}" max="${M.today()}" required /></label><label><span>名字（可以不填）</span><input type="text" name="name" maxlength="20" value="${esc(A.name)}" placeholder="比如 第二次月考" autocomplete="off" /></label></div>`)}
      ${sec("得了多少分", `<div id="meWay"></div><div id="meIn">${wait}</div>`)}
      <div class="wd-act"><button type="submit" class="btn btn-primary btn-lg">存好</button><a class="btn btn-lg" href="#/me/scores">不记了</a></div></form>
      ${site.length ? `<div class="panel xf-sheet me-site">${sec("站内做完的", `<p class="kp-p">这几套在网站上做完了，还没记进成绩档案。</p><ul class="me-rl is-b">${site.map((x) => `<li><div><b>${esc(window.QCFind.label(x.p))}</b><span>${day(x.date)}</span><strong>${n1(x.got)}<small> / ${n1(x.full)}</small></strong><button type="button" class="btn btn-sm" data-m="site" data-v="${esc(x.p.id)}">记进档案</button></div></li>`).join("")}</ul>`)}</div>` : ""}`;
    title(r ? "改成绩" : "记一次成绩");
    try { await M.needParts(); } catch { me.ok = false; me.way = "t"; }
    if (A !== me || !$("#meIn")) return; inHTML(); if (only && !r) { const f = root.querySelector(A.way === "p" ? "[data-g]" : `[name="g_${only}"]`); if (f) f.focus({ preventScroll: true }); }
  }
  // 一科的题型：改旧成绩用原来填的；新的照着最像的卷子列。什么考试、哪一天改了，还没填过的重新列
  function sheet(s) {
    const key = `${A.type}|${A.date}`, v = A.v[s]; if (v && (v.key === key || v.set || v.rows.some((x) => x.g !== ""))) return v;
    const r = A.r, w = (A.v[s] = { key, rows: [], tp: "", l: [], tot: v ? v.tot : r ? n1(r.got) : "", full: v ? v.full : r ? n1(r.full) : M.FULL[s] }); if (!A.ok) return w;
    w.l = M.shapes(s, { type: A.type, date: A.date, g: r ? r.g : "" }, 14).map((p) => p.id); const mine = r && r.pid && M.partsFor(r.pid); if (mine && !w.l.includes(r.pid)) w.l.unshift(r.pid);
    if (r && (r.p || []).length) { w.tp = r.tp || ""; w.set = 1; const t = M.partsFor(w.tp) || []; w.rows = r.p.map(([k, g, n]) => ({ k, n, no: (t.find((x) => x.k === k) || {}).no || "", g: g === null ? "" : n1(g) })); if (w.tp && !w.l.includes(w.tp)) w.l.unshift(w.tp); return w; }
    w.tp = mine ? r.pid : w.l[0] || ""; w.rows = (M.partsFor(w.tp) || []).map((x) => ({ k: x.k, n: x.n, no: x.no, g: "" })); return w;
  }
  function calc(v) { const on = v.rows.filter((x) => x.n > 0), had = on.filter((x) => num(x.g) !== null), sum = r1(had.reduce((a, x) => a + +x.g, 0)), full = r1(on.reduce((a, x) => a + x.n, 0)), left = on.filter((x) => num(x.g) === null), all = on.length > 0 && !left.length; return { sum, full, left, all, n: had.length, got: all ? sum : num(v.tot) }; }
  const wayHTML = () => `${A.ok ? `<div class="xf-ds is-pick me-way">${[["p", "按题型填"], ["t", "只填总分"]].map(([k, t]) => `<button type="button" class="${A.way === k ? "on" : ""}" data-m="way" data-v="${k}" aria-pressed="${A.way === k}">${t}</button>`).join("")}</div>` : ""}<p class="kp-p">${A.way === "p" ? "每种题型得了几分，挨个填，总分自己加出来。填完就知道哪种题型最弱。" : "填每科的总分。知道每种题型得了几分的，按题型填更好，能看出哪里弱。"}</p>`;
  function inHTML() {
    $("#meWay").innerHTML = wayHTML(); const b = $("#meIn");
    if (A.way === "t") { b.innerHTML = `<div class="me-in">${A.subs.map((s) => { const v = sheet(s), c = calc(v); return `<div${A.sub === s ? ' class="on"' : ""}><b>${s}</b><input type="number" inputmode="decimal" step="any" min="0" max="200" name="g_${s}" value="${c.all ? n1(c.sum) : esc(v.tot)}" aria-label="${s}得分" placeholder="得分" /><i>满分</i><input type="number" inputmode="decimal" step="any" min="1" max="200" name="f_${s}" value="${c.n ? n1(c.full) : esc(v.full)}" aria-label="${s}满分" /></div>`; }).join("")}</div>`; return; }
    const s = A.sub, v = sheet(s), F = window.QCFind, kinds = M.partKinds(s).filter((k) => !v.rows.some((x) => x.k === k));
    b.innerHTML = `${A.subs.length > 1 ? `<div class="xf-ds me-as" role="group" aria-label="学科">${A.subs.map((x) => `<button type="button" class="${x === s ? "on" : ""}" data-m="asub" data-v="${x}">${x}<i data-as="${x}"></i></button>`).join("")}</div>` : ""}
      <label class="me-tp"><span>题型照着这套卷子列的</span><select data-tp>${v.tp ? "" : '<option value="">自己列的</option>'}${v.l.map((id) => { const p = D.get(id); return p ? `<option value="${esc(id)}"${id === v.tp ? " selected" : ""}>${esc(F.label(p))}</option>` : ""; }).join("")}</select></label>
      <table class="me-pf"><thead><tr><th>题型</th><th>得了几分</th><th>满分</th><th></th></tr></thead><tbody>${v.rows.map((x, i) => { const nm = esc(M.partName(s, x.k)); return `<tr><td><b>${nm}</b>${x.no ? `<span>第 ${esc(x.no)} 题</span>` : ""}</td><td><input type="number" inputmode="decimal" step="any" min="0" data-g="${i}" value="${esc(x.g)}" aria-label="${nm}得了几分" /></td><td><input type="number" inputmode="decimal" step="any" min="0" data-n="${i}" value="${n1(x.n)}" aria-label="${nm}满分" /></td><td><button type="button" class="btn-link" data-m="prm" data-v="${i}" aria-label="去掉${nm}">去掉</button></td></tr>`; }).join("")}</tbody>
      <tfoot><tr><td><b>${s}总分</b></td><td><input type="number" inputmode="decimal" step="any" min="0" data-tot aria-label="${s}总分" /></td><td><b data-full></b></td><td></td></tr></tfoot></table>
      <p class="me-hint" id="meHint" aria-live="polite"></p>
      ${kinds.length ? `<label class="me-tp is-add"><span>卷子上还有别的题型</span><select data-padd><option value="">加一种</option>${kinds.map((k) => `<option value="${esc(k)}">${esc(M.partName(s, k))}</option>`).join("")}</select></label>` : ""}`;
    sumHTML();
  }
  // 填一个数，总分和提示跟着变，不重画表格，光标不会跳走
  const bad = (x) => num(x.g) !== null && (!(+x.g >= 0) || +x.g > x.n);
  function sumHTML() {
    const s = A.sub, v = sheet(s), c = calc(v), t = $("[data-tot]"), h = $("#meHint"), nm = (x) => M.partName(s, x.k), wrong = v.rows.find(bad); if (!t) return;
    t.readOnly = c.all; if (c.all) t.value = n1(c.sum); else if (document.activeElement !== t) t.value = v.tot; $("[data-full]").textContent = n1(c.full);
    root.querySelectorAll("[data-g]").forEach((i) => i.classList.toggle("is-bad", bad(v.rows[i.dataset.g]))); t.classList.toggle("is-bad", !c.all && c.got !== null && (c.got < c.sum || c.got > r1(c.sum + c.left.reduce((a, x) => a + x.n, 0))));
    const few = c.left.length > 3 ? `${c.left.slice(0, 3).map(nm).join("、")}等 ${c.left.length} 种` : c.left.map(nm).join("、"), off = c.full !== M.FULL[s] && M.FULL[s] >= 100;
    h.classList.toggle("is-bad", Boolean(wrong)); h.innerHTML = wrong ? `${esc(nm(wrong))}满分是 ${n1(wrong.n)} 分，填的 ${esc(wrong.g)} 分不对，看一下。` : `${c.all ? "总分是每种题型加起来的。" : c.n ? `已经填的加起来是 <b>${n1(c.sum)}</b> 分，还有${esc(few)}没填。记不清的可以空着，在上面写上总分。` : "也可以不填题型，直接在上面写总分。"}${off ? `各题型满分加起来是 ${n1(c.full)} 分。你的卷子满分是 ${M.FULL[s]} 分的话，看看哪种题型的满分要改。` : ""}`;
    root.querySelectorAll("[data-as]").forEach((i) => { const w = A.v[i.dataset.as], g = w && calc(w).got; i.textContent = g === null || g === undefined ? "" : n1(g); });
  }
  // 站内交过的整套卷子，客观题和自己判的题都有结果的，能算出总分
  function siteDone() {
    const had = new Set(M.scores().map((r) => r.pid)), l = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k || !k.startsWith("quancheng_paper_prog_v1_")) continue; const id = k.slice(24), p = D.get(id); if (!p || had.has(id)) continue; try { const g = JSON.parse(localStorage.getItem(k)); if (g.submitted && g.gradableCount && g.answeredCount >= (g.totalCount || 1) * 0.6) { const full = +p.totalScore || M.FULL[p.subject] || 100; l.push({ p, g, full, got: Math.round((full * g.correctCount) / g.gradableCount), date: M.iso(new Date(g.updatedAt || Date.now())), at: g.updatedAt || 0 }); } } catch { /* 坏的跳过 */ } }
    return l.sort((a, b) => b.at - a.at);
  }
  function saveAdd() {
    const f = $("#meAdd"), date = f.elements.date.value, name = f.elements.name.value.trim(), go = (s, sel) => { if (A.way === "p") { A.sub = s; inHTML(); } const e = root.querySelector(sel); if (e) { e.scrollIntoView({ block: "center" }); e.focus({ preventScroll: true }); } };
    if (!A.type) { UI.toast("先选是什么考试"); f.scrollIntoView({ block: "start" }); return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > M.today()) { UI.toast("日期不对，看一下"); return; }
    const out = [];
    for (const s of A.subs) {
      const v = A.v[s]; if (!v) continue; const c = calc(v), t = num(v.tot), one = A.way === "t";
      if (one ? t === null && !c.all : !c.n && t === null) continue;
      if (one) {
        const g = c.all && (t === null || t === c.sum) ? c.sum : t, keep = c.n && !v.rows.some(bad) && (c.all ? g === c.sum : g >= c.sum && g <= c.sum + c.left.reduce((a, x) => a + x.n, 0)), F = keep ? c.full : num(v.full);
        if (!(F > 0) || g < 0 || g > F) { UI.toast(`${s}的得分比满分还高，看一下`); go(s, `[name="g_${s}"]`); return; }
        out.push([s, g, F, keep ? v : null]); continue;
      }
      const w = v.rows.findIndex(bad); if (w >= 0) { UI.toast(`${s}的${M.partName(s, v.rows[w].k)}比满分还高，看一下`); go(s, `[data-g="${w}"]`); return; }
      if (c.got === null) { UI.toast(`${s}还有题型没填。填上，或者写上总分`); go(s, `[data-g="${v.rows.indexOf(c.left[0])}"]`); return; }
      const top = r1(c.sum + c.left.reduce((a, x) => a + x.n, 0));
      if (c.got < c.sum || c.got > top) { UI.toast(c.got < c.sum ? `${s}的总分比填了的题型加起来还低，看一下` : `${s}的总分太高了，最多 ${n1(top)} 分`); go(s, "[data-tot]"); return; }
      out.push([s, c.got, c.full, c.n ? v : null]);
    }
    if (!out.length) { UI.toast("至少填一科的得分"); return; }
    const old = A.r; try { localStorage.setItem("quancheng_add_way_v1", A.way); } catch { /* 存不上就不记 */ }
    const l = out.map(([s, got, full, v], i) => M.putScore(Object.assign({}, old || {}, { id: old ? old.id : `s${Date.now().toString(36)}${i}`, sub: s, type: A.type, date, name, got, full, g: old ? old.g : M.gradeAt(date), p: v ? v.rows.filter((x) => x.n > 0).map((x) => [x.k, num(x.g), x.n]) : undefined, tp: v ? v.tp : undefined })));
    M.clear();
    if (old || l.length === 1) location.hash = `#/me/score/${l[0].id}`; else { UI.toast(`记好了 ${l.length} 科`); location.hash = "#/me/scores"; }
  }

  // ==================== 每种题型 ====================
  // 得分率的短横线：不到六成红，六成到八成黄，八成以上绿；旁边都写着百分数
  const bar = (x) => `<span class="me-br"><i class="${x < 0.6 ? "is-l" : x < 0.8 ? "is-m" : "is-h"}" style="width:${Math.max(2, Math.round(x * 100))}%"></i></span><b>${pc(x)}</b>`;
  const doT = (sub, k) => { const h = M.partLink(sub, k); return h ? `<a class="btn btn-sm" href="${h}">${k === "听力" ? "练听力" : "看写法"}</a>` : k === "听力" ? "<span></span>" : `<button type="button" class="btn btn-sm" data-m="pdo" data-v="${esc(`${sub}|${k}`)}">练这种题</button>`; };
  // 英语的题型在知识点里就有编号，别的学科用“t-题型”
  const typeId = (a, x) => { const t = { 读后续写: "作文", 汉译英: "词汇与句子" }[x.k] || x.k, o = x.sub === "英语" && a.pts.find((y) => y.o && y.t === t); return o ? o.id : x.id; };
  const mostly = (l) => l.filter((x) => x[2] >= 5 || l.length < 4);
  // 一次考试里，哪种题型最弱、哪种丢分最多
  function sayOne(sub, l) {
    const nm = (x) => M.partName(sub, x[0]), a = mostly(l), low = a.slice().sort((x, y) => x[1] / x[2] - y[1] / y[2] || y[2] - x[2])[0], top = l.slice().sort((x, y) => r1(y[2] - y[1] - (x[2] - x[1])) || x[1] / x[2] - y[1] / y[2])[0], lost = (x) => r1(x[2] - x[1]);
    if (!lost(top)) return "每种题型都是满分。"; if (low[1] / low[2] >= 0.85) return `每种题型都在八成半以上。丢分最多的是${nm(top)}，丢了 ${n1(lost(top))} 分。`;
    return low === top ? `最弱的是${nm(low)}，${n1(low[2])} 分得了 ${n1(low[1])} 分，丢的分也最多。` : `最弱的是${nm(low)}，${n1(low[2])} 分得了 ${n1(low[1])} 分。丢分最多的是${nm(top)}，丢了 ${n1(lost(top))} 分。`;
  }
  async function typesHTML() {
    const r = P.r, b = $("#meTy"); if (!b) return; try { await M.needParts(); } catch { b.innerHTML = ""; return; } if (!P || P.r !== r || !$("#meTy")) return;
    const l = M.partsIn(r), miss = (r.p || []).filter((x) => x[1] === null).length;
    b.innerHTML = sec("每种题型", l.length ? `<p class="xf-big">${esc(sayOne(r.sub, l))}</p><ul class="me-ty">${l.map(([k, g, f]) => `<li><b>${esc(M.partName(r.sub, k))}</b><strong>${n1(g)}<small> / ${n1(f)}</small></strong><div>${bar(g / f)}</div><em>${f - g >= 0.05 ? `丢 ${n1(f - g)} 分` : "没丢分"}</em>${doT(r.sub, k)}</li>`).join("")}</ul>${miss ? `<p class="xf-note">还有 ${miss} 种题型没填，<a href="#/me/add?id=${r.id}&w=p">接着填</a>。</p>` : ""}` : `<p class="kp-p">这次只有总分，看不出哪种题型弱。${r.pid ? "按题型填，或者把下面每道题的得分点好，都能看出来。" : "把每种题型的得分填上就能看出来。"}</p><div class="wd-act is-s"><a class="btn btn-primary" href="#/me/add?id=${r.id}&w=p">按题型填分</a></div>`);
  }
  const mine = () => { const c = M.target(); return [c.grade, c.main.key === "my" ? "zk" : c.main.key]; };
  const sayAll = (t) => { const w = t.weak, m = t.most, got = (x) => `${x.n + x.site > 1 ? "平均得" : "得了"} ${pc(x.raw)}`; return !w ? "" : w.s >= 0.85 ? `每种题型都不错。丢分最多的是${m.nm}，一套卷子大约丢 ${n1(m.drop)} 分。` : w === m ? `最弱的是${w.nm}，${got(w)}，一套卷子大约丢 ${n1(w.drop)} 分，丢的也最多。` : `最弱的是${w.nm}，${got(w)}。丢分最多的是${m.nm}，一套卷子大约丢 ${n1(m.drop)} 分。`; };
  const lastRec = (s) => M.scores().find((r) => r.sub === s);
  // 各科最弱的题型，填进成绩表最后一列
  async function fillWeak() {
    const l = [...root.querySelectorAll("[data-wk]")]; await Promise.all(l.map(async (td) => { const s = td.dataset.wk; let t; try { t = await M.types(s, ...mine()); } catch { return; } if (!td.isConnected) return; const r = lastRec(s); td.innerHTML = t.exams && t.weak ? `<a href="#/me/scores?s=${encodeURIComponent(s)}">${esc(t.weak.nm)}</a>，得 ${pc(t.weak.raw)}` : r ? `<a href="#/me/add?id=${r.id}&w=p">按题型填分</a>` : ""; }));
  }

  // ==================== 一科成绩 ====================
  let P = null;
  // 按学科、年级、考试、日期、地区找最像的卷子
  function guess(r, kw) {
    const F = window.QCFind, g = r.g || M.gradeAt(r.date), d = M.profile().district || "", y = +r.date.slice(0, 4), m = +r.date.slice(5, 7), down = m >= 2 && m <= 7;
    const k = M.KIND[r.type];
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
      <div id="meTy">${sec("每种题型", wait)}</div>
      ${sec("是哪套卷子", `<div id="mePick">${pickHTML()}</div>`)}
      <div id="meQ">${p ? sec("每题得了几分", wait) : manualHTML()}</div>
      <div id="meLost"></div>
      ${sec("卷子照片", `<p class="kp-p">把自己的卷子拍下来，以后好对照。一次拍一页，放平、光线亮，字要能看清。</p><div class="me-ph" id="mePh"></div><label class="btn me-up"><input type="file" accept="image/*" multiple data-ph />拍照或者选照片</label><p class="xf-note">照片只存在这台设备的浏览器里，不会传到网上。</p>`)}</div>`;
    photosHTML(); typesHTML(); if (p) await loadQ(); lostHTML();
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
  const evid = (x) => (x.n ? `${[x.ex ? `考过 ${x.ex} 次` : "", x.n > x.ex ? `做过 ${x.n - x.ex} 题` : ""].filter(Boolean).join("，")}，得了 ${n1(x.got)}/${n1(x.full)} 分` : x.self ? "你自己选的" : "还没做过");
  const lostT = (x) => (x.per < 0.5 || x.est ? "" : x.st === "few" ? `一套卷子大约考 ${n1(x.per)} 分` : x.lost >= 0.5 ? `每套卷子大约丢 ${n1(x.lost)} 分` : `一套卷子大约考 ${n1(x.per)} 分`);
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
    let ty = null; try { ty = await M.types(s, c.grade, ov.key); } catch { /* 题型没加载出来，就只看知识点 */ } if (!$("#meWeak") || W.sub !== s) return;
    // 英语的题型在上面已经列过，下面只列语法和词汇，不重复
    const tl = ty ? ty.list.filter((x) => x.n || x.site) : [], shown = new Set(tl.map((x) => x.k));
    const want = (x) => { if (M.partLink(x.sub, x.k) || x.k === "听力") return ""; const k = `${x.sub}|${typeId(a, x)}`, on = pk.includes(k); return `<button type="button" class="btn btn-sm${on ? " on" : ""}" data-m="want" data-v="${esc(k)}">${on ? "已排进计划" : "排进计划"}</button>`; };
    const G = (k) => a.pts.filter((x) => x.st === k && !(s === "英语" && shown.has(x.t)) && (x.per >= 0.3 || x.n || x.self)), few = G("few").sort((x, y) => y.per - x.per), ul = (l) => `<ul class="me-wk">${l.map(row).join("")}</ul>`, weak = G("weak"), mid = G("mid"), ok = G("ok");
    const lr = lastRec(s), T = !ty ? "" : sec("按题型看", tl.length ? `<p class="xf-big">${esc(sayAll(ty) || "做的题还少，先不下结论。")}</p>${typeList(tl, want)}${ty.exams ? "" : `<p class="xf-note">这是按站内做的题算的。<a href="${lr ? `#/me/add?id=${lr.id}&w=p` : `#/me/add?s=${encodeURIComponent(s)}&w=p`}">把考试的得分按题型填上</a>，看得更准。</p>`}` : `<p class="kp-p">${s === "英语" ? "是完形弱，还是七选五、阅读理解弱" : s === "数学" ? "是选择填空弱，还是计算、几何、压轴题弱" : "哪种题型弱"}，把考试的得分按题型填上就知道。</p><div class="wd-act is-s"><a class="btn btn-primary" href="${lr ? `#/me/add?id=${lr.id}&w=p` : `#/me/add?s=${encodeURIComponent(s)}&w=p`}">按题型填分</a></div>`);
    $("#meWeak").innerHTML = `<div class="panel xf-sheet">${T}${weak.length || mid.length ? '<p class="me-by">下面按知识点看</p>' : ""}${weak.length ? sec("没学会", ul(weak)) : ""}${mid.length ? sec("不太稳", ul(mid)) : ""}${!weak.length && !mid.length ? sec(tl.length ? "按知识点看" : "现在的情况", `<p class="xf-big">${tl.length ? "哪个知识点弱，还看不出来。把每题得分填上，或者做 10 道摸底题。" : a.n ? "做过的题里，还没有看出明显的薄弱点。" : a.exams ? `${s}还看不出哪个知识点弱。把每题得分填上，或者做 10 道摸底题。` : `${s}还没有成绩和做题记录，看不出哪里弱。`}</p><div class="wd-act is-s"><button type="button" class="btn btn-primary" data-m="probe">做 10 道摸底题</button><a class="btn" href="#/me/${a.exams ? "scores" : "add"}?s=${encodeURIComponent(s)}">${a.exams ? "填每题得分" : "记一次成绩"}</a></div>`) : ""}
      ${few.length ? sec("还看不准", `<p class="kp-p">这些做的题太少，先不下结论。按考得多少分排的。</p>${ul(few.slice(0, W.all ? 99 : 8))}<div class="wd-act is-s">${weak.length || mid.length ? '<button type="button" class="btn btn-primary" data-m="probe">做 10 道摸底题</button>' : ""}${few.length > 8 && !W.all ? `<button type="button" class="btn" data-m="wall">看全部 ${few.length} 个</button>` : ""}</div>`) : ""}
      ${ok.length ? sec("会了的", `<details class="xf-fold"><summary>${ok.length} 个，做的题得分都在八成以上</summary>${ul(ok)}</details>`) : ""}
      ${sec("怎么判断的", `<p class="kp-p">看两样：你填的考试得分，还有在网站上做过的题。</p><ul class="me-why"><li>分值大的题、最近做的题、学校考试的题，算得重一些。</li><li>得分不到六成算没学会，六成到八成算不太稳，八成以上算会了。</li><li>一个知识点做过不到 3 道题，就写“还看不准”，不会因为错一道题就说你不会。</li><li>“一套卷子大约考几分”，是把${a.papers} 套济南的卷子一题一题加起来算的。</li></ul>`)}</div>`;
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
      ${sec("今天", list.length ? `<ol class="me-day">${list.map((x, i) => { const y = pt(x); return `<li class="${x.ok ? "ok" : ""}"><div><b>${esc(x.name)}</b><span>${x.sub}，${direct(x) && x.step < 3 ? ["练这种题", "再练一次", "考自己一次"][x.step] : M.STEP[x.step].t}，${x.min} 分钟</span>${x.ok ? "" : x.tip ? `<em>${esc(x.tip)}</em>` : y ? `<em>${y.self ? "你自己排的" : lostT(y)}</em>` : ""}</div>${go(x, i)}</li>`; }).join("")}</ol><p class="xf-note">${left.length ? `还剩 ${left.length} 件，大约 ${min} 分钟。做完会自己记上。` : "明天再来，会有新的。"}${left.length ? '<button type="button" class="btn-link" data-m="swap">换一批</button>' : ""}</p>` : `<p class="xf-big">${ov.days === 0 ? "今天考试，不安排了。" : "今天没有要做的。"}</p>`)}
      ${sec("每天多长时间", `${chips("min", [[20, "20 分钟"], [30, "30 分钟"], [45, "45 分钟"], [60, "1 小时"], [90, "1 个半小时"], [120, "2 小时"]], p.min)}<h3>排哪几科</h3><div class="xf-ds is-pick">${ov.subs.map((a) => `<button type="button" class="${a.off ? "" : "on"}" data-m="off" data-v="${a.sub}" aria-pressed="${!a.off}">${a.sub}</button>`).join("")}</div>`)}
      ${doing.length || ok ? sec("正在学的", `${doing.length ? `<ul class="me-wk is-3">${doing.map(([k, s]) => { const [sub, id] = k.split("|"); return `<li><div>${direct({ sub, id }) ? `<b>${esc(s.name)}</b>` : `<a href="${know(sub, id)}">${esc(s.name)}</a>`}<span>${sub}，${s.k > 1 || direct({ sub, id }) ? `练过 ${s.k} 次了` : "讲解看过了"}</span></div><em>${s.due <= M.today() ? "今天" : day(s.due, false)}${direct({ sub, id }) ? "再练一次" : s.k === 1 ? "再练 5 题" : "考自己 5 题"}</em></li>`; }).join("")}</ul>` : ""}${ok ? `<p class="xf-note">已经学会 ${ok} 个。</p>` : ""}`) : ""}
      ${sec("怎么排的", `<ul class="me-why"><li>按题型填过考试得分的，每天先练一种又弱、丢分又多的题型。</li><li>先排每小时能多拿分最多的：考得多、又不太会的排在前面。</li><li>一个知识点分三次：先看讲解，过两三天再练 5 题，再过几天考自己 5 题。对了八成才往下走，没到八成第二天再练。</li><li>离考试越近，越只做快要会的，不碰完全不会的。</li></ul>`)}</div>`;
  }
  // 英语的题型、按题型练的，没有讲解页，直接做题
  const direct = (x) => M.isType(x.id) || (x.sub === "英语" && !/^e\d/.test(x.id));
  const drill = (sub, k) => window.QCPractice.startCustom(M.partName(sub, k), M.partRows(sub, k), M.partSize(sub, k));
  async function start(x) {
    if (M.isType(x.id)) { await M.needParts(); M.startDoing({ sub: x.sub, id: x.id, name: x.name, step: x.step }); drill(x.sub, x.id.slice(2)); return; }
    if (x.step === 0 && (x.sub !== "英语" || /^e\d/.test(x.id))) { location.hash = know(x.sub, x.id, "/learn"); return; }
    if (x.step === 3) { M.stepSeen(x.sub, x.id); location.hash = know(x.sub, x.id, "/rem"); return; }
    const d = await M.ready(x.sub), o = d.list.find((y) => y.id === x.id); if (!o) return;
    if (o.gram) { window.QCGram.run(o, 5, x.step); return; }
    M.startDoing({ sub: x.sub, id: x.id, name: x.name, step: x.step });
    window.QCPractice.startCustom(x.name, M.rowsFor(o, x.step), x.sub === "英语" ? 1 : 5);
  }

  // ==================== 倒计时页面里的安排 ====================
  // e：看哪一场（countdown-view.js 里 compute 算出来的一场），c：这个年级所有的考试。每一场都有自己的方案：考什么、现在做什么、后面每一段做什么、哪一科先花时间、哪些知识点分多
  const SHOWN = { bg: ["生物", "地理"], zp: ["语文", "数学", "英语", "物理", "化学"], zk: ["语文", "数学", "英语", "物理", "化学", "道法", "历史"] };
  const big1 = (x) => (x.t === "作文" && x.sub === "语文" ? "作文" : x.nm);
  // 从今天到考试那天，按剩下的天数分成几段，每段写上日期和中间的考试
  function stages(e, c) {
    const N = e.daysLeft, P = M.PHASE, at = (n) => M.plus(M.today(), N - n), far = N > 330, y = (s, t) => far && s.slice(0, 4) !== t;
    return P.map((p, i) => { const lo = i ? P[i - 1].to + 1 : 0, hi = Math.min(p.to, N); if (hi < lo) return null; const from = at(hi), to = at(lo); return { p, t: p.k === "today" && N ? "考试那天" : p.t, when: from === to ? day(from, y(from)) : `${day(from, y(from))}到 ${day(to, y(to, from.slice(0, 4)))}`, mid: c.next.filter((x) => x !== e && M.iso(x.date) >= from && M.iso(x.date) <= to && x.daysLeft < N) }; }).filter(Boolean).reverse();
  }
  async function advice(box, e, c) {
    box.innerHTML = `<section class="xf-sec"><h2>怎么准备</h2><div>${wait}</div></section>`;
    let ov; try { ov = await M.overview(e); } catch { box.innerHTML = ""; return; } if (!box.isConnected) return;
    const now = e === c.main, near = c.next[0], see = SHOWN[ov.key], subs = ov.subs.filter((a) => !see || see.includes(a.sub)), mine = Object.assign({}, ov, { subs });
    const ph = ov.phase, p = M.plan(), sh = M.share(ov), early = ov.grade !== "九年级" && (ov.key === "zk" || (ov.key === "bg" && ov.grade === "七年级")), skip = now || e === near ? 0 : near.daysLeft + 1, rd = early ? null : M.roadmap(mine, skip), learn = e.ahead, blank = !subs.some((s) => s.n || s.exams), b = best(mine, 40).filter((x) => x.self || x.per >= 0.5).slice(0, 6), top = b.length >= 3 ? b : subs.filter((a) => !a.off).flatMap((a) => a.pts.filter((x) => x.o && x.per >= 0.5).slice(0, subs.length < 3 ? 3 : 2).map((x) => [x, x.gph * a.f])).sort((x, y) => y[1] - x[1]).slice(0, 6).map((x) => x[0]);
    const rows = subs.map((a) => ({ a, lost: a.pts.reduce((n, x) => n + x.lost, 0), m: Math.round(((sh.find((x) => x.sub === a.sub) || { w: 0 }).w * p.min * 7) / 10) * 10 })).sort((x, y) => y.m - x.m || y.lost * y.a.f - x.lost * x.a.f);
    const list = (l) => `<ul class="me-do">${l.map((x) => `<li>${x}</li>`).join("")}</ul>`, when = (r) => (r.from === r.to ? day(r.from, false) : `${day(r.from, false)}到 ${day(r.to, false)}`), st = stages(e, c), later = st.slice(1);
    const big = subs.filter((a) => a.exact).map((a) => [a.sub, a.pts.filter((x) => x.per >= 2).sort((x, y) => y.per - x.per).slice(0, 4)]).filter((x) => x[1].length), lack = subs.filter((a) => !a.exact).map((a) => a.sub);
    const kind = { mid1: "期中", mid2: "期中", fin1: "期末", fin2: "期末", m1: "一模", m2: "二模", zk: "中考和模拟考", zp: "中考和模拟考", bg: "八年级下学期" }[ov.key] || "";
    box.innerHTML = `${sec("怎么准备", `<p class="xf-big">${esc(e.about)}</p>${near !== e ? `<p class="kp-p">最近的一场是<a href="#/countdown?e=${near.key}">${esc(near.name)}</a>，${near.daysLeft ? `还有 ${near.daysLeft} 天` : "就是今天"}，先准备它。</p>` : ""}`)}
      ${sec("现在做什么", `<p class="xf-big">${esc(ph.t)}：${esc(ph.say)}</p>${list(ph.do)}<p class="xf-warn">${esc(ph.not)}</p>`)}
      ${later.length ? sec("后面怎么安排", `<ol class="cd-st${e.daysLeft > 330 ? " is-y" : ""}">${later.map((x) => `<li><details><summary><b>${x.when}</b><span>${esc(x.t)}：${esc(x.p.say)}${x.mid.length ? `<em>这一段里有${x.mid.map((m) => esc(m.name)).join("、")}</em>` : ""}</span></summary><div>${list(x.p.do)}<p>${esc(x.p.not)}</p></div></details></li>`).join("")}</ol>${e.sure ? "" : `<p class="xf-note">按 ${day(M.iso(e.date), e.daysLeft > 330)}考试算的。日子定下来以后，填到下面“自己加一场”里，会重新排。</p>`}`) : ""}
      ${sec("哪一科先花时间", `${blank ? '<p class="kp-p">还没有你的成绩，下面先按一般情况排。<a href="#/me/add">记一次成绩</a>，就会按你自己的情况重新排。</p>' : ""}<table class="xf-tb me-tb"><thead><tr><th>学科</th><th>现在大约</th><th>每套卷子丢</th><th>每周给它</th></tr></thead><tbody>${rows.map(({ a, lost, m }) => `<tr><td><a href="#/study/weak?s=${encodeURIComponent(a.sub)}">${a.sub}</a></td><td data-t="现在大约">${a.avg === null ? "还没有成绩" : `得 ${Math.round(a.avg * 100)}%`}</td><td data-t="每套卷子丢">${a.avg === null ? "看不出来" : `${Math.round(lost)} 分`}</td><td data-t="每周给它">${a.off ? "没排" : m ? `<b>${m} 分钟</b>` : ph.band ? "先不排" : "看一遍要记住的"}</td></tr>`).join("")}</tbody></table><p class="xf-note">按每天 ${p.min} 分钟算的，<a href="#/study">要改点这里</a>。排在前面的，是同样花一小时能多拿分最多的学科，不一定是分最低的学科。</p>`)}
      ${big.length ? sec("分最多的知识点", `<p class="kp-p">${early ? `${ov.key === "zk" ? "中考" : "这场考试"}要考、你现在这个年级已经在学的，按分多少排。现在学牢，以后不用再补。` : `把济南往年的${kind}卷子一题一题加起来，一套大约考这么多分。`}</p><ul class="cd-k">${big.map(([s, l]) => `<li><b>${s}</b><p>${l.map((x) => `<span>${where(x) ? `<a href="${where(x)}">${esc(big1(x))}</a>` : esc(big1(x))}<i>${n1(x.per)} 分</i></span>`).join("")}</p></li>`).join("")}</ul>${lack.length ? `<p class="xf-note">${lack.join("、")}往年的${kind}卷子还不多，先不列。</p>` : ""}`) : ""}
      ${top.length ? sec(learn ? "先看这几个" : "先补这几个", `<ol class="me-wl is-n">${top.map(weakLine).join("")}</ol><div class="wd-act is-s">${now ? '<a class="btn btn-primary" href="#/study">开始今天的</a>' : ""}<a class="btn" href="#/study/weak">所有薄弱点</a></div>`) : ""}
      ${rd && rd.rows.length ? sec("到考试为止的安排", `<p class="kp-p">${skip ? `先把${esc(near.name)}考好，考完从 ${day(M.plus(M.today(), skip), false)}开始。` : ""}一共${learn ? "学" : "补"} ${rd.n} 个知识点。${ov.days > 7 ? "每个周末留出时间做一套卷子，把成绩记下来，后面的安排会跟着变。" : ""}</p><ol class="me-rd">${rd.rows.map((r, i) => `<li${i > 3 ? " hidden" : ""}><b>${when(r)}</b><span>${r.l.map((x) => `<a href="${where(x) || "#/study"}">${x.sub}<i>${esc(x.nm)}</i></a>`).join("")}</span></li>`).join("")}<li><b>${rd.last[0] === rd.last[1] ? day(rd.last[0], false) : `${day(rd.last[0], false)}到 ${day(rd.last[1], false)}`}</b><span class="is-t">${rd.tail === 1 ? "只看要记住的和做错的题，不做新题，早点睡。" : "不学新的了。把要记住的过一遍，错题再看一遍，最后一天早点睡。"}</span></li></ol>${rd.rows.length > 4 ? `<button type="button" class="btn" data-more-rd>看后面 ${rd.rows.length - 4} 段</button>` : ""}`) : ""}`;
    const m = box.querySelector("[data-more-rd]"); if (m) m.onclick = () => { box.querySelectorAll(".me-rd li[hidden]").forEach((x) => { x.hidden = false; }); m.remove(); };
  }

  // ==================== 点击 ====================
  const keep = (f) => { const y = window.scrollY; f(); window.scrollTo({ top: y, behavior: "instant" }); };
  function bind() {
    if (bound) return; bound = true;
    root.addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-m]"); if (!b || !(here("#/me") || here("#/study"))) return; const k = b.dataset.m, v = b.dataset.v;
      if (k === "grade" || k === "district") { M.saveProfile({ [k]: v }); if (k === "grade") window.QCApp.setUserGrade(v); drawProfile(); return; }
      if (k === "type") { A.type = v; b.parentNode.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); if ($("[data-tp]")) keep(inHTML); return; }
      if (k === "way") { A.way = v; keep(inHTML); return; }
      if (k === "asub") { A.sub = v; keep(inHTML); return; }
      if (k === "prm") { const w = A.v[A.sub]; w.rows.splice(+v, 1); w.set = 1; keep(inHTML); return; }
      if (k === "pdo") { const [s, t] = v.split("|"); await M.needParts(); drill(s, t); return; }
      if (k === "site") { const x = siteDone().find((y) => y.p.id === v); if (!x) return; const r = M.putScore({ sub: x.p.subject, type: "自己测验", date: x.date, name: "", got: x.got, full: x.full, pid: x.p.id, src: "site", g: M.gradeAt(x.date) }); M.clear(); location.hash = `#/me/score/${r.id}`; return; }
      if (k === "del") { if (await UI.confirm({ title: "删掉这次成绩？", body: "分数、每题得分和卷子照片都会删掉，找不回来。", ok: "删掉", cancel: "不删", danger: true })) { M.delScore(v); M.clear(); location.hash = "#/me/scores"; } return; }
      if (k === "find") { P.find = true; $("#mePick").innerHTML = pickHTML(); return; }
      if (k === "pick") { const r = M.putScore(Object.assign({}, P.r, { pid: v, q: v === P.r.pid ? P.r.q : undefined, t: undefined })); M.clear(); await drawScore(r.id); const q = $("#meQ"); if (q) q.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
      if (k === "q") { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === v), y = window.scrollY; if (x[2] <= 5 && !x[3] && !(x[2] > 3 && !/mcq|cloze|gap/.test(P.secs.find((s) => s.l.includes(x)).s.type))) { if (P.q[v]) delete P.q[v]; else P.q[v] = [0, x[2]]; P.on = ""; } else P.on = P.on === v ? "" : v; gridHTML(); window.scrollTo({ top: y, behavior: "instant" }); return; }
      if (k === "pt") { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === P.on), y = window.scrollY; if (+v >= x[2]) delete P.q[P.on]; else P.q[P.on] = [+v, x[2]]; P.on = ""; gridHTML(); window.scrollTo({ top: y, behavior: "instant" }); return; }
      if (k === "saveq") { const q = {}; P.secs.flatMap((x) => x.l).forEach((x) => { q[x[0]] = P.q[x[0]] || [x[2], x[2]]; }); P.r = M.putScore(Object.assign({}, P.r, { q, src: undefined })); M.clear(); typesHTML(); await lostHTML(); const t = $("#meLostS"); if (t) t.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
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
    // 按题型填分：边填边加
    root.addEventListener("input", (e) => {
      const t = e.target; if (!A || !t.closest("#meAdd")) return; const d = t.dataset, v = A.v[A.sub];
      if ("g" in d) { v.rows[d.g].g = t.value; sumHTML(); } else if ("n" in d) { v.rows[d.n].n = num(t.value) || 0; v.set = 1; sumHTML(); } else if ("tot" in d) { v.tot = t.value; sumHTML(); } else if (/^[gf]_/.test(t.name || "")) { const w = A.v[t.name.slice(2)]; if (w) w[t.name[0] === "g" ? "tot" : "full"] = t.value; }
    });
    root.addEventListener("keydown", (e) => { if (e.key !== "Enter" || !e.target.matches("#meAdd [data-g]")) return; e.preventDefault(); const l = [...root.querySelectorAll("#meAdd [data-g]")], n = l[l.indexOf(e.target) + 1] || (calc(A.v[A.sub]).all ? $('#meAdd [type="submit"]') : $("[data-tot]")); n.focus(); });
    root.addEventListener("change", (e) => {
      const t = e.target; if (A && t.closest("#meAdd")) {
        const v = A.v[A.sub]; if (t.name === "date") { A.date = t.value || A.date; if ($("[data-tp]")) keep(inHTML); return; } if (t.name === "name") return;
        if (t.matches("[data-tp]")) { const had = new Map(v.rows.filter((x) => x.g !== "").map((x) => [x.k, x])), l = (M.partsFor(t.value) || []).map((x) => ({ k: x.k, n: x.n, no: x.no, g: had.has(x.k) ? had.get(x.k).g : "" })); v.rows = [...l, ...[...had.values()].filter((x) => !l.some((y) => y.k === x.k))]; v.tp = t.value; v.set = 1; keep(inHTML); return; }
        if (t.matches("[data-padd]") && t.value) { const p = M.partsFor(v.tp) || [], x = p.find((y) => y.k === t.value); v.rows.push({ k: t.value, n: x ? x.n : 10, no: x ? x.no : "", g: "" }); v.set = 1; keep(inHTML); const f = root.querySelector(`[data-g="${v.rows.length - 1}"]`); if (f) f.focus({ preventScroll: true }); return; }
        return;
      } if (t.matches("[data-ph]") && here("#/me")) { addPhotos([...t.files]); t.value = ""; return; } // 先抄一份：清空选择框的时候，原来那份也会变空
      if (t.matches("[data-pt]") && P) { const x = P.secs.flatMap((y) => y.l).find((y) => y[0] === P.on), v = parseFloat(t.value); if (x && v >= 0 && v <= x[2]) { if (v === x[2]) delete P.q[P.on]; else P.q[P.on] = [v, x[2]]; P.on = ""; gridHTML(); } return; }
      const k = t.dataset && t.dataset.pf; if (!k || !here("#/me")) return;
      if (k === "by" || k === "bm") { const y = $('[data-pf="by"]').value, m = $('[data-pf="bm"]').value; M.saveProfile({ birth: y && m ? `${y}-${m}` : "" }); if (y && m) drawProfile(); return; }
      const x = { [k]: t.value.trim() }; if (k === "school") { const s = ((window.QC_SCHOOLS || {}).schools || []).find((y) => y.name === x.school || y.shortName === x.school); if (s) { x.school = s.name; x.district = s.district; } }
      // 只改上面的名字和选中的区，不整页重画：填完名字直接去点年级，那一下不会落空
      const u = M.saveProfile(x); $(".xf-h h1").textContent = u.name || "我的档案"; $(".xf-h p").innerHTML = lineOf(u);
      if (k === "school") { t.value = u.school || ""; root.querySelectorAll('[data-m="district"]').forEach((b) => b.classList.toggle("on", b.dataset.v === u.district)); fillLists(); }
    });
    root.addEventListener("submit", (e) => {
      if (e.target.id === "meAdd") { e.preventDefault(); saveAdd(); }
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
    A = null; if (at === "scores") drawScores(qs); else if (at === "add") await drawAdd(qs); else if (at === "score") await drawScore(s[1]); else if (at === "set") drawSet(); else await drawProfile();
  }
  async function study(el, path, qs) { root = el; bind(); root.innerHTML = ""; M.profile(); await (path === "weak" ? drawWeak(qs) : drawToday()); M.backfill().then((n) => { if (n && here("#/study")) (path === "weak" ? drawWeak() : 0); }); }
  window.QCMeView = { render, study, advice, studyNav };
})();
