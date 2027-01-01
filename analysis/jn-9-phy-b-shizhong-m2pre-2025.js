/* 2025年4月济南市市中区九年级中考二模前测物理真题卷 · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 14}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const sub = (a, b) => `${a}<tspan font-size="10.5" dy="3.5" font-style="normal">${b}</tspan>`;
const subCont = (a, b, rest) => `${a}<tspan font-size="10.5" dy="3.5" font-style="normal">${b}</tspan><tspan dy="-3.5" font-style="normal">${rest}</tspan>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const arrow = (x1, y1, x2, y2, c, w) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w || 2.4}" stroke-linecap="round"/>${head(x2, y2, d, c)}`; };
const dim = (x1, y1, x2, y2, c) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.8"/>${head(x2, y2, d, c, 0.78)}${head(x1, y1, d + 180, c, 0.78)}`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r) => { const k = r * 0.7; return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.8"/><line x1="${(cx - k).toFixed(1)}" y1="${(cy - k).toFixed(1)}" x2="${(cx + k).toFixed(1)}" y2="${(cy + k).toFixed(1)}" stroke="${INK}" stroke-width="1.6"/><line x1="${(cx - k).toFixed(1)}" y1="${(cy + k).toFixed(1)}" x2="${(cx + k).toFixed(1)}" y2="${(cy - k).toFixed(1)}" stroke="${INK}" stroke-width="1.6"/>`; };
const swOpen = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 28}" y2="${y - 14}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 2.8, c || INK)}${dot(x + 30, y, 2.8, c || INK)}`;
const swClosed = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 30}" y2="${y}" stroke="${c || INK}" stroke-width="2.4" stroke-linecap="round"/>${dot(x, y, 2.8, c || INK)}${dot(x + 30, y, 2.8, c || INK)}`;

/* 第 5 题：杆秤 a、b 同时左移扩大量程对照图 */
const figSteelyard = svg(440, 248,
  `<g stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"><line x1="118" y1="62" x2="118" y2="122"/><line x1="118" y1="154" x2="118" y2="178"/><line x1="168" y1="62" x2="168" y2="178"/><line x1="406" y1="24" x2="406" y2="180"/></g>` +
  /* 上图：原杆秤 */
  `<rect x="74" y="58" width="342" height="6" rx="3" fill="#f1f5f9" stroke="${INK}" stroke-width="1.8"/>` +
  `<ellipse cx="168" cy="46" rx="4.5" ry="12" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  `<polygon points="164,58 172,58 168,64" fill="${INK}"/><polygon points="114,58 122,58 118,64" fill="${INK}"/>` +
  `<g ${W}><line x1="118" y1="64" x2="118" y2="90"/><polygon points="118,90 102,104 134,104"/><rect x="102" y="104" width="32" height="16" fill="#fff"/><line x1="406" y1="64" x2="406" y2="92"/><rect x="396" y="92" width="20" height="20" fill="${INK}"/></g>` +
  `${dim(119, 25, 167, 25, BLUE)}${dim(169, 25, 405, 25, RED)}` +
  `${tx(16, 66, "原杆秤", INK, 14)}${it(104, 80, "a", INK, 15)}${it(176, 80, "b", INK, 15)}${tx(374, 107, "秤砣", INK, 13, "end")}` +
  `${it(143, 16, sub("l", "ab"), BLUE, 14, "middle")}${tx(288, 16, "最大动力臂", RED, 13, "middle")}` +
  /* 下图：a、b 同时左移等长距离 */
  `<rect x="74" y="178" width="342" height="6" rx="3" fill="#f1f5f9" stroke="${INK}" stroke-width="1.8"/>` +
  `<ellipse cx="136" cy="166" rx="4.5" ry="12" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  `<polygon points="132,178 140,178 136,184" fill="${INK}"/><polygon points="82,178 90,178 86,184" fill="${INK}"/>` +
  `<g ${W}><line x1="86" y1="184" x2="86" y2="208"/><polygon points="86,208 70,222 102,222"/><rect x="70" y="222" width="32" height="16" fill="#fff"/><line x1="406" y1="184" x2="406" y2="212"/><rect x="396" y="212" width="20" height="20" fill="${INK}"/></g>` +
  `${dim(87, 145, 135, 145, BLUE)}${dim(137, 145, 405, 145, RED)}` +
  `${tx(16, 186, "左移后", INK, 14)}${it(72, 200, "a'", INK, 15)}${it(144, 200, "b'", INK, 15)}${tx(374, 227, "秤砣", INK, 13, "end")}` +
  `${tx(111, 136, "不变", BLUE, 13, "middle")}${tx(272, 136, "最大动力臂变大", RED, 13, "middle")}`
);

/* 第 7 题：电路短路与并联对照图 */
const figCircuit7 = svg(460, 226,
  /* 左图：闭合 S1 S2 S3 电源短路 */
  `<g ${W}><path d="M32,38 V176 H112 M124,176 H204 V38 H172 M146,38 H92 M62,38 H32 M32,108 H66 M92,108 H152 M182,108 H204 M118,38 V58 M118,88 V108"/></g>` +
  `<line x1="112" y1="167" x2="112" y2="185" stroke="${INK}" stroke-width="3.2"/><line x1="124" y1="158" x2="124" y2="194" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M124,176 H204 V108 H118 V38 H32 V176 H112" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linejoin="round"/>` +
  `${dot(62, 38, 2.6, RED)}${dot(92, 38, 2.6, RED)}${dot(118, 58, 2.6, RED)}${dot(118, 88, 2.6, RED)}${dot(152, 108, 2.6, RED)}${dot(182, 108, 2.6, RED)}` +
  `${head(168, 176, 0, RED, 0.85)}${head(204, 142, -90, RED, 0.85)}${head(163, 108, 180, RED, 0.85)}${head(118, 70, -90, RED, 0.85)}${head(73, 38, 180, RED, 0.85)}${head(32, 142, 90, RED, 0.85)}` +
  `${lamp(159, 38, 13)}${lamp(79, 108, 13)}${dot(118, 38, 3)}${dot(118, 108, 3)}${dot(32, 108, 3)}${dot(204, 108, 3)}` +
  `${tx(77, 26, "S₁", INK, 13, "middle")}${tx(104, 77, "S₂", INK, 13, "end")}${tx(167, 126, "S₃", INK, 13, "middle")}${tx(159, 68, "L₁", INK, 13, "middle")}${tx(79, 138, "L₂", INK, 13, "middle")}` +
  `${tx(134, 166, "+", INK, 13)}${tx(100, 166, "−", INK, 13)}${tx(118, 214, "全闭合：电源短路", RED, 14, "middle")}` +
  /* 右图：只闭合 S1 S3 两灯并联 */
  `<g ${W}><path d="M256,38 V176 H336 M348,176 H428 V38 H396 M370,38 H316 M286,38 H256 M256,108 H290 M316,108 H376 M406,108 H428 M342,38 V58 M342,88 V108"/></g>` +
  `<line x1="336" y1="167" x2="336" y2="185" stroke="${INK}" stroke-width="3.2"/><line x1="348" y1="158" x2="348" y2="194" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M428,108 V38 H256 V108" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>` +
  `<path d="M428,108 H256" fill="none" stroke="${BLUE}" stroke-width="2.4"/>` +
  `${dot(286, 38, 2.6, RED)}${dot(316, 38, 2.6, RED)}${dot(376, 108, 2.6, BLUE)}${dot(406, 108, 2.6, BLUE)}` +
  `${head(392, 176, 0, INK, 0.85)}${head(428, 142, -90, INK, 0.85)}${head(256, 142, 90, INK, 0.85)}${head(296, 176, 0, INK, 0.85)}` +
  `${head(408, 38, 180, RED, 0.85)}${head(297, 38, 180, RED, 0.85)}${head(387, 108, 180, BLUE, 0.85)}${head(324, 108, 180, BLUE, 0.85)}` +
  `<line x1="342" y1="58" x2="354" y2="85" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${dot(342, 58, 2.5)}${dot(342, 88, 2.5)}` +
  `${lamp(383, 38, 13)}${lamp(303, 108, 13)}${dot(342, 38, 3)}${dot(342, 108, 3)}${dot(256, 108, 3)}${dot(428, 108, 3)}` +
  `${tx(301, 26, "S₁", INK, 13, "middle")}${tx(328, 77, "S₂", INK, 13, "end")}${tx(391, 126, "S₃", INK, 13, "middle")}${tx(383, 68, "L₁", INK, 13, "middle")}${tx(303, 138, "L₂", INK, 13, "middle")}` +
  `${tx(358, 166, "+", INK, 13)}${tx(324, 166, "−", INK, 13)}${tx(342, 214, "只闭合 S₁、S₃：并联", INK, 14, "middle")}`
);

/* 第 8 题：规范家庭电路图（对应正确选项 B） */
const figHomeCircuit = svg(420, 224,
  /* 三条进户线 */
  `<line x1="20" y1="28" x2="346" y2="28" stroke="${RED}" stroke-width="2.2"/>` +
  `<line x1="20" y1="56" x2="346" y2="56" stroke="${BLUE}" stroke-width="2.2"/>` +
  `<line x1="20" y1="84" x2="338" y2="84" stroke="${GREEN}" stroke-width="2.2"/>` +
  `<g stroke="${GREEN}" stroke-width="1.8" fill="none"><line x1="338" y1="84" x2="338" y2="96"/><line x1="328" y1="96" x2="348" y2="96"/><line x1="331" y1="101" x2="345" y2="101"/><line x1="334" y1="106" x2="342" y2="106"/></g>` +
  `${tx(354, 33, "火线", RED, 14)}${tx(354, 61, "零线", BLUE, 14)}${tx(354, 89, "地线", GREEN, 14)}` +
  /* 三孔插座连线与本体 */
  `<polyline points="52,56 52,162 66,162" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  `<line x1="100" y1="84" x2="100" y2="142" stroke="${GREEN}" stroke-width="2"/>` +
  `<polyline points="148,28 148,162 134,162" fill="none" stroke="${RED}" stroke-width="2"/>` +
  `${dot(52, 56, 3.2, BLUE)}${dot(100, 84, 3.2, GREEN)}${dot(148, 28, 3.2, RED)}` +
  `<rect x="66" y="142" width="68" height="40" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="97.5" y="148" width="5" height="10" fill="${INK}"/>` +
  `<line x1="80" y1="164" x2="86" y2="174" stroke="${INK}" stroke-width="2.6"/><line x1="120" y1="164" x2="114" y2="174" stroke="${INK}" stroke-width="2.6"/>` +
  `${tx(52, 206, "左零", BLUE, 13, "middle")}${tx(100, 206, "上地", GREEN, 13, "middle")}${tx(148, 206, "右火", RED, 13, "middle")}` +
  /* 开关盒外框（先画外框，再把红线连到开关两个触点） */
  `<rect x="276" y="144" width="48" height="34" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  /* 螺口灯泡与开关连线 */
  `<line x1="216" y1="56" x2="216" y2="144" stroke="${BLUE}" stroke-width="2"/>${dot(216, 56, 3.2, BLUE)}` +
  `<polyline points="228,136 228,118 285,118 285,162" fill="none" stroke="${RED}" stroke-width="2"/>` +
  `<line x1="315" y1="28" x2="315" y2="162" stroke="${RED}" stroke-width="2"/>${dot(315, 28, 3.2, RED)}` +
  `${swOpen(285, 162, RED)}` +
  /* 螺口灯泡轮廓（顶部金属点 + 侧面螺纹螺旋套） */
  `<rect x="216" y="138" width="24" height="11" fill="#e2e8f0" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="216" y1="141.5" x2="240" y2="141.5" stroke="${INK}" stroke-width="1"/><line x1="216" y1="145" x2="240" y2="145" stroke="${INK}" stroke-width="1"/>` +
  `<circle cx="228" cy="136" r="2.8" fill="${INK}"/>` +
  `<circle cx="228" cy="167" r="18" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M222,149 V163 Q228,169 234,163 V149" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
  `${tx(222, 206, "螺旋套接零线", BLUE, 13, "middle")}${tx(312, 206, "开关控火线", RED, 13, "middle")}`
);

/* 第 14 题：实物图转等效并联电路图（右端正极，与原图电表接线柱极性及电流追踪方向一致） */
const figEq14 = svg(440, 238,
  `<g ${W}><path d="M62,36 V196 H120 M132,196 H188 M218,196 H276 M308,196 H378 V36 H236 M204,36 H62 M62,92 H144 M172,92 H262 M294,92 H378 M62,146 H206 M234,146 H378"/></g>` +
  `<line x1="120" y1="187" x2="120" y2="205" stroke="${INK}" stroke-width="3.6"/><line x1="132" y1="180" x2="132" y2="212" stroke="${INK}" stroke-width="1.8"/>` +
  `${swClosed(188, 196, INK)}${lamp(158, 92, 14)}${lamp(220, 146, 14)}` +
  `<circle cx="220" cy="36" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/><circle cx="278" cy="92" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/><circle cx="292" cy="196" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${dot(62, 92)}${dot(378, 92)}${dot(62, 146)}${dot(378, 146)}` +
  `${head(104, 92, 180, RED, 0.95)}${head(104, 146, 180, BLUE, 0.95)}${head(348, 196, 0, RED, 0.95)}` +
  `${tx(220, 41, "V", INK, 16, "middle")}${tx(278, 97, "A", INK, 16, "middle")}${tx(292, 201, "A", INK, 16, "middle")}` +
  `${tx(244, 30, "丙（3 V）", INK, 13)}${tx(278, 69, "乙（1 A）", RED, 13, "middle")}${tx(292, 228, "甲（1.25 A）", RED, 13, "middle")}` +
  `${tx(158, 69, "L₁", INK, 15, "middle")}${tx(220, 124, "L₂", INK, 15, "middle")}${tx(203, 218, "S", INK, 14, "middle")}` +
  `${it(106, 80, subCont("I", "1", " = 1 A"), RED, 13, "middle")}${it(114, 134, subCont("I", "2", " = 0.25 A"), BLUE, 13, "middle")}` +
  `${tx(110, 180, "−", INK, 13)}${tx(140, 180, "+", INK, 13)}`
);

/* 第 15 题：冰块沉煤油熔化前后对照图 */
const figIceMelt = svg(452, 232,
  /* 左图：熔化前 */
  `<rect x="44" y="42" width="118" height="126" fill="#f1f5f9"/>` +
  `<rect x="80" y="114" width="46" height="54" fill="#dbeafe" stroke="${BLUE}" stroke-width="1.8"/>` +
  `<polyline points="44,32 44,168 162,168 162,32" ${W}/><line x1="44" y1="42" x2="162" y2="42" stroke="${INK}" stroke-width="1.6"/>` +
  `${tx(103, 82, "煤油", INK, 14, "middle")}${tx(103, 146, "冰块", BLUE, 14, "middle")}` +
  `${tx(103, 192, "熔化前（冰沉底）", INK, 13, "middle")}` +
  `<text x="103" y="214" font-family="Times New Roman, serif" font-size="13" fill="${INK}" text-anchor="middle"><tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">1</tspan><tspan dy="-3"> = </tspan><tspan font-style="italic">G</tspan><tspan font-size="9.5" dy="3">剩油</tspan><tspan dy="-3"> + </tspan><tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">浮</tspan></text>` +
  /* 中间过程箭头 */
  `${arrow(176, 102, 230, 102, GRAY, 2)}${tx(203, 92, "完全熔化", GRAY, 13, "middle")}` +
  /* 右图：熔化后 */
  `<rect x="246" y="58" width="118" height="68" fill="#f1f5f9"/>` +
  `<rect x="246" y="126" width="118" height="42" fill="#dbeafe"/>` +
  `<line x1="162" y1="42" x2="386" y2="42" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  `<polyline points="246,32 246,168 364,168 364,32" ${W}/><line x1="246" y1="58" x2="364" y2="58" stroke="${INK}" stroke-width="1.6"/><line x1="246" y1="126" x2="364" y2="126" stroke="${BLUE}" stroke-width="1.5"/>` +
  `${arrow(376, 43, 376, 58, RED, 2)}${tx(384, 56, "液面下降", RED, 13)}` +
  `${tx(305, 96, "煤油", INK, 14, "middle")}${tx(305, 152, "水（体积变小）", BLUE, 13, "middle")}` +
  `${tx(305, 192, "熔化后（全为液体）", INK, 13, "middle")}` +
  `<text x="305" y="214" font-family="Times New Roman, serif" font-size="13" fill="${RED}" text-anchor="middle"><tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">2</tspan><tspan dy="-3"> = </tspan><tspan font-style="italic">G</tspan><tspan font-size="9.5" dy="3">剩油</tspan><tspan dy="-3"> + </tspan><tspan font-style="italic">G</tspan><tspan font-size="9.5" dy="3">冰</tspan><tspan dy="-3"> &gt; </tspan><tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">1</tspan></text>`
);

/* 第 20 题：斜面烧杯中悬浮小球的受力示意图 */
const figQ20 = svg(360, 224,
  `<polygon points="34,76 34,200 318,200" fill="#f8fafc" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` +
  `<polygon points="122,76 198,76 170,139 107,111" fill="#dbeafe"/>` +
  `<line x1="122" y1="76" x2="198" y2="76" stroke="${INK}" stroke-width="1.6"/>` +
  `<polyline points="134,36 139,43 107,111 170,139 202,70" ${W}/>` +
  `<line x1="154" y1="18" x2="154" y2="200" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  `<polyline points="154,67 163,67 163,76" fill="none" stroke="${GRAY}" stroke-width="1.2"/>` +
  `<circle cx="154" cy="108" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${arrow(154, 108, 154, 34, BLUE, 2.4)}${arrow(154, 108, 154, 182, RED, 2.4)}${dot(154, 108, 3.2, INK)}` +
  `${it(132, 113, "O", INK, 15, "end")}` +
  `${it(168, 42, subCont("F", "浮", " = 10 N"), BLUE, 15)}` +
  `${it(168, 182, 'G<tspan font-style="normal"> = 10 N</tspan>', RED, 15)}`
);

/* 第 21 题：单轮电动平衡车内部电路设计图 */
const figQ21 = svg(440, 224,
  `<rect x="14" y="10" width="412" height="204" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="7 5"/>` +
  `<g ${W}><path d="M168,176 H66 V54 H206 M234,54 H374 V176 H284 M254,176 H180"/></g>` +
  `<path d="M66,116 H144 M174,116 H253 M287,116 H374" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` +
  `<line x1="168" y1="160" x2="168" y2="192" stroke="${INK}" stroke-width="1.8"/><line x1="180" y1="168" x2="180" y2="184" stroke="${INK}" stroke-width="3.8"/>` +
  `${swOpen(254, 176, RED)}${swOpen(144, 116, BLUE)}` +
  `${lamp(220, 54, 14)}` +
  `<circle cx="270" cy="116" r="17" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  `${tx(270, 122, "M", BLUE, 17, "middle")}` +
  `${dot(66, 116)}${dot(374, 116)}` +
  `${tx(220, 32, "指示灯", INK, 14, "middle")}${tx(159, 140, "S₂", BLUE, 15, "middle")}${tx(270, 151, "电动机", BLUE, 13, "middle")}` +
  `${tx(269, 200, "S₁", RED, 15, "middle")}${tx(174, 204, "电源", INK, 14, "middle")}`
);

/* 第 22 题：货车完全通过大桥与完全在桥上行驶路程对照图 */
const figTruckBridge = svg(440, 224,
  /* 上图：完全通过 */
  `<rect x="128" y="70" width="180" height="8" fill="#e2e8f0" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="92" y="50" width="36" height="20" fill="#fff" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
  `<rect x="308" y="50" width="36" height="20" fill="#dbeafe" stroke="${INK}" stroke-width="1.8"/>` +
  `<g stroke="${GRAY}" stroke-width="1.1" stroke-dasharray="4 3"><line x1="128" y1="26" x2="128" y2="70"/><line x1="344" y1="26" x2="344" y2="50"/></g>` +
  `${dim(129, 32, 343, 32, RED)}` +
  `${tx(14, 64, "(1) 完全通过", INK, 13)}${it(236, 22, subCont("s", "1", " = l₂ + l₁ = 120 m"), RED, 14, "middle")}` +
  `${tx(218, 96, "大桥 l₂ = 100 m", INK, 13, "middle")}${tx(360, 65, "车 l₁=20 m", INK, 12)}` +
  /* 下图：完全在桥上 */
  `<rect x="128" y="176" width="180" height="8" fill="#e2e8f0" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="128" y="156" width="36" height="20" fill="#fff" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
  `<rect x="272" y="156" width="36" height="20" fill="#dbeafe" stroke="${INK}" stroke-width="1.8"/>` +
  `<g stroke="${GRAY}" stroke-width="1.1" stroke-dasharray="4 3"><line x1="164" y1="132" x2="164" y2="156"/><line x1="308" y1="132" x2="308" y2="156"/></g>` +
  `${dim(165, 138, 307, 138, BLUE)}` +
  `${tx(14, 170, "(2) 完全在桥上", INK, 13)}${it(236, 128, subCont("s", "2", " = l₂ − l₁ = 80 m"), BLUE, 14, "middle")}` +
  `${tx(218, 202, "大桥 l₂ = 100 m", INK, 13, "middle")}`
);

/* 第 23 题：受控电路并联等效图与 I-t 图像分段标注 */
const figQ23 = svg(460, 226,
  /* 左：受控电路等效并联图 */
  `<g ${W}><path d="M26,90 V38 H168 V66 M26,122 V176 H168 V156 M92,38 V66 M92,126 V176 M168,126 V132"/></g>` +
  `<circle cx="26" cy="93" r="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="26" cy="119" r="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `${tx(26, 111, "220V", INK, 12, "middle")}` +
  `<rect x="72" y="66" width="40" height="60" fill="#dbeafe" stroke="${BLUE}" stroke-width="1.8"/>` +
  `${tx(92, 92, "喷淋", BLUE, 13, "middle")}${tx(92, 112, "1 A", BLUE, 13, "middle")}` +
  `<rect x="148" y="66" width="40" height="60" fill="#ffe4e6" stroke="${RED}" stroke-width="1.8"/>` +
  `${tx(168, 92, "注水", RED, 13, "middle")}${tx(168, 112, "1 A", RED, 13, "middle")}` +
  `<line x1="168" y1="132" x2="180" y2="154" stroke="${RED}" stroke-width="2"/>${dot(168, 132, 2.8, RED)}${dot(168, 156, 2.8, RED)}` +
  `${tx(186, 148, "触点", RED, 12)}${dot(92, 38)}${dot(92, 176)}` +
  `${tx(108, 206, "受控电路等效并联", INK, 13, "middle")}` +
  /* 右：I-t 图像 */
  `<g ${W}><path d="M238,176 V28 M238,176 H442"/></g>${head(238, 22, -90, INK, 0.85)}${head(448, 176, 0, INK, 0.85)}` +
  `<g stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 3"><line x1="374" y1="64" x2="374" y2="176"/><line x1="408" y1="120" x2="408" y2="176"/><line x1="238" y1="120" x2="374" y2="120"/></g>` +
  `<line x1="238" y1="64" x2="374" y2="64" stroke="${RED}" stroke-width="2.6"/><line x1="374" y1="120" x2="408" y2="120" stroke="${BLUE}" stroke-width="2.6"/>` +
  `${it(248, 32, 'I<tspan font-style="normal">/A</tspan>', INK, 13)}${it(444, 194, 't<tspan font-style="normal">/s</tspan>', INK, 13, "middle")}` +
  `${tx(230, 69, "2", RED, 13, "end")}${tx(230, 125, "1", BLUE, 13, "end")}${tx(238, 194, "0", INK, 11.5, "middle")}${tx(374, 194, "400", RED, 11.5, "middle")}${tx(408, 194, "500", BLUE, 11.5, "middle")}` +
  `${tx(306, 54, "喷淋+注水", RED, 12, "middle")}${tx(399, 108, "仅喷淋", BLUE, 12, "middle")}` +
  `${tx(340, 214, "注水只工作 400 s", INK, 13, "middle")}`
);

/* 第 24 题：圆柱体刚好浮起与停止注水两状态受力分析图 */
const figQ24 = svg(440, 234,
  /* 左：刚好浮起（上下两力严格等长 54px，均在缸内） */
  `<rect x="18" y="106" width="174" height="80" fill="#dbeafe"/>` +
  `<polyline points="18,46 18,186 192,186 192,46" ${W}/><line x1="18" y1="106" x2="192" y2="106" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="64" y="72" width="36" height="104" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${arrow(82, 124, 82, 70, BLUE, 2.4)}${arrow(82, 124, 82, 178, RED, 2.4)}${dot(82, 124, 3.2)}` +
  `${it(108, 74, subCont("F", "浮1", " = 12 N"), BLUE, 13)}${it(108, 174, 'G<tspan font-style="normal"> = 12 N</tspan>', RED, 13)}` +
  `<text x="105" y="214" font-family="Times New Roman, serif" font-size="13" fill="${INK}" text-anchor="middle">(2) 刚好浮起：<tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">浮1</tspan><tspan dy="-3"> = </tspan><tspan font-style="italic">G</tspan></text>` +
  /* 右：停止注水（三力严格按 2.5px/N 比例：32N→80px，12N→30px，20N→50px） */
  `<rect x="234" y="64" width="188" height="122" fill="#dbeafe"/>` +
  `<polyline points="234,46 234,186 422,186 422,46" ${W}/><line x1="234" y1="64" x2="422" y2="64" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="312" y="20" width="16" height="44" fill="#e2e8f0" stroke="${INK}" stroke-width="1.6"/>${tx(304, 38, "传感器 P", INK, 12, "end")}` +
  `<rect x="302" y="64" width="36" height="104" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${arrow(320, 116, 320, 36, BLUE, 2.4)}${arrow(315, 116, 315, 146, RED, 2.2)}${arrow(325, 116, 325, 166, RED, 2.2)}${dot(320, 116, 3.2)}` +
  `${it(334, 42, subCont("F", "浮2", " = 32 N"), BLUE, 13)}${it(296, 152, 'G<tspan font-style="normal"> = 12 N</tspan>', RED, 12, "end")}${it(344, 166, subCont("F", "压", " = 20 N"), RED, 12)}` +
  `<text x="328" y="214" font-family="Times New Roman, serif" font-size="13" fill="${INK}" text-anchor="middle">(3) 停止注水：<tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">浮2</tspan><tspan dy="-3"> = </tspan><tspan font-style="italic">G</tspan> + <tspan font-style="italic">F</tspan><tspan font-size="9.5" dy="3">压</tspan></text>`
);

/* 第 25 题：蜡烛变短像上移 & 加近视镜蜡烛左移精确薄透镜光路图 */
const figQ25 = svg(460, 220,
  /* 左：蜡烛变短（严格过光心 (114, 112)，u=80 > v=72） */
  `<line x1="18" y1="112" x2="204" y2="112" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  `<path d="M114,58 Q124,112 114,166 Q104,112 114,58 Z" fill="#dbeafe" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="186" y1="46" x2="186" y2="176" stroke="${INK}" stroke-width="2.4"/>` +
  `<line x1="34" y1="142" x2="186" y2="85" stroke="${RED}" stroke-width="2"/>` +
  `${head(80.4, 124.6, -20.6, RED, 0.8)}${head(155.8, 96.3, -20.6, RED, 0.8)}` +
  `${dot(34, 112, 3, GRAY)}${dot(186, 112, 3, GRAY)}${dot(34, 142, 4, BLUE)}${dot(186, 85, 4, RED)}` +
  `${arrow(34, 117, 34, 136, BLUE, 1.8)}${arrow(186, 107, 186, 91, RED, 1.8)}` +
  `${tx(34, 164, "烛焰下移", BLUE, 12, "middle")}${tx(186, 38, "光屏", INK, 12, "middle")}${tx(174, 72, "像上移", RED, 12, "end")}` +
  `${tx(110, 200, "(3) 过光心光线不变：透镜下移", INK, 13, "middle")}` +
  /* 右：加近视镜（凹透镜精确发散光路，带光线方向箭头） */
  `<line x1="238" y1="112" x2="448" y2="112" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  `<path d="M312,68 Q318,112 312,156 H324 Q318,112 324,68 Z" fill="#f1f5f9" stroke="${INK}" stroke-width="1.5"/>` +
  `<path d="M346,58 Q356,112 346,166 Q336,112 346,58 Z" fill="#dbeafe" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="412" y1="46" x2="412" y2="176" stroke="${INK}" stroke-width="2.4"/>` +
  /* 原位置加凹透镜后向外发散、推迟会聚到光屏后方（灰虚线） */
  `<polyline points="286,112 318,96 346,75.1 432.3,112" fill="none" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="5 4"/>` +
  `<polyline points="286,112 318,128 346,148.9 432.3,112" fill="none" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="5 4"/>` +
  `${head(393.4, 95.4, 23.2, GRAY, 0.72)}${dot(432.3, 112, 3.5, GRAY)}` +
  /* 蜡烛左移后经凹透镜发散、再经凸透镜重新会聚到光屏（蓝线+红像点） */
  `<polyline points="255,112 318,98 346,85.8 412,112" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  `<polyline points="255,112 318,126 346,138.3 412,112" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  `${head(289.6, 104.3, -12.5, BLUE, 0.72)}${head(289.6, 119.7, 12.5, BLUE, 0.72)}${head(379, 98.9, 21.7, BLUE, 0.72)}${head(379, 125.1, -21.7, BLUE, 0.72)}` +
  `${dot(286, 112, 3, GRAY)}${dot(255, 112, 4, BLUE)}${dot(412, 112, 4, RED)}` +
  `${arrow(284, 82, 257, 82, BLUE, 1.8)}` +
  `${tx(270, 72, "蜡烛左移", BLUE, 12, "middle")}${tx(314, 52, "凹透镜", INK, 12, "middle")}${tx(412, 38, "光屏", INK, 12, "middle")}` +
  `${tx(346, 200, "(4) 物远像近：像前移回光屏", INK, 13, "middle")}`
);

/* 第 26 题：伏安法测镍铬合金丝实物连线完整图 */
const figQ26 = svg(440, 248,
  /* 电压表 V（上中，标注位于接线柱上方，导线向下引出绝不压字） */
  `<rect x="134" y="18" width="68" height="52" rx="4" fill="#f8fafc" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="142" y="23" width="52" height="20" fill="#fff" stroke="${INK}" stroke-width="1.2"/>${tx(168, 38, "V", INK, 14, "middle")}` +
  `${tx(146, 55, "−", INK, 10.5, "middle")}${tx(168, 55, "3", INK, 10.5, "middle")}${tx(190, 55, "15", INK, 10.5, "middle")}` +
  `${dot(146, 65, 3.2)}${dot(168, 65, 3.2)}<circle cx="190" cy="65" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` +
  /* 电流表 A（左，标注位于接线柱上方） */
  `<rect x="22" y="98" width="68" height="52" rx="4" fill="#f8fafc" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="30" y="103" width="52" height="20" fill="#fff" stroke="${INK}" stroke-width="1.2"/>${tx(56, 118, "A", INK, 14, "middle")}` +
  `${tx(34, 135, "−", INK, 10.5, "middle")}${tx(56, 135, "0.6", INK, 10.5, "middle")}${tx(78, 135, "3", INK, 10.5, "middle")}` +
  `${dot(34, 145, 3.2)}${dot(56, 145, 3.2)}<circle cx="78" cy="145" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` +
  /* 镍铬合金丝（中） */
  `<rect x="124" y="132" width="84" height="18" rx="3" fill="#f1f5f9" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="146" y="136" width="40" height="10" rx="2" fill="#cbd5e1" stroke="${INK}" stroke-width="1.3"/>` +
  `${dot(134, 141, 3.4)}${dot(198, 141, 3.4)}${tx(166, 168, "镍铬合金丝", INK, 13, "middle")}` +
  /* 滑动变阻器（右） */
  `<rect x="274" y="72" width="128" height="7" fill="#e2e8f0" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="292" y="88" width="92" height="26" rx="3" fill="#f8fafc" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="292" y="88" width="46" height="26" rx="2" fill="#dbeafe" stroke="${BLUE}" stroke-width="1.8"/>` +
  `<rect x="330" y="64" width="16" height="10" rx="2" fill="${INK}"/><line x1="338" y1="74" x2="338" y2="88" stroke="${INK}" stroke-width="2.4"/>` +
  `${dot(280, 75, 3.4)}${dot(396, 75, 3.4)}${dot(304, 114, 3.8, RED)}${dot(372, 114, 3.4)}` +
  `${tx(338, 56, "滑片 P", INK, 12, "middle")}${tx(315, 105, "接入段", BLUE, 11, "middle")}` +
  /* 电源（下中） */
  `<rect x="124" y="198" width="84" height="22" rx="3" fill="#f8fafc" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="166" y1="198" x2="166" y2="220" stroke="${INK}" stroke-width="1.4"/>` +
  `${dot(132, 209, 3.4)}${dot(200, 209, 3.4)}${tx(132, 192, "+", INK, 13, "middle")}${tx(200, 192, "−", INK, 13, "middle")}${tx(166, 236, "电源", INK, 13, "middle")}` +
  /* 开关 S（下右） */
  `<rect x="266" y="200" width="58" height="18" rx="3" fill="#f8fafc" stroke="${INK}" stroke-width="1.6"/>` +
  `${swOpen(280, 209, INK)}${tx(295, 236, "开关 S", INK, 13, "middle")}` +
  /* 原有 6 根黑导线 */
  `<g fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round">` +
  `<path d="M132,209 C80,214 56,192 56,145"/>` +
  `<path d="M34,145 C8,126 14,76 70,82 C104,86 116,120 134,141"/>` +
  `<path d="M168,65 C162,92 146,116 134,141"/>` +
  `<path d="M146,65 C140,80 120,80 116,50 C112,8 144,4 186,6 C228,8 224,96 198,141"/>` +
  `<path d="M200,209 C228,216 256,216 280,209"/>` +
  `<path d="M310,209 C394,208 422,126 396,75"/>` +
  `</g>` +
  /* 补连红线：镍铬合金丝右端 -> 变阻器左下接线柱 */
  `<path d="M198,141 C248,152 296,144 304,114" fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round"/>` +
  `${dot(198, 141, 3.8, RED)}${dot(304, 114, 3.8, RED)}` +
  `${tx(320, 156, "补连导线（接左下）", RED, 12.5, "middle")}`
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-b-shizhong-m2pre-2025"] = { q: {

"1": {
  keys: [
    { q: "合着鼓点", m: "敲击鼓面时，发声体是鼓面，不是鼓槌。", at: [["A", "鼓声是由**鼓面**振动产生的"]] },
    { q: "说法错误的是", m: "要找说错的那一项，其余三项都是正确的。", at: [["idea", "本题要选说错的一项"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "声音的产生与传播", content: "一切正在发声的物体都在振动；声音的传播需要介质（固体、液体、气体），真空不能传声。" },
    { name: "声音的三特性", content: "响度是声音的大小，由发声体的振幅（振动幅度）决定；音色是声音的品质，由发声体的材料和结构决定，用来分辨不同发声体。" }
  ],
  idea: "本题要选说错的一项，逐项检查发声体、音色、响度和传播介质四个声学概念。",
  options: [
    { key: "A", correct: false, reason: "选项说鼓声由鼓槌振动产生。实际上敲鼓时鼓面剧烈振动发声，鼓声是由**鼓面**振动产生的。" },
    { key: "B", correct: true, reason: "选项说通过音色分辨鼓声和号子声。不同发声体的材料和结构不同，音色不同，因此能凭音色区分。" },
    { key: "C", correct: true, reason: "选项说打鼓的力越大响度越大。用力越大，鼓面振动的幅度越大，声音的响度就越大。" },
    { key: "D", correct: true, reason: "选项说岸上观众听到的鼓声通过空气传播。鼓和岸上观众之间是空气，声音经空气传入人耳。" }
  ],
  pitfalls: ["看到“说法错误的是”先在旁边圈出“错”字，避免看错要求误选正确项。"],
  summary: "判断声现象题先找清发声体是谁，再对照振幅管响度、频率管音调、材料结构管音色。"
},

"2": {
  keys: [
    { q: "红色追光灯照射到她时，观众看到她一身艳丽的红色服装", m: "上装和裙子都能反射红光。", at: [[1, "上装能反射红光"], [2, "裙子能反射红光"]] },
    { q: "绿色追光灯照射她时，观众看到她上装为绿色而裙子为黑色", m: "上装还能反射绿光，裙子把绿光吸收了、不反射绿光。", at: [[1, "上装也能反射绿光"], [2, "裙子不反射绿光"]] },
    { goal: true, q: "这位演员服装的实际颜色是", m: "把上装和裙子各自反射的色光合起来判断颜色。" }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "不透明物体的颜色", content: "不透明物体的颜色由物体**反射**的色光决定。白色不透明物体能反射所有色光；有色不透明物体只反射与自身同色的色光，吸收其他色光；黑色不透明物体吸收所有色光。" }
  ],
  idea: "把上装和裙子分开看：看它们分别能反射什么色光，不能反射什么色光。",
  steps: [
    { title: "判断上装的颜色", work: ["红光照射时上装显红色，说明上装能反射红光；绿光照射时上装显绿色，说明上装也能反射绿光。", "既能反射红光又能反射绿光，在这四个选项里上装只能是**白色**。"], why: "白色物体反射所有色光，照什么颜色的光就显什么颜色。" },
    { title: "判断裙子的颜色", work: ["红光照射时裙子显红色，说明裙子能反射红光；绿光照射时裙子显黑色，说明裙子不反射绿光，把绿光吸收了。", "只反射红光、吸收绿光，所以裙子的实际颜色是**红色**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "选项说上装和裙子都是红色。若上装是红色，绿色追光灯照射时红色上装会吸收绿光，应呈现黑色，而不是绿色。" },
    { key: "B", correct: false, reason: "选项说上装和裙子都是绿色。若服装全是绿色，红色追光灯照射时会吸收红光，观众看到的应是一身黑色，而不是红色。" },
    { key: "C", correct: false, reason: "选项说上装绿色、裙子黑色。若上装是绿色、裙子是黑色，红色追光灯照射时上装和裙子都不反射红光，都会呈现黑色。" },
    { key: "D", correct: true, reason: "白色上装照红光显红、照绿光显绿；红色裙子照红光显红、照绿光显黑，完全符合两次现象。" }
  ],
  pitfalls: ["只有白色不透明物体在红光下显红、在绿光下显绿；不要因为绿光下显绿就误以为上装是绿色。"],
  summary: "判断不透明物体颜色时，先列出它在各种色光下“反射谁、吸收谁”，再反推原色。"
},

"3": {
  keys: [
    { q: "大水球中央添加了一个气泡", m: "气泡把水球中间隔成左右两层中间薄、边缘厚的水，相当于两个凹透镜。", at: [[2, "左右两半水层都是中间薄、边缘厚，相当于两个**凹透镜**"], ["C", "相当于两个**凹透镜**"]] },
    { q: "一正一反两个像", m: "正立的像是中间凹透镜成的虚像，倒立的像是外圈凸透镜成的实像。", at: [[1, "外圈成倒立、缩小的**实像**"], [2, "成正立、缩小的**虚像**"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "凸透镜与凹透镜的形状和成像", content: "中间厚、边缘薄的是凸透镜，物距大于 2 倍焦距（$u>2f$）时成倒立、缩小的实像（照相机原理）；中间薄、边缘厚的是凹透镜，总成正立、缩小的虚像。" }
  ],
  idea: "看题图右侧剖面结构图，把水球分成“外圈没有气泡的水”和“中间夹着气泡的水”两部分，分别判断透镜类型和像的性质。",
  steps: [
    { title: "看外圈水球", work: ["水球外圈中间厚、边缘薄，相当于一个**凸透镜**。", "王亚平到水球的距离大于 2 倍焦距，外圈成倒立、缩小的**实像**，与照相机成像原理相同。"] },
    { title: "看中间含气泡部分", work: ["水球中央注入空气泡后，气泡左右两半水层都是中间薄、边缘厚，相当于两个**凹透镜**组合在一起。", "凹透镜对光有发散作用，透过中间部分成正立、缩小的**虚像**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "选项说水球中倒立的像是虚像。凸透镜成的倒立的像一定是**实像**，虚像都是正立的。" },
    { key: "B", correct: true, reason: "水球中正立的像由中间含气泡的凹透镜部分所成，凹透镜成的是正立、缩小的虚像。" },
    { key: "C", correct: false, reason: "选项说中间部分相当于两个凸透镜。气泡内是空气，气泡两侧的水膜中间薄、边缘厚，相当于两个**凹透镜**。" },
    { key: "D", correct: false, reason: "选项说倒立的像与投影仪成像相同。水球外圈成的是倒立、**缩小**的实像（与照相机相同），而投影仪成倒立、**放大**的实像。" }
  ],
  pitfalls: ["中间有气泡时，起折射作用的是气泡两侧的“水”，不是中间的“空气泡”；水层中间被气泡挖空变薄，所以是凹透镜。"],
  summary: "判断水球加气泡成像：外圈看成凸透镜（照相机，倒立缩小实像），内圈看成两个凹透镜（正立缩小虚像）。"
},

"4": {
  keys: [
    { q: "硬纸板质量不计", m: "纸板对塑料袋的压力只等于上面所放硬币的总重力。", at: [[1, "压力只来自硬币重力"]] },
    { q: "大纸板的面积是小纸板面积的 4 倍", m: "设小纸板面积为 $S$，则大纸板面积为 $4S$。", at: [[1, "大纸板面积为 $4S$"]] },
    { q: "大纸板上放 2 个 1 元的硬币", m: "大纸板对塑料袋的压力 $F_{\\text{大}}=2G_0$。", at: [[1, "$p_{\\text{大}}=\\dfrac{F_{\\text{大}}}{S_{\\text{大}}}=\\dfrac{2G_0}{4S}=\\dfrac{G_0}{2S}$"]] },
    { q: "小纸板上放 1 个 1 元的硬币", m: "小纸板对塑料袋的压力 $F_{\\text{小}}=G_0$。", at: [[1, "$p_{\\text{小}}=\\dfrac{F_{\\text{小}}}{S_{\\text{小}}}=\\dfrac{G_0}{S}$"]] },
    { goal: true, q: "首先被塑料袋“抬”起来的是", m: "袋内各处气压同步增大，对塑料袋压强小的纸板先被抬起。" }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "压强公式", content: "$p=\\dfrac{F}{S}$（压强 = 压力 ÷ 受力面积）。气体对密封袋内壁各处的压强相等，吹气时袋内压强逐渐增大，哪块纸板产生的压强小，哪块就先被抬起。" }
  ],
  idea: "吹气时，密封袋内各处的气体压强是同步增大的。先用 $p=\\dfrac{F}{S}$ 算出两块纸板对塑料袋的压强，谁的压强小，谁就最先被抬起。",
  steps: [
    { title: "分别求两块纸板对塑料袋的压强", work: ["设 1 个 1 元硬币的重力为 $G_0$，小纸板面积为 $S$，则大纸板面积为 $4S$。", "因硬纸板质量不计，压力只来自硬币重力：大纸板压强 $p_{\\text{大}}=\\dfrac{F_{\\text{大}}}{S_{\\text{大}}}=\\dfrac{2G_0}{4S}=\\dfrac{G_0}{2S}$，小纸板压强 $p_{\\text{小}}=\\dfrac{F_{\\text{小}}}{S_{\\text{小}}}=\\dfrac{G_0}{S}$。"] },
    { title: "比较谁先被抬起", work: ["比较得 $p_{\\text{大}}=\\dfrac{1}{2}p_{\\text{小}}<p_{\\text{小}}$。", "慢慢吹气时，袋内气体比外界大气压高出的压强从 $0$ 逐渐增大，会先达到较小的 $p_{\\text{大}}$，所以**大纸板**最先被抬起。"], why: "也可以从力来理解：袋内增大的压强为 $\\Delta p$ 时，大纸板受到向上的力是 $4S\\cdot\\Delta p$，小纸板是 $S\\cdot\\Delta p$；大纸板受到的抬力是小纸板的 4 倍，而上面的硬币总重只是小纸板的 2 倍。" }
  ],
  options: [
    { key: "A", correct: true, reason: "大纸板对塑料袋的压强只有小纸板的一半，袋内气压增大时会先克服大纸板的压强，先把大纸板抬起。" },
    { key: "B", correct: false, reason: "选项说小纸板先抬起。小纸板面积太小，对塑料袋的压强是大纸板的 2 倍，需要更大的袋内气压才能抬起。" },
    { key: "C", correct: false, reason: "选项说同时抬起。只有两块纸板对塑料袋的压强相等时才会同时抬起，本题 $p_{\\text{大}}\\neq p_{\\text{小}}$。" },
    { key: "D", correct: false, reason: "选项说无法确定。已知硬币个数之比和纸板面积之比，可以直接比出压强大小，结论是确定的。" }
  ],
  pitfalls: ["只看硬币多少，误以为大纸板上硬币重 2 倍就难抬起。气体向上顶的力等于压强乘面积，必须比较压强 $p=\\dfrac{F}{S}$，不能只比重力。"],
  summary: "比较塑料袋吹气抬物体先后，先比各物体对袋面的压强 $p=\\dfrac{F}{S}$，压强小的先被抬起。"
},

"5": {
  keys: [
    { q: "轻质杆", m: "秤杆自身重力忽略不计，只考虑秤盘里的重物和秤砣两个力。", at: [[1, "秤杆自重不计"]] },
    { q: "a 点挂秤盘，b 点为提纽，c 点挂秤砣", src: "题图", m: "支点是提纽 $b$，重物力臂是 $l_{ab}$，秤砣移到最右端时力臂最大，记作 $l_{\\text{最大}}$。", at: [[1, "$G_{\\text{最大}}=\\dfrac{G_{\\text{砣}}\\cdot l_{\\text{最大}}}{l_{ab}}$"]] },
    { goal: true, q: "量程变大", m: "让能称出的最大物重 $G_{\\text{最大}}$ 变大。" }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "杠杆平衡条件", content: "$F_1l_1=F_2l_2$（动力 × 动力臂 = 阻力 × 阻力臂）。对杆秤而言，秤砣移到秤杆最右端时称出的物重就是杆秤的量程。" }
  ],
  idea: "把提纽 $b$ 当成支点，写出秤砣挂在秤杆最右端时的最大物重公式，再看每个选项怎样改变公式里的三个量。",
  figures: [
    {
      svg: figSteelyard,
      caption: "把 $a$、$b$ 同时向左移动等长距离，阻力臂 $l_{ab}$ 不变，最大动力臂变大",
      legend: [
        { color: "#2563eb", style: "solid", label: "重物一侧的阻力臂 $l_{ab}$" },
        { color: "#e11d48", style: "solid", label: "秤砣移到最右端时的最大动力臂" },
        { color: "#64748b", style: "dashed", label: "原 $a$、$b$ 位置和秤杆最右端参考线" }
      ]
    }
  ],
  steps: [
    { title: "写出最大称量公式", work: ["秤杆自重不计，以提纽 $b$ 为支点，设秤砣移到秤杆最右端时的力臂为 $l_{\\text{最大}}$。", "由杠杆平衡条件 $G_{\\text{最大}}\\cdot l_{ab}=G_{\\text{砣}}\\cdot l_{\\text{最大}}$，得 $G_{\\text{最大}}=\\dfrac{G_{\\text{砣}}\\cdot l_{\\text{最大}}}{l_{ab}}$。"] },
    { title: "分析如何增大 $G_{\\text{最大}}$", work: ["要让 $G_{\\text{最大}}$ 变大，可以增大秤砣重 $G_{\\text{砣}}$、增大 $l_{\\text{最大}}$，或减小 $l_{ab}$。", "把 $a$、$b$ 同时向左移等长距离时，$a$ 和 $b$ 之间的距离 $l_{ab}$ 不变，但 $b$ 离秤杆最右端更远了，$l_{\\text{最大}}$ 变大，所以量程变大。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "选项说将 $a$ 点向左移。$a$ 点左移会使 $l_{ab}$ 变大，$G_{\\text{砣}}$ 和 $l_{\\text{最大}}$ 不变，算出的 $G_{\\text{最大}}$ 变小，量程变小。" },
    { key: "B", correct: false, reason: "选项说将 $b$ 点向右移。$b$ 点右移会同时让 $l_{ab}$ 变大、$l_{\\text{最大}}$ 变小，量程变得更小。" },
    { key: "C", correct: false, reason: "选项说换用质量较小的秤砣。秤砣重力 $G_{\\text{砣}}$ 变小，量程会变小；要扩大量程应换用质量**较大**的秤砣。" },
    { key: "D", correct: true, reason: "将 $a$、$b$ 点都向左移等长距离，$l_{ab}$ 保持不变，支点 $b$ 到秤杆最右端的最大动力臂 $l_{\\text{最大}}$ 变大，所以量程变大。" }
  ],
  pitfalls: ["D 项中 $a$ 和 $b$ 一起动，容易误以为力臂都没变。杆的总长度固定，$b$ 左移后右侧剩下的秤杆变长了，秤砣能移动的最大力臂变大。"],
  summary: "分析杆秤量程先写 $G_{\\text{最大}}=\\dfrac{G_{\\text{砣}}\\cdot l_{\\text{最大}}}{l_{ab}}$，再逐个核对分子和分母怎样变化。"
},

"6": {
  keys: [
    { q: "闷热的夏天开着空调的甲房间", m: "室内冷、室外热，高温水蒸气在室外。", at: [[1, "甲房间室外热、室内冷"]] },
    { q: "寒冷的冬天开着暖气的乙房间", m: "室内热、室外冷，高温水蒸气在室内。", at: [[2, "乙房间室内热、室外冷"]] },
    { q: "“水雾”", m: "水蒸气遇冷玻璃放热液化形成的小水珠，出现在热空气那一侧。", at: [[1, "在玻璃窗的**外表面**液化"], [2, "在玻璃窗的**内表面**液化"]] }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "液化", content: "物质由气态变成液态叫液化，液化放热。空气中温度较高的水蒸气遇到温度较低的玻璃表面，就会在**温度较高的一侧**液化成小水珠（“水雾”）。" }
  ],
  idea: "判断“水雾”在玻璃的哪一面，只看哪一侧的空气温度高，水雾就出现在那一侧的玻璃表面。",
  steps: [
    { title: "判断甲房间（夏天开空调）", work: ["甲房间室外热、室内冷，窗玻璃温度较低，室外空气中温度较高的水蒸气遇到冷玻璃，在玻璃窗的**外表面**液化形成水雾。"] },
    { title: "判断乙房间（冬天开暖气）", work: ["乙房间室内热、室外冷，窗玻璃温度较低，室内空气中温度较高的水蒸气遇到冷玻璃，在玻璃窗的**内表面**液化形成水雾。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "选项说两房间都在内表面。夏天开空调的甲房间室外热，水雾出现在外表面，不在内表面。" },
    { key: "B", correct: false, reason: "选项说两房间都在外表面。冬天开暖气的乙房间室内热，水雾出现在内表面，不在外表面。" },
    { key: "C", correct: true, reason: "甲房间室外热，水雾在外表面；乙房间室内热，水雾在内表面。" },
    { key: "D", correct: false, reason: "选项说甲房间的“水雾”在内表面、乙房间的在外表面，把两房间水雾出现的位置说反了。" }
  ],
  pitfalls: ["不要背成“水雾总在里面”。水蒸气来自热空气，哪边热，水雾就在哪边。"],
  summary: "记住“热气遇冷玻璃结雾”：夏天空调房雾在外面，冬天暖气房雾在里面。"
},

"7": {
  keys: [
    { q: "电源右端为正极，左端为负极", src: "题图", m: "电流从电源右端长线出发，沿导线往左回到电源左端短线。", at: [[1, "电流从电源右端正极出发"]] },
    { q: "闭合开关 S₁、S₂、S₃", src: "选项 A", m: "三个开关全闭合，电流可以直接经 $\\text{S}_3\\to\\text{S}_2\\to\\text{S}_1$ 绕过两盏灯回负极。", at: [[1, "依次经过 $\\text{S}_3$、$\\text{S}_2$、$\\text{S}_1$ 直接流回电源负极"], ["A", "发生电源短路"]] },
    { q: "只闭合开关 S₁、S₃", src: "选项 D", m: "$\\text{S}_2$ 断开，上下两条路分开走，是并联不是串联。", at: [[2, "$\\text{L}_1$ 和 $\\text{L}_2$ 是**并联**"], ["D", "两灯是**并联**"]] }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "串并联与短路", content: "电流只有一条路依次经过各用电器叫串联；电流分成几条互不影响的支路叫并联；电流不经过任何用电器直接连通电源正负极叫电源短路。" }
  ],
  idea: "先认清电源正负极（右侧长线是正极），再按每个选项闭合对应的开关，从正极出发画电流路线。",
  figures: [
    {
      svg: figCircuit7,
      caption: "左图：三个开关全闭合，电流绕过两灯直接回负极；右图：只闭合 $\\text{S}_1$、$\\text{S}_3$，两灯各占一条支路",
      legend: [
        { color: "#e11d48", style: "solid", label: "左图短路电流路径；右图经 $\\text{L}_1$ 的支路" },
        { color: "#2563eb", style: "solid", label: "右图经 $\\text{L}_2$ 的支路" }
      ]
    }
  ],
  steps: [
    { title: "看全闭合（选项 A）", work: ["电流从电源右端正极出发，经右侧导线向上到中间节点，依次经过 $\\text{S}_3$、$\\text{S}_2$、$\\text{S}_1$ 直接流回电源负极。", "这条电流路径没有经过任何灯泡，造成**电源短路**。"] },
    { title: "看另外三种开关组合", work: ["只闭合 $\\text{S}_1$、$\\text{S}_2$ 时，闭合的 $\\text{S}_1$ 和 $\\text{S}_2$ 把 $\\text{L}_2$ 两端直接连在一起，$\\text{L}_2$ 被短路，只有 $\\text{L}_1$ 发光。", "只闭合 $\\text{S}_2$、$\\text{S}_3$ 时，闭合的 $\\text{S}_2$ 和 $\\text{S}_3$ 把 $\\text{L}_1$ 两端直接连在一起，$\\text{L}_1$ 被短路，只有 $\\text{L}_2$ 发光。", "只闭合 $\\text{S}_1$、$\\text{S}_3$ 时，电流分成两路：一路经 $\\text{L}_1$、$\\text{S}_1$，另一路经 $\\text{S}_3$、$\\text{L}_2$，$\\text{L}_1$ 和 $\\text{L}_2$ 是**并联**。"], why: "要让 $\\text{L}_1$ 和 $\\text{L}_2$ 串联，只能单独闭合 $\\text{S}_2$（电流经 $\\text{L}_1\\to\\text{S}_2\\to\\text{L}_2$）。" }
  ],
  options: [
    { key: "A", correct: true, reason: "三个开关都闭合时，电流经 $\\text{S}_3$、$\\text{S}_2$、$\\text{S}_1$ 直接连通电源正负极，不经过灯泡，发生电源短路。" },
    { key: "B", correct: false, reason: "选项说只闭合 $\\text{S}_1$、$\\text{S}_2$ 时两灯并联。实际上 $\\text{L}_2$ 被闭合的 $\\text{S}_1$、$\\text{S}_2$ 短路不发光，只有 $\\text{L}_1$ 接入电路。" },
    { key: "C", correct: false, reason: "选项说只闭合 $\\text{S}_2$、$\\text{S}_3$ 时两灯串联。实际上 $\\text{L}_1$ 被闭合的 $\\text{S}_2$、$\\text{S}_3$ 短路不发光，只有 $\\text{L}_2$ 接入电路。" },
    { key: "D", correct: false, reason: "选项说只闭合 $\\text{S}_1$、$\\text{S}_3$ 时两灯串联。此时电流走两条独立支路，两灯是**并联**，不是串联。" }
  ],
  pitfalls: ["看到开关连在两个灯之间，容易误以为只要闭合其中两个开关就是串联。要逐段画电流路径，看清有没有导线把某个灯绕过去了。"],
  summary: "分析多开关电路，每次把断开的开关当成空缺、闭合的开关当成导线，再从正极追电流路线。"
},

"8": {
  keys: [
    { q: "三条进户线从上到下依次为火线、零线、地线", src: "选项图", m: "对照安全用电规范，分别查三孔插座和开关灯泡这两处接法。", at: [[1, "上孔接地线、左孔接零线、右孔接火线"], [2, "火线先进入开关"]] },
    { goal: true, q: "家庭电路的连接完全正确", m: "插座和开关灯泡两处都接对才能选。" }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "家庭电路的安全连接", content: "①三孔插座遵循“左零、右火、上接地”；②控制电灯的开关必须接在**火线**和灯泡顶端金属点之间，灯泡的**螺旋套**直接接在**零线**上。" }
  ],
  idea: "每一张图都按两步核查：先看左侧三孔插座是不是“左零、右火、上接地”，再看右侧开关是不是接在火线上、灯泡螺旋套是不是接在零线上。",
  figures: [
    {
      svg: figHomeCircuit,
      caption: "家庭电路的正确接法（对应选项 B）：三孔插座“左零右火上接地”，开关控制火线",
      legend: [
        { color: "#e11d48", style: "solid", label: "火线及经开关到灯泡顶端金属点的路径" },
        { color: "#2563eb", style: "solid", label: "零线到插座左孔和灯泡螺旋套的路径" },
        { color: "#16a34a", style: "solid", label: "地线到插座上孔的路径" }
      ]
    }
  ],
  steps: [
    { title: "核查三孔插座", work: ["三孔插座必须上孔接地线、左孔接零线、右孔接火线。", "图 A、图 B 的三孔插座接法正确；图 C 接成了左地、上火、右零，图 D 接成了左火、上零、右地，均错误。"] },
    { title: "核查开关与螺口灯泡", work: ["火线先进入开关，再连灯泡中心金属点；零线直接连灯泡螺旋套，这样断开开关后灯口不带电。", "图 A 把开关接在了零线上、火线直接接到了灯泡螺旋套上，不安全；图 B 的开关和灯泡接法完全符合规范。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 的三孔插座接法正确，但开关错接在零线上、火线直接接在灯泡螺旋套上，断开开关后触碰灯口仍会触电。" },
    { key: "B", correct: true, reason: "图 B 的三孔插座遵循左零、右火、上接地，开关接在火线上并连灯泡中心金属点，零线接螺旋套，完全正确。" },
    { key: "C", correct: false, reason: "图 C 的开关和灯泡接法正确，但三孔插座错接为左孔接地线、上孔接火线、右孔接零线。" },
    { key: "D", correct: false, reason: "图 D 的三孔插座错接为左孔接火线、上孔接零线、右孔接地线，而且灯泡螺旋套误接到了地线上。" }
  ],
  pitfalls: ["只查三孔插座忘了查开关和灯泡，容易误选 A。两处必须同时检查。"],
  summary: "家庭电路作图和选择题紧盯两条底线：插座“左零右火上接地”，电灯“火线进开关、零线接螺口”。"
},

"9": {
  keys: [
    { q: "体温正常 S₁ 闭合，人脸识别成功 S₂ 闭合，电动机 M 工作，警示灯不亮", m: "$\\text{S}_1$ 闭合时电磁铁吸下衔铁，接通下方电动机 $\\text{M}$ 支路、断开上方警示灯支路。", at: [[1, "$\\text{S}_1$ 闭合时电磁铁有磁性，吸下衔铁接通下方电动机 $\\text{M}$"]] },
    { q: "体温异常 S₁ 不闭合，人脸识别成功 S₂ 闭合，电动机 M 不工作，警示灯亮起", m: "$\\text{S}_1$ 断开时衔铁弹回上方，接通上方警示灯支路、断开电动机 $\\text{M}$ 支路。", at: [[1, "$\\text{S}_1$ 断开时电磁铁无磁性，衔铁在上方接通警示灯"]] },
    { q: "不管体温是否正常，若人脸识别失败 S₂ 不闭合，电动机 M 不工作且警示灯不亮", m: "$\\text{S}_2$ 断开时两个用电器必须全部停止，所以 $\\text{S}_2$ 必须在受控电路的**干路**上。", at: [[2, "$\\text{S}_2$ 接在受控电路的干路上"], [3, "下方电动机 $\\text{M}$ 支路仍然接通"]] },
    { goal: true, q: "下列电路设计符合要求的是", m: "把三个条件逐一代入电路①和电路②验证。" }
  ],
  crux: 3,
  answer: "A",
  knowledge: [
    { name: "电磁继电器的工作原理", content: "控制电路通电时，电磁铁产生磁性吸下衔铁，切换工作电路的动静触点；干路开关控制整条工作电路中所有支路的通断。" }
  ],
  idea: "先看左边的控制电路（由 $\\text{S}_1$ 决定衔铁接上方灯还是下方电动机 $\\text{M}$），再对比图①和图②中 $\\text{S}_2$ 所在的位置，重点检验第（3）条要求。",
  steps: [
    { title: "看 $\\text{S}_1$ 如何切换支路", work: ["图①和图②的左侧控制电路完全相同：$\\text{S}_1$ 闭合时电磁铁有磁性，吸下衔铁接通下方电动机 $\\text{M}$、断开警示灯；$\\text{S}_1$ 断开时电磁铁无磁性，衔铁在上方接通警示灯、断开电动机 $\\text{M}$。"] },
    { title: "检验电路①", work: ["图①中 $\\text{S}_2$ 接在受控电路的干路上（底边回流导线中）。", "当 $\\text{S}_2$ 闭合时，由 $\\text{S}_1$ 正常切换电动机 $\\text{M}$ 或警示灯工作，满足条件（1）（2）；只要 $\\text{S}_2$ 断开，受控电路总回路断开，电动机 $\\text{M}$ 和警示灯都不工作，满足条件（3）。"] },
    { title: "检验电路②", work: ["图②中 $\\text{S}_2$ 只串联在上方警示灯支路里，没有控制下方电动机 $\\text{M}$ 支路。", "如果体温正常（$\\text{S}_1$ 闭合）但人脸识别失败（$\\text{S}_2$ 断开），衔铁被吸下，尽管 $\\text{S}_2$ 断开，下方电动机 $\\text{M}$ 支路仍然接通，电动机 $\\text{M}$ 会直接启动，违背条件（3）。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "电路①中 $\\text{S}_2$ 位于受控电路干路，三个工作条件全部满足；电路②中 $\\text{S}_2$ 控制不到电动机，不满足条件（3），所以只有①符合。" },
    { key: "B", correct: false, reason: "选项说只有②符合。电路②在 $\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时电动机 $\\text{M}$ 仍会工作，不符合要求，而电路①符合。" },
    { key: "C", correct: false, reason: "选项说①②均符合。电路②把 $\\text{S}_2$ 放在警示灯支路里，无法在人脸识别失败时关断电动机 $\\text{M}$。" },
    { key: "D", correct: false, reason: "选项说①②均不符合。电路①经三种工况检验全部满足题目要求。" }
  ],
  pitfalls: ["看到图②里 $\\text{S}_2$ 也接在工作电路中，容易漏查“$\\text{S}_1$ 闭合、$\\text{S}_2$ 断开”这一组合。电路设计题要把所有开关组合都代入试一遍。"],
  summary: "一个开关断开时所有用电器都不能工作，这个开关必须串联在干路上。"
},

"10": {
  keys: [
    { q: "光滑无阻力的水平面", m: "物体 $\\text{M}$ 不受摩擦力，离开弹簧后水平方向合力为零。", at: [["D", "水平面光滑无阻力"]] },
    { q: "压缩弹簧运动到 B 点时，M 速度为 0", m: "从 $\\text{A}$ 到 $\\text{B}$ 速度减小到 $0$，动能减小，弹簧形变增大，弹性势能增大。", at: [["A", "速度减小至 $0$，质量不变，动能**减小**"], ["B", "弹簧压缩量越来越大，弹性势能**增大**"]] },
    { q: "离开弹簧", src: "选项 C、D", m: "物体 $\\text{M}$ 经过 $\\text{A}$ 点离开弹簧后，与弹簧不再接触，不再受弹簧弹力。", at: [["C", "与弹簧不再接触，弹簧对物体 $\\text{M}$ 没有弹力作用"], ["D", "物体 $\\text{M}$ 离开弹簧后水平方向不受力"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "动能与弹性势能的转化", content: "同一物体质量不变时，速度越小动能越小；同一弹簧压缩量越大，弹性势能越大。" },
    { name: "牛顿第一定律与做功条件", content: "一切物体在没有受到力的作用时，总保持静止状态或匀速直线运动状态；力对物体做功必须同时满足“有力作用”和“在力的方向上移动距离”。" }
  ],
  idea: "把运动分成两段看：第一段从 $\\text{A}$ 到 $\\text{B}$ 压缩弹簧（看动能和弹性势能的变化），第二段物体 $\\text{M}$ 向右离开弹簧后（看还受不受弹力以及做什么运动）。",
  options: [
    { key: "A", correct: false, reason: "选项说由 $\\text{A}$ 到 $\\text{B}$ 时物体 $\\text{M}$ 的动能增加。物体 $\\text{M}$ 受弹簧向右的弹力阻碍，速度减小至 $0$，质量不变，动能**减小**。" },
    { key: "B", correct: false, reason: "选项说由 $\\text{A}$ 到 $\\text{B}$ 时弹簧的弹性势能减小。从 $\\text{A}$ 到 $\\text{B}$ 的过程中弹簧压缩量越来越大，弹性势能**增大**。" },
    { key: "C", correct: false, reason: "选项说物体 $\\text{M}$ 离开弹簧向右运动时弹簧一直对物体 $\\text{M}$ 做功。离开弹簧后，物体 $\\text{M}$ 与弹簧不再接触，弹簧对物体 $\\text{M}$ 没有弹力作用，不再做功。" },
    { key: "D", correct: true, reason: "水平面光滑无阻力，物体 $\\text{M}$ 离开弹簧后水平方向不受力（竖直方向重力与支持力平衡），根据牛顿第一定律，将保持向右的速度做匀速直线运动，一直运动下去。" }
  ],
  pitfalls: ["混淆“从 $\\text{B}$ 回到 $\\text{A}$”和“离开弹簧后”两个阶段：在 $\\text{B}$ 到 $\\text{A}$ 阶段弹簧弹力确实对物体 $\\text{M}$ 做功，但经过 $\\text{A}$ 点离开弹簧后弹力消失，就不再做功了。"],
  summary: "光滑水平面上物体一旦脱离施力物体，水平方向不受力，将永远做匀速直线运动。"
},

"11": {
  keys: [
    { q: "2.5m", src: "选项 A", m: "结合中学生身高（约 $1.6\\,\\text{m}$）估测跳绳长度。", at: [["A", "中学生身高约 1.6m～1.7m，一根跳绳长度约为 2.5m～2.8m"]] },
    { q: "500g", src: "选项 B", m: "回忆标准排球质量（约 $270\\,\\text{g}$），判断是否偏大。", at: [["B", "标准排球的质量约为 260g～280g"]] },
    { q: "70W", src: "选项 C", m: "回忆人长时间骑自行车的常见功率数据（约 $60\\sim80\\,\\text{W}$）。", at: [["C", "人长时间骑自行车的功率通常在 60W～80W"]] },
    { q: "220V", src: "选项 D", m: "电子秒表用干电池或纽扣电池，不是接家庭 220V 插座。", at: [["D", "电子秒表由电池供电，工作电压约 1.5V 或 3V"]] }
  ],
  answer: "AC",
  knowledge: [
    { name: "常见物理量的估测", content: "把题目里的数和身边熟悉的物品对照：中学生身高约 $1.65\\,\\text{m}$、标准排球质量约 $270\\,\\text{g}$、人长时间骑自行车功率约 $70\\,\\text{W}$、一节干电池电压 $1.5\\,\\text{V}$、家庭电路电压 $220\\,\\text{V}$。" }
  ],
  idea: "逐项把每个体育器材的常见数据列出来，和选项里给的数值直接比较。",
  options: [
    { key: "A", correct: true, reason: "选项说一根跳绳长约 2.5m。中学生身高约 1.6m～1.7m，一根跳绳长度约为 2.5m～2.8m，2.5m 符合实际。" },
    { key: "B", correct: false, reason: "选项说一个排球质量约 500g。标准排球的质量约为 260g～280g（约 270g），500g 偏大接近一倍。" },
    { key: "C", correct: true, reason: "选项说长时间骑自行车的功率约 70W。人长时间骑自行车的功率通常在 60W～80W 左右，70W 符合实际。" },
    { key: "D", correct: false, reason: "选项说秒表工作电压约 220V。电子秒表由电池供电，工作电压约 1.5V 或 3V，220V 是家庭电路电压。" }
  ],
  pitfalls: ["排球、足球、篮球质量不要混记：排球约 270g，足球约 430g，篮球约 600g。"],
  summary: "估测题多用身边的参照物（身高、一瓶 500g 矿泉水、一节 1.5V 电池）做类比。"
},

"12": {
  keys: [
    { q: "橡皮筋挂在更靠后的钉子上", src: "选项 A", m: "钉子越靠后，橡皮筋被拉得越长，弹性势能越大。", at: [["A", "橡皮筋伸长量更大，弹性形变更大"]] },
    { q: "看更远的物体", src: "选项 B", m: "物体变远（物距变大），物镜成的像离物镜更近（像距变小），两镜片距离应减小。", at: [["B", "物体经物镜（凸透镜）成的像离物镜更近"]] },
    { q: "使用铜丝作为电阻丝", src: "选项 C", m: "铜的导电性极好、电阻极小，不能有效改变电阻大小。", at: [["C", "铜丝的导电性太好、电阻极小"]] },
    { q: "朝向 N 极", src: "选项 D", m: "地磁场使自由静止的指南针 N 极指向地理北方。", at: [["D", "指南针静止时 N 极总指向地理北方"]] }
  ],
  answer: "AD",
  knowledge: [
    { name: "弹性势能与望远镜调焦", content: "同一橡皮筋形变越大，弹性势能越大；用凸透镜作物镜的望远镜观察更远的物体时，物距变大、像距变小，两镜片间距应**减小**。" },
    { name: "滑动变阻器选材与地磁场", content: "滑动变阻器的电阻丝应选用电阻较大的合金丝（如镍铬合金丝）；指南针静止时北极（N 极）指向地理北方。" }
  ],
  idea: "四幅图对应四个独立知识点：弹性势能、透镜成像规律（物远像近）、电阻丝选材、地磁场与指南针，逐图分析。",
  options: [
    { key: "A", correct: true, reason: "图甲中把橡皮筋挂在更靠后的钉子上，橡皮筋伸长量更大，弹性形变更大，具有的弹性势能更大，释放后转化为物体的动能更大，物体抛出更远。" },
    { key: "B", correct: false, reason: "选项说看更远的物体要加大两镜片距离。图乙由老花镜片（凸透镜，物镜）和近视镜片（凹透镜，目镜）构成望远镜；看更远的物体时，物距增大，物体经物镜（凸透镜）成的像离物镜更近（像距减小），所以应**减小**两个镜片的距离。" },
    { key: "C", correct: false, reason: "选项说可用铜丝作滑动变阻器的电阻丝。铜丝的导电性太好、电阻极小，移动滑片时电阻几乎不变，起不到调节电流的作用，应选用镍铬合金丝等电阻较大的材料。" },
    { key: "D", correct: true, reason: "受地磁场作用，指南针静止时 N 极总指向地理北方，当表盘 N 极与磁针北极对齐时，显示的方向就是北方。" }
  ],
  pitfalls: ["B 项最容易凭直觉误以为“看越远，镜筒拉得越长”。按凸透镜“物远像近”规律，物体越远，物镜成的像越靠近物镜，所以镜筒反而要缩短。"],
  summary: "望远镜调焦牢记“物远像近”：看远处缩短镜距，看近处拉长镜距。"
},

"13": {
  keys: [
    { q: "电流很大，焊条发热熔化", m: "电流通过导体产生热量，将电能转化为内能，遵从焦耳定律 $Q=I^2Rt$。", at: [["A", "电能转化为内能"], ["B", "由焦耳定律 $Q=I^2Rt$ 可知"]] },
    { q: "使焊条和焊件的局部金属迅速熔化", m: "铁等金属属于晶体，晶体熔化时持续吸热、温度保持在熔点不变。", at: [["C", "金属属于**晶体**，晶体熔化时持续吸热、温度保持在熔点不变"]] },
    { q: "焊条（铁制）和焊件之间的电弧", m: "焊条、电弧和焊件组成工作负载，正常工作时电路是通路，不是电源短路。", at: [["D", "整个焊接电路处于正常工作的**通路**状态"]] }
  ],
  answer: "AC",
  knowledge: [
    { name: "电流的热效应与焦耳定律", content: "电流通过导体发热将电能转化为内能；由 $Q=I^2Rt$ 知，在电流 $I$ 和通电时间 $t$ 相同时，导体电阻 $R$ 越大，产生的热量越多。" },
    { name: "晶体的熔化特点", content: "所有金属都是晶体，晶体在熔化过程中不断吸收热量，但温度保持在熔点不变。" }
  ],
  idea: "把四个选项分别对应到电学和热学课本规律：能量转化、焦耳定律、晶体熔化特点、电路的三种状态。",
  options: [
    { key: "A", correct: true, reason: "电焊利用大电流通过焊条和电弧产生高温使金属熔化，是电流的热效应，将电能转化为内能。" },
    { key: "B", correct: false, reason: "选项说换用更小电阻的焊条能让金属熔化更快。在串联的焊接回路中，电流和通电时间相同时，由焦耳定律 $Q=I^2Rt$ 可知，应换用电阻**更大**的焊条才能产生更多热量、加快熔化。" },
    { key: "C", correct: true, reason: "焊条和焊件都是金属，金属属于**晶体**，晶体熔化时持续吸热、温度保持在熔点不变。" },
    { key: "D", correct: false, reason: "选项说焊条和焊件接触让电路有电流时是短路。焊接电路中焊条、电弧和焊件就是工作用的负载，使电路形成电流进行焊接时，整个焊接电路处于正常工作的**通路**状态，而且焊接时电流是通过焊条与焊件之间的电弧流通的。" }
  ],
  pitfalls: ["看到“熔池温度高达数千摄氏度”容易误以为金属熔化时温度一直在升高。金属是晶体，只要处在熔化过程中，温度就保持在熔点不变。"],
  summary: "金属熔化题记牢“金属都是晶体”，熔化过程一律吸热但温度不变。"
},

"14": {
  keys: [
    { q: "实物连接", src: "题图", m: "沿导线追路：$\\text{L}_1$ 与电表乙串联后再与 $\\text{L}_2$ 并联，电表甲在干路，电表丙并联在两灯两端。", at: [[1, "电表甲串联在干路中，所以甲是**电流表**"], [1, "电表乙与 $\\text{L}_1$ 串联，所以乙也是**电流表**"], [1, "电表丙并联在两灯两端，所以丙是**电压表**"]] },
    { q: "标有“3V 3W”的灯泡 L₁ 正常发光", m: "$\\text{L}_1$ 实际电压 $U_1=3\\,\\text{V}$、功率 $P_1=3\\,\\text{W}$，因两灯并联，电源电压和 $\\text{L}_2$ 电压也都是 $3\\,\\text{V}$。", at: [[2, "$U=U_1=U_2=3\\,\\text{V}$"], [2, "$I_1=\\dfrac{P_1}{U_1}=\\dfrac{3\\,\\text{W}}{3\\,\\text{V}}=1\\,\\text{A}$"]] },
    { q: "标有“6V 3W”的灯泡 L₂ 虽能发光但较暗", m: "先由额定值求 $\\text{L}_2$ 电阻 $R_2$，再用实际电压 $3\\,\\text{V}$ 求实际电流和实际功率。", at: [[3, "$R_2=\\dfrac{U_{\\text{额}2}^2}{P_{\\text{额}2}}=\\dfrac{(6\\,\\text{V})^2}{3\\,\\text{W}}=12\\,\\Omega$"]] },
    { q: "忽略灯丝电阻的变化", m: "用额定值算出的 $R_2=12\\,\\Omega$ 在 $3\\,\\text{V}$ 下保持不变。", at: [[3, "$I_2=\\dfrac{U_2}{R_2}=\\dfrac{3\\,\\text{V}}{12\\,\\Omega}=0.25\\,\\text{A}$"]] }
  ],
  crux: 1,
  answer: "CD",
  knowledge: [
    { name: "电流表与电压表的辨别", content: "电流表必须串联在电路中（电阻很小，相当于导线）；电压表必须并联在电路中（电阻很大，相当于断路）。先保证两灯都能发光，就能推出每只电表的类型。" },
    { name: "并联电路与电功率计算", content: "并联电路各支路电压相等，干路电流等于各支路电流之和；忽略灯丝电阻变化时，先由 $R=\\dfrac{U_{\\text{额}}^2}{P_{\\text{额}}}$ 求电阻，再用 $P_{\\text{实}}=\\dfrac{U_{\\text{实}}^2}{R}$ 求实际功率。" }
  ],
  idea: "先顺着题图的每一根导线把实物图整理成标准电路图，确定甲、乙、丙分别是什么电表；再利用 $\\text{L}_1$ 正常发光得出电压 $3\\,\\text{V}$，依次算出电流和 $\\text{L}_2$ 的实际功率。",
  figures: [
    {
      svg: figEq14,
      caption: "题图实物连接整理后的等效电路图：$\\text{L}_1$ 与 $\\text{L}_2$ 并联，甲、乙为电流表，丙为电压表",
      legend: [
        { color: "#e11d48", style: "solid", label: "经 $\\text{L}_1$ 和电流表乙的电流 $1\\,\\text{A}$ 及干路电流表甲 $1.25\\,\\text{A}$" },
        { color: "#2563eb", style: "solid", label: "经 $\\text{L}_2$ 的电流 $0.25\\,\\text{A}$" }
      ]
    }
  ],
  steps: [
    { title: "画等效电路，识别三只电表", work: ["从电源右端经开关进入电表甲，电表甲串联在干路中，所以甲是**电流表**（测干路总电流）；若甲是电压表，整个电路几乎无电流，两灯都不会亮。", "$\\text{L}_1$ 左端、$\\text{L}_2$ 左端都连电源左端；$\\text{L}_1$ 右端只接电表乙左端，乙右端与 $\\text{L}_2$ 右端一起接甲左端，可见 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，电表乙与 $\\text{L}_1$ 串联，所以乙也是**电流表**（测通过 $\\text{L}_1$ 的电流）。", "电表丙左端接电源左端、右端接甲左端，电表丙并联在两灯两端，所以丙是**电压表**（测电源及两灯电压）。"] },
    { title: "由 $\\text{L}_1$ 正常发光求电压和 $I_1$", work: ["$\\text{L}_1$ 标有“3V 3W”且正常发光，并联电路各支路电压相等，所以 $U=U_1=U_2=3\\,\\text{V}$，即电压表丙的示数为 $3\\,\\text{V}$。", "通过 $\\text{L}_1$ 的电流（电流表乙的示数）：$I_1=\\dfrac{P_1}{U_1}=\\dfrac{3\\,\\text{W}}{3\\,\\text{V}}=1\\,\\text{A}$。"] },
    { title: "求 $\\text{L}_2$ 的电阻、实际电流和实际功率", work: ["$\\text{L}_2$ 的电阻：$R_2=\\dfrac{U_{\\text{额}2}^2}{P_{\\text{额}2}}=\\dfrac{(6\\,\\text{V})^2}{3\\,\\text{W}}=12\\,\\Omega$。", "通过 $\\text{L}_2$ 的实际电流：$I_2=\\dfrac{U_2}{R_2}=\\dfrac{3\\,\\text{V}}{12\\,\\Omega}=0.25\\,\\text{A}$。", "$\\text{L}_2$ 的实际功率：$P_{\\text{实}2}=\\dfrac{U_2^2}{R_2}=\\dfrac{(3\\,\\text{V})^2}{12\\,\\Omega}=0.75\\,\\text{W}$。"] },
    { title: "求干路总电流（电流表甲的示数）", work: ["$I_{\\text{甲}}=I_1+I_2=1\\,\\text{A}+0.25\\,\\text{A}=1.25\\,\\text{A}$。"], why: "并联电路中，干路总电流等于各支路电流之和。" }
  ],
  options: [
    { key: "A", correct: false, reason: "选项说甲为电流表且示数为 1.5A。甲确实是测干路总电流的电流表，但通过 $\\text{L}_2$ 的实际电流是 $0.25\\,\\text{A}$，所以甲的示数为 $1\\,\\text{A}+0.25\\,\\text{A}=1.25\\,\\text{A}$，不是 1.5A。" },
    { key: "B", correct: false, reason: "选项说乙为电压表且示数为 3V。乙串联在 $\\text{L}_1$ 支路中，是**电流表**，示数为 $1\\,\\text{A}$。" },
    { key: "C", correct: true, reason: "电表丙并联在两灯两端，是电压表；由 $\\text{L}_1$ 正常发光知电压为 $3\\,\\text{V}$，所以丙示数为 $3\\,\\text{V}$。" },
    { key: "D", correct: true, reason: "由第 3 步算得，$\\text{L}_2$ 在 $3\\,\\text{V}$ 电压下的实际功率为 $0.75\\,\\text{W}$。" }
  ],
  check: "用 $P_{\\text{实}2}=U_2I_2=3\\,\\text{V}\\times0.25\\,\\text{A}=0.75\\,\\text{W}$，与 $\\dfrac{U_2^2}{R_2}$ 算出的结果一致。",
  pitfalls: ["A 项的 1.5A 是常见陷阱：如果错用 $\\text{L}_2$ 的额定电流 $\\dfrac{3\\,\\text{W}}{6\\,\\text{V}}=0.5\\,\\text{A}$ 去加 $1\\,\\text{A}$，就会错算成 $1.5\\,\\text{A}$。$\\text{L}_2$ 实际电压只有 $3\\,\\text{V}$（额定电压的一半），实际电流也只有额定电流的一半（$0.25\\,\\text{A}$）。"],
  summary: "实物图里有未标类型的电表，先按“电流表串联、电压表并联”画成标准电路图，再算实际电压下的电流和功率。"
},

"15": {
  keys: [
    { q: "盛满煤油", m: "放入冰块时会溢出煤油，溢出煤油的体积等于浸入的冰块体积。", at: [[1, "溢出煤油的体积 $V_{\\text{溢}}=V_{\\text{冰}}$"]] },
    { q: "ρ_冰 > ρ_煤油", m: "冰块在煤油中下沉沉底，且同体积冰块比溢出的煤油重。", at: [[1, "$G_{\\text{冰}}>G_{\\text{溢}}$"], [3, "$F_{\\text{浮}}<G_{\\text{冰}}$"]] },
    { q: "冰块完全熔化后", src: "选项 B、C、D", m: "冰化成水质量不变，水的密度大于冰的密度，所以体积变小，且水沉在煤油下层。", at: [[2, "$\\rho_{\\text{水}}>\\rho_{\\text{冰}}$，由 $V=\\dfrac{m}{\\rho}$ 知 $V_{\\text{水}}<V_{\\text{冰}}$"], [3, "杯内全部是液体，且液面下降没有液体溢出"]] }
  ],
  crux: 3,
  answer: "ABC",
  knowledge: [
    { name: "阿基米德原理与浮沉条件", content: "物体沉底时排开液体体积 $V_{\\text{排}}=V_{\\text{物}}$，浮力 $F_{\\text{浮}}=G_{\\text{排}}<G_{\\text{物}}$。" },
    { name: "柱形容器底部的液体压力", content: "上下粗细均匀的柱形容器中，若容器内全是液体，则液体对容器底部的总压力等于所有液体的总重力（$F=G_{\\text{总液}}$）。" }
  ],
  idea: "记住三个密度的大小关系 $\\rho_{\\text{水}}>\\rho_{\\text{冰}}>\\rho_{\\text{煤油}}$，依次分析放入冰块后的总重力变化、冰熔化后的体积变化，以及柱形烧杯底部受到的液体压力变化。",
  figures: [
    {
      svg: figIceMelt,
      caption: "熔化前冰块部分重力直接压在杯底；熔化后水沉底、全为液体，液体对杯底的总压力变大",
      legend: [
        { color: "#2563eb", style: "solid", label: "冰块与熔化后沉在下层的水" },
        { color: "#e11d48", style: "solid", label: "熔化后液面下降、但杯底受到的液体压力变大" },
        { color: "#64748b", style: "dashed", label: "熔化前原液面高度参考线" }
      ]
    }
  ],
  steps: [
    { title: "比较放入冰块后对桌面的压力", work: ["因 $\\rho_{\\text{冰}}>\\rho_{\\text{煤油}}$，冰块在盛满煤油的烧杯中沉底，溢出煤油的体积 $V_{\\text{溢}}=V_{\\text{冰}}$。", "由于 $\\rho_{\\text{冰}}>\\rho_{\\text{煤油}}$，同体积的冰比煤油重，即 $G_{\\text{冰}}>G_{\\text{溢}}$，放入冰块后烧杯和杯内物质的总重力变大，所以烧杯对水平桌面的压力**变大**。"] },
    { title: "比较冰熔化后的液面高度", work: ["冰完全熔化成水，质量不变（$m_{\\text{水}}=m_{\\text{冰}}$）。", "因 $\\rho_{\\text{水}}>\\rho_{\\text{冰}}$，由 $V=\\dfrac{m}{\\rho}$ 知 $V_{\\text{水}}<V_{\\text{冰}}$，杯内水和剩余煤油的总体积减小，液面高度**下降**。"] },
    { title: "比较冰熔化前后杯底受到的液体压强", work: ["题图中的烧杯是上下一样粗的柱形容器，底面积 $S$ 不变。", "熔化前冰块沉底，冰块受到的浮力 $F_{\\text{浮}}<G_{\\text{冰}}$，杯底受到的**液体**压力等于剩余煤油重加上煤油给冰块的浮力（反作用力），即 $F_1=G_{\\text{剩油}}+F_{\\text{浮}}<G_{\\text{剩油}}+G_{\\text{冰}}$。", "熔化后水沉在下层、煤油浮在上层，杯内全部是液体，且液面下降没有液体溢出，柱形容器底部受到的液体压力等于全部液体的总重力：$F_2=G_{\\text{剩油}}+G_{\\text{水}}=G_{\\text{剩油}}+G_{\\text{冰}}$。", "所以 $F_2>F_1$，底面积 $S$ 不变，由 $p=\\dfrac{F}{S}$ 知杯底受到液体的压强**变大**。"], why: "熔化前冰块有一部分重力直接通过冰块底面压在杯底（属于固体压力），不算在液体压力里；熔化后冰块全部变成水，原本压在杯底的这部分重力全部算进液体压力，所以液体对杯底的压强变大。" }
  ],
  options: [
    { key: "A", correct: true, reason: "放入的冰块比溢出的等体积煤油更重，杯与杯内物质的总重力变大，烧杯对桌面的压力变大。" },
    { key: "B", correct: true, reason: "冰熔化成等质量的水后密度变大、体积变小，杯内物质总体积减小，所以液面高度下降。" },
    { key: "C", correct: true, reason: "熔化前液体对杯底压力为 $G_{\\text{剩油}}+F_{\\text{浮}}$，熔化后变为 $G_{\\text{剩油}}+G_{\\text{冰}}$，压力变大且底面积不变，所以杯底受到液体的压强变大。" },
    { key: "D", correct: false, reason: "选项说冰熔化后煤油的密度变大。密度是物质本身的特性，煤油和水不相溶，煤油的种类和状态没变，煤油的密度**不变**。" }
  ],
  pitfalls: ["C 项最容易因为“液面高度下降”就直接套 $p=\\rho gh$ 误判为压强变小。熔化后杯底变成了密度更大的水，不能只看高度 $h$，要用柱形容器的 $p=\\dfrac{F_{\\text{液}}}{S}$ 比较。"],
  summary: "柱形容器里两种不相溶液体或沉底物体变化，优先用底面总液体压力 $F_{\\text{液}}$ 除以底面积 $S$ 来判断液体压强。"
},

"16": {
  keys: [
    { q: "能量的单位", m: "国际单位制中，能量、功和热量的单位都是焦耳（$\\text{J}$）。", at: [["idea", "能量的国际单位是焦耳"]] },
    { q: "以物理学家欧姆的名字", m: "欧姆（$\\Omega$）是电阻的国际单位。", at: [["idea", "欧姆（$\\Omega$）是电阻的国际单位"]] }
  ],
  answer: "焦耳；电阻",
  knowledge: [
    { name: "以科学家命名的物理量单位", content: "能量（功、热量）的单位是焦耳（$\\text{J}$）；电阻的单位是欧姆（$\\Omega$）；力的单位是牛顿（$\\text{N}$）；功率的单位是瓦特（$\\text{W}$）。" }
  ],
  idea: "直接对应课本里的国际单位：能量的国际单位是焦耳（$\\text{J}$），纪念英国物理学家焦耳；欧姆（$\\Omega$）是电阻的国际单位，纪念德国物理学家欧姆。",
  pitfalls: ["不要把能量的单位焦耳和功率的单位瓦特记混：能量、功、热量都用焦耳，功率才用瓦特。"],
  summary: "记牢以科学家命名的常见国际单位：焦耳对应能量和功，欧姆对应电阻，瓦特对应功率，牛顿对应力。"
},

"17": {
  keys: [
    { q: "手摸静电球", m: "静电球上的电荷转移到人体和每根头发上，使头发带同种电荷。", at: [[1, "每根头发都带上了同种电荷"]] },
    { q: "怒发冲冠", m: "头发向四周散开竖起，说明头发之间互相推开。", at: [[1, "同种电荷相互排斥"]] },
    { q: "500cm³", m: "这块碳海绵的体积并不小，却几乎压不弯花瓣，说明相同体积下质量极小。", at: [[2, "体积为 $500\\,\\text{cm}^3$ 却几乎不压弯娇嫩的花朵"]] },
    { goal: true, q: "这种材料具有较小的", m: "相同体积下质量小，对应物理量“密度”小。" }
  ],
  crux: 2,
  answer: "同种电荷相互排斥；密度",
  knowledge: [
    { name: "电荷间的相互作用", content: "同种电荷相互排斥，异种电荷相互吸引。" },
    { name: "密度的物理意义", content: "$\\rho=\\dfrac{m}{V}$。密度表示某种物质单位体积的质量；常说的某种材料“很轻”，在物理上指这种材料的**密度**很小。" }
  ],
  idea: "第一空看带电头发为什么散开；第二空看“世界上最轻材料”放在花上压不弯花瓣说明哪个物理量小。",
  steps: [
    { title: "第一空：解释“怒发冲冠”", work: ["人手摸带电的静电球后，电荷经人体传到头发上，每根头发都带上了同种电荷。", "因为**同种电荷相互排斥**，头发丝彼此推开向四周竖起。"] },
    { title: "第二空：判断材料特性", work: ["一块碳海绵体积为 $500\\,\\text{cm}^3$ 却几乎不压弯娇嫩的花朵，说明这块材料在体积较大时质量依然极小。", "由 $\\rho=\\dfrac{m}{V}$ 可知，全碳气凝胶具有较小的**密度**。"] }
  ],
  pitfalls: ["第二空不要填“质量”或“重力”。题目问的是“这种材料”本身的特性，“最轻材料”说的是单位体积质量小，即**密度**小。"],
  summary: "头发带同种电荷互相推开用“同种电荷相互排斥”，形容材料“最轻”对应物理特性是“密度小”。"
},

"18": {
  keys: [
    { q: "装满水的塑料瓶子倒放在盆景中，瓶口刚好被水浸没", m: "瓶内上方没有空气（接近真空），外界大气压作用在盆内水面上。", at: [[1, "外界**大气压**压在盆景的水面上"]] },
    { q: "瓶中水面能高于盆内水面", m: "大气压能托起约 $10.3\\,\\text{m}$ 高的水柱，所以瓶里的水不会流下来。", at: [[1, "把瓶里的水柱托住不往下流"]] },
    { q: "阀门 A 打开，阀门 B 关闭", src: "题图乙", m: "看图乙底部涵洞：阀门 A 处畅通、阀门 B 处被竖杆封死，且上游与闸室水面相平。", at: [[2, "左侧阀门 A 下方的涵洞是打开的，右侧阀门 B 下方的涵洞是关闭的"]] },
    { goal: true, q: "闸室与________（选填“上游”或“下游”）构成了连通器", m: "底部连通且上端开口的两部分才构成连通器。" }
  ],
  crux: 2,
  answer: "大气压；上游",
  knowledge: [
    { name: "大气压强", content: "大气对浸在其中的物体有压强，1 标准大气压大约能支持 $10.3\\,\\text{m}$ 高的水柱。" },
    { name: "连通器", content: "上端开口、下端连通的容器叫连通器；连通器里装同一种液体且不流动时，各部分液面总是相平的。" }
  ],
  idea: "第一空看是什么把瓶里的水托住的；第二空紧盯题图乙里两个阀门谁开着、哪两边的水面一样高。",
  steps: [
    { title: "第一空：盆景自动给水原理", work: ["塑料瓶装满水倒扣且瓶口浸没在水中时，外界**大气压**压在盆景的水面上，把瓶里的水柱托住不往下流，所以瓶中水面高于盆内水面。"] },
    { title: "第二空：看图乙船闸阀门状态", work: ["仔细看题图乙的河底涵洞：左侧阀门 A 下方的涵洞是打开的，右侧阀门 B 下方的涵洞是关闭的，而且闸室与上游的水面相平、高于下游水面。", "此时闸室与**上游**下端连通、上端均开口，构成了连通器。"] }
  ],
  pitfalls: ["第二空不要只看文字“从上游顺流而下”就猜“下游”。船闸分两步工作：先与上游构成连通器让船进闸室，再与下游构成连通器让船出闸室，必须看图乙里哪个阀门开着、哪两边液面相平。"],
  summary: "瓶口浸没水中托起高水柱靠大气压；判断船闸连通器只看哪个底阀打开、哪两边液面相平。"
},

"19": {
  keys: [
    { q: "长方体木块（不吸水）", m: "木块上下粗细均匀（设底面积为 $S$），浸入水中的体积等于底面积乘浸入深度 $Sh$。", at: [[2, "设长方体木块的底面积为 $S$"]] },
    { q: "木块浸在水中的深度 h₁", m: "图①单独漂浮，可得木块质量 $m_{\\text{木}}=\\rho_{\\text{水}}Sh_1$。", at: [[2, "$m_{\\text{木}}=\\rho_{\\text{水}}Sh_1$"]] },
    { q: "共同漂浮在水面上，测出木块浸在水中深度 h₂", m: "图②共同漂浮，与图①相减得石块质量 $m_{\\text{石}}=\\rho_{\\text{水}}S(h_2-h_1)$。", at: [[2, "$m_{\\text{石}}=\\rho_{\\text{水}}S(h_2-h_1)$"]] },
    { q: "挂在木块下放入水中静止", m: "图③整体仍漂浮，总浮力与图②相等，排开水的总体积也与图②相等。", at: [[1, "木块浸在水中的深度 $h_3$"], [3, "$Sh_3+V_{\\text{石}}=Sh_2$"]] },
    { goal: true, q: "石块密度的表达式", m: "用 $m_{\\text{石}}$ 除以 $V_{\\text{石}}$，把未知底面积 $S$ 约掉。" }
  ],
  crux: 3,
  end: [4, "$\\rho=\\dfrac{m_{\\text{石}}}{V_{\\text{石}}}=\\dfrac{\\rho_{\\text{水}}S(h_2-h_1)}{S(h_2-h_3)}=\\dfrac{h_2-h_1}{h_2-h_3}\\rho_{\\text{水}}$"],
  answer: "(3) 木块浸在水中的深度 $h_3$；(4) $\\rho_{\\text{水}}\\cdot\\dfrac{h_2-h_1}{h_2-h_3}$",
  knowledge: [
    { name: "漂浮条件测质量与体积", content: "物体漂浮时 $F_{\\text{浮}}=G$，即 $\\rho_{\\text{水}}gV_{\\text{排}}=mg$；把整体看成一个系统，只要总重力不变且都漂浮，前后两次排开水的总体积就一定相等。" }
  ],
  idea: "没有天平和量筒，利用长方体木块（底面积 $S$ 相同）：对比图①和图②求石块质量，对比图②和图③求石块体积，最后相除把 $S$ 消掉。",
  steps: [
    { title: "第（3）问：补全测量量", work: ["图③中石块挂在木块下面完全浸没在水中，木块仍漂浮在水面上，用刻度尺测出此时木块浸在水中的深度 $h_3$。"] },
    { title: "对比图①与图②求石块质量", work: ["设长方体木块的底面积为 $S$。", "图①木块单独漂浮：$m_{\\text{木}}g=\\rho_{\\text{水}}gSh_1$，得 $m_{\\text{木}}=\\rho_{\\text{水}}Sh_1$。", "图②木块和石块共同漂浮：$(m_{\\text{木}}+m_{\\text{石}})g=\\rho_{\\text{水}}gSh_2$，得 $m_{\\text{木}}+m_{\\text{石}}=\\rho_{\\text{水}}Sh_2$。", "两式相减得石块质量：$m_{\\text{石}}=\\rho_{\\text{水}}S(h_2-h_1)$。"] },
    { title: "对比图②与图③求石块体积", work: ["图②和图③中，木块和石块组成的总重力没有变，且两次都处于漂浮状态，所以总浮力相等，排开水的总体积也相等。", "图②排开水的总体积是 $Sh_2$；图③石块完全浸没，排开水的总体积是 $Sh_3+V_{\\text{石}}$。", "因此 $Sh_3+V_{\\text{石}}=Sh_2$，解得石块体积 $V_{\\text{石}}=S(h_2-h_3)$。"], why: "石块改挂到水下后，石块自身排开了 $V_{\\text{石}}$ 的水，所以木块排开的水就少了一样多的体积，木块会上浮一段距离（$h_3<h_2$）。" },
    { title: "求石块密度表达式", work: ["$\\rho=\\dfrac{m_{\\text{石}}}{V_{\\text{石}}}=\\dfrac{\\rho_{\\text{水}}S(h_2-h_1)}{S(h_2-h_3)}=\\dfrac{h_2-h_1}{h_2-h_3}\\rho_{\\text{水}}$。"] }
  ],
  check: "石块密度大于水，所以 $\\dfrac{h_2-h_1}{h_2-h_3}>1$，也就是 $h_3>h_1$（挂石块后木块仍比空木块沉得深），符合实际。",
  pitfalls: ["表达式里不能留未知底面积 $S$，必须分子分母约去；分母容易错写成 $h_3-h_1$，要看清图②和图③排开水总体积相等得出的是 $h_2-h_3$。"],
  summary: "漂浮法测石块密度：放上面减空漂得质量（$h_2-h_1$），放上面减挂下面得体积（$h_2-h_3$）。"
},

"20": {
  keys: [
    { q: "悬浮在液体里", m: "悬浮时物体受力平衡，受到竖直向上的浮力和竖直向下的重力，两力大小相等。", at: [[1, "竖直方向二力平衡"], [3, "长度画得**严格相等**"]] },
    { q: "重力是 10N", m: "重力 $G=10\\,\\text{N}$，浮力 $F_{\\text{浮}}$ 也是 $10\\,\\text{N}$，两条线段要画等长并标明数值。", at: [[1, "$F_{\\text{浮}}=G=10\\,\\text{N}$"], [3, "分别写出 $F_{\\text{浮}}=10\\,\\text{N}$ 和 $G=10\\,\\text{N}$"]] },
    { q: "烧杯放在斜面上，液面水平", src: "题图", m: "重力永远竖直向下，浮力永远竖直向上，不能受斜面干扰画斜。", at: [[2, "竖直向上画浮力，竖直向下画重力"]] },
    { goal: true, q: "物体受到的力的示意图", m: "画齐作用点、方向、等长线段、箭头和带数值的符号。" }
  ],
  crux: 2,
  answer: "从球心（重心 $O$）出发，竖直向上画浮力 $F_{\\text{浮}}=10\\,\\text{N}$，竖直向下画重力 $G=10\\,\\text{N}$，两条带箭头线段严格竖直且长度相等。",
  knowledge: [
    { name: "悬浮物体的受力平衡", content: "悬浮在液体中的物体只受重力和浮力，二力平衡：$F_{\\text{浮}}=G$；重力方向总是**竖直向下**，浮力方向总是**竖直向上**（与容器是否倾斜无关）。" }
  ],
  idea: "先由“悬浮”确定物体只受重力和浮力且大小都是 $10\\,\\text{N}$，再画图时一定对齐水平液面作垂线，保证两个力严格竖直、线段等长。",
  figures: [
    {
      svg: figQ20,
      caption: "从球心 $O$ 出发，严格竖直向上画 $F_{\\text{浮}}=10\\,\\text{N}$、竖直向下画 $G=10\\,\\text{N}$，两线段等长",
      legend: [
        { color: "#2563eb", style: "solid", label: "物体受到的浮力 $F_{\\text{浮}}=10\\,\\text{N}$（竖直向上）" },
        { color: "#e11d48", style: "solid", label: "物体受到的重力 $G=10\\,\\text{N}$（竖直向下）" },
        { color: "#64748b", style: "dashed", label: "垂直于水平液面的竖直参考线" }
      ]
    }
  ],
  steps: [
    { title: "确定力的种类和大小", work: ["物体悬浮在液体中，竖直方向二力平衡，受到重力 $G$ 和浮力 $F_{\\text{浮}}$，大小满足 $F_{\\text{浮}}=G=10\\,\\text{N}$。"] },
    { title: "确定作用点和方向", work: ["两力的作用点都画在球心（重心 $O$）处。", "过 $O$ 点垂直于水平液面，竖直向上画浮力，竖直向下画重力。"], why: "斜面的倾斜只让烧杯歪了，但重力永远竖直向下、浮力永远竖直向上，绝不能垂直斜面画斜。" },
    { title: "规范标注", work: ["两条线段长度画得**严格相等**，在线段末端标上箭头，在箭头旁分别写出 $F_{\\text{浮}}=10\\,\\text{N}$ 和 $G=10\\,\\text{N}$。"] }
  ],
  scoring: ["参考分法：作用点在球心且严格竖直 1 分；两力等长且箭头正确 1 分；标清 $F_{\\text{浮}}=10\\,\\text{N}$ 和 $G=10\\,\\text{N}$ 1 分。"],
  pitfalls: ["受斜面和斜烧杯的视觉干扰，把力画成了垂直于斜面。", "题目给了“重力是 10N”，作图时忘记在字母后面写上 $=10\\,\\text{N}$，或者把两段线画得一长一短。"],
  summary: "斜面上的杯子里物体悬浮，先拿尺子对准水平底边作垂线，保证浮力、重力严格竖直且等长。"
},

"21": {
  keys: [
    { q: "当手动闭合 S₁ 时，指示灯亮起，电动机不工作", m: "指示灯可以单独工作，说明指示灯与电动机**并联**，且 $\\text{S}_2$ 断开时能单独切断电动机。", at: [[1, "指示灯与电动机 $\\text{M}$ **并联**"]] },
    { q: "再站立于平衡车踏板上后 S₂ 会闭合，电动机才能正常启动", m: "$\\text{S}_2$ 只控制电动机 $\\text{M}$，所以 $\\text{S}_2$ 与电动机 $\\text{M}$ 串联在同一条支路上。", at: [[2, "压力开关 $\\text{S}_2$ 与电动机 $\\text{M}$ 串联"]] },
    { q: "如果不闭合 S₁ 而直接站在踏板上，电动机和指示灯都不工作", m: "$\\text{S}_1$ 断开时整个电路都没电，所以 $\\text{S}_1$ 在**干路**上。", at: [[2, "电源开关 $\\text{S}_1$ 在**干路**上"]] },
    { goal: true, q: "在框内设计一个符合要求的电路", m: "画出电源、干路开关 $\\text{S}_1$，再画并联的指示灯支路和 $\\text{S}_2$—$\\text{M}$ 支路。" }
  ],
  crux: 2,
  answer: "电源与电源开关 $\\text{S}_1$ 串联在干路中，指示灯支路与“压力开关 $\\text{S}_2$ 串联电动机 $\\text{M}$”支路并联。",
  knowledge: [
    { name: "电路设计原则", content: "两个用电器能独立工作、互不影响就是并联；控制所有用电器的开关放干路，只控制某一个用电器的开关与该用电器串联在同一支路。" }
  ],
  idea: "先定指示灯和电动机 $\\text{M}$ 的连接方式，再逐个确定 $\\text{S}_1$ 和 $\\text{S}_2$ 放在干路还是支路。",
  figures: [
    {
      svg: figQ21,
      caption: "电源开关 $\\text{S}_1$ 在干路控制全局，指示灯支路与“$\\text{S}_2$ 串联电动机 $\\text{M}$”支路并联",
      legend: [
        { color: "#e11d48", style: "solid", label: "干路总开关 $\\text{S}_1$" },
        { color: "#2563eb", style: "solid", label: "压力开关 $\\text{S}_2$ 与电动机 $\\text{M}$ 串联支路" }
      ]
    }
  ],
  steps: [
    { title: "判断指示灯与电动机的连接方式", work: ["闭合 $\\text{S}_1$ 时指示灯能单独亮起，电动机 $\\text{M}$ 不转；再闭合 $\\text{S}_2$ 后指示灯和电动机 $\\text{M}$ 同时工作，说明指示灯和电动机 $\\text{M}$ 互不影响，指示灯与电动机 $\\text{M}$ **并联**。"] },
    { title: "确定开关 $\\text{S}_1$、$\\text{S}_2$ 的位置", work: ["不闭合 $\\text{S}_1$ 时，即使闭合 $\\text{S}_2$，电动机和指示灯都不工作，说明电源开关 $\\text{S}_1$ 在**干路**上控制整个电路。", "压力开关 $\\text{S}_2$ 只控制电动机 $\\text{M}$ 启动，不影响指示灯，所以压力开关 $\\text{S}_2$ 与电动机 $\\text{M}$ 串联在同一条支路上。"] },
    { title: "规范作图并检查", work: ["在虚线框内画出电源、干路开关 $\\text{S}_1$、指示灯支路和 $\\text{S}_2$ 与 $\\text{M}$ 串联的支路，导线横平竖直，支路分叉点画实心黑点，标清 $\\text{S}_1$、$\\text{S}_2$、$\\text{M}$。"] }
  ],
  check: "逐一核对三种情况：①$\\text{S}_1$ 断开、$\\text{S}_2$ 闭合，干路断开，灯和 $\\text{M}$ 都不工作；②$\\text{S}_1$ 闭合、$\\text{S}_2$ 断开，灯亮、$\\text{M}$ 不转；③$\\text{S}_1$、$\\text{S}_2$ 都闭合，灯亮且 $\\text{M}$ 启动。全部符合。",
  scoring: ["参考分法：指示灯与电动机 $\\text{M}$ 并联 1 分；$\\text{S}_1$ 在干路、$\\text{S}_2$ 与 $\\text{M}$ 串联 1 分；电路符号规范且横平竖直、节点清晰 1 分。"],
  pitfalls: ["如果把 $\\text{S}_1$ 错画到指示灯支路里，不闭合 $\\text{S}_1$ 而闭合 $\\text{S}_2$ 时，电动机仍会转动，违背安全要求。"],
  summary: "一个开关管全部就放干路，一个开关只管一个用电器就放进那条支路。"
},

"22": {
  keys: [
    { q: "长为 l₁ = 20m 的货车做匀速直线运动", m: "货车本身长度 $l_1=20\\,\\text{m}$，过桥时不能忽略车长，且全程速度 $v$ 不变。", at: [[1, "$s_1=l_1+l_2=20\\,\\text{m}+100\\,\\text{m}=120\\,\\text{m}$"], [2, "$s_2=l_2-l_1=100\\,\\text{m}-20\\,\\text{m}=80\\,\\text{m}$"]] },
    { q: "完全通过长为 l₂ = 100m 的平直大桥，用时 t₁ = 6s", m: "“完全通过”指从车头上桥到车尾离桥，路程等于桥长加车长。", at: [[1, "$v=\\dfrac{s_1}{t_1}=\\dfrac{120\\,\\text{m}}{6\\,\\text{s}}=20\\,\\text{m/s}$"]] },
    { goal: true, q: "货车完全在桥上行驶的时间 t₂", m: "“完全在桥上”指从车尾上桥到车头刚要离桥，路程等于桥长减车长。" }
  ],
  crux: 2,
  end: [2, "$t_2=\\dfrac{s_2}{v}=\\dfrac{80\\,\\text{m}}{20\\,\\text{m/s}}=4\\,\\text{s}$"],
  answer: "(1) 20m/s；(2) 4s",
  knowledge: [
    { name: "速度公式与过桥路程", content: "$v=\\dfrac{s}{t}$（变形得 $t=\\dfrac{s}{v}$）。车辆过桥时紧盯车头位置：完全通过大桥的路程 $s_1=l_{\\text{桥}}+l_{\\text{车}}$；完全在桥上行驶的路程 $s_2=l_{\\text{桥}}-l_{\\text{车}}$。" }
  ],
  idea: "用“盯住车头走了多远”的办法先分别求出两问的路程，再用速度公式计算速度和第（2）问的时间。",
  figures: [
    {
      svg: figTruckBridge,
      caption: "盯住车头移动的距离：完全通过走桥长加车长，完全在桥上走桥长减车长",
      legend: [
        { color: "#e11d48", style: "solid", label: "第（1）问完全通过大桥的路程 $s_1=120\\,\\text{m}$" },
        { color: "#2563eb", style: "solid", label: "第（2）问完全在桥上行驶的路程 $s_2=80\\,\\text{m}$" },
        { color: "#64748b", style: "dashed", label: "货车起始位置示意图" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：求货车的速度 $v$", work: ["货车完全通过大桥（从车头刚上桥到车尾刚离开桥），车头走过的路程：$s_1=l_1+l_2=20\\,\\text{m}+100\\,\\text{m}=120\\,\\text{m}$。", "货车的速度：$v=\\dfrac{s_1}{t_1}=\\dfrac{120\\,\\text{m}}{6\\,\\text{s}}=20\\,\\text{m/s}$。"], why: "车尾离开大桥时，车头已经驶出桥尾一个车长的距离，所以路程是桥长加车长。" },
    { title: "第（2）问：求货车完全在桥上行驶的时间 $t_2$", work: ["货车完全在桥上行驶（从车尾刚上桥到车头刚到桥尾），车头走过的路程：$s_2=l_2-l_1=100\\,\\text{m}-20\\,\\text{m}=80\\,\\text{m}$。", "因货车做匀速直线运动，速度仍为 $20\\,\\text{m/s}$，所用时间：$t_2=\\dfrac{s_2}{v}=\\dfrac{80\\,\\text{m}}{20\\,\\text{m/s}}=4\\,\\text{s}$。"], why: "车尾刚上桥时，车头已经进入桥面 $20\\,\\text{m}$，距离桥尾只剩 $100\\,\\text{m}-20\\,\\text{m}=80\\,\\text{m}$。" }
  ],
  check: "多出的 $6\\,\\text{s}-4\\,\\text{s}=2\\,\\text{s}$ 正好是车头上桥到车尾上桥（$1\\,\\text{s}$）和车头离桥到车尾离桥（$1\\,\\text{s}$），$20\\,\\text{m/s}\\times2\\,\\text{s}=40\\,\\text{m}=2l_1$，合理。",
  scoring: ["参考分法：第（1）问求出 $s_1=120\\,\\text{m}$ 和 $v=20\\,\\text{m/s}$ 共 1.5 分；第（2）问求出 $s_2=80\\,\\text{m}$ 和 $t_2=4\\,\\text{s}$ 共 1.5 分。"],
  pitfalls: ["把第（1）问的路程错当成桥长 $100\\,\\text{m}$，或者把第（2）问的路程也错当成 $100\\,\\text{m}$。过桥问题一定要画简图盯住车头（或车尾）的起点和终点。"],
  summary: "过桥问题只盯车头：完全通过用“桥长 + 车长”，完全在桥上用“桥长 − 车长”。"
},

"23": {
  keys: [
    { q: "控制电路的电源电压 U₁ = 12V", m: "控制电路只有压敏电阻 $R_{\\text{F}}$ 分压，$R_{\\text{F}}$ 两端电压就是 $12\\,\\text{V}$。", at: [[1, "$R_{\\text{F}}=\\dfrac{U_1}{I_{\\text{控}}}=\\dfrac{12\\,\\text{V}}{0.1\\,\\text{A}}=120\\,\\Omega$"]] },
    { q: "通过电磁铁线圈的电流为 0.1A 时，衔铁恰好被吸下，注水系统停止工作", m: "此时控制电路电流 $I_{\\text{控}}=0.1\\,\\text{A}$，且受控电路中只剩喷淋系统工作。", at: [[1, "此时 $I_{\\text{控}}=0.1\\,\\text{A}$"], [2, "只剩喷淋系统单独工作"]] },
    { q: "电磁铁线圈的电阻忽略不计", m: "控制电路总电阻就等于压敏电阻 $R_{\\text{F}}$ 的阻值。", at: [[1, "电磁铁线圈电阻忽略不计"]] },
    { q: "受控电路电压 220V，喷淋系统始终接通，衔铁触点只控制注水系统", src: "题图甲", m: "两系统并联，各支路电压都是 $220\\,\\text{V}$ 且互不影响。", at: [[2, "$P_{\\text{喷}}=U_2I_{\\text{喷}}=220\\,\\text{V}\\times1\\,\\text{A}=220\\,\\text{W}$"], [3, "$I_{\\text{注}}=I_{\\text{总}}-I_{\\text{喷}}=2\\,\\text{A}-1\\,\\text{A}=1\\,\\text{A}$"]] },
    { q: "0～400s 电流为 2A，400～500s 电流为 1A", src: "题图乙", m: "$0\\sim400\\,\\text{s}$ 两系统并联同时工作；$400\\sim500\\,\\text{s}$ 仅喷淋系统工作，注水系统只工作了 $400\\,\\text{s}$。", at: [[2, "图乙 $400\\sim500\\,\\text{s}$ 电流较小，为 $I_{\\text{喷}}=1\\,\\text{A}$"], [3, "实际工作时间 $t_{\\text{注}}=400\\,\\text{s}$"]] },
    { goal: true, q: "500s 内注水系统消耗的电能", m: "注意注水系统在 $400\\,\\text{s}$ 时已经停止，代入的时间是 $400\\,\\text{s}$，不是 $500\\,\\text{s}$。" }
  ],
  crux: 3,
  end: [3, "$W_{\\text{注}}=U_2I_{\\text{注}}t_{\\text{注}}=220\\,\\text{V}\\times1\\,\\text{A}\\times400\\,\\text{s}=8.8\\times10^4\\,\\text{J}$"],
  answer: "(1) 120Ω；(2) 220W；(3) 8.8×10⁴J",
  knowledge: [
    { name: "欧姆定律与并联电路", content: "$R=\\dfrac{U}{I}$；并联电路中各支路电压相等且互不影响，干路总电流等于各支路电流之和。" },
    { name: "电功率与电能", content: "$P=UI$，$W=UIt$。求某个支路消耗的电能时，必须用该支路的电压、该支路的电流以及该支路**实际通电工作**的时间。" }
  ],
  idea: "先看图甲下方控制电路，直接用欧姆定律求 $R_{\\text{F}}$；再看图甲上方受控电路结构，明确喷淋系统一直通电、衔铁只开关注水系统，最后结合图乙读出电流与工作时间。",
  figures: [
    {
      svg: figQ23,
      caption: "左图：受控电路中喷淋与注水并联，衔铁触点只控制注水支路；右图：$0\\sim400\\,\\text{s}$ 喷淋与注水两系统同时工作，$400\\sim500\\,\\text{s}$ 仅喷淋工作",
      legend: [
        { color: "#2563eb", style: "solid", label: "喷淋系统支路（始终 $1\\,\\text{A}$）及 $400\\sim500\\,\\text{s}$ 仅喷淋段" },
        { color: "#e11d48", style: "solid", label: "注水系统支路（$1\\,\\text{A}$）及 $0\\sim400\\,\\text{s}$ 喷淋+注水同时工作段" },
        { color: "#64748b", style: "dashed", label: "图像关键时刻与电流读数参考线" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：求衔铁恰好被吸下时 $R_{\\text{F}}$ 的阻值", work: ["控制电路中压敏电阻 $R_{\\text{F}}$ 与电磁铁线圈串联，电磁铁线圈电阻忽略不计，此时 $I_{\\text{控}}=0.1\\,\\text{A}$。", "由欧姆定律得：$R_{\\text{F}}=\\dfrac{U_1}{I_{\\text{控}}}=\\dfrac{12\\,\\text{V}}{0.1\\,\\text{A}}=120\\,\\Omega$。"] },
    { title: "第（2）问：求喷淋系统的电功率", work: ["看图甲受控电路：开关 $\\text{S}_2$ 闭合后，喷淋系统直接接在 $220\\,\\text{V}$ 电源两端；衔铁未被吸下时，触点闭合，注水系统与喷淋系统并联；衔铁被吸下时，注水系统断开，只剩喷淋系统单独工作。", "并联总电流大、单支路电流小，所以图乙 $400\\sim500\\,\\text{s}$ 电流较小，为 $I_{\\text{喷}}=1\\,\\text{A}$。", "喷淋系统的电功率：$P_{\\text{喷}}=U_2I_{\\text{喷}}=220\\,\\text{V}\\times1\\,\\text{A}=220\\,\\text{W}$。"] },
    { title: "第（3）问：求 $500\\,\\text{s}$ 内注水系统消耗的电能", work: ["图乙 $0\\sim400\\,\\text{s}$ 干路总电流 $I_{\\text{总}}=2\\,\\text{A}$，因并联各支路互不影响，通过喷淋系统的电流仍为 $1\\,\\text{A}$，故通过注水系统的电流：$I_{\\text{注}}=I_{\\text{总}}-I_{\\text{喷}}=2\\,\\text{A}-1\\,\\text{A}=1\\,\\text{A}$。", "由图乙知，在 $500\\,\\text{s}$ 内注水系统只在 $0\\sim400\\,\\text{s}$ 工作（$400\\sim500\\,\\text{s}$ 已停止，不耗电），实际工作时间 $t_{\\text{注}}=400\\,\\text{s}$。", "注水系统消耗的电能：$W_{\\text{注}}=U_2I_{\\text{注}}t_{\\text{注}}=220\\,\\text{V}\\times1\\,\\text{A}\\times400\\,\\text{s}=8.8\\times10^4\\,\\text{J}$。"], why: "一定要把“总时间 $500\\,\\text{s}$”和“注水系统实际工作时间 $400\\,\\text{s}$”区分开。" }
  ],
  check: "整个受控电路 $500\\,\\text{s}$ 内消耗的总电能是 $220\\,\\text{V}\\times2\\,\\text{A}\\times400\\,\\text{s}+220\\,\\text{V}\\times1\\,\\text{A}\\times100\\,\\text{s}=1.98\\times10^5\\,\\text{J}$，喷淋系统 $500\\,\\text{s}$ 消耗 $220\\,\\text{W}\\times500\\,\\text{s}=1.1\\times10^5\\,\\text{J}$，总电能减去喷淋系统消耗的电能得 $1.98\\times10^5\\,\\text{J}-1.1\\times10^5\\,\\text{J}=8.8\\times10^4\\,\\text{J}$，结果完全一致。",
  scoring: ["参考分法：第（1）问 2 分（公式 1 分，代入及结果 $120\\,\\Omega$ 1 分）；第（2）问 2 分（读出 $1\\,\\text{A}$ 及公式 1 分，结果 $220\\,\\text{W}$ 1 分）；第（3）问 3 分（求出 $I_{\\text{注}}=1\\,\\text{A}$ 1 分，确定 $t_{\\text{注}}=400\\,\\text{s}$ 1 分，结果 $8.8\\times10^4\\,\\text{J}$ 1 分）。"],
  pitfalls: ["第（3）问最容易踩两个坑：一是把干路电流 $2\\,\\text{A}$ 当成注水电流；二是把 $500\\,\\text{s}$ 直接代成注水时间，忘了 $400\\sim500\\,\\text{s}$ 注水已经停止。"],
  summary: "电磁继电器配 $I\\text{-}t$ 图像题，先看清两用电器是并联还是切换，再分时段读电流和实际工作时间。"
},

"24": {
  keys: [
    { q: "重为 12N，底面积为 1×10⁻²m² 的圆柱体", m: "已知 $G=12\\,\\text{N}$、$S=1\\times10^{-2}\\,\\text{m}^2$，无水时直接求对水箱底部的压强。", at: [[1, "$p=\\dfrac{F}{S}=\\dfrac{12\\,\\text{N}}{1\\times10^{-2}\\,\\text{m}^2}=1200\\,\\text{Pa}$"]] },
    { q: "圆柱体刚好浮起", m: "刚好脱离水箱底部，水箱底部支持力为 $0$，此时浮力等于重力：$F_{\\text{浮}1}=G=12\\,\\text{N}$。", at: [[2, "$F_{\\text{浮}1}=G=12\\,\\text{N}$"]] },
    { q: "传感器底端 P 对圆柱体有 20N 的竖直向下的压力", m: "圆柱体顶部顶在传感器 $P$ 上静止，竖直向上浮力平衡向下的重力与压力之和。", at: [[3, "$F_{\\text{浮}2}=G+F_{\\text{压}}=12\\,\\text{N}+20\\,\\text{N}=32\\,\\text{N}$"]] },
    { q: "g 取 10N/kg，ρ_水 = 1.0×10³kg/m³", m: "代入阿基米德原理变形公式求浸入水中的体积。", at: [[2, "$V_{\\text{浸}}=V_{\\text{排}}=\\dfrac{F_{\\text{浮}1}}{\\rho_{\\text{水}}g}=\\dfrac{12\\,\\text{N}}{1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}}=1.2\\times10^{-3}\\,\\text{m}^3$"]] },
    { goal: true, q: "停止注水时，圆柱体受到的浮力", m: "对圆柱体做竖直方向三力受力分析。" }
  ],
  crux: 3,
  end: [3, "$F_{\\text{浮}2}=G+F_{\\text{压}}=12\\,\\text{N}+20\\,\\text{N}=32\\,\\text{N}$"],
  answer: "(1) 1200Pa；(2) $1.2\\times10^{-3}\\,\\text{m}^3$；(3) 32N",
  knowledge: [
    { name: "压强与阿基米德原理", content: "固体压强 $p=\\dfrac{F}{S}$；阿基米德原理 $F_{\\text{浮}}=\\rho_{\\text{液}}gV_{\\text{排}}$，变形得 $V_{\\text{排}}=\\dfrac{F_{\\text{浮}}}{\\rho_{\\text{液}}g}$。" },
    { name: "静止物体的竖直受力平衡", content: "静止物体所受向上的力之和等于向下的力之和。刚好浮起时 $F_{\\text{浮}}=G$；顶部受向下压力 $F_{\\text{压}}$ 时 $F_{\\text{浮}}=G+F_{\\text{压}}$。" }
  ],
  idea: "按注水的先后顺序分成三个状态处理：无水静止求固体压强、刚好浮起二力平衡求体积、顶住传感器三力平衡求浮力。",
  figures: [
    {
      svg: figQ24,
      caption: "圆柱体在刚好浮起（二力平衡）和停止注水（三力平衡）两个状态下的受力分析",
      legend: [
        { color: "#2563eb", style: "solid", label: "水对圆柱体竖直向上的浮力" },
        { color: "#e11d48", style: "solid", label: "竖直向下的重力 $G$ 和传感器压力 $F_{\\text{压}}$" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：求无水时圆柱体对水箱底部的压强", work: ["水箱内无水时，圆柱体静止在水平水箱底部，对底部的压力等于自身重力：$F=G=12\\,\\text{N}$。", "圆柱体对水箱底部的压强：$p=\\dfrac{F}{S}=\\dfrac{12\\,\\text{N}}{1\\times10^{-2}\\,\\text{m}^2}=1200\\,\\text{Pa}$。"] },
    { title: "第（2）问：求圆柱体刚好浮起时浸入水中的体积", work: ["圆柱体刚好浮起时，水箱底部对圆柱体的支持力恰好为 $0$，圆柱体竖直方向二力平衡：$F_{\\text{浮}1}=G=12\\,\\text{N}$。", "由 $F_{\\text{浮}}=\\rho_{\\text{水}}gV_{\\text{排}}$ 得此时浸入水中的体积：$V_{\\text{浸}}=V_{\\text{排}}=\\dfrac{F_{\\text{浮}1}}{\\rho_{\\text{水}}g}=\\dfrac{12\\,\\text{N}}{1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}}=1.2\\times10^{-3}\\,\\text{m}^3$。"], why: "浸入水中的体积就是排开水的体积 $V_{\\text{排}}$。" },
    { title: "第（3）问：求停止注水时圆柱体受到的浮力", work: ["停止注水时，圆柱体静止并顶在传感器底端 $P$ 上，竖直方向受到向上的浮力 $F_{\\text{浮}2}$、向下的重力 $G=12\\,\\text{N}$ 和传感器底端 $P$ 向下的压力 $F_{\\text{压}}=20\\,\\text{N}$。", "由力的平衡条件得：$F_{\\text{浮}2}=G+F_{\\text{压}}=12\\,\\text{N}+20\\,\\text{N}=32\\,\\text{N}$。"] }
  ],
  check: "由第（2）问可知圆柱体刚好浮起时浸入深度 $h=\\dfrac{V_{\\text{浸}}}{S}=\\dfrac{1.2\\times10^{-3}\\,\\text{m}^3}{1\\times10^{-2}\\,\\text{m}^2}=0.12\\,\\text{m}$，此时浮力 $12\\,\\text{N}$；继续注水让浮力增至 $32\\,\\text{N}$ 后，多出的 $32\\,\\text{N}-12\\,\\text{N}=20\\,\\text{N}$ 正好把圆柱体向上顶压在传感器 $P$ 上，数值合理。",
  scoring: ["参考分法：第（1）问 2 分（公式 1 分，结果 $1200\\,\\text{Pa}$ 1 分）；第（2）问 3 分（写出 $F_{\\text{浮}1}=G=12\\,\\text{N}$ 1 分，公式 1 分，结果 $1.2\\times10^{-3}\\,\\text{m}^3$ 1 分）；第（3）问 3 分（受力分析关系式 2 分，结果 $32\\,\\text{N}$ 1 分）。"],
  pitfalls: ["第（3）问容易错减成 $20\\,\\text{N}-12\\,\\text{N}=8\\,\\text{N}$。先画受力箭头：重力和传感器压力方向都向下，浮力方向向上，向上等于向下之和，所以是相加。"],
  summary: "浮力综合题遇到“刚好浮起”“抵住顶盖”等词，先画竖直受力分析图，再列“向上的力之和 = 向下的力之和”。"
},

"25": {
  keys: [
    { q: "平行于主光轴的平行光", m: "经凸透镜折射后会聚在焦点处，焦点到凸透镜光心的距离就是焦距 $f$。", at: [[1, "$f=60.0\\,\\text{cm}-50.0\\,\\text{cm}=10.0\\,\\text{cm}$"]] },
    { q: "图 1 透镜在 50.0cm、光斑在 60.0cm，图 2 物距大于像距", src: "题图 1、图 2", m: "图 1 刻度尺分度值 $1\\,\\text{cm}$ 要估读一位；图 2 中 $u>v$ 成倒立缩小实像。", at: [[1, "图 1 中凸透镜在 $50.0\\,\\text{cm}$ 处，光斑在 $60.0\\,\\text{cm}$ 处"], [2, "图 2 中蜡烛到凸透镜的物距 $u$ 大于光屏到凸透镜的像距 $v$"]] },
    { q: "蜡烛在逐渐变短", m: "烛焰下移，过光心的光线沿直线传播，所以光屏上的像向上移。", at: [[3, "烛焰位置向下移，像在光屏上向**上**移"]] },
    { q: "近视眼镜放在凸透镜前", m: "近视眼镜是凹透镜，对光有发散作用，使像推迟会聚到光屏后方（右方）。", at: [[4, "近视眼镜是**凹透镜**，对光有发散作用，使像成在光屏的**右方**"]] },
    { goal: true, q: "可将蜡烛向", m: "注意本题移动的是**蜡烛**而不是光屏，要使像向左回到光屏，应增大物距。" }
  ],
  crux: 4,
  answer: "(1) 10.0；(2) 缩小；(3) B；(4) 左",
  knowledge: [
    { name: "凸透镜成像规律", content: "成实像时，物距大于像距（$u>2f$）成倒立、缩小的实像；且遵循“物远像近像变小”（蜡烛远离透镜，像靠近透镜）。" },
    { name: "凹透镜的发散作用", content: "近视眼镜是凹透镜，放在凸透镜前会使光线发散、推迟会聚，像向远离凸透镜的方向（后方）移动。" }
  ],
  idea: "前两问直接从图 1 和图 2 读数与比距离；后两问画简略光路：第（3）问看“过光心光线沿直线传播”，第（4）问看清题干要移动的是**蜡烛**而不是光屏。",
  figures: [
    {
      svg: figQ25,
      caption: "左图：烛焰下移导致像上移，向下移凸透镜可使像回到光屏中央；右图：加凹透镜使像后移，把蜡烛向左移可使像前移回光屏",
      legend: [
        { color: "#2563eb", style: "solid", label: "移动后的烛焰位置与新光路" },
        { color: "#e11d48", style: "solid", label: "像的新位置与光线走向" },
        { color: "#64748b", style: "dashed", label: "主光轴及加凹透镜后像移到光屏后方的光路" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：读出焦距", work: ["图 1 中刻度尺每大格 $10\\,\\text{cm}$、分成 10 小格，分度值为 $1\\,\\text{cm}$，读数要估读到下一位。", "图 1 中凸透镜在 $50.0\\,\\text{cm}$ 处，光斑在 $60.0\\,\\text{cm}$ 处，所以焦距 $f=60.0\\,\\text{cm}-50.0\\,\\text{cm}=10.0\\,\\text{cm}$。"] },
    { title: "第（2）问：判断像的大小", work: ["图 2 中蜡烛到凸透镜的物距 $u$ 大于光屏到凸透镜的像距 $v$（满足 $u>2f$、$f<v<2f$），此时光屏上成倒立、**缩小**的实像。"] },
    { title: "第（3）问：把像调回光屏中央", work: ["蜡烛燃烧变短，烛焰位置向下移，像在光屏上向**上**移（偏到光屏上方）。", "要把像向下拉回光屏中央，可以把蜡烛上移、光屏上移，或者把**凸透镜向下移**（选 B）。"], why: "过凸透镜光心的光线传播方向不变，烛焰、光心、像的中心始终在一条直线上；蜡烛下移或光屏下移都会让像更偏上。" },
    { title: "第（4）问：放近视眼镜后移动蜡烛的方向", work: ["近视眼镜是**凹透镜**，对光有发散作用，使像成在光屏的**右方**（像距偏大）。", "现在光屏位置不动，要让像向左移回到光屏上（减小像距），根据成实像时“物远像近”的规律，必须增大物距，即把蜡烛向**左**移（远离凸透镜）。"] }
  ],
  scoring: ["参考分法：第（1）问 1 分；第（2）问 1 分；第（3）问 1 分；第（4）问 2 分。"],
  pitfalls: ["第（4）问最容易填成“右”：如果是蜡烛不动、移动**光屏**，才把光屏向右移去追像；本题移动的是**蜡烛**，必须把蜡烛向左移（物远）才能把像拉回左侧（像近）。", "第（1）问刻度尺分度值是 $1\\,\\text{cm}$，记得估读一位写成 $10.0$。"],
  summary: "加凹透镜后像往后跑：移光屏就往后追（右移），移蜡烛就往后退（左移，物远像近）。"
},

"26": {
  keys: [
    { q: "横截面积 1mm²，长度 10m", m: "材料和横截面积相同时，导体电阻与长度成正比；先测出 $10\\,\\text{m}$ 的电阻平均值，就能按比例算出 $8\\,\\Omega$ 的长度。", at: [[5, "材料和横截面积相同时，导体电阻与长度成正比"]] },
    { q: "图甲中滑动变阻器左半段电阻丝接入电路", src: "题图甲", m: "滑片向右移时接入电阻变大，所以图乙要把镍铬合金丝右端接到滑动变阻器**左下**接线柱。", at: [[1, "将镍铬合金丝右端接线柱连到滑动变阻器的**左下**接线柱"]] },
    { q: "电流表、电压表均有示数，但始终不变化", m: "两表均有示数说明不是断路、待测电阻也没短路；滑片不起作用说明滑动变阻器短路（接入电阻恒为 $0$）。", at: [[2, "两表均有示数说明电路是通路且镍铬合金丝没有短路"]] },
    { q: "电流表的示数如图丙所示", m: "图丙接“$-$”和“$0.6$”接线柱，量程 $0\\sim0.6\\,\\text{A}$，每小格 $0.02\\,\\text{A}$，指针在 $0.2\\,\\text{A}$ 右边第 4 格。", at: [[3, "$I_3=0.2\\,\\text{A}+4\\times0.02\\,\\text{A}=0.28\\,\\text{A}$"]] },
    { q: "第 1、2 次测得电阻为 10.00Ω、9.52Ω，第 3 次电压为 3.0V", src: "题干表格", m: "用 $R_3=\\dfrac{U_3}{I_3}$ 算出第 3 次电阻，再把三次电阻求平均以减小误差。", at: [[3, "$R_3=\\dfrac{U_3}{I_3}=\\dfrac{3.0\\,\\text{V}}{0.28\\,\\text{A}}\\approx10.71\\,\\Omega$"], [5, "$R_{\\text{平均}}=\\dfrac{10.00\\,\\Omega+9.52\\,\\Omega+10.71\\,\\Omega}{3}\\approx10.08\\,\\Omega$"]] },
    { goal: true, q: "制作 8Ω 的定值电阻应截取长度约为", m: "按 $10\\,\\text{m}$ 对应约 $10\\,\\Omega$ 的比例求 $8\\,\\Omega$ 对应的长度。" }
  ],
  crux: 5,
  end: [5, "$L=\\dfrac{8\\,\\Omega}{10\\,\\Omega}\\times10\\,\\text{m}=8\\,\\text{m}$"],
  answer: "(1) 将镍铬合金丝右端接线柱连至滑动变阻器左下接线柱；(2) C；(3) 0.28；10.71；(4) 电阻平均值 $R/\\Omega$；(5) 8",
  knowledge: [
    { name: "伏安法测定值电阻", content: "由 $R=\\dfrac{U}{I}$ 多次测量电压和电流并求电阻**平均值**，目的是减小测量误差；滑动变阻器必须“一上一下”串联接入。" },
    { name: "电阻与长度的关系", content: "在材料和横截面积相同时，导体的电阻与长度成正比。" }
  ],
  idea: "按实验流程逐问推进：对照甲图补齐变阻器下接线柱、用两表示数有无判断电路故障、先认量程再读电流表并算电阻、求三次电阻的平均值后按长度比例截取。",
  figures: [
    {
      svg: figQ26,
      caption: "对照图甲补连一根红色导线，使滑动变阻器滑片左侧的电阻丝接入电路",
      legend: [
        { color: "#e11d48", style: "solid", label: "补连导线：镍铬合金丝右端接滑动变阻器左下接线柱" },
        { color: "#2563eb", style: "solid", label: "接入电路的滑片左侧电阻丝（滑片右移阻值变大）" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：连接实物电路", work: ["看图甲电路图：定值电阻 $R$ 右端接滑动变阻器左端，滑片 $P$ 连右端接开关 $\\text{S}$，接入的是滑片左边的电阻丝。", "图乙中开关 $\\text{S}$ 右端已经接在滑动变阻器右上接线柱，因此将镍铬合金丝右端接线柱连到滑动变阻器的**左下**接线柱，导线不交叉且与图甲完全一致。"] },
    { title: "第（2）问：判断电路故障", work: ["两表均有示数说明电路是通路且镍铬合金丝没有短路（排除 A、B、D）。", "移动滑片时两表示数始终不变，说明滑动变阻器未能改变电路电阻，故障原因是**滑动变阻器短路**（选 C）。"], why: "如果镍铬合金丝短路，电压表示数为 $0$；如果任一元件断路，串联电路电流表示数为 $0$。" },
    { title: "第（3）问：读电流表并算第三次电阻", work: ["图丙电流表接“$-$”和“$0.6$”，量程为 $0\\sim0.6\\,\\text{A}$，分度值为 $0.02\\,\\text{A}$，指针在 $0.2\\,\\text{A}$ 右侧第 4 小格，故 $I_3=0.2\\,\\text{A}+4\\times0.02\\,\\text{A}=0.28\\,\\text{A}$。", "表格第 3 次电压 $U_3=3.0\\,\\text{V}$，电阻 $R_3=\\dfrac{U_3}{I_3}=\\dfrac{3.0\\,\\text{V}}{0.28\\,\\text{A}}\\approx10.71\\,\\Omega$。"] },
    { title: "第（4）问：完善表格设计", work: ["测定值电阻阻值时，多次测量的目的是求平均值减小误差，所以表格还应增加一栏：**电阻平均值** $R/\\Omega$。"] },
    { title: "第（5）问：计算截取的长度", work: ["这捆 $10\\,\\text{m}$ 长镍铬合金丝的电阻平均值：$R_{\\text{平均}}=\\dfrac{10.00\\,\\Omega+9.52\\,\\Omega+10.71\\,\\Omega}{3}\\approx10.08\\,\\Omega$，约为 $10\\,\\Omega$。", "材料和横截面积相同时，导体电阻与长度成正比，制作 $8\\,\\Omega$ 定值电阻需截取的长度：$L=\\dfrac{8\\,\\Omega}{10\\,\\Omega}\\times10\\,\\text{m}=8\\,\\text{m}$。"], why: "按未四舍五入的 $10.08\\,\\Omega$ 计算得 $\\dfrac{8\\,\\Omega}{10.08\\,\\Omega}\\times10\\,\\text{m}\\approx7.94\\,\\text{m}$，约等于 $8\\,\\text{m}$。" }
  ],
  scoring: ["参考分法：第（1）问连线正确且不交叉 2 分；第（2）问 1 分；第（3）问每空 1 分共 2 分；第（4）问 1 分；第（5）问 2 分。"],
  pitfalls: ["第（3）问读电流表容易错看成上排量程的 $1.4\\,\\text{A}$，一定要先看下面连的是“$0.6$”接线柱。", "第（4）问不要漏写物理量符号和单位，写“电阻平均值 $R/\\Omega$”最规范。"],
  summary: "测电阻实验记住三点：滑片接法看电路图、故障排查先看电流表有无示数、定值电阻多次测量求平均值。"
},

"27": {
  keys: [
    { q: "高度越大势能越大", m: "重力势能转化为动能，质量不变时动能越大速度越大。", at: [[1, "转化为的动能就越大，小车下滑速度**越大**"]] },
    { q: "在小车内放置不同数量的钩码，分别从高度相同的同一斜面的顶端由静止释放", m: "控制斜面高度、长度和初速度相同，只改变小车总质量。", at: [[2, "路程和时间都相同，即速度相同，说明从斜面下滑物体的快慢与质量**无关**"]] },
    { q: "释放时推了一下小车", m: "小车出发前就有了初速度，初始动能增大，下滑时间变短。", at: [[2, "给小车附加了初速度，使小车的动能**增大**"]] },
    { q: "高度相同、长度不同的不同斜面", m: "斜面长度不同导致小车通过的路程不同，不能只比时间来判快慢。", at: [[3, "小车滑过的**路程不同**"]] },
    { q: "在斜面长度相同的条件下", m: "长度一定时，倾角越大斜面越高，与已验证的猜想二（斜面高度）重复。", at: [[4, "斜面长度相同时，倾角越大，斜面的高度**越大**"]] }
  ],
  crux: 3,
  answer: "(1) 越大；(2) 增大；无关；错误；(3) 不同；(4) 不需；越大",
  knowledge: [
    { name: "控制变量法与比较运动快慢", content: "探究多个因素对运动快慢的影响时，每次只改变一个因素，其余因素保持不变；比较运动快慢时，只有路程相同才能直接比时间，路程不同必须算出速度 $v=\\dfrac{s}{t}$。" }
  ],
  idea: "紧扣“重力势能转化为动能”和“控制变量法”两个核心，逐问检查实验操作有没有多变了不该变的量，再从表格数据得出结论。",
  steps: [
    { title: "第（1）问：分析高度对下滑速度的影响", work: ["同一小车质量不变，斜面高度越大，重力势能越大，下滑时转化为的动能就越大，小车下滑速度**越大**，由此断定猜想二正确。"] },
    { title: "第（2）问：分析错误操作与表格结论", work: ["第 3 次释放时推了一下小车，给小车附加了初速度，使小车的动能**增大**，所以时间缩短为 $2.0\\,\\text{s}$。", "修正错误重新由静止释放后，表格中 4 次实验钩码质量分别为 $0\\,\\text{g}$、$50\\,\\text{g}$、$100\\,\\text{g}$、$150\\,\\text{g}$，而时间都是 $2.5\\,\\text{s}$。", "同一斜面上路程和时间都相同，即速度相同，说明从斜面下滑物体的快慢与质量**无关**，猜想一是**错误**的。"] },
    { title: "第（3）问：评估猜想三的探究方案", work: ["更换长度不同的斜面后，小车滑过的**路程不同**，不能只凭下滑时间不同就断定速度不同，必须测出路程和时间并分别算出速度才能比较。"] },
    { title: "第（4）问：判断是否有必要探究倾角", work: ["斜面长度相同时，倾角越大，斜面的高度**越大**。", "第（1）问已经得出下滑快慢与斜面高度有关，因此在长度相同时倾角的影响和高度的影响是同一回事，**不需**要再重复探究。"] }
  ],
  scoring: ["参考分法：本大题共 7 空，每空 1 分。"],
  pitfalls: ["第（2）问不要被表中未修正的第 3 次数据 $2.0\\,\\text{s}$ 误导，题干已经说明修正重测后时间仍为 $2.5\\,\\text{s}$。", "第（4）问要注意前提“在斜面长度相同的条件下”：长度一定时，倾角和高度是一一对应的。"],
  summary: "比较快慢先看路程相不相同，路程不同必须算速度；评估新猜想时先看新猜想是不是已验证因素的另一种说法。"
}

} };
})();
