/* 2024年1月济南市市中区九年级上学期期末物理真题卷（2023-2024学年） · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", INK = "#1f2937", GRAY = "#64748b", GRID = "#cbd5e1";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const sub = (a, b) => `${a}<tspan font-size="11" dy="4" font-style="normal">${b}</tspan>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${-10 * s},${-4.2 * s} L${-10 * s},${4.2 * s} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.5}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r) => { const d = +(r * 0.707).toFixed(1); return `<circle cx="${cx}" cy="${cy}" r="${r}" ${W}/><path d="M${cx - d},${cy - d} L${cx + d},${cy + d} M${cx + d},${cy - d} L${cx - d},${cy + d}" ${W}/>`; };
const resH = (x, y, w, h, c) => `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" fill="none" stroke="${c || INK}" stroke-width="${c ? 2.2 : 1.8}"/>`;
const resV = (x, y, w, h, c) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c || INK}" stroke-width="${c ? 2.2 : 1.8}"/>`;
const meterC = (cx, cy, r, L, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c || INK}" stroke-width="${c ? 2.4 : 1.8}"/>${tx(cx, cy + 6, L, c || INK, 17, "middle")}`;
const dimH = (x1, x2, y, c) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="1.8"/>${head(x1, y, 180, c, 0.75)}${head(x2, y, 0, c, 0.75)}`;

/* 第 6 题：实物电路整理后的等效电路图 */
const figQ6 = svg(440, 244,
  `<g ${W}>` +
    `<path d="M56,148 V36 H128 M140,36 H244 M282,36 H384 V148"/>` +
    `<path d="M56,92 H135 M165,92 H268 M300,92 H384"/>` +
    `<path d="M56,148 H135 M165,148 H266 M304,148 H384"/>` +
    `<line x1="244" y1="36" x2="282" y2="36"/><line x1="266" y1="148" x2="304" y2="148"/>` +
  `</g>` +
  `<line x1="128" y1="28" x2="128" y2="44" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="140" y1="20" x2="140" y2="52" stroke="${INK}" stroke-width="1.8"/>` +
  `<path d="M56,148 V200 H204 M236,200 H384 V148" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<line x1="202" y1="92" x2="246" y2="92" stroke="${BLUE}" stroke-width="2.4"/>${head(200, 92, 180, BLUE, 0.9)}` +
  lamp(150, 92, 15) + lamp(150, 148, 15) +
  meterC(284, 92, 16, "A", BLUE) + meterC(220, 200, 16, "V", RED) +
  dot(244, 36, 3) + dot(282, 36, 3) + dot(266, 148, 3) + dot(304, 148, 3) +
  dot(56, 92) + dot(384, 92) + dot(56, 148) + dot(384, 148) +
  tx(114, 24, "−", INK, 16, "middle") + tx(153, 24, "+", INK, 16, "middle") +
  tx(263, 24, "S₁", INK, 15, "middle") + tx(150, 70, "L₁", INK, 15, "middle") +
  tx(284, 68, "乙", BLUE, 15, "middle") + tx(150, 126, "L₂", INK, 15, "middle") +
  tx(285, 136, "S₂", INK, 15, "middle") + tx(220, 234, "甲", RED, 15, "middle")
);

/* 第 10 题：四种接法对应的等效电路图 */
const panel10 = (ox, oy, c, title, body) =>
  `<g transform="translate(${ox},${oy})">` +
    `<rect x="0" y="0" width="212" height="120" rx="6" fill="none" stroke="${c === RED ? RED : GRAY}" stroke-width="${c === RED ? 1.8 : 1.1}"${c === RED ? "" : ' stroke-dasharray="5 3"'}/>` +
    tx(106, 18, title, c, 13, "middle") +
    body +
  `</g>`;
const figQ10 = svg(460, 264,
  panel10(12, 8, INK, "A：R₁ 与 R₂ 串联",
    `<g ${W}><path d="M30,44 H56 M104,44 H126 M174,44 H196 V96 H30"/></g>` +
    resH(56, 44, 48, 16) + resH(126, 44, 48, 16) +
    `<circle cx="27" cy="44" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="27" cy="96" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
    tx(27, 74, "220V", INK, 12, "middle") + it(80, 68, sub("R", "1"), INK, 14, "middle") + it(150, 68, sub("R", "2"), INK, 14, "middle")
  ) +
  panel10(236, 8, INK, "B：只有 R₁ 接入",
    `<g ${W}><path d="M30,44 H84 M140,44 H190 V96 H30"/></g>` +
    resH(84, 44, 56, 16) +
    `<circle cx="27" cy="44" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="27" cy="96" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
    tx(27, 74, "220V", INK, 12, "middle") + it(112, 70, sub("R", "1"), INK, 14, "middle")
  ) +
  panel10(12, 136, INK, "C：只有 R₂ 接入",
    `<g ${W}><path d="M30,44 H84 M140,44 H190 V96 H30"/></g>` +
    resH(84, 44, 56, 16) +
    `<circle cx="27" cy="44" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/><circle cx="27" cy="96" r="3.2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
    tx(27, 74, "220V", INK, 12, "middle") + it(112, 70, sub("R", "2"), INK, 14, "middle")
  ) +
  panel10(236, 136, RED, "D：R₁ 与 R₂ 并联（功率最大）",
    `<g stroke="${RED}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="M30,36 H92 M64,36 V74 H92 M144,36 H180 V108 H30 M144,74 H180"/>` +
    `</g>` +
    resH(92, 36, 52, 13, RED) + resH(92, 74, 52, 13, RED) +
    dot(64, 36, 3.2, RED) + dot(180, 74, 3.2, RED) +
    `<circle cx="27" cy="36" r="3.2" fill="#fff" stroke="${RED}" stroke-width="1.8"/><circle cx="27" cy="108" r="3.2" fill="#fff" stroke="${RED}" stroke-width="1.8"/>` +
    tx(27, 76, "220V", RED, 12, "middle") + it(118, 57, sub("R", "1"), RED, 13, "middle") + it(118, 95, sub("R", "2"), RED, 13, "middle")
  )
);

/* 第 15 题：烟雾报警器电路分析与 R-E 图像趋势 */
const figQ15 = svg(460, 238,
  `<g ${W}>` +
    `<path d="M40,62 V32 H204 V72 M204,84 V108 M204,140 V172 H184 M138,172 H94 M66,172 H40 V106"/>` +
    `<line x1="204" y1="108" x2="204" y2="140"/>` +
  `</g>` +
  `<line x1="188" y1="72" x2="220" y2="72" stroke="${INK}" stroke-width="1.8"/>` +
  `<line x1="195" y1="84" x2="213" y2="84" stroke="${INK}" stroke-width="4.2"/>` +
  resV(40, 62, 16, 44, RED) + resH(138, 172, 46, 16) +
  `<path d="M116,32 V86 M116,118 V172" fill="none" stroke="${RED}" stroke-width="2.4"/>` +
  meterC(116, 102, 16, "V", RED) + meterC(80, 172, 14, "A", BLUE) +
  dot(116, 32, 3.4, RED) + dot(116, 172, 3.4, RED) + dot(204, 108, 2.8) + dot(204, 140, 2.8) +
  it(18, 90, "R", RED, 16, "middle") + it(161, 198, sub("R", "0"), INK, 15, "middle") +
  tx(220, 130, "S", INK, 15) + tx(120, 226, "甲：R 与 R₀ 串联", INK, 13, "middle") +
  /* 右侧 R-E 图像 */
  `<g ${W}><path d="M276,176 V28 M276,176 H440"/><path d="M282,46 Q304,136 428,156" stroke-width="2.2"/></g>` +
  head(276, 22, -90, INK, 0.9) + head(446, 176, 0, INK, 0.9) +
  `<g fill="none" stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="4 3">` +
    `<path d="M276,144 H386 V176 M276,94 H316 V176"/>` +
  `</g>` +
  dot(386, 144, 4.2, BLUE) + dot(316, 94, 4.2, RED) +
  `<line x1="382" y1="168" x2="326" y2="168" stroke="${BLUE}" stroke-width="2.2"/>${head(320, 168, 180, BLUE, 0.8)}` +
  `<line x1="286" y1="140" x2="286" y2="104" stroke="${RED}" stroke-width="2.2"/>${head(286, 98, -90, RED, 0.8)}` +
  it(286, 32, 'R<tspan font-style="normal">/Ω</tspan>', INK, 14) +
  it(440, 196, 'E<tspan font-style="normal">/cd</tspan>', INK, 14, "end") +
  it(264, 190, "O", INK, 14) +
  tx(354, 196, "E 减小", BLUE, 13, "middle") + tx(336, 86, "R 增大", RED, 13) +
  tx(358, 226, "乙：烟雾使光照减弱", INK, 13, "middle")
);

/* 第 20 题：U 形电磁铁电流绕向与安培定则 */
const coilsR = [0, 1, 2, 3, 4].map((i) => {
  const y = 78 + i * 24;
  return `<path d="M286,${y - 4} L258,${y + 6}" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>` +
    (i === 1 || i === 3 ? head(268, y + 2.4, 160, RED, 0.72) : "");
}).join("");
const coilsL = [0, 1, 2, 3, 4].map((i) => {
  const y = 78 + i * 24;
  return `<path d="M174,${y + 6} L202,${y - 4}" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>` +
    (i === 1 || i === 3 ? head(192, y - 0.4, -20, RED, 0.72) : "");
}).join("");
const figQ20 = svg(430, 276,
  /* U 形铁芯 */
  `<path d="M174,56 V188 A56,56 0 0 0 286,188 V56 H258 V188 A28,28 0 0 1 202,188 V56 Z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>` +
  /* 外部导线与开关电源（与原图一致：下长正、上短负） */
  `<path d="M56,184 V258 H334 V74 H286" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linejoin="round"/>` +
  `<path d="M174,64 H110 V22 H56 V122 M56,154 V172" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linejoin="round"/>` +
  `<line x1="56" y1="122" x2="56" y2="154" stroke="${INK}" stroke-width="2"/>` +
  dot(56, 122, 3) + dot(56, 154, 3) +
  `<line x1="44" y1="172" x2="68" y2="172" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="36" y1="184" x2="76" y2="184" stroke="${INK}" stroke-width="1.8"/>` +
  /* 底部连接桥线与顶部背面连线 */
  `<path d="M258,180 L202,192" fill="none" stroke="${RED}" stroke-width="2.2"/>` +
  `<path d="M202,192 L174,180 M202,74 L174,64" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="4 3"/>` +
  coilsR + coilsL +
  /* 外部导线电流箭头 */
  head(210, 258, 0, RED, 0.85) + head(334, 152, -90, RED, 0.85) + head(80, 22, 180, RED, 0.85) +
  /* 蓝色右手拇指方向指示（不与顶部红线相交） */
  `<line x1="148" y1="180" x2="148" y2="78" stroke="${BLUE}" stroke-width="2.4"/>${head(148, 72, -90, BLUE, 0.95)}` +
  tx(26, 174, "−", INK, 16, "middle") + tx(24, 196, "+", RED, 16, "middle") +
  tx(38, 144, "开关", INK, 13, "end") +
  tx(188, 44, "A（N 极）", BLUE, 15, "middle") + tx(272, 44, "S 极", INK, 15, "middle") +
  tx(138, 96, "左线圈正面", RED, 13, "end") + tx(138, 114, "电流向右", RED, 13, "end") +
  tx(138, 148, "右手拇指", BLUE, 13, "end") + tx(138, 166, "指 N 极", BLUE, 13, "end") +
  tx(346, 136, "右线圈正面", RED, 13) + tx(346, 154, "电流向左", RED, 13)
);

/* 第 21 题：自动售水机电路图 */
const figQ21 = svg(440, 232,
  `<rect x="14" y="10" width="412" height="212" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="6 4"/>` +
  /* 两脚插头电源与主导线 */
  `<rect x="34" y="50" width="18" height="7" fill="${INK}"/><rect x="34" y="78" width="18" height="7" fill="${INK}"/>` +
  `<path d="M52,53.5 H122 M158,53.5 H238 M52,81.5 H80 V192 H238" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
  /* 干路供水电动机 M（蓝） */
  meterC(140, 53.5, 18, "M", BLUE) +
  /* 并联开关 S1 与 S2（红） */
  `<g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M238,53.5 V98 M238,142 V192 M238,53.5 H364 V98 M364,142 V192 H238"/>` +
    `<line x1="238" y1="102" x2="218" y2="136"/><line x1="364" y1="102" x2="344" y2="136"/>` +
  `</g>` +
  `<circle cx="238" cy="100" r="3.5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  `<circle cx="364" cy="100" r="3.5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  `<circle cx="238" cy="142" r="3.5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  `<circle cx="364" cy="142" r="3.5" fill="#fff" stroke="${RED}" stroke-width="2"/>` +
  dot(238, 53.5, 3.8, RED) + dot(238, 192, 3.8, RED) +
  tx(48, 108, "电源", INK, 14, "middle") + tx(140, 30, "供水电动机", BLUE, 13, "middle") +
  tx(204, 122, "S₁", RED, 16, "end") + tx(210, 142, "感应开关", RED, 12, "end") +
  tx(332, 122, "S₂", RED, 16, "end") + tx(338, 142, "投币开关", RED, 12, "end")
);

/* 第 22 题：带开关的三孔插座家庭电路连线 */
const figQ22 = svg(460, 224,
  `<g ${W}>` +
    `<path d="M74,34 H438 M74,60 H438 M74,86 H438"/>` +
    `<rect x="102" y="27" width="32" height="14"/>` +
    `<path d="M414,86 V120 M402,120 H426 M406,126 H422 M410,132 H418"/>` +
    /* 原图已有插座与开关及已有连线 */
    `<path d="M184,86 V154 M162,184 H140 V168 M206,184 H230 V130 H340 V174"/>` +
    `<rect x="162" y="154" width="44" height="44"/>` +
    `<rect x="181" y="160" width="6" height="12"/>` +
    `<path d="M170,180 L175,190 M198,180 L193,190" stroke-width="2.4"/>` +
    `<rect x="330" y="174" width="38" height="28"/><rect x="337" y="182" width="24" height="12"/>` +
    `<path d="M358,174 V160"/>` +
  `</g>` +
  dot(184, 86, 3.2) + dot(414, 86, 3.2) +
  /* 补画的两根红线 */
  `<path d="M140,168 V60 M358,160 V34" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>` +
  dot(140, 60, 4.2, RED) + dot(358, 34, 4.2, RED) +
  tx(66, 39, "火线", INK, 14, "end") + tx(66, 65, "零线", INK, 14, "end") + tx(66, 91, "地线", INK, 14, "end") +
  tx(132, 118, "左孔接零线", RED, 13, "end") + tx(348, 114, "开关接火线", RED, 13, "end") +
  tx(184, 214, "三孔插座", INK, 13, "middle") + tx(349, 216, "开关", INK, 13, "middle")
);

/* 第 24 题：电热杯垫保温与加热两挡等效电路 */
const figQ24 = svg(460, 224,
  /* 左图：保温（只闭合 S1） */
  `<g transform="translate(8,6)">` +
    `<rect x="0" y="0" width="214" height="210" rx="6" fill="none" stroke="${GRAY}" stroke-width="1.1" stroke-dasharray="5 3"/>` +
    tx(107, 20, "保温：只闭合 S₁（仅 R₁）", BLUE, 13, "middle") +
    `<path d="M30,78 V42 H112 V82 M112,130 V168 H30 V116" fill="none" stroke="${BLUE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
    resV(112, 82, 16, 48, BLUE) +
    `<path d="M112,42 H144 M170,42 H194 V168 H174 M134,168 H112" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    `<line x1="144" y1="42" x2="168" y2="30" stroke="${GRAY}" stroke-width="1.6"/>` +
    `<rect x="134" y="160" width="40" height="16" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    `<circle cx="30" cy="80" r="3" fill="#fff" stroke="${BLUE}" stroke-width="1.8"/><circle cx="30" cy="114" r="3" fill="#fff" stroke="${BLUE}" stroke-width="1.8"/>` +
    dot(60, 168, 2.8, BLUE) + dot(88, 168, 2.8, BLUE) +
    head(112, 66, 90, BLUE, 0.8) +
    tx(28, 102, "5V", INK, 13, "middle") + tx(74, 186, "S₁ 闭合", BLUE, 12, "middle") +
    tx(158, 60, "S₂ 断", GRAY, 12, "middle") + it(92, 110, sub("R", "1"), BLUE, 14, "end") +
    it(154, 152, sub("R", "2"), GRAY, 13, "middle") + tx(112, 202, "I₁ = 0.5A", BLUE, 13, "middle") +
  `</g>` +
  /* 右图：加热（S1、S2 均闭合） */
  `<g transform="translate(236,6)">` +
    `<rect x="0" y="0" width="214" height="210" rx="6" fill="none" stroke="${GRAY}" stroke-width="1.1" stroke-dasharray="5 3"/>` +
    tx(107, 20, "加热：S₁、S₂ 均闭合（并联）", INK, 13, "middle") +
    `<path d="M30,78 V42 H104 M104,168 H30 V116" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M104,42 V82 M104,130 V168" fill="none" stroke="${BLUE}" stroke-width="2.2"/>` +
    resV(104, 82, 16, 48, BLUE) +
    `<path d="M104,42 H190 V168 H168 M126,168 H104" fill="none" stroke="${RED}" stroke-width="2.2" stroke-linejoin="round"/>` +
    resH(126, 168, 42, 16, RED) +
    `<circle cx="30" cy="80" r="3" fill="#fff" stroke="${INK}" stroke-width="1.8"/><circle cx="30" cy="114" r="3" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` +
    dot(104, 42, 3.4) + dot(104, 168, 3.4) + dot(56, 168, 2.8) + dot(82, 168, 2.8) + dot(138, 42, 2.8, RED) + dot(166, 42, 2.8, RED) +
    head(104, 66, 90, BLUE, 0.8) + head(190, 108, 90, RED, 0.8) + head(74, 42, 0, INK, 0.8) +
    tx(28, 102, "5V", INK, 13, "middle") + tx(68, 186, "S₁", INK, 12, "middle") +
    tx(152, 58, "S₂ 闭", RED, 12, "middle") +
    tx(88, 100, "R₁=10Ω", BLUE, 12, "end") + tx(88, 118, "I₁=0.5A", BLUE, 12, "end") +
    tx(180, 114, "I₂=1A", RED, 12, "end") + tx(148, 152, "R₂=5Ω", RED, 12, "middle") +
    tx(107, 202, "I = 0.5A + 1A = 1.5A", INK, 13, "middle") +
  `</g>`
);

/* 第 25 题：湿度监测串联电路（电压表示数 9V；电源与原图乙一致：左短负、右长正） */
const figQ25 = svg(440, 224,
  `<g ${W}>` +
    `<path d="M52,86 V36 H154 M166,36 H238 M274,36 H376 V164 H316 M244,164 H164 M102,164 H52 V116"/>` +
    `<line x1="238" y1="36" x2="274" y2="36"/>` +
  `</g>` +
  `<line x1="154" y1="28" x2="154" y2="44" stroke="${INK}" stroke-width="4.2"/>` +
  `<line x1="166" y1="20" x2="166" y2="52" stroke="${INK}" stroke-width="1.8"/>` +
  meterC(52, 101, 15, "A", INK) +
  resH(102, 164, 62, 18, BLUE) + resH(244, 164, 72, 18, RED) +
  `<line x1="258" y1="184" x2="302" y2="144" stroke="${RED}" stroke-width="2"/>${head(306, 140, -42, RED, 0.75)}` +
  /* 电压表并接在 R 两端（红） */
  `<path d="M206,164 V98 H264 M296,98 H376" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>` +
  meterC(280, 98, 16, "V", RED) +
  /* R0 分压标注（蓝） */
  dimH(102, 164, 134, BLUE) +
  dot(238, 36, 3) + dot(274, 36, 3) + dot(206, 164, 3.6, RED) + dot(376, 164, 3.6, RED) +
  tx(160, 16, "U = 12V", INK, 14, "middle") + tx(256, 26, "S", INK, 15, "middle") +
  tx(76, 106, "I = 0.1A", INK, 14) +
  tx(133, 126, "U₀ = 3V", BLUE, 14, "middle") + tx(133, 200, "R₀ = 30Ω", BLUE, 14, "middle") +
  `<text x="280" y="74" font-family="Times New Roman, serif" font-size="14" fill="${RED}" text-anchor="middle"><tspan font-style="italic">U</tspan><tspan font-size="10" dy="3">R</tspan><tspan dy="-3"> = 9V</tspan></text>` +
  tx(280, 200, "R = 90Ω", RED, 14, "middle")
);

/* 第 26(4) 题：水沸腾前后温度与时间关系曲线 */
const q26x = (t) => 66 + t * 30, q26y = (T) => 222 - (T - 90) * 18;
const q26pts = [[0, 90], [1, 92], [2, 94], [3, 96], [4, 97], [5, 98], [6, 98], [7, 98], [8, 98]];
const figQ26 = svg(430, 262,
  `<g stroke="${GRID}" stroke-width="1" stroke-dasharray="4 3">` +
    Array.from({ length: 10 }, (_, i) => `<line x1="${q26x(i + 1)}" y1="${q26y(100)}" x2="${q26x(i + 1)}" y2="222"/>`).join("") +
    Array.from({ length: 10 }, (_, i) => `<line x1="66" y1="${q26y(91 + i)}" x2="${q26x(10)}" y2="${q26y(91 + i)}"/>`).join("") +
  `</g>` +
  `<g ${W}><path d="M66,222 V24 M66,222 H390"/></g>` +
  head(66, 18, -90, INK, 0.9) + head(396, 222, 0, INK, 0.9) +
  /* 蓝色沸点辅助虚线 */
  `<line x1="66" y1="${q26y(98)}" x2="${q26x(5)}" y2="${q26y(98)}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>` +
  /* 红色描点曲线 */
  `<path d="M${q26x(0)},${q26y(90)} L${q26x(3)},${q26y(96)} L${q26x(4)},${q26y(97)} L${q26x(5)},${q26y(98)} L${q26x(8)},${q26y(98)}" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>` +
  q26pts.map(([t, T]) => dot(q26x(t), q26y(T), 4, RED)).join("") +
  [90, 92, 94, 96, 98, 100].map((T) => tx(58, q26y(T) + 4, T, T === 98 ? BLUE : INK, 13, "end")).join("") +
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => tx(q26x(t), 240, t, INK, 13, "middle")).join("") +
  tx(76, 26, "温度/℃", INK, 14) + tx(420, 256, "时间/min", INK, 14, "end") +
  tx(268, 62, "沸点 98℃（不变）", BLUE, 13, "middle").replace("<text ", '<text paint-order="stroke" stroke="#fff" stroke-width="4" ')
);

/* 第 27(1) 题：伏安法测电阻实物连线图（接线柱数字全部在接线柱上方，绝不压线） */
const meterBox = (ox, oy, L, labels) =>
  `<g transform="translate(${ox},${oy})">` +
    `<rect x="0" y="0" width="108" height="82" rx="4" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/>` +
    `<rect x="8" y="6" width="92" height="36" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` +
    `<path d="M22,22 Q54,8 86,22" fill="none" stroke="${INK}" stroke-width="1.3"/>` +
    `<line x1="54" y1="27" x2="42" y2="15" stroke="${INK}" stroke-width="1.3"/>` +
    tx(54, 40, L, INK, 14, "middle") +
    labels.map((lb, i) => {
      const px = 22 + i * 32;
      return tx(px, 56, lb, INK, 12, "middle") + `<circle cx="${px}" cy="70" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
    }).join("") +
  `</g>`;
const figQ27 = svg(460, 326,
  /* 元件底图先画，再画全部导线，绝不出现白底盖断导线 */
  meterBox(42, 12, "V", ["−", "3", "15"]) +
  meterBox(272, 12, "A", ["−", "0.6", "3"]) +
  /* 待测电阻 Rx */
  `<rect x="64" y="156" width="92" height="28" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="88" y="150" width="44" height="14" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
  `<path d="M78,168 V157 H88 M132,157 H142 V168" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
  it(110, 144, sub("R", "x"), INK, 16, "middle") +
  /* 开关 S */
  `<rect x="322" y="156" width="84" height="28" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<line x1="336" y1="168" x2="380" y2="144" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
  tx(364, 138, "S", INK, 15, "middle") +
  /* 滑动变阻器（A 左下、B 右下、滑片 P） */
  `<rect x="34" y="232" width="164" height="6" fill="#d1d5db" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="54" y="250" width="124" height="24" rx="3" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/>` +
  Array.from({ length: 14 }, (_, i) => `<line x1="${62 + i * 8}" y1="251" x2="${62 + i * 8}" y2="273" stroke="#374151" stroke-width="1.2"/>`).join("") +
  `<rect x="104" y="224" width="24" height="18" rx="2" fill="#6b7280" stroke="${INK}" stroke-width="1.5"/>` +
  `<line x1="116" y1="242" x2="116" y2="250" stroke="${INK}" stroke-width="2.2"/>` +
  it(116, 218, "P", INK, 15, "middle") + it(54, 294, "A", INK, 15, "middle") + it(156, 294, "B", INK, 15, "middle") +
  /* 两节干电池（左负右正） */
  `<rect x="282" y="250" width="128" height="28" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>` +
  `<rect x="304" y="246" width="40" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="348" y="246" width="40" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="388" y="252" width="5" height="10" fill="${INK}"/>` +
  tx(292, 240, "−", INK, 16, "middle") + tx(398, 240, "+", INK, 16, "middle") +
  /* 原图已有的五根黑色导线（全部从接线柱下沿出发，零压字） */
  `<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round">` +
    `<path d="M96,82 C126,122 254,122 294,82"/>` +
    `<path d="M326,82 C326,118 428,108 428,144 C428,162 412,168 392,168"/>` +
    `<path d="M336,168 C336,214 426,204 426,242 C426,260 412,264 398,264"/>` +
    `<path d="M292,264 C264,316 196,316 178,262"/>` +
    `<path d="M42,235 C16,214 26,174 78,168"/>` +
  `</g>` +
  /* 补画的两根红色导线 */
  `<g fill="none" stroke="${RED}" stroke-width="2.8" stroke-linecap="round">` +
    `<path d="M64,82 C28,106 32,154 78,168"/>` +
    `<path d="M294,82 C264,148 202,170 142,168"/>` +
  `</g>` +
  /* 全部接线柱实心点盖在导线端点上 */
  [[64, 82], [96, 82], [294, 82], [326, 82], [78, 168], [142, 168], [336, 168], [392, 168], [42, 235], [178, 262], [292, 264], [398, 264]]
    .map(([x, y]) => dot(x, y, 4.2, INK)).join("") +
  tx(24, 128, "①", RED, 18, "middle") + tx(224, 144, "②", RED, 18, "middle")
);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-shizhong-fin-2024"] = { q: {
"1": {
  keys: [
    { q: "半导体材料", m: "导电性能介于导体和绝缘体之间的材料，常见元件有二极管（LED）、三极管和芯片。", at: [["B", "主要用半导体材料制成"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "导体、绝缘体与半导体", content: "容易导电的是导体（如铜、铁、铝）；不容易导电的是绝缘体（如橡胶、塑料、陶瓷）；导电性能介于导体和绝缘体之间的是半导体（如硅、锗，用来制作二极管、LED 灯珠、集成电路）。" }
  ],
  idea: "逐个看四种物品的核心材料分别属于导体、绝缘体还是半导体。",
  options: [
    { key: "A", correct: false, reason: "橡胶手套用橡胶制成，橡胶不容易导电，属于绝缘体，用来防触电。" },
    { key: "B", correct: true, reason: "LED 灯珠就是发光二极管，主要用半导体材料制成，具有单向导电性。" },
    { key: "C", correct: false, reason: "双掷开关的金属闸刀和接线柱是导体，底座和绝缘手柄是绝缘体，不用半导体材料。" },
    { key: "D", correct: false, reason: "导线的铜芯或铝芯是导体，外面的塑料或橡胶皮是绝缘体，不用半导体材料。" }
  ],
  summary: "初中物理中考查半导体，最常出现的例子就是发光二极管（LED 灯珠）和芯片。"
},

"2": {
  keys: [
    { q: "冰的形成", m: "液态的水结成固态的冰，是从液态变成固态。", at: [["C", "液态的水变成固态的冰"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "凝固及其吸放热", content: "物质从液态变成固态的过程叫做凝固，凝固过程要向外放出热量。" }
  ],
  idea: "判断物态变化只看前后两种状态：水是液态，冰是固态，由液态变固态是凝固，再判断吸热还是放热。",
  options: [
    { key: "A", correct: false, reason: "汽化是液态变成气态，且汽化需要吸热；冰的形成是液态变固态，不是汽化。" },
    { key: "B", correct: false, reason: "凝华是气态直接变成固态，且凝华需要放热；冰是水结成的，起点是液态，而且凝华也不是吸热。" },
    { key: "C", correct: true, reason: "冰是由液态的水变成固态的冰形成的，属于凝固现象，凝固过程需要放热。" },
    { key: "D", correct: false, reason: "熔化是固态变成液态，需要吸热，这是冰化水的过程，与结冰方向相反。" }
  ],
  pitfalls: ["“冰封”是水结冰（凝固），“雪飘”中的雪是水蒸气直接变固态（凝华），题干问的是**冰的形成**，不要和雪混在一起。"],
  summary: "物态变化题先圈出起点状态和终点状态，再记住：熔化、汽化、升华吸热，凝固、液化、凝华放热。"
},

"3": {
  keys: [
    { q: "白天的风常常从海面吹向陆地", m: "说明白天陆地上方气温比海面上方高，热空气上升，较冷的海风吹向陆地。", at: [[1, "白天陆地砂石升温更快"]] },
    { q: "在夜晚风却从陆地吹向海面", m: "说明夜晚陆地上方气温比海面上方低，海面上方热空气上升，较冷的陆风吹向海面。", at: [[2, "夜晚陆地砂石降温更快"]] },
    { goal: true, q: "形成这一现象的主要原因", m: "白天升温快、夜晚降温也快，对应比热容小。" }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "比热容的物理意义", content: "比热容表示物质吸热或放热时温度变化的难易程度。水的比热容比砂石大，相同质量的水和砂石吸收或放出相同热量时，水的温度变化小，砂石的温度变化大。" }
  ],
  idea: "白天陆地比海水热，夜晚陆地比海水冷，说明砂石温度变化比海水大，根源在于砂石与海水的比热容不同。",
  steps: [
    { title: "分析白天的海风", work: ["白天太阳照射，海水的比热容大于砂石的比热容，白天陆地砂石升温更快，温度高于海水。"], why: "陆地上方热空气受热膨胀上升，海面上方较冷空气沿近海面流向陆地，形成从海面吹向陆地的风（图左）。" },
    { title: "分析夜晚的陆风", work: ["夜晚砂石和海水一起向外放热，砂石的比热容小，夜晚陆地砂石降温更快，温度低于海水。"], why: "海面上方较热空气上升，陆地上方较冷空气沿近海面流向海面，形成从陆地吹向海面的风（图右）。" }
  ],
  options: [
    { key: "A", correct: false, reason: "选项说陆地砂石的温度“总是”高于海水，实际上夜晚陆地砂石降温快，温度低于海水。" },
    { key: "B", correct: false, reason: "内能与质量、温度、状态等多个因素有关，不能说砂石的内能总是小于海水，砂石与海水的内能大小差异也不是海陆风形成的原因。" },
    { key: "C", correct: true, reason: "陆地砂石的比热容小于海水的比热容，所以砂石白天升温快、夜晚降温也快，造成海陆温差交替变化，形成海陆风。" },
    { key: "D", correct: false, reason: "海陆风形成的原因是砂石与海水比热容不同导致升温、降温快慢不同，不是砂石吸收的热量少于海水。" }
  ],
  summary: "沿海昼夜温差小、海陆风昼夜反向、暖气用水传热，根源都是水的比热容较大。"
},

"4": {
  keys: [
    { q: "燃具的效率相同", m: "这户人家每月做饭烧水需要的有用热量相同，效率又相同，所以四种燃料完全燃烧放出的总热量相同。", at: [[1, "四种燃料完全燃烧放出的热量 $Q_{\\text{放}}$ 相同"]] },
    { q: "液化石油气约30kg", m: "对比四种燃料的月消耗量：30kg 最少。", at: [[2, "液化石油气消耗质量 $30\\,\\text{kg}$ 最少"]] },
    { goal: true, q: "热值最高的是", m: "放热相同时，质量越少，热值越高。" }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "燃料的热值", content: "热值 $q$ 是 1kg 某种燃料完全燃烧放出的热量，公式为 $Q_{\\text{放}}=mq$（$m$ 是燃料质量），变形得 $q=\\dfrac{Q_{\\text{放}}}{m}$。" }
  ],
  idea: "同一户家庭平均每月所需的有效热量基本相同，燃具效率相同，由此推出四种燃料放出的总热量相同，再用 $q=\\dfrac{Q_{\\text{放}}}{m}$ 比较。",
  steps: [
    { title: "比较放出的总热量", work: ["同一户四口之家每月需要的有用热量 $Q_{\\text{有用}}$ 相同，燃具效率 $\\eta=\\dfrac{Q_{\\text{有用}}}{Q_{\\text{放}}}$ 相同，所以四种燃料完全燃烧放出的热量 $Q_{\\text{放}}$ 相同。"] },
    { title: "比较四种燃料的热值", work: ["由 $q=\\dfrac{Q_{\\text{放}}}{m}$ 可知，$Q_{\\text{放}}$ 相同时，消耗质量 $m$ 越少，热值 $q$ 越高。", "四种燃料中 $30\\,\\text{kg}<60\\,\\text{kg}<80\\,\\text{kg}<200\\,\\text{kg}$，液化石油气消耗质量 $30\\,\\text{kg}$ 最少，热值最高。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "液化石油气月消耗量约 30kg，在四种燃料中最少，放出相同热量时所需质量最少，所以热值最高。" },
    { key: "B", correct: false, reason: "煤气月消耗量约 60kg，多于液化石油气的 30kg，热值低于液化石油气。" },
    { key: "C", correct: false, reason: "烟煤月消耗量约 80kg，多于液化石油气，热值更低。" },
    { key: "D", correct: false, reason: "木柴月消耗量约 200kg，在四种燃料中最多，热值最低。" }
  ],
  pitfalls: ["热值看“放出相同热量时用掉的质量”，不是消耗质量越大热值越高，正好相反。"]
},

"5": {
  keys: [
    { q: "大部分输出机械能", src: "题图", m: "这个用电器工作时主要是用来转动或运动的，核心部件是电动机。", at: [["C", "大部分电能转化为机械能"]] },
    { q: "小部分输出内能", src: "题图", m: "线圈有电阻，通电时会顺带发热，消耗一小部分电能。", at: [["C", "小部分电能因线圈发热转化为内能"]] },
    { goal: true, q: "该用电器可能是", m: "找以电动机为核心、把电能主要转化为机械能的家用电器。" }
  ],
  answer: "C",
  knowledge: [
    { name: "用电器工作时的能量转化", content: "电热器（电饭煲、电热水器）把电能几乎全部转化为内能；装有电动机的用电器（电风扇、洗衣机）把大部分电能转化为机械能，小部分转化为内能。" }
  ],
  idea: "看题图右侧的两条输出箭头：上方写“大部分输出机械能”，下方写“小部分输出内能”，找主要输出机械能的用电器。",
  options: [
    { key: "A", correct: false, reason: "电饭煲工作时把电能几乎全部转化为内能用来煮饭，不输出机械能。" },
    { key: "B", correct: false, reason: "白炽灯工作时把电能转化为内能和光能（大部分内能、小部分光能），不输出机械能。" },
    { key: "C", correct: true, reason: "电风扇核心部件是电动机，工作时大部分电能转化为机械能带动扇叶转动，小部分电能因线圈发热转化为内能，与题图能量流向一致。" },
    { key: "D", correct: false, reason: "电热水器工作时把电能几乎全部转化为内能用来烧水，不输出机械能。" }
  ]
},

"6": {
  keys: [
    { q: "小灯泡L₁和L₂均正常发光", m: "说明两只灯泡中都有正常电流，电路没有电源短路，也没有把灯泡断路。", at: [[2, "电源不能被短路"], [3, "灯泡 $\\text{L}_1$ 不能断路"]] },
    { q: "甲表接在电源两端", src: "题图", m: "甲表左边连到 $\\text{L}_2$ 左端（即电源负极），右边连到 $\\text{S}_1$ 右端（即电源正极侧），跨接在电源两端。", at: [[2, "甲表并联在两灯和电源两端"]] },
    { q: "乙表与 L₁ 串联", src: "题图", m: "乙表一端接 $\\text{L}_1$ 右端，另一端接 $\\text{S}_2$ 右端（连着 $\\text{S}_1$ 右端），和 $\\text{L}_1$ 在同一条支路上。", at: [[3, "乙表与 $\\text{L}_1$ 串联在同一条支路上"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "电流表与电压表的连接规则", content: "电流表电阻极小，必须与被测用电器串联，不能直接接在电源两端（会造成短路）；电压表电阻极大，必须与被测用电器并联，不能与灯泡串联（否则灯泡几乎无电流、不发光）。" }
  ],
  idea: "先顺着实物图的导线画出等效电路，弄清甲、乙两个电表各自是串联还是并联，再确定它们是什么表、测谁的量。",
  figures: [
    {
      svg: figQ6,
      caption: "闭合 $\\text{S}_1$、$\\text{S}_2$ 后的等效电路：$\\text{L}_1$ 与 $\\text{L}_2$ 并联",
      legend: [
        { color: "#2563eb", style: "solid", label: "乙是电流表，与 $\\text{L}_1$ 串联，只测 $\\text{L}_1$ 支路电流" },
        { color: "#e11d48", style: "solid", label: "甲是电压表，并联在电路两端，测电源及 $\\text{L}_1$、$\\text{L}_2$ 两端电压" }
      ]
    }
  ],
  steps: [
    { title: "顺导线找连接关系", work: ["电源正极在右侧，闭合 $\\text{S}_1$、$\\text{S}_2$ 后，电流从电源正极出发经 $\\text{S}_1$ 分成两条支路：一条经乙表、$\\text{L}_1$ 回到电源负极；另一条经 $\\text{S}_2$、$\\text{L}_2$ 回到电源负极。", "所以灯泡 $\\text{L}_1$ 和 $\\text{L}_2$ 是并联的，$\\text{S}_1$ 是干路开关，$\\text{S}_2$ 只控制 $\\text{L}_2$。"] },
    { title: "判断甲表", work: ["甲表并联在两灯和电源两端。因为两灯正常发光，电源不能被短路，所以甲表只能是电压表。", "并联电路各支路两端电压相等，都等于电源电压，所以甲表既测电源电压，也等于 $\\text{L}_1$ 两端电压和 $\\text{L}_2$ 两端电压。"], why: "若甲是电流表，闭合 $\\text{S}_1$ 后导线会把电源正负极直接连通，造成电源短路，两灯都不会亮。" },
    { title: "判断乙表", work: ["乙表与 $\\text{L}_1$ 串联在同一条支路上。因为灯泡 $\\text{L}_1$ 不能断路，所以乙表只能是电流表。", "通过 $\\text{L}_2$ 的电流不经过乙表，所以乙表只测通过 $\\text{L}_1$ 的支路电流，不是干路电流。"], why: "若乙是电压表，由于电压表电阻极大，所在支路几乎没有电流，$\\text{L}_1$ 将无法正常发光。" }
  ],
  options: [
    { key: "A", correct: false, reason: "甲表并接在电源两端，如果是电流表会导致电源短路，所以甲是电压表，不是电流表。" },
    { key: "B", correct: true, reason: "甲是电压表，并联在电路两端，并联电路中各支路两端电压相等，所以甲能测量 $\\text{L}_1$ 两端的电压。" },
    { key: "C", correct: false, reason: "乙是电流表说得对，但乙只串在 $\\text{L}_1$ 所在支路里，测的是通过 $\\text{L}_1$ 的支路电流，不是干路电流。" },
    { key: "D", correct: false, reason: "乙与 $\\text{L}_1$ 串联，如果是电压表会让 $\\text{L}_1$ 不发光，所以乙是电流表，不是电压表。" }
  ],
  pitfalls: ["看到乙表画在电路中间，容易误以为乙表在干路上。顺着 $\\text{S}_1$ 右端的导线看，导线直接连到 $\\text{S}_2$ 右端，给 $\\text{L}_2$ 供电的那一路并没有经过乙表。"],
  summary: "填电表或判电表题，用“假设法”：若装电流表会短路，就必须是电压表；若装电压表会让用电器断路不亮，就必须是电流表。"
},

"7": {
  keys: [
    { q: "符合安全用电原则", m: "安全用电的核心是：不接触低压带电体，不靠近高压带电体，防止水导电，金属外壳必须接地。", at: [["D", "符合安全用电原则"]] },
    { q: "冰箱的金属壳接地", src: "选项 D", m: "一旦冰箱内部火线漏电到外壳，电流经地线流入大地，避免人触摸触电。", at: [["D", "把漏电电流直接导入大地"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "安全用电原则", content: "不接触低压带电体，不靠近高压带电体；不用湿手触碰开关或插头；有金属外壳的家用电器（如冰箱、洗衣机）必须用三脚插头把外壳接地。" }
  ],
  idea: "逐项检查每种做法有没有触电风险：接触火线、靠近高压线、沾水导电都危险，金属外壳接地能防触电。",
  options: [
    { key: "A", correct: false, reason: "把手指塞进插座孔容易碰到里面的火线金属片，导致单线触电。" },
    { key: "B", correct: false, reason: "高压输电线电压很高，在高压线下放风筝容易使风筝线触碰或靠近高压线，引发高压电弧触电。" },
    { key: "C", correct: false, reason: "日常生活中的自来水含有杂质，是导体，湿手拔插头容易使电流经水传到人体造成触电。" },
    { key: "D", correct: true, reason: "冰箱有金属外壳，外壳接地后，即使内部绝缘层破损漏电，也能把漏电电流直接导入大地，防止人触摸外壳触电，符合安全用电原则。" }
  ]
},

"8": {
  keys: [
    { q: "把灯光调亮时", m: "灯变亮说明灯实际消耗电能变快，即实际功率变大；但灯出厂时标定的额定值不会变。", at: [["B", "把灯光调亮，说明实际功率变大"], ["A", "额定功率不变"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "额定功率与实际功率", content: "额定电压和额定功率是用电器正常工作时的规定值，刻在铭牌上，是固定不变的；实际电压和实际功率会随工作状态变化，灯泡的亮暗由实际功率决定。" }
  ],
  idea: "分清“额定”和“实际”：带“额定”二字的量是出厂定好的，不会变；灯光变亮，对应实际功率变大。",
  options: [
    { key: "A", correct: false, reason: "额定功率是台灯在额定电压下正常工作时的功率，属于出厂固定参数，调亮时额定功率不变。" },
    { key: "B", correct: true, reason: "灯泡的亮度由实际功率决定，把灯光调亮，说明实际功率变大。" },
    { key: "C", correct: false, reason: "对同一台灯调亮时，实际功率变大，台灯两端的实际电压应变大，不是变小。" },
    { key: "D", correct: false, reason: "额定电压是台灯正常工作时规定的电压，属于出厂固定参数，调亮时不会变小。" }
  ],
  pitfalls: ["看到灯变亮就选“额定功率变大”。不管灯变亮还是变暗，额定电压和额定功率永远不变。"]
},

"9": {
  keys: [
    { q: "树叶的尖端总是指向南方", m: "小磁针自由静止时指向地理南方的一端是磁体的南极（S 极）。", at: [["A", "指南的一端是磁体的南极（S 极）"], ["B", "地理南极附近是地磁北极"]] }
  ],
  answer: "A",
  knowledge: [
    { name: "磁极的定义与地磁场", content: "能自由转动的磁体静止时，指南的一端叫南极（S 极），指北的一端叫北极（N 极）。地球周围存在地磁场，地磁北极在地理南极附近，地磁南极在地理北极附近。" },
    { name: "磁场与磁感线", content: "磁场是磁体周围真实存在的物质；磁感线是人们为了形象描述磁场而画出的假想曲线，并不真实存在。" }
  ],
  idea: "先根据“静止时指南的一端是 S 极”确定树叶尖端是 S 极，再逐项判断地磁场、磁感线和磁极相互作用。",
  options: [
    { key: "A", correct: true, reason: "磁体自由静止时，指南的一端是磁体的南极（S 极），树叶尖端总是指向南方，应标注“S”极。" },
    { key: "B", correct: false, reason: "树叶尖端指向的是地理南极，而地理南极附近是地磁北极，不是地磁南极。" },
    { key: "C", correct: false, reason: "磁化后的缝衣针周围真实存在磁场，但磁感线是为了研究方便假想出来的曲线，并不真实存在。" },
    { key: "D", correct: false, reason: "树叶尖端是 S 极，根据异名磁极相互吸引，树叶尖端会吸引磁体的 N 极，而不是排斥。" }
  ],
  pitfalls: ["地磁两极与地理两极恰好相反：指南针 S 极指向地理南极，其实是被地理南极附近的**地磁北极**吸引过去的。"]
},

"10": {
  keys: [
    { q: "R₁＞R₂", m: "两根电阻丝阻值不同，比较四种接法的总电阻：$R_{\\text{并}}<R_2<R_1<R_1+R_2$。", at: [[2, "$R_{\\text{并}}<R_2<R_1<R_1+R_2$"]] },
    { q: "电源电压 220V 不变", src: "题图", m: "电压 $U$ 一定时，由 $P=\\dfrac{U^2}{R_{\\text{总}}}$ 知总电阻越小，发热功率越大。", at: [[2, "电源电压 $220\\,\\text{V}$ 保持不变"]] },
    { goal: true, q: "最大发热功率", m: "找使总电阻最小的连接方式，也就是两电阻并联。" }
  ],
  crux: 1,
  answer: "D",
  knowledge: [
    { name: "多挡位电热器的功率比较", content: "家庭电路电压 $U=220\\,\\text{V}$ 保持不变，由 $P=\\dfrac{U^2}{R_{\\text{总}}}$ 可知，电路的总电阻 $R_{\\text{总}}$ 越小，电热器的发热功率 $P$ 越大。两电阻并联时总电阻最小，串联时总电阻最大。" }
  ],
  idea: "把 A、B、C、D 四个圆盘开关分别套回题图的 1、2、3、4 四个触点，顺着导线看 $R_1$、$R_2$ 怎样连接，再找总电阻最小的那一项。",
  figures: [
    {
      svg: figQ10,
      caption: "四种触点接法对应的等效电路图（D 项跨线处不相连）",
      legend: [
        { color: "#e11d48", style: "solid", label: "D 项：1 接 3、4 接 2，使 $R_1$ 与 $R_2$ 并联，总电阻最小、功率最大" }
      ]
    }
  ],
  steps: [
    { title: "逐个还原四种电路", work: ["题图中，220V 上端连着 $R_1$ 左端和触点 4；$R_1$ 右端与 $R_2$ 左端连着触点 1；$R_2$ 右端连着触点 2；220V 下端连着触点 3。", "A 项（2 接 3）：电流从上端依次经 $R_1$、$R_2$、2、3 回到下端，$R_1$ 与 $R_2$ **串联**，$R_{\\text{A}}=R_1+R_2$。", "B 项（1 接 3）：电流经 $R_1$、1、3 回到下端，触点 2 悬空，只有 $R_1$ 接入，$R_{\\text{B}}=R_1$。", "C 项（1 接 4、2 接 3）：1 与 4 相连把 $R_1$ 短路，电流经 4、1、$R_2$、2、3 回到下端，只有 $R_2$ 接入，$R_{\\text{C}}=R_2$。", "D 项（1 接 3、4 接 2，两线跨过不相连）：$R_1$ 左端和 $R_2$ 右端（经 4、2）都接电源上端，$R_1$ 右端和 $R_2$ 左端（经 1、3）都接电源下端。所以 $R_1$ 与 $R_2$ **并联**，$R_{\\text{D}}=R_{\\text{并}}=\\dfrac{R_1R_2}{R_1+R_2}$。"] },
    { title: "比较总电阻与功率", work: ["因为 $R_1>R_2$，四种总电阻从小到大为 $R_{\\text{并}}<R_2<R_1<R_1+R_2$。", "电源电压 $220\\,\\text{V}$ 保持不变，由 $P=\\dfrac{U^2}{R_{\\text{总}}}$ 可知，总电阻最小的 D 项发热功率最大。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "2、3 相连时 $R_1$ 与 $R_2$ 串联，总电阻 $R_1+R_2$ 最大，发热功率最小。" },
    { key: "B", correct: false, reason: "1、3 相连时只有 $R_1$ 工作，因为 $R_1>R_2>R_{\\text{并}}$，功率不是最大。" },
    { key: "C", correct: false, reason: "1、4 相连且 2、3 相连时，$R_1$ 被短路，只有 $R_2$ 工作，总电阻 $R_2$ 大于并联总电阻，功率不是最大。" },
    { key: "D", correct: true, reason: "1、3 相连且 4、2 相连时，$R_1$ 与 $R_2$ 并联在 220V 电源两端，总电阻最小，发热功率最大。" }
  ],
  pitfalls: ["D 项圆盘中间的小半圆拱起表示两条导线交叉但不相连，不要误以为 1、2、3、4 全部连在一起造成了电源短路。"],
  summary: "电热器多挡位口诀：电源电压不变时，并联总电阻最小是高温（最大功率）挡，串联总电阻最大是低温（最小功率）挡。"
},

"11": {
  keys: [
    { q: "冰水混合饮料的温度约为0℃", src: "选项 A", m: "标准大气压下，冰水混合物的温度规定为 0℃。", at: [["A", "冰水混合物的温度为 0℃"]] },
    { q: "一节新5号干电池的电压约2V", src: "选项 B", m: "一节新干电池的电压约 1.5V，铅蓄电池单格才是 2V。", at: [["B", "电压约为 1.5V"]] },
    { q: "家用空调的额定功率约1500W", src: "选项 C", m: "常见家用 1.5 匹空调功率在 1000W～1500W 左右。", at: [["C", "常见家用空调的额定功率约 1000W～1500W"]] },
    { q: "家用电热水器的额定电流约4A", src: "选项 D", m: "在 220V 家庭电路中，用 $P=UI$ 换算成功率再核对生活常识。", at: [["D", "$P=UI=220\\,\\text{V}\\times4\\,\\text{A}=880\\,\\text{W}$"]] }
  ],
  answer: "ACD",
  knowledge: [
    { name: "常见物理量估测", content: "标准大气压下冰水混合物温度为 0℃；一节新干电池电压约 1.5V；家庭电路电压为 220V，大功率家电可用 $P=UI$ 在功率和电流之间互相换算核对。" }
  ],
  idea: "记住常见基准值，遇到额定电流时，乘家庭电路电压 220V 换成电功率来判断更直观。",
  options: [
    { key: "A", correct: true, reason: "在标准大气压下，冰水混合物的温度为 0℃，所以冰水混合饮料的温度约为 0℃。" },
    { key: "B", correct: false, reason: "一节新 5 号干电池的电压约为 1.5V，不是 2V（一节铅蓄电池的电压才是 2V）。" },
    { key: "C", correct: true, reason: "空调属于大功率用电器，常见家用空调的额定功率约 1000W～1500W，估测合理。" },
    { key: "D", correct: true, reason: "家庭电路电压为 220V，电流 4A 对应的电功率为 $P=UI=220\\,\\text{V}\\times4\\,\\text{A}=880\\,\\text{W}$，常见小型或中低功率挡家用电热水器的额定功率在 900W～2000W 范围，额定电流约 4A 符合生活实际。" }
  ],
  pitfalls: ["容易把干电池电压（1.5V）和铅蓄电池电压（2V）记混。"]
},

"12": {
  keys: [
    { q: "白烟袅袅", m: "煮茶时看到的“白烟”实际上是液态小水珠，来自茶壶里冒出的高温水蒸气遇冷液化。", at: [["A", "壶内水沸腾产生的热的水蒸气"]] },
    { q: "四溢的茶香", m: "茶香分子跑到空气中，是扩散现象，温度高时扩散更快。", at: [["B", "温度越高，分子无规则运动越剧烈"]] },
    { q: "茶壶在炉上慢煮", m: "炉火把热量传递给食物和茶壶，属于热传递，实质是能量转移。", at: [["C", "属于热传递，实质是能量的转移"]] },
    { q: "茶沸时壶盖被顶起", src: "选项 D", m: "水蒸气膨胀对壶盖做功，把内能转化为机械能。", at: [["D", "水蒸气的内能转化为壶盖的机械能"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "液化与“白气”的来源", content: "“白气”不是水蒸气（水蒸气看不见），而是高温水蒸气遇到较冷空气液化形成的小水珠。热水壶冒出的“白气”来自壶内热的水蒸气，不是空气中原有的水蒸气。" },
    { name: "改变内能的两种方式", content: "热传递改变内能的实质是能量的转移；做功改变内能的实质是能量的转化。热机做功冲程中，高温燃气膨胀对外做功，把内能转化为机械能。" }
  ],
  idea: "逐项分清四个热学概念：“白气”的水蒸气来自哪里、扩散与温度、热传递的实质、内能转化为机械能。",
  options: [
    { key: "A", correct: false, reason: "煮茶时冒出的“白烟”其实是液态小水珠，这些小水珠是壶内水沸腾产生的热的水蒸气遇到壶外较冷空气液化形成的，不是空气中原本的水蒸气遇冷液化形成的。" },
    { key: "B", correct: true, reason: "香气飘溢是扩散现象，加热煮茶时温度升高，温度越高，分子无规则运动越剧烈，香气扩散越快。" },
    { key: "C", correct: true, reason: "板栗、红薯、年糕放在炉上烤热，是从炉火吸收热量增大内能，属于热传递，实质是能量的转移。" },
    { key: "D", correct: true, reason: "茶水沸腾时，壶内高温水蒸气膨胀顶起壶盖做功，把水蒸气的内能转化为壶盖的机械能，与热机做功冲程的能量转化原理相同。" }
  ],
  pitfalls: ["A 项非常隐蔽：看到“水蒸气遇冷液化”就容易误判为对，一定要看清是谁的水蒸气。热物体（烧水、哈气）冒“白气”是热的水蒸气遇冷空气液化；冷物体（冰棍）冒“白气”才是周围空气中的水蒸气遇冷液化。"]
},

"13": {
  keys: [
    { q: "通过充电获得能量", m: "充电时蓄电池消耗电能，把电能转化为化学能，在电路中是用电器。", at: [["A", "蓄电池消耗外界电能"]] },
    { q: "用电动机驱动车轮行驶", m: "电动机是把电能转化为机械能，原理是通电导体在磁场中受力运动。", at: [["B", "通电导体（线圈）在磁场中受到力的作用而转动"]] },
    { q: "通过超声波与卫星互传信息", src: "选项 C", m: "太空是真空，声波不能在真空中传播，卫星通信必须用电磁波。", at: [["C", "超声波不能在真空中传播"]] },
    { q: "散失的内能无法自动转化为机械能", src: "选项 D", m: "能量的转化和转移具有方向性，不能自发逆转。", at: [["D", "能量的转化和转移具有方向性"]] }
  ],
  answer: "AD",
  knowledge: [
    { name: "电动机的原理与蓄电池工作状态", content: "电动机的工作原理是通电导体在磁场中受力运动；蓄电池充电时相当于用电器（电能转化为化学能），放电时相当于电源（化学能转化为电能）。" },
    { name: "电磁波与能量转化方向性", content: "电磁波可以在真空中传播，卫星导航靠电磁波传信；能量的转化和转移是有方向性的，散失到环境中的内能无法自发重新转化为机械能。" }
  ],
  idea: "逐项核对四个电、磁、信息与能量知识点，抓住关键词“充电”“电动机原理”“超声波”“方向性”。",
  options: [
    { key: "A", correct: true, reason: "车载蓄电池充电时，蓄电池消耗外界电能并转化为化学能储存起来，在电路中相当于用电器。" },
    { key: "B", correct: false, reason: "电动机的工作原理是通电导体（线圈）在磁场中受到力的作用而转动；“通电线圈周围产生磁场”是电流的磁效应，那是电磁铁的原理。" },
    { key: "C", correct: false, reason: "卫星在真空的太空中运行，超声波属于声波，超声波不能在真空中传播；车载导航系统是通过电磁波与卫星互传信息的。" },
    { key: "D", correct: true, reason: "能量的转化和转移具有方向性，汽车行驶中摩擦和发热散失到空气中的内能，无法自动聚集起来重新转化为机械能。" }
  ],
  pitfalls: ["区分电与磁的三个原理：通电导线周围有磁场（电流的磁效应 → 电磁铁）；通电导体在磁场中受力（→ 电动机）；闭合电路部分导体切割磁感线产生电流（电磁感应 → 发电机）。"]
},

"14": {
  keys: [
    { q: "电压6V的电源", m: "电源总电压 $U=6\\,\\text{V}$，串联时 $R$ 和 $R'$ 共同分担这 6V。", at: [[2, "$U_{R,\\text{最小}}=\\dfrac{20\\,\\Omega}{20\\,\\Omega+20\\,\\Omega}\\times6\\,\\text{V}=3\\,\\text{V}$"]] },
    { q: "滑动变阻器（20Ω 1A）", m: "变阻器最大阻值 $R'_{\\text{最大}}=20\\,\\Omega$，允许通过的最大电流为 1A。", at: [[2, "变阻器全部接入最大阻值 $20\\,\\Omega$ 时"]] },
    { q: "三个定值电阻（5Ω、10Ω、20Ω）", m: "最大定值电阻是 20Ω，20Ω 电阻分得的电压最大，决定能控制的最低定值电压。", at: [[2, "当接入最大定值电阻 $20\\,\\Omega$"]] },
    { q: "变阻器接入的是滑片左侧电阻丝", src: "题图", m: "向右移动滑片，接入电阻丝变长，变阻器阻值变大；向左移动，阻值变小。", at: [[1, "滑片应向右移动"]] }
  ],
  crux: 2,
  answer: "ABD",
  knowledge: [
    { name: "探究电流与电压、电阻的关系", content: "采用控制变量法：探究电流与电压关系时，保持定值电阻 $R$ 不变，移滑片改变 $R$ 两端电压；探究电流与电阻关系时，换用不同定值电阻，移滑片保持 $R$ 两端电压不变。" },
    { name: "串联分压与最低控制电压", content: "串联电路中各电阻分得的电压与阻值成正比（$\\dfrac{U_R}{U-U_R}=\\dfrac{R}{R'}$）。换用最大定值电阻且变阻器调到最大阻值时，定值电阻两端的电压就是实验中能控制的最低电压。" }
  ],
  idea: "先看题图确定滑动变阻器接的是哪一侧（左侧），再逐项分析实验操作规范、滑片移动方向以及能控制的最低电压。",
  steps: [
    { title: "判断换大电阻后滑片怎样移", work: ["探究电流与电阻的关系时，要保持定值电阻 $R$ 两端的电压不变。把 $R$ 从 $5\\,\\Omega$ 换成 $10\\,\\Omega$ 后，根据串联分压，阻值变大的 $R$ 分得的电压变大，电压表示数超过设定值。", "要让 $R$ 两端的电压降回原值，就需要让滑动变阻器 $R'$ 分走更多电压，即增大 $R'$ 接入的阻值。由题图知 $R'$ 接入的是滑片左侧的电阻丝，所以滑片应向右移动。"] },
    { title: "求 $R$ 两端不能低于的电压", work: ["要保证三个电阻都能调到同一电压，最难调低的是最大电阻 $R_{\\text{最大}}=20\\,\\Omega$。", "当接入最大定值电阻 $20\\,\\Omega$、且变阻器全部接入最大阻值 $20\\,\\Omega$ 时，两电阻阻值相等、平分电源电压：$U_{R,\\text{最小}}=\\dfrac{20\\,\\Omega}{20\\,\\Omega+20\\,\\Omega}\\times6\\,\\text{V}=3\\,\\text{V}$。"], why: "若设定电压低于 3V，接入 20Ω 电阻时要求变阻器阻值大于 20Ω，超出了滑动变阻器的最大阻值，无法完成实验。同时检验 5Ω 时电流 $I=\\dfrac{3\\,\\text{V}}{5\\,\\Omega}=0.6\\,\\text{A}<1\\,\\text{A}$，安全。" }
  ],
  options: [
    { key: "A", correct: true, reason: "连接电路时开关 S 必须断开，防止接线过程中发生短路而损坏电流表或电源。" },
    { key: "B", correct: true, reason: "探究电流与电压的关系要用控制变量法，保持定值电阻 $R$ 不变，调节滑动变阻器 $R'$ 的滑片多次改变 $R$ 两端的电压并读数。" },
    { key: "C", correct: false, reason: "电阻从 5Ω 换成 10Ω 后，$R$ 分压变大，需增大 $R'$ 的阻值来分走更多电压；图中 $R'$ 接入左侧电阻丝，所以应向右移动滑片，不是向左。" },
    { key: "D", correct: true, reason: "接入 20Ω 定值电阻且滑动变阻器调到最大 20Ω 时，定值电阻两端最小电压为 3V，所以设定电压不能低于 3V。" }
  ],
  pitfalls: ["口诀“换大调大”指换用更大的定值电阻后，要把滑动变阻器的**阻值**调大；具体向左还是向右滑，必须看题图中变阻器接的是左下还是右下接线柱。"]
},

"15": {
  keys: [
    { q: "电源电压保持不变", m: "总电流和总功率的变化都由电路总电阻决定。", at: [[2, "电源电压 $U$ 保持不变"]] },
    { q: "R的阻值与光照强度E的关系如图乙所示", m: "由图乙曲线向下倾斜可知：光照越强，$R$ 越小；有烟雾遮挡使光照减弱，$R$ 变大。", at: [[2, "光照强度 $E$ 减弱，由图乙知光敏电阻 $R$ 的阻值变大"]] },
    { q: "当报警电路中的电流减小到某一数值时报警器开始报警", m: "报警电流 $I_{\\text{报}}$ 固定，所以触发报警时的总电阻 $R_{\\text{总}}=\\dfrac{U}{I_{\\text{报}}}$ 是一个定值。", at: [[3, "触发报警时的总电阻 $R_{\\text{总}}=R+R_0=\\dfrac{U}{I_{\\text{报}}}$ 不变"]] },
    { q: "R 与 R₀ 串联，电压表测 R 两端电压", src: "题图甲", m: "电流表测串联电流，电压表跨接在 $R$（和电流表）两端，测的是 $R$ 两端的电压。", at: [[1, "电压表测光敏电阻 $R$ 两端的电压"]] }
  ],
  crux: 3,
  answer: "ABC",
  knowledge: [
    { name: "串联动态电路分析", content: "电源电压 $U$ 不变，串联电路中一个电阻 $R$ 变大，则总电阻 $R_{\\text{总}}=R+R_0$ 变大，电流 $I=\\dfrac{U}{R_{\\text{总}}}$ 变小，定值电阻电压 $U_0=IR_0$ 变小，变大电阻两端电压 $U_R=U-U_0$ 变大，总功率 $P=UI$ 变小。" }
  ],
  idea: "先看图甲确认是串联且电压表测 $R$ 两端电压，再看图乙得到“烟雾多 → 光照弱 → $R$ 变大”，最后逐项推理。",
  figures: [
    {
      svg: figQ15,
      caption: "烟雾报警器电路分析与光照减弱时电阻的变化趋势",
      legend: [
        { color: "#2563eb", style: "solid", label: "有烟雾时光照强度 $E$ 减弱，电路电流变小（电流表 A 示数变小）" },
        { color: "#e11d48", style: "solid", label: "光敏电阻 $R$ 阻值变大，光敏电阻 $R$ 两端电压变大（电压表 V 示数变大）" }
      ]
    }
  ],
  steps: [
    { title: "看电路连接和电表位置", work: ["图甲中，光敏电阻 $R$、电流表 A 和定值电阻 $R_0$ 依次连接，是串联电路。", "电压表上端接在 $R$ 上方，下端接在电流表 A 与 $R_0$ 之间；理想电流表两端几乎不分电压，所以电压表测光敏电阻 $R$ 两端的电压。"] },
    { title: "分析有烟雾及浓度增大时的变化", work: ["有烟雾（或烟雾浓度增大）时，烟雾挡住激光，照在 $R$ 上的光照强度 $E$ 减弱，由图乙知光敏电阻 $R$ 的阻值变大。", "总电阻 $R_{\\text{总}}=R+R_0$ 变大，电源电压 $U$ 保持不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流变小，电流表示数变小。", "定值电阻 $R_0$ 两端电压 $U_0=IR_0$ 变小，所以 $R$ 两端电压 $U_R=U-U_0$ 变大，电压表示数变大；电路总功率 $P=UI$ 也变小。"] },
    { title: "分析更低烟雾浓度报警的改法", work: ["电源电压和报警电流都不变，所以触发报警时的总电阻 $R_{\\text{总}}=R+R_0=\\dfrac{U}{I_{\\text{报}}}$ 不变。", "烟雾浓度更低时，透过的激光更强，光照强度 $E$ 更大，此时光敏电阻 $R$ 的阻值比原来小。", "要让 $R+R_0$ 仍达到原来的报警总电阻，定值电阻 $R_0$ 必须换用**更大**阻值的电阻。"], why: "两数之和不变，一个数变小，另一个数就必须变大。" }
  ],
  options: [
    { key: "A", correct: true, reason: "有烟雾时光照减弱，光敏电阻 $R$ 变大，总电阻变大，电源电压不变，由 $I=\\dfrac{U}{R_{\\text{总}}}$ 知电流表示数变小。" },
    { key: "B", correct: true, reason: "电压表测光敏电阻 $R$ 两端电压，有烟雾时电流变小，$R_0$ 两端电压 $U_0=IR_0$ 变小，所以 $R$ 两端电压 $U_R=U-U_0$ 变大。" },
    { key: "C", correct: true, reason: "烟雾浓度增大时电流进一步变小，电源电压不变，由 $P=UI$ 可知电路的总功率变小。" },
    { key: "D", correct: false, reason: "烟雾浓度更低时，光照较强，$R$ 的阻值较小；为了使总电阻 $R+R_0$ 仍达到报警值，$R_0$ 应选用更大阻值的电阻，不是更小阻值。" }
  ],
  pitfalls: ["D 项容易凭感觉乱猜。抓住“报警电流不变 → 报警总电阻 $R+R_0$ 不变”这一条，马上就能推出 $R$ 小了则 $R_0$ 必须变大。"]
},

"16": {
  keys: [
    { q: "表盘数字 05637 和框内 8", src: "题图", m: "电能表最后一位方框内的数字是小数部分（十分位），单位是 $\\text{kW}\\cdot\\text{h}$。", at: [[1, "最后一位 8 是十分位，所以示数为 5637.8"]] },
    { q: "为能量守恒定律的建立奠定了坚实的基础", m: "通过大量实验测定热功当量、命名功和能量单位的英国物理学家是焦耳。", at: [[2, "英国物理学家焦耳"]] }
  ],
  crux: 1,
  answer: "5637.8；焦耳",
  knowledge: [
    { name: "电能表的读数", content: "电能表计数器显示窗中，最后一位（带框线或红色底色的一位）是小数点后第一位（十分位），单位是 $\\text{kW}\\cdot\\text{h}$（度）。" },
    { name: "能量和功的单位", content: "为了纪念英国物理学家焦耳对能量守恒定律和焦耳定律作出的贡献，国际单位制中用焦耳（符号 J）作为功和能量的单位。" }
  ],
  idea: "第一空读表盘数字时别漏掉最后一位的小数点；第二空按物理学史写出命名功和能量单位的科学家名字。",
  steps: [
    { title: "读电能表示数", work: ["题图表盘窗口从左到右依次显示 0、5、6、3、7 和带框的 8。最后一位 8 是十分位，所以示数为 5637.8 $\\text{kW}\\cdot\\text{h}$。"] },
    { title: "写物理学家姓名", work: ["英国物理学家焦耳通过大量实验研究热与功的关系，为能量守恒定律的建立奠定了坚实的基础，人们用“焦耳”命名能量和功的单位。"] }
  ],
  pitfalls: ["把电能表示数错读成整数 56378。最右边框起来的那一位一定是小数点后第一位。"]
},

"17": {
  keys: [
    { q: "湿纸张贴在烤火的墙上", m: "烤火使墙壁温度升高，墙壁和湿纸存在温度差，热量从墙壁传给湿纸，是用热传递增大湿纸内能。", at: [[1, "通过热传递的方式增大湿纸的内能"]] },
    { q: "填物态变化名称", m: "湿纸上的液态水变成气态水蒸气散失掉，属于汽化现象。", at: [[2, "由液态变成气态，属于汽化现象"]] }
  ],
  crux: 2,
  answer: "热传递；汽化",
  knowledge: [
    { name: "改变内能的方式", content: "做功和热传递都能改变物体的内能。存在温度差时，热量从高温物体传向低温物体，属于热传递。" },
    { name: "汽化", content: "物质从液态变成气态的过程叫做汽化（包括蒸发和沸腾），汽化需要吸热。" }
  ],
  idea: "先看湿纸变热靠摩擦做功还是靠烤热传热，再看湿纸变干时水从什么状态变成了什么状态。",
  steps: [
    { title: "判断增大内能的方式", work: ["烤火后墙壁温度高于湿纸温度，热量从高温墙壁传向湿纸，是通过热传递的方式增大湿纸的内能。"] },
    { title: "判断物态变化名称", work: ["将湿纸“焙干”的过程中，湿纸里的液态水吸热变成气态水蒸气散到空气中，由液态变成气态，属于汽化现象。"] }
  ],
  pitfalls: ["第二空括号里注明了“填物态变化名称”，要规范填写六种物态变化之一“汽化”，不要只写“烘干”或“晒干”。"]
},

"18": {
  keys: [
    { q: "减少远距离输电的电能损耗", m: "输电线发热损失的电能 $Q=I^2R_{\\text{线}}t$，要同时减小输电电流 $I$ 和输电线电阻 $R_{\\text{线}}$。", at: [[1, "由 $Q=I^2R_{\\text{线}}t$ 可知"]] },
    { q: "提高输送", m: "输电功率 $P=UI$ 一定时，提高输电电压 $U$，输电电流 $I=\\dfrac{P}{U}$ 就会减小。", at: [[1, "提高输送电压 $U$"]] },
    { q: "输电线的截面积", m: "导线材料和长度一定时，横截面积越大，电阻越小。", at: [[2, "增大输电线的横截面积"]] }
  ],
  crux: 1,
  answer: "电压；增大",
  knowledge: [
    { name: "远距离高压输电原理", content: "输电功率 $P=UI$ 一定时，提高输电电压 $U$ 能减小输电线中的电流 $I$；由焦耳定律 $Q=I^2R_{\\text{线}}t$ 可知，减小电流 $I$ 和减小导线电阻 $R_{\\text{线}}$ 都能减少电能损耗。" },
    { name: "影响电阻大小的因素", content: "在材料、长度和温度相同时，导体的横截面积越大，电阻越小。" }
  ],
  idea: "围绕减少输电线发热损失 $Q=I^2R_{\\text{线}}t$ 来想两个办法：一是减小电流 $I$，二是减小导线电阻 $R_{\\text{线}}$。",
  steps: [
    { title: "减小输电电流", work: ["远距离输电时，输送功率 $P=UI$ 一定，提高输送电压 $U$，由 $I=\\dfrac{P}{U}$ 可知输电线中的电流 $I$ 减小；由 $Q=I^2R_{\\text{线}}t$ 可知，输电线上发热损失的电能大大减少。"] },
    { title: "减小输电线电阻", work: ["输电线的材料和长度一定，增大输电线的横截面积（把导线加粗），可以减小输电线的电阻 $R_{\\text{线}}$，从而进一步减少发热损失。"] }
  ],
  pitfalls: ["第一空不要用 $I=\\dfrac{U}{R}$ 误以为提高电压会让电流变大。这里的 $U$ 是总输电电压，不是输电线自身两端的电压，输电功率一定时要用 $I=\\dfrac{P}{U}$。"]
},

"19": {
  keys: [
    { q: "通过厌氧发酵产生沼气", m: "生活垃圾和农林废弃物不断产生，发酵出的沼气可以源源不断再生，属于可再生能源。", at: [[1, "属于可再生能源"]] },
    { q: "这些沼气燃烧，产生高温燃气", m: "燃料燃烧是把化学能转化为高温燃气的内能。", at: [[2, "把化学能转化为高温燃气的内能"]] },
    { q: "推动汽轮机转动", m: "高温燃气进入汽轮机，把内能转化为机械能，印证②就是内能。", at: [[2, "汽轮机再把内能转化为机械能"]] }
  ],
  crux: 2,
  answer: "可再生；内能",
  knowledge: [
    { name: "可再生能源", content: "能够在自然界中源源不断得到的能源叫可再生能源（如太阳能、风能、水能、生物质能/沼气）；短期内不能再生的叫不可再生能源（如煤、石油、天然气、核燃料）。" },
    { name: "发电过程中的能量转化", content: "燃料燃烧把化学能转化为内能，汽轮机把内能转化为机械能，发电机把机械能转化为电能。" }
  ],
  idea: "第一空看沼气能不能通过生物发酵不断再生；第二空顺着题图的流程图看“沼气燃烧”之后、“汽轮机”之前是什么能量。",
  steps: [
    { title: "判断能源类型", work: ["沼气是由有机垃圾厌氧发酵产生的生物质能，可以在自然界中源源不断地再生获得，属于可再生能源。"] },
    { title: "判断②中的能量形式", work: ["题图流程为：① →（沼气燃烧）→ ② →（汽轮机）→ ③ →（发电机）→ 电能。", "沼气本身储存化学能（①），沼气燃烧把化学能转化为高温燃气的内能（②），汽轮机再把内能转化为机械能（③），最后发电机把机械能转化为电能。所以②中的能量形式是内能。"] }
  ],
  pitfalls: ["不要把沼气和天然气混为一谈。天然气是埋藏在地下的化石能源，属于不可再生能源；沼气是生物发酵产生的生物质能，属于可再生能源。"]
},

"20": {
  keys: [
    { q: "电磁铁", m: "电磁铁通电时有磁性、断电时磁性消失，应用的是电流的磁效应。", at: [[1, "应用了电流的磁效应"]] },
    { q: "电源下端长线是正极、上端短线是负极", src: "题图", m: "电流从电源下端正极流出，先进入右侧线圈，再经底部导线进入左侧线圈。", at: [[2, "从电源下端长线（正极）出发"]] },
    { q: "左侧线圈正面电流由左向右", src: "题图", m: "底部导线从右线圈正面左下端连到左线圈背面，再从左边缘绕到正面，所以左线圈正面电流向右。", at: [[3, "在左侧线圈正面由左向右向上流动"]] },
    { goal: true, q: "电磁铁的A端为", m: "用安培定则握住左侧线圈判断上端 A 的磁极。" }
  ],
  crux: 3,
  answer: "磁；N",
  knowledge: [
    { name: "电流的磁效应", content: "通电导体周围存在磁场。电磁铁就是利用电流的磁效应工作的。" },
    { name: "安培定则（右手螺旋定则）", content: "用右手握住螺线管，让四指指向螺线管中电流的方向，则大拇指所指的那端就是螺线管的 N 极。" }
  ],
  idea: "先认清电源正负极（长正短负），从正极出发顺着导线一圈圈看清左侧线圈正面的电流方向，再用右手握住左侧线圈判磁极。",
  figures: [
    {
      svg: figQ20,
      caption: "闭合开关后 U 形电磁铁的电流方向与安培定则判定",
      legend: [
        { color: "#e11d48", style: "solid", label: "电流方向：从电源下端正极流出，在左侧线圈正面由左向右" },
        { color: "#2563eb", style: "solid", label: "右手握住左线圈，四指顺电流向右，拇指向上指 A 端（N 极）" }
      ]
    }
  ],
  steps: [
    { title: "判断电磁铁的工作原理", work: ["电磁铁通电时产生磁性吸引衔铁，断电时磁性消失，应用了电流的磁效应。"] },
    { title: "找电源正负极和电流路径", work: ["题图左下角电源的下端是长线（正极），上端是短线（负极）。", "闭合开关后，电流从电源下端长线（正极）出发，经底部和右侧导线进入右侧线圈顶部，在右侧线圈正面由右向左逐圈向下绕行。"] },
    { title: "确定左侧线圈电流方向并判极", work: ["电流到达右侧线圈底部后，经两铁芯之间的连线绕到左侧铁芯背面，再从左侧铁芯的左边缘绕到正面。因此在左侧线圈正面由左向右向上流动，最后从上方背面流经弹性片、触点和开关回到电源负极。", "用右手握住左侧螺线管，让四指指向正面由左向右的电流方向，大拇指指向**上方**，所以左侧线圈上端即 A 端为 **N 极**。"], why: "同时用右手握住右侧螺线管，四指顺正面电流向左，拇指向下，可知右侧线圈上端为 S 极。U 形铁芯两端正好一 N 一 S，共同吸引上方衔铁。" }
  ],
  pitfalls: ["看清电源符号：这道题的电源长线在下面、短线在上面，正极在下端，不要习惯性地把上端当成正极。", "判断磁极一定要用**右手**，并且一定要顺着导线看清左侧线圈正面电流是向右还是向左。"]
},

"21": {
  keys: [
    { q: "可以通过刷卡闭合“感应开关”，接通供水电动机取水", m: "只闭合“感应开关” $\\text{S}_1$，供水电动机 M 就能工作。", at: [[1, "只闭合“感应开关” $\\text{S}_1$ 能让供水电动机工作"]] },
    { q: "也可以通过投币闭合“投币开关”，接通同一供水电动机取水", m: "只闭合“投币开关” $\\text{S}_2$，同一台电动机 M 也能工作，两开关互不影响，应并联。", at: [[1, "只闭合“投币开关” $\\text{S}_2$ 也能让同一台电动机工作"]] },
    { q: "电源用两脚插头符号", m: "电路图左侧电源位置画两条带加粗插脚的平行线，不要画成干电池符号。", at: [[2, "左侧按要求画两脚插头符号"]] },
    { goal: true, q: "完成该售水机的电路图", m: "两个开关并联后再与电动机串联接入两脚插头电源。" }
  ],
  crux: 1,
  answer: "将“感应开关” $\\text{S}_1$ 与“投币开关” $\\text{S}_2$ 并联后，再与供水电动机 M 串联接入两脚插头电源（如图）。",
  knowledge: [
    { name: "开关并联控制同一用电器", content: "如果两个开关中闭合任意一个都能让同一用电器工作（“或者”关系），说明这两个开关应并联，再与该用电器串联接入电源。" }
  ],
  idea: "“刷卡可以取水，投币也可以取水”是“或者”关系：两个开关各走一条支路并联，然后一起串进供水电动机 M 所在的干路。",
  figures: [
    {
      svg: figQ21,
      caption: "自动售水机电路图：两开关并联后再与电动机 M 串联",
      legend: [
        { color: "#2563eb", style: "solid", label: "干路中的供水电动机 M" },
        { color: "#e11d48", style: "solid", label: "并联的“感应开关” $\\text{S}_1$ 与“投币开关” $\\text{S}_2$" }
      ]
    }
  ],
  steps: [
    { title: "确定开关与电动机的连接方式", work: ["只闭合“感应开关” $\\text{S}_1$ 能让供水电动机工作，只闭合“投币开关” $\\text{S}_2$ 也能让同一台电动机工作，说明 $\\text{S}_1$ 与 $\\text{S}_2$ 互不影响，两个开关应**并联**。", "两个开关控制的是同一台供水电动机 M，所以把并联后的两开关整体与电动机 M **串联**。"] },
    { title: "规范画出电路图", work: ["在虚线框内，左侧按要求画两脚插头符号作为电源；干路画圆圈内标“M”的电动机符号；两条并联支路分别画开关 $\\text{S}_1$（感应开关）和 $\\text{S}_2$（投币开关），导线分支交点处画实心黑点。"] }
  ],
  check: "逐一验证：只闭合 $\\text{S}_1$，电流经 M 和 $\\text{S}_1$ 形成通路，取水；只闭合 $\\text{S}_2$，电流经 M 和 $\\text{S}_2$ 形成通路，取水；两开关都断开，电路断路，不供水。全部符合要求。",
  scoring: ["参考分法（共 3 分）：$\\text{S}_1$ 与 $\\text{S}_2$ 并联 1 分；并联开关组与电动机 M 串联 1 分；两脚插头电源符号、交点黑点及标注规范 1 分。"],
  pitfalls: ["把两个开关画成串联。若串联，必须同时刷卡又投币才能出水，与题意不符。", "容易漏看括号里“电源用两脚插头符号”的要求，习惯性画成电池符号会扣分。"]
},

"22": {
  keys: [
    { q: "面板上的开关可以控制三孔插座的通断", m: "开关必须串联在火线与三孔插座右孔之间，这样断开开关时插座彻底不带电。", at: [[1, "把开关的右接线柱连到最上方的火线上"]] },
    { q: "上孔已接地线，右孔已接开关左接线柱", src: "题图乙", m: "观察图乙还空着两个线头：插座左孔的线头和开关右接线柱的线头。", at: [[2, "把插座左孔的线头连到中间的零线上"]] },
    { goal: true, q: "将该电路图连接完整", m: "补画两根导线，交点处画实心黑点。" }
  ],
  crux: 1,
  answer: "将开关右接线柱接在火线上，三孔插座左孔接在零线上（如图）。",
  knowledge: [
    { name: "三孔插座和开关的安全接法", content: "三孔插座遵循“左零右火上接地”：左孔接零线，右孔接火线，上孔接地线。控制插座的开关必须接在火线与右孔之间。" }
  ],
  idea: "先看图乙里已经接好的线（上孔已接地线、右孔已连开关左端），剩下的两个空线头正好按“开关接火线、左孔接零线”补齐。",
  figures: [
    {
      svg: figQ22,
      caption: "家庭电路带开关三孔插座的完整连线图",
      legend: [
        { color: "#e11d48", style: "solid", label: "补画的两根导线：左孔接零线，开关右接线柱接火线" }
      ]
    }
  ],
  steps: [
    { title: "连接开关与火线", work: ["图乙中三孔插座的右孔已经连到了开关的左接线柱，为了保证安全，把开关的右接线柱连到最上方的火线上，在火线连接处画实心黑点。"], why: "开关接在火线上，断开开关后三孔插座就与火线彻底断开，拔插插头或检修时不会触电。" },
    { title: "连接插座左孔与零线", work: ["遵循“左零右火上接地”，图乙中插座上孔已接地线，把插座左孔的线头连到中间的零线上，在零线连接处画实心黑点。"], why: "导线跨过地线或零线但并不连通的地方，不能画黑点。" }
  ],
  scoring: ["参考分法（共 3 分）：开关右端正确接火线 1 分；插座左孔正确接零线 1 分；导线横平竖直、连接点有实心黑点且交叉不相连处无黑点 1 分。"],
  pitfalls: ["把火线和零线接反，使开关串在零线上。那样断开开关后插座右孔仍连着火线，存在触电隐患。", "在跨越其他电源线的交叉处多画黑点，那样会画成火线、零线、地线短路。"]
},

"23": {
  keys: [
    { q: "电阻是100Ω", m: "已知电阻 $R=100\\,\\Omega$。", at: [[1, "$R=100\\,\\Omega$"]] },
    { q: "电流是2A", m: "已知电流 $I=2\\,\\text{A}$。", at: [[1, "$I=2\\,\\text{A}$"]] },
    { q: "在5s内", m: "已知通电时间 $t=5\\,\\text{s}$，单位已是秒，不用换算。", at: [[1, "$t=5\\,\\text{s}$"]] },
    { goal: true, q: "能产生多少热量", m: "已知 $I$、$R$、$t$，直接用焦耳定律 $Q=I^2Rt$。" }
  ],
  crux: 2,
  end: [2, "$Q=I^2Rt=(2\\,\\text{A})^2\\times100\\,\\Omega\\times5\\,\\text{s}=2000\\,\\text{J}$"],
  answer: "2000J",
  knowledge: [
    { name: "焦耳定律", content: "电流通过导体产生的热量 $Q=I^2Rt$，其中 $I$ 是电流（单位 A），$R$ 是电阻（单位 $\\Omega$），$t$ 是通电时间（单位 s），$Q$ 是热量（单位 J）。" }
  ],
  idea: "题干直接给出了电阻、电流和时间三个国际单位的已知量，套用焦耳定律公式一步算出。",
  steps: [
    { title: "列出已知量", work: ["$R=100\\,\\Omega$，$I=2\\,\\text{A}$，$t=5\\,\\text{s}$。"] },
    { title: "代入焦耳定律计算", work: ["由焦耳定律得：$Q=I^2Rt=(2\\,\\text{A})^2\\times100\\,\\Omega\\times5\\,\\text{s}=2000\\,\\text{J}$。", "答：在 5s 内能产生 2000J 的热量。"], why: "计算时注意 $I^2$ 是 $(2\\,\\text{A})^2$，要对电流做平方。" }
  ],
  check: "先算电热器两端电压 $U=IR=2\\,\\text{A}\\times100\\,\\Omega=200\\,\\text{V}$，电热器把电能全部转化为内能，$Q=W=UIt=200\\,\\text{V}\\times2\\,\\text{A}\\times5\\,\\text{s}=2000\\,\\text{J}$，结果一致。",
  scoring: ["参考分法（共 3 分）：写出公式 $Q=I^2Rt$ 得 1 分；正确代入带单位数据得 1 分；算出结果 2000J 得 1 分。"],
  pitfalls: ["忘记把电流平方，误把 $(2\\,\\text{A})^2$ 当成 $2$ 直接相乘，错算成 $1000\\,\\text{J}$。"]
},

"24": {
  keys: [
    { q: "USB接口的输出电压为5V", m: "电源电压 $U=5\\,\\text{V}$ 保持不变。", at: [[1, "$U=5\\,\\text{V}$"]] },
    { q: "R₂电阻为5Ω", m: "加热时 $R_2$ 接入并联支路，用来算通过 $R_2$ 的电流。", at: [[3, "$I_2=\\dfrac{U}{R_2}=\\dfrac{5\\,\\text{V}}{5\\,\\Omega}=1\\,\\text{A}$"]] },
    { q: "只闭合开关S₁时处于保温状态，保温功率为2.5W", m: "只闭合 $\\text{S}_1$ 时电路中只有 $R_1$ 工作，用 $P=UI$ 可求保温电流，再用欧姆定律求 $R_1$。", at: [[1, "$I_1=\\dfrac{P_{\\text{保温}}}{U}=\\dfrac{2.5\\,\\text{W}}{5\\,\\text{V}}=0.5\\,\\text{A}$"]] },
    { q: "开关S₁、S₂均闭合时处于加热状态", m: "$\\text{S}_1$、$\\text{S}_2$ 都闭合时 $R_1$ 与 $R_2$ 并联，互不影响，总电流等于两条支路电流之和。", at: [[3, "$R_1$ 与 $R_2$ 并联"]] },
    { goal: true, q: "杯垫加热时的总电流是多少", m: "依次算出保温电流 $I_1$、电阻 $R_1$、支路电流 $I_2$，再把 $I_1$ 与 $I_2$ 相加。" }
  ],
  crux: 3,
  end: [3, "$I=I_1+I_2=0.5\\,\\text{A}+1\\,\\text{A}=1.5\\,\\text{A}$"],
  answer: "（1）0.5A；（2）10Ω；（3）1.5A",
  knowledge: [
    { name: "电功率与欧姆定律", content: "$P=UI$（求电流用 $I=\\dfrac{P}{U}$）；欧姆定律 $I=\\dfrac{U}{R}$（求电阻用 $R=\\dfrac{U}{I}$）。" },
    { name: "并联电路的特点", content: "并联电路中各支路两端的电压都等于电源电压，各支路互不影响，干路总电流等于各支路电流之和（$I=I_1+I_2$）。" }
  ],
  idea: "先根据简化电路图分清两种开关状态：只闭合 $\\text{S}_1$ 时只有 $R_1$ 接在 5V 电源上；$\\text{S}_1$、$\\text{S}_2$ 都闭合时 $R_1$ 与 $R_2$ 并联在 5V 电源上，再分三问顺序计算。",
  figures: [
    {
      svg: figQ24,
      caption: "电热杯垫两种工作状态对应的等效电路",
      legend: [
        { color: "#2563eb", style: "solid", label: "$R_1$ 所在支路：两种状态下电压都是 5V，电流都是 0.5A" },
        { color: "#e11d48", style: "solid", label: "$R_2$ 所在支路：闭合 $\\text{S}_2$ 后接入，电流为 1A" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：求保温时的电流", work: ["只闭合开关 $\\text{S}_1$ 时，$\\text{S}_2$ 断开，电路中只有电阻 $R_1$ 接入，$R_1$ 两端电压等于电源电压 $U=5\\,\\text{V}$。", "由 $P=UI$ 得保温时电路的电流：$I_1=\\dfrac{P_{\\text{保温}}}{U}=\\dfrac{2.5\\,\\text{W}}{5\\,\\text{V}}=0.5\\,\\text{A}$。"], why: "已知保温功率 2.5W 和电源电压 5V，直接由电功率公式变形求电流。" },
    { title: "第（2）问：求电阻 $R_1$ 的阻值", work: ["由欧姆定律 $I=\\dfrac{U}{R}$ 变形得：$R_1=\\dfrac{U}{I_1}=\\dfrac{5\\,\\text{V}}{0.5\\,\\text{A}}=10\\,\\Omega$。"], why: "保温时只有 $R_1$ 工作，所以 5V 和 0.5A 正好是 $R_1$ 的电压和电流。" },
    { title: "第（3）问：求加热时的总电流", work: ["开关 $\\text{S}_1$、$\\text{S}_2$ 均闭合时，$R_1$ 与 $R_2$ 并联在 5V 电源两端。", "并联电路各支路互不影响，通过 $R_1$ 的电流仍为 $I_1=0.5\\,\\text{A}$。", "通过 $R_2$ 的电流：$I_2=\\dfrac{U}{R_2}=\\dfrac{5\\,\\text{V}}{5\\,\\Omega}=1\\,\\text{A}$。", "加热时的总电流：$I=I_1+I_2=0.5\\,\\text{A}+1\\,\\text{A}=1.5\\,\\text{A}$。", "答：（1）保温时电路的电流是 0.5A；（2）电阻 $R_1$ 的阻值是 10Ω；（3）加热时的总电流是 1.5A。"], why: "并联电路干路电流等于各支路电流之和。" }
  ],
  check: "验算第（2）问：$R_1=\\dfrac{U^2}{P_{\\text{保温}}}=\\dfrac{(5\\,\\text{V})^2}{2.5\\,\\text{W}}=10\\,\\Omega$；验算第（3）问：并联总电阻 $R_{\\text{总}}=\\dfrac{10\\,\\Omega\\times5\\,\\Omega}{10\\,\\Omega+5\\,\\Omega}=\\dfrac{10}{3}\\,\\Omega$，总电流 $I=\\dfrac{5\\,\\text{V}}{\\dfrac{10}{3}\\,\\Omega}=1.5\\,\\text{A}$，全部一致。",
  scoring: ["参考分法（共 7 分）：第（1）问公式、代入及结果共 2 分；第（2）问公式、代入及结果共 2 分；第（3）问求出 $I_2=1\\,\\text{A}$ 得 2 分，求出总电流 $I=1.5\\,\\text{A}$ 得 1 分。"],
  pitfalls: ["第（3）问容易以为闭合 $\\text{S}_2$ 后 $R_1$ 的电流会变。并联电路各支路两端电压始终等于电源电压 5V，只要 $R_1$ 不变，通过 $R_1$ 的电流就一直是 0.5A。"],
  stemIssue: "原卷题干文字称杯垫实物图为“图甲”、内部简化电路为“图乙”，但原图下方标注恰好对调（左侧简化电路标为“甲”，右侧实物图标为“乙”），不影响本题电路分析与计算结果。"
},

"25": {
  keys: [
    { q: "电源电压为12V", m: "总电压 $U=12\\,\\text{V}$ 保持不变，三问都要用到。", at: [[1, "$W=UIt=12\\,\\text{V}\\times0.2\\,\\text{A}\\times60\\,\\text{s}=144\\,\\text{J}$"]] },
    { q: "定值电阻R₀的阻值为30Ω", m: "定值电阻 $R_0=30\\,\\Omega$，知道 $U_0$ 就能算出串联电流。", at: [[3, "$I_0=\\dfrac{U_0}{R_0}=\\dfrac{3\\,\\text{V}}{30\\,\\Omega}=0.1\\,\\text{A}$"]] },
    { q: "电流表示数为0.2A时，通电1分钟", m: "注意把时间 1 分钟先换算成 60 秒，再算电能。", at: [[1, "$t=1\\,\\text{min}=60\\,\\text{s}$"]] },
    { q: "电压表示数为9V时", m: "湿敏电阻 $R$ 两端电压 $U_R=9\\,\\text{V}$，串联时总电压减去 $U_R$ 就是 $U_0$。", at: [[2, "$U_0=U-U_R=12\\,\\text{V}-9\\,\\text{V}=3\\,\\text{V}$"]] },
    { q: "R₀ 与 R 串联，电压表测 R 两端电压", src: "题图乙", m: "先认清电压表并在 $R$ 两端，不是并在 $R_0$ 两端。", at: [[2, "电压表并联在湿敏电阻 $R$ 两端"]] },
    { goal: true, q: "湿敏电阻R阻值是多少", m: "先由 $R_0$ 的电压和阻值求串联电流，再求 $R$。" }
  ],
  crux: 3,
  end: [3, "$R=\\dfrac{U_R}{I_R}=\\dfrac{9\\,\\text{V}}{0.1\\,\\text{A}}=90\\,\\Omega$"],
  answer: "（1）144J；（2）3V；（3）90Ω",
  knowledge: [
    { name: "电功（电能）公式", content: "$W=UIt$，$U$ 用 V、$I$ 用 A、$t$ 必须换算成 s，算出的电能 $W$ 单位是 J。" },
    { name: "串联电路的电压和电流特点", content: "串联电路总电压等于各用电器两端电压之和（$U=U_0+U_R$），各处电流相等（$I_0=I_R$）。" }
  ],
  idea: "由图乙看清 $R_0$ 与湿敏电阻 $R$ 串联、电压表测 $R$ 两端电压。第（1）问先统一时间单位再套 $W=UIt$；第（2）问用串联电压规律求 $U_0$；第（3）问借 $R_0$ 算出串联电流，再求 $R$。",
  figures: [
    {
      svg: figQ25,
      caption: "电压表示数为 9V 时，图乙串联电路中各处的电压与电流",
      legend: [
        { color: "#e11d48", style: "solid", label: "电压表测湿敏电阻 $R$ 两端电压 $U_R=9\\,\\text{V}$" },
        { color: "#2563eb", style: "solid", label: "定值电阻 $R_0$ 两端电压 $U_0=12\\,\\text{V}-9\\,\\text{V}=3\\,\\text{V}$" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：求整个电路消耗的电能", work: ["先统一时间单位：$t=1\\,\\text{min}=60\\,\\text{s}$。", "整个电路消耗的电能：$W=UIt=12\\,\\text{V}\\times0.2\\,\\text{A}\\times60\\,\\text{s}=144\\,\\text{J}$。"], why: "求整个电路消耗的电能，电压用电源电压 12V，电流用电路电流 0.2A，时间换算成秒。" },
    { title: "第（2）问：求 $R_0$ 两端的电压", work: ["由图乙可知，$R_0$ 与湿敏电阻 $R$ 串联，电压表并联在湿敏电阻 $R$ 两端，所以 $U_R=9\\,\\text{V}$。", "根据串联电路的电压规律，$R_0$ 两端的电压：$U_0=U-U_R=12\\,\\text{V}-9\\,\\text{V}=3\\,\\text{V}$。"] },
    { title: "第（3）问：求湿敏电阻 $R$ 的阻值", work: ["通过 $R_0$ 的电流：$I_0=\\dfrac{U_0}{R_0}=\\dfrac{3\\,\\text{V}}{30\\,\\Omega}=0.1\\,\\text{A}$。", "串联电路中电流处处相等，所以通过湿敏电阻 $R$ 的电流 $I_R=I_0=0.1\\,\\text{A}$。", "由欧姆定律得湿敏电阻的阻值：$R=\\dfrac{U_R}{I_R}=\\dfrac{9\\,\\text{V}}{0.1\\,\\text{A}}=90\\,\\Omega$。", "答：（1）通电 1 分钟整个电路消耗的电能是 144J；（2）$R_0$ 两端的电压是 3V；（3）湿敏电阻 $R$ 的阻值是 90Ω。"], why: "注意这一问湿度变了，电流不再是第（1）问的 0.2A，必须用第（2）问的 $U_0=3\\,\\text{V}$ 重新算电流。" }
  ],
  check: "用串联分压比验算：$\\dfrac{R}{R_0}=\\dfrac{U_R}{U_0}=\\dfrac{9\\,\\text{V}}{3\\,\\text{V}}=3$，所以 $R=3\\times30\\,\\Omega=90\\,\\Omega$，结果一致。",
  scoring: ["参考分法（共 6 分）：第（1）问时间换算、公式代入及结果 144J 共 2 分；第（2）问求出 $U_0=3\\,\\text{V}$ 得 2 分；第（3）问求出电流 0.1A 得 1 分，求出 $R=90\\,\\Omega$ 得 1 分。"],
  pitfalls: ["第（1）问直接把 1 分钟当成 1 代入公式，漏掉 $1\\,\\text{min}=60\\,\\text{s}$ 的换算。", "第（3）问直接拿第（1）问的 0.2A 来算 $R$。湿敏电阻阻值会随湿度变化，第（1）问和第（2）（3）问对应的是两种不同湿度下的状态，电流不同。"]
},

"26": {
  keys: [
    { q: "缩短实验时间", m: "在烧杯上盖纸板，主要是防止热气跑掉、减少热量散失，让水更快沸腾。", at: [[1, "减少热量散失"]] },
    { q: "组装实验器材时", m: "要让酒精灯外焰刚好给石棉网加热、温度计玻璃泡浸没水中且不碰底，必须自下而上组装。", at: [[2, "应按照自下而上的顺序安装"]] },
    { q: "液柱在 90℃ 上方第 4 小格", src: "题图乙", m: "图乙温度计 90℃ 到 100℃ 之间分 10 小格，每小格 1℃，读数为 94℃。", at: [[3, "液柱上表面停在 90℃ 上方第 4 小格，示数为 94℃"]] },
    { q: "第 5min 到第 8min 温度保持 98℃", src: "题干表格", m: "水沸腾时继续吸热但温度保持不变，这个不变的温度就是水的沸点。", at: [[5, "从第 5min 开始到第 8min，水温一直稳定在 98℃"]] },
    { goal: true, q: "水的沸点", m: "从数据表格或所画图像中的水平段读出沸点。" }
  ],
  crux: 5,
  answer: "（1）减少热量散失；（2）④②③①；（3）94；（4）在方格纸中描出 0～8min 各数据点并平滑连线（如图）；（5）98；不变",
  knowledge: [
    { name: "液体沸腾的特点", content: "液体沸腾时要不断吸收热量，但温度保持不变，这个不变的温度叫做液体的沸点。气压低于 1 个标准大气压时，水的沸点低于 100℃。" },
    { name: "水沸腾实验器材的组装", content: "应自下而上组装：先放酒精灯，根据外焰高度固定铁圈和石棉网，再放烧杯，最后调整温度计高度使玻璃泡全部浸没在水中且不碰烧杯底和壁。" }
  ],
  idea: "按实验流程逐问作答：先说明纸板作用和自下而上组装顺序，再看清温度计分度值读数，最后按表格逐点描图并由水平段读出沸点。",
  figures: [
    {
      svg: figQ26,
      caption: "第（4）问参考作图：水沸腾前后温度与时间的关系曲线",
      legend: [
        { color: "#e11d48", style: "solid", label: "由表格 0～8min 逐点描出的温度变化曲线" },
        { color: "#2563eb", style: "dashed", label: "第 5min 起图线水平，对应水的沸点 98℃" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：纸板的作用", work: ["烧杯口加盖纸板可以减少热量散失（同时减慢水面蒸发散热），让水更快达到沸点，缩短实验时间。"], why: "纸板上留有小孔是为了让温度计穿过，同时使烧杯内外气压相通。" },
    { title: "第（2）问：组装顺序", work: ["组装实验器材时应按照自下而上的顺序安装：先放④酒精灯，再按酒精灯外焰高度固定②石棉网，接着放上③装水的烧杯（纸板），最后固定①温度计，顺序为 ④②③①。"] },
    { title: "第（3）问：读温度计示数", work: ["图乙温度计 90℃ 到 100℃ 之间共有 10 小格，分度值为 1℃，刻度从下往上增大说明是零上温度；液柱上表面停在 90℃ 上方第 4 小格，示数为 94℃。"] },
    { title: "第（4）问：描点作图", work: ["在图丙方格纸上依次找出表格中 9 个坐标点：（0，90）、（1，92）、（2，94）、（3，96）、（4，97）、（5，98）、（6，98）、（7，98）、（8，98），用实心小圆点标出。", "0～5min 用平滑曲线依次连接各点，5～8min 画成水平直线段（见图解）。"] },
    { title: "第（5）问：读沸点与总结规律", work: ["由表格数据和所画图像可知，从第 5min 开始到第 8min，水温一直稳定在 98℃ 不再升高，说明此时水已经沸腾。", "因此实验中水的沸点为 98℃，水沸腾后继续加热，温度不变。"], why: "沸点 98℃ 低于 100℃，说明当时实验环境的气压低于 1 个标准大气压。" }
  ],
  scoring: ["参考分法（共 7 分）：第（1）问 1 分；第（2）问 1 分；第（3）问 1 分；第（4）问描点准确 1 分、连线平滑合理 1 分；第（5）问每空 1 分。"],
  pitfalls: ["第（2）问把顺序写成自上而下 ①③②④。那样先固定了温度计，最后放酒精灯时会发现火焰高度不合适，还得全部重调。", "第（4）问作图时不要把曲线超过第 8min 乱画到 10min，表格只测到 8min，画到 8min 即可。"]
},

"27": {
  keys: [
    { q: "两节新干电池", m: "电源电压 $U=2\\times1.5\\,\\text{V}=3\\,\\text{V}$，所以电压表选 0～3V 量程即可（原图已接“3”）。", at: [[1, "电源电压为 $3\\,\\text{V}$"]] },
    { q: "电压表“3”已接电流表“−”，变阻器下端接 B", src: "题图甲", m: "缺的两根线是电压表“−”接 $R_x$ 左端、电流表“−”接 $R_x$ 右端；接 B 端时滑片移到最左端 A 阻值最大。", at: [[1, "电压表“3”接线柱已经连到了电流表“−”接线柱"], [2, "下端接的是右侧 B 接线柱"]] },
    { q: "电压表的示数为2.7V", m: "已知待测电阻两端电压 $U=2.7\\,\\text{V}$。", at: [[3, "$R_x=\\dfrac{U}{I}=\\dfrac{2.7\\,\\text{V}}{0.28\\,\\text{A}}\\approx9.6\\,\\Omega$"]] },
    { q: "电流表接“−”和“0.6”，指针在 0.2A 右侧第 4 小格", src: "题图乙", m: "量程 0～0.6A，每小格 0.02A，读数为 0.28A。", at: [[3, "$I=0.2\\,\\text{A}+4\\times0.02\\,\\text{A}=0.28\\,\\text{A}$"]] },
    { q: "电压表的内阻不是无穷大", m: "电压表会有微小电流分流，使图丙中电流表测到的总电流大于通过 $R_x$ 的真实电流。", at: [[4, "会有一小部分电流 $I_{\\text{V}}$ 从电压表流过"]] }
  ],
  crux: 4,
  answer: "（1）将电压表“−”接线柱接在待测电阻 $R_x$ 左端，电流表“−”接线柱接在待测电阻 $R_x$ 右端（如图）；（2）A；（3）0.28；9.6；（4）A",
  knowledge: [
    { name: "伏安法测电阻", content: "用电压表与待测电阻 $R_x$ 并联测电压 $U$，用电流表与 $R_x$ 串联测电流 $I$，再由欧姆定律变形公式 $R_x=\\dfrac{U}{I}$ 算出阻值；闭合开关前滑片应移到阻值最大处保护电路。" },
    { name: "电流表外接法的系统误差", content: "如图丙把电压表直接并联在 $R_x$ 两端、电流表接在干路时，电压表测量值等于 $R_x$ 的真实电压，但电压表自身分流使电流表示数 $I_{\\text{测}}=I_x+I_{\\text{V}}>I_x$，由 $R_{\\text{测}}=\\dfrac{U}{I_{\\text{测}}}$ 可知测得阻值偏小。" }
  ],
  idea: "先对照图丙的电路结构补全图甲的实物连线，再看变阻器下端接哪一端定滑片初始位置，接着读电流表算电阻，最后用电压表分流分析误差。",
  figures: [
    {
      svg: figQ27,
      caption: "第（1）问实物电路完整连线图（黑线为原图已有，红线为补画）",
      legend: [
        { color: "#e11d48", style: "solid", label: "补画的两根导线：①电压表“−”接 $R_x$ 左端；②电流表“−”接 $R_x$ 右端" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：补画两根实物导线", work: ["两节新干电池串联，电源电压为 $3\\,\\text{V}$。观察图甲：电流从电源正极出发经开关进入电流表“0.6”接线柱，且电压表“3”接线柱已经连到了电流表“−”接线柱；$R_x$ 左端已连变阻器左上端，变阻器 B 端已连电源负极。", "为了使电流表与 $R_x$ 串联、电压表并联在 $R_x$ 两端（与图丙一致）并让电流从两表正接线柱流入、负接线柱流出，只需补画两根线：①把电压表“−”接线柱接到 $R_x$ 左端；②把电流表“−”接线柱接到 $R_x$ 右端。"] },
    { title: "第（2）问：闭合开关前滑片位置", work: ["闭合开关前，滑动变阻器应调到阻值最大处以保护电路。", "图甲中滑动变阻器下端接的是右侧 B 接线柱，接入电路的是滑片 P 右侧（P 到 B 之间）的电阻丝。把滑片移到最左端的 **A** 端时，接入的电阻丝最长、阻值最大。"] },
    { title: "第（3）问：读电流并算电阻", work: ["图乙中电流表接“−”和“0.6”接线柱，量程为 0～0.6A，分度值为 0.02A，指针在 0.2A 右侧第 4 小格，所以电流 $I=0.2\\,\\text{A}+4\\times0.02\\,\\text{A}=0.28\\,\\text{A}$。", "此时待测电阻的阻值：$R_x=\\dfrac{U}{I}=\\dfrac{2.7\\,\\text{V}}{0.28\\,\\text{A}}\\approx9.6\\,\\Omega$。"], why: "$2.7\\,\\text{V}\\div0.28\\,\\text{A}\\approx9.64\\,\\Omega$，按题目要求保留一位小数得 $9.6\\,\\Omega$。" },
    { title: "第（4）问：分析图丙的测量误差", work: ["图丙中，电压表直接并联在 $R_x$ 两端，所以电压表测量值等于 $R_x$ 两端的实际电压，排除 C、D。", "因为电压表的内阻（电压表自身的电阻）不是无穷大，会有一小部分电流 $I_{\\text{V}}$ 从电压表流过。电流表接在并联部分之外，测的是通过 $R_x$ 和电压表的总电流，即 $I_{\\text{测}}=I_x+I_{\\text{V}}>I_x$（电流表测量值比通过 $R_x$ 的实际电流偏大），排除 B。", "由 $R_{\\text{测}}=\\dfrac{U}{I_{\\text{测}}}$ 可知，分子准确、分母偏大，所以测得的 $R_x$ 数值偏小，第（4）问填 **A**。"] }
  ],
  check: "代入估算检验第（3）问：$0.28\\,\\text{A}\\times9.6\\,\\Omega=2.688\\,\\text{V}\\approx2.7\\,\\text{V}$，计算无误。",
  scoring: ["参考分法（共 6 分）：第（1）问每根线 1 分共 2 分；第（2）问 1 分；第（3）问每空 1 分共 2 分；第（4）问 1 分。"],
  pitfalls: ["第（3）问容易看错小格把 0.28A 读成 0.24A 或读成大量程的 1.4A。先看接入的“0.6”接线柱，再数 0.2 到 0.4 之间分 10 格、每格 0.02A。", "第（4）问中，因为电阻是电压除以电流，电流测大了（分母变大），算出的电阻值反而偏小，不要把大小关系弄反。"]
},

"28": {
  keys: [
    { q: "灵敏电流计的指针偏转时", m: "电路中产生了感应电流，提供电能的导体棒 ab 就是这个电路的电源。", at: [[1, "导体棒 ab 在电路中提供电能，相当于电源"]] },
    { q: "第 1、2 次开关断开不偏转，第 5、6 次竖直运动不偏转", src: "题干表格", m: "说明产生感应电流同时需要两个条件：电路闭合，且导体做切割磁感线运动。", at: [[2, "电路必须是闭合的"]] },
    { q: "第 3 次向左切割向右偏，第 4 次向右切割向左偏", src: "题干表格", m: "磁场方向不变，只改变导体运动方向，指针偏转方向就反向。", at: [[3, "感应电流的方向与导体切割磁感线的运动方向有关"]] },
    { q: "运动方向和条形磁铁的运动方向相同", m: "铝不是磁性材料不会被磁铁直接吸或推，铝环受力运动说明环内产生了感应电流，从而与磁铁发生磁相互作用。", at: [[4, "闭合铝环中产生了（感应）电流"]] }
  ],
  crux: 3,
  answer: "（1）导体棒 ab；（2）闭合；（3）方向与导体（切割磁感线）的运动方向有关；（4）（感应）电流",
  knowledge: [
    { name: "电磁感应现象", content: "闭合电路的一部分导体在磁场中做切割磁感线运动时，导体中就会产生感应电流。感应电流的方向与磁场方向和导体切割磁感线的运动方向有关。" },
    { name: "通电导体在磁场中受力", content: "铝是非磁性材料，本身不会被磁铁吸引；但闭合铝环中产生感应电流后，通电铝环会在磁场中受到力的作用（或自身产生磁场与条形磁铁相互作用）而运动。" }
  ],
  idea: "用控制变量法对比表格中各次实验的异同：1、2 与 3、4 比开关状态，3、4 与 5、6 比是否切割磁感线，3 与 4 单独比运动方向；第（4）问结合铝环闭合且非磁性来推理。",
  steps: [
    { title: "第（1）问：找电路中的电源", work: ["灵敏电流计指针偏转说明电路中有电流。在图甲的电磁感应装置中，导体棒 ab 做切割磁感线运动时把机械能转化为电能，导体棒 ab 在电路中提供电能，相当于电源。"] },
    { title: "第（2）问：归纳产生感应电流的条件", work: ["比较表格第 1、2 次（开关断开，不偏转）与第 3、4 次（开关闭合，偏转）可知，电路必须是闭合的。", "再比较第 3、4 次（左右切割磁感线，偏转）与第 5、6 次（竖直上下顺着磁感线运动，不偏转）可知，导体必须做切割磁感线运动。因此填“闭合”。"] },
    { title: "第（3）问：比较第 3、4 次实验", work: ["第 3、4 次实验中，开关都闭合且蹄形磁体的磁场方向（上 N 下 S）没有改变；第 3 次导体向左切割磁感线，指针向右偏转；第 4 次导体向右切割磁感线，指针向左偏转。", "指针偏转方向相反说明电流方向相反，由此得出：感应电流的方向与导体切割磁感线的运动方向有关。"] },
    { title: "第（4）问：分析铝环运动的原因", work: ["铝不是铁、钴、镍等磁性材料，不会直接被磁铁吸引或排斥。", "当条形磁铁靠近闭合的轻质铝环时，铝环相对磁铁做切割磁感线运动，闭合铝环中产生了（感应）电流；通电铝环周围产生磁场，与条形磁铁之间发生排斥作用，所以铝环顺着条形磁铁的运动方向远离磁铁。"] }
  ],
  scoring: ["参考分法（共 5 分）：第（1）问 1 分；第（2）问 1 分；第（3）问 2 分；第（4）问 1 分。"],
  pitfalls: ["第（3）问只写“与运动方向有关”而漏掉“方向”二字（题干前面只有“感应电流的”），务必写完整“方向与导体（切割磁感线）的运动方向有关”。", "第（4）问容易误以为铝像铁一样会被磁铁直接吸住。铝是非磁性材料，只有闭合产生感应电流后才会与磁铁产生相互作用。"]
}
} };
})();
