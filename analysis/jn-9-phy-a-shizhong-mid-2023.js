/* 2023年11月济南市市中区九年级上学期期中物理真题卷（2023-2024学年） · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const head = (x, y, deg, c, k) => { const s = k || 0.9; return `<path d="M0,0 L${-11 * s},${-4.4 * s} L${-11 * s},${4.4 * s} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const bulb = (cx, cy, r, c) => {
  const d = +(r * 0.707).toFixed(1), k = c || INK;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${k}" stroke-width="1.8"/><path d="M${cx - d},${cy - d} L${cx + d},${cy + d} M${cx + d},${cy - d} L${cx - d},${cy + d}" fill="none" stroke="${k}" stroke-width="1.6" stroke-linecap="round"/>`;
};
const meterCirc = (cx, cy, r, label, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>${tx(cx, cy + 5, label, c || INK, 15, "middle")}`;
const swOpen = (x, y, len, c) => `<line x1="${x}" y1="${y}" x2="${x + len - 4}" y2="${y - 16}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 3, c)}${dot(x + len, y, 3, c)}`;
const swClosed = (x, y, len, c) => `<line x1="${x}" y1="${y}" x2="${x + len}" y2="${y}" stroke="${c || INK}" stroke-width="2.2" stroke-linecap="round"/>${dot(x, y, 3, c)}${dot(x + len, y, 3, c)}`;
const battH = (xLeft, y, leftIsPos) => {
  const longX = leftIsPos ? xLeft : xLeft + 10;
  const shortX = leftIsPos ? xLeft + 10 : xLeft;
  return `<line x1="${longX}" y1="${y - 14}" x2="${longX}" y2="${y + 14}" stroke="${INK}" stroke-width="1.8"/><line x1="${shortX}" y1="${y - 7}" x2="${shortX}" y2="${y + 7}" stroke="${INK}" stroke-width="4.2"/>`;
};
const resH = (x, y, w, h, c) => `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>`;

/* 第 6 题：实物图对应的等效电路图（电池左负右正，与图甲和 A 项一致） */
const figQ6 = svg(440, 234, [
  /* 干路（红色）：电池右正(260,44) -> 右轨到分流点(376,120)；左汇合点(64,120) -> 左轨 -> S₁ -> 电池左负(250,44) */
  `<path d="M260,44 H376 V120 M64,120 V44 H126 M164,44 H250" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  battH(250, 44, false),
  tx(236, 36, "−", INK, 14, "middle"),
  tx(274, 36, "+", INK, 14, "middle"),
  swClosed(126, 44, 38, RED),
  head(376, 86, 90, RED, 0.85),
  head(64, 82, -90, RED, 0.85),
  head(208, 44, 0, RED, 0.85),
  tx(145, 70, "S₁（干路）", RED, 14, "middle"),
  /* 中支路（蓝色）：S₂ 与电动机 M 串联 */
  `<path d="M376,120 H298 M266,120 H188 M150,120 H64" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterCirc(282, 120, 16, "M", BLUE),
  swClosed(150, 120, 38, BLUE),
  head(338, 120, 180, BLUE, 0.85),
  head(106, 120, 180, BLUE, 0.85),
  tx(169, 146, "S₂（只控 M）", BLUE, 14, "middle"),
  tx(282, 96, "M 支路", BLUE, 13, "middle"),
  /* 下支路（绿色）：小灯泡单独成一条支路 */
  `<path d="M376,120 V192 H234 M206,192 H64 V120" fill="none" stroke="${GREEN}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  bulb(220, 192, 14, GREEN),
  head(310, 192, 180, GREEN, 0.85),
  head(134, 192, 180, GREEN, 0.85),
  tx(220, 224, "小灯泡支路（不受 S₂ 控制）", GREEN, 13, "middle"),
  dot(376, 120, 3.6, INK),
  dot(64, 120, 3.6, INK)
].join(""));

/* 第 8 题：选项 C 电路图（电池左正右负，V 并联在 L₁ 两端且正进负出） */
const figQ8 = svg(440, 236, [
  /* 干路与 L₂、S（黑色） */
  `<g ${W}><path d="M214,44 H160 M132,44 H66 V118 M374,118 V44 H322 M284,44 H224"/></g>`,
  battH(214, 44, true),
  tx(202, 34, "+", INK, 14, "middle"),
  tx(236, 34, "−", INK, 14, "middle"),
  bulb(146, 44, 14, INK),
  swClosed(284, 44, 38, INK),
  tx(146, 22, "L₂", INK, 15, "middle"),
  tx(303, 24, "S", INK, 15, "middle"),
  head(96, 44, 180, INK, 0.85),
  head(374, 80, -90, INK, 0.85),
  /* 下方 L₁（蓝色）：电流从左向右流过 L₁ */
  `<path d="M66,118 V192 H206 M234,192 H374 V118" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  bulb(220, 192, 14, BLUE),
  head(138, 192, 0, BLUE, 0.85),
  head(308, 192, 0, BLUE, 0.85),
  tx(220, 224, "L₁（被测灯泡）", BLUE, 14, "middle"),
  /* 中间电压表 V（红色）：并联在 L₁ 两端，左正右负 */
  `<path d="M66,118 H204 M236,118 H374" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterCirc(220, 118, 16, "V", RED),
  tx(192, 106, "+", RED, 16, "middle"),
  tx(248, 106, "−", RED, 16, "middle"),
  tx(220, 150, "电流从左端“+”流入、右端“−”流出", RED, 13, "middle"),
  dot(66, 118, 3.6, INK),
  dot(374, 118, 3.6, INK)
].join(""));

/* 第 9 题：左图 B 项（L₂ 短接，只亮 L₁）vs 右图 C 项等效并联电路（电池左正右负，与原图一致） */
const figQ9 = svg(460, 232, [
  /* 左半图：B 项 a 接 b，c 接 d */
  tx(112, 20, "B 项：a 接 b，c 接 d", INK, 14, "middle"),
  /* 原电路黑色部分（含被短接的 L₂） */
  `<g ${W}><path d="M100,136 H112 M138,136 H150"/></g>`,
  bulb(125, 136, 13, INK),
  tx(125, 117, "L₂", INK, 13, "middle"),
  /* 红色导通路径：电池正极(166,72) -> 下至 d(188,136) -> 绕下方导线到 c(24,136) -> 上至 L₁(66,72) -> a(24,72) -> 上方导线到 b(204,72) -> 电池负极(176,72) */
  `<path d="M166,72 H150 V136 H188 V176 H24 V136 H100 V72 H79 M53,72 H24 V38 H204 V72 H176" fill="none" stroke="${RED}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
  battH(166, 72, true),
  bulb(66, 72, 13, RED),
  tx(66, 53, "L₁", RED, 13, "middle"),
  dot(24, 72, 3, RED), dot(204, 72, 3, RED), dot(24, 136, 3, RED), dot(188, 136, 3, RED),
  dot(100, 136, 3.2, RED), dot(150, 136, 3.2, RED),
  head(112, 176, 180, RED, 0.8),
  head(116, 38, 0, RED, 0.8),
  it(15, 76, "a", INK, 13, "end"),
  it(212, 76, "b", INK, 13),
  it(15, 140, "c", INK, 13, "end"),
  it(196, 140, "d", INK, 13),
  tx(112, 204, "c-d 短接 L₂，只有 L₁ 发光", RED, 13, "middle"),

  /* 右半图：C 项等效并联电路（a 接 d，b 接 c） */
  tx(346, 20, "C 项等效电路：a 接 d，b 接 c", INK, 14, "middle"),
  `<g ${W}><path d="M340,56 H264 V120 M426,120 V56 H350"/></g>`,
  battH(340, 56, true),
  tx(328, 46, "+", INK, 13, "middle"),
  tx(362, 46, "−", INK, 13, "middle"),
  /* 上支路（蓝色）：d(a) -> L₁ -> c(b) */
  `<path d="M264,120 V106 H332 M358,106 H426 V120" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  bulb(345, 106, 13, BLUE),
  head(300, 106, 0, BLUE, 0.8),
  head(392, 106, 0, BLUE, 0.8),
  tx(345, 88, "L₁", BLUE, 13, "middle"),
  /* 下支路（绿色）：d -> L₂ -> c */
  `<path d="M264,120 V168 H332 M358,168 H426 V120" fill="none" stroke="${GREEN}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  bulb(345, 168, 13, GREEN),
  head(300, 168, 0, GREEN, 0.8),
  head(392, 168, 0, GREEN, 0.8),
  tx(345, 198, "L₂", GREEN, 13, "middle"),
  dot(264, 120, 3.4, INK), dot(426, 120, 3.4, INK),
  tx(254, 125, "d(a)", INK, 12, "end"),
  tx(434, 125, "c(b)", INK, 12),
  tx(346, 222, "两灯并列接在电源两端，并联", INK, 13, "middle")
].join(""));

/* 第 14 题：定值电阻（甲）与小灯泡（乙）的 U-I 图像对比，标出 U=1V 处 I>1A */
const q14Curve = (() => {
  const pts = [];
  for (let i = 0; i <= 33; i++) {
    const I = i * 0.1;
    const U = 3 * Math.pow(I / 3, 1.78);
    if (U > 3.85) break;
    pts.push(`${(274 + I * 36).toFixed(1)},${(188 - U * 36).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
})();
const figQ14 = svg(460, 232, [
  /* 左图甲：定值电阻 */
  `<g ${W}><path d="M44,188 V28 M44,188 H198"/><path d="M44,188 L178,54" stroke-width="2.2"/></g>`,
  head(44, 22, -90, INK, 0.85), head(204, 188, 0, INK, 0.85),
  `<path d="M44,80 H152 V188" fill="none" stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4"/>`,
  dot(152, 80, 3.4, INK),
  [1, 2, 3, 4].map((v) => `<line x1="44" y1="${188 - v * 36}" x2="49" y2="${188 - v * 36}" stroke="${INK}" stroke-width="1.4"/>${tx(38, 193 - v * 36, v, INK, 12, "end")}`).join(""),
  [1, 2, 3, 4].map((v) => `<line x1="${44 + v * 36}" y1="188" x2="${44 + v * 36}" y2="183" stroke="${INK}" stroke-width="1.4"/>${tx(44 + v * 36, 204, v, INK, 12, "middle")}`).join(""),
  tx(36, 202, "0", INK, 12, "end"),
  it(54, 30, 'U<tspan font-style="normal">/V</tspan>', INK, 13),
  it(190, 176, 'I<tspan font-style="normal">/A</tspan>', INK, 13),
  tx(118, 224, "甲（定值电阻，1Ω）", INK, 13, "middle"),

  /* 右图乙：小灯泡 */
  `<g ${W}><path d="M274,188 V28 M274,188 H428"/><path d="${q14Curve}" stroke-width="2.2"/></g>`,
  head(274, 22, -90, INK, 0.85), head(434, 188, 0, INK, 0.85),
  `<path d="M274,80 H382 V188" fill="none" stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4"/>`,
  /* 1Ω 蓝虚线参考 */
  `<path d="M274,188 L382,80" fill="none" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="5 4"/>`,
  dot(310, 152, 3.4, BLUE),
  /* U=1V 红色读点：I≈1.62A > 1A */
  `<path d="M274,152 H332.3 V188" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 3"/>`,
  dot(332.3, 152, 4.2, RED),
  it(338, 178, 'I<tspan font-style="normal"> &gt; 1A</tspan>', RED, 13),
  [1, 2, 3, 4].map((v) => `<line x1="274" y1="${188 - v * 36}" x2="279" y2="${188 - v * 36}" stroke="${INK}" stroke-width="1.4"/>${tx(268, 193 - v * 36, v, v === 1 ? RED : INK, 12, "end")}`).join(""),
  [1, 2, 3, 4].map((v) => `<line x1="${274 + v * 36}" y1="188" x2="${274 + v * 36}" y2="183" stroke="${INK}" stroke-width="1.4"/>${tx(274 + v * 36, 204, v, INK, 12, "middle")}`).join(""),
  tx(266, 202, "0", INK, 12, "end"),
  it(284, 30, 'U<tspan font-style="normal">/V</tspan>', INK, 13),
  it(420, 176, 'I<tspan font-style="normal">/A</tspan>', INK, 13),
  tx(350, 224, '乙（小灯泡，1V 时 <tspan font-style="italic">R</tspan> &lt; 1Ω）', INK, 13, "middle")
].join(""));

/* 第 15 题：油量表原理图（电池左负右正，a 在下接电路，b 在上悬空，与原图一致） */
const figQ15 = svg(460, 256, [
  /* 油箱与浮标（中性灰底） */
  `<rect x="24" y="168" width="132" height="44" fill="#e5e7eb" stroke="none"/>`,
  `<path d="M24,136 V212 H156 V136" ${W}/>`,
  `<line x1="24" y1="168" x2="156" y2="168" stroke="${INK}" stroke-width="1.4"/>`,
  `<circle cx="76" cy="168" r="11" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`,
  tx(90, 240, "油箱", INK, 14, "middle"),
  tx(96, 160, "浮标", INK, 13),
  /* 浮标连杆、支点 O 与滑片指针 */
  `<line x1="76" y1="157" x2="76" y2="118" ${W}/>`,
  `<line x1="72" y1="118" x2="210" y2="118" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  head(218, 118, 0, INK, 0.85),
  dot(140, 118, 4, INK),
  `<path d="M132,126 L140,118 L148,126 Z" fill="none" stroke="${INK}" stroke-width="1.6"/>`,
  `<line x1="126" y1="126" x2="154" y2="126" stroke="${INK}" stroke-width="1.8"/>`,
  tx(128, 108, "O", INK, 15, "middle"),
  /* 滑动变阻器 R：上段（未接入，黑色），下段（接入电路，蓝色） */
  `<path d="M214,68 A84,84 0 0 1 224,118" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`,
  `<path d="M224,118 A84,84 0 0 1 214,168" fill="none" stroke="${BLUE}" stroke-width="4.2" stroke-linecap="round"/>`,
  it(204, 68, "b", INK, 15, "end"),
  it(204, 174, "a", BLUE, 15, "end"),
  it(240, 124, "R", BLUE, 15),
  /* 红色方向箭头：加油时浮标上浮 -> 滑片下移 */
  `<line x1="46" y1="194" x2="46" y2="154" stroke="${RED}" stroke-width="2.2"/>`,
  head(46, 148, -90, RED, 0.85),
  tx(46, 126, "加油上浮", RED, 12, "middle"),
  `<line x1="256" y1="100" x2="256" y2="146" stroke="${RED}" stroke-width="2.2"/>`,
  head(256, 152, 90, RED, 0.85),
  tx(264, 148, "滑片下移", RED, 12),
  /* 外电路导线、R'、油量表 A、电池（左负右正） */
  `<g ${W}><path d="M140,118 V38 H248 M304,38 H378 V102 M378,134 V204 H304 M294,204 H214 V168"/></g>`,
  resH(248, 38, 56, 18, INK),
  it(276, 22, "R'", INK, 15, "middle"),
  tx(276, 66, "保护电路", INK, 12, "middle"),
  meterCirc(378, 118, 16, "A", INK),
  tx(400, 123, "油量表", INK, 13),
  battH(294, 204, false),
  tx(282, 196, "−", INK, 13, "middle"),
  tx(316, 196, "+", INK, 13, "middle"),
  tx(230, 240, "接入阻值变小，电流变大", BLUE, 13, "middle")
].join(""));

/* 第 21 题：扫地机器人内部简化电路图（两条支路并联，无外边框） */
const figQ21 = svg(440, 224, [
  `<g ${W}><path d="M214,36 H76 V166 H140 M178,166 H276 M308,166 H364 V36 H224 M76,104 H140 M178,104 H278 M306,104 H364"/></g>`,
  battH(214, 36, true),
  tx(202, 26, "+", INK, 13, "middle"),
  tx(236, 26, "−", INK, 13, "middle"),
  swOpen(140, 104, 38, INK),
  bulb(292, 104, 14, INK),
  swOpen(140, 166, 38, INK),
  meterCirc(292, 166, 16, "M", INK),
  dot(76, 104, 3.6, INK),
  dot(364, 104, 3.6, INK),
  tx(159, 128, "S₁", INK, 15, "middle"),
  tx(292, 82, "L", INK, 15, "middle"),
  tx(159, 190, "S₂", INK, 15, "middle"),
  tx(292, 202, "电动机", INK, 13, "middle")
].join(""));

/* 第 23 题：并联电路电流与电阻分布图（电池左正右负，与原图一致） */
const figQ23 = svg(440, 234, [
  /* 干路（黑色）：电池左正(214,44) -> A₁ -> 左轨 -> 分流点(56,118)；汇合点(384,118) -> 右轨 -> S -> 电池右负(224,44) */
  `<g ${W}><path d="M214,44 H140 M108,44 H56 V118 M384,118 V44 H322 M284,44 H224"/></g>`,
  battH(214, 44, true),
  it(219, 22, 'U<tspan font-style="normal"> = 18V</tspan>', INK, 14, "middle"),
  meterCirc(124, 44, 16, "A₁", INK),
  tx(124, 20, "1.8A", INK, 14, "middle"),
  swClosed(284, 44, 38, INK),
  tx(303, 68, "S", INK, 14, "middle"),
  head(56, 86, 90, INK, 0.85),
  head(384, 80, -90, INK, 0.85),
  /* 中支路（红色）：R₁ */
  `<path d="M56,118 H192 M248,118 H384" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  resH(192, 118, 56, 18, RED),
  head(130, 118, 0, RED, 0.85),
  it(220, 102, 'R<tspan font-size="11" dy="3" font-style="normal">1</tspan><tspan dy="-3" font-style="normal"> = 30Ω</tspan>', RED, 15, "middle"),
  it(128, 142, 'I<tspan font-size="11" dy="3" font-style="normal">1</tspan><tspan dy="-3" font-style="normal"> = 0.6A</tspan>', RED, 14, "middle"),
  /* 下支路（蓝色）：R₂ 与 A₂ 串联 */
  `<path d="M56,118 V192 H130 M186,192 H276 M308,192 H384 V118" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  resH(130, 192, 56, 18, BLUE),
  meterCirc(292, 192, 16, "A₂", BLUE),
  head(96, 192, 0, BLUE, 0.85),
  it(158, 174, 'R<tspan font-size="11" dy="3" font-style="normal">2</tspan><tspan dy="-3" font-style="normal"> = 15Ω</tspan>', BLUE, 15, "middle"),
  it(292, 226, 'I<tspan font-size="11" dy="3" font-style="normal">2</tspan><tspan dy="-3" font-style="normal"> = 1.2A</tspan>', BLUE, 14, "middle"),
  dot(56, 118, 3.6, INK),
  dot(384, 118, 3.6, INK)
].join(""));

/* 第 24 题：串联酒精测试仪电路与电压分配图（电池左正右负，与图甲一致） */
const figQ24 = svg(440, 236, [
  /* 干路与串联主回路（黑色） */
  `<g ${W}><path d="M262,190 H198 M160,190 H52 V116 H96 M388,116 V190 H272"/></g>`,
  battH(262, 190, true),
  tx(267, 222, '电源 <tspan font-style="italic">U</tspan> = 3V', INK, 14, "middle"),
  swClosed(160, 190, 38, INK),
  tx(179, 216, "S", INK, 14, "middle"),
  head(100, 190, 180, INK, 0.85),
  it(100, 216, 'I<tspan font-style="normal"> = 0.04A</tspan>', INK, 14, "middle"),
  /* Rp 传感器（红色） */
  `<path d="M96,116 H108 M164,116 H222" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round"/>`,
  resH(108, 116, 56, 18, RED),
  `<line x1="112" y1="134" x2="158" y2="98" stroke="${RED}" stroke-width="1.8"/>`,
  head(162, 95, -38, RED, 0.78),
  it(136, 88, 'R<tspan font-size="11" dy="3" font-style="normal">p</tspan><tspan dy="-3" font-style="normal"> = 25Ω</tspan>', RED, 14, "middle"),
  it(136, 152, 'U<tspan font-size="11" dy="3" font-style="normal">p</tspan><tspan dy="-3" font-style="normal"> = 1V</tspan>', RED, 14, "middle"),
  /* R₀ 报警器与电压表 V（蓝色） */
  `<path d="M222,116 H266 M322,116 H388 M222,116 V44 H278 M310,44 H364 V116" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  resH(266, 116, 56, 18, BLUE),
  meterCirc(294, 44, 16, "V", BLUE),
  dot(222, 116, 3.6, BLUE),
  dot(364, 116, 3.6, BLUE),
  it(294, 92, 'R<tspan font-size="11" dy="3" font-style="normal">0</tspan><tspan dy="-3" font-style="normal"> = 50Ω</tspan>', BLUE, 14, "middle"),
  it(294, 152, 'U<tspan font-size="11" dy="3" font-style="normal">0</tspan><tspan dy="-3" font-style="normal"> = 2V</tspan>', BLUE, 14, "middle"),
  tx(332, 34, "示数 2V", BLUE, 13)
].join(""));

/* 第 26 题：图丙单表测量对比（电池左负右正，与原图一致） */
const figQ26 = svg(460, 232, [
  /* 左半图：只闭合 S₂，电流向上流过 A */
  tx(114, 20, "只闭合 S₂（S₁ 断开）", INK, 14, "middle"),
  `<g ${W}><path d="M106,48 H22 V132 H48 M194,132 H212 V48 H116 M126,96 H146 M178,96 H194 V132 M194,132 V168 H178 M146,168 H126 M48,132 V168 H71 M97,168 H126"/></g>`,
  battH(106, 48, false),
  tx(94, 40, "−", INK, 13, "middle"),
  tx(128, 40, "+", INK, 13, "middle"),
  bulb(84, 168, 13, INK),
  swOpen(146, 96, 32, INK),
  swClosed(146, 168, 32, INK),
  tx(162, 118, "S₁", INK, 13, "middle"),
  tx(162, 190, "S₂", INK, 13, "middle"),
  tx(84, 196, "L₂", INK, 13, "middle"),
  /* 红色：流过 A（向上）和 L₁ 的电流路径 */
  `<path d="M126,168 V146 M126,118 V96 H97 M71,96 H48 V132" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterCirc(126, 132, 14, "A", RED),
  bulb(84, 96, 13, RED),
  head(126, 108, -90, RED, 0.85),
  head(58, 96, 180, RED, 0.85),
  tx(84, 76, "L₁", RED, 13, "middle"),
  dot(48, 132, 3.2, INK), dot(194, 132, 3.2, INK), dot(126, 96, 3.2, RED), dot(126, 168, 3.2, RED),
  tx(114, 218, "电流向上流过 A（测 L₁）", RED, 13, "middle"),

  /* 右半图：只闭合 S₁，电流向下流过 A */
  tx(346, 20, "只闭合 S₁（S₂ 断开）", INK, 14, "middle"),
  `<g ${W}><path d="M338,48 H254 V132 H280 M426,132 H444 V48 H348 M280,132 V96 H303 M329,96 H358 M358,96 H378 M410,96 H426 V132 M426,132 V168 H410 M378,168 H358"/></g>`,
  battH(338, 48, false),
  tx(326, 40, "−", INK, 13, "middle"),
  tx(360, 40, "+", INK, 13, "middle"),
  bulb(316, 96, 13, INK),
  swClosed(378, 96, 32, INK),
  swOpen(378, 168, 32, INK),
  tx(394, 118, "S₁", INK, 13, "middle"),
  tx(394, 190, "S₂", INK, 13, "middle"),
  tx(316, 76, "L₁", INK, 13, "middle"),
  /* 蓝色：流过 A（向下）和 L₂ 的电流路径 */
  `<path d="M358,96 V118 M358,146 V168 H329 M303,168 H280 V132" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  meterCirc(358, 132, 14, "A", BLUE),
  bulb(316, 168, 13, BLUE),
  head(358, 156, 90, BLUE, 0.85),
  head(290, 168, 180, BLUE, 0.85),
  tx(316, 196, "L₂", BLUE, 13, "middle"),
  dot(280, 132, 3.2, INK), dot(426, 132, 3.2, INK), dot(358, 96, 3.2, BLUE), dot(358, 168, 3.2, BLUE),
  tx(346, 218, "电流向下流过 A（测 L₂）", BLUE, 13, "middle")
].join(""));

/* 第 27 题（1）：实物连线图（与图甲及参考作图 100% 一致，接线柱数字在柱上方零压线） */
const figQ27 = svg(460, 324, [
  /* 电压表 V（左上） */
  `<rect x="26" y="56" width="84" height="84" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`,
  `<rect x="34" y="62" width="68" height="38" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`,
  `<path d="M42,80 Q68,63 94,80 M68,95 L53,73" fill="none" stroke="${INK}" stroke-width="1.4"/>`,
  tx(80, 95, "V", INK, 13, "middle"),
  tx(42, 118, "−", INK, 12, "middle"),
  tx(68, 118, "3", INK, 12, "middle"),
  tx(94, 118, "15", INK, 12, "middle"),
  `<circle cx="42" cy="130" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
  `<circle cx="68" cy="130" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
  `<circle cx="94" cy="130" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,

  /* 定值电阻 R（中上） */
  `<rect x="138" y="78" width="66" height="20" rx="2" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="155" y="68" width="32" height="14" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>`,
  dot(148, 88, 4, INK), dot(194, 88, 4, INK),
  it(171, 60, "R", INK, 15, "middle"),

  /* 滑动变阻器（右上），有效段 PB 蓝色高亮 */
  `<rect x="268" y="76" width="128" height="26" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="332" y="76" width="64" height="26" fill="#dbeafe" stroke="${BLUE}" stroke-width="1.8"/>`,
  Array.from({ length: 14 }, (_, i) => {
    const x = 276 + i * 8.6;
    return `<line x1="${x.toFixed(1)}" y1="76" x2="${x.toFixed(1)}" y2="102" stroke="${x >= 332 ? BLUE : INK}" stroke-width="1.2"/>`;
  }).join(""),
  `<rect x="256" y="56" width="152" height="6" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="322" y="50" width="20" height="16" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>`,
  `<line x1="332" y1="66" x2="332" y2="76" stroke="${BLUE}" stroke-width="2.4"/>`,
  dot(262, 59, 4, INK), dot(404, 59, 4, INK),
  dot(274, 102, 4, INK), dot(390, 102, 4, BLUE),
  it(262, 44, "A", INK, 14, "middle"),
  it(332, 42, "P", BLUE, 14, "middle"),
  it(404, 44, "B", INK, 14, "middle"),
  tx(330, 120, "P 右移接入变短", BLUE, 12, "middle"),

  /* 电流表 A（左下） */
  `<rect x="26" y="198" width="84" height="84" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`,
  `<rect x="34" y="204" width="68" height="38" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`,
  `<path d="M42,222 Q68,205 94,222 M68,237 L53,215" fill="none" stroke="${INK}" stroke-width="1.4"/>`,
  tx(80, 237, "A", INK, 13, "middle"),
  tx(42, 260, "−", INK, 12, "middle"),
  tx(68, 260, "0.6", INK, 12, "middle"),
  tx(94, 260, "3", INK, 12, "middle"),
  `<circle cx="42" cy="272" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
  `<circle cx="68" cy="272" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
  `<circle cx="94" cy="272" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,

  /* 开关 S（中下） */
  `<rect x="148" y="252" width="66" height="18" rx="2" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>`,
  `<line x1="162" y1="261" x2="196" y2="241" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
  dot(162, 261, 4, INK), dot(200, 261, 4, INK),
  tx(181, 288, "开关", INK, 13, "middle"),

  /* 学生电源（右下） */
  `<rect x="278" y="212" width="110" height="68" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>`,
  tx(333, 232, "学生电源", INK, 14, "middle"),
  `<circle cx="304" cy="256" r="10" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>`,
  `<line x1="298" y1="250" x2="310" y2="262" stroke="${INK}" stroke-width="1.8"/>`,
  tx(340, 254, "+", INK, 15, "middle"),
  tx(368, 254, "−", INK, 15, "middle"),
  dot(340, 266, 4.5, INK), dot(368, 266, 4.5, INK),

  /* 原图已有黑线（5 根，与图甲 100% 对应，不压任何数字） */
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">`,
  `<path d="M340,266 C318,298 248,282 200,261"/>`,
  `<path d="M162,261 C140,308 78,308 68,276"/>`,
  `<path d="M38,272 C8,272 10,178 48,170 C80,164 94,158 94,134"/>`,
  `<path d="M98,130 C126,130 142,112 148,88"/>`,
  `<path d="M368,266 C432,292 446,124 404,59"/>`,
  `</g>`,

  /* 补连红线（2 根，与参考作图 100% 对应，绕开表盘与字） */
  `<g fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round">`,
  `<path d="M194,88 C222,166 376,166 390,106"/>`,
  `<path d="M38,130 C10,130 10,30 108,30 C188,30 198,52 194,88"/>`,
  `</g>`,
  tx(288, 174, "① R 右端接变阻器右下", RED, 13, "middle"),
  tx(114, 18, "② 电压表“−”接 R 右端", RED, 13, "middle")
].join(""));

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-shizhong-mid-2023"] = { q: {

"1": {
  keys: [
    { q: "清晨草叶上常挂有露珠", m: "清晨气温较低，空气中的水蒸气（气态）遇冷变成了小水滴（液态）。", at: [["idea", "清晨气温降低，空气中的水蒸气遇冷变成液态小水滴"], ["D", "空气中的水蒸气由气态变成液态小水滴"]] },
    { goal: true, q: "露珠的形成对应的物态变化", m: "按开始状态（气态）到结束状态（液态）判断物态变化名称。" }
  ],
  answer: "D",
  knowledge: [
    { name: "液化", content: "物质由**气态**变为**液态**的过程叫液化，液化过程要放出热量。常见的露、雾、“白气”都是水蒸气遇冷液化形成的。" }
  ],
  idea: "判断物态变化只看前后两种状态：清晨气温降低，空气中的水蒸气遇冷变成液态小水滴挂在草叶上，是从气态变成液态。",
  options: [
    { key: "A", correct: false, reason: "凝华是气态直接变成固态（如霜、雪、窗花），而露珠是液态水，不是固态。" },
    { key: "B", correct: false, reason: "升华是固态直接变成气态（如干冰消失、冰冻衣服变干），与露珠形成不符。" },
    { key: "C", correct: false, reason: "汽化是液态变成气态（如水蒸发变干），方向正好与露珠形成相反。" },
    { key: "D", correct: true, reason: "空气中的水蒸气由气态变成液态小水滴，属于液化。" }
  ],
  pitfalls: ["不要把“露”和“霜”记混：露是液态小水滴（液化），霜是固态小冰晶（凝华）。"],
  summary: "物态变化题先圈出“原来是什么态、后来是什么态”，再对照六种物态变化定义直接定位。"
},

"2": {
  keys: [
    { q: "金属钛是一种晶体", m: "晶体有固定的熔点，熔化过程中温度保持不变，图像上必有一段水平线。", at: [["idea", "熔化过程中有一段温度不变的水平段"], ["C", "图 C 温度一直上升，没有水平段"]] },
    { goal: true, q: "熔化时温度变化规律", m: "熔化是吸热升温过程，整体温度从低到高，不是从高到低。" }
  ],
  answer: "A",
  knowledge: [
    { name: "晶体熔化与凝固图像", content: "熔化时温度总体**上升**，凝固时温度总体**下降**；**晶体**有固定熔点或凝固点，图像中间有一段水平线；**非晶体**没有固定熔点，图像是一条光滑曲线，没有水平线。" }
  ],
  idea: "用两个特征同时筛选：熔化过程整体温度要上升（排除下降的），晶体熔化过程中有一段温度不变的水平段（排除没有水平线的）。",
  options: [
    { key: "A", correct: true, reason: "图 A 中温度先上升、再保持不变（水平段，正在熔化）、最后继续上升，正是晶体熔化的温度变化图像。" },
    { key: "B", correct: false, reason: "图 B 中整体温度下降且中间有一段水平线，表示的是晶体**凝固**时的温度变化，不是熔化。" },
    { key: "C", correct: false, reason: "图 C 温度一直上升，没有水平段，表示的是**非晶体**熔化时的温度变化，而金属钛是晶体。" },
    { key: "D", correct: false, reason: "图 D 温度一直下降且没有水平段，表示的是**非晶体凝固**时的温度变化。" }
  ],
  pitfalls: ["看图像先看走势（向上是熔化，向下是凝固），再看有没有水平段（有是晶体，没有是非晶体），不要把晶体凝固的图 B 错当成熔化。"],
  summary: "区分四类熔化凝固图像：上坡熔化下坡凝，有平晶体无平非。"
},

"3": {
  keys: [
    { q: "通过热传递改变物体内能", m: "热传递是温度不同的物体之间发生热量转移，没有机械能与内能的转化。", at: [["idea", "能量形式不变，只是热量从高温物体传向低温物体"], ["B", "食物比冷藏柜内冷空气温度高，食物放出热量、内能减小"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "**做功**和**热传递**都能改变物体的内能。做功本质是机械能与内能之间的转化（如摩擦、弯折、压缩）；热传递本质是内能从高温物体转移到低温物体（能量形式不变）。" }
  ],
  idea: "逐个看是“靠摩擦或外力形变生热（做功）”还是“靠温差传热（热传递）”。热传递时能量形式不变，只是热量从高温物体传向低温物体。",
  options: [
    { key: "A", correct: false, reason: "反复弯折铁丝时，手对铁丝做功，机械能转化为铁丝的内能使铁丝变热，属于**做功**改变内能。" },
    { key: "B", correct: true, reason: "把食物放进冷藏柜冷却时，食物比冷藏柜内冷空气温度高，食物放出热量、内能减小，是通过**热传递**改变内能。" },
    { key: "C", correct: false, reason: "陨石高速坠落与大气剧烈摩擦，克服摩擦力做功，机械能转化为内能使陨石烧红发光，属于**做功**改变内能。" },
    { key: "D", correct: false, reason: "划擦火柴时，火柴头与火柴盒侧面摩擦做功，机械能转化为内能使温度达到着火点，属于**做功**改变内能。" }
  ],
  pitfalls: ["不要以为“变冷”就不是改变内能。内能减小同样是内能改变，冷藏降温是典型的热传递。"],
  summary: "凡涉及摩擦、压缩、弯折、撞击升温的都是做功；凡涉及放冷库、晒太阳、烧水、烤火传热的都是热传递。"
},

"4": {
  keys: [
    { q: "蜜蜂在飞行中与空气摩擦会带电", m: "确定蜜蜂是带电体。", at: [["idea", "蜜蜂已经带电"]] },
    { q: "花粉受到蜜蜂的静电吸引力", m: "带电体吸引另一个物体有两种可能：对方带异种电荷，或对方是不带电的轻小物体。", at: [["idea", "带电体吸引轻小物体有两种可能"], ["C", "花粉可能不带电，也可能带与蜜蜂异种的电荷"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "电荷间的相互作用与带电体的性质", content: "同种电荷相互排斥，异种电荷相互吸引；此外，**带电体具有吸引轻小物体的性质**。因此两个物体相互吸引时，若已知其中一个带电，另一个可能带异种电荷，也可能不带电。" }
  ],
  idea: "蜜蜂已经带电，花粉被蜜蜂吸引。带电体吸引轻小物体有两种可能：要么花粉带异种电荷，要么花粉不带电。",
  options: [
    { key: "A", correct: false, reason: "同种电荷相互排斥，如果蜜蜂和花粉带同种电荷，两者会相互排斥，不可能吸引。" },
    { key: "B", correct: false, reason: "说法太绝对。花粉也可能是不带电的轻小物体，同样会被带电的蜜蜂吸引，所以不“一定”带异种电荷。" },
    { key: "C", correct: true, reason: "花粉可能不带电，也可能带与蜜蜂异种的电荷，因此“花粉可能带电荷”这一说法严谨且正确。" },
    { key: "D", correct: false, reason: "说法太绝对。花粉也可能带有与蜜蜂相反的电荷，通过异种电荷相吸附着在蜜蜂身上，所以不“一定”不带电。" }
  ],
  pitfalls: ["看到“相互吸引”就选“一定带异种电荷”是最常见的错误；只要有“相互排斥”才能确定“一定带同种电荷”，相互吸引时必须考虑“不带电”的情况。"],
  summary: "记牢口诀：相斥必带同种电，相吸可能异种电、也可能一个不带电。"
},

"5": {
  keys: [
    { q: "实物插头有三条凸出的金属插脚", src: "题图", m: "对应元件符号底端应画出实心矩形插脚，不是凹形弧口。", at: [["idea", "插头有伸出来的实心金属插脚"], ["B", "三条竖线底端都是实心矩形插脚"]] },
    { goal: true, q: "插头的元件符号", m: "对照课本常用电路元件符号表，区分电源、插头、插座和电动机四个符号。" }
  ],
  answer: "B",
  knowledge: [
    { name: "常用电路元件符号", content: "课本规定：一长细线配一短粗线是**电源（电池）**；带实心凸起插脚的是**插头**；带开口半圆凹槽用来承接插脚的是**插座**；圆圈里写字母 M 的是**电动机**。" }
  ],
  idea: "把四个图逐个对照实物外形来记：插头有伸出来的实心金属插脚，插座有凹进去接插脚的插孔。",
  options: [
    { key: "A", correct: false, reason: "图 A 由一条短粗线和一条长细线组成，是**电池（电源）**的电路符号。" },
    { key: "B", correct: true, reason: "图 B 中三条竖线底端都是实心矩形插脚，表示三脚**插头**的元件符号。" },
    { key: "C", correct: false, reason: "图 C 中三条竖线底端都是开口向下的半圆弧槽，用来接纳插脚，表示三孔**插座**的元件符号。" },
    { key: "D", correct: false, reason: "图 D 是圆圈内写着字母 M，表示**电动机**的元件符号。" }
  ],
  pitfalls: ["图 B（插头）与图 C（插座）长得很像，记住“实心凸脚是插头，弯弧凹口是插座”，插脚正好插进弧口里就不会混。"],
  summary: "记忆插头与插座符号时联想实物配对：凸出实心脚为插头，凹形圆弧口为插座。"
},

"6": {
  keys: [
    { q: "电池左负右正，S₁ 接在电池负极一侧的干路上", src: "题图甲", m: "从电池负极出来的唯一导线先经过 S₁，说明 S₁ 控制整个电路。", at: [[1, "电池左端负极连到开关 S₁ 右接线柱"], [2, "S₁ 在干路上控制整个电路"]] },
    { q: "S₁ 出来的导线与灯泡左端同接在 S₂ 右接线柱上", src: "题图甲", m: "电流从 S₂ 右接线柱处分成两路：灯泡直接连到 S₁ 不经过 S₂，电动机 M 经 S₂ 左接线柱才连通。", at: [[1, "S₁ 左接线柱的导线连到 S₂ 右接线柱"], [2, "开关 S₂ 只与电动机 M 串联"]] },
    { goal: true, q: "与图甲所示的实物电路相对应的电路图", m: "先分清干路元件和两条支路元件，再与 A、B、C、D 四幅图逐一比对。" }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "由实物图判断电路图", content: "先从电源一极出发沿导线追踪，找到**分流点**和**汇合点**（同一接线柱上连有两根及以上导线的位置），从而确定干路和各条支路分别包含哪些元件。" }
  ],
  idea: "最容易看错的是 S₂ 的两个接线柱：仔细看清图甲中来自 S₁ 的导线接在 S₂ 的**右**接线柱，灯泡左端也接在 S₂ 的**右**接线柱，所以灯泡没有经过 S₂。",
  figures: [{
    svg: figQ6,
    caption: "闭合 S₁、S₂ 后，图甲实物电路对应的等效电路图（S₁ 在干路，S₂ 只控 M）",
    legend: [
      { color: "#e11d48", style: "solid", label: "干路部分：电源与总开关 S₁" },
      { color: "#2563eb", style: "solid", label: "电动机支路：开关 S₂ 与电动机 M 串联" },
      { color: "#16a34a", style: "solid", label: "小灯泡支路：小灯泡单独接入，不受 S₂ 控制" }
    ]
  }],
  steps: [
    { title: "从电池负极追踪分流点", work: ["电池左端负极连到开关 S₁ 右接线柱，S₁ 左接线柱的导线连到 S₂ 右接线柱。", "在 S₂ 右接线柱处分出两条路：一条向右直接连到小灯泡左接线柱（不经过 S₂ 的闸刀），另一条穿过开关 S₂ 的闸刀后，从 S₂ 左接线柱向上连到电动机 M 的左端。"], why: "接在同一接线柱上的导线直接相连，小灯泡并没有穿过 S₂ 的闸刀。" },
    { title: "追踪汇合点并确定结构", work: ["小灯泡右接线柱连到电动机 M 右端，再一起连回电池右端正极。", "综上，电动机 M 与小灯泡**并联**，S₁ 在干路上控制整个电路，开关 S₂ 只与电动机 M 串联在同一支路上。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "图 A 中 S₁ 在干路，电动机 M 与 S₂ 串联在中间支路，小灯泡单独在下方支路，且电池左负右正，与图甲完全一致。" },
    { key: "B", correct: false, reason: "图 B 中没有干路开关，S₁ 被画在了电动机 M 支路上，S₂ 画在了小灯泡支路上，与图甲不符。" },
    { key: "C", correct: false, reason: "图 C 中同样没有干路开关，S₁ 被画在了小灯泡支路上，与图甲中 S₁ 控整个电路不符。" },
    { key: "D", correct: false, reason: "图 D 中 S₁ 在干路是对的，但把 S₂ 画在了小灯泡支路上、电动机单独成支路，刚好把 S₂ 控制的用电器弄反了。" }
  ],
  pitfalls: ["看图甲时容易粗看以为 S₂ 靠近灯泡就控制灯泡。一定要看导线具体接在开关的哪一个接线柱上：连在同一个接线柱上的两条路是并列分叉的，不经过该开关。"],
  summary: "实物图转电路图，盯着“一个接线柱接两根线”的分叉点看，就能一眼分辨开关在干路还是支路、到底控谁。"
},

"7": {
  keys: [
    { q: "电流表 A₁、A₂ 与小灯泡串联", src: "题图", m: "串联电路中电流处处相等，所以通过 A₁ 和 A₂ 的实际电流大小完全一样。", at: [["idea", "串联电路中电流处处相等"], ["A", "串联电路中电流处处相等，通过 A₁ 与 A₂ 的电流大小相等"]] },
    { q: "电流表A₁、A₂无故障", m: "排除仪表损坏的原因。", at: [["idea", "两表都无故障"]] },
    { q: "A₁的指针向右偏转的角度很大", m: "向右偏转说明正负接线柱接法正确；偏转角度大说明分度值小、所选量程小。", at: [["D", "A₁ 选了较小的量程（如 0～0.6A）"]] },
    { q: "A₂的指针向右偏转的角度很小", m: "同样向右偏转说明没接反；同一电流下偏转角度小说明所选量程大。", at: [["B", "题目明确说 A₂ 指针“向右偏转”"], ["D", "A₂ 选了较大的量程（如 0～3A）"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "串联电路的电流特点", content: "串联电路中，各处的电流都相等，即 $I_1=I_2=I$，不会因为流过用电器而变小。" },
    { name: "电流表的量程与指针偏转", content: "通过相同电流时，电流表所选**量程越大**，指针偏转的角度越**小**；所选量程越小，指针偏转角度越大。若正负接线柱接反，指针会向**左**反偏。" }
  ],
  idea: "由题图可知，开关、电流表 A₁、小灯泡和电流表 A₂ 顺次相连，是串联电路。两表都无故障，且串联电路中电流处处相等，两表测的是同样大的电流，指针都向右偏只是角度不同，原因只能是所接量程不同。",
  options: [
    { key: "A", correct: false, reason: "串联电路中电流处处相等，通过 A₁ 与 A₂ 的电流大小相等，不会越流越小。" },
    { key: "B", correct: false, reason: "如果 A₂ 正、负接线柱接反了，指针会向**左**反偏（偏向零刻度左侧）；题目明确说 A₂ 指针“向右偏转”，所以没有接反。" },
    { key: "C", correct: false, reason: "测量误差造成的读数差别非常小，不可能让同一个电流在一只表上偏转很大、在另一只表上偏转很小。" },
    { key: "D", correct: true, reason: "同样大小的电流，A₁ 选了较小的量程（如 0～0.6A）所以偏转角度大，A₂ 选了较大的量程（如 0～3A）所以偏转角度小，即 A₂ 所接量程大于 A₁ 所接的量程。" }
  ],
  pitfalls: ["看到“偏转角度很小”就误以为是“电流变小”或“接线柱接反”。先看偏转方向：只要都向右偏，就说明没接反；在串联电路里再想量程不同。"],
  summary: "串联双电流表偏角一高一低且都向右偏，不是电流变了，而是偏角小的表选了更大的量程。"
},

"8": {
  keys: [
    { q: "四幅图中两灯串联，需核对电压表并联对象和正负接线柱", src: "选项 A～D 题图", m: "先看电池长细线（正极）和短粗线（负极），再沿电流方向检查两点：是否只并在 L₁ 两端、电流是否从 V 的“+”进“−”出。", at: [[1, "沿着电流方向逐图检查两点"]] },
    { goal: true, q: "能正确测出小灯泡L₁两端电压", m: "必须同时满足：V 与 L₁ 并联，且正进负出。" }
  ],
  crux: 2,
  answer: "C",
  knowledge: [
    { name: "电压表的正确使用", content: "①电压表必须与**被测用电器并联**；②必须让电流从电压表的 **“+”接线柱流入**、从 **“−”接线柱流出**，否则指针会反向偏转。" }
  ],
  idea: "判断电压表接法对不对，先找每幅图电池的长细线（正极），沿着电流方向逐图检查两点：电压表并联在谁的两端？正、负接线柱有没有接反？",
  figures: [{
    svg: figQ8,
    caption: "选项 C 的电流路径：V 并联在 L₁ 两端，电流从左端“+”流入、右端“−”流出",
    legend: [
      { color: "#e11d48", style: "solid", label: "电压表 V 与 L₁ 并联且正进负出" },
      { color: "#2563eb", style: "solid", label: "被测小灯泡 L₁ 及电流方向" }
    ]
  }],
  steps: [
    { title: "明确两项检查标准", work: ["沿着电流方向逐图检查两点：①电压表两端是否恰好接在 L₁ 的左右两侧；②靠近电源正极的那一端是否接电压表的“+”接线柱。"] },
    { title: "对照 C 图验证正确接法", work: ["图 C 顶部电池左长右短（左正右负），闭合开关 S 后，电流从电池左端正极出发，向左经 L₂ 后沿左竖线向下到达节点。", "该节点同时接在 L₁ 左端和电压表 V 的“+”接线柱上，另一侧节点接在 L₁ 右端和电压表 V 的“−”接线柱上，随后经开关 S 回到电池负极。所以 V 并联在 L₁ 两端且正进负出。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 底部电池左正右负，电流经开关 S 后先到达电压表左端的“−”接线柱、再从右端“+”接线柱流出，电压表虽然并联在 L₁ 两端，但**正、负接线柱接反了**。" },
    { key: "B", correct: false, reason: "图 B 底部电池左负右正，电压表正、负接线柱接法正确（电流经开关 S 向上先进入右端“+”接线柱、从左端“−”接线柱流出），但电压表两端接在 L₂ 两侧，测的是 **L₂** 两端的电压，不是 L₁ 两端的电压。" },
    { key: "C", correct: true, reason: "图 C 中电压表并联在 L₁ 两端，且电流从左侧“+”接线柱流入、右侧“−”接线柱流出，能正确测出 L₁ 两端的电压。" },
    { key: "D", correct: false, reason: "图 D 顶部电池左负右正，电压表两端分别接在电池左端和开关右端，跨接在电源（也就是 L₁ 和 L₂ 串联后的整体）两端，测的是**电源总电压**，不是 L₁ 两端的电压。" }
  ],
  pitfalls: ["检查电压表题最容易只看“并没并在 L₁ 上”而漏看电池长短线和“+”“−”号（误选 A），或者看到电压表 V 画在电源旁边没看清电压表 V 实际跨接了两个灯（误选 D）。"],
  summary: "看电压表电路图记住两步：一判并联谁（顺着表两脚找所抱的用电器），二判正负极（从电源长线正极出发，先碰“+”才对）。"
},

"9": {
  keys: [
    { q: "电源在右上方（左正右负），d 接电池正极和 L₂ 右端，b 接电池负极", src: "题图", m: "只要把 b 和 d 直接连起来，就会用导线把电池正负极直接连通，造成电源短路。", at: [[1, "b 接电池负极、d 接电池正极"], ["A", "b 与 d 直接相连会把电源正负极连通"], ["D", "b 与 d 直接相连会造成电源短路"]] },
    { q: "a 接 L₁ 左端，c 接 L₁ 右端和 L₂ 左端", src: "题图", m: "如果 c 与 d 相连，就把 L₂ 两端直接连在一起，L₂ 被短接；如果 a 接 d、b 接 c，两灯各自两端都接在正负极上。", at: [[2, "c 与 d 相连把 L₂ 两端直接用导线连通"], [3, "L₁ 两端（a、c）与 L₂ 两端（d、c）都分别接在了电源正负极上"]] },
    { goal: true, q: "下列分析正确的是", m: "逐项把导线连上去，画出电流路径判断哪盏灯亮、是串联还是并联。" }
  ],
  crux: 3,
  answer: "C",
  knowledge: [
    { name: "用节点法判断串并联与短路", content: "导线直接相连的接线柱相当于同一个点。电源正负极直接相连叫**电源短路**（用电器都不工作且损坏电源）；单个用电器两端被导线直接连通叫**局部短接**（该用电器不发光）。" }
  ],
  idea: "先认清题图里的四个接线柱各自连着哪里：a 是 L₁ 左端，c 是 L₁ 右端与 L₂ 左端的公共点，d 是 L₂ 右端与电池正极的公共点，b 是电池负极。再把四个选项的连法逐一代入看电流走向。",
  figures: [{
    svg: figQ9,
    caption: "左：B 项连法中 L₂ 被短接、只有 L₁ 发光；右：C 项连法整理后的等效并联电路",
    legend: [
      { color: "#e11d48", style: "solid", label: "B 项中只经过 L₁ 的导通路径（c-d 短接了 L₂）" },
      { color: "#2563eb", style: "solid", label: "C 项中 L₁ 支路（由 d 经 a、L₁ 到 c）" },
      { color: "#16a34a", style: "solid", label: "C 项中 L₂ 支路（由 d 经 L₂ 到 c）" }
    ]
  }],
  steps: [
    { title: "先排电源短路（A、D 项）", work: ["题图中 b 接电池负极、d 接电池正极。只要把 b 与 d 连在一起，电流不经过任何灯泡就直接从电池正极经 d、b 流回负极，形成电源短路，两灯都不发光。"] },
    { title: "分析 B 项（a 接 b，c 接 d）", work: ["c 与 d 相连把 L₂ 两端直接用导线连通，L₂ 被局部短接不发光（左图）。", "电流从电池正极经 d 到 c，再流过 L₁ 到 a，经导线到 b 回负极，因此只有 **L₁** 发光。"] },
    { title: "分析 C 项（a 接 d，b 接 c）", work: ["a 与 d 相连后，a 和 d 都接在电池正极；b 与 c 相连后，c 和 b 都接在电池负极。", "L₁ 两端（a、c）与 L₂ 两端（d、c）都分别接在了电源正负极上，电流从正极 d 分两路分别经过 L₁（右图蓝色）和 L₂（右图绿色），在 c 点汇合后经 b 回到负极，两灯**并联**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "b 与 d 直接相连会把电源正负极连通，造成电源短路，L₁ 和 L₂ 都不发光。" },
    { key: "B", correct: false, reason: "c 与 d 相连使 L₂ 被短接而不发光，电流只通过 L₁，所以是只有 **L₁** 发光，不是只有 L₂ 发光。" },
    { key: "C", correct: true, reason: "a 与 d 相连、b 与 c 相连后，电流分成两条支路分别通过 L₁ 和 L₂ 再汇合回负极，L₁、L₂ 并联。" },
    { key: "D", correct: false, reason: "b 与 d 直接相连会造成电源短路，两灯都不亮；若要让 L₁、L₂ 串联，只需用一根导线连接 a 与 b 即可。" }
  ],
  pitfalls: ["看到接线柱连接题容易靠想象乱猜。先把电池两极标出来，只要发现连线把电池两极接通的选项就直接排除。"],
  stemIssue: "题干写的是“若用一根导线在 a、b、c、d 四个接线柱之间连接”，但四个选项均给出了两组连接关系，其中 B 项（a 与 b、c 与 d）和 C 项（a 与 d、b 与 c）连接的是两组互不相连的接线柱，实际需要两根独立的导线分别连接；按常规题意理解为用导线分别连接对应的两组接线柱进行作答。",
  summary: "接线柱连线判断电路，先标出每个字母连着电源哪一极或哪个灯，把导线连上的字母看成同一点，短路和串并联立刻现形。"
},

"10": {
  keys: [
    { q: "电路中定值电阻 R 始终不变，V 测 R 两端电压，A 测电流", src: "题图", m: "实验中控制了电阻不变，只测量同一个定值电阻两端的电压和通过它的电流。", at: [["idea", "始终是同一个定值电阻 $R$（控制电阻不变）"], ["C", "探究电流跟电阻的关系需要更换不同阻值的定值电阻"]] },
    { q: "①由少到多将几节干电池串联，先后接入MN，测量电流及电压", m: "改变电池节数是为了改变定值电阻 R 两端的电压，再看电流怎么变。", at: [["idea", "方案①通过增减电池节数改变电压"]] },
    { q: "②电池与滑动变阻器串联接入MN，多次移动滑片，测量电流及电压", m: "移动滑动变阻器滑片也是为了多次改变定值电阻 R 两端的电压。", at: [["idea", "方案②通过移动滑片改变电压"]] },
    { goal: true, q: "该小组探究的是", m: "控制什么不变、改变了什么、测量了什么，就是探究哪两个量的关系。" }
  ],
  answer: "D",
  knowledge: [
    { name: "探究电流与电压的关系（控制变量法）", content: "探究通过导体的电流跟导体两端电压的关系时，要保持**导体的电阻不变**，通过改变电池节数或调节滑动变阻器改变电阻两端的电压，测出多组电压和电流数据。" }
  ],
  idea: "用控制变量法反推实验目的：题图中始终是同一个定值电阻 $R$（控制电阻不变），方案①通过增减电池节数改变电压，方案②通过移动滑片改变电压，目的都是改变 $R$ 两端的电压并测量电流，所以探究的是电流跟电压的关系。",
  options: [
    { key: "A", correct: false, reason: "探究串联电路的电压特点需要把电压表分别接在电源和两个不同用电器两端比较总电压与分电压，题图中电压表始终只测 $R$ 两端电压，还串联了电流表，不是测串联电压特点。" },
    { key: "B", correct: false, reason: "探究影响电阻大小的因素需要更换不同材料、长度或横截面积的导体，而这两个方案中导体 $R$ 一直没有更换。" },
    { key: "C", correct: false, reason: "探究电流跟电阻的关系需要更换不同阻值的定值电阻并保持电压表示数不变，而本实验没有更换电阻，反而是在多次改变电压。" },
    { key: "D", correct: true, reason: "两个方案都保持定值电阻 $R$ 不变，多次改变 $R$ 两端的电压并测量对应的电流，正是探究电流跟电压的关系。" }
  ],
  pitfalls: ["不要把“电流跟电压的关系”和“电流跟电阻的关系”混为一谈：不换电阻、变电压，探的是电流跟电压；换电阻、稳电压，探的是电流跟电阻。"],
  summary: "判断电学探究实验目的，先找“哪个量没变、哪个量在主动改变”：电阻不变变电压，就是探究电流跟电压的关系。"
},

"11": {
  keys: [
    { q: "人体感觉舒适的室温约为37℃", src: "选项 A", m: "37℃ 是人体正常体温，室温到 37℃ 会非常闷热，舒适室温约 23℃～25℃。", at: [["A", "人体正常体温约 37℃"]] },
    { q: "一节新干电池的电压约为2V", src: "选项 B", m: "一节新干电池是 1.5V，2V 是一节铅蓄电池的电压。", at: [["B", "一节新干电池的电压为 1.5V"]] },
    { q: "实验小灯泡的发光电流约200mA", src: "选项 C", m: "200mA = 0.2A，实验室常用小灯泡发光时电流大约在 0.2A～0.3A。", at: [["C", "$200\\,\\text{mA}=0.2\\,\\text{A}$"]] },
    { q: "对人体的安全电压不高于36V", src: "选项 D", m: "对照安全用电基本标准判断。", at: [["D", "对人体的安全电压是不高于 36V"]] }
  ],
  answer: "CD",
  knowledge: [
    { name: "常见温度、电压与电流的估测", content: "人体正常体温约 $37\\,{}^\\circ\\text{C}$，舒适室温约 $23\\,{}^\\circ\\text{C}\\sim25\\,{}^\\circ\\text{C}$；一节新干电池电压 $1.5\\,\\text{V}$，一节铅蓄电池 $2\\,\\text{V}$，家庭电路 $220\\,\\text{V}$，人体安全电压不高于 $36\\,\\text{V}$；实验小灯泡发光电流约 $0.2\\,\\text{A}\\sim0.3\\,\\text{A}$（即 $200\\,\\text{mA}\\sim300\\,\\text{mA}$）。" }
  ],
  idea: "把四个生活和实验常识逐一对照课本标准数据，注意毫安（mA）与安培（A）的换算关系 $1\\,\\text{A}=1000\\,\\text{mA}$。",
  options: [
    { key: "A", correct: false, reason: "人体正常体温约 37℃，而人体感觉舒适的室温约为 23℃～25℃；如果室温达到 37℃，人会觉得非常炎热。" },
    { key: "B", correct: false, reason: "一节新干电池的电压为 1.5V，一节铅蓄电池的电压才是 2V。" },
    { key: "C", correct: true, reason: "$200\\,\\text{mA}=0.2\\,\\text{A}$，实验室常用的小灯泡发光时的电流一般在 $0.2\\,\\text{A}$ 到 $0.3\\,\\text{A}$ 左右，约 200mA 符合实际。" },
    { key: "D", correct: true, reason: "根据安全用电常识，对人体的安全电压是不高于 36V。" }
  ],
  pitfalls: ["B 项最容易记串：干电池 1.5V，铅蓄电池 2V；A 项把人体正常体温 37℃ 当成了舒适室温。"],
  summary: "物理估测题要把“舒适室温 25℃、体温 37℃、干电池 1.5V、安全电压不高于 36V、实验小灯泡约 0.2A”当成固定标尺记牢。"
},

"12": {
  keys: [
    { q: "图甲是汽油机的某冲程原理图", m: "看图甲：进气门和排气门都关闭，曲轴按底部箭头方向顺时针转动带动活塞向上运动，是压缩冲程。", at: [[1, "进气门和排气门都关闭，曲轴顺时针转动带动活塞向上运动"]] },
    { q: "图乙为某汽车内汽油机的能量流向图", m: "总能量 100% 减去四项损失比例（3%、6%、36%、30%），剩下的就是转化为对外做有用功的比例，也就是效率。", at: [[2, "$\\eta=100\\%-3\\%-6\\%-36\\%-30\\%=25\\%$"]] },
    { q: "用尾气中的余热供暖", src: "选项 C", m: "余热供暖利用的是内能，并没有增加汽油机对外做的机械功，因此提高的是能量利用率，不是汽油机效率。", at: [["C", "提高的是燃料的**能量利用率**，而没有增加汽油机对外做的有用机械功"]] },
    { q: "图丙是水蒸气冲开试管塞子的实验", m: "燃料燃烧释放内能传给水，水蒸气膨胀对塞子做功，把内能转化为机械能，正是热机（汽油机）的基本原理。", at: [["D", "把燃料的化学能转化为内能，再通过气体膨胀做功将内能转化为机械能"]] }
  ],
  crux: 2,
  answer: "ABD",
  knowledge: [
    { name: "汽油机的四个冲程与工作原理", content: "热机（如汽油机）的工作原理是把燃料的化学能转化为内能，再把**内能转化为机械能**。两气门关闭、活塞上行是**压缩冲程**（机械能转化为内能，气体温度升高）；两气门关闭、活塞下行是**做功冲程**（内能转化为机械能）。" },
    { name: "热机效率", content: "热机效率 $\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}$，指用来做**有用机械功**的那部分能量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "三幅图分别对应三个考点：图甲看气门和活塞方向判冲程，图乙用 100% 减去各项损失算效率，图丙联系热机能量转化原理；C 项注意区分“热机效率”和“能量利用率”。",
  steps: [
    { title: "判断图甲冲程", work: ["观察图甲：顶部火花塞未画电火花，左右进气门和排气门都关闭，曲轴顺时针转动带动活塞向上运动，压缩气缸内燃料混合物。", "因此图甲是**压缩冲程**，压缩气体做功，机械能转化为内能，使气体温度升高。"] },
    { title: "由图乙计算汽油机效率", work: ["图乙中四项能量损失分别为：未完全燃烧 $3\\%$、克服摩擦 $6\\%$、废气带走 $36\\%$、机械传热 $30\\%$。", "转化为对外做有用功的能量占比为：$\\eta=100\\%-3\\%-6\\%-36\\%-30\\%=25\\%$。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "图甲中两气门关闭、活塞上行，是压缩冲程，活塞对气体做功使气体内能增大、温度升高。" },
    { key: "B", correct: true, reason: "由图乙计算得有用功占比为 $100\\%-3\\%-6\\%-36\\%-30\\%=25\\%$，该汽油机效率是 25%。" },
    { key: "C", correct: false, reason: "用尾气余热供暖提高的是燃料的**能量利用率**，而没有增加汽油机对外做的有用机械功，因此**不能**提高汽油机本身的效率。" },
    { key: "D", correct: true, reason: "图丙中酒精燃烧加热水产生水蒸气，水蒸气膨胀把塞子冲出去，把燃料的化学能转化为内能，再通过气体膨胀做功将内能转化为机械能，基本反映了汽油机的工作原理。" }
  ],
  check: "图乙各项占比相加：$3\\%+6\\%+36\\%+30\\%+25\\%=100\\%$，总和正好为 100%。",
  pitfalls: ["C 项是高频陷阱：尾气余热供暖确实“更省能源（提高能量利用率）”，但热机效率只算“对外做有用机械功”的那一份，余热供暖没有改变机械功，所以热机效率不变。"],
  summary: "看热机冲程“一查气门二看活塞”，算热机效率用 100% 减全部损失，区分“余热利用提的是能源利用率而非热机效率”。"
},

"13": {
  keys: [
    { q: "人在搓手取暖：内能转化为机械能", src: "选项 A", m: "搓手时双手运动消耗的是机械能，手变暖得到的是内能，方向写反了。", at: [["A", "消耗了**机械能**，手变暖得到了**内能**"]] },
    { q: "用燃气灶做饭：化学能转化为内能", src: "选项 B", m: "燃气燃烧发生化学反应，把储存的化学能转化为内能。", at: [["B", "燃气燃烧把燃料储存的化学能转化为内能"]] },
    { q: "太阳能电池板：太阳能转化为电能", src: "选项 C", m: "太阳能电池板吸收太阳光直接发电，把太阳能转化为电能。", at: [["C", "太阳能电池板吸收太阳光产生电能"]] },
    { q: "通了电的电熨斗：电能转化为内能", src: "选项 D", m: "电熨斗通电后发热烫平衣物，把电能转化为内能。", at: [["D", "电熨斗通电后消耗电能产生热量"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "能量的转化方向", content: "判断能量转化遵循“消耗了什么能 → 得到了什么能”：消耗的写在前面，得到的写在后面。" }
  ],
  idea: "对每个事例都问一句“开始消耗了什么能，最后变成了什么能”，特别检查有没有把转化方向写反。",
  options: [
    { key: "A", correct: false, reason: "搓手取暖时双手来回摩擦，消耗了**机械能**，手变暖得到了**内能**，是**机械能转化为内能**，A 项把转化方向说反了。" },
    { key: "B", correct: true, reason: "燃气灶做饭时，燃气燃烧把燃料储存的化学能转化为内能，用来加热食物。" },
    { key: "C", correct: true, reason: "太阳能电池板吸收太阳光产生电能，将太阳能转化为电能。" },
    { key: "D", correct: true, reason: "电熨斗通电后消耗电能产生热量，将电能转化为内能。" }
  ],
  pitfalls: ["判断能量转化最常栽在“方向说反”上（如 A 项把机械能变内能写成了内能变机械能），一定要明确“消耗的在前、生成的在后”。"],
  summary: "能量转化题套用固定句式：“消耗什么能，就由什么能转化；得到什么能，就转化为什么能”。"
},

"14": {
  keys: [
    { q: "甲是定值电阻的数据图像", m: "图甲是过原点的倾斜直线，电压与电流的比值恒为 $1\\,\\Omega$，说明定值电阻阻值不变。", at: [[1, "图甲是过原点的直线，过 $(3\\,\\text{A},3\\,\\text{V})$"], ["C", "电阻是导体本身的一种性质"]] },
    { q: "乙是小灯泡的数据图像", m: "图乙是一条向上弯曲的曲线，不是过原点的直线，说明电流与电压不成正比，因为灯丝电阻随温度升高而增大。", at: [[2, "图乙是一条向上弯曲的曲线"], ["A", "图乙不是过原点的直线"]] },
    { q: "图乙纵轴 1V 处对应横轴电流大于 1A", src: "题图乙", m: "由 $R=\\dfrac{U}{I}$ 可知，分子是 $1\\,\\text{V}$、分母大于 $1\\,\\text{A}$，商一定小于 $1\\,\\Omega$。", at: [[2, "在图乙纵轴 $1\\,\\text{V}$ 处向右找到图线，对应的横轴电流 $I>1\\,\\text{A}$"], ["B", "小灯泡两端电压为 $1\\,\\text{V}$ 时电流 $I>1\\,\\text{A}$"]] },
    { q: "是为了取平均值减小误差", src: "选项 D", m: "只有阻值不变的定值电阻才能取平均值；小灯泡电阻随温度变化，多次测量是为了找变化规律，不能取平均值。", at: [["D", "小灯泡灯丝电阻随温度变化而变化，取平均值没有意义"]] }
  ],
  crux: 2,
  answer: "ABC",
  knowledge: [
    { name: "定值电阻与小灯泡的 U-I 图像", content: "定值电阻阻值不变，其 $U$-$I$ 图像是过原点的直线；小灯泡灯丝电阻随温度升高而增大，其 $U$-$I$ 图像是曲线（在纵轴为 $U$、横轴为 $I$ 的图里向上弯曲）。" },
    { name: "电阻的特性与多次测量的目的", content: "电阻是导体本身的性质，不随电压和电流改变。测**定值电阻**多次测量是为了**求平均值减小误差**；测**小灯泡电阻**多次测量是为了**寻找灯丝电阻随温度变化的规律**。" }
  ],
  idea: "先看清坐标轴：纵轴是电压 $U$，横轴是电流 $I$。图甲直线过 $(3\\,\\text{A},3\\,\\text{V})$，阻值恒为 $1\\,\\Omega$；图乙曲线也过 $(3\\,\\text{A},3\\,\\text{V})$，但在 $U=1\\,\\text{V}$ 处曲线在 $1\\,\\Omega$ 直线的右侧，电流大于 $1\\,\\text{A}$。",
  figures: [{
    svg: figQ14,
    caption: "图甲为 $1\\,\\Omega$ 定值电阻直线；图乙中 $U=1\\,\\text{V}$ 时曲线在 $1\\,\\Omega$ 蓝虚线右侧，$I>1\\,\\text{A}$",
    legend: [
      { color: "#64748b", style: "dashed", label: "两图共同经过的参考点 $(3\\,\\text{A},3\\,\\text{V})$" },
      { color: "#2563eb", style: "dashed", label: "$1\\,\\Omega$ 定值电阻参考线（经过 $(1\\,\\text{A},1\\,\\text{V})$）" },
      { color: "#e11d48", style: "dashed", label: "图乙 $U=1\\,\\text{V}$ 处对应的读点，此时 $I>1\\,\\text{A}$" }
    ]
  }],
  steps: [
    { title: "读图甲算定值电阻", work: ["图甲是过原点的直线，过 $(3\\,\\text{A},3\\,\\text{V})$，定值电阻 $R=\\dfrac{U}{I}=\\dfrac{3\\,\\text{V}}{3\\,\\text{A}}=1\\,\\Omega$，无论电压、电流如何变化，阻值始终不变。"] },
    { title: "读图乙判断小灯泡 $1\\,\\text{V}$ 时的电阻", work: ["图乙是一条向上弯曲的曲线，经过 $(0,0)$ 和 $(3\\,\\text{A},3\\,\\text{V})$。", "在图乙纵轴 $1\\,\\text{V}$ 处向右找到图线，对应的横轴电流 $I>1\\,\\text{A}$（约 $1.6\\,\\text{A}$），由 $R_{\\text{L}}=\\dfrac{U}{I}$ 得 $R_{\\text{L}}<\\dfrac{1\\,\\text{V}}{1\\,\\text{A}}=1\\,\\Omega$。"], why: "小灯泡在 $3\\,\\text{V}$ 时电阻为 $1\\,\\Omega$；在 $1\\,\\text{V}$ 时灯丝温度较低，电阻比 $3\\,\\text{V}$ 时小，因此小于 $1\\,\\Omega$。" }
  ],
  options: [
    { key: "A", correct: true, reason: "图乙不是过原点的直线，说明通过小灯泡的电流与其两端电压不成正比（灯丝电阻随温度升高而增大）。" },
    { key: "B", correct: true, reason: "由图乙可读出，小灯泡两端电压为 $1\\,\\text{V}$ 时电流 $I>1\\,\\text{A}$，由 $R=\\dfrac{U}{I}$ 可知此时电阻小于 $1\\,\\Omega$。" },
    { key: "C", correct: true, reason: "电阻是导体本身的一种性质，只与材料、长度、横截面积和温度有关，定值电阻的阻值不随其两端的电压和通过的电流而改变。" },
    { key: "D", correct: false, reason: "测**定值电阻**多次测量是为了取平均值减小误差；但小灯泡灯丝电阻随温度变化而变化，取平均值没有意义，测小灯泡时多次测量是为了**探究灯丝电阻随温度变化的规律**。" }
  ],
  pitfalls: ["D 项最容易误选：看到“伏安法测电阻多次测量”就习惯性选“取平均值减小误差”，忘了小灯泡每次测出来的本来就是不同温度下的不同阻值，绝对不能平均。"],
  summary: "伏安法对比定值电阻和小灯泡：一看坐标轴读点算 $R=\\dfrac{U}{I}$，二记小灯泡电阻随温度变、不能取平均值。"
},

"15": {
  keys: [
    { q: "油量表由电流表改装", m: "油量表串联在电路中，示数大小就是电路中电流大小。", at: [[2, "电路总电阻变小，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流变大"]] },
    { q: "R′是定值电阻", m: "串联在电路中，当 R 调到 0 时能限制电流，防止电源短路。", at: [["B", "当滑片滑到最下端 a 时，$R$ 接入电路的阻值为 $0\\,\\Omega$"]] },
    { q: "R是滑动变阻器，O点是指针转动的支点", m: "杠杆绕支点 O 转动，左端浮标上升时，右端滑片向下移动。", at: [[1, "浮标上升带动杠杆左端上翘，右端滑片向下方 a 端移动"]] },
    { q: "滑动变阻器下端 a 接电路，上端 b 悬空", src: "题图", m: "接入电路的是滑片到下端 a 之间的电阻丝：滑片下移电阻变小，上移电阻变大。", at: [[1, "滑动变阻器接入电路的是滑片与下端 a 之间的电阻丝"]] }
  ],
  crux: 1,
  answer: "BC",
  knowledge: [
    { name: "滑动变阻器与欧姆定律的动态分析", content: "先看滑动变阻器接入的是滑片哪一侧的电阻丝，再按“油量变化 → 浮标升降 → 滑片移动 → $R$ 变化 → 总电阻变化 → 电流 $I=\\dfrac{U}{R_{\\text{总}}}$ 变化”的顺序一步步推理。" }
  ],
  idea: "先看清题图中变阻器连了哪一头：电池负极连在下端 a，上端 b 悬空，所以接入电路的是滑片下方的电阻丝（图中蓝色）。再按杠杆绕 O 点转动分析加油和用油的过程。",
  figures: [{
    svg: figQ15,
    caption: "油量表原理分析：接入电路的是滑片到下端 a 之间的蓝色电阻丝",
    legend: [
      { color: "#2563eb", style: "solid", label: "滑动变阻器 R 接入电路的电阻丝（滑片至 a 端）" },
      { color: "#e11d48", style: "solid", label: "向油箱加油时，浮标上升带动滑片向下移动" }
    ]
  }],
  steps: [
    { title: "分析加油过程", work: ["向油箱加油时油面上升，浮标上升带动杠杆左端上翘，右端滑片向下方 a 端移动（图中红色箭头）。", "滑动变阻器接入电路的是滑片与下端 a 之间的电阻丝（图中蓝色），滑片向 a 端移动时这段电阻丝变短，$R$ 连入电路的阻值**变小**。"] },
    { title: "分析电流变化与极端情况", work: ["加油时 $R$ 变小，电路总电阻变小，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流变大，油量表示数变大；反之用油时油量减少，浮标下降、滑片上移，$R$ 变大、电流变小。", "油箱空时（油量为 0），浮标降到最低、滑片停在最上端 b，$R$ 达到最大值 $R_{\\max}$，电路仍是闭合的，电流 $I_{\\min}=\\dfrac{U}{R'+R_{\\max}}>0$，并不为零。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "向油箱加油时浮标上升，杠杆带动滑片向 a 端下移，接入电路的电阻丝变短，$R$ 连入电路的阻值**变小**，不是变大。" },
    { key: "B", correct: true, reason: "加油过满时，当滑片滑到最下端 a 时，$R$ 接入电路的阻值为 $0\\,\\Omega$；串联的定值电阻 $R'$ 可以防止电源直接短路烧坏电流表和电源，起到保护电路的作用。" },
    { key: "C", correct: true, reason: "用油过程中油量减少，浮标下降带动滑片向上移向 b 端，$R$ 连入阻值变大，总电阻变大，电路中的电流变小。" },
    { key: "D", correct: false, reason: "油箱无油时滑片在最上端 b，滑动变阻器阻值最大但仍是有限值，电路中仍有最小电流 $I_{\\min}=\\dfrac{U}{R'+R_{\\max}}\\neq0$，所以油量表的零刻度线在原电流表零刻度线的**右侧**，不是原电流表的零刻度线。" }
  ],
  pitfalls: ["D 项最容易误选：油量表读数为 0 不代表电流为 0；只要电路没有断开，哪怕变阻器全接入也还有电流通过。"],
  summary: "油量表题先定变阻器接下端还是上端，再用“油面 → 浮标 → 滑片 → 电阻 → 电流”链条推变化，记牢 $R'$ 用来防短路、油量零刻度电流不为零。"
},

"16": {
  keys: [
    { q: "释放能量的能力强", m: "衡量燃料完全燃烧释放热量本领大小的物理量是热值。", at: [[1, "质量相同时热值越大的燃料，完全燃烧放出的热量越多"]] },
    { q: "发射台底部设置一个大水池", m: "用水来吸收火箭喷出的大量热量且温度不致升得太高，利用的是水的比热容大。", at: [[2, "水的**比热容**较大"]] },
    { q: "发生物态变化时也能吸收大量的热量", m: "水受热汽化也会吸热，进一步帮发射台降温。", at: [[2, "水汽化（蒸发和沸腾）时还要吸收大量热量"]] }
  ],
  crux: 1,
  answer: "热值；比热容",
  knowledge: [
    { name: "热值与比热容的实际应用", content: "**热值**反映燃料燃烧放热的本领（$Q_{\\text{放}}=mq$），火箭、发动机优先选热值大的燃料；**比热容**反映物质吸热升温的难易程度（$Q_{\\text{吸}}=cm\\Delta t$），水的比热容大，常用于冷却、取暖和调节气温。" }
  ],
  idea: "第一空问的是燃料释放能量的能力（填热值），第二空问的是水大量吸热降温的特性（填比热容）。",
  steps: [
    { title: "第一空：判断燃料的特性", work: ["由 $Q_{\\text{放}}=mq$ 可知，质量相同时热值越大的燃料，完全燃烧放出的热量越多，即释放能量的能力强，因此火箭选用**热值**较大的燃料（如液态氢）。"] },
    { title: "第二空：判断水的吸热特性", work: ["由 $Q_{\\text{吸}}=cm\\Delta t$ 可知，水的**比热容**较大，相同质量的水升高相同温度时能吸收更多热量，再加上水汽化（蒸发和沸腾）时还要吸收大量热量，从而有效保护发射台设施。"] }
  ],
  pitfalls: ["不要把两个空写反：热值是针对“燃料燃烧放热”说的，比热容是针对“水吸热降温”说的。"],
  summary: "看到“燃料释放能量强”填热值，看到“用水冷却/供暖/调温”填比热容。"
},

"17": {
  keys: [
    { q: "M是压缩机用的电动机，L是电冰箱内的照明灯泡", m: "结合题图看清两个开关分别控制谁：S₁ 与 M 串联，S₂ 与 L 串联。", at: [[1, "压缩机电动机 M 与开关 S₁ 串联在左侧支路"]] },
    { q: "关上冰箱门后，听见压缩机开始工作", m: "关门后照明灯 L 熄灭（S₂ 断开），压缩机 M 开始工作说明控制 M 的开关 S₁ 闭合。", at: [[1, "关上冰箱门后照明灯熄灭（S₂ 断开），听见压缩机工作说明控制 M 的开关 **S₁** 处于闭合状态"]] },
    { q: "空气中的水蒸气容易进入其中发生", m: "水蒸气是气态，直接结成固态的霜，属于凝华。", at: [[2, "空气中的水蒸气（气态）进入低温冷冻室后遇冷直接变成固态的霜"]] },
    { q: "结成霜", m: "霜是固态小冰晶，不是液态水。", at: [[2, "属于**凝华**现象"]] }
  ],
  crux: 1,
  answer: "S₁；凝华",
  knowledge: [
    { name: "电冰箱的并联电路", content: "电冰箱内压缩机 M 与照明灯 L 互不影响，属于**并联**；温控开关控制压缩机，门控开关控制照明灯。" },
    { name: "凝华", content: "物质由**气态**直接变为**固态**的过程叫凝华，凝华放热。" }
  ],
  idea: "第一空看题图电路：电源右侧引出两条并联支路，哪只开关和 M 串在同一支路，就填哪只开关；第二空看状态变化：水蒸气（气态）直接变成霜（固态）。",
  steps: [
    { title: "第一空：确定控制压缩机的开关", work: ["观察题图：压缩机电动机 M 与开关 S₁ 串联在左侧支路，照明灯泡 L 与开关 S₂ 串联在中间支路，两条支路并联在电源两端。", "关上冰箱门后照明灯熄灭（S₂ 断开），听见压缩机工作说明控制 M 的开关 **S₁** 处于闭合状态。"] },
    { title: "第二空：判断结霜的物态变化", work: ["空气中的水蒸气（气态）进入低温冷冻室后遇冷直接变成固态的霜，没有经过液态水，属于**凝华**现象。"] }
  ],
  pitfalls: ["第二空不要填“凝固”。凝固是从液态水变成固态冰，冷冻室里空气中的水蒸气直接变霜是凝华。"],
  summary: "先从电路图认清各支路开关的控制对象，再由“气态直接变固态”定出凝华。"
},

"18": {
  keys: [
    { q: "电路的电压不变，电流变大", m: "由欧姆定律 $I=\\dfrac{U}{R}$ 可知，电压不变时电流变大，说明电阻一定减小了。", at: [[1, "由欧姆定律 $I=\\dfrac{U}{R}$ 可知，电压 $U$ 不变、电流 $I$ 变大，说明石墨的电阻 $R$ 变小"]] },
    { q: "图丙、丁中保险丝的长度和材料均相同", m: "材料、长度和温度相同时，只比较横截面积：越细的电阻越大。", at: [[2, "两根保险丝材料和长度相同，横截面积越小，电阻越大"]] },
    { q: "图丙中保险丝较粗，图丁中保险丝较细", src: "题图丙、丁", m: "图丁的横截面积更小，因此图丁中保险丝电阻较大。", at: [[2, "图丙中保险丝较粗、图丁中保险丝较细，所以图**丁**中保险丝的电阻较大"]] }
  ],
  crux: 1,
  answer: "减小；丁",
  knowledge: [
    { name: "欧姆定律的应用", content: "由 $I=\\dfrac{U}{R}$ 可知，在电源电压不变的电路中，电流变大说明电路总电阻变小。" },
    { name: "影响电阻大小的因素", content: "导体的材料、长度和温度相同时，**横截面积越小（越细），电阻越大**。" }
  ],
  idea: "第一空不要死背“金属温度越高电阻越大”，题中材料是石墨，直接由“电压不变、电流变大”反推电阻变化；第二空看图丙、丁比粗细。",
  steps: [
    { title: "第一空：判断石墨电阻随温度的变化", work: ["火情出现时温度升高，由欧姆定律 $I=\\dfrac{U}{R}$ 可知，电压 $U$ 不变、电流 $I$ 变大，说明石墨的电阻 $R$ 变小，因此石墨的电阻随温度的升高而**减小**。"] },
    { title: "第二空：比较图丙、丁保险丝的电阻", work: ["两根保险丝材料和长度相同，横截面积越小，电阻越大。", "观察题图丙、丁，图丙中保险丝较粗、图丁中保险丝较细，所以图**丁**中保险丝的电阻较大。"] }
  ],
  pitfalls: ["第一空容易套用金属灯丝的经验误填“增大”。石墨不是金属，题干已经明说“电压不变，电流变大”，严格按欧姆定律推得“减小”。"],
  summary: "判断未知材料电阻如何变，直接用题干给的电流变化和欧姆定律反推；同材料同长度比电阻，越细越大。"
},

"19": {
  keys: [
    { q: "不系安全带时，汽车仪表盘上的指示灯会亮起", m: "安全带未系时，安全带所在支路断开，电流正常流过指示灯。", at: [[1, "系上时接通、解开时断开，起控制电路通断的作用"]] },
    { q: "如果系好安全带接通电路，指示灯就会熄灭", m: "开关闭合反而让指示灯熄灭，说明开关闭合后把指示灯短接了，开关与指示灯必为并联。", at: [[2, "如果安全带开关和指示灯串联，接通开关时指示灯应该亮起而不是熄灭"]] }
  ],
  crux: 2,
  answer: "开关；并联",
  knowledge: [
    { name: "开关的作用与局部短路控制", content: "控制电路通断的元件是**开关**。开关与用电器**串联**时，闭合开关用电器工作；开关与用电器**并联**（干路另串联保护电阻）时，闭合开关会把用电器短接，使其停止工作。" }
  ],
  idea: "先由“接通电路”判断安全带相当于开关；再想一个反常现象：普通开关一闭合灯就亮，本题中接通电路灯反而灭了，说明闭合开关把灯短接了。",
  steps: [
    { title: "第一空：判断元件名称", work: ["安全带系上时接通、解开时断开，起控制电路通断的作用，在电路中相当于**开关**。"] },
    { title: "第二空：判断连接方式", work: ["如果安全带开关和指示灯串联，接通开关时指示灯应该亮起而不是熄灭。", "只有把安全带开关与指示灯**并联**（同时干路串联保护电阻防止电源短路），系好安全带接通开关时，电流才全部走开关这条电阻极小的路径，把指示灯短接，指示灯就熄灭了。"] }
  ],
  pitfalls: ["第二空最容易凭习惯填“串联”。记住“合上开关灯反而灭”是典型的开关并联短接电路。"],
  summary: "闭合开关用电器工作是串联控制，闭合开关用电器熄灭是并联短接控制。"
},

"20": {
  keys: [
    { q: "乙的测温泡外裹有湿纱布", m: "湿纱布上有水分，水在空气中会不断蒸发。", at: [[1, "乙温度计湿纱布上的水在空气中不断蒸发"]] },
    { q: "湿温度计的示数会比干温度计的示数稍低", m: "温度降低说明水蒸发过程吸收了测温泡的热量。", at: [[1, "蒸发属于汽化现象，需要**吸热**（吸收热量）"]] },
    { q: "某一温度下空气相对湿度：空气中水蒸气量与该温度下饱和水蒸气量的比值", m: "当空气中水蒸气达到饱和状态时，分子与分母相等，比值为 1，即 100%。", at: [[2, "空气中水蒸气量已经达到该温度下的饱和水蒸气量"]] },
    { q: "如果发现干、湿温度计示数相同", m: "示数相同说明湿纱布上的水不再蒸发吸热，即空气已经容纳不下更多水蒸气（达到饱和）。", at: [[2, "干、湿温度计示数相同，说明湿纱布上的水不再蒸发吸热"]] }
  ],
  crux: 2,
  answer: "吸热（吸收热量）；100",
  knowledge: [
    { name: "蒸发吸热与空气湿度", content: "液体蒸发（汽化）要**吸收热量**，具有制冷作用。空气越干燥，水蒸发越快，干湿温度计示数差越大；当空气达到饱和水蒸气量时，水不再净蒸发，两表示数相等。" }
  ],
  idea: "第一空直接用蒸发吸热制冷解释湿温度计示数偏低；第二空结合题干资料：两表示数相同意味着水不再蒸发，空气中的水蒸气已经达到饱和最大值。",
  steps: [
    { title: "第一空：解释湿温度计示数较低的原因", work: ["乙温度计湿纱布上的水在空气中不断蒸发，蒸发属于汽化现象，需要**吸热**（吸收热量），使乙测温泡温度降低，所以示数比干温度计甲稍低。"] },
    { title: "第二空：求干、湿温度计示数相同时的相对湿度", work: ["干、湿温度计示数相同，说明湿纱布上的水不再蒸发吸热，即空气中水蒸气量已经达到该温度下的饱和水蒸气量（成为饱和气）。", "由资料②可知，空气相对湿度为 $\\dfrac{\\text{空气中水蒸气量}}{\\text{饱和水蒸气量}}=1=100\\%$，因空后已有百分号，填 **100**。"] }
  ],
  pitfalls: ["第二空容易误以为“两表示数差为 0，所以湿度是 0%”。正好相反：示数差越大说明蒸发越快、空气越干；示数差为 0 说明水蒸不出去、空气最潮湿，相对湿度为 100%。"],
  summary: "干湿温度计温差越大空气越干，温差越小空气越湿，两表示数相等说明空气饱和、相对湿度 100%。"
},

"21": {
  keys: [
    { q: "可充电电池、一个电源指示灯、一个扫地用的电动机和两个开关", m: "一共五个元件：电源、灯泡 L、电动机 M、开关 S₁ 和 S₂，画图时一个都不能少。", at: [[2, "电源、开关 S₁、电源指示灯 L、开关 S₂、电动机 M"]] },
    { q: "开关S₁只控制电源指示灯", m: "S₁ 与指示灯 L 串联在同一条支路上，不影响电动机工作。", at: [[1, "指示灯 L 与开关 S₁ 串联成一条支路"]] },
    { q: "开关S₂只控制电动机", m: "S₂ 与电动机 M 串联在另一条支路上，不影响指示灯工作。", at: [[1, "电动机 M 与开关 S₂ 串联成另一条支路"]] },
    { goal: true, q: "画出该扫地机器人内部的简化电路图", m: "两条支路并联接在电源两端，画进虚线框并标清字母。" }
  ],
  crux: 1,
  answer: "将开关S₁与电源指示灯串联成一条支路，开关S₂与电动机M串联成另一条支路，两条支路并联接在电源两端（详见图解）",
  knowledge: [
    { name: "按开关控制要求设计并联电路", content: "两个用电器各自有独立的开关单独控制、互不影响，说明两个用电器**并联**，每个开关分别与自己控制的用电器**串联**在同一条支路上。" }
  ],
  idea: "先抓住两个“只控制”：S₁ 只控灯、S₂ 只控电动机，说明灯和电动机互不影响，必须画成并联的两条支路。",
  figures: [{
    svg: figQ21,
    caption: "扫地机器人内部简化电路图：指示灯 L 与电动机 M 并联，S₁ 只控 L、S₂ 只控 M"
  }],
  steps: [
    { title: "确定串并联与开关位置", work: ["因为 S₁ 只控制指示灯、S₂ 只控制电动机，两个用电器独立工作、互不影响，所以指示灯 L 与电动机 M 必须**并联**。", "指示灯 L 与开关 S₁ 串联成一条支路，电动机 M 与开关 S₂ 串联成另一条支路。"] },
    { title: "规范绘制电路图", work: ["在虚线框内依次画出五个元件：电源、开关 S₁、电源指示灯 L、开关 S₂、电动机 M。", "将两条支路并联接在电源两端，导线横平竖直，元件不画在拐角处，两条支路分流和汇合的 T 字节点处点上实心黑点。"] }
  ],
  check: "逐项检验四种开关状态：只闭合 S₁ 时仅指示灯 L 亮；只闭合 S₂ 时仅电动机 M 转；两开关都闭合时 L 与 M 同时工作；都断开时都不工作。满足题目所有要求。",
  scoring: ["参考分法：本题 3 分，指示灯与电动机并联得 1 分，S₁ 串联在指示灯支路、S₂ 串联在电动机支路得 1 分，元件符号规范、节点清晰且标出 S₁、S₂、M 得 1 分。"],
  pitfalls: ["不要把 S₁ 画到干路上。如果 S₁ 在干路，断开 S₁ 时电动机也跟着停，就不满足“S₁ 只控制电源指示灯”的要求。"],
  summary: "题目出现“S₁ 只控制甲、S₂ 只控制乙”时，直接画两条独立支路并联，每条支路放一个开关配一个用电器。"
},

"22": {
  keys: [
    { q: "把5kg水从18℃加热至98℃", m: "水的质量 $m_{\\text{水}}=5\\,\\text{kg}$，初温 $t_0=18\\,{}^\\circ\\text{C}$，末温 $t=98\\,{}^\\circ\\text{C}$，升温 $80\\,{}^\\circ\\text{C}$。", at: [[1, "水的质量 $m_{\\text{水}}=5\\,\\text{kg}$，初温 $t_0=18\\,{}^\\circ\\text{C}$，末温 $t=98\\,{}^\\circ\\text{C}$"]] },
    { q: "用掉500g的木炭", m: "木炭质量单位是 g，必须先换算成 kg（$500\\,\\text{g}=0.5\\,\\text{kg}$）再代入热值公式。", at: [[2, "$m_{\\text{炭}}=500\\,\\text{g}=0.5\\,\\text{kg}$"]] },
    { q: "水的比热容为4.2×10³J/(kg·℃)", m: "代入吸热公式 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}(t-t_0)$ 算水吸收的热量。", at: [[1, "比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"]] },
    { q: "木炭的热值为3.36×10⁷J/kg", m: "用换算后的木炭质量乘热值，算木炭完全燃烧放出的热量。", at: [[3, "热值 $q=3.36\\times10^7\\,\\text{J/kg}$"]] },
    { goal: true, q: "水吸收的热量", m: "第（1）问用 $Q_{\\text{吸}}=cm(t-t_0)$ 求水吸热，第（2）问先换算单位再用 $Q_{\\text{放}}=mq$ 求木炭放热。" }
  ],
  crux: 2,
  end: [3, "答：（1）水吸收的热量为 $1.68\\times10^6\\,\\text{J}$；（2）木炭放出的热量为 $1.68\\times10^7\\,\\text{J}$。"],
  answer: "（1）$1.68\\times10^6\\,\\text{J}$；（2）$1.68\\times10^7\\,\\text{J}$",
  knowledge: [
    { name: "物体吸热公式", content: "$Q_{\\text{吸}}=cm(t-t_0)$，$c$ 是比热容，$m$ 是物体质量（单位 kg），$t_0$ 是初温，$t$ 是末温（单位 ℃）。" },
    { name: "燃料完全燃烧放热公式", content: "$Q_{\\text{放}}=mq$，$m$ 是固体或液体燃料质量（单位 kg），$q$ 是燃料热值（单位 J/kg）。" }
  ],
  idea: "两问分别套用吸热公式和燃料放热公式：第（1）问先算温度升高量 $98\\,{}^\\circ\\text{C}-18\\,{}^\\circ\\text{C}=80\\,{}^\\circ\\text{C}$；第（2）问先把 $500\\,\\text{g}$ 换成 $0.5\\,\\text{kg}$ 再相乘。",
  steps: [
    { title: "第（1）问：求水吸收的热量", work: ["已知水的质量 $m_{\\text{水}}=5\\,\\text{kg}$，初温 $t_0=18\\,{}^\\circ\\text{C}$，末温 $t=98\\,{}^\\circ\\text{C}$，比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$。", "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}(t-t_0)=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times5\\,\\text{kg}\\times(98\\,{}^\\circ\\text{C}-18\\,{}^\\circ\\text{C})=1.68\\times10^6\\,\\text{J}$"], why: "水升高的温度是末温减去初温，即 $98\\,{}^\\circ\\text{C}-18\\,{}^\\circ\\text{C}=80\\,{}^\\circ\\text{C}$。" },
    { title: "第（2）问先统一质量单位", work: ["$m_{\\text{炭}}=500\\,\\text{g}=0.5\\,\\text{kg}$"], why: "木炭热值单位为 J/kg，因为 $1\\,\\text{kg}=1000\\,\\text{g}$，必须先把克换算成千克。" },
    { title: "第（2）问：求木炭放出的热量", work: ["木炭的热值 $q=3.36\\times10^7\\,\\text{J/kg}$，假设木炭完全燃烧：", "$Q_{\\text{放}}=m_{\\text{炭}}q=0.5\\,\\text{kg}\\times3.36\\times10^7\\,\\text{J/kg}=1.68\\times10^7\\,\\text{J}$", "答：（1）水吸收的热量为 $1.68\\times10^6\\,\\text{J}$；（2）木炭放出的热量为 $1.68\\times10^7\\,\\text{J}$。"] }
  ],
  check: "算出这次郊外烧水的热效率：$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}=\\dfrac{1.68\\times10^6\\,\\text{J}}{1.68\\times10^7\\,\\text{J}}=10\\%$，水吸收的热量小于木炭放出的热量，敞口烧水大量热量散失到空气中，效率 10% 合理。",
  scoring: ["参考分法：第（1）问 3 分（写出 $Q_{\\text{吸}}=cm(t-t_0)$ 得 1 分，正确代入带单位数据得 1 分，结果 $1.68\\times10^6\\,\\text{J}$ 得 1 分）。", "第（2）问 3 分（换算 $500\\,\\text{g}=0.5\\,\\text{kg}$ 并写出 $Q_{\\text{放}}=mq$ 得 1 分，正确代入带单位数据得 1 分，结果 $1.68\\times10^7\\,\\text{J}$ 得 1 分）。"],
  pitfalls: ["第（2）问忘记把 $500\\,\\text{g}$ 换成 $0.5\\,\\text{kg}$ 就直接乘，结果会大 1000 倍。", "第（1）问直接把末温 $98\\,{}^\\circ\\text{C}$ 当成温度变化量代入，忘了减去初温 $18\\,{}^\\circ\\text{C}$。"],
  summary: "热学计算先扫一眼所有单位（质量用 kg、温度算温差 $\\Delta t=t-t_0$），再写公式、带单位代入、科学记数法写结果。"
},

"23": {
  keys: [
    { q: "R₁ 与 R₂ 并联，A₁ 在干路，A₂ 与 R₂ 串联", src: "题图", m: "两电阻两端电压都等于电源电压；干路电流等于两条支路电流之和。", at: [[1, "$R_1$ 与 $R_2$ 并联，电流表 $\\text{A}_1$ 测干路总电流，电流表 $\\text{A}_2$ 测通过 $R_2$ 的电流"]] },
    { q: "电源电压为18V且保持不变", m: "并联各支路电压相等，所以 $U_1=U_2=U=18\\,\\text{V}$。", at: [[1, "$U_1=U_2=U=18\\,\\text{V}$"]] },
    { q: "电阻R₂为15Ω", m: "知道 $U_2$ 和 $R_2$，用欧姆定律直接求出通过 $R_2$ 的电流（即 $\\text{A}_2$ 示数）。", at: [[2, "电阻 $R_2=15\\,\\Omega$"]] },
    { q: "电流表A₁的示数为1.8A", m: "电流表 $\\text{A}_1$ 测的是干路总电流 $I=1.8\\,\\text{A}$，减去 $I_2$ 就得到通过 $R_1$ 的电流 $I_1$。", at: [[3, "干路总电流 $I=1.8\\,\\text{A}$"]] },
    { goal: true, q: "R₁的阻值", m: "第（1）问先算 $I_2$，第（2）问由 $I_1=I-I_2$ 和 $R_1=\\dfrac{U_1}{I_1}$ 求 $R_1$。" }
  ],
  crux: 3,
  end: [4, "答：（1）电流表 $\\text{A}_2$ 的示数为 $1.2\\,\\text{A}$；（2）$R_1$ 的阻值为 $30\\,\\Omega$。"],
  answer: "（1）$1.2\\,\\text{A}$；（2）$30\\,\\Omega$",
  knowledge: [
    { name: "并联电路的电流与电压特点", content: "并联电路中，各支路两端的电压都等于电源电压（$U_1=U_2=U$）；干路总电流等于各支路电流之和（$I=I_1+I_2$）。" },
    { name: "欧姆定律及其变形", content: "$I=\\dfrac{U}{R}$，求电阻时变形为 $R=\\dfrac{U}{I}$，代入时电压、电流、电阻必须是**同一个电阻**对应的量。" }
  ],
  idea: "先看题图认清电路：闭合 S 后 $R_1$ 与 $R_2$ 并联，电压都是 $18\\,\\text{V}$，$\\text{A}_1$ 测干路电流、$\\text{A}_2$ 测 $R_2$ 支路电流。先算 $I_2$，再用干路电流减 $I_2$ 得 $I_1$，最后算 $R_1$。",
  figures: [{
    svg: figQ23,
    caption: "闭合开关 S 后，$R_1$ 与 $R_2$ 并联，干路电流 $1.8\\,\\text{A}$ 分成 $0.6\\,\\text{A}$ 与 $1.2\\,\\text{A}$ 两路",
    legend: [
      { color: "#e11d48", style: "solid", label: "$R_1$ 支路（$I_1=0.6\\,\\text{A}$，$R_1=30\\,\\Omega$）" },
      { color: "#2563eb", style: "solid", label: "$R_2$ 与 $\\text{A}_2$ 支路（$I_2=1.2\\,\\text{A}$，$R_2=15\\,\\Omega$）" }
    ]
  }],
  steps: [
    { title: "判断电路连接与电压关系", work: ["由题图可知，闭合开关 S 后，$R_1$ 与 $R_2$ 并联，电流表 $\\text{A}_1$ 测干路总电流，电流表 $\\text{A}_2$ 测通过 $R_2$ 的电流。", "根据并联电路电压特点：$U_1=U_2=U=18\\,\\text{V}$。"] },
    { title: "第（1）问：求电流表 $\\text{A}_2$ 的示数", work: ["已知电阻 $R_2=15\\,\\Omega$，由欧姆定律得通过 $R_2$ 的电流：", "$I_2=\\dfrac{U_2}{R_2}=\\dfrac{18\\,\\text{V}}{15\\,\\Omega}=1.2\\,\\text{A}$", "所以电流表 $\\text{A}_2$ 的示数为 $1.2\\,\\text{A}$。"], why: "$\\text{A}_2$ 与 $R_2$ 串联在同一支路，示数就是通过 $R_2$ 的电流 $I_2$。" },
    { title: "第（2）问先求通过 $R_1$ 的电流", work: ["已知干路总电流 $I=1.8\\,\\text{A}$，由并联电路电流特点得：", "$I_1=I-I_2=1.8\\,\\text{A}-1.2\\,\\text{A}=0.6\\,\\text{A}$"] },
    { title: "第（2）问：求 $R_1$ 的阻值", work: ["由欧姆定律变形公式得：", "$R_1=\\dfrac{U_1}{I_1}=\\dfrac{18\\,\\text{V}}{0.6\\,\\text{A}}=30\\,\\Omega$", "答：（1）电流表 $\\text{A}_2$ 的示数为 $1.2\\,\\text{A}$；（2）$R_1$ 的阻值为 $30\\,\\Omega$。"] }
  ],
  check: "并联总电阻 $R_{\\text{总}}=\\dfrac{R_1R_2}{R_1+R_2}=\\dfrac{30\\,\\Omega\\times15\\,\\Omega}{30\\,\\Omega+15\\,\\Omega}=10\\,\\Omega$，干路电流 $I=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{18\\,\\text{V}}{10\\,\\Omega}=1.8\\,\\text{A}$，与 $\\text{A}_1$ 示数完全吻合。",
  scoring: ["参考分法：第（1）问 3 分（写出 $I_2=\\dfrac{U_2}{R_2}$ 得 1 分，正确代入数据得 1 分，算出 $1.2\\,\\text{A}$ 得 1 分）。", "第（2）问 3 分（求出 $I_1=0.6\\,\\text{A}$ 得 1 分，写出 $R_1=\\dfrac{U_1}{I_1}$ 并代入数据得 1 分，算出 $30\\,\\Omega$ 得 1 分）。"],
  pitfalls: ["求 $R_1$ 时误把干路电流 $1.8\\,\\text{A}$ 代进公式，算出 $10\\,\\Omega$（这个 $10\\,\\Omega$ 是整个电路的总电阻，不是 $R_1$ 的阻值）。"],
  summary: "并联电路计算题按“各支路电压同电源 → 已知电阻求支路电流 → 干路减支路求另一支路电流 → 再算未知电阻”四步推进。"
},

"24": {
  keys: [
    { q: "Rp 与 R₀ 串联，电压表并联在 R₀ 两端", src: "题图甲", m: "串联电路电流处处相等，总电压等于两个电阻两端电压之和；电压表示数就是 $U_0$。", at: [[1, "图甲中传感器 $R_{\\text{p}}$ 与报警器 $R_0$ 串联，电压表 V 并联在 $R_0$ 两端"]] },
    { q: "电压表接“−”和“3”接线柱，指针指在 2 处", src: "题图乙", m: "量程为 $0\\sim3\\,\\text{V}$、分度值 $0.1\\,\\text{V}$，读出 $R_0$ 两端电压 $U_0=2\\,\\text{V}$。", at: [[1, "图乙电压表接“−”和“3”接线柱，量程为 $0\\sim3\\,\\text{V}$，分度值 $0.1\\,\\text{V}$，读出 $U_0=2\\,\\text{V}$"]] },
    { q: "R₀是报警器，其阻值恒定为50Ω", m: "知道 $U_0$ 和 $R_0$，立刻用欧姆定律求出串联电路的电流。", at: [[2, "报警器阻值 $R_0=50\\,\\Omega$"]] },
    { q: "电源电压恒为3V", m: "用电源总电压 $3\\,\\text{V}$ 减去 $R_0$ 两端电压 $2\\,\\text{V}$，就得到 $R_{\\text{p}}$ 两端电压 $U_{\\text{p}}$。", at: [[3, "电源总电压 $U=3\\,\\text{V}$"]] },
    { goal: true, q: "Rp的阻值", m: "依次求电路电流 $I$、$R_{\\text{p}}$ 两端电压 $U_{\\text{p}}$，最后由 $R_{\\text{p}}=\\dfrac{U_{\\text{p}}}{I}$ 求阻值。" }
  ],
  crux: 1,
  end: [4, "答：（1）电路中的电流为 $0.04\\,\\text{A}$；（2）$R_{\\text{p}}$ 两端的电压为 $1\\,\\text{V}$；（3）$R_{\\text{p}}$ 的阻值为 $25\\,\\Omega$。"],
  answer: "（1）$0.04\\,\\text{A}$；（2）$1\\,\\text{V}$；（3）$25\\,\\Omega$",
  knowledge: [
    { name: "串联电路的电流与电压特点", content: "串联电路中，各处电流相等（$I=I_1=I_2$）；总电压等于各用电器两端电压之和（$U=U_1+U_2$）。" },
    { name: "电压表读数与欧姆定律", content: "电压表先看接的接线柱定出量程和分度值再读数；串联电路中只要求出任意一个电阻的电流，就知道了整个电路的电流。" }
  ],
  idea: "先从图甲认清串联关系和电压表测量对象（测 $R_0$），再从图乙读出 $U_0=2\\,\\text{V}$；接着按“先算 $I$ → 再减出 $U_{\\text{p}}$ → 最后算 $R_{\\text{p}}$”三步依次求解。",
  figures: [{
    svg: figQ24,
    caption: "闭合开关后，$R_{\\text{p}}$ 与 $R_0$ 串联，电压表测 $R_0$ 两端电压 $2\\,\\text{V}$",
    legend: [
      { color: "#e11d48", style: "solid", label: "传感器 $R_{\\text{p}}$（分得电压 $U_{\\text{p}}=1\\,\\text{V}$，阻值 $25\\,\\Omega$）" },
      { color: "#2563eb", style: "solid", label: "报警器 $R_0$ 与电压表 V（$U_0=2\\,\\text{V}$，$R_0=50\\,\\Omega$）" }
    ]
  }],
  steps: [
    { title: "认电路并读电压表示数", work: ["图甲中传感器 $R_{\\text{p}}$ 与报警器 $R_0$ 串联，电压表 V 并联在 $R_0$ 两端。", "图乙电压表接“−”和“3”接线柱，量程为 $0\\sim3\\,\\text{V}$，分度值 $0.1\\,\\text{V}$，读出 $U_0=2\\,\\text{V}$。"], why: "电源电压只有 3V，也印证电压表一定用 0～3V 小量程，不可能是 10V。" },
    { title: "第（1）问：求电路中的电流", work: ["已知报警器阻值 $R_0=50\\,\\Omega$，由欧姆定律得通过 $R_0$ 的电流：", "$I_0=\\dfrac{U_0}{R_0}=\\dfrac{2\\,\\text{V}}{50\\,\\Omega}=0.04\\,\\text{A}$", "因为串联电路电流处处相等，所以电路中的电流 $I=I_{\\text{p}}=I_0=0.04\\,\\text{A}$。"] },
    { title: "第（2）问：求 $R_{\\text{p}}$ 两端的电压", work: ["已知电源总电压 $U=3\\,\\text{V}$，由串联电路电压特点得：", "$U_{\\text{p}}=U-U_0=3\\,\\text{V}-2\\,\\text{V}=1\\,\\text{V}$"] },
    { title: "第（3）问：求 $R_{\\text{p}}$ 的阻值", work: ["由欧姆定律变形公式得：", "$R_{\\text{p}}=\\dfrac{U_{\\text{p}}}{I}=\\dfrac{1\\,\\text{V}}{0.04\\,\\text{A}}=25\\,\\Omega$", "答：（1）电路中的电流为 $0.04\\,\\text{A}$；（2）$R_{\\text{p}}$ 两端的电压为 $1\\,\\text{V}$；（3）$R_{\\text{p}}$ 的阻值为 $25\\,\\Omega$。"] }
  ],
  check: "算出串联总电阻：$R_{\\text{总}}=R_{\\text{p}}+R_0=25\\,\\Omega+50\\,\\Omega=75\\,\\Omega$，再算电流 $I=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{3\\,\\text{V}}{75\\,\\Omega}=0.04\\,\\text{A}$，结果一致。",
  scoring: ["参考分法：每小问 2 分（共 6 分）。第（1）问正确读出 $2\\,\\text{V}$ 并算出 $0.04\\,\\text{A}$ 得 2 分；第（2）问写出 $U_{\\text{p}}=U-U_0$ 并算出 $1\\,\\text{V}$ 得 2 分；第（3）问写出 $R_{\\text{p}}=\\dfrac{U_{\\text{p}}}{I}$ 并算出 $25\\,\\Omega$ 得 2 分。"],
  pitfalls: ["读图乙时误读成上排大量程的 10V，忘了先看接线柱（接在 3 上）且电源电压只有 3V。", "算电流时误把电源电压 3V 除以 $50\\,\\Omega$，忘了 $50\\,\\Omega$ 只是 $R_0$ 的阻值，要用 $R_0$ 自己的电压 $2\\,\\text{V}$。"],
  summary: "串联电学计算先读表、认准电压表测谁，再用“电压和电阻对应同一个元件”求出电流，其余未知量迎刃而解。"
},

"25": {
  keys: [
    { q: "两套完全相同的装置进行探究", m: "两盏酒精灯火焰相同、烧杯相同，保证在相同加热时间内，水和煤油吸收的热量相等。", at: [[3, "两套加热装置完全相同，选用相同火焰的酒精灯加热，在相同时间内放出的热量相等"]] },
    { q: "温度计的玻璃泡碰到了烧杯底部", src: "题图乙", m: "烧杯底部直接受火焰加热，温度高于液体温度，玻璃泡不能碰杯底或杯壁。", at: [[2, "图乙中温度计的玻璃泡碰到了烧杯（容器）底部"]] },
    { q: "加热相同的时间时，煤油升高的温度高一些", m: "煤油升温高只能说明煤油吸热本领弱（比热容小），不能说明煤油吸收的热量多；吸收热量的多少看加热时间。", at: [[3, "煤油升高的温度比水高，是因为煤油的比热容比水小"]] },
    { q: "选出其中一种供热效果好的液体装入暖手袋", m: "装进暖手袋是让液体放热保暖，撤去热源后降温越慢、保温时间越长的液体供热效果越好。", at: [[4, "在第 10min 时**停止加热（或撤去酒精灯）**"]] }
  ],
  crux: 3,
  answer: "（1）质量；（2）温度计的玻璃泡碰到了烧杯（容器）底部；（3）不正确。选用相同火焰的酒精灯加热水和煤油，在相同时间内，两者吸收的热量相同；（4）停止加热（或撤去酒精灯）；温度下降慢（或相同时间内，温度下降少）",
  knowledge: [
    { name: "探究不同物质吸热能力的实验方法", content: "运用**控制变量法**，必须保证两种液体的**质量**和初温相同（不能选体积相同，因为水和煤油密度不同）；运用**转换法**，用相同加热装置的**加热时间**来反映液体吸收热量的多少。" },
    { name: "温度计的正确使用", content: "测量液体温度时，温度计的玻璃泡应全部浸没在被测液体中，但**不能碰到容器底或容器壁**。" }
  ],
  idea: "围绕“控制变量、规范读数、转换法比较吸热、实际应用选保温液体”四步作答：第（3）问最关键，切记加热时间相同就是吸收热量相同。",
  steps: [
    { title: "第（1）问：确定要控制的物理量", work: ["比较水和煤油的吸热性质，由 $Q_{\\text{吸}}=cm\\Delta t$ 可知，除了初温相等外，还必须控制水和煤油的**质量**相等。"], why: "水和煤油的密度不同，如果只控制体积相等，两者的质量并不相等，无法比较比热容大小。" },
    { title: "第（2）问：找出图乙的装置错误", work: ["对比图甲（煤油）和图乙（水），图乙中温度计的玻璃泡碰到了烧杯（容器）底部，测出的不是水的真实温度，而是受酒精灯火焰直接烤热的烧杯底部温度。"] },
    { title: "第（3）问：评判小明的观点", work: ["小明的判断**不正确**。因为两套加热装置完全相同，选用相同火焰的酒精灯加热，在相同时间内放出的热量相等，所以水和煤油在相同时间内**吸收的热量相同**。", "例如加热 $10\\,\\text{min}$ 时，水从 $5\\,{}^\\circ\\text{C}$ 升至 $25\\,{}^\\circ\\text{C}$（升高 $20\\,{}^\\circ\\text{C}$），煤油从 $5\\,{}^\\circ\\text{C}$ 升至 $45\\,{}^\\circ\\text{C}$（升高 $40\\,{}^\\circ\\text{C}$）；煤油升高的温度比水高，是因为煤油的比热容比水小，不是煤油吸热多。"] },
    { title: "第（4）问：设计放热保暖对比实验", work: ["要选出装入暖手袋供热效果好的液体，应该比较水和煤油降温放热的快慢：在第 10min 时**停止加热（或撤去酒精灯）**，继续每隔相同时间记录温度，选择**温度下降慢（或相同时间内，温度下降少）**的液体（即比热容较大的水）。"], why: "题目括号明确要求“用表格中物理量描述”，表格里只有时间和温度，所以要从温度下降的快慢或多少来表述，不能只写“比热容大”。" }
  ],
  scoring: ["参考分法：第（1）问 1 分；第（2）问 2 分；第（3）问判断 1 分、说明理由 1 分；第（4）问两空各 1 分（共 7 分）。"],
  pitfalls: ["第（1）问常误填“体积”，记住水和煤油密度不同，必须控制**质量**相等。", "第（4）问第二空容易写成“比热容大”，漏看了括号里“用表格中物理量描述”的限制，必须用表格中的“时间”和“温度”来回答。"],
  summary: "比较不同液体吸热能力：控制质量相同、看加热时间比吸热多少、不碰杯底杯壁，审题留心括号里的表述要求。"
},

"26": {
  keys: [
    { q: "在连接电路时", m: "为防止接错线时电路短路烧坏器材，连接电路过程中开关必须始终处于断开状态。", at: [[1, "连接电路时开关必须**断开**"]] },
    { q: "电流表串联在干路中", src: "题图乙", m: "电流从电池正极经开关分两路流过 L₁ 和 L₂，两灯左端汇合后再一起接入电流表正接线柱、从负接线柱回负极，所以电流表测的是干路 C 处电流。", at: [[2, "两灯左端各自用导线连回电流表正接线柱，汇合后一起流过电流表"]] },
    { q: "他们对“各支路中的电流是否一定相等”产生了疑问", m: "表二两支路都是 0.22A 是因为用了两只相同规格的灯泡；要检验普遍规律，必须换用不同规格的灯泡。", at: [[3, "应选择 **②**（两条支路用不同规格的灯泡，再次测量 A、B、C 三处的电流）"]] },
    { q: "只闭合S₂测出L₁中的电流；只闭合S₁测出L₂的电流", m: "在图丙里分别画一次电流方向，会发现两次经过电流表 A 的电流方向正好相反，必然有一次正负接线柱接反。", at: [[4, "两次通过电流表 A 的电流方向正好相反"]] }
  ],
  crux: 4,
  answer: "（1）断开；（2）C；（3）②；（4）不可行，分别闭合S₁和S₂时，电流表的正、负接线柱不同（相反）",
  knowledge: [
    { name: "探究并联电路电流的特点", content: "并联电路中干路电流等于各支路电流之和（$I_C=I_A+I_B$）。为了得出普遍规律、避免“各支路电流相等”的偶然结论，必须换用**不同规格的灯泡**进行多次测量。" },
    { name: "电流表的正负接线柱要求", content: "电流必须始终从电流表的“+”接线柱流入、“−”接线柱流出；若电流反向，指针会向左反偏并可能损坏电表。" }
  ],
  idea: "前两问按常规操作与实物接线路径作答；第（3）问看清表二“A、B 相等”是因为灯泡规格相同；第（4）问把图丙按两种开关状态各画一遍电流方向，答案一目了然。",
  figures: [{
    svg: figQ26,
    caption: "图丙两种开关状态下的电流方向对比（电池左负右正，与原图一致）",
    legend: [
      { color: "#e11d48", style: "solid", label: "只闭合 S₂ 时：测 L₁ 的电流**向上**流过电流表 A" },
      { color: "#2563eb", style: "solid", label: "只闭合 S₁ 时：测 L₂ 的电流**向下**流过电流表 A" }
    ]
  }],
  steps: [
    { title: "第（1）问：连接电路的安全规范", work: ["为了保护电路元件、防止连线过程中出现意外短路，连接电路时开关必须**断开**。"] },
    { title: "第（2）问：判断图乙电流表测哪一处", work: ["从电池右端正极出发顺着图乙导线追踪：导线经开关连到 L₂ 右端并分叉连到 L₁ 右端，两灯左端各自用导线连回电流表正接线柱，汇合后一起流过电流表，再从电流表“−”接线柱连回电池左端负极。", "电流表接在两支路汇合后的干路上，对应图甲中的 **C** 处。"] },
    { title: "第（3）问：选择合适的改进实验方案", work: ["对比表一（$0.22\\,\\text{A}$、$0.24\\,\\text{A}$）和表二（$0.22\\,\\text{A}$、$0.22\\,\\text{A}$），表二两支路电流完全相等是因为选用了相同规格的灯泡。", "要探究各支路电流是否一定相等，应改变两只灯泡的规格差异，所以应选择 **②**（两条支路用不同规格的灯泡，再次测量 A、B、C 三处的电流）。"], why: "①只换电源电压，如果两灯仍同规格，两支路电流依然相等；③互换两只灯泡的位置，两灯规格没有变，无法打破巧合。" },
    { title: "第（4）问：分析图丙方案是否可行", work: ["图丙上方电池左负右正。只闭合 S₂（断开 S₁）时，电流从电池右端正极经 S₂ 到下节点分流：一路向左经 L₂ 回负极，另一路**向上**经过电流表 A 再经 L₁ 回负极（左图红色箭头）。", "只闭合 S₁（断开 S₂）时，电流从正极经 S₁ 到上节点分流：一路向左经 L₁ 回负极，另一路**向下**经过电流表 A 再经 L₂ 回负极（右图蓝色箭头）。", "两次通过电流表 A 的电流方向正好相反，必然有一次导致电流表正、负接线柱接反（指针反偏），因此该方法**不可行**。"] }
  ],
  check: "核对两表数据：表一 $0.22\\,\\text{A}+0.24\\,\\text{A}=0.46\\,\\text{A}$；表二 $0.22\\,\\text{A}+0.22\\,\\text{A}=0.44\\,\\text{A}$，都满足并联电路干路电流等于各支路电流之和。",
  scoring: ["参考分法：第（1）（2）（3）问每空 1 分；第（4）问判断“不可行”得 1 分，说明两次流过电流表的电流方向相反（正负接线柱接反）得 2 分（共 6 分）。"],
  pitfalls: ["第（3）问容易误选 ①（换电源）：换电源只能改变电流大小，若两灯规格还是相同的，两条支路电流仍然相等，解决不了“支路电流是否一定相等”的疑问。"],
  summary: "探究并联电流规律要换不同规格的灯泡；遇到“开关切换测两路电流”的新奇电路，务必先画两次通过电流表的方向看有没有反向。"
},

"27": {
  keys: [
    { q: "要求滑片向右移动时，电压表示数变大", m: "电压表测 R 两端电压；要让 $U_R=IR$ 变大，电流需变大、变阻器接入电阻需变小，滑片右移变短则必须接右下接线柱。", at: [[1, "滑片 P 向右移动时电阻丝要变短，所以必须将定值电阻 $R$ 右端接到滑动变阻器的**右下接线柱**"]] },
    { q: "图甲中电压表“15”已接 R 左端，“−”空着；变阻器 B 已接电源负极", src: "题图甲", m: "只需补连两根导线：R 右端接变阻器右下接线柱，电压表“−”接 R 右端使 V 并联在 R 两端。", at: [[1, "电压表“15”正接线柱已连在定值电阻 $R$ 左端，只需把电压表“−”接线柱连到 $R$ 右端"]] },
    { q: "电流表无示数，移动滑动变阻器的滑片P，电压表示数始终接近电源电压", m: "电流表无示数说明串联电路发生开路；电压表示数接近电源电压说明与电压表并联的电阻 R 开路。", at: [[2, "电流表无示数，说明串联电路某处发生了**开路**（断路）"]] },
    { q: "电流表示数如图乙所示", m: "图乙电流表接“−”和“0.6”，量程 0～0.6A、分度值 0.02A，指针在 0.4 右侧第 4 小格，读数 0.48A。", at: [[3, "图乙电流表接“−”和“0.6”接线柱，量程为 $0\\sim0.6\\,\\text{A}$，分度值 $0.02\\,\\text{A}$"]] },
    { q: "使电压表的示数保持不变", m: "换用不同阻值的定值电阻后，电阻两端电压会改变，必须调节滑动变阻器滑片让电压表示数回到原来的 2.4V。", at: [[3, "每次更换定值电阻后，都应**移动滑动变阻器滑片（或调节滑动变阻器）**"]] },
    { q: "做出了如图丙所示的I-R图象", m: "读出图丙三组坐标 $(5\\,\\Omega,0.48\\,\\text{A})$、$(10\\,\\Omega,0.24\\,\\text{A})$、$(20\\,\\Omega,0.12\\,\\text{A})$，每组 $I\\cdot R$ 乘积都是 $2.4\\,\\text{V}$，说明电流与电阻成反比。", at: [[4, "图丙中三组数据点为 $(5\\,\\Omega,0.48\\,\\text{A})$、$(10\\,\\Omega,0.24\\,\\text{A})$、$(20\\,\\Omega,0.12\\,\\text{A})$"]] }
  ],
  crux: 1,
  answer: "（1）将定值电阻R右端接滑动变阻器右下接线柱，将电压表“−”接线柱接定值电阻R右端（详见图解）；（2）电阻R开路；（3）0.48；移动滑动变阻器滑片（或调节滑动变阻器）；（4）电压不变时，通过导体的电流与导体的电阻成反比",
  knowledge: [
    { name: "探究电流与电阻的关系", content: "采用控制变量法：更换不同阻值的定值电阻后，通过调节滑动变阻器滑片保持定值电阻两端的**电压不变**。结论为：**电压不变时，通过导体的电流与导体的电阻成反比**。" },
    { name: "串联电路的开路故障判断", content: "电流表无示数说明串联电路存在开路；若电压表此时有明显示数且接近电源电压，说明电压表通过其他元件连通了电源两极，故障是**与电压表并联的用电器开路**。" }
  ],
  idea: "按电学大实验的四步顺序逐问攻破：①由滑片右移电压变大定右下接线柱并补齐电压表并联线；②由无电流且电压接近电源电压判 R 开路；③认准 0～0.6A 量程读 0.48A 并明确换电阻后调滑片；④算图丙三组 $IR$ 乘积写反比结论。",
  figures: [{
    svg: figQ27,
    caption: "第（1）问：黑线为图甲已有导线，红线为补连的两根导线，蓝色为接入电路的电阻丝",
    legend: [
      { color: "#e11d48", style: "solid", label: "补连导线：① R 右端接变阻器右下；② 电压表“−”接 R 右端" },
      { color: "#2563eb", style: "solid", label: "变阻器接入电路的电阻丝（滑片 P 右移时变短）" }
    ]
  }],
  steps: [
    { title: "第（1）问：补连实物电路的两根导线", work: ["先看滑动变阻器：上方接线柱 B 已连电源负极，还需按“一上一下”接一个下接线柱。要求滑片 P 向右移动时电压表示数变大，即通过 $R$ 的电流变大、总电阻变小，滑片 P 向右移动时电阻丝要变短，所以必须将定值电阻 $R$ 右端接到滑动变阻器的**右下接线柱**（红线①，此时接入图中的蓝色段）。", "再看电压表：图甲中电压表“15”正接线柱已连在定值电阻 $R$ 左端，只需把电压表“−”接线柱连到 $R$ 右端（红线②），使电压表与 $R$ 并联且电流从正接线柱流入、负接线柱流出。"] },
    { title: "第（2）问：判断电路故障", work: ["闭合开关试触，电流表无示数，说明串联电路某处发生了**开路**（断路）。", "移动滑片时电压表示数始终接近电源电压 $6\\,\\text{V}$，说明从电压表两接线柱到电源正负极之间的导线、电流表、开关、滑动变阻器都是完好的，断点就在电压表并联的定值电阻处，即电阻 $R$ **开路**。"] },
    { title: "第（3）问：读电流表示数并说明换电阻后的操作", work: ["图乙电流表接“−”和“0.6”接线柱，量程为 $0\\sim0.6\\,\\text{A}$，分度值 $0.02\\,\\text{A}$，指针在 $0.4$ 右侧第 4 小格处，示数为 $0.4\\,\\text{A}+4\\times0.02\\,\\text{A}=0.48\\,\\text{A}$，记为 **0.48**。", "探究电流与电阻关系必须控制定值电阻两端电压不变，因此每次更换定值电阻后，都应**移动滑动变阻器滑片（或调节滑动变阻器）**，直到电压表示数回到原来的值。"] },
    { title: "第（4）问：由图丙 $I$-$R$ 图象得出结论", work: ["图丙中三组数据点为 $(5\\,\\Omega,0.48\\,\\text{A})$、$(10\\,\\Omega,0.24\\,\\text{A})$、$(20\\,\\Omega,0.12\\,\\text{A})$。", "计算每组电阻与电流的乘积：$5\\,\\Omega\\times0.48\\,\\text{A}=2.4\\,\\text{V}$，$10\\,\\Omega\\times0.24\\,\\text{A}=2.4\\,\\text{V}$，$20\\,\\Omega\\times0.12\\,\\text{A}=2.4\\,\\text{V}$，乘积恒为 $2.4\\,\\text{V}$。", "因此得出实验结论：**电压不变时，通过导体的电流与导体的电阻成反比**。"] }
  ],
  check: "第（3）问读出的 $0.48\\,\\text{A}$ 正好对应图丙 $R=5\\,\\Omega$ 的起点，$U_R=0.48\\,\\text{A}\\times5\\,\\Omega=2.4\\,\\text{V}$；换用 $20\\,\\Omega$ 电阻时电流 $I=\\dfrac{2.4\\,\\text{V}}{20\\,\\Omega}=0.12\\,\\text{A}$，与图丙完全一致。",
  scoring: ["参考分法：第（1）问两根连线各 1 分（共 2 分）；第（2）问 1 分；第（3）问两空各 1 分（共 2 分）；第（4）问 1 分（漏写“电压不变时”或因果写反扣分），合计 6 分。"],
  pitfalls: ["第（1）问容易只连滑动变阻器而漏连电压表“−”接线柱，动笔前一定要把所有空着的接线柱都查一遍。", "第（4）问不能漏写前提“电压不变时”，也不能把因果说反成“电阻与电流成反比”（电阻是导体本身的性质，电流随电阻变化）。"],
  summary: "探究电流与电阻关系记住四句话：下接线柱看滑片移向、电流零电压满是待测电阻开路、换电阻必调滑片稳电压、结论先说电压不变再说电流与电阻成反比。"
}

} };
})();
