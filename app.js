/**
 * 济南本地题库 · 首页与各栏目
 * 试卷（筛选、搜索）、专项练习、错题本、单词本、我的（收藏、记录、设置、备份）。
 * 每个页面都有自己的网址（#/、#/knowledge、#/wrong、#/vocab、#/me、#/p/<试卷>/<大题>/<题号>），返回键和收藏网址都有效。
 */
(function () {
  const E = window.QuanchengExamEngine, D = window.QCData, UI = window.QCUI, T = window.QCTopics, C = window.QCCore;
  const PAPERS = window.JINAN_PAPERS.filter((p) => !p.same);            // 同一份卷子录了两次的只列一次
  const KEY = { fav: "quancheng_fav_p_v2", user: "quancheng_user_pref_v1", old: "quancheng_user_v2", prog: "quancheng_paper_prog_v1_", wrong: "quancheng_wrong_book_v1", prefs: "quancheng_exam_prefs_v1", vocab: "quancheng_vocab_v1" };
  const PAGE = 40;
  const view = document.getElementById("view"), vocabView = document.getElementById("vocabView");
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const load = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { UI.toast("浏览器存不下了，这次没有存上"); } };
  const svg = (d, w) => `<svg viewBox="0 0 24 24" width="${w || 22}" height="${w || 22}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const SEARCH = svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 20);

  // ==================== 试卷信息 ====================
  const Q = window.QCFind, GRADES = Q.GRADES, JR_GRADES = GRADES.slice(0, 3), HS_GRADES = GRADES.slice(3), SUBJECTS = Q.SUBJECTS, DISTRICTS = Q.DISTRICTS, matchGrade = Q.grade;
  const DNAME = { 济南市统考: "全市统考", 山东省实验中学: "省实验" };
  const meta = new Map();
  function info(p) {
    let m = meta.get(p.id);
    if (m) return m;
    const q = Q.info(p); m = { month: q.month, type: q.kind, ds: q.ds, title: C.typo(Q.name(p)) };
    meta.set(p.id, m);
    return m;
  }
  // ==================== 状态 ====================
  const old = load(KEY.old, null);
  const me = Object.assign({ grade: (old && GRADES.includes(old.grade) && old.grade) || "", district: "" }, load(KEY.user, {}));
  let favs = new Set((load(KEY.fav, []) || []).map(String));
  const F = { q: "", grade: me.grade || "", subject: "", type: "", district: me.district || "", year: "", sort: "new", n: PAGE };
  const W = { subject: "", show: "todo", n: 30, open: new Set() };
  const FV = { tab: "q", subject: "", grade: "", q: "", n: 30, open: new Set() };
  const R = { subject: "数学", grade: me.grade || "九年级", size: 10 };
  const progOf = (id) => load(KEY.prog + id, null);
  const started = (g) => g && ((g.answeredCount || 0) > 0 || g.submitted);
  const pct = (g) => { const n = g.gradableCount === undefined ? g.totalCount : g.gradableCount; return n ? Math.round(((g.correctCount || 0) / n) * 100) : null; };

  // ==================== 试卷列表 ====================
  function status(p) {
    const g = progOf(p.id);
    if (!started(g)) return '<span class="st"></span>';
    if (g.submitted) { const v = pct(g); return v === null ? '<span class="st">已做完</span>' : `<span class="st"><b>${v}%</b>正确率</span>`; }
    return `<span class="st going"><b>${g.answeredCount}/${g.totalCount}</b>做到这里</span>`;
  }
  function row(p) {
    const m = info(p), [q, w] = p.n || [C.getPaperMetaCounts(p).qCount, 0], z = C.shownSize(p), fav = favs.has(p.id), f = p.f || "";
    const tags = [f.includes("l") ? { t: "有听力" } : null, f.includes("s") ? { t: "有精讲" } : null, f.includes("t") ? { t: "有逐句翻译" } : null, f.includes("p") ? { t: "部分答案待补" } : null].filter(Boolean);
    return `<li class="prow s-${esc(p.subject)}"><span class="subj">${esc(p.subject)}</span>
      <div><h3><a href="#/p/${esc(p.id)}">${esc(m.title)}</a></h3>
        <p class="meta"><span>${q} 题${w ? "，含作文" : ""}</span>${p.duration ? `<span>${z.mins} 分钟</span>` : ""}${p.totalScore ? `<span>${z.full} 分</span>` : ""}${tags.map((x) => `<em>${x.t}</em>`).join("")}</p></div>
      <div class="pst">${status(p)}<button type="button" class="x-ic" data-dl="${esc(p.id)}" aria-label="下载《${esc(m.title)}》" title="下载">${E.ICO.down}</button><button type="button" class="x-ic ${fav ? "fav" : ""}" data-fav="${esc(p.id)}" aria-pressed="${fav}" aria-label="${fav ? "取消收藏" : "收藏"}《${esc(m.title)}》" title="${fav ? "取消收藏" : "收藏"}">${E.ICO.star}</button></div></li>`;
  }
  const pass = (p, skip) => {
    const m = info(p);
    return (skip === "grade" || matchGrade(p.grade, F.grade)) && (skip === "subject" || !F.subject || p.subject === F.subject) && (skip === "type" || !F.type || m.type === F.type)
      && (skip === "district" || !F.district || m.ds.includes(F.district)) && (skip === "year" || !F.year || Math.floor(m.month / 100) === +F.year) && (skip === "q" || Q.test(p, F.q));
  };
  function filtered() {
    const l = PAPERS.filter((p) => pass(p));
    const gi = (p) => GRADES.indexOf(p.grade), si = (p) => SUBJECTS.indexOf(p.subject);
    return l.sort((a, b) => (F.sort === "old" ? info(a).month - info(b).month : info(b).month - info(a).month) || gi(b) - gi(a) || si(a) - si(b) || info(a).title.localeCompare(info(b).title, "zh"));
  }
  function listHTML() {
    const list = filtered();
    // 现在用着哪几个条件：都列出来，点一下就去掉（年级和地区会按“我的档案”先选好，不列出来容易以为卷子少了）
    const on = [["q", F.q.trim() && `“${F.q.trim()}”`], ["grade", F.grade], ["subject", F.subject], ["type", Q.KIND_NAME[F.type]], ["district", DNAME[F.district] || F.district], ["year", F.year && `${F.year} 年`]].filter((x) => x[1]);
    const chips = on.length ? `<span class="fch">${on.map(([k, t]) => `<button type="button" data-drop="${k}" aria-label="去掉${esc(t)}这个条件">${esc(t)}<i aria-hidden="true">×</i></button>`).join("")}${on.length > 1 ? '<button type="button" class="btn-link" data-reset>全部清空</button>' : ""}</span>` : "";
    if (!list.length) {
      const less = on.map(([k, t]) => [k, t, PAPERS.filter((p) => pass(p, k)).length]).filter((x) => x[2]).sort((a, b) => a[2] - b[2]);
      return `<div class="lhead"><span>${chips}</span></div><div class="empty"><h3>没有同时符合这几个条件的试卷</h3><p>${less.length ? "去掉一个条件就有：" : "换个说法搜一下，比如“历下 八下 物理”。想找某个知识点的题，到“知识点”里搜。"}</p>${less.length ? `<div class="fless">${less.slice(0, 4).map(([k, t, n]) => `<button type="button" class="btn" data-drop="${k}">去掉${esc(t)}，有 ${n} 套</button>`).join("")}</div>` : '<button type="button" class="btn btn-primary" data-reset>看全部试卷</button>'}</div>`;
    }
    const groups = [];
    list.slice(0, F.n).forEach((p) => { const m = info(p).month; if (!groups.length || groups[groups.length - 1].m !== m) groups.push({ m, l: [] }); groups[groups.length - 1].l.push(p); });
    return `<div class="lhead"><span><b>${list.length}</b> 套试卷${chips}</span><select data-sort aria-label="排序"><option value="new"${F.sort === "new" ? " selected" : ""}>最新在前</option><option value="old"${F.sort === "old" ? " selected" : ""}>最早在前</option></select></div>
      ${groups.map((g) => `<h2 class="month">${Math.floor(g.m / 100)} 年 ${g.m % 100} 月</h2><ul class="plist">${g.l.map(row).join("")}</ul>`).join("")}
      ${list.length > F.n ? `<div class="more"><button type="button" class="btn btn-lg" data-more>再看 ${Math.min(PAGE, list.length - F.n)} 套</button></div>` : ""}`;
  }
  function filterHTML() {
    const cnt = (k, v) => PAPERS.reduce((n, p) => { const m = info(p); if (!pass(p, k)) return n; const y = Math.floor(m.month / 100); return n + (k === "grade" ? matchGrade(p.grade, v) : k === "subject" ? p.subject === v : k === "type" ? m.type === v : k === "district" ? m.ds.includes(v) : y === +v); }, 0);
    const years = [...new Set(PAPERS.map((p) => Math.floor(info(p).month / 100)))].filter((y) => y >= 2000).sort((a, b) => b - a).map((y) => [String(y), String(y)]);
    const gBtn = (v, t, extraCls) => { const n = cnt("grade", v); return `<button type="button" class="${extraCls ? extraCls + " " : ""}${F.grade === v ? "on" : n ? "" : "none"}" data-f="grade" data-v="${esc(v)}" aria-pressed="${F.grade === v}" title="${n} 套">${esc(t)}</button>`; };
    const jrHas = JR_GRADES.filter((g) => PAPERS.some((p) => p.grade === g));
    const hsHas = HS_GRADES.filter((g) => PAPERS.some((p) => p.grade === g));
    const gradeRow = `<div class="frow"><span>年级</span><div class="fopts" role="group" aria-label="年级"><button type="button" class="${F.grade ? "" : "on"}" data-f="grade" data-v="">全部</button>${jrHas.length ? `${hsHas.length ? gBtn("初中", "初中") : ""}${jrHas.map((g) => gBtn(g, g)).join("")}` : ""}${hsHas.length ? `<span class="f-sep" aria-hidden="true"></span>${gBtn("高中", "高中")}${hsHas.map((g) => gBtn(g, g)).join("")}` : ""}</div></div>`;
    const rowF = (k, name, opts, ext) => `<div class="frow ${ext ? "ext" : ""}"><span>${name}</span><div class="fopts" role="group" aria-label="${name}"><button type="button" class="${F[k] ? "" : "on"}" data-f="${k}" data-v="">全部</button>${opts.map(([v, t]) => { const n = cnt(k, v); return `<button type="button" class="${F[k] === v ? "on" : n ? "" : "none"}" data-f="${k}" data-v="${esc(v)}" aria-pressed="${F[k] === v}" title="${n} 套">${esc(t)}</button>`; }).join("")}</div></div>`;
    const has = (arr, get) => arr.filter((v) => PAPERS.some((p) => get(p) === v || (Array.isArray(get(p)) && get(p).includes(v)))).map((v) => [v, v]);
    const ext = [F.type, F.district, F.year].filter(Boolean).length;
    return gradeRow + rowF("subject", "学科", has(SUBJECTS, (p) => p.subject)) + rowF("type", "考试", Q.KINDS, 1) + rowF("district", "地区", has(DISTRICTS, (p) => info(p).ds).map(([v]) => [v, DNAME[v] || v]), 1) + rowF("year", "年份", years, 1)
      + `<button type="button" class="btn-link f-more only-m" data-fmore>${E.ICO.chev}考试、地区、年份${ext ? `（已选 ${ext}）` : ""}</button>`;
  }
  function going() {
    const l = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(KEY.prog)) { const p = D.get(k.slice(KEY.prog.length)), g = load(k, null); if (p && g && !g.submitted && g.answeredCount > 0) l.push([p, g]); } }
    return l.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0)).slice(0, 3);
  }
  const pad2 = (n) => String(n).padStart(2, "0");
  const WEEK_ZH = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  function fmtShortTime(ts) {
    if (!ts) return "";
    const d = new Date(ts), now = new Date();
    const hm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) return `今天 ${hm}`;
    const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (d.getFullYear() === yest.getFullYear() && d.getMonth() === yest.getMonth() && d.getDate() === yest.getDate()) return `昨天 ${hm}`;
    return d.getFullYear() === now.getFullYear() ? `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${hm}` : `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${hm}`;
  }
  function fmtFullDateTime(ts) {
    if (!ts) return "未记录时间";
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function dayKeyOf(ts) {
    if (!ts) return "0000-00-00";
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function dayLabelOf(key) {
    if (key === "0000-00-00") return "更早";
    const [y, m, dd] = key.split("-").map(Number);
    const d = new Date(y, m - 1, dd), now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((today - d) / 86400000);
    const pre = diffDays === 0 ? "今天，" : diffDays === 1 ? "昨天，" : diffDays === 2 ? "前天，" : "";
    return `${pre}${y === today.getFullYear() ? "" : `${y} 年 `}${m} 月 ${dd} 日，${WEEK_ZH[d.getDay()]}`;
  }
  function collectHistory() {
    const list = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(KEY.prog)) continue;
      const pid = k.slice(KEY.prog.length), p = D.get(pid), g = load(k, null);
      if (!p || !started(g)) continue;
      const m = info(p);
      list.push({
        uid: `live:${pid}`,
        kind: "paper",
        archived: false,
        paperId: pid,
        paper: p,
        title: m.title,
        subject: p.subject || "",
        grade: p.grade || "",
        district: p.district || "",
        answeredCount: g.answeredCount || 0,
        totalCount: g.totalCount || (p.n ? p.n[0] : 0),
        gradableCount: g.gradableCount,
        correctCount: g.correctCount || 0,
        elapsedSec: g.elapsedSec || 0,
        submitted: Boolean(g.submitted),
        updatedAt: Number(g.updatedAt) || 0
      });
    }
    const logs = E.getHistoryLog ? E.getHistoryLog() : [];
    logs.forEach((it) => {
      if (!it) return;
      if (it.kind === "virtual") {
        list.push({
          uid: `log:${it.id}`,
          logId: it.id,
          kind: "virtual",
          archived: false,
          paperId: "",
          title: it.title || "专项练习",
          subject: it.subject || "",
          grade: it.grade || "",
          district: "",
          answeredCount: it.answeredCount || 0,
          totalCount: it.totalCount || 0,
          gradableCount: it.gradableCount,
          correctCount: it.correctCount || 0,
          elapsedSec: it.elapsedSec || 0,
          submitted: Boolean(it.submitted),
          updatedAt: Number(it.updatedAt) || 0,
          items: Array.isArray(it.items) ? it.items : []
        });
      } else if (it.paperId) {
        const p = D.get(it.paperId);
        if (!p) return;
        const m = info(p);
        list.push({
          uid: `log:${it.id}`,
          logId: it.id,
          kind: "paper",
          archived: true,
          paperId: it.paperId,
          paper: p,
          title: m.title,
          subject: p.subject || "",
          grade: p.grade || "",
          district: p.district || "",
          answeredCount: it.answeredCount || 0,
          totalCount: it.totalCount || (p.n ? p.n[0] : 0),
          gradableCount: it.gradableCount,
          correctCount: it.correctCount || 0,
          elapsedSec: it.elapsedSec || 0,
          submitted: Boolean(it.submitted),
          updatedAt: Number(it.updatedAt) || 0
        });
      }
    });
    return list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  const CLOCK_ICO = '<svg class="i" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></svg>';
  function drawPapers() {
    const g = going();
    const histAll = collectHistory();
    const cards = g.length
      ? g.map(([p, x]) => {
          const tStr = fmtShortTime(x.updatedAt);
          const ratio = x.totalCount ? Math.min(100, Math.round((x.answeredCount / x.totalCount) * 100)) : 0;
          return `<a href="#/p/${esc(p.id)}"><b>${esc(info(p).title)}</b><div class="x-track"><i style="width:${ratio}%"></i></div><span>做到 ${x.answeredCount}/${x.totalCount} 题${tStr ? `，${esc(tStr)}` : ""}<em>继续</em></span></a>`;
        })
      : histAll.slice(0, 3).map((it) => {
          const tStr = fmtShortTime(it.updatedAt);
          const ratio = it.totalCount ? Math.min(100, Math.round((it.answeredCount / it.totalCount) * 100)) : 100;
          const acc = pct(it);
          const lbl = it.submitted ? (acc === null ? "做完了" : `正确率 ${acc}%`) : `做到 ${it.answeredCount}/${it.totalCount} 题`;
          const href = it.kind === "paper" ? `#/p/${esc(it.paperId)}` : "#/history";
          return `<a href="${href}"><b>${esc(it.title)}</b><div class="x-track"><i style="width:${ratio}%"></i></div><span>${esc(lbl)}${tStr ? `，${esc(tStr)}` : ""}<em>${it.kind === "paper" ? (it.submitted ? "看解析" : "继续") : "查看"}</em></span></a>`;
        });

    view.innerHTML = `<h1 class="sr">济南初中真题</h1>
      <div class="search">${SEARCH}<input type="search" id="q" value="${esc(F.q)}" placeholder="搜试卷，比如：历下 八下 物理 期中" autocomplete="off" enterkeyhint="search" aria-label="搜索试卷" /><button type="button" class="x-ic ${F.q ? "" : "hidden"}" data-clearq aria-label="清空搜索">${E.ICO.x}</button></div>
      <div class="filters" id="filters">${filterHTML()}</div>
      ${histAll.length ? `<section id="going"><div class="sec-h-row"><h2 class="sec-h">${g.length ? "接着做" : "最近做过"}</h2><a class="sec-more-link" href="#/history">全部做题历史</a></div><div class="cont cont-n-${cards.length}">${cards.join("")}</div></section>` : ""}
      <div id="list">${listHTML()}</div>`;
  }

  // ==================== 做题历史（#/history）：按天排，一行一份 ====================
  const H = { status: "", subject: "", q: "", n: 50 };
  function drawHistory() {
    const all = collectHistory();
    const goingCnt = all.filter((x) => !x.submitted && !x.archived).length;
    const doneCnt = all.filter((x) => x.submitted).length;
    const virtCnt = all.filter((x) => x.kind === "virtual").length;
    const subs = [...new Set(all.map((x) => x.subject).filter(Boolean))].sort((a, b) => {
      const ia = SUBJECTS.indexOf(a), ib = SUBJECTS.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const kw = H.q.trim().toLowerCase();
    const filtered = all.filter((it) => {
      if (H.status === "going" && (it.submitted || it.archived)) return false;
      if (H.status === "done" && !it.submitted) return false;
      if (H.status === "virtual" && it.kind !== "virtual") return false;
      if (H.subject && it.subject !== H.subject) return false;
      if (kw) {
        const hay = `${it.title} ${it.subject} ${it.grade} ${it.district} ${fmtFullDateTime(it.updatedAt)} ${dayLabelOf(dayKeyOf(it.updatedAt))}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const shown = filtered.slice(0, H.n);
    const groups = [];
    shown.forEach((it) => {
      const dk = dayKeyOf(it.updatedAt);
      if (!groups.length || groups[groups.length - 1].key !== dk) groups.push({ key: dk, items: [] });
      groups[groups.length - 1].items.push(it);
    });
    const hasFilter = Boolean(H.status || H.subject || H.q.trim());

    const rowHTML = (it) => {
      const acc = pct(it);
      const d = it.updatedAt ? new Date(it.updatedAt) : null, min = it.elapsedSec ? Math.max(1, Math.round(it.elapsedSec / 60)) : 0, paper = it.kind === "paper";
      const st = it.submitted ? (acc === null ? "做完了" : `正确率 ${acc}%`) : `做到 ${it.answeredCount}/${it.totalCount} 题`;
      return `<li><time>${d ? `${pad2(d.getHours())}:${pad2(d.getMinutes())}` : ""}</time><div><h3>${paper ? `<a href="#/p/${esc(it.paperId)}">${esc(it.title)}</a>` : `<button type="button" data-h-replay="${esc(it.logId)}">${esc(it.title)}</button>`}</h3><p>${paper ? "" : "练习，"}${st}${min ? `，用了 ${min} 分钟` : ""}${it.archived ? "，重做以前的一次" : ""}</p></div>
        <div class="hs-act">${paper ? `<a class="btn" href="#/p/${esc(it.paperId)}">${it.submitted ? "看解析" : "继续做"}</a><button type="button" class="btn" data-h-redo="${esc(it.paperId)}">重做</button>` : `<button type="button" class="btn" data-h-replay="${esc(it.logId)}">再做一次</button>`}${it.logId ? `<button type="button" class="x-ic" data-h-del="${esc(it.logId)}" title="删除这一条" aria-label="删除这一条">${E.ICO.x}</button>` : ""}</div></li>`;
    };
    const opt = (k, v, t) => `<button type="button" class="${H[k] === v ? "on" : ""}" data-h="${k}" data-v="${esc(v)}">${esc(t)}</button>`;
    view.innerHTML = `<div class="xf-h"><h1>做题历史</h1><p>${all.length ? `做过 ${all.length} 次，其中 ${doneCnt} 次做完了，${goingCnt} 次做到一半。` : "做过的试卷和练习都会记在这里。"}</p></div>
      ${all.length ? `<div class="search">${SEARCH}<input type="search" id="hSearch" value="${esc(H.q)}" placeholder="找一份，比如：物理 历下" autocomplete="off" aria-label="找做过的卷子" /><button type="button" class="x-ic ${H.q ? "" : "hidden"}" data-h-clearq aria-label="清空">${E.ICO.x}</button></div>
      <div class="filters"><div class="frow"><span>哪些</span><div class="fopts" role="group" aria-label="哪些">${opt("status", "", "全部")}${opt("status", "going", "做到一半的")}${opt("status", "done", "做完的")}${virtCnt ? opt("status", "virtual", "练习") : ""}</div></div>
        ${subs.length > 1 ? `<div class="frow"><span>学科</span><div class="fopts" role="group" aria-label="学科">${opt("subject", "", "全部")}${subs.map((x) => opt("subject", x, x)).join("")}</div></div>` : ""}</div>
      ${groups.length ? `<div class="panel xf-sheet hs">${groups.map((g) => `<section><h2>${esc(dayLabelOf(g.key))}</h2><ul>${g.items.map(rowHTML).join("")}</ul></section>`).join("")}</div>${filtered.length > H.n ? '<div class="more"><button type="button" class="btn btn-lg" data-h-more>再看一些</button></div>' : ""}`
        : `<div class="empty"><h3>没有这样的记录</h3><p>换个词，或者换个学科看看。</p>${hasFilter ? '<button type="button" class="btn btn-primary" data-h-reset>看全部</button>' : ""}</div>`}`
      : '<div class="panel empty"><h3>还没有记录</h3><p>选一套卷子做起来，下次从这里接着做。</p><a class="btn btn-primary" href="#/">去选试卷</a></div>'}`;
  }
  const refreshList = (filters) => { const l = $("#list"); if (!l) return; if (filters !== false) { const f = $("#filters"), pos = [...f.querySelectorAll(".fopts")].map((x) => x.scrollLeft); f.innerHTML = filterHTML(); f.querySelectorAll(".fopts").forEach((x, i) => { x.scrollLeft = pos[i]; }); } l.innerHTML = listHTML(); };

  // ==================== 专项练习 ====================
  let bank = null;
  const baseNum = (n) => String(n).match(/^\d+/)?.[0] || String(n);
  // 把若干道题组成一份临时练习卷。want：[{ paperId, secId, num }]；num 为空表示整篇（英语阅读、完形等）
  async function buildVirtual(title, want, opt) {
    const ids = [...new Set(want.map((w) => w.paperId))];
    await Promise.all(ids.map((id) => D.load(id).catch(() => null)));
    const secs = [], loose = {}, used = new Set();
    let no = 0;
    const clone = (p, s, q) => {
      no += 1;
      const c = Object.assign({}, q, { num: String(no), from: { paperId: p.id, secId: s.id, num: q.num, title: p.shortTitle || p.title, secTitle: s.title } });
      const v = C.getQuestionVisualId(p, s, q), a = C.getAnswerVisualId(p, s, q), o = C.getOptionVisualMap(p, s, q);
      if (v) c.imageId = v; if (a) c.answerVisual = a; if (o) c._optionVisuals = o;
      return c;
    };
    want.forEach((w) => {
      const p = D.get(w.paperId), s = p && (p.sections || []).find((x) => x.id === w.secId);
      if (!s) return;
      const whole = s.passage || s.optionBank || C.getSectionVisualId(p, s) || w.num === "" || p.subject === "英语";
      const qs = (s.questions || []).filter((q) => String(q.answer || "").trim());
      if (whole) {
        const k = `${p.id}|${s.id}`;
        if (used.has(k)) return; used.add(k);
        const pick = opt && opt.only ? qs.filter((q) => want.some((x) => x.paperId === p.id && x.secId === s.id && String(x.num) === String(q.num))) : qs;
        if (!pick.length) return;
        const map = {}, qq = pick.map((q) => { const c = clone(p, s, q); map[String(q.num)] = c.num; return c; });
        const re = (t) => (typeof t === "string" ? t.replace(/_{2,}(\d+)_{2,}/g, (m, n) => (map[n] ? `__${map[n]}__` : opt && opt.only ? "______" : m)).replace(/\((\d+)\)(\s*_{3,})/g, (m, n, r) => (map[n] ? `(${map[n]})${r}` : m)).replace(/(^|\s)(\d+)\.(\s*_{3,})/g, (m, a, n, r) => (map[n] ? `${a}${map[n]}.${r}` : m)) : t);
        secs.push(Object.assign({}, s, { id: `v${secs.length}`, title: C.getShortSectionTitle(s.title), instruction: "", questions: qq, passage: re(s.passage), visualId: C.getSectionVisualId(p, s) || undefined, translation: opt && opt.only && Object.keys(map).length < qs.length ? null : (s.translation || []).map((x) => Object.assign({}, x, { en: String(x.en || "").replace(/\[\[(\d+)\|/g, (m, n) => (map[n] ? `[[${map[n]}|` : m)) })), handout: null, fromPaper: { paperId: p.id, secId: s.id, title: p.shortTitle || p.title, secTitle: s.title } }));
        return;
      }
      // 理科大题的 (1)(2)(3) 小问要连着题干一起出
      const b = baseNum(w.num), fam = qs.filter((q) => baseNum(q.num) === b), k = `${p.id}|${s.id}|${b}`;
      if (used.has(k) || !fam.length) return; used.add(k);
      const type = T.isSubjective(p, s, fam[0]) ? "solve" : s.type;
      const box = (loose[type] = loose[type] || { type: s.type, l: [] });
      fam.forEach((q) => box.l.push([p, s, q]));
    });
    const NAME = { mcq: "选择题", multi_mcq: "多选题", fill: "填空题", solve: "解答题" };
    ["mcq", "multi_mcq", "fill", "solve", ...Object.keys(loose).filter((x) => !NAME[x])].forEach((t) => {
      if (!loose[t]) return;
      secs.push({ id: `v${secs.length}`, title: NAME[t] || "练习", type: loose[t].type, questions: loose[t].l.map(([p, s, q]) => clone(p, s, q)) });
    });
    if (!secs.length) return null;
    const first = D.get(want[0].paperId);
    return { id: "practice", virtual: true, title, shortTitle: title, subject: first.subject, grade: first.grade, sections: secs, _normalized: true };
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let virtual = null;
  async function startPractice({ subject, grade, topic, exclude, size }) {
    try { bank = bank || (await D.bank()); } catch { UI.toast("练习目录没有加载出来，请检查网络"); return; }
    const all = bank.r.filter((r) => { const p = D.get(bank.p[r[0]]); return p && p.subject === subject && bank.t[r[3]] === topic && p.id !== exclude; });
    const same = all.filter((r) => D.get(bank.p[r[0]]).grade === grade);
    const pool = same.length >= 5 || subject === "英语" && same.length ? same : all;
    if (!pool.length) { UI.toast("没有同类的题了"); return; }
    const seen = new Set(load("quancheng_practice_seen_v1", []));
    const id = (r) => `${bank.p[r[0]]}|${r[1]}|${r[2]}`;
    const done = {}; const isDone = (r) => { const p = bank.p[r[0]]; if (!(p in done)) { const g = progOf(p); done[p] = Boolean(g && g.submitted); } return done[p] || seen.has(id(r)); };
    const fresh = shuffle(pool.filter((r) => !isDone(r))), rest = shuffle(pool.filter(isDone));
    const want = [...fresh, ...rest].slice(0, subject === "英语" ? (topic === "阅读理解" ? 2 : 1) : size || 10);
    save("quancheng_practice_seen_v1", [...new Set([...want.map(id), ...seen])].slice(0, 3000));
    const slow = setTimeout(() => UI.toast("正在抽题"), 600);
    virtual = await buildVirtual(topic, want.map((r) => ({ paperId: bank.p[r[0]], secId: r[1], num: r[2] })));
    clearTimeout(slow);
    if (!virtual) { UI.toast("题目没有加载出来，请检查网络后再试"); return; }
    if (location.hash === "#/do") E.openVirtual(virtual); else go("#/do");
  }
  async function startCustomPractice(title, rows, size) {
    if (!Array.isArray(rows) || !rows.length) { UI.toast("这样选没有题"); return; }
    const seen = new Set(load("quancheng_practice_seen_v1", []));
    const keyOf = (r) => `${r.paperId}|${r.secId}|${r.num}`;
    const done = {};
    const isDone = (r) => {
      if (!(r.paperId in done)) { const g = progOf(r.paperId); done[r.paperId] = Boolean(g && g.submitted); }
      return done[r.paperId] || seen.has(keyOf(r));
    };
    const fresh = shuffle(rows.filter((r) => !isDone(r))), rest = shuffle(rows.filter(isDone));
    const want = [...fresh, ...rest].slice(0, size || 10);
    save("quancheng_practice_seen_v1", [...new Set([...want.map(keyOf), ...seen])].slice(0, 3000));
    const slow = setTimeout(() => UI.toast("正在抽题"), 600);
    virtual = await buildVirtual(title || "知识点专项真题", want.map((r) => ({ paperId: r.paperId, secId: r.secId, num: r.num })));
    clearTimeout(slow);
    if (!virtual) { UI.toast("题目没有加载出来，请检查网络后再试"); return; }
    if (location.hash === "#/do") E.openVirtual(virtual); else go("#/do");
  }
  let freshAt = null;
  // 这道题没做过：没抽到过，所在的试卷也没交过
  const fresh = (r) => { if (!freshAt || freshAt.h !== location.hash || Date.now() - freshAt.t > 2000) freshAt = { h: location.hash, t: Date.now(), seen: new Set(load("quancheng_practice_seen_v1", [])), p: {} }; const f = freshAt; if (!(r.paperId in f.p)) { const g = progOf(r.paperId); f.p[r.paperId] = Boolean(g && g.submitted); } return !f.p[r.paperId] && !f.seen.has(`${r.paperId}|${r.secId}|${r.num}`); };
  window.QCPractice = { start: startPractice, startCustom: startCustomPractice, fresh };

  // ==================== 错题本：隔 1 天、3 天、7 天各再做一次 ====================
  const SRS_DAYS = [1, 3, 7, 15];
  const subRank = (w) => { const i = SUBJECTS.indexOf(w.subject); return i < 0 ? 99 : i; };
  const srsDueAt = (w) => Number(w.nextReviewAt) || ((Number(w.addedAt) || Date.now()) + SRS_DAYS[Math.min(3, Number(w.stage) || 0)] * 86400000);
  const isSrsDue = (w) => !w.ok && Date.now() >= srsDueAt(w);
  const srsLabel = (w) => {
    if (w.ok) return "<span>已掌握</span>";
    const n = Math.ceil((srsDueAt(w) - Date.now()) / 86400000);
    return n <= 0 ? '<span class="is-due">今天复习</span>' : `<span>${n} 天后复习</span>`;
  };
  // 按学科排在一起，同一学科里保持原来的先后
  const wrongList = () => E.getWrongBook().filter((w) => (!W.subject || w.subject === W.subject) && (W.show === "all" || (W.show === "due" ? isSrsDue(w) : (W.show === "ok") === Boolean(w.ok)))).map((w, i) => [w, i]).sort((a, b) => subRank(a[0]) - subRank(b[0]) || a[1] - b[1]).map((x) => x[0]);
  function drawWrong() {
    const all = E.getWrongBook(), todo = all.filter((w) => !w.ok), dueAll = all.filter(isSrsDue), list = wrongList();
    const subs = [...new Set(all.map((w) => w.subject).filter(Boolean))].sort((a, b) => SUBJECTS.indexOf(a) - SUBJECTS.indexOf(b));
    const shown = all.filter((w) => W.show === "all" || (W.show === "due" ? isSrsDue(w) : (W.show === "ok") === Boolean(w.ok))), part = list.slice(0, W.n);
    const groups = [...subs, ""].map((s) => { const g = part.filter((w) => (w.subject || "") === s); return g.length ? `${W.subject ? "" : `<h2 class="sec-h">${esc(s || "其他")}<small>${list.filter((w) => (w.subject || "") === s).length} 题</small></h2>`}<div class="plist">${g.map(wrongCard).join("")}</div>` : ""; }).join("");
    const how = "每道错题隔 1 天、3 天、7 天各再做一次，三次都做对，就算掌握了。";
    if (!all.length) { view.innerHTML = `<div class="xf-h"><h1>错题本</h1><p>${how}</p></div><div class="panel empty"><h3>还没有错题</h3><p>做题时点题目下面的 ✕，这道题就放进来了。</p><a class="btn btn-primary" href="#/">去做试卷</a></div>`; return; }
    const opt = (k, v, t) => `<button type="button" class="${W[k] === v ? "on" : ""}" data-w="${k}" data-v="${esc(v)}">${t}</button>`;
    view.innerHTML = `<div class="xf-h"><h1>错题本</h1><p>${how}</p></div>
      <div class="wb-do">${dueAll.length ? `<button type="button" class="btn btn-primary btn-lg" data-w-srs>今天复习 ${Math.min(20, dueAll.length)} 题</button>` : todo.length ? `<p>今天没有要复习的。</p><button type="button" class="btn" data-w-srs-all>提前复习 ${Math.min(15, todo.length)} 题</button>` : "<p>错题都掌握了。</p>"}<a class="btn-link" href="#/study/weak${W.subject ? `?s=${encodeURIComponent(W.subject)}` : ""}">看薄弱点</a></div>
      <div class="filters"><div class="frow"><span>哪些</span><div class="fopts">${opt("show", "todo", `没掌握 <i>${todo.length}</i>`)}${opt("show", "due", `今天复习 <i>${dueAll.length}</i>`)}${opt("show", "ok", `已掌握 <i>${all.length - todo.length}</i>`)}${opt("show", "all", "全部")}</div></div>
      ${subs.length > 1 ? `<div class="frow"><span>学科</span><div class="fopts">${opt("subject", "", "全部")}${subs.map((x) => opt("subject", x, `${esc(x)} <i>${shown.filter((w) => w.subject === x).length}</i>`)).join("")}</div></div>` : ""}</div>
      ${list.length ? `<div class="wb-bar"><button type="button" class="btn" data-w-redo>把这里的${list.length > 20 ? "前 20 题" : ` ${list.length} 题`}重做一遍</button><button type="button" class="btn" data-w-doc>下载</button></div>${groups}${list.length > W.n ? '<div class="more"><button type="button" class="btn btn-lg" data-w-more>再看 30 题</button></div>' : ""}
      <div class="more"><button type="button" class="btn-link" data-w-clear>清空错题本</button></div>` : '<div class="empty"><h3>这里没有题</h3><p>换个状态或学科看看。</p></div>'}`;
    fillPics(list.slice(0, W.n));
    if (E.typesetMath) E.typesetMath(view);
  }
  const titleOf = (x) => { const p = D.get(x.paperId); return p ? info(p).title : x.paperTitle || ""; };
  function wrongCard(w) {
    const open = W.open.has(w.id), o = w.options || [];
    const rt = (t) => E.renderRichText(t, w.subject);
    return `<article class="wb" data-wid="${esc(w.id)}"><div class="wb-h" data-subject="${esc(w.subject || "")}">${w.topic ? `<b>${esc(w.topic)}</b>` : ""}<a href="#/p/${esc(w.paperId)}/${esc(w.secId)}/${encodeURIComponent(w.qNum)}">${esc(titleOf(w))} 第 ${esc(w.qNum)} 题</a>${srsLabel(w)}${(w.wrongCount || 1) > 1 ? `<span>错过 ${w.wrongCount} 次</span>` : ""}</div>
      <div class="x-stem ${open ? "" : "clamp"}">${rt(w.stem || "")}</div><div class="wpic" data-pic="${esc(w.visualId || "")}"></div>
      ${o.length ? `<div class="wb-opts">${o.map((x) => `<span>${rt(x)}</span>`).join("")}</div>` : ""}
      ${open ? E.renderAnswerFor(w.paperId, w.secId, w.qNum) || `<div class="x-ana"><div class="x-ans"><span>答案</span><strong>${rt(String(w.answer || "").split("|")[0])}</strong></div>${w.analysis ? `<div class="x-para"><p>${rt(w.analysis)}</p></div>` : ""}</div>` : ""}
      ${open && w.userWrongAnswer ? `<p class="wb-mine">上次作答：${esc(w.userWrongAnswer)}</p>` : ""}
      <div class="wb-a"><button type="button" class="x-link ${open ? "on" : ""}" data-w-open="${esc(w.id)}">${open ? "收起答案" : "看答案"}${E.ICO.chev}</button><a class="x-link" href="#/p/${esc(w.paperId)}/${esc(w.secId)}/${encodeURIComponent(w.qNum)}">回到原卷</a><button type="button" class="x-link is-q" data-w-ok="${esc(w.id)}">${w.ok ? "改成没掌握" : "已经掌握了"}</button><button type="button" class="x-link is-q" data-w-del="${esc(w.id)}">删除</button></div></article>`;
  }
  const picW = (h) => { const m = h.match(/<img[^>]*?width="(\d+)"/); return m ? Math.min(420, Math.max(150, Math.round(+m[1] / 1.4))) : 360; };
  async function fillPics(items) {
    for (const w of items) {
      if (!w.visualId) continue;
      if (!E.getIllustrationSVG(w.visualId)) await D.load(w.paperId).catch(() => null);
      const box = document.querySelector(`[data-wid="${CSS.escape(w.id)}"] .wpic`);
      const h = E.getIllustrationSVG(w.visualId);
      if (box && h && !box.firstChild) box.innerHTML = `<div class="x-fig" style="width:min(100%,${picW(h)}px)" data-wzoom="${esc(w.visualId)}"><div class="x-fig-in">${h}</div></div>`;
    }
  }

  // ==================== 收藏：收藏的题、收藏的试卷 ====================
  const fmtFavDate = (ts) => {
    if (!ts) return "";
    const d = new Date(ts);
    return `${d.getMonth() + 1}月${d.getDate()}日收藏`;
  };
  const favQList = () => {
    const kw = FV.q.trim().toLowerCase();
    return E.getFavQuestions().filter((it) => {
      if (FV.subject && it.subject !== FV.subject) return false;
      if (FV.grade && it.grade !== FV.grade) return false;
      if (kw) {
        const hay = `${it.stem || ""} ${it.topic || ""} ${it.paperTitle || ""} ${it.subject || ""} ${it.grade || ""} ${it.note || ""} ${it.qNum || ""}`.toLowerCase();
        if (!kw.split(/\s+/).every((tk) => hay.includes(tk))) return false;
      }
      return true;
    }).map((it, i) => [it, i]).sort((a, b) => subRank(a[0]) - subRank(b[0]) || a[1] - b[1]).map((x) => x[0]);
  };
  function favCard(it) {
    const open = FV.open.has(it.id), o = it.options || [], ov = it.optionVisuals || null;
    const rt = (t) => E.renderRichText(t, it.subject);
    const inWrong = E.isIdInWrongBook(it.id);
    return `<article class="wb fv-card" data-fid="${esc(it.id)}">
      <div class="wb-h" data-subject="${esc(it.subject || "")}">
        ${it.topic ? `<b>${esc(it.topic)}</b>` : ""}
        <a href="#/p/${esc(it.paperId)}/${esc(it.secId)}/${encodeURIComponent(it.qNum)}">${esc(titleOf(it))} 第 ${esc(it.qNum)} 题</a>
        ${it.addedAt ? `<span>${fmtFavDate(it.addedAt)}</span>` : ""}
      </div>
      <div class="x-stem ${open ? "" : "clamp"}">${rt(it.stem || "")}</div>
      <div class="wpic" data-pic="${esc(it.visualId || "")}"></div>
      ${o.length ? `<div class="wb-opts">${o.map((x) => { const l = C.getOptionLetter(x), vid = ov && ov[l]; return `<span>${rt(x)}${vid ? `<span class="fv-opt-pic" data-opic="${esc(vid)}"></span>` : ""}</span>`; }).join("")}</div>` : ""}
      ${it.note ? `<div class="fv-note"><b>笔记</b><span>${esc(it.note)}</span></div>` : ""}
      ${open ? E.renderAnswerFor(it.paperId, it.secId, it.qNum) || `<div class="x-ana"><div class="x-ans"><span>答案</span><strong>${rt(String(it.answer || "").split("|")[0])}</strong></div>${it.analysis ? `<div class="x-para"><p>${rt(it.analysis)}</p></div>` : ""}</div>` : ""}
      <div class="wb-a">
        <button type="button" class="x-link ${open ? "on" : ""}" data-fv-open="${esc(it.id)}">${open ? "收起答案" : "看答案"}${E.ICO.chev}</button>
        <a class="x-link" href="#/p/${esc(it.paperId)}/${esc(it.secId)}/${encodeURIComponent(it.qNum)}">回到原卷</a>
        <button type="button" class="x-link is-q" data-fv-note="${esc(it.id)}">${it.note ? "改笔记" : "写笔记"}</button>
        <button type="button" class="x-link is-q" data-fv-wrong="${esc(it.id)}">${inWrong ? "从错题本拿掉" : "放进错题本"}</button>
        <button type="button" class="x-link is-q" data-fv-unstar="${esc(it.id)}">取消收藏</button>
      </div>
    </article>`;
  }
  async function fillFavPics(items) {
    for (const it of items) {
      const ov = it.optionVisuals && typeof it.optionVisuals === "object" ? it.optionVisuals : null;
      const needPaper = (it.visualId && !E.getIllustrationSVG(it.visualId)) || (ov && Object.values(ov).some((v) => v && !E.getIllustrationSVG(v)));
      if (needPaper) await D.load(it.paperId).catch(() => null);
      const card = document.querySelector(`[data-fid="${CSS.escape(it.id)}"]`);
      if (!card) continue;
      if (it.visualId) {
        const box = card.querySelector(".wpic");
        const h = E.getIllustrationSVG(it.visualId);
        if (box && h && !box.firstChild) box.innerHTML = `<div class="x-fig" style="width:min(100%,${picW(h)}px)" data-wzoom="${esc(it.visualId)}"><div class="x-fig-in">${h}</div></div>`;
      }
      if (ov) {
        card.querySelectorAll("[data-opic]").forEach((el) => {
          if (el.firstChild) return;
          const h = E.getIllustrationSVG(el.dataset.opic);
          if (h) el.innerHTML = `<span class="x-fig-in" data-wzoom="${esc(el.dataset.opic)}">${h}</span>`;
        });
      }
    }
  }
  function drawFav() {
    const allQ = E.getFavQuestions();
    const favPapers = [...favs].map(D.get).filter(Boolean).sort((a, b) => info(b).month - info(a).month);
    const list = favQList();
    const subs = [...new Set(allQ.map((x) => x.subject).filter(Boolean))].sort((a, b) => SUBJECTS.indexOf(a) - SUBJECTS.indexOf(b));
    const grades = [...new Set(allQ.map((x) => x.grade).filter(Boolean))].sort((a, b) => GRADES.indexOf(a) - GRADES.indexOf(b));
    const tab = (k, t, n) => `<a href="#/fav" data-fv-tab="${k}"${FV.tab === k ? ' class="on" aria-current="page"' : ""}>${t}${n ? ` ${n}` : ""}</a>`;
    const head = (p) => `<nav class="xf-nav" aria-label="收藏">${tab("q", "收藏的题", allQ.length)}${tab("p", "收藏的试卷", favPapers.length)}</nav><div class="xf-h"><h1>${FV.tab === "p" ? "收藏的试卷" : "收藏的题"}</h1><p>${p}</p></div>`;
    if (FV.tab === "p") { view.innerHTML = head("在试卷旁边点星星，就放进来了。") + (favPapers.length ? `<ul class="plist">${favPapers.map(row).join("")}</ul>` : '<div class="panel empty"><h3>还没有收藏试卷</h3><p>想留着以后做的卷子，点一下旁边的星星。</p><a class="btn btn-primary" href="#/">去看试卷</a></div>'); return; }
    if (!allQ.length) { view.innerHTML = head("做题时点题目下面的星星，就放进来了。") + '<div class="panel empty"><h3>还没有收藏题目</h3><p>好题、难题、想再看一遍的题，都可以收藏，还能写笔记。</p><a class="btn btn-primary" href="#/">去做试卷</a></div>'; return; }

    const part = list.slice(0, FV.n);
    const groups = [...subs, ""].map((s) => {
      const g = part.filter((it) => (it.subject || "") === s);
      return g.length ? `${FV.subject ? "" : `<h2 class="sec-h">${esc(s || "其他")}<small>${list.filter((it) => (it.subject || "") === s).length} 题</small></h2>`}<div class="plist">${g.map(favCard).join("")}</div>` : "";
    }).join("");

    const opt = (k, v, t) => `<button type="button" class="${FV[k] === v ? "on" : ""}" data-fv="${k}" data-v="${esc(v)}">${t}</button>`;
    view.innerHTML = `${head("每道题都可以写笔记，也可以挑出来重做。")}
      <div class="search fv-search">${SEARCH}<input type="search" id="fvSearch" value="${esc(FV.q)}" placeholder="找收藏的题，比如：二次函数" autocomplete="off" aria-label="找收藏的题" /><button type="button" class="x-ic ${FV.q ? "" : "hidden"}" data-fv-clearq aria-label="清空">${E.ICO.x}</button></div>
      <div class="filters">
        ${subs.length > 1 ? `<div class="frow"><span>学科</span><div class="fopts">${opt("subject", "", "全部")}${subs.map((x) => opt("subject", x, `${esc(x)} <i>${allQ.filter((q) => q.subject === x).length}</i>`)).join("")}</div></div>` : ""}
        ${grades.length > 1 ? `<div class="frow"><span>年级</span><div class="fopts">${opt("grade", "", "全部")}${grades.map((x) => opt("grade", x, `${esc(x)} <i>${allQ.filter((q) => q.grade === x).length}</i>`)).join("")}</div></div>` : ""}
      </div>
      ${list.length ? `<div class="wb-bar"><button type="button" class="btn" data-fv-redo>把这里的${list.length > 20 ? "前 20 题" : ` ${list.length} 题`}重做一遍</button><button type="button" class="btn" data-fv-doc>下载</button></div>${groups}${list.length > FV.n ? '<div class="more"><button type="button" class="btn btn-lg" data-fv-more>再看 30 题</button></div>' : ""}
      <div class="more"><button type="button" class="btn-link" data-fv-clear>清空收藏的题</button></div>` : '<div class="empty"><h3>没有这样的题</h3><p>换个词，或者换个学科看看。</p><button type="button" class="btn btn-primary" data-fv-reset>清空筛选</button></div>'}`;
    fillFavPics(part);
    if (E.typesetMath) E.typesetMath(view);
  }

  // ==================== 我的 ====================
  const backupKeys = () => { const l = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("quancheng_") && k !== KEY.old) l.push(k); } return l; };
  function backup() {
    const o = {}; backupKeys().forEach((k) => { o[k] = localStorage.getItem(k); });
    const a = document.createElement("a"), d = new Date();
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "quancheng", v: 1, at: d.toISOString(), data: o })], { type: "application/json" }));
    a.download = `济南本地题库备份-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    UI.toast("备份已下载");
  }
  function restore() {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = async () => {
      let b = null;
      try { b = JSON.parse(await inp.files[0].text()); } catch { /* 下面统一提示 */ }
      const ks = b && b.app === "quancheng" && b.data ? Object.keys(b.data).filter((k) => k.startsWith("quancheng_") && typeof b.data[k] === "string") : [];
      if (!ks.length) { UI.toast("这不是济南本地题库的备份文件"); return; }
      const n = ks.filter((k) => k.startsWith(KEY.prog)).length;
      if (!(await UI.confirm({ title: "导入这份备份？", body: `备份时间 ${String(b.at || "").slice(0, 10)}，有 ${n} 套试卷的作答记录。同一套试卷，以及错题本、单词本和收藏，会换成备份里的内容。`, ok: "导入", cancel: "取消" }))) return;
      try { ks.forEach((k) => localStorage.setItem(k, b.data[k])); } catch { UI.toast("存储空间不够，没有全部导入"); return; }
      location.reload();
    };
    inp.click();
  }

  // ==================== 导航与网址 ====================
  const NAV = [
    ["#/", "试卷", "试卷", '<path d="M6 3.5h8.5L19 8v12.5H6zM14 3.5V8.5h5M9 12.5h7M9 16.5h5"/>'],
    ["#/knowledge", "知识点", "知识点", '<path d="M4 19h4v-4h4v-4h4V7h4M4 19V5"/>'],
    ["#/zujuan", "智能组卷", "智能组卷", '<path d="M9 5h10M9 10h10M9 15h6M5 5h.01M5 10h.01M5 15h.01M17 16v6M14 19h6"/>'],
    ["#/study", "飞速进步", "飞速进步", '<path d="M4 17l5.5-5.5 3.5 3.5L20 7.5M14.5 7.5H20V13"/>'],
    ["#/schools", "济南学府", "济南学府", '<path d="M3 9.5L12 5l9 4.5-9 4.5-9-4.5zM6 11.5V17c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5"/>'],
    ["#/zongping", "推荐生", "推荐生", '<circle cx="12" cy="9" r="5.2"/><path d="M9.2 13.5L7.8 21l4.2-2.2L16.2 21l-1.4-7.5"/>'],
    ["#/xsc", "小升初", "小升初", '<path d="M4 18V8l8-4 8 4v10M9 18v-5h6v5"/>'],
    ["#/wrong", "错题本", "错题本", '<path d="M5 4.5h14v15.5H5zM9.5 9.5l5 5M14.5 9.5l-5 5"/>'],
    ["#/fav", "收藏", "收藏", '<path d="M12 3.8l2.5 5.1 5.6.8-4.1 4 .96 5.6L12 16.6l-4.96 2.7.96-5.6-4.1-4 5.6-.8z"/>'],
    ["#/vocab", "单词本", "单词本", '<path d="M6 4h12.5v13.5H7.5A1.5 1.5 0 0 0 6 19zM6 19a1.5 1.5 0 0 0 1.5 1.5h11v-3M10 8h5"/>'],
    ["#/countdown", "考试倒计时", "倒计时", '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.6 1.6M9.5 2.8h5"/>'],
    ["#/me", "我的", "我的", '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-3.8 3.700-5.700 7.5-5.700s6.700 1.900 7.5 5.700"/>']
  ];
  // 手机屏幕窄：这 6 个收进底栏的“更多”里
  const IN_MORE = ["#/zujuan", "#/schools", "#/zongping", "#/xsc", "#/wrong", "#/fav"];
  let base = "#/";
  function drawNav() {
    const w = E.getWrongBook().filter((x) => !x.ok).length, fq = E.getFavQuestions().length + favs.size, v = window.QuanchengVocab ? window.QuanchengVocab.count() : 0, z = window.QCZujuan ? window.QCZujuan.count() : 0;
    const activeBase = base === "#/history" ? "#/" : base;
    $("#nav").innerHTML = NAV.map(([h, t, mt, d]) => { const n = h === "#/wrong" ? w : h === "#/fav" ? fq : h === "#/vocab" ? v : h === "#/zujuan" ? z : 0, cd = h === "#/countdown" && window.QCCountdown ? window.QCCountdown.days() : -1; return `<a href="${h}" class="${activeBase === h ? "on" : ""}${IN_MORE.includes(h) ? " is-in" : ""}"${IN_MORE.includes(h) ? ` style="--n:${IN_MORE.length - 1 - IN_MORE.indexOf(h)}"` : ""}${activeBase === h ? ' aria-current="page"' : ""}>${svg(d, 23)}<span class="nav-d">${t}</span><span class="nav-m">${mt}</span>${n ? `<i>${n > 999 ? "999+" : n}</i>` : cd >= 0 ? `<i class="is-d">${cd ? `${cd}<span class="nav-d"> 天</span>` : "今"}</i>` : ""}</a>`; }).join("") + `<button type="button" class="nav-more${IN_MORE.includes(activeBase) ? " on" : ""}" data-nav-more aria-expanded="false">${svg('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>', 23)}<span>更多</span></button>`;
    $("#nav").classList.remove("open");
    $("#prefChip").innerHTML = `${[me.grade, me.district].filter(Boolean).join(" · ") || "选年级和地区"}${E.ICO.chev}`;
  }
  const navOpen = (on) => { $("#nav").classList.toggle("open", on); $("[data-nav-more]").setAttribute("aria-expanded", String(on)); };
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
  const scrollAt = {};
  let cur = null, internal = 0, pendingVocabReturn = null, vocabAt = "#/vocab";
  function route() {
    const h = location.hash || "#/", parts = h.slice(2).split("?")[0].split("/").map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
    if (cur && !cur.startsWith("#/p/") && !cur.startsWith("#/zongping/p/") && !cur.startsWith("#/xsc/p/") && cur !== "#/do") scrollAt[cur] = window.scrollY;
    const from = cur; cur = h;
    if (parts[0] === "p" && parts[1]) { E.openPaper(parts[1], parts[2] || "", parts[3]); return; }
    if (parts[0] === "zongping" && parts[1] === "p" && parts[2]) {
      base = "#/zongping";
      drawNav();
      if (window.QCZongping && window.QCZongping.openPaper) window.QCZongping.openPaper(parts[2], parts[3] || "", parts[4]);
      return;
    }
    if (parts[0] === "xsc" && parts[1] === "p" && parts[2]) {
      base = "#/xsc";
      drawNav();
      if (window.QCXsc && window.QCXsc.openPaper) window.QCXsc.openPaper(parts[2], parts[3] || "", parts[4]);
      return;
    }
    if (parts[0] === "share" && parts[1]) {
      if (E.getCurrentPaper() || document.body.classList.contains("exam-mode-active")) E.closePaper(true);
      view.classList.remove("hidden"); vocabView.classList.add("hidden");
      view.innerHTML = `<div class="page-t"><div><h1>正在打开分享试卷</h1><p>正在为您还原定制真题与原卷高清配图…</p></div></div><div class="x-load"><i></i></div>`;
      if (window.QCZujuan && window.QCZujuan.openSharedCode) window.QCZujuan.openSharedCode(parts.slice(1).join("/"));
      return;
    }
    if (parts[0] === "do") { if (virtual) { E.openVirtual(virtual); return; } history.replaceState(null, "", "#/knowledge"); cur = "#/knowledge"; parts[0] = "knowledge"; }
    if (parts[0] === "practice") { const q = new URLSearchParams(h.split("?")[1] || ""); const to = `#/knowledge${q.get("s") ? "/" + encodeURIComponent(q.get("s")) : ""}`; history.replaceState(null, "", to); route(); return; }
    if (parts[0] === "study" && parts[1] === "countdown") { history.replaceState(null, "", "#/countdown"); route(); return; }
    if (E.getCurrentPaper() || document.body.classList.contains("exam-mode-active")) E.closePaper(true);
    base = { history: "#/history", knowledge: "#/knowledge", countdown: "#/countdown", zujuan: "#/zujuan", schools: "#/schools", zongping: "#/zongping", xsc: "#/xsc", study: "#/study", wrong: "#/wrong", fav: "#/fav", vocab: "#/vocab", me: "#/me" }[parts[0]] || "#/";
    if (base === "#/" && h.includes("?")) { const q = new URLSearchParams(h.split("?")[1]); [["q", "q"], ["g", "grade"], ["s", "subject"], ["d", "district"], ["t", "type"], ["y", "year"]].forEach(([a, b]) => { F[b] = q.get(a) || ""; }); F.n = PAGE; }
    const voc = base === "#/vocab"; if (voc) vocabAt = h;
    view.classList.toggle("hidden", voc); vocabView.classList.toggle("hidden", !voc);
    drawNav();
    ({ "#/": drawPapers, "#/history": drawHistory, "#/knowledge": () => window.QCKnowledge && window.QCKnowledge.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/countdown": () => window.QCCountdown.render(view), "#/zujuan": () => window.QCZujuan && window.QCZujuan.render(view, h.includes("?") ? h.split("?")[1] : ""), "#/schools": () => window.QCSchools && window.QCSchools.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/zongping": () => window.QCZongping && window.QCZongping.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/xsc": () => window.QCXsc && window.QCXsc.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/study": () => window.QCStudy && window.QCStudy.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/wrong": drawWrong, "#/fav": drawFav, "#/me": () => window.QCMeView.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/vocab": () => window.QCWords.render(vocabView, parts.slice(1)) })[base]();
    const navHit = NAV.find((n) => n[0] === base);
    document.title = base === "#/" ? TITLE : base === "#/history" ? "做题历史 - 济南本地题库" : navHit ? `${navHit[1]} - 济南本地题库` : "备考冲刺与诊断 - 济南本地题库";
    if (base === "#/vocab" && pendingVocabReturn) {
      const vr = pendingVocabReturn;
      pendingVocabReturn = null;
      requestAnimationFrame(() => { if (window.QuanchengVocab && window.QuanchengVocab.returnFromTrace) window.QuanchengVocab.returnFromTrace(vr); });
      return;
    }
    const y = from && (from.startsWith("#/p/") || from.startsWith("#/zongping/p/") || from.startsWith("#/xsc/p/") || from === "#/do" || (base === "#/schools" && !parts[1] && from.startsWith("#/schools/"))) ? scrollAt[h] || 0 : 0;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
  }
  const TITLE = document.title;
  window.addEventListener("hashchange", () => { internal++; route(); });

  window.QuanchengBridge = {
    isPaperFav: (id) => favs.has(String(id)),
    toggleFavPaper: (id) => { id = String(id); const on = !favs.has(id); on ? favs.add(id) : favs.delete(id); save(KEY.fav, [...favs]); drawNav(); UI.toast(on ? "收藏好了" : "取消收藏了"); return on; },
    showToast: UI.toast,
    setView: (v) => go(v === "vocab" ? "#/vocab" : "#/"),
    onExamOpened: (p) => { document.title = `${C.typo(E.cleanPaperTitle(p.title))} - 济南本地题库`; const h = p._xsc ? `#/xsc/p/${p.id}` : p._zongping ? `#/zongping/p/${p.id}` : `#/p/${p.id}`; if (!p.virtual && location.hash !== h && !location.hash.startsWith(h + "/")) { history.pushState(null, "", h); cur = h; internal++; } },
    onExamClosed: () => {}, onProgressChanged: () => {}, onWrongBookChanged: () => drawNav(),
    returnToVocab: (ctx) => {
      internal = 0;
      pendingVocabReturn = ctx || {};
      if (E.getCurrentPaper() || document.body.classList.contains("exam-mode-active")) E.closePaper(true);
      if (location.hash === vocabAt) route();
      else location.hash = vocabAt;
    },
    leaveExam: () => {
      const curP = E.getCurrentPaper();
      if (curP && curP._xsc) {
        go("#/xsc");
        return;
      }
      if (curP && curP._zongping) {
        const backZp = (window.QCZongping && window.QCZongping.backHash && window.QCZongping.backHash()) || "#/zongping/bank";
        go(backZp);
        return;
      }
      if (internal > 0) { internal = 0; const back = base; history.back(); setTimeout(() => { if (/^#\/(p\/|do)/.test(location.hash)) go(back); }, 250); } else go("#/");
    }
  };

  // ==================== 操作 ====================
  let qT = 0, fvT = 0, hT = 0;
  document.addEventListener("input", (e) => {
    if (e.target.id === "q") { F.q = e.target.value; F.n = PAGE; $("[data-clearq]").classList.toggle("hidden", !F.q); clearTimeout(qT); qT = setTimeout(() => { refreshList(); const g = $("#going"); if (g) g.hidden = Boolean(F.q); }, 140); }
    if (e.target.id === "hSearch") {
      H.q = e.target.value; H.n = 50;
      const clr = $("[data-h-clearq]"); if (clr) clr.classList.toggle("hidden", !H.q);
      clearTimeout(hT);
      hT = setTimeout(() => {
        const pos = e.target.selectionStart;
        drawHistory();
        const inp = $("#hSearch");
        if (inp) { inp.focus({ preventScroll: true }); try { inp.setSelectionRange(pos, pos); } catch {} }
      }, 150);
    }
    if (e.target.id === "fvSearch") {
      FV.q = e.target.value; FV.n = 30;
      const clr = $("[data-fv-clearq]"); if (clr) clr.classList.toggle("hidden", !FV.q);
      clearTimeout(fvT);
      fvT = setTimeout(() => {
        const pos = e.target.selectionStart;
        drawFav();
        const inp = $("#fvSearch");
        if (inp) { inp.focus({ preventScroll: true }); try { inp.setSelectionRange(pos, pos); } catch {} }
      }, 160);
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "q") e.target.blur(); if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && $("#q")) { e.preventDefault(); $("#q").focus(); } });
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-sort]")) { F.sort = e.target.value; F.n = PAGE; refreshList(false); }
  });
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button, [data-wzoom], a[data-fv-tab]");
    if ($("#nav").classList.contains("open") && !(b && "navMore" in b.dataset)) navOpen(false);
    if (!b || $("#examWorkspace").contains(b)) return;
    const d = b.dataset;
    if ("navMore" in d) return navOpen(!$("#nav").classList.contains("open"));
    if (b.tagName === "A") e.preventDefault();
    if (b.id === "prefChip") { go("#/me"); return; }
    if ("dl" in d) return E.openExportModal(d.dl);
    if ("fav" in d) { const on = window.QuanchengBridge.toggleFavPaper(d.fav); b.classList.toggle("fav", on); b.setAttribute("aria-pressed", on); if (base === "#/fav" && FV.tab === "p") drawFav(); return; }
    if ("f" in d) { F[d.f] = F[d.f] === d.v ? "" : d.v; F.n = PAGE; return refreshList(); }
    if ("fmore" in d) return b.closest(".filters").classList.toggle("open");
    if ("drop" in d) { F[d.drop] = ""; F.n = PAGE; if (d.drop === "q") { $("#q").value = ""; $("[data-clearq]").classList.add("hidden"); } return refreshList(); }
    if ("reset" in d) { Object.assign(F, { q: "", grade: "", subject: "", type: "", district: "", year: "", n: PAGE }); $("#q").value = ""; $("[data-clearq]").classList.add("hidden"); return refreshList(); }
    if ("clearq" in d) { F.q = ""; $("#q").value = ""; b.classList.add("hidden"); refreshList(); return $("#q").focus(); }
    if ("h" in d) { H[d.h] = H[d.h] === d.v ? "" : d.v; H.n = 50; return drawHistory(); }
    if ("hReset" in d) { Object.assign(H, { status: "", subject: "", q: "", n: 50 }); return drawHistory(); }
    if ("hClearq" in d) { H.q = ""; H.n = 50; drawHistory(); const inp = $("#hSearch"); if (inp) inp.focus(); return; }
    if ("hMore" in d) { const y = window.scrollY; H.n += 50; drawHistory(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("hRedo" in d) {
      const pid = d.hRedo, p = D.get(pid), g = progOf(pid);
      if (!p) return;
      if (g && started(g)) {
        const msg = g.submitted
          ? "上次的成绩会留在做题历史里。"
          : `做到 ${g.answeredCount}/${g.totalCount} 题的这一次，会留在做题历史里。`;
        if (!(await UI.confirm({ title: `重新做一遍《${info(p).title}》？`, body: msg, ok: "归档并重做", cancel: "取消" }))) return;
        if (E.appendHistoryLog) {
          E.appendHistoryLog({
            kind: "paper",
            archived: true,
            paperId: pid,
            answeredCount: g.answeredCount || 0,
            totalCount: g.totalCount || (p.n ? p.n[0] : 0),
            gradableCount: g.gradableCount,
            correctCount: g.correctCount || 0,
            elapsedSec: g.elapsedSec || 0,
            submitted: Boolean(g.submitted),
            updatedAt: g.updatedAt || Date.now()
          });
        }
        try { localStorage.removeItem(KEY.prog + pid); } catch {}
      }
      return go(`#/p/${encodeURIComponent(pid)}`);
    }
    if ("hReplay" in d) {
      const logs = E.getHistoryLog ? E.getHistoryLog() : [];
      const it = logs.find((x) => x && x.id === d.hReplay);
      if (!it || !Array.isArray(it.items) || !it.items.length) return UI.toast("这份练习打不开了");
      const slow = setTimeout(() => UI.toast("正在打开"), 500);
      virtual = await buildVirtual(it.title || "专项练习重做", it.items, { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("题目没有加载出来，看看网络再试一次");
      return go("#/do");
    }
    if ("hDel" in d) {
      if (!(await UI.confirm({ title: "删除这条历史记录？", body: "删除后仅移除这条归档记录，不影响试卷当前进度和错题本。", ok: "删除", cancel: "取消", danger: true }))) return;
      const logs = (E.getHistoryLog ? E.getHistoryLog() : []).filter((x) => x && x.id !== d.hDel);
      if (E.saveHistoryLog) E.saveHistoryLog(logs);
      const y = window.scrollY; drawHistory(); window.scrollTo({ top: y, behavior: "instant" });
      return UI.toast("删掉了");
    }
    if ("more" in d) { const y = window.scrollY; F.n += PAGE; refreshList(false); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("topic" in d) return startPractice({ subject: R.subject, grade: R.grade, topic: d.topic, size: R.size });
    if ("w" in d) { W[d.w] = d.v; W.n = 30; return drawWrong(); }
    if ("wMore" in d) { W.n += 30; const y = window.scrollY; drawWrong(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("wOpen" in d) { W.open.has(d.wOpen) ? W.open.delete(d.wOpen) : W.open.add(d.wOpen); const w = E.getWrongBook().find((x) => x.id === d.wOpen), c = b.closest(".wb"); if (w && W.open.has(d.wOpen)) await D.load(w.paperId).catch(() => null); if (w && c.isConnected) { c.outerHTML = wrongCard(w); fillPics([w]); if (E.typesetMath) E.typesetMath(view); } return; }
    if ("wOk" in d) { const l = E.getWrongBook(), w = l.find((x) => x.id === d.wOk); if (w) { w.ok = !w.ok; w.stage = w.ok ? 3 : 0; w.nextReviewAt = w.ok ? 0 : Date.now() + 86400000; E.saveWrongBook(l); const y = window.scrollY; drawWrong(); window.scrollTo({ top: y, behavior: "instant" }); } return; }
    if ("wDel" in d) { E.removeWrongItem(d.wDel); const y = window.scrollY; drawWrong(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("wDoc" in d) return E.downloadWrongBookWord(wrongList());
    if ("wClear" in d) { if (await UI.confirm({ title: "清空错题本？", body: "所有错题记录都会删除，不能恢复。需要的话，先到“我的”里导出备份。", ok: "全部删除", cancel: "取消", danger: true })) { E.clearWrongBook(); drawWrong(); } return; }
    if ("wSrs" in d || "wSrsAll" in d) {
      const subFlt = (w) => !W.subject || w.subject === W.subject;
      const pool = "wSrs" in d ? E.getWrongBook().filter((w) => subFlt(w) && isSrsDue(w)) : E.getWrongBook().filter((w) => subFlt(w) && !w.ok);
      if (!pool.length) return UI.toast("这一科没有要复习的错题");
      const l = pool.slice(0, "wSrs" in d ? 20 : 15), sub = l[0].subject, same = l.filter((w) => w.subject === sub);
      const slow = setTimeout(() => UI.toast("正在准备题目"), 600);
      virtual = await buildVirtual(`${sub}错题复习`, same.map((w) => ({ paperId: w.paperId, secId: w.secId, num: w.qNum })), { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("题目没有加载出来，请检查网络后再试");
      virtual.srsReview = true;
      return go("#/do");
    }
    if ("wRedo" in d) {
      const l = wrongList().slice(0, 20), sub = l[0].subject, same = l.filter((w) => w.subject === sub);
      const slow = setTimeout(() => UI.toast("正在准备题目"), 600);
      virtual = await buildVirtual(`${sub}错题重做`, same.map((w) => ({ paperId: w.paperId, secId: w.secId, num: w.qNum })), { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("这些题对应的试卷没有加载出来，请检查网络后再试");
      return go("#/do");
    }
    if ("fvTab" in d) { FV.tab = d.fvTab; return drawFav(); }
    if ("fv" in d) { FV[d.fv] = FV[d.fv] === d.v ? "" : d.v; FV.n = 30; return drawFav(); }
    if ("fvReset" in d) { Object.assign(FV, { subject: "", grade: "", q: "", n: 30 }); return drawFav(); }
    if ("fvClearq" in d) { FV.q = ""; FV.n = 30; drawFav(); const inp = $("#fvSearch"); if (inp) inp.focus(); return; }
    if ("fvMore" in d) { FV.n += 30; const y = window.scrollY; drawFav(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("fvOpen" in d) {
      FV.open.has(d.fvOpen) ? FV.open.delete(d.fvOpen) : FV.open.add(d.fvOpen);
      const it = E.getFavQuestions().find((x) => x.id === d.fvOpen), c = b.closest(".fv-card");
      if (it && FV.open.has(d.fvOpen)) await D.load(it.paperId).catch(() => null);
      if (it && c && c.isConnected) { c.outerHTML = favCard(it); fillFavPics([it]); if (E.typesetMath) E.typesetMath(view); }
      return;
    }
    if ("fvNote" in d) {
      const it = E.getFavQuestions().find((x) => x.id === d.fvNote);
      if (!it) return;
      const val = await UI.prompt({ title: "好题笔记", body: `${it.paperTitle || ""} · 第 ${it.qNum} 题（留空可清除笔记）`, value: it.note || "", placeholder: "例如：动点最值经典模型，辅助线构造圆", ok: "保存笔记", cancel: "取消" });
      if (val === null) return;
      E.updateFavQuestionNote(it.id, val);
      const y = window.scrollY; drawFav(); window.scrollTo({ top: y, behavior: "instant" });
      UI.toast(val.trim() ? "笔记存好了" : "笔记删掉了");
      return;
    }
    if ("fvWrong" in d) {
      const it = E.getFavQuestions().find((x) => x.id === d.fvWrong);
      if (!it) return;
      const added = E.addWrongFromSnapshot(it);
      UI.toast(added ? "放进错题本了" : "从错题本拿掉了");
      const c = b.closest(".fv-card");
      if (c && c.isConnected) { c.outerHTML = favCard(it); fillFavPics([it]); if (E.typesetMath) E.typesetMath(view); }
      return;
    }
    if ("fvUnstar" in d) {
      E.removeFavQuestion(d.fvUnstar);
      UI.toast("取消收藏了");
      const y = window.scrollY; drawFav(); return window.scrollTo({ top: y, behavior: "instant" });
    }
    if ("fvDoc" in d) return E.downloadFavQuestionsWord(favQList());
    if ("fvClear" in d) {
      if (await UI.confirm({ title: "清空全部收藏好题？", body: "所有收藏的题目和笔记都会删除，不能恢复。需要的话，先到“我的”里导出备份。", ok: "全部清空", cancel: "取消", danger: true })) {
        E.clearFavQuestions(); drawFav(); UI.toast("清空了");
      }
      return;
    }
    if ("fvRedo" in d) {
      const l = favQList().slice(0, 20), sub = l[0].subject, same = l.filter((x) => x.subject === sub);
      if (same.length < l.length) UI.toast(`先做${sub}的 ${same.length} 道，别的学科做完再来`);
      const slow = setTimeout(() => UI.toast("正在准备题目"), 600);
      virtual = await buildVirtual(`${sub}收藏好题精刷`, same.map((x) => ({ paperId: x.paperId, secId: x.secId, num: x.qNum })), { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("这些题对应的试卷没有加载出来，请检查网络后再试");
      return go("#/do");
    }
    if ("wzoom" in d) return E.openZoomModal(d.wzoom, "题目配图", b);
    if ("backup" in d) return backup();
    if ("restore" in d) return restore();
  });
  // 档案改过以后，这里的年级和地区跟着换
  window.addEventListener("qc-me", () => { Object.keys(me).forEach((k) => delete me[k]); Object.assign(me, { grade: "", district: "" }, load(KEY.user, {})); F.grade = me.grade; F.district = me.district; if (me.grade) R.grade = me.grade; drawNav(); });
  window.QCApp = {
    openCustomPaper: (paper) => {
      virtual = paper;
      if (location.hash === "#/do") E.openVirtual(virtual);
      else go("#/do");
    },
    setUserGrade: (g) => {
      if (!GRADES.includes(g)) return;
      me.grade = g;
      save(KEY.user, me);
      F.grade = g;
      R.grade = g;
      drawNav();
      window.dispatchEvent(new CustomEvent("qc-pref", { detail: { key: "grade", value: g } }));
    }
  };
  // 单词本 / 试题篮 / 打卡 / 收藏状态变化时更新导航
  window.addEventListener("qc-vocab", drawNav);
  window.addEventListener("qc-zujuan", drawNav);
  window.addEventListener("qc-study", drawNav);
  window.addEventListener("qc-favq", drawNav);

  D.ready().then(route);
})();
