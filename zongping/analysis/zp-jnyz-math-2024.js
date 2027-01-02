/* 2024年济南一中推荐生考试数学试题 · 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-jnyz-math-2024"] = {
  "q": {
    "1": {
      "answer": "C",
      "knowledge": [
        {
          "name": "幂的运算法则",
          "content": "同底数幂相乘：$a^m \\cdot a^n = a^{m+n}$（指数相加）；同底数幂相除：$a^m \\div a^n = a^{m-n}$（$a \\ne 0$，指数相减）；幂的乘方：$(a^m)^n = a^{mn}$（指数相乘）；积的乘方：$(ab)^n = a^n b^n$（括号内每个因式都要乘方，包括负号与系数）。"
        },
        {
          "name": "平方差公式",
          "content": "$(u + v)(u - v) = u^2 - v^2$。识别时先找相同项 $u$ 和互为相反数的项 $\\pm v$，结果为“相同项的平方减去相反项的平方”。"
        }
      ],
      "keys": [
        {
          "goal": true,
          "q": "下列计算中正确的是",
          "m": "逐项套用幂的运算法则与平方差公式，重点核对指数运算与负号变化。"
        }
      ],
      "idea": "对四个选项分别按同底数幂乘除、幂的乘方、积的乘方以及平方差公式进行标准计算，逐一比对等式右侧的指数与符号即可锁定唯一正确项。",
      "steps": [
        {
          "title": "核对选项 A 与 B 的幂运算",
          "work": [
            "选项 A：先算幂的乘方 $(a^2)^3 = a^{2 \\times 3} = a^6$，再算同底数幂除法：$a^{10} \\div a^6 = a^{10 - 6} = a^4 \\ne a^5$，故 A 错误。",
            "选项 B：同底数幂相乘，底数不变指数相加：$a^3 \\cdot a^3 = a^{3 + 3} = a^6 \\ne a^9$，故 B 错误。"
          ],
          "why": "最常见的失误是把“同底数幂相乘（指数相加）”与“幂的乘方（指数相乘）”混淆，或把 $(a^2)^3$ 误算成 $a^{2+3} = a^5$。"
        },
        {
          "title": "核对选项 C 的积的乘方与选项 D 的平方差公式",
          "work": [
            "选项 C：由积的乘方法则，$(-2a)^3 = (-2)^3 \\cdot a^3 = -8a^3$，与选项一致，正确。",
            "选项 D：在 $(-a + 2)(-a - 2)$ 中，相同项为 $-a$，相反项为 $+2$ 和 $-2$，由平方差公式得 $(-a)^2 - 2^2 = a^2 - 4 \\ne a^2 + 4$，故 D 错误。",
            "综上，计算正确的是选项 C。"
          ],
          "why": "积的乘方要同时把系数 $-2$ 立方得 $-8$；平方差公式的结果一定是两平方相减，不会出现 $+4$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "综上，计算正确的是选项 C。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$(a^2)^3 = a^6$，故 $a^{10} \\div (a^2)^3 = a^{10} \\div a^6 = a^4$，而非 $a^5$（误把 $(a^2)^3$ 算成了 $a^5$）。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "同底数幂相乘应把指数相加：$a^3 \\cdot a^3 = a^{3+3} = a^6$，而非 $a^9$（误把指数相乘了）。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由积的乘方法则，$(-2a)^3 = (-2)^3 \\cdot a^3 = -8a^3$，符号与系数、指数全部正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$(-a + 2)(-a - 2) = (-a)^2 - 2^2 = a^2 - 4$，而非 $a^2 + 4$（平方差公式漏写减号）。"
        }
      ],
      "pitfalls": [
        "做 A 项时容易顺手算成 $a^2$ 的 $3$ 次方等于 $a^{2+3}=a^5$，或者 $10 \\div 2 = 5$；牢记先乘方后乘除。",
        "做 D 项时看到两个括号前面都有负号，容易把 $(-a)^2 - 2^2$ 错写成 $a^2 + 4$。"
      ],
      "summary": "整式与幂的运算辨析题重在分清“相加”与“相乘”的指数规则，以及负号在奇次幂、偶次幂和平方差公式中的精确处理。"
    },
    "2": {
      "answer": "B",
      "knowledge": [
        {
          "name": "无理数的夹逼估值法",
          "content": "对于 $\\sqrt{n}$（$n > 0$），找到夹住 $n$ 的两个相邻完全平方数 $k^2 < n < (k + 1)^2$，开平方即得 $k < \\sqrt{n} < k + 1$。"
        },
        {
          "name": "不等式的基本性质",
          "content": "不等式两边同时加上或减去同一个实数，不等号方向不变；两边同时除以同一个正数，不等号方向不变。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{\\sqrt{5} - 1}{2}$",
          "m": "核心无理数是 $\\sqrt{5}$，先确定 $\\sqrt{5}$ 落在哪两个相邻整数之间，再依次减 $1$、除以 $2$。",
          "at": [
            [
              1,
              "$2 < \\sqrt{5} < 3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "请估计 $\\frac{\\sqrt{5} - 1}{2}$ 的值在",
          "m": "将夹逼不等式逐步变形为 $\\frac{\\sqrt{5} - 1}{2}$ 的上下界，并与四个区间逐一对照。"
        }
      ],
      "idea": "先用完全平方数 $4 < 5 < 9$ 推出 $2 < \\sqrt{5} < 3$，再利用不等式性质两边同时减 $1$ 后除以 $2$，一步夹逼出 $\\frac{1}{2} < \\frac{\\sqrt{5} - 1}{2} < 1$。",
      "steps": [
        {
          "title": "夹逼估计 $\\sqrt{5}$ 的整数范围",
          "work": [
            "因为 $4 < 5 < 9$，而 $\\sqrt{4} = 2$，$\\sqrt{9} = 3$，",
            "对不等式各边取算术平方根，得 $2 < \\sqrt{5} < 3$。"
          ],
          "why": "相邻完全平方数 $2^2 = 4$ 与 $3^2 = 9$ 恰好把 $5$ 夹在中间，是最紧的整数界。"
        },
        {
          "title": "逐步变形得到 $\\frac{\\sqrt{5} - 1}{2}$ 的范围",
          "work": [
            "不等式 $2 < \\sqrt{5} < 3$ 各边同时减去 $1$，得 $1 < \\sqrt{5} - 1 < 2$。",
            "各边同时除以正数 $2$，不等号方向不变，得 $\\frac{1}{2} < \\frac{\\sqrt{5} - 1}{2} < 1$。",
            "因此 $\\frac{\\sqrt{5} - 1}{2}$ 的值在 $\\frac{1}{2}$ 和 $1$ 之间，故选 B。"
          ],
          "why": "也可直接用常用近似值 $\\sqrt{5} \\approx 2.236$ 验证：$\\frac{2.236 - 1}{2} = 0.618$，正好落在 $(0.5, 1)$ 内。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故选 B。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\frac{\\sqrt{5} - 1}{2} \\approx 0.618 > 0.5$，不在 $0$ 和 $\\frac{1}{2}$ 之间。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $2 < \\sqrt{5} < 3$ 推出 $\\frac{1}{2} < \\frac{\\sqrt{5} - 1}{2} < 1$，精确落在 $\\frac{1}{2}$ 和 $1$ 之间。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "因为 $\\sqrt{5} < 3$，所以 $\\frac{\\sqrt{5} - 1}{2} < \\frac{3 - 1}{2} = 1$，不可能大于 $1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\frac{\\sqrt{5} - 1}{2} < 1 < \\frac{3}{2}$，明显不在 $\\frac{3}{2}$ 和 $2$ 之间。"
        }
      ],
      "pitfalls": [
        "部分同学看到 $\\sqrt{5} \\approx 2.236$ 后忘记除以 $2$，把 $\\sqrt{5} - 1 \\approx 1.236$ 误选成 C 项（$1$ 和 $\\frac{3}{2}$ 之间）。",
        "记住黄金分割数 $\\frac{\\sqrt{5} - 1}{2} \\approx 0.618$ 既能快速核对答案，也能帮助检验各类黄金三角形题目。"
      ],
      "summary": "无理式估值一律“先夹根号、再按运算顺序做同向不等式变形”，并可用 $\\sqrt{5} \\approx 2.236$ 交叉验算。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "等可能事件的概率公式",
          "content": "如果一次试验共有 $n$ 种等可能的基本结果，其中事件 $A$ 包含 $m$ 种结果，则 $P(A) = \\frac{m}{n}$。"
        },
        {
          "name": "整数加法的奇偶性规律",
          "content": "奇数 $+$ 奇数 $=$ 偶数，偶数 $+$ 偶数 $=$ 偶数，奇数 $+$ 偶数 $=$ 奇数。因此两数之和为偶数，当且仅当所选两数同为奇数或同为偶数。"
        }
      ],
      "keys": [
        {
          "q": "从 $1$，$2$，$3$，$4$，$5$ 这五个数中任选两个数",
          "m": "五个数互不相同且不放回任选两个，共有 $10$ 种无序组合（其中 $3$ 个奇数、$2$ 个偶数）。",
          "at": [
            [
              1,
              "共有 $10$ 种等可能结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其和为偶数的概率为",
          "m": "筛选出两数同奇或同偶的全部组合，计算所占比例。"
        }
      ],
      "idea": "列举从 $1, 2, 3, 4, 5$ 中任取两数的全部 $10$ 种无序组合，根据“同奇或同偶之和为偶数”直接数出满足条件的 $4$ 种组合，相除即得概率。",
      "steps": [
        {
          "title": "列出全部等可能选法",
          "work": [
            "从 $1, 2, 3, 4, 5$ 五个数中任选两个不同的数（不考虑先后顺序），全部组合依次为：",
            "$(1, 2)$，$(1, 3)$，$(1, 4)$，$(1, 5)$，$(2, 3)$，$(2, 4)$，$(2, 5)$，$(3, 4)$，$(3, 5)$，$(4, 5)$，共有 $10$ 种等可能结果。"
          ],
          "why": "“任选两个数”默认为无放回抽取两个不同的数；若按有序枚举共 $5 \\times 4 = 20$ 种，分子分母同乘 $2$ 概率不变。"
        },
        {
          "title": "统计和为偶数的结果并求概率",
          "work": [
            "五个数中奇数有 $1, 3, 5$（共 $3$ 个），偶数有 $2, 4$（共 $2$ 个）。",
            "两数之和为偶数需要同为奇数或同为偶数：两奇数搭配有 $(1, 3)$、$(1, 5)$、$(3, 5)$ 共 $3$ 种，两偶数搭配有 $(2, 4)$ 共 $1$ 种，合计 $3 + 1 = 4$ 种。",
            "因此所求概率为 $P = \\frac{4}{10} = \\frac{2}{5}$，故选 C。"
          ],
          "why": "按奇偶分类计数既不会漏项，也能推广到更大规模的数字集合。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故选 C。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\frac{4}{5}$ 错误，满足条件的是 $4$ 种而非 $8$ 种（占 $10$ 种的 $\\frac{4}{10} = \\frac{2}{5}$）。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\frac{3}{5} = \\frac{6}{10}$ 实际上是一奇一偶（和为奇数）的概率，看反了奇偶要求。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "和为偶数的组合共 $4$ 种，总组合共 $10$ 种，故概率为 $\\frac{4}{10} = \\frac{2}{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\frac{1}{5} = \\frac{2}{10}$ 遗漏了部分两奇数组合。"
        }
      ],
      "pitfalls": [
        "容易把“和为偶数”错算成“和为奇数”的 $6$ 种组合，误选 B 项 $\\frac{3}{5}$。",
        "不要误按“有放回抽取”计算成总结果 $25$ 种；题干“从五个数中任选两个数”指选取两个不同的数。"
      ],
      "summary": "数字和差奇偶概率题，先把集合分成奇数集与偶数集，再用“同奇同偶和为偶、一奇一偶和为奇”分类计数最稳妥。"
    },
    "4": {
      "answer": "B",
      "knowledge": [
        {
          "name": "三角形三边关系",
          "content": "三角形任意两边之和大于第三边，任意两边之差小于第三边。若已知两边长为 $a, b$，则第三边 $c$ 满足 $|a - b| < c < a + b$。"
        },
        {
          "name": "凸多边形边长存在条件",
          "content": "在平面内，若干条正长度线段能首尾顺次相接围成凸多边形的充要条件是：任意一条边长都严格小于其余各边长之和。对四边形 $a, b, c, d$ 而言，连接一条对角线拆成两个三角形即可直接推出该范围。"
        }
      ],
      "keys": [
        {
          "q": "长分别为 $1$，$2$，$4$，$x$ 的线段，首尾顺次相接组成凸四边形",
          "m": "连接对角线将四边形拆为两个共边三角形，联立三边不等式求出 $x$ 的取值范围。",
          "at": [
            [
              1,
              "$1 < AC < 3$"
            ],
            [
              2,
              "$1 < x < 7$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 可能是",
          "m": "在四个选项中找出落在 $x$ 合法区间内的唯一数值。"
        }
      ],
      "idea": "连接凸四边形的一条对角线 $AC$，将图形分割为边长为 $1, 2, AC$ 的 $\\triangle ABC$ 和边长为 $4, x, AC$ 的 $\\triangle ACD$，利用两三角形三边关系得到 $1 < AC < 3$ 与 $|4 - x| < AC < 4 + x$，从而锁定 $1 < x < 7$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 228.9 240\" width=\"228.9\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><polygon points=\"57.4,145.1 42,99.6 110.1,32\" fill=\"#eff6ff\" fill-opacity=\"0.7\"/><polygon points=\"57.4,145.1 110.1,32 186.9,208\" fill=\"#fff1f2\" fill-opacity=\"0.6\"/><line x1=\"57.4\" y1=\"145.1\" x2=\"110.1\" y2=\"32\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"5,3\"/><text x=\"89.8\" y=\"100.5\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">AC</text><text x=\"44.4\" y=\"152.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"28\" y=\"94.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"111.9\" y=\"17.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">C</text><text x=\"197.6\" y=\"218.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">D</text><polygon points=\"57.4,145.1 42,99.6 110.1,32 186.9,208\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><text x=\"36.4\" y=\"126.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"15\" fill=\"#111827\">1</text><text x=\"66.2\" y=\"55.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"15\" fill=\"#111827\">2</text><text x=\"161.3\" y=\"114.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"15\" fill=\"#111827\">4</text><text x=\"115.6\" y=\"190\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"16\" fill=\"#111827\">x</text></svg>",
          "caption": "连接对角线 $AC$，将凸四边形拆为 $\\triangle ABC$（边长 $1, 2, AC$）与 $\\triangle ACD$（边长 $4, x, AC$）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助对角线 $AC$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "作对角线 $AC$ 并由 $\\triangle ABC$ 限定对角线范围",
          "work": [
            "如图，设凸四边形 $ABCD$ 的四条边依次为 $AB = 1$，$BC = 2$，$CD = 4$，$DA = x$，连接对角线 $AC$。",
            "在 $\\triangle ABC$ 中，由三角形三边关系得 $BC - AB < AC < BC + AB$，即 $2 - 1 < AC < 2 + 1$，所以 $1 < AC < 3$。"
          ],
          "why": "凸四边形的任意一条对角线都完全落在四边形内部，正好把四边形拆成两个共享边 $AC$ 的三角形。"
        },
        {
          "title": "在 $\\triangle ACD$ 中建立关于 $x$ 的不等式并检验选项",
          "work": [
            "在 $\\triangle ACD$ 中，由三角形三边关系得 $CD - AC < DA < CD + AC$（且当 $x > 4$ 时 $x - 4 < AC$）。",
            "结合 $1 < AC < 3$：一方面 $x < 4 + AC < 4 + 3 = 7$；另一方面 $4 < x + AC < x + 3$，即 $x > 1$。综上必有 $1 < x < 7$。",
            "检验 $x = 2$ 的可行性：当 $x = 2$ 时，取对角线 $AC = 2.5 \\in (1, 3)$，此时 $\\triangle ABC$ 三边 $(1, 2, 2.5)$ 与 $\\triangle ACD$ 三边 $(2.5, 4, 2)$ 均满足三边关系，且可以拼成严格凸四边形（例如圆内接四边形，各内角均小于 $180^\\circ$）。",
            "四个选项中只有 $2$ 满足 $1 < x < 7$，故选 B。"
          ],
          "why": "直接用“凸四边形任意一边小于其余三边之和”也可快速得到 $x < 1 + 2 + 4 = 7$ 且 $4 < 1 + 2 + x \\implies x > 1$，二者完全等价。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故选 B。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "当 $x = 1$ 时，$1 + 2 + 1 = 4$，三条短边之和等于最长边 $4$，四条线段只能拉成一条直线，无法围成四边形。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$x = 2$ 满足 $1 < x < 7$，每条边都严格小于其余三边之和，可围成凸四边形。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "当 $x = 7$ 时，$1 + 2 + 4 = 7 = x$，其余三边之和等于 $x$，退化为共线线段，无法围成四边形。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "当 $x = 8$ 时，$1 + 2 + 4 = 7 < 8$，其余三边之和小于最长边 $8$，根本无法首尾相接。"
        }
      ],
      "pitfalls": [
        "容易忘记端点不可取而误选 A（$x = 1$）或 C（$x = 7$）；等号成立时四条线段共线，不能构成四边形。",
        "容易只算 $x < 1 + 2 + 4 = 7$ 而忽略最长边也可能是 $4$（需要 $4 < 1 + 2 + x \\implies x > 1$）。"
      ],
      "summary": "凸四边形四边成图条件为“任意一边严格小于其余三边之和”，等价于用对角线拆分后的两组三角形三边不等式同时有解。"
    },
    "5": {
      "answer": "A",
      "knowledge": [
        {
          "name": "直径所对圆周角定理",
          "content": "直径所对的圆周角是直角（$90^\\circ$）。看到圆中给出直径，优先寻找以直径为斜边的直角三角形。"
        },
        {
          "name": "圆周角定理推论",
          "content": "在同圆或等圆中，同弧或等弧所对的圆周角相等。"
        },
        {
          "name": "三角形外角性质",
          "content": "三角形的一个外角等于与它不相邻的两个内角之和。"
        }
      ],
      "keys": [
        {
          "q": "直径 $AB$",
          "m": "直径所对的圆周角为直角，立刻得到 $\\angle ADB = 90^\\circ$。",
          "at": [
            [
              1,
              "$\\angle ADB = 90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle C = 15^\\circ$",
          "m": "$\\angle C$（即 $\\angle ACD$）与 $\\angle B$（即 $\\angle ABD$）均对同一段劣弧 $\\widehat{AD}$，故 $\\angle B = 15^\\circ$。",
          "at": [
            [
              2,
              "$\\angle ABD = \\angle ACD = 15^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle ADC = 40^\\circ$",
          "m": "与 $\\angle ADB = 90^\\circ$ 相减可得 $\\angle PDB = 50^\\circ$。",
          "at": [
            [
              1,
              "$\\angle PDB = 90^\\circ - 40^\\circ = 50^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $\\angle BPC$ 的度数为",
          "m": "在 $\\triangle PBD$ 中用外角公式直接把 $\\angle PDB$ 与 $\\angle B$ 相加。"
        }
      ],
      "idea": "由直径 $AB$ 立刻得 $\\angle ADB = 90^\\circ$，减去 $\\angle ADC = 40^\\circ$ 得出 $\\angle PDB = 50^\\circ$；再利用同弧 $\\widehat{AD}$ 所对圆周角相等得 $\\angle ABD = \\angle C = 15^\\circ$；最后在 $\\triangle PBD$ 中用外角性质求 $\\angle BPC = 50^\\circ + 15^\\circ = 65^\\circ$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 256 228\" width=\"256\" height=\"228\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><circle cx=\"128\" cy=\"114\" r=\"84\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><path d=\"M 63.7 168 A 84 84 0 0 0 99.3 192.9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><path d=\"M 91.1 187.2 L 96.8 179 L 105 184.7\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M 63.7 84 A 24 24 0 0 0 69.9 83.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M 172.4 76.7 A 26 26 0 0 0 177.4 81.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M 101.1 136.6 A 18 18 0 0 0 82.6 130.8\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"149.3\" y=\"82\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">15°</text><text x=\"73.7\" y=\"102\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">15°</text><text x=\"97.3\" y=\"167.9\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#e11d48\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">50°</text><text x=\"92.3\" y=\"130.2\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"600\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">65°</text><line x1=\"63.7\" y1=\"168\" x2=\"192.3\" y2=\"60\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"63.7\" y1=\"60\" x2=\"99.3\" y2=\"192.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"63.7\" y1=\"168\" x2=\"63.7\" y2=\"60\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"63.7\" y1=\"168\" x2=\"99.3\" y2=\"192.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"192.3\" y1=\"60\" x2=\"99.3\" y2=\"192.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><circle cx=\"128\" cy=\"114\" r=\"2.4\" fill=\"#111827\"/><circle cx=\"87.3\" cy=\"148.2\" r=\"2.2\" fill=\"#111827\"/><text x=\"118\" y=\"106\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">O</text><text x=\"52.9\" y=\"177\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"203.1\" y=\"51\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"52.9\" y=\"51\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">C</text><text x=\"94.5\" y=\"206.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">D</text><text x=\"96.3\" y=\"157.2\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">P</text></svg>",
          "caption": "标注直径所对直角 $\\angle ADB = 90^\\circ$、同弧 $\\widehat{AD}$ 所对等角 $15^\\circ$ 及 $\\triangle PBD$ 的外角 $\\angle BPC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "直角 $\\angle ADB = 90^\\circ$ 及 $\\angle PDB = 50^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "同弧 $\\widehat{AD}$ 所对圆周角 $\\angle C = \\angle B = 15^\\circ$"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "外角 $\\angle BPC = 50^\\circ + 15^\\circ = 65^\\circ$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "利用直径性质求出 $\\angle PDB$",
          "work": [
            "因为 $AB$ 是 $\\odot O$ 的直径，根据直径所对的圆周角是直角，得 $\\angle ADB = 90^\\circ$。",
            "又因为点 $P$ 在直径 $AB$ 与弦 $CD$ 的交点上，射线 $DC$ 位于 $\\angle ADB$ 内部，且已知 $\\angle ADC = 40^\\circ$，",
            "所以 $\\angle PDB = \\angle ADB - \\angle ADC$，即 $\\angle PDB = 90^\\circ - 40^\\circ = 50^\\circ$。"
          ],
          "why": "见直径、找直角，题目已经连好了 $AD$ 和 $BD$，直接读出直角 $\\angle ADB$ 即可拆角。"
        },
        {
          "title": "利用同弧圆周角与三角形外角求出 $\\angle BPC$",
          "work": [
            "在 $\\odot O$ 中，$\\angle ABD$ 与 $\\angle ACD$ 所对的弧都是劣弧 $\\widehat{AD}$，由同弧所对圆周角相等得 $\\angle ABD = \\angle ACD = 15^\\circ$。",
            "在 $\\triangle PBD$ 中，$\\angle BPC$ 是 $\\triangle PBD$ 的外角（点 $C, P, D$ 共线），",
            "由三角形外角性质得 $\\angle BPC = \\angle PDB + \\angle PBD = 50^\\circ + 15^\\circ = 65^\\circ$，故选 A。"
          ],
          "why": "用弧度数交叉检验：$\\widehat{AD} = 2 \\times 15^\\circ = 30^\\circ$，$\\widehat{AC} = 2 \\times 40^\\circ = 80^\\circ$，故 $\\widehat{BC} = 180^\\circ - 80^\\circ = 100^\\circ$，相交弦夹角 $\\angle BPC = \\frac{1}{2}(\\widehat{BC} + \\widehat{AD}) = \\frac{1}{2}(100^\\circ + 30^\\circ) = 65^\\circ$，完全一致。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故选 A。"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $\\angle ADB = 90^\\circ$ 得 $\\angle PDB = 50^\\circ$，由同弧 $\\widehat{AD}$ 得 $\\angle B = 15^\\circ$，外角 $\\angle BPC = 50^\\circ + 15^\\circ = 65^\\circ$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$55^\\circ$ 往往是错把 $\\angle ADC + \\angle C = 40^\\circ + 15^\\circ$ 当成了 $\\angle BPC$，忽略了 $\\angle ADC$ 并不是 $\\triangle PBD$ 的内角。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$60^\\circ$ 计算有误，未能正确应用 $\\angle ADB = 90^\\circ$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$50^\\circ$ 只是 $\\angle PDB$（或 $\\angle CAP$）的度数，漏加了 $\\angle B = 15^\\circ$。"
        }
      ],
      "pitfalls": [
        "最常见错法是直接把两个已知角相加 $40^\\circ + 15^\\circ = 55^\\circ$ 误选 B；实际上 $40^\\circ + 15^\\circ = 55^\\circ$ 是 $\\triangle ACD$ 在顶点 $A$ 处的外角，不是 $\\angle BPC$。",
        "求完 $\\angle PDB = 50^\\circ$ 后忘记再加 $\\angle B = 15^\\circ$ 会误选 D。"
      ],
      "summary": "圆中求相交弦夹角，标准三步走：见直径先标 $90^\\circ$、找同弧转移已知圆周角、最后用三角形外角一步收尾。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "三阶幻方的核心性质：幻和 $= 3 \\times$ 中心数",
          "content": "设三阶幻方的幻和为 $S$、中心数为 $m$。将经过中心格的中间行、中间列、两条对角线这四条线上的数全部相加，和为 $4S$；另一方面，这四条线恰好覆盖全部 $9$ 个格子各 $1$ 次，外加中心格重复了 $3$ 次，故 $4S = 3S + 3m$，从而必有 $S = 3m$。"
        },
        {
          "name": "三阶幻方的对称等和关系",
          "content": "经过中心格的任意一条直线（行、列或对角线）两端对称的两个数之和，恒等于 $2m$（即中心数的 $2$ 倍）。"
        }
      ],
      "keys": [
        {
          "q": "每行、每列、每条对角线上的三个数之和都相等",
          "m": "利用“幻和等于中心数的 $3$ 倍”，由中心数 $-3$ 立即锁定每条线的幻和为 $-9$。",
          "at": [
            [
              1,
              "$S = 3 \\times (-3) = -9$"
            ]
          ]
        },
        {
          "src": "图3",
          "q": "左上角为 $0$，中心格为 $-3$，左下角为 $4$，$a$ 在第一行中间，$b$ 在右下角",
          "m": "顺次沿主对角线求 $b$、沿副对角线求右上角、再沿第一行求 $a$。",
          "at": [
            [
              2,
              "$b = -6$"
            ],
            [
              2,
              "$a = 1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $a + b$ 的值为",
          "m": "将求得的 $a$ 与 $b$ 相加即可。"
        }
      ],
      "idea": "先由三阶幻方核心结论“幻和 $= 3 \\times$ 中心数”算出图3的幻和 $S = 3 \\times (-3) = -9$；再分别利用主对角线求出 $b = -6$，利用副对角线求出右上角为 $-10$，进而沿第一行求出 $a = 1$，相加得 $a + b = -5$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 356 162\" width=\"356\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"20\" y=\"18\" width=\"54\" height=\"42\" fill=\"#f8fafc\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"47\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"600\" fill=\"#111827\">0</text><rect x=\"74\" y=\"18\" width=\"54\" height=\"42\" fill=\"#fef2f2\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"101\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"14\" font-weight=\"600\" fill=\"#e11d48\">a = 1</text><rect x=\"128\" y=\"18\" width=\"54\" height=\"42\" fill=\"#fff7ed\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"155\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"600\" fill=\"#d97706\">-10</text><rect x=\"20\" y=\"60\" width=\"54\" height=\"42\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"47\" y=\"82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"400\" fill=\"#6b7280\">-13</text><rect x=\"74\" y=\"60\" width=\"54\" height=\"42\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"101\" y=\"82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"600\" fill=\"#1d4ed8\">-3</text><rect x=\"128\" y=\"60\" width=\"54\" height=\"42\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"155\" y=\"82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"400\" fill=\"#6b7280\">7</text><rect x=\"20\" y=\"102\" width=\"54\" height=\"42\" fill=\"#f8fafc\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"47\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"600\" fill=\"#111827\">4</text><rect x=\"74\" y=\"102\" width=\"54\" height=\"42\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"101\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"16\" font-weight=\"400\" fill=\"#6b7280\">-7</text><rect x=\"128\" y=\"102\" width=\"54\" height=\"42\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"155\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"14\" font-weight=\"600\" fill=\"#2563eb\">b = -6</text><rect x=\"20\" y=\"18\" width=\"162\" height=\"126\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><text x=\"198\" y=\"42\" font-family=\"SimSun,serif\" font-size=\"13\" fill=\"#e11d48\">行/列/对角线和 = -9</text><text x=\"198\" y=\"76\" font-family=\"SimSun,serif\" font-size=\"13\" fill=\"#1d4ed8\">中心数 = -3</text><text x=\"198\" y=\"98\" font-family=\"SimSun,serif\" font-size=\"13\" fill=\"#1d4ed8\">幻和 = 3×(-3) = -9</text><text x=\"198\" y=\"130\" font-family=\"Times New Roman,serif\" font-size=\"14\" font-weight=\"600\" fill=\"#2563eb\">a + b = 1 + (-6) = -5</text></svg>",
          "caption": "补全图3全部九宫格：先由中心数 $-3$ 定幻和 $-9$，再依次求出 $b = -6$、右上角 $-10$ 及 $a = 1$",
          "legend": [
            {
              "color": "#1d4ed8",
              "style": "solid",
              "label": "中心数 $-3$ 与主对角线求 $b = -6$"
            },
            {
              "color": "#d97706",
              "style": "solid",
              "label": "副对角线过渡格 $-10$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第一行求 $a = 1$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "推导并求出图3的幻和 $S$",
          "work": [
            "设图3三阶幻方的幻和为 $S$。将中间行、中间列及两条对角线这四组数相加，一方面总和为 $4S$；",
            "另一方面，这四组数覆盖了九宫格全部 $9$ 个数各 $1$ 次（三行总和为 $3S$），且中心数 $-3$ 被多算了 $3$ 次，",
            "因此 $4S = 3S + 3 \\times (-3)$，解得 $S = 3 \\times (-3) = -9$。"
          ],
          "why": "“幻和 $= 3 \\times$ 中心数”是三阶幻方的万能钥匙，知道中心数就立刻知道每行每列每对角线的和。"
        },
        {
          "title": "逐格求 $b$ 与 $a$ 并计算 $a + b$",
          "work": [
            "由主对角线（左上 $0$、中心 $-3$、右下 $b$）之和为 $-9$，得 $0 + (-3) + b = -9$，解得 $b = -6$。",
            "由副对角线（左下 $4$、中心 $-3$、右上格）之和为 $-9$，得右上格 $= -9 - 4 - (-3) = -10$。",
            "再由第一行（左上 $0$、中上 $a$、右上 $-10$）之和为 $-9$，得 $0 + a + (-10) = -9$，解得 $a = 1$。",
            "（也可填入其余空格完整校验：左中 $-13$、右中 $7$、中下 $-7$，全部八条线之和均为 $-9$。）",
            "因此 $a + b = 1 + (-6) = -5$，故选 C。"
          ],
          "why": "其实无需算出全部 $9$ 格，只要抓住两条对角线与第一行这三条线就能两步算出 $b$ 和 $a$；还可用三阶幻方“角格等于不相邻两边中格的平均数”交叉验算：$0 = \\frac{7 + (-7)}{2}$，$4 = \\frac{1 + 7}{2}$，$-6 = \\frac{1 + (-13)}{2}$，全部吻合。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "故选 C。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$a = 1, b = -6$，和为 $-5$ 而非 $3$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "错把 $b$ 符号搞反（误算成 $b = 3$）或误以为幻和为 $0$ 才会错选 $4$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "幻和为 $3 \\times (-3) = -9$，解得 $a = 1$，$b = -6$，故 $a + b = -5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若把中心数 $-3$ 当成正数 $3$ 计算符号会完全颠倒，导致错选。"
        }
      ],
      "pitfalls": [
        "忘记三阶幻方可以填入负数，误以为只能填 $1 sim 9$ 而不知所措；题目只要求每行每列每对角线之和相等。",
        "有理数减法符号容易出错，例如把 $-9 - 4 - (-3)$ 错算成 $-16$，务必把减去负数写成加上它的相反数。"
      ],
      "summary": "遇到三阶幻方题，第一时间记牢“幻和 $= 3 \\times$ 中心数”和“过中心两端的数之和 $= 2 \\times$ 中心数”，再沿已知两数的行列或对角线逐步推进即可。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "二次函数的顶点式与顶点坐标",
          "content": "对于二次函数 $y = a(x - h)^2 + k$（$a \\ne 0$），其顶点坐标为 $(h, k)$。由一般式 $y = ax^2 + bx + c$ 可通过配方或公式 $\\left(-\\frac{b}{2a}, \\frac{4ac - b^2}{4a}\\right)$ 直接求得。"
        },
        {
          "name": "参数方程消参求动点轨迹",
          "content": "若动点坐标表示为 $(x(m), y(m))$，要判断动点恒在哪条固定曲线上，只需从横坐标表达式中反解出参数 $m$（用 $x$ 表示），再代入纵坐标表达式即可消去 $m$ 得到轨迹方程。"
        }
      ],
      "keys": [
        {
          "q": "$y = x^2 - 2mx - 2x + 2m^2 + 2m + 2$",
          "m": "将含 $x$ 的一次项合并为 $-2(m + 1)x$，对 $x$ 配方化为顶点式。",
          "at": [
            [
              1,
              "$y = [x - (m + 1)]^2 + m^2 + 1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "的顶点一定在",
          "m": "写出含参数 $m$ 的顶点坐标 $(x, y)$，消去 $m$ 得到关于 $x, y$ 的函数关系式。"
        }
      ],
      "idea": "把抛物线解析式按 $x$ 整理并配方，直接读出顶点坐标为 $(m + 1, m^2 + 1)$；再令 $x = m + 1$ 反解出 $m = x - 1$，代入纵坐标 $y = m^2 + 1$ 消去参数 $m$ 即得 $y = x^2 - 2x + 2$。",
      "steps": [
        {
          "title": "合并同类项并配方法求顶点坐标",
          "work": [
            "将原解析式按 $x$ 的降幂整理：$y = x^2 - 2(m + 1)x + 2m^2 + 2m + 2$。",
            "对前两项配方（加上再减去 $(m + 1)^2$）：",
            "$y = [x - (m + 1)]^2 - (m + 1)^2 + 2m^2 + 2m + 2 = [x - (m + 1)]^2 - (m^2 + 2m + 1) + 2m^2 + 2m + 2$",
            "化简常数部分，得 $y = [x - (m + 1)]^2 + m^2 + 1$。",
            "因此不论 $m$ 取何值，抛物线的顶点坐标都是 $(m + 1, m^2 + 1)$。"
          ],
          "why": "一次项系数 $-2(m + 1)$ 恰好带有因子 $2$，配方法比硬套 $\\frac{4ac - b^2}{4a}$ 更快、更不易出错。"
        },
        {
          "title": "消去参数 $m$ 求顶点所在曲线方程",
          "work": [
            "设顶点坐标为 $(x, y)$，则 $\\begin{cases} x = m + 1 \\\\ y = m^2 + 1 \\end{cases}$。",
            "由第一个式子解得 $m = x - 1$，代入第二个式子消去 $m$：",
            "$y = (x - 1)^2 + 1 = x^2 - 2x + 1 + 1 = x^2 - 2x + 2$。",
            "特值检验：取 $m = 0$ 得顶点 $(1, 1)$，取 $m = 1$ 得顶点 $(2, 2)$，取 $m = -1$ 得顶点 $(0, 2)$，三点均满足 $y = x^2 - 2x + 2$，故选 D。"
          ],
          "why": "把 $m$ 看成中间桥梁，用 $x$ 替换 $m$ 就能得到对一切实数 $m$ 恒成立的轨迹方程；选择题也可以用 $m = 0, 1, -1$ 三个特值快速检验排除 A、B、C。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故选 D。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "取 $m = 1$ 时顶点为 $(2, 2)$，代入 $y = x^2$ 得 $2 \\ne 4$，不成立。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "取 $m = 0$ 时顶点为 $(1, 1)$，代入 $y = 2x$ 得 $1 \\ne 2$，不成立。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "取 $m = 0$ 时顶点为 $(1, 1)$，代入 $y = x^2 + 1$ 得 $1 \\ne 2$，不成立。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "顶点为 $(m + 1, m^2 + 1)$，消去 $m$ 恒满足 $y = (x - 1)^2 + 1 = x^2 - 2x + 2$。"
        }
      ],
      "pitfalls": [
        "合并一次项时容易漏掉 $-2x$，误把一次项系数当成 $-2m$，算错横坐标为 $m$ 从而误选 C 项 $y = x^2 + 1$。",
        "配方减去 $(m + 1)^2$ 时忘记加括号导致符号出错，把 $-(m^2 + 2m + 1)$ 算成 $-m^2 + 2m + 1$。"
      ],
      "summary": "含参抛物线顶点轨迹题标准两步：先对 $x$ 配方写出顶点 $(h(m), k(m))$，再由 $h(m) = x$ 反解 $m$ 代入 $y = k(m)$ 消参。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "利用已知点消去一次函数与二次函数的公共参数",
          "content": "当直线 $y_1 = ax + b$ 与抛物线 $y_2 = ax^2 + bx$ 共用系数 $a, b$ 时，由直线过定点 $(-4, 0)$ 可得 $b = 4a$，从而把两条曲线同时写成只含单一系数 $a$ 的因式分解形式，所有几何特征立刻一目了然。"
        },
        {
          "name": "函数图象上下位置与不等式解集的对应关系",
          "content": "比较 $y_1$ 与 $y_2$ 的大小等价于判断差值 $y_2 - y_1$ 的符号；图象上某区间内位于上方的曲线对应的函数值更大。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y_1 = ax + b$ 经过点 $(-4, 0)$",
          "m": "代入得 $-4a + b = 0$，即 $b = 4a$，可将 $y_1, y_2$ 全部用 $a$ 表示。",
          "at": [
            [
              1,
              "$b = 4a$"
            ]
          ]
        },
        {
          "q": "且 $a \\ne 0$",
          "m": "保证抛物线存在、对称轴有意义，且方程 $a(x + 4)(x - 1) = 0$ 可以直接约去 $a$。",
          "at": [
            [
              2,
              "因为 $a \\ne 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确的结论是",
          "m": "逐一验证结论 ①②③④ 的真假并核对选项组合。"
        }
      ],
      "idea": "先由直线过 $(-4, 0)$ 得到 $b = 4a$，将两个解析式同时改写为 $y_1 = a(x + 4)$ 与 $y_2 = ax(x + 4)$；接着直接读出对称轴、与 $x$ 轴交点、联立交点方程的根，并由 $y_2 - y_1 = a(x + 4)(x - 1)$ 判断 $a > 0$ 时区间外的大小关系。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 310 225\" width=\"310\" height=\"225\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"18\" y=\"16\" width=\"59\" height=\"193\" fill=\"#eff6ff\" fill-opacity=\"0.7\"/><rect x=\"237\" y=\"16\" width=\"55\" height=\"193\" fill=\"#eff6ff\" fill-opacity=\"0.7\"/><line x1=\"18\" y1=\"138\" x2=\"296\" y2=\"138\" stroke=\"#374151\" stroke-width=\"1.3\"/><polygon points=\"296,138 289,134.5 289,141.5\" fill=\"#374151\"/><line x1=\"205\" y1=\"211\" x2=\"205\" y2=\"14\" stroke=\"#374151\" stroke-width=\"1.3\"/><polygon points=\"205,14 201.5,21 208.5,21\" fill=\"#374151\"/><line x1=\"141\" y1=\"18\" x2=\"141\" y2=\"209\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polyline points=\"41.8,56.7 45,65.5 48.2,74.1 51.4,82.3 54.6,90.3 57.8,98 61,105.4 64.2,112.5 67.4,119.3 70.6,125.8 73.8,132.1 77,138 80.2,143.7 83.4,149 86.6,154.1 89.8,158.9 93,163.4 96.2,167.6 99.4,171.5 102.6,175.1 105.8,178.5 109,181.5 112.2,184.3 115.4,186.7 118.6,188.9 121.8,190.8 125,192.4 128.2,193.7 131.4,194.7 134.6,195.4 137.8,195.9 141,196 144.2,195.9 147.4,195.4 150.6,194.7 153.8,193.7 157,192.4 160.2,190.8 163.4,188.9 166.6,186.7 169.8,184.3 173,181.5 176.2,178.5 179.4,175.1 182.6,171.5 185.8,167.6 189,163.4 192.2,158.9 195.4,154.1 198.6,149 201.8,143.7 205,138 208.2,132.1 211.4,125.8 214.6,119.3 217.8,112.5 221,105.4 224.2,98 227.4,90.3 230.6,82.3 233.8,74.1 237,65.5 240.2,56.7 243.4,47.5 246.6,38.1 249.8,28.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"38.6\" y1=\"155.4\" x2=\"275.4\" y2=\"48.1\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"77\" cy=\"138\" r=\"3.2\" fill=\"#059669\"/><circle cx=\"237\" cy=\"65.5\" r=\"3.2\" fill=\"#059669\"/><circle cx=\"205\" cy=\"138\" r=\"2.8\" fill=\"#2563eb\"/><line x1=\"237\" y1=\"65.5\" x2=\"237\" y2=\"138\" stroke=\"#059669\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/><text x=\"298\" y=\"153\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" fill=\"#111827\">x</text><text x=\"212\" y=\"22\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" fill=\"#111827\">y</text><text x=\"210\" y=\"152\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#111827\">O</text><text x=\"69\" y=\"153\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">-4</text><text x=\"133\" y=\"153\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#6b7280\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">-2</text><text x=\"241\" y=\"153\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">1</text><text x=\"145\" y=\"28\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"12\" fill=\"#6b7280\">x = -2</text><text x=\"51.4\" y=\"59.7\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">y₂</text><text x=\"253\" y=\"69.8\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">y₁</text><text x=\"54.6\" y=\"193.1\" font-family=\"SimSun,serif\" font-size=\"11\" fill=\"#1d4ed8\">y₂ &gt; y₁</text><text x=\"240.2\" y=\"193.1\" font-family=\"SimSun,serif\" font-size=\"11\" fill=\"#1d4ed8\">y₂ &gt; y₁</text></svg>",
          "caption": "以 $a > 0$ 为例绘出直线 $y_1 = a(x + 4)$ 与抛物线 $y_2 = ax(x + 4)$：在 $x < -4$ 或 $x > 1$ 的蓝色区域内，抛物线在直线上方，即 $y_2 > y_1$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "抛物线 $y_2 = ax(x + 4)$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "直线 $y_1 = a(x + 4)$"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "两交点横坐标 $x_1 = -4$，$x_2 = 1$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "由定点关系消去 $b$ 并检验结论 ① 和 ②",
          "work": [
            "将 $(-4, 0)$ 代入 $y_1 = ax + b$，得 $-4a + b = 0$，即 $b = 4a$。",
            "由此把两函数改写为 $y_1 = a(x + 4)$ 和 $y_2 = ax^2 + 4ax = ax(x + 4)$（$a \\ne 0$）。",
            "检验 ①：抛物线 $y_2 = ax^2 + 4ax$ 的对称轴为直线 $x = -\\frac{4a}{2a} = -2$，故结论 ① 正确。",
            "检验 ②：令 $y_2 = 0$，即 $ax(x + 4) = 0$。因为 $a \\ne 0$，解得 $x = 0$ 或 $x = -4$，即抛物线恒与 $x$ 轴交于 $(0, 0)$ 与 $(-4, 0)$ 两个不同交点，故结论 ② 正确。"
          ],
          "why": "消元得到 $b = 4a$ 后，整个函数族的所有零点和对称轴都与 $a$ 无关，是固定不变的。"
        },
        {
          "title": "联立方程检验结论 ③ 和 ④",
          "work": [
            "检验 ③：方程 $ax^2 + bx = ax + b$ 即 $ax(x + 4) = a(x + 4)$，移项提公因式得 $a(x + 4)(x - 1) = 0$。",
            "因为 $a \\ne 0$，解得 $x_1 = -4$，$x_2 = 1$，故结论 ③ 正确。",
            "检验 ④：计算 $y_2 - y_1 = a(x + 4)(x - 1)$。当 $a > 0$ 且 $x < -4$ 或 $x > 1$ 时，$(x + 4)$ 与 $(x - 1)$ 同号，所以 $(x + 4)(x - 1) > 0$，从而 $y_2 - y_1 > 0$，即 $y_2 > y_1$（而不是 $y_1 > y_2$），故结论 ④ 错误。",
            "综上，正确的结论是 ①②③，故选 B。"
          ],
          "why": "开口向上的抛物线在两交点外侧一定升到直线上方，因此 $y_2 > y_1$；只有在两交点之间 $-4 < x < 1$ 时才有 $y_1 > y_2$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故选 B。"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "结论 ④ 错误：当 $a > 0$ 且 $x < -4$ 或 $x > 1$ 时，$y_2 - y_1 = a(x + 4)(x - 1) > 0$，应为 $y_2 > y_1$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "结论 ①、②、③ 均严格成立，结论 ④ 不等号方向写反，故正确结论为 ①②③。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了正确的结论 ①（对称轴 $x = -\\frac{b}{2a} = -\\frac{4a}{2a} = -2$ 一定成立）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏掉了正确的 ②③，且误选了错误的 ④。"
        }
      ],
      "pitfalls": [
        "看结论 ④ 时容易把 $y_1$ 和 $y_2$ 的角标看混，以为开口向上时两交点外侧是 $y_1 > y_2$ 而错选 A；务必先写清 $y_2$ 是抛物线、$y_1$ 是直线，再作差比较。",
        "解方程 $ax(x + 4) = a(x + 4)$ 时切忌两边直接约去 $(x + 4)$ 而丢掉根 $x_1 = -4$，应移项因式分解。"
      ],
      "summary": "同参一次与二次函数综合题，优先用一个定点条件把 $b$ 用 $a$ 表示并因式分解，再结合草图和作差法即可无误判断全部结论。"
    },
    "9": {
      "answer": "$3.6$",
      "knowledge": [
        {
          "name": "圆锥侧面展开图的等量关系",
          "content": "将圆锥沿一条母线剪开展平，侧面是一个以圆锥母线长 $l$ 为半径的扇形，且扇形的弧长等于圆锥底面圆的周长，即 $2\\pi r = \\frac{n\\pi l}{180}$，化简得常用快捷公式 $r = \\frac{n}{360} l$（其中 $n^\\circ$ 为展开扇形圆心角）。"
        }
      ],
      "keys": [
        {
          "q": "圆心角为 $108^\\circ$，半径为 $12\\text{ cm}$ 的扇形",
          "m": "给出展开扇形的圆心角 $n = 108$ 和半径（即圆锥母线长）$l = 12\\text{ cm}$，可立即算出扇形弧长。",
          "at": [
            [
              1,
              "$L = \\frac{108\\pi \\times 12}{180} = \\frac{3\\pi \\times 12}{5} = \\frac{36\\pi}{5}\\text{ cm}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则该圆锥的底面圆的半径为",
          "m": "令扇形弧长等于底面圆周长 $2\\pi r$，解出 $r$。"
        }
      ],
      "idea": "抓住圆锥展开后的核心不变量——“底面圆周长等于侧面展开扇形的弧长”，列方程 $2\\pi r = \\frac{108\\pi \\times 12}{180}$ 约去 $\\pi$ 直接求得 $r = 3.6$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 360 180\" width=\"360\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><path d=\"M 218 32 L 312.2 59 A 98 98 0 0 1 163.2 113.2 Z\" fill=\"#fff1f2\" fill-opacity=\"0.65\"/><line x1=\"72\" y1=\"24\" x2=\"28\" y2=\"140\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"72\" y1=\"24\" x2=\"116\" y2=\"140\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"72\" y1=\"24\" x2=\"72\" y2=\"140\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"72\" y1=\"140\" x2=\"116\" y2=\"140\" stroke=\"#059669\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><path d=\"M 28 140 A 44 13 0 0 1 116 140\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><path d=\"M 28 140 A 44 13 0 0 0 116 140\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><text x=\"92\" y=\"135\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#059669\">r</text><text x=\"102\" y=\"82\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">l = 12</text><line x1=\"218\" y1=\"32\" x2=\"312.2\" y2=\"59\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"218\" y1=\"32\" x2=\"163.2\" y2=\"113.2\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M 312.2 59 A 98 98 0 0 1 163.2 113.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><path d=\"M 239.1 38.1 A 22 22 0 0 1 205.7 50.2\" fill=\"none\" stroke=\"#374151\" stroke-width=\"1.3\"/><text x=\"231\" y=\"67.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman,serif\" font-size=\"13\" fill=\"#111827\">108°</text><text x=\"273.1\" y=\"37.5\" font-family=\"Times New Roman,serif\" font-size=\"13\" fill=\"#2563eb\">12 cm</text><text x=\"72\" y=\"168\" text-anchor=\"middle\" font-family=\"SimSun,serif\" font-size=\"12\" fill=\"#e11d48\">底面周长 2πr</text><text x=\"244\" y=\"168\" text-anchor=\"middle\" font-family=\"SimSun,serif\" font-size=\"12\" fill=\"#e11d48\">弧长 = (108°/360°)·2π·12</text></svg>",
          "caption": "圆锥侧面展开对应关系：红色底面圆周长 $2\\pi r$ 与红色扇形弧长完全相等，蓝色母线长 $l = 12\\text{ cm}$ 对应扇形半径",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "底面圆周长 $=$ 展开扇形弧长"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "圆锥母线长 $l =$ 扇形半径 $12\\text{ cm}$"
            },
            {
              "color": "#059669",
              "style": "dash",
              "label": "待求底面圆半径 $r$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "计算侧面展开扇形的弧长",
          "work": [
            "侧面展开扇形的圆心角 $n = 108^\\circ$，半径（即圆锥母线长）$l = 12\\text{ cm}$。",
            "由弧长公式，扇形的弧长为 $L = \\frac{108\\pi \\times 12}{180} = \\frac{3\\pi \\times 12}{5} = \\frac{36\\pi}{5}\\text{ cm}$。"
          ],
          "why": "约分时先用 $36$ 同时约去 $108$ 和 $180$，直接化简成 $\\frac{3}{5}$，运算量极小。"
        },
        {
          "title": "由“弧长 $=$ 底面周长”求底面半径 $r$",
          "work": [
            "设该圆锥底面圆的半径为 $r\\text{ cm}$，因为底面圆周长等于展开扇形的弧长，所以 $2\\pi r = \\frac{36\\pi}{5}$。",
            "两边同时除以 $2\\pi$，解得 $r = \\frac{18}{5} = 3.6$（$\\text{cm}$）。",
            "因此该圆锥底面圆的半径为 $3.6\\text{ cm}$（填空处填 $3.6$）。"
          ],
          "why": "也可用推论公式 $r = \\frac{n}{360} l = \\frac{108}{360} \\times 12 = 0.3 \\times 12 = 3.6$ 一步验算。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "解得 $r = \\frac{18}{5} = 3.6$（$\\text{cm}$）。"
      ],
      "pitfalls": [
        "容易把弧长公式 $\\frac{n\\pi l}{180}$ 错记成扇形面积公式 $\\frac{n\\pi l^2}{360}$，或者忘了底面周长是 $2\\pi r$ 漏除以 $2$ 误填 $7.2$。",
        "题目横线后面已经给出单位 $\\text{cm}$，填写纯数值 $3.6$（或 $\\frac{18}{5}$）即可。"
      ],
      "summary": "圆锥展开计算死守“弧长 $=$ 底面周长”，直接套用 $\\frac{r}{l} = \\frac{n}{360}$ 既快又准。"
    },
    "10": {
      "answer": "$x > -5$ 且 $x \\ne -1$",
      "knowledge": [
        {
          "name": "函数自变量取值范围（定义域）的常见限制",
          "content": "① 分式的分母不能为 $0$；② 二次根式（偶次根式）的被开方数必须大于等于 $0$；③ 当二次根式位于分母位置时，被开方数必须严格大于 $0$；④ 若表达式由多项组合而成，必须同时满足每一项的限制条件（取交集）。"
        }
      ],
      "keys": [
        {
          "src": "函数解析式",
          "q": "$\\frac{2x}{\\sqrt{5 + x}}$",
          "m": "二次根式在分母中，要求被开方数严格大于 $0$，即 $5 + x > 0$。",
          "at": [
            [
              1,
              "$5 + x > 0$"
            ]
          ]
        },
        {
          "src": "函数解析式",
          "q": "$\\frac{3}{x + 1}$",
          "m": "分式分母不能为零，要求 $x + 1 \\ne 0$。",
          "at": [
            [
              1,
              "$x + 1 \\ne 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "自变量 $x$ 的取值范围是",
          "m": "求两个限制条件的公共部分。"
        }
      ],
      "idea": "逐项检查函数中使解析式有意义的条件：第一项分母含二次根式需要 $5 + x > 0$，第二项分母需要 $x + 1 \\ne 0$，分别解出后合并取交集。",
      "steps": [
        {
          "title": "分别列出两项分式与根式的限制条件",
          "work": [
            "要使 $\\frac{2x}{\\sqrt{5 + x}}$ 有意义，被开方数需非负且分母不为 $0$，故 $5 + x > 0$，解得 $x > -5$。",
            "要使 $\\frac{3}{x + 1}$ 有意义，分母不能为 $0$，故 $x + 1 \\ne 0$，解得 $x \\ne -1$。"
          ],
          "why": "因为 $\\sqrt{5 + x}$ 位于分母位置，若 $5 + x = 0$ 会导致分母为 $0$，所以必须写严格大于号 $>$ 而不能写 $\\ge$。"
        },
        {
          "title": "合并条件得出自变量取值范围",
          "work": [
            "因为 $-1 > -5$，点 $x = -1$ 恰好落在区间 $x > -5$ 内部，所以 $x \\ne -1$ 必须显式保留。",
            "综上，自变量 $x$ 的取值范围是 $x > -5$ 且 $x \\ne -1$。"
          ],
          "why": "写定义域时务必检验被挖去的点是否落在不等式区间内：若在区间内则必须写“且 $x \\ne$ 该点”，若不在区间内则可自动省略。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "自变量 $x$ 的取值范围是 $x > -5$ 且 $x \\ne -1$。"
      ],
      "pitfalls": [
        "最常见失误是看到 $\\sqrt{5 + x}$ 就习惯性写成 $x \\ge -5$，忘记了它在分母上不能等于 $0$。",
        "把“且”错写成“或”会导致逻辑错误（$x > -5$ 或 $x \\ne -1$ 涵盖了一切实数），两个限制条件必须同时成立，应用“且”。"
      ],
      "summary": "求复合函数定义域按“根号内非负、分母不为零、根号在分母则严格为正”逐项列式，最后取交集并用“且”连接。"
    },
    "11": {
      "answer": "$\\frac{\\sqrt{3} - 1}{2}$",
      "knowledge": [
        {
          "name": "齐次分式方程的比值换元法",
          "content": "当方程各项关于 $m, n$ 具有相同的次数（本题各项均为 $-1$ 次），且只要求比值 $\\frac{n}{m}$ 时，方程两边同乘 $m$ 后令 $t = \\frac{n}{m}$，即可消去双变量，直接化为关于 $t$ 的一元方程。"
        },
        {
          "name": "根据已知不等条件对二次方程的根进行取舍",
          "content": "由 $m > n > 0$ 可直接推出比值满足 $0 < \\frac{n}{m} < 1$，解出两个根后必须据此舍去不合题意的根，同时检验分母不为 $0$。"
        }
      ],
      "keys": [
        {
          "q": "$m > n > 0$",
          "m": "既保证分母 $m, n, n - m$ 全部非零，又把目标比值 $t = \\frac{n}{m}$ 限定在区间 $(0, 1)$ 内。",
          "at": [
            [
              1,
              "$0 < t < 1$"
            ],
            [
              2,
              "因为 $0 < t < 1$"
            ]
          ]
        },
        {
          "q": "$\\frac{2}{m} + \\frac{1}{n} + \\frac{3}{n - m} = 0$",
          "m": "两边同乘 $m$ 后令 $t = \\frac{n}{m}$，转化为关于 $t$ 的分式方程再通分化整。",
          "at": [
            [
              1,
              "$2 + \\frac{1}{t} + \\frac{3}{t - 1} = 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $\\frac{n}{m} =$",
          "m": "解出符合 $0 < t < 1$ 的唯一正根。"
        }
      ],
      "idea": "设 $t = \\frac{n}{m}$，由 $m > n > 0$ 知 $0 < t < 1$；把原方程两边同乘 $m$ 化为 $2 + \\frac{1}{t} + \\frac{3}{t - 1} = 0$，去分母整理成一元二次方程 $2t^2 + 2t - 1 = 0$，用求根公式解出 $t$ 后按 $0 < t < 1$ 舍去负根。",
      "steps": [
        {
          "title": "设比值 $t = \\frac{n}{m}$ 并将方程化为一元二次方程",
          "work": [
            "设 $t = \\frac{n}{m}$。因为 $m > n > 0$，所以 $0 < t < 1$（且 $t \\ne 0$，$t - 1 \\ne 0$）。",
            "将已知方程 $\\frac{2}{m} + \\frac{1}{n} + \\frac{3}{n - m} = 0$ 两边同时乘以正数 $m$，得 $2 + \\frac{m}{n} + \\frac{3m}{n - m} = 0$，即 $2 + \\frac{1}{t} + \\frac{3}{t - 1} = 0$。",
            "两边同乘最简公分母 $t(t - 1)$，去分母得 $2t(t - 1) + (t - 1) + 3t = 0$。",
            "展开合并同类项：$2t^2 - 2t + t - 1 + 3t = 0$，整理得 $2t^2 + 2t - 1 = 0$。"
          ],
          "why": "也可以直接对原方程同乘 $mn(n - m)$ 得 $2n(n - m) + m(n - m) + 3mn = 0 \\implies 2n^2 + 2mn - m^2 = 0$，再同除以 $m^2$，结果完全一致。"
        },
        {
          "title": "用求根公式求解并按范围取舍",
          "work": [
            "对于 $2t^2 + 2t - 1 = 0$，判别式 $\\Delta = 2^2 - 4 \\times 2 \\times (-1) = 4 + 8 = 12$。",
            "由求根公式得 $t = \\frac{-2 \\pm \\sqrt{12}}{4} = \\frac{-2 \\pm 2\\sqrt{3}}{4} = \\frac{-1 \\pm \\sqrt{3}}{2}$。",
            "因为 $0 < t < 1$，而 $\\frac{-1 - \\sqrt{3}}{2} < 0$ 不合题意应舍去；又 $1 < \\sqrt{3} < 2$，故 $0 < \\frac{\\sqrt{3} - 1}{2} < \\frac{1}{2} < 1$，符合条件且分母均不为 $0$。",
            "因此 $\\frac{n}{m} = \\frac{\\sqrt{3} - 1}{2}$。"
          ],
          "why": "验证：取 $m = 2$，$n = \\sqrt{3} - 1$，则 $\\frac{2}{2} + \\frac{1}{\\sqrt{3} - 1} + \\frac{3}{\\sqrt{3} - 3} = 1 + \\frac{\\sqrt{3} + 1}{2} - \\frac{\\sqrt{3} + 3}{2} = 0$，完全正确。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "因此 $\\frac{n}{m} = \\frac{\\sqrt{3} - 1}{2}$。"
      ],
      "pitfalls": [
        "第三项分母是 $n - m$（不是 $m - n$），通分时极易把符号搞反成 $\\frac{3}{1 - t}$，导致方程错写成 $2t^2 - 4t - 1 = 0$。",
        "解出 $t = \\frac{-1 \\pm \\sqrt{3}}{2}$ 后漏掉检验 $m > n > 0$ 的条件，把两个根都填进空格会扣分。"
      ],
      "summary": "见到仅含两个字母且每项次数相同的齐次方程求比值，直接设 $t = \\frac{n}{m}$ 化为一元二次方程，并牢记根据大小关系筛根。"
    },
    "12": {
      "answer": "$8$",
      "knowledge": [
        {
          "name": "配凑加 $1$ 因式分解恒等式",
          "content": "形如 $xy + x + y$ 的代数式只要补上常数 $1$，就能立即分解为两个一次因式的乘积：$xy + x + y + 1 = x(y + 1) + (y + 1) = (x + 1)(y + 1)$。这是竞赛与推荐生招生考试中的高频代数变形。"
        },
        {
          "name": "轮换对称乘积的整体开方",
          "content": "已知两两乘积 $PQ = A, QR = B, RP = C$ 时，把三式相乘立得 $(PQR)^2 = ABC$，再结合正负号直接开方求 $PQR$，无需费力单求每个字母。"
        }
      ],
      "keys": [
        {
          "q": "$ab + a + b = bc + b + c = ac + a + c = 3$",
          "m": "每个式子两边同加 $1$ 即可直接因式分解出 $(a + 1)(b + 1)$ 等因式。",
          "at": [
            [
              1,
              "$(a + 1)(b + 1) = 4$"
            ]
          ]
        },
        {
          "q": "正数 $a$、$b$、$c$",
          "m": "确保 $a + 1 > 0, b + 1 > 0, c + 1 > 0$，从而乘积必为正数，开平方时取正值。",
          "at": [
            [
              2,
              "$(a + 1)(b + 1)(c + 1) > 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $(a + 1)(b + 1)(c + 1)$ 的值为",
          "m": "将三个两两乘积相乘后直接开算术平方根。"
        }
      ],
      "idea": "观察所求目标是 $(a + 1)(b + 1)(c + 1)$，将已知连等式两边同时加 $1$ 即可配凑出 $(a + 1)(b + 1) = (b + 1)(c + 1) = (c + 1)(a + 1) = 4$；三式相乘得 $[(a + 1)(b + 1)(c + 1)]^2 = 64$，由正数条件开方得 $8$。",
      "steps": [
        {
          "title": "两边同加 $1$ 实现分组因式分解",
          "work": [
            "在已知等式 $ab + a + b = 3$ 两边同时加上 $1$，得 $ab + a + b + 1 = 4$，分组因式分解即 $(a + 1)(b + 1) = 4$。",
            "按同样方式对 $bc + b + c = 3$ 两边加 $1$，得 $bc + b + c + 1 = (b + 1)(c + 1) = 4$。",
            "对 $ac + a + c = 3$ 两边加 $1$，得 $ac + a + c + 1 = (a + 1)(c + 1) = 4$。"
          ],
          "why": "补上 $1$ 以后立刻把加法结构变成了与目标完全一致的乘法因式 $(a + 1)$、$(b + 1)$、$(c + 1)$。"
        },
        {
          "title": "三式相乘并结合正数条件开方",
          "work": [
            "将上述三式左右两边分别相乘：",
            "$(a + 1)(b + 1) \\cdot (b + 1)(c + 1) \\cdot (a + 1)(c + 1) = 4 \\times 4 \\times 4 = 64$，",
            "即 $[(a + 1)(b + 1)(c + 1)]^2 = 64$。",
            "因为 $a, b, c$ 均为正数，所以 $a + 1 > 1$，$b + 1 > 1$，$c + 1 > 1$，从而 $(a + 1)(b + 1)(c + 1) > 0$。",
            "两边开算术平方根，得 $(a + 1)(b + 1)(c + 1) = \\sqrt{64} = 8$。"
          ],
          "why": "本题其实也可由对称性直接解出唯一正数解 $a = b = c = 1$，代入 $(1 + 1)^3 = 8$ 验证无误；而整体相乘开方即使三个常数不相等（例如分别等于 $3, 5, 11$）同样适用。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$(a + 1)(b + 1)(c + 1) = \\sqrt{64} = 8$。"
      ],
      "pitfalls": [
        "若没有“正数 $a, b, c$”的条件，$[(a + 1)(b + 1)(c + 1)]^2 = 64$ 原本有 $\\pm 8$ 两个解（如 $a = b = c = -3$ 时乘积为 $-8$），解题时务必写明因 $a, b, c > 0$ 而取正值。",
        "不要直接展开 $(a + 1)(b + 1)(c + 1) = abc + ab + bc + ca + a + b + c + 1$ 硬凑，既繁琐又难以单独处理 $abc$。"
      ],
      "summary": "见到 $ab + a + b$ 立即条件反射补 $1$ 化为 $(a + 1)(b + 1)$；见到轮换两两乘积求三元总乘积，直接三式相乘开平方。"
    },
    "13": {
      "answer": "$13.8$",
      "knowledge": [
        {
          "name": "仰角与俯角的概念",
          "content": "视线在水平线上方时，视线与水平线的夹角叫做仰角；视线在水平线下方时，视线与水平线的夹角叫做俯角。两者均以过观测点的水平线为基准边。"
        },
        {
          "name": "特殊锐角三角函数值",
          "content": "$\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$，$\\tan 60^\\circ = \\sqrt{3}$。在直角三角形中，已知一条直角边和锐角，利用 $\\text{对边} = \\text{邻边} \\times \\tan\\alpha$ 可迅速求出另一条直角边。"
        }
      ],
      "keys": [
        {
          "q": "顶部 $B$ 的仰角为 $30^\\circ$",
          "m": "在 $\\text{Rt}\\triangle ABD$ 中 $\\angle BAD = 30^\\circ$，得 $BD = AD \\cdot \\tan 30^\\circ$。",
          "at": [
            [
              1,
              "$BD = 2\\sqrt{3}\\text{ m}$"
            ]
          ]
        },
        {
          "q": "底部 $C$ 的俯角为 $60^\\circ$",
          "m": "在 $\\text{Rt}\\triangle ACD$ 中 $\\angle CAD = 60^\\circ$，得 $CD = AD \\cdot \\tan 60^\\circ$。",
          "at": [
            [
              1,
              "$CD = 6\\sqrt{3}\\text{ m}$"
            ]
          ]
        },
        {
          "q": "水平距离 $AD$ 为 $6\\text{ m}$",
          "m": "水平线 $AD$ 垂直于铅直旗杆 $BC$，是两个直角三角形的公共邻边。",
          "at": [
            [
              1,
              "$AD = 6\\text{ m}$"
            ]
          ]
        },
        {
          "q": "$\\sqrt{3} \\approx 1.73$，结果精确到 $0.1$",
          "m": "必须代入题干指定的近似值 $1.73$ 计算后再四舍五入到十分位。",
          "at": [
            [
              2,
              "$BC \\approx 8 \\times 1.73 = 13.84 \\approx 13.8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则该校的旗杆高约为",
          "m": "将 $BD$ 与 $CD$ 相加得到旗杆总高 $BC$ 并按要求取近似值。"
        }
      ],
      "idea": "水平线段 $AD$ 将旗杆 $BC$ 分为 $BD$ 和 $CD$ 两段，在共边直角三角形 $\\text{Rt}\\triangle ABD$ 与 $\\text{Rt}\\triangle ACD$ 中分别用正切求出 $BD = 2\\sqrt{3}$ 与 $CD = 6\\sqrt{3}$，相加得 $BC = 8\\sqrt{3}$，再按题干给定的 $\\sqrt{3} \\approx 1.73$ 计算并四舍五入到十分位。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 285 246\" width=\"285\" height=\"246\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><polygon points=\"82,74 166,25.5 166,74\" fill=\"#eff6ff\" fill-opacity=\"0.75\"/><polygon points=\"82,74 166,74 166,219.5\" fill=\"#fff1f2\" fill-opacity=\"0.65\"/><text x=\"188\" y=\"53.8\" font-family=\"Times New Roman,serif\" font-size=\"13\" fill=\"#2563eb\">BD = 2√3</text><text x=\"188\" y=\"150.8\" font-family=\"Times New Roman,serif\" font-size=\"13\" fill=\"#e11d48\">CD = 6√3</text><text x=\"124\" y=\"87\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#059669\">6 m</text><line x1=\"28\" y1=\"219.5\" x2=\"215\" y2=\"219.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"36\" y1=\"219.5\" x2=\"31\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"46\" y1=\"219.5\" x2=\"41\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"56\" y1=\"219.5\" x2=\"51\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"66\" y1=\"219.5\" x2=\"61\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"76\" y1=\"219.5\" x2=\"71\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"86\" y1=\"219.5\" x2=\"81\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"96\" y1=\"219.5\" x2=\"91\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"106\" y1=\"219.5\" x2=\"101\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"116\" y1=\"219.5\" x2=\"111\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"126\" y1=\"219.5\" x2=\"121\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"136\" y1=\"219.5\" x2=\"131\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"146\" y1=\"219.5\" x2=\"141\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"156\" y1=\"219.5\" x2=\"151\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"166\" y1=\"219.5\" x2=\"161\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"176\" y1=\"219.5\" x2=\"171\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"186\" y1=\"219.5\" x2=\"181\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"196\" y1=\"219.5\" x2=\"191\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"206\" y1=\"219.5\" x2=\"201\" y2=\"226.5\" stroke=\"#6b7280\" stroke-width=\"1\"/><line x1=\"46\" y1=\"74\" x2=\"74\" y2=\"74\" stroke=\"#1f2937\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"65\" x2=\"62\" y2=\"83\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"69\" x2=\"51\" y2=\"79\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"166\" y1=\"25.5\" x2=\"166\" y2=\"219.5\" stroke=\"#1f2937\" stroke-width=\"2\"/><line x1=\"82\" y1=\"74\" x2=\"166\" y2=\"74\" stroke=\"#059669\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"82\" y1=\"74\" x2=\"166\" y2=\"25.5\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"82\" y1=\"74\" x2=\"166\" y2=\"219.5\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><path d=\"M 157 74 L 157 65 L 166 65\" fill=\"none\" stroke=\"#374151\" stroke-width=\"1.2\"/><path d=\"M 108 74 A 26 26 0 0 0 104.5 61\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M 104 74 A 22 22 0 0 1 93 93.1\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><text x=\"112\" y=\"69\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\">30°</text><text x=\"101\" y=\"103\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#e11d48\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"2.5\">60°</text><text x=\"80\" y=\"64\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"166\" y=\"17.5\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"166\" y=\"239.5\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">C</text><text x=\"174\" y=\"79\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">D</text></svg>",
          "caption": "以公共水平邻边 $AD = 6\\text{ m}$ 为桥梁，分别解 $\\text{Rt}\\triangle ABD$（蓝色）与 $\\text{Rt}\\triangle ACD$（红色）求 $BD$ 和 $CD$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "仰角 $30^\\circ$ 得 $BD = 6\\tan 30^\\circ = 2\\sqrt{3}\\text{ m}$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "俯角 $60^\\circ$ 得 $CD = 6\\tan 60^\\circ = 6\\sqrt{3}\\text{ m}$"
            },
            {
              "color": "#059669",
              "style": "dash",
              "label": "公共水平直角边 $AD = 6\\text{ m}$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "分别在两个直角三角形中求 $BD$ 与 $CD$",
          "work": [
            "由题意知水平线 $AD \\perp BC$ 于点 $D$，且 $AD = 6\\text{ m}$，$\\angle BAD = 30^\\circ$，$\\angle CAD = 60^\\circ$。",
            "在 $\\text{Rt}\\triangle ABD$ 中，$\\tan \\angle BAD = \\frac{BD}{AD}$，所以 $BD = AD \\cdot \\tan 30^\\circ = 6 \\times \\frac{\\sqrt{3}}{3}$，即 $BD = 2\\sqrt{3}\\text{ m}$。",
            "在 $\\text{Rt}\\triangle ACD$ 中，$\\tan \\angle CAD = \\frac{CD}{AD}$，所以 $CD = AD \\cdot \\tan 60^\\circ = 6 \\times \\sqrt{3}$，即 $CD = 6\\sqrt{3}\\text{ m}$。"
          ],
          "why": "因为 $\\angle BAC = 30^\\circ + 60^\\circ = 90^\\circ$，本题还可用射影定理交叉验证：$AD^2 = BD \\cdot CD = 2\\sqrt{3} \\times 6\\sqrt{3} = 36 = 6^2$，分毫不差。"
        },
        {
          "title": "求和并按给定近似值精确到 $0.1$",
          "work": [
            "旗杆总高度 $BC = BD + CD = 2\\sqrt{3} + 6\\sqrt{3} = 8\\sqrt{3}\\text{ m}$。",
            "将题干给定的 $\\sqrt{3} \\approx 1.73$ 代入：$BC \\approx 8 \\times 1.73 = 13.84 \\approx 13.8$（$\\text{m}$）。",
            "因此该校的旗杆高约为 $13.8\\text{ m}$（填空处填 $13.8$）。"
          ],
          "why": "合并成 $8\\sqrt{3}$ 后再做一次乘法，能避免先分别四舍五入 $2\\sqrt{3}$ 和 $6\\sqrt{3}$ 带来的累积舍入误差。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "旗杆高约为 $13.8\\text{ m}$（填空处填 $13.8$）。"
      ],
      "pitfalls": [
        "切勿擅自用 $\\sqrt{3} \\approx 1.732$ 代入计算！若用 $8 \\times 1.732 = 13.856$ 四舍五入会误得 $13.9$，必须严格使用题干给出的 $\\sqrt{3} \\approx 1.73$ 得到 $13.84 \\approx 13.8$。",
        "不要把仰角 $30^\\circ$、俯角 $60^\\circ$ 标成视线与竖直旗杆的夹角；仰角和俯角永远是视线与水平线 $AD$ 的夹角。"
      ],
      "summary": "仰俯角测高题先以水平距离为公共直角边拆出上下两个直角三角形，化简合并成最简根式后再统一代入题干指定的近似值。"
    },
    "14": {
      "answer": "①③",
      "knowledge": [
        {
          "name": "抛物线参数统一化（单参表示法）",
          "content": "已知抛物线对称轴 $x = -1$ 和一个与 $x$ 轴的交点 $A(-3, 0)$，可由对称性得另一个交点 $B(1, 0)$，并把 $b, c$ 全部用 $a$ 表示：$b = 2a$，$c = -3a$。此时顶点坐标、与 $y$ 轴交点、方程判别式全部化为只含 $a$（或 $b$）的表达式。"
        },
        {
          "name": "轴对称最短路径（将军饮马模型）",
          "content": "定点 $C, D$ 在直线 $l$（本题为 $x$ 轴）同侧，动点 $P$ 在 $l$ 上，求 $PC + PD$ 最小值时，作其中一点（如 $C$）关于 $l$ 的对称点 $C'$，连接 $C'D$ 交 $l$ 于 $P$，即得使 $PC + PD$ 最小的点 $P$。"
        },
        {
          "name": "二次方程无实数根的判别式与图形隐含范围",
          "content": "方程无实数根等价于 $\\Delta < 0$。求出参数不等式后，切记必须与抛物线开口方向所隐含的条件（如 $a > 0 \\implies b > 0$）取交集，完整写出上下界。"
        }
      ],
      "keys": [
        {
          "q": "与 $x$ 轴的一个交点为 $A(-3, 0)$",
          "m": "结合对称轴 $x = -1$ 可确定 $b = 2a$、$c = -3a$，把全部系数统一为单参数 $a$。",
          "at": [
            [
              1,
              "$b = 2a$，$c = -3a$"
            ]
          ]
        },
        {
          "q": "其部分图象如图所示",
          "m": "图中抛物线顶点在第三象限且开口向上，直接确定 $a > 0$，进而 $b = 2a > 0$。",
          "at": [
            [
              1,
              "抛物线开口向上，故 $a > 0$"
            ],
            [
              4,
              "漏掉了由开口向上决定的下界 $b > 0$"
            ]
          ]
        },
        {
          "q": "当 $PC + PD$ 的值最小时",
          "m": "作点 $C(0, -3a)$ 关于 $x$ 轴的对称点 $C'(0, 3a)$，求直线 $C'D$ 与 $x$ 轴交点。",
          "at": [
            [
              3,
              "$C'(0, 3a)$"
            ]
          ]
        },
        {
          "q": "关于 $x$ 的方程 $ax^2 + b(x - 2) + c = -4$（$a \\ne 0$）无实数根",
          "m": "将 $a, c$ 用 $b$ 替换后列 $\\Delta < 0$，解得 $0 < b < 1$，核对是否与 $b < 1$ 等价。",
          "at": [
            [
              4,
              "$0 < b < 1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确的结论有",
          "m": "逐一严密判定 ①②③④ 的正误，写出全部正确结论序号。"
        }
      ],
      "idea": "先由图得 $a > 0$，结合对称轴 $x = -1$ 与 $A(-3, 0)$ 统一推出 $b = 2a > 0$、$c = -3a < 0$，立刻判 ① 正确；再作差分解 $y_1 - y_2 = a(x_1 - x_2)(x_1 + x_2 + 2)$ 证伪 ②；作 $C$ 关于 $x$ 轴的对称点 $C'(0, 3a)$ 求直线 $C'D$ 的 $x$ 截距证实 ③；最后用判别式 $\\Delta = 8b(b - 1) < 0$ 得出 $b$ 的精确取值范围是 $0 < b < 1$，识破 ④ 漏写下界 $b > 0$ 的陷阱。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 300 230\" width=\"300\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><line x1=\"18\" y1=\"112\" x2=\"286\" y2=\"112\" stroke=\"#374151\" stroke-width=\"1.4\"/><polygon points=\"286,112 279,108.5 279,115.5\" fill=\"#374151\"/><line x1=\"185\" y1=\"216\" x2=\"185\" y2=\"14\" stroke=\"#374151\" stroke-width=\"1.4\"/><polygon points=\"185,14 181.5,21 188.5,21\" fill=\"#374151\"/><line x1=\"145\" y1=\"22\" x2=\"145\" y2=\"212\" stroke=\"#6b7280\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><polyline points=\"47,76 49,80.3 51,84.6 53,88.8 55,92.9 57,96.9 59,100.8 61,104.6 63,108.4 65,112 67,115.6 69,119 71,122.4 73,125.7 75,128.9 77,132 79,135 81,137.9 83,140.8 85,143.5 87,146.2 89,148.7 91,151.2 93,153.6 95,155.9 97,158.1 99,160.2 101,162.2 103,164.2 105,166 107,167.8 109,169.4 111,171 113,172.5 115,173.9 117,175.2 119,176.4 121,177.5 123,178.6 125,179.5 127,180.4 129,181.1 131,181.8 133,182.4 135,182.9 137,183.3 139,183.6 141,183.8 143,184 145,184 147,184 149,183.8 151,183.6 153,183.3 155,182.9 157,182.4 159,181.8 161,181.1 163,180.4 165,179.5 167,178.6 169,177.5 171,176.4 173,175.2 175,173.9 177,172.5 179,171 181,169.4 183,167.8 185,166 187,164.2 189,162.2 191,160.2 193,158.1 195,155.9 197,153.6 199,151.2 201,148.7 203,146.2 205,143.5 207,140.8 209,137.9 211,135 213,132 215,128.9 217,125.7 219,122.4 221,119 223,115.6 225,112 227,108.4 229,104.6 231,100.8 233,96.9 235,92.9 237,88.8 239,84.6 241,80.3 243,76\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"65\" cy=\"112\" r=\"3\" fill=\"#111827\"/><circle cx=\"225\" cy=\"112\" r=\"3\" fill=\"#111827\"/><circle cx=\"185\" cy=\"166\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"145\" cy=\"184\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"185\" cy=\"58\" r=\"3.4\" fill=\"#e11d48\"/><circle cx=\"167.9\" cy=\"112\" r=\"3.4\" fill=\"#059669\"/><line x1=\"185\" y1=\"58\" x2=\"145\" y2=\"184\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"5,3\"/><line x1=\"167.9\" y1=\"112\" x2=\"185\" y2=\"166\" stroke=\"#059669\" stroke-width=\"1.6\"/><text x=\"47\" y=\"102\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#111827\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">A(-3,0)</text><text x=\"239\" y=\"102\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#111827\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">B(1,0)</text><text x=\"193\" y=\"62\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">C'(0, 3a)</text><text x=\"193\" y=\"170\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">C(0, -3a)</text><text x=\"133\" y=\"201\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">D(-1, -4a)</text><text x=\"157.9\" y=\"102\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" font-weight=\"600\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">P</text><text x=\"287\" y=\"127\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" fill=\"#111827\">x</text><text x=\"192\" y=\"22\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" fill=\"#111827\">y</text><text x=\"190\" y=\"126\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#111827\">O</text></svg>",
          "caption": "用单参 $a > 0$ 标出关键点 $A(-3, 0)$、$B(1, 0)$、$C(0, -3a)$、$D(-1, -4a)$，并作对称点 $C'(0, 3a)$ 连直线 $C'D$ 交 $x$ 轴于最短路径点 $P\\left(-\\frac{3}{7}, 0\\right)$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "抛物线 $y = a(x + 3)(x - 1)$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "将军饮马直线 $C'D$（$C'$ 为 $C$ 关于 $x$ 轴的对称点）"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "最优动点 $P\\left(-\\frac{3}{7}, 0\\right)$ 与线段 $PC$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "用单参数 $a$ 统一表示 $b, c$ 并判定结论 ①",
          "work": [
            "观察部分图象可知抛物线开口向上，故 $a > 0$。",
            "因为对称轴为直线 $x = -\\frac{b}{2a} = -1$，所以 $b = 2a$。",
            "将交点 $A(-3, 0)$ 代入 $y = ax^2 + bx + c$，得 $9a - 3b + c = 0$，把 $b = 2a$ 代入得 $9a - 6a + c = 0$，即 $c = -3a$。",
            "因此 $b = 2a$，$c = -3a$，且由于 $a > 0$，有 $b > 0$、$c < 0$，从而 $abc = a \\cdot (2a) \\cdot (-3a) = -6a^3 < 0$，故结论 ① 正确。"
          ],
          "why": "把 $b, c$ 全化成 $a$ 的倍数后，整道题的四个结论都只需围着一个正数 $a$ 展开，清晰彻底。"
        },
        {
          "title": "作差分解判定结论 ②",
          "work": [
            "对于抛物线 $y = ax^2 + bx = ax^2 + 2ax$，计算两点纵坐标之差：",
            "$y_1 - y_2 = (ax_1^2 + 2ax_1) - (ax_2^2 + 2ax_2) = a(x_1^2 - x_2^2) + 2a(x_1 - x_2) = a(x_1 - x_2)(x_1 + x_2 + 2)$。",
            "已知 $a > 0$，且 $x_1 < x_2$（即 $x_1 - x_2 < 0$），$x_1 + x_2 < -2$（即 $x_1 + x_2 + 2 < 0$）。",
            "因此 $y_1 - y_2 = (+)\\cdot(-)\\cdot(-) > 0$，即 $y_1 > y_2$，与结论 ② 中的 $y_1 < y_2$ 相反，故结论 ② 错误。"
          ],
          "why": "从图象上看，$y = ax^2 + 2ax$ 同样开口向上、对称轴为 $x = -1$；条件 $x_1 + x_2 < -2$ 表示两点中点在对称轴左侧，结合 $x_1 < x_2$ 可知 $x_1$ 离对称轴更远，开口向上时离对称轴越远函数值越大，故 $y_1 > y_2$。"
        },
        {
          "title": "将军饮马模型求点 $P$ 坐标并判定结论 ③",
          "work": [
            "由 $y = ax^2 + 2ax - 3a = a(x + 1)^2 - 4a$，得点 $C(0, -3a)$，顶点 $D(-1, -4a)$。因为 $a > 0$，两点均在 $x$ 轴下方。",
            "作点 $C(0, -3a)$ 关于 $x$ 轴的对称点 $C'(0, 3a)$，连接 $C'D$ 交 $x$ 轴于点 $P$，则对 $x$ 轴上任意点 $P$ 有 $PC + PD = PC' + PD \\ge C'D$，当且仅当 $C', P, D$ 三点共线时取最小值。",
            "设直线 $C'D$ 的解析式为 $y = kx + 3a$，将 $D(-1, -4a)$ 代入得 $-k + 3a = -4a$，解得 $k = 7a$，故直线 $C'D$ 为 $y = 7ax + 3a$。",
            "令 $y = 0$，得 $7ax + 3a = 0$。因为 $a \\ne 0$，两边约去 $a$ 解得 $x = -\\frac{3}{7}$，所以点 $P$ 的坐标为 $\\left(-\\frac{3}{7}, 0\\right)$，故结论 ③ 正确。"
          ],
          "why": "虽然 $a$ 未知，但 $C'$ 与 $D$ 的纵坐标均正比于 $a$，求 $x$ 轴交点时 $a$ 自动消去，坐标是与 $a$ 无关的定值。"
        },
        {
          "title": "用判别式结合隐含条件判定结论 ④",
          "work": [
            "将方程 $ax^2 + b(x - 2) + c = -4$ 整理为一般式：$ax^2 + bx + (c - 2b + 4) = 0$。",
            "代入 $a = \\frac{b}{2}$、$c = -3a = -\\frac{3}{2}b$，得 $\\frac{b}{2}x^2 + bx + \\left(4 - \\frac{7}{2}b\\right) = 0$。",
            "方程无实数根等价于判别式 $\\Delta < 0$：$\\Delta = b^2 - 4 \\cdot \\frac{b}{2}\\left(4 - \\frac{7}{2}b\\right) = b^2 - 8b + 7b^2 = 8b^2 - 8b = 8b(b - 1) < 0$。",
            "解不等式 $8b(b - 1) < 0$（也可先由开口向上顶点在直线 $y = 2b - 4$ 上方得 $-2b > 2b - 4 \\implies b < 1$，再结合 $b = 2a > 0$），得 $b$ 的精确取值范围是 $0 < b < 1$。",
            "结论 ④ 称“$b$ 的取值范围是 $b < 1$”，漏掉了由开口向上决定的下界 $b > 0$（且当 $b \\le 0$ 时不仅违背图形开口向上，还会使 $\\Delta = 8b(b - 1) \\ge 0$ 而出现实根），故结论 ④ 错误。",
            "综上，正确的结论有 ①③。"
          ],
          "why": "区分“能推出 $b < 1$”与“$b$ 的取值范围是 $b < 1$”：后者要求给出完整精确的范围，漏写 $0 <$ 属于典型错误。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "综上，正确的结论有 ①③。"
      ],
      "pitfalls": [
        "结论 ④ 是全卷隐蔽性最强的陷阱：很多同学把方程改写为 $ax^2 + bx + c = 2b - 4$，由最小值 $-4a = -2b > 2b - 4$ 算出 $b < 1$ 就直接判 ④ 正确，忘了把结果与图形给的 $b = 2a > 0$ 取交集，正确范围应为 $0 < b < 1$。",
        "结论 ② 中若只凭直觉看 $x_1 < x_2$ 而不画出对称轴 $x = -1$ 和中点位置 $\\frac{x_1 + x_2}{2} < -1$，极易把单调性搞反。"
      ],
      "summary": "抛物线多结论填空题三大法宝：用对称轴与定点把 $a, b, c$ 化归为单参数、比较函数值优先作差因式分解、求参数取值范围务必兼顾开口方向隐含的正负界。"
    },
    "15": {
      "answer": "（1）$5 - 2\\sqrt{6}$；（2）化简结果为 $\\frac{1 - x}{x^2}$；整数解为 $-3, -2, -1$，舍去 $x = -1$，当 $x = -2$ 时原式 $= \\frac{3}{4}$，当 $x = -3$ 时原式 $= \\frac{4}{9}$",
      "knowledge": [
        {
          "name": "二次根式乘除、共轭配对与零次幂/绝对值运算",
          "content": "$\\sqrt{a} \\div \\sqrt{b} = \\sqrt{\\frac{a}{b}}$（$a \\ge 0, b > 0$）；$\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}$（$a \\ge 0, b \\ge 0$）；遇到 $(2 - \\sqrt{3})^n (2 + \\sqrt{3})^{n+1}$ 时逆用积的乘方配对成 $[(2 - \\sqrt{3})(2 + \\sqrt{3})]^n (2 + \\sqrt{3})$；任何非零实数的 $0$ 次幂等于 $1$；负数绝对值等于它的相反数。"
        },
        {
          "name": "分式化简求值的“全过程非零”取舍原则",
          "content": "代值计算前，必须检查使原分式表达式有意义的全部限制条件：不仅化简后分母不能为 $0$，原式每一个分母以及除式的分子（颠倒后作分母）也都不能为 $0$。"
        }
      ],
      "keys": [
        {
          "src": "第（1）问",
          "q": "$(2 - \\sqrt{3})^{2023}(2 + \\sqrt{3})^{2024}$",
          "m": "拆出一个 $(2 + \\sqrt{3})$ 与前面 $2023$ 次幂配对，利用平方差 $(2 - \\sqrt{3})(2 + \\sqrt{3}) = 1$ 瞬间降幂。",
          "at": [
            [
              1,
              "$(2 - \\sqrt{3})^{2023}(2 + \\sqrt{3})^{2024} = [(2 - \\sqrt{3})(2 + \\sqrt{3})]^{2023} \\cdot (2 + \\sqrt{3})$"
            ]
          ]
        },
        {
          "q": "$\\left(\\frac{1}{x} - \\frac{2}{x - 1}\\right) \\div \\frac{x^2 + x}{1 - 2x + x^2}$",
          "m": "先通分括号内，再将除式分子分母分别因式分解为 $x(x + 1)$ 与 $(x - 1)^2$ 后颠倒相乘约分，并记牢 $x \\ne 0, 1, -1$。",
          "at": [
            [
              2,
              "化简结果为 $\\frac{1 - x}{x^2}$"
            ]
          ]
        },
        {
          "q": "其中 $x$ 是不等式组",
          "m": "先解出不等式组的所有整数解，再剔除使原分式无意义的增根后代入求值。",
          "at": [
            [
              3,
              "$-4 < x \\le -1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "化简求值",
          "m": "完整写出第（1）问实数化简结果以及第（2）问分式化简式、整数解取舍与代入结果。"
        }
      ],
      "idea": "第（1）问分五项逐一化简，核心是用平方差配对消去高次幂 $2023$，最后 $+\\sqrt{3}$ 与 $-\\sqrt{3}$ 恰好抵消；第（2）问先通分、因式分解把分式化简为 $\\frac{1 - x}{x^2}$，再解不等式组得 $-4 < x \\le -1$（整数解 $-3, -2, -1$），根据原式分母及除式分子非零剔除 $x = -1$，分别代入 $x = -2$ 与 $x = -3$ 得出结果。",
      "steps": [
        {
          "title": "求解（1）：逐项化简二次根式与幂运算",
          "work": [
            "对原式五项分别化简：",
            "① $\\sqrt{48} \\div \\sqrt{3} = \\sqrt{48 \\div 3} = \\sqrt{16} = 4$；",
            "② $-2\\sqrt{\\frac{1}{5}} \\times \\sqrt{30} = -2\\sqrt{\\frac{1}{5} \\times 30} = -2\\sqrt{6}$；",
            "③ $(2 - \\sqrt{3})^{2023}(2 + \\sqrt{3})^{2024} = [(2 - \\sqrt{3})(2 + \\sqrt{3})]^{2023} \\cdot (2 + \\sqrt{3})$ $= (4 - 3)^{2023} \\cdot (2 + \\sqrt{3}) = 1 \\cdot (2 + \\sqrt{3}) = 2 + \\sqrt{3}$；",
            "④ $-|-\\sqrt{3}| = -\\sqrt{3}$；",
            "⑤ $-(-\\sqrt{2})^0 = -1$。",
            "将五项合并：原式 $= 4 - 2\\sqrt{6} + 2 + \\sqrt{3} - \\sqrt{3} - 1 = 5 - 2\\sqrt{6}$。"
          ],
          "why": "注意 $-|-\\sqrt{3}|$ 绝对值结果是 $+\\sqrt{3}$，前面有减号所以是 $-\\sqrt{3}$，正好与 $(2 + \\sqrt{3})$ 中的 $+\\sqrt{3}$ 抵消；$-(-\\sqrt{2})^0$ 先算 $0$ 次幂得 $1$，再添前面减号得 $-1$。"
        },
        {
          "title": "求解（2）第一步：化简分式并标出限制条件",
          "work": [
            "括号内通分：$\\frac{1}{x} - \\frac{2}{x - 1} = \\frac{(x - 1) - 2x}{x(x - 1)} = \\frac{-x - 1}{x(x - 1)} = -\\frac{x + 1}{x(x - 1)}$。",
            "将除式分子分母因式分解：$\\frac{x^2 + x}{1 - 2x + x^2} = \\frac{x(x + 1)}{(x - 1)^2}$。",
            "除法转乘法并约分：",
            "原式 $= -\\frac{x + 1}{x(x - 1)} \\cdot \\frac{(x - 1)^2}{x(x + 1)} = -\\frac{x - 1}{x^2}$，化简结果为 $\\frac{1 - x}{x^2}$。",
            "为使原式每一步均有意义，需 $x \\ne 0$，$x - 1 \\ne 0$ 且除式分子 $x^2 + x = x(x + 1) \\ne 0$，即 $x \\ne 0$，$x \\ne 1$ 且 $x \\ne -1$。"
          ],
          "why": "把 $1 - 2x + x^2$ 写成 $(x - 1)^2$ 后可直接与前项分母的 $(x - 1)$ 约分，干净不易错符号。"
        },
        {
          "title": "求解（2）第二步：解不等式组并取合法整数代入求值",
          "work": [
            "解不等式 ①：$2x - 7 < 3(x - 1) \\implies 2x - 7 < 3x - 3 \\implies -x < 4 \\implies x > -4$。",
            "解不等式 ②：$\\frac{4}{3}x + 3 \\le 1 - \\frac{2}{3}x \\implies \\frac{4}{3}x + \\frac{2}{3}x \\le 1 - 3 \\implies 2x \\le -2 \\implies x \\le -1$。",
            "因此不等式组的解集为 $-4 < x \\le -1$，其中的整数解为 $x = -3, -2, -1$。",
            "由原式有意义的条件 $x \\ne 0, 1, -1$ 可知，$x = -1$ 会使除式分子 $x^2 + x = 0$（导致除以 $0$），必须舍去！",
            "故 $x$ 可取 $-2$ 或 $-3$：当 $x = -2$ 时，原式 $= \\frac{1 - (-2)}{(-2)^2} = \\frac{3}{4}$；当 $x = -3$ 时，原式 $= \\frac{1 - (-3)}{(-3)^2} = \\frac{4}{9}$。"
          ],
          "why": "代回原式验算：当 $x = -2$ 时，$\\left(-\\frac{1}{2} + \\frac{2}{3}\\right) \\div \\frac{2}{9} = \\frac{1}{6} \\times \\frac{9}{2} = \\frac{3}{4}$；当 $x = -3$ 时，$\\left(-\\frac{1}{3} + \\frac{1}{2}\\right) \\div \\frac{6}{16} = \\frac{1}{6} \\times \\frac{8}{3} = \\frac{4}{9}$，全部吻合。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "当 $x = -2$ 时，原式 $= \\frac{1 - (-2)}{(-2)^2} = \\frac{3}{4}$；当 $x = -3$ 时，原式 $= \\frac{1 - (-3)}{(-3)^2} = \\frac{4}{9}$。"
      ],
      "pitfalls": [
        "第（1）问中，易错把 $-|-\\sqrt{3}|$ 算成 $+\\sqrt{3}$（负负得正错误），或者把 $-(-\\sqrt{2})^0$ 错算成 $+1$；绝对值和幂的运算优先级均高于前面的减号。",
        "第（2）问中最隐蔽的陷阱是代值时只看化简后的分母 $x^2 \\ne 0$，忘记除式分子 $x^2 + x$ 在约分前不能为 $0$，从而错误地代入 $x = -1$ 算成 $2$。",
        "解不等式 ① 移项得到 $-x < 4$ 后，两边同除以 $-1$ 时务必将不等号方向反转为 $x > -4$。"
      ],
      "summary": "实数计算盯紧运算优先级与共轭配对，分式化简求值盯紧“原式所有分母及除式分子均不为零”的取舍红线。"
    },
    "16": {
      "answer": "（1）$a = -1$，$c = -\\frac{25}{4}$；（2）$3 \\le m \\le 5$",
      "knowledge": [
        {
          "name": "“新定义”几何/函数点的方程转化",
          "content": "横纵坐标相等的点 $(x, y)$ 满足直线方程 $y = x$。抛物线 $y = ax^2 + 6x + c$ 上“有且只有一个和谐点”，几何上表示抛物线与直线 $y = x$ 唯一相切，代数上等价于一元二次方程 $ax^2 + 5x + c = 0$ 有两个相等的实数根（即判别式 $\\Delta = 0$ 且重根为已知横坐标）。"
        },
        {
          "name": "二次函数在含参闭区间 $[p, m]$ 上的最值分析",
          "content": "研究开口向下的抛物线在 $[1, m]$ 上同时取得指定最大值（恰好为顶点纵坐标）与最小值时，必须借助图象对称性：区间必须包含顶点横坐标（保证能取到最大值），同时右端点不能越过与左端点关于对称轴对称的临界点（保证最小值不跌破给定下界）。"
        }
      ],
      "keys": [
        {
          "q": "如果点 $P$ 的横坐标和纵坐标相等，则称点 $P$ 为和谐点",
          "m": "令 $y = x$，把和谐点转化为方程 $ax^2 + 6x + c = x$ 的实数根。",
          "at": [
            [
              1,
              "$ax^2 + 5x + c = 0$"
            ]
          ]
        },
        {
          "q": "图象上有且只有一个和谐点 $\\left(\\frac{5}{2}, \\frac{5}{2}\\right)$",
          "m": "说明方程 $ax^2 + 5x + c = 0$ 有且仅有一个重根 $x_1 = x_2 = \\frac{5}{2}$，既可直接写成 $a\\left(x - \\frac{5}{2}\\right)^2 = 0$，也可用代点加 $\\Delta = 0$ 联立求解。",
          "at": [
            [
              1,
              "$a = -1$，$c = -\\frac{25}{4}$"
            ]
          ]
        },
        {
          "q": "若 $1 \\le x \\le m$ 时，函数 $y = ax^2 + 6x + c + \\frac{1}{4}$（$a \\ne 0$）的最小值为 $-1$，最大值为 $3$",
          "m": "代入 $a, c$ 后化为顶点式 $y = -(x - 3)^2 + 3$，结合 $y(1) = -1$、顶点 $(3, 3)$ 与对称点 $(5, -1)$ 确定 $m$ 的上下界。",
          "at": [
            [
              2,
              "$y = -(x - 3)^2 + 3$"
            ],
            [
              3,
              "$3 \\le m \\le 5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求实数 $m$ 的取值范围",
          "m": "综合最大值条件与最小值条件，确定右端点 $m$ 的闭区间范围。"
        }
      ],
      "idea": "第（1）问将“有且只有一个和谐点 $\\left(\\frac{5}{2}, \\frac{5}{2}\\right)$”翻译为方程 $ax^2 + 5x + c = 0$ 以 $x = \\frac{5}{2}$ 为唯一重根，由待定系数法（或代点结合 $\\Delta = 0$）迅速算出 $a = -1, c = -\\frac{25}{4}$；第（2）问代入化为顶点式 $y = -(x - 3)^2 + 3$，画图找出最大值点 $(3, 3)$ 和函数值为 $-1$ 的两点 $(1, -1)$、$(5, -1)$，立刻得出区间右端点必须满足 $3 \\le m \\le 5$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 320 225\" width=\"320\" height=\"225\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"162\" y=\"43.6\" width=\"84\" height=\"130\" fill=\"#ecfdf5\" fill-opacity=\"0.75\"/><line x1=\"16\" y1=\"132\" x2=\"306\" y2=\"132\" stroke=\"#374151\" stroke-width=\"1.3\"/><polygon points=\"306,132 299,128.5 299,135.5\" fill=\"#374151\"/><line x1=\"36\" y1=\"211\" x2=\"36\" y2=\"14\" stroke=\"#374151\" stroke-width=\"1.3\"/><polygon points=\"36,14 32.5,21 39.5,21\" fill=\"#374151\"/><line x1=\"162\" y1=\"22\" x2=\"162\" y2=\"207\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"36\" y1=\"54\" x2=\"271.2\" y2=\"54\" stroke=\"#e11d48\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"36\" y1=\"158\" x2=\"271.2\" y2=\"158\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polyline points=\"59.1,210.1 61.2,203.8 63.3,197.6 65.4,191.5 67.5,185.6 69.6,179.8 71.7,174.2 73.8,168.7 75.9,163.3 78,158 80.1,152.9 82.2,147.9 84.3,143 86.4,138.2 88.5,133.6 90.6,129.1 92.7,124.8 94.8,120.6 96.9,116.5 99,112.5 101.1,108.7 103.2,105 105.3,101.4 107.4,97.9 109.5,94.6 111.6,91.4 113.7,88.4 115.8,85.5 117.9,82.7 120,80 122.1,77.5 124.2,75.1 126.3,72.8 128.4,70.6 130.5,68.6 132.6,66.7 134.7,65 136.8,63.4 138.9,61.9 141,60.5 143.1,59.3 145.2,58.2 147.3,57.2 149.4,56.3 151.5,55.6 153.6,55 155.7,54.6 157.8,54.3 159.9,54.1 162,54 164.1,54.1 166.2,54.3 168.3,54.6 170.4,55 172.5,55.6 174.6,56.3 176.7,57.2 178.8,58.2 180.9,59.3 183,60.5 185.1,61.9 187.2,63.4 189.3,65 191.4,66.7 193.5,68.6 195.6,70.6 197.7,72.8 199.8,75.1 201.9,77.5 204,80 206.1,82.7 208.2,85.5 210.3,88.4 212.4,91.4 214.5,94.6 216.6,97.9 218.7,101.4 220.8,105 222.9,108.7 225,112.5 227.1,116.5 229.2,120.6 231.3,124.8 233.4,129.1 235.5,133.6 237.6,138.2 239.7,143 241.8,147.9 243.9,152.9 246,158 248.1,163.3 250.2,168.7 252.3,174.2 254.4,179.8 256.5,185.6 258.6,191.5 260.7,197.6 262.8,203.8 264.9,210.1\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><polyline points=\"78,158 80.1,152.9 82.2,147.9 84.3,143 86.4,138.2 88.5,133.6 90.6,129.1 92.7,124.8 94.8,120.6 96.9,116.5 99,112.5 101.1,108.7 103.2,105 105.3,101.4 107.4,97.9 109.5,94.6 111.6,91.4 113.7,88.4 115.8,85.5 117.9,82.7 120,80 122.1,77.5 124.2,75.1 126.3,72.8 128.4,70.6 130.5,68.6 132.6,66.7 134.7,65 136.8,63.4 138.9,61.9 141,60.5 143.1,59.3 145.2,58.2 147.3,57.2 149.4,56.3 151.5,55.6 153.6,55 155.7,54.6 157.8,54.3 159.9,54.1 162,54 164.1,54.1 166.2,54.3 168.3,54.6 170.4,55 172.5,55.6 174.6,56.3 176.7,57.2 178.8,58.2 180.9,59.3 183,60.5 185.1,61.9 187.2,63.4 189.3,65 191.4,66.7 193.5,68.6 195.6,70.6 197.7,72.8 199.8,75.1 201.9,77.5 204,80 206.1,82.7 208.2,85.5 210.3,88.4 212.4,91.4 214.5,94.6 216.6,97.9 218.7,101.4 220.8,105 222.9,108.7 225,112.5 227.1,116.5 229.2,120.6 231.3,124.8 233.4,129.1 235.5,133.6 237.6,138.2 239.7,143 241.8,147.9 243.9,152.9 246,158\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2.3\"/><line x1=\"162\" y1=\"132\" x2=\"246\" y2=\"132\" stroke=\"#059669\" stroke-width=\"4.2\" stroke-linecap=\"round\"/><circle cx=\"78\" cy=\"158\" r=\"3.4\" fill=\"#2563eb\"/><circle cx=\"162\" cy=\"54\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"246\" cy=\"158\" r=\"3.4\" fill=\"#2563eb\"/><line x1=\"78\" y1=\"132\" x2=\"78\" y2=\"158\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/><line x1=\"246\" y1=\"132\" x2=\"246\" y2=\"158\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/><text x=\"307\" y=\"147\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" fill=\"#111827\">x</text><text x=\"43\" y=\"22\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" fill=\"#111827\">y</text><text x=\"24\" y=\"146\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#111827\">O</text><text x=\"26\" y=\"58\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#e11d48\">3</text><text x=\"28\" y=\"162\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\">-1</text><text x=\"78\" y=\"126\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\">1</text><text x=\"156\" y=\"148\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"600\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">3</text><text x=\"253\" y=\"148\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"600\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">5</text><text x=\"168\" y=\"45\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#e11d48\">(3, 3)</text><text x=\"84\" y=\"174\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\">(1, -1)</text><text x=\"252\" y=\"174\" font-family=\"Times New Roman,serif\" font-size=\"12\" fill=\"#2563eb\">(5, -1)</text><text x=\"204\" y=\"149\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"600\" fill=\"#059669\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">3 ≤ m ≤ 5</text></svg>",
          "caption": "第（2）问函数 $y = -(x - 3)^2 + 3$ 图象：要使 $[1, m]$ 上最大值为 $3$、最小值为 $-1$，右端点 $m$ 必须跨过顶点横坐标 $3$ 且不超过对称临界点 $5$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "最大值线 $y = 3$（顶点 $(3, 3)$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "最小值线 $y = -1$（交点 $(1, -1)$ 与 $(5, -1)$）"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "右端点 $m$ 的合法取值区间 $3 \\le m \\le 5$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "求解（1）：由唯一和谐点转化为重根方程求 $a, c$",
          "work": [
            "由和谐点定义，抛物线 $y = ax^2 + 6x + c$（$a \\ne 0$）上的和谐点满足 $y = x$，即 $ax^2 + 6x + c = x$，整理得一元二次方程 $ax^2 + 5x + c = 0$。",
            "因为抛物线上有且只有一个和谐点 $\\left(\\frac{5}{2}, \\frac{5}{2}\\right)$，所以方程 $ax^2 + 5x + c = 0$ 有两个相等的实数根 $x_1 = x_2 = \\frac{5}{2}$。",
            "方法一（重根式对比系数）：该方程等价于 $a\\left(x - \\frac{5}{2}\\right)^2 = 0$，展开得 $ax^2 - 5ax + \\frac{25}{4}a = 0$。",
            "对比系数得 $-5a = 5$ 且 $c = \\frac{25}{4}a$，解得 $a = -1$，$c = -\\frac{25}{4}$。",
            "（方法二验证：由 $\\Delta = 5^2 - 4ac = 0$ 得 $c = \\frac{25}{4a}$，再把 $x = \\frac{5}{2}$ 代入 $\\frac{25}{4}a + \\frac{25}{2} + \\frac{25}{4a} = 0$，约去 $\\frac{25}{4}$ 得 $a + 2 + \\frac{1}{a} = 0 \\implies (a + 1)^2 = 0$，同样解得 $a = -1, c = -\\frac{25}{4}$。）"
          ],
          "why": "“一元二次方程以 $x_0$ 为唯一重根 $\\iff a(x - x_0)^2 = 0$”比联立 $\\Delta = 0$ 与代点更简洁，一步直接读出 $a$ 和 $c$。"
        },
        {
          "title": "求解（2）第一步：化为顶点式并找出极值与临界点",
          "work": [
            "将 $a = -1$，$c = -\\frac{25}{4}$ 代入第（2）问函数，得：",
            "$y = -x^2 + 6x - \\frac{25}{4} + \\frac{1}{4} = -x^2 + 6x - 6$。",
            "配方化为顶点式：$y = -(x - 3)^2 + 3$。",
            "该抛物线开口向下，对称轴为直线 $x = 3$，顶点为 $(3, 3)$，故全局最大值为 $3$（在 $x = 3$ 处取得）。",
            "令 $y = -1$，即 $-(x - 3)^2 + 3 = -1 \\implies (x - 3)^2 = 4 \\implies x - 3 = \\pm 2$，解得 $x_1 = 1$，$x_2 = 5$。"
          ],
          "why": "左端点 $x = 1$ 恰好已经取到 $y(1) = -1$，关于对称轴 $x = 3$ 的对称点正好是 $x = 5$，把 $x = 1, 3, 5$ 三个关键点标在草图上，答案几乎呼之欲出。"
        },
        {
          "title": "求解（2）第二步：分条件锁定右端点 $m$ 的取值范围",
          "work": [
            "考察闭区间 $1 \\le x \\le m$ 上函数的最大值与最小值：",
            "① 当 $1 \\le m < 3$ 时，抛物线在 $[1, m]$ 上单调递增，最大值为 $y(m) < y(3) = 3$，无法取到最大值 $3$，不合题意；",
            "② 当 $3 \\le m \\le 5$ 时，区间 $[1, m]$ 包含顶点 $x = 3$，因此最大值为 $y(3) = 3$；又在 $[1, 3]$ 上函数由 $y(1) = -1$ 递增到 $3$，在 $[3, m]$ 上由 $3$ 递减到 $y(m) \\ge y(5) = -1$，因此最小值为 $y(1) = -1$，完全符合题意；",
            "③ 当 $m > 5$ 时，因 $y$ 在 $x > 3$ 上严格递减，有 $y(m) < y(5) = -1$，最小值小于 $-1$，不合题意。",
            "综上，实数 $m$ 的取值范围是 $3 \\le m \\le 5$。"
          ],
          "why": "按右端点 $m$ 与对称轴 $3$、对称临界点 $5$ 的位置分三段讨论，逻辑严密不重不漏，并且明确端点 $m = 3$ 和 $m = 5$ 均能取等号。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "实数 $m$ 的取值范围是 $3 \\le m \\le 5$。"
      ],
      "pitfalls": [
        "第（1）问中，容易把“和谐点”误写成 $ax^2 + 6x + c = 0$（忘了右边是 $y = x$ 而不是 $0$），导致算出错误系数。",
        "第（2）问中，忘记函数解析式后面还有 $+\\frac{1}{4}$，直接拿 $y = -x^2 + 6x - \\frac{25}{4}$ 来算会发现顶点是 $\\frac{11}{4} \\ne 3$，审题务必细心。",
        "第（2）问确定 $m$ 范围时，部分同学只看出 $m \\ge 3$ 而忘记右边不能超过 $5$，或者误写成严格不等式 $3 < m < 5$（其实 $m = 3$ 与 $m = 5$ 时最值同样是 $-1$ 和 $3$）。"
      ],
      "summary": "新定义函数题先翻译成标准方程（唯一交点即重根）；动区间二次函数最值题牢记画草图找“顶点”与“端点对称点”这两条分界线。"
    }
  }
};
