/* 2024年山东省实验中学科学素养能力测试（数理化综合）· 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-ssy-sci-2024"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "一元二次不等式解集与韦达定理",
          "content": "若一元二次不等式 $ax^{2} + bx + c > 0$ 的解集为 $(x_{1}, x_{2})$（开口向下、夹在两根之间），则必然有 $a < 0$，且 $x_{1}, x_{2}$ 是方程 $ax^{2} + bx + c = 0$ 的两根，满足 $x_{1} + x_{2} = -\\dfrac{b}{a}$，$x_{1}x_{2} = \\dfrac{c}{a}$。由此可将 $b, c$ 全部用单一参数 $a$ 表示出来。"
        },
        {
          "name": "整体换元法解高次不等式",
          "content": "当不等式中反复出现同一个式子（如 $x^{2} + 3$）时，令 $t = x^{2} + 3$，先把四次不等式降为一元二次不等式求出 $t$ 的范围，同时别忘隐含范围 $t \\ge 3$，再反解 $x$。"
        }
      ],
      "keys": [
        {
          "q": "若不等式 $ax^{2} + bx + c > 0$ 的解集是 $\\{x \\mid -2 < x < 1\\}$",
          "m": "解集为有限开区间说明抛物线开口向下（$a < 0$），且两根为 $-2$ 和 $1$，可用韦达定理把 $b, c$ 全部换成 $a$。",
          "at": [
            [
              1,
              "$a < 0$，$b = a$，$c = -2a$"
            ]
          ]
        },
        {
          "q": "$b(x^{2} + 3)^{2} - a(x^{2} + 3) + 6c > 0$",
          "m": "将 $b = a, c = -2a$ 代入并提出负系数 $a$，不等号方向反转；再令 $t = x^{2} + 3$ 降次求解。",
          "at": [
            [
              2,
              "$(x^{2} + 3)^{2} - (x^{2} + 3) - 12 < 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解集",
          "m": "反解 $x^{2} + 3$ 的范围得到 $x$ 的取值集合。"
        }
      ],
      "idea": "由已知二次不等式解集先确定 $a < 0$ 并用韦达定理得到 $b = a, c = -2a$；代入待解不等式并除以负数 $a$ 变号，再把 $x^{2} + 3$ 看作整体 $t$ 解二次不等式，即可反解出 $x$ 的范围。",
      "steps": [
        {
          "title": "用韦达定理将系数统一为 $a$",
          "work": [
            "因为 $ax^{2} + bx + c > 0$ 的解集为 $\\{x \\mid -2 < x < 1\\}$，所以 $a < 0$，且 $-2$ 与 $1$ 是 $ax^{2} + bx + c = 0$ 的两根",
            "由韦达定理：$-2 + 1 = -\\dfrac{b}{a}$，$(-2) \\times 1 = \\dfrac{c}{a}$，得 $a < 0$，$b = a$，$c = -2a$"
          ],
          "why": "三个未知系数 $a, b, c$ 无法直接解，利用解集端点即方程两根，可以把 $b, c$ 全化成 $a$ 的倍数，方便后续消去 $a$。"
        },
        {
          "title": "代入消参并换元降次",
          "work": [
            "将 $b = a, c = -2a$ 代入目标不等式得：$a(x^{2} + 3)^{2} - a(x^{2} + 3) - 12a > 0$",
            "两边同除以负数 $a$（不等号反向）：$(x^{2} + 3)^{2} - (x^{2} + 3) - 12 < 0$",
            "令 $t = x^{2} + 3$（因为任意实数的平方非负，即 $x^{2} \\ge 0$，所以 $t = x^{2} + 3 \\ge 3$），则 $t^{2} - t - 12 < 0$，即 $(t - 4)(t + 3) < 0$，解得 $-3 < t < 4$"
          ],
          "why": "除以 $a$ 时必须紧盯 $a < 0$ 这一符号条件，否则不等号会写反；换元把四次式变成熟悉的一元二次不等式。"
        },
        {
          "title": "还原 $x$ 得到最终解集",
          "work": [
            "结合 $t = x^{2} + 3 \\ge 3$ 与 $-3 < t < 4$，有 $3 \\le x^{2} + 3 < 4$，即 $0 \\le x^{2} < 1$",
            "解得 $-1 < x < 1$，故不等式的解集为 $\\{x \\mid -1 < x < 1\\}$，选 B"
          ],
          "why": "反解 $x^{2} < 1$ 直接得到开区间 $(-1, 1)$，无需再拆解多余情况。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "解集为 $\\{x \\mid -1 < x < 1\\}$，选 B"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "误把原不等式解集直接照搬，未代入新不等式求解。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $x^{2} + 3 < 4$ 得 $x^{2} < 1$，即 $-1 < x < 1$，完全正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若漏掉 $a < 0$ 变号会误解出 $t > 4$（即 $x < -1$ 或 $x > 1$），该项区间端点亦不对。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "未正确处理 $x^{2} + 3 < 4$，误把 $t < 4$ 当成 $x^{2} > 4$。"
        }
      ],
      "pitfalls": [
        "忽略 $a < 0$，两边直接同除以 $a$ 而忘记不等号反向，导致解出 $x^{2} + 3 > 4$。",
        "韦达定理符号记反，把 $-2 + 1 = -\\dfrac{b}{a}$ 错写成 $b = -a$。"
      ],
      "summary": "含参二次不等式给解集求另一不等式：先判首项符号并用韦达定理消参，再除以首项（注意变号）并换元求解。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "构造辅助函数判单调性",
          "content": "对任意 $x_{1} \\ne x_{2}$，若 $\\dfrac{g(x_{1}) - g(x_{2})}{x_{1} - x_{2}} < 0$，说明 $g(x_{1}) - g(x_{2})$ 与 $x_{1} - x_{2}$ 异号，即函数 $g(x)$ 在该区间上**单调递减**。本题分子为 $x_{1}f(x_{1}) - x_{2}f(x_{2})$，自然想到构造 $g(x) = xf(x)$。"
        },
        {
          "name": "奇偶函数的乘积性质",
          "content": "奇函数乘以奇函数得偶函数：因为 $y = x$ 是奇函数，$f(x)$ 也是奇函数，所以 $g(x) = xf(x)$ 满足 $g(-x) = (-x)f(-x) = (-x)[-f(x)] = xf(x) = g(x)$，是偶函数，图象关于 $y$ 轴对称。"
        }
      ],
      "keys": [
        {
          "q": "奇函数，且 $f(1) = 0$",
          "m": "由此可知 $f(-1) = -f(1) = 0$，且可借助奇偶性把 $(0, +\\infty)$ 上的正负号推广到 $(-\\infty, 0)$。",
          "at": [
            [
              2,
              "因为 $f(x)$ 是奇函数"
            ]
          ]
        },
        {
          "q": "$\\dfrac{x_{1}f(x_{1}) - x_{2}f(x_{2})}{x_{1} - x_{2}} < 0$",
          "m": "分式小于 $0$ 表明辅助函数 $g(x) = xf(x)$ 在 $(0, +\\infty)$ 上单调递减。",
          "at": [
            [
              1,
              "$g(x) = xf(x)$ 在 $(0, +\\infty)$ 上单调递减"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不等式 $f(x) < 0$ 的解集",
          "m": "分别确定 $x > 0$ 与 $x < 0$ 两段上使 $f(x) < 0$ 的区间再取并集。"
        }
      ],
      "idea": "令 $g(x) = xf(x)$，先由单调性定义看出 $g(x)$ 在 $(0, +\\infty)$ 上递减且 $g(1) = 0$，从而确定 $x > 0$ 时 $f(x)$ 的正负；再利用 $f(x)$ 是奇函数直接翻转得到 $x < 0$ 时的正负。",
      "steps": [
        {
          "title": "构造 $g(x) = xf(x)$ 确定正半轴符号",
          "work": [
            "令 $g(x) = xf(x)$，由条件可知 $g(x) = xf(x)$ 在 $(0, +\\infty)$ 上单调递减，且 $g(1) = 1 \\cdot f(1) = 0$",
            "当 $0 < x < 1$ 时，$g(x) > g(1) = 0$，即 $xf(x) > 0$；因 $x > 0$，故 $f(x) > 0$",
            "当 $x > 1$ 时，$g(x) < g(1) = 0$，即 $xf(x) < 0$；因 $x > 0$，故 $f(x) < 0$"
          ],
          "why": "单调性条件直接作用在 $xf(x)$ 上，以零点 $x = 1$ 为界，立即把 $(0, +\\infty)$ 分为正负两段。"
        },
        {
          "title": "利用奇函数性质推出负半轴符号",
          "work": [
            "因为 $f(x)$ 是奇函数，所以对 $x < 0$ 有 $-x > 0$ 且 $f(x) = -f(-x)$",
            "当 $-1 < x < 0$ 时，$0 < -x < 1$，故 $f(-x) > 0$，从而 $f(x) = -f(-x) < 0$",
            "当 $x < -1$ 时，$-x > 1$，故 $f(-x) < 0$，从而 $f(x) = -f(-x) > 0$"
          ],
          "why": "奇函数在对称区间上函数值异号，无需再讨论 $g(x)$ 在负半轴除以负数 $x$ 变号的易错步骤，更不易出错。"
        },
        {
          "title": "合并解集得出答案",
          "work": [
            "综上，使 $f(x) < 0$ 成立的 $x$ 的取值范围为 $(-1, 0) \\cup (1, +\\infty)$，故选 C"
          ],
          "why": "注意 $0$ 不在定义域内，且 $f(1) = f(-1) = 0$ 不满足严格小于 $0$，均为开区间。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "取值范围为 $(-1, 0) \\cup (1, +\\infty)$，故选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把偶函数 $g(x) < 0$ 的解集错当成了 $f(x) < 0$ 的解集，忽略了 $x < 0$ 时 $xf(x)$ 与 $f(x)$ 异号。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "这恰好是 $f(x) > 0$ 的解集，把不等号方向弄反了。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "在 $(-1, 0)$ 与 $(1, +\\infty)$ 上均有 $f(x) < 0$，完全正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "在 $(0, 1)$ 上 $g(x) > 0 \\implies f(x) > 0$，不满足 $f(x) < 0$。"
        }
      ],
      "pitfalls": [
        "直接把 $g(x) = xf(x)$ 当作与 $f(x)$ 同号，忘记当 $x < 0$ 时 $xf(x) > 0 \\iff f(x) < 0$，从而误选 A。",
        "忘记验证 $x = 0$ 是否在定义域内或漏判 $x = \\pm 1$ 处的开闭端点。"
      ],
      "summary": "遇 $\\dfrac{x_{1}f(x_{1}) - x_{2}f(x_{2})}{x_{1} - x_{2}} < 0$ 立刻构造 $g(x) = xf(x)$，先定正半轴符号，再用 $f(x)$ 本身奇偶性镜像到负半轴。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "函数图象的中心对称判定",
          "content": "若函数 $y = f(x)$ 满足 $f(a - x) + f(a + x) = 2b$（对定义域内任意 $x$），则其图象关于点 $(a, b)$ 中心对称。本题中 $f(1 - x) + f(1 + x) = 2$，对称中心即为 $(1, 1)$。"
        },
        {
          "name": "分式函数分离常数找对称中心",
          "content": "形如 $y = \\dfrac{cx + d}{ax + b}$ 的分式函数，通过分离常数化成 $y = k + \\dfrac{p}{x - h}$，它是反比例函数 $y = \\dfrac{p}{x}$ 平移得到的，对称中心恒为 $(h, k)$。"
        }
      ],
      "keys": [
        {
          "q": "$f(1 - x) = 2 - f(1 + x)$",
          "m": "移项得 $f(1 - x) + f(1 + x) = 2$，说明 $y = f(x)$ 的图象关于点 $(1, 1)$ 中心对称。",
          "at": [
            [
              1,
              "$y = f(x)$ 关于点 $(1, 1)$ 中心对称"
            ]
          ]
        },
        {
          "q": "$y = \\dfrac{x + 1}{x - 1}$",
          "m": "分离常数为 $y = 1 + \\dfrac{2}{x - 1}$，其图象也关于点 $(1, 1)$ 中心对称，且 $x \\ne 1$。",
          "at": [
            [
              1,
              "$y = \\dfrac{x + 1}{x - 1} = \\dfrac{(x - 1) + 2}{x - 1} = 1 + \\dfrac{2}{x - 1}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\sum\\limits_{i=1}^{m}(x_{i} + y_{i}) =$",
          "m": "利用两图象共同的对称中心把交点两两配对求和。"
        }
      ],
      "idea": "先分别识别两个函数图象都关于点 $(1, 1)$ 中心对称，且 $x = 1$ 不在分式函数定义域内，因此交点必关于 $(1, 1)$ 成对出现，每对交点的横纵坐标之和为 $4$，平均每个交点贡献 $2$，总和为 $2m$。",
      "steps": [
        {
          "title": "找出两个函数的共同对称中心",
          "work": [
            "由 $f(1 - x) = 2 - f(1 + x)$ 得 $f(1 - x) + f(1 + x) = 2$，故 $y = f(x)$ 关于点 $(1, 1)$ 中心对称",
            "将分式函数分离常数：$y = \\dfrac{x + 1}{x - 1} = \\dfrac{(x - 1) + 2}{x - 1} = 1 + \\dfrac{2}{x - 1}$",
            "它是由反比例函数 $y = \\dfrac{2}{x}$ 向右平移 $1$ 个单位、向上平移 $1$ 个单位得到的，也关于点 $(1, 1)$ 中心对称"
          ],
          "why": "遇到抽象函数与具体函数求所有交点坐标和，几乎都考“共同对称性”——既不需要知道 $f(x)$ 的解析式，也不需要算出具体交点。"
        },
        {
          "title": "将交点成对配对求和",
          "work": [
            "因为 $y = 1 + \\dfrac{2}{x - 1}$ 的定义域为 $x \\ne 1$，所以点 $(1, 1)$ 不是两图象的交点",
            "由此两图象的交点必然关于 $(1, 1)$ 成对出现（$m$ 为偶数），设对称的一对交点为 $(x_{i}, y_{i})$ 与 $(x_{j}, y_{j})$，则 $x_{i} + x_{j} = 2$，$y_{i} + y_{j} = 2$",
            "这一对交点的坐标和为 $(x_{i} + y_{i}) + (x_{j} + y_{j}) = 4$，共有 $\\dfrac{m}{2}$ 对交点",
            "因此 $\\sum\\limits_{i=1}^{m}(x_{i} + y_{i}) = 4 \\times \\dfrac{m}{2} = 2m$，选 C"
          ],
          "why": "每个对称点对含 $2$ 个点、总贡献 $4$，平均每个交点贡献 $2$，因此 $m$ 个交点总和必为 $2m$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\sum\\limits_{i=1}^{m}(x_{i} + y_{i}) = 4 \\times \\dfrac{m}{2} = 2m$，选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "误以为两函数关于原点 $(0, 0)$ 对称，忽略了平移量 $(1, 1)$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只算了 $\\sum x_{i} = m$ 或只算了 $\\sum y_{i} = m$，漏加了一半坐标。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\sum x_{i} = m$ 且 $\\sum y_{i} = m$，相加得 $2m$，完全正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把每一对交点的和 $4$ 直接乘以总点数 $m$，重复计算了 $2$ 倍。"
        }
      ],
      "pitfalls": [
        "记混对称中心与对称轴：$f(1 - x) = f(1 + x)$ 是关于直线 $x = 1$ 轴对称，而 $f(1 - x) + f(1 + x) = 2$ 才是关于点 $(1, 1)$ 中心对称。",
        "计算配对数时忘记一对是 $2$ 个点，把 $4 \\times \\dfrac{m}{2}$ 错算成 $4m$。"
      ],
      "summary": "抽象函数与具体函数求交点坐标和：先分离常数找共同对称中心 $(a, b)$，则每个交点对 $(x_{i} + y_{i})$ 的平均贡献为 $a + b$，总和为 $(a + b)m$。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "等差数列项数公式",
          "content": "首项为 $a_{1}$、末项为 $a_{n}$、公差为 $d$ 的等差数列，其项数为 $n = \\dfrac{a_{n} - a_{1}}{d} + 1$。也可以写成 $10k + 1$ 确定非负整数 $k$ 的范围后用“末减首加 $1$”计数。"
        }
      ],
      "keys": [
        {
          "q": "$A = \\{1, 2, 3, \\cdots, 2024\\}$",
          "m": "元素范围是 $1 \\le n \\le 2024$ 的全体正整数。",
          "at": [
            [
              1,
              "$1 \\le 10k + 1 \\le 2024$"
            ]
          ]
        },
        {
          "q": "末位数字为 $1$",
          "m": "个位为 $1$ 的正整数可统一写成 $10k + 1$（$k$ 为非负整数）。",
          "at": [
            [
              1,
              "$10k + 1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "元素个数",
          "m": "数出满足范围的非负整数 $k$ 一共有多少个。"
        }
      ],
      "idea": "把末位数字为 $1$ 的正整数写成 $10k + 1$（$k \\in \\mathbf{N}$），由 $10k + 1 \\le 2024$ 确定 $k$ 从 $0$ 到 $202$，共 $202 - 0 + 1 = 203$ 个。",
      "steps": [
        {
          "title": "列出通式并求整数参数范围",
          "work": [
            "末位数字为 $1$ 的正整数可表示为 $n = 10k + 1$（$k$ 为非负整数）",
            "由 $1 \\le 10k + 1 \\le 2024$，得 $0 \\le 10k \\le 2023$，即 $0 \\le k \\le 202.3$"
          ],
          "why": "用代数形式 $10k + 1$ 刻画末位为 $1$，可以把计数问题精准转化为数整数 $k$ 的个数，避免漏掉 $k = 0$（即数字 $1$）。"
        },
        {
          "title": "计算元素总个数",
          "work": [
            "因为 $k$ 为整数，所以 $k$ 可取 $0, 1, 2, \\cdots, 202$（对应元素 $1, 11, 21, \\cdots, 2021$）",
            "共有 $202 - 0 + 1 = 203$ 个元素，选 C"
          ],
          "why": "从 $0$ 到 $202$ 闭区间内整数个数一定要加 $1$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "共有 $202 - 0 + 1 = 203$ 个元素，选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "计数少算了两个端点元素（例如漏算 $1$ 和 $2021$）。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直接用 $\\lfloor 2024 / 10 \\rfloor = 202$，漏掉了 $2021$（或漏掉了 $1$）。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "从 $1$ 到 $2021$ 每隔 $10$ 取一个，共 $\\dfrac{2021 - 1}{10} + 1 = 203$ 个，正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "多算了 $1$ 个，实际上 $2031 > 2024$ 不在集合 $A$ 中。"
        }
      ],
      "pitfalls": [
        "直接做除法 $2024 \\div 10 = 202.4$ 就取整答 $202$，忽略了从 $1$ 到 $2020$ 每 $10$ 个连续整数有 $1$ 个末位为 $1$（共 $202$ 个），而剩下的 $2021, 2022, 2023, 2024$ 里还有 $1$ 个 $2021$！"
      ],
      "summary": "统计区间内末位相同的整数个数，先写出最小数与最大数，再用等差数列项数公式 $\\dfrac{\\text{末}-\\text{首}}{10}+1$ 绝不差 $1$。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "将军饮马（轴对称求两线段和最小值）",
          "content": "已知两定点 $B, C$ 和一条定直线 $l$，动点 $A$ 在 $l$ 上运动，求 $AB + AC$ 的最小值时，作 $B$ 关于 $l$ 的对称点 $B'$，则 $AB + AC = AB' + AC \\ge B'C$，当且仅当 $A$ 为线段 $B'C$ 与 $l$ 的交点时取到最小值。"
        },
        {
          "name": "定底定面积三角形的顶点轨迹",
          "content": "若 $\\triangle ABC$ 的底边 $BC = a$ 固定且面积 $S$ 固定，则底边上的高 $h = \\dfrac{2S}{a}$ 为定值，顶点 $A$ 必在平行于 $BC$ 且与 $BC$ 距离为 $h$ 的直线上运动。"
        }
      ],
      "keys": [
        {
          "q": "一边长为 $1$，面积为 $1$",
          "m": "设固定边 $BC = 1$，由面积公式 $\\dfrac{1}{2} BC \\cdot h = 1$ 得高 $h = 2$，故顶点 $A$ 在距 $BC$ 为 $2$ 的平行线 $l$ 上。",
          "at": [
            [
              1,
              "高 $h = \\dfrac{2S}{BC} = 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "周长的最小值",
          "m": "因为 $BC = 1$ 已固定，周长最小等价于求 $AB + AC$ 的最小值。"
        }
      ],
      "idea": "固定边 $BC = 1$，由面积为 $1$ 求出高 $h = 2$，从而将问题转化为动点 $A$ 在平行于 $BC$（间距 $2$）的直线 $l$ 上使 $AB + AC$ 最小的“将军饮马”问题；作对称点 $B'$ 后直接用勾股定理求出 $B'C = \\sqrt{17}$，加上底边 $1$ 即得答案。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 240\" width=\"330\" height=\"240\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><line x1=\"48\" y1=\"124.0\" x2=\"292\" y2=\"124.0\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"6,4\"/><text x=\"296\" y=\"128.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#475569\">l</text><line x1=\"138.0\" y1=\"36.0\" x2=\"138.0\" y2=\"212.0\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polyline points=\"138.0,212.0 236.0,124.0 182.0,212.0\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"138.0\" y1=\"36.0\" x2=\"236.0\" y2=\"124.0\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><polygon points=\"160.0,124.0 138.0,212.0 182.0,212.0\" fill=\"#dbeafe\" fill-opacity=\"0.55\" stroke=\"#2563eb\" stroke-width=\"2.1\"/><line x1=\"138.0\" y1=\"36.0\" x2=\"182.0\" y2=\"212.0\" stroke=\"#e11d48\" stroke-width=\"2.2\"/><line x1=\"88\" y1=\"124.0\" x2=\"88\" y2=\"212.0\" stroke=\"#059669\" stroke-width=\"1.4\"/><text x=\"72\" y=\"172\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13.5\" fill=\"#059669\"><tspan font-style=\"italic\">h</tspan>=2</text><text x=\"160\" y=\"229\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13.5\" fill=\"#2563eb\">1</text><circle cx=\"138.0\" cy=\"212.0\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"182.0\" cy=\"212.0\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"138.0\" cy=\"36.0\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"160.0\" cy=\"124.0\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"236.0\" cy=\"124.0\" r=\"3.2\" fill=\"#64748b\"/><text x=\"122.0\" y=\"217.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B</text><text x=\"190.0\" y=\"217.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><text x=\"118.0\" y=\"40.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">B'</text><text x=\"168.0\" y=\"117.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\"><tspan font-style=\"italic\">A</tspan><tspan dy=\"3\" font-size=\"10\">0</tspan></text><text x=\"242.0\" y=\"117.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#64748b\">A</text></svg>",
          "caption": "作 $B$ 关于平行线 $l$ 的对称点 $B'$，则 $BB' = 2h = 4$，$BC = 1$，当 $A$ 取 $B'C$ 与 $l$ 的交点 $A_{0}$ 时（即 $AB = AC$ 为等腰三角形），$AB + AC$ 最小值为 $B'C = \\sqrt{1^{2} + 4^{2}} = \\sqrt{17}$。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "周长最小的等腰三角形 $\\triangle A_{0}BC$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "对称展开线段 $B'C = \\sqrt{17}$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "确定底边上的高与顶点轨迹",
          "work": [
            "设三角形固定的一边为 $BC = 1$，由面积 $S = \\dfrac{1}{2} BC \\cdot h = 1$，得 $BC$ 边上的高 $h = \\dfrac{2S}{BC} = 2$",
            "因此顶点 $A$ 落在平行于 $BC$ 且与 $BC$ 相距为 $2$ 的直线 $l$ 上"
          ],
          "why": "底边与面积都定，高就定，动点 $A$ 只能在一条平行线上滑动，这就把“三角形周长最值”转化成了经典的直线动点最值。"
        },
        {
          "title": "轴对称转化为两点间直线距离",
          "work": [
            "作点 $B$ 关于直线 $l$ 的对称点 $B'$，则 $BB' \\perp BC$ 且 $BB' = 2h = 4$",
            "对 $l$ 上任意一点 $A$，有 $AB + AC = AB' + AC \\ge B'C$",
            "在 $\\text{Rt}\\triangle B'BC$ 中，$B'C = \\sqrt{BC^{2} + BB'^{2}} = \\sqrt{1^{2} + 4^{2}} = \\sqrt{17}$"
          ],
          "why": "对称点 $B'$ 使 $BB'$ 垂直于 $BC$，直接构成直角边为 $1$ 和 $4$ 的直角三角形，计算极简。"
        },
        {
          "title": "加上固定底边求周长最小值",
          "work": [
            "当 $A$ 为 $B'C$ 与 $l$ 的交点 $A_{0}$（此时 $A_{0}B = A_{0}C = \\dfrac{\\sqrt{17}}{2}$）时等号成立",
            "故这个三角形周长的最小值为 $BC + (AB + AC)_{\\min} = \\sqrt{17} + 1$，选 D"
          ],
          "why": "周长包含三边，求出 $AB + AC$ 最小值后别忘加上底边 $BC = 1$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "最小值为 $BC + (AB + AC)_{\\min} = \\sqrt{17} + 1$，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "误把 $\\sqrt{4^{2} + 1^{2}}$ 错算成了 $\\sqrt{4^{2} - 1^{2}} = \\sqrt{15}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "既算错勾股定理又把加底边 $1$ 写成了减 $1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "算对了 $AB + AC = \\sqrt{17}$，但把加上底边 $1$ 误写成了减 $1$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "等腰时两腰各为 $\\sqrt{(1/2)^{2} + 2^{2}} = \\dfrac{\\sqrt{17}}{2}$，周长为 $\\sqrt{17} + 1$，完全正确。"
        }
      ],
      "pitfalls": [
        "面积为 $1$、底为 $1$ 时误以为高 $h = 1$（漏乘 $2$），导致算成 $\\sqrt{5} + 1$。",
        "算出 $AB + AC = \\sqrt{17}$ 后忘记加上底边长 $1$。"
      ],
      "summary": "定底定面积三角形的周长最小值在等腰时取得，用“将军饮马”一步得 $(AB + AC)_{\\min} = \\sqrt{a^{2} + (2h)^{2}}$。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "既约分数的整除性质",
          "content": "设正有理数 $t = \\dfrac{p}{q}$（$p, q$ 为互质正整数，即 $\\gcd(p, q) = 1$）。若一个分式的分子与 $p$ 互质，而分母含有 $p$，则要使分式为整数，必须有 $p = 1$。这一技巧是处理“有理数使代数式为整数”的核心利器。"
        },
        {
          "name": "绝对值不等式的解法",
          "content": "对 $a > 0$，$|u| \\le a \\iff -a \\le u \\le a$。"
        }
      ],
      "keys": [
        {
          "q": "$|4t - 3| \\le 2$",
          "m": "解得 $\\dfrac{1}{4} \\le t \\le \\dfrac{5}{4}$，这锁定了 $t$ 为正有理数且给出上下界。",
          "at": [
            [
              1,
              "$\\dfrac{1}{4} \\le t \\le \\dfrac{5}{4}$"
            ]
          ]
        },
        {
          "q": "$M = \\dfrac{4t - 1}{8t^{3}}$ 为整数",
          "m": "设 $t = \\dfrac{p}{q}$（$\\gcd(p, q) = 1$）代入化简，利用互质性立刻迫使分子 $p = 1$。",
          "at": [
            [
              2,
              "$M = \\dfrac{4 \\cdot \\frac{p}{q} - 1}{8 \\cdot \\frac{p^{3}}{q^{3}}} = \\dfrac{q^{2}(4p - q)}{8p^{3}}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$t$ 的所有值的积",
          "m": "逐一检验剩余有限个候选值，把所有使 $M$ 为整数的 $t$ 相乘。"
        }
      ],
      "idea": "先解绝对值不等式得 $\\dfrac{1}{4} \\le t \\le \\dfrac{5}{4}$；再设既约正分数 $t = \\dfrac{p}{q}$ 代入 $M$，由 $\\gcd(p, q) = 1$ 推出 $p$ 与分子互质从而必有 $p = 1$，最后在 $q \\in \\{1, 2, 3, 4\\}$ 中逐一验证即可。",
      "steps": [
        {
          "title": "解绝对值不等式确定 $t$ 的范围",
          "work": [
            "由 $|4t - 3| \\le 2$ 得 $-2 \\le 4t - 3 \\le 2$，两边加 $3$ 得 $1 \\le 4t \\le 5$",
            "解得 $\\dfrac{1}{4} \\le t \\le \\dfrac{5}{4}$，故 $t$ 为正有理数"
          ],
          "why": "先把范围定下来，不仅确认了 $t > 0$，还为后续枚举分母 $q$ 给出有限界。"
        },
        {
          "title": "设既约分数并用互质性推出 $p = 1$",
          "work": [
            "设 $t = \\dfrac{p}{q}$，其中 $p, q$ 为正整数且 $\\gcd(p, q) = 1$",
            "代入 $M$ 得：$M = \\dfrac{4 \\cdot \\frac{p}{q} - 1}{8 \\cdot \\frac{p^{3}}{q^{3}}} = \\dfrac{q^{2}(4p - q)}{8p^{3}}$",
            "因为 $\\gcd(p, q) = 1$，所以 $\\gcd(p, q^{2}) = 1$，且 $\\gcd(p, 4p - q) = \\gcd(p, q) = 1$",
            "即 $p$ 与分子 $q^{2}(4p - q)$ 互质；要使 $M$ 为整数，分母中不能含大于 $1$ 的因子 $p$，因此必有 $p = 1$"
          ],
          "why": "如果不把 $t$ 写成既约分数，面对无穷多个有理数无从下手；利用互质性一步把 $p$ 锁死为 $1$，无穷问题瞬间变有限！"
        },
        {
          "title": "枚举 $q$ 检验并求所有 $t$ 的积",
          "work": [
            "此时 $t = \\dfrac{1}{q}$，由 $\\dfrac{1}{4} \\le \\dfrac{1}{q} \\le \\dfrac{5}{4}$ 得 $\\dfrac{4}{5} \\le q \\le 4$，故正整数 $q \\in \\{1, 2, 3, 4\\}$",
            "代入 $M = \\dfrac{q^{2}(4 - q)}{8}$ 逐一检验：",
            "· $q = 1$ 时，$M = \\dfrac{3}{8}$（非整数）；$q = 2$ 时，$M = \\dfrac{4 \\times 2}{8} = 1$（整数，得 $t = \\dfrac{1}{2}$）",
            "· $q = 3$ 时，$M = \\dfrac{9}{8}$（非整数）；$q = 4$ 时，$M = \\dfrac{16 \\times 0}{8} = 0$（整数，得 $t = \\dfrac{1}{4}$）",
            "因此满足条件的 $t$ 只有 $\\dfrac{1}{2}$ 和 $\\dfrac{1}{4}$，它们的积为 $\\dfrac{1}{2} \\times \\dfrac{1}{4} = \\dfrac{1}{8}$，选 C"
          ],
          "why": "$0$ 也是整数！验证 $q = 4$ 时 $M = 0$ 符合题意，不可漏掉 $t = \\dfrac{1}{4}$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "它们的积为 $\\dfrac{1}{2} \\times \\dfrac{1}{4} = \\dfrac{1}{8}$，选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "误把 $q = 3$ 也当作合理解或算错分数乘法。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "未能正确筛选出 $q = 2, 4$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "仅有 $t = \\dfrac{1}{2}$ 与 $t = \\dfrac{1}{4}$ 使 $M$ 分别为 $1$ 和 $0$，乘积为 $\\dfrac{1}{8}$，正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误将 $t = \\dfrac{1}{3}$ 计入或漏掉 $t = \\dfrac{1}{4}$。"
        }
      ],
      "pitfalls": [
        "忽略 $0$ 是整数，漏掉 $t = \\dfrac{1}{4}$（此时 $M = 0$），从而误以为只有 $t = \\dfrac{1}{2}$。",
        "忘记设 $\\gcd(p, q) = 1$，无法严谨排除其他分子 $p \\ge 2$ 的有理数。"
      ],
      "summary": "“有理数使分式为整数”通法：先设既约分数 $t = \\dfrac{p}{q}$，利用 $\\gcd(p, q) = 1$ 迫使分子或分母为 $1$，再结合范围逐一枚举。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "轮轴的力矩平衡条件",
          "content": "轮轴本质是连续转动的杠杆，支点在轴心。当系统静止时，作用在轮边缘（半径 $R$）和轴边缘（半径 $r$）上的切向拉力满足 $T_{R} \\cdot R = T_{r} \\cdot r$，即小半径一侧的绳子拉力更大。"
        },
        {
          "name": "计自重的动滑轮受力平衡",
          "content": "两段竖直绳子向上拉动滑轮，每段绳拉力均为 $T$，则向上的总拉力为 $2T$，它必须同时平衡动滑轮自身重力 $m_{0}g$ 和下方所挂重物重力 $m_{B}g$，即 $2T = (m_{0} + m_{B})g$。"
        }
      ],
      "keys": [
        {
          "q": "$R = 3r$",
          "m": "由轮轴力矩平衡，内轮细绳拉力 $T$ 是外轮细绳拉力 $T_{A}$ 的 $3$ 倍。",
          "at": [
            [
              1,
              "$T = 3T_{A} = 3m_{A}g = 6g$"
            ]
          ]
        },
        {
          "q": "质量为 $m_{A} = 2\\text{ kg}$",
          "m": "物块 $A$ 静止，外轮左侧绳拉力 $T_{A} = m_{A}g = 2g$。",
          "at": [
            [
              1,
              "$T_{A} = m_{A}g$"
            ]
          ]
        },
        {
          "q": "动滑轮的质量为 $m_{0} = 1\\text{ kg}$",
          "m": "对动滑轮和 $B$ 整体列竖直平衡方程时，切记把 $m_{0}$ 算进去！",
          "at": [
            [
              2,
              "$2T = (m_{0} + m_{B})g$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$B$ 物体的质量",
          "m": "联立轮轴力矩方程和动滑轮受力平衡方程求解 $m_{B}$。"
        }
      ],
      "idea": "分两步隔离：先对轮轴列力矩平衡求出右侧细绳拉力 $T = 3m_{A}g$，再对动滑轮与物块 $B$ 整体列竖直受力平衡 $2T = (m_{0} + m_{B})g$，消去 $g$ 即可算出 $m_{B}$。",
      "steps": [
        {
          "title": "对轮轴列力矩平衡求内轮绳拉力",
          "work": [
            "物块 $A$ 静止，外轮左侧细绳拉力 $T_{A} = m_{A}g$",
            "对轮轴以轴心为支点列力矩平衡：$T_{A} \\cdot R = T \\cdot r$",
            "代入 $R = 3r$，得内轮右侧细绳拉力 $T = 3T_{A} = 3m_{A}g = 6g$"
          ],
          "why": "轮轴左右两侧拉力的力臂分别是 $R$ 和 $r$，两力对轴心产生相反方向的力矩。"
        },
        {
          "title": "对动滑轮和 $B$ 整体列平衡方程求 $m_{B}$",
          "work": [
            "同一根轻绳绕过不计摩擦的动滑轮，两侧竖直绳拉力均为 $T$",
            "以动滑轮和物块 $B$ 为整体，竖直方向受力平衡：$2T = (m_{0} + m_{B})g$",
            "代入 $T = 6g$ 与 $m_{0} = 1\\text{ kg}$，得 $12g = (1 + m_{B})g$",
            "解得 $m_{B} = 11\\text{ kg}$，故选 D"
          ],
          "why": "把动滑轮和物块 $B$ 打包为整体可以避开两者之间的内力，一步直接解出 $m_{B}$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "解得 $m_{B} = 11\\text{ kg}$，故选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "遗漏了动滑轮省一半力（$2T$）的条件，直接令 $T = m_{B}g$ 会得到 $6\\text{ kg}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "未正确运用 $R = 3r$ 或错误加减了动滑轮质量。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "将轮轴省力倍数 $3$ 与动滑轮省力倍数 $2$ 误相加得总倍数 $5$，再减去动滑轮质量 $m_{0} = 1\\text{ kg}$ 会算成 $5 \\times 2 - 1 = 9\\text{ kg}$；正确应将两级倍数相乘得 $3 \\times 2 = 6$，故 $m_{B} = 6 \\times 2 - 1 = 11\\text{ kg}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$2 \\times (3 \\times 2) - 1 = 11\\text{ kg}$，完全正确。"
        }
      ],
      "pitfalls": [
        "忽略动滑轮自身质量 $m_{0} = 1\\text{ kg}$，算出 $m_{B} = 12\\text{ kg}$；或把 $m_{0}$ 错加到另一侧算出 $13\\text{ kg}$。",
        "把轮轴力矩关系 $T_{A}R = Tr$ 写反成 $T_{A}r = TR$。"
      ],
      "summary": "轮轴与滑轮组合体：按“绳子传递拉力”逐个隔离部件，轮轴用 $T_{1}R = T_{2}r$，动滑轮别忘加上自身重力 $m_{0}g$。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "球体支承面法线必过球心",
          "content": "半球体放在水平面上时，水平面与球面相切于接触点 $P$，水平面对半球体的支持力 $N$ 沿接触点法线方向竖直向上，**必然经过球心** $O$！因此以球心 $O$ 为转轴（支点）列力矩平衡时，支持力 $N$ 的力臂为 $0$，最简洁。"
        },
        {
          "name": "均质半球体的重心位置",
          "content": "均质实心半球体的重心 $G$ 位于其对称轴（垂直于平面的半径）上，设 $OG = d$。本题正是用静力矩实验反推出这一经典结论 $d = \\dfrac{3}{8}R$。"
        }
      ],
      "keys": [
        {
          "q": "质量为 $m' = \\dfrac{\\sqrt{3}}{8}m$",
          "m": "小物体重力 $m'g$ 位于半球体下侧边缘，对球心 $O$ 产生逆时针力矩。",
          "at": [
            [
              2,
              "$m'g \\cdot R\\cos\\theta = mg \\cdot d\\sin\\theta$"
            ]
          ]
        },
        {
          "q": "平面与水平方向成 $\\theta = 30^{\\circ}$ 角",
          "m": "边缘小物体连线与水平成 $\\theta$，力臂为 $R\\cos\\theta$；半球体对称轴与竖直成 $\\theta$，重心力臂为 $d\\sin\\theta$。",
          "at": [
            [
              1,
              "小物体重力的力臂为 $R\\cos\\theta$，半球体重力的力臂为 $d\\sin\\theta$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "半球体的重心到球心的距离",
          "m": "由以 $O$ 为支点的力矩平衡解出 $d$ 与 $R$ 的关系。"
        }
      ],
      "idea": "以球心 $O$ 为转轴：桌面对半球体的支持力竖直向上必过球心 $O$（力矩为零），只需让边缘小物体的重力力矩 $m'g R\\cos\\theta$ 与半球体自身的重力力矩 $mg d\\sin\\theta$ 平衡，即可直接解出 $d$。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 200\" width=\"336\" height=\"200\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><defs><marker id=\"zpsci24_ana_q8_red\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1.2 L 9.5 5 L 0 8.8 z\" fill=\"#e11d48\"/></marker><marker id=\"zpsci24_ana_q8_blu\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1.2 L 9.5 5 L 0 8.8 z\" fill=\"#2563eb\"/></marker><marker id=\"zpsci24_ana_q8_grn\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1.2 L 9.5 5 L 0 8.8 z\" fill=\"#059669\"/></marker></defs><line x1=\"36\" y1=\"170.0\" x2=\"306\" y2=\"170.0\" stroke=\"#1f2937\" stroke-width=\"2\"/><path d=\"M 107.9,133.0 A 74.0,74.0 0 0 0 236.1,59.0 Z\" fill=\"#f8fafc\" stroke=\"#1f2937\" stroke-width=\"1.9\"/><line x1=\"172.0\" y1=\"30\" x2=\"172.0\" y2=\"178.0\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><line x1=\"172.0\" y1=\"96.0\" x2=\"209.0\" y2=\"160.1\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"107.9\" y1=\"96.0\" x2=\"172.0\" y2=\"96.0\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/><line x1=\"172.0\" y1=\"120.0\" x2=\"185.9\" y2=\"120.0\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/><line x1=\"107.9\" y1=\"133.0\" x2=\"107.9\" y2=\"185.0\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#zpsci24_ana_q8_blu)\"/><line x1=\"185.9\" y1=\"120.0\" x2=\"185.9\" y2=\"172.0\" stroke=\"#e11d48\" stroke-width=\"2\" marker-end=\"url(#zpsci24_ana_q8_red)\"/><line x1=\"172.0\" y1=\"170.0\" x2=\"172.0\" y2=\"126.0\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#zpsci24_ana_q8_grn)\"/><circle cx=\"172.0\" cy=\"96.0\" r=\"3.4\" fill=\"#1f2937\"/><circle cx=\"185.9\" cy=\"120.0\" r=\"3.4\" fill=\"#e11d48\"/><circle cx=\"107.9\" cy=\"133.0\" r=\"4.2\" fill=\"#2563eb\"/><circle cx=\"172.0\" cy=\"170.0\" r=\"3\" fill=\"#059669\"/><text x=\"179.0\" y=\"90.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#1f2937\">O</text><text x=\"193.9\" y=\"123.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">G</text><text x=\"179.0\" y=\"185.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#059669\">P</text><text x=\"179.0\" y=\"148.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#059669\">N</text><text x=\"79.9\" y=\"179.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">m'g</text><text x=\"192.9\" y=\"168.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">mg</text><text x=\"140.0\" y=\"90.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#2563eb\"><tspan font-style=\"italic\">R</tspan>cosθ</text><text x=\"190.9\" y=\"116.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\"><tspan font-style=\"italic\">d</tspan>sinθ</text></svg>",
          "caption": "支持力 $N$ 过球心 $O$，对 $O$ 力矩为零；以 $O$ 为支点，左侧 $m'g$ 力臂为 $R\\cos\\theta$，右侧 $mg$ 力臂为 $d\\sin\\theta$。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "边缘小物体重力 $m'g$ 与力臂 $R\\cos\\theta$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "半球体重力 $mg$ 与力臂 $d\\sin\\theta$"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "过球心 $O$ 的桌面支持力 $N$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "选球心 $O$ 为支点并确定两重力力臂",
          "work": [
            "设半球体重心 $G$ 在对称轴上且到球心 $O$ 的距离为 $d$",
            "桌面与球面相切，支持力 $N$ 竖直向上必过球心 $O$，对 $O$ 点力矩为 $0$（静止无水平外力，亦无摩擦力）",
            "因半球体平面与水平成 $\\theta$，故其对称轴与竖直方向亦成 $\\theta$：小物体重力的力臂为 $R\\cos\\theta$，半球体重力的力臂为 $d\\sin\\theta$"
          ],
          "why": "选接触点 $P$ 或球心 $O$ 为支点效果相同（两者在同一竖直线上），但选球心 $O$ 画直角三角形求水平力臂最直观。"
        },
        {
          "title": "列力矩平衡方程求解 $d$",
          "work": [
            "由力矩平衡：$m'g \\cdot R\\cos\\theta = mg \\cdot d\\sin\\theta$",
            "解得 $d = \\dfrac{m'}{m} R \\cot\\theta = \\dfrac{\\sqrt{3}}{8} R \\cdot \\dfrac{\\cos 30^{\\circ}}{\\sin 30^{\\circ}} = \\dfrac{\\sqrt{3}}{8} R \\cdot \\sqrt{3} = \\dfrac{3}{8}R$",
            "故半球体重心到球心的距离为 $\\dfrac{3}{8}R$，选 B"
          ],
          "why": "把 $\\theta = 30^{\\circ}$ 和 $m' = \\dfrac{\\sqrt{3}}{8}m$ 代入，根号恰好消去，结果正好与理论值 $\\dfrac{3}{8}R$ 吻合。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "到球心的距离为 $\\dfrac{3}{8}R$，选 B"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "凭直觉误以为均质半球体重心在半径中点 $\\dfrac{1}{2}R$ 处，忽视了球体靠近底面部分质量更大。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$d = \\dfrac{\\sqrt{3}}{8}R \\cdot \\cot 30^{\\circ} = \\dfrac{3}{8}R$，完全正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "在化简 $d = \\dfrac{m'}{m}R\\cot 30^{\\circ}$ 时误记特殊角三角函数值（如把 $\\cos 30^{\\circ} = \\dfrac{\\sqrt{3}}{2}$ 错当成含 $\\sqrt{2}$ 的值）并算错分母比例会得此错值；正确代入 $\\cot 30^{\\circ} = \\sqrt{3}$ 时根号恰好消去，得 $d = \\dfrac{\\sqrt{3}}{8}R \\cdot \\sqrt{3} = \\dfrac{3}{8}R$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $\\sin 30^{\\circ}$ 与 $\\cos 30^{\\circ}$ 弄反，算成了 $\\dfrac{\\sqrt{3}}{8} \\tan 30^{\\circ}$ 之类的错值。"
        }
      ],
      "pitfalls": [
        "把对称轴与竖直方向的夹角误当成 $90^{\\circ} - \\theta$，导致把 $d\\sin\\theta$ 错写成 $d\\cos\\theta$。",
        "误把接触点当成非球心下方，忘记球面半径垂直于切面（水平面），支持力必然竖直通过球心 $O$。"
      ],
      "summary": "球面体在水平面上平衡：支持力必过球心 $O$，直接以 $O$ 为转轴列各重力水平力臂平衡最省事。"
    },
    "9": {
      "answer": "A",
      "knowledge": [
        {
          "name": "均匀细杆的分段重心与质量正比长度",
          "content": "由材料、宽度和厚度完全相同的直尺段组成的折尺，各段质量与长度成正比（设线密度为 $\\lambda$，则 $m = \\lambda L$），且每段重心都在各自中点。列力矩平衡时，线密度 $\\lambda$ 与重力加速度 $g$ 会全部约掉。"
        },
        {
          "name": "有固定转轴物体的力矩平衡（水平坐标法）",
          "content": "以铰链 $A$ 为原点建立水平轴（向右为正），则各段重力的力矩平衡等价于总重心的水平坐标为 $0$，即 $\\sum m_{i} x_{i} = 0$（总重心必然落在悬点 $A$ 的正下方铅垂线上）。"
        }
      ],
      "keys": [
        {
          "q": "材料、宽度及厚度完全相同的两个边 $AB$、$BC$",
          "m": "两段质量与长度成正比：设 $BC = x$，则 $m_{AB} = \\lambda l$，$m_{BC} = \\lambda x$，重心分别在 $AB, BC$ 中点。",
          "at": [
            [
              1,
              "$m_{AB} = \\lambda l$，$m_{BC} = \\lambda x$"
            ]
          ]
        },
        {
          "q": "静止时 $AB$ 边与竖直方向成 $37^{\\circ}$ 角（$\\sin 37^{\\circ} = \\dfrac{3}{5}$）",
          "m": "由此得 $\\cos 37^{\\circ} = \\dfrac{4}{5}$；因为 $AB \\perp BC$，所以 $BC$ 边与水平方向成 $37^{\\circ}$ 角。",
          "at": [
            [
              1,
              "$BC$ 与水平方向成 $37^{\\circ}$ 角"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BC$ 边的长度",
          "m": "列总重心在 $A$ 点正下方的水平坐标方程，解一元二次方程求 $x > 0$。"
        }
      ],
      "idea": "悬挂平衡时整个直角尺的重心必在 $A$ 点正下方。以 $A$ 为原点向右建水平坐标轴，分别写出 $AB$ 中点和 $BC$ 中点的横坐标，利用 $m_{AB}x_{1} + m_{BC}x_{2} = 0$ 列出关于 $BC = x$ 的一元二次方程求解。",
      "steps": [
        {
          "title": "写出两段质量及中点相对 $A$ 的水平位置",
          "work": [
            "设尺的线密度为 $\\lambda$，$BC = x$，则 $m_{AB} = \\lambda l$，$m_{BC} = \\lambda x$",
            "以 $A$ 为原点、水平向右为正方向：因 $AB$ 与竖直方向成 $37^{\\circ}$ 且 $AB \\perp BC$，故 $BC$ 与水平方向成 $37^{\\circ}$ 角（$\\sin 37^{\\circ} = \\dfrac{3}{5}, \\cos 37^{\\circ} = \\dfrac{4}{5}$）",
            "$AB$ 中点的横坐标为 $x_{1} = -\\dfrac{l}{2}\\sin 37^{\\circ}$；$B$ 点横坐标为 $-l\\sin 37^{\\circ}$，故 $BC$ 中点的横坐标为 $x_{2} = -l\\sin 37^{\\circ} + \\dfrac{x}{2}\\cos 37^{\\circ}$"
          ],
          "why": "用带正负号的水平坐标表示力臂，无需纠结 $BC$ 中点究竟在铅垂线左侧还是右侧，代数符号自动处理力矩方向。"
        },
        {
          "title": "列力矩平衡方程并求解一元二次方程",
          "work": [
            "静止时总重心在过 $A$ 的竖直线上，即 $m_{AB} x_{1} + m_{BC} x_{2} = 0$",
            "代入并消去 $\\lambda$：$l\\left(-\\dfrac{l}{2}\\sin 37^{\\circ}\\right) + x\\left(-l\\sin 37^{\\circ} + \\dfrac{x}{2}\\cos 37^{\\circ}\\right) = 0$",
            "两边同乘 $10$ 并代入 $\\sin 37^{\\circ} = \\dfrac{3}{5}, \\cos 37^{\\circ} = \\dfrac{4}{5}$：$4x^{2} - 6lx - 3l^{2} = 0$",
            "取正根：$x = \\dfrac{6l + \\sqrt{36l^{2} + 48l^{2}}}{8} = \\dfrac{6 + 2\\sqrt{21}}{8}l = \\dfrac{3 + \\sqrt{21}}{4}l$，故选 A"
          ],
          "why": "判别式 $\\Delta = 36 + 48 = 84 = 4 \\times 21$，开方约分后干净利落得到选项 A。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x = \\dfrac{6l + \\sqrt{36l^{2} + 48l^{2}}}{8} = \\dfrac{6 + 2\\sqrt{21}}{8}l = \\dfrac{3 + \\sqrt{21}}{4}l$，故选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $4x^{2} - 6lx - 3l^{2} = 0$ 解得正根 $\\dfrac{3 + \\sqrt{21}}{4}l$，正确。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "求根公式分母 $2a = 8$ 约分错误。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了二次项系数中的 $2$（或误将 $\\dfrac{x}{2}$ 的分母 $2$ 漏乘）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "用求根公式解 $4x^{2} - 6lx - 3l^{2} = 0$ 时，把分母 $2a = 8$ 漏乘二次项系数 $a = 4$ 而错写成 $2$，会算成 $\\dfrac{6 + 2\\sqrt{21}}{2}l = (3 + \\sqrt{21})l$，结果比正确答案扩大了 $4$ 倍。"
        }
      ],
      "pitfalls": [
        "写 $BC$ 中点的力臂时忘记减去 $B$ 点本身已在铅垂线左侧的距离 $l\\sin 37^{\\circ}$，直接写成 $\\dfrac{x}{2}\\cos 37^{\\circ}$。",
        "求 $BC$ 与水平方向的夹角时算错成 $53^{\\circ}$，导致 $\\sin 37^{\\circ}$ 和 $\\cos 37^{\\circ}$ 互换。"
      ],
      "summary": "折杆铰链悬挂平衡：统一以悬点为原点向右建水平坐标轴，直接列 $\\sum L_{i}x_{i} = 0$（长度乘中点横坐标之和为零），稳准不出错。"
    },
    "10": {
      "answer": "B",
      "knowledge": [
        {
          "name": "倾斜传送带上滑动摩擦力的方向判定",
          "content": "滑动摩擦力方向总是与**物体相对传送带的运动方向相反**（绝不是与物体对地运动方向相反！）。若传送带向下运行且速度大于物体速度，物体相对传送带向上运动，故摩擦力沿斜面向下，充当动力！"
        },
        {
          "name": "相对位移（划痕长度）的计算",
          "content": "物体与传送带同向运动时，划痕长度 $s_{\\text{相对}} = |s_{\\text{带}} - s_{\\text{物}}|$；反向运动时，划痕长度 $s_{\\text{相对}} = s_{\\text{带}} + s_{\\text{物}}$。"
        }
      ],
      "keys": [
        {
          "q": "传送带以 $6\\text{ m/s}$ 的速度逆时针匀速转动",
          "m": "逆时针转动意味着左侧斜面传送带**沿斜面向下**运动，右侧斜面传送带**沿斜面向上**运动。",
          "at": [
            [
              1,
              "左侧传送带沿斜面向下运动"
            ],
            [
              2,
              "右侧传送带沿斜面向上运动"
            ]
          ]
        },
        {
          "q": "两边的传送带长都是 $1\\text{ m}$，且与水平方向的夹角均为 $37^{\\circ}$",
          "m": "$\\sin 37^{\\circ} = 0.6$，$\\cos 37^{\\circ} = 0.8$，下滑位移 $L = 1\\text{ m}$，需检查煤块 $A$ 到达底端前是否达到传送带速度 $6\\text{ m/s}$。",
          "at": [
            [
              1,
              "$v_{A} = \\sqrt{2a_{A}L} = \\sqrt{20}\\text{ m/s} < 6\\text{ m/s}$"
            ]
          ]
        },
        {
          "q": "动摩擦因数均为 $0.5$",
          "m": "$\\mu \\cos 37^{\\circ} = 0.4 < \\sin 37^{\\circ} = 0.6$，说明右侧煤块 $B$ 虽受向上摩擦力，但仍能沿斜面向下加速滑动。",
          "at": [
            [
              2,
              "$a_{B} = g(\\sin 37^{\\circ} - \\mu\\cos 37^{\\circ}) = 2\\text{ m/s}^{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列说法正确的是",
          "m": "分别算出 $A, B$ 的摩擦力方向、加速度、下滑时间和划痕长度，逐项比对。"
        }
      ],
      "idea": "先按传送带逆时针转动分别判定左坡（带向下）和右坡（带向上）的摩擦力方向，算出 $a_{A} = 10\\text{ m/s}^{2}$ 与 $a_{B} = 2\\text{ m/s}^{2}$，验证 $A$ 到底端速度仍小于 $6\\text{ m/s}$ 无共速变向，最后比较到达时间和划痕长度。",
      "steps": [
        {
          "title": "分析左侧煤块 $A$ 的受力与运动",
          "work": [
            "传送带逆时针转动，故左侧传送带沿斜面向下运动（速度 $v = 6\\text{ m/s}$）",
            "煤块 $A$ 静止释放，初始速度小于带速，相对传送带向上运动，所受滑动摩擦力**沿斜面向下**（与运动方向相同）",
            "加速度 $a_{A} = g(\\sin 37^{\\circ} + \\mu\\cos 37^{\\circ}) = 10 \\times (0.6 + 0.5 \\times 0.8) = 10\\text{ m/s}^{2}$",
            "若全程以此加速度下滑 $L = 1\\text{ m}$，到达底端速度 $v_{A} = \\sqrt{2a_{A}L} = \\sqrt{20}\\text{ m/s} < 6\\text{ m/s}$，说明 $A$ 全程未达到带速，摩擦力始终向下",
            "下滑时间 $t_{A} = \\sqrt{\\dfrac{2L}{a_{A}}} = \\sqrt{0.2}\\text{ s} \\approx 0.45\\text{ s}$，划痕长度 $\\Delta s_{A} = vt_{A} - L \\approx 1.68\\text{ m}$"
          ],
          "why": "传送带题必须校验 $v_{A}$ 与带速 $v = 6\\text{ m/s}$ 的大小，确认中途是否发生共速导致摩擦力突变。"
        },
        {
          "title": "分析右侧煤块 $B$ 的受力与运动并对比",
          "work": [
            "右侧传送带沿斜面向上运动，煤块 $B$ 下滑时相对传送带向下运动，故所受滑动摩擦力**沿斜面向上**（与运动方向相反）",
            "因 $mg\\sin 37^{\\circ} > \\mu mg\\cos 37^{\\circ}$，$B$ 沿斜面向下匀加速，加速度 $a_{B} = g(\\sin 37^{\\circ} - \\mu\\cos 37^{\\circ}) = 2\\text{ m/s}^{2}$",
            "下滑时间 $t_{B} = \\sqrt{\\dfrac{2L}{a_{B}}} = 1\\text{ s}$，划痕长度 $\\Delta s_{B} = vt_{B} + L = 7\\text{ m}$",
            "对比可知 $t_{A} < t_{B}$，即煤块 $A$ 比煤块 $B$ 先到达传送带底端，故选 B"
          ],
          "why": "$A$、$B$ 均由静止开始下滑且路程同为 $L = 1\\text{ m}$，由匀加速位移公式 $L = \\dfrac{1}{2}at^{2}$ 得 $t = \\sqrt{\\dfrac{2L}{a}}$；因为 $a_{A} = 10\\text{ m/s}^{2} > a_{B} = 2\\text{ m/s}^{2}$，所以 $t_{A} = \\sqrt{0.2}\\text{ s} < t_{B} = 1\\text{ s}$，故 $A$ 先到底端，且划痕长度悬殊。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "煤块 $A$ 比煤块 $B$ 先到达传送带底端，故选 B"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$A$ 与带同向运动，划痕约 $1.68\\text{ m}$；$B$ 与带反向运动，划痕为 $7\\text{ m}$，二者不相同。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$t_{A} = \\sqrt{0.2}\\text{ s} < t_{B} = 1\\text{ s}$，煤块 $A$ 先到达底端，正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "煤块 $A$ 受到的摩擦力沿斜面向下，与其运动方向相同（充当动力），不是相反。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "两煤块加速度分别为 $10\\text{ m/s}^{2}$ 和 $2\\text{ m/s}^{2}$，不会同时到达底端。"
        }
      ],
      "pitfalls": [
        "受“摩擦力总是阻碍运动”的错误直觉误导，误以为 $A$ 所受摩擦力也沿斜面向上，从而错选 C 或 D。",
        "算划痕长度时忘记 $B$ 与传送带反向运动，相对路程要相加（$vt_{B} + L$）而不是相减。"
      ],
      "summary": "倾斜传送带先判“带速方向”定相对运动方向，再算 $g(\\sin\\theta \\pm \\mu\\cos\\theta)$ 并检验是否中途共速。"
    },
    "11": {
      "answer": "D",
      "knowledge": [
        {
          "name": "静摩擦力的整体法与隔离法",
          "content": "静止物体间的摩擦力属于**静摩擦力**，一般不能直接套用滑动摩擦力公式 $\\mu F$ 计算，而必须由二力平衡条件求解！遇到成排对称物体（如夹砖块），先用**整体法**结合对称性求出左右夹板的静摩擦力，再把前 $k$ 块打包用**隔离法**一步求内力。"
        }
      ],
      "keys": [
        {
          "q": "将 $100$ 块重为 $G$ 的砖头夹住",
          "m": "系统静止且左右完全对称，总重 $100G$ 由左右两块夹板平均承担，每侧夹板提供向上的静摩擦力 $50G$。",
          "at": [
            [
              1,
              "每侧夹板对砖块的静摩擦力均为 $f_{\\text{壁}} = 50G$（竖直向上）"
            ]
          ]
        },
        {
          "q": "所有接触面间的动摩擦因数均为 $\\mu$",
          "m": "这是典型的干扰信息！砖块处于静止平衡状态，摩擦力是静摩擦力，大小由重力决定而非 $\\mu F$。",
          "at": [
            [
              2,
              "$f_{25 \\to 24} = 50G - 24G = 26G$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "第 $24$ 号和 $25$ 号砖块之间的摩擦力",
          "m": "将第 $1$～$24$ 号砖打包为整体，列竖直方向受力平衡即可求出第 $25$ 号砖对它的静摩擦力。"
        }
      ],
      "idea": "先以全部 $100$ 块砖为整体，由对称性得左侧夹板对 $1$ 号砖向上的静摩擦力为 $50G$；再把第 $1$～$24$ 号砖隔离为整体，它受左侧向上的 $50G$ 和自身向下的重力 $24G$，因此 $25$ 号砖必给它向下的静摩擦力 $26G$。",
      "steps": [
        {
          "title": "整体法求夹板对最外侧砖块的静摩擦力",
          "work": [
            "将 $100$ 块砖视为一个整体，总重力为 $100G$（竖直向下）",
            "由左右对称性，左右两块夹板对第 $1$ 号、第 $100$ 号砖的静摩擦力大小相等且均竖直向上",
            "由竖直平衡 $2f_{\\text{壁}} = 100G$，得每侧夹板对砖块的静摩擦力均为 $f_{\\text{壁}} = 50G$（竖直向上）"
          ],
          "why": "夹板施加的是静摩擦力，只要砖不下滑，静摩擦力就刚好平衡全部重力，与夹紧力 $F$ 和 $\\mu$ 无关（只要 $\\mu F \\ge 50G$）。"
        },
        {
          "title": "隔离第 $1$～$24$ 号砖求第 $24$、$25$ 号砖间静摩擦力",
          "work": [
            "将第 $1$～$24$ 号共 $24$ 块砖隔离为一个整体，其总重力为 $24G$（竖直向下）",
            "左侧夹板对第 $1$ 号砖有竖直向上的静摩擦力 $50G$，大于自身重力 $24G$",
            "由竖直方向受力平衡，第 $25$ 号砖对第 $24$ 号砖必施加竖直向下的静摩擦力：$f_{25 \\to 24} = 50G - 24G = 26G$",
            "故第 $24$ 号和 $25$ 号砖块之间的摩擦力大小为 $26G$，选 D"
          ],
          "why": "切口恰好选在 $24$ 号与 $25$ 号砖之间，把左边的 $24$ 块看作一个整体，内部砖间摩擦力全部抵消，只需一个减法就得出答案。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "摩擦力大小为 $26G$，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把静摩擦力误套滑动摩擦力公式 $\\mu F$（甚至还乘了 $2$），属于典型概念陷阱。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直接把前 $24$ 块砖的重力 $24G$ 当成了摩擦力，漏掉了左侧夹板向上的 $50G$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误把第 $25$ 块砖也算入左侧整体（$50G - 25G = 25G$，那是第 $25$、$26$ 号砖之间的摩擦力）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "左侧 $24$ 块砖平衡：$50G = 24G + f \\implies f = 26G$，完全正确。"
        }
      ],
      "pitfalls": [
        "一看到题干给出 $F$ 和 $\\mu$ 就套公式 $\\mu F$，忽略了砖块静止受的是静摩擦力而非滑动摩擦力。",
        "隔离体边界数错：求第 $n$ 与 $n+1$ 块间的力，左侧包含的是前 $n$ 块（$24$ 块），不是 $25$ 块。"
      ],
      "summary": "对称夹 $N$ 块砖求第 $n$ 与 $n+1$ 块间静摩擦力：公式一步得 $\\left|\\dfrac{N}{2} - n\\right|G$，切记静摩擦力不由 $\\mu F$ 计算。"
    },
    "12": {
      "answer": "C",
      "knowledge": [
        {
          "name": "物理变化与化学变化的区分",
          "content": "物理变化过程中没有新物质生成（如海水晒盐、井卤煮盐中的水分蒸发结晶、酿酒中的蒸馏分离）；化学变化则有新物质生成。"
        },
        {
          "name": "中国古代典籍中的常见化学常识",
          "content": "①丝绸主要成分为蛋白质（天然高分子）；②《本草纲目拾遗》中的“强水”能腐蚀绝大多数金属而惟玻璃可盛，指硝酸（或王水）；③“东晒西煮”制食盐均是蒸发结晶的物理过程；④《本草纲目》“烧酒”利用酒精与水沸点不同，属于蒸馏。"
        }
      ],
      "keys": [
        {
          "q": "以下说法错误的是",
          "m": "注意本题选**错误**的一项，需逐句检查是否存在概念偷换（尤其是物理变化与化学变化的混淆）。",
          "at": [
            [
              2,
              "两种方法都是利用食盐与水沸点/挥发性差异进行蒸发结晶"
            ]
          ]
        }
      ],
      "idea": "逐一比对四项传统文化描述背后的化学实质：蛋白质属天然高分子、强水指硝酸、烧酒入甑蒸令气上指蒸馏均正确；唯有“东晒西煮”制盐本质是水分蒸发结晶，属于物理方法而非化学方法。",
      "steps": [
        {
          "title": "核验 A、B、D 三项的化学原理",
          "work": [
            "A 项：蚕丝主要成分是蛋白质，相对分子质量上万，属于天然高分子化合物，说法正确",
            "B 项：“强水”能蚀五金惟玻璃可盛，说明其具有强氧化性与强酸性且不与 $\\text{SiO}_{2}$ 反应（不是氢氟酸），指的是硝酸，说法正确",
            "D 项：“蒸令气上，其清如水”是加热使低沸点的乙醇先汽化再冷凝收集，属于蒸馏操作，说法正确"
          ],
          "why": "这三项都是高中化学传统文化题的经典正例，与物质成分和分离原理完全吻合。"
        },
        {
          "title": "剖析 C 项“东晒西煮”的错误实质",
          "work": [
            "C 项：东部沿海“晒盐”是日光风吹使海水水分蒸发结晶，西部内陆“煮盐”是加热井卤使水分蒸发结晶",
            "两种方法都是利用食盐与水沸点/挥发性差异进行蒸发结晶，属于物理方法，不涉及化学变化，故 C 项错误，选 C"
          ],
          "why": "题中“复杂的物理、化学方法”把纯粹的蒸发结晶（物理过程）硬扣上了化学方法的帽子。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故 C 项错误，选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "丝绸主要成分为蛋白质，属于天然有机高分子化合物，陈述正确。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "硝酸具有强氧化性可溶多种金属且不腐蚀玻璃，“强水”即指硝酸，陈述正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "“东晒西煮”制取 $\\text{NaCl}$ 均利用蒸发结晶原理，属于物理方法，并非复杂的化学方法，陈述错误（本题答案）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "利用乙醇与水沸点差异加热汽化再冷凝提纯酒精，正是蒸馏法，陈述正确。"
        }
      ],
      "pitfalls": [
        "没看清题干问的是“错误的”，匆忙选了第一眼看到的正确项 A。",
        "误把“煮盐”中的加热操作当成了化学变化，其实加热仅仅加速水的汽化，溶质 $\\text{NaCl}$ 未变质。"
      ],
      "summary": "传统文化化学题紧扣“有无新物质生成”：晒盐、煮盐、蒸馏、过滤、升华均属物理变化。"
    },
    "13": {
      "answer": "A",
      "knowledge": [
        {
          "name": "限定条件下的溶液酸碱性翻译",
          "content": "①能使紫色石蕊试液变红 $\\implies$ 酸性溶液（含大量 $\\text{H}^{+}$）；②加入 $\\text{Mg}$ 能放出 $\\text{H}_{2}$ $\\implies$ 酸性溶液（含大量 $\\text{H}^{+}$，且不含 $\\text{NO}_{3}^{-}$ 等强氧化性酸根）；③常温下 $\\dfrac{c(\\text{OH}^{-})}{c(\\text{H}^{+})} = 10^{6}$，结合 $K_{w} = c(\\text{H}^{+})c(\\text{OH}^{-}) = 10^{-14}$，解得 $c(\\text{OH}^{-}) = 10^{-4}\\text{ mol/L} > c(\\text{H}^{+})$，为碱性溶液。"
        },
        {
          "name": "离子不能大量共存的四大原因",
          "content": "①生成难溶物/沉淀（如 $\\text{Al}^{3+}$ 与 $\\text{OH}^{-}$）；②生成气体或挥发性物质；③生成难电离的弱电解质（如 $\\text{H}^{+}$ 与 $\\text{ClO}^{-}$ 生成弱酸 $\\text{HClO}$，$\\text{NH}_{4}^{+}$ 与 $\\text{OH}^{-}$ 生成 $\\text{NH}_{3}\\cdot\\text{H}_{2}\\text{O}$）；④发生氧化还原反应（如酸性条件下 $\\text{NO}_{3}^{-}$ 氧化 $\\text{Fe}^{2+}$ 和 $\\text{I}^{-}$）。"
        }
      ],
      "keys": [
        {
          "q": "一定能大量共存",
          "m": "需把每个选项的隐含离子（如 $\\text{H}^{+}$、$\\text{OH}^{-}$、$\\text{NO}_{3}^{-}$）先写出来，再与给定离子两两配对检验。",
          "at": [
            [
              1,
              "溶液呈酸性，含大量 $\\text{H}^{+}$"
            ]
          ]
        }
      ],
      "idea": "先把四个选项的隐含条件逐一翻译成具体离子（A 为 $\\text{H}^{+}$、B 为 $\\text{H}^{+}$、C 为 $\\text{OH}^{-}$、D 为 $\\text{K}^{+}, \\text{NO}_{3}^{-}$），再逐组排查沉淀、弱电解质和氧化还原反应即可秒判。",
      "steps": [
        {
          "title": "翻译 A 项条件并检验共存",
          "work": [
            "A 项：能使石蕊变红说明溶液呈酸性，含大量 $\\text{H}^{+}$",
            "$\\text{H}^{+}$、$\\text{Cu}^{2+}$、$\\text{Mg}^{2+}$、$\\text{SO}_{4}^{2-}$、$\\text{Cl}^{-}$ 之间不生成沉淀、气体、弱电解质，也不发生氧化还原反应，一定能大量共存"
          ],
          "why": "常见强酸根 $\\text{SO}_{4}^{2-}$、$\\text{Cl}^{-}$ 与 $\\text{Cu}^{2+}$、$\\text{Mg}^{2+}$ 均形成可溶性强电解质，在酸性中非常稳定。"
        },
        {
          "title": "逐一排除 B、C、D 三项的反应冲突",
          "work": [
            "B 项：加 $\\text{Mg}$ 放 $\\text{H}_{2}$ 说明溶液呈酸性（含大量 $\\text{H}^{+}$）；$\\text{H}^{+}$ 与 $\\text{ClO}^{-}$ 结合生成弱酸 $\\text{HClO}$，且酸性条件下 $\\text{ClO}^{-}$ 会氧化 $\\text{Br}^{-}$，不能大量共存",
            "C 项：常温下 $\\dfrac{c(\\text{OH}^{-})}{c(\\text{H}^{+})} = 10^{6}$ 说明 $c(\\text{OH}^{-}) > c(\\text{H}^{+})$，溶液呈碱性（含大量 $\\text{OH}^{-}$）；$\\text{OH}^{-}$ 与 $\\text{NH}_{4}^{+}$ 生成 $\\text{NH}_{3}\\cdot\\text{H}_{2}\\text{O}$，与 $\\text{Al}^{3+}$ 生成 $\\text{Al(OH)}_{3}$ 沉淀或 $\\text{AlO}_{2}^{-}$，不能大量共存",
            "D 项：$\\text{KNO}_{3}$ 溶液提供大量 $\\text{NO}_{3}^{-}$，与选项中的 $\\text{H}^{+}$ 组合即相当于硝酸，会强氧化 $\\text{Fe}^{2+}$ 和 $\\text{I}^{-}$，不能大量共存",
            "综上，只有 A 项一定能大量共存，选 A"
          ],
          "why": "遇到 $\\text{NO}_{3}^{-}$ 与 $\\text{H}^{+}$ 同时出现，必须立刻警觉“酸性硝酸根的强氧化性”，这是高频考点。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "只有 A 项一定能大量共存，选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "酸性溶液中 $\\text{Cu}^{2+}, \\text{Mg}^{2+}, \\text{SO}_{4}^{2-}, \\text{Cl}^{-}$ 互不反应，能大量共存。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "酸性溶液中 $\\text{ClO}^{-}$ 与 $\\text{H}^{+}$ 生成弱酸 $\\text{HClO}$，且氧化 $\\text{Br}^{-}$，不能共存。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "碱性溶液中 $\\text{OH}^{-}$ 与 $\\text{NH}_{4}^{+}$、$\\text{Al}^{3+}$ 均反应，不能共存。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\text{NO}_{3}^{-}$ 在 $\\text{H}^{+}$ 存在下具有强氧化性，会氧化还原性离子 $\\text{Fe}^{2+}$ 和 $\\text{I}^{-}$，不能共存。"
        }
      ],
      "pitfalls": [
        "忽视 D 项溶液本身带入的 $\\text{NO}_{3}^{-}$，只看括号里的 $\\text{Fe}^{2+}, \\text{H}^{+}, \\text{Cl}^{-}, \\text{I}^{-}$ 以为彼此不反应。",
        "误以为 $\\text{Cu}^{2+}$ 有蓝色就不能共存——注意本题并未限定“无色透明溶液”！"
      ],
      "summary": "离子共存“两步走”：先把题干隐含离子写进待检列表，再按“沉淀、气体、弱电解质、氧化还原”四把尺子逐一排除。"
    },
    "14": {
      "answer": "B",
      "knowledge": [
        {
          "name": "胶体渗析提纯原理",
          "content": "胶体分散质粒子直径在 $1\\sim 100\\text{ nm}$ 之间，不能透过半透膜；而溶液中的小分子和离子（如 $\\text{Na}^{+}$、$\\text{Cl}^{-}$）直径小于 $1\\text{ nm}$，可以透过半透膜。将装有胶体的半透膜袋浸入蒸馏水中并多次换水，即可除去混杂的电解质离子，称为**渗析**。"
        },
        {
          "name": "三大经典实验易错点",
          "content": "①检验干燥 $\\text{Cl}_{2}$ 是否具有漂白性，必须先用**浓硫酸**干燥（饱和食盐水反而带出水蒸气）；②容量瓶转移液体时玻璃棒下端必须伸到**刻度线以下**，定容最后改用胶头滴管；③套管加热比较热稳定性，稳定性强的 $\\text{Na}_{2}\\text{CO}_{3}$ 应放**外管**（受热温度高），易分解的 $\\text{NaHCO}_{3}$ 放**内管**（受热温度低）。"
        }
      ],
      "keys": [
        {
          "q": "操作正确且能达到实验目的",
          "m": "需结合题图逐一检查甲、乙、丙、丁四套装置的试剂选择、仪器位置与实验逻辑。",
          "at": [
            [
              1,
              "装置乙：淀粉溶胶粒子不能透过半透膜"
            ]
          ]
        },
        {
          "src": "题图",
          "q": "甲（饱和食盐水）、丙（玻璃棒在刻度线上方）、丁（外管 $\\text{NaHCO}_{3}$、内管 $\\text{Na}_{2}\\text{CO}_{3}$）",
          "m": "三套装置各藏一处经典设计错误：未干燥氯气、引流位置过高、内外管药品放反。",
          "at": [
            [
              2,
              "装置甲用饱和食盐水不能干燥氯气"
            ]
          ]
        }
      ],
      "idea": "对照题图逐套核查：装置乙用半透膜与蒸馏水渗析提纯淀粉溶胶完全正确；甲错在饱和食盐水会带出水蒸气（且无尾气处理），丙错在玻璃棒插在刻度线以上，丁错在内外管药品放反。",
      "steps": [
        {
          "title": "确认装置乙的正确性",
          "work": [
            "装置乙：淀粉溶胶粒子不能透过半透膜，而 $\\text{Na}^{+}$ 和 $\\text{Cl}^{-}$ 可以自由透过半透膜进入蒸馏水中",
            "多次更换烧杯中的蒸馏水以保持膜内外浓度差，可彻底除去淀粉溶胶中的 $\\text{Na}^{+}$ 和 $\\text{Cl}^{-}$，操作正确且能达到目的"
          ],
          "why": "渗析是分离提纯胶体与溶液中离子/小分子的标准方法，多次换水能提高除杂效率。"
        },
        {
          "title": "指出甲、丙、丁三套装置的错误原因",
          "work": [
            "A 项（装置甲）：装置甲用饱和食盐水不能干燥氯气，反而会使氯气带出大量水蒸气，导致 B 瓶干燥布条也褪色，无法验证 $\\text{Cl}_{2}$ 是否与水反应（应改用浓硫酸干燥，且缺尾气吸收装置）",
            "C 项（装置丙）：转移溶液时玻璃棒下端应靠在刻度线**以下**的瓶颈内壁，若插在刻度线以上会使刻度线上方残留液滴导致溶液体积偏大、浓度偏低；且定容至距刻度线 $1\\sim 2\\text{ cm}$ 处应改用胶头滴管",
            "D 项（装置丁）：外层大试管直接受热温度高，内层小试管受热温度低；图中把 $\\text{NaHCO}_{3}$ 放外管、$\\text{Na}_{2}\\text{CO}_{3}$ 放内管，即使外管分解也不能说明 $\\text{NaHCO}_{3}$ 比 $\\text{Na}_{2}\\text{CO}_{3}$ 更易分解，两者位置放反了",
            "综上，正确且能达到实验目的的是 B"
          ],
          "why": "套管对比热稳定性实验的逻辑核心是“低温处的先分解，高温处的不分解，才证明低温处物质更不稳定”。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "正确且能达到实验目的的是 B"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "氯气通过饱和食盐水后仍湿润（不能除水），且缺少尾气处理装置，无法对比干湿氯气漂白性。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "利用半透膜渗析并多次更换蒸馏水，可有效除去淀粉溶胶中的 $\\text{Na}^{+}$ 和 $\\text{Cl}^{-}$，正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "玻璃棒应插在刻度线以下，且接近刻度线时须改用胶头滴管滴加定容。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "外管温度高应装 $\\text{Na}_{2}\\text{CO}_{3}$，内管温度低应装 $\\text{NaHCO}_{3}$，图中两种固体位置放反。"
        }
      ],
      "pitfalls": [
        "做装置丁时不仔细看图里引线指向哪支试管，凭印象以为套管图都是对的。",
        "把饱和食盐水“除 $\\text{HCl}$”的作用误记成了“干燥 $\\text{Cl}_{2}$”。"
      ],
      "summary": "实验装置评价题务必盯住图中的细节标签：干燥剂种类、玻璃棒与刻度线相对位置、套管内外药品摆放。"
    },
    "15": {
      "answer": "D",
      "knowledge": [
        {
          "name": "化学反应速率的定义与计量数比例",
          "content": "平均反应速率 $v = \\dfrac{\\Delta c}{\\Delta t} = \\dfrac{\\Delta n}{V \\cdot \\Delta t}$。在同一反应中，用不同物质表示的反应速率之比等于化学方程式中各物质的化学计量数之比，即 $\\dfrac{v(\\text{NH}_{3})}{4} = \\dfrac{v(\\text{O}_{2})}{5} = \\dfrac{v(\\text{NO})}{4} = \\dfrac{v(\\text{H}_{2}\\text{O})}{6}$。"
        },
        {
          "name": "反应速率的时间单位换算",
          "content": "速率单位中 $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$ 与 $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$ 相差 $60$ 倍：$1\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1} = 60\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$。做题时务必先看清选项末尾的时间单位是 $\\text{s}^{-1}$ 还是 $\\text{min}^{-1}$！"
        }
      ],
      "keys": [
        {
          "q": "在 $2\\text{ L}$ 密闭容器中进行，$5\\text{ s}$ 后，水蒸气的物质的量增加了 $3\\text{ mol}$",
          "m": "先算水蒸气浓度变化 $\\Delta c = \\dfrac{3\\text{ mol}}{2\\text{ L}} = 1.5\\text{ mol/L}$，再除以 $5\\text{ s}$ 得 $v(\\text{H}_{2}\\text{O}) = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$。",
          "at": [
            [
              1,
              "$v(\\text{H}_{2}\\text{O}) = \\dfrac{\\Delta c}{\\Delta t} = \\dfrac{1.5\\text{ mol}\\cdot\\text{L}^{-1}}{5\\text{ s}} = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$"
            ]
          ]
        },
        {
          "q": "$4\\text{NH}_{3}(\\text{g}) + 5\\text{O}_{2}(\\text{g}) \\rightleftharpoons 4\\text{NO}(\\text{g}) + 6\\text{H}_{2}\\text{O}(\\text{g})$",
          "m": "各物质速率比为 $4 : 5 : 4 : 6$，可迅速推算所有选项的真实数值。",
          "at": [
            [
              2,
              "$v(\\text{NH}_{3}) = v(\\text{NO}) = \\dfrac{4}{6} v(\\text{H}_{2}\\text{O}) = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "此反应的平均速率可表示为",
          "m": "核对数值的同时，特别检查每个选项的时间单位（$\\text{s}^{-1}$ 与 $\\text{min}^{-1}$）。"
        }
      ],
      "idea": "先算出 $v(\\text{H}_{2}\\text{O}) = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$，再利用化学计量数比算出其余三种物质的速率，并把 $\\text{s}^{-1}$ 乘 $60$ 换算成 $\\text{min}^{-1}$ 逐项核对。",
      "steps": [
        {
          "title": "计算水蒸气的平均反应速率",
          "work": [
            "水蒸气的浓度变化量：$\\Delta c(\\text{H}_{2}\\text{O}) = \\dfrac{\\Delta n}{V} = \\dfrac{3\\text{ mol}}{2\\text{ L}} = 1.5\\text{ mol}\\cdot\\text{L}^{-1}$",
            "平均速率：$v(\\text{H}_{2}\\text{O}) = \\dfrac{\\Delta c}{\\Delta t} = \\dfrac{1.5\\text{ mol}\\cdot\\text{L}^{-1}}{5\\text{ s}} = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$",
            "换算为分钟单位：$v(\\text{H}_{2}\\text{O}) = 0.3 \\times 60 = 18\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$"
          ],
          "why": "先把已知量最全的 $\\text{H}_{2}\\text{O}$ 的速率算准，再换算单位就能立刻对照 D 项。"
        },
        {
          "title": "按化学计量数比例核验其余选项",
          "work": [
            "$v(\\text{NH}_{3}) = v(\\text{NO}) = \\dfrac{4}{6} v(\\text{H}_{2}\\text{O}) = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$（故 A、C 均错）",
            "$v(\\text{O}_{2}) = \\dfrac{5}{6} v(\\text{H}_{2}\\text{O}) = 0.25\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1} = 15\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$（B 项单位错写成 $\\text{min}^{-1}$）",
            "只有 D 项 $v(\\text{H}_{2}\\text{O}) = 18\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$ 数值与单位都正确，选 D"
          ],
          "why": "B 项是经典的单位陷阱——数字 $0.25$ 没错，但把 $\\text{s}^{-1}$ 偷偷换成了 $\\text{min}^{-1}$！"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "数值与单位都正确，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "实际 $v(\\text{NH}_{3}) = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$，而非 $1.0$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$0.25$ 对应的单位是 $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$，换算成 $\\text{min}^{-1}$ 应为 $15$，选项单位有误。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "实际 $v(\\text{NO}) = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$（误把容器体积 $2\\text{ L}$ 漏除会算成 $0.4$）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1} \\times 60\\text{ s/min} = 18\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$，正确。"
        }
      ],
      "pitfalls": [
        "只看数字不看单位，看到 B 项的 $0.25$ 就立刻选 B，踩中 $\\text{s}^{-1}$ 与 $\\text{min}^{-1}$ 的单位陷阱！",
        "计算速率时忘记除以容器体积 $2\\text{ L}$，直接用 $\\dfrac{\\Delta n}{\\Delta t}$ 算速率，导致误选 C。"
      ],
      "summary": "反应速率选择题必查三件事：有没有除以体积 $V$、化学计量数比有没有对应、时间单位是 $\\text{s}^{-1}$ 还是 $\\text{min}^{-1}$。"
    },
    "16": {
      "answer": "BD",
      "knowledge": [
        {
          "name": "静止水银柱的压强传递规律",
          "content": "在连通的同一段静止水银中：①同一水平面处压强相等；②深度每增加 $h\\text{ cm}$，压强增加 $h\\text{ cmHg}$；③**水平水银柱两端压强相等**（水平段不产生竖直高度差，因此 $P$ 管中 $8\\text{ cm}$ 水平水银柱不改变左右压强！）。"
        },
        {
          "name": "从开口端逐步推算封闭气体压强",
          "content": "解复杂连通管水银柱问题，最稳妥的路线是从与大气相通的开口端出发，利用“向下加、向上减、水平等”的口诀，一站一站把各段气体的压强顺出来。"
        }
      ],
      "keys": [
        {
          "q": "已知大气压强为 $p_{0} = 76\\text{ cmHg}$",
          "m": "以此为起点，从 $N$ 管上端开口处向下越过 $10\\text{ cm}$ 水银柱先求 $p_{C}$。",
          "at": [
            [
              1,
              "$p_{C} = p_{0} + 10 = 76 + 10 = 86\\text{ cmHg}$"
            ]
          ]
        },
        {
          "src": "题图",
          "q": "$P$ 管内 $8\\text{ cm}$ 水平水银柱、$M$ 管内上方 $12\\text{ cm}$ 与下方 $6\\text{ cm}$ 水银柱",
          "m": "水平 $8\\text{ cm}$ 水银柱两端压强相等，故 $M$、$P$ 交界处压强也等于 $p_{C}$；向上减 $12$ 得 $p_{A}$，向下加 $6$ 得 $p_{B}$。",
          "at": [
            [
              2,
              "$p_{A} = 86 - 12 = 74\\text{ cmHg}$"
            ],
            [
              2,
              "$p_{B} = 86 + 6 = 92\\text{ cmHg}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$p_{A}, p_{B}, p_{C}$ 及 $M$ 管下端管内液面与水银槽液面的高度差 $h$",
          "m": "求出三段气体压强后再由 $p_{B} = p_{0} + h$ 求出液面高度差 $h$。"
        }
      ],
      "idea": "从 $N$ 管上端开口出发：先向下跨过 $10\\text{ cm}$ 水银柱算出 $p_{C} = 86\\text{ cmHg}$；水平 $8\\text{ cm}$ 水银柱不产生压强差，于是 $M$、$P$ 交界处压强仍为 $86\\text{ cmHg}$；由此向上减 $12$ 得 $p_{A}$、向下加 $6$ 得 $p_{B}$，最后由 $p_{B} = p_{0} + h$ 求出 $h$。",
      "steps": [
        {
          "title": "从 $N$ 管开口端求出气体 $C$ 的压强",
          "work": [
            "$N$ 管上端开口与大气相通，其内 $10\\text{ cm}$ 竖直水银柱下方即为封闭气体 $C$",
            "由受力平衡：$p_{C} = p_{0} + 10 = 76 + 10 = 86\\text{ cmHg}$"
          ],
          "why": "只有开口端直接知道外界压强 $p_{0}$，所以必须从 $N$ 管顶部切入。"
        },
        {
          "title": "经水平管 $P$ 传递至 $M$ 管求 $p_{A}$ 与 $p_{B}$",
          "work": [
            "气体 $C$ 充满 $N$ 管下部并延伸到水平管 $P$ 的右侧，与 $8\\text{ cm}$ 水平水银柱相接",
            "水平水银柱两端处于同一水平面，压强相等，故 $M$、$P$ 交界处水银的压强 $p_{\\text{交}} = p_{C} = 86\\text{ cmHg}$",
            "从交界处向上跨越 $12\\text{ cm}$ 水银柱进入气体 $A$：$p_{A} = 86 - 12 = 74\\text{ cmHg}$",
            "从交界处向下跨越 $6\\text{ cm}$ 水银柱进入气体 $B$：$p_{B} = 86 + 6 = 92\\text{ cmHg}$"
          ],
          "why": "本题最大的视觉迷惑点就是水平管里标出的“$8\\text{ cm}$”——只要记住静液体压强只看竖直高度差，就不会把 $8$ 加进去！"
        },
        {
          "title": "由水银槽等压面求高度差 $h$",
          "work": [
            "在 $M$ 管下端管内水银液面所在的水平面上，管内压强为 $p_{B}$，管外水银槽同深度处压强为 $p_{0} + h$",
            "由 $p_{B} = p_{0} + h$，解得 $h = 92 - 76 = 16\\text{ cm}$",
            "综上，$p_{A} = 74\\text{ cmHg}, p_{B} = 92\\text{ cmHg}, p_{C} = 86\\text{ cmHg}$ 且 $h = 16\\text{ cm}$，选 BD"
          ],
          "why": "$p_{B} > p_{0}$，因此管内水银面被压低至槽液面下方 $16\\text{ cm}$ 处，与题图完全一致。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "且 $h = 16\\text{ cm}$，选 BD"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "错把 $p_{B}$ 算成了 $86 - 6 = 80\\text{ cmHg}$（向下走应加压强而不是减压强）。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$p_{A} = 74\\text{ cmHg}$，$p_{B} = 92\\text{ cmHg}$，$p_{C} = 86\\text{ cmHg}$，全部正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误把水平段 $8\\text{ cm}$ 也累加进压强差（$16 + 8 = 24\\text{ cm}$），忽略了水平水银柱无压强差。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$h = p_{B} - p_{0} = 92 - 76 = 16\\text{ cm}$，正确。"
        }
      ],
      "pitfalls": [
        "误把水平 $P$ 管中的 $8\\text{ cm}$ 水银柱也算入压强差，导致 $p_{A}, p_{B}, h$ 全部错算。",
        "在 $M$ 管交界处向下算 $p_{B}$ 时把“加 $6$”写成了“减 $6$”，从而错选 A。"
      ],
      "summary": "水银柱压强口诀“开口起步、水平不变、向下加高、向上减高”，水平水银柱长度只起封闭作用不产生压强差。"
    },
    "17": {
      "answer": "AB",
      "knowledge": [
        {
          "name": "$v$-$t$ 图像斜率的物理意义",
          "content": "$v$-$t$ 图像中直线的斜率 $k = \\dfrac{\\Delta v}{\\Delta t}$ 表示加速度 $a$。当倾斜传送带向下运行时，小物块轻放上去会经历两段加速：共速前摩擦力向下（加速度 $a_{1} = g\\sin\\theta + \\mu g\\cos\\theta$）；超过带速后摩擦力反向变为向上（加速度 $a_{2} = g\\sin\\theta - \\mu g\\cos\\theta$），图像在共速时刻出现折点。"
        },
        {
          "name": "力的矢量性",
          "content": "摩擦力是**矢量**，既包含大小又包含方向。两个力大小相等但方向相反时，不能说“摩擦力相同”。"
        }
      ],
      "keys": [
        {
          "q": "以恒定的速率 $v_{0}$ 沿逆时针方向运行",
          "m": "上表面沿斜面向下运动，初始 $v_{\\text{物}} = 0 < v_{0}$，摩擦力沿斜面向下；在折点 $t = 1\\text{ s}$ 达到共速 $v_{0} = 10\\text{ m/s}$ 后，物块继续加速超过带速，摩擦力反向变为沿斜面向上。",
          "at": [
            [
              2,
              "在 $t = 1\\text{ s}$ 时刻前后摩擦力方向相反"
            ]
          ]
        },
        {
          "src": "题图",
          "q": "$v$-$t$ 图像过 $(0, 0)$、$(1, 10)$、$(2, 12)$",
          "m": "注意纵轴每小格为 $2\\text{ m/s}$、横轴每小格为 $0.5\\text{ s}$，折点准确坐标是 $(1\\text{ s}, 10\\text{ m/s})$。",
          "at": [
            [
              1,
              "$a_{1} = \\dfrac{10 - 0}{1 - 0} = 10\\text{ m/s}^{2}$"
            ],
            [
              1,
              "$a_{2} = \\dfrac{12 - 10}{2 - 1} = 2\\text{ m/s}^{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则",
          "m": "核对两段加速度数值以及 $t = 1\\text{ s}$ 前后摩擦力的方向与大小。"
        }
      ],
      "idea": "先读准网格坐标——纵轴每格 $2\\text{ m/s}$、横轴每格 $0.5\\text{ s}$，折点在 $(1, 10)$、终点在 $(2, 12)$；用斜率求出 $a_{1} = 10\\text{ m/s}^{2}$ 和 $a_{2} = 2\\text{ m/s}^{2}$，再由加速度突变原因判定 $t = 1\\text{ s}$ 前后摩擦力大小相等但方向相反。",
      "steps": [
        {
          "title": "读取 $v$-$t$ 图像坐标并计算两段加速度",
          "work": [
            "读网格刻度：纵轴 $2$ 格为 $4\\text{ m/s}$（每格 $2\\text{ m/s}$），横轴 $2$ 格为 $1\\text{ s}$（每格 $0.5\\text{ s}$）",
            "图像三关键点为 $(0, 0)$、$(1\\text{ s}, 10\\text{ m/s})$、$(2\\text{ s}, 12\\text{ m/s})$",
            "第 $1\\text{ s}$ 内加速度：$a_{1} = \\dfrac{10 - 0}{1 - 0} = 10\\text{ m/s}^{2}$（故 B 正确）",
            "$1\\sim 2\\text{ s}$ 内加速度：$a_{2} = \\dfrac{12 - 10}{2 - 1} = 2\\text{ m/s}^{2}$（故 C 错误）"
          ],
          "why": "图线清晰经过网格交点，直接读出斜率就能准确判断 B、C。"
        },
        {
          "title": "分析 $t = 1\\text{ s}$ 前后摩擦力的方向变化",
          "work": [
            "第 $1\\text{ s}$ 内物块速度小于带速 $v_{0} = 10\\text{ m/s}$，相对传送带向上滑，滑动摩擦力沿斜面向下：$mg\\sin\\theta + f = ma_{1}$",
            "$t = 1\\text{ s}$ 后物块速度大于带速 $v_{0}$，相对传送带向下滑，滑动摩擦力突变为沿斜面向上：$mg\\sin\\theta - f = ma_{2}$",
            "两式相减得摩擦力大小 $f = \\dfrac{m(a_{1} - a_{2})}{2} = 4\\text{ N}$ 不变，但在 $t = 1\\text{ s}$ 时刻前后摩擦力方向相反（A 正确，D 因方向相反故错误）",
            "综上，正确选项为 AB"
          ],
          "why": "斜率突然减小但仍大于 $0$，唯一原因就是物块超过带速导致滑动摩擦力由助力（向下）反转为阻力（向上）。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "正确选项为 AB"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$t = 1\\text{ s}$ 前摩擦力沿斜面向下，$t = 1\\text{ s}$ 后沿斜面向上，方向相反，正确。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$0\\sim 1\\text{ s}$ 速度由 $0$ 增至 $10\\text{ m/s}$，斜率 $a_{1} = 10\\text{ m/s}^{2}$，正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$1\\sim 2\\text{ s}$ 速度由 $10\\text{ m/s}$ 增至 $12\\text{ m/s}$，加速度为 $2\\text{ m/s}^{2}$，不是 $6\\text{ m/s}^{2}$（$6\\text{ m/s}^{2}$ 是 $g\\sin\\theta$）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "摩擦力是矢量，两段时间内大小虽均为 $4\\text{ N}$，但方向相反，不能说“相同”。"
        }
      ],
      "pitfalls": [
        "忽视力的矢量性，算出两段摩擦力大小都是 $4\\text{ N}$ 就误选 D。",
        "读纵轴刻度时没注意每小格是 $2\\text{ m/s}$，把折点 $(1, 10)$ 误读成 $(1, 9)$。"
      ],
      "summary": "倾斜传送带 $v$-$t$ 图像折点即共速点：折点前后摩擦力等大反向，斜率差的一半即 $\\mu g\\cos\\theta$。"
    },
    "18": {
      "answer": "AD",
      "knowledge": [
        {
          "name": "自由落体运动公式",
          "content": "物体由静止开始只受重力下落时，位移 $h = \\dfrac{1}{2}gt^{2}$，落地速度 $v = gt$。"
        },
        {
          "name": "初速度为零的匀加速直线运动",
          "content": "原本悬停在空中的气球，绳断瞬间初速度 $v_{0} = 0$，此后以加速度 $a$ 竖直向上匀加速运动，在时间 $t$ 内上升的距离为 $\\Delta h = \\dfrac{1}{2}at^{2}$。"
        }
      ],
      "keys": [
        {
          "q": "悬停在空中，气球（中心）离地面 $23\\text{ m}$，物体离地面 $20\\text{ m}$",
          "m": "“悬停”说明绳断瞬间物体和气球初速度均为 $0$；物体下落高度 $h_{1} = 20\\text{ m}$，气球初始高度 $H_{0} = 23\\text{ m}$。",
          "at": [
            [
              1,
              "$h_{1} = \\dfrac{1}{2}gt^{2} = 20\\text{ m}$"
            ]
          ]
        },
        {
          "q": "气球以加速度 $a = 2\\text{ m/s}^{2}$ 匀加速上升",
          "m": "在物体下落的同一段时间 $t$ 内，气球向上移动 $\\Delta h = \\dfrac{1}{2}at^{2}$，再加上初始高度 $23\\text{ m}$ 即得最终离地高度。",
          "at": [
            [
              2,
              "$H = 23 + \\dfrac{1}{2} \\times 2 \\times 2^{2} = 27\\text{ m}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列正确的有",
          "m": "依次求出落地时间 $t$、落地速度 $v$ 及此时气球中心离地高度 $H$。"
        }
      ],
      "idea": "由“悬停”知断绳瞬间两者初速度均为 $0$：先用自由落体公式由 $20\\text{ m}$ 算出落地时间 $t = 2\\text{ s}$ 与落地速度 $v = 20\\text{ m/s}$，再算气球在 $2\\text{ s}$ 内上升 $4\\text{ m}$ 加上初高 $23\\text{ m}$ 得 $27\\text{ m}$。",
      "steps": [
        {
          "title": "求物体的落地时间与落地速度",
          "work": [
            "物体由静止自由下落 $h_{1} = 20\\text{ m}$，由 $h_{1} = \\dfrac{1}{2}gt^{2} = 20\\text{ m}$ 得 $\\dfrac{1}{2} \\times 10 t^{2} = 20$",
            "解得落地时间 $t = 2\\text{ s}$（A 正确）",
            "物体落地时速度大小 $v = gt = 10 \\times 2 = 20\\text{ m/s}$（B 错）"
          ],
          "why": "自由落体初速度为 $0$，代入 $g = 10\\text{ m/s}^{2}$ 可直接算出时间与末速度。"
        },
        {
          "title": "求物体落地瞬间气球中心的离地高度",
          "work": [
            "绳断瞬间气球初速度为 $0$，在 $t = 2\\text{ s}$ 内匀加速上升的高度为 $\\Delta h = \\dfrac{1}{2}at^{2} = \\dfrac{1}{2} \\times 2 \\times 2^{2} = 4\\text{ m}$",
            "此时气球中心离地面高度为 $H = 23 + \\dfrac{1}{2} \\times 2 \\times 2^{2} = 27\\text{ m}$（C 错，D 正确）",
            "综上，正确选项为 AD"
          ],
          "why": "物体落地与气球上升经历的是同一段时间 $t = 2\\text{ s}$，务必加上气球原来的初始高度 $23\\text{ m}$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "正确选项为 AD"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$t = \\sqrt{\\dfrac{2 \\times 20}{10}} = 2\\text{ s}$，正确。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "落地速度 $v = gt = 20\\text{ m/s}$，而非 $10\\text{ m/s}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "气球上升了 $4\\text{ m}$ 而非 $1\\text{ m}$，最终高度不是 $24\\text{ m}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$23\\text{ m} + \\dfrac{1}{2} \\times 2 \\times 2^{2}\\text{ m} = 27\\text{ m}$，正确。"
        }
      ],
      "pitfalls": [
        "算气球位移时忘乘 $t^{2}$ 或错把 $20\\text{ m}$ 当作气球初始高度，算出 $24\\text{ m}$ 误选 C。",
        "误将 $v = \\sqrt{2gh}$ 错算成 $\\sqrt{gh}$ 或把平均速度 $10\\text{ m/s}$ 当作落地瞬时速度而误选 B。"
      ],
      "summary": "两物体分体运动抓“等时性”与“初始状态（悬停即 $v_{0}=0$）”，各自列位移公式再叠加上初始高度。"
    },
    "19": {
      "answer": "BD",
      "knowledge": [
        {
          "name": "分子 $8$ 电子稳定结构的判定",
          "content": "主族元素原子形成共价分子时，除氢原子外层为 $2$ **电子稳定结构**外，其余第二、三周期非金属常满足 $8$ 电子稳定结构。凡含 $\\text{H}$ 的分子（如 $\\text{H}_{2}$、$\\text{H}_{2}\\text{O}$）绝不满足“所有原子均为 $8$ 电子结构”。"
        },
        {
          "name": "硫酸氢钠溶于水的电离与化学键断裂",
          "content": "$\\text{NaHSO}_{4}$ 固体由 $\\text{Na}^{+}$ 和 $\\text{HSO}_{4}^{-}$ 通过离子键构成，而在水溶液中完全电离为 $\\text{NaHSO}_{4} === \\text{Na}^{+} + \\text{H}^{+} + \\text{SO}_{4}^{2-}$，既断开了离子键，又断开了 $\\text{HSO}_{4}^{-}$ 中的 $\\text{H}-\\text{O}$ 共价键。"
        },
        {
          "name": "氢键与沸点 vs 非金属性与热稳定性",
          "content": "分子晶体的熔沸点由**分子间作用力**决定，$\\text{H}_{2}\\text{O}$ 沸点远高于 $\\text{H}_{2}\\text{S}$ 是因为水分子间存在**氢键**；而元素非金属性强弱决定的是化学键强弱和氢化物的**热稳定性**，不决定沸点！"
        },
        {
          "name": "键能与化学反应吸热、放热的关系",
          "content": "反应焓变 $\\Delta H = Q_{1}(\\text{断键吸热}) - Q_{2}(\\text{成键放热})$。若 $Q_{1} > Q_{2}$，吸收的总能量大于放出的总能量，反应为**吸热反应**。"
        }
      ],
      "keys": [
        {
          "q": "化学反应的实质是旧化学键的断裂与新化学键的生成",
          "m": "由此直接对应 D 项的能量收支关系：断键吸热 $Q_{1}$ 大于成键放热 $Q_{2}$ 时，反应净吸热。",
          "at": [
            [
              2,
              "若 $Q_{1} > Q_{2}$，净吸收能量，反应为吸热反应"
            ]
          ]
        },
        {
          "q": "分子间可以通过弱相互作用（分子间作用力）结合，其影响该类物质的聚集状态",
          "m": "题干已直接提示沸点等聚集状态取决于分子间作用力（如氢键），而非元素非金属性！",
          "at": [
            [
              1,
              "$\\text{H}_{2}\\text{O}$ 分子间存在氢键，与非金属性无关"
            ]
          ]
        },
        {
          "goal": true,
          "q": "说法正确的是",
          "m": "逐项核对 $8$ 电子结构、$\\text{NaHSO}_{4}$ 溶解断键、沸点成因与吸放热判据。"
        }
      ],
      "idea": "逐项辨析核心概念：$\\text{H}_{2}$ 是 $2$ 电子结构排除 A；$\\text{NaHSO}_{4}$ 溶于水完全电离为 $\\text{Na}^{+}, \\text{H}^{+}, \\text{SO}_{4}^{2-}$ 同时断裂离子键和共价键确认 B；$\\text{H}_{2}\\text{O}$ 沸点高源于分子间氢键而非非金属性排除 C；断键吸热大于成键放热必吸热确认 D。",
      "steps": [
        {
          "title": "剖析错误选项 A 与 C",
          "work": [
            "A 项：$\\text{H}_{2}$ 中氢原子最外层达到 $2$ 电子稳定结构，而非 $8$ 电子稳定结构，故 A 错误",
            "C 项：沸点属于物理性质，由分子间作用力决定；$\\text{H}_{2}\\text{O}$ 沸点高于 $\\text{H}_{2}\\text{S}$ 是因为 $\\text{H}_{2}\\text{O}$ 分子间存在氢键，与非金属性无关（非金属性决定热稳定性），故 C 错误"
          ],
          "why": "A 项和 C 项是物质结构选择题最高频的两大概念混淆陷阱。"
        },
        {
          "title": "确认正确选项 B 与 D",
          "work": [
            "B 项：$\\text{NaHSO}_{4}$ 在水中发生完全电离 $\\text{NaHSO}_{4} === \\text{Na}^{+} + \\text{H}^{+} + \\text{SO}_{4}^{2-}$，既断裂 $\\text{Na}^{+}$ 与 $\\text{HSO}_{4}^{-}$ 之间的离子键，又断裂 $\\text{HSO}_{4}^{-}$ 内部的 $\\text{O}-\\text{H}$ 共价键，故 B 正确",
            "D 项：旧键断裂吸收能量 $Q_{1}$，新键生成放出能量 $Q_{2}$，若 $Q_{1} > Q_{2}$，净吸收能量，反应为吸热反应，故 D 正确",
            "综上，正确选项为 BD"
          ],
          "why": "注意区分 $\\text{NaHSO}_{4}$ 熔融（只断离子键得 $\\text{Na}^{+}$ 与 $\\text{HSO}_{4}^{-}$）与溶于水（离子键和共价键均断裂）。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "正确选项为 BD"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\text{H}_{2}$ 分子中 $\\text{H}$ 原子最外层为 $2$ 电子稳定结构，不满足 $8$ 电子结构。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\text{NaHSO}_{4}$ 溶于水完全电离出 $\\text{Na}^{+}$、$\\text{H}^{+}$、$\\text{SO}_{4}^{2-}$，同时破坏了离子键和共价键，正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\text{H}_{2}\\text{O}$ 沸点高于 $\\text{H}_{2}\\text{S}$ 是因为水分子间存在氢键，而非 $\\text{O}$ 的非金属性强。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "断键吸收能量大于成键放出能量，总反应吸收能量，为吸热反应，正确。"
        }
      ],
      "pitfalls": [
        "把“热稳定性（化学键）”和“熔沸点（分子间作用力/氢键）”混为一谈而错选 C。",
        "误以为 $\\text{NaHSO}_{4}$ 溶于水只电离出 $\\text{HSO}_{4}^{-}$（不破坏共价键），漏选 B。"
      ],
      "summary": "物质结构四牢记：氢是 $2$ 电子；$\\text{NaHSO}_{4}$ 水溶双断键、熔融单断离子键；沸点看氢键/范德华力；$\\Delta H = Q_{\\text{断}} - Q_{\\text{成}}$。"
    },
    "20": {
      "answer": "CD",
      "knowledge": [
        {
          "name": "高铁酸钾（$\\text{K}_{2}\\text{FeO}_{4}$）的湿法制备流程",
          "content": "①反应Ⅰ：$2\\text{Fe} + 3\\text{Cl}_{2} \\xlongequal{\\Delta} 2\\text{FeCl}_{3}$，未反应完的尾气主要是 $\\text{Cl}_{2}$；②反应Ⅱ：碱性条件下 $\\text{NaClO}$ 将 $\\text{FeCl}_{3}$ 氧化为 $\\text{Na}_{2}\\text{FeO}_{4}$；③复分解沉淀转化：加入饱和 $\\text{KOH}$ 溶液析出粗 $\\text{K}_{2}\\text{FeO}_{4}$ 晶体，说明同温下 $\\text{K}_{2}\\text{FeO}_{4}$ **溶解度小于** $\\text{Na}_{2}\\text{FeO}_{4}$。"
        },
        {
          "name": "电解池阴阳极与氧化还原的对应",
          "content": "电解池中**阳极失去电子发生氧化反应**，**阴极得到电子（电子流入）发生还原反应**。以铁棒制高铁酸钾时，$\\text{Fe}$ 由 $0$ 价升至 $+6$ 价发生氧化反应，铁棒必须作**阳极**！"
        }
      ],
      "keys": [
        {
          "q": "下列叙述错误的是",
          "m": "注意本题选**错误**的选项（多选），需逐一检验流程物质、方程式配平、溶解度大小方向与电解池电极极性。",
          "at": [
            [
              2,
              "$\\text{K}_{2}\\text{FeO}_{4}$ 的溶解度**小于** $\\text{Na}_{2}\\text{FeO}_{4}$"
            ]
          ]
        },
        {
          "src": "题图",
          "q": "铁屑 $+\\ \\text{Cl}_{2} \\to$ 反应Ⅰ（尾气）$\\to$ 反应Ⅱ（$\\text{NaClO}, \\text{NaOH}$）$\\to \\text{Na}_{2}\\text{FeO}_{4} \\xrightarrow{\\text{饱和 KOH 溶液}}$ 粗 $\\text{K}_{2}\\text{FeO}_{4}$ 晶体",
          "m": "由流程可推出反应Ⅰ产物为 $\\text{FeCl}_{3}$、尾气为 $\\text{Cl}_{2}$，最后一步由 $\\text{Na}_{2}\\text{FeO}_{4}$ 转化为沉淀 $\\text{K}_{2}\\text{FeO}_{4}$。",
          "at": [
            [
              1,
              "反应Ⅰ产物为 $\\text{FeCl}_{3}$，尾气主要为未反应的 $\\text{Cl}_{2}$"
            ]
          ]
        }
      ],
      "idea": "先理清流程各步物质：反应Ⅰ生成 $\\text{FeCl}_{3}$、尾气为 $\\text{Cl}_{2}$，故用 $\\text{NaOH}$ 吸收得 $\\text{NaClO}$、用 $\\text{FeCl}_{2}$ 吸收得 $\\text{FeCl}_{3}$ 均可回用于反应Ⅱ（A 对）；核对反应Ⅱ得失电子与原子守恒完全配平（B 对）；析出 $\\text{K}_{2}\\text{FeO}_{4}$ 说明其溶解度更小（C 反了）；铁失电子氧化应在阳极（D 反了）。",
      "steps": [
        {
          "title": "验证 A、B 两项叙述正确",
          "work": [
            "A 项：反应Ⅰ产物为 $\\text{FeCl}_{3}$，尾气主要为未反应的 $\\text{Cl}_{2}$；用 $\\text{NaOH}$ 溶液吸收 $\\text{Cl}_{2}$ 生成 $\\text{NaClO}$ 和 $\\text{NaCl}$，用 $\\text{FeCl}_{2}$ 溶液吸收 $\\text{Cl}_{2}$ 生成 $\\text{FeCl}_{3}$，两者都是反应Ⅱ的原料，均可循环利用（A 正确）",
            "B 项：检验反应Ⅱ方程式 $3\\text{NaClO} + 2\\text{FeCl}_{3} + 10\\text{NaOH} === 2\\text{Na}_{2}\\text{FeO}_{4} + 9\\text{NaCl} + 5\\text{H}_{2}\\text{O}$：$\\text{Fe}$ 由 $+3 \\to +6$（失 $3e^{-} \\times 2 = 6e^{-}$），$\\text{Cl}$ 由 $+1 \\to -1$（得 $2e^{-} \\times 3 = 6e^{-}$），且 $\\text{Na}(13), \\text{Cl}(9), \\text{H}(10), \\text{O}(13)$ 原子均守恒（B 正确）"
          ],
          "why": "氧化还原方程式务必同时检查得失电子守恒与各元素原子守恒，确保无漏配。"
        },
        {
          "title": "找出 C、D 两项的根本错误",
          "work": [
            "C 项：向 $\\text{Na}_{2}\\text{FeO}_{4}$ 溶液中加饱和 $\\text{KOH}$ 溶液能析出 $\\text{K}_{2}\\text{FeO}_{4}$ 晶体，依据“溶解度大的易转化为溶解度小的”，说明同温下 $\\text{K}_{2}\\text{FeO}_{4}$ 的溶解度**小于** $\\text{Na}_{2}\\text{FeO}_{4}$，选项说反了（C 错误）",
            "D 项：$\\text{Fe} \\to \\text{FeO}_{4}^{2-}$ 铁元素化合价从 $0$ 升高到 $+6$，失去电子发生氧化反应；而阴极是电子流入、发生还原反应的电极，因此铁棒应作**阳极**材料而非阴极（D 错误）",
            "综上，故 C、D 两项叙述错误，选 CD"
          ],
          "why": "C 项考沉淀转化方向，D 项题干贴心提示“阴极为电子流入的一极”，反而帮你确认了铁失电子绝不能在阴极！"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故 C、D 两项叙述错误，选 CD"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$\\text{Cl}_{2}$ 分别与 $\\text{NaOH}$、$\\text{FeCl}_{2}$ 反应生成 $\\text{NaClO}$ 和 $\\text{FeCl}_{3}$，都是反应Ⅱ的反应物，陈述正确。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "得失电子守恒且各原子个数完全配平，化学方程式书写正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "析出 $\\text{K}_{2}\\text{FeO}_{4}$ 晶体是因为相同温度下 $\\text{K}_{2}\\text{FeO}_{4}$ 的溶解度小于 $\\text{Na}_{2}\\text{FeO}_{4}$，选项大小写反，陈述错误（本题答案之一）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "铁转化为高铁酸根失电子发生氧化反应，铁棒应作阳极而非阴极，陈述错误（本题答案之一）。"
        }
      ],
      "pitfalls": [
        "忽略题干“错误的是”要求，误把正确的 AB 当作答案选了上去。",
        "把“析出哪种晶体”与“哪种溶解度小”记反：水溶液中优先析出的一定是溶解度**更小**的物质。"
      ],
      "summary": "化工流程四步看：产物尾气循环、红氧配平守恒、析出晶体必溶解度更小、金属失电子氧化必接电解池阳极。"
    },
    "21": {
      "answer": "$\\dfrac{89}{2}$",
      "knowledge": [
        {
          "name": "互余角的正余弦转化与平方关系",
          "content": "对任意锐角 $\\alpha$，有 $\\cos(90^{\\circ} - \\alpha) = \\sin\\alpha$ 且 $\\sin^{2}\\alpha + \\cos^{2}\\alpha = 1$，因此 $\\cos^{2}\\alpha + \\cos^{2}(90^{\\circ} - \\alpha) = 1$。"
        }
      ],
      "keys": [
        {
          "q": "$\\cos^{2} 1^{\\circ} + \\cos^{2} 2^{\\circ} + \\cos^{2} 3^{\\circ} + \\cdots + \\cos^{2} 89^{\\circ} =$",
          "m": "共有 $89$ 项，首尾互余两两配对：$(1^{\\circ}, 89^{\\circ}), (2^{\\circ}, 88^{\\circ}), \\cdots, (44^{\\circ}, 46^{\\circ})$，中间单独剩下 $\\cos^{2} 45^{\\circ}$。",
          "at": [
            [
              1,
              "首尾配对共 $44$ 组"
            ]
          ]
        }
      ],
      "idea": "利用 $\\cos^{2}\\alpha + \\cos^{2}(90^{\\circ} - \\alpha) = 1$ 将 $1^{\\circ}$ 到 $89^{\\circ}$ 首尾配成 $44$ 对，再加上中间落单的 $\\cos^{2} 45^{\\circ} = \\dfrac{1}{2}$，直接得 $\\dfrac{89}{2}$。",
      "steps": [
        {
          "title": "首尾互余配对并分离中间项",
          "work": [
            "因为 $\\cos(90^{\\circ} - k^{\\circ}) = \\sin k^{\\circ}$，所以 $\\cos^{2} k^{\\circ} + \\cos^{2}(90^{\\circ} - k^{\\circ}) = \\cos^{2} k^{\\circ} + \\sin^{2} k^{\\circ} = 1$",
            "将 $1^{\\circ}$ 至 $89^{\\circ}$ 首尾配对共 $44$ 组：$(\\cos^{2} 1^{\\circ} + \\cos^{2} 89^{\\circ}) + \\cdots + (\\cos^{2} 44^{\\circ} + \\cos^{2} 46^{\\circ})$，剩余中间一项 $\\cos^{2} 45^{\\circ}$"
          ],
          "why": "项数 $89$ 为奇数，首尾配对后恰剩正中间 $45^{\\circ}$ 这一特殊角。"
        },
        {
          "title": "求和得出最简分数",
          "work": [
            "原式 $= 44 \\times 1 + \\left(\\dfrac{\\sqrt{2}}{2}\\right)^{2} = 44 + \\dfrac{1}{2} = \\dfrac{89}{2}$"
          ],
          "why": "也可以用倒序相加法：$2S = 89 \\times 1 \\implies S = \\dfrac{89}{2}$，一步验证无误。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "原式 $= 44 \\times 1 + \\left(\\dfrac{\\sqrt{2}}{2}\\right)^{2} = 44 + \\dfrac{1}{2} = \\dfrac{89}{2}$"
      ],
      "pitfalls": [
        "数错配对组数（把 $44$ 对数成 $45$ 对），或把 $\\cos^{2} 45^{\\circ} = \\dfrac{1}{2}$ 漏算/误算成 $\\dfrac{\\sqrt{2}}{2}$。"
      ],
      "summary": "对称角度的 $\\cos^{2}$ 或 $\\sin^{2}$ 连加：用互余配对或倒序相加，总和等于 $\\dfrac{\\text{总项数}}{2}$。"
    },
    "22": {
      "answer": "$(x + y + 2)(x - y + 1)$",
      "knowledge": [
        {
          "name": "双十字相乘法（或主元分组法）分解二元二次多项式",
          "content": "对于不含交叉项 $xy$ 的二元二次式 $x^{2} - y^{2} + 3x - y + 2$，先对二次部分分解为 $(x + y)(x - y)$，再设 $(x + y + m)(x - y + n)$，利用常数项和一次项系数确定 $m, n$，或以 $x$ 为主元看作一元二次多项式分解。"
        }
      ],
      "keys": [
        {
          "q": "$x^{2} - y^{2} + 3x - y + 2 =$",
          "m": "二次项 $x^{2} - y^{2} = (x + y)(x - y)$，常数项 $2 = 2 \\times 1$，可直接待定常数 $m, n$ 或以 $x$ 为主元十字相乘。",
          "at": [
            [
              1,
              "设原式 $= (x + y + m)(x - y + n)$"
            ]
          ]
        }
      ],
      "idea": "先把二次项分解为 $(x + y)(x - y)$，设原式为 $(x + y + m)(x - y + n)$，展开比较 $x$ 与 $y$ 的一次项系数解得 $m = 2, n = 1$，再验算常数项 $mn = 2$ 吻合即可。",
      "steps": [
        {
          "title": "待定常数项建立方程组",
          "work": [
            "观察二次项 $x^{2} - y^{2} = (x + y)(x - y)$，设原式 $= (x + y + m)(x - y + n)$",
            "展开得 $x^{2} - y^{2} + (m + n)x + (n - m)y + mn$"
          ],
          "why": "既然原式可分解为两个一次因式，它们的一次部分必定来自二次齐次项的分解 $(x + y)$ 和 $(x - y)$。"
        },
        {
          "title": "比较系数求解并验算",
          "work": [
            "对照原式系数得 $\\begin{cases} m + n = 3 \\\\ n - m = -1 \\end{cases}$，解得 $m = 2, n = 1$",
            "检验常数项 $mn = 2 \\times 1 = 2$ 与原式完全一致",
            "故分解结果为 $(x + y + 2)(x - y + 1)$"
          ],
          "why": "解出 $m, n$ 后必须回代检查常数项 $mn$ 是否匹配，确认分解成立。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "分解结果为 $(x + y + 2)(x - y + 1)$"
      ],
      "pitfalls": [
        "错把 $n - m = -1$ 的符号解反，写成 $(x + y + 1)(x - y + 2)$（展开 $y$ 项系数为 $+1$，与原式 $-y$ 不符！）。"
      ],
      "summary": "二元二次多项式因式分解：先拆二次齐次部分，再配常数项并务必展开回验一次项符号。"
    },
    "23": {
      "answer": "$8$",
      "knowledge": [
        {
          "name": "绝对值方程 $|x - a| + |y - b| = r$ 的几何图形",
          "content": "方程 $|u| + |v| = r$（$r > 0$）在坐标系中围成的是以原点为中心、四个顶点在 $(\\pm r, 0)$ 与 $(0, \\pm r)$ 处的正方形（旋转 $45^{\\circ}$ 放置），两条对角线长均为 $2r$，面积为 $\\dfrac{1}{2} \\cdot 2r \\cdot 2r = 2r^{2}$。平移变换 $(x - a, y - b)$ 只改变位置，不改变图形面积！"
        }
      ],
      "keys": [
        {
          "q": "$|x - 2023| + |y - 2024| = 2$",
          "m": "通过平移换元 $u = x - 2023, v = y - 2024$，图形与 $|u| + |v| = 2$ 全等，面积不变。",
          "at": [
            [
              1,
              "$|u| + |v| = 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "封闭图形的面积",
          "m": "求出该正方形的对角线长 $4$，用对角线乘积的一半算面积。"
        }
      ],
      "idea": "利用平移不改变面积，把原曲线平移为 $|u| + |v| = 2$；它是一个顶点在 $(\\pm 2, 0)$ 与 $(0, \\pm 2)$ 的正方形，两条对角线长均为 $4$，面积为 $\\dfrac{1}{2} \\times 4 \\times 4 = 8$。",
      "steps": [
        {
          "title": "平移化简曲线方程",
          "work": [
            "令 $u = x - 2023$，$v = y - 2024$，由于坐标平移不改变封闭图形的面积，原曲线围成的面积等于 $|u| + |v| = 2$ 围成的面积"
          ],
          "why": "年份数字 $2023, 2024$ 只是平移中心，去掉它们能让图形瞬间回到原点对称位置。"
        },
        {
          "title": "用对角线求正方形面积",
          "work": [
            "曲线 $|u| + |v| = 2$ 与两坐标轴交于 $(2, 0), (-2, 0), (0, 2), (0, -2)$ 四点，在四个象限内各是一条线段，围成一个正方形",
            "该正方形两条对角线互相垂直且长度均为 $2 - (-2) = 4$",
            "因此所求面积 $S = \\dfrac{1}{2} \\times 4 \\times 4 = 8$"
          ],
          "why": "直接用“对角线乘积的一半”算面积，连边长 $2\\sqrt{2}$ 都省得求，一步到位。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "所求面积 $S = \\dfrac{1}{2} \\times 4 \\times 4 = 8$"
      ],
      "pitfalls": [
        "把正方形边长误算为 $2$（实际上半对角线为 $2$，边长为 $2\\sqrt{2}$），从而误答面积为 $4$。"
      ],
      "summary": "记住结论：$|x - a| + |y - b| = r$ 围成的正方形面积恒为 $2r^{2}$，与中心 $(a, b)$ 无关。"
    },
    "24": {
      "answer": "$\\dfrac{9}{2}$（或 $4.5$，答案不唯一，满足 $2\\sqrt{5} < x < \\sqrt{21}$ 的任意有理数均可）",
      "knowledge": [
        {
          "name": "平方估值法定位无理数区间",
          "content": "要比较正无理数与有理数的大小，将不等式两边同时平方化为有理数比较最为稳妥：$2\\sqrt{5} < x < \\sqrt{21} \\iff 20 < x^{2} < 21$。"
        }
      ],
      "keys": [
        {
          "q": "$2\\sqrt{5} < x < \\sqrt{21}$",
          "m": "平方后等价于 $20 < x^{2} < 21$，只需找一个平方落在 $(20, 21)$ 内的正有理数 $x$。",
          "at": [
            [
              1,
              "$20 < x^{2} < 21$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 可以是",
          "m": "这是一道开放型填空题，写出一个最简洁易检验的有理数（如 $\\dfrac{9}{2} = 4.5$）即可。"
        }
      ],
      "idea": "把不等式两边平方转化为 $20 < x^{2} < 21$，立刻想到 $4.5^{2} = 20.25$ 恰好落在 $20$ 与 $21$ 之间，故 $x = \\dfrac{9}{2}$（或 $4.5$）满足题意。",
      "steps": [
        {
          "title": "平方消去根号转化为有理数不等式",
          "work": [
            "因为 $2\\sqrt{5} = \\sqrt{20} > 0$，两边平方得原不等式等价于 $20 < x^{2} < 21$（$x > 0$）"
          ],
          "why": "不用费力手算 $\\sqrt{20}$ 和 $\\sqrt{21}$ 的小数展开，平方后比较整数 $20$ 和 $21$ 绝对精准。"
        },
        {
          "title": "构造并检验最简有理数",
          "work": [
            "取 $x = \\dfrac{9}{2} = 4.5$，计算得 $x^{2} = \\dfrac{81}{4} = 20.25$",
            "将 $20.25$ 与区间端点直接比较，满足 $20 < 20.25 < 21$，两边开算术平方根即得 $2\\sqrt{5} < \\dfrac{9}{2} < \\sqrt{21}$，故 $x$ 可以是 $\\dfrac{9}{2}$（写成 $4.5$ 或 $4.48\\sim 4.58$ 间任意有理数均可）"
          ],
          "why": "$\\dfrac{9}{2}$ 平方为 $20.25$，口算即知严格夹在 $20$ 和 $21$ 之间（数值上 $2\\sqrt{5} \\approx 4.4721$，$\\sqrt{21} \\approx 4.5826$）。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "故 $x$ 可以是 $\\dfrac{9}{2}$"
      ],
      "pitfalls": [
        "错把 $2\\sqrt{5}$ 估成 $2 \\times 2.2 = 4.4$ 后误填 $4.45$（实际 $4.45^{2} = 19.8025 < 20$，超出了下界！）。"
      ],
      "summary": "在两无理数间找有理数，先两边平方去掉根号，再选一个平方明显落在区间内的简单分数或一位小数。"
    },
    "25": {
      "answer": "$5$",
      "knowledge": [
        {
          "name": "代数数在有理数域上的极小多项式",
          "content": "设 $\\alpha$ 是一个无理数，以 $\\alpha$ 为根的次数最低的非零有理系数多项式称为 $\\alpha$ 的**极小多项式**，它在有理数范围内不可约，且任何以 $\\alpha$ 为根的有理系数多项式都必定能被该极小多项式整除。"
        },
        {
          "name": "无理根成对/共轭出现规律",
          "content": "有理系数多项式若以 $1 - \\sqrt{3}$ 为根，必含二次不可约因式 $(x - 1)^{2} - 3$；若以 $1 + \\sqrt[3]{2}$ 为根，必含三次不可约因式 $(x - 1)^{3} - 2$。两因式互质，故公倍式次数最低为 $2 + 3 = 5$。"
        }
      ],
      "keys": [
        {
          "q": "以 $1 - \\sqrt{3}$ 和 $1 + \\sqrt[3]{2}$ 为两根",
          "m": "分别移项乘方消去根号，构造两个在有理数范围内不可约的极小多项式。",
          "at": [
            [
              1,
              "$p_{1}(x) = x^{2} - 2x - 2 = 0$"
            ],
            [
              1,
              "$p_{2}(x) = x^{3} - 3x^{2} + 3x - 3 = 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "有理系数多项式的次数最小是",
          "m": "验证两极小多项式互质后，它们的乘积即为次数最低的有理系数多项式。"
        }
      ],
      "idea": "分别消去两个根的根号得到极小多项式 $p_{1}(x) = x^{2} - 2x - 2$（2 次）和 $p_{2}(x) = x^{3} - 3x^{2} + 3x - 3$（3 次）；确认两者在有理数域均不可约且互质，因此同时以两数为根的有理系数多项式必被 $p_{1}(x)p_{2}(x)$ 整除，最低次数为 $2 + 3 = 5$。",
      "steps": [
        {
          "title": "求两个无理根对应的极小多项式",
          "work": [
            "对 $x = 1 - \\sqrt{3}$：移项平方得 $(x - 1)^{2} = 3$，即 $p_{1}(x) = x^{2} - 2x - 2 = 0$；因为 $1 - \\sqrt{3}$ 不是有理数，故 $p_{1}(x)$ 在 $\\mathbf{Q}$ 上不可约（次数为 $2$）",
            "对 $x = 1 + \\sqrt[3]{2}$：移项立方得 $(x - 1)^{3} = 2$，即 $p_{2}(x) = x^{3} - 3x^{2} + 3x - 3 = 0$",
            "因为 $p_{2}(x)$ 只有 $1$ 个实根 $1 + \\sqrt[3]{2}$（无理数）和一对共轭虚根，没有有理根，所以三次多项式 $p_{2}(x)$ 在 $\\mathbf{Q}$ 上不可约（次数为 $3$）"
          ],
          "why": "二次或三次多项式只要没有有理根，就一定在有理数范围内不可约。"
        },
        {
          "title": "由整除性确定最低次数",
          "work": [
            "设 $P(x)$ 是同时以 $1 - \\sqrt{3}$ 和 $1 + \\sqrt[3]{2}$ 为根的非零有理系数多项式，则 $p_{1}(x) \\mid P(x)$ 且 $p_{2}(x) \\mid P(x)$",
            "由于 $p_{1}(x)$ 与 $p_{2}(x)$ 次数不同且均不可约，它们必互质，从而 $p_{1}(x)p_{2}(x) \\mid P(x)$",
            "因此 $\\deg P \\ge \\deg p_{1} + \\deg p_{2} = 2 + 3 = 5$，且取 $P(x) = p_{1}(x)p_{2}(x)$ 恰为 $5$ 次，故次数最小是 $5$"
          ],
          "why": "既证明了“次数至少为 $5$”（必要性），又显式构造了 $5$ 次多项式（充分性），严密无懈可击。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故次数最小是 $5$"
      ],
      "pitfalls": [
        "误以为“有两个根，二次多项式就够了”，忽略了题目限定**有理系数**，带无理根的二次式 $(x - 1 + \\sqrt{3})(x - 1 - \\sqrt[3]{2})$ 系数并非有理数。",
        "误以为三次根式只需配 $2$ 个根，实际 $(x - 1)^{3} - 2$ 含有 $1$ 个实根和 $2$ 个虚根，必须配齐 $3$ 次。"
      ],
      "summary": "求同时以若干无理数为根的最低次有理系数多项式：先求各根的不可约极小多项式，互异时次数直接相加。"
    },
    "26": {
      "answer": "$\\dfrac{\\sqrt{2}}{3}$",
      "knowledge": [
        {
          "name": "圆的切线性质（见切点连圆心）",
          "content": "圆的切线垂直于经过切点的半径。见到“圆与直线相切于点 $T$”，第一步辅助线就是**连结圆心与切点**（即连结 $OT$），立刻构造出直角三角形 $\\text{Rt}\\triangle OTB$！"
        },
        {
          "name": "三角形面积的正弦公式",
          "content": "已知三角形两边 $a, b$ 及其夹角 $B$，面积 $S = \\dfrac{1}{2}ab\\sin B$。本题中求出 $OB$ 后，$AB = AO + OB$ 与 $\\sin B = \\dfrac{OT}{OB}$ 同时唾手可得！"
        }
      ],
      "keys": [
        {
          "q": "以 $AE$ 为直径的圆与 $BC$ 切于点 $T$",
          "m": "取 $AE$ 中点为圆心 $O$，连结 $OT$，则 $OT \\perp BC$，且半径 $OA = OE = OT = \\dfrac{1}{2}AE$。",
          "at": [
            [
              1,
              "$OT \\perp BC$，$OA = OT = \\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$AE = 1$，$BT = \\sqrt{2}$",
          "m": "在 $\\text{Rt}\\triangle OTB$ 中两直角边 $OT = \\dfrac{1}{2}$ 与 $BT = \\sqrt{2}$ 全已知，勾股定理立得 $OB$。",
          "at": [
            [
              1,
              "$OB = \\sqrt{OT^{2} + BT^{2}} = \\sqrt{\\left(\\dfrac{1}{2}\\right)^{2} + (\\sqrt{2})^{2}} = \\sqrt{\\dfrac{9}{4}} = \\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ATB$ 的面积",
          "m": "由 $AB = OA + OB = 2$、$BT = \\sqrt{2}$ 与 $\\sin B = \\dfrac{OT}{OB} = \\dfrac{1}{3}$ 直接代入面积公式。"
        }
      ],
      "idea": "取 $AE$ 中点 $O$ 连结 $OT$，由切线性质得 $OT \\perp BC$ 且 $OA = OT = \\dfrac{1}{2}$；在 $\\text{Rt}\\triangle OTB$ 中用勾股定理算出 $OB = \\dfrac{3}{2}$，从而得到 $AB = 2$ 及 $\\sin B = \\dfrac{1}{3}$，再用 $S_{\\triangle ATB} = \\dfrac{1}{2}AB \\cdot BT \\sin B$ 一步求解。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 206\" width=\"310\" height=\"206\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><polygon points=\"48.0,101.3 102.2,178.0 264.8,178.0\" fill=\"#dbeafe\" fill-opacity=\"0.55\" stroke=\"none\"/><circle cx=\"102.2\" cy=\"120.5\" r=\"57.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polygon points=\"48.0,101.3 264.8,178.0 48.0,178.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.9\"/><line x1=\"48.0\" y1=\"101.3\" x2=\"102.2\" y2=\"178.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"102.2\" y1=\"120.5\" x2=\"102.2\" y2=\"178.0\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><polyline points=\"48.0,168.0 58.0,168.0 58.0,178.0\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\"/><polyline points=\"102.2,168.0 112.2,168.0 112.2,178.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><circle cx=\"48.0\" cy=\"101.3\" r=\"3.1\" fill=\"#1f2937\"/><circle cx=\"264.8\" cy=\"178.0\" r=\"3.1\" fill=\"#1f2937\"/><circle cx=\"48.0\" cy=\"178.0\" r=\"3.1\" fill=\"#1f2937\"/><circle cx=\"156.4\" cy=\"139.7\" r=\"3.1\" fill=\"#2563eb\"/><circle cx=\"102.2\" cy=\"120.5\" r=\"3.1\" fill=\"#e11d48\"/><circle cx=\"102.2\" cy=\"178.0\" r=\"3.1\" fill=\"#e11d48\"/><text x=\"33.0\" y=\"103.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">A</text><text x=\"271.8\" y=\"183.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B</text><text x=\"32.0\" y=\"183.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><text x=\"106.2\" y=\"112.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#e11d48\">O</text><text x=\"160.4\" y=\"131.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#2563eb\">E</text><text x=\"99.2\" y=\"195.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#e11d48\">T</text><text x=\"109.2\" y=\"153.2\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#e11d48\">1/2</text><text x=\"183.5\" y=\"195.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">√2</text></svg>",
          "caption": "连结圆心 $O$ 与切点 $T$ 构造 $\\text{Rt}\\triangle OTB$，立即算出 $OB = \\dfrac{3}{2}$、$AB = 2$ 与 $\\sin B = \\dfrac{1}{3}$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助半径 $OT \\perp BC$（$OT = \\frac{1}{2}$）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "所求阴影 $\\triangle ATB$ 与直径为 $AE$ 的圆"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "连结 $OT$ 构造直角三角形求 $OB$ 与 $AB$",
          "work": [
            "设以 $AE$ 为直径的圆的圆心为 $O$（即 $AE$ 中点），连结 $OT$",
            "因为圆与 $BC$ 相切于点 $T$，所以 $OT \\perp BC$，$OA = OT = \\dfrac{1}{2}$",
            "在 $\\text{Rt}\\triangle OTB$ 中，由勾股定理得 $OB = \\sqrt{OT^{2} + BT^{2}} = \\sqrt{\\left(\\dfrac{1}{2}\\right)^{2} + (\\sqrt{2})^{2}} = \\sqrt{\\dfrac{9}{4}} = \\dfrac{3}{2}$",
            "因为点 $E$ 在斜边 $AB$ 上，所以 $O$ 在线段 $AB$ 上，故 $AB = OA + OB = \\dfrac{1}{2} + \\dfrac{3}{2} = 2$"
          ],
          "why": "见切点连圆心是最直接的破局点，把直径 $1$ 和切线长 $\\sqrt{2}$ 放进同一个直角三角形。"
        },
        {
          "title": "用正弦面积公式（或等面积求高）算 $S_{\\triangle ATB}$",
          "work": [
            "在 $\\text{Rt}\\triangle OTB$ 中，$\\sin B = \\dfrac{OT}{OB} = \\dfrac{1/2}{3/2} = \\dfrac{1}{3}$",
            "因此 $\\triangle ATB$ 的面积为 $S_{\\triangle ATB} = \\dfrac{1}{2} AB \\cdot BT \\cdot \\sin B = \\dfrac{1}{2} \\times 2 \\times \\sqrt{2} \\times \\dfrac{1}{3} = \\dfrac{\\sqrt{2}}{3}$"
          ],
          "why": "也可直接用 $AB$ 上高 $h = \\dfrac{OT \\cdot BT}{OB} = \\dfrac{\\sqrt{2}}{3}$ 算 $S_{\\triangle ATB} = \\dfrac{1}{2} \\cdot 2 \\cdot \\dfrac{\\sqrt{2}}{3} = \\dfrac{\\sqrt{2}}{3}$，完全一致。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$S_{\\triangle ATB} = \\dfrac{1}{2} AB \\cdot BT \\cdot \\sin B = \\dfrac{1}{2} \\times 2 \\times \\sqrt{2} \\times \\dfrac{1}{3} = \\dfrac{\\sqrt{2}}{3}$"
      ],
      "pitfalls": [
        "错把 $AB$ 算成 $AE + OB$（多算了一段半径 $OE$），实际上 $O$ 是 $AE$ 中点，$AB = OA + OB = \\dfrac{1}{2} + \\dfrac{3}{2} = 2$。",
        "试图先去求整条 $BC$ 和 $AC$ 再做面积差，过程绕远且容易算错，直接盯住 $\\triangle ATB$ 和 $\\text{Rt}\\triangle OTB$ 最简捷。"
      ],
      "summary": "切线问题“见切点连圆心”得直角三角形，结合圆心共线与面积正弦公式可绕过冗余线段一步到位。"
    },
    "27": {
      "answer": "$20$",
      "knowledge": [
        {
          "name": "换元构造“定值 $1$”与基本不等式（乘 $1$ 法）",
          "content": "当已知条件是 $\\dfrac{1}{a} + \\dfrac{2}{b} = 7$ 而目标式分母为 $2a - 1$、$3b - 1$ 时，先通过换元把分母简化成单字母 $x = 2a - 1 > 0, y = 3b - 1 > 0$，再进一步利用 $1 - \\dfrac{1}{x + 1} = \\dfrac{x}{x + 1}$ 构造出形如 $\\dfrac{2}{m} + \\dfrac{6}{n} = 1$ 的标准倒数和，最后用“乘 $1$ 法”配合均值不等式即可秒解。"
        }
      ],
      "keys": [
        {
          "q": "$a > \\dfrac{1}{2}$，$b > \\dfrac{1}{3}$",
          "m": "保证 $x = 2a - 1 > 0$、$y = 3b - 1 > 0$，进而保证换元变量 $m, n > 1 > 0$，满足基本不等式“一正”前提。",
          "at": [
            [
              1,
              "令 $x = 2a - 1 > 0$，$y = 3b - 1 > 0$"
            ]
          ]
        },
        {
          "q": "$\\dfrac{1}{a} + \\dfrac{2}{b} = 7$",
          "m": "改写为 $\\dfrac{2}{x + 1} + \\dfrac{6}{y + 1} = 7$，用 $8$ 减去两边恰好凑出定值 $1$！",
          "at": [
            [
              1,
              "$\\dfrac{2x}{x + 1} + \\dfrac{6y}{y + 1} = 1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{3}{2a - 1} + \\dfrac{1}{3b - 1}$ 的最小值",
          "m": "化为 $(3m + n) - 4$ 后乘以定值 $1$，用基本不等式求下界并检验等号成立条件。"
        }
      ],
      "idea": "令 $x = 2a - 1, y = 3b - 1$ 把已知条件写成 $\\dfrac{2}{x + 1} + \\dfrac{6}{y + 1} = 7$，再用 $2 + 6 = 8$ 减去两边得到 $\\dfrac{2x}{x + 1} + \\dfrac{6y}{y + 1} = 1$；再令 $m = \\dfrac{x + 1}{x}, n = \\dfrac{y + 1}{y}$，目标式变成 $3m + n - 4$，直接“乘 $1$ 法”配基本不等式即得最小值 $20$。",
      "steps": [
        {
          "title": "分母换元并凑出定值 $1$",
          "work": [
            "令 $x = 2a - 1 > 0$，$y = 3b - 1 > 0$，则 $2a = x + 1$，$3b = y + 1$",
            "已知条件 $\\dfrac{1}{a} + \\dfrac{2}{b} = 7$ 即 $\\dfrac{2}{2a} + \\dfrac{6}{3b} = 7$，即 $\\dfrac{2}{x + 1} + \\dfrac{6}{y + 1} = 7$",
            "用 $2 + 6 = 8$ 减去等式两边：$2\\left(1 - \\dfrac{1}{x + 1}\\right) + 6\\left(1 - \\dfrac{1}{y + 1}\\right) = 8 - 7 = 1$",
            "化简得：$\\dfrac{2x}{x + 1} + \\dfrac{6y}{y + 1} = 1$"
          ],
          "why": "为什么拿 $8$ 减？因为两个分子分别是 $2$ 和 $6$，凑 $2(1 - \\frac{1}{x+1}) + 6(1 - \\frac{1}{y+1})$ 恰好把常数 $7$ 变成最漂亮的 $1$，且分子全变成 $x, y$！"
        },
        {
          "title": "二次换元并用“乘 $1$ 法”求最小值",
          "work": [
            "再令 $m = \\dfrac{x + 1}{x} = 1 + \\dfrac{1}{x} > 1$，$n = \\dfrac{y + 1}{y} = 1 + \\dfrac{1}{y} > 1$",
            "则条件变为 $\\dfrac{2}{m} + \\dfrac{6}{n} = 1$，目标式为 $\\dfrac{3}{x} + \\dfrac{1}{y} = 3(m - 1) + (n - 1) = (3m + n) - 4$",
            "由基本不等式：$3m + n = (3m + n)\\left(\\dfrac{2}{m} + \\dfrac{6}{n}\\right) = 6 + 6 + \\dfrac{18m}{n} + \\dfrac{2n}{m} \\ge 12 + 2\\sqrt{\\dfrac{18m}{n} \\cdot \\dfrac{2n}{m}} = 12 + 12 = 24$",
            "因此 $\\dfrac{3}{2a - 1} + \\dfrac{1}{3b - 1} = (3m + n) - 4 \\ge 24 - 4 = 20$"
          ],
          "why": "这一步换元把复杂的分式约束瞬间转化成最经典的“已知 $\\frac{2}{m} + \\frac{6}{n} = 1$，求 $3m + n$ 最小值”。"
        },
        {
          "title": "验证等号成立条件",
          "work": [
            "当且仅当 $\\dfrac{18m}{n} = \\dfrac{2n}{m}$ 即 $n = 3m$ 时取等号，代入 $\\dfrac{2}{m} + \\dfrac{6}{n} = 1$ 得 $m = 4, n = 12$",
            "回代得 $x = \\dfrac{1}{3}, y = \\dfrac{1}{11}$，即 $a = \\dfrac{2}{3} > \\dfrac{1}{2}$，$b = \\dfrac{4}{11} > \\dfrac{1}{3}$，均满足题意",
            "故最小值为 $20$"
          ],
          "why": "必须确认取等时 $m > 1, n > 1$（即 $a > \\frac{1}{2}, b > \\frac{1}{3}$）真实可行，结论才完全成立。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "故最小值为 $20$"
      ],
      "pitfalls": [
        "写出 $3m + n - 4$ 后算出 $3m + n \\ge 24$，最后忘记减去 $4$ 而误答 $24$！",
        "直接用 $a, b$ 强行消元代入求导，运算量极易出错；学会“$8 - 7 = 1$ 配补法”可事半功倍。"
      ],
      "summary": "条件为 $\\dfrac{p}{a} + \\dfrac{q}{b} = k$ 而目标分母是线性偏移 $ma - 1, nb - 1$ 时，先换元使分母单一，再用分子之和减去常数 $k$ 凑出倒数和定值。"
    },
    "28": {
      "answer": "$225$",
      "stemIssue": "原卷参考答案误印为 $81$（该数值对应的是“最小项为 $4$”或“固定中间项 $a_{3} = 4$”时的 $3^{4} = 81$）；严格按照本题题干所写“正整数数列 $\\{a_{n}\\}$ 共有 $5$ 项，$|a_{k+1} - a_{k}| \\le 1$，且存在一项为 $4$”进行不重不漏分类计数，正确结果应为 $225$。",
      "knowledge": [
        {
          "name": "避免重复计数的“首次出现位置”分类法",
          "content": "题干要求数列“存在一项为 $4$”（即至少出现一次 $4$）。如果按“哪一项为 $4$”直接乘 $5$，会把出现多个 $4$ 的数列严重重复计算！不重不漏的标准策略是按 $4$ **首次出现的位置**（第 $1, 2, 3, 4, 5$ 项）分成 $5$ 类，彼此完全互斥。"
        },
        {
          "name": "正整数下界 $a_{k} \\ge 1$ 的边界排查",
          "content": "相邻两项差不超过 $1$，从 $4$ 出发最多走 $4$ 步，只有连续走 $4$ 步减 $1$ 才会触及非正数 $0$（即 $(4, 3, 2, 1, 0)$ 或倒序 $(0, 1, 2, 3, 4)$），其余任何路径都在正整数范围内！"
        }
      ],
      "keys": [
        {
          "q": "正整数数列 $\\{a_{n}\\}$ 共有 $5$ 项，且 $|a_{k+1} - a_{k}| \\le 1$（$k = 1, 2, 3, 4$）",
          "m": "每向右（或向左）推进一步，相邻项之差可在 $\\{-1, 0, +1\\}$ 中任选 $3$ 种，但所有项必须 $\\ge 1$。",
          "at": [
            [
              1,
              "每步有 $3$ 种变化，唯独要排除含 $0$ 的非正序列"
            ]
          ]
        },
        {
          "q": "$\\{a_{n}\\}$ 中存在一项为 $4$",
          "m": "按 $4$ 第一次出现的位置 $i \\in \\{1, 2, 3, 4, 5\\}$ 分五类：前 $i - 1$ 项均不等于 $4$（且从 $a_{i} = 4$ 倒推），后 $5 - i$ 项从 $a_{i} = 4$ 自由向前递推。",
          "at": [
            [
              1,
              "按 $4$ 首次出现的位置分为 $5$ 类"
            ]
          ]
        },
        {
          "goal": true,
          "q": "可能的数列的个数",
          "m": "将五类互斥情况的计数相加，并用“差分轨道法”交叉验证。"
        }
      ],
      "idea": "为做到不重不漏，按 $4$ 首次出现的下标 $i = 1, 2, 3, 4, 5$ 分成五类：第 $i$ 项右侧的 $5 - i$ 步自由变化（注意 $i = 1$ 时要扣除触及 $0$ 的唯一序列 $(4,3,2,1,0)$），左侧从 $a_{i} = 4$ 倒推且避开 $4$（只能全部 $\\le 3$ 或全部 $\\ge 5$），逐类相乘再求和得 $80 + 54 + 36 + 30 + 25 = 225$。",
      "steps": [
        {
          "title": "按 $4$ 首次出现的位置分五类并计算前三类",
          "work": [
            "按 $4$ 首次出现的位置分为 $5$ 类（每步有 $3$ 种变化，唯独要排除含 $0$ 的非正序列）：",
            "① 首次 $a_{1} = 4$：后面 $4$ 步共有 $3^{4} = 81$ 种，其中仅 $(4, 3, 2, 1, 0)$ 含 $0$ 不合题意，故有 $81 - 1 = 80$ 个",
            "② 首次 $a_{2} = 4$（$a_{1} \\ne 4$）：$a_{1} \\in \\{3, 5\\}$ 有 $2$ 种；后面 $3$ 步最多降到 $4 - 3 = 1$ 全为正整数，有 $3^{3} = 27$ 种，共 $2 \\times 27 = 54$ 个",
            "③ 首次 $a_{3} = 4$（$a_{1}, a_{2} \\ne 4$）：向左倒推两步避开 $4$，若 $a_{2} = 3$ 则 $a_{1} \\in \\{2, 3\\}$（$2$ 种），若 $a_{2} = 5$ 则 $a_{1} \\in \\{5, 6\\}$（$2$ 种），左侧共 $4$ 种；右侧 $2$ 步有 $3^{2} = 9$ 种，共 $4 \\times 9 = 36$ 个"
          ],
          "why": "从首次出现的 $4$ 向左倒推时不能再碰到 $4$，且因相邻差至多为 $1$，左侧要么全程 $\\le 3$、要么全程 $\\ge 5$，不可能跨越 $4$！"
        },
        {
          "title": "计算后两类（$a_{4} = 4$ 与 $a_{5} = 4$）",
          "work": [
            "④ 首次 $a_{4} = 4$（前 $3$ 项均 $\\ne 4$）：左侧倒推 $3$ 步：",
            "· 若 $a_{3} = 3$，则 $a_{2} \\in \\{2, 3\\}$：$a_{2} = 2$ 时 $a_{1} \\in \\{1, 2, 3\\}$（$3$ 种），$a_{2} = 3$ 时 $a_{1} \\in \\{2, 3\\}$（$2$ 种），合 $5$ 种",
            "· 若 $a_{3} = 5$，对称地亦有 $5$ 种（均 $\\ge 5$），故左侧共 $10$ 种；右侧 $a_{5} \\in \\{3, 4, 5\\}$ 有 $3$ 种，共 $10 \\times 3 = 30$ 个",
            "⑤ 首次 $a_{5} = 4$（前 $4$ 项均 $\\ne 4$）：左侧倒推 $4$ 步：",
            "· 若 $a_{4} = 5$（全程 $\\ge 5$，无下界限制）：倒推步数 $(a_{3}, a_{2}, a_{1})$ 计数：$a_{3} = 5$ 时后两步同④有 $5$ 种；$a_{3} = 6$ 时 $a_{2} = 5$ 有 $2$ 种、$a_{2} = 6$ 有 $3$ 种、$a_{2} = 7$ 有 $3$ 种共 $8$ 种，合计 $5 + 8 = 13$ 种",
            "· 若 $a_{4} = 3$（全程在 $\\{1, 2, 3\\}$）：与上方对称，但须扣除触及 $0$ 的唯一序列 $(0, 1, 2, 3, 4)$，合计 $13 - 1 = 12$ 种；故第⑤类共 $13 + 12 = 25$ 个"
          ],
          "why": "对称性帮我们省了一半分类，只需紧盯 $a_{k} \\ge 1$ 扣除唯独一条触底到 $0$ 的路径 $(0, 1, 2, 3, 4)$。"
        },
        {
          "title": "五类互斥结果相加得总数",
          "work": [
            "总计：$80 + 54 + 36 + 30 + 25 = 225$",
            "因此满足条件的正整数数列共有 $225$ 个"
          ],
          "why": "亦可用差分轨道法验算：相邻差 $(d_{1}, d_{2}, d_{3}, d_{4}) \\in \\{-1, 0, 1\\}^{4}$ 共 $81$ 种形状，跨度 $s = \\max - \\min$ 对应分布 $(s=0:1,\\ s=1:30,\\ s=2:36,\\ s=3:12,\\ s=4:2)$；每种形状上下平移使 $4$ 落入其中共有 $s + 1$ 种移法，总计 $1\\times 1 + 2\\times 30 + 3\\times 36 + 4\\times 12 + 5\\times 2 = 227$ 种整数数列，再扣除含 $0$ 的 $(4,3,2,1,0)$ 与 $(0,1,2,3,4)$ 这 $2$ 个，恰好得 $225$ 个！"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "正整数数列共有 $225$ 个"
      ],
      "pitfalls": [
        "把“存在一项为 $4$”误当成“固定某一项（如 $a_{3} = 4$）”或“最小项为 $4$”，直接算出 $3^{4} = 81$，严重漏算。",
        "忘记正整数要求 $a_{k} \\ge 1$，未扣除 $(4, 3, 2, 1, 0)$ 和 $(0, 1, 2, 3, 4)$ 这两条触及 $0$ 的数列而多算 $2$ 个（误得 $227$）。"
      ],
      "summary": "统计“至少出现一次某值”的约束数列，必须按该值**首次出现的位置**互斥分类，同时仔细核查正整数下界。"
    },
    "29": {
      "answer": "$2kd\\cot\\theta = l$（$k = 1, 2, 3, \\cdots$）；$(2k - 1)d\\cot\\theta = l$（$k = 1, 2, 3, \\cdots$）",
      "knowledge": [
        {
          "name": "平行平面镜多次反射的几何周期性",
          "content": "两平行镜面法线平行，光线每在两镜面间来回穿越一次，与镜面的夹角始终保持为 $\\theta$（反射定律），且每穿越一次两镜间距 $d$，沿镜面方向前进的距离恒为 $\\Delta y = d\\cot\\theta$。第奇数次到达对面镜面 $CD$，第偶数次回到同侧镜面 $AB$。"
        }
      ],
      "keys": [
        {
          "q": "$AB$、$CD$ 为两个长度均为 $l$ 的平面镜，二者平行正对，间距为 $d$",
          "m": "光线每横穿两镜间距 $d$ 一次，沿镜面向下推进固定步长 $\\Delta y = d\\cot\\theta$。",
          "at": [
            [
              1,
              "$\\Delta y = d\\cot\\theta$"
            ]
          ]
        },
        {
          "q": "若使光线能够照到 $B$ 点",
          "m": "$B$ 与 $A$ 在同一侧镜面 $AB$ 上，光线必须横穿偶数次（$2k$ 次，$k = 1, 2, 3, \\cdots$）才能落回 $AB$ 镜面。",
          "at": [
            [
              2,
              "$2kd\\cot\\theta = l$（$k = 1, 2, 3, \\cdots$）"
            ]
          ]
        },
        {
          "q": "若使光线能够照到 $D$ 点",
          "m": "$D$ 在对面镜面 $CD$ 上，光线必须横穿奇数次（$2k - 1$ 次，$k = 1, 2, 3, \\cdots$）才能落在 $CD$ 镜面。",
          "at": [
            [
              2,
              "$(2k - 1)d\\cot\\theta = l$（$k = 1, 2, 3, \\cdots$）"
            ]
          ]
        }
      ],
      "idea": "利用光的反射定律推出光线每次与镜面夹角恒为 $\\theta$，故每穿越两镜面间隙一次，沿镜面方向前进 $\\Delta y = d\\cot\\theta$；照到同侧 $B$ 点需穿越偶数次 $2k$，照到对侧 $D$ 点需穿越奇数次 $2k - 1$。",
      "steps": [
        {
          "title": "求单次横穿两镜面沿镜面推进的距离",
          "work": [
            "光线从 $A$ 点以与镜面 $AB$ 成 $\\theta$ 角射向 $CD$，在两平行镜面间反复反射时，由反射定律可知每段光线与镜面的夹角始终保持为 $\\theta$",
            "光线每从一侧镜面射向另一侧镜面（水平跨过间距 $d$），沿镜面竖直向下前进的距离均为 $\\Delta y = d\\cot\\theta$"
          ],
          "why": "也可把光线不断在镜像空间中拉直成一条直线，穿越 $n$ 个宽度为 $d$ 的通道恰好在水平走 $nd$ 时竖直走 $l$。"
        },
        {
          "title": "按奇偶穿越次数分别写出照到 $B$ 点与 $D$ 点的条件",
          "work": [
            "① 照到 $B$ 点：$B$ 在同侧镜面 $AB$ 上，光线须横穿偶数次 $n = 2k$（$k = 1, 2, 3, \\cdots$，经历 $2k - 1$ 次反射），总推进距离等于镜长 $l$，即 $2kd\\cot\\theta = l$（$k = 1, 2, 3, \\cdots$）",
            "② 照到 $D$ 点：$D$ 在对侧镜面 $CD$ 上，光线须横穿奇数次 $n = 2k - 1$（$k = 1, 2, 3, \\cdots$，经历 $2k - 2$ 次反射），总推进距离等于镜长 $l$，即 $(2k - 1)d\\cot\\theta = l$（$k = 1, 2, 3, \\cdots$）",
            "综上，照到 $B$ 点与 $D$ 点分别满足上述偶次、奇次关系式"
          ],
          "why": "题目要求“经两镜面反复反射”，排除了 $k = 0$（沿镜面直擦而过），且 $k = 1$ 对 $D$ 点即直射到达 $D$，若按习惯写正整数 $k = 1, 2, 3, \\cdots$ 覆盖全部可能。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "分别满足上述偶次、奇次关系式"
      ],
      "pitfalls": [
        "把角 $\\theta$ 误看成入射角（与法线的夹角），从而把 $\\cot\\theta$ 错写成 $\\tan\\theta$！注意图中 $\\theta$ 是光线与镜面 $AB$ 的夹角。",
        "漏写整数参数范围 $k = 1, 2, 3, \\cdots$，或把同侧（偶次）与对侧（奇次）弄反。"
      ],
      "summary": "平行镜反射问题直接用“镜面展开拉直线”思想：横穿 $n$ 次满足 $nd\\cot\\theta = l$，同侧取偶 $n = 2k$，对侧取奇 $n = 2k - 1$。"
    },
    "30": {
      "answer": "$\\left(p_{0} + \\dfrac{7}{3}\\rho Rg\\right)\\pi R^{2}$",
      "knowledge": [
        {
          "name": "补底面浮力法求水对曲面压力（阿基米德原理本质）",
          "content": "水对浸没物体的浮力本质是**水对物体下表面向上的压力与上表面向下的压力之差**：$F_{\\text{浮}} = F_{\\text{下}} - F_{\\text{上}}$。当半球体紧扣容器底面无水渗入时，水只对上曲面施加向下的压力 $F_{\\text{上}}$；我们可假想补上底面水压力 $F_{\\text{下}} = (p_{0} + \\rho gh)\\pi R^{2}$，立刻得到 $F_{\\text{上}} = F_{\\text{下}} - F_{\\text{浮}}$，完美避开曲面积分！"
        },
        {
          "name": "切勿遗漏大气压强 $p_{0}$ 的传递",
          "content": "根据帕斯卡原理，水面上的大气压强 $p_{0}$ 会无损传递到水底和半球体曲面，而半球体底面紧扣容器底且无空气/水进入，底面不受向上的大气压力，因此大气压会对半球体产生额外的向下压力 $p_{0}\\pi R^{2}$！"
        }
      ],
      "keys": [
        {
          "q": "水无法进入到半球体与容器底面的接触面上",
          "m": "说明半球体不受水向上的托力（无传统浮力），必须用“假设底面有水时满足 $F_{\\text{下}} - F_{\\text{上}} = F_{\\text{浮}}$”反求水对球面总向下的压力 $F_{\\text{上}}$。",
          "at": [
            [
              1,
              "$F_{\\text{下}} - F_{\\text{上}} = F_{\\text{浮}}$"
            ]
          ]
        },
        {
          "q": "水深度为 $h = 2R$，已知水的密度为 $\\rho$，半球体的密度为 $\\dfrac{3}{2}\\rho$，大气压强为 $p_{0}$",
          "m": "半球体积 $V = \\dfrac{2}{3}\\pi R^{3}$，既用于算等效浮力 $F_{\\text{浮}} = \\rho g V$，也用于算半球自重 $mg = \\dfrac{3}{2}\\rho g V$；同时别漏 $p_{0}$！",
          "at": [
            [
              1,
              "$F_{\\text{上}} = (p_{0} + 2\\rho Rg)\\pi R^{2} - \\dfrac{2}{3}\\rho\\pi R^{3}g = \\left(p_{0} + \\dfrac{4}{3}\\rho Rg\\right)\\pi R^{2}$"
            ],
            [
              2,
              "$mg = \\dfrac{3}{2}\\rho \\cdot \\dfrac{2}{3}\\pi R^{3}g = \\rho\\pi R^{3}g$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "容器底面对半球体的支持力大小",
          "m": "静止平衡时支持力 $N = F_{\\text{上}} + mg$。"
        }
      ],
      "idea": "用“补底面浮力法”免积分求水对半球曲面向下的总压力 $F_{\\text{上}} = (p_{0} + \\rho g \\cdot 2R)\\pi R^{2} - \\dfrac{2}{3}\\rho g\\pi R^{3}$，再加上半球体自身重力 $mg = \\rho\\pi R^{3}g$，即为容器底面的支持力。",
      "steps": [
        {
          "title": "用“补底面压力差法”求水对半球面向下的总压力 $F_{\\text{上}}$",
          "work": [
            "假想有极薄一层水渗入半球底面，则水对半球体底面向上的压力为 $F_{\\text{下}} = (p_{0} + \\rho gh)\\pi R^{2} = (p_{0} + 2\\rho Rg)\\pi R^{2}$",
            "由浮力的本质（水对浸没物体上下表面压力差）：$F_{\\text{下}} - F_{\\text{上}} = F_{\\text{浮}}$",
            "其中半球体积 $V = \\dfrac{1}{2} \\cdot \\dfrac{4}{3}\\pi R^{3} = \\dfrac{2}{3}\\pi R^{3}$，故 $F_{\\text{浮}} = \\rho g V = \\dfrac{2}{3}\\rho\\pi R^{3}g$",
            "解得水（含大气压传递）对半球曲面向下的压力：$F_{\\text{上}} = (p_{0} + 2\\rho Rg)\\pi R^{2} - \\dfrac{2}{3}\\rho\\pi R^{3}g = \\left(p_{0} + \\dfrac{4}{3}\\rho Rg\\right)\\pi R^{2}$"
          ],
          "why": "补底面法是初中竞赛与高中强基最优雅的物理技巧——把复杂的球面压强积分转化成一个减法！"
        },
        {
          "title": "叠加半球重力求容器底面的支持力 $N$",
          "work": [
            "半球体自身重力：$mg = \\dfrac{3}{2}\\rho \\cdot \\dfrac{2}{3}\\pi R^{3}g = \\rho\\pi R^{3}g$",
            "对静止的半球体列竖直方向受力平衡：$N = F_{\\text{上}} + mg$",
            "代入化简得：$N = \\left(p_{0} + \\dfrac{4}{3}\\rho Rg\\right)\\pi R^{2} + \\rho\\pi R^{3}g = \\left(p_{0} + \\dfrac{7}{3}\\rho Rg\\right)\\pi R^{2}$"
          ],
          "why": "容器底面托住两股向下的力：上方水（连同大气）压在曲面上的力 $F_{\\text{上}}$，以及半球体本身的重力 $mg$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$N = \\left(p_{0} + \\dfrac{4}{3}\\rho Rg\\right)\\pi R^{2} + \\rho\\pi R^{3}g = \\left(p_{0} + \\dfrac{7}{3}\\rho Rg\\right)\\pi R^{2}$"
      ],
      "pitfalls": [
        "遗漏大气压强 $p_{0}$ 的贡献（错答 $\\dfrac{7}{3}\\rho\\pi R^{3}g$）；因为底面紧扣无水无气，上方大气压未被抵消。",
        "错误地给紧扣底面的半球体套用“受向上浮力”，算出 $N = mg - F_{\\text{浮}}$，完全违背了“无水渗入底面”的题设。"
      ],
      "summary": "物体紧扣水底求液体对曲面的向下压力，记住黄金公式 $F_{\\text{上}} = (p_{0} + \\rho gh)S_{\\text{底}} - \\rho g V_{\\text{排}}$，再加自重即得支持力。"
    },
    "31": {
      "answer": "$50$",
      "knowledge": [
        {
          "name": "混联电路的电压分配与额定电流",
          "content": "灯泡正常发光意味着其两端实际电压等于额定电压、通过电流等于额定电流 $I = \\dfrac{P_{\\text{额}}}{U_{\\text{额}}}$。本题中 $\\text{L}_{1}$ 串联在干路上，与“$\\text{L}_{2}$、$\\text{L}_{3}$、$R$ 三者并联部分”共同分担电源电压 $U = 150\\text{ V}$。"
        }
      ],
      "keys": [
        {
          "q": "电压为 $U = 150\\text{ V}$，灯泡 $\\text{L}_{1}$ 的规格为“$100\\text{ V}$，$200\\text{ W}$”",
          "m": "$\\text{L}_{1}$ 正常发光时两端分压 $100\\text{ V}$，干路电流 $I_{1} = \\dfrac{200}{100} = 2\\text{ A}$；剩余 $50\\text{ V}$ 刚好是 $\\text{L}_{2}, \\text{L}_{3}$ 的额定电压！",
          "at": [
            [
              1,
              "$U_{\\text{并}} = 150 - 100 = 50\\text{ V}$"
            ],
            [
              1,
              "$I_{1} = \\dfrac{P_{1}}{U_{1}} = \\dfrac{200\\text{ W}}{100\\text{ V}} = 2\\text{ A}$"
            ]
          ]
        },
        {
          "q": "灯泡 $\\text{L}_{2}$ 的规格为“$50\\text{ V}$，$17\\text{ W}$”，灯泡 $\\text{L}_{3}$ 的规格为“$50\\text{ V}$，$33\\text{ W}$”",
          "m": "并联部分三支路电流之和等于干路电流 $I_{1}$，算出 $\\text{L}_{2}, \\text{L}_{3}$ 电流之和即可立得 $I_{R}$。",
          "at": [
            [
              2,
              "$I_{R} = I_{1} - I_{2} - I_{3} = 2 - 0.34 - 0.66 = 1\\text{ A}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "应调节变阻器 $R =$",
          "m": "由欧姆定律 $R = \\dfrac{U_{\\text{并}}}{I_{R}}$ 求出阻值。"
        }
      ],
      "idea": "三灯正常发光时，$\\text{L}_{1}$ 分压 $100\\text{ V}$、干路电流 $2\\text{ A}$，并联部分电压恰为 $50\\text{ V}$；由并联分流算出 $\\text{L}_{2}$ 与 $\\text{L}_{3}$ 电流之和为 $1\\text{ A}$，故变阻器 $R$ 分流 $1\\text{ A}$，阻值 $R = \\dfrac{50\\text{ V}}{1\\text{ A}} = 50\\ \\Omega$。",
      "steps": [
        {
          "title": "确定并联部分电压与干路总电流",
          "work": [
            "由电路图知：$\\text{L}_{2}$、$\\text{L}_{3}$ 与变阻器 $R$ 并联后，再与 $\\text{L}_{1}$ 串联接在 $U = 150\\text{ V}$ 电源两端",
            "三灯均正常发光时，$\\text{L}_{1}$ 两端电压 $U_{1} = 100\\text{ V}$，则并联部分电压 $U_{\\text{并}} = 150 - 100 = 50\\text{ V}$（恰好等于 $\\text{L}_{2}, \\text{L}_{3}$ 的额定电压）",
            "干路电流等于 $\\text{L}_{1}$ 的额定电流：$I_{1} = \\dfrac{P_{1}}{U_{1}} = \\dfrac{200\\text{ W}}{100\\text{ V}} = 2\\text{ A}$"
          ],
          "why": "串联电压相加、电流相等，先锁定干路电流 $I_{1}$ 和并联电压 $U_{\\text{并}}$。"
        },
        {
          "title": "用并联电流规律求出变阻器阻值 $R$",
          "work": [
            "$\\text{L}_{2}$ 与 $\\text{L}_{3}$ 正常发光时的电流分别为 $I_{2} = \\dfrac{17\\text{ W}}{50\\text{ V}} = 0.34\\text{ A}$，$I_{3} = \\dfrac{33\\text{ W}}{50\\text{ V}} = 0.66\\text{ A}$",
            "由并联电路干路电流等于各支路电流之和：$I_{R} = I_{1} - I_{2} - I_{3} = 2 - 0.34 - 0.66 = 1\\text{ A}$",
            "故应调节变阻器 $R = \\dfrac{U_{\\text{并}}}{I_{R}} = \\dfrac{50\\text{ V}}{1\\text{ A}} = 50\\ \\Omega$"
          ],
          "why": "也可以用功率法秒算：串联电路电流相同、$U_{1} = 2U_{\\text{并}}$，故 $P_{1} = 2(P_{2} + P_{3} + P_{R}) \\implies 200 = 2(17 + 33 + P_{R}) \\implies P_{R} = 50\\text{ W}$，得 $R = \\dfrac{50^{2}}{50} = 50\\ \\Omega$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$R = \\dfrac{U_{\\text{并}}}{I_{R}} = \\dfrac{50\\text{ V}}{1\\text{ A}} = 50\\ \\Omega$"
      ],
      "pitfalls": [
        "错把 $R$ 当作与电源直接并联，用 $150\\text{ V}$ 除以 $I_{R}$ 误算成 $150\\ \\Omega$。",
        "把 $17 + 33 = 50\\text{ W}$ 当成总功率忘了还有 $\\text{L}_{1}$ 电压是并联部分的 $2$ 倍。"
      ],
      "summary": "串并联额定发光计算：用“串压并流”或“串联功率比等于电压比”两套方法互验，稳拿满分。"
    },
    "32": {
      "answer": "超重；$3 : 1$；$4mg$",
      "knowledge": [
        {
          "name": "超重与失重的本质判据",
          "content": "判断超重还是失重只看**加速度的方向**，与速度方向无关！加速度向上（加速上升或**减速下降**）为**超重**；加速度向下（加速下降或减速上升）为**失重**。"
        },
        {
          "name": "对称匀变直线的平均速度妙用",
          "content": "从静止匀加速到最大速度 $v_{b}$ 再匀减速到 $0$，两段过程的**平均速度完全相等**（均为 $\\dfrac{v_{b}}{2}$）！因此两段运动时间之比直接等于位移之比：$t_{1} : t_{2} = s_{1} : s_{2}$；加速度大小之比直接等于位移的反比：$a_{1} : a_{2} = s_{2} : s_{1}$！"
        }
      ],
      "keys": [
        {
          "q": "从 $b$ 位置开始受到恒定制动力竖直下落，下落到 $c$ 位置停下",
          "m": "向下做匀减速运动，加速度方向**竖直向上**，因此处于超重状态，且制动力大于重力。",
          "at": [
            [
              1,
              "加速度方向竖直向上，处于超重状态"
            ]
          ]
        },
        {
          "q": "$a$、$b$ 的高度差为 $3h$，$b$、$c$ 的高度差为 $h$",
          "m": "两段平均速度均为 $\\dfrac{v_{b}}{2}$，故时间比等于位移比 $3 : 1$，加速度大小比等于位移反比 $1 : 3$。",
          "at": [
            [
              2,
              "$t_{1} : t_{2} = 3 : 1$"
            ],
            [
              3,
              "$a_{2} = \\dfrac{t_{1}}{t_{2}} g = 3g$"
            ]
          ]
        }
      ],
      "idea": "从 $b$ 到 $c$ 向下减速、加速度向上，故处于超重；两段匀变速过程平均速度均为 $\\dfrac{v_{b}}{2}$，直接得出时间比 $t_{1} : t_{2} = 3h : h = 3 : 1$，加速度大小比 $a_{1} : a_{2} = 1 : 3$，即 $a_{2} = 3g$，最后由牛顿第二定律 $F - mg = ma_{2}$ 求得制动力 $F = 4mg$。",
      "steps": [
        {
          "title": "判断 $b$ 到 $c$ 的超重/失重状态",
          "work": [
            "从 $b$ 到 $c$，乘坐台向下做匀减速直线运动，加速度方向竖直向上，处于超重状态"
          ],
          "why": "只要加速度向上就是超重，切勿被“向下运动”误导。"
        },
        {
          "title": "用平均速度法求两段运动时间之比",
          "work": [
            "设经过 $b$ 点时的速度为 $v_{b}$，从 $a$ 到 $b$（$0 \\to v_{b}$）与从 $b$ 到 $c$（$v_{b} \\to 0$）的平均速度均为 $\\bar{v} = \\dfrac{v_{b}}{2}$",
            "由 $s = \\bar{v} t$ 得 $3h = \\dfrac{v_{b}}{2} t_{1}$，$h = \\dfrac{v_{b}}{2} t_{2}$，两式相除得 $t_{1} : t_{2} = 3 : 1$"
          ],
          "why": "平均速度法不需要算出具体 $v_{b} = \\sqrt{6gh}$，一步直接得出时间比。"
        },
        {
          "title": "由加速度关系和牛顿第二定律求制动力",
          "work": [
            "两段速度变化量大小均为 $v_{b}$，由 $v_{b} = a_{1}t_{1} = a_{2}t_{2}$ 及 $a_{1} = g$，得 $a_{2} = \\dfrac{t_{1}}{t_{2}} g = 3g$（方向竖直向上）",
            "对 $b \\to c$ 过程列牛顿第二定律（取向上为正）：$F_{\\text{制}} - mg = ma_{2} = 3mg$",
            "解得制动力大小 $F_{\\text{制}} = 4mg$"
          ],
          "why": "也可用全程动能定理验证：$mg(3h + h) - F_{\\text{制}} h = 0 \\implies F_{\\text{制}} = 4mg$，更加简洁！"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "解得制动力大小 $F_{\\text{制}} = 4mg$"
      ],
      "pitfalls": [
        "看到“下落”就习惯性填“失重”，忘记减速下落时加速度向上是超重！",
        "算制动力时把合力 $ma_{2} = 3mg$ 直接当成制动力，漏加了平衡重力所需的 $mg$（正确答案是 $4mg$ 而非 $3mg$）。"
      ],
      "summary": "“零—最大速—零”两段匀变速：时间比等于位移比、加速度比等于位移反比；求恒定制动力还能用全程动能定理 $mgH = F_{\\text{制}}h$ 一秒核验。"
    },
    "33": {
      "answer": "（1）第 $8$ 周期第ⅡA 族；固；（2）$>$；$>$；（3）$\\text{C}_{18}$；是；环张力大（或分子能量高）；（4）$2.5\\text{ mol}$；$4$ 个 $C_{3}$，$3$ 个 $C_{2}$；$1$ 个 $C_{3}$",
      "knowledge": [
        {
          "name": "元素周期表稀有气体定位法",
          "content": "熟记各周期末尾 $0$ 族元素的原子序数：$2(\\text{He}), 10(\\text{Ne}), 18(\\text{Ar}), 36(\\text{Kr}), 54(\\text{Xe}), 86(\\text{Rn}), 118(\\text{Og})$。第 $7$ 周期以 $118$ 号结束，因此 $119$ 号位于第 $8$ 周期第ⅠA 族，$120$ 号位于第 $8$ 周期第ⅡA 族（碱土金属）。"
        },
        {
          "name": "第一电离能的ⅡA/ⅢA、ⅤA/ⅥA 反常规律",
          "content": "同周期从左到右第一电离能总体增大，但第ⅡA 族（$ns^{2}$ 全充满）大于第ⅢA 族（$ns^{2}np^{1}$），第ⅤA 族（$ns^{2}np^{3}$ 半充满）大于第ⅥA 族（$ns^{2}np^{4}$），故 $\\text{Mg} > \\text{Al}$、$\\text{N} > \\text{O}$。"
        },
        {
          "name": "甲烷取代反应的定量规律与正四面体对称轴",
          "content": "①烷烃取代核心规律：**每取代一摩尔氢原子，必然消耗一摩尔氯气**（即取代 $1\\text{ mol}\\ \\text{H}$ 消耗 $1\\text{ mol}\\ \\text{Cl}_{2}$，$1$ 个 $\\text{Cl}$ 进有机物，$1$ 个 $\\text{Cl}$ 与换下的 $\\text{H}$ 结合成 $\\text{HCl}$）。②正四面体 $\\text{CH}_{4}$ 共有 $4$ 条 $C_{3}$ 轴（过中心 $\\text{C}$ 与每个顶点 $\\text{H}$ 的连线，旋转 $120^{\\circ}$ 复原）和 $3$ 条 $C_{2}$ 轴（过中心 $\\text{C}$ 与两条对棱中点的连线，旋转 $180^{\\circ}$ 复原）。"
        }
      ],
      "keys": [
        {
          "q": "$120$ 号元素在周期表中的位置",
          "m": "第 $7$ 周期末尾为 $118$ 号，故 $120 = 118 + 2$ 落入第 $8$ 周期第 $2$ 列（第ⅡA 族），属碱土金属，常温为固态。",
          "at": [
            [
              1,
              "第 $8$ 周期第ⅡA 族"
            ]
          ]
        },
        {
          "q": "比较下列元素第一电离能大小：$\\text{Mg}$________$\\text{Al}$；$\\text{N}$________$\\text{O}$",
          "m": "分别对应 $3s^{2}$ 全充满与 $2p^{3}$ 半充满的稳定电子排布反常，均为“$>$”。",
          "at": [
            [
              2,
              "$\\text{Mg} > \\text{Al}$；$\\text{N} > \\text{O}$"
            ]
          ]
        },
        {
          "src": "题图",
          "q": "全碳环形分子由 $9$ 个碳碳三键与 $9$ 个碳碳单键交替连成正十八边形",
          "m": "数拐点数为 $18$，故化学式为 $\\text{C}_{18}$；纯碳单质故是同素异形体；$sp$ 杂化理想键角 $180^{\\circ}$ 被强行弯曲成环导致环张力大、分子能量高。",
          "at": [
            [
              3,
              "化学式为 $\\text{C}_{18}$"
            ]
          ]
        },
        {
          "q": "使 $1\\text{ mol}\\ \\text{CH}_{4}$ 与 $\\text{Cl}_{2}$ 反应，得到等物质的量的 $4$ 种取代产物",
          "m": "由碳原子守恒，四种氯代物各 $0.25\\text{ mol}$，被取代的 $\\text{H}$ 总量即消耗的 $\\text{Cl}_{2}$ 总量。",
          "at": [
            [
              4,
              "$n(\\text{Cl}_{2}) = 0.25 \\times (1 + 2 + 3 + 4) = 2.5\\text{ mol}$"
            ]
          ]
        }
      ],
      "idea": "分四小问逐个击破：（1）借 $118$ 号定位第 $8$ 周期第ⅡA 族碱土金属（固态）；（2）用全充满与半充满结构判第一电离能反常；（3）数环碳拐点得 $\\text{C}_{18}$ 并从 $sp$ 杂化弯曲角张力解释不稳定性；（4）用“取代 $1\\text{ H}$ 耗 $1\\ \\text{Cl}_{2}$”算氯气量，再结合正四面体几何对称性数出 $C_{3}$ 与 $C_{2}$ 旋转轴。",
      "steps": [
        {
          "title": "第（1）问：$120$ 号元素定位与常温状态",
          "work": [
            "第 $7$ 周期最后一种元素是 $118$ 号稀有气体 $\\text{Og}$，因此 $119$ 号为第 $8$ 周期第ⅠA 族，$120$ 号位于第 $8$ 周期第ⅡA 族",
            "第ⅡA 族元素均为碱土金属（如 $\\text{Ca}, \\text{Sr}, \\text{Ba}, \\text{Ra}$），在常温常压下最可能呈现固态（填“固”）"
          ],
          "why": "按现行元素周期表结构，每开启一个新周期，最先填充的 $2$ 个元素必为第ⅠA 族碱金属和第ⅡA 族碱土金属。"
        },
        {
          "title": "第（2）问：第一电离能反常比较",
          "work": [
            "$\\text{Mg}$ 的价电子排布为 $3s^{2}$（$s$ 轨道全充满，能量低、较稳定），$\\text{Al}$ 为 $3s^{2}3p^{1}$（易失去单独的 $3p$ 电子），故 $\\text{Mg} > \\text{Al}$",
            "$\\text{N}$ 的价电子排布为 $2s^{2}2p^{3}$（$p$ 轨道半充满，较稳定），$\\text{O}$ 为 $2s^{2}2p^{4}$，故 $\\text{N} > \\text{O}$",
            "结论：$\\text{Mg} > \\text{Al}$；$\\text{N} > \\text{O}$"
          ],
          "why": "这两组恰是第三、第二周期最经典的第一电离能“反常”例子，必须记牢原理。"
        },
        {
          "title": "第（3）问：环[18]碳（$\\text{C}_{18}$）的组成与稳定性",
          "work": [
            "数题图环形骨架：共有 $9$ 条碳碳三键与 $9$ 条碳碳单键交替连接，共 $18$ 个拐点，每个拐点代表 $1$ 个碳原子，故化学式为 $\\text{C}_{18}$",
            "它是由碳元素组成的单质，与金刚石、石墨结构不同，因此是碳的同素异形体",
            "每个碳原子形成一个三键和一个单键（$sp$ 杂化，理想键角 $180^{\\circ}$ 呈直线），被迫弯折成 $18$ 元环（内角 $160^{\\circ}$）导致环张力大（或分子能量高，且含不饱和碳碳三键易发生反应），所以稳定性较低"
          ],
          "why": "数环碳原子个数时可顺时针标记每个三键共 $9$ 组，每组两端 $2$ 个碳原子，$9 \\times 2 = 18$ 绝不会数错。"
        },
        {
          "title": "第（4）问：甲烷取代耗氯量与分子旋转轴计数",
          "work": [
            "由碳守恒，$1\\text{ mol}\\ \\text{CH}_{4}$ 生成等物质的量的 $4$ 种取代产物，每种产物各为 $\\dfrac{1}{4}\\text{ mol} = 0.25\\text{ mol}$",
            "每取代 $1\\text{ mol}\\ \\text{H}$ 消耗 $1\\text{ mol}\\ \\text{Cl}_{2}$，故总耗氯量 $n(\\text{Cl}_{2}) = 0.25 \\times (1 + 2 + 3 + 4) = 2.5\\text{ mol}$",
            "正四面体 $\\text{CH}_{4}$ 分子的旋转轴：①过中心 $\\text{C}$ 与每个 $\\text{C}-\\text{H}$ 键的轴，绕轴旋转 $120^{\\circ}$ 复原，共 $4$ 个 $C_{3}$ 旋转轴；②过中心 $\\text{C}$ 与任意两组对棱（如 $\\text{H}_{1}\\text{H}_{2}$ 与 $\\text{H}_{3}\\text{H}_{4}$）中点的连线，旋转 $180^{\\circ}$ 复原，共 $3$ 个 $C_{2}$ 旋转轴",
            "一氯甲烷 $\\text{CH}_{3}\\text{Cl}$ 中 $1$ 个 $\\text{H}$ 被 $\\text{Cl}$ 取代，破坏了其余 $3$ 条 $C_{3}$ 轴和全部 $3$ 条 $C_{2}$ 轴，仅保留沿 $\\text{C}-\\text{Cl}$ 键的 $1$ 个 $C_{3}$ 旋转轴"
          ],
          "why": "想象把正四面体嵌入正方体的四个互不相邻顶点：正方体 $4$ 条体对角线就是 $4$ 条 $C_{3}$ 轴，正方体 $3$ 条对面中心连线就是 $3$ 条 $C_{2}$ 轴，立体感瞬间清晰！"
        }
      ],
      "crux": 4,
      "pitfalls": [
        "算消耗 $\\text{Cl}_{2}$ 时只算进入有机物的 $\\text{Cl}$ 原子数而除以 $2$（误算成 $1.25\\text{ mol}$），忘记另一半 $\\text{Cl}$ 原子生成了等量的 $\\text{HCl}$！",
        "数甲烷的 $C_{2}$ 轴时容易漏掉或数成 $6$ 条——每条 $C_{2}$ 轴同时穿过**一对**对棱的中点，$6$ 条棱分成 $3$ 对，故只有 $3$ 条 $C_{2}$ 轴。"
      ],
      "summary": "物质结构综合题牢记：周期表背稀有气体数、电离能看全满半满、取代 $1\\text{ H}$ 耗 $1\\ \\text{Cl}_{2}$、正四面体嵌正方体秒数 $4C_{3} + 3C_{2}$。"
    },
    "34": {
      "answer": "硫酸；$\\text{MnO}_{2} + \\text{Na}_{2}\\text{C}_{2}\\text{O}_{4} + 2\\text{H}_{2}\\text{SO}_{4} === \\text{MnSO}_{4} + 2\\text{CO}_{2}\\uparrow + 2\\text{H}_{2}\\text{O} + \\text{Na}_{2}\\text{SO}_{4}$；$2\\text{MnO}_{4}^{-} + 5\\text{C}_{2}\\text{O}_{4}^{2-} + 16\\text{H}^{+} === 2\\text{Mn}^{2+} + 10\\text{CO}_{2}\\uparrow + 8\\text{H}_{2}\\text{O}$；$26.1\\%$（或 $26.10\\%$）",
      "knowledge": [
        {
          "name": "高锰酸钾滴定中酸化试剂的选择",
          "content": "酸化 $\\text{KMnO}_{4}$ 体系只能用**稀硫酸**：①不能用盐酸，因为 $\\text{Cl}^{-}$ 具还原性，会被 $\\text{KMnO}_{4}$ 氧化为 $\\text{Cl}_{2}$ 而多消耗标准液；②不能用硝酸，因为 $\\text{HNO}_{3}$ 具强氧化性，会氧化还原剂 $\\text{C}_{2}\\text{O}_{4}^{2-}$ 造成严重误差。"
        },
        {
          "name": "返滴定法（差量定量关系）",
          "content": "$\\text{MnO}_{2}$ 是难溶固体，直接滴定反应太慢；因此先加已知过量的 $\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}$ 使其完全还原溶解，再用标准 $\\text{KMnO}_{4}$ 溶液返滴剩余的 $\\text{C}_{2}\\text{O}_{4}^{2-}$。核心等式：$n_{\\text{总}}(\\text{C}_{2}\\text{O}_{4}^{2-}) = n_{\\text{与 MnO}_{2}\\text{ 反应}} + n_{\\text{过量（被 KMnO}_{4}\\text{ 滴定）}}$。"
        }
      ],
      "keys": [
        {
          "q": "称取试样 $1.0000\\text{ g}$，在酸性介质中加入过量的 $\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}$（$0.6030\\text{ g}$）",
          "m": "由相对原子质量算出 $M(\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}) = 134\\text{ g/mol}$，加入的总草酸钠物质的量为 $\\dfrac{0.6030}{134} = 4.500 \\times 10^{-3}\\text{ mol}$。",
          "at": [
            [
              3,
              "$n_{\\text{总}}(\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}) = \\dfrac{0.6030\\text{ g}}{134\\text{ g/mol}} = 4.500 \\times 10^{-3}\\text{ mol}$"
            ]
          ]
        },
        {
          "q": "用 $0.03000\\text{ mol/L}$ $\\text{KMnO}_{4}$ 标准溶液滴定，$\\text{KMnO}_{4}$ 被还原到 $\\text{Mn}^{2+}$，消耗 $\\text{KMnO}_{4}$ 溶液 $20.00\\text{ mL}$",
          "m": "算出 $n(\\text{KMnO}_{4}) = 6.000 \\times 10^{-4}\\text{ mol}$，按离子方程式 $2 : 5$ 换算出过量草酸钠为 $1.500 \\times 10^{-3}\\text{ mol}$。",
          "at": [
            [
              3,
              "$n_{\\text{过量}}(\\text{C}_{2}\\text{O}_{4}^{2-}) = \\dfrac{5}{2} \\times 6.000 \\times 10^{-4} = 1.500 \\times 10^{-3}\\text{ mol}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算试样中 $\\text{MnO}_{2}$ 的含量",
          "m": "两量相减即得与 $\\text{MnO}_{2}$ 反应的草酸钠（$1:1$），乘 $M(\\text{MnO}_{2}) = 87\\text{ g/mol}$ 除以试样质量。"
        }
      ],
      "idea": "先排除具还原性的盐酸和具强氧化性的硝酸，锁定酸化试剂为硫酸；再按得失电子守恒分别配平 $\\text{MnO}_{2}$ 化学方程式和 $\\text{KMnO}_{4}$ 离子方程式；最后通过总草酸钠量减去返滴定测出的过量草酸钠量，求得 $\\text{MnO}_{2}$ 质量分数。",
      "steps": [
        {
          "title": "确定酸化试剂",
          "work": [
            "盐酸中的 $\\text{Cl}^{-}$ 会被 $\\text{KMnO}_{4}$ 氧化，硝酸本身具强氧化性会氧化 $\\text{C}_{2}\\text{O}_{4}^{2-}$，二者均会干扰滴定",
            "稀硫酸既无强氧化性又无还原性，因此酸性物质应为**硫酸**"
          ],
          "why": "氧化还原滴定中介质酸不能参与体系的氧化还原反应。"
        },
        {
          "title": "配平两个氧化还原方程式",
          "work": [
            "① $\\text{MnO}_{2}$ 与 $\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}$ 在硫酸中反应：$\\text{Mn}(+4 \\to +2,\\ \\text{得 } 2e^{-})$，每个 $\\text{C}_{2}\\text{O}_{4}^{2-}$ 中 $2$ 个 $\\text{C}(+3 \\to +4,\\ \\text{共失 } 2e^{-})$，计量比 $1 : 1$：",
            "$\\text{MnO}_{2} + \\text{Na}_{2}\\text{C}_{2}\\text{O}_{4} + 2\\text{H}_{2}\\text{SO}_{4} === \\text{MnSO}_{4} + 2\\text{CO}_{2}\\uparrow + 2\\text{H}_{2}\\text{O} + \\text{Na}_{2}\\text{SO}_{4}$",
            "② $\\text{KMnO}_{4}$ 滴定过量 $\\text{C}_{2}\\text{O}_{4}^{2-}$：$\\text{Mn}(+7 \\to +2,\\ \\text{得 } 5e^{-})$，$\\text{C}_{2}\\text{O}_{4}^{2-}(\\text{失 } 2e^{-})$，最小公倍数 $10$，计量比 $2 : 5$，再用 $\\text{H}^{+}$ 与 $\\text{H}_{2}\\text{O}$ 配平电荷与氢氧原子：",
            "$2\\text{MnO}_{4}^{-} + 5\\text{C}_{2}\\text{O}_{4}^{2-} + 16\\text{H}^{+} === 2\\text{Mn}^{2+} + 10\\text{CO}_{2}\\uparrow + 8\\text{H}_{2}\\text{O}$"
          ],
          "why": "离子方程式写完后务必验算两边总电荷（左 $-2 - 10 + 16 = +4$，右 $2 \\times (+2) = +4$）与氧原子数（左右均为 $28$）。"
        },
        {
          "title": "返滴定差量法计算 $\\text{MnO}_{2}$ 含量",
          "work": [
            "$M(\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}) = 2 \\times 23 + 2 \\times 12 + 4 \\times 16 = 134\\text{ g/mol}$，$M(\\text{MnO}_{2}) = 55 + 32 = 87\\text{ g/mol}$",
            "加入 $\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}$ 的总物质的量：$n_{\\text{总}}(\\text{Na}_{2}\\text{C}_{2}\\text{O}_{4}) = \\dfrac{0.6030\\text{ g}}{134\\text{ g/mol}} = 4.500 \\times 10^{-3}\\text{ mol}$",
            "返滴定消耗 $n(\\text{KMnO}_{4}) = 0.03000\\text{ mol/L} \\times 0.02000\\text{ L} = 6.000 \\times 10^{-4}\\text{ mol}$",
            "由 $2\\text{MnO}_{4}^{-} \\sim 5\\text{C}_{2}\\text{O}_{4}^{2-}$，过量草酸根：$n_{\\text{过量}}(\\text{C}_{2}\\text{O}_{4}^{2-}) = \\dfrac{5}{2} \\times 6.000 \\times 10^{-4} = 1.500 \\times 10^{-3}\\text{ mol}$",
            "由 $\\text{MnO}_{2} \\sim \\text{C}_{2}\\text{O}_{4}^{2-}$，$n(\\text{MnO}_{2}) = 4.500 \\times 10^{-3} - 1.500 \\times 10^{-3} = 3.000 \\times 10^{-3}\\text{ mol}$",
            "$m(\\text{MnO}_{2}) = 3.000 \\times 10^{-3}\\text{ mol} \\times 87\\text{ g/mol} = 0.2610\\text{ g}$，含量 $w(\\text{MnO}_{2}) = \\dfrac{0.2610}{1.0000} \\times 100\\% = 26.1\\%$（或 $26.10\\%$）"
          ],
          "why": "也可以直接用总得失电子守恒核验：$2n(\\text{MnO}_{2}) + 5n(\\text{KMnO}_{4}) = 2n_{\\text{总}}(\\text{C}_{2}\\text{O}_{4}^{2-}) \\implies 2n(\\text{MnO}_{2}) + 0.0030 = 0.0090 \\implies n(\\text{MnO}_{2}) = 0.0030\\text{ mol}$，简洁又防错！"
        }
      ],
      "crux": 3,
      "pitfalls": [
        "书写第一个化学方程式时漏写副产物 $\\text{Na}_{2}\\text{SO}_{4}$ 或忘记配平 $2\\text{H}_{2}\\text{SO}_{4}$。",
        "计算 $n(\\text{KMnO}_{4})$ 时忘记把 $20.00\\text{ mL}$ 换算成 $0.02000\\text{ L}$，导致数量级差 $1000$ 倍。"
      ],
      "summary": "返滴定定量计算用“总电子守恒”（总氧化剂得电子 $=$ 总还原剂失电子）既能秒解又能交叉验算。"
    },
    "35": {
      "answer": "最大入射角为 $30^{\\circ}$；以最大入射角入射的光线经 $3$ 次反射后回到 $S$ 点；经两次反射回到 $S$ 点的光线满足 $\\sin\\theta = \\dfrac{\\sqrt{3} - 1}{2}$",
      "knowledge": [
        {
          "name": "球面镜的法线过球心 + 正弦定理",
          "content": "球面上任意一点 $P$ 的法线就是半径 $OP$ 所在直线。在 $\\triangle OSP$ 中，$OS = \\dfrac{R}{2}$，$OP = R$，入射角为 $\\alpha = \\angle OPS$，出射角 $\\beta = \\angle OSP$，由卷首提示的正弦定理立刻得 $\\dfrac{R/2}{\\sin\\alpha} = \\dfrac{R}{\\sin\\beta} \\implies \\sin\\alpha = \\dfrac{1}{2}\\sin\\beta$！"
        },
        {
          "name": "光路可逆性与二次反射对称性",
          "content": "球内反射中每次反射的入射角相等，故所有反射光弦到球心 $O$ 的距离均为 $R\\sin\\theta$。经 $2$ 次反射回到 $S$ 点时，出射弦与回到 $S$ 的弦都过点 $S$ 且到 $O$ 距离相等，必关于直线 $OS$ 对称，因而两反射点 $P_{1}, P_{2}$ 也关于 $OS$ 对称（连接弦 $P_{1}P_{2} \\perp OS$）！"
        }
      ],
      "keys": [
        {
          "q": "内表面的半径为 $R$，在其内距离球心 $O$ 点为 $\\dfrac{R}{2}$ 处有一发光点 $S$",
          "m": "在 $\\triangle OSP$ 中运用正弦定理得 $\\sin\\alpha = \\dfrac{1}{2}\\sin\\beta$，这正是统领全题全部三问的核心关系式！",
          "at": [
            [
              1,
              "$\\sin\\alpha = \\dfrac{1}{2}\\sin\\beta$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "最大入射角为多少？以最大入射角入射的光线经几次反射后回到 $S$ 点？经两次反射后回到 $S$ 点的光线其入射角 $\\theta$ 的正弦 $\\sin\\theta =$",
          "m": "第一问取 $\\sin\\beta = 1$；第二问由等边三角形轨迹数出 $3$ 次反射；第三问由对称垂直得 $2\\theta + \\varphi = 90^{\\circ}$ 并联立二倍角公式求解。"
        }
      ],
      "idea": "在 $\\triangle OSP$ 中用正弦定理建立 $\\sin\\alpha = \\dfrac{1}{2}\\sin\\beta$：取 $\\beta = 90^{\\circ}$ 得最大入射角 $30^{\\circ}$，画出反射轨迹为内接正三角形可知经 $3$ 次反射回 $S$；对两次反射回 $S$ 的光线，由对称性得中间弦垂直 $OS$，列出几何关系 $2\\theta + \\varphi = 90^{\\circ}$ 与 $\\sin\\varphi = 2\\sin\\theta$，结合卷首二倍角公式解二次方程即得 $\\sin\\theta$。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 162\" width=\"410\" height=\"162\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><defs><marker id=\"zpsci24_ana_q35_r\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.2 L 9.5 5 L 0 8.8 z\" fill=\"#e11d48\"/></marker><marker id=\"zpsci24_ana_q35_b\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.2 L 9.5 5 L 0 8.8 z\" fill=\"#2563eb\"/></marker></defs><circle cx=\"72.0\" cy=\"74.0\" r=\"54.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"18.0\" y1=\"74.0\" x2=\"126.0\" y2=\"74.0\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"72.0\" y1=\"74.0\" x2=\"88.7\" y2=\"22.6\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><line x1=\"99.0\" y1=\"74.0\" x2=\"88.7\" y2=\"22.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><circle cx=\"72.0\" cy=\"74.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"99.0\" cy=\"74.0\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"68.0\" y=\"88.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">O</text><text x=\"102.0\" y=\"88.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">S</text><text x=\"78.7\" y=\"44.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">α</text><text x=\"85.0\" y=\"68.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">β</text><text x=\"72.0\" y=\"148\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#334155\">图1 一般入射角</text><circle cx=\"204.0\" cy=\"74.0\" r=\"54.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"150.0\" y1=\"74.0\" x2=\"258.0\" y2=\"74.0\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polygon points=\"231.0,27.2 150.0,74.0 231.0,120.8\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"231.0\" y1=\"74.0\" x2=\"231.0\" y2=\"50.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><line x1=\"231.0\" y1=\"27.2\" x2=\"190.5\" y2=\"50.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><line x1=\"150.0\" y1=\"74.0\" x2=\"190.5\" y2=\"97.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><line x1=\"231.0\" y1=\"120.8\" x2=\"231.0\" y2=\"97.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><circle cx=\"204.0\" cy=\"74.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"231.0\" cy=\"74.0\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"200.0\" y=\"88.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">O</text><text x=\"236.0\" y=\"88.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">S</text><text x=\"204.0\" y=\"148\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#334155\">图2 最大入射角(3次反射)</text><circle cx=\"336.0\" cy=\"74.0\" r=\"54.0\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"282.0\" y1=\"74.0\" x2=\"390.0\" y2=\"74.0\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"336.0\" y1=\"74.0\" x2=\"316.2\" y2=\"23.7\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"336.0\" y1=\"74.0\" x2=\"316.2\" y2=\"124.3\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><polygon points=\"363.0,74.0 316.2,23.7 316.2,124.3\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"363.0\" y1=\"74.0\" x2=\"339.6\" y2=\"48.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><line x1=\"316.2\" y1=\"23.7\" x2=\"316.2\" y2=\"70.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><line x1=\"316.2\" y1=\"124.3\" x2=\"339.6\" y2=\"99.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpsci24_ana_q35_r)\"/><circle cx=\"336.0\" cy=\"74.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"363.0\" cy=\"74.0\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"332.0\" y=\"88.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">O</text><text x=\"368.0\" y=\"88.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">S</text><text x=\"326.2\" y=\"45.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#e11d48\">θ</text><text x=\"343.0\" y=\"68.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#2563eb\">φ</text><text x=\"336.0\" y=\"148\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#334155\">图3 两次反射回 S</text></svg>",
          "caption": "图 1 用正弦定理求一般入射角；图 2 最大入射角 $30^{\\circ}$ 时光路构成内接正三角形，经 $3$ 次反射回到 $S$；图 3 两次反射回 $S$ 时两反射点关于 $OS$ 对称。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "光线传播与反射路径"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "过球心 $O$ 的球面法线（半径）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "求 $S$ 发出光线的最大入射角",
          "work": [
            "如图 1，设光线从 $S$ 射向球面某点 $P$，法线为半径 $OP$，入射角 $\\alpha = \\angle OPS$，记 $\\beta = \\angle OSP$",
            "在 $\\triangle OSP$ 中由正弦定理：$\\dfrac{R/2}{\\sin\\alpha} = \\dfrac{R}{\\sin\\beta}$，整理得 $\\sin\\alpha = \\dfrac{1}{2}\\sin\\beta$",
            "因为 $\\sin\\beta \\le 1$，当 $\\beta = 90^{\\circ}$（光线垂直于 $OS$ 射出）时 $\\sin\\alpha$ 取最大值 $\\dfrac{1}{2}$，故最大入射角 $\\alpha_{\\max} = 30^{\\circ}$"
          ],
          "why": "卷首专门给出了正弦定理，就是直接为 $\\triangle OSP$ 铺路的！"
        },
        {
          "title": "求以最大入射角入射时回到 $S$ 点的反射次数",
          "work": [
            "如图 2，当 $\\alpha = 30^{\\circ}$、$\\beta = 90^{\\circ}$ 时，入射光垂直 $OS$ 射向球面 $P_{1}$ 点（此时 $\\angle SOP_{1} = 60^{\\circ}$）",
            "每次反射入射角与反射角均为 $30^{\\circ}$，故相邻反射光弦所对的圆心角为 $180^{\\circ} - 2 \\times 30^{\\circ} = 120^{\\circ}$",
            "光线依次在 $P_{1}(60^{\\circ}) \\to P_{2}(180^{\\circ}) \\to P_{3}(300^{\\circ})$ 处反射，由对称性，从 $P_{3}$ 反射后沿垂直于 $OS$ 的直线向上恰好回到 $S$ 点（构成圆内接正三角形）",
            "因此以最大入射角入射的光线经 $3$ 次反射后回到 $S$ 点"
          ],
          "why": "弦心角 $120^{\\circ} = \\dfrac{360^{\\circ}}{3}$，光路天然闭合为一个正三角形，经过 $3$ 个顶点即 $3$ 次反射。"
        },
        {
          "title": "求经两次反射回到 $S$ 点的光线入射角正弦 $\\sin\\theta$",
          "work": [
            "如图 3，经两次反射（设反射点为 $P_{1}, P_{2}$）回到 $S$ 点；因各段光弦到球心 $O$ 距离均为 $R\\sin\\theta$，由对称性与光路可逆性，$P_{1}, P_{2}$ 必关于直线 $OS$ 对称，故连线 $P_{1}P_{2} \\perp OS$",
            "在直角三角形（由 $S$、$P_{1}$ 及 $P_{1}P_{2}$ 与 $OS$ 垂足构成）中，记 $\\varphi = \\angle OSP_{1}$，因为法线 $OP_{1}$ 平分 $\\angle SP_{1}P_{2} = 2\\theta$，所以 $2\\theta + \\varphi = 90^{\\circ}$",
            "由诱导公式与二倍角公式得：$\\sin\\varphi = \\cos 2\\theta = 1 - 2\\sin^{2}\\theta$",
            "又在 $\\triangle OSP_{1}$ 中由正弦定理 $\\dfrac{R/2}{\\sin\\theta} = \\dfrac{R}{\\sin\\varphi}$，得 $\\sin\\varphi = 2\\sin\\theta$",
            "联立两式得 $2\\sin^{2}\\theta + 2\\sin\\theta - 1 = 0$，解得正根 $\\sin\\theta = \\dfrac{-2 + \\sqrt{4 + 8}}{4} = \\dfrac{\\sqrt{3} - 1}{2}$"
          ],
          "why": "卷首第③条参考公式 $\\cos 2\\theta = 1 - 2\\sin^{2}\\theta$ 正是在这一步完成临门一脚，检验 $\\sin\\theta \\approx 0.366 < 0.5$（即 $\\theta < 30^{\\circ}$），完全自洽！"
        }
      ],
      "crux": 3,
      "pitfalls": [
        "第二问误把垂直 $OS$ 射出的光线当成“射到对面再原路返回”，忽略了法线过球心 $O$ 而非 $S$，入射角是 $30^{\\circ}$ 而非 $0^{\\circ}$。",
        "第三问解二次方程 $2\\sin^{2}\\theta + 2\\sin\\theta - 1 = 0$ 时求根公式忘约分或错留负根。"
      ],
      "summary": "球面反射核心三步：半径作法线 $\\to$ 正弦定理 $\\sin\\alpha = \\dfrac{d}{R}\\sin\\beta$ $\\to$ 对称光路列角度关系配二倍角公式。"
    },
    "36": {
      "answer": "（1）铁箱加速度大小为 $40\\text{ m/s}^{2}$，铁箱后壁对木块作用力大小为 $10\\sqrt{17}\\text{ N}$；（2）铁箱的长度为 $1.125\\text{ m}$",
      "knowledge": [
        {
          "name": "竖直壁面恰好不下滑的临界受力分析",
          "content": "木块紧贴向右加速运动的铁箱后壁且恰好不下滑时：①竖直方向最大静摩擦力平衡重力 $f_{m} = \\mu_{2} F_{N} = mg$；②水平方向后壁弹力提供加速度 $F_{N} = ma$；③**“后壁对木块的作用力”是弹力与摩擦力的合力**（$F_{N}$ 与 $f_{m}$ 互相垂直），大小由勾股定理得 $F_{T} = \\sqrt{F_{N}^{2} + f_{m}^{2}}$！"
        },
        {
          "name": "板块相对滑行问题必须校验“先停判据”",
          "content": "撤去拉力后，铁箱减速比木块快（$a_{\\text{箱}} > a_{\\text{木}}$），木块相对铁箱向右滑动。套用位移差 $L = x_{\\text{木}} - x_{\\text{箱}}$ 之前，**必须先检查铁箱在给定时间内是否已经提前停下**（验证 $t_{\\text{停}} > 1\\text{ s}$）！若提前停下则铁箱位移只能算到停下为止，不能盲目代 $t = 1\\text{ s}$。"
        }
      ],
      "keys": [
        {
          "q": "质量为 $1\\text{ kg}$ 的木块恰好能静止在后壁上。木块与铁箱内壁间的动摩擦因数 $\\mu_{2}$ 为 $0.25$",
          "m": "竖直平衡 $\\mu_{2}F_{1} = mg$ 直接锁定后壁水平弹力 $F_{1} = 40\\text{ N}$ 与摩擦力 $f_{m} = 10\\text{ N}$，进而由 $F_{1} = ma$ 得加速度 $a = 40\\text{ m/s}^{2}$。",
          "at": [
            [
              1,
              "$F_{1} = ma \\implies F_{1} = 40\\text{ N}$，$a = 40\\text{ m/s}^{2}$"
            ]
          ]
        },
        {
          "q": "铁箱后壁对木块作用力的大小",
          "m": "注意问的是“作用力”而非单纯“弹力”，必须把水平弹力 $40\\text{ N}$ 和竖直静摩擦力 $10\\text{ N}$ 矢量合成！",
          "at": [
            [
              1,
              "$F_{T} = \\sqrt{f_{m}^{2} + F_{1}^{2}} = \\sqrt{10^{2} + 40^{2}} = 10\\sqrt{17}\\text{ N}$"
            ]
          ]
        },
        {
          "q": "铁箱与水平面间的动摩擦因数 $\\mu_{1}$ 为 $0.4$",
          "m": "撤去拉力后 $\\mu_{1} > \\mu_{2}$，铁箱受地面摩擦力 $f_{1} = \\mu_{1}(M + m)g = 12\\text{ N}$ 及木块向右反作用摩擦力 $2.5\\text{ N}$，减速更快。",
          "at": [
            [
              2,
              "$a_{1} = 2.5\\text{ m/s}^{2}$，$a_{2} = 4.75\\text{ m/s}^{2}$"
            ]
          ]
        },
        {
          "q": "当铁箱的速度为 $6\\text{ m/s}$ 时撤去拉力，又经 $1\\text{ s}$ 时间木块从左侧到达右侧",
          "m": "先校验铁箱停车时间 $t_{\\text{停}} = \\dfrac{6}{4.75} > 1\\text{ s}$，确认两者均未停止，再用相对位移差求出箱长 $L$。",
          "at": [
            [
              3,
              "$L = 1.125\\text{ m}$"
            ]
          ]
        }
      ],
      "idea": "第（1）问隔离木块，由竖直临界静摩擦平衡求得后壁弹力 $40\\text{ N}$ 及加速度 $40\\text{ m/s}^{2}$，再合成弹力与静摩擦力求总作用力 $10\\sqrt{17}\\text{ N}$；第（2）问分别求撤去拉力后木块与铁箱的匀减速加速度（注意木块对箱底向右的反作用摩擦力！），确认 $1\\text{ s}$ 内铁箱未停下后，由相对位移差算出箱长。",
      "steps": [
        {
          "title": "第（1）问：求铁箱加速度与后壁对木块的作用力",
          "work": [
            "设木块质量 $m = 1\\text{ kg}$，铁箱质量 $M = 2\\text{ kg}$，后壁对木块的水平弹力为 $F_{1}$，最大静摩擦力为 $f_{m}$",
            "木块恰好静止在后壁上，竖直方向平衡：$f_{m} = \\mu_{2} F_{1} = mg = 10\\text{ N}$，解得 $F_{1} = \\dfrac{mg}{\\mu_{2}} = \\dfrac{10}{0.25} = 40\\text{ N}$",
            "水平方向对木块由牛顿第二定律：$F_{1} = ma \\implies F_{1} = 40\\text{ N}$，$a = 40\\text{ m/s}^{2}$（与铁箱加速度相同）",
            "铁箱后壁对木块的作用力是弹力与静摩擦力的合力：$F_{T} = \\sqrt{f_{m}^{2} + F_{1}^{2}} = \\sqrt{10^{2} + 40^{2}} = 10\\sqrt{17}\\text{ N}$"
          ],
          "why": "题干贴心提示“结果可用根号表示”，这正是提醒你不要只答水平弹力 $40\\text{ N}$，而是要算合力 $10\\sqrt{17}\\text{ N}$！"
        },
        {
          "title": "第（2）问：求撤去拉力后木块与铁箱各自的减速度",
          "work": [
            "撤去拉力瞬间，铁箱与木块共速向右运动，初速度均为 $v = 6\\text{ m/s}$",
            "因为 $\\mu_{1} = 0.4 > \\mu_{2} = 0.25$，铁箱减速更快，木块相对铁箱向右滑动",
            "木块受箱底向左的滑动摩擦力 $f_{2} = \\mu_{2}mg = 2.5\\text{ N}$，其减速加速度大小为 $a_{1} = \\mu_{2}g = 2.5\\text{ m/s}^{2}$",
            "铁箱受地面向左的滑动摩擦力 $f_{1} = \\mu_{1}(M + m)g = 0.4 \\times 3 \\times 10 = 12\\text{ N}$，同时受木块**向右**的反作用摩擦力 $f_{2}' = 2.5\\text{ N}$",
            "故铁箱的减速加速度大小为 $a_{2} = \\dfrac{f_{1} - f_{2}'}{M} = \\dfrac{12 - 2.5}{2} = 4.75\\text{ m/s}^{2}$（即 $a_{1} = 2.5\\text{ m/s}^{2}$，$a_{2} = 4.75\\text{ m/s}^{2}$）"
          ],
          "why": "地面对铁箱的正压力是总重 $(M + m)g$，且千万别漏掉木块对铁箱施加的向右反作用摩擦力 $f_{2}'$！"
        },
        {
          "title": "校验停车时间并计算铁箱长度 $L$",
          "work": [
            "铁箱减速至停止所需时间：$t_{\\text{停}} = \\dfrac{v}{a_{2}} = \\dfrac{6}{4.75}\\text{ s} \\approx 1.26\\text{ s} > 1\\text{ s}$",
            "可见经过 $t = 1\\text{ s}$ 木块到达右壁时，铁箱和木块均仍在向右运动",
            "这段时间内木块比铁箱多前进的距离即为铁箱长度：$L = \\left(vt - \\dfrac{1}{2}a_{1}t^{2}\\right) - \\left(vt - \\dfrac{1}{2}a_{2}t^{2}\\right) = \\dfrac{1}{2}(a_{2} - a_{1})t^{2}$",
            "代入数据：$L = \\dfrac{1}{2} \\times (4.75 - 2.5) \\times 1^{2} = \\dfrac{2.25}{2} = 1.125\\text{ m}$（即 $L = 1.125\\text{ m}$）"
          ],
          "why": "验证 $t_{\\text{停}} > 1\\text{ s}$ 是物理大题的标准给分点，缺失这一步极易被扣分。"
        }
      ],
      "crux": 2,
      "pitfalls": [
        "第（1）问把“后壁对木块的作用力”误解成仅仅是水平弹力 $40\\text{ N}$，漏掉竖直静摩擦力 $10\\text{ N}$。",
        "第（2）问算铁箱加速度时，漏减木块对铁箱向右的摩擦力 $2.5\\text{ N}$（误算成 $a_{2} = 6\\text{ m/s}^{2}$），或地面正压力漏算木块质量 $m$。"
      ],
      "summary": "板块/箱块动力学四大易错关：壁面作用力要矢量合成、地面压力含总质量、内摩擦反作用力别漏减、匀减速位移必验停车时间。"
    },
    "37": {
      "answer": "$-\\dfrac{1 + \\sqrt{3}}{3}$",
      "stemIssue": "原卷参考答案前面已正确算出 $\\cos\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) = -\\dfrac{\\sqrt{3}}{3}$ 与 $\\sin^{2}\\left(\\alpha + \\dfrac{\\pi}{3}\\right) = \\dfrac{1}{3}$，但在最后一步作差时出现符号笔误，将 $-\\dfrac{\\sqrt{3}}{3} - \\dfrac{1}{3}$ 误印为 $\\dfrac{1 - \\sqrt{3}}{3}$；严格计算结果应为 $-\\dfrac{1 + \\sqrt{3}}{3}$。",
      "knowledge": [
        {
          "name": "三角函数凑角与诱导公式（互补、互余）",
          "content": "遇到“已知一个角的三角函数值，求另外几个含相同参数 $\\alpha$ 的角的值”，绝不要展开求 $\\sin\\alpha, \\cos\\alpha$！应把已知角 $\\beta = \\dfrac{\\pi}{6} - \\alpha$ 视为整体，观察目标角与 $\\beta$ 的和或差是否为 $\\pi$、$\\dfrac{\\pi}{2}$ 等特殊角，直接套诱导公式：$\\cos(\\pi - \\beta) = -\\cos\\beta$，$\\sin\\left(\\dfrac{\\pi}{2} - \\beta\\right) = \\cos\\beta$。"
        }
      ],
      "keys": [
        {
          "q": "$\\cos\\left(\\dfrac{\\pi}{6} - \\alpha\\right) = \\dfrac{\\sqrt{3}}{3}$",
          "m": "把 $\\beta = \\dfrac{\\pi}{6} - \\alpha$ 设为整体角，发现 $\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) + \\beta = \\pi$ 且 $\\left(\\alpha + \\dfrac{\\pi}{3}\\right) + \\beta = \\dfrac{\\pi}{2}$！",
          "at": [
            [
              1,
              "$\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) + \\left(\\dfrac{\\pi}{6} - \\alpha\\right) = \\pi$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\cos\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) - \\sin^{2}\\left(\\alpha + \\dfrac{\\pi}{3}\\right)$ 的值",
          "m": "分别用诱导公式化为已知角的余弦值，再细心作差合并。"
        }
      ],
      "idea": "以 $\\beta = \\dfrac{\\pi}{6} - \\alpha$ 为整体，观察到 $\\dfrac{5\\pi}{6} + \\alpha = \\pi - \\beta$（互补）且 $\\alpha + \\dfrac{\\pi}{3} = \\dfrac{\\pi}{2} - \\beta$（互余），分别套诱导公式化成 $-\\cos\\beta$ 与 $\\cos^{2}\\beta$，代入 $\\cos\\beta = \\dfrac{\\sqrt{3}}{3}$ 作差即得 $-\\dfrac{1 + \\sqrt{3}}{3}$。",
      "steps": [
        {
          "title": "发现已知角与目标角的互补、互余关系",
          "work": [
            "将 $\\dfrac{\\pi}{6} - \\alpha$ 视作整体角，观察它与所求两角之和：",
            "$\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) + \\left(\\dfrac{\\pi}{6} - \\alpha\\right) = \\pi$，即 $\\dfrac{5\\pi}{6} + \\alpha = \\pi - \\left(\\dfrac{\\pi}{6} - \\alpha\\right)$",
            "$\\left(\\alpha + \\dfrac{\\pi}{3}\\right) + \\left(\\dfrac{\\pi}{6} - \\alpha\\right) = \\dfrac{\\pi}{2}$，即 $\\alpha + \\dfrac{\\pi}{3} = \\dfrac{\\pi}{2} - \\left(\\dfrac{\\pi}{6} - \\alpha\\right)$"
          ],
          "why": "看到 $\\alpha$ 符号一正一负，立刻把两角相加消去 $\\alpha$，一眼就能看出和是 $\\pi$ 与 $\\dfrac{\\pi}{2}$！"
        },
        {
          "title": "套用诱导公式分别求两项的值",
          "work": [
            "由 $\\cos(\\pi - \\beta) = -\\cos\\beta$ 得：$\\cos\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) = -\\cos\\left(\\dfrac{\\pi}{6} - \\alpha\\right) = -\\dfrac{\\sqrt{3}}{3}$",
            "由 $\\sin\\left(\\dfrac{\\pi}{2} - \\beta\\right) = \\cos\\beta$ 得：$\\sin^{2}\\left(\\alpha + \\dfrac{\\pi}{3}\\right) = \\cos^{2}\\left(\\dfrac{\\pi}{6} - \\alpha\\right) = \\left(\\dfrac{\\sqrt{3}}{3}\\right)^{2} = \\dfrac{1}{3}$"
          ],
          "why": "两项都直接转化为已知值 $\\cos\\left(\\dfrac{\\pi}{6} - \\alpha\\right)$，完全不需要讨论 $\\alpha$ 的象限。"
        },
        {
          "title": "代入原式作差并验算符号",
          "work": [
            "原式 $= \\cos\\left(\\dfrac{5\\pi}{6} + \\alpha\\right) - \\sin^{2}\\left(\\alpha + \\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{3} - \\dfrac{1}{3} = -\\dfrac{1 + \\sqrt{3}}{3}$"
          ],
          "why": "负数减去正数必然更负（数值约 $-0.9107$），核查符号绝不把 $-\\dfrac{1}{3}$ 错写成 $+\\dfrac{1}{3}$。"
        }
      ],
      "crux": 1,
      "pitfalls": [
        "最后一步合并分数时粗心把 $-\\dfrac{\\sqrt{3}}{3} - \\dfrac{1}{3}$ 错写成 $\\dfrac{1 - \\sqrt{3}}{3}$。",
        "强行展开 $\\cos\\left(\\dfrac{\\pi}{6} - \\alpha\\right)$ 去解 $\\sin\\alpha, \\cos\\alpha$，不仅计算复杂，还因不知道 $\\alpha$ 象限产生符号歧义。"
      ],
      "summary": "三角求值遇“已知角与所求角中 $\\alpha$ 异号”，先相加找互补（$\\pi$）或互余（$\\dfrac{\\pi}{2}$），整体套诱导公式又快又准。"
    },
    "38": {
      "answer": "（1）$f(x) = \\dfrac{1}{3}(x^{2} - 4x + 2)$；（2）$a \\le -\\dfrac{1}{3}$",
      "knowledge": [
        {
          "name": "方程组法（赋值换元）求函数解析式",
          "content": "当函数方程同时含有 $f(x)$ 与 $f(1 - x)$（注意 $x$ 与 $1 - x$ 互为对合置换，把 $x$ 换成 $1 - x$ 后 $1 - (1 - x) = x$ 恰好互换位置），再列一条对称方程，把 $f(x)$ 和 $f(1 - x)$ 当成二元一次方程组的两个未知数消元即可求出 $f(x)$！"
        },
        {
          "name": "参变分离与对勾函数单调性",
          "content": "不等式 $f(x) \\ge ax$ 在 $x \\in [2, 3]$（恒为正）上恒成立，两边同除以 $x$ 立即分离参数得 $a \\le \\dfrac{f(x)}{x}$ 恒成立 $\\iff a \\le \\left(\\dfrac{f(x)}{x}\\right)_{\\min}$。对勾函数 $y = x + \\dfrac{k}{x}$（$k > 0$）在 $(0, \\sqrt{k}]$ 上递减、在 $[\\sqrt{k}, +\\infty)$ 上递增。"
        }
      ],
      "keys": [
        {
          "q": "$f(x) + 2f(1 - x) = x^{2}$",
          "m": "将 $x$ 替换为 $1 - x$ 构造对偶方程 $f(1 - x) + 2f(x) = (1 - x)^{2}$，消去 $f(1 - x)$ 即得 $f(x)$。",
          "at": [
            [
              1,
              "$f(1 - x) + 2f(x) = (1 - x)^{2}$"
            ]
          ]
        },
        {
          "q": "不等式 $f(x) \\ge ax$ 在 $[2, 3]$ 上恒成立",
          "m": "因为 $x \\in [2, 3]$ 恒大于 $0$，可直接参变分离为 $a \\le \\dfrac{1}{3}\\left(x + \\dfrac{2}{x} - 4\\right)$，转化为求右侧对勾函数在 $[2, 3]$ 上的最小值。",
          "at": [
            [
              2,
              "$a \\le \\dfrac{1}{3}\\left(x + \\dfrac{2}{x} - 4\\right)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "实数 $a$ 的取值范围",
          "m": "判定 $x + \\dfrac{2}{x}$ 在 $[2, 3]$ 上单调递增（因 $2 > \\sqrt{2}$），代左端点 $x = 2$ 求最小值。"
        }
      ],
      "idea": "第（1）问用 $1 - x$ 替换 $x$ 组成关于 $f(x)$ 与 $f(1 - x)$ 的二元一次方程组，消元求得 $f(x) = \\dfrac{1}{3}(x^{2} - 4x + 2)$；第（2）问利用 $x \\in [2, 3]$ 为正数直接参变分离，转化为求对勾函数 $g(x) = \\dfrac{1}{3}\\left(x + \\dfrac{2}{x} - 4\\right)$ 在 $[2, 3]$ 上的最小值，在 $x = 2$ 处取到 $-\\dfrac{1}{3}$。",
      "steps": [
        {
          "title": "第（1）问：构造对偶方程消元求 $f(x)$",
          "work": [
            "已知 $f(x) + 2f(1 - x) = x^{2}$　　①",
            "因为定义域为 $\\mathbf{R}$，将①式中的 $x$ 全部替换为 $1 - x$，得 $f(1 - x) + 2f(x) = (1 - x)^{2}$　　②",
            "由 $2 \\times \\text{②} - \\text{①}$ 消去 $f(1 - x)$：$3f(x) = 2(1 - x)^{2} - x^{2} = 2 - 4x + 2x^{2} - x^{2} = x^{2} - 4x + 2$",
            "解得 $f(x) = \\dfrac{1}{3}(x^{2} - 4x + 2)$（回代检验：$f(x) + 2f(1 - x) = x^{2}$，完全成立）"
          ],
          "why": "遇到 $f(x)$ 与 $f(1 - x)$、$f(-x)$ 或 $f(1/x)$ 共存的函数方程，标准绝招都是对合替换构造方程组。"
        },
        {
          "title": "第（2）问：参变分离并用对勾函数单调性求 $a$ 的范围",
          "work": [
            "当 $x \\in [2, 3]$ 时，$x > 0$，不等式 $\\dfrac{1}{3}(x^{2} - 4x + 2) \\ge ax$ 两边同除以 $x$ 等价于 $a \\le \\dfrac{1}{3}\\left(x + \\dfrac{2}{x} - 4\\right)$ 在 $[2, 3]$ 上恒成立",
            "令 $g(x) = \\dfrac{1}{3}\\left(x + \\dfrac{2}{x} - 4\\right)$；对任意 $2 \\le x_{1} < x_{2} \\le 3$，有",
            "$g(x_{1}) - g(x_{2}) = \\dfrac{1}{3}\\left[(x_{1} - x_{2}) + \\dfrac{2(x_{2} - x_{1})}{x_{1}x_{2}}\\right] = \\dfrac{(x_{1} - x_{2})(x_{1}x_{2} - 2)}{3x_{1}x_{2}}$",
            "因为 $x_{1} < x_{2}$ 且 $x_{1}x_{2} > 4 > 2$，所以 $g(x_{1}) < g(x_{2})$，即 $g(x)$ 在 $[2, 3]$ 上单调递增",
            "因此 $g(x)_{\\min} = g(2) = \\dfrac{1}{3}\\left(2 + \\dfrac{2}{2} - 4\\right) = -\\dfrac{1}{3}$，故实数 $a$ 的取值范围是 $a \\le -\\dfrac{1}{3}$（即 $\\left(-\\infty, -\\dfrac{1}{3}\\right]$）"
          ],
          "why": "注意不要对 $x + \\dfrac{2}{x}$ 盲目套均值不等式 $\\ge 2\\sqrt{2}$——取等点 $x = \\sqrt{2} \\approx 1.414$ 不在区间 $[2, 3]$ 内，必须利用单调性取左端点 $x = 2$！"
        }
      ],
      "crux": 2,
      "pitfalls": [
        "对 $x + \\dfrac{2}{x}$ 直接套基本不等式写成 $2\\sqrt{2}$，忘记检查取等条件 $x = \\sqrt{2} \\notin [2, 3]$，导致严重错解！",
        "求 $g(2)$ 时算对了括号里 $2 + 1 - 4 = -1$，但忘乘前面的系数 $\\dfrac{1}{3}$ 而错答 $a \\le -1$。"
      ],
      "summary": "恒成立问题优先参变分离，遇对勾函数 $x + \\dfrac{k}{x}$ 务必先核对 $\\sqrt{k}$ 是否落在给定区间内，不在区间内就用单调性取端点。"
    },
    "39": {
      "answer": "（1）$-3$；（2）$3$；（3）$2$",
      "stemIssue": "原卷题干中的示例“$\\lceil -1.5 \\rceil = -2$”存在印刷笔误：按题干定义“$\\lceil x \\rceil$ 为不小于 $x$ 的最小整数”（即向上取整函数），因 $-2 < -1.5 < -1$，不小于 $-1.5$ 的最小整数应为 $-1$（即 $\\lceil -1.5 \\rceil = -1$）。但本题第（1）（2）（3）问均严格按向上取整定义求解，不影响作答与答案。",
      "knowledge": [
        {
          "name": "向上取整函数 $\\lceil x \\rceil$ 的等价不等式",
          "content": "$\\lceil x \\rceil$ 表示不小于 $x$ 的最小整数（在数轴上向右找最近的整数）。核心等价转化：对整数 $k \\in \\mathbf{Z}$，$\\lceil u \\rceil = k \\iff k - 1 < u \\le k$（左开右闭，切记不要和向下取整 $\\lfloor u \\rfloor = k \\iff k \\le u < k + 1$ 混用！）。"
        },
        {
          "name": "取整方程的“整数换元法”",
          "content": "解形如 $\\lceil f(x) \\rceil = g(x)$ 的方程，第一步必定是抓住“左边恒为整数”，令 $g(x) = k \\in \\mathbf{Z}$，用整数 $k$ 表示出 $x$，再代入 $k - 1 < f(x) \\le k$ 解出所有满足条件的整数 $k$！"
        }
      ],
      "keys": [
        {
          "q": "定义 $\\lceil x \\rceil$ 为不小于 $x$ 的最小整数",
          "m": "对负数要格外小心：$-4 < -\\pi \\approx -3.1416 < -3$，不小于 $-\\pi$ 的最小整数是 $-3$（不是 $-4$）；对任意整数 $k$，满足 $\\lceil u \\rceil = k \\iff k - 1 < u \\le k$。",
          "at": [
            [
              1,
              "$\\lceil -\\pi \\rceil = -3$"
            ],
            [
              3,
              "$\\lceil 3x - 1 \\rceil = k \\iff k - 1 < 3x - 1 \\le k$"
            ]
          ]
        },
        {
          "q": "$a \\ge \\lceil -2\\sin^{2}\\alpha + 3\\sin\\alpha + 1 \\rceil$ 对任意锐角 $\\alpha$ 均成立",
          "m": "锐角 $\\alpha$ 意味着 $\\sin\\alpha \\in (0, 1)$，把二次式配方求最大值 $\\dfrac{17}{8}$，向上取整即得右边最大整数值 $3$。",
          "at": [
            [
              2,
              "$t_{\\max} = \\dfrac{17}{8} = 2.125$"
            ]
          ]
        },
        {
          "q": "$\\lceil 3x - 1 \\rceil = 2x + \\dfrac{1}{2}$",
          "m": "方程左边为整数，立即令 $2x + \\dfrac{1}{2} = k \\in \\mathbf{Z}$，反解 $x = \\dfrac{2k - 1}{4}$ 代入区间不等式锁定整数 $k$。",
          "at": [
            [
              3,
              "令 $2x + \\dfrac{1}{2} = k$（$k \\in \\mathbf{Z}$）"
            ]
          ]
        }
      ],
      "idea": "第（1）问由 $-4 < -\\pi < -3$ 得向上取整为 $-3$；第（2）问对 $\\sin\\alpha \\in (0, 1)$ 配方求出二次函数最大值为 $\\dfrac{17}{8}$，向上取整得 $3$ 即为 $a$ 最小值；第（3）问令右边 $2x + \\dfrac{1}{2} = k \\in \\mathbf{Z}$，将 $x = \\dfrac{2k - 1}{4}$ 代入 $k - 1 < 3x - 1 \\le k$ 解出 $k = 2, 3$，对应实根之和为 $2$。",
      "steps": [
        {
          "title": "第（1）问：求 $\\lceil -\\pi \\rceil$",
          "work": [
            "因为 $-4 < -\\pi \\approx -3.1416 < -3$，不小于 $-\\pi$ 的最小整数是 $-3$",
            "所以 $\\lceil -\\pi \\rceil = -3$"
          ],
          "why": "数轴上向右找离 $-\\pi$ 最近的整数，即 $-3$。"
        },
        {
          "title": "第（2）问：配方求锐角三角二次式的最大值并向上取整",
          "work": [
            "令 $t = -2\\sin^{2}\\alpha + 3\\sin\\alpha + 1 = -2\\left(\\sin\\alpha - \\dfrac{3}{4}\\right)^{2} + \\dfrac{17}{8}$",
            "因为 $\\alpha$ 为锐角，所以 $\\sin\\alpha \\in (0, 1)$，而对称轴 $\\sin\\alpha = \\dfrac{3}{4} \\in (0, 1)$",
            "因此当 $\\sin\\alpha = \\dfrac{3}{4}$ 时，$t$ 取得最大值 $t_{\\max} = \\dfrac{17}{8} = 2.125$",
            "从而 $\\lceil t \\rceil$ 的最大值为 $\\left\\lceil \\dfrac{17}{8} \\right\\rceil = 3$；要使 $a \\ge \\lceil t \\rceil$ 恒成立，必有 $a \\ge 3$，故 $a$ 的最小值为 $3$"
          ],
          "why": "因为 $\\lceil t \\rceil$ 单调不减，恒成立只需 $a$ 大于等于 $\\lceil t \\rceil$ 的最大值 $\\lceil t_{\\max} \\rceil$。"
        },
        {
          "title": "第（3）问：整数换元解取整方程并求全部实根之和",
          "work": [
            "因为方程左边 $\\lceil 3x - 1 \\rceil$ 必为整数，故令 $2x + \\dfrac{1}{2} = k$（$k \\in \\mathbf{Z}$），解得 $x = \\dfrac{2k - 1}{4}$",
            "由向上取整定义 $\\lceil 3x - 1 \\rceil = k \\iff k - 1 < 3x - 1 \\le k$",
            "将 $x = \\dfrac{2k - 1}{4}$ 代入得：$k - 1 < \\dfrac{6k - 3}{4} - 1 \\le k$",
            "化简得 $k - 1 < \\dfrac{6k - 7}{4} \\le k$，即 $4k - 4 < 6k - 7 \\le 4k$",
            "拆开解得 $\\begin{cases} 2k > 3 \\\\ 2k \\le 7 \\end{cases} \\implies \\dfrac{3}{2} < k \\le \\dfrac{7}{2}$，因为 $k \\in \\mathbf{Z}$，故 $k = 2$ 或 $k = 3$",
            "当 $k = 2$ 时 $x = \\dfrac{3}{4}$；当 $k = 3$ 时 $x = \\dfrac{5}{4}$（回代检验：$\\lceil \\frac{5}{4} \\rceil = 2 = \\frac{3}{2} + \\frac{1}{2}$，$\\lceil \\frac{11}{4} \\rceil = 3 = \\frac{5}{2} + \\frac{1}{2}$，均成立）",
            "故全部实根之和为 $\\dfrac{3}{4} + \\dfrac{5}{4} = 2$"
          ],
          "why": "将实数方程转化为整数 $k$ 的不等式组，不仅解得彻底，而且不漏根、不增根。"
        }
      ],
      "crux": 3,
      "pitfalls": [
        "被题干中印刷笔误的例子“$\\lceil -1.5 \\rceil = -2$”误导，在第（1）问错答 $-4$！做新定义题必须死扣文字定义本身。",
        "第（3）问把向上取整的不等式 $k - 1 < u \\le k$ 错写成 $k \\le u < k + 1$（向下取整），导致解出错误区间和错误根。"
      ],
      "summary": "向上取整 $\\lceil u \\rceil = k \\iff k - 1 < u \\le k$；解取整方程先设整部为 $k \\in \\mathbf{Z}$，把实数问题转化为整数不等式。"
    },
    "40": {
      "answer": "证明：点 $M$ 恒在过点 $P$ 向 $\\odot\\Gamma$ 所作两条切线的切点弦 $AB$ 所在的定直线上（极点与极线定理）",
      "knowledge": [
        {
          "name": "切割线定理与直角三角形射影定理",
          "content": "过圆外一点 $P$ 作切线 $PB$（切点 $B$）和割线 $PEF$，有切割线定理 $PE \\cdot PF = PB^{2}$；在 $\\text{Rt}\\triangle PB\\Gamma$ 中作斜边高 $BC \\perp P\\Gamma$，有射影定理 $PC \\cdot P\\Gamma = PB^{2}$。两式联立立即得到 $PC \\cdot P\\Gamma = PE \\cdot PF$！"
        },
        {
          "name": "四点共圆与五点共圆（直径所对圆周角为直角）",
          "content": "①由 $\\angle \\Gamma EM = \\angle \\Gamma FM = 90^{\\circ}$，可知 $\\Gamma, E, M, F$ 四点共圆且以 $\\Gamma M$ 为直径；②由 $PC \\cdot P\\Gamma = PE \\cdot PF$（圆幂定理逆定理）可知 $E, F, C, \\Gamma$ 四点共圆；③两圆共享不共线三点 $\\Gamma, E, F$，故必为同一个圆！于是 $C$ 也在以 $\\Gamma M$ 为直径的圆上，立得 $\\angle \\Gamma CM = 90^{\\circ}$！"
        }
      ],
      "keys": [
        {
          "q": "圆 $\\odot\\Gamma$ 及 $\\odot\\Gamma$ 外一点 $P$",
          "m": "先确定“定直线”是谁：过 $P$ 作 $\\odot\\Gamma$ 的两条切线，切点为 $A, B$，连结切点弦 $AB$ 交 $P\\Gamma$ 于定点 $C$（由切线长定理得 $PA = PB$ 且半径 $\\Gamma A = \\Gamma B$，故由对称性与垂直平分线判定知直线 $P\\Gamma$ 垂直平分切点弦 $AB$，即 $AB \\perp P\\Gamma$），猜测并证明 $M$ 恒在定直线 $AB$ 上。",
          "at": [
            [
              1,
              "过 $P$ 作 $\\odot\\Gamma$ 的两条切线 $PA, PB$，切点为 $A, B$，连结 $AB$ 交 $P\\Gamma$ 于点 $C$"
            ]
          ]
        },
        {
          "q": "$l$ 与 $\\odot\\Gamma$ 交于 $E$、$F$，$M$ 为过 $E$、$F$ 关于 $\\odot\\Gamma$ 的切线的交点",
          "m": "既然 $M$ 存在，切线 $ME, MF$ 不平行，故 $EF$ 不是直径（$\\Gamma, E, F$ 不共线），且 $\\angle \\Gamma EM = \\angle \\Gamma FM = 90^{\\circ}$，从而 $\\Gamma, E, M, F$ 在以 $\\Gamma M$ 为直径的圆上。",
          "at": [
            [
              2,
              "$\\Gamma, E, M, F$ 四点在以 $\\Gamma M$ 为直径的圆上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "当 $l$ 变化时，$M$ 落在一条直线上",
          "m": "证明五点 $\\Gamma, E, M, F, C$ 共圆，由直径 $\\Gamma M$ 立即推出 $\\angle \\Gamma CM = 90^{\\circ}$，即 $M$ 必落在定直线 $AB$ 上！"
        }
      ],
      "idea": "先用极限猜想锁定定直线：过 $P$ 作两切线得切点弦 $AB$，设 $P\\Gamma \\cap AB = C$（定点且 $AB \\perp P\\Gamma$）。然后证五点共圆：一方面 $\\angle\\Gamma EM = \\angle\\Gamma FM = 90^{\\circ}$ 说明 $\\Gamma, E, M, F$ 在以 $\\Gamma M$ 为直径的圆上；另一方面结合射影定理与切割线定理得 $PC \\cdot P\\Gamma = PB^{2} = PE \\cdot PF$，说明 $C, \\Gamma, E, F$ 四点共圆；于是五点共圆，$\\Gamma M$ 为直径直接推出 $\\angle\\Gamma CM = 90^{\\circ}$，从而 $CM \\perp P\\Gamma$，$M$ 恒在定直线 $AB$ 上！",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 201\" width=\"280\" height=\"201\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><circle cx=\"122.2\" cy=\"137.5\" r=\"39.4\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.4\" stroke-dasharray=\"5,4\"/><circle cx=\"110.0\" cy=\"100.0\" r=\"58.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"248.0\" y1=\"100.0\" x2=\"134.4\" y2=\"47.4\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"5,3\"/><line x1=\"248.0\" y1=\"100.0\" x2=\"134.4\" y2=\"152.6\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"5,3\"/><line x1=\"110.0\" y1=\"100.0\" x2=\"248.0\" y2=\"100.0\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><line x1=\"134.4\" y1=\"31.4\" x2=\"134.4\" y2=\"191.0\" stroke=\"#e11d48\" stroke-width=\"2\"/><line x1=\"248.0\" y1=\"100.0\" x2=\"77.8\" y2=\"155.3\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"85.8\" y1=\"152.7\" x2=\"134.4\" y2=\"175.0\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"160.6\" y1=\"128.4\" x2=\"134.4\" y2=\"175.0\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"110.0\" y1=\"100.0\" x2=\"134.4\" y2=\"175.0\" stroke=\"#059669\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><polyline points=\"126.4,100.0 126.4,108.0 134.4,108.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><circle cx=\"110.0\" cy=\"100.0\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"248.0\" cy=\"100.0\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"85.8\" cy=\"152.7\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"160.6\" cy=\"128.4\" r=\"3\" fill=\"#1f2937\"/><circle cx=\"134.4\" cy=\"175.0\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"134.4\" cy=\"47.4\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"134.4\" cy=\"152.6\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"134.4\" cy=\"100.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"94.0\" y=\"104.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#1f2937\">Γ</text><text x=\"255.0\" y=\"104.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#1f2937\">P</text><text x=\"140.4\" y=\"42.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">A</text><text x=\"140.4\" y=\"166.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">B</text><text x=\"140.4\" y=\"95.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">C</text><text x=\"69.8\" y=\"166.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#1f2937\">E</text><text x=\"166.6\" y=\"122.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#1f2937\">F</text><text x=\"142.4\" y=\"180.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14.5\" fill=\"#e11d48\">M</text></svg>",
          "caption": "作切线 $PA, PB$ 得切点弦 $AB$ 交 $P\\Gamma$ 于定点 $C$；利用 $PC\\cdot P\\Gamma = PB^{2} = PE\\cdot PF$ 证得 $\\Gamma, E, M, F, C$ 五点共圆（绿色虚线圆，以 $\\Gamma M$ 为直径），立得 $\\angle\\Gamma CM = 90^{\\circ}$，故 $M$ 恒落在定直线 $AB$ 上。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "定直线：切点弦 $AB$（$M$ 的轨迹，满足 $CM \\perp P\\Gamma$）"
            },
            {
              "color": "#059669",
              "style": "dash",
              "label": "以 $\\Gamma M$ 为直径的五点共圆（过 $\\Gamma, E, M, F, C$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "过定点 $P$ 所作两条切线 $PA, PB$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "极限猜想并构造定直线（切点弦 $AB$）与定点 $C$",
          "work": [
            "当割线 $l$ 绕 $P$ 旋转趋近于切线时，$E, F$ 趋于重合到切点 $A$（或 $B$），此时 $M$ 也趋于 $A$（或 $B$），故猜想 $M$ 恒落在切点弦 $AB$ 所在的定直线上",
            "过 $P$ 作 $\\odot\\Gamma$ 的两条切线 $PA, PB$，切点为 $A, B$，连结 $AB$ 交 $P\\Gamma$ 于点 $C$，连结 $\\Gamma B$、$\\Gamma E$、$\\Gamma F$",
            "由切线长定理对称性，直线 $AB \\perp P\\Gamma$ 于点 $C$，且点 $C$ 与直线 $AB$ 仅由定点 $P$ 和定圆 $\\odot\\Gamma$ 决定，与割线 $l$ 无关"
          ],
          "why": "证明“动点落在一条定直线上”，第一步必须先把这条定直线明确构造出来——极限位置（割线变切线）瞬间暴露答案就是切点弦 $AB$！"
        },
        {
          "title": "用射影定理与切割线定理证五点共圆",
          "work": [
            "因为 $ME, MF$ 是 $\\odot\\Gamma$ 的切线且交于点 $M$，所以 $EF$ 不是直径（$\\Gamma, E, F$ 不共线），且 $\\angle \\Gamma EM = \\angle \\Gamma FM = 90^{\\circ}$",
            "因此 $\\Gamma, E, M, F$ 四点在以 $\\Gamma M$ 为直径的圆上",
            "又在 $\\text{Rt}\\triangle PB\\Gamma$ 中（$\\angle PB\\Gamma = 90^{\\circ}$），$BC \\perp P\\Gamma$，由射影定理得：$PC \\cdot P\\Gamma = PB^{2}$",
            "由切割线定理得：$PE \\cdot PF = PB^{2}$，于是 $PC \\cdot P\\Gamma = PE \\cdot PF$",
            "因为点 $P$ 同时在直线 $C\\Gamma$ 的延长线和割线 $FE$ 的延长线上，由圆幂定理逆定理（或 $\\triangle PCF \\sim \\triangle PE\\Gamma$）得 $E, F, C, \\Gamma$ 四点共圆"
          ],
          "why": "射影定理与切割线定理通过共同桥梁 $PB^{2}$ 对接，将定点 $C$ 拉入动点 $E, F$ 所在的圆中，这是全题最精彩的一笔。"
        },
        {
          "title": "由直径所对圆周角为直角得 $CM \\perp P\\Gamma$，完成证明",
          "work": [
            "由于不共线的三点 $\\Gamma, E, F$ 唯一确定一个圆，故 $E, M, F, C, \\Gamma$ 五点共圆，且该圆的直径为 $\\Gamma M$",
            "因为 $C$ 在 $\\odot\\Gamma$ 内部而 $M$ 在 $\\odot\\Gamma$ 外部（$C \\ne M$），由直径所对圆周角为直角得：$\\angle \\Gamma CM = 90^{\\circ}$，即 $CM \\perp P\\Gamma$",
            "又已知定直线 $AB \\perp P\\Gamma$ 于点 $C$，过平面内一点 $C$ 垂直于直线 $P\\Gamma$ 的直线有且只有一条，因此点 $M$ 必落在定直线 $AB$ 上",
            "综上，当割线 $l$ 变化时，交点 $M$ 恒落在切点弦 $AB$ 所在的定直线上，证毕"
          ],
          "why": "也可建系解析速证：设 $\\odot\\Gamma: x^{2} + y^{2} = R^{2}$，$P(p, 0)$，设 $M(x_{0}, y_{0})$，则过 $M$ 的两切点弦 $EF$ 方程为 $x_{0}x + y_{0}y = R^{2}$；因 $P(p, 0)$ 在 $EF$ 上，代入立得 $x_{0}p = R^{2} \\implies x_{0} = \\dfrac{R^{2}}{p}$，即 $M$ 恒在定直线 $x = \\dfrac{R^{2}}{p}$（切点弦 $AB$）上！"
        }
      ],
      "crux": 2,
      "pitfalls": [
        "只证出 $E, F, C, \\Gamma$ 四点共圆后陷入繁琐倒角，忘记“$\\Gamma M$ 本身就是五点共圆的直径”，其实直接由直径所对圆周角立得 $\\angle \\Gamma CM = 90^{\\circ}$，比倒角法简洁一倍！",
        "未说明“$M$ 存在隐含 $EF$ 非直径、$\\Gamma, E, F$ 不共线”以及“$C$ 与直线 $AB$ 是定点定直线（与 $l$ 无关）”，导致逻辑不够严密。"
      ],
      "summary": "本题是射影几何中著名的“极点与极线”定理：证动点在定直线上，先用极限法锁定切点弦 $AB$，再用“射影定理 $+$ 切割线定理 $\\to$ 五点共圆 $\\to$ 直径直角”漂亮收官。"
    }
  }
};
