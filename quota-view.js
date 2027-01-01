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
      <p class="xf-p">${Q.year} 年有 ${l.length} 所高中，从自己的招生名额里拿出一部分，专门留给${esc(j.n)}的学生，一共 <b>${j.sum}</b> 个。报名的学生按中考分数从高到低录取，录上的就叫“指标生”。指标生在统招之前录取，录上了就不用再参加统招。<a href="#/schools/policy?to=zbs">什么是指标生？</a></p>
      ${ul(l.slice(0, 9))}${l.length > 9 ? `<details class="xf-fold"><summary>看另外 ${l.length - 9} 所</summary>${ul(l.slice(9))}</details>` : ""}
      <p class="xf-links"><a href="#/schools/quota?s=${encodeURIComponent(j.id)}">看每所高中要考多少分 →</a></p>`;
  }
  const sumOf = (id) => (byId(id) || {}).sum || 0;
  function hsSectionHTML(sc) {
    const i = Q ? Q.highs.findIndex((h) => h.id === sc.id) : -1;
    if (i < 0) return "";
    return `<section class="xf-sec"><h2>指标生名额</h2><div><p class="xf-p">${highLine(Q.highs[i])}分给哪所初中的名额，就只录取哪所初中的学生；通过这些名额、在统招之前录取的学生，叫指标生。<a href="#/schools/policy?to=zbs">什么是指标生？</a></p>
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
      <header class="xf-h"><h1>指标生名额</h1><p>${LEAD}<a href="#/schools/policy?to=zbs">谁能报、怎么录取 →</a></p></header>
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
  const LEAD = "“指标”就是名额：一些高中从自己的招生名额里拿出一部分，提前分给各所初中，专门录取这所初中的学生。通过这些名额，在<b>统招之前</b>就被录取的学生，叫指标生。";
  function explainHTML() {
    const when = [
      ["6 月", "中考", "报指标生不用另外考试，和大家考同一份卷子，看的就是中考分数。只有报济南外国语学校的，还要多考一场外语测试。"],
      ["6 月 30 日", "公布名额", "每所初中分到了哪几所高中的名额，各有几个，这一天都能看到。"],
      ["7 月 9 日—10 日", "填指标生志愿", "这时候中考成绩已经出来了。上网填，最多填 3 所高中。"],
      ["7 月 11 日—16 日", "录取指标生", "每所初中各排各的队，按中考分数从高到低录取。"],
      ["7 月 17 日", "看结果", "<b>录上了：</b>高中就定了，后面的统招不用报，也不能再报。<br><b>没录上：</b>接着报统招，不受影响。"],
      ["7 月 19 日—20 日", "统招才开始填志愿", "没录上指标生的，和没有报指标生的，这时候一起填统招，最多填 7 个志愿。7 月 21 日—24 日录取。"]
    ];
    return `<section class="xf-sec zb" id="polQuota"><h2>什么是指标生</h2><div>
      <ol class="zb-def">
        <li><h3>什么叫“指标”？</h3>
          <p><b>指标就是名额，是高中给初中的招生名额。</b>每年都有一些高中，从自己的招生名额里先拿出一部分，分给各所初中。给这所初中几个、给那所初中几个，都提前定好。分给哪所初中的，就只录取哪所初中的学生。</p>
          <p class="is-eg">比如省实验中学，2026 年一共招 1700 人。它先拿出 946 个名额，分给市区的初中，其中燕山中学分到 28 个。意思就是：省实验留出 28 个位置，专门录取燕山中学的学生。这 28 个名额，就叫“指标”。</p>
      <div class="zb-flow">
        <div class="zb-from"><b>省实验中学</b><span>2026 年一共招 1700 人</span><strong>946 个</strong><span>名额先分给市区的初中</span></div>
        <ul><li><b>燕山中学</b><strong>28<i>个</i></strong></li><li><b>育英中学</b><strong>20<i>个</i></strong></li><li><b>济南五中</b><strong>14<i>个</i></strong></li><li><b>历元学校</b><strong>5<i>个</i></strong></li><li class="is-more">其他初中<br>有多有少</li></ul>
      </div></li>
        <li><h3>什么叫“指标生”？</h3>
          <p><b>通过这些名额，被高中提前录取的学生，就叫指标生。</b></p>
          <p class="is-eg">还是刚才的例子。燕山中学报省实验的学生，按中考分数从高到低排队，排在前面的先录取，最多录取 28 个。录取的这些学生，就是省实验的指标生。</p></li>
        <li><h3>为什么说是“提前”录取？</h3>
          <p><b>因为指标生录取完了，统招才开始。</b>“统招”就是全市的考生放在一起，不管是哪所初中的，都按中考分数从高到低录取。</p>
          <p class="is-eg">2026 年，指标生是 7 月 11 日—16 日录取，统招是 7 月 21 日—24 日录取。</p></li>
        <li><h3>录上了会怎样？没录上呢？</h3>
          <p><b>录上了，高中就定下来了，不用再参加统招。</b>没录上，接着参加统招，不受影响，等于多了一次机会。</p></li>
        <li><h3>自己怎么报？</h3>
          <p><b>中考成绩出来以后，自己选高中，最多选 3 所。</b>要在给了自己初中名额的高中里选，按想去的先后填好。不用老师推荐，大部分应届初三学生都能报。</p></li>
      </ol>
      <p class="zb-lead">连起来就是一句话：<b>一些高中把一部分名额提前分给各所初中，学生用中考分数去争自己初中的名额，争到了，统招还没开始就被录取了，这就是指标生。</b></p>

      <h3>看一个完整的例子</h3>
      <p class="zb-say">假设小明是燕山中学的初三学生，中考考了 575 分，想上省实验：</p>
      <div class="pol-steps-4 zb-st is-2">
        <div class="pol-st is-win"><b>先走指标生：录上了</b><p>只和燕山中学报省实验的同学比。小明排第 20 名，燕山中学有 28 个名额，所以他被录取了。这时候统招还没有开始，他已经是省实验的学生，不用再报统招。</p></div>
        <div class="pol-st"><b>如果只有统招：上不了</b><p>要和全市的考生一起比。省实验 2026 年统招，走读最低要 585 分，住校最低要 580 分，575 分不够。</p></div>
      </div>
      <p class="zb-sub">小明是为了讲明白编的例子。每年、每所初中，排到第几名能录上都不一样。</p>

      <h3>先后次序（2026 年）</h3>
      <ol class="xf-when is-s">${when.map(([t, h, p]) => `<li><span>${t}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("")}</ol>

      <h3>它和统招有什么不一样</h3>
      <div class="zb-tb is-vs"><table><thead><tr><td></td><th scope="col">指标生</th><th scope="col">统招</th></tr></thead><tbody>
        <tr><th scope="row">谁先谁后</th><td><b>先录取</b>，7 月 17 日出结果</td><td>后录取，7 月 19 日才开始填志愿</td></tr>
        <tr><th scope="row">和谁比分数</th><td><b>只和自己初中的同学比</b></td><td>和全市的考生一起比</td></tr>
        <tr><th scope="row">用什么名额</th><td>提前分给自己初中的名额</td><td>高中剩下的名额</td></tr>
        <tr><th scope="row">看什么分数</th><td>中考分数</td><td>中考分数</td></tr>
        <tr><th scope="row">能填几所</th><td>最多 3 所高中</td><td>最多 7 个志愿</td></tr>
        <tr><th scope="row">要多少分</th><td>省实验平均 579 分<br>山师附中平均 551 分<br>济南一中平均 524 分</td><td>省实验最低 585 分（走读）、580 分（住校）<br>山师附中最低 566 分<br>济南一中最低 541 分</td></tr>
        <tr><th scope="row">没录上怎么办</th><td>接着报统招</td><td>还可以报 7 月 27 日的征集志愿</td></tr>
      </tbody></table></div>
      <p class="zb-say">看“要多少分”这一行：2026 年这三所高中，指标生的平均分，比统招的最低分还要低。所以想进同一所高中，走指标生需要的分数一般会少一些。</p>

      <h3>哪些高中有指标生名额</h3>
      <p class="zb-say">2026 年有 30 所公办高中拿出名额，一共 13541 个，市区的初中几乎都分到了。最后录取了 13288 人。民办高中没有指标生名额。一所高中不会给每所初中都分，所以要先查自己的初中分到了哪几所高中的名额。</p>
      <p><a class="btn btn-primary" href="#/schools/quota">查自己的初中分到几个名额 →</a></p>

      <h3>每个人都能报吗</h3>
      <p class="zb-say"><b>大部分应届初三学生都能报，不是只给成绩最好的学生，也不用老师推荐。</b>公办初中、民办初中的学生都可以。但是要先过三条线：</p>
      <ol class="zb-3">
        <li><b>中考总分过线</b><span>达到普通高中志愿填报指导线。2026 年是 435 分（满分 660 分）。</span></li>
        <li><b>小四门和综合素质评价</b><span>生物、地理、历史、道德与法治，还有综合素质评价总评，都要 C 级或者更好。</span></li>
        <li><b>四项考查都合格</b><span>信息科技、综合实验操作、艺术、综合实践活动。</span></li>
      </ol>
      <div class="zb-no"><b>这四种学生不能报指标生，可以走统招：</b><ul>
        <li>往届生，也就是复读的学生。</li>
        <li>初三才转学过来的学生。跟着父母工作调动转来的，可以报。</li>
        <li>在外地读初中，回济南参加中考的学生。</li>
        <li>学籍和户口不在同一个地方，选了按户口所在地报志愿的学生。</li></ul></div>

      <h3>能报，就一定能录上吗</h3>
      <p class="zb-say">不一定。过了三条线，只是有资格报。能不能录上，看两件事：<b>自己的初中分到几个名额</b>，和<b>自己在本校排第几</b>。</p>
      <p class="zb-say">比如一所高中给了这所初中 10 个名额，报这所高中的同学里，分数排在前 10 名，就能录上。在本校排第 11 名，也还有机会，因为前面可能有同学报了别的高中。</p>
      <p class="zb-say">省实验这样的高中，要在本校排得很靠前才行。成绩中等的学生也用得上指标生：济南七中、九中、十一中、回民中学都有名额，2026 年这四所的指标生平均分在 463 到 489 分之间。</p>

      <h3>填了 3 所高中，怎么录取</h3>
      <p class="zb-say">比如小红的初中分到：省实验 2 个名额，山师附中 3 个，济南一中 5 个。小红在本校考第 5 名，三个志愿按顺序填了省实验、山师附中、济南一中。</p>
      <div class="pol-steps-4 zb-st">
        <div class="pol-st"><b>1. 先按分数排队</b><p>本校同学按中考分数从高到低，一个一个来。前 4 名先录，然后轮到小红。</p></div>
        <div class="pol-st"><b>2. 看第一个志愿</b><p>省实验的 2 个名额已经被前面的同学用完了，接着看她的第二个志愿。</p></div>
        <div class="pol-st is-win"><b>3. 看第二个志愿</b><p>山师附中有 3 个名额，前面只用了 1 个。小红录取，第三个志愿不再看。</p></div>
      </div>

      <h3>填之前要知道的</h3>
      <ul class="zb-note">
        <li><b>录上了就定了。</b>被指标生录取以后，不能再报统招。所以三个志愿都要填真心愿意去读的学校。</li>
        <li><b>没录上，不影响后面。</b>三所高中都没录上，还可以报统招。电脑不会自动转过去，7 月 19 日—20 日要自己重新填。</li>
        <li><b>只有这一次能用。</b>指标生名额只在 7 月 9 日—10 日这一批填。这次没有填，后面就不能再用了。</li>
        <li><b>特长生排在指标生前面。</b>“3+4”、艺体特长生和指标生在同一批填。先录“3+4”，再录特长生，最后录指标生。前面录上了，后面就不再看。</li>
        <li><b>没用完的名额，归到统招里。</b>2026 年剩下 253 个，都转给了统招。</li>
        <li><b>从 2026 年开始能填 3 所。</b>以前只能填 1 所，没录上就只能走统招。</li>
      </ul>
      <p class="zb-sub">以上是 2026 年市区的规定，章丘、长清、济阳、平阴、商河的名额由本区县另外分配。新一年的规定一般在 5 月公布，报志愿时以当年的为准。从 2027 年起，学籍和户口在济南不同区县的学生，原则上都按学籍所在的区县报名。</p>
    </div></section>`;
  }

  // 已经在政策页上时，点“什么是指标生”直接滚过去
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href$="policy?to=zbs"]'), t = a && document.getElementById("polQuota");
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  window.QCQuota = { ensureLoaded, ready, render, explainHTML, sectionHTML, hsSectionHTML, sumOf };
})();
