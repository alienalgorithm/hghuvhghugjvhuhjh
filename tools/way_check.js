#!/usr/bin/env node
/*
 * “怎么进初中”检查：node tools/way_check.js [网址，默认 http://127.0.0.1:8123]
 * 把每所小学的页面、每所初中的“怎么进这所学校”都打开一遍，和 data/admission.js 对：
 * 名字、对口初中、学区有几行、学区图能不能打开、图放大以后能不能关、有没有横向溢出、有没有不该出现的词。
 */
const { chromium } = require("playwright"), path = require("path");
global.window = {}; require(path.join(__dirname, "../data/admission.js")); require(path.join(__dirname, "../data/schools.js"));
const A = window.QC_ADMISSION, by = new Map(window.QC_SCHOOLS.schools.map((s) => [s.id, s])), BASE = process.argv[2] || "http://127.0.0.1:8123";
const bad = [], BAN = /孩子|没查到|未查到|查不到|来源|官网|undefined|\[object|NaN|null/, N = 4;
(async () => {
  const b = await chromium.launch(), jobs = [];
  A.primaries.forEach((p) => [1440, 390].forEach((w) => jobs.push({ w, p })));
  Object.keys(A.schools).forEach((id) => jobs.push({ w: 1440, id }));
  await Promise.all([...Array(N).keys()].map(async (k) => {
    const pg = {};
    for (const w of [1440, 390]) { const c = await b.newContext({ viewport: { width: w, height: 850 } }); pg[w] = await c.newPage(); pg[w].on("pageerror", (e) => bad.push("脚本报错 " + e.message)); pg[w].on("response", (r) => r.status() >= 400 && bad.push("打不开 " + r.url())); await pg[w].goto(BASE + "/index.html#/schools"); await pg[w].waitForSelector(".xf-nav, .page-t"); }
    for (let i = k; i < jobs.length; i += N) {
      const { w, p, id } = jobs[i], g = pg[w], at = `${p ? p.n : by.get(id).name}（${w}）`;
      await g.evaluate((h) => { location.hash = h; }, p ? `#/schools/ruxue?d=${encodeURIComponent(p.d)}&p=${encodeURIComponent(p.n)}` : `#/schools/${id}`);
      await g.waitForFunction((n) => (document.querySelector(".xf-h h1, h1") || {}).textContent === n, p ? p.n : by.get(id).name, { timeout: 9000 }).catch(() => bad.push(`${at}：页面没有打开`));
      const r = await g.evaluate(async () => {
        const root = document.querySelector("#rx") || document.querySelector(".xf-sheet"), im = [...root.querySelectorAll(".xf-zp img")].filter((x) => x.offsetParent);
        await Promise.all(im.map((x) => { x.loading = "eager"; return x.decode().catch(() => 0); }));
        return { t: document.querySelector("main, #app, body").innerText, over: document.documentElement.scrollWidth - innerWidth, tabs: root.querySelectorAll("[data-rx-i]").length, pp: root.querySelectorAll("[data-rx-pp]").length,
          rows: root.querySelectorAll(".xf-zm .xf-zone li").length, img: im.map((x) => [x.naturalWidth, x.clientWidth, x.clientHeight, x.getAttribute("width") / x.getAttribute("height")]) };
      });
      if (BAN.test(r.t)) bad.push(`${at}：用词不对 ${r.t.match(BAN)[0]}`);
      if (r.over > 0) bad.push(`${at}：横向溢出 ${r.over}`);
      r.img.forEach(([n, cw, ch, q]) => { if (!n) bad.push(`${at}：学区图打不开`); else if (Math.abs(cw / ch / q - 1) > 0.02) bad.push(`${at}：学区图变形`); else if (cw < 200 || ch < 120) bad.push(`${at}：学区图太小 ${cw}×${ch}`); });
      if (p) {
        if (r.rows !== (p.l || []).length) bad.push(`${at}：学区应该 ${(p.l || []).length} 行，页面 ${r.rows} 行`);
        if (r.img.length !== (p.m ? 1 : 0)) bad.push(`${at}：学区图数量不对`);
        (p.to || []).forEach((x) => { if (!r.t.includes(by.get(x).name)) bad.push(`${at}：没有写对口初中`); });
        (p.by || []).forEach(([z, x]) => { if (!r.t.includes(z) || (x && !r.t.includes(by.get(x).name))) bad.push(`${at}：按住址分初中少了 ${z}`); });
        if (!(p.to || []).length && !r.t.includes(p.toNote)) bad.push(`${at}：没有写升哪所初中`);
      } else {
        const fr = new Set(A.schools[id].ways.filter((x) => x.t === "feeder" || x.t === "direct").flatMap((x) => x.from || []));
        if (r.pp !== fr.size || r.tabs !== (fr.size > 1 ? fr.size : 0)) bad.push(`${at}：对口小学应该 ${fr.size} 所，页面 ${r.pp} 所`);
        A.schools[id].ways.filter((x) => x.t === "zone").forEach((x) => { if (!r.t.includes(x.zone)) bad.push(`${at}：少了招生范围 ${x.zone.slice(0, 20)}`); });
        if (!r.t.includes(A.schools[id].line)) bad.push(`${at}：一句话说明没有显示`);
      }
    }
  }));
  // 放大看图：打开、放大、按 Esc 关、网址不变
  const m = A.primaries.find((p) => p.m);
  if (m) {
    const g = await (await b.newContext({ viewport: { width: 1440, height: 850 } })).newPage(), u = `${BASE}/index.html#/schools/ruxue?d=${encodeURIComponent(m.d)}&p=${encodeURIComponent(m.n)}`;
    await g.goto(u); await g.click("[data-xf-map]"); await g.waitForSelector("dialog.xf-view[open]");
    const s = () => g.$eval(".xf-vs img", (x) => x.getBoundingClientRect().width), a = await s();
    await g.click('[data-v="in"]'); if (!((await s()) > a * 1.3)) bad.push("学区图点＋没有放大");
    await g.keyboard.press("Escape"); await g.waitForTimeout(300);
    if (await g.$("dialog.xf-view")) bad.push("学区图按 Esc 关不掉"); if (!decodeURIComponent(g.url()).includes(m.n)) bad.push("关掉学区图以后换了页面");
  }
  await b.close();
  console.log(bad.length ? bad.slice(0, 60).join("\n") + `\n有问题 ${bad.length}` : `没有问题：${A.primaries.length} 所小学、${Object.keys(A.schools).length} 所初中都对得上`);
  process.exit(bad.length ? 1 : 0);
})();
