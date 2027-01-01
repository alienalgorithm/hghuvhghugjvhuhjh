/* 2025年11月济南市槐荫区九年级上学期期中物理真题卷 · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", GRAY = "#64748b";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a, b) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}"${b ? ' font-weight="700"' : ""} fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 0.9; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r) => { const R = r || 16, d = (R * 0.707).toFixed(1); return `<circle cx="${cx}" cy="${cy}" r="${R}" ${W}/><path d="M${(cx - d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx + +d).toFixed(1)},${(cy + +d).toFixed(1)} M${(cx + +d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx - d).toFixed(1)},${(cy + +d).toFixed(1)}" ${W}/>`; };
const meterC = (cx, cy, label, r) => `<circle cx="${cx}" cy="${cy}" r="${r || 17}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>${tx(cx, cy + 5.5, label, INK, 16, "middle")}`;
const battH = (xL, xR, y, leftPlus) => leftPlus
  ? `<line x1="${xL}" y1="${y - 16}" x2="${xL}" y2="${y + 16}" stroke="${INK}" stroke-width="1.8"/><line x1="${xR}" y1="${y - 8}" x2="${xR}" y2="${y + 8}" stroke="${INK}" stroke-width="4"/>`
  : `<line x1="${xL}" y1="${y - 8}" x2="${xL}" y2="${y + 8}" stroke="${INK}" stroke-width="4"/><line x1="${xR}" y1="${y - 16}" x2="${xR}" y2="${y + 16}" stroke="${INK}" stroke-width="1.8"/>`;
const swClosed = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${INK}" stroke-width="2"/>${dot(x1, y, 2.8)}${dot(x2, y, 2.8)}`;
const swOpen = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2 - 4}" y2="${y - 16}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${dot(x1, y, 2.8)}${dot(x2, y, 2.8)}`;

/* 第 3 题：并联电路电流分流示意 */
const figQ3 = svg(400, 246,
  `<g ${W}><path d="M126,44 H64 V71 M64,105 V202 H132 M164,202 H241 M275,202 H336 V44 H278 M240,44 H138 M64,132 H184 M216,132 H336"/></g>`
  + battH(126, 138, 44, true)
  + swClosed(240, 278, 44)
  + meterC(64, 88, "A₁", 17)
  + lamp(200, 132, 16)
  + lamp(148, 202, 16)
  + meterC(258, 202, "A₂", 17)
  + dot(64, 132) + dot(336, 132)
  + head(64, 62, 90, RED) + head(64, 121, 90, RED) + head(336, 86, -90, RED) + head(192, 44, 180, RED)
  + head(132, 132, 0, BLUE) + head(278, 132, 0, BLUE)
  + head(104, 202, 0, GREEN) + head(206, 202, 0, GREEN) + head(310, 202, 0, GREEN)
  + tx(259, 30, "S", INK, 15, "middle")
  + tx(116, 24, "+", INK, 14, "middle") + tx(148, 24, "−", INK, 14, "middle")
  + tx(200, 108, "L₁", INK, 15, "middle")
  + tx(148, 178, "L₂", INK, 15, "middle")
  + it(92, 93, 'I<tspan font-style="normal"> = 0.52 A</tspan>', RED, 14)
  + it(276, 120, 'I<tspan font-style="normal">₁ = 0.28 A</tspan>', BLUE, 14, "middle")
  + it(204, 232, 'I<tspan font-style="normal">₂ = 0.24 A</tspan>', GREEN, 14, "middle")
);

/* 第 8 题：实物图对应的等效电路图 */
const figQ8 = svg(440, 254,
  `<g ${W}><path d="M168,42 H54 V212 H182 M214,212 H334 V42 H296 M258,42 H180 M54,132 H132 M164,132 H243 M277,132 H334"/></g>`
  + battH(168, 180, 42, false)
  + swClosed(258, 296, 42)
  + lamp(148, 132, 16)
  + meterC(260, 132, "A", 17)
  + lamp(198, 212, 16)
  + dot(54, 132) + dot(334, 132, 4.2, RED) + dot(334, 84, 3.6, INK)
  + head(224, 42, 0, RED) + head(334, 109, 90, RED) + head(54, 88, -90, RED)
  + head(304, 132, 180, BLUE) + head(204, 132, 180, BLUE) + head(94, 132, 180, BLUE)
  + head(334, 176, 90, GREEN) + head(268, 212, 180, GREEN) + head(116, 212, 180, GREEN)
  + tx(156, 26, "−", INK, 15, "middle") + tx(192, 26, "+", INK, 15, "middle")
  + tx(277, 26, "S", INK, 15, "middle")
  + it(348, 89, "a", INK, 16)
  + tx(345, 137, "“0.6”接线柱", RED, 13)
  + tx(284, 122, "+", INK, 13, "middle") + tx(236, 122, "−", INK, 13, "middle")
  + tx(148, 108, "L₁", INK, 15, "middle")
  + tx(198, 188, "L₂", INK, 15, "middle")
  + tx(218, 240, "不经电流表内部", GREEN, 13, "middle")
);

/* 第 9 题：导线短接 a、b 排查故障 */
const figQ9 = svg(400, 224,
  `<g ${W}><path d="M148,184 H54 V84 H140 M172,84 H266 M298,84 H346 V184 H280 M242,184 H160"/></g>`
  + battH(148, 160, 184, true)
  + swClosed(242, 280, 184)
  + lamp(156, 84, 16)
  + `<circle cx="156" cy="84" r="21" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 3"/>`
  + `<circle cx="282" cy="84" r="22" fill="#dbeafe" stroke="none"/>`
  + lamp(282, 84, 16)
  + `<path d="M104,84 V36 H208 V84" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>`
  + dot(104, 84, 4, INK) + dot(208, 84, 4, INK)
  + head(54, 132, -90, BLUE) + head(156, 36, 0, BLUE) + head(240, 84, 0, BLUE) + head(346, 136, 90, BLUE) + head(204, 184, 180, BLUE)
  + tx(156, 26, "后接导线（短接 L₁）", RED, 13, "middle")
  + it(104, 106, "a", INK, 16, "middle") + it(208, 106, "b", INK, 16, "middle")
  + tx(156, 126, "L₁ 开路", RED, 14, "middle")
  + tx(282, 54, "L₂", INK, 15, "middle")
  + tx(282, 126, "L₂ 发光", BLUE, 14, "middle")
  + tx(136, 174, "+", INK, 14, "middle") + tx(170, 174, "−", INK, 14, "middle")
  + tx(261, 170, "S", INK, 15, "middle")
);

/* 第 10 题：图甲 I-U 图像精确读点 */
const q10x = (u) => 62 + u * 44, q10y = (i) => 222 - i * 300;
const figQ10 = svg(430, 262,
  `<g stroke="#cbd5e1" stroke-width="1">${[1, 2, 3, 4, 5, 6, 7].map((u) => `<line x1="${q10x(u)}" y1="42" x2="${q10x(u)}" y2="222"/>`).join("")}${[0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((i) => `<line x1="62" y1="${q10y(i)}" x2="${q10x(7)}" y2="${q10y(i)}"/>`).join("")}</g>`
  + `<g ${W}><path d="M62,222 V24 M62,222 H390"/>`
  + `<path d="M62,222 L${q10x(7)},${q10y(0.35)}" stroke-width="2.2"/>`
  + `<path d="M62,222 Q82,190 ${q10x(1)},${q10y(0.2)} Q158,110 ${q10x(4)},${q10y(0.5)} Q274,62 ${q10x(5.5)},${q10y(0.56)}" stroke-width="2.2"/></g>`
  + head(62, 18, -90, INK) + head(396, 222, 0, INK)
  + `<path d="M62,${q10y(0.5)} H${q10x(4)} V222" fill="none" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>`
  + `<path d="M62,${q10y(0.2)} H${q10x(4)} M${q10x(1)},${q10y(0.2)} V222" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="6 4"/>`
  + dot(q10x(4), q10y(0.5), 4.8, BLUE)
  + `<circle cx="${q10x(4)}" cy="${q10y(0.2)}" r="5.6" fill="${BLUE}"/>` + dot(q10x(4), q10y(0.2), 3.2, RED)
  + dot(q10x(1), q10y(0.2), 4.8, RED)
  + tx(54, q10y(0.6) + 5, "0.6", INK, 13, "end") + tx(54, q10y(0.5) + 5, "0.5", BLUE, 13, "end")
  + tx(54, q10y(0.4) + 5, "0.4", INK, 13, "end") + tx(54, q10y(0.2) + 5, "0.2", RED, 13, "end") + tx(54, 226, "0", INK, 13, "end")
  + tx(q10x(1), 240, "1", RED, 13, "middle") + tx(q10x(2), 240, "2", INK, 13, "middle")
  + tx(q10x(4), 240, "4", BLUE, 13, "middle") + tx(q10x(6), 240, "6", INK, 13, "middle")
  + it(74, 26, 'I<tspan font-style="normal">/A</tspan>', INK, 15)
  + it(384, 244, 'U<tspan font-style="normal">/V</tspan>', INK, 15)
  + tx(168, 60, "A（灯 L）", INK, 14, "middle")
  + tx(348, 158, "B（电阻 R）", INK, 14, "middle")
  + tx(q10x(4) + 12, q10y(0.5) + 18, "(4V, 0.5A)", BLUE, 13)
  + tx(q10x(4) + 10, q10y(0.2) + 20, "(4V, 0.2A)", BLUE, 13)
  + tx(q10x(1) + 6, q10y(0.2) + 14, "(1V, 0.2A)", RED, 13)
);

/* 第 15 题：串联动态电路 */
const figQ15 = svg(430, 236,
  `<rect x="82" y="52" width="44" height="20" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.2"/>`
  + `<rect x="126" y="52" width="52" height="20" fill="#f1f5f9" stroke="${INK}" stroke-width="1.6"/>`
  + `<g ${W}><path d="M82,62 H44 V196 H104 M138,196 H184 M196,196 H274 M312,196 H386 V62 H342 M266,62 H178"/>`
  + `<path d="M126,52 V32 H198 V122 H147 M113,122 H44 M242,62 V122 H287 M321,122 H386"/>`
  + `<rect x="266" y="52" width="76" height="20"/></g>`
  + head(126, 51, 90, INK, 0.75)
  + `<line x1="136" y1="18" x2="176" y2="18" stroke="${RED}" stroke-width="2.2"/>` + head(184, 18, 0, RED, 0.85)
  + battH(184, 196, 196, false)
  + swClosed(274, 312, 196)
  + meterC(130, 122, "V₂", 17)
  + meterC(304, 122, "V₁", 17)
  + meterC(121, 196, "A", 17)
  + dot(44, 122) + dot(198, 62) + dot(242, 62) + dot(386, 122)
  + tx(110, 38, "P", INK, 15, "middle")
  + tx(212, 22, "P 右移", RED, 13, "middle")
  + it(130, 92, 'R<tspan font-style="normal">₂（接入左段）</tspan>', BLUE, 13, "middle")
  + it(304, 42, 'R<tspan font-size="11" dy="3" font-style="normal">1</tspan>', INK, 15, "middle")
  + tx(130, 158, '测 <tspan font-style="italic">R</tspan>₂ 电压', GRAY, 13, "middle")
  + tx(304, 158, '测 <tspan font-style="italic">R</tspan>₁ 电压', GRAY, 13, "middle")
  + tx(293, 182, "S", INK, 15, "middle")
  + tx(174, 182, "−", INK, 14, "middle") + tx(206, 182, "+", INK, 14, "middle")
);

/* 第 19 题：坐位体前屈测试仪电路分析 */
const figQ19 = svg(430, 248,
  `<rect x="88" y="106" width="88" height="20" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="176" y="106" width="138" height="20" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.2"/>`
  + `<g ${W}><path d="M88,116 H48 V214 H80 M142,214 H206 M218,214 H290 M326,214 H374 V181 M374,147 V116 H314"/>`
  + `<path d="M176,34 V105 M176,64 H251 M285,64 H374 V116"/>`
  + `<rect x="80" y="204" width="62" height="20"/></g>`
  + head(176, 105, 90, INK, 0.75)
  + meterC(268, 64, "V", 17)
  + meterC(374, 164, "A", 17)
  + battH(206, 218, 214, false)
  + swClosed(290, 326, 214)
  + dot(176, 64) + dot(374, 116)
  + `<line x1="274" y1="22" x2="218" y2="22" stroke="${BLUE}" stroke-width="2.2"/>` + head(210, 22, 180, BLUE, 0.85)
  + head(258, 214, 0, RED, 0.85) + head(374, 134, -90, RED, 0.85) + head(248, 116, 180, RED, 0.85) + head(132, 116, 180, RED, 0.85) + head(48, 168, 90, RED, 0.85)
  + tx(148, 50, "挡板", INK, 14, "middle")
  + tx(164, 98, "P", INK, 15, "middle")
  + tx(318, 26, "推动方向", BLUE, 13, "middle")
  + tx(88, 146, "A", INK, 15, "middle") + tx(314, 146, "B", INK, 15, "middle")
  + tx(245, 146, "V 测 PB 段", BLUE, 13, "middle")
  + tx(94, 82, '电流走完整个 <tspan font-style="italic">R</tspan>₂', RED, 13, "middle")
  + it(111, 194, 'R<tspan font-style="normal">₁</tspan>', INK, 15, "middle")
  + tx(308, 200, "S", INK, 15, "middle")
  + tx(196, 200, "−", INK, 14, "middle") + tx(228, 200, "+", INK, 14, "middle")
);

/* 第 20 题：电动车双刹车开关串联电路作图答案 */
const figQ20 = svg(360, 208,
  `<g ${W}><path d="M138,172 H64 V130 M64,92 V46 H160 M200,46 H296 V92 M296,130 V172 H222"/>`
  + `<circle cx="143" cy="172" r="4.5"/><circle cx="217" cy="172" r="4.5"/>`
  + `<circle cx="180" cy="46" r="20"/></g>`
  + `<line x1="64" y1="130" x2="46" y2="94" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${dot(64, 92, 2.8)}${dot(64, 130, 2.8)}`
  + `<line x1="296" y1="130" x2="278" y2="94" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${dot(296, 92, 2.8)}${dot(296, 130, 2.8)}`
  + tx(180, 53, "M", INK, 18, "middle", true)
  + tx(86, 118, "S₁", INK, 16, "middle")
  + tx(318, 118, "S₂", INK, 16, "middle")
  + tx(180, 178, "电源", INK, 15, "middle")
);

/* 第 21 题：“湖畔雨荷”花灯并联电路作图答案 */
const figQ21 = svg(380, 226,
  `<g ${W}><path d="M184,40 H58 V186 H120 M154,186 H222 M260,186 H322 V40 H196 M58,112 H120 M154,112 H222 M260,112 H322"/>`
  + `<circle cx="137" cy="186" r="17"/></g>`
  + battH(184, 196, 40, false)
  + lamp(137, 112, 17)
  + swOpen(222, 260, 112)
  + swOpen(222, 260, 186)
  + dot(58, 112) + dot(322, 112)
  + tx(174, 24, "−", INK, 14, "middle") + tx(206, 24, "+", INK, 14, "middle")
  + tx(137, 86, "L", INK, 15, "middle")
  + tx(137, 192, "M", INK, 17, "middle", true)
  + tx(241, 136, "S₁", INK, 15, "middle")
  + tx(241, 210, "S₂", INK, 15, "middle")
);

/* 第 23 题：调光台灯简化串联电路分析 */
const figQ23 = svg(420, 220,
  `<rect x="224" y="56" width="58" height="20" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.2"/>`
  + `<rect x="282" y="56" width="56" height="20" fill="#f1f5f9" stroke="${INK}" stroke-width="1.6"/>`
  + `<g ${W}><path d="M138,166 H58 V66 H118 M150,66 H224 M282,56 V32 H368 V166 H312 M274,166 H214"/>`
  + `<circle cx="142" cy="166" r="4"/><circle cx="210" cy="166" r="4"/></g>`
  + head(282, 55, 90, INK, 0.75)
  + lamp(134, 66, 16)
  + swClosed(274, 312, 166)
  + head(58, 116, -90, RED, 0.85) + head(192, 66, 0, RED, 0.85) + head(368, 114, 90, RED, 0.85)
  + tx(134, 42, "L", INK, 15, "middle")
  + tx(134, 102, "2000 Ω", INK, 13, "middle")
  + tx(134, 122, "分压 100 V", RED, 13, "middle")
  + tx(188, 52, "0.05 A", RED, 13, "middle")
  + tx(270, 44, "P", INK, 15, "middle")
  + tx(224, 96, "A", INK, 14, "middle") + tx(338, 96, "B", INK, 14, "middle")
  + tx(282, 116, "分压 120 V", BLUE, 13, "middle")
  + tx(282, 136, "接入 2400 Ω", BLUE, 13, "middle")
  + tx(176, 171, "220 V", INK, 14, "middle")
  + tx(293, 190, "S", INK, 15, "middle")
);

/* 第 25 题（1）：实物电路补画两根导线（标签在接线柱上方，导线零遮挡） */
const meterBox = (x, y, L, labels) =>
  `<g transform="translate(${x},${y})">`
  + `<rect x="0" y="0" width="88" height="82" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="8" y="7" width="72" height="38" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`
  + `<path d="M18,24 Q44,10 70,24 M42,38 L28,18" fill="none" stroke="${INK}" stroke-width="1.3"/>`
  + tx(58, 40, L, INK, 15, "middle", true)
  + `<line x1="0" y1="50" x2="88" y2="50" stroke="${INK}" stroke-width="1.2"/>`
  + [16, 44, 72].map((px, i) => tx(px, 64, labels[i], INK, 11, "middle") + `<circle cx="${px}" cy="74" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`).join("")
  + `</g>`;
const figQ25 = svg(460, 304,
  meterBox(94, 14, "V", ["−", "3", "15"])
  + meterBox(264, 22, "A", ["−", "0.6", "3"])
  /* 电池组（左负右正） */
  + `<rect x="20" y="218" width="114" height="34" rx="3" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="36" y="224" width="38" height="22" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/>`
  + `<rect x="78" y="224" width="38" height="22" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/>`
  + dot(28, 235, 4.5) + dot(126, 235, 4.5)
  + tx(40, 212, "−", INK, 15, "middle", true) + tx(130, 212, "+", INK, 15, "middle", true)
  /* 开关 */
  + `<rect x="172" y="264" width="70" height="24" rx="3" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<line x1="184" y1="274" x2="224" y2="254" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
  + dot(184, 274, 4) + dot(230, 274, 4)
  /* 定值电阻 R */
  + `<rect x="164" y="148" width="72" height="26" rx="3" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="180" y="136" width="40" height="16" rx="5" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>`
  + tx(200, 148, "R", INK, 12, "middle")
  + dot(174, 160, 4.2) + dot(226, 160, 4.2)
  /* 滑动变阻器 */
  + `<rect x="308" y="176" width="10" height="54" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>`
  + `<rect x="418" y="176" width="10" height="54" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>`
  + `<rect x="318" y="190" width="100" height="26" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>`
  + `<path d="${Array.from({ length: 12 }, (_, i) => `M${326 + i * 8},191 V215`).join(" ")}" stroke="#4b5563" stroke-width="1"/>`
  + `<rect x="298" y="174" width="140" height="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`
  + `<rect x="358" y="164" width="22" height="18" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`
  + `<line x1="369" y1="182" x2="369" y2="190" stroke="${INK}" stroke-width="1.8"/>`
  + dot(300, 177, 4.2) + dot(436, 177, 4.2) + dot(313, 218, 4.5) + dot(423, 218, 4.5)
  /* 原有 5 根黑色导线 */
  + `<g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round">`
  + `<path d="M28,235 C12,182 54,148 174,160"/>`
  + `<path d="M126,235 C144,264 162,274 184,274"/>`
  + `<path d="M138,88 C138,118 242,102 226,160"/>`
  + `<path d="M226,160 C260,152 278,132 280,96"/>`
  + `<path d="M308,96 C318,144 416,126 436,177"/>`
  + `</g>`
  /* 补画 2 根红色导线 */
  + `<g fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round">`
  + `<path d="M110,88 C108,130 138,154 174,160"/>`
  + `<path d="M230,274 C284,276 312,262 313,218"/>`
  + `</g>`
  + tx(106, 132, "①", RED, 16, "middle", true)
  + tx(280, 256, "②", RED, 16, "middle", true)
);

/* 第 26 题图 1：报警器调试与工作等效电路 */
const figQ26a = svg(430, 232,
  `<rect x="304" y="130" width="52" height="18" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.2"/>`
  + `<rect x="356" y="130" width="38" height="18" fill="#f1f5f9" stroke="${INK}" stroke-width="1.6"/>`
  + `<g ${W}><path d="M118,38 H48 V186 H96 M158,186 H202 V164 M48,102 H96 M158,102 H202 V114 M130,38 H206 V74 H236 V62 M280,62 V74 H356 V129 M244,139 H304"/>`
  + `<rect x="226" y="42" width="66" height="20"/>`
  + `<rect x="96" y="92" width="62" height="20"/><path d="M108,118 L146,86"/>`
  + `<rect x="96" y="176" width="62" height="20"/><path d="M108,202 L146,170"/>`
  + `<circle cx="202" cy="118" r="3.5" fill="#fff"/><circle cx="202" cy="160" r="3.5" fill="#fff"/></g>`
  + head(148, 84, -40, INK, 0.65) + head(148, 168, -40, INK, 0.65) + head(356, 129, 90, INK, 0.75)
  + battH(118, 130, 38, true)
  + dot(48, 102) + dot(244, 139, 3.5)
  + `<line x1="244" y1="139" x2="205" y2="120" stroke="${RED}" stroke-width="2.2" stroke-dasharray="5 3"/>`
  + `<line x1="244" y1="139" x2="205" y2="158" stroke="${BLUE}" stroke-width="2.4"/>`
  + tx(124, 22, "15 V", INK, 14, "middle")
  + tx(259, 34, "报警器", INK, 14, "middle")
  + tx(127, 76, "电阻箱 100 Ω", RED, 13, "middle")
  + tx(127, 218, '热敏电阻 <tspan font-style="italic">R</tspan><tspan font-size="10" dy="3">T</tspan>', BLUE, 13, "middle")
  + it(214, 114, "c", RED, 14) + it(214, 174, "d", BLUE, 14) + tx(256, 128, "S", INK, 15, "middle")
  + tx(342, 120, "P", INK, 15, "middle")
  + it(304, 166, "a", INK, 15, "middle") + it(394, 166, "b", INK, 15, "middle")
  + tx(332, 188, "接入 400 Ω", BLUE, 13, "middle")
);

/* 第 26 题图 2：热敏电阻 R_T-T 图像读点与高温变化 */
const q26x = (t) => 60 + t * 4.4, q26y = (r) => 204 - r * 0.36;
const figQ26b = svg(430, 240,
  `<g fill="none" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4">`
  + `<path d="M60,${q26y(400)} H${q26x(20)} V204 M60,${q26y(200)} H${q26x(40)} V204"/>`
  + `</g>`
  + `<g ${W}><path d="M60,204 V24 M60,204 H368"/>`
  + `<line x1="${q26x(20)}" y1="${q26y(400)}" x2="${q26x(50)}" y2="${q26y(100)}" stroke-width="2.2"/></g>`
  + head(60, 18, -90, INK) + head(374, 204, 0, INK)
  + `<path d="M60,${q26y(100)} H${q26x(50)} V204" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="6 4"/>`
  + `<line x1="${q26x(50)}" y1="${q26y(100)}" x2="${q26x(58)}" y2="${q26y(20)}" stroke="${BLUE}" stroke-width="2.4" stroke-dasharray="6 4"/>`
  + dot(q26x(50), q26y(100), 4.8, RED)
  + tx(52, q26y(400) + 5, "400", INK, 13, "end") + tx(52, q26y(200) + 5, "200", INK, 13, "end")
  + tx(52, q26y(100) + 5, "100", RED, 13, "end") + tx(52, 208, "0", INK, 13, "end")
  + tx(q26x(20), 222, "20", INK, 13, "middle") + tx(q26x(40), 222, "40", INK, 13, "middle")
  + tx(q26x(50), 222, "50", RED, 13, "middle")
  + it(72, 28, 'R<tspan font-size="11" dy="3" font-style="normal">T</tspan><tspan dy="-3" font-style="normal">/Ω</tspan>', INK, 15)
  + it(372, 226, 'T<tspan font-style="normal">/℃</tspan>', INK, 15)
  + tx(288, 150, "(50℃, 100Ω)", RED, 13)
  + tx(336, 98, "高于 50℃ 时阻值更小", BLUE, 13, "middle")
  + `<path d="M368,108 Q396,154 320,186" fill="none" stroke="${BLUE}" stroke-width="1.6"/>` + head(314, 188, 162, BLUE, 0.75)
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-huaiyin-mid-2025"] = { q: {

"1": {
  keys: [
    { q: "国际单位制中", m: "要找国际通用的基本单位，区分电学单位和能量单位。", at: [["idea", "国际单位制里"]] },
    { goal: true, q: "内能的基本单位", m: "内能属于能量，单位与功、热量相同，都是焦耳。" }
  ],
  answer: "C",
  knowledge: [
    { name: "内能的单位", content: "内能是物体内部所有分子热运动的动能与分子势能的总和，属于能量。在国际单位制中，内能、功、热量和各种能量的基本单位都是焦耳（$\\text{J}$）。" }
  ],
  idea: "先分清四个单位各属于哪个物理量：国际单位制里，内能是能量的一种，基本单位是焦耳。",
  options: [
    { key: "A", correct: false, reason: "欧姆（$\\Omega$）是电阻的基本单位，不是内能的单位。" },
    { key: "B", correct: false, reason: "安培（$\\text{A}$）是电流的基本单位，不是内能的单位。" },
    { key: "C", correct: true, reason: "焦耳（$\\text{J}$）是内能、功和热量等能量的国际基本单位。" },
    { key: "D", correct: false, reason: "伏特（$\\text{V}$）是电压的基本单位，不是内能的单位。" }
  ],
  summary: "记住常见物理量的国际基本单位：能量用焦耳、电流用安培、电压用伏特、电阻用欧姆。"
},

"2": {
  keys: [
    { q: "晶体", m: "晶体有固定熔点，熔化时吸热但温度不变，图像中间有一段水平线。", at: [["idea", "中间必须有一段水平线"], ["C", "没有水平段"], ["D", "没有水平段"]] },
    { q: "熔化前后", m: "熔化需要吸热，整个过程温度总体是升高的。", at: [["idea", "整体温度从低往高升"], ["B", "温度整体下降"]] },
    { goal: true, q: "温度随时间变化的图像", m: "找整体升温、中间有水平段的那张图。" }
  ],
  answer: "A",
  knowledge: [
    { name: "晶体与非晶体的熔化、凝固图像", content: "晶体有固定熔点和凝固点，物态变化过程中温度不变，图像上有一段水平线；非晶体没有固定熔点和凝固点，温度一直上升或一直下降，没有水平线。熔化图像整体升温，凝固图像整体降温。" }
  ],
  idea: "抓两个特征筛选四张图：熔化要吸热，整体温度从低往高升；金属钛是晶体，中间必须有一段水平线。",
  options: [
    { key: "A", correct: true, reason: "图 A 中温度先上升，到达熔点后保持水平不变（正在熔化），全部熔化后再继续上升，符合晶体的熔化图像。" },
    { key: "B", correct: false, reason: "图 B 中温度整体下降、中间有一段水平线，这是晶体的凝固图像，不是熔化图像。" },
    { key: "C", correct: false, reason: "图 C 中温度一直升高、没有水平段，这是非晶体的熔化图像。" },
    { key: "D", correct: false, reason: "图 D 中温度一直降低、没有水平段，这是非晶体的凝固图像。" }
  ],
  summary: "认熔化凝固图像看两点：向上走是熔化、向下走是凝固；有平台是晶体、没平台是非晶体。"
},

"3": {
  keys: [
    { q: "如图所示的电路图", m: "电流从电源正极出发经过 $\\text{A}_1$ 后分成两路，分别经过 $\\text{L}_1$ 和 $\\text{L}_2$，两灯并联。", at: [[1, "灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 并联"]] },
    { q: "电流表A₁的示数为0.52A", m: "$\\text{A}_1$ 串联在干路上，测的是干路总电流 $I=0.52\\,\\text{A}$。", at: [[2, "干路总电流 $I=0.52\\,\\text{A}$"]] },
    { q: "电流表A₂的示数为0.24A", m: "$\\text{A}_2$ 与 $\\text{L}_2$ 串联在同一条支路上，测的是通过 $\\text{L}_2$ 的电流 $I_2=0.24\\,\\text{A}$。", at: [[2, "灯 $\\text{L}_2$ 支路的电流 $I_2=0.24\\,\\text{A}$"]] },
    { goal: true, q: "通过灯L₁的电流", m: "用干路总电流减去 $\\text{L}_2$ 支路的电流即可算出。" }
  ],
  crux: 1,
  end: [2, "$I_1=I-I_2=0.52\\,\\text{A}-0.24\\,\\text{A}=0.28\\,\\text{A}$"],
  answer: "D",
  knowledge: [
    { name: "并联电路的电流规律", content: "并联电路中，干路电流等于各支路电流之和，即 $I=I_1+I_2$。" }
  ],
  idea: "先沿电流方向判断两盏灯的连接方式，再看清两个电流表各自接在干路还是支路上，最后用并联电流规律相减。",
  figures: [
    {
      svg: figQ3,
      caption: "电路电流分流示意：$\\text{A}_1$ 在干路，$\\text{A}_2$ 在 $\\text{L}_2$ 支路",
      legend: [
        { color: "#e11d48", style: "solid", label: "干路总电流 $I=0.52\\,\\text{A}$" },
        { color: "#2563eb", style: "solid", label: "灯 $\\text{L}_1$ 支路电流 $I_1=0.28\\,\\text{A}$" },
        { color: "#16a34a", style: "solid", label: "灯 $\\text{L}_2$ 支路电流 $I_2=0.24\\,\\text{A}$" }
      ]
    }
  ],
  steps: [
    {
      title: "识别电路与电表",
      work: ["闭合开关 $\\text{S}$ 后，电流从电源左侧正极出发，经过电流表 $\\text{A}_1$ 到达左下节点后分为两路。一路经过灯 $\\text{L}_1$，另一路经过灯 $\\text{L}_2$ 和电流表 $\\text{A}_2$，随后在右侧节点汇合，经开关回到电源负极。", "所以灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 并联，$\\text{A}_1$ 测干路电流，$\\text{A}_2$ 测灯 $\\text{L}_2$ 支路电流。"],
      why: "电流有两条独立支路就是并联；电流表与谁串联，就测通过谁的电流。"
    },
    {
      title: "求通过灯 L₁ 的电流",
      work: ["已知干路总电流 $I=0.52\\,\\text{A}$，灯 $\\text{L}_2$ 支路的电流 $I_2=0.24\\,\\text{A}$。", "$I_1=I-I_2=0.52\\,\\text{A}-0.24\\,\\text{A}=0.28\\,\\text{A}$"],
      why: "并联电路干路电流等于各支路电流之和，变形得 $I_1=I-I_2$。"
    }
  ],
  options: [
    { key: "A", correct: false, reason: "$0.76\\,\\text{A}$ 是把 $0.52\\,\\text{A}$ 和 $0.24\\,\\text{A}$ 相加得到的，误把 $\\text{A}_1$ 当成了支路电流表。" },
    { key: "B", correct: false, reason: "$0.24\\,\\text{A}$ 是电流表 $\\text{A}_2$ 测得的通过灯 $\\text{L}_2$ 的电流，不是通过灯 $\\text{L}_1$ 的电流。" },
    { key: "C", correct: false, reason: "$0.52\\,\\text{A}$ 是电流表 $\\text{A}_1$ 测得的干路总电流，等于两支路电流之和。" },
    { key: "D", correct: true, reason: "干路总电流减去灯 $\\text{L}_2$ 支路电流，得通过灯 $\\text{L}_1$ 的电流为 $0.28\\,\\text{A}$。" }
  ],
  check: "$I_1+I_2=0.28\\,\\text{A}+0.24\\,\\text{A}=0.52\\,\\text{A}=I$，与干路电流表 $\\text{A}_1$ 示数一致。",
  pitfalls: ["不要把 $\\text{A}_1$ 误看成只测 $\\text{L}_1$，电流表 $\\text{A}_1$ 接在分流节点之前，测的是干路总电流。"]
},

"4": {
  keys: [
    { q: "改变物体内能的方式", m: "改变内能只有做功和热传递两种方式：摩擦、弯折、压缩属于做功；加热、冷却属于热传递。", at: [["idea", "做功还是热传递"]] },
    { goal: true, q: "与其它三项不同的", m: "找出改变内能方式落单的那一项。" }
  ],
  answer: "D",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "①做功（本质是其他形式的能与内能的转化，如摩擦生热、弯折发热）；②热传递（本质是内能从高温物体转移到低温物体，如烧水、烤火）。" }
  ],
  idea: "逐项分辨每一件事是靠做功还是热传递来改变内能，其中有三项方式相同，选出不同的那一项。",
  options: [
    { key: "A", correct: false, reason: "反复弯折铁丝时，人对铁丝做功，机械能转化为铁丝的内能，使弯折处温度升高，属于**做功**，与 B、C 相同。" },
    { key: "B", correct: false, reason: "冬天搓手时，双手克服摩擦力做功，机械能转化为内能，属于**做功**，与 A、C 相同。" },
    { key: "C", correct: false, reason: "陨石冲入大气层时，与空气剧烈摩擦做功，机械能转化为内能，属于**做功**，与 A、B 相同。" },
    { key: "D", correct: true, reason: "煤气灶烧水时，高温火焰把热量传递给低温的水壶和水，属于**热传递**，与其余三项的做功方式不同。" }
  ],
  summary: "判断做功还是热传递看本质：能量发生转化是做功，热量从高温传向低温是热传递。"
},

"5": {
  keys: [
    { q: "干冰（固态二氧化碳）", m: "干冰在常温水中会直接由固态变成气态二氧化碳，发生升华并吸收大量热量。", at: [["A", "干冰升华时吸收大量热量"], ["C", "干冰直接升华产生的气态二氧化碳"], ["D", "干冰在常温常压下由固态直接变为气态，发生的是升华"]] },
    { q: "云雾缭绕", m: "人眼能看见的“白雾”不是气体，而是空气中的水蒸气遇冷液化形成的小水滴。", at: [["B", "“白雾”的主要成分是小水滴"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "升华与液化", content: "升华是物质由固态直接变成气态的过程，要吸收大量热量；液化是物质由气态变成液态的过程，要放出热量。二氧化碳气体和水蒸气都无色透明看不见，能看见的“白雾”是液化形成的小水滴。" }
  ],
  idea: "理清烧杯里外发生的两次物态变化：水里是干冰直接升华吸热冒出二氧化碳气泡，烧杯上方是空气中的水蒸气遇冷液化成小水滴。",
  options: [
    { key: "A", correct: true, reason: "干冰升华时吸收大量热量，使烧杯周围温度急剧降低，空气中的水蒸气遇冷液化成小水滴，形成“白雾”，所以“白雾”的形成与干冰升华吸热有关。" },
    { key: "B", correct: false, reason: "气态二氧化碳是无色透明、肉眼看不见的，“白雾”的主要成分是小水滴，不是二氧化碳。" },
    { key: "C", correct: false, reason: "烧杯里的水并没有真正加热沸腾，水中升起的气泡主要是干冰直接升华产生的气态二氧化碳，不是水蒸气。" },
    { key: "D", correct: false, reason: "干冰在常温常压下由固态直接变为气态，发生的是升华，不会先熔化成液态再汽化。" }
  ],
  pitfalls: ["看到水里冒大量气泡、题干写“沸腾”，容易误以为水真的沸腾产生了水蒸气。这里的“沸腾”加了引号，气泡其实是干冰升华放出的二氧化碳气体。"]
},

"6": {
  keys: [
    { q: "白天海陆风", m: "白天太阳同时照射陆地和海洋，吸收热量相近时，比热容小的物质升温更快。", at: [[1, "陆地土壤砂石的比热容比海水小"]] },
    { q: "白天陆地热空气上升、近地面吹海风", src: "题图", m: "题图中陆地上方箭头向上、海风从海洋吹向陆地，说明陆地上方空气密度小、近地面气压低。", at: [[2, "陆地上方空气受热膨胀，体积变大，密度较小，热空气上升"]] },
    { goal: true, q: "与海洋相比，陆地的土地", m: "依次确定比热容、升温快慢、空气密度和气压四个特点。" }
  ],
  crux: 1,
  answer: "B",
  knowledge: [
    { name: "比热容与海陆风的形成", content: "由 $Q=cm\\Delta t$ 可知，质量和吸收热量相同时，比热容 $c$ 越小，升高的温度 $\\Delta t$ 越大。空气受热膨胀后密度变小而上升，近地面形成低气压，风总是从高气压区吹向低气压区。" }
  ],
  idea: "按因果链一步步推：比热容大小 → 相同日照下的升温快慢 → 空气受热膨胀后的密度 → 近地面气压高低。",
  steps: [
    {
      title: "比较比热容与升温快慢",
      work: ["与海水相比，陆地土壤砂石的比热容比海水小。", "在白天相同日照条件下，陆地升温较快，地面温度高于海面温度。"],
      why: "质量相同、吸收相同热量时，比热容越小，温度升高越多。"
    },
    {
      title: "判断空气密度与气压",
      work: ["陆地上方空气受热膨胀，体积变大，密度较小，热空气上升（对应题图中陆地上方向上的箭头），导致陆地近地面气压较低。", "海洋上方空气温度较低、密度较大、气压较高，于是海风从海洋吹向陆地。"],
      why: "由 $\\rho=\\dfrac{m}{V}$ 可知，质量不变的空气膨胀后体积变大、密度变小；热空气上升离开地面后，近地面气压降低。"
    }
  ],
  options: [
    { key: "A", correct: false, reason: "陆地比热容较小、空气密度较小说对了，但在相同日照下陆地升温应较快、近地面气压应较低，不是升温较慢、气压较高。" },
    { key: "B", correct: true, reason: "陆地比热容较小，相同日照下升温较快，上方热空气膨胀导致密度较小、上升后近地面气压较低，完全符合白天海风成因。" },
    { key: "C", correct: false, reason: "陆地土地的比热容比海水小、热空气密度较小，不是比热容较大、空气密度较大。" },
    { key: "D", correct: false, reason: "陆地土地的比热容比海水小，白天升温较快，不是比热容较大、升温较慢。" }
  ],
  summary: "记牢海水的比热容比砂石大：白天陆地热、空气升、气压低，吹海风；夜晚陆地冷，吹陆风。"
},

"7": {
  keys: [
    { q: "一个工作循环的四个冲程", m: "四冲程汽油机的工作顺序固定是：吸气 → 压缩 → 做功 → 排气。", at: [[5, "按吸气 → 压缩 → 做功 → 排气的顺序排列"]] },
    { q: "甲、乙、丙、丁四图的气门开闭、火花塞与活塞箭头", src: "题图", m: "先看气门开闭：一开一关是吸气或排气，都关是压缩或做功；再看活塞运动方向和火花塞是否点火。", at: [[1, "图丁左侧进气门打开"], [2, "图丙两个气门都关闭，火花塞不点火"], [3, "图乙两个气门都关闭，火花塞发出电火花"], [4, "图甲右侧排气门打开"]] }
  ],
  crux: 5,
  answer: "B",
  knowledge: [
    { name: "汽油机的四个冲程", content: "一个工作循环依次为：①吸气冲程（进气门开、排气门关、活塞下行）；②压缩冲程（两气门关、活塞上行）；③做功冲程（两气门关、火花塞点火、活塞下行）；④排气冲程（进气门关、排气门开、活塞上行）。" }
  ],
  idea: "先逐张看气门开闭、火花塞和活塞上的上下箭头，认出甲、乙、丙、丁各是哪个冲程，再按吸气、压缩、做功、排气排顺序。",
  steps: [
    { title: "识别图丁", work: ["图丁左侧进气门打开，右侧排气门关闭，活塞上的箭头向下（活塞下行），是**吸气冲程**。"] },
    { title: "识别图丙", work: ["图丙两个气门都关闭，火花塞不点火，活塞上的箭头向上（活塞上行），气体被压缩，是**压缩冲程**。"] },
    { title: "识别图乙", work: ["图乙两个气门都关闭，火花塞发出电火花，活塞上的箭头向下（活塞下行），燃气推活塞做功，是**做功冲程**。"] },
    { title: "识别图甲", work: ["图甲右侧排气门打开，左侧进气门关闭，活塞上的箭头向上（活塞上行），废气排出气缸，是**排气冲程**。"] },
    { title: "排定先后顺序", work: ["按吸气 → 压缩 → 做功 → 排气的顺序排列，正确顺序是**丁、丙、乙、甲**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "甲是排气冲程，排在最后，不能排在第一位。" },
    { key: "B", correct: true, reason: "丁（吸气）→ 丙（压缩）→ 乙（做功）→ 甲（排气），顺序完全正确。" },
    { key: "C", correct: false, reason: "乙是做功冲程，不是第一个冲程。" },
    { key: "D", correct: false, reason: "丙是压缩冲程，应在吸气冲程（丁）之后，不能排在第一位。" }
  ],
  summary: "辨认冲程两步走：先看气门（开左吸、开右排、全关压或做），再看活塞箭头（上压排、下吸做）。"
},

"8": {
  keys: [
    { q: "闭合开关时", m: "在电源外部，电流总是从电池正极“+”出发，经用电器回到负极“−”。", at: [[1, "电流从电池右侧的正极“+”出发"], ["D", "电流从开关经 $a$ 流向电流表"]] },
    { q: "电流表“0.6”接线柱同时接了两根导线", src: "题图", m: "电流流到“0.6”接线柱处分成两支：一支直接去灯 $\\text{L}_2$，另一支进电流表后再去灯 $\\text{L}_1$。", at: [[1, "在电流表“0.6”接线柱处分成两路"], ["C", "只有流过灯 $\\text{L}_1$ 的电流穿过电流表内部"]] }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "实物电路的电流追踪法", content: "从电源正极出发顺着导线走到负极：若电流中途分开、最后再汇合，则是并联电路；只在某一条支路里的电表，只测该支路用电器的电流。" }
  ],
  idea: "先看清电池正负极位置（左负右正），从正极出发顺着导线一步步走，特别留意电流表“0.6”接线柱上的分流点。",
  figures: [
    {
      svg: figQ8,
      caption: "题图实物连接对应的等效电路图：电流在电流表“0.6”接线柱处分流",
      legend: [
        { color: "#e11d48", style: "solid", label: "干路电流（从正极经开关、$a$ 流向“0.6”接线柱）" },
        { color: "#2563eb", style: "solid", label: "灯 $\\text{L}_1$ 支路电流（经过电流表 $\\text{A}$）" },
        { color: "#16a34a", style: "solid", label: "灯 $\\text{L}_2$ 支路电流（不经过电流表内部）" }
      ]
    }
  ],
  steps: [
    {
      title: "沿电流方向追踪路径",
      work: ["闭合开关后，电流从电池右侧的正极“+”出发，经开关、导线上的点 $a$ 流到电流表的“0.6”接线柱。", "在电流表“0.6”接线柱处分成两路：一路直接沿下方导线经过灯 $\\text{L}_2$ 回到电池左侧的负极“−”；另一路进入电流表内部，从“−”接线柱流出后经过灯 $\\text{L}_1$，再汇合回到电池负极。"],
      why: "两根导线接在同一个接线柱上时，它们直接相通，电流可以直接从一根导线分流到另一根导线，不必都流进电表内部。"
    },
    {
      title: "判断串并联与元件作用",
      work: ["电流有两条独立路径，所以灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ **并联**。", "开关位于分流前的干路上，同时控制两盏灯；电流表只与灯 $\\text{L}_1$ 串联，测灯 $\\text{L}_1$ 的电流。"]
    }
  ],
  options: [
    { key: "A", correct: false, reason: "电流在“0.6”接线柱处分为两路分别经过两盏灯，所以灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 是**并联**的，不是串联。" },
    { key: "B", correct: false, reason: "开关接在电池正极附近的干路上，能同时控制灯 $\\text{L}_1$ 和灯 $\\text{L}_2$，不是只能控制灯 $\\text{L}_2$。" },
    { key: "C", correct: true, reason: "只有流过灯 $\\text{L}_1$ 的电流穿过电流表内部，所以电流表测的是灯 $\\text{L}_1$ 的电流。" },
    { key: "D", correct: false, reason: "电池右侧是正极“+”，闭合开关后，电流从开关经 $a$ 流向电流表，方向说反了。" }
  ],
  pitfalls: ["最容易误以为电流表接在干路上。放大看“0.6”接线柱：去灯 $\\text{L}_2$ 的导线接在“0.6”接线柱上，没有从“−”接线柱出来，所以流过灯 $\\text{L}_2$ 的电流没有经过电流表内部。"]
},

"9": {
  keys: [
    { q: "两盏灯都不亮", m: "串联电路中只有一处故障却两灯全灭，说明电路没有电流，故障一定是开路，不是短路。", at: [[1, "故障一定是某处开路"], ["C", "灯 $\\text{L}_2$ 仍然会亮"], ["D", "灯 $\\text{L}_1$ 仍然会亮"]] },
    { q: "用一根导线连接a、b两点后，灯L₁不亮，灯L₂亮", m: "导线把 $a$、$b$ 之间的灯 $\\text{L}_1$ 旁路后灯 $\\text{L}_2$ 亮了，说明断点就在 $a$、$b$ 之间，其余部分完好。", at: [[2, "电源、开关、灯 $\\text{L}_2$ 及其余导线都是通路"], [2, "原来的断点就在 $a$、$b$ 之间的灯 $\\text{L}_1$ 处"]] },
    { q: "故障只有一处", m: "已经定位到灯 $\\text{L}_1$ 开路，其他位置均无故障。", at: [["B", "灯 $\\text{L}_2$ 正常发光，没有开路"]] }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "用导线检测串联电路开路故障", content: "串联电路中两灯都不亮，说明电路存在开路。用一根完好的导线并联在某段元件两端时，若另一盏灯亮了，说明被导线短接的这段元件发生了开路。" }
  ],
  idea: "分两步缩小范围：先由“两灯都不亮”排除短路，定性为开路；再由“导线连 $a$、$b$ 后 $\\text{L}_2$ 亮”定位断点就在 $a$、$b$ 之间。",
  figures: [
    {
      svg: figQ9,
      caption: "用导线连接 $a$、$b$ 两点后，电流绕过开路的灯 $\\text{L}_1$，使灯 $\\text{L}_2$ 形成通路发光",
      legend: [
        { color: "#e11d48", style: "solid", label: "后接的 $a$、$b$ 导线及灯 $\\text{L}_1$ 开路位置" },
        { color: "#2563eb", style: "solid", label: "接上导线后的电流路径（灯 $\\text{L}_2$ 发光）" }
      ]
    }
  ],
  steps: [
    {
      title: "判断故障类型（开路还是短路）",
      work: ["图中灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 串联。闭合开关后两盏灯都不亮，说明电路中几乎没有电流，故障一定是某处开路。"],
      why: "串联电路中如果只有一盏灯短路，另一盏灯仍会有电流通过并且会发光（而且更亮）。"
    },
    {
      title: "定位开路位置",
      work: ["用导线连接 $a$、$b$ 两点后，灯 $\\text{L}_2$ 亮了，说明此时电源、开关、灯 $\\text{L}_2$ 及其余导线都是通路。", "原来的断点就在 $a$、$b$ 之间的灯 $\\text{L}_1$ 处，即灯 $\\text{L}_1$ 开路。"],
      why: "导线接通 $a$、$b$ 两点后正好跨过了灯 $\\text{L}_1$，电路立刻变通，说明原本断在灯 $\\text{L}_1$。"
    }
  ],
  options: [
    { key: "A", correct: true, reason: "灯 $\\text{L}_1$ 开路时两灯都不亮；用导线接通 $a$、$b$ 两点后电流绕过 $\\text{L}_1$ 流经 $\\text{L}_2$，所以 $\\text{L}_1$ 不亮、$\\text{L}_2$ 亮。" },
    { key: "B", correct: false, reason: "接上 $a$、$b$ 导线后灯 $\\text{L}_2$ 正常发光，没有开路；如果灯 $\\text{L}_2$ 开路，连接 $a$、$b$ 后两灯仍然都不亮。" },
    { key: "C", correct: false, reason: "如果灯 $\\text{L}_1$ 短路，开关闭合后灯 $\\text{L}_2$ 仍然会亮，不会出现两灯都不亮。" },
    { key: "D", correct: false, reason: "如果灯 $\\text{L}_2$ 短路，开关闭合后灯 $\\text{L}_1$ 仍然会亮；而且连接 $a$、$b$ 后会把电源直接短路，两灯都不亮。" }
  ],
  summary: "串联两灯全灭必开路；导线接哪段两端让另一灯亮了，开路就在哪段。"
},

"10": {
  keys: [
    { q: "灯泡L和电阻R的I-U图像", m: "定值电阻的阻值不变，$I$-$U$ 图像是过原点的直线（图线 B）；灯丝电阻随温度变化，图像是曲线（图线 A）。", at: [[1, "过原点的直线 B 表示定值电阻 $R$，弯曲的图线 A 表示灯泡 $\\text{L}$"], ["A", "直线 B 表示的是定值电阻 $R$"]] },
    { q: "只闭合开关S₁时，电流表的示数为0.2A", m: "$\\text{S}_2$ 断开，电路中只有电阻 $R$，通过 $R$ 的电流是 $0.2\\,\\text{A}$，从直线 B 可直接读出电源电压。", at: [[2, "电路中只有定值电阻 $R$ 接入，通过 $R$ 的电流 $I_R=0.2\\,\\text{A}$"]] },
    { q: "闭合开关S₁、S₂", src: "选项 C", m: "两开关都闭合时，$\\text{L}$ 与 $R$ 并联在电源两端，电流表测干路总电流。", at: [[3, "灯泡 $\\text{L}$ 与定值电阻 $R$ 并联在 $4\\,\\text{V}$ 的电源两端"]] },
    { q: "将L和R串联在5V的电源上", src: "选项 D", m: "串联时通过灯 $\\text{L}$ 和电阻 $R$ 的电流相等，且灯 $\\text{L}$ 与电阻 $R$ 的电压之和等于 $5\\,\\text{V}$。", at: [[4, "串联时通过灯 $\\text{L}$ 和电阻 $R$ 的电流相等，且电压之和等于 $5\\,\\text{V}$"]] }
  ],
  crux: 2,
  end: [3, "$I=I_R+I_{\\text{L}}=0.2\\,\\text{A}+0.5\\,\\text{A}=0.7\\,\\text{A}$"],
  answer: "C",
  knowledge: [
    { name: "串并联电路的 I-U 图像读法", content: "并联时各支路电压相等，在图像中作竖直线（同一电压 $U$）读出各支路电流再相加；串联时各元件电流相等，在图像中作水平线（同一电流 $I$）读出各元件电压再相加。" },
    { name: "欧姆定律", content: "$I=\\dfrac{U}{R}$。定值电阻阻值不变，$I$ 与 $U$ 成正比，图像是过原点的直线；小灯泡灯丝电阻随温度升高而增大，图像会向电压轴弯曲。" }
  ],
  idea: "先分清图甲中哪条线是灯泡 $\\text{L}$、哪条线是电阻 $R$；再由“只闭合 $\\text{S}_1$”求出电源电压；最后按并联读同电压、串联读同电流核对各选项。",
  figures: [
    {
      svg: figQ10,
      caption: "图甲 $I$-$U$ 图像的关键读点：并联找同电压（竖线），串联找同电流（横线）",
      legend: [
        { color: "#2563eb", style: "dashed", label: "并联 $U=4\\,\\text{V}$ 时：$I_{\\text{L}}=0.5\\,\\text{A}$，$I_R=0.2\\,\\text{A}$" },
        { color: "#e11d48", style: "dashed", label: "串联 $I=0.2\\,\\text{A}$ 时：$U_{\\text{L}}=1\\,\\text{V}$，$U_R=4\\,\\text{V}$" }
      ]
    }
  ],
  steps: [
    {
      title: "分辨图线 A 和图线 B",
      work: ["定值电阻的阻值不变，电流与电压成正比，所以过原点的直线 B 表示定值电阻 $R$，弯曲的图线 A 表示灯泡 $\\text{L}$。", "由直线 B 上点 $(6\\,\\text{V}, 0.3\\,\\text{A})$ 可知，$R=\\dfrac{U}{I}=\\dfrac{6\\,\\text{V}}{0.3\\,\\text{A}}=20\\,\\Omega$。"]
    },
    {
      title: "求电源电压",
      work: ["图乙中只闭合开关 $\\text{S}_1$（$\\text{S}_2$ 断开）时，灯泡 $\\text{L}$ 所在支路断开，电路中只有定值电阻 $R$ 接入，通过 $R$ 的电流 $I_R=0.2\\,\\text{A}$。", "在图甲直线 B 上找到纵轴 $0.2\\,\\text{A}$ 对应的横轴电压为 $4\\,\\text{V}$，即电源电压 $U=I_R R=0.2\\,\\text{A}\\times20\\,\\Omega=4\\,\\text{V}$。"],
      why: "只有一个用电器接入电源时，该用电器两端的电压就等于电源电压。"
    },
    {
      title: "求同时闭合 S₁、S₂ 时的总电流",
      work: ["同时闭合 $\\text{S}_1$、$\\text{S}_2$ 时，灯泡 $\\text{L}$ 与定值电阻 $R$ 并联在 $4\\,\\text{V}$ 的电源两端，电流表测干路电流。在图甲横轴 $4\\,\\text{V}$ 处向上看，直线 B 对应 $I_R=0.2\\,\\text{A}$，曲线 A 对应 $I_{\\text{L}}=0.5\\,\\text{A}$。", "$I=I_R+I_{\\text{L}}=0.2\\,\\text{A}+0.5\\,\\text{A}=0.7\\,\\text{A}$"]
    },
    {
      title: "核对串联在 5 V 电源上的电流",
      work: ["将 $\\text{L}$ 和 $R$ 串联在 $5\\,\\text{V}$ 电源上，串联时通过灯 $\\text{L}$ 和电阻 $R$ 的电流相等，且电压之和等于 $5\\,\\text{V}$。", "在图甲纵轴 $0.2\\,\\text{A}$ 处向右看，曲线 A 对应 $U_{\\text{L}}=1\\,\\text{V}$，直线 B 对应 $U_R=4\\,\\text{V}$，满足 $U_{\\text{L}}+U_R=1\\,\\text{V}+4\\,\\text{V}=5\\,\\text{V}$，所以串联电流是 $0.2\\,\\text{A}$。"],
      why: "若电流为 $0.3\\,\\text{A}$，仅电阻 $R$ 两端电压就达到 $0.3\\,\\text{A}\\times20\\,\\Omega=6\\,\\text{V}$，已超过 $5\\,\\text{V}$ 电源电压。"
    }
  ],
  options: [
    { key: "A", correct: false, reason: "直线 B 表示的是定值电阻 $R$ 的 $I$-$U$ 图像，灯泡 $\\text{L}$ 的图像是曲线 A。" },
    { key: "B", correct: false, reason: "只闭合 $\\text{S}_1$ 时电流为 $0.2\\,\\text{A}$，查直线 B 得电源电压是 $4\\,\\text{V}$，不是 $6\\,\\text{V}$。" },
    { key: "C", correct: true, reason: "灯泡 $\\text{L}$ 与定值电阻 $R$ 并联在 $4\\,\\text{V}$ 电源上，通过灯泡 $\\text{L}$ 和电阻 $R$ 的支路电流分别为 $0.5\\,\\text{A}$ 和 $0.2\\,\\text{A}$，干路电流表示数为 $0.7\\,\\text{A}$。" },
    { key: "D", correct: false, reason: "串联在 $5\\,\\text{V}$ 电源上时，电流为 $0.2\\,\\text{A}$（$1\\,\\text{V}+4\\,\\text{V}=5\\,\\text{V}$），不是 $0.3\\,\\text{A}$。" }
  ],
  summary: "$I$-$U$ 图像题口诀：定值电阻是直线，灯泡灯丝是曲线；并联画竖线相加电流，串联画横线相加电压。"
},

"11": {
  keys: [
    { q: "较为舒适的温度约26℃", src: "选项 A", m: "人体感到舒适的室内环境温度约 $23\\,^\\circ\\text{C}$～$26\\,^\\circ\\text{C}$。", at: [["A", "人体感觉舒适的室内温度大约在 $23\\,^\\circ\\text{C}$～$26\\,^\\circ\\text{C}$"]] },
    { q: "电冰箱的工作电流约为1A", src: "选项 B", m: "家用电冰箱电功率约 $200\\,\\text{W}$，在 $220\\,\\text{V}$ 家庭电路中工作电流约 $1\\,\\text{A}$。", at: [["B", "家用电冰箱的功率约为 $200\\,\\text{W}$"]] },
    { q: "1m长铜导线电阻约10Ω", src: "选项 C", m: "铜的导电性能很好，实验室 $1\\,\\text{m}$ 长铜导线的电阻极小，远小于 $1\\,\\Omega$。", at: [["C", "实验室里 $1\\,\\text{m}$ 长的铜导线电阻大约只有 $0.01\\,\\Omega$"]] },
    { q: "大约是36V", src: "选项 D", m: "安全电压是“不高于 $36\\,\\text{V}$”，不能说成“大约是 $36\\,\\text{V}$”。", at: [["D", "对人体的安全电压是**不高于** $36\\,\\text{V}$"]] }
  ],
  answer: "AB",
  knowledge: [
    { name: "常见物理量的估测", content: "舒适室温约 $23\\,^\\circ\\text{C}$～$26\\,^\\circ\\text{C}$；家用电冰箱工作电流约 $1\\,\\text{A}$；实验用铜导线电阻极小（远小于 $1\\,\\Omega$）；对人体的安全电压是不高于 $36\\,\\text{V}$。" }
  ],
  idea: "逐项与课本和生活常识对照，特别注意 D 项中“大约是”和“不高于”的区别。",
  options: [
    { key: "A", correct: true, reason: "人体感觉舒适的室内温度大约在 $23\\,^\\circ\\text{C}$～$26\\,^\\circ\\text{C}$，教室内 $26\\,^\\circ\\text{C}$ 较为舒适，符合实际。" },
    { key: "B", correct: true, reason: "我国家庭电路电压 $U=220\\,\\text{V}$，家用电冰箱的功率约为 $200\\,\\text{W}$，由电流 $I=\\dfrac{P}{U}\\approx\\dfrac{200\\,\\text{W}}{220\\,\\text{V}}\\approx0.91\\,\\text{A}$（$P$ 为电功率），工作电流约为 $1\\,\\text{A}$，符合实际。" },
    { key: "C", correct: false, reason: "铜是优良导体，实验室里 $1\\,\\text{m}$ 长的铜导线电阻大约只有 $0.01\\,\\Omega$ 到 $0.02\\,\\Omega$，远小于 $10\\,\\Omega$。" },
    { key: "D", correct: false, reason: "对人体的安全电压是**不高于** $36\\,\\text{V}$（如 $12\\,\\text{V}$、$24\\,\\text{V}$ 也安全，而超过 $36\\,\\text{V}$ 如 $38\\,\\text{V}$ 就不安全），不能说成“大约是 $36\\,\\text{V}$”。" }
  ],
  pitfalls: ["D 项是高频文字坑：安全电压一定要写“不高于 $36\\,\\text{V}$”，写成“等于 $36\\,\\text{V}$”或“大约是 $36\\,\\text{V}$”都错。"]
},

"12": {
  keys: [
    { q: "雨的形成", src: "选项 A", m: "雨是液态的水，主要由高空水蒸气液化或小冰晶熔化形成，不是升华。", at: [["A", "雨是液态小水滴"]] },
    { q: "露的形成", src: "选项 B", m: "露是空气中的水蒸气遇冷变成液态小水珠，属于液化并放热。", at: [["B", "露是空气中的水蒸气遇冷变成的液态小水珠"]] },
    { q: "霜的形成", src: "选项 C", m: "霜是空气中的水蒸气遇冷直接变成固态小冰晶，属于凝华并放热。", at: [["C", "霜是空气中的水蒸气遇冷直接变成的固态小冰晶"]] },
    { q: "雪的形成", src: "选项 D", m: "雪是高空水蒸气遇冷直接变成固态小冰晶，属于凝华并放热。", at: [["D", "雪是高空水蒸气遇冷直接凝华形成的固态小冰晶"]] }
  ],
  answer: "BC",
  knowledge: [
    { name: "自然现象中的物态变化与吸放热", content: "六种物态变化中，熔化、汽化、升华吸热；凝固、液化、凝华放热。露、雾是液化形成；霜、雪、雾凇是凝华形成。" }
  ],
  idea: "每一项都查两件事：先看起点和终点是什么状态，确定物态变化名称；再看这一变化是吸热还是放热。",
  options: [
    { key: "A", correct: false, reason: "雨是液态小水滴，主要是由高空水蒸气遇冷液化（放热）或高空小冰晶下落熔化（吸热）形成的；升华是固态直接变气态，与雨的形成无关。" },
    { key: "B", correct: true, reason: "露是空气中的水蒸气遇冷变成的液态小水珠，由气态变液态是液化现象，此过程放热。" },
    { key: "C", correct: true, reason: "霜是空气中的水蒸气遇冷直接变成的固态小冰晶，由气态直接变固态是凝华现象，此过程放热。" },
    { key: "D", correct: false, reason: "雪是高空水蒸气遇冷直接凝华形成的固态小冰晶，此过程放热；不是凝固现象，而且凝固也是放热而不是吸热。" }
  ],
  summary: "判断物态变化正误要同时查两处：变化名称对不对，吸热放热对不对。"
},

"13": {
  keys: [
    { q: "质量相等、初温相同", m: "水和食用油的质量和初温都控制相同，这样升温快慢和加热时间就能直接反映吸热能力。", at: [["B", "质量相等的水和食用油吸收相同热量时"], ["C", "质量相等的水和食用油加热相同时间"]] },
    { q: "完全相同的电加热器", m: "加热器完全相同，说明相同时间内水和食用油吸收的热量相同。", at: [["D", "完全相同的电加热器在相同时间内放出的热量相等"], ["A", "质量相等、升高相同温度时，水吸收的热量更多"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "比较不同物质的吸热能力", content: "用相同加热器加热质量相等的不同物质：①加热相同时间（吸收相同热量），升温越少，吸热能力越强（比热容越大）；②升高相同温度，加热时间越长（吸收热量越多），吸热能力越强。" }
  ],
  idea: "记住两条核心依据：相同电加热器加热相同时间，两液体吸热一定相同；水的比热容大于食用油，吸热能力更强。",
  options: [
    { key: "A", correct: false, reason: "水的比热容比食用油大，质量相等、升高相同温度时，水吸收的热量更多，所需加热时间比食用油更长，不相同。" },
    { key: "B", correct: true, reason: "质量相等的水和食用油吸收相同热量时，食用油升温较快，说明食用油吸热能力较弱（比热容较小）。" },
    { key: "C", correct: true, reason: "质量相等的水和食用油加热相同时间（吸收相同热量），水升温较少，说明水吸热能力较强（比热容较大）。" },
    { key: "D", correct: true, reason: "完全相同的电加热器在相同时间内放出的热量相等，所以水和食用油吸收的热量相同，只是由于比热容不同，升高的温度不同。" }
  ],
  pitfalls: ["容易把“加热相同时间”和“升温相同”弄混：加热相同时间意味着吸收的热量相同，并不是温度升高相同。"]
},

"14": {
  keys: [
    { q: "既能同时工作又能单独工作", src: "选项 A", m: "各用电器独立工作、互不影响，说明它们是并联的。", at: [["A", "照明灯和电动机互不影响，是并联的"]] },
    { q: "晚上同时亮起，早晨同时熄灭", src: "选项 B", m: "同时开关不一定就是串联，并联电路用干路总开关也能做到同时亮灭。", at: [["B", "同时亮灭是因为干路总开关统一控制"]] },
    { q: "照明灯亮，听见压缩机停止工作", src: "选项 C", m: "照明灯工作而压缩机停止工作，说明照明灯和压缩机互不影响，是并联。", at: [["C", "照明灯亮着而压缩机停着，照明灯和压缩机互不影响"]] },
    { q: "使用时互不影响", src: "选项 D", m: "互不影响是并联电路最根本的判断依据。", at: [["D", "照明灯和其他用电器使用时互不影响、能独立工作，都是并联的"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "串、并联电路的辨别", content: "并联电路中各支路用电器互不影响，可以单独工作也可以同时工作；串联电路中各用电器互相影响，一处断开所有用电器都停止工作。" }
  ],
  idea: "判断生活电路是串联还是并联，不要只看是不是“同时亮同时灭”，核心是看一个用电器停了或坏了，会不会影响另一个。",
  options: [
    { key: "A", correct: true, reason: "抽油烟机的照明灯和电动机既能同时工作又能单独工作，说明照明灯和电动机互不影响，是并联的。" },
    { key: "B", correct: false, reason: "马路两旁的路灯坏了一盏，其余路灯仍然照常发光，互不影响，所以路灯是**并联**的；同时亮灭是因为干路总开关统一控制。" },
    { key: "C", correct: true, reason: "打开冰箱门时照明灯亮着而压缩机停着，照明灯和压缩机互不影响，说明照明灯和压缩机是并联的。" },
    { key: "D", correct: true, reason: "家庭电路中照明灯和其他用电器使用时互不影响、能独立工作，都是并联的。" }
  ],
  pitfalls: ["B 项最容易误选：干路开关控制所有并联支路时，各路灯也会同时亮、同时灭，不能单凭“同时亮灭”判断为串联。"]
},

"15": {
  keys: [
    { q: "电源电压保持不变", m: "串联电路中两电阻的电压之和始终等于不变的电源电压 $U$，且总电阻变大时电流变小。", at: [[3, "电源电压 $U$ 不变"], ["B", "总电压就是保持不变的电源电压 $U$"]] },
    { q: "滑片P向右移动", m: "变阻器 $R_2$ 接入的是滑片 $\\text{P}$ 左侧的电阻丝，向右移时接入阻值变大。", at: [[2, "滑片 $\\text{P}$ 向右移动，接入电路的电阻丝变长"]] },
    { q: "V₁、V₂、A 的连接位置", src: "题图", m: "$R_1$ 与 $R_2$ 串联，$\\text{V}_1$ 测 $R_1$ 电压，$\\text{V}_2$ 测 $R_2$ 电压，电流表 $\\text{A}$ 测电路电流。", at: [[1, "$\\text{V}_1$ 测定值电阻 $R_1$ 两端的电压 $U_1$，$\\text{V}_2$ 测变阻器 $R_2$ 两端的电压 $U_2$"]] }
  ],
  crux: 2,
  answer: "ABD",
  knowledge: [
    { name: "串联动态电路与比值分析", content: "串联电路中，电压表与电流表示数的比值等于该电压表所测电阻的阻值（$R=\\dfrac{U}{I}$）；各部分电压之和等于电源电压（$U_1+U_2=U$）。" }
  ],
  idea: "先看清连接方式、变阻器接入哪一段以及两块电压表各测谁，再把选项中的“比值”“之和”“乘积”分别看成对应的电阻、总电压和两数相乘来判断。",
  figures: [
    {
      svg: figQ15,
      caption: "$R_1$ 与 $R_2$ 串联，$\\text{V}_1$ 测 $R_1$、$\\text{V}_2$ 测 $R_2$；滑片 $\\text{P}$ 右移时接入左段变长",
      legend: [
        { color: "#2563eb", style: "solid", label: "滑动变阻器 $R_2$ 接入电路的部分（滑片 $\\text{P}$ 左侧）" },
        { color: "#e11d48", style: "solid", label: "滑片 $\\text{P}$ 向右移动方向（$R_2$ 接入阻值变大）" }
      ]
    }
  ],
  steps: [
    {
      title: "判断连接方式与电表测量对象",
      work: ["从电源右侧正极出发，电流依次经过开关 $\\text{S}$、定值电阻 $R_1$、滑动变阻器 $R_2$、电流表 $\\text{A}$ 回到负极，所以 $R_1$ 与 $R_2$ 串联。", "$\\text{V}_1$ 测定值电阻 $R_1$ 两端的电压 $U_1$，$\\text{V}_2$ 测变阻器 $R_2$ 两端的电压 $U_2$，电流表 $\\text{A}$ 测电路总电流 $I$。"]
    },
    {
      title: "判断 R₂ 接入阻值的变化",
      work: ["图中滑片 $\\text{P}$ 与 $R_2$ 右端用导线连在一起，滑片 $\\text{P}$ 右侧的电阻丝被短接，接入电路的是滑片 $\\text{P}$ 左侧的电阻丝。", "滑片 $\\text{P}$ 向右移动，接入电路的电阻丝变长，$R_2$ 接入的阻值变大。"]
    },
    {
      title: "判断电流和电压的变化",
      work: ["总电阻 $R_{\\text{总}}=R_1+R_2$ 变大。电源电压 $U$ 不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 可知电路电流 $I$ 变小。", "定值电阻 $R_1$ 阻值不变，所以 $U_1=IR_1$ 变小；由串联电压规律 $U_2=U-U_1$ 可知 $U_2$ 变大。"]
    }
  ],
  options: [
    { key: "A", correct: true, reason: "由欧姆定律可知 $\\dfrac{U_1}{I}=R_1$，$R_1$ 是定值电阻，$R_1$ 的阻值不随电压和电流变化，所以 $\\text{V}_1$ 与 $\\text{A}$ 示数的比值不变。" },
    { key: "B", correct: true, reason: "$R_1$ 与 $R_2$ 串联，两电压表示数之和 $U_2+U_1$ 等于总电压，总电压就是保持不变的电源电压 $U$。" },
    { key: "C", correct: false, reason: "$\\dfrac{U_2}{I}=R_2$，代表滑动变阻器接入电路的阻值。滑片 $\\text{P}$ 向右移动时 $R_2$ 变大，所以 $\\text{V}_2$ 与 $\\text{A}$ 示数的比值**变大**，不是不变。" },
    { key: "D", correct: true, reason: "滑片右移时 $U_1$ 变小、电流 $I$ 也变小，所以 $U_1$ 与 $I$ 的乘积 $U_1 I$ 一定变小。" }
  ],
  summary: "看到电压表与电流表的比值，先用 $R=\\dfrac{U}{I}$ 换成该电压表所测元件的电阻：定值电阻阻值不变，变阻器阻值随滑片移动而变。"
},

"16": {
  keys: [
    { q: "冬季贮菜的地窖里要放几桶水", m: "冬天温度降到 $0\\,^\\circ\\text{C}$ 以下时，桶里液态的水会结成固态的冰，发生凝固。", at: [["idea", "液态的水会结成固态的冰，发生**凝固**"]] },
    { q: "使地窖的温度不至于降得太低", m: "要减缓地窖降温，水的物态变化必须向外放出热量。", at: [["idea", "凝固过程向外**放热**"]] }
  ],
  answer: "凝固；放热",
  knowledge: [
    { name: "凝固放热", content: "物质由液态变成固态的过程叫做凝固，凝固过程要放出热量。" }
  ],
  idea: "冬天冷空气使地窖温度下降，降到 $0\\,^\\circ\\text{C}$ 以下时，桶里液态的水会结成固态的冰，发生**凝固**，凝固过程向外**放热**，从而使地窖温度不至于降得太低，保护蔬菜不被冻坏。",
  pitfalls: ["不要把“凝固”写成“凝华”。水本来是液态，变成固态的冰是凝固，不是气态直接变固态的凝华。"]
},

"17": {
  keys: [
    { q: "把铁块放入炉中加热", m: "高温炉火把热量传递给低温铁块，属于热传递改变内能。", at: [[1, "高温炉火把热量传递给低温铁块，是通过**热传递**改变铁块的内能"]] },
    { q: "将烧红的铁器迅速放入冷水中“淬火”", m: "冷水吸收大量热量后自身温度升高不多，利用了水的比热容较大。", at: [[2, "主要利用了水的**比热容**较大"]] }
  ],
  crux: 2,
  answer: "热传递；比热容",
  knowledge: [
    { name: "热传递与水的比热容", content: "不同温度物体间发生热量转移是热传递；水的比热容较大，质量相同的冷水吸收大量热量时温度升高较少，适合作为冷却剂。" }
  ],
  idea: "分别看两个工序：炉中加热看内能改变的方式；冷水淬火看水作为冷却剂所利用的物理属性。",
  steps: [
    { title: "判断第 1 空", work: ["把铁块放入炉中加热时，高温炉火把热量传递给低温铁块，是通过**热传递**改变铁块的内能。"] },
    { title: "判断第 2 空", work: ["把烧红的铁器放入冷水中迅速降温，主要利用了水的**比热容**较大：吸收大量热量时水的温度不会升得太高，冷却效果好。"] }
  ],
  pitfalls: ["注意题目问的是“把铁块放入炉中加热”这一步，不是问“锻打铁器”。炉中加热是热传递，铁锤锻打才是做功。"]
},

"18": {
  keys: [
    { q: "为比较电阻大小，应将电流表与电阻", m: "电流表必须与被测电阻串联，在电压一定时通过电流大小间接比较电阻大小。", at: [[1, "电流表必须与被测电阻**串联**"]] },
    { q: "探究电阻大小与导体横截面积的关系", m: "用控制变量法：保持材料和长度都相同，只改变横截面积。", at: [[2, "必须保持**材料**和**长度**相同，只让**横截面积**不同"]] },
    { q: "四根电阻丝的材料、长度和横截面积", src: "题图", m: "题图中 A（镍铬、短、$S$）、B（镍铬、长、$S$）、C（镍铬、短、$2S$）、D（锰铜、短、$S$）。", at: [[2, "A 和 C 两根电阻丝都是镍铬合金、长度相等，横截面积分别为 $S$ 和 $2S$"]] }
  ],
  crux: 2,
  answer: "串联；AC",
  knowledge: [
    { name: "探究影响导体电阻大小的因素", content: "导体电阻与材料、长度、横截面积有关。实验采用控制变量法（研究一个因素时保持另外两个因素相同）和转换法（串联电流表，用电流表示数大小反映电阻大小）。" }
  ],
  idea: "第 1 空按电流表连接规则填；第 2 空按控制变量法，在题图四根电阻丝中挑出材料相同、长度相同、只有粗细不同的两根。",
  steps: [
    { title: "确定电流表接法", work: ["电流表必须与被测电阻**串联**。电源电压一定时，电路中电流表示数越小，说明接入的电阻丝阻值越大。"] },
    { title: "筛选两根电阻丝", work: ["要探究电阻与横截面积的关系，必须保持**材料**和**长度**相同，只让**横截面积**不同。", "看题图可知，A 和 C 两根电阻丝都是镍铬合金、长度相等，横截面积分别为 $S$ 和 $2S$，所以选择 **A、C**（写 AC）。"], why: "A、B 是探究与长度的关系；A、D 是探究与材料的关系。" }
  ],
  summary: "控制变量法选器材：研究哪个量，就只让那个量不同，其余量必须完全相同。"
},

"19": {
  keys: [
    { q: "挡板P固定在滑动变阻器R₂的滑片上方", m: "滑片 $\\text{P}$ 只连着电压表，不改变主电路中电流流经电阻丝的总长度。", at: [[1, "滑片 $\\text{P}$ 只与电压表相连"]] },
    { q: "电压表并联在滑片P和B端之间", src: "题图乙", m: "电压表电阻极大相当于断路，几乎无电流从滑片 $\\text{P}$ 流过，电流走完整个 $R_2$；电压表测 $\\text{PB}$ 段电压。", at: [[1, "电压表相当于断路，几乎没有电流通过滑片 $\\text{P}$"], [3, "电压表并联在滑片 $\\text{P}$ 与 $\\text{B}$ 端之间，测 $\\text{PB}$ 段电阻丝两端的电压"]] },
    { q: "由B端向A端滑动", m: "滑片 $\\text{P}$ 向左移动，$\\text{PB}$ 段电阻丝变长，阻值 $R_{\\text{PB}}$ 变大。", at: [[3, "滑片 $\\text{P}$ 由 $\\text{B}$ 端向 $\\text{A}$ 端（向左）滑动时，$\\text{PB}$ 段电阻丝变长"]] }
  ],
  crux: 1,
  answer: "不变；变大",
  knowledge: [
    { name: "滑动变阻器全值接入的动态电路", content: "当滑片只与电压表相连时，因电压表阻值极大相当于断路，滑动变阻器的全部电阻丝始终接入主电路，总电阻和电路电流都不变；电压表只测量滑片与一端之间那段电阻丝的电压，满足 $U=IR_{\\text{段}}$。" }
  ],
  idea: "先拆掉相当于断路的电压表看主电路：会发现滑动变阻器 $R_2$ 的整根电阻丝都接在电路里，滑片移动根本不改变总电阻。",
  figures: [
    {
      svg: figQ19,
      caption: "题图乙电路分析：电流走完整个 $R_2$，电压表只测 $\\text{PB}$ 段电压",
      legend: [
        { color: "#e11d48", style: "solid", label: "主电路电流路径（流经全部 $R_2$，总电阻不变）" },
        { color: "#2563eb", style: "solid", label: "电压表 $\\text{V}$ 测量的 $\\text{PB}$ 段及挡板推动方向" }
      ]
    }
  ],
  steps: [
    {
      title: "分析主电路（把电压表看作断路）",
      work: ["图乙中滑片 $\\text{P}$ 只与电压表相连。电压表相当于断路，几乎没有电流通过滑片 $\\text{P}$，所以电流必须从 $\\text{B}$ 端流过整根电阻丝到达 $\\text{A}$ 端，再经过定值电阻 $R_1$。", "$R_1$ 与滑动变阻器 $R_2$ 的全部阻值串联。"]
    },
    {
      title: "判断电流表示数变化",
      work: ["滑片 $\\text{P}$ 移动时，主电路总电阻 $R_{\\text{总}}=R_1+R_2$ 始终不变，电源电压也不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 可知电路电流**不变**，电流表示数**不变**。"]
    },
    {
      title: "判断电压表示数变化",
      work: ["电压表并联在滑片 $\\text{P}$ 与 $\\text{B}$ 端之间，测 $\\text{PB}$ 段电阻丝两端的电压 $U_{\\text{V}}=IR_{\\text{PB}}$。", "滑片 $\\text{P}$ 由 $\\text{B}$ 端向 $\\text{A}$ 端（向左）滑动时，$\\text{PB}$ 段电阻丝变长，阻值 $R_{\\text{PB}}$ 变大，而电流 $I$ 不变，所以电压表示数**变大**。"]
    }
  ],
  pitfalls: ["最容易惯性思维觉得滑片移动总电阻就会变。一定要看滑片连着什么：滑片只连电压表时，电流不走滑片，主电路电流不变。"]
},

"20": {
  keys: [
    { q: "用任意一只手柄刹车时，该手柄上的开关就断开，电动机停止工作", m: "只要 $\\text{S}_1$ 或 $\\text{S}_2$ 任一断开，电动机就断电停转，说明两个开关必须串联控制电动机。", at: [[1, "断开 $\\text{S}_1$ 或断开 $\\text{S}_2$ 都会切断电动机的电流"]] },
    { goal: true, q: "请画出符合要求的电路图", m: "把电源、开关 $\\text{S}_1$、开关 $\\text{S}_2$ 和电动机 $\\text{M}$ 依次串联成一条闭合回路。" }
  ],
  crux: 1,
  answer: "将电源、开关S₁、开关S₂和电动机M依次串联构成闭合电路。",
  knowledge: [
    { name: "串联开关的控制作用", content: "几个开关串联在同一电路中时，只有所有开关同时闭合，用电器才工作；只要断开其中任意一个开关，整个电路就断开，用电器停止工作。" }
  ],
  idea: "用“任意断开一个就停”判断开关之间是串联关系，再把电源、两个开关和电动机顺次连成一个矩形闭合回路。",
  figures: [
    {
      svg: figQ20,
      caption: "电源、开关 $\\text{S}_1$、电动机 $\\text{M}$、开关 $\\text{S}_2$ 顺次串联"
    }
  ],
  steps: [
    {
      title: "判断开关的连接方式",
      work: ["行驶中握住左手或右手任意一只刹车手柄，对应开关断开，电动机就停止工作。断开 $\\text{S}_1$ 或断开 $\\text{S}_2$ 都会切断电动机的电流，说明 $\\text{S}_1$、$\\text{S}_2$ 互相制约、缺一不可，必须与电动机 $\\text{M}$ **串联**。"],
      why: "如果两开关并联，断开一个开关时电流仍能从另一个闭合的开关流过，刹车时电动机无法断电。"
    },
    {
      title: "规范绘制电路图",
      work: ["用横平竖直的导线将电源、开关 $\\text{S}_1$、电动机 $\\text{M}$、开关 $\\text{S}_2$ 依次连成一个闭合矩形回路，并清楚标出 $\\text{S}_1$、$\\text{S}_2$、$\\text{M}$ 和电源。"]
    }
  ],
  check: "代入检验：不刹车时 $\\text{S}_1$、$\\text{S}_2$ 都闭合，电动机正常运转；只捏左手刹车（$\\text{S}_1$ 断开）或只捏右手刹车（$\\text{S}_2$ 断开），电路均断开，电动机停转，符合要求。",
  scoring: ["参考分法（共 3 分）：将 $\\text{S}_1$、$\\text{S}_2$ 和电动机 $\\text{M}$ 串联接在电源两端得 2 分；元件符号规范、字母标注齐全且导线拐角横平竖直无缺口得 1 分。"],
  pitfalls: ["不要漏标开关名称 $\\text{S}_1$、$\\text{S}_2$，也不要把元件画在矩形导线的拐角上。"]
},

"21": {
  keys: [
    { q: "白天“夏雨荷眨眼睛”，晚上“穿亮衣”，更惊艳的是还能看到“穿亮衣的夏雨荷眨眼睛”", m: "“眨眼睛”（电动机）和“穿亮衣”（灯泡）既能各自单独工作，又能同时工作，互不影响，必须并联。", at: [[1, "电动机和灯泡互不影响，必须**并联**"]] },
    { q: "一个灯泡，一个电动机，两个开关、电池和导线", m: "每条支路各串联一个开关，才能实现各自独立控制。", at: [[2, "灯泡支路串联一个开关 $\\text{S}_1$，电动机支路串联另一个开关 $\\text{S}_2$"]] },
    { goal: true, q: "请画出符合要求的电路图", m: "画两条并联支路分别控制灯泡和电动机，再接到电池两端。" }
  ],
  crux: 1,
  answer: "将灯泡与一个开关串联成一条支路，电动机与另一个开关串联成另一条支路，两条支路并联接在电池两端。",
  knowledge: [
    { name: "并联电路与支路开关设计", content: "两个用电器既能单独工作又能同时工作，说明它们互不影响，必须并联；要想分别独立控制每个用电器，需要在各自所在的支路上串联一个开关。" }
  ],
  idea: "把情景翻译成电学元件：“眨眼睛”对应电动机，“穿亮衣”对应灯泡；既能单开又能同开，说明是两条各带开关的并联支路。",
  figures: [
    {
      svg: figQ21,
      caption: "灯泡 $\\text{L}$ 与开关 $\\text{S}_1$ 为一条支路，电动机 $\\text{M}$ 与开关 $\\text{S}_2$ 为另一条支路，两条支路并联在电池两端"
    }
  ],
  steps: [
    {
      title: "确定用电器连接方式",
      work: ["白天只眨眼睛（只有电动机工作），晚上只穿亮衣（只有灯泡工作），还能同时实现两种效果。说明电动机和灯泡互不影响，必须**并联**。"]
    },
    {
      title: "确定两个开关的位置并作图",
      work: ["灯泡支路串联一个开关 $\\text{S}_1$，电动机支路串联另一个开关 $\\text{S}_2$，再把两条支路并联接到电池两端。", "导线交叉相连的两个分支节点处要画上实心黑点。"],
      why: "如果把其中一个开关放在干路上，那么断开干路开关时两个用电器都会停，不能单独控制另一个。"
    }
  ],
  check: "代入检验：只闭合 $\\text{S}_2$，只有电动机工作（白天眨眼睛）；只闭合 $\\text{S}_1$，只有灯泡发光（晚上穿亮衣）；同时闭合 $\\text{S}_1$、$\\text{S}_2$，灯泡和电动机同时工作，全部符合要求。",
  scoring: ["参考分法（共 3 分）：灯泡与电动机并联得 1 分；两条支路各串联一个独立开关得 1 分；电源、灯泡、电动机符号规范且节点画实心点得 1 分。"],
  pitfalls: ["不要把一个开关画在干路上。干路开关断开时，另一条支路也无法单独工作。"]
},

"22": {
  keys: [
    { q: "10t的水从20℃升温到80℃", m: "水的质量 $m_1=10\\,\\text{t}=1.0\\times10^4\\,\\text{kg}$，初温 $20\\,^\\circ\\text{C}$、末温 $80\\,^\\circ\\text{C}$，可直接用吸热公式算热量。", at: [[1, "$m_1=10\\,\\text{t}=1.0\\times10^4\\,\\text{kg}$"], [2, "代入 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$、质量 $1.0\\times10^4\\,\\text{kg}$ 及温度升高量"]] },
    { q: "煤炉烧水效率为40%，煤的热值为3.0×10⁷ J/kg", m: "水吸收的热量只占煤完全燃烧放热的 $40\\%$，先由效率求出总放热，再除以热值求煤的质量。", at: [[3, "$Q_{\\text{放}}=\\dfrac{Q_{\\text{吸}}}{\\eta}=\\dfrac{2.52\\times10^9\\,\\text{J}}{40\\%}=6.3\\times10^9\\,\\text{J}$"], [4, "$m_{\\text{煤}}=\\dfrac{Q_{\\text{放}}}{q}=\\dfrac{6.3\\times10^9\\,\\text{J}}{3.0\\times10^7\\,\\text{J/kg}}=210\\,\\text{kg}$"]] },
    { q: "不计冷热水混合过程的热损失", m: "热水放出的热量全部被冷水吸收，即 $Q_{\\text{冷吸}}=Q_{\\text{热放}}$。", at: [[5, "不计热损失，冷水吸收的热量等于热水放出的热量：$Q_{\\text{冷吸}}=Q_{\\text{热放}}$"]] },
    { q: "20℃的冷水与储存的80℃热水按照一定比例混合，得到40℃的温水", m: "冷水升高 $20\\,^\\circ\\text{C}$，热水降低 $40\\,^\\circ\\text{C}$；最后温水总质量等于冷水加原来的 $10\\,\\text{t}$ 热水。", at: [[5, "冷水由 $20\\,^\\circ\\text{C}$ 升至 $40\\,^\\circ\\text{C}$，热水由 $80\\,^\\circ\\text{C}$ 降至 $40\\,^\\circ\\text{C}$"]] },
    { goal: true, q: "可为全体学生提供多少吨40℃温水", m: "求出冷水质量后，加上热水质量才是温水总质量。" }
  ],
  crux: 5,
  end: [6, "$m_{\\text{温}}=m_{\\text{热}}+m_{\\text{冷}}=10\\,\\text{t}+20\\,\\text{t}=30\\,\\text{t}$"],
  answer: "（1）$2.52\\times10^9\\,\\text{J}$；（2）$210\\,\\text{kg}$；（3）$30\\,\\text{t}$",
  knowledge: [
    { name: "吸热公式与热效率", content: "物体吸热 $Q_{\\text{吸}}=cm(t-t_0)$；燃料完全燃烧放热 $Q_{\\text{放}}=mq$；热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}$（有效吸收的热量占燃料完全燃烧放出热量的百分比）。" },
    { name: "热平衡方程", content: "不计热损失时，低温物体吸收的热量等于高温物体放出的热量，即 $Q_{\\text{吸}}=Q_{\\text{放}}$。" }
  ],
  idea: "三问层层推进：第（1）问先统一质量单位再算吸热；第（2）问由效率反推煤需放出的总热量再求煤的质量；第（3）问列冷热水热平衡方程求出冷水质量，最后加上热水质量。",
  steps: [
    {
      title: "第（1）问：统一单位",
      work: ["$m_1=10\\,\\text{t}=1.0\\times10^4\\,\\text{kg}$"],
      why: "比热容的单位是 $\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$，质量必须先从吨换算成千克（$1\\,\\text{t}=1000\\,\\text{kg}$）。"
    },
    {
      title: "第（1）问：计算水吸收的热量",
      work: ["代入 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$、质量 $1.0\\times10^4\\,\\text{kg}$ 及温度升高量：", "$Q_{\\text{吸}}=c_{\\text{水}}m_1(t-t_0)=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times1.0\\times10^4\\,\\text{kg}\\times(80\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=2.52\\times10^9\\,\\text{J}$"]
    },
    {
      title: "第（2）问：求煤完全燃烧需要放出的热量",
      work: ["由热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}$ 得：", "$Q_{\\text{放}}=\\dfrac{Q_{\\text{吸}}}{\\eta}=\\dfrac{2.52\\times10^9\\,\\text{J}}{40\\%}=6.3\\times10^9\\,\\text{J}$"],
      why: "只有 $40\\%$ 的热量被水吸收，所以煤实际放出的热量比水吸收的热量多，求总热量用除法。"
    },
    {
      title: "第（2）问：求需要燃烧煤的质量",
      work: ["由 $Q_{\\text{放}}=m_{\\text{煤}}q$ 得：", "$m_{\\text{煤}}=\\dfrac{Q_{\\text{放}}}{q}=\\dfrac{6.3\\times10^9\\,\\text{J}}{3.0\\times10^7\\,\\text{J/kg}}=210\\,\\text{kg}$"]
    },
    {
      title: "第（3）问：由热平衡方程求所需冷水质量",
      work: ["不计热损失，冷水吸收的热量等于热水放出的热量：$Q_{\\text{冷吸}}=Q_{\\text{热放}}$。", "冷水由 $20\\,^\\circ\\text{C}$ 升至 $40\\,^\\circ\\text{C}$，热水由 $80\\,^\\circ\\text{C}$ 降至 $40\\,^\\circ\\text{C}$，列式：$c_{\\text{水}}m_{\\text{冷}}(40\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=c_{\\text{水}}m_{\\text{热}}(80\\,^\\circ\\text{C}-40\\,^\\circ\\text{C})$。", "两边约去 $c_{\\text{水}}$，得 $m_{\\text{冷}}=\\dfrac{80\\,^\\circ\\text{C}-40\\,^\\circ\\text{C}}{40\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}}\\times10\\,\\text{t}=20\\,\\text{t}$。"],
      why: "方程两边都有 $c_{\\text{水}}$ 可直接约去，且两边质量单位统一用吨（$\\text{t}$），算出的冷水质量直接是吨。"
    },
    {
      title: "第（3）问：求 40℃ 温水的总质量",
      work: ["$m_{\\text{温}}=m_{\\text{热}}+m_{\\text{冷}}=10\\,\\text{t}+20\\,\\text{t}=30\\,\\text{t}$", "答：（1）水需要吸收的热量是 $2.52\\times10^9\\,\\text{J}$；（2）需要燃烧 $210\\,\\text{kg}$ 煤；（3）可提供 $30\\,\\text{t}$ 的 $40\\,^\\circ\\text{C}$ 温水。"]
    }
  ],
  check: "倒推验算第（2）问：$Q_{\\text{吸}}=m_{\\text{煤}}q\\eta=210\\,\\text{kg}\\times3.0\\times10^7\\,\\text{J/kg}\\times40\\%=2.52\\times10^9\\,\\text{J}$；验算第（3）问：$20\\,\\text{t}$ 冷水升高 $20\\,^\\circ\\text{C}$ 与 $10\\,\\text{t}$ 热水降低 $40\\,^\\circ\\text{C}$ 满足 $20\\,\\text{t}\\times20\\,^\\circ\\text{C}=10\\,\\text{t}\\times40\\,^\\circ\\text{C}=400\\,\\text{t}\\cdot{}^\\circ\\text{C}$，热量恰好平衡。",
  scoring: ["参考分法（共 7 分）：第（1）问单位换算、公式代入与结果共 2 分；第（2）问由效率求 $Q_{\\text{放}}$ 得 1 分，求煤质量 $210\\,\\text{kg}$ 得 2 分；第（3）问列热平衡方程求冷水质量 $20\\,\\text{t}$ 得 1 分，求温水总质量 $30\\,\\text{t}$ 得 1 分。"],
  pitfalls: ["第（3）问算出冷水质量 $20\\,\\text{t}$ 后最容易直接作答，忘记把原来的 $10\\,\\text{t}$ 热水加进去。"]
},

"23": {
  keys: [
    { q: "通过灯丝电流越大，灯越亮", m: "灯最亮时电路电流最大，此时滑动变阻器接入电路的电阻应为 $0\\,\\Omega$。", at: [[1, "滑片 $\\text{P}$ 移到 $\\text{A}$ 端，滑动变阻器接入阻值为 $0\\,\\Omega$"]] },
    { q: "电源电压为220V，灯L的阻值为2000Ω", m: "已知电源电压 $U=220\\,\\text{V}$、灯丝电阻 $R_{\\text{L}}=2000\\,\\Omega$，结合串联电路规律和欧姆定律分步计算。", at: [[1, "$I_{\\max}=\\dfrac{U}{R_{\\text{L}}}=\\dfrac{220\\,\\text{V}}{2000\\,\\Omega}=0.11\\,\\text{A}$"], [2, "$U_{\\text{L}}=IR_{\\text{L}}=0.05\\,\\text{A}\\times2000\\,\\Omega=100\\,\\text{V}$"], [3, "$U_{\\text{滑}}=U-U_{\\text{L}}=220\\,\\text{V}-100\\,\\text{V}=120\\,\\text{V}$"]] },
    { q: "不考虑灯丝电阻随温度的变化", m: "调节亮度改变电流时，灯丝阻值始终保持 $2000\\,\\Omega$ 不变。", at: [[2, "灯丝阻值始终保持 $2000\\,\\Omega$ 不变"]] },
    { q: "当通过灯L的电流为0.05A时", m: "灯 $\\text{L}$ 与滑动变阻器串联，通过滑动变阻器的电流也等于 $0.05\\,\\text{A}$。", at: [[3, "串联电路电流处处相等，通过滑动变阻器的电流 $I_{\\text{滑}}=I=0.05\\,\\text{A}$"]] },
    { goal: true, q: "滑动变阻器接入电路中的电阻", m: "先求变阻器分得的电压，再除以电路电流。" }
  ],
  crux: 1,
  end: [3, "$R_{\\text{滑}}=\\dfrac{U_{\\text{滑}}}{I_{\\text{滑}}}=\\dfrac{120\\,\\text{V}}{0.05\\,\\text{A}}=2400\\,\\Omega$"],
  answer: "（1）$0.11\\,\\text{A}$；（2）$100\\,\\text{V}$；（3）$2400\\,\\Omega$",
  knowledge: [
    { name: "串联电路规律与欧姆定律", content: "串联电路电流处处相等（$I=I_1=I_2$），总电压等于各部分电压之和（$U=U_1+U_2$）。欧姆定律 $I=\\dfrac{U}{R}$ 及其变形 $U=IR$、$R=\\dfrac{U}{I}$ 必须对应同一段电路。" }
  ],
  idea: "图丙是灯泡 $\\text{L}$ 与滑动变阻器 $\\text{AP}$ 段串联的简单电路：第（1）问让变阻器阻值为零求最大电流；第（2）问直接用 $U=IR$ 算灯两端电压；第（3）问用总电压减灯电压得变阻器电压，再除以电流求阻值。",
  figures: [
    {
      svg: figQ23,
      caption: "图丙简化电路及电流为 $0.05\\,\\text{A}$ 时的分压与阻值分配",
      legend: [
        { color: "#e11d48", style: "solid", label: "串联电流 $I=0.05\\,\\text{A}$ 及灯 $\\text{L}$ 两端电压 $100\\,\\text{V}$" },
        { color: "#2563eb", style: "solid", label: "变阻器接入段 $\\text{AP}$（电压 $120\\,\\text{V}$，阻值 $2400\\,\\Omega$）" }
      ]
    }
  ],
  steps: [
    {
      title: "第（1）问：求灯最亮时的电流",
      work: ["要让灯最亮，电路电流须最大、总电阻须最小，此时滑片 $\\text{P}$ 移到 $\\text{A}$ 端，滑动变阻器接入阻值为 $0\\,\\Omega$，电路中只有灯 $\\text{L}$ 接在 $220\\,\\text{V}$ 电源两端。", "$I_{\\max}=\\dfrac{U}{R_{\\text{L}}}=\\dfrac{220\\,\\text{V}}{2000\\,\\Omega}=0.11\\,\\text{A}$"]
    },
    {
      title: "第（2）问：求电流为 0.05 A 时灯两端的电压",
      work: ["不考虑温度影响，灯丝阻值始终保持 $2000\\,\\Omega$ 不变。", "$U_{\\text{L}}=IR_{\\text{L}}=0.05\\,\\text{A}\\times2000\\,\\Omega=100\\,\\text{V}$"]
    },
    {
      title: "第（3）问：求滑动变阻器接入的电阻",
      work: ["灯 $\\text{L}$ 与滑动变阻器串联，变阻器两端的电压 $U_{\\text{滑}}=U-U_{\\text{L}}=220\\,\\text{V}-100\\,\\text{V}=120\\,\\text{V}$。", "串联电路电流处处相等，通过滑动变阻器的电流 $I_{\\text{滑}}=I=0.05\\,\\text{A}$。", "$R_{\\text{滑}}=\\dfrac{U_{\\text{滑}}}{I_{\\text{滑}}}=\\dfrac{120\\,\\text{V}}{0.05\\,\\text{A}}=2400\\,\\Omega$", "答：（1）灯最亮时通过灯 $\\text{L}$ 的电流是 $0.11\\,\\text{A}$；（2）电流为 $0.05\\,\\text{A}$ 时灯 $\\text{L}$ 两端电压是 $100\\,\\text{V}$；（3）滑动变阻器接入电路的电阻是 $2400\\,\\Omega$。"]
    }
  ],
  check: "用总电阻另法验算第（3）问：$R_{\\text{总}}=\\dfrac{U}{I}=\\dfrac{220\\,\\text{V}}{0.05\\,\\text{A}}=4400\\,\\Omega$，$R_{\\text{滑}}=R_{\\text{总}}-R_{\\text{L}}=4400\\,\\Omega-2000\\,\\Omega=2400\\,\\Omega$，两次结果完全一致。",
  scoring: ["参考分法（共 8 分）：第（1）问判断变阻器阻值为 0 并算出 $0.11\\,\\text{A}$ 得 2 分；第（2）问写出公式、代入单位并算出 $100\\,\\text{V}$ 得 3 分；第（3）问算出变阻器电压 $120\\,\\text{V}$ 得 1 分、算出电阻 $2400\\,\\Omega$ 得 2 分。"],
  pitfalls: ["算第（3）问时不能直接用电源电压 $220\\,\\text{V}$ 除以 $0.05\\,\\text{A}$ 作为变阻器电阻，那样算出来的是电路总电阻 $4400\\,\\Omega$，还要减去灯的电阻 $2000\\,\\Omega$。"]
},

"24": {
  keys: [
    { q: "除了图甲中所示的器材，还需要的测量仪器", m: "看图丙横轴“时间/min”，实验要记录加热时间，图甲里只有测温度的温度计，缺少测时间的秒表。", at: [[1, "图丙横轴记录了加热时间，因此还需要测时间的**秒表**"]] },
    { q: "某时刻温度计的示数如图乙所示", m: "图乙 $90\\,^\\circ\\text{C}$ 到 $100\\,^\\circ\\text{C}$ 间共 $10$ 小格，分度值为 $1\\,^\\circ\\text{C}$，液柱上端在 $95$ 刻度线以上第 $2$ 格，为 $97\\,^\\circ\\text{C}$。", at: [[3, "图乙温度计分度值为 $1\\,^\\circ\\text{C}$，液柱上端对准 $95$ 刻度线往上第 $2$ 格，示数为 $97\\,^\\circ\\text{C}$"]] },
    { q: "分别装入质量和初温都相同的水和盐水加热", m: "在相同气压和相同实验装置下对比水和盐水，符合控制变量法。", at: [[4, "比较沸点必须在相同的大气压等相同条件下进行"]] },
    { q: "盐水和水在 6～8 min 的稳定温度", src: "题干表格", m: "表格第 $6$、$7$、$8\\,\\text{min}$ 时盐水稳定在 $98.5\\,^\\circ\\text{C}$，纯水稳定在 $98\\,^\\circ\\text{C}$，同条件下盐水沸点更高。", at: [[4, "盐水沸腾时温度稳定在 $98.5\\,^\\circ\\text{C}$，同条件下纯水沸腾时温度稳定在 $98\\,^\\circ\\text{C}$"]] }
  ],
  crux: 4,
  answer: "（1）秒表；（2）BC；（3）97；保持不变；（4）小明；沸点应在相同条件下进行比较，小明在相同条件下获得的数据中盐水的沸点高于水的沸点",
  knowledge: [
    { name: "水的沸腾规律与沸点", content: "液体沸腾前吸热温度升高；沸腾时持续吸热但温度保持不变（该不变温度就是沸点）。液体的沸点随液面气压降低而降低，1 个标准大气压下纯水沸点才是 $100\\,^\\circ\\text{C}$。" }
  ],
  idea: "依次按“缺什么测量工具 → 怎样装器材省时合理 → 读温度计与看沸腾图像 → 控制相同气压比较数据”四步完成。",
  steps: [
    {
      title: "第（1）问：补充测量仪器",
      work: ["图甲中已有测温度的温度计，但图丙横轴记录了加热时间，因此还需要测时间的**秒表**。"]
    },
    {
      title: "第（2）问：判断四条操作观点的合理性",
      work: ["A 错：烧杯中加满水时，不仅加热到沸腾用时太长，而且沸腾剧烈时热水会溢出烫伤人。", "B 对：烧杯中直接加适量热水，提高水的初温，能有效缩短加热到沸腾的时间。", "C 对：烧杯口盖纸板能减少热量散失，同样缩短加热时间。", "D 错：安装器材应**自下而上**安装（先放酒精灯，根据外焰高度固定铁圈 B，再根据烧杯水面固定温度计铁夹 A）。综上，合理的是 **BC**。"]
    },
    {
      title: "第（3）问：读温度计示数与分析图丙",
      work: ["图乙温度计分度值为 $1\\,^\\circ\\text{C}$，液柱上端对准 $95$ 刻度线往上第 $2$ 格，示数为 $97\\,^\\circ\\text{C}$。", "观察图丙：从 $0$ 到 $7\\,\\text{min}$ 图线斜向上升，温度由 $90\\,^\\circ\\text{C}$ 升至 $98\\,^\\circ\\text{C}$；$7\\,\\text{min}$ 以后图线沿 $98\\,^\\circ\\text{C}$ 的水平格线保持水平，说明水沸腾后继续吸热，但温度**保持不变**。"]
    },
    {
      title: "第（4）问：用表格数据评判小明与小军的观点",
      work: ["看题干表格第 $6$、$7$、$8\\,\\text{min}$：盐水沸腾时温度稳定在 $98.5\\,^\\circ\\text{C}$，同条件下纯水沸腾时温度稳定在 $98\\,^\\circ\\text{C}$。", "纯水沸点不是 $100\\,^\\circ\\text{C}$，是因为实验时当地大气压低于 $1$ 个标准大气压。比较沸点必须在相同的大气压等相同条件下进行，小军拿低于标准大气压下的盐水沸点去和标准大气压下的纯水沸点 $100\\,^\\circ\\text{C}$ 比较是不科学的。因此赞同**小明**的观点。"],
      why: "在相同气压下，$98.5\\,^\\circ\\text{C}>98\\,^\\circ\\text{C}$，证明加盐使水的沸点升高了。"
    }
  ],
  scoring: ["参考分法（共 7 分）：第（1）问 1 分；第（2）问 2 分（选 BC 得 2 分，漏选得 1 分，错选不得分）；第（3）问每空 1 分共 2 分；第（4）问填“小明”得 1 分，写出“相同条件下比较且盐水沸点高于水”得 1 分。"],
  pitfalls: ["第（2）问组装器材顺序容易记反：必须先用酒精灯外焰定好底下铁圈的高度，所以一定是**自下而上**。"]
},

"25": {
  keys: [
    { q: "要求滑动变阻器滑片向左移动时，电流表示数增大", m: "电流增大说明变阻器接入电阻变小，滑片左移要使接入电阻丝变短，必须接变阻器**左下**接线柱。", at: [[1, "将开关右接线柱接到滑动变阻器的**左下**接线柱"]] },
    { q: "电流表无示数，电压表有示数", m: "电流表无示数说明电路存在开路；电压表有示数说明电压表两极经其他元件与电源连通，断点在电阻 $R$ 处。", at: [[2, "电流表无示数说明电路开路"], [2, "故障是与电压表并联的电阻 $R$ **开路**"]] },
    { q: "使电压表的示数为2V", m: "探究电流与电阻关系时要控制定值电阻两端的电压不变，换电阻后必须调滑片让电压表仍为 $2\\,\\text{V}$。", at: [[3, "控制定值电阻两端的电压始终保持 $2\\,\\text{V}$ 不变"]] },
    { q: "图乙电流表接“−”和“0.6”接线柱", src: "题图乙", m: "选用 $0\\text{～}0.6\\,\\text{A}$ 小量程，分度值 $0.02\\,\\text{A}$，指针正好指在 $0.20\\,\\text{A}$ 处。", at: [[3, "指针正好指在 $0.2\\,\\text{A}$ 刻度线上，读作 $0.20\\,\\text{A}$"]] },
    { q: "五组电阻与电流的实验数据", src: "题干表格", m: "每组电流与电阻的乘积均约为 $2\\,\\text{V}$，电阻增大为原来的几倍，电流就减小为原来的几分之一。", at: [[4, "五组数据中电流与电阻的乘积均近似等于 $2\\,\\text{V}$"]] }
  ],
  crux: 1,
  answer: "（1）将定值电阻左接线柱接至电压表“-”接线柱，开关右接线柱接至滑动变阻器左下接线柱；（2）开路；（3）2；0.20；电压一定时，电流与电阻成反比；电阻的倒数",
  knowledge: [
    { name: "探究电流与电阻的关系", content: "必须用控制变量法保持定值电阻两端电压不变（更换更大电阻后，要调大滑动变阻器阻值以拉回电压表示数）；结论是：电压一定时，通过导体的电流与导体的电阻成反比。" },
    { name: "滑动变阻器接法与反比图像化直", content: "变阻器按“一上一下”接入，滑片靠近下接线柱时阻值变小；$I$-$R$ 图像是曲线不易直接确认反比，改画 $I$-$\\dfrac{1}{R}$ 图像若为过原点的直线，即可直观确认反比关系。" }
  ],
  idea: "先核对图甲里已接的 5 根线和电流正负方向，补齐电压表负接线柱与变阻器左下接线柱；再依次完成故障分析、控制变量读数和结论归纳。",
  figures: [
    {
      svg: figQ25,
      caption: "第（1）问实物电路完整连接图：黑线为原图已有导线，红线为补画的两根导线",
      legend: [
        { color: "#e11d48", style: "solid", label: "①定值电阻左端接电压表“−”；②开关右端接滑动变阻器左下接线柱" }
      ]
    }
  ],
  steps: [
    {
      title: "第（1）问：补画两根导线",
      work: ["核对原图已接导线：电池正极“+”接开关左端，电流表“0.6”接变阻器右上端，电流表“−”接定值电阻右端。定值电阻左端接电池负极“−”，电压表“3”已接在定值电阻右端（正电势侧）。", "补导线 ①（图中红线 ①）：电压表应与定值电阻并联且“正进负出”，将定值电阻左接线柱接到电压表的“−”接线柱。", "补导线 ②（图中红线 ②）：要求滑片向左移时电流增大（接入阻值变小），变阻器上方已接右上接线柱，下面必须接左下接线柱，故将开关右接线柱接到滑动变阻器的**左下**接线柱。"],
      why: "这样闭合开关后，电流从电池正极出发，经开关、变阻器左下端、滑片、右上端进入电流表“0.6”正接线柱、从“−”流出，再从定值电阻右端流向左端回到负极，两块电表均满足“正进负出”。"
    },
    {
      title: "第（2）问：判断电路故障",
      work: ["电流表无示数说明电路开路；电压表有示数说明电压表两极经电流表、滑动变阻器和开关与电源两极连通，因此故障是与电压表并联的电阻 $R$ **开路**。"],
      why: "如果电阻 $R$ 短路，与 $R$ 并联的电压表也会被短接而无示数，电流表反而会有较大示数，与题中现象相反。"
    },
    {
      title: "第（3）问 ②：控制电压并读电流表",
      work: ["探究电流与电阻关系时，必须控制定值电阻两端的电压始终保持 $2\\,\\text{V}$ 不变，所以换用 $10\\,\\Omega$ 电阻后仍要调滑片使电压表示数为 $2\\,\\text{V}$。", "图乙电流表接“−”和“0.6”接线柱，量程为 $0\\text{～}0.6\\,\\text{A}$，每小格（分度值）为 $0.02\\,\\text{A}$，指针正好指在 $0.2\\,\\text{A}$ 刻度线上，读作 $0.20\\,\\text{A}$。"],
      why: "表格中其余电流数据都保留两位小数（$0.40$、$0.14$、$0.10$、$0.08$），故 $I_2$ 写作 $0.20\\,\\text{A}$。"
    },
    {
      title: "第（3）问 ③：分析表格得结论与图像改进",
      work: ["计算各组电流与电阻的乘积：$5\\,\\Omega\\times0.40\\,\\text{A}=2.0\\,\\text{V}$，$10\\,\\Omega\\times0.20\\,\\text{A}=2.0\\,\\text{V}$，$15\\,\\Omega\\times0.14\\,\\text{A}=2.1\\,\\text{V}$，$20\\,\\Omega\\times0.10\\,\\text{A}=2.0\\,\\text{V}$，$25\\,\\Omega\\times0.08\\,\\text{A}=2.0\\,\\text{V}$。", "在实验误差允许范围内，五组数据中电流与电阻的乘积均近似等于 $2\\,\\text{V}$，可得结论：**电压一定时，电流与电阻成反比**。", "由于曲线不易直接区分是不是严格反比例函数，改画电流 $I$ 与**电阻的倒数**（$\\dfrac{1}{R}$）的关系图像，若图线是过原点的直线，就能直观证明反比关系。"],
      why: "$R=15\\,\\Omega$ 时理论电流 $\\dfrac{2\\,\\text{V}}{15\\,\\Omega}\\approx0.133\\,\\text{A}$，因电流表分度值为 $0.02\\,\\text{A}$，实验读为 $0.14\\,\\text{A}$，属于正常实验误差。"
    }
  ],
  scoring: ["参考分法（共 8 分）：第（1）问每补对一根导线得 1 分，共 2 分；第（2）问得 1 分；第（3）问“2”“0.20”各 1 分，实验结论得 2 分（漏写前提“电压一定时”扣 1 分），“电阻的倒数”得 1 分。"],
  pitfalls: ["写实验结论必须带前提条件“电压一定时”，且要说“电流与电阻成反比”，不能说反成“电阻与电流成反比”（电阻是导体本身的属性，不随电流变化）。"]
},

"26": {
  keys: [
    { q: "使用液氢或者航空煤油作为燃料", m: "火箭需要用较少质量的燃料释放更多热量，所以选用热值大的燃料。", at: [[1, "相同质量的燃料完全燃烧放出的热量多，即它们的**热值大**"]] },
    { q: "电源电压为15V，通过报警器（电阻忽略不计）的电流超过30mA时就会报警", m: "先把 $30\\,\\text{mA}$ 换算为 $0.03\\,\\text{A}$，由 $R_{\\text{总}}=\\dfrac{U}{I}$ 算出临界报警总电阻为 $500\\,\\Omega$。", at: [[3, "$I=30\\,\\text{mA}=0.03\\,\\text{A}$"], [3, "$R_{\\text{总}}=\\dfrac{U}{I}=\\dfrac{15\\,\\text{V}}{0.03\\,\\text{A}}=500\\,\\Omega$"]] },
    { q: "当所测温度达到或超过50℃时，系统报警", m: "在图丙中查出横轴 $50\\,^\\circ\\text{C}$ 对应的热敏电阻阻值 $R_{\\text{T}}=100\\,\\Omega$。", at: [[2, "图丙横轴 $50\\,^\\circ\\text{C}$ 对应的纵轴阻值是 $100\\,\\Omega$"]] },
    { q: "若希望测温仪报警温度略高于50℃", m: "由图丙知温度升高时 $R_{\\text{T}}$ 减小，因此报警瞬间的 $R_{\\text{T}}$ 小于 $100\\,\\Omega$，而报警电流仍为 $0.03\\,\\text{A}$。", at: [[4, "报警温度略高于 $50\\,^\\circ\\text{C}$ 时，由图丙可知报警瞬间的热敏电阻阻值 $R_{\\text{T}}$ 小于 $100\\,\\Omega$"]] }
  ],
  crux: 3,
  end: [3, "$R_{\\text{滑}}=R_{\\text{总}}-R_{\\text{箱}}=500\\,\\Omega-100\\,\\Omega=400\\,\\Omega$"],
  answer: "（1）热值大；内；（2）100；400；（3）BC",
  knowledge: [
    { name: "等效替代法调试报警电路", content: "先将电阻箱调到目标报警温度下热敏电阻对应的阻值，接通电阻箱调好滑动变阻器使电流刚好达到报警值；保持滑片不动再换接热敏电阻，温度达到目标值时就会自动报警。" },
    { name: "热值与能量转化", content: "热值大的燃料，相同质量完全燃烧放出的热量多。火箭升空时，燃料燃烧释放的内能通过做功转化为火箭的机械能。" }
  ],
  idea: "第（1）问抓火箭燃料特征与能量转化；第（2）问按“读 $50\\,^\\circ\\text{C}$ 时的 $R_{\\text{T}}$ → 用电阻箱等效替代 → 算报警总电阻再减掉电阻箱阻值”求解；第（3）问看报警公式 $I=\\dfrac{U}{R_{\\text{T}}+R_{\\text{滑}}}=0.03\\,\\text{A}$ 在 $R_{\\text{T}}$ 变小时如何保持等式成立。",
  figures: [
    {
      svg: figQ26a,
      caption: "图乙智能测温报警器电路：先用 $\\text{S}$ 接 $c$ 调试定值，再改接 $d$ 正式测温",
      legend: [
        { color: "#e11d48", style: "dashed", label: "调试阶段：$\\text{S}$ 接 $c$，用 $100\\,\\Omega$ 电阻箱等效替代 $50\\,^\\circ\\text{C}$ 时的 $R_{\\text{T}}$" },
        { color: "#2563eb", style: "solid", label: "工作阶段：$\\text{S}$ 接 $d$，滑动变阻器接入 $a\\text{P}$ 段（$400\\,\\Omega$）与 $R_{\\text{T}}$ 串联" }
      ]
    },
    {
      svg: figQ26b,
      caption: "图丙 $R_{\\text{T}}$-$T$ 图像读点：$50\\,^\\circ\\text{C}$ 时 $R_{\\text{T}}=100\\,\\Omega$，高于 $50\\,^\\circ\\text{C}$ 时 $R_{\\text{T}}$ 更小",
      legend: [
        { color: "#e11d48", style: "dashed", label: "$50\\,^\\circ\\text{C}$ 报警临界点：$R_{\\text{T}}=100\\,\\Omega$" },
        { color: "#2563eb", style: "dashed", label: "温度略高于 $50\\,^\\circ\\text{C}$ 时，$R_{\\text{T}}<100\\,\\Omega$" }
      ]
    }
  ],
  steps: [
    {
      title: "第（1）问：火箭燃料与能量转化",
      work: ["火箭选用液氢或航空煤油作为燃料，是因为相同质量的燃料完全燃烧放出的热量多，即它们的**热值大**。", "火箭上升时，燃料燃烧释放的**内**能通过燃气膨胀做功转化为火箭的机械能。"]
    },
    {
      title: "第（2）问 a：确定电阻箱的阻值",
      work: ["要求温度达到或超过 $50\\,^\\circ\\text{C}$ 时报警，查看图丙横轴 $50\\,^\\circ\\text{C}$ 对应的纵轴阻值是 $100\\,\\Omega$。", "调试时用电阻箱等效替代 $50\\,^\\circ\\text{C}$ 时的热敏电阻，所以应把电阻箱调到 $100\\,\\Omega$。"],
      why: "先将滑片 $\\text{P}$ 置于 $b$ 端，是因为滑动变阻器接入的是 $a\\text{P}$ 段，滑片在 $b$ 端时阻值最大，能保护电路。"
    },
    {
      title: "第（2）问 b：计算滑动变阻器接入的阻值",
      work: ["先统一电流单位：$I=30\\,\\text{mA}=0.03\\,\\text{A}$。", "报警器电阻忽略不计，报警瞬间串联电路的总电阻为：$R_{\\text{总}}=\\dfrac{U}{I}=\\dfrac{15\\,\\text{V}}{0.03\\,\\text{A}}=500\\,\\Omega$。", "$R_{\\text{滑}}=R_{\\text{总}}-R_{\\text{箱}}=500\\,\\Omega-100\\,\\Omega=400\\,\\Omega$"],
      why: "$\\text{S}$ 接 $c$ 时，电阻箱与滑动变阻器串联，总电阻等于电阻箱和滑动变阻器阻值之和。"
    },
    {
      title: "第（3）问：使报警温度略高于 50℃ 的改进方案",
      work: ["报警温度略高于 $50\\,^\\circ\\text{C}$ 时，由图丙可知报警瞬间的热敏电阻阻值 $R_{\\text{T}}$ 小于 $100\\,\\Omega$。", "报警器的临界触发电流仍为 $I=0.03\\,\\text{A}$，必须满足 $\\dfrac{U}{R_{\\text{T}}+R_{\\text{滑}}}=0.03\\,\\text{A}$。", "当 $R_{\\text{T}}$ 变小时，若保持 $U$ 不变，必须**增大滑动变阻器阻值** $R_{\\text{滑}}$（使 $R_{\\text{T}}+R_{\\text{滑}}$ 保持 $500\\,\\Omega$），即 C 正确；若保持 $R_{\\text{滑}}$ 不变，分母 $R_{\\text{T}}+R_{\\text{滑}}$ 变小，分子电源电压 $U$ 也必须相应**减小**，即 B 正确。A（增大电源电压）和 D（减小滑动变阻器阻值）都会让报警时的 $R_{\\text{T}}$ 变大，导致报警温度低于 $50\\,^\\circ\\text{C}$。故选 **BC**。"]
    }
  ],
  check: "代入具体数值验算第（3）问：设目标报警温度为 $52\\,^\\circ\\text{C}$，此时 $R_{\\text{T}}=80\\,\\Omega$。按 C 项将 $R_{\\text{滑}}$ 增大到 $420\\,\\Omega$，则 $I=\\dfrac{15\\,\\text{V}}{80\\,\\Omega+420\\,\\Omega}=0.03\\,\\text{A}$；按 B 项保持 $R_{\\text{滑}}=400\\,\\Omega$ 并将 $U$ 减小到 $14.4\\,\\text{V}$，则 $I=\\dfrac{14.4\\,\\text{V}}{80\\,\\Omega+400\\,\\Omega}=0.03\\,\\text{A}$，两项均刚好在 $52\\,^\\circ\\text{C}$ 报警。",
  scoring: ["参考分法（共 8 分）：第（1）问每空 1 分共 2 分；第（2）问“100”“400”各 2 分共 4 分；第（3）问选 BC 得 2 分（漏选得 1 分，错选不得分）。"],
  pitfalls: ["第（2）问常忘把 $30\\,\\text{mA}$ 换成 $0.03\\,\\text{A}$ 再代入欧姆定律。", "第（3）问看到“报警温度升高”容易误以为要“增大电源电压”。先看图丙曲线方向：$R_{\\text{T}}$ 随温度升高而**减小**，所以温度越高，$R_{\\text{T}}$ 越小。"]
}

} };
})();
