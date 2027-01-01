/* 2026.1 济南稼轩九上期末模拟（二）物理 · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.6}" fill="${c || INK}"/>`;
const sw = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 34}" y2="${y - 17}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 3, c || INK)}${dot(x + 38, y, 3, c || INK)}`;
const swClosed = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 38}" y2="${y}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 3, c || INK)}${dot(x + 38, y, 3, c || INK)}`;
const bulb = (cx, cy, r, c) => { const d = +(r * 0.7).toFixed(1); return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${c || INK}" stroke-width="1.8"/><path d="M${(cx - d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx + d).toFixed(1)},${(cy + d).toFixed(1)} M${(cx + d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx - d).toFixed(1)},${(cy + d).toFixed(1)}" stroke="${c || INK}" stroke-width="1.6"/>`; };
const cell = (x, y, flip) => flip
  ? `<line x1="${x}" y1="${y - 9}" x2="${x}" y2="${y + 9}" stroke="${INK}" stroke-width="4.2"/><line x1="${x + 11}" y1="${y - 17}" x2="${x + 11}" y2="${y + 17}" stroke="${INK}" stroke-width="1.8"/>`
  : `<line x1="${x}" y1="${y - 17}" x2="${x}" y2="${y + 17}" stroke="${INK}" stroke-width="1.8"/><line x1="${x + 11}" y1="${y - 9}" x2="${x + 11}" y2="${y + 9}" stroke="${INK}" stroke-width="4.2"/>`;

/* 5 题：同名 N 极磁感线方向与小磁针 */
const figQ5 = svg(420, 234,
  `<rect x="20" y="62" width="110" height="38" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="290" y="62" width="110" height="38" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<g fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 4">`
  + `<path d="M130,72 Q178,66 190,22"/><path d="M130,66 Q160,54 168,20"/>`
  + `<path d="M290,72 Q242,66 230,22"/><path d="M290,66 Q260,54 252,20"/>`
  + `<path d="M130,88 Q178,96 188,162"/><path d="M130,96 Q162,114 168,176"/>`
  + `<path d="M290,88 Q242,96 232,162"/><path d="M290,96 Q258,114 252,176"/>`
  + `</g>`
  + `${head(184, 39, -74, RED, 0.85)}${head(236, 39, -106, RED, 0.85)}`
  + `${head(182, 134, 72, RED, 0.85)}${head(238, 134, 108, RED, 0.85)}`
  + `<polygon points="210,126 196,164 224,164" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<polygon points="210,202 196,164 224,164" fill="${INK}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<line x1="280" y1="130" x2="280" y2="194" stroke="${BLUE}" stroke-width="2.4"/>${head(280, 202, 90, BLUE)}`
  + `${tx(62, 87, "甲", INK, 16, "middle")}${tx(112, 87, "N", RED, 16, "middle")}`
  + `${tx(358, 87, "乙", INK, 16, "middle")}${tx(308, 87, "N", RED, 16, "middle")}`
  + `${tx(210, 118, "S", INK, 15, "middle")}${tx(210, 222, "N", INK, 15, "middle")}`
  + `${tx(294, 164, "此处磁场", BLUE, 14)}${tx(294, 184, "方向向下", BLUE, 14)}`
);

/* 7 题：串联电路 L₁ 开路故障分析 */
const figQ7 = svg(420, 232,
  `<g ${W}><path d="M58,88 V40 H134 M172,40 H244 M255,40 H362 V176 H300 M268,176 H152 M120,176 H58 V124"/></g>`
  + `${cell(244, 40, false)}${swClosed(134, 40)}`
  + `<g stroke="${BLUE}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M206,176 V106 H266 M302,106 H362"/><circle cx="284" cy="106" r="18" fill="#fff"/></g>`
  + `<circle cx="58" cy="106" r="18" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `${bulb(136, 176, 16, INK)}${bulb(284, 176, 16, INK)}`
  + `<path d="M119,159 L153,193 M153,159 L119,193" stroke="${RED}" stroke-width="2.6"/>`
  + `${dot(206, 176, 3.6, BLUE)}${dot(362, 106, 3.6, BLUE)}`
  + `${tx(153, 58, "S", INK, 15, "middle")}${tx(58, 112, "A", INK, 17, "middle")}${tx(284, 112, "V", BLUE, 17, "middle")}`
  + `${tx(136, 150, "L₁", RED, 16, "middle")}${tx(136, 214, "L₁ 开路（无电流）", RED, 14, "middle")}`
  + `${tx(284, 214, "L₂", INK, 16, "middle")}`
);

/* 10 题：图乙通电螺线管电流方向与磁极判定 */
const q10Turns = [0, 1, 2, 3, 4, 5].map((i) => {
  const x = 166 + 32 * i;
  return `<path d="M${x + 6},56 L${x},106"/>`
    + `<path d="M${x + 6},56 C${x + 8},42 ${x + 16},42 ${x + 17},56"/>`
    + (i > 0 ? `<path d="M${x},106 C${x - 1},120 ${x - 9},120 ${x - 10},106"/>` : "");
}).join("");
const figQ10 = svg(460, 226,
  `<rect x="134" y="56" width="244" height="50" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<g ${W}>${q10Turns}<path d="M166,106 V174 H228 M239,174 H272 M310,174 H343 V106"/></g>`
  + `${cell(228, 174, true)}${swClosed(272, 174)}`
  + `${[1, 3, 5].map((i) => head(166 + 32 * i + 2.5, 86, 97, RED, 0.9)).join("")}`
  + `${head(343, 140, -90, RED, 0.95)}${head(166, 144, 90, RED, 0.95)}${head(264, 174, 0, RED, 0.9)}`
  + `<line x1="204" y1="28" x2="314" y2="28" stroke="${BLUE}" stroke-width="2.4"/>${head(322, 28, 0, BLUE)}`
  + `<polygon points="34,81 70,69 70,93" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<polygon points="106,81 70,69 70,93" fill="${BLUE}" stroke="${BLUE}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `${tx(260, 18, "右手拇指指向右端（N 极）", BLUE, 14, "middle")}`
  + `${tx(148, 87, "S", INK, 17, "middle")}${tx(364, 87, "N", BLUE, 17, "middle")}`
  + `${tx(48, 60, "S", INK, 15, "middle")}${tx(92, 60, "N", BLUE, 15, "middle")}`
  + `${tx(70, 114, "正确指向", BLUE, 13, "middle")}`
  + `${tx(218, 206, "−", INK, 16, "middle")}${tx(248, 206, "+", RED, 16, "middle")}`
);

/* 16 题：三孔插座电路元件符号与左零右火上接地 */
const figQ16 = svg(400, 218,
  `<polygon points="68,68 122,68 144,142 46,142" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<circle cx="95" cy="92" r="5.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<circle cx="76" cy="122" r="5.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<circle cx="114" cy="122" r="5.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `${tx(95, 42, "电路元件符号", INK, 15, "middle")}${tx(95, 170, "“品”字形三孔", INK, 14, "middle")}`
  + `<line x1="184" y1="24" x2="184" y2="196" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 4"/>`
  + `<polygon points="264,82 316,82 336,152 244,152" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<line x1="290" y1="100" x2="290" y2="50" stroke="${GREEN}" stroke-width="2.4"/>`
  + `<path d="M276,50 H304 M281,44 H299 M286,38 H294" stroke="${GREEN}" stroke-width="2"/>`
  + `<line x1="272" y1="138" x2="246" y2="174" stroke="${BLUE}" stroke-width="2.4"/>`
  + `<line x1="308" y1="138" x2="334" y2="174" stroke="${RED}" stroke-width="2.4"/>`
  + `<circle cx="290" cy="104" r="5.5" fill="#fff" stroke="${GREEN}" stroke-width="2"/>`
  + `<circle cx="272" cy="134" r="5.5" fill="#fff" stroke="${BLUE}" stroke-width="2"/>`
  + `<circle cx="308" cy="134" r="5.5" fill="#fff" stroke="${RED}" stroke-width="2"/>`
  + `${tx(290, 26, "上：接地线", GREEN, 14, "middle")}`
  + `${tx(236, 196, "左：零线", BLUE, 14, "middle")}${tx(344, 196, "右：火线", RED, 14, "middle")}`
);

/* 17 题：竖直螺线管反推电源正负极 */
const q17Turns = [0, 1, 2, 3].map((i) => {
  const y = 90 + 25 * i;
  return `<path d="M192,${y} L140,${y + 7}"/>`
    + `<path d="M192,${y} C202,${y - 2} 202,${y - 10} 192,${y - 11}"/>`
    + `<path d="M140,${y + 7} C130,${y + 9} 130,${y + 17} 140,${y + 18}"/>`;
}).join("");
const figQ17 = svg(440, 248,
  `<rect x="140" y="24" width="52" height="200" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<g ${W}><path d="M342,96 V66 H140"/><path d="M140,66 C130,68 130,76 140,77"/>${q17Turns}<path d="M192,194 H342 V158"/></g>`
  + `<rect x="318" y="96" width="48" height="62" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<polygon points="56,82 43,124 69,124" fill="${INK}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<polygon points="56,166 43,124 69,124" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  + `<path d="M140,206 Q92,196 92,124 Q92,52 140,42" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5 4"/>${head(92, 118, -90, BLUE, 0.9)}`
  + `<line x1="224" y1="90" x2="224" y2="164" stroke="${BLUE}" stroke-width="2.4"/>${head(224, 172, 90, BLUE)}`
  + `${head(162, 66, 180, RED, 0.85)}${head(162, 119, 172.3, RED, 0.85)}${head(162, 169, 172.3, RED, 0.85)}`
  + `${head(264, 66, 180, RED, 0.95)}${head(272, 194, 0, RED, 0.95)}`
  + `${tx(30, 104, "N", INK, 16, "middle")}${tx(166, 48, "S", INK, 17, "middle")}${tx(166, 214, "N", BLUE, 17, "middle")}`
  + `${tx(236, 124, "拇指向下", BLUE, 14)}${tx(236, 144, "指下端 N 极", BLUE, 14)}`
  + `${tx(342, 121, "电", INK, 16, "middle")}${tx(342, 146, "源", INK, 16, "middle")}`
  + `${tx(352, 82, "a（正极）", RED, 15)}${tx(352, 180, "b（负极）", INK, 15)}`
);

/* 20 题：人脸识别测温一体机电路图（作图题答案） */
const figQ20 = svg(440, 236,
  `<rect x="16" y="12" width="408" height="212" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="7 5"/>`
  + `<g ${W}><path d="M214,180 H60 V80 H108 M236,80 H300 M330,80 H380 V180 H225"/></g>`
  + `<g stroke="${BLUE}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">`
  + `<path d="M108,80 V48 H152 M190,48 H236 V80 M108,80 V112 H152 M190,112 H236 V80"/>`
  + `</g>`
  + `${sw(152, 48, BLUE)}${sw(152, 112, BLUE)}`
  + `${bulb(315, 80, 15, RED)}${cell(214, 180, false)}`
  + `${dot(108, 80, 3.8, INK)}${dot(236, 80, 3.8, INK)}`
  + `${tx(171, 70, "S₁", BLUE, 15, "middle")}${tx(171, 134, "S₂", BLUE, 15, "middle")}`
  + `${tx(315, 54, "红灯", RED, 15, "middle")}${tx(220, 210, "电源", INK, 14, "middle")}`
);

/* 21 题：小太阳电暖器电路图（作图题答案） */
const figQ21 = svg(460, 236,
  `<rect x="16" y="12" width="428" height="212" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="7 5"/>`
  + `<rect x="28" y="96" width="24" height="7" fill="${INK}"/><rect x="28" y="122" width="24" height="7" fill="${INK}"/>`
  + `<g ${W}><path d="M52,99.5 H78 V58 H96 M134,58 H254 M314,58 H420 V196 H78 V125.5 H52"/><rect x="254" y="48" width="60" height="20" fill="#fff"/></g>`
  + `${sw(96, 58, RED)}`
  + `<g stroke="${BLUE}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">`
  + `<path d="M174,58 V142 H208 M246,142 H302 M334,142 H392 V58"/>`
  + `<circle cx="318" cy="142" r="16" fill="#fff"/>`
  + `</g>`
  + `${sw(208, 142, BLUE)}`
  + `${dot(174, 58, 3.8, INK)}${dot(392, 58, 3.8, INK)}`
  + `${tx(115, 82, "S₁", RED, 15, "middle")}${it(284, 38, "R", INK, 16, "middle")}${tx(284, 88, "电热丝", INK, 14, "middle")}`
  + `${tx(227, 166, "S₂", BLUE, 15, "middle")}${tx(318, 148, "M", BLUE, 17, "middle")}${tx(318, 178, "电动机", BLUE, 14, "middle")}`
);

/* 23 题：并联电路电流分配图 */
const figQ23 = svg(420, 236,
  `<g ${W}><path d="M64,132 V110 M64,162 V190 H164 M175,190 H238 M276,190 H356 V42 H225 M195,42 H64 V110 M64,110 H180 M240,110 H356"/><rect x="180" y="100" width="60" height="20" fill="#fff"/></g>`
  + `<circle cx="64" cy="147" r="15" fill="#fff" stroke="${GREEN}" stroke-width="2"/>`
  + `${bulb(210, 42, 15, BLUE)}${cell(164, 190, false)}${swClosed(238, 190)}`
  + `${dot(64, 110, 3.6, INK)}${dot(356, 110, 3.6, INK)}`
  + `${head(64, 121, -90, GREEN, 0.9)}${head(134, 42, 0, BLUE, 0.9)}${head(134, 110, 0, RED, 0.9)}`
  + `${tx(64, 153, "A", GREEN, 16, "middle")}<text x="88" y="152" font-family="Times New Roman, serif" font-size="15" fill="${GREEN}"><tspan font-style="italic">I</tspan> = 1.5A</text>`
  + `${tx(210, 20, "L（6V 0.5A）", BLUE, 14, "middle")}${tx(132, 64, "0.5A", BLUE, 14, "middle")}`
  + `${it(210, 92, "R", RED, 16, "middle")}${tx(132, 134, "1A", RED, 14, "middle")}`
  + `${tx(170, 224, "6V", INK, 14, "middle")}${tx(257, 178, "S", INK, 14, "middle")}`
);

/* 24 题：电吹风冷风挡与热风挡等效电路对比 */
const figQ24 = svg(450, 218,
  `<line x1="218" y1="16" x2="218" y2="202" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 4"/>`
  + `<g stroke="${BLUE}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">`
  + `<path d="M52,92 V56 H144 V90 M144,126 V160 H52 V124"/><circle cx="144" cy="108" r="18" fill="#fff"/>`
  + `</g>`
  + `${dot(52, 92, 3.4, INK)}${dot(52, 124, 3.4, INK)}`
  + `${tx(110, 24, "冷风挡（接 BC）", BLUE, 15, "middle")}${tx(30, 113, "220V", INK, 13, "middle")}`
  + `${tx(144, 114, "M", BLUE, 17, "middle")}${tx(110, 194, "仅电动机：110W，0.5A", BLUE, 13, "middle")}`
  + `<g ${W}><path d="M264,92 V56 H328 M264,124 V160 H328"/></g>`
  + `<g stroke="${BLUE}" stroke-width="2" fill="none"><path d="M328,56 V92 M328,124 V160"/><circle cx="328" cy="108" r="16" fill="#fff"/></g>`
  + `<g stroke="${RED}" stroke-width="2" fill="none"><path d="M328,56 H392 V82 M392,134 V160 H328"/><rect x="384" y="82" width="16" height="52" fill="#fff"/></g>`
  + `${dot(264, 92, 3.4, INK)}${dot(264, 124, 3.4, INK)}${dot(328, 56, 3.6, INK)}${dot(328, 160, 3.6, INK)}`
  + `${tx(334, 24, "热风挡（接 AB）", RED, 15, "middle")}${tx(244, 113, "220V", INK, 13, "middle")}`
  + `${tx(328, 114, "M", BLUE, 16, "middle")}${tx(306, 113, "0.5A", BLUE, 13, "end")}`
  + `${tx(406, 102, "44Ω", RED, 13)}${tx(406, 124, "5A", RED, 13)}`
  + `${tx(334, 194, "电动机与电热丝并联", INK, 13, "middle")}`
);

/* 25(1) 题：测小灯泡电功率实物电路补线图（布局与原图甲一致） */
const miniMeter = (x, y, label, tags) =>
  `<g transform="translate(${x},${y})">`
  + `<path d="M8,0 H78 L86,56 H0 z" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`
  + `<path d="M14,7 H72 L76,47 H10 z" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`
  + `<path d="M22,25 Q43,10 64,25 M43,29 L33,19" fill="none" stroke="${INK}" stroke-width="1.3"/>`
  + `<rect x="0" y="56" width="86" height="34" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`
  + `${tx(43, 44, label, INK, 14, "middle")}`
  + `${[15, 43, 71].map((px, i) => `<text x="${px}" y="68" font-family="Times New Roman, serif" font-size="11" fill="${INK}" text-anchor="middle">${tags[i]}</text>`).join("")}`
  + `${[15, 43, 71].map((px) => `<circle cx="${px}" cy="81" r="3.6" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`).join("")}`
  + `</g>`;
const figQ25 = svg(460, 306,
  /* 电源 */
  `<rect x="24" y="138" width="82" height="62" rx="4" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`
  + `<line x1="51" y1="138" x2="51" y2="200" stroke="${INK}" stroke-width="1.2"/><line x1="79" y1="138" x2="79" y2="200" stroke="${INK}" stroke-width="1.2"/>`
  + `${tx(65, 184, "电源", INK, 14, "middle")}${tx(36, 132, "+", INK, 16, "middle")}${tx(94, 132, "−", INK, 16, "middle")}`
  + `${dot(36, 148, 3.8, INK)}${dot(94, 148, 3.8, INK)}`
  /* 电流表与电压表 */
  + `${miniMeter(132, 16, "A", ["−", "0.6", "3"])}${miniMeter(308, 16, "V", ["−", "3", "15"])}`
  /* 小灯泡 */
  + `<rect x="198" y="160" width="76" height="18" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`
  + `<circle cx="236" cy="144" r="13" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`
  + `<path d="M231,150 Q236,138 241,150" fill="none" stroke="${INK}" stroke-width="1.3"/>`
  + `${dot(210, 169, 3.8, INK)}${dot(262, 169, 3.8, INK)}`
  /* 开关 */
  + `<rect x="112" y="248" width="72" height="18" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`
  + `<line x1="126" y1="257" x2="164" y2="232" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
  + `${dot(126, 257, 3.8, INK)}${dot(170, 257, 3.8, INK)}`
  /* 滑动变阻器 */
  + `<rect x="296" y="232" width="128" height="24" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>`
  + `<rect x="284" y="218" width="152" height="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`
  + `<rect x="348" y="211" width="24" height="16" fill="#e5e7eb" stroke="${INK}" stroke-width="1.5"/>`
  + `<line x1="360" y1="227" x2="360" y2="234" stroke="${INK}" stroke-width="1.8"/>`
  + `${it(360, 205, "P", INK, 14, "middle")}`
  + `${dot(290, 221, 3.8, INK)}${dot(430, 221, 3.8, INK)}${dot(304, 260, 3.8, INK)}${dot(416, 260, 3.8, INK)}`
  /* 原有黑导线 */
  + `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">`
  + `<path d="M36,148 C14,220 56,258 126,257"/>`
  + `<path d="M170,257 C222,268 264,268 304,260"/>`
  + `<path d="M94,148 C96,118 134,116 147,97"/>`
  + `<path d="M175,97 C168,134 182,158 210,169"/>`
  + `<path d="M175,97 C214,132 284,128 323,97"/>`
  + `</g>`
  /* 补连的两根红导线 */
  + `<g fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round">`
  + `<path d="M262,169 C272,194 278,214 290,221"/>`
  + `<path d="M351,97 C360,140 326,162 262,169"/>`
  + `</g>`
  + `${tx(264, 212, "①", RED, 16, "middle")}${tx(350, 148, "②", RED, 16, "middle")}`
  + `${tx(360, 286, "滑片 P 左侧电阻丝接入", INK, 13, "middle")}`
);

/* 26 题：伏安法测定值电阻滑片位置与开路分析 */
const figQ26 = svg(444, 236,
  `<g ${W}><path d="M108,160 V96 H178 M238,96 H344 V124 M344,156 V186 H280 M242,186 H204 M193,186 H144 M144,96 V40 H192 M224,40 H272 V96"/></g>`
  + `<rect x="74" y="176" width="70" height="20" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="108" y="176" width="36" height="20" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>`
  + `<line x1="108" y1="160" x2="108" y2="176" stroke="${BLUE}" stroke-width="2"/>${head(108, 176, 90, BLUE, 0.85)}`
  + `<line x1="98" y1="136" x2="64" y2="136" stroke="${BLUE}" stroke-width="2.2"/>${head(56, 136, 180, BLUE, 0.9)}`
  + `<rect x="178" y="86" width="60" height="20" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<circle cx="208" cy="40" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`
  + `<circle cx="344" cy="140" r="22" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  + `<circle cx="344" cy="140" r="16" fill="#fff" stroke="${RED}" stroke-width="2"/>`
  + `<rect x="64" y="156" width="90" height="48" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  + `${cell(193, 186, false)}${swClosed(242, 186)}`
  + `${dot(144, 96, 3.4, INK)}${dot(272, 96, 3.4, INK)}`
  + `${tx(208, 46, "V", INK, 16, "middle")}${it(208, 124, "R", INK, 16, "middle")}`
  + `${tx(344, 146, "A", RED, 16, "middle")}${tx(261, 176, "S", INK, 14, "middle")}`
  + `${it(124, 171, "P", BLUE, 14, "middle")}`
  + `${tx(80, 126, "左移", BLUE, 13, "middle")}${tx(109, 224, "接入滑片右侧", BLUE, 13, "middle")}`
  + `${tx(372, 145, "开路区域", RED, 13)}`
);

/* 27(5) 题：交流发电机图 2 截面切割磁感线分析 */
const figQ27 = svg(440, 224,
  `<rect x="22" y="46" width="62" height="126" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<rect x="356" y="46" width="62" height="126" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`
  + `<g stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4">`
  + `<line x1="88" y1="74" x2="348" y2="74"/><line x1="88" y1="109" x2="348" y2="109"/><line x1="88" y1="144" x2="348" y2="144"/>`
  + `</g>`
  + `${head(352, 74, 0, GRAY, 0.85)}${head(352, 109, 0, GRAY, 0.85)}${head(352, 144, 0, GRAY, 0.85)}`
  /* 竖直位置（蓝色，不切割） */
  + `<line x1="220" y1="62" x2="220" y2="156" stroke="${BLUE}" stroke-width="3.4"/>`
  + `<circle cx="220" cy="62" r="5" fill="#fff" stroke="${BLUE}" stroke-width="2"/><circle cx="220" cy="156" r="5" fill="#fff" stroke="${BLUE}" stroke-width="2"/>`
  + `<line x1="226" y1="54" x2="264" y2="54" stroke="${BLUE}" stroke-width="2.2"/>${head(272, 54, 0, BLUE, 0.9)}`
  + `<line x1="214" y1="164" x2="176" y2="164" stroke="${BLUE}" stroke-width="2.2"/>${head(168, 164, 180, BLUE, 0.9)}`
  /* 水平位置（红色，垂直切割） */
  + `<line x1="166" y1="109" x2="274" y2="109" stroke="${RED}" stroke-width="3.4"/>`
  + `<circle cx="166" cy="109" r="5" fill="#fff" stroke="${RED}" stroke-width="2"/><circle cx="274" cy="109" r="5" fill="#fff" stroke="${RED}" stroke-width="2"/>`
  + `<line x1="166" y1="102" x2="166" y2="66" stroke="${RED}" stroke-width="2.2"/>${head(166, 58, -90, RED, 0.9)}`
  + `<line x1="274" y1="116" x2="274" y2="152" stroke="${RED}" stroke-width="2.2"/>${head(274, 160, 90, RED, 0.9)}`
  + `${tx(53, 116, "N", INK, 20, "middle")}${tx(387, 116, "S", INK, 20, "middle")}`
  + `${tx(220, 26, "磁感线方向（水平向右）", GRAY, 14, "middle")}`
  + `${tx(152, 96, "向上切割", RED, 13, "end")}${tx(288, 131, "向下切割", RED, 13, "start")}`
  + `${tx(220, 202, "竖直位置沿磁感线运动（不切割）", BLUE, 13, "middle")}`
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-jiaxuan-fin-sim2-2026"] = { q: {

"1": {
  keys: [
    { q: "首先发现电流的磁效应", m: "通电导线能让周围小磁针偏转，把电和磁联系起来的是奥斯特。", at: [["B", "奥斯特首先发现通电导线周围存在磁场"]] },
    { goal: true, q: "揭示了电与磁联系的科学家是", m: "把四位物理学家的代表成就一一对应。" }
  ],
  answer: "B",
  knowledge: [{ name: "电流的磁效应", content: "1820 年，丹麦物理学家奥斯特发现通电导线能使附近的小磁针发生偏转，说明通电导体周围存在磁场，第一次揭示了电和磁之间的联系。" }],
  idea: "把四位科学家最著名的贡献对应起来，找出“首先发现电流的磁效应”的那一位。",
  options: [
    { key: "A", correct: false, reason: "焦耳总结出焦耳定律（$Q=I^2Rt$），研究的是电流产生热量的规律，不是电流的磁效应。" },
    { key: "B", correct: true, reason: "奥斯特首先发现通电导线周围存在磁场，也就是电流的磁效应，揭示了电与磁的联系。" },
    { key: "C", correct: false, reason: "安培提出了安培定则并研究电流之间的相互作用，电流的单位也是以他命名的，不是首先发现电流磁效应的人。" },
    { key: "D", correct: false, reason: "法拉第在 1831 年发现了电磁感应现象（利用磁场产生电流），比奥斯特晚了十一年。" }
  ],
  pitfalls: ["把奥斯特和法拉第记混：奥斯特是“电生磁”（电流的磁效应），法拉第是“磁生电”（电磁感应）。"]
},

"2": {
  keys: [
    { q: "霜的形成", m: "霜是空气中的水蒸气遇冷直接变成的小冰晶，由气态直接变成固态。", at: [["idea", "空气中的水蒸气（气态）直接变成小冰晶（固态）"], ["C", "由气态直接变成固态"]] },
    { goal: true, q: "对应的物态变化是", m: "根据变化前后的状态确定物态变化名称。" }
  ],
  answer: "C",
  knowledge: [{ name: "凝华", content: "物质由气态直接变成固态的过程叫做凝华，凝华过程要放出热量。自然界中的霜、雪、雾凇都是水蒸气凝华形成的。" }],
  idea: "先看变化前后的状态：深秋气温低，空气中的水蒸气（气态）直接变成小冰晶（固态）附着在树叶上，中间没有变成液态水。",
  options: [
    { key: "A", correct: false, reason: "汽化是物质由液态变成气态，而霜是由气态变成固态。" },
    { key: "B", correct: false, reason: "凝固是物质由液态变成固态，例如水结成冰；霜的起点是空气中的水蒸气（气态），不是液态水。" },
    { key: "C", correct: true, reason: "霜是水蒸气由气态直接变成固态小冰晶形成的，属于凝华。" },
    { key: "D", correct: false, reason: "液化是物质由气态变成液态，例如露水和雾；霜是固态的小冰晶，不是液态小水滴。" }
  ],
  pitfalls: ["看到霜是固态就选凝固。凝固必须从液态开始，霜是从气态水蒸气直接变来的。"],
  summary: "判断物态变化先看两头：初状态是什么态，末状态是什么态。"
},

"3": {
  keys: [
    { q: "普通体温计内的液体一般都是水银", m: "测体温要反应快，尽量少从人体吸热，自己温度就要升得快。", at: [["C", "水银的比热容比煤油和酒精小得多"]] },
    { goal: true, q: "利用了水银的", m: "质量相同时，吸收很少的热量温度就能明显升高，对应比热容小的特点。" }
  ],
  answer: "C",
  knowledge: [{ name: "比热容的应用", content: "由 $Q=cm\\Delta t$ 可知，相同质量的不同物质吸收相同热量时，比热容 $c$ 越小的物质，温度升高 $\\Delta t$ 越大。" }],
  idea: "体温计要快速准确测出人体温度，就希望里面的液体从人体吸收很少的热量时，温度就能迅速升高到人体温度。",
  options: [
    { key: "A", correct: false, reason: "水银确实密度较大，但体温计测温靠液体受热膨胀来显示温度，密度大并不是选用水银的主要原因。" },
    { key: "B", correct: false, reason: "水银呈银白色，颜色并不深；煤油和酒精通常染成红色，反而更醒目。" },
    { key: "C", correct: true, reason: "水银的比热容比煤油和酒精小得多，吸收很少的热量温度就能较快升高，既能迅速测出体温，又不会明显降低被测部位的温度。" },
    { key: "D", correct: false, reason: "体温计是根据液体热胀冷缩的原理工作的，不需要利用水银的导电性。" }
  ],
  summary: "需要吸热少、升温快时选比热容小的物质（如水银）；需要吸放热多、温度变化小时选比热容大的物质（如水）。"
},

"4": {
  keys: [
    { q: "主要将电能转化为机械能", m: "找出工作时靠电动机带动部件转动的用电器，排除主要用来发热的用电器。", at: [["B", "主要将电能转化为机械能"], ["A", "主要将电能转化为内能"]] }
  ],
  answer: "B",
  knowledge: [{ name: "用电器的能量转化", content: "电热器（电熨斗、电水壶、电烙铁）利用电流的热效应，主要将电能转化为内能；装有电动机的用电器（洗衣机、电风扇）主要将电能转化为机械能。" }],
  idea: "看每种用电器工作时主要是“发热”还是“转动”：发热是转化为内能，转动是转化为机械能。",
  options: [
    { key: "A", correct: false, reason: "电熨斗通电后发热用来熨平衣服，主要将电能转化为内能。" },
    { key: "B", correct: true, reason: "洗衣机内部有电动机，通电后带动滚筒转动来洗衣服，主要将电能转化为机械能。" },
    { key: "C", correct: false, reason: "电水壶通电后加热里面的水，主要将电能转化为内能。" },
    { key: "D", correct: false, reason: "电烙铁通电后发烫用来熔化焊锡，主要将电能转化为内能。" }
  ]
},

"5": {
  keys: [
    { q: "磁感线的分布", m: "甲、乙之间的磁感线相互排斥向外弯折，说明甲和乙是同名磁极。", at: [[1, "甲、乙之间的磁感线各自向外弯折"], ["A", "甲、乙一定是同名磁极"]] },
    { q: "小磁针静止时的指向", m: "小磁针下端黑色 N 极向下，说明此处磁感线方向向下，离开甲和乙。", at: [[2, "小磁针下端的 N 极指向下方"], ["D", "甲、乙都是 N 极"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "磁感线的特点", content: "磁感线是人们为了形象描述磁场而画出的假想曲线，并不真实存在。在磁体外部，磁感线总是从 N 极出发，回到 S 极。" },
    { name: "磁场方向的规定", content: "物理学规定，小磁针静止时 N 极所指的方向，就是该点磁场的方向（也就是该点磁感线的方向）。" }
  ],
  idea: "分两步判断：先看两极之间磁感线的形状，判断甲、乙是同名还是异名磁极；再看下方小磁针 N 极的指向，确定磁感线方向，从而判断都是 N 极还是都是 S 极。",
  figures: [{
    svg: figQ5,
    caption: "小磁针 N 极向下，说明此处磁感线从甲、乙出发向下弯折，故甲、乙都是 N 极",
    legend: [
      { color: "#e11d48", style: "dashed", label: "磁感线方向（从 N 极出发）" },
      { color: "#2563eb", style: "solid", label: "小磁针处磁场方向（与 N 极指向一致）" }
    ]
  }],
  steps: [
    { title: "判断同名还是异名磁极", work: ["图中甲、乙之间的磁感线各自向外弯折，彼此推开，说明甲、乙是**同名磁极**。"], why: "如果是异名磁极，磁感线会从一个磁极直接连到另一个磁极。" },
    { title: "判断是 N 极还是 S 极", work: ["下方小磁针上端白色为 S 极、下端黑色为 N 极，小磁针下端的 N 极指向下方。", "小磁针 N 极指向下方，说明小磁针处的磁感线方向向下，也就是从甲、乙出发向外散开。", "磁体外部磁感线从 N 极出发，所以甲、乙都是 **N 极**。"], why: "也可以用磁极间相互作用检验：甲、乙都是 N 极，就会吸引小磁针的 S 极向上、排斥 N 极向下。" }
  ],
  options: [
    { key: "A", correct: false, reason: "甲、乙之间的磁感线互相排斥向外弯折，没有相互连接，所以甲、乙一定是同名磁极，不是异名磁极。" },
    { key: "B", correct: false, reason: "磁场是真实存在的物质，而磁感线是为了方便研究磁场人为画出的假想曲线，磁场不是由磁感线组成的。" },
    { key: "C", correct: false, reason: "如果甲、乙都是 S 极，磁体外部磁感线应指向甲、乙，小磁针的 N 极就会指向上方，与题图相反。" },
    { key: "D", correct: true, reason: "甲、乙是同名磁极，且小磁针 N 极向下说明外部磁感线从甲、乙发出，所以甲、乙都是 N 极。" }
  ],
  pitfalls: ["不要漏看小磁针旁边标着的字母：上端白色是 S 极，下端黑色是 N 极，判断磁场方向一定要看 N 极指向。"],
  summary: "磁感线推开是同名磁极，小磁针 N 极指向即磁感线方向，外部磁感线从 N 极出发回到 S 极。"
},

"6": {
  keys: [
    { q: "对电动机的发明有直接影响", m: "电动机的原理是通电导体在磁场中受到力的作用，实验装置里必须有电源和磁体。", at: [["D", "图 D 中有干电池电源、磁体和磁场中的导体"], ["B", "图 B 中没有电源"]] }
  ],
  answer: "D",
  knowledge: [{ name: "电动机与发电机的原理区分", content: "电动机利用“通电导体在磁场中受力运动”（消耗电能，装置有电源）；发电机利用“电磁感应”（产生电能，装置无电源，常接灵敏电流计）。" }],
  idea: "判断四幅电与磁实验图最直接的方法是看装置里有没有电源，以及磁场里放的是导体棒还是小磁针。",
  options: [
    { key: "A", correct: false, reason: "图 A 是奥斯特实验，通电直导线下方的小磁针发生偏转，说明通电导体周围存在磁场（电流的磁效应）。" },
    { key: "B", correct: false, reason: "图 B 中没有电源，只有磁体、导体 ab、开关和灵敏电流计，演示的是电磁感应现象，对发电机的发明有直接影响。" },
    { key: "C", correct: false, reason: "图 C 是带滑动变阻器和电流表的电磁铁装置，用来研究通电螺线管的磁场及磁性强弱与电流的关系，原理是电流的磁效应。" },
    { key: "D", correct: true, reason: "图 D 中有干电池电源、磁体和磁场中的导体，闭合开关通电后导体在磁场中受力运动，直接对应电动机的工作原理。" }
  ],
  pitfalls: ["图 B 和图 D 长得很像，区分的关键就是看有没有电源：有电源的是电动机原理（图 D），接灵敏电流计没电源的是发电机原理（图 B）。"]
},

"7": {
  keys: [
    { q: "电压表并联在 L₂ 两端", src: "题图", m: "电流表测串联电路的电流，电压表只测 L₂ 两端的电压。", at: [[1, "电压表 V 并联在灯泡 $\\text{L}_2$ 两端"]] },
    { q: "灯都不发光，电流表、电压表均无示数", m: "两灯不亮且电流表无示数说明电路开路；电压表也无示数说明开路在 L₂ 之外。", at: [[2, "电流表 A 无示数，说明串联电路某处发生了开路"], ["A", "整个回路没有电流，两灯都不发光"]] }
  ],
  crux: 2,
  answer: "A",
  knowledge: [{ name: "串联电路的故障判断", content: "串联电路中，只要有一处开路，所有用电器都不工作、电流表无示数。若电压表有示数，说明与电压表并联的用电器开路；若电压表无示数，说明电压表并联范围之外的地方开路。" }],
  idea: "先看电路连接：灯 $\\text{L}_1$ 与 $\\text{L}_2$ 串联，电压表 $\\text{V}$ 测 $\\text{L}_2$ 两端电压。再结合“两灯都不亮、两表均无示数”逐项排除。",
  figures: [{
    svg: figQ7,
    caption: "$\\text{L}_1$ 开路时整个串联电路断开，电压表 $\\text{V}$ 也无法与电源左侧连通",
    legend: [
      { color: "#e11d48", style: "solid", label: "L₁ 开路位置（两灯灭、A 与 V 均无示数）" },
      { color: "#2563eb", style: "solid", label: "电压表 V 并联在 L₂ 两端" }
    ]
  }],
  steps: [
    { title: "看电路连接", work: ["从电源正极出发，电流依次经过开关 $\\text{S}$、电流表 $\\text{A}$、灯泡 $\\text{L}_1$、灯泡 $\\text{L}_2$ 回到电源负极，两灯串联，电压表 V 并联在灯泡 $\\text{L}_2$ 两端。"] },
    { title: "判断故障类型与位置", work: ["两灯都不发光且电流表 A 无示数，说明串联电路某处发生了开路（若是某一盏灯短路，另一盏灯还会发光且电流表有示数）。", "电压表 $\\text{V}$ 也无示数，说明电压表不能通过外部电路连接到电源两极，因此开路发生在 $\\text{L}_2$ 之外，即灯泡 $\\text{L}_1$ 开路。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "灯泡 $\\text{L}_1$ 开路后，整个回路没有电流，两灯都不发光、电流表无示数；电压表 $\\text{V}$ 的左端与电源正极断开，电压表也无示数。" },
    { key: "B", correct: false, reason: "若灯泡 $\\text{L}_1$ 短路，电路中仍有电流，灯泡 $\\text{L}_2$ 会更亮，电流表和电压表都有示数且变大。" },
    { key: "C", correct: false, reason: "若灯泡 $\\text{L}_2$ 开路，两灯不发光、电流表无示数，但电压表会通过 $\\text{L}_1$、电流表和开关与电源两极连通，电压表会有接近电源电压的示数。" },
    { key: "D", correct: false, reason: "若灯泡 $\\text{L}_2$ 短路，电压表无示数，但灯泡 $\\text{L}_1$ 仍会发光且更亮，电流表有示数且变大。" }
  ],
  pitfalls: ["最容易错选 C。记住：电压表并联的那盏灯开路时，电压表相当于串联进电路测电源电压，示数不是 0，反而很大。"]
},

"8": {
  keys: [
    { q: "其他用电器仍正常工作", m: "家庭电路的电压是正常的 220V，不是电压过高。", at: [["A", "其他用电器仍正常工作，说明家庭电路电压正常"]] },
    { q: "用手摸电源线发现很热", m: "电源线与电饭锅串联，电流和时间相同，发热过多说明电源线电阻过大。", at: [["B", "电源线太细，横截面积小，电阻偏大"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "焦耳定律", content: "$Q=I^2Rt$（$Q$ 是电流产生的热量，$I$ 是电流，$R$ 是电阻，$t$ 是通电时间）。串联时电流和时间相同，电阻越大，产生的热量越多。" },
    { name: "影响电阻大小的因素", content: "材料和长度相同时，导体的横截面积越小（越细），电阻越大。" }
  ],
  idea: "电饭锅与电源线串联，通过电饭锅和电源线的电流相等。电源线异常发热，由 $Q=I^2Rt$ 可知是电源线的电阻太大了。",
  options: [
    { key: "A", correct: false, reason: "其他用电器仍正常工作，说明家庭电路电压正常（仍为 $220\\,\\text{V}$），不是电压太高。" },
    { key: "B", correct: true, reason: "材料和长度相同时，电源线太细，横截面积小，电阻偏大；电饭锅工作电流较大，由 $Q=I^2Rt$ 可知电源线会产生过多热量而发烫。" },
    { key: "C", correct: false, reason: "电源线太粗时，横截面积大，电阻反而更小，相同电流下产生的热量更少，不容易发热。" },
    { key: "D", correct: false, reason: "电源线太短时，长度短，电阻反而更小，相同电流下产生的热量更少。" }
  ],
  summary: "大功率用电器必须配较粗的电源线，目的是增大横截面积、减小导线电阻，减少导线发热。"
},

"9": {
  keys: [
    { q: "火焰大小相同时", m: "相同时间放出的热量相同，加热时间长短反映吸收热量的多少。", at: [["idea", "相同时间吸收的热量相同"]] },
    { q: "烧开同样温度的半壶水比一壶水更快", m: "水的初温、末温相同（温度变化相同），改变的是质量。", at: [["B", "题干情境里温度变化相同，改变的是质量"], ["C", "既紧扣“质量”这一变化量"]] },
    { goal: true, q: "最具有探究价值又易于探究的科学问题是", m: "问题要对应改变的物理量，并抽象为普遍的物理规律。" }
  ],
  answer: "C",
  knowledge: [{ name: "提出有价值的科学问题", content: "好的科学问题应紧扣观察中变化的物理量，用规范物理量表述（如吸收热量、质量），并尽量具有普遍性，同时便于用控制变量法进行实验探究。" }],
  idea: "先拆解现象：火焰相同说明相同时间吸收的热量相同；同样温度的水烧开说明温度变化相同；半壶水比一壶水质量小、烧开用时短，说明吸收热量少。要探究的是吸收热量与质量的关系。",
  options: [
    { key: "A", correct: false, reason: "“为什么……”偏向寻求原因解释，且停留在具体的“烧水时间”上，没有提炼出可直接定量探究的物理量关系。" },
    { key: "B", correct: false, reason: "题干情境里温度变化相同，改变的是质量，而不是温度变化，这一问与观察到的现象不对应。" },
    { key: "C", correct: true, reason: "将“烧水快慢”转化为“吸收热量的多少”，并将“水”推广为一般的“物质”，既紧扣“质量”这一变化量，又具有普遍的探究价值，且易于用控制变量法实验探究。" },
    { key: "D", correct: false, reason: "只局限于“水”这一种具体物质，与探究一般“物质”的规律相比，普遍性和探究价值不如 C 项。" }
  ],
  pitfalls: ["容易在 C 和 D 之间犹豫：D 只问“水”，C 推广到一般的“物质”，在物理规律探究中，“物质”比单一的“水”更具普遍探究价值。"]
},

"10": {
  keys: [
    { q: "不合理", m: "要找描述错误的那一项，先逐图核对每幅图的物理规律。", at: [["B", "图中小磁针的 S 极却对着螺线管左端，画反了"]] },
    { q: "图乙电源左短右长", src: "题图乙", m: "电源左端为负极、右端为正极，闭合开关后螺线管正面电流向下。", at: [[1, "电流从电源右侧正极流出"], [1, "在螺线管正面自上而下绕过"]] },
    { q: "图丙无电源有灵敏电流计", src: "题图丙", m: "导体切割磁感线产生电流，可探究电磁感应现象。", at: [["C", "图丙中没有电源，接有灵敏电流计"]] },
    { q: "图丁两电磁铁串联", src: "题图丁", m: "串联电路中电流相等，可比较线圈匝数对磁性的影响。", at: [["D", "图丁中两个电磁铁串联，电流相同"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "安培定则（右手螺旋定则）", content: "用右手握住通电螺线管，让四指指向螺线管中电流的方向，大拇指所指的那端就是螺线管的 N 极。" },
    { name: "磁极间的相互作用", content: "同名磁极相互排斥，异名磁极相互吸引。" }
  ],
  idea: "逐图核对四个经典电与磁实验，重点核查图乙的电源正负极、螺线管绕线方向和小磁针磁极。",
  figures: [{
    svg: figQ10,
    caption: "图乙电源左负右正，螺线管正面电流向下，右端为 N 极、左端为 S 极，左侧小磁针应 N 极向右",
    legend: [
      { color: "#e11d48", style: "solid", label: "闭合开关后的电流方向（正面自上而下）" },
      { color: "#2563eb", style: "solid", label: "右手拇指方向及小磁针正确指向（N 极向右）" }
    ]
  }],
  steps: [
    { title: "确定图乙螺线管的电流方向", work: ["图乙下方电源左侧短线为负极、右侧长线为正极。", "闭合开关后，电流从电源右侧正极流出，经开关沿右侧导线向上进入螺线管背面，再在螺线管正面自上而下绕过各匝，最后沿左侧导线向下回到电源负极。"] },
    { title: "用安培定则判断磁极与小磁针指向", work: ["用右手握住螺线管，四指顺着正面电流方向指向下方，大拇指指向**右端**，所以螺线管右端是 N 极、左端是 S 极。", "异名磁极相互吸引，左侧小磁针静止时应是 **N 极向右**对着螺线管左端的 S 极，而题图乙中小磁针 S 极向右，不合理。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "图甲是奥斯特实验，通电直导线使下方小磁针发生偏转，说明通电导体周围存在磁场，描述合理。" },
    { key: "B", correct: false, reason: "由步骤 1 和步骤 2 可知，图乙中螺线管左端是 S 极，左侧小磁针静止时应 N 极向右、S 极向左，而图中小磁针的 S 极却对着螺线管左端，画反了。" },
    { key: "C", correct: true, reason: "图丙中没有电源，接有灵敏电流计，让导体 AB 在磁场中左右切割磁感线就能探究电磁感应现象，描述合理。" },
    { key: "D", correct: true, reason: "图丁中两个电磁铁串联，电流相同，线圈匝数多的电磁铁 A 吸引的大头针更多，说明电流相同时线圈匝数越多磁性越强，描述合理。" }
  ],
  pitfalls: ["看图乙时不要默认电源左正右负，一定要仔细看清竖线长短：长线是正极，短粗线是负极。"]
},

"11": {
  keys: [
    { q: "接近实际情况", m: "把四个生活常识数据逐一与课本常见值核对，注意关键限定词。", at: [["A", "接近常见家用电冰箱的额定功率"], ["D", "对人体的安全电压是**不高于** $36\\,\\text{V}$"]] }
  ],
  answer: "ABC",
  knowledge: [{ name: "常见物理量的估测", content: "健康成年人体温约 $37\\,^\\circ\\text{C}$；教室日光灯管功率约 $40\\,\\text{W}$；家用电冰箱工作电流约 $1\\,\\text{A}$～$1.5\\,\\text{A}$；对人体的安全电压是**不高于** $36\\,\\text{V}$。" }],
  idea: "逐项联系生活和课本数据估算，特别警惕 D 项是否漏掉了限定词“不高于”。",
  options: [
    { key: "A", correct: true, reason: "家庭电路电压为 $220\\,\\text{V}$，工作电流为 $1.5\\,\\text{A}$ 时，电功率 $P=UI=220\\,\\text{V}\\times1.5\\,\\text{A}=330\\,\\text{W}$，接近常见家用电冰箱的额定功率范围，符合实际。" },
    { key: "B", correct: true, reason: "健康成年人的正常体温在 $36.5\\,^\\circ\\text{C}$～$37\\,^\\circ\\text{C}$ 左右，估测约 $37\\,^\\circ\\text{C}$，符合实际。" },
    { key: "C", correct: true, reason: "教室里常用的长直日光灯管额定功率约为 $40\\,\\text{W}$，符合实际。" },
    { key: "D", correct: false, reason: "对人体的安全电压是**不高于** $36\\,\\text{V}$（也就是小于或等于 $36\\,\\text{V}$），说成“是 $36\\,\\text{V}$”漏掉了“不高于”，表述错误。" }
  ],
  pitfalls: ["D 项是常见文字陷阱，安全电压必须带“不高于 $36\\,\\text{V}$”，不能说“是 $36\\,\\text{V}$”。"]
},

"12": {
  keys: [
    { q: "做功冲程", src: "选项 A", m: "做功冲程燃气膨胀推动活塞，内能转化为机械能。", at: [["A", "内能转化为机械能"]] },
    { q: "燃烧越充分，说明它的热值越大", src: "选项 C", m: "热值是燃料本身的特性，与燃烧是否充分无关。", at: [["C", "热值只与燃料的种类有关"]] },
    { q: "效率可达 80%", src: "选项 D", m: "汽油机废气带走大量热量，效率一般只有 20%～30%。", at: [["D", "远达不到 $80\\%$"]] }
  ],
  answer: "AB",
  knowledge: [
    { name: "汽油机的能量转化与效率", content: "压缩冲程将机械能转化为内能，做功冲程将内能转化为机械能。家用汽车汽油机因废气带走热量、散热和摩擦损失，效率一般为 $20\\%$～$30\\%$。" },
    { name: "燃料的热值", content: "热值是燃料的一种特性，只与燃料的种类有关，与燃料的质量和是否完全燃烧无关。" }
  ],
  idea: "围绕热机冲程、热值特性和热机效率范围，逐项核对每句话是否符合课本规律。",
  options: [
    { key: "A", correct: true, reason: "汽油机做功冲程中，高温高压燃气推动活塞向下运动对外做功，是内能转化为机械能的过程。" },
    { key: "B", correct: true, reason: "缸内直喷技术能使汽油雾化更好、燃烧更充分，减少不完全燃烧损失，从而提高热机效率并降低有害尾气排放。" },
    { key: "C", correct: false, reason: "热值只与燃料的种类有关，与燃烧是否充分无关。汽油燃烧更充分只是放出热量更多，汽油的热值不变。" },
    { key: "D", correct: false, reason: "现阶段家用汽车汽油机的效率一般只有 $20\\%$～$30\\%$（先进车型也达不到 $45\\%$），远达不到 $80\\%$。" }
  ],
  pitfalls: ["不要把“放出热量多”和“热值大”混为一谈，燃料只要种类不变，热值就不变。"]
},

"13": {
  keys: [
    { q: "电水壶标有 220V 900W", src: "选项 B", m: "900W 是额定功率，只有在 220V 电压下实际功率才是 900W。", at: [["B", "只是电水壶的额定功率"]] },
    { q: "1 个标准大气压下把 25℃ 的水烧开", src: "选项 D", m: "1 个标准大气压下水的沸点是 100℃，“烧开”就是沸腾。", at: [["D", "水的沸点是 $100\\,^\\circ\\text{C}$"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "额定功率与实际功率", content: "铭牌上标出的电压和功率分别是额定电压和额定功率，只有用电器两端实际电压等于额定电压时，实际功率才等于额定功率。" },
    { name: "家庭电路电压与水的沸点", content: "我国家庭电路电压为 $220\\,\\text{V}$，用电器并联接入；在 $1$ 个标准大气压下，水的沸点为 $100\\,^\\circ\\text{C}$。" }
  ],
  idea: "逐项检查从题设条件推出结论的过程是否严密，特别注意 B 项有没有说明电水壶是否接在 $220\\,\\text{V}$ 电路中。",
  options: [
    { key: "A", correct: true, reason: "我国家庭电路的电压是 $220\\,\\text{V}$，各用电器并联接入家庭电路，因此电风扇两端电压为 $220\\,\\text{V}$。" },
    { key: "B", correct: false, reason: "铭牌上标的 $900\\,\\text{W}$ 只是电水壶的额定功率（在 $220\\,\\text{V}$ 电压下正常工作时的功率）；题中未说明实际电压是多少，不能直接判断电水壶的实际加热功率一定是 $900\\,\\text{W}$。" },
    { key: "C", correct: true, reason: "并联电路中各支路两端的电压相等，所以并联的两个用电器两端电压相等。" },
    { key: "D", correct: true, reason: "在 $1$ 个标准大气压下，水的沸点是 $100\\,^\\circ\\text{C}$，把水烧开就是加热到沸腾，水的末温度为 $100\\,^\\circ\\text{C}$。" }
  ],
  pitfalls: ["B 项最容易误选。只有加上“正常工作”或“接入 $220\\,\\text{V}$ 家庭电路”的前提，才能判断实际加热功率是 $900\\,\\text{W}$。"]
},

"14": {
  keys: [
    { q: "当温度为 100℃ 时，说明水沸腾", src: "选项 B", m: "水的沸点与气压有关，且沸腾还需要继续吸热，不能只看 100℃。", at: [["B", "水的沸点随气压变化"]] },
    { q: "测量定值电阻阻值的实验中", src: "选项 C", m: "伏安法测定值电阻是测量型实验，多次测量求平均值是为了减小误差。", at: [["C", "目的是求平均值以减小误差"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "沸腾的条件与沸点", content: "液体沸腾要同时满足两个条件：温度达到沸点、继续吸热。气压不是 $1$ 标准大气压时，水的沸点不是 $100\\,^\\circ\\text{C}$。" },
    { name: "多次测量的两种目的", content: "测量型实验（如测长度、测密度、伏安法测定值电阻）多次测量是为了求平均值、减小误差；探究规律型实验多次测量是为了避免偶然性、得出普遍规律。" }
  ],
  idea: "把四个初中重点实验的操作目的、判断依据和实验结论逐项对照课本。",
  options: [
    { key: "A", correct: true, reason: "探究冰熔化特点时，用碎冰可以增大受热面积，不断搅拌可以使冰各处受热均匀，同时让温度计玻璃泡充分接触冰，测温更准确。" },
    { key: "B", correct: false, reason: "水的沸点随气压变化，气压低于 $1$ 标准大气压时沸点低于 $100\\,^\\circ\\text{C}$；而且达到沸点后还要继续吸热才能沸腾。判断水是否沸腾应观察水中大量气泡上升变大、到水面破裂的现象。" },
    { key: "C", correct: true, reason: "伏安法测量定值电阻的阻值属于测量型实验，定值电阻阻值不变，多测几组电压、电流值，目的是求平均值以减小误差。" },
    { key: "D", correct: true, reason: "在通电螺线管周围撒铁屑并轻敲，铁屑排布的形状与条形磁体周围的铁屑分布很相似，说明通电螺线管外部磁场分布与条形磁体的磁场相似。" }
  ],
  pitfalls: ["区分两类实验的多组测量目的：测定值电阻是为了减小误差，探究电流与电压关系是为了得出普遍规律。"]
},

"15": {
  keys: [
    { q: "抱热水杯和搓手", src: "题图甲与选项 A", m: "抱热水杯是热传递，搓手是克服摩擦做功，方式不同。", at: [["A", "搓手是克服摩擦力做功"]] },
    { q: "通电后电炉丝发红", src: "题图乙与选项 B", m: "电流通过电阻发热，利用电流的热效应。", at: [["B", "利用了电流的热效应"]] },
    { q: "人造卫星", src: "题图丁与选项 D", m: "太空是真空，卫星靠电磁波传递信息。", at: [["D", "通过电磁波传递信息"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "改变内能的两种方式", content: "做功和热传递都能改变物体的内能。做功是能量的转化（如搓手把机械能转化为内能），热传递是内能的转移（如抱热水杯吸热）。" },
    { name: "电流的热效应与电磁波", content: "电流通过导体时电能转化为内能叫做电流的热效应；电磁波可以在真空中传播，用于卫星通信。" }
  ],
  idea: "逐一看题中四幅课本插图画了什么，再核对每项解释是否准确。",
  options: [
    { key: "A", correct: false, reason: "图甲中，女孩抱热水杯是通过热传递增加手的内能，但男孩搓手是克服摩擦力做功，把机械能转化为内能，并不是都在利用热传递。" },
    { key: "B", correct: true, reason: "图乙中电炉丝通电后将电能转化为内能，温度升高而发红，利用了电流的热效应。" },
    { key: "C", correct: true, reason: "图丙把地球画成一个大磁体并画出周围磁感线，形象地展示了地球是个大磁体及地磁场的分布。" },
    { key: "D", correct: true, reason: "图丁是卫星通信示意图，太空是真空不能传声，人造卫星是通过电磁波传递信息的。" }
  ],
  pitfalls: ["图甲里有两个小孩，动作不一样：左边抱热水杯是热传递，右边搓手是做功，不能混为一谈。"]
},

"16": {
  keys: [
    { q: "三孔插座", m: "电路元件符号为“品”字形三孔，接线口诀是“左零右火上接地”。", at: [["idea", "上孔接地线、左孔接零线、右孔接火线"]] },
    { q: "带有金属外壳的家用电器", m: "金属外壳必须接地，防止内部漏电时外壳带电造成触电。", at: [["idea", "金属外壳必须接地"]] }
  ],
  answer: "三孔插座图形符号（呈“品”字形排列的三孔，左零右火上接地）；接地",
  knowledge: [{ name: "三孔插座与安全用电", content: "三孔插座的接法是“左零、右火、上接地”。带有金属外壳的家用电器（如冰箱、洗衣机），金属外壳必须通过三脚插头的上脚接地，防止漏电时人摸到外壳触电。" }],
  idea: "三孔插座的电路元件符号是外框内画“品”字形排列的三个孔，其中上孔接地线、左孔接零线、右孔接火线。使用带金属外壳的家用电器时，金属外壳必须接地，一旦内部火线破损碰到外壳，电流就会经地线导入大地，保护人体安全。",
  figures: [{
    svg: figQ16,
    caption: "三孔插座的标准元件符号（左）与“左零右火上接地”接线原则（右）",
    legend: [
      { color: "#16a34a", style: "solid", label: "上孔：地线（接金属外壳）" },
      { color: "#2563eb", style: "solid", label: "左孔：零线" },
      { color: "#e11d48", style: "solid", label: "右孔：火线" }
    ]
  }],
  pitfalls: ["画三孔插座元件符号时，三个孔要摆成“品”字形（上面一个孔、下面两个孔），不要画成横着一排。"]
},

"17": {
  keys: [
    { q: "有机发光二极管 LED 材料", m: "发光二极管是用半导体材料制成的，具有单向导电性。", at: [[1, "发光二极管是用半导体材料制成的"]] },
    { q: "左侧小磁针 N 极指向上方", src: "题图", m: "螺线管左侧外部磁感线方向向上，说明螺线管下端是 N 极、上端是 S 极。", at: [[2, "螺线管的下端是 N 极、上端是 S 极"]] },
    { q: "上方导线从 a 端沿螺线管正面由右向左绕", src: "题图", m: "结合正面电流方向向左，可推出电流从 a 端流出。", at: [[3, "电流从电源的 a 端流出"]] },
    { goal: true, q: "判断电源 a 端为", m: "电流从电源正极流出、流回负极。" }
  ],
  crux: 2,
  answer: "半导体材料；正极",
  knowledge: [
    { name: "半导体材料", content: "导电性能介于导体和绝缘体之间的材料叫半导体，二极管、发光二极管（LED、OLED）和芯片都用半导体材料制成。" },
    { name: "安培定则反推电源正负极", content: "先由小磁针确定螺线管的 N、S 极，再用右手让大拇指指向 N 极，四指弯曲方向就是螺线管正面电流方向，最后顺着导线找出电流流出的正极。" }
  ],
  idea: "第一空记住发光二极管属于半导体材料。第二空按顺序倒推：小磁针 N 极向上 → 螺线管上 S 下 N → 右手定则定正面电流方向 → 顺绕线找电源正极。",
  figures: [{
    svg: figQ17,
    caption: "小磁针 N 极向上推出螺线管上 S 下 N，右手拇指向下得正面电流向左，故 a 端为正极",
    legend: [
      { color: "#e11d48", style: "solid", label: "电流方向（从 a 流出，正面由右向左，回 b）" },
      { color: "#2563eb", style: "solid", label: "外部磁感线方向（左）与右手拇指方向（右）" }
    ]
  }],
  steps: [
    { title: "第一空：判断柔性 OLED 的材料", work: ["有机发光二极管（OLED）与普通发光二极管（LED）一样，发光二极管是用半导体材料制成的，因此填“半导体材料”。"] },
    { title: "第二空第 1 步：确定螺线管的磁极", work: ["题图中小磁针在螺线管左侧，静止时黑色 N 极指向上方，说明螺线管左侧外部的磁感线方向竖直向上。", "磁体外部磁感线从 N 极出发回到 S 极，因此螺线管的下端是 N 极、上端是 S 极。"], why: "也可以看磁极间吸引：小磁针上端 N 极靠近螺线管上端，下端 S 极靠近螺线管下端，异名磁极相互吸引，同样得出上 S 下 N。" },
    { title: "第二空第 2 步：用安培定则判断电源正负极", work: ["用右手握住竖直螺线管，大拇指指向下端的 N 极（向下），四指在螺线管正面指向左方（从右向左）。", "看题图绕线，连接电源 a 端的上方导线直接跨过螺线管正面由右向左绕下去，最后从底部背面连回 b 端。", "因此电流从电源的 a 端流出、经螺线管流回 b 端，电源 a 端为**正极**。"] }
  ],
  pitfalls: ["小磁针在螺线管侧面，N 极朝上并不是说螺线管上端是 N 极，恰好相反，螺线管上端是 S 极、下端才是 N 极。"]
},

"18": {
  keys: [
    { q: "自然界中能量的总量", m: "由能量守恒定律，能量转化或转移时总量保持不变。", at: [["idea", "能量的总量保持不变"]] },
    { q: "人类可利用的资源是有限的", m: "能量虽然守恒，但转化和转移有方向性，不能自动逆转回去再利用。", at: [["idea", "能量的转化和转移具有方向性"]] }
  ],
  answer: "保持不变；方向性",
  knowledge: [{ name: "能量守恒定律与能量转化的方向性", content: "能量既不会凭空消灭，也不会凭空产生，只会从一种形式转化为其他形式，或从一个物体转移到其他物体，总量保持不变。但能量的转化和转移具有方向性（如热量只能自发从高温传向低温），因此仍需节约能源。" }],
  idea: "前半句考能量守恒定律：在转化和转移过程中，能量的总量保持不变。后半句解释“既然能量守恒，为什么还要节约能源”：因为能量的转化和转移具有方向性，散失到空气中的内能无法自发收回来再次利用。",
  pitfalls: ["第二空后面题干里没有印“性”字，一定要写全“方向性”，不要只写“方向”。"]
},

"19": {
  keys: [
    { q: "利用核能发电的主要方式", m: "目前核电站利用的是可控核裂变。", at: [["idea", "利用重核发生可控核裂变"]] },
    { q: "核能属于", m: "核燃料（如铀矿）储量有限，用一点少一点，属于不可再生能源。", at: [["idea", "属于不可再生能源"]] }
  ],
  answer: "核裂变；不可再生",
  knowledge: [
    { name: "核裂变与核聚变", content: "目前世界上的核电站都是通过可控核裂变发电；太阳内部发生的是核聚变，人类尚未实现可控核聚变商用发电。" },
    { name: "不可再生能源", content: "不能在短期内从自然界得到补充的能源叫不可再生能源，包括煤、石油、天然气和核能。" }
  ],
  idea: "核电站通过核反应堆利用重核发生可控核裂变释放的能量来发电。核电站消耗的铀等核燃料在地球上储量有限，消耗后短期内不能从自然界源源不断获得，所以核能属于不可再生能源。",
  pitfalls: ["不要因为核电站发电量大就把核能误当成可再生能源；太阳能、风能、水能才是可再生能源。"]
},

"20": {
  keys: [
    { q: "未佩戴口罩时，开关 S₁ 闭合，红灯亮起", m: "只闭合 S₁ 就能让红灯通电发光。", at: [[1, "单独闭合 $\\text{S}_1$ 红灯就亮"]] },
    { q: "体温超过正常体温时，开关 S₂ 闭合，红灯亮起", m: "只闭合 S₂ 也能让红灯通电发光，两开关互不影响。", at: [[1, "单独闭合 $\\text{S}_2$ 红灯也亮"]] },
    { goal: true, q: "画出符合要求的电路图", m: "先确定两开关并联，再与红灯、电源串联。" }
  ],
  crux: 1,
  answer: "开关 $\\text{S}_1$ 与 $\\text{S}_2$ 并联，再与红灯和电源串联组成闭合电路（见图解）。",
  knowledge: [{ name: "开关并联的电路设计", content: "只要闭合任意一个开关，用电器就能工作，说明这两个开关互不影响、各自都能接通电路，应把两个开关并联后再与用电器、电源串联。" }],
  idea: "先判断两个开关的关系，再把并联后的开关组接到红灯和电源的干路上。",
  figures: [{
    svg: figQ20,
    caption: "开关 $\\text{S}_1$ 与 $\\text{S}_2$ 并联后再与红灯、电源串联",
    legend: [
      { color: "#2563eb", style: "solid", label: "并联的开关 S₁ 与 S₂（闭合任一个即接通）" },
      { color: "#e11d48", style: "solid", label: "串联在干路中的红灯" }
    ]
  }],
  steps: [
    { title: "判断开关 S₁ 与 S₂ 的连接方式", work: ["单独闭合 $\\text{S}_1$ 红灯就亮，单独闭合 $\\text{S}_2$ 红灯也亮，两开关互不影响，所以 $\\text{S}_1$ 与 $\\text{S}_2$ **并联**。"], why: "如果把 $\\text{S}_1$ 和 $\\text{S}_2$ 串联，必须两个都闭合红灯才亮，不满足题目要求。" },
    { title: "连接红灯和电源", work: ["把并联后的 $\\text{S}_1$、$\\text{S}_2$ 整体与红灯、电源串联成闭合回路。", "在导线分支和汇合的两个 T 形交点处画上实心黑点，标清 $\\text{S}_1$、$\\text{S}_2$ 和红灯。"] }
  ],
  check: "逐一验证四种情况：只闭 $\\text{S}_1$ 红灯亮；只闭 $\\text{S}_2$ 红灯亮；$\\text{S}_1$、$\\text{S}_2$ 都闭红灯也亮；都断开红灯灭。全部满足题目要求。",
  scoring: ["参考分法：画出电源、红灯、两个开关并组成闭合电路 1 分；$\\text{S}_1$ 与 $\\text{S}_2$ 并联再与红灯串联 1 分；导线横平竖直、节点点黑点并标清字母 1 分。"],
  pitfalls: ["不要把开关画在拐角上；不要忘记在两个并联分叉点画实心黑点。"]
},

"21": {
  keys: [
    { q: "可以只发热不摇头", m: "电热丝能单独工作，说明电热丝和电动机并联，且电动机所在支路有单独开关 S₂。", at: [[1, "电热丝 $R$ 与电动机 $\\text{M}$ 必须**并联**"]] },
    { q: "不允许只摇头不发热", m: "必须有干路总开关 S₁ 控制整个电路，S₁ 断开时电动机不能单独转。", at: [[2, "总开关 $\\text{S}_1$ 必须串联在干路中"]] },
    { q: "方框内已画出该电暖器连接线的插头部分", m: "直接从插头引出的两条线接电路，不要再另外画电池。", at: [[3, "直接从左侧插头的两条导线引出"]] },
    { goal: true, q: "完成此电暖器的电路图", m: "干路放总开关 S₁，两条支路分别是电热丝 R 和“开关 S₂ 串联电动机 M”。" }
  ],
  crux: 2,
  answer: "从插头引出的干路中串联总开关 $\\text{S}_1$，再将电热丝 $R$ 与“支路开关 $\\text{S}_2$ 串联电动机 $\\text{M}$”两条支路并联后接回插头另一端（见图解）。",
  knowledge: [{ name: "主从并联电路设计", content: "要求“可以只甲工作，不允许只乙工作”时，用电器甲、乙必须并联，总开关接在干路中控制全部电路，另一个开关接在乙所在的支路中。" }],
  idea: "先由“可以只发热不摇头”定下并联结构，再由“不允许只摇头不发热”确定总开关和支路开关的位置。",
  figures: [{
    svg: figQ21,
    caption: "干路总开关 $\\text{S}_1$ 控制全局，电热丝 $R$ 与“$\\text{S}_2$ 串联电动机 $\\text{M}$”并联",
    legend: [
      { color: "#e11d48", style: "solid", label: "干路总开关 S₁（控制整个电路）" },
      { color: "#2563eb", style: "solid", label: "支路开关 S₂ 与电动机 M（仅发热后才能摇头）" }
    ]
  }],
  steps: [
    { title: "判断电热丝与电动机的连接方式", work: ["“可以只发热不摇头”说明电热丝工作时电动机可以不工作，电热丝和电动机互不影响，所以电热丝 $R$ 与电动机 $\\text{M}$ 必须**并联**，且在电动机 $\\text{M}$ 支路串联一个开关 $\\text{S}_2$。"] },
    { title: "确定总开关的位置", work: ["“不允许只摇头不发热”说明不能让电动机脱离电热丝单独通电，因此总开关 $\\text{S}_1$ 必须串联在干路中。"], why: "若把 $\\text{S}_1$ 放进电热丝支路，只闭合 $\\text{S}_2$ 就会出现“只摇头不发热”，违背题意。" },
    { title: "接回题图插头", work: ["直接从左侧插头的两条导线引出组成闭合电路，在并联两处交点画上实心黑点，标出 $\\text{S}_1$、$\\text{S}_2$、$R$ 和 $\\text{M}$。"] }
  ],
  check: "四种开关状态全验：$\\text{S}_1$ 断、$\\text{S}_2$ 闭，电路断开，不会只摇头不发热；$\\text{S}_1$ 闭、$\\text{S}_2$ 断，只发热不摇头；$\\text{S}_1$ 闭、$\\text{S}_2$ 闭，边发热边摇头；全断都不工作。",
  scoring: ["参考分法：利用已给插头且电阻、电动机和两开关符号规范 1 分；干路总开关 $\\text{S}_1$ 与并联支路结构正确 1 分；节点黑点与标注完整 1 分。"],
  pitfalls: ["图中已有插头（接家用 $220\\,\\text{V}$ 电源），千万不要在框里多画一组电池。", "不要把 $\\text{S}_1$ 画在电热丝支路里，那样会导致只闭合 $\\text{S}_2$ 时只摇头不发热。"]
},

"22": {
  keys: [
    { q: "质量为 1kg 的水温度从 20℃ 升高到 70℃", m: "已知水的质量 $m=1\\,\\text{kg}$，初温 $t_0=20\\,^\\circ\\text{C}$，末温 $t=70\\,^\\circ\\text{C}$。", at: [[1, "$\\Delta t=t-t_0=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$"], [2, "$Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times1\\,\\text{kg}\\times50\\,^\\circ\\text{C}=2.1\\times10^5\\,\\text{J}$"]] },
    { q: "完全燃烧释放的热量为 1.0×10⁶J", m: "$1.0\\times10^6\\,\\text{J}$ 已经是 $0.1\\,\\text{kg}$ 固体酒精完全燃烧放出的总热量 $Q_{\\text{放}}$，不需要再乘 $0.1\\,\\text{kg}$。", at: [[3, "$Q_{\\text{放}}=1.0\\times10^6\\,\\text{J}$"]] },
    { goal: true, q: "小火锅烧水的效率", m: "先求水吸收的热量 $Q_{\\text{吸}}$，再用 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$ 求效率。" }
  ],
  crux: 2,
  end: [3, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{2.1\\times10^5\\,\\text{J}}{1.0\\times10^6\\,\\text{J}}\\times100\\%=21\\%$"],
  answer: "(1) $2.1\\times10^5\\,\\text{J}$；(2) $21\\%$",
  knowledge: [
    { name: "吸热公式", content: "$Q_{\\text{吸}}=cm(t-t_0)$，$c$ 是比热容，$m$ 是质量，$t_0$ 是初温，$t$ 是末温。" },
    { name: "加热效率", content: "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$，表示水吸收的热量占燃料完全燃烧放出热量的百分比。" }
  ],
  idea: "第 (1) 问先算出水温升高了多少度，再代入吸热公式求 $Q_{\\text{吸}}$；第 (2) 问直接用 $Q_{\\text{吸}}$ 除以题目已经给出的总放热量 $Q_{\\text{放}}$。",
  steps: [
    { title: "第 (1) 问第 1 步：算水升高的温度", work: ["$\\Delta t=t-t_0=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$"], why: "温度“从 $20\\,^\\circ\\text{C}$ 升高到 $70\\,^\\circ\\text{C}$”，变化量是末温减初温。" },
    { title: "第 (1) 问第 2 步：算水吸收的热量", work: ["$Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times1\\,\\text{kg}\\times50\\,^\\circ\\text{C}=2.1\\times10^5\\,\\text{J}$"] },
    { title: "第 (2) 问：算烧水的效率", work: ["固体酒精完全燃烧放出的总热量 $Q_{\\text{放}}=1.0\\times10^6\\,\\text{J}$。", "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{2.1\\times10^5\\,\\text{J}}{1.0\\times10^6\\,\\text{J}}\\times100\\%=21\\%$"], why: "题目已经直接给出了 $0.1\\,\\text{kg}$ 固体酒精完全燃烧放出的总热量，直接代入公式即可。" }
  ],
  check: "$1.0\\times10^6\\,\\text{J}\\times21\\%=2.1\\times10^5\\,\\text{J}$，与第 (1) 问求出的水吸收的热量相等，效率在 $0$ 到 $100\\%$ 之间，合理。",
  scoring: ["参考分法：第 (1) 问写对公式并代入带单位的数据得 1 分，算出 $2.1\\times10^5\\,\\text{J}$ 得 1 分；第 (2) 问写对效率公式并代入得 1 分，算出 $21\\%$ 得 1 分。"],
  pitfalls: ["题目中的“$0.1\\,\\text{kg}$”在这两问里用不到，千万不要把 $1.0\\times10^6\\,\\text{J}$ 再乘 $0.1\\,\\text{kg}$。"]
},

"23": {
  keys: [
    { q: "灯泡 L 上标有“6V  0.5A”字样", m: "灯泡的额定电压 $U_{\\text{L}}=6\\,\\text{V}$，额定电流 $I_{\\text{L}}=0.5\\,\\text{A}$。", at: [[1, "$R_{\\text{L}}=\\dfrac{U_{\\text{L}}}{I_{\\text{L}}}=\\dfrac{6\\,\\text{V}}{0.5\\,\\text{A}}=12\\,\\Omega$"]] },
    { q: "灯泡 L 恰好正常发光", m: "实际电压等于额定电压 $6\\,\\text{V}$，并联时电源和电阻 $R$ 两端电压也都是 $6\\,\\text{V}$。", at: [[3, "$P_R=U_RI_R=6\\,\\text{V}\\times1\\,\\text{A}=6\\,\\text{W}$"]] },
    { q: "电流表接“−”和“3”，指针在 1.5A", src: "题图甲与题图乙", m: "图甲中电流表在干路，图乙量程为 0～3A，干路总电流 $I=1.5\\,\\text{A}$。", at: [[2, "干路总电流 $I=1.5\\,\\text{A}$"]] },
    { q: "工作 5 min", m: "算焦耳要先换算成秒：$5\\,\\text{min}=300\\,\\text{s}$。", at: [[4, "$t=5\\,\\text{min}=300\\,\\text{s}$"]] },
    { goal: true, q: "整个电路消耗的电能是多少", m: "用电源电压、干路总电流和通电时间相乘。" }
  ],
  crux: 2,
  end: [4, "$W=UIt=6\\,\\text{V}\\times1.5\\,\\text{A}\\times300\\,\\text{s}=2700\\,\\text{J}$"],
  answer: "(1) $12\\,\\Omega$；(2) $6\\,\\text{W}$；(3) $2700\\,\\text{J}$",
  knowledge: [
    { name: "并联电路的电流和电压规律", content: "并联电路各支路两端电压都等于电源电压（$U=U_{\\text{L}}=U_R$）；干路总电流等于各支路电流之和（$I=I_{\\text{L}}+I_R$）。" },
    { name: "电功率与电功", content: "$P=UI$（求哪个元件的功率就用对应元件的电压和电流）；$W=UIt$（时间 $t$ 必须用秒，结果单位是焦耳）。" }
  ],
  idea: "先看图甲确认是灯泡 $\\text{L}$ 与定值电阻 $R$ 并联、电流表 $\\text{A}$ 在干路；再由“正常发光”得到电源电压 $6\\,\\text{V}$ 和灯泡电流 $0.5\\,\\text{A}$；最后由图乙读出干路电流 $1.5\\,\\text{A}$，依次求解三问。",
  figures: [{
    svg: figQ23,
    caption: "灯泡 $\\text{L}$ 与定值电阻 $R$ 并联，干路电流 $1.5\\,\\text{A}$ 分成 $0.5\\,\\text{A}$ 和 $1\\,\\text{A}$",
    legend: [
      { color: "#16a34a", style: "solid", label: "干路总电流 $I=1.5\\,\\text{A}$" },
      { color: "#2563eb", style: "solid", label: "灯泡支路电流 $I_{\\text{L}}=0.5\\,\\text{A}$" },
      { color: "#e11d48", style: "solid", label: "定值电阻支路电流 $I_R=1\\,\\text{A}$" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：求灯泡 L 的电阻", work: ["灯泡 $\\text{L}$ 正常发光时，$U_{\\text{L}}=6\\,\\text{V}$，$I_{\\text{L}}=0.5\\,\\text{A}$。", "由欧姆定律 $I=\\dfrac{U}{R}$ 变形得：$R_{\\text{L}}=\\dfrac{U_{\\text{L}}}{I_{\\text{L}}}=\\dfrac{6\\,\\text{V}}{0.5\\,\\text{A}}=12\\,\\Omega$"] },
    { title: "第 (2) 问第 1 步：读电流表并求通过 R 的电流", work: ["图乙电流表接的是“−”和“3”接线柱，量程为 $0$～$3\\,\\text{A}$，每小格 $0.1\\,\\text{A}$，指针正好指在 $1$ 和 $2$ 中间，所以干路总电流 $I=1.5\\,\\text{A}$。", "因为 $\\text{L}$ 与 $R$ 并联，所以通过定值电阻 $R$ 的电流为：$I_R=I-I_{\\text{L}}=1.5\\,\\text{A}-0.5\\,\\text{A}=1\\,\\text{A}$"], why: "并联电路干路电流一定大于支路电流 $0.5\\,\\text{A}$，这也进一步说明电流表一定接的是大量程（若误读成 $0.3\\,\\text{A}$ 就比 $0.5\\,\\text{A}$ 还小了）。" },
    { title: "第 (2) 问第 2 步：求定值电阻 R 消耗的功率", work: ["并联电路各支路电压相等，所以 $U_R=U_{\\text{L}}=6\\,\\text{V}$。", "$P_R=U_RI_R=6\\,\\text{V}\\times1\\,\\text{A}=6\\,\\text{W}$"] },
    { title: "第 (3) 问：求整个电路工作 5 min 消耗的电能", work: ["先换算时间：$t=5\\,\\text{min}=300\\,\\text{s}$", "整个电路消耗的总电能：$W=UIt=6\\,\\text{V}\\times1.5\\,\\text{A}\\times300\\,\\text{s}=2700\\,\\text{J}$"], why: "$1\\,\\text{min}=60\\,\\text{s}$，算焦耳必须把分钟化成秒；求整个电路的电能要用电源电压 $6\\,\\text{V}$ 和干路总电流 $1.5\\,\\text{A}$。" }
  ],
  check: "灯泡功率 $P_{\\text{L}}=6\\,\\text{V}\\times0.5\\,\\text{A}=3\\,\\text{W}$，电路总功率 $P_{\\text{总}}=3\\,\\text{W}+6\\,\\text{W}=9\\,\\text{W}$，总电能 $W=9\\,\\text{W}\\times300\\,\\text{s}=2700\\,\\text{J}$，结果完全一致。",
  scoring: ["参考分法：第 (1) 问 2 分（公式与结果各 1 分）；第 (2) 问 2 分（求 $I_R=1\\,\\text{A}$ 得 1 分，求 $P_R=6\\,\\text{W}$ 得 1 分）；第 (3) 问 3 分（换算 $300\\,\\text{s}$ 得 1 分，公式代入与结果 $2700\\,\\text{J}$ 得 2 分）。"],
  pitfalls: ["读图乙电流表时不要错读下排刻度 $0.3\\,\\text{A}$，接线柱明确接在“3”上。", "第 (3) 问不要忘记把 $5\\,\\text{min}$ 换算成 $300\\,\\text{s}$。"]
},

"24": {
  keys: [
    { q: "额定电压 220V、冷风功率 110W、热风功率 1210W", src: "题干表格", m: "正常工作时电压都是 $220\\,\\text{V}$，冷风只有电动机工作，热风是电动机和电热丝并联工作。", at: [[1, "$I_{\\text{M}}=\\dfrac{P_{\\text{冷}}}{U}=\\dfrac{110\\,\\text{W}}{220\\,\\text{V}}=0.5\\,\\text{A}$"]] },
    { q: "电动机和电热丝并联，电吹风吹热风。电热丝的电阻为 44Ω", m: "并联时电热丝两端电压也是 $220\\,\\text{V}$，已知电压和电阻直接用欧姆定律求电流。", at: [[2, "$I_{\\text{丝}}=\\dfrac{U}{R}=\\dfrac{220\\,\\text{V}}{44\\,\\Omega}=5\\,\\text{A}$"]] },
    { q: "吹热风时，正常工作 5min", m: "先换算 $5\\,\\text{min}=300\\,\\text{s}$，只求电热丝产生的热量，不能用总功率 1210W。", at: [[3, "$t=5\\,\\text{min}=300\\,\\text{s}$"]] },
    { goal: true, q: "电流通过电热丝产生的热量是多少焦", m: "用焦耳定律 $Q=I^2Rt$，代入电热丝的电流、电阻和时间。" }
  ],
  crux: 2,
  end: [3, "$Q=I_{\\text{丝}}^2Rt=(5\\,\\text{A})^2\\times44\\,\\Omega\\times300\\,\\text{s}=3.3\\times10^5\\,\\text{J}$"],
  answer: "(1) $0.5\\,\\text{A}$；(2) $5\\,\\text{A}$；(3) $3.3\\times10^5\\,\\text{J}$",
  knowledge: [
    { name: "电吹风的冷热挡电路", content: "吹冷风时只有电动机工作；吹热风时电动机与电热丝并联，电动机和电热丝两端电压都等于 $220\\,\\text{V}$，且热风总功率等于冷风功率加电热丝功率。" },
    { name: "焦耳定律", content: "$Q=I^2Rt$，计算电热丝产生的热量时，电流、电阻必须是电热丝自己的电流和电阻，时间必须用秒。" }
  ],
  idea: "先看懂选择开关对应的两种状态（冷风仅电动机、热风电动机与电热丝并联），再分问选用 $P=UI$、$I=\\dfrac{U}{R}$ 和 $Q=I^2Rt$ 计算。",
  figures: [{
    svg: figQ24,
    caption: "左：接 BC 时仅电动机工作（冷风）；右：接 AB 时电动机与电热丝并联（热风）",
    legend: [
      { color: "#2563eb", style: "solid", label: "电动机支路（冷风 110W，0.5A）" },
      { color: "#e11d48", style: "solid", label: "电热丝支路（44Ω，5A，1100W）" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：求吹冷风时通过电动机的电流", work: ["吹冷风时只有电动机工作，由表格知 $U=220\\,\\text{V}$，$P_{\\text{冷}}=110\\,\\text{W}$。", "由 $P=UI$ 变形得：$I_{\\text{M}}=\\dfrac{P_{\\text{冷}}}{U}=\\dfrac{110\\,\\text{W}}{220\\,\\text{V}}=0.5\\,\\text{A}$"] },
    { title: "第 (2) 问：求吹热风时通过电热丝的电流", work: ["选择开关旋至 $\\text{AB}$ 处，电动机和电热丝并联，电热丝两端电压 $U=220\\,\\text{V}$，电阻 $R=44\\,\\Omega$。", "由欧姆定律得：$I_{\\text{丝}}=\\dfrac{U}{R}=\\dfrac{220\\,\\text{V}}{44\\,\\Omega}=5\\,\\text{A}$"], why: "并联电路各支路互不影响，电热丝两端电压直接等于电源电压 $220\\,\\text{V}$。" },
    { title: "第 (3) 问：求 5min 电热丝产生的热量", work: ["先换算时间：$t=5\\,\\text{min}=300\\,\\text{s}$", "由焦耳定律得：$Q=I_{\\text{丝}}^2Rt=(5\\,\\text{A})^2\\times44\\,\\Omega\\times300\\,\\text{s}=3.3\\times10^5\\,\\text{J}$"], why: "$1\\,\\text{min}=60\\,\\text{s}$。题目问的是电流通过电热丝产生的热量，所以必须用通过电热丝的电流 $5\\,\\text{A}$ 和电热丝的电阻 $44\\,\\Omega$。" }
  ],
  check: "由表格算电热丝功率：$P_{\\text{丝}}=1210\\,\\text{W}-110\\,\\text{W}=1100\\,\\text{W}$，则 $I_{\\text{丝}}=\\dfrac{1100\\,\\text{W}}{220\\,\\text{V}}=5\\,\\text{A}$，产热 $Q=1100\\,\\text{W}\\times300\\,\\text{s}=3.3\\times10^5\\,\\text{J}$，两种算法结果完全一致。",
  scoring: ["参考分法：第 (1) 问 2 分；第 (2) 问 2 分；第 (3) 问 3 分（换算 $300\\,\\text{s}$ 得 1 分，公式代入与结果 $3.3\\times10^5\\,\\text{J}$ 得 2 分）。"],
  pitfalls: ["第 (3) 问最容易错把热风总功率 $1210\\,\\text{W}$ 代进去算出 $3.63\\times10^5\\,\\text{J}$。$1210\\,\\text{W}$ 里包含了电动机的 $110\\,\\text{W}$，而题目只求电热丝产生的热量。"]
},

"25": {
  keys: [
    { q: "规格为“2.5V 0.8W”的小灯泡", m: "额定电压 $2.5\\,\\text{V}$ 小于 $3\\,\\text{V}$，电压表应选 $0$～$3\\,\\text{V}$ 量程。", at: [[1, "额定电压 $2.5\\,\\text{V}$ 小于 $3\\,\\text{V}$，电压表应选“3”接线柱"], [2, "要测额定功率，需让灯泡两端电压从 $2.2\\,\\text{V}$ 升高到 $2.5\\,\\text{V}$"]] },
    { q: "开关右端已接变阻器左下接线柱", src: "题图甲", m: "变阻器已用下方左侧接线柱，接入的是滑片左侧电阻丝，再补连上方任意一个接线柱。", at: [[1, "滑动变阻器左下接线柱已经连了开关"], [2, "滑动变阻器接入的是滑片左侧的电阻丝"]] },
    { q: "表格中列出了“平均电功率”一栏", src: "题干表格", m: "不同电压下灯泡电功率不同，求平均值没有物理意义。", at: [[3, "设计了“平均电功率”一栏"]] },
    { q: "换用定值电阻测得三组 U 和 I 数据", src: "题干表格", m: "电阻不变时，电压变为 2 倍、3 倍，电流也变为 2 倍、3 倍，成正比。", at: [[4, "$\\dfrac{1.0\\,\\text{V}}{0.2\\,\\text{A}}=\\dfrac{2.0\\,\\text{V}}{0.4\\,\\text{A}}=\\dfrac{3.0\\,\\text{V}}{0.6\\,\\text{A}}=5\\,\\Omega$"]] }
  ],
  crux: 2,
  answer: "(1) 灯泡右端接滑动变阻器左上（或右上）接线柱，电压表“3”接线柱接灯泡右端（见图解）；(2) 2.2；左；(3) ①设计了“平均电功率”一栏；②小灯泡灯丝电阻随温度升高而增大（不能控制电阻不变）；当电阻一定时，通过导体的电流与导体两端的电压成正比",
  knowledge: [
    { name: "伏安法测小灯泡电功率", content: "电压表并联在小灯泡两端，滑动变阻器“一上一下”串联在电路中。小灯泡的实际电功率随实际电压变化，不能求平均电功率。" },
    { name: "探究电流与电压的关系", content: "必须用控制变量法保持导体电阻不变（不能用灯丝电阻随温度变化的小灯泡），结论是：当电阻一定时，通过导体的电流与导体两端的电压成正比。" }
  ],
  idea: "先按“主回路串联、电压表并联、变阻器一上一下”补全两根导线；再根据变阻器左下接线柱判断滑片移动方向；最后结合电功率和欧姆定律实验规范分析表格与结论。",
  figures: [{
    svg: figQ25,
    caption: "黑线是原图已有的导线，红线是要补连的两根导线",
    legend: [{ color: "#e11d48", style: "solid", label: "补连导线：①灯泡右端→变阻器左上；②电压表“3”→灯泡右端" }]
  }],
  steps: [
    { title: "第 (1) 问：补全实物电路", work: ["查看题图甲已连导线：电源正极 → 开关 → 滑动变阻器左下接线柱；电源负极 → 电流表“−”；电流表“0.6”分别连着灯泡左端和电压表“−”。", "补线①：滑动变阻器左下接线柱已经连了开关，遵循“一上一下”接法，把灯泡右端接到滑动变阻器上方左（或右）接线柱。", "补线②：小灯泡额定电压 $2.5\\,\\text{V}$ 小于 $3\\,\\text{V}$，电压表应选“3”接线柱，把电压表“3”接线柱接到灯泡右端，使电压表并联在灯泡两端且电流从正接线柱流入。"] },
    { title: "第 (2) 问：电压表读数与滑片移动方向", work: ["图乙电压表选用 $0$～$3\\,\\text{V}$ 量程，每小格 $0.1\\,\\text{V}$，指针在 $2$ 右侧第 $2$ 小格，示数为 $2.2\\,\\text{V}$。", "要测额定功率，需让灯泡两端电压从 $2.2\\,\\text{V}$ 升高到 $2.5\\,\\text{V}$，就需要减小滑动变阻器分得的电压，即减小滑动变阻器接入的阻值。", "因为滑动变阻器接入的是滑片左侧的电阻丝，所以要把滑片向**左**移动。"] },
    { title: "第 (3) 问 ①：指出表格不合理之处", work: ["表格设计不合理的地方是设计了“平均电功率”一栏。"], why: "小灯泡在不同电压下的实际电功率是不同的，把不同电压对应的电功率求平均值没有任何物理意义。" },
    { title: "第 (3) 问 ②：说明理由并归纳结论", work: ["探究电流与电压的关系必须控制电阻不变，而小灯泡灯丝电阻随温度升高而增大，无法控制电阻不变，所以不能用小灯泡做这个实验。", "换用定值电阻后，表中三组数据的比值为 $\\dfrac{1.0\\,\\text{V}}{0.2\\,\\text{A}}=\\dfrac{2.0\\,\\text{V}}{0.4\\,\\text{A}}=\\dfrac{3.0\\,\\text{V}}{0.6\\,\\text{A}}=5\\,\\Omega$，电压变为 $2$ 倍、$3$ 倍时，电流也变为 $2$ 倍、$3$ 倍，因此结论为：当电阻一定时，通过导体的电流与导体两端的电压成正比。"] }
  ],
  scoring: ["参考分法：第 (1) 问补对两根导线 1 分；第 (2) 问每空 1 分，共 2 分；第 (3) 问三空各 1 分，共 3 分。"],
  pitfalls: ["写实验结论时千万不要漏掉前提“当电阻一定时”，也不要把因果说反成“电压与电流成正比”。", "判断滑片往哪边移，一定要回头看原图甲变阻器下面接的是左端还是右端，不能凭感觉背左右。"]
},

"26": {
  keys: [
    { q: "变阻器接入滑片右侧电阻丝", src: "题图甲与题图乙", m: "滑片移到最左端时，右侧接入的电阻丝最长，阻值最大。", at: [[1, "接入电路的都是滑片右侧的电阻丝"]] },
    { q: "发现电压表，电流表示数都为零", m: "两表均为零说明串联主干路开路，且开路点在被测电阻 R 之外。", at: [[2, "两表示数都为零，说明主干路开路且开路位置在电阻 $R$ 之外"]] },
    { q: "图丙电流表接“−”和“0.6”，指针指在 0.4", src: "题图丙", m: "量程为 0～0.6A，第 3 次电流 $I_3=0.4\\,\\text{A}$。", at: [[3, "第 3 次电流为 $0.4\\,\\text{A}$"]] },
    { q: "三次实验的 U 和 I 数据", src: "题干表格", m: "测定值电阻要分别算出三次的阻值，再求平均值减小误差。", at: [[4, "$R_1=\\dfrac{U_1}{I_1}=\\dfrac{1.2\\,\\text{V}}{0.2\\,\\text{A}}=6.0\\,\\Omega$"], [4, "$R_2=\\dfrac{U_2}{I_2}=\\dfrac{1.7\\,\\text{V}}{0.3\\,\\text{A}}\\approx5.67\\,\\Omega$"], [4, "$R_3=\\dfrac{U_3}{I_3}=\\dfrac{2.5\\,\\text{V}}{0.4\\,\\text{A}}=6.25\\,\\Omega$"]] }
  ],
  crux: 2,
  end: [4, "$R=\\dfrac{6.0\\,\\Omega+5.67\\,\\Omega+6.25\\,\\Omega}{3}\\approx5.97\\,\\Omega\\approx6\\,\\Omega$"],
  answer: "(1) 左；(2) BC；(3) 0.4；6（或 6.0 / 5.97）",
  knowledge: [
    { name: "伏安法测未知电阻", content: "由欧姆定律变形公式 $R=\\dfrac{U}{I}$ 算出每次测量的阻值，再求三次阻值的平均值以减小实验误差。" },
    { name: "滑动变阻器的保护作用", content: "闭合开关前，必须把滑动变阻器的滑片移到阻值最大处，防止刚闭合开关时电流过大烧坏元件。" }
  ],
  idea: "先由题图甲、乙确认变阻器接入的是哪一段电阻丝来定保护位置；再根据“两表均为零”定位开路区间；最后读出图丙电流，分别算三次阻值求平均。",
  figures: [{
    svg: figQ26,
    caption: "变阻器接入滑片右侧（左移阻值最大）；电流表或变阻器开路会使两表均无示数",
    legend: [
      { color: "#2563eb", style: "solid", label: "变阻器接入电路的部分（滑片右侧）" },
      { color: "#e11d48", style: "dashed", label: "电流表或变阻器开路时，V 与 A 示数均为 0" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：确定闭合开关前滑片的位置", work: ["对照题图甲和题图乙，滑动变阻器接入电路的都是滑片右侧的电阻丝。", "闭合开关前要把阻值调到最大，需要让滑片右侧的电阻丝最长，因此滑片应移到最**左**端。"] },
    { title: "第 (2) 问：分析两表示数都为零的故障", work: ["电压表并联在电阻 $R$ 两端，两表示数都为零，说明主干路开路且开路位置在电阻 $R$ 之外。", "逐项核对：A 项电压表短路时，电流表仍有较大示数；B 项电流表开路和 C 项滑动变阻器开路都会使干路断开且电压表无法连通电源，两表均无示数；D 项定值电阻开路时，电压表串联进电路测电源电压，示数不为零。所以选 **BC**。"] },
    { title: "第 (3) 问第 1 步：读出第 3 次电流", work: ["图丙电流表接“−”和“0.6”接线柱，量程为 $0$～$0.6\\,\\text{A}$，每小格 $0.02\\,\\text{A}$，指针正对 $0.4$ 刻度线，所以第 3 次电流为 $0.4\\,\\text{A}$。"] },
    { title: "第 (3) 问第 2 步：分别算三次阻值并求平均值", work: ["第 1 次：$R_1=\\dfrac{U_1}{I_1}=\\dfrac{1.2\\,\\text{V}}{0.2\\,\\text{A}}=6.0\\,\\Omega$", "第 2 次：$R_2=\\dfrac{U_2}{I_2}=\\dfrac{1.7\\,\\text{V}}{0.3\\,\\text{A}}\\approx5.67\\,\\Omega$", "第 3 次：$R_3=\\dfrac{U_3}{I_3}=\\dfrac{2.5\\,\\text{V}}{0.4\\,\\text{A}}=6.25\\,\\Omega$", "取三次阻值的平均值：$R=\\dfrac{6.0\\,\\Omega+5.67\\,\\Omega+6.25\\,\\Omega}{3}\\approx5.97\\,\\Omega\\approx6\\,\\Omega$"], why: "伏安法测定值电阻的规范做法是先逐次求电阻，再把三个电阻取平均，不能把电压、电流分别取平均后再相除。" }
  ],
  scoring: ["参考分法：第 (1) 问 1 分；第 (2) 问 1 分（选全 BC 得分）；第 (3) 问两空各 1 分，共 2 分。"],
  pitfalls: ["第 (2) 问是多选性质的填空，电流表开路（B）和滑动变阻器开路（C）都会导致两表无示数，不要漏选。"]
},

"27": {
  keys: [
    { q: "蹄形磁体上 N 下 S，虚线区磁感线竖直向下", src: "题图右上", m: "磁感线沿上下方向，导体棒要左右运动才能切割磁感线。", at: [[1, "虚线区域内磁感线竖直向下"], [1, "必须沿**左右**方向运动"]] },
    { q: "图 2 左 N 右 S，磁感线水平向右", src: "题图 2", m: "水平位置导体上下运动与磁感线垂直，会切割磁感线产生感应电流。", at: [[5, "图 2 中左 N 右 S，磁感线水平向右"], [5, "线圈在**水平**位置时"]] },
    { q: "线圈靠惯性运动时，闭合开关", m: "闭合开关产生感应电流，线圈的机械能很快转化为电能，停得更快。", at: [[5, "闭合开关后，线圈转动切割磁感线产生感应电流，机械能迅速转化为电能"]] },
    { q: "把图 1 中的小灯泡换成", m: "给磁场中的线圈通电才能受力转动，要把小灯泡换成电源。", at: [[6, "把小灯泡换成**电源**"]] }
  ],
  crux: 5,
  answer: "(1) 左右；(2) 电磁感应；发电机；(3) 加快铜棒 ab 切割磁感线的运动速度（或换用磁性更强的磁体 / 用多匝线圈代替单根铜棒）；(4) 改变铜棒 ab 的运动方向（或对调磁体 N、S 极改变磁场方向）；(5) 水平；快；(6) 电源；电流方向；磁场方向",
  knowledge: [
    { name: "电磁感应现象", content: "闭合电路的一部分导体在磁场中做切割磁感线运动时，导体中就会产生感应电流（机械能转化为电能），发电机就是利用电磁感应原理制成的。感应电流方向与导体运动方向和磁场方向有关。" },
    { name: "磁场对通电导体的作用", content: "通电导体在磁场中受到力的作用（电能转化为机械能），电动机就是利用通电导体在磁场中受力的原理制成的。受力方向与电流方向和磁场方向有关。" }
  ],
  idea: "先根据磁感线方向判断怎样运动才算“切割磁感线”；再掌握影响感应电流大小和方向的因素；第 (5) 问结合图 2 截面方向和能量转化判断切割位置与停止快慢。",
  figures: [{
    svg: figQ27,
    caption: "图 2 磁感线水平向右：水平位置导体上下运动垂直切割磁感线，竖直位置平行于磁感线不切割",
    legend: [
      { color: "#e11d48", style: "solid", label: "水平位置：垂直切割磁感线，产生感应电流" },
      { color: "#2563eb", style: "solid", label: "竖直位置：平行于磁感线，不产生感应电流" },
      { color: "#64748b", style: "dashed", label: "磁感线方向（从左 N 极指向右 S 极）" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：判断铜棒 ab 的运动方向", work: ["题图右上显示蹄形磁体上 N 下 S，虚线区域内磁感线竖直向下。", "铜棒 ab 上下运动时与磁感线平行，不切割磁感线；必须沿**左右**方向运动才能切割磁感线，使电流表指针偏转。"] },
    { title: "第 (2) 问：现象名称与实际应用", work: ["闭合电路部分导体切割磁感线产生电流的现象叫**电磁感应**现象。", "电磁感应把机械能转化为电能，利用电磁感应原理制成了**发电机**。"] },
    { title: "第 (3) 问：增大感应电流的措施", work: ["要让电流表指针偏转角度更大，就要增大感应电流，可以加快铜棒 ab 切割磁感线的运动速度，或者换用磁性更强的磁体，也可以用多匝线圈代替单根铜棒。"] },
    { title: "第 (4) 问：改变感应电流方向的措施", work: ["感应电流的方向与导体运动方向和磁场方向有关，只改变其中一个就能让指针反向偏转，例如改变铜棒 ab 的运动方向（或对调磁体 N、S 极改变磁场方向）。"], why: "注意只能改变其中一个因素；如果两个同时改变，感应电流方向反而不变。" },
    { title: "第 (5) 问：图 2 切割位置与线圈停止快慢", work: ["图 2 中左 N 右 S，磁感线水平向右。线圈在竖直位置时，上下两边分别向右、向左运动，与磁感线平行，不切割磁感线；线圈在**水平**位置时，左右两边分别向上、向下运动，垂直切割磁感线，会产生感应电流。", "线圈靠惯性运动时，若开关断开，没有感应电流，机械能只因摩擦慢慢减少；闭合开关后，线圈转动切割磁感线产生感应电流，机械能迅速转化为电能（小灯泡发光耗能），机械能消耗更快，因此线圈停止运动得**快**。"] },
    { title: "第 (6) 问：改装为电动机与受力方向因素", work: ["电动机需要消耗电能，所以把小灯泡换成**电源**给线圈通电，就变成了电动机模型。", "通电线圈在磁场中受到力的方向与**电流方向**和**磁场方向**有关。"] }
  ],
  scoring: ["参考分法：本题共 10 空，每空 1 分，共 10 分。第 (3)、(4) 问写出任意一条科学合理的措施即得 1 分；第 (6) 问后两空顺序可互换。"],
  pitfalls: ["第 (5) 问容易误以为“竖直位置看起来像在拦着磁感线”就选竖直位置，判断切不切割要看导体的**运动方向**（箭头方向）和磁感线是不是相交，不要看线圈平面方向。", "第 (5) 问第二空容易误选“慢”。闭合开关产生电流要消耗线圈的机械能，能量掉得越快，停得就越快。"]
}

} };
})();
