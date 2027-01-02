/**
 * 学情数据（没有界面）：档案、成绩、每道题的对错、薄弱点、提分计划。界面在 me-view.js，倒计时页面也用它。
 * 全部存在浏览器里，不上传：
 *   quancheng_user_pref_v1   档案：name 姓名、school 学校、birth 出生年月、grade 年级、gy 填年级的那个学年、district 区
 *   quancheng_scores_v1      成绩：[{id,date,sub,type,name,full,got,pid,p:[[题型,得分或 null（没填）,满分]],tp:题型照着哪套卷子列的,q:{"大题|题号":[得分,满分]},t:[[知识点,得分,满分]],avg,rank,at}]
 *   quancheng_marks_v1       站内做过的题：{"试卷|大题|题号":[[对了百分之几, 哪一天], …最近两次]}
 *   quancheng_plan_v1        计划：min 每天几分钟、off 不排的学科、pick 自己选的薄弱点、st 每个知识点学到哪一步、day 今天的任务
 * 判断薄弱点的办法写在 交接文件.md 第十六节，改算法以前先看那里。
 */
(function () {
  "use strict";
  const D = window.QCData;
  const ls = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || typeof v !== "object" ? f : v; } catch { return f; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { if (window.QCUI) window.QCUI.toast("浏览器的存储空间不够，这次没有存上"); return false; } };
  const K = { user: "quancheng_user_pref_v1", score: "quancheng_scores_v1", mark: "quancheng_marks_v1", plan: "quancheng_plan_v1", doing: "quancheng_doing_v1" };
  const GRADES = ["七年级", "八年级", "九年级", "高一", "高二", "高三"];
  const SUBJECTS = ["语文", "数学", "英语", "物理", "化学", "道法", "历史", "地理", "生物"];
  const OF = { 七年级: ["语文", "数学", "英语", "道法", "历史", "地理", "生物"], 八年级: ["语文", "数学", "英语", "物理", "道法", "历史", "地理", "生物"], 九年级: ["语文", "数学", "英语", "物理", "化学", "道法", "历史"] };
  const FULL = { 语文: 150, 数学: 150, 英语: 150, 物理: 100, 化学: 100, 道法: 100, 历史: 100, 地理: 100, 生物: 100 };

  // ---------- 日子 ----------
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => iso(new Date());
  const toD = (s) => { const [a, b, c] = String(s).split("-").map(Number); return new Date(a, (b || 1) - 1, c || 1); };
  const plus = (s, n) => { const d = toD(s); d.setDate(d.getDate() + n); return iso(d); };
  const gap = (a, b) => Math.round((toD(b) - toD(a)) / 864e5);                                    // b 比 a 晚几天
  const schoolYear = (d) => { const x = d || new Date(); return x.getMonth() >= 7 ? x.getFullYear() : x.getFullYear() - 1; };   // 8 月起算新学年

  // ---------- 档案 ----------
  // 年级按学年自动往上走：存的是“哪个学年填的哪个年级”
  function profile() {
    const u = ls(K.user, {}), y = schoolYear();
    if (u.grade && GRADES.includes(u.grade)) {
      if (!u.gy) { u.gy = y; put(K.user, u); } else if (y > u.gy) { u.was = u.grade; u.grade = GRADES[Math.min(GRADES.length - 1, GRADES.indexOf(u.grade) + y - u.gy)]; u.gy = y; u.up = today(); put(K.user, u); }
    }
    return u;
  }
  function saveProfile(x) { const u = Object.assign(profile(), x); if ("grade" in x) { u.gy = schoolYear(); delete u.up; delete u.was; } put(K.user, u); window.dispatchEvent(new Event("qc-me")); memo.clear(); return u; }
  // 那一天上几年级
  const gradeAt = (d) => { const u = profile(), g = GRADES.indexOf(u.grade); return g < 0 ? "九年级" : GRADES[Math.max(0, g - (schoolYear() - schoolYear(toD(d))))]; };
  function age(u) { const m = String((u || profile()).birth || "").match(/^(\d{4})-(\d{2})/); if (!m) return 0; const n = new Date(), a = n.getFullYear() - m[1] - (n.getMonth() + 1 < +m[2] ? 1 : 0); return a > 5 && a < 30 ? a : 0; }

  // ---------- 成绩 ----------
  const scores = () => { const l = ls(K.score, []); return (Array.isArray(l) ? l : []).filter((x) => x && x.sub && x.date).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.at || 0) - (a.at || 0))); };
  function putScore(r) { const l = scores().filter((x) => x.id !== r.id); r.id = r.id || `s${Date.now().toString(36)}`; r.at = r.at || Date.now(); r.up = Date.now(); l.push(r); put(K.score, l); return r; }
  const delScore = (id) => { put(K.score, scores().filter((x) => x.id !== id)); photos.del(id); };
  const rate = (r) => (r.full ? r.got / r.full : 0);

  // ---------- 试卷照片：只存在这台设备的浏览器里 ----------
  const photos = (function () {
    let db = null;
    const open = () => db || (db = new Promise((ok, no) => { const q = indexedDB.open("quancheng_photos", 1); q.onupgradeneeded = () => q.result.createObjectStore("p"); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
    const run = async (m, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction("p", m), r = f(t.objectStore("p")); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); };
    return { get: (id) => run("readonly", (s) => s.get(id)).then((x) => x || []).catch(() => []), put: (id, l) => run("readwrite", (s) => (l.length ? s.put(l, id) : s.delete(id))), del: (id) => run("readwrite", (s) => s.delete(id)).catch(() => 0) };
  })();

  // ---------- 站内做过的题 ----------
  let markMem = null;
  const marks = () => markMem || (markMem = ls(K.mark, {}));
  function addMarks(list) {
    const m = marks(), t = today();
    list.forEach(([k, pct]) => { const l = m[k] || []; if (l[0] && l[0][1] === t) l[0] = [pct, t]; else l.unshift([pct, t]); m[k] = l.slice(0, 2); });
    const ks = Object.keys(m); if (ks.length > 6000) ks.sort((a, b) => (m[a][0][1] < m[b][0][1] ? -1 : 1)).slice(0, ks.length - 6000).forEach((k) => delete m[k]);
    put(K.mark, m);
  }
  window.addEventListener("qc-graded", (e) => {
    const d = e.detail || {}, l = (d.records || []).filter((r) => r.paperId && r.qNum !== undefined).map((r) => [`${r.paperId}|${r.secId}|${r.qNum}`, r.correct ? 100 : r.partial ? 50 : 0]);
    if (l.length) { addMarks(l); memo.clear(); }
    doingEvent(d);
  });

  // ---------- 知识点资料 ----------
  const memo = new Map();
  let bank = null;
  let gram = [];                                                                                   // 英语里能归到某个语法点的填空题
  const tops = {};   // 每科的知识点目录
  const ready = async (sub) => { bank = bank || (await D.bank()); if (sub === "英语") await needParts().catch(() => 0); const d = await window.QCKnowledge.need(sub); tops[sub] = d.list; if (sub === "英语" && !gram.length) { gram = d.list.filter((o) => o.gram).flatMap((o) => o.rows.map((r) => [r.paperId, r.secId, o.key, r.pts || 0])); [...memo.keys()].filter((k) => k.startsWith("w|英语")).forEach((k) => memo.delete(k)); } return d; };
  const { isZk } = window.QCFind;
  // 和要考的那场一样的卷子：同年级、同学期、同一种考试；太少就放宽
  // 同一种考试的卷子：期中看期中、一模看一模；中考真题每科只有几套，和模拟考放在一起；生物、地理中考用八年级下学期的
  function sameKind(sub, grade, key) {
    const F = window.QCFind, up = (p) => !F.info(p).down, K = (k, u) => (p) => F.kind(p) === k && up(p) === u, big = (p) => F.isZk(p) || F.isMock(p);
    const f = { zk: big, zp: big, m1: (p) => F.kind(p) === "ym1", m2: (p) => F.kind(p) === "ym2", bg: (p) => !up(p), mid1: K("mid", true), fin1: K("final", true), mid2: K("mid", false), fin2: K("final", false) }[key];
    return f ? window.QC_INDEX.papers.filter((p) => p.subject === sub && p.grade === grade && !p.same && f(p)) : [];
  }
  function scope(sub, grade, key) {
    const F = window.QCFind, all = window.QC_INDEX.papers.filter((p) => p.subject === sub && !p.same), g = all.filter((p) => p.grade === grade), up = (p) => !F.info(p).down;
    const half = (p) => (/1$/.test(key) && key !== "m1" ? up(p) : !up(p));
    return [sameKind(sub, grade, key), key === "m1" || key === "m2" ? sameKind(sub, grade, "zk") : [], g.filter(half), g, all].find((l) => l.length >= 3) || all;
  }
  // 每个知识点在这种卷子上平均占几分（换算成这一科的满分）
  // 七年级上册的道法、历史、地理、生物，题库里还没有上册的卷子。不能拿下册的卷子排，按课本：上册学的是这几个知识点
  const UP7 = { 道法: ["d01", "d02", "d03"], 历史: ["h01", "h02", "h03", "h04", "h05"], 地理: ["g01", "g02", "g03", "g04"], 生物: ["b01", "b02"] };
  const noPaper = (sub, grade, key) => grade === "七年级" && UP7[sub] && (key === "mid1" || key === "fin1") && !window.QC_INDEX.papers.some((p) => p.subject === sub && p.grade === grade && !p.same && !window.QCFind.info(p).down);
  function worth(sub, grade, key) {
    const mk = `w|${sub}|${grade}|${key}`; if (memo.has(mk)) return memo.get(mk);
    if (noPaper(sub, grade, key)) {
      const big = ["生物", "地理"].includes(sub), b = worth(sub, big ? "八年级" : "九年级", big ? "bg" : "zk").by, l = (tops[sub] || []).filter((o) => UP7[sub].includes(o.id) && b[o.key]), sum = l.reduce((a, o) => a + b[o.key], 0), by = {};
      l.forEach((o) => { by[o.key] = Math.min(15, (b[o.key] / sum) * FULL[sub]); }); const r = { by, n: 0, est: true }; memo.set(mk, r); return r;   // 只用来排先后，不写“一套考几分”
    }
    const ps = new Map(scope(sub, grade, key).map((p) => [p.id, { full: +p.totalScore || FULL[sub], sum: 0, by: {} }]));
    const put1 = (pid, t, n) => { const x = ps.get(pid); if (x) { x.sum += n; x.by[t] = (x.by[t] || 0) + n; } };
    bank.r.forEach((r) => put1(bank.p[r[0]], bank.t[r[3]], r[5] || 0)); (bank.w || []).forEach((r) => put1(bank.p[r[0]], r[2], r[3] || 0));
    // 英语有的卷子文件里没有听力题，按题型表算（听力的分在里面），不然别的题型会偏多
    if (sub === "英语" && parts) ps.forEach((x, id) => { const l = parts.x.includes(id) ? null : partsFor(id); if (!l) return; x.by = {}; x.sum = 0; l.forEach((y) => { const t = SAME.英语[y.k] || y.k; x.by[t] = (x.by[t] || 0) + y.n; x.sum += y.n; }); x.full = x.sum; });
    if (sub === "英语") { const of = new Map(bank.r.map((r) => [`${bank.p[r[0]]}|${r[1]}`, bank.t[r[3]]])); gram.forEach(([pid, sec, key, n]) => { const x = ps.get(pid), t = of.get(`${pid}|${sec}`); if (!x || !n || !t || (x.by[t] || 0) < n) return; x.by[t] -= n; x.by[key] = (x.by[key] || 0) + n; }); }   // 填空题的分，归到它考的语法点
    const ok = [...ps.values()].filter((x) => x.sum > x.full * 0.7 && x.sum < x.full * 1.06), by = {};
    ok.forEach((x) => Object.entries(x.by).forEach(([t, n]) => { by[t] = (by[t] || 0) + (n / x.sum) * FULL[sub]; }));
    Object.keys(by).forEach((t) => { by[t] /= ok.length; });
    const r = { by, n: ok.length }; memo.set(mk, r); return r;
  }

  // ---------- 题型 ----------
  // 每套卷子的题型和分值在 data/parts.js（tools/parts.js 生成）。题型名和题库里的一样，显示的时候换成卷子上常见的叫法
  let parts = null;
  const needParts = async () => (parts = parts || (await D.parts()));
  const SHOW = { 英语: { "还原选句（七选五）": "七选五", 作文: "书面表达" } }, partName = (sub, k) => (SHOW[sub] || {})[k] || k;
  const KIND = { 期中: "mid", 期末: "final", 月考: "mon", 单元测验: "unit", 一模: "ym1", 二模: "ym2", 三模: "ym3", 中考: "zk" };
  const partsFor = (pid) => {
    if (!parts || !parts.p[pid]) return null; const l = parts.p[pid].map(([t, n, no, s]) => ({ k: parts.t[t], n, no, s }));
    // 卷子里没有听力题的，后面从第 21 题开始，听力就是前 20 题
    const h = l.find((x) => x.k === "听力" && !x.no), m = Math.min(...l.map((x) => parseInt(x.no, 10) || 999)); if (h && m > 1 && m < 40) h.no = `1～${m - 1}`; return l;
  };
  const partKinds = (sub) => { const m = new Map(); window.QC_INDEX.papers.forEach((p) => { if (p.subject === sub && parts.p[p.id]) parts.p[p.id].forEach((x) => m.set(x[0], (m.get(x[0]) || 0) + 1)); }); return [...m].filter((x) => x[1] > 2).sort((a, b) => b[1] - a[1]).map((x) => parts.t[x[0]]); };
  // 题型照着哪套卷子列：同年级、同一种考试、同一个区、日期近的排前面；没填区的，先挑最常见的样子
  function shapes(sub, r, n) {
    const F = window.QCFind, g = r.g || gradeAt(r.date), d = profile().district || "", y = +r.date.slice(0, 4), m = +r.date.slice(5, 7), down = m >= 2 && m <= 7, k = KIND[r.type], bad = new Set(parts.x), sig = (id) => parts.p[id].map((x) => `${x[0]}:${x[1]}`).sort().join();
    const l = window.QC_INDEX.papers.filter((p) => p.subject === sub && !p.same && parts.p[p.id] && !bad.has(p.id)), same = l.filter((p) => p.grade === g), cnt = {}; same.forEach((p) => { const s = sig(p.id); cnt[s] = (cnt[s] || 0) + 1; });
    return l.map((p) => { const t = F.info(p); return [p, (p.grade === g ? 50 : 0) + (k && t.kind === k ? 30 : 0) + (d && t.ds.includes(d) ? 18 : 0) + Math.max(0, 16 - Math.abs(t.y * 12 + t.mo - y * 12 - m)) + (t.down === down ? 10 : 0) + ((cnt[sig(p.id)] || 0) / (same.length || 1)) * (d ? 6 : 24)]; }).sort((a, b) => b[1] - a[1]).slice(0, n || 12).map((x) => x[0]);
  }
  // 一次成绩里每种题型得了几分：自己填的优先；没填全、又记过每题得分的，按每题得分加起来
  const partOf = (pid) => { const m = new Map(); (partsFor(pid) || []).forEach((x) => x.s.forEach(([sec, l]) => { if (!l) m.set(`${sec}|`, x.k); else l.split(",").forEach((n) => m.set(`${sec}|${n}`, x.k)); })); return (sec, num) => m.get(`${sec}|${num}`) || m.get(`${sec}|`); };
  function partsIn(r) {
    const p = (r.p || []).filter((x) => x[1] !== null && x[2] > 0); if (p.length && (p.length === r.p.length || !r.q)) return p;
    if (!r.q || !r.pid || !parts) return p; const of = partOf(r.pid), m = new Map();
    Object.entries(r.q).forEach(([k, [got, full]]) => { const [sec, num] = k.split("|"), t = of(sec, num); if (!t || !full) return; const x = m.get(t) || [t, 0, 0]; x[1] += got; x[2] += full; m.set(t, x); });
    return [...m.values()].map((x) => [x[0], Math.round(x[1] * 10) / 10, Math.round(x[2] * 10) / 10]);
  }
  // 每种题型的掌握程度：考试填的题型分，加上站内做过的题。算法和知识点一样，只是一种题型一次就有十几分，分量按分值算、不封顶到 12 分
  async function types(sub, grade, key) {
    const mk = `y|${sub}|${grade}|${key}|${today()}`; if (memo.has(mk)) return memo.get(mk); await needParts();
    const sc = scores().filter((x) => x.sub === sub), ev = {}, add = (k, v, full, day, src, ref) => (ev[k] = ev[k] || []).push({ v, full, day, src, ref, w: (Math.min(40, Math.max(2, full)) / 4) * decay(day) * (src === "exam" ? 1.4 : 1) }), had = new Set();
    sc.forEach((r) => { const l = partsIn(r); if (l.length && r.pid) had.add(r.pid); l.forEach(([k, got, full]) => add(k, got / full, full, r.date, "exam", r.id)); });
    const of = {}, mine = new Set(window.QC_INDEX.papers.filter((p) => p.subject === sub).map((p) => p.id));
    Object.entries(marks()).forEach(([k, l]) => { const [pid, sec, num] = k.split("|"); if (!mine.has(pid) || had.has(pid)) return; of[pid] = of[pid] || partOf(pid); const t = of[pid](sec, num); if (t) l.forEach((x) => add(t, x[0] / 100, 2, x[1], "site", k)); });
    const ps = scope(sub, grade, key).filter((p) => parts.p[p.id] && !parts.x.includes(p.id)), per = {}; ps.forEach((p) => { const a = partsFor(p.id), all = a.reduce((n, x) => n + x.n, 0); a.forEach((x) => { per[x.k] = (per[x.k] || 0) + ((x.n / all) * FULL[sub]) / ps.length; }); });
    const W = (l) => l.reduce((a, x) => a + x.w, 0), V = (l) => l.reduce((a, x) => a + x.w * x.v, 0), E = Object.values(ev).flat(), prior = W(E) > 2 ? V(E) / W(E) : sc.length ? rate(sc[0]) : 0.7;
    const list = [...new Set([...Object.keys(per), ...Object.keys(ev)])].map((k) => {
      const l = ev[k] || [], w = W(l), ex = l.filter((x) => x.src === "exam").sort((a, b) => (a.day < b.day ? 1 : -1)), site = new Set(l.filter((x) => x.src === "site").map((x) => x.ref)).size, s = (V(l) + 1.5 * prior) / (w + 1.5), n = ex.length, st = !n && site < 5 ? "few" : w < 1 ? "few" : s < 0.62 ? "weak" : s < 0.8 ? "mid" : "ok", f = per[k] || (ex[0] || {}).full || 0;
      return { sub, k, id: `t-${k}`, nm: partName(sub, k), per: f, n, site, raw: w ? V(l) / w : null, s, st, lost: f * (1 - s), drop: w ? (ex[0] ? ex[0].full : f) * (1 - V(l) / w) : 0, last: ex[0] ? [ex[0].v * ex[0].full, ex[0].full, ex[0].day] : null, diff: n > 1 ? ex[0].v - ex[1].v : null };
    }).filter((x) => x.per >= 0.5 || x.n || x.site);
    const sure = list.filter((x) => x.st !== "few"), res = { sub, list: list.sort((a, b) => (a.st === "few" ? 1 : 0) - (b.st === "few" ? 1 : 0) || a.s - b.s || b.per - a.per), exams: list.some((x) => x.n), weak: sure.sort((a, b) => a.s - b.s)[0] || null, most: sure.slice().sort((a, b) => Math.round((b.drop - a.drop) * 10) || a.s - b.s)[0] || null };
    memo.set(mk, res); return res;
  }
  // 这种题型的真题：同年级的。英语和有整篇材料的按篇，别的按大题
  function partRows(sub, k) {
    const g = profile().grade, all = window.QC_INDEX.papers.filter((p) => p.subject === sub && !p.same && parts.p[p.id]), same = all.filter((p) => p.grade === g), go = (l) => l.flatMap((p) => (partsFor(p.id) || []).filter((x) => x.k === k).flatMap((x) => x.s.flatMap(([sec, ns]) => (!ns ? [{ paperId: p.id, secId: sec, num: "" }] : [...new Map(ns.split(",").map((n) => [(n.match(/^\d+/) || [n])[0], n])).entries()].map(([b]) => ({ paperId: p.id, secId: sec, num: ns.split(",").find((n) => (n.match(/^\d+/) || [n])[0] === b) }))))));
    const a = g ? go(same) : []; return a.length >= 4 ? a : go(all);
  }
  const SIZE = { 选择题: 10, 单选题: 10, 多选题: 5, 填空题: 6, 计算题: 4, 几何题: 3, 作图题: 4, 积累与运用: 6, 默写: 2, 压轴题: 1 };
  const partSize = (sub, k) => (sub === "英语" ? (k === "阅读理解" ? 2 : 1) : SIZE[k] || (sub === "语文" ? 1 : 2));
  // 听力要有录音的卷子，作文看写法和范文：直接去那套卷子的那一部分
  function partLink(sub, k) {
    if (k !== "听力" && k !== "作文" && k !== "读后续写") return ""; const u = profile(), seen = (id) => localStorage.getItem("quancheng_paper_prog_v1_" + id) !== null;
    const l = window.QC_INDEX.papers.filter((p) => p.subject === sub && !p.same && parts.p[p.id] && (k === "听力" ? /l/.test(p.f || "") : /w/.test(p.f || "") || sub === "语文")).map((p) => [p, (partsFor(p.id) || []).find((x) => x.k === k && x.s.length), (p.grade === u.grade ? 40 : 0) + (seen(p.id) ? -50 : 0) + (u.district && window.QCFind.districts(p).includes(u.district) ? 10 : 0) + (+p.year || 2020) - 2020]).filter((x) => x[1]).sort((a, b) => b[2] - a[2])[0];
    return l ? `#/p/${encodeURIComponent(l[0].id)}/${encodeURIComponent(l[1].s[0][0])}` : "";
  }

  // ---------- 薄弱点 ----------
  // 只填了题型分、没填每题得分的：一种题型正好就是一个知识点的，也拿来判断知识点
  const SAME = { 英语: { 读后续写: "作文", 汉译英: "词汇与句子" }, 语文: { 默写: "古诗文名句默写", 作文: "作文" }, 数学: { 圆: "圆", 解直角三角形: "锐角三角函数" } };
  /**
   * 每做一道题就是一条证据：得了百分之几 × 这道题的分量。
   * 分量 = 分值（2～12 分）÷ 4 × 新旧（75 天减一半）× 来源（学校考试 1.4，站内做题 1）。
   * 掌握程度 = (证据加权和 + 1.5 × 这一科的平均水平) ÷ (分量和 + 1.5)：题很少的时候靠近平均水平，不会做错一道就判成薄弱。
   */
  const decay = (d) => Math.pow(0.5, Math.max(0, gap(d, today())) / 75);
  async function analyse(sub, grade, key) {
    const mk = `a|${sub}|${grade}|${key}|${today()}`; if (memo.has(mk)) return memo.get(mk);
    const d = await ready(sub), at = new Map(), en = sub === "英语", list = d.list.filter((o) => !String(o.key).startsWith("__"));
    list.forEach((o) => o.rows.forEach((r) => at.set(`${r.paperId}|${r.secId}|${r.num}`, [o.key, r.pts || 0])));
    (bank.w || []).forEach((r) => at.set(`${bank.p[r[0]]}|${r[1]}|`, [r[2], 0]));
    const ev = {}, add = (t, v, full, day, src, ref, max) => (ev[t] = ev[t] || []).push({ v, full, day, src, ref, w: (Math.min(max || 12, Math.max(2, full || 3)) / 4) * decay(day) * (src === "exam" ? 1.4 : 1) });
    const find = (pid, sec, num) => at.get(`${pid}|${sec}|${num}`) || at.get(`${pid}|${sec}|`);
    const full1 = new Set(scores().filter((r) => r.pid && r.q).map((r) => r.pid)), ids = new Set(window.QC_INDEX.papers.filter((p) => p.subject === sub && !full1.has(p.id)).map((p) => p.id)); // 成绩里填过每题得分的卷子，不再算一遍站内的
    Object.entries(marks()).forEach(([k, l]) => { const [pid, sec, num] = k.split("|"); if (!ids.has(pid)) return; const h = find(pid, sec, num); if (h) l.forEach((x, i) => add(h[0], x[0] / 100, en ? 2 : h[1] || 3, x[1], "site", { pid, sec, num, old: i })); });
    const sc = scores().filter((x) => x.sub === sub);
    sc.forEach((r) => {
      Object.entries(r.q || {}).forEach(([k, [got, full]]) => { const [sec, num] = k.split("|"), h = find(r.pid, sec, num); if (h && full) add(h[0], got / full, full, r.date, "exam", { pid: r.pid, sec, num, rec: r.id }); });
      (r.t || []).forEach(([t, got, full]) => { if (full) add(t, got / full, full, r.date, "exam", { rec: r.id }); });
      if (!r.q) (r.p || []).forEach(([k, got, full]) => { const t = (SAME[sub] || {})[k] || (en ? k : ""); if (t && got !== null && full) add(t, got / full, full, r.date, "exam", { rec: r.id, part: k }, 40); });
    });
    const W = (l) => l.reduce((a, x) => a + x.w, 0), V = (l) => l.reduce((a, x) => a + x.w * x.v, 0), allE = Object.values(ev).flat();
    const tw = sc.reduce((a, r) => a + decay(r.date), 0), tv = sc.reduce((a, r) => a + decay(r.date) * rate(r), 0), ew = W(allE), ev0 = V(allE);
    const avg = tw || ew > 3 ? (tv * 4 + ev0) / (tw * 4 + ew) : null, prior = avg === null ? 0.7 : avg, wt = worth(sub, grade, key), pk = plan().pick;
    const names = [...list.map((o) => o.key), ...["听力", "作文"].filter((t) => wt.by[t])];
    const pts = names.map((t) => {
      const o = list.find((x) => x.key === t) || (sub === "语文" && t === "作文" ? d.list.filter((x) => x.key === "__cn_writing").sort((x, y) => ((plan().st[`${sub}|${x.id}`] || {}).k >= 3) - ((plan().st[`${sub}|${y.id}`] || {}).k >= 3))[0] : null) || null, l = ev[t] || [], w = W(l), s = (V(l) + 1.5 * prior) / (w + 1.5), n = new Set(l.map((x) => (x.ref.pid ? `${x.ref.pid}|${x.ref.sec}|${x.ref.num}` : x.ref.rec))).size, id = o ? o.id : t;
      const ex = new Set(l.filter((x) => x.ref.part).map((x) => x.ref.rec)).size, got = l.reduce((a, x) => a + x.v * (x.full || 3), 0), full = l.reduce((a, x) => a + (x.full || 3), 0), raw = w ? V(l) / w : null, self = pk.includes(`${sub}|${id}`);
      const st = n < 3 && w < 2.5 ? (self ? "weak" : "few") : s < 0.62 ? "weak" : s < 0.8 ? "mid" : self ? "mid" : "ok";
      const per = wt.by[t] || 0;
      return Object.assign({ sub, id, t, est: wt.est, nm: en ? partName(sub, t) : t === "作文" && o ? o.name : t, o, n, ex, got, full, raw, s: self ? Math.min(s, 0.6) : s, st, per, self, ev: l }, weakFirst(value(t, per, self ? Math.min(s, 0.6) : s, st, avg === null), ex && s));
    });
    const res = { sub, grade, avg, exact: sameKind(sub, grade, key).length >= 3, n: allE.length, exams: sc.length, pts: pts.sort((a, b) => b.gph - a.gph || b.per - a.per), papers: wt.n, seen: pts.filter((p) => p.n).reduce((a, p) => a + p.per, 0) / (pts.reduce((a, p) => a + p.per, 0) || 1), guess: pts.reduce((a, p) => a + p.per * p.s, 0) / (pts.reduce((a, p) => a + p.per, 0) || 1) };
    memo.set(mk, res); return res;
  }
  // 补一个知识点：大约能多拿几分、要花几分钟、每小时拿几分。半懂不懂的最划算，完全不会的要多花时间，已经会的没多少可拿；占分多的内容也多，时间跟着长
  // 考试填过分的题型，弱的先练：阅读 40 分得 32 分，丢得再多也排在只得一半的完形后面
  const weakFirst = (v, s) => (s ? Object.assign(v, { gph: v.gph * Math.min(1, 2 * (1 - s)) }) : v);
  function value(t, per, s, st, blank) {
    const lost = per * (1 - s), back = s < 0.35 ? 0.45 : s < 0.85 ? 0.6 : 0.3, base = s < 0.35 ? 70 : s < 0.65 ? 50 : s < 0.85 ? 35 : 25;
    const min = t === "作文" ? 240 : t === "听力" ? 150 : Math.round((base * Math.min(1.6, Math.max(0.75, Math.sqrt(per / 5)))) / 5) * 5;
    return { lost, gain: lost * back, min, gph: ((lost * back * 60) / min) * (st === "few" ? 0.85 : 1) * (blank ? 0.75 : 1) };
  }

  // ---------- 剩下的天数不一样，做的事不一样 ----------
  const PHASE = [
    { k: "today", to: 0, t: "今天考试", say: "先做有把握的题，难题放到最后。", do: ["拿到卷子先看一遍，会的先做完", "每一科留 5 分钟，检查单位、正负号和有没有漏做", "考完一科就放下，不对答案，准备下一科"], not: "不再看新东西。" },
    { k: "d1", to: 1, t: "最后 1 天", say: "只看记过的，不做新题。", do: ["把每科“要记住的”看一遍，看一条，合上想一条", "把最近做错的题再看一遍，只看错在哪里", "准备好准考证和文具，早点睡"], not: "不做难题，不熬夜。一晚上补不出新知识，睡不好会丢掉会做的分。", step: [] },
    { k: "d3", to: 3, t: "最后 2～3 天", say: "把快会的变成会的。", do: ["每科挑两三个“不太稳”的知识点，看要记住的，做 5 道题", "公式、古诗文、单词、答题用语各过一遍", "每天做几道选择题，保持手感"], not: "不碰完全不会的，来不及了。", band: [0.55, 0.9], steps: 1 },
    { k: "d7", to: 7, t: "最后一周", say: "先补一学就会、分又多的。", do: ["每天补一两个花时间少、分多的知识点", "一科做一套卷子，按考试时间做完", "错题再做一遍，还错的记到纸上"], not: "不再啃最难的压轴题，除非别的都稳了。", band: [0.4, 0.9], steps: 2 },
    { k: "d30", to: 30, t: "最后一个月", say: "补占分多的知识点，同时开始做整套卷子。", do: ["每天补一个知识点：看懂、做题，隔两天再考自己", "每个周末做一套卷子，把成绩记下来", "新错的题当天弄懂"], not: "不从头到尾翻课本，只翻不会的那几页。", band: [0.2, 0.92], steps: 3 },
    { k: "d90", to: 90, t: "还有一到三个月", say: "一个一个补薄弱点，先补最划算的。", do: ["每天补一个薄弱点，做完隔 3 天、7 天再考自己", "每两周做一套卷子，看看补上没有", "背的东西每天一点，不要攒着"], not: "不只做自己喜欢的科目。", band: [0, 0.95], steps: 3 },
    { k: "far", to: 9999, t: "还有三个月以上", say: "时间够，从基础补起，难的也可以补。", do: ["先补后面要用到的基础，再补分多的", "每周补三四个知识点，学一个牢一个", "每个月做一套卷子，记下成绩，看变化"], not: "不急着刷压轴题，基础牢了再做。", band: [0, 0.97], steps: 3 }
  ];
  const phase = (days) => PHASE.find((p) => days <= p.to);

  // ---------- 计划 ----------
  function plan() { const p = ls(K.plan, {}); return Object.assign({ min: 45, off: [], pick: [], st: {}, day: null }, Array.isArray(p) ? {} : p); }
  const savePlan = (x) => { const p = Object.assign(plan(), x); put(K.plan, p); return p; };
  const target = () => window.QCCountdown.compute();
  const subjects = (grade) => (OF[grade] || OF.九年级);
  // 中考里这一科的 1 分算几分：物理按 90%、化学按 60%；道法和历史只算等级，排在后面
  const factor = (sub, key) => (["zk", "m1", "m2"].includes(key) ? { 物理: 0.9, 化学: 0.6, 道法: 0.3, 历史: 0.3, 生物: 0.3, 地理: 0.3 }[sub] || 1 : key === "zp" ? ({ 道法: 0.3, 历史: 0.3 }[sub] || 1) : key === "bg" ? (["生物", "地理"].includes(sub) ? 1 : 0.4) : 1);
  // 一个知识点是哪个学期学的：七上 0、七下 1……九上 4（九下都是中考复习，不算）
  function home(sub, o) {
    if (UP7[sub] && UP7[sub].includes(o.id)) return 0; const F = window.QCFind, at = (p) => { const i = GRADES.indexOf(p.grade) * 2 + (F.info(p).down ? 1 : 0); return F.isZk(p) || F.isMock(p) || i > 4 ? -1 : i; };
    const mk = `h|${sub}`; let all = memo.get(mk); if (!all) { all = [0, 0, 0, 0, 0]; window.QC_INDEX.papers.forEach((p) => { if (p.subject === sub && !p.same && at(p) >= 0) all[at(p)] += 1; }); memo.set(mk, all); }
    const c = [0, 0, 0, 0, 0]; o.rows.forEach((r) => { const i = at(r.p); if (i >= 0) c[i] += 1; }); const v = c.map((x, i) => (all[i] ? x / all[i] : 0)), top = Math.max(...v); return top ? v.indexOf(top) : 9;
  }
  // 七、八年级看中考，按中考的卷子算分，但是只留现在这个年级已经在学的知识点；生物、地理中考是八年级的卷子
  const examGrade = (sub, grade, key) => (key === "zk" ? "九年级" : key === "bg" && ["生物", "地理"].includes(sub) ? "八年级" : grade);
  async function analyseFor(sub, grade, key) {
    const eg = examGrade(sub, grade, key), a = await analyse(sub, eg, key); if (eg === grade) return a;
    // 语文、英语的每一样从七年级考到九年级；别的学科看它在哪个学期的卷子里考得最多，到了那个学期才算学过
    const d = new Date(), mo = d.getMonth(), n = GRADES.indexOf(grade), now = n * 2 + ((mo === 1 && d.getDate() >= 20) || (mo > 1 && mo < 8) ? 1 : 0), always = ["语文", "英语"].includes(sub);
    const known = (x) => !x.o || (always ? x.o.rows.filter((r) => GRADES.indexOf(r.p.grade) >= 0 && GRADES.indexOf(r.p.grade) <= n).length >= 3 : home(sub, x.o) <= now);
    return Object.assign({}, a, { pts: a.pts.filter(known) });
  }
  // e：看哪一场考试；不写就是现在倒计时的那一场
  async function overview(e) {
    const u = profile(), c = target(), x = e || c.main, grade = c.grade, key = x.key === "my" ? (c.next.find((y) => y.key !== "my") || x).key : x.key, off = plan().off;
    const l = (await Promise.all(subjects(grade).map((s) => analyseFor(s, grade, key).catch(() => null)))).filter(Boolean).map((a) => Object.assign({}, a, { f: factor(a.sub, key), off: off.includes(a.sub) }));
    if (l.some((a) => a.exams || a.n)) l.forEach((a) => { if (!a.exams && !a.n) a.f *= 0.6; });   // 有成绩的学科先排，没成绩的往后放
    return { u, grade, key, exam: x, days: x.daysLeft, phase: phase(x.daysLeft), zk: c.zk, subs: l };
  }
  // 每科该占多少时间：看它最划算的四个知识点，每小时能多拿几分；不到 6% 的先不排。返回 w = 占几成
  function share(ov) {
    const b = ov.phase.band || [0, 1], l = ov.subs.filter((a) => !a.off).map((a) => { const p = a.pts.filter((x) => x.o && x.s >= b[0] && x.s <= b[1] && x.per >= 1).slice(0, 4); return { a, v: p.reduce((n, x) => n + x.gph, 0) * a.f }; }).filter((x) => x.v > 0).sort((x, y) => y.v - x.v), all = l.reduce((n, x) => n + x.v, 0), k = l.filter((x) => x.v >= all * 0.06), sum = k.reduce((n, x) => n + x.v, 0);
    return k.map((x) => ({ sub: x.a.sub, w: x.v / sum, a: x.a }));
  }
  const STEP = [{ t: "学", min: 20 }, { t: "再练 5 题", min: 10 }, { t: "考自己 5 题", min: 10 }, { t: "看要记住的", min: 5 }], WAIT = { d30: [2, 4], d90: [3, 7], far: [3, 7], d7: [1, 2], d3: [1, 1] };
  // 每一步练哪些题：学完先练好判对错的小题；考自己的时候，只用考试和模拟考的题
  function rowsFor(o, step) {
    const g = profile().grade, en = o.rows.every((r) => r.num === ""), by = [(r) => (!r.big || en) && (!g || r.p.grade === g) && (step < 2 || r.ex || g !== "九年级"), (r) => !r.big || en, () => true];
    return by.map((f) => o.rows.filter(f)).find((l) => l.length >= (en ? 1 : 8)) || o.rows;
  }
  const isType = (id) => /^t-/.test(id);
  // 所有学科里，又弱、丢分又多的题型。英语的题型在知识点里就有，用那边的编号，不重复排
  async function weakType(ov, no) {
    const l = (await Promise.all(ov.subs.filter((a) => !a.off && a.exams).map((a) => types(a.sub, ov.grade, ov.key).then((t) => t.list.filter((x) => x.n && (x.st === "weak" || x.st === "mid") && !partLink(a.sub, x.k)).map((x) => { const o = a.sub === "英语" && a.pts.find((y) => y.o && y.t === ((SAME.英语)[x.k] || x.k)); return Object.assign({}, x, { id: o ? o.id : x.id, v: x.lost * (1 - x.s) * a.f }); })).catch(() => [])))).flat();
    return l.filter((x) => !no(`${x.sub}|${x.id}`)).sort((a, b) => b.v - a.v)[0];
  }
  // 考试、时间、学科、自己选的和成绩有变化，今天没做的就重新排
  const sigOf = (p) => { const c = target(), l = scores(); return [c.main.key, c.main.dateText, c.grade, p.min, p.off.join(), p.pick.join(), l.length, Math.max(0, ...l.map((x) => x.up || x.at || 0))].join("|"); };
  async function todayTasks(force, swap) {
    const p = plan(), t = today(), ov = await overview(), sig = sigOf(p);
    if (!force && p.day && p.day.d === t && p.day.sig === sig) return { ov, p, list: p.day.l };
    const keep = p.day && p.day.d === t ? p.day.l.filter((x) => x.ok) : [], skip = [...((p.day && p.day.d === t && p.day.skip) || []), ...(swap && p.day ? p.day.l.filter((x) => !x.ok && x.step === 0).map((x) => `${x.sub}|${x.id}`) : [])], l = keep.slice(), had = (k) => l.some((x) => `${x.sub}|${x.id}` === k), b = ov.phase.band;
    let used = l.reduce((n, x) => n + x.min, 0);
    const add = (sub, id, name, step, tip) => { l.push({ sub, id, name, step, min: STEP[step].min, tip }); used += STEP[step].min; };
    if (b) {
      Object.entries(p.st).filter(([k, s]) => s.due && s.due <= t && s.k < 3 && !had(k) && !p.off.includes(k.split("|")[0])).sort((x, y) => (x[1].due < y[1].due ? -1 : 1)).forEach(([k, s]) => { if (used < p.min) add(...k.split("|"), s.name, s.k); });
      // 自己排进计划的先做，最多占一半时间
      p.pick.filter((k) => !had(k) && !skip.includes(k) && !(p.st[k] || {}).k && !p.off.includes(k.split("|")[0])).forEach((k) => { const [s1, id] = k.split("|"), a = ov.subs.find((x) => x.sub === s1), q = a && (isType(id) ? { nm: partName(s1, id.slice(2)) } : a.pts.find((y) => y.id === id)); if (q && used < p.min / 2) add(s1, id, q.nm, 0, isType(id) ? "你自己排的" : ""); });
      // 考试里最弱的题型，一天排一种
      if (used + STEP[0].min <= p.min && !l.some((x) => x.ty)) { const w = await weakType(ov, (k) => had(k) || skip.includes(k) || (p.st[k] || {}).k); if (w) { add(w.sub, w.id, w.nm, 0, `这种题你得 ${Math.round(w.raw * 100)}%`); l[l.length - 1].ty = 1; } }
      // 最近七天哪一科学得比该学的少，就先排哪一科
      const sh = share(ov), did = {}, wk = plus(t, -6); Object.entries(p.st).forEach(([k, s]) => (s.log || []).forEach((g) => { if (g[0] >= wk) { const s1 = k.split("|")[0]; did[s1] = (did[s1] || 0) + (g[3] === 0 ? 20 : 10); } })); l.filter((x) => !x.ok).forEach((x) => { did[x.sub] = (did[x.sub] || 0) + x.min; });
      while (used < p.min && sh.length) { const sum = Object.values(did).reduce((a, n) => a + n, 0) + 20, x = sh.slice().sort((c, e) => e.w - (did[e.sub] || 0) / sum - (c.w - (did[c.sub] || 0) / sum))[0], q = x.a.pts.find((y) => y.o && y.s >= b[0] && (y.s <= b[1] || y.self) && y.per >= 1 && !skip.includes(`${y.sub}|${y.id}`) && !had(`${y.sub}|${y.id}`) && !(p.st[`${y.sub}|${y.id}`] || {}).k); if (q) { add(q.sub, q.id, q.nm, 0); did[q.sub] = (did[q.sub] || 0) + 20; } else sh.splice(sh.indexOf(x), 1); }
    }
    // 考前最后一天只看记过的：挑分多、又不是完全不会的
    if (!b && ov.days > 0) ov.subs.filter((a) => !a.off).flatMap((a) => a.pts.filter((x) => x.o && x.s > 0.4 && x.s < 0.97 && (x.sub !== "英语" || x.o.gram)).slice(0, 4).map((x) => [x, x.lost * a.f])).sort((x, y) => y[1] - x[1]).forEach(([x]) => { if (used < p.min && !had(`${x.sub}|${x.id}`)) add(x.sub, x.id, x.nm, 3); });
    p.day = { d: t, sig, l, skip }; savePlan({ day: p.day });
    return { ov, p, list: l };
  }
  // 从任务或者知识点页面开始练：交卷以后自动记到计划里。有要自己判分的题，等全部判完再记
  const startDoing = (x) => put(K.doing, Object.assign({ at: Date.now(), m: {} }, x));
  function doingEvent(d) {
    const x = ls(K.doing, null), p = d.paper; if (!x || !p || !p.virtual || p.title !== x.name || Date.now() - x.at > 4 * 3600e3) return; // 中途去练了别的题，不能算到这件事上
    const key = (f) => `${f.paperId}|${f.secId}|${f.num}`; x.m = x.m || {};
    (d.records || []).forEach((r) => { x.m[`${r.paperId}|${r.secId}|${r.qNum}`] = r.correct ? 1 : r.partial ? 0.5 : 0; });
    if (d.isFullSubmit) x.sent = 1;
    const qs = (p.sections || []).flatMap((s) => (s.questions || []).filter((q) => q.from)); let wait = 0, got = 0;
    qs.forEach((q) => { const k = key(q.from); if (k in x.m) got += x.m[k]; else if (q._subj) wait++; });
    if (!x.sent || wait || !qs.length) { put(K.doing, x); return; }
    localStorage.removeItem(K.doing); stepDone(x.sub, x.id, x.name, x.step, Math.floor(got), qs.length);
    if (window.QCUI) window.QCUI.toast(got / qs.length >= 0.8 ? `对了 ${Math.floor(got)} 题，${x.step >= 2 ? `“${x.name}”学会了` : "已经记进计划"}` : `对了 ${Math.floor(got)} 题，明天再练一次“${x.name}”`);
  }
  // 做完一步。对八成才往下走；没到就隔一天再练
  function stepDone(sub, id, name, step, right, n, only) {
    const p = plan(), k = `${sub}|${id}`, t = today(), s = p.st[k] || { k: 0, name, log: [] }, wait = WAIT[(phase(target().main.daysLeft) || {}).k] || [3, 7], good = !n || right / n >= 0.8;
    s.name = name || s.name; s.log = [...(s.log || []), [t, right, n, step]].slice(-8);
    if (only) { s.k = 3; s.due = ""; } else if (step === 0) { s.k = 1; s.due = plus(t, good ? wait[0] : 1); } else if (good) { s.k = Math.max(s.k, step + 1); s.due = s.k >= 3 ? "" : plus(t, wait[Math.min(1, s.k - 1)]); } else { s.k = 1; s.due = plus(t, 1); }
    p.st[k] = s; if (s.k >= 3) p.pick = p.pick.filter((y) => y !== k);
    if (p.day && p.day.d === t) { const x = p.day.l.find((y) => y.sub === sub && y.id === id && !y.ok); if (x) { x.ok = 1; x.r = [right, n]; } p.day.sig = sigOf(p); }
    put(K.plan, p); memo.clear();
  }
  // 从今天到考试，哪一段补哪几个知识点。七天以内一天一行，再长一周一行；留出两成时间做整套卷子和看错题
  // skip：从几天以后开始排（先考完最近的一场，再排这一场）
  function roadmap(ov, skip) {
    const N = ov.days - (skip || 0), p = plan(); if (N < 2) return null;
    const tail = N > 7 ? 3 : 1, days = N - tail, unit = N <= 3 ? 20 : N <= 7 ? 30 : 40, cap = Math.max(1, Math.floor((days * p.min * 0.8) / unit)), sh = share(Object.assign({}, ov, { phase: Object.assign({}, ov.phase, { band: ov.phase.band || [0.4, 0.95] }) })), b = ov.phase.band || [0.4, 0.95];
    const qs = sh.map((x) => ({ x, l: x.a.pts.filter((y) => y.o && (y.self || (y.s >= b[0] && y.s <= b[1])) && y.per >= 1 && (p.st[`${y.sub}|${y.id}`] || { k: 0 }).k < 3).sort((a, c) => (c.self ? 1 : 0) - (a.self ? 1 : 0) || c.gph - a.gph).slice(0, Math.max(1, Math.round(cap * x.w))) }));
    const all = []; for (let i = 0; qs.some((q) => q.l[i]); i++) qs.forEach((q) => { if (q.l[i]) all.push([q.l[i], q.x.a.f]); });
    const use = all.slice(0, cap), rows = [], len = N <= 7 ? 1 : 7, n = Math.ceil(days / len), t = plus(today(), skip || 0), per = Math.max(1, Math.ceil(use.length / n)); let k = 0;
    for (let i = 0; i < n && k < use.length; i++) { const from = i * len, to = Math.min(days - 1, from + len - 1), m = Math.round((use.length * (to + 1)) / days) - k, l = use.slice(k, k + Math.max(i === n - 1 ? use.length : 0, m || (i ? 0 : Math.min(per, 1)))); k += l.length; if (l.length) rows.push({ from: plus(t, from), to: plus(t, to), l: l.map((x) => x[0]) }); }
    return { rows, tail, last: [plus(t, days), plus(t, N - 1)], n: use.length, gain: use.reduce((a, x) => a + x[0].gain * x[1], 0) };
  }
  // 给他挑卷子：和下一场考试一样的卷子，先挑自己区的、新的、没做过的
  function papersFor(sub, grade, key, n) {
    const u = profile(), seen = (id) => localStorage.getItem("quancheng_paper_prog_v1_" + id) !== null;
    return scope(sub, grade, key).map((p) => [p, (seen(p.id) ? -100 : 0) + (u.district && window.QCFind.districts(p).includes(u.district) ? 20 : 0) + (Number(p.year) || 2020) - 2020]).sort((a, b) => b[1] - a[1]).slice(0, n || 3).map((x) => x[0]);
  }
  // 摸底：挑占分最多、还看不准的知识点，一个出一道
  function probe(a, n) {
    const l = a.pts.filter((x) => x.o && !x.o.gram && x.st === "few" && x.per >= 1).sort((x, y) => y.per - x.per).slice(0, n || 10);
    return l.map((x) => { const r = x.o.rows.filter((y) => !y.big && y.p.grade === a.grade), z = r.length ? r : x.o.rows.filter((y) => !y.big); return z[Math.floor(Math.random() * Math.min(z.length, 12))]; }).filter(Boolean);
  }
  // 考前看过一遍“要记住的”，今天这一项就算做完
  // 又学了一遍、已经学过的：今天的任务打勾，进度不往回退
  function taskDone(sub, id, right, n) { const p = plan(), x = p.day && p.day.d === today() && p.day.l.find((y) => y.sub === sub && y.id === id && !y.ok); if (x) { x.ok = 1; x.r = [right, n]; p.day.sig = sigOf(p); put(K.plan, p); } }
  function stepSeen(sub, id) { const p = plan(), x = p.day && p.day.l.find((y) => y.sub === sub && y.id === id && y.step === 3 && !y.ok); if (x) { x.ok = 1; put(K.plan, p); } }
  // 这次考试的分丢在哪几个知识点
  async function lostOf(r) {
    const d = await ready(r.sub), at = new Map(), by = new Map();
    d.list.filter((o) => !String(o.key).startsWith("__")).forEach((o) => o.rows.forEach((x) => { if (x.paperId === r.pid) at.set(`${x.secId}|${x.num}`, o.key); }));
    (bank.w || []).forEach((x) => { if (bank.p[x[0]] === r.pid) at.set(`${x[1]}|`, x[2]); });
    const add = (t, lost, full, num) => { const o = d.list.find((x) => x.key === t), x = by.get(t) || { t, id: o ? o.id : "", lost: 0, full: 0, nums: [] }; x.lost += lost; x.full += full; if (num[1]) x.nums.push(num); by.set(t, x); };
    Object.entries(r.q || {}).forEach(([k, [got, full]]) => { if (got >= full) return; const [s, n] = k.split("|"); add(at.get(`${s}|${n}`) || at.get(`${s}|`) || (n ? "还没归类的题" : "作文"), full - got, full, [s, n]); });
    (r.t || []).forEach(([t, got, full, n]) => { if (got < full) add(t, full - got, full, ["", n]); });
    return [...by.values()].sort((a, b) => b.lost - a.lost);
  }
  const togglePick = (sub, id) => { const p = plan(), k = `${sub}|${id}`, on = p.pick.includes(k); p.pick = on ? p.pick.filter((x) => x !== k) : [...p.pick, k]; put(K.plan, p); memo.clear(); return !on; };

  // 以前在站内做过的卷子，把每题对错补进来（只做一次）
  async function backfill() {
    const u = ls("quancheng_marks_from_v1", []), ids = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("quancheng_paper_prog_v1_")) ids.push(k.slice(24)); }
    const todo = ids.filter((x) => !u.includes(x)).slice(0, 12); if (!todo.length) return 0; let n = 0;
    for (const id of todo) { const g = ls("quancheng_paper_prog_v1_" + id, null); u.push(id); if (!g || !(g.submitted || (g.checkedSections || []).length || Object.keys(g.selfMarks || {}).length)) continue; try { await D.load(id); const p = D.get(id), r = window.QuanchengExamEngine.gradeSaved(p, g), m = marks(), day = iso(new Date(g.updatedAt || Date.now())); r.forEach(([s, q, v]) => { const k = `${id}|${s}|${q}`; if (!m[k]) { m[k] = [[v, day]]; n++; } }); } catch { /* 这套打不开就跳过 */ } }
    put("quancheng_marks_from_v1", u); if (n) { put(K.mark, marks()); memo.clear(); } return n;
  }

  profile();                                                                                       // 一打开就看看要不要升年级
  window.QCMe = { KIND, needParts, partName, partsFor, partKinds, shapes, partsIn, types, partRows, partSize, partLink, isType, GRADES, SUBJECTS, FULL, PHASE, STEP, iso, today, toD, plus, gap, profile, saveProfile, age, schoolYear, scores, putScore, delScore, rate, photos, ready, analyse, overview, share, todayTasks, startDoing, stepDone, taskDone, addMarks, roadmap, stepSeen, lostOf, rowsFor, gradeAt, papersFor, probe, isZk, togglePick, plan, savePlan, subjects, phase, target, backfill, clear: () => memo.clear(), marks };
})();
