/* 2023年10月济南市章丘区博雅新世纪实验学校九年级上学期第一次阶段性测试物理 · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb", GRAY = "#64748b";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a, b) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}${b ? ' font-weight="700"' : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c || INK}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (x, y, r, c) => { const R = r || 14, d = +(R * 0.707).toFixed(1); return `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${c || INK}" stroke-width="${c ? 2.2 : 1.8}"/><path d="M${x - d},${y - d} L${x + d},${y + d} M${x + d},${y - d} L${x - d},${y + d}" stroke="${c || INK}" stroke-width="1.6"/>`; };

/* 第4题：内燃机四冲程侧置气门开闭与活塞方向对比（与原图侧置气门结构一致） */
const cyl = (cx, title, sub1, sub2, lOpen, rOpen, pDir, spark, hi) => {
  const c = hi ? RED : BLUE, tc = hi ? RED : INK, wall = hi ? RED : INK, py = pDir === "up" ? 102 : 108;
  const spring = (vx, yTop, yBot, col) => {
    const n = 4, dy = (yBot - yTop) / n;
    let d = `M${vx - 4},${yTop.toFixed(1)}`;
    for (let i = 0; i < n; i++) d += ` L${vx + 4},${(yTop + (i + 0.5) * dy).toFixed(1)} L${vx - 4},${(yTop + (i + 1) * dy).toFixed(1)}`;
    return `<path d="${d}" stroke="${col}" stroke-width="1.2" fill="none" stroke-linejoin="round"/>`;
  };
  const valve = (vx, open) => {
    const hy = open ? 54 : 63, vc = open ? BLUE : wall;
    return `<line x1="${vx}" y1="${hy + 4}" x2="${vx}" y2="${hy + 55}" stroke="${vc}" stroke-width="1.8"/>` +
      spring(vx, 90, open ? 106 : 112, vc) +
      `<polygon points="${vx - 7},${hy} ${vx + 7},${hy} ${vx + 2.5},${hy + 4.5} ${vx - 2.5},${hy + 4.5}" fill="#e5e7eb" stroke="${vc}" stroke-width="1.6" stroke-linejoin="round"/>`;
  };
  const lFlow = lOpen ? `<path d="M${cx - 46},76 H${cx - 33}" stroke="${BLUE}" stroke-width="1.8" fill="none"/>${head(cx - 30, 76, 0, BLUE, 0.72)}<path d="M${cx - 21},60 Q${cx - 14},60 ${cx - 11},68" stroke="${BLUE}" stroke-width="1.6" fill="none"/>${head(cx - 10, 71, 75, BLUE, 0.65)}` : "";
  const rFlow = rOpen ? `<path d="M${cx + 10},69 Q${cx + 14},60 ${cx + 21},60" stroke="${BLUE}" stroke-width="1.6" fill="none"/>${head(cx + 23, 60, 0, BLUE, 0.65)}<path d="M${cx + 31},76 H${cx + 44}" stroke="${BLUE}" stroke-width="1.8" fill="none"/>${head(cx + 48, 76, 0, BLUE, 0.72)}` : "";
  const arr = pDir === "up" ? `<line x1="${cx}" y1="${py + 23}" x2="${cx}" y2="${py + 10}" stroke="${c}" stroke-width="2.4"/>${head(cx, py + 5, -90, c, 0.8)}` : `<line x1="${cx}" y1="${py + 5}" x2="${cx}" y2="${py + 18}" stroke="${c}" stroke-width="2.4"/>${head(cx, py + 23, 90, c, 0.8)}`;
  const sp = spark ? `<path d="M${cx - 8},60 L${cx - 3},55 L${cx},62 L${cx + 3},55 L${cx + 8},60" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linejoin="round"/>` : "";
  const body = `<path d="M${cx - 43},66 H${cx - 38} V48 H${cx + 38} V66 H${cx + 43} M${cx - 38},66 H${cx - 33} M${cx - 23},66 H${cx - 18} V158 M${cx + 18},158 V66 H${cx + 23} M${cx + 33},66 H${cx + 38} M${cx - 43},86 H${cx - 18} M${cx + 18},86 H${cx + 43}" stroke="${wall}" stroke-width="${hi ? 2.1 : 1.8}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `${body}<rect x="${cx - 4}" y="32" width="8" height="16" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/><line x1="${cx}" y1="48" x2="${cx}" y2="52" stroke="${INK}" stroke-width="1.6"/>` +
    `<rect x="${cx - 16}" y="${py}" width="32" height="28" fill="#e5e7eb" stroke="${wall}" stroke-width="1.8"/><line x1="${cx}" y1="${py + 28}" x2="${cx}" y2="158" stroke="${INK}" stroke-width="2.2"/>` +
    valve(cx - 28, lOpen) + valve(cx + 28, rOpen) + lFlow + rFlow + sp + arr +
    `${tx(cx, 20, title, tc, 15, "middle", hi)}${tx(cx, 182, sub1, tc, 13, "middle")}${tx(cx, 200, sub2, tc, 13, "middle")}`;
};
const figQ4 = svg(460, 214,
  cyl(58, "A 吸气", "进开排闭", "活塞下行", true, false, "down", false, false) +
  cyl(172, "B 压缩", "两气门闭", "活塞上行", false, false, "up", false, true) +
  cyl(288, "C 做功", "两气门闭", "点火下行", false, false, "down", true, false) +
  cyl(402, "D 排气", "排开进闭", "活塞上行", false, true, "up", false, false)
);

/* 第5题：C项正确电路电流路径与电压表极性图 */
const figQ5 = svg(420, 248,
  `<g ${W}><path d="M76,38 H196 M224,38 H344 M76,38 V206 H150 M162,206 H244 M280,206 H344 V38 M76,96 H194 M226,96 H344 M76,148 H196 M224,148 H344 M244,206 H280"/></g>` +
  `<line x1="150" y1="194" x2="150" y2="218" stroke="${INK}" stroke-width="4.2"/><line x1="162" y1="186" x2="162" y2="226" stroke="${INK}" stroke-width="1.8"/>` +
  `${dot(76, 96)}${dot(344, 96)}${dot(76, 148)}${dot(344, 148)}${dot(244, 206, 3)}${dot(280, 206, 3)}` +
  `${lamp(210, 38, 14)}${lamp(210, 148, 14)}<circle cx="210" cy="96" r="16" fill="none" stroke="${BLUE}" stroke-width="2.4"/>` +
  `${head(312, 206, 0, RED, 0.9)}${head(344, 178, -90, RED, 0.9)}${head(344, 122, -90, RED, 0.9)}${head(278, 96, 180, RED, 0.9)}${head(142, 96, 180, RED, 0.9)}${head(76, 122, 90, RED, 0.9)}${head(76, 178, 90, RED, 0.9)}` +
  `${tx(210, 102, "V", BLUE, 18, "middle", true)}${tx(242, 84, "+", RED, 18, "middle", true)}${tx(178, 84, "−", INK, 18, "middle", true)}` +
  `${tx(136, 232, "−", INK, 16, "middle")}${tx(176, 232, "+", RED, 16, "middle")}${tx(262, 232, "S（闭合）", INK, 14, "middle")}` +
  `${tx(210, 17, "L₁（并联）", INK, 13, "middle")}${tx(210, 179, "L₂（并联）", INK, 13, "middle")}`
);

/* 第8题：晶体熔化图像关键时刻标注 */
const q8x = (t) => 58 + t * 15, q8y = (T) => 196 - T * 1.4;
const figQ8 = svg(446, 238,
  `<g stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4" fill="none"><path d="M58,${q8y(80)} H${q8x(5)} V196 M58,${q8y(100)} H${q8x(20)} V196 M${q8x(10)},${q8y(80)} V196 M${q8x(15)},${q8y(80)} V196"/></g>` +
  `<g ${W}><path d="M58,196 V22 M58,196 H412"/><path d="M${q8x(0)},${q8y(20)} L${q8x(5)},${q8y(80)}" stroke-width="2.2"/></g>` +
  `${head(58, 16, -90, INK, 0.9)}${head(418, 196, 0, INK, 0.9)}` +
  `<line x1="${q8x(5)}" y1="${q8y(80)}" x2="${q8x(15)}" y2="${q8y(80)}" stroke="${RED}" stroke-width="2.8"/>` +
  `<line x1="${q8x(15)}" y1="${q8y(80)}" x2="${q8x(20)}" y2="${q8y(100)}" stroke="${BLUE}" stroke-width="2.4"/>` +
  `${dot(q8x(5), q8y(80), 4, RED)}${dot(q8x(10), q8y(80), 4, RED)}${dot(q8x(15), q8y(80), 4, RED)}` +
  `${[20, 80, 100].map((v) => tx(50, q8y(v) + 5, v, v === 80 ? RED : INK, 13, "end")).join("")}` +
  `${[0, 5, 10, 15, 20].map((v) => tx(q8x(v), 214, v, v === 5 || v === 10 || v === 15 ? RED : INK, 13, "middle")).join("")}` +
  `${tx(70, 26, "温度/℃", INK, 14)}${tx(440, 214, "时间/min", INK, 14, "end")}` +
  `${tx(208, 72, "熔点 80℃（固液共存）", RED, 13, "middle")}${tx(140, 104, "开始熔化", RED, 12)}${tx(290, 104, "全部熔化", RED, 12)}` +
  `${tx(96, 154, "固态", INK, 13, "middle")}${tx(332, 42, "液态", BLUE, 13, "middle")}`
);

/* 第13题：电压表测谁（原图节点滑动与等效电路） */
const figQ13 = svg(460, 232,
  `<g ${W}><path d="M44,58 H58 M86,58 H110 M118,58 H134 M134,58 V120 H104 M72,120 H44 V58"/></g>` +
  `<path d="M44,58 H24 V174 H206 V58 H184" stroke="${BLUE}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M134,58 H156" stroke="${RED}" stroke-width="2.6" fill="none"/>` +
  `<line x1="110" y1="42" x2="110" y2="74" stroke="${INK}" stroke-width="1.8"/><line x1="118" y1="49" x2="118" y2="67" stroke="${INK}" stroke-width="4"/>` +
  `${lamp(72, 58, 13)}${lamp(170, 58, 13, RED)}<circle cx="88" cy="120" r="15" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `${dot(44, 58, 3.4, BLUE)}${dot(134, 58, 3.4, RED)}${dot(96, 174, 3, BLUE)}${dot(132, 174, 3, BLUE)}` +
  `${tx(72, 34, "L₁", INK, 15, "middle")}${tx(170, 34, "L₂", RED, 15, "middle")}${tx(88, 126, "V", INK, 16, "middle")}${tx(114, 196, "S（闭合）", BLUE, 13, "middle")}${tx(115, 220, "原图：沿蓝线滑到 L₂ 右端", INK, 13, "middle")}` +
  `<line x1="220" y1="112" x2="242" y2="112" stroke="${INK}" stroke-width="2"/>${head(246, 112, 0, INK, 0.85)}` +
  `<g ${W}><path d="M262,58 H292 M320,58 H356 M262,58 V174 H316 M324,174 H384 M416,174 H442 V116 M384,174 H416"/></g>` +
  `<path d="M356,58 H378 M356,58 V116 H376" stroke="${RED}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>` +
  `<path d="M406,58 H442 V116 H408" stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>` +
  `<line x1="316" y1="160" x2="316" y2="188" stroke="${INK}" stroke-width="1.8"/><line x1="324" y1="166" x2="324" y2="182" stroke="${INK}" stroke-width="4"/>` +
  `${lamp(306, 58, 13)}${lamp(392, 58, 13, RED)}<circle cx="392" cy="116" r="15" fill="none" stroke="${RED}" stroke-width="2"/>` +
  `${dot(356, 58, 3.4, RED)}${dot(442, 116, 3.4, BLUE)}${dot(384, 174, 3)}${dot(416, 174, 3)}` +
  `${tx(306, 34, "L₁ (2V)", INK, 14, "middle")}${tx(392, 34, "L₂ (4V)", RED, 14, "middle")}${tx(392, 122, "V", RED, 16, "middle")}${tx(320, 202, "6V", INK, 13, "middle")}${tx(400, 200, "S", INK, 14, "middle")}${tx(352, 220, "等效图：V 并联测 L₂", INK, 13, "middle")}`
);

/* 第16题：温度计读数放大图 */
const q16y = (t) => 196 - (t - 18) * 12;
const figQ16 = svg(360, 224,
  `<rect x="122" y="34" width="14" height="172" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="124" y="${q16y(24)}" width="10" height="${206 - q16y(24)}" fill="${INK}"/>` +
  Array.from({ length: 14 }, (_, i) => {
    const t = 18 + i, y = q16y(t), len = t % 10 === 0 ? 18 : t % 5 === 0 ? 14 : 9;
    return `<line x1="${122 - len}" y1="${y}" x2="122" y2="${y}" stroke="${INK}" stroke-width="${t % 10 === 0 ? 1.8 : 1.3}"/><line x1="136" y1="${y}" x2="${136 + len}" y2="${y}" stroke="${INK}" stroke-width="${t % 10 === 0 ? 1.8 : 1.3}"/>`;
  }).join("") +
  `<line x1="88" y1="${q16y(20)}" x2="88" y2="${q16y(30)}" stroke="${BLUE}" stroke-width="2.2"/>${head(88, q16y(30) - 4, -90, BLUE, 0.85)}` +
  `<line x1="136" y1="${q16y(24)}" x2="212" y2="${q16y(24)}" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>${dot(136, q16y(24), 3.6, RED)}` +
  `${tx(129, 24, "℃", INK, 16, "middle")}${tx(162, q16y(30) + 5, "30", INK, 16)}${tx(162, q16y(20) + 5, "20", INK, 16)}` +
  `${tx(78, 108, "越往上", BLUE, 13, "end")}${tx(78, 128, "越大", BLUE, 13, "end")}${tx(78, 148, "（零上）", BLUE, 13, "end")}` +
  `${tx(218, q16y(24) - 4, "20℃ 上方第 4 格", RED, 13)}${tx(218, q16y(24) + 16, "示数：24℃", RED, 15, "", true)}${tx(218, 174, "每小格 1℃", INK, 13)}`
);

/* 第17题：验电器电子移动与电流方向对比图 */
const electro = (cx, name, tag, wide) => {
  const dx = wide ? 15 : 8;
  return `<circle cx="${cx}" cy="136" r="34" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/><path d="M${cx - 24},176 H${cx + 24} M${cx - 12},170 L${cx - 18},176 M${cx + 12},170 L${cx + 18},176" ${W}/><line x1="${cx}" y1="74" x2="${cx}" y2="128" stroke="${INK}" stroke-width="2.4"/><circle cx="${cx}" cy="66" r="9" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/><path d="M${cx},128 L${cx - dx},154 M${cx},128 L${cx + dx},154" stroke="${INK}" stroke-width="2"/>${tx(cx, 198, `${name}（${tag}）`, INK, 13, "middle")}`;
};
const figQ17 = svg(420, 208,
  electro(100, "A", "原有正电", true) + electro(320, "B", "连接后也带正电", false) +
  `<line x1="90" y1="56" x2="330" y2="56" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><rect x="190" y="50" width="40" height="12" rx="4" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>` +
  `<line x1="146" y1="30" x2="266" y2="30" stroke="${RED}" stroke-width="2.4"/>${head(274, 30, 0, RED, 0.9)}` +
  `<line x1="274" y1="90" x2="154" y2="90" stroke="${BLUE}" stroke-width="2.4"/>${head(146, 90, 180, BLUE, 0.9)}` +
  `${it(100, 46, "a", INK, 16, "middle")}${it(320, 46, "b", INK, 16, "middle")}` +
  `${tx(210, 20, "电流方向：a 流向 b", RED, 14, "middle", true)}${tx(210, 112, "自由电子：b 移向 a", BLUE, 14, "middle", true)}` +
  `${tx(74, 144, "+", RED, 14, "middle")}${tx(126, 144, "+", RED, 14, "middle")}${tx(298, 144, "+", RED, 14, "middle")}${tx(342, 144, "+", RED, 14, "middle")}`
);

/* 第19题：楼道声光控灯电路图 */
const figQ19 = svg(380, 218,
  `<g ${W}><path d="M56,54 H119 M149,54 H216 M260,54 H324 V162 H260 M216,162 H140 M128,162 H56 V54"/></g>` +
  `<line x1="128" y1="150" x2="128" y2="174" stroke="${INK}" stroke-width="4.2"/><line x1="140" y1="142" x2="140" y2="182" stroke="${INK}" stroke-width="1.8"/>` +
  `${lamp(134, 54, 15)}` +
  `<line x1="216" y1="54" x2="256" y2="34" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>${dot(216, 54, 3.4, RED)}${dot(260, 54, 3.4, RED)}` +
  `<line x1="216" y1="162" x2="256" y2="142" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>${dot(216, 162, 3.4, RED)}${dot(260, 162, 3.4, RED)}` +
  `${tx(134, 88, "L", INK, 16, "middle")}${tx(238, 86, "光控开关", RED, 15, "middle")}${tx(238, 196, "声控开关", RED, 15, "middle")}` +
  `${tx(114, 152, "−", INK, 15, "middle")}${tx(152, 152, "+", INK, 15, "middle")}${tx(134, 198, "电源", INK, 14, "middle")}`
);

/* 第20题：实物连线（黑线为原图已有，红线为补画的 3 根） */
const cell = (x, y) => `<rect x="${x - 14}" y="${y}" width="28" height="58" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/><ellipse cx="${x}" cy="${y}" rx="14" ry="5" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/><rect x="${x - 4}" y="${y - 6}" width="8" height="6" rx="1.5" fill="#9ca3af" stroke="${INK}" stroke-width="1.4"/><ellipse cx="${x}" cy="${y + 58}" rx="14" ry="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>`;
const holder = (x, y, name, lx, ly) => `<polygon points="${x - 32},${y + 10} ${x + 32},${y + 10} ${x + 38},${y - 2} ${x - 26},${y - 2}" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/><circle cx="${x}" cy="${y - 22}" r="13" fill="#fff" stroke="${INK}" stroke-width="1.6"/><path d="M${x - 6},${y - 10} H${x + 6} V${y + 2} H${x - 6} z" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/><path d="M${x - 4},${y - 20} Q${x},${y - 28} ${x + 4},${y - 20}" fill="none" stroke="${INK}" stroke-width="1.2"/>${dot(x - 20, y + 3, 4.2)}${dot(x + 22, y + 3, 4.2)}${tx(lx, ly, name, INK, 16, "middle")}`;
const swBox = (x, y) => `<polygon points="${x - 32},${y + 10} ${x + 32},${y + 10} ${x + 38},${y - 2} ${x - 26},${y - 2}" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/><line x1="${x - 10}" y1="${y + 3}" x2="${x + 18}" y2="${y - 14}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>${dot(x - 20, y + 3, 4.2)}${dot(x + 22, y + 3, 4.2)}`;
const figQ20 = svg(460, 278,
  cell(82, 48) + cell(148, 48) + swBox(102, 198) + holder(244, 198, "L₁", 244, 154) + holder(376, 198, "L₂", 402, 154) +
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M82,42 C24,42 26,154 82,201"/><path d="M124,201 Q174,234 224,201"/><path d="M266,201 Q311,234 356,201"/></g>` +
  `<g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"><path d="M82,110 C82,134 110,134 114,76 C118,16 148,16 148,42"/><path d="M148,110 C172,136 232,116 286,116 C324,116 344,154 356,201"/><path d="M82,201 C82,262 156,262 246,262 C338,262 426,262 398,201"/></g>` +
  `${tx(82, 68, "+", INK, 14, "middle")}${tx(82, 98, "−", INK, 14, "middle")}${tx(148, 68, "+", INK, 14, "middle")}${tx(148, 98, "−", INK, 14, "middle")}` +
  `${tx(114, 24, "①", RED, 16, "middle", true)}${tx(286, 106, "②", RED, 16, "middle", true)}${tx(246, 252, "③", RED, 16, "middle", true)}`
);

/* 第23题(2)：图乙电流表测 A 处电流实物连线 */
const figQ23Wire = svg(440, 316,
  holder(118, 68, "L₁", 168, 48) + holder(96, 168, "L₂", 148, 148) + cell(88, 236) + cell(152, 236) + swBox(314, 192) +
  `<rect x="284" y="20" width="124" height="68" rx="4" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/><rect x="294" y="28" width="104" height="48" fill="#fff" stroke="${INK}" stroke-width="1.3"/><path d="M310,54 Q346,32 382,54" fill="none" stroke="${INK}" stroke-width="1.4"/><line x1="342" y1="60" x2="322" y2="42" stroke="${INK}" stroke-width="1.6"/>${tx(356, 71, "A", INK, 15, "middle", true)}` +
  `<rect x="280" y="88" width="132" height="32" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `${tx(304, 102, "−", INK, 14, "middle", true)}${tx(346, 102, "0.6", INK, 13, "middle", true)}${tx(388, 102, "3", INK, 14, "middle", true)}` +
  `${dot(304, 114, 4.4)}${dot(346, 114, 4.4)}${dot(388, 114, 4.4)}` +
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M88,230 C98,214 118,218 120,264 C122,310 152,310 152,298"/><path d="M152,230 C152,202 224,218 294,195"/><path d="M336,195 C364,174 360,140 346,114"/><path d="M88,298 C24,312 18,242 76,171"/><path d="M76,171 C50,126 56,82 98,71"/></g>` +
  `<g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"><path d="M304,114 C258,128 206,88 140,71"/><path d="M346,114 C312,158 214,186 118,171"/></g>` +
  `${tx(88, 256, "+", INK, 14, "middle")}${tx(88, 286, "−", INK, 14, "middle")}${tx(152, 256, "+", INK, 14, "middle")}${tx(152, 286, "−", INK, 14, "middle")}` +
  `${tx(222, 86, "①", RED, 16, "middle", true)}${tx(222, 160, "②", RED, 16, "middle", true)}`
);

/* 第23题(4)：图丁电流表表盘读数 0.26 A */
const dCx = 190, dCy = 152, dR = 96;
const dPt = (ang, r) => [+(dCx + r * Math.cos(ang * Math.PI / 180)).toFixed(1), +(dCy + r * Math.sin(ang * Math.PI / 180)).toFixed(1)];
const dTicks = Array.from({ length: 31 }, (_, k) => {
  const a = -140 + k * 100 / 30, len = k % 10 === 0 ? 15 : k % 5 === 0 ? 11 : 7;
  const [x1, y1] = dPt(a, dR), [x2, y2] = dPt(a, dR + len);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${k % 10 === 0 ? 1.8 : 1.2}"/>`;
}).join("");
const dTopLbl = [[0, "0"], [10, "1"], [20, "2"], [30, "3"]].map(([k, s]) => { const [x, y] = dPt(-140 + k * 100 / 30, dR + 26); return tx(x, y + 5, s, INK, 14, "middle"); }).join("");
const dBotLbl = [[0, "0"], [10, "0.2"], [20, "0.4"], [30, "0.6"]].map(([k, s]) => { const [x, y] = dPt(-140 + k * 100 / 30, dR - 15); return tx(x, y + 4, s, BLUE, 13, "middle"); }).join("");
const [nx, ny] = dPt(-140 + 13 * 100 / 30, dR + 8);
const figQ23Dial = svg(380, 218,
  `<path d="M${dPt(-140, dR).join(",")} A${dR},${dR} 0 0 1 ${dPt(-40, dR).join(",")}" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  dTicks + dTopLbl + dBotLbl +
  `<line x1="${dCx}" y1="${dCy}" x2="${nx}" y2="${ny}" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>${dot(dCx, dCy, 4, RED)}` +
  `${tx(218, 126, "A", INK, 17, "middle", true)}${tx(190, 22, "0.26 A", RED, 15, "middle", true)}` +
  `<circle cx="136" cy="182" r="5" fill="none" stroke="${BLUE}" stroke-width="2"/><circle cx="190" cy="182" r="5" fill="none" stroke="${BLUE}" stroke-width="2"/><circle cx="244" cy="182" r="5" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M131,182 C116,184 114,198 106,208 M195,182 C210,184 212,198 220,208" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round"/>` +
  `${tx(136, 206, "−", BLUE, 15, "middle", true)}${tx(190, 206, "0.6", BLUE, 14, "middle", true)}${tx(244, 206, "3", INK, 14, "middle")}`
);

/* 第24题：沸腾图像 B 与气泡对比图 C、D */
const figQ24 = svg(460, 224,
  `<g stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4" fill="none"><path d="M48,66 H126 V178 M178,66 V178"/></g>` +
  `<g ${W}><path d="M48,178 V24 M48,178 H238"/></g>${head(48, 18, -90, INK, 0.85)}${head(244, 178, 0, INK, 0.85)}` +
  `<path d="M48,144 L126,65 H224" fill="none" stroke="${BLUE}" stroke-width="2.2"/><path d="M48,144 L178,67 H224" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
  `${tx(42, 70, "100", INK, 13, "end")}${tx(60, 28, "T/℃", INK, 14)}${tx(228, 198, "t/min", INK, 14, "middle")}` +
  `${it(126, 196, 't<tspan font-size="10" dy="3" font-style="normal">1</tspan>', BLUE, 14, "middle")}${it(178, 196, 't<tspan font-size="10" dy="3" font-style="normal">2</tspan>', RED, 14, "middle")}` +
  `${it(82, 96, "a", BLUE, 15, "middle")}${it(146, 124, "b", RED, 15, "middle")}${tx(176, 52, "沸腾：温度不变", INK, 12, "middle")}${tx(140, 217, "图 B（同初温）", INK, 13, "middle")}` +
  `<rect x="280" y="96" width="66" height="80" fill="#f3f4f6" stroke="none"/><path d="M276,78 L280,84 V174 Q280,178 286,178 H340 Q346,178 346,174 V84 L350,78" ${W}/><line x1="280" y1="96" x2="346" y2="96" stroke="${INK}" stroke-width="1.4"/>` +
  `<circle cx="302" cy="162" r="3.5" fill="#fff" stroke="${RED}" stroke-width="1.8"/><circle cx="324" cy="148" r="5" fill="#fff" stroke="${RED}" stroke-width="1.8"/><circle cx="306" cy="130" r="6.8" fill="#fff" stroke="${RED}" stroke-width="1.8"/><circle cx="326" cy="112" r="8.8" fill="#fff" stroke="${RED}" stroke-width="1.8"/>` +
  `${tx(313, 66, "C 沸腾时", RED, 13, "middle", true)}${tx(313, 198, "由小变大", RED, 13, "middle")}` +
  `<rect x="378" y="96" width="66" height="80" fill="#f3f4f6" stroke="none"/><path d="M374,78 L378,84 V174 Q378,178 384,178 H438 Q444,178 444,174 V84 L448,78" ${W}/><line x1="378" y1="96" x2="444" y2="96" stroke="${INK}" stroke-width="1.4"/>` +
  `<circle cx="420" cy="158" r="8.8" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="398" cy="144" r="6.4" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="418" cy="126" r="4.6" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="400" cy="112" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `${tx(411, 66, "D 沸腾前", INK, 13, "middle")}${tx(411, 198, "由大变小", INK, 13, "middle")}`
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-boya-oct-2023"] = { q: {
"1": {
  keys: [
    { q: "温度、热量和内能", m: "分清三个概念：温度是冷热程度，内能是物体自身具有的能量，热量是热传递过程中转移的能量。", at: [["idea", "先辨清温度、热量、内能三个概念的区别"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "内能与温度", content: "一切物体在任何温度下，内部分子都在不停地做无规则运动，所以一切物体都具有内能。" },
    { name: "热量的物理意义", content: "热量是热传递过程中传递能量的多少，是过程量，只能说“吸收”或“放出”，不能说物体“含有”或“具有”热量；热传递时热量总是从温度高的物体传递给温度低的物体。" }
  ],
  idea: "先辨清温度、热量、内能三个概念的区别，再逐项检查有没有绝对化或用词错误的地方。",
  options: [
    { key: "A", correct: false, reason: "这一项说 0℃ 的物体没有内能。实际上一切物体在任何温度下分子都在不停做无规则运动，0℃ 的物体也具有内能。" },
    { key: "B", correct: false, reason: "这一项说只要放热温度就一定降低。晶体凝固（如 0℃ 的水结成 0℃ 的冰）时不断放出热量，但温度保持不变。" },
    { key: "C", correct: false, reason: "这一项说物体“含有的热量越多”。热量是过程量，不能说物体“含有”热量，只能说吸收或放出热量。" },
    { key: "D", correct: true, reason: "发生热传递的条件是存在温度差，在热传递过程中，热量总是从温度高的物体传递给温度低的物体。" }
  ],
  pitfalls: ["看到“放热”就以为温度一定下降，容易漏掉晶体凝固（如 0℃ 的水结成 0℃ 的冰）这类不断放热但温度不变的过程。", "把“内能”和“热量”混用：物体可以“具有”内能，绝不能“含有”热量。"],
  summary: "判断温度、热量、内能关系题，盯紧“0℃ 也有内能”“放热温度不一定降”“热量不能说含有”三条红线。"
},
"2": {
  keys: [
    { q: "蒸发减慢", m: "需要降低液体温度、减小液体表面积或减慢液面上方的空气流动。", at: [["idea", "减慢蒸发要做到“降温、缩面积、慢气流”中的至少一项"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "影响蒸发快慢的因素", content: "蒸发（液体表面发生的汽化现象）的快慢与三个因素有关：液体温度越高、液体表面积越大、液面上方空气流动越快，蒸发越快；反之则越慢。" }
  ],
  idea: "减慢蒸发要做到“降温、缩面积、慢气流”中的至少一项，逐项看每个做法分别改变了这三个因素里的哪一个。",
  options: [
    { key: "A", correct: false, reason: "给湿头发吹热风，既提高了水分的温度，又加快了头发表面的空气流动，会使蒸发加快。" },
    { key: "B", correct: false, reason: "把湿衣服晾在通风向阳处，向阳提高了温度，通风加快了空气流动，会使蒸发加快。" },
    { key: "C", correct: true, reason: "把盛有酒精的瓶口盖严，阻断了酒精液面上方的空气流动，能够使酒精蒸发减慢。" },
    { key: "D", correct: false, reason: "将玻璃板上的水滴向周围摊开，增大了水的表面积，会使蒸发加快。" }
  ],
  pitfalls: ["题目问的是使蒸发**减慢**，审题时不要看成“加快”。"],
  summary: "影响蒸发快慢只看温度、表面积、空气流速三个因素，逐项对照是增大还是减小即可。"
},
"3": {
  keys: [
    { q: "温度随时间变化的图像", m: "先看曲线总体是上升还是下降，再看中间有没有水平段。", at: [[1, "图线从头到尾一直向上走"], [2, "整条曲线没有水平段"]] },
    { q: "曲线持续上升且无水平段", src: "题图", m: "温度持续升高说明在熔化吸热，没有水平段说明没有固定熔点，是非晶体。", at: [[1, "温度不断升高"], [2, "没有固定的熔点，属于非晶体"]] }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "晶体与非晶体的熔化图像", content: "熔化时物质吸热，温度总体上升；凝固时放热，温度总体下降。晶体有固定熔点，熔化图像中间有一段温度不变的水平段；非晶体没有固定熔点，熔化图像持续上升、没有水平段。" }
  ],
  idea: "两步判图像：先看温度走向定熔化还是凝固，再看有无水平段定晶体还是非晶体。",
  steps: [
    { title: "判断熔化还是凝固", work: ["题图横轴是时间，纵轴是温度，图线从头到尾一直向上走，说明物质不断吸热、温度不断升高，描述的是熔化过程。"] },
    { title: "判断晶体还是非晶体", work: ["整条曲线没有水平段，说明该物质熔化时温度一直在变，没有固定的熔点，属于非晶体。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "蜡是非晶体，蜡熔化时持续吸热、温度不断升高，图像持续上升且没有水平段。" },
    { key: "B", correct: false, reason: "海波是晶体，海波熔化到熔点时会有一段温度保持不变的水平段，与题图没有水平段不符。" },
    { key: "C", correct: false, reason: "水的凝固过程不断放热，温度总体应下降，且水结冰是晶体凝固，中间应有 0℃ 的水平段。" },
    { key: "D", correct: false, reason: "玻璃虽然是非晶体，但凝固过程不断放热，温度应随时间不断下降，与题图温度上升相反。" }
  ],
  pitfalls: ["常见非晶体有蜡、玻璃、松香、沥青；常见晶体有冰、海波、萘和各种金属，不要把海波和蜡记混。"],
  summary: "看熔化凝固图像分两步：上升是熔化、下降是凝固；有水平段是晶体、无水平段是非晶体。"
},
"4": {
  keys: [
    { q: "内燃机的四个冲程", m: "判断冲程只看两处：进气门和排气门的开闭情况，以及活塞向上还是向下运动。", at: [["idea", "先看左右两个气门谁开谁闭，再看活塞中间的箭头向上还是向下"]] },
    { q: "压缩冲程", m: "进、排气门都关闭，活塞向上运动，压缩气缸内气体。", at: [["B", "左右两个气门都关闭，活塞箭头向上"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "四冲程内燃机各冲程特征", content: "吸气冲程：进气门开、排气门闭，活塞下行；压缩冲程：两气门都闭，活塞上行，机械能转化为内能；做功冲程：两气门都闭、火花塞点火，活塞下行，内能转化为机械能；排气冲程：进气门闭、排气门开，活塞上行。" }
  ],
  idea: "先看左右两个气门谁开谁闭，再看活塞中间的箭头向上还是向下，按特征逐个对应。",
  figures: [{
    svg: figQ4,
    caption: "四冲程内燃机各图的气门开闭与活塞运动方向对照",
    legend: [
      { color: "#e11d48", style: "solid", label: "压缩冲程（图 B）：两气门关闭、活塞向上运动" },
      { color: "#2563eb", style: "solid", label: "其余冲程中打开的气门与活塞运动方向" }
    ]
  }],
  options: [
    { key: "A", correct: false, reason: "图 A 左侧进气门向上顶开、右侧排气门关闭，活塞箭头向下运动，气体进入气缸，这是吸气冲程。" },
    { key: "B", correct: true, reason: "图 B 左右两个气门都关闭，活塞箭头向上运动，压缩气缸内气体，这是压缩冲程。" },
    { key: "C", correct: false, reason: "图 C 左右两个气门都关闭，顶部火花塞产生火花点燃气缸内气体，活塞箭头向下运动，这是做功冲程。" },
    { key: "D", correct: false, reason: "图 D 左侧进气门关闭、右侧排气门向上顶开，活塞箭头向上运动把废气排出，这是排气冲程。" }
  ],
  pitfalls: ["压缩冲程和做功冲程都是两气门关闭，区分这两个冲程要看活塞方向：上行是压缩，点火下行是做功。"],
  summary: "识别内燃机四冲程记住两步：一看气门（单开必是吸或排），二看活塞（双闭上行是压缩，双闭下行是做功）。"
},
"5": {
  keys: [
    { q: "简单电路连接正确", m: "检查三件事：电流表必须串联、电压表必须并联、两表都要电流从正接线柱流入、从负接线柱流出。", at: [["idea", "从电源正极（长竖线）出发顺着导线画电流方向"]] },
    { q: "四个选项电池均为左短右长", src: "选项图 A 至 D", m: "四个选项里电源右端长线是正极、左端短线是负极，电流都从电源右端出发逆时针流回左端。", at: [["A", "右端长线是正极"], ["D", "右端长线正极出发"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "电流表和电压表的连接规则", content: "电流表必须与被测用电器串联，绝不能不经过用电器直接接在电源两极间（会造成电源短路）；电压表必须与被测用电器并联；两种电表都必须让电流从“+”接线柱流入，从“−”接线柱流出。" }
  ],
  idea: "先认清电池正负极，再从电源正极（长竖线）出发顺着导线画电流方向，逐项查串并联和“正进负出”。",
  figures: [{
    svg: figQ5,
    caption: "选项 C 的电流路径：两灯并联，电压表并联且电流“正进负出”",
    legend: [
      { color: "#e11d48", style: "solid", label: "电流方向：从电源正极出发，经“+”流入电压表、从“−”流出" },
      { color: "#2563eb", style: "solid", label: "电压表 V 并联在两灯及电源两端" }
    ]
  }],
  options: [
    { key: "A", correct: false, reason: "图 A 底部电源右端长线是正极，闭合开关后电流逆时针流动，先经右侧灯泡，再从上方“−”接线柱流入电流表、从下方“+”接线柱流出，电流表的正负接线柱接反了。" },
    { key: "B", correct: false, reason: "图 B 把电流表与灯泡并联在一起，电流表相当于导线，闭合开关后电流不经过灯泡直接通过电流表回到电源负极，造成电源短路，会烧坏电流表和电源。" },
    { key: "C", correct: true, reason: "图 C 中两盏灯泡并联，电压表并联在电路两端；闭合开关后电流从电源右端正极出发，经右侧导线从“+”接线柱流入电压表、从“−”接线柱流出回电源负极，连接完全正确。" },
    { key: "D", correct: false, reason: "图 D 中两盏灯泡串联，电压表并联在右侧灯泡两端；电流从电源右端长线正极出发，经右侧导线先到达电压表的“−”接线柱，电压表的正负接线柱接反了。" }
  ],
  pitfalls: ["这题四幅图的电池都是右正左负，如果习惯性当成左正右负，就会把 A、D 看成“正进负出”而选错。"],
  summary: "判断电表电路正误先看电池长短线定正负极，再查“电流表串、电压表并、两表都正进负出”。"
},
"6": {
  keys: [
    { q: "S₁自动闭合，此时再闭合S，电动机才能启动", m: "安全开关 S₁ 和电源开关 S 必须同时闭合，电动机 M 才工作，缺一不可。", at: [["idea", "两个开关必须同时闭合、相互制约"], ["B", "只有 S 和 S₁ 同时闭合时"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "开关的串联控制", content: "当需要多个开关同时闭合、用电器才能工作（断开任意一个开关用电器就停止）时，这几个开关必须与用电器串联在同一条回路中。" }
  ],
  idea: "两个开关必须同时闭合、相互制约，说明开关 S、安全开关 S₁ 和电动机 M 必须顺次串联。",
  options: [
    { key: "A", correct: false, reason: "图 A 中安全开关 S₁ 与电动机 M 并联；只闭合电源开关 S、断开 S₁ 时电动机就能转，而同时闭合 S 和 S₁ 会直接把电动机和电源短路。" },
    { key: "B", correct: true, reason: "图 B 中电源开关 S、安全开关 S₁ 与电动机 M 顺次串联，只有 S 和 S₁ 同时闭合时电路才接通，电动机才能启动。" },
    { key: "C", correct: false, reason: "图 C 中开关 S 与 S₁ 并联后再和电动机串联，闭合 S 或 S₁ 中的任意一个开关，电动机就会启动，起不到双重安全保护作用。" },
    { key: "D", correct: false, reason: "图 D 中安全开关 S₁ 直接并联在电源两极间；闭合 S₁ 时电源会直接短路，且只闭合 S 时电动机就能单独启动。" }
  ],
  pitfalls: ["不要把“两个开关共同控制”错画成并联；并联是“任选其一就能通”，串联才是“两个都闭才能通”。"],
  summary: "电路设计看开关关系：“缺一不可”选串联，“任一可行”选并联，还要检查闭合开关会不会短路。"
},
"7": {
  keys: [
    { q: "一灯较亮，一灯较暗", m: "两灯亮度不同只是规格不同，不能直接说明电流大小不同。", at: [["A", "亮度不同不影响串联电流相等的结论"]] },
    { q: "L₁、L₂ 与开关 S 顺次连成一条回路", src: "题图", m: "电流从电池正极出发只有一条路径流回负极，两灯是串联的。", at: [["idea", "先沿题图导线找电流路径，确认两灯只有一条通路，属于串联电路"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "串联电路的电流规律", content: "串联电路中，电流只有一条路径，流过电路中每一处的电流都相等，即 $I_1=I_2=I$，与灯泡的亮度或规格无关。" }
  ],
  idea: "先沿题图导线找电流路径，确认两灯只有一条通路，属于串联电路，再用串联电路电流规律判断。",
  options: [
    { key: "A", correct: true, reason: "从题图电源正极出发，电流依次经过开关 S、灯泡 L₂、灯泡 L₁ 回到电源负极，两灯串联。串联电路各处电流相等，所以两灯中的电流一样大，亮度不同不影响串联电流相等的结论。" },
    { key: "B", correct: false, reason: "两灯串联在同一条路径上，通过较暗灯泡的电流和通过较亮灯泡的电流相等，并不更大。" },
    { key: "C", correct: false, reason: "灯泡较亮并不意味着通过较亮灯泡的电流更大，在串联电路中通过两盏灯的电流处处相等。" },
    { key: "D", correct: false, reason: "题图已经清楚给出了两灯的串联连接方式，由串联电路电流处处相等可以直接得出结论，条件充足。" }
  ],
  pitfalls: ["容易凭生活直觉误以为“亮的灯电流大、暗的灯电流小”。只要两灯串联，不管亮暗如何，电流一定完全相等。"],
  summary: "判断两灯电流关系，先沿导线识别串并联；只要是串联，各处电流必然相等。"
},
"8": {
  keys: [
    { q: "熔化时温度随时间变化的图象", m: "题图是熔化图像，横轴是时间，纵轴是温度。", at: [[1, "横轴 5 min 到 15 min"]] },
    { q: "5 min 至 15 min 为 80℃ 水平段", src: "题图", m: "有一段温度保持 80℃ 不变的水平段，说明该物质是晶体，熔点是 80℃，第 5 min 开始熔化、第 15 min 全部熔化。", at: [[1, "温度一直保持 80℃ 不变"], [2, "5 min 才刚开始熔化，15 min 才全部熔化"]] }
  ],
  crux: 1,
  answer: "B",
  knowledge: [
    { name: "晶体熔化图像的三段状态", content: "熔化前（斜上升段）为固态；熔化中（水平段）持续吸热、温度保持在熔点不变，处于固液共存态；全部熔化后（再次斜上升段）为液态。" }
  ],
  idea: "把题图分成 0～5 min、5～15 min、15～20 min 三段，明确每一段的状态和温度，再对照选项判断。",
  figures: [{
    svg: figQ8,
    caption: "晶体熔化三阶段：0～5 min 固态、5～15 min 固液共存、15～20 min 液态",
    legend: [
      { color: "#e11d48", style: "solid", label: "5～15 min 水平段：晶体熔化（固液共存，80℃）" },
      { color: "#2563eb", style: "solid", label: "15 min 以后：全部熔化为液态并继续升温" },
      { color: "#64748b", style: "dashed", label: "各时刻对应的温度与时间辅助线" }
    ]
  }],
  steps: [
    { title: "识别晶体与熔点", work: ["题图横轴 5 min 到 15 min 之间是一条水平直线，说明该物质吸热熔化时温度一直保持 80℃ 不变，因此该物质是晶体，熔点为 80℃。"] },
    { title: "确定各时刻状态", work: ["0～5 min 温度从 20℃ 升到 80℃，为固态；第 5 min 才刚开始熔化，15 min 才全部熔化；第 10 min 正处在 5～15 min 水平段中间，为固液共存态；15 min 之后才全是液态。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "题图在 5～15 min 有明显的温度不变水平段，有固定熔点，所以该物质是晶体，不是非晶体。" },
    { key: "B", correct: true, reason: "水平段对应的纵轴温度是 80℃，说明该物质熔化时温度保持 80℃ 不变，熔点就是 80℃。" },
    { key: "C", correct: false, reason: "第 5 min 是水平段的起点，此时物质刚达到熔点、刚开始熔化；全部熔化是在水平段终点第 15 min。" },
    { key: "D", correct: false, reason: "第 10 min 位于 5～15 min 的熔化过程中，此时既有未熔化的固体又有已熔化的液体，处于固液共存态，还未完全变为液态。" }
  ],
  pitfalls: ["水平段的左端点（5 min）是“开始熔化”，右端点（15 min）才是“全部熔化”，不要把起点当成终点。"],
  summary: "读晶体熔化图盯准水平段：纵轴数值是熔点，左端开始熔、右端全熔完，中间段一定是固液共存。"
},
"9": {
  keys: [
    { q: "串联电路和并联电路", m: "判断生活中用电器是串还是并，不能只看是否同时亮灭，要看坏掉一个会不会影响其余用电器。", at: [["idea", "区分串并联最可靠的办法是看用电器之间是否互不影响"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "串联与并联的本质区别", content: "串联电路各用电器相互影响，一处断路全部停止工作；并联电路各支路用电器互不影响，干路开关可以同时控制所有支路。" }
  ],
  idea: "区分串并联最可靠的办法是看用电器之间是否互不影响，同时注意干路开关也能同时控制多盏并联灯。",
  options: [
    { key: "A", correct: false, reason: "闭合开关后，串联电路中各处的电荷几乎同时开始定向移动，因此串联的两盏灯泡会同时亮起，不会出现离电源正极近的先亮。" },
    { key: "B", correct: false, reason: "马路上的路灯虽然同时亮、同时灭，但其中一盏损坏时其余路灯仍能发光，说明各盏路灯互不影响，是并联的，由干路总开关统一控制。" },
    { key: "C", correct: true, reason: "教室里的各盏电灯彼此互不影响，一盏损坏后其余灯照常工作，所以教室里的电灯是并联连接的。" },
    { key: "D", correct: false, reason: "一个开关同时控制两盏灯，两盏灯既可以串联，也可以并联而把这个开关接在干路上，所以不一定是串联的。" }
  ],
  pitfalls: ["看到“同时亮、同时灭”或“一个开关控制两灯”就断定是串联，这是最常见的误区；并联电路的干路开关同样能做到。"],
  summary: "判断电路串并联不看开关是否同开同关，而看拆掉或烧坏一盏灯后，另一盏灯还能不能继续亮。"
},
"10": {
  keys: [
    { q: "凝成小水滴或凝成小冰晶，这就形成了云", m: "水蒸气变小水滴是液化，水蒸气直接变小冰晶是凝华，云的形成包含两种物态变化。", at: [["A", "云的形成既有水蒸气变小水滴的液化"]] },
    { q: "一些小冰晶又变成小水滴", m: "固态小冰晶变成液态小水滴是熔化，熔化需要吸收热量。", at: [["B", "下落时一些固态小冰晶变成液态小水滴"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "物态变化与吸放热", content: "固态变液态是熔化（吸热）；气态变液态是液化（放热），气体液化有降低温度和压缩体积两种方法；气态直接变固态是凝华（放热）。" }
  ],
  idea: "逐字对照题干中水的状态变化（气态→液态/固态，固态→液态），再结合液化方法和节水常识逐项核查。",
  options: [
    { key: "A", correct: false, reason: "题干说明高空水蒸气凝成小水滴或小冰晶形成云，因此云的形成既有水蒸气变小水滴的液化，也有水蒸气直接变小冰晶的凝华，不是“只有液化”。" },
    { key: "B", correct: true, reason: "下落时一些固态小冰晶变成液态小水滴，属于熔化现象，熔化过程需要吸收热量。" },
    { key: "C", correct: false, reason: "使气体液化有两种办法：一是降低温度，二是压缩体积（如液化石油气），不是只能降低温度。" },
    { key: "D", correct: false, reason: "自然界中的水虽然总量很大，但可供人类直接利用的淡水资源非常有限且分布不均，必须节约用水。" }
  ],
  pitfalls: ["选项 A 中的“只有”两字把凝华漏掉了，做题时对“只有”“只能”这类绝对词要格外留意。"],
  summary: "分析自然界水循环，紧盯物质变化前后的状态（固、液、气），就能准确判断物态变化和吸放热。"
},
"11": {
  keys: [
    { q: "符合生活实际", m: "逐项回忆课本给出的温度与常见电压标准数值，把估测值和实际值逐一比对。", at: [["idea", "逐项核对初中物理常见的温度和电压标准值"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "常见温度与电压值", content: "人体正常体温约 37℃，人体感觉舒适的室温约 23℃～25℃；一节新干电池电压约 1.5V，我国家庭电路电压为 220V，对人体的安全电压不高于 36V。" }
  ],
  idea: "逐项核对初中物理常见的温度和电压标准值，特别注意不要把体温和舒适室温弄混。",
  options: [
    { key: "A", correct: false, reason: "37℃ 是人体的正常体温，人待在 37℃ 的房间里会很热；人体感觉舒适的室温约为 23℃～25℃。" },
    { key: "B", correct: true, reason: "一节全新普通干电池的电压约为 1.5V，符合生活实际。" },
    { key: "C", correct: true, reason: "我国家庭照明电路的电压为 220V，家庭电视机接在家庭电路中，工作电压为 220V。" },
    { key: "D", correct: true, reason: "经验表明，只有不高于 36V 的电压对人体才是安全的，符合生活实际。" }
  ],
  pitfalls: ["把“人体正常体温约 37℃”错当成“人体感觉舒适的室温”，这两种温度相差十几摄氏度。"],
  summary: "记牢常考基准值：舒适室温约 23℃、体温约 37℃、干电池 1.5V、家庭电路 220V、安全电压不高于 36V。"
},
"12": {
  keys: [
    { q: "分析错误的是", m: "本题要选说法有错的选项，先分别判断每项的物态变化名称和吸放热对不对。", at: [["idea", "先逐项判断物态变化名称和吸放热是否正确，再找出说错的选项"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "六种物态变化的吸放热", content: "熔化、汽化、升华需要吸热；凝固（液→固）、液化（气→液）、凝华（气→固）都需要放热。" }
  ],
  idea: "先逐项判断物态变化名称和吸放热是否正确，再找出说错的选项。",
  options: [
    { key: "A", correct: true, reason: "露是空气中的水蒸气夜间遇冷变成的小水滴，由气态变液态是液化现象，液化需要放热，该项分析正确。" },
    { key: "B", correct: false, reason: "雾是空气中的水蒸气遇冷形成的小水滴，属于液化现象（放热）；汽化是液态变气态且吸热，该项把液化说成了汽化。" },
    { key: "C", correct: false, reason: "霜是空气中的水蒸气遇冷直接变成的小冰晶，属于凝华现象，但凝华过程需要**放热**，不是吸热。" },
    { key: "D", correct: false, reason: "冰是液态水遇冷变成固态冰，属于凝固现象，但凝固过程需要**放热**，不是吸热。" }
  ],
  pitfalls: ["本题选的是**错误**的分析，不要惯性选成说法正确的 A 项。", "露、雾、白气都是液态小水滴（液化放热），霜、雾凇、窗花都是固态小冰晶（凝华放热）。"],
  summary: "诗词物态变化题分两步查：先查前后状态定名称，再查“熔汽升吸热、凝液华放热”，最后看清题干选正还是选误。"
},
"13": {
  keys: [
    { q: "电源电压为6V", m: "两灯串联时，L₁ 与 L₂ 两端电压之和等于电源电压 6V。", at: [[3, "$U=6\\,\\text{V}$"]] },
    { q: "电压表的示数为4V", m: "先看清电压表并联在哪盏灯两端，那盏灯的电压就是 4V。", at: [[2, "电压表 V 并联在灯 L₂ 两端，所以 $U_2=4\\,\\text{V}$"]] },
    { q: "电压表左接 L₁ 左侧、右接电源与 L₂ 之间", src: "题图", m: "闭合开关 S 后，从电压表左端沿闭合开关 S 走到 L₂ 右端不经过电源和灯，说明电压表实际并联在 L₂ 两端。", at: [[2, "从电压表左端沿下方闭合的开关 S 走到 L₂ 右端"]] }
  ],
  crux: 2,
  end: [3, "$U_1=U-U_2=6\\,\\text{V}-4\\,\\text{V}=2\\,\\text{V}$"],
  answer: "ACD",
  knowledge: [
    { name: "判断电压表测量对象", content: "把电压表的两个接线点沿导线（可以经过闭合的开关，但不能跨过电源或用电器）滑动，电压表并联在哪个用电器两端，测的就是哪个用电器的电压。" },
    { name: "串联电路的电压规律", content: "串联电路两端的总电压等于各部分电路两端的电压之和，即 $U=U_1+U_2$。" }
  ],
  idea: "先不看电压表，判断 L₁ 和 L₂ 是串联；再用“滑动节点法”看电压表到底并联在谁两端，最后用串联电压规律算另一盏灯的电压。",
  figures: [{
    svg: figQ13,
    caption: "闭合开关 S 后，沿蓝色导线把电压表左端滑到 L₂ 右端，可见电压表实际测的是 L₂ 的电压",
    legend: [
      { color: "#2563eb", style: "solid", label: "经闭合开关 S 连到 L₂ 右端的导线（可视作同一点）" },
      { color: "#e11d48", style: "solid", label: "电压表 V 实际并联测量的灯 L₂（4V）" }
    ]
  }],
  steps: [
    { title: "判断两灯连接方式", work: ["先遮住电压表，闭合开关 S 后，电流从电源正极（左端长线）出发，依次经过 L₁、开关 S、L₂ 回到电源负极，只有一条通路，所以 L₁ 与 L₂ 串联。"] },
    { title: "判断电压表测哪盏灯", work: ["电压表右端接在电源与 L₂ 之间（即 L₂ 左端）；从电压表左端沿下方闭合的开关 S 走到 L₂ 右端，中间没有电源也没有其他用电器。", "因此电压表 V 并联在灯 L₂ 两端，所以 $U_2=4\\,\\text{V}$。"], why: "电压表上方包围了 L₁ 和电源两个元件，下方只包围了 L₂ 一个用电器，电压表测的是不含电源那一侧的用电器 L₂。" },
    { title: "计算 L₁ 两端电压", work: ["串联电路总电压等于各用电器电压之和，已知 $U=6\\,\\text{V}$，可得 L₁ 两端电压：$U_1=U-U_2=6\\,\\text{V}-4\\,\\text{V}=2\\,\\text{V}$。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "电源电压 6V，L₂ 两端电压为 4V，由串联电压规律得 L₁ 两端电压为 $6\\,\\text{V}-4\\,\\text{V}=2\\,\\text{V}$。" },
    { key: "B", correct: false, reason: "4V 是电压表所测的 L₂ 两端电压，L₁ 两端电压应为 2V。" },
    { key: "C", correct: true, reason: "电压表实际并联在 L₂ 两端，所以电压表示数 4V 就是 L₂ 两端的电压。" },
    { key: "D", correct: true, reason: "L₁ 与 L₂ 串联在 6V 电源两端，两灯两端的电压之和等于电源电压 6V（$2\\,\\text{V}+4\\,\\text{V}=6\\,\\text{V}$）。" }
  ],
  check: "把两灯电压相加：$U_1+U_2=2\\,\\text{V}+4\\,\\text{V}=6\\,\\text{V}$，正好等于电源电压 6V。",
  pitfalls: ["最容易看花眼以为电压表画在 L₁ 下方就测 L₁。注意看电压表右侧黑点在**电源右边**，电压表连着电源一起把 L₁ 圈在里面了，所以电压表 V 测的是 L₂，不是 L₁。"],
  summary: "判断电压表测谁用“去源法”：只看电压表两接线点之间不含电源的那条支路，里面是谁就测谁。"
},
"14": {
  keys: [
    { q: "热传递改变物体内能", m: "热传递是内能从高温物体转移到低温物体（能量形式不变），没有通过摩擦或压缩做功。", at: [["idea", "看过程里有没有发生机械能与内能的转化"]] }
  ],
  answer: "BC",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "做功（能量形式发生转化，如摩擦生热把机械能转化为内能）和热传递（内能从高温物体转移到低温物体，能量形式不变）。" }
  ],
  idea: "看过程里有没有发生机械能与内能的转化：有摩擦、敲打、压缩的是做功；靠晒太阳、泡冷水、火烤的是热传递。",
  options: [
    { key: "A", correct: false, reason: "用锯片锯木头时锯片与木头摩擦，克服摩擦做功把机械能转化为内能，这是通过做功改变内能。" },
    { key: "B", correct: true, reason: "盆里的凉水在阳光照射下吸收太阳传来的热量，温度升高、内能增大，这是通过热传递改变内能。" },
    { key: "C", correct: true, reason: "烧红的工件温度高，冷水温度低，热量从高温工件传给低温冷水，工件内能减小，这是通过热传递改变内能。" },
    { key: "D", correct: false, reason: "冬天两手互相来回搓动，手掌克服摩擦做功把机械能转化为内能，这是通过做功改变内能。" }
  ],
  pitfalls: ["不要只看温度升高或降低来区分做功和热传递，关键看能量是“转化”（做功）还是“转移”（热传递）。"],
  summary: "区分做功与热传递看能量变化：摩擦碰撞是机械能变内能（做功），冷热接触或日晒火烤是内能转移（热传递）。"
},
"15": {
  keys: [
    { q: "热现象的说法，正确的是", m: "逐项检查分子动理论、改变内能的两种方式，以及晶体熔化时温度与内能的变化。", at: [["idea", "逐项对应分子动理论、内能改变方式和熔化吸热三条规律来判断"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "分子动理论", content: "一切物质的分子都在不停地做无规则运动（扩散现象可证明）；分子之间同时存在相互作用的引力和斥力。" },
    { name: "内能改变与晶体熔化", content: "做功和热传递都能使物体内能增大；晶体熔化时不断吸热，温度保持在熔点不变，但内能增加。" }
  ],
  idea: "逐项对应分子动理论、内能改变方式和熔化吸热三条规律来判断。",
  options: [
    { key: "A", correct: true, reason: "闻到花香是因为花香分子扩散到了空气中，说明分子在不停地做无规则运动。" },
    { key: "B", correct: true, reason: "胶水把两个物体表面分子拉得很近，利用分子间的引力将物体粘接在一起。" },
    { key: "C", correct: false, reason: "物体的内能增大，既可能是吸收了热量，也可能是外界对物体做了功（如摩擦生热），因此不一定吸收了热量。" },
    { key: "D", correct: true, reason: "冰水混合物处于 0℃，吸收热量时冰逐渐熔化成水，温度保持 0℃ 不变，但因为吸收了热量，内能不断增加。" }
  ],
  pitfalls: ["C 项漏掉了“做功”也能增大内能；D 项中虽然温度不变，但吸收了热量且状态由固态变成液态，内能确实在增加。"],
  summary: "判断热学概念多选题，牢记“内能增大未必吸热（也可做功）”“晶体熔化温度不变但吸热增内能”。"
},
"16": {
  keys: [
    { q: "温度计的示数", m: "先看数字朝哪个方向增大（定零上零下），再数每小格表示几摄氏度，最后读液柱顶端位置。", at: [[1, "刻度 30 在上、20 在下"]] },
    { q: "大量的水作为蒸汽轮机的冷却剂", m: "冷却剂需要吸热能力强的物质，水的比热容在常见液体中最大。", at: [[2, "水的比热容较大"]] }
  ],
  crux: 1,
  answer: "24；比热容",
  knowledge: [
    { name: "温度计的读数", content: "先看刻度自下而上是变大（零上）还是变小（零下），再看相邻刻度线代表的分度值，最后平视液柱上表面读数。" },
    { name: "水的比热容应用", content: "水的比热容较大（$c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$），相同质量的水和其他物质升高相同温度时，水吸收的热量更多，因此常用来做冷却剂。" }
  ],
  idea: "第一空读题图温度计刻度，注意液柱在 20℃ 上方第 4 格；第二空联系水吸热本领强的特性。",
  figures: [{
    svg: figQ16,
    caption: "温度计刻度自下而上增大（零上），每小格 1℃，液柱顶在 20℃ 上方第 4 格",
    legend: [
      { color: "#2563eb", style: "solid", label: "刻度自下而上增大，为零上温度" },
      { color: "#e11d48", style: "dashed", label: "液柱上表面平齐位置：24℃" }
    ]
  }],
  steps: [
    { title: "读温度计示数", work: ["题图温度计刻度 30 在上、20 在下，说明越往上温度越高，为零上温度；20℃ 与 30℃ 之间分成 10 小格，每小格（分度值）是 1℃。", "黑色液柱上表面正好停在 20℃ 上方第 4 小格（25℃ 中长刻度线下方 1 小格），读数为 $20\\,^\\circ\\text{C}+4\\times1\\,^\\circ\\text{C}=24\\,^\\circ\\text{C}$，第一空填 24。"] },
    { title: "说明水作冷却剂的原因", work: ["水的比热容较大，质量相同的水和其他液体升高相同温度时，水吸收的热量更多，冷却效果好，第二空填比热容。"] }
  ],
  pitfalls: ["第一空题干后面已经印了“℃”，横线上直接填 24 即可，不要重复写单位。", "看刻度时先看清 20 和 30 的上下位置，若 20 在 30 上方则是零下温度。"],
  summary: "温度计读数按“辨零上零下→定分度值→数格读数”三步走；用水冷却或取暖，原因都是水的比热容大。"
},
"17": {
  keys: [
    { q: "一带正电荷的金属棒与验电器A的金属球接触", m: "金属中能自由移动的是带负电的电子，带正电是因为电子跑掉了。", at: [[1, "验电器 A 上的部分自由电子转移到金属棒上"]] },
    { q: "用一根带绝缘柄的金属棒ab把两个验电器A、B的金属球连接起来，B验电器也带上了正电荷", m: "电子从 B 跑到 A，使 B 缺电子带正电；电流方向与电子移动方向相反。", at: [[2, "自由电子经金属棒由 b 端向 a 端移动"]] }
  ],
  crux: 2,
  answer: "失去；a流向b",
  knowledge: [
    { name: "物体带电的实质", content: "金属中能够自由移动的是带负电的自由电子，原子核不能自由移动。物体失去电子带正电，得到多余电子带负电。" },
    { name: "电流方向的规定", content: "物理学规定正电荷定向移动的方向为电流方向；负电荷（如自由电子）定向移动的方向与电流方向相反。" }
  ],
  idea: "金属里只有带负电的电子会跑：先判断电子从哪移到哪，再把方向反过来就是电流方向。",
  figures: [{
    svg: figQ17,
    caption: "金属棒 ab 中自由电子由 b 移向 a，电流方向与之相反，为 a 流向 b",
    legend: [
      { color: "#2563eb", style: "solid", label: "自由电子（负电荷）定向移动方向：由 b 到 a" },
      { color: "#e11d48", style: "solid", label: "规定的电流方向（a 流向 b）与正电荷标记" }
    ]
  }],
  steps: [
    { title: "判断验电器 A 得失电子", work: ["带正电的金属棒缺少电子，与不带电的验电器 A 接触时，验电器 A 上的部分自由电子转移到金属棒上，验电器 A 因失去电子而带正电。"] },
    { title: "判断金属棒 ab 中的电流方向", work: ["用金属棒 ab 连接带正电的 A 和不带电的 B 后，B 上的自由电子经金属棒由 b 端向 a 端移动，使 B 也因失去电子而带正电。", "由于电流方向与自由电子（负电荷）定向移动的方向相反，所以金属棒 ab 中的瞬时电流方向是 a 流向 b。"] }
  ],
  pitfalls: ["不要以为是 A 上的正电荷流到了 B。金属导体中正电荷（原子核）不会自由移动，移动的始终是带负电的自由电子。", "不要把电子移动方向（b 流向 a）直接当成电流方向，一定要反向。"],
  summary: "金属接触起电和瞬时电流题分两步：先找带负电的自由电子往哪走，再反向得到电流方向。"
},
"18": {
  keys: [
    { q: "给手机充电时", m: "充电时外界电源给手机供电，手机消耗电能。", at: [[1, "手机消耗电源提供的电能"]] },
    { q: "能量的转化情况", m: "把消耗的电能储存进电池内部，变成化学能。", at: [[2, "把电能转化为化学能储存起来"]] }
  ],
  crux: 1,
  answer: "用电器；电能转化为化学能",
  knowledge: [
    { name: "电路元件与电池的能量转化", content: "电源提供电能，用电器消耗电能。蓄电池（如手机电池）充电时相当于用电器，将电能转化为化学能；放电供电时相当于电源，将化学能转化为电能。" }
  ],
  idea: "分清“充电”和“使用”两种状态：充电时手机在消耗电网的电，所以是用电器。",
  steps: [
    { title: "判断电路角色", work: ["给手机充电时，充电器接在家庭电源上，手机消耗电源提供的电能，因此手机相当于电路中的用电器。"] },
    { title: "判断能量转化", work: ["手机电池在充电过程中把电能转化为化学能储存起来，供以后使用时再释放。"] }
  ],
  pitfalls: ["容易把手机电池习惯性说成“电源”。手机正常使用供电时才是电源，正在充电时是用电器。"],
  summary: "蓄电池两副面孔：充电时是用电器（电能→化学能），放电时是电源（化学能→电能）。"
},
"19": {
  keys: [
    { q: "天黑时，自动闭合，天亮时自动断开", m: "光控开关只在天黑时接通，白天保持断开。", at: [[1, "天黑时光控开关闭合"]] },
    { q: "有人走动时自动闭合，无人走动时自动断开", m: "声控开关只在有人走动时接通，无人时保持断开。", at: [[1, "有人走动时声控开关闭合"]] },
    { goal: true, q: "设计并画出符合要求的电路图", m: "用规范电路符号画出电源、灯泡和两个开关，标注清晰。" }
  ],
  crux: 2,
  answer: "将电源、灯泡L、光控开关和声控开关顺次串联组成闭合电路（见图解）。",
  knowledge: [
    { name: "串联开关电路设计", content: "如果多个条件必须同时满足用电器才能工作，各个控制开关应相互串联，并与用电器、电源组成单一闭合回路。" }
  ],
  idea: "白天即使有人走动灯也不应亮，夜里没人走动灯也不应亮，只有“天黑”且“有人”同时满足时灯才亮，因此两个开关必须串联。",
  figures: [{
    svg: figQ19,
    caption: "楼道灯电路图：电源、灯泡 L、光控开关、声控开关顺次串联",
    legend: [
      { color: "#e11d48", style: "solid", label: "串联接入电路的光控开关与声控开关（同时闭合灯才亮）" }
    ]
  }],
  steps: [
    { title: "分析工作条件", work: ["天黑时光控开关闭合，有人走动时声控开关闭合；只有同时满足天黑和有人走动，楼道灯 L 才应该发光。"] },
    { title: "确定连接方式并规范画图", work: ["将光控开关、声控开关、灯泡 L 与电源顺次串联成一个矩形闭合电路，标注“光控开关”“声控开关”和“L”。"], why: "任一开关断开都会切断整条回路，保证白天有人不亮、夜里无人也不亮，达到节能目的。" }
  ],
  check: "逐一验证四种情况：白天无人（两开关都断，灯不亮）；白天有人（光控断、声控闭，灯不亮）；夜里无人（光控闭、声控断，灯不亮）；夜里有人（两开关都闭，灯亮）。全部满足要求。",
  scoring: ["参考分法（共 3 分）：光控开关、声控开关与灯泡串联 2 分；电源、灯泡、开关符号规范且标注清晰、导线横平竖直无缺口 1 分。"],
  pitfalls: ["不要把光控开关和声控开关画成并联，并联会导致白天有人走动或夜里没人走动时灯也会亮。"],
  summary: "设计控制电路先列“同时满足还是任选其一”：必须同时满足就串联，只需满足其一就并联。"
},
"20": {
  keys: [
    { q: "两灯并联", m: "电流从电源出发后要分成两条独立支路，分别经过 L₁ 和 L₂ 再汇合回电源负极。", at: [[2, "使 L₁ 和 L₂ 各自处于一条支路"]] },
    { q: "开关只控制灯L₁", m: "开关必须和 L₁ 串联在同一条支路上，L₂ 支路要绕过开关直接连到电源正极一侧。", at: [[2, "开关左接线柱直接连着左侧电池正极"]] },
    { q: "导线不许交叉", m: "规划走线路径：L₂ 的正极导线从下方绕行，负极导线从上方绕行，互不相交。", at: [[3, "三根补画导线各自走独立通道，全程不交叉"]] },
    { goal: true, q: "将电路连接完整", m: "先串联两节电池组成电源，再补齐两条并联支路。" }
  ],
  crux: 2,
  answer: "将左侧电池负极接右侧电池正极串联电源；右侧电池负极接灯L₂左接线柱（与L₁右接线柱相连端）；开关左接线柱接灯L₂右接线柱，导线不交叉（见图解）。",
  knowledge: [
    { name: "实物电路的并联与支路开关连接", content: "多节干电池串联时要“首尾相接”（一节负极接另一节正极）；并联支路上的开关只控制本支路用电器，另一支路应从开关前的电源接线点另引导线。" }
  ],
  idea: "先看原图已经连好的 3 根线（左电池正极→开关左端；开关右端→L₁ 左端；L₁ 右端→L₂ 左端），还缺电池串联线、回电源负极线和 L₂ 绕过开关的支路线。",
  figures: [{
    svg: figQ20,
    caption: "黑色为原图已有导线，红色 ①②③ 为补画的 3 根导线，全程不交叉",
    legend: [
      { color: "#e11d48", style: "solid", label: "补画的 3 根导线：①串联两节电池；②电源负极接两灯公共端；③开关左端接 L₂ 右端" }
    ]
  }],
  steps: [
    { title: "连接电源（导线①）", work: ["原图已把左侧电池正极（顶端）连到开关左端，用导线①把左侧电池负极（底端）接到右侧电池正极（顶端），使两节干电池串联。"] },
    { title: "接出 L₂ 独立支路（导线③）", work: ["原图中开关已和 L₁ 串联，而开关左接线柱直接连着左侧电池正极，所以从开关左接线柱引出导线③，沿底部绕行接到 L₂ 右接线柱，使 L₁ 和 L₂ 各自处于一条支路，且开关只控制 L₁。"] },
    { title: "接回电源负极（导线②）", work: ["原图已用导线把 L₁ 右端和 L₂ 左端连成公共端，用导线②把右侧电池负极（底端）沿上方接到 L₂ 左接线柱，三根补画导线各自走独立通道，全程不交叉。"] }
  ],
  check: "从左侧电池正极出发检查电流：到达开关左端分流，一路经开关和 L₁ 到两灯公共端，另一路经导线③和 L₂ 到两灯公共端，汇合后经导线②回右侧电池负极。断开开关时 L₁ 灭、L₂ 仍亮。",
  scoring: ["参考分法（共 3 分）：两节电池正确串联 1 分；两灯并联且开关只控制 L₁ 1 分；导线接在接线柱上且不交叉 1 分。"],
  pitfalls: ["忘记把两节电池首尾串联，只用了一节电池，或者误把电池正接正、负接负。", "把导线③错接到开关右接线柱，那样开关就变成干路开关，会同时控制两盏灯。"],
  summary: "实物补线先顺着原图已有导线找断点：电池要首尾串联，支路开关要让另一条支路从开关前分出去。"
},
"21": {
  keys: [
    { q: "质量为1kg", m: "水的质量 $m=1\\,\\text{kg}$。", at: [[1, "$m=1\\,\\text{kg}$"]] },
    { q: "温度升高了50℃", m: "“升高了”指的是温度变化量 $\\Delta t=50\\,^\\circ\\text{C}$，不是末温为 50℃。", at: [[1, "$\\Delta t=50\\,^\\circ\\text{C}$"]] },
    { q: "c水=4.2×10³J/(kg·℃)", m: "水的比热容已知，可以直接代入吸热公式。", at: [[1, "$c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"]] },
    { goal: true, q: "小火锅中水吸收的热量", m: "用 $Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t$ 计算；“0.1kg 固体酒精”这一问用不到。" }
  ],
  crux: 1,
  end: [2, "$Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times1\\,\\text{kg}\\times50\\,^\\circ\\text{C}=2.1\\times10^5\\,\\text{J}$"],
  answer: "$2.1\\times10^5\\,\\text{J}$",
  knowledge: [
    { name: "物体吸热计算公式", content: "$Q_{\\text{吸}}=cm\\Delta t$，其中 $c$ 是比热容，$m$ 是物体质量（单位 kg），$\\Delta t$ 是升高的温度（即末温与初温之差）。" }
  ],
  idea: "先认清“温度升高了 50℃”直接给出了 $\\Delta t=50\\,^\\circ\\text{C}$，再检验末温未超过沸点，最后代入 $Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t$ 计算。",
  steps: [
    { title: "提取已知量并核对温度变化", work: ["水的质量 $m=1\\,\\text{kg}$，比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，温度变化量 $\\Delta t=50\\,^\\circ\\text{C}$。"], why: "水初温为 20℃，升高 50℃ 后末温为 $20\\,^\\circ\\text{C}+50\\,^\\circ\\text{C}=70\\,^\\circ\\text{C}$，低于标准大气压下水的沸点 100℃，水不会沸腾，可直接按 50℃ 计算；0.1kg 固体酒精与求水吸热无关，不代入。" },
    { title: "代入公式求水吸收的热量", work: ["$Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times1\\,\\text{kg}\\times50\\,^\\circ\\text{C}=2.1\\times10^5\\,\\text{J}$", "答：小火锅中水吸收的热量为 $2.1\\times10^5\\,\\text{J}$。"] }
  ],
  check: "把结果反除检验：$\\dfrac{2.1\\times10^5\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times1\\,\\text{kg}}=50\\,^\\circ\\text{C}$，与题干升高的温度一致。",
  scoring: ["参考分法（共 4 分）：写出公式 $Q_{\\text{吸}}=c_{\\text{水}}m\\Delta t$ 1 分；代入带单位的正确数据（特别注意 $\\Delta t=50\\,^\\circ\\text{C}$）2 分；算出结果 $2.1\\times10^5\\,\\text{J}$ 并作答 1 分。"],
  pitfalls: ["把“温度升高**了** 50℃”误看成“温度升高**到** 50℃”，错算成 $\\Delta t=50\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=30\\,^\\circ\\text{C}$。", "强行把多余条件“0.1kg 固体酒精”代进算式。"],
  summary: "热学吸热题先圈清“升高了”（直接是 $\\Delta t$）还是“升高到”（末温要减初温），再核查是否超过沸点。"
},
"22": {
  keys: [
    { q: "2.5kg，温度为18℃的水，将水加热至98℃", m: "水的质量 $m=2.5\\,\\text{kg}$，初温 $t_0=18\\,^\\circ\\text{C}$，末温 $t=98\\,^\\circ\\text{C}$，用来求水吸收的热量。", at: [[1, "$\\Delta t=98\\,^\\circ\\text{C}-18\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$"]] },
    { q: "由1365.052m³变为1365.157m³", m: "煤气表末示数减初示数，就是消耗煤气的体积 $V$。", at: [[2, "$V=1365.157\\,\\text{m}^3-1365.052\\,\\text{m}^3=0.105\\,\\text{m}^3$"]] },
    { q: "热值q=4×10⁷J/m³", m: "气体燃料热值单位是 $\\text{J/m}^3$，放热用 $Q_{\\text{放}}=Vq$。", at: [[3, "$q=4\\times10^7\\,\\text{J/m}^3$"]] },
    { goal: true, q: "煤气灶烧水的效率", m: "效率等于水吸收的热量除以煤气完全燃烧放出的热量。" }
  ],
  crux: 4,
  end: [4, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{8.4\\times10^5\\,\\text{J}}{4.2\\times10^6\\,\\text{J}}\\times100\\%=20\\%$"],
  answer: "（1）$8.4\\times10^5\\,\\text{J}$；（2）$0.105\\,\\text{m}^3$；（3）$4.2\\times10^6\\,\\text{J}$；（4）$20\\%$",
  knowledge: [
    { name: "燃料热值与放热公式", content: "气体燃料完全燃烧放出的热量 $Q_{\\text{放}}=Vq$，其中 $V$ 是燃料体积（单位 $\\text{m}^3$），$q$ 是气体燃料的热值（单位 $\\text{J/m}^3$）。" },
    { name: "炉灶的热效率", content: "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$，表示被水有效吸收的热量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "四小问环环相扣：先由比热容算水吸收的热量 $Q_{\\text{吸}}$，再把煤气表前后示数相减得体积 $V$，乘热值得 $Q_{\\text{放}}$，最后两数相除求效率。",
  steps: [
    { title: "第（1）问：求水吸收的热量", work: ["水升高的温度 $\\Delta t=98\\,^\\circ\\text{C}-18\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$。", "$Q_{\\text{吸}}=cm\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times2.5\\,\\text{kg}\\times80\\,^\\circ\\text{C}=8.4\\times10^5\\,\\text{J}$"], why: "1 标准大气压下水的沸点是 100℃，98℃ 未超过沸点，可直接用末温减初温求温差。" },
    { title: "第（2）问：求消耗的煤气体积", work: ["$V=1365.157\\,\\text{m}^3-1365.052\\,\\text{m}^3=0.105\\,\\text{m}^3$"], why: "煤气表记录的是累计用气量，用烧水后的示数减去烧水前的示数就是本次消耗的体积。" },
    { title: "第（3）问：求煤气完全燃烧放出的热量", work: ["已知煤气热值 $q=4\\times10^7\\,\\text{J/m}^3$，代入气体燃料放热公式：", "$Q_{\\text{放}}=Vq=0.105\\,\\text{m}^3\\times4\\times10^7\\,\\text{J/m}^3=4.2\\times10^6\\,\\text{J}$"] },
    { title: "第（4）问：求煤气灶烧水的效率", work: ["$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{8.4\\times10^5\\,\\text{J}}{4.2\\times10^6\\,\\text{J}}\\times100\\%=20\\%$", "答：（1）水吸收的热量为 $8.4\\times10^5\\,\\text{J}$；（2）消耗的煤气体积为 $0.105\\,\\text{m}^3$；（3）煤气完全燃烧放出的热量为 $4.2\\times10^6\\,\\text{J}$；（4）煤气灶烧水的效率为 $20\\%$。"] }
  ],
  check: "把 $Q_{\\text{放}}$ 写成同数量级便于核对：$4.2\\times10^6\\,\\text{J}=42\\times10^5\\,\\text{J}$，$\\dfrac{8.4\\times10^5\\,\\text{J}}{42\\times10^5\\,\\text{J}}=0.2=20\\%$；效率小于 $100\\%$，符合实际。",
  scoring: ["参考分法（共 8 分）：第（1）问公式、代入、结果正确 2 分；第（2）问相减正确得 $0.105\\,\\text{m}^3$ 2 分；第（3）问公式、代入、结果正确 2 分；第（4）问公式、代入、结果正确 2 分。"],
  pitfalls: ["计算 $1365.157\\,\\text{m}^3-1365.052\\,\\text{m}^3$ 时小数点对齐出错，误算成 $0.15\\,\\text{m}^3$ 或 $0.015\\,\\text{m}^3$。", "求效率时把 $8.4\\times10^5\\,\\text{J}$ 和 $4.2\\times10^6\\,\\text{J}$ 的指数看成相同，错算成 $200\\%$；注意热效率一定小于 $100\\%$。"],
  summary: "热效率大题按固定流水线算：先算水吸热 $cm\\Delta t$，再算燃料放热 $Vq$（或 $mq$），最后相除乘 $100\\%$。"
},
"23": {
  keys: [
    { q: "探究并联电路的电流规律", m: "两灯并联，A 在 L₁ 支路，B 在 L₂ 支路，C 在干路，干路电流等于各支路电流之和。", at: [[2, "A 处位于灯 L₁ 所在的支路"]] },
    { q: "电流表测A处的电流", m: "电流表必须只与 L₁ 串联，不能让 L₂ 的电流也流过电流表。", at: [[2, "让电流表只串联在 L₁ 支路中"]] },
    { q: "如图（丙）所示", m: "图丙电流表指针向左反向偏转，是正负接线柱接反了。", at: [[3, "指针向零刻度线左侧反向偏转"]] },
    { q: "如图丁所示", m: "图丁接的是“−”和“0.6”，量程 0～0.6A，每小格 0.02A。", at: [[4, "图丁电流表接入的是“−”和“0.6”两个接线柱"]] },
    { q: "表格中仅有第 1 组数据", src: "题干表格", m: "只测一次就下结论存在偶然性，需要换不同规格灯泡多次实验。", at: [[5, "只测了一组实验数据就得出结论"]] }
  ],
  crux: 2,
  answer: "（1）断开；（2）将电流表“-”接线柱与灯L₁右接线柱相连，将电流表“0.6”接线柱（或开关右接线柱）与灯L₂右接线柱相连（见图解）；（3）电流表的正负接线柱接反；（4）0.26；（5）只由一组实验数据得出的结论不具有普遍性；换用不同规格的灯泡多次实验",
  knowledge: [
    { name: "并联电路的电流规律", content: "并联电路中，干路电流等于各支路电流之和，即 $I_C=I_A+I_B$；探究普遍规律时必须换用不同规格的用电器进行多次实验，避免偶然性。" },
    { name: "电流表的规范使用与读数", content: "连接电路时开关断开；电流表与被测支路串联且电流“正进负出”，反接会反偏；0～0.6A 量程每小格为 0.02A。" }
  ],
  idea: "逐问突破：第（1）问记安全规范；第（2）问按图甲让 L₂ 支路绕过电流表；第（3）（4）问分别看图丙指针方向与图丁量程格数；第（5）问看实验次数太少的问题。",
  figures: [
    {
      svg: figQ23Wire,
      caption: "第（2）问实物连线：黑线为原图已有，红线①②使两灯并联且电流表只测 L₁ 支路（A 处）电流",
      legend: [
        { color: "#e11d48", style: "solid", label: "补画的 2 根导线：①电流表“−”接 L₁ 右端；②电流表“0.6”接 L₂ 右端" }
      ]
    },
    {
      svg: figQ23Dial,
      caption: "第（4）问图丁电流表读数：选用 0～0.6A 量程，指针指在 0.2A 右侧第 3 小格，读数为 0.26A",
      legend: [
        { color: "#2563eb", style: "solid", label: "接入“−”和“0.6”接线柱：量程 0～0.6A，分度值 0.02A" },
        { color: "#e11d48", style: "solid", label: "指针指在 0.2A 后第 3 小格，示数为 0.26A" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：连接电路时的开关状态", work: ["连接电路时，为了防止接线过程中发生短路损坏器材，开关必须处于**断开**状态。"] },
    { title: "第（2）问：按图甲连接实物图乙", work: ["看图甲电路，A 处位于灯 L₁ 所在的支路。原图乙中开关右端已经连到了电流表“0.6”接线柱，两灯左端也已连回左侧电池负极。", "补画导线①：把电流表“−”接线柱接到灯 L₁ 右接线柱，让电流表只串联在 L₁ 支路中；补画导线②：把电流表“0.6”接线柱（或开关右接线柱）接到灯 L₂ 右接线柱，让 L₂ 支路不经过电流表。"], why: "如果把 L₂ 右端错接到电流表“−”接线柱，L₁ 和 L₂ 的电流会一起流过电流表，测出来的就变成干路 C 处的电流了。" },
    { title: "第（3）问：分析图丙反偏原因", work: ["闭合开关后，图丙中电流表指针向零刻度线左侧反向偏转，原因是**电流表的正负接线柱接反**了。"], why: "电流从“−”接线柱流入、“+”接线柱流出时，指针会反向偏转，严重时会打弯指针。" },
    { title: "第（4）问：读取图丁电流表示数", work: ["图丁电流表接入的是“−”和“0.6”两个接线柱，量程为 0～0.6A，一大格 0.2A 分成 10 小格，每小格 0.02A。", "指针在 0.2A 右侧第 3 小格，示数为 $0.2\\,\\text{A}+3\\times0.02\\,\\text{A}=0.26\\,\\text{A}$，表内空格填 0.26。"] },
    { title: "第（5）问：评估实验不足与改进措施", work: ["表格里只测了一组实验数据就得出结论，这样得出的结论具有偶然性、不具有普遍性。", "改进方法：换用不同规格的灯泡进行多次实验，再对比多组数据归纳规律。"], why: "只做一次实验可能恰好碰上特殊数值，换不同规格的灯泡多测几组，规律才可靠。" }
  ],
  check: "把表格三数代入并联规律核验：$I_A+I_B=0.84\\,\\text{A}+0.26\\,\\text{A}=1.10\\,\\text{A}$，正好等于干路电流 $I_C=1.10\\,\\text{A}$。",
  scoring: ["参考分法（共 12 分）：第（1）问 2 分；第（2）问正确连线 2 分；第（3）问 2 分；第（4）问 2 分；第（5）问两空各 2 分。"],
  pitfalls: ["第（2）问容易把 L₂ 右端接到电流表“−”接线柱上，导致电流表测成干路电流。", "第（4）问错看成上排 0～3A 量程读作 1.3A；读数前一定要先看下面接的是“0.6”还是“3”。"],
  summary: "探究并联电流规律记住四点：接线先断开关、测支路要把另一支路接在电表前、反偏是正负接反、找规律要换不同规格灯泡多测几次。"
},
"24": {
  keys: [
    { q: "所测水的沸点高于100℃", m: "1 标准大气压下水的沸点是 100℃，沸点越高说明水面上方气压越高。", at: [[1, "液体的沸点随气压的增大而升高"]] },
    { q: "a、b两种图像不同", m: "观察图 B：a、b 初温相同、加热装置相同，但到达 100℃ 用时不同，说明水的质量不同。", at: [[2, "两条图线起点相同（初温相同）"]] },
    { q: "水沸腾时的主要特点", m: "看图 B 水平段：继续加热（持续吸热）但纵轴温度不再升高。", at: [[3, "持续吸热，温度不变"]] },
    { q: "如图C、D你认为哪一种是水沸腾时的情景", m: "沸腾时整杯水上下温度相同，气泡上升不断有水蒸气进入且水压变小，气泡由小变大。", at: [[4, "图 C 中气泡在上升过程中由小变大"]] }
  ],
  crux: 2,
  answer: "（1）水面上方气压高于一个标准大气压；（2）质量；（3）持续吸热，温度不变；（4）C",
  knowledge: [
    { name: "水的沸腾特点与沸点", content: "水沸腾时持续吸热但温度保持在沸点不变；液体的沸点随液面上方气压的增大而升高，1 标准大气压下纯水的沸点为 100℃。" },
    { name: "水沸腾前后的气泡变化", content: "沸腾前杯底水温高、上层水温低，气泡上升遇冷液化变小；沸腾时整杯水温度相同，水剧烈汽化进入气泡且上升时水压减小，气泡由小变大。" }
  ],
  idea: "把四小问分别对应到四个核心考点：气压对沸点的影响、加热时间与水质量的关系、沸腾图像水平段的意义、沸腾前后气泡大小变化。",
  figures: [{
    svg: figQ24,
    caption: "图 B 比较 a、b 两组加热用时（决定于水的质量）；图 C、D 比较沸腾时与沸腾前的气泡变化",
    legend: [
      { color: "#2563eb", style: "solid", label: "图像 a：用时 t₁ 较短，水的质量较小" },
      { color: "#e11d48", style: "solid", label: "图像 b（质量较大）与图 C（沸腾时气泡由小变大）" },
      { color: "#64748b", style: "dashed", label: "沸点 100℃ 及沸腾时刻 t₁、t₂ 辅助线" }
    ]
  }],
  steps: [
    { title: "第（1）问：分析沸点高于 100℃ 的原因", work: ["1 标准大气压下水的沸点是 100℃，液体的沸点随气压的增大而升高。", "图 A 烧杯口加了纸板盖，可能使水面气压略高于一个标准大气压，所以原因可能是**水面上方气压高于一个标准大气压**。"] },
    { title: "第（2）问：分析图 B 中 a、b 不同的原因", work: ["看图 B 纵轴起点，a、b 两条图线起点相同（初温相同），最终都到达 100℃，两组酒精灯等加热装置相同，但 b 沸腾所需时间 $t_2$ 大于 a 所需时间 $t_1$。", "升温相同而 b 吸收的热量更多，由 $Q_{\\text{吸}}=cm\\Delta t$ 可知，原因是两组水的**质量**不同（b 组水的质量更大）。"] },
    { title: "第（3）问：归纳水沸腾的特点", work: ["图 B 中 $t_1$（或 $t_2$）之后图线变为水平直线，酒精灯仍在加热但温度稳定在 100℃，说明水沸腾时**持续吸热，温度不变**。"] },
    { title: "第（4）问：区分沸腾前后的气泡图", work: ["水沸腾时，整杯水上下温度相同，大量水蒸气不断汽化进入气泡，加上越靠近水面水的压强越小，气泡体积越来越大。", "图 C 中气泡在上升过程中由小变大，是沸腾时的情景；图 D 中气泡由大变小，是沸腾前的情景，所以填 **C**。"] }
  ],
  scoring: ["参考分法（共 8 分）：第（1）问 2 分；第（2）问 2 分；第（3）问写出“持续吸热”和“温度不变”两层意思 2 分；第（4）问 2 分。"],
  pitfalls: ["第（3）问只写“温度不变”容易扣分，一定要把“持续吸热”和“温度不变”写完整。", "第（4）问把图 C 和图 D 记反：记住“沸腾时向上越涨越大（图 C），沸腾前向上越缩越小（图 D）”。"],
  summary: "水沸腾实验抓四条：高气压高沸点、同装置同初温质量大加热久、沸腾吸热温度不变、沸腾气泡由小变大。"
}
} };
})();
