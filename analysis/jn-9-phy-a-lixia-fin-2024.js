/* 2024年1月济南市历下区九年级上学期期末物理真题卷 · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => it(x, y, t, c, s, a).replace(' font-style="italic"', "");
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const arrow = (x1, y1, x2, y2, c, w, dash) => {
  const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w || 2.2}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>${head(x2, y2, d, c, 0.92)}`;
};
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r, c) => {
  const R = r || 14, d = +(R * 0.707).toFixed(1), col = c || INK;
  return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${col}" stroke-width="1.8"/><path d="M${(cx - d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx + d).toFixed(1)},${(cy + d).toFixed(1)} M${(cx + d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx - d).toFixed(1)},${(cy + d).toFixed(1)}" stroke="${col}" stroke-width="1.6"/>`;
};
const swOpen = (x, y, c) => {
  const col = c || INK;
  return `<line x1="${x}" y1="${y}" x2="${x + 30}" y2="${y - 15}" stroke="${col}" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="${col}" stroke-width="1.8"/><circle cx="${x + 34}" cy="${y}" r="3" fill="#fff" stroke="${col}" stroke-width="1.8"/>`;
};
const swClosed = (x, y, c) => {
  const col = c || INK;
  return `<line x1="${x}" y1="${y}" x2="${x + 32}" y2="${y}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>${dot(x, y, 2.8, col)}${dot(x + 32, y, 2.8, col)}`;
};
const cell = (x, y, plusLeft) => plusLeft
  ? `<line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + 14}" stroke="${INK}" stroke-width="1.8"/><line x1="${x + 10}" y1="${y - 7}" x2="${x + 10}" y2="${y + 7}" stroke="${INK}" stroke-width="4.2"/>`
  : `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}" stroke="${INK}" stroke-width="4.2"/><line x1="${x + 10}" y1="${y - 14}" x2="${x + 10}" y2="${y + 14}" stroke="${INK}" stroke-width="1.8"/>`;

/* 第 3 题：验电器自由电子转移与电流方向示意图 */
const figQ3 = svg(420, 232,
  `<g ${W}>` +
    `<circle cx="150" cy="146" r="46"/>` +
    `<path d="M116,186 L102,214 H198 L184,186"/>` +
    `<rect x="140" y="94" width="20" height="10" fill="#e5e7eb"/>` +
    `<circle cx="150" cy="58" r="8" fill="#f3f4f6"/>` +
    `<path d="M150,66 V148 M150,148 L134,174 M150,148 L166,174"/>` +
    `<path d="M156,48 L338,24 L340,38 L158,62 z" fill="#f3f4f6"/>` +
  `</g>` +
  tx(198, 53, "+", RED, 14, "middle") + tx(236, 48, "+", RED, 14, "middle") + tx(274, 43, "+", RED, 14, "middle") + tx(312, 38, "+", RED, 14, "middle") +
  tx(254, 16, "丝绸摩擦过的玻璃棒（带正电）", INK, 14, "middle") +
  tx(122, 174, "+", RED, 15, "middle") + tx(178, 174, "+", RED, 15, "middle") +
  arrow(84, 162, 84, 74, BLUE, 2.4) +
  tx(72, 110, "自由电子", BLUE, 14, "end") +
  tx(72, 130, "由下向上", BLUE, 14, "end") +
  arrow(218, 74, 218, 162, RED, 2.4) +
  tx(230, 110, "电流方向", RED, 14, "start") +
  tx(230, 130, "从上到下", RED, 14, "start") +
  tx(230, 186, "两片金属箔失去电子均带正电", INK, 14, "start") +
  tx(230, 206, "同种电荷相互排斥而张开", INK, 14, "start")
);

/* 第 6 题：实物图整理后的并联等效电路图 */
const figQ6 = svg(460, 224,
  `<g ${W}>` +
    `<path d="M114,186 H48 V48 H196 M224,48 H372 V186 H328 M48,116 H120 M148,116 H232 M260,116 H372 M124,186 H188 M220,186 H298"/>` +
  `</g>` +
  cell(114, 186, false) +
  swClosed(188, 186) +
  `<circle cx="313" cy="186" r="15" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="134" cy="116" r="15" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  lamp(210, 48, 14) +
  lamp(246, 116, 14) +
  dot(48, 116) + dot(372, 116) +
  tx(104, 174, "−", INK, 15, "middle") + tx(136, 174, "+", INK, 15, "middle") +
  tx(204, 210, "S", INK, 15, "middle") +
  tx(313, 191, "A₂", INK, 15, "middle") +
  tx(134, 121, "A₁", INK, 15, "middle") +
  tx(210, 26, "L₁", INK, 15, "middle") +
  tx(246, 94, "L₂", INK, 15, "middle") +
  arrow(336, 48, 286, 48, BLUE, 2.4) +
  tx(311, 36, '<tspan font-style="italic">I</tspan>₁ = 0.3A', BLUE, 14, "middle") +
  arrow(342, 116, 294, 116, RED, 2.4) +
  tx(318, 102, '<tspan font-style="italic">I</tspan>₂ = 0.2A', RED, 14, "middle") +
  arrow(372, 172, 372, 134, INK, 2.2) +
  tx(382, 154, "干路", INK, 14, "start") +
  tx(382, 172, '<tspan font-style="italic">I</tspan> = 0.5A', INK, 14, "start")
);

/* 第 9 题：串联动态电路与电压表测量对象示意图 */
const figQ9 = svg(440, 232,
  `<rect x="252" y="118" width="44" height="20" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.2"/>` +
  `<rect x="296" y="118" width="38" height="20" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<g ${W}>` +
    `<path d="M52,128 H82 M110,128 H194 M204,128 H252 M52,128 V40 H134 M166,40 H248 M278,40 H390 V128 H334"/>` +
    `<path d="M296,94 H356 V128"/>` +
  `</g>` +
  `<path d="M144,128 V194 H248 M278,194 H390 V128" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  arrow(296, 94, 296, 117, BLUE, 2.2) +
  arrow(304, 82, 344, 82, BLUE, 2.0) +
  cell(194, 128, true) +
  swClosed(134, 40) +
  lamp(96, 128, 14) +
  `<circle cx="263" cy="40" r="15" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="263" cy="194" r="15" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` +
  dot(144, 128, 3.6, RED) + dot(390, 128, 3.6, RED) + dot(356, 128, 3.4, INK) +
  tx(150, 26, "S", INK, 15, "middle") +
  tx(263, 45, "A", INK, 15, "middle") +
  tx(96, 106, "L", INK, 15, "middle") +
  it(282, 108, "P", BLUE, 15, "middle") +
  tx(324, 72, "向右滑", BLUE, 13, "middle") +
  tx(274, 154, "接入段变长", BLUE, 13, "middle") +
  tx(263, 199, "V", RED, 15, "middle") +
  tx(263, 224, "测灯 L 两端电压", RED, 14, "middle")
);

/* 第 19 题：电磁铁安培定则与受力分析图（正面绕线斜向左下，电流由右向左，上S下N） */
const coilTurns = [0, 1, 2, 3, 4].map((i) => {
  const y = 148 + i * 13;
  return `<path d="M164,${y} C168,${y + 1} 168,${y + 4} 164,${y + 5} L136,${y + 10} C132,${y + 11} 132,${y + 8} 136,${y + 7}" fill="none" stroke="${INK}" stroke-width="2"/>`;
}).join("");
const figQ19 = svg(440, 282,
  `<g ${W}>` +
    `<line x1="126" y1="16" x2="174" y2="16"/>` +
    `<path d="M132,16 L138,10 M142,16 L148,10 M152,16 L158,10 M162,16 L168,10"/>` +
    `<path d="M150,16 V24 L142,29 L158,36 L142,43 L158,50 L142,57 L150,62 V68"/>` +
  `</g>` +
  `<rect x="137" y="68" width="26" height="24" fill="#334155" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="137" y="92" width="26" height="24" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  tx(174, 85, "N", INK, 15, "start") + tx(174, 110, "S", INK, 15, "start") +
  `<rect x="136" y="138" width="28" height="78" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  coilTurns +
  `<rect x="282" y="200" width="46" height="20" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.2"/>` +
  `<rect x="328" y="200" width="42" height="20" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<g ${W}>` +
    `<path d="M84,252 H34 V144 H136"/>` +
    `<path d="M164,210 H282"/>` +
    `<path d="M328,176 H404 V252 H214 M182,252 H94"/>` +
  `</g>` +
  cell(84, 252, true) +
  swClosed(182, 252) +
  tx(72, 240, "+", RED, 15, "middle") + tx(106, 240, "−", INK, 15, "middle") +
  tx(198, 272, "S", INK, 14, "middle") +
  arrow(328, 176, 328, 199, BLUE, 2.2) +
  arrow(320, 166, 286, 166, BLUE, 2.0) +
  it(339, 192, "P", BLUE, 15, "start") +
  tx(332, 156, "左移阻值变小", BLUE, 13, "middle") +
  head(34, 186, -90, RED, 1.0) +
  head(144, 156, 170, RED, 0.95) +
  head(144, 182, 170, RED, 0.95) +
  tx(126, 174, "正面电流", RED, 13, "end") +
  tx(126, 192, "由右向左", RED, 13, "end") +
  tx(174, 152, "S", BLUE, 16, "start") +
  tx(174, 202, "N", BLUE, 16, "start") +
  arrow(200, 152, 200, 198, BLUE, 2.4) +
  tx(210, 172, "右手拇指", BLUE, 13, "start") +
  tx(210, 190, "向下指 N", BLUE, 13, "start") +
  arrow(200, 128, 200, 96, RED, 2.4) +
  tx(210, 114, "同名磁极排斥", RED, 14, "start") +
  tx(210, 132, "弹簧长度变小", RED, 13, "start")
);

/* 第 20 题：击剑得分原理标准电路图 */
const figQ20 = svg(420, 224,
  `<g ${W}>` +
    `<path d="M204,186 H64 V116 M356,116 V186 H214"/>` +
  `</g>` +
  `<path d="M64,116 V48 H134 M168,48 H254 M282,48 H356 V116" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M64,116 H134 M168,116 H254 M282,116 H356" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  cell(204, 186, true) +
  swOpen(134, 48, RED) +
  lamp(268, 48, 14, RED) +
  swOpen(134, 116, BLUE) +
  lamp(268, 116, 14, BLUE) +
  dot(64, 116) + dot(356, 116) +
  tx(151, 24, 'S<tspan font-size="11" dy="3">甲</tspan>', RED, 15, "middle") +
  tx(268, 24, 'L<tspan font-size="11" dy="3">乙</tspan>', RED, 15, "middle") +
  tx(151, 92, 'S<tspan font-size="11" dy="3">乙</tspan>', BLUE, 15, "middle") +
  tx(268, 92, 'L<tspan font-size="11" dy="3">甲</tspan>', BLUE, 15, "middle") +
  tx(209, 212, "电源", INK, 14, "middle")
);

/* 第 21 题：教室日光灯安全用电电路作图 */
const figQ21 = svg(440, 238,
  `<g ${W}>` +
    `<line x1="24" y1="26" x2="372" y2="26"/>` +
    `<line x1="24" y1="56" x2="372" y2="56"/>` +
    `<line x1="24" y1="86" x2="372" y2="86"/>` +
    `<path d="M336,86 V104 M322,104 H350 M327,110 H345 M332,116 H340"/>` +
  `</g>` +
  dot(336, 86) +
  tx(382, 31, "火线", INK, 15, "start") +
  tx(382, 61, "零线", INK, 15, "start") +
  tx(382, 91, "地线", INK, 15, "start") +
  `<path d="M68,26 V148 H94 M128,148 H204 M232,148 H284 V56 M160,148 V206 H204 M232,206 H284 V148" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  swOpen(94, 148, RED) +
  lamp(218, 148, 14, RED) +
  lamp(218, 206, 14, RED) +
  dot(68, 26, 3.8, RED) + dot(284, 56, 3.8, RED) + dot(160, 148, 3.6, RED) + dot(284, 148, 3.6, RED) +
  tx(111, 126, "S", RED, 15, "middle") +
  tx(218, 126, "L₁", RED, 15, "middle") +
  tx(218, 184, "L₂", RED, 15, "middle")
);

/* 第 23 题：两种开关状态等效电路对比 */
const figQ23 = svg(460, 226,
  `<line x1="230" y1="14" x2="230" y2="212" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4"/>` +
  tx(115, 22, '只闭合 S（仅 <tspan font-style="italic">R</tspan>₂ 接入）', INK, 14, "middle") +
  tx(345, 22, "同时闭合 S、S₁（并联）", INK, 14, "middle") +
  /* 左图：仅 R2 接入 */
  `<path d="M40,104 H64 M104,104 H126 M160,104 H192" fill="none" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
  `<rect x="64" y="96" width="40" height="16" fill="#fff" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
  swOpen(126, 104, GRAY) +
  tx(84, 91, '<tspan font-style="italic">R</tspan>₁ 断开', GRAY, 12, "middle") +
  `<path d="M84,162 H40 V54 H92 M140,54 H192 V120 M192,148 V162 H160 M128,162 H94" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<rect x="92" y="45" width="48" height="18" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  cell(84, 162, true) +
  swClosed(128, 162, BLUE) +
  `<circle cx="192" cy="134" r="14" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  tx(192, 139, "A", BLUE, 15, "middle") +
  it(116, 40, 'R<tspan font-size="11" dy="3" font-style="normal">2</tspan>', BLUE, 15, "middle") +
  tx(144, 180, "S", INK, 13, "middle") +
  tx(115, 206, '0～0.6A 量程：<tspan font-style="italic">I</tspan>₂ = 0.3A', BLUE, 13, "middle") +
  /* 右图：R1 与 R2 并联 */
  `<g ${W}>` +
    `<path d="M312,162 H268 V104 M420,104 V120 M420,148 V162 H388 M356,162 H322"/>` +
  `</g>` +
  `<path d="M268,104 V54 H320 M368,54 H420 V104" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M268,104 H292 M336,104 H356 M388,104 H420" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<rect x="320" y="45" width="48" height="18" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="292" y="95" width="44" height="18" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  cell(312, 162, true) +
  swClosed(356, 104, RED) +
  swClosed(356, 162) +
  `<circle cx="420" cy="134" r="14" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  dot(268, 104) + dot(420, 104) +
  tx(420, 139, "A", INK, 15, "middle") +
  tx(344, 40, '<tspan font-style="italic">R</tspan>₂：<tspan font-style="italic">I</tspan>₂ = 0.3A', BLUE, 13, "middle") +
  tx(314, 90, '<tspan font-style="italic">R</tspan>₁：<tspan font-style="italic">I</tspan>₁ = 1.2A', RED, 13, "middle") +
  tx(372, 122, "S₁", RED, 13, "middle") +
  tx(372, 180, "S", INK, 13, "middle") +
  tx(345, 206, '0～3A 量程：干路 <tspan font-style="italic">I</tspan> = 1.5A', INK, 13, "middle")
);

/* 第 24 题：3D 打印笔慢挡与快挡等效电路对比 */
const figQ24 = svg(460, 218,
  `<line x1="230" y1="14" x2="230" y2="206" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4"/>` +
  tx(115, 22, "慢挡（接 1、2）：串联", BLUE, 14, "middle") +
  tx(345, 22, '快挡（接 2、3）：仅 <tspan font-style="italic">R</tspan>₂', RED, 14, "middle") +
  /* 左图：慢挡串联 */
  `<path d="M36,144 V66 H56 M102,66 H128 M174,66 H194 V144" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<rect x="56" y="57" width="46" height="18" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="128" y="57" width="46" height="18" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>` +
  arrow(86, 144, 38, 144, INK, 1.6) + arrow(144, 144, 192, 144, INK, 1.6) +
  tx(115, 149, "220V", INK, 14, "middle") +
  it(79, 50, 'R<tspan font-size="11" dy="3" font-style="normal">1</tspan>', BLUE, 15, "middle") +
  it(151, 50, 'R<tspan font-size="11" dy="3" font-style="normal">2</tspan>', BLUE, 15, "middle") +
  tx(115, 180, "总电阻最大，功率最小", INK, 13, "middle") +
  tx(115, 202, '<tspan font-style="italic">P</tspan>慢 = 22W，<tspan font-style="italic">I</tspan>₁ = 0.1A', BLUE, 14, "middle") +
  /* 右图：快挡短接 R1，仅 R2 接入 */
  `<path d="M266,102 V66 H276 M318,66 H330" fill="none" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
  `<rect x="276" y="57" width="42" height="18" fill="#fff" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
  tx(297, 50, '<tspan font-style="italic">R</tspan>₁ 被短接', GRAY, 12, "middle") +
  `<path d="M266,144 V102 H330 V66 H344 M390,66 H422 V144" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  dot(266, 102, 3.2, RED) + dot(330, 66, 3.2, RED) +
  `<rect x="344" y="57" width="46" height="18" fill="#ffe4e6" stroke="${RED}" stroke-width="2"/>` +
  arrow(314, 144, 268, 144, INK, 1.6) + arrow(374, 144, 420, 144, INK, 1.6) +
  tx(344, 149, "220V", INK, 14, "middle") +
  it(367, 50, 'R<tspan font-size="11" dy="3" font-style="normal">2</tspan>', RED, 15, "middle") +
  tx(345, 180, '只有 <tspan font-style="italic">R</tspan>₂ 接入，电阻较小', INK, 13, "middle") +
  tx(345, 202, '<tspan font-style="italic">P</tspan>快 = 80W', RED, 14, "middle")
);

/* 第 26(1) 题：实物电路连线图（忠实还原题图甲布局，接线柱数字在圆点上方，导线绝不压字） */
const meterBox = (x, y, name, labels) =>
  `<rect x="${x}" y="${y}" width="88" height="82" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="${x + 10}" y="${y + 6}" width="68" height="36" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` +
  `<path d="M${x + 20},${y + 21} Q${x + 44},${y + 8} ${x + 68},${y + 21}" fill="none" stroke="${INK}" stroke-width="1.3"/>` +
  `<line x1="${x + 44}" y1="${y + 25}" x2="${x + 34}" y2="${y + 13}" stroke="${INK}" stroke-width="1.4"/>` +
  tx(x + 44, y + 39, name, INK, 14, "middle") +
  [16, 44, 72].map((dx, i) =>
    tx(x + dx, y + 60, labels[i], INK, 12, "middle") +
    `<circle cx="${x + dx}" cy="${y + 71}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  ).join("");
const figQ26a = svg(460, 308,
  meterBox(108, 14, "V", ["−", "3", "15"]) +
  meterBox(274, 14, "A", ["−", "0.6", "3"]) +
  /* 小灯泡 */
  `<rect x="196" y="164" width="76" height="20" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="234" cy="142" r="15" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M227,156 H241 V164 H227 z" fill="#cbd5e1" stroke="${INK}" stroke-width="1.4"/>` +
  `<path d="M230,152 Q234,132 238,152" fill="none" stroke="${INK}" stroke-width="1.3"/>` +
  /* 开关 */
  `<rect x="330" y="164" width="76" height="20" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<line x1="344" y1="174" x2="378" y2="146" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` +
  /* 滑动变阻器 */
  `<rect x="26" y="200" width="140" height="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="32" y="198" width="10" height="54" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="150" y="198" width="10" height="54" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="42" y="216" width="108" height="26" fill="#6b7280" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="82" y="191" width="28" height="16" rx="2" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="96" y1="207" x2="96" y2="216" stroke="${INK}" stroke-width="2"/>` +
  /* 电源（两节干电池，左负右正） */
  `<rect x="226" y="250" width="136" height="26" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="248" y="246" width="92" height="22" rx="2" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>` +
  tx(236, 242, "−", INK, 16, "middle") + tx(370, 246, "+", INK, 16, "middle") +
  tx(294, 296, "电源（3V）", INK, 14, "middle") +
  /* 原图已有的黑色导线（严格绕开滑片、灯泡玻璃泡与正极符号） */
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">` +
    `<path d="M124,85 C52,102 28,142 28,203"/>` +
    `<path d="M28,203 C40,170 120,172 184,192 C230,206 270,206 260,174"/>` +
    `<path d="M46,246 C86,288 168,274 236,264"/>` +
    `<path d="M352,264 C354,234 346,206 344,174"/>` +
    `<path d="M290,85 C242,102 188,116 208,174"/>` +
  `</g>` +
  /* 补画的两根红色导线（从接线柱下方出发，绝不压穿任何数字） */
  `<g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round">` +
    `<path d="M318,85 C318,118 432,106 432,152 C432,174 414,174 394,174"/>` +
    `<path d="M152,85 C150,140 166,174 208,174"/>` +
  `</g>` +
  /* 接线柱实心点 */
  [[28, 203], [164, 203], [46, 246], [146, 246], [208, 174], [260, 174], [344, 174], [394, 174], [236, 264], [352, 264]].map((p) => dot(p[0], p[1], 3.8)).join("") +
  dot(318, 85, 4.2, RED) + dot(152, 85, 4.2, RED) +
  tx(444, 146, "①", RED, 18, "middle") +
  tx(144, 148, "②", RED, 18, "middle")
);

/* 第 26(5) 题：I-U 图像电阻增大分析图 */
const figQ26b = svg(400, 224,
  `<g ${W}>` +
    `<path d="M56,188 V24 M56,188 H366"/>` +
    `<path d="M56,188 Q106,68 340,46" stroke-width="2.4"/>` +
  `</g>` +
  head(56, 18, -90, INK) + head(372, 188, 0, INK) +
  `<line x1="56" y1="188" x2="125" y2="108" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5 3"/>` +
  `<line x1="56" y1="188" x2="304" y2="50" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 3"/>` +
  `<path d="M125,108 V188 M56,108 H125 M304,50 V188 M56,50 H304" fill="none" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
  dot(125, 108, 4.2, BLUE) + dot(304, 50, 4.2, RED) +
  it(68, 28, 'I<tspan font-style="normal">/A</tspan>', INK, 15) +
  it(356, 210, 'U<tspan font-style="normal">/V</tspan>', INK, 15) +
  it(42, 206, "O", INK, 15) +
  it(125, 206, 'U<tspan font-size="11" dy="3" font-style="normal">1</tspan>', BLUE, 14, "middle") +
  it(304, 206, 'U<tspan font-size="11" dy="3" font-style="normal">2</tspan>', RED, 14, "middle") +
  it(44, 112, 'I<tspan font-size="11" dy="3" font-style="normal">1</tspan>', BLUE, 14, "end") +
  it(44, 54, 'I<tspan font-size="11" dy="3" font-style="normal">2</tspan>', RED, 14, "end") +
  tx(66, 78, "较陡", BLUE, 13, "start") +
  tx(66, 96, "阻值小", BLUE, 13, "start") +
  tx(215, 146, '变平缓：<tspan font-style="italic">U</tspan>/<tspan font-style="italic">I</tspan> 增大', RED, 13, "middle") +
  tx(215, 166, "灯丝电阻增大", RED, 13, "middle")
);

/* 第 27(4) 题：图乙切割磁感线位置判断图 */
const figQ27a = svg(420, 236,
  `<rect x="52" y="14" width="192" height="28" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="52" y="194" width="192" height="28" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  tx(148, 34, "N", INK, 17, "middle") + tx(148, 214, "S", INK, 17, "middle") +
  [70, 122, 174, 228].map((x) => arrow(x, 46, x, 190, BLUE, 1.5, "5 4")).join("") +
  `<circle cx="148" cy="118" r="46" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
  /* 甲：右端竖直向上，与磁感线平行 */
  arrow(194, 112, 194, 72, GRAY, 2.2) +
  `<circle cx="194" cy="118" r="5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  tx(204, 123, "甲", GRAY, 14, "start") +
  /* 乙：顶端水平向左，垂直切割 */
  arrow(142, 72, 102, 72, RED, 2.4) +
  `<circle cx="148" cy="72" r="5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  tx(148, 61, "乙", RED, 14, "middle") +
  /* 丙：左上斜向左下，切割 */
  arrow(106, 100, 88, 136, RED, 2.4) +
  `<circle cx="108" cy="95" r="5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  tx(96, 94, "丙", RED, 14, "end") +
  /* 丁：右下斜向右上，切割 */
  arrow(172, 154, 204, 132, RED, 2.4) +
  `<circle cx="168" cy="158" r="5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  tx(156, 184, "丁", RED, 14, "middle") +
  /* 右侧空白区清晰文字说明（零压线） */
  tx(264, 72, "磁感线竖直向下", BLUE, 14, "start") +
  tx(264, 110, "甲：平行磁感线", GRAY, 13, "start") +
  tx(264, 128, "不切割，无电流", GRAY, 13, "start") +
  tx(264, 162, "乙、丙、丁：切割", RED, 13, "start") +
  tx(264, 180, "产生感应电流", RED, 13, "start")
);

/* 第 27(5) 题：图丙顺时针转 90° 与图甲实验 3 对比 */
const figQ27b = svg(460, 232,
  tx(108, 22, "图丙原位置", INK, 14, "middle") +
  tx(352, 22, "顺时针转 90°（同图甲）", INK, 14, "middle") +
  /* 左图：左 N 右 S，ab 向下切割 */
  `<rect x="20" y="64" width="28" height="90" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="168" y="64" width="28" height="90" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  tx(34, 115, "N", INK, 16, "middle") + tx(182, 115, "S", INK, 16, "middle") +
  [74, 109, 144].map((y) => arrow(52, y, 164, y, BLUE, 1.5, "5 4")).join("") +
  `<line x1="82" y1="109" x2="134" y2="109" stroke="${GRAY}" stroke-width="2"/>` +
  arrow(82, 116, 82, 152, RED, 2.4) +
  arrow(134, 102, 134, 68, GRAY, 2.0) +
  `<circle cx="82" cy="109" r="6" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  dot(82, 109, 2.2, RED) +
  `<circle cx="134" cy="109" r="5" fill="#fff" stroke="${GRAY}" stroke-width="1.8"/>` +
  tx(72, 98, "ab", RED, 14, "end") + tx(144, 128, "cd", GRAY, 14, "start") +
  `<path d="M124,52 Q108,42 92,52" fill="none" stroke="${GRAY}" stroke-width="1.8"/>` +
  head(88, 54, 155, GRAY, 0.85) +
  tx(108, 42, "逆时针", GRAY, 12, "middle") +
  tx(108, 186, "ab 向下切割", RED, 13, "middle") +
  tx(108, 206, "磁感线向右", BLUE, 13, "middle") +
  /* 中间旋转箭头 */
  arrow(208, 109, 250, 109, INK, 2.0) +
  tx(229, 98, "转 90°", INK, 13, "middle") +
  /* 右图：上 N 下 S，ab 向左切割（同实验 3） */
  `<rect x="282" y="42" width="140" height="24" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="282" y="152" width="140" height="24" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  tx(352, 60, "N", INK, 16, "middle") + tx(352, 170, "S", INK, 16, "middle") +
  [300, 352, 404].map((x) => arrow(x, 70, x, 148, BLUE, 1.5, "5 4")).join("") +
  arrow(345, 109, 306, 109, RED, 2.4) +
  `<circle cx="352" cy="109" r="7" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` +
  dot(352, 109, 2.5, RED) +
  tx(378, 114, "ab", RED, 14, "middle") +
  tx(326, 98, "向左", RED, 13, "middle") +
  tx(352, 196, "a 在前、b 在后", INK, 13, "middle") +
  tx(352, 216, "同实验 3：电流由 b 向 a", RED, 13, "middle")
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-lixia-fin-2024"] = { q: {

"1": {
  keys: [
    { q: "通电导体周围存在磁场", m: "“通电导体周围存在磁场”指电流的磁效应（电生磁），对应奥斯特实验。", at: [["A", "发现通电导体周围存在磁场"]] },
    { goal: true, q: "科学家是", m: "记住初中电学四位核心科学家各自的主要发现，不要混在一起。" }
  ],
  answer: "A",
  knowledge: [
    { name: "电流的磁效应（奥斯特实验）", content: "1820 年丹麦物理学家奥斯特首次发现：通电导线周围存在磁场，磁场方向与电流方向有关。这就是“电生磁”。" }
  ],
  idea: "把四位科学家的主要贡献一一对应，找出发现“通电导体周围存在磁场”的那一位。",
  options: [
    { key: "A", correct: true, reason: "奥斯特在 1820 年通过实验第一位发现通电导体周围存在磁场，揭示了电和磁之间的联系。" },
    { key: "B", correct: false, reason: "法拉第在 1831 年发现了电磁感应现象（闭合电路的一部分导体在磁场中切割磁感线产生电流），是“磁生电”，不是“电生磁”。" },
    { key: "C", correct: false, reason: "欧姆通过实验总结出欧姆定律（导体中的电流与电压成正比、与电阻成反比），不是发现电流周围存在磁场。" },
    { key: "D", correct: false, reason: "焦耳总结出电流通过导体产生热量规律（焦耳定律），并测定了热功当量，不是发现电流的磁效应。" }
  ],
  pitfalls: ["最容易把奥斯特和法拉第记反：奥斯特是电生磁（电流的磁效应），法拉第是磁生电（电磁感应）。"]
},

"2": {
  keys: [
    { q: "同等条件下", m: "指质量（或体积）相同，控制了燃料的多少不变。", at: [["C", "相同质量或体积"]] },
    { q: "完全燃烧放出的热量为煤气的数十倍", m: "单位质量或体积的燃料完全燃烧放出热量越多，热值越大。", at: [["C", "完全燃烧放出的热量多得多"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "燃料的热值", content: "热值 $q$ 是某种燃料完全燃烧放出的热量与其质量（固体、液体）或体积（气体）之比，公式 $q=\\dfrac{Q_{\\text{放}}}{m}$ 或 $q=\\dfrac{Q_{\\text{放}}}{V}$。热值越大，等量燃料完全燃烧放热越多。" }
  ],
  idea: "看到“完全燃烧放出的热量”比较燃料放热本领，对应的物理量就是热值。",
  options: [
    { key: "A", correct: false, reason: "密度反映物质单位体积的质量大小，与燃料燃烧放热多少没有直接关系。" },
    { key: "B", correct: false, reason: "比热容反映物质吸热或放热时温度变化的难易程度，不是衡量燃料燃烧放热能力的物理量。" },
    { key: "C", correct: true, reason: "相同质量或体积的可燃冰比煤气完全燃烧放出的热量多得多，说明可燃冰的热值很大。" },
    { key: "D", correct: false, reason: "热量是热传递或燃烧过程中能量的转移量，是过程量，不能说某种物质“具有”热量。" }
  ],
  pitfalls: ["热量是过程量，只能说“吸收热量”“放出热量”，绝不能说物体“含有”或“具有”热量。"]
},

"3": {
  keys: [
    { q: "用丝绸摩擦过的玻璃棒", m: "玻璃棒失去电子带正电，丝绸得到电子带负电。", at: [["B", "丝绸摩擦过的玻璃棒失去电子带正电"], [1, "玻璃棒因失去电子而带正电"]] },
    { q: "接触验电器的金属球", m: "验电器里能自由移动的是带负电的自由电子，会被正电荷吸向玻璃棒。", at: [[2, "验电器金属箔、金属杆上的一部分自由电子会从下向上转移到玻璃棒上"]] },
    { q: "两片金属箔张开", m: "验电器张开的原理是同种电荷相互排斥。", at: [["C", "同种电荷相互排斥"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "摩擦起电与验电器原理", content: "丝绸摩擦过的玻璃棒带正电，毛皮摩擦过的橡胶棒带负电。金属导电靠自由电子（负电荷）定向移动；验电器根据同种电荷相互排斥来检验物体是否带电。" },
    { name: "电流的方向", content: "物理学规定**正电荷**定向移动的方向为电流方向，因此自由电子（负电荷）定向移动的方向与电流方向**相反**。" }
  ],
  idea: "先确定玻璃棒带正电，再弄清接触时是自由电子从验电器移到玻璃棒，最后用“电流方向与电子移动方向相反”判断金属杆中的电流方向。",
  figures: [{ svg: figQ3, caption: "自由电子向上转移到带正电的玻璃棒，金属杆中电流方向从上到下", legend: [{ color: "#2563eb", style: "solid", label: "自由电子（负电荷）的移动方向：从下到上" }, { color: "#e11d48", style: "solid", label: "电流方向：从上到下，以及玻璃棒和金属箔所带的正电荷" }] }],
  steps: [
    { title: "判断玻璃棒的带电情况", work: ["用丝绸摩擦玻璃棒时，玻璃棒束缚电子的本领较弱，玻璃棒因失去电子而带正电。"] },
    { title: "判断电子转移与金属箔带电", work: ["金属导体中只有自由电子能自由移动。带正电的玻璃棒接触金属球后，验电器金属箔、金属杆上的一部分自由电子会从下向上转移到玻璃棒上。", "两片金属箔因为失去电子，都带上了正电，由于同种电荷相互排斥而张开。"] },
    { title: "判断电流方向", work: ["自由电子带负电，由下向上移动；电流方向与负电荷定向移动的方向相反，所以金属杆中的电流方向是**从上到下**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "金属箔是把电子转移给了带正电的玻璃棒，因此两片金属箔因失去电子带正电，不是得到电子带负电。" },
    { key: "B", correct: true, reason: "丝绸摩擦过的玻璃棒失去电子带正电，这是摩擦起电的基本事实。" },
    { key: "C", correct: false, reason: "两片金属箔带的是同种正电荷，张开是因为同种电荷相互排斥，不是异种电荷相互吸引。" },
    { key: "D", correct: false, reason: "金属杆中自由电子从下到上移动，而电流方向与负电荷定向移动方向相反，所以电流方向是从上到下。" }
  ],
  pitfalls: ["金属里带正电的原子核不能移动，绝不能以为是玻璃棒上的“正电荷”流到了金属箔上。", "看到电子从下到上，容易顺手选成电流也是从下到上；一定要记得负电荷移动方向和电流方向相反。"],
  summary: "金属接触起电先找自由电子往哪边跑，电流方向直接取电子移动的反方向。"
},

"4": {
  keys: [
    { q: "地球的水循环", m: "判断物态变化，只需圈出每种现象开始时的状态和结束时的状态。", at: [["idea", "只看变化前后的状态"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "六种物态变化", content: "固态变液态是熔化（吸热），液态变固态是凝固（放热）；液态变气态是汽化（吸热），气态变液态是液化（放热）；固态直接变气态是升华（吸热），气态直接变固态是凝华（放热）。" }
  ],
  idea: "判断物态变化只看变化前后的状态：海水、小水滴、雨水是液态，水蒸气是气态，小冰珠是固态。",
  options: [
    { key: "A", correct: true, reason: "海水中的水是液态，水蒸气是气态，液态吸热变成气态叫做汽化。" },
    { key: "B", correct: false, reason: "水蒸气是气态，小水滴是液态，气态遇冷变成液态是液化，不是熔化（熔化是固态变液态）。" },
    { key: "C", correct: false, reason: "小水滴是液态，小冰珠是固态，液态遇冷变成固态是凝固，不是凝华（凝华是气态直接变固态）。" },
    { key: "D", correct: false, reason: "小冰珠是固态，雨水是液态，固态受热变成液态是熔化，不是液化（液化是气态变液态）。" }
  ],
  pitfalls: ["看到变成“小冰珠”就误选凝华。小水滴已经是液态，由液态变固态是凝固，只有水蒸气直接变冰晶才是凝华。"],
  summary: "物态变化题先标两头的状态（固、液、气），再对号入座，就不会混。"
},

"5": {
  keys: [
    { q: "规格都是“220V 100W”", m: "三个用电器的额定电压都是 220V，额定功率都是 100W。", at: [[1, "实际功率都是 $100\\,\\text{W}$"]] },
    { q: "分别接入家庭电路中", m: "我国照明用的家庭电路电压是 220V，三个用电器都正常工作。", at: [[1, "家庭电路的电压是 220V"]] },
    { q: "通电时间相同", m: "实际功率相同、通电时间也相同，消耗的电能一样多。", at: [[1, "三个用电器消耗的电能**一样多**"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "电功与能量转化", content: "用电器消耗的电能 $W=Pt$（$P$ 是实际功率，$t$ 是通电时间）。消耗相同的电能时，不同用电器把电能转化成其他形式能量的比例不同。" }
  ],
  idea: "先用 $W=Pt$ 比较三个用电器消耗的电能，再看每种用电器把电能主要转化成了什么能量，从而比较产生的热量。",
  steps: [
    { title: "比较消耗的电能", work: ["家庭电路的电压是 220V，等于三个用电器的额定电压（正常工作时的电压），所以三个用电器都正常工作，实际功率都是 $100\\,\\text{W}$。", "通电时间 $t$ 相同，由 $W=Pt$ 可知，三个用电器消耗的电能**一样多**。"] },
    { title: "比较产生的热量", work: ["电烙铁是纯电阻用电器，消耗的电能几乎全部转化为内能（热量）。", "电风扇消耗的电能大部分转化为扇叶转动的机械能，只有少部分转化为内能；电视机消耗的电能一部分转化为光能和声能，只有一部分转化为内能。", "因此消耗同样多的电能时，**电烙铁产生的热量最多**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "三个用电器实际功率都是 100W，通电时间相同，消耗的电能一样多，电烙铁消耗的电能并不更多。" },
    { key: "B", correct: false, reason: "电风扇和另外两个用电器实际功率相同、通电时间相同，消耗的电能一样多。" },
    { key: "C", correct: false, reason: "电视机把一部分电能转化为光能和声能，只有一部分转化为热量，产生的热量比电烙铁少。" },
    { key: "D", correct: true, reason: "三个用电器消耗的电能一样多，但电烙铁把电能几乎全部转化为内能，所以电烙铁产生的热量最多。" }
  ],
  pitfalls: ["不要混淆“消耗的电能”和“产生的热量”。只有在纯电阻用电器（如电烙铁、电暖器）中，产生的热量才等于消耗的电能；电风扇含电动机，大部分电能变成了机械能。"],
  summary: "功率、时间都相同时，耗电一样多；谁几乎只用来发热，谁产生的热量就最多。"
},

"6": {
  keys: [
    { q: "闭合开关后", m: "沿实物图从电源正极出发找电流路线，分清干路和支路。", at: [[1, "电流从左下角电源右端的正极出发"]] },
    { q: "电流表A₁的示数为0.2A", m: "看实物图里电流表 A₁ 和哪盏灯串联，0.2A 就是那盏灯的电流。", at: [[2, "电流表 $\\text{A}_1$ 测的是通过灯 $\\text{L}_2$ 的电流，所以 $I_2=0.2\\,\\text{A}$"]] },
    { q: "电流表A₂的示数为0.5A", m: "看实物图里电流表 A₂ 在干路还是支路，0.5A 是干路总电流。", at: [[2, "电流表 $\\text{A}_2$ 测的是干路总电流，所以 $I=0.5\\,\\text{A}$"]] }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "并联电路的电流规律", content: "在并联电路中，干路电流等于各支路电流之和，即 $I=I_1+I_2$。电流表与谁串联，测的就是通过谁的电流。" }
  ],
  idea: "先顺着题图中的导线从电源正极走到负极，判断两盏灯的连接方式和两块电流表各自测谁，再算两盏灯的电流。",
  figures: [{ svg: figQ6, caption: "题图整理后的等效电路图：灯 L₁ 与灯 L₂ 并联，A₂ 测干路电流，A₁ 测灯 L₂ 支路电流", legend: [{ color: "#2563eb", style: "solid", label: "通过灯 L₁ 的电流 $I_1=0.3\\,\\text{A}$" }, { color: "#e11d48", style: "solid", label: "通过灯 L₂ 和电流表 A₁ 的电流 $I_2=0.2\\,\\text{A}$" }] }],
  steps: [
    { title: "沿导线分析电路连接", work: ["电流从左下角电源右端的正极出发，经过开关 S 和电流表 $\\text{A}_2$，在电流表 $\\text{A}_2$ 的左接线柱分成两条支路。", "上面一条支路经过灯 $\\text{L}_1$，直接连到电流表 $\\text{A}_1$ 的负接线柱（最左端接线柱），不经过 $\\text{A}_1$ 内部，随导线回到电源负极。", "下面一条支路经过灯 $\\text{L}_2$，从电流表 $\\text{A}_1$ 的正接线柱（中间接线柱）流入 $\\text{A}_1$，再从负接线柱流出，与 $\\text{L}_1$ 的电流汇合回到电源负极。", "所以灯 $\\text{L}_1$ 和灯 $\\text{L}_2$ **并联**，$\\text{A}_2$ 在干路上，$\\text{A}_1$ 与灯 $\\text{L}_2$ 串联。"], why: "导线直接接在电流表的同一个接线柱上只起连接作用，电流不会流进电表内部。" },
    { title: "计算两盏灯的电流", work: ["电流表 $\\text{A}_2$ 测的是干路总电流，所以 $I=0.5\\,\\text{A}$。", "电流表 $\\text{A}_1$ 测的是通过灯 $\\text{L}_2$ 的电流，所以 $I_2=0.2\\,\\text{A}$。", "由并联电路电流规律，通过灯 $\\text{L}_1$ 的电流 $I_1=I-I_2=0.5\\,\\text{A}-0.2\\,\\text{A}=0.3\\,\\text{A}$。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "0.5A 是干路总电流，通过灯 $\\text{L}_1$ 的电流应为 $0.5\\,\\text{A}-0.2\\,\\text{A}=0.3\\,\\text{A}$。" },
    { key: "B", correct: false, reason: "0.2A 是电流表 $\\text{A}_1$ 测得的灯 $\\text{L}_2$ 的电流，通过灯 $\\text{L}_1$ 的电流为 0.3A。" },
    { key: "C", correct: false, reason: "0.5A 是干路总电流，通过灯 $\\text{L}_2$ 的电流等于电流表 $\\text{A}_1$ 的示数 0.2A。" },
    { key: "D", correct: true, reason: "电流表 $\\text{A}_1$ 与灯 $\\text{L}_2$ 串联，所以通过灯 $\\text{L}_2$ 的电流就是电流表 $\\text{A}_1$ 的示数 0.2A。" }
  ],
  pitfalls: ["看到灯 $\\text{L}_1$ 的导线接到了电流表 $\\text{A}_1$ 上，就误以为 $\\text{A}_1$ 测灯 $\\text{L}_1$ 或测干路电流。仔细看接法：灯 $\\text{L}_1$ 接的是 $\\text{A}_1$ 的最左端负接线柱，和回电源负极的导线接在同一处，电流并没有流过 $\\text{A}_1$。"],
  summary: "分析实物电路时，先找分支点和汇合点，再看电表到底串在干路上还是某条支路上。"
},

"7": {
  keys: [
    { q: "有电流通过线圈时，线圈带动指针偏转", m: "线圈处在磁体 N、S 极之间，通电后受力转动，这是“通电导体在磁场中受到力的作用”。", at: [["idea", "通电导体在磁场中受到力的作用"], ["C", "通电导体在磁场中受到力的作用"]] },
    { goal: true, q: "与电流表工作原理相同的是", m: "在四个图里找有电源、有磁场、让通电导体动起来的装置。" }
  ],
  answer: "C",
  knowledge: [
    { name: "电磁三大实验装置的区分", content: "①奥斯特实验和电磁铁：体现**电流的磁效应**（电生磁）；②有电源、磁体和导轨上的导体棒：体现**通电导体在磁场中受力运动**（电动机、电流表原理）；③无电源、有磁体、导体棒和灵敏电流计：体现**电磁感应**（发电机原理）。" }
  ],
  idea: "先看题图：电流表内部有磁体（N、S 极）和通电线圈，通电后线圈受力带动指针转动，原理是通电导体在磁场中受到力的作用。再去四个选项里找同样有电源、演示通电导体在磁场中受力运动的装置。",
  options: [
    { key: "A", correct: false, reason: "选项 A 是奥斯特实验，展示通电直导线下方的小磁针发生偏转，原理是电流的磁效应，与电流表原理不同。" },
    { key: "B", correct: false, reason: "选项 B 将两个匝数不同的电磁铁串联吸引大头针，探究影响电磁铁磁性强弱的因素，利用的是电流的磁效应，与电流表原理不同。" },
    { key: "C", correct: true, reason: "选项 C 的电路中有电源、开关、滑动变阻器、蹄形磁体和导轨上的金属棒，闭合开关后通电金属棒在磁场中受力运动，原理是通电导体在磁场中受到力的作用，与电流表相同。" },
    { key: "D", correct: false, reason: "选项 D 的电路中没有电源，接的是灵敏电流计，演示导体 ab 切割磁感线产生感应电流，原理是电磁感应现象，与电流表原理不同。" }
  ],
  pitfalls: ["选项 C 和选项 D 都有蹄形磁体和金属棒，区分的关键是看电路里有没有电源：有电源的是“通电受力”（电动机和电流表），接灵敏电流计且无电源的是“磁生电”（发电机）。"],
  summary: "辨别电磁实验装置先找有没有电源：有电源且导体在磁场里动，就是通电导体在磁场中受力。"
},

"8": {
  keys: [
    { q: "两气门关闭、火花塞点火、活塞向下运动", src: "题图", m: "这三个特征合在一起，说明题图是汽油机的做功冲程。", at: [[1, "进气门和排气门都关闭，顶部火花塞产生电火花，活塞向下运动"]] },
    { goal: true, q: "与该冲程的能量转化方式相同的是", m: "先判断做功冲程把什么能转化成什么能，再找能量转化相同的选项。" }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "汽油机的四个冲程", content: "吸气冲程（进气门开、活塞向下）；压缩冲程（两气门关、活塞向上，机械能转化为内能）；做功冲程（两气门关、火花塞点火、活塞向下，内能转化为机械能）；排气冲程（排气门开、活塞向上）。" }
  ],
  idea: "先根据气门开闭、火花塞和活塞运动方向认出题图是做功冲程，明确做功冲程是把内能转化为机械能，再逐项判断四个现象的能量转化。",
  steps: [
    { title: "判断内燃机冲程", work: ["观察题图：进气门和排气门都关闭，顶部火花塞产生电火花，活塞向下运动，这是汽油机的**做功冲程**。"] },
    { title: "确定能量转化", work: ["做功冲程中，燃料燃烧产生的高温高压燃气推动活塞向下运动，把**内能转化为机械能**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "小孩从滑梯滑下时臀部发热，是克服摩擦做功，把机械能转化为内能，与做功冲程相反。" },
    { key: "B", correct: false, reason: "冬天搓手取暖是克服双手间的摩擦做功，把机械能转化为内能，与做功冲程相反。" },
    { key: "C", correct: true, reason: "酒精灯加热试管中的水产生水蒸气，水蒸气膨胀把木塞冲出，是水蒸气对外做功，把内能转化为机械能，与做功冲程相同。" },
    { key: "D", correct: false, reason: "原始人钻木取火是克服摩擦做功使木头温度升高着火，把机械能转化为内能，与做功冲程相反。" }
  ],
  pitfalls: ["不要把压缩冲程和做功冲程看反：这两个冲程都是两个气门关闭，但做功冲程活塞向下且火花塞点火，压缩冲程活塞向上且火花塞不点火。"],
  summary: "热机冲程先看气门开合，再看活塞上下；做功冲程是“内能变机械能”，压缩冲程是“机械能变内能”。"
},

"9": {
  keys: [
    { q: "电源电压保持不变", m: "总电流和总功率的变化都由总电阻决定。", at: [[3, "电源电压 $U$ 保持不变"]] },
    { q: "当滑片P向右滑动时", m: "题图中滑片 P 与变阻器右端短接，接入的是滑片 P 左侧的电阻丝，右滑时接入电阻变大。", at: [[3, "滑片 P 向右滑动，接入电路的电阻丝变长"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "串联动态电路分析", content: "电源电压 $U$ 不变时，串联总电阻 $R_{\\text{总}}$ 增大，由欧姆定律 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流 $I$ 减小；电路总功率 $P=UI$ 也跟着减小；阻值不变的灯泡两端电压 $U_{\\text{L}}=IR_{\\text{L}}$ 随电流减小而减小。" }
  ],
  idea: "先弄清三件事：灯泡 L 和滑动变阻器是串联还是并联，变阻器接入的是哪一段电阻丝，底下的电压表 V 测的是哪一段的电压。",
  figures: [{ svg: figQ9, caption: "滑片 P 右侧电阻丝被短接，接入左侧电阻丝；电压表 V 测灯 L 两端电压", legend: [{ color: "#2563eb", style: "solid", label: "滑动变阻器接入电路的部分（滑片 P 左侧），右滑时变长" }, { color: "#e11d48", style: "solid", label: "电压表 V 并联在“灯 L + S + A”两端，测灯 L 两端电压" }] }],
  steps: [
    { title: "判断连接方式与变阻器接入段", work: ["从电源正极（左长线）出发，电流依次流过灯 L、闭合的开关 S、电流表 A、滑片 P 左侧的电阻丝，最后回到电源负极，只有一条路径，所以灯 L 与滑动变阻器**串联**。", "滑片 P 右侧的电阻丝两端被导线连在一起（被短接），没有电流通过，所以接入电路的是**滑片 P 左侧**的电阻丝。"] },
    { title: "判断电压表 V 的测量对象", work: ["电压表 V 左端接在灯 L 与电源正极之间，右端接在变阻器与电流表之间。", "沿着上方的电路从电压表左端走到右端，经过灯 L、闭合开关 S 和电流表 A。闭合的开关和电流表两端几乎没有电压，所以电压表 V 测的是**灯 L 两端的电压**。"], why: "不能只看电压表画在电源和变阻器下面，就误以为电压表 V 测电源或变阻器电压；把电源和变阻器看作一组，这组外部剩下的用电器就是灯 L。" },
    { title: "判断滑片右移后的变化", work: ["滑片 P 向右滑动，接入电路的电阻丝变长，变阻器接入的电阻变大，电路总电阻 $R_{\\text{总}}$ **变大**。", "电源电压 $U$ 保持不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 可知，电路中的电流 $I$ **变小**，电流表示数变小。", "串联电路中变阻器阻值变大，分得的电压变大，所以灯 L 两端电压 $U_{\\text{L}}=U-U_{\\text{滑}}$ **变小**，电压表示数变小。", "电路的总功率 $P=UI$，电源电压 $U$ 不变、总电流 $I$ 变小，所以总功率**变小**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "电压表测的是灯 L 两端的电压。滑片右移后变阻器阻值变大、分压变大，灯 L 两端的电压变小，电压表示数应减小。" },
    { key: "B", correct: true, reason: "电源电压 $U$ 不变，电路总电流 $I$ 变小，由 $P=UI$ 可知电路的总功率变小。" },
    { key: "C", correct: false, reason: "滑动变阻器接入的是滑片 P 左侧电阻丝，滑片向右滑动时接入电阻丝变长，接入电阻变大，电路总电阻应变大。" },
    { key: "D", correct: false, reason: "电路总电阻变大、电源电压不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 可知电路电流变小，电流表示数应变小。" }
  ],
  pitfalls: ["最容易误以为电压表测滑动变阻器两端电压。看清楚：电压表左端跨过了电源，接在灯 L 和电源正极之间，所以电压表 V 和灯 L 并联，测灯 L 两端电压。"],
  summary: "动态电路先辨串并联和电压表测谁，再按“滑片移动 → 总电阻 → 总电流 → 各部分电压和总功率”的顺序推。"
},

"10": {
  keys: [
    { q: "摇得快电灯就亮。反之，电灯就暗", m: "“摇得快慢”对应的物理量是转子转速，“灯亮暗”反映的是感应电流大小。", at: [["D", "转子转速"], ["D", "感应电流大小"]] },
    { goal: true, q: "最有探究价值且易于探究的是", m: "好的科学问题要抓住物理本质，而且变量具体明确，方便直接做实验。" }
  ],
  answer: "D",
  knowledge: [
    { name: "提出可探究的科学问题", content: "由实验现象提出科学问题时，应把观察到的表面现象转化为具体物理量（自变量与因变量），问题越具体、指向物理本质，越有探究价值且易于控制变量开展实验。" }
  ],
  idea: "题干已经给出明确的现象对应关系：摇得快慢（转子转速）改变时，灯泡亮暗（感应电流大小）随之改变。挑出既指向物理本质又具体到这两个变量的选项。",
  options: [
    { key: "A", correct: false, reason: "只问灯泡为什么有时亮有时暗，停留在表面现象，没有提炼出可供实验探究的物理量关系。" },
    { key: "B", correct: false, reason: "依然停留在灯泡亮度这一表面现象，而且“哪些因素”范围太宽，没有紧扣题干里观察到的转速变化。" },
    { key: "C", correct: false, reason: "虽然提炼出了感应电流大小，但“哪些因素”过于宽泛，没有具体聚焦到“摇得快慢”这一已观察到的变量，不够易于探究。" },
    { key: "D", correct: true, reason: "把“摇得快慢”准确转化为转子转速，把“灯亮暗”准确转化为感应电流大小，紧扣物理本质且变量明确，最有探究价值且易于通过实验探究。" }
  ],
  pitfalls: ["容易在 C 和 D 之间犹豫。题干明确只改变了“摇得快慢”这一个条件，问“与哪些因素有关”范围太泛，问“感应电流大小与转子转速有何关系”更精准、更易操作。"]
},

"11": {
  keys: [
    { q: "成年人的正常体温", src: "选项 A", m: "人的正常体温一般在 36.5℃ 到 37℃ 左右。", at: [["A", "成年人的正常体温约为 37℃"]] },
    { q: "微波炉的额定功率", src: "选项 B", m: "家用大功率加热电器中，微波炉常见功率约 700W～1200W。", at: [["B", "家用微波炉的额定功率一般在 700W～1200W 左右"]] },
    { q: "卧室空调工作1h", src: "选项 C", m: "卧室空调功率约 1kW，用 $W=Pt$ 算 1h 耗电量。", at: [["C", "$W=Pt=1\\,\\text{kW}\\times1\\,\\text{h}=1\\,\\text{kW·h}$"]] },
    { q: "对人体的安全电压", src: "选项 D", m: "课本规定对人体的安全电压不高于 36V。", at: [["D", "不高于 36V"]] }
  ],
  answer: "ABCD",
  knowledge: [
    { name: "常见物理量的估测与安全电压", content: "人体正常体温约 37℃；对人体的安全电压不高于 36V；家用空调功率约 1000W（1kW），1 度电等于 $1\\,\\text{kW·h}$。" }
  ],
  idea: "把四个生活常识数据逐一与课本标准值或常见家电铭牌对照，其中耗电量用 $W=Pt$ 估算。",
  options: [
    { key: "A", correct: true, reason: "成年人的正常体温约为 37℃（口腔温度约 36.5℃～37.2℃），估测合理。" },
    { key: "B", correct: true, reason: "家用微波炉的额定功率一般在 700W～1200W 左右，估测约为 900W 合理。" },
    { key: "C", correct: true, reason: "普通卧室空调制冷功率约为 $1000\\,\\text{W}=1\\,\\text{kW}$，工作 1h 消耗的电能约 $W=Pt=1\\,\\text{kW}\\times1\\,\\text{h}=1\\,\\text{kW·h}$，也就是约 1 度电，估测合理。" },
    { key: "D", correct: true, reason: "根据安全用电常识，对人体的安全电压不高于 36V，说法正确。" }
  ],
  pitfalls: ["不要以为多选题一定不会全选。逐项核实后，四个估测值都符合实际和课本规定，应选 ABCD。", "注意区分“不高于 36V”和“等于 36V”，安全电压是“不高于 36V”。"]
},

"12": {
  keys: [
    { q: "打开电冰箱门拿取食物的情景，此时冷藏室内的照明灯亮起", m: "灯由门开关单独控制，压缩机按温度自动启停，两者工作互不影响。", at: [["D", "压缩机和照明灯独立工作、互不影响"]] },
    { q: "三孔插座中间地线连着金属外壳并接地", src: "题图", m: "外壳接地后，即使漏电，电流会顺着地线流向大地，保护人体安全。", at: [["B", "金属外壳通过地线与大地相连"]] }
  ],
  answer: "BD",
  knowledge: [
    { name: "安全用电与接地保护", content: "有金属外壳的大功率家用电器必须使用三孔插座，将金属外壳接地。一旦火线破损碰壳，电流经地线流入大地，避免人体触电；绝缘层破损的导线不能继续使用。" },
    { name: "改变内能的两种方式与串并联判断", content: "改变物体内能有做功和热传递两种方式；各用电器独立工作、互不影响就是并联。" }
  ],
  idea: "逐项从安全用电、金属外壳接地原理、内能改变方式和家庭电路连接方式四个角度判断。",
  options: [
    { key: "A", correct: false, reason: "导线绝缘层破损后内部金属线裸露，容易导致人体触电或火线与零线直接接触发生短路，必须立即停止使用并更换，不能继续使用。" },
    { key: "B", correct: true, reason: "电冰箱金属外壳通过地线与大地相连，一旦外壳漏电，电流会经电阻很小的地线导入大地，外壳与大地间几乎没有电压，人接触外壳不会触电。" },
    { key: "C", correct: false, reason: "电冰箱是靠制冷剂汽化吸收冰箱内热量，使食物放出热量、温度降低，所以电冰箱内的食物是通过**热传递**改变内能的，不是通过电流直接对食物做功。" },
    { key: "D", correct: true, reason: "打开冰箱门时不管压缩机是否在运转，照明灯都会亮；关上门灯灭后，压缩机仍可正常运转制冷。压缩机和照明灯独立工作、互不影响，所以压缩机和照明灯是并联的。" }
  ],
  pitfalls: ["容易被 C 项迷惑：电冰箱工作确实消耗电能、电流在做功，但这是压缩机把电能转化为机械能驱动制冷循环；对**冰箱里的食物**来说，食物降温放热是热传递。"]
},

"13": {
  keys: [
    { q: "图甲：四根金属丝接在同一电路中", src: "题图", m: "探究影响导体电阻大小的因素，要用控制变量法。", at: [["A", "材料、横截面积相同时，导体越长电阻越大"]] },
    { q: "图乙：通电螺线管周围铁屑分布", src: "题图", m: "铁屑排布形状与条形磁体周围铁屑排布一致。", at: [["B", "铁屑在通电螺线管外部的排布形状与条形磁体周围相似"]] },
    { q: "图丙：密闭空气盒与 U 形管相连", src: "题图", m: "电流产热越多，密闭空气膨胀越明显，U 形管液面高度差越大（转换法）。", at: [["C", "U 形管两侧液面的高度差越大"]] },
    { q: "图丁：定值电阻串联变阻器测电压与电流", src: "题图", m: "探究电流与电压的关系，电压是原因、电流是结果，因果不能倒置。", at: [["D", "电压是形成电流的原因"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "影响电阻的因素与欧姆定律的因果表述", content: "导体电阻与材料、长度、横截面积和温度有关：材料、横截面积相同时，长度越大电阻越大。欧姆定律的结论必须写成“**电阻一定时，通过导体的电流与导体两端的电压成正比**”，不能说电压与电流成正比。" },
    { name: "通电螺线管磁场与焦耳定律实验", content: "通电螺线管外部的磁场与条形磁体的磁场相似；探究焦耳定律时，用密闭容器相连的 U 形管液面高度差来直观反映电流产生热量的多少（转换法）。" }
  ],
  idea: "先认出甲、乙、丙、丁四个课本经典实验各自在研究什么，再逐字检查每个选项的物理结论是否严谨、因果关系有没有说反。",
  options: [
    { key: "A", correct: true, reason: "图甲探究影响电阻大小的因素，在材料、横截面积相同时，导体越长电阻越大，结论正确。" },
    { key: "B", correct: true, reason: "图乙中撒在玻璃板上的铁屑在通电螺线管外部的排布形状与条形磁体周围相似，说明通电螺线管外部磁场与条形磁体磁场相似。" },
    { key: "C", correct: true, reason: "图丙是探究焦耳定律的装置，电阻丝发热使密闭空气受热膨胀，产生的热量越多，空气膨胀越明显，U 形管两侧液面的高度差越大，所以液面高度差可以反映电流产生热量的多少。" },
    { key: "D", correct: false, reason: "图丁探究电流与电压的关系，结论有两处错误：一是缺少“电阻一定时”的前提，二是把因果关系说反了。电压是形成电流的原因，正确说法是“电阻一定时，通过导体的电流与导体两端的电压成正比”。" }
  ],
  pitfalls: ["D 项是最经典的文字陷阱：数学上 $U$ 和 $I$ 成比例，但物理上电压由电源和电路决定，电流随电压变化，绝不能写成“电压与电流成正比”。"]
},

"14": {
  keys: [
    { q: "电视屏幕沾灰尘", src: "选项 A", m: "工作中的电视屏幕带静电，带电体能吸引轻小物体。", at: [["A", "带电体具有吸引轻小物体的性质"]] },
    { q: "一定发生短路", src: "选项 B", m: "“一定”往往有例外：空气开关跳闸是因为总电流过大，有两个可能原因。", at: [["B", "总电流过大有两个原因"]] },
    { q: "指南针N极指北", src: "选项 C", m: "地球本身是大磁体，地磁南极在地理北极附近。", at: [["C", "地磁场的 S 极在地理北极附近"]] },
    { q: "超导材料输送电能", src: "选项 D", m: "超导体电阻为零，由 $Q=I^2Rt$ 知输电线不会因发热损耗电能。", at: [["D", "超导材料的电阻为零"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "家庭电路电流过大的原因", content: "空气开关跳闸是因为电路总电流过大，原因有两种：①发生短路；②同时工作的用电器总功率过大。" },
    { name: "静电性质、地磁场与超导体", content: "带电体能吸引轻小物体；地磁南极在地理北极附近，指南针靠异名磁极相互吸引指明方向；超导材料在超导状态下电阻为零，通电不发热。" }
  ],
  idea: "逐项核对静电、安全用电、地磁场和超导材料四个基本知识点，特别留意 B 项里的“一定”。",
  options: [
    { key: "A", correct: true, reason: "电视屏幕工作时会带静电，带电体具有吸引轻小物体的性质，所以容易沾上空气中的灰尘。" },
    { key: "B", correct: false, reason: "空气开关跳闸是因为电路中总电流过大，而总电流过大有两个原因：一是电路发生短路，二是用电器总功率过大。不能推测一定发生了短路。" },
    { key: "C", correct: true, reason: "地磁场的 S 极在地理北极附近，指南针的 N 极与地磁 S 极是异名磁极，因异名磁极相互吸引，指南针 N 极指向北方。" },
    { key: "D", correct: true, reason: "超导材料的电阻为零，根据焦耳定律 $Q=I^2Rt$，用来远距离输电时导线上几乎不产生热量，可大大减少电能损失。" }
  ],
  pitfalls: ["看到“空气开关跳闸”只想到短路，漏掉了“用电器总功率过大”这一常见原因。"]
},

"15": {
  keys: [
    { q: "从下水库向上水库抽水蓄能", m: "用电把水抽到高处，水的位置变高、重力势能增大，是电能转化为机械能。", at: [["C", "把水从低处抽到高处"]] },
    { q: "向下水库放水发电", m: "高处的水流下来推动发电机发电，是水的机械能（重力势能）转化为电能。", at: [["D", "上水库高处的水流下来推动水轮机发电"]] }
  ],
  answer: "BC",
  knowledge: [
    { name: "常见发电与抽水蓄能的能量转化", content: "光伏发电把光能（太阳能）转化为电能；风力发电把风的机械能转化为电能；抽水蓄能时电机抽水把电能转化为水的机械能，放水发电把水的机械能转化为电能。" }
  ],
  idea: "看清每一个过程消耗了什么能量、得到了什么能量，再核对选项里写得对不对。",
  options: [
    { key: "A", correct: false, reason: "光伏发电（太阳能电池）是把光能（太阳能）直接转化为**电能**，不是化学能。" },
    { key: "B", correct: true, reason: "风力发电利用流动的空气（风）推动叶轮旋转带动发电机发电，把风的机械能转化为电能。" },
    { key: "C", correct: true, reason: "电机抽水时消耗电网过剩的电能，把水从低处抽到高处的上水库，水的重力势能（机械能）增大，是将电能转化为机械能。" },
    { key: "D", correct: false, reason: "抽水蓄能电站放水发电是利用上水库高处的水流下来推动水轮机发电，把水的**重力势能（机械能）**转化为电能，不是潮汐能（潮汐能来自海水涨落）。" }
  ],
  pitfalls: ["不要把水力发电、抽水蓄能放水发电和潮汐发电混为一谈：水库上下落差靠的是水的重力势能，潮汐能特指海洋潮水涨落产生的能量。"]
},

"16": {
  keys: [
    { q: "集成电路板上的芯片", m: "芯片的核心元件是二极管、三极管等，由硅等半导体材料制成。", at: [[1, "主要由硅等**半导体**材料制成"]] },
    { q: "通过无线信号接收器接收和发射", m: "日常无线通信（如 Wi-Fi、蓝牙、遥控无线信号）都靠电磁波传输信息。", at: [[2, "依靠**电磁波**来接收和发射"]] }
  ],
  crux: 1,
  answer: "半导体；电磁波",
  knowledge: [
    { name: "半导体材料与电磁波通信", content: "导电性能介于导体和绝缘体之间的材料叫半导体（如硅、锗），用来制造集成电路芯片和发光二极管；电磁波传播不需要介质且传播速度快，广泛用于无线通信。" }
  ],
  idea: "第一空回忆芯片的制作材料，第二空根据“无线信号数据传输”判断所用波的种类。",
  steps: [
    { title: "判断芯片材料", work: ["集成电路板上的芯片内部集成了大量微型电子元件，主要由硅等**半导体**材料制成。"] },
    { title: "判断数据传输载体", work: ["机器狗的无线信号接收器进行远距离、高速无线通信，依靠**电磁波**来接收和发射数据；超声波和次声波都是声波，传播慢且易衰减，不用于这类无线电数据传输。"] }
  ],
  pitfalls: ["不要把芯片材料写成“超导”材料。超导体目前主要用于超导磁体、磁悬浮等低温强磁场领域，电脑和机器人的芯片用的是半导体。"]
},

"17": {
  keys: [
    { q: "核电站", m: "目前人类建成的核电站都是利用可控的核裂变发电。", at: [[1, "利用可控的**核裂变**释放核能"]] },
    { q: "无法自动汇集起来转化为蒸汽轮机为其提供的机械能", m: "能量转化只能朝一定方向自发进行，不能自动逆转，体现了方向性。", at: [[2, "能量的转化和转移具有**方向性**"]] }
  ],
  crux: 2,
  answer: "核裂变；方向性",
  knowledge: [
    { name: "核能发电与能量转化的方向性", content: "目前核电站利用重核的**核裂变**发电（核聚变目前尚无法稳定可控商用发电）；能量虽然总量守恒，但能量的转化和转移具有**方向性**，散失到环境中的内能无法自发重新变成机械能。" }
  ],
  idea: "第一空区分核裂变与核聚变在核电站中的应用；第二空抓住“无法自动汇集起来转化”对应能量转化的方向性。",
  steps: [
    { title: "确定核电站获取能量的方式", work: ["观察题图流程图，核反应堆把核能转化为内能，再驱动汽轮机和发电机发电。目前所有商用核电站都是利用可控的**核裂变**释放核能。"] },
    { title: "确定能量转化的特点", work: ["摩擦使一部分机械能转化为内能散失掉，这些内能无法自发汇集起来再变回机械能，说明能量的转化和转移具有**方向性**。"] }
  ],
  pitfalls: ["核裂变和核聚变不要写混：核电站、原子弹是核裂变；太阳内部、氢弹是核聚变。"]
},

"18": {
  keys: [
    { q: "烧杯中的水在沸腾过程中", m: "液体沸腾时继续吸热，但温度保持在沸点不变。", at: [[1, "但烧杯中水的温度保持**不变**"]] },
    { q: "试管中的水无法持续吸热，不会沸腾", m: "要让试管里的水沸腾，必须让烧杯中水的沸点高于试管中水的沸点。", at: [[2, "必须让烧杯中水的沸点高于试管中水的沸点"]] },
    { goal: true, q: "采取密封", m: "液体沸点随液面上方气压升高而升高，要提高谁的沸点就密封谁。" }
  ],
  crux: 2,
  answer: "不变；烧杯",
  knowledge: [
    { name: "液体沸腾的条件与沸点跟气压的关系", content: "沸腾需要同时满足两个条件：①温度达到沸点；②能够继续吸热。液面上方气压越高，液体的沸点越高。" }
  ],
  idea: "先用“水沸腾时温度不变”解释第一空；再思考怎样让烧杯里的水温度超过 100℃，使试管里的水既能达到 100℃ 又能继续吸热。",
  steps: [
    { title: "分析第一空：烧杯中水沸腾时的温度", work: ["在 1 个标准大气压下，烧杯中的水达到 100℃ 开始沸腾，沸腾过程中虽然酒精灯一直在加热，但烧杯中水的温度保持**不变**（一直是 100℃）。", "试管中的水吸热后温度也能升到 100℃，但此时试管内外的温度都是 100℃，没有温度差，试管中的水不能再从烧杯的水中吸热，所以不会沸腾。"] },
    { title: "分析第二空：怎样使试管中的水沸腾", work: ["要让试管里的水在达到沸点后还能继续吸热，必须让烧杯中水的沸点高于试管中水的沸点。", "气压越高，水的沸点越高。如果只密封**烧杯**（试管口仍然敞开与大气相通），烧杯内水面上方水蒸气增多、气压增大，烧杯中水的沸点升高到 100℃ 以上；而试管内水面仍是 1 个标准大气压，沸点仍是 100℃。", "这样烧杯中水的温度高于 100℃，试管中的水升到 100℃ 后还能继续吸热，就会沸腾。"], why: "如果只密封试管，试管内气压升高、沸点高于 100℃，而烧杯水温最高只有 100℃，试管里的水连沸点都达不到；如果烧杯和试管都密封，无法保证烧杯气压一定高于试管气压，也不能保证试管沸腾。" }
  ],
  pitfalls: ["容易误选“试管”或“烧杯和试管”。记住目标：我们要提高**烧杯**中水的沸点、同时保持**试管**中水的沸点较低，所以只能密封烧杯。"],
  summary: "热传递必须有温度差；“烧杯套试管”要让里面沸腾，核心是让外面液体的沸点高于里面液体的沸点。"
},

"19": {
  keys: [
    { q: "磁体的下端为S极", m: "判断出电磁铁上端的磁极后，用磁极间相互作用决定是吸引还是排斥。", at: [[3, "上方条形磁体的下端是 S 极"]] },
    { q: "电源左长右短且螺线管正面绕线左下低、右上高", src: "题图", m: "左长线为正极，电流从螺线管上端流入，在正面由右向左流动。", at: [[1, "电流从电源左端正极流出，向上进入螺线管上端"], [2, "正面每一圈导线中的电流都由右向左"]] },
    { q: "增强电磁铁的磁性", m: "线圈匝数和铁芯不变，要增强磁性就需要增大电路中的电流，即减小变阻器接入电阻。", at: [[4, "要增强电磁铁磁性，需增大电路中的电流"]] }
  ],
  crux: 2,
  answer: "变小；左",
  knowledge: [
    { name: "安培定则（右手螺旋定则）", content: "用右手握住通电螺线管，让弯曲的四指指向螺线管中电流的方向，大拇指所指的那一端就是通电螺线管的 N 极。" },
    { name: "影响电磁铁磁性强弱的因素", content: "线圈匝数和铁芯一定时，通过电磁铁的电流越大，电磁铁的磁性越强。" }
  ],
  idea: "先根据电源正负极和绕线方向判断螺线管正面的电流方向，用安培定则判出电磁铁的 N、S 极，再看电磁铁与上方条形磁体是吸引还是排斥；最后看滑片怎样移能让电流变大。",
  figures: [{ svg: figQ19, caption: "闭合开关后螺线管正面电流向左，右手拇指向下指 N 极，上端为 S 极排斥条形磁体", legend: [{ color: "#e11d48", style: "solid", label: "电流方向（正面由右向左）及对条形磁体向上的排斥力" }, { color: "#2563eb", style: "solid", label: "右手拇指指向下端 N 极，以及变阻器左侧接入段与左移方向" }] }],
  steps: [
    { title: "确定电源极性与电流入口", work: ["观察题图底部电源：左边竖线长是正极，右边竖线短是负极。", "闭合开关后，电流从电源左端正极流出，向上进入螺线管上端，最后从螺线管下端右引线流出，经滑动变阻器和开关回到电源负极。"] },
    { title: "用安培定则判断电磁铁磁极", work: ["仔细看题图螺线管的立体绕法：上端导线绕到铁芯背面后，从右侧转到正面并斜向左下方绕过铁芯，因此正面每一圈导线中的电流都由右向左。", "用右手握住螺线管，让四指顺着正面由右向左的电流方向弯曲，大拇指指向**下端**，说明电磁铁下端是 N 极、**上端是 S 极**。"] },
    { title: "判断弹簧长度的变化", work: ["上方条形磁体的下端是 S 极，电磁铁的上端也是 S 极，同名磁极相互**排斥**。", "条形磁体受到向上的排斥力，弹簧向下的拉力变小，所以弹簧的长度会**变小**。"] },
    { title: "确定滑片移动方向", work: ["观察滑动变阻器接线：左端接螺线管，滑片 P 连右端回开关，所以接入电路的是**滑片 P 左侧**的电阻丝。", "要增强电磁铁磁性，需增大电路中的电流，应减小滑动变阻器接入电路的电阻，所以滑片 P 应向**左**移动。"] }
  ],
  pitfalls: ["最容易看错螺线管的立体绕向：先看清楚顶端的水平导线是进入正面还是绕到背面，再看正面斜线的倾斜方向，不能想当然。", "安培定则一定用右手，用左手会把 N、S 极判反。"],
  summary: "电磁铁弹簧题按四步做：认电源正负极 → 看正面电流左右 → 右手定磁极 → 由吸引或排斥定弹簧长短。"
},

"20": {
  keys: [
    { q: "（相当于开关“S甲”闭合），电路导通，乙方指示灯L乙亮", m: "开关 S甲 单独控制指示灯 L乙，两者要串联在同一条支路上。", at: [[1, "开关 $\\text{S}_{\\text{甲}}$ 与指示灯 $\\text{L}_{\\text{乙}}$ 必须**串联**"]] },
    { q: "（相当于开关“S乙”闭合），电路导通，甲方指示灯L甲亮", m: "开关 S乙 单独控制指示灯 L甲，两者要串联在另一条支路上。", at: [[1, "开关 $\\text{S}_{\\text{乙}}$ 与指示灯 $\\text{L}_{\\text{甲}}$ 必须**串联**"]] },
    { goal: true, q: "画出能反映得分原理的电路图", m: "两条支路互不影响，并联接在同一个电源两端。" }
  ],
  crux: 2,
  answer: "将开关 $\\text{S}_{\\text{甲}}$ 与指示灯 $\\text{L}_{\\text{乙}}$ 串联为一条支路，开关 $\\text{S}_{\\text{乙}}$ 与指示灯 $\\text{L}_{\\text{甲}}$ 串联为另一条支路，两条支路并联接在电源两端。",
  knowledge: [
    { name: "串并联电路设计", content: "开关与它所控制的用电器串联；两个用电器可以各自独立亮灭、互不影响时，它们所在的支路必须并联接在电源两端。" }
  ],
  idea: "先理清哪个开关控制哪盏灯（注意是交叉对应：甲的开关控制乙的灯），再把两条独立工作的支路并联起来接到电源两端。",
  figures: [{ svg: figQ20, caption: "两条并联支路互不影响：S甲 控制 L乙，S乙 控制 L甲", legend: [{ color: "#e11d48", style: "solid", label: "甲击中乙的支路：开关 S甲 与乙方指示灯 L乙 串联" }, { color: "#2563eb", style: "solid", label: "乙击中甲的支路：开关 S乙 与甲方指示灯 L甲 串联" }] }],
  steps: [
    { title: "确定每条支路的串联组合", work: ["甲击中乙（$\\text{S}_{\\text{甲}}$ 闭合）时只有 $\\text{L}_{\\text{乙}}$ 亮，说明开关 $\\text{S}_{\\text{甲}}$ 与指示灯 $\\text{L}_{\\text{乙}}$ 必须**串联**。", "乙击中甲（$\\text{S}_{\\text{乙}}$ 闭合）时只有 $\\text{L}_{\\text{甲}}$ 亮，说明开关 $\\text{S}_{\\text{乙}}$ 与指示灯 $\\text{L}_{\\text{甲}}$ 必须**串联**。"] },
    { title: "确定两条支路的连接方式", work: ["比赛时甲击中乙与乙击中甲可以分别发生，也可以同时发生，两盏指示灯亮灭互不影响，所以把上述两条支路**并联**接在电源两端。"], why: "如果把两盏灯串联，只有两个开关同时闭合时灯才会亮，不符合一方击中就亮灯的要求。" }
  ],
  scoring: ["参考分法（共 3 分）：画对“$\\text{S}_{\\text{甲}}$ 与 $\\text{L}_{\\text{乙}}$ 串联”支路和“$\\text{S}_{\\text{乙}}$ 与 $\\text{L}_{\\text{甲}}$ 串联”支路各 1 分；两条支路正确并联接在电源两端且电路符号规范、节点清晰 1 分。"],
  check: "代入检验：只闭合 $\\text{S}_{\\text{甲}}$ 时只有 $\\text{L}_{\\text{乙}}$ 亮；只闭合 $\\text{S}_{\\text{乙}}$ 时只有 $\\text{L}_{\\text{甲}}$ 亮；两个开关同时闭合时两灯都亮，与题目给定的亮灯得分要求完全一致。",
  pitfalls: ["最容易画成 $\\text{S}_{\\text{甲}}$ 控制 $\\text{L}_{\\text{甲}}$、$\\text{S}_{\\text{乙}}$ 控制 $\\text{L}_{\\text{乙}}$。审题时一定圈出“$\\text{S}_{\\text{甲}}$ 闭合……$\\text{L}_{\\text{乙}}$ 亮”，不要凭习惯配对。", "两条导线交叉连接处记得画实心节点，不能漏画电源符号。"]
},

"21": {
  keys: [
    { q: "只需要一个开关就能控制", m: "一个开关同时管两盏灯，开关 S 要接在干路上。", at: [[1, "开关 S 要串联在**干路**上"]] },
    { q: "两灯工作时互不影响", m: "一盏灯坏了另一盏还能亮，两盏日光灯必须并联。", at: [[1, "两盏日光灯必须**并联**"]] },
    { q: "符合安全用电原则", m: "开关必须接在火线与用电器之间，断开开关时灯不带电。", at: [[2, "干路开关 S 必须接在**火线**一侧"]] }
  ],
  crux: 2,
  answer: "将开关 S 接在火线上，两盏日光灯并联接在开关 S 与零线之间。",
  knowledge: [
    { name: "家庭照明电路的安全连接", content: "家庭电路中各照明灯之间并联，互不影响；控制电灯的开关必须接在**火线**与电灯之间，电灯的另一端接**零线**。" }
  ],
  idea: "先由“互不影响”定两灯并联，由“一个开关控制”定开关在干路，最后按安全用电原则把开关接在火线上、两灯另一端汇合接零线。",
  figures: [{ svg: figQ21, caption: "火线先经过干路开关 S，再并联接入两盏日光灯，最后汇合回零线", legend: [{ color: "#e11d48", style: "solid", label: "补画电路：开关 S 接火线，两盏并联日光灯 L₁、L₂ 接在开关与零线之间" }] }],
  steps: [
    { title: "确定两灯和开关的串并联关系", work: ["两盏日光灯工作时互不影响，所以两盏日光灯必须**并联**。", "一个开关要同时控制两盏灯的亮和灭，开关 S 要串联在**干路**上。"] },
    { title: "按安全用电原则接入火线与零线", work: ["为了在断开开关检修灯具时灯泡不带电、防止触电，干路开关 S 必须接在**火线**一侧。", "从火线引出导线（接点画实心圆点）先接开关 S，从开关另一端分出两条支路分别接灯 $\\text{L}_1$ 和灯 $\\text{L}_2$，再将两灯的另一端汇合后接到**零线**上（接点画实心圆点），不与地线相连。"], why: "导线跨过零线或地线而不相连的地方绝对不能画实心圆点，否则就表示导线接通短路或漏电了。" }
  ],
  scoring: ["参考分法（共 3 分）：两盏日光灯正确并联 1 分；开关 S 串联在干路并接在火线一侧 1 分；导线连接火线、零线的实心节点清晰规范且未误连地线 1 分。"],
  check: "闭合开关 S，电流从火线经 S 分两路通过 $\\text{L}_1$、$\\text{L}_2$ 回到零线，两灯互不影响；断开开关 S，两灯均与火线断开不带电，符合安全用电原则。",
  pitfalls: ["把开关画在零线一侧，断开开关后灯具仍然连着火线，容易发生触电危险。", "导线横跨地线或零线时误画了实心圆点。只有在真正需要接通的导线连接处才画圆点。"]
},

"22": {
  keys: [
    { q: "柴油的热值为4.3×10⁷J/kg", m: "已知燃料的热值 $q=4.3\\times10^7\\,\\text{J/kg}$。", at: [[1, "$q=4.3\\times10^7\\,\\text{J/kg}$"]] },
    { q: "4kg柴油完全燃烧", m: "已知柴油的质量 $m=4\\,\\text{kg}$，且是完全燃烧，可以直接用放热公式。", at: [[1, "$m=4\\,\\text{kg}$"]] },
    { goal: true, q: "释放的热量", m: "代入 $Q_{\\text{放}}=mq$ 计算即可。" }
  ],
  crux: 2,
  end: [2, "$Q_{\\text{放}}=mq=4\\,\\text{kg}\\times4.3\\times10^7\\,\\text{J/kg}=1.72\\times10^8\\,\\text{J}$"],
  answer: "$1.72\\times10^8\\,\\text{J}$",
  knowledge: [
    { name: "燃料完全燃烧放热公式", content: "固体或液体燃料完全燃烧放出的热量 $Q_{\\text{放}}=mq$，其中 $m$ 是燃料质量（单位 $\\text{kg}$），$q$ 是燃料热值（单位 $\\text{J/kg}$），$Q_{\\text{放}}$ 的单位是 $\\text{J}$。" }
  ],
  idea: "质量单位是 $\\text{kg}$，热值单位是 $\\text{J/kg}$，单位已经统一，直接代入 $Q_{\\text{放}}=mq$ 计算，并把结果写成标准科学记数法。",
  steps: [
    { title: "列出已知量", work: ["柴油的质量 $m=4\\,\\text{kg}$，柴油的热值 $q=4.3\\times10^7\\,\\text{J/kg}$。"] },
    { title: "代入公式计算", work: ["$Q_{\\text{放}}=mq=4\\,\\text{kg}\\times4.3\\times10^7\\,\\text{J/kg}=1.72\\times10^8\\,\\text{J}$", "答：4kg 柴油完全燃烧释放的热量为 $1.72\\times10^8\\,\\text{J}$。"], why: "$4\\,\\text{kg}\\times4.3\\times10^7\\,\\text{J/kg}=17.2\\times10^7\\,\\text{J}$，再改写成标准科学记数法 $1.72\\times10^8\\,\\text{J}$。" }
  ],
  check: "1kg 柴油完全燃烧放热 $4.3\\times10^7\\,\\text{J}$，4kg 柴油放热是 1kg 柴油的 4 倍，约 $1.7\\times10^8\\,\\text{J}$，与 $\\dfrac{1.72\\times10^8\\,\\text{J}}{4\\,\\text{kg}}=4.3\\times10^7\\,\\text{J/kg}$ 一致。",
  scoring: ["参考分法（共 2 分）：写出公式 $Q_{\\text{放}}=mq$ 1 分；代入带单位数据并得出结果 $1.72\\times10^8\\,\\text{J}$ 1 分。"],
  pitfalls: ["把 $17.2\\times10^7\\,\\text{J}$ 化为科学记数法时指数写错：小数点向左移 1 位，10 的指数要加 1，变成 $1.72\\times10^8\\,\\text{J}$。"]
},

"23": {
  keys: [
    { q: "定值电阻R₂的阻值为30Ω", m: "只闭合 S 时只有 R₂ 接入，用通过 R₂ 的电流乘 30Ω 就能算出电源电压。", at: [[2, "电阻 $R_2=30\\,\\Omega$"]] },
    { q: "只闭合开关S或同时闭合开关S、S₁", m: "只闭合 S 时电流表测 R₂ 的支路电流；两开关都闭合时 R₁、R₂ 并联，电流表测干路总电流。", at: [[1, "只闭合开关 S 时，电路中只有 $R_2$ 接入"]] },
    { q: "电流表所选量程不同，但是其指针都在同一位置", m: "干路电流大于支路电流，所以小电流读 0～0.6A 量程，大电流读 0～3A 量程。", at: [[1, "所以只闭合 S 时选小量程（0～0.6A），同时闭合 S、$\\text{S}_1$ 时选大量程（0～3A）"]] },
    { q: "通电300s", m: "通电时间 $t=300\\,\\text{s}$，用于计算 R₁ 消耗的电能。", at: [[4, "通电时间 $t=300\\,\\text{s}$"]] },
    { goal: true, q: "（1）电源电压U是多少？", m: "用只闭合 S 时的电流与 R₂ 阻值求电源电压，再由干路和支路电流差求 R₁ 的电能。" }
  ],
  crux: 1,
  end: [4, "$W_1=UI_1t=9\\,\\text{V}\\times1.2\\,\\text{A}\\times300\\,\\text{s}=3240\\,\\text{J}$"],
  answer: "（1）9V；（2）3240J",
  knowledge: [
    { name: "并联电路规律与双量程电流表读数", content: "并联电路各支路两端电压都等于电源电压，各支路工作互不影响，干路电流等于各支路电流之和（$I=I_1+I_2$）。电流表同一指针位置，0～3A 量程的读数是 0～0.6A 量程读数的 5 倍。" },
    { name: "欧姆定律与电功", content: "由 $I=\\dfrac{U}{R}$ 变形得 $U=IR$；电阻消耗的电能 $W=UIt$（$U$ 单位 $\\text{V}$，$I$ 单位 $\\text{A}$，$t$ 单位 $\\text{s}$，$W$ 单位 $\\text{J}$）。" }
  ],
  idea: "先根据图甲分析两种开关状态下电路的连接和电流表测谁，确定两次对应的量程并从图乙读出两个电流值；再用 $U=I_2R_2$ 求电源电压，用干路电流减去 $I_2$ 得到 $I_1$，最后用 $W_1=UI_1t$ 求 $R_1$ 消耗的电能。",
  figures: [{ svg: figQ23, caption: "左图：只闭合 S，仅 R₂ 接入；右图：同时闭合 S、S₁，R₁ 与 R₂ 并联", legend: [{ color: "#2563eb", style: "solid", label: "通过 R₂ 的电流 $I_2=0.3\\,\\text{A}$（两次保持不变）" }, { color: "#e11d48", style: "solid", label: "闭合 S₁ 后新增的 R₁ 支路电流 $I_1=1.2\\,\\text{A}$" }, { color: "#64748b", style: "dashed", label: "断开未接入的支路及左右分区线" }] }],
  steps: [
    { title: "判断两种状态的电流表量程并读数", work: ["观察图甲：只闭合开关 S 时，电路中只有 $R_2$ 接入，电流表 A 测通过 $R_2$ 的电流 $I_2$。", "同时闭合开关 S、$\\text{S}_1$ 时，$R_1$ 与 $R_2$ 并联，电流表 A 在干路测总电流 $I=I_1+I_2$。", "因为并联干路总电流大于支路电流（$I>I_2$），所以只闭合 S 时选小量程（0～0.6A），同时闭合 S、$\\text{S}_1$ 时选大量程（0～3A）。", "观察图乙表盘：指针正好指在正中间大刻度线处。小量程 0～0.6A 每小格 0.02A，读出 $I_2=0.3\\,\\text{A}$；大量程 0～3A 每小格 0.1A，读出干路电流 $I=1.5\\,\\text{A}$。"] },
    { title: "第 (1) 问：求电源电压 U", work: ["只闭合 S 时，$R_2$ 两端电压等于电源电压 $U$，已知通过 $R_2$ 的电流 $I_2=0.3\\,\\text{A}$、电阻 $R_2=30\\,\\Omega$。", "$U=I_2R_2=0.3\\,\\text{A}\\times30\\,\\Omega=9\\,\\text{V}$"] },
    { title: "第 (2) 问：求通过 R₁ 的电流 I₁", work: ["同时闭合 S、$\\text{S}_1$ 时，$R_1$ 与 $R_2$ 并联，电源电压不变，并联各支路互不影响，所以通过 $R_2$ 的电流仍为 $I_2=0.3\\,\\text{A}$。", "$I_1=I-I_2=1.5\\,\\text{A}-0.3\\,\\text{A}=1.2\\,\\text{A}$"], why: "并联电路中干路电流等于各支路电流之和。" },
    { title: "第 (2) 问：求 R₁ 消耗的电能 W₁", work: ["$R_1$ 两端电压等于电源电压 $U=9\\,\\text{V}$，通过 $R_1$ 的电流 $I_1=1.2\\,\\text{A}$，通电时间 $t=300\\,\\text{s}$。", "$W_1=UI_1t=9\\,\\text{V}\\times1.2\\,\\text{A}\\times300\\,\\text{s}=3240\\,\\text{J}$", "答：（1）电源电压 $U$ 为 $9\\,\\text{V}$；（2）定值电阻 $R_1$ 通电 300s 消耗的电能为 $3240\\,\\text{J}$。"] }
  ],
  check: "先算 $R_1=\\dfrac{U}{I_1}=\\dfrac{9\\,\\text{V}}{1.2\\,\\text{A}}=7.5\\,\\Omega$，再用 $W_1=I_1^2R_1t=(1.2\\,\\text{A})^2\\times7.5\\,\\Omega\\times300\\,\\text{s}=3240\\,\\text{J}$，结果完全一致。",
  scoring: ["参考分法（共 5 分）：第 (1) 问正确读出 $I_2=0.3\\,\\text{A}$ 得 1 分，列出 $U=I_2R_2$ 并算出 $9\\,\\text{V}$ 得 1 分；第 (2) 问读出 $I=1.5\\,\\text{A}$ 并算出 $I_1=1.2\\,\\text{A}$ 得 1 分，写出公式 $W_1=UI_1t$ 得 1 分，代入带单位数据算出 $3240\\,\\text{J}$ 得 1 分。"],
  pitfalls: ["算第 (2) 问时直接用干路电流 $1.5\\,\\text{A}$ 代入 $W=UIt$。用 $1.5\\,\\text{A}$ 算出来的是整个电路消耗的总电能 $4050\\,\\text{J}$，不是 $R_1$ 单独消耗的电能。", "表盘读数看错分度值：图乙指针在 0.2 和 0.4 正中间，是 0.3A，不是 0.25A。"],
  summary: "并联电路双量程同一指针题：单支路用小量程，干路用大量程，干路电流与单支路电流之差就是新接入支路的电流。"
},

"24": {
  keys: [
    { q: "快挡功率为80W，打印2min", m: "已知快挡功率 $P_{\\text{快}}=80\\,\\text{W}$，时间 $t=2\\,\\text{min}=120\\,\\text{s}$，用于求消耗的电能。", at: [[2, "时间先换算为秒：$t=2\\,\\text{min}=120\\,\\text{s}$"]] },
    { q: "0.015kg的塑胶从20℃加热到260℃", m: "塑胶质量 $m=0.015\\,\\text{kg}$，初温 $t_0=20\\,^\\circ\\text{C}$，末温 $t_{\\text{末}}=260\\,^\\circ\\text{C}$。", at: [[1, "塑胶初温 $t_0=20\\,^\\circ\\text{C}$，末温 $t_{\\text{末}}=260\\,^\\circ\\text{C}$"]] },
    { q: "塑胶的比热容为2×10³J/(kg·℃)", m: "已知比热容 $c$，代入 $Q_{\\text{吸}}=cm(t_{\\text{末}}-t_0)$ 即可求吸热。", at: [[1, "比热容 $c=2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"]] },
    { q: "慢挡功率为22W", m: "由图乙先判出慢挡时 R₁ 与 R₂ 串联，再用 $I=\\dfrac{P_{\\text{慢}}}{U}$ 求电流。", at: [[4, "慢挡总功率 $P_{\\text{慢}}=22\\,\\text{W}$"]] },
    { q: "电源电压 220V 及旋转开关接法", src: "题图乙", m: "开关接 1、2 时 R₁、R₂ 串联为慢挡；接 2、3 时 R₁ 被短接，只有 R₂ 接入为快挡。", at: [[4, "旋转开关 S 接触点 1、2 时，$R_1$ 与 $R_2$ 串联"]] }
  ],
  crux: 4,
  end: [4, "$I_1=I_{\\text{慢}}=\\dfrac{P_{\\text{慢}}}{U}=\\dfrac{22\\,\\text{W}}{220\\,\\text{V}}=0.1\\,\\text{A}$"],
  answer: "（1）7200J；（2）9600J；（3）75%；（4）0.1A",
  knowledge: [
    { name: "吸热公式与电热效率", content: "物体升温吸收的热量 $Q_{\\text{吸}}=cm(t_{\\text{末}}-t_0)$；用电器消耗的电能 $W=Pt$（时间用秒）；加热热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{W}\\times100\\%$。" },
    { name: "多挡位电热器的挡位判断", content: "电源电压 $U$ 一定时，由 $P=\\dfrac{U^2}{R}$ 可知，电路总电阻越大，总功率越小（慢挡/低温挡）；总电阻越小，总功率越大（快挡/高温挡）。串联电路电流处处相等。" }
  ],
  idea: "前 3 问依次用吸热公式、电功公式和效率公式计算，注意把 2min 换成 120s；第 4 问先从图乙看出慢挡是 $R_1$ 和 $R_2$ 串联，再用总功率除以 220V 得出通过 $R_1$ 的电流。",
  figures: [{ svg: figQ24, caption: "图乙旋转开关接 1、2 时 R₁ 与 R₂ 串联为慢挡；接 2、3 时 R₁ 被短接，仅 R₂ 接入为快挡", legend: [{ color: "#2563eb", style: "solid", label: "慢挡电路：R₁ 与 R₂ 串联，总电流等于通过 R₁ 的电流" }, { color: "#e11d48", style: "solid", label: "快挡电路：只有 R₂ 接入，总电阻较小、功率较大" }, { color: "#64748b", style: "dashed", label: "快挡中被短接的 R₁ 及左右分区线" }] }],
  steps: [
    { title: "第 (1) 问：求塑胶吸收的热量", work: ["已知塑胶质量 $m=0.015\\,\\text{kg}$，比热容 $c=2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，塑胶初温 $t_0=20\\,^\\circ\\text{C}$，末温 $t_{\\text{末}}=260\\,^\\circ\\text{C}$。", "$Q_{\\text{吸}}=cm(t_{\\text{末}}-t_0)=2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times0.015\\,\\text{kg}\\times(260\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=7200\\,\\text{J}$"] },
    { title: "第 (2) 问：求快挡 2min 消耗的电能", work: ["时间先换算为秒：$t=2\\,\\text{min}=120\\,\\text{s}$。", "$W=P_{\\text{快}}t=80\\,\\text{W}\\times120\\,\\text{s}=9600\\,\\text{J}$"], why: "公式 $W=Pt$ 中，功率用 $\\text{W}$、时间必须用 $\\text{s}$，算出的电能单位才是 $\\text{J}$。" },
    { title: "第 (3) 问：求快挡打印的热效率", work: ["$\\eta=\\dfrac{Q_{\\text{吸}}}{W}=\\dfrac{7200\\,\\text{J}}{9600\\,\\text{J}}=75\\%$"], why: "热效率等于塑胶实际吸收的热量（有用能量）与打印笔消耗的总电能之比。" },
    { title: "第 (4) 问：判断慢挡电路并求通过 R₁ 的电流", work: ["观察图乙：触点 0、1 均未接导线，旋转开关 S 接触点 0、1 时电路断开；旋转开关 S 接触点 1、2 时，$R_1$ 与 $R_2$ 串联（电流经触点 2 依次流过 $R_1$ 和 $R_2$），电路总电阻最大；接触点 2、3 时，$R_1$ 两端被开关金属片短接，电路中只有 $R_2$ 接入，总电阻较小。", "电源电压 $U=220\\,\\text{V}$ 不变，由 $P=\\dfrac{U^2}{R}$ 可知，总电阻最大时功率最小，所以慢挡对应 $R_1$ 与 $R_2$ **串联**。", "串联电路中电流处处相等，已知慢挡总功率 $P_{\\text{慢}}=22\\,\\text{W}$，通过 $R_1$ 的电流等于慢挡总电流：", "$I_1=I_{\\text{慢}}=\\dfrac{P_{\\text{慢}}}{U}=\\dfrac{22\\,\\text{W}}{220\\,\\text{V}}=0.1\\,\\text{A}$", "答：（1）塑胶吸收的热量为 $7200\\,\\text{J}$；（2）消耗的电能为 $9600\\,\\text{J}$；（3）热效率为 $75\\%$；（4）慢挡打印时通过 $R_1$ 的电流为 $0.1\\,\\text{A}$。"] }
  ],
  check: "验算慢挡总功率：$P_{\\text{慢}}=UI_{\\text{慢}}=220\\,\\text{V}\\times0.1\\,\\text{A}=22\\,\\text{W}$；效率 $75\\%<100\\%$，说明有一部分热量散失到了空气中，符合实际。",
  scoring: ["参考分法（共 9 分）：第 (1) 问公式 1 分、代入和结果 $7200\\,\\text{J}$ 1 分；第 (2) 问单位换算和公式 1 分、结果 $9600\\,\\text{J}$ 1 分；第 (3) 问公式 1 分、结果 $75\\%$ 1 分；第 (4) 问判清慢挡为串联 1 分、写出 $I=\\dfrac{P}{U}$ 得 1 分、算出 $0.1\\,\\text{A}$ 得 1 分。"],
  pitfalls: ["第 (2) 问忘记把 2min 换成 120s，直接用 80 乘 2 算成 160J。", "第 (4) 问没看清图乙就以为慢挡是单独接 $R_1$ 或先费力去算 $R_1$ 阻值。其实慢挡时 $R_1$、$R_2$ 串联，电流处处相等，不需要求 $R_1$ 阻值，直接用 $I=\\dfrac{P_{\\text{慢}}}{U}$ 一步就能算出。"],
  summary: "电热综合题先统一时间单位到秒，热效率用吸热除以耗电；多挡位电路先用 $P=\\dfrac{U^2}{R}$ 判断串并联，再用电路特点求电流。"
},

"25": {
  keys: [
    { q: "用相同规格的电加热器", m: "相同规格加热器功率相同，相同时间内放出热量相同，所以加热时间长短代表吸热多少。", at: [[2, "相同规格的电加热器在相同时间内放出的热量相等"]] },
    { q: "水和煤油质量均为 100g、加热时间均为 4min", src: "题干表格", m: "质量相等且吸收的热量相等，通过比较升高的温度来判断吸热能力。", at: [[3, "水和煤油的质量都是 $100\\,\\text{g}$，加热时间都是 $4\\,\\text{min}$"]] },
    { q: "水从 28℃ 升到 58℃，煤油从 28℃ 升到 88℃", src: "题干表格", m: "同样吸热时水升温少（30℃），煤油升温多（60℃），水的吸热能力强。", at: [[3, "水升高的温度是 $58\\,^\\circ\\text{C}-28\\,^\\circ\\text{C}=30\\,^\\circ\\text{C}$"]] },
    { q: "为了更明显地比较电流产生热量的多少", m: "同样产热时温度变化越明显越好，应选比热容较小、升温更快的液体。", at: [[4, "质量相同且吸收相同热量时，比热容小的液体温度升高得更多"]] }
  ],
  crux: 3,
  answer: "（1）天平；（2）吸收热量；（3）A；水；（4）煤油",
  knowledge: [
    { name: "探究不同物质的吸热能力（比热容）", content: "实验用控制变量法（控制质量相同）和转换法（用相同电加热器的加热时间反映吸收热量的多少）。质量相等的不同物质吸收相等热量时，温度升高得越少，说明该物质的吸热能力越强（比热容越大）。" }
  ],
  idea: "前 3 问紧扣控制变量法和转换法：控制质量要用天平，吸热多少看加热时间，再对照表格里哪两个量相同、哪一个量在比较；第 4 问把结论反过来应用到焦耳定律实验里。",
  steps: [
    { title: "第 (1) 问：补充测量工具", work: ["探究不同物质的吸热能力必须控制水和煤油的**质量**相同。", "图甲中已有测量温度的温度计，题干给了测量时间的停表，还缺少测量质量的工具，即**天平**。"], why: "注意不能填量筒。水和煤油密度不同，体积相同不等于质量相同，必须用天平称出相同质量。" },
    { title: "第 (2) 问：理解加热时间的作用", work: ["相同规格的电加热器在相同时间内放出的热量相等，因此加热时间越长，液体吸收的热量越多。", "所以加热时间的长短可以反映物质**吸收热量**的多少（转换法）。"] },
    { title: "第 (3) 问：分析表格数据定方案与结论", work: ["看题干表格中的数据：水和煤油的质量都是 $100\\,\\text{g}$，加热时间都是 $4\\,\\text{min}$（即吸收相等的热量）。", "水升高的温度是 $58\\,^\\circ\\text{C}-28\\,^\\circ\\text{C}=30\\,^\\circ\\text{C}$，煤油升高的温度是 $88\\,^\\circ\\text{C}-28\\,^\\circ\\text{C}=60\\,^\\circ\\text{C}$。", "这是取相同质量的两种物质、吸收相等的热量、比较升高的温度，所以小周采用的是方案 **A**。", "吸收相等热量时，水升高的温度更低，说明**水**的吸热能力强。"] },
    { title: "第 (4) 问：焦耳定律实验的液体选择", work: ["图乙通过玻璃瓶里温度计示数升高的多少来反映电流产生热量的多少。", "质量相同且吸收相同热量时，比热容小的液体温度升高得更多，温度计示数变化更明显。", "煤油的比热容比水小得多（且煤油不导电），所以应选用**煤油**。"] }
  ],
  scoring: ["参考分法（共 6 分）：第 (1) 问“天平”1 分；第 (2) 问“吸收热量”1 分；第 (3) 问“A”1 分、“水”2 分；第 (4) 问“煤油”1 分。"],
  pitfalls: ["第 (1) 问容易错填“量筒”或“温度计”。温度计图甲里已经画出来了，而控制质量相等必须用天平。", "第 (4) 问看反了需求：比吸热本领选比热容大的水（如作冷却剂），但做焦耳定律实验要让温度变化明显，必须选比热容小的煤油。"],
  summary: "比较吸热能力先看表格控制了什么不变：加热时间相同就是比升温（方案 A），升温相同就是比加热时间（方案 B）。"
},

"26": {
  keys: [
    { q: "额定电压为2.5V（正常发光时灯丝电阻约为10Ω）", m: "2.5V 小于 3V，电压表选 0～3V 量程；正常电流约 0.25A 小于 0.6A，电流表选 0～0.6A 量程。", at: [[1, "额定电压为 2.5V（小于 3V），电压表应选 0～3V 量程"], [4, "应调滑动变阻器使电压表的示数为 **2.5V**"]] },
    { q: "变阻器左下和左上接线柱已接入电路", src: "题图甲", m: "变阻器接入滑片左侧的电阻丝，闭合开关前滑片要放到最右端使阻值最大。", at: [[2, "变阻器接的是左下接线柱和左上接线柱"]] },
    { q: "小灯泡不亮，电流表无示数，电压表有示数且接近3V", m: "电流表无示数说明串联主路断路；电压表接近电源电压说明断路发生在电压表并联的灯泡处。", at: [[3, "电压表有示数且接近电源电压 3V"]] },
    { q: "I-U图像向上凸且越来越平缓", src: "题图乙", m: "电压增大时，电流增大得越来越慢，比值 U/I 变大，即灯丝电阻增大。", at: [[5, "随着电压 $U$ 增大，图线越来越平缓"]] },
    { q: "探究电流与电压的关系", m: "探究电流与电压的关系要用控制变量法保持导体电阻不变，而灯丝电阻会随温度变化。", at: [[6, "必须控制导体的**电阻不变**"]] }
  ],
  crux: 1,
  answer: "（1）将开关右接线柱与电流表“0.6”接线柱相连，将电压表“3”接线柱与小灯泡左接线柱相连；（2）右；（3）小灯泡断路；（4）2.5V；（5）增大；（6）小灯泡的电阻随温度的升高而增大，而探究电流与电压的关系需要控制电阻不变",
  knowledge: [
    { name: "伏安法测小灯泡电阻的电路连接与故障判断", content: "电流表串联、电压表与灯泡并联，电流都从电表正接线柱流入、负接线柱流出；闭合开关前滑动变阻器应调到最大阻值处保护电路。若灯不亮、电流表无示数、电压表接近电源电压，通常是小灯泡断路。" },
    { name: "灯丝电阻与温度的关系", content: "金属灯丝的电阻随温度升高而增大。电压增大时，灯泡实际功率变大、灯丝温度升高，阻值增大，所以小灯泡的 $I\\text{-}U$ 图像不是直线，不能用来探究电流与电压的正比关系。" }
  ],
  idea: "先根据额定电压和估算电流选定两块电表的量程，并顺着电流方向补画两根线；再按滑动变阻器接法、断路故障特征、$I\\text{-}U$ 图像变化趋势和控制变量法逐问解答。",
  figures: [
    { svg: figQ26a, caption: "第 (1) 问完整实物电路：黑线为原图已有导线，红线为补画的两根导线", legend: [{ color: "#e11d48", style: "solid", label: "①开关右端接电流表“0.6”；②电压表“3”接小灯泡左端" }] },
    { svg: figQ26b, caption: "第 (5) 问图乙分析：电压越大，原点到图线上点的连线越平缓，灯丝阻值越大", legend: [{ color: "#2563eb", style: "dashed", label: "电压较小时，连线较陡，电阻 $R_1$ 较小" }, { color: "#e11d48", style: "dashed", label: "电压增大后，连线变平缓，电阻 $R_2$ 增大" }, { color: "#64748b", style: "dashed", label: "读点对应的电压与电流坐标线" }] }
  ],
  steps: [
    { title: "第 (1) 问：选量程并连接实物电路", work: ["额定电压为 2.5V（小于 3V），电压表应选 0～3V 量程（接“3”接线柱）。", "小灯泡正常发光时的电流约为 $I=\\dfrac{U_{\\text{额}}}{R}=\\dfrac{2.5\\,\\text{V}}{10\\,\\Omega}=0.25\\,\\text{A}$，小于 0.6A，所以电流表应选 0～0.6A 量程（接“0.6”接线柱）。", "沿图甲找电流路径：电流从电源右端正极经开关流出，需进入电流表正接线柱，所以把**开关右接线柱接到电流表“0.6”接线柱**。", "电流从电流表“−”接线柱流出后进入小灯泡左端，再从小灯泡右端流向变阻器左上接线柱。图甲里电压表“−”接线柱已接在变阻器左上接线柱（与小灯泡右端等电位），所以把**电压表“3”接线柱接到小灯泡左接线柱**，使电压表并联在小灯泡两端且正进负出。"] },
    { title: "第 (2) 问：确定滑片初始位置", work: ["图甲中变阻器接的是左下接线柱和左上接线柱，接入电路的是滑片**左侧**的电阻丝。", "闭合开关前为保护电路，要让接入电路的阻值最大，所以滑片应置于最**右**端。"] },
    { title: "第 (3) 问：判断电路故障", work: ["闭合开关后小灯泡不亮、电流表无示数，说明电路主路发生**断路**。", "电压表有示数且接近电源电压 3V，说明电压表经过电流表、开关、变阻器与电源正负极连通（这些元件都完好），断路处就在电压表所并联的**小灯泡**处，即**小灯泡断路**。"] },
    { title: "第 (4) 问：测正常发光时的电阻", work: ["小灯泡正常发光时两端实际电压等于额定电压 2.5V，所以应调滑动变阻器使电压表的示数为 **2.5V**。"] },
    { title: "第 (5) 问：由图乙判断灯丝阻值变化", work: ["观察图乙 $I\\text{-}U$ 图像：横轴是电压 $U$，纵轴是电流 $I$。随着电压 $U$ 增大，图线越来越平缓，说明电流 $I$ 增大的幅度比电压 $U$ 慢。", "由 $R=\\dfrac{U}{I}$ 可知，电压与电流的比值越来越大，即小灯泡的阻值**增大**。"], why: "电压增大时灯泡实际功率增大，灯丝温度升高，金属灯丝的电阻随温度升高而增大。" },
    { title: "第 (6) 问：为何换用定值电阻", work: ["探究“电流与电压的关系”需要用控制变量法，必须控制导体的**电阻不变**。", "而小灯泡灯丝的电阻会随温度升高而增大，不是定值，所以需要用阻值不变的定值电阻代替小灯泡。"] }
  ],
  scoring: ["参考分法（共 9 分）：第 (1) 问两根导线每根 1.5 分（共 3 分，量程选错或未并联/未串联扣分）；第 (2) 问 1 分；第 (3) 问 1 分；第 (4) 问 1 分（漏写单位扣分）；第 (5) 问 1 分；第 (6) 问写出“灯丝电阻随温度变化”和“需控制电阻不变”各 1 分（共 2 分）。"],
  pitfalls: ["第 (1) 问容易没估算电流就乱接电流表“3”量程，或没看清电压表“−”已经连着小灯泡右端而把“3”接错边。", "第 (4) 问只写“2.5”漏写单位“V”，题干横线后没有印刷单位，必须写“2.5V”。"],
  summary: "伏安法实验记住四条：按额定值算电流定两表量程，滑片远离下接线柱保护电路，电压表满偏电流表为零找并联处断路，灯丝电阻随温度变大。"
},

"27": {
  keys: [
    { q: "实验次数 1、2 竖直上下运动时指针不偏转", src: "题干表格", m: "图甲中磁体上 N 下 S，磁感线竖直向下；导体竖直运动没有切割磁感线，不会产生感应电流。", at: [[1, "图甲中蹄形磁体上端为 N 极、下端为 S 极，磁感线竖直向下"]] },
    { q: "实验次数 3 向左、4 向右，指针偏转和电流方向相反", src: "题干表格", m: "磁场方向不变、导体运动方向相反时，感应电流方向相反。", at: [[2, "导体运动方向相反（水平向左改为水平向右），感应电流方向也跟着相反"]] },
    { q: "固定导体AB，水平向右移动磁体", m: "运动具有相对性：磁体向右移，相当于导体 AB 相对磁体水平向左运动。", at: [[2, "以磁体为参照物，导体 AB 相当于**水平向左**运动"]] },
    { q: "图乙中上 N 下 S 与甲、乙、丙、丁四个箭头", src: "题图乙", m: "磁感线竖直向下，只有运动方向不与磁感线平行的位置才会切割磁感线。", at: [[4, "图乙上 N 下 S，磁感线竖直向下"]] },
    { q: "图丙中左 N 右 S、线框水平且逆时针旋转", src: "题图丙", m: "把图丙整体顺时针转 90°，就和图甲实验 3 完全对应，可直接判出 ab 边电流方向。", at: [[5, "把图丙整体顺时针旋转 90°"]] }
  ],
  crux: 5,
  answer: "（1）不会；（2）导体运动方向；右；（3）产生的感应电流太小；（4）BCD；（5）C",
  knowledge: [
    { name: "产生感应电流的条件（电磁感应）", content: "闭合电路的一部分导体在磁场中做**切割磁感线**运动时，导体中就会产生感应电流。运动方向与磁感线平行时不切割，不产生感应电流。" },
    { name: "影响感应电流方向的因素", content: "感应电流的方向与**磁场方向**和**导体切割磁感线的运动方向**有关；只改变其中一个方向，感应电流方向反向；两者同时反向，电流方向不变。" }
  ],
  idea: "前 3 问对照表格数据直接分析条件、方向关系与相对运动；第 4 问在图乙里画出竖直向下的磁感线看哪些位置切割；第 5 问把图丙顺时针转 90°，对照图甲实验 3 的接线和电流流向即可确定 ab 边的电流方向。",
  figures: [
    { svg: figQ27a, caption: "第 (4) 问：磁感线竖直向下，甲位置竖直向上与磁感线平行不切割，乙、丙、丁均切割", legend: [{ color: "#2563eb", style: "dashed", label: "磁感线方向（从 N 极竖直指向 S 极）" }, { color: "#e11d48", style: "solid", label: "乙、丙、丁：切割磁感线，产生感应电流" }, { color: "#64748b", style: "dashed", label: "圆周轨迹及甲位置（与磁感线平行，不切割）" }] },
    { svg: figQ27b, caption: "第 (5) 问：图丙顺时针转 90° 后磁感线向下、ab 边向左切割，与图甲实验 3 完全相同", legend: [{ color: "#2563eb", style: "dashed", label: "磁感线方向（从 N 极指向 S 极）" }, { color: "#e11d48", style: "solid", label: "ab 边的切割运动方向与电流方向（红点表示电流由 b 向 a，垂直纸面向外）" }, { color: "#64748b", style: "solid", label: "线框逆时针转动示意及 cd 边" }] }
  ],
  steps: [
    { title: "第 (1) 问：分析实验 1、2", work: ["图甲中蹄形磁体上端为 N 极、下端为 S 极，磁感线竖直向下。", "实验 1、2 中导体 AB 竖直向上、竖直向下运动，运动方向与磁感线平行，没有切割磁感线，灵敏电流计指针不偏转，说明不会产生感应电流，应填**不会**。"] },
    { title: "第 (2) 问：分析实验 3、4 与相对运动", work: ["实验 3、4 中磁场方向不变，导体运动方向相反（水平向左改为水平向右），感应电流方向也跟着相反，说明感应电流的方向与**导体运动方向**有关。", "固定导体 AB、水平向右移动磁体时，以磁体为参照物，导体 AB 相当于**水平向左**运动，这与实验 3 的情况相同，所以灵敏电流计指针向**右**偏转。"] },
    { title: "第 (3) 问：换小灯泡不亮的原因", work: ["经检查电路无故障，说明闭合回路是通的；手推单根直导体 AB 切割磁感线时，**产生的感应电流太小**，小灯泡的实际功率极小，达不到发光的程度，所以看不到灯亮。"] },
    { title: "第 (4) 问：判断图乙哪些位置产生感应电流", work: ["图乙上 N 下 S，磁感线竖直向下。", "甲位置的运动箭头竖直向上，与磁感线平行，没有切割磁感线，不产生感应电流。", "乙位置水平向左（垂直切割）、丙位置斜向左下方（斜向切割）、丁位置斜向右上方（斜向切割），这三个位置都切割了磁感线，都会产生感应电流，所以选 **BCD**。"] },
    { title: "第 (5) 问：用图甲实验 3 推出图丙 ab 边的电流方向", work: ["先看图甲实验 3 的接线与电流方向：A 端在前（靠近读者）、B 端在后；A 端通过开关连到灵敏电流计**右侧**接线柱，B 端连到左侧接线柱。实验 3 中导体向左运动时，“电流从右侧接线柱流入”，说明电流从 A 端流出、在导体 AB 内部是从后向前（**由 B 向 A**）。", "再看图丙：左 N 右 S，磁感线水平向右；线框处于水平位置且逆时针旋转，此时左侧的 ab 边（a 在前、b 在后）正竖直**向下**切割磁感线。", "把图丙整体顺时针旋转 90°：左 N 变成上 N，右 S 变成下 S（磁感线竖直向下），向下运动的 ab 边变成水平**向左**运动，且依然是 a 在前、b 在后，与图甲实验 3 完全一致。", "因此此时 ab 边中的感应电流方向是从后向前，即**由 b 向 a**，选 **C**。"], why: "把图丙旋转到和图甲一样的磁场方向，不用背额外定则，直接套用前面表格里的实验结果就能百分百准确判出电流方向。" }
  ],
  scoring: ["参考分法（共 7 分）：第 (1) 问 1 分；第 (2) 问每空 1 分（共 2 分）；第 (3) 问 1 分；第 (4) 问 2 分（漏选给 1 分、错选不给分）；第 (5) 问 1 分。"],
  pitfalls: ["第 (2) 问移动磁体时忘记用相对运动：磁体向右移，相当于导体向**左**移，千万不要按“向右”对应实验 4。", "第 (4) 问以为必须“垂直”切割才行，漏选了斜向切割的丙和丁。只要运动方向与磁感线不平行，斜着切割也能产生感应电流。", "第 (5) 问没有先顺着图甲导线查清 A、B 哪端接右侧接线柱，凭猜测容易把由 b 向 a 选成由 a 向 b。"],
  summary: "判断有没有感应电流看“切不切割磁感线”；判断发电机里某条边的电流方向，把磁场转到和参考实验一致再直接对照。"
}

} };
})();
