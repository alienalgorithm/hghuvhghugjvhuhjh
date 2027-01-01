/*
 * 怎么进这所初中：学校档案页里的“怎么进这所学校”，和单独的总页 #/schools/ruxue
 * 资料在 data/admission.js（由 tools/build_admission.js 从 docs/handoff/入学资料/ 生成，不要手改）
 */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let A = null, job = null, rootEl = null, bound = false;
  const G = { d: "", q: "" };

  // 结论的三种颜色：绿＝可以，橙＝有条件、不保证，红＝不行
  const V = { yes: ["可以", "is-yes"], part: ["有条件", "is-part"], no: ["不行", "is-no"], none: ["没有规定", "is-none"] };
  const chip = (v) => { const x = V[v] || V.none; return `<span class="rx-v ${x[1]}">${x[0]}</span>`; };

  const ASK = {
    own: "本区户口，有自己的房，怎么排？", house: "什么样的房子才算数？", lease: "租房能不能上？", grand: "老人的房子行不行？", slot: "一套房几年只能用一次？",
    when: "买房、落户有没有截止日期？", newhome: "新房还没交房，行不行？", migrantHouse: "外地户口，在本区买了房，行不行？", migrant: "外地户口，租房住，行不行？",
    outsider: "济南别的区的户口，行不行？", transfer: "小学不在对口学校读，怎么转进来？", favor: "军人子女、拆迁的家庭，怎么安排？", docs: "要带什么材料？"
  };

  const ready = () => A;
  function ensureLoaded() {
    if (A) return Promise.resolve(A);
    if (!job) job = window.QCData.admission().then((x) => { A = x; A.primaries.forEach((p) => { p._h = `${p.n} ${p.z || ""} ${(p.l || []).map((r) => r.join(" ")).join(" ")}`.toLowerCase(); }); return A; }, (e) => { job = null; throw e; });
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
  const paras = (t) => String(t).split("\n").map((x) => `<p>${esc(x)}</p>`).join("");

  // ---------- 对口小学和学区范围 ----------
  // 一所对口小学：名字、地址电话露在外面，学区里的小区点开看
  function primHTML(n, d, note, open) {
    const p = primOf(n, d) || { n };
    if (!p.l) return `<li class="xf-prim"><div class="xf-prim-h"><b>${esc(p.n)}</b>${note ? `<em>${esc(note)}</em>` : ""}${p.z ? `<span>${esc(p.z)}</span>` : ""}</div></li>`;
    return `<li class="xf-prim"><details${open ? " open" : ""}><summary class="xf-prim-h"><b>${esc(p.n)}</b>${note ? `<em>${esc(note)}</em>` : ""}<span>学区里有 ${p.l.length} 处小区和街巷</span></summary>${zoneHTML(p)}</details></li>`;
  }
  function zoneHTML(p, ws) {
    const m = (t) => (ws ? mark(t, ws) : esc(t));
    return `<ul class="xf-zone">${p.l.map(([a, b, c]) => `<li><b>${m(a)}</b>${b ? `<span>${m(b)}</span>` : ""}${c ? `<em>${m(c)}</em>` : ""}</li>`).join("")}</ul>${p.note ? `<p class="xf-note">${esc(p.note)}</p>` : ""}${p.addr || p.tel ? `<p class="xf-note">${[p.addr ? `小学地址：${esc(p.addr)}` : "", p.tel ? `电话：${esc(p.tel)}` : ""].filter(Boolean).join("　")}</p>` : ""}`;
  }

  // ---------- 学校档案页里的一块 ----------
  function sectionHTML(sc) {
    const a = A && A.schools[sc.id];
    if (!a) return "";
    const d = sc.district, feeder = a.ways.filter((w) => w.t === "feeder" || w.t === "direct"), zone = a.ways.filter((w) => w.t === "zone");
    const other = a.ways.filter((w) => !["feeder", "direct", "zone"].includes(w.t));
    const pub = sc.nature !== "民办", D = A.districts[d] || {}, prims = [];
    feeder.forEach((w) => (w.from || []).forEach((n) => { if (!prims.some((x) => x.n === n)) prims.push({ n, note: (w.notes || {})[n] || "" }); }));
    const keys = ["own", "lease", "grand", "house", "slot", "when", "newhome", "migrantHouse", "migrant", "outsider", "transfer", "favor"].filter((k) => rule(d, k));
    return `<section class="xf-sec" id="rx"><h2>怎么进这所学校</h2><div>
      <p class="xf-big">${esc(a.line)}</p>
      ${a.more ? paras(a.more).replace(/<p>/g, '<p class="xf-p">') : ""}
      ${a.tight ? `<p class="xf-warn">${esc(a.tight)}</p>` : ""}
      ${zone.length ? `<h3>初中的招生范围</h3><ul class="xf-prims">${zone.map((w) => `<li class="xf-prim"><p>${esc(w.zone)}</p>${w.note ? `<em>${esc(w.note)}</em>` : ""}${yearTag(w.y)}</li>`).join("")}</ul>` : ""}
      ${prims.length ? `<h3>${esc(a.head || "对口小学")}<small>${a.head ? "点开看有哪些小区" : "点开看学区里有哪些小区，买房要看的就是这个范围"}</small></h3><ul class="xf-prims">${prims.map((x) => primHTML(x.n, d, x.note, prims.length === 1)).join("")}</ul>` : ""}
      ${other.length ? `<h3>${pub && (prims.length || zone.length) ? "别的办法" : "怎么报名"}</h3><dl class="xf-dl">${other.map((w) => `<div><dt>${esc(w.name || WAY[w.t] || "其他")}</dt><dd>${esc(w.note)}${yearTag(w.y)}</dd></div>`).join("")}</dl>` : ""}
      ${pub && keys.length ? `<h3>房子、户口、租房<small>${esc(d)} ${A.year} 年的规定，点开看详细</small></h3><div class="xf-qas">${keys.filter((k) => TOP.includes(k)).map((k) => qa(d, k)).join("")}</div>${foldQA(d, keys.filter((k) => !TOP.includes(k)))}` : ""}
      <p class="xf-note">${a.phone ? `学校电话 <b>${esc(a.phone)}</b>。` : ""}${D.phone && D.phone.a ? `${esc(d)}招生咨询电话 <b>${esc(D.phone.a)}</b>。` : ""}规定每年都可能变，买房、报名以前先打电话问清楚。</p>
    </div></section>`;
  }
  // 学校页只露最常问的五条，其余收起来；总页全部露出
  const TOP = ["own", "lease", "grand", "slot", "transfer"];
  const foldQA = (d, l) => (l.length ? `<details class="xf-fold"><summary>看另外 ${l.length} 个问题</summary><div class="xf-qas">${l.map((k) => qa(d, k)).join("")}</div></details>` : "");
  const WAY = { lottery: "电脑派位", test: "测评录取", staff: "职工子女、合作单位", migrant: "随迁子女", other: "其他" };

  // ---------- 总页 ----------
  function answerHTML() {
    const D = A.districts[G.d];
    if (!D) return "";
    const keys = Object.keys(ASK).filter((k) => rule(G.d, k));
    return `${D.how ? `<p class="xf-big">${esc(D.how.a)}</p>` : ""}
      <div class="xf-qas">${keys.map((k) => qa(G.d, k)).join("")}</div>
      ${D.timeline && D.timeline.length ? `<h3>${A.year} 年的时间安排</h3><ol class="xf-when is-s">${D.timeline.map((t) => `<li><span>${esc(t.t)}</span><div><p>${esc(t.what)}</p></div></li>`).join("")}</ol>` : ""}
      <p class="xf-note">${D.phone && D.phone.a ? `${esc(G.d)}招生咨询电话 <b>${esc(D.phone.a)}</b>。` : ""}<a href="#/schools?d=${encodeURIComponent(G.d)}">看${esc(G.d)}的全部初中 →</a></p>`;
  }

  const mark = (t, ws) => ws.reduce((s, w) => (w ? s.split(esc(w)).join(`<mark>${esc(w)}</mark>`) : s), esc(t));
  function findHTML() {
    const ws = G.q.trim().split(/\s+/).filter(Boolean);
    if (!ws.length) return "";
    const link = (id) => { const s = window.QCSchools._h.byId(id); return s ? `<a href="#/schools/${esc(id)}">${esc(s.name)}</a>` : ""; };
    const out = [];
    Object.keys(A.schools).forEach((id) => A.schools[id].ways.forEach((w) => { if (w.t === "zone" && ws.every((x) => (w.zone || "").includes(x))) out.push(`<li><div class="xf-hit"><b>按住址划片</b><i>→</i>${link(id)}</div><p>${mark(w.zone, ws)}</p></li>`); }));
    A.primaries.filter((p) => ws.every((w) => p._h.includes(w.toLowerCase())) ).forEach((p) => {
      const l = (p.l || []).filter((r) => ws.some((w) => r.join(" ").includes(w)));
      out.push(`<li><div class="xf-hit"><b>${mark(p.n, ws)}</b><i>→</i>${(p.to || []).length ? p.to.map(link).join("、") : "<span>暂无相关信息</span>"}</div>${l.length ? zoneHTML({ l: l.slice(0, 6) }, ws) : (p.z ? `<p>${mark(p.z, ws)}</p>` : "")}${l.length > 6 ? `<p class="xf-note">还有 ${l.length - 6} 处也对得上，打开初中的页面看全部。</p>` : ""}${p.toNote ? `<p class="xf-note">${esc(p.toNote)}</p>` : ""}</li>`);
    });
    const ds = Object.keys(A.districts).join("、");
    if (!out.length) return `<p class="xf-note">没有相关的信息。换一个更短的词试试，比如只写小区的名字，或者路名。现在能查的是${esc(ds)}。</p>`;
    return `<p class="xf-note">${out.length} 条结果${out.length > 30 ? "，先显示 30 条，再多写几个字会更准" : ""}</p><ul class="xf-finds">${out.slice(0, 30).join("")}</ul>`;
  }

  const hintHTML = () => { const l = Object.keys(A.districts); return `<p class="xf-note">比如：${esc(A.hint || "小区名、路名")}。${l.length < 8 ? `现在能查的是${esc(l.join("、"))}。` : ""}</p>`; };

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
    const many = ds.length > 1;
    el.innerHTML = `${window.QCHighSchools ? window.QCHighSchools.topTabsHTML("ruxue") : ""}
      <header class="xf-h"><h1>怎么进初中</h1><p>济南大多数公办初中不看家离初中多近，只看孩子在哪所小学毕业。</p></header>
      <article class="panel xf-sheet">
        <section class="xf-sec"><h2>先弄懂三步</h2><div>
          <ol class="xf-steps">
            <li><b>房子和户口</b><span>孩子的户口、自家的住宅、住的地方，三样在同一个地址。</span></li>
            <li><b>对口小学</b><span>地址在哪所小学的学区里，就上哪所小学。</span></li>
            <li><b>对口初中</b><span>小学毕业，直接升进对口的初中，不考试。</span></li>
          </ol>
          <p class="xf-p">所以买学区房，要看的是<b>小学的学区</b>，不是初中的地址。</p></div></section>
        <section class="xf-sec"><h2>查一查对口</h2><div>
          <div class="search sc-search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
            <input type="search" id="rxQ" value="${esc(G.q)}" placeholder="输入小学、小区或路名" autocomplete="off" aria-label="输入小学、小区或路名" />
            <button type="button" class="x-ic ${G.q ? "" : "hidden"}" data-rx-clear aria-label="清空">${window.QuanchengExamEngine.ICO.x}</button></div>
          <div id="rxFind" aria-live="polite">${findHTML() || hintHTML()}</div></div></section>
        <section class="xf-sec"><h2>${many ? "各区的规定" : `${esc(ds[0])}的规定`}</h2><div>
          ${many ? `<div class="xf-ds is-in" role="group" aria-label="选区">${ds.map((d) => `<button type="button" class="${G.d === d ? "on" : ""}" aria-pressed="${G.d === d}" data-rx-d="${esc(d)}">${esc(d)}</button>`).join("")}</div>` : ""}
          <div id="rxAns" aria-live="polite">${answerHTML()}</div></div></section>
        ${privateHTML()}
      </article>
      <p class="xf-foot">这是 ${A.year} 年的规定，每年都可能变，买房、报名以前先打电话问清楚。</p>`;
    document.title = "怎么进初中（对口小学、学区、买房、租房） - 济南学府 - 济南本地题库";
    bind();
  }

  function pick() {
    rootEl.querySelectorAll("[data-rx-d]").forEach((b) => { const on = b.dataset.rxD === G.d; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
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
      const b = e.target.closest && e.target.closest("[data-rx-d],[data-rx-clear]");
      if (!b || !rootEl || !rootEl.contains(b)) return;
      if ("rxClear" in b.dataset) { G.q = ""; const q = document.getElementById("rxQ"); q.value = ""; q.focus(); b.classList.add("hidden"); document.getElementById("rxFind").innerHTML = hintHTML(); return; }
      G.d = b.dataset.rxD;
      pick();
    });
  }

  // 列表页用：一句话说明，和能被搜到的文字
  const lineOf = (id) => ((A && A.schools[id]) || {}).line || "";
  const shortOf = (id) => ((A && A.schools[id]) || {}).short || "";
  function hayOf(id) {
    const a = A && A.schools[id];
    if (!a) return "";
    return a.ways.map((w) => [w.zone, (w.from || []).map((n) => { const p = primOf(n); return `${n} ${p ? `${p.z || ""} ${(p.l || []).map((r) => r[0]).join(" ")}` : ""}`; }).join(" ")].join(" ")).join(" ");
  }

  window.QCAdmission = { ensureLoaded, ready, render, sectionHTML, lineOf, shortOf, hayOf };
})();
