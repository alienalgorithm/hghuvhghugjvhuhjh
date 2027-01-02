/* 2026年山东省实验中学推荐生招生考试数学试题（强基项目）· 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-ssy-math-2026"] = {
  q: {
    "1": {
      answer: "$\\dfrac{1}{2}$",
      knowledge: [
        {
          name: "绝对值的几何意义（“奇点偶段”口诀）",
          content: "$|x - a|$ 表示数轴上点 $x$ 到定点 $a$ 的距离。对于若干个绝对值之和 $|x - a_{1}| + |x - a_{2}| + \\cdots + |x - a_{n}|$（按 $a_{1} \\le a_{2} \\le \\cdots \\le a_{n}$ 排列），当 $n$ 为奇数时，点 $x$ 取最中间那个零点（中位数）时距离和最小。本题中 $|2x - 3| = 2\\left|x - \\dfrac{3}{2}\\right| = \\left|x - \\dfrac{3}{2}\\right| + \\left|x - \\dfrac{3}{2}\\right|$，相当于数轴上有 $3$ 个点 $1, \\dfrac{3}{2}, \\dfrac{3}{2}$，中位数是 $\\dfrac{3}{2}$。"
        },
        {
          name: "绝对值三角不等式",
          content: "对任意实数 $u, v$，有 $|u| + |v| \\ge |u + v|$（当且仅当 $uv \\ge 0$ 时取等号），且 $|u| \\ge 0$（当且仅当 $u = 0$ 时取等号）。当遇到带系数的绝对值和时，常把大系数拆开凑成抵消 $x$ 的形式。"
        }
      ],
      keys: [
        {
          q: "$f(x) = |x - 1| + |2x - 3|$",
          m: "把系数为 $2$ 的项拆成两个系数为 $1$ 的绝对值：$|2x - 3| = \\left|\\dfrac{3}{2} - x\\right| + \\left|x - \\dfrac{3}{2}\\right|$，就能用三角不等式消掉 $x$。",
          at: [[1, "$|2x - 3| = 2\\left|x - \\dfrac{3}{2}\\right| = \\left|\\dfrac{3}{2} - x\\right| + \\left|x - \\dfrac{3}{2}\\right|$"]]
        },
        {
          goal: true,
          q: "最小值",
          m: "求出 $f(x)$ 的下界，并验证等号确实能取到。"
        }
      ],
      idea: "先把 $|2x - 3|$ 提出系数 $2$ 拆成两份 $\\left|x - \\dfrac{3}{2}\\right|$，用绝对值三角不等式将其中一份与 $|x - 1|$ 合并消去 $x$，再让剩下那份取 $0$，即可一步锁定最小值与取等点。",
      figures: [
        {
          svg: '<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><defs><marker id="q1_arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#475569"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="60" y1="30" x2="60" y2="180"/><line x1="140" y1="30" x2="140" y2="180"/><line x1="220" y1="30" x2="220" y2="180"/><line x1="300" y1="30" x2="300" y2="180"/><line x1="40" y1="145" x2="325" y2="145"/><line x1="40" y1="110" x2="325" y2="110"/><line x1="40" y1="75" x2="325" y2="75"/><line x1="40" y1="40" x2="325" y2="40"/></g><g stroke="#475569" stroke-width="1.6" fill="none"><line x1="36" y1="180" x2="332" y2="180" marker-end="url(#q1_arr)"/><line x1="60" y1="196" x2="60" y2="20" marker-end="url(#q1_arr)"/></g><polyline points="60,40 140,145 180,162.5 260,57.5" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linejoin="round"/><g stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4,3"><line x1="180" y1="162.5" x2="180" y2="180"/><line x1="60" y1="162.5" x2="180" y2="162.5"/></g><g fill="#2563eb"><circle cx="140" cy="145" r="3.6"/></g><circle cx="180" cy="162.5" r="4.5" fill="#e11d48"/><g fill="#1e293b" font-family="Times New Roman, serif" font-size="13"><text x="336" y="184" font-style="italic">x</text><text x="68" y="24" font-style="italic">y</text><text x="46" y="195">O</text><text x="136" y="196">1</text><text x="216" y="196">2</text><text x="47" y="149">1</text><text x="47" y="114">2</text><text x="47" y="79">3</text><text x="47" y="44">4</text></g><g font-family="sans-serif" font-size="12"><text x="172" y="199" fill="#e11d48" font-weight="bold">3/2</text><text x="30" y="167" fill="#e11d48" font-weight="bold">1/2</text><text x="192" y="168" fill="#e11d48" font-weight="bold">最低点 (3/2, 1/2)</text><text x="148" y="138" fill="#2563eb">折点 (1, 1)</text><text x="72" y="88" fill="#475569">斜率 -3</text><text x="242" y="96" fill="#475569">斜率 +3</text></g></svg>',
          caption: "函数 $f(x) = |x - 1| + |2x - 3|$ 是分段线性折线，两个折点为 $(1, 1)$ 与 $\\left(\\dfrac{3}{2}, \\dfrac{1}{2}\\right)$，最低点在 $x = \\dfrac{3}{2}$ 处。",
          legend: [
            { color: "#2563eb", style: "solid", label: "函数图象 $y = |x - 1| + |2x - 3|$" },
            { color: "#e11d48", style: "mark", label: "最小值点 $\\left(\\dfrac{3}{2}, \\dfrac{1}{2}\\right)$" }
          ]
        }
      ],
      steps: [
        {
          title: "提取系数并拆分绝对值",
          work: [
            "因为 $|2x - 3| = 2\\left|x - \\dfrac{3}{2}\\right| = \\left|\\dfrac{3}{2} - x\\right| + \\left|x - \\dfrac{3}{2}\\right|$，",
            "所以 $f(x) = |x - 1| + \\left|\\dfrac{3}{2} - x\\right| + \\left|x - \\dfrac{3}{2}\\right|$"
          ],
          why: "把 $|2x - 3|$ 拆成两个绝对值，并把其中一个写成 $\\left|\\dfrac{3}{2} - x\\right|$（因为 $|-u| = |u|$），就能让里面的 $-x$ 与 $|x - 1|$ 中的 $+x$ 互相抵消。"
        },
        {
          title: "用绝对值三角不等式放缩求下界",
          work: [
            "$f(x) \\ge \\left|(x - 1) + \\left(\\dfrac{3}{2} - x\\right)\\right| + \\left|x - \\dfrac{3}{2}\\right| = \\dfrac{1}{2} + \\left|x - \\dfrac{3}{2}\\right|$",
            "又因为 $\\left|x - \\dfrac{3}{2}\\right| \\ge 0$，所以 $f(x) \\ge \\dfrac{1}{2}$"
          ],
          why: "利用 $|u| + |v| \\ge |u + v|$ 消去变量 $x$，再由绝对值非负性直接得到常数下界 $\\dfrac{1}{2}$。"
        },
        {
          title: "检验等号能否同时成立",
          work: [
            "当 $x = \\dfrac{3}{2}$ 时，$(x - 1)\\left(\\dfrac{3}{2} - x\\right) = 0 \\ge 0$ 且 $\\left|x - \\dfrac{3}{2}\\right| = 0$，两个不等号同时取等",
            "此时 $f\\left(\\dfrac{3}{2}\\right) = \\left|\\dfrac{3}{2} - 1\\right| + |3 - 3| = \\dfrac{1}{2}$，故最小值为 $\\dfrac{1}{2}$"
          ],
          why: "用不等式求最值必须验证“能取到等号”，确认 $x = \\dfrac{3}{2}$ 使所有放缩同时取等，结论才严谨。"
        }
      ],
      crux: 2,
      end: [3, "故最小值为 $\\dfrac{1}{2}$"],
      check: "也可用零点分段验证：零点为 $x = 1$ 与 $x = \\dfrac{3}{2}$。当 $x < 1$ 时 $f(x) = -3x + 4$（递减）；当 $1 \\le x \\le \\dfrac{3}{2}$ 时 $f(x) = -x + 2$（仍递减）；当 $x > \\dfrac{3}{2}$ 时 $f(x) = 3x - 4$（递增）。因此最小值为 $f\\left(\\dfrac{3}{2}\\right) = \\dfrac{1}{2}$，与上述结果一致。",
      pitfalls: [
        "误套“两个绝对值相加在区间 $\\left[1, \\dfrac{3}{2}\\right]$ 上恒取最小值”，忽略了 $|2x - 3|$ 中 $x$ 的系数是 $2$ 而非 $1$，直接代入 $x = 1$ 会误算成 $1$。",
        "用不等式放缩后不检验取等条件：如果盲目配成 $f(x) \\ge \\left|(x - 1) - (2x - 3)\\right| = |2 - x|$，右端仍含 $x$ 且不能保证取等。"
      ],
      summary: "带系数的绝对值和求最小值：把系数化为 $1$ 后按“奇点偶段”找中位数零点，或拆项配对用绝对值三角不等式放缩并验证取等。"
    },

    "2": {
      answer: "$3$",
      knowledge: [
        {
          name: "平行线分线段成比例定理（A 字型）",
          content: "在三角形中，平行于一边的直线截另外两边，所得的对应线段成比例。求三角形内两条交线所分的线段比时，最通用的辅助线是**过其中一个分点作另一条截线的平行线**，构造出两个共用线段比的“A 字型”相似结构。"
        },
        {
          name: "梅涅劳斯定理（强基拓展）",
          content: "一条直线截 $\\triangle ABC$ 的三边（或延长线）于点 $D, E, F$，则 $\\dfrac{AF}{FB} \\cdot \\dfrac{BD}{DC} \\cdot \\dfrac{CE}{EA} = 1$（绕三角形一圈：顶点$\\to$分点$\\to$顶点，首尾相接乘积为 $1$）。熟记此定理可快速检验填空题。"
        }
      ],
      keys: [
        {
          q: "$D$ 是 $AC$ 的中点",
          m: "说明 $AD = DC$，后续把 $DH$ 用 $DC$ 表示出来就能立刻得到 $AD : DH$。",
          at: [[2, "$AD = DC$"]]
        },
        {
          q: "$E$ 是 $BC$ 上靠近 $B$ 的三等分点",
          m: "注意“靠近 $B$”意味着 $BE$ 占 $1$ 份、$EC$ 占 $2$ 份，即 $BE : EC = 1 : 2$。",
          at: [[1, "$BE : EC = 1 : 2$"]]
        },
        {
          q: "$BD$ 与 $AE$ 交于点 $F$",
          m: "要求 $AE$ 上被 $BD$ 分成的比例 $AF : FE$，过点 $E$ 作 $BD$ 的平行线交 $AC$ 于点 $H$，即可把 $BC$ 上的比倒到 $AC$ 上，再倒到 $AE$ 上。",
          at: [[1, "过点 $E$ 作 $EH \\parallel BD$ 交 $AC$ 于点 $H$"]]
        },
        {
          goal: true,
          q: "$AF = \\lambda FE$",
          m: "实质是求线段比值 $\\lambda = \\dfrac{AF}{FE}$。"
        }
      ],
      idea: "要求 $AF : FE$，过点 $E$ 作 $EH \\parallel BD$ 交 $AC$ 于点 $H$：先在 $\\triangle CBD$ 中把 $BE : EC = 1 : 2$ 转化为 $DH : HC = 1 : 2$，再结合中点条件 $AD = DC$ 求出 $AD : DH$，最后在 $\\triangle AEH$ 中直接得到 $AF : FE = AD : DH$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><g stroke="#1f2937" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><polygon points="195,35 55,200 285,200"/><line x1="55" y1="200" x2="240" y2="117.5"/><line x1="195" y1="35" x2="131.67" y2="200"/></g><line x1="131.67" y1="200" x2="255" y2="145" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="6,4"/><line x1="147.5" y1="158.75" x2="240" y2="117.5" stroke="#2563eb" stroke-width="2.4"/><g fill="#1f2937"><circle cx="195" cy="35" r="2.8"/><circle cx="55" cy="200" r="2.8"/><circle cx="285" cy="200" r="2.8"/><circle cx="240" cy="117.5" r="2.8"/><circle cx="131.67" cy="200" r="2.8"/><circle cx="147.5" cy="158.75" r="2.8"/></g><circle cx="255" cy="145" r="3.4" fill="#e11d48"/><g fill="#111827" font-family="Times New Roman, serif" font-style="italic" font-size="17"><text x="199" y="27">A</text><text x="36" y="216">B</text><text x="292" y="216">C</text><text x="249" y="114">D</text><text x="125" y="221">E</text><text x="155" y="175">F</text><text x="264" y="148" fill="#e11d48">H</text></g><g font-family="sans-serif" font-size="11.5" font-weight="bold"><text x="86" y="217" fill="#059669">1份</text><text x="200" y="217" fill="#059669">2份</text><text x="226" y="75" fill="#2563eb">3份</text><text x="256" y="132" fill="#e11d48">1份</text><text x="275" y="175" fill="#059669">2份</text></g></svg>',
          caption: "过点 $E$ 作 $EH \\parallel BD$ 交 $AC$ 于点 $H$，通过两条平行线把边 $BC$ 上的 $1:2$ 两次传递，直接看出 $AD : DH = 3 : 1$。",
          legend: [
            { color: "#e11d48", style: "dash", label: "辅助线 $EH \\parallel BD$" },
            { color: "#2563eb", style: "solid", label: "与 $EH$ 平行的线段 $FD$" }
          ]
        }
      ],
      steps: [
        {
          title: "作平行线，在 $\\triangle CBD$ 中转化比例",
          work: [
            "过点 $E$ 作 $EH \\parallel BD$ 交 $AC$ 于点 $H$",
            "因为 $E$ 是 $BC$ 上靠近 $B$ 的三等分点，所以 $BE : EC = 1 : 2$",
            "在 $\\triangle CBD$ 中，由 $EH \\parallel BD$ 得 $\\dfrac{DH}{HC} = \\dfrac{BE}{EC} = \\dfrac{1}{2}$，故 $DH = \\dfrac{1}{3}DC$"
          ],
          why: "平行线分线段成比例定理可以把 $BC$ 上的分点比无损地转移到 $AC$ 边上，让它与中点 $D$ 会合。"
        },
        {
          title: "结合中点条件求 $AD$ 与 $DH$ 的比",
          work: [
            "因为 $D$ 是 $AC$ 的中点，所以 $AD = DC$",
            "因此 $\\dfrac{AD}{DH} = \\dfrac{DC}{\\frac{1}{3}DC} = 3$"
          ],
          why: "令 $DH = 1$ 份，则 $HC = 2$ 份，$DC = 3$ 份，由中点性质立刻得 $AD = 3$ 份，所以 $AD : DH = 3 : 1$。"
        },
        {
          title: "在 $\\triangle AEH$ 中再转化一次，求 $\\lambda$",
          work: [
            "在 $\\triangle AEH$ 中，因为 $FD \\parallel EH$，",
            "由平行线分线段成比例定理得 $\\dfrac{AF}{FE} = \\dfrac{AD}{DH} = 3$",
            "即 $AF = 3FE$，所以 $\\lambda = 3$"
          ],
          why: "$F$ 在 $BD$ 上，所以 $FD$ 是 $BD$ 的一部分，自然平行于 $EH$，构成以 $A$ 为顶点的“A 字型”比例结构。"
        }
      ],
      crux: 2,
      end: [3, "所以 $\\lambda = 3$"],
      check: "用梅涅劳斯定理交叉验算：在 $\\triangle ACE$ 中，截线 $B$-$F$-$D$ 交三边（或延长线）于 $B, F, D$，有 $\\dfrac{AF}{FE} \\cdot \\dfrac{EB}{BC} \\cdot \\dfrac{CD}{DA} = 1$，代入 $\\dfrac{EB}{BC} = \\dfrac{1}{3}$、$\\dfrac{CD}{DA} = 1$，得 $\\lambda \\times \\dfrac{1}{3} \\times 1 = 1 \\Rightarrow \\lambda = 3$，完全吻合。",
      pitfalls: [
        "把“靠近 $B$ 的三等分点”看反成“靠近 $C$”（即误把 $BE : EC$ 当成 $2 : 1$），从而把答案算成 $\\dfrac{3}{2}$。",
        "用梅涅劳斯定理时把 $\\dfrac{EB}{BC}$ 错写成 $\\dfrac{EB}{EC} = \\dfrac{1}{2}$，忘记截点 $B$ 是在 $EC$ 延长线上，两段分别是 $EB$ 和 $BC$。"
      ],
      summary: "三角形内两交线求线段比：过一个分点作另一条线的平行线，通过“两次 A 字型转化”即可稳拿满分，填空题再用梅涅劳斯定理快速验算。"
    },

    "3": {
      answer: "$-2$",
      knowledge: [
        {
          name: "无理数构造一元二次降幂等式",
          content: "当已知 $a = \\dfrac{p \\pm \\sqrt{q}}{r}$ 且要求高次代数式的值时，切忌直接把无理数代入计算！正确做法是先**移项把根号单独留在等号一边**，再两边平方消去根号，得到形如 $a^{2} = ka + b$ 的二次等式，反复用它把 $a^{5}, a^{4}, a^{3}, a^{2}$ 逐步降成一次式或直接整体代换。"
        },
        {
          name: "黄金分割数的特殊性质",
          content: "数 $a = \\dfrac{\\sqrt{5} - 1}{2} \\approx 0.618$ 是黄金分割比，它满足极简洁的等式 $a^{2} + a = 1$（即 $a^{2} = 1 - a$，以及 $a^{2} - 1 = -a$），利用它做高次降幂往往会产生大量抵消。"
        }
      ],
      keys: [
        {
          q: "$a = \\dfrac{\\sqrt{5} - 1}{2}$",
          m: "移项平方消去根号，得出核心关系 $a^{2} + a = 1$，为整体代换和降幂做好准备。",
          at: [[1, "$a^{2} + a = 1$"]]
        },
        {
          goal: true,
          q: "$\\dfrac{a^{5} + a^{4} - 2a^{3} - a^{2} - a + 2}{a^{3} - a} =$",
          m: "把分子、分母分别用 $a^{2} + a = 1$ 降次化简到只剩同一幂次（或一次式），约去公因式即得常数。"
        }
      ],
      idea: "先由 $a = \\dfrac{\\sqrt{5} - 1}{2}$ 移项平方得到 $a^{2} + a = 1$（即 $a^{2} = 1 - a$），观察分子中恰好藏着 $a^{3}(a^{2} + a)$ 和 $-(a^{2} + a)$，整体代换后瞬间降到三次以下，再化简分母 $a^{3} - a = -a^{2}$，上下约分立得结果。",
      steps: [
        {
          title: "消去根号，建立二次降幂等式",
          work: [
            "由 $a = \\dfrac{\\sqrt{5} - 1}{2}$ 得 $2a = \\sqrt{5} - 1$，移项得 $2a + 1 = \\sqrt{5}$",
            "两边平方得 $(2a + 1)^{2} = 5$，即 $4a^{2} + 4a + 1 = 5$",
            "两边同除以 $4$ 化简得 $a^{2} + a = 1$（即 $a^{2} = 1 - a$，且 $a^{2} - 1 = -a$）"
          ],
          why: "把无理数转化为整系数二次方程，是处理所有高次无理数求值题的第一步。"
        },
        {
          title: "利用 $a^{2} + a = 1$ 整体代换化简分子",
          work: [
            "分子 $= a^{5} + a^{4} - 2a^{3} - a^{2} - a + 2$",
            "$= a^{3}(a^{2} + a) - 2a^{3} - (a^{2} + a) + 2$",
            "$= a^{3} \\cdot 1 - 2a^{3} - 1 + 2 = 1 - a^{3}$",
            "再将 $a^{2} = 1 - a$ 代入得 $1 - a^{3} = 1 - a \\cdot a^{2} = 1 - a(1 - a) = (1 - a) + a^{2} = a^{2} + a^{2} = 2a^{2}$"
          ],
          why: "相邻两项 $a^{5} + a^{4}$ 提取 $a^{3}$ 后恰好出现 $a^{2} + a$，一次代换就能消去五次和四次项，再把 $1 - a$ 换回 $a^{2}$ 让分子干净地变成单项式 $2a^{2}$。"
        },
        {
          title: "化简分母并约分求值",
          work: [
            "分母 $= a^{3} - a = a(a^{2} - 1) = a(-a) = -a^{2}$",
            "因为 $a = \\dfrac{\\sqrt{5} - 1}{2} > 0$，所以 $a^{2} \\ne 0$",
            "原式 $= \\dfrac{2a^{2}}{-a^{2}} = -2$"
          ],
          why: "利用 $a^{2} - 1 = -a$ 把分母也化为单项式 $-a^{2}$，与分子的 $2a^{2}$ 直接约去 $a^{2}$，避免再代回无理数。"
        }
      ],
      crux: 1,
      end: [3, "原式 $= \\dfrac{2a^{2}}{-a^{2}} = -2$"],
      check: "也可用一次式表示分子分母再检验：由 $a^{2} = 1 - a$，分子 $2a^{2} = 2 - 2a$，分母 $-a^{2} = a - 1$，比值 $\\dfrac{2 - 2a}{a - 1} = \\dfrac{-2(a - 1)}{a - 1} = -2$（$a \\ne 1$），完全一致。",
      pitfalls: [
        "直接把 $a = \\dfrac{\\sqrt{5} - 1}{2}$ 硬算五次方，计算量巨大且极易算错符号。",
        "配方平方时把 $2a = \\sqrt{5} - 1$ 直接两边平方写成 $4a^{2} = 6 - 2\\sqrt{5}$，没有先把 $-1$ 移到左边导致根号消不掉。"
      ],
      summary: "见到形如 $a = \\dfrac{\\sqrt{5} - 1}{2}$ 的高次求值题，立刻“移项平方造方程”得 $a^{2} + a = 1$，然后整体代换、逐次降幂即可化繁为简。"
    },

    "4": {
      answer: "$5$ 或 $-7$",
      knowledge: [
        {
          name: "二元二次多项式的待定系数法（双十字相乘法）",
          content: "若二元二次多项式 $Ax^{2} + Bxy + Cy^{2} + Dx + Ey + F$ 能分解为两个一次因式之积，那么它的二次齐次部分 $Ax^{2} + Bxy + Cy^{2}$ 必然等于这两个一次因式里一次项的乘积。先分解二次项，再设常数项为 $c, f$，通过对比一次项和常数项系数即可确定未知参数。"
        },
        {
          name: "主元判别式法（强基拓展）",
          content: "把多项式看作关于 $x$ 的一元二次多项式 $x^{2} + (y - 2)x + (-2y^{2} + my - 3)$，若它能分解为两个有理系数一次式之积，则关于 $x$ 的判别式 $\\Delta(y)$ 必为关于 $y$ 的完全平方式（即 $\\Delta(y)$ 本身的判别式为 $0$）。"
        }
      ],
      keys: [
        {
          q: "$x^{2} + xy - 2y^{2} - 2x + my - 3 = (ax + by + c)(dx + ey + f)$",
          m: "先用十字相乘法分解二次齐次部分 $x^{2} + xy - 2y^{2} = (x + 2y)(x - y)$，确定两因式中 $x, y$ 的系数结构。",
          at: [[1, "$x^{2} + xy - 2y^{2} = (x + 2y)(x - y)$"]]
        },
        {
          q: "$a, b, c, d, e, f$ 均为整数",
          m: "限制了 $a, d$ 只能同为 $1$ 或同为 $-1$，且 $c, f$ 必须是 $-3$ 的整数因子对，确保解有限且无遗漏。",
          at: [[2, "整数因子对"]]
        },
        {
          goal: true,
          q: "$m =$",
          m: "求出所有满足条件的 $m$ 值（注意两个因式中的 $c$ 与 $f$ 互换地位时会得到不同的 $m$）。"
        }
      ],
      idea: "先把二次齐次部分分解为 $(x + 2y)(x - y)$，再利用“两因式同乘 $-1$ 积不变”将分解形式设为 $(x + 2y + c)(x - y + f)$，展开对比 $x$ 项与常数项求出所有整数对 $(c, f)$，最后分别代入算出 $m$。",
      steps: [
        {
          title: "分解二次齐次项，设出含待定常数的因式",
          work: [
            "观察二次项，用十字相乘法分解：$x^{2} + xy - 2y^{2} = (x + 2y)(x - y)$",
            "因为 $a, b, c, d, e, f$ 均为整数，且 $(ax + by)(dx + ey) = x^{2} + xy - 2y^{2}$，",
            "若把两个因式同时乘 $-1$，乘积不变，故不妨设原式 $= (x + 2y + c)(x - y + f)$（其中 $c, f$ 为整数）"
          ],
          why: "$x^{2} + xy - 2y^{2}$ 在整数范围内（不计同时取负和交换顺序）只有唯一分解 $(x + 2y)(x - y)$，这样就把 $6$ 个未知整数瞬间减少到只剩 $c, f$ 两个。"
        },
        {
          title: "展开对比系数，求出所有整数对 $(c, f)$",
          work: [
            "展开右边：$(x + 2y + c)(x - y + f) = x^{2} + xy - 2y^{2} + (c + f)x + (2f - c)y + cf$",
            "对比等式两边同类项系数，得 $\\begin{cases} c + f = -2 \\\\ cf = -3 \\\\ m = 2f - c \\end{cases}$",
            "在整数范围内，满足 $cf = -3$ 且 $c + f = -2$ 的整数因子对 $(c, f)$ 有两组：$(-3, 1)$ 与 $(1, -3)$"
          ],
          why: "两个因式分别是 $x + 2y + c$ 和 $x - y + f$，它们关于 $c, f$ 并不对称（一个带 $+2y$，一个带 $-y$），所以 $(-3, 1)$ 与 $(1, -3)$ 是两种本质不同的分解，都要保留。"
        },
        {
          title: "分类代入求出所有 $m$ 值",
          work: [
            "当 $c = -3, f = 1$ 时，$m = 2 \\times 1 - (-3) = 5$",
            "当 $c = 1, f = -3$ 时，$m = 2 \\times (-3) - 1 = -7$",
            "综上所述，$m = 5$ 或 $-7$"
          ],
          why: "逐组代入 $m = 2f - c$，即可不重不漏地得到全部答案。"
        }
      ],
      crux: 2,
      end: [3, "$m = 5$ 或 $-7$"],
      check: "回代验算两种分解：$(x + 2y - 3)(x - y + 1) = x^{2} + xy - 2y^{2} - 2x + 5y - 3$；$(x + 2y + 1)(x - y - 3) = x^{2} + xy - 2y^{2} - 2x - 7y - 3$。再以判别式法交叉检验：$\\Delta_{x} = (y - 2)^{2} - 4(-2y^{2} + my - 3) = 9y^{2} - 4(m + 1)y + 16 = (3y \\pm 4)^{2} \\Rightarrow 4(m + 1) = \\pm 24 \\Rightarrow m = 5$ 或 $-7$，完全一致。",
      pitfalls: [
        "因为 $c + f = -2$ 与 $cf = -3$ 对称，误以为只需要算一组 $(c, f) = (-3, 1)$ 而漏掉交换后的 $(1, -3)$，导致少写一个答案。",
        "用判别式法得到 $9y^{2} - 4(m + 1)y + 16$ 为完全平方式时，忘记中间项系数可以为正也可以为负（漏掉 $\\pm$ 号）。"
      ],
      summary: "二元二次多项式可分解求参数：先拆二次齐次项，再设常数待定系数对比，切记不对称的因式要考虑常数项互换的两种情形。"
    },

    "5": {
      answer: "$\\dfrac{\\sqrt{5} - 1}{4}$",
      stemIssue: "原卷文字误将正五边形写作“$ABCDEF$”（多了一个顶点字母），结合原题配图及“正五边形”条件，实为正五边形 $ABCDE$，本题已据图规范为 $ABCDE$。",
      knowledge: [
        {
          name: "正多边形的内角公式",
          content: "正 $n$ 边形的每个内角为 $\\dfrac{(n - 2) \\times 180^{\\circ}}{n} = 180^{\\circ} - \\dfrac{360^{\\circ}}{n}$。对于正五边形（$n = 5$），每个内角均为 $108^{\\circ}$。"
        },
        {
          name: "黄金三角形（顶角 $36^{\\circ}$、底角 $72^{\\circ}$）",
          content: "顶角为 $36^{\\circ}$、底角为 $72^{\\circ}$ 的等腰三角形叫做黄金三角形。作其中一个底角的平分线，会把原三角形分成一个小黄金三角形和一个钝角等腰三角形，从而利用相似推出**腰与底的比**等于黄金比 $\\dfrac{\\sqrt{5} + 1}{2}$，底与腰的比等于 $\\dfrac{\\sqrt{5} - 1}{2}$。"
        }
      ],
      keys: [
        {
          q: "$ABCDE$ 是一个正五边形",
          m: "各边相等，每个内角为 $108^{\\circ}$，可先算出 $\\angle ACB = 36^{\\circ}$，进而得出 $\\angle ACD = 72^{\\circ}$。",
          at: [[1, "每个内角为 $108^{\\circ}$"]]
        },
        {
          goal: true,
          q: "$\\cos\\angle ACD =$",
          m: "即求 $\\cos 72^{\\circ}$ 的精确值；将 $\\angle ACD$ 放进等腰 $\\triangle ACD$ 中，用黄金三角形相似求边长比再作高即可求得。"
        }
      ],
      idea: "先用正五边形内角 $108^{\\circ}$ 算出 $\\angle ACD = 72^{\\circ}$；再连接 $AD$ 得到 $36^{\\circ}$-$72^{\\circ}$-$72^{\\circ}$ 的黄金三角形 $\\triangle ACD$，作底角平分线 $DP$ 构造相似三角形求出对角线与边长之比 $\\dfrac{AC}{CD} = \\dfrac{1 + \\sqrt{5}}{2}$，最后过 $A$ 作高 $AH \\perp CD$ 直接读出 $\\cos\\angle ACD = \\dfrac{CH}{AC}$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><polygon points="170,38 115.92,204.43 224.08,204.43" fill="#fef2f2" stroke="none"/><g stroke="#1f2937" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><polygon points="170,38 82.5,101.57 115.92,204.43 224.08,204.43 257.5,101.57"/><line x1="170" y1="38" x2="115.92" y2="204.43"/></g><line x1="170" y1="38" x2="224.08" y2="204.43" stroke="#e11d48" stroke-width="2" stroke-dasharray="6,4"/><line x1="224.08" y1="204.43" x2="136.58" y2="140.86" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/><line x1="170" y1="38" x2="170" y2="204.43" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/><path d="M 170 194.4 L 160 194.4 L 160 204.4" fill="none" stroke="#059669" stroke-width="1.5"/><path d="M 122.7 183.5 A 22 22 0 0 1 137.9 204.4" fill="none" stroke="#e11d48" stroke-width="1.6"/><path d="M 200.1 204.4 A 24 24 0 0 1 204.7 190.3" fill="none" stroke="#2563eb" stroke-width="1.5"/><path d="M 199.8 186.8 A 30 30 0 0 1 214.8 175.9" fill="none" stroke="#2563eb" stroke-width="1.5"/><g fill="#1f2937"><circle cx="170" cy="38" r="2.6"/><circle cx="82.5" cy="101.57" r="2.6"/><circle cx="115.92" cy="204.43" r="2.6"/><circle cx="224.08" cy="204.43" r="2.6"/><circle cx="257.5" cy="101.57" r="2.6"/></g><circle cx="136.58" cy="140.86" r="3.2" fill="#2563eb"/><circle cx="170" cy="204.43" r="3" fill="#059669"/><g fill="#111827" font-family="Times New Roman, serif" font-style="italic" font-size="17"><text x="170" y="27" text-anchor="middle">A</text><text x="63" y="105">B</text><text x="100" y="222">C</text><text x="229" y="222">D</text><text x="266" y="105">E</text><text x="119" y="142" fill="#2563eb">P</text><text x="165" y="224" fill="#059669">H</text></g><g font-family="sans-serif" font-size="11.5" font-weight="bold"><text x="135" y="198" fill="#e11d48">72°</text><text x="179" y="199" fill="#2563eb">36°</text><text x="187" y="176" fill="#2563eb">36°</text></g></svg>',
          caption: "连接 $AD$ 得黄金三角形 $\\triangle ACD$，作底角平分线 $DP$ 得 $\\triangle ACD \\sim \\triangle DCP$，再作高 $AH \\perp CD$ 求 $\\cos 72^{\\circ}$。",
          legend: [
            { color: "#e11d48", style: "dash", label: "对角线 $AD$（与 $AC$ 等长）" },
            { color: "#2563eb", style: "dash", label: "角平分线 $DP$（构造相似）" },
            { color: "#059669", style: "dash", label: "高线 $AH \\perp CD$（三线合一）" }
          ]
        }
      ],
      steps: [
        {
          title: "利用正五边形内角算出 $\\angle ACD$",
          work: [
            "正五边形每个内角为 $108^{\\circ}$，且 $BA = BC$",
            "在等腰 $\\triangle ABC$ 中，$\\angle ACB = \\dfrac{180^{\\circ} - \\angle B}{2} = \\dfrac{180^{\\circ} - 108^{\\circ}}{2} = 36^{\\circ}$",
            "因此 $\\angle ACD = \\angle BCD - \\angle ACB = 108^{\\circ} - 36^{\\circ} = 72^{\\circ}$"
          ],
          why: "求三角函数值的第一步永远是先把角的度数算清楚，发现是特殊的 $72^{\\circ}$ 后立刻联想到黄金三角形。"
        },
        {
          title: "连接 $AD$ 并作角平分线 $DP$，构造黄金三角形相似",
          work: [
            "连接 $AD$，由正五边形对称性知 $AC = AD$，$\\angle ADC = \\angle ACD = 72^{\\circ}$，$\\angle CAD = 36^{\\circ}$",
            "作 $\\angle ADC$ 的平分线交 $AC$ 于点 $P$，则 $\\angle CDP = \\angle ADP = 36^{\\circ}$",
            "在 $\\triangle DCP$ 中，$\\angle DPC = 180^{\\circ} - 72^{\\circ} - 36^{\\circ} = 72^{\\circ} = \\angle DCP$，故 $DP = DC$",
            "又 $\\angle ADP = \\angle CAD = 36^{\\circ}$，故 $AP = DP = DC$"
          ],
          why: "把 $72^{\\circ}$ 底角平分成两个 $36^{\\circ}$，既造出了新的等腰三角形 $\\triangle ADP$ 和 $\\triangle DCP$，又让 $\\triangle DCP$ 的三个内角与大三角形 $\\triangle ACD$ 完全相同。"
        },
        {
          title: "由相似比列方程，求对角线与边长之比",
          work: [
            "设 $CD = 1$，$AC = x$（$x > 1$），则 $AP = DC = 1$，$PC = AC - AP = x - 1$",
            "因为 $\\angle ACD = \\angle DCP = 72^{\\circ}$，$\\angle CAD = \\angle CDP = 36^{\\circ}$，所以 $\\triangle ACD \\sim \\triangle DCP$",
            "从而 $\\dfrac{AC}{DC} = \\dfrac{DC}{PC}$，即 $\\dfrac{x}{1} = \\dfrac{1}{x - 1}$，整理得 $x^{2} - x - 1 = 0$",
            "解得 $x = \\dfrac{1 + \\sqrt{5}}{2}$（负根 $\\dfrac{1 - \\sqrt{5}}{2} < 0$ 舍去）"
          ],
          why: "设 $CD = 1$ 可以消除边长字母干扰，相似比例直接化为经典的黄金分割一元二次方程。"
        },
        {
          title: "作底边上的高求 $\\cos\\angle ACD$",
          work: [
            "过点 $A$ 作 $AH \\perp CD$ 于点 $H$，因 $AC = AD$，由等腰三角形三线合一得 $CH = \\dfrac{1}{2}CD = \\dfrac{1}{2}$",
            "在 $\\mathrm{Rt}\\triangle AHC$ 中，$\\cos\\angle ACD = \\dfrac{CH}{AC} = \\dfrac{\\frac{1}{2}}{\\frac{1 + \\sqrt{5}}{2}} = \\dfrac{1}{\\sqrt{5} + 1}$",
            "分母有理化：$\\cos\\angle ACD = \\dfrac{\\sqrt{5} - 1}{(\\sqrt{5} + 1)(\\sqrt{5} - 1)} = \\dfrac{\\sqrt{5} - 1}{4}$"
          ],
          why: "把 $72^{\\circ}$ 放进直角三角形 $\\mathrm{Rt}\\triangle AHC$ 中，邻边 $CH$ 和斜边 $AC$ 均已求出，直接用余弦定义计算并有理化即可。"
        }
      ],
      crux: 2,
      end: [4, "$\\cos\\angle ACD = \\dfrac{\\sqrt{5} - 1}{(\\sqrt{5} + 1)(\\sqrt{5} - 1)} = \\dfrac{\\sqrt{5} - 1}{4}$"],
      check: "数值与三角恒等式双重验算：$\\cos 72^{\\circ} \\approx 0.3090$，$\\dfrac{\\sqrt{5} - 1}{4} \\approx \\dfrac{2.2361 - 1}{4} = 0.3090$；另外设 $\\theta = 18^{\\circ}$，由 $\\sin 2\\theta = \\cos 3\\theta$ 得 $4\\sin^{2}\\theta + 2\\sin\\theta - 1 = 0$，同样解得 $\\cos 72^{\\circ} = \\sin 18^{\\circ} = \\dfrac{\\sqrt{5} - 1}{4}$。",
      pitfalls: [
        "误把正五边形的中心角 $72^{\\circ}$ 当成内角，或者误把 $\\angle ACD$ 算成 $108^{\\circ} \\div 2 = 54^{\\circ}$。",
        "求出对角线与边长之比 $x = \\dfrac{\\sqrt{5} + 1}{2}$ 后，在 $\\mathrm{Rt}\\triangle AHC$ 中忘记取 $CD$ 的一半 $CH = \\dfrac{1}{2}$，导致结果多乘了一个 $2$（误答 $\\dfrac{\\sqrt{5} - 1}{2}$）。"
      ],
      summary: "见到正五边形或 $36^{\\circ}$、$72^{\\circ}$ 的三角函数值，立刻联想黄金三角形“作底角平分线构造相似”求边比 $\\dfrac{\\sqrt{5} + 1}{2}$，记住 $\\cos 72^{\\circ} = \\sin 18^{\\circ} = \\dfrac{\\sqrt{5} - 1}{4}$。"
    },

    "6": {
      answer: "$\\dfrac{17}{35}$",
      knowledge: [
        {
          name: "网格最短路径的组合计数公式",
          content: "在矩形网格中，从左下角走到右上角（横向 $m$ 格、纵向 $n$ 格），任何一条最短路径都只能向右或向上走，总共恰走 $m + n$ 步，其中恰好有 $m$ 步向右、$n$ 步向上。只需从 $m + n$ 步中挑出哪 $n$ 步向上（其余自然向右），因此最短路径总数为组合数 $\\mathrm{C}_{m + n}^{n} = \\dfrac{(m + n)!}{m!\\,n!}$。"
        },
        {
          name: "补集思想（正难则反）与分步乘法原理",
          content: "直接数“不经过某点 $M$”的路径往往很散，但“必须经过点 $M$”的路径被点 $M$ 清晰地切成 $A \\to M$ 和 $M \\to B$ 两段，用乘法原理即可快速算清。再用“总路径数 $-$ 经过 $M$ 的路径数”即可得出不经过 $M$ 的路径数。"
        }
      ],
      keys: [
        {
          q: "沿网格线的最短路径",
          m: "只能向右或向上移动；读图可知整个网格宽 $4$ 格、高 $3$ 格，所以从 $A$ 到 $B$ 共需向右 $4$ 步、向上 $3$ 步。",
          at: [[1, "向右 $4$ 步、向上 $3$ 步"]]
        },
        {
          q: "点 $M$ 在从 $A$ 向右 $2$ 格、向上 $2$ 格的格点处",
          src: "题图",
          m: "将必经点 $M$ 的路径分为 $A \\to M$（右 $2$ 上 $2$）和 $M \\to B$（右 $2$ 上 $1$）两个独立阶段。",
          at: [[2, "$A \\to M$ 需向右 $2$ 步、向上 $2$ 步"]]
        },
        {
          goal: true,
          q: "不经过点 $M$ 的概率",
          m: "先求不经过 $M$ 的最短路径条数，再除以总最短路径条数。"
        }
      ],
      idea: "采用“正难则反”的补集思想：先用组合数算出 $A \\to B$ 的全部最短路径数；再把经过 $M$ 的路径拆成 $A \\to M$ 和 $M \\to B$ 两段相乘；两数相减即得不经过 $M$ 的路径数，除以总路径数得概率。",
      figures: [
        {
          svg: '<svg viewBox="0 0 360 245" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><rect x="60" y="90" width="120" height="120" fill="#fef2f2"/><rect x="180" y="30" width="120" height="60" fill="#eff6ff"/><g stroke="#334155" stroke-width="1.6" fill="none"><rect x="60" y="30" width="240" height="180"/><line x1="120" y1="30" x2="120" y2="210"/><line x1="180" y1="30" x2="180" y2="210"/><line x1="240" y1="30" x2="240" y2="210"/><line x1="60" y1="90" x2="300" y2="90"/><line x1="60" y1="150" x2="300" y2="150"/></g><g font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle"><circle cx="60" cy="210" r="10" fill="#059669"/><text x="60" y="214" fill="#ffffff">1</text><circle cx="120" cy="210" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="120" y="214" fill="#059669">1</text><circle cx="180" cy="210" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="180" y="214" fill="#059669">1</text><circle cx="240" cy="210" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="240" y="214" fill="#059669">1</text><circle cx="300" cy="210" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="300" y="214" fill="#059669">1</text><circle cx="60" cy="150" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="60" y="154" fill="#059669">1</text><circle cx="120" cy="150" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="120" y="154" fill="#059669">2</text><circle cx="180" cy="150" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="180" y="154" fill="#059669">3</text><circle cx="240" cy="150" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="240" y="154" fill="#059669">4</text><circle cx="300" cy="150" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="300" y="154" fill="#059669">5</text><circle cx="60" cy="90" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="60" y="94" fill="#059669">1</text><circle cx="120" cy="90" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="120" y="94" fill="#059669">3</text><circle cx="180" cy="90" r="11" fill="#e11d48"/><text x="180" y="94" fill="#ffffff">0</text><circle cx="240" cy="90" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="240" y="94" fill="#059669">4</text><circle cx="300" cy="90" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="300" y="94" fill="#059669">9</text><circle cx="60" cy="30" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="60" y="34" fill="#059669">1</text><circle cx="120" cy="30" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="120" y="34" fill="#059669">4</text><circle cx="180" cy="30" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="180" y="34" fill="#059669">4</text><circle cx="240" cy="30" r="10" fill="#ffffff" stroke="#059669" stroke-width="1.3"/><text x="240" y="34" fill="#059669">8</text><circle cx="300" cy="30" r="12" fill="#2563eb"/><text x="300" y="34" fill="#ffffff">17</text></g><g font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#111827"><text x="36" y="218">A</text><text x="318" y="35">B</text><text x="195" y="109" fill="#e11d48">M</text></g></svg>',
          caption: "格点圆圈内的数字是用“标数法”直接算出的绕开点 $M$（将 $M$ 置为 $0$）到达各格点的最短路径数，到终点 $B$ 恰好为 $17$ 条。",
          legend: [
            { color: "#e11d48", style: "fill", label: "$A \\to M$ 子网格（$6$ 条），标数法禁点置 $0$" },
            { color: "#2563eb", style: "fill", label: "$M \\to B$ 子网格（$3$ 条），终点绕行总计 $17$ 条" }
          ]
        }
      ],
      steps: [
        {
          title: "求从 $A$ 到 $B$ 的所有最短路径总数",
          work: [
            "由图知网格横向有 $4$ 格、纵向有 $3$ 格，从 $A$ 到 $B$ 需向右 $4$ 步、向上 $3$ 步，共 $7$ 步",
            "从 $7$ 步中任选 $3$ 步向上（其余 $4$ 步向右），最短路径总数为 $\\mathrm{C}_{7}^{3} = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$（条）"
          ],
          why: "最短路径不能向左或向下回头，因此每条路径唯一对应于“哪 $3$ 步向上走”的选择方案。"
        },
        {
          title: "分两段求经过点 $M$ 的最短路径数",
          work: [
            "第一段：$A \\to M$ 需向右 $2$ 步、向上 $2$ 步，路径数为 $\\mathrm{C}_{4}^{2} = \\dfrac{4 \\times 3}{2 \\times 1} = 6$（条）",
            "第二段：$M \\to B$ 需向右 $2$ 步、向上 $1$ 步，路径数为 $\\mathrm{C}_{3}^{1} = 3$（条）",
            "由分步乘法计数原理，经过点 $M$ 的最短路径共有 $6 \\times 3 = 18$（条）"
          ],
          why: "到达点 $M$ 后再走到 $B$ 是前后相接的两个独立步骤，必须用乘法而不是加法。"
        },
        {
          title: "用总路径数减去必经路径数，求出概率",
          work: [
            "不经过点 $M$ 的最短路径数为 $35 - 18 = 17$（条）",
            "因为所有最短路径概率均等，所以不经过点 $M$ 的概率为 $P = \\dfrac{17}{35}$"
          ],
          why: "“经过 $M$”与“不经过 $M$”互为对立事件，二者路径数之和等于总路径数 $35$。"
        }
      ],
      crux: 2,
      end: [3, "概率为 $P = \\dfrac{17}{35}$"],
      check: "如上方“标数法”配图所示，令 $A$ 点标 $1$、$M$ 点标 $0$，其余每个格点的数等于它左邻格点与下邻格点之和，逐格相加得终点 $B$ 处的绕行路径数为 $17$ 条（不设禁点时终点为 $35$ 条），与 $\\dfrac{17}{35}$ 完全吻合。",
      pitfalls: [
        "数网格时把“格点数”（$5$ 条竖线、$4$ 条横线）当成“步数”，误算出向右 $5$ 步、向上 $4$ 步。",
        "求经过 $M$ 的路径数时，把两段的结果误相加成 $6 + 3 = 9$（忘记分步用乘法），或者算完 $18$ 后直接把 $\\dfrac{18}{35}$ 当成了“不经过 $M$”的概率。"
      ],
      summary: "网格最短路径“避开某点”问题：用组合数算“总路径 $-$ 两段相乘”，再用“禁点标 $0$ 的标数法”复核，零基础也能确保万无一失。"
    },

    "7": {
      answer: "$2$",
      stemIssue: "原卷文字在切线段 $O_{1}A$、$O_{1}B$ 前误多印了圆号“$\\odot$”（写作“$\\odot O_{1}A$、$\\odot O_{1}B$”），实指过点 $O_{1}$ 作 $\\odot O_{2}$ 的两条切线 $O_{1}A$、$O_{1}B$，本题已按几何原意规范表述。",
      knowledge: [
        {
          name: "切线的性质与切线长定理的对称性",
          content: "圆的切线垂直于过切点的半径（见到切点立刻**连圆心与切点**造直角）。从圆外一点引圆的两条切线，连结该点与圆心的线段不仅平分两条切线的夹角，而且是整个图形的对称轴。"
        },
        {
          name: "等腰三角形三线合一与垂径定理",
          content: "当直线平分等腰三角形顶角时，它必垂直平分底边。本题中 $O_{1}M = O_{1}N = R$，连心线 $O_{1}O_{2}$ 平分 $\\angle MO_{1}N$，因此 $O_{1}O_{2}$ 垂直平分弦 $MN$，把求弦长 $MN$ 转化为在直角三角形中求半弦 $MP$。"
        }
      ],
      keys: [
        {
          q: "$O_{2}C$、$O_{2}D$ 分别切 $\\odot O_{1}$ 于点 $C$、$D$",
          m: "连圆心与切点 $O_{1}D$ 及连心线 $O_{1}O_{2}$，立得 $O_{1}D \\perp O_{2}D$ 且 $O_{1}O_{2}$ 平分 $\\angle CO_{2}D$。",
          at: [[1, "$O_{1}D \\perp O_{2}D$"]]
        },
        {
          q: "$\\angle CO_{2}D = 60^{\\circ}$",
          m: "由角平分线得 $\\angle O_{1}O_{2}D = 30^{\\circ}$，在 $\\mathrm{Rt}\\triangle O_{1}DO_{2}$ 中“$30^{\\circ}$ 所对直角边等于斜边一半”，秒出大圆半径 $R$。",
          at: [[1, "$\\angle O_{1}O_{2}D = \\dfrac{1}{2}\\angle CO_{2}D = 30^{\\circ}$"]]
        },
        {
          q: "$O_{1}A$、$O_{1}B$ 分别切 $\\odot O_{2}$ 于点 $A$、$B$，交 $\\odot O_{1}$ 于点 $M$、$N$",
          m: "连 $O_{2}A$ 和弦 $MN$（交 $O_{1}O_{2}$ 于 $P$），得 $O_{2}A \\perp O_{1}A$ 且 $O_{1}O_{2}$ 垂直平分 $MN$，从而构造出共锐角的两个相似直角三角形。",
          at: [[2, "$O_{1}O_{2}$ 垂直平分 $MN$"]]
        },
        {
          q: "$O_{1}O_{2} = 10$，$r = 2$",
          m: "代入相似比 $\\dfrac{MP}{O_{2}A} = \\dfrac{O_{1}M}{O_{1}O_{2}}$，即可算出半弦 $MP$。",
          at: [[2, "$\\dfrac{MP}{O_{2}A} = \\dfrac{O_{1}M}{O_{1}O_{2}}$"]]
        },
        {
          goal: true,
          q: "$MN =$",
          m: "求出 $MP$ 后乘 $2$ 即得弦长 $MN$。"
        }
      ],
      idea: "见切点连半径、连两圆圆心 $O_{1}O_{2}$：先在含 $30^{\\circ}$ 角的 $\\mathrm{Rt}\\triangle O_{1}DO_{2}$ 中求出大圆半径 $R = 5$；再连接 $O_{2}A$ 与弦 $MN$（交 $O_{1}O_{2}$ 于 $P$），利用 $\\mathrm{Rt}\\triangle O_{1}PM \\sim \\mathrm{Rt}\\triangle O_{1}AO_{2}$ 求出半弦 $MP = 1$，乘 $2$ 得 $MN = 2$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><g stroke="#475569" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="125" cy="115" r="92.5"/><circle cx="310" cy="115" r="37"/><line x1="125" y1="115" x2="302.6" y2="78.75"/><line x1="125" y1="115" x2="302.6" y2="151.25"/><line x1="310" y1="115" x2="171.25" y2="34.89"/><line x1="310" y1="115" x2="171.25" y2="195.11"/></g><line x1="125" y1="115" x2="310" y2="115" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6,4"/><line x1="125" y1="115" x2="171.25" y2="34.89" stroke="#059669" stroke-width="1.8" stroke-dasharray="5,3"/><line x1="310" y1="115" x2="302.6" y2="78.75" stroke="#059669" stroke-width="1.8" stroke-dasharray="5,3"/><line x1="215.63" y1="96.5" x2="215.63" y2="133.5" stroke="#e11d48" stroke-width="2.4"/><path d="M 167.0 42.3 L 174.4 46.5 L 178.6 39.1" fill="none" stroke="#059669" stroke-width="1.5"/><path d="M 295.3 80.2 L 296.8 87.6 L 304.1 86.1" fill="none" stroke="#059669" stroke-width="1.5"/><path d="M 208.6 115 L 208.6 108 L 215.6 108" fill="none" stroke="#e11d48" stroke-width="1.5"/><g fill="#1f2937"><circle cx="125" cy="115" r="3"/><circle cx="310" cy="115" r="3"/></g><g fill="#e11d48"><circle cx="215.63" cy="96.5" r="3"/><circle cx="215.63" cy="133.5" r="3"/><circle cx="215.63" cy="115" r="2.8"/></g><g fill="#111827" font-family="Times New Roman, serif" font-style="italic" font-size="15.5"><text x="103" y="131">O<tspan dy="3" font-size="10.5" font-style="normal">1</tspan></text><text x="315" y="121">O<tspan dy="3" font-size="10.5" font-style="normal">2</tspan></text><text x="172" y="25">D</text><text x="172" y="214">C</text><text x="303" y="70">A</text><text x="303" y="168">B</text><text x="211" y="88" fill="#e11d48">M</text><text x="211" y="152" fill="#e11d48">N</text><text x="220" y="129" fill="#e11d48">P</text></g><g font-family="sans-serif" font-size="11" font-weight="bold"><text x="132" y="76" fill="#059669">R=5</text><text x="275" y="106" fill="#059669">r=2</text><text x="255" y="110" fill="#2563eb">30°</text></g></svg>',
          caption: "连心线 $O_{1}O_{2}$ 与两条切点半径构造出两个直角三角形：先由 $\\mathrm{Rt}\\triangle O_{1}DO_{2}$ 求 $R = 5$，再由 $\\mathrm{Rt}\\triangle O_{1}PM \\sim \\mathrm{Rt}\\triangle O_{1}AO_{2}$ 求 $MP = 1$。",
          legend: [
            { color: "#2563eb", style: "dash", label: "连心线 $O_{1}O_{2} = 10$" },
            { color: "#059669", style: "dash", label: "切点半径 $O_{1}D \\perp O_{2}D$、$O_{2}A \\perp O_{1}A$" },
            { color: "#e11d48", style: "solid", label: "所求弦 $MN$（$O_{1}O_{2} \\perp MN$ 于 $P$）" }
          ]
        }
      ],
      steps: [
        {
          title: "连 $O_{1}O_{2}$、$O_{1}D$，求出 $\\odot O_{1}$ 的半径 $R$",
          work: [
            "连接 $O_{1}O_{2}$、$O_{1}D$",
            "因为 $O_{2}C$、$O_{2}D$ 分别切 $\\odot O_{1}$ 于点 $C$、$D$，所以 $O_{1}D \\perp O_{2}D$，且 $\\angle O_{1}O_{2}D = \\dfrac{1}{2}\\angle CO_{2}D = 30^{\\circ}$",
            "在 $\\mathrm{Rt}\\triangle O_{1}DO_{2}$ 中，$R = O_{1}D = O_{1}O_{2} \\cdot \\sin 30^{\\circ} = 10 \\times \\dfrac{1}{2} = 5$"
          ],
          why: "“见切点，连圆心”立得直角，再结合两圆的轴对称性得到 $30^{\\circ}$ 特殊角，算出大圆半径 $R = 5$。"
        },
        {
          title: "连 $O_{2}A$ 与弦 $MN$，证明直角三角形相似",
          work: [
            "连接 $O_{2}A$ 与弦 $MN$，设 $MN$ 交 $O_{1}O_{2}$ 于点 $P$",
            "因为 $O_{1}A$、$O_{1}B$ 切 $\\odot O_{2}$ 于点 $A$、$B$，所以 $O_{2}A \\perp O_{1}A$，且 $O_{1}O_{2}$ 平分 $\\angle MO_{1}N$",
            "又 $O_{1}M = O_{1}N = R$，由等腰三角形三线合一知 $O_{1}O_{2}$ 垂直平分 $MN$，故 $\\angle O_{1}PM = 90^{\\circ}$，$MN = 2MP$",
            "在 $\\mathrm{Rt}\\triangle O_{1}PM$ 和 $\\mathrm{Rt}\\triangle O_{1}AO_{2}$ 中，公共角 $\\angle MO_{1}P = \\angle AO_{1}O_{2}$，所以 $\\triangle O_{1}PM \\sim \\triangle O_{1}AO_{2}$，得 $\\dfrac{MP}{O_{2}A} = \\dfrac{O_{1}M}{O_{1}O_{2}}$"
          ],
          why: "两个直角三角形共一个锐角 $\\angle AO_{1}O_{2}$（也等价于同一锐角的正弦值相等：$\\sin\\angle AO_{1}O_{2} = \\dfrac{MP}{O_{1}M} = \\dfrac{O_{2}A}{O_{1}O_{2}}$），直接把未知的 $MP$ 和已知线段 $r, R, O_{1}O_{2}$ 联系起来。"
        },
        {
          title: "代入数据算出 $MP$ 和 $MN$",
          work: [
            "代入 $O_{2}A = r = 2$，$O_{1}M = R = 5$，$O_{1}O_{2} = 10$，得 $\\dfrac{MP}{2} = \\dfrac{5}{10}$",
            "解得 $MP = 1$，因此 $MN = 2MP = 2$"
          ],
          why: "由 $MN = 2MP$ 即可得到整条弦的长。"
        }
      ],
      crux: 2,
      end: [3, "因此 $MN = 2MP = 2$"],
      check: "也可用坐标几何验算：建系使 $O_{1}(0, 0)$、$O_{2}(10, 0)$，则 $R = 5$，切线 $O_{1}A$ 与 $x$ 轴夹角正弦值为 $\\dfrac{2}{10} = \\dfrac{1}{5}$，点 $M$ 纵坐标为 $R \\cdot \\dfrac{1}{5} = 1$，点 $N$ 纵坐标为 $-1$，故 $MN = 1 - (-1) = 2$；且 $R + r = 7 < 10$，两圆确实外离，图形成立。",
      pitfalls: [
        "算出半弦 $MP = 1$ 后忘记乘 $2$，直接填成 $1$。",
        "误把 $\\angle CO_{2}D = 60^{\\circ}$ 当成 $\\angle O_{1}O_{2}D = 60^{\\circ}$，把大圆半径误算成 $R = 5\\sqrt{3}$。"
      ],
      summary: "两圆切线求弦长：牢记“连圆心线 + 连切点半径”，利用轴对称造垂径直角三角形，再借共角直角三角形相似（或同角正弦）列比例式一步求解。"
    },

    "8": {
      answer: "$59$",
      knowledge: [
        {
          name: "韦达定理消参法",
          content: "对于一元二次方程 $x^{2} + px + q = 0$，若两根为 $m, n$，则 $m + n = -p$，$mn = q$。当参数同时出现在一次项和常数项时，常常通过两个韦达等式消去参数，得到只含两根 $m, n$ 的整系数不定方程。"
        },
        {
          name: "形如 $mn - k(m + n) = 0$ 的因式分解技巧",
          content: "遇到 $mn - km - kn = 0$ 型不定方程，两边同时加上 $k^{2}$ 即可凑成乘积形式 $(m - k)(n - k) = k^{2}$。然后利用整数因子分解枚举所有可能解。"
        }
      ],
      keys: [
        {
          q: "$x^{2} - ax + 4a = 0$",
          m: "设两根为 $m, n$，由韦达定理得 $m + n = a$，$mn = 4a$，消去 $a$ 立得 $mn = 4(m + n)$。",
          at: [[1, "$m + n = a$，$mn = 4a$"]]
        },
        {
          q: "只有整数根",
          m: "说明方程存在实根（$\\Delta \\ge 0$）且两根 $m, n$ 均为整数（允许相等的整数重根），同时保证了 $a = m + n$ 必为整数。",
          at: [[1, "$m, n$ 均为整数"]]
        },
        {
          q: "正实数 $a$",
          m: "即 $a > 0$，从而 $m + n > 0$ 且 $mn = 4a > 0$，推出两根均为正整数，可据此快速排除负因子分解。",
          at: [[2, "两根均为正整数"]]
        },
        {
          goal: true,
          q: "所有正实数 $a$ 的和",
          src: "所求",
          m: "列出全部满足条件的正实数 $a$ 并相加求和。"
        }
      ],
      idea: "设方程的两个整数根为 $m, n$，用韦达定理得 $m + n = a$ 与 $mn = 4a$，消去 $a$ 并配常数分解为 $(m - 4)(n - 4) = 16$；再由 $a > 0$ 推出 $m, n$ 同为正整数，排除负因子对，枚举 $16$ 的全部正因子对即可算出所有 $a$ 并求和。",
      steps: [
        {
          title: "由韦达定理消去参数 $a$",
          work: [
            "设方程的两个根为 $m, n$（不妨设 $m \\le n$），由题意 $m, n$ 均为整数",
            "由韦达定理得 $m + n = a$，$mn = 4a$",
            "消去 $a$，得 $mn = 4(m + n)$"
          ],
          why: "题目只说 $a$ 是“正实数”，并未直接说 $a$ 是整数；通过设整数根 $m, n$ 用韦达定理，既把未知数全变成整数，又消掉了参数 $a$。"
        },
        {
          title: "配常数因式分解，并用正根条件排除负因子",
          work: [
            "将 $mn - 4m - 4n = 0$ 两边同加 $16$，因式分解得 $(m - 4)(n - 4) = 16$",
            "因为 $a > 0$，所以 $m + n = a > 0$ 且 $mn = 4a > 0$，故两根均为正整数，即 $m \\ge 1$，$n \\ge 1$",
            "由此得 $m - 4 \\ge -3$，$n - 4 \\ge -3$",
            "若 $m - 4 < 0$ 且 $n - 4 < 0$，则 $(m - 4)(n - 4) \\le (-3) \\times (-3) = 9 < 16$，矛盾！因此 $m - 4$ 与 $n - 4$ 必同为正整数"
          ],
          why: "整数方程 $(m - 4)(n - 4) = 16$ 本来还有负因子分解，必须借助 $m, n \\ge 1$ 严谨排除，避免漏解或误增解。"
        },
        {
          title: "枚举全部正因子对并求所有 $a$ 的和",
          work: [
            "因 $0 < m - 4 \\le n - 4$ 且 $(m - 4)(n - 4) = 16$，正因子对共有 $3$ 组：",
            "① $m - 4 = 1, n - 4 = 16 \\Rightarrow (m, n) = (5, 20) \\Rightarrow a = m + n = 25$",
            "② $m - 4 = 2, n - 4 = 8 \\Rightarrow (m, n) = (6, 12) \\Rightarrow a = m + n = 18$",
            "③ $m - 4 = 4, n - 4 = 4 \\Rightarrow (m, n) = (8, 8) \\Rightarrow a = m + n = 16$",
            "故满足条件的所有正实数 $a$ 的和为 $25 + 18 + 16 = 59$"
          ],
          why: "因为设了 $m \\le n$，每组 $(m - 4, n - 4)$ 唯一对应一个无序根对和一个 $a$ 值，不重不漏。"
        }
      ],
      crux: 2,
      end: [3, "所有正实数 $a$ 的和为 $25 + 18 + 16 = 59$"],
      check: "把三个 $a$ 值逐一代回原方程验根：$a = 25$ 时 $(x - 5)(x - 20) = 0$；$a = 18$ 时 $(x - 6)(x - 12) = 0$；$a = 16$ 时 $(x - 8)^{2} = 0$（重根 $x_{1} = x_{2} = 8$ 仍为整数根）。全部满足题意。",
      pitfalls: [
        "漏掉重根情形 $(m - 4, n - 4) = (4, 4)$，少加了 $a = 16$，误答 $43$。",
        "没有先用 $m, n \\ge 1$ 检验负因子对，盲目把 $m - 4 = -4, n - 4 = -4$（对应 $m = n = 0, a = 0$）算进去，或误以为“正实数 $a$”允许 $a$ 是非整数而无从下手。"
      ],
      summary: "含参一元二次方程整数根问题：优先用韦达定理消参化成 $(m - k)(n - k) = C$，结合参数符号限定因子范围，逐一枚举并验根。"
    },

    "9": {
      answer: "$4050$",
      knowledge: [
        {
          name: "复合平移函数的奇偶性翻译（对称轴与对称中心）",
          content: "判断 $f(x + a)$ 的奇偶性时，**只把自变量本身取相反数**（即把 $x$ 换成 $-x$，切勿把括号整体变号！）：\n- 若 $g(x) = f(x + a)$ 为偶函数，则 $g(-x) = g(x) \\Leftrightarrow f(a - x) = f(a + x)$，图象关于直线 $x = a$ 轴对称。\n- 若 $h(x) = f(x + b) - c$ 为奇函数，则 $h(-x) = -h(x) \\Leftrightarrow f(b - x) + f(b + x) = 2c$，图象关于点 $(b, c)$ 中心对称，且当定义域为 $\\mathbf{R}$ 时必有 $h(0) = 0 \\Rightarrow f(b) = c$。"
        },
        {
          name: "双对称推周期规律",
          content: "一个函数如果既有对称轴 $x = a$，又有对称中心 $(b, c)$（$a \\ne b$），那么它一定是周期函数，周期为 $T = 4|b - a|$。本题中对称轴 $x = 1$、对称中心 $(2, 2)$，故周期 $T = 4|2 - 1| = 4$。"
        }
      ],
      keys: [
        {
          q: "$f(x + 1)$ 是偶函数",
          m: "将 $x$ 换为 $-x$ 得 $f(1 - x) = f(1 + x)$，做代换整理成 $f(2 - x) = f(x)$。",
          at: [[1, "$f(2 - x) = f(x)$"]]
        },
        {
          q: "$f(x + 2) - 2$ 是奇函数",
          m: "将 $x$ 换为 $-x$ 得 $f(2 - x) - 2 = -[f(2 + x) - 2]$，即 $f(2 - x) + f(2 + x) = 4$，令 $x = 0$ 立得 $f(2) = 2$。",
          at: [[2, "$f(2 - x) + f(2 + x) = 4$"]]
        },
        {
          q: "$f(1) = 0$",
          m: "结合 $f(2) = 2$ 和递推式 $f(x) + f(x + 2) = 4$，就能算出一个完整周期里的全部 $4$ 个函数值。",
          at: [[4, "$f(1) = 0$"]]
        },
        {
          goal: true,
          q: "$f(1) + f(2) + \\cdots + f(2026)$",
          m: "用 $2026$ 除以周期 $4$ 分组求和：$2026 = 506 \\times 4 + 2$。"
        }
      ],
      idea: "先把偶函数和奇函数条件严格翻译成两个恒等式 $f(2 - x) = f(x)$ 与 $f(2 - x) + f(2 + x) = 4$，联立消去 $f(2 - x)$ 得到半周期反对称式 $f(x) + f(x + 2) = 4$，从而推出周期 $T = 4$；接着算出前 $4$ 项和为 $8$，最后按周期分组求前 $2026$ 项总和。",
      figures: [
        {
          svg: '<svg viewBox="0 0 380 215" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><defs><marker id="q9_arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#475569"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="40" y1="125" x2="355" y2="125"/><line x1="40" y1="85" x2="355" y2="85"/><line x1="40" y1="45" x2="355" y2="45"/></g><line x1="80" y1="22" x2="80" y2="178" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5,4"/><g stroke="#475569" stroke-width="1.6" fill="none"><line x1="30" y1="165" x2="362" y2="165" marker-end="url(#q9_arr)"/><line x1="45" y1="185" x2="45" y2="20" marker-end="url(#q9_arr)"/></g><polyline points="45,105 80,165 115,105 150,45 185,105 220,165 255,105 290,45 325,105" fill="none" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/><path d="M 80 186 L 80 194 L 220 194 L 220 186" fill="none" stroke="#059669" stroke-width="1.6"/><g fill="#0f172a"><circle cx="80" cy="165" r="3.8"/><circle cx="150" cy="45" r="3.8"/><circle cx="185" cy="105" r="3.8"/><circle cx="220" cy="165" r="3.8"/><circle cx="255" cy="105" r="3.8"/><circle cx="290" cy="45" r="3.8"/><circle cx="325" cy="105" r="3.8"/></g><circle cx="115" cy="105" r="4.8" fill="#e11d48"/><g fill="#1e293b" font-family="Times New Roman, serif" font-size="13"><text x="366" y="169" font-style="italic">x</text><text x="52" y="24" font-style="italic">y</text><text x="76" y="180">1</text><text x="111" y="180">2</text><text x="146" y="180">3</text><text x="181" y="180">4</text><text x="216" y="180">5</text><text x="251" y="180">6</text><text x="286" y="180">7</text><text x="321" y="180">8</text><text x="32" y="169">0</text><text x="32" y="109">2</text><text x="32" y="49">4</text></g><g font-family="sans-serif" font-size="11.5" font-weight="bold"><text x="86" y="34" fill="#2563eb">对称轴 x=1</text><text x="122" y="114" fill="#e11d48">对称中心 (2,2)</text><text x="150" y="209" text-anchor="middle" fill="#059669">一个周期 T=4：0+2+4+2=8</text></g></svg>',
          caption: "满足全部条件的典型周期函数示意：对称轴 $x = 1$ 与对称中心 $(2, 2)$ 共同决定周期 $T = 4$，整点值以 $0, 2, 4, 2$ 循环。",
          legend: [
            { color: "#2563eb", style: "dash", label: "对称轴 $x = 1$（由 $f(x+1)$ 偶函数得）" },
            { color: "#e11d48", style: "mark", label: "对称中心 $(2, 2)$（由 $f(x+2)-2$ 奇函数得）" },
            { color: "#059669", style: "solid", label: "周期 $T = 4$，每周期和为 $8$" }
          ]
        }
      ],
      steps: [
        {
          title: "翻译偶函数条件，得出轴对称等式",
          work: [
            "设 $g(x) = f(x + 1)$，因 $g(x)$ 是偶函数，有 $g(-x) = g(x)$，即 $f(1 - x) = f(1 + x)$",
            "令 $t = 1 + x$（则 $1 - x = 2 - t$），代入并换回字母 $x$，得 $f(2 - x) = f(x)$"
          ],
          why: "把 $f(1 - x) = f(1 + x)$ 改写成含 $f(2 - x)$ 的形式，恰好能与下一步奇函数给出的 $f(2 - x)$ 直接对接。"
        },
        {
          title: "翻译奇函数条件，并直接求出 $f(2)$",
          work: [
            "设 $h(x) = f(x + 2) - 2$，因 $h(x)$ 是定义在 $\\mathbf{R}$ 上的奇函数，有 $h(-x) = -h(x)$",
            "即 $f(2 - x) - 2 = -[f(2 + x) - 2]$，整理得 $f(2 - x) + f(2 + x) = 4$",
            "令 $x = 0$，得 $2f(2) = 4$，解得 $f(2) = 2$"
          ],
          why: "定义在 $\\mathbf{R}$ 上的奇函数必满足 $h(0) = 0$，顺手就能白得 $f(2) = 2$ 这个关键初值。"
        },
        {
          title: "联立两式推导周期 $T = 4$",
          work: [
            "将 $f(2 - x) = f(x)$ 代入 $f(2 - x) + f(2 + x) = 4$，得 $f(x) + f(x + 2) = 4$",
            "用 $x + 2$ 替换上式中的 $x$，得 $f(x + 2) + f(x + 4) = 4$",
            "两式相减（或代入消元）得 $f(x + 4) = 4 - f(x + 2) = 4 - [4 - f(x)] = f(x)$，故函数周期 $T = 4$"
          ],
          why: "凡是推出 $f(x) + f(x + a) = C$（常数），前进两步必然抵消常数 $C$ 得到周期 $2a$，这是抽象函数求周期的黄金模型。"
        },
        {
          title: "求一个周期内各项之和，并分组计算前 $2026$ 项和",
          work: [
            "已知 $f(1) = 0$，已求得 $f(2) = 2$",
            "由 $f(x) + f(x + 2) = 4$，分别令 $x = 1, 2$ 得 $f(3) = 4 - f(1) = 4$，$f(4) = 4 - f(2) = 2$",
            "一个周期的和为 $f(1) + f(2) + f(3) + f(4) = 0 + 2 + 4 + 2 = 8$",
            "因为 $2026 = 506 \\times 4 + 2$，所以 $f(1) + f(2) + \\cdots + f(2026) = 506 \\times 8 + f(1) + f(2) = 4048 + 0 + 2 = 4050$"
          ],
          why: "每连续 $4$ 项之和恒为 $8$，只需把总项数 $2026$ 做带余除法拆成 $506$ 个整周期再加前 $2$ 项即可。"
        }
      ],
      crux: 3,
      end: [4, "$f(1) + f(2) + \\cdots + f(2026) = 506 \\times 8 + f(1) + f(2) = 4048 + 0 + 2 = 4050$"],
      check: "可构造具体函数 $f(x) = 2 - 2\\cos\\left(\\dfrac{\\pi}{2}(x - 1)\\right)$ 验算：$f(x + 1) = 2 - 2\\cos\\left(\\dfrac{\\pi}{2}x\\right)$ 是偶函数，$f(x + 2) - 2 = 2\\sin\\left(\\dfrac{\\pi}{2}x\\right)$ 是奇函数，且 $f(1) = 0, f(2) = 2, f(3) = 4, f(4) = 2$，前 $2026$ 项和确为 $506 \\times 8 + 0 + 2 = 4050$。",
      pitfalls: [
        "把“$f(x + 1)$ 是偶函数”错写成 $f(-x - 1) = f(x + 1)$（误把括号整体变号而非只把 $x$ 换为 $-x$）。",
        "把 $f(x + 2) - 2$ 是奇函数错写成 $f(-x + 2) - 2 = -f(x + 2) - 2$（忘记给减号后面的 $-2$ 也要变号）。",
        "算余项时误把余下的 $2$ 项算成 $f(0) + f(1)$ 而不是 $f(1) + f(2)$。"
      ],
      summary: "抽象函数奇偶求周期求和：牢记“奇偶只换 $x$ 不换常数”，先译等式消元得 $f(x) + f(x + 2) = 4 \\Rightarrow T = 4$，再带余除法分组求和。"
    },

    "10": {
      answer: "（1）证明见解析；（2）① $AB = \\dfrac{1}{\\cos\\alpha} + \\dfrac{8}{\\sin\\alpha}$；② $5\\sqrt{5}$",
      knowledge: [
        {
          name: "三元立方和因式分解公式与三元均值不等式",
          content: "恒等式 $a^{3} + b^{3} + c^{3} - 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} - ab - bc - ca) = \\dfrac{1}{2}(a + b + c)[(a - b)^{2} + (b - c)^{2} + (c - a)^{2}]$。当 $a, b, c \\ge 0$ 时立得 $a^{3} + b^{3} + c^{3} \\ge 3abc$（当且仅当 $a = b = c$ 时取等）。令 $a = \\sqrt[3]{x}, b = \\sqrt[3]{y}, c = \\sqrt[3]{z}$（$x, y, z \\ge 0$），即得常用的**三元基本不等式**：$x + y + z \\ge 3\\sqrt[3]{xyz}$（当且仅当 $x = y = z$ 时取等）。"
        },
        {
          name: "同角三角函数基本关系",
          content: "对锐角 $\\alpha$，有 $\\sin^{2}\\alpha + \\cos^{2}\\alpha = 1$ 与 $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$。把 $\\dfrac{1}{\\cos^{2}\\alpha}$、$\\dfrac{1}{\\sin^{2}\\alpha}$、$\\dfrac{1}{\\sin\\alpha\\cos\\alpha}$ 的分子 $1$ 换成 $\\sin^{2}\\alpha + \\cos^{2}\\alpha$，即可全部统一化为关于 $t = \\tan\\alpha$ 的代数式。"
        }
      ],
      keys: [
        {
          q: "由平方非负，$(a - b)^{2} \\ge 0 \\Leftrightarrow a^{2} + b^{2} \\ge 2ab$",
          m: "提示第（1）问用“作差因式分解再配成三个平方和”来证明，完全不超纲。",
          at: [[1, "$= \\dfrac{1}{2}(a + b + c)[(a - b)^{2} + (b - c)^{2} + (c - a)^{2}]$"]]
        },
        {
          q: "对 $a \\ge 0$，$b \\ge 0$，$c \\ge 0$",
          m: "既保证 $a + b + c \\ge 0$，又保证当 $a + b + c = 0$ 时只能有 $a = b = c = 0$，从而使取等条件恰好等价于 $a = b = c$。",
          at: [[1, "$a + b + c \\ge 0$"]]
        },
        {
          q: "过点 $M(1, 8)$",
          m: "过 $M$ 分别向两坐标轴作垂线 $MH, MK$，立得 $MH = 8$、$MK = 1$，把坐标信息直接变成直角三角形的边长。",
          at: [[2, "$MH = 8$，$MK = 1$"]]
        },
        {
          q: "$\\angle MAO = \\alpha$",
          m: "由 $MK \\parallel OA$ 得同位角 $\\angle BMK = \\angle MAO = \\alpha$，分别在 $\\mathrm{Rt}\\triangle BMK$ 与 $\\mathrm{Rt}\\triangle MHA$ 中秒出 $MB$ 和 $MA$。",
          at: [[2, "$\\angle BMK = \\angle MAO = \\alpha$"]]
        },
        {
          goal: true,
          q: "求 $AB$ 长度的最小值",
          m: "把 $AB^{2}$ 统一成 $t = \\tan\\alpha$ 的分式和，再巧妙拆项凑出两组能同时在 $t = 2$ 处取等的三元基本不等式。"
        }
      ],
      idea: "第（1）问将 $a^{3} + b^{3} + c^{3} - 3abc$ 因式分解并配方为 $\\dfrac{1}{2}(a + b + c)[(a - b)^{2} + (b - c)^{2} + (c - a)^{2}]$ 即可证毕；第（2）问①过 $M$ 向两坐标轴作垂线，直接用两个直角三角形分别写出 $MB = \\dfrac{1}{\\cos\\alpha}$ 与 $MA = \\dfrac{8}{\\sin\\alpha}$；第（2）问②将 $AB$ 平方后用 $\\sin^{2}\\alpha + \\cos^{2}\\alpha = 1$ 全部化为 $t = \\tan\\alpha$ 的式子，再把 $16t$ 与 $\\dfrac{16}{t}$ 拆成两半，直接两次套用第（1）问结论即得最小值 $5\\sqrt{5}$。",
      figures: [
        {
          svg: '<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff" rx="8"/><defs><marker id="q10_arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1f2937"/></marker></defs><g stroke="#1f2937" stroke-width="1.7" stroke-linecap="round" fill="none"><line x1="22" y1="212" x2="288" y2="212" marker-end="url(#q10_arr)"/><line x1="56" y1="240" x2="56" y2="16" marker-end="url(#q10_arr)"/><line x1="42" y1="18.4" x2="217" y2="238.4"/></g><line x1="91" y1="80" x2="91" y2="212" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/><line x1="56" y1="80" x2="91" y2="80" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/><path d="M 91 203 L 100 203 L 100 212" fill="none" stroke="#e11d48" stroke-width="1.5"/><path d="M 56 71 L 65 71 L 65 80" fill="none" stroke="#2563eb" stroke-width="1.5"/><path d="M 174.0 212.0 A 22 22 0 0 1 182.3 194.8" fill="none" stroke="#059669" stroke-width="1.8"/><path d="M 75.0 80.0 A 16 16 0 0 1 81.0 67.5" fill="none" stroke="#059669" stroke-width="1.8"/><g fill="#1f2937"><circle cx="91" cy="80" r="3.6"/><circle cx="196" cy="212" r="2.8"/><circle cx="56" cy="36" r="2.8"/></g><circle cx="91" cy="212" r="2.8" fill="#e11d48"/><circle cx="56" cy="80" r="2.8" fill="#2563eb"/><g fill="#111827" font-family="Times New Roman, serif" font-style="italic" font-size="16"><text x="292" y="217">x</text><text x="64" y="22">y</text><text x="36" y="229">O</text><text x="64" y="42">B</text><text x="204" y="202">A</text><text x="100" y="83">M<tspan font-style="normal" font-size="14">(1, 8)</tspan></text><text x="86" y="230" fill="#e11d48">H</text><text x="37" y="85" fill="#2563eb">K</text><text x="163" y="204" fill="#059669">α</text><text x="66" y="70" fill="#059669">α</text></g><g font-family="sans-serif" font-size="12" font-weight="bold"><text x="97" y="152" fill="#e11d48">8</text><text x="72" y="95" fill="#2563eb">1</text></g></svg>',
          caption: "过 $M(1, 8)$ 向坐标轴作双垂线 $MH, MK$，把斜线段 $AB$ 拆成两个含角 $\\alpha$ 的直角三角形斜边 $MB$ 与 $MA$ 之和。",
          legend: [
            { color: "#e11d48", style: "dash", label: "$MH \\perp x$ 轴，$MH = 8 \\Rightarrow MA = \\dfrac{8}{\\sin\\alpha}$" },
            { color: "#2563eb", style: "dash", label: "$MK \\perp y$ 轴，$MK = 1 \\Rightarrow MB = \\dfrac{1}{\\cos\\alpha}$" },
            { color: "#059669", style: "solid", label: "同位角 $\\angle BMK = \\angle MAO = \\alpha$" }
          ]
        }
      ],
      steps: [
        {
          title: "（1）作差因式分解并配成平方和，证明三元不等式",
          work: [
            "将 $a^{3} + b^{3} + c^{3} - 3abc$ 变形分解：",
            "$a^{3} + b^{3} + c^{3} - 3abc = (a + b)^{3} - 3ab(a + b) + c^{3} - 3abc$",
            "$= [(a + b) + c][(a + b)^{2} - (a + b)c + c^{2}] - 3ab(a + b + c)$",
            "$= (a + b + c)(a^{2} + b^{2} + c^{2} - ab - bc - ca)$",
            "$= \\dfrac{1}{2}(a + b + c)[(a - b)^{2} + (b - c)^{2} + (c - a)^{2}]$",
            "因为 $a \\ge 0, b \\ge 0, c \\ge 0$，所以 $a + b + c \\ge 0$，且 $(a - b)^{2} + (b - c)^{2} + (c - a)^{2} \\ge 0$",
            "故 $a^{3} + b^{3} + c^{3} - 3abc \\ge 0$，即 $a^{3} + b^{3} + c^{3} \\ge 3abc$",
            "等号成立当且仅当 $a + b + c = 0$（结合 $a, b, c \\ge 0$ 必有 $a = b = c = 0$）或 $(a - b)^{2} + (b - c)^{2} + (c - a)^{2} = 0$（即 $a = b = c$），合起来即当且仅当 $a = b = c$ 时取等号",
            "（推论：对任意 $x, y, z \\ge 0$，令 $a = \\sqrt[3]{x}, b = \\sqrt[3]{y}, c = \\sqrt[3]{z}$，得 $x + y + z \\ge 3\\sqrt[3]{xyz}$，当且仅当 $x = y = z$ 时取等号）"
          ],
          why: "利用 $(a + b)^{3} = a^{3} + b^{3} + 3ab(a + b)$ 和立方和公式可从零推出因式分解式；乘 $2$ 除 $2$ 配成三个完全平方之和，直接呼应题干“由平方非负”的思想。"
        },
        {
          title: "（2）① 作双垂线，用 $\\alpha$ 表示 $AB$ 的长度",
          work: [
            "过点 $M(1, 8)$ 分别作 $MH \\perp x$ 轴于点 $H$、$MK \\perp y$ 轴于点 $K$，则 $MH = 8$，$MK = 1$",
            "因为 $MK \\parallel OA$，所以同位角相等，即 $\\angle BMK = \\angle MAO = \\alpha$（$0^{\\circ} < \\alpha < 90^{\\circ}$）",
            "在 $\\mathrm{Rt}\\triangle MHA$ 中，$\\sin\\alpha = \\dfrac{MH}{MA} \\Rightarrow MA = \\dfrac{8}{\\sin\\alpha}$",
            "在 $\\mathrm{Rt}\\triangle BMK$ 中，$\\cos\\alpha = \\dfrac{MK}{MB} \\Rightarrow MB = \\dfrac{1}{\\cos\\alpha}$",
            "因为点 $M$ 在线段 $AB$ 上，所以 $AB = MB + MA = \\dfrac{1}{\\cos\\alpha} + \\dfrac{8}{\\sin\\alpha}$"
          ],
          why: "点 $M$ 把 $AB$ 分成 $MB$ 和 $MA$ 两段，作两轴垂线刚好让 $1$ 和 $8$ 成为两个直角三角形的已知直角边，无需高中截距式，仅用初中锐角三角函数就能两行写出结果。"
        },
        {
          title: "（2）② 平方化切，把 $AB^{2}$ 转化为单一正变量 $t = \\tan\\alpha$ 的代数式",
          work: [
            "将 $AB = \\dfrac{1}{\\cos\\alpha} + \\dfrac{8}{\\sin\\alpha}$ 两边平方：$AB^{2} = \\dfrac{1}{\\cos^{2}\\alpha} + \\dfrac{16}{\\sin\\alpha\\cos\\alpha} + \\dfrac{64}{\\sin^{2}\\alpha}$",
            "利用 $\\sin^{2}\\alpha + \\cos^{2}\\alpha = 1$ 进行“$1$ 的代换”：",
            "$\\dfrac{1}{\\cos^{2}\\alpha} = \\dfrac{\\sin^{2}\\alpha + \\cos^{2}\\alpha}{\\cos^{2}\\alpha} = 1 + \\tan^{2}\\alpha$，$\\dfrac{64}{\\sin^{2}\\alpha} = \\dfrac{64(\\sin^{2}\\alpha + \\cos^{2}\\alpha)}{\\sin^{2}\\alpha} = 64 + \\dfrac{64}{\\tan^{2}\\alpha}$",
            "$\\dfrac{16}{\\sin\\alpha\\cos\\alpha} = \\dfrac{16(\\sin^{2}\\alpha + \\cos^{2}\\alpha)}{\\sin\\alpha\\cos\\alpha} = 16\\tan\\alpha + \\dfrac{16}{\\tan\\alpha}$",
            "令 $t = \\tan\\alpha$（因 $0^{\\circ} < \\alpha < 90^{\\circ}$，故 $t > 0$），合并常数项得 $AB^{2} = 65 + t^{2} + 16t + \\dfrac{16}{t} + \\dfrac{64}{t^{2}}$"
          ],
          why: "$\\sin\\alpha$ 与 $\\cos\\alpha$ 相互制约，通过平方并“用 $1 = \\sin^{2}\\alpha + \\cos^{2}\\alpha$ 化切”，就能把双三角变量彻底变成单一自由正变量 $t > 0$。"
        },
        {
          title: "（2）② 拆项配凑，两次应用第（1）问三元均值不等式求最小值",
          work: [
            "观察 $t^{2}$ 与 $\\dfrac{16}{t}$、$16t$ 与 $\\dfrac{64}{t^{2}}$ 的次数关系，将 $16t$ 均分为 $8t + 8t$，将 $\\dfrac{16}{t}$ 均分为 $\\dfrac{8}{t} + \\dfrac{8}{t}$：",
            "$AB^{2} = 65 + \\left(t^{2} + \\dfrac{8}{t} + \\dfrac{8}{t}\\right) + \\left(8t + 8t + \\dfrac{64}{t^{2}}\\right)$",
            "对第一组用（1）的推论：$t^{2} + \\dfrac{8}{t} + \\dfrac{8}{t} \\ge 3\\sqrt[3]{t^{2} \\cdot \\dfrac{8}{t} \\cdot \\dfrac{8}{t}} = 3\\sqrt[3]{64} = 12$（当且仅当 $t^{2} = \\dfrac{8}{t}$ 即 $t = 2$ 时取等）",
            "对第二组用（1）的推论：$8t + 8t + \\dfrac{64}{t^{2}} \\ge 3\\sqrt[3]{8t \\cdot 8t \\cdot \\dfrac{64}{t^{2}}} = 3\\sqrt[3]{4096} = 48$（当且仅当 $8t = \\dfrac{64}{t^{2}}$ 即 $t = 2$ 时取等）",
            "两组不等式恰好在同一个 $t = 2$（即 $\\tan\\alpha = 2$）处同时取等号！",
            "所以 $AB^{2} \\ge 65 + 12 + 48 = 125$，又 $AB > 0$，故 $AB \\ge \\sqrt{125} = 5\\sqrt{5}$",
            "因此 $AB$ 长度的最小值为 $5\\sqrt{5}$"
          ],
          why: "$t^{2}$ 是 $2$ 次、$\\dfrac{1}{t}$ 是 $-1$ 次，需要“$1$ 个 $t^{2}$ 配 $2$ 个 $\\dfrac{1}{t}$”才能乘积消去 $t$；同理 $t$ 是 $1$ 次、$\\dfrac{1}{t^{2}}$ 是 $-2$ 次，需要“$2$ 个 $t$ 配 $1$ 个 $\\dfrac{1}{t^{2}}$”才能乘积消去 $t$——这正是题目特意在（1）先证三元均值不等式的用意！"
        }
      ],
      crux: 4,
      end: [4, "最小值为 $5\\sqrt{5}$"],
      check: "当 $\\tan\\alpha = 2$ 时，过 $M(1, 8)$ 且斜率为 $-2$ 的直线为 $y = -2x + 10$，交 $x$ 轴于 $A(5, 0)$、交 $y$ 轴于 $B(0, 10)$，此时 $AB = \\sqrt{5^{2} + 10^{2}} = \\sqrt{125} = 5\\sqrt{5}$；取附近直线如 $A(4, 0), B(0, \\frac{32}{3})$ 验算得 $AB = \\sqrt{16 + \\frac{1024}{9}} \\approx 11.39 > 5\\sqrt{5} \\approx 11.18$，最小值无误。",
      scoring: [
        "第（1）问（3 分）：正确写出 $a^{3} + b^{3} + c^{3} - 3abc = \\dfrac{1}{2}(a + b + c)[(a - b)^{2} + (b - c)^{2} + (c - a)^{2}]$ 得 2 分；完整说明非负性及“当且仅当 $a = b = c$ 取等”（含 $a + b + c = 0$ 的讨论）得 1 分。",
        "第（2）问①（3 分）：作出双垂线（或设截距列方程）并正确表示出 $MA = \\dfrac{8}{\\sin\\alpha}$、$MB = \\dfrac{1}{\\cos\\alpha}$ 得 2 分；得出 $AB = \\dfrac{1}{\\cos\\alpha} + \\dfrac{8}{\\sin\\alpha}$ 得 1 分。",
        "第（2）问②（4 分）：将 $AB^{2}$ 正确化为关于 $t = \\tan\\alpha$ 的表达式（或构造三元赫尔德不等式）得 2 分；正确利用（1）的结论求出下界 $5\\sqrt{5}$ 得 1 分；验证取等条件 $\\tan\\alpha = 2$ 成立得 1 分。"
      ],
      pitfalls: [
        "证明第（1）问时直接写出 $a^{2} + b^{2} + c^{2} \\ge ab + bc + ca$，但忘记讨论 $a + b + c = 0$ 也能让乘积为 $0$（需补充：因 $a, b, c \\ge 0$，故 $a + b + c = 0$ 也迫使 $a = b = c = 0$）。",
        "第（2）问②误把二元基本不等式直接套在 $\\dfrac{1}{\\cos\\alpha} + \\dfrac{8}{\\sin\\alpha} \\ge 2\\sqrt{\\dfrac{8}{\\sin\\alpha\\cos\\alpha}}$ 上，不仅右端不是定值，强行放缩 $\\sin\\alpha\\cos\\alpha \\le \\dfrac{1}{2}$ 时两个取等条件（$\\tan\\alpha = 8$ 与 $\\tan\\alpha = 1$）互相矛盾，会错算出 $8$。",
        "拆项后只算了最小值的下界，忘记验证两组不等式是否在同一个 $t$ 值处同时取等。"
      ],
      summary: "带三元均值铺垫的最值压轴题：先化归为单一正变量 $t$，再按指数抵消原则拆成“三个一组”应用 $x + y + z \\ge 3\\sqrt[3]{xyz}$，务必保证各组在同一 $t$ 处同步取等。"
    }
  }
};
