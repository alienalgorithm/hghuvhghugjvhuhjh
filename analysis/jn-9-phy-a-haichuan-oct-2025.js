/* 2025年10月济南市高新区海川中学九年级上学期月考物理试题 · 逐题精讲 */
(function () {
const W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", INK = "#1f2937";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 15}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${-10 * s},${-4.2 * s} L${-10 * s},${4.2 * s} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.4}" fill="${c || INK}"/>`;
const lamp = (cx, cy, r, c) => { const R = r || 12, d = +(R * 0.707).toFixed(1); return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${c || INK}" stroke-width="1.8"/><path d="M${cx - d},${cy - d} L${cx + d},${cy + d} M${cx + d},${cy - d} L${cx - d},${cy + d}" stroke="${c || INK}" stroke-width="1.6" fill="none"/>`; };
const swH = (x1, x2, y, closed, c) => closed
  ? `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c || INK}" stroke-width="2.2" stroke-linecap="round"/>${dot(x1, y, 2.8, c || INK)}${dot(x2, y, 2.8, c || INK)}`
  : `<line x1="${x1}" y1="${y}" x2="${x2 - 2}" y2="${y - 14}" stroke="${c || INK}" stroke-width="2" stroke-linecap="round"/>${dot(x1, y, 2.8, c || INK)}${dot(x2, y, 2.8, c || INK)}`;

/* 7 题：开关 S、S₁ 两种状态对比 */
const q7Panel = (ox, s1Closed, title) => {
  const c = s1Closed ? RED : BLUE;
  const base = `<g ${W}>
    <path d="M${ox + 16},58 H${ox + 28} M${ox + 58},58 H${ox + 98} M${ox + 108},58 H${ox + 136} M${ox + 160},58 H${ox + 184} V166 H${ox + 16} V124 M${ox + 16},100 V58"/>
    <path d="M${ox + 76},58 V112 H${ox + 104} M${ox + 136},112 H${ox + 184}"/>
  </g>`;
  const active = s1Closed
    ? `<g stroke="${RED}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M${ox + 98},58 H${ox + 76} V112 H${ox + 184} V58 H${ox + 160} M${ox + 136},58 H${ox + 108}"/>
      </g>${head(ox + 76, 88, 90, RED, 0.9)}${head(ox + 158, 112, 0, RED, 0.9)}${head(ox + 184, 82, -90, RED, 0.9)}${head(ox + 120, 58, 180, RED, 0.9)}`
    : `<g stroke="${BLUE}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M${ox + 98},58 H${ox + 16} V100 M${ox + 16},124 V166 H${ox + 184} V58 H${ox + 160} M${ox + 136},58 H${ox + 108}"/>
      </g>${head(ox + 83, 58, 180, BLUE, 0.85)}${head(ox + 16, 82, 90, BLUE, 0.9)}${head(ox + 108, 166, 0, BLUE, 0.9)}${head(ox + 184, 134, -90, BLUE, 0.9)}${head(ox + 120, 58, 180, BLUE, 0.9)}`;
  const bat = `<line x1="${ox + 98}" y1="43" x2="${ox + 98}" y2="73" stroke="${INK}" stroke-width="1.8"/><line x1="${ox + 108}" y1="50" x2="${ox + 108}" y2="66" stroke="${INK}" stroke-width="4.2"/>`;
  return `${tx(ox + 100, 20, title, INK, 14, "middle")}${base}${active}${bat}
    ${swH(ox + 28, ox + 58, 58, true, s1Closed ? INK : BLUE)}
    ${swH(ox + 104, ox + 136, 112, s1Closed, s1Closed ? RED : INK)}
    ${lamp(ox + 148, 58, 12, c)}${lamp(ox + 16, 112, 12, s1Closed ? INK : BLUE)}
    ${dot(ox + 76, 58, 3.4)}${dot(ox + 184, 112, 3.4)}
    ${tx(ox + 91, 40, "+", INK, 13, "end")}${tx(ox + 115, 40, "−", INK, 13)}
    ${tx(ox + 43, 80, "S", INK, 14, "middle")}${tx(ox + 120, 134, "S₁", INK, 14, "middle")}
    ${tx(ox + 148, 40, "L₁", INK, 14, "middle")}${tx(ox + 34, 117, "L₂", INK, 14)}
    ${tx(ox + 100, 192, s1Closed ? "L₂ 被短接，仅 L₁ 亮" : "两灯串联，均发光", c, 13, "middle")}`;
};
const figQ7 = svg(448, 206, `${q7Panel(14, false, "闭合 S、断开 S₁")}${q7Panel(236, true, "同时闭合 S、S₁")}`);

/* 10 题：图 B 与图 C 电流表接法对比 */
const meterC = (cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="13" fill="#fff" stroke="${c || INK}" stroke-width="1.8"/>${tx(cx, cy + 5, "A", c || INK, 15, "middle")}`;
const q10B = () => {
  const ox = 16;
  return `${tx(ox + 96, 20, "图 B（正确：正进负出）", INK, 14, "middle")}
    <g ${W}><path d="M${ox + 22},102 V50 H${ox + 125} M${ox + 151},50 H${ox + 178} V102 M${ox + 178},126 V174 H${ox + 68} M${ox + 38},174 H${ox + 22} V112 M${ox + 88},50 V102 M${ox + 88},126 V174"/></g>
    <g stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${ox + 22},102 V50 H${ox + 125} M${ox + 151},50 H${ox + 178} V102 M${ox + 178},126 V174 H${ox + 68} M${ox + 38},174 H${ox + 22} V112"/></g>
    ${head(ox + 22, 74, -90, BLUE, 0.9)}${head(ox + 114, 50, 0, BLUE, 0.9)}${head(ox + 168, 50, 0, BLUE, 0.9)}${head(ox + 178, 86, 90, BLUE, 0.9)}${head(ox + 132, 174, 180, BLUE, 0.9)}${head(ox + 22, 142, -90, BLUE, 0.9)}
    <line x1="${ox + 8}" y1="102" x2="${ox + 36}" y2="102" stroke="${INK}" stroke-width="1.8"/><line x1="${ox + 15}" y1="112" x2="${ox + 29}" y2="112" stroke="${INK}" stroke-width="4.2"/>
    ${swH(ox + 38, ox + 68, 174, true, BLUE)}${lamp(ox + 88, 114, 12, INK)}${lamp(ox + 178, 114, 12, BLUE)}${meterC(ox + 138, 50, BLUE)}
    ${dot(ox + 88, 50, 3.2)}${dot(ox + 88, 174, 3.2)}
    ${tx(ox + 120, 38, "+", BLUE, 14, "middle")}${tx(ox + 156, 38, "−", BLUE, 14, "middle")}
    ${tx(ox + 106, 119, "L₁", INK, 14)}${tx(ox + 195, 119, "L₂", INK, 14)}${tx(ox + 53, 196, "S", INK, 14, "middle")}`;
};
const q10C = () => {
  const ox = 236;
  return `${tx(ox + 96, 20, "图 C（错误：负进正出）", INK, 14, "middle")}
    <g ${W}><path d="M${ox + 22},102 V50 H${ox + 178} V102 M${ox + 178},126 V174 H${ox + 151} M${ox + 125},174 H${ox + 68} M${ox + 38},174 H${ox + 22} V112 M${ox + 88},50 V102 M${ox + 88},126 V174"/></g>
    <g stroke="${RED}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${ox + 22},102 V50 H${ox + 178} V102 M${ox + 178},126 V174 H${ox + 151} M${ox + 125},174 H${ox + 68} M${ox + 38},174 H${ox + 22} V112"/></g>
    ${head(ox + 22, 74, -90, RED, 0.9)}${head(ox + 136, 50, 0, RED, 0.9)}${head(ox + 178, 86, 90, RED, 0.9)}${head(ox + 162, 174, 180, RED, 0.9)}${head(ox + 106, 174, 180, RED, 0.9)}${head(ox + 22, 142, -90, RED, 0.9)}
    <line x1="${ox + 8}" y1="102" x2="${ox + 36}" y2="102" stroke="${INK}" stroke-width="1.8"/><line x1="${ox + 15}" y1="112" x2="${ox + 29}" y2="112" stroke="${INK}" stroke-width="4.2"/>
    ${swH(ox + 38, ox + 68, 174, true, RED)}${lamp(ox + 88, 114, 12, INK)}${lamp(ox + 178, 114, 12, RED)}${meterC(ox + 138, 174, RED)}
    ${dot(ox + 88, 50, 3.2)}${dot(ox + 88, 174, 3.2)}
    ${tx(ox + 120, 198, "+", RED, 14, "middle")}${tx(ox + 156, 198, "−", RED, 14, "middle")}
    ${tx(ox + 106, 119, "L₁", INK, 14)}${tx(ox + 195, 119, "L₂", INK, 14)}${tx(ox + 53, 196, "S", INK, 14, "middle")}`;
};
const figQ10 = svg(452, 212, `${q10B()}${q10C()}`);

/* 13 题：晶体熔化图像与固态/液态升温对比 */
const figQ13 = svg(430, 240, `<g ${W}>
  <path d="M64,222 V24 M64,152 H390"/>
  <path d="M114,152 H214" stroke-width="2.8"/>
  <path d="M314,96 L364,68" stroke-width="1.8"/>
  <path d="M64,208 H70 M64,180 H70 M64,124 H70 M64,96 H70 M64,68 H70"/>
  <path d="M114,152 V146 M164,152 V146 M214,152 V146 M264,152 V146 M314,152 V146 M364,152 V146"/>
</g>${head(64, 18, -90, INK)}${head(396, 152, 0, INK)}
  <path d="M64,208 L114,152" stroke="${BLUE}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M214,152 L314,96" stroke="${RED}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M64,208 H114 V152" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>
  <path d="M64,96 H314 V152" stroke="${RED}" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>
  ${dot(64, 208, 3.5, BLUE)}${dot(114, 152, 3.5, BLUE)}${dot(214, 152, 3.5, RED)}${dot(314, 96, 3.5, RED)}
  ${tx(56, 212, "−10", INK, 13, "end")}${tx(56, 157, "0", INK, 13, "end")}${tx(56, 100, "10", INK, 13, "end")}
  ${tx(114, 140, "5", INK, 13, "middle")}${[10, 15, 20, 25].map((v) => tx(64 + v * 10, 170, v, INK, 13, "middle")).join("")}
  ${it(76, 28, 't<tspan font-style="normal">/℃</tspan>', INK, 15)}
  ${it(388, 174, 't<tspan font-style="normal">/min</tspan>', INK, 15, "middle")}
  ${tx(164, 138, "熔化（0℃）", INK, 13, "middle")}
  ${tx(122, 206, "5 min 升 10℃", BLUE, 13)}
  ${tx(264, 86, "10 min 升 10℃", RED, 13, "middle")}`);

/* 20 题：标准并联电路图（干路开关 S 位于电源正极与并联节点之间） */
const figQ20 = svg(420, 224, `<g ${W}>
  <path d="M174,44 H74 V178 H196 M224,178 H346 V44 H296 M258,44 H186 M74,114 H196 M224,114 H346"/>
</g>
  <line x1="174" y1="36" x2="174" y2="52" stroke="${INK}" stroke-width="4.4"/>
  <line x1="186" y1="28" x2="186" y2="60" stroke="${INK}" stroke-width="1.8"/>
  ${swH(258, 296, 44, false, INK)}
  ${lamp(210, 114, 14, INK)}${lamp(210, 178, 14, INK)}
  ${dot(74, 114, 3.8)}${dot(346, 114, 3.8)}
  <path d="M210,32 H242" stroke="${RED}" stroke-width="2" fill="none"/>${head(246, 32, 0, RED, 0.85)}
  <path d="M360,64 V94" stroke="${RED}" stroke-width="2" fill="none"/>${head(360, 98, 90, RED, 0.85)}
  <path d="M60,94 V64" stroke="${RED}" stroke-width="2" fill="none"/>${head(60, 60, -90, RED, 0.85)}
  <path d="M306,102 H276" stroke="${BLUE}" stroke-width="2" fill="none"/>${head(272, 102, 180, BLUE, 0.85)}
  <path d="M306,166 H276" stroke="${BLUE}" stroke-width="2" fill="none"/>${head(272, 166, 180, BLUE, 0.85)}
  ${tx(166, 28, "−", INK, 14, "end")}${tx(194, 28, "+", INK, 14)}
  ${tx(277, 68, "S", INK, 15, "middle")}
  ${tx(210, 92, "L₁", INK, 15, "middle")}${tx(210, 212, "L₂", INK, 15, "middle")}`);

/* 21 题：实物图连线（0~3A 与 L₂ 串联，无交叉） */
const physLamp = (cx, cy) => `<rect x="${cx - 34}" y="${cy - 8}" width="68" height="16" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>
  <rect x="${cx - 10}" y="${cy - 16}" width="20" height="10" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>
  <circle cx="${cx}" cy="${cy - 28}" r="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>
  <path d="M${cx - 4},${cy - 20} C${cx - 5},${cy - 30} ${cx + 5},${cy - 30} ${cx + 4},${cy - 20}" stroke="${INK}" stroke-width="1.2" fill="none"/>
  ${dot(cx - 24, cy, 4.2)}${dot(cx + 24, cy, 4.2)}`;
const physMeter = (x, y, w, h, p1, p2, p3, dialAngle) => {
  const cx = x + w / 2, dy = y + 6, dh = 42, py = y + h;
  const rad = dialAngle * Math.PI / 180;
  const nx = (cx + Math.cos(rad) * 24).toFixed(1), ny = (dy + dh - 5 + Math.sin(rad) * 24).toFixed(1);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/>
    <rect x="${x + 8}" y="${dy}" width="${w - 16}" height="${dh}" fill="#fff" stroke="${INK}" stroke-width="1.3"/>
    <path d="M${x + 18},${dy + 24} Q${cx},${dy + 5} ${x + w - 18},${dy + 24}" stroke="${INK}" stroke-width="1.4" fill="none"/>
    <line x1="${cx}" y1="${dy + dh - 5}" x2="${nx}" y2="${ny}" stroke="${INK}" stroke-width="1.6"/>
    ${tx(cx + 14, dy + dh - 8, "A", INK, 14, "middle")}
    ${tx(p1, py - 11, "−", INK, 13, "middle")}${tx(p2, py - 11, "0.6", INK, 13, "middle")}${tx(p3, py - 11, "3", INK, 13, "middle")}
    <circle cx="${p1}" cy="${py}" r="4.6" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="${p2}" cy="${py}" r="4.6" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="${p3}" cy="${py}" r="4.6" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
};
const figQ21 = svg(444, 296, `<g>
  <rect x="160" y="32" width="54" height="22" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>
  <rect x="214" y="32" width="54" height="22" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/>
  <rect x="206" y="32" width="8" height="22" fill="#9ca3af" stroke="${INK}" stroke-width="1.2"/>
  <rect x="260" y="32" width="8" height="22" fill="#9ca3af" stroke="${INK}" stroke-width="1.2"/>
  <rect x="268" y="38" width="6" height="10" fill="#9ca3af" stroke="${INK}" stroke-width="1.4"/>
  ${tx(160, 25, "−", INK, 15, "middle")}${tx(272, 25, "+", INK, 15, "middle")}
</g><g>
  <rect x="322" y="38" width="72" height="16" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>
  <line x1="334" y1="46" x2="376" y2="26" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  ${dot(334, 46, 4.2)}${dot(382, 46, 4.2)}${tx(358, 70, "S", INK, 15, "middle")}
</g>
  ${physMeter(168, 80, 108, 82, 188, 222, 256, -125)}
  ${physLamp(112, 232)}${physLamp(314, 232)}
  ${tx(155, 214, "L₁", INK, 15)}${tx(346, 192, "L₂", INK, 15)}
  <g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round">
    <path d="M160,43 C62,48 42,146 88,232"/>
    <path d="M274,43 Q304,40 334,46"/>
    <path d="M382,46 C428,96 422,220 338,232"/>
  </g>
  <g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round">
    <path d="M136,232 C156,280 318,280 338,232"/>
    <path d="M256,166.6 C256,198 280,200 290,232"/>
    <path d="M188,166.6 C188,180 166,180 136,180 C92,180 80,188 88,232"/>
  </g>
  ${tx(237, 286, "①", RED, 16, "middle")}${tx(284, 194, "②", RED, 16, "middle")}${tx(134, 170, "③", RED, 16, "middle")}`);

/* 23 题：水沸腾温度随时间变化的图像（0~9 min, 90~100℃） */
const q23x = (t) => 62 + t * 30, q23y = (T) => 210 - (T - 90) * 17;
const q23Pts = [[0, 90], [1, 92], [2, 94], [3, 96], [4, 98], [5, 98], [6, 98], [7, 98], [8, 98]];
const figQ23 = svg(430, 250, `<g stroke="#cbd5e1" stroke-width="1">
  ${Array.from({ length: 10 }, (_, i) => `<line x1="${q23x(i + 1)}" y1="40" x2="${q23x(i + 1)}" y2="210"/>`).join("")}
  ${Array.from({ length: 10 }, (_, i) => `<line x1="62" y1="${q23y(91 + i)}" x2="362" y2="${q23y(91 + i)}"/>`).join("")}
</g><g ${W}>
  <path d="M62,210 V22 M62,210 H386"/>
</g>${head(62, 16, -90, INK)}${head(392, 210, 0, INK)}
  <line x1="${q23x(4)}" y1="${q23y(98)}" x2="${q23x(4)}" y2="210" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>
  <path d="M${q23x(0)},${q23y(90)} L${q23x(4)},${q23y(98)} L${q23x(8)},${q23y(98)}" stroke="${RED}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${q23Pts.map(([t, T]) => dot(q23x(t), q23y(T), 4, RED)).join("")}
  ${[90, 92, 94, 96, 98, 100].map((T) => tx(54, q23y(T) + 4, T, INK, 13, "end")).join("")}
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => tx(q23x(t), 228, t, INK, 13, "middle")).join("")}
  ${tx(74, 28, "温度/℃", INK, 14)}${tx(374, 244, "时间/min", INK, 14, "middle")}
  ${tx(256, 30, "第 4 min 起 98℃ 沸腾", BLUE, 13, "middle")}`);

/* 24 题：图丙（升温相同比时间）与图丁（温度变化相同比吸热） */
const figQ24 = svg(452, 228, `
  ${tx(120, 20, "图丙：取相同升温", INK, 14, "middle")}
  <g ${W}>
    <path d="M46,184 V34 M46,184 H206"/>
    <path d="M46,146 L168,54 M46,146 L184,110" stroke-width="2"/>
  </g>${head(46, 28, -90, INK)}${head(212, 184, 0, INK)}
  <path d="M46,120 H145.7 M80.5,120 V184 M145.7,120 V184" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>
  ${dot(80.5, 120, 3.6, BLUE)}${dot(145.7, 120, 3.6, BLUE)}
  ${tx(58, 40, "温度/℃", INK, 13)}${tx(192, 218, "时间/min", INK, 13, "middle")}
  ${tx(174, 58, "沙子", INK, 13)}${tx(190, 114, "水", INK, 13)}
  ${it(80.5, 200, 't<tspan font-size="10" dy="3" font-style="normal">沙</tspan>', BLUE, 14, "middle")}${it(145.7, 200, 't<tspan font-size="10" dy="3" font-style="normal">水</tspan>', BLUE, 14, "middle")}

  ${tx(346, 20, "图丁：取相同温度变化", INK, 14, "middle")}
  <g ${W}>
    <path d="M276,184 V34 M276,184 H428"/>
    <path d="M276,184 L366,48 M276,184 L416,118" stroke-width="2"/>
  </g>${head(276, 28, -90, INK)}${head(434, 184, 0, INK)}
  <path d="M344,81.2 V184 M276,81.2 H344 M276,151.9 H344" stroke="${RED}" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>
  ${dot(344, 81.2, 3.6, RED)}${dot(344, 151.9, 3.6, RED)}
  ${it(288, 44, "Q", INK, 15)}${it(426, 202, "t", INK, 15, "middle")}
  ${tx(372, 52, "甲", INK, 13)}${tx(420, 122, "乙", INK, 13)}
  ${it(270, 86, 'Q<tspan font-size="10" dy="3" font-style="normal">甲</tspan>', RED, 14, "end")}${it(270, 156, 'Q<tspan font-size="10" dy="3" font-style="normal">乙</tspan>', RED, 14, "end")}`);

/* 25 题：实物图连线（0~0.6A 串联，无交叉、不穿元件框、不压数字） */
const figQ25 = svg(444, 276, `
  ${physLamp(108, 124)}
  ${physMeter(216, 48, 132, 84, 238, 282, 326, -138)}
  <g>
    <rect x="68" y="218" width="130" height="26" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>
    <rect x="84" y="222" width="46" height="18" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>
    <rect x="134" y="222" width="46" height="18" rx="2" fill="#d1d5db" stroke="${INK}" stroke-width="1.4"/>
    ${dot(76, 231, 4.2)}${dot(190, 231, 4.2)}
    ${tx(76, 211, "+", INK, 15, "middle")}${tx(190, 211, "−", INK, 15, "middle")}
  </g><g>
    <rect x="248" y="222" width="88" height="18" rx="2" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/>
    <line x1="260" y1="231" x2="294" y2="215" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    ${dot(260, 231, 4.2)}${dot(324, 231, 4.2)}${tx(292, 260, "S", INK, 15, "middle")}
  </g>
  <g fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round">
    <path d="M76,231 C36,214 40,144 84,124"/>
    <path d="M190,231 Q225,238 260,231"/>
  </g>
  <g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M132,124 C148,66 156,22 188,22 H358 C376,22 376,36 376,56 V152 C376,168 362,168 344,168 H296 C282,168 282,158 282,136.6"/>
    <path d="M238,136.6 C238,198 324,186 324,231"/>
  </g>
  ${tx(392, 94, "①", RED, 16, "middle")}${tx(248, 200, "②", RED, 16, "middle")}`);

(window.QC_ANA = window.QC_ANA || {})["jn-9-phy-a-haichuan-oct-2025"] = { q: {
"1": {
  keys: [
    { q: "将铁水倒入“范”（模具）中固结成形", m: "液态铁水冷却变成固态铁，发生的物态变化是凝固。", at: [["idea", "液态变成固态，是凝固"], ["B", "是凝固"]] },
    { goal: true, q: "形成过程与此相同的是", m: "在四个选项里找出同样由液态变固态的现象。" }
  ],
  answer: "B",
  knowledge: [
    { name: "凝固", content: "物质由液态变成固态的过程叫做凝固，凝固过程要放出热量。" },
    { name: "液化与凝华", content: "气态变成液态是液化（如雾、露）；气态直接变成固态是凝华（如霜、雪）。" }
  ],
  idea: "判断物态变化先看变化前后的状态：铁水倒入模具固结成形，是由液态变成固态，是凝固。再逐个看四个自然现象原来和后来的状态。",
  options: [
    { key: "A", correct: false, reason: "山间的大雾是空气中的水蒸气遇冷变成小水滴，由气态变成液态，是液化，不是凝固。" },
    { key: "B", correct: true, reason: "湖面上的寒冰是湖里的液态水遇冷变成固态冰，由液态变成固态，是凝固。" },
    { key: "C", correct: false, reason: "草地上的白霜是空气中的水蒸气遇冷直接变成固态小冰晶，由气态直接变成固态，是凝华，不是凝固。" },
    { key: "D", correct: false, reason: "树叶上的露是空气中的水蒸气遇冷变成小水滴，由气态变成液态，是液化，不是凝固。" }
  ],
  pitfalls: ["看到“白霜”是固态就误选凝固。白霜是由水蒸气直接变来的，起点是气态，所以是凝华，不是凝固。"],
  summary: "判物态变化只看两头：先找原来的状态，再找后来的状态。"
},
"2": {
  keys: [
    { q: "利用太阳能加热海水", m: "海水吸收热量后蒸发（汽化）变成水蒸气。", at: [["C", "海水变成水蒸气属于汽化"], ["D", "提高装置内的温度"]] },
    { q: "水蒸气在膜上变成小液滴", src: "题图", m: "气态的水蒸气在膜上遇冷变成液态小液滴，是液化，不是汽化。", at: [["A", "由气态变成液态，发生的物态变化是液化"], ["B", "液化过程需要放出热量"]] },
    { goal: true, q: "下列说法不正确的是", m: "要选说法错的那一项。" }
  ],
  answer: "A",
  knowledge: [
    { name: "汽化与液化", content: "液态变气态是汽化（包括蒸发和沸腾），汽化吸热；气态变液态是液化，液化放热。" },
    { name: "影响蒸发快慢的因素", content: "液体温度越高、表面积越大、表面空气流动越快，蒸发越快。" }
  ],
  idea: "对照题图把淡化过程走一遍：太阳能照下来加热下面的海水，海水吸热蒸发变成水蒸气往上升，碰到上方较冷的斜膜后变成小液滴，沿斜膜箭头流进中间的淡水槽。看清每一步是吸热还是放热，再找说错的一项。",
  options: [
    { key: "A", correct: false, reason: "水蒸气在膜上变成小液滴，是由气态变成液态，发生的物态变化是液化，不是汽化。" },
    { key: "B", correct: true, reason: "水蒸气在膜上形成小液滴属于液化，液化过程需要放出热量。" },
    { key: "C", correct: true, reason: "海水变成水蒸气属于汽化中的蒸发，汽化过程需要吸收热量。" },
    { key: "D", correct: true, reason: "液体温度越高蒸发越快，提高装置内的温度能加快海水的蒸发。" }
  ],
  pitfalls: ["本题要选“不正确”的一项，读题时先把“不正确”圈出来，别看到后面三项正确就随手选了。"],
  summary: "蒸馏淡化海水两步走：先吸热汽化（蒸发），再放热液化。"
},
"3": {
  keys: [
    { q: "固态氢熔点为 -259℃", src: "题干表格", m: "温度高于 -259℃ 时，氢早已熔化，不是固态。", at: [["A", "高于氢的熔点 $-259\\,^\\circ\\text{C}$"]] },
    { q: "铜熔点 1083℃、铁熔点 1535℃", src: "题干表格", m: "铁水的温度不低于 1535℃，比铜的熔点高。", at: [["B", "铁水的温度至少是 $1535\\,^\\circ\\text{C}$，高于铜的熔点 $1083\\,^\\circ\\text{C}$"]] },
    { q: "固态水银熔点为 -38.8℃", src: "题干表格", m: "同种晶体的凝固点等于熔点，低于 -38.8℃ 时水银会凝固。", at: [["C", "低于水银的凝固点 $-38.8\\,^\\circ\\text{C}$"]] },
    { q: "钨熔点为 3410℃", src: "题干表格", m: "钨的熔点比铁高得多，更适合做高温灯丝。", at: [["D", "钨的熔点 $3410\\,^\\circ\\text{C}$ 远高于铁的熔点 $1535\\,^\\circ\\text{C}$"]] }
  ],
  answer: "C",
  knowledge: [
    { name: "熔点与物质状态", content: "晶体温度低于熔点时呈固态；高于熔点时已经熔化（不是固态）。同种晶体的凝固点等于它的熔点。" },
    { name: "负数的大小比较", content: "零下温度越低，数字前的负号后面数值越大，例如 $-50\\,^\\circ\\text{C} < -38.8\\,^\\circ\\text{C}$、$-200\\,^\\circ\\text{C} > -259\\,^\\circ\\text{C}$。" }
  ],
  idea: "把每个选项里给出的温度，逐一和表格中对应物质的熔点比大小，尤其注意零下温度的高低别比反。",
  options: [
    { key: "A", correct: false, reason: "$-200\\,^\\circ\\text{C}$ 高于氢的熔点 $-259\\,^\\circ\\text{C}$，说明 $-200\\,^\\circ\\text{C}$ 时氢早已熔化，不是固态。" },
    { key: "B", correct: false, reason: "铁水的温度至少是 $1535\\,^\\circ\\text{C}$，高于铜的熔点 $1083\\,^\\circ\\text{C}$，铜球掉进铁水后温度会达到熔点并继续吸热，因此会熔化。" },
    { key: "C", correct: true, reason: "水银的凝固点等于固态水银的熔点 $-38.8\\,^\\circ\\text{C}$。$-50\\,^\\circ\\text{C}$ 低于水银的凝固点 $-38.8\\,^\\circ\\text{C}$，水银已经凝固成固态，无法工作，不能选用水银温度计。" },
    { key: "D", correct: false, reason: "钨的熔点 $3410\\,^\\circ\\text{C}$ 远高于铁的熔点 $1535\\,^\\circ\\text{C}$，熔点越高越不容易熔化，所以用钨制成的灯丝才不易熔化。" }
  ],
  pitfalls: ["零下温度容易比反：$-50\\,^\\circ\\text{C}$ 比 $-38.8\\,^\\circ\\text{C}$ 更冷（更低），$-200\\,^\\circ\\text{C}$ 比 $-259\\,^\\circ\\text{C}$ 更暖（更高）。"],
  summary: "查熔点表判状态：低于熔点是固态，高于熔点已熔化；选灯丝看熔点高的，选温度计液体看凝固点比最低气温更低的。"
},
"4": {
  keys: [
    { q: "扭转瓶子压缩瓶内的气体（如图b）", m: "人对瓶内气体做功，机械能转化为内能，对应压缩冲程。", at: [[1, "人对气体做功，机械能转化为内能"]] },
    { q: "瓶盖被瓶内的气体冲出，同时瓶内出现白雾（如图c）", m: "瓶内气体膨胀对外做功，内能转化为机械能，对应做功冲程。", at: [[1, "瓶内气体对外做功，内能转化为机械能"]] },
    { q: "四幅内燃机图的气门与活塞方向", src: "题图", m: "甲进气门开、活塞下移；乙两门闭、火花塞点火、活塞下移；丙排气门开、活塞上移；丁两门闭、活塞上移。", at: [[2, "图丁两气门都关闭、活塞向上运动"], [2, "图乙两气门都关闭、火花塞点火、活塞向下运动"]] },
    { goal: true, q: "图b和图c所示的过程分别", m: "按先图 b 后图 c 的顺序对应两个冲程。" }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "做功改变内能", content: "压缩气体是对气体做功，机械能转化为内能；气体膨胀推动物体是气体对外做功，内能转化为机械能。" },
    { name: "四冲程内燃机的判断", content: "一看气门：进气门开是吸气，排气门开是排气，两门都关是压缩或做功；二看活塞方向：两门关闭时活塞向上是压缩冲程，活塞向下（常伴火花塞点火）是做功冲程。" }
  ],
  idea: "先判断图 b 和图 c 各自的能量转化，再对照四幅内燃机示意图的气门开闭和活塞箭头，按顺序配对。",
  steps: [
    { title: "分析图 b 和图 c 的能量转化", work: ["图 b 扭转瓶子压缩气体：人对气体做功，机械能转化为内能，对应内燃机的压缩冲程。", "图 c 气体冲出瓶盖：瓶内气体对外做功，内能转化为机械能（气体内能减小、温度降低，水蒸气液化成白雾），对应内燃机的做功冲程。"] },
    { title: "辨认甲、乙、丙、丁四个冲程", work: ["图甲左进气门打开、活塞向下运动，是吸气冲程。", "图乙两气门都关闭、火花塞点火、活塞向下运动，是做功冲程。", "图丙右排气门打开、活塞向上运动，是排气冲程。", "图丁两气门都关闭、活塞向上运动，是压缩冲程。"], why: "先看气门是否打开，再看红色活塞上的箭头指上还是指下。" },
    { title: "按顺序对应", work: ["图 b（压缩冲程）对应图丁，图 c（做功冲程）对应图乙，合起来是丁和乙。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图甲是吸气冲程，不是压缩冲程；图乙是做功冲程。" },
    { key: "B", correct: true, reason: "图丁是压缩冲程，对应图 b；图乙是做功冲程，对应图 c。" },
    { key: "C", correct: false, reason: "图丙是排气冲程，图甲是吸气冲程，都不涉及机械能与内能的转化。" },
    { key: "D", correct: false, reason: "图丁对应图 b 没错，但图甲是吸气冲程，不对应图 c 的做功过程。" }
  ],
  pitfalls: ["看内燃机图不要只看活塞箭头，必须先看两个气门：图丙和图丁的活塞都向上运动，区别在于图丙排气门打开，图丁两气门都关闭。"],
  summary: "认冲程两步法：先看气门开没开，再看活塞向上还是向下；能量转化只发生在压缩（机转内）和做功（内转机）两个冲程。"
},
"5": {
  keys: [
    { q: "比较沙子和水的比热容", m: "要控制沙子和水的质量相等、热源相同，再比较吸收热量和升高温度的关系。", at: [["B", "应控制沙子和水的质量相等"], ["D", "比较不同物质的比热容"]] },
    { q: "两个相同的酒精灯加热", src: "题图", m: "只要酒精灯火焰相同，相同时间放热就相同，不需要瓶内酒精质量相等。", at: [["A", "只需酒精灯规格相同、火焰大小一致"]] }
  ],
  answer: "D",
  knowledge: [
    { name: "比较不同物质吸热能力（比热容）的方法", content: "先控制两种物质的质量相等、使用相同热源，然后有两种比法：①控制加热时间相等（吸热相同），比升高的温度；②控制升高的温度相等，比加热时间（吸热多少）。" }
  ],
  idea: "比较比热容用的是控制变量法：沙子和水的质量必须相等，然后“加热时间相同比升温”或“升温相同比加热时间”两种做法都可以。",
  options: [
    { key: "A", correct: false, reason: "实验只需酒精灯规格相同、火焰大小一致，使相同时间内提供的热量相同，不需要酒精灯内酒精的总质量相等。" },
    { key: "B", correct: false, reason: "沙子和水的密度不同，体积相等时质量并不相等，实验中应控制沙子和水的质量相等，而不是体积相等。" },
    { key: "C", correct: false, reason: "只说“升高的温度一定相等”不全面，实验中也可以控制加热时间相等，去比较升高的温度。" },
    { key: "D", correct: true, reason: "比较不同物质的比热容，在质量相等的前提下，既可以控制水和沙子升高温度相等比较加热时间，也可以控制加热时间相等比较升高的温度。" }
  ],
  pitfalls: ["容易误把“质量相等”记成“体积相等”，也容易漏掉两种比较方式都能用而错选 C。"],
  summary: "比热容实验先控质量相等，再二选一：同时间比升温，或同升温比时间。"
},
"6": {
  keys: [
    { q: "白天在相同日照条件下", m: "白天陆地和海洋同时晒太阳，可看作吸收相近的热量。", at: [["idea", "白天吸收相近热量时"]] },
    { q: "陆地上方空气上升、海风吹向陆地", src: "题图", m: "热空气轻会上升，说明白天陆地气温比海洋高、升温更快。", at: [["A", "陆地升温较快、气温较高"]] },
    { goal: true, q: "与海洋相比，陆地的", m: "比较陆地与海洋的比热容、升温快慢和气温高低。" }
  ],
  answer: "A",
  knowledge: [
    { name: "水的比热容大", content: "水的比热容比泥土、砂石大。质量相近的泥土和水吸收相同热量时，比热容小的升温快，比热容大的升温慢。" }
  ],
  idea: "陆地主要是泥土和砂石，比热容比海水小。白天吸收相近热量时，比热容小的陆地升温快、气温高，上方空气受热上升，海面上较冷的空气吹过来补位，就形成海风。",
  options: [
    { key: "A", correct: true, reason: "陆地比热容比海水小，白天相同日照下陆地升温较快、气温较高。" },
    { key: "B", correct: false, reason: "陆地比热容较小没错，但比热容越小吸收相同热量时升温越快、气温越高，不是升温较慢、气温较低。" },
    { key: "C", correct: false, reason: "陆地升温较快、气温较高没错，但陆地的比热容比海水小，不是较大。" },
    { key: "D", correct: false, reason: "海水比热容较大、升温较慢、气温较低，D 项把海洋的特点安到了陆地头上。" }
  ],
  pitfalls: ["读清比较的对象：题目问的是“与海洋相比，陆地的……”，不要答成海洋的特点。"],
  summary: "水的比热容大，升温慢降温也慢；砂石比热容小，白天热得快，晚上冷得快。"
},
"7": {
  keys: [
    { q: "开关 S₁ 接在 S 与 L₂ 串联支路的两端", src: "题图", m: "一旦闭合 S₁，电流就会走 S₁ 绕过 L₂，把 L₂ 短接。", at: [[1, "电流从电源左端正极出发，经过左侧节点直接通过闭合的 $\\text{S}_1$"], ["A", "$\\text{L}_2$ 被 $\\text{S}_1$ 短接"]] },
    { goal: true, q: "要使灯泡L₁、L₂均能发光", m: "必须让电流既通过 L₁ 又通过 L₂，不能出现断路或短路。" }
  ],
  crux: 1,
  answer: "B",
  knowledge: [
    { name: "通路、断路与局部短路", content: "导线或闭合的开关直接并接在某个用电器两端时，电流几乎全部走这条开关路径，这个用电器被短接而不工作。" }
  ],
  idea: "从题图电源左边的长线（正极）出发，顺着导线一步步看电流能走哪条路，重点看开关 S₁ 闭合后会把哪盏灯绕过去。",
  figures: [
    {
      svg: figQ7,
      caption: "闭合 S、断开 S₁ 时两灯串联（左）；同时闭合 S、S₁ 时开关 S₁ 将 L₂ 短接（右）",
      legend: [
        { color: "#2563eb", style: "solid", label: "只闭合 S 时的电流路径（经 L₂ 和 L₁，两灯均亮）" },
        { color: "#e11d48", style: "solid", label: "闭合 S₁ 后的电流路径（经 S₁ 绕过 L₂，仅 L₁ 亮）" }
      ]
    }
  ],
  steps: [
    { title: "先看 S₁ 闭合时会发生什么", work: ["题图中开关 $\\text{S}_1$ 并接在开关 $\\text{S}$ 和灯泡 $\\text{L}_2$ 这一段的两端。", "只要闭合 $\\text{S}_1$，电流从电源左端正极出发，经过左侧节点直接通过闭合的 $\\text{S}_1$（图中右图红线），再到右侧节点经过 $\\text{L}_1$ 回到电源负极，几乎不走 $\\text{L}_2$。"], why: "闭合的开关相当于一根导线，电流会绕过与开关 $\\text{S}_1$ 并接的灯泡 $\\text{L}_2$。" },
    { title: "再看断开 S₁、闭合 S 时的路径", work: ["断开 $\\text{S}_1$、闭合 $\\text{S}$ 后，中间支路断开。电流从电源正极出发，依次经过 $\\text{S}$、$\\text{L}_2$、$\\text{L}_1$ 回到电源负极（图中左图蓝线）。", "此时 $\\text{L}_1$ 和 $\\text{L}_2$ 串联，都有电流通过，两灯均能发光。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "同时闭合 $\\text{S}$、$\\text{S}_1$ 时，$\\text{L}_2$ 被 $\\text{S}_1$ 短接不发光，只有 $\\text{L}_1$ 发光。" },
    { key: "B", correct: true, reason: "闭合 $\\text{S}$、断开 $\\text{S}_1$ 时，电流依次通过 $\\text{L}_2$ 和 $\\text{L}_1$，两灯串联均能发光。" },
    { key: "C", correct: false, reason: "闭合 $\\text{S}_1$、断开 $\\text{S}$ 时，$\\text{L}_2$ 所在支路断路，只有 $\\text{L}_1$ 发光。" },
    { key: "D", correct: false, reason: "同时断开 $\\text{S}$、$\\text{S}_1$ 时，整个电路是断路，没有电流，两灯都不发光。" }
  ],
  pitfalls: ["不要以为同时闭合两个开关就是两灯并联。开关 $\\text{S}_1$ 这条路上没有用电器，闭合 $\\text{S}_1$ 只会把另一条路上的 $\\text{L}_2$ 短接。"],
  summary: "判断开关电路通断，从电源正极出发画电流路径，遇到“无用电器的闭合开关”要立刻警惕短路。"
},
"8": {
  keys: [
    { q: "如果A带正电", m: "以 A 带正电为推理起点，一步步推出 B、C、D 的带电情况。", at: [[1, "A 带正电"]] },
    { q: "A 与 B 排斥、C 与 B 排斥", src: "题图", m: "只有同种电荷才会相互排斥，所以 B 和 C 一定都带正电。", at: [[1, "A 与 B 相互排斥"], [2, "C 与 B 相互排斥"]] },
    { q: "C 与 D 吸引", src: "题图", m: "吸引有两种可能：异种电荷相吸，或者带电体吸引不带电的轻小物体。", at: [[3, "C 与 D 相互吸引"]] },
    { goal: true, q: "那么D球可能", m: "把 D 球所有可能的带电情况都考虑全。" }
  ],
  crux: 3,
  answer: "C",
  knowledge: [
    { name: "电荷间的相互作用", content: "同种电荷相互排斥，异种电荷相互吸引。" },
    { name: "带电体的性质", content: "带电体能吸引轻小物体（如泡沫小球、纸屑）。所以两物体相互排斥一定带同种电荷，相互吸引则可能是异种电荷，也可能是一个带电、一个不带电。" }
  ],
  idea: "从已知带正电的 A 球出发，按题图从左到右逐组推理：排斥只能是同种电荷，吸引有两种情况。",
  steps: [
    { title: "由第一组图推 B 球", work: ["A 带正电，题图左起第一组中 A 与 B 相互排斥，所以 B 一定带正电。"], why: "同种电荷相互排斥，不带电的小球不会与带电体排斥。" },
    { title: "由第二组图推 C 球", work: ["题图中间一组中 C 与 B 相互排斥，B 带正电，所以 C 一定带正电。"] },
    { title: "由第三组图推 D 球", work: ["题图最右侧一组中 C 与 D 相互吸引。C 带正电，D 是轻小的泡沫小球，因此 D 可能带负电（异种电荷相吸），也可能不带电（带电体吸引轻小物体）。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "C 带正电且与 D 相互吸引，若 D 带正电则会与 C 排斥，所以 D 不可能带正电。" },
    { key: "B", correct: false, reason: "D 带负电确实会被 C 吸引，但 D 不带电时作为轻小物体同样会被带电的 C 吸引，不能说“一定”带负电。" },
    { key: "C", correct: true, reason: "带正电的 C 能吸引带负电的球，也能吸引不带电的轻小泡沫小球，所以 D 可能带负电也可能不带电。" },
    { key: "D", correct: false, reason: "可以根据规律明确推出 D 的两种可能情况，并非无法判断。" }
  ],
  pitfalls: ["见到相互吸引就脱口而出“一定带异种电荷”，忘了带电体也能吸引不带电的轻小物体。"],
  summary: "判断带电情况：排斥定同种，吸引分两种（异种电荷，或带电体与轻小物体）。"
},
"9": {
  keys: [
    { q: "正在用充电桩充电", m: "充电桩向外供电，汽车电池在接收并消耗电能。", at: [["D", "汽车电池消耗充电桩提供的电能"]] },
    { goal: true, q: "汽车电池相当于电路中的", m: "按能量是提供电能还是消耗电能，判断汽车电池属于电路的哪个部分。" }
  ],
  answer: "D",
  knowledge: [
    { name: "电路的四个基本组成", content: "电源（提供电能）、用电器（消耗电能）、开关（控制电路通断）、导线（输送电能）。" }
  ],
  idea: "判断电池是电源还是用电器，只看电池在干什么：对外供电时是电源，被充电、消耗外部电能时是用电器。",
  options: [
    { key: "A", correct: false, reason: "电源是提供电能的装置。汽车行驶由电池供电时电池才相当于电源，正在充电时供电的是充电桩。" },
    { key: "B", correct: false, reason: "开关的作用是控制电路的通断，汽车电池不是用来控制通断的。" },
    { key: "C", correct: false, reason: "导线的作用是连接电路、输送电能，汽车电池不是导线。" },
    { key: "D", correct: true, reason: "充电过程中，汽车电池消耗充电桩提供的电能，把电能转化为化学能储存起来，相当于电路中的用电器。" }
  ],
  pitfalls: ["不要一看到“电池”就选电源，必须分清是在充电（用电器）还是在放电供电（电源）。"],
  summary: "蓄电池放电供电是电源，充电储电能是用电器。"
},
"10": {
  keys: [
    { q: "用电流表测量通过灯泡L₂的电流", m: "电流表必须和 L₂ 串联在同一条支路上，而且电流要从“+”接线柱流入、“−”接线柱流出。", at: [[1, "电流表要与 $\\text{L}_2$ 串联"], ["B", "串联在 $\\text{L}_2$ 所在支路中"]] },
    { q: "电源上正下负、电流表 + − 位置", src: "题图", m: "四幅图电源都是上长（+）下短（−），电流从上方出发经两灯向下回到开关和负极。", at: [[2, "电流从电源上方正极流出"]] }
  ],
  crux: 2,
  answer: "B",
  knowledge: [
    { name: "电流表的正确使用规则", content: "①必须与被测用电器串联；②电流必须从“+”接线柱流入，从“−”接线柱流出；③绝不允许把电流表直接接在电源两极或与用电器并联，否则会造成短路。" }
  ],
  idea: "检查四幅图的三条红线：一查是不是和 L₂ 串联（不是接在干路也不是并联），二查电流是不是从“+”进、“−”出，三查有没有造成电源短路。",
  figures: [
    {
      svg: figQ10,
      caption: "图 B 电流表串联在 L₂ 支路且正进负出（左）；图 C 电流从“−”进、“+”出接反（右）",
      legend: [
        { color: "#2563eb", style: "solid", label: "图 B 中通过 L₂ 与电流表的电流方向（从 + 进、− 出）" },
        { color: "#e11d48", style: "solid", label: "图 C 中通过 L₂ 与电流表的电流方向（从 − 进、+ 出，接反）" }
      ]
    }
  ],
  steps: [
    { title: "明确电流表的连接要求", work: ["要测通过 $\\text{L}_2$ 的电流，电流表要与 $\\text{L}_2$ 串联，且不能接在干路上，也不能和灯泡并联。"] },
    { title: "逐图顺着电流方向核对", work: ["四幅图中电源上端长线都是正极，开关闭合后电流从电源上方正极流出，向右经过两灯向下，再从底部向左经开关 $\\text{S}$ 回到负极。", "图 B 中电流向右先进入电流表的“+”接线柱，再从“−”流出经 $\\text{L}_2$，既与 $\\text{L}_2$ 串联又正进负出（图中左图蓝线）。", "图 C 中电流从 $\\text{L}_2$ 下端流出后向左走，先进入电流表右侧的“−”接线柱，再从左侧“+”流出，正负接线柱接反了（图中右图红线）。"] }
  ],
  options: [
    { key: "A", correct: false, reason: "图 A 中电流表接在分叉点之前的干路上，测的是通过 $\\text{L}_1$ 和 $\\text{L}_2$ 的总电流，不是单独通过 $\\text{L}_2$ 的电流。" },
    { key: "B", correct: true, reason: "图 B 中电流表串联在 $\\text{L}_2$ 所在支路中，且电流从“+”接线柱流入、“−”接线柱流出，接法正确。" },
    { key: "C", correct: false, reason: "图 C 中电流表虽与 $\\text{L}_2$ 串联，但底部电流从右向左流，从“−”接线柱流入、“+”接线柱流出，正负接线柱接反了。" },
    { key: "D", correct: false, reason: "图 D 中电流表与 $\\text{L}_1$、$\\text{L}_2$ 并联。电流表相当于一根导线，直接把电源正负极连通，会造成电源短路，烧坏电流表和电源。" }
  ],
  pitfalls: ["图 C 很容易被误选，看到电流表在 $\\text{L}_2$ 支路里就以为对了，忘了顺着电流方向检查“+”“−”接线柱。"],
  summary: "查电流表电路三步走：看位置（测谁就和谁串）、查短路（绝不能并联）、顺电流查正进负出。"
},
"11": {
  keys: [
    { q: "日光灯发光时的电流约为0.2A", src: "选项 A", m: "与课本中家用节能灯/日光灯约 0.1~0.2 A 的常见电流相符。", at: [["A", "约为 $0.2\\,\\text{A}$"]] },
    { q: "一节新干电池的电压为1.5V", src: "选项 B", m: "一节新干电池电压为 1.5 V，是课本要求牢记的常见电压值。", at: [["B", "一节新干电池的电压是 $1.5\\,\\text{V}$"]] },
    { q: "手机充电时电压为380V", src: "选项 C", m: "380 V 是工业动力电电压，手机充电电压只有几伏。", at: [["C", "远远低于 $380\\,\\text{V}$"]] },
    { q: "冬天洗澡水的温度约为40℃", src: "选项 D", m: "人体正常体温约 37℃，洗澡水比体温略高几度最舒适。", at: [["D", "约 $40\\,^\\circ\\text{C}$ 感觉舒适"]] }
  ],
  answer: "ABD",
  knowledge: [
    { name: "常见电流、电压与温度常识", content: "教室日光灯电流约 $0.2\\,\\text{A}$；一节新干电池电压为 $1.5\\,\\text{V}$；我国家庭电路电压为 $220\\,\\text{V}$；人的正常体温约 $37\\,^\\circ\\text{C}$，舒适的洗澡水温度约 $40\\,^\\circ\\text{C}$。" }
  ],
  idea: "把四个生活数据逐一和课本给出的常见参考值对比，把明显离谱的找出来。",
  options: [
    { key: "A", correct: true, reason: "教室内普通日光灯发光时的电流约为 $0.2\\,\\text{A}$（与课本常见节能灯约 $0.1\\,\\text{A}\\sim0.2\\,\\text{A}$ 接近），接近生活实际。" },
    { key: "B", correct: true, reason: "一节新干电池的电压是 $1.5\\,\\text{V}$，这是常用的基础物理常识。" },
    { key: "C", correct: false, reason: "手机充电器输出给手机充电的电压通常只有 $5\\,\\text{V}$（快充一般也不超过 $20\\,\\text{V}$），家庭插座电压是 $220\\,\\text{V}$，远远低于 $380\\,\\text{V}$（$380\\,\\text{V}$ 是工业用电电压）。" },
    { key: "D", correct: true, reason: "人的正常体温约 $37\\,^\\circ\\text{C}$，冬天洗澡水略高于体温，约 $40\\,^\\circ\\text{C}$ 感觉舒适，接近生活实际。" }
  ],
  pitfalls: ["不要混淆三个电压值：干电池 $1.5\\,\\text{V}$、家庭电路 $220\\,\\text{V}$、手机充电器输出约 $5\\,\\text{V}$。"],
  summary: "估测题靠记熟课本基准值（体温 37℃、干电池 1.5V、家用灯约 0.2A），再和选项逐项对照。"
},
"12": {
  keys: [
    { q: "将铁水凝固成釜，在此过程中", m: "铁是晶体；铁水先冷却降温，到达凝固点后继续放热凝固，全程不断放出热量。", at: [["B", "铁是晶体，凝固过程中铁水不断放出热量、内能减小，但温度保持凝固点不变"], ["C", "在这份铁水冷却凝固的过程中，质量不变"]] },
    { q: "温度不变，内能也不变", src: "选项 D", m: "凝固过程中温度虽不变，但一直在放热，内能会减小。", at: [["D", "铁水凝固过程中温度确实保持不变，但一直在对外放出热量，所以内能减小"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "热传递的方向", content: "发生热传递的条件是存在温度差，热量总是从温度高的物体向温度低的物体传递。" },
    { name: "晶体凝固时的温度与内能", content: "晶体凝固时不断放出热量，所以内能减小，但温度保持在凝固点不变。同一物体（质量、状态不变时）温度降低，内能一定减小。" }
  ],
  idea: "抓住“铁是晶体”这一关键：铁水凝固成釜的过程中一直在放热、内能一直在减小，其中降温阶段温度降低，凝固阶段温度不变。",
  options: [
    { key: "A", correct: true, reason: "热传递由温度差引起，热量总是从温度高的物体向温度低的物体传递（铸釜时热量由高温铁水传给低温模具和空气）。" },
    { key: "B", correct: true, reason: "铁是晶体，凝固过程中铁水不断放出热量、内能减小，但温度保持凝固点不变，所以温度不一定降低。" },
    { key: "C", correct: true, reason: "在这份铁水冷却凝固的过程中，质量不变，当铁水温度降低时，分子热运动变慢，内能一定减小。" },
    { key: "D", correct: false, reason: "铁水凝固过程中温度确实保持不变，但一直在对外放出热量，所以内能减小，不是不变。" }
  ],
  pitfalls: ["不要以为“温度不变，内能就不变”。晶体熔化吸热时温度不变但内能增大，晶体凝固放热时温度不变但内能减小。"],
  summary: "热学判断紧盯温度和吸放热：同一物体降温内能必减，但晶体凝固放热时内能减小、温度不变。"
},
"13": {
  keys: [
    { q: "某物质熔化时温度随时间变化的图像", m: "横轴是加热时间（反映吸热多少），纵轴是温度，图线分固态升温、熔化、液态升温三段。", at: [[1, "图线分三段"]] },
    { q: "第 5～15 min 为 0℃ 水平线", src: "题图", m: "有固定熔化温度 0℃，说明是晶体，第 5～15 min 正在熔化且持续吸热。", at: [[1, "第 $5\\sim15\\,\\text{min}$ 温度保持 $0\\,^\\circ\\text{C}$ 不变"], ["A", "第 $5\\sim15\\,\\text{min}$ 该物质虽然温度保持 $0\\,^\\circ\\text{C}$ 不变，但一直在继续吸收热量"], ["B", "有固定的熔化温度 $0\\,^\\circ\\text{C}$"]] },
    { q: "0～5 min 升 10℃，15～25 min 升 10℃", src: "题图", m: "同样升高 10℃，液态用时 10 min 是固态 5 min 的 2 倍，液态吸热更多。", at: [[2, "固态升温 $10\\,^\\circ\\text{C}$ 用时 $5\\,\\text{min}$"], [2, "液态升温 $10\\,^\\circ\\text{C}$ 用时 $10\\,\\text{min}$"]] }
  ],
  crux: 2,
  answer: "ABC",
  knowledge: [
    { name: "晶体的熔化图像", content: "晶体熔化图像有一段水平线，水平线对应的温度既是熔点也是凝固点；水平段内物体持续吸热，温度不变，内能增大。" },
    { name: "用图像比较固态和液态的比热容", content: "同一种物质熔化前后质量不变，相同热源下加热时间越长吸热越多。升高相同温度时，加热时间长的那一种状态比热容更大。" }
  ],
  idea: "先按时间把题图分成三段读出关键数字，再分别判断熔化过程、熔点凝固点，最后用“升高相同温度比时间”比较固态和液态的比热容。",
  figures: [
    {
      svg: figQ13,
      caption: "升高相同的 10℃，固态用时 5 min，液态用时 10 min，液态吸热更多",
      legend: [
        { color: "#2563eb", style: "solid", label: "固态升温段：0～5 min，用时 5 min 升高 10℃" },
        { color: "#e11d48", style: "solid", label: "液态升温段：15～25 min，用时 10 min 升高 10℃" }
      ]
    }
  ],
  steps: [
    { title: "分三段读图", work: ["图线分三段：第 $0\\sim5\\,\\text{min}$ 从 $-10\\,^\\circ\\text{C}$ 升到 $0\\,^\\circ\\text{C}$（固态吸热升温）；第 $5\\sim15\\,\\text{min}$ 温度保持 $0\\,^\\circ\\text{C}$ 不变（熔化过程，持续吸热，内能增大）；第 $15\\sim25\\,\\text{min}$ 从 $0\\,^\\circ\\text{C}$ 升到 $10\\,^\\circ\\text{C}$（液态吸热升温）。"] },
    { title: "比较固态和液态的比热容", work: ["固态升温 $10\\,^\\circ\\text{C}$ 用时 $5\\,\\text{min}$（图中蓝色斜线）：$0\\,^\\circ\\text{C}-(-10\\,^\\circ\\text{C})=10\\,^\\circ\\text{C}$。", "液态升温 $10\\,^\\circ\\text{C}$ 用时 $10\\,\\text{min}$（图中红色斜线）：$25\\,\\text{min}-15\\,\\text{min}=10\\,\\text{min}$，$10\\,^\\circ\\text{C}-0\\,^\\circ\\text{C}=10\\,^\\circ\\text{C}$。", "物质熔化前后质量不变，升高相同温度时液态加热时间更长、吸热更多，所以液态比热容大于固态比热容。"], why: "斜线越缓，升高同样温度花的时间越长，说明比热容越大。" }
  ],
  options: [
    { key: "A", correct: true, reason: "第 $5\\sim15\\,\\text{min}$ 该物质虽然温度保持 $0\\,^\\circ\\text{C}$ 不变，但一直在继续吸收热量，所以内能逐渐增大。" },
    { key: "B", correct: true, reason: "图像有一段水平线，说明有固定的熔化温度 $0\\,^\\circ\\text{C}$，一定是晶体；同种晶体的凝固点等于熔点，也是 $0\\,^\\circ\\text{C}$。" },
    { key: "C", correct: true, reason: "第 $5\\sim15\\,\\text{min}$ 温度停在熔点 $0\\,^\\circ\\text{C}$ 不变，正是该物质由固态变为液态的熔化过程。" },
    { key: "D", correct: false, reason: "升高相同的 $10\\,^\\circ\\text{C}$，固态用时 $5\\,\\text{min}$，液态用时 $10\\,\\text{min}$，液态吸热更多，所以该物质液态比热容比固态比热容大，不是小。" }
  ],
  pitfalls: ["图像里固态的斜线更陡，容易误以为“越陡比热容越大”。越陡说明升温越快，恰恰是比热容更小。"],
  summary: "看熔化图像：水平段找熔点（也是凝固点）和熔化时间，斜线越缓比热容越大。"
},
"14": {
  keys: [
    { q: "图甲：压缩玻璃筒内空气", src: "题图", m: "向下压活塞对空气做功，空气内能增大、温度升高。", at: [["A", "对空气做功，空气的温度升高、内能增大"]] },
    { q: "图乙：空气推塞跳起现白雾", src: "题图", m: "瓶内空气对外做功内能减小、温度降低，水蒸气遇冷液化成白雾。", at: [["B", "水蒸气遇冷液化成小水滴，形成白雾"]] },
    { q: "图丙：水蒸气推动塞子冲出", src: "题图", m: "水蒸气膨胀对外做功，内能转化为塞子的机械能，自身内能减小。", at: [["C", "水蒸气的内能转化为塞子的机械能，水蒸气的内能减小"]] },
    { q: "图丁：两气门关闭、活塞向上", src: "题图", m: "两气门关闭且活塞向上运动，说明图丁是压缩冲程，活塞压缩气体做功，机械能转化为内能。", at: [["D", "两气门都关闭，红色活塞上的箭头指向上方，是压缩冲程"]] }
  ],
  answer: "BCD",
  knowledge: [
    { name: "做功改变内能", content: "外界对气体做功，机械能转化为内能，气体内能增大、温度升高；气体对外做功，内能转化为机械能，气体内能减小、温度降低。" },
    { name: "白雾的实质", content: "看得见的“白雾”不是气态水蒸气，而是水蒸气遇冷液化形成的液态小水滴。" }
  ],
  idea: "逐幅看清楚是谁对谁做功：外界压气体时气体内能增大，气体推塞子时气体内能减小，再结合图丁气门和活塞方向判断冲程。",
  options: [
    { key: "A", correct: false, reason: "图甲向下迅速压活塞，对空气做功，空气的温度升高、内能增大，不是内能不变。" },
    { key: "B", correct: true, reason: "图乙瓶内空气推动塞子做功，内能减小、温度降低，瓶内水蒸气遇冷液化成小水滴，形成白雾，是液化现象。" },
    { key: "C", correct: true, reason: "图丙试管内的水蒸气推动塞子冲出，对外做功，水蒸气的内能转化为塞子的机械能，水蒸气的内能减小。" },
    { key: "D", correct: true, reason: "图丁中两气门都关闭，红色活塞上的箭头指向上方，是压缩冲程，活塞压缩气体做功，将机械能转化为内能。" }
  ],
  pitfalls: ["不要被图乙、图丙里的“白雾”迷惑，水蒸气是看不见的，能看见的白雾都是液态小水滴（液化形成）。"],
  summary: "压缩气体对气做功（机转内、内能增），气体推物对外做功（内转机、内能减）。"
},
"15": {
  keys: [
    { q: "图甲：丝绸摩擦玻璃棒", src: "题图", m: "玻璃棒束缚电子能力比丝绸弱，失去电子带正电。", at: [["A", "玻璃棒失去电子带正电"]] },
    { q: "图乙：电路旁箭头由 + 经开关和灯回 −", src: "题图", m: "在电源外部，电流总是从正极流出、经用电器流回负极。", at: [["B", "从电源正极出发，经开关和灯泡流向电源负极"]] },
    { q: "图丙：两灯并接在电路中", src: "题图", m: "L₁ 与 L₂ 并联，两条支路互不影响。", at: [["C", "$\\text{L}_1$ 和 $\\text{L}_2$ 是并联关系"]] },
    { q: "图丁：验电器两箔片张开", src: "题图", m: "两片金属箔带上同种电荷，因同种电荷相互排斥而张开。", at: [["D", "同种电荷相互排斥"]] }
  ],
  answer: "ABC",
  knowledge: [
    { name: "摩擦起电与验电器", content: "摩擦起电的实质是电子的转移（失电子带正电，得电子带负电）；验电器利用同种电荷相互排斥的原理工作。" },
    { name: "电流方向与并联电路特点", content: "电源外部电流方向是从正极经用电器流向负极；并联电路各支路互不影响，一条支路开路（断路），另一条支路仍能工作。" }
  ],
  idea: "逐幅核对四幅课本实验图：图甲看电子得失，图乙看电流箭头方向，图丙顺着导线查清两灯是串联还是并联，图丁看验电器张开的原因。",
  options: [
    { key: "A", correct: true, reason: "丝绸摩擦玻璃棒时，电子由玻璃棒转移到丝绸上，玻璃棒失去电子带正电，丝绸得到电子带负电。" },
    { key: "B", correct: true, reason: "图乙中箭头从电池右端“+”极引出，经上方开关和灯泡回到左端“−”极，说明电源外部电流方向是从电源正极出发，经开关和灯泡流向电源负极。" },
    { key: "C", correct: true, reason: "顺着图丙的导线追踪：电流经开关后在 $\\text{L}_1$ 左端分成两条路，分别经过 $\\text{L}_1$ 和 $\\text{L}_2$，再在 $\\text{L}_2$ 右端汇合回电源负极，所以 $\\text{L}_1$ 和 $\\text{L}_2$ 是并联关系。并联支路互不影响，$\\text{L}_1$ 开路时 $\\text{L}_2$ 仍能继续发光。" },
    { key: "D", correct: false, reason: "带电体接触验电器金属球后，两片金属箔带上同种电荷，是同种电荷相互排斥使箔片张开，不是异种电荷相互排斥（异种电荷相互吸引）。" }
  ],
  pitfalls: ["图丙的实物线绕得较多，不要凭感觉猜串联，要从电源正极出发看导线有没有分叉和汇合。"],
  summary: "电学基础四句话：失电子带正电、外部电流正到负、并联支路互不影响、验电器靠同种电荷相斥。"
},
"16": {
  keys: [
    { q: "用皮毛摩擦过的橡胶棒", m: "皮毛摩擦过的橡胶棒带负电，上面有多余的电子。", at: [[1, "皮毛摩擦过的橡胶棒带负电"]] },
    { q: "接触如图所示的验电器的金属球", m: "多余的电子会从橡胶棒转移到验电器的金属箔片上。", at: [[1, "部分多余电子从橡胶棒转移到验电器金属箔片上"], [2, "自由电子（负电荷）由橡胶棒移向验电器"]] },
    { goal: true, q: "瞬时电流方向是", m: "物理学规定正电荷定向移动方向为电流方向，与电子移动方向相反。" }
  ],
  crux: 2,
  answer: "负；由验电器到橡胶棒",
  knowledge: [
    { name: "两种电荷的规定", content: "丝绸摩擦过的玻璃棒带正电，毛皮（皮毛）摩擦过的橡胶棒带负电。" },
    { name: "电流方向的规定", content: "把正电荷定向移动的方向规定为电流方向；负电荷（自由电子）定向移动的方向与电流方向相反。" }
  ],
  idea: "先判断橡胶棒带什么电、电子从哪边跑到哪边，再把电子的移动方向反过来，就是瞬时电流的方向。",
  steps: [
    { title: "判断金属箔片的电性", work: ["皮毛摩擦过的橡胶棒带负电（有多余的自由电子）。接触金属球后，部分多余电子从橡胶棒转移到验电器金属箔片上，所以金属箔片带负电。"] },
    { title: "判断瞬时电流方向", work: ["接触瞬间，自由电子（负电荷）由橡胶棒移向验电器。", "因为电流方向与负电荷定向移动方向相反，所以瞬时电流方向是由验电器到橡胶棒。"], why: "电子带负电，电流方向和电子实际移动方向正好相反。" }
  ],
  pitfalls: ["最容易把电子移动方向直接当成电流方向，误填成“由橡胶棒到验电器”。记住：负电荷移动方向与电流方向相反。"],
  summary: "判瞬时电流两步走：先找带负电的自由电子往哪边跑，再取反方向就是电流方向。"
},
"17": {
  keys: [
    { q: "汽缸外装配一个水套", m: "冷水比高温汽缸温度低，利用温度差吸走汽缸的热量，属于热传递。", at: [[1, "通过热传递方式减少汽缸的内能"]] },
    { q: "单缸四冲程汽油机", m: "一个工作循环包含 4 个冲程，飞轮转 2 圈，对外做功 1 次。", at: [[3, "飞轮每转 $2\\,\\text{r}$ 对外做功 $1$ 次"]] },
    { q: "飞轮转速为1200r/min", m: "先把每分钟的转数换成每秒的转数，再除以 2 得到每秒做功次数。", at: [[2, "$1200\\,\\text{r/min}=20\\,\\text{r/s}$"]] }
  ],
  crux: 2,
  answer: "热传递；10",
  knowledge: [
    { name: "改变内能的两种方式", content: "做功和热传递。有温度差、能量由高温物体转移到低温物体，就是热传递。" },
    { name: "四冲程内燃机的工作循环", content: "单缸四冲程内燃机每完成 1 个工作循环：经历 4 个冲程、飞轮（曲轴）转 2 转、对外做功 1 次。" }
  ],
  idea: "第一空看汽缸与冷却水之间有没有温度差；第二空先把飞轮转速从 r/min 换成 r/s，再用“每转 2 圈做功 1 次”算出每秒做功次数。",
  steps: [
    { title: "判断减少汽缸内能的方式", work: ["水套中的水温度低于工作时的汽缸，水吸收汽缸放出的热量，是通过热传递方式减少汽缸的内能。"], why: "水套降温依靠温度差传热，不是通过压缩或摩擦做功。" },
    { title: "把飞轮转速换算成每秒转数", work: ["$1200\\,\\text{r/min}=20\\,\\text{r/s}$", "算式：$n=\\dfrac{1200\\,\\text{r}}{60\\,\\text{s}}=20\\,\\text{r/s}$，即飞轮每秒转 $20$ 圈。"], why: "$1\\,\\text{min}=60\\,\\text{s}$，题目问的是“每秒钟”，必须先统一时间单位。" },
    { title: "计算每秒对外做功次数", work: ["单缸四冲程汽油机飞轮每转 $2\\,\\text{r}$ 对外做功 $1$ 次，所以每秒对外做功次数为 $\\dfrac{20\\,\\text{r}}{2\\,\\text{r/次}}=10\\,\\text{次}$。"] }
  ],
  check: "每秒做功 $10$ 次，则每分钟做功 $10\\,\\text{次/s}\\times60\\,\\text{s}=600\\,\\text{次}$，对应飞轮转 $600\\,\\text{次}\\times2\\,\\text{r/次}=1200\\,\\text{r}$，与题目转速 $1200\\,\\text{r/min}$ 一致。",
  pitfalls: ["忘记把 r/min 除以 60 换成 r/s，直接用 1200 除以 2 算成 600 次。", "把“每 2 转做功 1 次”记成“每 4 转做功 1 次”。是 4 个冲程、2 转、1 次做功。"],
  summary: "四冲程计算口诀：先换每秒转数，除以 2 是做功次数，乘以 2 是冲程数。"
},
"18": {
  keys: [
    { q: "体温计是利用液体的", m: "常用液体温度计（体温计）的原理都是液体的热胀冷缩。", at: [[1, "利用液体的热胀冷缩性质工作的"]] },
    { q: "35 到 36 间分 10 格，液柱在 36 与 37 正中间", src: "题图", m: "每小格是 0.1℃，液柱右端正对 36 后第 5 个小格，示数为 36.5℃。", at: [[2, "分度值是 $0.1\\,^\\circ\\text{C}$"], [2, "红色液柱右端正好指在 $36\\,^\\circ\\text{C}$ 后第 $5$ 个小格"]] }
  ],
  crux: 2,
  answer: "热胀冷缩；36.5",
  knowledge: [
    { name: "液体温度计的原理与读数", content: "液体温度计根据液体的热胀冷缩性质制成。体温计量程通常是 $35\\,^\\circ\\text{C}\\sim42\\,^\\circ\\text{C}$，分度值（每小格代表的温度）是 $0.1\\,^\\circ\\text{C}$。" }
  ],
  idea: "先回忆体温计的工作原理，再看清题图体温计每 1℃ 分成几格，最后数液柱右端超过 36℃ 几小格。",
  steps: [
    { title: "填写工作原理", work: ["体温计玻璃泡里装有测温液体（常见如水银），温度升高时液体膨胀、液柱变长，温度降低时收缩，是利用液体的热胀冷缩性质工作的。"] },
    { title: "读出体温示数", work: ["看题图刻度：$35\\,^\\circ\\text{C}$ 到 $36\\,^\\circ\\text{C}$ 之间平均分成 $10$ 个小格，所以分度值是 $0.1\\,^\\circ\\text{C}$。", "红色液柱右端正好指在 $36\\,^\\circ\\text{C}$ 后第 $5$ 个小格（$36$ 和 $37$ 中间稍长的刻度线）处，示数为 $36\\,^\\circ\\text{C}+5\\times0.1\\,^\\circ\\text{C}=36.5\\,^\\circ\\text{C}$。"], why: "横线后面已经印了“℃”，所以空里直接填数字 36.5。" }
  ],
  pitfalls: ["注意横线后面已经给了单位“℃”，填写 36.5 即可，不要重复写单位。"],
  summary: "读温度计三步走：先看零上零下，再算一小格是多少（分度值），最后数格读数。"
},
"19": {
  keys: [
    { q: "导线接在 “−” 和 “0.6” 接线柱上", src: "题图", m: "选的是 0～0.6 A 小量程，读数要看下面一排刻度。", at: [[1, "选用的是 $0\\sim0.6\\,\\text{A}$ 小量程"]] },
    { q: "指针在 0.2 右侧第 2 小格", src: "题图", m: "小量程每小格 0.02 A，0.2 A 加 2 个 0.02 A 等于 0.24 A。", at: [[2, "指针指在 $0.2\\,\\text{A}$ 右侧第 $2$ 个小格处"]] }
  ],
  crux: 1,
  answer: "0.02；0.24",
  knowledge: [
    { name: "电流表的量程与分度值", content: "接“−”和“0.6”时量程为 $0\\sim0.6\\,\\text{A}$，看下排刻度，分度值 $0.02\\,\\text{A}$；接“−”和“3”时量程为 $0\\sim3\\,\\text{A}$，看上排刻度，分度值 $0.1\\,\\text{A}$。" }
  ],
  idea: "读电流表千万别直接看指针，第一步必须先低头看下面接的是哪两个接线柱，确定量程和分度值后再数格。",
  steps: [
    { title: "看接线柱，确定量程和分度值", work: ["题图底部导线接在“−”和“0.6”两个接线柱上，选用的是 $0\\sim0.6\\,\\text{A}$ 小量程，应读下排刻度。", "下排刻度从 $0$ 到 $0.2\\,\\text{A}$ 之间分成 $10$ 个小格，分度值为 $\\dfrac{0.2\\,\\text{A}}{10}=0.02\\,\\text{A}$。"] },
    { title: "数小格读示数", work: ["指针指在 $0.2\\,\\text{A}$ 右侧第 $2$ 个小格处，示数为 $0.2\\,\\text{A}+2\\times0.02\\,\\text{A}=0.24\\,\\text{A}$。"] }
  ],
  pitfalls: ["最容易没看接线柱而误读成上排大量程的 1.2 A，或者把每小格 0.02 A 误当成 0.01 A 读成 0.22 A。"],
  summary: "电表读数固定顺序：先看接线柱定上下排，再算分度值，最后从最近刻度数小格。"
},
"20": {
  keys: [
    { q: "电源右正左负，开关 S 接在电源正极后", src: "题图", m: "电流从干电池右端正极出来先过开关 S，所以 S 在干路上。", at: [[1, "电流从干电池右端凸起的正极出发，先经过开关 $\\text{S}$"]] },
    { q: "电流在 L₂ 左端分叉，在 L₁ 左端汇合", src: "题图", m: "有分叉也有汇合，说明 L₁ 和 L₂ 并联在两条支路上。", at: [[2, "一条支路向右经过 $\\text{L}_2$"], [2, "另一条支路左上经过 $\\text{L}_1$"]] },
    { goal: true, q: "在方框中画出相应的电路图", m: "用规范电路符号画图，导线横平竖直、交点画实心黑点。" }
  ],
  crux: 2,
  answer: "灯泡 L₁ 与 L₂ 并联，开关 S 串联在干路上（位于电源正极与并联节点之间）。",
  knowledge: [
    { name: "由实物图画电路图（电流流向法）", content: "从电源正极出发顺着导线走，记下经过的元件；遇到同一接线柱接了两根线就是分叉点（支路起点）或汇合点（支路终点）。" }
  ],
  idea: "用“电流流向法”沿着实物图的每一根导线走一遍，先分清干路和支路，再把各元件画进横平竖直的电路框里。",
  figures: [
    {
      svg: figQ20,
      caption: "标准电路图：L₁ 与 L₂ 并联，开关 S 接在电源正极一侧的干路上",
      legend: [
        { color: "#e11d48", style: "solid", label: "开关闭合时的干路电流方向" },
        { color: "#2563eb", style: "solid", label: "开关闭合时两条支路的电流方向" }
      ]
    }
  ],
  steps: [
    { title: "找干路与分叉点", work: ["观察实物图，干电池右端有凸起铜帽是正极，左端是负极。", "电流从干电池右端凸起的正极出发，先经过开关 $\\text{S}$，再流到 $\\text{L}_2$ 的左接线柱。$\\text{L}_2$ 左接线柱上同时接了往 $\\text{L}_1$ 去的导线，这里是分叉点，说明开关 $\\text{S}$ 在干路上。"] },
    { title: "追踪两条支路与汇合点", work: ["从 $\\text{L}_2$ 左接线柱分成两条支路：一条支路向右经过 $\\text{L}_2$ 后经底部导线到达 $\\text{L}_1$ 左接线柱；另一条支路左上经过 $\\text{L}_1$ 右接线柱、穿过 $\\text{L}_1$ 也到达 $\\text{L}_1$ 左接线柱。", "两路在 $\\text{L}_1$ 左接线柱汇合，最后经左侧导线回到电池负极。因此 $\\text{L}_1$ 与 $\\text{L}_2$ 并联。"] },
    { title: "规范画出电路图", work: ["按“电源（左短粗负、右长细正）→ 右侧干路开关 $\\text{S}$ → 并联的 $\\text{L}_1$ 与 $\\text{L}_2$ → 回到负极”画出横平竖直的电路图，在分叉点和汇合点画上实心圆点，标出 $\\text{S}$、$\\text{L}_1$、$\\text{L}_2$。"] }
  ],
  scoring: ["参考分法：判断出 L₁ 与 L₂ 并联画正确得 1 分；开关 S 画在干路上得 1 分；元件符号规范、导线横平竖直、节点实心点及字母标注完整得 1 分。"],
  pitfalls: ["画电路图时容易漏画并联分叉点和汇合处的实心圆点，或者把灯泡画在直角拐角处。", "不要把干路开关 S 误画进 L₁ 或 L₂ 的某一条支路里。"],
  summary: "实物变电路图：从正极顺线找分叉点和汇合点，先画干路再并支路，导线横平竖直不漏黑点。"
},
"21": {
  keys: [
    { q: "电流表的示数为1A", m: "1 A 大于 0.6 A，电流表必须选用 0～3 A 大量程（接“3”和“−”）。", at: [[1, "$1\\,\\text{A}>0.6\\,\\text{A}$，所以电流表选用 $0\\sim3\\,\\text{A}$ 量程"]] },
    { q: "L₁ 与 L₂ 并联、S 在干路、A 只测 L₂ 支路", src: "题图电路图", m: "电流表必须与 L₂ 串联，不能串进干路。", at: [[2, "电流表 $\\text{A}$ 只与 $\\text{L}_2$ 串联"]] },
    { q: "电源右正左负，已有 3 根导线", src: "题图实物图", m: "电池左负接 L₁ 左，右正经 S 接 L₂ 右，所以补线时电流从 L₂ 右进、L₂ 左出再进电流表“3”。", at: [[3, "将 $\\text{L}_1$ 右接线柱接 $\\text{L}_2$ 右接线柱"], [3, "将 $\\text{L}_2$ 左接线柱接电流表“3”接线柱"], [3, "将电流表“−”接线柱接 $\\text{L}_1$ 左接线柱"]] },
    { goal: true, q: "把电路图相应的实物图连接完整", m: "补全 3 根导线，满足正进负出、接在接线柱上且导线不交叉。" }
  ],
  crux: 3,
  answer: "电流表选用 0~3A 量程与 L₂ 串联：将 L₁ 右接线柱与 L₂ 右接线柱相连，L₂ 左接线柱接电流表“3”接线柱，电流表“−”接线柱接 L₁ 左接线柱。",
  knowledge: [
    { name: "实物连线与电流表量程选择", content: "先根据待测电流大小选量程（超过 $0.6\\,\\text{A}$ 选 $0\\sim3\\,\\text{A}$）；连接并联电路时，顺着电流方向让开关控干路、支路电流表与对应灯泡串联且正进负出，导线只能接在接线柱上且不能交叉。" }
  ],
  idea: "先由“1 A”定电流表量程，再看实物图里电池哪端是正极、哪三根线已经接好，最后逐根补全 3 根线让电流流向与电路图完全一致。",
  figures: [
    {
      svg: figQ21,
      caption: "黑色为原图已有导线，红色为补接的 3 根导线，导线均接在接线柱上且不交叉",
      legend: [
        { color: "#e11d48", style: "solid", label: "补接导线（① L₁右接L₂右；② L₂左接“3”；③ “−”接L₁左）" }
      ]
    }
  ],
  steps: [
    { title: "确定电流表量程", work: ["题目已知电流表示数为 $1\\,\\text{A}$，$1\\,\\text{A}>0.6\\,\\text{A}$，所以电流表选用 $0\\sim3\\,\\text{A}$ 量程，使用“3”和“−”两个接线柱。"] },
    { title: "读懂左侧电路图与右侧已有导线", work: ["由电路图知：$\\text{L}_1$ 与 $\\text{L}_2$ 并联，开关 $\\text{S}$ 在干路上，电流表 $\\text{A}$ 只与 $\\text{L}_2$ 串联。", "看实物图干电池：每节电池右端为正极、左端为负极。已有 3 根导线：电池右端正极接开关 $\\text{S}$ 左端，开关 $\\text{S}$ 右端接 $\\text{L}_2$ 右端，电池左端负极接 $\\text{L}_1$ 左端。"] },
    { title: "按电流方向补接 3 根导线", work: ["① 让 $\\text{L}_1$ 也接到干路开关 $\\text{S}$ 后：将 $\\text{L}_1$ 右接线柱接 $\\text{L}_2$ 右接线柱（图中红线 ①，从 $\\text{L}_2$ 下方绕过避免交叉）。", "② 电流从 $\\text{L}_2$ 右端流进、左端流出，接着进入电流表正接线柱：将 $\\text{L}_2$ 左接线柱接电流表“3”接线柱（图中红线 ②）。", "③ 电流从电流表负接线柱流出后，与 $\\text{L}_1$ 支路汇合回电源负极：将电流表“−”接线柱接 $\\text{L}_1$ 左接线柱（图中红线 ③）。"] }
  ],
  check: "从电池右正极出发核对：正极 → 开关 S → 在 L₂ 右端分两路，一路经 L₁ 到 L₁ 左端回负极，另一路经 L₂ → 电流表“3”进“−”出 → 到 L₁ 左端回负极。并联、干路开关、支路测流、正进负出、无交叉全部满足。",
  scoring: ["参考分法：电流表选 0~3A 量程且正进负出得 1 分；L₁ 与 L₂ 并联且开关 S 控干路得 1 分；电流表只与 L₂ 串联且导线不交叉、接在接线柱上得 1 分。"],
  pitfalls: ["容易把红线 ① 直接从 L₁ 右端直拉到 L₂ 右端，导致与红线 ② 交叉；向下绕过 L₂ 即可零交叉。", "不要把 L₂ 左端误接到“0.6”接线柱，1 A 会超过 0.6 A 量程而损坏电流表。"],
  summary: "由电路图连实物图：先定电表量程，再查电池正负极和已有导线，顺着电流补线并避开交叉。"
},
"22": {
  keys: [
    { q: "使2kg水从20℃上升到70℃", m: "水的质量 $m_{\\text{水}}=2\\,\\text{kg}$，初温 $t_0=20\\,^\\circ\\text{C}$，末温 $t=70\\,^\\circ\\text{C}$，用来算水吸收的热量。", at: [[1, "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}(t-t_0)=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times2\\,\\text{kg}\\times(70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=4.2\\times10^5\\,\\text{J}$"]] },
    { q: "消耗酒精0.14kg", m: "完全燃烧的酒精质量 $m_{\\text{酒精}}=0.14\\,\\text{kg}$。", at: [[2, "$Q_{\\text{放}}=m_{\\text{酒精}}q_{\\text{酒精}}=0.14\\,\\text{kg}\\times3.0\\times10^7\\,\\text{J/kg}=4.2\\times10^6\\,\\text{J}$"]] },
    { q: "q<sub>酒精</sub>=3.0×10⁷J/kg", m: "酒精的热值，乘酒精质量就能求出酒精完全燃烧放出的总热量。", at: [[2, "酒精完全燃烧放出的热量"]] },
    { goal: true, q: "该过程中酒精灯的效率", m: "效率等于水吸收的热量除以酒精完全燃烧放出的热量。" }
  ],
  crux: 3,
  end: [3, "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{4.2\\times10^5\\,\\text{J}}{4.2\\times10^6\\,\\text{J}}\\times100\\%=10\\%$"],
  answer: "（1）$4.2\\times10^5\\,\\text{J}$；（2）$4.2\\times10^6\\,\\text{J}$；（3）$10\\%$",
  knowledge: [
    { name: "吸热公式与燃料放热公式", content: "物体吸热 $Q_{\\text{吸}}=cm(t-t_0)$（水的比热容常数 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$）；燃料完全燃烧放热 $Q_{\\text{放}}=mq$（$q$ 为热值）。" },
    { name: "加热效率", content: "$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$，表示水有效吸收的热量占燃料完全燃烧放出总热量的百分比。" }
  ],
  idea: "三问环环相扣：第（1）问用比热容公式求水吸的热，第（2）问用热值公式求酒精放的热，第（3）问用吸热除以放热算效率。",
  steps: [
    { title: "第（1）问：求水吸收的热量", work: ["水的比热容 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$。", "$Q_{\\text{吸}}=c_{\\text{水}}m_{\\text{水}}(t-t_0)=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})\\times2\\,\\text{kg}\\times(70\\,^\\circ\\text{C}-20\\,^\\circ\\text{C})=4.2\\times10^5\\,\\text{J}$"], why: "先用末温 $70\\,^\\circ\\text{C}$ 减去初温 $20\\,^\\circ\\text{C}$ 得温度变化 $\\Delta t=50\\,^\\circ\\text{C}$，再将比热容、质量和温度变化相乘，结果单位为 $\\text{J}$。" },
    { title: "第（2）问：求酒精完全燃烧放出的热量", work: ["酒精完全燃烧放出的热量：", "$Q_{\\text{放}}=m_{\\text{酒精}}q_{\\text{酒精}}=0.14\\,\\text{kg}\\times3.0\\times10^7\\,\\text{J/kg}=4.2\\times10^6\\,\\text{J}$"], why: "酒精质量和热值的单位分别是 $\\text{kg}$ 和 $\\text{J/kg}$，相乘后 $\\text{kg}$ 约去，结果单位为 $\\text{J}$。" },
    { title: "第（3）问：求酒精灯的效率", work: ["$\\eta=\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%=\\dfrac{4.2\\times10^5\\,\\text{J}}{4.2\\times10^6\\,\\text{J}}\\times100\\%=10\\%$", "答：（1）水吸收的热量为 $4.2\\times10^5\\,\\text{J}$；（2）酒精完全燃烧放出的热量为 $4.2\\times10^6\\,\\text{J}$；（3）该过程中酒精灯的效率为 $10\\%$。"], why: "效率一定是“有效吸收的热量 ÷ 燃料放出的总热量”，比值小于 $100\\%$。" }
  ],
  check: "反推验证：$Q_{\\text{放}}\\times\\eta=4.2\\times10^6\\,\\text{J}\\times10\\%=4.2\\times10^5\\,\\text{J}=Q_{\\text{吸}}$；酒精灯敞口加热热散失较多，效率 $10\\%$ 合理。",
  scoring: ["参考分法：第（1）问公式 1 分、代入带单位计算 1 分、结果 $4.2\\times10^5\\,\\text{J}$ 得 1 分（共 3 分）。", "第（2）问公式 1 分、代入计算 1 分、结果 $4.2\\times10^6\\,\\text{J}$ 得 1 分（共 3 分）。", "第（3）问公式 1 分、代入计算 1 分、结果 $10\\%$ 及作答 1 分（共 3 分）。"],
  pitfalls: ["本题题干没有印出水的比热容，要自己记住 $c_{\\text{水}}=4.2\\times10^3\\,\\text{J}/(\\text{kg}\\cdot{}^\\circ\\text{C})$。", "第（1）问“从 20℃ 上升到 70℃”的温度变化是 $50\\,^\\circ\\text{C}$，不要直接代 $70\\,^\\circ\\text{C}$。", "科学记数法指数容易算错：$4.2\\times10^5\\,\\text{J}$ 除以 $4.2\\times10^6\\,\\text{J}$ 是 $0.1=10\\%$，不是 $100\\%$。"],
  summary: "热效率计算三步曲：水吸热用 $cm\\Delta t$，燃料放热用 $mq$，效率用 $\\dfrac{Q_{\\text{吸}}}{Q_{\\text{放}}}\\times100\\%$。"
},
"23": {
  keys: [
    { q: "4～8 min 温度均为 98℃", src: "题干表格", m: "水从第 4 min 开始吸热但温度保持 98℃ 不变，说明水的沸点是 98℃。", at: [[1, "水从第 $4\\,\\text{min}$ 开始温度稳定在 $98\\,^\\circ\\text{C}$ 不变"], [3, "所以水的沸点是 $98\\,^\\circ\\text{C}$"]] },
    { q: "第3min时", m: "表格里第 3 min 水温是 96℃，低于沸点 98℃，此时水还没有沸腾。", at: [[1, "第 $3\\,\\text{min}$ 时水温为 $96\\,^\\circ\\text{C}$，还没有达到沸点 $98\\,^\\circ\\text{C}$"]] },
    { q: "为了减少将水加热至沸腾的时间", m: "要让水需要吸收的总热量更少或热量散失更少。", at: [[4, "选用初温较高的水"], [4, "给烧杯加上一个纸盖"]] },
    { q: "将烧瓶倒置后向瓶底浇上冷水", m: "冷水使瓶内水蒸气遇冷液化，瓶内气压降低，从而改变水的沸点。", at: [[5, "瓶内气压降低，水的沸点随之降低"]] }
  ],
  crux: 1,
  answer: "（1）② D；③ 见图解（0～4 min 从 90℃ 均匀升至 98℃，4～8 min 保持 98℃ 水平线）；④ 98；（2）AB；（3）降低",
  knowledge: [
    { name: "水沸腾的特点与气泡变化", content: "沸腾前上层水温低，气泡上升遇冷变小；沸腾时整杯水温度相同，气泡上升过程中水不断汽化进入气泡且水压变小，气泡变大。沸腾时持续吸热但温度保持沸点不变。" },
    { name: "气压对沸点的影响", content: "液体的沸点随液面上方气压的增大而升高，随气压的降低而降低。" }
  ],
  idea: "先从表格数据找出水从第几分钟开始温度不变（定沸点），再判断第 3 min 属于沸腾前还是沸腾时，接着描点作图，最后分析缩短加热时间的措施和浇冷水后气压的变化。",
  figures: [
    {
      svg: figQ23,
      caption: "根据表格数据在图丙网格中描点连线得到的水沸腾温度随时间变化的图像",
      legend: [
        { color: "#e11d48", style: "solid", label: "描点连线得到的水沸腾前后温度随时间变化的图像" },
        { color: "#2563eb", style: "dashed", label: "第 4 min 起达到沸点 98℃，此后温度不变" }
      ]
    }
  ],
  steps: [
    { title: "第（1）②问：判断第 3 min 的气泡", work: ["查表可知，水从第 $4\\,\\text{min}$ 开始温度稳定在 $98\\,^\\circ\\text{C}$ 不变，第 $3\\,\\text{min}$ 时水温为 $96\\,^\\circ\\text{C}$，还没有达到沸点 $98\\,^\\circ\\text{C}$，水处于沸腾前。", "沸腾前上层水温较低，底部产生的气泡上升时遇冷，气泡内部分水蒸气液化，体积越来越小，对应图乙中的 D 图。"], why: "图乙中 C 图气泡自下而上变大，是沸腾时的情形；D 图气泡自下而上变小，是沸腾前的情形。" },
    { title: "第（1）③问：画出温度随时间变化的图像", work: ["在图丙网格中依次描出表格里的 $9$ 个点：$(0,90)$、$(1,92)$、$(2,94)$、$(3,96)$、$(4,98)$、$(5,98)$、$(6,98)$、$(7,98)$、$(8,98)$。", "用直尺将 $(0,90)$ 到 $(4,98)$ 连成倾斜直线段，将 $(4,98)$ 到 $(8,98)$ 连成水平直线段（见上方图解红线）。"] },
    { title: "第（1）④问：确定水的沸点", work: ["从第 $4\\,\\text{min}$ 到第 $8\\,\\text{min}$，水继续吸热但温度保持 $98\\,^\\circ\\text{C}$ 不变，所以水的沸点是 $98\\,^\\circ\\text{C}$（填 $98$）。"] },
    { title: "第（2）问：判断缩短加热时间的措施", work: ["A 选用初温较高的水，达到沸点需要升高的温度变小，需吸收的热量减少，可行。", "B 给烧杯加上一个纸盖，能减少热量向空气散失，加快升温，可行。", "C 增加水的质量，升高相同温度需要吸收更多热量，反而会延长加热时间，不可行。因此选 AB。"] },
    { title: "第（3）问：分析浇冷水后重新沸腾的原因", work: ["向倒置烧瓶底浇冷水后，瓶内高温水蒸气遇冷液化成水，瓶内气体减少，瓶内气压降低，水的沸点随之降低，降到低于此时水的温度，水就重新沸腾了。"] }
  ],
  scoring: ["参考分法：第（1）问 ② 2 分、③ 描点连线准确 2 分、④ 1 分；第（2）问 2 分（选对但不全得 1 分）；第（3）问 2 分（共 9 分）。"],
  pitfalls: ["气泡图容易记反：记住“沸腾前上冷下热，气泡越升越小（D）；沸腾时上下同温，气泡越升越大（C）”。", "画图像时第 4 min 到第 8 min 必须画成水平直线，不能往上翘也不能把第 0 min 漏掉。"],
  summary: "水沸腾实验四考点：前小后大气泡规律、表格找恒温定沸点、省时选“高初温/少质量/加盖”、浇冷水降气压降沸点。"
},
"24": {
  keys: [
    { q: "初温度相同且", m: "探究不同物质的吸热能力要用控制变量法，除了初温相同，质量也必须相等。", at: [[1, "必须控制沙子和水的质量相等"]] },
    { q: "液柱在 40℃ 下方第 1 小格", src: "题图乙", m: "30 到 40 分 10 格，分度值 1℃，零上向上数，示数为 39℃。", at: [[2, "示数为 $39\\,^\\circ\\text{C}$"]] },
    { q: "用相同的酒精灯火焰加热", m: "相同热源在相同时间内放出的热量相同，用加热时间长短反映吸热多少。", at: [[3, "通过比较加热的时间来间接反映沙子和水吸收的热量"]] },
    { q: "图中横坐标是物体的温度变化，纵坐标是物体吸收的热量", m: "在图丁上画竖直线取相同的温度变化，可直接比纵轴的吸热量 Q。", at: [[5, "在图丁中取相同的温度变化，对应的纵轴吸热量满足 $Q_{\\text{甲}}>Q_{\\text{乙}}$"]] }
  ],
  crux: 5,
  answer: "（1）质量；（2）39℃；（3）加热的时间；（4）水；水；（5）① 大于；② 甲的质量大于乙的质量",
  knowledge: [
    { name: "探究比热容的控制变量法与转换法", content: "控制沙子和水的质量、初温相同，用相同热源加热；用“加热的时间”转换表示物质“吸收的热量”；不断用玻璃棒搅拌是为了使物质受热均匀。" },
    { name: "热量公式的变形应用", content: "由 $Q=cm\\Delta t$ 可得：当 $\\Delta t$ 相同时，质量 $m$ 相同则 $Q$ 越大比热容 $c$ 越大；同种物质（$c$ 相同）则 $Q$ 越大质量 $m$ 越大。" }
  ],
  idea: "前四问紧扣“控质量、看刻度、用时间表吸热、图丙画水平线比时间”；第（5）问在图丁画竖直线取相同温度变化，再结合 $Q=cm\\Delta t$ 分别分析 $m$ 相同和 $c$ 相同两种情况。",
  figures: [
    {
      svg: figQ24,
      caption: "图丙作水平虚线比较升高相同温度所需的加热时间（左）；图丁作竖直虚线比较相同温度变化吸收的热量（右）",
      legend: [
        { color: "#2563eb", style: "dashed", label: "图丙：取相同升高温度，水的加热时间更长" },
        { color: "#e11d48", style: "dashed", label: "图丁：取相同温度变化，甲吸收的热量更多" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：控制变量", work: ["吸热多少与物质种类、质量和升高的温度都有关，要比较沙子和水的吸热能力，必须控制沙子和水的质量相等。"] },
    { title: "第（2）问：读取图乙温度计示数", work: ["图乙中 $40$ 在 $30$ 上方，说明是零上温度；$30\\,^\\circ\\text{C}$ 到 $40\\,^\\circ\\text{C}$ 之间有 $10$ 个小格，分度值为 $1\\,^\\circ\\text{C}$。", "液柱上表面正对 $40$ 下方第 $1$ 个小格，示数为 $39\\,^\\circ\\text{C}$。"], why: "横线后面没有印单位“℃”，作答时必须把单位“℃”写上。" },
    { title: "第（3）问：转换法测吸热", work: ["使用相同的酒精灯火焰加热，相同时间内沙子和水吸收的热量相同，所以通过比较加热的时间来间接反映沙子和水吸收的热量。"] },
    { title: "第（4）问：分析图丙", work: ["在图丙中画一条水平虚线（见图解左图蓝线），表示让沙子和水升高相同的温度。", "水平线与水的图线交点更靠右，说明水需要加热的时间更长，即水吸收的热量较多，由此可见水的比热容较大。"] },
    { title: "第（5）问：分析图丁", work: ["画一条竖直虚线（见图解右图红线），表示在图丁中取相同的温度变化，对应的纵轴吸热量满足 $Q_{\\text{甲}}>Q_{\\text{乙}}$。", "① 若甲和乙的质量 $m$ 相同，由 $c=\\dfrac{Q}{m\\Delta t}$ 知，吸热多的甲比热容更大，即甲的比热容大于乙的比热容。", "② 若甲和乙是同种物质制成的，则比热容 $c$ 相同，由 $m=\\dfrac{Q}{c\\Delta t}$ 知，吸热多的甲质量更大，即甲的质量大于乙的质量。"] }
  ],
  scoring: ["参考分法：（1）1 分；（2）2 分（漏写“℃”扣 1 分）；（3）1 分；（4）每空 1 分共 2 分；（5）① 2 分，② 2 分（共 10 分）。"],
  pitfalls: ["第（2）问横线后面没有“℃”，只写“39”不写“℃”会被扣分。", "图丙和图丁的坐标轴完全不同：图丙纵轴是温度、横轴是时间；图丁纵轴是吸收的热量 $Q$、横轴是温度变化，画辅助线前一定要先看清横纵轴含义。"],
  summary: "看热学图像先认横纵轴：画一条辅助线固定其中一个量，再直接比较另一个量的大小。"
},
"25": {
  keys: [
    { q: "连接电路前电流表的指针如图乙所示", m: "图乙里指针没有指在零刻度线上（偏在零刻度线右侧），说明使用前没有调零。", at: [[1, "图乙中电流表尚未接入电路，指针却偏在零刻度线右侧（没有指在零刻度线上），说明使用前没有调零"]] },
    { q: "完全不了解电路中电流大小时", m: "为防止电流过大烧坏电表，要先用大量程试触。", at: [[1, "应先选电流表的大（$0\\sim3\\,\\text{A}$）量程进行试触"]] },
    { q: "闭合开关后电路中的电流约为0.4A", m: "0.4 A 小于 0.6 A，选用 0～0.6 A 小量程测量更准确。", at: [[2, "$0.4\\,\\text{A}<0.6\\,\\text{A}$，应选用 $0\\sim0.6\\,\\text{A}$ 小量程"]] },
    { q: "图丙指针在 0.4 左侧第 2 格", src: "题图丙", m: "小量程分度值 0.02 A，0.40 A 减 2 格等于 0.36 A。", at: [[3, "指针在 $0.4\\,\\text{A}$ 左侧第 $2$ 小格处"]] },
    { q: "电流表的指针向左偏转", m: "指针反向偏转（反偏），说明电流从负接线柱进、正接线柱出了。", at: [[4, "电流表的正负接线柱接反了"]] }
  ],
  crux: 2,
  answer: "（1）对电流表调零（或调零）；断开；大（或0~3A）；试触；（2）见图解（灯泡右接线柱接电流表“0.6”接线柱，电流表“−”接线柱接开关右接线柱）；（3）0.36；（4）电流表的正负接线柱接反了",
  knowledge: [
    { name: "电流表的操作规范", content: "使用前先看指针是否指零，不指零要调零；连接电路时开关必须断开；未知电流大小时用大量程（$0\\sim3\\,\\text{A}$）试触；连接时保证电流从正接线柱流入、负接线柱流出。" },
    { name: "电流表的量程选择与读数", content: "待测电流不超过 $0.6\\,\\text{A}$ 时优先选用 $0\\sim0.6\\,\\text{A}$ 量程（分度值 $0.02\\,\\text{A}$），指针偏转角度大、读数更准确。" }
  ],
  idea: "按“用前调零、接线断开关、未知先大量程试触 → 由 0.4 A 定小量程并按正进负出连线 → 按小量程读图丙 → 判反偏原因”的实验全流程逐问作答。",
  figures: [
    {
      svg: figQ25,
      caption: "电流表选 0～0.6 A 量程串联接入电路，红线 ①② 为补接的两根导线（无交叉）",
      legend: [
        { color: "#e11d48", style: "solid", label: "补接导线（① 灯泡右接“0.6”；② “−”接开关右）" }
      ]
    }
  ],
  steps: [
    { title: "第（1）问：实验前准备与试触", work: ["图乙中电流表尚未接入电路，指针却偏在零刻度线右侧（没有指在零刻度线上），说明使用前没有调零，应先对电流表调零。", "为防止连接过程中误接造成短路损坏器材，连接电路时开关应处于断开状态。", "完全不知道电路中电流大小时，应先选电流表的大（$0\\sim3\\,\\text{A}$）量程进行试触（快速闭合随即断开开关看指针偏转），再据此选定合适量程。"] },
    { title: "第（2）问：按 0.4 A 补全图甲实物连线", work: ["电路电流约为 $0.4\\,\\text{A}$，$0.4\\,\\text{A}<0.6\\,\\text{A}$，应选用 $0\\sim0.6\\,\\text{A}$ 小量程。", "看图甲已有导线：电池左正极接灯泡左端，电池右负极接开关左端。电流经灯泡从右端流出后，应从电流表“0.6”正接线柱流入，从“−”负接线柱流出再经开关回到负极。", "所以补接两根导线：① 灯泡右接线柱接电流表“0.6”接线柱；② 电流表“−”接线柱接开关右接线柱（见上方图解红线，绕行避免导线交叉）。"] },
    { title: "第（3）问：读取图丙示数", work: ["电流表选用 $0\\sim0.6\\,\\text{A}$ 量程，分度值为 $0.02\\,\\text{A}$。图丙中指针在 $0.4\\,\\text{A}$ 左侧第 $2$ 小格处（即 $0.2\\,\\text{A}$ 右侧第 $8$ 小格处），示数为 $0.2\\,\\text{A}+8\\times0.02\\,\\text{A}=0.36\\,\\text{A}$。"] },
    { title: "第（4）问：分析指针向左偏转的原因", work: ["闭合开关后电流表指针向左反偏，原因是电流表的正负接线柱接反了（电流从负接线柱流入、从正接线柱流出）。"] }
  ],
  scoring: ["参考分法：第（1）问每空 1 分共 4 分；第（2）问选对“0.6”量程 1 分、串联且正进负出导线不交叉 1 分（共 2 分）；第（3）问 2 分；第（4）问 2 分（共 10 分）。"],
  pitfalls: ["区分图乙和第（4）问：图乙是“连接电路前”指针没有指在零刻度线上（偏在零刻度线右侧），原因是使用前没有调零；第（4）问是“接好闭合开关后”指针向左偏转，原因是电流表的正负接线柱接反。", "第（2）问已知电流约 0.4 A，虽然接 0~3 A 量程也不会烧表，但小量程分度值小、测量更准确，必须接“0.6”。"],
  summary: "电流表实验牢记四关：用前不指零先调零，未知电流大试触，通电反偏接线反，小于 0.6 A 选小量程。"
}
} };
})();
