/* 2023年11月济南市高新区九年级上学期期中物理真题卷 · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", GRAY = "#64748b";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const sub = (a, b) => `${a}<tspan font-size="11" dy="4" font-style="normal">${b}</tspan>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${-10 * s},${-4.2 * s} L${-10 * s},${4.2 * s} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r, c) => {
  const k = r * 0.707;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c || INK}" stroke-width="1.8"/><path d="M${(cx - k).toFixed(1)},${(cy - k).toFixed(1)} L${(cx + k).toFixed(1)},${(cy + k).toFixed(1)} M${(cx + k).toFixed(1)},${(cy - k).toFixed(1)} L${(cx - k).toFixed(1)},${(cy + k).toFixed(1)}" fill="none" stroke="${c || INK}" stroke-width="1.6"/>`;
};
const meterC = (cx, cy, r, label, c, fs) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>${tx(cx, cy + Math.round((fs || 15) * 0.35), label, c || INK, fs || 15, "middle")}`;
const batt = (xL, xS, cy, c) => `<line x1="${xL}" y1="${cy - 14}" x2="${xL}" y2="${cy + 14}" stroke="${c || INK}" stroke-width="1.8"/><line x1="${xS}" y1="${cy - 7}" x2="${xS}" y2="${cy + 7}" stroke="${c || INK}" stroke-width="4.2"/>`;
const swOpen = (x1, x2, y, c) => `<line x1="${x1}" y1="${y}" x2="${x2 - 3}" y2="${y - 14}" stroke="${c || INK}" stroke-width="1.9" stroke-linecap="round"/>${dot(x1, y, 2.8, c)}${dot(x2, y, 2.8, c)}`;
const swClosed = (x1, x2, y, c) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c || INK}" stroke-width="1.9" stroke-linecap="round"/>${dot(x1, y, 2.8, c)}${dot(x2, y, 2.8, c)}`;
const swClosedV = (x, y1, y2, c) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c || INK}" stroke-width="1.9" stroke-linecap="round"/>${dot(x, y1, 2.8, c)}${dot(x, y2, 2.8, c)}`;

/* 6 题 串联电路与电压表测量对象 */
const figQ6 = svg(420, 244, [
  // 主串联回路（L1、电源、开关 S、L2）
  `<path d="M64,144 H98 M126,144 H198 M208,144 H258 M294,144 H356 V90 M64,144 V198 H196 M224,198 H356 V144" ${W}/>`,
  lamp(112, 144, 14, INK),
  lamp(210, 198, 14, INK),
  batt(198, 208, 144, INK),
  swClosed(258, 294, 144, INK),
  // V1 红色支路（测电源总电压 U = 4V）
  `<path d="M158,144 V90 H242 M274,90 H356" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterC(258, 90, 16, "V₁", RED, 15),
  // V2 蓝色支路（测灯 L2 两端电压 U2 = 0.8V）
  `<path d="M64,144 V36 H194 M226,36 H356 V90" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterC(210, 36, 16, "V₂", BLUE, 15),
  dot(64, 144), dot(158, 144), dot(356, 144), dot(356, 90),
  tx(112, 122, "L₁", INK, 15, "middle"),
  tx(210, 232, "L₂", INK, 15, "middle"),
  tx(276, 166, "S", INK, 15, "middle"),
  tx(190, 127, "+", INK, 13, "middle"),
  tx(216, 127, "−", INK, 13, "middle"),
  it(282, 78, 'U<tspan font-style="normal"> = 4V</tspan>', RED, 14),
  it(236, 24, 'U<tspan font-size="10" dy="3" font-style="normal">2</tspan><tspan dy="-3" font-style="normal"> = 0.8V</tspan>', BLUE, 14)
].join(""));

/* 7 题 同时闭合 S1、S2 时电铃被短路 */
const figQ7 = svg(430, 226, [
  // 有效红色电流回路：电源(+) -> S2 -> S1 -> 灯 -> 电源(-)
  `<path d="M124,178 H166 M202,178 H246 V136 M246,98 V56 H170 M138,56 H64 V178 H114" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  batt(124, 114, 178, INK),
  swClosed(166, 202, 178, RED),
  swClosedV(246, 98, 136, RED),
  lamp(154, 56, 16, RED),
  head(228, 178, 0, RED, 0.95),
  head(246, 78, -90, RED, 0.95),
  head(208, 56, 180, RED, 0.95),
  head(64, 118, 90, RED, 0.95),
  // 被短路的电铃支路（灰色虚线）
  `<path d="M246,56 H300 V48 M316,48 V56 H368 V178 H246" fill="none" stroke="${GRAY}" stroke-width="1.9" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<path d="M288,48 A20,20 0 0 1 328,48 Z" fill="none" stroke="${GRAY}" stroke-width="1.9"/>`,
  dot(246, 56), dot(246, 178),
  tx(106, 164, "−", INK, 13, "middle"),
  tx(132, 164, "+", INK, 13, "middle"),
  tx(184, 202, "S₂", INK, 15, "middle"),
  tx(266, 122, "S₁", INK, 15, "middle"),
  tx(154, 26, "灯（亮）", RED, 14, "middle"),
  tx(312, 22, "电铃（短路，不响）", GRAY, 13, "middle")
].join(""));

/* 8 题 电位器接入 a、b 逆时针转动 */
const arcPt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const q8Cx = 200, q8Cy = 118;
const [aInX, aInY] = arcPt(q8Cx, q8Cy, 56, 145), [aOutX, aOutY] = arcPt(q8Cx, q8Cy, 70, 145);
const [cInX, cInY] = arcPt(q8Cx, q8Cy, 56, 35), [cOutX, cOutY] = arcPt(q8Cx, q8Cy, 70, 35);
const [wInX, wInY] = arcPt(q8Cx, q8Cy, 56, -112);
const [aMidX, aMidY] = arcPt(q8Cx, q8Cy, 63, 145), [cMidX, cMidY] = arcPt(q8Cx, q8Cy, 63, 35), [wMidX, wMidY] = arcPt(q8Cx, q8Cy, 63, -112);
const [bStX, bStY] = arcPt(q8Cx, q8Cy, 86, -108), [bEnX, bEnY] = arcPt(q8Cx, q8Cy, 86, -158);
const figQ8 = svg(400, 232, [
  // 完整弧形电阻片外形（黑边白底）
  `<path d="M${aOutX.toFixed(1)},${aOutY.toFixed(1)} A70,70 0 1 1 ${cOutX.toFixed(1)},${cOutY.toFixed(1)} L${cInX.toFixed(1)},${cInY.toFixed(1)} A56,56 0 1 0 ${aInX.toFixed(1)},${aInY.toFixed(1)} Z" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`,
  // 接入 a、b 时的红色电阻段
  `<path d="M${aMidX.toFixed(1)},${aMidY.toFixed(1)} A63,63 0 0 1 ${wMidX.toFixed(1)},${wMidY.toFixed(1)}" fill="none" stroke="${RED}" stroke-width="7.5" stroke-linecap="butt"/>`,
  // 三个接线柱引线
  `<path d="M${aMidX.toFixed(1)},${aMidY.toFixed(1)} V198 M${q8Cx},${q8Cy} V198 M${cMidX.toFixed(1)},${cMidY.toFixed(1)} V198" ${W}/>`,
  // 金属滑片
  `<line x1="${q8Cx}" y1="${q8Cy}" x2="${wInX.toFixed(1)}" y2="${wInY.toFixed(1)}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  head(wInX, wInY, -112, INK, 0.9),
  dot(q8Cx, q8Cy, 6, INK),
  // 蓝色逆时针转动箭头
  `<path d="M${bStX.toFixed(1)},${bStY.toFixed(1)} A86,86 0 0 0 ${bEnX.toFixed(1)},${bEnY.toFixed(1)}" fill="none" stroke="${BLUE}" stroke-width="2.2"/>`,
  head(bEnX, bEnY, 114, BLUE, 0.95),
  // 标注
  it(aMidX.toFixed(1), 218, "a", INK, 16, "middle"),
  it(q8Cx, 218, "b", INK, 16, "middle"),
  it(cMidX.toFixed(1), 218, "c", INK, 16, "middle"),
  `<line x1="191" y1="92" x2="292" y2="62" stroke="${INK}" stroke-width="1.3"/>`,
  tx(296, 66, "金属滑片", INK, 14),
  tx(86, 44, "逆时针转动", BLUE, 14, "middle"),
  tx(66, 118, "接入段变短", RED, 14, "middle")
].join(""));

/* 18 题 甲为电流表、乙为电压表 */
const figQ18 = svg(420, 238, [
  // 顶部干路（电源、开关 S）
  `<path d="M64,118 V38 H122 M132,38 H204 M240,38 H356 V118" ${W}/>`,
  batt(122, 132, 38, INK),
  swClosed(204, 240, 38, INK),
  // 中间红色支路：甲（电流表 A）与 L2 串联
  `<path d="M64,118 H118 M150,118 H266 M294,118 H356" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round"/>`,
  meterC(134, 118, 16, "A", RED, 15),
  lamp(280, 118, 14, RED),
  head(96, 118, 0, RED, 0.9),
  head(242, 118, 0, RED, 0.9),
  // 底部蓝色支路：L1
  `<path d="M64,118 V192 H120 M148,192 H356 V118" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(134, 192, 14, BLUE),
  head(96, 192, 0, BLUE, 0.9),
  head(286, 192, 0, BLUE, 0.9),
  // 中间竖直绿色虚线：乙（电压表 V，相当于断路）
  `<path d="M204,118 V140 M204,170 V192" fill="none" stroke="${GREEN}" stroke-width="2" stroke-dasharray="5 3"/>`,
  meterC(204, 155, 15, "V", GREEN, 15),
  dot(64, 118), dot(204, 118), dot(356, 118), dot(204, 192),
  tx(114, 22, "+", INK, 13, "middle"),
  tx(140, 22, "−", INK, 13, "middle"),
  tx(222, 60, "S", INK, 15, "middle"),
  tx(134, 92, "甲(A)", RED, 14, "middle"),
  tx(280, 94, "L₂", RED, 15, "middle"),
  tx(134, 224, "L₁", BLUE, 15, "middle"),
  tx(226, 160, "乙(V)", GREEN, 14)
].join(""));

/* 20 题 洗衣机作图题（原图点线框 + 220V 电源 + 红色串联电路） */
const figQ20 = svg(420, 220, [
  `<rect x="20" y="14" width="380" height="192" fill="none" stroke="${INK}" stroke-width="1.3" stroke-dasharray="3 3"/>`,
  // 原图给定 220V 电源部分
  `<path d="M108,168 H168 M252,168 H312" ${W}/>`,
  `<circle cx="173" cy="168" r="4.5" fill="none" stroke="${INK}" stroke-width="1.6"/>`,
  `<circle cx="247" cy="168" r="4.5" fill="none" stroke="${INK}" stroke-width="1.6"/>`,
  tx(210, 173, "220V", INK, 15, "middle"),
  // 作答补画的红色串联电路：S1、S2、M 串联
  `<path d="M108,168 H66 V76 H104 M140,76 H184 M220,76 H274 M306,76 H354 V168 H312" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  swOpen(104, 140, 76, RED),
  swOpen(184, 220, 76, RED),
  meterC(290, 76, 16, "M", RED, 16),
  tx(122, 100, "S₁", RED, 15, "middle"),
  tx(202, 100, "S₂", RED, 15, "middle")
].join(""));

/* 21 题 智能锁作图题（S1 在干路，L 与 S2-M 并联） */
const figQ21 = svg(420, 228, [
  // 干路（电源 + S1）
  `<path d="M64,116 V186 H140 M150,186 H224 M260,186 H356 V116" ${W}/>`,
  batt(140, 150, 186, INK),
  swOpen(224, 260, 186, INK),
  // 蓝线支路：灯 L
  `<path d="M64,116 V50 H196 M224,50 H356 V116" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(210, 50, 14, BLUE),
  // 红线支路：S2 与电动机 M 串联
  `<path d="M64,116 H126 M162,116 H244 M276,116 H356" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round"/>`,
  swOpen(126, 162, 116, RED),
  meterC(260, 116, 16, "M", RED, 16),
  dot(64, 116), dot(356, 116),
  tx(132, 168, "+", INK, 13, "middle"),
  tx(158, 168, "−", INK, 13, "middle"),
  tx(242, 210, "S₁", INK, 15, "middle"),
  tx(210, 26, "L", BLUE, 15, "middle"),
  tx(144, 140, "S₂", RED, 15, "middle")
].join(""));

/* 23 题 并联电路电流分配图 */
const figQ23 = svg(420, 232, [
  // 干路（电源 + S + A1）
  `<path d="M74,62 V38 H144 M154,38 H216 M252,38 H346 V118 M74,94 V118" ${W}/>`,
  batt(144, 154, 38, INK),
  swClosed(216, 252, 38, INK),
  meterC(74, 78, 16, "A₁", INK, 14),
  head(74, 108, 90, INK, 0.9),
  // R1 支路（红）
  `<path d="M74,118 H184 M244,118 H346" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round"/>`,
  `<rect x="184" y="108" width="60" height="20" fill="none" stroke="${RED}" stroke-width="2"/>`,
  head(148, 118, 0, RED, 0.9),
  // R2 支路（蓝）
  `<path d="M74,118 V186 H112 M144,186 H184 M244,186 H346 V118" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterC(128, 186, 16, "A₂", BLUE, 14),
  `<rect x="184" y="176" width="60" height="20" fill="none" stroke="${BLUE}" stroke-width="2"/>`,
  head(296, 186, 0, BLUE, 0.9),
  dot(74, 118), dot(346, 118),
  tx(136, 22, "+", INK, 13, "middle"),
  tx(162, 22, "−", INK, 13, "middle"),
  tx(234, 24, "S", INK, 15, "middle"),
  it(98, 83, 'I<tspan font-style="normal"> = 1.5A</tspan>', INK, 14),
  it(214, 100, sub("R", "1"), RED, 15, "middle"),
  it(128, 106, 'I<tspan font-size="10" dy="3" font-style="normal">1</tspan><tspan dy="-3" font-style="normal"> = 1.2A</tspan>', RED, 14, "middle"),
  it(128, 220, 'I<tspan font-size="10" dy="3" font-style="normal">2</tspan><tspan dy="-3" font-style="normal"> = 0.3A</tspan>', BLUE, 14, "middle"),
  it(230, 220, 'R<tspan font-size="10" dy="3" font-style="normal">2</tspan><tspan dy="-3" font-style="normal"> = 10Ω</tspan>', BLUE, 14, "middle")
].join(""));

/* 24 题 酒精测试仪串联电路分压图 */
const figQ24 = svg(420, 226, [
  // 主串联回路
  `<path d="M56,106 H92 M156,106 H236 M300,106 H364 V186 H274 M264,186 H170 M134,186 H56 V106" ${W}/>`,
  `<rect x="92" y="96" width="64" height="20" fill="none" stroke="${INK}" stroke-width="1.8"/>`,
  `<line x1="102" y1="124" x2="144" y2="88" stroke="${INK}" stroke-width="1.7"/>`,
  head(148, 84, -40, INK, 0.85),
  `<rect x="236" y="96" width="64" height="20" fill="none" stroke="${INK}" stroke-width="1.8"/>`,
  swClosed(134, 170, 186, INK),
  batt(264, 274, 186, INK),
  // 红色串联电流方向
  head(56, 144, -90, RED, 0.95),
  head(188, 106, 0, RED, 0.95),
  // 蓝色电压表 V 与分压标注
  `<path d="M206,106 V44 H252 M284,44 H330 V106" fill="none" stroke="${BLUE}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterC(268, 44, 16, "V", BLUE, 15),
  dot(206, 106), dot(330, 106),
  it(124, 134, sub("R", "p"), INK, 15, "middle"),
  it(268, 140, 'R<tspan font-size="10" dy="3" font-style="normal">0</tspan><tspan dy="-3" font-style="normal"> = 50Ω</tspan>', INK, 14, "middle"),
  it(124, 68, 'U<tspan font-size="10" dy="3" font-style="normal">p</tspan><tspan dy="-3" font-style="normal"> = 1V</tspan>', BLUE, 14, "middle"),
  it(268, 20, 'U<tspan font-size="10" dy="3" font-style="normal">0</tspan><tspan dy="-3" font-style="normal"> = 2V</tspan>', BLUE, 14, "middle"),
  it(68, 170, 'I<tspan font-style="normal"> = 0.04A</tspan>', RED, 14),
  tx(152, 210, "S", INK, 15, "middle"),
  tx(256, 169, "+", INK, 13, "middle"),
  tx(282, 169, "−", INK, 13, "middle"),
  it(269, 214, 'U<tspan font-style="normal"> = 3V</tspan>', INK, 14, "middle")
].join(""));

/* 26 题(2) 实物改线图：删 L1 右端→“−”，改接至“0.6” */
const bulbPhy = (cx, yBase, label) => [
  `<rect x="${cx - 40}" y="${yBase}" width="80" height="16" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="${cx - 10}" y="${yBase - 14}" width="20" height="14" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  `<circle cx="${cx}" cy="${yBase - 28}" r="14" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
  `<path d="M${cx - 5},${yBase - 14} V${yBase - 25} Q${cx},${yBase - 33} ${cx + 5},${yBase - 25} V${yBase - 14}" fill="none" stroke="${INK}" stroke-width="1.3"/>`,
  dot(cx - 28, yBase + 8, 4.2, INK),
  dot(cx + 28, yBase + 8, 4.2, INK),
  tx(cx, yBase + 34, label, INK, 15, "middle")
].join("");
const meterPhy = (x, y, L, labels) => [
  `<rect x="${x + 4}" y="${y}" width="92" height="54" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.7"/>`,
  `<rect x="${x + 12}" y="${y + 7}" width="76" height="38" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`,
  `<path d="M${x + 22},${y + 30} Q${x + 50},${y + 10} ${x + 78},${y + 30}" fill="none" stroke="${INK}" stroke-width="1.4"/>`,
  `<line x1="${x + 50}" y1="${y + 42}" x2="${x + 34}" y2="${y + 19}" stroke="${INK}" stroke-width="1.4"/>`,
  tx(x + 64, y + 41, L, INK, 14, "middle"),
  `<rect x="${x}" y="${y + 54}" width="100" height="38" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.7"/>`,
  ...[0, 1, 2].map((i) => {
    const px = x + 18 + i * 32;
    return `${tx(px, y + 67, labels[i], INK, 12, "middle")}${dot(px, y + 82, 4.5, INK)}`;
  })
].join("");
const figQ26 = svg(446, 286, [
  // 电源（左−右+，与图丙一致）
  `<rect x="148" y="242" width="132" height="22" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.7"/>`,
  `<rect x="160" y="236" width="52" height="18" rx="3" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  `<rect x="216" y="236" width="52" height="18" rx="3" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  dot(154, 252, 4.5, INK), dot(274, 252, 4.5, INK),
  tx(140, 248, "−", INK, 15, "middle"), tx(288, 248, "+", INK, 15, "middle"),
  // 开关 S
  `<rect x="30" y="150" width="84" height="18" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`,
  `<line x1="46" y1="158" x2="88" y2="132" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`,
  dot(46, 158, 4.2, INK), dot(98, 158, 4.2, INK),
  tx(72, 188, "S", INK, 15, "middle"),
  // 两盏灯 L2（上）、L1（下）
  bulbPhy(194, 52, "L₂"),
  bulbPhy(194, 162, "L₁"),
  // 电流表 A（接线柱在下方 y=196，数字在上方 y=181，导线绝不压字）
  meterPhy(330, 114, "A", ["−", "0.6", "3"]),
  // 保留的原黑线
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">`,
  `<path d="M274,252 C360,258 398,236 380,196"/>`,
  `<path d="M222,60 C282,60 288,164 348,196"/>`,
  `<path d="M166,60 C124,86 124,146 166,170"/>`,
  `<path d="M166,60 C86,56 38,94 46,158"/>`,
  `<path d="M98,158 C114,208 116,252 154,252"/>`,
  `</g>`,
  // 需拆除的红虚线 + 红“×”：L1 右端(222,170) → 电流表“−”(348,196)
  `<path d="M222,170 C260,182 318,224 348,196" fill="none" stroke="${RED}" stroke-width="2.2" stroke-dasharray="6 4"/>`,
  `<path d="M273,187 L289,203 M289,187 L273,203" fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round"/>`,
  // 改接后的蓝实线：L1 右端(222,170) → 电流表“0.6”(380,196)
  `<path d="M222,170 C244,234 344,242 380,196" fill="none" stroke="${BLUE}" stroke-width="2.7" stroke-linecap="round"/>`,
  // 接线柱点盖在最上层
  dot(222, 170, 4.5, INK), dot(348, 196, 4.5, INK), dot(380, 196, 4.5, INK)
].join(""));

/* 27 题(1) 实物连线图（与图乙一致：电源左−右+，滑片右滑电阻变大接左下 A） */
const meterPhyS = (x, y, L, labels) => [
  `<rect x="${x + 4}" y="${y}" width="80" height="46" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="${x + 11}" y="${y + 6}" width="66" height="32" fill="#fff" stroke="${INK}" stroke-width="1.1"/>`,
  `<path d="M${x + 19},${y + 25} Q${x + 44},${y + 9} ${x + 69},${y + 25}" fill="none" stroke="${INK}" stroke-width="1.3"/>`,
  `<line x1="${x + 44}" y1="${y + 35}" x2="${x + 30}" y2="${y + 17}" stroke="${INK}" stroke-width="1.3"/>`,
  tx(x + 57, y + 35, L, INK, 13, "middle"),
  `<rect x="${x}" y="${y + 46}" width="88" height="34" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`,
  ...[0, 1, 2].map((i) => {
    const px = x + 16 + i * 28;
    return `${tx(px, y + 58, labels[i], INK, 11, "middle")}${dot(px, y + 71, 4.2, INK)}`;
  })
].join("");
const figQ27Wire = svg(460, 282, [
  // 电源（顶部居中，左−右+）
  `<rect x="148" y="24" width="100" height="20" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="158" y="18" width="38" height="16" rx="3" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>`,
  `<rect x="200" y="18" width="38" height="16" rx="3" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>`,
  dot(154, 34, 4.2, INK), dot(242, 34, 4.2, INK),
  tx(141, 30, "−", INK, 14, "middle"), tx(255, 30, "+", INK, 14, "middle"),
  // 开关 S（右上）
  `<rect x="304" y="26" width="66" height="16" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.5"/>`,
  `<line x1="316" y1="34" x2="348" y2="16" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  dot(316, 34, 4, INK), dot(358, 34, 4, INK),
  tx(337, 14, "S", INK, 14, "middle"),
  // 电流表 A（中左）与电压表 V（中）
  meterPhyS(26, 78, "A", ["−", "0.6", "3"]),
  meterPhyS(132, 102, "V", ["−", "3", "15"]),
  // 定值电阻 R0（下中）
  `<rect x="146" y="236" width="80" height="18" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="166" y="226" width="40" height="14" rx="4" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  dot(158, 245, 4.2, INK), dot(214, 245, 4.2, INK),
  it(186, 274, sub("R", "0"), INK, 15, "middle"),
  // 滑动变阻器（中右）
  `<rect x="304" y="138" width="12" height="46" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  `<rect x="416" y="138" width="12" height="46" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  `<rect x="316" y="152" width="100" height="22" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>`,
  `<path d="${Array.from({ length: 12 }, (_, i) => `M${322 + i * 8},153 V173`).join(" ")}" fill="none" stroke="${INK}" stroke-width="1"/>`,
  `<rect x="296" y="138" width="140" height="6" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`,
  `<rect x="356" y="128" width="20" height="14" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>`,
  `<line x1="366" y1="142" x2="366" y2="152" stroke="${INK}" stroke-width="1.8"/>`,
  `<line x1="326" y1="174" x2="326" y2="184" stroke="${INK}" stroke-width="2"/>`,
  `<line x1="406" y1="174" x2="406" y2="184" stroke="${INK}" stroke-width="2"/>`,
  dot(298, 141, 4, INK), dot(434, 141, 4, INK),
  dot(326, 184, 4.2, INK), dot(406, 184, 4.2, INK),
  tx(366, 120, "P", INK, 14, "middle"),
  it(305, 200, "A", INK, 15, "middle"),
  it(420, 200, "B", INK, 15, "middle"),
  // 原图已有的黑色导线
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">`,
  `<path d="M154,34 C64,28 12,70 12,146 C12,168 34,168 42,149"/>`,
  `<path d="M70,149 C78,214 114,245 158,245"/>`,
  `<path d="M148,173 C140,204 146,232 158,245"/>`,
  `<path d="M242,34 Q279,28 316,34"/>`,
  `<path d="M358,34 C418,38 446,84 434,141"/>`,
  `</g>`,
  // 补画导线①（红）：电压表“3”(176,173) → 定值电阻右接线柱(214,245)
  `<path d="M176,173 C184,210 198,230 214,245" fill="none" stroke="${RED}" stroke-width="2.7" stroke-linecap="round"/>`,
  tx(206, 206, "①", RED, 16, "middle"),
  // 补画导线②（蓝）：定值电阻右接线柱(214,245) → 变阻器左下 A(326,184)
  `<path d="M214,245 C276,250 322,222 326,184" fill="none" stroke="${BLUE}" stroke-width="2.7" stroke-linecap="round"/>`,
  tx(306, 248, "②", BLUE, 16, "middle"),
  dot(42, 149, 4.2, INK), dot(176, 173, 4.2, INK), dot(214, 245, 4.2, INK), dot(326, 184, 4.2, INK)
].join(""));

/* 27 题(5) I-R 图像与阴影矩形面积 */
const gx = (R) => 64 + R * 6, gy = (I) => 210 - I * 850;
const curveD = "M" + Array.from({ length: 41 }, (_, i) => {
  const R = 10 + i;
  return `${gx(R).toFixed(1)},${gy(2 / R).toFixed(1)}`;
}).join(" L");
const figQ27Graph = svg(420, 250, [
  // 阴影矩形（R=20Ω, I=0.1A，面积=2V）
  `<rect x="64" y="${gy(0.1)}" width="${gx(20) - 64}" height="${210 - gy(0.1)}" fill="${BLUE}" fill-opacity="0.14"/>`,
  // 坐标轴与刻度
  `<path d="M64,210 V22 M64,210 H396" ${W}/>`,
  head(64, 18, -90, INK, 0.9), head(400, 210, 0, INK, 0.9),
  `<path d="${Array.from({ length: 10 }, (_, i) => `M${gx((i + 1) * 5)},210 V204`).join(" ")} ${Array.from({ length: 10 }, (_, i) => `M64,${gy((i + 1) * 0.02)} H70`).join(" ")}" fill="none" stroke="${INK}" stroke-width="1.3"/>`,
  // 其他数据点红色虚线（10Ω,0.2A）、（30Ω,2/30A）、（50Ω,0.04A）
  `<path d="M64,${gy(0.2)} H${gx(10)} V210 M64,${gy(2 / 30).toFixed(1)} H${gx(30)} V210 M64,${gy(0.04)} H${gx(50)} V210" fill="none" stroke="${RED}" stroke-width="1.5" stroke-dasharray="5 4"/>`,
  // 阴影矩形蓝色边框虚线
  `<path d="M64,${gy(0.1)} H${gx(20)} V210" fill="none" stroke="${BLUE}" stroke-width="1.9" stroke-dasharray="6 4"/>`,
  // 反比例曲线 I = 2 / R
  `<path d="${curveD}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
  // 标点
  dot(gx(10), gy(0.2), 4.2, RED),
  dot(gx(20), gy(0.1), 4.5, BLUE),
  dot(gx(30), +gy(2 / 30).toFixed(1), 4.2, RED),
  dot(gx(50), gy(0.04), 4.2, RED),
  // 轴刻度与标签
  ...[0, 10, 20, 30, 40, 50].map((v) => tx(gx(v), 228, v, v === 20 ? BLUE : INK, 13, "middle")),
  tx(56, gy(0.04) + 4, "0.04", INK, 13, "end"),
  tx(56, gy(0.1) + 4, "0.1", BLUE, 13, "end"),
  tx(56, gy(0.2) + 4, "0.2", INK, 13, "end"),
  it(76, 26, 'I<tspan font-style="normal">/A</tspan>', INK, 15),
  it(396, 232, 'R<tspan font-style="normal">/Ω</tspan>', INK, 15, "middle"),
  // 点坐标与面积公式
  tx(134, 45, "(10Ω, 0.2A)", RED, 13),
  tx(194, 118, "(20Ω, 0.1A)", BLUE, 13),
  tx(356, 152, "(50Ω, 0.04A)", RED, 13, "middle"),
  it(154, 198, 'IR<tspan font-style="normal">=2V</tspan>', BLUE, 13, "middle")
].join(""));

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-gaoxin-mid-2023"] = { q: {

"1": {
  keys: [
    { q: "火箭使用燃料", m: "火箭携带燃料的质量受载重限制，需要同样质量的燃料能放出尽量多的热量。", at: [["idea", "质量受载重限制"]] },
    { goal: true, q: "必须具备的特点", m: "找出表示单位质量燃料完全燃烧放热多少的物理量。" }
  ],
  answer: "A",
  knowledge: [
    { name: "燃料的热值", content: "热值 $q$ 是 $1\\,\\text{kg}$ 某种燃料完全燃烧放出的热量，公式为 $Q_{\\text{放}}=mq$（$m$ 是燃料的质量）。质量相同时，热值越大的燃料完全燃烧放出的热量越多。" }
  ],
  idea: "运载火箭能带的燃料质量受载重限制，想要获得足够大的推进能量，必须让相同质量的燃料完全燃烧时放出尽量多的热量，因此要选热值大的燃料。",
  options: [
    { key: "A", correct: true, reason: "燃料的热值越大，相同质量的燃料完全燃烧时放出的热量越多，能为火箭升空提供更多能量。" },
    { key: "B", correct: false, reason: "沸点是液体沸腾时的温度，不能决定燃烧相同质量燃料放出的热量多少。" },
    { key: "C", correct: false, reason: "比热容反映物质吸热升温或放热降温的本领，与燃料燃烧放热多少无关。" },
    { key: "D", correct: false, reason: "凝固点是液体凝固成固体时的温度，与燃料燃烧放热本领无关。" }
  ],
  pitfalls: ["把“热值”和“比热容”混在一起：比热容看升温吸热本领，热值看燃烧放热本领。"],
  summary: "比较燃料放热本领看热值，同质量燃料热值越大，完全燃烧放热越多。"
},

"2": {
  keys: [
    { q: "迅速下压活塞", m: "活塞压缩筒内空气，对空气做功，把机械能转化为内能。", at: [[1, "活塞对筒内空气做功"]] },
    { q: "能量转化情况相同", m: "在内燃机四个冲程里，找出同样把机械能转化为内能的压缩冲程。", at: [[2, "把机械能转化为内能"]] },
    { goal: true, q: "内燃机哪一个冲程", m: "看图中气门开关、火花塞和活塞运动方向来判断冲程名称。" }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "做功改变内能", content: "外界对物体做功，机械能转化为内能，物体内能增大；物体对外做功，内能转化为机械能，物体内能减少。" },
    { name: "四冲程内燃机的能量转化", content: "压缩冲程（两气门关闭、活塞向上）把机械能转化为内能；做功冲程（两气门关闭、火花塞点火、活塞向下）把内能转化为机械能。" }
  ],
  idea: "先判断空气压缩仪下压活塞时的能量转化，再去四个冲程图里按“气门开关 + 活塞方向”找能量转化相同的冲程。",
  steps: [
    { title: "判断空气压缩仪的能量转化", work: ["迅速下压活塞时，活塞对筒内空气做功，筒内空气温度升高、内能增大，这是机械能转化为内能。"] },
    { title: "对应内燃机的冲程", work: ["内燃机的四个冲程中，只有压缩冲程是把机械能转化为内能；压缩冲程的特征是进气门和排气门都关闭、活塞向上运动。"], why: "先看气门：都关闭说明是压缩或做功冲程；再看活塞箭头：向上是压缩，向下是做功。" }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 中两个气门都关闭、顶部火花塞打火、活塞向下运动，是做功冲程，发生的是内能转化为机械能，与压缩空气相反。" },
    { key: "B", correct: true, reason: "图 B 中两个气门都关闭、火花塞没有点火、活塞向上运动，是压缩冲程，活塞压缩气缸内气体做功，把机械能转化为内能。" },
    { key: "C", correct: false, reason: "图 C 中左侧进气门打开、右侧排气门关闭、活塞向下运动，是吸气冲程，把燃料和空气的混合物吸入气缸，没有把机械能转化为内能。" },
    { key: "D", correct: false, reason: "图 D 中左侧进气门关闭、右侧排气门打开、活塞向上运动，是排气冲程，把废气排出气缸，没有把机械能转化为内能。" }
  ],
  pitfalls: ["分辨做功和压缩冲程只看气门不够，因为两个冲程气门都关闭，还要看活塞箭头方向和火花塞是否打火。"],
  summary: "判断四冲程顺口溜：一开一关看吸排，两门都关看上下（上压机械转内能，下做内能转机械）。"
},

"3": {
  keys: [
    { q: "内能转化为机械能", m: "要找高温物体或燃气对外做功、推动物体运动起来的例子。", at: [["B", "燃气的内能转化为火箭的机械能"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "能量的转化", content: "判断能量怎样转化，看过程中哪种能量减少了（消耗了），哪种能量增加了（得到了）。" }
  ],
  idea: "逐个分析四个事例中消耗了什么能、得到了什么能，找出由内能变成机械能的一项。",
  options: [
    { key: "A", correct: false, reason: "用电炉加热水，电炉通电消耗电能，水的温度升高、内能增大，是电能转化为内能。" },
    { key: "B", correct: true, reason: "火箭升空时，燃料燃烧产生的高温高压燃气向下喷出，推动火箭向上加速运动，燃气的内能转化为火箭的机械能。" },
    { key: "C", correct: false, reason: "电风扇吹风时，电动机消耗电能带动扇叶转动，主要是电能转化为机械能。" },
    { key: "D", correct: false, reason: "双手摩擦生热时，克服摩擦做功使手变暖，是机械能转化为内能，方向正好相反。" }
  ],
  pitfalls: ["不要把电风扇吹风和火箭升空混在一起：电风扇消耗电能，火箭升空靠高温燃气膨胀消耗内能。"],
  summary: "判断能量转化看两头：消耗什么能就在箭头左边，得到什么能就在箭头右边。"
},

"4": {
  keys: [
    { q: "水的比热容较大", m: "相同质量的水升高或降低相同温度时，吸收或放出的热量比其他常见液体多。", at: [["idea", "升高或降低相同温度时吸热或放热更多"]] },
    { q: "无关", m: "本题要选不是利用比热容大、而是利用其他物理知识的事例。", at: [["A", "不是利用水的比热容较大"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "水的比热容较大的应用", content: "由 $Q=cm\\Delta t$（$m$ 是质量，$\\Delta t$ 是变化的温度）可知，水的比热容 $c$ 较大：相同质量的水升高或降低相同温度时吸热或放热多，适合做冷却剂和取暖介质，也能减小昼夜温差。" }
  ],
  idea: "利用水的比热容较大，核心是水温变化时吸收或放出的热量多（升高或降低相同温度时吸热或放热更多）；如果是靠水蒸发变成水蒸气吸热降温，那就属于汽化吸热，与比热容无关。",
  options: [
    { key: "A", correct: false, reason: "夏天洒水降温，是地面上的水蒸发（汽化）变成水蒸气时吸收周围的热量，利用的是蒸发吸热，不是利用水的比热容较大。" },
    { key: "B", correct: true, reason: "汽车发动机用循环水冷却，是利用水的比热容较大，相同质量的水升高相同温度时能吸收更多热量，冷却效果好。" },
    { key: "C", correct: true, reason: "夜晚向稻田里放水，是利用水的比热容较大，夜晚降温时水能放出较多热量且自身温度下降较少，防止秧苗冻坏。" },
    { key: "D", correct: true, reason: "热水流过散热器供暖，是利用水的比热容较大，相同质量的热水降低相同温度时能放出更多热量。" }
  ],
  pitfalls: ["看到“洒水降温”有“水”和“降温”就误以为和比热容有关，洒水降温靠的是水蒸发吸热。"],
  summary: "水温升降伴随吸放热看比热容；液态水变成水蒸气降温看蒸发吸热。"
},

"5": {
  keys: [
    { q: "已选定了代号为“O”的导体", m: "从表中查出导体 O 的参数：材料镍铬、横截面积 1.2mm²、长度 1.5m。", at: [[1, "导体 O 的材料是镍铬"]] },
    { q: "探究导体电阻与长度的关系", m: "按控制变量法，另一根导体的材料和横截面积必须和 O 相同，只让长度不同。", at: [[2, "材料和横截面积都与 O 相同"]] },
    { q: "导体 D 长 0.5m、横截面积 1.2mm²、材料镍铬", src: "题干表格", m: "表格里只有 D 满足材料、横截面积与 O 一致而长度不同。", at: [["D", "长度 0.5m 与 O 不同"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "影响电阻大小的因素与控制变量法", content: "温度一定时，导体电阻由材料、长度和横截面积决定。探究电阻与某一个因素的关系时，必须控制其余两个因素相同，只改变要研究的那个因素。" }
  ],
  idea: "先抄出导体 O 的材料、横截面积和长度，再在表格 A、B、C、D 四列中找“材料和横截面积都与 O 相同、只有长度不同”的那一列。",
  steps: [
    { title: "读出导体 O 的参数", work: ["从题干表格“O”这一列读出：导体 O 的材料是镍铬，横截面积 $S=1.2\\,\\text{mm}^2$，长度 $l=1.5\\,\\text{m}$。"] },
    { title: "按控制变量法筛选", work: ["要探究电阻与长度的关系，必须选材料和横截面积都与 O 相同（镍铬、$1.2\\,\\text{mm}^2$）、仅长度不同的导体。表中只有导体 D 满足条件。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "导体 A 材料是镍铬、长度也是 1.5m，但横截面积是 3.2mm²，与 O 组合只能探究电阻与横截面积的关系。" },
    { key: "B", correct: false, reason: "导体 B 长度 1.5m、横截面积 1.2mm² 都与 O 相同，但材料是锰铜，与 O 组合只能探究电阻与材料的关系。" },
    { key: "C", correct: false, reason: "导体 C 的材料（锰铜）和长度（1.0m）都与 O 不同，同时改变了两个因素，没有控制变量。" },
    { key: "D", correct: true, reason: "导体 D 的材料（镍铬）和横截面积（1.2mm²）与 O 完全相同，仅长度 0.5m 与 O 不同，可以探究电阻与长度的关系。" }
  ],
  pitfalls: ["选 C 的同学只看了长度 1.0m 与 1.5m 不同，漏看了最后一行 C 的材料是锰铜、O 的材料是镍铬。"],
  summary: "控制变量选器材口诀：研究谁，谁不同，其余条件全相同。"
},

"6": {
  keys: [
    { q: "电压表V₁、V₂示数分别为4V和0.8V", m: "先认清两块表分别测谁的电压，再用总电压减去其中一盏灯的电压。", at: [[3, "代入 $U=4\\,\\text{V}$、$U_2=0.8\\,\\text{V}$"]] },
    { q: "V₁ 接在电源与开关两端，V₂ 接在灯 L₂ 两端", src: "题图", m: "V₁ 测电源总电压，V₂ 测灯 L₂ 两端的电压。", at: [[2, "电压表 $\\text{V}_1$ 测电源总电压"]] },
    { goal: true, q: "灯L₁、L₂两端的电压分别为", m: "先写 L₁，再写 L₂，注意前后顺序。" }
  ],
  crux: 2,
  end: [3, "$U_1=U-U_2=4\\,\\text{V}-0.8\\,\\text{V}=3.2\\,\\text{V}$"],
  answer: "C",
  knowledge: [
    { name: "串联电路的电压规律", content: "串联电路中，电源总电压等于各用电器两端电压之和，即 $U=U_1+U_2$。" },
    { name: "电压表测量对象的判断", content: "分析连接方式时把电压表看成断路；判断电压表测谁时，看电压表的两根引线直接抱住了哪一个用电器（不含电源的那一侧）。" }
  ],
  idea: "先把两块电压表盖住（当成断路），看出两盏灯是串联的；再逐一看电压表 $\\text{V}_1$ 和 $\\text{V}_2$ 分别接在电路哪两点之间，最后用串联电压规律相减。",
  figures: [
    {
      svg: figQ6,
      caption: "闭合开关 S 后灯 L₁ 与 L₂ 串联，用颜色区分两块电压表的测量对象",
      legend: [
        { color: "#e11d48", style: "solid", label: "电压表 V₁（测电源总电压 U = 4V）" },
        { color: "#2563eb", style: "solid", label: "电压表 V₂（测灯 L₂ 两端电压 U₂ = 0.8V）" }
      ]
    }
  ],
  steps: [
    { title: "判断两灯连接方式", work: ["把两块电压表当成断路去掉，闭合开关 $\\text{S}$ 后，电流从电源正极（左侧长线）出发，依次经过灯 $\\text{L}_1$、灯 $\\text{L}_2$、开关 $\\text{S}$ 回到电源负极，只有一条路径，所以灯 $\\text{L}_1$ 与 $\\text{L}_2$ 串联。"] },
    { title: "判断两块电压表测谁", work: ["图中红色支路的电压表 $\\text{V}_1$ 接在电源和开关两端，因此电压表 $\\text{V}_1$ 测电源总电压，即 $U=4\\,\\text{V}$。", "图中蓝色支路的电压表 $\\text{V}_2$ 两端直接连在灯 $\\text{L}_2$ 的左右两侧，因此电压表 $\\text{V}_2$ 测灯 $\\text{L}_2$ 两端的电压，即 $U_2=0.8\\,\\text{V}$。"], why: "导线和闭合开关两端几乎没有电压，顺着蓝色导线向下看，电压表 $\\text{V}_2$ 正好并联在灯 $\\text{L}_2$ 两端。" },
    { title: "求灯 L₁ 两端电压", work: ["由串联电路电压规律 $U=U_1+U_2$，代入 $U=4\\,\\text{V}$、$U_2=0.8\\,\\text{V}$：", "$U_1=U-U_2=4\\,\\text{V}-0.8\\,\\text{V}=3.2\\,\\text{V}$"] }
  ],
  options: [
    { key: "A", correct: false, reason: "把灯 $\\text{L}_2$ 的电压 0.8V 当成了 $\\text{L}_1$ 的电压，还把总电压 4V 当成了 $\\text{L}_2$ 的电压。" },
    { key: "B", correct: false, reason: "把电源总电压 4V 误当成了灯 $\\text{L}_1$ 两端的电压，没有减去灯 $\\text{L}_2$ 两端的 0.8V。" },
    { key: "C", correct: true, reason: "灯 $\\text{L}_1$ 两端电压为 3.2V，灯 $\\text{L}_2$ 两端电压为 0.8V。" },
    { key: "D", correct: false, reason: "算出了 3.2V 和 0.8V，但把灯 $\\text{L}_1$ 和灯 $\\text{L}_2$ 的顺序写反了。" }
  ],
  check: "验算：$U_1+U_2=3.2\\,\\text{V}+0.8\\,\\text{V}=4\\,\\text{V}$，等于电压表 $\\text{V}_1$ 测出的电源总电压。",
  pitfalls: ["电压表 $\\text{V}_2$ 画在电路最上方，容易误以为 $\\text{V}_2$ 测总电压；顺着蓝色导线跟到节点，就能发现 $\\text{V}_2$ 只跨在灯 $\\text{L}_2$ 两端。"],
  summary: "判断电压表测谁：先去表判串并联，再顺着引线找电压表“抱住”的用电器。"
},

"7": {
  keys: [
    { q: "S₂ 接在紧挨电源的干路上", src: "题图", m: "只要 S₂ 断开，整个电路就断路，灯和电铃都没有电流。", at: [[1, "干路开关 $\\text{S}_2$ 处于断开状态"]] },
    { q: "S₁ 与电铃并联", src: "题图", m: "S₁ 闭合后会把电铃局部短路，电流绕开电铃走 S₁。", at: [[3, "开关 $\\text{S}_1$ 与电铃并联"]] }
  ],
  crux: 3,
  answer: "C",
  knowledge: [
    { name: "局部短路", content: "如果一根导线或闭合的开关直接并联在某一个用电器两端，电流会全部通过这根导线，不再经过该用电器，这个用电器就被短路而不工作，但其余串联的用电器仍可正常工作。" }
  ],
  idea: "把“只闭合 $\\text{S}_1$”“只闭合 $\\text{S}_2$”“同时闭合 $\\text{S}_1$ 和 $\\text{S}_2$”三种情况逐一从电源正极（右侧长线）出发画电流路径。",
  figures: [
    {
      svg: figQ7,
      caption: "同时闭合 S₁、S₂ 时，电流走开关 S₁ 绕开电铃，电铃被短路",
      legend: [
        { color: "#e11d48", style: "solid", label: "同时闭合 S₁、S₂ 时的电流路径（灯亮）" },
        { color: "#64748b", style: "dashed", label: "被 S₁ 短路的电铃支路（无电流，铃不响）" }
      ]
    }
  ],
  steps: [
    { title: "只闭合 S₁（S₂ 断开）", work: ["干路开关 $\\text{S}_2$ 处于断开状态，电路没有形成闭合回路，整个电路断路，因此灯不亮、铃不响。"] },
    { title: "只闭合 S₂（S₁ 断开）", work: ["电流从电源正极（右侧长线）出发，经开关 $\\text{S}_2$、电铃、灯泡回到电源负极，灯泡与电铃串联，都有电流通过，因此灯亮且铃响。"] },
    { title: "同时闭合 S₁、S₂", work: ["开关 $\\text{S}_1$ 与电铃并联。闭合 $\\text{S}_1$ 后，电流从电源正极经 $\\text{S}_2$ 到达下方节点，直接向上经 $\\text{S}_1$ 流向灯泡再回到负极（图中红线），不再经过电铃（图中灰虚线）。电铃被局部短路，所以灯亮、铃不响。"], why: "闭合的开关电阻几乎为零，电流优先走阻力为零的导线支路。" }
  ],
  options: [
    { key: "A", correct: false, reason: "只闭合 $\\text{S}_1$ 时，干路开关 $\\text{S}_2$ 断开，整个电路处于断路状态，灯不亮、铃也不响。" },
    { key: "B", correct: false, reason: "只闭合 $\\text{S}_2$ 时，电铃与灯泡串联在电路中，电铃与灯泡都有电流通过，应该是灯亮且铃响。" },
    { key: "C", correct: true, reason: "同时闭合 $\\text{S}_1$、$\\text{S}_2$ 时，开关 $\\text{S}_1$ 把电铃局部短路，电流只通过灯泡，因此灯亮、铃不响。" },
    { key: "D", correct: false, reason: "同时闭合 $\\text{S}_1$、$\\text{S}_2$ 时被短路的是电铃而不是灯泡，应该是灯亮、铃不响。" }
  ],
  pitfalls: ["看到开关 $\\text{S}_1$ 闭合就以为“多通了一条路，电铃也会响”；与用电器并联的开关一旦闭合，反而是把该用电器短路关掉。"],
  summary: "分析多开关电路，逐种情况从电源正极出发找电流路线，遇到与用电器并联的闭合开关就是局部短路。"
},

"8": {
  keys: [
    { q: "接线柱b与金属滑片相连", m: "电位器相当于滑动变阻器，连入电路的是滑片到另一个已接接线柱之间的那段弧形电阻丝。", at: [[1, "连入电路的是滑片到另一端之间的电阻丝"]] },
    { q: "转动旋钮可调节台灯灯泡亮度", m: "电位器与台灯灯泡串联：接入的电阻丝越短，电阻越小，电路电流越大，灯泡越亮。", at: [[2, "电路中的电流变大，灯泡变亮"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "电位器（滑动变阻器）的原理", content: "电位器通过改变接入电路中电阻丝的长度来改变电阻。要能调节电阻，必须接中间滑片端 $b$ 和两端 $a$、$c$ 中的一个；若同时接 $a$、$c$，接入的是整段电阻丝，转动滑片阻值不变。" }
  ],
  idea: "先根据接了哪两个接线柱，在图乙弧形电阻片上圈出连入电路的那一段，再看顺时针或逆时针转动滑片时这段电阻丝变长还是变短。",
  figures: [
    {
      svg: figQ8,
      caption: "将接线柱 a、b 接入电路，逆时针转动旋钮时接入的电阻丝变短",
      legend: [
        { color: "#e11d48", style: "solid", label: "接 a、b 时连入电路的弧形电阻丝" },
        { color: "#2563eb", style: "solid", label: "逆时针转动方向（滑片靠近 a，电阻变小）" }
      ]
    }
  ],
  steps: [
    { title: "确定各接法连入的电阻段", work: ["电位器接入电路时，连入电路的是滑片到另一端之间的电阻丝：接 $a$、$b$ 连入滑片左侧弧段；接 $b$、$c$ 连入滑片右侧弧段；接 $a$、$c$ 连入整条电阻弧。"] },
    { title: "由长度变化推电流与亮度变化", work: ["台灯电位器与灯泡串联，电源电压不变。接 $a$、$b$ 时逆时针转动旋钮（图中蓝箭头），滑片向 $a$ 端移动，图中红色电阻丝变短，接入电阻变小，总电阻变小，由 $I=\\dfrac{U}{R}$ 可知电路中的电流变大，灯泡变亮。"], why: "对同一盏灯泡来说，通过灯泡的电流越大，灯泡越亮；电流越小，灯泡越暗。" }
  ],
  options: [
    { key: "A", correct: false, reason: "将接线柱 $a$、$c$ 接入电路时，整段弧形电阻丝全部接入电路，无论怎样转动旋钮，接入电阻都不变，电流不变，灯泡亮度不变。" },
    { key: "B", correct: true, reason: "将接线柱 $a$、$b$ 接入电路，逆时针转动旋钮时滑片靠近 $a$，连入电路的电阻丝变短，电阻变小，电路电流变大，灯泡变亮。" },
    { key: "C", correct: false, reason: "将接线柱 $b$、$c$ 接入电路，逆时针转动旋钮时滑片远离 $c$，滑片与 $c$ 之间的电阻丝变长，电阻变大，电流变小，灯泡应变暗。" },
    { key: "D", correct: false, reason: "将接线柱 $b$、$c$ 接入电路，顺时针转动旋钮时滑片靠近 $c$，连入电路的电阻丝变短，电阻变小，电流变大，灯泡应变亮，不是亮度不变。" }
  ],
  pitfalls: ["一定要把图乙的 $a$、$b$、$c$ 标清再转方向：逆时针是向左下方靠近 $a$，顺时针是向右下方靠近 $c$。"],
  summary: "电位器调亮暗四步走：看接哪两柱 → 圈出接入弧段 → 转旋钮看长短变化 → 阻小流大灯更亮。"
},

"9": {
  keys: [
    { q: "欧姆定律", m: "准确表述：电阻一定时，通过导体的电流与导体两端的电压成正比；电压一定时，通过导体的电流与导体的电阻成反比。", at: [["C", "导体的电阻一定时，通过导体的电流与导体两端的电压成正比"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "欧姆定律及其物理意义", content: "公式 $I=\\dfrac{U}{R}$ 表示导体中的电流由电压 $U$ 和电阻 $R$ 共同决定。变形公式 $R=\\dfrac{U}{I}$ 只用来计算电阻大小，电阻是导体本身的性质，与 $U$ 和 $I$ 无关。" }
  ],
  idea: "紧扣两条原则：第一，电阻是导体自己的性质，不随电压和电流变化；第二，正反比结论必须带上前提（电阻一定或电压一定），且因果不能说反。",
  options: [
    { key: "A", correct: false, reason: "导体的电阻由材料、长度、横截面积和温度决定，不随导体两端的电压和通过导体的电流改变；$R=\\dfrac{U}{I}$ 只是计算电阻的方法，不是决定关系。" },
    { key: "B", correct: false, reason: "由欧姆定律 $I=\\dfrac{U}{R}$ 可知，通过导体的电流与导体两端的电压和导体的电阻都有关。" },
    { key: "C", correct: true, reason: "导体的电阻一定时，通过导体的电流与导体两端的电压成正比，这是欧姆定律的准确表述。" },
    { key: "D", correct: false, reason: "导体的电阻是自身性质，不会与电流成正比或反比；电压一定时，是通过导体的电流与导体的电阻成反比。" }
  ],
  pitfalls: ["看到 $R=\\dfrac{U}{I}$ 就容易错说“电阻与电压成正比、与电流成反比”，要牢记电阻不随电压、电流变化。"],
  summary: "欧姆定律辨析铁律：电流随电压、电阻变，电阻只看材料、长短、粗细和温度。"
},

"10": {
  keys: [
    { q: "用1节干电池时，小灯泡较暗；用2节干电池时，小灯泡较亮", m: "换电池节数改变的是电压，灯泡亮暗反映的是电流大小，现象提示电压变化会影响电流大小。", at: [["idea", "干电池节数从 1 节变成 2 节，电源电压增大"]] },
    { q: "最有探究价值且易于探究", m: "好的科学问题应把“亮暗”换成可测量的“电流”，把单个灯泡推广为“同一导体”，并追问定量的“有什么关系”。", at: [["D", "把亮暗转化为可测量的电流"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "提出可探究的科学问题", content: "由实验现象提出科学问题时，应抓本质物理量（电压、电流）、去掉表面现象（亮暗），优先提“有什么定量关系”，比只问“是否有关”更有探究价值。" }
  ],
  idea: "先翻译实验现象：干电池节数从 1 节变成 2 节，电源电压增大；小灯泡由较暗变较亮，说明通过灯泡的电流增大。进一步探究时，应该用电流表和电压表定量研究同一导体中电流与电压的关系。",
  options: [
    { key: "A", correct: false, reason: "“亮度”只能靠眼睛粗略感受，不容易用仪器直接定量测量，而且只局限于单个灯泡，不如研究电流与电压的关系普遍。" },
    { key: "B", correct: false, reason: "同样停留在不易定量测量的“亮度”表象，而且本实验主动改变的是电池节数（电压），核心应探究电压与电流的关系。" },
    { key: "C", correct: false, reason: "实验现象已经说明电流大小与电压有关，再问“是否有关”只能得到“是”或“否”，探究价值不如追问定量关系高。" },
    { key: "D", correct: true, reason: "把亮暗转化为可测量的电流，把小灯泡推广为同一导体，并追问电流与电压的具体定量关系，既易于用电流表、电压表测量，又最具探究价值。" }
  ],
  pitfalls: ["容易在 C 和 D 之间犹豫：C 只问定性的“是否有关”，D 问定量的“有什么关系”，科学探究优先选定量问题。"],
  summary: "选最佳科学问题看三点：物理量可测量、对象有普遍性、优先问定量关系。"
},

"11": {
  keys: [
    { q: "比较符合实际情况", m: "对照课本中常见用电器的工作电流、铜导线电阻和人体安全电压的标准值逐项判断。", at: [["idea", "与课本里常见的电流、电阻、电压参考值逐一对照"]] },
    { q: "安全电压为36V", src: "选项 D", m: "人体安全电压是不高于 36V，而不是恰好等于 36V。", at: [["D", "对人体的安全电压是不高于 36V"]] }
  ],
  answer: "AC",
  knowledge: [
    { name: "常见电学量的估测", content: "家用电冰箱工作电流约 $1\\,\\text{A}\\sim1.5\\,\\text{A}$，普通壁挂空调约 $5\\,\\text{A}$，教室柜式大空调约 $10\\,\\text{A}$；实验用铜导线电阻极小（远小于 $1\\,\\Omega$）；对人体的安全电压是不高于 $36\\,\\text{V}$。" }
  ],
  idea: "把四个选项里的数值与课本里常见的电流、电阻、电压参考值逐一对照，特别留意安全电压前的“不高于”三个字。",
  options: [
    { key: "A", correct: true, reason: "家用电冰箱正常制冷工作时的电流通常在 $1\\,\\text{A}\\sim1.5\\,\\text{A}$ 左右，估测为 1.5A 比较符合实际。" },
    { key: "B", correct: false, reason: "实验室连接电路用的铜导线电阻极小，通常不到 $0.1\\,\\Omega$，平时计算都忽略不计，远小于 $2\\,\\Omega$。" },
    { key: "C", correct: true, reason: "教室里安装的大制冷量柜式空调工作电流较大，约为 $10\\,\\text{A}$，比较符合实际。" },
    { key: "D", correct: false, reason: "对人体的安全电压是不高于 36V（也就是 $36\\,\\text{V}$ 及以下都安全），不能说“为 36V”。" }
  ],
  pitfalls: ["D 项最容易漏看少了“不高于”三个字：如果写成“安全电压为 36V”，就好像 12V、24V 不安全一样，这是常见错法。"],
  summary: "电学估测熟记几个标杆：冰箱约 1A～1.5A，教室大空调约 10A，导线电阻近乎 0，安全电压不高于 36V。"
},

"12": {
  keys: [
    { q: "用毛皮摩擦过的橡胶棒", src: "选项 A", m: "毛皮摩擦过的橡胶棒带负电，电子从金属球流向金属箔，电流方向与电子移动方向相反。", at: [["A", "电流方向与负电荷定向移动的方向相反"]] },
    { q: "电吹风和电脑", src: "选项 B", m: "家庭电路中各种用电器可以各自开关、互不影响，都是并联。", at: [["B", "各个用电器工作时互不影响"]] },
    { q: "使用不同规格的灯泡", src: "选项 C", m: "用不同规格灯泡多次测量，可以避免两灯电压恰好相等的偶然结论。", at: [["C", "避免实验结论带有偶然性"]] },
    { q: "挂一根铁链与地面相连", src: "选项 D", m: "铁链是导体，能把静电导入大地，防止火花引发危险。", at: [["D", "把油罐车行驶中摩擦产生的静电及时导入大地"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "电流方向的规定", content: "物理学规定正电荷定向移动的方向为电流方向，因此负电荷（自由电子）定向移动的方向与电流方向相反。" },
    { name: "串联实验的普遍性与静电防护", content: "探究串并联电路规律时，需换用不同规格的灯泡多次实验，避免偶然性；油罐车拖铁链是利用导体将静电导入大地。" }
  ],
  idea: "四幅图对应四个独立知识点：图甲考摩擦起电与电流方向，图乙考家庭电路连接方式，图丙考串联电压实验的器材选择，图丁考静电防护，逐图核对即可。",
  options: [
    { key: "A", correct: true, reason: "毛皮摩擦过的橡胶棒带负电（有多余电子）。接触验电器时，负电荷（电子）从金属球经金属杆流向金属箔；电流方向与负电荷定向移动的方向相反，因此电流方向是从金属箔到金属球。" },
    { key: "B", correct: false, reason: "家庭电路中各个用电器工作时互不影响（关闭电吹风不会让电脑停机），电吹风和电脑之间的连接方式是**并联**，不是串联。" },
    { key: "C", correct: true, reason: "探究串联电路电压规律时，若只用相同规格的灯泡，测出的两灯电压总是相等，容易误以为串联电压一定平分；换用不同规格的灯泡多次实验，能避免实验结论带有偶然性，得出普遍规律。" },
    { key: "D", correct: true, reason: "油罐车行驶时油与油罐摩擦会产生大量静电，车尾拖地的铁链是导体，可以把油罐车行驶中摩擦产生的静电及时导入大地，防止产生电火花引发危险。" }
  ],
  pitfalls: ["图甲里学生常把电子流向直接当成电流方向；记住橡胶棒带负电，电流方向一定要反过来指。"],
  summary: "负电荷移动方向与电流方向相反；家庭电路用电器一律并联；探究规律换不同规格器材防偶然。"
},

"13": {
  keys: [
    { q: "含有的热量多", src: "选项 A", m: "热量是热传递过程中传递的能量，只能说“吸收”或“放出”，不能说“含有”。", at: [["A", "热量是过程量"]] },
    { q: "温度降低", src: "选项 B", m: "刀削面质量和状态不变，温度降低时分子热运动变慢，内能减少。", at: [["B", "温度降低，分子无规则运动变慢"]] },
    { q: "沸腾的过程中", src: "选项 C", m: "液体沸腾时要不断吸热，但温度保持在沸点不变。", at: [["C", "汤汁沸腾时持续吸收热量，但温度一直保持在沸点不变"]] },
    { q: "“热”得烫嘴", src: "选项 D", m: "“烫嘴”表示冷热程度高，这里的“热”指的是温度高，不是内能大。", at: [["D", "指的是温度高"]] }
  ],
  answer: "BC",
  knowledge: [
    { name: "温度、内能与热量的区别", content: "温度表示物体冷热程度；内能是物体内部所有分子动能和势能的总和（可以说物体具有内能）；热量是热传递过程中传递的能量，是过程量，只能说吸收或放出热量，绝不说物体“含有”热量。" },
    { name: "液体沸腾的特点", content: "液体沸腾需要达到沸点并继续吸热，沸腾过程中持续吸热但温度保持不变。" }
  ],
  idea: "逐项分辨“温度”“内能”“热量”三个容易混用的词，再核对液体沸腾时的温度特点。",
  options: [
    { key: "A", correct: false, reason: "热量是过程量，只在热传递过程中才有意义，只能说物体吸收或放出热量，不能说刀削面“含有”热量；滚烫的刀削面应说温度高或内能较大。" },
    { key: "B", correct: true, reason: "同一碗刀削面质量和状态不变，温度降低，分子无规则运动变慢，刀削面的内能减少。" },
    { key: "C", correct: true, reason: "汤汁沸腾时持续吸收热量，但温度一直保持在沸点不变。" },
    { key: "D", correct: false, reason: "刀削面“热”得烫嘴，说的是刀削面的冷热程度很高，这里的“热”指的是温度高，不是内能大。" }
  ],
  pitfalls: ["生活里同一个“热”字在不同句子里有不同物理含义：天气热、面条烫嘴指温度高；摩擦生热指内能增加；吸收热量指热量。"],
  summary: "热学概念三不混：热量只能吸和放，不能说含有；烫嘴说的是温度高；沸腾吸热温度不变。"
},

"14": {
  keys: [
    { q: "点燃瓶内酒精后，纸筒即刻飞出", m: "高温高压燃气膨胀推动纸筒，对纸筒做功，燃气的内能转化为纸筒的机械能，燃气自身内能减少。", at: [["C", "瓶内高温燃气膨胀推动纸筒飞出"], ["D", "瓶内气体膨胀对纸筒做功"]] },
    { q: "热值是不变的", src: "选项 A", m: "热值只取决于燃料种类，与质量和是否完全燃烧无关。", at: [["A", "热值是燃料自身的特性"]] },
    { q: "效率可以提高到100%", src: "选项 B", m: "实际装置必然有热量散失和额外消耗，效率一定小于 100%。", at: [["B", "效率一定小于 100%"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "热值的特性与热机效率", content: "热值只与燃料的种类有关，与燃料质量及燃烧是否充分无关；因为存在热量散失和摩擦损耗，任何热机装置的效率都一定小于 $100\\%$。" },
    { name: "做功冲程的能量转化模拟", content: "高温高压燃气膨胀对外做功时，燃气的内能减少，转化为被推动物体的机械能。" }
  ],
  idea: "这个自制教具模拟的就是内燃机的做功冲程：酒精燃烧把化学能转化为内能，燃气推动纸筒飞出把内能转化为机械能。逐项检查热值、效率和做功过程。",
  options: [
    { key: "A", correct: true, reason: "热值是燃料自身的特性，只与燃料的种类有关，与燃烧是否完全无关，所以酒精不完全燃烧时，酒精的热值仍然不变。" },
    { key: "B", correct: false, reason: "即使酒精完全燃烧，仍有一部分热量会散失到矿泉水瓶壁和周围空气中，还会被排出的废气带走，所以该装置的效率一定小于 100%，不可能提高到 100%。" },
    { key: "C", correct: true, reason: "瓶内高温燃气膨胀推动纸筒飞出，纸筒获得了动能，这一过程把燃气的内能转化为纸筒的机械能。" },
    { key: "D", correct: true, reason: "瓶内气体膨胀对纸筒做功，消耗了自身的内能，所以瓶内气体的内能减少、温度降低。" }
  ],
  pitfalls: ["容易误认为“燃烧不完全，热值就变小”；燃烧不完全只是放出的热量少，燃料本身的热值并不变。"],
  summary: "燃气推纸筒类比做功冲程：对外做功内能减、机械能增；热值只看种类，效率永不到 100%。"
},

"15": {
  keys: [
    { q: "行人通过触摸按钮使人行道绿灯亮起", m: "触摸按钮用来控制绿灯所在电路的通断，相当于开关。", at: [["A", "触摸按钮控制人行道绿灯电路的通断"]] },
    { q: "红灯与绿灯交替发光", src: "选项 B", m: "红灯和绿灯独立工作、互不影响，是并联关系。", at: [["B", "红灯亮时绿灯熄灭"]] },
    { q: "太阳能电池板与蓄电池", src: "题图", m: "太阳能电池板把光能转化为电能；给蓄电池充电时蓄电池消耗电能，是用电器。", at: [["C", "太阳能电池板直接把光能转化为电能"], ["D", "蓄电池消耗电能并转化为化学能储存起来"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "电路的基本组成", content: "电源提供电能，用电器消耗电能，开关控制电路通断。蓄电池充电时消耗电能，是用电器；放电供电时提供电能，是电源。" },
    { name: "串并联的判断", content: "各用电器能独立工作、互不影响的连接方式是并联；一个熄灭全部熄灭才是串联。" }
  ],
  idea: "逐个分析红绿灯里四个部件的作用：按钮起控制作用，红灯和绿灯互不影响，太阳能电池板把光能变成电能，充电时的蓄电池在消耗电能。",
  options: [
    { key: "A", correct: true, reason: "行人触摸按钮控制人行道绿灯电路的通断，所以这个按钮相当于电路元件中的开关。" },
    { key: "B", correct: true, reason: "红灯亮时绿灯熄灭，绿灯亮时红灯熄灭，红灯和绿灯能各自独立工作、互不影响，红灯与绿灯是并联的。" },
    { key: "C", correct: false, reason: "阳光照射时，太阳能电池板直接把光能转化为电能，不是转化为化学能；电能再通过充电过程由蓄电池转化为化学能。" },
    { key: "D", correct: true, reason: "太阳能电池板给蓄电池充电时，太阳能电池板是电源，蓄电池消耗电能并转化为化学能储存起来，此时蓄电池是用电器。" }
  ],
  pitfalls: ["蓄电池身份会切换：充电时消耗电能是用电器，晚上给红绿灯供电时提供电能才是电源。"],
  summary: "判断电源和用电器看能量流向：送出电能是电源，吃进电能是用电器。"
},

"16": {
  keys: [
    { q: "作为内能的单位", m: "内能、热量和功的国际单位都是焦耳，为纪念英国科学家焦耳。", at: [[1, "内能的国际单位是焦耳"]] },
    { q: "法国物理学家安培", m: "安培（符号 A）是电流的国际单位。", at: [[2, "安培是电流的国际单位"]] },
    { goal: true, q: "填物理量名称", m: "第二空写物理量“电流”，不要写单位符号“A”或仪器名“电流表”。" }
  ],
  crux: 2,
  answer: "焦耳；电流",
  knowledge: [
    { name: "热学与电学基本单位", content: "能量（包括内能、热量、机械能）和功的国际单位是焦耳（符号 $\\text{J}$）；电流的国际单位是安培（符号 $\\text{A}$）。" }
  ],
  idea: "第一空回忆内能的国际单位对应哪位科学家；第二空看清括号里要求填“物理量名称”，写出以安培作单位的物理量。",
  steps: [
    { title: "填第一空（科学家名字）", work: ["内能的国际单位是焦耳（$\\text{J}$），这是为了纪念英国物理学家焦耳在热学方面的贡献，因此第一空填“焦耳”。"] },
    { title: "填第二空（物理量名称）", work: ["安培是电流的国际单位（符号 $\\text{A}$），题目括号要求填物理量名称，因此第二空填“电流”。"] }
  ],
  pitfalls: ["第二空没看括号要求，容易误填“A”或“电流表”，括号明确要求填物理量名称“电流”。"],
  summary: "熟记常见科学家与物理量单位对应：焦耳对应能量与功，安培对应电流，伏特对应电压，欧姆对应电阻。"
},

"17": {
  keys: [
    { q: "电阻箱", m: "把四个旋钮下方三角形正对的数字分别乘以对应的倍率，再全部相加。", at: [[1, "四个旋钮下方的三角形分别指着"]] },
    { q: "表盘右侧与指针根部标有“Ω”", src: "题图乙", m: "电表表盘上的单位符号代表该电表所测物理量的单位，Ω 是电阻的单位。", at: [[2, "表盘上标出的单位符号是"]] },
    { goal: true, q: "该电表测量的物理量是", m: "问的是物理量名称“电阻”，不要填单位“欧姆”。" }
  ],
  crux: 2,
  end: [1, "$R=3\\times1000\\,\\Omega+2\\times100\\,\\Omega+0\\times10\\,\\Omega+4\\times1\\,\\Omega=3204\\,\\Omega$"],
  answer: "3204；电阻",
  knowledge: [
    { name: "电阻箱的读数", content: "电阻箱的读数等于各旋钮下面小三角形所指数字乘以各自对应倍率之和。" },
    { name: "由表盘单位识别电表测量对象", content: "表盘标“$\\text{A}$”测电流，标“$\\text{V}$”测电压，标“$\\Omega$”（欧姆）测电阻。" }
  ],
  idea: "图甲逐个看四个旋钮正下方小三角形对准的数字并按倍率相加；图乙看表盘上标着的单位符号是什么，再反推对应的物理量。",
  steps: [
    { title: "读图甲电阻箱示数", work: ["图甲中四个旋钮下方的三角形分别指着：$\\times1000$ 档指 $3$，$\\times100$ 档指 $2$，$\\times10$ 档指 $0$，$\\times1$ 档指 $4$。", "$R=3\\times1000\\,\\Omega+2\\times100\\,\\Omega+0\\times10\\,\\Omega+4\\times1\\,\\Omega=3204\\,\\Omega$"] },
    { title: "看图乙表盘单位判断物理量", work: ["图乙表盘上标出的单位符号是 $\\Omega$（欧姆）。欧姆是电阻的单位，因此该电表测量的物理量是电阻。"] }
  ],
  check: "核对每一位：千位 3、百位 2、十位 0、个位 4，合起来就是 $3204\\,\\Omega$，十位的 0 不能漏写。",
  pitfalls: ["电阻箱 $\\times10$ 档指着 0，容易漏读成 324；第二空容易把物理量“电阻”误写成单位“欧姆”或仪器名“欧姆表”。"],
  summary: "电阻箱按“数字×倍率”逐位相加（中间有 0 照写）；陌生电表看表盘单位符号即可认出测什么物理量。"
},

"18": {
  keys: [
    { q: "两灯均正常发光", m: "两只灯泡都要有电流通过，既不能断路，也不能被电表短路。", at: [[1, "两灯都要正常发光，都不能短路或断路"]] },
    { q: "甲与灯 L₂ 同处中间支路，乙跨接在灯 L₂ 两端", src: "题图", m: "电流表当导线、电压表当断路，先从乙入手判断不会短路，再定甲。", at: [[2, "乙接在灯 $\\text{L}_2$ 的左右两端"]] }
  ],
  crux: 2,
  answer: "电流表；电压表",
  knowledge: [
    { name: "电流表与电压表的电路等效", content: "判断电表类型时，把电流表看作一根导线（电阻极小），把电压表看作断路（电阻极大）。电表接入后不能造成电源短路或用电器短路，也不能把用电器断开。" }
  ],
  idea: "先看闭合开关 $\\text{S}$ 后哪盏灯已经接通，再分别假设乙是电流表或电压表，排除会造成短路或断路的方案。",
  figures: [
    {
      svg: figQ18,
      caption: "甲为电流表、乙为电压表时，L₁ 与 L₂ 并联且均正常发光",
      legend: [
        { color: "#e11d48", style: "solid", label: "甲为电流表，与灯 L₂ 串联组成一条支路" },
        { color: "#2563eb", style: "solid", label: "灯 L₁ 所在的另一条支路" },
        { color: "#16a34a", style: "dashed", label: "乙为电压表，相当于断路（测 L₂ 两端电压）" }
      ]
    }
  ],
  steps: [
    { title: "先看灯 L₁ 的通路", work: ["闭合开关 $\\text{S}$ 后，电流从电源正极（左侧长线）出发，沿左侧向下经过灯 $\\text{L}_1$、底边和右侧导线回到电源负极（图中蓝线），灯 $\\text{L}_1$ 已经直接接在电源两端；题目要求两灯都要正常发光，都不能短路或断路。"] },
    { title: "判断电表乙", work: ["乙接在灯 $\\text{L}_2$ 的左右两端（乙下端直连灯 $\\text{L}_2$ 右侧导线）。如果乙是电流表（相当于导线），会把灯 $\\text{L}_2$ 局部短路，甚至当甲也是电流表时会造成电源短路；因此乙只能是**电压表**（相当于断路，图中绿虚线）。"] },
    { title: "判断电表甲", work: ["乙是电压表（相当于断路）后，电流要想进入灯 $\\text{L}_2$，必须从左侧节点经甲流向灯 $\\text{L}_2$（图中红线）。若甲是电压表，灯 $\\text{L}_2$ 就断路不亮了；因此甲只能是**电流表**。"], why: "此时甲（电流表）与灯 $\\text{L}_2$ 串联，再与灯 $\\text{L}_1$ 并联，两灯均正常发光。" }
  ],
  pitfalls: ["没有把甲和乙结合起来检查电源短路：若直接猜“甲是电流表、乙也是电流表”，电流会经甲和乙直接连通电源正负极，烧坏电源和电表。"],
  summary: "填电表类型用假设法：电流表当导线、电压表当断路，满足“无短路、无断路、两灯都亮”即为正解。"
},

"19": {
  keys: [
    { q: "棉被被晒的热乎乎的", m: "太阳通过热辐射把能量传给棉被，使棉被温度升高、内能增大，属于热传递。", at: [[1, "吸收热量，温度升高、内能增大"]] },
    { q: "能量发生了", m: "做功改变内能的实质是能量转化，热传递改变内能的实质是能量转移。", at: [[2, "能量的形式没有改变，只是能量从太阳转移到了棉被"]] }
  ],
  crux: 2,
  answer: "热传递；转移",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "做功和热传递都能改变物体的内能。做功的实质是其他形式的能与内能之间的**转化**；热传递的实质是内能从高温物体向低温物体的**转移**。" }
  ],
  idea: "先分辨太阳晒棉被是做功还是热传递，再回忆该方式对应的能量变化是“转移”还是“转化”。",
  steps: [
    { title: "判断改变内能的方式", work: ["棉被放在太阳下晒，没有发生摩擦或压缩等做功过程，而是吸收热量，温度升高、内能增大，说明**热传递**可以改变物体的内能。"] },
    { title: "判断能量的变化本质", work: ["热传递过程中，能量的形式没有改变，只是能量从太阳转移到了棉被上，这是能量发生了**转移**。"] }
  ],
  pitfalls: ["第二空容易错填“转化”。记住：做功对应能量“转化”，热传递对应能量“转移”。"],
  summary: "晒太阳、烤火、泡热水都是热传递，本质是能量的转移。"
},

"20": {
  keys: [
    { q: "需先盖上洗衣机盖（闭合开关S₁），再按下启动键（闭合开关S₂），电动机才开始工作", m: "两个开关必须同时闭合，电动机才工作，说明 S₁ 与 S₂ 相互制约。", at: [[1, "两个开关必须同时闭合"]] },
    { q: "如果不盖上洗衣机盖，电动机无法启动", m: "只要断开任一开关电路就断开，说明 S₁、S₂ 与电动机 M 串联在同一条路上。", at: [[2, "串联接入电源两端"]] },
    { goal: true, q: "设计该洗衣机的电路图", m: "把开关 S₁、S₂ 和电动机 M 串联起来，接到原图 220V 电源两端。" }
  ],
  crux: 1,
  answer: "将开关 S₁、开关 S₂ 与电动机 M 串联后接入电源两端（详见参考作图）",
  knowledge: [
    { name: "由控制要求设计串联开关电路", content: "多个开关必须同时闭合、用电器才工作，断开任意一个开关用电器就停止工作时，这些开关应与用电器串联在同一条电路中。" }
  ],
  idea: "判断两个开关之间的连接关系：只有都闭合才工作，缺一不可，说明两个开关串联，再与电动机 $\\text{M}$ 一起串联接到 220V 电源两端。",
  figures: [
    {
      svg: figQ20,
      caption: "开关 S₁、S₂ 与电动机 M 串联接入 220V 电源两端",
      legend: [
        { color: "#e11d48", style: "solid", label: "串联接入的开关 S₁、开关 S₂ 与电动机 M" }
      ]
    }
  ],
  steps: [
    { title: "判断 S₁、S₂ 的关系", work: ["只有盖上机盖（闭合 $\\text{S}_1$）并按下启动键（闭合 $\\text{S}_2$），两个开关必须同时闭合，电动机才工作；只要有一个开关断开，电动机就不能启动，说明 $\\text{S}_1$ 与 $\\text{S}_2$ 串联。"] },
    { title: "画出规范电路图", work: ["从原图 220V 电源左端引出导线，依次将开关 $\\text{S}_1$、开关 $\\text{S}_2$、电动机 $\\text{M}$（圆圈内写字母 $\\text{M}$）串联接入电源两端，导线横平竖直、拐角不画元件。"] }
  ],
  check: "逐种情况核对：只闭合 $\\text{S}_1$ 时 $\\text{S}_2$ 断开，电动机不转；只闭合 $\\text{S}_2$ 时 $\\text{S}_1$ 断开，电动机不转；同时闭合 $\\text{S}_1$ 和 $\\text{S}_2$，电路接通，电动机启动。",
  scoring: ["参考分法（共 3 分）：S₁、S₂ 与 M 串联正确得 2 分；电路符号规范（电动机画圆圈内标 M、标出 S₁ 和 S₂、导线连接紧密无缺口）得 1 分。"],
  pitfalls: ["把 S₁ 和 S₂ 画成并联。如果并联，不盖机盖只按启动键 S₂ 电动机也会转，会造成安全隐患。", "忘记在元件旁标注 S₁、S₂、M，或把电动机符号画成了灯泡符号。"],
  summary: "电路设计口诀：全闭才通开关串，任闭就通开关并。"
},

"21": {
  keys: [
    { q: "密码识别成功时仅S₁闭合，灯L发光，照亮人脸进行识别，但不开锁", m: "只闭合 S₁ 时灯 L 单独工作而电动机 M 不工作，说明 L 与 M 并联，且 S₁ 控制灯 L。", at: [[1, "灯 $\\text{L}$ 可以单独发光"]] },
    { q: "人脸识别成功后S₂才会闭合，电动机M工作，开锁成功", m: "S₂ 只控制电动机 M，应在 M 所在支路；S₁ 接在干路，确保密码未通过时整个电路断开。", at: [[2, "开关 $\\text{S}_2$ 接在电动机 $\\text{M}$ 所在支路上"]] },
    { goal: true, q: "画出该电路图", m: "画出电源、干路开关 S₁，以及灯 L 支路和（S₂ 与 M 串联）支路。" }
  ],
  crux: 2,
  answer: "将灯 L 与电动机 M 并联，开关 S₁ 接在干路上，开关 S₂ 接在电动机 M 所在支路上，再与电源组成电路（详见参考作图）",
  knowledge: [
    { name: "并联电路中干路开关与支路开关的作用", content: "干路开关控制整个电路的所有支路；支路开关只控制自己所在的那一条支路。" }
  ],
  idea: "先定灯 $\\text{L}$ 和电动机 $\\text{M}$ 是串联还是并联，再确定总开关 $\\text{S}_1$ 和支路开关 $\\text{S}_2$ 各自放在哪条路上。",
  figures: [
    {
      svg: figQ21,
      caption: "开关 S₁ 接在干路，灯 L 与“S₂ 和 M 串联的支路”并联",
      legend: [
        { color: "#2563eb", style: "solid", label: "灯 L 所在支路（仅闭合 S₁ 时灯亮）" },
        { color: "#e11d48", style: "solid", label: "S₂ 与电动机 M 串联的支路（再闭合 S₂ 才开锁）" }
      ]
    }
  ],
  steps: [
    { title: "判断灯 L 与电动机 M 的连接方式", work: ["仅闭合 $\\text{S}_1$ 时灯 $\\text{L}$ 可以单独发光，而电动机 $\\text{M}$ 不工作，说明灯 $\\text{L}$ 和电动机 $\\text{M}$ 互不影响，灯 $\\text{L}$ 与电动机 $\\text{M}$ 应**并联**。"] },
    { title: "确定开关 S₁ 和 S₂ 的位置", work: ["必须先通过密码识别（闭合 $\\text{S}_1$）才能亮灯并继续人脸识别开锁，说明开关 $\\text{S}_1$ 应接在**干路**上控制整个电路；人脸识别成功后再闭合 $\\text{S}_2$ 才让电动机工作，说明开关 $\\text{S}_2$ 接在电动机 $\\text{M}$ 所在支路上。"], why: "若把 $\\text{S}_1$ 只放进灯 $\\text{L}$ 支路，那么不输密码直接闭合 $\\text{S}_2$ 就能开锁，违背“密码+人脸”两次识别的要求。" },
    { title: "画出规范电路图", work: ["在干路上画出电源和开关 $\\text{S}_1$，再分出两条并联支路：一条放灯 $\\text{L}$（蓝线），另一条串联开关 $\\text{S}_2$ 和电动机 $\\text{M}$（红线），分支点画实心节点。"] }
  ],
  check: "逐种情况核对：$\\text{S}_1$ 断开时无论 $\\text{S}_2$ 怎样，灯不亮、电机不转；仅闭合 $\\text{S}_1$ 时灯亮、电机不转；$\\text{S}_1$ 和 $\\text{S}_2$ 都闭合时灯亮且电机工作开锁。",
  scoring: ["参考分法（共 3 分）：灯 L 与电动机 M 并联得 1 分；S₁ 接在干路且 S₂ 接在 M 支路得 1 分；元件符号规范、标齐字母并画实心节点得 1 分。"],
  pitfalls: ["把开关 S₁ 画在灯 L 支路上，会导致即使密码未通过（S₁ 断开），只要 S₂ 闭合电动机也能开锁，达不到双重验证的效果。", "两条支路相交连接处忘记画实心黑点。"],
  summary: "一个用电器先工作、另一个再叠加工作：两用电器并联，先闭开关放干路，后闭开关放后工作用电器的支路。"
},

"22": {
  keys: [
    { q: "初温为20℃、质量为4kg的水", m: "已知水的初温 $t_0=20\\,^\\circ\\text{C}$ 和质量 $m_{\\text{水}}=4\\,\\text{kg}$。", at: [[2, "初温 $t_0=20\\,^\\circ\\text{C}$"]] },
    { q: "0.2kg的煤炭", m: "已知煤炭质量 $m_{\\text{煤}}=0.2\\,\\text{kg}$，乘煤炭热值即得完全燃烧放热。", at: [[1, "煤炭质量 $m_{\\text{煤}}=0.2\\,\\text{kg}$"]] },
    { q: "煤炭的热值为3.2×10⁷J/kg", m: "已知 $q_{\\text{煤}}=3.2\\times10^7\\,\\text{J/kg}$，代入 $Q_{\\text{放}}=m_{\\text{煤}}q_{\\text{煤}}$ 求放热。", at: [[1, "热值 $q_{\\text{煤}}=3.2\\times10^7\\,\\text{J/kg}$"]] },
    { q: "当地气压为标准大气压", m: "标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$，所以“烧开”意味着末温 $t=100\\,^\\circ\\text{C}$。", at: [[2, "末温 $t=100\\,^\\circ\\text{C}$"]] },
    { goal: true, q: "热效率", m: "用第（2）问的水吸收热量除以第（1）问的煤炭放出热量，再化为百分数。" }
  ],
  crux: 2,
  end: [3, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{1.344\\times10^6\\,\\text{J}}{6.4\\times10^6\\,\\text{J}}\\times100\\%=21\\%$"],
  answer: "（1）$6.4\\times10^6\\,\\text{J}$；（2）$1.344\\times10^6\\,\\text{J}$；（3）$21\\%$",
  knowledge: [
    { name: "燃料放热与物体吸热公式", content: "固体或液体燃料完全燃烧放热 $Q_{\\text{放}}=mq$；物体升温吸热 $Q_{\\text{吸}}=cm(t-t_0)$，其中 $t_0$ 是初温，$t$ 是末温。" },
    { name: "烧水的热效率", content: "热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$，表示水吸收的有效热量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "三问环环相扣：先由煤炭质量和热值算总放热 $Q_{\\text{放}}$，再抓“标准大气压下烧开”确定水的末温是 $100\\,^\\circ\\text{C}$ 算出水吸热 $Q_{\\text{吸}}$，最后相除得热效率。",
  steps: [
    {
      title: "第（1）问：求 0.2kg 煤炭完全燃烧放出的热量",
      work: [
        "已知煤炭质量 $m_{\\text{煤}}=0.2\\,\\text{kg}$，热值 $q_{\\text{煤}}=3.2\\times10^7\\,\\text{J/kg}$，由燃料完全燃烧放热公式得：",
        "$Q_{\\text{放}}=m_{\\text{煤}}q_{\\text{煤}}=0.2\\,\\text{kg}\\times3.2\\times10^7\\,\\text{J/kg}=6.4\\times10^6\\,\\text{J}$"
      ],
      why: "质量单位是 $\\text{kg}$，热值单位是 $\\text{J/kg}$，单位已统一，直接相乘即得焦耳。"
    },
    {
      title: "第（2）问：求水烧开时吸收的热量",
      work: [
        "标准大气压下水的沸点为 $100\\,^\\circ\\text{C}$，即水烧开时的末温 $t=100\\,^\\circ\\text{C}$；水的初温 $t_0=20\\,^\\circ\\text{C}$，质量 $m_{\\text{水}}=4\\,\\text{kg}$，比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$：",
        "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}(t-t_0)=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times4\\,\\text{kg}\\times(100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=1.344\\times10^6\\,\\text{J}$"
      ],
      why: "公式里要代入升高的温度 $\\Delta t=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$，不是直接代 $100\\,^\\circ\\text{C}$ 或 $20\\,^\\circ\\text{C}$。"
    },
    {
      title: "第（3）问：求煤炭烧水的热效率",
      work: [
        "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{1.344\\times10^6\\,\\text{J}}{6.4\\times10^6\\,\\text{J}}\\times100\\%=21\\%$",
        "答：（1）0.2kg 煤炭完全燃烧放出的热量为 $6.4\\times10^6\\,\\text{J}$；（2）水烧开时吸收的热量为 $1.344\\times10^6\\,\\text{J}$；（3）小明家用煤炭烧水的热效率为 $21\\%$。"
      ],
      why: "水吸收的热量是有效利用的能量，煤炭完全燃烧放出的热量是总能量。"
    }
  ],
  check: "验算：$6.4\\times10^6\\,\\text{J}\\times21\\%=1.344\\times10^6\\,\\text{J}$，正好等于水吸收的热量，且效率 $21\\%<100\\%$，大小合理。",
  scoring: ["参考分法（共 6 分）：第（1）问公式 1 分、代入与结果 $6.4\\times10^6\\,\\text{J}$ 得 1 分；第（2）问写出 $t=100\\,^\\circ\\text{C}$ 及公式 1 分、代入与结果 $1.344\\times10^6\\,\\text{J}$ 得 1 分；第（3）问公式 1 分、代入与结果 $21\\%$ 得 1 分。"],
  pitfalls: ["把水的质量 4kg 和煤炭的质量 0.2kg 代混：算放热用煤的质量 0.2kg，算吸热用水的质量 4kg。", "算温差时漏减初温 20℃，错把末温 100℃ 当成升高温度代入。"],
  summary: "烧水效率题三步曲：$Q_{\\text{放}}=mq$ 算总热，$Q_{\\text{吸}}=cm(t-t_0)$ 算有用热（烧开即 $100\\,^\\circ\\text{C}$），水吸热除以煤放热得热效率。"
},

"23": {
  keys: [
    { q: "电阻R₂阻值为10Ω", m: "已知 $R_2=10\\,\\Omega$，再读出通过 $R_2$ 的电流就能求 $U_2$。", at: [[2, "已知 $R_2=10\\,\\Omega$"]] },
    { q: "电流表A₁、A₂的指针位置均如图乙所示", m: "指针指在表盘正中央，0～3A 量程读 1.5A，0～0.6A 量程读 0.3A。", at: [[1, "图乙指针正指表盘中央"]] },
    { q: "R₁ 与 R₂ 并联，A₁ 在干路上，A₂ 与 R₂ 串联", src: "题图甲", m: "并联电路干路电流大于支路电流，所以 A₁ 用大量程 1.5A，A₂ 用小量程 0.3A。", at: [[1, "干路电流大于支路电流"]] },
    { goal: true, q: "通过电阻R₁的电流", m: "用干路电流减去通过 R₂ 的电流。" }
  ],
  crux: 1,
  end: [3, "$I_1=I-I_2=1.5\\,\\text{A}-0.3\\,\\text{A}=1.2\\,\\text{A}$"],
  answer: "（1）$3\\,\\text{V}$；（2）$1.2\\,\\text{A}$",
  knowledge: [
    { name: "并联电路的电流与电压规律", content: "并联电路中，干路电流等于各支路电流之和（$I=I_1+I_2$），因此干路电流一定大于任一支路电流；各支路两端的电压都相等。" },
    { name: "欧姆定律求电压", content: "由 $I=\\dfrac{U}{R}$ 变形得 $U=IR$，用同一段电阻的电流和阻值相乘即得该电阻两端的电压。" }
  ],
  idea: "先看图甲确认电路是并联、明确 $\\text{A}_1$ 测干路电流、$\\text{A}_2$ 测 $R_2$ 支路电流，从而定出图乙两个量程的读数；再求 $U_2$ 和 $I_1$。",
  figures: [
    {
      svg: figQ23,
      caption: "R₁ 与 R₂ 并联，干路电流表 A₁ 选大量程读 1.5A，支路电流表 A₂ 选小量程读 0.3A",
      legend: [
        { color: "#e11d48", style: "solid", label: "电阻 R₁ 支路（电流 I₁ = 1.2A）" },
        { color: "#2563eb", style: "solid", label: "电阻 R₂ 支路（电流表 A₂ 测得 I₂ = 0.3A）" }
      ]
    }
  ],
  steps: [
    {
      title: "识别电路并读出两块电流表示数",
      work: [
        "由图甲可知，闭合开关 $\\text{S}$ 后，电流从电源正极（左侧长线）经干路电流表 $\\text{A}_1$ 分成两条支路，分别通过 $R_1$（红线）和 $\\text{A}_2$、$R_2$（蓝线），所以 $R_1$ 与 $R_2$ 并联，$\\text{A}_1$ 测干路总电流 $I$，$\\text{A}_2$ 测通过 $R_2$ 的支路电流 $I_2$。",
        "并联电路干路电流大于支路电流（$I>I_2$），而两表指针位置相同，说明 $\\text{A}_1$ 选 $0\\sim3\\,\\text{A}$ 大量程、$\\text{A}_2$ 选 $0\\sim0.6\\,\\text{A}$ 小量程。",
        "图乙指针正指表盘中央：上排（每小格 $0.1\\,\\text{A}$）为 $1\\,\\text{A}$ 右边第 5 小格，读出 $I=1.5\\,\\text{A}$；下排（每小格 $0.02\\,\\text{A}$）为 $0.2\\,\\text{A}$ 右边第 5 小格，读出 $I_2=0.3\\,\\text{A}$。"
      ],
      why: "电流表大、小量程的读数正好是 5 倍关系，同一指针位置对应 $1.5\\,\\text{A}$ 和 $0.3\\,\\text{A}$。"
    },
    {
      title: "第（1）问：求电阻 R₂ 两端的电压",
      work: [
        "已知 $R_2=10\\,\\Omega$、$I_2=0.3\\,\\text{A}$，由 $I=\\dfrac{U}{R}$ 变形得：",
        "$U_2=I_2R_2=0.3\\,\\text{A}\\times10\\,\\Omega=3\\,\\text{V}$"
      ],
      why: "求 $R_2$ 两端电压必须代入通过 $R_2$ 的支路电流 $I_2=0.3\\,\\text{A}$，不能代入干路电流 $1.5\\,\\text{A}$。"
    },
    {
      title: "第（2）问：求通过电阻 R₁ 的电流",
      work: [
        "由并联电路电流规律 $I=I_1+I_2$ 得：",
        "$I_1=I-I_2=1.5\\,\\text{A}-0.3\\,\\text{A}=1.2\\,\\text{A}$",
        "答：（1）电阻 $R_2$ 两端的电压为 $3\\,\\text{V}$；（2）通过电阻 $R_1$ 的电流为 $1.2\\,\\text{A}$。"
      ]
    }
  ],
  check: "验算：两支路电流之和 $I_1+I_2=1.2\\,\\text{A}+0.3\\,\\text{A}=1.5\\,\\text{A}$，等于干路电流表 $\\text{A}_1$ 的示数；反算 $I_2=\\dfrac{3\\,\\text{V}}{10\\,\\Omega}=0.3\\,\\text{A}$，与 $\\text{A}_2$ 读数一致。",
  scoring: ["参考分法（共 6 分）：正确判断量程并读出 $I=1.5\\,\\text{A}$、$I_2=0.3\\,\\text{A}$ 得 2 分；第（1）问写出 $U_2=I_2R_2$ 并算出 $3\\,\\text{V}$ 得 2 分；第（2）问写出 $I_1=I-I_2$ 并算出 $1.2\\,\\text{A}$ 得 2 分。"],
  pitfalls: ["算 $U_2$ 时误把干路电流 $1.5\\,\\text{A}$ 代进 $I_2R_2$，得到错误的 $15\\,\\text{V}$。", "没看清 $\\text{A}_1$ 和 $\\text{A}_2$ 谁在干路，把两块表的量程读反。"],
  summary: "并联双电流表指针位置相同时：干路表读大量程，支路表读小量程，两表读数之差就是另一条支路电流。"
},

"24": {
  keys: [
    { q: "电源电压恒为3V", m: "总电压 $U=3\\,\\text{V}$，减去 $R_0$ 两端的电压就是 $R_{\\text{p}}$ 两端的电压。", at: [[2, "电源电压 $U=3\\,\\text{V}$"]] },
    { q: "阻值恒定为50Ω", m: "已知报警器阻值 $R_0=50\\,\\Omega$，结合 $U_0$ 即可用欧姆定律求电流。", at: [[1, "$R_0=50\\,\\Omega$"]] },
    { q: "R₀两端的电压为2V", m: "已知 $U_0=2\\,\\text{V}$，用 $U_0$ 除以 $R_0$ 就是通过 $R_0$ 的电流。", at: [[1, "$U_0=2\\,\\text{V}$"]] },
    { q: "Rₚ 与 R₀ 串联，电压表测 R₀ 两端电压", src: "题图", m: "串联电路电流处处相等，总电压等于两个电阻两端电压之和。", at: [[1, "串联电路电流处处相等"]] },
    { goal: true, q: "此时Rₚ的阻值", m: "用 $R_{\\text{p}}$ 两端电压除以串联电流。" }
  ],
  crux: 2,
  end: [3, "$R_{\\text{p}}=\\dfrac{U_{\\text{p}}}{I}=\\dfrac{1\\,\\text{V}}{0.04\\,\\text{A}}=25\\,\\Omega$"],
  answer: "（1）$0.04\\,\\text{A}$；（2）$25\\,\\Omega$",
  knowledge: [
    { name: "串联电路的电流和电压规律", content: "串联电路中，电流处处相等（$I=I_{\\text{p}}=I_0$）；电源总电压等于各部分电路两端电压之和（$U=U_{\\text{p}}+U_0$）。" },
    { name: "欧姆定律及其变形", content: "求电流用 $I=\\dfrac{U}{R}$，求电阻用 $R=\\dfrac{U}{I}$，代入时电压、电流、电阻必须对应同一段电路。" }
  ],
  idea: "先从图确认 $R_{\\text{p}}$ 与 $R_0$ 串联；第（1）问对 $R_0$ 用欧姆定律算出电流，也就是整个串联电路的电流；第（2）问先用串联分压算出 $R_{\\text{p}}$ 两端的电压，再除以电流求阻值。",
  figures: [
    {
      svg: figQ24,
      caption: "Rₚ 与 R₀ 串联，电源电压 3V 分成 U₀ = 2V 和 Uₚ = 1V，串联电流均为 0.04A",
      legend: [
        { color: "#e11d48", style: "solid", label: "串联电路的电流方向（I = 0.04A）" },
        { color: "#2563eb", style: "solid", label: "电压表测 R₀ 电压 U₀ = 2V，其余 1V 在 Rₚ 两端" }
      ]
    }
  ],
  steps: [
    {
      title: "第（1）问：求此时电路中的电流",
      work: [
        "由题图可知，传感器 $R_{\\text{p}}$ 与报警器 $R_0$ 串联，电压表测 $R_0$ 两端的电压。已知 $U_0=2\\,\\text{V}$、$R_0=50\\,\\Omega$，由欧姆定律得通过 $R_0$ 的电流：",
        "$I_0=\\dfrac{U_0}{R_0}=\\dfrac{2\\,\\text{V}}{50\\,\\Omega}=0.04\\,\\text{A}$",
        "因为串联电路电流处处相等，所以此时电路中的电流 $I=I_{\\text{p}}=I_0=0.04\\,\\text{A}$。"
      ],
      why: "只有报警器 $R_0$ 同时知道电压和电阻，因此先从 $R_0$ 入手求电流。"
    },
    {
      title: "第（2）问第一步：求传感器 Rₚ 两端的电压",
      work: [
        "已知电源电压 $U=3\\,\\text{V}$、$U_0=2\\,\\text{V}$，由串联电路电压规律 $U=U_{\\text{p}}+U_0$ 得：",
        "$U_{\\text{p}}=U-U_0=3\\,\\text{V}-2\\,\\text{V}=1\\,\\text{V}$"
      ]
    },
    {
      title: "第（2）问第二步：求此时传感器 Rₚ 的阻值",
      work: [
        "由欧姆定律变形公式 $R=\\dfrac{U}{I}$ 得：",
        "$R_{\\text{p}}=\\dfrac{U_{\\text{p}}}{I}=\\dfrac{1\\,\\text{V}}{0.04\\,\\text{A}}=25\\,\\Omega$",
        "答：（1）此时电路中的电流为 $0.04\\,\\text{A}$；（2）此时 $R_{\\text{p}}$ 的阻值为 $25\\,\\Omega$。"
      ],
      why: "通过 $R_{\\text{p}}$ 的电流等于串联电路电流 $0.04\\,\\text{A}$，电压必须用 $R_{\\text{p}}$ 自己的电压 $1\\,\\text{V}$。"
    }
  ],
  check: "验算：先算电路总电阻 $R_{\\text{总}}=\\dfrac{U}{I}=\\dfrac{3\\,\\text{V}}{0.04\\,\\text{A}}=75\\,\\Omega$，再减去 $R_0$ 得 $R_{\\text{p}}=75\\,\\Omega-50\\,\\Omega=25\\,\\Omega$，结果一致。",
  scoring: ["参考分法（共 6 分）：第（1）问写出 $I=\\dfrac{U_0}{R_0}$ 得 1 分、代入并算出 $0.04\\,\\text{A}$ 得 2 分；第（2）问算出 $U_{\\text{p}}=1\\,\\text{V}$ 得 1 分、写出 $R_{\\text{p}}=\\dfrac{U_{\\text{p}}}{I}$ 并算出 $25\\,\\Omega$ 得 2 分。"],
  pitfalls: ["求第（1）问电流时误把电源电压 3V 除以 50Ω，算出 0.06A；3V 是总电压，不是 $R_0$ 单独两端的电压。", "求第（2）问 $R_{\\text{p}}$ 时误把 3V 或 2V 代成 $U_{\\text{p}}$，必须先相减算出 $U_{\\text{p}}=1\\,\\text{V}$。"],
  summary: "串联电路计算紧抓“找同一电阻的 U、R 算 I”，再用总电压减已知分压求另一电阻的电压和阻值。"
},

"25": {
  keys: [
    { q: "不同物质吸热能力", m: "必须控制水和食用油的质量相等，并测量加热时间来比较吸热多少。", at: [[1, "控制水和食用油的质量相等"]] },
    { q: "火焰大小相同的酒精灯", m: "相同时间内放出的热量相同，因此可以用加热时间长短反映液体吸热多少。", at: [[3, "相同时间内放出的热量相同"]] },
    { q: "固定放置陶土网的铁圈", m: "组装器材要自下而上，先点燃酒精灯看清外焰高度，才能把铁圈定在合适位置。", at: [[2, "用酒精灯的外焰加热"]] }
  ],
  crux: 3,
  answer: "（1）停表；托盘天平；（2）需要；（3）加热时间长短",
  knowledge: [
    { name: "比较不同物质吸热能力的控制变量法与转换法", content: "控制变量法：保证水和食用油的质量相等、初温相同、加热热源相同。转换法：液体吸收的热量无法直接测量，用相同热源的**加热时间长短**来反映吸收热量的多少。" }
  ],
  idea: "逐问对应实验器材、组装顺序和测量方法：缺什么物理量的测量工具就补什么；自下而上组装要对准外焰；相同热源用加热时间反映吸热多少。",
  steps: [
    {
      title: "第（1）问：补齐缺少的测量工具",
      work: [
        "实验要比较水和食用油的吸热能力，需要用控制变量法控制水和食用油的质量相等，因此需要测质量的**托盘天平**；",
        "实验需要通过加热时间来比较液体吸收热量的多少，因此还需要测时间的**停表**。"
      ],
      why: "题干已经给出了温度计（测温度），还差测质量和测时间的两种测量工具。"
    },
    {
      title: "第（2）问：固定铁圈时是否需要点燃酒精灯",
      work: [
        "加热烧杯时要用酒精灯的外焰加热（外焰温度最高）。如果不点燃酒精灯，就看不清外焰的高度，所以固定放置陶土网的铁圈时**需要**点燃酒精灯。"
      ],
      why: "实验装置按自下而上的顺序组装，先定酒精灯与铁圈高度，再挂上方温度计。"
    },
    {
      title: "第（3）问：怎样比较液体吸热多少",
      work: [
        "使用火焰大小相同的酒精灯加热，相同时间内放出的热量相同，两种液体在相同时间内吸收的热量也相同；因此可以根据**加热时间长短**来比较液体吸收热量的多少。"
      ],
      why: "把看不见的“吸收热量多少”转换成容易测量的“加热时间长短”，这是转换法。"
    }
  ],
  scoring: ["参考分法（共 6 分）：第（1）问每空 1.5 分（停表/秒表、托盘天平/天平）；第（2）问 1.5 分；第（3）问 1.5 分。"],
  pitfalls: ["第（1）问容易漏掉停表或写成量筒。注意控制的是“质量相等”不是“体积相等”，因为水和食用油密度不同，同体积质量不等。", "第（3）问容易误写成“温度计示数变化”，温度变化反映的是吸热本领（升温快慢），吸热多少只看加热时间长短。"],
  summary: "比较吸热能力实验牢记三件套：天平控质量，停表计时间，外焰自下而上装。"
},

"26": {
  keys: [
    { q: "在闭合开关前", m: "开关还没闭合、电路里没有电流，指针偏离零刻度线说明电流表未调零。", at: [[1, "闭合开关前电路中还没有电流"]] },
    { q: "移动一根导线就可以测量C处的电流", m: "图甲中 C 点在灯 L₂ 支路上，改接后应只让灯 L₂ 的电流通过电流表。", at: [[2, "只让灯 $\\text{L}_2$ 的电流通过电流表"]] },
    { q: "图丙中 L₁ 和 L₂ 右端都接在电流表“−”接线柱上", src: "题图丙", m: "把 L₁ 右端连向“−”接线柱的导线拆下，改接到“0.6”接线柱，L₁ 就绕开了电流表。", at: [[2, "改接到电流表“0.6”接线柱"]] },
    { q: "为了尽快得出实验结论", m: "只有一组数据会有偶然性；全班多个小组都在做实验，最快的做法是收集其他小组数据一起分析。", at: [[3, "收集其他小组的实验数据"]] }
  ],
  crux: 2,
  answer: "（1）电流表未调零；（2）在连接 L₁ 右接线柱与电流表“−”接线柱的导线上画“×”，将该导线改接至电流表“0.6”接线柱（详见参考作图）；（3）收集其他小组数据，总结规律",
  knowledge: [
    { name: "电流表的调零与支路接入", content: "使用前指针不在零刻度线处要调零；测哪条支路电流，电流表就必须只与那条支路的用电器串联，并保证电流从正接线柱流入、负接线柱流出。" },
    { name: "并联电路电流规律的普遍性", content: "并联电路干路电流等于各支路电流之和（$I_A=I_B+I_C$）。探究规律不能只凭一次数据下结论，需收集多组不同规格灯泡的数据消除偶然性。" }
  ],
  idea: "第（1）问紧抓“闭合开关前”四个字区分未调零与接反；第（2）问对照图甲找 C 点位置，把 $\\text{L}_1$ 从电流表后面挪到电流表前面；第（3）问看清题干里的“某班”和“尽快”，采用共享全班多组数据的办法。",
  figures: [
    {
      svg: figQ26,
      caption: "拆除红虚线（画“×”），改接蓝实线后，电流表只与灯 L₂ 串联，测量 C 点电流",
      legend: [
        { color: "#e11d48", style: "dashed", label: "原图画“×”拆除的导线（L₁ 右端接电流表“−”）" },
        { color: "#2563eb", style: "solid", label: "改接后的导线（L₁ 右端改接电流表“0.6”）" }
      ]
    }
  ],
  steps: [
    {
      title: "第（1）问：分析闭合开关前指针偏左的原因",
      work: [
        "图乙中电流表指针指在零刻度线左侧，而且题目明确说明是在**闭合开关前**。闭合开关前电路中还没有电流，指针却不指零，说明**电流表未调零**。"
      ],
      why: "如果是电流表正负接线柱接反了，只有在闭合开关、电路通电后指针才会反向偏转。"
    },
    {
      title: "第（2）问：移动一根导线改测 C 处电流",
      work: [
        "先看图丙原电路：电源正极接电流表“0.6”接线柱，灯 $\\text{L}_1$ 和灯 $\\text{L}_2$ 的右接线柱都接在电流表“−”接线柱上，因此两灯电流汇合在电流表里，此时测的是干路 $A$ 点电流。",
        "对照图甲，$C$ 点在灯 $\\text{L}_2$ 所在支路上，改线后要只让灯 $\\text{L}_2$ 的电流通过电流表，而让灯 $\\text{L}_1$ 的电流不经过电流表。",
        "在连接灯 $\\text{L}_1$ 右接线柱与电流表“−”接线柱的导线上画“×”（图中红虚线），把该导线改接到电流表“0.6”接线柱（图中蓝实线）。"
      ],
      why: "改接后，电流从电源正极到达电流表“0.6”接线柱处就分成了两路：一路直接经蓝线流向灯 $\\text{L}_1$，不经过电流表；另一路从“0.6”流入电流表、从“−”流出再经灯 $\\text{L}_2$，电流表准确测出 $C$ 处电流且正负接线柱方向正确。"
    },
    {
      title: "第（3）问：怎样尽快得出普遍结论",
      work: [
        "题干表格中只有第一次测量的一组数据（$I_B+I_C=0.32\\,\\text{A}+0.24\\,\\text{A}=0.56\\,\\text{A}=I_A$），只凭一组数据结论具有偶然性。",
        "因为题目交代是全班一起实验，且要求“尽快”得出结论，所以不需要自己再反复拆换灯泡，他们组应该**收集其他小组的实验数据，总结规律**。"
      ]
    }
  ],
  scoring: ["参考分法（共 5 分）：第（1）问 1 分；第（2）问画“×”正确得 1 分、改接新导线正确得 2 分；第（3）问 1 分。"],
  pitfalls: ["第（1）问忽略“闭合开关前”，错答成“电流表正负接线柱接反了”。", "第（2）问不小心拆错灯 $\\text{L}_2$ 的线，改接后测出的是 $B$ 点灯 $\\text{L}_1$ 的电流，而不是 $C$ 点灯 $\\text{L}_2$ 的电流。", "第（3）问没看到“尽快”和“某班”，只写“换不同规格灯泡再测”，虽然原理上可行，但不如“收集其他小组数据，总结规律”更快拿到多组数据。"],
  summary: "改一根线把干路表变支路表：不动待测支路，把另一条支路从电流表的出口挪到入口接线柱。"
},

"27": {
  keys: [
    { q: "两节干电池", m: "电源总电压约为 3V，电压表应选 0～3V 小量程（接“3”接线柱），读数更精确。", at: [[1, "电源是两节干电池"]] },
    { q: "滑动变阻器滑片向右滑时电流变小", m: "滑片右移电流变小意味着接入电阻变大，因此必须接变阻器左下的 A 接线柱。", at: [[1, "接变阻器左下接线柱"]] },
    { q: "电流表无示数，电压表有示数且接近电源电压", m: "电流表无示数说明电路断路，电压表接近电源电压说明与电压表并联的定值电阻开路。", at: [[3, "与电压表并联的定值电阻开路"]] },
    { q: "电压表示数为2V", m: "探究电流与电阻关系要控制电阻两端电压不变，换用 20Ω 电阻后仍需调滑片使电压表示数回到 2V。", at: [[4, "使电压表示数保持"]] },
    { q: "矩形“面积”大小都相等", m: "矩形宽是电阻 R、高是电流 I，面积等于 I 与 R 的乘积（即电压 U）恒定不变。", at: [[5, "矩形的面积等于横坐标电阻"]] }
  ],
  crux: 5,
  answer: "（1）将电压表“3”接线柱与定值电阻右接线柱相连，将定值电阻右接线柱与滑动变阻器左下 A 接线柱相连（详见参考作图）；（2）断开；（3）定值电阻开路；（4）电压表示数为 2V；（5）定值电阻两端电压一定时，通过导体的电流与导体电阻成反比；定值电阻两端电压",
  knowledge: [
    { name: "探究电流与电阻关系的控制变量法", content: "每次更换不同阻值的定值电阻后，都要调节滑动变阻器，使**定值电阻两端的电压保持不变**；结论表述必须写清前提“电压一定时”，且写成“电流与电阻成反比”。" },
    { name: "实物电路故障判断", content: "串联电路中若电流表无示数、电压表有示数且接近电源电压，通常是与电压表并联的那段电阻发生开路（断路）。" }
  ],
  idea: "五小问按实验完整流程展开：（1）先看电压表量程和变阻器下接线柱补画两根不交叉的线；（2）连电路先断开关；（3）按表象定开路位置；（4）换大电阻调滑片保定压 2V；（5）用矩形面积 $I\\cdot R=U$ 写结论与物理意义。",
  figures: [
    {
      svg: figQ27Wire,
      caption: "补画两根不交叉的导线：电压表选 0～3V 并联在 R₀ 两端，变阻器接左下接线柱 A",
      legend: [
        { color: "#e11d48", style: "solid", label: "① 电压表“3”接线柱接定值电阻 R₀ 右接线柱" },
        { color: "#2563eb", style: "solid", label: "② 定值电阻 R₀ 右接线柱接变阻器左下接线柱 A" }
      ]
    },
    {
      svg: figQ27Graph,
      caption: "图丙 I-R 图像上任一点与坐标轴围成的矩形面积均为 I·R = 2V",
      legend: [
        { color: "#2563eb", style: "solid", label: "阴影矩形：20Ω × 0.1A = 2V（表示定值电阻两端电压）" },
        { color: "#e11d48", style: "dashed", label: "其余数据点对应的 I 与 R，乘积同样为 2V" }
      ]
    }
  ],
  steps: [
    {
      title: "第（1）问：连接完整实物电路",
      work: [
        "选电压表量程并连线：电源是两节干电池，总电压约 $3\\,\\text{V}$（且第（4）问控制电压为 $2\\,\\text{V}$），电压表选 $0\\sim3\\,\\text{V}$ 量程。图乙中电压表“−”接线柱已接在定值电阻 $R_0$ 左端，把电压表“3”接线柱接到定值电阻 $R_0$ 右接线柱（图中红线①），电流从电源正极经开关、变阻器流入 $R_0$ 右端，正好从电压表“3”正接线柱流入。",
        "选变阻器下接线柱并连线：图乙中开关已接在变阻器右上接线柱，下面必须再接一个接线柱。要求滑片向右滑时电流变小，也就是接入电阻变大、连入电路的电阻丝变长，因此应接变阻器左下接线柱 $A$。将定值电阻 $R_0$ 右接线柱连到变阻器左下接线柱 $A$（图中蓝线②），两条线均不交叉。"
      ]
    },
    {
      title: "第（2）问：连接电路时的开关状态",
      work: [
        "为了防止连线过程中出现短路损坏电源和电表，在连接实验电路时，开关应处于**断开**状态。"
      ]
    },
    {
      title: "第（3）问：判断电路故障",
      work: [
        "闭合开关移动滑片后，电流表无示数，说明电路存在**开路（断路）**；",
        "电压表有示数且接近电源电压，说明电流表、滑动变阻器、开关和导线与电源正负极之间都没有断路，电压表经由电流表、滑动变阻器、开关和导线与电源连通，因此故障是**与电压表并联的定值电阻开路**。"
      ],
      why: "电压表内部电阻极大，串联在电路中时几乎分走全部电源电压，电路中电流几乎为零，所以电流表无示数而电压表接近电源电压。"
    },
    {
      title: "第（4）问：换用 20Ω 电阻后的调节目标",
      work: [
        "探究电流与电阻的关系需控制定值电阻两端的电压不变。拆下 $10\\,\\Omega$ 换上 $20\\,\\Omega$ 电阻后，定值电阻阻值变大，串联分得的电压大于 $2\\,\\text{V}$，应向右移动滑动变阻器滑片增大变阻器接入电阻，使电压表示数保持为 $2\\,\\text{V}$，再记录数据。"
      ]
    },
    {
      title: "第（5）问：由图像矩形面积得结论与物理意义",
      work: [
        "看图丙的横纵坐标：横轴是电阻 $R$，纵轴是电流 $I$，矩形的面积等于横坐标电阻 $R$ 与纵坐标电流 $I$ 的乘积，即 $I\\cdot R$。",
        "代入图丙各点读数验证：$0.2\\,\\text{A}\\times10\\,\\Omega=0.1\\,\\text{A}\\times20\\,\\Omega=0.04\\,\\text{A}\\times50\\,\\Omega=2\\,\\text{V}$，每次乘积都等于 $2\\,\\text{V}$。",
        "乘积 $I\\cdot R$ 保持不变，说明**定值电阻两端电压一定时，通过导体的电流与导体电阻成反比**；由欧姆定律 $U=IR$ 可知，图中阴影部分“面积”表示的物理量是**定值电阻两端电压**。"
      ],
      why: "两个物理量的乘积恒为定值，说明这两个物理量成反比。"
    }
  ],
  check: "验算换用 $20\\,\\Omega$ 电阻时滑动变阻器需接入的阻值：电源电压 $3\\,\\text{V}$，定值电阻电压 $2\\,\\text{V}$，变阻器分压 $U_{\\text{滑}}=3\\,\\text{V}-2\\,\\text{V}=1\\,\\text{V}$，电流 $I=0.1\\,\\text{A}$，需接入 $R_{\\text{滑}}=\\dfrac{1\\,\\text{V}}{0.1\\,\\text{A}}=10\\,\\Omega$，比接入 $10\\,\\Omega$ 定值电阻时变阻器接入的 $5\\,\\Omega$（$\\dfrac{1\\,\\text{V}}{0.2\\,\\text{A}}=5\\,\\Omega$）大，确实应向右滑。",
  scoring: ["参考分法（共 9 分）：第（1）问两根导线各 1 分（共 2 分）；第（2）问 1 分；第（3）问 2 分；第（4）问 2 分；第（5）问结论 1 分、物理量 1 分（共 2 分）。"],
  pitfalls: ["第（1）问容易把变阻器接到右下接线柱 $B$（滑片右移电阻反而变小，电流变大，与题目要求相反），或者把电压表接到“15”接线柱导致偏转角度小、读数误差大。", "第（5）问容易漏写前提“定值电阻两端电压一定时”，或把因果写反成“电阻与电流成反比”（电阻是导体固有性质，不会随电流改变）。"],
  summary: "探究电流与电阻关系实验核心：换电阻必调滑片保定压（换大调大），$I$-$R$ 曲线下矩形面积 $IR$ 就是定值电阻两端的电压。"
}

} };
})();
