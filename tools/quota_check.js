#!/usr/bin/env node
/*
 * 指标生名额检查：node tools/quota_check.js [网址，默认 http://127.0.0.1:8123]
 * 在查询页把每所初中、每所高中点一遍，页面上的数字必须和 docs/handoff/学府资料/指标生名额2026.json 一样；
 * 再看几种宽度有没有横向溢出、框之间的间距对不对、有没有不该出现的词。
 */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const BASE = process.argv[2] || "http://127.0.0.1:8123", raw = JSON.parse(fs.readFileSync(path.join(__dirname, "../docs/handoff/学府资料/指标生名额2026.json"), "utf8"));
const bad = [], BAN = /没查到|未查到|查不到|杜撰|实证|红利|裸分|上岸|王牌|逆袭|大白话|100%|来源|!|！/;
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await c.newPage();
  p.on("pageerror", (e) => bad.push("脚本报错 " + e.message));
  await p.goto(BASE + "/index.html#/schools/quota"); await p.waitForSelector("#zbList button");
  const r = await p.evaluate((raw) => {
    const out = [], $ = (s) => [...document.querySelectorAll(s)], num = (x) => Number(x.textContent);
    const hi = raw.highs.map((h) => h.n);
    raw.juniors.forEach((j, i) => {
      const btn = document.querySelector(`[data-zb-j="${i}"]`); if (!btn) return out.push("名单里缺 " + j.n); btn.click();
      const got = {}; $("#zbOut tbody tr").forEach((t) => { const th = t.querySelector("th").cloneNode(true); const s = th.querySelector("small"); if (s) s.remove(); got[th.textContent.trim()] = num(t.querySelector("td b")); });
      hi.forEach((n, k) => { if ((got[n] || 0) !== (j.v[k] || 0)) out.push(`${j.n} → ${n}：页面 ${got[n]}，官方 ${j.v[k]}`); });
      if (num(btn.querySelector("b")) !== j.v.reduce((t, x) => t + (x || 0), 0)) out.push(j.n + " 总数不对");
    });
    document.querySelector('[data-zb-m="h"]').click();
    raw.highs.forEach((h, k) => {
      document.querySelector(`[data-zb-h="${k}"]`).click();
      const l = $("#zbOut .zb-g li"), sum = l.reduce((t, x) => t + num(x.querySelector("b")), 0), n = raw.juniors.filter((j) => j.v[k]).length;
      if (sum !== h.plan || l.length !== n) out.push(`${h.n}：页面合计 ${sum}（${l.length} 所），官方 ${h.plan}（${n} 所）`);
    });
    return out;
  }, raw);
  bad.push(...r);
  await p.click('[data-zb-m="j"]');
  for (const [q, n] of [["甸柳", "甸柳一中"], ["育英", "育英中学"], ["济南第五中学", "五中"], ["三十四", "三十四中"], ["山大附中", "山大附中"]]) { await p.fill("#zbQ", q); const t = await p.$eval("#zbList button span", (x) => x.firstChild.textContent).catch(() => "没有结果"); if (t !== n) bad.push(`搜“${q}”排第一的是 ${t}，应该是 ${n}`); }
  await c.close();
  const pages = ["#/schools/quota?s=lixia-yanshanzhongxue", "#/schools/policy", "#/schools/lixia-yanshanzhongxue", "#/schools/hs/hs-jigang"];
  await Promise.all([[1920, 1000], [1024, 800], [820, 1100], [360, 760]].map(async ([w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage();
    for (const u of pages) {
      await p.goto(BASE + "/index.html" + u); await p.waitForSelector(".zb"); await p.waitForTimeout(500);
      const t = await p.evaluate(() => { const v = document.querySelector("#view,main") || document.body, l = [...document.querySelectorAll(".zb")], g = [];
        l.forEach((e) => { const q = e.previousElementSibling; if (q && q.getBoundingClientRect().height && q.tagName === "SECTION") { const d = Math.round(e.getBoundingClientRect().top - q.getBoundingClientRect().bottom); if (d < 8 || d > 40) g.push(d); } });
        return { o: document.documentElement.scrollWidth - innerWidth, g, t: l.map((e) => e.innerText).join("\n") + (location.hash.includes("policy") ? v.innerText : "") }; });
      if (t.o > 0) bad.push(`${w} ${u} 横向溢出 ${t.o}`); if (t.g.length) bad.push(`${w} ${u} 框的间距 ${t.g}`);
      const m = t.t.match(BAN); if (m) bad.push(`${u} 出现“${m[0]}”：${t.t.slice(Math.max(0, m.index - 15), m.index + 15).replace(/\n/g, " ")}`);
    }
    await c.close();
  }));
  await b.close();
  console.log(bad.length ? [...new Set(bad)].join("\n") : `没有问题：${raw.juniors.length} 所初中、${raw.highs.length} 所高中，页面和官方名额表完全一致`);
  process.exit(bad.length ? 1 : 0);
})();
