/* 2025年8月济南市市中区育英中学新初三适应性测试物理试题 · 逐题精讲 */
(function () {
const RED = "#e11d48", BLUE = "#2563eb", GREEN = "#16a34a", INK = "#1f2937", GRAY = "#64748b";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const sub = (a, b) => `${a}<tspan font-size="11" dy="4" font-style="normal">${b}</tspan>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10.5 * s).toFixed(1)},${(-4.4 * s).toFixed(1)} L${(-10.5 * s).toFixed(1)},${(4.4 * s).toFixed(1)} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const arrow = (x1, y1, x2, y2, c, w) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1; const ex = (x2 - dx / L * 7).toFixed(1), ey = (y2 - dy / L * 7).toFixed(1); return `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${c}" stroke-width="${w || 2.4}" stroke-linecap="round"/>${head(x2, y2, d, c)}`; };
const ray = (x1, y1, x2, y2, c, m) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, t = m || 0.55; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.2"/>${head((x1 + (x2 - x1) * t).toFixed(1), (y1 + (y2 - y1) * t).toFixed(1), d, c, 0.9)}`; };
const dim = (x1, y1, x2, y2, c) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1; const sx = (x1 + dx / L * 6).toFixed(1), sy = (y1 + dy / L * 6).toFixed(1), ex = (x2 - dx / L * 6).toFixed(1), ey = (y2 - dy / L * 6).toFixed(1); return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${c}" stroke-width="1.8"/>${head(x2, y2, d, c, 0.78)}${head(x1, y1, d + 180, c, 0.78)}`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.6}" fill="${c || INK}"/>`;
const hatchH = (x1, x2, y, step) => { const s = step || 10; let d = `M${x1},${y} H${x2}`; for (let x = x1 + 6; x <= x2; x += s) d += ` M${x},${y} L${x - 6},${y + 8}`; return `<path d="${d}" stroke="${INK}" stroke-width="1.3" fill="none"/>`; };
const hatchV = (x, y1, y2, step) => { const s = step || 10; let d = `M${x},${y1} V${y2}`; for (let y = y1 + 6; y <= y2; y += s) d += ` M${x},${y} L${x - 8},${y + 6}`; return `<path d="${d}" stroke="${INK}" stroke-width="1.3" fill="none"/>`; };

/* 第 4 题：重心竖直线与支撑面对比 */
const figQ4 = svg(440, 224,
  /* 左侧：A 虚坐 */
  hatchH(24, 198, 178, 12) +
  `<circle cx="72" cy="46" r="11" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M72,57 V112 H128 V176 H148" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M72,74 L106,86" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>` +
  `<line x1="88" y1="32" x2="88" y2="196" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>` +
  dot(88, 108, 4.2, RED) +
  arrow(88, 108, 88, 168, RED, 2.4) +
  arrow(138, 176, 138, 116, BLUE, 2.4) +
  it(70, 152, "G", RED, 16) +
  it(148, 142, sub("F", "支"), BLUE, 16) +
  it(98, 106, "O", INK, 14) +
  tx(110, 208, "A. 虚坐：不在同一直线上", INK, 13, "middle") +
  /* 中间分隔虚线 */
  `<line x1="220" y1="16" x2="220" y2="212" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>` +
  /* 右侧：B 单手倒立 */
  hatchH(242, 416, 178, 12) +
  `<line x1="330" y1="22" x2="330" y2="194" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>` +
  `<path d="M300,34 L330,78 L360,34 M330,78 V176 M318,176 H342" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="306" cy="148" r="10" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  dot(330, 96, 4.2, RED) +
  arrow(327, 96, 327, 154, RED, 2.4) +
  arrow(333, 176, 333, 118, BLUE, 2.4) +
  it(344, 100, "O", INK, 14) +
  it(344, 136, sub("F", "支"), BLUE, 16) +
  it(312, 122, "G", RED, 16, "end") +
  tx(330, 208, "B. 单手倒立：在同一直线上", INK, 13, "middle")
);

/* 第 6 题：光从水斜射入空气折射成虚像 */
const figQ6 = svg(420, 236,
  `<rect x="30" y="114" width="360" height="106" fill="#dbeafe" stroke="none"/>` +
  `<line x1="30" y1="114" x2="390" y2="114" stroke="${INK}" stroke-width="2.2"/>` +
  `<line x1="204" y1="20" x2="204" y2="216" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="6 4" fill="none"/>` +
  /* 真实文字 P(140,204) -> 入射点 O(204,114) -> 眼睛 (336,34) */
  ray(140, 204, 204, 114, BLUE, 0.56) +
  ray(204, 114, 336, 34, RED, 0.55) +
  /* 折射光反向延长线到虚像 P'(140, 152.8) */
  `<line x1="204" y1="114" x2="140" y2="153" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>` +
  dot(140, 204, 4.2, BLUE) +
  dot(140, 153, 4.2, RED) +
  /* 角度弧线：入射角 i (法线下侧左) 与折射角 r (法线上侧右) */
  `<path d="M204,152 A38,38 0 0 1 182,145" fill="none" stroke="${BLUE}" stroke-width="1.5"/>` +
  `<path d="M204,76 A38,38 0 0 1 236,94" fill="none" stroke="${RED}" stroke-width="1.5"/>` +
  /* 眼睛示意 */
  `<path d="M338,26 Q356,34 338,44 M344,31 Q350,35 344,39" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>` +
  dot(344, 35, 2.5, INK) +
  tx(46, 98, "空气", INK, 15) +
  tx(46, 138, "水", INK, 15) +
  tx(212, 34, "法线", GRAY, 13) +
  it(185, 166, "i", BLUE, 16) +
  it(220, 74, "r", RED, 16) +
  tx(130, 209, "杯底文字 P", BLUE, 13, "end") +
  tx(130, 158, "虚像 P'（偏高）", RED, 13, "end") +
  tx(356, 39, "眼睛", INK, 13) +
  tx(268, 100, "r > i（远离法线）", RED, 13)
);

/* 第 10 题：地磁场与趋磁细菌运动方向 */
const figQ10 = svg(440, 234,
  /* 地球 */
  `<circle cx="192" cy="117" r="68" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  /* 地磁条形磁铁（上 S 下 N） */
  `<rect x="176" y="70" width="32" height="47" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="176" y="117" width="32" height="47" fill="#fff" stroke="${BLUE}" stroke-width="1.8"/>` +
  tx(192, 100, "S", INK, 18, "middle") +
  tx(192, 148, "N", BLUE, 18, "middle") +
  tx(192, 24, "地理北极（地磁 S 极附近）", INK, 13, "middle") +
  tx(192, 218, "地理南极（地磁 N 极附近）", BLUE, 13, "middle") +
  /* 左右宽弧地磁感线（由下向上，明显在地球外部） */
  `<path d="M192,186 C70,198 70,36 192,48" fill="none" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>` +
  `<path d="M192,186 C314,198 314,36 192,48" fill="none" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>` +
  head(100, 114, -90, BLUE, 0.95) +
  head(284, 114, -90, BLUE, 0.95) +
  tx(48, 112, "地磁感线", BLUE, 13, "middle") +
  tx(48, 130, "由南向北", BLUE, 13, "middle") +
  /* 右侧海洋中趋磁细菌运动方向（由北向南，趋向地磁 N 极） */
  `<ellipse cx="332" cy="84" rx="13" ry="8" fill="${INK}"/>` +
  `<path d="M332,76 L332,56" stroke="${INK}" stroke-width="1.6" fill="none"/>` +
  arrow(332, 100, 332, 168, RED, 2.8) +
  tx(350, 88, "趋磁细菌", INK, 13) +
  tx(348, 132, "由北向南", RED, 14) +
  tx(348, 152, "趋向地磁 N 极", RED, 12)
);

/* 第 14 题：注水两阶段与 W-t 图像 */
const figQ14 = svg(460, 226,
  /* 阶段 1：静止在底 */
  `<rect x="20" y="128" width="80" height="44" fill="#dbeafe" stroke="none"/>` +
  `<path d="M20,56 V172 H100 V56" ${W}/>` +
  `<rect x="45" y="96" width="30" height="76" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  tx(60, 42, "① 0～t₁ 未浮起", BLUE, 13, "middle") +
  tx(60, 196, "静止，W = 0", BLUE, 12, "middle") +
  /* 阶段 2：漂浮上升 */
  `<rect x="138" y="88" width="80" height="84" fill="#dbeafe" stroke="none"/>` +
  `<path d="M138,56 V172 H218 V56" ${W}/>` +
  `<rect x="163" y="64" width="30" height="76" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  arrow(204, 126, 204, 86, RED, 2.2) +
  tx(178, 42, "② t > t₁ 漂浮上升", RED, 13, "middle") +
  tx(178, 196, "F₁ = G木 不变，匀速上升", RED, 12, "middle") +
  /* 右侧 W-t 坐标图 */
  `<g ${W}><path d="M286,172 V34 M286,172 H440"/></g>` +
  head(286, 28, -90, INK, 0.9) +
  head(446, 172, 0, INK, 0.9) +
  `<line x1="286" y1="172" x2="344" y2="172" stroke="${BLUE}" stroke-width="3.2"/>` +
  `<line x1="344" y1="172" x2="424" y2="52" stroke="${RED}" stroke-width="2.8"/>` +
  dot(344, 172, 3.8, RED) +
  it(268, 38, "W", INK, 16) +
  it(438, 192, "t", INK, 16) +
  it(274, 188, "O", INK, 14) +
  it(344, 192, sub("t", "1"), RED, 14, "middle") +
  tx(334, 86, "W = F₁h", RED, 13, "middle") +
  tx(334, 104, "均匀增大", RED, 13, "middle")
);

/* 第 15 题图 1：串联电路与接线柱 1 接 3（电源右正左负，顺时针电流） */
const figQ15Circuit = svg(440, 224,
  /* 顶部固定支架 */
  hatchH(48, 112, 22, 8) +
  /* 串联主回路导线 */
  `<g ${W}>` +
    `<path d="M80,22 V52 M80,42 H135 M165,42 H218 M228,42 H352 V76 M352,132 V166 H312 M276,166 H232"/>` +
    `<path d="M80,52 L88,58 L72,68 L88,78 L72,88 L88,98 L72,108 L88,116 L80,122 V168"/>` +
    `<polygon points="80,168 92,175 92,189 80,196 68,189 68,175"/>` +
    `<path d="M80,134 H168"/>` +
    `<circle cx="150" cy="42" r="15"/>` +
    `<rect x="342" y="76" width="20" height="56"/>` +
    `<rect x="172" y="98" width="14" height="36" fill="#f3f4f6"/>` +
    `<path d="M179,80 V98 M179,170 V188"/>` +
    `<path d="M276,166 H312"/>` +
  `</g>` +
  /* 电池：左短粗(-)，右长细(+) 与原图一致 */
  `<line x1="218" y1="33" x2="218" y2="51" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="228" y1="25" x2="228" y2="59" stroke="${INK}" stroke-width="1.8"/>` +
  /* 接入电路的 Pb 段（蓝色粗框） */
  `<rect x="172" y="134" width="14" height="36" fill="none" stroke="${BLUE}" stroke-width="2.6"/>` +
  /* 虚线框 */
  `<rect x="148" y="64" width="98" height="146" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="6 4"/>` +
  head(171, 134, 0, INK, 0.85) +
  /* 接线柱 1 与 3 用红线连接 */
  `<path d="M228,170 V190 H183" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="179" cy="78" r="3.5" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<circle cx="179" cy="190" r="3.5" fill="#fff" stroke="${RED}" stroke-width="1.8"/>` +
  `<circle cx="228" cy="166" r="3.5" fill="#fff" stroke="${RED}" stroke-width="1.8"/>` +
  dot(80, 42, 3.2) + dot(80, 134, 3.2) + dot(276, 166, 3) + dot(312, 166, 3) +
  /* 红色顺时针电流方向箭头（电池右正左负，顶左向右流入电流表 A 和电池负极） */
  head(290, 42, 0, RED, 0.9) +
  head(352, 152, 90, RED, 0.9) +
  head(252, 166, 180, RED, 0.9) +
  head(106, 42, 0, RED, 0.9) +
  tx(150, 48, "A", INK, 16, "middle") +
  tx(223, 18, "6V", INK, 13, "middle") +
  tx(236, 31, "+", INK, 13) +
  tx(206, 31, "−", INK, 13) +
  it(374, 108, sub("R", "0"), INK, 16) +
  tx(374, 126, "= 4Ω", INK, 13) +
  tx(294, 186, "S", INK, 15, "middle") +
  tx(192, 82, "2", INK, 14) +
  tx(192, 104, "a", INK, 14) +
  tx(194, 156, "Pb", BLUE, 14) +
  tx(192, 174, "b", INK, 14) +
  tx(170, 195, "3", RED, 14, "end") +
  tx(234, 158, "1", RED, 14) +
  it(158, 126, "P", INK, 15) +
  tx(38, 92, "弹簧", INK, 13, "middle") +
  tx(38, 110, "1Ω", INK, 13, "middle")
);

/* 第 15 题图 2：ΔL-F 图像读点 */
const q15x = (F) => 66 + F * 0.62, q15y = (L) => 190 - L * 14.5;
const figQ15Graph = svg(430, 232,
  /* 网格线 */
  `<g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3" fill="none">` +
    [100, 200, 300, 400, 500].map((F) => `<line x1="${q15x(F)}" y1="${q15y(10)}" x2="${q15x(F)}" y2="190"/>`).join("") +
    [2, 4, 6, 8, 10].map((L) => `<line x1="66" y1="${q15y(L)}" x2="${q15x(500)}" y2="${q15y(L)}"/>`).join("") +
  `</g>` +
  `<g ${W}><path d="M66,190 V24 M66,190 H402"/><line x1="${q15x(0)}" y1="${q15y(0)}" x2="${q15x(500)}" y2="${q15y(10)}" stroke-width="2.2"/></g>` +
  head(66, 18, -90, INK, 0.9) + head(408, 190, 0, INK, 0.9) +
  /* 蓝色读点：2cm -> 100N, 4cm -> 200N */
  `<path d="M66,${q15y(2)} H${q15x(100)} V190 M66,${q15y(4)} H${q15x(200)} V190" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  dot(q15x(100), q15y(2), 4.2, BLUE) + dot(q15x(200), q15y(4), 4.2, BLUE) +
  /* 红色读点：8cm -> 400N */
  `<path d="M66,${q15y(8)} H${q15x(400)} V190" fill="none" stroke="${RED}" stroke-width="2.2" stroke-dasharray="6 4"/>` +
  dot(q15x(400), q15y(8), 5, RED) +
  tx(q15x(400) - 8, q15y(8) - 10, "(400N, 8cm)", RED, 13, "end") +
  [2, 4, 6, 8, 10].map((L) => tx(56, q15y(L) + 4, L, L === 8 ? RED : (L === 2 || L === 4 ? BLUE : INK), 13, "end")).join("") +
  [0, 100, 200, 300, 400, 500].map((F) => tx(q15x(F), 208, F, F === 400 ? RED : (F === 100 || F === 200 ? BLUE : INK), 13, "middle")).join("") +
  tx(78, 28, "ΔL/cm", INK, 14) +
  tx(398, 214, "F/N", INK, 14)
);

/* 第 19 题：通电螺线管绕向与右手螺旋定则（严格按图乙：左入背面，正面电流向下，右端 D 为 N 极） */
const q19Turns = [0, 1, 2, 3, 4, 5].map((i) => {
  const x = 112 + i * 28;
  /* 顶部从背面翻到正面，正面略向右下方斜下，底部翻到背面（最后一匝直接向下出线） */
  const topArch = `M${x - 8},76 C${x - 8},60 ${x + 1},60 ${x + 2},76`;
  const front = `M${x + 2},76 L${x + 10},132`;
  const botArch = i < 5 ? `M${x + 10},132 C${x + 11},146 ${x + 19},146 ${x + 20},132` : "";
  return `<path d="${topArch} ${front} ${botArch}"/>`;
}).join("");
const figQ19 = svg(430, 216,
  /* 铁芯 */
  `<rect x="86" y="76" width="198" height="56" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  /* 线圈与导线：左侧导线从底连到铁芯下边缘（进入背面），右侧从最后一匝正面直接下连 */
  `<g ${W}>${q19Turns}<path d="M104,132 V190 H376 M262,132 V164 H376"/></g>` +
  /* 红色电流箭头：下线向左、左竖向上、正面线圈向下、右竖向下、上线向右 */
  head(220, 190, 180, RED, 0.95) +
  head(104, 164, -90, RED, 0.9) +
  [0, 2, 4].map((i) => head(112 + i * 28 + 6.5, 108, 82, RED, 0.85)).join("") +
  head(262, 152, 90, RED, 0.9) +
  head(326, 164, 0, RED, 0.95) +
  /* 蓝色大拇指指向 N 极（右端 D） */
  arrow(132, 34, 248, 34, BLUE, 2.6) +
  tx(190, 22, "右手大拇指指向 N 极", BLUE, 14, "middle") +
  it(76, 102, "C", INK, 18, "end") + tx(76, 122, "(S极)", INK, 13, "end") +
  it(294, 102, "D", BLUE, 18) + tx(294, 122, "(N极)", BLUE, 14) +
  tx(332, 184, "来自热电偶", INK, 13) +
  tx(190, 208, "正面线圈电流竖直向下", RED, 13, "middle")
);

/* 第 20 题：作图题答案（小球向左运动并压缩弹簧的受力示意图） */
const figQ20 = svg(420, 226,
  /* 左墙与水平地面 */
  hatchV(46, 54, 162, 10) +
  hatchH(46, 388, 162, 12) +
  /* 压缩弹簧（x=46 到 x=176） */
  `<path d="M46,126 H62 L70,112 L82,140 L94,112 L106,140 L118,112 L130,140 L142,112 L154,140 L162,126 H176" ${W}/>` +
  /* 小球（圆心 O 在 212, 126，半径 36，底部正好贴地 y=162） */
  `<circle cx="212" cy="126" r="36" fill="#f3f4f6" stroke="${INK}" stroke-width="2"/>` +
  /* 上方运动方向 v 向左 */
  arrow(254, 34, 174, 34, GRAY, 2) +
  it(214, 26, "v", GRAY, 16, "middle") +
  /* 竖直平衡力：G 向下 68px，F支 向上 68px（严格等长！） */
  arrow(212, 126, 212, 198, RED, 2.5) +
  arrow(212, 126, 212, 54, RED, 2.5) +
  /* 水平向右的两个力：均由重心 O 发出，上下微错 5px 避免箭头重叠 */
  arrow(212, 121, 316, 121, BLUE, 2.5) +
  arrow(212, 131, 290, 131, BLUE, 2.5) +
  dot(212, 126, 4.5, INK) +
  it(194, 120, "O", INK, 15) +
  it(224, 62, sub("F", "支"), RED, 16) +
  it(224, 198, "G", RED, 16) +
  it(322, 118, sub("F", "弹"), BLUE, 16) +
  it(298, 145, "f", BLUE, 16)
);

/* 第 22 题图 1：第（2）问三棱镜组合折射光路作图答案 */
const figQ22Prism = svg(420, 216,
  /* 主光轴 */
  `<line x1="24" y1="108" x2="396" y2="108" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="6 4" fill="none"/>` +
  /* 三棱镜组合（严格按图乙：左面竖直，上下为三棱镜，中间为平行玻璃砖） */
  `<polygon points="154,24 218,86 154,86" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="154" y="86" width="52" height="44" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  `<polygon points="154,130 218,130 154,192" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
  /* 上方平行光线：从左入射至斜面 (182, 51)，折向下与主光轴交于 (334, 108) */
  ray(38, 51, 154, 51, INK, 0.55) +
  `<line x1="154" y1="51" x2="182" y2="51" stroke="${INK}" stroke-width="2"/>` +
  ray(182, 51, 366, 120, RED, 0.52) +
  /* 下方平行光线：对称，从 (182, 165) 折向上交于 (334, 108) */
  ray(38, 165, 154, 165, INK, 0.55) +
  `<line x1="154" y1="165" x2="182" y2="165" stroke="${INK}" stroke-width="2"/>` +
  ray(182, 165, 366, 96, RED, 0.52) +
  dot(334, 108, 3.8, RED) +
  tx(334, 134, "会聚点", RED, 13, "middle") +
  tx(88, 38, "平行入射光", INK, 13, "middle") +
  tx(274, 42, "向三棱镜底边偏折", RED, 13, "middle")
);

/* 第 22 题图 2：第（4）问投影仪纸盒 45° 平面镜等效物距 u = l */
const figQ22Box = svg(450, 226,
  /* 纸盒长 l (x=66..296, 长 230)，高 h (y=44..160, 高 116) */
  `<rect x="66" y="44" width="230" height="116" fill="none" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="58" y="50" width="12" height="104" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6"/>` +
  /* 45° 平面镜：从底边 (180, 160) 到右上角 (296, 44)，中点 M 在 (238, 102) */
  `<line x1="180" y1="160" x2="296" y2="44" stroke="${INK}" stroke-width="2.4"/>` +
  /* 方形孔与朝下平放的 F 光源（中心在 238, 44） */
  `<rect x="216" y="39" width="44" height="10" fill="#f3f4f6" stroke="${BLUE}" stroke-width="1.8"/>` +
  /* 主光轴与对称虚线 */
  `<line x1="30" y1="102" x2="316" y2="102" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="6 4" fill="none"/>` +
  `<line x1="238" y1="49" x2="238" y2="160" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>` +
  /* 光线从光源中心向下到镜面中点 M(238,102)，反射向左射向透镜 */
  ray(238, 49, 238, 102, BLUE, 0.55) +
  ray(238, 102, 70, 102, BLUE, 0.55) +
  /* 反射光反向延长至右侧壁虚像 (296, 102)，距 M 也是 h/2 */
  `<line x1="238" y1="102" x2="296" y2="102" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>` +
  `<line x1="296" y1="80" x2="296" y2="124" stroke="${BLUE}" stroke-width="3.2"/>` +
  dot(238, 102, 3.8, INK) +
  /* 标注 h 与等效物距 u = l */
  dim(66, 186, 296, 186, RED) +
  dim(318, 44, 318, 160, INK) +
  tx(34, 88, "透镜", INK, 13, "middle") +
  tx(238, 28, "“F”光源", BLUE, 13, "middle") +
  tx(390, 96, "平面镜", BLUE, 13, "middle") +
  tx(390, 114, "所成虚像", BLUE, 13, "middle") +
  it(328, 107, "h", INK, 15) +
  `<text x="228" y="78" font-family="Times New Roman, serif" font-size="12" fill="${BLUE}" text-anchor="end"><tspan font-style="italic">h</tspan>/2</text>` +
  `<text x="272" y="94" font-family="Times New Roman, serif" font-size="12" fill="${BLUE}" text-anchor="middle"><tspan font-style="italic">h</tspan>/2</text>` +
  `<text x="181" y="208" font-family="Times New Roman, serif" font-size="13" fill="${RED}" text-anchor="middle">等效物距 <tspan font-style="italic">u</tspan> = (<tspan font-style="italic">l</tspan> − <tspan font-style="italic">h</tspan>/2) + <tspan font-style="italic">h</tspan>/2 = <tspan font-style="italic">l</tspan></text>` +
  tx(198, 152, "45°", INK, 12)
);

/* 第 23 题：图戊测盐水密度（橡皮膜相平，两侧压强相等） */
const figQ23 = svg(410, 224,
  /* 外容器清水（x=54..284, y=54..192） */
  `<rect x="54" y="54" width="230" height="138" fill="#dbeafe" stroke="none"/>` +
  /* 内部小容器盐水（x=154..284, y=90..150） */
  `<rect x="154" y="90" width="130" height="60" fill="#e5e7eb" stroke="none"/>` +
  /* 容器壁 */
  `<g ${W}><path d="M54,26 V192 H284 V26 M154,26 V150"/></g>` +
  `<line x1="54" y1="54" x2="154" y2="54" stroke="${BLUE}" stroke-width="2"/>` +
  `<line x1="154" y1="90" x2="284" y2="90" stroke="${INK}" stroke-width="2"/>` +
  /* 橡皮膜相平（红色加粗水平线） */
  `<line x1="154" y1="150" x2="284" y2="150" stroke="${RED}" stroke-width="3.2"/>` +
  `<path d="M154,54 H314 M284,90 H314 M284,150 H314" fill="none" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 3"/>` +
  dim(304, 54, 304, 90, BLUE) +
  dim(304, 90, 304, 150, RED) +
  /* 橡皮膜上下压强平衡箭头 */
  arrow(212, 118, 212, 146, RED, 2.2) +
  arrow(212, 182, 212, 154, BLUE, 2.2) +
  tx(104, 128, "清水", BLUE, 15, "middle") +
  tx(180, 122, "盐水", INK, 15, "middle") +
  tx(318, 76, "Δh", BLUE, 15) +
  it(318, 124, "h", RED, 16) +
  it(224, 134, sub("p", "盐水"), RED, 14) +
  it(224, 178, sub("p", "水"), BLUE, 14) +
  tx(104, 176, "清水深 h + Δh", BLUE, 12, "middle") +
  tx(212, 212, "橡皮膜相平：p水 = p盐水", RED, 13, "middle")
);

/* 第 25 题：打捞后匀速提升潜水钟受力分析 */
const figQ25 = svg(420, 238,
  `<rect x="26" y="42" width="368" height="178" fill="#dbeafe" stroke="none"/>` +
  `<line x1="26" y1="42" x2="394" y2="42" stroke="${BLUE}" stroke-width="2"/>` +
  tx(54, 34, "水面", BLUE, 13) +
  `<line x1="176" y1="14" x2="176" y2="96" stroke="${INK}" stroke-width="2"/>` +
  `<rect x="136" y="64" width="30" height="32" rx="10" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  `<rect x="186" y="64" width="30" height="32" rx="10" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
  tx(151, 84, "1m³", INK, 11, "middle") +
  tx(201, 84, "1m³", INK, 11, "middle") +
  `<rect x="132" y="96" width="88" height="62" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="2"/>` +
  `<rect x="148" y="124" width="56" height="28" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/>` +
  tx(176, 114, "潜水钟 2m³", INK, 12, "middle") +
  tx(176, 143, "打捞物", INK, 12, "middle") +
  arrow(176, 62, 176, 18, GREEN, 2.8) +
  tx(192, 32, "F拉 = 1.2×10⁴ N", GREEN, 13) +
  arrow(264, 152, 264, 72, BLUE, 2.8) +
  tx(276, 108, "F浮总 = 4×10⁴ N", BLUE, 13) +
  tx(276, 126, "(V排总 = 4 m³)", BLUE, 12) +
  arrow(176, 158, 176, 214, RED, 2.8) +
  tx(192, 194, "G总 = 5.2×10⁴ N", RED, 13) +
  tx(192, 212, "(已扔配重)", RED, 12)
);

/* 第 26 题：电陶炉高温挡与低温挡等效电路对比 */
const figQ26 = svg(450, 206,
  /* 左图：高温挡（接 2，仅 R1 工作） */
  tx(108, 22, "高温挡（旋钮接 2）", RED, 14, "middle") +
  `<g stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M180,58 H134 M74,58 H36 V106 H180 V142"/>` +
    `<rect x="74" y="48" width="60" height="20"/>` +
  `</g>` +
  /* 左图未接入的 R2 支路（灰色） */
  `<g stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3" fill="none">` +
    `<path d="M36,106 V142 H74 M134,142 H152"/>` +
    `<rect x="74" y="132" width="60" height="20"/>` +
  `</g>` +
  `<circle cx="180" cy="58" r="4" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  `<circle cx="180" cy="142" r="4" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  dot(36, 106, 3.2, RED) +
  it(104, 42, sub("R", "1"), RED, 15, "middle") +
  tx(104, 84, "48.4Ω", RED, 12, "middle") +
  it(104, 126, sub("R", "2"), GRAY, 14, "middle") +
  tx(104, 168, "未接入", GRAY, 12, "middle") +
  tx(198, 105, "220V", INK, 12, "middle") +
  tx(108, 194, "仅 R₁ 工作，1000W", RED, 13, "middle") +
  /* 分隔虚线 */
  `<line x1="226" y1="14" x2="226" y2="196" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>` +
  /* 右图：低温挡（接 1，R1 与 R2 串联） */
  tx(338, 22, "低温挡（旋钮接 1）", BLUE, 14, "middle") +
  `<g stroke="${BLUE}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M404,58 H358 M298,58 H258 V142 H298 M358,142 H404"/>` +
    `<rect x="298" y="48" width="60" height="20"/>` +
    `<rect x="298" y="132" width="60" height="20"/>` +
  `</g>` +
  `<circle cx="404" cy="58" r="4" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  `<circle cx="404" cy="142" r="4" fill="#fff" stroke="${BLUE}" stroke-width="2"/>` +
  it(328, 42, sub("R", "1"), BLUE, 15, "middle") +
  tx(328, 84, "48.4Ω", BLUE, 12, "middle") +
  it(328, 126, sub("R", "2"), BLUE, 15, "middle") +
  tx(328, 168, "72.6Ω", BLUE, 12, "middle") +
  tx(424, 105, "220V", INK, 12, "middle") +
  tx(338, 194, "串联 R总 = 121Ω，400W", BLUE, 13, "middle")
);

/* 第 27 题：光敏电阻串联电路（左正右负）与 I-E 关系曲线（对应图 B） */
const figQ27 = svg(456, 216,
  /* 左侧电路（与图丙完全一致） */
  `<g ${W}>` +
    `<path d="M32,154 V66 H68 M124,66 H190 V86 M190,126 V154 H152 M120,154 H80 M70,154 H32"/>` +
    `<rect x="68" y="56" width="56" height="20"/>` +
    `<rect x="180" y="86" width="20" height="40"/>` +
    `<circle cx="136" cy="154" r="16"/>` +
  `</g>` +
  `<line x1="70" y1="138" x2="70" y2="170" stroke="${INK}" stroke-width="1.8"/>` +
  `<line x1="80" y1="146" x2="80" y2="162" stroke="${INK}" stroke-width="4.2"/>` +
  arrow(76, 28, 90, 48, INK, 1.6) + arrow(94, 28, 108, 48, INK, 1.6) +
  head(32, 108, -90, RED, 0.88) +
  head(156, 66, 0, RED, 0.88) +
  tx(96, 94, "光敏电阻 R", INK, 12, "middle") +
  tx(174, 110, "10Ω", INK, 12, "end") +
  tx(190, 52, "蜂鸣器", INK, 12, "middle") +
  tx(136, 159, "A", INK, 15, "middle") +
  tx(75, 188, "4.5V", INK, 13, "middle") +
  tx(58, 146, "+", INK, 13) +
  tx(86, 146, "−", INK, 13) +
  `<line x1="218" y1="16" x2="218" y2="198" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>` +
  /* 右侧 I-E 曲线（起点在正 I 轴，增速变缓趋近上限；x=388 时曲线精确 y=79.1） */
  `<g ${W}><path d="M276,172 V32 M276,172 H436"/></g>` +
  head(276, 26, -90, INK, 0.9) + head(442, 172, 0, INK, 0.9) +
  `<line x1="276" y1="54" x2="428" y2="54" stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4" fill="none"/>` +
  `<path d="M276,154 Q314,92 432,68" fill="none" stroke="${BLUE}" stroke-width="2.6"/>` +
  `<path d="M276,79 H388 V172" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  dot(388, 79, 4.5, RED) +
  dot(276, 154, 3.8, BLUE) +
  it(258, 36, "I", INK, 16) +
  it(432, 192, "E", INK, 16) +
  it(264, 188, "O", INK, 14) +
  tx(268, 83, "300mA", RED, 11, "end") +
  tx(388, 188, "360 lx", RED, 12, "middle") +
  tx(354, 46, "增速变缓，趋近上限", GRAY, 12, "middle") +
  tx(332, 158, "E = 0 时 I > 0", BLUE, 12, "middle")
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-yuying-aug-2025"] = { q: {

"1": {
  keys: [
    { q: "短袖T恤", m: "日常短袖的尺寸，可以直接结合人体常识估测。", at: [["C", "短袖T恤的袖长约 20～30cm"]] },
    { q: "“175”表示身高175cm", m: "这是一名身高约 1.75m 的成年人的衣服。", at: [["idea", "身高 175cm 的人"], ["B", "身高 175cm 的一般体型成年人"]] },
    { goal: true, q: "则“92”表示", m: "判断人体哪个部位的尺寸约为 92cm（接近 1m）。" }
  ],
  answer: "B",
  knowledge: [{ name: "长度的估测", content: "把陌生的数据换算成熟悉的长度来比：92cm 接近 1m（约两张课桌的宽），结合成年人各部位尺寸逐项判断。" }],
  idea: "先想想 92cm 有多长（接近 1m），再结合身高 175cm 的人各部位的大致尺寸，看哪一项最接近 92cm。",
  options: [
    { key: "A", correct: false, reason: "成年人的脖子一圈（领围）大约是 38～42cm，92cm 比领围大了一倍多。" },
    { key: "B", correct: true, reason: "身高 175cm 的一般体型成年人，胸部一圈的周长（胸围）正好约 92cm。服装号型“175/92A”中的 92 表示的就是胸围 92cm。" },
    { key: "C", correct: false, reason: "短袖T恤的袖长约 20～30cm，连长袖的袖长也只有 60cm 左右，不可能是 92cm。" },
    { key: "D", correct: false, reason: "手臂处的袖口宽大约只有 16～20cm，远小于 92cm。" }
  ],
  pitfalls: ["只看数字 92 容易凭感觉乱猜，把 92cm 换算成“接近 1m”去比画，就能立刻排除领围、袖长和袖口宽。"],
  summary: "长度估测题先把数字换成熟悉的参考（如 1m、10cm），再对照实物逐项排除。"
},

"2": {
  keys: [
    { q: "病毒是由一个核酸分子（DNA或RNA）与蛋白质构成", m: "病毒由分子构成，分子又由原子构成，所以病毒比原子大得多。", at: [["idea", "病毒由分子构成，比原子大"]] },
    { q: "空间尺度", m: "就是比个头大小：被包在里面的微粒，尺度一定比外面的小。", at: [["idea", "里面的微粒一定比外面的小"]] },
    { goal: true, q: "从大到小顺序排列", m: "最大的排在最前面，最小的排在最后面，不要排反。" }
  ],
  answer: "C",
  knowledge: [{ name: "微观粒子的空间尺度", content: "从大到小依次为：生物微粒（如病毒）> 分子 > 原子 > 原子核 > 质子（和中子）> 夸克。" }],
  idea: "记住“里面的微粒一定比外面的小”：病毒由分子构成，比原子大；质子在原子核里面，比原子小；夸克又在质子里面，比质子更小。",
  options: [
    { key: "A", correct: false, reason: "质子在原子内部，比原子小，这一项却把质子排在了原子前面。" },
    { key: "B", correct: false, reason: "夸克是目前已知尺度最小的微粒之一，却被排在了最前面。" },
    { key: "C", correct: true, reason: "病毒 > 原子 > 质子 > 夸克，严格按空间尺度从大到小排列。" },
    { key: "D", correct: false, reason: "病毒由许多原子组成的分子构成，比单个原子大得多，这一项把原子排在了病毒前面，而且还把夸克排在了质子前面。" }
  ],
  pitfalls: ["看清题目要求的是“从大到小”，不要排成“从小到大”。"],
  summary: "微观尺度排序按包含关系记：病毒 → 分子 → 原子 → 原子核 → 质子 → 夸克，越往后越小。"
},

"3": {
  keys: [
    { q: "扬声器（音量大小）", src: "题图", m: "调节的是音量的大小，也就是声音的强弱。", at: [["A", "声音的强弱叫响度"]] },
    { q: "拖动滚条", m: "滚条向右声音变大，向左声音变小。", at: [["idea", "拖动题图中的音量滚条"]] },
    { goal: true, q: "改变声音的", m: "找物理中表示“声音大小”的特性名称。" }
  ],
  answer: "A",
  knowledge: [{ name: "声音的三个特性", content: "响度指声音的强弱（大小），由振幅（振动幅度）决定；音调指声音的高低（尖锐或低沉），由频率（每秒振动的次数）决定；音色指声音的品质特色，由发声体的材料和结构决定。" }],
  idea: "拖动题图中的音量滚条，界面上写着“音量大小”。声音的大小在物理中叫响度。",
  options: [
    { key: "A", correct: true, reason: "音量大小指声音的强弱，物理中把声音的强弱叫响度。" },
    { key: "B", correct: false, reason: "频率是发声体每秒振动的次数，决定声音的高低（音调），调音量不会改变声音的频率。" },
    { key: "C", correct: false, reason: "音色用来区分不同的乐器或人声，调音量不会改变发出声音的音色。" },
    { key: "D", correct: false, reason: "音调指声音的高低（尖细还是低沉），不是声音的大小。" }
  ],
  pitfalls: ["生活里常说“把声音调高一点”，其实意思是调大音量，在物理里对应的是“响度”，不是“音调”。"],
  summary: "调节音量大小改变的是响度，不是音调和音色。"
},

"4": {
  keys: [
    { q: "无法保持平衡", m: "注意本题要选**不能**保持平衡的动作，即重力与支持力不在同一直线上的那一项。", at: [["A", "重力与支持力不在同一直线上，无法平衡"]] },
    { q: "图 A 虚坐的重心明显偏在脚底后方", src: "选项 A 配图", m: "重心竖直线落在脚底支撑面外面，人会向后倒。", at: [["A", "人的重心在臀部和腰部附近，落在脚底的左后方"]] },
    { q: "图 B、C、D 的重心均在支撑面正上方", src: "选项 B、C、D 配图", m: "重力与支持力在同一直线上，可以满足二力平衡。", at: [["B", "重心正好在支撑手掌的正上方"], ["C", "重心可以调节到支撑脚的正上方"], ["D", "重心落在支撑脚的正上方"]] }
  ],
  answer: "A",
  knowledge: [{ name: "二力平衡的条件", content: "作用在同一个物体上的两个力，如果大小相等、方向相反，并且作用在**同一条直线上**，这两个力就彼此平衡。静止站在地面上的人要保持平衡，重心的竖直线必须落在脚（或手）的支撑面内。" }],
  idea: "运动员静止时只受竖直向下的重力和地面竖直向上的支持力。把每个动作的重心位置和接触地面的支撑点连起来看，哪个动作的重心竖直线落在了支撑面外面，哪个就无法平衡。",
  figures: [{
    svg: figQ4,
    caption: "图 A“虚坐”的重心竖直线偏在脚底后方，重力与支持力不在同一直线上；图 B 重心竖直线正好过支撑手掌",
    legend: [
      { color: RED, style: "solid", label: "运动员所受的重力 $G$" },
      { color: BLUE, style: "solid", label: "地面对运动员的支持力 $F_{\\text{支}}$" },
      { color: GRAY, style: "dashed", label: "过重心 $O$ 的竖直线" }
    ]
  }],
  options: [
    { key: "A", correct: false, reason: "“虚坐”时没有椅子托着，人的重心在臀部和腰部附近，落在脚底的左后方，不在脚底支撑面正上方。重力与支持力不在同一直线上，无法平衡，人会向后摔倒。" },
    { key: "B", correct: true, reason: "“单手倒立”时双腿左右分开，重心正好在支撑手掌的正上方，重力与支持力在同一直线上，可以保持平衡。" },
    { key: "C", correct: true, reason: "“阿拉贝斯克”时上身前倾、一腿后抬，重心可以调节到支撑脚的正上方，重力与支持力在同一直线上，可以保持平衡。" },
    { key: "D", correct: true, reason: "“踢腿”时前腿向前伸、上身略微后仰，重心落在支撑脚的正上方，重力与支持力在同一直线上，可以保持平衡。" }
  ],
  pitfalls: ["本题问的是“无法保持平衡的是”，不要习惯性地选成能保持平衡的动作。"],
  summary: "判断静止动作能否保持平衡，就画过重心的竖直线：落在支撑面内才能平衡，落在外面就会倾倒。"
},

"5": {
  keys: [
    { q: "可再生能源", src: "题图左侧圆", m: "在自然界中可以源源不断得到补充的能源（排除煤炭、石油、天然气、核能）。", at: [["A", "煤炭是不可再生能源"], ["C", "天然气是化石能源，属于不可再生能源"], ["D", "核能是不可再生能源"]] },
    { q: "来自太阳辐射的能源", src: "题图右侧圆", m: "能量追根溯源来自太阳（排除地热能、核能、潮汐能）。", at: [["A", "地热能来自地球内部"], ["D", "核能来自原子核内部"]] },
    { goal: true, q: "归入图中所示阴影部分", m: "阴影是两个圆的交集，必须**同时**满足上述两个条件。" }
  ],
  answer: "B",
  knowledge: [
    { name: "可再生能源与不可再生能源", content: "太阳能、风能、水能、生物质能（如木柴、沼气）可以源源不断补充，是可再生能源；煤炭、石油、天然气和核能用一点少一点，是不可再生能源。" },
    { name: "来自太阳辐射的能源", content: "太阳直接照射提供太阳能；太阳晒热大气造成空气流动形成风能；太阳蒸发海水形成降水带来水能；植物光合作用储存太阳能形成生物质能和化石能源。核能和地热能不来自太阳。" }
  ],
  idea: "先看题图阴影部分的位置：阴影部分同时在左圆和右圆里面，所以选出来的三种能源必须**全都是可再生能源**，并且**全都来自太阳辐射**。",
  options: [
    { key: "A", correct: false, reason: "煤炭是不可再生能源；地热能来自地球内部，不来自太阳辐射，煤炭和地热能都不能归入阴影部分。" },
    { key: "B", correct: true, reason: "太阳能、风能、水能都能在自然界不断补充（属于可再生能源），且风的流动与水的循环都由太阳辐射驱动（来自太阳辐射），全部满足阴影部分的要求。" },
    { key: "C", correct: false, reason: "水能和木柴满足条件，但天然气是化石能源，属于不可再生能源，不能归入阴影部分。" },
    { key: "D", correct: false, reason: "核能是不可再生能源，且核能来自原子核内部的裂变或聚变，不来自太阳辐射，不能归入阴影部分。" }
  ],
  pitfalls: ["风能和水能常被误以为与太阳无关，其实风来自太阳对大气的加热不均，水能来自太阳蒸发引起的水循环，风能和水能都间接来自太阳辐射。"],
  summary: "维恩图阴影交集题要逐个检查每个选项里的每一种能源，只要有一个不满足两个条件就整组排除。"
},

"6": {
  keys: [
    { q: "把玻璃杯放在有字的卡片上", m: "文字在杯子底部的水的下方。", at: [["idea", "光必须从杯底的文字发出（或反射），进入水中"]] },
    { q: "往杯内注水近满", m: "光要穿过水和空气的交界面，发生折射。", at: [["idea", "再从水中斜射入空气中"]] },
    { q: "由上向下观察", m: "人的眼睛在上方空气中，光线箭头必须由水指向空气。", at: [["C", "光线箭头从空气指向水，传播方向画反了"], ["D", "光线箭头从空气指向水，方向画反了"]] },
    { goal: true, q: "能正确解释此现象", m: "从“光的传播方向”和“折射角与入射角的大小关系”两方面判图。" }
  ],
  answer: "B",
  knowledge: [{ name: "光的折射规律", content: "光从水（或玻璃）斜射入空气中时，折射光线**远离法线**，空气中的折射角大于水中的入射角。人眼逆着折射光线看去，会觉得水下的物体变浅（位置偏高）。" }],
  idea: "要看到水下的文字，光必须从杯底的文字发出（或反射），进入水中，再从水中斜射入空气中进入人眼。按两步判图：先查箭头方向（由水到空气），再查折射后偏折方向（空气中的角更大）。",
  figures: [{
    svg: figQ6,
    caption: "杯底文字反射的光从水中斜射入空气，折射光线远离法线（$r > i$），逆着折射光看去虚像偏高",
    legend: [
      { color: BLUE, style: "solid", label: "水中的入射光线及真实文字 $P$" },
      { color: RED, style: "solid", label: "空气中的折射光线（远离法线）" },
      { color: RED, style: "dashed", label: "折射光反向延长线及看到的偏高虚像 $P'$" },
      { color: GRAY, style: "dashed", label: "法线（垂直于水面）" },
      { color: "#dbeafe", style: "fill", label: "玻璃杯内的水" }
    ]
  }],
  options: [
    { key: "A", correct: false, reason: "光线由水指向空气的方向画对了，但折射后光线向法线靠拢（空气中的角比水中的角小），违背了光从水斜射入空气远离法线的规律。" },
    { key: "B", correct: true, reason: "光线由水斜射入空气（箭头向上），且进入空气后远离法线（空气中的折射角大于水中的入射角），正确解释了人眼看到杯底文字偏高的现象。" },
    { key: "C", correct: false, reason: "光线箭头从空气指向水，传播方向画反了；而且空气中的角反而比水中的角小，角度关系也错了。" },
    { key: "D", correct: false, reason: "光线箭头从空气指向水，方向画反了。人眼是接收文字反射来的光线，不是眼睛发出光射向文字。" }
  ],
  pitfalls: ["人眼看水中物体时，光线总是从“物体（水里）”射向“人眼（空气中）”，记住“空气中的角总是更大”就不容易画反。"],
  summary: "折射光路判图两步走：一查箭头方向（物 → 眼），二查角度大小（空气中的角大，水中的角小）。"
},

"7": {
  keys: [
    { q: "老式胶卷电影放映机", m: "放映机工作时在屏幕上成倒立、放大的实像，要求物距在一倍焦距与二倍焦距之间。", at: [["B", "电影放映机在白色屏幕上成的像是实像"], ["C", "放映机成倒立、放大的实像，胶片应放在一倍焦距与二倍焦距之间"]] },
    { q: "胶片经凸透镜在屏幕上成倒立、放大的实像", src: "题图乙", m: "成实像时满足“物近像远像变大”。", at: [["A", "要使屏幕上清晰的像变大，应减小物距（胶片靠近凸透镜），同时增大像距（屏幕远离凸透镜）"]] },
    { q: "只将胶片远离凸透镜即可", src: "选项 A", m: "方向反了，而且只动胶片不动屏幕像会变模糊。", at: [["A", "把胶片远离凸透镜会使像变小，且不移动屏幕无法得到清晰的像"]] },
    { q: "一只小飞蛾停在放映机的镜头上", src: "选项 D", m: "遮住镜头一小部分，只减少透过的光量，不缺像的部分。", at: [["D", "镜头其余未遮挡部分仍能将胶片各点的光线会聚成像"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "凸透镜成像规律（投影仪/放映机）", content: "当物距满足 $f < u < 2f$ 时，凸透镜在光屏上成倒立、放大的**实像**，像距 $v > 2f$。成实像时“物近像远像变大”（物体靠近透镜，光屏远离透镜，清晰的像变大）。" },
    { name: "透镜局部遮挡对成像的影响", content: "物体上每一点发出的无数条光线会射向整个凸透镜，挡住镜头一部分后，其余部分仍能使物体所有点成像，所以像依然完整，只是变暗一些。" }
  ],
  idea: "题图乙就是投影仪（电影放映机）的成像原理：成倒立、放大的实像。把每一项对照凸透镜成像规律逐个核对。",
  options: [
    { key: "A", correct: false, reason: "成实像时“物近像远像变大”。要使屏幕上清晰的像变大，应减小物距（胶片靠近凸透镜），同时增大像距（屏幕远离凸透镜）。把胶片远离凸透镜会使像变小，且不移动屏幕无法得到清晰的像。" },
    { key: "B", correct: false, reason: "能呈现在光屏上的像都是由实际光线会聚而成的实像。电影放映机在白色屏幕上成的像是实像，不是虚像。" },
    { key: "C", correct: false, reason: "把物体放在二倍焦距以外（$u > 2f$）成的是倒立、缩小的实像（照相机原理）。放映机成倒立、放大的实像，胶片应放在一倍焦距与二倍焦距之间（$f < u < 2f$）。" },
    { key: "D", correct: true, reason: "小飞蛾只遮住镜头的一小部分，镜头其余未遮挡部分仍能将胶片各点的光线会聚成像，因此电影画面依然完整，只是整体略微变暗，也不会在屏幕上出现飞蛾的清晰像。" }
  ],
  pitfalls: ["以为小飞蛾停在镜头上会在银幕上留下一个黑影。飞蛾贴在镜头上，物距远小于焦距，不会在银幕上成实像，只会挡住一部分光线让画面稍微变暗。"],
  summary: "放映机与投影仪原理相同：$f < u < 2f$ 成倒立放大实像，像变大要“物近像远”，挡部分镜头像仍完整只变暗。"
},

"8": {
  keys: [
    { q: "芯中充有某种液体", m: "开始工作时的物质是**液态**，不是固态，因此不会发生升华和凝华。", at: [["A", "吸液芯里充的是液体，不是固体"], ["D", "不是升华、凝华"]] },
    { q: "中心是气腔", m: "液体变成气体进入气腔，是汽化；气体在冷端变回液体，是液化。", at: [["B", "液态变成气态是汽化，气态变回液态是液化"]] },
    { q: "将热量从向阳面“搬”到背阴面", m: "向阳面是热端，必须吸热；背阴面是冷端，必须放热。", at: [["C", "汽化需要吸热，液化会放热，这一项把吸热和放热说反了"]] },
    { q: "左端吸热、右端放热", src: "题图", m: "题图左端标着“吸热”（液体变为蒸气进入气腔），右端标着“放热”（蒸气变回液体回到吸液芯）。", at: [["B", "在左端（热端）吸收热量汽化，到右端（冷端）放出热量液化"]] }
  ],
  answer: "B",
  knowledge: [{ name: "汽化吸热与液化放热", content: "物质从液态变成气态叫**汽化**，汽化过程需要吸收热量；从气态变成液态叫**液化**，液化过程会放出热量。" }],
  idea: "先抓住物态的两头：吸液芯里装的是液体，中间是气腔（气体），说明物态变化只在液态和气态之间进行（汽化与液化），再看热端吸热、冷端放热。",
  options: [
    { key: "A", correct: false, reason: "吸液芯里充的是液体，不是固体。升华（固变气）和凝华（气变固）都涉及固态，这里发生的是汽化和液化。" },
    { key: "B", correct: true, reason: "液态变成气态是汽化，气态变回液态是液化。液体在左端（热端）吸收热量汽化，到右端（冷端）放出热量液化，从而把热量从向阳面搬到背阴面。" },
    { key: "C", correct: false, reason: "汽化需要吸热，液化会放热，这一项把吸热和放热说反了。" },
    { key: "D", correct: false, reason: "物态变化（不是升华、凝华）和吸放热方向（热端应吸热、冷端应放热）两处都说错了。" }
  ],
  pitfalls: ["看到热管能快速散热就容易混淆升华和汽化。一定要读清题干中的“芯中充有某种液体”，起点是液态就一定是汽化。"],
  summary: "判断物态变化先看“液体还是固体”，再记“汽化吸热、液化放热”。"
},

"9": {
  keys: [
    { q: "图 A 游码归零且指针指在分度盘中央", src: "选项 A 配图", m: "天平水平放置、游码归零、横梁水平平衡，符合使用规范。", at: [["A", "天平放在水平桌面上，游码在左端零刻度线处，指针指在分度盘中央"]] },
    { q: "图 B 调平衡螺母时游码左边缘在 1.8g 处（未归零）", src: "选项 B 配图", m: "调平衡前游码没有归零，操作错误。", at: [["B", "图中放大框显示游码左边缘还在 1.8g 处（没有移到零刻度线）"]] },
    { q: "图 C 用手拿砝码且左码右物", src: "选项 C 配图", m: "必须用镊子夹砝码，而且要“左物右码”。", at: [["C", "直接用手拿取砝码，而且把砝码放在了左盘、物体放在了右盘"]] },
    { q: "图 D 放上全部砝码后左盘仍下沉", src: "选项 D 配图", m: "物体质量超过了天平的最大称量。", at: [["D", "右盘已经放上全部砝码，左盘物体仍然下沉，说明物体质量超过了天平的称量"]] }
  ],
  answer: "A",
  knowledge: [{ name: "托盘天平的规范使用", content: "①放平：放水平桌面；②调平：先将游码拨到标尺左端零刻度线，再调平衡螺母使指针指在分度盘中央；③称量：左盘放物体、右盘放砝码（左物右码），用镊子加减砝码，且被测质量不能超过天平的称量（最大测量值）。" }],
  idea: "逐幅细看四张图里的游码位置、拿砝码的工具、左右托盘摆法和横梁是否超载。",
  options: [
    { key: "A", correct: true, reason: "天平放在水平桌面上，游码在左端零刻度线处，指针指在分度盘中央，横梁已经调平，操作规范。" },
    { key: "B", correct: false, reason: "调节平衡螺母前必须先把游码拨回左端零刻度线。图中放大框显示游码左边缘还在 1.8g 处（没有移到零刻度线），这样调出的平衡是错的。" },
    { key: "C", correct: false, reason: "图中直接用手拿取砝码，而且把砝码放在了左盘、物体放在了右盘。正确做法是用镊子夹取砝码（防止汗液锈蚀砝码），并遵循“左物右码”。" },
    { key: "D", correct: false, reason: "右盘已经放上全部砝码，左盘物体仍然下沉，说明物体质量超过了天平的称量，不能用这架天平测量，否则会损坏天平。" }
  ],
  pitfalls: ["图 B 很容易漏看放大框里的游码刻度，看到用手调平衡螺母就以为对，其实调平前必须先确认游码归零。"],
  summary: "托盘天平查错四步：桌面平不平、游码归没归零、是否左物右码加镊子、质量有没有超称量。"
},

"10": {
  keys: [
    { q: "细菌向磁铁的N极运动", m: "哪里是磁体的 N 极，这种趋磁细菌就往哪里游。", at: [[1, "这种细菌会朝磁场的 N 极方向运动"]] },
    { q: "地磁场", m: "地球本身像一个大条形磁体，地磁北极（N 极）在地理南极附近，地磁南极（S 极）在地理北极附近。", at: [[2, "地磁场的 N 极在地理南极附近"]] },
    { goal: true, q: "驱使这种细菌运动的方向", m: "结合地磁 N 极所在地理位置，判断运动方向。" }
  ],
  crux: 2,
  answer: "B",
  knowledge: [{ name: "地磁场的两极", content: "地球周围存在地磁场。地磁场的北极（N 极）在地理**南极**附近，地磁场的南极（S 极）在地理**北极**附近。在地球外部，地磁感线大致从地理南极附近出发，指向地理北极附近。" }],
  idea: "先从题干读出细菌的习性（趋向磁体的 N 极），再把磁铁换成地球的地磁场，找清地磁 N 极在哪个地理方向。",
  figures: [{
    svg: figQ10,
    caption: "地磁 N 极在地理南极附近，趋磁细菌向地磁 N 极游动，即由北向南运动",
    legend: [
      { color: BLUE, style: "dashed", label: "地磁感线（由地理南极附近指向地理北极附近）" },
      { color: RED, style: "solid", label: "趋磁细菌的运动方向（由北向南，趋向地磁 N 极）" }
    ]
  }],
  steps: [
    { title: "找细菌的趋磁规律", work: ["题干说明“细菌向磁铁的 N 极运动”，可见这种细菌会朝磁场的 N 极方向运动。"] },
    { title: "定地磁 N 极的位置", work: ["地球的地磁场的 N 极在地理南极附近，地磁场的 S 极在地理北极附近。", "因此地磁场会驱使这种细菌向地理南极方向运动，也就是**由北向南**。"], why: "指南针的 N 极指向地理北方，是因为异名磁极相吸，地理北极附近实际上是地磁 S 极；所以地磁 N 极在地理南极附近。" }
  ],
  options: [
    { key: "A", correct: false, reason: "地理北极附近是地磁 S 极，细菌趋向磁体的 N 极，不会由南向北游向地磁 S 极。" },
    { key: "B", correct: true, reason: "地磁 N 极在地理南极附近，趋磁细菌向地磁 N 极运动，也就是由北向南运动。" },
    { key: "C", correct: false, reason: "地磁场方向大致沿南北方向，不是东西方向，不会驱使细菌由西向东运动。" },
    { key: "D", correct: false, reason: "地磁场方向大致沿南北方向，不会驱使细菌由东向西运动。" }
  ],
  pitfalls: ["把“地磁 N 极”当成“地理北极”而误选 A。记住：地理两极和地磁两极正好相反。"],
  summary: "地磁场题先把两个名字分清：地磁 N 极在地理南极附近，地磁 S 极在地理北极附近。"
},

"11": {
  keys: [
    { q: "使用打气筒向水火箭内不断打气", m: "压缩水火箭内的空气，对空气做功，机械能转化为内能，空气内能增大。", at: [["A", "外界压缩空气做功，水火箭中空气的内能会增大"], ["D", "打气压缩空气时是机械能转化为内能，与汽油机的压缩冲程相同"]] },
    { q: "使水向下喷出，从而使水火箭升空", m: "水火箭向下推水，水同时向上推水火箭，说明物体间力的作用是相互的。", at: [["C", "水火箭向下推水"], ["C", "水同时给水火箭一个向上的反作用力"]] },
    { q: "以水火箭为参照物", src: "选项 B", m: "水火箭在下落，地面离水火箭越来越近，相对水火箭地面在向上运动。", at: [["B", "以水火箭为参照物，地面离水火箭越来越近，地面在向上运动"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "力的作用是相互的", content: "一个物体对另一个物体施力时，同时也受到另一个物体大小相等、方向相反的力的作用。" },
    { name: "做功改变内能与汽油机冲程", content: "压缩气体对气体做功，机械能转化为内能，与汽油机的**压缩冲程**能量转化相同；气体膨胀对外做功，内能转化为机械能，与**做功冲程**相同。" }
  ],
  idea: "把水火箭的三个过程拆开看：打气时（压缩空气做功）、升空时（喷水反推）、下落时（选参照物判断相对运动），再逐项核对。",
  options: [
    { key: "A", correct: false, reason: "向水火箭内打气时，外界压缩空气做功，水火箭中空气的内能会增大，不是减小。" },
    { key: "B", correct: false, reason: "水火箭向着地面下落，以水火箭为参照物，地面离水火箭越来越近，地面在向上运动，不是向下运动。" },
    { key: "C", correct: true, reason: "高压空气使水向下喷出，即水火箭向下推水，由于物体间力的作用是相互的，水同时给水火箭一个向上的反作用力，推动水火箭升空。" },
    { key: "D", correct: false, reason: "打气压缩空气时是机械能转化为内能，与汽油机的压缩冲程相同；汽油机的做功冲程是内能转化为机械能（对应水向下喷出、火箭升空的过程）。" }
  ],
  pitfalls: ["D 项容易把“打气过程”和“发射升空过程”混在一起。打气压缩空气对应压缩冲程，高压气体把水喷出推起火箭才对应做功冲程。"],
  summary: "分析火箭类综合题，按“打气压缩（机械能→内能）→ 喷水升空（相互力、内能→机械能）→ 落回地面（相对运动）”分阶段判断。"
},

"12": {
  keys: [
    { q: "左右两边的不对称设计", m: "两边通道宽窄不同，风速和压强就会不同。", at: [[1, "右边通道比左边通道更窄"]] },
    { q: "右边通道右侧壁有向内凸起的结构，通道变窄", src: "题图", m: "相同时间流过的空气经过较窄处时，流速会变大。", at: [[1, "气流经过较窄的右边通道时，流速更大"]] },
    { q: "中间的过道有气流流过", m: "气体总是从压强大的地方流向压强小的地方。", at: [[2, "空气从压强大的左边通道流向压强小的右边通道"]] },
    { goal: true, q: "通道的压强及过道中的穿堂风向", m: "先比左右两边通道的流速和压强，再定穿堂风方向。" }
  ],
  crux: 1,
  answer: "D",
  knowledge: [{ name: "流体压强与流速的关系", content: "在气体和液体（统称流体）中，**流速越大的位置，压强越小**；流速越小的位置，压强越大。气体总是从压强大的地方流向压强小的地方。" }],
  idea: "先看题图里左右通道的区别（右边变窄），由宽窄定流速，由流速定压强，最后由高压指向低压定风向。",
  steps: [
    { title: "比较左右通道的流速与压强", work: ["从题图可以看出，右边通道的右侧壁有一块向内凸起的结构，使右边通道比左边通道更窄。", "当两边通道进风时，气流经过较窄的右边通道时，流速更大，压强更小；左边通道较宽，空气流速较小，压强较大。"], why: "气体流过狭窄处会被挤得流得更快；流体流速大的地方压强小。" },
    { title: "判断过道中的风向", work: ["左边通道压强大，右边通道压强小，空气从压强大的左边通道流向压强小的右边通道，所以穿堂风方向为**从左向右**。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "右边通道窄、流速大，压强比左边小，不是压强大；风也不会从右向左吹。" },
    { key: "B", correct: false, reason: "风确实从左向右吹，但原因是左边通道压强大、右边通道压强小，不是右边通道压强大。" },
    { key: "C", correct: false, reason: "左边通道压强大说得对，但风应从高压吹向低压，即从左向右，不是从右向左。" },
    { key: "D", correct: true, reason: "左边通道较宽、流速小、压强大，右边通道较窄、流速大、压强小，穿堂风在压强差作用下从左向右吹。" }
  ],
  pitfalls: ["容易把“通道窄”当成“被挤着压强大”。对流动的气体而言，通道越窄流速越快，流速越快压强反而越小。"],
  summary: "流体通风题按三步推：通道窄 → 流速大 → 压强小，气流总是从宽（高压）流向窄（低压）。"
},

"13": {
  keys: [
    { q: "从A点滑下", m: "下滑过程中高度降低、速度增大，重力势能减小、动能增大。", at: [["A", "从 A 点加速下滑时，运动员的质量不变、速度越来越大，动能越来越大"], ["B", "从 A 点加速下滑时，运动员的高度越来越低，重力势能越来越小"]] },
    { q: "经U型雪道从B点竖直向上飞出", m: "滑行和上升过程都要克服摩擦或空气阻力做功，机械能不断减小。", at: [["C", "冲到空中最高点之后，运动员还要继续下落返回雪道"]] },
    { q: "又从B点返回U型雪道", m: "最高点不是运动的终点，下落到 B 点及返回雪道时机械能还会继续减小。", at: [["C", "下落过程中仍要克服空气阻力做功，机械能继续减小"]] },
    { q: "实际运动过程存在雪道摩擦和空气阻力", src: "物理情境", m: "题干没有说“不计空气阻力”，真实滑雪下落时要克服空气阻力做功，机械能减小。", at: [["D", "从空中最高点下落过程中，运动员要克服空气阻力做功"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "动能和重力势能的影响因素", content: "质量不变时，速度越大动能越大，高度越高重力势能越大。" },
    { name: "机械能的变化", content: "机械能 = 动能 + 势能。在真实运动中存在摩擦或空气阻力，物体要克服阻力做功，一部分机械能转化为内能，机械能不断减小。" }
  ],
  idea: "先用速度和高度判断下滑时的动能与势能（A、B），再注意本题没有“不计阻力”的条件，整个真实滑雪过程中只要存在阻力，机械能就一直在减小（C、D）。",
  options: [
    { key: "A", correct: false, reason: "从 A 点加速下滑时，运动员的质量不变、速度越来越大，动能越来越大，不是越来越小。" },
    { key: "B", correct: false, reason: "从 A 点加速下滑时，运动员的高度越来越低，重力势能越来越小，不是越来越大。" },
    { key: "C", correct: false, reason: "冲到空中最高点之后，运动员还要继续下落返回雪道，下落过程中仍要克服空气阻力做功，机械能继续减小，所以最高点时的机械能不是整个过程中最小的。" },
    { key: "D", correct: true, reason: "从空中最高点下落过程中，运动员要克服空气阻力做功，一部分机械能转化为内能，因此机械能逐渐减小。" }
  ],
  pitfalls: ["看到“最高点速度为零”就误以为 C 正确。速度为零只是动能最小（为零），但此时重力势能很大；而且往下落时还要克服空气阻力消耗机械能，机械能会变得比最高点时更小。"],
  summary: "判断机械能是否减小，先看有没有摩擦和空气阻力：只要有阻力，机械能就一路随过程逐渐减小。"
},

"14": {
  keys: [
    { q: "圆柱形容器", m: "容器上下一样粗，注水速率不变时，水面上升速度均匀。", at: [[1, "容器和木块均为柱体，水面横截面积不变"], [2, "木块漂浮后浸入水中的深度固定不变"]] },
    { q: "竖直放在容器底部", m: "开始注水时，水深还不够，木块压在容器底不动。", at: [[1, "木块一直静止在容器底"]] },
    { q: "相同时间内流入的水量相等", m: "水的质量随时间均匀增加，每经过相同时间，木块漂浮后上升的高度也相等。", at: [[2, "相同时间注入等量的水，水面匀速上升，木块随水面匀速上升"], ["C", "注入的水的质量随时间均匀增大"]] },
    { q: "注水直至图乙所示状态", m: "图乙中木块漂浮且底面已离开容器底、顶面仍露出水面，说明整个过程分“未浮起”和“漂浮上升”两段，木块从未浸没也未触顶。", at: [[2, "图乙显示木块一直漂浮且没有水溢出"]] },
    { goal: true, q: "随时间t变化的关系图线", m: "分两段分析 $F_1$、$F_2$、$p$、$W$ 随时间 $t$ 的变化规律。" }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "漂浮条件与浮力变化", content: "注水使木块逐渐浸入时，排开水的体积 $V_{\\text{排}}$ 增大，浮力 $F_{\\text{浮}}=\\rho_{\\text{水}}gV_{\\text{排}}$ 增大；当浮力增大到等于木块重力 $G_{\\text{木}}$ 时，木块开始漂浮，此后浮力保持等于 $G_{\\text{木}}$ 不变。" },
    { name: "做功的两个必要条件", content: "①有力作用在物体上；②物体在力的方向上通过了距离。用公式 $W=Fs$ 计算，物体静止不动时距离 $s=0$，力做的功 $W=0$。" }
  ],
  idea: "把注水直至图乙状态的过程分成两段：阶段①（$0\\sim t_1$）木块还没浮起来，一直压在容器底不动；阶段②（$t > t_1$）木块浮起来，漂浮着随水面匀速上升。再逐个对照四个图像。",
  figures: [{
    svg: figQ14,
    caption: "注水分为“未浮起（静止，$W=0$）”和“漂浮匀速上升（$F_1$ 不变，$W$ 随 $t$ 均匀增大）”两个阶段",
    legend: [
      { color: BLUE, style: "solid", label: "阶段①未浮起：木块静止不动，$W = 0$" },
      { color: RED, style: "solid", label: "阶段②漂浮上升：$F_1 = G_{\\text{木}}$ 不变，$W$ 随 $t$ 均匀增大" },
      { color: "#dbeafe", style: "fill", label: "注入容器的水" }
    ]
  }],
  steps: [
    { title: "阶段①：木块未浮起（$0\\sim t_1$）", work: ["容器和木块均为柱体，水面横截面积不变，水面均匀上升，木块浸入水的深度均匀增加，浮力 $F_1$ 从 0 均匀增大到 $G_{\\text{木}}$。", "木块对容器底部的压力 $F_2 = G_{\\text{木}} - F_1$，从 $G_{\\text{木}}$ 均匀减小到 0。", "此阶段木块一直静止在容器底，没有在浮力方向上移动距离，所以浮力做的功 $W = 0$。"] },
    { title: "阶段②：木块漂浮上升（$t > t_1$）", work: ["图乙显示木块一直漂浮且没有水溢出，浮力保持 $F_1 = G_{\\text{木}}$ 不变，不会再增大。", "木块已离开容器底，对容器底部的压力保持 $F_2 = 0$。", "相同时间注入等量的水，水面匀速上升，木块随水面匀速上升，上升高度 $h$ 与时间成正比。由 $W = F_1 h$ 可知，浮力对木块做的功 $W$ 从 0 开始随时间 $t$ 均匀增大。"], why: "木块漂浮后浸入水中的深度固定不变，所以水面升高多少，木块就升高多少。" }
  ],
  options: [
    { key: "A", correct: false, reason: "木块漂浮后浮力等于木块重力，图线应一直保持水平，不会像图 A 后半段那样再次上升。" },
    { key: "B", correct: false, reason: "木块漂浮离开容器底后，与容器底不再接触，压力 $F_2$ 应减小到 0（图线落在横轴上），图 B 的水平段停在横轴上方（大于 0），错误。" },
    { key: "C", correct: false, reason: "注水前（$t=0$ 时）容器和木块已有重力，容器对桌面的压强 $p$ 起点大于 0，不经过原点；且注入的水的质量随时间均匀增大，没有溢出前压强 $p$ 应一直均匀增大，不会变平。" },
    { key: "D", correct: true, reason: "未浮起前木块静止，浮力做功 $W = 0$（图线在横轴上）；浮起后浮力不变且木块匀速上升，$W = F_1 h$ 随时间 $t$ 均匀增大，图线为倾斜直线。" }
  ],
  pitfalls: ["容易把图 C 当成液体对容器底的压强，或忘了 $t=0$ 时容器与木块本身对桌面就有压强。", "图 B 看起来像“先减小后不变”，一定要看清后半段水平线有没有落到横轴（0 刻度）上。"],
  summary: "注水浮木块图像题，抓住临界时刻 $t_1$（刚好浮起）：看起点是不是 0、拐点后有没有归 0、是不是一直保持水平或倾斜。"
},

"15": {
  keys: [
    { q: "电流表示数随拉力的增大而增大", m: "拉力越大，滑片 P 越向下移，要让电流变大，接入电路的电阻丝就必须变短。", at: [[1, "要让电流随拉力增大而增大，接入电路的电阻就必须随滑片下移而减小"]] },
    { q: "ab为长10cm、阻值25Ω的电阻丝，其阻值与长度成正比", m: "每 1cm 电阻丝的阻值是 $2.5\\,\\Omega$。", at: [[3, "每 1cm 电阻丝阻值为 $2.5\\,\\Omega$"]] },
    { q: "弹簧处于原长时，滑片P位于a端", m: "原长时整根 $ab$（$25\\,\\Omega$）全部接入电路。", at: [[2, "弹簧原长时滑片在 a 端，$Pb$ 段全长接入，$R_{Pb}=25\\,\\Omega$"]] },
    { q: "电源电压恒为6V，弹簧电阻恒为1Ω，R₀为4Ω", m: "电路是弹簧、$R_0$ 与电阻丝接入部分串联，固定电阻之和为 $5\\,\\Omega$。", at: [[2, "$R_{\\text{总}}=R_{\\text{弹簧}}+R_0+R_{Pb}=1\\,\\Omega+4\\,\\Omega+25\\,\\Omega=30\\,\\Omega$"], [3, "$R_{Pb}'=R_{\\text{总}}'-R_{\\text{弹簧}}-R_0=10\\,\\Omega-1\\,\\Omega-4\\,\\Omega=5\\,\\Omega$"]] },
    { q: "拉力 500N 对应伸长量 10cm（每伸长 2cm 对应 100N）", src: "题图乙", m: "由图乙直线可读出任意伸长量对应的拉力，例如 $\\Delta L=8\\,\\text{cm}$ 对应 $F=400\\,\\text{N}$。", at: [[3, "查图乙，$\\Delta L=8\\,\\text{cm}$"]] },
    { q: "电流表的量程为0~0.6A", src: "选项 C", m: "电流表示数最大只能达到 $0.6\\,\\text{A}$。", at: [[3, "$I_{\\max}=0.6\\,\\text{A}$"]] }
  ],
  crux: 1,
  end: [3, "$F=400\\,\\text{N}$"],
  answer: "C",
  knowledge: [
    { name: "串联电路的欧姆定律与电功率", content: "串联电路总电阻 $R_{\\text{总}}=R_1+R_2+\\cdots$，电流 $I=\\dfrac{U}{R_{\\text{总}}}$，单个定值电阻消耗的功率 $P=I^2R$。" },
    { name: "电阻丝阻值与长度的关系", content: "材料和粗细均匀的电阻丝，阻值与接入电路的长度成正比。" }
  ],
  idea: "先根据“拉力增大、滑片下移、电流增大”确定接线柱 1 应接哪一端，再依次算出原长时 $R_0$ 的功率、电流 $0.6\\,\\text{A}$ 时的拉力，以及伸长 2cm 和 4cm 时的电流变化量。",
  figures: [
    {
      svg: figQ15Circuit,
      caption: "接线柱 1 接 3 时，电路为弹簧（$1\\,\\Omega$）、$R_0$（$4\\,\\Omega$）与电阻丝 $Pb$ 段串联",
      legend: [
        { color: RED, style: "solid", label: "接线柱 1 与 3 的连接线及电流方向（电源右正左负）" },
        { color: BLUE, style: "solid", label: "接入电路的电阻丝 $Pb$ 段" },
        { color: GRAY, style: "dashed", label: "题图原虚线框" }
      ]
    },
    {
      svg: figQ15Graph,
      caption: "图乙 $\\Delta L$-$F$ 图像读点：$\\Delta L=8\\,\\text{cm}$ 对应 $400\\,\\text{N}$",
      legend: [
        { color: RED, style: "dashed", label: "电流最大 $0.6\\,\\text{A}$ 时的读点（$400\\,\\text{N}$，$8\\,\\text{cm}$）" },
        { color: BLUE, style: "dashed", label: "伸长 $2\\,\\text{cm}$、$4\\,\\text{cm}$ 处的对照读点" }
      ]
    }
  ],
  steps: [
    { title: "确定接线柱 1 的接法（判 A）", work: ["拉环向下受拉力时，弹簧伸长，滑片 P 向下移动（靠近 b 端、远离 a 端）。", "要让电流随拉力增大而增大，接入电路的电阻就必须随滑片下移而减小，所以接入电路的应是下方的 $Pb$ 段，接线柱“1”应与“3”连接。"], why: "电源电压恒定，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知，电阻越小电流越大。" },
    { title: "算弹簧原长时 $R_0$ 的功率（判 B）", work: ["弹簧原长时滑片在 a 端，$Pb$ 段全长接入，$R_{Pb}=25\\,\\Omega$。", "$R_{\\text{总}}=R_{\\text{弹簧}}+R_0+R_{Pb}=1\\,\\Omega+4\\,\\Omega+25\\,\\Omega=30\\,\\Omega$", "$I=\\dfrac{U}{R_{\\text{总}}}=\\dfrac{6\\,\\text{V}}{30\\,\\Omega}=0.2\\,\\text{A}$", "$P_0=I^2R_0=(0.2\\,\\text{A})^2\\times4\\,\\Omega=0.16\\,\\text{W}$"], why: "千万不要漏掉弹簧自身的电阻 $1\\,\\Omega$。" },
    { title: "算电流最大时的拉力（判 C）", work: ["$I_{\\max}=0.6\\,\\text{A}$，此时电路总电阻 $R_{\\text{总}}'=\\dfrac{U}{I_{\\max}}=\\dfrac{6\\,\\text{V}}{0.6\\,\\text{A}}=10\\,\\Omega$。", "此时接入电阻丝的阻值 $R_{Pb}'=R_{\\text{总}}'-R_{\\text{弹簧}}-R_0=10\\,\\Omega-1\\,\\Omega-4\\,\\Omega=5\\,\\Omega$。", "每 1cm 电阻丝阻值为 $2.5\\,\\Omega$，故 $Pb$ 段长 $L_{Pb}=\\dfrac{5\\,\\Omega}{2.5\\,\\Omega/\\text{cm}}=2\\,\\text{cm}$，弹簧伸长量 $\\Delta L=10\\,\\text{cm}-2\\,\\text{cm}=8\\,\\text{cm}$。", "查图乙，$\\Delta L=8\\,\\text{cm}$ 对应的拉力 $F=400\\,\\text{N}$。"] },
    { title: "检查每伸长 2cm 电流的增量（判 D）", work: ["弹簧每伸长 2cm，$R_{Pb}$ 减小 $5\\,\\Omega$：", "伸长 0cm 时，$R_{\\text{总}}=30\\,\\Omega$，$I_0=\\dfrac{6\\,\\text{V}}{30\\,\\Omega}=0.20\\,\\text{A}$；", "伸长 2cm 时，$R_{\\text{总}}=25\\,\\Omega$，$I_1=\\dfrac{6\\,\\text{V}}{25\\,\\Omega}=0.24\\,\\text{A}$（增大 $0.04\\,\\text{A}$）；", "伸长 4cm 时，$R_{\\text{总}}=20\\,\\Omega$，$I_2=\\dfrac{6\\,\\text{V}}{20\\,\\Omega}=0.30\\,\\text{A}$（增大 $0.06\\,\\text{A}$）。"], why: "电流与总电阻成反比，电阻均匀减小时，电流并不是均匀增大的。" }
  ],
  options: [
    { key: "A", correct: false, reason: "如果接线柱“1”与“2”连接，接入的是 $aP$ 段，拉力增大时 $aP$ 变长、电阻变大、电流反而变小。正确应将“1”与“3”连接。" },
    { key: "B", correct: false, reason: "原长时总电阻为 $30\\,\\Omega$，电流为 $0.2\\,\\text{A}$，$R_0$ 消耗的功率为 $P_0=(0.2\\,\\text{A})^2\\times4\\,\\Omega=0.16\\,\\text{W}$，不是 $0.32\\,\\text{W}$。" },
    { key: "C", correct: true, reason: "电流为 $0.6\\,\\text{A}$ 时总电阻 $10\\,\\Omega$，电阻丝接入 $5\\,\\Omega$（长 2cm），弹簧伸长 8cm，由图乙知拉力为 $400\\,\\text{N}$。" },
    { key: "D", correct: false, reason: "从原长伸长到 2cm 时电流增大 $0.04\\,\\text{A}$，但从 2cm 再伸长到 4cm 时电流从 $0.24\\,\\text{A}$ 增至 $0.30\\,\\text{A}$，增大了 $0.06\\,\\text{A}$，并非每次均增大 $0.04\\,\\text{A}$。" }
  ],
  check: "把 $F=400\\,\\text{N}$ 代回验证：图乙得 $\\Delta L=8\\,\\text{cm}$，剩余 $Pb$ 长 $2\\,\\text{cm}$，阻值 $5\\,\\Omega$，总电阻 $5\\,\\Omega+4\\,\\Omega+1\\,\\Omega=10\\,\\Omega$，电流 $I=\\dfrac{6\\,\\text{V}}{10\\,\\Omega}=0.6\\,\\text{A}$，与量程上限一致。",
  pitfalls: ["算总电阻时容易漏掉“弹簧电阻恒为 $1\\,\\Omega$”。", "验算 D 项时只算了第 1 个 2cm 恰好增了 $0.04\\,\\text{A}$ 就误判为对，一定要再多算一段（4cm 处）检验是否均匀。"],
  summary: "串联型电学传感器计算，先确定接入哪一段电阻丝，不要漏算弹簧等串联电阻，再用欧姆定律和图像一一对应求解。"
},

"16": {
  keys: [
    { q: "开发新能源下有“核能”“（1）”和“其他新能源”", src: "题图导图", m: "初中物理专门与核能并列重点学习的新能源是太阳能。", at: [[1, "与核能并列重点开发的新能源是太阳能"]] },
    { q: "能量的转化和转移具有（2）", src: "题图导图", m: "能量虽守恒，但转化和转移不能自动反向进行，具有方向性，所以要节约能源。", at: [[2, "能量的转化和转移具有方向性"]] },
    { goal: true, q: "完成导图中的两空", m: "按课本《能源与可持续发展》一章的规范词语填写。" }
  ],
  crux: 2,
  answer: "（1）太阳能；（2）方向性",
  knowledge: [
    { name: "新能源的开发", content: "面对化石能源储量有限和环境污染问题，人类重点开发核能、太阳能，以及风能、地热能、海洋能等其他新能源。" },
    { name: "能量转化和转移的方向性", content: "能量虽然总量守恒，但能量的转化和转移是有**方向性**的（例如热量只能自发地从高温物体传向低温物体，散失到空气中的内能无法自动收集起来再利用），因此必须节约能源。" }
  ],
  idea: "这是能源与可持续发展一章的知识结构图：左分支是开发新能源（核能、太阳能等），右分支说明为什么必须节约能源（能量的转化和转移具有方向性）。",
  steps: [
    { title: "填第（1）空", work: ["在解决能源问题的“开发新能源”分支中，与核能并列重点开发的新能源是太阳能（填风能、地热能等归入其他新能源，课本主干对应填“太阳能”）。"] },
    { title: "填第（2）空", work: ["能量在转化和转移后，一部分内能会散失且不能自发逆转回收，这说明能量的转化和转移具有方向性，所以必须提高能源利用率和节约能源。"] }
  ],
  pitfalls: ["第（2）空容易误填“守恒性”。能量守恒不能解释为什么要节约能源，正是因为能量转化和转移具有“方向性”，可用能源才会越用越少。"],
  summary: "解决能源问题两条路：开发新能源（核能、太阳能等），并因能量转化和转移具有方向性而节约能源。"
},

"17": {
  keys: [
    { q: "圆珠笔会向上跳起", m: "圆珠笔从静止变成向上运动，运动状态发生了改变。", at: [[1, "圆珠笔由静止变成向上运动，说明力可以改变物体的运动状态"]] },
    { q: "笔尖处有可转动的钢珠", src: "题图乙", m: "写字时钢珠在纸上滚动，不是滑动，属于滚动摩擦。", at: [[2, "笔尖的小钢珠在纸面上滚动，所以笔尖与纸张之间的摩擦属于滚动摩擦"]] },
    { q: "密封在笔内的氮气膨胀", m: "“密封”说明氮气质量 $m$ 不变，“膨胀”说明氮气体积 $V$ 变大。", at: [[3, "氮气被密封在笔芯内，质量 $m$ 不变；氮气膨胀推动墨水流出，氮气的体积 $V$ 变大"]] },
    { goal: true, q: "笔芯内氮气的密度", m: "用 $\\rho=\\dfrac{m}{V}$ 判断密度怎样变化。" }
  ],
  crux: 3,
  answer: "（1）运动状态；（2）滚动；变小",
  knowledge: [
    { name: "力的作用效果与摩擦分类", content: "力可以改变物体的形状，也可以改变物体的运动状态（速度大小或运动方向改变）。一个物体在另一个物体表面滚动时产生的摩擦叫滚动摩擦。" },
    { name: "密度的变化判断", content: "密度公式 $\\rho=\\dfrac{m}{V}$。密封气体的质量 $m$ 不变时，体积 $V$ 变大，密度 $\\rho$ 变小。" }
  ],
  idea: "三空分别对应三个独立小考点：跳起看力的作用效果，钢珠看摩擦种类，密封气体膨胀看质量不变、体积变大时密度的变化。",
  steps: [
    { title: "第（1）空：力的作用效果", work: ["放手后，弹簧的弹力使圆珠笔由静止变成向上运动，说明力可以改变物体的运动状态。"] },
    { title: "第（2）问第 1 空：摩擦类型", work: ["从题图乙的放大图看到笔尖嵌有一颗钢珠，书写时笔尖的小钢珠在纸面上滚动，所以笔尖与纸张之间的摩擦属于滚动摩擦。"] },
    { title: "第（2）问第 2 空：氮气密度变化", work: ["氮气被密封在笔芯内，质量 $m$ 不变；氮气膨胀推动墨水流出，氮气的体积 $V$ 变大。", "由 $\\rho=\\dfrac{m}{V}$ 可知，笔芯内氮气的密度将变小。"], why: "气体会充满整个密闭空间，墨水流出多少，氮气占据的空间就增大多少。" }
  ],
  pitfalls: ["第（2）问第 1 空容易习惯性填成“滑动”，做题时一定要看题图乙中笔尖的“钢珠”标注。"],
  summary: "由静止变运动是改变运动状态；有滚珠滚过纸面是滚动摩擦；密封气体膨胀时质量不变、体积变大、密度变小。"
},

"18": {
  keys: [
    { q: "速度表指针指在 90km/h", src: "题图1甲", m: "80 到 100 之间分 4 格，每格 $5\\,\\text{km/h}$，指针正好指在 $90\\,\\text{km/h}$ 刻度线上。", at: [[1, "$v=90\\,\\text{km/h}$"]] },
    { q: "指示牌标明“绵阳 120km”", src: "题图1乙", m: "此处距离绵阳的路程 $s=120\\,\\text{km}$。", at: [[1, "$s=120\\,\\text{km}$"]] },
    { q: "计算结果保留一位小数", m: "除不尽时按四舍五入保留到小数点后一位。", at: [[1, "按要求保留一位小数得 $1.3\\,\\text{h}$"]] },
    { q: "均自南向北做匀速直线运动", m: "结合图 2 上方“左北右南”，两车都在向左行驶。", at: [[2, "图 2 中左北右南，两车都在向北（向左）行驶"]] },
    { q: "先拍时小汽车车头略在大客车前方，后拍时大客车车头超出小汽车前方", src: "题图2", m: "相同时间内大客车向北走得比小汽车更远，大客车速度更大。", at: [[2, "先拍时黄色小汽车车头略在红色大客车前面（偏北），后拍时红色大客车车头反超到了黄色小汽车前面（偏北）"]] },
    { goal: true, q: "小汽车相对于大客车", m: "把大客车看成静止不动，看小汽车往哪边落下了。" }
  ],
  crux: 2,
  end: [1, "$t=\\dfrac{s}{v}=\\dfrac{120\\,\\text{km}}{90\\,\\text{km/h}}\\approx1.3\\,\\text{h}$"],
  answer: "（1）1.3；（2）南",
  knowledge: [
    { name: "速度公式求时间", content: "由 $v=\\dfrac{s}{t}$ 变形得 $t=\\dfrac{s}{v}$。路程单位用 $\\text{km}$、速度单位用 $\\text{km/h}$ 时，算出的时间单位直接是 $\\text{h}$。" },
    { name: "参照物与相对运动", content: "同向行驶的两辆车，速度慢的那辆车相对速度快的车是向**反方向**（后方）运动的。" }
  ],
  idea: "第（1）问先读清速度表分度值和指示牌路程，再算时间；第（2）问仔细对比图 2“先拍”和“后拍”两车车头的相对位置，判断谁开得更快。",
  steps: [
    { title: "第（1）问：读表并求到达时间", work: ["图 1 甲速度表单位为 $\\text{km/h}$，80 与 100 之间分成 4 小格，每小格代表 $5\\,\\text{km/h}$，指针指在 80 后面第 2 格，即 $v=90\\,\\text{km/h}$。", "图 1 乙指示牌表示此处到绵阳的路程 $s=120\\,\\text{km}$。", "$t=\\dfrac{s}{v}=\\dfrac{120\\,\\text{km}}{90\\,\\text{km/h}}\\approx1.3\\,\\text{h}$"], why: "$\\dfrac{120\\,\\text{km}}{90\\,\\text{km/h}}=\\dfrac{4}{3}\\,\\text{h}\\approx1.33\\,\\text{h}$，按要求保留一位小数得 $1.3\\,\\text{h}$。" },
    { title: "第（2）问：判断相对运动方向", work: ["图 2 中左北右南，两车都在向北（向左）行驶（也可以从大树先在左边、后在右边看出两车都已向北越过大树）。", "对比两车相对位置：先拍时黄色小汽车车头略在红色大客车前面（偏北），后拍时红色大客车车头反超到了黄色小汽车前面（偏北），说明大客车速度比小汽车大。", "以大客车为参照物，小汽车相对大客车不断向后退，也就是向**南**运动。"] }
  ],
  check: "$1.3\\,\\text{h}\\times90\\,\\text{km/h}=117\\,\\text{km}$，加上舍去的 $0.033\\cdots\\,\\text{h}$ 走的 $3\\,\\text{km}$ 正好是 $120\\,\\text{km}$。",
  pitfalls: ["速度表 80 到 100 之间是 4 格不是 5 格，指针指在正中间是 $90\\,\\text{km/h}$。", "第（2）问不要被“两车都向北行驶”带偏，小汽车比大客车慢，坐在大客车里看小汽车，会看到小汽车往后（向南）退。"],
  summary: "同向行驶看相对运动：先比谁走得快，慢车相对快车向反方向运动。"
},

"19": {
  keys: [
    { q: "热电偶热端受热，当冷、热两端有一定温度差时", m: "消耗的是火焰提供的内能。", at: [[1, "利用冷、热两端的温度差产生电流"]] },
    { q: "热电偶在电路中相当于电源", m: "电源向外输出电能，因此是内能转化为电能。", at: [[1, "把内能转化为电能"]] },
    { q: "左端导线从背面绕上，线圈正面电流竖直向下", src: "题图乙", m: "按图乙下方箭头方向追踪电流，进入线圈左侧背面后，从上翻过，在正面每一匝均竖直向下流动。", at: [[2, "左侧导线向上连到铁芯背面，翻过顶部后，正面每一匝线圈的电流方向都是竖直向下"]] },
    { goal: true, q: "电磁铁D端", m: "用右手螺旋定则（安培定则）由线圈电流方向判断 D 端磁极。" }
  ],
  crux: 2,
  answer: "内能转化为电能；N",
  knowledge: [
    { name: "电源的能量转化", content: "电源是把其他形式的能转化为电能的装置。热电偶靠冷、热两端的温差发电，把内能转化为电能。" },
    { name: "安培定则（右手螺旋定则）", content: "用**右手**握住通电螺线管，让四指指向螺线管中电流的方向，则大拇指所指的那一端就是螺线管的 **N 极**。" }
  ],
  idea: "第一空看“热端受热→相当于电源”，直接得出内能转化为电能；第二空必须把图乙中螺线管左右两根引线的绕法看清，再用右手螺旋定则判极。",
  figures: [{
    svg: figQ19,
    caption: "左侧导线从铁芯背面绕上，线圈正面电流竖直向下；右手握住螺线管，大拇指指向右端 D（N 极）",
    legend: [
      { color: RED, style: "solid", label: "电路及螺线管正面的电流方向（正面竖直向下）" },
      { color: BLUE, style: "solid", label: "右手大拇指指向（电磁铁 D 端为 N 极）" }
    ]
  }],
  steps: [
    { title: "判断能量转化", work: ["热电偶热端受火焰加热，利用冷、热两端的温度差产生电流，在电路中相当于电源，因此把内能转化为电能。"] },
    { title: "判断电磁铁 D 端的磁极", work: ["顺着图乙最下方导线向左的箭头追踪：电流流到左端 C 处后，左侧导线向上连到铁芯背面，翻过顶部后，正面每一匝线圈的电流方向都是竖直向下，最后从最右侧正面导线向下流出并向右返回热电偶。", "用右手握住螺线管，使四指顺着正面线圈竖直向下的电流方向弯曲，大拇指正好指向右端 D，所以电磁铁的 D 端为 **N** 极（C 端为 S 极）。"], why: "一定要看清左引线在铁芯的背面还是正面：左引线停在铁芯下边缘，没有画到正面，说明左引线从背面绕上去。" }
  ],
  pitfalls: ["错把左端引线当成从正面向上绕，就会把正面电流方向看反，从而误判成 S 极。看螺线管图要先盯住引线端点：线条画在铁芯框上才是正面，停在铁芯边缘就是背面。"],
  summary: "判通电螺线管磁极三步：顺箭头追电流 → 看清正面电流向上还是向下 → 用右手四指沿电流握住，拇指指向 N 极。"
},

"20": {
  keys: [
    { q: "小球向左运动", m: "小球相对地面向左运动，因此受到地面施加的水平向右的摩擦力 $f$。", at: [[2, "小球相对水平面向左运动，滑动摩擦力阻碍相对运动，方向水平向右"]] },
    { q: "压缩弹簧", m: "左边的弹簧被压短了，要向右恢复原状，给小球一个水平向右的弹力 $F_{\\text{弹}}$。", at: [[2, "小球向左压缩弹簧，弹簧发生弹性形变要向右恢复原状，对小球施加水平向右的弹力"]] },
    { q: "小球放在水平地面上，重心标为 O", src: "题图", m: "竖直方向静止，受重力 $G$ 和支持力 $F_{\\text{支}}$ 平衡，四个力的作用点都画在重心 $O$。", at: [[1, "竖直方向上小球没有上下运动，受竖直向下的重力 $G$ 和竖直向上的支持力 $F_{\\text{支}}$"]] },
    { goal: true, q: "画出小球此时的受力示意图", m: "按“一重、二弹、三摩擦”的顺序找全 4 个力，不漏画、不多画。" }
  ],
  crux: 2,
  answer: "作用点均在小球重心 $O$：竖直向下的重力 $G$、竖直向上的支持力 $F_{\\text{支}}$（重力 $G$ 与支持力 $F_{\\text{支}}$ 线段等长）、水平向右的弹力 $F_{\\text{弹}}$、水平向右的摩擦力 $f$。",
  knowledge: [{ name: "受力分析的顺序与作图规范", content: "按“重力 → 弹力（支持力、弹簧弹力等）→ 摩擦力”的顺序找力。画在物体重心 $O$ 处，平衡力要画得等长，每条力的线段末端画箭头并标注符号。" }],
  idea: "先分竖直和水平两个方向找力：竖直方向平衡（重力与支持力），水平方向有两个阻碍小球继续向左的力（被压弹簧的弹力和地面的摩擦力）。",
  figures: [{
    svg: figQ20,
    caption: "小球受四个力，作用点都在重心 $O$：$G$ 与 $F_{\\text{支}}$ 竖直等长，$F_{\\text{弹}}$ 与 $f$ 均水平向右",
    legend: [
      { color: RED, style: "solid", label: "竖直方向一对平衡力：重力 $G$ 与支持力 $F_{\\text{支}}$（长度相等）" },
      { color: BLUE, style: "solid", label: "水平向右的两个力：弹簧弹力 $F_{\\text{弹}}$ 与摩擦力 $f$" },
      { color: GRAY, style: "solid", label: "题图给定的小球运动速度方向 $v$（不是力）" }
    ]
  }],
  steps: [
    { title: "分析竖直方向的力", work: ["竖直方向上小球没有上下运动，受竖直向下的重力 $G$ 和竖直向上的支持力 $F_{\\text{支}}$，重力 $G$ 与支持力 $F_{\\text{支}}$ 是一对平衡力，从重心 $O$ 出发画出两条等长的竖直带箭头线段。"] },
    { title: "分析水平方向的力", work: ["小球向左压缩弹簧，弹簧发生弹性形变要向右恢复原状，对小球施加水平向右的弹力 $F_{\\text{弹}}$。", "小球相对水平面向左运动，滑动摩擦力阻碍相对运动，方向水平向右，记为 $f$。", "从重心 $O$ 向右画出 $F_{\\text{弹}}$ 和 $f$ 两条水平带箭头线段（上下略微错开，避免重叠）。"], why: "题目没有说水平面光滑，所以存在滑动摩擦力；小球向左运动是惯性引起的，不存在“向左的推力或惯性力”。" }
  ],
  scoring: ["参考分法（共 3 分）：竖直方向正确画出等长的 $G$ 和 $F_{\\text{支}}$ 得 1 分；正确画出水平向右的 $F_{\\text{弹}}$ 得 1 分；正确画出水平向右的 $f$ 得 1 分；作用点不在 $O$、漏画箭头或符号、多画不存在的“向左的力”均扣分。"],
  pitfalls: ["多画一个“向左的推力”或“惯性力”。小球是靠惯性继续向左运动，惯性不是力，水平方向不存在向左的力。", "漏画摩擦力 $f$。只有题干明确写了“光滑水平面”时，摩擦力才为零。"],
  summary: "画受力图牢记三不：不漏力（按重、弹、摩顺序查）、不多画“惯性力”、平衡力线段要等长。"
},

"21": {
  keys: [
    { q: "在左边锅里倒入300mL的水", m: "体积 $V=300\\,\\text{mL}=300\\,\\text{cm}^3$，对照实验要保证左右两锅液体质量相等。", at: [[1, "体积 $V=300\\,\\text{mL}=300\\,\\text{cm}^3$"]] },
    { q: "ρ水=1×10³ kg/m³", m: "换算成 $1\\,\\text{g/cm}^3$，可直接算出 300mL 水的质量。", at: [[1, "$m=\\rho_{\\text{水}}V=1\\,\\text{g/cm}^3\\times300\\,\\text{cm}^3=300\\,\\text{g}$"]] },
    { q: "第 5min 温度计分度值 1℃，液柱在 94℃ 处", src: "题图温度计", m: "90 与 95 之间分 5 格，每格 $1\\,^\\circ\\text{C}$，液柱顶部在第 4 格处。", at: [[2, "液柱上表面停在 90 往上第 4 格，读数为 $94\\,^\\circ\\text{C}$"]] },
    { q: "水油混合液第 6min 达 100℃，清水第 7min 达 100℃，沸点均为 100℃", src: "题干表格", m: "两锅沸点相同，但红油锅先到沸点，说明猜想①正确、猜想②错误。", at: [[4, "两锅液体沸腾时的温度都是 $100\\,^\\circ\\text{C}$，说明油并没有降低沸点（猜想②错误）；水油混合液第 6min 沸腾，比清水第 7min 更早"]] },
    { goal: true, q: "红油锅先沸腾的可能原因", m: "从油浮在水面减少蒸发散热，或油比热容比水小两个角度任写一条合理原因。" }
  ],
  crux: 4,
  answer: "（1）300；94；（2）内部气泡上升过程逐渐变大，且温度保持不变；（3）①；（4）油浮在水面上，减少了热量散失（或油的比热容比水小）",
  knowledge: [
    { name: "液体沸腾的特点", content: "液体沸腾时在内部和表面同时剧烈汽化：内部产生大量气泡，上升过程中体积逐渐变大，到液面破裂；沸腾过程中持续吸热，但温度保持在沸点不变。" },
    { name: "控制变量法与密度计算", content: "比较两种液体谁先沸腾，应控制两锅液体的初温、质量和加热条件相同。质量用 $m=\\rho V$ 计算。" }
  ],
  idea: "用控制变量法求右边锅应倒入的质量，看清温度计刻度读数，再从表格的沸点和沸腾时间检验两个猜想，最后结合油的密度小和比热容小解释现象。",
  steps: [
    { title: "第（1）问前空：求水油混合物的质量", work: ["为保证控制变量，右边锅里水油混合物的质量应与左边锅里水的质量相等。", "左边水的体积 $V=300\\,\\text{mL}=300\\,\\text{cm}^3$，$\\rho_{\\text{水}}=1\\times10^3\\,\\text{kg/m}^3=1\\,\\text{g/cm}^3$。", "$m=\\rho_{\\text{水}}V=1\\,\\text{g/cm}^3\\times300\\,\\text{cm}^3=300\\,\\text{g}$"], why: "液体的质量不同会影响加热至沸腾所需的时间，因此两锅必须控制质量相等（都是 300g）。" },
    { title: "第（1）问后空：读温度计示数", work: ["观察题图左侧放大的温度计：90 和 95 之间有 5 小格，分度值为 $1\\,^\\circ\\text{C}$，刻度自下而上增大。", "液柱上表面停在 90 往上第 4 格，读数为 $94\\,^\\circ\\text{C}$。"] },
    { title: "第（2）问：判断沸腾的依据", work: ["液体沸腾时，内部产生大量气泡，气泡上升过程中逐渐变大，且继续加热时温度计示数保持不变。"], why: "沸腾前气泡上升会变小（遇冷液化），沸腾时整个液体温度都达到沸点，气泡上升不断有水汽化并水压减小，所以越来越大。" },
    { title: "第（3）问：检验猜想", work: ["看题干表格第 6、7、8 分钟的数据：两锅液体沸腾时的温度都是 $100\\,^\\circ\\text{C}$，说明油并没有降低沸点（猜想②错误）；水油混合液第 6min 沸腾，比清水第 7min 更早，说明油缩短了达到沸点的时间，所以猜想 **①** 正确。"] },
    { title: "第（4）问：分析红油锅先沸腾的原因", work: ["油的密度比水小，油浮在水面上像一层盖子，减慢了水的蒸发吸热，减少了热量散失；此外，食用油的比热容比水小，质量相同时升高相同温度吸收的热量更少。写出其中一条即可。"] }
  ],
  scoring: ["参考分法（共 6 分）：第（1）问每空 1 分，共 2 分；第（2）问 1 分（写出气泡变化和温度不变）；第（3）问 1 分；第（4）问 2 分（言之有理即可）。"],
  pitfalls: ["第（1）问看到左边是 300mL，不要不写换算或直接凭油的密度去算体积，对照实验控制的是两锅液体的**质量**相等，而 300mL 水正好是 300g。", "第（2）问只写“冒白气”不准确，加热未沸腾时也会冒白气，判断沸腾要答“内部气泡上升变大，且温度保持不变”。"],
  summary: "沸腾探究题抓三点：控制质量相等、看表格找“温度不变的时刻和数值”、用蒸发散热或比热容解释加热快慢差异。"
},

"22": {
  keys: [
    { q: "图甲中“实验”二字经透镜变得正立、放大", src: "题图甲", m: "能当放大镜成正立、放大虚像的透镜一定是凸透镜。", at: [[1, "图甲中透过透镜看到的“实验”二字是正立、放大的，说明该透镜是凸透镜"]] },
    { q: "第 2 次实验 u=20cm、v=20cm，成倒立、等大的像", src: "题干表格", m: "当 $u=v=2f$ 时成倒立、等大的实像，由此直接算出焦距 $f=10\\,\\text{cm}$。", at: [[3, "表格第 2 次实验中 $u=v=20\\,\\text{cm}$，成倒立、等大的像，由 $2f=20\\,\\text{cm}$ 得焦距 $f=10\\,\\text{cm}$"]] },
    { q: "图丙中“F”光源在 23cm 处、透镜在 40cm 处、光屏在 70cm 处", src: "题图丙", m: "现在物距 $u=17\\,\\text{cm}$、光屏像距 $30\\,\\text{cm}$，对照表格第 2、3 次即可判断光屏该往哪边移。", at: [[3, "图丙中光源在 23cm 处、透镜在 40cm 处，此时物距 $u=40\\,\\text{cm}-23\\,\\text{cm}=17\\,\\text{cm}$"]] },
    { q: "平面镜与底面夹角为45°，平面镜的中心位于透镜的主光轴上", m: "光源中心到镜面中心的竖直距离是 $\\dfrac{h}{2}$，经 $45^\\circ$ 镜面反射后虚像在镜面中心右侧 $\\dfrac{h}{2}$ 处，恰好落在纸盒右壁上。", at: [[4, "虚像到透镜的水平距离（等效物距）$u=\\left(l-\\dfrac{h}{2}\\right)+\\dfrac{h}{2}=l$"]] },
    { q: "盒子高度h为10cm", m: "$45^\\circ$ 平面镜占用的水平宽度等于 $h=10\\,\\text{cm}$，且等效物距简化后正好等于 $l$。", at: [[4, "$l>10\\,\\text{cm}=h$，平面镜也正好能放进纸盒内"]] },
    { goal: true, q: "盒子长度l的范围", m: "投影仪成放大实像，要求等效物距满足 $f < u < 2f$。" }
  ],
  crux: 4,
  answer: "（1）凸；（2）出射光线向三棱镜底边偏折会聚（见图解）；（3）10；左；（4）$10<l<20$；②",
  knowledge: [
    { name: "凸透镜成像规律", content: "$u>2f$ 成倒立缩小实像；$u=2f$ 时 $v=2f$ 成倒立等大实像；$f<u<2f$ 时 $v>2f$ 成倒立（上下颠倒、左右相反）放大实像；$u<f$ 成正立放大虚像。" },
    { name: "三棱镜的折射与平面镜对称成像", content: "光通过三棱镜后会向三棱镜较厚的**底边**偏折；平面镜所成的虚像与物体关于镜面对称。" }
  ],
  idea: "前两问用放大作用定凸透镜、用三棱镜向底边偏折画光路；第（3）问由等大实像求焦距，再读图丙标尺判光屏移动方向；第（4）问先用对称法找到“F”经 $45^\\circ$ 平面镜所成的虚像位置，算出等效物距 $u=l$，再判像的倒正与左右。",
  figures: [
    {
      svg: figQ22Prism,
      caption: "第（2）问作图答案：平行光垂直射入左侧竖直面不偏折，在右侧斜面均向三棱镜底边偏折并会聚",
      legend: [
        { color: RED, style: "solid", label: "经三棱镜折射后的出射光线（向底边偏折会聚）" },
        { color: GRAY, style: "dashed", label: "主光轴" }
      ]
    },
    {
      svg: figQ22Box,
      caption: "第（4）问投影仪光路分析：经 $45^\\circ$ 平面镜反射后，虚像恰好在右壁，等效物距 $u = l$",
      legend: [
        { color: BLUE, style: "solid", label: "“F”光源、光路及平面镜所成虚像" },
        { color: RED, style: "solid", label: "虚像到透镜的等效物距 $u = l$" },
        { color: GRAY, style: "dashed", label: "主光轴与光源中心竖直线" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：判断透镜类型", work: ["图甲中透过透镜看到的“实验”二字是正立、放大的，说明该透镜是凸透镜（一面有螺纹的叫菲涅尔透镜，本质仍是凸透镜）。"], why: "凹透镜只能成正立、缩小的虚像，不能起放大作用。" },
    { title: "第（2）问：画三棱镜出射光线", work: ["两条平行光线从左侧垂直射入三棱镜的竖直玻璃面，传播方向不变，直达右侧斜面；在右侧斜面光从玻璃斜射入空气，远离法线，即分别向各自三棱镜较厚的**底边**偏折。", "上方出射光线向下偏折，下方出射光线向上偏折，两束光在中轴线处会聚，直观体现了凸透镜对光的会聚作用。"] },
    { title: "第（3）问：求焦距与调光屏", work: ["表格第 2 次实验中 $u=v=20\\,\\text{cm}$，成倒立、等大的像，由 $2f=20\\,\\text{cm}$ 得焦距 $f=10\\,\\text{cm}$。", "图丙中光源在 23cm 处、透镜在 40cm 处，此时物距 $u=40\\,\\text{cm}-23\\,\\text{cm}=17\\,\\text{cm}$，介于 15cm 和 20cm 之间。", "查表格知：$u=15\\,\\text{cm}$ 时 $v=30\\,\\text{cm}$，$u=20\\,\\text{cm}$ 时 $v=20\\,\\text{cm}$。现在 $15\\,\\text{cm}<u<20\\,\\text{cm}$，所以清晰像距应介于 20cm 和 30cm 之间。", "目前光屏在 70cm 处，像距是 $70\\,\\text{cm}-40\\,\\text{cm}=30\\,\\text{cm}$，偏大了，因此光屏应适当向**左**移动。"] },
    { title: "第（4）问：求盒长 $l$ 范围与屏幕像形", work: ["光源中心到 $45^\\circ$ 平面镜中心的竖直距离为 $\\dfrac{h}{2}$，由平面镜成像对称性知，平面镜所成虚像位于镜面中心右侧 $\\dfrac{h}{2}$ 处（正好在纸盒右壁处）。", "镜面中心到透镜的水平距离为 $l-\\dfrac{h}{2}$，因此虚像到透镜的水平距离（等效物距）$u=\\left(l-\\dfrac{h}{2}\\right)+\\dfrac{h}{2}=l$。", "要在屏幕上成放大的实像，必须满足 $f<u<2f$，即 $10\\,\\text{cm}<l<20\\,\\text{cm}$（此时 $l>10\\,\\text{cm}=h$，平面镜也正好能放进纸盒内）。", "判断像形：按图丁箭头将直立的“F”顺时针放平到方形孔上，顶部横杠朝右、底部朝左，垂直于纸面的伸出方向不变；经 $45^\\circ$ 平面镜反射后，由对称性可知，朝右的顶部离镜面更近、成像在上方，朝左的底部离镜面更远、成像在下方，垂直于纸面的方向仍不变，因此右壁处的虚像相当于将原“F”直立在右壁上；该虚像再经凸透镜在前方屏幕上成**倒立**实像（上下颠倒且左右相反，相当于旋转 $180^\\circ$），所以面向屏幕看到的图像是 **②**。"] }
  ],
  scoring: ["参考分法（共 8 分）：第（1）问 1 分；第（2）问作图 2 分（上下两光线向底边偏折并标箭头）；第（3）问每空 1 分，共 2 分；第（4）问 $l$ 的范围 2 分、像形② 1 分。"],
  pitfalls: ["第（3）问不要直接把 23cm 当物距，物距是光源到透镜的距离（$40\\,\\text{cm}-23\\,\\text{cm}=17\\,\\text{cm}$）。", "第（4）问容易误选 ③（只上下颠倒、没左右相反）。凸透镜成的倒立实像是中心对称倒立，上下颠倒的同时左右也相反。"],
  summary: "光具座读距要用“大刻度减小刻度”；带 $45^\\circ$ 平面镜的投影仪，用对称法画出虚像就能直接算出等效物距。"
},

"23": {
  keys: [
    { q: "没有按压橡皮膜时，U形管两侧液面存在高度差", m: "说明软管内封闭的空气压强与外界大气压不等，需要重新通气安装。", at: [[1, "说明胶管内气压不等于外界大气压，应取下软管使两侧都与大气相通，再重新安装"]] },
    { q: "乙、丙两图都在水中，丙图探头更深且液面高度差更大", src: "题图乙、丙", m: "控制了液体种类（水）和橡皮膜朝向相同，只改变了深度。", at: [[2, "乙、丙两图中烧杯里装的都是水，探头朝向相同，丙图探头浸入水中的深度更深，U 形管两侧液面高度差更大"]] },
    { q: "下面方法不可行的是", m: "注意是找**不能**让高度差对比更明显的方法。", at: [[3, "将 U 形管换成更细的，不能使高度差变大"]] },
    { q: "盐水深度h以及清水与盐水的液面高度差Δh", m: "由图戊可知清水液面比盐水高 $\\Delta h$，所以橡皮膜处清水的深度是 $h+\\Delta h$。", at: [[4, "此时橡皮膜处清水的深度为 $h+\\Delta h$，盐水的深度为 $h$"]] },
    { goal: true, q: "盐水的密度表达式", m: "利用橡皮膜相平时两侧压强相等列等式求解。" }
  ],
  crux: 4,
  end: [4, "$\\rho_{\\text{盐水}}=\\dfrac{h+\\Delta h}{h}\\rho_{\\text{水}}$"],
  answer: "（1）C；（2）①同种液体中，深度越深，压强越大；②上窄下宽；③B；（3）相平；$\\dfrac{h+\\Delta h}{h}\\rho_{\\text{水}}$",
  knowledge: [
    { name: "液体压强的规律与公式", content: "$p=\\rho g h$（$\\rho$ 是液体密度，$h$ 是所求点到自由液面的竖直深度）。液体内部压强只与液体密度和深度有关，与容器或玻璃管的粗细无关。" },
    { name: "转换法与压强平衡测密度", content: "压强计通过 U 形管两侧液面高度差 $\\Delta h_{\\text{管}}$ 反映压强大小（$p=\\rho_{\\text{管}}g\\Delta h_{\\text{管}}$）；图戊通过橡皮膜变平判断两侧压强相等，从而列出 $\\rho_{\\text{盐水}}gh=\\rho_{\\text{水}}g(h+\\Delta h)$。" }
  ],
  idea: "前两问围绕压强计的调试、控制变量法得结论以及 $p=\\rho gh$ 的理解展开；第（3）问看清图戊里清水和盐水在橡皮膜处的深度，由压强相等推导出盐水密度。",
  figures: [{
    svg: figQ23,
    caption: "图戊中橡皮膜相平时，下方清水深度为 $h+\\Delta h$，上方盐水深度为 $h$，两侧压强相等",
    legend: [
      { color: RED, style: "solid", label: "相平的橡皮膜、盐水深度 $h$ 及盐水向下的压强 $p_{\\text{盐水}}$" },
      { color: BLUE, style: "solid", label: "液面高度差 $\\Delta h$ 及清水向上的压强 $p_{\\text{水}}$" },
      { color: GRAY, style: "dashed", label: "标注液面高度差的水平辅助线" },
      { color: "#dbeafe", style: "fill", label: "外部大容器内的清水" }
    ]
  }],
  steps: [
    { title: "第（1）问：调平 U 形管液面", work: ["未按压橡皮膜时液面已有高度差，说明胶管内气压不等于外界大气压，应取下软管使两侧都与大气相通，再重新安装，选 **C**。"], why: "加水、倒水或按压橡皮膜都不能消除管内封闭气压与外界大气压的差值。" },
    { title: "第（2）问 ①②：得结论与应用", work: ["乙、丙两图中烧杯里装的都是水，探头朝向相同，丙图探头浸入水中的深度更深，U 形管两侧液面高度差更大，得出结论：同种液体中，深度越深，压强越大。", "水库越深处水的压强越大，大坝底部要承受更大的水压，因此拦河大坝应设计成**上窄下宽**。"] },
    { title: "第（2）问 ③：判断不可行的方法", work: ["U 形管两侧液面高度差由 $\\Delta h_{\\text{管}}=\\dfrac{p}{\\rho_{\\text{管}}g}$ 决定。", "A 换密度差更大的液体，压强差变大，高度差对比更明显（可行）；C 把 U 形管里的水换成密度更小的酒精，$\\rho_{\\text{管}}$ 变小，同一压强对应的 $\\Delta h_{\\text{管}}$ 变大（可行）。", "液体压强与管子粗细无关，将 U 形管换成更细的，不能使高度差变大，故不可行的是 **B**。"] },
    { title: "第（3）问：推导盐水密度表达式", work: ["向外容器加清水，直到橡皮膜**相平**（不再向下突出），说明橡皮膜上下两侧受到的液体压强相等，即 $p_{\\text{盐水}}=p_{\\text{水}}$。", "看图戊：此时橡皮膜处清水的深度为 $h+\\Delta h$，盐水的深度为 $h$。", "代入 $p=\\rho gh$ 得 $\\rho_{\\text{盐水}}gh=\\rho_{\\text{水}}g(h+\\Delta h)$，两边消去 $g$ 和 $h$，解得：", "$\\rho_{\\text{盐水}}=\\dfrac{h+\\Delta h}{h}\\rho_{\\text{水}}$"], why: "盐水密度比清水大，产生相同压强时盐水柱更矮，所以清水液面比盐水液面高出 $\\Delta h$。" }
  ],
  scoring: ["参考分法（共 7 分）：第（1）问 1 分；第（2）问 ① 2 分（漏写“同种液体中”扣 1 分）、② 1 分、③ 1 分；第（3）问每空 1 分，共 2 分。"],
  pitfalls: ["第（2）问 ① 写结论一定要带前提“同种液体中”，漏掉前提会被扣分。", "第（3）问别把清水深度写成 $\\Delta h$：图戊中 $\\Delta h$ 只是两液面的高度差，清水到橡皮膜的深度是 $h+\\Delta h$。"],
  summary: "液体压强实验用控制变量法得结论，橡皮膜相平测密度就列两侧 $\\rho gh$ 相等的方程。"
},

"24": {
  keys: [
    { q: "电压表示数很大，但电流表几乎无示数", m: "在串联电路中，电压表所测部分（人体）电阻极大或断路时，就会出现这种现象。", at: [[1, "电流表和滑动变阻器串联，电压表并联在人体两端"]] },
    { q: "用一根导线连接在电压表两端", m: "相当于把人体短路，只剩电源、开关、电流表和滑动变阻器构成回路。", at: [[1, "说明滑动变阻器完好、没有断路"]] },
    { q: "将滑动变阻器更换为0~9999Ω的变阻箱", m: "换上几千欧的大电阻后电压表示数随变阻箱阻值明显变化，说明电路里有电流，人体并没有断路。", at: [[2, "说明电路是通路、人体处并没有断路"]] },
    { q: "以一节新干电池为电源", m: "一节新干电池的电压是 $1.5\\,\\text{V}$。", at: [[5, "一节新干电池的电压 $U=1.5\\,\\text{V}$"]] },
    { q: "灵敏电流计 0～100μA 分 10 格，指针指在第 4 格", src: "题图（d）", m: "分度值为 $10\\,\\mu\\text{A}$，示数为 $40\\,\\mu\\text{A}=0.00004\\,\\text{A}$。", at: [[4, "指针指在 0 刻度右侧第 4 小格，读数为 $40\\,\\mu\\text{A}$"], [5, "$I=40\\,\\mu\\text{A}=40\\times10^{-6}\\,\\text{A}=0.00004\\,\\text{A}$"]] },
    { goal: true, q: "补齐第一组数据", m: "先换算电流单位为 $\\text{A}$，再用 $R=\\dfrac{U}{I}$ 算人体电阻。" }
  ],
  crux: 2,
  end: [5, "$R=\\dfrac{U}{I}=\\dfrac{1.5\\,\\text{V}}{0.00004\\,\\text{A}}=37500\\,\\Omega$"],
  answer: "（1）①；③；（2）电压过大导致通过人体的电流过大，对人体有危险；（3）40；（4）1.5；0.00004；37500；电压越高，通过人体的电流越大，且人体的电阻不是一个定值",
  knowledge: [
    { name: "串联分压与电路故障排查", content: "串联电路中电阻越大的用电器分得的电压越大。当与电压表并联的部分电阻极大时，小阻值滑动变阻器几乎分不到电压；换用同数量级的大变阻箱后，若电压表示数随变阻箱明显变化，就证明电路是通路而非断路。" },
    { name: "安全电压与微安换算", content: "对人体的安全电压不高于 $36\\,\\text{V}$。电流单位换算：$1\\,\\text{A}=10^3\\,\\text{mA}=10^6\\,\\mu\\text{A}$，即 $1\\,\\mu\\text{A}=10^{-6}\\,\\text{A}$。" }
  ],
  idea: "前两步按故障排查逻辑逐一排除猜想，第（2）问从人体安全电压角度驳回加高压的方案，后两问读清微安表刻度、换算成安培后用 $R=\\dfrac{U}{I}$ 计算并总结规律。",
  steps: [
    { title: "第（1）问步骤一：排除猜想 ①", work: ["图（a）中人体、电流表和滑动变阻器串联，电压表并联在人体两端。", "用导线接在电压表两端把人体短路后，电压表示数突然变小、电流表示数明显增大，且移动滑片电流表有明显变化，说明滑动变阻器完好、没有断路，可以排除猜想 **①**。"] },
    { title: "第（1）问步骤二：排除猜想 ③", work: ["如果人体处断路（猜想③），无论串联的变阻箱阻值多大，电路中都没有电流，电压表测电源电压，示数不会变。", "现在调节变阻箱在 $1000\\sim9000\\,\\Omega$ 变化时，电压表示数明显变化，说明电路是通路、人体处并没有断路，可以排除猜想 **③**（证实了猜想②：人体电阻高达几万欧，原 $50\\,\\Omega$ 滑动变阻器太小，分压微乎其微）。"] },
    { title: "第（2）问：不同意换更大电源电压的理由", work: ["人体串联在电路中，对人体的安全电压不高于 $36\\,\\text{V}$。如果盲目换用电压过大的电源，会使通过人体的电流过大，对人体造成触电危险。"] },
    { title: "第（3）问：灵敏电流计读数", work: ["观察图（d）表盘：0 到 100 之间分成 10 小格（中间稍长刻度为 50），每小格代表 $10\\,\\mu\\text{A}$。", "指针指在 0 刻度右侧第 4 小格，读数为 $40\\,\\mu\\text{A}$。"] },
    { title: "第（4）问：补齐数据并总结规律", work: ["一节新干电池的电压 $U=1.5\\,\\text{V}$。", "单位换算：$I=40\\,\\mu\\text{A}=40\\times10^{-6}\\,\\text{A}=0.00004\\,\\text{A}$。", "$R=\\dfrac{U}{I}=\\dfrac{1.5\\,\\text{V}}{0.00004\\,\\text{A}}=37500\\,\\Omega$", "横向对比三组数据（电压从 $1.5\\,\\text{V}$ 升到 $3\\,\\text{V}$、$4.5\\,\\text{V}$，电流从 $0.00004\\,\\text{A}$ 增到 $0.00012\\,\\text{A}$、$0.00022\\,\\text{A}$，电阻从 $37500\\,\\Omega$ 降到 $25000\\,\\Omega$、$20455\\,\\Omega$），可以看出：电压越高，通过人体的电流越大，且人体的电阻不是一个定值（随电压升高而减小）。"] }
  ],
  check: "验算表格第 2、3 组：$R_2=\\dfrac{3\\,\\text{V}}{0.00012\\,\\text{A}}=25000\\,\\Omega$，$R_3=\\dfrac{4.5\\,\\text{V}}{0.00022\\,\\text{A}}\\approx20455\\,\\Omega$，与表格完全一致；第 1 组 $37500\\,\\Omega\\times0.00004\\,\\text{A}=1.5\\,\\text{V}$，计算无误。",
  scoring: ["参考分法（共 9 分）：第（1）问每空 1 分，共 2 分；第（2）问 1 分；第（3）问 1 分；第（4）问表格 3 空各 1 分，结论 2 分（答出电流变化与电阻非定值各 1 分）。"],
  pitfalls: ["微安换算成安培时小数点容易数错：$1\\,\\mu\\text{A}=10^{-6}\\,\\text{A}$，所以 $40\\,\\mu\\text{A}=0.00004\\,\\text{A}$（小数点后有 4 个零，再写 4）。", "表格第 1 行电压一栏题目没直接给数字，要从第（3）问“以一节新干电池为电源”推出 $1.5\\,\\text{V}$。"],
  summary: "伏安法测超大电阻时，普通小阻值滑变调不动不是断路，换高灵敏度微安表和对应量级变阻箱才能准确测量；注意 $1\\,\\mu\\text{A}=10^{-6}\\,\\text{A}$。"
},

"25": {
  keys: [
    { q: "潜水钟总体积为2m³", m: "浸没在水中时，潜水钟自身排开水的体积 $V_{\\text{排}}=2\\,\\text{m}^3$。", at: [[1, "$F_{\\text{浮}}=\\rho_{\\text{水}}gV_{\\text{排}}=1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}\\times2\\,\\text{m}^3=2\\times10^4\\,\\text{N}$"]] },
    { q: "未与水底紧密接触", m: "潜水钟下表面有水进入，仍正常受到水向上的浮力。", at: [[1, "潜水钟完全浸没且未与水底紧密接触，正常受浮力，$V_{\\text{排}}=V_{\\text{钟}}=2\\,\\text{m}^3$"]] },
    { q: "外界液体压强为1×10⁵ Pa", m: "代入液体压强公式 $p=\\rho_{\\text{水}}gh$ 可直接求水深 $h$。", at: [[2, "$h=\\dfrac{p}{\\rho_{\\text{水}}g}=\\dfrac{1\\times10^5\\,\\text{Pa}}{1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}}=10\\,\\text{m}$"]] },
    { q: "到达水底打捞物体后会扔掉配重并将气囊充满空气", m: "提升时**不再计算两个配重的质量**，但要加上两个充满空气的气囊排开水的体积。", at: [[3, "配重已经扔掉，不计入总质量"]] },
    { q: "潜水钟与工作人员总质量200kg，打捞物质量5000kg", m: "提升时的总质量为 $5200\\,\\text{kg}$，且由图乙知打捞物装在潜水钟内部，不额外增加排开水的体积。", at: [[3, "$m_{\\text{总}}=200\\,\\text{kg}+5000\\,\\text{kg}=5200\\,\\text{kg}$"]] },
    { q: "每个气囊充满空气后体积均变为1m³", m: "两个气囊共增加 $2\\,\\text{m}^3$ 排开水的体积，总排开体积变为 $4\\,\\text{m}^3$。", at: [[4, "$V_{\\text{排总}}=2\\,\\text{m}^3+2\\times1\\,\\text{m}^3=4\\,\\text{m}^3$"]] },
    { goal: true, q: "打捞船需要施加多大的拉力", m: "匀速提升时受力平衡，用 $F_{\\text{拉}}=G_{\\text{总}}-F_{\\text{浮总}}$ 求解。" }
  ],
  crux: 3,
  end: [5, "$F_{\\text{拉}}=G_{\\text{总}}-F_{\\text{浮总}}=5.2\\times10^4\\,\\text{N}-4\\times10^4\\,\\text{N}=1.2\\times10^4\\,\\text{N}$"],
  answer: "（1）$2\\times10^4\\,\\text{N}$；（2）$10\\,\\text{m}$；（3）$1.2\\times10^4\\,\\text{N}$",
  knowledge: [
    { name: "阿基米德原理与液体压强", content: "浮力 $F_{\\text{浮}}=\\rho_{\\text{液}}gV_{\\text{排}}$；液体压强 $p=\\rho_{\\text{液}}gh$，求深度变形为 $h=\\dfrac{p}{\\rho_{\\text{液}}g}$。" },
    { name: "水中匀速提升的受力平衡", content: "不计水的阻力，匀速竖直提升物体时，向上的拉力与浮力之和等于向下的总重力，即 $F_{\\text{拉}}+F_{\\text{浮总}}=G_{\\text{总}}$，所以 $F_{\\text{拉}}=G_{\\text{总}}-F_{\\text{浮总}}$。" }
  ],
  idea: "前两问直接用浮力公式和液体压强公式求解；第（3）问关键是看清两个细节：配重已经扔掉不要算进重力，打捞物放在潜水钟内部、提升时的总排开体积等于潜水钟加两个充气气囊的体积。",
  figures: [{
    svg: figQ25,
    caption: "打捞后匀速提升时的受力分析：已扔配重，向上拉力 $F_{\\text{拉}}$ 与总浮力 $F_{\\text{浮总}}$ 平衡向下的总重力 $G_{\\text{总}}$",
    legend: [
      { color: RED, style: "solid", label: "总重力 $G_{\\text{总}}=5.2\\times10^4\\,\\text{N}$（潜水钟、人与打捞物，不含配重）" },
      { color: BLUE, style: "solid", label: "总浮力 $F_{\\text{浮总}}=4\\times10^4\\,\\text{N}$（潜水钟 $2\\,\\text{m}^3$ 加两气囊 $2\\,\\text{m}^3$）" },
      { color: GREEN, style: "solid", label: "打捞船向上的拉力 $F_{\\text{拉}}=1.2\\times10^4\\,\\text{N}$" },
      { color: "#dbeafe", style: "fill", label: "水面以下区域" }
    ]
  }],
  steps: [
    { title: "第（1）问：求打捞前潜水钟的浮力", work: ["打捞前气囊未充气、不计配重体积，潜水钟完全浸没且未与水底紧密接触，正常受浮力，$V_{\\text{排}}=V_{\\text{钟}}=2\\,\\text{m}^3$。", "$F_{\\text{浮}}=\\rho_{\\text{水}}gV_{\\text{排}}=1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}\\times2\\,\\text{m}^3=2\\times10^4\\,\\text{N}$"] },
    { title: "第（2）问：求潜水钟所处水的深度", work: ["由液体压强公式 $p=\\rho_{\\text{水}}gh$ 变形得：", "$h=\\dfrac{p}{\\rho_{\\text{水}}g}=\\dfrac{1\\times10^5\\,\\text{Pa}}{1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}}=10\\,\\text{m}$"] },
    { title: "第（3）问第 1 步：求提升时的总重力", work: ["打捞物体后配重已经扔掉，不计入总质量；又不计气囊及内部空气质量，提升对象的总质量为：", "$m_{\\text{总}}=200\\,\\text{kg}+5000\\,\\text{kg}=5200\\,\\text{kg}$", "$G_{\\text{总}}=m_{\\text{总}}g=5200\\,\\text{kg}\\times10\\,\\text{N/kg}=5.2\\times10^4\\,\\text{N}$"], why: "题干里“配重每个 1000kg”是多余干扰信息，因为打捞后已经把配重扔在水底了。" },
    { title: "第（3）问第 2 步：求充气后的总浮力", work: ["由图乙可见打捞物装在潜水钟内部，整体排开水的体积等于潜水钟总体积加上两个充满空气的气囊体积：", "$V_{\\text{排总}}=2\\,\\text{m}^3+2\\times1\\,\\text{m}^3=4\\,\\text{m}^3$", "$F_{\\text{浮总}}=\\rho_{\\text{水}}gV_{\\text{排总}}=1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}\\times4\\,\\text{m}^3=4\\times10^4\\,\\text{N}$"] },
    { title: "第（3）问第 3 步：求打捞船施加的拉力", work: ["水下匀速提升且不计水的阻力，竖直方向受力平衡（$F_{\\text{拉}}+F_{\\text{浮总}}=G_{\\text{总}}$）：", "$F_{\\text{拉}}=G_{\\text{总}}-F_{\\text{浮总}}=5.2\\times10^4\\,\\text{N}-4\\times10^4\\,\\text{N}=1.2\\times10^4\\,\\text{N}$", "答：（1）浮力为 $2\\times10^4\\,\\text{N}$；（2）水深为 $10\\,\\text{m}$；（3）拉力为 $1.2\\times10^4\\,\\text{N}$。"] }
  ],
  check: "验算第（3）问：向下总重力 $5.2\\times10^4\\,\\text{N}$，向上总浮力 $4\\times10^4\\,\\text{N}$ 加上拉力 $1.2\\times10^4\\,\\text{N}$ 等于 $5.2\\times10^4\\,\\text{N}$，竖直方向正好平衡；第（2）问每 $10\\,\\text{m}$ 水柱产生的压强正好约 $1\\times10^5\\,\\text{Pa}$，符合常识。",
  scoring: ["参考分法（共 9 分）：第（1）问公式 1 分、代入与结果 1 分，共 2 分；第（2）问公式 1 分、代入与结果 1 分，共 2 分；第（3）问求总重力 2 分、求总浮力 2 分、受力平衡求拉力 1 分，共 5 分。"],
  pitfalls: ["把“配重每个 1000kg”加进提升总质量里，忽略了题干的“扔掉配重”。", "气囊有**两个**，每个 $1\\,\\text{m}^3$，总气囊体积是 $2\\,\\text{m}^3$，不要漏乘 2。"],
  summary: "打捞提升题先画受力图找平衡，再逐字核对哪些重物已扔掉、有几个气囊充气，避免漏乘或误加。"
},

"26": {
  keys: [
    { q: "旋钮接 2 时只有 R₁ 接入；接 1 时 R₁ 与 R₂ 串联", src: "题图乙", m: "电压 $220\\,\\text{V}$ 一定，由 $P=\\dfrac{U^2}{R}$ 知电阻小的挡位功率大：接 2 是高温挡，接 1 是低温挡。", at: [[1, "旋钮接 2 时，只有 $R_1$ 接入电路，总电阻最小，由 $P=\\dfrac{U^2}{R}$ 知功率最大，为高温挡"], [2, "旋钮接 1 时，$R_1$ 与 $R_2$ 串联接入电路，总电阻最大，为低温挡"]] },
    { q: "额定电压 220V，高温挡额定功率 1000W", src: "题干表格", m: "用 $R_1=\\dfrac{U^2}{P_{\\text{高}}}$ 可直接求出 $R_1$ 的阻值。", at: [[1, "$R_1=\\dfrac{U^2}{P_{\\text{高}}}=\\dfrac{(220\\,\\text{V})^2}{1000\\,\\text{W}}=48.4\\,\\Omega$"]] },
    { q: "R₂=72.6Ω", m: "低温挡串联总电阻 $R_{\\text{总}}=R_1+R_2$。", at: [[2, "$R_{\\text{总}}=R_1+R_2=48.4\\,\\Omega+72.6\\,\\Omega=121\\,\\Omega$"]] },
    { q: "电陶炉的加热效率为80%", m: "汤料吸收的热量占电陶炉消耗电能的 $80\\%$，即 $Q_{\\text{吸}}=\\eta W$。", at: [[3, "$Q_{\\text{吸}}=\\eta W=80\\%\\times4.2\\times10^5\\,\\text{J}=3.36\\times10^5\\,\\text{J}$"]] },
    { q: "装有5kg、20℃的汤料，高温挡正常工作420s", m: "先用 $W=P_{\\text{高}}t$ 求电能，再用 $Q_{\\text{吸}}=cm\\Delta t$ 求升高的温度 $\\Delta t$。", at: [[3, "$W=P_{\\text{高}}t=1000\\,\\text{W}\\times420\\,\\text{s}=4.2\\times10^5\\,\\text{J}$"], [4, "此时末温为 $20\\,^\\circ\\text{C}+16\\,^\\circ\\text{C}=36\\,^\\circ\\text{C}$"]] },
    { goal: true, q: "可以使食材温度升高多少℃", m: "求的是升高的温度 $\\Delta t$，不是最后的末温。" }
  ],
  crux: 1,
  end: [4, "$\\Delta t=\\dfrac{Q_{\\text{吸}}}{cm}=\\dfrac{3.36\\times10^5\\,\\text{J}}{4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times5\\,\\text{kg}}=16\\,^\\circ\\text{C}$"],
  answer: "（1）$48.4\\,\\Omega$；（2）$400\\,\\text{W}$；（3）$16\\,^\\circ\\text{C}$",
  knowledge: [
    { name: "多挡位电热器电路判断", content: "电源电压 $U$ 一定时，由 $P=\\dfrac{U^2}{R}$ 可知：接入电路的总电阻越小，电功率越大（高温挡）；总电阻越大，电功率越小（低温挡）。" },
    { name: "电热效率与吸热公式", content: "消耗电能 $W=Pt$；加热效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{W}$，故 $Q_{\\text{吸}}=\\eta W$；物体吸热升温 $Q_{\\text{吸}}=cm\\Delta t$，其中 $\\Delta t$ 是升高的温度。" }
  ],
  idea: "先根据图乙旋钮的三个位置分清停止、低温挡和高温挡分别对应哪个电路，再按“先求 $R_1$ → 再求串联低温功率 → 最后用效率连起电功和热量”三步求解。",
  figures: [{
    svg: figQ26,
    caption: "电陶炉两工作挡位的等效电路对比：接 2 时仅 $R_1$ 工作（高温挡），接 1 时 $R_1$ 与 $R_2$ 串联（低温挡）",
    legend: [
      { color: RED, style: "solid", label: "高温挡（接 2）：仅 $R_1$ 接入，总电阻小、功率大" },
      { color: BLUE, style: "solid", label: "低温挡（接 1）：$R_1$ 与 $R_2$ 串联，总电阻大、功率小" },
      { color: GRAY, style: "dashed", label: "高温挡时未接入电路的 $R_2$ 支路" }
    ]
  }],
  steps: [
    { title: "第（1）问：判挡位并求 $R_1$ 阻值", work: ["观察图乙：旋钮接 0 时电路断开（停止工作）；旋钮接 2 时，只有 $R_1$ 接入电路，总电阻最小，由 $P=\\dfrac{U^2}{R}$ 知功率最大，为高温挡。", "由 $P=\\dfrac{U^2}{R}$ 变形得：", "$R_1=\\dfrac{U^2}{P_{\\text{高}}}=\\dfrac{(220\\,\\text{V})^2}{1000\\,\\text{W}}=48.4\\,\\Omega$"], why: "图乙下方接地符号是金属外壳的保护接地线，不属于加热电路。" },
    { title: "第（2）问：求低温挡额定功率", work: ["旋钮接 1 时，$R_1$ 与 $R_2$ 串联接入电路，总电阻最大，为低温挡。", "$R_{\\text{总}}=R_1+R_2=48.4\\,\\Omega+72.6\\,\\Omega=121\\,\\Omega$", "$P_{\\text{低}}=\\dfrac{U^2}{R_{\\text{总}}}=\\dfrac{(220\\,\\text{V})^2}{121\\,\\Omega}=400\\,\\text{W}$"] },
    { title: "第（3）问第 1 步：求消耗电能与汤料吸热", work: ["高温挡正常工作时实际功率等于额定功率 $1000\\,\\text{W}$，工作 $420\\,\\text{s}$ 消耗的电能为：", "$W=P_{\\text{高}}t=1000\\,\\text{W}\\times420\\,\\text{s}=4.2\\times10^5\\,\\text{J}$", "汤料吸收的热量为：", "$Q_{\\text{吸}}=\\eta W=80\\%\\times4.2\\times10^5\\,\\text{J}=3.36\\times10^5\\,\\text{J}$"] },
    { title: "第（3）问第 2 步：求食材升高的温度", work: ["由 $Q_{\\text{吸}}=cm\\Delta t$ 变形得：", "$\\Delta t=\\dfrac{Q_{\\text{吸}}}{cm}=\\dfrac{3.36\\times10^5\\,\\text{J}}{4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times5\\,\\text{kg}}=16\\,^\\circ\\text{C}$", "此时末温为 $20\\,^\\circ\\text{C}+16\\,^\\circ\\text{C}=36\\,^\\circ\\text{C}$，远低于沸点，合理。", "答：（1）$R_1$ 的阻值为 $48.4\\,\\Omega$；（2）低温挡额定功率为 $400\\,\\text{W}$；（3）温度升高 $16\\,^\\circ\\text{C}$。"] }
  ],
  check: "验算第（2）问：低温挡电流 $I=\\dfrac{220\\,\\text{V}}{121\\,\\Omega}=\\dfrac{20}{11}\\,\\text{A}$，$P_{\\text{低}}=UI=220\\,\\text{V}\\times\\dfrac{20}{11}\\,\\text{A}=400\\,\\text{W}$；验算第（3）问：$Q_{\\text{吸}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times5\\,\\text{kg}\\times16\\,^\\circ\\text{C}=3.36\\times10^5\\,\\text{J}$，除以 $4.2\\times10^5\\,\\text{J}$ 正好等于 $80\\%$。",
  scoring: ["参考分法（共 9 分）：第（1）问判断挡位与公式 1 分、代入与结果 1 分，共 2 分；第（2）问求总电阻 1 分、公式与结果 2 分，共 3 分；第（3）问求电能 $W$ 得 1 分、求 $Q_{\\text{吸}}$ 得 1 分、求 $\\Delta t$ 公式与结果 2 分，共 4 分。"],
  pitfalls: ["第（3）问问的是“温度**升高**多少℃”，答案是 $16\\,^\\circ\\text{C}$，不要答成末温 $36\\,^\\circ\\text{C}$。"],
  summary: "多挡电热器先画各挡等效电路，按“电阻小对应高温挡、电阻大对应低温挡”求解；电热综合题用 $Q_{\\text{吸}}=\\eta Pt$ 衔接电与热。"
},

"27": {
  keys: [
    { q: "只有入射光的频率高于一定值时，才能激发电子逸出物质表面", m: "黄光已能触发外光电效应，说明频率比黄光更高的光也一定能触发。", at: [[1, "被光激发产生的电子逸出物质表面的现象"], [3, "黄光能产生外光电效应，只要入射光的频率高于黄光，就一定能产生外光电效应"]] },
    { q: "可见光频率按红、橙、黄、绿、青（蓝）、靛、紫依次升高", src: "题图乙", m: "红光、橙光频率低于黄光，绿、蓝、靛、紫光频率高于黄光。", at: [[3, "图乙可见光谱从左到右频率依次升高，排在黄光右侧的绿、青（蓝）、靛、紫光频率都比黄光高"]] },
    { q: "量程为300mA的灵敏电流表", m: "电路允许的最大电流 $I_{\\max}=300\\,\\text{mA}=0.3\\,\\text{A}$。", at: [[4, "$I_{\\max}=300\\,\\text{mA}=0.3\\,\\text{A}$"]] },
    { q: "电源电压恒为4.5V，蜂鸣器（视为定值电阻）的阻值为10Ω", m: "光敏电阻与蜂鸣器串联，由最大电流可先求最小总电阻，再减 $10\\,\\Omega$ 得光敏电阻最小阻值。", at: [[4, "$R_{\\text{总}\\min}=\\dfrac{U}{I_{\\max}}=\\dfrac{4.5\\,\\text{V}}{0.3\\,\\text{A}}=15\\,\\Omega$"]] },
    { q: "表格各组均有 E×R = 1800 lx·Ω", src: "题干表格", m: "光照强度 $E$ 与光敏电阻 $R$ 成反比，知道 $R$ 就能直接算 $E$。", at: [[4, "$E\\cdot R=1800\\,\\text{lx}\\cdot\\Omega$"]] },
    { goal: true, q: "能够测量的最大光照强度", m: "光越强、$R$ 越小、电流越大，电流达满偏 $0.3\\,\\text{A}$ 时对应最大光照强度。" }
  ],
  crux: 4,
  end: [4, "$E_{\\max}=\\dfrac{1800\\,\\text{lx}\\cdot\\Omega}{5\\,\\Omega}=360\\,\\text{lx}$"],
  answer: "（1）电子；（2）内；（3）C；（4）360；（5）B",
  knowledge: [
    { name: "信息阅读题的定位法", content: "科普阅读题的新概念（如外光电效应、内光电效应、光伏效应）都在短文原话里直接给出，逐句对照定位即可准确作答。" },
    { name: "串联光敏电阻电路与欧姆定律", content: "串联电路中 $I=\\dfrac{U}{R_{\\text{定}}+R}$。当光敏电阻 $R$ 随光照增强而减小时，电流 $I$ 增大；由于存在定值电阻 $R_{\\text{定}}$，电流增大得越来越慢，且无光照时 $R$ 为有限大阻值，电流不为零。" }
  ],
  idea: "前两问直接回短文找原句；第（3）问按图乙频率从低到高排序筛选；第（4）问从表格找出 $E\\cdot R=1800\\,\\text{lx}\\cdot\\Omega$ 的规律，再由满偏电流反推最大光照强度；第（5）问结合“光照强电流大、有定值电阻增速变缓、无光时仍有微小电流”选图。",
  figures: [{
    svg: figQ27,
    caption: "左：图丙光敏电阻与蜂鸣器串联电路；右：电流 $I$ 随光照强度 $E$ 增大且增速变缓，起点在正纵轴（对应图 B）",
    legend: [
      { color: RED, style: "solid", label: "电路电流方向及最大测量点（$360\\,\\text{lx}$，$300\\,\\text{mA}$）" },
      { color: BLUE, style: "solid", label: "$I$-$E$ 变化曲线（对应图 B）" },
      { color: GRAY, style: "dashed", label: "电流趋近上限的辅助线" }
    ]
  }],
  steps: [
    { title: "第（1）问：找外光电效应激发的粒子", work: ["短文第 2 段明确写到：“外光电效应是指被光激发产生的电子逸出物质表面的现象”，因此外光电效应会从物质中激发出**电子**逸出表面。"] },
    { title: "第（2）问：判太阳能电池的原理", work: ["短文第 1、2、4 段指出：太阳能电池利用光伏效应（即阻挡层光电效应）直接发电，而光电导效应和阻挡层光电效应统称为**内**光电效应，故填“内”。"] },
    { title: "第（3）问：由频率高低选色光", work: ["短文说明：只有入射光的频率高于一定值时，才能激发电子逸出物质表面。黄光能产生外光电效应，只要入射光的频率高于黄光，就一定能产生外光电效应。", "图乙可见光谱从左到右频率依次升高，排在黄光右侧的绿、青（蓝）、靛、紫光频率都比黄光高；红光、橙光排在黄光左侧，频率比黄光低，不一定能产生外光电效应。", "A 含红光和橙光，B 含红光，D 含橙光，均排除；只有 **C**（蓝光和紫光）频率全部高于黄光。"] },
    { title: "第（4）问：算能够测量的最大光照强度", work: ["分析表格数据：$100\\,\\text{lx}\\times18.0\\,\\Omega=200\\,\\text{lx}\\times9.0\\,\\Omega=300\\,\\text{lx}\\times6.0\\,\\Omega=400\\,\\text{lx}\\times4.5\\,\\Omega=500\\,\\text{lx}\\times3.6\\,\\Omega=600\\,\\text{lx}\\times3.0\\,\\Omega=1800\\,\\text{lx}\\cdot\\Omega$，可知光敏电阻 $R$ 与光照强度 $E$ 成反比，即 $E\\cdot R=1800\\,\\text{lx}\\cdot\\Omega$。", "光照强度 $E$ 越大，$R$ 越小，串联总电阻越小，电流越大。当电流达到灵敏电流表满偏值 $I_{\\max}=300\\,\\text{mA}=0.3\\,\\text{A}$ 时，光照强度最大：", "$R_{\\text{总}\\min}=\\dfrac{U}{I_{\\max}}=\\dfrac{4.5\\,\\text{V}}{0.3\\,\\text{A}}=15\\,\\Omega$", "$R_{\\min}=R_{\\text{总}\\min}-R_{\\text{蜂}}=15\\,\\Omega-10\\,\\Omega=5\\,\\Omega$", "$E_{\\max}=\\dfrac{1800\\,\\text{lx}\\cdot\\Omega}{5\\,\\Omega}=360\\,\\text{lx}$"] },
    { title: "第（5）问：判断 $I$-$E$ 关系图像", work: ["光照强度 $E$ 增大时，光敏电阻 $R$ 减小，总电阻 $R_{\\text{总}}=10\\,\\Omega+R$ 减小，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流 $I$ 随 $E$ 增大而**增大**，先排除下降的 A、C。", "对比 B 和 D：D 图在 $E$ 较小时电流竟然为 0，但电路闭合且光敏电阻在无光时仍有一定阻值（并非断路），无光时电流不会为零；实际无光（$E=0$）时，光敏电阻阻值很大但有限，电路中存在微小电流（起点在纵轴正半轴），随着 $E$ 增大，$R$ 越来越小但仍有 $10\\,\\Omega$ 的蜂鸣器串联在电路中，电流增速变缓并逐渐趋近上限，所以符合 **B**。"] }
  ],
  check: "代入表格验算电流增长趋势：$E=100\\,\\text{lx}$ 时 $I=\\dfrac{4.5\\,\\text{V}}{10\\,\\Omega+18\\,\\Omega}\\approx0.161\\,\\text{A}$；$E=200\\,\\text{lx}$ 时 $I=\\dfrac{4.5\\,\\text{V}}{10\\,\\Omega+9\\,\\Omega}\\approx0.237\\,\\text{A}$（增 $0.076\\,\\text{A}$）；$E=300\\,\\text{lx}$ 时 $I=\\dfrac{4.5\\,\\text{V}}{10\\,\\Omega+6\\,\\Omega}\\approx0.281\\,\\text{A}$（增 $0.044\\,\\text{A}$），确为增速变缓的上升曲线；$E=360\\,\\text{lx}$ 时 $R=5\\,\\Omega$，$I=\\dfrac{4.5\\,\\text{V}}{15\\,\\Omega}=0.3\\,\\text{A}=300\\,\\text{mA}$，结果无误。",
  scoring: ["参考分法（共 10 分）：第（1）问 2 分；第（2）问 2 分；第（3）问 2 分；第（4）问 2 分；第（5）问 2 分。"],
  pitfalls: ["第（4）问容易忘记把 $300\\,\\text{mA}$ 换算成 $0.3\\,\\text{A}$，或忘记减去蜂鸣器的阻值 $10\\,\\Omega$。", "第（5）问容易在 B 和 D 之间犹豫：D 图意味着较弱光照下电流为零，违背闭合回路中半导体电阻有限的事实，正确起点应在正纵轴上（图 B）。"],
  summary: "科普阅读计算题两手抓：文字概念直接回原文找依据，表格数据先试乘积或比值找规律，再代入串联欧姆定律计算。"
}

} };
})();
