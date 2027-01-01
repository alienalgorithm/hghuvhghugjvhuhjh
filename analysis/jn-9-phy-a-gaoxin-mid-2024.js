/* 2024年11月济南市高新区九年级上学期期中物理真题卷（2024-2025学年） · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const bulb = (cx, cy, r, c) => {
  const k = Math.round(r * 0.707);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${c || INK}" stroke-width="1.8" fill="none"/><path d="M${cx - k},${cy - k} L${cx + k},${cy + k} M${cx + k},${cy - k} L${cx - k},${cy + k}" stroke="${c || INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
};
const meterC = (cx, cy, r, label, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${c || INK}" stroke-width="2" fill="none"/>${tx(cx, cy + 6, label, c || INK, 16, "middle")}`;
const swOpen = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 34}" y2="${y - 16}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 3, c || INK)}${dot(x + 38, y, 3, c || INK)}`;
const swClosed = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 38}" y2="${y}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 3, c || INK)}${dot(x + 38, y, 3, c || INK)}`;

/* 第 5 题：电冰箱并联电路电流分析 */
const figQ5 = svg(410, 224,
  `<g ${W}>` +
    `<path d="M72,96 V46 H118 M146,46 H196 V76 M196,112 V131 M196,161 V190 H72 V132"/>` +
    `<path d="M196,64 H276 M196,190 H276"/>` +
    `<circle cx="281" cy="64" r="4.5"/><circle cx="281" cy="190" r="4.5"/>` +
  `</g>` +
  bulb(132, 46, 14, INK) +
  meterC(196, 146, 15, "M", INK) +
  `<line x1="72" y1="96" x2="72" y2="132" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>` +
  dot(72, 96, 3, RED) + dot(72, 132, 3, RED) +
  `<line x1="196" y1="76" x2="196" y2="112" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round"/>` +
  dot(196, 76, 3, BLUE) + dot(196, 112, 3, BLUE) +
  dot(196, 64, 3.6, INK) + dot(196, 190, 3.6, INK) +
  `<path d="M262,64 H216" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(212, 64, 180, RED, 0.95)}` +
  `<path d="M196,114 V127" stroke="${BLUE}" stroke-width="2.4" fill="none"/>${head(196, 129, 90, BLUE, 0.85)}` +
  `<path d="M72,72 V89" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(72, 91, 90, RED, 0.85)}` +
  `<path d="M214,190 H262" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(266, 190, 0, RED, 0.95)}` +
  tx(132, 24, "照明灯", INK, 14, "middle") +
  tx(14, 110, "灯开关", RED, 13) + tx(14, 127, "（闭合）", RED, 12) +
  tx(184, 96, "温控开关", BLUE, 13, "end") +
  tx(218, 145, "电动机", BLUE, 13) + tx(218, 162, "电流不变", BLUE, 12) +
  tx(302, 132, "电源", INK, 15) +
  tx(294, 52, "总电流变大", RED, 13) +
  tx(294, 206, "总电流变大", RED, 13)
);

/* 第 7 题：实物图对应的等效电路图（左短粗负、右长细正） */
const figQ7 = svg(420, 226,
  `<g ${W}>` +
    `<path d="M62,184 V48 H144 M172,48 H246 M276,48 H358 V184 H276 M238,184 H164 M152,184 H62"/>` +
    `<path d="M62,116 H196 M224,116 H358"/>` +
  `</g>` +
  `<line x1="152" y1="176" x2="152" y2="192" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="164" y1="168" x2="164" y2="200" stroke="${INK}" stroke-width="1.8"/>` +
  swClosed(238, 184, INK) +
  bulb(158, 48, 14, INK) +
  meterC(261, 48, 15, "A", INK) +
  bulb(210, 116, 14, INK) +
  dot(62, 116, 3.6, INK) + dot(358, 116, 3.6, INK) +
  `<path d="M358,92 V64" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(358, 60, -90, RED, 0.9)}` +
  `<path d="M332,48 H292" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(288, 48, 180, RED, 0.9)}` +
  `<path d="M234,48 H190" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(186, 48, 180, RED, 0.9)}` +
  `<path d="M326,116 H254" stroke="${BLUE}" stroke-width="2.4" fill="none"/>${head(250, 116, 180, BLUE, 0.9)}` +
  `<path d="M174,116 H100" stroke="${BLUE}" stroke-width="2.4" fill="none"/>${head(96, 116, 180, BLUE, 0.9)}` +
  head(206, 184, 0, INK, 0.85) + head(104, 184, 0, INK, 0.85) +
  tx(158, 25, "L₁", INK, 16, "middle") +
  tx(261, 25, "测 L₁ 电流", RED, 13, "middle") +
  tx(210, 148, "L₂", BLUE, 16, "middle") +
  tx(257, 206, "干路开关", INK, 13, "middle") +
  tx(144, 170, "−", INK, 15, "middle") + tx(173, 170, "+", INK, 15, "middle") +
  tx(374, 121, "分流", INK, 13) + tx(20, 121, "汇合", INK, 13)
);

/* 第 8 题：电压表与电流表互换位置后的等效电路图（左负右正） */
const figQ8 = svg(436, 232,
  `<g ${W}>` +
    `<path d="M52,188 V52 H138 M168,52 H274 M306,52 H382 V154 H322 V170"/>` +
    `<path d="M52,188 H94 M132,188 H194 M206,188 H290"/>` +
    `<path d="M98,52 V116 H137 M169,116 H208 V52"/>` +
    `<rect x="290" y="179" width="64" height="18"/>` +
  `</g>` +
  head(322, 178, 90, INK, 0.8) +
  `<line x1="194" y1="180" x2="194" y2="196" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="206" y1="172" x2="206" y2="204" stroke="${INK}" stroke-width="1.8"/>` +
  swClosed(94, 188, INK) +
  bulb(153, 52, 15, INK) +
  meterC(290, 52, 16, "V", RED) +
  meterC(153, 116, 16, "A", BLUE) +
  dot(98, 52, 3.6, INK) + dot(208, 52, 3.6, INK) +
  tx(153, 28, "小灯泡（不亮）", INK, 13, "middle") +
  tx(290, 26, "V 串联在干路", RED, 13, "middle") +
  tx(290, 88, "内阻极大，相当于断路", RED, 12, "middle") +
  tx(290, 105, "测电源电压，有示数", RED, 12, "middle") +
  tx(153, 151, "A 与灯并联（几乎无电流）", BLUE, 12, "middle") +
  tx(113, 212, "S", INK, 15, "middle") +
  tx(186, 173, "−", INK, 14, "middle") + tx(215, 173, "+", INK, 14, "middle") +
  tx(322, 216, "滑动变阻器", INK, 13, "middle")
);

/* 第 10 题：甲、乙两种固体熔化图像分析 */
const figQ10 = svg(426, 246,
  `<g ${W}><path d="M64,206 V24 M64,206 H386"/></g>` +
  head(64, 18, -90, INK) + head(392, 206, 0, INK) +
  `<g stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4" fill="none">` +
    `<path d="M64,106 H164 V206 M264,106 V206"/>` +
  `</g>` +
  `<path d="M64,206 L164,106 H264 L350,34" stroke="${RED}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>` +
  `<line x1="164" y1="106" x2="264" y2="106" stroke="${RED}" stroke-width="3.6"/>` +
  `<path d="M64,206 Q244,196 336,28" stroke="${BLUE}" stroke-width="2.4" fill="none"/>` +
  dot(314, 64.1, 4.4, BLUE) +
  tx(56, 111, "80", RED, 14, "end") +
  tx(64, 224, "0", INK, 14, "middle") +
  tx(164, 224, "5", INK, 14, "middle") +
  tx(264, 224, "10", INK, 14, "middle") +
  tx(76, 28, "温度/℃", INK, 14) +
  tx(366, 228, "时间/min", INK, 14, "middle") +
  tx(214, 95, "乙（晶体熔化段）", RED, 13, "middle") +
  tx(214, 124, "吸热，恒温 80℃", RED, 11.5, "middle") +
  tx(274, 174, "甲（非晶体）", BLUE, 13) +
  it(300, 56, "a", BLUE, 16, "end") +
  tx(326, 72, "温度相同", BLUE, 12) +
  tx(326, 88, "状态不定", BLUE, 12)
);

/* 第 15 题：电位器接入 a、b 触点工作示意图 */
const figQ15 = (function () {
  const cx = 148, cy = 120, r1 = 44, r2 = 60;
  const pt = (r, deg) => [+(cx + r * Math.cos(deg * Math.PI / 180)).toFixed(1), +(cy + r * Math.sin(deg * Math.PI / 180)).toFixed(1)];
  // 接入电阻丝：a(135°) 顺时针到滑片(215°)
  const [a1x, a1y] = pt(r2, 135), [s1x, s1y] = pt(r2, 215);
  const [s2x, s2y] = pt(r1, 215), [a2x, a2y] = pt(r1, 135);
  // 未接入电阻丝：滑片(215°) 顺时针到 c(45°)（跨度 190° > 180°，大弧 flag=1）
  const [c1x, c1y] = pt(r2, 45), [c2x, c2y] = pt(r1, 45);
  // 顺时针旋转红弧箭头：半径 76，从 228° 到 335°
  const [k1x, k1y] = pt(76, 228), [k2x, k2y] = pt(76, 335);
  // 滑片端点
  const [slx, sly] = pt(63, 215);
  // a、c 引脚端点
  const [atx, aty] = pt(80, 135), [ctx2, cty2] = pt(80, 45);
  return svg(426, 236,
    `<path d="M${s1x},${s1y} A${r2},${r2} 0 1 1 ${c1x},${c1y} L${c2x},${c2y} A${r1},${r1} 0 1 0 ${s2x},${s2y} z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
    `<path d="M${a1x},${a1y} A${r2},${r2} 0 0 1 ${s1x},${s1y} L${s2x},${s2y} A${r1},${r1} 0 0 0 ${a2x},${a2y} z" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.4"/>` +
    `<g ${W}>` +
      `<line x1="${a1x}" y1="${a1y}" x2="${atx}" y2="${aty}" stroke="${BLUE}" stroke-width="2.4"/>` +
      `<line x1="${c1x}" y1="${c1y}" x2="${ctx2}" y2="${cty2}"/>` +
      `<line x1="${cx}" y1="${cy + 6}" x2="${cx}" y2="200" stroke="${BLUE}" stroke-width="2.4"/>` +
      `<line x1="${cx}" y1="${cy}" x2="${slx}" y2="${sly}" stroke="${INK}" stroke-width="3"/>` +
    `</g>` +
    `<circle cx="${cx}" cy="${cy}" r="6" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
    dot(atx, aty, 3.6, BLUE) + dot(cx, 200, 3.6, BLUE) + dot(ctx2, cty2, 3.6, INK) +
    `<path d="M${k1x},${k1y} A76,76 0 0 1 ${k2x},${k2y}" fill="none" stroke="${RED}" stroke-width="2.4"/>` +
    head(k2x, k2y, 65, RED, 0.95) +
    it(atx - 14, aty + 14, "a", BLUE, 16) +
    it(cx, 222, "b", BLUE, 16, "middle") +
    it(ctx2 + 8, cty2 + 14, "c", INK, 16) +
    tx(48, 76, "滑片", INK, 14) +
    `<line x1="78" y1="74" x2="94" y2="83" stroke="${INK}" stroke-width="1.2"/>` +
    tx(16, 134, "接入的", BLUE, 13) + tx(16, 151, "电阻丝", BLUE, 13) +
    tx(246, 56, "滑片顺时针旋转", RED, 14) +
    tx(246, 76, "→ 接入长度变长", RED, 13) +
    tx(246, 95, "→ 电阻变大、灯变暗", RED, 13) +
    tx(246, 146, "闭合开关前旋至靠近 c：", RED, 13) +
    tx(246, 165, "接入最长，阻值最大", RED, 13)
  );
})();

/* 第 20 题：银行金库大门串联电路设计（作图答案） */
const figQ20 = svg(420, 212,
  `<rect x="18" y="14" width="384" height="184" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="68" cy="82" r="5" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="68" cy="130" r="5" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  tx(68, 111, "电源", INK, 14, "middle") +
  `<path d="M68,77 V48 H134 M172,48 H234 M272,48 H350 V162 H234 M202,162 H68 V135" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  swOpen(134, 48, RED) +
  swOpen(234, 48, RED) +
  meterC(218, 162, 16, "M", RED) +
  tx(153, 72, "S₁", RED, 16, "middle") +
  tx(253, 72, "S₂", RED, 16, "middle") +
  tx(218, 190, "电动机", RED, 13, "middle")
);

/* 第 21 题：自动感应干手器电路图（作图答案） */
const figQ21 = svg(430, 232,
  `<rect x="16" y="12" width="398" height="208" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="176" cy="196" r="5" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="254" cy="196" r="5" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  tx(215, 201, "220V", INK, 15, "middle") +
  `<g stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M171,196 H56 V88 H84 M122,88 H168 M168,88 V52 H246 M278,52 H352 V124 H292 M236,124 H168 V88 M352,88 H382 V196 H259"/>` +
    `<rect x="236" y="114" width="56" height="20"/>` +
  `</g>` +
  swOpen(84, 88, RED) +
  meterC(262, 52, 16, "M", RED) +
  dot(168, 88, 3.6, RED) + dot(352, 88, 3.6, RED) +
  tx(103, 112, "S", RED, 16, "middle") +
  tx(262, 29, "电动机", RED, 13, "middle") +
  it(264, 154, "R", RED, 16, "middle")
);

/* 第 22 题：并联实物图等效电路图（左长细正、右短粗负，与原图 100% 一致） */
const figQ22 = svg(432, 232,
  `<g ${W}>` +
    `<path d="M66,188 V166 M66,136 V48 H156 M184,48 H260 M290,48 H370 V188 H292 M254,188 H172 M160,188 H66"/>` +
    `<path d="M66,108 H204 M232,108 H370"/>` +
  `</g>` +
  `<line x1="160" y1="172" x2="160" y2="204" stroke="${INK}" stroke-width="1.8"/>` +
  `<line x1="172" y1="180" x2="172" y2="196" stroke="${INK}" stroke-width="4.2"/>` +
  swClosed(254, 188, INK) +
  meterC(66, 151, 15, "A₁", INK) +
  bulb(170, 48, 14, INK) +
  meterC(275, 48, 15, "A₂", BLUE) +
  bulb(218, 108, 14, INK) +
  dot(66, 108, 3.6, INK) + dot(370, 108, 3.6, INK) +
  head(112, 188, 180, INK, 0.85) + head(66, 124, -90, INK, 0.85) + head(370, 148, 90, INK, 0.85) +
  `<path d="M66,90 V62" stroke="${BLUE}" stroke-width="2.4" fill="none"/>${head(66, 58, -90, BLUE, 0.9)}` +
  `<path d="M98,48 H134" stroke="${BLUE}" stroke-width="2.4" fill="none"/>${head(138, 48, 0, BLUE, 0.9)}` +
  `<path d="M308,48 H346" stroke="${BLUE}" stroke-width="2.4" fill="none"/>${head(350, 48, 0, BLUE, 0.9)}` +
  `<path d="M104,108 H172" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(176, 108, 0, RED, 0.9)}` +
  `<path d="M262,108 H332" stroke="${RED}" stroke-width="2.4" fill="none"/>${head(336, 108, 0, RED, 0.9)}` +
  tx(149, 173, "+", INK, 15, "middle") + tx(183, 173, "−", INK, 15, "middle") +
  tx(273, 212, "S", INK, 15, "middle") +
  tx(12, 148, "干路", INK, 12) + tx(10, 165, "0.5A", INK, 13) +
  tx(170, 26, "L₁", INK, 16, "middle") +
  tx(275, 25, '<tspan font-style="italic">I</tspan>₁ = 0.3A', BLUE, 14, "middle") +
  tx(218, 142, "L₂", INK, 16, "middle") +
  tx(302, 130, '<tspan font-style="italic">I</tspan>₂ = 0.2A', RED, 14, "middle")
);

/* 第 23 题：串联电路分压示意图（左短粗负、右长细正，与原图一致） */
const figQ23 = svg(430, 224,
  `<g ${W}>` +
    `<path d="M62,174 V56 H112 M176,56 H248 M312,56 H368 V174 H292 M254,174 H168 M156,174 H62"/>` +
    `<rect x="112" y="46" width="64" height="20"/>` +
    `<rect x="248" y="46" width="64" height="20"/>` +
    `<path d="M88,56 V108 H128 M160,108 H202 V56"/>` +
  `</g>` +
  `<g stroke="${INK}" stroke-width="1.5" fill="none">` +
    `<path d="M254,18 L268,34 M272,18 L286,34 M290,18 L304,34"/>` +
  `</g>` +
  head(271, 38, 49, INK, 0.65) + head(289, 38, 49, INK, 0.65) + head(307, 38, 49, INK, 0.65) +
  `<line x1="156" y1="166" x2="156" y2="182" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="168" y1="158" x2="168" y2="190" stroke="${INK}" stroke-width="1.8"/>` +
  swClosed(254, 174, INK) +
  meterC(144, 108, 16, "V", RED) +
  dot(88, 56, 3.6, INK) + dot(202, 56, 3.6, INK) +
  `<path d="M248,96 V106 H312 V96" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  it(144, 34, "R", INK, 16, "middle") +
  it(280, 86, 'R<tspan font-size="11" dy="4" font-style="normal">P</tspan>', INK, 16, "middle") +
  tx(144, 142, '<tspan font-style="italic">U</tspan><tspan font-size="10" dy="3" font-style="italic">R</tspan><tspan dy="-3"> = 8V（表读数）</tspan>', RED, 13, "middle") +
  tx(280, 128, '<tspan font-style="italic">U</tspan><tspan font-size="10" dy="3">P</tspan><tspan dy="-3"> = 12V − 8V = 4V</tspan>', BLUE, 13, "middle") +
  tx(162, 210, '电源电压 <tspan font-style="italic">U</tspan> = 12V', INK, 14, "middle") +
  tx(146, 160, "−", INK, 14, "middle") + tx(177, 160, "+", INK, 14, "middle") +
  tx(273, 198, "S", INK, 15, "middle")
);

/* 第 26(3) 题：图丙煤油质量加倍后的温度-时间对比图 */
const figQ26 = (function () {
  const ox = 56, gx = 42; // t=0..5 -> x = 56..266
  const y10 = 176, gy = 32; // T=10,18,26,34,42 -> y = 176,144,112,80,48
  const gridV = [1, 2, 3, 4, 5].map((t) => `<line x1="${ox + t * gx}" y1="48" x2="${ox + t * gx}" y2="206"/>`).join("");
  const gridH = [0, 1, 2, 3, 4].map((k) => `<line x1="${ox}" y1="${y10 - k * gy}" x2="${ox + 5 * gx}" y2="${y10 - k * gy}"/>`).join("");
  const yLabs = [10, 18, 26, 34, 42].map((v, k) => tx(48, y10 - k * gy + 5, v, v === 26 ? RED : v === 42 ? BLUE : INK, 13, "end")).join("");
  const xLabs = [0, 1, 2, 3, 4, 5].map((t) => tx(ox + t * gx, 224, t, INK, 13, "middle")).join("");
  return svg(424, 246,
    `<g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3" fill="none">${gridV}${gridH}</g>` +
    `<g ${W}><path d="M56,206 V24 M56,206 H298"/></g>` +
    head(56, 18, -90, INK) + head(304, 206, 0, INK) +
    `<line x1="${ox}" y1="${y10}" x2="${+(ox + (8 / 3) * gx).toFixed(1)}" y2="48" stroke="${INK}" stroke-width="1.8"/>` +
    `<line x1="${ox}" y1="${y10}" x2="${ox + 4 * gx}" y2="48" stroke="${BLUE}" stroke-width="2.6"/>` +
    `<line x1="${ox}" y1="${y10}" x2="${ox + 4 * gx}" y2="112" stroke="${RED}" stroke-width="2.6"/>` +
    `<line x1="${ox + 4 * gx}" y1="48" x2="274" y2="48" stroke="${BLUE}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<line x1="${ox + 4 * gx}" y1="112" x2="274" y2="112" stroke="${RED}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    dot(ox + 4 * gx, 48, 4.4, BLUE) + dot(ox + 4 * gx, 112, 4.4, RED) +
    yLabs + xLabs +
    tx(68, 28, "温度/℃", INK, 14) +
    tx(312, 224, "时间/min", INK, 14) +
    tx(+(ox + (8 / 3) * gx).toFixed(1), 38, "②", INK, 14, "middle") +
    tx(280, 44, "① 原质量", BLUE, 13) +
    tx(280, 62, "4min 升 32℃", BLUE, 12) +
    tx(280, 108, "③ 2倍质量", RED, 13) +
    tx(280, 126, "4min 升 16℃", RED, 12)
  );
})();

/* 第 27(3) 题：实物电路改线图（导线绝不压过接线柱数字，无白块盖线） */
const figQ27 = svg(456, 276,
  /* 电流表本体 */
  `<rect x="44" y="84" width="100" height="96" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="52" y="92" width="84" height="46" fill="#fff" stroke="${INK}" stroke-width="1.4"/>` +
  `<path d="M64,114 Q94,94 124,114" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
  `<line x1="94" y1="119" x2="78" y2="102" stroke="${INK}" stroke-width="1.8"/>` +
  tx(94, 135, "A", INK, 14, "middle") +
  `<line x1="44" y1="142" x2="144" y2="142" stroke="${INK}" stroke-width="1.4"/>` +
  tx(64, 156, "−", INK, 13, "middle") + tx(94, 156, "0.6", INK, 12, "middle") + tx(124, 156, "3", INK, 12, "middle") +
  /* 电池组（左负右正） */
  `<rect x="148" y="228" width="144" height="24" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="166" y="222" width="50" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="220" y="222" width="50" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="270" y="228" width="6" height="10" fill="${INK}"/>` +
  tx(138, 232, "−", INK, 15, "middle") + tx(302, 232, "+", INK, 15, "middle") +
  /* 开关 S */
  `<rect x="352" y="200" width="76" height="24" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<line x1="368" y1="212" x2="404" y2="190" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
  tx(412, 186, "开关", INK, 13, "middle") +
  /* 灯泡 L₁（上）与 L₂（下） */
  `<rect x="256" y="58" width="68" height="18" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="290" cy="43" r="13" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M284,48 Q290,34 296,48" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
  tx(316, 39, "L₁", INK, 15) +
  `<rect x="256" y="148" width="68" height="18" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="290" cy="133" r="13" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M284,138 Q290,124 296,138" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
  tx(316, 129, "L₂", INK, 15) +
  /* 原有保留导线（黑线，不碰数字） */
  `<g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round">` +
    `<path d="M284,240 C340,264 412,256 412,212"/>` +
    `<path d="M368,212 C360,174 344,157 316,157"/>` +
    `<path d="M316,157 C354,134 354,88 316,67"/>` +
    `<path d="M264,157 C216,157 196,204 134,204 C104,204 94,192 94,170"/>` +
    `<path d="M64,170 C60,218 96,240 156,240"/>` +
    /* 原导线 a（将被打叉去掉） */
    `<path d="M264,67 C226,88 226,134 264,157"/>` +
  `</g>` +
  /* 红色大叉打在导线 a 上 */
  `<path d="M226,102 L246,122 M246,102 L226,122" stroke="${RED}" stroke-width="3.2" stroke-linecap="round"/>` +
  /* 蓝色改接新导线：从 L₁ 左接线柱绕过表盘上方与左侧接入“−”接线柱（完全不压字） */
  `<path d="M264,67 C186,22 20,24 20,126 C20,180 38,186 64,170" fill="none" stroke="${BLUE}" stroke-width="2.8" stroke-linecap="round"/>` +
  /* 各接线柱圆点 */
  dot(64, 170, 4, INK) + dot(94, 170, 4, INK) + dot(124, 170, 4, INK) +
  dot(156, 240, 4, INK) + dot(284, 240, 4, INK) +
  dot(368, 212, 4, INK) + dot(412, 212, 4, INK) +
  dot(264, 67, 4, INK) + dot(316, 67, 4, INK) +
  dot(264, 157, 4, INK) + dot(316, 157, 4, INK) +
  it(212, 118, "a", RED, 16) +
  it(184, 176, "b", INK, 16) +
  tx(134, 24, "改接：L₁ 左接线柱 → 电流表“−”", BLUE, 13, "middle") +
  tx(206, 95, "去掉", RED, 12, "end")
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-gaoxin-mid-2024"] = { q: {

"1": {
  keys: [
    { q: "向灯盏夹层内注水", m: "水的比热容较大，能吸收较多热量而升温很慢。", at: [["idea", "水的比热容较大，吸收热量时温度升高得慢"]] },
    { q: "减慢油的升温，降低蒸发", m: "油的温度变低，蒸发就会变慢，从而省油。", at: [["A", "降低了油的温度，从而减慢油的蒸发"]] },
    { goal: true, q: "“省油灯”能省油，是因为它", m: "对照影响蒸发快慢的三个因素，找省油灯改变了哪一个。" }
  ],
  answer: "A",
  knowledge: [
    { name: "影响液体蒸发快慢的因素", content: "液体温度越高、表面积越大、液面上方空气流动越快，蒸发越快；反之，降低温度、减小表面积、减慢空气流动可以减慢蒸发。" },
    { name: "水的比热容较大", content: "相同质量的水和其他物质相比，吸收相同的热量时，水的温度升高得更小，常用来降温或吸热。" }
  ],
  idea: "影响蒸发快慢的因素有三个：液体温度、液体表面积、液面上方空气流动快慢。夹层里注水后，水的比热容较大，吸收热量时温度升高得慢，而且水蒸发也要吸热，这样就能降低油的温度、减慢油的蒸发。",
  options: [
    { key: "A", correct: true, reason: "向夹层内注水，通过水吸热降低了油的温度，从而减慢油的蒸发，达到省油的目的。" },
    { key: "B", correct: false, reason: "省油灯盛油的敞口大小没有缩小，油的表面积没有减小。" },
    { key: "C", correct: false, reason: "灯盏上方是敞开的，夹层注水并没有遮挡空气流动，油表面上方的空气流速没有减慢。" },
    { key: "D", correct: false, reason: "液体蒸发快慢与油的体积大小无关，省油灯是通过降低油的温度来减慢蒸发、达到省油目的，不是靠少装油、减少油的体积来省油。" }
  ],
  pitfalls: ["不要只记“水蒸发吸热”，题目明确提示“减慢油的升温”，对应的是降低油的温度。"],
  summary: "判断减慢或加快蒸发的方法，直接对照液体温度、表面积、上方空气流速这三个因素。"
},

"2": {
  keys: [
    { q: "属于凝华现象", m: "凝华是物质由气态直接变成固态的过程，中间不经过液态。", at: [["B", "空气中的水蒸气遇冷直接变成固态小冰晶，属于凝华"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "物态变化的判断", content: "气态直接变固态叫凝华（放热），如霜、雪、雾凇；气态变液态叫液化（放热），如雾、露、雨；液态变固态叫凝固（放热），如结冰、冰雹。" }
  ],
  idea: "判断物态变化只看两头：先找变化前是什么状态，再找变化后是什么状态。凝华要求从气态直接变成固态。",
  options: [
    { key: "A", correct: false, reason: "雾是空气中的水蒸气遇冷变成液态小水珠，由气态变液态，属于液化现象。" },
    { key: "B", correct: true, reason: "霜是空气中的水蒸气遇冷直接变成固态小冰晶，属于凝华现象。" },
    { key: "C", correct: false, reason: "雨主要是高空水蒸气遇冷液化成水滴（或冰晶下落熔化成水滴）形成的，不是凝华现象。" },
    { key: "D", correct: false, reason: "冰雹是高空中的小水滴遇冷凝固成固态冰块形成的，由液态变固态，属于凝固现象。" }
  ],
  pitfalls: ["看到固态的“冰雹”容易误选成凝华。冰雹是由液态水滴结冰形成的，属于凝固；霜是水蒸气直接变成的固态小冰晶，才是凝华。"],
  summary: "辨别自然界中的物态变化：雾、露是液化，霜、窗花、雾凇是凝华，冰雹是凝固。"
},

"3": {
  keys: [
    { q: "只有把电卡插入电槽中，电动汽车的充电电路才能有电", m: "插入电卡电路就接通，拔出电卡电路就断开，电卡控制电路的通断。", at: [["B", "电卡控制着充电电路的接通和断开"]] },
    { goal: true, q: "此电卡的作用相当于", m: "对照电路四个基本组成部分的作用来判断。" }
  ],
  answer: "B",
  knowledge: [
    { name: "电路的四个基本组成部分", content: "电源提供电能，用电器消耗电能，开关控制电路的通断，导线连接各元件、输送电能。" }
  ],
  idea: "看电卡在电路里起什么作用：它不提供电能，也不消耗电能，只决定充电电路能不能接通，这正是开关的作用。",
  options: [
    { key: "A", correct: false, reason: "导线的作用是连接电路元件、输送电流，不能主动控制电路通断。" },
    { key: "B", correct: true, reason: "电卡控制着充电电路的接通和断开，相当于电路中的开关。" },
    { key: "C", correct: false, reason: "用电器是消耗电能、把电能转化为其他形式能量的装置，如充电时的电动汽车电池，不是电卡。" },
    { key: "D", correct: false, reason: "电源是提供电能的装置，充电桩里的供电系统才是电源，电卡本身不给汽车供电。" }
  ],
  pitfalls: ["生活里把宾馆房卡、充电电卡叫“取电卡”，容易误当成电源。房卡和电卡自己不发电，只是接通电路的开关。"],
  summary: "只要一个部件的作用是控制电路“有电还是没电”，它就相当于开关。"
},

"4": {
  keys: [
    { q: "每100克能量2000千焦", m: "表示一定质量的这种物质能释放多少能量，也就是能量与质量的比值。", at: [["B", "表示单位质量的燃料完全燃烧放出的热量"]] },
    { goal: true, q: "与该标识的含义相类似的是", m: "找定义方式同样是“能量除以质量”的物理量。" }
  ],
  answer: "B",
  knowledge: [
    { name: "燃料的热值", content: "$q=\\dfrac{Q}{m}$，表示某种燃料完全燃烧放出的热量与其质量之比，单位是 $\\text{J/kg}$，反映单位质量燃料释放能量的本领。" }
  ],
  idea: "“每 100 克能量 2000 千焦”说的是单位质量的巧克力能提供多少能量，写法上是“能量 ÷ 质量”，这与燃料热值的定义完全一致。",
  options: [
    { key: "A", correct: false, reason: "内能是物体内部所有分子动能与分子势能的总和，单位是焦耳（$\\text{J}$），不涉及除以质量。" },
    { key: "B", correct: true, reason: "热值表示单位质量的燃料完全燃烧放出的热量，单位是 $\\text{J/kg}$，与“每 100 克能量 2000 千焦”的含义相类似。" },
    { key: "C", correct: false, reason: "热量是热传递过程中传递能量的多少，单位是焦耳（$\\text{J}$），不涉及除以质量。" },
    { key: "D", correct: false, reason: "比热容表示单位质量的物质温度升高 $1\\,^\\circ\\text{C}$ 吸收的热量，除了质量之外还和温度变化有关，与该标识不同。" }
  ],
  pitfalls: ["容易把热值和比热容混淆。看到只有“能量”和“质量”、没有出现“温度升高多少”时，对应的是热值，不是比热容。"],
  summary: "能量与质量之比对应热值；能量与“质量乘温度变化”之比才对应比热容。"
},

"5": {
  keys: [
    { q: "一台电冰箱的简化电路图", m: "从题图看出，照明灯支路与电动机支路并列接在电源两端，两者并联。", at: [[1, "照明灯和电动机是**并联**的"]] },
    { q: "当温度高于设定温度时，电动机开始运行", m: "此时温控开关已经闭合，电动机支路已经接通有电流。", at: [[2, "温控开关一直闭合，电源电压不变"]] },
    { q: "此时打开冰箱门", m: "打开冰箱门时灯开关闭合，照明灯支路新接通，多出一条支路电流。", at: [[3, "灯开关闭合，照明灯支路开始有电流"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "并联电路的特点", content: "并联电路各支路两端的电压都等于电源电压，各支路用电器互不影响；干路总电流等于各支路电流之和，即 $I_{\\text{总}}=I_1+I_2$。" }
  ],
  idea: "先看题图里照明灯和电动机是怎么连接的，再分析灯开关闭合前后，电动机支路电流和干路总电流各怎样变化。",
  figures: [{
    svg: figQ5,
    caption: "打开冰箱门后灯开关闭合，照明灯与电动机并联在电源两端",
    legend: [
      { color: "#2563eb", style: "solid", label: "电动机支路（原有电流不变）" },
      { color: "#e11d48", style: "solid", label: "新接通的照明灯支路及变大的干路总电流" }
    ]
  }],
  steps: [
    { title: "判断连接方式", work: ["题图中，左侧的“照明灯与灯开关”是一条支路，中间的“温控开关与电动机”是另一条支路，两条支路并列接在右侧电源两端，所以照明灯和电动机是**并联**的。"] },
    { title: "看电动机的电流", work: ["温控开关一直闭合，电源电压不变，电动机两端电压和自身电阻都不变，所以通过电动机的电流**不变**。"], why: "并联电路中各条支路互不影响，再多接通一条支路，原来支路的电流不会改变。" },
    { title: "看电路中总电流", work: ["打开冰箱门后，灯开关闭合，照明灯支路开始有电流 $I_{\\text{L}}$。", "并联电路干路总电流 $I_{\\text{总}}=I_{\\text{M}}+I_{\\text{L}}$，多加上照明灯支路的电流，所以电路中总电流**变大**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "照明灯与电动机并联，各支路互不影响，通过电动机的电流不变，不会变大。" },
    { key: "B", correct: false, reason: "照明灯支路接通不会分走电动机的电流，通过电动机的电流不变，不会变小。" },
    { key: "C", correct: false, reason: "电路中多了一条通过照明灯的支路电流，干路总电流等于各支路电流之和，总电流应变大。" },
    { key: "D", correct: true, reason: "电动机支路电流不变，又新增加了照明灯支路的电流，干路总电流等于两支路电流之和，因此总电流变大。" }
  ],
  pitfalls: ["误以为再多亮一盏灯会“分走”电动机的电流。并联电路由电源直接给每条支路供电，新接通支路不会抢走原有支路的电流，只会让干路总电流变大。"],
  summary: "并联电路多闭合一条支路：原有支路电流不变，干路总电流变大。"
},

"6": {
  keys: [
    { q: "37 到 38 之间分成 10 小格", src: "题图放大框", m: "每一小格代表 0.1℃，这就是体温计的分度值。", at: [["A", "每一小格是 $0.1\\,^\\circ\\text{C}$"]] },
    { q: "水银柱右端停在 38 刻度线上", src: "题图放大框", m: "测出该病人体温为 38.0℃，高于人体正常体温约 37℃。", at: [["C", "示数是 $38.0\\,^\\circ\\text{C}$，明显高于人体正常体温"]] },
    { q: "体温计", m: "体温计玻璃泡上方有细弯缩口，离开人体后水银柱不会自动退回，可取出读数。", at: [["B", "离开人体后水银柱不会自动退回玻璃泡"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "体温计的构造与原理", content: "液体温度计（包括体温计）的原理都是液体的热胀冷缩；体温计量程为 $35\\,^\\circ\\text{C}\\sim42\\,^\\circ\\text{C}$，分度值为 $0.1\\,^\\circ\\text{C}$，因玻璃泡上方有细弯缩口，可以离开人体读数，使用前需要甩几下。" }
  ],
  idea: "先放大看题图里体温计的刻度和水银柱位置，确认分度值和示数，再逐项对照体温计的原理与使用规则。",
  options: [
    { key: "A", correct: false, reason: "题图放大框中 $37\\,^\\circ\\text{C}$ 到 $38\\,^\\circ\\text{C}$ 之间分成 10 小格，每一小格是 $0.1\\,^\\circ\\text{C}$，所以体温计的分度值是 $0.1\\,^\\circ\\text{C}$，不是 $1\\,^\\circ\\text{C}$。" },
    { key: "B", correct: false, reason: "体温计玻璃泡上方有细弯的缩口，离开人体后水银柱不会自动退回玻璃泡，因此可以取出体温计后读数。" },
    { key: "C", correct: false, reason: "题图放大框中水银柱右端正好指在 38 刻度线上，示数是 $38.0\\,^\\circ\\text{C}$，明显高于人体正常体温（约 $37\\,^\\circ\\text{C}$），说明病人正在发烧，体温不正常。" },
    { key: "D", correct: true, reason: "水银体温计利用水银受热膨胀、遇冷收缩的性质来显示温度，工作原理是液体的热胀冷缩。" }
  ],
  pitfalls: ["读体温计之前先看清分度值是 0.1℃，普通实验用温度计分度值才是 1℃，不要记混。"],
  summary: "体温计记住四点：液体的热胀冷缩、分度值 0.1℃、有缩口可离开人体读数、正常体温约 37℃。"
},

"7": {
  keys: [
    { q: "电源左端是负极，右端是正极", src: "题图实物电路", m: "沿电流方向从电源右端正极出发，能一路查清串联还是并联。", at: [[1, "从电源右端正极“+”出发"]] },
    { q: "开关左接线柱分出两条导线", src: "题图实物电路", m: "说明开关在干路上，后面的电路分成了两条支路。", at: [[1, "从开关左接线柱分出两条路"]] },
    { q: "电流表与灯 L₁ 依次相连", src: "题图实物电路", m: "电流表串联在 L₁ 所在的支路上，只测通过 L₁ 的电流。", at: [[2, "电流表串联在 $\\text{L}_1$ 支路上"]] },
    { goal: true, q: "与实物电路对应的是", m: "找两灯并联、开关在干路、电流表与 L₁ 串联的电路图。" }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "实物图转化为电路图（电流流向法）", content: "从电源正极出发，顺着导线一路走到电源负极，遇到分叉就是并联支路的起点，遇到汇合就是并联支路的终点；看清开关和电表各在干路还是哪条支路上。" }
  ],
  idea: "用电流流向法顺着实物图走一遍，弄清三件事：两灯是串联还是并联、开关在干路还是支路、电流表和哪个灯串联。",
  figures: [{
    svg: figQ7,
    caption: "实物电路整理后的等效电路图（电源左负右正，与原图一致）",
    legend: [
      { color: "#e11d48", style: "solid", label: "经电流表 A 与灯 $\\text{L}_1$ 的支路电流" },
      { color: "#2563eb", style: "solid", label: "经灯 $\\text{L}_2$ 的支路电流" }
    ]
  }],
  steps: [
    { title: "找分流点与干路开关", work: ["从电源右端正极“+”出发，电流先经过开关，再从开关左接线柱分出两条路，所以开关在**干路**上。"] },
    { title: "看两条支路与电流表位置", work: ["上面一条路先经过电流表，再经过小灯泡 $\\text{L}_1$，直接回到电源左端负极“−”（图中红色箭头），说明电流表串联在 $\\text{L}_1$ 支路上。", "下面一条路直接经过小灯泡 $\\text{L}_2$，回到电源左端负极“−”（图中蓝色箭头）。", "因此 $\\text{L}_1$ 与 $\\text{L}_2$ **并联**，电流表只测通过 $\\text{L}_1$ 的电流。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "图 A 中 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，开关在干路上，电流表 A 串联在 $\\text{L}_1$ 支路上，与实物电路完全对应。" },
    { key: "B", correct: false, reason: "图 B 把电流表 A 画在了右侧干路上，测的是总电流；而实物图中电流表只在 $\\text{L}_1$ 支路上。" },
    { key: "C", correct: false, reason: "图 C 把电流表 A 画在了 $\\text{L}_2$ 支路上，测的是 $\\text{L}_2$ 的电流；而实物图中电流表与 $\\text{L}_1$ 串联。" },
    { key: "D", correct: false, reason: "图 D 把开关画在了 $\\text{L}_2$ 支路上，只控制 $\\text{L}_2$；而实物图中开关接在干路上，控制整个电路。" }
  ],
  pitfalls: ["看实物图时别被弯曲的导线绕晕，专门盯紧“接了两根导线”的接线柱，那里就是分流点或汇合点。"],
  summary: "实物图选电路图抓三个位置：用电器串并联、开关在干路还是支路、电表和谁在一起。"
},

"8": {
  keys: [
    { q: "合上开关时小灯泡正常发光", m: "原来电流表串联在干路中，电压表并联在灯泡两端。", at: [[1, "互换前电流表串联在干路，电压表并联在灯泡两端"]] },
    { q: "将电压表和电流表的位置互换", m: "互换后变成电压表串联在干路，电流表并联在灯泡两端。", at: [[1, "互换后电压表串联在干路中，电流表并联在小灯泡两端"]] },
    { goal: true, q: "合上开关后的现象是", m: "利用“电压表内阻极大、电流表内阻极小”的特点判断灯泡和两表的状态。" }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "电压表与电流表的内阻特点", content: "电压表的电阻很大，串联在电路中相当于断路，电路中几乎没有电流，但电压表能测出电源电压；电流表的电阻很小，相当于导线。" }
  ],
  idea: "先画出两表位置互换后的电路图，再抓住最关键的一点：电压表被串联进了干路，它会把整个电路的电流挡住。",
  figures: [{
    svg: figQ8,
    caption: "电压表与电流表位置互换后的电路图（电源左负右正，与原图一致）",
    legend: [
      { color: "#e11d48", style: "solid", label: "串联进干路的电压表 V（内阻极大，有示数）" },
      { color: "#2563eb", style: "solid", label: "并联在灯泡两端的电流表 A（几乎无电流）" }
    ]
  }],
  steps: [
    { title: "看互换后的电路结构", work: ["互换前电流表串联在干路，电压表并联在灯泡两端；互换后电压表串联在干路中，电流表并联在小灯泡两端（见图解）。"] },
    { title: "分析电流大小与两表示数", work: ["电压表的电阻极大，串联在干路中相当于把电路断开，整个电路中的电流几乎为零。", "因此小灯泡不发光，电流表几乎没有示数，也不会被烧坏。", "电压表的两端通过滑动变阻器、电流表和闭合的开关与电源两极相连，测的是电源电压，所以电压表有示数（接近电源电压）。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "干路中串联了电阻极大的电压表，几乎没有电流，而且电流表还把灯泡短路了，所以灯泡不发光。" },
    { key: "B", correct: false, reason: "电路被干路中的电压表阻断，几乎没有电流通过，所以电流表没有示数。" },
    { key: "C", correct: false, reason: "虽然电流表并联在灯泡两端，但干路中串联着电阻极大的电压表，不会产生大电流，因此电流表不会被烧坏。" },
    { key: "D", correct: true, reason: "电压表通过电流表、开关和滑动变阻器接到了电源两极上，测出电源电压，所以电压表有示数。" }
  ],
  pitfalls: ["看到电流表并联在灯泡两端，就立刻选“电流表被烧坏”。要先看干路里有没有电阻极大的电压表，干路已经近似断路时，电流表不会烧坏。"],
  summary: "电压表与电流表互换：电压表串联进干路导致几乎无电流，灯不亮、电流表无示数也不烧坏，电压表有示数且接近电源电压。"
},

"9": {
  keys: [
    { q: "汤汁冒“热气”", src: "选项 A", m: "看得见的“热气”“白气”都不是水蒸气，而是小水珠。", at: [["A", "“热气”是锅内高温水蒸气上升遇冷**液化**形成的小水珠"]] },
    { q: "沸腾过程中", src: "选项 B", m: "沸腾时温度不变，但一直在吸热且汤汁汽化质量减少。", at: [["B", "汤汁沸腾时虽然温度不变，但一方面持续吸收热量，另一方面水分不断汽化散失"]] },
    { q: "“热”得烫嘴", src: "选项 C", m: "烫嘴说明物体很烫，指的是温度高。", at: [["C", "“热”得烫嘴是指羊排的温度很高"]] },
    { q: "沸腾后可以改用小火", src: "选项 D", m: "沸腾必须同时达到沸点并继续吸热，小火仍在供热。", at: [["D", "液体持续沸腾必须继续吸热"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "液化与沸腾的特点", content: "“白气”“热气”是水蒸气遇冷液化成的小水珠；液体沸腾需要达到沸点并持续吸热，沸腾过程中温度保持不变。" },
    { name: "温度、热量与内能的区分", content: "日常话语中的“热”有不同含义：冷热、烫手里的“热”指温度；吸热、放热里的“热”指热量；摩擦生热里的“热”指内能。" }
  ],
  idea: "这道题把物态变化和热学概念放在做菜情景里考查，逐项抓住关键词（“热气”、沸腾时内能、“热”的含义、改用小火的原因）判断对错。",
  options: [
    { key: "A", correct: false, reason: "肉眼能看见的“热气”是锅内高温水蒸气上升遇冷**液化**形成的小水珠，不是汽化现象（水蒸气是看不见的）。" },
    { key: "B", correct: false, reason: "汤汁沸腾时虽然温度不变，但一方面持续吸收热量，另一方面水分不断汽化散失导致质量改变，因此内能会发生变化，并非“内能不变”。" },
    { key: "C", correct: true, reason: "刚出锅的羊排“热”得烫嘴是指羊排的温度很高，这里的“热”表示温度高。" },
    { key: "D", correct: false, reason: "液体持续沸腾必须继续吸热。改用小火后灶具仍在提供热量以维持沸腾，只是为了节约燃料，因为开大火也不会让沸腾的汤汁温度再升高。" }
  ],
  pitfalls: ["看到“沸腾温度不变”，就误以为内能也不变。决定内能的因素有温度、质量、状态等，沸腾时既在吸热、又有状态变化和水分减少，不能说内能不变。"],
  summary: "白气是液化不是汽化；沸腾时温度不变但必须继续吸热；“烫”说的是温度高。"
},

"10": {
  keys: [
    { q: "乙在 5min 到 10min 是水平线段", src: "题图", m: "有温度不变的熔化过程，说明乙是晶体，熔点为 80℃。", at: [[1, "乙的图线在 $5\\,\\text{min}\\sim10\\,\\text{min}$ 内是一条高度为 $80\\,^\\circ\\text{C}$ 的水平线段"]] },
    { q: "甲的图线一直向上弯，没有水平段", src: "题图", m: "甲没有固定熔点，说明甲是非晶体。", at: [[1, "甲的图线温度一直在上升，没有水平段"]] },
    { q: "a 点是甲、乙两条图线的交点", src: "题图", m: "交点只表示那一时刻甲、乙温度相同，不能确定非晶体甲的状态。", at: [[2, "交点 $a$ 只说明此时甲和乙的温度相同"]] }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "晶体与非晶体的熔化图像", content: "晶体有固定的熔点，熔化图像中有一段温度不变的水平线段，熔化时继续吸热，且同种晶体的凝固点等于熔点；非晶体没有固定熔点，受热时边吸热边升温、逐渐变软变稀。" }
  ],
  idea: "先在图上找有没有温度保持不变的水平线段：有水平线段的是晶体，没有水平线段的是非晶体，再逐项核对熔点、吸热和状态。",
  figures: [{
    svg: figQ10,
    caption: "乙有 $80\\,^\\circ\\text{C}$ 的水平熔化段是晶体，甲无水平段是非晶体",
    legend: [
      { color: "#e11d48", style: "solid", label: "乙（晶体，熔点与凝固点均为 $80\\,^\\circ\\text{C}$）" },
      { color: "#2563eb", style: "solid", label: "甲（非晶体，无固定熔点）" },
      { color: "#64748b", style: "dashed", label: "时间与温度刻度辅助线" }
    ]
  }],
  steps: [
    { title: "区分晶体和非晶体", work: ["乙的图线在 $5\\,\\text{min}\\sim10\\,\\text{min}$ 内是一条高度为 $80\\,^\\circ\\text{C}$ 的水平线段，说明乙在 $80\\,^\\circ\\text{C}$ 时熔化，乙是**晶体**，熔点和凝固点都是 $80\\,^\\circ\\text{C}$。", "甲的图线温度一直在上升，没有水平段，说明甲没有固定熔点，甲是**非晶体**。"] },
    { title: "看吸热和交点 a", work: ["晶体在熔化过程中（$5\\,\\text{min}\\sim10\\,\\text{min}$）虽然温度不变，但一直在吸收热量。", "交点 $a$ 只说明此时甲和乙的温度相同；甲是非晶体，熔化时没有固液分界温度，单凭 $a$ 点无法判断甲一定已经完全变成液态。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "把甲和乙说反了。有水平段的乙是晶体，一直升温、没有水平段的甲是非晶体。" },
    { key: "B", correct: false, reason: "乙是晶体，在 $5\\,\\text{min}\\sim10\\,\\text{min}$ 的熔化过程中温度保持 $80\\,^\\circ\\text{C}$ 不变，但一直在吸收热量。" },
    { key: "C", correct: false, reason: "甲是非晶体，没有固定熔点，受热时逐渐变软、变稀，不能单凭与乙图线的交点 $a$ 就断定甲一定是液态。" },
    { key: "D", correct: true, reason: "乙熔化时水平段对应的纵轴温度是 $80\\,^\\circ\\text{C}$，同种晶体的凝固点与熔点相同，所以乙的熔点和凝固点都是 $80\\,^\\circ\\text{C}$。" }
  ],
  pitfalls: ["容易把图像变平（温度不变）误当成“停止吸热”。晶体熔化时吸收的热量用来破坏分子结构，所以温度不变但仍在持续吸热。"],
  summary: "熔化图像看水平段：有水平段就是晶体，水平段高度是熔点（也是凝固点），水平段里照样吸热。"
},

"11": {
  keys: [
    { q: "USB接口输出电压约为5V", src: "选项 A", m: "常见电脑标准 USB 接口的输出电压就是 5V。", at: [["A", "电脑标准 USB 接口输出电压就是 $5\\,\\text{V}$"]] },
    { q: "家用空调正常工作的电流约5A", src: "选项 B", m: "家用空调功率约 1000W 左右，在 220V 电路中电流约 5A。", at: [["B", "$I=\\dfrac{P}{U}=\\dfrac{1100\\,\\text{W}}{220\\,\\text{V}}=5\\,\\text{A}$"]] },
    { q: "洗澡水的温度大约是60℃左右", src: "选项 C", m: "对比人体正常体温约 37℃，60℃ 的水会烫伤皮肤。", at: [["C", "舒适的洗澡水温度略高于人体正常体温"]] },
    { q: "人体干燥时的电阻大约是3000Ω", src: "选项 D", m: "人体干燥时电阻约为几千欧，潮湿时会降到几百欧。", at: [["D", "人体干燥时的电阻通常在几千欧左右"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "常见电学与温度估测值", content: "标准 USB 输出电压约 $5\\,\\text{V}$，我国家庭电路电压 $220\\,\\text{V}$，人体的安全电压不高于 $36\\,\\text{V}$；舒适洗澡水温约 $40\\,^\\circ\\text{C}$；人体干燥时电阻约为几千欧。" }
  ],
  idea: "把四个选项逐一和生活常识或简单估算公式对照，特别注意人体正常体温约 37℃ 和家庭电路电压 220V 这两个参照标准。",
  options: [
    { key: "A", correct: true, reason: "电脑标准 USB 接口输出电压就是 $5\\,\\text{V}$，给手机充电的普通充电头输出电压也多为 $5\\,\\text{V}$。" },
    { key: "B", correct: true, reason: "普通家用空调制冷功率约 $1100\\,\\text{W}$，家庭电路电压 $220\\,\\text{V}$，正常工作电流 $I=\\dfrac{P}{U}=\\dfrac{1100\\,\\text{W}}{220\\,\\text{V}}=5\\,\\text{A}$，估测合理。" },
    { key: "C", correct: false, reason: "舒适的洗澡水温度略高于人体正常体温（约 $37\\,^\\circ\\text{C}$），大约是 $40\\,^\\circ\\text{C}$ 左右；$60\\,^\\circ\\text{C}$ 的水太烫，会烫伤皮肤。" },
    { key: "D", correct: true, reason: "人体干燥时的电阻通常在几千欧左右（潮湿时才会降到几百欧），估测大约为 $3000\\,\\Omega$ 符合实际。" }
  ],
  pitfalls: ["对空调电流没概念时，记住家用空调是大功率电器（约 1000W 以上），用功率除以 220V 就能算出电流在 5A 左右。"],
  summary: "物理估测题先找参照：温度对照人体 37℃，电流用常见功率除以 220V 估算。"
},

"12": {
  keys: [
    { q: "碘熔点：114℃，碘沸点：184℃", src: "题图第一幅", m: "水沸腾时最高温度约 100℃，低于碘的熔点 114℃，不会让碘先熔化。", at: [["A", "水的沸点约 $100\\,^\\circ\\text{C}$，低于碘的熔点 $114\\,^\\circ\\text{C}$"]] },
    { q: "支架 A 在上方夹温度计，支架 B 在下方托烧杯", src: "题图第二幅", m: "安装加热器材要自下而上，先定下方支架 B，再定上方支架 A。", at: [["B", "必须**自下而上**安装"]] },
    { q: "用酒精灯灼烧铅笔芯", src: "选项 C", m: "铅笔芯主要成分是石墨，温度越高电阻反而越小。", at: [["C", "铅笔芯（石墨）温度升高时，电阻**减小**"]] },
    { q: "电压表并联在 L₁ 两端，L₁ 与 L₂ 串联", src: "题图第四幅", m: "两灯不亮说明断路，电压表有示数说明断路出在 L₁ 处。", at: [["D", "电压表测 $\\text{L}_1$ 两端电压且有示数"]] }
  ],
  answer: "AD",
  knowledge: [
    { name: "升华实验与水沸腾器材组装", content: "碘升华实验用水浴加热可控制温度不超过 $100\\,^\\circ\\text{C}$，防止碘达到熔点 $114\\,^\\circ\\text{C}$ 而先熔化再汽化；加热实验器材应按“自下而上”顺序组装。" },
    { name: "串联电路断路故障判断", content: "串联电路中两灯都不亮通常为断路；若并联在某灯两端的电压表有示数（接近电源电压），说明该灯以外的电路连通，断路发生在与电压表并联的这盏灯处。" }
  ],
  idea: "四幅图对应四个课本经典实验，逐一检查操作细节、材料电阻随温度的变化规律和串联电路断路现象。",
  options: [
    { key: "A", correct: true, reason: "水的沸点约 $100\\,^\\circ\\text{C}$，低于碘的熔点 $114\\,^\\circ\\text{C}$，用水浴加热可以确保固态碘不会熔化，看到的紫色碘蒸气一定是直接升华得到的；而酒精灯火焰温度远高于 $114\\,^\\circ\\text{C}$，直接加热容易使碘先熔化再汽化。" },
    { key: "B", correct: false, reason: "组装水沸腾实验器材必须**自下而上**安装：先放酒精灯，根据外焰高度确定下方支架 B 的高度，再放上烧杯并安装上方支架 A 固定温度计。选项把 A 和 B 的顺序说反了。" },
    { key: "C", correct: false, reason: "铅笔芯（石墨）温度升高时，电阻**减小**，电路中电流增大，所以小灯泡应变**亮**，而不是变暗。" },
    { key: "D", correct: true, reason: "题图第四幅中 $\\text{L}_1$ 与 $\\text{L}_2$ 串联，两灯不亮说明电路发生断路；电压表测 $\\text{L}_1$ 两端电压且有示数，说明 $\\text{L}_2$、开关和电源之间是通路，断路发生在 $\\text{L}_1$ 处，可能是 $\\text{L}_1$ 与灯座接触不良。" }
  ],
  pitfalls: ["选项 C 极易和“加热金属钨丝（日光灯废灯丝）”混为一谈：金属温度升高电阻变大、灯变暗，而铅笔芯（石墨）温度升高电阻变小、灯变亮。"],
  summary: "课本实验抓关键差异：水浴防熔化、组装自下而上、石墨升温电阻减小、串联电压表有示数断路在被测处。"
},

"13": {
  keys: [
    { q: "蒸汽弹射装置", m: "气缸内高温高压蒸汽膨胀推活塞做功，把内能转化为机械能。", at: [[1, "高温高压蒸汽体积膨胀，向右推动活塞做功"]] },
    { q: "图b为四冲程汽油机的工作示意图", m: "逐一看进气门、排气门开闭和活塞运动方向，识别四个冲程。", at: [[2, "图 b 中甲是吸气冲程，乙是压缩冲程，丙是做功冲程，丁是排气冲程"]] },
    { q: "减小活塞与气缸之间的摩擦力", src: "选项 D", m: "摩擦减小，克服摩擦做的额外功减少，装置效率提高。", at: [["D", "减小活塞与气缸之间的摩擦，可以减少克服摩擦做的额外功"]] }
  ],
  crux: 2,
  answer: "AD",
  knowledge: [
    { name: "四冲程汽油机的工作过程", content: "吸气（进气门开、活塞下移）、压缩（两门关、活塞上移，机械能转内能）、做功（两门关、火花塞点火、活塞下移，内能转机械能）、排气（排气门开、活塞上移）。其中只有做功冲程对外提供动力，其余三个冲程都靠飞轮惯性完成。" }
  ],
  idea: "先看图 a 蒸汽弹射装置的能量转化，再逐一认出图 b 中甲、乙、丙、丁分别是什么冲程，最后逐项核对。",
  steps: [
    { title: "分析图 a 的蒸汽弹射装置", work: ["气缸内高温高压蒸汽体积膨胀，向右推动活塞做功，把蒸汽的内能转化为机械能，通过牵引索和滑轮拉动舰载机向前加速起飞。"] },
    { title: "识别图 b 的四个冲程", work: ["甲：左进气门打开、右排气门关闭、活塞下移，是**吸气冲程**。", "乙：两气门都关闭、活塞上移，是**压缩冲程**（机械能转化为内能）。", "丙：两气门都关闭、火花塞打出电火花、活塞下移，是**做功冲程**（内能转化为机械能）。", "丁：左进气门关闭、右排气门打开、活塞上移，是**排气冲程**。", "可见图 b 中甲是吸气冲程，乙是压缩冲程，丙是做功冲程，丁是排气冲程。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "图 a 中气缸内的蒸汽体积膨胀推动活塞做功，将内能转化为机械能，再经牵引索使舰载机获得向前的牵引力。" },
    { key: "B", correct: false, reason: "四冲程汽油机中，只有丙（做功冲程）是燃气对外做功提供动力，甲（吸气）、乙（压缩）、丁（排气）**三个**冲程都是依靠飞轮的惯性完成的，不是只有甲冲程。" },
    { key: "C", correct: false, reason: "蒸汽弹射装置是把内能转化为机械能，与图 b 中的**丙（做功冲程）**原理相似；图乙是压缩冲程，能量转化是机械能转化为内能，方向正好相反。" },
    { key: "D", correct: true, reason: "减小活塞与气缸之间的摩擦，可以减少克服摩擦做的额外功，使更多能量用于推动舰载机，从而提高蒸汽弹射装置的效率。" }
  ],
  pitfalls: ["识别冲程不要凭顺序盲猜“甲乙丙丁”，必须看图里的三个细节：哪扇气门打开、火花塞有没有点火、活塞往上还是往下。"],
  summary: "认冲程先看气门再看活塞和火花塞；内能转机械能找做功冲程，另三个冲程全靠飞轮惯性。"
},

"14": {
  keys: [
    { q: "可在不通电的情况下长时间对外放热", m: "需要让蓄热砖储存尽量多的能量，应选比热容大、质量大的材料。", at: [["A", "由 $Q=cm\\Delta t$ 可知，应选用比热容**较大**的材料"], ["C", "质量 $m$ 越大，升高相同温度时吸收并储存的能量越多"]] },
    { q: "通过热传递改变周围物体的内能", src: "选项 B", m: "高温蓄热砖与低温周围物体有温度差，靠热传递放热。", at: [["B", "高温的蓄热砖与周围温度较低的物体存在温度差"]] },
    { q: "含有的热量", src: "选项 D", m: "热量是过程量，不能说物体“含有”热量，这是高频概念坑。", at: [["D", "热量是过程量，只能说“吸收”或“放出”热量"]] }
  ],
  answer: "BC",
  knowledge: [
    { name: "比热容与储热公式", content: "$Q=cm\\Delta t$，在温度变化量 $\\Delta t$ 一定时，比热容 $c$ 越大、质量 $m$ 越大，物体吸收或放出的热量 $Q$ 就越多。" },
    { name: "内能与热量的区别", content: "内能是状态量，可以说物体“具有”内能、内能“增加或减少”；热量是过程量，只能说“吸收”或“放出”热量，绝不能说物体“含有”或“具有”热量。" }
  ],
  idea: "用公式 $Q=cm\\Delta t$ 判断蓄热砖该选什么比热容和质量，同时紧盯“热传递”和“含有热量”这两个热学概念词。",
  options: [
    { key: "A", correct: false, reason: "蓄热砖需要在通电升温时储存更多能量并在断电后长时间放热，由 $Q=cm\\Delta t$ 可知，应选用比热容**较大**的材料，而不是较小的。" },
    { key: "B", correct: true, reason: "高温的蓄热砖与周围温度较低的物体存在温度差，对外放热时通过热传递的方式改变周围物体的内能。" },
    { key: "C", correct: true, reason: "由 $Q=cm\\Delta t$ 可知，在比热容和升高温度相同时，蓄热砖的质量 $m$ 越大，升高相同温度时吸收并储存的能量越多。" },
    { key: "D", correct: false, reason: "热量是过程量，只能说“吸收”或“放出”热量，不能说蓄热砖“含有”热量；放热过程中逐渐减少的是蓄热砖的**内能**。" }
  ],
  pitfalls: ["见到“含有热量”“具有热量”“热量增大/减少”这类说法，不用犹豫，直接判错。"],
  summary: "储热选大比热容、大质量；温差传热叫热传递；热量只说吸收放出，不说含有。"
},

"15": {
  keys: [
    { q: "将a、b两触点接入台灯电路", m: "接入电路的是触点 a 到滑片之间的那一段电阻丝（图乙左上方弧段）。", at: [[1, "电流从触点 a 进入电阻丝，顺时针走到滑片，再经滑片流向触点 b"]] },
    { q: "滑片顺时针旋转", src: "选项 C", m: "顺时针转动时，滑片离触点 a 越来越远，接入电阻丝变长。", at: [[2, "滑片顺时针旋转时，滑片远离 a、靠近 c"]] },
    { q: "闭合开关前", src: "选项 D", m: "为了保护电路，闭合开关前变阻器应调到最大阻值处。", at: [[3, "闭合开关前应使接入电路的电阻最大"]] }
  ],
  crux: 1,
  answer: "BD",
  knowledge: [
    { name: "电位器（滑动变阻器）的工作原理", content: "通过改变接入电路中电阻丝的**长度**来改变电阻；调节用电器亮度或音量时应与用电器**串联**；闭合开关前滑片应移到阻值最大处以保护电路。" }
  ],
  idea: "先在图乙里找出“接 a、b 两触点”时哪一段电阻丝接进了电路，再看滑片顺时针转时这段电阻丝是变长还是变短。",
  figures: [{
    svg: figQ15,
    caption: "接 a、b 两触点时，接入电路的是蓝色标出的电阻丝段",
    legend: [
      { color: "#2563eb", style: "solid", label: "当前接入电路的电阻丝段（a 到滑片）" },
      { color: "#e11d48", style: "solid", label: "滑片顺时针旋转方向（电阻丝变长，灯变暗）" }
    ]
  }],
  steps: [
    { title: "找接入电路的电阻丝", work: ["接 a、b 两触点时，电流从触点 a 进入电阻丝，顺时针走到滑片，再经滑片流向触点 b（图中蓝色弧段），滑片到 c 之间的电阻丝没有接入电路。"] },
    { title: "判断顺时针旋转时的变化", work: ["滑片顺时针旋转时，滑片远离 a、靠近 c，接入电路的电阻丝长度**变长**，接入电阻**变大**。", "台灯电路电源电压不变，电路中电流**变小**，所以灯泡变**暗**。"] },
    { title: "判断闭合开关前的滑片位置", work: ["为保护电路，闭合开关前应使接入电路的电阻最大，也就是让 a 到滑片的电阻丝最长，所以滑片应旋至靠近 **c** 处。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "电位器是通过改变接入电路中电阻丝的**长度**来改变电阻大小的，不是改变横截面积。" },
    { key: "B", correct: true, reason: "电位器必须与灯泡串联，才能通过改变自身电阻来改变电路中的电流，从而调节灯泡亮度。" },
    { key: "C", correct: false, reason: "接 a、b 时，将滑片顺时针旋转，接入电阻丝变长、电阻变大、电流变小，灯泡会变**暗**，不是变亮。" },
    { key: "D", correct: true, reason: "闭合开关前将滑片旋至靠近 c 处，a 到滑片之间的电阻丝最长，接入电路的阻值最大，能起到保护电路的作用。" }
  ],
  pitfalls: ["不要一看到“顺时针旋转”就按生活里拧音量旋钮的经验盲选“变亮”，一定要看题干接的是 a、b 还是 b、c。接 a、b 顺时针变暗，接 b、c 顺时针才会变亮。"],
  summary: "电位器先看接哪两个触点，标出接入的那段电阻丝，再看旋转方向让这段电阻丝变长还是变短。"
},

"16": {
  keys: [
    { q: "安培", m: "国际单位制中电流的基本单位是安培（符号 A）。", at: [["idea", "以法国物理学家安培的名字作为**电流**的单位"]] },
    { q: "电阻的单位", m: "电阻的单位是欧姆（符号 Ω），由德国物理学家欧姆命名。", at: [["idea", "以德国物理学家**欧姆**的名字作为电阻的单位"]] },
    { q: "归纳出一段导体中电流与电压和电阻之间的定量关系", m: "这就是欧姆定律，进一步印证第二空填欧姆。", at: [["idea", "最先通过实验归纳出欧姆定律"]] }
  ],
  answer: "电流；欧姆",
  knowledge: [
    { name: "电学基本物理量的单位与科学家", content: "电流的单位是安培（$\\text{A}$），电压的单位是伏特（$\\text{V}$），电阻的单位是欧姆（$\\Omega$）。" }
  ],
  idea: "物理学中，以法国物理学家安培的名字作为**电流**的单位（符号 $\\text{A}$）；以德国物理学家**欧姆**的名字作为电阻的单位（符号 $\\Omega$），他最先通过实验归纳出欧姆定律（$I=\\dfrac{U}{R}$）。",
  pitfalls: ["注意第二空问的是物理学家的名字“欧姆”，不是问物理量“电阻”。"],
  summary: "牢记电学三大基本单位与科学家对应：电流用安培，电压用伏特，电阻用欧姆。"
},

"17": {
  keys: [
    { q: "出门前先要给它充满电", m: "充电时充电宝消耗电能，把电能储存为内部的化学能。", at: [["idea", "给充电宝充电时，充电宝消耗电能，将**电能转化为化学能**"]] },
    { q: "使用充电宝给手机充电时", m: "此时充电宝向外输出电能，给手机提供电力。", at: [["idea", "充电宝向外提供电能，在电路中相当于**电源**"]] }
  ],
  answer: "电能转化为化学能；电源",
  knowledge: [
    { name: "蓄电池充放电时的角色与能量转化", content: "电池充电时相当于用电器，将电能转化为化学能储存起来；电池对外放电时相当于电源，将化学能转化为电能。" }
  ],
  idea: "分清两个过程谁在供电、谁在用电：给充电宝充电时，充电宝消耗电能，将**电能转化为化学能**储存在内部（此时相当于用电器）；用充电宝给手机充电时，充电宝向外提供电能，在电路中相当于**电源**（此时手机电池相当于用电器）。",
  pitfalls: ["注意两句话的对象不同：第一空问的是“给充电宝充电”，第二空问的是“用充电宝给手机充电”，不要把两个过程的角色弄反。"],
  summary: "电池充电当用电器（电能转化学能），电池放电当电源（化学能转电能）。"
},

"18": {
  keys: [
    { q: "原子核对核外电子束缚能力强弱的排序图", m: "从题图看出，左上端“弱”的是毛皮，右下端“强”的是梳子。", at: [[1, "题图箭头左上端（最弱）是毛皮，右下端（最强）是梳子"]] },
    { q: "毛皮", m: "毛皮束缚电子能力最弱，和束缚能力最强的物质摩擦最易起电，且毛皮会失去电子。", at: [[1, "毛皮与**梳子**对电子的束缚能力相差最大"], [2, "毛皮束缚电子能力弱，摩擦时会**失去**带负电的电子"]] }
  ],
  crux: 1,
  answer: "梳子；正",
  knowledge: [
    { name: "摩擦起电的实质", content: "摩擦起电不是创造了电荷，而是电子发生了转移。原子核对电子束缚能力相差越大的两种物质越容易起电；束缚能力弱的失去电子带正电，束缚能力强的得到电子带负电。" }
  ],
  idea: "先看题图里从“弱”到“强”的顺序，找到与毛皮相差最远的物质；再根据“失电子带正电、得电子带负电”判断毛皮带什么电。",
  steps: [
    { title: "找最容易起电的物质", work: ["题图箭头左上端（最弱）是毛皮，右下端（最强）是梳子。", "两种物质原子核对核外电子的束缚能力相差越大，摩擦时越容易发生电子转移，所以毛皮与**梳子**对电子的束缚能力相差最大，摩擦最容易起电。"] },
    { title: "判断毛皮带的电荷", work: ["毛皮束缚电子能力弱，摩擦时会**失去**带负电的电子，缺少电子，因此毛皮带**正**电（梳子得到电子带负电）。"] }
  ],
  pitfalls: ["不要记成“束缚能力弱就带负电”。电子本身带负电，失去负电荷后剩下多余的正电荷，所以失去电子的物体带正电。"],
  summary: "排序图两端相差最远最易起电；束缚电子弱的失电子带正电，强的得电子带负电。"
},

"19": {
  keys: [
    { q: "超高的压力下", m: "压铸机挤压铸造金属，对金属做功，使铸造金属的内能增大。", at: [["idea", "压铸机在超高压力下挤压铸造金属，是对金属**做功**"]] },
    { q: "冷却让液态的铸造金属", m: "液态金属冷却后变成固态零部件，这是凝固过程。", at: [["idea", "由液态变为固态的物态变化叫**凝固**"]] }
  ],
  answer: "做功；凝固",
  knowledge: [
    { name: "改变内能的两种方式", content: "做功（能量的转化，如压缩、摩擦）和热传递（能量的转移，靠温度差）。" },
    { name: "凝固", content: "物质由液态变为固态的过程叫凝固，凝固需要放热。" }
  ],
  idea: "第一空抓住“超高的压力”：压铸机在超高压力下挤压铸造金属，是对金属**做功**，通过做功的方式增大金属的内能；第二空抓住状态变化：液态金属在模具中冷却放热变成固态零部件，由液态变为固态的物态变化叫**凝固**。",
  pitfalls: ["第一空容易受“维持在液态”影响误填“热传递”，注意前面明确给了“超高的压力下”，高压挤压属于做功。"],
  summary: "高压挤压或摩擦改变内能是做功，温差传热是热传递；液态变固态是凝固。"
},

"20": {
  keys: [
    { q: "只有在插入正确的钥匙时才能转动并闭合", m: "每把钥匙对应一个开关，插入转动才闭合，不插就是断开的。", at: [[1, "设两把钥匙对应的开关为 $\\text{S}_1$、$\\text{S}_2$"]] },
    { q: "必须插入两把钥匙转动，才能使控制大门的电动机工作", m: "两个开关必须同时闭合，断开任意一个电动机都不工作，说明两开关串联。", at: [[1, "$\\text{S}_1$、$\\text{S}_2$ 必须**串联**"]] },
    { goal: true, q: "设计出符合这个工作的电路图", m: "将电源、开关 S₁、开关 S₂ 和电动机 M 依次串联成闭合回路。" }
  ],
  crux: 1,
  answer: "将两个钥匙型开关 $\\text{S}_1$、$\\text{S}_2$ 与电动机 $\\text{M}$、电源依次串联（详见图解）。",
  knowledge: [
    { name: "串联开关的控制作用", content: "几个开关串联在电路中时，只有所有开关同时闭合，电路才接通，任何一个开关断开，用电器都不工作。" }
  ],
  idea: "先根据“两把钥匙缺一不可”判断两个开关的连接方式，再把两个开关与电动机、电源按标准电路符号连成一条回路。",
  figures: [{
    svg: figQ20,
    caption: "两个钥匙型开关 $\\text{S}_1$、$\\text{S}_2$ 与电动机 $\\text{M}$ 依次串联在电源两端",
    legend: [{ color: "#e11d48", style: "solid", label: "应画出的串联电路部分（原有方框与电源端子为黑色）" }]
  }],
  steps: [
    { title: "确定连接方式", work: ["设两把钥匙对应的开关为 $\\text{S}_1$、$\\text{S}_2$。必须同时闭合 $\\text{S}_1$ 和 $\\text{S}_2$，电动机 $\\text{M}$ 才能工作；只闭合其中一把，电动机不能工作，说明 $\\text{S}_1$、$\\text{S}_2$ 必须**串联**，并与电动机 $\\text{M}$ 串联在同一条回路中。"] },
    { title: "规范作图", work: ["在原图方框内，从左侧“电源”的两个圆圈端子引出导线，依次画上开关 $\\text{S}_1$、开关 $\\text{S}_2$ 和电动机符号（圆圈内写正体 $\\text{M}$），拐角画成直角，导线首尾接牢。"] }
  ],
  check: "检验三种情况：只闭 $\\text{S}_1$ 电路断，门不开；只闭 $\\text{S}_2$ 电路断，门不开；同时闭合 $\\text{S}_1$、$\\text{S}_2$ 电路通，电动机工作，满足必须插入两把钥匙才能启动电动机的要求。",
  scoring: ["参考分法（共 3 分）：$\\text{S}_1$、$\\text{S}_2$ 与电动机 $\\text{M}$ 串联关系正确 2 分；电路符号规范（含 $\\text{S}_1$、$\\text{S}_2$、$\\text{M}$ 标注）、导线横平竖直无缺口 1 分。"],
  pitfalls: ["把两个开关画成并联。并联时只要插一把钥匙就能打开金库大门，不符合“必须插入两把钥匙”的要求。", "不要把电动机画成灯泡或电阻符号，电动机的标准符号是圆圈里写大写字母 M。"],
  summary: "多个开关“同时闭合才工作，缺一不可”就是开关串联；“任闭合一个就能工作”才是开关并联。"
},

"21": {
  keys: [
    { q: "自动感应开关S会闭合，电动机就正常工作，同时吹出热风", m: "开关 S 闭合时，电动机和加热电阻丝同时工作，说明 S 控制整个电路，在干路上。", at: [[2, "自动感应开关 $\\text{S}$ 应串联在**干路**上"]] },
    { q: "电动机正常工作电压为220V", m: "电源电压是 220V，只有并联才能保证电动机两端电压等于 220V，正常工作。", at: [[1, "电动机 $\\text{M}$ 与加热电阻丝 $R$ 必须**并联**"]] },
    { q: "加热电阻丝用电阻符号表示", m: "加热电阻丝画成长方形定值电阻符号，标注 R。", at: [[3, "加热电阻丝画长方形电阻符号并标 $R$"]] },
    { goal: true, q: "画出自动感应干手器的电路图", m: "在原图 220V 电源两端画出干路开关 S 以及 M 与 R 并联的两条支路。" }
  ],
  crux: 1,
  answer: "将电动机 $\\text{M}$ 与加热电阻丝 $R$ 并联，自动感应开关 $\\text{S}$ 串联在干路中，接在 $220\\,\\text{V}$ 电源两端（详见图解）。",
  knowledge: [
    { name: "并联电路的电压特点与干路开关", content: "并联电路各支路两端电压都等于电源电压；串联在干路上的开关可以同时控制所有支路用电器的通断。" }
  ],
  idea: "先由“电源 220V”和“电动机正常工作电压 220V”推出电动机与加热电阻丝必须并联，再根据开关 S 同时控制电动机和加热电阻丝，确定 S 在干路上。",
  figures: [{
    svg: figQ21,
    caption: "干路开关 $\\text{S}$ 控制整条电路，电动机 $\\text{M}$ 与加热电阻丝 $R$ 并联在 $220\\,\\text{V}$ 电源两端",
    legend: [{ color: "#e11d48", style: "solid", label: "应画出的并联电路部分（原有方框与 220V 电源端子为黑色）" }]
  }],
  steps: [
    { title: "判断电动机与加热电阻丝的连接", work: ["题图电源电压为 $220\\,\\text{V}$，电动机正常工作电压也是 $220\\,\\text{V}$，因此电动机 $\\text{M}$ 与加热电阻丝 $R$ 必须**并联**。"], why: "如果把电动机和加热电阻丝串联，电动机和加热电阻丝会分走电源电压，电动机两端电压将小于 $220\\,\\text{V}$，无法正常工作。" },
    { title: "确定开关 S 的位置", work: ["手靠近时开关 $\\text{S}$ 闭合，电动机和加热电阻丝同时工作吹出热风，断开时同时停止，所以自动感应开关 $\\text{S}$ 应串联在**干路**上。"] },
    { title: "规范作图", work: ["从原图底部 $220\\,\\text{V}$ 的两个圆圈端子引出导线，干路画开关 $\\text{S}$，两条支路分别画电动机 $\\text{M}$ 和加热电阻丝（加热电阻丝画长方形电阻符号并标 $R$），分叉与汇合节点处点上实心黑点。"] }
  ],
  check: "闭合开关 $\\text{S}$，电动机 $\\text{M}$ 与加热电阻丝 $R$ 两端电压均为 $220\\,\\text{V}$，同时工作吹出热风；断开 $\\text{S}$，电动机与加热电阻丝同时停止工作，满足手靠近吹热风、手离开停机的要求。",
  scoring: ["参考分法（共 3 分）：电动机 $\\text{M}$ 与加热电阻丝 $R$ 并联 1 分；开关 $\\text{S}$ 串联在干路上 1 分；元件符号规范、节点画实心点、导线与 $220\\,\\text{V}$ 电源接牢 1 分。"],
  pitfalls: ["看到“同时工作”就错把电动机和加热电阻丝画成串联。串联会让电动机分压不足 $220\\,\\text{V}$，不能正常工作；干路开关控制并联电路同样能实现同时工作。"],
  summary: "多个用电器额定电压都等于电源电压时，必须并联；要求这些用电器同时启停，就把开关放在干路上。"
},

"22": {
  keys: [
    { q: "在如图所示的电路中", m: "沿实物图查清：L₁ 与 L₂ 并联，A₁ 测干路总电流，A₂ 只测 L₁ 支路电流。", at: [[1, "电流表 $\\text{A}_1$ 测干路总电流，$\\text{A}_2$ 测通过 $\\text{L}_1$ 的支路电流"]] },
    { q: "电流表A₁示数为0.5A", m: "干路总电流 $I=0.5\\,\\text{A}$。", at: [[2, "$I=0.5\\,\\text{A}$"]] },
    { q: "电流表A₂示数为0.3A", m: "通过小灯泡 L₁ 的支路电流 $I_1=0.3\\,\\text{A}$。", at: [[2, "$I_1=0.3\\,\\text{A}$"]] },
    { goal: true, q: "通过小灯泡L₂的电流", m: "用干路总电流减去通过 L₁ 的支路电流。" }
  ],
  crux: 1,
  end: [2, "$I_2=I-I_1=0.5\\,\\text{A}-0.3\\,\\text{A}=0.2\\,\\text{A}$"],
  answer: "$0.2\\,\\text{A}$",
  knowledge: [
    { name: "并联电路的电流规律", content: "并联电路中，干路总电流等于各支路电流之和，即 $I=I_1+I_2$。" }
  ],
  idea: "先从实物图电源左端正极出发走一遍电流路径，认清两灯并联以及两块电流表各自测哪里的电流，再用并联电流规律相减即可。",
  figures: [{
    svg: figQ22,
    caption: "实物电路整理后的等效电路图（电源左正右负，与原图一致）",
    legend: [
      { color: "#2563eb", style: "solid", label: "通过 $\\text{L}_1$ 与 $\\text{A}_2$ 的支路电流（$I_1=0.3\\,\\text{A}$）" },
      { color: "#e11d48", style: "solid", label: "通过 $\\text{L}_2$ 的支路电流（$I_2=0.2\\,\\text{A}$）" }
    ]
  }],
  steps: [
    { title: "分析实物电路连接方式", work: ["从电源左端正极“+”出发，电流先全部经过电流表 $\\text{A}_1$，再从 $\\text{A}_1$ 负接线柱分成两条支路。", "上方支路经过 $\\text{L}_1$，再进入电流表 $\\text{A}_2$ 的正接线柱、穿过 $\\text{A}_2$ 到达 $\\text{A}_2$ 负接线柱（图中蓝色箭头）；下方支路经过 $\\text{L}_2$ 后直接连到 $\\text{A}_2$ 的负接线柱，没有穿过 $\\text{A}_2$ 内部（图中红色箭头）。", "两股电流在 $\\text{A}_2$ 负接线柱处汇合，经开关回到电源右端负极“−”。所以 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，电流表 $\\text{A}_1$ 测干路总电流，$\\text{A}_2$ 测通过 $\\text{L}_1$ 的支路电流。"] },
    { title: "求通过小灯泡 L₂ 的电流", work: ["由题意知干路总电流 $I=0.5\\,\\text{A}$，通过 $\\text{L}_1$ 的电流 $I_1=0.3\\,\\text{A}$。", "根据并联电路电流规律 $I=I_1+I_2$，通过小灯泡 $\\text{L}_2$ 的电流：", "$I_2=I-I_1=0.5\\,\\text{A}-0.3\\,\\text{A}=0.2\\,\\text{A}$", "答：通过小灯泡 $\\text{L}_2$ 的电流是 $0.2\\,\\text{A}$。"], why: "并联电路干路电流等于各支路电流之和，已知总电流和一条支路电流，相减即得另一条支路电流。" }
  ],
  check: "检验两支路电流之和：$I_1+I_2=0.3\\,\\text{A}+0.2\\,\\text{A}=0.5\\,\\text{A}$，正好等于干路电流表 $\\text{A}_1$ 的示数，合理。",
  scoring: ["参考分法（共 4 分）：指出 $\\text{L}_1$、$\\text{L}_2$ 并联及 $\\text{A}_1$ 测干路、$\\text{A}_2$ 测 $\\text{L}_1$ 电流 1 分；写出公式 $I_2=I-I_1$ 1 分；代入带单位数据并得出结果 $0.2\\,\\text{A}$ 2 分。"],
  pitfalls: ["看到 $\\text{L}_2$ 右端接在 $\\text{A}_2$ 的负接线柱上，就误以为 $\\text{A}_2$ 测的是 $\\text{L}_2$ 或干路电流。导线直接连在电表负接线柱上，电流直接经该接线柱流向开关，并没有流过电表内部线圈。"],
  summary: "看电流表测谁：只看从电流表正接线柱流进去的那一股电流经过了哪个用电器。"
},

"23": {
  keys: [
    { q: "电源电压恒为12V", m: "串联电路的总电压 $U=12\\,\\text{V}$。", at: [[2, "$U=12\\,\\text{V}$"]] },
    { q: "当R两端的电压达到电压表的示数时", m: "从题图电路看出 $R$ 与 $R_{\\text{P}}$ 串联，电压表测 $R$ 两端的电压，先读出电压表示数。", at: [[1, "电压表并联在定值电阻 $R$ 两端"]] },
    { q: "电压表接“−”和“15”接线柱，指针在 5V 后第 6 小格", src: "题图电压表", m: "量程 0～15V，分度值 0.5V，读出电压表示数为 8V。", at: [[1, "量程为 $0\\sim15\\,\\text{V}$，分度值为 $0.5\\,\\text{V}$"]] },
    { goal: true, q: "（1）R两端的电压；\n（2）Rp两端的电压。", m: "第 (1) 问读电压表，第 (2) 问用串联总电压减去 R 的电压。" }
  ],
  crux: 1,
  end: [2, "$U_{\\text{P}}=U-U_R=12\\,\\text{V}-8\\,\\text{V}=4\\,\\text{V}$"],
  answer: "（1）$8\\,\\text{V}$；（2）$4\\,\\text{V}$",
  knowledge: [
    { name: "电压表的读数", content: "先看接入的量程，接“$-$”和“$15$”时量程为 $0\\sim15\\,\\text{V}$，每大格 $5\\,\\text{V}$，分度值 $0.5\\,\\text{V}$；接“$-$”和“$3$”时量程为 $0\\sim3\\,\\text{V}$，分度值 $0.1\\,\\text{V}$。" },
    { name: "串联电路的电压规律", content: "串联电路两端的总电压等于各部分电路两端的电压之和，即 $U=U_1+U_2$。" }
  ],
  idea: "先看清电路中 $R$ 与 $R_{\\text{P}}$ 是串联，电压表并联在 $R$ 两端；第 (1) 问认准电压表量程并读数，第 (2) 问用总电压减掉 $R$ 两端电压。",
  figures: [{
    svg: figQ23,
    caption: "$R$ 与 $R_{\\text{P}}$ 串联，电压表测 $R$ 两端电压（电源左负右正，与原图一致）",
    legend: [
      { color: "#e11d48", style: "solid", label: "电压表 V 测得的 $R$ 两端电压（$U_R=8\\,\\text{V}$）" },
      { color: "#2563eb", style: "solid", label: "由串联分压求得的 $R_{\\text{P}}$ 两端电压（$U_{\\text{P}}=4\\,\\text{V}$）" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：读电压表求 $R$ 两端电压", work: ["由题图简化电路可知，定值电阻 $R$ 与红外线探测电阻 $R_{\\text{P}}$ 串联，电压表并联在定值电阻 $R$ 两端，测的是 $R$ 两端的电压。", "题图电压表接“$-$”和“$15$”两个接线柱，量程为 $0\\sim15\\,\\text{V}$，分度值为 $0.5\\,\\text{V}$。", "指针指在 $5\\,\\text{V}$ 右侧第 6 小格（即 $7.5\\,\\text{V}$ 刻线右侧第 1 小格），所以 $R$ 两端的电压：", "$U_R=5\\,\\text{V}+6\\times0.5\\,\\text{V}=8\\,\\text{V}$"] },
    { title: "第 (2) 问：求 $R_{\\text{P}}$ 两端的电压", work: ["电源电压 $U=12\\,\\text{V}$。因为 $R$ 与 $R_{\\text{P}}$ 串联，根据串联电路电压规律 $U=U_R+U_{\\text{P}}$，可得 $R_{\\text{P}}$ 两端的电压：", "$U_{\\text{P}}=U-U_R=12\\,\\text{V}-8\\,\\text{V}=4\\,\\text{V}$", "答：（1）$R$ 两端的电压是 $8\\,\\text{V}$；（2）$R_{\\text{P}}$ 两端的电压是 $4\\,\\text{V}$。"], why: "串联电路中，各用电器分得的电压之和等于电源总电压。" }
  ],
  check: "检验两电阻电压之和：$U_R+U_{\\text{P}}=8\\,\\text{V}+4\\,\\text{V}=12\\,\\text{V}$，正好等于电源电压，且 $8\\,\\text{V}$ 在 $0\\sim15\\,\\text{V}$ 量程内，合理。",
  scoring: ["参考分法（共 4 分）：第 (1) 问读对电压表示数得 $U_R=8\\,\\text{V}$ 2 分；第 (2) 问写出串联电压公式 $U_{\\text{P}}=U-U_R$ 1 分，代入带单位数据得 $4\\,\\text{V}$ 1 分。"],
  pitfalls: ["没看下面接的是“15”接线柱，错按 $0\\sim3\\,\\text{V}$ 量程读成了 $1.6\\,\\text{V}$。", "0～15V 量程一大格（5V）分 10 小格，每小格是 0.5V，不要错当成 1V 读成 11V。"],
  summary: "电表读数先看接线柱定下量程和分度值，再数小格；串联求另一段电压直接用总电压相减。"
},

"24": {
  keys: [
    { q: "q氢=1.4×10⁸J/kg", m: "氢燃料的热值，用于第 (1) 问由热量求氢燃料质量。", at: [[1, "$q_{\\text{氢}}=1.4\\times10^8\\,\\text{J/kg}$"]] },
    { q: "释放了8.4×10⁷J热量", m: "氢燃料完全燃烧放出的热量 $Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$，三小问都要用到这个热量。", at: [[1, "$Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$"]] },
    { q: "c水=4.2×10³J/(kg·℃)", m: "水的比热容，用于第 (2) 问求水的质量。", at: [[2, "$c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"]] },
    { q: "完全被水吸收", m: "水吸收的热量等于氢燃料放出的热量，即 $Q_{\\text{吸}}=Q_{\\text{放}}$。", at: [[2, "$Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$"]] },
    { q: "初温为20℃的水？（在一个标准大气压下）", m: "1 标准大气压下水的沸点是 100℃，水烧开时温度升高量 $\\Delta t=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$。", at: [[2, "$\\Delta t=t-t_0=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$"]] },
    { q: "热机效率为50%", m: "有用功占燃料完全燃烧放出热量的 50%，用于第 (3) 问求有用功。", at: [[3, "$\\eta=50\\%$"]] },
    { goal: true, q: "所需氢燃料的质量、可以烧开水的质量、客车做的有用功", src: "题干三问", m: "依次套用热值公式、比热容吸热公式和热机效率公式分步求解。" }
  ],
  crux: 2,
  end: [3, "$W_{\\text{有用}}=\\eta Q_{\\text{放}}=50\\%\\times8.4\\times10^7\\,\\text{J}=4.2\\times10^7\\,\\text{J}$"],
  answer: "（1）$0.6\\,\\text{kg}$；（2）$250\\,\\text{kg}$；（3）$4.2\\times10^7\\,\\text{J}$",
  knowledge: [
    { name: "燃料燃烧放热与水吸热公式", content: "固体或液体燃料完全燃烧放热 $Q_{\\text{放}}=mq$；物体升温吸热 $Q_{\\text{吸}}=cm\\Delta t$，其中 $\\Delta t=t-t_0$ 是温度的变化量，1 个标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$。" },
    { name: "热机效率", content: "$\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}$，表示用来做有用功的能量占燃料完全燃烧放出总热量的百分比，求有用功用 $W_{\\text{有用}}=\\eta Q_{\\text{放}}$。" }
  ],
  idea: "三小问分别对应热学三个核心公式：第 (1) 问用 $m=\\dfrac{Q_{\\text{放}}}{q}$；第 (2) 问先求出“烧开”对应的温度变化量 $80\\,^\\circ\\text{C}$，再用 $m_{\\text{水}}=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}\\Delta t}$；第 (3) 问用 $W_{\\text{有用}}=\\eta Q_{\\text{放}}$。",
  steps: [
    { title: "第 (1) 问：求所需氢燃料的质量", work: ["已知 $Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$，$q_{\\text{氢}}=1.4\\times10^8\\,\\text{J/kg}$。", "由 $Q_{\\text{放}}=m_{\\text{氢}}q_{\\text{氢}}$ 可得所需氢燃料的质量：", "$m_{\\text{氢}}=\\dfrac{Q_{\\text{放}}}{q_{\\text{氢}}}=\\dfrac{8.4\\times10^7\\,\\text{J}}{1.4\\times10^8\\,\\text{J/kg}}=0.6\\,\\text{kg}$"], why: "已知完全燃烧释放的热量和氢燃料的热值，把放热公式变形即可求出质量。" },
    { title: "第 (2) 问：求可以烧开水的质量", work: ["热量完全被水吸收，所以 $Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$。", "在 1 个标准大气压下，水的沸点 $t=100\\,^\\circ\\text{C}$，水烧开时升高的温度：", "$\\Delta t=t-t_0=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$", "已知 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，由 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 可得水的质量：", "$m_{\\text{水}}=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}\\Delta t}=\\dfrac{8.4\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times80\\,^\\circ\\text{C}}=250\\,\\text{kg}$"], why: "“烧开”隐含了末温达到沸点 $100\\,^\\circ\\text{C}$，代入公式的是温度变化量 $\\Delta t$，不是末温 $100\\,^\\circ\\text{C}$ 或初温 $20\\,^\\circ\\text{C}$。" },
    { title: "第 (3) 问：求热机做的有用功", work: ["已知热机效率 $\\eta=50\\%$，由 $\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}$ 可得客车做的有用功：", "$W_{\\text{有用}}=\\eta Q_{\\text{放}}=50\\%\\times8.4\\times10^7\\,\\text{J}=4.2\\times10^7\\,\\text{J}$", "答：（1）所需氢燃料的质量是 $0.6\\,\\text{kg}$；（2）可以烧开 $250\\,\\text{kg}$ 的水；（3）可驱动客车做的有用功是 $4.2\\times10^7\\,\\text{J}$。"], why: "有用功是总热量中有效利用的那一部分，所以用总热量乘效率。" }
  ],
  check: "反算验算三小问：(1) $0.6\\,\\text{kg}\\times1.4\\times10^8\\,\\text{J/kg}=8.4\\times10^7\\,\\text{J}$；(2) $4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times250\\,\\text{kg}\\times80\\,^\\circ\\text{C}=8.4\\times10^7\\,\\text{J}$；(3) $\\dfrac{4.2\\times10^7\\,\\text{J}}{8.4\\times10^7\\,\\text{J}}=50\\%$，全部吻合。",
  scoring: ["参考分法（共 10 分）：第 (1) 问公式 1 分、代入与结果 $0.6\\,\\text{kg}$ 2 分；第 (2) 问写出 $\\Delta t=80\\,^\\circ\\text{C}$ 1 分、公式 1 分、代入与结果 $250\\,\\text{kg}$ 2 分；第 (3) 问公式 1 分、代入与结果 $4.2\\times10^7\\,\\text{J}$ 2 分。"],
  pitfalls: ["第 (2) 问最容易忘记减去初温 $20\\,^\\circ\\text{C}$，直接把 $100\\,^\\circ\\text{C}$ 代进去算成 $200\\,\\text{kg}$。", "科学记数法相除时，先算幂次（$10^7$ 除以 $10^8$ 得 $10^{-1}$），再算系数（8.4 除以 1.4 得 6），合起来是 $6\\times10^{-1}\\,\\text{kg}=0.6\\,\\text{kg}$，不要错算成 $6\\,\\text{kg}$。"],
  summary: "热学综合题认清三个公式：$Q_{\\text{放}}=mq$、$Q_{\\text{吸}}=cm\\Delta t$、$W_{\\text{有用}}=\\eta Q_{\\text{放}}$，看到“烧开”立刻算 $100\\,^\\circ\\text{C}-t_0$。"
},

"25": {
  keys: [
    { q: "通过小孔插入烧杯内的水中", m: "温度计的玻璃泡必须悬在水中，不能碰到烧杯底和烧杯壁。", at: [[1, "温度计玻璃泡要全部浸入水中，但不能碰到烧杯底和烧杯壁"]] },
    { q: "图丁中 c 气泡上升变大，d 气泡上升变小，e 温度计示数为 100℃", src: "题图丁", m: "沸腾的标志是水中气泡上升变大（c），不能单凭温度计示数达到 100℃（e）判断。", at: [[2, "图丁中 c 的气泡在上升过程中由小变大"]] },
    { q: "装配器材正确合理，但加热了很长时间水还不沸腾", m: "器材没问题，原因出在水本身（水量太多或初温太低）或热源火力太小。", at: [[3, "可能是烧杯中**水的质量太大**"]] },
    { q: "玻璃罩内的气压减小", m: "气压越低，液体的沸点越低。", at: [[4, "玻璃罩内空气变少、气压减小，**水的沸点降低**"]] }
  ],
  crux: 2,
  answer: "（1）a；（2）c；（3）水的质量太大（或水的初温太低，合理即可）；（4）沸点降低",
  knowledge: [
    { name: "水沸腾的现象与温度计使用", content: "测量液体温度时，玻璃泡不能碰容器底和容器壁；水沸腾前气泡上升变小，沸腾时水中产生大量气泡、上升过程中由小变大并在水面破裂。" },
    { name: "液体沸点与气压的关系", content: "液体的沸点随液面上方气压的减小而降低，随气压的增大而升高。" }
  ],
  idea: "四个小问依次考查温度计放置位置、沸腾时的气泡特征、缩短加热时间的因素，以及气压对沸点的影响。",
  steps: [
    { title: "第 (1) 问：选硬纸板的小孔位置", work: ["使用温度计测量水温时，温度计玻璃泡要全部浸入水中，但不能碰到烧杯底和烧杯壁。", "题图乙中硬纸板 a 的小孔剪在圆心位置，插进温度计后玻璃泡位于烧杯中央；硬纸板 b 的小孔紧贴边缘，插进温度计容易碰到烧杯侧壁，测量不准。所以选 **a**。"] },
    { title: "第 (2) 问：判断水开始沸腾的依据", work: ["水沸腾时，内部和表面同时剧烈汽化，大量水蒸气不断进入气泡，加上气泡上升时所受水的压强变小，气泡在上升过程中不断变大，对应题图丁中的 **c**（图丁中 c 的气泡在上升过程中由小变大）。", "图丁中 d 的气泡上升变小，是沸腾前的现象（上层水温低，气泡遇冷液化变小）。", "图丁中 e 显示温度计示数为 $100\\,^\\circ\\text{C}$，但水的沸点受当地气压影响，气压高于 1 标准大气压时水在 $100\\,^\\circ\\text{C}$ 还未沸腾，所以单看温度达到 $100\\,^\\circ\\text{C}$ 不能判断水开始沸腾。因此填 **c**。"] },
    { title: "第 (3) 问：找加热时间过长的原因", work: ["器材装配正确合理（已有硬纸板加盖减少热量散失，也用了酒精灯外焰），加热很久仍不沸腾，可能是烧杯中**水的质量太大**，或者**水的初温太低**（也可以答酒精灯火焰太小）。"], why: "由 $Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t$ 可知，水的质量越大或初温越低，升温到沸点需要吸收的热量就越多，加热时间就越长。" },
    { title: "第 (4) 问：抽气后热水重新沸腾的原因", work: ["抽气机不断抽出玻璃罩内的空气，玻璃罩内空气变少、气压减小，**水的沸点降低**。", "当沸点降到低于此时热水的温度时，热水就会在不继续加热的情况下重新剧烈沸腾。"] }
  ],
  scoring: ["参考分法（共 6 分）：第 (1) 问 1 分；第 (2) 问 2 分；第 (3) 问 1 分（写出水的质量太大或初温太低等合理原因即可）；第 (4) 问 2 分（答出“沸点降低”或“水的沸点降低”）。"],
  pitfalls: ["第 (2) 问很容易误选 e。切记 $100\\,^\\circ\\text{C}$ 只是水在 1 个标准大气压下的沸点，实验室气压未必正好是 1 个标准大气压，判断是否沸腾要看气泡上升变大（c）。"],
  summary: "观察水沸腾记住三个关键：玻璃泡放中央不碰壁、沸腾气泡上大下小、气压越低沸点越低。"
},

"26": {
  keys: [
    { q: "倒入相同质量的水和煤油", m: "要称出质量相同的两种液体，除了秒表和温度计，还需要测量质量的工具天平。", at: [[1, "需要用**托盘天平**（天平）来测量质量"]] },
    { q: "图乙烧杯中的液面明显高于图甲", src: "题图甲、乙", m: "质量相同时，密度小的液体体积更大、液面更高，煤油密度小于水。", at: [[1, "煤油的密度小于水的密度，由 $V=\\dfrac{m}{\\rho}$ 可知，质量相同时煤油的体积更大"]] },
    { q: "使用完全相同的酒精灯进行加热", m: "采用转换法：相同加热时间内，两种液体吸收的热量相同；加热时间越长，吸热越多。", at: [[2, "使用完全相同的酒精灯加热，加热时间越长表示液体吸收的热量越多"]] },
    { q: "升高 16℃ 时，水需加热 4min，煤油只需加热 2min", src: "题干表格", m: "质量相同、升高相同温度时，加热时间不同，说明吸收的热量不同。", at: [[2, "水需要加热 $4\\,\\text{min}$，煤油只需要加热 $2\\,\\text{min}$"]] },
    { q: "初温相同的煤油，质量增加到原来的2倍", m: "热源不变，相同时间吸热相同；质量变 2 倍，升高温度变为原来的一半。", at: [[3, "相同时间内升高的温度变为原来的 $\\dfrac{1}{2}$"]] }
  ],
  crux: 3,
  answer: "（1）托盘天平（天平）；乙；（2）质量相同的不同物质，升高相同温度时，吸收的热量不同；（3）③",
  knowledge: [
    { name: "比较不同物质吸热能力的实验方法", content: "用控制变量法控制两种物质的质量相等、热源相同；用转换法通过加热时间的长短来反映物质吸收热量的多少。" },
    { name: "吸热公式的比例分析", content: "由 $Q=cm\\Delta t$ 变形得 $\\Delta t=\\dfrac{Q}{cm}$：同种物质（$c$ 相同）在吸收热量 $Q$ 相同时，质量 $m$ 增大为原来的 2 倍，升高的温度 $\\Delta t$ 变为原来的 $\\dfrac{1}{2}$。" }
  ],
  idea: "第 (1) 问抓住“相同质量”定工具，再用密度公式比体积定煤油在哪个烧杯；第 (2) 问按实验课题要求，从表中找“升高相同温度”对应的加热时间；第 (3) 问用公式算出煤油质量翻倍后 $4\\,\\text{min}$ 时的新温度，再到图丙里对号入座。",
  figures: [{
    svg: figQ26,
    caption: "图丙中：煤油质量变为原来的 2 倍后，$4\\,\\text{min}$ 升高的温度减半，对应图线 ③",
    legend: [
      { color: "#2563eb", style: "solid", label: "① 原质量煤油（$4\\,\\text{min}$ 从 $10\\,^\\circ\\text{C}$ 升至 $42\\,^\\circ\\text{C}$，升高 $32\\,^\\circ\\text{C}$）" },
      { color: "#e11d48", style: "solid", label: "③ 质量加倍的煤油（$4\\,\\text{min}$ 从 $10\\,^\\circ\\text{C}$ 升至 $26\\,^\\circ\\text{C}$，升高 $16\\,^\\circ\\text{C}$）" },
      { color: "#cbd5e1", style: "dashed", label: "坐标网格辅助线" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：测量工具与判断煤油", work: ["实验要控制水和煤油的质量相同，所以除秒表、温度计外，还需要用**托盘天平**（天平）来测量质量。", "煤油的密度小于水的密度，由 $V=\\dfrac{m}{\\rho}$ 可知，质量相同时煤油的体积更大，倒进相同烧杯里液面更高。题图乙的液面高于题图甲，所以**乙**图烧杯中为煤油。"] },
    { title: "第 (2) 问：从表格数据得出结论", work: ["使用完全相同的酒精灯加热，加热时间越长表示液体吸收的热量越多。", "看题干表格：让水和煤油都升高 $16\\,^\\circ\\text{C}$（水从 $30\\,^\\circ\\text{C}$ 升到 $46\\,^\\circ\\text{C}$，煤油从 $10\\,^\\circ\\text{C}$ 升到 $26\\,^\\circ\\text{C}$），水需要加热 $4\\,\\text{min}$，煤油只需要加热 $2\\,\\text{min}$。", "由此得出结论：**质量相同的不同物质，升高相同温度时，吸收的热量不同**。"], why: "结论的表述要紧扣题目开头要探究的问题，写全“质量相同”“不同物质”“升高相同温度”三个前提。" },
    { title: "第 (3) 问：判断煤油质量加倍后的图线", work: ["看图丙图线 ①（原质量煤油）：初温 $10\\,^\\circ\\text{C}$，加热 $4\\,\\text{min}$ 时末温 $42\\,^\\circ\\text{C}$，升高的温度为 $42\\,^\\circ\\text{C}-10\\,^\\circ\\text{C}=32\\,^\\circ\\text{C}$。", "把煤油的质量增加到原来的 2 倍，用相同的酒精灯加热且不考虑热损失，同样加热 $4\\,\\text{min}$ 吸收的热量 $Q$ 相同，由 $\\Delta t=\\dfrac{Q}{cm}$ 可知，相同时间内升高的温度变为原来的 $\\dfrac{1}{2}$，即升高 $\\dfrac{1}{2}\\times32\\,^\\circ\\text{C}=16\\,^\\circ\\text{C}$。", "因此加热 $4\\,\\text{min}$ 时的末温为 $10\\,^\\circ\\text{C}+16\\,^\\circ\\text{C}=26\\,^\\circ\\text{C}$。在图丙横轴 $4\\,\\text{min}$ 处，纵轴 $26\\,^\\circ\\text{C}$ 正好落在图线 **③** 上。"] }
  ],
  check: "第 (3) 问换算速率验算：原煤油每分钟升温 $\\dfrac{32\\,^\\circ\\text{C}}{4\\,\\text{min}}=8\\,^\\circ\\text{C/min}$，质量加倍后每分钟升温 $4\\,^\\circ\\text{C/min}$，$4\\,\\text{min}$ 后温度为 $10\\,^\\circ\\text{C}+4\\,\\text{min}\\times4\\,^\\circ\\text{C/min}=26\\,^\\circ\\text{C}$，正好过图线 ③ 上的点 $(4\\,\\text{min}, 26\\,^\\circ\\text{C})$。",
  scoring: ["参考分法（共 6 分）：第 (1) 问每空 1 分，共 2 分；第 (2) 问结论完整准确 2 分（漏写“质量相同”或“升高相同温度”扣 1 分）；第 (3) 问填 ③ 得 2 分。"],
  pitfalls: ["第 (1) 问容易错把量筒当成控制质量的工具，或看到“液面低”就盲猜是煤油。量筒测体积、天平测质量；等质量时密度小的煤油体积大、液面更高。", "第 (3) 问注意煤油的初温是 $10\\,^\\circ\\text{C}$ 不是 $0\\,^\\circ\\text{C}$，减半的是“升高的温度 $32\\,^\\circ\\text{C}$”，不能把末温 $42\\,^\\circ\\text{C}$ 直接除以 2 算成 $21\\,^\\circ\\text{C}$。"],
  summary: "比较吸热能力：控制质量用天平、相同热源看时间；质量翻倍后，相同时间内的升温量减半。"
},

"27": {
  keys: [
    { q: "连接完最后一根导线发现灯泡发光", m: "刚接好就通电了，说明连接电路的过程中开关一直闭合着。", at: [[1, "连接电路时开关未断开"]] },
    { q: "闭合开关前，电流表指针指在零刻度线左侧", src: "题图乙", m: "未通电时指针没对准零刻度线，使用前必须先机械调零。", at: [[2, "应先用调零旋钮**将电流表调零**"]] },
    { q: "要测量通过L₂的电流，只需修改丙图中一条导线", m: "原图丙中导线 a 把 L₁ 和 L₂ 的左端连到了一起，使两股电流都经过电流表；去掉导线 a 并改接即可。", at: [[3, "在导线 a 处打“×”去掉，将 $\\text{L}_1$ 左接线柱改接到电流表的“$-$”接线柱"]] },
    { q: "表中只测了一组数据，且 IA=0.2A、IB=0.2A", src: "题干表格", m: "两支路电流碰巧相等是因为两灯规格相同，只测一次缺乏普遍性。", at: [[4, "选用了规格相同的小灯泡"], [4, "只做了一次实验"]] }
  ],
  crux: 3,
  answer: "（1）连接电路时开关未断开；（2）将电流表调零；（3）在导线 a 处打“×”，将 $\\text{L}_1$ 左接线柱改接至电流表负接线柱（或电源负极）（详见图解）；（4）使用规格相同的小灯泡；只做了一次实验，无法得到普遍规律",
  knowledge: [
    { name: "电流表的规范使用", content: "连接电路时开关必须断开；使用前要检查指针是否指在零刻度线上，不指零要先调零；测量哪条支路电流，电流表就必须只串联在哪条支路上，且电流从正接线柱流入、负接线柱流出。" },
    { name: "实验结论的普遍性要求", content: "探究并联电路电流规律时，应换用不同规格的小灯泡进行多次实验，避免因偶然现象得出错误或片面的结论。" }
  ],
  idea: "前两问是电学实验基本操作规范；第 (3) 问先沿原图丙查清现在电流表测的是谁，再把不该进电流表的支路改接到电流表负接线柱外面；第 (4) 问从灯泡规格和实验次数两方面挑毛病。",
  figures: [{
    svg: figQ27,
    caption: "第 (3) 问实物改线图：去掉原导线 a，把 $\\text{L}_1$ 左接线柱改接到电流表“−”接线柱（也可改接电源负极）",
    legend: [
      { color: "#e11d48", style: "solid", label: "在原导线 a 处打“×”去掉" },
      { color: "#2563eb", style: "solid", label: "改接后的导线（使 $\\text{L}_1$ 支路电流绕过电流表）" }
    ]
  }],
  steps: [
    { title: "第 (1) 问：刚连完就发光的原因", work: ["为保护电路，连接实物电路的过程中开关必须处于断开状态。连接完最后一根导线灯泡就发光，原因是**连接电路时开关未断开**。"] },
    { title: "第 (2) 问：闭合开关前指针偏左的处理", work: ["题图乙中，闭合开关前电路还没有通电，电流表指针却偏在零刻度线的左侧，说明测量前没有调零，接下来他应先用调零旋钮**将电流表调零**，使指针指在零刻度线上。"] },
    { title: "第 (3) 问：修改图丙一条导线只测 L₂ 电流", work: ["先查题图丙原电路：电流从电源右端正极经开关分流，分别通过 $\\text{L}_1$ 和 $\\text{L}_2$；但 $\\text{L}_1$ 左接线柱通过导线 a 连到 $\\text{L}_2$ 左接线柱，两股电流汇合后一起经导线 b 流进电流表的“0.6”接线柱，所以原电路中电流表测的是**干路总电流**。", "要让电流表只测通过 $\\text{L}_2$ 的电流，必须让 $\\text{L}_1$ 的电流绕过电流表直接回电源负极，而只保留 $\\text{L}_2$ 的电流经导线 b 流进电流表“0.6”接线柱。", "做法：在导线 a 处打“×”去掉，将 $\\text{L}_1$ 左接线柱改接到电流表的“$-$”接线柱（或直接接到电源负极），如图解中蓝色导线所示。"], why: "改接后，$\\text{L}_1$ 的电流直接流到电流表负接线柱并回电源负极，不经过电流表内部；只有 $\\text{L}_2$ 的电流从“0.6”正接线柱流入电流表，刚好测出 $\\text{L}_2$ 的电流。" },
    { title: "第 (4) 问：评估小薛同学的实验问题", work: ["从题干表格数据看出：$I_A=0.2\\,\\text{A}$、$I_B=0.2\\,\\text{A}$，两支路电流恰好相等，是因为她**选用了规格相同的小灯泡**，从而误以为“各支路电流大小相同”是普遍规律。", "同时，表中只有一组数据，说明她**只做了一次实验**就得出结论，结论具有偶然性，应换用不同规格的小灯泡多测几组数据，才能得出普遍规律。"] }
  ],
  check: "检验第 (3) 问改线后：电流从电源正极 → 开关 → 分流；支路 1 经 $\\text{L}_1$、蓝色新线直接到电流表“−”→ 电源负极；支路 2 经 $\\text{L}_2$、导线 b 进电流表“0.6”→ 穿过表头从“−”出 → 电源负极。两灯仍并联，电流表只测 $\\text{L}_2$ 且正进负出，完全正确。",
  scoring: ["参考分法（共 8 分）：第 (1) 问 1 分；第 (2) 问 1 分；第 (3) 问在导线 a 打“×” 1 分、改接至电流表“−”接线柱（或电源负极）且不交叉 2 分；第 (4) 问写出“使用规格相同的小灯泡”和“只做了一次实验，结论不具普遍性”两点共 3 分。"],
  pitfalls: ["第 (2) 问容易和“闭合开关后指针反偏（正负接线柱接反）”混淆。注意题干说的是**闭合开关前**指针偏左，这种情况只需要调零，不是接线柱接反。", "第 (3) 问不要去改动导线 b，把导线 a 去掉并把 $\\text{L}_1$ 左端改接到电流表负接线柱或电源负极，才能做到“只修改一条导线”。"],
  summary: "闭合前偏左是没调零，闭合后反偏才是接反；改线测某支路电流，就把另一条支路改接到电流表负接线柱外。"
}

} };
})();
