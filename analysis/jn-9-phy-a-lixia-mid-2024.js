/* 2024年11月济南市历下区九年级上学期期中物理真题卷 · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", INK = "#1f2937", GRAY = "#64748b";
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
  return `<line x1="${x}" y1="${y}" x2="${x + 29}" y2="${y - 15}" stroke="${col}" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="${col}" stroke-width="1.8"/><circle cx="${x + 34}" cy="${y}" r="3" fill="#fff" stroke="${col}" stroke-width="1.8"/>`;
};
const swClosed = (x, y, c) => {
  const col = c || INK;
  return `<line x1="${x}" y1="${y}" x2="${x + 32}" y2="${y}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>${dot(x, y, 2.8, col)}${dot(x + 32, y, 2.8, col)}`;
};
const cell = (x, y, plusLeft) => plusLeft
  ? `<line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + 14}" stroke="${INK}" stroke-width="1.8"/><line x1="${x + 10}" y1="${y - 7}" x2="${x + 10}" y2="${y + 7}" stroke="${INK}" stroke-width="4.2"/>`
  : `<line x1="${x}" y1="${y - 7}" x2="${x}" y2="${y + 7}" stroke="${INK}" stroke-width="4.2"/><line x1="${x + 10}" y1="${y - 14}" x2="${x + 10}" y2="${y + 14}" stroke="${INK}" stroke-width="1.8"/>`;

/* 第 9 题：电位器 a、b 接入与顺时针转动示意图 */
const figQ9 = (() => {
  const cx = 148, cy = 114, rOut = 64, rIn = 46;
  const pt = (r, deg) => [+(cx + r * Math.cos(deg * Math.PI / 180)).toFixed(1), +(cy + r * Math.sin(deg * Math.PI / 180)).toFixed(1)];
  const [ax1, ay1] = pt(rOut, 135), [ax2, ay2] = pt(rIn, 135);
  const [px1, py1] = pt(rOut, 220), [px2, py2] = pt(rIn, 220);
  const [cx1, cy1] = pt(rOut, 45), [cx2, cy2] = pt(rIn, 45);
  const [ra1, ry1] = pt(77, 226), [ra2, ry2] = pt(77, 278);
  const [sTipX, sTipY] = pt(69, 220);
  const arcBlue = `M${ax1},${ay1} A${rOut},${rOut} 0 0 1 ${px1},${py1} L${px2},${py2} A${rIn},${rIn} 0 0 0 ${ax2},${ay2} Z`;
  const arcGray = `M${px1},${py1} A${rOut},${rOut} 0 1 1 ${cx1},${cy1} L${cx2},${cy2} A${rIn},${rIn} 0 1 0 ${px2},${py2} Z`;
  return svg(440, 236,
    `<path d="${arcGray}" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` +
    `<path d="${arcBlue}" fill="#dbeafe" stroke="${BLUE}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<g ${W}>` +
      `<line x1="108" y1="154" x2="84" y2="178"/>` +
      `<line x1="188" y1="154" x2="212" y2="178"/>` +
      `<line x1="148" y1="126" x2="148" y2="196"/>` +
      `<circle cx="148" cy="114" r="12" fill="#fff"/>` +
      `<circle cx="148" cy="114" r="4" fill="${INK}"/>` +
      `<line x1="139" y1="106" x2="${sTipX}" y2="${sTipY}" stroke-width="3"/>` +
    `</g>` +
    dot(84, 178, 4, BLUE) + dot(148, 196, 4, BLUE) + dot(212, 178, 4, INK) +
    `<path d="M${ra1},${ry1} A77,77 0 0 1 ${ra2},${ry2}" fill="none" stroke="${RED}" stroke-width="2.4"/>` +
    head(ra2, ry2, 8, RED, 0.95) +
    it(72, 194, "a", BLUE, 16, "middle") +
    it(148, 218, "b", BLUE, 16, "middle") +
    it(224, 194, "c", INK, 16, "middle") +
    tx(56, 118, "接入段", BLUE, 14, "end") +
    tx(134, 24, "顺时针转动滑片", RED, 14, "middle") +
    tx(222, 62, "电阻体", INK, 14, "start") +
    tx(262, 108, "将 a、b 接入电路：", INK, 14, "start") +
    tx(262, 134, "① 顺时针转，接入段变长", RED, 14, "start") +
    tx(262, 160, "② 接入阻值变大", INK, 14, "start") +
    tx(262, 186, "③ 电流变小，台灯变暗", INK, 14, "start")
  );
})();

/* 第 10 题：图 A 去掉电压表后的并联等效电路图（电源左长正、右短负） */
const figQ10 = svg(440, 238,
  `<g ${W}>` +
    `<path d="M148,204 H64 V46 M346,112 V146 M346,176 V204 H256 M224,204 H158"/>` +
  `</g>` +
  `<path d="M64,46 H196 M224,46 H346 V112" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M64,46 V112 H140 M170,112 H242 M270,112 H346" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M204,112 V144 M204,174 V188 H346" fill="none" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="6 4"/>` +
  cell(148, 204, true) +
  swClosed(224, 204) +
  lamp(210, 46, 14, BLUE) +
  `<circle cx="155" cy="112" r="15" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` +
  lamp(256, 112, 14, RED) +
  `<circle cx="346" cy="161" r="15" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<circle cx="204" cy="159" r="14" fill="#fff" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="5 3"/>` +
  dot(64, 46, 3.6, INK) + dot(346, 112, 3.6, INK) + dot(204, 112, 3, GRAY) + dot(346, 188, 3, GRAY) +
  head(134, 46, 0, BLUE, 0.95) + head(110, 112, 0, RED, 0.95) + head(346, 134, 90, INK, 0.9) +
  tx(136, 190, "+", INK, 15, "middle") + tx(170, 190, "−", INK, 15, "middle") +
  tx(240, 226, "S", INK, 15, "middle") +
  tx(210, 24, "L₁", BLUE, 15, "middle") +
  tx(134, 34, "支路 1", BLUE, 13, "middle") +
  tx(155, 117, "A₂", RED, 15, "middle") +
  tx(256, 90, "L₂", RED, 15, "middle") +
  tx(110, 98, "支路 2", RED, 13, "middle") +
  tx(346, 166, "A₁", INK, 15, "middle") +
  tx(368, 165, "干路", INK, 14, "start") +
  tx(204, 164, "V", GRAY, 14, "middle") +
  tx(118, 164, "V 视作断路", GRAY, 13, "middle")
);

/* 第 12 题：丁图验电器自由电子移动与电流方向示意图 */
const figQ12 = svg(430, 232,
  `<g ${W}>` +
    `<circle cx="148" cy="146" r="46"/>` +
    `<path d="M114,186 L100,214 H196 L182,186"/>` +
    `<rect x="138" y="94" width="20" height="10" fill="#e5e7eb"/>` +
    `<circle cx="148" cy="58" r="8" fill="#f3f4f6"/>` +
    `<path d="M148,66 V148 M148,148 L132,174 M148,148 L164,174"/>` +
    `<path d="M154,48 L336,24 L338,38 L156,62 z" fill="#f3f4f6"/>` +
  `</g>` +
  `<g font-family="Times New Roman, serif" font-size="17" font-weight="700" fill="${BLUE}" text-anchor="middle">` +
    `<text x="198" y="55">−</text><text x="236" y="50">−</text><text x="274" y="45">−</text><text x="312" y="40">−</text>` +
    `<text x="120" y="176">−</text><text x="176" y="176">−</text>` +
  `</g>` +
  tx(254, 16, "毛皮摩擦过的橡胶棒（带负电）", INK, 14, "middle") +
  arrow(82, 74, 82, 162, BLUE, 2.4) +
  tx(72, 110, "自由电子", BLUE, 14, "end") +
  tx(72, 130, "从球到箔", BLUE, 14, "end") +
  arrow(216, 162, 216, 74, RED, 2.4) +
  tx(228, 110, "电流方向", RED, 14, "start") +
  tx(228, 130, "从箔到球", RED, 14, "start") +
  tx(228, 186, "两片金属箔得到电子均带负电", INK, 14, "start") +
  tx(228, 206, "同种电荷相互排斥而张开", INK, 14, "start")
);

/* 第 15 题：实物图整理后的并联等效电路图（电源左负右正，与实物一致） */
const figQ15 = svg(460, 248,
  `<g ${W}>` +
    `<path d="M118,42 H34 V104 M128,42 H194 M226,42 H312 V104"/>` +
  `</g>` +
  `<path d="M312,104 H253 M223,104 H146 M118,104 H34" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M312,104 V166 H254 M222,166 H146 M118,166 H34 V104" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M312,166 V220 H191 M161,220 H34 V166" fill="none" stroke="${GREEN}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  cell(118, 42, false) +
  swClosed(194, 42) +
  `<circle cx="238" cy="104" r="15" fill="#fff" stroke="${BLUE}" stroke-width="2.2"/>` +
  lamp(132, 104, 14, BLUE) +
  swClosed(222, 166, RED) +
  lamp(132, 166, 14, RED) +
  `<circle cx="176" cy="220" r="15" fill="#fff" stroke="${GREEN}" stroke-width="2.2"/>` +
  dot(34, 104, 3.6, INK) + dot(312, 104, 3.6, INK) + dot(34, 166, 3.4, GREEN) + dot(312, 166, 3.4, GREEN) +
  head(270, 42, 0, INK, 0.9) + head(184, 104, 180, BLUE, 0.95) + head(184, 166, 180, RED, 0.95) +
  tx(106, 26, "−", INK, 15, "middle") + tx(140, 26, "+", INK, 15, "middle") +
  tx(210, 24, "S₁（干路）", INK, 14, "middle") +
  tx(238, 109, "A", BLUE, 15, "middle") +
  tx(132, 82, "L₁", BLUE, 15, "middle") +
  tx(238, 150, "S₂", RED, 15, "middle") +
  tx(132, 144, "L₂", RED, 15, "middle") +
  tx(176, 225, "V", GREEN, 15, "middle") +
  tx(324, 108, "支路 1（A 测 L₁）", BLUE, 14, "start") +
  tx(324, 170, "支路 2（S₂ 控 L₂）", RED, 14, "start") +
  tx(324, 224, "测电源电压", GREEN, 14, "start")
);

/* 第 17 题：电动门双开关串联电路补连作图（完全还原原图元件布局与左负右正电源） */
const figQ17 = svg(420, 226,
  `<g ${W}>` +
    `<path d="M74,52 H108 M142,52 H178"/>` +
    `<path d="M214,108 H248 M282,108 H318"/>` +
    `<path d="M74,174 H110 M146,174 H222 M234,174 H318"/>` +
    `<circle cx="128" cy="174" r="18" fill="#fff"/>` +
  `</g>` +
  swOpen(108, 52) +
  swOpen(248, 108) +
  `<line x1="222" y1="166" x2="222" y2="182" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="234" y1="158" x2="234" y2="190" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M318,174 H370 V108 H318 M214,108 H196 V52 H178 M74,52 H44 V174 H74" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
  tx(128, 180, "M", INK, 18, "middle") +
  tx(125, 76, "S₁", INK, 16, "middle") +
  tx(265, 132, "S₂", INK, 16, "middle") +
  tx(210, 158, "−", INK, 15, "middle") + tx(248, 158, "+", INK, 15, "middle")
);

/* 第 18 题：电子垃圾桶内部电路图 */
const figQ18 = svg(440, 232,
  `<g ${W}>` +
    `<path d="M148,192 H64 V124 M376,124 V192 H276 M242,192 H158"/>` +
  `</g>` +
  `<path d="M64,124 V54 H202 M238,54 H376 V124" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M64,124 H116 M150,124 H222 M288,124 H376" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  cell(148, 192, true) +
  swOpen(242, 192) +
  `<circle cx="220" cy="54" r="18" fill="#fff" stroke="${BLUE}" stroke-width="2.2"/>` +
  swOpen(116, 124, RED) +
  `<rect x="222" y="113" width="66" height="22" fill="#fff" stroke="${RED}" stroke-width="2.2"/>` +
  dot(64, 124, 3.6, INK) + dot(376, 124, 3.6, INK) +
  tx(136, 178, "+", INK, 15, "middle") + tx(170, 178, "−", INK, 15, "middle") +
  tx(259, 218, "S₂（干路总开关）", INK, 14, "middle") +
  tx(220, 60, "M", BLUE, 18, "middle") +
  tx(220, 26, "电动机（吹风支路）", BLUE, 14, "middle") +
  tx(133, 148, "S₁", RED, 15, "middle") +
  it(255, 129, "R", RED, 16, "middle") +
  tx(255, 154, "加热电阻支路", RED, 14, "middle")
);

/* 第 20 题：图乙 Rx-油量图像精确双读点图解 */
const figQ20 = (() => {
  const gx = (v) => +(62 + (v - 35) * 19).toFixed(1);
  const gy = (r) => +(220 - (r - 10) * 3.2).toFixed(1);
  const vLines = Array.from({ length: 18 }, (_, i) => `<line x1="${gx(35 + i)}" y1="${gy(65)}" x2="${gx(35 + i)}" y2="220"/>`).join("");
  const hLines = Array.from({ length: 12 }, (_, i) => `<line x1="62" y1="${gy(10 + i * 5)}" x2="${gx(52)}" y2="${gy(10 + i * 5)}"/>`).join("");
  // 精确穿过 (35,43.5), (36,40), (40,30), (45,22.2), (47,20), (50,17), (52,15)
  const curve = `M${gx(35)},${gy(43.5)} C${gx(35.5)},${gy(41.6)} ${gx(35.8)},${gy(40.6)} ${gx(36)},${gy(40)} C${gx(37.4)},${gy(35.8)} ${gx(38.6)},${gy(32.8)} ${gx(40)},${gy(30)} C${gx(42.2)},${gy(26.2)} ${gx(44.8)},${gy(22.4)} ${gx(47)},${gy(20)} C${gx(48.8)},${gy(18.1)} ${gx(50.5)},${gy(16.4)} ${gx(52)},${gy(15)}`;
  return svg(440, 264,
    `<g stroke="#cbd5e1" stroke-width="1">${vLines}${hLines}</g>` +
    `<g ${W}><path d="M62,220 V26 M62,220 H404"/><path d="${curve}" stroke-width="2.2"/></g>` +
    head(62, 20, -90, INK) + head(410, 220, 0, INK) +
    `<path d="M62,${gy(40)} H${gx(36)} V220" fill="none" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>` +
    `<path d="M62,${gy(20)} H${gx(47)} V220" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="6 4"/>` +
    dot(gx(36), gy(40), 4.6, BLUE) + dot(gx(47), gy(20), 4.6, RED) +
    tx(gx(36) + 10, gy(40) - 10, "(36L, 40Ω)", BLUE, 14, "start") +
    tx(gx(47) + 8, gy(20) - 10, "(47L, 20Ω)", RED, 14, "start") +
    [20, 30, 40, 50, 60].map((r) => tx(54, gy(r) + 5, r, r === 40 ? BLUE : r === 20 ? RED : INK, 13, "end")).join("") +
    tx(gx(35) - 3, 238, "35", INK, 13, "middle") +
    tx(gx(36) + 1, 238, "36", BLUE, 13, "middle") +
    tx(gx(40), 238, "40", INK, 13, "middle") +
    tx(gx(45), 238, "45", INK, 13, "middle") +
    tx(gx(47), 238, "47", RED, 13, "middle") +
    tx(gx(50), 238, "50", INK, 13, "middle") +
    it(74, 30, 'R<tspan font-size="11" dy="4">x</tspan><tspan dy="-4" font-style="normal">/Ω</tspan>', INK, 15, "start") +
    tx(428, 254, "油量/L", INK, 14, "end")
  );
})();

/* 第 21 题：盐水温度随时间变化的描点图像 */
const figQ21 = (() => {
  const gx = (t) => +(64 + t * 40).toFixed(1);
  const gy = (c) => +(220 - (c - 30) * 2.5).toFixed(1);
  const vLines = Array.from({ length: 17 }, (_, i) => `<line x1="${gx(i * 0.5)}" y1="${gy(100)}" x2="${gx(i * 0.5)}" y2="220"/>`).join("");
  const hLines = Array.from({ length: 15 }, (_, i) => `<line x1="64" y1="${gy(30 + i * 5)}" x2="${gx(8)}" y2="${gy(30 + i * 5)}"/>`).join("");
  const pts = [[0, 32], [1, 50.1], [2, 64.9], [3, 79.1], [4, 89.1], [5, 98], [6, 99.8], [7, 99.8], [8, 99.8]];
  // Catmull-Rom 转为三次贝塞尔，确保光滑曲线精确经过前 7 个数据点
  const P = pts.slice(0, 7).map(([t, c]) => [gx(t), gy(c)]);
  let curve = `M${P[0][0]},${P[0][1]}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    const c1x = +(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1), c1y = +(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1);
    const c2x = +(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1), c2y = +(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1);
    curve += ` C${c1x},${c1y} ${c2x},${c2y} ${p2[0]},${p2[1]}`;
  }
  curve += ` H${gx(8)}`;
  return svg(440, 272,
    `<g stroke="#cbd5e1" stroke-width="1">${vLines}${hLines}</g>` +
    `<g ${W}><path d="M64,220 V24 M64,220 H404"/></g>` +
    head(64, 18, -90, INK) + head(410, 220, 0, INK) +
    `<path d="M${gx(6)},${gy(99.8)} V220" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
    `<path d="${curve}" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
    pts.map(([t, c]) => dot(gx(t), gy(c), 3.8, RED)).join("") +
    [30, 40, 50, 60, 70, 80, 90, 100].map((c) => tx(56, gy(c) + 5, c, INK, 13, "end")).join("") +
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map((t) => tx(gx(t), 238, t, t === 6 ? BLUE : INK, 13, "middle")).join("") +
    tx(76, 30, "温度/℃", INK, 14, "start") +
    tx(428, 260, "时间/min", INK, 14, "end") +
    tx(308, 74, "沸点 99.8℃", RED, 14, "start") +
    tx(308, 94, "沸腾时温度不变", RED, 13, "start") +
    tx(296, 198, "6min 开始沸腾", BLUE, 13, "end")
  );
})();

/* 第 23 题：图丙实物电路补连完整图（接线柱在铭牌数字下方，确保导线零压数字、零交叉、零盖线） */
const figQ23 = (() => {
  const meter = (x, y, sym, labels) => {
    const xs = [x + 18, x + 46, x + 74];
    return `<g>` +
      `<rect x="${x}" y="${y}" width="92" height="78" rx="4" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
      `<rect x="${x + 8}" y="${y + 7}" width="76" height="36" fill="#fff" stroke="${INK}" stroke-width="1.3"/>` +
      `<path d="M${x + 18},${y + 24} Q${x + 46},${y + 8} ${x + 74},${y + 24}" fill="none" stroke="${INK}" stroke-width="1.4"/>` +
      `<line x1="${x + 46}" y1="${y + 39}" x2="${x + 34}" y2="${y + 18}" stroke="${INK}" stroke-width="1.5"/>` +
      tx(x + 62, y + 38, sym, INK, 15, "middle") +
      xs.map((cx, i) => tx(cx, y + 57, labels[i], INK, 12, "middle") + `<circle cx="${cx}" cy="${y + 68}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`).join("") +
    `</g>`;
  };
  return svg(460, 334,
    /* 电池盒（左负右正） */
    `<rect x="92" y="30" width="104" height="34" rx="3" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
    `<rect x="112" y="37" width="30" height="18" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>` +
    `<rect x="146" y="37" width="30" height="18" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>` +
    `<rect x="142" y="42" width="4" height="8" fill="${INK}"/>` +
    `<rect x="176" y="42" width="4" height="8" fill="${INK}"/>` +
    tx(98, 22, "−", INK, 15, "middle") + tx(190, 22, "+", INK, 15, "middle") +
    /* 开关（右上） */
    `<rect x="292" y="42" width="76" height="22" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
    `<line x1="306" y1="51" x2="344" y2="30" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
    /* 定值电阻 R（中上） */
    `<rect x="196" y="120" width="76" height="24" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
    `<rect x="216" y="108" width="36" height="14" rx="4" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="M208,132 L216,116 M260,132 L252,116" stroke="${INK}" stroke-width="1.8"/>` +
    it(234, 100, "R", INK, 17, "middle") +
    /* 电流表（左下）与电压表（中下），中间通道留宽 */
    meter(26, 154, "A", ["−", "0.6", "3"]) +
    meter(166, 212, "V", ["−", "3", "15"]) +
    /* 滑动变阻器（右下） */
    `<rect x="318" y="168" width="122" height="7" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
    `<rect x="326" y="186" width="106" height="28" rx="3" fill="#9ca3af" stroke="${INK}" stroke-width="1.8"/>` +
    `<path d="${Array.from({ length: 14 }, (_, i) => `M${334 + i * 7},187 V213`).join(" ")}" stroke="#374151" stroke-width="1.2"/>` +
    `<rect x="366" y="161" width="24" height="16" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>` +
    `<line x1="378" y1="177" x2="378" y2="186" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M326,214 V228 M432,214 V228" stroke="${INK}" stroke-width="2"/>` +
    /* 原有黑色导线（5 根，全部避开电表数字与外壳，且与红线完全不交叉） */
    `<g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="M98,50 C26,50 12,164 12,238 C12,250 44,250 44,222"/>` +
      `<path d="M72,222 V254 C72,264 126,264 132,214 C138,164 168,136 208,132"/>` +
      `<path d="M184,280 V298 C184,306 146,306 146,276 C146,212 178,158 208,132"/>` +
      `<path d="M260,132 C292,150 302,226 326,226"/>` +
      `<path d="M190,50 C236,60 270,54 306,52"/>` +
    `</g>` +
    /* 补画红色导线（2 根：① 电压表“3”→ R 右端，走黑线左侧零交叉；② 开关右端 → 变阻器右上） */
    `<g fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="M212,280 V310 H272 V196 C272,164 268,144 260,132"/>` +
      `<path d="M354,52 H434 V171"/>` +
    `</g>` +
    /* 接线柱实心点 */
    [[98, 50], [190, 50], [306, 52], [354, 52], [208, 132], [260, 132], [322, 171], [434, 171], [326, 226], [432, 226]].map(([x, y]) => dot(x, y, 4)).join("") +
    dot(44, 222, 4) + dot(72, 222, 4) + dot(184, 280, 4) + dot(212, 280, 4, RED) +
    tx(286, 304, "①", RED, 18, "start") +
    tx(446, 114, "②", RED, 18, "middle")
  );
})();

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-lixia-mid-2024"] = { q: {

"1": {
  keys: [
    { q: "得出电流与电压、电阻之间关系", m: "这条规律是欧姆定律，找发现欧姆定律的科学家。", at: [["D", "得出了电流与电压、电阻之间的定量关系"]] },
    { goal: true, q: "科学家是", m: "对应四位物理学家的核心贡献。" }
  ],
  answer: "D",
  knowledge: [
    { name: "欧姆定律与物理学史", content: "德国物理学家欧姆通过大量实验，总结出导体中电流与导体两端电压、导体电阻之间的定量关系（$I=\\dfrac{U}{R}$）。后人为纪念他，把电阻的单位命名为欧姆（$\\Omega$）。" }
  ],
  idea: "直接对应四位电学家的核心贡献，找出得出欧姆定律（电流与电压、电阻之间关系）的科学家。",
  options: [
    { key: "A", correct: false, reason: "焦耳的主要贡献是总结了电流热效应的规律（焦耳定律），并测定了热功当量，没有得出电流与电压、电阻的关系。" },
    { key: "B", correct: false, reason: "伏特的主要贡献是发明了伏打电池，电压的单位以他命名，没有得出电流与电压、电阻的关系。" },
    { key: "C", correct: false, reason: "库仑的主要贡献是发现了电荷间相互作用的规律（库仑定律），电荷量的单位以他命名，没有得出欧姆定律。" },
    { key: "D", correct: true, reason: "欧姆经历了大量实验探索，得出了电流与电压、电阻之间的定量关系，即欧姆定律。" }
  ],
  summary: "记住常见电学家与物理量单位的对应：欧姆对应欧姆定律与电阻，焦耳对应焦耳定律与能量，伏特对应电压，库仑对应电荷量。"
},

"2": {
  keys: [
    { q: "夫近水则寒，近火则温，远之渐微", m: "靠近低温的水变冷、靠近高温的火变暖，这是由温度差引起的热传递。", at: [["idea", "靠温度差把内能从高温物体传给低温物体，属于**热传递**"]] },
    { q: "改变物体内能方式相同", m: "从四个选项里找出同样通过热传递改变内能的例子。", at: [["A", "属于热传递"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "做功和热传递都可以改变物体的内能。做功的本质是其他形式的能与内能之间的**转化**（如摩擦生热）；热传递的本质是内能从高温物体向低温物体的**转移**。" }
  ],
  idea: "先判断古文说的是哪一种方式：靠近冰冷的水觉得凉、靠近火觉得暖，靠温度差把内能从高温物体传给低温物体，属于**热传递**。再逐项判断四个选项分别是做功还是热传递。",
  options: [
    { key: "A", correct: true, reason: "热水暖手时，热量从温度高的热水传递到温度低的手，使手的内能增大，属于热传递，与题干方式相同。" },
    { key: "B", correct: false, reason: "钻木取火是通过木头之间克服摩擦做功，把机械能转化为内能，属于做功改变内能，不是热传递。" },
    { key: "C", correct: false, reason: "搓手取暖是两只手相互摩擦做功，把机械能转化为内能，属于做功改变内能，不是热传递。" },
    { key: "D", correct: false, reason: "擦燃火柴是火柴头与火柴盒摩擦做功，使火柴头内能增大、温度升高达到着火点，属于做功改变内能，不是热传递。" }
  ],
  summary: "判断改变内能的方式：有摩擦、压缩、敲打等能量转化过程的是做功；仅靠接触或靠近高温、低温物体发生能量转移的是热传递。"
},

"3": {
  keys: [
    { q: "水在调节体温方面起到了重要作用", m: "调节体温要求环境冷热变化时，体温不容易跟着大幅升降。", at: [["C", "水的温度不容易发生剧烈变化"]] },
    { q: "原因之一是水具有较大的", m: "找能反映物质吸热或放热时温度变化快慢的物理量。", at: [["idea", "吸热或放热时温度不易剧烈变化，对应的物理量是**比热容**"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "水的比热容较大的应用", content: "比热容反映物质吸热或放热的本领。水的比热容为 $4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，在常见物质中较大；相同质量的水吸收或放出相同热量时，温度变化较小，因此常用来调节气温、调节体温或做冷却剂。" }
  ],
  idea: "人体内水分很多，外界气温升高或降低时，水分吸热或放热时温度不易剧烈变化，对应的物理量是**比热容**。",
  options: [
    { key: "A", correct: false, reason: "密度反映单位体积物质的质量大小，决定物体的轻重和浮沉，与调节体温没有直接关系。" },
    { key: "B", correct: false, reason: "温度表示物体的冷热程度，是物体所处的热学状态，不是水这种物质特有的性质。" },
    { key: "C", correct: true, reason: "水的比热容较大，质量相同的条件下，吸收或放出较多热量时水的温度不容易发生剧烈变化，能帮助人体维持体温稳定。" },
    { key: "D", correct: false, reason: "热值反映燃料完全燃烧释放热量的本领，水不能燃烧，没有热值。" }
  ],
  summary: "凡是利用水“降温慢、升温慢、保温、冷却、调节气温或体温”的例子，本质都是利用水的比热容较大。"
},

"4": {
  keys: [
    { q: "当杯中的水位达到A处时，水位器会发出音乐声", m: "水位没到 A 处时电路断开不响，水位到了 A 处就把电路接通发声。", at: [["B", "水位未到 A 处时两触点断开、电路不通；水位达到 A 处时水把两触点接通"]] },
    { q: "两个金属触点之间有缺口，与电源和发音器串联", src: "题图", m: "触点处于电路通断的控制位置，不是提供电能也不是消耗电能的元件。", at: [["idea", "控制着整个电路什么时候通、什么时候断"]] },
    { goal: true, q: "两个金属触点的作用相当于", m: "在电路的四个基本组成里找控制通断的元件。" }
  ],
  answer: "B",
  knowledge: [
    { name: "电路的基本组成", content: "最基本的电路由电源（提供电能）、用电器（消耗电能）、开关（控制电路的通断）和导线（连接电路、输送电流）四部分组成。日常饮用水含有杂质，属于导体。" }
  ],
  idea: "看图里 A 处两个金属触点的作用：它们控制着整个电路什么时候通、什么时候断。控制电路通断的元件就是**开关**。",
  options: [
    { key: "A", correct: false, reason: "导线始终把元件连在一起用来输送电流，不能控制电路的断开与接通。" },
    { key: "B", correct: true, reason: "日常饮用水能够导电。水位未到 A 处时两触点断开、电路不通；水位达到 A 处时水把两触点接通，发音器工作，所以两个金属触点相当于开关。" },
    { key: "C", correct: false, reason: "用电器是消耗电能的元件。题图里的用电器是虚线框里的发音器，不是杯口的两个金属触点。" },
    { key: "D", correct: false, reason: "电源是提供电能的装置。题图里的电源画在虚线框顶部，不是杯口的两个金属触点。" }
  ],
  summary: "判断生活中某个装置相当于电路的哪个元件，关键看它的作用：供电是电源，耗电是用电器，控制通断是开关。"
},

"5": {
  keys: [
    { q: "形成高压气体冲开爆破片从泄气孔喷出，炸开岩体", m: "高压气体膨胀对外做功，把内能转化为机械能。", at: [[1, "把气体的**内能转化为机械能**"]] },
    { q: "与其涉及的能量转化过程相同", m: "汽油机四个冲程里，把内能转化为机械能的是做功冲程。", at: [[1, "对应汽油机的**做功冲程**"]] },
    { q: "四个冲程图的气门开闭、火花塞火花与活塞运动方向", src: "选项 A～D 配图", m: "做功冲程的特征是两气门都关闭、火花塞产生电火花、活塞向下运动。", at: [["C", "两气门都关闭，顶部火花塞产生电火花，活塞向下运动"]] }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "汽油机的四个冲程及能量转化", content: "吸气冲程（进气门开、活塞向下）；压缩冲程（两气门关、活塞向上，**机械能转化为内能**）；做功冲程（两气门关、火花塞点火、活塞向下，**内能转化为机械能**）；排气冲程（排气门开、活塞向上）。" }
  ],
  idea: "先判断二氧化碳爆破时的能量转化，再对照四张图的气门开闭和活塞箭头方向，认出每个选项分别是什么冲程。",
  steps: [
    { title: "判断爆破过程的能量转化", work: ["液态二氧化碳迅速汽化形成高压气体，高压气体膨胀冲开爆破片、炸开岩体，对外做功，把气体的**内能转化为机械能**，对应汽油机的**做功冲程**。"] },
    { title: "看图识别汽油机四个冲程", work: ["识别冲程只看两处：气门有没有打开，活塞箭头向上还是向下。做功冲程必须同时满足“进气门和排气门都关闭”且“活塞向下运动”。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "A 图中左侧进气门打开、右侧排气门关闭，活塞向下运动，空气和汽油混合物进入气缸，是吸气冲程，没有内能转化为机械能的过程。" },
    { key: "B", correct: false, reason: "B 图中两个气门都关闭，活塞向上运动，压缩气缸内气体，是压缩冲程，把机械能转化为内能，与题干转化方向相反。" },
    { key: "C", correct: true, reason: "C 图中两气门都关闭，顶部火花塞产生电火花，活塞向下运动，是做功冲程，把燃气的内能转化为活塞的机械能，与题干能量转化相同。" },
    { key: "D", correct: false, reason: "D 图中左侧进气门关闭、右侧排气门打开，活塞向上运动，把废气排出气缸，是排气冲程，没有内能转化为机械能的过程。" }
  ],
  pitfalls: ["容易把 B 压缩冲程和 C 做功冲程弄混。压缩冲程和做功冲程都是两气门关闭，区别在于压缩冲程活塞**向上**、无电火花，做功冲程活塞**向下**、火花塞有电火花。"],
  summary: "判断汽油机冲程两步走：一气门开看左右（左吸右排），两气门关看活塞（上压下做功）。"
},

"6": {
  keys: [
    { q: "采用了水浴法对冰加热", m: "水浴法是用烧杯里的水给试管里的物质加热，标准大气压下水的最高温度只有 100℃。", at: [[1, "标准大气压下烧杯中水的温度最高只能达到 $100\\,^\\circ\\text{C}$"]] },
    { q: "探究表格中物质沸腾的特点", m: "液体要沸腾必须同时满足达到沸点和继续吸热两个条件。", at: [[1, "液体沸腾需要同时满足两个条件：温度达到沸点，并且能够继续吸热"]] },
    { q: "酒精沸点 78℃，水沸点 100℃，煤油沸点 150℃", src: "题干表格", m: "只有沸点低于 100℃ 的物质，才能在达到沸点后继续从 100℃ 的水中吸热而沸腾。", at: [[2, "酒精的沸点 $78\\,^\\circ\\text{C}$ 低于烧杯中沸水的 $100\\,^\\circ\\text{C}$"]] }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "液体沸腾的条件", content: "液体沸腾必须同时满足两个条件：①温度达到沸点；②继续吸收热量。热传递发生的前提是存在**温度差**，温度相同时不能继续吸热。" }
  ],
  idea: "先抓住烧杯里水的最高温度是 $100\\,^\\circ\\text{C}$，再拿表格里三种液体的沸点分别和 $100\\,^\\circ\\text{C}$ 比较：只有沸点**低于** $100\\,^\\circ\\text{C}$ 的液体才能在达到沸点后继续吸热。",
  steps: [
    { title: "确定水浴加热的温度上限", work: ["液体沸腾需要同时满足两个条件：温度达到沸点，并且能够继续吸热。", "在标准大气压下，烧杯中水的沸点是 $100\\,^\\circ\\text{C}$，沸腾后温度保持不变，所以标准大气压下烧杯中水的温度最高只能达到 $100\\,^\\circ\\text{C}$。"] },
    { title: "对比三种物质的沸点", work: ["酒精的沸点 $78\\,^\\circ\\text{C}$ 低于烧杯中沸水的 $100\\,^\\circ\\text{C}$，试管内的酒精升到 $78\\,^\\circ\\text{C}$ 后，仍比烧杯里的水温度低，能继续吸热，因此可以沸腾。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "酒精的沸点是 $78\\,^\\circ\\text{C}$，低于水的沸点 $100\\,^\\circ\\text{C}$。酒精达到 $78\\,^\\circ\\text{C}$ 后仍存在温度差，可以继续从水中吸热而沸腾，能采用水浴加热。" },
    { key: "B", correct: false, reason: "水的沸点也是 $100\\,^\\circ\\text{C}$。试管中的水最多升温到 $100\\,^\\circ\\text{C}$，此时与烧杯中 $100\\,^\\circ\\text{C}$ 的水没有温度差，无法继续吸热，所以不能沸腾。" },
    { key: "C", correct: false, reason: "煤油的沸点是 $150\\,^\\circ\\text{C}$，高于水的最高温度 $100\\,^\\circ\\text{C}$，煤油连沸点都达不到，不能沸腾。" },
    { key: "D", correct: false, reason: "水和煤油都不能通过水浴加热沸腾，只有酒精可以。" }
  ],
  pitfalls: ["容易误以为烧杯里的水沸腾了，试管里的水也跟着沸腾。记住达到沸点不等于就能沸腾，没有温度差就无法继续吸热。"],
  summary: "烧杯套试管加热要让试管内液体沸腾，外层液体的沸点必须严格高于内层液体的沸点。"
},

"7": {
  keys: [
    { q: "用毛皮分别摩擦“章鱼”及塑料管", m: "塑料“章鱼”和塑料管都是塑料材质，分别与毛皮摩擦后会带上同种电荷。", at: [["B", "都是塑料制品，分别与毛皮摩擦后都带上同种电荷"]] },
    { q: "将“章鱼”抛到塑料管上方，“章鱼”就在空中“游动”起来了", m: "“章鱼”能浮在空中不落下来，说明受到塑料管向上的排斥力，同种电荷相互排斥。", at: [["D", "受到塑料管向上的**排斥**力"], ["B", "“章鱼”能悬浮在塑料管上方"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "摩擦起电的实质与电荷间相互作用", content: "摩擦起电的实质是**电子的转移**，并不是创造了电荷。电荷间的相互作用规律：同种电荷相互排斥，异种电荷相互吸引。" }
  ],
  idea: "先由摩擦起电的实质排除“创造新电荷”，再用“章鱼”能悬浮在空中和塑料条散开的现象，结合“同种电荷相互排斥”逐项判断。",
  options: [
    { key: "A", correct: false, reason: "摩擦起电的实质是电子从一个物体转移到另一个物体，并不会创造出新的电荷。" },
    { key: "B", correct: true, reason: "“章鱼”和塑料管都是塑料制品，分别与毛皮摩擦后都带上同种电荷（负电）；且“章鱼”能悬浮在塑料管上方，说明“章鱼”与塑料管相互排斥，一定带有同种电荷。" },
    { key: "C", correct: false, reason: "“章鱼”的各塑料条彼此张开，是因为各塑料条带有**同种**电荷，相互排斥，不是带有异种电荷。" },
    { key: "D", correct: false, reason: "“章鱼”悬浮在塑料管上方“游动”，是因为受到塑料管向上的**排斥**力来抵消重力，不是受到塑料管的吸引。" }
  ],
  summary: "物体之间相互排斥时，一定带有同种电荷；相互吸引时，可能是异种电荷，也可能是一个带电体吸引轻小不带电物体。"
},

"8": {
  keys: [
    { q: "“霜”的形成", src: "选项 A", m: "空气中气态水蒸气直接变成固态小冰晶，是凝华，要放热。", at: [["A", "是凝华现象，凝华需要**放热**"]] },
    { q: "“露”的形成", src: "选项 B", m: "空气中气态水蒸气遇冷变成液态小水珠，是液化，要放热。", at: [["B", "是**液化**现象，需要放热"]] },
    { q: "“雾”的形成", src: "选项 C", m: "空气中气态水蒸气遇冷变成悬浮的液态小水滴，是液化，要放热。", at: [["C", "是**液化**现象，需要**放热**"]] },
    { q: "“冰”的形成", src: "选项 D", m: "液态的水遇冷变成固态的冰，是凝固，要放热。", at: [["D", "是凝固现象，凝固需要放热"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "六种物态变化及吸放热", content: "熔化（固→液）、汽化（液→气）、升华（固→气）需要**吸热**；凝固（液→固）、液化（气→液）、凝华（气→固）需要**放热**。" }
  ],
  idea: "判断自然现象的物态变化，每一项都查两件事：先看物质从什么状态变成什么状态（定名称），再查这个过程是吸热还是放热。",
  options: [
    { key: "A", correct: false, reason: "“霜”是空气中的水蒸气遇冷直接变成固态小冰晶，是凝华现象，凝华需要**放热**，不是吸热。" },
    { key: "B", correct: false, reason: "“露”是空气中的水蒸气遇冷变成液态小水珠，是**液化**现象，需要放热，不是汽化现象。" },
    { key: "C", correct: false, reason: "“雾”是空气中的水蒸气遇冷变成悬浮在空中的小水滴，是**液化**现象，需要**放热**，不是熔化吸热。" },
    { key: "D", correct: true, reason: "“冰”是液态的水遇冷变成固态的冰，是凝固现象，凝固需要放热，名称和吸放热都正确。" }
  ],
  summary: "记牢常见自然现象：雨、露、雾、白气是液化放热；霜、雪、雾凇、窗花是凝华放热；结冰是凝固放热。"
},

"9": {
  keys: [
    { q: "利用电位器调节亮度的小台灯", m: "电位器相当于滑动变阻器，与台灯串联；电位器接入阻值越大，电流越小，台灯越暗。", at: [[1, "电位器与台灯**串联**在电路中"]] },
    { q: "a、c分别与弧形电阻体的两端相连，b与旋钮滑片相连", m: "只有一端接 b、另一端接 a 或 c 才能调阻值；接 a、c 会把整段电阻体都接进电路，阻值不变。", at: [[2, "接 a、b 时，接入电路的是 a 端到滑片之间的左段电阻体"], ["C", "整段弧形电阻体全部接入电路"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "电位器（旋转式滑动变阻器）的原理", content: "电位器通过转动滑片改变接入电路中电阻体的**长度**，从而改变接入电路的电阻大小，进而改变串联电路中的电流和台灯的亮度。" }
  ],
  idea: "先看电位器与台灯串联，再根据题图乙确定接入哪两个接线柱对应哪一段弧形电阻体，最后看顺时针或逆时针转动时这一段是变长还是变短。",
  figures: [
    {
      svg: figQ9,
      caption: "将 a、b 接入电路时，顺时针转动旋钮，滑片向 c 端移动，左段接入的电阻体变长，台灯变暗",
      legend: [
        { color: "#2563eb", style: "solid", label: "将 a、b 接入电路时的有效电阻段" },
        { color: "#e11d48", style: "solid", label: "旋钮顺时针转动方向" }
      ]
    }
  ],
  steps: [
    { title: "明确电阻变化对亮度的影响", work: ["电位器与台灯**串联**在电路中。电位器接入电路的电阻变大时，电路总电阻变大，电流变小，台灯变暗；接入电阻变小时，电流变大，台灯变亮。"] },
    { title: "看图乙确定各接法的接入段", work: ["接 a、b 时，接入电路的是 a 端到滑片之间的左段电阻体（图中蓝色段）；顺时针转动滑片时，滑片远离 a 端，接入段变长，阻值变大，台灯变暗；逆时针转动滑片时，滑片靠近 a 端，接入段变短，阻值变小，台灯变亮。", "接 b、c 时，接入电路的是滑片到 c 端之间的右段电阻体；逆时针转动滑片时，滑片远离 c 端，接入段变长，阻值变大，台灯变暗。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "将 a、b 接入电路时，逆时针转动旋钮，滑片向 a 端靠近，接入电路的电阻体变短、电阻变小、电流变大，台灯应变**亮**。" },
    { key: "B", correct: false, reason: "将 b、c 接入电路时，逆时针转动旋钮，滑片远离 c 端，接入电路的电阻体变长、电阻变大、电流变小，台灯应变**暗**。" },
    { key: "C", correct: false, reason: "将 a、c 接入电路时，整段弧形电阻体全部接入电路，相当于一个定值电阻。转动旋钮不能改变接入阻值，台灯亮度**不变**。" },
    { key: "D", correct: true, reason: "将 a、b 接入电路时，顺时针转动旋钮，滑片远离 a 端，接入电阻体变长、阻值变大、电流变小，台灯变暗。" }
  ],
  pitfalls: ["容易记成“顺时针一定变亮”。顺时针是变亮还是变暗，完全取决于接的是 a、b 还是 b、c，每次都要对着图看接入的那一段是变长还是变短。"],
  summary: "电位器题两步法：先用笔描出两个接线柱之间连入电路的弧段，再看转动旋钮时这段弧变长还是变短。"
},

"10": {
  keys: [
    { q: "L₁与L₂并联", m: "去掉电压表后，电流要有两条互不影响的支路分别经过 L₁ 和 L₂。", at: [[1, "电流在左上节点分成两条支路"]] },
    { q: "电流表A₂测通过L₂的电流", m: "电流表 A₂ 必须与 L₂ 串联在同一条支路上，不能在干路上。", at: [[1, "电流表 $\\text{A}_2$ 与 $\\text{L}_2$ 串联在同一条支路上"]] },
    { q: "四个选项的电路连接图", src: "选项 A～D 配图", m: "分析电路连接时，把电压表当作断路去掉，把电流表当作导线看清电流路径。", at: [["idea", "把电压表当成断路拿掉，把电流表当成导线"]] }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "用去表法识别串并联电路", content: "判断含电表电路的连接方式时，先把**电压表视作断路**（直接擦掉）、把**电流表视作导线**，再从电源正极出发沿导线追踪电流路径：只有一条路是串联，分成多条路再汇合是并联；电流表与谁串联就测通过谁的电流。" }
  ],
  idea: "用去表法逐个检查四个选项：先把电压表当成断路拿掉，把电流表当成导线，从电源正极出发追踪电流路径，看 $\\text{L}_1$ 与 $\\text{L}_2$ 是否并联、$\\text{A}_2$ 是否只和 $\\text{L}_2$ 串联。",
  figures: [
    {
      svg: figQ10,
      caption: "图 A 去掉电压表后的并联路径：电流从左正极出发分两条支路，A₂ 只测 L₂ 的电流",
      legend: [
        { color: "#2563eb", style: "solid", label: "支路 1：经过灯泡 L₁" },
        { color: "#e11d48", style: "solid", label: "支路 2：经过电流表 A₂ 与灯泡 L₂" },
        { color: "#64748b", style: "dashed", label: "电压表 V（分析电流路径时视作断路）" }
      ]
    }
  ],
  steps: [
    { title: "分析图 A 的电流路径", work: ["图 A 底部电源左长右短（左正右负）。把电压表 V 当作断路去掉，闭合开关 S 后，电流从电源左端正极向上出发，电流在左上节点分成两条支路：一条向右经 $\\text{L}_1$ 到右侧节点；另一条向下经电流表 $\\text{A}_2$、再向右经 $\\text{L}_2$ 到右侧节点。", "两条支路汇合后一起向下经过干路电流表 $\\text{A}_1$ 和开关 S 回到电源负极。因此 $\\text{L}_1$ 与 $\\text{L}_2$ 并联，电流表 $\\text{A}_2$ 与 $\\text{L}_2$ 串联在同一条支路上，测通过 $\\text{L}_2$ 的电流。"] },
    { title: "对比排除 B、C、D", work: ["图 B 去掉右侧电压表 V 后，电流从左节点分两路：一路经 $\\text{L}_1$ 到中间节点，另一路经 $\\text{A}_1$ 绕到右侧再向左经 $\\text{L}_2$ 到中间节点，汇合后一起流过 $\\text{A}_2$，所以图 B 中 $\\text{A}_2$ 在**干路**上测总电流。", "图 C 去掉 $\\text{V}_1$、$\\text{V}_2$ 后只剩一条路，两灯串联；图 D 中间有一根竖直导线直接连在开关和底部导线之间，闭合开关 S 会导致电源短路。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "去掉电压表 V 后，$\\text{L}_1$ 与 $\\text{L}_2$ 并联，$\\text{A}_2$ 串联在 $\\text{L}_2$ 支路中测通过 $\\text{L}_2$ 的电流，$\\text{A}_1$ 在干路中测总电流，完全符合要求。" },
    { key: "B", correct: false, reason: "去掉电压表 V 后，$\\text{L}_1$ 与 $\\text{L}_2$ 虽然并联，但通过 $\\text{L}_1$ 和 $\\text{L}_2$ 的电流在中间节点汇合后一起流过 $\\text{A}_2$，因此 $\\text{A}_2$ 测的是干路总电流（$\\text{A}_1$ 测的才是 $\\text{L}_2$ 的电流）。" },
    { key: "C", correct: false, reason: "去掉电压表 $\\text{V}_1$ 和 $\\text{V}_2$ 后，电流依次流过 $\\text{A}_1$、$\\text{L}_1$、$\\text{L}_2$、$\\text{A}_2$ 和开关 S，只有一条路径，$\\text{L}_1$ 与 $\\text{L}_2$ 是**串联**的，不是并联。" },
    { key: "D", correct: false, reason: "图 D 中间竖直导线在开关 S 闭合后直接把电源正极与底部电流表 $\\text{A}_1$ 连通，会造成**电源短路**，两灯均被短路不发光，且会烧坏电流表 $\\text{A}_1$ 和电源。" }
  ],
  pitfalls: ["图 B 最具迷惑性，容易误以为 $\\text{A}_2$ 在 $\\text{L}_2$ 下方就只测 $\\text{L}_2$。一定要把电压表 V 擦掉再沿着每条线追到汇合点，才能看出 $\\text{A}_2$ 在干路上。"],
  summary: "含电表的电路识别一律先“去压留流”：电压表擦掉当断路，电流表拉直当导线，再画电流分流与汇合点。"
},

"11": {
  keys: [
    { q: "手擀面煮熟出锅时温度约为100℃", src: "选项 A", m: "标准大气压下沸水温度是 100℃，刚出锅的面条温度接近沸水温度。", at: [["A", "刚煮熟出锅的手擀面温度接近沸水温度，约为 $100\\,^\\circ\\text{C}$"]] },
    { q: "手机新电池的电压大约是37V", src: "选项 B", m: "常见手机锂电池的电压约 3.7V，不是 37V。", at: [["B", "常见手机锂电池的电压约为 $3.7\\,\\text{V}$"]] },
    { q: "实验室中所用导线的电阻约为10Ω", src: "选项 C", m: "实验室用的铜导线电阻极小，通常远小于 1Ω。", at: [["C", "实验室铜导线的电阻非常小，远小于 $1\\,\\Omega$"]] },
    { q: "家用电冰箱的电流大约为1.5A", src: "选项 D", m: "家用电冰箱工作电流通常在 0.5A 到 1.5A 左右，约 1.5A 与实际相符。", at: [["D", "家用电冰箱工作电流通常在 $0.5\\,\\text{A}\\sim1.5\\,\\text{A}$ 左右"]] }
  ],
  answer: "AD",
  knowledge: [
    { name: "常见温度、电压、电阻和电流的估测", content: "标准大气压下沸水温度为 $100\\,^\\circ\\text{C}$；一节新干电池 $1.5\\,\\text{V}$，手机锂电池约 $3.7\\,\\text{V}$，家庭电路 $220\\,\\text{V}$；实验室连接导线电阻远小于 $1\\,\\Omega$；家用电冰箱工作电流约 $1\\,\\text{A}\\sim1.5\\,\\text{A}$。" }
  ],
  idea: "把四个日常物理量的数值逐一和课本常见常识对照，特别留意小数点是否错位（如 3.7V 写成 37V）。",
  options: [
    { key: "A", correct: true, reason: "标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$，刚煮熟出锅的手擀面温度接近沸水温度，约为 $100\\,^\\circ\\text{C}$，符合实际。" },
    { key: "B", correct: false, reason: "常见手机锂电池的电压约为 $3.7\\,\\text{V}$，选项写成 $37\\,\\text{V}$ 扩大了 10 倍（且已超过 $36\\,\\text{V}$ 的人体安全电压上限），不符合实际。" },
    { key: "C", correct: false, reason: "实验室铜导线的电阻非常小，远小于 $1\\,\\Omega$（实验中一般忽略不计）；$10\\,\\Omega$ 接近一个小灯泡灯丝的电阻，不符合实际。" },
    { key: "D", correct: true, reason: "家用电冰箱工作电流通常在 $0.5\\,\\text{A}\\sim1.5\\,\\text{A}$ 左右，题目中估算的约 $1.5\\,\\text{A}$ 与实际相符。" }
  ],
  pitfalls: ["B 项最容易漏看小数点，把手机电池电压 $3.7\\,\\text{V}$ 看成 $37\\,\\text{V}$。"],
  summary: "电学估测题重点盯紧数量级和小数点：干电池 1.5V、手机电池 3.7V、铜导线几乎 0Ω、冰箱约 1A 左右。"
},

"12": {
  keys: [
    { q: "液体温度计的量程", src: "选项 A", m: "液体温度计靠液体热胀冷缩工作，测温物质必须一直处于液态。", at: [["A", "测温物质必须保持液态，不能凝固也不能沸腾"]] },
    { q: "晾在向阳通风处", src: "选项 B", m: "向阳提高温度、通风加快表面空气流速，都能加快蒸发。", at: [["B", "向阳处温度较高，通风处衣服表面空气流动较快"]] },
    { q: "在熔化过程中温度计的示数不断上升", src: "选项 C", m: "冰是晶体，晶体在熔化过程中继续吸热但温度保持不变。", at: [["C", "冰是晶体，在熔化过程中虽然继续吸热，但温度保持在熔点不变"]] },
    { q: "毛皮摩擦的橡胶棒接触验电器", src: "选项 D", m: "毛皮摩擦过的橡胶棒带负电，电子向下移动，电流方向与负电荷定向移动方向相反。", at: [["D", "自由电子（负电荷）从橡胶棒经金属球向金属箔移动"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "晶体熔化与影响蒸发快慢的因素", content: "晶体熔化时持续吸热但温度保持不变。提高液体温度、增大液体表面积、加快液体表面空气流动速度，都可以加快蒸发。" },
    { name: "电流方向的规定", content: "物理学规定**正电荷**定向移动的方向为电流方向；自由电子（负电荷）定向移动的方向与电流方向**相反**。" }
  ],
  idea: "四幅图分别考查温度计原理、蒸发、晶体熔化和验电器电流方向，逐图对照课本规律判断；丁图重点先找电子移动方向，再取反得到电流方向。",
  figures: [
    {
      svg: figQ12,
      caption: "丁图：带负电的橡胶棒接触金属球时，自由电子向下流到金属箔，瞬间电流方向向上（从金属箔到金属球）",
      legend: [
        { color: "#2563eb", style: "solid", label: "橡胶棒与金属箔上的负电荷，以及自由电子移动方向" },
        { color: "#e11d48", style: "solid", label: "瞬间电流方向（与自由电子移动方向相反）" }
      ]
    }
  ],
  options: [
    { key: "A", correct: true, reason: "甲图液体温度计利用液体热胀冷缩的原理测温，工作时测温物质必须保持液态，不能凝固也不能沸腾，所以量程在测温物质的凝固点和沸点之间。" },
    { key: "B", correct: true, reason: "乙图将衣服晾在向阳通风处，向阳处温度较高，通风处衣服表面空气流动较快，这两个条件都能加快水分蒸发，让衣服干得更快。" },
    { key: "C", correct: false, reason: "丙图加热的是试管中的冰。冰是晶体，在熔化过程中虽然继续吸热，但温度保持在熔点不变，温度计示数不会不断上升。" },
    { key: "D", correct: true, reason: "丁图用毛皮摩擦过的橡胶棒带负电（有多余电子）。接触不带电的验电器金属球时，自由电子（负电荷）从橡胶棒经金属球向金属箔移动；电流方向与负电荷定向移动方向相反，所以瞬间电流方向从金属箔到金属球。" }
  ],
  pitfalls: ["丁图最容易判错：橡胶棒带负电，金属球和金属箔里发生定向移动的是**自由电子**（负电荷），电流方向一定要和电子移动方向**相反**。"],
  summary: "验电器判断电流方向三步走：先定棒带正电还是负电 → 再判电子从哪往哪移（金属中只有电子移动） → 最后把电子移动方向反过来就是电流方向。"
},

"13": {
  keys: [
    { q: "盐水凝固点低于0℃", src: "选项 A", m: "加盐降低冰的熔点（盐水凝固点），积雪在低于 0℃ 时也能熔化。", at: [["A", "盐水的凝固点（也是盐冰的熔点）低于 $0\\,^\\circ\\text{C}$"]] },
    { q: "在地窖放几桶水来防止菜被冻坏，因为水比热容大", src: "选项 B", m: "冬季地窖气温降到 0℃ 以下时，放水防冻主要利用水结冰时凝固放热。", at: [["B", "主要利用的是水结冰时**凝固放热**"]] },
    { q: "用塑料布来收集露水，时间一般在夜间或清晨", src: "选项 C", m: "露水是水蒸气遇冷液化形成的，夜间或清晨气温较低更利于液化。", at: [["C", "夜间或清晨气温较低，空气中的水蒸气遇到较冷的塑料布容易发生**液化**"]] },
    { q: "铁链的作用是可以减小静电的产生", src: "选项 D", m: "拖地铁链是把已经产生的静电及时导入大地，并不能减少静电产生。", at: [["D", "及时**导入大地**"]] }
  ],
  answer: "AC",
  knowledge: [
    { name: "凝固放热、液化与凝固点变化", content: "晶体凝固时放出大量热量；水中加盐会使凝固点降低；空气中水蒸气遇冷液化成小水珠。" },
    { name: "静电的防护", content: "油罐车行驶时汽油与油罐摩擦会产生静电，车尾拖地的铁链是导体，能将积累的静电及时导走（导入大地），防止火花引发事故。" }
  ],
  idea: "逐幅看图辨析生活应用背后的物理原理，重点分辨“地窖放水防冻是凝固放热”与“铁链是导走静电不是减少产生”这两个高频易混点。",
  options: [
    { key: "A", correct: true, reason: "甲图向积雪路面撒盐后，冰和盐混合成盐水，盐水的凝固点（也是盐冰的熔点）低于 $0\\,^\\circ\\text{C}$，使积雪在零下气温中就能较快熔化，且不易再次结冰。" },
    { key: "B", correct: false, reason: "乙图北方冬季地窖里放几桶水防止蔬菜被冻坏，主要利用的是水结冰时**凝固放热**，使地窖内温度不至于降得过低，而不是因为水的比热容大。" },
    { key: "C", correct: true, reason: "丙图收集露水利用的是液化现象。夜间或清晨气温较低，空气中的水蒸气遇到较冷的塑料布容易发生**液化**，凝结成小水珠滑落到小桶里。" },
    { key: "D", correct: false, reason: "丁图油罐车行驶中汽油与油罐晃动摩擦不可避免地产生静电，拖在地上的铁链不能减小静电的产生，铁链的作用是把产生的静电及时**导入大地**，避免静电积累产生火花。" }
  ],
  pitfalls: ["B 项最容易误选：水确实比热容大，但北方冬季严寒时地窖放水防冻菜，课本明确考查的是水结冰时**凝固放热**。", "D 项容易看快选对：铁链是“导走静电”，不是“减小静电的产生”。"],
  summary: "辨析物理原理题时，即使前半句现象常见，也要盯紧后半句“因为……”或“作用是……”里的核心因果词。"
},

"14": {
  keys: [
    { q: "用相同的电加热器", m: "相同电加热器在相同时间内放出的热量相等，不计热损失时水和食用油吸热相等。", at: [["C", "两个电加热器规格相同，相同时间内放出的热量相等"]] },
    { q: "等量的水和食用油", m: "探究吸热能力用控制变量法，“等量”指的是质量相同，不是体积相同。", at: [["A", "“等量”指的是水和食用油的**质量**相同"]] },
    { q: "加热相同时间，发现食用油温度升高的较快", m: "质量相同、吸热相同时，升温快说明比热容小、吸热能力较弱。", at: [["B", "食用油温度升高得较多，说明食用油的比热容较小、吸热能力较弱"]] },
    { q: "不考虑热量损失", m: "电加热器放出的热量全部被液体吸收。", at: [["C", "不考虑热量损失，水和食用油吸收的热量一样多"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "探究不同物质的吸热能力", content: "采用控制变量法（控制不同物质的**质量**相同）和转换法（用相同电加热器的**加热时间**反映吸收热量的多少）。质量相等的不同物质吸收相等热量时，温度升高得越多，吸热能力越弱（比热容越小）。" },
    { name: "热传递的方向", content: "发生热传递的条件是存在**温度差**，热量总是从温度高的物体传递给温度低的物体，与两物体原本具有的内能大小无关。" }
  ],
  idea: "紧扣“控制质量相等”“相同加热时间吸热相同”“热传递看温度差不看内能大小”三条规律，逐项核对。",
  options: [
    { key: "A", correct: true, reason: "由吸热公式 $Q_{\\text{吸}}=cm\\Delta t$ 可知，探究不同物质的吸热能力必须控制质量相同，所以实验中“等量”指的是水和食用油的**质量**相同（不能按体积相同量取）。" },
    { key: "B", correct: true, reason: "水和食用油质量相同、吸收的热量也相同，食用油温度升高得较多，说明食用油的比热容较小、吸热能力较弱。" },
    { key: "C", correct: true, reason: "两个电加热器规格相同，相同时间内放出的热量相等；不考虑热量损失，水和食用油吸收的热量一样多，与它们温度升高了多少无关。" },
    { key: "D", correct: false, reason: "热传递的方向只取决于**温度**高低，不取决于内能多少。内能由发热管传递给液体，只能说明电热器发热管的**温度**高于液体的温度，不能说明发热管的内能较多。" }
  ],
  pitfalls: ["D 项容易混淆“温度高”和“内能大”。一块烧红的小铁钉温度比一大桶温水高，放进水里热量从铁钉传给水，但大桶温水的内能远大于小铁钉。"],
  summary: "比较吸热能力实验记三句：质量相等天平称，吸热多少看时间，升温越慢本领强；热传递方向只看温度高低。"
},

"15": {
  keys: [
    { q: "电源电压不变", m: "并联各支路两端的电压始终等于电源电压，保持不变。", at: [[2, "电源电压不变，所以电压表示数不变"]] },
    { q: "S₁ 接在干路，A 与 L₁ 串联，S₂ 与 L₂ 串联，V 接在 S₁ 右端与 L₂ 左端之间", src: "题图", m: "L₁ 与 L₂ 并联，S₁ 控干路，S₂ 只控 L₂，电流表 A 只测 L₁ 支路电流，电压表 V 测电源电压。", at: [[1, "电流表 A 只串联在 $\\text{L}_1$ 支路上"], [1, "电压表 V 并联在 $\\text{S}_1$ 右端与电源负极之间"]] },
    { q: "只闭合S₁", src: "选项 A、B", m: "此时 S₂ 断开，只有 L₁ 支路通电，L₂ 支路断路，电压表仍接在电源两端。", at: [["A", "只闭合 $\\text{S}_1$ 时 $\\text{S}_2$ 断开，$\\text{L}_2$ 支路断路无电流"], ["B", "只闭合 $\\text{S}_1$ 时，电压表正接线柱经 $\\text{S}_1$ 连电源正极"]] },
    { q: "先闭合S₁，再闭合S₂", src: "选项 C、D", m: "并联电路各支路互不影响，闭合 S₂ 接通 L₂ 不会改变 L₁ 支路的电压和电流。", at: [[2, "并联电路各支路工作互不影响"]] }
  ],
  crux: 1,
  answer: "BCD",
  knowledge: [
    { name: "并联电路中各支路互不影响", content: "电源电压不变时，并联电路各支路两端电压都等于电源电压。增加或断开另一条支路，不会影响原来支路的电压、电流和灯泡亮度，但干路总电流会改变。" }
  ],
  idea: "这道题的关键是先从实物图顺着导线理清连接方式并画出等效电路图，看清电流表 A 到底在干路还是支路、电压表 V 测谁的电压，再去判断每个选项。",
  figures: [
    {
      svg: figQ15,
      caption: "题图整理后的并联等效电路：S₁ 在干路，电流表 A 只测 L₁ 支路电流，S₂ 只控 L₂，电压表 V 测电源电压",
      legend: [
        { color: "#2563eb", style: "solid", label: "支路 1：电流表 A 与灯泡 L₁ 串联" },
        { color: "#e11d48", style: "solid", label: "支路 2：开关 S₂ 与灯泡 L₂ 串联" },
        { color: "#16a34a", style: "solid", label: "电压表 V（闭合 S₁ 后测电源两端电压）" }
      ]
    }
  ],
  steps: [
    { title: "顺着实物图导线整理等效电路", work: ["从电源右端正极“+”出发，经开关 $\\text{S}_1$ 到 $\\text{S}_1$ 右接线柱，再连到 $\\text{S}_2$ 右接线柱（注意 $\\text{S}_2$ 右接线柱接了两根线，这个接线柱是电流进入 $\\text{S}_2$ 之前的分流点）。", "从这个分流点分成两条支路：支路 1 向上经电流表 A（从“0.6”进、“−”出）和灯泡 $\\text{L}_1$ 回到电源左端负极；支路 2 向左经开关 $\\text{S}_2$ 和灯泡 $\\text{L}_2$，再经 $\\text{L}_1$ 左端回到电源左端负极。", "因此 $\\text{L}_1$ 与 $\\text{L}_2$ **并联**，$\\text{S}_1$ 在干路，$\\text{S}_2$ 在 $\\text{L}_2$ 支路上，电流表 A 只串联在 $\\text{L}_1$ 支路上（测通过 $\\text{L}_1$ 的电流）；电压表 V 并联在 $\\text{S}_1$ 右端与电源负极之间，闭合 $\\text{S}_1$ 后测量**电源电压**。"] },
    { title: "分析闭合 S₂ 前后的变化", work: ["只闭合 $\\text{S}_1$ 时，只有 $\\text{L}_1$ 支路工作，电压表测电源电压，电流表测 $\\text{L}_1$ 的电流。", "再闭合 $\\text{S}_2$ 后，$\\text{L}_2$ 并联接入电路。因为并联电路各支路工作互不影响，电源电压不变，所以电压表示数不变；$\\text{L}_1$ 两端电压和通过 $\\text{L}_1$ 的电流都不变，所以电流表示数不变，灯泡 $\\text{L}_1$ 的亮度也不变。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "电流表 A 串联在 $\\text{L}_1$ 支路上，测的是通过 $\\text{L}_1$ 的电流；而且只闭合 $\\text{S}_1$ 时 $\\text{S}_2$ 断开，$\\text{L}_2$ 支路断路无电流，电流表不能测通过 $\\text{L}_2$ 的电流。" },
    { key: "B", correct: true, reason: "只闭合 $\\text{S}_1$ 时，电压表正接线柱经 $\\text{S}_1$ 连电源正极，负接线柱经 $\\text{L}_2$ 左端、$\\text{L}_1$ 左端连电源负极，所以电压表可以测出电源两端电压。" },
    { key: "C", correct: true, reason: "两灯并联且电源电压不变，各支路互不影响。再闭合 $\\text{S}_2$ 接入 $\\text{L}_2$ 后，$\\text{L}_1$ 两端的电压和通过 $\\text{L}_1$ 的电流都不变，灯泡 $\\text{L}_1$ 的亮度不会发生改变。" },
    { key: "D", correct: true, reason: "闭合 $\\text{S}_2$ 前后，电压表始终测电源电压（不变），电流表始终测 $\\text{L}_1$ 支路的电流（不变），所以电流表和电压表示数均不变。" }
  ],
  pitfalls: ["实物图里电流表“0.6”接线柱的线接在 $\\text{S}_2$ 的右接线柱上，最容易看错以为电流表测干路电流或受 $\\text{S}_2$ 控制。仔细看就能发现，导线从 $\\text{S}_1$ 连到 $\\text{S}_2$ 右接线柱后直接就分到了电流表，根本没有经过 $\\text{S}_2$ 的闸刀。"],
  summary: "分析实物电路不要凭眼睛猜：找准有两根及以上导线相交的接线柱作为分流点，先画成方方正正的等效电路图再做判断。"
},

"16": {
  keys: [
    { q: "无论是否连接上网络，USB接口都可以正常工作", m: "插座上的台灯受网络远程控制，USB 接口不受网络控制影响，说明台灯与 USB 接口互不影响，是并联。", at: [[1, "台灯与 USB 接口工作时互不影响，所以台灯和 USB 接口的连接方式是**并联**"]] },
    { q: "再接入一台电脑", m: "插排各插孔并联，再多接一条支路，干路总电流等于各支路电流之和，总电流变大。", at: [[1, "多增加了一条并联支路"]] },
    { q: "填写中文名称", m: "电流国际基本单位的中文名称是“安培”，不能只写字母 A。", at: [[2, "电流的国际基本单位的中文名称是**安培**"]] },
    { q: "图丙思维导图中的电路组成与下方两分支", src: "题图丙", m: "电路由电源、用电器、开关、导线组成；电路中的规律分电流和电压两支。", at: [[3, "电路的基本组成包括**电源**、用电器、开关和导线"]] },
    { q: "固态的焊锡", m: "焊锡从固态变成液态是熔化；要使焊锡持续吸热熔化，电烙铁温度要高于焊锡熔点。", at: [[4, "固态焊锡变成液态焊锡，是**熔化**现象"]] }
  ],
  crux: 1,
  answer: "（1）并联；变大；（2）电阻器（电阻、定值电阻）；安培；（3）电源；电压；（4）高于；熔化",
  knowledge: [
    { name: "并联电路特点与基本电路元件", content: "并联电路中各用电器互不影响，干路总电流等于各支路电流之和（多接用电器总电流变大）。基本电路由电源、用电器、开关和导线四部分组成；电流的国际基本单位是安培（A）。" },
    { name: "熔化及热传递条件", content: "物质由固态变为液态叫熔化，熔化需要吸热；要让固态焊锡达到熔点并继续吸热，加热工具的温度必须高于焊锡的熔点。" }
  ],
  idea: "四小问分别紧扣并联电路特点、色环电阻元件及单位、单元知识框架、以及晶体熔化吸热条件，逐空结合对应配图填写。",
  steps: [
    { title: "第 (1) 问：判断连接方式和总电流变化", work: ["通过手机远程控制插座上的台灯通断时，USB 接口仍能正常工作，说明台灯与 USB 接口工作时互不影响，所以台灯和 USB 接口的连接方式是**并联**。", "再接入一台电脑时，电脑也与原用电器并联，多增加了一条并联支路。根据并联电路干路电流等于各支路电流之和，电路的总电流大小会**变大**。"] },
    { title: "第 (2) 问：识别图乙元件与电流单位", work: ["图乙是电路板上常见的色环**电阻器**（填“电阻”或“定值电阻”均可），用来限制和调节电路中的电流。", "题目要求填写中文名称，电流的国际基本单位的中文名称是**安培**。"] },
    { title: "第 (3) 问：补全图丙思维导图", work: ["看图丙上方“组成”分支：电路的基本组成包括**电源**、用电器、开关和导线，所以①填**电源**。", "看图丙下方中间框写着“电路中的电流和电压有一定规律”，左边分支是“电流”，右边②对应的是**电压**（包含单位、测量、规律）。"] },
    { title: "第 (4) 问：分析焊锡焊接时的温度和物态变化", work: ["焊接时要使固态焊锡达到熔点并继续吸热变成液态，电烙铁与焊锡之间必须有温度差，所以电烙铁的温度应**高于**固态焊锡的熔点。", "固态焊锡变成液态焊锡，是**熔化**现象。"] }
  ],
  scoring: ["参考分法（共 16 分）：每空 2 分，共 8 空，合计 16 分；第 (2) 问第二空写“A”未写中文名称“安培”会扣分。"],
  pitfalls: ["第 (2) 问括号明确要求“填写中文名称”，不要习惯性写成符号“A”。", "第 (4) 问不要错填“等于”。电烙铁温度如果只是等于焊锡熔点，焊锡达到熔点后就没有温度差，无法继续吸热熔化。"],
  summary: "多问综合填空题按题号逐图对应：插排各孔一定并联、多开电器总电流变大、熔化必须温度高于熔点才能持续吸热。"
},

"17": {
  keys: [
    { q: "只有学校分管领导和管理员同时启用钥匙", m: "两把钥匙相当于两个开关 S₁、S₂，必须同时闭合才通电，缺一不可，说明两开关串联。", at: [[1, "开关 $\\text{S}_1$ 与开关 $\\text{S}_2$ 必须**串联**"]] },
    { q: "才能触发保险栓，从而打开储藏室", m: "电动机 M 受这两个串联开关共同控制，所以 S₁、S₂、M 与电源顺次串联成一条回路。", at: [[1, "再与电动机 M、电源**顺次串联**"]] },
    { q: "左上 S₁、中右 S₂、左下电动机 M 与右下电源（左负右正）", src: "题图", m: "题图里 M 右端已连到电源左端负极，只需补三段导线将剩余接线端依次串起来。", at: [[2, "电动机 M 右端已经与电源左端负极连在一起"]] },
    { goal: true, q: "用笔画线代替导线，连接符合设计要求的电路图", m: "画导线要横平竖直、不交叉，首尾接在原图线头上。" }
  ],
  crux: 1,
  answer: "开关 $\\text{S}_1$、开关 $\\text{S}_2$、电动机 M 与电源顺次串联（详见参考作图）。",
  knowledge: [
    { name: "串联开关的控制逻辑", content: "如果多个开关必须**同时闭合**用电器才能工作，断开任意一个开关用电器就停止工作，那么这几个开关必须与用电器**串联**在同一条电路中。" }
  ],
  idea: "先由“同时启用两把钥匙才开门”确定 $\\text{S}_1$、$\\text{S}_2$、电动机 M 和电源顺次串联，再看题图各元件的位置，用不交叉的直线依次连通。",
  figures: [
    {
      svg: figQ17,
      caption: "用红线补画三段导线，使电源、开关 S₂、开关 S₁ 与电动机 M 顺次串联成一个闭合回路",
      legend: [
        { color: "#e11d48", style: "solid", label: "补画的连接导线（顺次串联各元件）" }
      ]
    }
  ],
  steps: [
    { title: "判断电路连接方式", work: ["只有分管领导和管理员同时闭合开关 $\\text{S}_1$ 和 $\\text{S}_2$，电动门才会打开；只闭合其中一个开关门打不开，说明两个开关相互制约，开关 $\\text{S}_1$ 与开关 $\\text{S}_2$ 必须**串联**，再与电动机 M、电源**顺次串联**。"] },
    { title: "按题图位置依次连线", work: ["题图中底部电动机 M 右端已经与电源左端负极连在一起。", "顺次补画三段导线：①从电源右端（长线正极）向右上方连到开关 $\\text{S}_2$ 右端；②从开关 $\\text{S}_2$ 左端向上再向左连到开关 $\\text{S}_1$ 右端；③从开关 $\\text{S}_1$ 左端向左下方连到电动机 M 左端。"], why: "顺次补画这三段导线，横平竖直、没有任何交叉，能把电源、两个开关和电动机顺次连成一个规范的串联电路。" }
  ],
  check: "代入检验：只闭合 $\\text{S}_1$ 时 $\\text{S}_2$ 断开，电路断路，M 不转；只闭合 $\\text{S}_2$ 时 $\\text{S}_1$ 断开，M 不转；同时闭合 $\\text{S}_1$ 和 $\\text{S}_2$ 时，电流从电源右端正极经 $\\text{S}_2$、$\\text{S}_1$、M 流回左端负极，电动门打开，满足两把钥匙同时启用才开门的要求。",
  scoring: ["参考分法（共 3 分）：$\\text{S}_1$、$\\text{S}_2$、电动机 M 与电源正确串联 2 分；导线横平竖直、无断头无交叉、接点规范 1 分。"],
  pitfalls: ["把 $\\text{S}_1$ 和 $\\text{S}_2$ 画成并联。如果两开关并联，只要任意一个人开锁就能打开储藏室，不符合双人同时开锁的安全要求。"],
  summary: "电路设计口诀：“同时满足才工作”用开关串联，“任选一个就工作”用开关并联。"
},

"18": {
  keys: [
    { q: "开关S₁断开，桶内只吹冷风", m: "断开 S₁ 后加热停止但电动机仍吹冷风，说明电动机与加热电阻并联，且 S₁ 只控制加热电阻。", at: [[1, "电动机 M 与加热电阻 $R$ 必须**并联**"], [2, "开关 $\\text{S}_1$ 应与加热电阻 $R$ 串联在加热支路上"]] },
    { q: "开关S₂断开，垃圾桶停止工作", m: "断开 S₂ 后吹风和加热全停，说明 S₂ 在干路上控制整个电路。", at: [[2, "开关 $\\text{S}_2$ 必须串联在**干路**上"]] },
    { q: "垃圾桶不能实现只加热不吹风", m: "验证开关位置：S₂ 控干路、S₁ 只控加热电阻，就不可能只加热不吹风。", at: [[3, "不能实现只加热不吹风"]] },
    { goal: true, q: "画出符合此电子垃圾桶的内部电路图", m: "标齐电源、干路总开关 S₂、电动机 M 支路，以及 S₁ 与加热电阻 R 串联的支路。" }
  ],
  crux: 2,
  answer: "开关 $\\text{S}_2$ 与电源串联在干路，加热电阻 $R$ 与开关 $\\text{S}_1$ 串联成一条支路，再与电动机 M 并联（详见参考作图）。",
  knowledge: [
    { name: "冷热风（吹风与加热）电路设计", content: "既能吹冷风又能吹热风，说明电动机和加热电阻**并联**；干路总开关控制整个电路（同时控制吹风和加热），加热支路开关只控制加热电阻，从而防止“只加热不吹风”烧毁设备。" }
  ],
  idea: "先拆出两个用电器：吹风靠电动机 M，加热靠加热电阻 $R$。再按两个开关的控制范围分别定位置：控制全部的 $\\text{S}_2$ 放干路，只管加热的 $\\text{S}_1$ 放加热支路。",
  figures: [
    {
      svg: figQ18,
      caption: "干路开关 S₂ 控制整个电路，电动机 M 与“S₁ 和加热电阻 R”两条支路并联",
      legend: [
        { color: "#2563eb", style: "solid", label: "吹风支路：电动机 M" },
        { color: "#e11d48", style: "solid", label: "加热支路：开关 S₁ 与加热电阻 R 串联" }
      ]
    }
  ],
  steps: [
    { title: "确定电动机 M 与加热电阻 R 的连接方式", work: ["垃圾桶既可以吹热风（电动机 M 与加热电阻 $R$ 同时工作），又可以只吹冷风（只有电动机 M 工作、加热电阻 $R$ 不工作），说明吹风和加热可以独立控制，电动机 M 与加热电阻 $R$ 必须**并联**。"] },
    { title: "确定开关 S₁ 和 S₂ 的位置", work: ["断开 $\\text{S}_1$ 后只停止加热、仍继续吹冷风，说明开关 $\\text{S}_1$ 应与加热电阻 $R$ 串联在加热支路上，只控制 $R$。", "断开 $\\text{S}_2$ 后整个垃圾桶停止工作，说明开关 $\\text{S}_2$ 必须串联在**干路**上，同时控制电动机 M 和加热电阻 $R$。"] },
    { title: "核对“不能只加热不吹风”并画图", work: ["要让加热电阻 $R$ 工作，必须同时闭合干路开关 $\\text{S}_2$ 和支路开关 $\\text{S}_1$；只要 $\\text{S}_2$ 闭合，电动机 M 就一定同时吹风，因此不能实现只加热不吹风。按标准电路符号画出电源、干路 $\\text{S}_2$、两条并联支路并在分支点画实心节点。"] }
  ],
  check: "逐态检验：$\\text{S}_2$ 和 $\\text{S}_1$ 均闭合，M 与 $R$ 同时工作（吹热风）；$\\text{S}_2$ 闭合、$\\text{S}_1$ 断开，只有 M 工作（只吹冷风）；$\\text{S}_2$ 断开，无论 $\\text{S}_1$ 通断电路均断开（停止工作），且不存在只加热不吹风的情况。",
  scoring: ["参考分法（共 3 分）：电动机 M 与加热电阻 $R$ 正确并联 1 分；开关 $\\text{S}_2$ 画在干路、开关 $\\text{S}_1$ 画在加热电阻支路 1 分；电路符号规范、导线横平竖直、分支节点有实心点 1 分。"],
  pitfalls: ["把 $\\text{S}_2$ 画进电动机 M 的支路里。如果把 $\\text{S}_2$ 画在电动机 M 支路上，断开 $\\text{S}_2$、闭合 $\\text{S}_1$ 时就会出现“只加热不吹风”，与题意冲突。", "漏画加热电阻 $R$ 或漏画电源，或者忘记给两个开关标注 $\\text{S}_1$、$\\text{S}_2$。"],
  summary: "电吹风、暖风机、电子垃圾桶这类“可吹冷风、可吹热风、不能只加热不吹风”的电路，结构都是干路总开关控制全机、支路开关专控加热电阻。"
},

"19": {
  keys: [
    { q: "地热温泉水每天出水量为2.5×10⁴ kg", m: "温泉水的质量 $m_{\\text{水}}=2.5\\times10^4\\,\\text{kg}$，单位已是千克，可直接代入。", at: [[1, "$m_{\\text{水}}=2.5\\times10^4\\,\\text{kg}$"]] },
    { q: "温泉水的初温是80℃，供暖后温度降到40℃", m: "初温 $t_0=80\\,^\\circ\\text{C}$，末温 $t=40\\,^\\circ\\text{C}$，降低的温度是 $40\\,^\\circ\\text{C}$。", at: [[1, "初温 $t_0=80\\,^\\circ\\text{C}$，末温 $t=40\\,^\\circ\\text{C}$"]] },
    { q: "完全燃烧200kg的煤炭", m: "煤炭质量 $m_{\\text{煤}}=200\\,\\text{kg}$，用 $Q_{\\text{放煤}}=m_{\\text{煤}}q$ 算出煤炭完全燃烧放出的总热量。", at: [[2, "$m_{\\text{煤}}=200\\,\\text{kg}$"]] },
    { q: "c水=4.2×10³ J/(kg·℃)，煤炭的热值q=3.0×10⁷ J/kg", m: "比热容用于求温泉水放热，热值用于求煤炭完全燃烧放热。", at: [[1, "$c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"], [2, "$q=3.0\\times10^7\\,\\text{J/kg}$"]] },
    { goal: true, q: "（2）该锅炉的效率为多少？", m: "效率等于有效利用的热量（温泉水放出的热量）除以煤炭完全燃烧放出的总热量。" }
  ],
  crux: 3,
  end: [3, "$\\eta=\\dfrac{Q_{\\text{放水}}}{Q_{\\text{放煤}}}=\\dfrac{4.2\\times10^9\\,\\text{J}}{6.0\\times10^9\\,\\text{J}}=70\\%$"],
  answer: "（1）$4.2\\times10^9\\,\\text{J}$；（2）$70\\%$",
  knowledge: [
    { name: "物体降温放热公式", content: "$Q_{\\text{放}}=cm(t_0-t)$，$c$ 是比热容，$m$ 是物体质量（单位 $\\text{kg}$），$t_0$ 是初温，$t$ 是末温。" },
    { name: "燃料燃烧放热与锅炉效率", content: "固体或液体燃料完全燃烧放出的热量 $Q_{\\text{放}}=mq$（$q$ 是热值）；锅炉效率 $\\eta=\\dfrac{Q_{\\text{有效}}}{Q_{\\text{总}}}\\times100\\%$，表示有效利用的热量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "第 (1) 问直接用降温放热公式算出温泉水每天放出的热量（也就是锅炉需要提供的有效热量）；第 (2) 问先算 $200\\,\\text{kg}$ 煤炭完全燃烧放出的总热量，再用有效热量除以总热量得出效率。",
  steps: [
    { title: "第 (1) 问：求温泉水每天放出的热量", work: ["已知温泉水的比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，质量 $m_{\\text{水}}=2.5\\times10^4\\,\\text{kg}$，初温 $t_0=80\\,^\\circ\\text{C}$，末温 $t=40\\,^\\circ\\text{C}$。", "$Q_{\\text{放水}}=c_{\\text{水}}m_{\\text{水}}(t_0-t)=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times2.5\\times10^4\\,\\text{kg}\\times(80\\,^\\circ\\text{C}-40\\,^\\circ\\text{C})=4.2\\times10^9\\,\\text{J}$"], why: "计算时可先把 2.5 乘 40 凑成 100（即 $10^2$），再把 10 的幂次合起来得到 $10^9$，不容易算错位数。" },
    { title: "第 (2) 问：求 200kg 煤炭完全燃烧放出的热量", work: ["已知煤炭质量 $m_{\\text{煤}}=200\\,\\text{kg}$，热值 $q=3.0\\times10^7\\,\\text{J/kg}$。", "$Q_{\\text{放煤}}=m_{\\text{煤}}q=200\\,\\text{kg}\\times3.0\\times10^7\\,\\text{J/kg}=6.0\\times10^9\\,\\text{J}$"] },
    { title: "第 (2) 问：求锅炉的效率", work: ["锅炉需要提供的有效热量等于温泉水每天放出的热量 $Q_{\\text{放水}}=4.2\\times10^9\\,\\text{J}$。", "$\\eta=\\dfrac{Q_{\\text{放水}}}{Q_{\\text{放煤}}}=\\dfrac{4.2\\times10^9\\,\\text{J}}{6.0\\times10^9\\,\\text{J}}=70\\%$", "答：（1）这些温泉水每天放出 $4.2\\times10^9\\,\\text{J}$ 的热量；（2）该锅炉的效率为 $70\\%$。"], why: "效率一定小于 $100\\%$，分子是有效热量，分母是燃料完全燃烧放出的总热量。" }
  ],
  check: "验算：$6.0\\times10^9\\,\\text{J}\\times70\\%=4.2\\times10^9\\,\\text{J}$，刚好等于温泉水每天放出的热量，且 $70\\%<100\\%$，符合实际锅炉存在热损失的情况。",
  scoring: ["参考分法（共 6 分）：第 (1) 问写出公式 $Q_{\\text{放}}=cm(t_0-t)$ 得 1 分，代入带单位数据并正确算出 $4.2\\times10^9\\,\\text{J}$ 得 2 分；第 (2) 问算出煤炭放热 $6.0\\times10^9\\,\\text{J}$ 得 1 分，写出效率公式得 1 分，算出 $70\\%$ 得 1 分。"],
  pitfalls: ["科学记数法指数容易算错：$2.5\\times10^4\\,\\text{kg}\\times40\\,^\\circ\\text{C}=10^6\\,\\text{kg}\\cdot{}^\\circ\\text{C}$，再乘 $4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$ 才是 $4.2\\times10^9\\,\\text{J}$，不要漏乘 100 写成 $4.2\\times10^7\\,\\text{J}$。", "题目开头的“179亿立方米”是背景介绍数据，不参与计算，不要代进公式。"],
  summary: "热效率计算三步走：一算水吸收或放出的有效热量，二算燃料完全燃烧放出的总热量，三用有效热量除以总热量。"
},

"20": {
  keys: [
    { q: "电源电压恒为6V，定值电阻R₀为20Ω", m: "串联总电压 $U=6\\,\\text{V}$ 保持不变，$R_0=20\\,\\Omega$ 是已知定值。", at: [[1, "$R_0=20\\,\\Omega$"], [2, "$U=6\\,\\text{V}$"]] },
    { q: "电流表的量程为0~0.6A，电路中的油量表是由量程是0~3V的电压表改装的", m: "电路安全要同时满足电流不超过 0.6A、R₀ 两端电压不超过 3V，必须取其中更严格的限制。", at: [[3, "电压表最大示数 $U_{0\\max}=3\\,\\text{V}$"]] },
    { q: "当电压表的示数为2V时", m: "图甲中电压表并联在 R₀ 两端，即 $U_0=2\\,\\text{V}$，可直接用欧姆定律求电流。", at: [[1, "$U_0=2\\,\\text{V}$"]] },
    { q: "图甲中 R₀ 与 Rₓ 串联，图乙每小格分别代表 1L 和 5Ω", src: "题图甲、乙", m: "由图乙读出 Rₓ=40Ω 对应 36L，Rₓ=20Ω 对应 47L，且油量越多 Rₓ 越小。", at: [[2, "横轴每小格代表 $1\\,\\text{L}$，纵轴每小格代表 $5\\,\\Omega$"], [4, "对应横轴油量为 $47\\,\\text{L}$"]] },
    { goal: true, q: "（3）在保证电路元件安全前提下，该实验允许测量的油量范围是多少？", m: "先找出电路允许的最大电流，算出对应的最小 Rₓ，再查图乙定出最大油量。" }
  ],
  crux: 3,
  end: [4, "允许测量的油量范围是 $0\\sim47\\,\\text{L}$"],
  answer: "（1）$0.1\\,\\text{A}$；（2）$36\\,\\text{L}$；（3）$0\\sim47\\,\\text{L}$",
  knowledge: [
    { name: "串联电路特点与欧姆定律", content: "串联电路中电流处处相等（$I=I_0=I_x$），总电压等于各部分电压之和（$U=U_0+U_x$）；欧姆定律 $I=\\dfrac{U}{R}$ 及其变形 $R=\\dfrac{U}{I}$。" },
    { name: "多电表电路的安全范围", content: "串联电路中存在多个电表量程限制时，分别算出每个电表满偏时对应的电路电流，取其中**较小**的电流作为电路允许的最大安全电流。" }
  ],
  idea: "先看图甲：$R_0$ 与 $R_x$ 串联，电压表测 $R_0$ 两端电压。第 (1) 问直接用 $U_0$ 除以 $R_0$ 求电流；第 (2) 问先算 $R_x$ 的电压和阻值再查图乙；第 (3) 问分别按电流表和电压表量程算出最大允许电流，取较小值确定 $R_x$ 的最小阻值再查图乙。",
  figures: [
    {
      svg: figQ20,
      caption: "图乙读点：横轴每小格 1L、纵轴每小格 5Ω，蓝点对应第 (2) 问 (36L, 40Ω)，红点对应第 (3) 问安全极限 (47L, 20Ω)",
      legend: [
        { color: "#2563eb", style: "dashed", label: "第 (2) 问读点：$R_x=40\\,\\Omega$ 对应油量 $36\\,\\text{L}$" },
        { color: "#e11d48", style: "dashed", label: "第 (3) 问极限读点：安全最小 $R_x=20\\,\\Omega$ 对应最大油量 $47\\,\\text{L}$" }
      ]
    }
  ],
  steps: [
    { title: "第 (1) 问：求通过 R₀ 的电流", work: ["观察图甲，定值电阻 $R_0$ 与压敏电阻 $R_x$ 串联，电压表并联在 $R_0$ 两端，测 $R_0$ 两端的电压。", "已知 $U_0=2\\,\\text{V}$，$R_0=20\\,\\Omega$，由欧姆定律得：", "$I_0=\\dfrac{U_0}{R_0}=\\dfrac{2\\,\\text{V}}{20\\,\\Omega}=0.1\\,\\text{A}$"] },
    { title: "第 (2) 问：求此时压敏电阻阻值并查油量", work: ["已知电源电压 $U=6\\,\\text{V}$，串联电路总电压等于各部分电压之和，此时 $R_x$ 两端的电压：", "$U_x=U-U_0=6\\,\\text{V}-2\\,\\text{V}=4\\,\\text{V}$", "串联电路电流处处相等，$I_x=I_0=0.1\\,\\text{A}$，此时 $R_x$ 的阻值：", "$R_x=\\dfrac{U_x}{I_x}=\\dfrac{4\\,\\text{V}}{0.1\\,\\text{A}}=40\\,\\Omega$", "看图乙网格：横轴每小格代表 $1\\,\\text{L}$，纵轴每小格代表 $5\\,\\Omega$。从纵轴 $40\\,\\Omega$ 水平向右找曲线交点，再竖直向下看横轴在 35 右边第 1 格，即此时油量是 $36\\,\\text{L}$。"] },
    { title: "第 (3) 问：确定电路允许的最大电流", work: ["观察图乙曲线自左向右不断下降，油箱内油量越多，$R_x$ 的阻值越小，电路总电阻越小，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电路电流越大，$R_0$ 两端电压 $U_0=IR_0$ 也越大。", "分别看两块电表的安全上限：电流表最大允许电流为 $0.6\\,\\text{A}$；电压表最大示数 $U_{0\\max}=3\\,\\text{V}$，此时对应的电路电流为：", "$I_{\\max}=\\dfrac{U_{0\\max}}{R_0}=\\dfrac{3\\,\\text{V}}{20\\,\\Omega}=0.15\\,\\text{A}$", "因为 $0.15\\,\\text{A}<0.6\\,\\text{A}$，所以电压表会先达到满偏。为了同时保护电压表和电流表，电路允许的最大电流只能是 $I_{\\max}=0.15\\,\\text{A}$。"], why: "如果按电流表满偏 $0.6\\,\\text{A}$ 来算，$R_0$ 两端电压要达到 $0.6\\,\\text{A}\\times20\\,\\Omega=12\\,\\text{V}$，既超过了电压表 $3\\,\\text{V}$ 量程，也超过了 $6\\,\\text{V}$ 电源电压，不可能实现且会烧表。" },
    { title: "第 (3) 问：求 Rₓ 最小阻值并定油量范围", work: ["当 $U_{0\\max}=3\\,\\text{V}$、$I_{\\max}=0.15\\,\\text{A}$ 时，$R_x$ 两端的电压：", "$U_{x\\min}=U-U_{0\\max}=6\\,\\text{V}-3\\,\\text{V}=3\\,\\text{V}$", "此时 $R_x$ 的最小允许阻值：", "$R_{x\\min}=\\dfrac{U_{x\\min}}{I_{\\max}}=\\dfrac{3\\,\\text{V}}{0.15\\,\\text{A}}=20\\,\\Omega$", "查图乙：纵轴 $20\\,\\Omega$ 处的曲线交点在 45 右边第 2 格，对应横轴油量为 $47\\,\\text{L}$。油量减少时 $R_x$ 增大，电流和电压表示数都减小，始终安全，最低可测到 $0\\,\\text{L}$。", "因此允许测量的油量范围是 $0\\sim47\\,\\text{L}$。", "答：（1）通过 $R_0$ 的电流是 $0.1\\,\\text{A}$；（2）此时的油量是 $36\\,\\text{L}$；（3）允许测量的油量范围是 $0\\sim47\\,\\text{L}$。"] }
  ],
  check: "验算第 (3) 问：$R_x=20\\,\\Omega$ 时总电阻 $R_{\\text{总}}=20\\,\\Omega+20\\,\\Omega=40\\,\\Omega$，总电流 $I=\\dfrac{6\\,\\text{V}}{40\\,\\Omega}=0.15\\,\\text{A}<0.6\\,\\text{A}$，电压表示数 $U_0=0.15\\,\\text{A}\\times20\\,\\Omega=3\\,\\text{V}$，两块表均未超量程。",
  scoring: ["参考分法（共 9 分）：第 (1) 问公式 1 分、算出 $0.1\\,\\text{A}$ 得 1 分；第 (2) 问算出 $U_x=4\\,\\text{V}$ 和 $R_x=40\\,\\Omega$ 得 2 分、正确读图得 $36\\,\\text{L}$ 得 1 分；第 (3) 问判出受电压表 $3\\,\\text{V}$ 限制并算出 $I_{\\max}=0.15\\,\\text{A}$ 得 2 分，算出 $R_{x\\min}=20\\,\\Omega$ 得 1 分，读出并写出范围 $0\\sim47\\,\\text{L}$ 得 1 分。"],
  pitfalls: ["第 (3) 问容易只写“最大油量 47L”而忘记写范围“0~47L”，或者错把图乙横轴左端标注的 35L 当作最小允许油量写成“35~47L”。油箱油量小于 35L 时 $R_x$ 更大、电流和电压更小，电路完全安全，所以最小油量是 $0\\,\\text{L}$。", "读图乙时先数清每小格数值：35 到 40 之间有 5 格，每格 $1\\,\\text{L}$；不要把 47L 误读成 46L 或 47.5L。"],
  summary: "传感器串联电路极值题套路：先查图看物理量增大时电阻是变大还是变小，再把每个电表的量程都折算成电流取最小值，最后倒推压敏电阻阻值并回图读数。"
},

"21": {
  keys: [
    { q: "记录在下表中", m: "表格给出 0～8min 共 9 组温度数据，描点后前 6min 平滑连线，6～8min 画水平直线。", at: [[1, "在图甲坐标纸上依次描出 9 个数据点"]] },
    { q: "发现盐水在6min时开始沸腾", m: "从 6min 到 8min 盐水处于沸腾状态，温度一直保持在 99.8℃ 不变。", at: [[2, "从 $6\\,\\text{min}$ 开始沸腾后，6、7、8min 的温度一直保持在 $99.8\\,^\\circ\\text{C}$ 不变"]] },
    { q: "用相同热源对质量和初温均相同的盐水1、盐水2、水（ρ₁＞ρ₂＞ρ水）进行加热", m: "热源、质量、初温都相同，相同时间吸热相等；看图乙水平段高低比沸点，看倾斜段陡缓比吸热能力。", at: [[4, "盐水 1、盐水 2、纯水的质量和初温都相同，又用相同热源加热"]] },
    { q: "图乙标示沸点：盐水1为101℃、盐水2为99.8℃、纯水为99.3℃，且沸腾前盐水1升温最快", src: "题图乙", m: "密度越大沸点越高，且升高相同温度用时越短（吸热越少），说明吸热能力越弱。", at: [[3, "沸点依次为 $101\\,^\\circ\\text{C}>99.8\\,^\\circ\\text{C}>99.3\\,^\\circ\\text{C}$"], [4, "升高相同温度时，盐水 1 用的加热时间最短"]] }
  ],
  crux: 4,
  answer: "（1）见参考描点曲线图；（2）先升高后不变；（3）$99.8\\,^\\circ\\text{C}$；（4）①盐水密度越大，盐水沸点越高；②根据图像，盐水的密度越大，升高相同温度，吸收的热量越少，说明盐水的密度越大，吸热能力越弱，所以对气温的调节能力越弱",
  knowledge: [
    { name: "液体沸腾的温度特点", content: "液体沸腾前吸收热量、温度不断升高；达到沸点开始沸腾后，继续吸收热量，但温度**保持不变**，这个不变的温度就是液体的沸点。" },
    { name: "比热容（吸热能力）与气温调节", content: "相同热源加热质量、初温相同的不同液体时，升高相同温度用时越短（吸热越少），液体的比热容越小、吸热能力越弱，对周围气温的调节作用也就越弱。" }
  ],
  idea: "第 (1)～(3) 问围绕表格数据完成描点连线、总结沸腾前后温度规律和读出沸点；第 (4) 问从图乙里抓两项信息：水平段高度看沸点，倾斜段陡缓（升高相同温度所用时间长短）看比热容与气温调节能力。",
  figures: [
    {
      svg: figQ21,
      caption: "第 (1) 问盐水温度随时间变化图像：0～6min 平滑上升，6～8min 保持在 99.8℃ 水平不变",
      legend: [
        { color: "#e11d48", style: "solid", label: "根据表中 9 组数据描点并平滑连接的曲线" },
        { color: "#2563eb", style: "dashed", label: "盐水在 6min 时开始沸腾的分界线" }
      ]
    }
  ],
  steps: [
    { title: "第 (1) 问：在图甲坐标纸上描点连线", work: ["先看图甲坐标纸每格大小：横轴每 1min 分 2 小格，每小格 $0.5\\,\\text{min}$；纵轴每 $10\\,^\\circ\\text{C}$ 分 2 小格，每小格 $5\\,^\\circ\\text{C}$。", "在图甲坐标纸上依次描出 9 个数据点：$(0, 32)$、$(1, 50.1)$、$(2, 64.9)$、$(3, 79.1)$、$(4, 89.1)$、$(5, 98)$、$(6, 99.8)$、$(7, 99.8)$、$(8, 99.8)$。", "用平滑的曲线连接 0～6min 的各点，6～8min 画成一条在 $99.8\\,^\\circ\\text{C}$ 处的水平直线（注意不要画成生硬的折线）。"] },
    { title: "第 (2)、(3) 问：总结沸腾特点并读出沸点", work: ["对照表格数据和描出的图像：0～6min 沸腾前盐水温度不断升高；从 $6\\,\\text{min}$ 开始沸腾后，6、7、8min 的温度一直保持在 $99.8\\,^\\circ\\text{C}$ 不变。", "盐水沸腾前后的这种变化规律与水一致，共同特点是**先升高后不变**；沸腾时保持不变的温度就是沸点，因此盐水的沸点是 $99.8\\,^\\circ\\text{C}$。"] },
    { title: "第 (4) 问 ①：由图乙得出沸点与密度的规律", work: ["题干给出三种液体的密度关系为 $\\rho_1>\\rho_2>\\rho_{\\text{水}}$。", "看图乙三条水平段对应的纵轴数值：沸点依次为 $101\\,^\\circ\\text{C}>99.8\\,^\\circ\\text{C}>99.3\\,^\\circ\\text{C}$。", "由此初步得出规律：**盐水密度越大，盐水沸点越高**。"] },
    { title: "第 (4) 问 ②：结合图乙解释调节气温作用变弱的原因", work: ["盐水 1、盐水 2、纯水的质量和初温都相同，又用相同热源加热，所以加热时间越长表示吸收的热量越多。", "看图乙沸腾前的三条倾斜直线：升高相同温度时，盐水 1 用的加热时间最短（吸收的热量最少），盐水 2 次之，纯水用的时间最长（吸收的热量最多）。", "上述对比说明盐水的密度越大，升高相同温度吸收的热量越少，即盐水的**比热容越小、吸热能力越弱**。咸水湖含盐量逐渐升高后，湖水密度变大、比热容变小，吸收或放出相同热量时温度变化变大，所以对周围地区气温的调节能力越弱。"], why: "也可以从“加热相同时间（吸收相同热量）时，盐水密度越大、温度升高得越多”来说明盐水吸热能力越弱，两种角度逻辑完全一致。" }
  ],
  scoring: ["参考分法（共 8 分）：第 (1) 问准确描点 1 分、平滑连线及水平段规范 1 分；第 (2) 问 1 分；第 (3) 问 1 分（漏写“℃”扣分）；第 (4) 问 ① 2 分，② 结合图像写清“密度越大、升温相同吸热越少（或吸热相同升温越多）→ 吸热能力越弱 → 调节气温能力变弱”得 2 分。"],
  pitfalls: ["第 (3) 问题干横线后面没有印“℃”，答案必须带单位写成“99.8℃”。", "第 (4) 问 ② 要求“利用图像中的信息分析”，不能只背一句“比热容变小”，必须点出从图乙中看到的现象：升高相同温度所用加热时间更短（吸收热量更少），或加热相同时间升温更高。"],
  summary: "看沸腾对比图像抓住两段：水平段比沸点高低，倾斜段比斜率陡缓（越陡说明吸热能力越弱、比热容越小）。"
},

"22": {
  keys: [
    { q: "猜想“由于导体的阻碍作用，电流通过用电器后会减小”", m: "实验就是要比较灯泡前后的 A 点和 B 点电流是否相等，来检验这个猜想对不对。", at: [[2, "流过灯泡后电流大小没有减小，所以原猜想是**错误**的"]] },
    { q: "闭合开关后，发现灯不亮", m: "简单串联电路灯不亮，常见故障是某处开路（断路）或灯泡短路。", at: [[1, "只要电路中任意一处断开（开路），整个电路就没有电流，灯就不亮"]] },
    { q: "图乙电流表接“−”和“0.6”接线柱，指针指在 0.2 与 0.4 正中间", src: "题图乙", m: "选用 0～0.6A 量程，分度值 0.02A，读出电流为 0.3A。", at: [[2, "选用的是 $0\\sim0.6\\,\\text{A}$ 量程，分度值为 $0.02\\,\\text{A}$"]] },
    { q: "利用（2）的结论推理得出A、C两点的电流关系", m: "利用“电流经过用电器后大小不变”，先推 A 与 B 相等，再推 B 与 C 相等，最后等量代换得 A 与 C 相等。", at: [[3, "电流从 A 点经过灯泡 $\\text{L}_1$ 到达 B 点时大小不变"]] }
  ],
  crux: 3,
  answer: "（1）开关开路（或灯泡开路、灯泡短路等，合理即可）；（2）$0.3$；错误；（3）$I_{\\text{A}}=I_{\\text{B}}$，$I_{\\text{C}}=I_{\\text{B}}$，故 $I_{\\text{A}}=I_{\\text{C}}$（由（2）可知电流通过用电器后大小不变，所以经过 $\\text{L}_1$ 时电流不变，再经过 $\\text{L}_2$ 时电流也不变，因此 A、C 两点电流相等）",
  knowledge: [
    { name: "电流表的读数与串联电路电流规律", content: "电流表读数先看接线柱确定量程和分度值，再数指针格数。串联电路中电流处处相等（$I_{\\text{A}}=I_{\\text{B}}=I_{\\text{C}}$），电流通过用电器后大小不会减小。" }
  ],
  idea: "第 (1) 问从简单串联电路排查灯不亮的常见原因；第 (2) 问紧盯图乙接线柱认准小量程读数，再用多次测量均得 $I_{\\text{A}}=I_{\\text{B}}$ 否定原猜想；第 (3) 问把第 (2) 问的结论分两次连续用在 $\\text{L}_1$ 和 $\\text{L}_2$ 上，用等量代换完成推理。",
  steps: [
    { title: "第 (1) 问：分析灯不亮的可能故障", work: ["图甲是由电源、开关 S 和灯泡 $\\text{L}_1$ 组成的简单串联电路。只要电路中任意一处断开（开路），整个电路就没有电流，灯就不亮；或者灯泡 $\\text{L}_1$ 自身短路也不会亮。", "因此可能存在的故障是**开关开路**（写灯泡开路、导线断路、灯泡短路或电源没电等，任写一种即可）。"] },
    { title: "第 (2) 问：读图乙电流表并判断猜想", work: ["观察图乙电流表下方的接线柱：导线接在“−”和“0.6”上，说明选用的是 $0\\sim0.6\\,\\text{A}$ 量程，分度值为 $0.02\\,\\text{A}$，应读下面一排刻度。", "指针正好指在 0.2 与 0.4 正中间的第 5 小格处，所以 $I_{\\text{A}}=0.2\\,\\text{A}+5\\times0.02\\,\\text{A}=0.3\\,\\text{A}$。", "测得 $I_{\\text{A}}=I_{\\text{B}}$，且更换不同规格灯泡重复多次实验都得到相同结论，说明流过灯泡后电流大小没有减小，所以原猜想是**错误**的。"], why: "更换不同规格的灯泡多次实验，是为了避免偶然性，使实验结论更具普遍性。" },
    { title: "第 (3) 问：用（2）的结论推理 A、C 两点电流关系", work: ["看图丙顶部的电源符号，右长左短（右正左负），闭合开关后电流依次经过 A 点、灯泡 $\\text{L}_1$、B 点、灯泡 $\\text{L}_2$、C 点。", "根据第 (2) 问“电流通过用电器后大小不变”的结论：电流从 A 点经过灯泡 $\\text{L}_1$ 到达 B 点时大小不变，所以 $I_{\\text{A}}=I_{\\text{B}}$；电流再从 B 点经过灯泡 $\\text{L}_2$ 到达 C 点时大小依然不变，所以 $I_{\\text{B}}=I_{\\text{C}}$。", "由等量代换可得 $I_{\\text{A}}=I_{\\text{C}}$，即 A、C 两点电流相等。"] }
  ],
  scoring: ["参考分法（共 6 分）：第 (1) 问 1 分；第 (2) 问每空 1 分（共 2 分）；第 (3) 问写明依据（电流通过用电器不变）、写出 $I_{\\text{A}}=I_{\\text{B}}$ 和 $I_{\\text{B}}=I_{\\text{C}}$ 并推得 $I_{\\text{A}}=I_{\\text{C}}$，共 3 分。"],
  pitfalls: ["第 (2) 问没看下方接线柱，把指针读成上面 $0\\sim3\\,\\text{A}$ 量程的 $1.5\\,\\text{A}$，或者数错分度值把 $0.3\\,\\text{A}$ 错读成 $0.25\\,\\text{A}$。", "第 (3) 问题目要求“写出推理过程”，不能只写一个结论“$I_{\\text{A}}=I_{\\text{C}}$”，必须用 B 点作桥梁写出两步推理。"],
  summary: "电表读数先盯接线柱再看刻度；科学推理题要把前一步结论拆解应用到每一个元件，再用等量代换得出结论。"
},

"23": {
  keys: [
    { q: "无绝缘表层、规格为10Ω/m的电阻丝", m: "无绝缘表层意味着相邻绕线若接触会短路变短（或等效变粗），且绕在接线柱上的长度不计入有效长度。", at: [[4, "两端有一部分电阻丝缠绕在接线柱上，使接入两个接线柱之间的有效长度变短"]] },
    { q: "控制电压表示数2V不变", m: "2V 小于 3V，所以第 (2) 问电压表应选 0～3V 量程（接“3”接线柱）；换电阻后需调节滑动变阻器保压 2V。", at: [[2, "要控制定值电阻两端的电压为 $2\\,\\text{V}$（小于 $3\\,\\text{V}$）"], [3, "需要通过**调节滑动变阻器**（移动滑片）"]] },
    { q: "图乙 B 沿顺时针缠绕接线柱，图丙电压表“−”已接 R 左端、变阻器左下已接 R 右端", src: "题图乙、丙", m: "顺时针拧螺丝时图 B 越拧越紧；图丙补接电压表“3”到 R 右端、开关右端到变阻器上方。", at: [[1, "图乙中 B 方式将电阻丝顺着螺丝拧紧方向（顺时针）缠绕在接线柱上"], [2, "把**电压表“3”接线柱连到定值电阻 R 的右接线柱**"]] },
    { q: "表格四组数据：4Ω 配 0.51A、7Ω 配 0.3A、12Ω 配 0.18A、18Ω 配 0.12A", src: "题干表格", m: "把每组电阻和电流相乘，乘积都在 2.1V 左右近似为定值，说明电流与电阻成反比。", at: [[3, "在实验误差允许范围内，**电流与电阻的乘积是定值**"]] }
  ],
  crux: 2,
  answer: "（1）B；（2）将电压表“3”接线柱连至电阻 $R$ 右接线柱，将开关右接线柱连至滑动变阻器上方接线柱（详见参考作图）；（3）调节滑动变阻器；电流与电阻的乘积是定值；（4）制作简易电阻时，由于一部分电阻丝缠绕在接线柱上导致有效长度变短，电阻变小（或无绝缘表层缠绕接触导致横截面积变大，电阻变小）",
  knowledge: [
    { name: "探究电流与电阻的关系", content: "采用控制变量法：更换不同阻值的定值电阻时，必须移动滑动变阻器滑片，保持定值电阻两端的**电压不变**。结论：当导体两端电压一定时，通过导体的电流与导体的电阻成反比（$IR$ 乘积为定值）。" },
    { name: "影响导体电阻大小的因素", content: "导体的电阻与材料、长度、横截面积和温度有关。材料相同时，导体有效长度越短、横截面积越大，电阻越小。" }
  ],
  idea: "第 (1) 问结合螺丝顺时针拧紧的力学特点选绕线法；第 (2) 问由“控制 2V”定电压表选 0～3V 量程并按“一上一下”补齐两根导线；第 (3) 问算每组 $I\\cdot R$ 的乘积找反比规律；第 (4) 问回扣题干“缠绕到接线柱上”和“无绝缘表层”两个伏笔解释阻值偏小。",
  figures: [
    {
      svg: figQ23,
      caption: "第 (2) 问完整实物电路：黑线为原图已有导线，红线为补画的两根导线",
      legend: [
        { color: "#e11d48", style: "solid", label: "补画导线：①电压表“3”接电阻 R 右端；②开关右端接变阻器右上（或左上）接线柱" }
      ]
    }
  ],
  steps: [
    { title: "第 (1) 问：比较接线柱绕线方式", work: ["接线柱的螺丝帽通常是**顺时针**旋转拧紧的。", "图乙中 A 方式线头只弯了一小段没绕牢，拧紧螺丝时容易滑脱导致接触不良；图乙中 B 方式将电阻丝顺着螺丝拧紧方向（顺时针）缠绕在接线柱上，拧紧螺丝时摩擦力会把电阻丝越拉越紧，连接更牢固、安全，因此采用 **B** 的方式更好。"] },
    { title: "第 (2) 问：选择量程并补全图丙实物电路", work: ["由第 (3) 问可知，实验要控制定值电阻两端的电压为 $2\\,\\text{V}$（小于 $3\\,\\text{V}$），为了读数更精确，电压表应选用 $0\\sim3\\,\\text{V}$ 量程（接“3”接线柱）。", "顺着电流方向检查：电源左负右正，电流从右端正极经开关、滑动变阻器流入定值电阻 $R$ 的右端，再从 $R$ 左端流入电流表“0.6”正接线柱、从“−”流出回电源负极。图丙里电压表“−”接线柱已接在 $R$ 左端，所以把**电压表“3”接线柱连到定值电阻 R 的右接线柱**，保证电压表并联在 $R$ 两端且正进负出。", "滑动变阻器应按“一上一下”串联接入电路。图丙里变阻器左下接线柱已经连到了 $R$ 右端，所以把**开关右接线柱连到滑动变阻器上方金属杆的右上（或左上）接线柱**。"] },
    { title: "第 (3) 问：控制电压不变与表格数据运算", work: ["更换不同阻值的定值电阻接入电路后，由于串联分压，电阻两端的电压会发生变化，需要通过**调节滑动变阻器**（移动滑片）的方式，使电压表示数重新回到 $2\\,\\text{V}$。", "将表格中四组数据的电阻与电流分别相乘：", "第 1 组：$4\\,\\Omega\\times0.51\\,\\text{A}=2.04\\,\\text{V}$；第 2 组：$7\\,\\Omega\\times0.3\\,\\text{A}=2.10\\,\\text{V}$；第 3 组：$12\\,\\Omega\\times0.18\\,\\text{A}=2.16\\,\\text{V}$；第 4 组：$18\\,\\Omega\\times0.12\\,\\text{A}=2.16\\,\\text{V}$。", "运算发现，在实验误差允许范围内，**电流与电阻的乘积是定值**（均约 $2.1\\,\\text{V}$），因此可得电压一定时，电流与电阻成反比。"] },
    { title: "第 (4) 问：解释自制电阻测量值偏小的原因", work: ["对比第 (3) 问数据也能发现端倪：电压表控制为 $2\\,\\text{V}$，但标称阻值与电流的乘积略大于 $2\\,\\text{V}$，说明相同电压下电流偏大，即四个自制电阻的实际阻值都比标称值偏小。", "结合制作过程有两个主要原因：①制作时电阻丝两端有一部分电阻丝缠绕在接线柱上，使接入两个接线柱之间的有效长度变短，电阻变小；②所用电阻丝没有绝缘表层，绕成螺旋状时相邻几圈若相互接触，会使部分电阻丝短路（有效长度变短或横截面积变大），也会使电阻测量值偏小。"] }
  ],
  check: "核对图丙电流走向：电源“+” → 开关 → 变阻器右上 → 滑片 → 变阻器左下 → $R$ 右端 → $R$ 左端 → 电流表“0.6” → 电流表“−” → 电源“−”，电压表“3”接 $R$ 右端、“−”接 $R$ 左端，两块电表全部正进负出，变阻器“一上一下”。",
  scoring: ["参考分法（共 9 分）：第 (1) 问 1 分；第 (2) 问补画两根导线每根 1.5 分（共 3 分，电压表选错量程或变阻器接错“两下”扣分）；第 (3) 问每空 1.5 分（共 3 分）；第 (4) 问答出有效长度变短或无绝缘层接触导致横截面积变大/短路，得 2 分。"],
  pitfalls: ["第 (2) 问容易误把电压表接到“15”接线柱。题目明确控制电压表示数为 $2\\,\\text{V}$，选 $0\\sim3\\,\\text{V}$ 量程分度值更小、读数更准确。", "第 (3) 问第二空不要只写“电流变小”，题干强调“进一步对表格中的数据展开运算”，要明确写出“电流与电阻的乘积是定值”。", "第 (4) 问不要泛泛地答“读数误差”，要紧扣题干特意给出的“无绝缘表层”和“绕到接线柱上”这两个制作细节。"],
  summary: "探究电流与电阻关系实验记住三点：控电压选量程、换电阻调滑片保压不变、算 $IR$ 乘积证反比；自制电阻误差从长度和横截面积两个因素排查。"
}

} };
})();
