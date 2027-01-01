/* 2025年9月济南市历城区唐冶中学九年级上学期月考物理真题卷（2025-2026学年） · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${(-10 * s).toFixed(1)},${(-4.2 * s).toFixed(1)} L${(-10 * s).toFixed(1)},${(4.2 * s).toFixed(1)} z" fill="${c || INK}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r, c) => {
  const d = +(r * 0.707).toFixed(1);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>` +
    `<path d="M${(cx - d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx + d).toFixed(1)},${(cy + d).toFixed(1)} M${(cx + d).toFixed(1)},${(cy - d).toFixed(1)} L${(cx - d).toFixed(1)},${(cy + d).toFixed(1)}" fill="none" stroke="${c || INK}" stroke-width="1.6"/>`;
};
const meter = (cx, cy, r, lbl, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c || INK}" stroke-width="1.8"/>${tx(cx, cy + 5.5, lbl, c || INK, 15, "middle")}`;

/* 第 5 题：金属棒连接验电器 A、B 时自由电子移动方向与瞬间电流方向 */
const figQ5 = svg(440, 224, [
  /* 验电器 A（左，原不带电，失去部分电子后张角变大） */
  `<circle cx="105" cy="74" r="10" fill="${INK}" fill-opacity="0.12" stroke="${INK}" stroke-width="1.8"/>`,
  `<path d="M105,84 V142 M105,140 L94,162 M105,140 L116,162" ${W}/>`,
  `<circle cx="105" cy="144" r="34" fill="none" stroke="${INK}" stroke-width="1.8"/>`,
  `<path d="M84,178 L78,192 H132 L126,178 Z" fill="${INK}" fill-opacity="0.10" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`,
  tx(58, 150, "A", INK, 17, "middle"),
  tx(105, 212, "验电器 A（原不带电）", INK, 13, "middle"),
  /* 验电器 B（右，原带正电，得到部分电子后张角变小） */
  `<circle cx="335" cy="74" r="10" fill="${INK}" fill-opacity="0.12" stroke="${INK}" stroke-width="1.8"/>`,
  `<path d="M335,84 V142 M335,140 L321,162 M335,140 L349,162" ${W}/>`,
  `<circle cx="335" cy="144" r="34" fill="none" stroke="${INK}" stroke-width="1.8"/>`,
  `<path d="M314,178 L308,192 H362 L356,178 Z" fill="${INK}" fill-opacity="0.10" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`,
  tx(382, 150, "B", INK, 17, "middle"),
  tx(353, 78, "+", INK, 15, "middle"),
  tx(335, 212, "验电器 B（原带正电）", INK, 13, "middle"),
  /* 带绝缘柄的金属棒 */
  `<rect x="92" y="57" width="256" height="7" rx="3.5" fill="${INK}" fill-opacity="0.16" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="214" y="29" width="12" height="28" rx="4" fill="${INK}" fill-opacity="0.28" stroke="${INK}" stroke-width="1.6"/>`,
  tx(220, 20, "绝缘柄", INK, 13.5, "middle"),
  /* 自由电子移动方向（蓝：由 A 到 B） */
  `<line x1="156" y1="106" x2="274" y2="106" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round"/>`,
  head(284, 106, 0, BLUE, 1.0),
  tx(220, 95, "自由电子移动方向", BLUE, 13.5, "middle"),
  /* 瞬间电流方向（红：由 B 到 A） */
  `<line x1="284" y1="146" x2="166" y2="146" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>`,
  head(156, 146, 180, RED, 1.0),
  tx(220, 166, "瞬间电流方向", RED, 13.5, "middle")
].join(""));

/* 第 7 题：闭合 S 断开 S₁ 与同时闭合 S、S₁ 电流路径对比（电源左长细正极、右短粗负极，与原图一致） */
const figQ7 = svg(460, 224, [
  /* ===== 左图：闭合 S、断开 S₁（两灯串联，均发光） ===== */
  /* 串联主路径（红）：电源正极(122,46) -> 闭合S -> (28,46) -> L₂(28,122) -> (28,178) -> (208,178) -> (208,46) -> L₁(172,46) -> 电源负极(130,46) */
  `<path d="M122,46 H28 V108 M28,136 V178 H208 V46 H186 M158,46 H130" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(28, 122, 14, RED),
  lamp(172, 46, 14, RED),
  /* 电源（左长细正极 x=122，右短粗负极 x=130） */
  `<line x1="122" y1="32" x2="122" y2="60" stroke="${INK}" stroke-width="1.8"/>`,
  `<line x1="130" y1="38" x2="130" y2="54" stroke="${INK}" stroke-width="4.2"/>`,
  tx(112, 30, "+", INK, 13, "middle"),
  tx(140, 30, "−", INK, 13, "middle"),
  /* 闭合的 S */
  dot(46, 46, 2.8, RED), dot(72, 46, 2.8, RED),
  tx(59, 30, "S（闭合）", RED, 12, "middle"),
  /* 断开的 S₁ 支路（黑） */
  `<path d="M92,46 V114 H132 M162,114 H208" ${W}/>`,
  `<line x1="132" y1="114" x2="158" y2="100" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
  dot(132, 114, 2.8, INK), dot(162, 114, 2.8, INK),
  dot(92, 46, 3.2, INK), dot(208, 114, 3.2, INK),
  /* 电流箭头（红） */
  head(104, 46, 180, RED, 0.85),
  head(28, 86, 90, RED, 0.85),
  head(122, 178, 0, RED, 0.85),
  head(208, 82, -90, RED, 0.85),
  tx(54, 127, "L₂", RED, 14, "middle"),
  tx(172, 77, "L₁", RED, 14, "middle"),
  tx(147, 134, "S₁（断开）", INK, 12.5, "middle"),
  tx(118, 208, "闭合 S、断开 S₁：两灯串联都亮", INK, 13, "middle"),

  /* ===== 右图：同时闭合 S、S₁（L₂ 被 S₁ 短路不亮，仅 L₁ 亮） ===== */
  /* 被短路的 L₂ 支路（蓝虚线） */
  `<path d="M316,46 H252 V108 M252,136 V178 H432 V114" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(252, 122, 14, BLUE),
  dot(270, 46, 2.8, BLUE), dot(296, 46, 2.8, BLUE),
  /* 实际电流路径（红）：电源正极(346,46) -> (316,46) -> (316,114) -> 闭合 S₁ -> (432,114) -> (432,46) -> L₁(396,46) -> 电源负极(354,46) */
  `<path d="M346,46 H316 V114 H432 V46 H410 M382,46 H354" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(396, 46, 14, RED),
  /* 电源（左长细正极 x=346，右短粗负极 x=354） */
  `<line x1="346" y1="32" x2="346" y2="60" stroke="${INK}" stroke-width="1.8"/>`,
  `<line x1="354" y1="38" x2="354" y2="54" stroke="${INK}" stroke-width="4.2"/>`,
  tx(336, 30, "+", INK, 13, "middle"),
  tx(364, 30, "−", INK, 13, "middle"),
  dot(356, 114, 2.8, RED), dot(386, 114, 2.8, RED),
  dot(316, 46, 3.2, INK), dot(432, 114, 3.2, INK),
  /* 电流箭头（红） */
  head(328, 46, 180, RED, 0.85),
  head(316, 84, 90, RED, 0.85),
  head(374, 114, 0, RED, 0.85),
  head(432, 82, -90, RED, 0.85),
  tx(283, 30, "S（闭合）", BLUE, 12, "middle"),
  tx(278, 127, "L₂", BLUE, 14, "middle"),
  tx(396, 77, "L₁", RED, 14, "middle"),
  tx(371, 134, "S₁（闭合）", RED, 12.5, "middle"),
  tx(342, 168, "L₂ 被短路，无电流", BLUE, 12.5, "middle"),
  tx(342, 208, "同时闭合 S、S₁：L₂ 不亮", INK, 13, "middle")
].join(""));

/* 第 8 题：实物图对应的等效电路图（电源左负极、右正极，与原实物图完全一致） */
const figQ8 = svg(460, 228, [
  /* ===== 左图：只闭合 S₁、S₂ 断开（L₁、L₂ 串联，两灯都亮） ===== */
  /* 电流路径（红）：电源正极(118,40) -> (198,40) -> L₂(198,90) -> (198,138) -> L₁(114,138) -> (32,138) -> S₁(32,90) -> (32,40) -> 电源负极(110,40) */
  `<path d="M118,40 H198 V76 M198,104 V138 H128 M100,138 H32 V40 H110" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(198, 90, 14, RED),
  lamp(114, 138, 14, RED),
  /* 电源（左短粗负极 x=110，右长细正极 x=118） */
  `<line x1="110" y1="32" x2="110" y2="48" stroke="${INK}" stroke-width="4.2"/>`,
  `<line x1="118" y1="26" x2="118" y2="54" stroke="${INK}" stroke-width="1.8"/>`,
  tx(98, 28, "−", INK, 13, "middle"),
  tx(130, 28, "+", INK, 13, "middle"),
  /* 闭合的 S₁ */
  dot(32, 76, 2.8, RED), dot(32, 104, 2.8, RED),
  /* 断开的 S₂（并联在 L₁ 两端） */
  `<path d="M68,138 V178 H98 M130,178 H160 V138" ${W}/>`,
  `<line x1="98" y1="178" x2="126" y2="164" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
  dot(98, 178, 2.8, INK), dot(130, 178, 2.8, INK),
  dot(68, 138, 3.2, INK), dot(160, 138, 3.2, INK),
  /* 电流箭头（红） */
  head(164, 40, 0, RED, 0.85),
  head(198, 124, 90, RED, 0.85),
  head(82, 138, 180, RED, 0.85),
  head(32, 58, -90, RED, 0.85),
  tx(16, 95, "S₁", RED, 14, "middle"),
  tx(174, 95, "L₂", RED, 14, "middle"),
  tx(114, 118, "L₁", RED, 14, "middle"),
  tx(114, 196, "S₂（断开）", INK, 12.5, "middle"),
  tx(115, 218, "只闭合 S₁：L₁、L₂ 都亮", INK, 13, "middle"),

  /* ===== 右图：再闭合 S₂（L₁ 被 S₂ 短路不亮，仅 L₂ 亮） ===== */
  /* 被短路的 L₁ 支路（蓝虚线） */
  `<path d="M298,138 H330 M358,138 H390" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="5 4" stroke-linecap="round"/>`,
  lamp(344, 138, 14, BLUE),
  /* 实际电流路径（红）：电源正极(348,40) -> L₂(428,90) -> (390,138) -> (390,178) -> 闭合 S₂ -> (298,178) -> (298,138) -> S₁(262,90) -> 电源负极(340,40) */
  `<path d="M348,40 H428 V76 M428,104 V138 H390 V178 H298 V138 H262 V40 H340" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  lamp(428, 90, 14, RED),
  /* 电源（左短粗负极 x=340，右长细正极 x=348） */
  `<line x1="340" y1="32" x2="340" y2="48" stroke="${INK}" stroke-width="4.2"/>`,
  `<line x1="348" y1="26" x2="348" y2="54" stroke="${INK}" stroke-width="1.8"/>`,
  tx(328, 28, "−", INK, 13, "middle"),
  tx(360, 28, "+", INK, 13, "middle"),
  dot(262, 76, 2.8, RED), dot(262, 104, 2.8, RED),
  dot(328, 178, 2.8, RED), dot(360, 178, 2.8, RED),
  dot(298, 138, 3.2, INK), dot(390, 138, 3.2, INK),
  /* 电流箭头（红） */
  head(394, 40, 0, RED, 0.85),
  head(428, 124, 90, RED, 0.85),
  head(342, 178, 180, RED, 0.85),
  head(262, 58, -90, RED, 0.85),
  tx(246, 95, "S₁", RED, 14, "middle"),
  tx(404, 95, "L₂", RED, 14, "middle"),
  tx(344, 116, "L₁ 被短路", BLUE, 12.5, "middle"),
  tx(344, 196, "S₂（闭合）", RED, 12.5, "middle"),
  tx(345, 218, "再闭合 S₂：L₁ 熄灭不亮", INK, 13, "middle")
].join(""));

/* 第 9 题：冰熔化到水沸腾的温度—时间图像关键段解析 */
const q9x = (t) => 64 + t * 14.5;
const q9y = (T) => 154 - T * 1.02;
const figQ9 = svg(440, 232, [
  /* 坐标轴与非水平段（黑） */
  `<g ${W}><path d="M64,210 V22 M64,154 H396"/><path d="M${q9x(0)},${q9y(-40)} L${q9x(2)},${q9y(0)} M${q9x(8)},${q9y(0)} L${q9x(14.5)},${q9y(100)}" stroke-width="2.2"/></g>`,
  /* 沸点辅助线（蓝虚线） */
  `<line x1="64" y1="${q9y(100)}" x2="${q9x(14.5)}" y2="${q9y(100)}" fill="none" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
  /* BC 熔化段（红）与 DE 沸腾段（蓝） */
  `<line x1="${q9x(2)}" y1="${q9y(0)}" x2="${q9x(8)}" y2="${q9y(0)}" stroke="${RED}" stroke-width="3.2" stroke-linecap="round"/>`,
  `<line x1="${q9x(14.5)}" y1="${q9y(100)}" x2="${q9x(20.5)}" y2="${q9y(100)}" stroke="${BLUE}" stroke-width="3.2" stroke-linecap="round"/>`,
  /* 熔化用时双箭头（红） */
  `<path d="M${q9x(2)},178 V200 M${q9x(8)},178 V200" fill="none" stroke="${RED}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
  `<line x1="${q9x(2) + 8}" y1="194" x2="${q9x(8) - 8}" y2="194" stroke="${RED}" stroke-width="1.8"/>`,
  head(q9x(2) + 2, 194, 180, RED, 0.72),
  head(q9x(8) - 2, 194, 0, RED, 0.72),
  /* 坐标箭头与刻度 */
  head(64, 16, -90, INK), head(402, 154, 0, INK),
  [2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((t) => `<line x1="${q9x(t)}" y1="154" x2="${q9x(t)}" y2="148" stroke="${INK}" stroke-width="1.4"/>`).join(""),
  dot(q9x(2), q9y(0), 3.6, RED), dot(q9x(8), q9y(0), 3.6, RED), dot(q9x(14.5), q9y(100), 3.6, BLUE),
  tx(56, q9y(-40) + 4, "−40", INK, 13, "end"),
  tx(56, q9y(0) + 4, "0", INK, 13, "end"),
  tx(56, q9y(100) + 4, "100", BLUE, 13, "end"),
  tx(q9x(2), 172, "2", RED, 13, "middle"),
  tx(q9x(8), 172, "8", RED, 13, "middle"),
  tx(q9x(14), 172, "14", INK, 13, "middle"),
  tx(q9x(20), 172, "20", INK, 13, "middle"),
  tx(76, 26, "温度/℃", INK, 14.5),
  tx(392, 176, "时间/min", INK, 14, "middle"),
  it(74, q9y(-40) + 6, "A", INK, 14),
  it(q9x(2) - 4, 144, "B", RED, 14, "middle"),
  it(q9x(8) - 4, 144, "C", RED, 14, "middle"),
  it(q9x(14.5), 42, "D", BLUE, 14, "middle"),
  it(q9x(20.5), 42, "E", BLUE, 14, "middle"),
  tx(134, 112, "BC：熔化吸热", RED, 12.5, "middle"),
  tx(134, 129, "温度不变，内能增大", RED, 12.5, "middle"),
  tx(136, 217, "8 − 2 = 6 min", RED, 12.5, "middle"),
  tx(346, 74, "DE：沸腾吸热", BLUE, 12.5, "middle"),
  tx(346, 91, "沸点 100℃", BLUE, 12.5, "middle")
].join(""));

/* 第 10 题：由实物图追踪电流路径画出等效电路图（电源左负极、右正极，与原实物图一致） */
const figQ10 = svg(430, 224, [
  /* 干路（黑）：电源正极(146,184) -> 闭合开关 S(268,184) -> (366,184) -> 右分支点(366,112)；左汇合点(64,112) -> (64,184) -> 电源负极(136,184) */
  `<g ${W}><path d="M146,184 H366 V112 M64,112 V184 H136"/></g>`,
  /* 电源（左短粗负极 x=136，右长细正极 x=146） */
  `<line x1="136" y1="175" x2="136" y2="193" stroke="${INK}" stroke-width="4.4"/>`,
  `<line x1="146" y1="168" x2="146" y2="200" stroke="${INK}" stroke-width="1.8"/>`,
  tx(124, 174, "−", INK, 14, "middle"),
  tx(158, 174, "+", INK, 14, "middle"),
  dot(252, 184, 3, INK), dot(286, 184, 3, INK),
  tx(269, 206, "S（干路开关）", INK, 13.5, "middle"),
  /* 干路电流箭头（黑） */
  head(216, 184, 0, INK, 0.85),
  head(366, 144, -90, INK, 0.85),
  head(64, 152, 90, INK, 0.85),
  head(100, 184, 0, INK, 0.85),
  /* 上支路（红）：右分支点(366,112) -> (366,46) -> 电流表 A(278,46) -> L₁(152,46) -> (64,46) -> 左汇合点(64,112) */
  `<path d="M366,112 V46 H294 M262,46 H168 M136,46 H64 V112" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`,
  meter(278, 46, 16, "A", RED),
  lamp(152, 46, 16, RED),
  head(366, 76, -90, RED, 0.85),
  head(214, 46, 180, RED, 0.85),
  head(64, 82, 90, RED, 0.85),
  tx(302, 34, "+", RED, 13, "middle"),
  tx(254, 34, "−", RED, 13, "middle"),
  tx(152, 22, "L₁", RED, 15, "middle"),
  tx(278, 22, "测 L₁ 电流", RED, 13, "middle"),
  /* 下支路（蓝）：右分支点(366,112) -> L₂(215,112) -> 左汇合点(64,112) */
  `<path d="M366,112 H231 M199,112 H64" fill="none" stroke="${BLUE}" stroke-width="2.3" stroke-linecap="round"/>`,
  lamp(215, 112, 16, BLUE),
  head(308, 112, 180, BLUE, 0.85),
  head(128, 112, 180, BLUE, 0.85),
  tx(215, 146, "L₂", BLUE, 15, "middle"),
  /* 节点圆点 */
  dot(64, 112, 3.6, INK), dot(366, 112, 3.6, INK)
].join(""));

/* 第 20 题（作图题）：由实物图画出的标准电路图（电源左负极、右正极，与原实物图及参考图一致） */
const figQ20 = svg(420, 236, [
  `<g ${W}>`,
    /* 外框干路与两条支路导线，首尾严丝合缝并在元件/开关端点处断开 */
    `<path d="M204,40 H70 V192 H138 M170,192 H247 M289,192 H350 V40 H216"/>`,
    `<path d="M70,116 H138 M170,116 H247 M289,116 H350"/>`,
    /* 开关 S₁、S₂ 刀片与空心接线端 */
    `<line x1="252.5" y1="114.5" x2="284" y2="99"/>`,
    `<circle cx="250" cy="116" r="3.2"/><circle cx="286" cy="116" r="3.2"/>`,
    `<line x1="252.5" y1="190.5" x2="284" y2="175"/>`,
    `<circle cx="250" cy="192" r="3.2"/><circle cx="286" cy="192" r="3.2"/>`,
  `</g>`,
  /* 电源（左短粗负极 x=204，右长细正极 x=216） */
  `<line x1="204" y1="30" x2="204" y2="50" stroke="${INK}" stroke-width="4.4"/>`,
  `<line x1="216" y1="22" x2="216" y2="58" stroke="${INK}" stroke-width="1.8"/>`,
  lamp(154, 116, 16, INK),
  lamp(154, 192, 16, INK),
  dot(70, 116, 3.8, INK), dot(350, 116, 3.8, INK),
  tx(192, 30, "−", INK, 14, "middle"),
  tx(228, 30, "+", INK, 14, "middle"),
  tx(154, 150, "L₁", INK, 16, "middle"),
  tx(268, 144, "S₁", INK, 16, "middle"),
  tx(154, 226, "L₂", INK, 16, "middle"),
  tx(268, 220, "S₂", INK, 16, "middle")
].join(""));

/* 第 21 题（作图题）：根据图甲电路图连接图乙实物图（电源左负右正，导线不交叉） */
const figQ21 = svg(420, 292, [
  /* 电池盒（顶中，左 − 右 +） */
  `<rect x="132" y="50" width="156" height="14" rx="2" fill="${INK}" fill-opacity="0.10" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="154" y="28" width="56" height="20" rx="2" fill="${INK}" fill-opacity="0.18" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="210" y="28" width="56" height="20" rx="2" fill="${INK}" fill-opacity="0.18" stroke="${INK}" stroke-width="1.6"/>`,
  `<line x1="154" y1="24" x2="154" y2="50" stroke="${INK}" stroke-width="2"/>`,
  `<line x1="266" y1="24" x2="266" y2="50" stroke="${INK}" stroke-width="2"/>`,
  tx(134, 38, "−", INK, 16, "middle"),
  tx(286, 38, "+", INK, 16, "middle"),
  /* 灯泡 L₁（左中） */
  `<rect x="74" y="152" width="80" height="14" rx="2" fill="${INK}" fill-opacity="0.10" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="106" y="142" width="16" height="10" fill="${INK}" fill-opacity="0.22" stroke="${INK}" stroke-width="1.5"/>`,
  `<circle cx="114" cy="128" r="14" fill="none" stroke="${INK}" stroke-width="1.6"/>`,
  `<path d="M109,142 L111,130 Q114,124 117,130 L119,142" fill="none" stroke="${INK}" stroke-width="1.2"/>`,
  tx(144, 122, "L₁", INK, 16, "middle"),
  /* 开关 S（右中） */
  `<rect x="280" y="152" width="84" height="14" rx="2" fill="${INK}" fill-opacity="0.10" stroke="${INK}" stroke-width="1.6"/>`,
  `<path d="M306,152 V143 M338,152 V141" stroke="${INK}" stroke-width="2"/>`,
  `<line x1="306" y1="143" x2="344" y2="124" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  tx(310, 122, "S", INK, 16, "middle"),
  /* 灯泡 L₂（下中） */
  `<rect x="170" y="252" width="80" height="14" rx="2" fill="${INK}" fill-opacity="0.10" stroke="${INK}" stroke-width="1.6"/>`,
  `<rect x="202" y="242" width="16" height="10" fill="${INK}" fill-opacity="0.22" stroke="${INK}" stroke-width="1.5"/>`,
  `<circle cx="210" cy="228" r="14" fill="none" stroke="${INK}" stroke-width="1.6"/>`,
  `<path d="M205,242 L207,230 Q210,224 213,230 L215,242" fill="none" stroke="${INK}" stroke-width="1.2"/>`,
  tx(240, 222, "L₂", INK, 16, "middle"),
  /* 干路导线（红）：电源 + -> S 右接线柱；电源 − -> L₁ 左接线柱 */
  `<path d="M276,46 C358,34 392,92 352,148" fill="none" stroke="${RED}" stroke-width="2.5" stroke-linecap="round"/>`,
  `<path d="M144,46 C62,34 28,92 84,148" fill="none" stroke="${RED}" stroke-width="2.5" stroke-linecap="round"/>`,
  /* 并联支路导线（蓝）：S 左 -> L₁ 右；S 左 -> L₂ 右；L₂ 左 -> L₁ 左 */
  `<path d="M292,148 Q217,120 142,148" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/>`,
  `<path d="M292,148 C274,147 268,156 266,192 C264,226 256,244 238,248" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/>`,
  `<path d="M84,148 C62,147 56,156 58,194 C60,238 116,244 182,248" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round"/>`,
  /* 接线柱实心圆点 */
  [[144, 46], [276, 46], [84, 148], [142, 148], [292, 148], [352, 148], [182, 248], [238, 248]].map(([x, y]) => dot(x, y, 4.2, INK)).join("")
].join(""));

/* 第 24 题：冰的熔化图像（图丙）关键读点与斜率对比 */
const q24x = (t) => 64 + t * 11.4;
const q24y = (T) => 142 - T * 6.0;
const figQ24 = svg(436, 232, [
  /* 坐标轴与 AB、CD 段（黑） */
  `<g ${W}><path d="M64,210 V22 M64,142 H396"/><path d="M${q24x(0)},${q24y(-10)} L${q24x(5)},${q24y(0)} M${q24x(15)},${q24y(0)} L${q24x(27.5)},${q24y(12.5)}" stroke-width="2.2"/></g>`,
  /* BC 熔化段（红） */
  `<line x1="${q24x(5)}" y1="${q24y(0)}" x2="${q24x(15)}" y2="${q24y(0)}" stroke="${RED}" stroke-width="3.2" stroke-linecap="round"/>`,
  /* 辅助读点线（蓝虚线）：第 7 min 与 D 点 (25 min, 10℃) */
  `<path d="M${q24x(7)},110 V142 M64,${q24y(10)} H${q24x(25)} V142" fill="none" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
  head(64, 16, -90, INK), head(402, 142, 0, INK),
  [5, 10, 15, 20, 25].map((t) => `<line x1="${q24x(t)}" y1="142" x2="${q24x(t)}" y2="136" stroke="${INK}" stroke-width="1.4"/>`).join(""),
  dot(q24x(5), q24y(0), 3.6, RED), dot(q24x(15), q24y(0), 3.6, RED), dot(q24x(7), q24y(0), 4.2, BLUE), dot(q24x(25), q24y(10), 3.8, BLUE),
  tx(56, q24y(-10) + 4, "−10", INK, 13, "end"),
  tx(56, q24y(0) + 4, "0", INK, 13, "end"),
  tx(56, q24y(10) + 4, "10", BLUE, 13, "end"),
  [5, 10, 15, 20, 25].map((t) => tx(q24x(t), 160, t, (t === 5 || t === 15) ? RED : (t === 25 ? BLUE : INK), 13, "middle")).join(""),
  tx(76, 26, "温度/℃", INK, 14.5),
  tx(390, 164, "时间/min", INK, 14, "middle"),
  it(74, q24y(-10) + 12, "A", INK, 14),
  it(q24x(5) - 6, 132, "B", RED, 14, "middle"),
  it(q24x(15) - 6, 132, "C", RED, 14, "middle"),
  it(q24x(25) + 12, q24y(10) + 14, "D", BLUE, 14),
  tx(152, 104, "第 7 min：固液共存态", BLUE, 12.5, "middle"),
  tx(184, 180, "BC：熔化段（5～15 min）", RED, 12.5, "middle"),
  tx(198, 208, "AB：5 min 升 10℃（较陡）", INK, 12.5, "middle"),
  tx(284, 58, "CD：10 min 升 10℃（较缓）", INK, 12.5, "middle")
].join(""));

/* 第 25 题第 (4) 问：水沸腾前后温度—时间标准图像（10×11 网格，与原图丙完全一致） */
const q25x = (t) => 62 + t * 29;
const q25y = (T) => 222 - (T - 88) * 16;
const q25Grid =
  Array.from({ length: 11 }, (_, i) => `<line x1="${q25x(i)}" y1="${q25y(99)}" x2="${q25x(i)}" y2="222"/>`).join("") +
  Array.from({ length: 12 }, (_, i) => `<line x1="62" y1="${q25y(88 + i)}" x2="${q25x(10)}" y2="${q25y(88 + i)}"/>`).join("");
const q25Pts = [[0, 88], [1, 90], [2, 92], [3, 94], [4, 95.5], [5, 97], [6, 98], [7, 98], [8, 98]];
const q25Path = q25Pts.map(([t, T], i) => `${i ? "L" : "M"}${q25x(t)},${q25y(T)}`).join(" ");
const figQ25 = svg(436, 260, [
  `<g stroke="${INK}" stroke-opacity="0.22" stroke-width="1" fill="none">${q25Grid}</g>`,
  `<g ${W}><path d="M62,222 V20 M62,222 H372"/></g>`,
  /* 蓝虚线辅助读点：第 3 min (94℃) 与第 6 min 开始沸腾 (98℃) */
  `<path d="M62,${q25y(94)} H${q25x(3)} V222 M${q25x(6)},${q25y(98)} V222" fill="none" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="5 4"/>`,
  /* 标准描点连线图像（红） */
  `<path d="${q25Path}" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  q25Pts.map(([t, T]) => dot(q25x(t), q25y(T), 3.8, t === 3 ? BLUE : RED)).join(""),
  head(62, 14, -90, INK), head(378, 222, 0, INK),
  [88, 90, 92, 94, 96, 98].map((T) => tx(54, q25y(T) + 4, T, T === 94 ? BLUE : (T === 98 ? RED : INK), 12.5, "end")).join(""),
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => tx(q25x(t), 240, t, (t === 3 || t === 6) ? BLUE : INK, 12.5, "middle")).join(""),
  tx(74, 26, "温度/℃", INK, 14.5),
  tx(396, 240, "时间/min", INK, 13.5, "middle"),
  tx(268, 42, "沸腾段：温度保持 98℃ 不变", RED, 12.5, "middle"),
  tx(155, 138, "第 3 min", BLUE, 11.5, "start"),
  tx(155, 154, "94℃", BLUE, 11.5, "start"),
  tx(244, 186, "第 6 min 开始沸腾", BLUE, 12, "start")
].join(""));

/* 第 26 题：甲、乙两种液体温度随加热时间变化对比图 */
const q26x = (t) => 56 + t * 56;
const q26y = (T) => 204 - (T - 10) * 4.1;
const q26Grid =
  Array.from({ length: 5 }, (_, i) => `<line x1="${q26x(i)}" y1="${q26y(50)}" x2="${q26x(i)}" y2="204"/>`).join("") +
  Array.from({ length: 5 }, (_, i) => `<line x1="56" y1="${q26y(10 + i * 10)}" x2="${q26x(4)}" y2="${q26y(10 + i * 10)}"/>`).join("");
const figQ26 = svg(444, 236, [
  `<g stroke="${INK}" stroke-opacity="0.22" stroke-width="1" fill="none">${q26Grid}</g>`,
  `<g ${W}><path d="M56,204 V20 M56,204 H322"/></g>`,
  /* 甲的升温图线（蓝）：(0,30) -> (4,46) */
  `<line x1="${q26x(0)}" y1="${q26y(30)}" x2="${q26x(4)}" y2="${q26y(46)}" stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round"/>`,
  [0, 1, 2, 3, 4].map((t) => dot(q26x(t), q26y(30 + 4 * t), 3.4, BLUE)).join(""),
  /* 乙的升温图线（红）：(0,10) -> (4,42) */
  `<line x1="${q26x(0)}" y1="${q26y(10)}" x2="${q26x(4)}" y2="${q26y(42)}" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>`,
  [0, 1, 2, 3, 4].map((t) => dot(q26x(t), q26y(10 + 8 * t), 3.4, RED)).join(""),
  /* 右侧 4 min 温升对比标尺 */
  `<path d="M${q26x(4)},${q26y(46)} H318 M${q26x(0)},${q26y(30)} H318" fill="none" stroke="${BLUE}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
  `<line x1="310" y1="${q26y(46) + 7}" x2="310" y2="${q26y(30) - 7}" stroke="${BLUE}" stroke-width="1.8"/>`,
  head(310, q26y(46) + 1, -90, BLUE, 0.72), head(310, q26y(30) - 1, 90, BLUE, 0.72),
  `<path d="M${q26x(4)},${q26y(42)} H376 M${q26x(4)},${q26y(10)} H376" fill="none" stroke="${RED}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
  `<line x1="368" y1="${q26y(42) + 7}" x2="368" y2="${q26y(10) - 7}" stroke="${RED}" stroke-width="1.8"/>`,
  head(368, q26y(42) + 1, -90, RED, 0.72), head(368, q26y(10) - 1, 90, RED, 0.72),
  head(56, 14, -90, INK), head(328, 204, 0, INK),
  [10, 20, 30, 40, 50].map((T) => tx(48, q26y(T) + 4, T, INK, 12.5, "end")).join(""),
  [0, 1, 2, 3, 4].map((t) => tx(q26x(t), 222, t, INK, 12.5, "middle")).join(""),
  tx(68, 24, "温度/℃", INK, 14),
  tx(332, 224, "时间/min", INK, 13.5, "start"),
  tx(112, 73, "甲（较缓）", BLUE, 13, "middle"),
  tx(198, 185, "乙（较陡）", RED, 13, "middle"),
  tx(312, 46, "甲升 16℃", BLUE, 12.5, "middle"),
  tx(376, 142, "乙升 32℃", RED, 12.5, "start")
].join(""));

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-tangye-sep-2025"] = { q: {

"1": {
  keys: [
    { q: "属于液化", m: "液化是物质由气态变成液态的过程，要找“气态→液态”的实例。", at: [["B", "由气态变成液态，属于液化"]] },
    { q: "冰化成“水”", src: "选项 A", m: "固态冰变成液态水，是熔化。", at: [["A", "固态的冰变成液态的水，属于熔化"]] },
    { q: "草叶上形成“露珠”", src: "选项 B", m: "露珠是液态小水珠，由空气中的水蒸气遇冷变成。", at: [["B", "空气中的水蒸气遇冷变成液态小水珠"]] },
    { q: "“霜”和“雾凇”", src: "选项 C、D", m: "霜和雾凇都是固态小冰晶，由水蒸气直接变成。", at: [["C", "直接变成固态小冰晶，属于凝华"], ["D", "直接变成固态小冰晶，属于凝华"]] }
  ],
  answer: "B",
  knowledge: [
    { name: "六种物态变化", content: "固态→液态是熔化，液态→固态是凝固；液态→气态是汽化，气态→液态是液化；固态→气态是升华，气态→固态是凝华。" }
  ],
  idea: "判断物态变化只看前后状态：开始是什么状态，最后变成什么状态。找出“气态→液态”的那一项。",
  options: [
    { key: "A", correct: false, reason: "初春湖面上冰化成水，是固态的冰变成液态的水，属于熔化，不是液化。" },
    { key: "B", correct: true, reason: "盛夏草叶上的露珠，是空气中的水蒸气遇冷变成液态小水珠，物质由气态变成液态，属于液化。" },
    { key: "C", correct: false, reason: "深秋枫叶上的霜，是空气中的水蒸气遇冷直接变成固态小冰晶，属于凝华，不是液化。" },
    { key: "D", correct: false, reason: "严冬树枝上的雾凇，是空气中的水蒸气遇冷直接变成固态小冰晶，属于凝华，不是液化。" }
  ],
  pitfalls: ["不要把“雾凇”当成“雾”：雾和露是液态小水珠（液化形成），霜和雾凇是固态小冰晶（凝华形成）。"],
  summary: "判别物态变化先定两头状态：气态变液态是液化，气态直接变固态是凝华。"
},

"2": {
  keys: [
    { q: "形成高压气体冲开爆破片从泄气孔喷出，炸开岩体", m: "高压气体膨胀对外做功，把气体的内能转化为机械能。", at: [[1, "高压气体迅速膨胀对外做功，将内能转化为机械能"]] },
    { q: "与其涉及的能量转化过程相同", m: "在汽油机四冲程中找“内能转化为机械能”的冲程，即做功冲程。", at: [[1, "做功冲程把内能转化为机械能"], ["C", "内能转化为机械能"]] },
    { q: "两气门关闭、火花塞点火、活塞向下运动", src: "选项 C 题图", m: "这是汽油机做功冲程的特征。", at: [[2, "两气门都关闭，火花塞产生电火花，活塞向下运动"], ["C", "属于做功冲程"]] }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "汽油机的四个冲程", content: "吸气冲程（进气门开、活塞向下）；压缩冲程（两气门闭、活塞向上，机械能转化为内能）；做功冲程（两气门闭、火花塞点火、活塞向下，内能转化为机械能）；排气冲程（排气门开、活塞向上）。" }
  ],
  idea: "先判断二氧化碳爆破时的能量转化，再根据每个选项图中气门的开闭和活塞箭头方向判断冲程名称。",
  steps: [
    { title: "判断爆破过程的能量转化", work: ["高压气体迅速膨胀对外做功，将内能转化为机械能。", "汽油机的四个冲程中，只有做功冲程把内能转化为机械能。"], why: "气体对外做功时自身内能减少，岩体和爆破片获得机械能。" },
    { title: "识别四幅图对应的冲程", work: ["图 A 左侧进气门打开、活塞向下，是吸气冲程；图 B 两气门都关闭、活塞向上，是压缩冲程。", "图 C 两气门都关闭，火花塞产生电火花，活塞向下运动，是做功冲程；图 D 右侧排气门打开、活塞向上，是排气冲程。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 中左侧进气门打开、活塞向下运动，是吸气冲程，吸入汽油和空气的混合物，没有内能转化为机械能的过程。" },
    { key: "B", correct: false, reason: "图 B 中两个气门都关闭、活塞向上运动，是压缩冲程，将机械能转化为内能，与爆破过程的能量转化相反。" },
    { key: "C", correct: true, reason: "图 C 中两个气门都关闭、火花塞点火、活塞向下运动，属于做功冲程，将内能转化为机械能，与二氧化碳爆破的能量转化过程相同。" },
    { key: "D", correct: false, reason: "图 D 中右侧排气门打开、活塞向上运动，是排气冲程，把废气排出气缸，没有内能转化为机械能的过程。" }
  ],
  pitfalls: ["区分压缩冲程和做功冲程看活塞箭头方向：两气门都关闭时，活塞向上是压缩冲程，活塞向下且火花塞点火是做功冲程。"],
  summary: "识别汽油机冲程先看气门开闭，再看活塞运动方向，最后对应能量转化。"
},

"3": {
  keys: [
    { q: "将房卡插入槽中后，房间内的电灯、电视、空调等用电器才能工作", m: "插卡才通电，拔卡就断电，房卡起控制整个房间电路通断的作用。", at: [["A", "控制房间内所有用电器同时通电或断电"]] },
    { goal: true, q: "房卡的作用相当于房间电路的", m: "对照电源、用电器、开关、导线四种基本元件的作用来选。" }
  ],
  answer: "A",
  knowledge: [
    { name: "电路的四个基本组成", content: "电源提供电能，用电器消耗电能，开关控制电路的通断，导线把各元件连接起来输送电能。" }
  ],
  idea: "看房卡插入和拔出时房间电路有什么变化：插卡时电路接通，拔卡时整个房间断电，对应电路元件的作用即可判断。",
  options: [
    { key: "A", correct: true, reason: "插入房卡后房间电路接通，拔出房卡后房间电路断开，房卡能控制房间内所有用电器同时通电或断电，相当于房间电路的总开关。" },
    { key: "B", correct: false, reason: "电源是提供电能的装置（如电池、发电机），房卡本身不能提供电能，所以不是电源。" },
    { key: "C", correct: false, reason: "用电器是消耗电能的装置（如电灯、电视、空调），房卡本身不靠消耗电能来工作，所以不是用电器。" },
    { key: "D", correct: false, reason: "导线用来连接电路、输送电能，而房卡的核心作用是通过插拔控制整个电路的通断，相当于总开关而不是普通导线。" }
  ],
  pitfalls: ["不要因为房卡“插入取电”四个字就误选电源；电能是由宾馆供电线路提供的，房卡只负责接通或断开电路。"],
  summary: "判断元件在电路中的作用看本质：提供电能是电源，消耗电能是用电器，控制通断是开关。"
},

"4": {
  keys: [
    { q: "防止静电危害", m: "要把“利用静电干活”和“把静电导走防止危险”区分开，选导走静电防危险的那一项。", at: [["C", "把车体产生的静电及时导入大地，防止静电积累引发火花"]] },
    { q: "运输车尾部拖地的静电带", src: "选项 C 题图", m: "拖地的导电带把车身静电释放到大地。", at: [["C", "车辆尾部拖地的静电带将车体与大地连通"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "静电的利用与防护", content: "静电除尘、静电复印、静电喷漆利用带电体吸引轻小物体或异种电荷相吸，属于静电的利用；油罐车拖铁链或静电接地带把静电导入大地，属于防止静电危害。" }
  ],
  idea: "逐项判断每一项是用静电来完成某项工作，还是把静电放掉以避免引发危险。",
  options: [
    { key: "A", correct: false, reason: "静电除尘是让烟尘带电后被集尘电极吸附收集，属于对静电的利用，不是防止静电危害。" },
    { key: "B", correct: false, reason: "静电复印是利用异种电荷相互吸引让墨粉附着在纸上成像，属于对静电的利用，不是防止静电危害。" },
    { key: "C", correct: true, reason: "车辆行驶时与空气及货物摩擦容易产生静电，车辆尾部拖地的静电带将车体与大地连通，把车体产生的静电及时导入大地，防止静电积累引发火花，属于防止静电危害。" },
    { key: "D", correct: false, reason: "静电喷漆是让油漆微粒与工件带异种电荷，使油漆均匀吸附在工件表面，属于对静电的利用，不是防止静电危害。" }
  ],
  pitfalls: ["审清题干问的是“防止静电危害”还是“利用静电”，不要看成选应用静电的例子。"],
  summary: "静电除尘、复印、喷漆都是利用静电；接地带、避雷针、保持空气湿润都是防止静电危害。"
},

"5": {
  keys: [
    { q: "A不带电，B带正电", m: "B 带正电是因为缺少电子，金属棒接通后 A 上的自由电子会被吸引到 B 上。", at: [[1, "验电器 B 带正电，说明验电器 B 缺少电子"], ["A", "自由电子由 A 移动到 B"]] },
    { q: "金属棒", m: "金属导体中能自由移动的是带负电的自由电子，正电荷不能自由移动。", at: [[1, "金属导体中能够自由移动的是带负电的自由电子"]] },
    { goal: true, q: "自由电子移动方向与瞬间电流方向分别是", m: "先定自由电子（负电荷）移动方向，再取反方向得到瞬间电流方向。" }
  ],
  crux: 2,
  answer: "A",
  knowledge: [
    { name: "电流方向的规定", content: "物理学规定，正电荷定向移动的方向为电流的方向；金属导体中定向移动的是带负电的自由电子，因此电流方向与自由电子定向移动的方向相反。" }
  ],
  idea: "先想清楚金属里谁在动（只有自由电子能动，正电荷不动），确定自由电子从哪边跑到哪边，再把方向反过来就是瞬间电流方向。",
  figures: [
    {
      svg: figQ5,
      caption: "金属棒接通瞬间，自由电子由 A 流向 B，电流方向与自由电子移动方向相反",
      legend: [
        { color: "#2563eb", style: "solid", label: "自由电子（带负电）的定向移动方向：由 A 到 B" },
        { color: "#e11d48", style: "solid", label: "瞬间电流方向（与自由电子移动方向相反）：由 B 到 A" }
      ]
    }
  ],
  steps: [
    { title: "判断自由电子移动方向", work: ["金属导体中能够自由移动的是带负电的自由电子，正电荷不能在金属中移动。", "验电器 B 带正电，说明验电器 B 缺少电子。用金属棒把 A 和 B 连接后，不带电的验电器 A 上的部分自由电子会转移到 B 上，因此自由电子由 A 到 B 移动。"], why: "A 失去电子后带正电，所以 A 金属箔张角变大；B 得到部分电子后正电荷减少，所以 B 金属箔张角变小。" },
    { title: "判断瞬间电流方向", work: ["电流方向与负电荷（自由电子）定向移动的方向相反。", "自由电子由 A 到 B 移动，所以瞬间电流方向由 B 到 A。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "自由电子由 A 移动到 B，瞬间电流方向与自由电子移动方向相反，是由 B 到 A。" },
    { key: "B", correct: false, reason: "验电器 B 缺少电子，不会把电子传给 A；B 项把自由电子移动方向和瞬间电流方向都写反了。" },
    { key: "C", correct: false, reason: "自由电子移动方向由 A 到 B 是对的，但电流方向与自由电子移动方向相反，应是由 B 到 A，不是由 A 到 B。" },
    { key: "D", correct: false, reason: "瞬间电流方向由 B 到 A 是对的，但自由电子带负电，移动方向与电流方向相反，应是由 A 到 B，不是由 B 到 A。" }
  ],
  pitfalls: ["容易误以为“B 带正电，所以正电荷从 B 跑到 A”。金属中能定向移动的只有自由电子，不是正电荷。"],
  summary: "金属接触电荷转移题牢记两步：先看自由电子往缺电子的一边跑，再把电子方向反过来就是电流方向。"
},

"6": {
  keys: [
    { q: "使用任意一种就能解锁手机屏幕", m: "闭合 S₁、S₂、S₃ 中的任意一个开关，小灯泡 L 都能发光，说明三个开关互不影响、彼此并联。", at: [[1, "S₁、S₂、S₃ 三个开关必须彼此并联"], ["C", "闭合 S₁、S₂、S₃ 中的任意一个"]] },
    { q: "小灯泡L代替手机屏幕", m: "三个并联的开关要整体与小灯泡 L、电源串联，才能共同控制 L 亮起。", at: [[2, "再整体与小灯泡 L 和电源串联"], ["C", "与小灯泡 L 和电源串联"]] }
  ],
  crux: 1,
  answer: "C",
  knowledge: [
    { name: "开关的串并联控制作用", content: "多个开关“同时闭合才工作”时，开关之间串联；“闭合任意一个就能工作”时，开关之间并联，再整体与被控制的用电器串联。" }
  ],
  idea: "抓住“任意一种就能解锁”：任意一个开关闭合都要让电流通过小灯泡 L，所以三个开关并联后再和 L、电源串联。",
  steps: [
    { title: "确定三个开关的连接方式", work: ["三种解锁方式各自独立、互不影响，闭合任意一个就能接通电路，所以 S₁、S₂、S₃ 三个开关必须彼此并联。"] },
    { title: "确定小灯泡 L 的位置", work: ["无论通过哪一个开关，电流最终都要经过小灯泡 L，所以三个开关并联后，再整体与小灯泡 L 和电源串联。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 中 S₁、S₂、S₃ 串联，必须同时闭合三个开关，小灯泡 L 才会发光，只用任意一种方式无法解锁。" },
    { key: "B", correct: false, reason: "图 B 中 S₁ 与 L 串联在中间支路，S₂ 与 S₃ 串联在上方支路。只闭合 S₂ 或 S₃ 时电路不通；同时闭合 S₂ 和 S₃ 时会直接把电源两极相连造成电源短路，不能实现三种方式任意解锁。" },
    { key: "C", correct: true, reason: "图 C 中 S₁、S₂、S₃ 分别在三条并联支路上，再与小灯泡 L 和电源串联。闭合 S₁、S₂、S₃ 中的任意一个，电路都能接通，小灯泡 L 发光。" },
    { key: "D", correct: false, reason: "图 D 中 S₁ 与小灯泡 L 在干路上，S₂ 和 S₃ 并联在支路上。若只闭合 S₂ 或 S₃ 而断开 S₁，电路处于断路状态，L 不亮；只闭合 S₁ 也无法接通电路。" }
  ],
  pitfalls: ["选项 B 最容易看错：把开关并联到电源两端时，一旦那条没有用电器的支路接通，就会导致电源短路。"],
  summary: "电路设计题先看逻辑词：“都要闭合”用开关串联，“任一闭合就行”用开关并联后再与用电器串联。"
},

"7": {
  keys: [
    { q: "要使灯泡L₁、L₂均能发光", m: "必须让两只灯泡所在的路径中都有电流通过，不能断路也不能被短路。", at: [[1, "电流必须同时经过 L₁ 和 L₂"], ["B", "L₁、L₂ 串联，两只灯泡都能发光"]] },
    { q: "开关 S₁ 并联在 S 和 L₂ 的两端", src: "题图", m: "一旦闭合 S₁，电流就会经 S₁ 绕过 L₂，把 L₂ 局部短路。", at: [[2, "电流经 S₁ 直接流向 L₁，把 L₂ 局部短路"], ["A", "L₂ 被开关 S₁ 局部短路"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "通路、断路与局部短路", content: "处处连通且有电流通过用电器是通路；某处断开没有电流是断路；导线（或闭合开关）直接接在某个用电器两端，电流绕过该用电器，叫做局部短路，被短路的用电器不工作。" }
  ],
  idea: "从电源正极（题图上方左侧较长的竖线）出发，按四个选项的开关状态分别追踪电流能走哪条路，看 L₁ 和 L₂ 是否都有电流经过。",
  figures: [
    {
      svg: figQ7,
      caption: "左图：闭合 S、断开 S₁，两灯串联均发光；右图：同时闭合 S、S₁，L₂ 被 S₁ 短路不亮",
      legend: [
        { color: "#e11d48", style: "solid", label: "电流实际流经的路径" },
        { color: "#2563eb", style: "dashed", label: "被 S₁ 局部短路、无电流通过的 L₂ 支路" }
      ]
    }
  ],
  steps: [
    { title: "找能让两灯都有电流的接法", work: ["要让两灯均发光，电流必须同时经过 L₁ 和 L₂。", "断开 S₁、闭合 S 时，电流从电源正极（左侧长线）出发，向左经闭合的 S，向下经 L₂，沿底边导线向右再向上，经 L₁ 回到电源负极，只有一条串联路径，两灯都能发光。"] },
    { title: "分析闭合 S₁ 的后果", work: ["无论 S 是否闭合，只要闭合 S₁，电流从电源正极出发后，到达左侧节点时，向右下方经闭合的 S₁ 是一条没有用电器的导线路径，电流经 S₁ 直接流向 L₁，把 L₂ 局部短路，L₂ 中没有电流通过，不会发光。"], why: "用电器和闭合的开关并联在同一对节点之间时，电流会走闭合开关所在的无阻挡导线，不再经过被短路的灯泡。" }
  ],
  options: [
    { key: "A", correct: false, reason: "同时闭合开关 S 和 S₁ 时，L₂ 被开关 S₁ 局部短路，没有电流通过 L₂，所以只有 L₁ 发光，L₂ 不发光。" },
    { key: "B", correct: true, reason: "闭合开关 S、断开 S₁ 时，电流依次经过 S、L₂、L₁ 回到电源负极，L₁、L₂ 串联，两只灯泡都能发光。" },
    { key: "C", correct: false, reason: "闭合开关 S₁、断开 S 时，L₂ 所在支路因 S 断开而处于断路状态，电流只经过 S₁ 和 L₁，只有 L₁ 发光，L₂ 不发光。" },
    { key: "D", correct: false, reason: "同时断开开关 S 和 S₁ 时，电源正极引出的两条路都断开，整个电路断路，两只灯泡都不发光。" }
  ],
  pitfalls: ["容易把题图误看成并联电路而错选 A；注意 S₁ 支路上没有任何灯泡，闭合 S₁ 不会让两灯并联，而是把 L₂ 短路。"],
  summary: "含多开关电路先找电源正极，按开关闭合情况画电流路径，特别留意不含用电器的开关支路是否会造成局部短路。"
},

"8": {
  keys: [
    { q: "闭合开关S₁并观察灯泡亮暗情况后，再闭合开关S₂", m: "要分两个阶段追踪电流：第一阶段只闭合 S₁，第二阶段同时闭合 S₁ 和 S₂。", at: [[1, "第一阶段：只闭合开关 S₁"], [2, "第二阶段：再闭合开关 S₂"]] },
    { q: "开关 S₂ 的两个接线柱分别接在 L₁ 的左右两端", src: "题图", m: "S₂ 与 L₁ 并联，闭合 S₂ 会把 L₁ 局部短路。", at: [[2, "开关 S₂ 直接接在灯泡 L₁ 两端，将 L₁ 局部短路"], ["D", "L₁ 被 S₂ 局部短路而熄灭"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "用电器被局部短路的现象", content: "开关与某只灯泡并联时，闭合该开关后电流经开关直接绕过这只灯泡，这只灯泡因无电流通过而熄灭，电路中其余串联的灯泡仍有电流通过、继续发光。" }
  ],
  idea: "先根据实物图画出等效电路（认清 S₂ 接在谁的两端），再分“只闭合 S₁”和“再闭合 S₂”两步追踪电流路径。",
  figures: [
    {
      svg: figQ8,
      caption: "实物图对应的等效电路：S₂ 与 L₁ 并联，闭合 S₂ 后 L₁ 被短路不亮",
      legend: [
        { color: "#e11d48", style: "solid", label: "电流实际流经的路径" },
        { color: "#2563eb", style: "dashed", label: "被 S₂ 局部短路、无电流通过的 L₁" }
      ]
    }
  ],
  steps: [
    { title: "第一阶段：只闭合开关 S₁", work: ["从题图顶部电源正极（右侧“+”）出发，电流依次经过右上方的 L₂、下方的 L₁、左侧闭合的 S₁ 回到电源负极（左侧“−”）。", "此时 S₂ 断开不起作用，L₁ 与 L₂ 串联，两只灯泡开始都亮。"] },
    { title: "第二阶段：再闭合开关 S₂", work: ["观察实物图底部的导线：S₂ 右接线柱连着 L₂ 右端（也就是 L₁ 右端），S₂ 左接线柱绕到底部连着 L₁ 左端，可见开关 S₂ 直接接在灯泡 L₁ 两端，将 L₁ 局部短路。", "再闭合 S₂ 后，电流经 L₂ 后直接通过闭合的 S₂ 和 S₁ 回到电源负极，不再经过 L₁，所以 L₁ 不亮，L₂ 仍然亮。"], why: "导线和闭合的 S₂ 跨接在 L₁ 两端，构成无灯泡的捷径，电流不再流过 L₁。" }
  ],
  options: [
    { key: "A", correct: false, reason: "只闭合 S₁ 时 L₁ 与 L₂ 串联形成通路，两只灯泡开始都是亮的，不是一直都不亮。" },
    { key: "B", correct: false, reason: "再闭合 S₂ 后 L₁ 被局部短路而熄灭，不是两只灯泡一直亮。" },
    { key: "C", correct: false, reason: "开关 S₂ 接在 L₁ 两端而不是 L₂ 两端，闭合 S₂ 被短路的是 L₁，L₂ 始终有电流通过、一直亮。" },
    { key: "D", correct: true, reason: "只闭合 S₁ 时 L₁ 与 L₂ 串联都亮；再闭合 S₂ 后 L₁ 被 S₂ 局部短路而熄灭，L₂ 仍亮，所以看到两只灯泡开始都亮，后来 L₁ 不亮。" }
  ],
  pitfalls: ["看实物图容易把连接 S₂ 左接线柱的底部长导线看漏，一定要顺着每根导线的两端核对这根导线接在哪个接线柱上。"],
  summary: "实物电路题先逐根追踪导线确定哪两根接在同一个接线柱上，画成简洁等效电路图后一眼就能看出短路。"
},

"9": {
  keys: [
    { q: "将冰熔化成水直到沸腾的过程", m: "图像按时间顺序依次对应：固态冰升温（AB）→冰熔化（BC）→液态水升温（CD）→水沸腾（DE）。", at: [[1, "AB 段冰升温，BC 段冰熔化，CD 段水升温，DE 段水沸腾"]] },
    { q: "BC 段从 2 min 到 8 min，温度保持 0℃", src: "题图", m: "冰的熔点是 0℃，熔化持续时间是 8 min 减 2 min 等于 6 min。", at: [[2, "熔化用时 $t=8\\,\\text{min}-2\\,\\text{min}=6\\,\\text{min}$"], ["C", "一共用时 6 分钟"]] },
    { q: "DE 段温度保持 100℃", src: "题图", m: "水的沸点是 100℃，沸腾时持续吸热、温度不变。", at: [["D", "由 DE 段知水的沸点为 100℃"], ["B", "BC 段（熔化）和 DE 段（沸腾）都必须持续吸热"]] }
  ],
  crux: 2,
  answer: "D",
  knowledge: [
    { name: "晶体熔化与液体沸腾的特点", content: "晶体熔化和液体沸腾时，都要**持续吸收热量**，但**温度保持不变**，物体的内能仍在增大。同种晶体的凝固点与熔点相同。" }
  ],
  idea: "先标出横轴（时间）和纵轴（温度）的关键数字，把 AB、BC、CD、DE 四段对应的物态变化和吸热情况逐段理清，再判断各选项。",
  figures: [
    {
      svg: figQ9,
      caption: "BC 段为冰的熔化过程（2～8 min，0℃），DE 段为水的沸腾过程（100℃）",
      legend: [
        { color: "#e11d48", style: "solid", label: "BC 熔化段（2～8 min，0℃ 不变，持续吸热）" },
        { color: "#2563eb", style: "solid", label: "DE 沸腾段（100℃ 不变，持续吸热）及沸点参考线" }
      ]
    }
  ],
  steps: [
    { title: "划分图像四个阶段", work: ["AB 段冰升温，BC 段冰熔化，CD 段水升温，DE 段水沸腾。", "整个过程中一直在加热，所以 AB、BC、CD、DE 四段物质都在持续吸热，内能一直在增大。"], why: "晶体熔化和液体沸腾虽然温度不变，但吸收的热量用来改变分子间的作用，因此内能增大。" },
    { title: "读取熔点、沸点与熔化时间", work: ["BC 段对应纵轴温度为 0℃，说明冰的熔点是 0℃；同种晶体凝固点等于熔点，所以水的凝固点也是 0℃。", "BC 段起点 B 对应横轴 2 min，终点 C 对应横轴 8 min，熔化用时 $t=8\\,\\text{min}-2\\,\\text{min}=6\\,\\text{min}$。", "DE 段对应纵轴温度为 100℃，说明水的沸点是 100℃。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "BC 段是冰的熔化过程，温度保持 0℃ 不变是对的，但熔化过程一直在吸收热量，物体的内能**增大**，不是不变。" },
    { key: "B", correct: false, reason: "AB、CD 段在吸热是对的，但 BC 段（熔化）和 DE 段（沸腾）都必须持续吸热，只是温度保持不变，不是没有吸热。" },
    { key: "C", correct: false, reason: "冰在第 2 min（B 点）才开始熔化，到第 8 min（C 点）完全熔化，一共用时 6 分钟，不是 8 分钟。" },
    { key: "D", correct: true, reason: "由 BC 段知冰的熔点为 0℃，同种晶体凝固点等于熔点，故水的凝固点为 0℃；由 DE 段知水的沸点为 100℃。" }
  ],
  pitfalls: ["算熔化时间一定要用“结束时刻减去开始时刻”（8 min − 2 min = 6 min），不要直接读终点时刻 8 min。", "温度不变不等于内能不变：晶体熔化和液体沸腾时，温度不变但持续吸热，内能增大。"],
  summary: "温度—时间图像里的水平段就是熔化或沸腾阶段：持续吸热、温度不变、内能增大，用时看水平段两端横坐标之差。"
},

"10": {
  keys: [
    { q: "与实物电路对应", m: "电路图必须与实物电路的串并联关系、开关位置以及电流表测哪一条支路完全一致。", at: [[2, "与选项 A 的电路图完全对应"], ["A", "L₁ 与 L₂ 并联、开关在干路、电流表与 L₁ 串联"]] },
    { q: "电流经开关左接线柱后分成两路，一路经电流表和 L₁，另一路经 L₂", src: "实物图", m: "两灯并联，开关在干路上控制整个电路，电流表串联在 L₁ 支路中。", at: [[1, "电流经开关后在开关左接线柱处分成两路"], [2, "L₁ 与 L₂ 并联，开关在干路上，电流表 A 只与 L₁ 串联"]] }
  ],
  crux: 1,
  answer: "A",
  knowledge: [
    { name: "实物图与电路图的对应", content: "从电源正极出发追踪电流路径：确定干路有哪些元件（如总开关）、分支后每条支路分别有哪些元件（如电流表与哪只灯泡串联），再对照电路图逐一核对。" }
  ],
  idea: "用“电流流向法”从实物图电源正极出发，看清开关在干路还是支路、电流表和哪只灯泡串联，再选出结构完全一致的电路图。",
  figures: [
    {
      svg: figQ10,
      caption: "由实物图追踪电流路径得到的等效电路图（对应选项 A）",
      legend: [
        { color: "#e11d48", style: "solid", label: "L₁ 与电流表 A 串联的支路（A 测 L₁ 电流）" },
        { color: "#2563eb", style: "solid", label: "单独经过 L₂ 的支路" }
      ]
    }
  ],
  steps: [
    { title: "追踪实物图电流路径", work: ["题图左下角两节干电池的右端有凸起，是电源正极；左端平底，是电源负极。", "从电源正极出发，导线先连到右下角开关的右接线柱，电流经开关后在开关左接线柱处分成两路。", "第一路（上方）：从开关左接线柱连到电流表“0.6”正接线柱，从“−”负接线柱出来连到 L₁ 右接线柱，经 L₁ 从左接线柱回到电源负极。", "第二路（下方）：从开关左接线柱直接连到 L₂ 右接线柱，经 L₂ 从左接线柱回到电源负极。"], why: "电流表必须正接线柱进、负接线柱出，追踪结果显示电流正好从“0.6”进、“−”出，进一步确认正极在右侧。" },
    { title: "归纳电路结构并匹配选项", work: ["可见 L₁ 与 L₂ 并联，开关在干路上，电流表 A 只与 L₁ 串联，测量通过 L₁ 的电流。", "对照四个选项，与选项 A 的电路图完全对应。"] }
  ],
  options: [
    { key: "A", correct: true, reason: "图 A 中 L₁ 与 L₂ 并联、开关在干路、电流表与 L₁ 串联，与实物电路的连接关系完全一致。" },
    { key: "B", correct: false, reason: "图 B 中电流表接在干路上测总电流，而实物图中电流表只与 L₁ 串联，不测 L₂ 的电流。" },
    { key: "C", correct: false, reason: "图 C 中电流表与 L₂ 串联，而实物图中电流表的“−”接线柱连的是 L₁，电流表测的是 L₁ 的电流。" },
    { key: "D", correct: false, reason: "图 D 中开关接在 L₂ 支路上（只控制 L₂），而实物图中电流先过开关再分给两条支路，开关在干路上。" }
  ],
  pitfalls: ["找准“分支点”是关键：实物图中开关左接线柱同时接出两根线（分别去电流表和 L₂），说明开关在分支前、位于干路上。"],
  summary: "由实物图选电路图抓三件事：两灯串还是并、开关在干路还是支路、电流表串在哪条路。"
},

"11": {
  keys: [
    { q: "估测合理", m: "对照生活中熟悉的温度和家用电器电流基准值，逐项判断是否接近真实情况。", at: [["A", "感觉舒适的洗澡水温度比体温稍高，约为 40℃"], ["B", "工作电流大约为 1A"], ["D", "一般在 −18℃～−15℃ 左右"]] },
    { q: "烈日下暴晒后的自行车座的温度为37℃", src: "选项 C", m: "37℃ 是人的正常体温，摸起来不烫手，而暴晒后的车座很烫手。", at: [["C", "暴晒后的自行车座非常烫手，温度远高于 37℃"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "常见温度与电流估测", content: "人体正常体温约 37℃，舒适洗澡水约 40℃，冰箱冷冻室约 −18℃～−15℃；家用电冰箱工作电流约 1A（台灯约 0.2A，空调约 5A）。" }
  ],
  idea: "用人体正常体温 37℃ 和水的凝固点 0℃ 作温度标尺，结合课本中常见用电器的工作电流数值，逐项核实。",
  options: [
    { key: "A", correct: true, reason: "人体正常体温约 37℃，感觉舒适的洗澡水温度比体温稍高，约为 40℃，估测合理。" },
    { key: "B", correct: true, reason: "家用电冰箱正常工作时的工作电流大约为 1A，估测合理。" },
    { key: "C", correct: false, reason: "37℃ 是人的正常体温，夏天烈日下暴晒后的自行车座非常烫手，温度远高于 37℃（常可达 50℃～60℃ 以上），估测不合理。" },
    { key: "D", correct: true, reason: "冰箱冷冻室用于冷冻食物和制冰，温度低于 0℃，一般在 −18℃～−15℃ 左右，估测合理。" }
  ],
  pitfalls: ["区分冰箱冷藏室（约 4℃）和冷冻室（约 −18℃～−15℃），冷藏室温度在 0℃ 以上，冷冻室温度在 0℃ 以下，正负不同。"],
  summary: "物理估测题先背牢课本基准值：体温 37℃、洗澡水 40℃、冷冻室 −15℃、电冰箱电流约 1A。"
},

"12": {
  keys: [
    { q: "放出热量", m: "六种物态变化中，凝固、液化、凝华放热；熔化、汽化、升华吸热。", at: [["B", "属于液化，液化放出热量"], ["D", "属于凝华，凝华放出热量"]] },
    { q: "饮料罐“出汗”", src: "选项 B", m: "“出汗”不是饮料渗出来，是空气中的水蒸气遇冷变成小水珠。", at: [["B", "空气中的水蒸气遇到冷的饮料罐变成小水珠"]] },
    { q: "雾在太阳出来后散去", src: "选项 C", m: "雾是液态小水珠，散去是变成气态水蒸气，属于汽化。", at: [["C", "小水珠变成气态水蒸气，属于汽化"]] }
  ],
  answer: "BD",
  knowledge: [
    { name: "物态变化的吸热与放热", content: "熔化（固→液）、汽化（液→气）、升华（固→气）都需要**吸热**；凝固（液→固）、液化（气→液）、凝华（气→固）都需要**放热**。" }
  ],
  idea: "先判断每个选项属于哪种物态变化，再根据“熔、汽、升吸热；凝、液、凝华放热”选出放热的选项。",
  options: [
    { key: "A", correct: false, reason: "春天冰雪融化汇成溪流，是固态冰雪变成液态水，属于熔化，熔化吸收热量，不放出热量。" },
    { key: "B", correct: true, reason: "从冰箱取出的饮料罐温度很低，空气中的水蒸气遇到冷的饮料罐变成小水珠附着在罐壁上，由气态变液态，属于液化，液化放出热量。" },
    { key: "C", correct: false, reason: "清晨的雾是悬浮在空气中的液态小水珠，太阳出来后温度升高，小水珠变成气态水蒸气，属于汽化（蒸发），汽化吸收热量。" },
    { key: "D", correct: true, reason: "冬天室外地面上的霜，是空气中的水蒸气遇冷直接变成固态小冰晶，属于凝华，凝华放出热量。" }
  ],
  pitfalls: ["看到“冷饮料罐”不要误以为罐外壁“出汗”是吸热就选错：题干问的是罐外壁“出汗”（水蒸气变成小水珠）这一物态变化过程，水蒸气液化是放热的。"],
  summary: "判断吸放热记住口诀：固态→液态→气态往“热”的方向变要吸热，反过来气态→液态→固态要放热。"
},

"13": {
  keys: [
    { q: "属于静电现象", m: "静电现象指因摩擦起电等产生静止电荷后，出现排斥、吸引轻小物体或瞬间放电的现象，不包括闭合电路中的持续电流。", at: [["A", "属于静电现象"], ["B", "属于静电现象"], ["C", "属于静电现象"], ["D", "属于闭合电路中的持续电流现象，不属于静电现象"]] },
    { q: "晚上打开灯后，灯泡亮了", src: "选项 D", m: "开灯后电源提供持续电流通过灯丝发光，不是静电。", at: [["D", "由电源提供持续电流通过灯丝使灯泡持续发光"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "静电现象", content: "摩擦起电、同种电荷相互排斥、异种电荷相互吸引、带电体吸引轻小物体、瞬间静电放电（火花或被“电”一下）都属于静电现象。" }
  ],
  idea: "逐项判断每一种现象是由物体带静电引起的，还是由电源在闭合电路中提供持续电流引起的。",
  options: [
    { key: "A", correct: true, reason: "用毛织品摩擦两个气球后，两气球因摩擦起电带同种电荷，同种电荷相互排斥而分开，属于静电现象。" },
    { key: "B", correct: true, reason: "电视机工作时荧光屏容易带上静电，带电体能吸引轻小物体，因此屏幕会吸附很多灰尘，属于静电现象。" },
    { key: "C", correct: true, reason: "冬天空气干燥，人体与衣物摩擦容易带静电，手指接触金属扶手时发生瞬间静电放电，人会被“电”一下，属于静电现象。" },
    { key: "D", correct: false, reason: "晚上开灯后，是由电源提供持续电流通过灯丝使灯泡持续发光，属于闭合电路中的持续电流现象，不属于静电现象。" }
  ],
  pitfalls: ["不要一看到“电”字就全选，要区分物体摩擦积累的“静电”和闭合电路中电源提供的“持续电流”。"],
  summary: "静电现象常见三大特征：摩擦起电相互排斥或吸引、吸附灰尘等轻小物体、接触金属瞬间被“电”一下。"
},

"14": {
  keys: [
    { q: "液体温度计的量程", src: "选项 A", m: "液体温度计靠液体热胀冷缩工作，测温物质在量程内必须保持液态。", at: [["A", "测温物质必须保持液态，不能凝固也不能沸腾"]] },
    { q: "向阳通风处", src: "选项 B", m: "向阳提高温度，通风加快表面空气流动，都能加快蒸发。", at: [["B", "向阳处温度较高，通风处衣服表面空气流动较快"]] },
    { q: "冰，在熔化过程中", src: "选项 C", m: "冰是晶体，熔化时吸热但温度保持 0℃ 不变。", at: [["C", "冰是晶体，在熔化过程中虽然持续吸热，但温度保持 0℃ 不变"]] },
    { q: "毛皮摩擦的橡胶棒接触验电器", src: "选项 D", m: "毛皮摩擦过的橡胶棒带负电（有多余电子），自由电子从金属球流向金属箔，电流方向相反。", at: [["D", "自由电子从橡胶棒经金属球流向金属箔，瞬间电流方向与电子移动方向相反"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "影响蒸发快慢的因素", content: "提高液体温度、增大液体表面积、加快液体表面空气流动速度，都可以加快蒸发。" },
    { name: "验电器带电与瞬间电流方向", content: "毛皮摩擦过的橡胶棒带负电；接触不带电的验电器时，自由电子由金属球向金属箔移动，电流方向与自由电子移动方向相反，从金属箔到金属球。" }
  ],
  idea: "四幅图各自考一个独立知识点（温度计量程、蒸发快慢、晶体熔化、验电器电流方向），逐图核对物理规律。",
  options: [
    { key: "A", correct: true, reason: "液体温度计根据液体热胀冷缩测温，工作时玻璃泡内的测温物质必须保持液态，不能凝固也不能沸腾，因此温度计的量程在测温物质的凝固点和沸点之间。" },
    { key: "B", correct: true, reason: "向阳处温度较高，通风处衣服表面空气流动较快，这两个条件都能加快衣服上水分的蒸发，让衣服干得更快。" },
    { key: "C", correct: false, reason: "冰是晶体，在熔化过程中虽然持续吸热，但温度保持 0℃ 不变，因此温度计的示数保持不变，不是不断上升。" },
    { key: "D", correct: true, reason: "毛皮摩擦过的橡胶棒带负电，接触验电器金属球时，自由电子从橡胶棒经金属球流向金属箔，瞬间电流方向与电子移动方向相反，是从金属箔到金属球。" }
  ],
  pitfalls: ["选项 D 容易把橡胶棒带什么电记反：记住“丝绸摩擦玻璃棒带正电，毛皮摩擦橡胶棒带负电”。"],
  summary: "多图综合选择题逐图拆解，重点核对晶体熔化温度不变和电流方向与电子移动方向相反这两大易错点。"
},

"15": {
  keys: [
    { q: "碘蒸气慢慢消失，凝固成碘颗粒", src: "选项 A", m: "碘蒸气是气态，直接变成固态碘颗粒是凝华，不是凝固。", at: [["A", "气态碘蒸气直接变成固态碘颗粒附在瓶壁上，属于**凝华**"]] },
    { q: "拉动绳子使铜管的温度升高", src: "选项 B", m: "绳子与铜管相互摩擦，克服摩擦做功把机械能转化为内能。", at: [["B", "克服绳子与铜管之间的摩擦做功，机械能转化为内能"]] },
    { q: "通过加热时间反映吸收热量多少", src: "选项 C", m: "两个相同的酒精灯在相同时间内放出热量相同，加热越久吸热越多（转换法）。", at: [["C", "用相同的酒精灯加热，相同时间内液体吸收的热量相等"]] },
    { q: "两个与丝绸摩擦过的玻璃棒相互排斥", src: "选项 D", m: "两根玻璃棒都与丝绸摩擦，都带正电，同种电荷相互排斥。", at: [["D", "两根与丝绸摩擦过的玻璃棒都带正电荷，同种电荷相互排斥"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "改变物体内能的两种方式", content: "做功（能量的转化，如摩擦生热、压缩气体）和热传递（能量的转移，如加热、冷却）都能改变物体的内能。" },
    { name: "电荷间的相互作用规律", content: "同种电荷相互排斥，异种电荷相互吸引。丝绸摩擦过的玻璃棒带正电。" }
  ],
  idea: "逐幅辨认四个课本经典实验的物理原理，特别盯紧选项 A 里的物态变化名称有没有写错。",
  options: [
    { key: "A", correct: false, reason: "停止加热后，烧瓶内紫红色的气态碘蒸气直接变成固态碘颗粒附在瓶壁上，属于**凝华**，不是凝固（凝固是液态变成固态）。" },
    { key: "B", correct: true, reason: "图乙中来回拉动绳子，克服绳子与铜管之间的摩擦做功，机械能转化为内能，使铜管和管内乙醚温度升高，是通过做功改变物体的内能。" },
    { key: "C", correct: true, reason: "图丙探究水和煤油吸热性质时，用相同的酒精灯加热，相同时间内液体吸收的热量相等，因此可以用加热时间的长短反映液体吸收热量的多少。" },
    { key: "D", correct: true, reason: "图丁中两根与丝绸摩擦过的玻璃棒都带正电荷，同种电荷相互排斥，所以悬吊的玻璃棒会被另一根推开。" }
  ],
  pitfalls: ["碘在加热时由固态直接变气态（升华），冷却时由气态直接变固态（凝华），容易误写成熔化或凝固。"],
  summary: "课本插图题紧扣核心概念：碘蒸气变碘颗粒是凝华，摩擦生热是做功改变内能，相同热源用加热时间反映吸热多少。"
},

"16": {
  keys: [
    { q: "使用水作为冷却剂", m: "冷却剂需要吸热本领强，相同质量升高相同温度时吸收更多热量，对应水的比热容大。", at: [[1, "水的**比热容**较大"]] },
    { q: "选用液氢作为燃料", m: "火箭燃料需要单位质量燃烧放出热量多，对应液氢的热值大。", at: [[2, "液氢的**热值**很大"]] }
  ],
  crux: 1,
  answer: "比热容；热值",
  knowledge: [
    { name: "水的比热容大的应用", content: "水的比热容为 $4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，在常见物质中较大。相同质量的水和其他物质升高（或降低）相同温度时，水吸收（或放出）的热量更多，因此常用作冷却剂或取暖介质。" },
    { name: "燃料的热值", content: "某种燃料完全燃烧放出的热量与其质量之比叫做这种燃料的热值。热值越大，完全燃烧相同质量的燃料放出的热量越多。" }
  ],
  idea: "区分两个物理量：和水“吸热降温、放热取暖”有关的是比热容；和燃料“燃烧放热”有关的是热值。",
  steps: [
    { title: "第一空：汽车冷却剂", work: ["水的**比热容**较大。与质量相同的其他液体相比，升高相同温度时水能吸收更多的热量，因此冷却效果好。"] },
    { title: "第二空：火箭选用液氢", work: ["液氢的**热值**很大。完全燃烧相同质量的液氢与其他燃料相比，液氢能放出更多的热量，且能减轻火箭携带燃料的质量。"] }
  ],
  pitfalls: ["不要把两个空填反：冷却水不燃烧，看的是比热容；液氢当燃料燃烧，看的是热值。"],
  summary: "看到“水作冷却剂、暖气用水、昼夜温差小”想比热容；看到“选某种燃料”想热值。"
},

"17": {
  keys: [
    { q: "木质推杆迅速推入内壁光滑的牛角套筒时，杆前端的艾绒立刻燃烧起来", m: "迅速推杆压缩套筒内空气做功，机械能转化为空气的内能，空气温度升高达到艾绒着火点。", at: [[1, "压缩空气做功，将机械能转化为空气的内能"]] },
    { q: "能量转化与汽油机的", m: "汽油机中机械能转化为内能的是压缩冲程。", at: [[1, "与汽油机的**压缩**冲程能量转化相同"]] },
    { q: "用点燃用艾叶制成的艾炷、艾条，熏烤人体的穴位", m: "高温艾条把热量传递给低温的人体穴位，属于热传递。", at: [[2, "属于通过**热传递**改变人体穴位处的内能"]] }
  ],
  crux: 1,
  answer: "压缩；热传递",
  knowledge: [
    { name: "做功与热传递改变内能", content: "压缩气体做功时，机械能转化为内能（与汽油机压缩冲程相同）；高温物体把热量传给低温物体，是热传递改变内能。" }
  ],
  idea: "甲图是压气体取火，看机械能变成了什么能；乙图是用点燃的艾条熏烤皮肤，看是做功还是热传递。",
  steps: [
    { title: "第一空：甲图对应的冲程", work: ["把推杆迅速推入牛角套筒，推杆压缩空气做功，将机械能转化为空气的内能，筒内空气温度急剧升高，使艾绒燃烧。", "推杆压缩空气的过程将机械能转化为内能，与汽油机的**压缩**冲程能量转化相同。"], why: "汽油机压缩冲程中活塞向上压缩燃料混合物，也是机械能转化为内能。" },
    { title: "第二空：乙图改变内能的方式", work: ["点燃的艾条温度高于人体皮肤温度，熏烤穴位时热量从艾条传递到皮肤，人体穴位吸收热量、内能增大，属于通过**热传递**改变人体穴位处的内能。"] }
  ],
  pitfalls: ["第一空不要填成“做功冲程”：做功冲程是内能转化为机械能，而用力推杆压缩空气是机械能转化为内能，对应压缩冲程。"],
  summary: "压缩空气升温对应汽油机的压缩冲程（机械能→内能）；靠温度差烤热、晒热、加热都是热传递。"
},

"18": {
  keys: [
    { q: "给电瓶车充电", m: "充电时电瓶消耗电能并把电能转化为化学能储存起来，相当于用电器。", at: [[1, "电瓶消耗电能，将电能转化为化学能储存起来，相当于电路中的**用电器**"]] },
    { q: "夜晚气温下降，空气中的水蒸气", m: "气态的水蒸气遇冷变成液态小水珠，物态变化名称是液化。", at: [[2, "由气态变为液态，属于**液化**"]] }
  ],
  crux: 1,
  answer: "用电器；液化",
  knowledge: [
    { name: "蓄电池（电瓶）的两种角色", content: "蓄电池**充电**时消耗电能转化为化学能，相当于**用电器**；**放电**向外供电时把化学能转化为电能，相当于**电源**。" },
    { name: "液化", content: "物质由气态变成液态的过程叫做液化，降低温度可以使气体液化。" }
  ],
  idea: "第一空抓“充电”二字判断电瓶是在消耗电能还是提供电能；第二空看“水蒸气→小水珠”的状态变化。",
  steps: [
    { title: "第一空：充电时电瓶的角色", work: ["给电瓶车充电时，外接电源给电瓶供电，电瓶消耗电能，将电能转化为化学能储存起来，相当于电路中的**用电器**。"] },
    { title: "第二空：水蒸气变小水珠", work: ["夜晚气温下降，空气中的水蒸气遇冷变成小水珠附着在插座内部，物质由气态变为液态，属于**液化**。"] }
  ],
  pitfalls: ["看到“电瓶”就条件反射填“电源”是最常见的错法：一定要先看清是“充电”（用电器）还是“骑行供电”（电源）。"],
  summary: "蓄电池充电当用电器、放电当电源；空气中的水蒸气遇冷变小水珠都是液化。"
},

"19": {
  keys: [
    { q: "系好安全带接通电路，指示灯就会熄灭", m: "系上安全带能控制电路通断，相当于开关；接通安全带开关反而让指示灯熄灭，说明安全带开关闭合后把指示灯局部短路了。", at: [[1, "安全带在电路中相当于**开关**"], [2, "闭合后将指示灯局部短路，所以安全带与指示灯是**并联**的"]] },
    { goal: true, q: "安全带在电路中相当于________，它和指示灯是", m: "先定元件名称，再由“开关闭合灯灭”判断串并联。" }
  ],
  crux: 2,
  answer: "开关；并联",
  knowledge: [
    { name: "开关闭合使用电器熄灭的电路结构", content: "如果开关与某指示灯并联，开关断开时电流经过指示灯使其发光；开关闭合时指示灯被局部短路，电流绕过指示灯，指示灯熄灭。" }
  ],
  idea: "反常现象必有原因：正常开关串联时闭合灯亮，本题中“接通电路，指示灯反而熄灭”，说明开关闭合把指示灯短路了，因此开关与指示灯并联。",
  steps: [
    { title: "第一空：安全带相当于什么元件", work: ["系好安全带可以接通电路，不系安全带时该处断开，起到控制电路通断的作用，因此安全带在电路中相当于**开关**。"] },
    { title: "第二空：判断串联还是并联", work: ["若安全带与指示灯串联，系好安全带接通电路时指示灯应该亮起，与题意相反。", "题中系好安全带接通电路后指示灯反而熄灭，说明安全带开关闭合后将指示灯局部短路，所以安全带与指示灯是**并联**的。"], why: "不系安全带时该开关断开，电流经过指示灯使其亮起提醒司机；系好安全带时开关闭合，电流直接走安全带开关所在支路绕过指示灯，指示灯熄灭。" }
  ],
  pitfalls: ["不要受日常开关习惯影响误填“串联”：只要出现“开关闭合、某灯反而熄灭”，该开关一定与这盏灯并联。"],
  summary: "记住判断规律：开关一闭合灯就亮，通常与灯串联；开关一闭合灯就灭，一定与灯并联（局部短路）。"
},

"20": {
  keys: [
    { q: "电源右端导线依次连到 S₁ 右端和 S₂ 右端", src: "题图", m: "开关 S₁ 和 S₂ 的右端汇合接在电源正极一侧，说明两条支路从 S₁ 右接线柱处分开。", at: [[1, "两条支路在电源正极一侧分开"]] },
    { q: "S₁ 左端接 L₁，S₂ 左端接 L₂，两灯左端合回电源左端", src: "题图", m: "L₁ 与 S₁ 串联为一条支路，L₂ 与 S₂ 串联为另一条支路，两条支路并联。", at: [[1, "第一条支路依次经过开关 S₁ 和灯泡 L₁"], [2, "两条支路并联接在电源两端"]] },
    { goal: true, q: "根据实物图画出电路图", m: "用规范电路符号画出横平竖直的并联电路图，标清元件字母与节点圆点。" }
  ],
  crux: 1,
  answer: "灯泡 $\\text{L}_1$ 与开关 $\\text{S}_1$ 串联为一条支路，灯泡 $\\text{L}_2$ 与开关 $\\text{S}_2$ 串联为另一条支路，两条支路并联接在电源两端（见下方标准电路图）。",
  knowledge: [
    { name: "根据实物图画电路图", content: "先从电源正极出发追踪电流路径，明确干路与各支路的元件排列顺序；再按“导线横平竖直、元件不画在拐角、并联交点画实心圆点、标注字母与原图一致”的标准作图。" }
  ],
  idea: "顺着实物图电池正极（右侧铜色帽端）往外摸线，先找出两条支路各自包含哪些元件，再按与实物图相同的上下左右位置画出标准电路图。",
  figures: [
    {
      svg: figQ20,
      caption: "第 20 题标准电路图：L₁ 与 S₁ 串联、L₂ 与 S₂ 串联，两条支路并联（电源左负右正，与实物图一致）"
    }
  ],
  steps: [
    { title: "从实物图追踪电流路径", work: ["顶部两节干电池左端为负极，右端为正极。导线从电源右端（正极）引出后连到 S₁ 右接线柱，再分线连到 S₂ 右接线柱，两条支路在电源正极一侧分开。", "第一条支路依次经过开关 S₁ 和灯泡 L₁；第二条支路依次经过开关 S₂ 和灯泡 L₂。", "L₁ 左接线柱与 L₂ 左接线柱相连后，一起回到电源左端（负极）。"] },
    { title: "规范绘制电路图", work: ["按与实物图对应的位置画出电路图：上方画电源（左短粗为负极、右长细为正极），中间支路画 L₁ 与 S₁ 串联，下方支路画 L₂ 与 S₂ 串联，两条支路并联接在电源两端。", "左右两条竖直导线与中间支路相交的位置画上实心圆点表示连通，标清 L₁、L₂、S₁、S₂。"] }
  ],
  scoring: [
    "参考分法：画出 L₁ 与 S₁ 串联、L₂ 与 S₂ 串联两条并联支路得 2 分。",
    "参考分法：元件符号规范、导线横平竖直、元件不在拐角、节点有实心圆点且标清字母得 1 分。"
  ],
  check: "在画好的电路图上核对两个开关：只闭合 S₁ 时只有 L₁ 亮；只闭合 S₂ 时只有 L₂ 亮；两支路互不影响，与原实物图完全一致。",
  pitfalls: ["并联电路两条支路的汇合处一定要画实心圆点；灯泡和开关不要画在矩形框的四个拐角上。"],
  summary: "由实物图画电路图先理清有几条支路、每条支路有谁，再按原图方位横平竖直作图。"
},

"21": {
  keys: [
    { q: "L₁ 与 L₂ 并联，开关 S 在干路上且接在电源正极一侧", src: "题图甲", m: "连实物图时，电流先从电源正极经过开关 S，再分成两路分别经过 L₁ 和 L₂，最后汇合回电源负极。", at: [[1, "L₁ 与 L₂ 并联，开关 S 位于干路上"], [2, "电源正极（右端“+”）连到开关 S 右接线柱"]] },
    { q: "用笔画线表示导线", m: "所有导线必须接在元件的接线柱上，不能接在导线中间，也不能相互交叉。", at: [[3, "导线全部接在接线柱上且互不交叉"]] },
    { goal: true, q: "把图乙中的元件连接起来", m: "采用“先串后并”法连接图乙的电源、S、L₁、L₂。" }
  ],
  crux: 2,
  answer: "从电源正极连至开关 $\\text{S}$ 右接线柱，从 $\\text{S}$ 左接线柱分别连至 $\\text{L}_1$、$\\text{L}_2$ 右接线柱，再把 $\\text{L}_1$、$\\text{L}_2$ 左接线柱连接后回到电源负极，导线不交叉（见下方实物连线图）。",
  knowledge: [
    { name: "“先串后并”连接并联实物图", content: "先连好包含电源、干路开关和其中一条支路的完整串联回路；再把另一条支路的元件两端分别接到第一条支路对应元件的接线柱上（或干路分支点的接线柱上），做到导线不交叉、不悬空。" }
  ],
  idea: "先读图甲明确谁在干路、谁在支路，再按“先连一条完整串联通路（电源→S→L₁→电源），再把 L₂ 并联接上去”的顺序连线，确保导线互不交叉。",
  figures: [
    {
      svg: figQ21,
      caption: "第 21 题标准实物连线图：S 在干路上，L₁ 与 L₂ 并联，所有导线接在接线柱上且不交叉",
      legend: [
        { color: "#e11d48", style: "solid", label: "干路导线（电源正极→S，电源负极→L₁ 左接线柱）" },
        { color: "#2563eb", style: "solid", label: "两条并联支路导线（S 左接线柱分接 L₁、L₂，再汇合到 L₁ 左接线柱）" }
      ]
    }
  ],
  steps: [
    { title: "分析图甲电路结构", work: ["观察图甲，电源左短粗为负极、右长细为正极；电流从电源正极出发先经过开关 S，再分成两路分别经过 L₁ 和 L₂，最后汇合回到电源负极。", "因此 L₁ 与 L₂ 并联，开关 S 位于干路上，控制整个电路。"] },
    { title: "先连好包含 L₁ 的一条完整通路", work: ["图乙顶部电池盒右端标有“+”、左端标有“−”。用导线将电源正极（右端“+”）连到开关 S 右接线柱（图中右侧红线）。", "将开关 S 左接线柱连到灯泡 L₁ 右接线柱（图中上方蓝线），再将 L₁ 左接线柱连回电源负极（图中左侧红线）。"] },
    { title: "再把 L₂ 并联接入电路", work: ["把灯泡 L₂ 右接线柱连到开关 S 左接线柱（图中右下方蓝线），把 L₂ 左接线柱连到 L₁ 左接线柱（图中左下方蓝线）。", "检查全图，导线全部接在接线柱上且互不交叉。"], why: "从 S 左接线柱引出两根线分别去 L₁ 和 L₂，保证 S 在干路上同时控制两灯；L₂ 左接线柱接到 L₁ 左接线柱，避免了与上方导线交叉。" }
  ],
  scoring: [
    "参考分法：将 L₁ 与 L₂ 正确并联得 1 分。",
    "参考分法：开关 S 接在干路上得 1 分。",
    "参考分法：导线全部准确接在接线柱上且不交叉得 1 分。"
  ],
  check: "闭合图乙开关 S，电流从“+”经 S 到 S 左接线柱后分成两路，分别经过 L₁、L₂ 并在 L₁ 左接线柱汇合回“−”；断开 S 时两灯同时断路，与图甲完全一致。",
  pitfalls: ["不要把导线画成交叉的“X”形，也不要把支路导线直接搭在另一根导线中间而不接接线柱。"],
  summary: "由电路图连并联实物图用“先串后并”法：先连好主回路，再把第二只灯接到对应分支点与汇合点的接线柱上。"
},

"22": {
  keys: [
    { q: "燃烧0.2 kg的煤气", m: "煤气质量 $m_{\\text{煤气}}=0.2\\,\\text{kg}$，用来算煤气完全燃烧放出的热量。", at: [[1, "$m_{\\text{煤气}}=0.2\\,\\text{kg}$"]] },
    { q: "使20 kg的水温度从20℃升高到70℃", m: "水的质量 $m_{\\text{水}}=20\\,\\text{kg}$，温度升高 $\\Delta t=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$。", at: [[2, "$m_{\\text{水}}=20\\,\\text{kg}$"], [2, "$\\Delta t=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$"]] },
    { q: "水的比热容为4.2×10³ J/(kg·℃)", m: "已知水的比热容 $c_{\\text{水}}$，代入 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 求水吸收的热量。", at: [[2, "$c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$"]] },
    { q: "煤气的热值为4.2×10⁷ J/kg", m: "已知煤气热值 $q_{\\text{煤气}}$，代入 $Q_{\\text{放}}=m_{\\text{煤气}}q_{\\text{煤气}}$ 求放出的热量。", at: [[1, "$q_{\\text{煤气}}=4.2\\times10^7\\,\\text{J/kg}$"]] },
    { goal: true, q: "（1）0.2 kg煤气完全燃烧放出的热量；\n（2）水吸收的热量；\n（3）燃气灶烧水的效率", m: "依次用热值公式、比热容吸热公式和效率公式分步求解。" }
  ],
  crux: 3,
  end: [3, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{4.2\\times10^6\\,\\text{J}}{8.4\\times10^6\\,\\text{J}}\\times100\\%=50\\%$"],
  answer: "（1）$8.4\\times10^6\\,\\text{J}$；（2）$4.2\\times10^6\\,\\text{J}$；（3）$50\\%$",
  knowledge: [
    { name: "燃料燃烧放热与物体吸热公式", content: "燃料完全燃烧放出的热量 $Q_{\\text{放}}=mq$（$m$ 为燃料质量，$q$ 为热值）；物体升温吸收的热量 $Q_{\\text{吸}}=cm(t-t_0)$（$c$ 为比热容，$t_0$ 为初温，$t$ 为末温）。" },
    { name: "燃气灶的烧水效率", content: "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$，表示水吸收的有效热量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "三问层层递进：第（1）问用 $Q_{\\text{放}}=mq$ 算总热量，第（2）问用 $Q_{\\text{吸}}=cm(t-t_0)$ 算水吸收的热量，第（3）问用水吸收的热量与煤气放出热量的比值求效率。",
  steps: [
    {
      title: "第（1）问：求煤气完全燃烧放出的热量",
      work: [
        "已知 $m_{\\text{煤气}}=0.2\\,\\text{kg}$，$q_{\\text{煤气}}=4.2\\times10^7\\,\\text{J/kg}$。",
        "$Q_{\\text{放}}=m_{\\text{煤气}}q_{\\text{煤气}}=0.2\\,\\text{kg}\\times4.2\\times10^7\\,\\text{J/kg}=8.4\\times10^6\\,\\text{J}$"
      ],
      why: "本题中煤气给的是质量（kg）和对应的质量热值（J/kg），直接用 $Q_{\\text{放}}=mq$ 计算。"
    },
    {
      title: "第（2）问：求水吸收的热量",
      work: [
        "已知 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}$，$m_{\\text{水}}=20\\,\\text{kg}$，水升高的温度 $\\Delta t=70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=50\\,^\\circ\\text{C}$。",
        "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t=4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times20\\,\\text{kg}\\times50\\,^\\circ\\text{C}=4.2\\times10^6\\,\\text{J}$"
      ],
      why: "温度从 $20\\,^\\circ\\text{C}$ 升高到 $70\\,^\\circ\\text{C}$，温度变化量要用末温减去初温。"
    },
    {
      title: "第（3）问：求燃气灶烧水的效率",
      work: [
        "水吸收的热量是有效利用的能量，煤气完全燃烧放出的热量是总能量。",
        "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{4.2\\times10^6\\,\\text{J}}{8.4\\times10^6\\,\\text{J}}\\times100\\%=50\\%$",
        "答：（1）煤气完全燃烧放出的热量为 $8.4\\times10^6\\,\\text{J}$；（2）水吸收的热量为 $4.2\\times10^6\\,\\text{J}$；（3）燃气灶烧水的效率为 $50\\%$。"
      ],
      why: "烧水时有一部分热量散失到空气和锅体中，所以水吸收的热量小于煤气放出的热量，效率小于 $100\\%$。"
    }
  ],
  check: "反算核对：总热量 $8.4\\times10^6\\,\\text{J}$ 的 $50\\%$ 是 $8.4\\times10^6\\,\\text{J}\\times50\\%=4.2\\times10^6\\,\\text{J}$，恰好等于水吸收的热量；燃气灶实际效率通常在 $40\\%\\text{～}60\\%$ 左右，结果合理。",
  scoring: [
    "参考分法：第（1）问写出公式 $Q_{\\text{放}}=mq$ 得 1 分，代入带单位数据并得出 $8.4\\times10^6\\,\\text{J}$ 得 1 分。",
    "参考分法：第（2）问写出公式 $Q_{\\text{吸}}=cm(t-t_0)$ 得 1 分，代入带单位数据并得出 $4.2\\times10^6\\,\\text{J}$ 得 1 分。",
    "参考分法：第（3）问写出公式 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$ 得 1 分，算出 $50\\%$ 得 1 分。"
  ],
  pitfalls: ["科学记数法相乘时注意指数：$0.2\\,\\text{kg}\\times4.2\\times10^7\\,\\text{J/kg}=0.84\\times10^7\\,\\text{J}=8.4\\times10^6\\,\\text{J}$，不要错算成 $8.4\\times10^7\\,\\text{J}$。", "计算 $Q_{\\text{吸}}$ 时要用温度变化量 $50\\,^\\circ\\text{C}$，不要直接代入末温 $70\\,^\\circ\\text{C}$。"],
  summary: "热学综合计算按“放热 $Q_{\\text{放}}=mq$ → 吸热 $Q_{\\text{吸}}=cm\\Delta t$ → 效率 $\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$”三步走，每个数字紧跟单位。"
},

"23": {
  keys: [
    { q: "释放了8.4×10⁷ J热量", m: "氢燃料完全燃烧放出的热量 $Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$，三小问都要用到 $Q_{\\text{放}}$。", at: [[1, "$Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$"], [3, "$Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$"]] },
    { q: "这些热量完全被水吸收", m: "没有热量损失，即 $Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$。", at: [[2, "$Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$"]] },
    { q: "初温为20℃", m: "水的初温 $t_0=20\\,^\\circ\\text{C}$。", at: [[2, "$t_0=20\\,^\\circ\\text{C}$"]] },
    { q: "在一个标准大气压下", m: "一个标准大气压下水的沸点为 $100\\,^\\circ\\text{C}$，所以“烧开”意味着末温 $t=100\\,^\\circ\\text{C}$。", at: [[2, "一个标准大气压下水的沸点 $t=100\\,^\\circ\\text{C}$"]] },
    { q: "热机效率为50%", m: "有用功占燃料完全燃烧放出热量的 $50\\%$，即 $W_{\\text{有用}}=\\eta Q_{\\text{放}}$。", at: [[3, "$\\eta=50\\%$"]] },
    { goal: true, q: "所需氢燃料的质量、烧开水的质量、客车做的有用功", src: "第（1）～（3）问", m: "分别由 $Q_{\\text{放}}=mq$、$Q_{\\text{吸}}=cm\\Delta t$ 和 $\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}$ 变形求解。" }
  ],
  crux: 2,
  end: [3, "$W_{\\text{有用}}=\\eta Q_{\\text{放}}=50\\%\\times8.4\\times10^7\\,\\text{J}=4.2\\times10^7\\,\\text{J}$"],
  answer: "（1）$0.6\\,\\text{kg}$；（2）$250\\,\\text{kg}$；（3）$4.2\\times10^7\\,\\text{J}$",
  knowledge: [
    { name: "热值公式与吸热公式的变形", content: "由 $Q_{\\text{放}}=mq$ 可变形求燃料质量 $m=\\dfrac{Q_{\\text{放}}}{q}$；由 $Q_{\\text{吸}}=cm(t-t_0)$ 可变形求物体质量 $m=\\dfrac{Q_{\\text{吸}}}{c(t-t_0)}$。" },
    { name: "热机效率", content: "$\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}$（热机用来做有用功的能量与燃料完全燃烧放出的热量之比），求有用功用 $W_{\\text{有用}}=\\eta Q_{\\text{放}}$。" }
  ],
  idea: "三小问都以 $Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$ 为核心：第（1）问除以氢的热值求氢质量，第（2）问抓住“1 个标准大气压下烧开”确定末温 $100\\,^\\circ\\text{C}$ 求水的质量，第（3）问乘热机效率求有用功。",
  steps: [
    {
      title: "第（1）问：求所需氢燃料的质量",
      work: [
        "已知 $Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$，$q_{\\text{氢}}=1.4\\times10^8\\,\\text{J/kg}$。",
        "由 $Q_{\\text{放}}=m_{\\text{氢}}q_{\\text{氢}}$ 得：$m_{\\text{氢}}=\\dfrac{Q_{\\text{放}}}{q_{\\text{氢}}}=\\dfrac{8.4\\times10^7\\,\\text{J}}{1.4\\times10^8\\,\\text{J/kg}}=0.6\\,\\text{kg}$"
      ],
      why: "已知放出的总热量和热值，求所需燃料质量用总热量除以热值。"
    },
    {
      title: "第（2）问：求可以烧开水的质量",
      work: [
        "因为热量完全被水吸收，所以 $Q_{\\text{吸}}=Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$。",
        "一个标准大气压下水的沸点 $t=100\\,^\\circ\\text{C}$，已知水的初温 $t_0=20\\,^\\circ\\text{C}$，则水升高的温度 $\\Delta t=t-t_0=100\\,^\\circ\\text{C}-20\\,^\\circ\\text{C}=80\\,^\\circ\\text{C}$。",
        "由 $Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}\\Delta t$ 得：$m_{\\text{水}}=\\dfrac{Q_{\\text{吸}}}{c_{\\text{水}}\\Delta t}=\\dfrac{8.4\\times10^7\\,\\text{J}}{4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times80\\,^\\circ\\text{C}}=250\\,\\text{kg}$"
      ],
      why: "“烧开”是把水加热到沸点，一个标准大气压下水的沸点是 $100\\,^\\circ\\text{C}$，这是隐含的末温条件。"
    },
    {
      title: "第（3）问：求客车做的有用功",
      work: [
        "已知 $\\eta=50\\%$，$Q_{\\text{放}}=8.4\\times10^7\\,\\text{J}$。",
        "由 $\\eta=\\dfrac{W_{\\text{有用}}}{Q_{\\text{放}}}$ 得：$W_{\\text{有用}}=\\eta Q_{\\text{放}}=50\\%\\times8.4\\times10^7\\,\\text{J}=4.2\\times10^7\\,\\text{J}$",
        "答：（1）所需氢燃料的质量是 $0.6\\,\\text{kg}$；（2）可以烧开 $250\\,\\text{kg}$ 的水；（3）可驱动客车做的有用功是 $4.2\\times10^7\\,\\text{J}$。"
      ],
      why: "求有用功（有效利用的能量）要用效率乘燃料完全燃烧放出的总热量。"
    }
  ],
  check: "代入原公式验算：（1）$0.6\\,\\text{kg}\\times1.4\\times10^8\\,\\text{J/kg}=8.4\\times10^7\\,\\text{J}$；（2）$4.2\\times10^3\\,\\text{J/(kg}\\cdot{}^\\circ\\text{C)}\\times250\\,\\text{kg}\\times80\\,^\\circ\\text{C}=8.4\\times10^7\\,\\text{J}$；（3）$\\dfrac{4.2\\times10^7\\,\\text{J}}{8.4\\times10^7\\,\\text{J}}\\times100\\%=50\\%$，三问均准确无误。",
  scoring: [
    "参考分法：第（1）问写出变形公式 $m_{\\text{氢}}=\\dfrac{Q_{\\text{放}}}{q_{\\text{氢}}}$ 得 1 分，代入计算得出 $0.6\\,\\text{kg}$ 得 1 分。",
    "参考分法：第（2）问明确 $t=100\\,^\\circ\\text{C}$ 与公式得 1 分，代入数据并得出 $250\\,\\text{kg}$ 得 2 分。",
    "参考分法：第（3）问写出公式 $W_{\\text{有用}}=\\eta Q_{\\text{放}}$ 得 1 分，代入计算得出 $4.2\\times10^7\\,\\text{J}$ 得 1 分。"
  ],
  pitfalls: ["第（2）问容易漏看“在一个标准大气压下”所隐含的末温 $t=100\\,^\\circ\\text{C}$，把“烧开”当成升高 $100\\,^\\circ\\text{C}$ 而不是从 $20\\,^\\circ\\text{C}$ 升高到 $100\\,^\\circ\\text{C}$（升高 $80\\,^\\circ\\text{C}$）。", "第（1）问分子是 $10^7$、分母是 $10^8$，相除后是 $0.6\\,\\text{kg}$，不要算成 $6\\,\\text{kg}$。"],
  summary: "热学逆向计算先写出原公式再变形，看到“1 个标准大气压下烧开水”立刻想到末温 $t=100\\,^\\circ\\text{C}$。"
},

"24": {
  keys: [
    { q: "研究冰的熔化特点", m: "实验需要每隔一定时间记录一次温度和状态，所以除了温度计还需要测时间的仪器。", at: [[1, "还需要测量时间的**秒表**"]] },
    { q: "利用烧杯中的水给试管里的冰加热", m: "这叫水浴法加热，能让冰受热均匀且升温较慢，便于记录数据。", at: [[2, "水浴法加热的目的是**使冰受热均匀**"]] },
    { q: "BC 段从 5 min 到 15 min 温度保持 0℃", src: "题图丙", m: "BC 段是冰的熔化过程，第 7 min 在 5 min 到 15 min 之间，处于固液共存态。", at: [[3, "BC 段（5～15 min）温度保持 0℃ 不变"], [3, "第 7 min 处于 5 min 和 15 min 之间"]] },
    { q: "丙图中AB段和CD段的倾斜程度不同", m: "同一物质质量不变、吸收相同热量时，升温快慢不同，说明固态冰和液态水的比热容不同。", at: [[4, "表明冰和水的**比热容**不同"]] },
    { q: "最低气温可达−50℃", m: "测温液体在 −50℃ 时必须保持液态，凝固点要低于 −50℃。", at: [[5, "酒精的凝固点是 −117℃，在 −50℃ 时仍是液态"]] }
  ],
  crux: 4,
  answer: "（1）秒表；（2）碎冰粒；使冰受热均匀；（3）BC；固液共存态；（4）比热容；（5）酒精；（6）增加冰的质量（或调小酒精灯火焰、降低烧杯中水的初温等）",
  knowledge: [
    { name: "探究晶体熔化的实验要点", content: "用碎冰粒并采用水浴法加热，可使冰受热均匀且熔化较慢、便于观察；晶体在熔化过程中持续吸热、温度不变，处于固液共存态。" },
    { name: "由升温图像比较比热容", content: "质量相同的两种物质用相同热源加热，相同时间内吸热相等；图线越陡（升温越快），说明该物质的比热容越小。" }
  ],
  idea: "先把握水浴法与碎冰粒的作用，再在图丙里定位 AB（冰升温）、BC（冰熔化）、CD（水升温）三段，最后结合表格凝固点与影响熔化快慢的因素逐问作答。",
  figures: [
    {
      svg: figQ24,
      caption: "图丙关键信息：BC 段（5～15 min）为熔化段，第 7 min 在 BC 段内；AB 段比 CD 段更陡",
      legend: [
        { color: "#e11d48", style: "solid", label: "BC 熔化段（5～15 min，0℃ 不变，固液共存）" },
        { color: "#2563eb", style: "dashed", label: "第 7 min 位置及 D 点 (25 min, 10℃) 读点辅助线" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：补全测量器材", work: ["图甲中已有测量温度的温度计，实验要绘制温度随时间变化的图像，因此还需要测量时间的**秒表**（或停表）。"] },
    { title: "第（2）问：碎冰粒与水浴法", work: ["小试管内应放**碎冰粒**，这样冰能与温度计玻璃泡充分接触，受热更均匀。", "利用烧杯中的水给试管里的冰加热，这种水浴法加热的目的是**使冰受热均匀**（同时升温速度较慢，方便观察和记录）。"] },
    { title: "第（3）问：读熔化段与第 7 min 状态", work: ["图丙中 BC 段（5～15 min）温度保持 0℃ 不变，因此熔化过程是 **BC** 段。", "第 7 min 处于 5 min 和 15 min 之间，冰正在熔化，既有未熔化的冰又有已熔化的水，所以处于**固液共存态**。"] },
    { title: "第（4）问：分析 AB 段与 CD 段倾斜程度不同", work: ["冰熔化成水后质量不变，用同一酒精灯加热，相同时间内吸收的热量相等。", "图丙中 AB 段（冰）5 min 升温 10℃，CD 段（水）10 min 才升温 10℃，吸收相同热量时水的温度变化比冰小，表明冰和水的**比热容**不同（水的比热容比冰大）。"], why: "根据 $Q=cm\\Delta t$，质量 $m$ 和吸热 $Q$ 相同时，比热容 $c$ 越大，温度变化 $\\Delta t$ 越小，图线越平缓。" },
    { title: "第（5）问：选择测温液体", work: ["由题干表格可知，汞的凝固点是 −39℃，在 −50℃ 时汞已经凝固成固态，无法测温。", "酒精的凝固点是 −117℃，在 −50℃ 时仍是液态（且低于沸点 78℃），因此应选用**酒精**。"] },
    { title: "第（6）问：延长冰熔化时间的方法", work: ["冰熔化太快是因为冰太少或单位时间传给冰的热量太多，因此可以**增加冰的质量**（或者调小酒精灯火焰、降低烧杯中水的初温等）。"] }
  ],
  scoring: ["参考分法：本题共 8 个空，每空 1 分，第（6）问写出任意一条合理方法即可得 1 分。"],
  pitfalls: ["第（5）问比较负数大小不要看反：−50℃ 比 −39℃ 更低，汞早已结成固体；−50℃ 比 −117℃ 高，酒精仍是液体。", "第（3）问注意题干要求从“AC”“BC”“AD”中选，BC 段才是熔化段。"],
  summary: "冰熔化实验牢记四要点：碎冰水浴受热匀，水平段是熔化固液共存，冰陡水缓因比热容不同，低温测温选凝固点更低的液体。"
},

"25": {
  keys: [
    { q: "安装铁架台下面的铁圈时", m: "组装装置要自下而上，先点燃酒精灯确定外焰高度，再固定铁圈。", at: [[1, "需要用酒精灯的**外焰**加热，安装下面铁圈时**需要**点燃酒精灯"]] },
    { q: "a温度计测量试管内的水温，b温度计测量烧杯内的水温", m: "试管里的水达到沸点后与烧杯里的沸水没有温度差，不能继续吸热、不会沸腾，所以要记录烧杯里 b 温度计的示数。", at: [[2, "试管内的水不会沸腾，因此需记录 **b** 温度计的示数"]] },
    { q: "图乙温度计 80℃ 到 90℃ 之间有 5 个小格", src: "题图乙", m: "每个小格代表 $2\\,^\\circ\\text{C}$（分度值为 $2\\,^\\circ\\text{C}$），液柱在 90℃ 上方第 2 格，读数为 94℃。", at: [[3, "分度值是 $2\\,^\\circ\\text{C}$，液柱液面在 90℃ 上方第 2 小格处，示数为 **94**℃"]] },
    { q: "从第6 min开始，持续加热，温度计的示数不再变化", m: "结合表格 6～8 min 温度保持 98℃，说明水的沸点是 98℃，沸腾时持续吸热、温度保持不变。", at: [[4, "6～8 min 为一条在 98℃ 处的水平线段"], [5, "水沸腾时的特点是**持续吸热，温度保持不变**"]] },
    { q: "开始加热到沸腾的时间过长", m: "水吸收到沸点需要的热量太多，或者热源供热慢、散热多。", at: [[6, "可能是**水的质量过多**"]] }
  ],
  crux: 2,
  answer: "（1）需要；（2）b；（3）热胀冷缩；94；水中产生大量气泡，气泡上升过程中逐渐变大，到水面破裂；（4）描点连线图像见下方图解；（5）持续吸热，温度保持不变；（6）水的质量过多（或水的初温过低、酒精灯火焰较小、烧杯未加盖等）",
  knowledge: [
    { name: "液体沸腾的两个必要条件", content: "①温度达到沸点；②继续吸收热量。两个条件缺一不可，且沸腾过程中持续吸热、温度保持不变。" },
    { name: "水沸腾前后的气泡现象", content: "沸腾前，气泡在上升过程中遇到上层较冷的水，气泡变小；沸腾时，水中产生大量气泡，气泡上升过程中不断变大，到达水面破裂。" }
  ],
  idea: "先把握“自下而上用外焰”和“试管内水不能沸腾”两个核心原理，再精准数清图乙温度计的分度值（2℃）读出 94℃，最后描点连线总结沸腾特点。",
  figures: [
    {
      svg: figQ25,
      caption: "第 25 题第（4）问标准图像：先标出横纵坐标刻度，再依次描出 9 个数据点并用平滑线条连接",
      legend: [
        { color: "#e11d48", style: "solid", label: "描点连线得到的水温随时间变化图像（沸点 98℃）" },
        { color: "#2563eb", style: "dashed", label: "第 3 min（94℃）与第 6 min（开始沸腾）辅助线" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：安装下面铁圈时是否点燃酒精灯", work: ["实验需要用酒精灯的**外焰**加热，安装下面铁圈时**需要**点燃酒精灯，观察外焰的高度后再固定铁圈位置，保证外焰正好接触陶土网底部。"] },
    { title: "第（2）问：记录哪支温度计", work: ["烧杯里的水直接受酒精灯加热，达到沸点后能继续吸热而沸腾。", "试管里的水通过烧杯里的水吸热，当烧杯里的水沸腾时温度保持在沸点不变，试管里的水虽然能升到沸点，但内外没有温度差、无法继续吸热，所以试管内的水不会沸腾，因此需记录 **b** 温度计的示数。"], why: "液体沸腾必须同时满足“达到沸点”和“继续吸热”两个条件，试管内的水缺少第二个条件。" },
    { title: "第（3）问：温度计原理、读数与沸腾现象", work: ["液体温度计是根据液体**热胀冷缩**的原理制成的。", "观察图乙，80℃ 到 90℃ 之间分成 5 个小格，分度值是 $2\\,^\\circ\\text{C}$，液柱液面在 90℃ 上方第 2 小格处，示数为 **94**℃。", "判断水在沸腾的典型现象是：**水中产生大量气泡，气泡上升过程中逐渐变大，到水面破裂**。"] },
    { title: "第（4）问：绘制温度—时间图像", work: ["在图丙方格纸上，横轴每 1 格标 1 min（0～9 min），纵轴每 1 格代表 1℃（从 88℃ 标到 98℃）。", "把第 3 min 的 94℃ 补进表格，依次描出（0，88）、（1，90）、（2，92）、（3，94）、（4，95.5）、（5，97）、（6，98）、（7，98）、（8，98）共 9 个点，用平滑线依次连接，其中 6～8 min 为一条在 98℃ 处的水平线段。"] },
    { title: "第（5）问：总结水沸腾时的特点", work: ["从第 6 min 到第 8 min，酒精灯仍在持续加热，但水温始终保持在 98℃ 不变，说明水沸腾时的特点是**持续吸热，温度保持不变**。"] },
    { title: "第（6）问：分析加热时间过长的原因", work: ["从开始加热到沸腾用时过长，可能是**水的质量过多**（或水的初温过低、酒精灯火焰较小、烧杯没有加盖导致散热过多等）。"] }
  ],
  scoring: [
    "参考分法：第（1）～（3）、（5）、（6）问共 7 个空，每空 1 分。",
    "参考分法：第（4）问坐标刻度标注合理、9 个点描点准确（含第 3 min 的 94℃）且连线规范得 1 分。"
  ],
  pitfalls: ["读图乙温度计时一定要先数清 80℃ 到 90℃ 之间有几小格：本题只有 5 小格，每格是 2℃，不要想当然按每格 1℃ 错读成 92℃。", "第（4）问作图别漏了表格里空着的第 3 min 数据点（94℃），也别忘了标纵轴和横轴的数字刻度。"],
  summary: "水沸腾实验记牢三点：自下而上先点灯、烧杯水沸试管不沸（无温差不吸热）、读温度计先算分度值再读数。"
},

"26": {
  keys: [
    { q: "两个相同规格的电加热器", m: "热源相同，保证相等时间内两种液体吸收的热量相等，可用加热时间反映吸热多少。", at: [[1, "使水和食用油在相等时间内**吸收的热量相等**"], [2, "用**加热时间**来反映吸收热量的多少"]] },
    { q: "加热 4 min 时，甲从 30℃ 升到 46℃（升 16℃），乙从 10℃ 升到 42℃（升 32℃）", src: "题干表格", m: "相同时间（吸热相等）内，甲升高 16℃，乙升高 32℃，乙温度变化更大，甲吸热能力更强。", at: [[4, "甲升高的温度 $\\Delta t_{\\text{甲}}=46\\,^\\circ\\text{C}-30\\,^\\circ\\text{C}=16\\,^\\circ\\text{C}$"], [4, "乙升高的温度 $\\Delta t_{\\text{乙}}=42\\,^\\circ\\text{C}-10\\,^\\circ\\text{C}=32\\,^\\circ\\text{C}$"]] },
    { q: "甲每分钟升高 4℃，乙每分钟升高 8℃", src: "题干表格", m: "升高相同温度（如 16℃）时，甲需 4 min、乙只需 2 min，甲加热时间更长、吸热更多。", at: [[4, "升高相同温度（例如都升高 16℃）时，甲需要加热 4 min，乙只需加热 2 min"]] }
  ],
  crux: 4,
  answer: "（1）天平；吸收的热量相等；（2）加热时间；等于；（3）质量；升高的温度；（4）①甲；②乙；弱",
  knowledge: [
    { name: "比较不同物质吸热能力的两种方法", content: "必须控制两种物质的**质量**相同：①吸收相同热量（加热相同时间），比较**升高的温度**，升温越小的吸热能力越强；②升高相同的温度，比较**吸收的热量**（加热时间），加热时间越长的吸热能力越强。" },
    { name: "转换法与控制变量法", content: "用相同规格的电加热器，通过比较**加热时间**反映吸收热量的多少（转换法）；只改变物质种类，控制液体质量和热源相同（控制变量法）。" }
  ],
  idea: "先把握本实验的两个方法（控制质量相同、用加热时间代表吸热多少），再把表格里甲、乙各自**升高的温度**算出来对比，不要只看末温。",
  figures: [
    {
      svg: figQ26,
      caption: "加热 4 min（吸收相同热量）时，甲从 30℃ 升到 46℃（升 16℃），乙从 10℃ 升到 42℃（升 32℃）",
      legend: [
        { color: "#2563eb", style: "solid", label: "甲（4 min 升高 16℃，升温慢、吸热能力强）" },
        { color: "#e11d48", style: "solid", label: "乙（4 min 升高 32℃，升温快、吸热能力弱）" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：测量仪器与相同加热器的目的", work: ["实验要控制甲、乙两种液体的质量相同，除图中的温度计和题中提到的秒表外，还需要测量质量的**天平**。", "选用两个相同规格的电加热器，目的是使水和食用油在相等时间内**吸收的热量相等**。"] },
    { title: "第（2）问：转换法与 4 min 吸热比较", work: ["既然相同电加热器在相同时间内放热相等，本实验就用**加热时间**来反映吸收热量的多少。", "加热 4 min 时，甲、乙的加热时间相同且电加热器规格相同，所以甲吸收的热量**等于**乙吸收的热量。"], why: "吸收热量的多少只看电加热器规格和加热时间，与液体的初温、末温无关。" },
    { title: "第（3）问：控制变量与判断依据", work: ["比较不同物质的吸热能力时，应量取**质量**相同的甲、乙两种液体（注意不是体积相同，因为水和食用油密度不同，体积相同时质量不同）。", "当甲、乙两种液体吸收相同热量（加热相同时间）时，通过比较**升高的温度**来判断吸热能力的强弱。"] },
    { title: "第（4）问：用表格数据比较甲、乙的吸热本领", work: ["① 由表格知，甲每 1 min 升高 4℃，乙每 1 min 升高 8℃。升高相同温度（例如都升高 16℃）时，甲需要加热 4 min，乙只需加热 2 min，所以吸收热量较多的物质是**甲**，甲的吸热能力较强。", "② 都加热 4 min（吸收相同热量）时，甲升高的温度 $\\Delta t_{\\text{甲}}=46\\,^\\circ\\text{C}-30\\,^\\circ\\text{C}=16\\,^\\circ\\text{C}$，乙升高的温度 $\\Delta t_{\\text{乙}}=42\\,^\\circ\\text{C}-10\\,^\\circ\\text{C}=32\\,^\\circ\\text{C}$。温度变化较大的物质是**乙**，说明乙更容易升温、吸热能力较**弱**。"], why: "吸热能力强意味着“难升温”：吸收相同热量时温度升高得少，或者升高相同温度时需要吸收更多热量。" }
  ],
  scoring: ["参考分法：本题共 9 个空，每空 1 分。"],
  pitfalls: ["第（2）问极易看末温 46℃ > 42℃ 而错填“大于”：相同加热器加热相同时间（都是 4 min），吸收的热量一定**等于**。", "第（3）问不要填“体积”：水和食用油密度不同，探究吸热能力必须控制**质量**相同。", "第（4）问算温度变化量一定要用“末温减初温”，不能直接拿末温 46℃ 和 42℃ 去比。"],
  summary: "比较物质吸热能力记清三句话：控质量不控体积、吸热多少看加热时间、吸热越强越难升温。"
}

} };
})();
