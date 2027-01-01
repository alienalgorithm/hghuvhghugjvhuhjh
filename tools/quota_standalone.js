#!/usr/bin/env node
/* 把“政策解读”和“指标生名额”做成一个单独的网页文件，不用上网站也能看：node tools/quota_standalone.js 输出文件 [本地网址] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const OUT = process.argv[2], BASE = process.argv[3] || "http://127.0.0.1:8123", rd = (f) => fs.readFileSync(path.join(root, f), "utf8");
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto(BASE + "/index.html#/schools/policy"); await p.waitForSelector("#polQuota");
  const policy = await p.evaluate(() => { const h = document.querySelector("#polQuota").parentElement.cloneNode(true); h.querySelectorAll(".page-t,.sc-mode-tabs").forEach((x) => x.remove()); h.querySelectorAll("h2").forEach((x) => { x.textContent = x.textContent.replace(/^[一二三四五]、/, ""); }); h.querySelectorAll('a[href*="to=zbs"]').forEach((x) => { x.textContent = "谁能报、怎么录取，看详细讲解 →"; }); const k = h.querySelector("#polQuota"); k.remove(); k.style.marginTop = 0; return { quota: k.outerHTML, rest: h.innerHTML }; });
  const names = await p.evaluate(() => { const s = window.QC_SCHOOLS.schools; return s.map((x) => ({ id: x.id, name: x.name, aliases: x.aliases || [] })); });
  await b.close();
  const keep = new Set([...rd("data/quota.js").matchAll(/"id":"([^"]+)"/g)].map((m) => m[1]));
  const html = `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>指标生：讲解和名额查询 - 济南本地题库</title>
<style>${rd("site.css").replace(/@import[^;]+;/g, "").replace(/<\/style/g, "")}
body{font-family:"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif}.sa{max-width:1360px;margin:0 auto;padding:22px 20px 60px}.sa-h{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:16px}.sa-h b{font-size:22px}
.sa .page-t{display:none}#polQuota,.zb-out{scroll-margin-top:12px}.sa a.sa-off{color:inherit!important;pointer-events:none;text-decoration:none;font-weight:inherit}@media(max-width:700px){.sa{padding:14px 12px 40px}}</style></head>
<body><div class="sa"><div class="sa-h"><b>济南本地题库 · 指标生</b><div class="sc-mode-tabs"><a href="#a" class="sc-mode-tab" data-t="a">什么是指标生</a><a href="#q" class="sc-mode-tab" data-t="q">查名额</a><a href="#o" class="sc-mode-tab" data-t="o">其他政策</a></div></div><div id="a">${policy.quota}</div><div id="q" hidden></div><div id="o" hidden>${policy.rest}</div></div>
<script>${rd("data/quota.js")}window.QCData={quota:()=>Promise.resolve(window.QC_QUOTA),schools:()=>Promise.resolve({schools:${JSON.stringify(names.filter((x) => keep.has(x.id)))}})};
window.QuanchengExamEngine={ICO:{x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'}};</script>
<script>${rd("quota-view.js")}</script>
<script>(function(){var $=function(i){return document.getElementById(i)};
function off(){document.querySelectorAll(".sa a[href]").forEach(function(a){var h=a.getAttribute("href");if(/quota|to=zbs/.test(h)||/^#[aqo]$/.test(h))return;if(/→|查|看/.test(a.textContent)){var p=a.parentElement;a.remove();if(p&&!p.textContent.trim())p.remove()}else{a.classList.add("sa-off");a.removeAttribute("href")}})}
function show(t){["a","q","o"].forEach(function(k){$(k).hidden=k!==t});document.querySelectorAll("[data-t]").forEach(function(x){x.classList.toggle("on",x.dataset.t===t)})}
QCQuota.ensureLoaded().then(function(){QCQuota.render($("q"),"");document.title="指标生：讲解和名额查询 - 济南本地题库";off();show("a");new MutationObserver(off).observe($("q"),{childList:true,subtree:true})});
document.addEventListener("click",function(e){var a=e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(a.dataset.t){e.preventDefault();show(a.dataset.t);scrollTo(0,0)}else if(/quota/.test(h)){e.preventDefault();show("q");scrollTo(0,0)}else if(/to=zbs/.test(h)){e.preventDefault();e.stopImmediatePropagation();show("a");$("polQuota").scrollIntoView({block:"start"})}},true)})();</script>
</body></html>`;
  fs.writeFileSync(OUT, html); console.log(OUT, (html.length / 1024).toFixed(0) + " KB");
})();
