/**
 * 济南本地题库 · 济南学府（初中学府全区全覆盖 · 3D 交互学府地图 · 高中学府二期预留）
 * 按需加载 data/schools.js（内含官方 12 区县精准地理矢量 + 全部初中学府档案），首页零增量开销。
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine, C = window.QCCore;
  const ADM = window.QCAdmission; // 怎么进这所初中
  const ZB = window.QCQuota; // 指标生名额
  const PAPERS = window.JINAN_PAPERS || [];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const PAGE = 36;

  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区"];
  const URBAN_DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区"];
  const OUTER_DISTRICTS = ["章丘区", "长清区"];
  const DIST_SLUG = {
    "历下区": "lixia", "市中区": "shizhong", "槐荫区": "huaiyin", "天桥区": "tianqiao",
    "历城区": "licheng", "高新区": "gaoxin", "章丘区": "zhangqiu", "长清区": "changqing"
  };
  // 只写能核实的行政事实，不写评价
  const DISTRICT_NOTE = {
    "高新区": "高新区是开发区，不是行政区，没有单独的边界；学校分布在历城区和历下区里，地图上只标出学校的位置。"
  };
  const DISTRICT_FALLBACK = { "起步区": ["天桥区", "济阳区", "济南市统考"], "南部山区": ["历城区", "济南市统考"] };

  const S = {
    stage: "junior", q: "", district: "", nature: "", board: "", primary: "", onlyPapers: false, more: false,
    sort: "district", n: PAGE, map3d: true, mapScope: "all", focusId: "", view: "list", cmp: []
  };
  const CMP_MAX = 3;
  const canBoard = (sc) => /寄宿/.test(sc.boarding || "");
  const hasPrimary = (sc) => /九年|十二年|十五年/.test(sc.system || "");
  let DATA = null, GEO = null, LIST = [], BY_ID = new Map(), PAPER_CACHE = new Map(), DIST_PAPERS = null;
  let bound = false, rootEl = null, curId = "", activeSub = "", hotId = "";

  const paperDs = (p) => (Array.isArray(p.districts) && p.districts.length ? p.districts : String(p.district || "").split(/[\/、&·，,]+/)).map((d) => {
    const v = String(d).trim();
    return v === "济南市" || v === "济南统考" ? "济南市统考" : v;
  }).filter(Boolean);

  function monthOf(p) {
    const m = `${p.examDate || ""} ${p.title || ""}`.match(/(20\d\d)\s*[年.\-/]\s*(\d{1,2})(?!\d)/);
    if (m && +m[2] >= 1 && +m[2] <= 12) return +m[1] * 100 + +m[2];
    return (+p.year || 2000) * 100 + 6;
  }

  function buildDistrictPaperMap() {
    if (DIST_PAPERS) return DIST_PAPERS;
    DIST_PAPERS = new Map();
    const sorted = PAPERS.slice().sort((a, b) => monthOf(b) - monthOf(a));
    sorted.forEach((p) => {
      paperDs(p).forEach((d) => {
        if (!DIST_PAPERS.has(d)) DIST_PAPERS.set(d, []);
        DIST_PAPERS.get(d).push(p);
      });
    });
    return DIST_PAPERS;
  }

  function schoolPapersOf(sc) {
    if (PAPER_CACHE.has(sc.id)) return PAPER_CACHE.get(sc.id);
    const kws = Array.isArray(sc.paperKeywords) ? sc.paperKeywords.filter(Boolean) : [];
    const ex = Array.isArray(sc.paperExclude) ? sc.paperExclude.filter(Boolean) : [];
    if (!kws.length) { PAPER_CACHE.set(sc.id, []); return []; }
    const hits = PAPERS.filter((p) => {
      const hay = `${p.title || ""} ${p.shortTitle || ""}`;
      if (ex.some((x) => hay.includes(x))) return false;
      const ds = paperDs(p);
      return kws.some((k) => {
        if (!hay.includes(k)) return false;
        return ds.includes(sc.district) || k.length >= 6 || sc.crossDistrictPapers;
      });
    }).sort((a, b) => monthOf(b) - monthOf(a));
    PAPER_CACHE.set(sc.id, hits);
    return hits;
  }

  function bestPaperQuery(sc, sp) {
    const kws = Array.isArray(sc.paperKeywords) ? sc.paperKeywords.filter(Boolean) : [];
    if (!kws.length || !sp.length) return sc.shortName || sc.name;
    const spIds = new Set(sp.map((p) => p.id));
    const cands = kws.slice();
    const stem = String(sc.shortName || "").replace(/（[^）]*）|\([^)]*\)|初级中学$|中学$|实验学校$|学校$|初中部$/g, "").trim();
    if (stem.length >= 2 && !cands.includes(stem)) {
      const allHits = PAPERS.filter((p) => `${p.title || ""} ${p.shortTitle || ""}`.includes(stem));
      if (allHits.length === sp.length && allHits.every((p) => spIds.has(p.id))) cands.unshift(stem);
    }
    let best = cands[0], bestN = -1;
    cands.forEach((k) => {
      const n = sp.filter((p) => `${p.title || ""} ${p.shortTitle || ""}`.includes(k)).length;
      if (n > bestN || (n === bestN && k.length < best.length)) { best = k; bestN = n; }
    });
    return best;
  }

  function districtPapersOf(dist) {
    const m = buildDistrictPaperMap();
    if (m.has(dist) && m.get(dist).length) return { papers: m.get(dist), label: dist, queryDist: dist };
    const fb = DISTRICT_FALLBACK[dist] || ["济南市统考"];
    for (const d of fb) {
      if (m.has(d) && m.get(d).length) return { papers: m.get(d), label: `${d}（关联片区）`, queryDist: d };
    }
    return { papers: m.get("济南市统考") || [], label: "济南市统考", queryDist: "济南市统考" };
  }

  function projPoint(lng, lat) {
    if (!GEO || !GEO.proj || lng == null || lat == null) return null;
    const p = GEO.proj;
    return [
      Math.round(((Number(lng) * p.cosLat - p.minX) * p.scale + p.pad) * 10) / 10,
      Math.round(((-Number(lat) - p.minY) * p.scale + p.pad) * 10) / 10
    ];
  }

  function schoolPoint(sc) {
    if (sc.lng != null && sc.lat != null) {
      const pt = projPoint(sc.lng, sc.lat);
      if (pt) return { x: pt[0], y: pt[1], lng: sc.lng, lat: sc.lat, acc: sc.coordAccuracy || "area" };
    }
    if (!GEO) return null;
    const dObj = (GEO.districts || []).find((x) => x.name === sc.district) || (GEO.zones || []).find((x) => x.name === sc.district);
    if (dObj) return { x: dObj.lx, y: dObj.ly, lng: dObj.lng, lat: dObj.lat, acc: "district" };
    return null;
  }

  function amapUrl(sc) {
    if (sc.coordAccuracy === "exact" && sc.lng != null && sc.lat != null) {
      return `https://uri.amap.com/marker?position=${encodeURIComponent(`${sc.lng},${sc.lat}`)}&name=${encodeURIComponent(sc.name)}&coordinate=gaode&callnative=0`;
    }
    return `https://ditu.amap.com/search?query=${encodeURIComponent(`济南市${sc.district}${sc.name}`)}`;
  }

  function baiduMapUrl(sc) {
    return `https://map.baidu.com/search/${encodeURIComponent(`济南市${sc.district}${sc.name}`)}/`;
  }



  function cleanTitle(p) {
    return C && E ? C.typo(E.cleanPaperTitle(p.title)) : (p.title || "");
  }

  function safeUrl(u) {
    const s = String(u || "").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : "";
  }

  function buildSearchHay(sc) {
    return [
      sc.name, sc.shortName, ...(sc.aliases || []), sc.district, (sc.district || "").replace(/[区县]$/, ""),
      sc.subArea, sc.nature, sc.system, sc.group, sc.address, ...(sc.campuses || []),
      ...(sc.tags || []), ...(sc.honors || []), sc.summary, sc.boarding, hasPrimary(sc) ? "有小学部" : "只有初中"
    ].filter(Boolean).join(" ").toLowerCase();
  }

  function ingestData(raw) {
    DATA = raw || { schools: [] };
    GEO = DATA.geo || null;
    LIST = (DATA.schools || []).map((x) => {
      const o = Object.assign({}, x);
      o._hay = `${buildSearchHay(o)} ${ADM.hayOf(o.id)}`.toLowerCase();
      return o;
    });
    BY_ID = new Map();
    LIST.forEach((x) => BY_ID.set(x.id, x));
    PAPER_CACHE.clear();
  }

  function stagePool() {
    return LIST.filter((x) => (x.stage || "junior") === S.stage);
  }

  function pass(sc, skip) {
    if (skip !== "district" && S.district && sc.district !== S.district) return false;
    if (skip !== "nature" && S.nature && sc.nature !== S.nature) return false;
    if (skip !== "board" && S.board && canBoard(sc) !== (S.board === "yes")) return false;
    if (skip !== "primary" && S.primary && hasPrimary(sc) !== (S.primary === "yes")) return false;
    if (skip !== "onlyPapers" && S.onlyPapers && !schoolPapersOf(sc).length) return false;
    if (S.q.trim()) {
      const tokens = S.q.trim().toLowerCase().split(/[\s,，、+/]+/).filter(Boolean);
      if (!tokens.every((t) => sc._hay.includes(t))) return false;
    }
    return true;
  }

  function filtered() {
    const l = stagePool().filter((x) => pass(x));
    return l.sort((a, b) => {
      if (S.sort === "name") return a.name.localeCompare(b.name, "zh");
      if (S.sort === "papers") {
        return schoolPapersOf(b).length - schoolPapersOf(a).length || (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
      }
      if (S.sort === "district") {
        return DISTRICTS.indexOf(a.district) - DISTRICTS.indexOf(b.district) || (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
      }
      return (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
    });
  }

  // ==================== 学府地图 ====================
  // 画法：svg 的坐标就是屏幕像素，区县图形单独缩放。所以不管放大多少，字和圆点的大小都不变，手机上也看得清。
  const isZone = (name) => Boolean(GEO && (GEO.zones || []).some((z) => z.name === name));

  function unionBox(bs) {
    const x0 = Math.min(...bs.map((b) => b[0])), y0 = Math.min(...bs.map((b) => b[1]));
    return [x0, y0, Math.max(...bs.map((b) => b[0] + b[2])) - x0, Math.max(...bs.map((b) => b[1] + b[3])) - y0];
  }

  // 这次要看清楚的范围（地图单位）
  function mapBounds(o) {
    if (o.mini && o.focus) {
      const p = schoolPoint(o.focus), r = 44;
      if (p) return [p.x - r * 1.5, p.y - r, r * 3, r * 2];
    }
    if (o.district) {
      const d = GEO.districts.find((x) => x.name === o.district);
      if (d) return d.bbox;
      const ps = o.pool.filter((x) => x.district === o.district).map(schoolPoint).filter(Boolean);
      if (ps.length) return unionBox(ps.map((p) => [p.x - 9, p.y - 9, 18, 18]));
    }
    if (o.scope === "urban" && GEO.urbanBox) return GEO.urbanBox;
    return unionBox(GEO.districts.map((d) => d.bbox));
  }

  // 圆点太近时轻轻推开，保证每一个都点得到
  function spreadDots(dots, gap) {
    for (let t = 0; t < 40; t++) {
      let moved = false;
      for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d >= gap) continue;
        if (d < 0.01) { dx = Math.cos(i * 2.4 + j); dy = Math.sin(i * 2.4 + j); d = 1; }
        const m = (gap - Math.min(d, gap)) / 2 + 0.05;
        a.x -= dx / d * m; a.y -= dy / d * m; b.x += dx / d * m; b.y += dy / d * m;
        moved = true;
      }
      if (!moved) break;
    }
  }

  const textW = (t, fs) => [...String(t)].reduce((n, c) => n + (c.charCodeAt(0) > 255 ? 1 : 0.58), 0) * fs;

  // 一个点（地图单位）在不在某个区里面
  let probe = null;
  function inShape(d, x, y) {
    if (!probe) probe = document.createElement("canvas").getContext("2d");
    if (!d._p) d._p = new Path2D(d.d);
    return probe.isPointInPath(d._p, x, y);
  }

  // o: { pool, match, counts, district, focus, scope, map3d, mini, distAttr, pinAttr, unit }
  function paintMap(box, o) {
    if (!box || !GEO) return;
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    const small = W < 460, sy = o.map3d ? 0.86 : 1, depth = o.map3d ? (o.mini ? 6 : small ? 7 : 10) : 0;
    const distAttr = o.distAttr || "data-map-dist", pinAttr = o.pinAttr || "data-map-pin";
    const active = o.mini ? (o.focus ? o.focus.district : "") : (o.district || "");
    const zoomed = Boolean(o.mini || o.district || o.scope === "urban");
    const b = mapBounds(o), pad = zoomed ? 30 : 14;
    const k = Math.min((W - pad * 2) / b[2], (H - pad * 2 - depth) / (b[3] * sy));
    const tx = W / 2 - (b[0] + b[2] / 2) * k, ty = (H - depth) / 2 - (b[1] + b[3] / 2) * k * sy;
    const X = (x) => x * k + tx, Y = (y) => y * k * sy + ty;
    const geo = `matrix(${k.toFixed(4)},0,0,${(k * sy).toFixed(4)},${tx.toFixed(2)},${ty.toFixed(2)})`;
    const inView = (x, y, m) => x > m && x < W - m && y > m && y < H - m;
    const zone = isZone(active);

    const path = (d, cls) => `<path class="${cls} d-${DIST_SLUG[d.name] || "lixia"}" d="${d.d}" vector-effect="non-scaling-stroke"/>`;
    const layer = (inner, dy, cls) => `<g class="${cls || ""}" transform="translate(0,${dy})"><g class="sm-geo" data-to="${geo}">${inner}</g></g>`;
    const cntOf = (n) => (o.counts || {})[n] || 0;
    const tops = GEO.districts.map((d) => {
      const dim = active && d.name !== active;
      const attrs = o.mini ? "" : ` ${distAttr}="${esc(d.name)}" tabindex="0" role="button" aria-label="${esc(d.name)}，${cntOf(d.name)} ${esc(o.unit || "所")}"`;
      return `<g class="sm-d${dim ? " is-dim" : ""}"${attrs}>${path(d, "sm-top")}</g>`;
    }).join("");
    const on = !zone && GEO.districts.find((d) => d.name === active);
    const lift = on && o.map3d ? 5 : 0;

    // 区名：全景时压在圆点上面；放大后垫在圆点下面，像水印
    const names = GEO.districts.concat(GEO.zones || []).map((d) => {
      const x = X(d.lx), z = isZone(d.name), isOn = d.name === active;
      const y = Y(d.ly) - (isOn ? lift : 0);
      const short = z ? d.name : d.name.replace(/[区县]$/, "");
      const at = o.mini ? "" : ` ${distAttr}="${esc(d.name)}"`;
      if (zoomed) return "";
      const fs = small ? 13 : 16, fs2 = small ? 11.5 : 12.5;
      if (z) {
        const t = `${short} ${cntOf(d.name)}`, w = textW(t, fs2) + 16, h = fs2 + 9;
        return `<g class="sm-zone d-gaoxin"${at} tabindex="0" role="button" aria-label="${esc(d.name)}，${cntOf(d.name)} ${esc(o.unit || "所")}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="${h / 2}"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs2}">${esc(t)}</text></g>`;
      }
      return `<g class="sm-name"${at}><text x="${x.toFixed(1)}" y="${(y - fs * 0.45).toFixed(1)}" font-size="${fs}"><tspan class="sm-nm">${esc(short)}</tspan><tspan class="sm-ct" x="${x.toFixed(1)}" dy="${(fs * 1.12).toFixed(1)}" font-size="${fs2}">${cntOf(d.name)} 所</tspan></text></g>`;
    }).join("");

    // 圆点
    const match = o.match || (() => true);
    let list = o.mini ? [o.focus] : o.pool.filter((x) => !o.district || x.district === o.district);
    if (!o.mini && !o.district && o.scope === "urban") list = list.filter((x) => URBAN_DISTRICTS.includes(x.district));
    const live = zoomed && !o.mini;
    const r = o.mini ? 6 : o.district ? (small ? 5 : 5.6) : zoomed ? (small ? 3.4 : 4.2) : (small ? 1.7 : 2.2);
    let dots = list.map((sc) => {
      const p = schoolPoint(sc);
      return p && { sc, x: X(p.x), y: Y(p.y) - (sc.district === active ? lift : 0), ok: match(sc) };
    }).filter(Boolean);
    if (live) spreadDots(dots.filter((d) => d.ok), r * 2 + 2);
    dots = dots.filter((d) => inView(d.x, d.y, 2));
    dots.sort((a, c) => a.ok - c.ok);

    // 学校名字：放得下就直接写在点旁边，互相压住的先不写，指到或点到再出现
    const fsN = 12, taken = dots.filter((d) => d.ok).map((d) => [d.x - r - 1, d.y - r - 1, d.x + r + 1, d.y + r + 1]);
    const hit = (q) => q[0] < 16 || q[1] < 14 || q[2] > W - 16 || q[3] > H - 14 || taken.some((t) => q[0] < t[2] && q[2] > t[0] && q[1] < t[3] && q[3] > t[1]);
    if (live) dots.filter((d) => d.ok).sort((a, c) => (c.sc.heat || 0) - (a.sc.heat || 0)).forEach((d) => {
      const w = textW(d.sc.shortName || d.sc.name, fsN), g = r + 4;
      const c = [[g, 0, "start"], [-g, 0, "end"], [0, -g - 5, "middle"], [0, g + 6, "middle"]].map(([dx, dy, a]) => {
        const x0 = a === "start" ? d.x + dx : a === "end" ? d.x + dx - w : d.x - w / 2;
        return { dx, dy, a, q: [x0 - 1, d.y + dy - fsN / 2 - 1, x0 + w + 1, d.y + dy + fsN / 2 + 1] };
      });
      const inBox = (q) => q[0] >= 4 && q[2] <= W - 4 && q[1] >= 4 && q[3] <= H - 4;
      const f = o.district ? c.find((z) => !hit(z.q)) : null;
      d.lab = f || c.find((z) => inBox(z.q)) || c[0];
      d.show = Boolean(f);
      if (f) taken.push(f.q);
    });
    // 放大后的区名像水印：在这个区露出来的地方找一块空地写，不压圆点，也不压校名
    const marks = !zoomed ? "" : GEO.districts.concat(GEO.zones || []).map((d) => {
      const isOn = d.name === active;
      if (isOn && !o.mini) return "";
      const z = isZone(d.name), t = z ? d.name : d.name.replace(/[区县]$/, ""), fs = o.mini ? 13 : small ? 15 : 18;
      const w = textW(t, fs) + fs * 0.3, ax = X(d.lx), ay = Y(d.ly) - (isOn ? lift : 0);
      const free = (x, y) => {
        const q = [x - w / 2 - 4, y - fs * 0.7, x + w / 2 + 4, y + fs * 0.7];
        if (q[0] < 26 || q[1] < 24 || q[2] > W - 26 || q[3] > H - 24) return false;
        if (taken.some((b) => q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1])) return false;
        return z || [[q[0], q[1]], [q[2], q[1]], [q[0], q[3]], [q[2], q[3]], [x, y]].every(([a, c]) => inShape(d, (a - tx) / k, (c - ty) / (k * sy)));
      };
      if (o.mini && o.focus) {
        const f = dots[0];
        if (f) taken.push([f.x - 60, f.y - 42, f.x + 60, f.y + 42]);
      }
      let best = free(ax, ay) ? [ax, ay] : null;
      if (!best) {
        let bd = z ? 60 : Infinity;
        for (let y = 34; y < H - 24; y += 14) for (let x = 40; x < W - 30; x += 18) {
          const dd = Math.hypot(x - ax, y - ay);
          if (dd < bd && free(x, y)) { bd = dd; best = [x, y]; }
        }
      }
      if (!best && !o.district && !o.mini && !z) {
        // 主城六区那张图圆点太密：找压住圆点最少的地方，字小一点
        let least = Infinity;
        for (let y = 34; y < H - 24; y += 10) for (let x = 30; x < W - 30; x += 10) {
          if (![[x - 16, y - 8], [x + 16, y - 8], [x - 16, y + 8], [x + 16, y + 8]].every(([a, c]) => inShape(d, (a - tx) / k, (c - ty) / (k * sy)))) continue;
          const n = taken.filter((b) => x - 16 < b[2] && x + 16 > b[0] && y - 8 < b[3] && y + 8 > b[1]).length + Math.hypot(x - ax, y - ay) / 1000;
          if (n < least) { least = n; best = [x, y, 14]; }
        }
      }
      if (!best) return "";
      taken.push([best[0] - w / 2, best[1] - fs / 2, best[0] + w / 2, best[1] + fs / 2]);
      return `<text class="sm-wm d-${DIST_SLUG[d.name]}${active && !isOn ? " is-dim" : ""}"${o.mini ? "" : ` ${distAttr}="${esc(d.name)}"`} x="${best[0].toFixed(1)}" y="${best[1].toFixed(1)}" font-size="${best[2] || fs}">${esc(t)}</text>`;
    }).join("");

    const dotHTML = dots.map((d) => {
      const sc = d.sc, area = sc.coordAccuracy !== "exact", focus = o.focus && o.focus.id === sc.id;
      const nm = esc(sc.shortName || sc.name);
      if (focus) {
        const fs = 13, w = textW(sc.shortName || sc.name, fs) + 18, up = d.y > 52;
        const cx = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, d.x)), cy = up ? d.y - 27 : d.y + 27;
        return `<g class="sm-dot is-focus" ${pinAttr}="${esc(sc.id)}"><circle class="sm-pulse" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="13"/><circle class="sm-c" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="6.5"/><rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - 12).toFixed(1)}" width="${w.toFixed(1)}" height="24" rx="7"/><text class="sm-call" x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" font-size="${fs}">${nm}</text></g>`;
      }
      const c = `<circle class="sm-c" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${r}"/>`;
      if (!live || !d.ok) return `<g class="sm-dot is-still${area ? " is-area" : ""}${d.ok ? "" : " is-out"}" data-id="${esc(sc.id)}">${c}</g>`;
      const l = d.lab;
      return `<g class="sm-dot${area ? " is-area" : ""}${d.show ? " is-named" : ""}" ${pinAttr}="${esc(sc.id)}" tabindex="0" role="button" aria-label="${esc(sc.name)}${area ? "（大概位置）" : ""}">
        <circle class="sm-hit" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${Math.max(r + 3, 9)}"/>${c}
        <text class="sm-lb" x="${(d.x + l.dx).toFixed(1)}" y="${(d.y + l.dy).toFixed(1)}" text-anchor="${l.a}" font-size="${fsN}">${nm}</text></g>`;
    });
    if (o.focus) dotHTML.sort((a, c) => a.includes("is-focus") - c.includes("is-focus"));

    const river = GEO.river ? `<path class="sm-river" d="${GEO.river}" vector-effect="non-scaling-stroke"/>` : "";
    const rx = X(470), ry = Y(128);
    box.innerHTML = `<svg class="sm${zoomed ? " is-zoom" : ""}${o.map3d ? " is-3d" : ""}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(o.label || "济南学校分布地图")}">
      ${o.map3d ? layer(GEO.districts.map((d) => path(d, "sm-shade")).join(""), depth + 4, "sm-shades") + layer(GEO.districts.map((d) => path(d, "sm-side")).join(""), depth) : ""}
      ${layer(tops, 0)}
      ${layer(river, 0, "sm-rivers")}
      ${on && !o.mini ? `${o.map3d ? layer(path(on, "sm-side"), 2) : ""}${layer(`<g class="sm-d is-on" ${distAttr}="${esc(on.name)}">${path(on, "sm-top")}</g>`, -lift)}` : ""}
      ${inView(rx, ry, 20) && !o.mini ? `<text class="sm-rv" x="${(rx + 8).toFixed(1)}" y="${(ry - 6).toFixed(1)}" font-size="${small ? 11 : 12}">黄河</text>` : ""}
      ${zoomed ? `<g class="sm-fade">${marks}${dotHTML.join("")}</g>` : `<g class="sm-fade">${dotHTML.join("")}${names}</g>`}
    </svg>`;
    // 从上一次的范围平滑放大过来
    const gs = box.querySelectorAll(".sm-geo"), from = box._geo;
    const still = !from || from === geo || box._w !== W || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    gs.forEach((g) => { g.style.transform = still ? geo : from; });
    if (!still) {
      box.firstElementChild.classList.add("is-moving");
      void box.offsetWidth;
      gs.forEach((g) => { g.style.transition = "transform .42s cubic-bezier(.22,.68,.28,1)"; g.style.transform = geo; });
    }
    box._geo = geo; box._w = W;
  }

  // 地图所在的格子大小变了就重画
  const MAPS = new Map();
  function mountMap(box, opts) {
    if (!box) return;
    MAPS.forEach((_, b) => { if (!b.isConnected) { if (RO) RO.unobserve(b); MAPS.delete(b); } });
    MAPS.set(box, opts);
    if (RO) RO.observe(box);
    paintMap(box, opts());
  }
  const RO = window.ResizeObserver ? new ResizeObserver((es) => es.forEach((e) => {
    const f = MAPS.get(e.target);
    if (f && e.target.isConnected && (e.target._w !== e.target.clientWidth)) paintMap(e.target, f());
  })) : null;

  // 选了区就看这个区；从卡片上点了某所学校，就看它所在的区（列表不跟着变）
  const mapDist = () => S.district || (S.focusId && BY_ID.get(S.focusId) ? BY_ID.get(S.focusId).district : "");

  function mapOpts() {
    const pool = stagePool(), counts = {};
    pool.forEach((x) => { if (pass(x, "district")) counts[x.district] = (counts[x.district] || 0) + 1; });
    return {
      pool, counts, match: (x) => pass(x, "district"), district: mapDist(), scope: S.mapScope, map3d: S.map3d,
      focus: S.focusId ? BY_ID.get(S.focusId) : null, unit: "所初中", label: "济南八个区的初中分布地图"
    };
  }

  function atlasInfoHTML() {
    const sc = S.focusId ? BY_ID.get(S.focusId) : null;
    if (sc) {
      return `<div class="xf-mi">
        <div class="xf-mi-h"><h3><a href="#/schools/${esc(sc.id)}">${esc(sc.name)}</a></h3><button type="button" class="sc-spot-x" data-sc-unfocus aria-label="取消选中这所学校">${E.ICO.x}</button></div>
        <p>${factLine(sc)}</p>
        <p>${esc(sc.address || sc.district)}</p>
        <p class="xf-links"><a href="#/schools/${esc(sc.id)}">看这所学校 →</a><a href="${esc(amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德地图 ↗</a><a href="${esc(baiduMapUrl(sc))}" target="_blank" rel="noopener noreferrer">百度地图 ↗</a></p>
      </div>`;
    }
    if (S.district) {
      const l = stagePool().filter((x) => x.district === S.district), dp = districtPapersOf(S.district);
      const n = (f) => l.filter(f).length;
      return `<div class="xf-mi">
        <p>公办 <b>${n((x) => x.nature === "公办")}</b> 所，民办 <b>${n((x) => x.nature === "民办")}</b> 所；能寄宿 <b>${n(canBoard)}</b> 所，有小学部 <b>${n(hasPrimary)}</b> 所。</p>
        ${DISTRICT_NOTE[S.district] ? `<p>${esc(DISTRICT_NOTE[S.district])}</p>` : ""}
        <p class="xf-links"><a href="#/?d=${encodeURIComponent(dp.queryDist)}">做${esc(dp.label)}的真题（${dp.papers.length} 套）→</a></p>
      </div>`;
    }
    return `<div class="xf-mi"><p>${S.mapScope === "urban" ? "点一个圆点，看是哪所学校。" : "点一个区，只看这个区的学校。"}</p></div>`;
  }

  function atlasPanelHTML() {
    if (!GEO) return "";
    const seg = (on, attr, t) => `<button type="button" class="${on ? "on" : ""}" aria-pressed="${on}" ${attr}>${t}</button>`;
    return `<aside class="sc-side" id="scAtlas" aria-label="济南初中地图"><div class="panel sc-mp">
      <div class="sc-mp-bar">
        ${mapDist()
    ? `<b>${esc(mapDist())}</b><button type="button" class="sc-mp-back" data-map-scope="all">看八个区</button>`
    : `<b>学校在哪里</b><div class="sc-view-seg" role="group" aria-label="地图范围">${seg(S.mapScope === "all", 'data-map-scope="all"', "八个区")}${seg(S.mapScope === "urban", 'data-map-scope="urban"', "主城六区")}</div>`}
      </div>
      <div class="sc-mp-box" id="scMapBox"></div>
      <div id="scMapInfo">${atlasInfoHTML()}</div>
      <p class="xf-key"><span><i class="k-ok"></i>准确位置</span><span><i></i>大概位置</span></p>
    </div></aside>`;
  }


  // 一句话基本情况：用“·”连成一行，换行时不会留下单独的点
  const factLine = (sc, withDist) => [withDist ? sc.district : "", sc.nature, sc.system, sc.boarding].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join(" · ");
  const altName = (sc) => (sc.shortName && !sc.name.includes(sc.shortName) ? sc.shortName : "");

  // 列表里的一行
  function rowHTML(sc, withDist) {
    const n = schoolPapersOf(sc).length, way = ADM.shortOf(sc.id), inCmp = S.cmp.includes(sc.id);
    return `<li class="xf-row${S.focusId === sc.id ? " is-focused" : ""}" data-sc-card="${esc(sc.id)}">
      <div class="xf-row-m">
        <h3><a href="#/schools/${esc(sc.id)}">${esc(sc.name)}</a>${altName(sc) ? `<small>${esc(altName(sc))}</small>` : ""}</h3>
        <p class="xf-meta">${factLine(sc, withDist)}</p>
        ${way ? `<p class="xf-way"><b>怎么进</b>${esc(way)}</p>` : (sc.summary ? `<p class="xf-sum">${esc(sc.summary)}</p>` : "")}
      </div>
      <div class="xf-row-r">${n ? `<span>本校真题 ${n} 套</span>` : ""}<button type="button" class="xf-cmp${inCmp ? " on" : ""}" data-sc-cmp="${esc(sc.id)}" aria-pressed="${inCmp}">${inCmp ? "已选" : "对比"}</button></div>
    </li>`;
  }

  // 学校页最后的“别的学校”：只放名字
  const nameGrid = (l, href) => `<ul class="xf-names">${l.map((x) => `<li><a href="${href || "#/schools/"}${esc(x.id)}">${esc(altName(x) || x.name)}</a></li>`).join("")}</ul>`;

  const MORE_KEYS = ["nature", "board", "primary"];
  function filtersHTML() {
    const pool = stagePool();
    const btn = (k, v, label) => `<button type="button" class="${S[k] === v ? "on" : ""}" data-sf="${k}" data-sv="${esc(v)}" aria-pressed="${S[k] === v}">${esc(label)}</button>`;
    const row = (t, h) => `<div class="xf-fr"><span>${t}</span><div>${h}</div></div>`;
    const sort = (v, t) => `<button type="button" class="${S.sort === v ? "on" : ""}" data-sc-sort="${v}" aria-pressed="${S.sort === v}">${t}</button>`;
    const used = MORE_KEYS.filter((k) => S[k]).length + (S.onlyPapers ? 1 : 0) + (S.sort !== "district" ? 1 : 0);
    return `<div class="xf-filter" id="scFilters">
      <div class="xf-ds" role="group" aria-label="选一个区">
        ${btn("district", "", "全部")}${DISTRICTS.filter((d) => pool.some((x) => x.district === d)).map((d) => btn("district", d, d.replace(/区$/, ""))).join("")}
        <button type="button" class="xf-more${S.more ? " is-open" : ""}${used ? " has" : ""}" data-sc-morebtn aria-expanded="${S.more}">筛选${used ? ` ${used}` : ""}</button>
      </div>
      ${S.more ? `<div class="xf-fp">
        ${row("公办民办", btn("nature", "公办", "公办") + btn("nature", "民办", "民办"))}
        ${row("住校", btn("board", "yes", "能住校") + btn("board", "no", "只走读"))}
        ${row("小学部", btn("primary", "yes", "有小学部") + btn("primary", "no", "只有初中"))}
        ${row("真题", `<button type="button" class="${S.onlyPapers ? "on" : ""}" data-sc-onlyp aria-pressed="${S.onlyPapers}">有本校真题</button>`)}
        ${row("排列", sort("district", "按区") + sort("papers", "本校真题多的在前") + sort("name", "按校名"))}
      </div>` : ""}
    </div>`;
  }

  function listBodyHTML() {
    const list = filtered();
    const any = S.q.trim() || S.district || S.nature || S.board || S.primary || S.onlyPapers;
    if (!list.length) return `<div class="empty"><h3>没有符合条件的学校</h3><p>少选一个条件，或者换个更短的词再搜。</p><button type="button" class="btn btn-primary" data-sc-reset>清空条件</button></div>`;
    const shown = list.slice(0, S.n);
    const group = S.sort === "district" && !S.district && !S.q.trim();
    const ul = (l) => `<ul class="xf-list panel">${l.map((x) => rowHTML(x, !group && !S.district)).join("")}</ul>`;
    const body = group
      ? DISTRICTS.filter((d) => shown.some((x) => x.district === d)).map((d) => `<h2 class="xf-gh">${esc(d)}<small>${list.filter((x) => x.district === d).length} 所</small></h2>${ul(shown.filter((x) => x.district === d))}`).join("")
      : ul(shown);
    return `<div class="xf-lh">
        <span>${S.district && !S.q.trim() ? esc(S.district) : "共"} <b>${list.length}</b> 所${any ? '<button type="button" class="btn-link" data-sc-reset>清空条件</button>' : ""}</span>
        ${GEO ? `<div class="sc-view-seg sc-vt" role="group" aria-label="列表或地图"><button type="button" class="${S.view === "list" ? "on" : ""}" data-sc-view="list">列表</button><button type="button" class="${S.view === "map" ? "on" : ""}" data-sc-view="map">地图</button></div>` : ""}
      </div>
      ${body}
      ${list.length > S.n ? `<div class="more"><button type="button" class="btn btn-lg" data-sc-more>再看 ${Math.min(PAGE, list.length - S.n)} 所</button></div>` : ""}`;
  }

  // ==================== 学校对比 ====================
  function cmpBarHTML() {
    if (!S.cmp.length) return "";
    return `<div class="sc-cmpbar" role="region" aria-label="已选的对比学校">
      <span class="sc-cmp-l">${S.cmp.map((id) => { const x = BY_ID.get(id); return `<button type="button" data-sc-cmp="${esc(id)}" aria-label="从对比里去掉${esc(x.shortName || x.name)}">${esc(x.shortName || x.name)}<i>×</i></button>`; }).join("")}</span>
      <button type="button" class="btn btn-primary btn-sm" data-sc-cmpgo ${S.cmp.length < 2 ? "disabled" : ""}>${S.cmp.length < 2 ? "再选一所" : `对比 ${S.cmp.length} 所`}</button>
    </div>`;
  }

  function cmpTableHTML() {
    const l = S.cmp.map((id) => BY_ID.get(id)).filter(Boolean);
    const rows = [
      ["在哪个区", (x) => x.district], ["公办民办", (x) => x.nature], ["学制", (x) => x.system],
      ["小学部", (x) => (hasPrimary(x) ? "有" : "没有")], ["住校", (x) => x.boarding], ["怎么进", (x) => ADM.lineOf(x.id)],
      ["教育集团", (x) => x.group], ["建校", (x) => x.founded], ["地址", (x) => x.address],
      ["指标生名额", (x) => { const n = ZB && ZB.ready() ? ZB.sumOf(x.id) : 0; return n ? `${n} 个（2026 年）` : ""; }],
      ["本校真题", (x) => { const n = schoolPapersOf(x).length; return n ? `${n} 套` : ""; }]
    ].filter(([, f]) => l.some((x) => f(x)));
    return `<table class="sc-cmpt"><thead><tr><th scope="col"><span class="sr-only">项目</span></th>${l.map((x) => `<th scope="col"><a href="#/schools/${esc(x.id)}">${esc(x.shortName || x.name)}</a></th>`).join("")}</tr></thead>
      <tbody>${rows.map(([k, f]) => {
    const v = l.map((x) => String(f(x) || "暂无相关信息"));
    const diff = new Set(v).size > 1 && !["地址", "怎么进"].includes(k);
    return `<tr${diff ? ' class="is-diff"' : ""}><th scope="row">${k}</th>${v.map((t) => `<td>${esc(t)}</td>`).join("")}</tr>`;
  }).join("")}</tbody></table>`;
  }

  function toggleCmp(id) {
    if (S.cmp.includes(id)) S.cmp = S.cmp.filter((x) => x !== id);
    else {
      if (S.cmp.length >= CMP_MAX) S.cmp.shift();
      S.cmp.push(id);
    }
    rootEl.querySelector("#scCmp").innerHTML = cmpBarHTML();
    rootEl.querySelectorAll(".xf-row [data-sc-cmp]").forEach((b) => {
      const on = S.cmp.includes(b.dataset.scCmp);
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.textContent = on ? "已选" : "对比";
    });
  }

  function openCompare() {
    const d = document.createElement("dialog");
    d.className = "sc-cmpd";
    d.setAttribute("aria-label", "学校对比");
    d.innerHTML = `<div class="sc-cmpd-h"><h2>学校对比</h2><span>底色不同的行，是几所学校不一样的地方</span><button type="button" class="sc-spot-x" aria-label="关闭">${E.ICO.x}</button></div><div class="sc-cmpd-b">${cmpTableHTML()}</div>`;
    document.body.appendChild(d);
    const close = () => { window.removeEventListener("hashchange", close); if (d.open) d.close(); d.remove(); };
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest(".sc-spot-x")) close(); });
    d.addEventListener("close", close);
    window.addEventListener("hashchange", close);
    d.showModal();
  }

  function renderList(el) {
    const all = LIST.filter((x) => (x.stage || "junior") === "junior");
    const pub = all.filter((x) => x.nature === "公办").length;
    el.innerHTML = `${window.QCHighSchools ? window.QCHighSchools.topTabsHTML("junior") : ""}
      <header class="xf-h"><h1>济南的初中</h1><p>八个区 ${all.length} 所：公办 ${pub} 所，民办 ${all.length - pub} 所。点学校名，看怎么进、学校情况和真题。</p></header>
      <div class="sc-split" id="scSplit" data-view="${S.view}">
        <div class="sc-main">
          <div class="search sc-search">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
            <input type="search" id="scQ" value="${esc(S.q)}" placeholder="搜学校、小学、小区或路名" autocomplete="off" enterkeyhint="search" aria-label="搜索济南的初中" />
            <button type="button" class="x-ic ${S.q ? "" : "hidden"}" data-sc-clearq aria-label="清空搜索">${E.ICO.x}</button>
          </div>
          ${filtersHTML()}
          <div id="scList">${listBodyHTML()}</div>
        </div>
        ${atlasPanelHTML()}
      </div>
      <div id="scCmp">${cmpBarHTML()}</div>
      <p class="xf-foot">学校情况和招生规定每年都可能变，报名以前请再问一次学校或区教育部门。</p>`;
    document.title = "济南的初中 - 济南学府 - 济南本地题库";
    mountMap(el.querySelector("#scMapBox"), mapOpts);
  }

  const paperRows = (l) => `<ul class="xf-papers">${l.map((p) => `<li><a href="#/p/${esc(p.id)}"><b>${esc(p.subject)}</b><span>${esc(cleanTitle(p))}</span></a></li>`).join("")}</ul>`;

  const miniOpts = (sc) => ({ pool: [], focus: sc, mini: true, map3d: S.map3d, label: `${sc.name}的位置` });

  function renderDetail(el, id) {
    const sc = BY_ID.get(id);
    if (!sc) {
      el.innerHTML = `<nav class="xf-crumb"><a href="#/schools">← 济南的初中</a></nav>
        <div class="empty"><h3>没有找到这所学校</h3><p>可以回到列表，按名字再找一次。</p><a class="btn btn-primary" href="#/schools">看全部初中</a></div>`;
      return;
    }
    const sp = schoolPapersOf(sc), dp = districtPapersOf(sc.district), url = safeUrl(sc.website);
    const others = stagePool().filter((x) => x.district === sc.district && x.id !== sc.id).sort((a, b) => (b.heat || 0) - (a.heat || 0));
    const alias = [...new Set([sc.shortName, ...(sc.aliases || [])].filter((x) => x && x !== sc.name))].slice(0, 4);
    const ext = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`;
    const rows = [
      sc.features ? ["特色", esc(sc.features)] : null,
      (sc.honors && sc.honors.length) ? ["荣誉", sc.honors.map(esc).join("、")] : null,
      sc.group ? ["教育集团", esc(sc.group)] : null,
      (sc.campuses && sc.campuses.length > 1) ? ["校区", sc.campuses.map(esc).join("、")] : null,
      ["地址", `${esc(sc.address || `济南市${sc.district}`)}${sc.placeNote ? `<br>${esc(sc.placeNote)}` : ""}<span class="xf-links">${ext(amapUrl(sc), "高德地图")}${ext(baiduMapUrl(sc), "百度地图")}</span>`],
      sc.wechat ? ["公众号", esc(sc.wechat)] : null,
      url ? ["网站", ext(url, url.replace(/^https?:\/\//, "").replace(/\/$/, ""))] : null
    ].filter(Boolean);
    const zb = ZB && ZB.ready() ? ZB.sectionHTML(sc) : "";
    const distLink = `#/?d=${encodeURIComponent(dp.queryDist)}`;

    el.innerHTML = `<nav class="xf-crumb" aria-label="返回"><a href="#/schools?d=${encodeURIComponent(sc.district)}">← ${esc(sc.district)}的初中</a></nav>
      <article class="panel xf-sheet">
        <header class="xf-hero">
          <div>
            <h1>${esc(sc.name)}</h1>
            <p class="xf-facts">${factLine(sc, true)}${sc.founded ? ` · <span>${esc(/年/.test(sc.founded) ? sc.founded : `${sc.founded}年`)}建校</span>` : ""}</p>
            ${sc.summary ? `<p class="xf-lead">${esc(sc.summary)}</p>` : ""}
            ${alias.length ? `<p class="xf-alias">也叫：${esc(alias.join("、"))}</p>` : ""}
          </div>
          ${GEO ? '<div class="xf-map" id="scMiniMap"></div>' : ""}
        </header>
        ${ADM.sectionHTML(sc)}
        <section class="xf-sec"><h2>学校情况</h2><div><dl class="xf-dl">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div></section>
        <section class="xf-sec"><h2>初三考高中</h2><div>${zb}<div id="scJuniorBridge"></div></div></section>
        <div id="scFls"></div>
        <section class="xf-sec"><h2>真题</h2><div>
          ${sp.length ? `<h3>本校真题<small>${sp.length} 套</small></h3>${paperRows(sp.slice(0, 6))}${sp.length > 6 ? `<p class="xf-links"><a href="#/?q=${encodeURIComponent(bestPaperQuery(sc, sp))}">看全部 ${sp.length} 套 →</a></p>` : ""}` : ""}
          ${dp.papers.length ? `<h3>${esc(dp.label)}统考真题<small>${dp.papers.length} 套</small></h3>${sp.length ? "" : paperRows(dp.papers.slice(0, 5))}<p class="xf-links"><a href="${distLink}">看全部 ${dp.papers.length} 套 →</a></p>` : ""}
        </div></section>
        ${others.length ? `<section class="xf-sec"><h2>${esc(sc.district)}的其他初中</h2><div>${nameGrid(others.slice(0, 12))}<p class="xf-links"><a href="#/schools?d=${encodeURIComponent(sc.district)}">看${esc(sc.district)}全部 ${others.length + 1} 所 →</a></p></div></section>` : ""}
      </article>
      <p class="xf-foot">学校情况和招生规定每年都可能变，报名以前请再问一次学校或区教育部门。</p>`;
    document.title = `${sc.name} - 济南学府 - 济南本地题库`;
    mountMap(el.querySelector("#scMiniMap"), () => miniOpts(sc));
    if (window.QCHighSchools) {
      window.QCHighSchools.ensureLoaded().then(() => {
        const box = el.querySelector("#scJuniorBridge");
        if (!box || curId !== sc.id) return;
        box.innerHTML = window.QCHighSchools.juniorBridgeCardHTML(sc);
        el.querySelector("#scFls").outerHTML = window.QCHighSchools.flsHTML(sc.id);
      }).catch(() => {});
    }
  }

  // 只换地图上方的按钮和下方的说明，地图本身留着，这样放大缩小是连着动的
  function refreshAtlas() {
    if (!rootEl || curId) return;
    const old = rootEl.querySelector("#scAtlas");
    if (!old) return;
    const t = document.createElement("div");
    t.innerHTML = atlasPanelHTML();
    old.querySelector(".sc-mp-bar").replaceWith(t.querySelector(".sc-mp-bar"));
    old.querySelector("#scMapInfo").replaceWith(t.querySelector("#scMapInfo"));
    paintMap(old.querySelector("#scMapBox"), mapOpts());
  }

  function refreshListOnly(keepFilters) {
    if (!rootEl || curId) return;
    refreshAtlas();
    if (!keepFilters) {
      const f = rootEl.querySelector("#scFilters");
      if (f) {
        f.outerHTML = filtersHTML();
      }
    }
    const l = rootEl.querySelector("#scList");
    if (l) l.innerHTML = listBodyHTML();
  }

  function setView(v) {
    S.view = v;
    const sp = rootEl && rootEl.querySelector("#scSplit");
    if (!sp) return;
    sp.dataset.view = v;
    sp.querySelectorAll("[data-sc-view]").forEach((b) => b.classList.toggle("on", b.dataset.scView === v));
    if (v === "map") paintMap(sp.querySelector("#scMapBox"), mapOpts());
  }

  function focusSchoolOnAtlas(id) {
    if (!BY_ID.has(id)) return;
    S.focusId = id;
    refreshAtlas();
    rootEl.querySelectorAll("[data-sc-card]").forEach((c) => c.classList.toggle("is-focused", c.dataset.scCard === id));
  }

  function bindEvents() {
    if (bound) return;
    bound = true;
    let t = 0;
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "scQ") {
        S.q = e.target.value; S.n = PAGE;
        const clr = rootEl && rootEl.querySelector("[data-sc-clearq]");
        if (clr) clr.classList.toggle("hidden", !S.q);
        clearTimeout(t);
        t = setTimeout(() => refreshListOnly(false), 120);
      }
    });
    // 键盘也能用地图；鼠标停在学校卡片上，地图上的圆点跟着亮
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".sm [role=button]")) {
        e.preventDefault();
        e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    });
    document.addEventListener("mouseover", (e) => {
      if (!rootEl || curId || !e.target.closest) return;
      const c = e.target.closest("[data-sc-card]"), id = c ? c.dataset.scCard : "";
      if (id === hotId) return;
      hotId = id;
      rootEl.querySelectorAll(".sm-dot.is-hot").forEach((x) => x.classList.remove("is-hot"));
      const dot = id && rootEl.querySelector(`#scMapBox [data-map-pin="${CSS.escape(id)}"], #scMapBox [data-id="${CSS.escape(id)}"]`);
      if (dot) { dot.classList.add("is-hot"); if (dot.nextSibling) dot.parentNode.appendChild(dot); }
    });
    document.addEventListener("click", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (activeSub) return;
      const pinEl = e.target.closest("[data-map-pin]");
      if (pinEl && !curId) {
        e.preventDefault();
        S.focusId === pinEl.dataset.mapPin ? (S.focusId = "", refreshListOnly(true)) : focusSchoolOnAtlas(pinEl.dataset.mapPin);
        return;
      }
      const distEl = e.target.closest("[data-map-dist]");
      if (distEl && !curId) {
        const dName = distEl.dataset.mapDist;
        if (dName === mapDist() && !distEl.closest("button")) return;
        S.district = S.district === dName ? "" : dName;
        S.focusId = "";
        S.n = PAGE;
        refreshListOnly(false);
        return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("scSort" in d) { S.sort = d.scSort; S.n = PAGE; refreshListOnly(false); return; }
      if ("scMorebtn" in d) { S.more = !S.more; refreshListOnly(false); return; }
      if ("mapScope" in d) {
        S.district = ""; S.focusId = ""; S.mapScope = d.mapScope; S.n = PAGE;
        refreshListOnly(false); return;
      }
      if ("scUnfocus" in d) { S.focusId = ""; refreshListOnly(true); return; }
      if ("sf" in d) {
        S[d.sf] = S[d.sf] === d.sv ? "" : d.sv;
        if (d.sf === "district") S.focusId = "";
        S.n = PAGE;
        refreshListOnly(false); return;
      }
      if ("scOnlyp" in d) { S.onlyPapers = !S.onlyPapers; S.n = PAGE; refreshListOnly(false); return; }
      if ("scReset" in d) {
        Object.assign(S, { q: "", district: "", nature: "", board: "", primary: "", onlyPapers: false, focusId: "", mapScope: "all", n: PAGE });
        const inp = rootEl.querySelector("#scQ"); if (inp) inp.value = "";
        const clr = rootEl.querySelector("[data-sc-clearq]"); if (clr) clr.classList.add("hidden");
        refreshListOnly(false); return;
      }
      if ("scClearq" in d) {
        S.q = ""; S.n = PAGE;
        const inp = rootEl.querySelector("#scQ"); if (inp) { inp.value = ""; inp.focus(); }
        b.classList.add("hidden"); refreshListOnly(false); return;
      }
      if ("scMore" in d) {
        const y = window.scrollY; S.n += PAGE; refreshListOnly(true);
        window.scrollTo({ top: y, behavior: "instant" }); return;
      }
      if ("scView" in d) { setView(d.scView); return; }
      if ("scCmp" in d) { toggleCmp(d.scCmp); return; }
      if ("scCmpgo" in d) { openCompare(); return; }
      if ("scRetry" in d) { render(rootEl, curId, ""); return; }
    });
  }

  async function render(el, subPath, queryStr) {
    rootEl = el;
    const rawSub = String(subPath || "").replace(/^\/+|\/+$/g, "");
    const isHS = rawSub === "hs" || rawSub.startsWith("hs/");
    const isPath = rawSub === "path";
    const isPolicy = rawSub === "policy";
    const isWay = rawSub === "ruxue";
    const isQuota = rawSub === "quota" && ZB;
    activeSub = isHS ? "hs" : (isPath ? "path" : (isPolicy ? "policy" : (isWay ? "ruxue" : (isQuota ? "quota" : ""))));
    curId = (!isHS && !isPath && !isPolicy && !isWay && !isQuota) ? rawSub : "";
    bindEvents();
    if (!activeSub && queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("d")) { S.district = p.get("d") || ""; S.focusId = ""; }
      if (p.has("q")) S.q = p.get("q") || "";
      if (p.has("n")) S.nature = p.get("n") || "";
      if (p.has("b")) S.board = p.get("b") || "";
      S.n = PAGE;
    }
    if (!DATA) {
      el.innerHTML = `<div class="page-t"><div><h1>济南学府</h1><p>正在加载学校资料和地图…</p></div></div><div class="x-load"><i></i></div>`;
      try {
        const [raw] = await Promise.all([D.schools(), ADM.ensureLoaded().catch(() => null), ZB ? ZB.ensureLoaded().catch(() => null) : null]);
        ingestData(raw);
      } catch (err) {
        el.innerHTML = `<div class="page-t"><h1>济南学府</h1></div><div class="empty"><h3>学府资料没有加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" data-sc-retry>重新加载</button></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (isWay && ADM.ready()) return ADM.render(el, queryStr);
    if (isQuota) {
      if (ZB.ready()) return ZB.render(el, queryStr);
      el.innerHTML = `<div class="page-t"><h1>指标生名额</h1></div><div class="empty"><h3>名额表没有加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" data-sc-retry>重新加载</button></div>`;
      return;
    }
    if (isHS && window.QCHighSchools) {
      const hsId = rawSub.startsWith("hs/") ? rawSub.slice(3) : "";
      return window.QCHighSchools.render(el, hsId ? "detail" : "list", hsId, queryStr);
    }
    if (isPath && window.QCHighSchools) {
      return window.QCHighSchools.render(el, "path", "", queryStr);
    }
    if (isPolicy && window.QCHighSchools) {
      return window.QCHighSchools.render(el, "policy", "", queryStr);
    }
    if (curId) renderDetail(el, curId);
    else renderList(el);
  }

  async function ensureJuniorLoaded() {
    if (DATA) return DATA;
    const [raw] = await Promise.all([D.schools(), ADM.ensureLoaded().catch(() => null), ZB ? ZB.ensureLoaded().catch(() => null) : null]);
    ingestData(raw);
    return DATA;
  }

  window.QCSchools = {
    render,
    _h: {
      ensureLoaded: ensureJuniorLoaded,
      setInactive: () => { activeSub = "ext"; },
      geo: () => GEO,
      schoolPoint,
      mountMap,
      paintMap,
      amapUrl,
      baiduMapUrl,
      safeUrl,
      juniorList: () => LIST.filter((x) => (x.stage || "junior") === "junior"),
      juniorById: (id) => BY_ID.get(id),
      byId: (id) => BY_ID.get(id),
      juniorCount: () => LIST.filter((x) => (x.stage || "junior") === "junior").length,
      factLine,
      nameGrid
    }
  };
})();
