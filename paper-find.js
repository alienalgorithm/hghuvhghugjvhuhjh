/* paper-find.js：试卷属于哪一类、怎么搜。全站只用这一份规则（首页、组卷、我的、知识点、倒计时，还有 tools/build_index.js）。
 * 一套卷子只属于一类：期中、期末、月考、单元、一模、二模、三模、中考真题、其他。类别在生成 data/index.js 时定好，写在 k 里；
 * 标题里同时像两类、或者看不出是哪一类的，生成时会停下来报错，要在 tools/paper_kind.json 里写明白。
 * 搜索先把话拆成“哪个区、几年级、哪一科、哪种考试、哪一年”，每一项都按卷子自己的那一项比对，剩下的字（学校名等）才在标题里找。
 */
(function (root, make) { const o = make(); if (typeof module === "object" && module.exports) module.exports = o; else root.QCFind = o; })(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const KINDS = [["mid", "期中"], ["final", "期末"], ["mon", "月考"], ["unit", "单元"], ["ym1", "一模"], ["ym2", "二模"], ["ym3", "三模"], ["zk", "中考真题"], ["other", "其他"]];
  const KIND_NAME = Object.fromEntries(KINDS), MOCK = ["ym1", "ym2", "ym3"];
  const GRADES = ["七年级", "八年级", "九年级", "高一", "高二", "高三"];
  const SUBJECTS = ["数学", "英语", "语文", "物理", "化学", "历史", "道法", "地理", "生物"];
  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区", "莱芜区", "济阳区", "钢城区", "商河县", "平阴县", "山东省实验中学", "济南市统考"];
  // ---------- 归类（只在生成目录时用） ----------
  const RULE = {
    mid: /期中/, final: /期末/, mon: /月考|9月学情自测/, unit: /单元/, zk: /中考(?:[一-龥]{2})?(?:官方)?真题/,
    ym1: /一模|第一次(?:学考)?模拟|模拟(?:测试|考试|试题)?[（(]?一[）)]?/, ym2: /二模|第二次(?:学考)?模拟|模拟(?:测试|考试|试题)?[（(]?二[）)]?/, ym3: /三模|第三次(?:学考)?模拟|模拟(?:测试|考试|试题)?[（(]?三[）)]?/
  };
  const kindsIn = (p) => { const s = [p.title, p.shortTitle, p.term, p.examType].join(" "), l = Object.keys(RULE).filter((k) => RULE[k].test(s)); return l; };
  const kind = (p) => p.k || (kindsIn(p).length === 1 ? kindsIn(p)[0] : "other");
  const districts = (p) => (Array.isArray(p.districts) && p.districts.length ? p.districts : String(p.district || "").split(/[\/、&·，,]+/)).map((d) => { const v = String(d).trim(); return /^济南(?:市|统考|市统考)?$/.test(v) ? "济南市统考" : v; }).filter(Boolean);
  // 考试时间：examDate / 标题里的年月；两处都没写月份的，按这类考试一般在几月
  function month(p) {
    const m = `${p.examDate || ""} ${p.title}`.match(/(20\d\d)\s*[年.\-/]\s*(\d{1,2})(?!\d)/);
    if (m && +m[2] >= 1 && +m[2] <= 12) return +m[1] * 100 + +m[2];
    const y = +p.year || 2000, k = kind(p), down = /下/.test(`${p.term || ""} ${p.title}`);
    return y * 100 + ({ zk: 6, ym3: 5, ym2: 5, ym1: 4, final: down ? 6 : 1, mid: down ? 4 : 11 }[k] || 6);
  }
  const memo = new WeakMap(), flat = (s) => String(s).toLowerCase().replace(/[\s·\-—_,，、。()（）\[\]【】“”"'&＆+＋:：/]/g, "");
  function info(p) {
    let m = memo.get(p); if (m) return m;
    const ym = month(p), mo = ym % 100;
    m = { month: ym, y: Math.floor(ym / 100), mo, kind: kind(p), ds: districts(p), down: mo >= 2 && mo <= 7, sub: p.subject, grade: p.grade, listen: (p.f || "").includes("l") };
    const s = [p.title, p.shortTitle, p.examDate, p.examType, p.term].join(" ");
    m.sy = (s.match(/20\d\d\s*[-—]\s*20\d\d/) || [`${mo >= 8 ? m.y : m.y - 1}-${mo >= 8 ? m.y + 1 : m.y}`])[0].replace(/[\s—]/g, (c) => (c === "—" ? "-" : ""));
    const nm = name(p, m); m.full = [p.title, p.shortTitle, nm, `${m.y}.${mo}${nm}`].map(flat).join("|");
    m.hay = flat(s) + "|" + flat(nm) + "|" + (/山东师范大学第二附属|山东师大附中第二/.test(s) ? "山师附中|山师二附|" : "") + flat(s.replace(/外国语学校/g, "济外").replace(/山东省实验中学/g, "省实验").replace(/实验初级中学/g, "实验初中").replace(/山东大学附属中学/g, "山大附中").replace(/第([一二三四五六七八九十]+)中学/g, "$1中"));
    memo.set(p, m); return m;
  }
  // ---------- 搜索 ----------
  const CN = { 7: "七", 8: "八", 9: "九", 一: "七", 二: "八", 三: "九" };
  const TOK = [
    [/(?:20)?(\d\d)\s*[-—]\s*(?:20)?(\d\d)\s*学年(?:度)?|(20\d\d)\s*[-—]\s*(20\d\d)/, (m) => ["sy", `20${(m[1] || m[3]).slice(-2)}-20${(m[2] || m[4]).slice(-2)}`]],
    [/(20\d\d|\d\d)(?:\s*年\s*|[.\/-])(\d{1,2})(?:\s*月份?|(?!\d))/, (m) => (+m[2] >= 1 && +m[2] <= 12 && +m[1] % 100 >= 15 ? ["ym", (2000 + (+m[1] % 100)) * 100 + +m[2]] : null)],
    [/(20\d\d)(?:\s*年)?|(?<!\d)(2\d)\s*年/, (m) => ["y", m[1] ? +m[1] : 2000 + +m[2]]],
    [/(?<!\d)(1[0-2]|[1-9])\s*月份?(?!考)/, (m) => ["mo", +m[1]]],
    [/([七八九789])年级(?:[（(]?([上下])[）)]?(?:学期|册)?)?|初([一二三])(?:[（(]?([上下])[）)]?(?:学期|册)?)?|([七八九]|(?<!\d)[789])([上下])(?:学期|册)?/, (m) => { const a = m[1] || m[3] || m[5], t = m[2] || m[4] || m[6]; return ["g", `${CN[a] || a}年级`, t ? ["t", t] : null]; }],
    [/高([一二三])(?:([上下])(?:学期|册)?)?/, (m) => ["g", `高${m[1]}`, m[2] ? ["t", m[2]] : null]],
    [/初中/, () => ["g", "初中"]], [/高中/, () => ["g", "高中"]],
    [/([上下])(?:学期|册|半学期)/, (m) => ["t", m[1]]],
    [/道德与法治|道法|政治|思品|思想品德/, () => ["s", "道法"]], [/数学|英语|语文|物理|化学|历史|地理|生物/, (m) => ["s", m[0]]],
    [/全市统考|市统考|济南市统考/, () => ["d", "济南市统考"]], [/省实验(?:中学)?(?!初)|山东省实验中学/, () => ["d", "山东省实验中学"]],
    [/历下|市中(?!考)|槐荫|天桥|历城|高新|章丘|长清|莱芜|济阳|钢城|商河|平阴/, (m, rest) => ["d", DISTRICTS.find((d) => d.startsWith(m[0]))], /^[区县]/],
    [/二模前测|前测/, () => ["w0", "前测"]], [/中考(?=前|一轮|二轮|冲刺|专题|情景)/, () => null], [/会考/, () => ["k", "ym1", ["k", "ym2"], ["k", "ym3"]]],
    [/一模|第一次模拟|模拟一/, () => ["k", "ym1"]], [/二模|第二次模拟|模拟二/, () => ["k", "ym2"]], [/三模|第三次模拟|模拟三/, () => ["k", "ym3"]],
    [/模考|模拟考试?|中考模拟/, () => ["k", "ym1", ["k", "ym2"], ["k", "ym3"]]],
    [/期中/, () => ["k", "mid"]], [/期末/, () => ["k", "final"]], [/月考/, () => ["k", "mon"]], [/单元(?:测试|检测|测验|卷)?/, () => ["k", "unit"]], [/中考真题/, () => ["k", "zk"]], [/中考/, () => ["zk", 1]],
    [/(?:含)?听力(?:录音)?/, () => ["l", true]],
    [/济南市?|试卷|试题|真题|卷子|考试|[的]|(?<=^|\s)区(?=\s|$)/, () => null]
  ];
  const D10 = "〇一二三四五六七八九", cnNum = (n) => (n < 10 ? D10[n] : `${n > 19 ? D10[Math.floor(n / 10)] : ""}十${n % 10 ? D10[n % 10] : ""}`);
  const memoQ = new Map();
  function parse(q) {
    if (memoQ.has(q)) return memoQ.get(q);
    let s = ` ${String(q).toLowerCase().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/[，,、+/;；]+(?!\d)/g, " ").replace(/(?<!\d)([1-9]?\d)中(?![学考])/g, (x, n) => cnNum(+n) + "中")} `; const f = {}, add = (k, v) => (f[k] = f[k] || new Set()).add(v);
    for (const [re, get, tail] of TOK) for (let m; (m = s.match(re)); ) {
      const r = get(m); let end = m.index + m[0].length; if (tail) { const t = s.slice(end).match(tail); if (t) end += t[0].length; }
      if (r) { add(r[0], r[1]); r.slice(2).forEach((x) => x && add(x[0], x[1])); }
      s = s.slice(0, m.index) + " " + s.slice(end);
    }
    // “中考一模”说的是一模；“历下 中考”说的是历下区的一模、二模、三模（中考真题全市一份）
    if (f.zk) { if (!f.k) (f.d && !f.d.has("济南市统考") ? MOCK : ["zk"]).forEach((k) => add("k", k)); delete f.zk; }
    f.w = s.split(/[\s,，、+/（）()【】]+/).map(flat).filter(Boolean).concat(...(f.w0 || [])); delete f.w0; f.all = flat(q);
    if (memoQ.size > 200) memoQ.clear(); memoQ.set(q, f); return f;
  }
  const grade = (g, v) => !v || (v === "初中" ? GRADES.indexOf(g) < 3 && GRADES.includes(g) : v === "高中" ? GRADES.indexOf(g) > 2 : g === v);
  // 同一项写了几个（历下 市中），满足一个就行；不同的项都要满足
  function test(p, q, more) {
    if (!q || !q.trim()) return true;
    const f = parse(q), m = info(p); if (f.all.length > 9 && m.full.includes(f.all)) return true;   // 把整个标题贴进来
    const any = (k, fn) => !f[k] || [...f[k]].some(fn), hay = more ? m.hay + "|" + flat(more) : m.hay;
    return any("s", (v) => m.sub === v) && any("g", (v) => grade(m.grade, v)) && any("t", (v) => (v === "下") === m.down) && any("k", (v) => m.kind === v) && any("d", (v) => m.ds.includes(v))
      && any("y", (v) => m.y === v) && any("ym", (v) => m.month === v) && any("mo", (v) => m.mo === v) && any("sy", (v) => m.sy === v) && any("l", () => m.listen)
      && f.w.every((w) => hay.includes(w));
  }
  // ---------- 列表里的名字：哪里、几年级、哪学期、什么考试、哪一科，全站一个写法（月份另外写） ----------
  const SUB = "数学|英语|语文|物理|化学|历史|道法|地理|生物", DIS = "历下|市中|槐荫|天桥|历城|高新|章丘|长清|莱芜|济阳|钢城|商河|平阴";
  function name(p, m0) {
    if (p.nm) return p.nm;
    const m = m0 || info(p), K = { ym1: "一模", ym2: "二模", ym3: "三模" }[m.kind], T = m.down ? "下学期" : "上学期";
    let t = String(p.title).replace(/[\s\-—·]*[（(【[](?:含|带|附)?(?:原声|真题|官方)?听力[^）)】\]]*[）)】\]]/g, "").replace(/道德与法治/g, "道法").replace(/[（(]\s*([上下])\s*[）)]/g, "$1学期").replace(/([上下])册(?=期中|期末|月考|\d+月|英语|$)/g, "$1学期")
      .replace(/^20\d\d(?:\s*年\s*\d{1,2}\s*月|\.\d{1,2})\s*/, "").replace(/^20\d\d\s*[-—–~～]\s*20\d\d\s*学年(?:度)?\s*(?:第[一二]学期)?(?:期[中末]考试)?/, "").replace(/^20\d\d\s*年?/, "")
      .replace(/(?:真题卷|试题卷|真题|试题|试卷)(?=[（(]|$)/, "").replace(/20\d\d\s*[-—–]\s*20\d\d\s*学年[·，]?|·LX[\d.]+|[（(]20\d\d[^）)]*[）)]/g, "").replace(/[（(]\s*[·，]?\s*[）)]/g, "").trim();
    t = t.replace(new RegExp(`^(?:山东省)?济南市?(?=(?:${DIS})(?:区|县|实验))`), "").replace(/^(?:山东省)?济南市?(?=(?!外国语)[^市中]{1,8}(?:学校|中学|集团))/, "").replace(new RegExp(`^(${DIS})区济南`), "$1区");
    if (K) {                                                                                 // 一模、二模、三模：哪个区几年级第几次模考哪一科
      const place = (t.match(new RegExp(`^(?:(?:${DIS})(?:区|县)?(?:[·、/&](?:${DIS})(?:区|县)?)*)(?:[（(][^）)]*联考[）)])?`)) || [""])[0], joint = (t.match(/[（(]([^（()）]*联考)[）)]/) || [])[1];
      if (place) return `${place.replace(/[（(].*$/, "").replace(/\//g, "·")}${p.grade}${K}${p.subject}${joint ? `（${joint.replace(/&/g, "·")}）` : ""}`;
    }
    t = t.replace(/^(.{2}区?)\/(.{2}区)统考/, "$1·$2").replace(/^山东省(?=济南)/, "");
    if (m.kind === "zk") return t.replace(/官方/, "").replace(/^济南(?!市)/, "济南市").replace(/(\S)$/, "$1真题");
    if (/^(?:mid|final|mon)$/.test(m.kind)) {
      t = t.replace(/[（(](?:学情调研|初三\/五四制|区统考月考|阶段性测试三|49级初三|2024年区域教育质量监测|市参考样题同卷)[）)]/g, "").replace(/[（(][^（()）]*五四制[^（()）]*[）)]/, "（五四制）").replace(/学期学期/, "学期").replace(/(学期)(?:第[一二三]次)?(?:\d{1,2}月)(?=月考|学情自测)/, "$1");
      t = t.replace(new RegExp(`(${SUB})(?:学科)?(期中|期末|月考)(?:综合)?(模拟)?(?:考试|学情调研|教?学?质量检测|学业质量检测|测试)?`), "$2$3$1").replace(/(期中|期末)(?:学业质量检测|教学质量检测|质量检测|统考|测试|考试)[·]?/, "$1");
      if (!/学期/.test(t)) t = t.replace(/([七八九]年级)/, `$1${T}`);
      if (m.kind === "mon") t = t.replace(/(学期)(?:(?!月考|学情自测|学期).){0,6}?(?:学力调研|阶段性质量检测|学情检测|第一次阶段性测试|学情调研)/, "$1月考").replace(new RegExp(`(${SUB})学情调研`), "月考$1").replace(/学期(?:第[一二]次)月考/, "学期月考").replace(/学情自测(.{2})模拟卷/, "月考$1（自测卷）");
    }
    t = t.replace(/\s+/g, " ").trim(); const d = m.ds[0];
    return /^.{2}[区县]$/.test(d) && !t.includes(d.slice(0, 2)) && !/^济南/.test(t) ? d + t : t;
  }
  const label = (p) => (p.k ? `${info(p).y}.${info(p).mo} ${name(p)}` : p.shortTitle || p.title || "");
  const isZk = (p) => kind(p) === "zk", isMock = (p) => MOCK.includes(kind(p));
  return { name, label, isZk, isMock, KINDS, KIND_NAME, MOCK, GRADES, SUBJECTS, DISTRICTS, RULE, kindsIn, kind, districts, month, info, parse, test, grade };
});
