/* 2026年11月济南市长清区九年级上学期期中物理真题卷 · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => it(x, y, t, c, s, a).replace(' font-style="italic"', "");
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r, c) => { const d = +(r * 0.7).toFixed(1); return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${c || INK}" stroke-width="1.8"/><path d="M${cx - d},${cy - d} L${cx + d},${cy + d} M${cx + d},${cy - d} L${cx - d},${cy + d}" stroke="${c || INK}" stroke-width="1.6" stroke-linecap="round"/>`; };
const meterC = (cx, cy, r, lbl, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${c || INK}" stroke-width="1.8"/>${tx(cx, cy + 5.5, lbl, c || INK, 16, "middle")}`;
const swH = (x, y, closed, c) => `${dot(x, y, 2.8, c)}${dot(x + 34, y, 2.8, c)}<line x1="${x}" y1="${y}" x2="${closed ? x + 34 : x + 31}" y2="${closed ? y : y - 15}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>`;
const batH = (xL, xR, y, leftPos) => leftPos
  ? `<line x1="${xL}" y1="${y - 15}" x2="${xL}" y2="${y + 15}" stroke="${INK}" stroke-width="1.8"/><line x1="${xR}" y1="${y - 8}" x2="${xR}" y2="${y + 8}" stroke="${INK}" stroke-width="4.2"/>`
  : `<line x1="${xL}" y1="${y - 8}" x2="${xL}" y2="${y + 8}" stroke="${INK}" stroke-width="4.2"/><line x1="${xR}" y1="${y - 15}" x2="${xR}" y2="${y + 15}" stroke="${INK}" stroke-width="1.8"/>`;
const batV = (x, yT, yB, topPos) => topPos
  ? `<line x1="${x - 15}" y1="${yT}" x2="${x + 15}" y2="${yT}" stroke="${INK}" stroke-width="1.8"/><line x1="${x - 8}" y1="${yB}" x2="${x + 8}" y2="${yB}" stroke="${INK}" stroke-width="4.2"/>`
  : `<line x1="${x - 8}" y1="${yT}" x2="${x + 8}" y2="${yT}" stroke="${INK}" stroke-width="4.2"/><line x1="${x - 15}" y1="${yB}" x2="${x + 15}" y2="${yB}" stroke="${INK}" stroke-width="1.8"/>`;

/* 9 题 选项 B 两状态电流路径 */
const figQ9 = svg(450, 206,
  // 左图：S 闭合
  `${tx(108, 20, "S 闭合：L 被短路不亮", RED, 14, "middle")}` +
  `<g ${W}><path d="M126,46 H178 V164 H126"/></g>` +
  `<g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M84,164 H126 V46 H92 M46,46 H26 V164 H72"/></g>` +
  `<rect x="46" y="38" width="46" height="16" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` +
  `${batH(72, 84, 164, false)}${dot(126, 46, 3.4, RED)}${dot(126, 164, 3.4, RED)}${dot(126, 88, 2.8, RED)}${dot(126, 122, 2.8, RED)}` +
  `${lamp(178, 105, 13, INK)}` +
  `${head(108, 164, 0, RED, 0.9)}${head(126, 68, -90, RED, 0.9)}${head(34, 46, 180, RED, 0.9)}${head(26, 112, 90, RED, 0.9)}` +
  `${it(69, 73, "R", INK, 15, "end")}${tx(70, 76, "0", INK, 11)}${tx(110, 110, "S", RED, 15, "end")}${tx(198, 110, "L", INK, 15)}${tx(178, 186, "无电流", INK, 12, "middle")}` +
  // 右图：S 断开
  `${tx(340, 20, "S 断开：L 串联发光", BLUE, 14, "middle")}` +
  `<g ${W}><path d="M356,46 V88 M356,122 V164"/><line x1="356" y1="122" x2="342" y2="91" stroke="${INK}" stroke-width="2"/></g>` +
  `<g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M314,164 H408 V46 H322 M276,46 H256 V164 H302"/></g>` +
  `<rect x="276" y="38" width="46" height="16" fill="#fff" stroke="${BLUE}" stroke-width="2.2"/>` +
  `${batH(302, 314, 164, false)}${dot(356, 46, 3.4, BLUE)}${dot(356, 164, 3.4, BLUE)}${dot(356, 88, 2.8, INK)}${dot(356, 122, 2.8, INK)}` +
  `${lamp(408, 105, 13, BLUE)}` +
  `${head(386, 164, 0, BLUE, 0.9)}${head(408, 72, -90, BLUE, 0.9)}${head(264, 46, 180, BLUE, 0.9)}${head(256, 112, 90, BLUE, 0.9)}` +
  `${it(299, 73, "R", INK, 15, "end")}${tx(300, 76, "0", INK, 11)}${tx(336, 112, "S", INK, 15, "end")}${tx(428, 110, "L", BLUE, 15)}${tx(408, 186, "有电流", BLUE, 12, "middle")}`
);

/* 10 题 实物图对应的等效电路图 */
const figQ10 = svg(430, 218,
  `<g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M206,46 H138 M104,46 H54 V178 H376 V46 H326 M294,46 H218"/></g>` +
  `<g stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M54,114 H244 M278,114 H376"/></g>` +
  `${batH(206, 218, 46, true)}${swH(104, 46, true, BLUE)}${meterC(310, 46, 15, "A", BLUE)}` +
  `${lamp(148, 114, 14, RED)}${swH(244, 114, false, RED)}${lamp(215, 178, 14, BLUE)}` +
  `${dot(54, 114, 3.6, INK)}${dot(376, 114, 3.6, INK)}` +
  `${head(82, 46, 180, BLUE, 0.9)}${head(54, 152, 90, BLUE, 0.9)}${head(144, 178, 0, BLUE, 0.9)}${head(376, 84, -90, BLUE, 0.9)}` +
  `${tx(121, 70, "S₁", INK, 15, "middle")}${tx(310, 24, "干路电流表", BLUE, 12, "middle")}` +
  `${tx(148, 92, "L₂", RED, 15, "middle")}${tx(261, 138, "S₂（断开）", RED, 13, "middle")}` +
  `${tx(215, 208, "L₁（支路仍接通）", BLUE, 13, "middle")}`
);

/* 14 题 防盗报警电路两状态对比 */
const bell = (cx, cy, c) => `<path d="M${cx},${cy - 10} V${cy + 10} M${cx + 4},${cy - 11} A11,11 0 0 1 ${cx + 4},${cy + 11} z" fill="#fff" stroke="${c}" stroke-width="1.8"/><path d="M${cx},${cy - 6} H${cx + 4} M${cx},${cy + 6} H${cx + 4}" stroke="${c}" stroke-width="1.8"/>`;
const figQ14 = svg(450, 208,
  // 左图：文物在台上
  `${tx(112, 20, "文物在台上：B 压下接通", RED, 13.5, "middle")}` +
  `<g ${W}><path d="M122,48 V162"/></g>` +
  `<g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M198,95 V48 H172 M142,48 H28 V162 H198 V105"/></g>` +
  `<rect x="44" y="42" width="46" height="8" fill="#ffe4e6" stroke="${RED}" stroke-width="1.8"/>` +
  `${batV(198, 95, 105, true)}${dot(142, 48, 2.6, RED)}${dot(172, 48, 2.6, RED)}<line x1="142" y1="48" x2="172" y2="48" stroke="${RED}" stroke-width="2.4"/>` +
  `${dot(122, 48, 3.4, RED)}${dot(122, 162, 3.4, RED)}${bell(122, 105, INK)}${lamp(162, 162, 12, RED)}` +
  `${head(106, 48, 180, RED, 0.85)}${head(28, 112, 90, RED, 0.85)}${head(84, 162, 0, RED, 0.85)}` +
  `${tx(67, 36, "A B C", RED, 12, "middle")}${tx(157, 68, "S", INK, 14, "middle")}${tx(102, 110, "电铃", INK, 12, "end")}${tx(162, 192, "灯亮、铃不响", RED, 12, "middle")}` +
  // 右图：文物拿离
  `${tx(340, 20, "文物拿离：B 弹起断开", BLUE, 13.5, "middle")}` +
  `<g ${W}><path d="M350,52 H312 M276,52 H256 V162 H350"/></g>` +
  `<rect x="278" y="35" width="32" height="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M426,95 V52 H400 M370,52 H350 V162 H426 V105"/></g>` +
  `${batV(426, 95, 105, true)}${dot(370, 52, 2.6, BLUE)}${dot(400, 52, 2.6, BLUE)}<line x1="370" y1="52" x2="400" y2="52" stroke="${BLUE}" stroke-width="2.4"/>` +
  `${dot(350, 52, 3.4, BLUE)}${dot(350, 162, 3.4, BLUE)}${bell(350, 108, BLUE)}${lamp(390, 162, 12, BLUE)}` +
  `${head(350, 78, 90, BLUE, 0.85)}${head(350, 142, 90, BLUE, 0.85)}${head(426, 138, -90, BLUE, 0.85)}` +
  `${tx(272, 43, "B", INK, 12, "end")}${tx(294, 68, "A  C", INK, 12, "middle")}${tx(385, 72, "S", INK, 14, "middle")}${tx(332, 113, "电铃", BLUE, 12, "end")}${tx(390, 192, "灯亮、铃响", BLUE, 12, "middle")}`
);

/* 15 题 温度-时间图像读点 */
const figQ15 = svg(430, 246,
  `<g ${W}><path d="M64,204 V20 M64,204 H392"/></g>${head(64, 14, -90, INK)}${head(398, 204, 0, INK)}` +
  `<g stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4">` +
  `<line x1="160" y1="124" x2="160" y2="204"/><line x1="256" y1="124" x2="256" y2="204"/><line x1="304" y1="28" x2="304" y2="204"/>` +
  `<line x1="64" y1="156" x2="160" y2="156"/><line x1="64" y1="124" x2="256" y2="124"/></g>` +
  `<polyline points="64,188 256,124 358,124" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linejoin="round"/>` +
  `<polyline points="64,188 304,28 358,28" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>` +
  `${dot(160, 156, 4.2, BLUE)}${dot(160, 124, 4.2, RED)}${dot(256, 124, 4.2, BLUE)}` +
  `${tx(56, 192, "20", INK, 13, "end")}${tx(56, 160, "60", BLUE, 13, "end")}${tx(56, 128, "100", INK, 13, "end")}${tx(56, 96, "140", INK, 13, "end")}` +
  `${tx(64, 224, "0", INK, 13, "middle")}${tx(160, 224, "4", INK, 13, "middle")}${tx(256, 224, "8", INK, 13, "middle")}${tx(304, 224, "10", INK, 13, "middle")}` +
  `${tx(74, 26, "温度/℃", INK, 14)}${tx(374, 230, "时间/min", INK, 14, "middle")}` +
  `${tx(366, 129, "甲(水)", BLUE, 14)}${tx(366, 33, "乙", RED, 14)}` +
  `${tx(152, 114, "(4, 100℃)", RED, 13, "end")}${tx(168, 174, "(4, 60℃)", BLUE, 13)}${tx(262, 114, "(8, 100℃)", BLUE, 13)}`
);

/* 18 题 并联支路电流路径图 */
const figQ18 = svg(410, 204,
  `<g ${W}><path d="M172,42 H32 V130 H68 M184,42 H246 M280,42 H378 V130 H342"/></g>` +
  `<g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M342,130 V98 H68 V130"/></g>` +
  `<g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M342,130 V164 H68 V130"/></g>` +
  `${batH(172, 184, 42, false)}${swH(246, 42, true, INK)}${dot(68, 130, 3.6, INK)}${dot(342, 130, 3.6, INK)}` +
  `${lamp(152, 98, 14, RED)}${meterC(260, 98, 15, "A", RED)}${lamp(205, 164, 14, BLUE)}` +
  `${head(208, 98, 180, RED, 0.9)}${head(278, 164, 180, BLUE, 0.9)}${head(378, 90, 90, INK, 0.85)}${head(32, 82, -90, INK, 0.85)}` +
  `${tx(263, 28, "S", INK, 15, "middle")}${tx(152, 76, "L₂", RED, 15, "middle")}${tx(260, 76, "测 L₂", RED, 13, "middle")}${tx(205, 194, "L₁", BLUE, 15, "middle")}`
);

/* 19 题 电位器 BC 段示意图 */
const figQ19 = svg(380, 232,
  // AB 未接入段（灰色）与 BC 接入段（红底红边），圆心(190,114)，内半径46，外半径62
  `<path d="M146.2,157.8 A62,62 0 0 1 142.5,74.1 L154.8,84.4 A46,46 0 0 0 157.5,146.5 z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M142.5,74.1 A62,62 0 1 1 233.8,157.8 L222.5,146.5 A46,46 0 1 0 154.8,84.4 z" fill="#ffe4e6" stroke="${RED}" stroke-width="2.2"/>` +
  // 接线柱 A、B、C 与滑片
  `<g ${W}><line x1="152" y1="152" x2="128" y2="178"/></g>` +
  `<g stroke="${RED}" stroke-width="2.4" stroke-linecap="round"><line x1="190" y1="114" x2="144" y2="75"/><line x1="190" y1="114" x2="190" y2="188"/><line x1="228" y1="152" x2="252" y2="178"/></g>` +
  `<circle cx="190" cy="114" r="7" fill="#fff" stroke="${RED}" stroke-width="2"/>${dot(190, 114, 2.6, RED)}` +
  `${dot(128, 178, 4.2, INK)}${dot(190, 188, 4.5, RED)}${dot(252, 178, 4.5, RED)}` +
  // 顺时针转动箭头（蓝色）
  `<path d="M174,84 A32,32 0 0 1 214,92" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round"/>${head(216, 94, 48, BLUE, 0.9)}` +
  `${tx(114, 184, "A", INK, 16, "end")}${tx(190, 212, "B（接滑片）", RED, 14, "middle")}${tx(266, 184, "C", RED, 16)}` +
  `${tx(120, 74, "滑片", RED, 14, "end")}${tx(266, 62, "BC 段电阻丝", RED, 14)}${tx(266, 82, "顺时针变短", BLUE, 13)}` +
  `${tx(190, 32, "旋钮顺时针转动", BLUE, 14, "middle")}`
);

/* 20 题 作图题：标准电路图 */
const figQ20 = svg(420, 224,
  `<g ${W}><path d="M138,44 H56 V180 H364 V44 H334 M150,44 H216 M250,44 H304 M56,114 H364"/></g>` +
  `${batH(138, 150, 44, false)}${swH(216, 44, false, INK)}${meterC(319, 44, 15, "A", INK)}` +
  `${lamp(210, 114, 15, INK)}${lamp(210, 180, 15, INK)}` +
  `${dot(56, 114, 3.6, INK)}${dot(364, 114, 3.6, INK)}` +
  `${tx(233, 68, "S", INK, 16, "middle")}${tx(210, 92, "L₁", INK, 16, "middle")}${tx(210, 158, "L₂", INK, 16, "middle")}`
);

/* 21 题 作图题：楼道照明灯串联电路图 */
const figQ21 = svg(400, 192,
  `<g ${W}><path d="M112,48 H54 V142 H118 M146,48 H242 M276,48 H346 V142 H130"/></g>` +
  `${swH(112, 48, false, INK)}${swH(242, 48, false, INK)}${batH(118, 130, 142, true)}${lamp(259, 142, 15, INK)}` +
  `${tx(129, 72, "S₁", INK, 16, "middle")}${tx(129, 90, "(声控)", INK, 12, "middle")}` +
  `${tx(259, 72, "S₂", INK, 16, "middle")}${tx(259, 90, "(光控)", INK, 12, "middle")}` +
  `${tx(259, 174, "L", INK, 16, "middle")}`
);

/* 23 题 并联分流计算图 */
const figQ23 = svg(420, 222,
  `<g ${W}><path d="M106,174 H54 V112 M118,174 H174 M208,174 H366 V112"/></g>` +
  `<g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M366,112 V46 H54 V112"/></g>` +
  `<g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M366,112 H54"/></g>` +
  `${batH(106, 118, 174, false)}${swH(174, 174, true, INK)}${meterC(280, 174, 15, "A", INK)}` +
  `${lamp(142, 46, 14, RED)}${meterC(280, 46, 15, "A₁", RED)}${lamp(142, 112, 14, BLUE)}${meterC(280, 112, 15, "A₂", BLUE)}` +
  `${dot(54, 112, 3.6, INK)}${dot(366, 112, 3.6, INK)}` +
  `${head(208, 46, 180, RED, 0.9)}${head(208, 112, 180, BLUE, 0.9)}${head(334, 174, 0, INK, 0.85)}` +
  `${tx(142, 24, "L₁", RED, 15, "middle")}${tx(212, 34, "0.3 A", RED, 14, "middle")}` +
  `${tx(142, 90, "L₂", BLUE, 15, "middle")}${tx(212, 100, "0.2 A", BLUE, 14, "middle")}` +
  `${tx(191, 162, "S", INK, 15, "middle")}${tx(280, 208, '干路 <tspan font-style="italic">I</tspan> = 0.5 A', INK, 14, "middle")}`
);

/* 24 题 3D打印笔高温挡并联电路图 */
const figQ24 = svg(436, 226,
  `<g ${W}><path d="M152,180 H32 V80 H62 M164,180 H236 M270,180 H356 V80 H326"/></g>` +
  `<g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M62,80 V46 H326 V80"/></g>` +
  `<g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M62,80 V114 H326 V80"/></g>` +
  `<rect x="160" y="36" width="58" height="20" fill="#fff" stroke="${BLUE}" stroke-width="2.2"/>` +
  `<rect x="112" y="104" width="58" height="20" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` +
  `${batH(152, 164, 180, true)}${swH(236, 180, true, INK)}${swH(236, 114, true, RED)}${meterC(356, 130, 15, "A", INK)}` +
  `${dot(62, 80, 3.6, INK)}${dot(326, 80, 3.6, INK)}` +
  `${head(118, 46, 0, BLUE, 0.9)}${head(210, 114, 0, RED, 0.9)}${head(32, 136, -90, INK, 0.85)}${head(316, 180, 180, INK, 0.85)}` +
  `${it(181, 28, "R", BLUE, 15, "end")}${tx(182, 31, "1", BLUE, 11)}${tx(190, 28, " = 30 Ω", BLUE, 14)}` +
  `${tx(112, 35, "0.2 A", BLUE, 13, "middle")}` +
  `${it(135, 142, "R", RED, 15, "end")}${tx(136, 145, "2", RED, 11)}${tx(144, 142, " = 10 Ω", RED, 14)}` +
  `${tx(206, 102, "0.6 A", RED, 13, "middle")}${tx(253, 138, "S₂", RED, 14, "middle")}` +
  `${tx(253, 204, "S₁", INK, 14, "middle")}${tx(158, 212, '<tspan font-style="italic">U</tspan> = 6 V', INK, 14, "middle")}${tx(378, 135, "0.8 A", INK, 14)}`
);

/* 26 题 液体 a、b 温度-时间对比图 */
const figQ26 = svg(430, 246,
  `<g ${W}><path d="M62,206 V20 M62,206 H392"/></g>${head(62, 14, -90, INK)}${head(398, 206, 0, INK)}` +
  `<g stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4">` +
  `<line x1="162" y1="78" x2="162" y2="206"/><line x1="262" y1="78" x2="262" y2="206"/>` +
  `<line x1="62" y1="78" x2="262" y2="78"/><line x1="62" y1="142" x2="162" y2="142"/></g>` +
  `<polyline points="62,206 162,78 320,78" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>` +
  `<line x1="62" y1="206" x2="312" y2="46" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round"/>` +
  `${dot(162, 78, 4.2, RED)}${dot(162, 142, 4.2, BLUE)}${dot(262, 78, 4.2, BLUE)}` +
  `${[20, 40, 60, 80, 100].map((v, i) => tx(54, 178 - i * 32, v, v === 80 ? RED : v === 40 ? BLUE : INK, 13, "end")).join("")}` +
  `${[0, 5, 10, 15, 20, 25].map((v, i) => tx(62 + i * 50, 224, v, INK, 13, "middle")).join("")}` +
  `${tx(72, 26, "温度/℃", INK, 14)}${tx(406, 228, "时间/min", INK, 14, "end")}` +
  `${tx(328, 83, "a", RED, 15)}${tx(320, 50, "b", BLUE, 15)}` +
  `${tx(162, 66, "(10, 80℃)", RED, 13, "middle")}${tx(170, 156, "(10, 40℃)", BLUE, 13)}${tx(270, 96, "(20, 80℃)", BLUE, 13)}`
);

/* 27(1) 题 实物电路补全连线图（坐标无压字、无白框遮线） */
const figQ27 = svg(460, 322,
  // 1. 电压表（左上）
  `<rect x="30" y="14" width="106" height="90" rx="5" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="37" y="20" width="92" height="44" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` +
  `<path d="M51,37 A36,36 0 0 1 115,37 M83,44 L69,25" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
  `${tx(83, 60, "V", INK, 14, "middle")}` +
  `<line x1="30" y1="68" x2="136" y2="68" stroke="${INK}" stroke-width="1.3"/>` +
  `${tx(52, 81, "−", INK, 13, "middle")}${tx(83, 81, "3", RED, 13, "middle")}${tx(114, 81, "15", INK, 13, "middle")}` +
  // 2. 滑动变阻器（右上）
  `<rect x="242" y="64" width="10" height="58" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="398" y="64" width="10" height="58" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="252" y="80" width="146" height="30" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="${Array.from({ length: 14 }, (_, i) => `M${260 + i * 10},80 V110`).join(" ")}" stroke="#4b5563" stroke-width="1.1"/>` +
  `<rect x="234" y="60" width="184" height="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="313" y="48" width="26" height="14" rx="2" fill="#6b7280" stroke="${INK}" stroke-width="1.5"/>` +
  `<line x1="326" y1="62" x2="326" y2="80" stroke="${INK}" stroke-width="2.4"/>` +
  `${tx(326, 42, "P", INK, 14, "middle")}${tx(274, 134, "A", INK, 14, "middle")}${tx(390, 134, "B", INK, 14, "middle")}${tx(420, 48, "C", RED, 14, "middle")}` +
  // 3. 定值电阻（中左）
  `<rect x="46" y="156" width="82" height="22" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="64" y="144" width="46" height="16" rx="4" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>` +
  `${tx(87, 198, "定值电阻", INK, 14, "middle")}` +
  // 4. 开关 S（左下）
  `<rect x="48" y="256" width="72" height="20" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="60" y1="266" x2="100" y2="246" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` +
  `${tx(84, 240, "S", INK, 15, "middle")}` +
  // 5. 电源（中下）
  `<rect x="160" y="254" width="122" height="26" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="178" y="246" width="86" height="20" rx="3" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>` +
  `${tx(168, 244, "−", INK, 15, "middle")}${tx(274, 244, "+", INK, 15, "middle")}${tx(221, 296, "电源 (3 V)", INK, 13, "middle")}` +
  // 6. 电流表（右下）
  `<rect x="326" y="190" width="106" height="90" rx="5" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="333" y="196" width="92" height="44" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` +
  `<path d="M347,213 A36,36 0 0 1 411,213 M379,220 L369,201" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
  `${tx(379, 236, "A", INK, 14, "middle")}` +
  `<line x1="326" y1="244" x2="432" y2="244" stroke="${INK}" stroke-width="1.3"/>` +
  `${tx(348, 257, "−", RED, 13, "middle")}${tx(379, 257, "0.6", INK, 13, "middle")}${tx(410, 257, "3", INK, 13, "middle")}` +
  // 7. 原图已有黑线（5 根）
  `<g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round">` +
  `<path d="M52,94 C36,118 36,144 58,167"/>` +
  `<path d="M58,167 C26,184 26,248 60,266"/>` +
  `<path d="M108,266 Q138,278 168,267"/>` +
  `<path d="M116,167 C170,180 228,164 258,115"/>` +
  `<path d="M274,267 C298,308 370,312 379,270"/>` +
  `</g>` +
  // 8. 补画的两根红线 ① ②
  `<g fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round">` +
  `<path d="M116,167 C134,136 106,118 83,94"/>` +
  `<path d="M348,270 C310,270 306,256 306,220 L306,164 C306,154 316,152 330,152 L434,152 C442,152 444,144 444,134 L444,72 C444,64 436,63 418,63"/>` +
  `</g>` +
  // 9. 全部接线柱圆点（画在导线之上，端点干净齐整）
  `${[[52, 94, INK], [83, 94, RED], [114, 94, INK], [58, 167, INK], [116, 167, RED], [60, 266, INK], [108, 266, INK], [168, 267, INK], [274, 267, INK], [348, 270, RED], [379, 270, INK], [410, 270, INK], [258, 115, INK], [390, 115, INK], [418, 63, RED]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#fff" stroke="${c}" stroke-width="2"/>`).join("")}` +
  `${tx(134, 126, "①", RED, 16, "middle")}${tx(430, 144, "②", RED, 16, "middle")}`
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-changqing-mid-2026"] = { q: {

"1": {
  keys: [
    { q: "国际单位制中", m: "要找国际通用的基本或导出主单位。", at: [["A", "欧姆（Ω）是国际单位制中电阻的单位"]] },
    { goal: true, q: "电阻的单位", m: "区分电阻、温度、电流和能量的单位。" }
  ],
  answer: "A",
  knowledge: [
    { name: "电阻的单位", content: "在国际单位制中，电阻的单位是欧姆，简称欧，符号是 $\\Omega$。" }
  ],
  idea: "把四个选项里的单位分别对应到各自表示的物理量，找出属于电阻的那一个。",
  options: [
    { key: "A", correct: true, reason: "欧姆（Ω）是国际单位制中电阻的单位。" },
    { key: "B", correct: false, reason: "开尔文（K）是国际单位制中热力学温度的单位，不是电阻的单位。" },
    { key: "C", correct: false, reason: "安培（A）是国际单位制中电流的单位，不是电阻的单位。" },
    { key: "D", correct: false, reason: "焦耳（J）是国际单位制中功、能量和热量的单位，不是电阻的单位。" }
  ],
  summary: "记清电学与热学常见物理量的国际单位：电阻是欧姆（Ω）、电流是安培（A）、电压是伏特（V）、能量与热量是焦耳（J）。"
},

"2": {
  keys: [
    { q: "受热易失去活性", m: "提取过程不能温度太高，需要在较低温度下把溶剂蒸掉。", at: [["idea", "避免高温破坏青蒿素活性"]] },
    { q: "可以在较低的温度下沸腾", m: "液体沸腾时的温度叫沸点，在较低温度下沸腾说明沸点低。", at: [["D", "在较低温度下就能沸腾，说明乙醚的沸点较低"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "沸点", content: "液体沸腾时的温度叫沸点。不同液体的沸点一般不同，沸点越低的液体越容易在较低温度下沸腾。" }
  ],
  idea: "抓住“可以在较低的温度下沸腾”：液体沸腾时的温度叫沸点，用沸点低的乙醚能避免高温破坏青蒿素活性。",
  options: [
    { key: "A", correct: false, reason: "温度表示物体的冷热程度，会随环境改变，不是乙醚本身固有的特性。" },
    { key: "B", correct: false, reason: "凝固点是液体凝固成固体时的温度，而本题提取青蒿素利用的是乙醚沸腾时的温度低。" },
    { key: "C", correct: false, reason: "熔点是晶体熔化时的温度，与液体在低温下沸腾无关。" },
    { key: "D", correct: true, reason: "沸点是液体沸腾时的温度，乙醚在较低温度下就能沸腾，说明乙醚的沸点较低。" }
  ],
  pitfalls: ["区分三个“点”：熔化看熔点，凝固看凝固点，沸腾看沸点。"]
},

"3": {
  keys: [
    { q: "运载火箭使用液氢作为燃料", m: "火箭需要携带质量尽量少、完全燃烧放出热量尽量多的燃料。", at: [["C", "液氢完全燃烧放出的热量比其他常见燃料多"]] },
    { goal: true, q: "利用液氢具有较大的", m: "找出衡量燃料完全燃烧放热本领的物理量。" }
  ],
  answer: "C",
  knowledge: [
    { name: "热值", content: "某种燃料完全燃烧放出的热量与燃料质量之比叫热值，公式为 $q=\\dfrac{Q_{\\text{放}}}{m}$。热值越大，相同质量的燃料完全燃烧放出的热量越多。" }
  ],
  idea: "火箭选燃料，最看重“同样质量下谁完全燃烧放出的热量多”，描述这一本领的物理量是热值。",
  options: [
    { key: "A", correct: false, reason: "比热容反映物质吸热或放热时温度改变的难易程度，不是衡量燃料燃烧放热本领的物理量。" },
    { key: "B", correct: false, reason: "液氢是在极低温度下液化储存的，温度很低，火箭不是利用液氢的温度。" },
    { key: "C", correct: true, reason: "液氢的热值很大，相同质量下，液氢完全燃烧放出的热量比其他常见燃料多，适合作为火箭燃料。" },
    { key: "D", correct: false, reason: "火箭推进靠的是燃料燃烧把化学能转化为内能再做功，不是直接利用液氢原来的内能。" }
  ],
  pitfalls: ["看到热学特性题不要和比热容混淆：水作冷却剂或取暖介质看比热容大，火箭选液氢作燃料看热值大。"]
},

"4": {
  keys: [
    { goal: true, q: "属于通过做功改变内能", m: "做功改变内能是其他形式的能（如机械能）与内能相互转化；热传递是内能从高温物体转移到低温物体。" }
  ],
  answer: "B",
  knowledge: [
    { name: "改变内能的两种方式", content: "做功（能量的转化，如摩擦生热、压缩气体）和热传递（能量的转移，存在温度差时热量从高温处传到低温处）。" }
  ],
  idea: "逐项判断能量是“转化”还是“转移”：靠温度差传热的是热传递，靠摩擦或压缩使机械能变成内能的是做功。",
  options: [
    { key: "A", correct: false, reason: "热水袋温度比手高，热量从热水袋转移到手上，属于通过热传递改变内能。" },
    { key: "B", correct: true, reason: "两手相互摩擦时要克服摩擦力做功，机械能转化为内能，手的内能增加、温度升高，属于通过做功改变内能。" },
    { key: "C", correct: false, reason: "围着火炉烤火，热量从高温的火炉传递到人的身体，属于通过热传递改变内能。" },
    { key: "D", correct: false, reason: "热汤温度高于金属勺，热量从热汤转移到金属勺上，属于通过热传递改变内能。" }
  ],
  summary: "判断做功还是热传递：看有没有温度差直接传热；摩擦生热、压缩打气、弯折铁丝都是做功。"
},

"5": {
  keys: [
    { q: "水样蒸发了一部分", m: "一部分水变成水蒸气跑掉了，剩下的液态水变少，质量减小。", at: [["D", "一部分水蒸发后，剩下的水变少，质量减小"]] },
    { goal: true, q: "水的", m: "同时判断剩余水的质量和比热容是否变化。" }
  ],
  answer: "D",
  knowledge: [
    { name: "比热容的特性", content: "比热容是物质本身的一种特性，只与物质的种类和状态有关，与物体的质量、温度、吸收或放出热量的多少都无关。" }
  ],
  idea: "质量表示物体所含物质的多少，蒸发跑掉一部分后质量减小；剩下的仍然是液态水，种类和状态都没变，所以比热容不变。",
  options: [
    { key: "A", correct: false, reason: "水样蒸发掉一部分后，杯中剩下的水变少了，质量应减小，不是不变。" },
    { key: "B", correct: false, reason: "质量减小说得对，但比热容与质量无关，只要还是液态水，比热容就不变。" },
    { key: "C", correct: false, reason: "两处都错：剩余水的质量减小，比热容不变。" },
    { key: "D", correct: true, reason: "一部分水蒸发后，剩下的水变少，质量减小；剩余部分仍是液态水，种类和状态不变，比热容不变。" }
  ],
  pitfalls: ["不要以为水变少了、吸热本领就变小，比热容是单位质量物质的吸热本领，不随质量变化。"]
},

"6": {
  keys: [
    { q: "四冲程内燃机的压缩冲程", m: "压缩冲程的特征是进气门和排气门都关闭，活塞向上运动把气缸内气体压小。", at: [["B", "两个气门都关闭，活塞向上运动，火花塞没有点火"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "四冲程汽油机的四个冲程", content: "看气门开闭和活塞运动方向：吸气（进气门开、活塞向下）；压缩（两气门闭、活塞向上）；做功（两气门闭、火花塞点火、活塞向下）；排气（排气门开、活塞向上）。" }
  ],
  idea: "先看左右两个气门是不是都关着，再看活塞中间的箭头是指向上还是指向下。",
  options: [
    { key: "A", correct: false, reason: "图 A 左侧进气门打开、右侧排气门关闭，活塞向下运动，空气和汽油混合物被吸入气缸，这是吸气冲程。" },
    { key: "B", correct: true, reason: "图 B 两个气门都关闭，活塞向上运动，火花塞没有点火，活塞压缩气缸内气体，把机械能转化为内能，这是压缩冲程。" },
    { key: "C", correct: false, reason: "图 C 两个气门都关闭，顶部火花塞发出电火花点火，高温高压燃气推动活塞向下运动，这是做功冲程。" },
    { key: "D", correct: false, reason: "图 D 左侧进气门关闭、右侧排气门打开，活塞向上运动把废气排出气缸，这是排气冲程。" }
  ],
  summary: "认冲程两步走：一气门开看吸排（左进下吸、右排上排），两气门闭看压功（上压、下功带火花）。"
},

"7": {
  keys: [
    { q: "错误", m: "本题要选说错了的那一项，看清题目再选。", at: [["C", "物理学规定正电荷定向移动的方向为电流方向"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "电流方向的规定", content: "物理学规定**正电荷**定向移动的方向为电流方向。金属导体中能够自由移动的是带负电的自由电子，所以金属中电流方向与自由电子定向移动方向相反。" },
    { name: "摩擦起电与验电器", content: "摩擦起电的实质是电子的转移，得到电子带负电，失去电子带正电；验电器利用同种电荷相互排斥来检验物体是否带电。" }
  ],
  idea: "逐项核对电学基本概念，重点查电流方向与自由电子移动方向的关系。",
  options: [
    { key: "A", correct: true, reason: "毛皮和橡胶棒摩擦时，橡胶棒束缚电子的本领更强，从毛皮上得到电子而带负电，这句话正确。" },
    { key: "B", correct: true, reason: "电源把化学能等其他形式的能转化为电能，在电路中起到提供电能的作用，这句话正确。" },
    { key: "C", correct: false, reason: "物理学规定正电荷定向移动的方向为电流方向；自由电子带负电，金属导体中自由电子定向移动的方向与电流方向**相反**。" },
    { key: "D", correct: true, reason: "带电体接触验电器金属球后，两片金属箔带上同种电荷，因同种电荷相互排斥而张开，这句话正确。" }
  ],
  pitfalls: ["金属导电靠自由电子，容易误把电子移动方向当成电流方向，电流方向与自由电子定向移动方向正好相反。"]
},

"8": {
  keys: [
    { q: "只有把房卡插入槽中，房间内的灯和插座才会有电", m: "房卡插槽控制着整个房间电路的接通和断开。", at: [["A", "控制整个房间电路通断"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "电路的四个基本组成", content: "电源提供电能，用电器消耗电能，导线输送电能，开关控制电路的通断。" }
  ],
  idea: "看房卡插槽在电路里起什么作用：插卡就通电、拔卡就断电，这是控制通断的作用。",
  options: [
    { key: "A", correct: true, reason: "房卡插入槽中电路接通，拔出房卡电路断开，房卡插槽起着控制整个房间电路通断的作用，相当于开关。" },
    { key: "B", correct: false, reason: "导线的作用是连接电路元件、输送电能，不能用来控制通断。" },
    { key: "C", correct: false, reason: "电源的作用是提供电能，房间里的电能来自外部电网，房卡本身不提供电能。" },
    { key: "D", correct: false, reason: "用电器消耗电能工作（如房间的灯），房卡插槽是用来控制用电器有没有电的，不是用电器。" }
  ],
  summary: "凡是用来控制电路接通和断开的装置，都相当于电路中的开关。"
},

"9": {
  keys: [
    { q: "井盖开关S闭合，警示灯L不亮", m: "开关闭合反而灯不亮，说明开关 S 闭合时把灯 L 短路了。", at: [[1, "开关 S 闭合时要把警示灯 L 短路"], ["B", "S 闭合时把 L 短路，警示灯 L 不亮"]] },
    { q: "井盖开关S断开，警示灯L发光", m: "开关断开后电流必须改道经过灯 L，所以 S 要和 L 并联。", at: [[1, "S 必须和 L 并联"], ["B", "S 断开时电流经过 $R_0$ 和 L"]] },
    { q: "R₀为保护电阻", m: "灯 L 被短路时，干路上必须串联 $R_0$ 限制电流，防止电源短路。", at: [[2, "干路串联保护电阻 $R_0$"], ["B", "干路有 $R_0$ 保护，不会造成电源短路"]] }
  ],
  crux: 1,
  answer: "B",
  knowledge: [
    { name: "局部短路在电路设计中的应用", content: "把开关与用电器并联时，开关闭合会短路该用电器，使被短路的用电器不工作，开关断开时该用电器反而正常工作；为防止电源短路，干路上必须串联一个保护电阻。" }
  ],
  idea: "先抓住“S 闭合灯反而不亮、S 断开灯亮”这一反常规要求，立刻想到用开关 S 与灯 L 并联实现短路控制，再把保护电阻 $R_0$ 串联在干路上。",
  figures: [
    {
      svg: figQ9,
      caption: "图 B 的两种工作状态：S 闭合时把 L 短路，S 断开时电流流过 L",
      legend: [
        { color: "#e11d48", style: "solid", label: "S 闭合时的电流路径（不经过 L）" },
        { color: "#2563eb", style: "solid", label: "S 断开时的电流路径（流过 L 与 $R_0$）" }
      ]
    }
  ],
  steps: [
    { title: "确定开关 S 与灯 L 的连接", work: ["开关 S 闭合时要把警示灯 L 短路，断开时让电流流过 L，所以 S 必须和 L 并联。"], why: "导线和闭合的开关几乎没有电阻，并联在 L 两端时电流会直接从开关流过，不经过 L。" },
    { title: "确定保护电阻 $R_0$ 的位置", work: ["S 闭合把 L 短路后，电路中仍需有电阻限制电流，因此在干路串联保护电阻 $R_0$。"], why: "如果干路没有 $R_0$，S 闭合会把电源正负极直接相连，造成电源短路，烧坏电源。" }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 中 S、L、$R_0$ 串联，S 闭合时 L 发光、S 断开时 L 不亮，与题目要求正好相反。" },
    { key: "B", correct: true, reason: "图 B 中 $R_0$ 在干路、S 与 L 并联。S 闭合时把 L 短路，警示灯 L 不亮，且干路有 $R_0$ 保护，不会造成电源短路；S 断开时电流经过 $R_0$ 和 L，警示灯 L 发光。" },
    { key: "C", correct: false, reason: "图 C 中 $R_0$ 与 L 并联、S 在干路，S 闭合时 L 发光、S 断开时 L 不亮，与题目要求相反。" },
    { key: "D", correct: false, reason: "图 D 中 $R_0$ 与 S 串联后与 L 并联，灯 L 直接接在电源两端，无论 S 闭合还是断开，灯 L 都一直发光。" }
  ],
  pitfalls: ["看到“开关闭合灯灭、开关断开灯亮”，不要用串联去套，这是开关并联短路用电器的典型设计。"],
  summary: "闭合不亮、断开亮 → 开关与用电器并联；同时干路必须串联保护电阻防电源短路。"
},

"10": {
  keys: [
    { q: "电源电压保持不变", m: "并联电路各支路两端的电压始终等于电源电压，互不影响。", at: [[2, "电源电压不变，灯 $\\text{L}_1$ 两端的电压不变"]] },
    { q: "开关S₂断开", m: "顺着实物图查清 $\\text{S}_2$ 在哪条路上，才能知道哪个灯熄灭。", at: [[1, "$\\text{S}_2$ 串联在 $\\text{L}_2$ 支路上"], [2, "断开 $\\text{S}_2$ 后，$\\text{L}_2$ 所在支路断路"]] },
    { q: "如图所示的电路中", src: "题图", m: "从左侧干电池正极出发追踪电流，先经过 $\\text{S}_1$，在 $\\text{L}_2$ 左侧分两路，在 $\\text{S}_2$ 右侧汇合后经电流表回到右侧电池负极。", at: [[1, "电流在 $\\text{L}_2$ 左端分成两条支路"]] }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "并联电路的特点", content: "并联电路中各支路互不影响（断开一条支路，另一条支路的电压、电流和亮度都不变）；干路电流等于各支路电流之和。" }
  ],
  idea: "先沿着电流方向把实物图整理成等效电路图，认清 $\\text{S}_1$、$\\text{S}_2$ 和电流表各自在干路还是支路，再判断断开 $\\text{S}_2$ 后的变化。",
  figures: [
    {
      svg: figQ10,
      caption: "题图整理后的等效电路图：$\\text{S}_1$ 和电流表在干路，$\\text{S}_2$ 只控制 $\\text{L}_2$ 支路",
      legend: [
        { color: "#2563eb", style: "solid", label: "断开 $\\text{S}_2$ 后仍接通的 $\\text{L}_1$ 支路与干路电流" },
        { color: "#e11d48", style: "solid", label: "断开 $\\text{S}_2$ 后断路的 $\\text{L}_2$ 支路" }
      ]
    }
  ],
  steps: [
    { title: "追踪实物图确定连接方式", work: ["两节干电池串联，左侧电池顶部是电源正极，右侧电池底部是电源负极。", "电流从正极出发经开关 $\\text{S}_1$，电流在 $\\text{L}_2$ 左端分成两条支路：一条经 $\\text{L}_1$ 直接接到 $\\text{S}_2$ 右接线柱；另一条经 $\\text{L}_2$ 和 $\\text{S}_2$ 也到达 $\\text{S}_2$ 右接线柱。", "两路电流汇合后一起流经电流表回到电源负极，所以 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，$\\text{S}_1$ 和电流表在干路上，$\\text{S}_2$ 串联在 $\\text{L}_2$ 支路上。"], why: "注意 $\\text{L}_1$ 右端的导线是接在 $\\text{S}_2$ 的右侧接线柱上，没有经过 $\\text{S}_2$ 的闸刀，所以 $\\text{S}_2$ 不控制 $\\text{L}_1$。" },
    { title: "分析断开 $\\text{S}_2$ 后的现象", work: ["断开 $\\text{S}_2$ 后，$\\text{L}_2$ 所在支路断路，所以灯泡 $\\text{L}_2$ 熄灭。", "并联支路互不影响，电源电压不变，灯 $\\text{L}_1$ 两端的电压不变，通过 $\\text{L}_1$ 的电流不变，因此灯泡 $\\text{L}_1$ 的亮度不变。", "电流表测干路总电流，原来是 $I_1+I_2$，现在只剩下 $I_1$，所以电流表示数变小。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "$\\text{S}_2$ 控制的是 $\\text{L}_2$ 不是 $\\text{L}_1$，且并联电路中未断开支路的灯亮度不变、干路电流应变小。" },
    { key: "B", correct: false, reason: "把两个灯看反了：熄灭的是 $\\text{L}_2$，亮度不变的是 $\\text{L}_1$。" },
    { key: "C", correct: false, reason: "$\\text{L}_2$ 熄灭说得对，但并联时 $\\text{L}_1$ 两端电压不变、亮度不变，且干路少了一条支路电流，电流表示数应变小。" },
    { key: "D", correct: true, reason: "$\\text{S}_2$ 只控制 $\\text{L}_2$，断开 $\\text{S}_2$ 后 $\\text{L}_2$ 熄灭；$\\text{L}_1$ 仍直接接在电源两端，亮度不变；干路总电流减小，电流表示数变小。" }
  ],
  pitfalls: ["看实物图时容易漏看导线接在开关的哪一端：$\\text{L}_1$ 右端接在 $\\text{S}_2$ 右接线柱，和电流表相连，电流从 $\\text{L}_1$ 出来不需要经过 $\\text{S}_2$ 的开关闸刀。"],
  summary: "实物电路题先从正极出发画分流点、汇合点，确定每个开关控制的范围，再套用并联互不影响的规律。"
},

"11": {
  keys: [
    { q: "接近实际情况", m: "把四个常见生活物理量分别与课本常识对照，全部核实一遍。", at: [["A", "正常人体的体温约为 37℃"], ["B", "对人体的安全电压是不高于 36 V"], ["C", "普通日光灯工作电流约 0.2 A"], ["D", "我国家庭电路的电压为 220 V"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "常见温度、电压与电流的估测", content: "人体正常体温约 $37\\,^\\circ\\text{C}$；人体安全电压不高于 $36\\,\\text{V}$；我国家庭照明电路电压为 $220\\,\\text{V}$；教室日光灯工作电流约 $0.2\\,\\text{A}$。" }
  ],
  idea: "逐项与课本中的标准生活数值核对，特别注意教室日光灯的功率很小，工作电流远不到 5 A。",
  options: [
    { key: "A", correct: true, reason: "正常人体的体温约为 37℃（变化幅度很小），符合实际。" },
    { key: "B", correct: true, reason: "课本规定对人体的安全电压是不高于 36 V，符合实际。" },
    { key: "C", correct: false, reason: "教室里一盏普通日光灯的电功率约 $40\\,\\text{W}$，在 $220\\,\\text{V}$ 家庭电路中由 $I=\\dfrac{P}{U}$ 估算工作电流约 $I=\\dfrac{40\\,\\text{W}}{220\\,\\text{V}}\\approx0.18\\,\\text{A}$，即普通日光灯工作电流约 0.2 A，远小于 5 A。" },
    { key: "D", correct: true, reason: "我国家庭电路的电压为 220 V，符合实际。" }
  ],
  pitfalls: ["5 A 在 220 V 家庭电路里对应的功率约 $1100\\,\\text{W}$，相当于电热水壶或空调的电流，不是日光灯的电流。"]
},

"12": {
  keys: [
    { q: "表盘中央标有 V", src: "题图", m: "表盘上标着 V（伏特），说明这是电压表，使用时要并联。", at: [["A", "表盘中央标有字母 V"], ["B", "电压表使用时应与被测用电器并联"]] },
    { q: "指针向右偏转角度很小", src: "题图", m: "指针向右只偏了 2 小格，没有反偏，说明接线柱没接反，但所选量程太大。", at: [["C", "指针向右只偏转了 2 小格，偏转角度很小"], ["D", "指针是顺时针向右偏转的，没有向左反偏"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "电压表的使用与故障判断", content: "表盘标有 V 的是电压表，使用时与被测用电器并联、电流正进负出；指针向左反偏说明正负接线柱接反，指针向右偏转角度过小说明所选量程太大。" }
  ],
  idea: "先看表盘上的字母认出电表种类，再看指针往哪边偏、偏了多大角度，判断故障原因。",
  options: [
    { key: "A", correct: true, reason: "题图表盘中央标有字母 V，下方接线柱标有“−”“3”“15”，说明该电表为电压表。" },
    { key: "B", correct: true, reason: "电压表内阻很大，电压表使用时应与被测用电器并联。" },
    { key: "C", correct: true, reason: "题图中指针向右只偏转了 2 小格，偏转角度很小，读数误差大，说明该同学选择的电表量程太大（例如选了 0～15 V，应换用 0～3 V 小量程）。" },
    { key: "D", correct: false, reason: "正负接线柱接反时指针会向左偏到 0 刻度线以外；题图中指针是顺时针向右偏转的，没有向左反偏，说明正负接线柱没有接反。" }
  ],
  pitfalls: ["指针离 0 刻度线很近，但仍在 0 刻度线的**右边**（第 2 小格），不要误看成向左边反偏。"],
  summary: "电表指针四种异常：反偏→正负接反；超满偏→量程太小；偏角过小→量程太大；不偏→断路或短路。"
},

"13": {
  keys: [
    { q: "炭火煨芋", m: "木炭燃烧过程中质量变小，但热值只与燃料种类有关，热值不变。", at: [["A", "木炭在燃烧过程中质量减小，但热值不变"]] },
    { q: "香满街", m: "远处能闻到香味，是分子不停做无规则运动引起的扩散现象。", at: [["B", "香气分子扩散到空气中，说明分子在不停地做无规则运动"]] },
    { q: "铁锅沸水", m: "炭火温度高于锅和水，热量从炭火传给水，属于热传递。", at: [["C", "炭火温度高于水，水吸收炭火传递的热量温度升高"]] },
    { q: "汽如烟", m: "眼睛能看见的“白气”不是水蒸气，而是水蒸气遇冷液化成的小水滴。", at: [["D", "看到的“白气”是高温水蒸气遇冷液化形成的小水珠"]] }
  ],
  answer: "BC",
  knowledge: [
    { name: "热值与分子热运动", content: "热值是燃料的特性，只与燃料种类有关，与质量无关；扩散现象说明一切物质的分子都在不停地做无规则运动。" },
    { name: "液化现象", content: "水蒸气是无色透明、肉眼看不见的气体；生活中看到的“白气”都是水蒸气遇冷液化形成的液态小水滴。" }
  ],
  idea: "把诗句里的四个生活场景分别对应到热值特性、扩散现象、热传递和液化四个概念，逐项检验。",
  options: [
    { key: "A", correct: false, reason: "热值只与燃料的种类有关，与质量和是否燃烧无关，所以木炭在燃烧过程中质量减小，但热值不变。" },
    { key: "B", correct: true, reason: "芋头熟后香气四溢，是香气分子扩散到空气中，说明分子在不停地做无规则运动。" },
    { key: "C", correct: true, reason: "炭火温度高于水，水吸收炭火传递的热量温度升高、内能增大，这是通过热传递改变水的内能。" },
    { key: "D", correct: false, reason: "水蒸气是无色透明、看不见的气体；如烟的白气并不是水蒸气，看到的“白气”是高温水蒸气遇冷液化形成的小水珠。" }
  ],
  pitfalls: ["只要选项说“白气是水蒸气”就一定错，白气是液态小水珠，形成过程是液化。"]
},

"14": {
  keys: [
    { q: "文物放置在金属片B上，B被压下与金属片A、C接触", m: "弹簧被压缩，弹性形变变大；同时 A、B、C 导通，把并联在旁边的电铃短路。", at: [[1, "A、B、C 接通成一条导线，把电铃短路"], ["D", "弹簧被压缩，弹性形变变大"]] },
    { q: "文物被拿离时，弹簧将B顶起，B与A、C分离", m: "左边的短路支路断开，电流改走电铃和灯泡串联的通路。", at: [[2, "电铃和灯泡串联接入电路"], ["B", "电铃和灯泡串联，电铃和灯泡都有电流通过"]] },
    { q: "金属片A、B、C和报警电路组成", src: "题图", m: "由图看出 A、C 接在电铃两端，相当于与电铃并联的开关，整体再与灯泡串联。", at: [[1, "金属片 A、B、C 与电铃并联，再与灯泡串联"]] }
  ],
  crux: 1,
  answer: "ACD",
  knowledge: [
    { name: "局部短路与串联电路", content: "导线（或闭合的开关）并联在某用电器两端时，会把该用电器短路，使该用电器不工作；这条支路断开后，原用电器重新接入电路工作。" },
    { name: "弹性势能", content: "物体发生弹性形变而具有的能叫弹性势能；同一根弹簧的弹性形变越大，弹性势能越大。" }
  ],
  idea: "先看清电路结构：A、B、C 组成的开关与电铃并联，再和灯泡串联。然后分别画文物在台上和文物被拿离时的电流路径。",
  figures: [
    {
      svg: figQ14,
      caption: "文物展示台防盗报警电路的两种工作状态",
      legend: [
        { color: "#e11d48", style: "solid", label: "文物在台上：电流经 A、B、C 短路电铃，只经过灯" },
        { color: "#2563eb", style: "solid", label: "文物拿离：电流依次经过电铃和灯，串联工作" }
      ]
    }
  ],
  steps: [
    { title: "文物在展示台上时", work: ["图中金属片 A、B、C 与电铃并联，再与灯泡串联。", "文物压下金属片 B，A、B、C 接通成一条导线，把电铃短路。", "闭合开关 S 后，电流从电源正极出发，经 S、C、B、A 和灯泡回到负极，不经过电铃，所以灯亮、电铃不响。"] },
    { title: "文物被拿离时", work: ["弹簧将 B 顶起，B 与 A、C 分离，左边支路断开。", "闭合开关 S 后，电铃和灯泡串联接入电路，电流依次通过电铃和灯泡，所以灯亮、电铃也响。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "金属片 B 压下时接通 A、C，弹起时断开 A、C，起到控制电路通断的作用，相当于开关。" },
    { key: "B", correct: false, reason: "文物被拿离时，B 与 A、C 分离，电铃和灯泡串联，电铃和灯泡都有电流通过，所以灯亮且电铃响，不是“灯不亮”。" },
    { key: "C", correct: true, reason: "文物在展示台上时，A、B、C 将电铃短路，电流只经过灯泡，所以灯亮，电铃不响。" },
    { key: "D", correct: true, reason: "文物压在金属片 B 上时，弹簧被压缩，弹性形变变大，所以弹簧的弹性势能变大。" }
  ],
  pitfalls: ["文物被拿离时灯泡一直在干路上，并没有被断开，所以报警时是“灯亮、电铃也响”，不是“灯灭铃响”。"],
  summary: "把复杂机械结构（弹簧、金属片）先翻译成“闭合的开关”和“断开的开关”，再按普通电路追踪电流。"
},

"15": {
  keys: [
    { q: "同一个实验装置", m: "同一盏酒精灯相同时间内放出的热量相同，液体吸收的热量用加热时间长短反映。", at: [["C", "同一盏酒精灯在相同时间内放出热量相同"], [1, "相同时间内甲、乙吸收的热量相同"]] },
    { q: "100 g的甲、乙两种液体（其中一种是水）", m: "两液体质量都是 $0.1\\,\\text{kg}$；看图 2 中谁的沸点是 $100\\,^\\circ\\text{C}$ 就能认出水。", at: [[1, "甲在 $100\\,^\\circ\\text{C}$ 保持不变"], [3, "$m_{\\text{甲}}=100\\,\\text{g}=0.1\\,\\text{kg}$"]] },
    { q: "甲从20℃加热至沸腾刚好消耗了4 g酒精", m: "甲升温 $\\Delta t=80\\,^\\circ\\text{C}$ 的吸热对应 $4\\,\\text{g}$ 酒精完全燃烧的放热，可算加热效率。", at: [[3, "$m_{\\text{酒精}}=4\\,\\text{g}=4\\times10^{-3}\\,\\text{kg}$"]] },
    { q: "3×10⁷ J/kg", m: "酒精的热值，用来算 $4\\,\\text{g}$ 酒精完全燃烧放出的热量。", at: [[3, "$Q_{\\text{放}}=m_{\\text{酒精}}q_{\\text{酒精}}=4\\times10^{-3}\\,\\text{kg}\\times3\\times10^7\\,\\text{J/kg}=1.2\\times10^5\\,\\text{J}$"]] },
    { q: "4.2×10³ J/(kg·℃)", m: "水的比热容，用来算甲（水）吸收的热量和乙的比热容。", at: [[2, "$c_{\\text{乙}}=c_{\\text{甲}}\\times\\dfrac{\\Delta t_{\\text{甲}}}{\\Delta t_{\\text{乙}}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times\\dfrac{40\\,^\\circ\\text{C}}{80\\,^\\circ\\text{C}}=2.1\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"], [3, "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{甲}}\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times0.1\\,\\text{kg}\\times80\\,^\\circ\\text{C}=3.36\\times10^4\\,\\text{J}$"]] }
  ],
  crux: 2,
  end: [4, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}=\\dfrac{3.36\\times10^4\\,\\text{J}}{1.2\\times10^5\\,\\text{J}}=28\\%$"],
  answer: "BCD",
  knowledge: [
    { name: "吸热公式与比热容比较", content: "$Q_{\\text{吸}}=cm\\Delta t$。质量相同、吸收热量相同时，温度升高越少的物质比热容越大、吸热能力越强，且比热容与温升成反比：$c_1\\Delta t_1=c_2\\Delta t_2$。" },
    { name: "燃料放热与加热效率", content: "$Q_{\\text{放}}=mq$；加热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}$（液体吸收的热量除以燃料完全燃烧放出的热量）。" }
  ],
  idea: "先从图 2 沸点确定甲是水，再读出 $4\\,\\text{min}$ 时甲、乙各自升高的温度算出 $c_{\\text{乙}}$，最后分别算出甲沸腾前的吸热和 $4\\,\\text{g}$ 酒精燃烧的放热求效率。",
  figures: [
    {
      svg: figQ15,
      caption: "图 2 关键读点：加热 4 min 时甲升温 40℃、乙升温 80℃；甲在 8 min、100℃ 沸腾",
      legend: [
        { color: "#2563eb", style: "solid", label: "液体甲（水，沸点 100℃，升温慢）" },
        { color: "#e11d48", style: "solid", label: "液体乙（升温快，比热容为甲的一半）" },
        { color: "#64748b", style: "dash", label: "4 min、8 min 与 60℃、100℃ 读点辅助线" }
      ]
    }
  ],
  steps: [
    { title: "认出哪种液体是水", work: ["图 2 中，甲加热到 $8\\,\\text{min}$ 时温度达到 $100\\,^\\circ\\text{C}$，之后甲在 $100\\,^\\circ\\text{C}$ 保持不变（沸腾），且升温比乙慢（说明甲的比热容更大），所以甲是水，$c_{\\text{甲}}=c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$。", "使用同一个实验装置，相同时间内甲、乙吸收的热量相同。"] },
    { title: "求液体乙的比热容", work: ["看图 2 横轴 $4\\,\\text{min}$ 处：甲从 $20\\,^\\circ\\text{C}$ 升到 $60\\,^\\circ\\text{C}$，升高 $\\Delta t_{\\text{甲}}=60\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=40\\,^\\circ\\text{C}$；乙从 $20\\,^\\circ\\text{C}$ 升到 $100\\,^\\circ\\text{C}$，升高 $\\Delta t_{\\text{乙}}=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$。", "两液体质量相同、吸热相同，由 $c_{\\text{甲}}m\\Delta t_{\\text{甲}}=c_{\\text{乙}}m\\Delta t_{\\text{乙}}$ 得：", "$c_{\\text{乙}}=c_{\\text{甲}}\\times\\dfrac{\\Delta t_{\\text{甲}}}{\\Delta t_{\\text{乙}}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times\\dfrac{40\\,^\\circ\\text{C}}{80\\,^\\circ\\text{C}}=2.1\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"], why: "也可以看同样升高 $80\\,^\\circ\\text{C}$（从 $20\\,^\\circ\\text{C}$ 到 $100\\,^\\circ\\text{C}$）：乙用 $4\\,\\text{min}$，甲用 $8\\,\\text{min}$，乙吸热是甲的一半，所以 $c_{\\text{乙}}$ 是 $c_{\\text{甲}}$ 的一半。" },
    { title: "求甲吸收的热量和酒精放出的热量", work: ["先统一质量单位：$m_{\\text{甲}}=100\\,\\text{g}=0.1\\,\\text{kg}$，$m_{\\text{酒精}}=4\\,\\text{g}=4\\times10^{-3}\\,\\text{kg}$。", "甲从 $20\\,^\\circ\\text{C}$ 加热至沸腾（$100\\,^\\circ\\text{C}$），温度升高 $\\Delta t=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$，吸收的热量：", "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{甲}}\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times0.1\\,\\text{kg}\\times80\\,^\\circ\\text{C}=3.36\\times10^4\\,\\text{J}$", "$4\\,\\text{g}$ 酒精完全燃烧放出的热量：", "$Q_{\\text{放}}=m_{\\text{酒精}}q_{\\text{酒精}}=4\\times10^{-3}\\,\\text{kg}\\times3\\times10^7\\,\\text{J/kg}=1.2\\times10^5\\,\\text{J}$"] },
    { title: "求酒精灯的加热效率", work: ["$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}=\\dfrac{3.36\\times10^4\\,\\text{J}}{1.2\\times10^5\\,\\text{J}}=28\\%$"] }
  ],
  options: [
    { key: "A", correct: false, reason: "第 2 步算出乙的比热容应为 $2.1\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，不是 $2.4\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$。" },
    { key: "B", correct: true, reason: "质量相同的甲、乙加热相同时间，乙升温比甲多（或升高相同温度乙吸热少），说明乙的比热容小，吸热能力小于甲。" },
    { key: "C", correct: true, reason: "用同一实验装置加热，同一盏酒精灯在相同时间内放出热量相同，因此加热时间长短能反映液体吸收热量的多少（转换法）。" },
    { key: "D", correct: true, reason: "甲吸收的热量为 $3.36\\times10^4\\,\\text{J}$，4 g 酒精完全燃烧放热 $1.2\\times10^5\\,\\text{J}$，相除得加热效率为 28%。" }
  ],
  check: "验算第 2 步：若 $c_{\\text{乙}}=2.1\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，加热 $4\\,\\text{min}$ 乙吸热 $Q_{\\text{乙}}=2.1\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times0.1\\,\\text{kg}\\times80\\,^\\circ\\text{C}=1.68\\times10^4\\,\\text{J}$，正好是甲 $8\\,\\text{min}$ 吸热 $3.36\\times10^4\\,\\text{J}$ 的一半。",
  pitfalls: ["算 $\\Delta t$ 要用末温减去初温 $20\\,^\\circ\\text{C}$，图 2 起点不是 $0\\,^\\circ\\text{C}$，不要把 $100\\,^\\circ\\text{C}$ 直接当成升高的温度。", "质量 $100\\,\\text{g}$ 和 $4\\,\\text{g}$ 都要先换成千克再代入公式。"],
  summary: "热学图像综合题：先由沸点或斜率认出哪种是水，再取相同时间比温升（或取相同温升比时间）求比热容，最后用 $Q_{\\text{吸}}/Q_{\\text{放}}$ 求效率。"
},

"16": {
  keys: [
    { q: "露的形成", m: "露是液态小水珠，由空气中的水蒸气遇冷变成。", at: [[1, "气态水蒸气遇冷变成液态小水珠"]] },
    { q: "霜的形成", m: "霜是固态小冰晶，由空气中的水蒸气遇冷直接变成。", at: [[2, "气态水蒸气遇冷直接变成固态小冰晶"]] },
    { goal: true, q: "两空均填物态变化名称", m: "分别写出对应的物态变化名称。" }
  ],
  crux: 2,
  answer: "液化；凝华",
  knowledge: [
    { name: "液化与凝华", content: "物质由气态变为液态叫液化（放热）；物质由气态直接变为固态叫凝华（放热）。" }
  ],
  idea: "物态变化题只看变化前和变化后的状态：露和霜的起点都是空气中的气态水蒸气，看最后变成液态还是固态。",
  steps: [
    { title: "判断露的形成", work: ["夜间气温降低，空气中的气态水蒸气遇冷变成液态小水珠附着在草叶上，这就是露，属于**液化**现象。"] },
    { title: "判断霜的形成", work: ["深秋气温降到 $0\\,^\\circ\\text{C}$ 以下，空气中的气态水蒸气遇冷直接变成固态小冰晶，这就是霜，属于**凝华**现象。"] }
  ],
  pitfalls: ["不要把霜当成“凝固”。凝固是液态变固态，而霜是水蒸气直接变固态，没有先变成水，是凝华。"],
  summary: "记常见自然现象：雾、露、“白气”都是液化；霜、雪、雾凇、窗花都是凝华。"
},

"17": {
  keys: [
    { q: "往封闭空塑料瓶内打入空气", m: "打气筒压缩瓶内气体，对气体做功，把机械能转化为气体的内能。", at: [[1, "对瓶内气体做功，机械能转化为内能"]] },
    { q: "水从尾部的金属管向下喷出，水火箭向上飞向空中", m: "高压气体膨胀推动水喷出并使火箭升空，气体对外做功，自身内能减少，水火箭获得机械能。", at: [[2, "高压气体膨胀对外做功，把水压出并推动水火箭升空"]] }
  ],
  crux: 2,
  answer: "增加；内能转化为机械能",
  knowledge: [
    { name: "做功与内能的转化", content: "外界对气体做功（如压缩打气），机械能转化为内能，气体内能增加；气体膨胀对外做功（如推动物体运动），内能转化为机械能，气体内能减少。" }
  ],
  idea: "把发射过程拆成两段：打气时是外界压缩气体，发射时是高压气体膨胀推着火箭飞，分别看能量从哪一种变成哪一种。",
  steps: [
    { title: "打气过程", work: ["用高压打气筒向封闭塑料瓶内打气，压缩瓶内空气，是对瓶内气体做功，机械能转化为内能，所以瓶内气体的内能**增加**。"] },
    { title: "发射升空过程", work: ["打开下方阀门后，瓶内高压气体膨胀对外做功，把水压出并推动水火箭升空，气体的内能减小，水火箭的动能和重力势能增大，这个过程是**内能转化为机械能**。"], why: "和内燃机的做功冲程道理一样，都是高压气体膨胀对外做功。" }
  ],
  pitfalls: ["区分“对物体做功”和“物体对外做功”：打气是外界对气体做功（内能增加），发射是气体对外做功（内能转化为机械能）。"]
},

"18": {
  keys: [
    { q: "电流表与灯 L₂ 串联在同一支路上", src: "题图甲", m: "电流表串联在谁的支路上，测的就是通过谁的电流。", at: [[1, "电流表与灯泡 $\\text{L}_2$ 串联在同一条支路上"]] },
    { q: "电流表接的是“−”和“0.6”接线柱", src: "题图乙", m: "选用 0～0.6 A 量程，每小格 0.02 A，读下面一排刻度。", at: [[2, "量程为 $0\\sim0.6\\,\\text{A}$，分度值为 $0.02\\,\\text{A}$"]] },
    { q: "指针在 0.2 后第 4 小格", src: "题图乙", m: "用 0.2 A 加上 4 个小格的数值就是读数。", at: [[2, "指针指在 $0.2\\,\\text{A}$ 右侧第 4 小格"]] }
  ],
  crux: 1,
  end: [2, "$I=0.2\\,\\text{A}+4\\times0.02\\,\\text{A}=0.28\\,\\text{A}$"],
  answer: "L₂；0.28 A",
  knowledge: [
    { name: "电流表的测量对象与读数", content: "电流表与哪个用电器串联，就测通过哪个用电器的电流。读数时先看接线柱确定量程（$0\\sim0.6\\,\\text{A}$ 分度值 $0.02\\,\\text{A}$；$0\\sim3\\,\\text{A}$ 分度值 $0.1\\,\\text{A}$），再数格子。" }
  ],
  idea: "先在图甲中沿电流方向分清干路和两条支路，找到电流表和谁串联；再在图乙中先看接线柱选量程，再数指针偏过的格数。",
  figures: [
    {
      svg: figQ18,
      caption: "图甲中 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，电流表 A 只在 $\\text{L}_2$ 支路上",
      legend: [
        { color: "#e11d48", style: "solid", label: "流经电流表 A 和 $\\text{L}_2$ 的支路电流" },
        { color: "#2563eb", style: "solid", label: "流经 $\\text{L}_1$ 的支路电流（不经过电流表）" }
      ]
    }
  ],
  steps: [
    { title: "判断电流表的测量对象", work: ["图甲中，闭合开关 S 后，电流从电源右侧正极出发，经开关 S 到达右侧分支点分成两条支路：一条经过电流表和 $\\text{L}_2$，另一条经过 $\\text{L}_1$。", "因为电流表与灯泡 $\\text{L}_2$ 串联在同一条支路上，所以测量的是通过 **L₂** 的电流。"] },
    { title: "读出图乙电流表的示数", work: ["图乙接入“−”和“0.6”两个接线柱，量程为 $0\\sim0.6\\,\\text{A}$，分度值为 $0.02\\,\\text{A}$（每个大格 $0.2\\,\\text{A}$ 分成 10 小格）。", "指针指在 $0.2\\,\\text{A}$ 右侧第 4 小格（比中间较长的 $0.3\\,\\text{A}$ 刻度线少 1 小格），读数为：", "$I=0.2\\,\\text{A}+4\\times0.02\\,\\text{A}=0.28\\,\\text{A}$"] }
  ],
  pitfalls: ["读数时不要忘了写单位 A。", "看清指针在 $0.3\\,\\text{A}$ 中长刻度的左边一格，是 $0.28\\,\\text{A}$，不要误读成 $0.3\\,\\text{A}$ 或大量程的 $1.4\\,\\text{A}$。"]
},

"19": {
  keys: [
    { q: "改变接入电路的电阻丝的长度来改变电阻", m: "电阻丝接入越短，电阻越小，电流越大。", at: [[1, "要让电流增大，就要让接入电路的电阻变小，也就是接入的电阻丝变短"]] },
    { q: "旋钮带动滑片顺时针转动时，电路中的电流增大", m: "顺时针转动时滑片向 C 端靠近，BC 段电阻丝变短。", at: [[1, "顺时针转动时，滑片向 C 端靠近，BC 段电阻丝变短"]] },
    { q: "这盏台灯与家里的电冰箱", m: "家庭里的各个用电器都可以单独开关、互不影响，是并联。", at: [[2, "关掉台灯时电冰箱依然正常工作，互不影响"]] }
  ],
  crux: 1,
  answer: "BC；并联",
  knowledge: [
    { name: "电位器的工作原理", content: "电位器实质是滑动变阻器，中间接线柱连接滑片，两侧接线柱连接弧形电阻丝两端；必须接中间滑片和一个端点（AB 或 BC），才能通过转动改变接入电阻丝的长度。" },
    { name: "家庭电路的连接方式", content: "家庭中各用电器工作时互不影响，所以家用电器之间是并联的。" }
  ],
  idea: "先由电流增大推出接入电阻要变小、电阻丝要变短，再看图中滑片顺时针转时哪一段弧形电阻丝在变短；最后由是否互不影响判断台灯与电冰箱的连接方式。",
  figures: [
    {
      svg: figQ19,
      caption: "连接接线柱 B 和 C，滑片顺时针转动时红色 BC 段电阻丝变短，电阻减小、电流增大",
      legend: [
        { color: "#e11d48", style: "solid", label: "接入电路的 BC 段电阻丝与接线柱" },
        { color: "#2563eb", style: "solid", label: "滑片顺时针转动方向" }
      ]
    }
  ],
  steps: [
    { title: "第（2）问：选电位器接线柱", work: ["电源电压不变，要让电流增大，就要让接入电路的电阻变小，也就是接入的电阻丝变短。", "看电位器结构图，接线柱 B 连着滑片，A、C 连着弧形电阻丝的两端。滑片顺时针转动时，滑片向 C 端靠近，BC 段电阻丝变短，AB 段电阻丝变长。", "因此应当连接接线柱 **BC**。"], why: "如果接 AC，整条弧形电阻丝全部接入电路，转动滑片时长度不变，无法调光。" },
    { title: "第（3）问：判断台灯与电冰箱的连接方式", work: ["生活中关掉台灯时电冰箱依然正常工作，互不影响，说明台灯与电冰箱是**并联**的。"] }
  ],
  pitfalls: ["不能选 AC：接 AC 相当于把整个固定电阻接进电路，旋钮怎么转亮度都不会变。"],
  summary: "判断电位器接哪两柱：想让滑片往哪边转时电流变大（变亮），就把滑片 B 和那一侧的接线柱连进电路。"
},

"20": {
  keys: [
    { q: "电源左侧标“−”、右侧标“+”", src: "题图", m: "电流从右侧正极出发，依次经过开关和电流表。", at: [[1, "电流从电源右侧正极出发，先经过开关 S，再从“0.6”正接线柱流入电流表 A"]] },
    { q: "L₁ 与 L₂ 两端分别相连", src: "题图", m: "电流在 L₂ 右端分成两路，分别经过 L₁ 和 L₂，在 L₁ 左端汇合，所以两灯并联。", at: [[2, "$\\text{L}_1$ 与 $\\text{L}_2$ 并联"]] },
    { goal: true, q: "画出它的电路图", m: "用规范电路符号按横平竖直的矩形画出并联电路，干路放电源、开关和电流表。" }
  ],
  crux: 2,
  answer: "灯泡 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，开关 S 和电流表 A 均串联在干路上（从电源正极依次经开关 S、电流表 A 后分两支路分别接 $\\text{L}_1$ 和 $\\text{L}_2$，汇合后回到电源负极）。",
  knowledge: [
    { name: "由实物图画电路图", content: "按电流流向从电源正极出发追踪到负极，找出分流点和汇合点；画电路图时导线横平竖直，元件不画在拐角处，分支交叉相连处画实心黑点。" }
  ],
  idea: "先从电池正极“+”出发沿着导线走一遍，分清哪些元件在干路、哪些在支路，再按同样顺序画出整齐的矩形电路图。",
  figures: [
    {
      svg: figQ20,
      caption: "实物图对应的规范电路图：开关 S 和电流表 A 在干路，灯泡 $\\text{L}_1$、$\\text{L}_2$ 并联"
    }
  ],
  steps: [
    { title: "沿电流方向追踪干路", work: ["电池组右端为“+”极，左端为“−”极。", "电流从电源右侧正极出发，先经过开关 S，再从“0.6”正接线柱流入电流表 A、从“−”接线柱流出，所以开关 S 和电流表 A 都在干路上。"] },
    { title: "找出分流点与支路", work: ["从电流表“−”接线柱出来的导线接到 $\\text{L}_2$ 右接线柱，同时有一根导线连到 $\\text{L}_1$ 右接线柱，$\\text{L}_2$ 右接线柱就是分流点。", "两条支路分别经过 $\\text{L}_1$ 和 $\\text{L}_2$，在 $\\text{L}_1$ 左接线柱汇合后连回电源左侧负极，所以 $\\text{L}_1$ 与 $\\text{L}_2$ 并联。"] },
    { title: "规范作图", work: ["上方干路按顺序画电源（左短粗负极、右长细正极）、开关 S、电流表 A，下方并联画出 $\\text{L}_1$ 和 $\\text{L}_2$ 两条支路，在分流点和汇合点标实心点，标全元件字母。"] }
  ],
  scoring: ["参考分法（共 3 分）：$\\text{L}_1$ 与 $\\text{L}_2$ 并联正确 1 分；开关 S 和电流表 A 串联在干路上且顺序正确 1 分；电路符号规范、导线横平竖直、节点实心点及字母标注齐全 1 分。"],
  pitfalls: ["不要把电流表画到 $\\text{L}_2$ 的支路里。实物图中 $\\text{L}_1$ 和 $\\text{L}_2$ 的右端都连在一起后再接电流表，说明电流表测的是两灯的总电流，在干路上。", "不要把元件画在拐角处，分支节点要画实心黑点。"]
},

"21": {
  keys: [
    { q: "天暗并且有声音时电灯才亮", m: "两个条件必须同时满足灯才亮，说明光控开关 $\\text{S}_2$ 和声控开关 $\\text{S}_1$ 必须同时闭合，两个开关应串联。", at: [[1, "$\\text{S}_1$ 和 $\\text{S}_2$ 必须同时闭合电灯才亮，所以 $\\text{S}_1$、$\\text{S}_2$ 串联"]] },
    { goal: true, q: "画出该楼内其中一盏楼道照明灯的电路图", m: "把电源、$\\text{S}_1$、$\\text{S}_2$ 和电灯 L 依次串联成一个闭合回路。" }
  ],
  crux: 1,
  answer: "将电源、声控开关 $\\text{S}_1$、光控开关 $\\text{S}_2$ 和电灯 L 依次串联构成闭合电路。",
  knowledge: [
    { name: "串并联开关的控制特点", content: "多个开关必须同时闭合用电器才工作（缺少任意一个条件都不工作），这些开关之间应串联；任意闭合一个开关用电器就工作，这些开关之间应并联。" }
  ],
  idea: "抓住“天暗**并且**有声音时电灯才亮”：“并且”意味着两个开关互相制约、缺一不可，必须串联在一起再和电灯串联。",
  figures: [
    {
      svg: figQ21,
      caption: "声控开关 $\\text{S}_1$、光控开关 $\\text{S}_2$、电灯 L 与电源依次串联"
    }
  ],
  steps: [
    { title: "确定两个开关的连接方式", work: ["天黑时 $\\text{S}_2$ 闭合，有声音时 $\\text{S}_1$ 闭合。题目要求天暗并且有声音时电灯才亮，即 $\\text{S}_1$ 和 $\\text{S}_2$ 必须同时闭合电灯才亮，所以 $\\text{S}_1$、$\\text{S}_2$ 串联。"], why: "如果并联，白天有人发声（$\\text{S}_1$ 闭合）或晚上无人走动（$\\text{S}_2$ 闭合）灯都会亮，浪费电能。" },
    { title: "规范画出串联电路图", work: ["将电源、声控开关 $\\text{S}_1$、光控开关 $\\text{S}_2$、电灯 L 用导线依次首尾相连，画成横平竖直的矩形闭合电路，并标出字母 $\\text{S}_1$、$\\text{S}_2$、L。"] }
  ],
  check: "逐一检验四种情况：白天无声（两开关都断）灯不亮；白天有声（$\\text{S}_1$ 闭、$\\text{S}_2$ 断）灯不亮；天黑无声（$\\text{S}_1$ 断、$\\text{S}_2$ 闭）灯不亮；天黑有声（两开关都闭）灯亮，完全符合题意。",
  scoring: ["参考分法（共 3 分）：$\\text{S}_1$、$\\text{S}_2$ 与电灯 L 串联 2 分；电源及各元件符号规范、标出 $\\text{S}_1$、$\\text{S}_2$、L 且导线连接严密 1 分。"],
  pitfalls: ["不要漏画电源，也不要把 $\\text{S}_1$、$\\text{S}_2$ 画成并联。"],
  summary: "电路设计看连词：“同时满足/并且”用开关串联，“只要有一个/或者”用开关并联。"
},

"22": {
  keys: [
    { q: "1.4×10⁸ J/kg", m: "氢的热值 $q_{\\text{氢}}$，乘以氢的质量就能算出完全燃烧放出的热量。", at: [[1, "$Q_{\\text{放}}=m_{\\text{氢}}q_{\\text{氢}}=0.6\\,\\text{kg}\\times1.4\\times10^8\\,\\text{J/kg}=8.4\\times10^7\\,\\text{J}$"]] },
    { q: "质量为0.6 kg的氢燃料完全燃烧", m: "已知 $m_{\\text{氢}}=0.6\\,\\text{kg}$，单位已是千克，可直接代入 $Q_{\\text{放}}=mq$。", at: [[1, "已知 $m_{\\text{氢}}=0.6\\,\\text{kg}$"]] },
    { q: "这些热量全部被质量为400 kg、初温为30℃的水吸收", m: "没有热量损失，$Q_{\\text{吸}}=Q_{\\text{放}}$；同时给出 $m_{\\text{水}}=400\\,\\text{kg}$ 和初温 $t_0=30\\,^\\circ\\text{C}$。", at: [[2, "热量全部被水吸收，所以 $Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$"], [2, "$m_{\\text{水}}=400\\,\\text{kg}$"]] },
    { q: "在1标准大气压下", m: "1 标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$，算出温升后必须检查末温有没有超过 $100\\,^\\circ\\text{C}$。", at: [[3, "1 标准大气压下水的沸点为 $100\\,^\\circ\\text{C}$"]] },
    { goal: true, q: "能使水的温度升高多少摄氏度", m: "求的是温度变化量 $\\Delta t$，不是末温。" }
  ],
  crux: 2,
  end: [2, "$\\Delta t=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}m_{\\text{水}}}=\\dfrac{8.4\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times400\\,\\text{kg}}=50\\,^\\circ\\text{C}$"],
  answer: "（1）$8.4\\times10^7\\,\\text{J}$；（2）$50\\,^\\circ\\text{C}$",
  knowledge: [
    { name: "燃料完全燃烧放热公式", content: "$Q_{\\text{放}}=mq$，$m$ 是燃料质量（单位 $\\text{kg}$），$q$ 是燃料热值（单位 $\\text{J/kg}$）。" },
    { name: "吸热公式的变形", content: "$Q_{\\text{吸}}=cm\\Delta t$，求升高的温度用 $\\Delta t=\\dfrac{Q_{\\text{吸}}}{cm}$；在 1 标准大气压下水沸腾后温度不再升高，需检验末温是否超过 $100\\,^\\circ\\text{C}$。" }
  ],
  idea: "第（1）问直接用 $Q_{\\text{放}}=m_{\\text{氢}}q_{\\text{氢}}$ 求放热；第（2）问由“全部吸收”得 $Q_{\\text{吸}}=Q_{\\text{放}}$，用 $\\Delta t=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}m_{\\text{水}}}$ 算出温升，再加初温 $30\\,^\\circ\\text{C}$ 核对水是否沸腾。",
  steps: [
    { title: "第（1）问：求氢燃料完全燃烧放出的热量", work: ["已知 $m_{\\text{氢}}=0.6\\,\\text{kg}$，$q_{\\text{氢}}=1.4\\times10^8\\,\\text{J/kg}$。", "$Q_{\\text{放}}=m_{\\text{氢}}q_{\\text{氢}}=0.6\\,\\text{kg}\\times1.4\\times10^8\\,\\text{J/kg}=8.4\\times10^7\\,\\text{J}$"], why: "题目中“1500 km”是背景介绍信息，与本题计算无关。" },
    { title: "第（2）问：求水升高的温度", work: ["热量全部被水吸收，所以 $Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$。", "已知 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，$m_{\\text{水}}=400\\,\\text{kg}$，由 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 变形得：", "$\\Delta t=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}m_{\\text{水}}}=\\dfrac{8.4\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times400\\,\\text{kg}}=50\\,^\\circ\\text{C}$"] },
    { title: "检验水是否沸腾并作答", work: ["水的末温 $t=t_0+\\Delta t=30\\,^\\circ\\text{C}+50\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$。", "1 标准大气压下水的沸点为 $100\\,^\\circ\\text{C}$，因为 $80\\,^\\circ\\text{C}<100\\,^\\circ\\text{C}$，水未沸腾，所以水的温度能升高 $50\\,^\\circ\\text{C}$。", "答：（1）质量为 $0.6\\,\\text{kg}$ 的氢燃料完全燃烧放出的热量为 $8.4\\times10^7\\,\\text{J}$；（2）能使水的温度升高 $50\\,^\\circ\\text{C}$。"], why: "如果算出的 $t_0+\\Delta t$ 大于 $100\\,^\\circ\\text{C}$，1 标准大气压下水温最多升到 $100\\,^\\circ\\text{C}$，温升就只能取 $100\\,^\\circ\\text{C}-t_0$，所以这一步检验不能省。" }
  ],
  check: "反代检验：$Q_{\\text{吸}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times400\\,\\text{kg}\\times50\\,^\\circ\\text{C}=8.4\\times10^7\\,\\text{J}$，与 $Q_{\\text{放}}$ 相等。",
  scoring: ["参考分法（共 6 分）：第（1）问公式 1 分、代入计算与结果 1 分；第（2）问写出 $Q_{\\text{吸}}=Q_{\\text{放}}$ 与变形公式 1 分、代入计算得 $50\\,^\\circ\\text{C}$ 2 分、检验末温未超过 $100\\,^\\circ\\text{C}$ 并规范作答 1 分。"],
  pitfalls: ["题目问的是“温度升高多少摄氏度”（$\\Delta t=50\\,^\\circ\\text{C}$），不是问“升高到多少摄氏度”（末温 $80\\,^\\circ\\text{C}$），看清“升高”和“升高到”的区别。", "题干给了初温和 1 标准大气压，一定要验证 $t_0+\\Delta t\\le100\\,^\\circ\\text{C}$。"]
},

"23": {
  keys: [
    { q: "L₁ 与 L₂ 并联，A 在干路，A₂ 在 L₂ 支路", src: "题图", m: "并联电路中，干路电流等于两条支路电流之和。", at: [[1, "电流表 A 在干路上测总电流 $I$，电流表 $\\text{A}_2$ 在 $\\text{L}_2$ 支路上测 $I_2$"]] },
    { q: "电流表A₂的示数是0.2 A", m: "通过灯 $\\text{L}_2$ 的支路电流 $I_2=0.2\\,\\text{A}$。", at: [[2, "已知 $I_2=0.2\\,\\text{A}$"]] },
    { q: "电流表A的示数是0.5 A", m: "干路总电流 $I=0.5\\,\\text{A}$。", at: [[2, "$I=0.5\\,\\text{A}$"]] },
    { goal: true, q: "通过灯L₁的电流多大", m: "用干路电流减去 $\\text{L}_2$ 的支路电流。" }
  ],
  crux: 1,
  end: [2, "$I_1=I-I_2=0.5\\,\\text{A}-0.2\\,\\text{A}=0.3\\,\\text{A}$"],
  answer: "0.3 A",
  knowledge: [
    { name: "并联电路的电流规律", content: "在并联电路中，干路电流等于各支路电流之和，即 $I=I_1+I_2$。" }
  ],
  idea: "先看图认出 $\\text{L}_1$、$\\text{L}_2$ 是并联的，再弄清三只电流表各测哪一段电流，最后用干路电流减去支路电流 $I_2$。",
  figures: [
    {
      svg: figQ23,
      caption: "并联电路的电流分配：干路总电流 $0.5\\,\\text{A}$ 分成两支路，$I_1=0.3\\,\\text{A}$、$I_2=0.2\\,\\text{A}$",
      legend: [
        { color: "#e11d48", style: "solid", label: "$\\text{L}_1$ 支路电流 $I_1=0.3\\,\\text{A}$" },
        { color: "#2563eb", style: "solid", label: "$\\text{L}_2$ 支路电流 $I_2=0.2\\,\\text{A}$" }
      ]
    }
  ],
  steps: [
    { title: "识别电路与电流表测量对象", work: ["闭合开关 S 后，电流从电源右侧正极出发，经开关 S 和电流表 A，在右侧节点分成两条支路，分别经过 $\\text{A}_1$ 与 $\\text{L}_1$、$\\text{A}_2$ 与 $\\text{L}_2$，在左侧节点汇合回到负极。", "所以灯 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，电流表 A 在干路上测总电流 $I$，电流表 $\\text{A}_2$ 在 $\\text{L}_2$ 支路上测 $I_2$，电流表 $\\text{A}_1$ 测通过 $\\text{L}_1$ 的电流 $I_1$。"] },
    { title: "求通过灯 $\\text{L}_1$ 的电流", work: ["已知 $I_2=0.2\\,\\text{A}$，$I=0.5\\,\\text{A}$。由并联电路电流规律 $I=I_1+I_2$ 得：", "$I_1=I-I_2=0.5\\,\\text{A}-0.2\\,\\text{A}=0.3\\,\\text{A}$", "答：通过灯 $\\text{L}_1$ 的电流为 $0.3\\,\\text{A}$。"] }
  ],
  check: "两支路电流之和 $0.3\\,\\text{A}+0.2\\,\\text{A}=0.5\\,\\text{A}$，等于干路电流表 A 的示数。",
  scoring: ["参考分法（共 3 分）：判断出两灯并联并写出公式 $I_1=I-I_2$ 1 分；代入带单位的数据 1 分；得出结果 $0.3\\,\\text{A}$ 并作答 1 分。"],
  pitfalls: ["不要把 $0.5\\,\\text{A}$ 和 $0.2\\,\\text{A}$ 相加。电流表 A 在干路上测的是总电流，支路电流一定比干路电流小。"]
},

"24": {
  keys: [
    { q: "电源电压不变，R₁的阻值为30 Ω", m: "不管开关怎样通断，电源电压 $U$ 和 $R_1=30\\,\\Omega$ 都保持不变。", at: [[1, "已知 $R_1=30\\,\\Omega$"], [2, "电源电压 $U=6\\,\\text{V}$ 不变"]] },
    { q: "开关S₁闭合、开关S₂断开时，打印笔处于低温挡工作，电流表示数为0.2 A", m: "$\\text{S}_2$ 断开使 $R_2$ 支路断路，电路中只有 $R_1$ 工作，$I_1=0.2\\,\\text{A}$。", at: [[1, "电路中只有 $R_1$ 接入电路，$I_1=0.2\\,\\text{A}$"]] },
    { q: "开关S₁、S₂都闭合时，打印笔处于高温挡工作，电流表示数为0.8 A", m: "此时 $R_1$ 与 $R_2$ 并联，电流表 A 在干路上测总电流 $I=0.8\\,\\text{A}$。", at: [[2, "此时 $R_1$ 与 $R_2$ 并联，电流表测干路电流 $I=0.8\\,\\text{A}$"]] },
    { goal: true, q: "电源电压 U 和电阻 R₂ 的阻值", src: "第（1）（2）问", m: "先用低温挡算出电源电压，再用高温挡并联分流求出 $I_2$ 和 $R_2$。" }
  ],
  crux: 2,
  end: [3, "$R_2=\\dfrac{U}{I_2}=\\dfrac{6\\,\\text{V}}{0.6\\,\\text{A}}=10\\,\\Omega$"],
  answer: "（1）$6\\,\\text{V}$；（2）$10\\,\\Omega$",
  knowledge: [
    { name: "欧姆定律及其变形", content: "$I=\\dfrac{U}{R}$，求电压用 $U=IR$，求电阻用 $R=\\dfrac{U}{I}$。三个量必须对应同一段电路、同一时刻。" },
    { name: "并联电路的特点", content: "各支路两端的电压都等于电源电压（$U_1=U_2=U$），且各支路互不影响；干路电流等于各支路电流之和（$I=I_1+I_2$）。" }
  ],
  idea: "先看开关状态认清电路：低温挡只有 $R_1$ 单独工作，直接算出电源电压 $U$；高温挡 $R_1$ 与 $R_2$ 并联，通过 $R_1$ 的电流仍为 $0.2\\,\\text{A}$，从干路 $0.8\\,\\text{A}$ 中减去 $0.2\\,\\text{A}$ 就得到通过 $R_2$ 的电流，再求 $R_2$。",
  figures: [
    {
      svg: figQ24,
      caption: "高温挡（$\\text{S}_1$、$\\text{S}_2$ 都闭合）：$R_1$ 与 $R_2$ 并联，电流表测干路总电流 $0.8\\,\\text{A}$",
      legend: [
        { color: "#2563eb", style: "solid", label: "通过 $R_1$ 的电流 $I_1=0.2\\,\\text{A}$（高低温挡不变）" },
        { color: "#e11d48", style: "solid", label: "闭合 $\\text{S}_2$ 后并入的 $R_2$ 支路，$I_2=0.6\\,\\text{A}$" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：求电源电压 $U$", work: ["当开关 $\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时，$R_2$ 支路断开，电路中只有 $R_1$ 接入电路，$I_1=0.2\\,\\text{A}$。", "已知 $R_1=30\\,\\Omega$，由欧姆定律 $I=\\dfrac{U}{R}$ 变形得电源电压：", "$U=U_1=I_1R_1=0.2\\,\\text{A}\\times30\\,\\Omega=6\\,\\text{V}$"] },
    { title: "第（2）问第一步：求高温挡通过 $R_2$ 的电流 $I_2$", work: ["当开关 $\\text{S}_1$、$\\text{S}_2$ 都闭合时，此时 $R_1$ 与 $R_2$ 并联，电流表测干路电流 $I=0.8\\,\\text{A}$。", "因为并联电路各支路互不影响且电源电压 $U=6\\,\\text{V}$ 不变，所以通过 $R_1$ 的电流仍为 $I_1=0.2\\,\\text{A}$。", "由并联电路电流规律 $I=I_1+I_2$，通过 $R_2$ 的电流：", "$I_2=I-I_1=0.8\\,\\text{A}-0.2\\,\\text{A}=0.6\\,\\text{A}$"], why: "绝对不能把干路电流 $0.8\\,\\text{A}$ 直接当成通过 $R_2$ 的电流。" },
    { title: "第（2）问第二步：求电阻 $R_2$ 的阻值", work: ["并联电路各支路电压等于电源电压，即 $U_2=U=6\\,\\text{V}$。", "由欧姆定律变形得：", "$R_2=\\dfrac{U}{I_2}=\\dfrac{6\\,\\text{V}}{0.6\\,\\text{A}}=10\\,\\Omega$", "答：（1）电源电压 $U$ 为 $6\\,\\text{V}$；（2）电阻 $R_2$ 的阻值为 $10\\,\\Omega$。"] }
  ],
  check: "验算并联总电阻：$R_{\\text{总}}=\\dfrac{U}{I}=\\dfrac{6\\,\\text{V}}{0.8\\,\\text{A}}=7.5\\,\\Omega$；用 $R_1=30\\,\\Omega$ 与 $R_2=10\\,\\Omega$ 并联算得 $\\dfrac{30\\,\\Omega\\times10\\,\\Omega}{30\\,\\Omega+10\\,\\Omega}=7.5\\,\\Omega$，完全吻合。",
  scoring: ["参考分法（共 8 分）：第（1）问判断电路并写公式 $U=I_1R_1$ 2 分、代入算出 $6\\,\\text{V}$ 1 分；第（2）问判断并联并写出 $I_1$ 不变 1 分、算出 $I_2=0.6\\,\\text{A}$ 2 分、写出 $R_2=\\dfrac{U}{I_2}$ 并算出 $10\\,\\Omega$ 与作答 2 分。"],
  pitfalls: ["高温挡时电流表在干路上，示数 $0.8\\,\\text{A}$ 是 $R_1$ 和 $R_2$ 的电流之和，直接用 $\\dfrac{6\\,\\text{V}}{0.8\\,\\text{A}}=7.5\\,\\Omega$ 算出的是并联总电阻，不是 $R_2$。"]
},

"25": {
  keys: [
    { q: "放置石棉网的铁圈位置和悬挂温度计的铁夹位置", m: "组装加热实验装置必须自下而上，先按酒精灯外焰定铁圈高度，再定上面的铁夹。", at: [[1, "组装实验装置要按自下而上的顺序"]] },
    { q: "图乙温度计分度值 1℃，液柱在 90℃ 上第 6 格", src: "题图乙", m: "刻度越往上越大（零上），95℃ 以上第 1 格就是 96℃。", at: [[2, "液柱上表面在 $90\\,^\\circ\\text{C}$ 以上第 6 小格"]] },
    { q: "第 9～14 min 水沸腾，温度依次为 98、95、98、98、98、98℃", src: "题干表格", m: "水沸腾后温度应一直稳定在沸点 98℃，唯独第 10 min 的 95℃ 偏离了。", at: [[3, "第 10 min 的数据 $95\\,^\\circ\\text{C}$ 是错误的"]] },
    { q: "实验装置是相同的，但将水加热到沸腾所用的时间却不同", m: "图丙中 a、b 初温和沸点相同，加热装置相同，b 用时更长说明 b 组水吸收的热量更多，可能是水的质量更大。", at: [[4, "图丙中 a、b 两条线的初温和沸点相同"]] }
  ],
  crux: 3,
  answer: "（1）铁圈；（2）96；（3）95；水沸腾时持续吸热，温度保持不变；（4）水的质量不同",
  knowledge: [
    { name: "水沸腾的特点", content: "水沸腾时不断吸收热量，但温度保持在沸点不变（1 标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$，气压越低沸点越低）。" },
    { name: "加热实验装置的组装顺序", content: "按**自下而上**顺序组装：先放酒精灯，按外焰高度固定铁圈和石棉网，再放烧杯并调节铁夹固定温度计。" }
  ],
  idea: "按四小问依次解决：先按自下而上确定组装顺序；再读温度计的零上刻度；然后用“沸腾时温度不变”挑出表格里格格不入的数据；最后看图丙起点相同、到达沸腾时间不同的原因。",
  steps: [
    { title: "第（1）问：先调整固定铁圈", work: ["组装实验装置要按自下而上的顺序：先放好酒精灯，根据酒精灯外焰的高度调整固定放置石棉网的**铁圈**，再放上烧杯，最后调整固定悬挂温度计的铁夹，使温度计玻璃泡浸没在水中且不碰烧杯底和壁。"], why: "如果先固定上面的铁夹，下面按外焰调好铁圈后，温度计位置往往还要重新调。" },
    { title: "第（2）问：读温度计示数", work: ["图乙温度计下端标 90、上端标 100，刻度向上增大为零上，中间分 10 小格，分度值为 $1\\,^\\circ\\text{C}$。", "液柱上表面在 $90\\,^\\circ\\text{C}$ 以上第 6 小格（即 $95\\,^\\circ\\text{C}$ 较长刻度线之上第 1 小格），此时水的温度是 **96** ℃。"] },
    { title: "第（3）问：找表格错误数据及依据", work: ["表中从第 9 min 开始出现“水沸腾”现象，第 9、11、12、13、14 min 的温度都是 $98\\,^\\circ\\text{C}$，说明此时水的沸点为 $98\\,^\\circ\\text{C}$。", "唯独第 10 min 记成了 $95\\,^\\circ\\text{C}$，因此第 10 min 的数据 $95\\,^\\circ\\text{C}$ 是错误的。", "判断依据：**水沸腾时持续吸热，温度保持不变**。"] },
    { title: "第（4）问：分析图丙 a、b 加热时间不同的原因", work: ["图丙中 a、b 两条线的初温和沸点相同，且两组选用的实验装置相同（相同时间供热大致相同），但 b 达到沸腾用时 $t_2$ 大于 a 用时 $t_1$。", "升高相同温度时 b 需要吸收更多热量，由 $Q_{\\text{吸}}=cm\\Delta t$ 可知，原因可能是**水的质量不同**（b 组水的质量比 a 组大）。"], why: "如果实验装置相同但火焰大小调节不同，也可能导致加热时间不同，但最常见且最稳妥的答案是“水的质量不同”。" }
  ],
  pitfalls: ["第（3）问写依据时要写完整：“水沸腾时持续吸热，温度保持不变”，不要漏写“持续吸热”。", "第（4）问不要答“水的初温不同”，图丙中 a、b 两条图线的纵轴起点完全重合，说明初温相同。"]
},

"26": {
  keys: [
    { q: "燃料的质量都是10 g，烧杯内的液体质量和初温也相同", m: "为后续用控制变量法对比提供了“燃料质量、液体质量、液体初温均相同”的前提。", at: [[1, "比较不同液体的比热容，要控制燃料种类相同、只改变液体种类"], [3, "比较不同燃料的热值，要控制被加热的液体种类相同、只改变燃料种类"]] },
    { q: "甲（燃料1+液体a）、乙（燃料2+液体a）、丙（燃料1+液体b）", src: "题图甲乙丙", m: "甲丙燃料相同、液体不同（比比热容）；甲乙液体相同、燃料不同（比热值）。", at: [[1, "选甲、丙两图"], [3, "选甲、乙两图"]] },
    { q: "图丁中 0～10 min 液体 a 升至 80℃、液体 b 升至 40℃", src: "题图丁", m: "相同时间 a 升温更快；升高到 80℃ 时 b 用 20 min、a 用 10 min，b 吸热更多、比热容更大。", at: [[2, "横轴 $10\\,\\text{min}$ 处，液体 a 升到了 $80\\,^\\circ\\text{C}$，液体 b 只升到了 $40\\,^\\circ\\text{C}$"]] }
  ],
  crux: 1,
  answer: "（1）甲、丙；（2）①加热时间；②a；b；（3）甲、乙；温度计升高的示数",
  knowledge: [
    { name: "控制变量法与转换法", content: "研究比热容时，控制燃料、液体质量和初温相同，只换不同液体，用加热时间长短反映吸热多少；研究热值时，控制液体种类、质量和初温相同，只换不同燃料（等质量完全燃烧），用温度计升高的示数反映燃料放热多少。" }
  ],
  idea: "抓住两个对比实验各自控制什么、改变什么：比液体（比热容）就让液体不同、燃料相同；比燃料（热值）就让燃料不同、液体相同。",
  figures: [
    {
      svg: figQ26,
      caption: "图丁对比：加热 10 min 时 a 升温 80℃ 比 b 的 40℃ 快；同升至 80℃ 时 b 用 20 min，吸热更多",
      legend: [
        { color: "#e11d48", style: "solid", label: "液体 a（升温快，比热容小）" },
        { color: "#2563eb", style: "solid", label: "液体 b（升温慢，比热容大）" },
        { color: "#64748b", style: "dash", label: "相同时间（10 min）与相同温升（80℃）对比线" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：选择比较比热容的装置", work: ["比较不同液体的比热容，要控制燃料种类相同、只改变液体种类。", "图甲是燃料 1 加热液体 a，图丙是燃料 1 加热液体 b，燃料相同而液体不同，所以选甲、丙两图。"] },
    { title: "第（2）问：分析液体吸热能力与图丁", work: ["① 甲、丙使用相同装置和相同燃料 1，相同时间内燃料放出的热量相同，因此实验中通过**加热时间**来反映液体吸收热量的多少（转换法）。", "② 看图丁横轴 $10\\,\\text{min}$ 处，液体 a 升到了 $80\\,^\\circ\\text{C}$，液体 b 只升到了 $40\\,^\\circ\\text{C}$，所以在开始时 **a** 液体的温度升高得快。", "同样升高 $80\\,^\\circ\\text{C}$（从 $0\\,^\\circ\\text{C}$ 升到 $80\\,^\\circ\\text{C}$），液体 a 需要加热 $10\\,\\text{min}$，液体 b 需要加热 $20\\,\\text{min}$，说明质量相同的两种液体升高相同温度时 b 吸收的热量更多，吸热能力更强，因此 **b** 液体的比热容较大。"] },
    { title: "第（3）问：选择比较热值的装置与观察量", work: ["比较不同燃料的热值，要控制被加热的液体种类相同、只改变燃料种类。", "图甲是燃料 1 加热液体 a，图乙是燃料 2 加热液体 a，所以选甲、乙两图。", "让质量都是 $10\\,\\text{g}$ 的燃料 1 和燃料 2 完全燃烧，放出的热量被同种等质量液体 a 吸收，放热越多液体温度升高得越多，因此通过观察**温度计升高的示数**来比较燃料燃烧放出热量的多少。"], why: "不同燃料燃烧快慢可能不同，不能用燃烧时间长短来比热值，必须等质量燃料全部烧完后比较液体升高的温度。" }
  ],
  pitfalls: ["最容易混的两个空：比**比热容**用“加热时间”反映吸热多少，比**热值**用“温度计升高的示数”反映燃料完全燃烧放热多少，千万不要写反。"]
},

"27": {
  keys: [
    { q: "电压恒为3 V的电源", m: "电压表最大只需测 3 V 以内的电压，应选 0～3 V 小量程（接“3”接线柱）。", at: [[1, "电源电压恒为 $3\\,\\text{V}$"]] },
    { q: "左下端 A 已连到定值电阻右端", src: "题图（b）", m: "变阻器已接下端 A，需再接上端 C 满足“一上一下”，接入的是 AP 段，滑片滑到最右端 B 时阻值最大。", at: [[1, "变阻器左下接线柱 A 已与定值电阻右端相连"], [2, "变阻器接入的是滑片 P 左侧的 AP 段电阻丝"]] },
    { q: "使电压表示数为2 V", m: "实验要控制定值电阻两端的电压始终为 2 V 不变。", at: [[3, "要让电压表示数从 $2.4\\,\\text{V}$ 降回 $2\\,\\text{V}$"]] },
    { q: "拆下5 Ω的电阻，换成阻值为10 Ω的电阻", m: "串联电路中定值电阻变大，分得的电压变大（高于 2 V），要把变阻器阻值调大来多分电压。", at: [[3, "把 $5\\,\\Omega$ 换成 $10\\,\\Omega$ 后，定值电阻阻值变大"]] },
    { q: "三组数据：5 Ω 对应 0.40 A，10 Ω 对应 0.20 A，20 Ω 对应 0.10 A", src: "题干表格", m: "每组电阻与电流的乘积都是 2.0 V，电压一定时电流与电阻成反比。", at: [[4, "$5\\,\\Omega\\times0.40\\,\\text{A}=10\\,\\Omega\\times0.20\\,\\text{A}=20\\,\\Omega\\times0.10\\,\\text{A}=2.0\\,\\text{V}$"]] }
  ],
  crux: 3,
  answer: "（1）将定值电阻右端（或变阻器 A 端）连接至电压表“3”接线柱，将电流表“−”接线柱连接至滑动变阻器上端接线柱 C；（2）断开；右；（3）2.4；右；（4）当导体两端电压一定时，通过导体的电流与导体的电阻成反比",
  knowledge: [
    { name: "探究电流与电阻关系的控制变量法", content: "换用不同阻值的定值电阻时，必须调节滑动变阻器使定值电阻两端的**电压保持不变**；定值电阻换大后，为保持定值电阻两端的电压不变，滑动变阻器接入阻值也要相应调大（口诀：换大调大）。" },
    { name: "串联分压规律", content: "在串联电路中，电阻越大的导体分得的电压越多，电源总电压等于各串联部分电压之和。" }
  ],
  idea: "先对照电路图（a）补全图（b）空着的两根线；再按实验安全规范确定开关状态和滑片初始位置；第（3）问读出图（c）电压后用串联分压判断滑片移动方向；最后计算表格中每组 $IR$ 的乘积得出结论。",
  figures: [
    {
      svg: figQ27,
      caption: "图（b）实物连线补全：黑线是原图已有的 5 根导线，红线是要补画的两根导线",
      legend: [
        { color: "#e11d48", style: "solid", label: "①定值电阻右端接电压表“3”；②电流表“−”接变阻器上端 C" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：补全实物电路连接", work: ["对照图（a），电压表要并联在定值电阻两端，滑动变阻器要按“一上一下”串联在电流表与定值电阻之间。", "电源电压恒为 $3\\,\\text{V}$（且实验控制定值电阻两端电压为 $2\\,\\text{V}$），所以电压表选 $0\\sim3\\,\\text{V}$ 量程。图中电压表“−”已接定值电阻左端，用线①将定值电阻右端（或变阻器 A 端）接到电压表“3”接线柱，保证电流从正接线柱流入。", "图中变阻器左下接线柱 A 已与定值电阻右端相连，电池正极已接电流表“0.6”接线柱，用线②将电流表“−”接线柱接到变阻器上端接线柱 C。"] },
    { title: "第（2）问：开关状态与滑片初始位置", work: ["为防止连接过程中误接造成短路烧坏器材，连接电路时开关应处于**断开**状态。", "由图（b）知变阻器接入的是滑片 P 左侧的 AP 段电阻丝，闭合开关前应使接入电阻最大，所以滑片应滑到最**右**端（远离 A 端）。"] },
    { title: "第（3）问：电压表读数与滑片调节方向", work: ["图（c）电压表接“−”和“3”，量程 $0\\sim3\\,\\text{V}$，分度值 $0.1\\,\\text{V}$，指针指在 $2\\,\\text{V}$ 右侧第 4 小格，示数为 $2\\,\\text{V}+4\\times0.1\\,\\text{V}=2.4\\,\\text{V}$。", "把 $5\\,\\Omega$ 换成 $10\\,\\Omega$ 后，定值电阻阻值变大，在串联电路中分得的电压变大（升到了 $2.4\\,\\text{V}$）。", "要让电压表示数从 $2.4\\,\\text{V}$ 降回 $2\\,\\text{V}$，需要让滑动变阻器分担更多电压，也就是增大变阻器接入的电阻，应使 AP 段电阻丝变长，因此将滑片向**右**端移动。"], why: "接 $5\\,\\Omega$ 电阻时电流 $0.40\\,\\text{A}$，变阻器分压 $3\\,\\text{V}-2\\,\\text{V}=1\\,\\text{V}$，阻值 $R_{\\text{P}}=\\dfrac{1\\,\\text{V}}{0.40\\,\\text{A}}=2.5\\,\\Omega$；直接换成 $10\\,\\Omega$ 后，定值电阻两端电压 $U'=3\\,\\text{V}\\times\\dfrac{10\\,\\Omega}{10\\,\\Omega+2.5\\,\\Omega}=2.4\\,\\text{V}$，与图（c）读数完全吻合。" },
    { title: "第（4）问：由实验数据归纳结论", work: ["计算表中三组电阻与电流的乘积：", "$5\\,\\Omega\\times0.40\\,\\text{A}=10\\,\\Omega\\times0.20\\,\\text{A}=20\\,\\Omega\\times0.10\\,\\text{A}=2.0\\,\\text{V}$", "电阻变为原来的 2 倍、4 倍时，电流变为原来的 $\\dfrac{1}{2}$、$\\dfrac{1}{4}$，电阻与电流的乘积始终为定值 $2.0\\,\\text{V}$，故结论为：**当导体两端电压一定时，通过导体的电流与导体的电阻成反比**。"] }
  ],
  scoring: ["参考分法（共 10 分）：第（1）问两根导线每根 1 分（共 2 分）；第（2）问每空 1 分（共 2 分）；第（3）问每空 2 分（共 4 分）；第（4）问写出前提“电压一定”和“电流与电阻成反比” 2 分。"],
  pitfalls: ["第（4）问结论一定要写前提“当导体两端电压一定时”，且必须把“电流”放在前面说“电流与电阻成反比”，不能写成“电阻与电流成反比”（电阻是导体本身的性质，不随电流变化）。", "第（1）问电压表不要接到“15”接线柱，因为电源电压只有 3 V，接大量程读数不精确。"],
  summary: "探究电流与电阻关系记住三句话：一上一下接变阻器，开关闭合前滑片阻值最大，换大电阻滑片往阻值变大处调。"
}

} };
})();
