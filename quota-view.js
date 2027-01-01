/*
 * 指标生：大白话讲解（放在“初升高政策解读”第二部分）+ 名额查询页 #/schools/quota
 * 名额在 data/quota.js（由 tools/build_quota.js 从 docs/handoff/学府资料/指标生名额2026.json 生成，不要手改）
 */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let Q = null, job = null, rootEl = null, bound = false, order = [];
  const G = { mode: "j", d: "", q: "", j: -1, h: -1 };
  const DS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "南山", "长清区"];

  const ready = () => Q;
  function ensureLoaded() {
    if (Q) return Promise.resolve(Q);
    if (!job) job = Promise.all([window.QCData.quota(), window.QCData.schools().catch(() => null)]).then(([x, s]) => {
      Q = x;
      const by = new Map(((s && s.schools) || []).map((o) => [o.id, o]));
      Q.juniors.forEach((j) => {
        const o = by.get(j.id);
        j.sum = j.v.reduce((t, n) => t + (n || 0), 0);
        j.full = o ? o.name : j.n;
        j._h = `${j.n} ${j.full} ${o ? (o.aliases || []).join(" ") : ""} ${j.d}`.toLowerCase();
      });
      // 济南外国语学校的分数含外语加试，不能直接比大小，固定排在省实验中学后面
      const key = (h) => (h.id === "hs-jnfls" ? Q.highs[0].line - 0.5 : h.line || h.avg);
      order = Q.highs.map((h, i) => i).sort((a, b) => key(Q.highs[b]) - key(Q.highs[a]));
      return Q;
    }, (e) => { job = null; throw e; });
    return job;
  }
  const byId = (id) => (Q ? Q.juniors.find((x) => x.id === id) : null);

  // ---------- 一所初中：30 所高中各给了几个名额 ----------
  const hName = (h) => (h.id ? `<a href="#/schools/hs/${esc(h.id)}">${esc(h.n)}</a>` : esc(h.n));
  const jName = (j) => (j.id ? `<a href="#/schools/${esc(j.id)}">${esc(j.n)}</a>` : esc(j.n));
  const split = (j) => ({ has: order.filter((i) => j.v[i]), none: order.filter((i) => !j.v[i]) });
  const noneLine = (j, l) => (l.length ? `<p class="zb-sub">没有分给这所学校名额的高中：${l.map((i) => esc(Q.highs[i].n)).join("、")}。想考这些高中，走统招。</p>` : "");

  function juniorHTML(j) {
    const s = split(j);
    if (!s.has.length) return `<div class="zb-rh"><h3>${esc(j.full)}<small>${esc(j.d)}</small></h3></div><p class="zb-say">${Q.year} 年这所学校没有指标生名额，考高中走统招。</p>`;
    const top = Q.highs[s.has[0]], i0 = s.has[0];
    return `<div class="zb-rh"><h3>${esc(j.full)}<small>${esc(j.d)}</small></h3><p><b>${j.sum}</b> 个名额<span>${Q.year} 年，来自 ${s.has.length} 所高中</span></p></div>
      <p class="zb-say">怎么看这张表：第一行的名额写着 <b>${j.v[i0]}</b>，意思是${esc(j.n)}报${esc(top.n)}的学生里，按中考分数从高到低录取，最多录 <b>${j.v[i0]}</b> 人。下面每一行都这样看。</p>
      <div class="zb-tb"><table><thead><tr><th scope="col">高中</th><th scope="col">名额</th><th scope="col">指标生平均分</th><th scope="col">统招最低分</th></tr></thead>
      <tbody>${s.has.map((i) => { const h = Q.highs[i]; return `<tr><th scope="row">${hName(h)}${h.id === "hs-jnfls" ? "<small>分数含加试</small>" : ""}</th><td><b>${j.v[i]}</b></td><td>${Math.round(h.avg)}</td><td>${h.line || "—"}</td></tr>`; }).join("")}</tbody></table></div>
      ${noneLine(j, s.none)}${scoreNote()}${j.id ? `<p class="zb-sub"><a href="#/schools/${esc(j.id)}">看${esc(j.n)}的学校资料 →</a></p>` : ""}`;
  }
  const scoreNote = () => `<p class="zb-sub">指标生平均分是 ${Q.year} 年全市用指标生名额考进这所高中的学生的平均分，不是某一所初中的录取分。省实验中学的统招最低分 585 是中心校区（走读），东校区（寄宿）是 580。济南外国语学校的分数里有 150 分外语加试，不能和别的学校直接比。</p>`;

  // ---------- 一所高中：名额分给了哪些初中 ----------
  function groupsHTML(i) {
    return DS.map((d) => {
      const l = Q.juniors.filter((j) => j.d === d && j.v[i]).sort((a, b) => b.v[i] - a.v[i]);
      return l.length ? `<div class="zb-g"><h4>${d === "南山" ? "南部山区" : d}<small>${l.reduce((t, j) => t + j.v[i], 0)} 个</small></h4><ul>${l.map((j) => `<li>${jName(j)}<b>${j.v[i]}</b></li>`).join("")}</ul></div>` : "";
    }).join("");
  }
  function highLine(h) {
    return `${h.all ? `${Q.year} 年${esc(h.n)}一共招 ${h.all} 人，其中 <b>${h.plan}</b> 个名额提前分给了市区的初中` : `${Q.year} 年${esc(h.n)}拿出 <b>${h.plan}</b> 个名额分给市区的初中`}，实际录了 ${h.got} 人，平均 ${h.avg} 分。${h.line ? `走统招最低要 ${h.line} 分。` : ""}`;
  }
  const highHTML = (i) => { const h = Q.highs[i]; return `<div class="zb-rh"><h3>${hName(h)}</h3><p><b>${h.plan}</b> 个名额<span>${Q.year} 年，分给市区的初中</span></p></div><p class="zb-say">${highLine(h)}</p>${groupsHTML(i)}${scoreNote()}`; };

  // ---------- 放进学校页的两块 ----------
  // 初中的学校页：“初三考高中”那一块的上半截
  function sectionHTML(sc) {
    const j = byId(sc.id);
    if (!j || !j.sum) return "";
    const l = split(j).has, ul = (a) => `<ul class="zb-list">${a.map((i) => `<li>${hName(Q.highs[i])}<b>${j.v[i]}</b></li>`).join("")}</ul>`;
    return `<h3>指标生名额<small>${Q.year} 年</small></h3>
      <p class="xf-p">${DEF}</p>
      <p class="xf-p">${Q.year} 年有 ${l.length} 所高中给了${esc(j.n)}名额，一共 <b>${j.sum}</b> 个。<a href="#/schools/policy?to=zbs">谁能报、怎么录取 →</a></p>
      ${ul(l.slice(0, 9))}${l.length > 9 ? `<details class="xf-fold"><summary>看另外 ${l.length - 9} 所</summary>${ul(l.slice(9))}</details>` : ""}
      <p class="xf-links"><a href="#/schools/quota?s=${encodeURIComponent(j.id)}">看每所高中要考多少分 →</a></p>`;
  }
  const sumOf = (id) => (byId(id) || {}).sum || 0;
  function hsSectionHTML(sc) {
    const i = Q ? Q.highs.findIndex((h) => h.id === sc.id) : -1;
    if (i < 0) return "";
    return `<section class="xf-sec"><h2>指标生名额</h2><div><p class="xf-p">${highLine(Q.highs[i])}分给哪所初中的名额，就只录取哪所初中的学生。</p>
      <p class="xf-p">${DEF}<a href="#/schools/policy?to=zbs">谁能报、怎么录取 →</a></p>
      <details class="xf-fold"><summary>看每所初中分到几个</summary>${groupsHTML(i)}</details></div></section>`;
  }

  // ---------- 查询页 ----------
  function listHTML() {
    if (G.mode === "h") return `<ul class="zb-pick is-h">${order.map((i) => `<li><button type="button" class="${G.h === i ? "on" : ""}" aria-pressed="${G.h === i}" data-zb-h="${i}"><span>${esc(Q.highs[i].n)}</span><b>${Q.highs[i].plan}</b></button></li>`).join("")}</ul>`;
    const ws = G.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = (j) => (ws.length && ws.every((w) => `${j.n}${j.full}`.toLowerCase().includes(w)) ? 1 : 0); // 名字对得上的排在曾用名对得上的前面
    const l = Q.juniors.map((j, i) => [j, i]).filter(([j]) => (!G.d || j.d === G.d) && ws.every((w) => j._h.includes(w))).sort((a, b) => hit(b[0]) - hit(a[0]) || b[0].sum - a[0].sum);
    if (!l.length) return `<p class="zb-sub">名额表里没有这所学校。可能是新办的学校，还没有初三毕业生；章丘、长清、济阳、平阴、商河的名额由本区县另外分配。</p>`;
    return `<ul class="zb-pick">${l.map(([j, i]) => `<li><button type="button" class="${G.j === i ? "on" : ""}" aria-pressed="${G.j === i}" data-zb-j="${i}"><span>${esc(j.n)}${G.d ? "" : `<small>${esc(j.d)}</small>`}</span><b>${j.sum}</b></button></li>`).join("")}</ul>`;
  }
  const outHTML = () => (G.mode === "h" ? (G.h >= 0 ? highHTML(G.h) : `<p class="zb-empty">选一所高中，看它的名额分给了哪些初中。</p>`)
    : (G.j >= 0 ? juniorHTML(Q.juniors[G.j]) : `<p class="zb-empty">选一所初中，看 30 所高中各给了几个名额。</p>`));

  function render(el, queryStr) {
    rootEl = el;
    const p = new URLSearchParams(queryStr || "");
    if (p.has("s")) { G.mode = "j"; G.q = ""; G.d = ""; G.j = Q.juniors.findIndex((j) => j.id === p.get("s")); }
    if (p.has("h")) { G.mode = "h"; G.h = Q.highs.findIndex((h) => h.id === p.get("h")); }
    const icoX = window.QuanchengExamEngine.ICO.x;
    if (G.mode === "j" && G.j < 0 && !G.q) G.j = Q.juniors.findIndex((j) => j.id === "lixia-jinanwuzhong");
    if (G.h < 0) G.h = order[0];
    el.innerHTML = `${window.QCHighSchools ? window.QCHighSchools.topTabsHTML("quota") : ""}
      <header class="xf-h"><h1>指标生名额</h1><p>${DEF}<a href="#/schools/policy?to=zbs">谁能报、怎么录取 →</a></p></header>
      <section class="panel sc-sec zb zb-main"><div class="zb-seg" role="group" aria-label="查询方式"><button type="button" data-zb-m="j">按初中查</button><button type="button" data-zb-m="h">按高中查</button></div>
        <div class="zb-two"><div class="zb-side"><div id="zbTools"><div class="search sc-search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
            <input type="search" id="zbQ" value="${esc(G.q)}" placeholder="输入初中的名字" autocomplete="off" aria-label="输入初中的名字" />
            <button type="button" class="x-ic ${G.q ? "" : "hidden"}" data-zb-clear aria-label="清空">${icoX}</button></div>
          <div class="rx-opts zb-ds" role="group" aria-label="选区">${[""].concat(DS.filter((d) => Q.juniors.some((j) => j.d === d))).map((d) => `<button type="button" data-zb-d="${d}">${d === "" ? "全部" : d === "南山" ? "南部山区" : d.replace(/区$/, "")}</button>`).join("")}</div></div>
          <p class="zb-hd"><span></span><span>名额总数</span></p><div id="zbList"></div></div>
        <div class="zb-out" id="zbOut" aria-live="polite"></div></div>
      </section>
      <p class="xf-foot">这是 ${Q.year} 年的名额：30 所高中，分给市区 ${Q.juniors.length} 所初中，一共 ${Q.total.toLocaleString()} 个。名额每年都变，新一年的在 6 月底公布，报志愿时以当年公布的为准。</p>`;
    document.title = "指标生名额查询 - 济南学府 - 济南本地题库";
    bind(); paint(true);
  }
  function paint(all) {
    const $ = (s) => rootEl.querySelector(s);
    rootEl.querySelectorAll("[data-zb-m]").forEach((b) => { const on = b.dataset.zbM === G.mode; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    rootEl.querySelectorAll("[data-zb-d]").forEach((b) => { const on = b.dataset.zbD === G.d; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $("#zbTools").classList.toggle("hidden", G.mode === "h");
    $(".zb-hd span").textContent = G.mode === "h" ? "高中" : "初中";
    if (all) $("#zbList").innerHTML = listHTML();
    else $("#zbList").querySelectorAll("button").forEach((b) => { const on = b.dataset.zbJ === String(G.j) && G.mode === "j" || b.dataset.zbH === String(G.h) && G.mode === "h"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $("#zbOut").innerHTML = outHTML();
  }
  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("input", (e) => {
      if (e.target.id !== "zbQ") return;
      G.q = e.target.value;
      rootEl.querySelector("[data-zb-clear]").classList.toggle("hidden", !G.q);
      rootEl.querySelector("#zbList").innerHTML = listHTML();
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest && e.target.closest("[data-zb-m],[data-zb-d],[data-zb-j],[data-zb-h],[data-zb-clear]");
      if (!b || !rootEl || !rootEl.contains(b)) return;
      const s = b.dataset;
      if ("zbClear" in s) { G.q = ""; const q = rootEl.querySelector("#zbQ"); q.value = ""; q.focus(); b.classList.add("hidden"); return paint(true); }
      if (s.zbM) { G.mode = s.zbM; return paint(true); }
      if ("zbD" in s) { G.d = s.zbD; return paint(true); }
      if (s.zbJ) G.j = +s.zbJ; else G.h = +s.zbH;
      paint(false);
      // 手机上名单在上、结果在下：选好以后直接滚到结果
      if (window.matchMedia("(max-width: 900px)").matches) rootEl.querySelector("#zbOut").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // ---------- 大白话讲解 ----------
  // “什么是指标生”的说明，网站主人定的原文，一个字都不要改；所有页面都用这一句（别的文件用 QCQuota.DEF）
  const DEF = "一些高中把一部分录取名额提前给到一些初中，学生们用中考分数去争自己学校所分到的名额。如果争到了，在统招之前就会被录取，这就是指标生。";
  // 全部用小明一个人的经历讲：名额、日期、分数线都是 2026 年真实的，小明的分数和名次是编的
  function explainHTML() {
    const st = (no, n, t, win) => `<div class="pol-st${win ? " is-win" : ""}"><span>第${no}志愿</span><b>${n}</b><p>${t}</p></div>`;
    const qa = (q, h) => `<details class="xf-qa"><summary><b>${q}</b></summary><div>${h}</div></details>`;
    return `<section class="xf-sec zb" id="polQuota"><h2>什么是指标生</h2><div>
      <p class="zb-lead">${DEF}</p>
      <details class="xf-fold zb-eg"><summary>看一个完整的例子：小明是怎么争到名额的</summary>
      <p class="zb-say">小明在燕山中学读初三，2026 年参加中考。</p>
      <ol class="zb-def">
        <li><h3>高中把一些名额给了燕山中学<small>6 月 30 日公布</small></h3>
          <p>省实验中学 2026 年一共招 1700 人。它先从里面拿出 946 个名额，分给市区的各所初中。小明所在的燕山中学，分到了 28 个。</p>
          <p><b>这 28 个名额，就叫“指标”。</b>意思是：省实验中学留出 28 个位置，只录取燕山中学的学生，别的初中的学生不能用。</p>
          <p>给燕山中学名额的高中，不止省实验中学一所，一共有 30 所：</p>
          <div class="zb-flow is-in">
            <ul><li><b>省实验中学</b><strong>28<i>个</i></strong></li><li><b>山师附中</b><strong>16<i>个</i></strong></li><li><b>济南一中</b><strong>25<i>个</i></strong></li><li class="is-more"><b>另外 27 所高中</b><strong>309<i>个</i></strong></li></ul>
            <div class="zb-from"><b>燕山中学</b><span>一共分到</span><strong>378 个</strong><span>只给燕山中学的学生用</span></div>
          </div>
          <p><b>用这些名额，被高中提前录取的学生，就叫“指标生”。</b>小明想当指标生，就要走下面这几步。</p></li>

        <li><h3>小明考完中考，考了 560 分<small>6 月中考</small></h3>
          <p>报指标生不用另外考试，看的就是中考分数。但是不和全市的学生比，<b>只和燕山中学报指标生的同学比</b>。在这些同学里，小明排第 50 名。</p></li>

        <li><h3>小明能报吗？能</h3>
          <p>小明是应届初三学生，一直在燕山中学读书，就可以报。不用老师推荐，也不是只有成绩最好的学生才能报，大部分应届初三学生都能报。只要过三条线，小明都过了：</p>
          <ol class="zb-3">
            <li><b>中考总分到线</b><span>2026 年要到 435 分，满分是 660 分。小明考了 560 分，过了。</span></li>
            <li><b>小四门和综合素质评价</b><span>生物、地理、历史、道德与法治，还有综合素质评价，都要 C 级或者更好。小明都是 B 级，过了。</span></li>
            <li><b>四项考查都合格</b><span>信息科技、综合实验操作、艺术、综合实践活动。小明都合格，过了。</span></li>
          </ol></li>

        <li><h3>小明选了 3 所高中<small>7 月 9 日—10 日，上网填</small></h3>
          <p>这时候中考成绩已经出来了。报指标生，<b>最多可以选 3 所高中</b>，只能从给了燕山中学名额的 30 所里面选，最想去的填在最前面。小明这样填：</p>
          <div class="pol-steps-4 zb-st">${st("一", "省实验中学", "给了燕山中学 28 个名额")}${st("二", "山师附中", "给了燕山中学 16 个名额")}${st("三", "济南一中", "给了燕山中学 25 个名额")}</div></li>

        <li><h3>燕山中学的同学排队录取<small>7 月 11 日—16 日</small></h3>
          <p>燕山中学报了指标生的同学，按中考分数从高到低排队，<b>分数高的先录取</b>。小明排第 50 名，前面有 49 个同学：28 个录到省实验中学，10 个录到山师附中，另外 11 个录到别的高中。然后轮到小明，按他填的先后，一所一所往下看：</p>
          <div class="pol-steps-4 zb-st">${st("一", "省实验中学：没录上", "一共 28 个名额，已经被前面的同学用完了，接着看第二志愿。")}${st("二", "山师附中：录上了", "一共 16 个名额，前面的同学用了 10 个，还剩 6 个，小明被录取。", 1)}${st("三", "济南一中：不用看了", "第二志愿已经录上了，第三志愿不再看。")}</div></li>

        <li><h3>小明成了山师附中的“指标生”<small>7 月 17 日出结果</small></h3>
          <p>山师附中给了燕山中学 16 个名额，小明用了其中 1 个，被提前录取了。<b>小明就是山师附中的指标生，高中定下来了。</b></p></li>

        <li><h3>小明不用再参加统招<small>统招 7 月 19 日才开始</small></h3>
          <p>“统招”就是把全市的考生放在一起，不管是哪所初中的，都按中考分数从高到低录取。7 月 19 日—20 日填志愿，7 月 21 日—24 日录取。<b>统招还没开始，小明就已经有高中了</b>，所以不用再报，也不能再报。</p>
          <p>同样是 560 分，走指标生和只走统招，结果不一样：</p>
          <div class="pol-steps-4 zb-st is-2">
            <div class="pol-st is-win"><b>走指标生：上了山师附中</b><p>只和燕山中学的同学比。山师附中给了 16 个名额，轮到小明的时候还有，就录上了。</p></div>
            <div class="pol-st"><b>只走统招：上不了山师附中</b><p>要和全市的考生比。山师附中 2026 年统招最低要 566 分，小明 560 分，差 6 分。</p></div>
          </div></li>

        <li><h3>假如 3 所都没录上呢？还有统招</h3>
          <p>假如这 3 所高中给燕山中学的名额，都被前面的同学用完了，小明就没有录上指标生。这没有关系，7 月 19 日—20 日他再去报统招，最多填 7 个志愿，和没有报过指标生的同学完全一样。<b>所以报指标生，等于多了一次机会。</b></p></li>
      </ol>

      <p class="zb-sub">学校、名额、日期和分数线都是 2026 年的，小明是为了讲明白编的例子。</p></details>

      <h3>它和统招有什么不一样</h3>
      <div class="zb-tb is-vs"><table><thead><tr><td></td><th scope="col">指标生</th><th scope="col">统招</th></tr></thead><tbody>
        <tr><th scope="row">谁先谁后</th><td><b>先录取</b>，7 月 17 日出结果</td><td>后录取，7 月 19 日才开始填志愿</td></tr>
        <tr><th scope="row">和谁竞争</th><td><b>只和自己同校的学生竞争名额</b></td><td>和全市的考生竞争名额</td></tr>
        <tr><th scope="row">用什么名额</th><td>高中提前给自己初中的名额</td><td>高中剩下的名额</td></tr>
        <tr><th scope="row">看什么分数</th><td>中考分数</td><td>中考分数</td></tr>
        <tr><th scope="row">能填几所</th><td>最多 3 所高中</td><td>最多 7 个志愿</td></tr>
        <tr><th scope="row">要多少分</th><td>省实验平均 579 分<br>山师附中平均 551 分<br>济南一中平均 524 分</td><td>省实验最低 585 分（走读）、580 分（住校）<br>山师附中最低 566 分<br>济南一中最低 541 分</td></tr>
        <tr><th scope="row">没录上怎么办</th><td>接着报统招</td><td>还可以报 7 月 27 日的征集志愿</td></tr>
      </tbody></table></div>
      <p class="zb-say">看“要多少分”这一行：这三所高中，指标生的平均分，比统招的最低分还要低。所以想进同一所高中，走指标生需要的分数一般会少一些。</p>

      <h3>自己的初中分到几个名额</h3>
      <p class="zb-say">每所初中分到的名额不一样。2026 年有 30 所公办高中拿出名额，一共 13541 个，市区的公办初中、民办初中几乎都分到了。民办高中没有指标生名额。一所高中不会给每所初中都分，所以要先查自己的初中。</p>
      <p><a class="btn btn-primary" href="#/schools/quota">查自己的初中分到几个名额 →</a></p>

      <h3>还想知道的</h3>
      <div class="xf-qas">
      ${qa("成绩中等，能用指标生吗？", `<p>能。假如燕山中学有个同学叫小红，考了 490 分，上不了省实验中学和山师附中。但是燕山中学还分到了济南七中 20 个名额、济南九中 20 个、济南十一中 13 个、济南回民中学 10 个，小红可以从这些高中里选 3 所。</p><p>2026 年，这四所高中的指标生平均分在 463 到 489 分之间。济南七中统招最低要 513 分，指标生平均 489 分，少了 24 分。</p>`)}
      ${qa("哪些学生不能报指标生？", `<p>下面四种学生不能报指标生，可以走统招：</p><ul class="zb-note">
        <li>往届生，也就是复读的学生。</li>
        <li>初三才转学过来的学生。跟着父母工作调动转来的，可以报。</li>
        <li>在外地读初中，回济南参加中考的学生。</li>
        <li>学籍和户口不在同一个地方，选了按户口所在地报志愿的学生。</li></ul>`)}
      ${qa("填志愿之前，还要知道什么？", `<ul class="zb-note">
        <li><b>3 所都要填真心愿意去读的。</b>被指标生录取以后，就不能再报统招了。</li>
        <li><b>没录上，要自己重新填统招。</b>电脑不会自动转过去，7 月 19 日—20 日要再填一次。</li>
        <li><b>只有这一次能用。</b>指标生只在 7 月 9 日—10 日填。这次没有填，后面就不能再用这些名额了。</li>
        <li><b>特长生排在指标生前面。</b>“3+4”、艺体特长生和指标生在同一批填。先录“3+4”，再录特长生，最后录指标生。前面录上了，后面就不再看。</li>
        <li><b>报济南外国语学校，要多考一场。</b>除了中考，还要参加这所学校的外语测试。</li>
        <li><b>没用完的名额，归到统招里。</b>2026 年剩下 253 个，都转给了统招。</li>
        <li><b>从 2026 年开始能填 3 所。</b>以前只能填 1 所，没录上就只能走统招。</li></ul>`)}
      </div>
      <p class="zb-sub">以上是 2026 年市区的规定，章丘、长清、济阳、平阴、商河的名额由本区县另外分配。新一年的规定一般在 5 月公布，报志愿时以当年的为准。从 2027 年起，学籍和户口在济南不同区县的学生，原则上都按学籍所在的区县报名。</p>
    </div></section>`;
  }

  // 已经在政策页上时，点“什么是指标生”直接滚过去
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href$="policy?to=zbs"]'), t = a && document.getElementById("polQuota");
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  window.QCQuota = { ensureLoaded, ready, render, DEF, explainHTML, sectionHTML, hsSectionHTML, sumOf };
})();
