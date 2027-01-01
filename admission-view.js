/*
 * 怎么进这所初中：学校档案页里的“怎么进这所学校”，和单独的总页 #/schools/ruxue
 * 资料在 data/admission.js（由 tools/build_admission.js 从 docs/handoff/入学资料/ 生成，不要手改）
 */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let A = null, job = null, rootEl = null, bound = false;
  const G = { d: "", q: "", p: "" };

  // 结论的三种颜色：绿＝可以，橙＝有条件、不保证，红＝不行
  const V = { yes: ["可以", "is-yes"], part: ["有条件", "is-part"], no: ["不行", "is-no"], none: ["没有规定", "is-none"] };
  const chip = (v) => { const x = V[v] || V.none; return `<span class="rx-v ${x[1]}">${x[0]}</span>`; };

  const ASK = {
    order: "报名的人多，先收谁？", own: "本区户口，有自己的房，怎么排？", house: "什么样的房子才算数？", lease: "租房能不能上？", grand: "老人的房子行不行？", slot: "一套房几年只能用一次？",
    when: "买房、落户有没有截止日期？", newhome: "新房还没交房，行不行？", migrantHouse: "外地户口，在本区买了房，行不行？", migrant: "外地户口，租房住，行不行？",
    outsider: "济南别的区的户口，行不行？", sib: "家里有两个学生，能上同一所吗？", transfer: "小学不在对口学校读，怎么转进来？", favor: "军人子女、拆迁的家庭，怎么安排？", docs: "要带什么材料？"
  };

  const ready = () => A;
  function ensureLoaded() {
    if (A) return Promise.resolve(A);
    if (!job) job = window.QCData.admission().then((x) => { A = x; A.primaries.forEach((p) => { p._h = `${p.n} ${p.z || ""} ${(p.l || []).map((r) => r.join(" ")).join(" ")} ${p.x || ""}`.toLowerCase(); }); return A; }, (e) => { job = null; throw e; });
    return job;
  }

  const yearTag = (y) => (y && y !== A.year ? `<i class="rx-y">${y} 年的规定</i>` : "");
  const rule = (d, k) => ((A.districts[d] || {})[k]) || null;
  const primOf = (n, d) => A.primaries.find((p) => p.n === n && (!d || p.d === d)) || A.primaries.find((p) => p.n === n);

  // 一问一答：题目、结论、一句话都露在外面，点开看详细
  function qa(d, k, open) {
    const r = rule(d, k);
    if (!r || !r.a) return "";
    return `<details class="xf-qa"${open ? " open" : ""}><summary><b>${esc(ASK[k])}</b>${r.v ? chip(r.v) : ""}${r.s ? `<span>${esc(r.s)}</span>` : ""}</summary><div>${paras(r.a)}${yearTag(r.y)}</div></details>`;
  }
  // 一段话开头的小标题（“第一批：”“槐荫区户口、有房：”）加粗，一眼能找到自己是哪一种
  const HEAD = /^((?:第.[批片类]|[^，。：；（]{2,18}(?:的|户口|子女|有房|没有房|租房|学生|空位)))：(?=.)/;
  const paras = (t) => String(t).split("\n").map((x) => `<p>${esc(x).replace(HEAD, "<b>$1</b>：")}</p>`).join("");

  // ---------- 对口小学和学区范围 ----------
  const primURL = (p) => `#/schools/ruxue?d=${encodeURIComponent(p.d)}&p=${encodeURIComponent(p.n)}`;
  const rowsHTML = (l, ws) => { const m = (t) => (ws ? mark(t, ws) : esc(t)); return `<ul class="xf-zone${l.length < 3 ? " is-1" : ""}">${l.map(([a, b, c]) => `<li><b>${m(a)}</b>${b ? `<span>${m(b)}</span>` : ""}${c ? `<em>${m(c)}</em>` : ""}</li>`).join("")}</ul>`; };
  // 一所小学的学区：文字和学区图放在一起看。竖的图放右边，横的图放下面；点图放大
  function zoneHTML(p) {
    const m = p.m, wide = m && m.w / m.h >= 1.2;
    const txt = `<div class="xf-zt">
      ${p.z ? `${p.l ? `<h4>${/的学生/.test(p.z) ? "收哪些学生" : "四周到哪里"}</h4>` : ""}${paras(p.z)}` : ""}${p.l ? `<h4>${p.z ? esc(p.lh || "里面的小区和街巷") : "学区范围"}</h4>${rowsHTML(p.l)}` : ""}
      ${p.x ? `<h4>图上标出的小区和街巷</h4><p>${esc(p.x)}</p>` : ""}
      ${p.no ? `<p class="xf-zno"><b>不算在内：</b>学区里的${esc(p.no)}，不在招生范围里。</p>` : ""}
      ${p.note ? `<p>${esc(p.note)}</p>` : ""}
      ${p.addr || p.tel || p.num ? `<dl class="xf-za">${p.num ? `<div><dt>招生</dt><dd>${A.year} 年一年级${esc(p.num)}</dd></div>` : ""}${p.addr ? `<div><dt>地址</dt><dd>${esc(p.addr)}</dd></div>` : ""}${p.tel ? `<div><dt>电话</dt><dd>${esc(p.tel)}</dd></div>` : ""}</dl>` : ""}</div>`;
    if (!m) return `<div class="xf-zm">${txt}</div>`;
    return `<div class="xf-zm ${wide ? "is-wide" : "is-side"}">${txt}
      <figure class="xf-zp"><button type="button" data-xf-map="${esc(m.f)}" data-w="${m.w}" data-h="${m.h}" data-t="${esc(p.n)}的学区" aria-label="放大看${esc(p.n)}的学区图"><img src="${esc(m.f)}.webp" width="${m.w}" height="${m.h}" loading="lazy" decoding="async" alt="${esc(p.n)}的学区图" /></button>
      <figcaption>${esc(m.cap)}<span>点图可以放大，看清每一栋楼。</span></figcaption></figure></div>`;
  }
  // 几所对口小学：上面一排名字，点哪所看哪所
  function primsHTML(l, d) {
    const ps = l.map((x) => ({ p: primOf(x.n, d) || { n: x.n }, note: x.note }));
    return `<div class="xf-ps" data-rx-ps>${ps.length > 1 ? `<div class="xf-ds is-in" role="group" aria-label="选小学">${ps.map(({ p }, i) => `<button type="button" class="${i ? "" : "on"}" aria-pressed="${!i}" data-rx-i="${i}">${esc(p.n)}</button>`).join("")}</div>` : ""}
      ${ps.map(({ p, note }, i) => `<div class="xf-pp" data-rx-pp="${i}"${i ? " hidden" : ""}>${ps.length === 1 || note ? `<p class="xf-pn">${ps.length === 1 ? `<b>${esc(p.n)}</b>` : ""}${note ? `<em>${esc(note)}</em>` : ""}</p>` : ""}${zoneHTML(p)}</div>`).join("")}</div>`;
  }

  // ---------- 学校档案页里的一块 ----------
  function sectionHTML(sc) {
    const a = A && A.schools[sc.id];
    if (!a) return "";
    bind();
    const d = sc.district, feeder = a.ways.filter((w) => w.t === "feeder" || w.t === "direct"), zone = a.ways.filter((w) => w.t === "zone");
    const other = a.ways.filter((w) => !["feeder", "direct", "zone"].includes(w.t));
    const pub = sc.nature !== "民办", D = A.districts[d] || {}, prims = [];
    feeder.forEach((w) => (w.from || []).forEach((n) => { if (!prims.some((x) => x.n === n)) prims.push({ n, note: (w.notes || {})[n] || "" }); }));
    const keys = Object.keys(ASK).filter((k) => rule(d, k));
    return `<section class="xf-sec" id="rx"><h2>怎么进这所学校</h2><div>
      <p class="xf-big">${esc(a.line)}</p>
      ${a.num ? `<p class="xf-p">${A.year} 年初一${esc(a.num)}。</p>` : ""}
      ${a.more ? paras(a.more).replace(/<p>/g, '<p class="xf-p">') : ""}
      ${a.tight ? `<p class="xf-warn">${esc(a.tight)}</p>` : ""}
      ${zone.length ? `<h3>初中的招生范围</h3><ul class="xf-prims">${zone.map((w) => `<li class="xf-prim"><p>${esc(w.zone)}</p>${w.note ? `<em>${esc(w.note)}</em>` : ""}${yearTag(w.y)}</li>`).join("")}</ul>` : ""}
      ${prims.length ? `<h3>${esc(a.head || "对口小学")}<small>${prims.length > 1 ? "点小学的名字，看它的学区；" : ""}买房要看的就是这个范围</small></h3>${primsHTML(prims, d)}` : ""}
      ${other.length ? `<h3>${pub && (prims.length || zone.length) ? "别的办法" : "怎么报名"}</h3><dl class="xf-dl">${other.map((w) => `<div><dt>${esc(w.name || WAY[w.t] || "其他")}</dt><dd>${/\n/.test(w.note) ? paras(w.note) : esc(w.note)}${yearTag(w.y)}</dd></div>`).join("")}</dl>` : ""}
      ${pub && keys.length ? `<h3>房子、户口、租房<small>${esc(d)} ${A.year} 年的规定，点开看详细</small></h3><div class="xf-qas">${keys.filter((k) => TOP.includes(k)).map((k) => qa(d, k)).join("")}</div>${foldQA(d, keys.filter((k) => !TOP.includes(k)))}` : ""}
      <p class="xf-note">${a.phone ? `学校电话 <b>${esc(a.phone)}</b>。` : ""}${D.phone && D.phone.a ? `${esc(d)}招生咨询电话 <b>${esc(D.phone.a)}</b>。` : ""}规定每年都可能变，买房、报名以前先打电话问清楚。</p>
    </div></section>`;
  }
  // 学校页只露最常问的几条，其余收起来；总页全部露出
  const TOP = ["order", "own", "lease", "grand", "slot", "transfer"];
  const foldQA = (d, l) => (l.length ? `<details class="xf-fold"><summary>看另外 ${l.length} 个问题</summary><div class="xf-qas">${l.map((k) => qa(d, k)).join("")}</div></details>` : "");
  const WAY = { lottery: "电脑派位", test: "测评录取", staff: "职工子女、合作单位", migrant: "随迁子女", other: "其他" };

  // ---------- 总页 ----------
  function answerHTML() {
    const D = A.districts[G.d];
    if (!D) return "";
    const keys = Object.keys(ASK).filter((k) => rule(G.d, k));
    return `${D.how ? D.how.a.split("\n").map((x, i) => `<p class="${i ? "xf-p" : "xf-big"}">${esc(x)}</p>`).join("") : ""}
      <div class="xf-qas">${keys.map((k) => qa(G.d, k)).join("")}</div>
      ${D.timeline && D.timeline.length ? `<h3>${A.year} 年的时间安排</h3><ol class="xf-when is-s">${D.timeline.map((t) => `<li><span>${esc(t.t)}</span><div><p>${esc(t.what)}</p></div></li>`).join("")}</ol>` : ""}
      <p class="xf-note">${D.phone && D.phone.a ? `${esc(G.d)}招生咨询电话 <b>${esc(D.phone.a)}</b>。` : ""}<a href="#/schools?d=${encodeURIComponent(G.d)}">看${esc(G.d)}的全部初中 →</a></p>`;
  }

  const mark = (t, ws) => ws.reduce((s, w) => (w ? s.split(esc(w)).join(`<mark>${esc(w)}</mark>`) : s), esc(t));
  const schLink = (id) => { const s = window.QCSchools._h.byId(id); return s ? `<a href="#/schools/${esc(id)}">${esc(s.name)}</a>` : ""; };
  // 有的区初中看住在哪里，不看在哪所小学毕业：by = [[地段, 初中 id 或者空, 说明]]
  const byTo = (r) => (r[1] ? schLink(r[1]) : esc(r[2] || "暂无相关信息"));
  const byHTML = (p) => `<p class="xf-pairh is-by"><span>升哪所初中</span><span>住在哪里</span></p><ul class="xf-pairs is-by">${p.by.map((r) => `<li><b>${byTo(r)}</b><p>${esc(r[0])}${r[1] && r[2] ? `<em>${esc(r[2])}</em>` : ""}</p></li>`).join("")}</ul>`;
  const upHTML = (p) => (p.by && !(p.to || []).length ? `<span>看住在哪里：</span>${[...new Set(p.by.map(byTo))].join("、")}` : (p.to || []).length ? p.to.map(schLink).concat(p.toName ? esc(p.toName) : []).join("、") : (p.toName ? `<span>${esc(p.toName)}</span>` : "<span>暂无相关信息</span>"));
  function findHTML() {
    const ws = G.q.trim().split(/\s+/).filter(Boolean);
    if (!ws.length) return "";
    const out = [];
    Object.keys(A.schools).forEach((id) => A.schools[id].ways.forEach((w) => { if (w.t === "zone" && ws.every((x) => (w.zone || "").includes(x))) out.push(`<li><div class="xf-hit"><b>按住址划片</b><i>→</i>${schLink(id)}</div><p>${mark(w.zone, ws)}</p></li>`); }));
    A.primaries.filter((p) => ws.every((w) => p._h.includes(w.toLowerCase()))).forEach((p) => {
      const l = (p.l || []).filter((r) => ws.some((w) => r.join(" ").includes(w))), x = (p.x || "").split("、").filter((t) => ws.some((w) => t.includes(w)));
      out.push(`<li><div class="xf-hit"><a href="${esc(primURL(p))}">${mark(p.n, ws)}</a><i>→</i>${upHTML(p)}</div>${l.length ? rowsHTML(l.slice(0, 6), ws) : ""}${x.length ? `<p>学区图上有：${x.slice(0, 8).map((t) => mark(t, ws)).join("、")}</p>` : ""}${l.length > 6 ? `<p class="xf-note">还有 ${l.length - 6} 处也对得上，点小学的名字看全部。</p>` : ""}${p.toNote && !p.toName ? `<p class="xf-note">${esc(p.toNote)}</p>` : ""}</li>`);
    });
    const ds = Object.keys(A.districts).join("、");
    if (!out.length) return `<p class="xf-note">没有相关的信息。换一个更短的词试试，比如只写小区的名字，或者路名。现在能查的是${esc(ds)}。</p>`;
    return `<p class="xf-note">${out.length} 条结果${out.length > 30 ? "，先显示 30 条，再多写几个字会更准" : ""}。左边是小学，右边是它对口的初中；点小学的名字，看学区${out.length ? "和学区图" : ""}。</p><ul class="xf-finds">${out.slice(0, 30).join("")}</ul>`;
  }

  const hintHTML = () => { const l = Object.keys(A.districts); return `<p class="xf-note">比如：${esc(A.hint || "小区名、路名")}。${l.length < 8 ? `现在能查的是${esc(l.join("、"))}。` : ""}</p>`; };

  // ---------- 一个区里，哪所小学升哪所初中 ----------
  function pairsHTML() {
    const H = window.QCSchools._h, d = G.d, pl = A.primaries.filter((p) => p.d === d), rows = [];
    const a = (n) => { const p = primOf(n, d); return p ? `<a href="${esc(primURL(p))}">${esc(p.n)}</a>` : esc(n); };
    H.juniorList().filter((s) => s.district === d && A.schools[s.id]).forEach((s) => {
      const fr = [...new Set(A.schools[s.id].ways.filter((w) => w.t === "feeder" || w.t === "direct").flatMap((w) => w.from || []))];
      const zs = A.schools[s.id].ways.filter((w) => w.t === "zone").map((w) => `<span>${esc(w.zone)}</span>`);
      if (fr.length || zs.length) rows.push([`<a href="#/schools/${esc(s.id)}">${esc(s.name)}</a>`, zs.concat(fr.map(a))]);
    });
    [...new Set(pl.map((p) => p.toName).filter(Boolean))].forEach((t) => rows.push([esc(t), pl.filter((p) => p.toName === t).map((p) => a(p.n))]));
    const by = pl.filter((p) => p.by && !(p.to || []).length && !p.toName);
    if (by.length) rows.push(["要看住在哪里的小学", by.map((p) => a(p.n))]);
    const no = pl.filter((p) => !(p.to || []).length && !p.toName && !p.by);
    if (no.length) rows.push(["升哪所初中，暂无相关信息", no.map((p) => a(p.n))]);
    const ul = (l) => `<ul class="xf-pairs">${l.map(([x, y]) => `<li><b>${x}</b><p>${y.join("")}</p></li>`).join("")}</ul>`;
    return `<p class="xf-pairh"><span>初中</span><span>${rows.some(([, y]) => y.some((t) => t.startsWith("<span>"))) ? "住在这些地方，或者从这些小学毕业，直接升进去。点小学的名字，看它的学区" : "从这些小学毕业，直接升进去。点小学的名字，看它的学区"}</span></p>${ul(rows.slice(0, 12))}${rows.length > 12 ? `<details class="xf-fold"><summary>看另外 ${rows.length - 12} 行</summary>${ul(rows.slice(12))}</details>` : ""}`;
  }

  // ---------- 一所小学一页 ----------
  function primPage(el) {
    const p = primOf(G.p, G.d), d = p.d, D = A.districts[d] || {}, up = (p.to || []).map((id) => window.QCSchools._h.byId(id)).filter(Boolean);
    const same = A.primaries.filter((x) => x !== p && x.d === d && ((x.to || []).some((id) => (p.to || []).includes(id)) || (p.toName && x.toName === p.toName)));
    const big = up.length ? `毕业直接升${up.map((s) => `<a href="#/schools/${esc(s.id)}">${esc(s.name)}</a>`).concat(p.toName ? esc(p.toName) : []).join("或者")}，不考试。` : esc(p.toNote || "毕业升哪所初中，暂无相关信息。");
    el.innerHTML = `${window.QCHighSchools ? window.QCHighSchools.topTabsHTML("ruxue") : ""}
      <p class="xf-crumb"><a href="#/schools/ruxue?d=${encodeURIComponent(d)}">← 怎么进初中</a></p>
      <header class="xf-h"><h1>${esc(p.n)}</h1><p>${esc(d)}　小学</p></header>
      <article class="panel xf-sheet">
        <section class="xf-sec"><h2>升哪所初中</h2><div><p class="xf-big">${big}</p>${up.length && p.toNote ? `<p class="xf-p">${esc(p.toNote)}</p>` : ""}${p.by ? byHTML(p) : ""}
          ${same.length ? `<p class="xf-p">升同一所初中的，还有${same.map((x) => `<a href="${esc(primURL(x))}">${esc(x.n)}</a>`).join("、")}。</p>` : ""}</div></section>
        <section class="xf-sec"><h2>哪些地方归这所小学</h2><div>${zoneHTML(p)}</div></section>
        <section class="xf-sec"><h2>怎么上这所小学</h2><div>
          <div class="xf-qas">${TOP.filter((k) => rule(d, k)).map((k) => qa(d, k)).join("")}</div>
          <p class="xf-note">${D.phone && D.phone.a ? `${esc(d)}招生咨询电话 <b>${esc(D.phone.a)}</b>。` : ""}<a href="#/schools/ruxue?d=${encodeURIComponent(d)}">看${esc(d)}的全部规定 →</a></p></div></section>
      </article>
      <p class="xf-foot">这是 ${A.year} 年的学区，每年都可能变，买房、报名以前先打电话问清楚。</p>`;
    document.title = `${p.n}的学区和对口初中 - 济南学府 - 济南本地题库`;
    bind();
  }

  function privateHTML() {
    const l = A.privates || [], H = window.QCSchools._h, no = "暂无相关信息";
    if (!l.length) return "";
    return `<section class="xf-sec"><h2>民办初中</h2><div>
      <p class="xf-p">民办初中不划学区，买房、租房都不影响。报名的人比名额多，就用电脑随机抽，不考试、不看成绩（济南外国语学校例外：先抽签，再参加测评）。</p>
      <div class="xf-tb is-k"><table><thead><tr><th scope="col">学校</th><th scope="col">初一计划</th><th scope="col">面向社会抽签</th><th scope="col">一年学费</th><th scope="col">报名时间</th></tr></thead>
      <tbody>${l.map((x) => `<tr><th scope="row">${x.id && H.byId(x.id) ? `<a href="#/schools/${esc(x.id)}">${esc(x.n)}</a>` : esc(x.n)}</th><td data-t="初一计划">${esc(x.plan || no)}</td><td data-t="社会抽签">${esc(x.open || no)}</td><td data-t="一年学费">${esc(x.fee || no)}</td><td data-t="报名时间">${esc(x.time || no)}</td></tr>`).join("")}</tbody></table></div></div></section>`;
  }

  function render(el, queryStr) {
    rootEl = el;
    const p = new URLSearchParams(queryStr || ""), ds = Object.keys(A.districts);
    if (p.has("d")) G.d = p.get("d") || "";
    if (p.has("q")) G.q = p.get("q") || "";
    if (!ds.includes(G.d)) G.d = ds[0];
    G.p = p.get("p") || "";
    if (G.p && primOf(G.p, G.d)) return primPage(el);
    const dsHTML = (t) => (ds.length > 1 ? `<div class="xf-ds is-in" role="group" aria-label="${t}">${ds.map((d) => `<button type="button" class="${G.d === d ? "on" : ""}" aria-pressed="${G.d === d}" data-rx-d="${esc(d)}">${esc(d)}</button>`).join("")}</div>` : "");
    el.innerHTML = `${window.QCHighSchools ? window.QCHighSchools.topTabsHTML("ruxue") : ""}
      <header class="xf-h"><h1>怎么进初中</h1><p>济南大多数公办初中不看家离初中多近，只看在哪所小学毕业。</p></header>
      <article class="panel xf-sheet">
        <section class="xf-sec"><h2>先弄懂三步</h2><div>
          <ol class="xf-steps">
            <li><b>房子和户口</b><span>学生的户口、自家的住宅、住的地方，三样在同一个地址。</span></li>
            <li><b>对口小学</b><span>地址在哪所小学的学区里，就上哪所小学。</span></li>
            <li><b>对口初中</b><span>小学毕业，直接升进对口的初中，不考试。</span></li>
          </ol>
          <p class="xf-p">所以买学区房，要看的是<b>小学的学区</b>，不是初中的地址。章丘区的城区是例外，初中也看住在哪里。长清区的实验小学、石麟小学，也要看房子在哪里。</p></div></section>
        <section class="xf-sec"><h2>查一查对口</h2><div>
          <div class="search sc-search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
            <input type="search" id="rxQ" value="${esc(G.q)}" placeholder="输入小学、小区或路名" autocomplete="off" aria-label="输入小学、小区或路名" />
            <button type="button" class="x-ic ${G.q ? "" : "hidden"}" data-rx-clear aria-label="清空">${window.QuanchengExamEngine.ICO.x}</button></div>
          <div id="rxFind" aria-live="polite">${findHTML() || hintHTML()}</div></div></section>
        <section class="xf-sec"><h2>哪所小学升哪所初中</h2><div>${dsHTML("选区")}
          <div id="rxPairs" aria-live="polite">${pairsHTML()}</div></div></section>
        <section class="xf-sec"><h2>买房、租房、户口的规定</h2><div>${dsHTML("选区")}
          <div id="rxAns" aria-live="polite">${answerHTML()}</div></div></section>
        ${privateHTML()}
      </article>
      <p class="xf-foot">这是 ${A.year} 年的规定，每年都可能变，买房、报名以前先打电话问清楚。</p>`;
    document.title = "怎么进初中（对口小学、学区、买房、租房） - 济南学府 - 济南本地题库";
    bind();
  }

  function pick() {
    rootEl.querySelectorAll("[data-rx-d]").forEach((b) => { const on = b.dataset.rxD === G.d; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    rootEl.querySelector("#rxPairs").innerHTML = pairsHTML();
    rootEl.querySelector("#rxAns").innerHTML = answerHTML();
  }
  function bind() {
    if (bound) return;
    bound = true;
    let t = 0;
    document.addEventListener("input", (e) => {
      if (e.target.id !== "rxQ") return;
      G.q = e.target.value;
      rootEl.querySelector("[data-rx-clear]").classList.toggle("hidden", !G.q);
      clearTimeout(t);
      t = setTimeout(() => { const f = document.getElementById("rxFind"); if (f) f.innerHTML = findHTML() || hintHTML(); }, 120);
    });
    document.addEventListener("click", (e) => {
      const m = e.target.closest && e.target.closest("[data-xf-map]");
      if (m) return viewMap(m.dataset);
      const t = e.target.closest && e.target.closest("[data-rx-i]");
      if (t) {
        const box = t.closest("[data-rx-ps]");
        box.querySelectorAll("[data-rx-i]").forEach((x) => { const on = x === t; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
        box.querySelectorAll("[data-rx-pp]").forEach((x) => { x.hidden = x.dataset.rxPp !== t.dataset.rxI; });
        return;
      }
      const b = e.target.closest && e.target.closest("[data-rx-d],[data-rx-clear]");
      if (!b || !rootEl || !rootEl.contains(b)) return;
      if ("rxClear" in b.dataset) { G.q = ""; const q = document.getElementById("rxQ"); q.value = ""; q.focus(); b.classList.add("hidden"); document.getElementById("rxFind").innerHTML = hintHTML(); return; }
      G.d = b.dataset.rxD;
      pick();
    });
  }

  // ---------- 学区图放大看 ----------
  // 滚轮、双指、按钮都能放大；按住拖动；双击放大或还原；点关闭、按 Esc、手机按返回都能关
  function viewMap({ xfMap: f, w, h, t }) {
    const W = +w, H = +h, el = document.createElement("dialog"), I = { s: 1, x: 0, y: 0 }, pt = new Map();
    el.className = "xf-view";
    el.innerHTML = `<div class="xf-vb"><b>${esc(t)}</b><button type="button" data-v="out" aria-label="缩小">－</button><button type="button" data-v="in" aria-label="放大">＋</button><button type="button" data-v="fit">看全图</button><button type="button" data-v="x">关闭</button></div><div class="xf-vs"><img src="${esc(f)}.webp" width="${W}" height="${H}" alt="${esc(t)}" draggable="false" /></div>`;
    document.body.appendChild(el);
    const box = el.querySelector(".xf-vs"), img = el.querySelector("img");
    const fit = () => Math.min(box.clientWidth / W, box.clientHeight / H), max = () => Math.max(fit() * 8, 2.2);
    const put = () => {
      const a = box.clientWidth, b = box.clientHeight, iw = W * I.s, ih = H * I.s;
      I.x = iw <= a ? (a - iw) / 2 : Math.min(0, Math.max(a - iw, I.x));
      I.y = ih <= b ? (b - ih) / 2 : Math.min(0, Math.max(b - ih, I.y));
      img.style.transform = `translate(${I.x}px,${I.y}px) scale(${I.s})`;
    };
    const zoom = (k, cx, cy) => { const s = Math.min(max(), Math.max(fit(), I.s * k)), r = s / I.s; I.x = cx - (cx - I.x) * r; I.y = cy - (cy - I.y) * r; I.s = s; put(); };
    const reset = () => { I.s = fit(); put(); };
    const mid = () => [box.clientWidth / 2, box.clientHeight / 2];
    const at = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const shut = () => { window.removeEventListener("popstate", shut); window.removeEventListener("resize", reset); if (el.open) el.close(); el.remove(); document.documentElement.classList.remove("xf-lock"); };
    const close = () => history.back();
    history.pushState({ map: 1 }, "");
    window.addEventListener("popstate", shut); window.addEventListener("resize", reset);
    el.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (!b) return; const v = b.dataset.v; if (v === "x") close(); else if (v === "fit") reset(); else zoom(v === "in" ? 1.6 : 1 / 1.6, ...mid()); });
    box.addEventListener("wheel", (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY * 0.0016), ...at(e)); }, { passive: false });
    box.addEventListener("dblclick", (e) => { if (I.s > fit() * 1.5) reset(); else zoom(3, ...at(e)); });
    box.addEventListener("pointerdown", (e) => { box.setPointerCapture(e.pointerId); pt.set(e.pointerId, at(e)); });
    box.addEventListener("pointermove", (e) => {
      if (!pt.has(e.pointerId)) return;
      const old = [...pt.values()], now = at(e), me = pt.get(e.pointerId);
      pt.set(e.pointerId, now);
      if (old.length === 1) { I.x += now[0] - me[0]; I.y += now[1] - me[1]; return put(); }
      const [a, b] = old, [c, d] = [...pt.values()], len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) || 1;
      I.x += (c[0] + d[0] - a[0] - b[0]) / 2; I.y += (c[1] + d[1] - a[1] - b[1]) / 2;
      zoom(len(c, d) / len(a, b), (c[0] + d[0]) / 2, (c[1] + d[1]) / 2);
    });
    ["pointerup", "pointercancel"].forEach((k) => box.addEventListener(k, (e) => pt.delete(e.pointerId)));
    document.documentElement.classList.add("xf-lock");
    el.showModal(); reset();
    const big = new Image(); big.onload = () => { img.src = big.src; }; big.src = f + "-b.webp"; // 先看小图，大图下完再换上
  }

  // 列表页用：一句话说明，和能被搜到的文字
  const lineOf = (id) => ((A && A.schools[id]) || {}).line || "";
  const shortOf = (id) => ((A && A.schools[id]) || {}).short || "";
  function hayOf(id) {
    const a = A && A.schools[id];
    if (!a) return "";
    return a.ways.map((w) => [w.zone, (w.from || []).map((n) => { const p = primOf(n); return `${n} ${p ? `${p.z || ""} ${(p.l || []).map((r) => r[0]).join(" ")} ${p.x || ""}` : ""}`; }).join(" ")].join(" ")).join(" ");
  }

  window.QCAdmission = { ensureLoaded, ready, render, sectionHTML, lineOf, shortOf, hayOf };
})();
