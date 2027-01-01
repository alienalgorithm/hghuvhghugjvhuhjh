/* 2024年1月济南市高新区九年级上学期期末物理真题卷 · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", GRAY = "#64748b";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.5}" fill="${c || INK}"/>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${-10 * s},${-4.2 * s} L${-10 * s},${4.2 * s} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const arr = (x1, y1, x2, y2, c, w) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w || 2.2}" stroke-linecap="round"/>${head(x2, y2, d, c, 0.9)}`; };
const dim = (x1, y1, x2, y2, c) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.8"/>${head(x2, y2, d, c, 0.8)}${head(x1, y1, d + 180, c, 0.8)}`; };
const lamp = (cx, cy, r, c) => { const d = (r * 0.707).toFixed(1); return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${c || INK}" stroke-width="1.8"/><path d="M${cx - d},${cy - d} L${cx + +d},${cy + +d} M${cx + +d},${cy - d} L${cx - d},${cy + +d}" stroke="${c || INK}" stroke-width="1.6"/>`; };
const swH = (x, y, c, open) => `<line x1="${x}" y1="${y}" x2="${x + 34}" y2="${open ? y - 16 : y}" stroke="${c || INK}" stroke-width="2.1" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3.2" fill="#fff" stroke="${c || INK}" stroke-width="1.6"/><circle cx="${x + 36}" cy="${y}" r="3.2" fill="#fff" stroke="${c || INK}" stroke-width="1.6"/>`;
const batH = (xPos, xNeg, y) => `<line x1="${xPos}" y1="${y - 16}" x2="${xPos}" y2="${y + 16}" stroke="${INK}" stroke-width="1.8"/><line x1="${xNeg}" y1="${y - 9}" x2="${xNeg}" y2="${y + 9}" stroke="${INK}" stroke-width="4.2"/>`;

/* 第 7 题：有线电报机并联等效电路与挡板 AA′ */
const figQ7 = svg(444, 244,
  `<rect x="18" y="34" width="194" height="194" rx="8" fill="#f8fafc" stroke="none"/>` +
  `<rect x="232" y="34" width="194" height="194" rx="8" fill="#f8fafc" stroke="none"/>` +
  `<line x1="222" y1="18" x2="222" y2="228" stroke="${GRAY}" stroke-width="2" stroke-dasharray="7 5"/>` +
  `<path d="M52,124 H134 M146,124 H392" ${W}/>` +
  `${batH(134, 146, 124)}` +
  `<path d="M52,124 V64 H92 M128,64 H302 M332,64 H392 V124" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M52,124 V192 H96 M126,192 H294 M330,192 H392 V124" fill="none" stroke="${BLUE}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>` +
  `${swH(92, 64, RED, true)}${lamp(317, 64, 15, RED)}` +
  `${lamp(111, 192, 15, BLUE)}${swH(294, 192, BLUE, true)}` +
  `${dot(52, 124, 4)}${dot(392, 124, 4)}` +
  `${tx(110, 90, "S₁", RED, 15, "middle")}${tx(317, 98, "L₂", RED, 15, "middle")}` +
  `${tx(111, 166, "L₁", BLUE, 15, "middle")}${tx(312, 218, "S₂", BLUE, 15, "middle")}` +
  `${tx(140, 156, "电源", INK, 13, "middle")}` +
  `${it(234, 44, "A'", GRAY, 15)}${it(234, 234, "A", GRAY, 15)}` +
  `${tx(114, 22, "挡板左侧（控 S₁，看 L₁）", INK, 13, "middle")}` +
  `${tx(332, 22, "挡板右侧（控 S₂，看 L₂）", INK, 13, "middle")}`
);

/* 第 8 题：电子量角器原理分析图 */
const figQ8 = svg(430, 250,
  `<g ${W}><path d="M108,154 H52 V220 H112 M148,220 H198 M209,220 H374 V154 H316"/></g>` +
  `${batH(198, 209, 220)}${swH(112, 220, INK, false)}` +
  `<path d="M108,154 A104,104 0 0 1 145.1,74.3" fill="none" stroke="${RED}" stroke-width="3.2" stroke-linecap="round"/>` +
  `<path d="M145.1,74.3 A104,104 0 0 1 316,154" fill="none" stroke="${BLUE}" stroke-width="2.8" stroke-linecap="round"/>` +
  `<path d="M108,154 H144 M176,154 H212" ${W}/>` +
  `<circle cx="160" cy="154" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${tx(160, 160, "V", INK, 16, "middle")}` +
  `${arr(212, 154, 148.5, 78.3, INK, 2.2)}` +
  `<path d="M168,42 A118,118 0 0 1 246,39" fill="none" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="5 3"/>` +
  `${head(252, 41, 14, GRAY, 0.85)}` +
  `${head(52, 184, -90, BLUE, 0.9)}${head(242, 54, 16, BLUE, 0.9)}${head(374, 190, 90, BLUE, 0.9)}` +
  `${dot(108, 154, 4)}${dot(316, 154, 4)}${dot(212, 154, 3.5)}` +
  `${it(100, 176, "A", INK, 16, "middle")}${it(322, 176, "B", INK, 16, "middle")}${it(214, 176, "O", INK, 16, "middle")}` +
  `${it(132, 68, "P", INK, 16, "middle")}${tx(130, 206, "S", INK, 15, "middle")}` +
  `${tx(212, 24, "滑片 P 顺时针转动", GRAY, 13, "middle")}` +
  `${tx(68, 102, "V 测弧 AP", RED, 13, "middle")}` +
  `${tx(346, 86, "电流走全弧 AB", BLUE, 13, "middle")}`
);

/* 第 9 题：串联电路断路排查等效图 */
const figQ9 = svg(440, 224,
  `<g ${W}><path d="M196,42 H56 V92 M56,128 V174 H146 M174,174 H296 M324,174 H384 V42 H208"/></g>` +
  `${batH(196, 208, 42)}` +
  `<line x1="56" y1="92" x2="56" y2="128" stroke="${INK}" stroke-width="2.2"/>` +
  `<circle cx="56" cy="92" r="3.4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="56" cy="128" r="3.4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `${dot(132, 174, 3.4)}${dot(188, 174, 3.6, BLUE)}${dot(188, 42, 3.6, BLUE)}` +
  `${tx(68, 114, "开关", INK, 13)}` +
  `${lamp(160, 174, 14, INK)}${lamp(310, 174, 14, INK)}` +
  `<path d="M150,164 L170,184 M170,164 L150,184" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M188,42 V174" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-dasharray="6 4"/>` +
  `<path d="M188,174 H296 M324,174 H384 V42 H208" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-opacity="0.55"/>` +
  `${head(188, 112, 90, BLUE, 0.9)}${head(246, 174, 0, BLUE, 0.9)}${head(384, 108, -90, BLUE, 0.9)}` +
  `${tx(184, 28, "+", INK, 16, "middle")}${tx(220, 28, "−", INK, 16, "middle")}` +
  `${tx(38, 68, "导线①", INK, 13, "end")}${tx(38, 156, "导线②", INK, 13, "end")}` +
  `${it(42, 96, "A", INK, 15, "end")}${it(42, 132, "B", INK, 15, "end")}` +
  `${it(132, 196, "C", INK, 15, "middle")}${it(188, 196, "D", INK, 15, "middle")}` +
  `${tx(160, 152, "L₁", INK, 15, "middle")}${tx(160, 214, "断路处", RED, 13, "middle")}` +
  `${tx(310, 152, "L₂", BLUE, 15, "middle")}${tx(310, 206, "接 D 时形成通路发光", BLUE, 13, "middle")}` +
  `${tx(284, 106, "完好导线从正极接 D", BLUE, 13, "middle")}`
);

/* 第 18 题：车库积水自动报警器电磁继电器原理分析图 */
const figQ18 = svg(456, 240,
  `<rect x="14" y="182" width="76" height="10" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/>` +
  `<rect x="24" y="152" width="16" height="24" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="56" y="152" width="16" height="24" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M32,152 V46 H108 V176 H236 V146 H224 M64,152 V80 H98 V198 H152 M176,198 H244 V116 H224" ${W}/>` +
  `<circle cx="156" cy="198" r="3.5" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="172" cy="198" r="3.5" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="134" y="156" width="96" height="6" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>` +
  `<rect x="166" y="88" width="8" height="68" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/>` +
  `<rect x="198" y="110" width="26" height="46" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M198,118 H224 M198,126 H224 M198,134 H224 M198,142 H224" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M148,96 L142,104 L154,112 L142,120 L154,128 L142,136 L154,144 L148,156" fill="none" stroke="${BLUE}" stroke-width="1.8"/>` +
  `<line x1="138" y1="92" x2="282" y2="92" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>` +
  `${dot(170, 92, 4)}` +
  `<rect x="282" y="86" width="18" height="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="286" y="66" width="10" height="8" fill="${BLUE}"/>` +
  `<rect x="286" y="110" width="10" height="8" fill="${RED}"/>` +
  `<path d="M291,66 V52 H332 M414,52 H442 V198 H372 M291,118 V136 H332 M414,136 H442 M282,92 H272 V198 H348" ${W}/>` +
  `<circle cx="352" cy="198" r="3.5" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="368" cy="198" r="3.5" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="332" y="38" width="82" height="28" rx="4" fill="#dbeafe" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="332" y="122" width="82" height="28" rx="4" fill="#ffe4e6" stroke="${RED}" stroke-width="2"/>` +
  `${arr(126, 108, 126, 144, BLUE, 2)}${arr(258, 78, 258, 54, BLUE, 2)}` +
  `${arr(258, 98, 258, 126, RED, 2)}` +
  `${tx(52, 210, "车库地面", INK, 13, "middle")}` +
  `${tx(164, 222, "控制电源", INK, 13, "middle")}${tx(360, 222, "工作电源", INK, 13, "middle")}` +
  `${tx(206, 80, "衔铁", INK, 14, "middle")}` +
  `${tx(373, 57, "A (LED灯)", BLUE, 14, "middle")}${tx(373, 141, "B (电铃)", RED, 14, "middle")}` +
  `${tx(260, 42, "无积水接 A", BLUE, 12, "middle")}${tx(362, 172, "有积水吸下接 B", RED, 12, "middle")}`
);

/* 第 20 题作图题：空气炸锅电路图 */
const figQ20 = svg(440, 226,
  `<rect x="14" y="12" width="412" height="202" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  `<g ${W}><path d="M68,92 V54 H114 M150,54 H254 M290,54 H378 V182 H68 V136"/></g>` +
  `<path d="M68,54 H114" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
  `${swH(114, 54, RED, true)}` +
  `<path d="M150,54 H186" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
  `<path d="M186,54 V126 H212 M248,126 H276 M336,126 H378" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `${swH(212, 126, BLUE, true)}` +
  `<rect x="276" y="116" width="60" height="20" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  `<circle cx="272" cy="54" r="18" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="68" cy="96" r="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="68" cy="132" r="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${dot(186, 54, 4)}${dot(378, 126, 4)}` +
  `${tx(68, 119, "电源", INK, 15, "middle")}` +
  `${tx(132, 78, "S₁", RED, 16, "middle")}` +
  `${tx(272, 60, "M", INK, 17, "middle")}` +
  `${tx(230, 150, "S₂", BLUE, 16, "middle")}` +
  `${it(306, 108, "R", BLUE, 16, "middle")}`
);

/* 第 21 题作图题：电热水壶安全用电接线图 */
const figQ21 = svg(460, 260,
  `<path d="M62,102 C62,48 166,48 166,102" fill="none" stroke="${INK}" stroke-width="2.4"/>` +
  `<path d="M62,102 H166 C188,108 192,130 192,158 C192,198 172,216 114,216 C56,216 40,198 40,158 C40,130 44,108 62,102 z" fill="#f8fafc" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M40,156 C24,148 22,126 16,120 C26,122 36,126 42,134" fill="#f8fafc" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="82" y="88" width="64" height="14" rx="4" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="114" cy="83" r="5" fill="#e5e7eb" stroke="${INK}" stroke-width="1.5"/>` +
  `<path d="M66,134 H78 M116,134 H134 M173,134 H216 M66,134 V192 H86 M142,192 H164 V166 H216 M183,196 H216" ${W}/>` +
  `<rect x="78" y="128" width="38" height="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="78" y1="134" x2="116" y2="134" stroke="${INK}" stroke-width="1.2"/>` +
  `${swH(134, 134, INK, true)}` +
  `<rect x="86" y="186" width="56" height="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="314" y="54" width="104" height="88" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M366,60 C398,60 410,80 410,104 C410,122 396,132 388,140 V154 H344 V140 C336,132 322,122 322,104 C322,80 334,60 366,60 z" fill="#f8fafc" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="366" y1="74" x2="366" y2="96" stroke="${GREEN}" stroke-width="3.2" stroke-linecap="round"/>` +
  `<line x1="342" y1="100" x2="352" y2="116" stroke="${BLUE}" stroke-width="3.2" stroke-linecap="round"/>` +
  `<line x1="390" y1="100" x2="380" y2="116" stroke="${RED}" stroke-width="3.2" stroke-linecap="round"/>` +
  `<path d="M366,96 V154 M352,116 V154 M380,116 V154" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M216,134 H266 V22 H442 V240 H380 V154" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M216,166 H352 V154" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M216,196 H366 V154" fill="none" stroke="${GREEN}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `${tx(97, 155, "保险丝", INK, 12, "middle")}${tx(114, 180, "电热丝", INK, 12, "middle")}` +
  `${tx(206, 114, "外壳", INK, 13, "middle")}${tx(296, 92, "插", INK, 15, "middle")}${tx(296, 114, "座", INK, 15, "middle")}` +
  `${tx(380, 84, "地", GREEN, 12)}${tx(332, 158, "零", BLUE, 12, "middle")}${tx(402, 158, "火", RED, 12, "middle")}`
);

/* 第 22 题：燃气热水器水温—时间图像读点图 */
const figQ22 = svg(460, 246,
  `<g ${W}><path d="M58,204 V24 M58,204 H426"/></g>` +
  `${head(58, 18, -90, INK)}${head(432, 204, 0, INK)}` +
  `<path d="M58,204 C86,174 120,150 160,132 C196,115 228,99 262,84 C298,71 332,65 364,60 C382,57 396,55 410,53" fill="none" stroke="${INK}" stroke-width="2.3"/>` +
  `<g fill="none" stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4"><path d="M58,132 H160 V204 M58,60 H364 V204"/></g>` +
  `<path d="M58,84 H262 V204" fill="none" stroke="${RED}" stroke-width="1.9" stroke-dasharray="6 4"/>` +
  `${dot(58, 204, 4.5, RED)}${dot(262, 84, 5, RED)}` +
  `${dim(272, 86, 272, 202, RED)}` +
  `${tx(50, 208, "20", RED, 14, "end")}${tx(50, 136, "50", INK, 14, "end")}${tx(50, 88, "70", RED, 14, "end")}${tx(50, 64, "80", INK, 14, "end")}` +
  `${tx(58, 224, "0", INK, 14, "middle")}${tx(160, 224, "2", INK, 14, "middle")}${tx(262, 224, "4", RED, 14, "middle")}${tx(364, 224, "6", INK, 14, "middle")}` +
  `${tx(70, 26, "温度/℃", INK, 14)}${tx(420, 226, "时间/min", INK, 14, "middle")}` +
  `${tx(279, 146, 'Δ<tspan font-style="italic">t</tspan>=70℃−20℃', RED, 12)}${tx(295, 166, "=50℃", RED, 12)}`
);

/* 第 23 题：并联电路电流分配图 */
const figQ23 = svg(430, 236,
  `<g ${W}><path d="M56,112 V186 H144 M156,186 H236 M272,186 H356 V164 M356,132 V112"/></g>` +
  `<path d="M56,112 V46 H174 M238,46 H356 V112" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
  `<path d="M56,112 H190 M222,112 H356" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` +
  `<rect x="174" y="36" width="64" height="20" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  `${lamp(206, 112, 16, BLUE)}` +
  `<circle cx="356" cy="148" r="16" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `${batH(156, 144, 186)}${swH(236, 186, INK, false)}` +
  `${dot(56, 112, 4)}${dot(356, 112, 4)}` +
  `${head(296, 46, 180, RED, 0.9)}${head(296, 112, 180, BLUE, 0.9)}${head(356, 174, -90, INK, 0.9)}` +
  `${tx(356, 154, "A", INK, 16, "middle")}${tx(254, 174, "S", INK, 15, "middle")}` +
  `${it(206, 74, "R", RED, 16, "middle")}${tx(206, 146, "L", BLUE, 16, "middle")}` +
  `${it(150, 222, 'U<tspan font-style="normal"> = 6 V</tspan>', INK, 14, "middle")}` +
  `${tx(380, 154, "0.8 A", INK, 14)}` +
  `${it(298, 30, 'I<tspan font-size="11" dy="4">R</tspan><tspan dy="-4" font-style="normal"> = 0.2 A</tspan>', RED, 14, "middle")}` +
  `${it(298, 96, 'I<tspan font-size="11" dy="4" font-style="normal">L</tspan><tspan dy="-4" font-style="normal"> = 0.6 A</tspan>', BLUE, 14, "middle")}`
);

/* 第 24 题：高温档与低温档两档等效电路对比图 */
const figQ24 = svg(460, 226,
  `<rect x="10" y="34" width="212" height="180" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>` +
  `<rect x="238" y="34" width="212" height="180" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2"/>` +
  `${tx(116, 22, "高温档（仅 R₁ 工作）", RED, 14, "middle")}` +
  `${tx(344, 22, "低温档（R₁ 与 R₂ 串联）", BLUE, 14, "middle")}` +
  /* 左图：高温档 */
  `<path d="M126,64 H140 M184,64 H202 V102" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
  `<rect x="140" y="56" width="44" height="16" fill="#fff" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
  `<path d="M74,174 H34 V102 H80 M126,102 H202 V174 H168 M116,174 H84" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<line x1="80" y1="102" x2="126" y2="102" stroke="${RED}" stroke-width="2.6"/>` +
  `<rect x="116" y="165" width="52" height="18" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  `${batH(84, 74, 174)}${dot(80, 102, 3.2, RED)}${dot(126, 102, 3.2, RED)}${dot(126, 64, 3, GRAY)}${dot(126, 134, 3, GRAY)}${dot(202, 102, 3.5, RED)}` +
  `${tx(102, 94, "高温", RED, 12, "middle")}${it(162, 50, 'R<tspan font-style="normal">₂（未接入）</tspan>', GRAY, 12, "middle")}` +
  `${it(142, 158, 'R<tspan font-style="normal">₁ = 16 Ω</tspan>', RED, 13, "middle")}${tx(79, 204, "24 V", INK, 13, "middle")}${it(168, 204, 'I<tspan font-size="10" dy="3" font-style="normal">高</tspan><tspan dy="-3" font-style="normal"> = 1.5 A</tspan>', RED, 13, "middle")}` +
  /* 右图：低温档 */
  `<path d="M354,102 H430" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
  `<path d="M302,174 H262 V102 H308 M354,64 H368 M412,64 H430 V174 H396 M344,174 H312" fill="none" stroke="${BLUE}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<line x1="308" y1="102" x2="354" y2="64" stroke="${BLUE}" stroke-width="2.6"/>` +
  `<rect x="368" y="56" width="44" height="16" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="344" y="165" width="52" height="18" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  `${batH(312, 302, 174)}${dot(308, 102, 3.2, BLUE)}${dot(354, 64, 3.2, BLUE)}${dot(354, 102, 3, GRAY)}${dot(354, 134, 3, GRAY)}${dot(430, 102, 3.5, BLUE)}` +
  `${tx(326, 56, "低温", BLUE, 12, "middle")}${it(390, 50, 'R<tspan font-style="normal">₂</tspan>', BLUE, 13, "middle")}` +
  `${it(370, 158, 'R<tspan font-style="normal">₁ = 16 Ω</tspan>', BLUE, 13, "middle")}${tx(307, 204, "24 V", INK, 13, "middle")}${it(394, 204, 'I<tspan font-size="10" dy="3" font-style="normal">低</tspan><tspan dy="-3" font-style="normal"> = 1 A</tspan>', BLUE, 13, "middle")}`
);

/* 第 25 题：温度—时间图像分析（对应图 C） */
const figQ25 = svg(420, 236,
  `<g stroke="#cbd5e1" stroke-width="1">` +
  `${[1, 2, 3, 4].map((i) => `<line x1="${66 + i * 54}" y1="42" x2="${66 + i * 54}" y2="194"/>`).join("")}` +
  `${[1, 2, 3, 4].map((i) => `<line x1="66" y1="${194 - i * 38}" x2="282" y2="${194 - i * 38}"/>`).join("")}` +
  `</g>` +
  `<g ${W}><path d="M66,194 V24 M66,194 H324"/></g>` +
  `${head(66, 18, -90, INK)}${head(330, 194, 0, INK)}` +
  `<line x1="66" y1="156" x2="228" y2="42" stroke="${RED}" stroke-width="2.4"/>` +
  `<line x1="66" y1="156" x2="228" y2="99" stroke="${BLUE}" stroke-width="2.4"/>` +
  `<line x1="228" y1="42" x2="228" y2="194" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  `<line x1="66" y1="156" x2="314" y2="156" stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
  `${dot(228, 42, 4.2, RED)}${dot(228, 99, 4.2, BLUE)}` +
  `${dim(264, 44, 264, 154, RED)}${dim(296, 101, 296, 154, BLUE)}` +
  `${tx(56, 208, "O", INK, 14, "end")}${tx(76, 26, "温度", INK, 14)}${tx(328, 214, "时间", INK, 14, "middle")}` +
  `${tx(228, 214, "相同时间", GRAY, 13, "middle")}` +
  `${tx(186, 52, "食用油", RED, 14, "end")}${tx(204, 128, "水", BLUE, 14, "end")}` +
  `<line x1="264" y1="72" x2="302" y2="72" stroke="${RED}" stroke-width="1" stroke-dasharray="3 2"/>` +
  `${tx(306, 76, "油温升大", RED, 13)}${tx(306, 132, "水温升小", BLUE, 13)}`
);

/* 第 26(1) 题：伏安法测电阻实物电路连线图 */
const figQ26 = svg(460, 332,
  /* 6V 电池组（左上） */
  `<rect x="86" y="34" width="64" height="44" rx="4" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<line x1="107" y1="34" x2="107" y2="56" stroke="${INK}" stroke-width="1.2"/>` +
  `<line x1="129" y1="34" x2="129" y2="56" stroke="${INK}" stroke-width="1.2"/>` +
  `<rect x="90" y="56" width="56" height="18" rx="2" fill="#fff"/>` +
  `${tx(118, 70, "6V电源", INK, 12, "middle")}${tx(80, 32, "+", INK, 15, "middle")}${tx(158, 32, "−", INK, 15, "middle")}` +
  `${dot(86, 46, 3.8)}${dot(150, 46, 3.8)}` +
  /* 开关（左中） */
  `<rect x="22" y="136" width="76" height="18" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="38" y1="145" x2="72" y2="122" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
  `${dot(38, 145, 3.8)}${dot(82, 145, 3.8)}${tx(42, 170, "开关", INK, 12, "middle")}` +
  /* 滑动变阻器（左下） */
  `<rect x="34" y="218" width="148" height="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="52" y="211" width="24" height="14" rx="2" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>` +
  `<line x1="64" y1="225" x2="64" y2="236" stroke="${INK}" stroke-width="2"/>` +
  `<rect x="48" y="236" width="120" height="24" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="${Array.from({ length: 12 }, (_, i) => `M${58 + i * 9},237 V259`).join(" ")}" stroke="#4b5563" stroke-width="1.1"/>` +
  `<path d="M40,218 V264 M176,218 V264" stroke="${INK}" stroke-width="2"/>` +
  `${dot(40, 222, 4)}${dot(176, 222, 4)}${dot(48, 260, 4)}${dot(168, 260, 4)}` +
  `${tx(48, 278, "A", INK, 13, "middle")}${tx(168, 278, "B", INK, 13, "middle")}${tx(64, 204, "P", INK, 13, "middle")}` +
  /* 电压表（中上，标签放接线柱上方避免导线压字） */
  `<rect x="206" y="18" width="94" height="72" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="214" y="24" width="78" height="30" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` +
  `<path d="M226,46 Q253,30 280,46" fill="none" stroke="${INK}" stroke-width="1.2"/>` +
  `${tx(253, 50, "V", INK, 15, "middle")}` +
  `${tx(223, 68, "−", INK, 12, "middle")}${tx(253, 68, "3", INK, 12, "middle")}${tx(283, 68, "15", INK, 12, "middle")}` +
  `${dot(223, 82, 3.8)}${dot(253, 82, 3.8)}${dot(283, 82, 3.8)}` +
  /* 小灯泡（右上） */
  `<rect x="348" y="138" width="80" height="18" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="388" cy="124" r="14" fill="#fff" stroke="${INK}" stroke-width="1.7"/>` +
  `<path d="M382,134 C382,122 394,122 394,134" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
  `${dot(362, 147, 3.8)}${dot(414, 147, 3.8)}${tx(388, 174, "小灯泡", INK, 12, "middle")}` +
  /* 电流表（中下，标签放接线柱上方避免导线压字） */
  `<rect x="228" y="176" width="94" height="72" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="236" y="182" width="78" height="30" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` +
  `<path d="M248,204 Q275,188 302,204" fill="none" stroke="${INK}" stroke-width="1.2"/>` +
  `${tx(275, 208, "A", INK, 15, "middle")}` +
  `${tx(245, 226, "−", INK, 12, "middle")}${tx(275, 226, "0.6", INK, 12, "middle")}${tx(305, 226, "3", INK, 12, "middle")}` +
  `${dot(245, 240, 3.8)}${dot(275, 240, 3.8)}${dot(305, 240, 3.8)}` +
  /* 原图已有黑线 */
  `<g fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round">` +
  `<path d="M86,46 C48,58 32,94 38,145"/>` +
  `<path d="M150,46 C190,86 196,178 245,240"/>` +
  `<path d="M223,82 C223,120 292,147 362,147"/>` +
  `</g>` +
  /* 补画的四根红线（零交叉、零压字） */
  `<g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round">` +
  `<path d="M82,145 C92,182 50,186 40,222"/>` +
  `<path d="M168,260 C214,316 368,318 422,268 C446,242 446,180 414,147"/>` +
  `<path d="M283,82 C340,80 418,90 414,147"/>` +
  `<path d="M275,240 C282,286 346,284 362,147"/>` +
  `</g>` +
  `${tx(102, 178, "①", RED, 15, "middle")}` +
  `${tx(292, 322, "② 接 B 柱与灯右端", RED, 13, "middle")}` +
  `${tx(358, 72, "③ 选 15V", RED, 13, "middle")}` +
  `${tx(374, 250, "④ 选 0.6A", RED, 13, "middle")}`
);

/* 第 27 题：电磁感应切割磁感线方向示意图 */
const figQ27 = svg(456, 226,
  /* 蹄形磁体 */
  `<path d="M40,38 H182 V64 H64 V162 H182 V188 H40 z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` +
  `<rect x="86" y="38" width="96" height="26" fill="#fecdd3" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="86" y="162" width="96" height="26" fill="#bfdbfe" stroke="${INK}" stroke-width="1.6"/>` +
  `${tx(134, 57, "N", INK, 16, "middle")}${tx(134, 181, "S", INK, 16, "middle")}` +
  /* 磁感线（蓝色竖直向下，严格位于 N、S 极面内） */
  `<g stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="5 3">` +
  `${[104, 136, 168].map((x) => `<line x1="${x}" y1="66" x2="${x}" y2="154"/>${head(x, 160, 90, BLUE, 0.75)}`).join("")}` +
  `</g>` +
  /* 导体棒 AB */
  `<line x1="98" y1="130" x2="164" y2="98" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
  `${it(94, 154, "A", INK, 16, "middle")}${it(178, 82, "B", INK, 16, "middle")}` +
  /* 红色：左右切割运动 */
  `${arr(156, 118, 220, 118, RED, 2.4)}${arr(104, 116, 70, 116, RED, 2.4)}` +
  /* 绿色：上下运动 + 平行于 AB 的前后运动箭头 */
  `${arr(122, 108, 122, 74, GREEN, 2.2)}${arr(122, 122, 122, 154, GREEN, 2.2)}` +
  `${arr(168, 102, 208, 83, GREEN, 2.2)}${arr(94, 134, 68, 147, GREEN, 2.2)}` +
  /* 右侧文字说明 */
  `${tx(242, 52, "磁感线：竖直向下", BLUE, 13)}` +
  `${tx(242, 86, "沿 AB 自身方向前后运动", GREEN, 13)}` +
  `${tx(242, 104, "及上下运动：不切割磁感线", GREEN, 13)}` +
  `${tx(242, 138, "左、右运动：切割磁感线", RED, 13)}` +
  `${tx(242, 156, "闭合电路产生感应电流", RED, 13)}`
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-gaoxin-fin-2024"] = { q: {
"1": {
  keys: [
    { q: "电话、电视、广播等的信号及数据文件都可以在光纤中传播", m: "光纤用来远距离传输各种信息信号，核心作用是通信。", at: [["idea", "高速传输电话、电视、广播等信号"], ["C", "利用光信号传输信息，即用来通信"]] },
    { goal: true, q: "主要是利用光纤能够", m: "找出对应“传输信息”的功能。" }
  ],
  answer: "C",
  knowledge: [{ name: "光纤通信", content: "光纤（光导纤维）内部利用激光不断全反射来传递信息，具有传输容量大、抗干扰能力强、损耗小等优点。" }],
  idea: "光纤是现代“信息高速公路”的传输通道，利用激光在光纤内传播来高速传输电话、电视、广播等信号，主要作用是通信。",
  options: [
    { key: "A", correct: false, reason: "照明是把光洒出来照亮环境，而光纤是把携带信息的激光封闭在纤维内部传播，不是主要用来照明。" },
    { key: "B", correct: false, reason: "光纤通常由玻璃等绝缘材料制成，不能导电，无法用来输电。" },
    { key: "C", correct: true, reason: "光纤可以将电话、电视、广播和数据文件等转化为光信号进行长距离传输，主要利用光信号传输信息，即用来通信。" },
    { key: "D", correct: false, reason: "光纤传递的是光信号，玻璃纤维本身导热性能差，不是用来导热的。" }
  ],
  summary: "光纤传输的是光信号，核心用途是通信，与输电、导热无关。"
},
"2": {
  keys: [
    { q: "放热的是", m: "在六种物态变化中，吸热的是熔化、汽化、升华；放热的是凝固、液化、凝华。", at: [["idea", "放热的物态变化是凝固、液化、凝华"]] },
    { q: "①金属盘下水滴变多", src: "题图", m: "高温水蒸气遇冷金属盘变成液态水滴，是液化，放热。", at: [[1, "水蒸气遇冷变成液态水滴，是液化，放热"]] },
    { q: "②烧杯中冰变少", src: "题图", m: "固态冰受热变成液态水，是熔化，吸热。", at: [[2, "固态冰受热变成液态水，是熔化，吸热"]] },
    { q: "③烧水时壶嘴附近白气变多", src: "题图", m: "水蒸气遇冷空气变成液态小水珠（白气），是液化，放热。", at: [[3, "水蒸气遇冷空气变成液态小水珠，是液化，放热"]] },
    { q: "④碘锤中碘颗粒变少", src: "题图", m: "固态碘受热直接变成气态碘蒸气，是升华，吸热。", at: [[4, "固态碘受热直接变成气态碘蒸气，是升华，吸热"]] }
  ],
  crux: 3,
  answer: "A",
  knowledge: [{ name: "物态变化与吸放热", content: "熔化（固→液）、汽化（液→气）、升华（固→气）都要**吸热**；凝固（液→固）、液化（气→液）、凝华（气→固）都要**放热**。" }],
  idea: "先判断四幅图分别是什么物态变化，再对照吸放热规律。放热的物态变化是凝固、液化、凝华。",
  steps: [
    { title: "看图①", work: ["烧瓶里的水沸腾变成水蒸气，上升遇到冷的金属盘，水蒸气遇冷变成液态水滴，是液化，放热。"] },
    { title: "看图②", work: ["酒精灯加热烧杯，烧杯里固态冰受热变成液态水，是熔化，吸热。"] },
    { title: "看图③", work: ["水壶口冒出的热的水蒸气遇冷空气变成液态小水珠，是液化，放热。"], why: "人眼能看见的“白气”不是水蒸气（水蒸气无色透明看不见），而是悬浮在空气中的小水珠。" },
    { title: "看图④", work: ["热水中碘锤里的固态碘受热直接变成气态碘蒸气，是升华，吸热。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "①金属盘下水滴变多和③壶嘴附近白气变多都是液化过程，都需要放热。" },
    { key: "B", correct: false, reason: "①是液化放热，但④碘颗粒变少是升华过程，需要吸热。" },
    { key: "C", correct: false, reason: "③是液化放热，但②烧杯中冰变少是熔化过程，需要吸热。" },
    { key: "D", correct: false, reason: "②是熔化吸热，④是升华吸热，两个过程都是吸热，都不放热。" }
  ],
  pitfalls: ["“白气”不是气态的水蒸气，而是水蒸气遇冷液化形成的液态小水珠，所以“白气变多”是液化放热。"],
  summary: "判断吸放热先定初末状态：往“更松散”（固→液→气）变就吸热，往“更紧密”（气→液→固）变就放热。"
},
"3": {
  keys: [
    { q: "初春时昼夜温差大", m: "白天需要让秧田升温快利于生长，夜晚需要防止秧田降温太快而冻伤。", at: [["idea", "傍晚多灌水防冻，早晨多排水升温"]] },
    { q: "为了不使秧苗冻伤", m: "利用水的比热容大：晚上水量多，放热多且温度降得慢，保护秧苗。", at: [["C", "夜晚放出较多热量且温度下降慢，防止秧苗冻伤"]] }
  ],
  answer: "C",
  knowledge: [{ name: "水的比热容较大的应用", content: "由 $Q=cm\\Delta t$ 可知，水的比热容 $c$ 很大：质量 $m$ 越大，降低一定温度时放出的热量越多，温度越不容易降得很低；质量 $m$ 越小，吸收相同热量时温度升高越快。" }],
  idea: "用水的比热容大来调节秧田昼夜温度：傍晚多灌水防冻，早晨多排水升温。",
  options: [
    { key: "A", correct: false, reason: "早晨多灌水会让秧田白天吸热后升温变慢，傍晚多排水会让秧田夜间水量太少、降温很快，更容易冻伤秧苗。" },
    { key: "B", correct: false, reason: "傍晚多灌水可以防冻，但早晨也多灌水会使白天秧田温度升不上去，不利于秧苗生长。" },
    { key: "C", correct: true, reason: "水的比热容大，傍晚多灌水，夜晚放出较多热量且温度下降慢，防止秧苗冻伤；早晨多排水，秧田水量减少，白天阳光照射时升温更快，有利于秧苗生长。" },
    { key: "D", correct: false, reason: "傍晚不灌水时秧田缺少水层保温，初春夜间气温低，秧苗容易冻伤。" }
  ],
  summary: "水稻秧田保苗口诀：晚上水多保温暖，白天水少升温快。"
},
"4": {
  keys: [
    { q: "汽车热机能量流向", m: "汽车热机输入的是燃料燃烧得到的内能，输出机械能和散失的内能，总能量守恒且效率必小于 100%。", at: [["A", "违背能量守恒定律"], ["B", "热机工作时输入的是燃料燃烧释放的内能"], ["C", "热机效率不可能达到 100%"], ["D", "能量守恒，效率为 30%"]] }
  ],
  answer: "D",
  knowledge: [{ name: "热机的能量转化与效率", content: "热机把燃料燃烧释放的内能转化为机械能；转化过程遵循能量守恒定律（输入总能量等于输出总能量），且因废气散热和克服摩擦等损耗，热机效率一定小于 $100\\%$。" }],
  idea: "从三条铁律逐图排查：输入能量必须是内能；输出能量总和必须等于输入能量；输出中一定有散失的内能，效率不能达到 $100\\%$。",
  options: [
    { key: "A", correct: false, reason: "图中输入 $1000\\,\\text{J}$ 内能，输出 $600\\,\\text{J}$ 机械能和 $600\\,\\text{J}$ 内能，输出总能量为 $600\\,\\text{J}+600\\,\\text{J}=1200\\,\\text{J}$，大于输入的 $1000\\,\\text{J}$，违背能量守恒定律。" },
    { key: "B", correct: false, reason: "图中输入的是 $1000\\,\\text{J}$ 电能，输入电能输出机械能和内能属于电动机的能量流向。热机工作时输入的是燃料燃烧释放的内能，不是电能。" },
    { key: "C", correct: false, reason: "图中输入 $1000\\,\\text{J}$ 内能全部转化为 $1000\\,\\text{J}$ 机械能，没有能量损耗，效率达到 $100\\%$。实际热机一定有废气带走热量、散热和摩擦损耗，热机效率不可能达到 100%。" },
    { key: "D", correct: true, reason: "图中输入 $1000\\,\\text{J}$ 内能，输出 $300\\,\\text{J}$ 机械能和 $700\\,\\text{J}$ 内能，$300\\,\\text{J}+700\\,\\text{J}=1000\\,\\text{J}$，能量守恒，效率为 30%（$\\dfrac{300\\,\\text{J}}{1000\\,\\text{J}}=30\\%$），符合汽车热机实际情况。" }
  ],
  pitfalls: ["看图 B 时容易只算 $300\\,\\text{J}+700\\,\\text{J}=1000\\,\\text{J}$ 就误选，要看清左边输入的写的是“电能”而不是“内能”。"],
  summary: "判热机能量流向三步查：先看输入是不是内能，再看总能量守不守恒，最后看效率是不是小于 100%。"
},
"5": {
  keys: [
    { q: "通过导体与大地相连接", m: "大地是良好的导体，能将人体积累的电荷导走，起到接地导静电作用。", at: [["D", "人体上的静电就会通过导体导入大地"]] },
    { q: "加油站工人提油枪加油前", m: "加油站空气中存在易燃汽油蒸气，静电产生的电火花可能引发火灾或爆炸。", at: [["D", "避免加油时产生电火花引燃汽油"]] }
  ],
  answer: "D",
  knowledge: [{ name: "静电的防止", content: "人体与衣物摩擦容易带电（静电）。在易燃易爆场所，通过金属导体将人体或设备与大地相连，可以把积累的静电导入大地，防止产生电火花引发危险。" }],
  idea: "人体在走动和穿脱衣物时会因摩擦带上静电，用手触摸接地的金属按钮，就是为了把静电导走。",
  options: [
    { key: "A", correct: false, reason: "触摸金属按钮不能清除手上的灰尘，且该按钮专门通过导体接地，目的与灰尘无关。" },
    { key: "B", correct: false, reason: "加油站严防静电产生电火花，触摸接地按钮是为了把静电导走，而不是给身体带上静电。" },
    { key: "C", correct: false, reason: "图中按钮标着“静电释放器”，只是导静电接地装置，并不是控制油枪开关的按键。" },
    { key: "D", correct: true, reason: "按钮通过导体与大地相连，工人用手触摸时，人体上的静电就会通过导体导入大地，清除身体上的静电，避免加油时产生电火花引燃汽油。" }
  ],
  summary: "加油站触摸接地按钮、油罐车尾部拖铁链，都是利用导体把静电导入大地。"
},
"6": {
  keys: [
    { q: "测电笔的结构及使用方法", m: "测电笔内部有高阻值电阻和氖管，使用时手必须接触笔尾金属体或金属笔卡，绝不能碰笔尖金属体。", at: [["A", "测电笔中的电阻器是高阻值电阻"], ["C", "图丙手指接触金属笔卡，握法正确"]] },
    { q: "图乙未接触金属笔卡、图丙手指接触金属笔卡", src: "题图", m: "只有形成“火线→测电笔→人体→大地”的通路，测火线时氖管才会发光。", at: [["B", "火线、笔尖、高阻值电阻、氖管、笔尾金属笔卡、人体和大地构成通路"], ["C", "图乙手只握着绝缘外壳，没有接触金属笔卡或笔尾金属体，握法错误"]] }
  ],
  answer: "B",
  knowledge: [{ name: "测电笔的结构与使用", content: "测电笔由笔尖金属体、高阻值电阻、氖管、弹簧和笔尾金属体（或金属笔卡）组成。用来辨别火线和零线，使用时手必须接触笔尾金属体或金属笔卡，不能接触笔尖金属体。" }],
  idea: "先看清图甲中的高阻值电阻与氖管，再对比图乙和图丙的手指位置：图丙手指压在金属笔卡上，图乙没有接触笔卡。",
  options: [
    { key: "A", correct: false, reason: "测电笔中的电阻器是高阻值电阻（阻值约几百万欧），用来把通过人体的电流限制在安全范围内，不是低阻值电阻。" },
    { key: "B", correct: true, reason: "用测电笔测火线且氖管发光时，火线、笔尖、高阻值电阻、氖管、笔尾金属笔卡、人体和大地构成通路，因为内部电阻极大，所以有非常微弱、对人体无害的电流通过人体。" },
    { key: "C", correct: false, reason: "使用测电笔时手必须接触笔尾金属体或金属笔卡。图丙手指接触金属笔卡，握法正确；图乙手只握着绝缘外壳，没有接触金属笔卡或笔尾金属体，握法错误。选项把乙和丙说反了。" },
    { key: "D", correct: false, reason: "测电笔用来辨别家庭电路中的火线和零线，检验普通物体是否带电应该用验电器，不能用测电笔。" }
  ],
  pitfalls: ["容易误以为“有电流通过人体就一定会触电”。测电笔串有几百万欧的高电阻，通过人体的电流极微弱，不会造成伤害。"],
  summary: "测电笔要点：内有大电阻、手触笔尾（卡）、发光有微弱电流、只辨火零线。"
},
"7": {
  keys: [
    { q: "小明、小红分别在不透光挡板（图中未画出）两侧", m: "挡板把两人的区域隔开，每个人只能看见自己这一侧的灯，操作自己这一侧的开关。", at: [[2, "每人操作自己一侧的开关，让对方那一侧的灯泡闪光"]] },
    { q: "向对方发送不同信息", m: "自己按下的开关必须控制对方那一侧的灯泡，这样对方才能看到闪光。", at: [[2, "自己这一侧的开关必须控制对方那一侧的灯"]] },
    { q: "S₁ 与 L₂ 串联、S₂ 与 L₁ 串联，两条支路并联", src: "题图", m: "顺着电源两端的导线追查，可看出 S₁ 控制 L₂，S₂ 控制 L₁。", at: [[1, "$\\text{S}_1$ 控制 $\\text{L}_2$"], [1, "$\\text{S}_2$ 控制 $\\text{L}_1$"]] }
  ],
  crux: 2,
  answer: "C",
  knowledge: [{ name: "并联电路中支路开关的控制作用", content: "并联电路中，每一条支路上的开关只控制本支路上的用电器，与另一条支路互不影响。" }],
  idea: "先顺着题图中的导线理清两个开关分别控制哪盏灯，再看沿 $AA'$ 还是 $BB'$ 放挡板才能让每个开关去点亮对方那一侧的灯。",
  figures: [{
    svg: figQ7,
    caption: "按原图实物位置整理的并联电路图，虚线 $AA'$ 把两个控制对端灯泡的回路隔在两侧",
    legend: [
      { color: RED, style: "solid", label: "上支路：开关 $\\text{S}_1$ 控制灯泡 $\\text{L}_2$" },
      { color: BLUE, style: "solid", label: "下支路：开关 $\\text{S}_2$ 控制灯泡 $\\text{L}_1$" },
      { color: GRAY, style: "dashed", label: "应固定挡板的位置 $AA'$" }
    ]
  }],
  steps: [
    { title: "追查原图连线", work: ["从电源左端出发分出两条路：一条向上经开关 $\\text{S}_1$、灯泡 $\\text{L}_2$ 回到电源右端，说明 $\\text{S}_1$ 控制 $\\text{L}_2$（图中红色支路）。", "另一条经 $\\text{S}_1$ 左接线柱分线向下，经灯泡 $\\text{L}_1$、开关 $\\text{S}_2$，再经 $\\text{L}_2$ 右接线柱回到电源右端，说明 $\\text{S}_2$ 控制 $\\text{L}_1$（图中蓝色支路）。"], why: "两条通路各有自己的开关和灯泡，是并联电路。" },
    { title: "确定挡板位置", work: ["要向对方发信息，每人操作自己一侧的开关，让对方那一侧的灯泡闪光，也就是自己这一侧的开关必须控制对方那一侧的灯。", "沿虚线 $AA'$ 放挡板时：左侧是 $\\text{S}_1$ 和 $\\text{L}_1$，右侧是 $\\text{S}_2$ 和 $\\text{L}_2$。左侧的人按 $\\text{S}_1$ 点亮右侧的 $\\text{L}_2$，右侧的人按 $\\text{S}_2$ 点亮左侧的 $\\text{L}_1$，正好互传信息。"], why: "如果沿 $BB'$ 放挡板，上侧是 $\\text{S}_1$ 和 $\\text{L}_2$，下侧是 $\\text{S}_2$ 和 $\\text{L}_1$，按开关只能点亮自己这一侧的灯，对方看不见。" }
  ],
  options: [
    { key: "A", correct: false, reason: "若挡板沿 $BB'$ 固定，开关 $\\text{S}_1$ 和由 $\\text{S}_1$ 控制的灯泡 $\\text{L}_2$ 都在挡板同一侧（上侧），下侧的人看不见 $\\text{L}_2$，无法传信息。" },
    { key: "B", correct: false, reason: "挡板不能沿 $BB'$ 固定，且控制灯泡 $\\text{L}_2$ 的是开关 $\\text{S}_1$，不是开关 $\\text{S}_2$。" },
    { key: "C", correct: true, reason: "挡板沿 $AA'$ 固定时，右侧的人操控开关 $\\text{S}_2$，控制的是挡板左侧的灯泡 $\\text{L}_1$，所以灯泡 $\\text{L}_1$ 显示操控开关 $\\text{S}_2$ 的人所发信息。" },
    { key: "D", correct: false, reason: "挡板沿 $AA'$ 固定是对的，但灯泡 $\\text{L}_1$ 由开关 $\\text{S}_2$ 控制，不是由开关 $\\text{S}_1$ 控制。" }
  ],
  pitfalls: ["不能凭直觉认为离得近的开关控制旁边的灯，一定要顺着每一根导线追查完整回路。"],
  summary: "实物电路题先逐条追线画简化电路图，再结合“自己开关控对方灯”的要求确定挡板方向。"
},
"8": {
  keys: [
    { q: "AB为均匀半圆弧形电阻", m: "半圆弧电阻的阻值与弧长成正比，弧越长，电阻越大。", at: [[2, "弧 $AP$ 段的电阻 $R_{AP}$ 变大"]] },
    { q: "AO间连接的角度显示器是由电压表改装而成", m: "电压表内阻极大相当于断路，电流不走电压表，而是走整个半圆弧电阻 $AB$；电压表测弧 $AP$ 两端的电压。", at: [[1, "电压表的电阻极大，相当于断路"], [2, "电压表并联在 $A$ 点与滑片 $P$ 之间，测量弧 $AP$ 段的电压"]] },
    { q: "滑片P沿顺时针方向转动", src: "选项 A", m: "顺时针转动时，角 $\\angle AOP$ 变大，弧 $AP$ 变长。", at: [[2, "当滑片 $P$ 沿顺时针方向转动时，角 $\\angle AOP$ 变大，弧 $AP$ 的长度变长"]] }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "电压表接入电路的特点", content: "电压表内阻极大，分析电路中电流的路径时，可以把电压表看作断路。" },
    { name: "欧姆定律的应用", content: "$U=IR$。当电路中的电流 $I$ 保持不变时，某一段导体两端的电压 $U$ 与这段导体的电阻 $R$ 成正比。" }
  ],
  idea: "先把电压表看成断路，看清电流走的是哪一段电阻，再看电压表并联在哪一段电阻两端。",
  figures: [{
    svg: figQ8,
    caption: "电子量角器电流路径与电压表测量范围分析",
    legend: [
      { color: BLUE, style: "solid", label: "主电路电流始终流过整个半圆弧电阻 $AB$" },
      { color: RED, style: "solid", label: "电压表 $\\text{V}$ 测量的弧 $AP$ 段电阻" },
      { color: GRAY, style: "dashed", label: "滑片 $P$ 顺时针转动方向" }
    ]
  }],
  steps: [
    { title: "判断连入电路的总电阻和电流", work: ["电压表的电阻极大，相当于断路，所以电流不会经过电压表 $\\text{V}$ 和滑片 $OP$。", "闭合开关 $\\text{S}$ 后，电流从电源正极出发，经过开关 $\\text{S}$ 进入 $A$ 点，沿着整个半圆弧电阻 $AB$ 流到 $B$ 点再回到电源负极（图中蓝色箭头）。", "无论滑片 $P$ 怎样转动，接入电路的电阻始终是整个半圆弧 $AB$，总电阻 $R_{AB}$ 不变，电源电压 $U$ 不变，由 $I=\\dfrac{U}{R_{AB}}$ 可知电路中的电流 $I$ 不变。"] },
    { title: "判断电压表示数变化", work: ["电压表并联在 $A$ 点与滑片 $P$ 之间，测量弧 $AP$ 段的电压 $U_{AP}=I R_{AP}$（图中红色弧段）。", "当滑片 $P$ 沿顺时针方向转动时，角 $\\angle AOP$ 变大，弧 $AP$ 的长度变长，弧 $AP$ 段的电阻 $R_{AP}$ 变大。", "电路中电流 $I$ 不变，由 $U_{AP}=I R_{AP}$ 可知，电压表示数变大。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "滑片 $P$ 顺时针转动时，弧 $AP$ 变长、电阻 $R_{AP}$ 变大，电路电流 $I$ 不变，由 $U_{AP}=I R_{AP}$ 可知电压表示数变大。" },
    { key: "B", correct: false, reason: "半圆弧电阻 $AB$ 始终全部接入电路，总电阻不变，所以电路中的电流保持不变，不会变小。" },
    { key: "C", correct: false, reason: "滑片 $P$ 转动时只是改变了电压表测量点的位置，连入电路的总电阻始终是整个半圆弧 $AB$，保持不变。" },
    { key: "D", correct: false, reason: "若把电压表换成电流表，电流表相当于导线，会把弧 $AP$ 短路；当滑片 $P$ 转到 $B$ 点时还会造成电源短路，烧坏电流表和电源，因此不能替换成电流表。" }
  ],
  pitfalls: ["看到滑片就习惯性认为电路总电阻在变。只要滑片连着的是电压表，滑片就不能改变滑动变阻器接入电路的总电阻。"],
  summary: "滑片接电压表时，电阻丝全程接入、总电流不变，电压表只测并联所夹那一段电阻的电压。"
},
"9": {
  keys: [
    { q: "灯L₁、L₂均不亮", m: "两灯串联，都不亮且电路只有一处断路，说明断路使整个串联电路没有电流。", at: [[1, "两灯与开关组成串联电路"]] },
    { q: "一端固定在电源的正极", m: "完好导线把电源正极直接连到某接线柱，相当于绕过了电源正极到该接线柱之间的所有元件。", at: [[2, "完好导线把电源正极直接连到该接线柱，相当于绕过了正极到该点之间的电路"]] },
    { q: "只有与D接触时小灯泡L₂才发光", m: "接 A、B、C 都不亮说明断路在 C 之后；接 D 时 L₂ 亮说明 D 到负极完好，断路在 C、D 之间。", at: [[2, "接触 $C$ 时仍不亮，说明断路在 $C$ 点之后"], [2, "接触 $D$ 时 $\\text{L}_2$ 发光，说明 $D$ 点到电源负极之间完好"]] },
    { q: "电路只有一处断路", m: "确定了唯一断路区段在 C、D 之间，即灯泡 L₁。", at: [[2, "唯一的一处断路一定在 $C$、$D$ 之间，也就是灯泡 $\\text{L}_1$ 断路"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [{ name: "用导线排查串联电路断路", content: "导线一端接电源正极，另一端沿电路依次向负极方向试触：接触到某点前电路都不通，刚越过某个元件后电路接通，说明被越过的这个元件断路。" }],
  idea: "先按电流顺序把所有元件排成一串，再逐个分析导线从正极接到 $A$、$B$、$C$、$D$ 时分别绕过了哪一段电路。",
  figures: [{
    svg: figQ9,
    caption: "串联电路断路排查示意图：导线接在 $D$ 处绕过断路的 $\\text{L}_1$ 后，$\\text{L}_2$ 形成通路发光",
    legend: [
      { color: RED, style: "solid", label: "唯一断路位置：灯泡 $\\text{L}_1$（$C$、$D$ 之间）" },
      { color: BLUE, style: "dashed", label: "完好导线从电源正极接 $D$ 柱，电流经 $\\text{L}_2$ 形成通路" }
    ]
  }],
  steps: [
    { title: "理清串联顺序", work: ["看题图，两灯与开关组成串联电路，从电源正极到负极依次是：电源正极 → 导线① → $A$ → 开关 → $B$ → 导线② → $C$ → 灯泡 $\\text{L}_1$ → $D$ → 灯泡 $\\text{L}_2$ → 电源负极。"] },
    { title: "逐点分析试触结果", work: ["完好导线把电源正极直接连到该接线柱，相当于绕过了正极到该点之间的电路。", "接触 $A$（绕过导线①）、接触 $B$（绕过导线①和开关）、接触 $C$（绕过导线①、开关和导线②）时灯都不亮，接触 $C$ 时仍不亮，说明断路在 $C$ 点之后。", "接触 $D$ 时 $\\text{L}_2$ 发光，说明 $D$ 点到电源负极之间完好（图中蓝色回路）。因此唯一的一处断路一定在 $C$、$D$ 之间，也就是灯泡 $\\text{L}_1$ 断路。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "如果断路在导线①，完好导线接触 $A$ 柱时就能绕过导线①使电路接通，$\\text{L}_1$ 和 $\\text{L}_2$ 都会亮，与“只有接触 $D$ 时 $\\text{L}_2$ 才发光”不符。" },
    { key: "B", correct: false, reason: "如果断路在开关，完好导线接触 $B$ 柱时就能绕过开关使电路接通，$\\text{L}_1$ 和 $\\text{L}_2$ 都会亮，与题意不符。" },
    { key: "C", correct: false, reason: "如果断路在导线②，完好导线接触 $C$ 柱时就能绕过导线②使电路接通，$\\text{L}_1$ 和 $\\text{L}_2$ 都会亮，与题意不符。" },
    { key: "D", correct: true, reason: "接触 $C$ 时不亮、接触 $D$ 时 $\\text{L}_2$ 发光，说明断路就在 $C$、$D$ 两个接线柱之间，即灯泡 $\\text{L}_1$ 断路。" }
  ],
  pitfalls: ["要看清题图中 $A$、$B$、$C$、$D$ 的位置：$C$ 和 $D$ 分别是灯泡 $\\text{L}_1$ 的左右接线柱，导线②接在 $B$ 和 $C$ 之间。"],
  summary: "正极引线逐点试触查断路：哪一点之前都不亮、跨过哪一个元件后亮了，断路就在这个元件上。"
},
"10": {
  keys: [
    { q: "主要利用电流热效应工作", m: "工作时主要把电能转化为内能用来加热的用电器，才符合要求。", at: [["A", "主要把电能转化为内能用来煮饭"], ["B", "主要把电能转化为机械能"], ["C", "主要把电能转化为机械能"], ["D", "主要把电能转化为光能和声能"]] }
  ],
  answer: "A",
  knowledge: [{ name: "电流的热效应", content: "电流通过导体时电能转化为内能的现象叫电流的热效应。电饭锅、电热水壶、电暖器等电热器主要利用电流的热效应工作。" }],
  idea: "看四种用电器工作时，主要把电能转化成了什么能量，目的是不是为了发热。",
  options: [
    { key: "A", correct: true, reason: "电饭锅工作时主要把电能转化为内能用来煮饭，是主要利用电流热效应工作的用电器。" },
    { key: "B", correct: false, reason: "迷你电冰箱主要靠内部压缩机里的电动机工作，主要把电能转化为机械能，不是利用电流热效应。" },
    { key: "C", correct: false, reason: "扫地机器人靠电动机驱动滚刷和行走，主要把电能转化为机械能，不是利用电流热效应。" },
    { key: "D", correct: false, reason: "笔记本电脑工作时主要把电能转化为光能和声能来处理和显示信息，电脑发热是多余的能量损耗，反而需要风扇散热。" }
  ],
  summary: "判断是否主要利用电流热效应：看用电器工作的主要目的是不是加热，若发热需要散热（如电脑）就不是。"
},
"11": {
  keys: [
    { q: "25℃", src: "选项 A", m: "人体感觉舒适的环境温度大约在 23℃～25℃。", at: [["A", "人体感觉舒适的环境温度大约在 23℃～25℃"]] },
    { q: "电烤箱工作2h消耗电能约为2kW·h", src: "选项 B", m: "家用电烤箱功率大约 1000W（1kW），工作 2h 耗电约 2kW·h。", at: [["B", "$W=Pt=1\\,\\text{kW}\\times2\\,\\text{h}=2\\,\\text{kW·h}$"]] },
    { q: "1000nm", src: "选项 C", m: "纳米材料基本单元大小在 1～100nm 之间，1000nm 已达到微米级。", at: [["C", "基本单元大小应在 $1\\sim100\\,\\text{nm}$ 范围内"]] },
    { q: "电吹风机的功率约为800W", src: "选项 D", m: "家用电吹风机功率常见在 500W～1800W 之间，800W 符合实际。", at: [["D", "家用电吹风机吹热风时的功率常见在 $500\\,\\text{W}\\sim1800\\,\\text{W}$ 之间"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "常见物理量估测", content: "舒适室温约 $23\\,^\\circ\\text{C}\\sim25\\,^\\circ\\text{C}$；家用大功率电热器（电烤箱、电吹风、电热水壶）功率多在 $800\\,\\text{W}\\sim2000\\,\\text{W}$ 之间；消耗电能用 $W=Pt$ 估算。" },
    { name: "纳米材料的尺度", content: "纳米材料是指基本单元大小在 $1\\sim100\\,\\text{nm}$ 范围内的材料，$1000\\,\\text{nm}=1\\,\\mu\\text{m}$ 属于微米尺度。" }
  ],
  idea: "逐项结合生活常识和课本数据估算，用电能公式 $W=Pt$ 核对电烤箱的耗电量。",
  options: [
    { key: "A", correct: true, reason: "人体感觉舒适的环境温度大约在 23℃～25℃，约为 $25\\,^\\circ\\text{C}$ 符合实际。" },
    { key: "B", correct: true, reason: "家用电烤箱的额定功率大约是 $1000\\,\\text{W}=1\\,\\text{kW}$，工作 $2\\,\\text{h}$ 消耗电能约 $W=Pt=1\\,\\text{kW}\\times2\\,\\text{h}=2\\,\\text{kW·h}$，符合实际。" },
    { key: "C", correct: false, reason: "纳米材料的基本单元大小应在 $1\\sim100\\,\\text{nm}$ 范围内，$1000\\,\\text{nm}=1\\,\\mu\\text{m}$ 太大了，不符合纳米材料的定义。" },
    { key: "D", correct: true, reason: "家用电吹风机吹热风时的功率常见在 $500\\,\\text{W}\\sim1800\\,\\text{W}$ 之间，约为 $800\\,\\text{W}$ 符合实际。" }
  ],
  pitfalls: ["容易把纳米材料的大小误记成 $1000\\,\\text{nm}$，要牢记纳米材料尺寸上限是 $100\\,\\text{nm}$。"]
},
"12": {
  keys: [
    { q: "水蒸气对塞子做功", src: "选项 A", m: "气体对外做功时，内能转化为机械能，自身内能减小。", at: [["A", "对外做功把内能转化为塞子的机械能，水蒸气的内能减小"]] },
    { q: "丝绸与玻璃棒摩擦", src: "选项 B", m: "摩擦起电过程需要克服摩擦做功，把机械能转化为电能。", at: [["B", "丝绸与玻璃棒相互摩擦做功，使电荷发生转移而带电，把机械能转化为电能"]] },
    { q: "电压为零时，它的电阻也为零", src: "选项 C", m: "电阻是导体自身的属性，与电压、电流无关。", at: [["C", "与电阻器两端的电压和通过的电流无关"]] },
    { q: "在磁体外部，磁感线总是从N极出发回到S极", src: "选项 D", m: "与课本第四幅图条形磁体外部磁感线箭头方向一致。", at: [["D", "外部磁感线箭头都是从左端 N 极出发，回到右端 S 极"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "电阻的特性", content: "电阻是导体本身的一种性质，大小只由材料、长度、横截面积和温度决定，不随导体两端的电压和通过的电流变化。" },
    { name: "磁感线的方向", content: "在磁体外部，磁感线总是从磁体的 N 极出发，回到 S 极。" }
  ],
  idea: "把四项说法依次与题图从左到右的四幅课本插图对应起来，逐项核对物理规律。",
  options: [
    { key: "A", correct: true, reason: "对应第一幅图：酒精灯加热使试管内水蒸气膨胀冲出橡胶塞，水蒸气对外做功把内能转化为塞子的机械能，水蒸气的内能减小，温度降低。" },
    { key: "B", correct: true, reason: "对应第二幅图：丝绸与玻璃棒相互摩擦做功，使电荷发生转移而带电，把机械能转化为电能。" },
    { key: "C", correct: false, reason: "对应第三幅图：电阻是导体本身的性质，只与材料、长度、横截面积和温度有关，与电阻器两端的电压和通过的电流无关。两端电压为零时，电阻器的阻值不变，不为零。" },
    { key: "D", correct: true, reason: "对应第四幅图：条形磁体周围的外部磁感线箭头都是从左端 N 极出发，回到右端 S 极，符合磁感线方向的规定。" }
  ],
  pitfalls: ["不能用 $R=\\dfrac{U}{I}$ 推出“$U=0\\,\\text{V}$ 时 $R=0\\,\\Omega$”。$R=\\dfrac{U}{I}$ 只是计算电阻的方法，不是决定电阻大小的因素。"]
},
"13": {
  keys: [
    { q: "煤油", src: "选项 A", m: "煤油是从石油中提炼出来的化石燃料，属于不可再生能源。", at: [["A", "煤油是从石油中提炼出来的化石能源，用一点少一点，属于不可再生能源"]] },
    { q: "所含的热量增加", src: "选项 B", m: "热量是过程量，不能说物体“含有/所含”热量，应说内能增加。", at: [["B", "热量是热传递过程中传递能量的多少，是过程量，不能说物体“所含的热量”"]] },
    { q: "空间站在运行期间", src: "选项 C", m: "太空是真空，只有电磁波能在真空中传播传递信息。", at: [["C", "太空是真空环境，声音不能传播，而电磁波可以在真空中传播"]] },
    { q: "晶体元器件", src: "选项 D", m: "二极管、三极管、集成电路等晶体元器件由半导体材料制成。", at: [["D", "电子设备中的二极管、三极管等晶体元器件主要是用硅、锗等半导体材料制成的"]] }
  ],
  answer: "CD",
  knowledge: [
    { name: "内能与热量的区别", content: "内能是物体内部所有分子动能与分子势能的总和，是状态量，可以说“具有/增加内能”；热量是热传递过程中传递的能量，是过程量，只能说“吸收”或“放出”热量，不能说“含有/所含热量”。" },
    { name: "电磁波与半导体", content: "电磁波可以在真空中传播，用于航天通信；半导体材料导电性能介于导体和绝缘体之间，用于制造晶体管、芯片等电子元器件。" }
  ],
  idea: "逐项检查能源分类、热量概念表述、太空通信方式和半导体材料应用，特别警惕“所含热量”这种常见概念陷阱。",
  options: [
    { key: "A", correct: false, reason: "煤油是从石油中提炼出来的化石能源，用一点少一点，属于不可再生能源；而且液氧是助燃剂不是燃料，所以“所用的燃料都是可再生能源”错误。" },
    { key: "B", correct: false, reason: "热量是热传递过程中传递能量的多少，是过程量，不能说物体“所含的热量”。航天器与大气摩擦克服摩擦做功，是航天器表面的内能增加、温度升高。" },
    { key: "C", correct: true, reason: "太空是真空环境，声音不能传播，而电磁波可以在真空中传播，因此空间站航天员依靠电磁波与地面控制中心传递信息。" },
    { key: "D", correct: true, reason: "电子设备中的二极管、三极管等晶体元器件主要是用硅、锗等半导体材料制成的。" }
  ],
  pitfalls: ["凡是出现“物体含有热量”“所含的热量增加”的选项，都违背热量是过程量的概念，直接判错。"]
},
"14": {
  keys: [
    { q: "欧姆", src: "选项 A", m: "德国物理学家欧姆通过实验研究了电流、电压和电阻的关系，总结出欧姆定律。", at: [["A", "归纳出欧姆定律 $I=\\dfrac{U}{R}$"]] },
    { q: "焦耳", src: "选项 B", m: "英国物理学家焦耳研究了热与功的关系和电流热效应，为能量守恒定律奠定基础。", at: [["B", "总结出焦耳定律，为能量守恒定律的建立奠定了实验基础"]] },
    { q: "法拉第", src: "选项 C", m: "英国物理学家法拉第在 1831 年发现了电磁感应现象。", at: [["C", "法拉第经过十年探索，于 1831 年发现了电磁感应现象"]] },
    { q: "沈括", src: "选项 D", m: "我国宋代学者沈括最早记述的是磁偏角，不是第一个发现地磁场。", at: [["D", "沈括在《梦溪笔谈》中最早准确记述了磁偏角"]] }
  ],
  answer: "ABC",
  knowledge: [{ name: "电学与磁学重要物理学史", content: "欧姆发现欧姆定律；焦耳测定热功当量并发现焦耳定律；法拉第于 1831 年发现电磁感应现象；我国宋代沈括最早准确记载了地磁场的磁偏角。" }],
  idea: "逐项核对每一位科学家在课本里对应的核心贡献，注意区分“发现地磁场”和“发现磁偏角”。",
  options: [
    { key: "A", correct: true, reason: "德国物理学家欧姆通过大量实验研究了电流与电压、电阻的定量关系，归纳出欧姆定律 $I=\\dfrac{U}{R}$。" },
    { key: "B", correct: true, reason: "英国物理学家焦耳长期研究热和功的转化关系及电流热效应，总结出焦耳定律，为能量守恒定律的建立奠定了实验基础。" },
    { key: "C", correct: true, reason: "英国物理学家法拉第经过十年探索，于 1831 年发现了电磁感应现象，揭示了“磁生电”的规律。" },
    { key: "D", correct: false, reason: "我国早在战国时期制作司南时就已利用地磁场辨别方向；宋代学者沈括在《梦溪笔谈》中最早准确记述了磁偏角（地理两极与地磁两极并不重合），而不是第一个发现地球周围存在磁场。" }
  ],
  pitfalls: ["D 项容易因看到“沈括”和“地球磁场”就误判正确，沈括的贡献是发现并记述**磁偏角**，不是首次发现地磁场。"]
},
"15": {
  keys: [
    { q: "太阳能面板", m: "太阳能电池板把太阳能直接转化为电能给座椅供电。", at: [["A", "太阳能电池面板把太阳能直接转化为电能"]] },
    { q: "手机内的线圈就会产生电流", m: "变化的磁场使闭合线圈中产生感应电流，原理是电磁感应。", at: [["B", "使手机内部线圈产生感应电流，利用的是电磁感应原理"]] },
    { q: "蓝牙音箱", m: "蓝牙是无线电短距离通信技术，靠电磁波传递指令，不是超声波。", at: [["C", "蓝牙通信利用的是电磁波"]] },
    { q: "LED灯", m: "LED 灯由半导体发光二极管制成，发热少，发光效率远高于白炽灯。", at: [["D", "LED 灯把大部分电能转化为光能，发热损耗极少"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "电磁感应与电磁波", content: "闭合电路中产生感应电流的现象叫电磁感应（无线充电利用交变磁场产生感应电流）；蓝牙、Wi-Fi、手机通信都靠电磁波传递信息。" },
    { name: "能量转化与效率", content: "太阳能电池板将太阳能转化为电能；LED 灯把电能转化为光能的比例高，发光效率高于主要靠灯丝高温发光的白炽灯。" }
  ],
  idea: "紧扣题干对“智能太阳能座椅”四个部件的描述，逐项核对能量转化、无线充电原理、蓝牙通信载体和 LED 灯效率。",
  options: [
    { key: "A", correct: true, reason: "太阳能电池面板把太阳能直接转化为电能，为座椅上的音箱、LED 灯和充电板供电。" },
    { key: "B", correct: true, reason: "题干说明手机靠近充电板时内部线圈产生电流，原因是充电板产生变化磁场，使手机内部线圈产生感应电流，利用的是电磁感应原理。" },
    { key: "C", correct: false, reason: "蓝牙通信利用的是电磁波（无线电波），不是超声波。超声波属于声波，不是蓝牙传输指令的方式。" },
    { key: "D", correct: true, reason: "白炽灯工作时大部分电能转化为内能发热，只有少部分转化为光能；LED 灯把大部分电能转化为光能，发热损耗极少，因此相同亮度下 LED 灯发光效率更高。" }
  ],
  summary: "Wi-Fi、蓝牙、手机信号、遥控器无线信号都是电磁波；无线充电靠电磁感应。"
},
"16": {
  keys: [
    { q: "充电桩为电动汽车的电池充电", m: "充电时充电桩提供电能是电源，电池消耗电能转化为化学能是用电器。", at: [[1, "电动汽车的电池消耗电能，把电能转化为化学能储存起来，所以电池是用电器"]] },
    { q: "线路过于潮湿", m: "生活中的普通水含杂质是导体，会使不同线路直接导通形成短路。", at: [[2, "生活用水含有杂质，属于导体"]] }
  ],
  crux: 1,
  answer: "电池；短路",
  knowledge: [
    { name: "电源与用电器的区分", content: "在电路中提供电能的是电源，消耗电能的是用电器。蓄电池放电时是电源，充电时消耗电能，是用电器。" },
    { name: "短路的危害", content: "导线或导体把电源两极（或火线与零线）直接连通就会发生短路，电路中电流过大，容易烧坏设备甚至引发火灾。" }
  ],
  idea: "第一空看充电时谁提供电能、谁消耗电能；第二空想线路进水后，水能导电会把线路直接连在一起，造成什么电路故障。",
  steps: [
    { title: "第一空：判断用电器", work: ["给电池充电时，充电桩对外提供电能，相当于电源；电动汽车的电池消耗电能，把电能转化为化学能储存起来，所以电池是用电器。"] },
    { title: "第二空：判断电路故障", work: ["生活用水含有杂质，属于导体。充电桩线路潮湿进水后，水容易把火线和零线直接连通，导致电流不经过用电器直接形成回路，出现短路现象。"] }
  ],
  pitfalls: ["平时常见电池作电源，容易顺手把第一空写成“充电桩”。电池“供电”时是电源，“被充电”时是用电器。"]
},
"17": {
  keys: [
    { q: "汽油机", m: "汽油机是热机的一种，工作时把燃料燃烧放出的内能转化为机械能。", at: [[1, "汽油机是热机，把汽油燃烧放出的内能转化为机械能"]] },
    { q: "都不能再自动地用来驱动汽车", m: "能量转化和转移只能沿一定方向自发进行，不能自动逆转，即具有方向性。", at: [[2, "这说明能量的转化和转移具有方向性"]] }
  ],
  crux: 2,
  answer: "内能；方向性",
  knowledge: [
    { name: "热机的能量转化", content: "热机（如汽油机、柴油机）是利用内能做功的机械，把燃料燃烧释放的内能转化为机械能。" },
    { name: "能量转化和转移的方向性", content: "虽然自然界总能量守恒，但能量的转化和转移具有方向性，散失到环境中的内能无法自动重新聚集利用，因此仍需要节约能源。" }
  ],
  idea: "第一空按热机的定义填能量形式；第二空抓住“不能再自动地用来驱动汽车”，对应课本关于能量转化特点的关键词。",
  steps: [
    { title: "第一空：汽油机的能量转化", work: ["汽油燃烧把化学能转化为内能，汽油机是热机，把汽油燃烧放出的内能转化为机械能，从而驱动汽车行驶。"] },
    { title: "第二空：能量转化的特点", work: ["散失到空气中的摩擦生热、传热损失和废气内能，无法自动收集回来重新驱动汽车，这说明能量的转化和转移具有方向性。"] }
  ],
  pitfalls: ["第一空不要填“化学能”。题干问的是“汽油**燃烧放出的**____”，汽油燃烧后已经变成内能了。"]
},
"18": {
  keys: [
    { q: "电磁铁工作时", m: "电磁铁通电有磁性、断电磁性消失，利用的是电流的磁效应。", at: [[1, "电磁铁通电时产生磁性、断电时磁性消失，利用了电流的磁效应"]] },
    { q: "车库没有积水时，LED灯亮，车库有积水时，电铃响", m: "要分别找出没积水（电磁铁不通电）和有积水（电磁铁通电）时，动触点分别与 A 还是 B 接触。", at: [[2, "动触点与上方静触点 A 接触，所以 A 位置应装 LED 灯"], [2, "动触点离开 A、与下方静触点 B 接触，所以电铃应该安装在 B 位置"]] },
    { q: "衔铁左端连有下拉弹簧，右半段下方是电磁铁", src: "题图", m: "没通电时左端被弹簧往下拉、右端翘起接 A；通电时电磁铁吸下右端接 B。", at: [[2, "弹簧把杠杆左端向下拉，杠杆右端向上翘"], [2, "电磁铁通电产生磁性，向下吸引衔铁右半段"]] }
  ],
  crux: 2,
  answer: "磁；B",
  knowledge: [
    { name: "电流的磁效应", content: "通电导体周围存在磁场，电磁铁就是利用电流的磁效应制成的。" },
    { name: "电磁继电器的工作原理", content: "电磁继电器通过控制电路通断来控制电磁铁有无磁性，从而带动衔铁切换工作电路的触点，实现自动控制。" }
  ],
  idea: "先看清题图中衔铁杠杆的支点、左侧下拉弹簧和右侧电磁铁的位置，分别判断“无积水”和“有积水”两种状态下动触点接通 A 还是 B。",
  figures: [{
    svg: figQ18,
    caption: "车库积水自动报警器工作状态分析：无积水时接通上方 A，有积水时吸合接通下方 B",
    legend: [
      { color: BLUE, style: "solid", label: "无积水：弹簧拉左端，动触点上移接通 A（LED 灯）" },
      { color: RED, style: "solid", label: "有积水：电磁铁通电吸下右端，动触点下移接通 B（电铃）" }
    ]
  }],
  steps: [
    { title: "第一空：电磁铁的原理", work: ["电磁铁通电时产生磁性、断电时磁性消失，利用了电流的磁效应。"] },
    { title: "第二空：判断电铃的位置", work: ["车库没有积水时，左侧两个探测电极之间是空气，控制电路断开，电磁铁没有磁性。此时弹簧把杠杆左端向下拉，杠杆右端向上翘（图中蓝色箭头），动触点与上方静触点 A 接触，所以 A 位置应装 LED 灯。", "车库有积水并漫过两个电极时，雨水含有杂质能导电，左侧控制电路接通。电磁铁通电产生磁性，向下吸引衔铁右半段（图中红色箭头），动触点离开 A、与下方静触点 B 接触，所以电铃应该安装在 B 位置。"] }
  ],
  pitfalls: ["看清支点在弹簧和电磁铁之间：弹簧向下拉杠杆左端，会使杠杆右端向上翘，不是向下落。"]
},
"19": {
  keys: [
    { q: "板材局部发生熔化", m: "螺钉旋转摩擦生热使板材局部由固态变成了液态。", at: [[1, "摩擦生热使板材局部由固态熔化为液态"]] },
    { q: "螺钉停止转动", m: "不再摩擦生热，液态板材散热降温重新变回固态，是凝固。", at: [[1, "板材局部由液态冷却放热重新变为固态，这一物态变化是凝固"]] },
    { goal: true, q: "螺钉所选的材质的熔点", m: "要让板材熔化而螺钉本身保持固态不熔化，螺钉熔点必须更高。" }
  ],
  crux: 2,
  answer: "凝固；高于",
  knowledge: [{ name: "熔化与凝固及熔点", content: "物质由固态变为液态叫熔化（吸热），由液态变为固态叫凝固（放热）。晶体在达到熔点并继续吸热时才会熔化，熔点越高的材料越不容易熔化。" }],
  idea: "第一空看螺钉停止转动后板材的状态变化（液态→固态）；第二空想清楚摩擦时谁该熔化、谁不能熔化。",
  steps: [
    { title: "第一空：判断物态变化", work: ["螺钉高速旋转压向金属板材时，摩擦生热使板材局部由固态熔化为液态；当螺纹完全拧入并停止转动后，不再产热，板材局部由液态冷却放热重新变为固态，这一物态变化是凝固。"] },
    { title: "第二空：比较熔点高低", work: ["在“热融紧固”过程中，要求金属板材局部熔化，同时螺钉自身必须保持固态不变形，因此螺钉材质的熔点必须高于板材的熔点。"] }
  ],
  summary: "金属加工中“让甲熔化、让乙不熔化”，乙的熔点一定要高于甲的熔点。"
},
"20": {
  keys: [
    { q: "让电动机和发热管同时工作产生热风", m: "两个开关配合可以让电动机 $\\text{M}$ 和发热管 $R$ 一起通电。", at: [[1, "既能与发热管同时工作"]] },
    { q: "让电动机单独工作吹冷风", m: "电动机可以不依赖发热管单独工作，说明电动机和发热管是并联关系。", at: [[1, "又能单独工作，说明两条支路互不阻碍，电动机 $\\text{M}$ 与发热管 $R$ 必须并联"]] },
    { q: "不会只发热而不吹风", m: "干路放总开关 $\\text{S}_1$，发热管支路放开关 $\\text{S}_2$；不闭合 $\\text{S}_1$ 时发热管绝不会通电。", at: [[2, "把总开关 $\\text{S}_1$ 放在干路中，把支路开关 $\\text{S}_2$ 与发热管 $R$ 串联在发热管所在支路中"]] },
    { goal: true, q: "画出空气炸锅的电路图", m: "利用框内已给电源，规范画出电路符号并标字母。" }
  ],
  crux: 2,
  answer: "将总开关 $\\text{S}_1$ 接在干路中，电动机 $\\text{M}$ 与串联了开关 $\\text{S}_2$ 的发热管 $R$ 并联后接入电源。",
  knowledge: [{ name: "按要求设计串并联电路", content: "两个用电器可以单独工作，说明两个用电器并联；若乙工作必须以甲工作为前提，则把总开关接在干路，把另一个开关接在乙所在支路中。" }],
  idea: "先定电动机 $\\text{M}$ 和发热管 $R$ 的连接方式（并联），再确定两个开关 $\\text{S}_1$、$\\text{S}_2$ 分别放在干路还是哪条支路。",
  figures: [{
    svg: figQ20,
    caption: "空气炸锅标准电路图：干路接总开关 $\\text{S}_1$，支路开关 $\\text{S}_2$ 单独控制发热管 $R$",
    legend: [
      { color: RED, style: "solid", label: "干路及总开关 $\\text{S}_1$（同时控制 $\\text{M}$ 和 $R$）" },
      { color: BLUE, style: "solid", label: "发热管支路：开关 $\\text{S}_2$ 与发热管 $R$ 串联" }
    ]
  }],
  steps: [
    { title: "判断电动机 $\\text{M}$ 和发热管 $R$ 的连接方式", work: ["电动机既能与发热管同时工作，又能单独工作，说明两条支路互不阻碍，电动机 $\\text{M}$ 与发热管 $R$ 必须并联。"], why: "如果串联，发热管不工作时电动机也无法单独工作。" },
    { title: "确定两个开关的位置", work: ["为了保证“不会只发热而不吹风”，把总开关 $\\text{S}_1$ 放在干路中，把支路开关 $\\text{S}_2$ 与发热管 $R$ 串联在发热管所在支路中。"] },
    { title: "画出规范电路图", work: ["从框内左侧电源上端引线经过干路开关 $\\text{S}_1$ 后分出两条支路：上支路接电动机 $\\text{M}$，下支路串联开关 $\\text{S}_2$ 和电阻 $R$，两支路右端汇合后连回电源下端，导线连接节点画实心黑点。"] }
  ],
  check: "代入三种开关状态验证：只闭合 $\\text{S}_1$ 时，只有 $\\text{M}$ 通电吹冷风；同时闭合 $\\text{S}_1$ 和 $\\text{S}_2$ 时，$\\text{M}$ 和 $R$ 同时工作吹热风；只闭合 $\\text{S}_2$、断开 $\\text{S}_1$ 时，干路断开，都不工作，不会出现只发热不吹风。",
  scoring: ["参考分法：电动机 $\\text{M}$ 与发热管 $R$ 并联 1 分；总开关 $\\text{S}_1$ 在干路、开关 $\\text{S}_2$ 在发热管支路 1 分；电路符号规范、导线连接点有实心点并标清字母 1 分。"],
  pitfalls: ["如果把 $\\text{S}_2$ 错画在电动机支路上，只闭合 $\\text{S}_1$ 时就会出现“只发热不吹风”，正好违背题意。"]
},
"21": {
  keys: [
    { q: "按照安全用电的原则", m: "开关和保险丝接火线，电热丝另一端接零线，金属外壳接地线。", at: [[2, "开关和保险丝必须串联在火线上"], [2, "电热丝另一端接零线"], [2, "金属外壳必须接地线"]] },
    { q: "右图是插在插座上的插头", m: "三孔插座遵循“左零右火上接地”，所以插头引线从左到右依次为零线、地线、火线。", at: [[1, "插头下端伸出的三条引线从左到右依次是零线、地线、火线"]] },
    { q: "导线不要交叉", m: "火线从上方绕过插座外侧连到右侧火线，可使三条导线完全不交叉。", at: [[3, "从电热水壶上接线出发，向上绕过插座上方和右侧，连到插头最右侧的火线引线"]] },
    { goal: true, q: "连接到插头的对应导线上", m: "把水壶三条线准确接到插头对应的火、零、地线上。" }
  ],
  crux: 3,
  answer: "将开关与保险丝所在的上接线向上绕过插座外侧连至插头右侧火线，电热丝的中接线直连插头左侧零线，金属外壳的下接线直连插头中间地线，三条导线互不交叉。",
  knowledge: [{ name: "三孔插座与安全用电接线原则", content: "面对三孔插座，接线口诀为“左零右火上接地”。家庭电路中开关和保险丝必须接在火线上，有金属外壳的大功率用电器，金属外壳必须接地线。" }],
  idea: "先标出插头三条引线哪根是零线、哪根是地线、哪根是火线，再按安全用电原则一一配对，最后合理绕线避开交叉。",
  figures: [{
    svg: figQ21,
    caption: "电热水壶安全用电无交叉连线图：红线接火线，蓝线接零线，绿线接地线",
    legend: [
      { color: RED, style: "solid", label: "火线：上接线（开关、保险丝）绕插座外侧接插头右线" },
      { color: BLUE, style: "solid", label: "零线：中接线（电热丝）直连插头左线" },
      { color: GREEN, style: "solid", label: "地线：下接线（金属外壳）直连插头中线" }
    ]
  }],
  steps: [
    { title: "辨认插头三条引线", work: ["面对三孔插座遵循“左零右火上接地”，因此插在插座上的插头，左边插脚接零线、上面插脚接地线、右边插脚接火线。插头下端伸出的三条引线从左到右依次是零线、地线、火线。"] },
    { title: "对应水壶的三条接线", work: ["安全用电要求开关和保险丝必须串联在火线上，所以电热水壶最上面的接线应接火线（插头右线）。", "电热丝另一端接零线，所以中间接线应接零线（插头左线）。", "为防止外壳漏电触电，金属外壳必须接地线，所以最下面的接线应接地线（插头中线）。"] },
    { title: "规划无交叉走线", work: ["先把中接线水平直连插头左线（图中蓝色线），再把下接线水平直连插头中线（图中绿色线）。", "最后从电热水壶上接线出发，向上绕过插座上方和右侧，连到插头最右侧的火线引线（图中红色线），这样三条导线完全不交叉。"] }
  ],
  scoring: ["参考分法：上接线接右侧火线 1 分；中接线接左侧零线 1 分；下接线接中间地线且三条导线互不交叉 1 分。"],
  pitfalls: ["忘记“导线不要交叉”的要求，直接把上接线横穿斜连到最右线会与零线、地线交叉而被扣分。"]
},
"22": {
  keys: [
    { q: "在热水器水箱中注满水", m: "水的质量等于铭牌上的最大装水量 13 kg。", at: [[1, "因为水箱注满水，所以水的质量 $m=13\\,\\text{kg}$"]] },
    { q: "最大装水量为 13 kg", src: "题干表格", m: "直接得到水的质量 $m=13\\,\\text{kg}$。", at: [[1, "最大装水量为 $13\\,\\text{kg}$"]] },
    { q: "0 min 对应 20℃，4 min 对应 70℃", src: "题图乙", m: "加热 4 min 水温由 20℃ 升到 70℃，温度变化量为 50℃。", at: [[1, "$\\Delta t=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$"]] },
    { q: "水的比热容为4.2×10³J/(kg·℃)", m: "代入吸热公式 $Q_{\\text{吸}}=cm\\Delta t$ 计算水吸收的热量。", at: [[2, "$Q_{\\text{吸}}=cm\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times13\\,\\text{kg}\\times50\\,^\\circ\\text{C}=2.73\\times10^6\\,\\text{J}$"]] },
    { q: "天然气的热值约为4×10⁷J/m³", m: "结合消耗的体积 $0.1\\,\\text{m}^3$，用 $Q_{\\text{放}}=Vq$ 算放出的总热量。", at: [[3, "天然气热值 $q=4\\times10^7\\,\\text{J/m}^3$"]] },
    { q: "消耗了0.1m³的天然气", m: "气体燃料体积 $V=0.1\\,\\text{m}^3$。", at: [[3, "消耗天然气体积 $V=0.1\\,\\text{m}^3$"]] },
    { goal: true, q: "这个燃气热水器的效率是多少", m: "用有效吸收的热量 $Q_{\\text{吸}}$ 除以天然气放出的总热量 $Q_{\\text{放}}$。" }
  ],
  crux: 1,
  end: [4, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}=\\dfrac{2.73\\times10^6\\,\\text{J}}{4\\times10^6\\,\\text{J}}=68.25\\%$"],
  answer: "（1）$2.73\\times10^6\\,\\text{J}$；（2）$68.25\\%$",
  knowledge: [
    { name: "热量计算公式", content: "物体吸热 $Q_{\\text{吸}}=cm\\Delta t$（$c$ 是比热容，$m$ 是质量，$\\Delta t$ 是升高的温度）；气体燃料完全燃烧放热 $Q_{\\text{放}}=Vq$（$V$ 是体积，$q$ 是热值）。" },
    { name: "热效率", content: "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}$，表示水实际吸收的热量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "先从表格读出满箱水的质量，再从图乙读出初温和 $4\\,\\text{min}$ 时的末温算出温升 $\\Delta t$，最后依次求 $Q_{\\text{吸}}$、$Q_{\\text{放}}$ 和效率 $\\eta$。",
  figures: [{
    svg: figQ22,
    caption: "由图乙读出 $0\\,\\text{min}$ 时初温为 $20\\,^\\circ\\text{C}$，$4\\,\\text{min}$ 时末温为 $70\\,^\\circ\\text{C}$",
    legend: [
      { color: RED, style: "dashed", label: "加热 $4\\,\\text{min}$ 对应的初温、末温及温升 $\\Delta t=50\\,^\\circ\\text{C}$" },
      { color: GRAY, style: "dashed", label: "原图中 $2\\,\\text{min}$ 与 $6\\,\\text{min}$ 对应的参考虚线" }
    ]
  }],
  steps: [
    { title: "从表格与图乙读出质量和温升", work: ["由铭牌表格可知，热水器最大装水量为 $13\\,\\text{kg}$；因为水箱注满水，所以水的质量 $m=13\\,\\text{kg}$。", "由图乙可知，横轴 $0\\,\\text{min}$ 处纵轴对应初温 $t_0=20\\,^\\circ\\text{C}$，横轴 $4\\,\\text{min}$ 处纵轴对应末温 $t=70\\,^\\circ\\text{C}$，所以水温升高了 $\\Delta t=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$。"], why: "图乙纵轴的起点是 $20\\,^\\circ\\text{C}$，不是 $0\\,^\\circ\\text{C}$，求温升必须用末温减去初温。" },
    { title: "第 (1) 问：计算水吸收的热量", work: ["$Q_{\\text{吸}}=cm\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times13\\,\\text{kg}\\times50\\,^\\circ\\text{C}=2.73\\times10^6\\,\\text{J}$"], why: "比热容、质量和温度变化量均已统一为国际单位，直接代入公式。" },
    { title: "第 (2) 问：计算天然气完全燃烧放出的热量", work: ["消耗天然气体积 $V=0.1\\,\\text{m}^3$，天然气热值 $q=4\\times10^7\\,\\text{J/m}^3$，完全燃烧放出的热量为：", "$Q_{\\text{放}}=Vq=0.1\\,\\text{m}^3\\times4\\times10^7\\,\\text{J/m}^3=4\\times10^6\\,\\text{J}$"], why: "天然气是气体，热值单位是 $\\text{J/m}^3$，用体积 $V$ 乘热值 $q$。" },
    { title: "第 (2) 问：计算燃气热水器的效率", work: ["$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}=\\dfrac{2.73\\times10^6\\,\\text{J}}{4\\times10^6\\,\\text{J}}=68.25\\%$", "答：（1）加热 $4\\,\\text{min}$，水吸收的热量为 $2.73\\times10^6\\,\\text{J}$；（2）这个燃气热水器的效率是 $68.25\\%$。"] }
  ],
  check: "反推验证：$4\\times10^6\\,\\text{J}\\times68.25\\%=2.73\\times10^6\\,\\text{J}$，且 $68.25\\%$ 处于常见燃气热水器合理效率范围（$60\\%\\sim85\\%$）内。",
  scoring: ["参考分法：第 (1) 问读出 $\\Delta t=50\\,^\\circ\\text{C}$ 并写出 $Q_{\\text{吸}}=cm\\Delta t$ 占 1 分，代入带单位数据算出 $2.73\\times10^6\\,\\text{J}$ 占 1 分。", "第 (2) 问算出 $Q_{\\text{放}}=4\\times10^6\\,\\text{J}$ 占 1 分，写出效率公式并算出 $68.25\\%$ 占 2 分。"],
  pitfalls: ["容易直接把图乙 $4\\,\\text{min}$ 对应的 $70\\,^\\circ\\text{C}$ 当成 $\\Delta t$ 代入，漏减了初温 $20\\,^\\circ\\text{C}$。"]
},
"23": {
  keys: [
    { q: "灯L标有“6V 3.6W”字样", m: "灯泡额定电压 $U_{\\text{额}}=6\\,\\text{V}$，额定功率 $P_{\\text{额}}=3.6\\,\\text{W}$。", at: [[1, "灯泡两端的电压 $U_{\\text{L}}=U_{\\text{额}}=6\\,\\text{V}$，实际功率 $P_{\\text{L}}=P_{\\text{额}}=3.6\\,\\text{W}$"]] },
    { q: "灯泡正常发光", m: "灯泡两端实际电压等于额定电压 6V，且并联电路各支路电压等于电源电压，所以电源和电阻 R 两端电压都是 6V。", at: [[1, "电源电压 $U=U_R=U_{\\text{L}}=6\\,\\text{V}$"]] },
    { q: "电流表的示数为0.8A", m: "由题图可知电流表在干路上，测干路总电流 $I=0.8\\,\\text{A}$。", at: [[2, "干路总电流 $I=0.8\\,\\text{A}$"]] },
    { q: "定值电阻R与灯泡L并联，电流表在干路", src: "题图", m: "并联电路各支路电压相等，干路电流等于各支路电流之和。", at: [[1, "定值电阻 $R$ 与灯泡 $\\text{L}$ 并联"], [2, "$I_R=I-I_{\\text{L}}=0.8\\,\\text{A}-0.6\\,\\text{A}=0.2\\,\\text{A}$"]] },
    { goal: true, q: "10s内电流通过定值电阻R做了多少功", m: "先求通过 $R$ 的电流 $I_R$，再用 $W_R=U_R I_R t$ 计算电功。" }
  ],
  crux: 2,
  end: [3, "$W_R=U_R I_R t=6\\,\\text{V}\\times0.2\\,\\text{A}\\times10\\,\\text{s}=12\\,\\text{J}$"],
  answer: "（1）$0.6\\,\\text{A}$；（2）$12\\,\\text{J}$",
  knowledge: [
    { name: "并联电路的电流与电压规律", content: "并联电路中，各支路两端的电压都相等，且等于电源电压（$U=U_1=U_2$）；干路总电流等于各支路电流之和（$I=I_1+I_2$）。" },
    { name: "电功率与电功公式", content: "$P=UI$（变形得 $I=\\dfrac{P}{U}$）；电功 $W=UIt$，计算时电压、电流、时间分别用 $\\text{V}$、$\\text{A}$、$\\text{s}$，电功单位为 $\\text{J}$。" }
  ],
  idea: "先看电路图认清并联结构和干路电流表，用“灯泡正常发光”确定电源电压和灯泡电流，再相减求电阻 $R$ 的电流并算电功。",
  figures: [{
    svg: figQ23,
    caption: "并联电路电流分配示意图：电源电压为 $6\\,\\text{V}$，干路电流 $0.8\\,\\text{A}$ 分流至 $\\text{L}$ 和 $R$",
    legend: [
      { color: BLUE, style: "solid", label: "灯泡 $\\text{L}$ 支路电流 $I_{\\text{L}}=0.6\\,\\text{A}$" },
      { color: RED, style: "solid", label: "定值电阻 $R$ 支路电流 $I_R=0.2\\,\\text{A}$" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：求通过灯 L 的电流", work: ["由题图可知，定值电阻 $R$ 与灯泡 $\\text{L}$ 并联，电流表 $\\text{A}$ 接在干路上。", "闭合开关 $\\text{S}$ 后灯泡正常发光，说明灯泡两端的电压 $U_{\\text{L}}=U_{\\text{额}}=6\\,\\text{V}$，实际功率 $P_{\\text{L}}=P_{\\text{额}}=3.6\\,\\text{W}$，且并联电路各支路电压相等，电源电压 $U=U_R=U_{\\text{L}}=6\\,\\text{V}$。", "由 $P=UI$ 得通过灯 $\\text{L}$ 的电流：$I_{\\text{L}}=\\dfrac{P_{\\text{L}}}{U_{\\text{L}}}=\\dfrac{3.6\\,\\text{W}}{6\\,\\text{V}}=0.6\\,\\text{A}$。"], why: "“正常发光”意味着灯泡刚好在额定电压和额定功率下工作。" },
    { title: "第 (2) 问：求通过定值电阻 R 的电流", work: ["干路总电流 $I=0.8\\,\\text{A}$，由并联电路干路电流等于各支路电流之和得：", "$I_R=I-I_{\\text{L}}=0.8\\,\\text{A}-0.6\\,\\text{A}=0.2\\,\\text{A}$"], why: "电流表测的是总电流，减掉灯泡支路电流才是定值电阻支路电流。" },
    { title: "第 (2) 问：求 10s 内电流通过 R 做的功", work: ["$W_R=U_R I_R t=6\\,\\text{V}\\times0.2\\,\\text{A}\\times10\\,\\text{s}=12\\,\\text{J}$", "答：（1）通过灯 $\\text{L}$ 的电流为 $0.6\\,\\text{A}$；（2）$10\\,\\text{s}$ 内电流通过定值电阻 $R$ 做了 $12\\,\\text{J}$ 的功。"] }
  ],
  check: "由欧姆定律可得 $R=\\dfrac{U_R}{I_R}=\\dfrac{6\\,\\text{V}}{0.2\\,\\text{A}}=30\\,\\Omega$，改用 $W_R=I_R^2 R t=(0.2\\,\\text{A})^2\\times30\\,\\Omega\\times10\\,\\text{s}=12\\,\\text{J}$，结果完全一致。",
  scoring: ["参考分法：第 (1) 问写出 $I_{\\text{L}}=\\dfrac{P_{\\text{L}}}{U_{\\text{L}}}$ 并算出 $0.6\\,\\text{A}$ 占 3 分。", "第 (2) 问算出 $I_R=0.2\\,\\text{A}$ 占 2 分，写出 $W_R=U_R I_R t$ 并算出 $12\\,\\text{J}$ 占 2 分。"],
  pitfalls: ["算电阻 $R$ 的电功时，切忌直接把干路总电流 $0.8\\,\\text{A}$ 当成通过 $R$ 的电流代入。"]
},
"24": {
  keys: [
    { q: "电源电压为24V", m: "不管切到高温档还是低温档，电路总电压始终是 $U=24\\,\\text{V}$。", at: [[1, "电源电压 $U=24\\,\\text{V}$"], [2, "电源电压 $U=24\\,\\text{V}$"]] },
    { q: "“高温”档时电路中的电流为1.5A", m: "看图乙，开关接“高温”时只有 $R_1$ 单独接入电路，可直接算出 $R_1$。", at: [[1, "开关 $\\text{S}$ 接“高温”触点时，只有电热丝 $R_1$ 单独接入电路"], [1, "高温档电流 $I_{\\text{高}}=1.5\\,\\text{A}$"]] },
    { q: "“低温”档功率为24W", m: "看图乙，开关接“低温”时 $R_1$ 和 $R_2$ 串联，总功率 $P_{\\text{低}}=24\\,\\text{W}$，用 $I=\\dfrac{P}{U}$ 求总电流。", at: [[2, "开关 $\\text{S}$ 接“低温”触点时，$R_1$ 与 $R_2$ 串联"], [2, "低温档总功率 $P_{\\text{低}}=24\\,\\text{W}$"]] },
    { q: "处于“低温”档加热5min", m: "先统一时间单位 $t=5\\,\\text{min}=300\\,\\text{s}$，且串联电路中通过 $R_1$ 的电流等于 $I_{\\text{低}}=1\\,\\text{A}$。", at: [[3, "$t=5\\,\\text{min}=300\\,\\text{s}$"], [3, "通过 $R_1$ 的电流等于电路总电流 $I_{\\text{低}}=1\\,\\text{A}$"]] },
    { goal: true, q: "电流通过R₁产生的热量", m: "用焦耳定律 $Q_1=I_{\\text{低}}^2 R_1 t$ 计算，不要误算成电路总热量。" }
  ],
  crux: 3,
  end: [3, "$Q_1=I_{\\text{低}}^2 R_1 t=(1\\,\\text{A})^2\\times16\\,\\Omega\\times300\\,\\text{s}=4800\\,\\text{J}$"],
  answer: "（1）$16\\,\\Omega$；（2）$1\\,\\text{A}$；（3）$4800\\,\\text{J}$",
  knowledge: [
    { name: "多档位电热器电路分析", content: "电源电压 $U$ 恒定时，由 $P=\\dfrac{U^2}{R}$ 可知，电路总电阻越小，总功率越大（高温档）；总电阻越大，总功率越小（低温档）。" },
    { name: "焦耳定律", content: "$Q=I^2Rt$，计算电流通过某一电阻产生的热量时，$I$、$R$、$t$ 必须对应同一电阻和同一工作状态，且时间单位换成秒（$\\text{s}$）。" }
  ],
  idea: "先看图乙分清“高温”档（只接 $R_1$）和“低温”档（$R_1$、$R_2$ 串联）两种电路，再依次用欧姆定律、电功率公式和焦耳定律计算。",
  figures: [{
    svg: figQ24,
    caption: "座椅加热电路的“高温”档与“低温”档等效电路对比",
    legend: [
      { color: RED, style: "solid", label: "高温档通路：仅 $R_1$ 接入 $24\\,\\text{V}$ 电源" },
      { color: BLUE, style: "solid", label: "低温档通路：$R_1$ 与 $R_2$ 串联接入 $24\\,\\text{V}$ 电源" },
      { color: GRAY, style: "dashed", label: "该档位下未接入电路的部分" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：求电热丝 R₁ 的阻值", work: ["由图乙可知，开关 $\\text{S}$ 接“高温”触点时，只有电热丝 $R_1$ 单独接入电路（左图红色通路）。", "此时电源电压 $U=24\\,\\text{V}$，高温档电流 $I_{\\text{高}}=1.5\\,\\text{A}$，由欧姆定律 $I=\\dfrac{U}{R}$ 得：", "$R_1=\\dfrac{U}{I_{\\text{高}}}=\\dfrac{24\\,\\text{V}}{1.5\\,\\text{A}}=16\\,\\Omega$"] },
    { title: "第 (2) 问：求“低温”档加热时通过座椅垫的电流", work: ["由图乙可知，开关 $\\text{S}$ 接“低温”触点时，$R_1$ 与 $R_2$ 串联（右图蓝色通路）。", "此时电源电压 $U=24\\,\\text{V}$，低温档总功率 $P_{\\text{低}}=24\\,\\text{W}$，由 $P=UI$ 得：", "$I_{\\text{低}}=\\dfrac{P_{\\text{低}}}{U}=\\dfrac{24\\,\\text{W}}{24\\,\\text{V}}=1\\,\\text{A}$"] },
    { title: "第 (3) 问：求“低温”档加热 5min 电流通过 R₁ 产生的热量", work: ["先统一时间单位：$t=5\\,\\text{min}=300\\,\\text{s}$。", "在“低温”档时，$R_1$ 与 $R_2$ 串联，通过 $R_1$ 的电流等于电路总电流 $I_{\\text{低}}=1\\,\\text{A}$。", "由焦耳定律 $Q=I^2Rt$ 得：$Q_1=I_{\\text{低}}^2 R_1 t=(1\\,\\text{A})^2\\times16\\,\\Omega\\times300\\,\\text{s}=4800\\,\\text{J}$。", "答：（1）电热丝 $R_1$ 的阻值为 $16\\,\\Omega$；（2）处于“低温”档加热时通过座椅垫的电流为 $1\\,\\text{A}$；（3）处于“低温”档加热 $5\\,\\text{min}$ 电流通过 $R_1$ 产生的热量为 $4800\\,\\text{J}$。"], why: "注意题目只求电流通过 $R_1$ 产生的热量，不是整个电路的总热量；并且“低温”档时 $R_1$ 两端电压不再是 $24\\,\\text{V}$，不能用 $\\dfrac{U^2}{R_1}t$ 算。" }
  ],
  check: "低温档时 $R_1$ 两端电压 $U_1=I_{\\text{低}} R_1=1\\,\\text{A}\\times16\\,\\Omega=16\\,\\text{V}$，用 $Q_1=U_1 I_{\\text{低}} t=16\\,\\text{V}\\times1\\,\\text{A}\\times300\\,\\text{s}=4800\\,\\text{J}$，与上式结果相同，且小于整个电路 $5\\,\\text{min}$ 产生的总热量 $24\\,\\text{W}\\times300\\,\\text{s}=7200\\,\\text{J}$，合理。",
  scoring: ["参考分法：第 (1) 问写出公式并算出 $R_1=16\\,\\Omega$ 占 2 分。", "第 (2) 问写出公式并算出 $I_{\\text{低}}=1\\,\\text{A}$ 占 2 分。", "第 (3) 问换算 $t=300\\,\\text{s}$ 并用 $Q_1=I_{\\text{低}}^2 R_1 t$ 算出 $4800\\,\\text{J}$ 占 2 分。"],
  pitfalls: ["第 (3) 问两大常见错误：一是直接算总热量 $Q_{\\text{总}}=P_{\\text{低}}t=24\\,\\text{W}\\times300\\,\\text{s}=7200\\,\\text{J}$，忘了题目只问 $R_1$ 产生的热量；二是没把 $5\\,\\text{min}$ 换成 $300\\,\\text{s}$。"]
},
"25": {
  keys: [
    { q: "初始温度/℃ 与 升高的温度/℃", src: "题干表格", m: "必须测出加热后的末温，才能用“末温减去初始温度”算出升高的温度。", at: [[1, "表格里已有“初始温度/℃”和“升高的温度/℃”，缺少用来相减的“末温/℃”"]] },
    { q: "相同的电加热器", m: "相同时间内放出的热量相等，因此水和食用油在相同时间内吸收的热量相等（转换法）。", at: [[2, "选用相同的电加热器，相同时间内水和食用油吸收的热量相等"]] },
    { q: "相同质量的水和食用油", m: "控制质量相同；水的比热容比食用油大，吸收相同热量时食用油升高的温度多。", at: [[2, "相同质量的水和食用油吸收相同热量时，食用油的温度升高得更多"]] },
    { q: "升高了相同的温度", m: "质量相同、升高温度相同，吸收的热量一样多；加热时间更长说明单位时间内液体获得的热量少。", at: [[3, "相同质量的水和油升高相同温度，需要吸收的热量是相同的"]] },
    { q: "小明组加热时间更长一些", m: "说明小明组单位时间内传给液体的热量少，可能是电加热器功率小或热量散失多。", at: [[3, "小明组所用时间更长，说明单位时间内液体获得的热量较少"]] }
  ],
  crux: 2,
  answer: "（1）末温/℃；（2）C；（3）电加热器的功率较小（或热量散失较多）",
  knowledge: [
    { name: "比较不同物质吸热情况的实验方法", content: "用控制变量法保持两种液体质量相同，用转换法以相同电加热器的加热时间长短来表示液体吸收热量的多少。" },
    { name: "比热容与温度—时间图像", content: "质量相同的不同液体吸收相同热量时，比热容小的物质升温快，在温度—时间图像中图线更陡、位于上方。" }
  ],
  idea: "紧扣“相同电加热器意味着相同时间吸热相同”和“水的比热容大于食用油”，依次补全表格、筛选图像并分析加热时间偏长的原因。",
  figures: [{
    svg: figQ25,
    caption: "正确“温度—时间”图像（对应图 C）：相同加热时间内，食用油升高的温度大于水",
    legend: [
      { color: RED, style: "solid", label: "食用油：比热容小，相同时间温升大、图线更陡" },
      { color: BLUE, style: "solid", label: "水：比热容大，相同时间温升小、图线更平缓" },
      { color: GRAY, style: "dashed", label: "初温线与相同加热时间对比线" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：补全表格栏目", work: ["要得到“升高的温度”，需要用加热结束时的温度减去初始温度。表格里已有“初始温度/℃”和“升高的温度/℃”，缺少用来相减的“末温/℃”。"], why: "注意按照表格前后列的格式，栏目名称后面要带上单位“/℃”。" },
    { title: "第 (2) 问：筛选正确图像", work: ["先看“吸收热量—时间”图像 A 和 B：选用相同的电加热器，相同时间内水和食用油吸收的热量相等，两条图线应当完全重合，所以 A、B 都错。", "再看“温度—时间”图像 C 和 D：水的比热容大于食用油，由 $Q=cm\\Delta t$ 可知，相同质量的水和食用油吸收相同热量时，食用油的温度升高得更多。图中相同时间（灰色竖直虚线）处，食用油的图线应该在水的上方、更陡，所以选 C，D 画反了。"] },
    { title: "第 (3) 问：分析加热时间更长的原因", work: ["相同质量的水和油升高相同温度，需要吸收的热量是相同的。", "小明组所用时间更长，说明单位时间内液体获得的热量较少，原因可能是小明组所用的电加热器的功率较小，或者是实验装置保温不好、热量散失较多。"] }
  ],
  pitfalls: ["第 (1) 问只写“末温”漏写单位“/℃”会被扣分，要参照相邻表头格式写全。"],
  summary: "比较吸热能力实验题：相同加热器看时间就是看吸热，比热容大的水升温慢、图线平缓。"
},
"26": {
  keys: [
    { q: "电压为6V的电源", m: "电源电压 6V 远高于灯泡的 3.8V；若滑动变阻器阻值为 0，6V 直接加在灯泡上会烧坏灯泡。", at: [[2, "把 $6\\,\\text{V}$ 的电源电压几乎全部加在额定电压为 $3.8\\,\\text{V}$ 的小灯泡两端"]] },
    { q: "“3.8V”的小灯泡", m: "灯泡额定电压 3.8V 大于 3V，所以电压表必须选 0～15V 量程。", at: [[1, "小灯泡额定电压 $3.8\\,\\text{V}$ 大于 $3\\,\\text{V}$，电压表应选 $0\\sim15\\,\\text{V}$ 量程"], [3, "$R=\\dfrac{3.8\\,\\text{V}}{0.4\\,\\text{A}}=9.5\\,\\Omega$"]] },
    { q: "灯泡立即发出耀眼的光并很快熄灭", m: "说明电路电流过大、滑动变阻器没有限流保护作用，接成了上面两个接线柱。", at: [[2, "闭合开关后滑动变阻器接入电路的电阻几乎为零"]] },
    { q: "图乙电流表指针指在 0.4 A 处", src: "题图乙", m: "选 0～0.6A 量程，分度值 0.02A，读出电流为 0.4A。", at: [[3, "指针指在 $0.4\\,\\text{A}$ 刻度线上"]] },
    { q: "断电很长一段时间后", m: "灯丝冷却到室温，温度大幅降低，金属灯丝电阻显著变小但不为零。", at: [[3, "断电冷却后灯丝温度大幅降低，金属电阻随温度降低而明显减小，但导体电阻不可能变为 $0\\,\\Omega$"]] },
    { q: "表格四次测得电阻分别为 5Ω、5.6Ω、5.4Ω、5Ω", src: "题干表格", m: "随电压增大电阻未持续变大，只在 5Ω 附近误差波动，是定值电阻。", at: [[4, "四次电阻值在 $5\\,\\Omega$ 左右小幅波动，没有随电压和电流增大而明显持续增大"]] }
  ],
  crux: 1,
  answer: "（1）将开关右端接滑动变阻器左上柱，滑动变阻器右下柱 $B$ 接小灯泡右端，电压表“15”接线柱接小灯泡右端，电流表“0.6”接线柱接小灯泡左端（一上一下且无交叉）；（2）滑动变阻器的上面两个接线柱；（3）$9.5\\,\\Omega$；$1\\,\\Omega$；（4）定值电阻",
  knowledge: [
    { name: "伏安法测电阻与电路连接", content: "由 $R=\\dfrac{U}{I}$ 测电阻：电流表串联、电压表并联，电表均正进负出且按最大测量值选量程；滑动变阻器按“一上一下”串联接入，起保护电路和改变电压电流的作用。" },
    { name: "灯丝电阻与温度的关系", content: "小灯泡灯丝（金属钨）的电阻随温度升高而增大、随温度降低而减小；定值电阻的阻值基本不随电压、电流变化。" }
  ],
  idea: "依次按“选量程连实物→由烧灯反推变阻器错接→读表算阻值并比较冷热态电阻→看表格电阻是否恒定判导体”四步解答。",
  figures: [{
    svg: figQ26,
    caption: "第 (1) 问实物电路完整连线图：黑线为原图已有导线，红线为补画的四根无交叉导线",
    legend: [{ color: RED, style: "solid", label: "补画的四根导线：①开关右到变阻器左上；②变阻器 $B$ 到灯右端；③电压表 15 到灯右端；④电流表 0.6 到灯左端" }]
  }],
  steps: [
    { title: "第 (1) 问：连接实物电路", work: ["选量程：小灯泡额定电压 $3.8\\,\\text{V}$ 大于 $3\\,\\text{V}$，电压表应选 $0\\sim15\\,\\text{V}$ 量程，接“15”接线柱；结合图乙指针位置，若按 $0\\sim3\\,\\text{A}$ 量程读为 $2\\,\\text{A}$，已超过滑动变阻器允许通过的最大电流 $1.5\\,\\text{A}$，因此电流表应选 $0\\sim0.6\\,\\text{A}$ 量程，接“0.6”接线柱。", "补连四根导线（图中红线，均不交叉）：①开关右接线柱接滑动变阻器左上接线柱；②滑动变阻器右下 $B$ 接线柱绕行至小灯泡右接线柱（按“一上一下”接入，且滑片在最左端时阻值最大）；③电压表“15”接线柱接小灯泡右接线柱（与小灯泡并联且正进负出）；④电流表“0.6”接线柱接小灯泡左接线柱。"], why: "原图已把电源负极接电流表“−”、电压表“−”接小灯泡左端，按上述四根红线连接，正好保证电流从电流表和电压表的正接线柱流入、负接线柱流出。" },
    { title: "第 (2) 问：分析灯泡烧毁的原因", work: ["灯泡立即发出耀眼的光并熄灭，说明闭合开关后滑动变阻器接入电路的电阻几乎为零，把 $6\\,\\text{V}$ 的电源电压几乎全部加在额定电压为 $3.8\\,\\text{V}$ 的小灯泡两端，电流过大烧断了灯丝。", "闭合开关后滑动变阻器接入电阻几乎为零，是因为在连接电路时，导线误接到了滑动变阻器的上面两个接线柱（只接入了上方的金属杆，相当于一根导线）。"] },
    { title: "第 (3) 问：求正常发光电阻与判断冷态电阻", work: ["图乙电流表选用 $0\\sim0.6\\,\\text{A}$ 量程，分度值为 $0.02\\,\\text{A}$，指针指在 $0.4\\,\\text{A}$ 刻度线上，所以电流 $I=0.4\\,\\text{A}$。", "正常发光时 $U=3.8\\,\\text{V}$，由 $R=\\dfrac{U}{I}$ 得：$R=\\dfrac{3.8\\,\\text{V}}{0.4\\,\\text{A}}=9.5\\,\\Omega$。", "正常发光时灯丝温度高达两千摄氏度左右，断电冷却后灯丝温度大幅降低，金属电阻随温度降低而明显减小，但导体电阻不可能变为 $0\\,\\Omega$，所以在给定四个数值中最可能是 $1\\,\\Omega$。"] },
    { title: "第 (4) 问：根据表格判断待测导体", work: ["表格中电压从 $0.5\\,\\text{V}$ 升高到 $2\\,\\text{V}$ 时，四次电阻值在 $5\\,\\Omega$ 左右小幅波动，没有随电压和电流增大而明显持续增大（小幅波动属于正常实验测量误差），说明待测导体是定值电阻。"] }
  ],
  scoring: ["参考分法：第 (1) 问 2 分（电压表量程及并联 0.5 分、电流表量程及串联 0.5 分、变阻器一上一下且无交叉 1 分）；第 (2) 问 2 分；第 (3) 问两空各 1.5 分或各 1 分；第 (4) 问 1～2 分，合计 8 分。"],
  pitfalls: ["第 (3) 问容易误以为“断电了就没有电流，所以电阻为 $0\\,\\Omega$”。电阻是导体本身的属性，断电冷却后只是因为温度变低而变小，绝不会变成 $0\\,\\Omega$。"]
},
"27": {
  keys: [
    { q: "只要不静止，且不做上下运动就会产生感应电流", m: "产生感应电流必须切割磁感线；若让导体棒沿自身长度方向前后运动，既不静止也不是上下运动，却仍不切割磁感线。", at: [[1, "闭合开关，使导体棒 $AB$ 沿自身长度方向（前后）运动"]] },
    { q: "上下颠倒磁铁，向左运动导体", m: "控制导体运动方向不变（仍向左），只改变磁场方向；对比原表“向左运动→向左偏”，偏转方向应变为向右偏。", at: [[2, "如果发现灵敏电流计指针向右偏，就说明改变磁场方向改变了感应电流方向"]] },
    { q: "闭合时向左运动指针向左偏", src: "题干表格", m: "作为对照基准：原磁场下向左运动时指针向左偏。", at: [[2, "原表格中，闭合电路且原磁场方向下，导体向左运动时灵敏电流计指针向左偏"]] },
    { q: "并联电路干路电流等于各支路电流之和", m: "类比并联支路电流叠加：用多根并联的导体棒同时切割磁感线，总电流增大。", at: [[3, "把多根导体棒并联（或多股并联导线）一起放入磁场切割磁感线"]] },
    { q: "加快垂直切割磁感线的速度", m: "速度越快，相同时间内切割的磁感线条数越多（或单位时间内转化的机械能越多），感应电流越大。", at: [[3, "相同时间内切割的磁感线条数增多"]] }
  ],
  crux: 1,
  answer: "（1）闭合开关，使导体棒 $AB$ 沿自身方向（前后）运动；（2）灵敏电流计指针向右偏；（3）①多根并联的导体棒（或多股并联导线）；②相同时间内切割的磁感线条数增多（或单位时间内转化的机械能增多）",
  knowledge: [
    { name: "产生感应电流的条件", content: "闭合电路的一部分导体在磁场中做**切割磁感线**运动时，导体中就会产生感应电流。" },
    { name: "感应电流的方向与大小", content: "感应电流的方向与磁场方向和导体切割磁感线的运动方向有关；感应电流的大小与磁场强弱、导体切割磁感线的速度以及同时切割的导体根数有关。" }
  ],
  idea: "先在图里认清磁感线竖直向下，判断导体棒沿哪些方向移动不切割磁感线，再用控制变量法和能量/类比思路逐问作答。",
  figures: [{
    svg: figQ27,
    caption: "蹄形磁体中导体棒 $AB$ 运动方向与磁感线关系：只有左、右运动才切割磁感线",
    legend: [
      { color: BLUE, style: "dashed", label: "磁感线方向（从 N 极竖直向下指往 S 极）" },
      { color: RED, style: "solid", label: "左、右运动：切割磁感线，产生感应电流" },
      { color: GREEN, style: "solid", label: "上下运动与沿 $AB$ 自身前后运动：不切割磁感线，无感应电流" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：设计反例否定小明的观点", work: ["题图中蹄形磁体上 N 下 S，磁感线竖直向下（图中蓝色虚线）。导体棒 $AB$ 沿前后方向放置。", "要否定“只要不静止、不做上下运动就产生感应电流”，需找一种既不是静止、也不是上下运动，却不切割磁感线的运动方式：闭合开关，使导体棒 $AB$ 沿自身长度方向（前后）运动（图中绿色前后箭头），此时灵敏电流计指针不偏转，即可否定小明的观点。"] },
    { title: "第 (2) 问：探究感应电流方向与磁场方向的关系", work: ["原表格中，闭合电路且原磁场方向下，导体向左运动时灵敏电流计指针向左偏。", "探究与磁场方向的关系需控制导体运动方向不变（仍向左运动），上下颠倒磁铁改变磁场方向，如果发现灵敏电流计指针向右偏，就说明改变磁场方向改变了感应电流方向，证明小丽猜想正确。"] },
    { title: "第 (3) 问：分析增大感应电流的两种猜想", work: ["①类比并联电路干路电流等于各支路电流之和，把多根导体棒并联（或多股并联导线）一起放入磁场切割磁感线，每根导体棒都相当于一条支路，干路中的总感应电流就会增大。", "②加快导体棒垂直切割磁感线的速度，相同时间内切割的磁感线条数增多（从能量角度看，单位时间内转化的机械能增多），因此产生的感应电流增大。"] }
  ],
  pitfalls: ["第 (1) 问回答操作时别忘了前提“闭合开关”，并且要说清“沿自身方向（或前后）运动”。"]
}
} };
})();
