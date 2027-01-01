/**
 * 智能组卷（#/zujuan）：自己挑题（中间看题、右边是选好的题），或者按题型自动出一套；出好的卷子可以在线做、下载、分享、存起来。
 * 题目目录是 data/zujuan.js；题目内容打开时才加载原卷；选好的题按学科分开存在浏览器里。
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine, UI = window.QCUI, T = window.QCTopics, C = window.QCCore;
  const PAPERS = window.JINAN_PAPERS || [];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const loadLS = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const saveLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { UI.toast("浏览器存不下了，没有存上"); } };

  const KEY_BASKETS = "quancheng_zujuan_baskets_v1";
  const KEY_SAVED = "quancheng_zujuan_saved_v1";
  const SUBJECTS = ["数学", "物理", "化学", "英语", "语文", "历史", "道法", "地理", "生物"];
  const JR_GRADES = ["七年级", "八年级", "九年级"];
  const HS_GRADES = ["高一", "高二", "高三"];
  const GRADES = [...JR_GRADES, ...HS_GRADES];
  const matchGrade = (g, f) => !f || (f === "初中" ? JR_GRADES.includes(g) : f === "高中" ? HS_GRADES.includes(g) : g === f);
  const EXAM_TYPES = [["", "全部"], ["zk", "中考真题"], ["ym1", "一模"], ["ym2", "二模"], ["ym3", "三模"], ["mid", "期中"], ["final", "期末"], ["mon", "月考"], ["unit", "单元"], ["other", "其他"]];
  const Q = window.QCFind, DISTRICTS = Q.DISTRICTS;
  const QTYPE_ORDER = ["单选题", "多选题", "填空题", "填空与默写", "积累与简答", "实验与探究", "作图与实验", "解答与计算", "材料分析与简答", "阅读理解", "完形填空", "七选五", "语法/阅读填空", "补全对话", "情景运用（看图写话）", "词汇与句子", "古诗文与名著", "现代文阅读", "综合性学习", "作文与书面表达"];
  const CN_NUM = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
  const PAGE_SIZE = 10;

  // 各学科知识点课程模块树
  const CHEM_GROUPS = [
    ["物质与微观", ["物理变化与化学变化", "微粒、原子结构与元素周期表", "化学式、化合价与化学用语"]],
    ["常见物质与溶液", ["空气、氧气与燃烧灭火", "水、溶液与溶解度曲线", "碳和碳的氧化物", "金属材料、活动性与置换", "酸、碱、盐与复分解反应"]],
    ["变化、能源与生活", ["质量守恒与化学方程式", "化学与生活、能源及新材料", "物质变化与综合应用"]],
    ["实验、推断与计算", ["化学实验基本操作", "常见气体制取与实验探究", "物质鉴别、除杂与框图推断", "化学定量与图表计算"]]
  ];
  const CN_GROUPS = [
    ["积累与运用", ["字音字形与书写", "词语与病句", "古诗文默写", "文学与文化常识", "综合性学习"]],
    ["古诗文与名著", ["文言文阅读", "古诗词鉴赏", "名著阅读"]],
    ["现代文与写作", ["现代文阅读", "作文"]]
  ];
  const EN_GROUPS = [
    ["阅读与完形", ["阅读理解", "完形填空", "还原选句（七选五）"]],
    ["语篇与交际", ["阅读填空", "补全对话", "情景运用（看图写话）"]],
    ["词汇与写作", ["词汇与句子", "书面表达（作文）"]]
  ];
  const HIS_GROUPS = [
    ["中国史", ["中国古代史", "中国近代史", "中国现代史", "中国近现代史综合"]],
    ["世界史", ["世界古代史", "世界近代史", "世界现代史"]]
  ];
  const DAOFA_GROUPS = [
    ["国情、法治与文化", ["国情与高质量发展", "民主、法治与宪政", "中华文化与民族精神"]],
    ["成长、创新与世界", ["生命、道德与成长", "科技、生态与创新", "国际视野与人类命运"]]
  ];

  // 自动出卷：每科几种现成的样子
  const PRESETS = {
    "数学": [
      { name: "随堂小测（10 题）", counts: { "单选题": 6, "填空题": 2, "解答与计算": 2 } },
      { name: "期中期末练习（16 题）", counts: { "单选题": 8, "填空题": 4, "解答与计算": 4 } },
      { name: "和济南中考一样（22 题）", counts: { "单选题": 10, "填空题": 5, "解答与计算": 7 } },
      { name: "难一点的（6 题）", counts: { "单选题": 2, "填空题": 1, "解答与计算": 3 } }
    ],
    "物理": [
      { name: "随堂小测（12 题）", counts: { "单选题": 6, "多选题": 2, "填空题": 2, "实验与探究": 2 } },
      { name: "和济南中考一样（19 题）", counts: { "单选题": 10, "多选题": 4, "填空题": 2, "实验与探究": 2, "解答与计算": 1 } },
      { name: "实验和作图（8 题）", counts: { "作图与实验": 1, "实验与探究": 4, "解答与计算": 3 } }
    ],
    "化学": [
      { name: "随堂小测（13 题）", counts: { "单选题": 8, "多选题": 3, "实验与探究": 1, "解答与计算": 1 } },
      { name: "和济南中考一样（20 题）", counts: { "单选题": 10, "多选题": 5, "实验与探究": 3, "解答与计算": 2 } },
      { name: "实验、推断和计算（8 题）", counts: { "多选题": 2, "实验与探究": 3, "解答与计算": 3 } }
    ],
    "英语": [
      { name: "阅读和完形（4 篇）", counts: { "阅读理解": 2, "完形填空": 1, "七选五": 1 } },
      { name: "除了听力的一整套（8 篇）", counts: { "阅读理解": 3, "完形填空": 1, "七选五": 1, "语法/阅读填空": 1, "情景运用（看图写话）": 1, "作文与书面表达": 1 } },
      { name: "看图写话（3 套）", counts: { "情景运用（看图写话）": 3 } },
      { name: "填空和对话（4 篇）", counts: { "语法/阅读填空": 2, "补全对话": 1, "情景运用（看图写话）": 1 } }
    ],
    "语文": [
      { name: "基础和古诗文", counts: { "单选题": 4, "填空与默写": 2, "古诗文与名著": 2 } },
      { name: "一整套，有作文", counts: { "单选题": 3, "填空与默写": 2, "古诗文与名著": 2, "现代文阅读": 2, "作文与书面表达": 1 } }
    ],
    "历史": [
      { name: "单元测试（14 题）", counts: { "单选题": 12, "材料分析与简答": 2 } },
      { name: "材料大题（6 题）", counts: { "单选题": 2, "材料分析与简答": 4 } }
    ],
    "道法": [
      { name: "单元测试（14 题）", counts: { "单选题": 12, "材料分析与简答": 2 } },
      { name: "材料大题（6 题）", counts: { "单选题": 2, "材料分析与简答": 4 } }
    ],
    "地理": [
      { name: "小测（10 题）", counts: { "单选题": 8, "材料分析与简答": 2 } }
    ],
    "生物": [
      { name: "小测（10 题）", counts: { "单选题": 8, "材料分析与简答": 2 } }
    ]
  };

  let DATA = null; // window.QC_ZUJUAN
  let ITEMS = [];  // flat enriched objects for fast filtering
  let BY_KEY = new Map();
  let PAPER_META = new Map();
  let rootEl = null, bound = false, pageTicket = 0;

  const S = {
    tab: "pick", // pick | auto | saved
    subject: "数学",
    grade: "",
    topics: new Set(),
    qType: "",
    examType: "",
    district: "",
    year: "",
    onlyImg: false,
    onlySol: false,
    q: "",
    sort: "new", // new | sol | rand
    randSeed: 1,
    page: 1,
    openAns: new Set(),
    openFull: new Set(),
    autoCounts: {},
    autoPreferNew: true,
    autoPreferSol: false,
    autoSkipDone: true,
    treeOpenMobile: false,
    basketOpenMobile: false
  };

  let baskets = loadLS(KEY_BASKETS, {}); // { [subject]: { title, items: [key...] } }
  let savedPapers = loadLS(KEY_SAVED, []); // [{ id, title, subject, grade, createdAt, items: [key...] }]

  function getBasket(sub) {
    const s = sub || S.subject;
    if (!baskets[s] || !Array.isArray(baskets[s].items)) baskets[s] = { title: "", items: [] };
    return baskets[s];
  }
  function persistBaskets() {
    saveLS(KEY_BASKETS, baskets);
    window.dispatchEvent(new CustomEvent("qc-zujuan"));
  }
  function totalBasketCount() {
    return Object.values(baskets).reduce((n, b) => n + (b && Array.isArray(b.items) ? b.items.length : 0), 0);
  }
  function defaultPaperTitle(sub, keys) {
    const list = (keys || []).map((k) => BY_KEY.get(k)).filter(Boolean);
    const grades = [...new Set(list.map((x) => x.grade).filter(Boolean))];
    const tps = [...new Set(list.map((x) => x.topic).filter(Boolean))];
    const gStr = grades.length === 1 ? grades[0] : (S.grade || (grades.length && grades.every((g) => HS_GRADES.includes(g)) ? "高中" : "初中"));
    const tStr = tps.length === 1 ? `·${tps[0]}` : (tps.length === 2 ? `·${tps[0]}与${tps[1]}` : "");
    return `${gStr}${sub}${tStr}练习`;
  }

  function baseNum(n) { return String(n || "").match(/^\d+/)?.[0] || String(n || ""); }

  async function ensureLoaded() {
    if (DATA) return DATA;
    const raw = await D.zujuan();
    DATA = raw || { p: [], t: [], q: [], r: [] };
    ITEMS = [];
    BY_KEY.clear();
    PAPER_META.clear();

    // 合并理科大题的同题号多小问（如 21(1)、21(2)）为一道完整组卷大题，同时保留整篇阅读/作文
    const grouped = new Set();
    for (let i = 0; i < DATA.r.length; i++) {
      const [pi, secId, qNum, ti, qi, fl] = DATA.r[i];
      const paperId = DATA.p[pi];
      const p = D.get(paperId);
      if (!p) continue;
      let pm = PAPER_META.get(paperId);
      if (!pm) {
        if (p.same) continue;
        const mo = Q.month(p);
        pm = {
          paper: p,
          month: mo,
          year: Math.floor(mo / 100),
          examType: Q.kind(p),
          districts: Q.districts(p),
          shortTitle: Q.label(p),
          hay: ""
        };
        PAPER_META.set(paperId, pm);
      }
      const isWhole = Boolean(fl & 8);
      const bNum = qNum ? baseNum(qNum) : "";
      const key = isWhole ? `${paperId}|${secId}|` : `${paperId}|${secId}|${bNum}`;
      if (grouped.has(key)) continue;
      grouped.add(key);

      const topic = DATA.t[ti] || "综合";
      const qType = DATA.q[qi] || "综合题";
      const item = {
        key,
        paperId,
        secId,
        qNum: isWhole ? "" : bNum,
        origNum: qNum,
        subject: p.subject,
        grade: p.grade,
        topic,
        qType,
        fl,
        hasImg: Boolean(fl & 1),
        hasSol: Boolean(fl & 2),
        isSubj: Boolean(fl & 4),
        isWhole,
        month: pm.month,
        year: pm.year,
        examType: pm.examType,
        districts: pm.districts,
        paperTitle: pm.shortTitle,
        hay: `${pm.hay} ${topic.toLowerCase()} ${qType.toLowerCase()} ${bNum}`
      };
      ITEMS.push(item);
      BY_KEY.set(key, item);
    }

    // 清理本地篮子里失效的 key
    let changed = false;
    Object.keys(baskets).forEach((s) => {
      if (!baskets[s] || !Array.isArray(baskets[s].items)) return;
      const clean = baskets[s].items.filter((k) => BY_KEY.has(k));
      if (clean.length !== baskets[s].items.length) { baskets[s].items = clean; changed = true; }
    });
    if (changed) saveLS(KEY_BASKETS, baskets);
    syncDefaultAutoCounts();
    return DATA;
  }

  function syncDefaultAutoCounts() {
    const ps = PRESETS[S.subject] || [];
    S.autoCounts = Object.assign({}, (ps[0] && ps[0].counts) || {});
  }

  function subjectPool(sub) {
    return ITEMS.filter((x) => x.subject === (sub || S.subject));
  }

  function matchesFilters(x, skip) {
    if (x.subject !== S.subject) return false;
    if (skip !== "grade" && !matchGrade(x.grade, S.grade)) return false;
    if (skip !== "topics" && S.topics.size && !S.topics.has(x.topic)) return false;
    if (skip !== "qType" && S.qType && x.qType !== S.qType) return false;
    if (skip !== "examType" && S.examType && x.examType !== S.examType) return false;
    if (skip !== "district" && S.district && !x.districts.includes(S.district)) return false;
    if (skip !== "year" && S.year && x.year !== +S.year) return false;
    if (skip !== "onlyImg" && S.onlyImg && !x.hasImg) return false;
    if (skip !== "onlySol" && S.onlySol && !x.hasSol) return false;
    if (S.q.trim()) {
      if (!Q.test(D.get(x.paperId), S.q, x.hay)) return false;
    }
    return true;
  }

  function hashRank(str, seed) {
    let h = (seed * 2654435761) >>> 0;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 2246822519) >>> 0;
    return h;
  }

  function filteredItems() {
    const list = ITEMS.filter((x) => matchesFilters(x));
    if (S.sort === "rand") return list.sort((a, b) => hashRank(a.key, S.randSeed) - hashRank(b.key, S.randSeed));
    if (S.sort === "sol") return list.sort((a, b) => (b.hasSol - a.hasSol) || (b.month - a.month) || a.key.localeCompare(b.key));
    return list.sort((a, b) => (b.month - a.month) || (b.hasSol - a.hasSol) || a.key.localeCompare(b.key));
  }

  function topicGroupsFor(sub, countsMap) {
    const allTopics = Object.keys(countsMap).filter((t) => countsMap[t] > 0);
    const buildFromPairs = (pairs) => {
      const gs = [], used = new Set();
      pairs.forEach(([t, g]) => {
        if (!countsMap[t]) return;
        used.add(t);
        let box = gs.find((x) => x.g === g);
        if (!box) gs.push((box = { g, list: [] }));
        box.list.push(t);
      });
      const rest = allTopics.filter((t) => !used.has(t)).sort((a, b) => countsMap[b] - countsMap[a]);
      if (rest.length) gs.push({ g: "其他综合", list: rest });
      return gs;
    };
    const buildFromLists = (defs) => {
      const gs = [], used = new Set();
      defs.forEach(([g, arr]) => {
        const hit = arr.filter((t) => countsMap[t]);
        hit.forEach((t) => used.add(t));
        if (hit.length) gs.push({ g, list: hit });
      });
      const rest = allTopics.filter((t) => !used.has(t)).sort((a, b) => countsMap[b] - countsMap[a]);
      if (rest.length) gs.push({ g: "其他综合", list: rest });
      return gs;
    };
    if (sub === "数学" && T && T.MATH) return buildFromPairs(T.MATH);
    if (sub === "物理" && T && T.PHYS) return buildFromPairs([...T.PHYS, ["实验与综合", "综合"]]);
    if (sub === "化学" && T && T.CHEM) return buildFromPairs(T.CHEM);
    if (sub === "化学") return buildFromLists(CHEM_GROUPS);
    if (sub === "语文" && T && T.CN) return buildFromPairs([...T.CN, ["作文", "写作"]]);
    if (sub === "语文") return buildFromLists(CN_GROUPS);
    if (sub === "英语") return buildFromLists(EN_GROUPS);
    if (sub === "历史" && T && T.HIS) return buildFromPairs(T.HIS);
    if (sub === "历史") return buildFromLists(HIS_GROUPS);
    if (sub === "道法" && T && T.DF) return buildFromPairs(T.DF);
    if (sub === "道法") return buildFromLists(DAOFA_GROUPS);
    if (sub === "地理" && T && T.GEO) return buildFromPairs(T.GEO);
    if (sub === "生物" && T && T.BIO) return buildFromPairs(T.BIO);
    return [{ g: `${sub}核心考点`, list: allTopics.sort((a, b) => countsMap[b] - countsMap[a]) }];
  }

  function qTypesFor(sub, countsMap) {
    const keys = Object.keys(countsMap).filter((k) => countsMap[k] > 0);
    return keys.sort((a, b) => {
      const ia = QTYPE_ORDER.indexOf(a), ib = QTYPE_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || countsMap[b] - countsMap[a];
    });
  }

  function estimateTimeMin(items) {
    return items.reduce((m, it) => {
      if (it.qType === "作文与书面表达") return m + 30;
      if (it.isWhole || it.qType === "阅读理解" || it.qType === "完形填空" || it.qType === "现代文阅读") return m + 8;
      if (it.isSubj || it.qType === "解答与计算" || it.qType === "实验与探究" || it.qType === "材料分析与简答") return m + 6;
      return m + 2;
    }, 0);
  }

  // ==================== 试题篮操作 ====================
  function toggleBasketItem(key) {
    const it = BY_KEY.get(key);
    if (!it) return false;
    const b = getBasket(it.subject);
    const idx = b.items.indexOf(key);
    if (idx >= 0) {
      b.items.splice(idx, 1);
      persistBaskets();
      return false;
    }
    if (b.items.length >= 60) {
      UI.toast("一份卷子最多 60 道题");
      return false;
    }
    b.items.push(key);
    persistBaskets();
    return true;
  }

  function swapBasketItem(key) {
    const it = BY_KEY.get(key);
    if (!it) return;
    const b = getBasket(it.subject);
    const idx = b.items.indexOf(key);
    if (idx < 0) return;
    const inBasket = new Set(b.items);
    // 同学科 + 同知识点 + 同题型（优先同年级）
    let cands = ITEMS.filter((x) => !inBasket.has(x.key) && x.subject === it.subject && x.topic === it.topic && x.qType === it.qType);
    const sameGrade = cands.filter((x) => x.grade === it.grade);
    if (sameGrade.length) cands = sameGrade;
    if (!cands.length) {
      // 放宽到同题型 + 同年级
      cands = ITEMS.filter((x) => !inBasket.has(x.key) && x.subject === it.subject && x.qType === it.qType && (!S.grade || x.grade === S.grade));
    }
    if (!cands.length) { UI.toast("没有别的同类题可以换了"); return; }
    const pick = cands[Math.floor(Math.random() * cands.length)];
    b.items[idx] = pick.key;
    persistBaskets();
    UI.toast(`换成了：${pick.paperTitle}${pick.qNum ? ` 第 ${pick.qNum} 题` : ""}`);
    refreshBasketAndButtons();
  }

  function moveBasketItem(key, dir) {
    const b = getBasket();
    const idx = b.items.indexOf(key);
    const nxt = idx + dir;
    if (idx < 0 || nxt < 0 || nxt >= b.items.length) return;
    [b.items[idx], b.items[nxt]] = [b.items[nxt], b.items[idx]];
    persistBaskets();
    refreshBasketOnly();
  }

  // ==================== 一键智能组卷核心算法（按知识点均衡轮询抽题） ====================
  function runAutoGenerate() {
    const wantMap = S.autoCounts || {};
    const qTypes = Object.keys(wantMap).filter((k) => Number(wantMap[k]) > 0);
    if (!qTypes.length) { UI.toast("先定好每种题几道"); return; }

    const b = getBasket();
    const pickedKeys = [];
    const usedKey = new Set();
    const usedPaperForWhole = new Set();
    const donePapers = new Set();
    if (S.autoSkipDone) {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("quancheng_paper_prog_v1_")) {
          const g = loadLS(k, null);
          if (g && g.submitted) donePapers.add(k.slice("quancheng_paper_prog_v1_".length));
        }
      }
    }

    const basePool = ITEMS.filter((x) => matchesFilters(x, "qType"));
    const targetTopics = S.topics.size ? [...S.topics] : [...new Set(basePool.map((x) => x.topic))];

    const scoreItem = (x) => {
      let w = Math.random() * 12;
      if (S.autoPreferNew) w += Math.max(0, (x.year - 2021) * 8);
      if (S.autoPreferSol && x.hasSol) w += 18;
      if (S.autoSkipDone && donePapers.has(x.paperId)) w -= 25;
      return w;
    };

    const shortage = [];
    qTypes.forEach((qt) => {
      const need = Math.min(30, Number(wantMap[qt]) || 0);
      const pool = basePool.filter((x) => x.qType === qt && !usedKey.has(x.key));
      // 按知识点分桶，均衡轮询抽题，避免全抽自同一考点
      const buckets = new Map();
      pool.forEach((x) => {
        if (!buckets.has(x.topic)) buckets.set(x.topic, []);
        buckets.get(x.topic).push(x);
      });
      buckets.forEach((arr) => arr.sort((a, b) => scoreItem(b) - scoreItem(a)));

      const activeTopics = targetTopics.filter((t) => buckets.has(t) && buckets.get(t).length);
      // 打乱起始考点顺序
      for (let i = activeTopics.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [activeTopics[i], activeTopics[j]] = [activeTopics[j], activeTopics[i]];
      }

      let got = 0, round = 0;
      while (got < need && activeTopics.length && round < 40) {
        round++;
        let progressed = false;
        for (const tp of activeTopics) {
          if (got >= need) break;
          const arr = buckets.get(tp);
          while (arr && arr.length) {
            const cand = arr.shift();
            if (usedKey.has(cand.key)) continue;
            // 同卷同类整篇阅读尽量分散取自不同试卷
            if (cand.isWhole && usedPaperForWhole.has(`${cand.paperId}|${qt}`) && arr.length > 0) continue;
            usedKey.add(cand.key);
            if (cand.isWhole) usedPaperForWhole.add(`${cand.paperId}|${qt}`);
            pickedKeys.push(cand.key);
            got++;
            progressed = true;
            break;
          }
        }
        if (!progressed) break;
      }
      if (got < need) shortage.push(`${qt}缺 ${need - got} 题`);
    });

    if (!pickedKeys.length) {
      UI.toast("这样选没有题，换个年级、地区或知识点试试");
      return;
    }
    b.items = pickedKeys;
    b.title = defaultPaperTitle(S.subject, pickedKeys);
    persistBaskets();
    UI.toast(shortage.length ? `出了 ${pickedKeys.length} 道题（${shortage.join("、")}）` : `出好了，${pickedKeys.length} 道题`);
    renderAll();
  }

  // ==================== 将试题篮编译为标准可执行/可导出 Word 试卷对象 ====================
  async function buildAssembledPaper(title, keys, subject) {
    const items = (keys || []).map((k) => BY_KEY.get(k)).filter(Boolean);
    if (!items.length) return null;
    const pIds = [...new Set(items.map((x) => x.paperId))];
    await Promise.all(pIds.map((id) => D.load(id).catch(() => null)));

    // 先按题型自然顺序归类，同题型内保持用户在篮中的顺序
    const qtGroups = new Map();
    items.forEach((it) => {
      if (!qtGroups.has(it.qType)) qtGroups.set(it.qType, []);
      qtGroups.get(it.qType).push(it);
    });
    const orderedTypes = [...qtGroups.keys()].sort((a, b) => {
      const ia = QTYPE_ORDER.indexOf(a), ib = QTYPE_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });

    const secs = [];
    let qNo = 0;
    const usedWhole = new Set(), usedLoose = new Set();

    const cloneQ = (p, s, q, topicTag) => {
      qNo += 1;
      const c = Object.assign({}, q, {
        num: String(qNo),
        _zjTopic: topicTag || q._zjTopic || "",
        from: { paperId: p.id, secId: s.id, num: q.num, title: Q.label(p), secTitle: s.title }
      });
      const v = C.getQuestionVisualId(p, s, q), a = C.getAnswerVisualId(p, s, q), o = C.getOptionVisualMap(p, s, q);
      if (v) c.imageId = v;
      if (a) c.answerVisual = a;
      if (o) c._optionVisuals = Object.assign({}, o);
      return c;
    };

    let majorIdx = 0;
    const nextRoman = () => CN_NUM[majorIdx++] || String(majorIdx);

    orderedTypes.forEach((qt) => {
      const group = qtGroups.get(qt);
      const loosePack = [];
      let looseSecType = "fill";

      group.forEach((it) => {
        const p = D.get(it.paperId);
        const s = p && (p.sections || []).find((x) => x.id === it.secId);
        if (!s) return;

        // 作文大题
        if (s.type === "writing" || s.type === "essay") {
          const wk = `${p.id}|${s.id}`;
          if (usedWhole.has(wk)) return;
          usedWhole.add(wk);
          const sv = C.getSectionVisualId(p, s) || ((s.questions && s.questions[0]) ? C.getQuestionVisualId(p, s, s.questions[0]) : "");
          secs.push(Object.assign({}, s, {
            id: `z${secs.length}`,
            title: `${nextRoman()}、${qt}（${Q.label(p)}）`,
            plainTitle: undefined,
            visualId: sv || undefined,
            fromPaper: { paperId: p.id, secId: s.id, title: Q.label(p), secTitle: s.title }
          }));
          return;
        }

        // 保留所有有效题目（含 mode:"draw" 解答/作图/实验/语文简答题，绝不漏题）
        const qs = (s.questions || []).filter((q) => q && (String(q.answer || "").trim() || q.mode === "draw"));
        const isWhole = it.isWhole || Boolean(s.passage || s.optionBank || C.getSectionVisualId(p, s)) || p.subject === "英语";

        if (isWhole) {
          const wk = `${p.id}|${s.id}`;
          if (usedWhole.has(wk) || !qs.length) return;
          usedWhole.add(wk);
          const map = {}, qq = qs.map((q) => { const c = cloneQ(p, s, q, it.topic); map[String(q.num)] = c.num; return c; });
          const re = (txt) => (typeof txt === "string"
            ? txt.replace(/_{2,}(\d+)_{2,}/g, (m, n) => (map[n] ? `__${map[n]}__` : m))
                 .replace(/\((\d+)\)(\s*_{3,})/g, (m, n, r) => (map[n] ? `(${map[n]})${r}` : m))
                 .replace(/(^|\s)(\d+)\.(\s*_{3,})/g, (m, a, n, r) => (map[n] ? `${a}${map[n]}.${r}` : m))
            : txt);
          secs.push(Object.assign({}, s, {
            id: `z${secs.length}`,
            title: `${nextRoman()}、${qt}（${Q.label(p)}）`,
            plainTitle: undefined,
            questions: qq,
            passage: re(s.passage),
            visualId: C.getSectionVisualId(p, s) || undefined,
            translation: (s.translation || []).map((x) => Object.assign({}, x, { en: String(x.en || "").replace(/\[\[(\d+)\|/g, (m, n) => (map[n] ? `[[${map[n]}|` : m)) })),
            handout: null,
            fromPaper: { paperId: p.id, secId: s.id, title: Q.label(p), secTitle: s.title }
          }));
          return;
        }

        // 独立小题（保留同题号 (1)(2)(3) 子问完整性）
        const b = baseNum(it.qNum || it.origNum);
        const fam = qs.filter((q) => baseNum(q.num) === b);
        const lk = `${p.id}|${s.id}|${b}`;
        if (usedLoose.has(lk) || !fam.length) return;
        usedLoose.add(lk);
        looseSecType = s.type || looseSecType;
        fam.forEach((q) => loosePack.push([p, s, q, it.topic]));
      });

      if (loosePack.length) {
        const qq = loosePack.map(([p, s, q, tp]) => cloneQ(p, s, q, tp));
        secs.push({
          id: `z${secs.length}`,
          title: `${nextRoman()}、${qt}（共 ${qq.length} 小题）`,
          type: qt === "单选题" ? "mcq" : (qt === "多选题" ? "multi_mcq" : looseSecType),
          questions: qq
        });
      }
    });

    if (!secs.length) return null;
    const sub = subject || items[0].subject;
    const grades = [...new Set(items.map((x) => x.grade).filter(Boolean))];
    const finalTitle = (title || "").trim() || defaultPaperTitle(sub, keys);
    return {
      id: "zujuan_" + Date.now(),
      virtual: true,
      title: finalTitle,
      shortTitle: finalTitle,
      subject: sub,
      grade: grades.length === 1 ? grades[0] : (S.grade || (grades.length && grades.every((g) => HS_GRADES.includes(g)) ? "高中" : "初中")),
      district: "济南本地题库自主组卷",
      year: String(new Date().getFullYear()),
      examType: "自主组卷",
      duration: Math.max(15, Math.min(120, Math.round(estimateTimeMin(items) / 5) * 5)),
      sections: secs,
      _normalized: true
    };
  }

  // ==================== 顶部统计 & 筛选栏 ====================
  function filtersHTML() {
    const has = (s) => ITEMS.some((x) => x.subject === s);
    const qtCounts = {};
    ITEMS.forEach((x) => { if (matchesFilters(x, "qType")) qtCounts[x.qType] = (qtCounts[x.qType] || 0) + 1; });
    const qtList = qTypesFor(S.subject, qtCounts);
    const activeJr = JR_GRADES.filter((g) => ITEMS.some((x) => x.subject === S.subject && x.grade === g));
    const activeHs = HS_GRADES.filter((g) => ITEMS.some((x) => x.subject === S.subject && x.grade === g));
    const years = [...new Set(subjectPool().map((x) => x.year))].filter((y) => y >= 2000).sort((a, b) => b - a);
    const activeDists = DISTRICTS.filter((d) => subjectPool().some((x) => x.districts.includes(d)));

    const row = (t, h) => `<div class="frow"><span>${t}</span><div class="fopts" role="group" aria-label="${t}">${h}</div></div>`, one = (on, k, v, t) => `<button type="button" class="${on ? "on" : ""}" data-zj-${k}="${esc(v)}">${esc(t)}</button>`, sep = '<span class="f-sep" aria-hidden="true"></span>';
    const two = activeJr.length && activeHs.length, gr = (l, all) => (two ? one(S.grade === all, "grade", all, all) : "") + l.map((g) => one(S.grade === g, "grade", g, g)).join("");
    return `<div class="filters zj-filters" id="zjFilters">
      ${row("学科", SUBJECTS.filter(has).map((s) => one(S.subject === s, "sub", s, s)).join(""))}
      ${row("年级", one(!S.grade, "grade", "", "全部") + gr(activeJr, "初中") + (two ? sep : "") + gr(activeHs, "高中"))}
      ${S.tab === "pick" ? row("题型", one(!S.qType, "qt", "", "全部") + qtList.map((qt) => one(S.qType === qt, "qt", qt, qt)).join("")) : ""}
      ${row("考试", EXAM_TYPES.map(([v, t]) => one(S.examType === v, "et", v, t)).join(""))}
      <div class="frow"><span>地区</span><div class="zj-src-extras">
        <select class="sel" data-zj-dist aria-label="地区"><option value="">全部地区</option>${activeDists.map((d) => `<option value="${esc(d)}"${S.district === d ? " selected" : ""}>${esc(d)}</option>`).join("")}</select>
        <select class="sel" data-zj-yr aria-label="年份"><option value="">全部年份</option>${years.map((y) => `<option value="${y}"${String(S.year) === String(y) ? " selected" : ""}>${y} 年</option>`).join("")}</select>
      </div></div>
    </div>`;
  }

  // ==================== 左栏：知识点目录树（支持多选） ====================
  function treeHTML() {
    const counts = {};
    ITEMS.forEach((x) => { if (matchesFilters(x, "topics")) counts[x.topic] = (counts[x.topic] || 0) + 1; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const groups = topicGroupsFor(S.subject, counts);
    return `<aside class="panel zj-tree${S.treeOpenMobile ? " is-open" : ""}" id="zjTree" aria-label="知识点目录">
      <div class="zj-tree-h">
        <div>
          <h3>知识点</h3>
          <span>${S.topics.size ? `选了 ${S.topics.size} 个` : "可以选好几个"}</span>
        </div>
        ${S.topics.size ? '<button type="button" class="btn-link" data-zj-clear-tp>清空</button>' : ""}
        <button type="button" class="x-ic zj-t-close" data-zj-tog-tree aria-label="关上">${E.ICO.x}</button>
      </div>
      <button type="button" class="zj-tp-all${!S.topics.size ? " on" : ""}" data-zj-clear-tp>
        <span>全部</span><i>${total}</i>
      </button>
      <div class="zj-tree-body">
        ${groups.map((g) => `<div class="zj-tgrp">
          <h4>${esc(g.g)}</h4>
          <ul>${g.list.map((tp) => {
            const on = S.topics.has(tp);
            return `<li><button type="button" class="zj-tp-btn${on ? " on" : ""}" data-zj-tp="${esc(tp)}" aria-pressed="${on}">
              <span class="zj-chk" aria-hidden="true">${on ? "✓" : ""}</span>
              <span class="zj-tp-name">${esc(tp)}</span>
              <i>${counts[tp] || 0}</i>
            </button></li>`;
          }).join("")}</ul>
        </div>`).join("")}
      </div>
    </aside>`;
  }

  // ==================== 右栏：试题篮 ====================
  function basketHTML() {
    const b = getBasket();
    const list = b.items.map((k) => BY_KEY.get(k)).filter(Boolean);
    const estMin = estimateTimeMin(list);
    const qtGroups = new Map();
    list.forEach((it) => {
      if (!qtGroups.has(it.qType)) qtGroups.set(it.qType, []);
      qtGroups.get(it.qType).push(it);
    });
    const orderedTypes = [...qtGroups.keys()].sort((a, b2) => {
      const ia = QTYPE_ORDER.indexOf(a), ib = QTYPE_ORDER.indexOf(b2);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const titleVal = b.title || (list.length ? defaultPaperTitle(S.subject, b.items) : "");

    return `<aside class="panel zj-basket${S.basketOpenMobile ? " is-open" : ""}" id="zjBasket" aria-label="选好的题">
      <div class="zj-b-head">
        <div>
          <h3>选好的题</h3>
          <span>${esc(S.subject)}，${list.length} 题${list.length ? `，大约 ${Math.max(10, estMin)} 分钟` : ""}</span>
        </div>
        <div style="display:flex;gap:6px;align-items:center">
          ${list.length ? '<button type="button" class="btn-link" data-zj-clear-basket>清空</button>' : ""}
          <button type="button" class="x-ic zj-b-close" data-zj-close-basket aria-label="关上">${E.ICO.x}</button>
        </div>
      </div>

      ${list.length ? `<div class="zj-b-title">
          <label for="zjTitleInp">卷子的名字</label>
          <input type="text" id="zjTitleInp" class="hs-inp" value="${esc(titleVal)}" placeholder="起个名字" maxlength="60" />
        </div>
        <div class="zj-b-list">
          ${orderedTypes.map((qt, gIdx) => {
            const arr = qtGroups.get(qt);
            return `<div class="zj-b-grp">
              <div class="zj-b-gh"><b>${CN_NUM[gIdx] || (gIdx + 1)}、${esc(qt)}</b><i>${arr.length} 题</i></div>
              <ul>${arr.map((it) => {
                const idx = b.items.indexOf(it.key);
                return `<li>
                  <div class="zj-bi-main">
                    <b>${esc(it.topic)}</b>
                    <small>${esc(it.paperTitle)}${it.qNum ? ` 第 ${esc(it.qNum)} 题` : ""}</small>
                  </div>
                  <div class="zj-bi-acts">
                    <button type="button" title="换一道同样知识点的题" data-zj-swap="${esc(it.key)}">换一道</button>
                    <button type="button" data-zj-up="${esc(it.key)}"${idx === 0 ? " disabled" : ""}>上移</button>
                    <button type="button" data-zj-dn="${esc(it.key)}"${idx === b.items.length - 1 ? " disabled" : ""}>下移</button>
                    <button type="button" class="is-del" data-zj-rm="${esc(it.key)}">删掉</button>
                  </div>
                </li>`;
              }).join("")}</ul>
            </div>`;
          }).join("")}
        </div>
        <div class="zj-b-foot">
          <button type="button" class="btn btn-primary btn-lg" data-zj-launch>在线做</button>
          <div class="zj-b-subacts"><button type="button" class="btn" data-zj-word>下载</button><button type="button" class="btn" data-zj-share>分享</button><button type="button" class="btn" data-zj-save>存起来</button></div>
        </div>` : `<div class="zj-b-empty"><p>还没选题。看到合适的题，点“加入”。</p><p>不想自己挑，<button type="button" class="btn-link" data-zj-tab="auto">让它出一套</button></p></div>`}
    </aside>`;
  }

  // ==================== 中栏：自由选题预览卡片渲染（100% 完整展示题干、配图、选项图与情景运用全图） ====================
  const GEN_OPT_CAP = /^(?:[A-D]|(?:图|图示|标志|标识|图标|方案|模型|装置|实验装置|光路图|杠杆示意图|成像示意图|波形图|运动图像|指纹形状|轨迹|实验|电路图|示意图|截面图|卡通人物)\s*[A-D]|图\s*[A-D]\s*\S{1,4}|（?见?图[A-D]?）?|\[图\])$/i;
  function stripSpoiler(stem, hasPic) {
    return hasPic ? String(stem || "").replace(/^【图片情景：[^】]+】\s*/u, "") : String(stem || "");
  }
  function figHTML(visId, title, maxW, extraCls) {
    const html = visId && E.getIllustrationSVG(visId);
    if (!html) return "";
    return `<figure class="x-fig zj-fig${extraCls ? ` ${extraCls}` : ""}" style="--fw:${maxW || 460}px" data-zj-zoom="${esc(visId)}" data-zj-ztitle="${esc(title || "题目配图")}"><div class="x-fig-in">${html}</div><button type="button" class="x-fig-z" aria-label="放大查看配图">${E.ICO.zoom}</button></figure>`;
  }
  function optsHTML(p, s, q, rt) {
    const opts = Array.isArray(q && q.options) ? q.options : [];
    if (!opts.length) return "";
    const optVis = C.getOptionVisualMap(p, s, q) || {};
    const hasPic = Object.keys(optVis).some((k) => Boolean(E.getIllustrationSVG(optVis[k])));
    const showCap = hasPic && ["物理", "化学", "历史", "道法", "地理", "生物"].includes(p.subject);
    return `<div class="zj-opts${hasPic ? " is-pic" : ""}">${opts.map((o) => {
      const letter = typeof o === "string" ? C.getOptionLetter(o) : String(o.key || o.label || "").trim().toUpperCase();
      const bodyTxt = typeof o === "string" ? C.getOptionBody(o) : String(o.text || "");
      const vid = letter && optVis[letter];
      const opic = vid && E.getIllustrationSVG(vid);
      if (opic) {
        const cap = showCap && bodyTxt && !GEN_OPT_CAP.test(bodyTxt.trim()) ? bodyTxt.trim() : "";
        return `<div class="zj-opt"><div class="zj-opt-img" data-zj-zoom="${esc(vid)}" data-zj-ztitle="第 ${esc(q.num)} 题选项 ${esc(letter)} 配图"><b>${esc(letter)}</b>${opic}${cap ? `<span class="zj-opt-cap">${rt(cap)}</span>` : ""}</div></div>`;
      }
      return `<div class="zj-opt">${letter ? `<b>${esc(letter)}.</b> ${rt(bodyTxt)}` : rt(typeof o === "string" ? o : bodyTxt)}</div>`;
    }).join("")}</div>`;
  }

  function renderSinglePreviewCard(it, inBasket) {
    const p = D.get(it.paperId);
    const s = p && (p.sections || []).find((x) => x.id === it.secId);
    if (!p || !s) {
      return `<article class="panel zj-qcard">
        <div class="zj-qh"><span class="qc-inline-tag">${esc(it.qType)}</span><b>${esc(it.topic)}</b><em>${esc(it.paperTitle)}</em></div>
        <p class="sc-p">这道题没有加载出来，看看网络再试一次。</p>
      </article>`;
    }

    const rt = (txt) => E.renderRichText(txt || "");
    const open = S.openAns.has(it.key);
    const full = S.openFull.has(it.key);
    let bodyHTML = "";
    let ansHTML = "";

    if (s.type === "writing" || s.type === "essay") {
      const q0 = (s.questions && s.questions[0]) || {};
      const sv = C.getSectionVisualId(p, s);
      const qv = q0 && C.getQuestionVisualId(p, s, q0);
      const seenV = new Set();
      const pics = [sv, qv].filter((id) => id && !seenV.has(id) && seenV.add(id)).map((id) => figHTML(id, `${it.paperTitle} · 写作配图`, 520)).join("");
      const stemTxt = s.passage || q0.stem || "";
      bodyHTML = `${s.instruction ? `<p class="zj-inst">${rt(s.instruction)}</p>` : ""}
        ${pics}
        ${stemTxt ? `<div class="zj-passage${p.subject === "英语" ? " is-en" : ""}">${rt(stemTxt)}</div>` : ""}`;
      if (open) {
        const essayTxt = s.essay ? `${s.essay.title || ""}\n${(s.essay.paras || []).map((x) => x[0]).join("\n")}` : (s.modelEssay || q0.sampleAnswer || q0.answer || "范文在原卷里，点右上角的试卷名去看。");
        ansHTML = `<div class="x-ana"><div class="x-ans"><span>范文</span></div><div class="x-para"><p>${rt(essayTxt)}</p></div></div>`;
      }
    } else if (it.isWhole || s.passage || s.optionBank) {
      // 绝不过滤 mode:"draw"，确保所有主观大题、情景运用（看图写话）与图文阅读全部完整显示
      const qs = (s.questions || []).filter((q) => q && (String(q.stem || "").trim() || C.getQuestionVisualId(p, s, q) || (q.options && q.options.length)));
      const sv = C.getSectionVisualId(p, s);
      const secFig = sv ? figHTML(sv, `${it.paperTitle} · 大题配图`, 560) : "";
      const plainP = s.passage ? C.plainPassage(s) : "";
      const isSit = it.qType === "情景运用（看图写话）" || /情景|情境|看图写|看图补全|看图问答|看图完成对话/.test(s.title || "");
      const hasSubVisual = qs.some((q) => Boolean(C.getQuestionVisualId(p, s, q) || C.getOptionVisualMap(p, s, q)));
      const needPassageExpand = plainP.length > 720 && !full;
      const showLimit = full ? qs.length : (isSit || qs.length <= 6 ? qs.length : 5);
      const shownQs = qs.slice(0, showLimit);
      const needMoreQs = qs.length > showLimit;

      let subqHTML = "";
      if (isSit) {
        // 情景运用（看图写话）：每题独立图文卡片，全部 5 幅原卷高清图 + 对话题干一览无余！
        subqHTML = `<div class="zj-sit-grid">${shownQs.map((q) => {
          const qv = C.getQuestionVisualId(p, s, q);
          const qFig = qv ? figHTML(qv, `第 ${q.num} 题看图写话原图`, 320, "is-sit") : "";
          const qStem = stripSpoiler(q.stem || "", Boolean(qFig));
          return `<div class="zj-sit-item">
            <div class="zj-sit-h"><b>第 ${esc(q.num)} 题</b>${q.knowledgePoint ? `<span>${esc(q.knowledgePoint)}</span>` : ""}</div>
            ${qFig}
            <div class="zj-sit-stem">${rt(qStem)}</div>
            ${optsHTML(p, s, q, rt)}
          </div>`;
        }).join("")}</div>`;
      } else {
        const showOpts = qs.length <= 6 || hasSubVisual;
        subqHTML = `<div class="zj-subq-list">${shownQs.map((q) => {
          const qv = C.getQuestionVisualId(p, s, q);
          const qFig = qv && qv !== sv ? figHTML(qv, `第 ${q.num} 题配图`, q.wideVisual ? 520 : 380) : "";
          const qStem = stripSpoiler(q.stem || "", Boolean(qFig));
          const qOpts = (showOpts || Boolean(C.getOptionVisualMap(p, s, q))) ? optsHTML(p, s, q, rt) : "";
          return `<div class="zj-subq">
            <div class="zj-subq-t"><b>${esc(q.num)}.</b> ${rt(qStem)}</div>
            ${qFig}
            ${qOpts}
          </div>`;
        }).join("")}</div>`;
      }

      const expandBtn = (needPassageExpand || needMoreQs)
        ? `<button type="button" class="btn-link zj-exp-btn" data-zj-full="${esc(it.key)}">${needPassageExpand && needMoreQs ? `看全文和全部 ${qs.length} 道小题` : needMoreQs ? `再看 ${qs.length - showLimit} 道小题` : "看全文"}${E.ICO.chev}</button>`
        : (full && (plainP.length > 720 || qs.length > 6) ? `<button type="button" class="btn-link zj-exp-btn on" data-zj-full="${esc(it.key)}">收起${E.ICO.chev}</button>` : "");

      bodyHTML = `<p class="zj-whole-meta">${isSit ? `一共 ${qs.length} 幅图、${qs.length} 道小题，点图片可以放大` : `整篇一起选，${qs.length} 道小题`}</p>
        ${s.instruction ? `<p class="zj-inst">${rt(s.instruction)}</p>` : ""}
        ${secFig}
        ${plainP ? `<div class="zj-passage${p.subject === "英语" ? " is-en" : ""}">${rt(needPassageExpand ? plainP.slice(0, 720) + "……" : plainP)}</div>` : ""}
        ${s.optionBank && s.optionBank.length ? `<div class="zj-bank-prev">${s.optionBank.map((o) => `<span>${rt(o)}</span>`).join("")}</div>` : ""}
        ${subqHTML}
        ${expandBtn}`;

      if (open) {
        if (isSit || p.subject !== "英语") {
          ansHTML = `<div class="zj-whole-ans">${qs.map((q) => {
            const panel = E.renderAnswerFor(p.id, s.id, q.num);
            return panel
              ? `<div class="zj-wa-item"><div class="zj-wa-num">第 ${esc(q.num)} 题</div>${panel}</div>`
              : `<div class="x-ana"><div class="x-ans"><span>第 ${esc(q.num)} 题</span><strong>${rt(String(q.answer || "").split("|")[0])}</strong></div>${q.analysis ? `<div class="x-para"><p>${rt(q.analysis)}</p></div>` : ""}</div>`;
          }).join("")}</div>`;
        } else {
          ansHTML = `<div class="x-ana"><div class="x-ans"><span>参考答案</span><strong>${qs.map((q) => `${esc(q.num)}. ${esc(String(q.answer || "").split("|")[0])}`).join("　")}</strong></div></div>`;
        }
      }
    } else {
      // 独立单题（含多小问 21(1)(2)(3) 与所有 mode:"draw" 解答/作图/实验题）：大题共享图 + 每小问独立配图 + 选项图 100% 全渲染！
      const b = baseNum(it.qNum || it.origNum);
      const fam = (s.questions || []).filter((q) => baseNum(q.num) === b);
      if (!fam.length) return "";
      const sv = C.getSectionVisualId(p, s);
      const seenV = new Set();
      let secFig = "";
      if (sv) { seenV.add(sv); secFig = figHTML(sv, `${it.paperTitle} · 公共配图`, 520); }
      bodyHTML = `${secFig}${fam.map((q, idx) => {
        const qv = C.getQuestionVisualId(p, s, q);
        let qFig = "";
        if (qv && !seenV.has(qv)) {
          seenV.add(qv);
          qFig = figHTML(qv, `第 ${q.num} 题配图`, q.wideVisual ? 540 : 420);
        }
        const qStem = stripSpoiler(q.stem || "", Boolean(qFig || secFig));
        return `<div class="zj-fam-part${idx > 0 ? " is-sub" : ""}">
          <div class="x-stem">${fam.length > 1 ? `<b>(${idx + 1}) </b>` : ""}${rt(qStem)}</div>
          ${qFig}
          ${optsHTML(p, s, q, rt)}
        </div>`;
      }).join("")}`;
      if (open) {
        ansHTML = fam.map((q) => E.renderAnswerFor(p.id, s.id, q.num) || `<div class="x-ana"><div class="x-ans"><span>答案</span><strong>${rt(String(q.answer || "").split("|")[0])}</strong></div>${q.analysis ? `<div class="x-para"><p>${rt(q.analysis)}</p></div>` : ""}</div>`).join("");
      }
    }

    return `<article class="panel zj-qcard${inBasket ? " is-picked" : ""}" data-zj-card="${esc(it.key)}">
      <div class="zj-qh"><span><b>${esc(it.qType)}</b>${esc(it.topic === it.qType ? it.grade : it.topic)}</span><a class="zj-src-link" href="#/p/${esc(it.paperId)}/${esc(it.secId)}${it.origNum ? `/${encodeURIComponent(it.origNum)}` : ""}">${esc(it.paperTitle)}${it.qNum ? ` 第 ${esc(it.qNum)} 题` : ""}</a></div>
      <div class="zj-qbody" data-subject="${esc(it.subject)}">${bodyHTML}</div>
      ${ansHTML}
      <div class="zj-qf">
        <button type="button" class="x-link${open ? " on" : ""}" data-zj-ans="${esc(it.key)}">${open ? "收起答案" : "看答案"}${E.ICO.chev}</button>
        <button type="button" class="btn${inBasket ? " on" : ""}" data-zj-pick="${esc(it.key)}">${inBasket ? "已加入" : "加入"}</button>
      </div>
    </article>`;
  }

  async function renderFeedAsync() {
    const feedEl = rootEl && rootEl.querySelector("#zjFeed");
    if (!feedEl || S.tab !== "pick") return;
    const list = filteredItems();
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (S.page > totalPages) S.page = totalPages;
    const slice = list.slice((S.page - 1) * PAGE_SIZE, S.page * PAGE_SIZE);
    const headHTML = `<div class="zj-feed-bar">
      <div class="zj-feed-cnt">
        <button type="button" class="btn btn-sm zj-tree-tog" data-zj-tog-tree>选知识点${S.topics.size ? `（${S.topics.size}）` : ""}</button>
        <span><b>${list.length}</b> 道题</span>
        ${(S.topics.size || S.qType || S.examType || S.district || S.year || S.onlyImg || S.onlySol || S.q.trim()) ? '<button type="button" class="btn-link" data-zj-reset>清空筛选</button>' : ""}
      </div>
      <div class="zj-feed-acts">
        ${slice.length ? '<button type="button" class="btn btn-sm" data-zj-pick-page>这一页全加入</button>' : ""}
        <button type="button" class="btn btn-sm" data-zj-shuffle>换一批</button>
        <select class="sel" data-zj-sort aria-label="排序方式">
          <option value="new"${S.sort === "new" ? " selected" : ""}>最新的在前</option>
          <option value="rand"${S.sort === "rand" ? " selected" : ""}>打乱顺序</option>
        </select>
      </div>
    </div>`;

    if (!slice.length) {
      feedEl.innerHTML = `${headHTML}<div class="empty"><h3>这样选没有题</h3><p>少选几个知识点，或者换个年级、地区试试。</p><button type="button" class="btn btn-primary" data-zj-reset>清空筛选</button></div>`;
      return;
    }

    const ticket = ++pageTicket;
    feedEl.innerHTML = `${headHTML}<div class="zj-loading"><div class="x-load" style="padding:10vh 20px"><i></i></div></div>`;

    const pIds = [...new Set(slice.map((x) => x.paperId))];
    const jobs = pIds.map((id) => D.load(id).catch(() => null));
    if (E.loadKatex && ["数学", "物理", "化学"].includes(S.subject)) jobs.push(E.loadKatex().catch(() => null));
    await Promise.all(jobs);
    if (ticket !== pageTicket || !rootEl || !rootEl.querySelector("#zjFeed")) return;

    const inSet = new Set(getBasket().items);
    const pagerHTML = totalPages > 1 ? `<div class="zj-pager">
      <button type="button" class="btn btn-sm" data-zj-pg="${S.page - 1}"${S.page <= 1 ? " disabled" : ""}>上一页</button>
      <span>第 <b>${S.page}</b> / ${totalPages} 页</span>
      <button type="button" class="btn btn-sm" data-zj-pg="${S.page + 1}"${S.page >= totalPages ? " disabled" : ""}>下一页</button>
    </div>` : "";

    rootEl.querySelector("#zjFeed").innerHTML = `${headHTML}
      <div class="zj-cards">${slice.map((it) => renderSinglePreviewCard(it, inSet.has(it.key))).join("")}</div>
      ${pagerHTML}`;
  }

  // ==================== 中栏：一键智能组卷面板 ====================
  function renderAutoPanelHTML() {
    const qtCounts = {};
    ITEMS.forEach((x) => { if (matchesFilters(x, "qType")) qtCounts[x.qType] = (qtCounts[x.qType] || 0) + 1; });
    const qtList = qTypesFor(S.subject, qtCounts);
    const presets = PRESETS[S.subject] || [], say = (c) => Object.entries(c).map(([k, v]) => `${v} 道${k}`).join("，"), same = (c) => Object.entries(c).every(([k, v]) => Number(S.autoCounts[k]) === v) && Object.entries(S.autoCounts).every(([k, v]) => !Number(v) || c[k]);
    const totalWant = qtList.reduce((n, qt) => n + (Number(S.autoCounts[qt]) || 0), 0);
    return `<section class="panel xf-sheet zj-auto-panel">
      <section class="xf-sec"><h2>选一种</h2><div class="zj-preset-grid">${presets.map((pr, i) => `<button type="button" class="zj-preset-card${same(pr.counts) ? " on" : ""}" data-zj-preset="${i}"><b>${esc(pr.name)}</b><span>${esc(say(pr.counts))}</span></button>`).join("")}</div></section>
      <section class="xf-sec"><h2>每种题几道</h2><ul class="zj-stepper-grid">${qtList.map((qt) => { const n = qtCounts[qt] || 0, v = Math.min(n, Number(S.autoCounts[qt]) || 0); return `<li class="zj-stepper"><b>${esc(qt)}</b><span>有 ${n} 道</span><div class="zj-step-ctrl"><button type="button" data-zj-step="${esc(qt)}" data-zj-d="-1" aria-label="减一道${esc(qt)}">−</button><input type="number" inputmode="numeric" min="0" max="${Math.min(30, n)}" value="${v}" data-zj-step-inp="${esc(qt)}" aria-label="${esc(qt)}几道" /><button type="button" data-zj-step="${esc(qt)}" data-zj-d="1" aria-label="加一道${esc(qt)}">＋</button></div></li>`; }).join("")}</ul></section>
      <section class="xf-sec"><h2>考什么</h2><div><p class="zj-scope">${S.topics.size ? `${[...S.topics].map(esc).join("、")}。题目会平均分到这几个知识点上。` : `全部${esc(S.subject)}知识点。只想考几个的话，在知识点那一栏里选。`}</p><div class="xf-ds is-in">${[["autoPreferNew", "先出近两年的题"], ["autoSkipDone", "不出做过的卷子里的题"]].map(([k, t]) => `<button type="button" class="${S[k] ? "on" : ""}" data-zj-strat="${k}" aria-pressed="${Boolean(S[k])}">${t}</button>`).join("")}</div></div></section>
      <div class="wd-act"><button type="button" class="btn btn-primary btn-lg" data-zj-gen${totalWant <= 0 ? " disabled" : ""}>出一套，${totalWant} 道题</button></div>
    </section>`;
  }

  // ==================== 已保存的组卷 ====================
  function renderSavedPanelHTML() {
    if (!savedPapers.length) return '<div class="panel empty"><h3>还没有存过卷子</h3><p>挑好题以后点“存起来”，以后随时可以再做。</p><button type="button" class="btn btn-primary" data-zj-tab="auto">让它出一套</button></div>';
    return `<div class="panel xf-sheet zj-saved">${savedPapers.map((sp) => `<article><div><h3>${esc(sp.title)}</h3><p>${esc(sp.subject)}，${esc(sp.grade || "初中")}，${sp.items.length} 题，${esc(String(sp.createdAt || "").slice(0, 10))} 存的</p></div><div class="zj-sv-acts"><button type="button" class="btn btn-primary" data-zj-sv-do="${esc(sp.id)}">在线做</button><button type="button" class="btn" data-zj-sv-word="${esc(sp.id)}">下载</button><button type="button" class="btn" data-zj-sv-share="${esc(sp.id)}">分享</button><button type="button" class="btn" data-zj-sv-load="${esc(sp.id)}">改题目</button><button type="button" class="btn-link" data-zj-sv-del="${esc(sp.id)}">删除</button></div></article>`).join("")}</div>`;
  }

  function renderAll() {
    if (!rootEl) return;
    const bCount = getBasket().items.length, tab = (k, t) => `<a href="#/zujuan?mode=${k}" data-zj-tab="${k}"${S.tab === k ? ' class="on" aria-current="page"' : ""}>${t}</a>`;
    rootEl.innerHTML = `<nav class="xf-nav zj-nav" aria-label="组卷">${tab("pick", "自己挑题")}${tab("auto", "自动出一套")}${tab("saved", `存下来的${savedPapers.length ? ` ${savedPapers.length}` : ""}`)}</nav>
      <div class="xf-h"><h1>${S.tab === "pick" ? "自己挑题" : S.tab === "auto" ? "自动出一套" : "存下来的卷子"}</h1><p>${S.tab === "pick" ? "看到合适的题就加入，选好以后可以在线做，也可以下载。题目都来自济南的试卷。" : S.tab === "auto" ? "选一种样子，题目会平均分到每个知识点上。出好以后还能换题。" : "只存在这台设备的浏览器里。"}</p></div>
      ${S.tab !== "saved" ? `${filtersHTML()}
      ${S.tab === "pick" ? `<div class="search zj-search">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input type="search" id="zjQ" value="${esc(S.q)}" placeholder="找题，比如：二次函数 历下 2026" autocomplete="off" aria-label="找题" />
        <button type="button" class="x-ic${S.q ? "" : " hidden"}" data-zj-clearq aria-label="清空">${E.ICO.x}</button>
      </div>` : ""}
      <div class="zj-layout">
        ${treeHTML()}
        <div class="zj-main" id="zjMain">
          ${S.tab === "pick" ? '<div id="zjFeed"></div>' : renderAutoPanelHTML()}
        </div>
        ${basketHTML()}
      </div>
      <div class="zj-m-bar" id="zjMBar">
        <button type="button" class="btn btn-sm" data-zj-tog-tree>选知识点${S.topics.size ? `（${S.topics.size}）` : ""}</button>
        <button type="button" class="btn btn-primary btn-sm" data-zj-open-basket>选好的题 <b>${bCount}</b></button>
      </div>` : renderSavedPanelHTML()}`;

    if (S.tab === "pick") renderFeedAsync();
  }

  function refreshBasketOnly() {
    if (!rootEl) return;
    const old = rootEl.querySelector("#zjBasket");
    if (old) old.outerHTML = basketHTML();
    const bCount = getBasket().items.length;
    const mb = rootEl.querySelector("#zjMBar b");
    if (mb) mb.textContent = String(bCount);
  }

  function refreshBasketAndButtons() {
    refreshBasketOnly();
    if (!rootEl) return;
    const inSet = new Set(getBasket().items);
    rootEl.querySelectorAll("[data-zj-card]").forEach((card) => {
      const k = card.dataset.zjCard;
      const on = inSet.has(k);
      card.classList.toggle("is-picked", on);
      const btn = card.querySelector("[data-zj-pick]");
      if (btn) {
        btn.className = `btn${on ? " on" : ""}`;
        btn.textContent = on ? "已加入" : "加入";
      }
    });
  }

  function refreshWorkspace() {
    if (!rootEl) return;
    const f = rootEl.querySelector("#zjFilters");
    if (f) f.outerHTML = filtersHTML();
    const tr = rootEl.querySelector("#zjTree");
    if (tr) tr.outerHTML = treeHTML();
    if (S.tab === "pick") renderFeedAsync();
    else if (S.tab === "auto") {
      const m = rootEl.querySelector("#zjMain");
      if (m) m.innerHTML = renderAutoPanelHTML();
    }
  }

  async function launchBasket(mode, customTitle, customKeys, customSub) {
    const sub = customSub || S.subject;
    const b = getBasket(sub);
    const keys = customKeys || b.items;
    const title = customTitle || b.title || defaultPaperTitle(sub, keys);
    if (!keys || !keys.length) { UI.toast("先选几道题"); return; }
    UI.toast(mode === "word" ? "正在准备下载" : "正在准备卷子");
    const paper = await buildAssembledPaper(title, keys, sub);
    if (!paper) { UI.toast("卷子没有准备好，看看网络再试一次"); return; }
    if (mode === "word") E.openExportModal(paper);
    else if (window.QCApp && window.QCApp.openCustomPaper) window.QCApp.openCustomPaper(paper);
    else E.openVirtual(paper);
  }

  function bindEvents() {
    if (bound) return;
    bound = true;
    let qt = 0;

    document.addEventListener("input", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "zjQ") {
        S.q = e.target.value; S.page = 1;
        const clr = rootEl.querySelector("[data-zj-clearq]");
        if (clr) clr.classList.toggle("hidden", !S.q);
        clearTimeout(qt);
        qt = setTimeout(() => refreshWorkspace(), 150);
      } else if (e.target.id === "zjTitleInp") {
        getBasket().title = e.target.value;
        persistBaskets();
      } else if (e.target.dataset && "zjStepInp" in e.target.dataset) {
        const k = e.target.dataset.zjStepInp;
        const v = Math.max(0, Math.min(30, Number(e.target.value) || 0));
        S.autoCounts[k] = v;
        const btn = rootEl.querySelector("[data-zj-gen]");
        const tot = Object.values(S.autoCounts).reduce((a, b2) => a + (Number(b2) || 0), 0);
        if (btn) { btn.disabled = tot <= 0; btn.textContent = `出一套，${tot} 道题`; }
      }
    });

    document.addEventListener("change", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.matches("[data-zj-dist]")) { S.district = e.target.value; S.page = 1; refreshWorkspace(); }
      else if (e.target.matches("[data-zj-yr]")) { S.year = e.target.value; S.page = 1; refreshWorkspace(); }
      else if (e.target.matches("[data-zj-sort]")) { S.sort = e.target.value; S.page = 1; renderFeedAsync(); }
    });

    document.addEventListener("click", async (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      const zm = e.target.closest("[data-zj-zoom], [data-zoom-svg], [data-zoom-sol]");
      if (zm) {
        if (zm.dataset.zoomSol) E.openZoomModal("", zm.dataset.zoomTitle || "解题图解", zm, zm.innerHTML);
        else E.openZoomModal(zm.dataset.zjZoom || zm.dataset.zoomSvg, zm.dataset.zjZtitle || zm.dataset.zoomTitle || "题目配图", zm);
        return;
      }

      const b = e.target.closest("button, a[data-zj-tab]");
      if (!b) return;
      const d = b.dataset;
      if (b.tagName === "A") e.preventDefault();

      if ("zjFull" in d) {
        const k = d.zjFull;
        S.openFull.has(k) ? S.openFull.delete(k) : S.openFull.add(k);
        const it = BY_KEY.get(k);
        const card = rootEl.querySelector(`[data-zj-card="${CSS.escape(k)}"]`);
        if (it && card) card.outerHTML = renderSinglePreviewCard(it, getBasket().items.includes(k));
        return;
      }

      if ("zjTab" in d) { S.tab = d.zjTab; renderAll(); return; }
      if ("zjSub" in d) {
        if (S.subject === d.zjSub) return;
        S.subject = d.zjSub;
        S.topics.clear();
        S.qType = "";
        S.page = 1;
        if (S.grade && !ITEMS.some((x) => x.subject === S.subject && x.grade === S.grade)) S.grade = "";
        syncDefaultAutoCounts();
        renderAll();
        return;
      }
      if ("zjGrade" in d) { S.grade = S.grade === d.zjGrade ? "" : d.zjGrade; S.page = 1; refreshWorkspace(); return; }
      if ("zjQt" in d) { S.qType = S.qType === d.zjQt ? "" : d.zjQt; S.page = 1; refreshWorkspace(); return; }
      if ("zjEt" in d) { S.examType = S.examType === d.zjEt ? "" : d.zjEt; S.page = 1; refreshWorkspace(); return; }
      if ("zjClearq" in d) { S.q = ""; S.page = 1; const inp = rootEl.querySelector("#zjQ"); if (inp) inp.value = ""; b.classList.add("hidden"); refreshWorkspace(); return; }
      if ("zjReset" in d) {
        S.topics.clear(); S.qType = ""; S.examType = ""; S.district = ""; S.year = ""; S.onlyImg = false; S.onlySol = false; S.q = ""; S.page = 1;
        renderAll(); return;
      }
      if ("zjTp" in d) {
        const tp = d.zjTp;
        S.topics.has(tp) ? S.topics.delete(tp) : S.topics.add(tp);
        S.page = 1;
        refreshWorkspace();
        return;
      }
      if ("zjClearTp" in d) { S.topics.clear(); S.page = 1; refreshWorkspace(); return; }
      if ("zjTogTree" in d) {
        S.treeOpenMobile = !S.treeOpenMobile;
        const tr = rootEl.querySelector("#zjTree");
        if (tr) tr.classList.toggle("is-open", S.treeOpenMobile);
        return;
      }
      if ("zjOpenBasket" in d) {
        S.basketOpenMobile = true;
        const bk = rootEl.querySelector("#zjBasket");
        if (bk) bk.classList.add("is-open");
        return;
      }
      if ("zjCloseBasket" in d) {
        S.basketOpenMobile = false;
        const bk = rootEl.querySelector("#zjBasket");
        if (bk) bk.classList.remove("is-open");
        return;
      }
      if ("zjPg" in d) {
        S.page = Math.max(1, Number(d.zjPg) || 1);
        renderFeedAsync();
        const m = rootEl.querySelector("#zjMain");
        if (m) m.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if ("zjShuffle" in d) {
        S.sort = "rand"; S.randSeed = Math.floor(Math.random() * 1e6) + 1; S.page = 1;
        renderFeedAsync();
        return;
      }
      if ("zjPick" in d) {
        const added = toggleBasketItem(d.zjPick);
        UI.toast(added ? "已加入" : "已去掉");
        refreshBasketAndButtons();
        return;
      }
      if ("zjPickPage" in d) {
        const list = filteredItems().slice((S.page - 1) * PAGE_SIZE, S.page * PAGE_SIZE);
        const bk = getBasket();
        let added = 0;
        list.forEach((it) => {
          if (!bk.items.includes(it.key) && bk.items.length < 60) { bk.items.push(it.key); added++; }
        });
        persistBaskets();
        UI.toast(added ? `加入了 ${added} 道题` : "这一页的题都加过了");
        refreshBasketAndButtons();
        return;
      }
      if ("zjAns" in d) {
        const k = d.zjAns;
        S.openAns.has(k) ? S.openAns.delete(k) : S.openAns.add(k);
        const it = BY_KEY.get(k);
        const card = rootEl.querySelector(`[data-zj-card="${CSS.escape(k)}"]`);
        if (it && card) card.outerHTML = renderSinglePreviewCard(it, getBasket().items.includes(k));
        return;
      }
      if ("zjSwap" in d) { swapBasketItem(d.zjSwap); return; }
      if ("zjUp" in d) { moveBasketItem(d.zjUp, -1); return; }
      if ("zjDn" in d) { moveBasketItem(d.zjDn, 1); return; }
      if ("zjRm" in d) { toggleBasketItem(d.zjRm); refreshBasketAndButtons(); return; }
      if ("zjClearBasket" in d) {
        const bk = getBasket();
        bk.items = []; bk.title = "";
        persistBaskets();
        refreshBasketAndButtons();
        UI.toast("清空了");
        return;
      }
      if ("zjPreset" in d) {
        const pr = (PRESETS[S.subject] || [])[Number(d.zjPreset)];
        if (pr) {
          S.autoCounts = Object.assign({}, pr.counts);
          const m = rootEl.querySelector("#zjMain");
          if (m) m.innerHTML = renderAutoPanelHTML();
        }
        return;
      }
      if ("zjStep" in d) {
        const qt2 = d.zjStep, delta = Number(d.zjD) || 0;
        const cur = Number(S.autoCounts[qt2]) || 0;
        S.autoCounts[qt2] = Math.max(0, Math.min(30, cur + delta));
        const m = rootEl.querySelector("#zjMain");
        if (m) m.innerHTML = renderAutoPanelHTML();
        return;
      }
      if ("zjStrat" in d) {
        S[d.zjStrat] = !S[d.zjStrat];
        b.classList.toggle("on", Boolean(S[d.zjStrat])); b.setAttribute("aria-pressed", String(Boolean(S[d.zjStrat])));
        return;
      }
      if ("zjGen" in d) { runAutoGenerate(); return; }
      if ("zjLaunch" in d) { await launchBasket("do"); return; }
      if ("zjWord" in d) { await launchBasket("word"); return; }
      if ("zjShare" in d) {
        const bk = getBasket();
        shareCustomPaper(bk.title || defaultPaperTitle(S.subject, bk.items), bk.items, S.subject);
        return;
      }
      if ("zjSave" in d) {
        const bk = getBasket();
        if (!bk.items.length) return;
        const title = (bk.title || "").trim() || defaultPaperTitle(S.subject, bk.items);
        const rec = { id: "sv_" + Date.now(), title, subject: S.subject, grade: S.grade || "初中", createdAt: new Date().toISOString(), items: bk.items.slice() };
        savedPapers.unshift(rec);
        savedPapers = savedPapers.slice(0, 40);
        saveLS(KEY_SAVED, savedPapers);
        UI.toast("存好了，在“存下来的”里");
        const nav = rootEl.querySelector('.zj-nav [data-zj-tab="saved"]'); if (nav) nav.textContent = `存下来的 ${savedPapers.length}`;
        return;
      }
      if ("zjSvDo" in d) {
        const sp = savedPapers.find((x) => x.id === d.zjSvDo);
        if (sp) await launchBasket("do", sp.title, sp.items, sp.subject);
        return;
      }
      if ("zjSvWord" in d) {
        const sp = savedPapers.find((x) => x.id === d.zjSvWord);
        if (sp) await launchBasket("word", sp.title, sp.items, sp.subject);
        return;
      }
      if ("zjSvShare" in d) {
        const sp = savedPapers.find((x) => x.id === d.zjSvShare);
        if (sp) shareCustomPaper(sp.title, sp.items, sp.subject);
        return;
      }
      if ("zjSvLoad" in d) {
        const sp = savedPapers.find((x) => x.id === d.zjSvLoad);
        if (sp) {
          S.subject = sp.subject;
          baskets[sp.subject] = { title: sp.title, items: sp.items.filter((k) => BY_KEY.has(k)) };
          persistBaskets();
          S.tab = "pick";
          renderAll();
          UI.toast("题目都放到“选好的题”里了");
        }
        return;
      }
      if ("zjSvDel" in d) {
        savedPapers = savedPapers.filter((x) => x.id !== d.zjSvDel);
        saveLS(KEY_SAVED, savedPapers);
        renderAll();
        UI.toast("删掉了");
        return;
      }
    });
  }

  async function render(el, queryStr) {
    rootEl = el;
    bindEvents();
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("s") && SUBJECTS.includes(p.get("s"))) { S.subject = p.get("s"); S.topics.clear(); S.qType = ""; }
      if (p.has("g") && GRADES.includes(p.get("g"))) S.grade = p.get("g");
      if (p.has("mode") && ["pick", "auto", "saved"].includes(p.get("mode"))) S.tab = p.get("mode");
      if (p.has("tp")) {
        S.topics.clear();
        String(p.get("tp") || "").split(",").map((x) => x.trim()).filter(Boolean).forEach((t) => S.topics.add(t));
      }
      S.page = 1;
    }
    if (!DATA) {
      el.innerHTML = '<div class="x-load"><i></i></div>';
      try { await ensureLoaded(); } catch {
        el.innerHTML = '<div class="empty"><h3>没有加载出来</h3><p>看看网络，再试一次。</p><button type="button" class="btn btn-primary" onclick="location.reload()">重新加载</button></div>';
        return;
      }
    }
    if (rootEl !== el) return;
    renderAll();
    document.title = "智能组卷 - 济南本地题库";
  }

  async function getItems() {
    await ensureLoaded();
    return ITEMS;
  }

  async function buildPaperFromKeys(title, keys, subject, extraMeta) {
    await ensureLoaded();
    const paper = await buildAssembledPaper(title, keys, subject);
    if (paper && extraMeta && typeof extraMeta === "object") Object.assign(paper, extraMeta);
    return paper;
  }

  async function loadBasketAndOpen({ subject, keys, title, topics }) {
    await ensureLoaded();
    if (subject && SUBJECTS.includes(subject)) S.subject = subject;
    const valid = (keys || []).filter((k) => BY_KEY.has(k)).slice(0, 60);
    if (valid.length) {
      baskets[S.subject] = { title: title || defaultPaperTitle(S.subject, valid), items: valid };
      persistBaskets();
    }
    S.topics.clear();
    (topics || []).forEach((t) => S.topics.add(t));
    S.qType = "";
    S.tab = "pick";
    S.page = 1;
    location.hash = `#/zujuan?s=${encodeURIComponent(S.subject)}`;
  }

  function shareCustomPaper(title, keys, subject) {
    if (!window.QCShare) { UI.toast("分享没有打开，刷新页面再试"); return; }
    const valid = (keys || []).filter((k) => BY_KEY.has(k));
    if (!valid.length) { UI.toast("先选几道题"); return; }
    const idxMap = new Map();
    ITEMS.forEach((it, i) => idxMap.set(it.key, i));
    const indices = valid.map((k) => idxMap.get(k)).filter((i) => i !== undefined);
    const items = valid.map((k) => BY_KEY.get(k)).filter(Boolean);
    const grades = [...new Set(items.map((x) => x.grade).filter(Boolean))];
    const gLabel = grades.length === 1 ? grades[0] : (S.grade || "初中");
    const finalTitle = (title || "").trim() || defaultPaperTitle(subject, valid);
    const code = window.QCShare.encodeSharePayload({ v: 1, t: finalTitle, s: subject, g: gLabel, r: indices });
    const baseUrl = location.href.split("#")[0].split("?")[0];
    const url = `${baseUrl}#/share/${code}`;
    window.QCShare.openShareModal({ title: finalTitle, subject, grade: gLabel, count: items.length, estMin: Math.max(10, estimateTimeMin(items)), url });
  }

  async function openSharedCode(code) {
    if (!window.QCShare) { UI.toast("分享没有打开，刷新页面再试"); location.hash = "#/zujuan"; return; }
    const payload = window.QCShare.decodeSharePayload(code);
    if (!payload || !Array.isArray(payload.r) || !payload.r.length) {
      UI.toast("这个分享链接打不开");
      location.hash = "#/zujuan";
      return;
    }
    try { await ensureLoaded(); } catch { UI.toast("没有加载出来，刷新页面再试"); return; }
    const keys = payload.r.map((i) => ITEMS[i] && ITEMS[i].key).filter(Boolean);
    if (!keys.length) { UI.toast("这个链接太旧了，请重新分享一次"); location.hash = "#/zujuan"; return; }
    const paper = await buildAssembledPaper(payload.t || "济南本地题库分享试卷", keys, payload.s || ITEMS[payload.r[0]].subject);
    if (!paper) { UI.toast("卷子没有加载出来，看看网络再试一次"); location.hash = "#/zujuan"; return; }
    if (window.QCApp && window.QCApp.openCustomPaper) window.QCApp.openCustomPaper(paper);
    else E.openVirtual(paper);
  }

  window.QCZujuan = { render, ensureLoaded, getItems, buildPaperFromKeys, loadBasketAndOpen, openSharedCode, count: totalBasketCount };
})();
