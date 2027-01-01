/* 2024年12月济南市市中区泉景中学九年级上学期12月月考物理真题卷 · 逐题精讲 */
(function () {
const RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", INK = "#1f2937", GRAY = "#64748b", GRID = "#cbd5e1";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const bulb = (cx, cy, r, c) => {
  const R = r || 14, d = R * 0.707, col = c || INK;
  return `<g stroke="${col}" stroke-width="1.8" fill="none"><circle cx="${cx}" cy="${cy}" r="${R}"/><path d="M${(cx - d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx + d).toFixed(1)},${(cy + d).toFixed(1)} M${(cx + d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx - d).toFixed(1)},${(cy + d).toFixed(1)}"/></g>`;
};
const meterCirc = (cx, cy, r, label, c, dash) => {
  const R = r || 15, col = c || INK;
  return `<circle cx="${cx}" cy="${cy}" r="${R}" stroke="${col}" stroke-width="1.8" fill="none"${dash ? ' stroke-dasharray="4 3"' : ""}/>${tx(cx, cy + 5, label, col, 15, "middle")}`;
};
const swOpen = (x, y, len, c) => {
  const L = len || 34, col = c || INK;
  return `<line x1="${x}" y1="${y}" x2="${x + L - 3}" y2="${y - 16}" stroke="${col}" stroke-width="1.9" stroke-linecap="round"/>${dot(x, y, 2.8, col)}${dot(x + L, y, 2.8, col)}`;
};
const swClosed = (x, y, len, c) => {
  const L = len || 34, col = c || INK;
  return `<line x1="${x}" y1="${y}" x2="${x + L}" y2="${y}" stroke="${col}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 2.8, col)}${dot(x + L, y, 2.8, col)}`;
};
const swClosedV = (x, y, len, c) => {
  const L = len || 34, col = c || INK;
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + L}" stroke="${col}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 2.8, col)}${dot(x, y + L, 2.8, col)}`;
};
const batH = (xPlus, xMinus, y, c) => {
  const col = c || INK;
  return `<line x1="${xPlus}" y1="${y - 15}" x2="${xPlus}" y2="${y + 15}" stroke="${col}" stroke-width="1.8"/><line x1="${xMinus}" y1="${y - 8}" x2="${xMinus}" y2="${y + 8}" stroke="${col}" stroke-width="4.2"/>`;
};
const batV = (x, yPlus, yMinus, c) => {
  const col = c || INK;
  return `<line x1="${x - 15}" y1="${yPlus}" x2="${x + 15}" y2="${yPlus}" stroke="${col}" stroke-width="1.8"/><line x1="${x - 8}" y1="${yMinus}" x2="${x + 8}" y2="${yMinus}" stroke="${col}" stroke-width="4.2"/>`;
};

/* 第 5 题：L1 与 L2 串联，电压表测 L1 两端电压 */
const figQ5 = svg(390, 232,
  `<g ${W}><path d="M142,194 H54 V42 H130 M158,42 H324 V130 M324,158 V194 H256 M222,194 H152"/></g>` +
  batH(142, 152, 194, INK) + swClosed(222, 194, 34, INK) +
  bulb(144, 42, 14, INK) + bulb(324, 144, 14, INK) +
  `<path d="M116,194 V102 H204 M236,102 H324" stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  meterCirc(220, 102, 16, "V", RED) + dot(116, 194, 3.4, RED) + dot(324, 102, 3.4, RED) +
  head(54, 118, -90, BLUE, 0.95) + head(236, 42, 0, BLUE, 0.95) + head(324, 176, 90, BLUE, 0.95) + head(188, 194, 180, BLUE, 0.95) +
  tx(144, 20, "L₁", INK, 15, "middle") + tx(352, 149, "L₂", INK, 15, "middle") +
  tx(239, 218, "S", INK, 15, "middle") + tx(133, 176, "+", INK, 14, "middle") + tx(161, 176, "−", INK, 14, "middle") +
  tx(220, 134, "测 L₁ 电压", RED, 13, "middle")
);

/* 第 6 题：C 选项中 L1 与 L2 并联的电流路径（电源右侧长线为正极、左侧短线为负极） */
const figQ6 = svg(410, 250,
  `<g stroke="${GREEN}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M174,214 H222 M256,214 H354 V168 H274 M246,168 H172 V116 M54,116 V214 H164"/></g>` +
  `<path d="M172,116 H132 M104,116 H54" stroke="${BLUE}" stroke-width="2.2" fill="none"/>` +
  `<path d="M172,116 H206 M234,116 H270 V42 H214 M184,42 H54 V116" stroke="${RED}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
  `<path d="M270,116 H298 M326,116 H354 V168" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>` +
  batH(174, 164, 214, INK) + swClosed(222, 214, 34, GREEN) +
  bulb(118, 116, 14, BLUE) + bulb(220, 116, 14, RED) +
  meterCirc(199, 42, 15, "①", RED) + meterCirc(312, 116, 14, "②", GRAY, true) + meterCirc(260, 168, 14, "③", GREEN) +
  dot(54, 116, 3.6, INK) + dot(172, 116, 3.6, INK) + dot(270, 116, 3.4, INK) + dot(354, 168, 3.4, INK) +
  head(310, 214, 0, GREEN, 0.9) + head(210, 168, 180, GREEN, 0.9) + head(54, 168, 90, GREEN, 0.9) +
  head(80, 116, 180, BLUE, 0.9) + head(254, 116, 0, RED, 0.9) + head(130, 42, 180, RED, 0.9) + head(54, 80, 90, RED, 0.9) +
  tx(199, 20, "电流表", RED, 13, "middle") + tx(312, 92, "电压表", GRAY, 13, "middle") +
  tx(260, 198, "电流表", GREEN, 13, "middle") + tx(118, 148, "L₁", BLUE, 15, "middle") +
  tx(220, 148, "L₂", RED, 15, "middle") + tx(239, 238, "S", INK, 15, "middle") +
  tx(154, 198, "−", INK, 14, "middle") + tx(184, 198, "+", INK, 14, "middle")
);

/* 第 7 题：导线一端接正极、另一端接触 D 时 L2 发光 */
const figQ7 = svg(434, 230,
  `<g ${W}><path d="M196,42 H66 V86 M66,120 V174 H150 M182,174 H210 M352,126 V174 H210 M352,98 V42 H208"/></g>` +
  batH(196, 208, 42, INK) + swClosedV(66, 86, 34, INK) +
  bulb(166, 174, 14, INK) + bulb(352, 112, 14, BLUE) +
  `<path d="M188,42 V106 H212 V174" stroke="${RED}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>` +
  `<path d="M212,174 H352 V126 M352,98 V42 H208" stroke="${BLUE}" stroke-width="2.2" fill="none"/>` +
  `<rect x="142" y="150" width="48" height="48" rx="4" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  dot(188, 42, 3.4, RED) + dot(66, 86, 3, INK) + dot(66, 120, 3, INK) + dot(134, 174, 3, INK) + dot(212, 174, 3.6, RED) +
  head(188, 86, 90, BLUE, 0.9) + head(282, 174, 0, BLUE, 0.9) + head(352, 68, -90, BLUE, 0.9) +
  tx(186, 25, "+", INK, 14, "middle") + tx(218, 25, "−", INK, 14, "middle") +
  tx(126, 32, "导线①", INK, 13, "middle") + tx(50, 90, "A", INK, 14, "middle") + tx(84, 108, "S", INK, 14, "middle") +
  tx(50, 126, "B", INK, 14, "middle") + tx(96, 194, "导线②", INK, 13, "middle") +
  tx(134, 162, "C", INK, 14, "middle") + tx(226, 162, "D", RED, 14, "middle") +
  tx(166, 142, "L₁", INK, 15, "middle") + tx(166, 216, "断路位置", RED, 13, "middle") +
  tx(374, 117, "L₂ 亮", BLUE, 14, "start") + tx(272, 108, "完好导线接 D", RED, 13, "middle")
);

/* 第 10 题：烟雾报警器电路分析 */
const figQ10 = svg(390, 224,
  `<g ${W}><path d="M104,64 V34 H322 V74 M322,84 V120 M322,154 V182 H268 M218,182 H164 M136,182 H104 V116"/><rect x="94" y="64" width="20" height="52"/><rect x="218" y="172" width="50" height="20"/></g>` +
  batV(322, 74, 84, INK) + swClosedV(322, 120, 34, INK) + meterCirc(150, 182, 14, "A", INK) +
  `<path d="M196,34 V92 M196,124 V182" stroke="${RED}" stroke-width="2.2" fill="none"/>` +
  meterCirc(196, 108, 16, "V", RED) + dot(196, 34, 3.4, RED) + dot(196, 182, 3.4, RED) +
  `<g stroke="${GRAY}" stroke-width="1.5" fill="none"><line x1="56" y1="74" x2="86" y2="74"/><line x1="56" y1="90" x2="86" y2="90"/><line x1="56" y1="106" x2="86" y2="106"/></g>` +
  head(88, 74, 0, GRAY, 0.7) + head(88, 90, 0, GRAY, 0.7) + head(88, 106, 0, GRAY, 0.7) +
  head(258, 34, 180, BLUE, 0.9) + head(104, 148, 90, BLUE, 0.9) + head(126, 182, 0, BLUE, 0.9) + head(322, 104, -90, BLUE, 0.9) +
  tx(48, 95, "激光", GRAY, 13, "end") + it(124, 95, "R", INK, 16) +
  it(243, 210, 'R<tspan font-size="11" dy="3" font-style="normal">0</tspan>', INK, 16, "middle") +
  tx(220, 113, "测 R 电压", RED, 13) + tx(342, 142, "S", INK, 15) +
  tx(344, 72, "+", INK, 14) + tx(344, 94, "−", INK, 14)
);

/* 第 13 题：U-I 图像读点（a 端、中点、b 端） */
const x13 = (I) => 66 + I * 440, y13 = (U) => 200 - U * 26;
const figQ13 = svg(450, 244,
  `<g ${W}><path d="M66,200 V24 M66,200 H386"/><line x1="${x13(0.2)}" y1="${y13(4)}" x2="${x13(0.6)}" y2="${y13(0)}" stroke-width="2.4"/></g>` +
  head(66, 18, -90, INK) + head(392, 200, 0, INK) +
  `<path d="M66,${y13(4)} H${x13(0.2)} V200" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
  `<path d="M66,${y13(3)} H${x13(0.3)} V200" fill="none" stroke="${GREEN}" stroke-width="1.8" stroke-dasharray="5 4"/>` +
  dot(x13(0.2), y13(4), 4.6, RED) + dot(x13(0.3), y13(3), 4.6, GREEN) + dot(x13(0.6), y13(0), 4.6, BLUE) +
  tx(58, y13(6) + 5, "6", INK, 13, "end") + tx(58, y13(4) + 5, "4", RED, 13, "end") +
  tx(58, y13(3) + 5, "3", GREEN, 13, "end") + tx(58, y13(2) + 5, "2", INK, 13, "end") +
  tx(56, 218, "O", INK, 13, "end") +
  tx(x13(0.2), 220, "0.2", RED, 13, "middle") + tx(x13(0.3), 220, "0.3", GREEN, 13, "middle") +
  tx(x13(0.4), 220, "0.4", INK, 13, "middle") + tx(x13(0.6), 220, "0.6", BLUE, 13, "middle") +
  it(78, 28, 'U<tspan font-style="normal">/V</tspan>', INK, 15) +
  it(396, 224, 'I<tspan font-style="normal">/A</tspan>', INK, 15, "end") +
  tx(x13(0.2) + 10, y13(4) - 8, "A（a 端：0.2A，4V）", RED, 13) +
  tx(x13(0.3) + 10, y13(3) - 6, "中点（0.3A，3V）", GREEN, 13) +
  tx(310, 168, "B（b 端：0.6A，0V）", BLUE, 13)
);

/* 第 15 题：跳线两种工作状态等效电路 */
const figQ15 = svg(450, 222,
  /* 左图：接 1、2（超频） */
  tx(110, 22, "接“1、2”：超频工作", RED, 14, "middle") +
  `<rect x="78" y="34" width="64" height="24" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  tx(110, 51, "电源 3V", INK, 13, "middle") +
  `<path d="M88,58 V172 H134 M186,172 H198 V100 H174 M128,58 V100 H144" stroke="${RED}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
  `<line x1="144" y1="100" x2="174" y2="100" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>` +
  `<path d="M128,100 V132 H138 M168,132 H174" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>` +
  `<rect x="138" y="124" width="30" height="16" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
  `<rect x="134" y="162" width="52" height="20" fill="none" stroke="${RED}" stroke-width="2"/>` +
  dot(144, 100, 3, RED) + dot(174, 100, 3, RED) + dot(174, 132, 2.8, GRAY) +
  tx(144, 92, "1", INK, 12, "middle") + tx(174, 92, "2", INK, 12, "middle") + tx(184, 136, "3", GRAY, 12) +
  it(120, 136, "R", GRAY, 13, "end") + tx(160, 177, "CPU", RED, 13, "middle") +
  tx(110, 206, "U = 3V，I = 3mA", RED, 13, "middle") +
  /* 分隔线 */
  `<line x1="225" y1="16" x2="225" y2="210" fill="none" stroke="${GRID}" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  /* 右图：接 2、3（正常） */
  tx(338, 22, "接“2、3”：正常工作", BLUE, 14, "middle") +
  `<rect x="306" y="34" width="64" height="24" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  tx(338, 51, "电源 3V", INK, 13, "middle") +
  `<path d="M316,58 V172 H362 M414,172 H426 V100 H402 M356,58 V132 H366 M396,132 H402 V100" stroke="${BLUE}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
  `<path d="M356,100 H372" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>` +
  `<rect x="366" y="124" width="30" height="16" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="362" y="162" width="52" height="20" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  dot(372, 100, 2.8, GRAY) + dot(402, 100, 3, BLUE) + dot(402, 132, 3, BLUE) +
  tx(372, 92, "1", GRAY, 12, "middle") + tx(402, 92, "2", INK, 12, "middle") + tx(414, 136, "3", INK, 12) +
  it(348, 136, "R", BLUE, 13, "end") + tx(388, 177, "CPU", BLUE, 13, "middle") +
  tx(338, 206, "R 分 1V，CPU 分 2V", BLUE, 13, "middle")
);

/* 第 20 题：定时炸弹电路（拆除前电流与干路剪断处 a） */
const figQ20 = svg(420, 224,
  `<g ${W}><path d="M104,76 V64 M104,148 V194 H216"/><rect x="94" y="76" width="20" height="72"/></g>` +
  `<path d="M216,144 V112 H242 M270,112 H296 V64 H104 V34 H206 M240,34 H356 V194 H216 V154" stroke="${BLUE}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
  batV(216, 144, 154, INK) + swClosed(206, 34, 34, BLUE) + bulb(256, 112, 14, BLUE) +
  dot(104, 64, 3.6, INK) + dot(216, 194, 3.6, INK) + dot(296, 86, 3.8, RED) + dot(356, 114, 3.4, BLUE) +
  `<path d="M286,78 L306,94 M306,78 L286,94" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>` +
  head(194, 64, 180, BLUE, 0.9) + head(156, 34, 0, BLUE, 0.9) + head(356, 74, 90, BLUE, 0.9) + head(290, 194, 180, BLUE, 0.9) +
  tx(82, 116, "起爆器", INK, 14, "end") + tx(124, 116, "被 S 短路", INK, 13) +
  tx(223, 22, "S（闭合）", BLUE, 13, "middle") +
  tx(312, 86, "a", RED, 15) + tx(372, 118, "b", BLUE, 15) +
  tx(298, 152, "在 a 处剪断", RED, 13, "middle") +
  tx(196, 142, "+", INK, 13, "end") + tx(196, 162, "−", INK, 13, "end")
);

/* 第 21 题：家庭电路作图（旋钮开关控制可调台灯） */
const figQ21 = svg(430, 246,
  `<g ${W}><path d="M26,30 H358 M26,62 H358 M26,94 H358"/><path d="M306,94 V110 M294,110 H318 M298,116 H314 M302,122 H310"/></g>` +
  tx(366, 35, "火线", INK, 15) + tx(366, 67, "零线", INK, 15) + tx(366, 99, "地线", INK, 15) +
  bulb(92, 136, 14, INK) + tx(68, 141, "台灯", INK, 15, "end") +
  `<rect x="138" y="146" width="186" height="78" fill="none" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="6 4"/>` +
  `<g ${W}><path d="M122,194 H164 M191,184 V166 H242 V194 H252 M286,194 H340"/><rect x="164" y="186" width="54" height="16"/></g>` +
  head(191, 185, 90, INK, 0.7) + swOpen(252, 194, 34, INK) + tx(269, 216, "S", INK, 15, "middle") +
  `<path d="M340,194 V30 M122,194 H92 V150 M92,122 V62" stroke="${RED}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>` +
  dot(340, 30, 3.8, RED) + dot(92, 62, 3.8, RED)
);

/* 第 22 题：抽油烟机内部电路原理图 */
const figQ22 = svg(420, 224,
  `<rect x="66" y="22" width="322" height="182" fill="none" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="6 4"/>` +
  `<g stroke="${INK}" stroke-width="5.5" stroke-linecap="butt"><line x1="42" y1="94" x2="68" y2="94"/><line x1="42" y1="126" x2="68" y2="126"/></g>` +
  tx(58, 154, "插头", INK, 14, "end") +
  `<g stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M68,94 H116 V60 H156 M190,60 H246 M276,60 H346 V174 H88 V126 H68 M116,94 V124 H156 M190,124 H246 M274,124 H346"/></g>` +
  swOpen(156, 60, 34, RED) + swOpen(156, 124, 34, RED) +
  meterCirc(261, 60, 15, "M", RED) + bulb(260, 124, 14, RED) +
  dot(116, 94, 3.6, RED) + dot(346, 124, 3.6, RED) +
  tx(173, 84, "S₁", RED, 15, "middle") + tx(173, 148, "S₂", RED, 15, "middle") +
  tx(260, 154, "照明灯", RED, 13, "middle") + tx(261, 38, "风机", RED, 13, "middle")
);

/* 第 24 题：电水壶加热挡与保温挡等效电路 */
const figQ24 = svg(450, 210,
  /* 左：加热挡 */
  tx(108, 22, "加热挡（S₂ 接 1）", RED, 14, "middle") +
  `<path d="M74,158 H32 V56 H58 M76,46 H188 V86 M188,132 V158 H134" stroke="${RED}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
  `<line x1="58" y1="56" x2="76" y2="46" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>` +
  `<path d="M76,72 H108 M152,72 H188" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>` +
  `<rect x="108" y="63" width="44" height="18" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
  `<rect x="179" y="86" width="18" height="46" fill="none" stroke="${RED}" stroke-width="2"/>` +
  swClosed(38, 158, 28, RED) + `<circle cx="78" cy="158" r="3.5" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="130" cy="158" r="3.5" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  dot(76, 46, 2.8, RED) + dot(76, 72, 2.6, GRAY) + dot(58, 56, 2.8, RED) + dot(188, 72, 2.6, GRAY) +
  tx(104, 163, "220V", INK, 13, "middle") + tx(52, 178, "S₁", INK, 13, "middle") + tx(46, 70, "S₂", INK, 13, "middle") +
  tx(76, 38, "1", RED, 12, "middle") + tx(76, 88, "2", GRAY, 12, "middle") +
  it(130, 96, 'R<tspan font-size="10" dy="3" font-style="normal">1</tspan>', GRAY, 13, "middle") +
  it(164, 114, 'R<tspan font-size="10" dy="3" font-style="normal">2</tspan>', RED, 14, "end") +
  tx(108, 198, "仅 R₂ 工作，P = 1210W", RED, 13, "middle") +
  /* 分隔线 */
  `<line x1="225" y1="16" x2="225" y2="198" fill="none" stroke="${GRID}" stroke-width="1.2" stroke-dasharray="5 4"/>` +
  /* 右：保温挡 */
  tx(338, 22, "保温挡（S₂ 接 2）", BLUE, 14, "middle") +
  `<path d="M304,158 H262 V56 H288 M306,72 H338 M382,72 H418 V86 M418,132 V158 H364" stroke="${BLUE}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>` +
  `<line x1="288" y1="56" x2="306" y2="72" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round"/>` +
  `<path d="M306,46 H418 V72" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>` +
  `<rect x="338" y="63" width="44" height="18" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="409" y="86" width="18" height="46" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  swClosed(268, 158, 28, BLUE) + `<circle cx="308" cy="158" r="3.5" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="360" cy="158" r="3.5" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  dot(306, 46, 2.6, GRAY) + dot(306, 72, 2.8, BLUE) + dot(288, 56, 2.8, BLUE) + dot(418, 72, 2.8, BLUE) +
  tx(334, 163, "220V", INK, 13, "middle") + tx(282, 178, "S₁", INK, 13, "middle") + tx(276, 70, "S₂", INK, 13, "middle") +
  tx(306, 38, "1", GRAY, 12, "middle") + tx(306, 88, "2", BLUE, 12, "middle") +
  it(360, 96, 'R<tspan font-size="10" dy="3" font-style="normal">1</tspan>', BLUE, 14, "middle") +
  it(394, 114, 'R<tspan font-size="10" dy="3" font-style="normal">2</tspan>', BLUE, 14, "end") +
  tx(338, 198, "R₁ 与 R₂ 串联，R总 = 1210Ω", BLUE, 13, "middle")
);

/* 第 25(3) 题：水沸腾温度—时间图像 */
const x25 = (t) => 66 + t * 30, y25 = (T) => 204 - (T - 90) * 16;
const pts25 = [[0,90],[1,92],[2,94],[3,96],[4,98],[5,98],[6,98],[7,98],[8,98]];
const figQ25 = svg(420, 248,
  `<g stroke="${GRID}" stroke-width="1">` +
  Array.from({ length: 10 }, (_, i) => `<line x1="${x25(i + 1)}" y1="${y25(100)}" x2="${x25(i + 1)}" y2="${y25(90)}"/>`).join("") +
  Array.from({ length: 10 }, (_, i) => `<line x1="${x25(0)}" y1="${y25(91 + i)}" x2="${x25(10)}" y2="${y25(91 + i)}"/>`).join("") +
  `</g><g ${W}><path d="M66,204 V24 M66,204 H386"/></g>` +
  head(66, 18, -90, INK) + head(392, 204, 0, INK) +
  `<polyline points="${pts25.map(([t, T]) => `${x25(t)},${y25(T)}`).join(" ")}" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>` +
  pts25.map(([t, T]) => dot(x25(t), y25(T), 3.8, RED)).join("") +
  [90, 92, 94, 96, 98, 100].map((v) => tx(58, y25(v) + 5, v, v === 98 ? RED : INK, 13, "end")).join("") +
  [0, 2, 4, 6, 8, 10].map((v) => tx(x25(v), 222, v, INK, 13, "middle")).join("") +
  tx(76, 30, "温度/℃", INK, 14) + tx(396, 240, "时间/min", INK, 14, "end") +
  tx(246, 34, "沸点 98℃（沸腾时温度保持不变）", RED, 13, "middle")
);

/* 实物图共用元件（紧凑清晰，标签位于接线柱上方，绝不压线） */
const meterBox = (x, y, letter, labs) =>
  `<g>` +
  `<rect x="${x}" y="${y}" width="88" height="44" rx="3" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="${x + 6}" y="${y + 5}" width="76" height="32" fill="#fff" stroke="${INK}" stroke-width="1.1"/>` +
  `<path d="M${x + 16},${y + 24} Q${x + 44},${y + 8} ${x + 72},${y + 24}" fill="none" stroke="${INK}" stroke-width="1.3"/>` +
  tx(x + 44, y + 34, letter, INK, 15, "middle") +
  `<rect x="${x}" y="${y + 44}" width="88" height="30" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  [16, 44, 72].map((dx, i) =>
    tx(x + dx, y + 57, labs[i], INK, 11, "middle") +
    `<circle cx="${x + dx}" cy="${y + 66}" r="4.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`
  ).join("") +
  `</g>`;
const bulbBase = (x, y) =>
  `<g>` +
  `<rect x="${x}" y="${y + 20}" width="76" height="22" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="${x + 38}" cy="${y + 12}" r="11" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M${x + 33},${y + 12} Q${x + 38},${y + 5} ${x + 43},${y + 12}" fill="none" stroke="${INK}" stroke-width="1.3"/>` +
  `<rect x="${x + 31}" y="${y + 22}" width="14" height="7" fill="#d1d5db" stroke="${INK}" stroke-width="1.3"/>` +
  dot(x + 12, y + 31, 4.2, INK) + dot(x + 64, y + 31, 4.2, INK) +
  `</g>`;
const swBase = (x, y) =>
  `<g>` +
  `<rect x="${x}" y="${y + 10}" width="72" height="20" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="${x + 14}" y1="${y + 18}" x2="${x + 54}" y2="${y + 2}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
  dot(x + 14, y + 20, 4.2, INK) + dot(x + 58, y + 20, 4.2, INK) +
  `</g>`;
const batBox = (x, y, label) =>
  `<g>` +
  `<rect x="${x}" y="${y}" width="62" height="48" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="${x + 20}" y1="${y}" x2="${x + 20}" y2="${y + 48}" stroke="${INK}" stroke-width="1.1"/>` +
  `<line x1="${x + 42}" y1="${y}" x2="${x + 42}" y2="${y + 48}" stroke="${INK}" stroke-width="1.1"/>` +
  dot(x + 12, y, 4.2, INK) + dot(x + 50, y, 4.2, INK) +
  tx(x + 4, y - 9, "−", INK, 13, "end") + tx(x + 60, y - 9, "+", INK, 13, "start") +
  tx(x + 31, y + 66, label, INK, 13, "middle") +
  `</g>`;
const rheoBox = (x, y, sliderDx) =>
  `<g>` +
  `<rect x="${x + 14}" y="${y + 18}" width="84" height="22" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
  Array.from({ length: 10 }, (_, i) => `<line x1="${x + 22 + i * 7.5}" y1="${y + 18}" x2="${x + 22 + i * 7.5}" y2="${y + 40}" stroke="${INK}" stroke-width="1"/>`).join("") +
  `<rect x="${x + 2}" y="${y + 4}" width="108" height="6" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="${x + sliderDx - 9}" y="${y - 2}" width="18" height="14" rx="2" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>` +
  `<line x1="${x + sliderDx}" y1="${y + 12}" x2="${x + sliderDx}" y2="${y + 18}" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M${x + 10},${y + 40} L${x + 18},${y + 40} L${x + 18},${y + 52} H${x + 6} z M${x + 94},${y + 40} L${x + 102},${y + 40} L${x + 106},${y + 52} H${x + 94} z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/>` +
  dot(x + 6, y + 7, 4.2, INK) + dot(x + 106, y + 7, 4.2, INK) + dot(x + 14, y + 48, 4.2, INK) + dot(x + 98, y + 48, 4.2, INK) +
  `</g>`;

/* 第 26(1) 题：测小灯泡额定电功率实物连线 */
const figQ26 = svg(460, 304,
  meterBox(88, 12, "V", ["−", "3", "15"]) +
  meterBox(272, 12, "A", ["−", "0.6", "3"]) +
  bulbBase(176, 146) + tx(214, 206, "L", INK, 14, "middle") +
  batBox(26, 206, "电源 6V") +
  swBase(244, 240) + tx(280, 288, "S", INK, 14, "middle") +
  rheoBox(332, 152, 56) +
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">` +
  `<path d="M38,206 C34,150 112,164 188,177"/>` +
  `<path d="M104,78 C100,136 144,166 188,177"/>` +
  `<path d="M288,78 C292,130 270,166 240,177"/>` +
  `<path d="M76,206 C106,198 148,262 258,260"/>` +
  `<path d="M302,260 C338,258 346,232 346,200"/>` +
  `</g><g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round">` +
  `<path d="M132,78 C148,118 248,108 240,177"/>` +
  `<path d="M316,78 C320,114 334,132 338,159"/>` +
  `</g>` +
  tx(212, 108, "①", RED, 16, "middle") + tx(344, 122, "②", RED, 16, "middle")
);

/* 第 27(1) 题：伏安法测小灯泡电阻实物连线 */
const figQ27a = svg(460, 304,
  meterBox(166, 12, "V", ["−", "3", "15"]) +
  meterBox(14, 108, "A", ["−", "0.6", "3"]) +
  bulbBase(172, 146) + tx(210, 206, "L", INK, 14, "middle") +
  batBox(82, 224, "电池组 3V") +
  swBase(240, 240) + tx(276, 288, "S", INK, 14, "middle") +
  rheoBox(328, 152, 34) +
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">` +
  `<path d="M94,224 C64,222 26,212 30,174"/>` +
  `<path d="M58,174 C76,204 136,198 184,177"/>` +
  `<path d="M182,78 C148,118 158,158 184,177"/>` +
  `<path d="M210,78 C246,112 246,148 236,177"/>` +
  `<path d="M132,224 C162,216 196,264 254,260"/>` +
  `<path d="M298,260 C356,266 426,246 426,200"/>` +
  `</g><path d="M236,177 C272,174 302,162 334,159" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>` +
  tx(286, 148, "补画导线", RED, 13, "middle")
);

/* 第 27(4) 题：图丙 I-U 图像读点 */
const x27 = (U) => 66 + U * 88, y27 = (I) => 204 - I * 520;
const figQ27b = svg(410, 246,
  `<g stroke="${GRID}" stroke-width="1">` +
  [0.5, 1, 1.5, 2, 2.5, 3].map((u) => `<line x1="${x27(u)}" y1="${y27(0.3)}" x2="${x27(u)}" y2="${y27(0)}"/>`).join("") +
  [0.05, 0.1, 0.15, 0.2, 0.25, 0.3].map((i) => `<line x1="${x27(0)}" y1="${y27(i)}" x2="${x27(3)}" y2="${y27(i)}"/>`).join("") +
  `</g><g ${W}><path d="M66,204 V24 M66,204 H362"/></g>` +
  head(66, 18, -90, INK) + head(368, 204, 0, INK) +
  `<path d="M${x27(0)},${y27(0)} C${x27(0.85)},${y27(0.12)} ${x27(1.75)},${y27(0.215)} ${x27(2.5)},${y27(0.25)} Q${x27(2.75)},${y27(0.2617)} ${x27(3.0)},${y27(0.27)}" fill="none" stroke="${INK}" stroke-width="2.2"/>` +
  `<path d="M66,${y27(0.25)} H${x27(2.5)} V204" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>` +
  dot(x27(2.5), y27(0.25), 4.6, RED) +
  [0.1, 0.2, 0.3].map((v) => tx(58, y27(v) + 5, v, INK, 13, "end")).join("") +
  tx(58, y27(0.25) + 5, "0.25", RED, 13, "end") +
  [0, 1, 2, 3].map((v) => tx(x27(v), 222, v, INK, 13, "middle")).join("") +
  tx(x27(2.5), 222, "2.5", RED, 13, "middle") +
  it(76, 28, 'I<tspan font-style="normal">/A</tspan>', INK, 15) +
  it(378, 224, 'U<tspan font-style="normal">/V</tspan>', INK, 15, "end") +
  tx(x27(2.5) - 10, y27(0.25) - 12, "(2.5V, 0.25A)", RED, 13, "end")
);

/* 第 28(3)② 题：右侧两只并联电阻均放入容器后的等效串联图 */
const figQ28 = svg(440, 210,
  tx(114, 24, "左侧容器：R左 = 5Ω", RED, 14, "middle") +
  tx(316, 24, "右侧容器：R右 = 2.5Ω", BLUE, 14, "middle") +
  `<rect x="58" y="38" width="112" height="114" rx="8" fill="#fef2f2" stroke="none"/>` +
  `<rect x="58" y="38" width="112" height="114" rx="8" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  `<rect x="242" y="38" width="148" height="114" rx="8" fill="#eff6ff" stroke="none"/>` +
  `<rect x="242" y="38" width="148" height="114" rx="8" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  `<g stroke="${INK}" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M18,95 H86 M142,95 H268 M364,95 H422"/></g>` +
  `<rect x="86" y="84" width="56" height="22" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
  `<path d="M268,95 V68 H290 M342,68 H364 V95 M268,95 V122 H290 M342,122 H364 V95" stroke="${BLUE}" stroke-width="2" fill="none" stroke-linejoin="round"/>` +
  `<rect x="290" y="58" width="52" height="20" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  `<rect x="290" y="112" width="52" height="20" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
  dot(268, 95, 3.4, BLUE) + dot(364, 95, 3.4, BLUE) +
  head(48, 95, 0, INK, 0.9) + head(214, 95, 0, INK, 0.9) + head(406, 95, 0, INK, 0.9) +
  it(36, 84, "I", INK, 15, "middle") + it(204, 84, "I", INK, 15, "middle") + it(402, 84, "I", INK, 15, "middle") +
  tx(114, 100, "5Ω", RED, 14, "middle") + tx(316, 73, "5Ω", BLUE, 13, "middle") + tx(316, 127, "5Ω", BLUE, 13, "middle") +
  tx(114, 174, "Q左 = I² × 5Ω × t", RED, 13, "middle") +
  tx(316, 174, "Q右 = I² × 2.5Ω × t", BLUE, 13, "middle") +
  tx(220, 198, "串联总电流 I 与通电时间 t 相同，Q左 > Q右", INK, 13, "middle")
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-quanjing-dec-2024"] = { q: {

"1": {
  keys: [
    { q: "露的形成", src: "选项 A", m: "露是液态小水滴，由空气中气态的水蒸气遇冷变成，是液化。", at: [["A", "空气中的水蒸气遇冷变成液态小水滴，这是液化"]] },
    { q: "霜的形成", src: "选项 B", m: "霜是固态小冰晶，由空气中气态的水蒸气直接遇冷变成，是凝华。", at: [["B", "空气中的水蒸气遇冷直接变成固态小冰晶，这是凝华"]] },
    { q: "雾凇的形成", src: "选项 C", m: "雾凇是固态小冰晶，由水蒸气直接遇冷变成，是凝华。", at: [["C", "空气中的水蒸气遇冷直接变成固态小冰晶，是凝华"]] },
    { q: "蜡炬成灰泪始干", src: "选项 D", m: "蜡烛（石蜡）是非晶体，没有固定熔点。", at: [["D", "石蜡是非晶体"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "六种物态变化", content: "判断物态变化只看前后两种状态：气态变液态是液化，液态变气态是汽化，液态变固态是凝固，固态变液态是熔化，气态直接变固态是凝华，固态直接变气态是升华。" },
    { name: "晶体与非晶体", content: "晶体（如冰、海波、金属）有固定熔点；非晶体（如石蜡、玻璃、松香、沥青）没有固定熔点。" }
  ],
  idea: "逐句先找变化前和变化后的物质状态，再对应物态变化名称，同时区分晶体与非晶体。",
  options: [
    { key: "A", correct: false, reason: "该项说露的形成是汽化。露是空气中的水蒸气遇冷变成液态小水滴，这是液化，不是汽化（阳光照晒后露珠消失才是汽化）。" },
    { key: "B", correct: false, reason: "该项说霜的形成是凝固。霜是空气中的水蒸气遇冷直接变成固态小冰晶，这是凝华，不是液态变固态的凝固。" },
    { key: "C", correct: true, reason: "该项说雾凇的形成是凝华。雾凇是寒冷天气里空气中的水蒸气遇冷直接变成固态小冰晶，是凝华。" },
    { key: "D", correct: false, reason: "该项说蜡炬成灰泪始干是晶体的熔化。“蜡泪”是蜡烛受热由固态变成液态的熔化现象，但石蜡是非晶体，不是晶体。" }
  ],
  pitfalls: ["看到固态的霜就误选凝固。凝固的起点必须是液态，而霜和雾凇都是由气态的水蒸气直接变成的，属于凝华。"],
  summary: "判断物态变化只抓“原来是什么态、后来是什么态”，同时记清石蜡、玻璃属于非晶体。"
},

"2": {
  keys: [
    { q: "与大气摩擦后形成高温“火球”", m: "克服摩擦生热，机械能转化为内能，这是通过做功改变内能。", at: [["idea", "与大气剧烈摩擦生热，是通过做功改变内能"], ["B", "是通过做功改变内能"]] },
    { q: "改变内能的方式", m: "改变物体内能只有做功和热传递两种方式。", at: [["idea", "只需区分每个选项是做功还是热传递"]] },
    { goal: true, q: "与“火球”的形成相同的是", m: "找出同样通过做功改变内能的选项。" }
  ],
  answer: "B",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "①做功：其他形式的能（如机械能）与内能相互转化，常见例子有摩擦生热、钻木取火、压缩气体升温；②热传递：内能从高温物体转移到低温物体，常见例子有加热、冷却、晒太阳。" }
  ],
  idea: "返回舱与大气剧烈摩擦生热，是通过做功改变内能。只需区分每个选项是做功还是热传递，选出属于做功的一项。",
  options: [
    { key: "A", correct: false, reason: "用炉火烧水时，水从温度更高的炉火吸收热量，内能增加，这是通过热传递改变内能。" },
    { key: "B", correct: true, reason: "从滑梯上下滑时，臀部与滑梯表面摩擦，克服摩擦做功，机械能转化为内能，使臀部发热，是通过做功改变内能，与“火球”的形成方式相同。" },
    { key: "C", correct: false, reason: "热鸡蛋放在冷水中，热鸡蛋向冷水放出热量，内能减小，这是通过热传递改变内能。" },
    { key: "D", correct: false, reason: "冬日晒被子时，被子吸收太阳的热量，内能增加，这是通过热传递改变内能。" }
  ],
  pitfalls: ["区分做功和热传递的关键是看能量的变化：有摩擦、压缩、敲打等过程并发生能量转化的是做功，单纯靠温差吸热或放热的是热传递。"],
  summary: "改变内能看本质：能量转化是做功，温度差引起能量转移是热传递。"
},

"3": {
  keys: [
    { q: "通过二者的电流不一样", src: "选项 A", m: "电暖气与相连导线串联，通过电暖气和导线的电流处处相等。", at: [["A", "电暖气与相连导线是串联的，通过二者的电流相等"]] },
    { q: "提高雪的熔点", src: "选项 B", m: "撒盐是杂质影响熔点，实际是降低冰和雪的熔点。", at: [["B", "撒盐是为了降低雪的熔点"]] },
    { q: "其热值就会越大", src: "选项 C", m: "热值是燃料本身的特性，只与燃料种类有关。", at: [["C", "热值是燃料本身的特性，只与燃料的种类有关"]] },
    { q: "水的比热容大", src: "选项 D", m: "质量相同、降低相同温度时，比热容大的水放出热量更多。", at: [["D", "水的比热容较大"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "焦耳定律", content: "$Q=I^2Rt$（$Q$ 是电流产生的热量，$I$ 是电流，$R$ 是电阻，$t$ 是通电时间）。串联电路中电流和通电时间相同，电阻越大的部分产生热量越多。" },
    { name: "热值与比热容的特性", content: "热值只与燃料种类有关，与质量和燃烧是否充分无关；比热容大的物质在质量和降低温度相同时放出的热量更多。" }
  ],
  idea: "逐项核对四个生活现象背后的物理规律：串联发热看电阻，撒盐看熔点升降，热值看是否受燃烧影响，供暖看水的比热容。",
  options: [
    { key: "A", correct: false, reason: "该项认为电暖气比导线热是因为电流不一样。实际上电暖气与相连导线是串联的，通过二者的电流相等、通电时间也相同；由 $Q=I^2Rt$ 可知，电暖气发热丝的电阻远大于铜导线的电阻，所以电暖气产生的热量多得多。" },
    { key: "B", correct: false, reason: "该项说路面撒盐是为了提高雪的熔点。实际上撒盐是为了降低雪的熔点，使积雪在低于 $0\\,^\\circ\\text{C}$ 的气温下也能熔化，防止路面结冰打滑。" },
    { key: "C", correct: false, reason: "该项说燃料燃烧越充分热值越大。热值是燃料本身的特性，只与燃料的种类有关，与是否充分燃烧无关；燃烧更充分只会放出更多热量，不会增大热值。" },
    { key: "D", correct: true, reason: "该项说暖气片用水取暖是因为水的比热容大。水的比热容较大，由 $Q_{\\text{放}}=cm\\Delta t$ 可知，相同质量的水和其他液体降低相同的温度时，水放出的热量更多，取暖效果更好。" }
  ],
  pitfalls: ["常把“放出热量多”和“热值大”混为一谈。同一种燃料不管烧得充分与否、质量多少，热值都不变。"],
  summary: "热值和比热容都是物质本身的特性；串联电路发热量悬殊，原因在电阻大小不同，不在电流不同。"
},

"4": {
  keys: [
    { q: "玻璃棒带负电", src: "选项 A", m: "课本规定：丝绸摩擦过的玻璃棒带正电，毛皮摩擦过的橡胶棒带负电。", at: [["A", "丝绸摩擦过的玻璃棒失去电子，带正电"]] },
    { q: "产生了新的电子", src: "选项 B", m: "摩擦起电不会凭空产生电荷，只是电子从一个物体转移到另一个物体。", at: [["B", "摩擦起电的实质是电子的转移"]] },
    { q: "吸引了轻质泡沫小球", src: "选项 C", m: "相互吸引有两种可能：异种电荷相吸，或者带电体吸引不带电的轻小物体。", at: [["C", "泡沫小球可能带正电，也可能不带电"]] },
    { q: "有时会被“电”一下", src: "选项 D", m: "冬季干燥，人体与衣物摩擦容易带静电，碰门把手时发生静电放电。", at: [["D", "接触金属门把手时发生静电放电"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "两种电荷与摩擦起电的实质", content: "规定丝绸摩擦过的玻璃棒带正电，毛皮摩擦过的橡胶棒带负电。摩擦起电并没有创造电荷，实质是电子在不同物体之间的转移。" },
    { name: "带电体的性质与电荷间相互作用", content: "同种电荷相互排斥，异种电荷相互吸引；带电体还能吸引不带电的轻小物体。" }
  ],
  idea: "记住“丝玻正、毛橡负”、摩擦起电是电子转移，以及“相吸不一定带异种电荷”这三条规则，逐项核对。",
  options: [
    { key: "A", correct: false, reason: "该项说丝绸与玻璃棒摩擦后玻璃棒带负电。实际上丝绸摩擦过的玻璃棒失去电子，带正电，丝绸得到电子带负电。" },
    { key: "B", correct: false, reason: "该项说摩擦起电产生了新的电子。摩擦起电的实质是电子的转移，并没有产生新的电子。" },
    { key: "C", correct: false, reason: "该项说被毛皮摩擦过的橡胶棒（带负电）吸引的轻质泡沫小球一定带正电。带电体不仅能吸引带异种电荷的物体，还能吸引不带电的轻小物体，所以泡沫小球可能带正电，也可能不带电。" },
    { key: "D", correct: true, reason: "该项说冬季摸门把手被“电”一下属于静电现象。冬季空气干燥，人体与衣物摩擦容易积累静电，接触金属门把手时发生静电放电，让人感到被“电”了一下。" }
  ],
  pitfalls: ["看到“吸引”就断定两个物体带异种电荷。只有“相互排斥”才能确定两物体一定带同种电荷；“相互吸引”时轻小物体可能不带电。"],
  summary: "判断带电情况：排斥必带同种电，吸引可能是异种电也可能有一个不带电。"
},

"5": {
  keys: [
    { q: "两只不同的灯泡", m: "两只灯泡规格不同，电阻一般不相等，串联分得的电压也不相等。", at: [[3, "两只灯泡规格不同，电阻不相等"], ["D", "两只灯泡规格不同，电阻一般不相等"]] },
    { q: "如图是其电路图", m: "画电路电流路径看串并联，再用“去表法”看电压表并在哪只灯两端。", at: [[1, "电流从电源正极（左侧长线）出发"], [2, "电压表左端接在电源正极与灯"]] },
    { q: "S闭合之后", m: "开关闭合后电路构成通路，串联电路电流处处相等。", at: [[1, "两只灯泡是串联的"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "串联电路的电流与电压特点", content: "电流只有一条路径的电路叫串联电路。串联电路中电流处处相等（$I=I_1=I_2$），总电压等于各用电器两端电压之和（$U=U_1+U_2$）。" },
    { name: "电压表测量对象的判断", content: "电压表电阻很大，分析连接方式时先把它当作断路去掉；再看电压表的两个接线端直接并联在哪个用电器两端（不含电源的那一侧），它就测哪个用电器的电压。" }
  ],
  idea: "先把电压表当作断路去掉，顺着电流看两只灯泡是串联还是并联；再看电压表两根引线夹住了哪只灯泡。",
  figures: [{
    svg: figQ5,
    caption: "去掉电压表后电流只有一条路径，L₁ 与 L₂ 串联；电压表并联在 L₁ 两端",
    legend: [
      { color: "#e11d48", style: "solid", label: "电压表 V 支路（并联在 L₁ 两端）" },
      { color: "#2563eb", style: "solid", label: "串联电流方向（经 L₁ 和 L₂ 的唯一回路）" }
    ]
  }],
  steps: [
    { title: "判断两灯连接方式", work: ["把电压表当作断路去掉，闭合开关 S 后，电流从电源正极（左侧长线）出发，依次经过 $\\text{L}_1$、$\\text{L}_2$ 和开关 S 回到电源负极，只有一条路径，所以两只灯泡是串联的。"], why: "串联电路中电流处处相等，因此通过 $\\text{L}_1$ 和 $\\text{L}_2$ 的电流相等。" },
    { title: "判断电压表测哪只灯", work: ["看电压表的两个接点：电压表左端接在电源正极与灯 $\\text{L}_1$ 左侧之间，右端接在灯 $\\text{L}_1$ 与灯 $\\text{L}_2$ 之间。", "从电压表左端沿上方路径走到右端，中间只经过灯 $\\text{L}_1$（没有电源），所以电压表测的是灯 $\\text{L}_1$ 两端的电压。"], why: "电压表下方路径经过电源、开关和 $\\text{L}_2$，判断测量对象时要看只包含用电器、不包含电源的那一侧。" },
    { title: "比较两灯电压", work: ["两只灯泡规格不同，电阻不相等，串联时电流 $I$ 相等，由 $U=IR$ 可知两只灯泡两端的电压不相等。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "该项说电压表测的是 $\\text{L}_2$ 的电压。电压表两端并联在 $\\text{L}_1$ 的两侧，测的是 $\\text{L}_1$ 两端的电压。" },
    { key: "B", correct: true, reason: "该项说通过两只灯泡的电流一样。$\\text{L}_1$ 与 $\\text{L}_2$ 串联，串联电路中电流处处相等。" },
    { key: "C", correct: false, reason: "该项说通过 $\\text{L}_1$ 的电流比 $\\text{L}_2$ 大。串联电路电流处处相等，不会因为靠近电源正极电流就更大。" },
    { key: "D", correct: false, reason: "该项说两只灯泡两端的电压一样。两只灯泡规格不同，电阻一般不相等，电流相同时由 $U=IR$ 可知两灯电压不一样。" }
  ],
  pitfalls: ["电压表画在灯 $\\text{L}_2$ 左上方，容易误以为电压表测 $\\text{L}_2$ 的电压。顺着导线找两个接点，夹住谁就测谁，这里夹住的是 $\\text{L}_1$。"],
  summary: "识别含电压表的电路分两步：先“去表”定串并联，再找电压表接点看电压表夹住哪个用电器。"
},

"6": {
  keys: [
    { q: "①、②、③是三块电表", m: "判断电路时，电流表当导线处理，电压表当断路去掉。", at: [[1, "电流表电阻极小相当于导线，电压表电阻极大相当于断路"]] },
    { q: "灯L₁与L₂发光", m: "两只灯泡都要有电流通过，不能出现电源短路或灯泡被短路的情况。", at: [[2, "电源被短路，两灯都不发光"], [3, "灯 $\\text{L}_2$ 两端被短路，不发光"], [4, "两只灯泡并联且都发光"]] }
  ],
  crux: 4,
  answer: "C",
  knowledge: [
    { name: "电流表与电压表的等效处理", content: "分析电路连接时，电流表内阻很小相当于一根导线（串联在电路中）；电压表内阻很大相当于断路（并联在电路中）。" }
  ],
  idea: "把四个选项里电表的种类逐个代入原图：电流表换成导线，电压表直接擦掉，从电源正极出发画电流路径，看两灯能不能都发光以及是串联还是并联。",
  figures: [{
    svg: figQ6,
    caption: "选项 C 中①、③为电流表，②为电压表（相当于断路），L₁ 与 L₂ 并联",
    legend: [
      { color: "#16a34a", style: "solid", label: "干路电流（经开关 S 与电流表③）" },
      { color: "#2563eb", style: "solid", label: "支路 1 电流（经 L₁）" },
      { color: "#e11d48", style: "solid", label: "支路 2 电流（经电流表①与 L₂）" },
      { color: "#64748b", style: "dashed", label: "电压表②（相当于断路）" }
    ]
  }],
  steps: [
    { title: "明确代换方法", work: ["电流表电阻极小相当于导线，电压表电阻极大相当于断路。原图下方电源右侧长线是正极、左侧短线是负极，分别按四个选项把①、②、③替换后再从正极出发追踪电流。"] },
    { title: "检验选项 A", work: ["①、②换成导线，③去掉。电流从电源正极（右侧长线）出发，经开关 S → 右侧导线 → ② → ① → 左侧导线直接回到负极，电源被短路，两灯都不发光。"] },
    { title: "检验选项 B", work: ["②、③换成导线，①去掉。电流从电源正极经开关 S 到达右侧导线后，经导线②、③直接接到 $\\text{L}_2$ 的左右两端，灯 $\\text{L}_2$ 两端被短路，不发光（只有 $\\text{L}_1$ 发光）。"] },
    { title: "检验选项 C", work: ["①、③换成导线，②去掉。电流从电源正极经开关 S、右侧导线和电流表③到达 $\\text{L}_1$ 与 $\\text{L}_2$ 之间的节点分成两路：蓝线一路向左经过 $\\text{L}_1$；红线一路向右经过 $\\text{L}_2$，再向上向左经过电流表①回到左中节点。", "两路电流在左中节点汇合，共同沿左侧导线回到电源负极，两只灯泡并联且都发光。"], why: "此时电流表③测干路总电流，电流表①测 $\\text{L}_2$ 支路电流，电压表②测电源电压。" },
    { title: "检验选项 D", work: ["①、③去掉，②换成导线。电流从电源正极依次经过开关 S、②、$\\text{L}_2$、$\\text{L}_1$ 和左侧导线回到负极，只有一条路，两灯是串联的，不是并联。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "若①、②是电流表，导线②与①直接把电源正负极接通，造成电源短路，两灯都不会发光，不是串联。" },
    { key: "B", correct: false, reason: "若②、③是电流表，灯 $\\text{L}_2$ 的两端分别经③和②接在右侧同一根导线上，灯 $\\text{L}_2$ 被短路不发光，不是两灯串联发光。" },
    { key: "C", correct: true, reason: "若①、③是电流表、②是电压表，电流经③后分两路分别通过 $\\text{L}_1$ 和 $\\text{L}_2$（及①），在左中节点汇合回负极，两灯并联且都发光。" },
    { key: "D", correct: false, reason: "若①、③是电压表、②是电流表，电流依次流过 $\\text{L}_2$ 和 $\\text{L}_1$，两灯是串联，选项说成并联是错的。" }
  ],
  pitfalls: ["选项 D 确实能让两灯都发光，但此时两灯是串联而不是并联，审题时别只看“能发光”而漏看后面的“串联/并联”。"],
  summary: "电表填表题一律用“去表法”：电流表改导线、电压表擦掉，画电流路径即可一眼分清串并联与短路。"
},

"7": {
  keys: [
    { q: "灯L₁、L₂均不亮", m: "两灯串联，都不亮说明电路中发生了断路。", at: [[1, "两灯串联且均不亮，说明电路某处断路"]] },
    { q: "一端固定在电源的正极", m: "把导线另一端接到某个接线柱，相当于把电源正极到该接线柱之间全部跨接（短路）掉。", at: [[1, "把电源正极直接连到被接触的接线柱"]] },
    { q: "只有与D接触时小灯泡L₂才发光", m: "接 C 时灯仍不亮，说明断路在 C 到负极之间；接 D 时 L₂ 亮了，说明 D 到负极完好，断路就在 C、D 之间。", at: [[2, "接 A、B、C 时 $\\text{L}_2$ 都不亮"], [3, "接触 D 时 $\\text{L}_2$ 立即发光"]] },
    { q: "只有一处断路", m: "确定 C、D 之间断路后，其他地方一定完好。", at: [[3, "唯一的一处断路一定在 C、D 之间"]] }
  ],
  crux: 3,
  answer: "D",
  knowledge: [
    { name: "用导线排查串联电路断路", content: "把一根完好的导线一端接电源正极，另一端沿回路依次试触各接线柱：试触到某一点前灯泡都不亮、刚越过某个元件灯就亮了，说明断路就在刚越过的那个元件上。" }
  ],
  idea: "先看原图连接顺序：电源正极（左侧）→ 导线① → A → 开关 → B → 导线② → C → 灯 $\\text{L}_1$ → D → 灯 $\\text{L}_2$ → 电源负极。再看导线接到哪一点时灯突然亮了。",
  figures: [{
    svg: figQ7,
    caption: "完好导线把电源正极直接连到 D 时，电流经 D 和 L₂ 回到负极，说明断路在 C、D 间的 L₁",
    legend: [
      { color: "#e11d48", style: "solid", label: "从电源正极接到 D 的完好导线" },
      { color: "#e11d48", style: "dashed", label: "断路位置（灯泡 L₁）" },
      { color: "#2563eb", style: "solid", label: "接触 D 后形成的通路电流（L₂ 发光）" }
    ]
  }],
  steps: [
    { title: "理清原图元件顺序", work: ["题图中从电源正极（上方电池左端）出发，依次经过导线①、开关（A 到 B）、导线②、灯 $\\text{L}_1$（C 到 D）、灯 $\\text{L}_2$ 回到电源负极。两灯串联且均不亮，说明电路某处断路。", "用完好导线一端接正极，另一端试触某接线柱，相当于把电源正极直接连到被接触的接线柱，绕开前面的部分。"] },
    { title: "分析接 A、B、C 都不亮", work: ["接 A、B、C 时 $\\text{L}_2$ 都不亮，说明即使把导线①、开关、导线②全部绕开，从 C 经 $\\text{L}_1$、$\\text{L}_2$ 到电源负极之间仍然有断路。"], why: "如果断路在导线①、开关或导线②上，导线接到 C 之后就能绕过断路，两灯早就亮了。" },
    { title: "分析接 D 时 L₂ 发光", work: ["接触 D 时 $\\text{L}_2$ 立即发光，说明从 D 经过 $\\text{L}_2$ 到电源负极这一段电路是完好的。", "接 C 不亮、接 D 亮，因此唯一的一处断路一定在 C、D 之间，即灯泡 $\\text{L}_1$ 断路。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "若是导线①断路，完好导线接触 A 时就已绕过导线①，$\\text{L}_1$ 和 $\\text{L}_2$ 都会亮，与“只有接触 D 才亮”不符。" },
    { key: "B", correct: false, reason: "若是开关断路，完好导线接触 B 时就已绕过开关，$\\text{L}_1$ 和 $\\text{L}_2$ 都会亮。" },
    { key: "C", correct: false, reason: "若是导线②断路，完好导线接触 C 时就已绕过导线②，$\\text{L}_1$ 和 $\\text{L}_2$ 都会亮。" },
    { key: "D", correct: true, reason: "若是灯泡 $\\text{L}_1$ 断路，接触 A、B、C 时电流仍被 $\\text{L}_1$ 阻断，直到接触 D 绕过 $\\text{L}_1$ 后，电流才能经 $\\text{L}_2$ 回到负极使 $\\text{L}_2$ 发光。" }
  ],
  pitfalls: ["注意导线一端固定在电源正极，接触 C 是跨过了 C 之前的元件，并没有跨过 $\\text{L}_1$；跨过 $\\text{L}_1$ 必须接触到 $\\text{L}_1$ 后面的 D。"],
  summary: "导线从正极往后逐点试触：前面不亮、刚过某元件就亮，断路就在刚跨过的那个元件上。"
},

"8": {
  keys: [
    { q: "上面那个孔可有可无", src: "选项 A", m: "三孔插座上孔接地线，金属外壳用电器必须接地防触电。", at: [["A", "三孔插座上面那个孔接地线"]] },
    { q: "两种情况都会触电", src: "选项 B", m: "看图乙中人体是否与电源构成闭合回路：左图单线触电，右图双线触电。", at: [["B", "左边人站在大地上摸火线"]] },
    { q: "开关要接到零线", src: "选项 C", m: "为了断开开关时灯泡不带电，开关必须接在火线上。", at: [["C", "控制灯泡的开关必须接在火线与灯泡之间"]] },
    { q: "使用测电笔相当于把人体接入电路是非常危险的", src: "选项 D", m: "图丁手接触笔尾金属体，测电笔内有高阻值电阻限制电流，是安全正确的握法。", at: [["D", "测电笔内部串联有阻值很大的高值电阻"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "触电类型与安全用电原则", content: "人体同时接触火线和大地（单线触电）或同时接触火线和零线（双线触电）都会构成回路而触电；金属外壳用电器需用三孔插座接地；开关应接在火线上。" },
    { name: "测电笔的使用", content: "手必须接触笔尾金属体（绝不能碰笔尖金属体）；测电笔内串联有高阻值电阻，通过人体的电流极微弱，不会造成危险。" }
  ],
  idea: "逐幅看清甲、乙、丙、丁四张图画的是什么做法，对照安全用电常识判断对错。",
  options: [
    { key: "A", correct: false, reason: "该项说空调接三孔插座时上孔可有可无。三孔插座上面那个孔接地线，空调有金属外壳，接地线能在外壳意外漏电时把电流导入大地，防止触电，绝不是可有可无。" },
    { key: "B", correct: true, reason: "该项说图乙两种情况都会触电。图乙左边人站在大地上摸火线，火线、人体、大地构成回路，发生单线触电；右边人站在绝缘凳上但一手摸火线、一手摸零线，火线、人体、零线构成回路，发生双线触电，两种情况都会触电。" },
    { key: "C", correct: false, reason: "该项说开关要接到零线上。实际上控制灯泡的开关必须接在火线与灯泡之间，这样断开开关后灯泡就不带火线电压，更换灯泡才安全。" },
    { key: "D", correct: false, reason: "该项说图丁握测电笔非常危险。图丁中手接触笔尾金属体、没有碰笔尖，握法正确；测电笔内部串联有阻值很大的高值电阻，使通过人体的电流极小，不会发生触电危险。" }
  ],
  pitfalls: ["看到图乙右边的人站在木凳上就以为不会触电。木凳只能隔绝大地，但双手同时抓住火线和零线，电流仍会从一只手经人体流到另一只手，依然触电。"],
  summary: "判断是否触电看“电流能不能经过人体构成回路”；记牢“开关接火线、外壳接地线、测电笔碰笔尾”。"
},

"9": {
  keys: [
    { q: "主要利用电流热效应工作", m: "电流热效应是指电流通过导体时电能转化为内能，选出主要用来发热的用电器。", at: [["A", "主要将电能转化为内能，利用的是电流的热效应"]] },
    { q: "迷你电冰箱", src: "选项 B", m: "靠压缩机里的电动机运转制冷，不是靠电热丝发热。", at: [["B", "主要靠压缩机里的电动机工作"]] },
    { q: "扫地机器人", src: "选项 C", m: "靠电动机带动滚刷、车轮和风机工作。", at: [["C", "主要靠电动机驱动行走和吸尘"]] },
    { q: "笔记本电脑", src: "选项 D", m: "发热只是副产品，主要功能是处理信息、显示画面和发声。", at: [["D", "主要将电能转化为光能、声能等"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "电流的热效应", content: "电流通过导体时电能转化为内能的现象叫电流的热效应。主要用来加热、取暖的电器（如电煮锅、电饭锅、电热水壶、电暖器）都利用了电流的热效应。" }
  ],
  idea: "看每个用电器工作时“主要把电能变成什么能”，主要变成内能用来加热的，就是利用电流热效应。",
  options: [
    { key: "A", correct: true, reason: "电煮锅工作时，电流通过发热盘把食物煮熟，主要将电能转化为内能，利用的是电流的热效应。" },
    { key: "B", correct: false, reason: "迷你电冰箱主要靠压缩机里的电动机工作，将电能主要转化为机械能来实现制冷，不是利用电流热效应。" },
    { key: "C", correct: false, reason: "扫地机器人主要靠电动机驱动行走和吸尘，将电能主要转化为机械能，不是利用电流热效应。" },
    { key: "D", correct: false, reason: "笔记本电脑主要将电能转化为光能、声能等，工作时发烫是多余损耗，甚至需要风扇散热，不是主要利用电流热效应。" }
  ],
  pitfalls: ["笔记本电脑用久了也会发热，但发热不是笔记本电脑的工作目的；题目问的是“主要利用电流热效应工作”，只选专门用来加热的电器。"],
  summary: "认准能量转化目的：专门用来加热的电器是电流热效应，带转动的电器主要靠电动机转化为机械能。"
},

"10": {
  keys: [
    { q: "电源电压保持不变", m: "总电压 $U$ 不变，电流的变化只看总电阻的变化。", at: [[3, "电源电压 $U$ 不变"]] },
    { q: "R₀为定值电阻", m: "$R_0$ 阻值不变，$R_0$ 两端的电压 $U_0=IR_0$ 随电流 $I$ 同方向变化。", at: [[3, "$R_0$ 阻值不变，由 $U_0=IR_0$ 可知 $R_0$ 两端电压减小"]] },
    { q: "R的阻值与光照强度的关系如图乙所示", m: "图乙曲线向右下方倾斜，说明光照越强 $R$ 越小，光照越弱 $R$ 越大。", at: [[2, "图乙纵轴 $R$ 随横轴光照强度增大而减小"]] },
    { q: "射向光敏电阻的激光被烟雾遮挡", m: "照在 $R$ 上的光照强度减弱，由此去图乙查 $R$ 的阻值变化。", at: [[2, "激光被烟雾遮挡后，照在光敏电阻 $R$ 上的光照强度减弱"]] }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "串联电路的动态变化分析", content: "电源电压 $U$ 不变时，串联电路中某个电阻变大，总电阻就变大，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流变小；定值电阻两端的电压 $U_0=IR_0$ 跟着变小，另一个变大电阻两端的电压 $U_R=U-U_0$ 反而变大。" }
  ],
  idea: "先看图甲确认串联关系和电压表测谁，再看图乙确定烟雾遮挡后光敏电阻 $R$ 变大还是变小，最后按“电阻 → 电流 → 定值电阻电压 → 光敏电阻电压”的顺序推导。",
  figures: [{
    svg: figQ10,
    caption: "图甲中 R 与 R₀ 串联，电流表测总电流，电压表 V 并联在光敏电阻 R 两端",
    legend: [
      { color: "#2563eb", style: "solid", label: "串联电流方向（经 R、A、R₀、S）" },
      { color: "#e11d48", style: "solid", label: "电压表 V 支路（测光敏电阻 R 两端电压）" },
      { color: "#64748b", style: "solid", label: "射向光敏电阻 R 的激光" }
    ]
  }],
  steps: [
    { title: "看清图甲电路与电压表对象", work: ["把电压表当作断路去掉，电流从右侧电源正极（上方长线）出发，依次流过光敏电阻 $R$、电流表 A、定值电阻 $R_0$ 和开关 S 回到负极，所以 $R$ 与 $R_0$ 串联。", "电压表上端接在 $R$ 上方，下端接在电流表 A 与 $R_0$ 之间；电流表相当于导线，所以电压表并联在光敏电阻 $R$ 两端，测的是 $R$ 两端的电压 $U_R$。"], why: "右侧支路包含电源和 $R_0$，判断电压表测量对象要看只含用电器的左侧支路。" },
    { title: "由图乙看 $R$ 的阻值变化", work: ["图乙纵轴 $R$ 随横轴光照强度增大而减小。激光被烟雾遮挡后，照在光敏电阻 $R$ 上的光照强度减弱，因此光敏电阻 $R$ 的阻值增大。"] },
    { title: "依次推导电流和各电压变化", work: ["$R$ 增大，$R_0$ 不变，串联总电阻 $R_{\\text{总}}=R+R_0$ 增大。", "电源电压 $U$ 不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 可知电路电流 $I$ 减小，电流表示数减小。", "$R_0$ 阻值不变，由 $U_0=IR_0$ 可知 $R_0$ 两端电压减小。", "由串联电压规律 $U_R=U-U_0$ 可知，总电压 $U$ 不变而 $U_0$ 减小，所以 $U_R$ 增大，即电压表示数增大。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "光照减弱时，图乙中横轴向左移、纵轴向上移，光敏电阻 $R$ 的阻值是增大，不是减小。" },
    { key: "B", correct: false, reason: "总电阻增大而电源电压不变，电路电流减小，电流表示数减小，不是增大。" },
    { key: "C", correct: false, reason: "定值电阻 $R_0$ 阻值不变，通过 $R_0$ 的电流减小，由 $U_0=IR_0$ 可知 $R_0$ 两端电压减小，不是增大。" },
    { key: "D", correct: true, reason: "电压表测光敏电阻 $R$ 两端电压，总电压不变而 $R_0$ 两端电压减小，所以 $R$ 两端电压增大，电压表示数增大。" }
  ],
  pitfalls: ["不要直接用 $U_R=IR$ 判断 $U_R$ 的变化，因为此时 $I$ 减小而 $R$ 增大，乘积看不出增减；必须先算定值电阻的电压 $U_0=IR_0$，再用 $U_R=U-U_0$ 推出 $U_R$ 增大。"],
  summary: "串联动态电路四步走：先看变电阻怎么变，再求总电流，接着算定值电阻电压，最后用总电压相减求变电阻电压。"
},

"11": {
  keys: [
    { q: "环境温度约为25℃", src: "选项 A", m: "人体的正常体温约 37℃，感觉舒适的室温在 23℃～25℃ 左右。", at: [["A", "人感觉舒适的室内环境温度约为 23℃～25℃"]] },
    { q: "工作2h消耗电能约为2kW·h", src: "选项 B", m: "用 $P=\\dfrac{W}{t}$ 反推电烤箱功率约 1kW，看是否合理。", at: [["B", "家用电烤箱的功率大约在 1000W"]] },
    { q: "家用冰箱工作时的电流约为5A", src: "选项 C", m: "家庭电路电压是 220V，用 $P=UI$ 算出对应功率 1100W，与冰箱实际功率对比。", at: [["C", "$P=UI=220\\,\\text{V}\\times5\\,\\text{A}=1100\\,\\text{W}$"]] },
    { q: "电吹风机的功率约为900W", src: "选项 D", m: "电吹风机里有电热丝加热空气，属于功率较大的家用电器，约 800W～1200W。", at: [["D", "家用电吹风机吹热风时功率通常在 800W～1200W 左右"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "常见家用电器的电功率与电流", content: "家庭电路电压为 $220\\,\\text{V}$，可通过 $P=UI$ 和 $W=Pt$ 互相换算验证：电冰箱约 $100\\,\\text{W}\\sim200\\,\\text{W}$（电流约 $0.5\\,\\text{A}\\sim1\\,\\text{A}$），电烤箱、电吹风机、空调等发热或大功率电器约 $800\\,\\text{W}\\sim2000\\,\\text{W}$。" }
  ],
  idea: "电学估测题把“电流”“消耗电能”全部用 $P=UI$ 和 $P=\\dfrac{W}{t}$ 换算成熟悉的电功率，再与身边常见电器的功率对比。",
  options: [
    { key: "A", correct: true, reason: "人感觉舒适的室内环境温度约为 23℃～25℃，夏天空调通常也设在 25℃～26℃，25℃ 符合实际。" },
    { key: "B", correct: true, reason: "家用电烤箱的功率大约在 1000W（即 $1\\,\\text{kW}$）左右，工作 $2\\,\\text{h}$ 消耗电能 $W=Pt=1\\,\\text{kW}\\times2\\,\\text{h}=2\\,\\text{kW}\\cdot\\text{h}$，符合实际。" },
    { key: "C", correct: false, reason: "若家用冰箱工作电流为 $5\\,\\text{A}$，由家庭电压 $220\\,\\text{V}$ 算出功率为 $P=UI=220\\,\\text{V}\\times5\\,\\text{A}=1100\\,\\text{W}$。实际上家用冰箱压缩机工作功率只有 $100\\,\\text{W}\\sim200\\,\\text{W}$，工作电流约 $0.5\\,\\text{A}\\sim1\\,\\text{A}$，5A 偏大很多。" },
    { key: "D", correct: true, reason: "家用电吹风机吹热风时功率通常在 800W～1200W 左右，900W 符合实际。" }
  ],
  pitfalls: ["家用电器中，电冰箱体积虽然大，但并不是大功率电器（电冰箱不用电热丝加热），工作电流大约只有 0.5A～1A，5A 通常是空调或电热水壶级别的电流。"],
  summary: "遇到电流或电能估测拿不准时，乘以 220V 或除以时间换成电功率，立刻就能判断合不合理。"
},

"12": {
  keys: [
    { q: "茶壶在炉上慢煮，白烟袅袅", m: "壶口冒出的“白烟”（白气）来自壶内水沸腾产生的高温水蒸气，遇较冷空气液化成小水滴。", at: [["A", "是茶壶里水汽化产生的高温水蒸气冒出壶口后"]] },
    { q: "四溢的茶香", m: "闻到香味是分子做无规则运动的扩散现象，温度越高扩散越快。", at: [["B", "煮茶时温度高，茶香分子的无规则运动更剧烈"]] },
    { q: "被加热的食物内能增加", src: "选项 C", m: "炉火把热量传递给板栗、红薯、年糕，属于热传递，实质是能量的转移。", at: [["C", "炉火通过热传递使食物吸收热量、内能增加"]] },
    { q: "茶沸时壶盖被顶起", src: "选项 D", m: "壶内高温水蒸气膨胀对壶盖做功，把内能转化为机械能。", at: [["D", "壶内水蒸气膨胀对壶盖做功，将内能转化为机械能"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "“白气”的来源判断", content: "“白气”是水蒸气遇冷液化形成的小水滴。烧水、煮茶冒出的“白气”来自壶内的高温水蒸气；冰棍周围冒出的“白气”才来自空气中的水蒸气。" },
    { name: "内能改变的实质与热机做功冲程", content: "热传递改变内能的实质是能量的转移；做功冲程中高温燃气膨胀对外做功，将内能转化为机械能。" }
  ],
  idea: "逐项核对热学概念：重点抓准选项 A 里“白烟”的水蒸气究竟是从壶里出来的还是原本空气里的。",
  options: [
    { key: "A", correct: false, reason: "该项说“白烟”是空气中的水蒸气遇冷液化形成的。实际上炉上煮茶时，是茶壶里水汽化产生的高温水蒸气冒出壶口后，遇到温度较低的空气液化形成小水滴，并非空气中原本的水蒸气在低温下液化。" },
    { key: "B", correct: true, reason: "该项说茶香飘溢说明温度越高分子运动越剧烈。闻到茶香是扩散现象，煮茶时温度高，茶香分子的无规则运动更剧烈，扩散更快。" },
    { key: "C", correct: true, reason: "该项说食物内能增加的实质是能量转移。板栗、红薯等食物温度低于炭炉，炉火通过热传递使食物吸收热量、内能增加，热传递的实质就是内能的转移。" },
    { key: "D", correct: true, reason: "该项说壶盖被顶起与热机做功冲程原理相同。茶沸时，壶内水蒸气膨胀对壶盖做功，将内能转化为机械能，热机的做功冲程也是将内能转化为机械能。" }
  ],
  pitfalls: ["选项 A 最容易漏看“空气中的”四个字。热物体（开水、煮茶）冒白气，水蒸气来自热物体内部；冷物体（冰棍、刚开冰箱门）冒白气，水蒸气才来自周围空气。"],
  summary: "判断“白气”来源口诀：热的冒白气，水蒸气从里面来；冷的冒白气，水蒸气从空气来。"
},

"13": {
  keys: [
    { q: "滑动变阻器滑片P从a端移到b端", m: "图甲中变阻器接入滑片 P 左侧（P 到 b 段），滑片在 a 端时阻值最大、电流最小，在 b 端时阻值为 0、电流最大。", at: [[1, "滑片 P 在 a 端时 $R_2$ 全部接入"], [1, "滑片 P 在 b 端时 $R_2$ 接入阻值为 0"]] },
    { q: "图乙中线段AB", m: "从线段两端读出两个关键状态：$A(0.2\\,\\text{A}, 4\\,\\text{V})$ 与 $B(0.6\\,\\text{A}, 0\\,\\text{V})$。", at: [[2, "对应图乙 $B$ 点（$I_B=0.6\\,\\text{A}$，$U_2=0\\,\\text{V}$）"], [3, "对应图乙 $A$ 点（$I_A=0.2\\,\\text{A}$，$U_A=4\\,\\text{V}$）"]] },
    { q: "R₁=10Ω", m: "已知定值电阻 $R_1$，配合 $B$ 点最大电流可直接算出电源电压。", at: [[2, "$U=I_BR_1=0.6\\,\\text{A}\\times10\\,\\Omega=6\\,\\text{V}$"], [4, "$R_{\\text{总}}=R_1+R_{2\\text{中}}=10\\,\\Omega+10\\,\\Omega=20\\,\\Omega$"]] }
  ],
  crux: 1,
  end: [4, "$I_{\\text{中}}=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{6\\,\\text{V}}{20\\,\\Omega}=0.3\\,\\text{A}$"],
  answer: "ACD",
  knowledge: [
    { name: "串联电路的 U-I 图像分析", content: "定值电阻与滑动变阻器串联、电压表测变阻器电压时，图像是一条向下倾斜的线段：电压为 0、电流最大的端点对应滑片使变阻器阻值为 0 的位置；电压最大、电流最小的端点对应变阻器阻值最大的位置。" },
    { name: "欧姆定律", content: "$I=\\dfrac{U}{R}$，变形得 $U=IR$、$R=\\dfrac{U}{I}$，计算时电流、电压、电阻必须对应同一段电路、同一时刻。" }
  ],
  idea: "先看图甲确认变阻器接入的是哪一段、电压表测谁，再把图乙的 $A$ 点和 $B$ 点对应到滑片的 a 端和 b 端，最后依次算出电源电压、变阻器最大阻值和中点电流。",
  figures: [{
    svg: figQ13,
    caption: "图乙中 A 点对应滑片在 a 端，B 点对应滑片在 b 端，中点对应电流 0.3A",
    legend: [
      { color: "#e11d48", style: "dashed", label: "A 点：滑片在 a 端（R₂ 最大）" },
      { color: "#16a34a", style: "dashed", label: "中点：R₂ = 10Ω 时（I = 0.3A）" },
      { color: "#2563eb", style: "solid", label: "B 点：滑片在 b 端（R₂ = 0）" }
    ]
  }],
  steps: [
    { title: "看清电路连接与端点对应", work: ["图甲中定值电阻 $R_1$ 与滑动变阻器 $R_2$ 串联，电流表 A 测串联电流，电压表 V 并联在 $R_2$ 两端测 $R_2$ 的电压。", "变阻器左端 b 和上方滑片 P 接入电路（右端 a 未接入），接入电路的是滑片 P 左侧的 $Pb$ 段。", "滑片 P 在 a 端时 $R_2$ 全部接入，总电阻最大、电流最小；滑片 P 在 b 端时 $R_2$ 接入阻值为 0，总电阻最小、电流最大。"], why: "滑片在 b 端时 $R_2$ 阻值为 0，电压表示数也为 0，正好对应纵轴为 0 的 $B$ 点。" },
    { title: "由 B 点求电源电压", work: ["滑片在 b 端时，电路中只有 $R_1$，对应图乙 $B$ 点（$I_B=0.6\\,\\text{A}$，$U_2=0\\,\\text{V}$）。", "$U=I_BR_1=0.6\\,\\text{A}\\times10\\,\\Omega=6\\,\\text{V}$"] },
    { title: "由 A 点求 $R_2$ 最大阻值", work: ["滑片在 a 端时，对应图乙 $A$ 点（$I_A=0.2\\,\\text{A}$，$U_A=4\\,\\text{V}$）。", "$R_{2\\max}=\\dfrac{U_A}{I_A}=\\dfrac{4\\,\\text{V}}{0.2\\,\\text{A}}=20\\,\\Omega$"] },
    { title: "求滑片在中点时的电流", work: ["滑片在中点时，变阻器接入阻值 $R_{2\\text{中}}=\\dfrac{20\\,\\Omega}{2}=10\\,\\Omega$。", "总电阻 $R_{\\text{总}}=R_1+R_{2\\text{中}}=10\\,\\Omega+10\\,\\Omega=20\\,\\Omega$", "$I_{\\text{中}}=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{6\\,\\text{V}}{20\\,\\Omega}=0.3\\,\\text{A}$"] }
  ],
  options: [
    { key: "A", correct: true, reason: "由第 2 步算得电源电压为 $6\\,\\text{V}$，该项正确。" },
    { key: "B", correct: false, reason: "由第 3 步算得滑动变阻器的最大阻值是 $20\\,\\Omega$，不是 $40\\,\\Omega$。" },
    { key: "C", correct: true, reason: "滑片 P 在 a 端时接入阻值最大、电流最小，对应图乙 $A$ 点，此时电压表示数为 $4\\,\\text{V}$。" },
    { key: "D", correct: true, reason: "由第 4 步算得滑片在中点时总电阻为 $20\\,\\Omega$，电路电流为 $0.3\\,\\text{A}$。" }
  ],
  check: "用 $A$ 点验算电源电压：$U=I_AR_1+U_A=0.2\\,\\text{A}\\times10\\,\\Omega+4\\,\\text{V}=2\\,\\text{V}+4\\,\\text{V}=6\\,\\text{V}$，与 $B$ 点算出的结果相同。",
  pitfalls: ["求 $R_2$ 最大阻值时，要用 $A$ 点电压表读数 $4\\,\\text{V}$ 除以 $0.2\\,\\text{A}$，不要误用电源电压 $6\\,\\text{V}$ 除以 $0.2\\,\\text{A}$ 算成总电阻 $30\\,\\Omega$。"],
  summary: "做变阻器 U-I 图像题，先把两端点与滑片的“最大阻值、零阻值”对应好，再用欧姆定律逐一求解。"
},

"14": {
  keys: [
    { q: "蜡烛熔化过程中", src: "选项 A", m: "蜡烛是非晶体，熔化时不断吸热，温度持续升高，内能增加。", at: [["A", "蜡烛是非晶体，熔化过程中不断吸收热量"]] },
    { q: "乙图探究的是电流产生的热量与电流的关系", src: "选项 B", m: "看图乙中两个密闭容器内的电阻是否相等、通过的电流是否不同。", at: [["B", "两个密闭容器内的电阻都是 5Ω"]] },
    { q: "热源相同通过比较加热时间比较物质吸热多少", src: "选项 C", m: "相同热源在相同时间内放出的热量相同，这是转换法。", at: [["C", "两个酒精灯相同，相同时间内放出的热量相同"]] },
    { q: "多次测量的目的是为了得出普遍规律", src: "选项 D", m: "区分“测量类实验”和“探究规律类实验”多次测量的不同目的。", at: [["D", "多次测量的目的是求平均值以减小误差"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "控制变量法与转换法", content: "探究影响因素时，保持其他量不变、只改变一个量叫控制变量法；用容易观察的量（如加热时间、液面高度差）来反映不易直接测量的量（如吸热多少、产热多少）叫转换法。" },
    { name: "多次测量的两种目的", content: "测量定值（如伏安法测定值电阻的阻值）时，多次测量是为了求平均值减小误差；探究物理规律时，多次测量是为了避免偶然性、得出普遍规律。" }
  ],
  idea: "先逐一认清甲、乙、丙、丁四个教材实验的名称、器材和实验方法，再对照每项说法判断正误。",
  options: [
    { key: "A", correct: true, reason: "图甲用水浴法加热试管里的蜡烛。蜡烛是非晶体，熔化过程中不断吸收热量，温度持续升高，内能不断增加。" },
    { key: "B", correct: true, reason: "图乙中两个密闭容器内的电阻都是 5Ω，右侧容器外又并联了一只 5Ω 电阻把电流分走一半，两个容器的电阻和通电时间相同、通过的电流不同，探究的正是电流产生的热量与电流的关系。" },
    { key: "C", correct: true, reason: "图丙是比较不同物质吸热能力的实验。两个酒精灯相同，相同时间内放出的热量相同，因此加热时间越长说明物质吸收的热量越多，可以通过比较加热时间来比较吸热多少。" },
    { key: "D", correct: false, reason: "图丁是伏安法测定值电阻 $R$ 阻值的实验。定值电阻的阻值固定不变，多次测量的目的是求平均值以减小误差，不是为了得出普遍规律。" }
  ],
  pitfalls: ["选项 D 非常隐蔽：同样是滑动变阻器调出多组数据，探究“电流与电压关系”是为了得出普遍规律，而“伏安法测定值电阻”是为了求平均值减小误差。"],
  summary: "认清实验目的再答多次测量的作用：测固定值求平均减误差，探规律防偶然找普遍。"
},

"15": {
  keys: [
    { q: "合理提高CPU电压", m: "CPU 电压更高的是“超频”工作，电压较低的是正常工作。", at: [[1, "所以连接“1、2”是“超频”工作"]] },
    { q: "电源电压为3V", m: "两种状态下总电压都是 $3\\,\\text{V}$。", at: [[2, "$R_{\\text{CPU}}=\\dfrac{U}{I_{\\text{超}}}=\\dfrac{3\\,\\text{V}}{0.003\\,\\text{A}}=1000\\,\\Omega$"], [3, "$I_{\\text{正}}=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{3\\,\\text{V}}{1500\\,\\Omega}=0.002\\,\\text{A}$"]] },
    { q: "电阻R为500Ω", m: "正常工作时 $R$ 与 CPU 串联，用来分走一部分电压。", at: [[3, "$R_{\\text{总}}=R+R_{\\text{CPU}}=500\\,\\Omega+1000\\,\\Omega=1500\\,\\Omega$"]] },
    { q: "“超频”工作时通过CPU的电流为3mA", m: "先换算成国际单位 $3\\,\\text{mA}=0.003\\,\\text{A}$，再求 CPU 电阻。", at: [[2, "$I_{\\text{超}}=3\\,\\text{mA}=0.003\\,\\text{A}$"]] },
    { q: "把CPU看作定值电阻", m: "正常工作与超频工作时 CPU 的电阻保持不变。", at: [[4, "CPU 的电阻不变"]] }
  ],
  crux: 1,
  end: [3, "$U_{\\text{CPU}}=I_{\\text{正}}R_{\\text{CPU}}=0.002\\,\\text{A}\\times1000\\,\\Omega=2\\,\\text{V}$"],
  answer: "AD",
  knowledge: [
    { name: "串联分压规律", content: "定值电阻与用电器串联时，串联电阻会分走一部分电压，使用电器两端的电压小于电源电压；把串联电阻去掉，用电器直接接在电源两端时电压更大。" },
    { name: "电功率公式", content: "对于定值电阻，由 $P=\\dfrac{U^2}{R}$ 可知，电阻不变时，两端电压越大，电功率越大。" }
  ],
  idea: "先看“跳线”分别接“1、2”和“2、3”时的两种电路，判断哪一种 CPU 电压更高（即超频），再算出 CPU 的电阻、正常工作电压和电功率变化。",
  figures: [{
    svg: figQ15,
    caption: "跳线接“1、2”时仅 CPU 接入（3V 超频）；接“2、3”时 R 与 CPU 串联分压（2V 正常）",
    legend: [
      { color: "#e11d48", style: "solid", label: "接“1、2”超频通路（仅 CPU 接入，电压 3V）" },
      { color: "#2563eb", style: "solid", label: "接“2、3”正常通路（R 与 CPU 串联分压）" },
      { color: "#64748b", style: "dashed", label: "未接入电路的断路支路" }
    ]
  }],
  steps: [
    { title: "判断两种连接对应的工作状态", work: ["连接“1、2”时，电阻 $R$ 所在支路在接线柱 3 处断开，只有 CPU 直接接在 $3\\,\\text{V}$ 电源两端，CPU 两端电压等于 $3\\,\\text{V}$。", "连接“2、3”时，电阻 $R$ 与 CPU 串联接在 $3\\,\\text{V}$ 电源两端，$R$ 分走一部分电压，CPU 两端电压小于 $3\\,\\text{V}$。", "题目说明“超频”是提高 CPU 电压，所以连接“1、2”是“超频”工作，连接“2、3”是正常工作。"] },
    { title: "求 CPU 的电阻", work: ["先统一电流单位：$I_{\\text{超}}=3\\,\\text{mA}=0.003\\,\\text{A}$。", "“超频”时 CPU 两端电压 $U=3\\,\\text{V}$，所以 $R_{\\text{CPU}}=\\dfrac{U}{I_{\\text{超}}}=\\dfrac{3\\,\\text{V}}{0.003\\,\\text{A}}=1000\\,\\Omega$。"], why: "$1\\,\\text{A}=1000\\,\\text{mA}$，代入欧姆定律前必须把毫安换成安培。" },
    { title: "求 CPU 正常工作时的电压", work: ["正常工作时 $R$ 与 CPU 串联，总电阻 $R_{\\text{总}}=R+R_{\\text{CPU}}=500\\,\\Omega+1000\\,\\Omega=1500\\,\\Omega$。", "电路电流 $I_{\\text{正}}=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{3\\,\\text{V}}{1500\\,\\Omega}=0.002\\,\\text{A}$。", "CPU 两端电压 $U_{\\text{CPU}}=I_{\\text{正}}R_{\\text{CPU}}=0.002\\,\\text{A}\\times1000\\,\\Omega=2\\,\\text{V}$。"] },
    { title: "判断电功率的变化", work: ["由正常工作转为“超频”工作，CPU 的电阻不变，两端电压从 $2\\,\\text{V}$ 增大到 $3\\,\\text{V}$，由 $P=\\dfrac{U^2}{R}$ 可知 CPU 的电功率变大。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "由第 2 步算得 CPU 的电阻值为 $1000\\,\\Omega$。" },
    { key: "B", correct: false, reason: "由第 3 步算得 CPU 正常工作时的电压是 $2\\,\\text{V}$；$1\\,\\text{V}$ 是电阻 $R$ 两端的电压（$0.002\\,\\text{A}\\times500\\,\\Omega=1\\,\\text{V}$），不是 CPU 的电压。" },
    { key: "C", correct: false, reason: "连接“2、3”时 $R$ 与 CPU 串联分压，CPU 电压较低，是正常工作；“超频”工作应连接“1、2”。" },
    { key: "D", correct: true, reason: "由正常工作转为“超频”工作，CPU 电压从 $2\\,\\text{V}$ 升至 $3\\,\\text{V}$ 而电阻不变，电功率从 $0.004\\,\\text{W}$ 增大到 $0.009\\,\\text{W}$。" }
  ],
  check: "正常工作时电阻 $R$ 电压 $U_R=0.002\\,\\text{A}\\times500\\,\\Omega=1\\,\\text{V}$，$U_R+U_{\\text{CPU}}=1\\,\\text{V}+2\\,\\text{V}=3\\,\\text{V}$，等于电源电压。",
  pitfalls: ["忘记把 $3\\,\\text{mA}$ 换算成 $0.003\\,\\text{A}$，会误算出 $1\\,\\Omega$。", "算完电阻 $R$ 的电压 $1\\,\\text{V}$ 就以为是 CPU 的电压，要注意谁的电阻大谁分得的电压大。"],
  summary: "档位切换电路先画出每种接法的等效图：纯用电器接电源电压高、功率大，串联电阻后电压低、功率小。"
},

"16": {
  keys: [
    { q: "在国际单位制中，电能的单位", m: "电能（电功）的国际单位是焦耳（J），常用单位千瓦时不是国际单位。", at: [["idea", "国际单位制中电能（电功）的基本单位是焦耳"]] },
    { q: "填写中文名称", m: "不能只写字母符号 J，要写汉字“焦耳”。", at: [["idea", "题目要求写中文名称，填“焦耳”"]] },
    { q: "欧姆是", m: "物理量电阻的单位是欧姆（符号 $\\Omega$）。", at: [["idea", "欧姆是电阻的单位"]] },
    { q: "填写物理量名称", m: "填物理量的名字“电阻”，不要写符号 $R$ 或 $\\Omega$。", at: [["idea", "题目要求写物理量名称，填“电阻”"]] }
  ],
  answer: "焦耳；电阻",
  knowledge: [
    { name: "电学常见物理量与国际单位", content: "电能（电功）$W$ 的国际单位是焦耳（J）；电功率 $P$ 是瓦特（W）；电流 $I$ 是安培（A）；电压 $U$ 是伏特（V）；电阻 $R$ 是欧姆（$\\Omega$）。" }
  ],
  idea: "国际单位制中电能（电功）的基本单位是焦耳，题目要求写中文名称，填“焦耳”；欧姆是电阻的单位，题目要求写物理量名称，填“电阻”。",
  pitfalls: ["第一空容易误填“千瓦时”或“度”。千瓦时是生活中常用的电能单位，不是国际单位制中的基本单位；还要看清括号要求写中文名称，不写字母。"],
  summary: "记清每个电学量的国际单位名称与符号，填空时务必看清括号要求填“中文名称”“符号”还是“物理量名称”。"
},

"17": {
  keys: [
    { q: "充电桩为电动汽车的电池充电时", m: "充电时电能转化为化学能储存在电池里，电池消耗电能，是用电器。", at: [["idea", "电池消耗充电桩送来的电能并转化为化学能"]] },
    { q: "防止线路过于潮湿", m: "生活用水含有杂质，属于导体，线路受潮容易把火线和零线直接连通引发短路。", at: [["idea", "生活用水是导体，线路受潮容易把两根导线直接接通"]] }
  ],
  answer: "电池；短路",
  knowledge: [
    { name: "电源与用电器的区分", content: "提供电能的装置叫电源，消耗电能的装置叫用电器。蓄电池放电时相当于电源，充电时相当于用电器。" },
    { name: "生活用水导电与短路", content: "自然界和生活中的水含有杂质，是导体；潮湿导电会把正负极或火线零线直接连通，引起短路。" }
  ],
  idea: "充电过程中，充电桩提供电能相当于电源，电池消耗充电桩送来的电能并转化为化学能，所以电池是用电器；生活用水是导体，线路受潮容易把两根导线直接接通造成短路，防水就是为了防止短路。",
  pitfalls: ["一看到“电池”就习惯当成电源。电池在供电（放电）时才是电源，在被充电时是消耗电能的用电器。"],
  summary: "判断蓄电池是电源还是用电器只看能量方向：往外供电是电源，往里充电是用电器。"
},

"18": {
  keys: [
    { q: "220V 10(20)A", src: "题图电能表", m: "工作电压 220V，括号里的 20A 是电能表允许通过的最大电流，用来算最大总功率。", at: [[1, "允许通过的最大电流 $I_{\\max}=20\\,\\text{A}$"]] },
    { q: "每消耗1kW·h的电能，电能表上的转盘转过1200转", m: "用实际转数除以 $1200\\,\\text{r/(kW}\\cdot\\text{h)}$，直接得到消耗的千瓦时数。", at: [[2, "每消耗 $1\\,\\text{kW}\\cdot\\text{h}$ 电能转盘转 1200 转"]] },
    { q: "电能表的表盘旋转120r", m: "实际转数为 120 转，题中的 10min 求电功时用不到。", at: [[2, "实际转了 120 转"]] }
  ],
  crux: 1,
  end: [2, "$W=\\dfrac{120\\,\\text{r}}{1200\\,\\text{r/(kW}\\cdot\\text{h)}}=0.1\\,\\text{kW}\\cdot\\text{h}$"],
  answer: "4.4；0.1",
  knowledge: [
    { name: "电能表铭牌参数的含义", content: "“$220\\,\\text{V}$”是工作电压；“$10(20)\\,\\text{A}$”中 $10\\,\\text{A}$ 是标定电流，括号内的 $20\\,\\text{A}$ 是额定最大电流，允许接入的最大总功率 $P_{\\max}=UI_{\\max}$。" },
    { name: "由电能表转数算电能", content: "$W=\\dfrac{n}{N}$，$n$ 是转盘实际转过的转数，$N$ 是铭牌上每千瓦时的转数，直接算出的单位是 $\\text{kW}\\cdot\\text{h}$。" }
  ],
  idea: "先从题图电能表读出电压和括号里的最大电流算出最大总功率，并换算成千瓦；再用实际转数除以每千瓦时的转数算出消耗的电能。",
  steps: [
    { title: "求允许的最大总功率", work: ["从题图电能表面板读出“$220\\,\\text{V}$　$10(20)\\,\\text{A}$”，工作电压 $U=220\\,\\text{V}$，允许通过的最大电流 $I_{\\max}=20\\,\\text{A}$。", "$P_{\\max}=UI_{\\max}=220\\,\\text{V}\\times20\\,\\text{A}=4400\\,\\text{W}=4.4\\,\\text{kW}$"], why: "横线后面的单位是 kW，必须把 $4400\\,\\text{W}$ 换算成 $4.4\\,\\text{kW}$（$1\\,\\text{kW}=1000\\,\\text{W}$）。" },
    { title: "求消耗的电能", work: ["每消耗 $1\\,\\text{kW}\\cdot\\text{h}$ 电能转盘转 1200 转，实际转了 120 转，消耗的电能：", "$W=\\dfrac{120\\,\\text{r}}{1200\\,\\text{r/(kW}\\cdot\\text{h)}}=0.1\\,\\text{kW}\\cdot\\text{h}$"], why: "题中的“工作 10min”在只求电能时不需要用到（如果题目接着问电功率才会用到）。" }
  ],
  check: "120 转正好是 1200 转的 $\\dfrac{1}{10}$，消耗电能正好是 $1\\,\\text{kW}\\cdot\\text{h}$ 的 $\\dfrac{1}{10}$，即 $0.1\\,\\text{kW}\\cdot\\text{h}$。",
  pitfalls: ["算最大功率时误用括号外的标定电流 $10\\,\\text{A}$ 算成 $2.2\\,\\text{kW}$；算最大允许总功率一定要用括号里的最大电流 $20\\,\\text{A}$。", "第一空漏看单位 kW 而误填 4400。"],
  summary: "电能表两步必考：最大总功率用括号内电流乘 220V，消耗电能用实际转数除以铭牌转数。"
},

"19": {
  keys: [
    { q: "额定电压为220V的灯泡L₀（检验灯泡）取代保险丝", m: "检验灯泡 $\\text{L}_0$ 串联在火线干路上；闭合某支路开关时，$\\text{L}_0$ 与该支路串联接在 220V 两端。", at: [[1, "$\\text{L}_0$ 与该支路串联接在 $220\\,\\text{V}$ 电源两端"]] },
    { q: "当S、S₁闭合时，L₀正常发光", m: "正常发光意味着 $\\text{L}_0$ 两端实际电压正好等于 220V，说明 $\\text{L}_1$ 支路完全不分压，发生了短路。", at: [[2, "$\\text{L}_0$ 正常发光，说明 $\\text{L}_0$ 两端实际电压等于额定电压 $220\\,\\text{V}$"]] },
    { q: "当S、S₂闭合时，L₀发光呈暗红色", m: "呈暗红色说明 $\\text{L}_0$ 实际电压小于 220V，另一部分电压被 $\\text{L}_2$ 分走了，说明 $\\text{L}_2$ 支路正常。", at: [[3, "$\\text{L}_0$ 呈暗红色，说明 $\\text{L}_0$ 两端实际电压小于 $220\\,\\text{V}$"]] }
  ],
  crux: 1,
  answer: "短路；正常",
  knowledge: [
    { name: "检验灯泡查家庭电路故障", content: "额定电压 220V 的检验灯泡 $\\text{L}_0$ 串联在干路中，只闭合某一支路开关时：①$\\text{L}_0$ 不亮，该支路断路；②$\\text{L}_0$ 正常发光，该支路短路；③$\\text{L}_0$ 发光较暗（呈暗红色），该支路正常。" }
  ],
  idea: "检验灯泡 $\\text{L}_0$ 串在火线总路上，闭合哪条支路开关，$\\text{L}_0$ 就和哪条支路串联，按 $\\text{L}_0$ 实际分到的电压大小判断该支路状态。",
  steps: [
    { title: "明确电路连接", work: ["图中检验灯泡 $\\text{L}_0$ 接在火线干路上，当闭合总开关 S 和某一条支路开关时，$\\text{L}_0$ 与该支路串联接在 $220\\,\\text{V}$ 电源两端。"] },
    { title: "判断 S、S₁ 闭合的情况", work: ["$\\text{L}_0$ 正常发光，说明 $\\text{L}_0$ 两端实际电压等于额定电压 $220\\,\\text{V}$，也就是电源电压全部加在 $\\text{L}_0$ 上，$\\text{L}_1$ 支路两端电压为 0，相当于导线直接接通，所以 $\\text{L}_1$ 支路发生短路。"] },
    { title: "判断 S、S₂ 闭合的情况", work: ["$\\text{L}_0$ 呈暗红色，说明 $\\text{L}_0$ 两端实际电压小于 $220\\,\\text{V}$，实际功率小于额定功率，原因是 $\\text{L}_0$ 与正常的 $\\text{L}_2$ 串联分压，所以 $\\text{L}_2$ 支路正常。"] }
  ],
  pitfalls: ["看到“$\\text{L}_0$ 正常发光”就误填“该支路正常”。$\\text{L}_0$ 正常发光说明 $\\text{L}_0$ 独享了全部 220V 电压，这恰恰是被测支路短路造成的。"],
  summary: "检验灯泡查支路记住三句话：不亮是断路，暗红是正常，很亮（正常发光）是短路。"
},

"20": {
  keys: [
    { q: "设定的起爆时间一到，定时开关S会自动断开", m: "拆除炸弹前还没到起爆时间，所以定时开关 S 此时是闭合的。", at: [[1, "拆除炸弹前定时开关 S 处于闭合状态"]] },
    { q: "S与起爆器并联", src: "题图", m: "S 闭合时用导线把起爆器两端直接连起来，起爆器被短路。", at: [[1, "起爆器被开关 S 所在的导线短路"]] },
    { q: "a在干路、b在开关S支路", src: "题图", m: "剪断干路 a 会切断整个电路；剪断支路 b 会立刻解除短路导致起爆。", at: [[2, "导线 a 位于整个电路的干路上"], [2, "如果剪断 b 处，就等于手动把开关 S 支路断开"]] },
    { goal: true, q: "为使起爆器停止工作", m: "要选剪断后永远不会有电流通过起爆器的位置。" }
  ],
  crux: 1,
  answer: "a；没有",
  knowledge: [
    { name: "局部短路的特点", content: "用导线（或闭合的开关）并联在某个用电器两端时，电流几乎全部从导线绕过，该用电器被短路，没有电流通过。" }
  ],
  idea: "先看拆除前定时开关 S 是闭合的，顺着电源正极画电流路线，看起爆器有没有电流，再分别试想剪断 a 或 b 会怎样。",
  figures: [{
    svg: figQ20,
    caption: "拆除前开关 S 闭合，电流沿蓝线绕过起爆器；剪断干路 a 处才能彻底断电",
    legend: [
      { color: "#2563eb", style: "solid", label: "拆除前电流路径（S 闭合将起爆器短路）" },
      { color: "#e11d48", style: "solid", label: "应在干路 a 处剪断导线" }
    ]
  }],
  steps: [
    { title: "分析拆除炸弹前起爆器的电流", work: ["拆除炸弹前定时开关 S 处于闭合状态。电流从电源正极（上方长线）流出，经指示灯和导线 a 到达左上节点后，直接沿开关 S、导线 b 回到电源负极。", "起爆器被开关 S 所在的导线短路，所以拆除炸弹前起爆器中没有电流通过。"], why: "指示灯和电源串联在干路上，开关 S 闭合时电流经过指示灯而不经过起爆器，既不会烧坏电源也不会提前引爆。" },
    { title: "判断应在 a 还是 b 处剪断", work: ["导线 a 位于整个电路的干路上，剪断 a 处后电源与起爆器彻底断开，以后即使定时开关 S 断开，起爆器中也永远不会有电流通过。", "如果剪断 b 处，就等于手动把开关 S 支路断开，电流会立刻全部流过起爆器，导致炸弹马上引爆。因此拆弹专家应在 a 处剪断导线。"] }
  ],
  pitfalls: ["误以为剪断 b 处能阻止开关 S 工作。开关 S 是用来“压住（短路）”起爆器的，剪断 b 处等于提前打开开关 S，反而会立刻引爆。"],
  summary: "判断“剪断哪根线让用电器永不工作”，要找干路上的线，绝不能剪断把用电器短路的旁路线。"
},

"21": {
  keys: [
    { q: "通过它可控制台灯的通断和亮度", m: "开关 S、滑动变阻器和台灯三者必须串联在同一条支路里。", at: [[1, "旋钮开关内部的开关 S 和滑动变阻器要与台灯串联"]] },
    { q: "符合安全用电的原则", m: "控制用电器的开关必须接在火线一侧，灯泡另一端接零线。", at: [[2, "必须把开关 S 的外侧（虚线框右端）接到火线上"], [3, "台灯的另一端接到零线上"]] },
    { q: "虚线框左端接变阻器、右端接开关S", src: "题图", m: "不能把左右两端接反，否则开关就不在火线一侧了。", at: [[2, "虚线框右端是开关 S 一侧"]] },
    { goal: true, q: "将电路图连接完整", m: "补齐三段导线并在接火线、零线处打实心节点。" }
  ],
  crux: 2,
  answer: "将虚线框右端（开关 S 一侧）接火线，虚线框左端（变阻器一侧）接台灯一端，台灯另一端接零线（详见参考作图）。",
  knowledge: [
    { name: "家庭电路中开关与灯泡的连接原则", content: "开关与所控制的用电器串联，并且开关必须接在火线和用电器之间，这样断开开关后用电器就与火线断开，保障安全。" }
  ],
  idea: "先看清虚线框内部哪一端挨着开关 S（右端）、哪一端挨着变阻器（左端），按“火线 → 开关 → 变阻器 → 台灯 → 零线”的顺序把电路接通。",
  figures: [{
    svg: figQ21,
    caption: "火线先接虚线框右端（开关 S 一侧），再经变阻器接台灯，最后回到零线",
    legend: [
      { color: "#e11d48", style: "solid", label: "补画的规范导线（火线和零线连接处加实心点）" },
      { color: "#64748b", style: "dashed", label: "台灯旋钮开关虚线框" }
    ]
  }],
  steps: [
    { title: "确定串联顺序", work: ["要通过旋钮开关控制台灯的通断和亮度，旋钮开关内部的开关 S 和滑动变阻器要与台灯串联。"] },
    { title: "把开关一侧接火线", work: ["虚线框右端是开关 S 一侧，根据安全用电原则，必须把开关 S 的外侧（虚线框右端）接到火线上，并在与火线相交处画实心黑点。"], why: "这样断开开关 S 时，滑动变阻器和台灯都与火线彻底断开，不会带电。" },
    { title: "连接变阻器、台灯与零线", work: ["把虚线框左端（滑动变阻器一侧）接到台灯的一个接线端，再把台灯的另一端接到零线上，并在与零线相交处画实心黑点。"], why: "本题台灯没有标出金属外壳接地端，地线不连接。" }
  ],
  check: "从火线出发依次经过开关 S、滑动变阻器、台灯回到零线；断开 S 后，变阻器和台灯均只与零线相连而不带电，满足安全要求。",
  scoring: ["参考分法：开关 S 右端接火线得 1 分；虚线框左端接台灯、台灯另一端接零线且节点规范得 1 分。"],
  pitfalls: ["把虚线框左端（变阻器一侧）误接到火线上。那样断开开关 S 时，台灯虽然不亮，但变阻器和台灯仍连着火线，人碰到会触电。", "导线接到火线、零线处忘记画实心圆点，或者在跨越地线、零线的不相连交叉处误画圆点。"],
  summary: "家庭电路连灯口诀：火线先过开关，再过变阻器和灯泡，最后回零线，相连处必画实心点。"
},

"22": {
  keys: [
    { q: "由风机（电动机）、照明灯、风机开关S₁和照明开关S₂组成", m: "一共 4 个元件：电动机（圆圈内写 M）、照明灯（圆圈内画叉）、开关 $\\text{S}_1$、开关 $\\text{S}_2$。", at: [[2, "电动机 M 与风机开关 $\\text{S}_1$ 串联"], [2, "照明灯与照明开关 $\\text{S}_2$ 串联"]] },
    { q: "抽油烟和照明可同时进行，也可以单独进行", m: "风机和照明灯互不影响、独立工作，说明两条支路并联，且各自有独立的支路开关。", at: [[1, "说明风机（电动机 M）与照明灯必须并联"]] },
    { goal: true, q: "内部电路原理图", m: "将两条并联支路接到插头的两根引线上，导线横平竖直、交叉相连处画黑点。" }
  ],
  crux: 1,
  answer: "将电动机 M 与开关 $\\text{S}_1$ 串联成一条支路，照明灯与开关 $\\text{S}_2$ 串联成另一条支路，两条支路并联接在插头的两根引线之间（详见参考作图）。",
  knowledge: [
    { name: "并联电路的设计", content: "多个用电器可以同时工作，也可以单独工作、互不影响时，这些用电器并联；只控制单个用电器的开关要串联在该用电器所在的支路上。" }
  ],
  idea: "由“可同时进行，也可以单独进行”立刻确定电动机与照明灯并联，且每个用电器各配一个支路开关，最后并联到插头两端。",
  figures: [{
    svg: figQ22,
    caption: "电动机 M 与 S₁ 串联、照明灯与 S₂ 串联，两条支路并联在插头两根引线之间",
    legend: [
      { color: "#e11d48", style: "solid", label: "补画的抽油烟机内部并联电路" },
      { color: "#64748b", style: "dashed", label: "抽油烟机方框（左端为原图插头）" }
    ]
  }],
  steps: [
    { title: "判断电动机与照明灯的连接方式", work: ["“抽油烟和照明可同时进行，也可以单独进行”，说明风机（电动机 M）与照明灯必须并联，互不影响。"], why: "如果画成串联，两个开关只要断开一个，风机和灯就会同时停，无法单独工作。" },
    { title: "安排两个开关并连到插头", work: ["把电动机 M 与风机开关 $\\text{S}_1$ 串联作为第一条支路，把照明灯与照明开关 $\\text{S}_2$ 串联作为第二条支路。", "将两条支路的两端分别汇合（画实心黑点），连接到左侧插头的两根引线上，保证电路导线横平竖直、不留断口。"] }
  ],
  check: "只闭合 $\\text{S}_1$ 时只有风机转；只闭合 $\\text{S}_2$ 时只有灯亮；$\\text{S}_1$、$\\text{S}_2$ 都闭合时风机和灯同时工作，满足题目全部要求。",
  scoring: ["参考分法：电动机 M 与照明灯并联且符号规范得 1 分；开关 $\\text{S}_1$、$\\text{S}_2$ 分别串联在对应支路且正确接入插头两引线得 1 分。"],
  pitfalls: ["把电动机画成电阻符号，或者忘记标 $\\text{S}_1$、$\\text{S}_2$、M 的字母。", "把其中一个开关画到干路上，那样另一个用电器就无法单独工作了。"],
  summary: "电路设计题先看“互不影响”定并联，再看“单独控制”把每个开关放进各自支路。"
},

"23": {
  keys: [
    { q: "加热功率为1800W", m: "烧水时处于加热状态，算消耗电能要用 $1800\\,\\text{W}$，不要用保温功率 $40\\,\\text{W}$。", at: [[2, "$W=P_{\\text{加热}}t=1800\\,\\text{W}\\times300\\,\\text{s}=5.4\\times10^5\\,\\text{J}$"]] },
    { q: "容量为1.5kg", m: "烧开的一壶水的质量 $m=1.5\\,\\text{kg}$。", at: [[1, "$Q_{\\text{吸}}=c_{\\text{水}}m(t_{\\text{末}}-t_0)=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times1.5\\,\\text{kg}\\times(100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=5.04\\times10^5\\,\\text{J}$"]] },
    { q: "加热状态下工作5min", m: "先换算时间单位：$5\\,\\text{min}=300\\,\\text{s}$。", at: [[2, "$t=5\\,\\text{min}=300\\,\\text{s}$"]] },
    { q: "将壶中20℃的水烧开（1个标准大气压下）", m: "1 个标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$，水温从 $20\\,^\\circ\\text{C}$ 升到 $100\\,^\\circ\\text{C}$。", at: [[1, "1 个标准大气压下水的沸点为 $t_{\\text{末}}=100\\,^\\circ\\text{C}$"]] },
    { goal: true, q: "电热水壶的加热效率", m: "用第（1）问水吸收的热量除以第（2）问消耗的电能，乘以 $100\\%$。" }
  ],
  crux: 2,
  end: [3, "$\\eta=\\dfrac{Q_{\\text{吸}}}{W}\\times100\\%=\\dfrac{5.04\\times10^5\\,\\text{J}}{5.4\\times10^5\\,\\text{J}}\\times100\\%\\approx93.3\\%$"],
  answer: "（1）$5.04\\times10^5\\,\\text{J}$；（2）$5.4\\times10^5\\,\\text{J}$；（3）$93.3\\%$",
  knowledge: [
    { name: "吸热公式", content: "$Q_{\\text{吸}}=cm(t_{\\text{末}}-t_0)$，其中水的比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$，1 个标准大气压下水的沸点为 $100\\,^\\circ\\text{C}$。" },
    { name: "电功与加热效率", content: "消耗的电能 $W=Pt$（时间用秒，电能用焦耳）；加热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{W}\\times100\\%$，表示水吸收的热量占消耗总电能的百分比。" }
  ],
  idea: "三问环环相扣：第（1）问用比热容公式算水吸收的热量，第（2）问先把 5min 换成 300s 算消耗的电能，第（3）问两数相除求效率。",
  steps: [
    { title: "第（1）问：求水吸收的热量", work: ["1 个标准大气压下水的沸点为 $t_{\\text{末}}=100\\,^\\circ\\text{C}$，初温 $t_0=20\\,^\\circ\\text{C}$，水的比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$。", "$Q_{\\text{吸}}=c_{\\text{水}}m(t_{\\text{末}}-t_0)=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times1.5\\,\\text{kg}\\times(100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=5.04\\times10^5\\,\\text{J}$"], why: "“烧开”隐含着末温达到沸点 $100\\,^\\circ\\text{C}$。" },
    { title: "第（2）问：求电热水壶消耗的电能", work: ["先统一时间单位：$t=5\\,\\text{min}=300\\,\\text{s}$。", "$W=P_{\\text{加热}}t=1800\\,\\text{W}\\times300\\,\\text{s}=5.4\\times10^5\\,\\text{J}$"], why: "烧水时处于加热状态，功率取 $1800\\,\\text{W}$；$1\\,\\text{min}=60\\,\\text{s}$。" },
    { title: "第（3）问：求加热效率", work: ["$\\eta=\\dfrac{Q_{\\text{吸}}}{W}\\times100\\%=\\dfrac{5.04\\times10^5\\,\\text{J}}{5.4\\times10^5\\,\\text{J}}\\times100\\%\\approx93.3\\%$", "答：（1）水吸收的热量为 $5.04\\times10^5\\,\\text{J}$；（2）电热水壶消耗的电能为 $5.4\\times10^5\\,\\text{J}$；（3）电热水壶的加热效率约为 $93.3\\%$。"], why: "水吸收的热量是有用能量，消耗的电能是总能量，效率一定小于 $100\\%$。" }
  ],
  check: "$5.04\\times10^5\\,\\text{J}<5.4\\times10^5\\,\\text{J}$，说明水吸收的热量略小于消耗的电能（一部分热量散失到空气和壶体中），$93.3\\%$ 的效率合理。",
  scoring: ["参考分法：第（1）问公式 1 分、代入与结果 1 分；第（2）问单位换算及公式 1 分、结果 1 分；第（3）问公式 1 分、结果 1 分。"],
  pitfalls: ["忘记把 $5\\,\\text{min}$ 换算成 $300\\,\\text{s}$，直接乘 5 算出 $9000\\,\\text{J}$，导致效率算得大于 $100\\%$。", "把 $20\\,^\\circ\\text{C}$ 当成温度变化量代入，漏掉了 $100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$。"],
  summary: "电热综合题抓住三条公式：$Q_{\\text{吸}}=cm\\Delta t$、$W=Pt$（时间用秒）、$\\eta=\\dfrac{Q_{\\text{吸}}}{W}\\times100\\%$。"
},

"24": {
  keys: [
    { q: "R₂=40Ω", m: "已知 $R_2$ 阻值，判断出加热挡只接 $R_2$ 后即可求加热功率，求 $R_1$ 时也需减去 $R_2$。", at: [[1, "$P_{\\text{加热}}=\\dfrac{U^2}{R_2}=\\dfrac{(220\\,\\text{V})^2}{40\\,\\Omega}=1210\\,\\text{W}$"], [3, "串联总电阻等于各分电阻之和"]] },
    { q: "额定电压 220V、保温功率 40W", src: "题干铭牌表格", m: "正常工作时电压 $U=220\\,\\text{V}$，保温功率 $P_{\\text{保温}}=40\\,\\text{W}$。", at: [[2, "$W=P_{\\text{保温}}t=40\\,\\text{W}\\times300\\,\\text{s}=1.2\\times10^4\\,\\text{J}$"], [3, "$R_{\\text{总}}=\\dfrac{U^2}{P_{\\text{保温}}}=\\dfrac{(220\\,\\text{V})^2}{40\\,\\text{W}}=1210\\,\\Omega$"]] },
    { q: "S₂接1时只接入R₂，接2时R₁与R₂串联", src: "题图", m: "电源电压不变，电阻越小功率越大，所以接 1 为加热挡，接 2 为保温挡。", at: [[1, "当 $\\text{S}_1$ 闭合、$\\text{S}_2$ 接 1 时，电路中只有 $R_2$ 接入"], [3, "保温挡时 $\\text{S}_1$ 闭合、$\\text{S}_2$ 接 2，$R_1$ 与 $R_2$ 串联"]] },
    { q: "正常工作5min", m: "先把时间换算成国际单位：$5\\,\\text{min}=300\\,\\text{s}$。", at: [[2, "$t=5\\,\\text{min}=300\\,\\text{s}$"]] },
    { goal: true, q: "R₁的阻值", m: "先由保温功率算出串联总电阻，再减去 $R_2$。" }
  ],
  crux: 1,
  end: [3, "$R_1=R_{\\text{总}}-R_2=1210\\,\\Omega-40\\,\\Omega=1170\\,\\Omega$"],
  answer: "（1）$1210\\,\\text{W}$；（2）$1.2\\times10^4\\,\\text{J}$；（3）$1170\\,\\Omega$",
  knowledge: [
    { name: "多挡位电热器的挡位判断", content: "家庭电压 $U=220\\,\\text{V}$ 不变，由 $P=\\dfrac{U^2}{R}$ 可知：接入电路的总电阻越小，电功率越大（加热挡）；总电阻越大，电功率越小（保温挡）。" },
    { name: "电功与电阻计算", content: "消耗电能 $W=Pt$（$t$ 用秒）；由 $P=\\dfrac{U^2}{R}$ 变形可得 $R=\\dfrac{U^2}{P}$。" }
  ],
  idea: "先根据开关 $\\text{S}_2$ 接 1 和接 2 时的两种电路，用 $P=\\dfrac{U^2}{R}$ 分清哪个是加热挡、哪个是保温挡，再分三问逐一代入带单位计算。",
  figures: [{
    svg: figQ24,
    caption: "S₂ 接 1 时只有 R₂ 接入为加热挡；S₂ 接 2 时 R₁ 与 R₂ 串联为保温挡",
    legend: [
      { color: "#e11d48", style: "solid", label: "加热挡电流路径（仅 R₂ 接入）" },
      { color: "#2563eb", style: "solid", label: "保温挡电流路径（R₁ 与 R₂ 串联）" },
      { color: "#64748b", style: "dashed", label: "当前未接入电路的支路" }
    ]
  }],
  steps: [
    { title: "第（1）问：判断挡位并求加热功率", work: ["当 $\\text{S}_1$ 闭合、$\\text{S}_2$ 接 1 时，电路中只有 $R_2$ 接入，总电阻较小；当 $\\text{S}_1$ 闭合、$\\text{S}_2$ 接 2 时，$R_1$ 与 $R_2$ 串联，总电阻较大。", "电压 $U=220\\,\\text{V}$ 不变，由 $P=\\dfrac{U^2}{R}$ 可知总电阻小的为加热挡，所以加热挡只接入 $R_2$。", "$P_{\\text{加热}}=\\dfrac{U^2}{R_2}=\\dfrac{(220\\,\\text{V})^2}{40\\,\\Omega}=1210\\,\\text{W}$"], why: "先辨明加热挡的等效电路，才能确定代入公式的电阻是 $R_2$。" },
    { title: "第（2）问：求保温挡 5min 消耗的电能", work: ["先统一时间单位：$t=5\\,\\text{min}=300\\,\\text{s}$。", "$W=P_{\\text{保温}}t=40\\,\\text{W}\\times300\\,\\text{s}=1.2\\times10^4\\,\\text{J}$"], why: "铭牌给出保温功率为 $40\\,\\text{W}$，$1\\,\\text{min}=60\\,\\text{s}$。" },
    { title: "第（3）问：求 $R_1$ 的阻值", work: ["保温挡时 $\\text{S}_1$ 闭合、$\\text{S}_2$ 接 2，$R_1$ 与 $R_2$ 串联，由 $P=\\dfrac{U^2}{R}$ 得保温时的总电阻：", "$R_{\\text{总}}=\\dfrac{U^2}{P_{\\text{保温}}}=\\dfrac{(220\\,\\text{V})^2}{40\\,\\text{W}}=1210\\,\\Omega$", "串联总电阻等于各分电阻之和，所以 $R_1=R_{\\text{总}}-R_2=1210\\,\\Omega-40\\,\\Omega=1170\\,\\Omega$", "答：（1）电水壶的加热功率为 $1210\\,\\text{W}$；（2）保温挡工作 5min 消耗的电能为 $1.2\\times10^4\\,\\text{J}$；（3）$R_1$ 的阻值为 $1170\\,\\Omega$。"] }
  ],
  check: "保温挡总电阻 $R_{\\text{总}}=1170\\,\\Omega+40\\,\\Omega=1210\\,\\Omega$，保温功率 $P_{\\text{保温}}=\\dfrac{(220\\,\\text{V})^2}{1210\\,\\Omega}=40\\,\\text{W}$，与铭牌一致。",
  scoring: ["参考分法：第（1）问判断挡位并写公式 1 分、结果 1 分；第（2）问单位换算与公式 1 分、结果 1 分；第（3）问求总电阻 1 分、求 $R_1$ 阻值 1 分。"],
  pitfalls: ["把 $1210\\,\\Omega$ 直接当作 $R_1$ 的阻值，忘记减去串联在电路里的 $R_2=40\\,\\Omega$。"],
  summary: "双挡位电热器牢记：电压不变看电阻，小阻加热大阻保温；串联保温算出的总电阻别忘减去已知电阻。"
},

"25": {
  keys: [
    { q: "水温升高到90℃时开始计时", m: "0min 时水温为 90℃，这是画图的起点 $(0, 90)$。", at: [[3, "横轴 0 处对应纵轴 90"]] },
    { q: "第6min时", m: "查表格第 6min 那一列，现象写着“水沸腾”，要选沸腾时的气泡图。", at: [[2, "查表格第 6min 对应的现象是“水沸腾”"]] },
    { q: "4min至8min温度保持98℃且水沸腾", src: "题干表格", m: "水沸腾时保持不变的温度就是沸点（98℃），画图时 4min 到 8min 是一条水平线。", at: [[3, "4min 到 8min 温度均为 98℃"], [4, "从表格和图像看出，水从第 4min 开始沸腾，温度一直保持在 98℃"]] },
    { q: "在第9分钟撤掉酒精灯后", m: "沸腾需要达到沸点并且继续吸热；撤灯后短时间还沸腾，说明水还在从更热的容器底部吸热。", at: [[5, "刚撤掉酒精灯时，陶土网（石棉网）和烧杯底部的温度高于水的沸点 98℃"]] }
  ],
  crux: 2,
  answer: "（1）自下而上；点燃；（2）D；（3）描出 $(0,90)$、$(1,92)$、$(2,94)$、$(3,96)$、$(4,98)$、$(5,98)$、$(6,98)$、$(7,98)$、$(8,98)$ 各点并用平滑曲线连接（详见参考作图）；（4）98；沸腾前温度不断升高，沸腾时温度保持不变；（5）陶土网（石棉网）和烧杯底部的温度高于水的沸点，水还能继续吸热",
  knowledge: [
    { name: "水的沸腾规律与条件", content: "液体沸腾需要同时满足两个条件：①温度达到沸点；②继续吸收热量。沸腾前水温不断升高，沸腾时不断吸热但温度保持在沸点不变。" },
    { name: "沸腾前后的气泡特点", content: "沸腾前下层水温高、上层水温低，气泡上升遇冷收缩变小（图 C）；沸腾时整杯水都达到沸点，大量水汽化进入气泡且上方水压减小，气泡上升变大（图 D）。" }
  ],
  idea: "按实验流程逐问作答：安装器材从底下的火焰高度定起，结合表格判断第 6min 是否已沸腾，再准确描点画图并归纳沸点与持续沸腾原因。",
  figures: [{
    svg: figQ25,
    caption: "按表格 9 组数据描点并平滑连线：0～4min 匀速升温，4～8min 保持 98℃ 不变",
    legend: [{ color: "#e11d48", style: "solid", label: "温度随时间变化的图像（沸点 98℃）" }]
  }],
  steps: [
    { title: "第（1）问：实验装置安装顺序", work: ["安装铁架台和加热器材时，应按照“自下而上”的顺序进行：先放酒精灯，再定铁圈 B 的高度，最后挂温度计（夹子 A）。", "安装铁圈 B 的高度时必须点燃酒精灯，因为只有点燃后才能看清酒精灯外焰的高度，确保用温度最高的外焰加热烧杯。"], why: "如果自上而下先固定温度计，后面调烧杯高度时容易让温度计玻璃泡碰到烧杯底或露出水面。" },
    { title: "第（2）问：判断第 6min 的气泡图", work: ["查表格第 6min 对应的现象是“水沸腾”。", "水沸腾时整杯水温度相同，气泡上升过程中不断有水汽化成水蒸气进入气泡，且越往上水越浅、压强越小，气泡体积不断变大。图 C 气泡越往上越小，图 D 气泡越往上越大，所以选 D。"] },
    { title: "第（3）问：描点作图", work: ["原坐标图横轴每小格表示 $1\\,\\text{min}$，纵轴每小格表示 $1\\,^\\circ\\text{C}$。", "先在横轴 0 处对应纵轴 90 描点 $(0,90)$，依次描出 $(1,92)$、$(2,94)$、$(3,96)$、$(4,98)$，以及 4min 到 8min 温度均为 98℃ 的各点 $(5,98)$、$(6,98)$、$(7,98)$、$(8,98)$，再用平滑曲线依次连接。"] },
    { title: "第（4）问：读沸点与总结温度变化特点", work: ["从表格和图像看出，水从第 4min 开始沸腾，温度一直保持在 98℃，因此当时水的沸点为 98℃。", "归纳温度变化特点：水沸腾前吸收热量、温度不断升高，沸腾时继续吸热但温度保持不变。"] },
    { title: "第（5）问：分析撤灯后未立即停沸的原因", work: ["刚撤掉酒精灯时，陶土网（石棉网）和烧杯底部的温度高于水的沸点 98℃，水还能继续从烧杯底部吸收热量，满足“达到沸点且继续吸热”的条件，所以短时间内没有立即停止沸腾。"] }
  ],
  scoring: ["参考分法：第（1）问每空 1 分；第（2）问 1 分；第（3）问描点连线 1 分；第（4）问每空 1 分；第（5）问 1 分。"],
  pitfalls: ["混淆图 C 和图 D：记住“沸前上冷气泡小（缩），沸时齐热气泡大（涨）”。", "画图像时不要漏描 $(0,90)$，也不要把横线超过数据范围画到 10min。"],
  summary: "水的沸腾实验抓住四点：外焰自下而上装，沸腾气泡上升变大，水平段对应沸点，持续沸腾靠继续吸热。"
},

"26": {
  keys: [
    { q: "电源电压为6V保持不变", m: "电压表测灯泡电压，但故障断路时电压表读数接近电源电压 6V。", at: [[4, "电压表通过电流表、变阻器、开关接到了电源两端，所以电压表示数接近电源电压 6V"]] },
    { q: "小灯泡的额定电压为2.5V，电阻约为10Ω", m: "额定电压 $2.5\\,\\text{V}<3\\,\\text{V}$ 选 $0\\sim3\\,\\text{V}$ 量程；估算额定电流约 $0.25\\,\\text{A}<0.6\\,\\text{A}$ 选 $0\\sim0.6\\,\\text{A}$ 量程。", at: [[1, "$2.5\\,\\text{V}<3\\,\\text{V}$，电压表选 $0\\sim3\\,\\text{V}$ 量程"], [1, "$I\\approx\\dfrac{2.5\\,\\text{V}}{10\\,\\Omega}=0.25\\,\\text{A}<0.6\\,\\text{A}$"]] },
    { q: "刚连接好最后一根导线，小灯泡立即发光", m: "还没闭合开关电路就通了，说明连接电路时开关没有断开。", at: [[3, "连接电路时开关未断开"]] },
    { q: "小灯泡不发光，电流表无示数，电压表的示数接近电源电压", m: "电流表无示数说明串联断路，电压表接近电源电压说明断路发生在电压表并联的小灯泡处。", at: [[4, "电流表无示数说明电路发生断路"]] },
    { q: "电流表的示数如图3所示", m: "图 3 按 $0\\sim0.6\\,\\text{A}$ 量程读数，指针正指在 0.2 与 0.4 中间的 0.3A 处。", at: [[5, "图 3 电流表选用 $0\\sim0.6\\,\\text{A}$ 量程，每小格 $0.02\\,\\text{A}$，指针指在 $0.3\\,\\text{A}$ 处"]] },
    { q: "将小灯泡换成一个定值电阻", m: "控制电阻不变，调节滑动变阻器改变电压和电流，可以探究电流与电压的关系。", at: [[10, "把小灯泡换成一个定值电阻后，电阻保持不变"]] }
  ],
  crux: 1,
  end: [5, "$P_{\\text{额}}=U_{\\text{额}}I_{\\text{额}}=2.5\\,\\text{V}\\times0.3\\,\\text{A}=0.75\\,\\text{W}$"],
  answer: "（1）将电压表“3”接线柱接小灯泡右接线柱，将电流表“0.6”接线柱接滑动变阻器上方任意一个接线柱（详见参考作图）；（2）右；（3）①连接电路时开关未断开；②电压表的正、负接线柱接反了；（4）断路（开路）；（5）0.75；（6）小灯泡的实际功率太小；（7）左；（8）不合理；小灯泡在不同电压下的实际功率不同，求平均功率没有意义；（9）灯丝电阻随温度的升高而增大（灯丝电阻受温度影响）；（10）电压",
  knowledge: [
    { name: "伏安法测小灯泡电功率", content: "原理是 $P=UI$。用电压表与小灯泡并联测电压，电流表与小灯泡串联测电流，调节滑动变阻器使电压表示数等于额定电压时，算出的功率就是额定功率。" },
    { name: "灯丝电阻与温度的关系", content: "小灯泡灯丝（钨丝）的电阻随温度升高而增大，且不同电压下灯泡的实际功率不同，所以测小灯泡电功率不能求平均值。" }
  ],
  idea: "按实验全过程逐问拆解：先根据额定电压和估算电流定电表量程并补齐两根导线，再分析操作失误、电路故障、电表读数计算，最后评估实验数据与拓展应用。",
  figures: [{
    svg: figQ26,
    caption: "黑线为原图已有导线，红线①接电压表“3”至灯右端，红线②接电流表“0.6”至变阻器上端",
    legend: [{ color: "#e11d48", style: "solid", label: "补画的两根导线：①电压表“3”接灯右端；②电流表“0.6”接变阻器上端" }]
  }],
  steps: [
    { title: "第（1）问：选量程并补齐实物连线", work: ["小灯泡额定电压 $2.5\\,\\text{V}<3\\,\\text{V}$，电压表选 $0\\sim3\\,\\text{V}$ 量程；估算额定电流 $I\\approx\\dfrac{2.5\\,\\text{V}}{10\\,\\Omega}=0.25\\,\\text{A}<0.6\\,\\text{A}$，电流表选 $0\\sim0.6\\,\\text{A}$ 量程。", "图 1 中电流从电池右端“+”流出，经开关 S、滑动变阻器左下接线柱、滑片进入上方金属杆，再进电流表正接线柱，经灯右端流入灯左端回到电池“−”。", "因此补两根导线：①电压表“3”接线柱接小灯泡右接线柱；②电流表“0.6”接线柱接滑动变阻器上方任意一个接线柱。"], why: "这样既保证了电表量程合适、电流“正进负出”，又让滑动变阻器按“一上一下”接入电路。" },
    { title: "第（2）问：闭合开关前滑片位置", work: ["图 1 中滑动变阻器下面接的是左下接线柱，接入电路的是滑片 P 左侧的电阻丝。闭合开关前应让接入阻值最大以保护电路，所以滑片 P 应位于最右端。"] },
    { title: "第（3）问：排查两处连接错误", work: ["①刚接好最后一根导线灯泡就立即发光，说明连接电路时开关未断开。", "②图 2 中电压表指针偏向 0 刻度线左侧（反偏），说明电压表的正、负接线柱接反了。"] },
    { title: "第（4）问：判断电路故障", work: ["小灯泡不亮、电流表无示数说明电路发生断路；此时电压表通过电流表、变阻器、开关接到了电源两端，所以电压表示数接近电源电压 6V，故故障是与电压表并联的小灯泡断路（开路）。"] },
    { title: "第（5）问：读电流表并算额定功率", work: ["图 3 电流表选用 $0\\sim0.6\\,\\text{A}$ 量程，每小格 $0.02\\,\\text{A}$，指针指在 $0.3\\,\\text{A}$ 处。", "小灯泡额定电压为 $2.5\\,\\text{V}$，额定功率：$P_{\\text{额}}=U_{\\text{额}}I_{\\text{额}}=2.5\\,\\text{V}\\times0.3\\,\\text{A}=0.75\\,\\text{W}$。"] },
    { title: "第（6）问：分析第 1 次实验灯不亮的原因", work: ["表格第 1 次实验中电压 $0.5\\,\\text{V}$、电流 $0.16\\,\\text{A}$，电路有电流通过并没有断路，此时实际功率仅 $P_1=0.5\\,\\text{V}\\times0.16\\,\\text{A}=0.08\\,\\text{W}$，是因为小灯泡的实际功率太小，灯丝温度不够高所以不发光。"] },
    { title: "第（7）问：确定滑片移动方向", work: ["从第 1 组（$0.5\\,\\text{V}$）调到第 2 组（$1\\,\\text{V}$），要增大灯泡两端电压，需要增大电路电流、减小滑动变阻器接入阻值；因为变阻器接的是左下接线柱，滑片应向左端移动。"] },
    { title: "第（8）问：评价求平均功率的做法", work: ["不合理。因为小灯泡在不同电压下的实际功率本来就不同，不是同一个定值，求平均功率没有物理意义。"], why: "本实验多次测量的目的是观察并比较不同电压下小灯泡的实际功率和亮度变化。" },
    { title: "第（9）问：解释各组电阻差异大的原因", work: ["由表格第 1～5 组算得电阻依次约为 $3.1\\,\\Omega$、$5\\,\\Omega$、$6\\,\\Omega$、$8.3\\,\\Omega$、$9.4\\,\\Omega$，随电压升高、灯泡变亮、灯丝温度升高而明显增大，原因是灯丝电阻随温度的升高而增大。"] },
    { title: "第（10）问：拓展实验探究对象", work: ["把小灯泡换成一个定值电阻后，电阻保持不变，移动滑动变阻器滑片可以改变定值电阻两端的电压和通过定值电阻的电流，因此可探究电流与电压的关系。"], why: "探究电流与电阻的关系需要更换多个不同阻值的定值电阻，只换成一个定值电阻只能探究电流与电压的关系。" }
  ],
  check: "由表格第 3 组（$1.5\\,\\text{V}, 0.25\\,\\text{A}$）到第 5 组（$3\\,\\text{V}, 0.32\\,\\text{A}$），第 4 组电压 $2.5\\,\\text{V}$ 介于 $1.5\\,\\text{V}$ 与 $3\\,\\text{V}$ 之间，电流 $0.3\\,\\text{A}$ 也介于 $0.25\\,\\text{A}$ 与 $0.32\\,\\text{A}$ 之间，读数合理。",
  scoring: ["参考分法：第（1）问 2 分（每根线 1 分）；第（2）（4）（5）（6）（7）（9）（10）问每空 1 分；第（3）问两空共 1 分；第（8）问判断与理由共 1 分（总计 10 分，实际按卷面细则分配）。"],
  pitfalls: ["第（1）问误以为电池左端是正极而把量程线接反：要仔细看图 1 电池右端标着“+”，电流先经过开关、变阻器、电流表，从灯泡右端流向左端。", "第（5）问把电流表指针读成上排 $0\\sim3\\,\\text{A}$ 量程的 $1.5\\,\\text{A}$，一定要先看清接入的是 $0.6\\,\\text{A}$ 接线柱。"],
  summary: "测小灯泡电功率四步要领：按额定值选量程、接左下则右移阻值大、不同电压不能求平均功率、灯丝电阻随温度升高而增大。"
},

"27": {
  keys: [
    { q: "电源电压为3V，所用小灯泡上标有“2.5V”字样", m: "电源电压 3V，电压表选 $0\\sim3\\,\\text{V}$ 量程，正常发光时的电压是 $2.5\\,\\text{V}$。", at: [[3, "图乙电压表接的是 $0\\sim3\\,\\text{V}$ 量程"], [4, "小灯泡正常工作时两端电压为额定电压 $2.5\\,\\text{V}$"]] },
    { q: "向右移动滑动变阻器的滑片时，电路中的电流变大", m: "滑片向右移电流变大，说明右移时变阻器接入电阻变小，必须使用下方右侧接线柱。", at: [[1, "图甲中开关右端已经连在滑动变阻器右下接线柱上"]] },
    { q: "电流表、电压表均有示数，但是小灯泡却不亮", m: "两表都有示数说明既没断路也没短路，只是电流太小、实际功率太小。", at: [[2, "电流表、电压表均有示数，说明电路是通路且灯泡没有短路"]] },
    { q: "电压表示数如图乙所示", m: "按 $0\\sim3\\,\\text{V}$ 量程读出 2.2V，比额定电压 2.5V 小，需要调大灯泡电压。", at: [[3, "指针在 2 右边第 2 小格，示数为 $2.2\\,\\text{V}$"]] },
    { q: "小灯泡的I-U图象", m: "从图丙横轴 $2.5\\,\\text{V}$ 处向上找曲线，读出对应的纵轴电流 $0.25\\,\\text{A}$。", at: [[4, "图丙横轴 $2.5\\,\\text{V}$ 处对应的纵轴电流是 $0.25\\,\\text{A}$"]] }
  ],
  crux: 4,
  end: [4, "$R=\\dfrac{U}{I}=\\dfrac{2.5\\,\\text{V}}{0.25\\,\\text{A}}=10\\,\\Omega$"],
  answer: "（1）用导线将小灯泡右接线柱与滑动变阻器上方任意一个接线柱相连（详见参考作图）；（2）左；C；（3）2.2；右；（4）10；灯丝的电阻随温度的升高而增大（灯丝电阻受温度影响）",
  knowledge: [
    { name: "伏安法测电阻", content: "原理是 $R=\\dfrac{U}{I}$。用电压表测用电器两端电压，电流表测通过的电流；调节滑动变阻器可以改变用电器两端电压，使用电器达到额定电压。" },
    { name: "滑动变阻器接法与阻值变化", content: "滑动变阻器“一上一下”接入电路，接入的是滑片到下方已接接线柱之间的电阻丝；滑片靠近下方已接接线柱时电阻变小，远离时电阻变大。" }
  ],
  idea: "先根据“滑片右移电流变大”补好变阻器上端导线，再按“最大阻值保护 → 故障排除 → 电压表读数调压 → 图丙读点算电阻”逐步解答。",
  figures: [
    {
      svg: figQ27a,
      caption: "开关已接变阻器右下接线柱，只需补画红线把灯泡右接线柱接到变阻器上方接线柱",
      legend: [{ color: "#e11d48", style: "solid", label: "补画导线（灯右接线柱接变阻器上端）" }]
    },
    {
      svg: figQ27b,
      caption: "图丙横轴每格 0.5V、纵轴每格 0.05A，横轴 2.5V 处对应纵轴 0.25A",
      legend: [{ color: "#e11d48", style: "dashed", label: "正常发光点（U = 2.5V，I = 0.25A）" }]
    }
  ],
  steps: [
    { title: "第（1）问：补画实物导线", work: ["要求滑片向右移时电路电流变大，即滑动变阻器接入电阻变小，应使用滑动变阻器右下接线柱。", "图甲中开关右端已经连在滑动变阻器右下接线柱上，电压表和电流表也都已连好，只需用一根导线将小灯泡右接线柱与滑动变阻器上方任意一个接线柱（左上或右上）相连即可。"] },
    { title: "第（2）问：保护位置与不亮原因", work: ["滑动变阻器接了右下接线柱，闭合开关前应将滑片置于离右下接线柱最远的最左端，使接入阻值最大。", "闭合开关后电流表、电压表均有示数，说明电路是通路且灯泡没有短路（A 项灯泡短路时电压表无示数，B 项灯泡开路时电流表无示数，D 项变阻器短路时电压接近 3V 灯泡会很亮）。灯泡不亮是因为滑动变阻器阻值太大，电路电流和灯泡实际功率太小，选 C。"] },
    { title: "第（3）问：读电压表并确定调滑片方向", work: ["电源电压为 3V，且图甲中电压表接“−”和“3”，所以图乙电压表接的是 $0\\sim3\\,\\text{V}$ 量程，每小格 $0.1\\,\\text{V}$，指针在 2 右边第 2 小格，示数为 $2.2\\,\\text{V}$。", "要测小灯泡正常发光（$2.5\\,\\text{V}$）时的电阻，需把灯泡电压从 $2.2\\,\\text{V}$ 调大到 $2.5\\,\\text{V}$，应增大电流、减小变阻器接入阻值，所以滑片应向右移动。"] },
    { title: "第（4）问：查图丙求电阻并解释曲线弯曲", work: ["小灯泡正常工作时两端电压为额定电压 $2.5\\,\\text{V}$。图丙横轴每格 $0.5\\,\\text{V}$、纵轴每格 $0.05\\,\\text{A}$，图丙横轴 $2.5\\,\\text{V}$ 处对应的纵轴电流是 $0.25\\,\\text{A}$。", "$R=\\dfrac{U}{I}=\\dfrac{2.5\\,\\text{V}}{0.25\\,\\text{A}}=10\\,\\Omega$", "图丙是一条向下弯的曲线，电压越高时灯丝温度越高，计算出的电阻越大，说明灯丝的电阻随温度的升高而增大。"] }
  ],
  check: "在图丙横轴 $1\\,\\text{V}$ 处电流约 $0.13\\,\\text{A}$，此时电阻约 $\\dfrac{1\\,\\text{V}}{0.13\\,\\text{A}}\\approx7.7\\,\\Omega<10\\,\\Omega$，确实验证了温度越高电阻越大。",
  scoring: ["参考分法：第（1）问连线 1 分；第（2）问每空 1 分；第（3）问每空 1 分；第（4）问每空 1 分（共 7 分）。"],
  pitfalls: ["把图丙横轴 2 与 3 之间的刻度看错：0 到 1 之间有 2 格，每格是 $0.5\\,\\text{V}$，所以 2 和 3 中间那条竖线就是 $2.5\\,\\text{V}$。", "看到灯泡不亮就习惯选“灯泡开路”或“灯泡短路”。只要电流表和电压表都有示数，就优先想“滑动变阻器阻值太大，实际功率太小”。"],
  summary: "伏安法测灯电阻抓牢三点：滑片靠下端电阻变小、两表有数灯不亮看变阻器太大、读图先算每格分度值。"
},

"28": {
  keys: [
    { q: "A烧瓶中的金属丝是铜丝，电阻比较小，B烧瓶中的金属丝是镍铬合金丝，电阻比较大", m: "两段金属丝串联，电流和通电时间相同，只比较电阻大小对产热的影响。", at: [[1, "通过两根金属丝的电流和通电时间都相同，B 烧瓶中镍铬合金丝电阻较大"]] },
    { q: "比较水和煤油比热容的大小", m: "比较不同物质吸热本领，要控制两种液体质量相同、吸收的热量相同，所以两瓶加热电阻丝阻值要相等。", at: [[2, "必须控制水和煤油的质量相等，且相同时间内吸收的热量相等"]] },
    { q: "右侧容器外并联一只5Ω电阻", src: "题图右", m: "左侧电阻通过干路电流 $I$，右侧容器内电阻只分得一半电流 $I/2$，电阻都是 5Ω，探究的是电热与电流的关系。", at: [[3, "两透明容器内电阻丝阻值都是 $5\\,\\Omega$，右侧容器外并联了一只 $5\\,\\Omega$ 电阻分流"]] },
    { q: "把右侧并联的两根电阻丝都放入容器内", m: "把右侧两只 5Ω 并联电阻看成一个整体，总电阻为 $2.5\\,\\Omega$，与左侧 $5\\,\\Omega$ 电阻串联，通过两容器的总电流都是 $I$。", at: [[4, "两只 $5\\,\\Omega$ 电阻并联后的总电阻为 $R_{\\text{右}}=\\dfrac{5\\,\\Omega}{2}=2.5\\,\\Omega$"]] }
  ],
  crux: 4,
  answer: "（1）B；电流和通电时间；电阻越大；（2）质量；水；电阻（阻值）；（3）①电流；左侧；电阻和通电时间；电流；②可以；左侧",
  knowledge: [
    { name: "焦耳定律探究实验", content: "电流通过导体产生的热量 $Q=I^2Rt$。探究电热与电阻的关系时，把两电阻串联控制电流和通电时间相同；探究电热与电流的关系时，用等值电阻并在一侧分流控制电阻和通电时间相同。" },
    { name: "比较不同物质比热容的控制变量", content: "比较水和煤油的比热容时，必须控制两种液体的质量相等，且使用阻值相同的电热丝串联加热，保证相同时间内放出（吸收）的热量相同。" }
  ],
  idea: "三问全靠控制变量法与转换法：第（1）问串联控电流看电阻，第（2）问控质量和吸热比升温，第（3）问①看分流比电流、②把右侧两只并联电阻合成 $2.5\\,\\Omega$ 再与左侧 $5\\,\\Omega$ 串联比较。",
  figures: [{
    svg: figQ28,
    caption: "第（3）问②中，左侧 5Ω 与右侧并联后的 2.5Ω 串联，总电流与时间相同、电阻不同",
    legend: [
      { color: "#e11d48", style: "dashed", label: "左侧容器电阻（5Ω，产生热量更多）" },
      { color: "#2563eb", style: "dashed", label: "右侧容器两只并联电阻（等效总电阻 2.5Ω）" }
    ]
  }],
  steps: [
    { title: "第（1）问：探究电热与电阻的关系", work: ["左图中 A 烧瓶（原图金属丝标为锰铜丝，题干写作铜丝，两种材料电阻均小于镍铬合金丝）与 B 烧瓶中的镍铬合金丝串联，通过两根金属丝的电流和通电时间都相同，B 烧瓶中镍铬合金丝电阻较大，由 $Q=I^2Rt$ 可知 B 烧瓶中电阻丝产生的热量多，等质量煤油吸热多，所以 B 烧瓶中温度计示数升高快。", "结论：在电流和通电时间相同的情况下，导体的电阻越大，产生的热量越多。"] },
    { title: "第（2）问：改装成比较水和煤油比热容的实验", work: ["要比较水和煤油比热容的大小，必须控制水和煤油的质量相等，且相同时间内吸收的热量相等。", "因此应把其中一烧瓶中的煤油换成质量相等的水；同时把甲烧瓶（即图中的 A 烧瓶）里的铜丝（原图标为锰铜丝）换成与乙烧瓶（即 B 烧瓶）阻值相等的镍铬合金丝，串联通电时两根电阻丝电阻、电流、时间全相同，产热才相等。"] },
    { title: "第（3）问 ①：探究电热与电流的关系", work: ["右图中两透明容器内电阻丝阻值都是 $5\\,\\Omega$，右侧容器外并联了一只 $5\\,\\Omega$ 电阻分流，使通过左侧容器电阻丝的电流 $I$ 是右侧容器内电阻丝电流（$\\dfrac{I}{2}$）的 2 倍。", "这是控制电阻和通电时间相同、改变电流大小，所以探究的是电流产生的热量跟电流的关系。", "通电一段时间后，左侧电流大，由 $Q=I^2Rt$ 可知左侧容器内电阻丝产生的热量多（U 形管液面高度差更大）。结论：在电阻和通电时间一定的条件下，电流越大，产生的热量越多。"] },
    { title: "第（3）问 ②：两只并联电阻都放入右侧容器", work: ["把右侧并联的两只 $5\\,\\Omega$ 电阻丝都放进右侧密闭容器内后，两只 $5\\,\\Omega$ 电阻并联后的总电阻为 $R_{\\text{右}}=\\dfrac{5\\,\\Omega}{2}=2.5\\,\\Omega$，而左侧容器内电阻为 $R_{\\text{左}}=5\\,\\Omega$。", "整个左侧容器与整个右侧容器是串联的，流过两容器的总电流都是 $I$、通电时间都是 $t$，但等效电阻不同（$5\\,\\Omega>2.5\\,\\Omega$），因此可以探究电流产生的热量跟电阻的关系。", "由 $Q=I^2Rt$ 可得：$Q_{\\text{左}}=I^2\\times5\\,\\Omega\\times t$，$Q_{\\text{右}}=I^2\\times2.5\\,\\Omega\\times t$（也可以把右侧两根电阻产热相加：$2\\times\\left(\\dfrac{I}{2}\\right)^2\\times5\\,\\Omega\\times t=I^2\\times2.5\\,\\Omega\\times t$），所以左侧容器内电阻丝产生的热量多。"], why: "右侧容器里有两根电阻丝，容易误以为“两根一起发热一定比一根多”，实际上每根电流减半后单根产热变为原来的 $\\dfrac{1}{4}$，两根合起来只有原来的 $\\dfrac{1}{2}$。" }
  ],
  scoring: ["参考分法：第（1）问 3 分（每空 1 分）；第（2）问 3 分（每空 1 分）；第（3）问①每空 0.5 分共 2 分，②每空 1 分共 2 分（共 10 分，实际按卷面细则分配）。"],
  pitfalls: ["第（3）问②极易错填“一样多”或“右侧多”。两只 $5\\,\\Omega$ 电阻并联后总电阻变成 $2.5\\,\\Omega$，小于左侧的 $5\\,\\Omega$，串联在干路中总电流相同，电阻大的左侧产热更多，是右侧的 2 倍。", "第（2）问控制液体一样多时要写“质量”相等，不能写“体积”相等（水和煤油密度不同，体积相等时质量不等）。"],
  summary: "焦耳定律实验牢记控制变量：串联比电阻、并联分流比电流；两只等值电阻并联后总电阻减半，串联在干路里产热也减半。"
}

} };
})();
