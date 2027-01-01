/*
 * 综合评价招生（以前叫推荐生）：#/zongping
 * 资料在 data/highschools.js 每所高中的 zongping2026 里：scope 招谁、need 条件、written 笔试、interview 面试、pick 怎么录取、req 生物地理要求
 */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const S = { bio: "", geo: "", zs: "", open: "" };
  let LIST = [], SUM = {}, rootEl = null, bound = false;

  const LV = ["A", "B", "C", "D"], up = (v, min) => LV.indexOf(v) <= LV.indexOf(min);
  // 生物、地理要求：短说法 + 判断
  const REQ = {
    bothA: ["两科都是 A", (b, g) => b === "A" && g === "A"],
    eitherA_or_B: ["一科 A，另一科 B 或更好", (b, g) => (b === "A" && up(g, "B")) || (g === "A" && up(b, "B"))],
    bioA_geoC: ["一科 A，另一科 C 或更好", (b, g) => (b === "A" && up(g, "C")) || (g === "A" && up(b, "C"))],
    bothB: ["两科都是 B 或更好", (b, g) => up(b, "B") && up(g, "B")]
  };
  const reqOf = (sc) => REQ[sc.zongping2026.req] || REQ[Object.keys(REQ).find((k) => String(sc.zongping2026.req).startsWith(k))] || ["看招生简章", () => true];

  // 山师附中分两个方向，说清楚能报哪一个
  const sideOf = (sc) => (sc.id !== "hs-ssfz" ? "" : S.bio === "A" && S.geo === "A" ? "" : S.bio === "A" ? "科学方向" : "人文方向");
  const ready = () => S.bio && S.geo && S.zs;
  const can = (sc) => S.zs === "A" && reqOf(sc)[1](S.bio, S.geo);
  // 省实验的“双高”项目，有特长的学生可以放宽生物、地理
  const maybe = (sc) => sc.id === "hs-shengshiyan" && S.zs === "A" && !can(sc);

  function rowHTML(sc) {
    const z = sc.zongping2026, ok = ready() ? can(sc) : null, line = sc.id === "hs-jnfls" ? "另算" : (sc.scores || {}).y2026 || "—";
    const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : "");
    return `<details class="xf-zr${ok === false && !maybe(sc) ? " is-no" : ""}" data-zp="${esc(sc.id)}"${S.open === sc.id ? " open" : ""}>
      <summary><b>${esc(sc.name)}</b><span class="is-n"><i>招</i>${z.quota2026} 人</span><span class="is-r"><i>生物、地理</i>${reqOf(sc)[0]}</span><span class="is-l"><i>统招线</i>${line}</span>${ok === null ? "" : `<em class="rx-v ${ok ? "is-yes" : maybe(sc) ? "is-part" : "is-none"}">${ok ? `能报${sideOf(sc)}` : maybe(sc) ? "有特长才行" : "报不了"}</em>`}</summary>
      <div><dl class="xf-dl">${row("招谁", z.scope)}${row("条件", z.need)}${row("笔试", z.written)}${row("面试", z.interview)}${row("怎么录取", z.pick)}</dl>
        <p class="xf-links"><a href="#/schools/hs/${esc(sc.id)}">看这所学校 →</a></p></div>
    </details>`;
  }

  function listHTML() {
    const l = ready() ? [...LIST.filter(can), ...LIST.filter((x) => !can(x))] : LIST, n = ready() ? LIST.filter(can).length : 0;
    const say = !ready() ? "" : S.zs !== "A" ? "<b>这 12 所都要求综合素质评价总评是 A，所以都报不了。</b>还可以走指标生和统招，那两条路不要求 A。"
      : n ? `<b>能报的有 ${n} 所${n > 1 ? "，一般只能从里面选 1 所" : ""}。</b>${n < LIST.length ? "报不了的排在后面。" : ""}`
        : "<b>生物、地理的等级不够，这 12 所一般都报不了。</b>只有省实验的“双高”项目，对有特长的学生可以放宽。还可以走指标生和统招，那两条路对等级的要求低一些。";
    return `${say ? `<p class="xf-p xf-zs">${say}</p>` : ""}
      <div class="xf-zl${ready() ? " is-ck" : ""}"><p class="xf-zh" aria-hidden="true"><span>高中</span><span>招多少人</span><span>生物、地理要求</span><span>统招线</span></p>${l.map(rowHTML).join("")}</div>
      <p class="xf-note">点一所学校，看它怎么考。“统招线”是这所高中 2026 年中考统招的最低分，可以用来比较考进去有多难；济南外国语学校的分数要加外语测试，不能直接比，所以写“另算”。济南中学两个校区用同一份卷子，合在一起算一所。</p>`;
  }

  function pickHTML() {
    const g = (k, t, l) => `<div class="xf-fr"><span>${t}</span><div role="group" aria-label="${t}">${l.map(([v, n]) => `<button type="button" class="${S[k] === v ? "on" : ""}" aria-pressed="${S[k] === v}" data-zp-k="${k}" data-zp-v="${v}">${n}</button>`).join("")}</div></div>`;
    const lv = [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D 或更低"]];
    return `<div class="xf-zp" id="zpPick">${g("bio", "生物等级", lv)}${g("geo", "地理等级", lv)}${g("zs", "综合素质评价", [["A", "总评是 A"], ["X", "不是 A"]])}</div>`;
  }

  function page(el) {
    const dl = (l) => `<dl class="xf-dl">${l.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
    const sec = (t, h, id) => `<section class="xf-sec"${id ? ` id="${id}"` : ""}><h2>${t}</h2><div>${h}</div></section>`;
    const tr = (a, b, c) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`;
    const pr = (s, t) => `<a href="#/practice?s=${encodeURIComponent(s)}&g=${encodeURIComponent("九年级")}">${t}</a>`;
    el.innerHTML = `${window.QCHighSchools.topTabsHTML("")}
      <header class="xf-h"><h1>综合评价招生<small>以前叫“推荐生”</small></h1><p>12 所高中在 5 月先考一次。<b>录上了，就不用参加 6 月的中考；没录上，照常参加中考，什么都不影响。</b>2026 年一共招 ${SUM.total.toLocaleString()} 人，比 2025 年的 ${SUM.last} 人多。</p></header>
      <article class="panel xf-sheet">
        ${sec("谁能报", dl([
      ["哪里的学生", "市区的应届初三学生：历下、市中、槐荫、天桥、历城、高新、南部山区。大学城实验高中还给长清区的学生留了 90 个名额。"],
      ["综合素质评价", "初中三年的总评要是 <b>A</b>。"],
      ["生物、地理", "初二考的等级要够。每所高中要求不一样，最严的两科都要 A，最松的两科 B 就行。"],
      ["四项考查", "信息科技、综合实验操作、艺术、综合实践活动，都要合格。"],
      ["还要交什么", "报名表、自荐信、成长记录和老师的推荐信，由自己的初中审核同意。从 2026 年起，不再给每所初中分推荐名额，符合条件的学生都可以报。"],
      ["能报几所", "只能报 <b>1</b> 所。有两组例外，可以两所一起报：济钢高中和济南实验高级中学，济南西城实验中学和济南医学中心实验中学。"]
    ]))}
        ${sec("能报哪几所", `<p class="xf-big">选生物、地理和综合素质评价的等级，看哪几所能报。</p>${pickHTML()}<div id="zpList">${listHTML()}</div>`, "zpWho")}
        ${sec("什么时候考", `<ol class="xf-when">${[
      ["5 月 7 日前后", "出招生简章", "12 所高中同时公布招多少人、要什么条件、怎么考。"],
      ["5 月 11 日—12 日", "网上报名", "每天 9:00—17:00，在济南市教育招生考试院的网站报名，上传材料。初中先审核，高中再审核。"],
      ["5 月 16 日—17 日", "笔试和面试", "16 日笔试。笔试成绩在前面的，当天或者第二天面试。"],
      ["5 月 17 日—21 日", "公布名单", "名单公布 3 个工作日，没有问题就正式录取。"]
    ].map(([a, b, c]) => `<li><span>${a}</span><div><h3>${b}</h3><p>${c}</p></div></li>`).join("")}</ol>`)}
        ${sec("和中考有什么不一样", `<div class="xf-tb is-vs"><table><thead><tr><td></td><th scope="col">综合评价招生</th><th scope="col">中考</th></tr></thead><tbody>
          ${tr("谁出题", "每所高中自己出题、自己改卷", "全市用同一份卷子")}
          ${tr("考什么", "语文、数学、英语、物理、化学，各校侧重不同。历城二中只考数学、物理、化学", "这五科，再加体育")}
          ${tr("题目难度", "不只考课本，更看重灵活运用和推理", "以课本为主")}
          ${tr("有没有面试", "有", "没有")}
          ${tr("分数线", "各校自己定，不对外公布", "每所高中都公布")}
        </tbody></table></div>`)}
        ${sec("怎么准备", dl([
      ["初二", "先把生物、地理考好。等级不够，初三成绩再好也报不了。"],
      ["三年都要注意", "综合素质评价的总评要到 A。平时的活动、实验、社会实践，都要认真完成。"],
      ["初三", `重点练数学、物理、化学的难题，多想“为什么这样做”。<span class="xf-links">${pr("数学", "练数学 →")}${pr("物理", "练物理 →")}${pr("化学", "练化学 →")}${pr("英语", "练英语 →")}</span>`],
      ["面试", "准备 2 分钟的自我介绍，讲一件自己真正做过的事。平时练习把想法分成几点，一点一点说清楚。报济南外国语学校的，还要练习用英语表达。"],
      ["两手准备", "没录上，还有中考。所以一边准备它，一边照常准备中考。"]
    ]))}
      </article>
      <p class="xf-foot">以上是 2026 年的规定，每年都会变。新一年的招生简章一般在 5 月上旬公布，报名时以当年的为准。</p>`;
    document.title = "综合评价招生（推荐生） - 济南学府 - 济南本地题库";
  }

  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", (e) => {
      const b = e.target.closest && e.target.closest("[data-zp-k]");
      if (!b || !rootEl || !rootEl.contains(b)) return;
      const k = b.dataset.zpK;
      S[k] = S[k] === b.dataset.zpV ? "" : b.dataset.zpV;
      b.parentNode.querySelectorAll("button").forEach((x) => { const on = x.dataset.zpV === S[k]; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
      rootEl.querySelector("#zpList").innerHTML = listHTML();
    });
    document.addEventListener("toggle", (e) => {
      const d = e.target;
      if (d.matches && d.matches(".xf-zr") && rootEl && rootEl.contains(d)) S.open = d.open ? d.dataset.zp : (S.open === d.dataset.zp ? "" : S.open);
    }, true);
  }

  async function render(el, queryStr) {
    rootEl = el;
    const H = window.QCSchools && window.QCSchools._h;
    if (H && H.setInactive) H.setInactive();
    bind();
    const to = new URLSearchParams(queryStr || "").get("target") || "";
    S.open = to;
    if (!LIST.length) {
      el.innerHTML = `<div class="page-t"><div><h1>综合评价招生</h1></div></div><div class="x-load"><i></i></div>`;
      try {
        const [d] = await Promise.all([window.QCHighSchools.ensureLoaded(), H && H.ensureLoaded ? H.ensureLoaded() : null]);
        SUM = d.zongping2026;
        const l = d.schools.filter((x) => x.zongping2026 && x.zongping2026.quota2026);
        // 济南中学两个校区同一份卷子、同样的条件，合成一行
        const tie = l.find((x) => x.id === "hs-jinan-zhongxue-tieyi");
        LIST = l.filter((x) => x !== tie).map((x) => (tie && x.id === "hs-jinan-zhongxue-tangye" ? { ...x, name: "山东省济南中学", zongping2026: { ...x.zongping2026, quota2026: x.zongping2026.quota2026 + tie.zongping2026.quota2026 }, scores: { y2026: `${tie.scores.y2026}～${x.scores.y2026}` } } : x));
        // 统招线从高到低；济南外国语学校的分数含外语测试，放在历城二中后面
        const key = (x) => (x.id === "hs-jnfls" ? 581 : parseInt(String(x.scores.y2026).split("～").pop(), 10));
        LIST.sort((a, b) => key(b) - key(a));
      } catch {
        el.innerHTML = `<div class="page-t"><h1>综合评价招生</h1></div><div class="empty"><h3>资料没有加载出来</h3><p>请检查网络，再试一次。</p><a class="btn btn-primary" href="#/schools/hs">看济南的高中</a></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (to === "hs-jinan-zhongxue-tieyi") S.open = "hs-jinan-zhongxue-tangye";
    if (to === "hs-shengshiyan-quehua") S.open = "hs-shengshiyan";
    page(el);
    const t = S.open && el.querySelector(`[data-zp="${CSS.escape(S.open)}"]`);
    if (t) setTimeout(() => t.scrollIntoView({ block: "start" }), 60);
  }

  window.QCZongping = { render };
})();
