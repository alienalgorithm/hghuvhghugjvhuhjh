/* 2023年11月济南市槐荫区九年级上学期期中物理真题卷 · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb", GRAY = "#64748b";
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 0.9; return `<path d="M0,0 L${(-11 * s).toFixed(1)},${(-4.5 * s).toFixed(1)} L${(-11 * s).toFixed(1)},${(4.5 * s).toFixed(1)} z" fill="${c || INK}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const bat = (cx, cy, leftPos) => leftPos
  ? `<line x1="${cx - 6}" y1="${cy - 15}" x2="${cx - 6}" y2="${cy + 15}" stroke="${INK}" stroke-width="1.8"/><line x1="${cx + 6}" y1="${cy - 8}" x2="${cx + 6}" y2="${cy + 8}" stroke="${INK}" stroke-width="4.2"/>${tx(cx - 16, cy - 12, "+", INK, 14, "middle")}${tx(cx + 16, cy - 12, "−", INK, 14, "middle")}`
  : `<line x1="${cx - 6}" y1="${cy - 8}" x2="${cx - 6}" y2="${cy + 8}" stroke="${INK}" stroke-width="4.2"/><line x1="${cx + 6}" y1="${cy - 15}" x2="${cx + 6}" y2="${cy + 15}" stroke="${INK}" stroke-width="1.8"/>${tx(cx - 16, cy - 12, "−", INK, 14, "middle")}${tx(cx + 16, cy - 12, "+", INK, 14, "middle")}`;
const bulb = (cx, cy, r, c) => { const R = r || 14, d = (R * 0.707).toFixed(1), st = c || INK; return `<g stroke="${st}" stroke-width="1.8" fill="none"><circle cx="${cx}" cy="${cy}" r="${R}"/><path d="M${cx - d},${cy - d} L${cx + +d},${cy + +d} M${cx + +d},${cy - d} L${cx - d},${cy + +d}"/></g>`; };
const res = (cx, cy, w, h, c) => `<rect x="${cx - (w || 54) / 2}" y="${cy - (h || 18) / 2}" width="${w || 54}" height="${h || 18}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>`;
const meterC = (cx, cy, ch, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r || 15}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>${tx(cx, cy + 5.5, ch, c || INK, 16, "middle")}`;
const swH = (x1, y, len, closed, c) => { const st = c || INK, L = len || 32; return closed ? `<line x1="${x1}" y1="${y}" x2="${x1 + L}" y2="${y}" stroke="${st}" stroke-width="2"/>${dot(x1, y, 2.8, st)}${dot(x1 + L, y, 2.8, st)}` : `<line x1="${x1}" y1="${y}" x2="${x1 + L - 3}" y2="${y - 14}" stroke="${st}" stroke-width="2" stroke-linecap="round"/>${dot(x1, y, 2.8, st)}${dot(x1 + L, y, 2.8, st)}`; };
const swV = (x, y1, len, closed, c) => { const st = c || INK, L = len || 30; return closed ? `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y1 + L}" stroke="${st}" stroke-width="2"/>${dot(x, y1, 2.8, st)}${dot(x, y1 + L, 2.8, st)}` : `<line x1="${x}" y1="${y1}" x2="${x + 13}" y2="${y1 + L - 3}" stroke="${st}" stroke-width="2" stroke-linecap="round"/>${dot(x, y1, 2.8, st)}${dot(x, y1 + L, 2.8, st)}`; };

/* 7 题：选项 C 的短路等效电路图（电源右正左负，导线跨接在灯泡两端） */
const figQ7 = svg(400, 206,
  `<g ${W}><path d="M194,168 H68 V96 H112 M144,96 H262 M290,96 H332 V168 H206"/></g>`
  + bat(200, 168, false)
  + swH(112, 96, 32, true)
  + bulb(276, 96, 14)
  + `<path d="M332,96 V40 H220 V96" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
  + head(270, 40, 180, RED)
  + head(332, 134, -90, RED)
  + head(184, 96, 180, RED)
  + dot(220, 96, 3.6, RED) + dot(332, 96, 3.6, RED)
  + tx(128, 120, "S", INK, 15, "middle")
  + tx(276, 130, "L", INK, 15, "middle")
  + tx(276, 26, "导线直接绕过灯泡 L", RED, 14, "middle")
);

/* 9 题：两灯并联，电流表只与 L₁ 串联（电源左负右正，与原图一致） */
const figQ9 = svg(420, 228,
  `<g ${W}><path d="M134,42 H58 V184 H188 M216,184 H348 V42 H286 M146,42 H254 M58,114 H134 M162,114 H248 M278,114 H348"/></g>`
  + bat(140, 42, false)
  + swH(254, 42, 32, true)
  + bulb(148, 114, 14)
  + meterC(263, 114, "A", 15)
  + bulb(202, 184, 14)
  + dot(58, 114) + dot(348, 114)
  + head(312, 114, 180, RED) + head(206, 114, 180, RED) + head(96, 114, 180, RED)
  + head(286, 184, 180, BLUE) + head(120, 184, 180, BLUE)
  + tx(270, 26, "S", INK, 15, "middle")
  + tx(148, 146, "L₁", INK, 15, "middle")
  + tx(202, 216, "L₂", INK, 15, "middle")
  + tx(284, 102, "+", INK, 13, "middle") + tx(242, 102, "−", INK, 13, "middle")
  + tx(358, 119, "分流点", INK, 13)
);

/* 10 题图1：S₁、S₂ 都闭合时，L₂ 被短路，电压表测电源电压（电源左负右正，与原图一致） */
const figQ10a = svg(380, 218,
  `<g ${W}><path d="M184,36 H56 V168 H111 M196,36 H324 V96 H270 M56,96 H112 M140,96 H242 M141,168 H190"/></g>`
  + bat(190, 36, false)
  + bulb(126, 96, 14)
  + bulb(256, 96, 14)
  + meterC(126, 168, "V", 15, BLUE)
  + `<path d="M324,96 V168 H190 V96" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
  + swV(190, 125, 24, true, RED)
  + swH(242, 168, 30, true, RED)
  + head(324, 136, 90, RED) + head(296, 168, 180, RED) + head(190, 105, -90, RED)
  + dot(56, 96) + dot(190, 96, 3.6, RED) + dot(324, 96, 3.6, RED) + dot(190, 168, 3.6, RED)
  + tx(126, 74, "L₁", INK, 15, "middle")
  + tx(256, 74, "L₂", INK, 15, "middle")
  + tx(170, 141, "S₁", RED, 14, "middle")
  + tx(257, 192, "S₂", RED, 14, "middle")
  + tx(256, 132, "L₂ 被短路", RED, 13, "middle")
  + it(126, 206, 'U<tspan font-style="normal"> = 8.5V</tspan>', BLUE, 15, "middle")
);

/* 10 题图2：S₁ 闭合、S₂ 断开时，L₁ 与 L₂ 串联，电压表测 L₁ 两端电压 */
const figQ10b = svg(380, 218,
  `<g ${W}><path d="M184,36 H56 V96 H112 M196,36 H324 V168 H272 M140,96 H242 M270,96 H324 M190,168 H242"/></g>`
  + bat(190, 36, false)
  + bulb(126, 96, 14)
  + bulb(256, 96, 14)
  + `<path d="M56,96 V168 H111 M141,168 H190 V96" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
  + meterC(126, 168, "V", 15, BLUE)
  + swV(190, 125, 24, true, BLUE)
  + swH(242, 168, 30, false)
  + head(298, 96, 180, RED) + head(216, 96, 180, RED) + head(84, 96, 180, RED)
  + dot(56, 96, 3.6, BLUE) + dot(190, 96, 3.6, BLUE) + dot(324, 96) + dot(190, 168)
  + tx(126, 74, "L₁", INK, 15, "middle")
  + tx(256, 74, "L₂", INK, 15, "middle")
  + tx(170, 141, "S₁", BLUE, 14, "middle")
  + tx(257, 192, "S₂", INK, 14, "middle")
  + it(126, 206, 'U<tspan font-size="11" dy="4" font-style="normal">1</tspan><tspan dy="-4" font-style="normal"> = 3V</tspan>', BLUE, 15, "middle")
  + it(256, 130, 'U<tspan font-size="11" dy="4" font-style="normal">2</tspan><tspan dy="-4" font-style="normal"> = 5.5V</tspan>', RED, 15, "middle")
);

/* 14 题：湿敏电阻 R 与定值电阻 R₁ 串联，电压表测 R 两端电压（电源左负右正，与原图一致） */
const figQ14 = svg(400, 228,
  `<g ${W}><path d="M112,38 H56 V140 H102 M156,140 H228 M282,140 H336 V110 M336,80 V38 H238 M144,38 H226"/></g>`
  + bat(232, 38, false)
  + swH(112, 38, 32, true)
  + meterC(336, 95, "A", 15)
  + res(129, 140, 54, 18)
  + `<line x1="112" y1="156" x2="150" y2="122" stroke="${INK}" stroke-width="1.8"/>` + head(152, 120, -42, INK, 0.75)
  + res(255, 140, 54, 18)
  + `<path d="M78,140 V196 H114 M144,196 H184 V140" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
  + meterC(129, 196, "V", 15, BLUE)
  + head(290, 38, 0, RED) + head(336, 126, 90, RED) + head(206, 140, 180, RED)
  + dot(78, 140, 3.6, BLUE) + dot(184, 140, 3.6, BLUE)
  + tx(128, 60, "S", INK, 15, "middle")
  + it(129, 114, 'R<tspan font-style="normal">（湿敏）</tspan>', INK, 14, "middle")
  + it(255, 118, 'R<tspan font-size="11" dy="4" font-style="normal">1</tspan>', INK, 15, "middle")
  + it(200, 201, '<tspan font-style="normal">测 </tspan>U<tspan font-size="11" dy="4" font-style="italic">R</tspan>', BLUE, 15)
);

/* 19 题：电位器接入 b、c 时，顺时针转动旋钮接入电阻丝变短 */
const figQ19 = svg(380, 238,
  `<circle cx="190" cy="112" r="70" fill="none" stroke="${INK}" stroke-width="1.6"/>`
  + `<path d="M157.5,144.5 A46,46 0 0 1 160.4,76.8" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`
  + `<path d="M160.4,76.8 A46,46 0 1 1 222.5,144.5" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`
  + `<g ${W}><path d="M157.5,148 V204"/></g>`
  + `<path d="M160.4,76.8 L190,112 V204 M222.5,148 V204" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>`
  + `<circle cx="190" cy="112" r="6" fill="${RED}"/>`
  + dot(157.5, 204, 3.4, INK) + dot(190, 204, 3.6, RED) + dot(222.5, 204, 3.6, RED)
  + `<path d="M155,62 A60,60 0 0 1 214,56" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round"/>`
  + head(218, 58, 22, BLUE, 0.85)
  + `<line x1="236" y1="112" x2="274" y2="112" stroke="${INK}" stroke-width="1.2"/>`
  + `<line x1="156" y1="75" x2="110" y2="62" stroke="${INK}" stroke-width="1.2"/>`
  + tx(190, 28, "顺时针转动（接入段变短）", BLUE, 14, "middle")
  + tx(104, 66, "滑片", INK, 14, "end")
  + tx(280, 117, "弧形电阻丝", INK, 14)
  + tx(157.5, 224, "a", INK, 15, "middle")
  + tx(190, 224, "b", RED, 15, "middle")
  + tx(222.5, 224, "c", RED, 15, "middle")
);

/* 20 题：作图题标准答案（照明灯与换气扇并联，各支路串联独立开关） */
const figQ20 = svg(380, 226,
  `<g ${W}><path d="M152,190 H60 V48 H126 M154,48 H222 M256,48 H320 V190 H228 M60,118 H125 M155,118 H222 M256,118 H320"/></g>`
  + `<circle cx="157" cy="190" r="4.5" fill="none" stroke="${INK}" stroke-width="1.8"/><circle cx="223" cy="190" r="4.5" fill="none" stroke="${INK}" stroke-width="1.8"/>`
  + bulb(140, 48, 14)
  + meterC(140, 118, "M", 15)
  + swH(222, 48, 34, false)
  + swH(222, 118, 34, false)
  + dot(60, 118) + dot(320, 118)
  + tx(140, 26, "L", INK, 15, "middle")
  + tx(239, 72, "S₁", INK, 15, "middle")
  + tx(239, 142, "S₂", INK, 15, "middle")
  + tx(190, 196, "220V", INK, 15, "middle")
);

/* 21 题：作图题标准答案（光控开关 S₁、声控开关 S₂ 与灯泡串联） */
const figQ21 = svg(380, 184,
  `<g ${W}><path d="M152,148 H56 V60 H94 M128,60 H168 M202,60 H248 M276,60 H324 V148 H228"/></g>`
  + `<circle cx="157" cy="148" r="4.5" fill="none" stroke="${INK}" stroke-width="1.8"/><circle cx="223" cy="148" r="4.5" fill="none" stroke="${INK}" stroke-width="1.8"/>`
  + swH(94, 60, 34, false)
  + swH(168, 60, 34, false)
  + bulb(262, 60, 14)
  + tx(111, 34, "S₁", INK, 15, "middle")
  + tx(185, 34, "S₂", INK, 15, "middle")
  + tx(262, 34, "L", INK, 15, "middle")
  + tx(190, 154, "220V", INK, 15, "middle")
);

/* 23 题：串联电路标注图（电源左正右负，与原图一致） */
const figQ23 = svg(400, 224,
  `<g ${W}><path d="M120,42 H56 V126 H102 M156,126 H226 M280,126 H344 V42 H309 M132,42 H194 M226,42 H279"/></g>`
  + bat(126, 42, true)
  + swH(194, 42, 32, true)
  + meterC(294, 42, "A", 15)
  + res(129, 126, 54, 18)
  + res(253, 126, 54, 18)
  + `<path d="M82,126 V184 H114 M144,184 H176 V126" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
  + meterC(129, 184, "V", 15, BLUE)
  + head(56, 86, 90, RED) + head(202, 126, 0, RED) + head(344, 86, -90, RED)
  + dot(82, 126, 3.6, BLUE) + dot(176, 126, 3.6, BLUE)
  + tx(210, 26, "S", INK, 15, "middle")
  + tx(294, 18, "0.2A", RED, 14, "middle")
  + it(129, 108, 'R<tspan font-size="11" dy="4" font-style="normal">1</tspan>', INK, 15, "middle")
  + it(253, 108, 'R<tspan font-size="11" dy="4" font-style="normal">2</tspan><tspan dy="-4" font-style="normal"> = 20Ω</tspan>', INK, 15, "middle")
  + it(129, 216, 'U<tspan font-size="11" dy="4" font-style="normal">1</tspan><tspan dy="-4" font-style="normal"> = 2V</tspan>', BLUE, 15, "middle")
  + it(253, 156, 'I<tspan font-style="normal"> = 0.2A</tspan>', RED, 14, "middle")
);

/* 24 题：S、S₁ 都闭合时的并联电路分流图（电源左正右负，与原图一致） */
const figQ24 = svg(420, 232,
  `<g ${W}><path d="M142,38 H78 V65 M78,95 V194 H136 M190,194 H264 M296,194 H362 V38 H288 M154,38 H256 M78,128 H200 M254,128 H362"/></g>`
  + bat(148, 38, true)
  + swH(256, 38, 32, true)
  + meterC(78, 80, "A", 15)
  + res(227, 128, 54, 18)
  + res(163, 194, 54, 18)
  + swH(264, 194, 32, true)
  + dot(78, 128) + dot(362, 128)
  + head(144, 128, 0, RED) + head(232, 194, 0, BLUE)
  + tx(272, 22, "S", INK, 15, "middle")
  + tx(280, 178, "S₁", INK, 15, "middle")
  + tx(54, 85, "0.5A", INK, 14, "end")
  + it(227, 110, 'R<tspan font-size="11" dy="4" font-style="normal">1</tspan><tspan dy="-4" font-style="normal"> = 30Ω</tspan>', INK, 15, "middle")
  + it(138, 114, 'I<tspan font-size="11" dy="4" font-style="normal">1</tspan><tspan dy="-4" font-style="normal"> = 0.2A</tspan>', RED, 14, "middle")
  + it(163, 222, 'R<tspan font-size="11" dy="4" font-style="normal">2</tspan>', INK, 15, "middle")
  + it(236, 222, 'I<tspan font-size="11" dy="4" font-style="normal">2</tspan><tspan dy="-4" font-style="normal"> = 0.3A</tspan>', BLUE, 14, "middle")
);

/* 26 题：沙子与水温度—时间图像读点对比图（严格按表数据坐标绘制） */
const x26 = (t) => (62 + t * 55).toFixed(1), y26 = (T) => (206 - T * 2.8).toFixed(1);
const figQ26 = svg(444, 244,
  `<g ${W}><path d="M62,206 V26 M62,206 H368"/><path d="M${x26(0)},${y26(12)} L${x26(5)},${y26(52)} M${x26(0)},${y26(12)} L${x26(5)},${y26(22)}" stroke-width="2.2"/></g>`
  + head(62, 20, -90, INK) + head(374, 206, 0, INK)
  + `<path d="M62,${y26(52)} H${x26(5)} V206" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  + `<path d="M62,${y26(22)} H${x26(5)} M${x26(1.25)},${y26(22)} V206" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4"/>`
  + dot(x26(5), y26(52), 4.2, RED) + dot(x26(5), y26(22), 4.2, BLUE) + dot(x26(1.25), y26(22), 4.2, BLUE)
  + `<g stroke="${INK}" stroke-width="1.2">${[1, 2, 3, 4, 5].map((t) => `<line x1="${x26(t)}" y1="202" x2="${x26(t)}" y2="206"/>`).join("")}</g>`
  + tx(54, 177, "12", INK, 13, "end")
  + tx(54, 149, "22", BLUE, 13, "end")
  + tx(54, 65, "52", RED, 13, "end")
  + tx(52, 222, "0", INK, 13, "end")
  + tx(x26(1.25), 224, "1.25", BLUE, 13, "middle")
  + [2, 3, 4].map((t) => tx(x26(t), 224, t, INK, 13, "middle")).join("")
  + tx(x26(5), 224, "5", RED, 13, "middle")
  + tx(72, 28, "温度/℃", INK, 14)
  + tx(380, 211, "时间/min", INK, 14)
  + tx(347, 65, "沙子", INK, 14)
  + tx(347, 149, "水", INK, 14)
  + tx(296, 52, "(5, 52)", RED, 13, "middle")
);

/* 27 题：测小灯泡正常发光电阻的实物电路补连图（与原图器材位置、极性、量程完全一致） */
const figQ27 = svg(460, 332,
  /* 电源（左上：左负右正） */
  `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">`
  + `<rect x="74" y="42" width="132" height="24" rx="2" fill="#e5e7eb"/>`
  + `<rect x="96" y="34" width="42" height="18" rx="3" fill="#fff"/>`
  + `<rect x="140" y="34" width="42" height="18" rx="3" fill="#fff"/>`
  + `<rect x="182" y="38" width="5" height="10" fill="#9ca3af"/>`
  + `</g>${tx(82, 30, "−", INK, 15, "middle")}${tx(198, 30, "+", INK, 15, "middle")}`
  /* 滑动变阻器（右上：已接左上和右下） */
  + `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">`
  + `<rect x="292" y="42" width="108" height="24" rx="3" fill="#9ca3af"/>`
  + `<path d="${Array.from({ length: 13 }, (_, i) => `M${302 + i * 7.5},43 V65`).join(" ")}" stroke="#374151" stroke-width="1.1"/>`
  + `<rect x="284" y="36" width="8" height="42" fill="#e5e7eb"/><rect x="400" y="36" width="8" height="42" fill="#e5e7eb"/>`
  + `<rect x="278" y="24" width="136" height="6" fill="#fff"/>`
  + `<rect x="336" y="18" width="22" height="16" rx="2" fill="#d1d5db"/><path d="M347,34 V42"/>`
  + `</g>`
  /* 开关（中左） */
  + `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">`
  + `<rect x="30" y="136" width="76" height="18" rx="2" fill="#e5e7eb"/>`
  + `<line x1="44" y1="144" x2="86" y2="124" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`
  + `</g>`
  /* 小灯泡（左下） */
  + `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">`
  + `<rect x="28" y="244" width="78" height="18" rx="2" fill="#e5e7eb"/>`
  + `<rect x="59" y="234" width="16" height="10" fill="#d1d5db"/>`
  + `<circle cx="67" cy="220" r="14" fill="#fff"/>`
  + `<path d="M62,233 L64,218 Q67,213 70,218 L72,233" fill="none" stroke-width="1.2"/>`
  + `</g>`
  /* 电压表 V（中下：标签在接线柱上方，确保绝不压字） */
  + `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">`
  + `<rect x="150" y="206" width="96" height="86" rx="4" fill="#f3f4f6"/>`
  + `<rect x="158" y="213" width="80" height="42" fill="#fff" stroke-width="1.2"/>`
  + `<path d="M168,230 Q198,215 228,230 M198,236 L184,220" fill="none" stroke-width="1.3"/>`
  + `<rect x="150" y="258" width="96" height="34" fill="#e5e7eb"/>`
  + `</g>`
  + tx(198, 252, "V", INK, 14, "middle")
  + tx(168, 270, "−", INK, 12, "middle") + tx(198, 270, "3", INK, 12, "middle") + tx(228, 270, "15", INK, 12, "middle")
  /* 电流表 A（中右：标签在接线柱上方，确保绝不压字） */
  + `<g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">`
  + `<rect x="314" y="142" width="96" height="86" rx="4" fill="#f3f4f6"/>`
  + `<rect x="322" y="149" width="80" height="42" fill="#fff" stroke-width="1.2"/>`
  + `<path d="M332,166 Q362,151 392,166 M362,172 L348,156" fill="none" stroke-width="1.3"/>`
  + `<rect x="314" y="194" width="96" height="34" fill="#e5e7eb"/>`
  + `</g>`
  + tx(362, 188, "A", INK, 14, "middle")
  + tx(332, 206, "−", INK, 12, "middle") + tx(362, 206, "0.6", INK, 12, "middle") + tx(392, 206, "3", INK, 12, "middle")
  /* 原图已有的 5 根黑色导线 */
  + `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">`
  + `<path d="M194,54 C232,56 256,46 282,27"/>`
  + `<path d="M404,74 C446,128 450,256 402,262 C374,266 362,246 362,218"/>`
  + `<path d="M332,218 C312,282 266,318 220,316 C202,315 198,298 198,282"/>`
  + `<path d="M86,54 C54,66 64,96 112,120 C124,128 114,144 92,144"/>`
  + `<path d="M44,144 C16,162 16,222 40,252"/>`
  + `</g>`
  /* 补画的 2 根红色导线（无交叉、不压表壳） */
  + `<g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round">`
  + `<path d="M40,252 C46,296 114,308 168,282"/>`
  + `<path d="M94,252 C112,172 222,166 332,218"/>`
  + `</g>`
  /* 所有接线柱圆点 */
  + [[86, 54], [194, 54], [282, 27], [410, 27], [288, 74], [404, 74], [44, 144], [92, 144], [40, 252], [94, 252], [168, 282], [198, 282], [228, 282], [332, 218], [362, 218], [392, 218]].map((p) => dot(p[0], p[1], 3.8, INK)).join("")
  + tx(102, 314, "①", RED, 16, "middle")
  + tx(206, 174, "②", RED, 16, "middle")
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-huaiyin-mid-2023"] = { q: {

"1": {
  keys: [
    { q: "物态变化", m: "先看变化前是什么状态、变化后是什么状态，再确定名称。", at: [["A", "气态直接变成固态"], ["B", "固态冰变成液态水"], ["C", "液态水变成固态冰"], ["D", "空气中的气态水蒸气遇到冷杯壁变成液态小水珠"]] },
    { q: "吸、放热", m: "熔化、汽化、升华吸热；凝固、液化、凝华放热。", at: [["A", "凝华需要放热"], ["C", "凝固需要放热"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "六种物态变化及吸放热", content: "固态 $\\to$ 液态是熔化（吸热），液态 $\\to$ 固态是凝固（放热）；液态 $\\to$ 气态是汽化（吸热），气态 $\\to$ 液态是液化（放热）；固态 $\\to$ 气态是升华（吸热），气态 $\\to$ 固态是凝华（放热）。" }
  ],
  idea: "逐项找出变化前后的状态，先判断物态变化名称对不对，再判断吸热还是放热对不对。",
  options: [
    { key: "A", correct: false, reason: "冰箱里冷冻食物表面结霜，是水蒸气由气态直接变成固态小冰晶，属于凝华现象，但凝华需要放热，不是吸热。" },
    { key: "B", correct: false, reason: "冰川消融是固态冰变成液态水，属于熔化现象（熔化吸热），不是液化现象，且液化是放热过程。" },
    { key: "C", correct: true, reason: "冬季河水结冰是液态水变成固态冰，属于凝固现象，凝固需要放热。" },
    { key: "D", correct: false, reason: "夏天冷饮杯子外壁“出汗”，是空气中的气态水蒸气遇到冷杯壁变成液态小水珠，属于液化现象，液化需要放热，不是熔化吸热。" }
  ],
  pitfalls: ["看到“结霜”“出汗”只背一半结论，容易把凝华、液化的放热记成吸热。"],
  summary: "判断物态变化先看始末状态定名称，再按“熔汽升吸热，凝液华放热”核对吸放热。"
},

"2": {
  keys: [
    { q: "将干冰投入装水的盘中", m: "干冰是固态二氧化碳，在常温下直接变成气态二氧化碳，发生升华并吸收大量热。", at: [["D", "干冰升华时吸收大量的热"], ["C", "干冰在常温常压下直接由固态变为气态，是升华不是熔化"]] },
    { q: "盘面上出现大量“白气”", m: "能用肉眼看到的“白气”不是气体，而是悬浮在空气中的小水滴。", at: [["A", "二氧化碳气体是无色透明的，肉眼看不见"], ["D", "空气中的水蒸气遇冷液化成大量小水滴"]] },
    { goal: true, q: "此“白气”是", m: "既要找对干冰的物态变化及吸放热，又要找对“白气”的成分。" }
  ],
  answer: "D",
  knowledge: [
    { name: "升华吸热与液化现象", content: "物质由固态直接变成气态叫升华，升华要吸收大量的热；空气中的水蒸气遇冷会放热液化成肉眼可见的小水滴，即生活中的“白气”。" }
  ],
  idea: "先弄清干冰投入水中发生什么变化（升华吸热），再弄清“白气”是什么状态（液态小水滴，不是看不见的气体）。",
  options: [
    { key: "A", correct: false, reason: "干冰升华产生的二氧化碳气体是无色透明的，肉眼看不见，所以“白气”不是二氧化碳气体。" },
    { key: "B", correct: false, reason: "干冰升华是吸热过程，不是放热过程；而且水蒸气同样无色透明，肉眼看不见。" },
    { key: "C", correct: false, reason: "干冰在常温常压下直接由固态变为气态，是升华不是熔化。" },
    { key: "D", correct: true, reason: "干冰升华时吸收大量的热，使盘面上方空气温度降低，空气中的水蒸气遇冷液化成大量小水滴，形成“白气”。" }
  ],
  pitfalls: ["看到“白气”带一个“气”字，就误以为是水蒸气或二氧化碳气体。凡是肉眼能看见的“白气”，都是液态小水滴。"],
  summary: "干冰舞台烟雾和美食“白气”都是两步过程：先干冰升华吸热降温，再空气中水蒸气遇冷液化成小水滴。"
},

"3": {
  keys: [
    { q: "寒冷的冬天", m: "室外温度很低，室内温度较高，玻璃门窗很冷。", at: [[1, "室外温度很低，玻璃门窗的温度也很低"]] },
    { q: "在玻璃门窗上常常会结出冰花", m: "冰花是固态小冰晶，由较暖一侧空气中的水蒸气遇冷凝华形成。", at: [[2, "室内较暖的水蒸气遇到冰冷的玻璃内表面"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "凝华的形成条件", content: "较暖空气中的水蒸气遇到温度很低（低于 $0\\,^\\circ\\text{C}$）的物体表面，放出热量直接由气态变成固态小冰晶，这就是凝华。" }
  ],
  idea: "判断冰花来自室内还是室外，要看哪一侧空气温度高、水蒸气多；再确认凝华是放热过程。",
  steps: [
    { title: "判断水蒸气来自室内还是室外", work: ["冬天室外温度很低，玻璃门窗的温度也很低；室内温度较高，空气中含有较多水蒸气。"] },
    { title: "判断物态变化和吸放热", work: ["室内较暖的水蒸气遇到冰冷的玻璃内表面，**放出热量**直接变成固态小冰晶（凝华），所以冰花结在玻璃内表面。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "冰花确实是室内空气中的水蒸气凝华形成的，但凝华是放热过程，不是吸热。" },
    { key: "B", correct: true, reason: "室内较暖的水蒸气遇到冰冷的玻璃门窗，放热凝华形成冰花。" },
    { key: "C", correct: false, reason: "水蒸气来自温度较高的室内而非室外，且凝华需要放热而非吸热。" },
    { key: "D", correct: false, reason: "室外空气本身已经很冷，玻璃内表面的冰花是由室内较暖的水蒸气遇冷凝华形成的，不是室外水蒸气。" }
  ],
  pitfalls: ["冬天玻璃上的窗花（冰花）和雾气都结在**室内**一侧；夏天开空调时玻璃上的水珠才结在**室外**一侧，因为水蒸气总是来自温度较高的那一侧。"],
  summary: "判断水珠或冰花在哪一侧：找温度高的一侧空气中的水蒸气，遇冷玻璃放热液化或凝华。"
},

"4": {
  keys: [
    { q: "济南和青岛", m: "济南在内陆（砂石泥土多），青岛在沿海（海水多）。", at: [["idea", "青岛靠海，海水多；济南在内陆，砂石多"]] },
    { q: "济南的平均高温要明显高于青岛", m: "夏天同样吸收太阳热量，砂石升温比海水多。", at: [["C", "吸收或放出相同的热量时，海水的温度变化比砂石小"]] },
    { q: "平均低温要比青岛低", m: "冬天同样放出热量，砂石降温也比海水多，内陆温差大。", at: [["C", "所以沿海的青岛全年温差比内陆的济南小"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "水的比热容较大的应用", content: "比热容反映物质吸热或放热本领的大小。海水的比热容远大于砂石，由 $Q=cm\\Delta t$ 可知，质量相同的海水和砂石在吸收或放出相同热量时，海水的温度变化 $\\Delta t$ 更小。" }
  ],
  idea: "青岛靠海，海水多；济南在内陆，砂石多。看题图曲线，济南夏季平均高温超过 $30\\,^\\circ\\text{C}$（明显高于青岛），冬季平均低温也低于青岛，全年温差比青岛大，主要原因是沿海海水和内陆砂石的比热容不同。",
  options: [
    { key: "A", correct: false, reason: "密度是单位体积的质量，不能解释吸收或放出热量时温度变化大小不同，且砂石的密度反而大于海水。" },
    { key: "B", correct: false, reason: "内能与物体的质量、温度、状态都有关，不能直接说海水的内能一定比砂石大，也不是沿海温差小的原因。" },
    { key: "C", correct: true, reason: "海水的比热容比砂石大，质量相同时，吸收或放出相同的热量时，海水的温度变化比砂石小，所以沿海的青岛全年温差比内陆的济南小。" },
    { key: "D", correct: false, reason: "由题图可见夏季青岛的平均气温反而比济南低，海水的温度并不是总比砂石高。" }
  ],
  pitfalls: ["不要把“温差小”误以为是“温度高”，图里夏天青岛比济南凉快，冬天青岛比济南暖和。"],
  summary: "沿海温差小、内陆温差大，以及用水作汽车冷却液、暖气传热介质，都是因为水的比热容大。"
},

"5": {
  keys: [
    { q: "内燃机的能量流向图", m: "总输入能量等于各去向能量之和，即 $E_1=E_2+E_3+E_4+E_5$。", at: [[1, "$E_1=E_2+E_3+E_4+E_5$"]] },
    { q: "燃料完全燃烧放出的能量 E₁", src: "题图", m: "$E_1$ 是内燃机消耗的总能量，作分母。", at: [[2, "燃料完全燃烧放出的总能量是 $E_1$"]] },
    { q: "做有用功的能量 E₄", src: "题图", m: "$E_4$ 是用来做有用功的有效能量，作分子。", at: [[2, "用来做有用功的能量是 $E_4$"]] },
    { goal: true, q: "热机效率（η）等于", m: "用有用功的能量除以燃料完全燃烧放出的总能量，再乘 $100\\%$。" }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "热机效率", content: "热机用来做有用功的那部分能量与燃料完全燃烧放出的总能量之比，叫做热机的效率，公式为 $\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}\\times100\\%$。" }
  ],
  idea: "先从能量流向图写出总能量 $E_1$ 与四部分去向能量的等量关系，再把 $E_1$ 代入热机效率的定义式。",
  steps: [
    { title: "由能量守恒列总能量关系", work: ["从题图左侧进入的总能量 $E_1$ 分成四路流出：废气带走 $E_2$、散热损失 $E_3$、机械损失 $E_5$、做有用功 $E_4$，所以 $E_1=E_2+E_3+E_4+E_5$。"] },
    { title: "写出热机效率表达式", work: ["用来做有用功的能量是 $E_4$，燃料完全燃烧放出的总能量是 $E_1$，所以 $\\eta=\\dfrac{E_4}{E_1}\\times100\\%=\\dfrac{E_4}{E_2+E_3+E_4+E_5}\\times100\\%$。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "分母 $E_2+E_3+E_4+E_5$ 正好等于总能量 $E_1$，所以 $\\dfrac{E_4}{E_2+E_3+E_4+E_5}\\times100\\%$ 等于热机效率。" },
    { key: "B", correct: false, reason: "把总能量 $E_1$ 和各分项 $E_2+E_3+E_4+E_5$ 一起相加，分母变成了 $2E_1$，把总能量重复算了一遍。" },
    { key: "C", correct: false, reason: "分母 $E_1-E_2-E_3-E_5$ 等于 $E_4$，算出的比值是 $\\dfrac{E_4}{E_4}\\times100\\%=100\\%$，不是热机效率。" },
    { key: "D", correct: false, reason: "分子和分母写反了，$E_1>E_4$，这样算出的效率会大于 $100\\%$。" }
  ],
  pitfalls: ["选项里没有直接写 $\\dfrac{E_4}{E_1}\\times100\\%$，需要用 $E_1=E_2+E_3+E_4+E_5$ 替换分母；不要误把 $E_1$ 和分项加在一起。"],
  summary: "热机效率永远小于 $100\\%$，分子是有用功的能量，分母是燃料完全燃烧放出的总能量（等于所有分支能量之和）。"
},

"6": {
  keys: [
    { q: "丝绸摩擦过的玻璃棒", m: "丝绸束缚电子的能力比玻璃强，摩擦时电子从玻璃棒转移到丝绸上。", at: [["B", "电子（负电荷）从玻璃棒转移到丝绸上"]] },
    { q: "带正电", m: "物体失去电子就带正电，得到电子就带负电。", at: [["B", "玻璃棒因缺少电子而带正电"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "摩擦起电的实质", content: "摩擦起电并不是创造了电荷，而是电子（负电荷）从一个物体转移到另一个物体。束缚电子能力弱的物体失去电子带正电，束缚电子能力强的物体得到电子带负电。" }
  ],
  idea: "记住摩擦起电只能转移电子（负电荷），不能创造电荷。玻璃棒带正电，说明玻璃棒失去了带负电的电子。",
  options: [
    { key: "A", correct: false, reason: "玻璃束缚电子的能力比丝绸弱，所以电子才会被丝绸抢走，玻璃棒才会带正电。" },
    { key: "B", correct: true, reason: "摩擦时电子（负电荷）从玻璃棒转移到丝绸上，玻璃棒因缺少电子而带正电。" },
    { key: "C", correct: false, reason: "摩擦起电的实质是电荷的转移，摩擦过程不能创造电荷。" },
    { key: "D", correct: false, reason: "有多余电子的物体带负电（丝绸得到多余电子带负电），玻璃棒是缺少电子才带正电。" }
  ],
  pitfalls: ["原子核里的正电荷不会在摩擦时发生转移，发生转移的只有核外带负电的电子。"],
  summary: "摩擦起电看电子：失电子带正电，得电子带负电，电荷只转移不创造。"
},

"7": {
  keys: [
    { q: "短路现象", m: "用导线不经过用电器直接连在电源两极或用电器两端，就形成短路。", at: [[1, "电流会直接走阻力极小的短路导线"]] },
    { q: "C 图中有一根导线直接跨接在小灯泡两端", src: "选项 C 图", m: "跨接导线把小灯泡短路，闭合开关后还会把电源短路。", at: [["C", "有一根导线从开关右接线柱直接跨过小灯泡连到小灯泡右接线柱"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "短路与开路", content: "电源短路是指用导线直接把电源正负极连起来，电流很大，容易烧坏电源；用电器短路是指用导线直接接在某用电器两端，电流绕过该用电器。" }
  ],
  idea: "逐幅顺着导线从电源一端走到另一端，看有没有导线不经过任何灯泡就把开关后的两端或电源两极直接连起来。",
  figures: [
    { svg: figQ7, caption: "选项 C 整理后的电路图：开关闭合后，电流沿红线直接绕过灯泡 L，形成短路", legend: [{ color: "#e11d48", style: "solid", label: "跨接在灯泡两端的短路导线及电流方向" }] }
  ],
  steps: [
    { title: "识别短路特征", work: ["如果有一根导线直接接在小灯泡的两个接线柱之间，开关闭合后，电流会直接走阻力极小的短路导线，不再经过小灯泡，同时电源两极也被导线直接连通，发生短路。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 中电源、开关和一只小灯泡依次首尾相连，是基本的单灯串联电路（图中开关断开处于开路状态），没有短路。" },
    { key: "B", correct: false, reason: "图 B 中上下两只小灯泡并列接在电源两端，干路有一个开关，是两灯并联电路，没有短路。" },
    { key: "C", correct: true, reason: "图 C 中有一根导线从开关右接线柱直接跨过小灯泡连到小灯泡右接线柱（同时也连向电源另一端），开关闭合后小灯泡和电源都会被短路。" },
    { key: "D", correct: false, reason: "图 D 中左右两只小灯泡和开关依次连成一条闭合回路，是两灯串联电路，没有短路。" }
  ],
  pitfalls: ["四幅图里的开关都画成断开状态，但判断实物图有没有短路隐患，要看开关闭合后电流的走向，特别留意跨接在灯泡两端的额外导线。"],
  summary: "查短路就从电源正极顺着导线找有没有“不经过任何用电器就能回到负极”或“直接把用电器两端接在一起”的导线。"
},

"8": {
  keys: [
    { q: "同种材料制成的长度相同", m: "材料和长度都相同，电阻大小只由横截面积决定。", at: [[1, "材料和长度都相同"]] },
    { q: "横截面积不同", m: "越细的导体横截面积越小，电阻越大。", at: [[1, "横截面积越小，电阻越大"]] },
    { q: "AB 段比 BC 段细", src: "题图", m: "AB 段横截面积小于 BC 段，所以 $R_{\\text{AB}}>R_{\\text{BC}}$。", at: [[1, "图左边的 AB 段比右边的 BC 段细"]] },
    { q: "将它们串联后连入电路中", m: "串联电路中电流处处相等，用 $U=IR$ 比较两端电压。", at: [[2, "串联电路中电流处处相等"]] }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "影响导体电阻大小的因素", content: "导体的材料和长度相同时，横截面积越小，电阻越大。" },
    { name: "串联电路的分压规律", content: "串联电路中各处电流相等（$I_1=I_2$），由 $U=IR$ 可知，电阻越大的导体两端分得的电压越大。" }
  ],
  idea: "先看图比较 AB 段和 BC 段的粗细，确定两段电阻的大小关系；再利用串联电流相等和 $U=IR$ 比较两端电压。",
  steps: [
    { title: "比较电阻大小", work: ["AB 和 BC 的材料和长度都相同，题图左边的 AB 段比右边的 BC 段细（横截面积小）。", "材料和长度相同时，横截面积越小，电阻越大，所以 $R_{\\text{AB}}>R_{\\text{BC}}$。"] },
    { title: "比较电压大小", work: ["AB 和 BC 串联连入电路，串联电路中电流处处相等，即 $I_{\\text{AB}}=I_{\\text{BC}}$。", "由 $U=IR$ 可知，电流相同时电阻越大电压越大，因为 $R_{\\text{AB}}>R_{\\text{BC}}$，所以 $U_{\\text{AB}}>U_{\\text{BC}}$。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "串联时通过 AB 和 BC 的电流相等，而 $R_{\\text{AB}}>R_{\\text{BC}}$，由 $U=IR$ 得 $U_{\\text{AB}}>U_{\\text{BC}}$。" },
    { key: "B", correct: false, reason: "两段导体电流相等但电阻不相等，所以两端电压不相等，$U_{\\text{AB}}$ 大于 $U_{\\text{BC}}$。" },
    { key: "C", correct: false, reason: "AB 段更细，横截面积更小，电阻应更大，即 $R_{\\text{AB}}>R_{\\text{BC}}$。" },
    { key: "D", correct: false, reason: "两段导体横截面积不同，电阻不相等，$R_{\\text{AB}}>R_{\\text{BC}}$。" }
  ],
  pitfalls: ["不要以为串联在一起粗细不同会导致通过两段的电流不同；串联电路就像一根没有分叉的水管，粗段和细段中的电流始终相等。"],
  summary: "同材等长导体串联：细段横截面积小 $\\to$ 电阻大 $\\to$ 电流相等 $\\to$ 细段分得的电压大。"
},

"9": {
  keys: [
    { q: "电源正极经开关接到电流表右侧正接线柱", src: "题图", m: "电流从正极出发经过开关到达电流表正接线柱，并在电流表正接线柱处分流。", at: [[1, "电流从电源正极（右上）流出，经过开关到达电流表右侧正接线柱"]] },
    { q: "L₂ 右端导线也接在电流表正接线柱", src: "题图", m: "流向 $\\text{L}_2$ 的电流从电流表正接线柱外侧直接分走，不经过电流表内部。", at: [[2, "另一路直接从电流表正接线柱外侧流向灯 $\\text{L}_2$"]] },
    { q: "L₁ 右端导线单独接在电流表负接线柱", src: "题图", m: "只有通过电流表内部的电流流向灯 $\\text{L}_1$。", at: [[2, "一路经过电流表内部从负接线柱流出，再通过灯 $\\text{L}_1$"]] },
    { goal: true, q: "电流表测量的是", m: "电流表与哪只灯泡串联，就测通过哪只灯泡的电流。" }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "电流表的测量对象判断", content: "电流表要与被测用电器串联；看电流表测谁的电流，就从电源正极顺着电流路径追踪，看哪些用电器的电流真正从电流表内部流过。" }
  ],
  idea: "顺着实物图中的导线从电源正极（标有“+”的一端）出发，找到电流在哪个接线柱分叉，画出等效电路图就能一眼看清。",
  figures: [
    { svg: figQ9, caption: "第 9 题实物图对应的等效电路图：电流在电流表正接线柱处分成红、蓝两路", legend: [{ color: "#e11d48", style: "solid", label: "经过电流表内部再通过灯 L₁ 的电流" }, { color: "#2563eb", style: "solid", label: "未经过电流表内部、直接通过灯 L₂ 的电流" }] }
  ],
  steps: [
    { title: "追踪干路起点", work: ["电流从电源正极（右上）流出，经过开关到达电流表右侧正接线柱（如图中的分流点）。"] },
    { title: "判断两条支路", work: ["在电流表正接线柱处电流分成两路：一路经过电流表内部从负接线柱流出，再通过灯 $\\text{L}_1$ 回到电源负极（图中红色箭头）；另一路直接从电流表正接线柱外侧流向灯 $\\text{L}_2$，再经 $\\text{L}_1$ 左接线柱回到电源负极（图中蓝色箭头）。"] },
    { title: "确定测量对象", work: ["灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 并联，电流表只串联在灯 $\\text{L}_1$ 所在的支路上，所以电流表测量的是通过灯 $\\text{L}_1$ 的电流。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "电流表只与灯 $\\text{L}_1$ 串联，通过电流表内部的电流全部流过灯 $\\text{L}_1$，测的是通过灯 $\\text{L}_1$ 的电流。" },
    { key: "B", correct: false, reason: "通过灯 $\\text{L}_2$ 的电流从电流表正接线柱外侧直接流走，没有经过电流表内部，电流表不测灯 $\\text{L}_2$ 的电流。" },
    { key: "C", correct: false, reason: "电流表在灯 $\\text{L}_1$ 的支路上，不在干路上，不测通过灯 $\\text{L}_1$ 和灯 $\\text{L}_2$ 的电流之和。" },
    { key: "D", correct: false, reason: "电源供给电路的总电流等于两灯电流之和，电流表不在干路上，不测总电流。" }
  ],
  pitfalls: ["看到两根线分别从灯 $\\text{L}_1$ 和灯 $\\text{L}_2$ 连到电流表附近，容易误以为电流表在干路上。一定要分清哪根线接在负接线柱，哪根线接在正接线柱。"],
  summary: "看实物图电流表测谁：从正极出发顺着电流走，只数真正穿过电流表内部的那条支路上的用电器。"
},

"10": {
  keys: [
    { q: "电源电压保持不变", m: "不管开关怎样切换，电源总电压 $U$ 始终等于第一次测出的电压。", at: [[1, "电源电压 $U=8.5\\,\\text{V}$"]] },
    { q: "当S₁、S₂都闭合时", m: "闭合的 $\\text{S}_1$ 和 $\\text{S}_2$ 直接把灯 $\\text{L}_2$ 两端连起来，灯 $\\text{L}_2$ 被短路，电压表测电源电压。", at: [[1, "$\\text{L}_2$ 被短路"]] },
    { q: "电压表接“−”和“15”接线柱，指针指在 5 后面第 7 小格", src: "题图", m: "量程为 0～15 V，分度值为 0.5 V，示数为 8.5 V。", at: [[1, "$5\\,\\text{V}+7\\times0.5\\,\\text{V}=8.5\\,\\text{V}$"]] },
    { q: "当S₁闭合S₂断开时，电压表示数为3V", m: "此时两灯串联，电压表并联在灯 $\\text{L}_1$ 两端，所以 $U_1=3\\,\\text{V}$。", at: [[2, "$U_1=3\\,\\text{V}$"]] },
    { goal: true, q: "S₁、S₂都断开时，L₁和L₂两端的电压", m: "断开 $\\text{S}_1$ 只断开电压表支路，两灯依然串联，电压不变。" }
  ],
  crux: 2,
  end: [3, "$U_1=3\\,\\text{V}$，$U_2=5.5\\,\\text{V}$"],
  answer: "D",
  knowledge: [
    { name: "串联电路的电压规律", content: "串联电路中，电源总电压等于各用电器两端的电压之和，即 $U=U_1+U_2$。" },
    { name: "电压表的读数与等效处理", content: "分析电路连接时，电压表相当于开路；读数前先看所接量程和每小格的分度值。" }
  ],
  idea: "分三种开关状态画清电路：先由都闭合时读出电源电压 $U$，再由 $\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时求出串联状态下两灯各自电压，最后看都断开时两灯连接有没有变。",
  figures: [
    { svg: figQ10a, caption: "状态一：S₁、S₂ 都闭合时，L₂ 被短路，电路中只有 L₁，电压表测电源电压", legend: [{ color: "#e11d48", style: "solid", label: "S₁、S₂ 闭合后将 L₂ 短路的路径" }, { color: "#2563eb", style: "solid", label: "电压表测电源电压 $U=8.5\\,\\text{V}$" }] },
    { svg: figQ10b, caption: "状态二：S₁ 闭合、S₂ 断开时，L₁ 与 L₂ 串联，电压表测 L₁ 两端电压", legend: [{ color: "#e11d48", style: "solid", label: "L₁ 与 L₂ 串联电流方向及 L₂ 两端电压" }, { color: "#2563eb", style: "solid", label: "电压表并联在 L₁ 两端，测得 $U_1=3\\,\\text{V}$" }] }
  ],
  steps: [
    { title: "求电源电压（S₁、S₂ 都闭合）", work: ["$\\text{S}_1$、$\\text{S}_2$ 都闭合时，导线经 $\\text{S}_1$、$\\text{S}_2$ 直接跨接在灯 $\\text{L}_2$ 两端，$\\text{L}_2$ 被短路，电路中只有灯 $\\text{L}_1$ 接入，电压表测电源电压。", "看题图左边的电压表：接的是“−”和“15”接线柱，量程 0～15 V，每大格 5 V 分成 10 小格，分度值为 $0.5\\,\\text{V}$；指针在 5 后面第 7 小格，示数为 $5\\,\\text{V}+7\\times0.5\\,\\text{V}=8.5\\,\\text{V}$，即电源电压 $U=8.5\\,\\text{V}$。"] },
    { title: "求串联时 L₁ 和 L₂ 的电压（S₁ 闭合、S₂ 断开）", work: ["$\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时，灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 串联，电压表左端接在 $\\text{L}_1$ 左侧、右端经闭合的 $\\text{S}_1$ 接在 $\\text{L}_1$ 与 $\\text{L}_2$ 之间，测的是灯 $\\text{L}_1$ 两端的电压，所以 $U_1=3\\,\\text{V}$。", "由串联电路电压规律 $U=U_1+U_2$，得灯 $\\text{L}_2$ 两端的电压 $U_2=U-U_1=8.5\\,\\text{V}-3\\,\\text{V}=5.5\\,\\text{V}$。"] },
    { title: "判断 S₁、S₂ 都断开时的电压", work: ["把 $\\text{S}_1$ 再断开后，只是把相当于开路的电压表从电路中撤去，灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 仍然串联在同一个 $8.5\\,\\text{V}$ 电源两端，所以两灯电压不变，仍为 $U_1=3\\,\\text{V}$，$U_2=5.5\\,\\text{V}$。"], why: "理想电压表电阻极大、本身几乎不通过电流，所以断开控制电压表的开关 $\\text{S}_1$ 不会影响 $\\text{L}_1$ 和 $\\text{L}_2$ 的电压分配。" }
  ],
  options: [
    { key: "A", correct: false, reason: "串联总电压是 $8.5\\,\\text{V}$，两灯电压之和应为 $8.5\\,\\text{V}$，而 $8.5\\,\\text{V}+1.5\\,\\text{V}=10\\,\\text{V}$ 不等于电源电压。" },
    { key: "B", correct: false, reason: "$1.5\\,\\text{V}+8.5\\,\\text{V}=10\\,\\text{V}$，超过了电源电压 $8.5\\,\\text{V}$。" },
    { key: "C", correct: false, reason: "把两灯的顺序写反了：电压表在 $\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时测的是灯 $\\text{L}_1$ 的电压 $3\\,\\text{V}$，不是灯 $\\text{L}_2$ 的电压。" },
    { key: "D", correct: true, reason: "灯 $\\text{L}_1$ 两端电压为 $3\\,\\text{V}$，灯 $\\text{L}_2$ 两端电压为 $8.5\\,\\text{V}-3\\,\\text{V}=5.5\\,\\text{V}$。" }
  ],
  check: "$U_1+U_2=3\\,\\text{V}+5.5\\,\\text{V}=8.5\\,\\text{V}$，与电源电压相等。",
  pitfalls: ["读电压表时忘记看接线柱，误按下排 0～3 V 量程读成 1.7 V。", "把 $3\\,\\text{V}$ 和 $5.5\\,\\text{V}$ 的先后顺序弄反，题目问的是“$\\text{L}_1$ 和 $\\text{L}_2$ 两端的电压分别为”，必须先写 $\\text{L}_1$ 再写 $\\text{L}_2$。"],
  summary: "含多开关电路先按开关通断逐个画清等效电路：短路删用电器、电压表当开路，再用 $U=U_1+U_2$ 计算。"
},

"11": {
  keys: [
    { q: "对人体安全的电压是36V", src: "选项 A", m: "安全电压是一个范围“不高于 36 V”，不是固定等于 36 V。", at: [["A", "对人体安全的电压是不高于 36 V"]] },
    { q: "家用电冰箱的电流约为1A", src: "选项 B", m: "对比课本常见用电器的电流数值，电冰箱约为 1 A。", at: [["B", "家用电冰箱正常工作时的电流约为 1 A"]] },
    { q: "人体的正常体温约为37℃", src: "选项 C", m: "人体正常体温约为 $37\\,^\\circ\\text{C}$。", at: [["C", "人体的正常体温在 $36.5\\,^\\circ\\text{C}\\sim37\\,^\\circ\\text{C}$ 左右"]] },
    { q: "普通的白炽灯正常发光的电流约为0.16A", src: "选项 D", m: "普通家用白炽灯正常发光的电流在 0.15 A～0.2 A 左右。", at: [["D", "普通家用白炽灯正常发光时的电流约在 $0.15\\,\\text{A}\\sim0.2\\,\\text{A}$"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "常见电压、电流与温度的估测", content: "对人体安全的电压是不高于 $36\\,\\text{V}$；人体正常体温约为 $37\\,^\\circ\\text{C}$；常见用电器工作电流：普通白炽灯约 $0.15\\,\\text{A}\\sim0.2\\,\\text{A}$，家用电冰箱约 $1\\,\\text{A}$，家用空调约 $5\\,\\text{A}$。" }
  ],
  idea: "逐项与课本中常见的电压、电流、温度常识核对，特别注意“不高于”这类关键限定词有没有漏掉。",
  options: [
    { key: "A", correct: false, reason: "对人体安全的电压是不高于 36 V（即小于或等于 36 V），不是只有 36 V 才安全，少了“不高于”三字就错了。" },
    { key: "B", correct: true, reason: "根据常见家用电器电流大小，家用电冰箱正常工作时的电流约为 1 A，数据合理。" },
    { key: "C", correct: true, reason: "人体的正常体温在 $36.5\\,^\\circ\\text{C}\\sim37\\,^\\circ\\text{C}$ 左右，约为 $37\\,^\\circ\\text{C}$，数据合理。" },
    { key: "D", correct: true, reason: "普通家用白炽灯正常发光时的电流约在 $0.15\\,\\text{A}\\sim0.2\\,\\text{A}$ 之间，约为 $0.16\\,\\text{A}$，数据合理。" }
  ],
  pitfalls: ["A 项最容易漏看“不高于”三个字。记住课本原话：对人体安全的电压是**不高于 36 V**。"],
  summary: "估测题记住课本基准值，遇到“安全电压”先检查有没有“不高于”。"
},

"12": {
  keys: [
    { q: "提高热机的效率", m: "热机效率是有用功占燃料完全燃烧放出热量的百分比，要靠充分燃烧和减少能量损失来提高。", at: [["A", "提高燃料利用率"], ["B", "减少废气带走的热量损失"], ["D", "减少摩擦带来的机械损失"]] },
    { q: "尽量减少热机的工作时间", src: "选项 C", m: "效率是能量的比值，与工作时间长短无关。", at: [["C", "热机效率与工作时间长短无关"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "提高热机效率的途径", content: "①使燃料尽量充分燃烧；②尽量减少各种热量损失（尤其是废气带走的热量）；③保证良好润滑，减少机件间摩擦损失的机械能。" }
  ],
  idea: "对照内燃机的能量流向，能减少废气、散热、摩擦或不充分燃烧损失的措施就能提高效率，只改时间或功率大小不行。",
  options: [
    { key: "A", correct: true, reason: "使燃料尽量充分燃烧，可以把燃料的化学能更充分地转化为内能，提高燃料利用率，从而提高热机效率。" },
    { key: "B", correct: true, reason: "废气带走的热量在热机能量损失中占比最大，减少废气带走的热量损失（如利用废气余热）能有效提高热机效率。" },
    { key: "C", correct: false, reason: "热机效率是做有用功的能量与燃料完全燃烧放出总能量的比值，热机效率与工作时间长短无关，减少工作时间不能提高效率。" },
    { key: "D", correct: true, reason: "保持机械部件良好润滑，减少摩擦带来的机械损失，能让更多能量转化为对外做的有用功，从而提高热机效率。" }
  ],
  pitfalls: ["热机效率只与能量的利用比例有关，与工作时间长短、消耗燃料多少、燃料热值大小都没有必然关系。"],
  summary: "提高热机效率记住两大方向：让燃料烧得更充分、让浪费掉的能量更少。"
},

"13": {
  keys: [
    { q: "用丝绸摩擦过的两根玻璃棒相互排斥", src: "选项 A", m: "两根相同的玻璃棒都用丝绸摩擦，带同种电荷（正电）。", at: [["A", "都带正电荷（同种电荷）"]] },
    { q: "直接用来检验物体带正电荷还是负电荷", src: "选项 B", m: "不带电的验电器只能检验物体是否带电，不能直接区分正负。", at: [["B", "不能直接检验物体带正电荷还是负电荷"]] },
    { q: "电热丝A和吹风机B的位置不能互换", src: "选项 C", m: "看图（c）：$\\text{S}_1$ 在干路，$\\text{S}_2$ 在 A 的支路；若互换，只闭合 $\\text{S}_1$ 会只加热不吹风。", at: [["C", "若将电热丝 A 和吹风机 B 互换"]] },
    { q: "采用了控制变量法和转换法", src: "选项 D", m: "看图（d）：逐一改变材料、长度、粗细是控制变量法，用电流表示数大小反映电阻大小是转换法。", at: [["D", "控制变量法"], ["D", "转换法"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "验电器的原理和作用", content: "验电器利用同种电荷相互排斥的原理制成，可直接检验物体是否带电并粗略比较带电多少，不能直接检验带正电还是负电。" },
    { name: "探究影响电阻大小因素的实验方法", content: "每次只改变导体材料、长度、横截面积中的一个因素（控制变量法）；通过串联的电流表示数大小来比较电阻大小（转换法）。" }
  ],
  idea: "逐幅核对课本插图（a）（b）（c）（d）的装置结构和实验目的，尤其要看清图（c）里 $\\text{S}_1$ 和 $\\text{S}_2$ 各自控制哪一条支路。",
  options: [
    { key: "A", correct: true, reason: "图（a）中用丝绸摩擦过的两根玻璃棒都带正电荷（同种电荷），靠近时悬吊的玻璃棒被推开，说明同种电荷相互排斥。" },
    { key: "B", correct: false, reason: "图（b）是验电器，无论带正电还是带负电的物体接触金属球，两片金属箔都会带同种电荷而张开，所以验电器只能直接检验物体是否带电，不能直接检验物体带正电荷还是负电荷。" },
    { key: "C", correct: true, reason: "图（c）中开关 $\\text{S}_1$ 在干路，开关 $\\text{S}_2$ 控制电热丝 A：只闭合 $\\text{S}_1$ 吹冷风，再闭合 $\\text{S}_2$ 吹热风。若将电热丝 A 和吹风机 B 互换，只闭合 $\\text{S}_1$ 时就会出现电热丝干烧发热而吹风机不转的危险情况，所以位置不能互换。" },
    { key: "D", correct: true, reason: "图（d）研究电阻与材料、长度、横截面积的关系，每次只改变一个因素而保持其他因素不变，这是控制变量法；电阻大小看不见，通过观察电流表示数的大小来判断电阻大小，这是转换法。" }
  ],
  pitfalls: ["图（c）电吹风电路要保证“可以只吹风不加热，但绝不能只加热不吹风”，所以电热丝一定要放在有单独支路开关的那一条支路上。"],
  summary: "课本插图题逐图抓要点：验电器只验是否带电，电吹风防干烧，测电阻双方法（控制变量 + 转换）。"
},

"14": {
  keys: [
    { q: "其阻值会随含水量的升高而增大", m: "含水量升高 $\\to$ 湿敏电阻 $R$ 增大；含水量降低 $\\to$ 湿敏电阻 $R$ 减小。", at: [[2, "含水量降低时，湿敏电阻 $R$ 阻值减小"], [3, "含水量升高时，湿敏电阻 $R$ 阻值增大"]] },
    { q: "电源电压不变", m: "总电压 $U$ 恒定，电流变化由总电阻决定。", at: [[3, "电源电压 $U$ 不变"]] },
    { q: "R₁是定值电阻", m: "$R_1$ 阻值不变，$R_1$ 两端的电压 $U_1=IR_1$ 随电流 $I$ 同步变化。", at: [[3, "定值电阻 $R_1$ 阻值不变，$R_1$ 两端电压 $U_1=IR_1$ 减小"]] },
    { q: "显示器由电压表改装而成", m: "电路图左下角空白圆圈就是电压表，测量并联对象两端的电压。", at: [[1, "显示器（电压表）并联在湿敏电阻 $R$ 两端"]] },
    { q: "R 与 R₁ 串联，电压表并联在 R 两端", src: "题图", m: "电压表测的是湿敏电阻 $R$ 两端的电压 $U_R=U-U_1$。", at: [[1, "湿敏电阻 $R$ 与定值电阻 $R_1$ 串联"], [3, "湿敏电阻 $R$ 两端电压 $U_R=U-U_1$ 增大"]] }
  ],
  crux: 3,
  answer: "ABC",
  knowledge: [
    { name: "串联动态电路的分析顺序", content: "先看电阻变化 $\\to$ 再看总电阻 $R_{\\text{总}}=R+R_1$ 变化 $\\to$ 由 $I=\\dfrac{U}{R_{\\text{总}}}$ 判断电流变化 $\\to$ 先算定值电阻电压 $U_1=IR_1$ $\\to$ 最后用 $U_R=U-U_1$ 判断可变电阻两端的电压变化。" }
  ],
  idea: "先看清 $R$ 和 $R_1$ 串联、电压表并联在湿敏电阻 $R$ 两端，再按“阻值 $\\to$ 总电阻 $\\to$ 电流 $\\to$ $R_1$ 电压 $\\to$ $R$ 电压”的固定顺序逐项推导。",
  figures: [
    { svg: figQ14, caption: "第 14 题电路标注图：湿敏电阻 $R$ 与定值电阻 $R_1$ 串联，电压表测 $R$ 两端电压", legend: [{ color: "#e11d48", style: "solid", label: "串联电路电流方向（含水量升高时 $I$ 减小）" }, { color: "#2563eb", style: "solid", label: "电压表并联在湿敏电阻 $R$ 两端（测 $U_R$）" }] }
  ],
  steps: [
    { title: "识别电路与电表测量对象", work: ["闭合开关 S 后，电流从电源正极出发依次经电流表 A、定值电阻 $R_1$、湿敏电阻 $R$、开关 S 回到负极，只有一条路径，所以湿敏电阻 $R$ 与定值电阻 $R_1$ 串联。", "显示器（电压表）并联在湿敏电阻 $R$ 两端，测 $R$ 两端电压 $U_R$；电流表测电路电流 $I$。"] },
    { title: "分析含水量降低的情况", work: ["含水量降低时，湿敏电阻 $R$ 阻值减小，$R_1$ 阻值不变，串联电路总电阻 $R_{\\text{总}}=R+R_1$ 减小。"] },
    { title: "分析含水量升高的情况", work: ["含水量升高时，湿敏电阻 $R$ 阻值增大，总电阻 $R_{\\text{总}}=R+R_1$ 增大。", "电源电压 $U$ 不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 可知，电路电流 $I$ 减小，即电流表示数减小。", "定值电阻 $R_1$ 阻值不变，$R_1$ 两端电压 $U_1=IR_1$ 减小。", "因为总电压 $U=U_R+U_1$ 不变，所以湿敏电阻 $R$ 两端电压 $U_R=U-U_1$ 增大，即电压表示数增大。"], why: "对阻值变化的电阻 $R$，直接用 $U_R=IR$ 时 $I$ 减小、$R$ 增大看不出乘积怎么变；先算定值电阻 $R_1$ 的电压 $U_1=IR_1$，再用 $U_R=U-U_1$ 就能稳准判断。" }
  ],
  options: [
    { key: "A", correct: true, reason: "叶片含水量降低时，湿敏电阻 $R$ 阻值减小，定值电阻 $R_1$ 不变，串联总电阻 $R_{\\text{总}}=R+R_1$ 减小。" },
    { key: "B", correct: true, reason: "叶片含水量升高时，$R$ 增大导致总电阻增大，电源电压不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流表示数减小。" },
    { key: "C", correct: true, reason: "叶片含水量升高时，电流减小使 $R_1$ 两端电压 $U_1$ 减小，总电压不变，故与电压表并联的湿敏电阻 $R$ 两端电压 $U_R=U-U_1$ 增大，电压表示数增大。" },
    { key: "D", correct: false, reason: "叶片含水量升高时，电路电流 $I$ 减小，定值电阻 $R_1$ 阻值不变，由 $U_1=IR_1$ 可知 $R_1$ 两端电压应减小，不是增大。" }
  ],
  pitfalls: ["分析变阻器 $R$ 两端电压 $U_R$ 时，千万不要因为“电流 $I$ 减小”就直接用 $U_R=IR$ 误判 $U_R$ 减小，一定要先算定值电阻电压 $U_1=IR_1$ 再用总电压相减。"],
  summary: "串联动态电路口诀：可变电阻变大 $\\to$ 总电阻变大 $\\to$ 电流变小 $\\to$ 定值电阻电压变小 $\\to$ 可变电阻电压变大。"
},

"15": {
  keys: [
    { q: "连接完电路的最后一根导线小灯泡就亮了", src: "选项 A", m: "还没主动闭合开关电路就通了，说明连接电路时开关一直是闭合的。", at: [["A", "说明连接电路过程中开关没有断开"]] },
    { q: "闭合开关后小灯泡不亮", src: "选项 B", m: "闭合开关前滑片在最大阻值处，此时电流可能非常小，小灯泡不足以发光。", at: [["B", "电路总电阻很大、电流很小，小灯泡两端的电压很低"]] },
    { q: "仔细观察小灯泡亮度", src: "选项 C", m: "肉眼看亮度不准确，是否正常发光要看电压表示数是否达到规定电压。", at: [["C", "观察电压表的示数"]] },
    { q: "在不同电压下测得的电阻值均不相同", src: "选项 D", m: "灯丝电阻随温度升高而增大，不同电压下灯丝温度不同，电阻本来就不同，不是测量误差。", at: [["D", "主要原因是灯丝的电阻随温度的升高而增大"]] }
  ],
  answer: "AB",
  knowledge: [
    { name: "伏安法测小灯泡电阻的实验操作规范", content: "连接电路时开关要断开，闭合开关前滑动变阻器滑片移到阻值最大处；调节滑片使灯泡正常发光时眼睛要看电压表。" },
    { name: "灯丝电阻与温度的关系", content: "小灯泡的灯丝是金属钨，钨丝的电阻随温度的升高而明显增大，因此不能对不同电压下测得的灯丝电阻求平均值。" }
  ],
  idea: "逐项检查伏安法测小灯泡电阻实验中的四条核心规范和常见故障原因，特别区分“定值电阻求平均值减小误差”与“灯丝电阻随温度变化”。",
  options: [
    { key: "A", correct: true, reason: "连接电路时开关应当断开；接完最后一根导线灯泡立刻亮，说明连接电路过程中开关没有断开（处于闭合状态）。" },
    { key: "B", correct: true, reason: "闭合开关前滑动变阻器调到最大阻值处时，电路总电阻很大、电流很小，小灯泡两端的电压很低，可能不足以让小灯泡发光；移动滑片减小变阻器阻值后灯会亮起来。" },
    { key: "C", correct: false, reason: "判断小灯泡是否正常发光不能靠眼睛看亮度，应在调节滑动变阻器的同时观察电压表的示数，看小灯泡两端电压是否达到正常发光时要求的电压。" },
    { key: "D", correct: false, reason: "不同电压下测得小灯泡的电阻值不同，主要原因是灯丝的电阻随温度的升高而增大（电压越高，灯丝温度越高，电阻越大），并不是由测量误差导致的。" }
  ],
  pitfalls: ["D 项是高频陷阱：测量**定值电阻**时多次结果略有不同是测量误差导致的，可以求平均值；测量**小灯泡**时不同电压下电阻差异很大，是因为灯丝温度变化，不是测量误差。"],
  summary: "测小灯泡电阻实验牢记四点：连线断开关、闭合前调最大、调压看电压表、灯丝电阻随温度升高而增大。"
},

"16": {
  keys: [
    { q: "蒸气通过气锅中间的气嘴", m: "进入气锅的是高温气态水蒸气。", at: [["idea", "高温水蒸气从汤锅经气嘴进入气锅"]] },
    { q: "汤汁", m: "汤汁是液态水，水蒸气由气态变成液态是液化，液化放热。", at: [["idea", "遇到温度较低的鸡块和锅盖放出热量，由气态变成液态水"]] }
  ],
  answer: "放热；液化",
  knowledge: [
    { name: "液化及其放热特点", content: "物质由气态变为液态的过程叫做液化，液化过程要放出热量。" }
  ],
  idea: "找准变化前后的状态：高温水蒸气从汤锅经气嘴进入气锅，遇到温度较低的鸡块和锅盖放出热量，由气态变成液态水汇成汤汁，这个过程是放热液化。",
  pitfalls: ["注意气锅本身不加水，气锅里的汤汁全部来自水蒸气液化，不要把汤锅里水的汽化（吸热）与气锅里汤汁的形成（放热液化）混为一谈。"],
  summary: "判断生活烹饪中的物态变化，紧盯题目问的那一样东西（这里是“汤汁”）是由什么状态变成什么状态。"
},

"17": {
  keys: [
    { q: "表盘中央标有“Ω”", src: "题图", m: "$\\Omega$（欧姆）是电阻的单位，说明该仪表用来测量电阻。", at: [[1, "表盘中央标有电阻的单位符号“$\\Omega$”"]] },
    { q: "20 与 30 之间分成 5 小格，指针在 20 左侧第 3 格", src: "题图", m: "刻度从右向左增大，每小格为 $2\\,\\Omega$，读数为 $26\\,\\Omega$。", at: [[2, "每小格代表 $2\\,\\Omega$"], [2, "指针指在 $20\\,\\Omega$ 左侧第 3 小格处"]] },
    { goal: true, q: "测量结果", m: "填空后没有印单位，读数必须带上单位 $\\Omega$。" }
  ],
  crux: 2,
  end: [2, "$20\\,\\Omega+3\\times2\\,\\Omega=26\\,\\Omega$"],
  answer: "电阻；26Ω",
  knowledge: [
    { name: "电学仪表的识别与读数", content: "表盘标有“A”测电流，标有“V”测电压，标有“$\\Omega$”测电阻；读数前要先看清刻度的增大方向和该区间的分度值。" }
  ],
  idea: "先根据表盘中间的单位符号“$\\Omega$”确定测量的物理量，再看清刻度是从右向左增大的，算出 20 到 30 之间每小格的分度值后读数。",
  steps: [
    { title: "判断测量的物理量", work: ["表盘中央标有电阻的单位符号“$\\Omega$”（欧姆），所以这种仪表是用来测量**电阻**的。"] },
    { title: "读取示数", work: ["刻度盘上的数字从右向左依次为 0、5、10、15、20、30、40、50、100、200、$\\infty$，是从右向左增大的。", "观察 20 到 30 这一段：共分成 5 小格，所以该段每小格代表 $2\\,\\Omega$。", "指针指在 $20\\,\\Omega$ 左侧第 3 小格处（也是 $30\\,\\Omega$ 右侧第 2 小格处），因此测量结果为 $20\\,\\Omega+3\\times2\\,\\Omega=26\\,\\Omega$。"], why: "欧姆表的刻度不均匀，不能拿 0～5 或 10～20 的分度值来套用，必须数指针所在区间（20～30）的格数。" }
  ],
  check: "从 $30\\,\\Omega$ 往右退 2 格：$30\\,\\Omega-2\\times2\\,\\Omega=26\\,\\Omega$，读数一致。",
  pitfalls: ["忘记欧姆表刻度从右向左增大，误从左往右读成 34 Ω。", "没有细数 20 和 30 之间的 5 个小格，随手估读成 25 Ω。", "横线后面没有印单位，只填“26”不写“Ω”会扣分。"],
  summary: "陌生仪表读数三步走：看单位定物理量、看数字定递增方向、数指针所在区间格数算分度值。"
},

"18": {
  keys: [
    { q: "图 A 两气门关闭、活塞向上运动", src: "题图", m: "两气门都关、活塞向上压缩气体，是压缩冲程。", at: [[1, "图 A：两气门关闭，曲轴顺时针转动带动活塞向上运动"]] },
    { q: "图 C 两气门关闭、火花塞点火、活塞向下运动", src: "题图", m: "火花塞点燃燃气推动活塞向下做功，把内能转化为机械能。", at: [[2, "图 C：两气门关闭，火花塞产生电火花，活塞向下运动"]] },
    { goal: true, q: "将内能转化为机械能的冲程", m: "四个冲程中只有做功冲程把内能转化为机械能。" }
  ],
  crux: 2,
  answer: "A；C",
  knowledge: [
    { name: "四冲程汽油机的判断与能量转化", content: "一看气门，二看活塞运动方向：进气门开、活塞向下是吸气冲程；两气门关、活塞向上是压缩冲程（机械能 $\\to$ 内能）；两气门关、火花塞点火、活塞向下是做功冲程（内能 $\\to$ 机械能）；排气门开、活塞向上是排气冲程。" }
  ],
  idea: "先根据四幅图底部的曲轴转向箭头判断活塞向上还是向下运动，再结合进气门、排气门的开闭和火花塞是否点火逐一识别四个冲程。",
  steps: [
    { title: "找出压缩冲程", work: ["图 A：两气门关闭，曲轴顺时针转动带动活塞向上运动，压缩气缸内的油气混合物，是**压缩冲程**（机械能转化为内能）。", "对照另两幅单气门打开的图：图 B 进气门关闭、排气门打开且活塞向上运动，是排气冲程；图 D 进气门打开、排气门关闭且活塞向下运动，是吸气冲程。"] },
    { title: "找出将内能转化为机械能的冲程", work: ["图 C：两气门关闭，火花塞产生电火花，活塞向下运动，高温高压燃气推动活塞对外做功，是**做功冲程**，将内能转化为机械能。"] }
  ],
  pitfalls: ["把压缩冲程和做功冲程的能量转化记反：压缩冲程是机械能转化为内能，做功冲程才是内能转化为机械能。"],
  summary: "识别汽油机冲程抓两招：单门开是吸气或排气，双门关看活塞（上压下做功，做功还带电火花）。"
},

"19": {
  keys: [
    { q: "a、c分别与弧形电阻丝的两端相连，b与金属滑片相连", m: "电位器实质是滑动变阻器，接入 b 和两端之一才能改变连入电阻丝的长度。", at: [[1, "电位器实质是一个滑动变阻器"]] },
    { q: "为了使电位器达到调光的目的", m: "要改变通过灯泡的电流来调亮暗，电位器必须与灯泡串联。", at: [[1, "必须与灯泡**串联**"]] },
    { q: "将b、c两点接入电路", m: "接入电路的是滑片与 c 接线柱之间的右侧那段弧形电阻丝。", at: [[2, "接入电路的是滑片与 c 端之间的右侧弧形电阻丝"]] },
    { q: "顺时针转动旋钮", m: "滑片向 c 端靠近，接入电阻丝变短、阻值变小、电流变大。", at: [[2, "顺时针转动旋钮时，滑片沿弧形电阻丝向 c 端滑动"]] }
  ],
  crux: 2,
  answer: "串联；变大",
  knowledge: [
    { name: "电位器（滑动变阻器）的工作原理", content: "通过改变接入电路中电阻丝的长度来改变电阻大小，与被调光的灯泡串联后即可改变电路中的电流。" }
  ],
  idea: "先根据调光原理确定串联连接，再在图乙里标出 b、c 之间的导电路径，看顺时针转动旋钮时 b、c 间接入的弧形电阻丝变长还是变短。",
  figures: [
    { svg: figQ19, caption: "电位器接入 b、c 两接线柱时的导电路径：顺时针转动旋钮，红段变短", legend: [{ color: "#e11d48", style: "solid", label: "接入电路的 b、c 间弧形电阻丝及导电路径" }, { color: "#2563eb", style: "solid", label: "旋钮顺时针转动方向（滑片靠近 c 端）" }] }
  ],
  steps: [
    { title: "判断电位器与灯泡的连接方式", work: ["电位器实质是一个滑动变阻器，要通过改变自身电阻来改变通过灯泡的电流，必须与灯泡**串联**。"], why: "如果电位器与灯泡并联，并联电路各支路互不影响，调节电位器不会改变通过灯泡的电流，无法调光。" },
    { title: "判断顺时针转动时电流的变化", work: ["将 b、c 两点接入电路时，接入电路的是滑片与 c 端之间的右侧弧形电阻丝（图中红色粗弧线）。", "顺时针转动旋钮时，滑片沿弧形电阻丝向 c 端滑动，接入电路的电阻丝长度变短，电阻变小。", "电源电压不变，电路总电阻变小，由 $I=\\dfrac{U}{R}$ 可知，通过灯泡的电流**变大**。"] }
  ],
  pitfalls: ["只凭平时拧音量旋钮的习惯去猜，不看题目接的是哪两个接线柱。若改接 a、b 两点，顺时针转动时电流反而会变小。"],
  summary: "分析电位器先描出接入电路的那一段弧形电阻丝，再看旋转方向让这一段变长还是变短。"
},

"20": {
  keys: [
    { q: "照明灯和换气扇", m: "照明灯用灯泡符号表示，换气扇用电动机符号“M”表示。", at: [[1, "照明灯（灯泡）与换气扇（电动机 M）"]] },
    { q: "各自独立工作", m: "照明灯和换气扇一个工作时另一个可以不工作、互不影响，说明必须并联，且各自有独立开关。", at: [[1, "必须**并联**"], [2, "在两条支路中分别串联一个开关"]] },
    { q: "同时工作", m: "两个支路开关都闭合时，两条支路同时接通，照明灯和换气扇同时工作。", at: [[2, "两个开关同时闭合时照明灯和换气扇同时工作"]] },
    { goal: true, q: "符合此要求的电路图", m: "画在题目给出的 220 V 电源两端，元件符号规范、节点画实心圆点。" }
  ],
  crux: 1,
  answer: "将照明灯（灯泡）与换气扇（电动机M）并联在220V电源两端，并在两条支路中分别串联一个控制开关（详见参考作图）",
  knowledge: [
    { name: "按工作要求设计并联电路", content: "两个用电器既能各自独立工作又能同时工作，说明两个用电器互不影响，应并联连接，且每条支路各串联一个控制开关。" }
  ],
  idea: "由“各自独立工作、也能同时工作”确定两用电器并联，再给每条支路配一个独立开关，最后接入 220 V 电源两端。",
  figures: [
    { svg: figQ20, caption: "卫生间照明灯 L 与换气扇 M 并联，开关 S₁、S₂ 分别控制各自支路" }
  ],
  steps: [
    { title: "确定用电器的连接方式", work: ["照明灯（灯泡）与换气扇（电动机 M）需要能够各自独立工作、互不影响，所以照明灯和换气扇必须**并联**。"] },
    { title: "确定开关的位置", work: ["为了分别控制照明灯和换气扇的通断，应在两条支路中分别串联一个开关（$\\text{S}_1$ 控制照明灯 L，$\\text{S}_2$ 控制换气扇 M）：只闭合 $\\text{S}_1$ 时只有灯亮，只闭合 $\\text{S}_2$ 时只有换气扇转，两个开关同时闭合时照明灯和换气扇同时工作。"] },
    { title: "规范连接 220 V 电源", work: ["把两条支路的两端分别连接在一起（导线交叉连接处画实心圆点），再引出两根干路导线接到题目给出的 220 V 电源两个接线端上。"] }
  ],
  check: "逐一核对三种工作状态：只闭合 $\\text{S}_1$，只有照明灯亮；只闭合 $\\text{S}_2$，只有换气扇转；$\\text{S}_1$、$\\text{S}_2$ 都闭合，灯亮且换气扇转；两开关互不干扰。",
  scoring: ["参考分法（共 3 分）：灯泡和电动机 M 符号规范并正确并联 1 分；两条支路各串联一个独立开关 1 分；与 220 V 电源连接完整无断线且节点清晰 1 分。"],
  pitfalls: ["把一个开关画在干路上。如果把开关画在干路上，断开该开关时灯和换气扇都会停，另一个用电器就无法独立工作。", "把换气扇画成电阻符号。换气扇靠电动机带动扇叶转动，电路符号是圆圈里写大写字母 M。"],
  summary: "两用电器“互不影响、各自独立工作”就是并联且各支路各配一个开关。"
},

"21": {
  keys: [
    { q: "光控开关S₁在天黑时自动闭合", m: "天黑时 $\\text{S}_1$ 闭合，白天 $\\text{S}_1$ 断开。", at: [[1, "天黑时 $\\text{S}_1$ 闭合"]] },
    { q: "声控开关S₂在有人走近发出声音时自动闭合", m: "有人发声时 $\\text{S}_2$ 闭合，无人时 $\\text{S}_2$ 断开。", at: [[1, "有人发声时 $\\text{S}_2$ 闭合"]] },
    { q: "只有在夜间有人走近时才会发光，其余时间均不发光", m: "必须两个开关同时闭合灯才亮，任意一个断开灯都不亮，说明 $\\text{S}_1$、$\\text{S}_2$ 与灯泡三者串联。", at: [[1, "只有两个条件同时满足，灯泡才发光"], [2, "$\\text{S}_1$、$\\text{S}_2$ 与灯泡 L 顺次串联"]] },
    { goal: true, q: "符合此要求的电路图", m: "将 $\\text{S}_1$、$\\text{S}_2$ 和灯泡串接在 220 V 电源两端，标出 $\\text{S}_1$、$\\text{S}_2$。" }
  ],
  crux: 1,
  answer: "将光控开关S₁、声控开关S₂与照明灯（灯泡）顺次串联，接入220V电源两端（详见参考作图）",
  knowledge: [
    { name: "按工作要求设计串联开关电路", content: "只有多个开关同时闭合用电器才工作、断开其中任意一个用电器就停止工作时，这些开关与用电器必须串联。" }
  ],
  idea: "判断两个开关是串联还是并联：只要看“两个条件必须同时满足”还是“满足其中一个就行”，本题必须同时满足，所以串联。",
  figures: [
    { svg: figQ21, caption: "光控开关 S₁、声控开关 S₂ 与照明灯 L 顺次串联接入 220 V 电源" }
  ],
  steps: [
    { title: "判断开关和灯泡的连接方式", work: ["天黑时 $\\text{S}_1$ 闭合、有人发声时 $\\text{S}_2$ 闭合；只有两个条件同时满足，灯泡才发光，白天有人发声（$\\text{S}_1$ 断、$\\text{S}_2$ 合）或夜间无人发声（$\\text{S}_1$ 合、$\\text{S}_2$ 断）时灯都不亮，说明两个开关相互制约，必须串联。"] },
    { title: "规范绘制电路图", work: ["将 $\\text{S}_1$、$\\text{S}_2$ 与灯泡 L 顺次串联在一条闭合回路中，两端接到 220 V 电源接线端上，并标注 $\\text{S}_1$、$\\text{S}_2$。"] }
  ],
  check: "逐一检验四种情况：白天无人（两开关都断）灯不亮；白天有人（$\\text{S}_1$ 断、$\\text{S}_2$ 合）电路仍断开，灯不亮；夜间无人（$\\text{S}_1$ 合、$\\text{S}_2$ 断）电路仍断开，灯不亮；夜间有人（两开关都闭合）电路接通，灯发光。",
  scoring: ["参考分法（共 3 分）：光控开关 $\\text{S}_1$、声控开关 $\\text{S}_2$ 和灯泡三者串联连接正确 2 分；电路符号规范、标清 $\\text{S}_1$ 和 $\\text{S}_2$ 且与 220 V 电源连接完整 1 分。"],
  pitfalls: ["把 $\\text{S}_1$ 和 $\\text{S}_2$ 画成并联。如果并联，白天只要有人发出声音，电流就能经过 $\\text{S}_2$ 使灯发光，无法实现节能。"],
  summary: "多个开关“全闭合才通电、断一个就断电”画串联；“闭合任意一个就通电”画并联。"
},

"22": {
  keys: [
    { q: "消耗了汽油2kg", m: "汽油的质量 $m_{\\text{油}}=2\\,\\text{kg}$。", at: [[1, "$m_{\\text{油}}=2\\,\\text{kg}$"]] },
    { q: "汽油的热值为4.2×10⁷J/kg", m: "每千克汽油完全燃烧放出 $4.2\\times10^7\\,\\text{J}$ 热量，代入 $Q_{\\text{放}}=m_{\\text{油}}q$。", at: [[1, "$q=4.2\\times10^7\\,\\text{J/kg}$"]] },
    { q: "约占汽油完全燃烧放出热量的50%", m: "废气带走的能量等于第（1）问总热量乘 $50\\%$。", at: [[2, "废气带走的能量占总热量的 $50\\%$"]] },
    { q: "全部被水吸收", m: "没有热量散失，水吸收的热量 $Q_{\\text{吸}}$ 等于废气带走的能量 $E_{\\text{废}}$。", at: [[3, "$Q_{\\text{吸}}=E_{\\text{废}}=4.2\\times10^7\\,\\text{J}$"]] },
    { q: "温度升高50℃", m: "水的温度变化量 $\\Delta t=50\\,^\\circ\\text{C}$，不是末温。", at: [[3, "$\\Delta t=50\\,^\\circ\\text{C}$"]] },
    { goal: true, q: "使多少千克的水", m: "用 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 变形求水的质量 $m_{\\text{水}}$。" }
  ],
  crux: 3,
  end: [3, "$m_{\\text{水}}=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}\\Delta t}=\\dfrac{4.2\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times50\\,^\\circ\\text{C}}=200\\,\\text{kg}$"],
  answer: "（1）8.4×10⁷J；（2）4.2×10⁷J；（3）200kg",
  knowledge: [
    { name: "燃料完全燃烧放热公式", content: "$Q_{\\text{放}}=mq$，$m$ 是燃料质量（单位 $\\text{kg}$），$q$ 是燃料热值（单位 $\\text{J/kg}$）。" },
    { name: "物体的吸热公式", content: "$Q_{\\text{吸}}=c m \\Delta t$，$c$ 是比热容，$\\Delta t$ 是物体升高的温度，求质量时变形为 $m=\\dfrac{Q_{\\text{吸}}}{c\\Delta t}$。" }
  ],
  idea: "三问环环相扣：先由汽油质量和热值算出完全燃烧放出的总热量 $Q_{\\text{放}}$，再乘 $50\\%$ 得到废气带走的能量 $E_{\\text{废}}$，最后令 $Q_{\\text{吸}}=E_{\\text{废}}$ 求出水的质量。",
  steps: [
    { title: "第（1）问：求汽油完全燃烧放出的热量", work: ["已知 $m_{\\text{油}}=2\\,\\text{kg}$，$q=4.2\\times10^7\\,\\text{J/kg}$。", "$Q_{\\text{放}}=m_{\\text{油}}q=2\\,\\text{kg}\\times4.2\\times10^7\\,\\text{J/kg}=8.4\\times10^7\\,\\text{J}$"], why: "汽油是液体燃料，已知质量和热值，直接用 $Q_{\\text{放}}=mq$ 计算。" },
    { title: "第（2）问：求废气带走的能量", work: ["废气带走的能量占总热量的 $50\\%$：", "$E_{\\text{废}}=50\\%\\times Q_{\\text{放}}=50\\%\\times8.4\\times10^7\\,\\text{J}=4.2\\times10^7\\,\\text{J}$"] },
    { title: "第（3）问：求水的质量", work: ["废气带走的能量全部被水吸收，所以 $Q_{\\text{吸}}=E_{\\text{废}}=4.2\\times10^7\\,\\text{J}$，已知 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，$\\Delta t=50\\,^\\circ\\text{C}$。", "由 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 得：$m_{\\text{水}}=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}\\Delta t}=\\dfrac{4.2\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times50\\,^\\circ\\text{C}}=200\\,\\text{kg}$", "答：（1）汽油完全燃烧放出的热量是 $8.4\\times10^7\\,\\text{J}$；（2）废气带走的能量是 $4.2\\times10^7\\,\\text{J}$；（3）可以使 $200\\,\\text{kg}$ 的水温度升高 $50\\,^\\circ\\text{C}$。"], why: "分子 $4.2\\times10^7$ 与分母中的 $4.2\\times10^3$ 先约去 $4.2$ 得 $10^4$，再除以 $50$ 得 $200$，计算更不易出错。" }
  ],
  check: "回代检验：$Q_{\\text{吸}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times200\\,\\text{kg}\\times50\\,^\\circ\\text{C}=4.2\\times10^7\\,\\text{J}$，正好等于 $E_{\\text{废}}$，且为 $Q_{\\text{放}}$ 的 $50\\%$。",
  scoring: ["参考分法（共 6 分）：第（1）问写出 $Q_{\\text{放}}=mq$、代入并求出 $8.4\\times10^7\\,\\text{J}$ 得 2 分；第（2）问列式求出 $4.2\\times10^7\\,\\text{J}$ 得 2 分；第（3）问写出 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 变形公式、代入并求出 $200\\,\\text{kg}$ 得 2 分。"],
  pitfalls: ["第（3）问直接拿第（1）问的 $8.4\\times10^7\\,\\text{J}$ 代入，没看清题目说的是“废气带走的能量（$E_{\\text{废}}$）全部被水吸收”。", "科学记数法指数相除容易算错：计算 $\\dfrac{4.2\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times50\\,^\\circ\\text{C}}$ 时，$10^7$ 除以 $10^3$ 得 $10^4$（即 10000），再除以 50 得 $200\\,\\text{kg}$，不要算成 $20\\,\\text{kg}$ 或 $2000\\,\\text{kg}$。"],
  summary: "热学综合计算按能量传递链一步步算：先算燃烧放热 $Q_{\\text{放}}=mq$，再按比例找被吸收的热量 $Q_{\\text{吸}}$，最后用 $Q_{\\text{吸}}=cm\\Delta t$ 求解。"
},

"23": {
  keys: [
    { q: "R₁ 与 R₂ 串联，电压表并联在 R₁ 两端", src: "题图", m: "串联电流处处相等，电压表读数 2 V 就是 $R_1$ 两端的电压 $U_1$。", at: [[1, "电阻 $R_1$ 与 $R_2$ 串联"], [1, "电压表并联在 $R_1$ 两端"]] },
    { q: "电流表和电压表的读数分别是0.2A和2V", m: "$I=0.2\\,\\text{A}$，$U_1=2\\,\\text{V}$。", at: [[1, "$I_1=I=0.2\\,\\text{A}$，$U_1=2\\,\\text{V}$"]] },
    { q: "R₂的电阻是20Ω", m: "通过 $R_2$ 的电流也是 $0.2\\,\\text{A}$，用 $U_2=I_2R_2$ 算 $R_2$ 两端电压。", at: [[2, "$R_2=20\\,\\Omega$"]] },
    { goal: true, q: "电源电压是多少", m: "串联电路总电压等于 $U_1$ 与 $U_2$ 之和。" }
  ],
  crux: 1,
  end: [3, "$U=U_1+U_2=2\\,\\text{V}+4\\,\\text{V}=6\\,\\text{V}$"],
  answer: "（1）10Ω；（2）4V；（3）6V",
  knowledge: [
    { name: "欧姆定律", content: "$I=\\dfrac{U}{R}$，变形得 $R=\\dfrac{U}{I}$ 和 $U=IR$。使用时 $U$、$I$、$R$ 必须对应同一段导体、同一时刻。" },
    { name: "串联电路的电流与电压规律", content: "串联电路电流处处相等（$I=I_1=I_2$），总电压等于各部分电压之和（$U=U_1+U_2$）。" }
  ],
  idea: "先从电路图确认 $R_1$ 与 $R_2$ 串联、电压表测 $R_1$ 的电压，再用欧姆定律依次算出 $R_1$、$U_2$，最后相加得到电源电压 $U$。",
  figures: [
    { svg: figQ23, caption: "第 23 题电路数据标注图：R₁ 与 R₂ 串联，电压表测 R₁ 两端电压", legend: [{ color: "#e11d48", style: "solid", label: "串联电流方向（处处相等 $I=0.2\\,\\text{A}$）" }, { color: "#2563eb", style: "solid", label: "电压表测 $R_1$ 两端电压 $U_1=2\\,\\text{V}$" }] }
  ],
  steps: [
    { title: "第（1）问：求 R₁ 的电阻", work: ["由题图可知，电阻 $R_1$ 与 $R_2$ 串联，电压表并联在 $R_1$ 两端，电流表测电路电流，所以 $I_1=I=0.2\\,\\text{A}$，$U_1=2\\,\\text{V}$。", "由 $I=\\dfrac{U}{R}$ 得：$R_1=\\dfrac{U_1}{I_1}=\\dfrac{2\\,\\text{V}}{0.2\\,\\text{A}}=10\\,\\Omega$"] },
    { title: "第（2）问：求 R₂ 两端电压", work: ["串联电路电流处处相等，所以通过 $R_2$ 的电流 $I_2=I=0.2\\,\\text{A}$，已知 $R_2=20\\,\\Omega$。", "由 $I=\\dfrac{U}{R}$ 得：$U_2=I_2R_2=0.2\\,\\text{A}\\times20\\,\\Omega=4\\,\\text{V}$"] },
    { title: "第（3）问：求电源电压", work: ["串联电路总电压等于各部分电路两端电压之和：", "$U=U_1+U_2=2\\,\\text{V}+4\\,\\text{V}=6\\,\\text{V}$", "答：（1）$R_1$ 的电阻是 $10\\,\\Omega$；（2）$R_2$ 两端电压是 $4\\,\\text{V}$；（3）电源电压是 $6\\,\\text{V}$。"] }
  ],
  check: "另解验算：总电阻 $R_{\\text{总}}=R_1+R_2=10\\,\\Omega+20\\,\\Omega=30\\,\\Omega$，电源电压 $U=IR_{\\text{总}}=0.2\\,\\text{A}\\times30\\,\\Omega=6\\,\\text{V}$，结果一致。",
  scoring: ["参考分法（共 6 分）：第（1）问写出 $R_1=\\dfrac{U_1}{I_1}$、代入带单位数据并得出 $10\\,\\Omega$ 得 2 分；第（2）问写出 $U_2=I_2R_2$、代入并得出 $4\\,\\text{V}$ 得 2 分；第（3）问写出 $U=U_1+U_2$ 并得出 $6\\,\\text{V}$ 得 2 分。"],
  pitfalls: ["把电压表的读数 $2\\,\\text{V}$ 误当成电源电压。看清电压表的两根引线只接在 $R_1$ 的左右两端，所以电压表只测 $R_1$ 两端的电压。"],
  summary: "串联欧姆定律计算：先认清电压表测哪一段，再抓“同一导体同下标”套用 $I=\\dfrac{U}{R}$，最后用 $U=U_1+U_2$ 求总电压。"
},

"24": {
  keys: [
    { q: "电源电压恒定", m: "闭合 $\\text{S}_1$ 前后，电源电压 $U$ 不变，通过 $R_1$ 的电流仍为 $0.2\\,\\text{A}$。", at: [[2, "因为电源电压恒定且并联电路各支路互不影响，通过 $R_1$ 的电流仍为 $I_1=0.2\\,\\text{A}$"]] },
    { q: "R₁=30Ω", m: "结合只有 $R_1$ 接入时的电流 $0.2\\,\\text{A}$，可直接算出电源电压。", at: [[1, "$R_1=30\\,\\Omega$"]] },
    { q: "当S闭合，S₁断开时，电流表的示数为0.2A", m: "此时只有 $R_1$ 接入电路，$I_1=0.2\\,\\text{A}$。", at: [[1, "$I_1=0.2\\,\\text{A}$"]] },
    { q: "当S、S₁都闭合时，电流表的示数为0.5A", m: "此时两电阻并联，电流表测干路总电流 $I=0.5\\,\\text{A}$。", at: [[2, "干路总电流 $I=0.5\\,\\text{A}$"]] },
    { q: "R₁ 与 R₂ 并联，电流表在干路上，S₁ 在 R₂ 支路上", src: "题图", m: "$\\text{S}_1$ 只控制 $R_2$ 支路；两开关都闭合时干路电流等于两支路电流之和。", at: [[2, "$R_1$ 与 $R_2$ 并联"]] },
    { goal: true, q: "R₂的阻值", m: "先求出通过 $R_2$ 的支路电流 $I_2$，再用 $R_2=\\dfrac{U}{I_2}$ 求解。" }
  ],
  crux: 2,
  end: [3, "$R_2=\\dfrac{U_2}{I_2}=\\dfrac{6\\,\\text{V}}{0.3\\,\\text{A}}=20\\,\\Omega$"],
  answer: "（1）6V；（2）20Ω",
  knowledge: [
    { name: "并联电路的电流与电压规律", content: "并联电路各支路两端的电压都等于电源电压（$U=U_1=U_2$），各支路用电器互不影响；干路电流等于各支路电流之和（$I=I_1+I_2$）。" },
    { name: "欧姆定律的应用", content: "对每一条支路单独使用 $I=\\dfrac{U}{R}$，注意电压、电流、电阻的下标一一对应。" }
  ],
  idea: "先看开关：只闭合 S 时电路只有 $R_1$，直接算电源电压 $U$；再闭合 $\\text{S}_1$ 后变成并联，利用 $R_1$ 支路电流不变，从干路电流里减去 $I_1$ 得到 $I_2$，最后求 $R_2$。",
  figures: [
    { svg: figQ24, caption: "S、S₁ 都闭合时的并联电路：电流表在干路测总电流 0.5 A，两支路分流互不影响", legend: [{ color: "#e11d48", style: "solid", label: "通过 $R_1$ 支路的电流 $I_1=0.2\\,\\text{A}$" }, { color: "#2563eb", style: "solid", label: "通过 $R_2$ 支路的电流 $I_2=0.3\\,\\text{A}$" }] }
  ],
  steps: [
    { title: "第（1）问：求电源电压", work: ["当 S 闭合、$\\text{S}_1$ 断开时，$R_2$ 所在支路断开，电路中只有 $R_1$ 接入，电流表测通过 $R_1$ 的电流 $I_1=0.2\\,\\text{A}$，已知 $R_1=30\\,\\Omega$。", "由 $I=\\dfrac{U}{R}$ 得电源电压：$U=I_1R_1=0.2\\,\\text{A}\\times30\\,\\Omega=6\\,\\text{V}$"] },
    { title: "第（2）问第一步：求通过 R₂ 的电流", work: ["当 S、$\\text{S}_1$ 都闭合时，$R_1$ 与 $R_2$ 并联，电流表在干路上，测得干路总电流 $I=0.5\\,\\text{A}$。", "因为电源电压恒定且并联电路各支路互不影响，通过 $R_1$ 的电流仍为 $I_1=0.2\\,\\text{A}$。", "由并联电路干路电流等于各支路电流之和得：$I_2=I-I_1=0.5\\,\\text{A}-0.2\\,\\text{A}=0.3\\,\\text{A}$"], why: "并联一条新支路不会改变原有支路两端的电压，所以 $R_1$ 支路电流保持 $0.2\\,\\text{A}$ 不变，多出来的 $0.3\\,\\text{A}$ 全部流过 $R_2$。" },
    { title: "第（2）问第二步：求 R₂ 的阻值", work: ["并联电路各支路两端电压都等于电源电压，即 $U_2=U=6\\,\\text{V}$。", "由 $I=\\dfrac{U}{R}$ 得：$R_2=\\dfrac{U_2}{I_2}=\\dfrac{6\\,\\text{V}}{0.3\\,\\text{A}}=20\\,\\Omega$", "答：（1）电源电压为 $6\\,\\text{V}$；（2）$R_2$ 的阻值为 $20\\,\\Omega$。"] }
  ],
  check: "验算干路总电流：两支路电流之和 $I_1+I_2=\\dfrac{6\\,\\text{V}}{30\\,\\Omega}+\\dfrac{6\\,\\text{V}}{20\\,\\Omega}=0.2\\,\\text{A}+0.3\\,\\text{A}=0.5\\,\\text{A}$，与题干所给电流表示数一致。",
  scoring: ["参考分法（共 6 分）：第（1）问写出 $U=I_1R_1$、代入并求出 $6\\,\\text{V}$ 得 2 分；第（2）问正确求出 $I_2=0.3\\,\\text{A}$ 得 2 分，写出 $R_2=\\dfrac{U_2}{I_2}$ 并求出 $20\\,\\Omega$ 得 2 分。"],
  pitfalls: ["求 $R_2$ 时直接拿干路总电流 $0.5\\,\\text{A}$ 代入算出 $12\\,\\Omega$。$12\\,\\Omega$ 是并联后的总电阻，不是 $R_2$ 的阻值。"],
  summary: "并联开关切换题紧抓“支路互不影响”：新增电流就是新闭合支路的电流，再用电源电压除以该支路电流求阻值。"
},

"25": {
  keys: [
    { q: "先调整固定", m: "酒精灯实验装置一律按自下而上的顺序组装，先定铁圈再定铁杆。", at: [[1, "实验装置应按**自下而上**的顺序组装"]] },
    { q: "选用的实验装置相同，但水开始沸腾的时刻不同", m: "酒精灯加热快慢相同且图 B 中初温、沸点都相同，用时不同说明水的质量不同。", at: [[2, "两条线的起点（初温）和沸点（$98\\,^\\circ\\text{C}$）都相同"]] },
    { q: "图 B 中水沸腾时温度保持 98℃ 不变", src: "题图 B", m: "沸点 $98\\,^\\circ\\text{C}$ 低于 $100\\,^\\circ\\text{C}$，说明当地气压低于 1 个标准大气压。", at: [[3, "图 B 中水沸腾时温度保持在 $98\\,^\\circ\\text{C}$ 不变"]] },
    { q: "减少将水加热至沸腾的时间", m: "需要减少水升温吸收的热量或减少散热损失。", at: [[4, "减少将水加热至沸腾的时间"]] }
  ],
  crux: 2,
  answer: "（1）铁圈；停表（秒表、手表等计时表）；（2）C；质量；（3）实验时的气压低于1个标准大气压；（4）AB",
  knowledge: [
    { name: "水的沸腾实验特点", content: "水沸腾时内部和表面同时剧烈汽化，气泡上升过程中体积由小变大；继续吸热但温度保持沸点不变。" },
    { name: "沸点与气压的关系", content: "1 个标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$；液体的沸点随液面上方气压的降低而降低。" }
  ],
  idea: "按四小问依次解决：装置安装顺序与计时器材 $\\to$ 沸腾气泡特征与图像斜率差异 $\\to$ 沸点与气压关系 $\\to$ 缩短加热时间的措施。",
  steps: [
    { title: "第（1）问：安装顺序与缺少的测量工具", work: ["实验装置应按**自下而上**的顺序组装：先根据酒精灯外焰高度调整固定放置石棉网的**铁圈**，放好烧杯后再调整悬挂温度计的铁杆，使温度计玻璃泡浸没在水中且不碰杯底杯壁。", "要绘制温度随时间变化的沸腾图像，图 A 中已有温度计测温度，还缺少测量加热时间的工具，即**停表**（或秒表）。"], why: "如果先固定铁杆再放酒精灯，外焰高度对不上石棉网，就得全部拆掉重调。" },
    { title: "第（2）问：沸腾时的气泡与 a、b 图像差异", work: ["水沸腾时整杯水温度都达到沸点，气泡上升过程中周围的水不断汽化、水蒸气进入气泡且水压减小，所以气泡上升时**由小变大**，对应图 **C**（图 D 气泡上升变小是沸腾前现象）。", "观察图 B 中 a（粗实线）和 b（细实线）：两条线的起点（初温）和沸点（$98\\,^\\circ\\text{C}$）都相同，实验装置相同说明酒精灯加热快慢相同，但 b 用时 $t_2$ 比 a 用时 $t_1$ 长，说明 b 组水吸收的热量更多，原因是水的**质量**不同（b 组水的质量更大）。"] },
    { title: "第（3）问：沸点低于 100℃ 的原因", work: ["图 B 中水沸腾时温度保持在 $98\\,^\\circ\\text{C}$ 不变，低于 1 个标准大气压下水的沸点 $100\\,^\\circ\\text{C}$。", "液体的沸点随气压降低而降低，所以原因可能是**实验时的气压低于 1 个标准大气压**。"] },
    { title: "第（4）问：缩短加热时间的措施", work: ["要减少将水加热至沸腾的时间，可以让水少吸热或减少热量散失：", "A 选用初温较高的水，需要升高的温度变小，加热时间缩短（可行）；B 给烧杯加纸盖能减少热量散失，加热时间缩短（可行）；C 增大水的质量会使升温所需热量增多，加热时间变长（不可行）。因此选 **AB**。"] }
  ],
  scoring: ["参考分法（共 8 分）：第（1）问每空 1 分，共 2 分；第（2）问每空 1 分，共 2 分；第（3）问 2 分；第（4）问全对 2 分（漏选可酌情得 1 分，错选不得分）。"],
  pitfalls: ["把图 C（沸腾时，气泡越往上越大）和图 D（沸腾前，气泡越往上越小）记反。", "第（1）问问的是“测量工具”，不能填火柴、搅拌器或天平，实验过程必须测量的是加热时间，填停表或秒表。"],
  summary: "观察水沸腾实验必记四条：自下而上装、沸腾气泡下小上大、气压越低沸点越低、少水高温加盖省时间。"
},

"26": {
  keys: [
    { q: "初温都相同的沙子和水", m: "控制变量法还必须控制沙子和水的质量相同，不能只控制体积相同。", at: [[1, "必须控制沙子和水的**质量**和初温都相同"]] },
    { q: "用两个完全相同的酒精灯加热", m: "转换法：相同时间内，两个完全相同的酒精灯放热相同，沙子和水吸收的热量相同。", at: [[2, "两个完全相同的酒精灯加热相同时间（都是 5 min），沙子和水吸收的热量是**相同**的"]] },
    { q: "用玻璃棒不断搅拌", m: "沙子导热慢，搅拌可以让沙子和水各处受热均匀。", at: [[1, "目的是**使水和沙子受热均匀**"]] },
    { q: "温度计液柱在 50℃ 上方第 2 格", src: "题图乙", m: "分度值为 $1\\,^\\circ\\text{C}$，示数为 $52\\,^\\circ\\text{C}$。", at: [[2, "50 刻度线上方第 2 小格，读数为 **52**"]] },
    { q: "前 4 min 沙子每分钟升温 8℃，水每分钟升温 2℃", src: "题干表格", m: "升高相同温度时，水需要更长的加热时间，说明水的吸热能力更强、沙子小于水。", at: [[3, "都从 $12\\,^\\circ\\text{C}$ 升到 $22\\,^\\circ\\text{C}$"]] }
  ],
  crux: 2,
  answer: "（1）质量；使水和沙子受热均匀；（2）52；错误；（3）不同；小于",
  knowledge: [
    { name: "探究不同物质吸热能力的实验方法", content: "控制变量法：取质量和初温都相同的不同物质；转换法：用完全相同的加热器加热，通过加热时间长短来表示物质吸收热量的多少。" }
  ],
  idea: "紧扣“控制质量相同”和“加热时间代表吸热多少”两条主线，结合温度计读数和表中数据回答三小问。",
  figures: [
    { svg: figQ26, caption: "由表中数据画出的温度—时间图像：两种方法都说明沙子的吸热能力小于水", legend: [{ color: "#e11d48", style: "dashed", label: "加热 5 min（吸热相同）：沙子升到 52℃，水升到 22℃" }, { color: "#2563eb", style: "dashed", label: "升到 22℃（升温相同）：沙子需 1.25 min，水需 5 min" }] }
  ],
  steps: [
    { title: "第（1）问：控制变量与搅拌目的", work: ["比较沙子和水的吸热能力，必须控制沙子和水的**质量**和初温都相同。", "沙子导热性能较差，加热过程中用玻璃棒不断搅拌，目的是**使水和沙子受热均匀**，避免局部过热导致温度计读数不准。"] },
    { title: "第（2）问：温度计读数与辨析观点", work: ["看图乙温度计：刻度由下向上增大（40、50、60），40 到 50 之间分 10 小格，分度值为 $1\\,^\\circ\\text{C}$；液柱上表面在 50 刻度线上方第 2 小格，读数为 **52**（横线后已印有 ℃）。", "用两个完全相同的酒精灯加热相同时间（都是 5 min），沙子和水吸收的热量是**相同**的；沙子温度升得更高是因为沙子的吸热能力弱，不是吸收的热量多，所以小明“沙子吸收的热量比水多”的观点是**错误**的。"], why: "本实验用加热时间来衡量吸收热量的多少，加热时间相同就意味着吸收的热量相同。" },
    { title: "第（3）问：分析数据得出结论", work: ["看表格和图像：都从 $12\\,^\\circ\\text{C}$ 升到 $22\\,^\\circ\\text{C}$（升高相同温度 $10\\,^\\circ\\text{C}$），水需要加热 $5\\,\\text{min}$，沙子只需加热 $1.25\\,\\text{min}$（图中蓝色虚线），说明升高相同温度时沙子吸收的热量远少于水。", "因此，沙子和水升高相同温度的情况下的吸热能力是**不同**的，且沙子的吸热能力**小于**水。"] }
  ],
  check: "核对表格规律：沙子 0～4 min 温度依次为 12、20、28、36、44 ℃，每分钟升高 $8\\,^\\circ\\text{C}$，第 5 min 应为 $44\\,^\\circ\\text{C}+8\\,^\\circ\\text{C}=52\\,^\\circ\\text{C}$，与图乙读数一致。",
  scoring: ["参考分法（共 6 分）：第（1）问每空 1 分，共 2 分；第（2）问每空 1 分，共 2 分；第（3）问每空 1 分，共 2 分。"],
  pitfalls: ["第（1）问误填“体积”。沙子和水的密度不同，体积相同时质量并不相同，比较吸热能力必须控制**质量**相同。", "把“温度升得高”等同于“吸收的热量多”，忘记相同加热器加热相同时间吸热相等。"],
  summary: "比较不同物质吸热能力：控质量、看时间代表吸热；相同时间升温少的（或升高相同温度用时长的）吸热能力强。"
},

"27": {
  keys: [
    { q: "电源电压恒为3V，小灯泡正常发光时的电压为2.5V", m: "电压表选 0～3 V 量程（题图已接“3”），实验需调滑动变阻器让电压表示数达到 $2.5\\,\\text{V}$。", at: [[1, "电源电压为 $3\\,\\text{V}$、小灯泡正常发光时电压为 $2.5\\,\\text{V}$"], [2, "使小灯泡两端的电压达到正常发光时的 $2.5\\,\\text{V}$"]] },
    { q: "导线不能交叉", m: "小灯泡左接线柱接电压表“−”走下方，右接线柱接电流表“−”走电压表上方，两线不交叉。", at: [[1, "两根红线完全不交叉"]] },
    { q: "小灯泡不亮，电压表指针偏转明显，电流表无示数", m: "电流表无示数说明开路，电压表偏转明显说明故障在与电压表并联的小灯泡处，即小灯泡开路。", at: [[3, "电流表无示数说明电路存在开路"]] },
    { q: "测得小灯泡正常发光时的电流为0.3A", m: "结合正常发光电压 $2.5\\,\\text{V}$，用 $R=\\dfrac{U}{I}$ 算电阻并保留一位小数。", at: [[4, "$I=0.3\\,\\text{A}$"]] },
    { q: "当电压表示数为0.9V时，小灯泡刚好微微发光", m: "电压降低、灯微微发光，灯丝温度比正常发光时低，电阻随之变小。", at: [[5, "小灯泡只是微微发光，灯丝温度比正常发光时低得多"]] }
  ],
  crux: 1,
  end: [4, "$R=\\dfrac{U}{I}=\\dfrac{2.5\\,\\text{V}}{0.3\\,\\text{A}}\\approx8.3\\,\\Omega$"],
  answer: "（1）如图所示（将小灯泡左接线柱与电压表“−”接线柱相连，将小灯泡右接线柱与电流表“−”接线柱相连，导线不交叉）；（2）改变小灯泡两端的电压；（3）开路；（4）8.3；（5）小",
  knowledge: [
    { name: "伏安法测电阻的电路连接与故障判断", content: "电流表与小灯泡串联、电压表与小灯泡并联，电流均从正接线柱流入、负接线柱流出；若灯泡不亮、电流表无示数而电压表有较大示数，通常是小灯泡开路。" },
    { name: "欧姆定律测电阻与灯丝温度影响", content: "由 $R=\\dfrac{U}{I}$ 计算电阻；金属灯丝的电阻随温度的升高而增大、随温度的降低而减小。" }
  ],
  idea: "先查清实物图里已接好哪些接线柱、空着哪些接线柱，补齐两根不交叉的导线；再依次分析变阻器作用、开路故障、欧姆定律计算以及温度对灯丝电阻的影响。",
  figures: [
    { svg: figQ27, caption: "第 27 题实物电路补连图：黑线为原图已有导线，红线为补画的两根导线", legend: [{ color: "#e11d48", style: "solid", label: "补画导线：①小灯泡左接线柱接电压表“−”；②小灯泡右接线柱接电流表“−”" }] }
  ],
  steps: [
    { title: "第（1）问：补画实物连线", work: ["查看原图已有导线：电源“+” $\\to$ 变阻器左上 $\\to$ 变阻器右下 $\\to$ 电流表“0.6”；电源“−” $\\to$ 开关右 $\\to$ 开关左 $\\to$ 小灯泡左；且电流表“−”已与电压表“3”相连。", "电源电压为 $3\\,\\text{V}$、小灯泡正常发光时电压为 $2.5\\,\\text{V}$，电压表已选用 0～3 V 量程（接“3”）。为了把电流表与小灯泡串联、电压表并联在小灯泡两端且保证正进负出，只需补画两根导线：", "①把小灯泡左接线柱沿下方连到电压表“−”接线柱；②把小灯泡右接线柱沿电压表上方连到电流表“−”接线柱（图中两根红线完全不交叉）。"], why: "接好后电流从电源“+” $\\to$ 变阻器 $\\to$ 电流表“0.6”进、“−”出 $\\to$ 小灯泡右进左出 $\\to$ 开关 $\\to$ 电源“−”；电压表“3”正接线柱接在电流表“−”（与小灯泡右端相连），“−”负接线柱接在小灯泡左端，电流从电压表正接线柱流入、负接线柱流出，满足电表正进负出的要求。" },
    { title: "第（2）问：滑动变阻器的主要作用", work: ["本实验要测量小灯泡正常发光时的电阻，滑动变阻器除保护电路外，主要作用是**改变小灯泡两端的电压**，使小灯泡两端的电压达到正常发光时的 $2.5\\,\\text{V}$。"] },
    { title: "第（3）问：判断电路故障", work: ["小灯泡不亮、电流表无示数说明电路存在开路；电压表指针偏转明显，说明电压表两接线柱经开关、滑动变阻器、电流表到电源正负极的路径都是通的，所以开路位置在电压表所并联的小灯泡处，故障是小灯泡**开路**。"], why: "如果小灯泡短路，电路中有电流，电流表会有示数且电压表几乎无示数，与题干现象相反。" },
    { title: "第（4）问：计算正常发光时的电阻", work: ["小灯泡正常发光时 $U=2.5\\,\\text{V}$，$I=0.3\\,\\text{A}$，由 $I=\\dfrac{U}{R}$ 得：", "$R=\\dfrac{U}{I}=\\dfrac{2.5\\,\\text{V}}{0.3\\,\\text{A}}\\approx8.3\\,\\Omega$（横线后已印有 $\\Omega$，填 **8.3**）。"] },
    { title: "第（5）问：比较 0.9 V 时的电阻", work: ["当电压表示数为 $0.9\\,\\text{V}$ 时，通过灯丝的电流较小，小灯泡只是微微发光，灯丝温度比正常发光时低得多。", "金属灯丝的电阻随温度的降低而减小，所以此时小灯泡的电阻比正常发光时的电阻要**小**。"] }
  ],
  check: "验算第（4）问：$0.3\\,\\text{A}\\times8.3\\,\\Omega=2.49\\,\\text{V}\\approx2.5\\,\\text{V}$，四舍五入保留一位小数结果准确。",
  scoring: ["参考分法（共 6 分）：第（1）问补连两根导线正确且不交叉 2 分；第（2）问 1 分；第（3）问 1 分；第（4）问 1 分；第（5）问 1 分。"],
  pitfalls: ["第（1）问把小灯泡左接线柱接到电压表“3”或把两根导线画交叉。", "第（4）问要求“结果保留一位小数”，不要写成分数 $\\dfrac{25}{3}$ 或多位小数 8.33。"],
  summary: "伏安法测小灯泡电阻：连线先查空接线柱并避交叉，故障记“电流无、电压大 $\\to$ 被测开路”，温度越低灯丝电阻越小。"
}

} };
})();
