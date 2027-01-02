/* 2026年历城二中推荐生招生考试数学试题 · 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-lcez-math-2026"] = {
  q: {
    "1": {
      answer: "B",
      knowledge: [
        {
          name: "三角形内角和定理与比例设元",
          content: "三角形三个内角之和恒为 $180^\\circ$。遇到形如 $\\angle A = 2\\angle B = 3\\angle C$ 的连等式，设公共值为 $6k$（系数 $1, 2, 3$ 的最小公倍数），可立即把三个角表示为 $6k, 3k, 2k$，避免分数运算。"
        },
        {
          name: "钝角三角形三边平方关系",
          content: "若 $\\triangle ABC$ 中 $\\angle A > 90^\\circ$（钝角），作高 $CH$ 交 $BA$ 延长线于 $H$，由勾股定理得 $a^2 = (c + AH)^2 + CH^2 = c^2 + b^2 + 2c\\cdot AH > b^2 + c^2$（也可由余弦定理 $a^2 = b^2 + c^2 - 2bc\\cos A$ 且 $\\cos A < 0$ 直接得出）。"
        },
        {
          name: "三角形中大角对大边",
          content: "在同一个三角形中，较大的角所对的边较长，较小的角所对的边较短；作等角截线段可以把“比较两倍边长”转化为同一三角形内的边角大小比较。"
        }
      ],
      keys: [
        {
          q: "$\\angle A = 2\\angle B = 3\\angle C$",
          m: "可求三内角精确度数并判定 $\\angle A$ 为钝角，同时得到 $\\angle A - \\angle C = 2\\angle C > \\angle B$。",
          at: [[1, "设 $\\angle A = 6k$"], [3, "$\\angle A = 3\\angle C$"]]
        },
        {
          goal: true,
          q: "下列选项正确的是",
          m: "逐一检验 $b^2 + c^2$ 与 $a^2$ 的大小，以及 $c$ 与 $2a$、$a$ 与 $2c$ 的大小关系。"
        }
      ],
      idea: "先用最小公倍数设元求出 $\\angle A, \\angle B, \\angle C$ 的度数，判断 $\\angle A > 90^\\circ$ 即可直接确定 $b^2 + c^2 < a^2$；再利用大角对大边排除 C，并在 $BC$ 上取点 $D$ 使 $\\angle CAD = \\angle C$ 构造两个等腰三角形，用纯几何方法证明 $a < 2c$ 从而排除 D。",
      figures: [
        {
          svg: '<svg viewBox="0 0 325 205" width="325" height="205" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/><polygon points="130.3,77.1 48.0,172.0 278.0,172.0" fill="#f8fafc" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/><line x1="130.3" y1="77.1" x2="146.6" y2="58.2" stroke="#6b7280" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="278.0" y1="172.0" x2="146.6" y2="58.2" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5,3"/><line x1="130.3" y1="77.1" x2="173.6" y2="172.0" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/><path d="M 141.4 64.2 L 147.4 69.5 L 152.7 63.4" fill="none" stroke="#e11d48" stroke-width="1.3"/><text x="115.3" y="74.1" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">A</text><text x="32.0" y="186.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">B</text><text x="284.0" y="186.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">C</text><text x="169.6" y="188.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#2563eb">D</text><text x="150.6" y="53.2" font-family="Times New Roman,serif" font-style="italic" font-size="15" fill="#e11d48">H</text><text x="75.1" y="124.5" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#374151">c</text><text x="106.8" y="188.0" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#2563eb">c</text><text x="198.1" y="142.5" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#374151">b</text></svg>',
          caption: "作高 $CH \\perp BA$ 延长线证 $b^2 + c^2 < a^2$；取 $\\angle CAD = \\angle C$ 构造 $BD = c$ 且 $CD = AD < c$ 证 $a < 2c$",
          legend: [
            { color: "#e11d48", style: "dash", label: "高 $CH$（$H$ 在 $BA$ 延长线上）" },
            { color: "#2563eb", style: "dash", label: "截线 $AD$（$\\angle CAD = \\angle C$，$BD = c$）" }
          ]
        }
      ],
      steps: [
        {
          title: "按比例求三内角度数",
          work: [
            "设 $\\angle A = 6k$，由 $\\angle A = 2\\angle B = 3\\angle C$，得 $\\angle B = 3k$，$\\angle C = 2k$。",
            "由三角形内角和定理：$6k + 3k + 2k = 180^\\circ$，即 $11k = 180^\\circ$，解得 $k = \\frac{180^\\circ}{11}$。",
            "因此 $\\angle A = \\frac{1080^\\circ}{11} > 90^\\circ$，$\\angle B = \\frac{540^\\circ}{11}$，$\\angle C = \\frac{360^\\circ}{11}$。"
          ],
          why: "连等式设公共倍数为 $6k$ 可以一次性算出三个角，马上看出 $\\angle A$ 是钝角。"
        },
        {
          title: "利用钝角三角形高线比较 $b^2 + c^2$ 与 $a^2$",
          work: [
            "因为 $\\angle A > 90^\\circ$，过 $C$ 作 $CH \\perp BA$ 的延长线于点 $H$，则 $BH = c + AH$ 且 $AH > 0$。",
            "在 $\\text{Rt}\\triangle ACH$ 中，$AH^2 + CH^2 = AC^2 = b^2$。",
            "在 $\\text{Rt}\\triangle BCH$ 中，$a^2 = BC^2 = BH^2 + CH^2 = (c + AH)^2 + CH^2 = c^2 + 2c\\cdot AH + (AH^2 + CH^2) = b^2 + c^2 + 2c\\cdot AH$。",
            "因为 $2c\\cdot AH > 0$，所以 $b^2 + c^2 < a^2$，故选项 B 正确、A 错误。"
          ],
          why: "钝角所对边最长且其平方严格大于另两边平方之和；用高线与勾股定理即可零门槛严格证明（也可用余弦定理 $a^2 = b^2 + c^2 - 2bc\\cos A > b^2 + c^2$ 验证）。"
        },
        {
          title: "检验选项 C 与 D 的边长倍比关系",
          work: [
            "由 $\\angle A > \\angle C$ 及大角对大边，得 $a > c$，故 $c < a < 2a$，选项 C 错误。",
            "在边 $BC$ 上取点 $D$ 使 $\\angle CAD = \\angle C = 2k$，则 $AD = CD$，且外角 $\\angle ADB = \\angle C + \\angle CAD = 4k$。",
            "又因为 $\\angle A = 3\\angle C$，所以 $\\angle BAD = \\angle A - \\angle CAD = 6k - 2k = 4k = \\angle ADB$，故 $\\triangle ABD$ 为等腰三角形，$BD = AB = c$。",
            "在 $\\triangle ABD$ 中，$\\angle B = 3k < 4k = \\angle BAD$，由大角对大边得 $AD < BD = c$，于是 $CD = AD < c$。",
            "因此 $a = BC = BD + CD < c + c = 2c$，故选项 D 错误，综上选 B。"
          ],
          why: "看到 $\\angle A = 3\\angle C$ 想到截出一个 $\\angle C$，剩下的角恰好等于外角 $2\\angle C$，一举得到 $BD = c$ 并把 $a$ 与 $2c$ 的比较转化为 $CD$ 与 $c$ 的比较（也可用正弦定理 $\\frac{a}{c} = \\frac{\\sin 3C}{\\sin C} = 3 - 4\\sin^2 C < 3 - 4\\times\\frac{1}{4} = 2$ 验证）。"
        }
      ],
      crux: 2,
      end: [3, "综上选 B"],
      options: [
        { key: "A", correct: false, reason: "$b^2 + c^2 = a^2$ 仅在 $\\angle A = 90^\\circ$ 时成立，而本题 $\\angle A = \\frac{1080^\\circ}{11} > 90^\\circ$，并非直角三角形。" },
        { key: "B", correct: true, reason: "因为 $\\angle A = \\frac{1080^\\circ}{11} > 90^\\circ$ 是钝角，钝角所对边 $a$ 的平方严格大于另两边平方和，即 $b^2 + c^2 < a^2$。" },
        { key: "C", correct: false, reason: "因为 $\\angle A > \\angle C$，由大角对大边可知 $a > c$，不可能出现 $c > 2a$。" },
        { key: "D", correct: false, reason: "由截角法知 $a = BD + CD = c + AD < 2c$（或由 $\\angle C = \\frac{360^\\circ}{11} > 30^\\circ$ 得 $\\frac{a}{c} = 3 - 4\\sin^2 C < 2$），故 $a < 2c$，D 不成立。" }
      ],
      pitfalls: [
        "看到 $\\angle A = 3\\angle C$ 容易误以为边也满足 $a = 3c > 2c$ 而错选 D；三角形中边与角不成正比，而是与正弦值成正比。",
        "容易把 $\\angle A = 2\\angle B = 3\\angle C$ 误写成 $\\angle A : \\angle B : \\angle C = 1 : 2 : 3$，实际上系数越大的角反而越小，正确比例是 $6 : 3 : 2$。"
      ],
      summary: "遇到三角形内角连等比例题，先用最小公倍数设元算出各角，结合锐/直/钝角三边平方关系与截等角构造等腰三角形即可稳妥判断各选项。"
    },

    "2": {
      answer: "D",
      knowledge: [
        {
          name: "负整数指数幂的意义",
          content: "对于非零实数 $a$，$a^{-1} = \\frac{1}{a}$。因此题中 $m^{-1} > n^{-1}$ 暗含 $m \\ne 0$ 且 $n \\ne 0$，即 $\\frac{1}{m} > \\frac{1}{n}$。"
        },
        {
          name: "不等式移项通分与乘正数保号",
          content: "不能在不知道 $mn$ 正负时直接两边同乘 $mn$；正确做法是先移项通分得 $\\frac{n - m}{mn} > 0$，再两边同乘正数 $(mn)^2 > 0$，即可等价化为整式不等式 $(n - m)mn > 0$。"
        }
      ],
      keys: [
        {
          q: "$m^{-1} > n^{-1}$",
          m: "等价于 $\\frac{1}{m} - \\frac{1}{n} > 0$（$m, n \\ne 0$），且未限定 $m, n$ 同号，可以一正一负。",
          at: [[1, "$\\frac{1}{m} > \\frac{1}{n}$"], [2, "取特值 $m = 2$，$n = -1$"]]
        },
        {
          goal: true,
          q: "下列选项正确的是",
          m: "找出在所有满足条件的非零实数 $m, n$ 下恒成立的不等式。"
        }
      ],
      idea: "先把 $m^{-1} > n^{-1}$ 移项通分，再同乘正数 $(mn)^2$ 消去分母，直接推导出恒成立的整式不等式 $m^2 n < n^2 m$；同时取一正一负的特例 $m = 2, n = -1$ 迅速证伪 A、B、C 三项。",
      steps: [
        {
          title: "移项通分并等价转化为整式不等式",
          work: [
            "由 $m^{-1} > n^{-1}$ 知 $m \\ne 0$，$n \\ne 0$，且 $\\frac{1}{m} > \\frac{1}{n}$。",
            "移项并通分：$\\frac{1}{m} - \\frac{1}{n} > 0 \\iff \\frac{n - m}{mn} > 0$。",
            "因为 $m \\ne 0$ 且 $n \\ne 0$，所以 $(mn)^2 > 0$。不等式两边同乘 $(mn)^2$，不等号方向不变：",
            "$(n - m)mn > 0$，展开得 $n^2 m - m^2 n > 0$，即 $m^2 n < n^2 m$。"
          ],
          why: "由于 $mn$ 的符号未知，直接乘 $mn$ 容易变号出错；乘以恒正的 $(mn)^2$ 既消去分母又保持等价性。"
        },
        {
          title: "举反例排除其余选项",
          work: [
            "取特值 $m = 2$，$n = -1$，此时 $m^{-1} = \\frac{1}{2} > -1 = n^{-1}$，满足题设条件。",
            "检验 A：$n = -1 < 2 = m$，故 $n > m$ 不成立；",
            "检验 B：$|n| = 1 < 2 = |m|$，故 $|n| > |m|$ 不成立；",
            "检验 C：$n^2 = 1 < 4 = m^2$，故 $n^2 > m^2$ 不成立；",
            "检验 D：$m^2 n = -4 < 2 = n^2 m$ 成立，结合第 1 步恒成立证明，选 D。"
          ],
          why: "题干只说 $m, n$ 是实数，未说同号；取一正一负的反例能一举戳破把正数性质误用到全体实数的陷阱。"
        }
      ],
      crux: 1,
      end: [2, "选 D"],
      options: [
        { key: "A", correct: false, reason: "仅在 $m, n$ 同号时才由 $\\frac{1}{m} > \\frac{1}{n}$ 推出 $n > m$；若 $m = 2, n = -1$，满足 $\\frac{1}{2} > -1$ 但 $n < m$。" },
        { key: "B", correct: false, reason: "当 $m = 2, n = -1$ 时，$|n| = 1 < 2 = |m|$，不成立。" },
        { key: "C", correct: false, reason: "当 $m = 2, n = -1$ 时，$n^2 = 1 < 4 = m^2$，不成立。" },
        { key: "D", correct: true, reason: "由 $\\frac{n - m}{mn} > 0$ 两边同乘 $(mn)^2 > 0$ 等价得到 $(n - m)mn > 0$，展开即 $m^2 n < n^2 m$，对任意满足条件的非零实数均恒成立。" }
      ],
      pitfalls: [
        "习惯性地认为“倒数越大原数越小”而误选 A，忽略了 $m > 0 > n$ 时 $\\frac{1}{m} > 0 > \\frac{1}{n}$ 却有 $m > n$。",
        "在不等式 $\\frac{1}{m} > \\frac{1}{n}$ 两边直接同乘 $mn$ 时忘记讨论 $mn > 0$ 与 $mn < 0$。"
      ],
      summary: "分式不等式判断恒成立选项，先移项通分再同乘分母平方化为整式不等式，同时用一正一负特值快速排除伪命题。"
    },

    "3": {
      answer: "B",
      knowledge: [
        {
          name: "二次函数顶点式的对称性与增减性",
          content: "对于 $y = a(x - h)^2 + k$（$a > 0$），抛物线开口向上，对称轴为直线 $x = h$。离对称轴越近的点函数值越小，即 $y_1 < y_2 \\iff |x_1 - h| < |x_2 - h|$。"
        },
        {
          name: "直接代入作差法",
          content: "当两点的横坐标都含同一参数 $m$ 且二次函数解析式明确时，可以直接代入算出 $y_1$ 和 $y_2$ 并作差化简，常能直接消去二次项 $m^2$ 和常数参数 $n$。"
        }
      ],
      keys: [
        {
          q: "点 $A(m - 1, y_1)$，$B(m, y_2)$",
          m: "横坐标分别为 $x_1 = m - 1$ 和 $x_2 = m$，分别代入解析式即可表示 $y_1, y_2$。",
          at: [[1, "$x_1 = m - 1$"]]
        },
        {
          q: "$y = (x - 1)^2 + n$",
          m: "开口向上（$a = 1 > 0$）、对称轴为 $x = 1$ 的抛物线，参数 $n$ 在比较大小时会消掉。",
          at: [[1, "$y_2 = (m - 1)^2 + n$"]]
        },
        {
          q: "$y_1 < y_2$",
          m: "等价于 $(m - 2)^2 + n < (m - 1)^2 + n$，解出 $m$ 的不等式即可。",
          at: [[2, "$(m - 2)^2 + n < (m - 1)^2 + n$"]]
        },
        {
          goal: true,
          q: "$m$ 的取值范围",
          m: "求出使 $y_1 < y_2$ 成立的全部 $m$ 的范围。"
        }
      ],
      idea: "直接把两点坐标代入二次函数解析式得到 $y_1$ 与 $y_2$，利用 $y_1 < y_2$ 消去 $n$ 和 $m^2$，一步化为一元一次不等式求解；也可用“开口向上离对称轴 $x = 1$ 越近函数值越小”直接检验。",
      steps: [
        {
          title: "代入两点坐标表示 $y_1$ 和 $y_2$",
          work: [
            "将 $x_1 = m - 1$ 代入 $y = (x - 1)^2 + n$，得 $y_1 = [(m - 1) - 1]^2 + n = (m - 2)^2 + n$。",
            "将 $x_2 = m$ 代入 $y = (x - 1)^2 + n$，得 $y_2 = (m - 1)^2 + n$。"
          ],
          why: "两点都在抛物线上，代入即可把 $y_1, y_2$ 写成关于 $m$ 的代数式。"
        },
        {
          title: "列不等式并化简求解 $m$",
          work: [
            "由 $y_1 < y_2$ 得 $(m - 2)^2 + n < (m - 1)^2 + n$。",
            "两边同时减去 $n$，得 $(m - 2)^2 < (m - 1)^2$。",
            "展开得 $m^2 - 4m + 4 < m^2 - 2m + 1$。",
            "移项合并得 $3 < 2m$，解得 $m > \\frac{3}{2}$，故选 B。"
          ],
          why: "二次项 $m^2$ 与参数 $n$ 恰好在两边完全抵消，直接得到一元一次不等式，既快又不容易漏解。"
        }
      ],
      crux: 2,
      end: [2, "故选 B"],
      options: [
        { key: "A", correct: false, reason: "仅考虑两点都在对称轴右侧（$m - 1 > 1$ 即 $m > 2$）时成立，漏掉了点 $A$ 在对称轴左侧、点 $B$ 在对称轴右侧但 $A$ 离对称轴更近的情形（$\\frac{3}{2} < m \\le 2$）。" },
        { key: "B", correct: true, reason: "由 $(m - 2)^2 < (m - 1)^2$ 等价解得 $m > \\frac{3}{2}$，覆盖了两点同在对称轴右侧以及分居两侧但 $A$ 更近对称轴的全部情形。" },
        { key: "C", correct: false, reason: "当 $m < 1$ 时两点都在对称轴左侧且 $x_1 < x_2 < 1$，开口向上在对称轴左侧递减，此时反而是 $y_1 > y_2$。" },
        { key: "D", correct: false, reason: "把两点分居对称轴两侧当作唯一条件，漏掉了两点同在对称轴右侧（$m \\ge 2$）同样满足 $y_1 < y_2$ 的情况。" }
      ],
      pitfalls: [
        "只分“同在对称轴右侧”一种情况得出 $m > 2$ 而误选 A，忘记两点分居对称轴两侧时只要点 $A$ 离 $x = 1$ 更近仍有 $y_1 < y_2$。",
        "用对称轴距离法时，应比较 $|(m - 1) - 1| < |m - 1|$ 即 $|m - 2| < |m - 1|$，等价于中点 $\\frac{(m - 1) + m}{2} > 1$，也能一步得到 $m > \\frac{3}{2}$。"
      ],
      summary: "二次函数上两点比较纵坐标大小，开口向上时用 $(x_1 - h)^2 < (x_2 - h)^2$ 或“中点在对称轴哪一侧”最省心，无需繁琐分类讨论。"
    },

    "4": {
      answer: "C",
      knowledge: [
        {
          name: "三角形中位线定理",
          content: "连接三角形两边中点的线段叫做三角形的中位线，它平行于第三边并且等于第三边的一半。题中出现两个中点 $D$（$AC$ 中点）和 $F$（$CE$ 中点）时，立即连结 $AE$，就得到 $DF$ 是 $\\triangle ACE$ 的中位线：$DF \\parallel AE$ 且 $DF = \\frac{1}{2}AE$。"
        },
        {
          name: "直角三角形斜边中线性质与等面积法",
          content: "直角三角形斜边上的中线等于斜边的一半（$BD = \\frac{1}{2}AC$），并且中线把三角形分成面积相等的两部分（$S_{\\triangle ABD} = \\frac{1}{2}S_{\\triangle ABC}$）。已知三角形面积和底边长时，用面积公式 $S = \\frac{1}{2}\\times\\text{底}\\times\\text{高}$ 可直接反求高。"
        }
      ],
      keys: [
        {
          q: "$\\angle B = 90^\\circ$，$AB = 3$，$BC = 4$",
          m: "由勾股定理得斜边 $AC = 5$，且 $S_{\\triangle ABC} = \\frac{1}{2} \\times 3 \\times 4 = 6$。",
          at: [[1, "$AC = \\sqrt{3^2 + 4^2} = 5$"]]
        },
        {
          q: "$D$ 为 $AC$ 的中点",
          m: "一是斜边中线 $BD = \\frac{1}{2}AC = \\frac{5}{2}$ 且 $S_{\\triangle ABD} = \\frac{1}{2}S_{\\triangle ABC} = 3$；二是与中点 $F$ 配对构成中位线。",
          at: [[1, "$BD = \\frac{1}{2}AC = \\frac{5}{2}$"], [2, "$DF$ 是 $\\triangle ACE$ 的中位线"]]
        },
        {
          q: "$F$ 为 $CE$ 的中点",
          m: "结合 $D$ 为 $AC$ 中点，连结 $AE$ 得 $DF \\parallel AE$ 且 $DF = \\frac{1}{2}AE$。",
          at: [[2, "连结 $AE$"]]
        },
        {
          q: "$DE \\perp DF$",
          m: "结合 $DF \\parallel AE$，把垂直条件转移为 $AE \\perp BD$，从而 $AE$ 就是 $\\triangle ABD$ 边 $BD$ 上的高。",
          at: [[2, "$AE \\perp BD$"]]
        },
        {
          goal: true,
          q: "$DF$ 的长度",
          m: "先求 $AE$，再取一半得 $DF = \\frac{1}{2}AE$。"
        }
      ],
      idea: "看到 $D$ 是 $AC$ 中点、$F$ 是 $CE$ 中点，立即连结 $AE$ 构造 $\\triangle ACE$ 的中位线 $DF$，于是 $DF \\parallel AE$ 且 $DF = \\frac{1}{2}AE$；由 $DE \\perp DF$ 立刻推出 $AE \\perp BD$，最后在 $\\triangle ABD$ 中用等面积法求出高 $AE$ 即可得 $DF$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 340 230" width="340" height="230" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/><polygon points="48.0,24.0 48.0,198.0 164.0,111.0" fill="#eff6ff" stroke="none"/><polygon points="48.0,24.0 48.0,198.0 280.0,198.0" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/><line x1="48.0" y1="198.0" x2="164.0" y2="111.0" stroke="#1f2937" stroke-width="1.6"/><line x1="280.0" y1="198.0" x2="131.5" y2="135.4" stroke="#1f2937" stroke-width="1.6"/><line x1="164.0" y1="111.0" x2="205.8" y2="166.7" stroke="#2563eb" stroke-width="2.2"/><line x1="48.0" y1="24.0" x2="131.5" y2="135.4" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="6,4"/><path d="M 48.0 188.0 L 58.0 188.0 L 58.0 198.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><path d="M 156.8 116.4 L 162.2 123.6 L 169.4 118.2" fill="none" stroke="#2563eb" stroke-width="1.4"/><path d="M 126.1 128.2 L 133.3 122.8 L 138.7 130.0" fill="none" stroke="#e11d48" stroke-width="1.4"/><path d="M 108.7 63.9 L 103.3 71.1 M 224.7 150.9 L 219.3 158.1" fill="none" stroke="#059669" stroke-width="1.5"/><path d="M 169.0 146.3 L 165.5 154.6 M 171.8 147.5 L 168.3 155.7 M 243.2 177.6 L 239.7 185.9 M 246.0 178.8 L 242.5 187.1" fill="none" stroke="#059669" stroke-width="1.5"/><text x="33.0" y="28.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">A</text><text x="32.0" y="212.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">B</text><text x="287.0" y="212.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">C</text><text x="170.0" y="105.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">D</text><text x="129.5" y="152.4" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">E</text><text x="197.8" y="183.7" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">F</text><text x="32.0" y="116.0" font-family="Times New Roman,serif" font-size="14" fill="#374151">3</text><text x="160.0" y="216.0" font-family="Times New Roman,serif" font-size="14" fill="#374151">4</text></svg>',
          caption: "连结 $AE$ 构造 $\\triangle ACE$ 的中位线 $DF$，将 $DE \\perp DF$ 转化为 $AE \\perp BD$，再对蓝色区域 $\\triangle ABD$ 用等面积法求 $AE$",
          legend: [
            { color: "#e11d48", style: "dash", label: "辅助线 $AE$（$AE \\perp BD$）" },
            { color: "#2563eb", style: "solid", label: "中位线 $DF$（$DF = \\frac{1}{2}AE$）" }
          ]
        }
      ],
      steps: [
        {
          title: "求斜边 $AC$、斜边中线 $BD$ 及 $\\triangle ABD$ 的面积",
          work: [
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle B = 90^\\circ$，$AB = 3$，$BC = 4$，由勾股定理得 $AC = \\sqrt{3^2 + 4^2} = 5$。",
            "因为 $D$ 是斜边 $AC$ 的中点，由直角三角形斜边中线性质得 $BD = \\frac{1}{2}AC = \\frac{5}{2}$。",
            "同时 $S_{\\triangle ABC} = \\frac{1}{2} \\times AB \\times BC = \\frac{1}{2} \\times 3 \\times 4 = 6$，中线 $BD$ 平分面积，故 $S_{\\triangle ABD} = \\frac{1}{2}S_{\\triangle ABC} = 3$。"
          ],
          why: "先算出底边 $BD$ 和 $\\triangle ABD$ 的面积，为后面一步求高 $AE$ 做好准备。"
        },
        {
          title: "连结 $AE$ 构造中位线并转移垂直关系",
          work: [
            "连结 $AE$。在 $\\triangle ACE$ 中，$D$ 是 $AC$ 中点，$F$ 是 $CE$ 中点，故 $DF$ 是 $\\triangle ACE$ 的中位线。",
            "因此 $DF \\parallel AE$，且 $DF = \\frac{1}{2}AE$。",
            "又已知 $DE \\perp DF$，且点 $E$ 在线段 $BD$ 上，由平行线性质得 $AE \\perp DE$，即 $AE \\perp BD$。"
          ],
          why: "题中有两个明确的中点 $D$ 和 $F$，且它们的对应线段 $AC$、$CE$ 共顶点 $C$，这是构造中位线 $DF \\parallel AE$ 的最强信号。"
        },
        {
          title: "在 $\\triangle ABD$ 中用等面积法求 $AE$ 与 $DF$",
          work: [
            "因为 $AE \\perp BD$，所以 $AE$ 是 $\\triangle ABD$ 的边 $BD$ 上的高。",
            "由 $S_{\\triangle ABD} = \\frac{1}{2} \\cdot BD \\cdot AE$，代入得 $3 = \\frac{1}{2} \\times \\frac{5}{2} \\times AE = \\frac{5}{4}AE$。",
            "解得 $AE = \\frac{12}{5}$。",
            "从而 $DF = \\frac{1}{2}AE = \\frac{1}{2} \\times \\frac{12}{5} = \\frac{6}{5}$，故选 C。"
          ],
          why: "已知 $\\triangle ABD$ 面积和底边 $BD$，直接用等面积法即可一步算出 $AE$，连三角函数都不需要（用 $DA = DB \\implies \\sin\\angle ABD = \\sin\\angle BAC = \\frac{4}{5}$ 同样可得 $AE = 3 \\times \\frac{4}{5} = \\frac{12}{5}$）。"
        }
      ],
      crux: 2,
      end: [3, "故选 C"],
      options: [
        { key: "A", correct: false, reason: "若误认为 $E$ 是 $BD$ 中点或套错边长比例容易凑出 $1$，实际 $BE = \\sqrt{3^2 - (\\frac{12}{5})^2} = \\frac{9}{5} \\ne \\frac{5}{4}$。" },
        { key: "B", correct: false, reason: "把斜边当成 $4$ 或误算 $\\triangle ABD$ 面积会偏离正确比值，实际 $DF = \\frac{6}{5}$。" },
        { key: "C", correct: true, reason: "由中位线得 $DF = \\frac{1}{2}AE$ 且 $AE \\perp BD$，由等面积法得 $AE = \\frac{12}{5}$，故 $DF = \\frac{6}{5}$。" },
        { key: "D", correct: false, reason: "若把 $\\sin\\angle ABD$ 误算成或把 $AB$ 与 $BC$ 颠倒为 $BC \\cdot \\frac{4}{5} \\div 2$，会误得 $\\frac{8}{5}$。" }
      ],
      pitfalls: [
        "看到两个中点 $D, F$ 没联想到连结 $AE$ 构中位线，而是直接去设坐标或找 $\\triangle DEF$ 的边，计算会变得非常繁琐。",
        "算出 $AE = \\frac{12}{5}$ 后忘记最后乘以 $\\frac{1}{2}$。"
      ],
      summary: "几何题中只要出现“共顶点的两边中点”，立刻连结第三边构造中位线，往往能瞬间把分散的垂直、长度条件转移到同一个已知三角形中。"
    },

    "5": {
      answer: "D",
      knowledge: [
        {
          name: "三阶幻方的中心数与幻和性质",
          content: "在任意 $3 \\times 3$ 幻方中，设中心格的数为 $m$、每行每列每条对角线的和（幻和）为 $S$，则恒有 $S = 3m$，且关于中心对称的任意两个格子的数之和都等于 $2m$。"
        },
        {
          name: "三阶幻方的角格平均数性质",
          content: "任意一个角格上的数，等于与它相对的角格相邻的两个边中格数字之和的一半。例如右下角格 $47$，与它相对的是左上角格，左上角格相邻的两个边中格是上中格 $15$ 和左中格 $x$，故必有 $47 = \\frac{15 + x}{2}$。"
        }
      ],
      keys: [
        {
          q: "每行、每列、两对角线上的数字之和都相等",
          m: "可设幻和为 $S$、中心数为 $m$，先证 $S = 3m$，再通过含同一未知角格的两条线消元求 $x$。",
          at: [[1, "设幻和为 $S$"], [2, "上行之和与左列之和相加"]]
        },
        {
          q: "上中格 $15$、左中格 $x$、右中格 $23$、右下角格 $47$",
          src: "题图",
          m: "利用右下角格 $47$ 与上中格 $15$、左中格 $x$ 的结构关系，或直接用 $23$ 和 $47$ 确定中心数 $m = 51$。",
          at: [[2, "$15 + x = 2 \\times 47 = 94$"]]
        },
        {
          goal: true,
          q: "$x$ 的值",
          m: "解出左中格的数字 $x$。"
        }
      ],
      idea: "先给出三阶幻方“$S = 3m$”以及“角格的两倍等于对角相邻两边中格之和”的完整代数推导，一步列出 $x + 15 = 2 \\times 47$ 算出 $x = 79$；再用 $23$ 求出中心数 $m = 51$ 并还原整张九宫格验算。",
      figures: [
        {
          svg: '<svg viewBox="0 0 268 174" width="268" height="174" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/><rect x="20" y="14" width="76" height="42" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><text x="58.0" y="41.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="400" fill="#6b7280">55</text><rect x="96" y="14" width="76" height="42" fill="#eff6ff" stroke="#1f2937" stroke-width="1.5"/><text x="134.0" y="41.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="700" fill="#2563eb">15</text><rect x="172" y="14" width="76" height="42" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><text x="210.0" y="41.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="400" fill="#6b7280">83</text><rect x="20" y="56" width="76" height="42" fill="#eff6ff" stroke="#1f2937" stroke-width="1.5"/><text x="58.0" y="83.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="700" fill="#2563eb">x=79</text><rect x="96" y="56" width="76" height="42" fill="#f0fdf4" stroke="#1f2937" stroke-width="1.5"/><text x="134.0" y="83.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="700" fill="#059669">51</text><rect x="172" y="56" width="76" height="42" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><text x="210.0" y="83.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="700" fill="#6b7280">23</text><rect x="20" y="98" width="76" height="42" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><text x="58.0" y="125.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="400" fill="#6b7280">19</text><rect x="96" y="98" width="76" height="42" fill="#ffffff" stroke="#1f2937" stroke-width="1.5"/><text x="134.0" y="125.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="400" fill="#6b7280">87</text><rect x="172" y="98" width="76" height="42" fill="#fff1f2" stroke="#1f2937" stroke-width="1.5"/><text x="210.0" y="125.0" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" font-weight="700" fill="#e11d48">47</text><text x="134" y="160" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#374151">幻和 S = 153，中心 m = 51，且 x + 15 = 2 × 47</text></svg>',
          caption: "完整还原后的三阶幻方：每行、每列、两条对角线之和均为 $153$",
          legend: [
            { color: "#e11d48", style: "solid", label: "角格 $47$" },
            { color: "#2563eb", style: "solid", label: "对角相邻两边中格 $15$ 与 $x = 79$" },
            { color: "#059669", style: "solid", label: "中心格 $m = 51$" }
          ]
        }
      ],
      steps: [
        {
          title: "证明三阶幻方核心结论 $S = 3m$",
          work: [
            "设幻和为 $S$，中心格为 $m$，其余空格依次设为：左上角 $a$、右上角 $b$、左下角 $c$、下中格 $d$。",
            "把经过中心格的四条线（中行、中列、两条对角线）全部相加，总和为 $4S$。",
            "另一方面，这四条线覆盖了九宫格全部 $9$ 个数各一次，外加中心格 $m$ 多算了 $3$ 次；而全部 $9$ 个数之和等于三行之和 $3S$。",
            "因此 $4S = 3S + 3m$，化简得 $S = 3m$。"
          ],
          why: "三阶幻方的几乎所有性质都从 $S = 3m$ 出发，花两行证出来就能彻底告别死记硬背。"
        },
        {
          title: "推导角格关系并求出 $x$",
          work: [
            "将上行之和与左列之和相加：$(a + 15 + b) + (a + x + c) = 2S$，即 $2a + (b + c) + 15 + x = 2S$。",
            "由主对角线得 $a + m + 47 = S \\implies a = S - m - 47 = 2m - 47$；",
            "由副对角线得 $b + m + c = S \\implies b + c = S - m = 2m$。",
            "代入上式：$2(2m - 47) + 2m + 15 + x = 6m$，两边 $6m$ 恰好消去！",
            "整理得 $15 + x = 2 \\times 47 = 94$，解得 $x = 94 - 15 = 79$，故选 D。"
          ],
          why: "上行与左列都经过左上角 $a$，相加后产生的 $a$ 和 $b + c$ 刚好能用两条对角线全部消成 $m$，使 $m$ 自动抵消。"
        },
        {
          title: "利用 $23$ 还原整张幻方并检验",
          work: [
            "由中行 $x + m + 23 = 3m$ 得 $2m = x + 23 = 79 + 23 = 102$，故中心数 $m = 51$，幻和 $S = 153$。",
            "依次解出 $a = 55$，$b = 83$，$c = 19$，$d = 87$，检验各行、各列、两对角线之和均为 $153$，完全符合题意。"
          ],
          why: "完整还原九宫格能确认题中所有已知数相容无矛盾，检验 $x = 79$ 万无一失。"
        }
      ],
      crux: 2,
      end: [2, "故选 D"],
      options: [
        { key: "A", correct: false, reason: "把公式误算成 $47 - 15 - 23 = 9$ 或误用等差关系会错选 A。" },
        { key: "B", correct: false, reason: "若把 $x + 15 = 2 \\times 47$ 错记为 $x = 47 - 15 + 7$ 或算出 $2m$ 时漏除容易凑到 $39$。" },
        { key: "C", correct: false, reason: "$55$ 是左上角格 $a$ 的值（$2m - 47 = 102 - 47 = 55$），不是左中格 $x$ 的值，极易看错位置。" },
        { key: "D", correct: true, reason: "由三阶幻方角格性质 $x + 15 = 2 \\times 47 = 94$，解得 $x = 79$，且可完整还原出幻和为 $153$ 的合法整数幻方。" }
      ],
      pitfalls: [
        "把左上角格 $a = 55$ 当成所求的 $x$ 而误选 C，做题时务必核对字母所在的格子位置。",
        "直接死记角格公式时容易弄混“角格”与“边中格”谁在两倍那一边；记住“角格在中间，等于对角相邻两边中格的平均数”，或用 $S = 3m$ 现场推两步最稳妥。"
      ],
      summary: "三阶幻方牢记两条黄金关系：$S = 3m$（幻和等于中心数的 $3$ 倍）以及任意角格等于其对角相邻两个边中格的平均数。"
    },

    "6": {
      answer: "B",
      knowledge: [
        {
          name: "整体建模与整除判断",
          content: "当题目未给出两种物品各自的数量、只问总量“可能为”哪一个选项时，设数量为非负整数 $x, y$ 并把所求总量写成 $k(x + y)$ 的形式，利用整除特征（如 $9$ 的倍数：各位数字之和能被 $9$ 整除）即可唯一锁定选项。"
        }
      ],
      keys: [
        {
          q: "甲机器人需要 $A$ 零件 $5$ 个，$B$ 零件 $4$ 个",
          m: "每台甲机器人共用 $5 + 4 = 9$ 个零件。",
          at: [[1, "$a = 5x + 6y$"], [2, "$5 + 4 = 9$"]]
        },
        {
          q: "乙机器人需要 $A$ 零件 $6$ 个，$B$ 零件 $3$ 个",
          m: "每台乙机器人共用 $6 + 3 = 9$ 个零件。",
          at: [[1, "$b = 4x + 3y$"], [2, "$6 + 3 = 9$"]]
        },
        {
          q: "共使用 $A$ 零件 $a$ 个，$B$ 零件 $b$ 个",
          m: "总零件数 $a + b$ 必是 $9$ 的整数倍。",
          at: [[2, "$a + b$ 一定是 $9$ 的非负整数倍"]]
        },
        {
          goal: true,
          q: "$a + b$ 的值可能为",
          m: "在四个选项中找出能被 $9$ 整除的数。"
        }
      ],
      idea: "设甲、乙两款机器人的数量分别为非负整数 $x, y$，用 $x, y$ 表示出 $a$ 和 $b$ 后相加，发现 $a + b = 9(x + y)$ 必为 $9$ 的倍数，再用各位数字和判断四个选项即可秒定答案。",
      steps: [
        {
          title: "设元并列出 $a, b$ 的表达式",
          work: [
            "设生产甲机器人 $x$ 台、乙机器人 $y$ 台（$x, y$ 为非负整数）。",
            "按 $A$ 零件和 $B$ 零件分别计数，得 $a = 5x + 6y$，$b = 4x + 3y$。"
          ],
          why: "将文字信息直接翻译成关于台数 $x, y$ 的代数式。"
        },
        {
          title: "整体求和并利用 $9$ 的倍数特征筛选",
          work: [
            "两式相加：$a + b = (5x + 6y) + (4x + 3y) = (5 + 4)x + (6 + 3)y = 9(x + y)$（因为每台甲、乙机器人各自总零件数恰好都是 $5 + 4 = 9$ 和 $6 + 3 = 9$）。",
            "因为 $x, y$ 均为非负整数，所以 $a + b$ 一定是 $9$ 的非负整数倍。",
            "检查四个选项的各位数字和：$3 + 5 + 9 = 17$，$3 + 6 + 0 = 9$，$3 + 6 + 1 = 10$，$3 + 6 + 2 = 11$。",
            "只有 $360 = 9 \\times 40$ 是 $9$ 的倍数（例如取 $x = 20, y = 20$ 即可实现），故选 B。"
          ],
          why: "无需分别求出 $x$ 和 $y$，整体相加后系数恰好都变成 $9$，直接利用 $9$ 的整除特征判断即可。"
        }
      ],
      crux: 2,
      end: [2, "故选 B"],
      options: [
        { key: "A", correct: false, reason: "$359 = 9 \\times 39 + 8$，各位数字之和为 $17$，不是 $9$ 的倍数，不可能实现。" },
        { key: "B", correct: true, reason: "$360 = 9 \\times 40$，是 $9$ 的倍数，只要甲乙共生产 $40$ 台（如各 $20$ 台）即可使 $a + b = 360$。" },
        { key: "C", correct: false, reason: "$361 = 9 \\times 40 + 1$，各位数字之和为 $10$，不是 $9$ 的倍数，不可能实现。" },
        { key: "D", correct: false, reason: "$362 = 9 \\times 40 + 2$，各位数字之和为 $11$，不是 $9$ 的倍数，不可能实现。" }
      ],
      pitfalls: [
        "误以为缺少条件去分别求 $a$ 和 $b$，其实 $a + b$ 只需要看总零件数，每台甲、乙都恰好用 $9$ 个零件。"
      ],
      summary: "遇到条件数少于未知数且问“可能为”的应用题，先把目标式整体合并，往往会出现公因数，用整除性质即可快速锁定唯一选项。"
    },

    "7": {
      answer: "$\\frac{3}{2}$",
      knowledge: [
        {
          name: "扇形面积的弧长公式",
          content: "已知扇形的弧长为 $l$、半径为 $r$ 时，扇形面积公式为 $S = \\frac{1}{2}lr$（类比三角形面积 $\\frac{1}{2}\\times\\text{底}\\times\\text{高}$ 记忆，其中弧长 $l$ 相当于底、半径 $r$ 相当于高）。"
        }
      ],
      keys: [
        {
          q: "弧长为 $3$，半径为 $1$",
          m: "直接给出 $l = 3$，$r = 1$，代入 $S = \\frac{1}{2}lr$ 即可（且 $l = 3 < 2\\pi r \\approx 6.28$，扇形合法存在）。",
          at: [[1, "弧长 $l = 3$，半径 $r = 1$"]]
        },
        {
          goal: true,
          q: "扇形面积",
          m: "代入公式计算结果。"
        }
      ],
      idea: "题目直接给出弧长 $l = 3$ 和半径 $r = 1$，选用弧长版扇形面积公式 $S = \\frac{1}{2}lr$ 一步代入即可。",
      steps: [
        {
          title: "代入扇形面积公式计算",
          work: [
            "由题意得扇形弧长 $l = 3$，半径 $r = 1$（验证 $3 < 2\\pi \\times 1$，满足弧长小于圆周长）。",
            "由扇形面积公式 $S = \\frac{1}{2}lr$，得 $S = \\frac{1}{2} \\times 3 \\times 1 = \\frac{3}{2}$。"
          ],
          why: "已知弧长和半径时直接用 $S = \\frac{1}{2}lr$，无需先求圆心角度数再代入 $\\frac{n\\pi r^2}{360}$。"
        }
      ],
      end: [1, "$S = \\frac{1}{2} \\times 3 \\times 1 = \\frac{3}{2}$"],
      pitfalls: [
        "忘记系数 $\\frac{1}{2}$ 而误填 $3$，或误把弧长 $3$ 当作圆心角弧度去多乘一个 $\\pi$。"
      ],
      summary: "已知扇形弧长 $l$ 和半径 $r$ 求面积，直接套用 $S = \\frac{1}{2}lr$ 最简洁准确。"
    },

    "8": {
      answer: "4；4",
      knowledge: [
        {
          name: "中位数的定义与频数表定位",
          content: "将 $n$ 个数据从小到大排列：当 $n$ 为偶数时，中位数是第 $\\frac{n}{2}$ 个与第 $\\frac{n}{2} + 1$ 个数据的平均数。在频数分布表中，只需把人数从左向右累加，就能快速判断这两个位置落在哪一栏。"
        },
        {
          name: "众数的定义",
          content: "一组数据中出现次数（人数）最多的那个数据值叫做众数。注意众数是“数据值（时长）”，而不是“出现次数（人数）”。"
        }
      ],
      keys: [
        {
          q: "$40$ 位同学",
          m: "总人数 $n = 40$ 为偶数，中位数是按从小到大排序后第 $20$ 个和第 $21$ 个数据的平均数。",
          at: [[1, "第 $20$ 个和第 $21$ 个数据的平均数"]]
        },
        {
          q: "时长 $3, 4, 5, 6$ 对应人数 $9, 15, 12, 4$",
          src: "统计表",
          m: "累加人数得 $9, 24, 36, 40$，定位第 $20, 21$ 个数据均为 $4$；最大人数 $15$ 对应时长 $4$。",
          at: [[1, "$9 + 15 = 24$"], [2, "人数最多的是 $15$ 人"]]
        },
        {
          goal: true,
          q: "中位数是 ______，众数是 ______",
          m: "分别求出中位数和众数并按顺序填写。"
        }
      ],
      idea: "先对频数表从左到右做累计人数，定位 $40$ 人中第 $20$、$21$ 位同学对应的时长算出中位数；再找出人数最多的一列所对应的时长作为众数。",
      steps: [
        {
          title: "累加频数求中位数",
          work: [
            "核对总人数：$9 + 15 + 12 + 4 = 40$（人），为偶数，故中位数是按时长从小到大排列后第 $20$ 个和第 $21$ 个数据的平均数。",
            "累计频数：时长为 $3$ 的占第 $1$～$9$ 位；时长为 $4$ 的累计到 $9 + 15 = 24$，占第 $10$～$24$ 位。",
            "因此第 $20$ 个和第 $21$ 个数据均为 $4$，中位数为 $\\frac{4 + 4}{2} = 4$。"
          ],
          why: "表中的时长 $3, 4, 5, 6$ 已经按从小到大排好序，直接做累计人数即可确定第 $20$ 和第 $21$ 个数的位置。"
        },
        {
          title: "找最大频数求众数",
          work: [
            "比较各时长对应人数：$9, 15, 12, 4$ 中人数最多的是 $15$ 人，其对应的时长为 $4$。",
            "因此这 $40$ 位同学时长的众数是 $4$。综上，依次填 $4$；$4$。"
          ],
          why: "众数看的是“哪一个数据出现次数最多”，切记答案写的是时长 $4$，不是人数 $15$。"
        }
      ],
      crux: 1,
      end: [2, "依次填 $4$；$4$"],
      pitfalls: [
        "把众数错填成最大人数 $15$，忘记众数是数据本身（时长 $4$）而不是频数。",
        "忽视各时长人数不同，误对四个数 $3, 4, 5, 6$ 直接取平均得出 $4.5$ 作为中位数。"
      ],
      summary: "频数表求中位数先算累计频数找中间位次，求众数先找最大频数再对应回数据值。"
    },

    "9": {
      answer: "18",
      knowledge: [
        {
          name: "对称方程组与韦达定理逆用",
          content: "若两数 $x, y$ 满足 $x + y = p$ 且 $xy = q$，则 $x, y$ 必是一元二次方程 $t^2 - pt + q = 0$ 的两个根 $t_1, t_2$，且方程组的两组解恰好互换位置：$(t_1, t_2)$ 与 $(t_2, t_1)$。"
        }
      ],
      keys: [
        {
          q: "$\\begin{cases} x + y = 7 \\\\ xy = 9 \\end{cases}$",
          m: "方程组关于 $x, y$ 完全对称，两组解必满足 $a_1 = b_2$、$a_2 = b_1$，且 $a_1, a_2$ 是 $t^2 - 7t + 9 = 0$ 的两根。",
          at: [[1, "$t^2 - 7t + 9 = 0$"], [2, "$t_1 t_2 = 9$"]]
        },
        {
          q: "$\\begin{cases} x_1 = a_1 \\\\ y_1 = b_1 \\end{cases}$，$\\begin{cases} x_2 = a_2 \\\\ y_2 = b_2 \\end{cases}$",
          m: "两组解互为对称交换，故 $a_1 a_2 = t_1 t_2$ 且 $b_1 b_2 = t_2 t_1$。",
          at: [[1, "$a_1 = t_1, b_1 = t_2$"]]
        },
        {
          goal: true,
          q: "$a_1 a_2 + b_1 b_2 =$",
          m: "无需解出带根号的 $t_1, t_2$，直接用两根之积求值。"
        }
      ],
      idea: "把 $x, y$ 看作一元二次方程 $t^2 - 7t + 9 = 0$ 的两个根 $t_1, t_2$，利用方程组的对称性确定两组解恰为 $(t_1, t_2)$ 和 $(t_2, t_1)$，从而 $a_1 a_2$ 和 $b_1 b_2$ 都等于两根之积 $9$。",
      steps: [
        {
          title: "构造一元二次方程并利用解的对称性",
          work: [
            "由 $x + y = 7$、$xy = 9$ 可知，$x, y$ 是一元二次方程 $t^2 - 7t + 9 = 0$ 的两个根。",
            "判别式 $\\Delta = (-7)^2 - 4 \\times 1 \\times 9 = 49 - 36 = 13 > 0$，方程有两个不相等的实数根，记为 $t_1, t_2$。",
            "因为原方程组把 $x$ 和 $y$ 互换后不变，所以它的两组解必为 $(t_1, t_2)$ 与 $(t_2, t_1)$，不妨设 $a_1 = t_1, b_1 = t_2$，则 $a_2 = t_2, b_2 = t_1$。"
          ],
          why: "利用对称性把 $(a_1, b_1)$ 和 $(a_2, b_2)$ 直接对应到同一方程的两个根，省去了套求根公式处理 $\\sqrt{13}$ 的麻烦。"
        },
        {
          title: "用韦达定理求 $a_1 a_2 + b_1 b_2$",
          work: [
            "由根与系数的关系得 $t_1 t_2 = 9$。",
            "因此 $a_1 a_2 = t_1 t_2 = 9$，$b_1 b_2 = t_2 t_1 = 9$。",
            "故 $a_1 a_2 + b_1 b_2 = 9 + 9 = 18$。"
          ],
          why: "两项恰好都等于 $t_1 t_2 = 9$，相加直接得 $18$。"
        }
      ],
      crux: 1,
      end: [2, "$a_1 a_2 + b_1 b_2 = 9 + 9 = 18$"],
      pitfalls: [
        "硬套求根公式算出 $t = \\frac{7 \\pm \\sqrt{13}}{2}$ 再逐项相乘，虽然也能做对，但极易算错符号或漏掉另一组解。",
        "忘记验证判别式 $\\Delta = 13 > 0$（确保确实存在两组不同实数解）。"
      ],
      summary: "遇到关于 $x, y$ 对称的和积方程组，立即构造二次方程 $t^2 - (x+y)t + xy = 0$，结合两解互换性质与韦达定理即可整体求值。"
    },

    "10": {
      answer: "121",
      knowledge: [
        {
          name: "不定方程非负整数解计数（隔板法）",
          content: "方程 $a + b + c = n$（$a, b, c$ 为非负整数）的解的组数为 $\\mathrm{C}_{n + 2}^{2} = \\frac{(n + 2)(n + 1)}{2}$。推导思路：令 $a' = a + 1, b' = b + 1, c' = c + 1$，转化为正整数方程 $a' + b' + c' = n + 3$，在 $n + 3$ 个球中间的 $n + 2$ 个空隙里插 $2$ 块隔板。"
        },
        {
          name: "按高位分类计数并补齐位数",
          content: "统计不超过 $2026$ 的正整数时，可全部补足为四位数 $\\overline{wxyz}$（允许首位为 $0$，如 $19$ 记作 $0019$），再按千位 $w = 0, 1, 2$ 分三类不重不漏地计数，并剔除单个数字达到 $10$ 的非法情况。"
        }
      ],
      keys: [
        {
          q: "所有数位上的数码之和为 $10$",
          m: "每个数位上的数字只能取 $0$～$9$ 且总和为 $10$；补成四位 $\\overline{wxyz}$ 后转化为 $w + x + y + z = 10$。",
          at: [[1, "$w + x + y + z = 10$"]]
        },
        {
          q: "$2026$ 是第 ______ 个整十数",
          m: "因为 $2 + 0 + 2 + 6 = 10$，$2026$ 本身是整十数；所求名次等于不超过 $2026$ 的整十数总个数。",
          at: [[1, "千位 $w$ 只可能为 $0, 1, 2$"], [4, "不超过 $2026$ 且千位为 $2$ 的数"]]
        },
        {
          goal: true,
          q: "第 ______ 个整十数",
          m: "计算 $1$ 到 $2026$ 中所有数码和为 $10$ 的整数个数。"
        }
      ],
      idea: "把不超过 $2026$ 的数统一看作四位码 $\\overline{wxyz}$，按千位 $w = 0, 1, 2$ 分三类统计：$w = 0$ 时用隔板法算出非负整数解再减去含 $10$ 的 $3$ 组；$w = 1$ 时非负整数解全部合法无需减；$w = 2$ 时直接枚举，最后三类相加。",
      steps: [
        {
          title: "按千位 $w$ 分类建模",
          work: [
            "先验证 $2 + 0 + 2 + 6 = 10$，故 $2026$ 本身是一个整十数；题目即求不超过 $2026$ 的整十数共有多少个。",
            "将任意不超过 $2026$ 的正整数补前导零写成四位数 $\\overline{wxyz}$，满足 $w + x + y + z = 10$ 且每个数码都在 $0$～$9$ 之间，其中千位 $w$ 只可能为 $0, 1, 2$。"
          ],
          why: "补前导零后，两位数（如 $0019$）与三位数（如 $0109$）统一归入千位 $w = 0$ 这一类，避免按位数拆太碎而数漏。"
        },
        {
          title: "计算千位 $w = 0$ 时的个数（即小于 $1000$ 的整十数）",
          work: [
            "此时 $x + y + z = 10$（$0 \\le x, y, z \\le 9$）。",
            "先不限制上限 $9$，非负整数解共有 $\\mathrm{C}_{10 + 2}^{2} = \\mathrm{C}_{12}^{2} = \\frac{12 \\times 11}{2} = 66$ 组。",
            "若某个数位超过 $9$，因为三数之和仅为 $10$，只能出现 $(10, 0, 0)$、$(0, 10, 0)$、$(0, 0, 10)$ 这 $3$ 种非法解。",
            "减去这 $3$ 组，得千位为 $0$ 的整十数共有 $66 - 3 = 63$ 个。"
          ],
          why: "先算无上限的非负整数解再扣掉唯一超界的 $3$ 组，比逐位枚举快得多且极不容易出错。"
        },
        {
          title: "计算千位 $w = 1$ 时的个数（$1000$～$1999$）",
          work: [
            "此时 $1 + x + y + z = 10$，即 $x + y + z = 9$（$0 \\le x, y, z \\le 9$）。",
            "因为三数之和为 $9$，任何一个非负整数解中各数码都不可能超过 $9$，全部合法！",
            "因此共有 $\\mathrm{C}_{9 + 2}^{2} = \\mathrm{C}_{11}^{2} = \\frac{11 \\times 10}{2} = 55$ 个。"
          ],
          why: "数码和降到 $9$ 后自动满足上限 $\\le 9$，无需再做减法。"
        },
        {
          title: "枚举千位 $w = 2$ 时的个数并求和",
          work: [
            "不超过 $2026$ 且千位为 $2$ 的数，百位只能是 $0$，十位只能是 $0, 1, 2$，个位由 $2 + 0 + y + z = 10$ 唯一确定：",
            "依次为 $2008$、$2017$、$2026$，共 $3$ 个。",
            "三类相加：$63 + 55 + 3 = 121$，故 $2026$ 是第 $121$ 个整十数。"
          ],
          why: "最后一段范围很小，直接列举既清晰又能顺手核对端点 $2026$ 包含在内。"
        }
      ],
      crux: 2,
      end: [4, "第 $121$ 个"],
      pitfalls: [
        "在 $w = 0$ 计算 $x + y + z = 10$ 时，容易忘记减去 $(10, 0, 0), (0, 10, 0), (0, 0, 10)$ 这 $3$ 组超界解而错填 $124$。",
        "容易忘记把两位数（$19, 28, \\dots, 91$ 共 $9$ 个）算进来；把所有小于 $1000$ 的数写成 $\\overline{0xyz}$ 正好自动包含了两位数（对应 $x = 0$）。"
      ],
      summary: "数位和计数问题先按最高位分类，再对低位用非负整数隔板法 $\\mathrm{C}_{n+k-1}^{k-1}$ 计数并剔除单个数字 $\\ge 10$ 的越界情形。"
    },

    "11": {
      answer: "10",
      knowledge: [
        {
          name: "倍长中线法",
          content: "在三角形中遇到中线长已知时，延长中线一倍（使 $DE = BD$）并连结 $AE, CE$，因为对角线互相平分，四边形 $ABCE$ 必为平行四边形，从而把分散的两边 $AB, BC$ 和中线 $BD$ 集中到同一个三角形 $\\triangle ABE$ 中（三边分别为 $AB, BC, 2BD$）。"
        },
        {
          name: "勾股定理逆定理与矩形性质",
          content: "若三角形三边满足 $a^2 + b^2 = c^2$，则最大边所对角为 $90^\\circ$；有一个角是直角的平行四边形是矩形，矩形的对角线相等。"
        }
      ],
      keys: [
        {
          q: "$\\triangle ABC$ 的中线 $BD$",
          m: "$D$ 为 $AC$ 中点，倍长 $BD$ 至 $E$ 使 $DE = BD$，立刻构造平行四边形 $ABCE$。",
          at: [[1, "延长 $BD$ 至点 $E$ 使 $DE = BD = 5$"]]
        },
        {
          q: "$AB = 6$，$BC = 8$，$BD = 5$",
          m: "倍长后 $BE = 2BD = 10$，$AE = BC = 8$，三边 $6, 8, 10$ 恰好构成直角三角形！",
          at: [[2, "$6^2 + 8^2 = 36 + 64 = 100 = 10^2$"]]
        },
        {
          goal: true,
          q: "$AC$ 的长度",
          m: "利用矩形对角线相等得 $AC = BE = 10$。"
        }
      ],
      idea: "延长中线 $BD$ 一倍至点 $E$，构造平行四边形 $ABCE$，把已知条件全部集中到 $\\triangle ABE$ 中；发现其三边恰好是勾股数 $6, 8, 10$，于是平行四边形 $ABCE$ 升级为矩形，对角线 $AC = BE = 10$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 290 205" width="290" height="205" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/><polygon points="50.0,35.0 50.0,170.0 230.0,170.0" fill="#eff6ff" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/><line x1="50.0" y1="170.0" x2="140.0" y2="102.5" stroke="#2563eb" stroke-width="1.8"/><line x1="140.0" y1="102.5" x2="230.0" y2="35.0" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5,3"/><line x1="50.0" y1="35.0" x2="230.0" y2="35.0" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="5,3"/><line x1="230.0" y1="170.0" x2="230.0" y2="35.0" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="5,3"/><path d="M 50.0 45.0 L 60.0 45.0 L 60.0 35.0" fill="none" stroke="#059669" stroke-width="1.5"/><text x="34.0" y="39.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">A</text><text x="34.0" y="184.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">B</text><text x="236.0" y="184.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">C</text><text x="236.0" y="39.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#e11d48">E</text><text x="136.0" y="92.5" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">D</text><text x="34.0" y="107.5" font-family="Times New Roman,serif" font-size="14" fill="#374151">6</text><text x="136.0" y="188.0" font-family="Times New Roman,serif" font-size="14" fill="#374151">8</text><text x="136.0" y="27.0" font-family="Times New Roman,serif" font-size="14" fill="#e11d48">8</text><text x="103.0" y="150.2" font-family="Times New Roman,serif" font-size="14" fill="#2563eb">5</text><text x="193.0" y="82.8" font-family="Times New Roman,serif" font-size="14" fill="#e11d48">5</text></svg>',
          caption: "倍长中线 $BD$ 至 $E$ 构造平行四边形 $ABCE$，由 $6^2 + 8^2 = 10^2$ 得矩形，故 $AC = BE = 10$",
          legend: [
            { color: "#2563eb", style: "solid", label: "原中线 $BD = 5$" },
            { color: "#e11d48", style: "dash", label: "倍长辅助线构造矩形 $ABCE$" }
          ]
        }
      ],
      steps: [
        {
          title: "倍长中线构造平行四边形",
          work: [
            "延长 $BD$ 至点 $E$ 使 $DE = BD = 5$，连结 $AE, CE$，则 $BE = 2BD = 10$。",
            "因为 $D$ 是 $AC$ 中点且 $D$ 是 $BE$ 中点，对角线互相平分，所以四边形 $ABCE$ 是平行四边形。",
            "由此可得 $AE = BC = 8$。"
          ],
          why: "中线把已知边 $AB, BC$ 隔开，倍长中线是最经典的辅助线，能直接把 $AB, BC, 2BD$ 凑进同一个 $\\triangle ABE$。"
        },
        {
          title: "用勾股定理逆定理判定矩形并求 $AC$",
          work: [
            "在 $\\triangle ABE$ 中，$AB = 6$，$AE = 8$，$BE = 10$。",
            "因为 $6^2 + 8^2 = 36 + 64 = 100 = 10^2$，即 $AB^2 + AE^2 = BE^2$，由勾股定理逆定理得 $\\angle BAE = 90^\\circ$。",
            "所以平行四边形 $ABCE$ 是矩形，矩形对角线相等，故 $AC = BE = 10$。"
          ],
          why: "也可以直接用中线长公式 $AB^2 + BC^2 = 2(BD^2 + AD^2)$ 验算：$36 + 64 = 2(25 + AD^2) \\implies AD = 5 \\implies AC = 10$，两种方法相互印证。"
        }
      ],
      crux: 2,
      end: [2, "$AC = BE = 10$"],
      pitfalls: [
        "误把题干当成已知 $\\angle B = 90^\\circ$ 直接套勾股定理算 $AC = 10$；虽然数值碰巧一样，但在逻辑上必须通过 $BD = 5$（而非凭空假设直角）证出 $\\angle ABC = 90^\\circ$。",
        "用中线长定理算完 $AD = 5$ 后忘记乘 $2$ 得出 $AC = 10$。"
      ],
      summary: "已知三角形两边及第三边上的中线长求第三边，既可用“倍长中线”构造平行四边形转化，也可用中线长公式 $AB^2 + BC^2 = 2(BD^2 + AD^2)$ 直接求解。"
    },

    "12": {
      answer: "$2 + 2\\sqrt{5 - 2\\sqrt{5}}$",
      knowledge: [
        {
          name: "旋转的全等性质",
          content: "图形绕定点旋转后与原图形全等：本题中 $\\triangle AEF \\cong \\triangle ABC$，故 $AF = AC$，$EF = BC = 1$，$AE = AB$，$\\angle AEF = \\angle ABC = 90^\\circ$，$\\angle AFE = \\angle ACB$。"
        },
        {
          name: "导角找等腰三角形与相似三角形",
          content: "在矩形与旋转组合图形中，优先设一个锐角为 $\\alpha$ 标出所有等于 $\\alpha$ 和 $90^\\circ - \\alpha$ 的角，常能立刻发现隐藏的等腰三角形与“共锐角直角三角形”相似关系，从而用单个未知数把整条对角线表达出来列方程。"
        }
      ],
      keys: [
        {
          q: "矩形 $ABCD$ 中，$BC = 1$",
          m: "$AD = BC = 1$，$AD \\parallel BC$，$\\angle ADC = 90^\\circ$，且矩形周长为 $2(AB + 1)$。",
          at: [[1, "$AD = BC = 1$"], [4, "在 $\\text{Rt}\\triangle ABC$ 中，$BC = 1$"]]
        },
        {
          q: "将 $\\triangle ABC$ 绕点 $A$ 旋转，使点 $C$ 落到 $AD$ 延长线上的点 $F$ 处，点 $B$ 对应点 $E$",
          m: "$\\triangle AEF \\cong \\triangle ABC$，故 $AF = AC$，$EF = 1$，$\\angle AEF = 90^\\circ$，$\\angle AFE = \\angle ACB$。",
          at: [[1, "$AF = AC$，$EF = BC = 1$"]]
        },
        {
          q: "$CG = 2DF$",
          m: "设 $DF = a$，则 $CG = 2a$，把所有线段都用 $a$ 表示后由 $AC = AF$ 列方程求 $a$。",
          at: [[2, "设 $DF = a$（$a > 0$）"]]
        },
        {
          goal: true,
          q: "矩形的周长",
          m: "求出 $a$ 后用勾股定理求 $AB$，再代入 $2(1 + AB)$。"
        }
      ],
      idea: "记 $DC$ 与 $EF$ 交于点 $M$，通过导角发现 $\\triangle AGF$ 和 $\\triangle CGM$ 都是等腰三角形（$AG = GF$，$CG = GM$）；再设 $DF = a$，利用 $\\triangle MDF \\sim \\triangle AEF$ 用 $a$ 表达 $MF$，顺势把对角线 $AC = AG + CG$ 全部用 $a$ 表示，由 $AC = AF = 1 + a$ 列一元二次方程解出 $a$ 与 $AB$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 348 218" width="348" height="218" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/><polygon points="36.0,30.0 168.9,126.5 301.8,30.0" fill="#eff6ff" stroke="none"/><polygon points="251.0,186.2 168.9,126.5 251.0,66.9" fill="#fff1f2" stroke="none"/><rect x="36.0" y="30.0" width="215.0" height="156.2" fill="none" stroke="#1f2937" stroke-width="1.8"/><line x1="251.0" y1="30.0" x2="301.8" y2="30.0" stroke="#059669" stroke-width="2.0"/><line x1="36.0" y1="30.0" x2="168.9" y2="126.5" stroke="#2563eb" stroke-width="2.0"/><line x1="168.9" y1="126.5" x2="251.0" y2="186.2" stroke="#e11d48" stroke-width="2.0"/><line x1="36.0" y1="30.0" x2="127.8" y2="156.4" stroke="#1f2937" stroke-width="1.5"/><line x1="127.8" y1="156.4" x2="168.9" y2="126.5" stroke="#1f2937" stroke-width="1.5"/><line x1="168.9" y1="126.5" x2="251.0" y2="66.9" stroke="#e11d48" stroke-width="2.0"/><line x1="251.0" y1="66.9" x2="301.8" y2="30.0" stroke="#2563eb" stroke-width="2.0"/><path d="M 251.0 38.0 L 259.0 38.0 L 259.0 30.0" fill="none" stroke="#059669" stroke-width="1.4"/><path d="M 122.5 149.1 L 129.8 143.8 L 135.1 151.1" fill="none" stroke="#374151" stroke-width="1.3"/><circle cx="251.0" cy="66.9" r="3" fill="#e11d48"/><text x="21.0" y="26.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">A</text><text x="20.0" y="200.2" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">B</text><text x="256.0" y="200.2" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">C</text><text x="247.0" y="22.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">D</text><text x="113.8" y="170.4" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">E</text><text x="307.8" y="34.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">F</text><text x="163.4" y="113.5" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">G</text><text x="258.0" y="76.9" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#e11d48">M</text><text x="273.4" y="22.0" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#059669">a</text><text x="139.5" y="204.2" font-family="Times New Roman,serif" font-size="14" fill="#374151">1</text></svg>',
          caption: "设 $DC$ 与 $EF$ 交于 $M$，可得两个等腰三角形 $\\triangle AGF$（蓝色，$AG = GF$）与 $\\triangle CGM$（红色，$CG = GM$），再由 $\\triangle MDF \\sim \\triangle AEF$ 求出 $MF$",
          legend: [
            { color: "#2563eb", style: "solid", label: "等腰 $\\triangle AGF$（$AG = GF$）" },
            { color: "#e11d48", style: "solid", label: "等腰 $\\triangle CGM$（$CG = GM = 2a$）" },
            { color: "#059669", style: "solid", label: "$DF = a$，$\\text{Rt}\\triangle MDF \\sim \\text{Rt}\\triangle AEF$" }
          ]
        }
      ],
      steps: [
        {
          title: "导角判定两个关键等腰三角形",
          work: [
            "在矩形 $ABCD$ 中，$AD = BC = 1$，$AD \\parallel BC$，$\\angle ADC = 90^\\circ$。",
            "由旋转得 $\\triangle AEF \\cong \\triangle ABC$，故 $AF = AC$，$EF = BC = 1$，$\\angle AEF = 90^\\circ$，且 $\\angle AFE = \\angle ACB$。",
            "设 $\\angle CAD = \\alpha$，因为 $AD \\parallel BC$，所以 $\\angle ACB = \\angle CAD = \\alpha$，从而 $\\angle AFE = \\alpha$。",
            "在 $\\triangle AGF$ 中，$\\angle GAF = \\angle GFA = \\alpha$，故 $\\triangle AGF$ 为等腰三角形，$AG = GF$。",
            "记 $DC$ 与 $EF$ 交于点 $M$。在 $\\text{Rt}\\triangle ADC$ 中，$\\angle ACD = 90^\\circ - \\alpha$；在 $\\text{Rt}\\triangle MDF$ 中，$\\angle DMF = 90^\\circ - \\alpha$，由对顶角相等得 $\\angle CMG = \\angle DMF = 90^\\circ - \\alpha$。",
            "因此 $\\angle GCM = \\angle CMG = 90^\\circ - \\alpha$，故 $\\triangle CGM$ 也为等腰三角形，$GM = CG$。"
          ],
          why: "旋转保持对应角相等，加上矩形的平行与直角，标出一个 $\\alpha$ 就能顺藤摸瓜挖出两个等腰三角形，把 $AC$ 和 $GF$ 牢牢关联起来。"
        },
        {
          title: "设 $DF = a$ 并用相似三角形求 $MF$",
          work: [
            "设 $DF = a$（$a > 0$），则 $CG = 2DF = 2a$，由第 1 步得 $GM = CG = 2a$。",
            "因为点 $F$ 在 $AD$ 延长线上，所以 $AF = AD + DF = 1 + a$。",
            "在 $\\text{Rt}\\triangle MDF$ 和 $\\text{Rt}\\triangle AEF$ 中，$\\angle MDF = \\angle AEF = 90^\\circ$，且共锐角 $\\angle F$，故 $\\triangle MDF \\sim \\triangle AEF$。",
            "由相似比得 $\\frac{FM}{FA} = \\frac{FD}{FE}$，即 $\\frac{FM}{1 + a} = \\frac{a}{1}$，解得 $FM = a(1 + a) = a^2 + a$。"
          ],
          why: "两个直角三角形共角 $\\angle F$，且 $FE = 1$ 恰好作分母，算出的 $FM = a^2 + a$ 极其简洁。"
        },
        {
          title: "由 $AC = AF$ 列方程求出 $a$",
          work: [
            "因为点 $M$ 在线段 $GF$ 上，所以 $AG = GF = GM + MF = 2a + (a^2 + a) = a^2 + 3a$。",
            "于是对角线 $AC = AG + CG = (a^2 + 3a) + 2a = a^2 + 5a$。",
            "又因为 $AC = AF = 1 + a$，列方程得 $a^2 + 5a = 1 + a$，整理为 $a^2 + 4a - 1 = 0$。",
            "用求根公式解得 $a = \\frac{-4 \\pm \\sqrt{16 + 4}}{2} = -2 \\pm \\sqrt{5}$；因为 $a > 0$，舍负取 $a = \\sqrt{5} - 2$。"
          ],
          why: "对角线 $AC$ 既等于 $AF = 1 + a$，又能拆成 $AG + CG = a^2 + 5a$，两种表示相等就得到关于 $a$ 的方程。"
        },
        {
          title: "求边 $AB$ 及矩形周长",
          work: [
            "在 $\\text{Rt}\\triangle ABC$ 中，$BC = 1$，$AC = 1 + a$，由勾股定理得 $AB^2 = AC^2 - BC^2 = (1 + a)^2 - 1^2 = a^2 + 2a$。",
            "利用方程 $a^2 + 4a = 1$ 降次（避免直接展开平方）：$a^2 + 2a = (a^2 + 4a) - 2a = 1 - 2a = 1 - 2(\\sqrt{5} - 2) = 5 - 2\\sqrt{5}$。",
            "因为 $5 - 2\\sqrt{5} > 0$，所以 $AB = \\sqrt{5 - 2\\sqrt{5}}$。",
            "因此矩形周长为 $2(AB + BC) = 2 + 2\\sqrt{5 - 2\\sqrt{5}}$。"
          ],
          why: "用方程 $a^2 = 1 - 4a$ 降次算 $AB^2 = a^2 + 2a = 1 - 2a$ 比硬算 $(\\sqrt{5} - 1)^2 - 1$ 更省事且不易出错。"
        }
      ],
      crux: 2,
      end: [4, "$2(AB + BC) = 2 + 2\\sqrt{5 - 2\\sqrt{5}}$"],
      pitfalls: [
        "算到 $AB = \\sqrt{5 - 2\\sqrt{5}}$ 后直接把它当作周长填写，忘记矩形周长是 $2(AB + BC) = 2 + 2\\sqrt{5 - 2\\sqrt{5}}$。",
        "容易误把 $\\sqrt{5 - 2\\sqrt{5}}$ 强行化简；检验 $5^2 - (2\\sqrt{5})^2 = 5$ 不是完全平方数，该双重根式已是最简形式。"
      ],
      summary: "旋转与矩形结合的计算题，先设一角为 $\\alpha$ 找出等腰三角形，再用共角直角三角形相似建立单变量方程，最后利用方程降次化简根式。"
    },

    "13": {
      answer: "$(1, 0)$",
      knowledge: [
        {
          name: "三元完全平方公式",
          content: "$(x + y + z)^2 = x^2 + y^2 + z^2 + 2(xy + yz + zx)$。当等式一边是 $\\sqrt{x^2 + y^2 + z^2}$、另一边是 $x + y + z$ 时，两边平方后平方项会全部抵消，直接得到 $xy + yz + zx = 0$。"
        },
        {
          name: "二次函数过定点的判定",
          content: "若二次函数 $y = ax^2 + bx + c$ 的系数满足 $a + b + c = 0$，则不论 $a, b, c$ 取何值，当 $x = 1$ 时总有 $y = a\\cdot 1^2 + b\\cdot 1 + c = a + b + c = 0$，即抛物线恒过定点 $(1, 0)$。"
        }
      ],
      keys: [
        {
          q: "$\\sqrt{\\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2}} = \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}$",
          m: "隐含 $a, b, c \\ne 0$ 且右边大于 $0$；两边平方后交叉项和为 $0$，通分即得 $a + b + c = 0$。",
          at: [[1, "两边同时平方"]]
        },
        {
          q: "二次函数 $y = ax^2 + bx + c$",
          m: "将 $x = 1$ 代入得 $y = a + b + c = 0$，与参数无关。",
          at: [[2, "令 $x = 1$"]]
        },
        {
          goal: true,
          q: "过定点",
          m: "写出抛物线恒过的定点坐标。"
        }
      ],
      idea: "把已知根式等式两边同时平方，三项平方正好相互抵消，剩下的交叉乘积之和通分后即得 $a + b + c = 0$，于是令 $x = 1$ 可得抛物线恒过定点 $(1, 0)$。",
      steps: [
        {
          title: "两边平方并通分化简条件",
          work: [
            "由分母有意义知 $a, b, c$ 均不为 $0$（且由算术平方根非负知 $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} > 0$）。",
            "将已知等式两边同时平方，得 $\\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2} = \\left(\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}\\right)^2$。",
            "展开右边：$\\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2} = \\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2} + 2\\left(\\frac{1}{ab} + \\frac{1}{bc} + \\frac{1}{ca}\\right)$。",
            "两边消去平方项并除以 $2$，得 $\\frac{1}{ab} + \\frac{1}{bc} + \\frac{1}{ca} = 0$。",
            "通分得 $\\frac{c + a + b}{abc} = 0$；因为 $abc \\ne 0$，所以 $a + b + c = 0$。"
          ],
          why: "等式左边是三项平方和开根号、右边是三项之和，平方后必然全消只剩交叉项，是极经典的三元恒等变形。"
        },
        {
          title: "代入 $x = 1$ 确定定点并验证唯一性",
          work: [
            "在 $y = ax^2 + bx + c$ 中，令 $x = 1$，得 $y = a + b + c = 0$。",
            "验证存在性及唯一性：例如取 $(a, b, c) = (1, 1, -2)$ 与 $(2, 1, -3)$ 均满足原等式（$\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}$ 分别为 $\\frac{3}{2} > 0$ 和 $\\frac{7}{6} > 0$），对应抛物线 $y = x^2 + x - 2$ 与 $y = 2x^2 + x - 3$ 的唯一公共点就是 $(1, 0)$。",
            "因此二次函数 $y = ax^2 + bx + c$ 的图像过定点 $(1, 0)$。"
          ],
          why: "看到系数关系 $a + b + c = 0$ 立刻联想到代 $x = 1$；取两组具体系数检验还能确保没有第二个定点。"
        }
      ],
      crux: 1,
      end: [2, "定点 $(1, 0)$"],
      pitfalls: [
        "只写出 $x = 1$ 而漏写纵坐标 $0$，定点必须写成坐标形式 $(1, 0)$。",
        "容易被复杂的倒数根号吓住而直接代入特值乱猜；其实平方一步就能把根号和平方项全消掉。"
      ],
      summary: "遇到 $\\sqrt{x^2 + y^2 + z^2} = x + y + z$ 立刻两边平方得 $xy + yz + zx = 0$；遇到二次函数过定点，核心就是找到系数间形如 $a x_0^2 + b x_0 + c = y_0$ 的线性关系。"
    },

    "14": {
      answer: "$\\left(\\pm\\frac{1}{2}, -1\\right)$",
      knowledge: [
        {
          name: "分式有意义条件与排除法",
          content: "式子 $\\frac{x}{y}$ 有意义隐含 $y \\ne 0$，由此立刻得出 $(x + y) - (x - y) = 2y \\ne 0$，即 $x + y$ 与 $x - y$ 绝不可能相等。四个数里有三个相等时，不可能同时选进这两个互不相等的数，因此另外两个数 $xy$ 与 $\\frac{x}{y}$ 必须相等！"
        }
      ],
      keys: [
        {
          q: "$x + y$，$x - y$，$xy$，$\\frac{x}{y}$ 四个式子中有三个式子相等",
          m: "由 $\\frac{x}{y}$ 知 $y \\ne 0$，故 $x + y \\ne x - y$，从而必有 $xy = \\frac{x}{y}$，且它们还等于 $x + y$ 或 $x - y$ 之一。",
          at: [[1, "$x + y \\ne x - y$"], [2, "$xy = \\frac{x}{y}$"]]
        },
        {
          goal: true,
          q: "所有具有性质 $P$ 的数组",
          m: "按所有可能情形分类求解并逐一检验，不重不漏。"
        }
      ],
      idea: "先抓住隐含条件 $y \\ne 0$ 推出 $x + y \\ne x - y$，从而锁定相等的三个式子必包含 $xy$ 和 $\\frac{x}{y}$；先解 $xy = \\frac{x}{y}$ 得到 $x = 0$、$y = 1$、$y = -1$ 三种分支，逐一检验排除前两种，在 $y = -1$ 下分别解两类方程即可。",
      steps: [
        {
          title: "由分母非零缩小相等式子的范围",
          work: [
            "因为 $\\frac{x}{y}$ 有意义，所以 $y \\ne 0$。",
            "由此得 $(x + y) - (x - y) = 2y \\ne 0$，即 $x + y \\ne x - y$。",
            "因此四个式子中相等的三个式子不可能同时包含 $x + y$ 和 $x - y$，必然包含 $xy$ 与 $\\frac{x}{y}$，以及 $x + y$ 和 $x - y$ 中的某一个。"
          ],
          why: "从 $4$ 选 $3$ 原本有 $4$ 种组合，利用 $y \\ne 0 \\implies x + y \\ne x - y$ 一刀切掉一半，而且马上得到必成立的方程 $xy = \\frac{x}{y}$。"
        },
        {
          title: "解 $xy = \\frac{x}{y}$ 并排除无解分支",
          work: [
            "由 $xy = \\frac{x}{y}$（$y \\ne 0$）两边同乘 $y$，得 $xy^2 = x$，移项因式分解得 $x(y - 1)(y + 1) = 0$。",
            "解得三种可能：$x = 0$，或 $y = 1$，或 $y = -1$。",
            "① 若 $x = 0$：则 $xy = \\frac{x}{y} = 0$，而 $x + y = y \\ne 0$，$x - y = -y \\ne 0$，不可能有三个式子相等，舍去。",
            "② 若 $y = 1$：则 $xy = \\frac{x}{y} = x$，而 $x + y = x + 1 \\ne x$，$x - y = x - 1 \\ne x$，不可能有三个式子相等，舍去。"
          ],
          why: "把 $xy = \\frac{x}{y}$ 移项因式分解而非两边直接约去 $x$，既不漏 $x = 0$，又能逐一严密排除无效分支。"
        },
        {
          title: "在 $y = -1$ 下分两类求解并检验",
          work: [
            "③ 当 $y = -1$ 时，$xy = \\frac{x}{y} = -x$，另两式为 $x - 1$ 和 $x + 1$。",
            "情形一：若 $x + y = xy$，即 $x - 1 = -x$，解得 $x = \\frac{1}{2}$。检验四式依次为 $-\\frac{1}{2}, \\frac{3}{2}, -\\frac{1}{2}, -\\frac{1}{2}$，恰有三式相等，合题意。",
            "情形二：若 $x - y = xy$，即 $x + 1 = -x$，解得 $x = -\\frac{1}{2}$。检验四式依次为 $-\\frac{3}{2}, \\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2}$，恰有三式相等，合题意。",
            "综上，所有具有性质 $P$ 的数组为 $\\left(\\frac{1}{2}, -1\\right)$ 和 $\\left(-\\frac{1}{2}, -1\\right)$，即 $\\left(\\pm\\frac{1}{2}, -1\\right)$。"
          ],
          why: "两种对称情形分别给出互为相反数的 $x$，带回原四式检验可百分百确保不漏解、不增根。"
        }
      ],
      crux: 2,
      end: [3, "$\\left(\\pm\\frac{1}{2}, -1\\right)$"],
      pitfalls: [
        "只写出 $\\left(\\frac{1}{2}, -1\\right)$ 漏掉 $\\left(-\\frac{1}{2}, -1\\right)$，忘记相等的第三个式子可以是 $x - y$。",
        "解 $xy = \\frac{x}{y}$ 时若直接两边除以 $x$ 会漏讨论 $x = 0$（虽然本题 $x = 0$ 最终舍去，但在严谨推理中必须说明为什么舍去）。"
      ],
      summary: "多个含参式子中若干个相等的问题，先找必不相等的一对（如因分母非零导致的 $x + y \\ne x - y$）锁定必相等的一对，再分类讨论并逐一验算。"
    },

    "15": {
      answer: "1",
      knowledge: [
        {
          name: "垂径定理与等腰三角形三线合一",
          content: "圆的两条半径 $OB = OC = r$ 构成等腰三角形 $\\triangle OBC$，取弦 $BC$ 中点 $M$，连结 $OM$，则 $OM \\perp BC$ 且 $CM = \\frac{1}{2}BC = 1$。"
        },
        {
          name: "平行四边形对边平行且相等",
          content: "平行四边形 $ABCO$ 中，$OA \\parallel CB$ 且 $OA = BC = 2$。利用两组平行线（$AE \\parallel OC$ 与 $OA \\parallel CB$）可以迅速得到等角并构造相似直角三角形。"
        },
        {
          name: "设而不求（半径 $r$ 自动消去）",
          content: "题干未给圆的半径 $r$，说明面积与 $r$ 无关；把面积表示为含 $r$ 的乘积形式 $\\frac{1}{2} \\cdot OD \\cdot AE$ 后，通过相似三角形比例式可让 $r$ 直接消掉，得到定值。"
        }
      ],
      keys: [
        {
          q: "$ABCO$ 为平行四边形",
          m: "$OA \\parallel CB$ 且 $OA = BC = 2$，既提供了边长又提供了平行导角条件。",
          at: [[1, "$OA \\parallel CB$ 且 $OA = BC = 2$"]]
        },
        {
          q: "点 $B$，$C$ 在圆上，且 $BC = 2$",
          m: "$OB = OC = r$，取 $BC$ 中点 $M$ 则 $OM \\perp BC$ 且 $CM = 1$。",
          at: [[1, "$OM \\perp BC$ 且 $CM = \\frac{1}{2}BC = 1$"]]
        },
        {
          q: "点 $D$ 也在圆上，满足 $OD \\perp OC$",
          m: "一则 $OD = OC = r$；二则过 $A$ 作 $AE \\perp$ 直线 $OD$ 时必有 $AE \\parallel OC$。",
          at: [[2, "$AE \\parallel OC$"], [3, "$OD = OC = r$"]]
        },
        {
          goal: true,
          q: "$S_{\\triangle AOD} =$",
          m: "以 $OD$ 为底、$AE$ 为高，利用相似求乘积 $OD \\cdot AE$ 即可。"
        }
      ],
      idea: "取弦 $BC$ 中点 $M$ 连结 $OM$（$OM \\perp BC$），再过点 $A$ 作直线 $OD$ 的垂线 $AE$（即 $\\triangle AOD$ 边 $OD$ 上的高）；由两组平行线 $AE \\parallel OC$ 与 $OA \\parallel CB$ 推出 $\\angle EAO = \\angle MCO$，从而 $\\triangle AEO \\sim \\triangle CMO$，直接把 $OD \\cdot AE$ 转化为已知量 $OA \\cdot CM = 2$，半径 $r$ 瞬间消去。",
      figures: [
        {
          svg: '<svg viewBox="0 0 250 232" width="250" height="232" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/><polygon points="185.5,82.0 120.0,112.0 33.6,112.0" fill="#eff6ff" stroke="none"/><polygon points="185.5,82.0 185.5,112.0 120.0,112.0" fill="#fef3c7" stroke="none"/><polygon points="120.0,198.4 152.7,183.4 120.0,112.0" fill="#dcfce7" stroke="none"/><circle cx="120.0" cy="112.0" r="86.4" fill="none" stroke="#1f2937" stroke-width="1.8"/><line x1="33.6" y1="112.0" x2="193.5" y2="112.0" stroke="#1f2937" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="120.0" y1="112.0" x2="33.6" y2="112.0" stroke="#2563eb" stroke-width="2.0"/><line x1="120.0" y1="112.0" x2="120.0" y2="198.4" stroke="#1f2937" stroke-width="1.6"/><polygon points="185.5,82.0 185.5,168.4 120.0,198.4 120.0,112.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="185.5" y1="82.0" x2="33.6" y2="112.0" stroke="#2563eb" stroke-width="1.8"/><line x1="185.5" y1="82.0" x2="185.5" y2="112.0" stroke="#e11d48" stroke-width="2.0" stroke-dasharray="5,3"/><line x1="120.0" y1="112.0" x2="152.7" y2="183.4" stroke="#059669" stroke-width="2.0" stroke-dasharray="5,3"/><path d="M 112.0 112.0 L 112.0 120.0 L 120.0 120.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><path d="M 185.5 104.0 L 177.5 104.0 L 177.5 112.0" fill="none" stroke="#e11d48" stroke-width="1.4"/><path d="M 149.4 176.1 L 142.1 179.5 L 145.5 186.7" fill="none" stroke="#059669" stroke-width="1.4"/><circle cx="120.0" cy="112.0" r="2.2" fill="#111827"/><text x="108.0" y="104.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">O</text><text x="15.6" y="117.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">D</text><text x="115.0" y="216.4" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">C</text><text x="191.5" y="180.4" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">B</text><text x="172.5" y="74.0" font-family="Times New Roman,serif" font-style="italic" font-size="16" fill="#111827">A</text><text x="190.5" y="126.0" font-family="Times New Roman,serif" font-style="italic" font-size="15" fill="#e11d48">E</text><text x="156.7" y="200.4" font-family="Times New Roman,serif" font-style="italic" font-size="15" fill="#059669">M</text></svg>',
          caption: "作高 $AE \\perp OD$ 延长线与弦心距 $OM \\perp BC$，黄色 $\\triangle AEO$ 与绿色 $\\triangle CMO$ 相似，直接消去半径 $r$",
          legend: [
            { color: "#e11d48", style: "dash", label: "高 $AE$（$\\triangle AEO$ 为黄色）" },
            { color: "#059669", style: "dash", label: "垂径 $OM$（$\\triangle CMO$ 为绿色）" },
            { color: "#2563eb", style: "solid", label: "目标三角形 $\\triangle AOD$（蓝色）" }
          ]
        }
      ],
      steps: [
        {
          title: "作垂径 $OM$ 与高 $AE$",
          work: [
            "设圆的半径为 $r$，则 $OB = OC = OD = r$。由平行四边形 $ABCO$ 得 $OA \\parallel CB$ 且 $OA = BC = 2$。",
            "取弦 $BC$ 的中点 $M$，连结 $OM$。因为 $OB = OC$，由等腰三角形三线合一（垂径定理）得 $OM \\perp BC$ 且 $CM = \\frac{1}{2}BC = 1$。",
            "过点 $A$ 作 $AE \\perp$ 直线 $OD$ 于点 $E$，则 $AE$ 即为 $\\triangle AOD$ 中底边 $OD$ 上的高。"
          ],
          why: "看到圆中的弦 $BC = 2$ 立刻作弦心距 $OM$，看到求 $S_{\\triangle AOD}$ 立刻过 $A$ 向底边 $OD$ 作高 $AE$。"
        },
        {
          title: "由平行导角证 $\\triangle AEO \\sim \\triangle CMO$",
          work: [
            "因为 $AE \\perp OD$ 且已知 $OC \\perp OD$，所以 $AE \\parallel OC$。",
            "又因为 $OA \\parallel CB$（即 $OA \\parallel CM$），且射线 $AE$ 与 $OC$ 同向、射线 $AO$ 与 $BC$ 同向，故 $\\angle EAO = \\angle MCO$（也可理解为 $AE$ 在直线 $AB$ 上，而 $AB \\parallel OC$，延长 $AE$ 即与 $AB$ 重合，内错角得 $\\angle EAO = \\angle OCB$）。",
            "又 $\\angle AEO = \\angle CMO = 90^\\circ$，所以 $\\triangle AEO \\sim \\triangle CMO$（AA）。"
          ],
          why: "注意 $AB \\parallel OC$ 且 $OC \\perp OD$，其实 $AE$ 恰好就是线段 $AB$ 所在直线上的垂线段，所以 $AE \\parallel OC$ 与 $OA \\parallel BC$ 的内错角/同位角关系一眼清晰。"
        },
        {
          title: "由相似比消去半径 $r$ 求面积",
          work: [
            "由 $\\triangle AEO \\sim \\triangle CMO$ 得 $\\frac{AE}{CM} = \\frac{OA}{OC}$，即 $AE \\cdot OC = OA \\cdot CM$。",
            "代入 $OA = 2$，$CM = 1$，得 $AE \\cdot OC = 2 \\times 1 = 2$。",
            "又因为 $OD = OC = r$，所以 $S_{\\triangle AOD} = \\frac{1}{2} \\cdot OD \\cdot AE = \\frac{1}{2} \\cdot OC \\cdot AE = \\frac{1}{2} \\times 2 = 1$。"
          ],
          why: "整个过程根本不需要求出半径 $r$，乘积 $OD \\cdot AE$ 直接转化成 $OA \\cdot CM = 2$（也可取特例验证：若取 $r = \\sqrt{2}$，则 $OB \\perp OC$，$A(\\sqrt{2}, \\sqrt{2})$，面积同样为 $\\frac{1}{2} \\times \\sqrt{2} \\times \\sqrt{2} = 1$）。"
        }
      ],
      crux: 2,
      end: [3, "$S_{\\triangle AOD} = \\frac{1}{2} \\cdot OD \\cdot AE = \\frac{1}{2} \\cdot OC \\cdot AE = \\frac{1}{2} \\times 2 = 1$"],
      pitfalls: [
        "看到题干没有给出圆的半径就以为缺少条件；其实凡是未给某个尺寸却求定值的填空题，该参数必会在运算中消去，填空时甚至可用特殊值（如取 $r = \\sqrt{2}$）快速检验答案。",
        "误把点 $A$ 当作在圆上，题干只说点 $B, C, D$ 在圆上，并未说点 $A$ 在圆上。"
      ],
      summary: "圆中出现弦长求定值面积，常用“作弦心距 + 作目标高”构造相似直角三角形，把未知半径的乘积整体消元。"
    },

    "16": {
      answer: "（1）$x = 2$，$y = 1$；（2）$x_1 = 0$，$x_2 = 1$，$x_3 = 4$；（3）$x = 3$；（4）$x = 7$",
      knowledge: [
        {
          name: "二元二次实数方程的主元判别式法 / 配方法",
          content: "一个方程求两个实数未知数 $x, y$，必然依赖非负性（平方和为 $0$，或视作某未知数的一元二次方程时判别式 $\\Delta \\ge 0$ 却恰为 $-k(\\text{完全平方})$）。主元判别式法无需凑项，百发百中。"
        },
        {
          name: "高次方程的分组因式分解",
          content: "三次方程先观察是否含公因式（如本题 $(x - 1)$），或用试根法（检查常数项约数 $\\pm 1$ 等）找到一次因式后再降次为二次方程。"
        },
        {
          name: "无理方程的换元法与检验",
          content: "含两个根号的方程可分别设为 $u, v$，消去原未知数 $x$ 得到 $u, v$ 的整式方程组；求完根后务必验算定义域与非负性，剔除增根。"
        },
        {
          name: "三次根式方程的对称换元法",
          content: "遇到 $\\sqrt[3]{A + x} - \\sqrt[3]{A - x} = 2$，设 $a = \\sqrt[3]{A + x}$、$b = \\sqrt[3]{A - x}$，再令 $a = t + 1, b = t - 1$，代入 $a^3 + b^3 = 2A$ 后偶数次项全部抵消，可精确解出 $t$ 而无需靠猜根。"
        }
      ],
      keys: [
        {
          q: "$5x^2 + 5y^2 - 8xy - 12x + 6y + 9 = 0$",
          m: "一个方程两个实数未知数，整理成关于 $x$ 的一元二次方程求 $\\Delta$（或直接配成两个平方之和）。",
          at: [[1, "$5x^2 - (8y + 12)x + (5y^2 + 6y + 9) = 0$"]]
        },
        {
          q: "$(x - 1)^3 - 2x^2 + x + 1 = 0$",
          m: "后面三项 $-2x^2 + x + 1$ 恰好能分解出公因式 $(x - 1)$。",
          at: [[2, "$-2x^2 + x + 1 = -(2x^2 - x - 1) = -(2x + 1)(x - 1)$"]]
        },
        {
          q: "$\\sqrt{2x + 3} + \\sqrt{12x + 45} = 12$",
          m: "注意根号内 $12x = 6 \\times (2x)$，令 $u = \\sqrt{2x + 3}, v = \\sqrt{12x + 45}$ 立刻消去 $x$ 得 $v^2 - 6u^2 = 27$。",
          at: [[3, "$v^2 - 6u^2 = (12x + 45) - 6(2x + 3) = 27$"]]
        },
        {
          q: "$\\sqrt[3]{5\\sqrt{2} + x} - \\sqrt[3]{5\\sqrt{2} - x} = 2$",
          m: "两根号内之和为定值 $10\\sqrt{2}$；设两项为 $t + 1$ 和 $t - 1$ 代入立方和即可直接解出 $t = \\sqrt{2}$。",
          at: [[4, "$a = t + 1$，$b = t - 1$"]]
        },
        {
          goal: true,
          q: "解方程",
          m: "求出四道小题各自的全部实数解。"
        }
      ],
      idea: "四道方程各有代表解法：（1）用主元判别式法把二元方程锁死在 $\\Delta = -36(y - 1)^2 \\ge 0$；（2）先对二次部分因式分解提出公因式 $(x - 1)$；（3）双换元消去 $x$ 化为一元二次方程并检验非负；（4）用对称换元 $t \\pm 1$ 代入立方和精确推出 $t = \\sqrt{2}$，避免硬猜 $x = 7$。",
      steps: [
        {
          title: "求解（1）：主元判别式法（附配方验证）",
          work: [
            "将原方程整理为关于 $x$ 的一元二次方程：$5x^2 - (8y + 12)x + (5y^2 + 6y + 9) = 0$。",
            "因为 $x$ 为实数，其判别式必须非负：",
            "$\\Delta = (8y + 12)^2 - 4 \\times 5 \\times (5y^2 + 6y + 9) = (64y^2 + 192y + 144) - (100y^2 + 120y + 180) = -36y^2 + 72y - 36 = -36(y - 1)^2$。",
            "由 $\\Delta = -36(y - 1)^2 \\ge 0$，得 $(y - 1)^2 \\le 0$，故必有 $y = 1$。",
            "将 $y = 1$ 代回原方程：$5x^2 - 20x + 20 = 0 \\implies 5(x - 2)^2 = 0$，解得 $x = 2$。",
            "（另解验证：原式也可直接配成 $(2x - y - 3)^2 + (x - 2y)^2 = 0$，解得 $x = 2, y = 1$。）"
          ],
          why: "主元判别式法无需凑配系数就能自动落出 $-36(y - 1)^2$，是解单方程双未知数实数题的通法。"
        },
        {
          title: "求解（2）：提取公因式 $(x - 1)$ 降次",
          work: [
            "先对后三项提取负号并十字相乘：$-2x^2 + x + 1 = -(2x^2 - x - 1) = -(2x + 1)(x - 1)$。",
            "于是原方程化为 $(x - 1)^3 - (2x + 1)(x - 1) = 0$。",
            "提取公因式 $(x - 1)$：$(x - 1)\\left[(x - 1)^2 - (2x + 1)\\right] = 0$。",
            "化简括号内：$(x - 1)(x^2 - 2x + 1 - 2x - 1) = (x - 1)(x^2 - 4x) = x(x - 1)(x - 4) = 0$。",
            "解得 $x_1 = 0$，$x_2 = 1$，$x_3 = 4$。"
          ],
          why: "先别急着把 $(x - 1)^3$ 暴力展开，观察后三项把 $x = 1$ 代入恰为 $0$，说明 $(x - 1)$ 是公因式，一提就降成二次。"
        },
        {
          title: "求解（3）：双换元消去 $x$ 求解并检验",
          work: [
            "令 $u = \\sqrt{2x + 3} \\ge 0$，$v = \\sqrt{12x + 45} \\ge 0$，则原方程化为 $u + v = 12$。",
            "又因为 $u^2 = 2x + 3$，$v^2 = 12x + 45$，消去 $x$ 得 $v^2 - 6u^2 = (12x + 45) - 6(2x + 3) = 27$。",
            "将 $v = 12 - u$ 代入上式：$(12 - u)^2 - 6u^2 = 27$，展开整理得 $5u^2 + 24u - 117 = 0$。",
            "十字相乘因式分解：$(u - 3)(5u + 39) = 0$，解得 $u = 3$ 或 $u = -\\frac{39}{5}$。",
            "因为 $u \\ge 0$，舍去负根得 $u = 3$，即 $\\sqrt{2x + 3} = 3 \\implies 2x + 3 = 9 \\implies x = 3$。",
            "经检验，$x = 3$ 时左边 $= \\sqrt{9} + \\sqrt{81} = 3 + 9 = 12$，故原方程唯一解为 $x = 3$。"
          ],
          why: "观察 $12x$ 是 $2x$ 的 $6$ 倍，双换元一步消掉 $x$；相比直接两边平方两次，换元法算量减半且不会出现混乱的高次项（也可用单调递增性辅证唯一解）。"
        },
        {
          title: "求解（4）：对称换元法严格推导并证明唯一性",
          work: [
            "令 $a = \\sqrt[3]{5\\sqrt{2} + x}$，$b = \\sqrt[3]{5\\sqrt{2} - x}$，则 $a - b = 2$，且两式立方相加消去 $x$ 得 $a^3 + b^3 = 10\\sqrt{2}$。",
            "再作对称换元：令 $a = t + 1$，$b = t - 1$（自动满足 $a - b = 2$），代入 $a^3 + b^3 = 10\\sqrt{2}$：",
            "$(t + 1)^3 + (t - 1)^3 = (t^3 + 3t^2 + 3t + 1) + (t^3 - 3t^2 + 3t - 1) = 2t^3 + 6t = 10\\sqrt{2}$。",
            "化简得 $t^3 + 3t - 5\\sqrt{2} = 0$。受常数项含 $\\sqrt{2}$ 启发，设 $t = s\\sqrt{2}$，代入得 $2\\sqrt{2}s^3 + 3\\sqrt{2}s - 5\\sqrt{2} = 0$，约去 $\\sqrt{2}$ 得 $2s^3 + 3s - 5 = 0$。",
            "因式分解：$(s - 1)(2s^2 + 2s + 5) = 0$。因为 $2s^2 + 2s + 5$ 的判别式 $\\Delta = 2^2 - 4 \\times 2 \\times 5 = -36 < 0$，所以唯一实根为 $s = 1$，即 $t = \\sqrt{2}$。",
            "因此 $a = \\sqrt{2} + 1$，立方得 $5\\sqrt{2} + x = (\\sqrt{2} + 1)^3 = 2\\sqrt{2} + 6 + 3\\sqrt{2} + 1 = 5\\sqrt{2} + 7$，解得 $x = 7$。",
            "检验：$x = 7$ 时 $\\sqrt[3]{5\\sqrt{2} + 7} - \\sqrt[3]{5\\sqrt{2} - 7} = (\\sqrt{2} + 1) - (\\sqrt{2} - 1) = 2$，成立，故 $x = 7$。"
          ],
          why: "用对称换元 $a = t + 1, b = t - 1$ 能直接推出 $t = \\sqrt{2}$ 并算出 $x = 7$，完全不必靠运气瞎猜 $7 = 5\\sqrt{2} + 7 - 5\\sqrt{2}$，且同时证明了实数解唯一。"
        }
      ],
      crux: 4,
      pitfalls: [
        "第（2）问把 $(x - 1)^3$ 暴力展开成 $x^3 - 5x^2 + 4x = 0$ 虽然也能做，但展开过程极易漏项或写错符号。",
        "第（3）问解出 $u = -\\frac{39}{5}$ 后如果不舍去负根，会多算出一组增根 $x = \\frac{1446}{50}$；解无理方程务必紧盯 $u \\ge 0, v \\ge 0$ 并代回检验。",
        "第（4）问若只用“单调性 + 猜出 $x = 7$”，在考场上很难一眼看出 $5\\sqrt{2} + 7 = (\\sqrt{2} + 1)^3$，掌握对称换元 $a = t + 1, b = t - 1$ 才是通用必杀本领。"
      ],
      summary: "复杂方程牢记四大工具：多元实数方程用主元判别式、高次方程先找公因式、双二次根式用线性消元换元、对称三次根式用 $t \\pm c$ 对称换元。"
    },

    "17": {
      answer: "（1）$P\\left(-\\frac{1}{2}, -\\frac{1}{2}\\right)$；（2）$\\frac{5}{4} < x < 3$；（3）$52$（在 $m > 0$ 的默认前提下）",
      stemIssue: "第（3）问原题题干只说“满足 $y_1 = m$，$y_2 = m$，$y_3 = m$ 的 $x$ 取值均为整数，求 $m$ 的最小值”，未注明“$m$ 为正整数（或 $m > 0$）”或“$x$ 取值均为正整数/非负整数”。若允许 $m$ 和 $x$ 取任意负整数，则通解 $m = 105k + 52$（$k \\in \\mathbb{Z}$）可取 $-53, -158, -263, \\dots$（例如 $m = -53$ 时对应的 $x$ 分别为 $-18, -11, -7$，均为整数），不存在最小值。结合原卷命题意图与参考答案，以下按默认前提“$m > 0$（即求最小正整数 $m$）”给出解答，结论为 $m = 52$。",
      knowledge: [
        {
          name: "一次函数图象的交点求法",
          content: "两条直线 $y = k_1 x + b_1$ 与 $y = k_2 x + b_2$ 的交点坐标，就是联立两个一次函数解析式所得二元一次方程组的解。"
        },
        {
          name: "连不等式转化为不等式组",
          content: "连不等式 $y_2 > y_3 > y_1$ 等价于同时满足 $y_2 > y_3$ 且 $y_3 > y_1$，分别解出范围后取公共部分（交集）。"
        },
        {
          name: "同余方程组（逐级代入法 / 中国剩余定理）",
          content: "“$\\frac{m - 1}{3}, \\frac{m - 2}{5}, \\frac{m + 4}{7}$ 均为整数”等价于 $m$ 除以 $3$ 余 $1$、除以 $5$ 余 $2$、除以 $7$ 余 $3$。初中生可用“先按最大模数设 $m = 7k + 3$，再依次满足模 $5$ 和模 $3$”逐级求解，零门槛且不易错。"
        }
      ],
      keys: [
        {
          q: "$y_1 = 3x + 1$，$y_2 = 5x + 2$，$y_3 = 7x - 4$",
          m: "给出三条直线的解析式，分别用于联立求交点、列不等式组和列整除条件。",
          at: [[1, "$3x + 1 = 5x + 2$"], [2, "$5x + 2 > 7x - 4$"], [3, "$m = 3x_1 + 1 = 5x_2 + 2 = 7x_3 - 4$"]]
        },
        {
          q: "$P$ 为 $y_1$，$y_2$ 的交点",
          m: "联立 $y = 3x + 1$ 与 $y = 5x + 2$ 解出横纵坐标。",
          at: [[1, "联立"]]
        },
        {
          q: "$y_2 > y_3 > y_1$",
          m: "拆成 $y_2 > y_3$ 和 $y_3 > y_1$ 两个不等式联立求解。",
          at: [[2, "$7x - 4 > 3x + 1$"]]
        },
        {
          q: "满足 $y_1 = m$，$y_2 = m$，$y_3 = m$ 的 $x$ 取值均为整数",
          m: "注意三个方程里的 $x$ 是各自独立的整数（不必相同！），即 $3 \\mid (m - 1)$、$5 \\mid (m - 2)$、$7 \\mid (m + 4)$。",
          at: [[3, "$m - 1$ 是 $3$ 的倍数"]]
        },
        {
          goal: true,
          q: "求 $m$ 的最小值",
          m: "在 $m > 0$（正整数）的前提下求出同余方程组的最小正解。"
        }
      ],
      idea: "（1）联立 $y_1, y_2$ 直接求解；（2）把连不等式拆成两个一元一次不等式求交集；（3）明确三个方程各自对应的整数 $x_1, x_2, x_3$ 不必相等，将题意转化为模 $3, 5, 7$ 的同余方程组，从最大模数 $7$ 开始逐级代入求出最小正整数解 $52$。",
      steps: [
        {
          title: "求解（1）：联立方程组求交点 $P$",
          work: [
            "联立 $\\begin{cases} y = 3x + 1 \\\\ y = 5x + 2 \\end{cases}$，令 $3x + 1 = 5x + 2$。",
            "移项得 $-2x = 1$，解得 $x = -\\frac{1}{2}$。",
            "代入 $y = 3x + 1$ 得 $y = 3 \\times \\left(-\\frac{1}{2}\\right) + 1 = -\\frac{1}{2}$。",
            "因此交点坐标为 $P\\left(-\\frac{1}{2}, -\\frac{1}{2}\\right)$。"
          ],
          why: "两直线交点同时满足两个解析式，联立求解即可。"
        },
        {
          title: "求解（2）：解一元一次不等式组",
          work: [
            "由 $y_2 > y_3$ 得 $5x + 2 > 7x - 4$，移项得 $6 > 2x$，解得 $x < 3$。",
            "由 $y_3 > y_1$ 得 $7x - 4 > 3x + 1$，移项得 $4x > 5$，解得 $x > \\frac{5}{4}$。",
            "取两者的公共部分，得 $x$ 的取值范围为 $\\frac{5}{4} < x < 3$。"
          ],
          why: "由传递性，满足 $y_2 > y_3$ 且 $y_3 > y_1$ 时自动满足 $y_2 > y_1$，故取这两个不等式的交集即可。"
        },
        {
          title: "求解（3）：转化为同余方程组并逐级求解",
          work: [
            "设三个方程对应的整数解分别为 $x_1, x_2, x_3$，则 $m = 3x_1 + 1 = 5x_2 + 2 = 7x_3 - 4$。",
            "这意味着 $m - 1$ 是 $3$ 的倍数、$m - 2$ 是 $5$ 的倍数、$m + 4$ 是 $7$ 的倍数（因为 $-4 \\equiv 3 \\pmod 7$，即 $m$ 除以 $7$ 余 $3$）：",
            "$\\begin{cases} m \\equiv 1 \\pmod 3 \\\\ m \\equiv 2 \\pmod 5 \\\\ m \\equiv 3 \\pmod 7 \\end{cases}$",
            "从最大模数 $7$ 入手：设 $m = 7k + 3$（$k \\in \\mathbb{Z}$），代入模 $5$ 条件 $7k + 3 \\equiv 2 \\pmod 5 \\implies 2k \\equiv 4 \\pmod 5 \\implies k \\equiv 2 \\pmod 5$。",
            "故设 $k = 5t + 2$（$t \\in \\mathbb{Z}$），回代得 $m = 7(5t + 2) + 3 = 35t + 17$。",
            "再代入模 $3$ 条件：$35t + 17 \\equiv 1 \\pmod 3 \\implies 2t + 2 \\equiv 1 \\pmod 3 \\implies 2t \\equiv 2 \\pmod 3 \\implies t \\equiv 1 \\pmod 3$。",
            "故设 $t = 3q + 1$（$q \\in \\mathbb{Z}$），回代得通解 $m = 35(3q + 1) + 17 = 105q + 52$（$q \\in \\mathbb{Z}$）。",
            "按原题默认前提 $m > 0$（求最小正整数 $m$），取 $q = 0$ 得 $m = 52$（检验：$x_1 = 17, x_2 = 10, x_3 = 8$ 均为正整数）。"
          ],
          why: "逐级设元法只需两步简单试余就能求出全部通解 $105q + 52$，比直接背中国剩余定理公式更透明，且一眼就能看出为何需要 $m > 0$ 的前提。"
        }
      ],
      crux: 3,
      pitfalls: [
        "第（3）问容易误解为“同一个整数 $x$ 同时满足 $y_1 = y_2 = y_3 = m$”，那样三条直线并不共点直接无解；正确理解是水平直线 $y = m$ 与三条直线交点的横坐标分别是三个整数。",
        "容易忽略原题中 $7x - 4 = m$ 是减 $4$ 而不是加 $4$，误把模 $7$ 余数写成 $4$（实际 $m = 7x - 4 = 7(x - 1) + 3$，除以 $7$ 余 $3$）。"
      ],
      summary: "一次函数与数论结合题，把“方程解为整数”转化为余数（同余）条件后，从最大模数出发逐级代入是最稳妥的解法。"
    },

    "18": {
      answer: "（1）$-\\frac{17}{4}$；（2）$0$ 或 $\\frac{25}{4}$；（3）不能，$m$ 一定是偶数",
      knowledge: [
        {
          name: "二次三项式配方法求最值",
          content: "对任意实数 $a$，$a^2 - a - 4 = \\left(a - \\frac{1}{2}\\right)^2 - \\frac{17}{4}$；因为平方项非负，当 $a = \\frac{1}{2}$ 时取得最小值 $-\\frac{17}{4}$。"
        },
        {
          name: "定和求积的最大值（二次函数法 / 判别式法）",
          content: "已知实数 $b + c = 5$，把 $c = 5 - b$ 代入乘积得 $bc = b(5 - b) = -\\left(b - \\frac{5}{2}\\right)^2 + \\frac{25}{4} \\le \\frac{25}{4}$（也可用韦达定理：$b, c$ 是 $t^2 - 5t + bc = 0$ 的两实根，故 $\\Delta = 25 - 4bc \\ge 0 \\implies bc \\le \\frac{25}{4}$）。"
        },
        {
          name: "相邻整数乘积与和为奇数的奇偶性分析",
          content: "任意两个连续整数 $a$ 与 $a - 1$ 必为一奇一偶，乘积 $a(a - 1)$ 必为偶数；若两整数之和 $b + c = 5$ 为奇数，则 $b, c$ 必一奇一偶，乘积 $bc$ 也必为偶数。"
        }
      ],
      keys: [
        {
          q: "$a^2 - a - bc = m$，$b + c = 5$",
          m: "核心关系式；由 $b + c = 5$ 可推 $bc \\le \\frac{25}{4}$，且整数情形下 $b, c$ 奇偶性互异。",
          at: [[1, "$c = 5 - 1 = 4$"], [2, "$bc \\le \\frac{25}{4}$"], [3, "$b + c = 5$ 是奇数"]]
        },
        {
          q: "若 $b = 1$",
          m: "先算出 $c = 4$ 与 $bc = 4$，使 $m$ 化为关于 $a$ 的一元二次式。",
          at: [[1, "$m = a^2 - a - 4$"]]
        },
        {
          q: "若 $m = -\\frac{25}{4}$，且 $a$ 为整数",
          m: "把 $bc$ 用 $a$ 表示后利用 $bc \\le \\frac{25}{4}$ 夹出整数 $a$ 的唯一几个可能值。",
          at: [[2, "$0 \\le a \\le 1$"]]
        },
        {
          q: "若 $a$，$b$，$c$ 均为整数",
          m: "将 $m$ 变形为 $a(a - 1) - bc$，分别判断两项的奇偶性。",
          at: [[3, "$m = a(a - 1) - bc$"]]
        },
        {
          goal: true,
          q: "判断 $m$ 能否为奇数并说明理由",
          m: "依次完成三问的计算与奇偶性证明。"
        }
      ],
      idea: "（1）代入 $b = 1, c = 4$ 后对 $a$ 配方求最小值；（2）由 $b + c = 5$ 得 $bc \\le \\frac{25}{4}$，从而将 $bc = a^2 - a + \\frac{25}{4}$ 压缩为 $a(a - 1) \\le 0$，确定整数 $a$ 只能为 $0$ 或 $1$；（3）将 $m$ 改写为 $a(a - 1) - bc$，证明两项均为偶数即可。",
      steps: [
        {
          title: "求解（1）：代入并配方求 $m$ 的最小值",
          work: [
            "因为 $b = 1$ 且 $b + c = 5$，所以 $c = 5 - 1 = 4$，从而 $bc = 4$。",
            "代入 $m = a^2 - a - bc$，得 $m = a^2 - a - 4$。",
            "配方：$m = \\left(a - \\frac{1}{2}\\right)^2 - \\frac{1}{4} - 4 = \\left(a - \\frac{1}{2}\\right)^2 - \\frac{17}{4}$。",
            "因为 $\\left(a - \\frac{1}{2}\\right)^2 \\ge 0$，所以当 $a = \\frac{1}{2}$ 时，$m$ 取得最小值 $-\\frac{17}{4}$。"
          ],
          why: "消掉 $b, c$ 后成为开口向上的二次式，配方一步得到最小值及取等条件。"
        },
        {
          title: "求解（2）：由 $bc \\le \\frac{25}{4}$ 确定整数 $a$ 并求 $abc$",
          work: [
            "将 $m = -\\frac{25}{4}$ 代入 $a^2 - a - bc = m$，得 $bc = a^2 - a + \\frac{25}{4}$。",
            "另一方面，由 $b + c = 5$ 得 $c = 5 - b$，故 $bc = b(5 - b) = -b^2 + 5b = -\\left(b - \\frac{5}{2}\\right)^2 + \\frac{25}{4} \\le \\frac{25}{4}$（也可用一元二次方程 $t^2 - 5t + bc = 0$ 的判别式 $\\Delta = 25 - 4bc \\ge 0$ 得出）。",
            "因此 $a^2 - a + \\frac{25}{4} \\le \\frac{25}{4}$，移项化简得 $a^2 - a \\le 0$，即 $a(a - 1) \\le 0$，解得 $0 \\le a \\le 1$。",
            "因为 $a$ 为整数，所以 $a = 0$ 或 $a = 1$。",
            "无论 $a = 0$ 还是 $a = 1$，都有 $a^2 - a = 0$，故 $bc = \\frac{25}{4}$（此时 $b = c = \\frac{5}{2}$，为实数，合题意）。",
            "当 $a = 0$ 时，$abc = 0 \\times \\frac{25}{4} = 0$；当 $a = 1$ 时，$abc = 1 \\times \\frac{25}{4} = \\frac{25}{4}$。",
            "综上，$abc$ 的值为 $0$ 或 $\\frac{25}{4}$。"
          ],
          why: "题目只给了一个等式却要求出定值 $abc$，突破口正是实数 $b, c$ 隐藏的不等关系 $bc \\le \\frac{(b + c)^2}{4}$，加上 $a$ 为整数就能精准锁死 $a$。"
        },
        {
          title: "求解（3）：分解因式并分析奇偶性",
          work: [
            "$m$ 不能为奇数，$m$ 一定是偶数。理由如下：",
            "将已知式变形为 $m = a(a - 1) - bc$。",
            "① 因为 $a$ 是整数，所以 $a$ 与 $a - 1$ 是两个连续整数，必为一奇一偶，因此乘积 $a(a - 1)$ 一定是偶数。",
            "② 因为 $b, c$ 是整数且 $b + c = 5$ 是奇数，所以 $b$ 与 $c$ 的奇偶性必定相反（一奇一偶），因此乘积 $bc$ 也一定是偶数。",
            "两个偶数之差仍为偶数，故 $m = a(a - 1) - bc$ 一定是偶数，不可能为奇数。"
          ],
          why: "把 $a^2 - a$ 提取公因式写成 $a(a - 1)$ 后，连续整数乘积的偶性与和为奇数推出积为偶数立即形成完美呼应。"
        }
      ],
      crux: 2,
      pitfalls: [
        "第（2）问算出 $0 \\le a \\le 1$ 后容易漏掉 $a = 0$ 而只写 $\\frac{25}{4}$，整数区间 $[0, 1]$ 包含两个端点 $0$ 和 $1$。",
        "第（2）问注意题干并未限制 $b, c$ 为整数（只限制 $a$ 为整数），所以 $b = c = \\frac{5}{2}$ 是完全合法的实数解，不能误判无解。"
      ],
      summary: "含实数和为定值 $b + c = s$ 的代数综合题，紧扣 $bc \\le \\frac{s^2}{4}$ 挖掘隐藏不等式，整数奇偶题则优先把 $a^2 - a$ 写成连续整数之积 $a(a - 1)$。"
    },

    "19": {
      answer: "（1）可经 $5$ 次操作化为全为字母 $C$（见解析）；（2）可经有限次操作化为同一种字母（见解析）",
      knowledge: [
        {
          name: "差值的模 $3$ 不变量",
          content: "每次擦去两个不同字母并补上两个第三种字母，三种字母的数量变化分别是 $-1, -1, +2$。注意在模 $3$ 意义下 $+2 \\equiv -1 \\pmod 3$，因此每次操作后三种字母数量之差（如 $x - y$）除以 $3$ 的余数永远不变！只要初始有两个字母数量模 $3$ 同余，就能通过反复操作把它们的差每次缩小 $3$ 直到相等。"
        },
        {
          name: "抽屉原理（鸽巢原理）",
          content: "任意整数除以 $3$ 只有 $0, 1, 2$ 三种余数。若三个数 $x, y, z$ 除以 $3$ 的余数两两不同，则三数之和必满足 $x + y + z \\equiv 0 + 1 + 2 \\equiv 0 \\pmod 3$。因此只要总和不能被 $3$ 整除，就必定至少有两个数模 $3$ 同余！"
        }
      ],
      keys: [
        {
          q: "擦去两个不同的字母并在空出来的位置补上第三个字母",
          m: "每次操作使总数 $x + y + z$ 保持不变，且三种字母数量分别变化 $(-1, -1, +2)$。",
          at: [[1, "$(x, y, z) \\to (x + 2, y - 1, z - 1)$"], [3, "差值 $x - y$ 缩小 $3$"]]
        },
        {
          q: "$x = 2$，$y = 5$，$z = 3$",
          m: "注意 $x = 2$ 与 $y = 5$ 相差 $3$（模 $3$ 同余），只需 $1$ 次操作把 $A, B$ 数量调平为 $(4, 4, 2)$，再消 $4$ 次即全变为 $C$。",
          at: [[1, "初始状态为 $(2, 5, 3)$"]]
        },
        {
          q: "$x + y + z = 2026$",
          m: "因为 $2026 = 3 \\times 675 + 1$ 不能被 $3$ 整除，由抽屉原理必有两个字母数量模 $3$ 同余。",
          at: [[2, "$2026 = 3 \\times 675 + 1$"]]
        },
        {
          goal: true,
          q: "可通过有限次操作使黑板上只有一种字母",
          m: "第（1）问给出显式有限步操作方案；第（2）问给出严格的一般构造方法并证明有限步必终止。"
        }
      ],
      idea: "（1）先观察到 $y - x = 3$，只需擦 $1$ 次 $(B, C)$ 补 $2$ 个 $A$ 就使 $A, B$ 数量相等，再反复擦 $(A, B)$ 补 $2$ 个 $C$ 共 $4$ 次即全化为 $C$；（2）先证 $2026$ 不被 $3$ 整除故必有两个数（不妨设 $x \\ge y$）满足 $x - y = 3k$，再构造“最多 $2$ 步必使 $x - y$ 严格减 $3$”的递推操作，经过 $k$ 轮令两数相等后即可全部转化为第三种字母。",
      steps: [
        {
          title: "证明（1）：给出显式 $5$ 步操作方案",
          work: [
            "用三元数组 $(A, B, C)$ 表示黑板上三种字母的个数，初始状态为 $(2, 5, 3)$。",
            "第 $1$ 步：擦去 $1$ 个 $B$ 和 $1$ 个 $C$，写上 $2$ 个 $A$（即 $(x, y, z) \\to (x + 2, y - 1, z - 1)$），状态变为 $(4, 4, 2)$，此时 $A$ 和 $B$ 的数量相等。",
            "第 $2$～$5$ 步：连续 $4$ 次执行“擦去 $1$ 个 $A$ 和 $1$ 个 $B$，写上 $2$ 个 $C$”，状态依次变化：",
            "$(4, 4, 2) \\to (3, 3, 4) \\to (2, 2, 6) \\to (1, 1, 8) \\to (0, 0, 10)$。",
            "经 $5$ 次操作后，黑板上只剩下 $10$ 个字母 $C$，命题得证。"
          ],
          why: "第（1）问具体数值很小，直接把两个相差为 $3$ 的数先调成相等（$4 = 4$），再一次性全变成第三种字母，简洁明了，同时直接启发出第（2）问的通用思路！"
        },
        {
          title: "证明（2）第一步：用模 $3$ 分析找到同余的一对字母",
          work: [
            "计算 $2026$ 除以 $3$ 的余数：$2026 = 3 \\times 675 + 1$，故 $2026$ 不是 $3$ 的倍数。",
            "反证：若非负整数 $x, y, z$ 除以 $3$ 的余数两两不同，则它们的余数必是 $0, 1, 2$ 的某种排列，从而 $x + y + z \\equiv 0 + 1 + 2 = 3 \\equiv 0 \\pmod 3$，与 $2026$ 不是 $3$ 的倍数矛盾。",
            "因此 $x, y, z$ 中必有两个数除以 $3$ 的余数相同。不妨设 $x \\equiv y \\pmod 3$ 且 $x \\ge y$，则存在非负整数 $k$ 使得 $x - y = 3k$。",
            "（若初始已有两种字母个数均为 $0$，即黑板上本来就只有一种字母，则操作 $0$ 次已满足要求；以下假定至少有两种字母数量大于 $0$。）"
          ],
          why: "先用反证法严格说明为何 $2026$ 保证了必有两数差为 $3$ 的倍数，且排除一开始就只剩一种字母的平凡情形。"
        },
        {
          title: "证明（2）第二步：构造使 $x - y$ 每次减 $3$ 的递推操作",
          work: [
            "只要当前还满足 $x - y = 3k > 0$（即 $k \\ge 1$，且因非单色状态必有 $y + z \\ge 1$），分两种情形把差值 $x - y$ 缩小 $3$：",
            "① 若 $z \\ge 1$：因为 $x \\ge y + 3 \\ge 3 \\ge 1$ 且 $z \\ge 1$，执行 $1$ 次“擦去 $1$ 个 $A$ 和 $1$ 个 $C$，补 $2$ 个 $B$”，状态变为 $(x - 1, y + 2, z - 1)$。各数均非负，且新差值为 $(x - 1) - (y + 2) = (x - y) - 3 = 3(k - 1)$。",
            "② 若 $z = 0$：由当前不止一种字母知 $y \\ge 1$（且 $x \\ge y + 3 \\ge 4$）。先执行 $1$ 次“擦去 $1$ 个 $A$ 和 $1$ 个 $B$，补 $2$ 个 $C$”，状态变为 $(x - 1, y - 1, 2)$，差值仍为 $3k$ 但此时 $C$ 的个数变为 $2 \\ge 1$；再按情形①执行 $1$ 次“擦去 $1$ 个 $A$ 和 $1$ 个 $C$，补 $2$ 个 $B$”，状态变为 $(x - 2, y + 1, 1)$，各数均非负，新差值同样变为 $3(k - 1)$。"
          ],
          why: "分 $z \\ge 1$ 和 $z = 0$ 两种情况讨论，彻底保证每次擦除时被擦字母都至少有 $1$ 个，绝不会出现“不够擦”的漏洞，且每轮最多只需 $2$ 次操作就让 $k$ 严格减 $1$。"
        },
        {
          title: "证明（2）第三步：归零收尾，证明有限次必成单色",
          work: [
            "重复上述操作，最多经过 $k$ 轮（不超过 $2k$ 次操作），必达到某状态 $(x^*, y^*, z^*)$ 满足 $x^* = y^*$（或者中途提前达到只剩一种字母）。",
            "最后连续执行 $x^*$ 次“擦去 $1$ 个 $A$ 和 $1$ 个 $B$，补 $2$ 个 $C$”，状态变为 $(0, 0, 2x^* + z^*) = (0, 0, 2026)$。",
            "此时黑板上只有字母 $C$ 一种字母，且总操作次数不超过 $2k + x^*$（有限次），命题得证。"
          ],
          why: "当 $A$ 和 $B$ 数量拉平为相等后，成对消除 $(A, B)$ 必然在有限步内把两者同时清零，全部转化为 $C$。"
        }
      ],
      crux: 3,
      pitfalls: [
        "在证明第（2）问时，如果直接说“反复擦去 $A$ 和 $C$ 直到 $x = y$”，会忽略 $C$ 可能先被擦完（$z = 0$）而无法继续操作的漏洞；必须像第 3 步那样补上“当 $z = 0$ 时先用一次 $(A, B) \\to 2C$ 造出 $2$ 个 $C$”才算真正严密。",
        "容易忘记先处理“本来就只有一种字母（$y = z = 0$）”的边界情况，导致 $z = 0$ 时误以为一定有 $y \\ge 1$。"
      ],
      summary: "操作不变量证明题的黄金两步走：先找模 $3$ 余数不变找出可配对的两类对象，再设计“步步合法、差值严格递减”的构造算法确保有限步必达目标。"
    }
  }
};
