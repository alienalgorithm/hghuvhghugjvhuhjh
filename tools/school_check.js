#!/usr/bin/env node
/*
 * 济南学府：把每一所初中、高中的页面都打开一遍（手机和电脑两种宽度轮流），约 1 分钟。
 * node tools/school_check.js [网址，默认 http://127.0.0.1:8123]
 * 查：能不能打开、脚本报错、横向超宽、空的栏目、不该出现的字。
 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const H = path.join(__dirname, '..') + '/', BASE = process.argv[2] || 'http://127.0.0.1:8123';
global.window = {}; eval(fs.readFileSync(H + 'data/schools.js', 'utf8')); eval(fs.readFileSync(H + 'data/highschools.js', 'utf8'));
const R = [...window.QC_SCHOOLS.schools.map((s) => ['/schools/' + s.id, s.name]), ...window.QC_HIGHSCHOOLS.schools.map((s) => ['/schools/hs/' + s.id, s.name])];
const BAD = /孩子|undefined|NaN|\[object|null|官方|没查到|未查到|未公布|赋能|TODO|精准|把握度|关注度|梯队|组卷网|来源/;
(async () => { const b = await chromium.launch(); let n = 0, bad = 0;
  await Promise.all([0, 1, 2, 3].map(async (k) => { const p = await b.newPage({ viewport: { width: k % 2 ? 390 : 1280, height: 900 } }); let err = []; p.on('pageerror', (e) => err.push(e.message));
    await p.goto(BASE + '/index.html#/schools'); await p.waitForSelector('.xf-nav', { timeout: 20000 });
    for (let i = k; i < R.length; i += 4) { const [r, name] = R[i]; err = []; await p.evaluate((h) => { location.hash = h; }, r); let ok = true;
      await p.waitForFunction((nm) => { const h = document.querySelector('.xf-hero h1'); return h && h.textContent.trim().startsWith(nm); }, name, { timeout: 8000, polling: 50 }).catch(() => { ok = false; }); await p.waitForTimeout(150);
      const x = await p.evaluate(() => { const m = document.querySelector('.xf-sheet'); document.querySelectorAll('.xf-sheet details').forEach((d) => { d.open = true; }); return { t: m ? m.textContent : '', o: document.documentElement.scrollWidth - innerWidth, e: [...document.querySelectorAll('.xf-sheet dd, .xf-sheet h2, .xf-sheet h3')].filter((q) => !q.textContent.trim()).length }; });
      n++; const m = x.t.match(new RegExp('.{0,14}(' + BAD.source + ').{0,14}')); if (!ok || err.length || x.o > 0 || m || x.e) { bad++; console.log(name, k % 2 ? 390 : 1280, ok ? '' : '没打开', err.join('|'), x.o > 0 ? '超宽' + x.o : '', m ? '字：' + m[0] : '', x.e ? '空的 ' + x.e : ''); } } await p.close(); }));
  console.log('看了', n, '页，有问题', bad); await b.close(); process.exit(bad ? 1 : 0); })();
