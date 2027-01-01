/* 2023 年 9 月济南市天桥区济南明湖中学九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-minghu-sep-2023"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "因式分解法解一元二次方程",
          "content": "如果两个数（或两个式子）相乘等于 $0$，那么至少有一个等于 $0$，也就是由 $A\\cdot B=0$ 得到 $A=0$ 或 $B=0$。方程左边已经写成两个一次式相乘、右边是 $0$ 时，直接拆成两个一元一次方程求解。"
        }
      ],
      "keys": [
        {
          "q": "$x(x-2)=0$",
          "m": "左边已经是 $x$ 和 $x-2$ 的积，右边是 $0$，直接拆成 $x=0$ 或 $x-2=0$，不用先展开。",
          "at": [
            [
              1,
              "$\\therefore x=0$ 或 $x-2=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "方程 $x(x-2)=0$ 的解",
          "m": "把两个一次方程的解都写出来，写成 $x_1$ 和 $x_2$。"
        }
      ],
      "idea": "把乘积为 $0$ 的方程拆成两个一元一次方程，分别解出 $x$。",
      "steps": [
        {
          "title": "拆成两个一次方程求解",
          "work": [
            "$\\because x(x-2)=0$",
            "$\\therefore x=0$ 或 $x-2=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "由 $x-2=0$ 移项得 $x=2$",
            "$\\therefore$ 方程的解是 $x_1=0$，$x_2=2$"
          ],
          "why": "右边已经是 $0$，左边是两个因式相乘，拆开直接就能求根。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 方程的解是 $x_1=0$，$x_2=2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏掉了 $x=0$ 这个根，又把 $x-2=0$ 移项的符号弄反，错算成 $-2$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "把 $x=0$ 和 $x=2$ 代入原方程，左边都等于 $0$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "由 $x-2=0$ 移项时没有变号，把 $2$ 写成了 $-2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "方程已经能直接分解出两个一次因式，有两个不相等的实数根，不是无实数根。"
        }
      ],
      "pitfalls": [
        "在方程两边同时除以 $x$，得到 $x-2=0$，这样会漏掉 $x=0$ 这个根。",
        "解 $x-2=0$ 时移项忘记变号，错算成 $x=-2$，会错选 C。"
      ],
      "summary": "遇到 $x(x-a)=0$ 这类方程，千万不要两边同除以 $x$，直接拆成 $x=0$ 或 $x-a=0$ 求解。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "成比例线段与比例的基本性质",
          "content": "四条线段 $a$，$b$，$c$，$d$ 按从小到大的顺序排列后，如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（也就是首尾两项的积等于中间两项的积，即 $ad=bc$），那么这四条线段能成比例。判断四条线段能否成比例时用。"
        }
      ],
      "keys": [
        {
          "q": "各组线段",
          "m": "每组给的四个数都已经按从小到大排好了，只要比较“最小数乘最大数”和“中间两个数相乘”是否相等。",
          "at": [
            [
              1,
              "每组四个数都已经从小到大排好"
            ]
          ]
        },
        {
          "goal": true,
          "q": "能成比例的是",
          "m": "找出首尾两项之积等于中间两项之积的那一组。"
        }
      ],
      "idea": "每组四个数都已按从小到大排列，逐组计算首尾两数的积与中间两数的积，看哪一组相等。",
      "steps": [
        {
          "title": "逐组计算首尾之积与中间之积",
          "work": [
            "每组四个数都已经从小到大排好，逐组检验首尾两数之积是否等于中间两数之积：",
            "A 组：$3\\times18=54$，$6\\times9=54$，两积相等（即 $\\dfrac{3}{6}=\\dfrac{9}{18}=\\dfrac{1}{2}$），能成比例",
            "B 组：$2\\times8=16$，$5\\times6=30$，$16\\ne30$，不能成比例",
            "C 组：$1\\times4=4$，$2\\times3=6$，$4\\ne6$，不能成比例",
            "D 组：$3\\times9=27$，$6\\times7=42$，$27\\ne42$，不能成比例",
            "$\\therefore$ 能成比例的是 A 组"
          ],
          "why": "先排序再比“首尾乘积”和“中间乘积”，不用反复试各种顺序，最不容易漏判。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 能成比例的是 A 组"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$3:6$ 与 $9:18$ 约分后都是 $1:2$，四个数能成比例。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "首尾积 $16$ 不等于中间积 $30$，不能成比例。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "相邻两个数都差 $1$，这是差相等，不是比相等（$1:2\\ne3:4$）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "首尾积 $27$ 不等于中间积 $42$，不能成比例。"
        }
      ],
      "pitfalls": [
        "把“差相等”当成“成比例”，误以为 C 组的 $1,2,3,4$ 每次都加 $1$ 就成比例。"
      ],
      "summary": "判断四条线段能否成比例：先从小到大排列，再看最小数与最大数的积是否等于中间两数的积。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。例如 $AB\\parallel CD\\parallel EF$ 时，有 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$，也有 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$。图中有三条互相平行的直线和两条截线时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD\\parallel EF$",
          "m": "三条平行线截两条直线，左边两段的比等于右边对应两段的比。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "$AC=6$，$CE=2$",
          "m": "左边上段是 $6$，下段是 $2$，这两段的比是 $6:2$。",
          "at": [
            [
              1,
              "$\\dfrac{6}{2}=\\dfrac{3}{DF}$"
            ]
          ]
        },
        {
          "q": "$BD=3$",
          "m": "$BD$ 和 $AC$ 是对应的上段，代入比例式就能先求出下段 $DF$。",
          "at": [
            [
              1,
              "$\\dfrac{6}{2}=\\dfrac{3}{DF}$"
            ],
            [
              2,
              "$\\therefore BF=BD+DF=3+1=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BF$ 的长",
          "m": "$BF$ 是右边的整条线段，等于 $BD+DF$，求出 $DF$ 后别忘了加 $BD$。"
        }
      ],
      "idea": "先用平行线分线段成比例求出 $DF$，再把 $BD$ 和 $DF$ 相加得到 $BF$。",
      "steps": [
        {
          "title": "列比例式求 $DF$",
          "work": [
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$（平行线分线段成比例定理）",
            "$\\dfrac{6}{2}=\\dfrac{3}{DF}$（代入 $AC=6$，$CE=2$，$BD=3$）",
            "$3=\\dfrac{3}{DF}$（$\\dfrac{6}{2}=3$）",
            "$DF=1$（两边都乘 $DF$ 再除以 $3$）"
          ],
          "why": "已知 $AC$，$CE$，$BD$ 三段长，先把右边缺失的那一段 $DF$ 求出来。"
        },
        {
          "title": "求整条线段 $BF$",
          "work": [
            "$\\because$ 点 $D$ 在线段 $BF$ 上",
            "$\\therefore BF=BD+DF=3+1=4$"
          ],
          "why": "题目要求的是整段 $BF$，不是下段 $DF$，需要把上段 $BD$ 和下段 $DF$ 合起来。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore BF=BD+DF=3+1=4$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $BF=6$，则 $DF=6-3=3$，此时 $BD:DF=1:1$，不等于 $AC:CE=3:1$（误把点 $D$ 当成 $BF$ 中点或把 $AC$ 直接当成 $BF$ 会错选 A）。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若 $BF=5.5$，则 $DF=2.5$，此时 $BD:DF=6:5$，不等于 $AC:CE=3:1$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$DF=1$，所以 $BF=BD+DF=3+1=4$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $BF=4.5$，则 $DF=1.5$，此时 $BD:DF=2:1$，不等于 $AC:CE=3:1$。"
        }
      ],
      "check": "直接用“上段比全长”验一遍：$AE=AC+CE=6+2=8$，由 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$ 得 $\\dfrac{6}{8}=\\dfrac{3}{BF}$，解得 $BF=4$，与前面的结果一致。",
      "pitfalls": [
        "把 $\\dfrac{AC}{CE}=\\dfrac{BD}{BF}$ 错当成比例式，把下段 $CE$ 和整段 $BF$ 对应，会错算成 $BF=1$。"
      ],
      "summary": "用平行线分线段成比例列式时，左右两边要保持同一种比法：要么都是“上段比下段”，要么都是“上段比全长”。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似多边形的对应角相等",
          "content": "两个多边形相似时，对应角相等。用“$\\sim$”写出两个相似多边形时，顶点按对应顺序排列，相同位置上的字母对应的角相等。"
        },
        {
          "name": "四边形的内角和",
          "content": "任意四边形的四个内角之和等于 $360^\\circ$。知道四边形的三个内角，求第四个内角时用。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD\\sim$ 四边形 $EFGH$",
          "m": "按字母顺序，点 $A$ 对点 $E$，点 $B$ 对点 $F$，点 $C$ 对点 $G$，点 $D$ 对点 $H$，对应的角相等。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD\\sim$ 四边形 $EFGH$"
            ]
          ]
        },
        {
          "q": "$\\angle A=80^\\circ$，$\\angle C=90^\\circ$",
          "m": "把 $\\angle A$ 和 $\\angle C$ 搬到四边形 $EFGH$ 里，就是 $\\angle E=80^\\circ$ 和 $\\angle G=90^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore\\angle E=\\angle A=80^\\circ$，$\\angle G=\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle F=70^\\circ$",
          "m": "加上 $\\angle E$ 和 $\\angle G$，四边形 $EFGH$ 已经有三个内角已知。",
          "at": [
            [
              2,
              "$\\angle H=360^\\circ-80^\\circ-70^\\circ-90^\\circ=120^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle H$ 的度数",
          "m": "用四边形内角和 $360^\\circ$ 减去其余三个角。"
        }
      ],
      "idea": "先把四边形 $ABCD$ 中已知的角对应到四边形 $EFGH$ 中，再用四边形内角和 $360^\\circ$ 求出 $\\angle H$。",
      "steps": [
        {
          "title": "由相似找对应角",
          "work": [
            "$\\because$ 四边形 $ABCD\\sim$ 四边形 $EFGH$",
            "$\\therefore\\angle E=\\angle A=80^\\circ$，$\\angle G=\\angle C=90^\\circ$（相似多边形的对应角相等）"
          ],
          "why": "要求的 $\\angle H$ 在四边形 $EFGH$ 里，先把已知角都集中到四边形 $EFGH$ 中。"
        },
        {
          "title": "用四边形内角和求 $\\angle H$",
          "work": [
            "在四边形 $EFGH$ 中，$\\angle E+\\angle F+\\angle G+\\angle H=360^\\circ$（四边形的内角和等于 $360^\\circ$）",
            "$\\therefore\\angle H=360^\\circ-\\angle E-\\angle F-\\angle G$",
            "$\\angle H=360^\\circ-80^\\circ-70^\\circ-90^\\circ=120^\\circ$（代入 $\\angle E=80^\\circ$，$\\angle F=70^\\circ$，$\\angle G=90^\\circ$）"
          ],
          "why": "四边形 $EFGH$ 的四个内角只剩 $\\angle H$ 未知，用 $360^\\circ$ 减其余三个角即可。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\angle H=360^\\circ-80^\\circ-70^\\circ-90^\\circ=120^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$70^\\circ$ 是 $\\angle F$ 和 $\\angle B$ 的度数，不是 $\\angle H$ 的度数。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$80^\\circ$ 是 $\\angle A$ 和 $\\angle E$ 的度数，不是 $\\angle H$ 的度数。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "做减法时算错，把 $80^\\circ+70^\\circ+90^\\circ=240^\\circ$ 错加成 $250^\\circ$，才会算出 $110^\\circ$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "四个内角 $80^\\circ+70^\\circ+90^\\circ+120^\\circ=360^\\circ$，结果正确。"
        }
      ],
      "pitfalls": [
        "把 $\\angle H$ 的对应角看错，或者在算 $360^\\circ-80^\\circ-70^\\circ-90^\\circ$ 时把和错算成 $250^\\circ$，会错选 C。"
      ],
      "summary": "相似多边形求角度：先按顶点书写顺序把已知角都集中到同一个多边形里，再用多边形内角和公式求解。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "设 $k$ 法化简比例式",
          "content": "由 $ax=by$（$x$，$y$ 均不为 $0$）可以得到 $\\dfrac{x}{y}=\\dfrac{b}{a}$，设 $x=bk$，$y=ak$（$k\\ne0$），代入各个分式后把 $k$ 约掉，就能迅速判断每个等式是否成立。"
        }
      ],
      "keys": [
        {
          "q": "$3x=4y$",
          "m": "把等积式化成比，是 $\\dfrac{x}{y}=\\dfrac{4}{3}$，不是 $\\dfrac{3}{4}$；可以设 $x=4k$，$y=3k$（$k\\ne0$）。",
          "at": [
            [
              1,
              "$\\because 3x=4y$"
            ],
            [
              1,
              "设 $x=4k$，$y=3k$（$k\\ne0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列各式中正确的是",
          "m": "把 $x=4k$，$y=3k$ 逐项代入四个分式，找出左右相等的那一项。"
        }
      ],
      "idea": "由 $3x=4y$ 设 $x=4k$，$y=3k$（$k\\ne0$），逐项代入检验即可。",
      "steps": [
        {
          "title": "由等积式设 $x$ 和 $y$",
          "work": [
            "各选项分母都不为 $0$，所以 $x$，$y$ 都不为 $0$",
            "$\\because 3x=4y$",
            "$\\therefore\\dfrac{x}{y}=\\dfrac{4}{3}$（两边同除以 $3y$）",
            "设 $x=4k$，$y=3k$（$k\\ne0$）"
          ],
          "why": "设同一个字母 $k$ 后，分式里的分子和分母都能直接合并并约去 $k$。"
        },
        {
          "title": "逐项代入检验",
          "work": [
            "A 项：$\\dfrac{x}{y}=\\dfrac{4k}{3k}=\\dfrac{4}{3}\\ne\\dfrac{3}{4}$",
            "B 项：$\\dfrac{x}{x-y}=\\dfrac{4k}{4k-3k}=\\dfrac{4k}{k}=4$，等式成立",
            "C 项：$\\dfrac{x+y}{y}=\\dfrac{4k+3k}{3k}=\\dfrac{7}{3}\\ne\\dfrac{7}{4}$",
            "D 项：$\\dfrac{x}{x+y}=\\dfrac{4k}{4k+3k}=\\dfrac{4}{7}\\ne\\dfrac{3}{7}$",
            "$\\therefore$ 正确的是 B 项"
          ],
          "why": "逐项算出来和右边对比，不会在合比、分比变形中把分子分母写反。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 正确的是 B 项"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把比例写反了，$\\dfrac{x}{y}=\\dfrac{3}{4}$ 交叉相乘是 $4x=3y$，不是 $3x=4y$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "代入 $x=4k$，$y=3k$ 得 $\\dfrac{4k}{4k-3k}=4$，等式成立。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $x$ 和 $y$ 的份数用反了，以为 $x$ 占 $3$ 份、$y$ 占 $4$ 份，才会错算出 $\\dfrac{7}{4}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "同样把 $x$ 错当成 $3$ 份、$y$ 错当成 $4$ 份，才会错算出 $\\dfrac{3}{7}$。"
        }
      ],
      "pitfalls": [
        "看到 $3x=4y$ 就顺手写成 $\\dfrac{x}{y}=\\dfrac{3}{4}$，会直接错选 A；一定要记住把乘积拆成比例后，交叉相乘要能还原回 $3x=4y$。"
      ],
      "summary": "已知 $ax=by$ 判断比例式对错：先设 $x=bk$，$y=ak$（$k\\ne0$），代入约去 $k$ 最不容易错。"
    },
    "6": {
      "answer": "B",
      "knowledge": [
        {
          "name": "等可能事件的概率公式",
          "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么 $P(A)=\\dfrac{m}{n}$。已知总数 $n$ 和概率 $P(A)$ 时，用 $m=n\\times P(A)$ 求个数。"
        }
      ],
      "keys": [
        {
          "q": "除颜色外完全相同",
          "m": "每个乒乓球被摸到的机会相等，可以用“黄球个数除以总个数”来算概率。",
          "at": [
            [
              1,
              "每个乒乓球被摸到的可能性相同"
            ]
          ]
        },
        {
          "q": "共 $16$ 个",
          "m": "球的总个数是 $16$，放在分母上。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{x}{16}=\\dfrac{3}{8}$"
            ]
          ]
        },
        {
          "q": "摸到黄色乒乓球的概率为 $\\frac{3}{8}$",
          "m": "黄球个数除以 $16$ 等于 $\\dfrac{3}{8}$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{x}{16}=\\dfrac{3}{8}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "黄色乒乓球的个数",
          "m": "设黄球个数为 $x$，列方程解出 $x$。"
        }
      ],
      "idea": "设黄色乒乓球有 $x$ 个，根据概率公式列方程求解。",
      "steps": [
        {
          "title": "列方程求黄色乒乓球的个数",
          "work": [
            "设该盒子中装有黄色乒乓球 $x$ 个",
            "每个乒乓球被摸到的可能性相同",
            "$\\therefore\\dfrac{x}{16}=\\dfrac{3}{8}$（黄球个数除以总个数等于摸到黄球的概率）",
            "$x=16\\times\\dfrac{3}{8}$（两边都乘 $16$）",
            "$x=6$（个）"
          ],
          "why": "总个数和概率都已经给出，直接代入概率公式就能解出黄球的个数。"
        }
      ],
      "end": [
        1,
        "$x=6$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若有 $5$ 个黄球，摸到黄球的概率是 $\\dfrac{5}{16}$，不等于 $\\dfrac{3}{8}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\dfrac{6}{16}$ 约分后正好等于 $\\dfrac{3}{8}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若有 $7$ 个黄球，摸到黄球的概率是 $\\dfrac{7}{16}$，不等于 $\\dfrac{3}{8}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若有 $8$ 个黄球，摸到黄球的概率是 $\\dfrac{8}{16}=\\dfrac{1}{2}$，不等于 $\\dfrac{3}{8}$。"
        }
      ],
      "pitfalls": [
        "把乘法做成除法，误算成 $16\\div\\dfrac{3}{8}=\\dfrac{128}{3}$，结果比总球数 $16$ 还大且不是整数，一定不对。"
      ],
      "summary": "已知球的总数和摸到某种颜色球的概率，求这种球的个数：用总数乘概率。"
    },
    "7": {
      "answer": "A",
      "knowledge": [
        {
          "name": "相似多边形的判定",
          "content": "边数相同的两个多边形，如果各角分别相等、各边成比例，那么这两个多边形相似。矩形的四个角都是 $90^\\circ$，所以只要比较两个矩形“宽与长的比”是否相等，就能判断是否相似。"
        }
      ],
      "keys": [
        {
          "q": "三个矩形",
          "m": "矩形的四个角都是 $90^\\circ$，对应角一定相等，只需检查边的比。",
          "at": [
            [
              1,
              "$\\because$ 矩形的四个内角都是 $90^\\circ$"
            ]
          ]
        },
        {
          "q": "甲长 $4\\text{cm}$、宽 $3\\text{cm}$；乙长 $8\\text{cm}$、宽 $6\\text{cm}$；丙长 $8\\text{cm}$、宽 $4\\text{cm}$",
          "src": "题图",
          "m": "图形旋转后仍可相似，比较时统一算每个矩形的“短边比长边”。",
          "at": [
            [
              2,
              "甲的宽与长之比为 $3:4$"
            ],
            [
              2,
              "乙的宽与长之比为 $6:8=3:4$"
            ],
            [
              2,
              "丙的宽与长之比为 $4:8=1:2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "相似的是",
          "m": "找出宽与长之比相等的两个矩形。"
        }
      ],
      "idea": "矩形的角都是直角，只要分别算出甲、乙、丙三个矩形的宽与长之比，比值相同的两个就相似。",
      "steps": [
        {
          "title": "确定判定条件",
          "work": [
            "$\\because$ 矩形的四个内角都是 $90^\\circ$",
            "$\\therefore$ 三个矩形的对应角分别相等",
            "只需比较每个矩形的宽（短边）与长（长边）之比是否相等"
          ],
          "why": "两个矩形四个角都是直角，只要短边与长边的比相等，旋转摆正后各对应边就成比例，两个矩形就相似。"
        },
        {
          "title": "比较三个矩形的宽与长之比",
          "work": [
            "甲的宽与长之比为 $3:4$",
            "乙的宽与长之比为 $6:8=3:4$（分子、分母同除以 $2$）",
            "丙的宽与长之比为 $4:8=1:2$（分子、分母同除以 $4$）",
            "$\\because$ 甲和乙的宽与长之比都是 $3:4$",
            "$\\therefore$ 甲和乙相似（各角分别相等、各边成比例的两个多边形相似）"
          ],
          "why": "甲竖着放、乙横着放，按“短边比长边”统一算比值，才不会被摆放方向误导。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 甲和乙相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "甲和乙的短边与长边之比都是 $3:4$，把甲横过来放就和乙相似。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "丙的短边与长边之比是 $1:2$，和甲的 $3:4$ 不相等；仅看到两条边都是 $4\\text{cm}$ 就认为相似是错的。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "乙和丙只有长都是 $8\\text{cm}$，宽一个是 $6\\text{cm}$、一个是 $4\\text{cm}$，宽与长的比不相等。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "丙的宽与长之比是 $1:2$，和甲、乙的 $3:4$ 不相等，不是三个都相似。"
        }
      ],
      "pitfalls": [
        "没有把甲旋转着看，直接拿甲的横边 $3$ 比乙的横边 $8$、甲的竖边 $4$ 比乙的竖边 $6$，会误以为甲和乙不相似。",
        "看到甲和丙都有一条边是 $4\\text{cm}$，或乙和丙都有一条边是 $8\\text{cm}$，误以为有一条边相等就相似。"
      ],
      "summary": "判断两个矩形是否相似：统一算“短边比长边”，比值相等就相似，不要被横放、竖放迷惑。"
    },
    "8": {
      "answer": "A",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "大量重复试验时，某个事件发生的频率会逐渐稳定在某个常数附近，这个常数就是该事件概率的估计值。先从折线图右端读出稳定的频率，再和各选项的理论概率比较。"
        }
      ],
      "keys": [
        {
          "q": "用频率估计概率",
          "m": "试验次数越多，频率越接近这个事件的真实概率。",
          "at": [
            [
              1,
              "该事件发生的概率大约是 $0.33$"
            ]
          ]
        },
        {
          "q": "试验次数到 $1000$ 次时，频率稳定在 $0.33$ 附近",
          "src": "题图",
          "m": "折线图从 $500$ 次到 $1000$ 次一直在 $0.33$ 上下轻微波动，说明概率约等于 $0.33$，也就是 $\\dfrac{1}{3}$ 左右。",
          "at": [
            [
              1,
              "当试验次数增加到 $500$、$800$、$1000$ 时，频率稳定在 $0.33$ 附近"
            ]
          ]
        },
        {
          "goal": true,
          "q": "该事件最有可能的是",
          "m": "分别算出四个选项的概率，找最接近 $0.33$ 的那一项。"
        }
      ],
      "idea": "先从折线图读出频率稳定在 $0.33$ 附近，再算出四个选项的概率并和 $0.33$ 比较。",
      "steps": [
        {
          "title": "读折线图估计概率",
          "work": [
            "看折线统计图：当试验次数增加到 $500$、$800$、$1000$ 时，频率稳定在 $0.33$ 附近",
            "$\\therefore$ 用频率估计概率，该事件发生的概率大约是 $0.33$"
          ],
          "why": "频率在次数少时波动大（$100$ 次时是 $0.34$，$200$ 次时是 $0.325$），估计概率要看次数多时的稳定值。"
        },
        {
          "title": "计算各选项的概率并比较",
          "work": [
            "A 项：盒中共有 $1+2=3$ 个球，红球有 $1$ 个，摸到红球的概率为 $\\dfrac{1}{3}\\approx0.333$",
            "B 项：掷一枚硬币，正面朝上的概率为 $\\dfrac{1}{2}=0.5$",
            "C 项：正六面骰子有 $6$ 个面，点数是 $2$ 的概率为 $\\dfrac{1}{6}\\approx0.167$",
            "D 项：一副扑克牌含大小王共 $54$ 张，红心有 $13$ 张，抽到红心的概率为 $\\dfrac{13}{54}\\approx0.241$（不含大小王按 $52$ 张算为 $\\dfrac{13}{52}=0.25$）",
            "$\\because\\dfrac{1}{3}\\approx0.333$ 最接近 $0.33$",
            "$\\therefore$ 该事件最有可能的是 A 项"
          ],
          "why": "把四个选项的分数概率都化成小数，一眼就能看出哪个和 $0.33$ 最接近。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 该事件最有可能的是 A 项"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "摸到红球的概率是 $\\dfrac{1}{3}\\approx0.333$，与折线图稳定的频率 $0.33$ 吻合。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "正面朝上的概率是 $0.5$，比 $0.33$ 大得多。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "点数是 $2$ 的概率是 $\\dfrac{1}{6}\\approx0.167$，比 $0.33$ 小一半左右。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "抽到红心的概率是 $\\dfrac{13}{54}\\approx0.241$（不含大小王是 $0.25$），与 $0.33$ 差距较大。"
        }
      ],
      "pitfalls": [
        "把 A 项里的“$1$ 个红球和 $2$ 个黄球”错算成概率 $\\dfrac{1}{2}$，忘记分母是球的总个数 $1+2=3$。"
      ],
      "summary": "由频率折线图选事件：看横轴最右侧频率稳定的小数，再和各选项化为小数后的理论概率比对。"
    },
    "9": {
      "answer": "D",
      "knowledge": [
        {
          "name": "三边成比例的两个三角形相似",
          "content": "如果两个三角形的三组对应边的比都相等，那么这两个三角形相似。网格中的三角形容易用勾股定理算出三条边长，再用“三边从小到大排列后求比”来判断相似。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形两条直角边的平方和等于斜边的平方。在正方形网格中，连接两个格点的斜线段长，等于水平格数平方加竖直格数平方的算术平方根。"
        }
      ],
      "keys": [
        {
          "q": "题图 $4\\times4$ 网格中的三角形，三边分别是 $1\\times1$、$2\\times2$、$3\\times1$ 网格的对角线",
          "src": "题图",
          "m": "设每个小正方形的边长为 $1$，用勾股定理算出原三角形的三边长和三边之比。",
          "at": [
            [
              1,
              "设每个小正方形的边长为 $1$"
            ],
            [
              1,
              "三条边长从小到大依次为 $\\sqrt{2}$，$2\\sqrt{2}$，$\\sqrt{10}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "相似的是",
          "m": "数清四个选项在 $4\\times4$ 网格中的格数，分别算出三边长，找出三边之比同为 $1:2:\\sqrt{5}$ 的那一项。"
        }
      ],
      "idea": "设网格小正方形边长为 $1$，用勾股定理先算出原三角形三边之比，再数格算出四个选项三角形的三边之比进行比对。",
      "steps": [
        {
          "title": "求题图三角形的三边长及三边之比",
          "work": [
            "设每个小正方形的边长为 $1$",
            "数出题图三角形三条边在水平和竖直方向跨过的格数：",
            "左上边横跨 $1$ 格、竖跨 $1$ 格，长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$（勾股定理）",
            "右上边横跨 $2$ 格、竖跨 $2$ 格，长为 $\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$（勾股定理）",
            "底边横跨 $3$ 格、竖跨 $1$ 格，长为 $\\sqrt{3^2+1^2}=\\sqrt{10}$（勾股定理）",
            "三条边长从小到大依次为 $\\sqrt{2}$，$2\\sqrt{2}$，$\\sqrt{10}$",
            "三边之比为 $\\sqrt{2}:2\\sqrt{2}:\\sqrt{10}=1:2:\\sqrt{5}$（三项同除以 $\\sqrt{2}$）"
          ],
          "why": "网格题中选项图可能会被横向压窄，不能凭眼睛看形状，必须数格用勾股定理算边长。"
        },
        {
          "title": "逐项数格算三边并比较",
          "work": [
            "A 项三角形三边长依次为：底边横跨 $2$ 格长 $2$；右边横跨 $1$ 格、竖跨 $3$ 格长 $\\sqrt{1^2+3^2}=\\sqrt{10}$；左边横跨 $3$ 格、竖跨 $3$ 格长 $\\sqrt{3^2+3^2}=3\\sqrt{2}$，三边比不是 $1:2:\\sqrt{5}$",
            "B 项三角形三边长依次为：左边横跨 $1$ 格、竖跨 $2$ 格长 $\\sqrt{1^2+2^2}=\\sqrt{5}$；右边横跨 $3$ 格、竖跨 $2$ 格长 $\\sqrt{3^2+2^2}=\\sqrt{13}$；底边横跨 $4$ 格长 $4$，三边比不是 $1:2:\\sqrt{5}$",
            "C 项是直角三角形，两直角边分别横跨 $2$ 格和竖跨 $3$ 格，斜边长 $\\sqrt{2^2+3^2}=\\sqrt{13}$，三边比为 $2:3:\\sqrt{13}$，不是 $1:2:\\sqrt{5}$",
            "D 项是直角三角形，竖直直角边跨 $2$ 格长 $2$，水平直角边跨 $4$ 格长 $4$，斜边长 $\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$",
            "D 项三边之比为 $2:4:2\\sqrt{5}=1:2:\\sqrt{5}$（三项同除以 $2$）",
            "$\\therefore$ 与题图三角形相似的是 D 项（三边成比例的两个三角形相似）"
          ],
          "why": "选项 A、B、C、D 也是 $4\\times4$ 的正方形网格，数清每条边跨过的格数才能准确计算。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 与题图三角形相似的是 D 项"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "三边长从小到大为 $2$，$\\sqrt{10}$，$3\\sqrt{2}$，第二边与最短边之比为 $\\dfrac{\\sqrt{10}}{2}\\ne2$，与题图三角形的三边之比 $1:2:\\sqrt{5}$ 不相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "三边长从小到大为 $\\sqrt{5}$，$\\sqrt{13}$，$4$，最大边与最短边之比为 $\\dfrac{4}{\\sqrt{5}}\\ne\\sqrt{5}$，与题图三角形的三边之比 $1:2:\\sqrt{5}$ 不相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "两直角边分别为 $2$ 和 $3$，三边之比为 $2:3:\\sqrt{13}$，与题图三角形的三边之比 $1:2:\\sqrt{5}$ 不相等。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "两直角边分别为 $2$ 格和 $4$ 格，三边之比为 $1:2:\\sqrt{5}$，与题图三角形的三边成比例。"
        }
      ],
      "check": "还可以用直角三角形检验：题图三角形满足 $(\\sqrt{2})^2+(2\\sqrt{2})^2=2+8=10=(\\sqrt{10})^2$，是两直角边比为 $1:2$ 的直角三角形；D 项两直角边为 $2$ 和 $4$，比也是 $1:2$，由两边成比例且夹角相等（都是 $90^\\circ$）得两三角形相似。",
      "pitfalls": [
        "直接凭视觉觉得 D 项看起来像等腰直角三角形，没有去数 D 项三角形的底边占了 $4$ 格、竖边只占了 $2$ 格。",
        "把网格的虚线间隔数错，比如把 $4\\times4$ 网格数成 $3\\times4$ 网格。"
      ],
      "summary": "网格中判断三角形相似：永远不要靠肉眼估计形状，设小方格边长为 $1$，数格用勾股定理算出三边之比。"
    },
    "10": {
      "answer": "B",
      "knowledge": [
        {
          "name": "菱形的性质",
          "content": "菱形的四条边相等，对边平行，两条对角线互相垂直且互相平分。题目出现菱形且有一条线垂直于对角线时，常连接另一条对角线构造平行线。"
        },
        {
          "name": "平行四边形的判定与性质",
          "content": "两组对边分别平行的四边形是平行四边形，平行四边形的对边相等。要把已知线段的长度转移到另一条边上时用。"
        },
        {
          "name": "平行线分线段成比例定理",
          "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例。在 $\\triangle AOD$ 中有 $EH\\parallel OD$ 时，得 $\\dfrac{AH}{AO}=\\dfrac{AE}{AD}$。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "菱形对边平行（$AD\\parallel BC$），对角线互相垂直且平分（$BD\\perp AC$，$AO=\\dfrac{1}{2}AC$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ],
            [
              3,
              "$\\because AO=\\dfrac{1}{2}AC$"
            ]
          ]
        },
        {
          "q": "$EF\\perp AC$",
          "m": "与菱形对角线 $BD\\perp AC$ 合起来，就能得到 $EF\\parallel BD$。",
          "at": [
            [
              1,
              "$\\because EF\\perp AC$，$BD\\perp AC$"
            ]
          ]
        },
        {
          "q": "分别交 $AD$、$AB$ 及 $CB$ 的延长线交于点 $E$、$M$、$F$",
          "m": "点 $E$ 在 $AD$ 上、点 $F$ 在 $CB$ 延长线上，所以 $DE\\parallel BF$，和 $EF\\parallel BD$ 围出平行四边形 $BDEF$。",
          "at": [
            [
              1,
              "$\\because$ 点 $E$ 在 $AD$ 上，点 $F$ 在 $CB$ 的延长线上，$AD\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AE:FB=1:2$",
          "m": "设 $AE=k$，则 $FB=2k$，由平行四边形得 $DE=FB=2k$，从而 $AD=3k$。",
          "at": [
            [
              2,
              "由 $AE:FB=1:2$，设 $AE=k$（$k>0$），则 $FB=2k$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AH:AC$ 的值",
          "m": "先求 $AH:AO$，再利用 $AO=\\dfrac{1}{2}AC$ 换成 $AH:AC$。"
        }
      ],
      "idea": "连接菱形的另一条对角线 $BD$ 交 $AC$ 于点 $O$，构造平行四边形 $BDEF$ 把 $FB$ 转化到 $DE$ 上，算出 $AE:AD$，再由 $EH\\parallel OD$ 求出 $AH:AO$，最后换算成 $AH:AC$。",
      "steps": [
        {
          "title": "连接 $BD$，证明四边形 $BDEF$ 是平行四边形",
          "work": [
            "连接 $BD$，交 $AC$ 于点 $O$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AD\\parallel BC$，$BD\\perp AC$，$AO=CO=\\dfrac{1}{2}AC$（菱形的对边平行，对角线互相垂直且平分）",
            "$\\because EF\\perp AC$，$BD\\perp AC$",
            "$\\therefore EF\\parallel BD$（同一平面内，垂直于同一条直线的两条直线互相平行）",
            "$\\because$ 点 $E$ 在 $AD$ 上，点 $F$ 在 $CB$ 的延长线上，$AD\\parallel BC$",
            "$\\therefore DE\\parallel BF$",
            "$\\therefore$ 四边形 $BDEF$ 是平行四边形（两组对边分别平行的四边形是平行四边形，图中橙色填充区域）",
            "$\\therefore DE=BF$（平行四边形的对边相等，图中蓝色双短线标出）"
          ],
          "why": "题目给了 $EF\\perp AC$，又在菱形里，立刻想到菱形的另一条对角线 $BD$ 也垂直于 $AC$，连起来就出现平行线。"
        },
        {
          "title": "用 $k$ 表示 $AE$ 和 $AD$",
          "work": [
            "由 $AE:FB=1:2$，设 $AE=k$（$k>0$），则 $FB=2k$",
            "$\\therefore DE=BF=2k$（第 1 步已证 $DE=BF$）",
            "$\\because$ 点 $E$ 在线段 $AD$ 上",
            "$\\therefore AD=AE+DE=k+2k=3k$"
          ],
          "why": "把 $FB$ 搬到 $DE$ 后，$AE$ 和 $DE$ 拼成了整条边 $AD$，就能得到 $AE:AD=1:3$。"
        },
        {
          "title": "求 $AH:AC$",
          "work": [
            "$\\because EF\\parallel BD$，点 $H$ 在 $EF$ 上，点 $O$ 在 $BD$ 上",
            "$\\therefore$ 在 $\\triangle AOD$ 中，$EH\\parallel OD$",
            "$\\therefore\\dfrac{AH}{AO}=\\dfrac{AE}{AD}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
            "$\\therefore\\dfrac{AH}{AO}=\\dfrac{k}{3k}=\\dfrac{1}{3}$（代入 $AE=k$，$AD=3k$）",
            "$\\therefore AH=\\dfrac{1}{3}AO$",
            "$\\because AO=\\dfrac{1}{2}AC$",
            "$\\therefore AH=\\dfrac{1}{3}\\times\\dfrac{1}{2}AC=\\dfrac{1}{6}AC$",
            "$\\therefore AH:AC=\\dfrac{1}{6}$"
          ],
          "why": "$EH\\parallel OD$ 把 $AD$ 上的比 $1:3$ 直接传到了 $AO$ 上，而 $AO$ 恰好是 $AC$ 的一半。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore AH:AC=\\dfrac{1}{6}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $AD$ 错当成 $2k$，得到 $AH:AO=1:2$ 再乘 $\\dfrac{1}{2}$ 才会算出 $\\dfrac{1}{4}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$AH=\\dfrac{1}{3}AO$，且 $AO=\\dfrac{1}{2}AC$，所以 $AH:AC=\\dfrac{1}{6}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "错把 $FB:FC=2k:5k=\\dfrac{2}{5}$ 当成 $AH:AC$，实际上 $AH:AC=1:6$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "用另一条路算出 $AH:CH=AE:FC=1:5$ 后，把 $AH:CH$ 直接当成 $AH:AC$，漏加了 $AH$ 这 $1$ 份，会错选 D。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 263.91\"><polygon points=\"159.64,209.46 382.53,53.39 271.81,53.39 48.91,209.46\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"216.44,53.39 159.64,209.46 325.72,209.46 382.53,53.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"216.44\" y1=\"53.39\" x2=\"325.72\" y2=\"209.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.91\" y1=\"209.46\" x2=\"159.64\" y2=\"209.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"271.81\" y1=\"53.39\" x2=\"48.91\" y2=\"209.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"159.64\" y1=\"209.46\" x2=\"382.53\" y2=\"53.39\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"241.21,74.82 245.8,81.37 239.25,85.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"277.64,126.84 282.23,133.39 275.67,137.98\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"329.17\" y1=\"58.39\" x2=\"329.17\" y2=\"48.39\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"325.17\" y1=\"58.39\" x2=\"325.17\" y2=\"48.39\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"102.28\" y1=\"204.46\" x2=\"102.28\" y2=\"214.46\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"106.28\" y1=\"204.46\" x2=\"106.28\" y2=\"214.46\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"216.44\" cy=\"53.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"202.44\" y=\"47.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"382.53\" cy=\"53.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"388.53\" y=\"49.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"325.72\" cy=\"209.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.72\" y=\"223.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"159.64\" cy=\"209.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"155.64\" y=\"227.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"271.81\" cy=\"53.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.81\" y=\"43.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"48.91\" cy=\"209.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.91\" y=\"215.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"197.51\" cy=\"105.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"175.5\" y=\"95.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"234.66\" cy=\"79.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"252.7\" y=\"87.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"271.08\" cy=\"131.43\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"261.1\" y=\"159.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">O</text></svg>",
          "caption": "连接对角线 $BD$ 交 $AC$ 于点 $O$，构造平行四边形 $BDEF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新添的对角线 $BD$ 及其与 $AC$ 的交点 $O$，$BD\\perp AC$ 且 $EF\\parallel BD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "平行四边形 $BDEF$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "平行四边形的对边相等，$DE=BF$"
            }
          ]
        }
      ],
      "check": "换用“8 字形相似”验一遍：由 $AD=BC=3k$ 得 $FC=FB+BC=2k+3k=5k$；由 $AE\\parallel FC$ 得 $\\triangle AHE\\sim\\triangle CHF$，所以 $\\dfrac{AH}{CH}=\\dfrac{AE}{FC}=\\dfrac{k}{5k}=\\dfrac{1}{5}$，因此 $\\dfrac{AH}{AC}=\\dfrac{AH}{AH+CH}=\\dfrac{1}{1+5}=\\dfrac{1}{6}$，结果一致。",
      "pitfalls": [
        "算出 $AH:AO=1:3$ 后忘记 $AO$ 只是 $AC$ 的一半，漏乘 $\\dfrac{1}{2}$。",
        "用 $\\triangle AHE\\sim\\triangle CHF$ 算出 $AH:CH=1:5$ 后，误把 $1:5$ 当成 $AH:AC$，会错选 D。"
      ],
      "summary": "菱形里出现垂直于一条对角线的直线时，连接另一条对角线就能造平行线和平行四边形，把分散的线段比集中到同一条边上。"
    },
    "11": {
      "answer": "$\\frac{7}{4}$",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "如果 $ad=bc$（$b\\ne0$，$d\\ne0$），那么 $\\dfrac{a}{b}=\\dfrac{c}{d}$。将等积式改写成比例式时，可以两边同时除以同一个非零式子，变形后交叉相乘应能还原回原等式。"
        }
      ],
      "keys": [
        {
          "q": "$4m=7n$",
          "m": "要把 $n$ 挪到 $m$ 下面、把 $4$ 挪到 $7$ 下面，两边同时除以 $4n$ 即可。",
          "at": [
            [
              1,
              "$\\because 4m=7n$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{m}{n}=$",
          "m": "算出 $m$ 与 $n$ 的比值，写成最简分数。"
        }
      ],
      "idea": "在 $4m=7n$ 两边同时除以 $4n$，直接求出 $\\dfrac{m}{n}$。",
      "steps": [
        {
          "title": "将等积式化为比例式",
          "work": [
            "由分式 $\\dfrac{m}{n}$ 有意义可知 $n\\ne0$",
            "$\\because 4m=7n$",
            "$\\therefore\\dfrac{4m}{4n}=\\dfrac{7n}{4n}$（等式两边同时除以 $4n$）",
            "$\\therefore\\dfrac{m}{n}=\\dfrac{7}{4}$（约分）"
          ],
          "why": "目标式子是 $\\dfrac{m}{n}$，左边多余系数 $4$ 且缺分母 $n$，所以两边同除以 $4n$。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\dfrac{m}{n}=\\dfrac{7}{4}$"
      ],
      "check": "把 $\\dfrac{m}{n}=\\dfrac{7}{4}$ 交叉相乘得 $4m=7n$，与原条件完全相同。",
      "pitfalls": [
        "顺着数字出现的顺序错填 $\\dfrac{4}{7}$。一定把结果交叉相乘验一遍：$7m=4n$ 和原式 $4m=7n$ 不同。"
      ],
      "summary": "等积式化比例式：两边同除把字母凑成目标分式，写完立刻交叉相乘检查是否还原。"
    },
    "12": {
      "answer": "6",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理的推论",
          "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例。在 $\\triangle ABC$ 中，当 $DE\\parallel BC$ 且点 $D$ 在 $AB$ 上、点 $E$ 在 $AC$ 上时，有 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "满足平行线分线段成比例的推论，左边两段的比等于右边两段的比。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AD=2$，$DB=3$",
          "m": "左边上段与下段的比是 $2:3$。",
          "at": [
            [
              1,
              "$\\dfrac{2}{3}=\\dfrac{4}{EC}$"
            ]
          ]
        },
        {
          "q": "$AE=4$",
          "m": "$AE$ 与 $AD$ 对应，代入比例式就能解出 $EC$。",
          "at": [
            [
              1,
              "$\\dfrac{2}{3}=\\dfrac{4}{EC}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$EC=$",
          "m": "解比例方程求 $EC$ 的值。"
        }
      ],
      "idea": "由 $DE\\parallel BC$ 列出 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$，代入已知数解出 $EC$。",
      "steps": [
        {
          "title": "列比例式求 $EC$",
          "work": [
            "$\\because DE\\parallel BC$",
            "$\\therefore\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
            "$\\dfrac{2}{3}=\\dfrac{4}{EC}$（代入 $AD=2$，$DB=3$，$AE=4$）",
            "$2EC=12$（交叉相乘）",
            "$EC=6$（两边都除以 $2$）"
          ],
          "why": "已知 $AD$，$DB$，$AE$ 且求 $EC$，直接写“上段比下段”的比例式最快捷。"
        }
      ],
      "end": [
        1,
        "$EC=6$"
      ],
      "pitfalls": [
        "把 $\\dfrac{AD}{DB}$ 错写成 $\\dfrac{AD}{AB}$ 去等于 $\\dfrac{AE}{EC}$，算出 $EC=10$。$AD:DB$ 对应 $AE:EC$，$AD:AB$ 才对应 $AE:AC$。"
      ],
      "summary": "三角形中出现平行于底边的线段：先分清是“上段比下段”还是“上段比全长”，左右两边保持一致。"
    },
    "13": {
      "answer": "$\\frac{2}{3}$",
      "knowledge": [
        {
          "name": "比例的等比性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=k$，且分母的和 $b+d+f\\ne0$，那么 $\\dfrac{a+c+e}{b+d+f}=k$。遇到几个相等的分式，要求分子之和除以分母之和时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=\\frac{c}{d}=\\frac{e}{f}=\\frac{2}{3}$",
          "m": "每个分子都是对应分母的 $\\dfrac{2}{3}$ 倍，即 $a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$，$e=\\dfrac{2}{3}f$。",
          "at": [
            [
              1,
              "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=\\dfrac{2}{3}$"
            ]
          ]
        },
        {
          "q": "$b+d+f\\ne 0$",
          "m": "分母 $b+d+f$ 不为 $0$，提取公因式后才能把分子、分母里的 $(b+d+f)$ 约掉。",
          "at": [
            [
              1,
              "$\\because b+d+f\\ne0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a+c+e}{b+d+f}=$",
          "m": "把分子中的 $a$，$c$，$e$ 都换成含 $b$，$d$，$f$ 的式子再约分。"
        }
      ],
      "idea": "把 $a$，$c$，$e$ 分别用 $b$，$d$，$f$ 表示出来，代入分子后提取公因式 $\\dfrac{2}{3}$ 并约分。",
      "steps": [
        {
          "title": "代入化简求值",
          "work": [
            "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=\\dfrac{2}{3}$",
            "$\\therefore a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$，$e=\\dfrac{2}{3}f$（每个等式两边分别乘分母 $b$，$d$，$f$）",
            "$\\therefore a+c+e=\\dfrac{2}{3}b+\\dfrac{2}{3}d+\\dfrac{2}{3}f=\\dfrac{2}{3}(b+d+f)$（提取公因式 $\\dfrac{2}{3}$）",
            "$\\because b+d+f\\ne0$",
            "$\\therefore\\dfrac{a+c+e}{b+d+f}=\\dfrac{\\frac{2}{3}(b+d+f)}{b+d+f}=\\dfrac{2}{3}$（分子、分母同除以 $b+d+f$）"
          ],
          "why": "直接套等比性质容易忘条件，写出 $a=\\dfrac{2}{3}b$ 再提公因式，既能看清原理，也能直接得出结果。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\dfrac{a+c+e}{b+d+f}=\\dfrac{\\frac{2}{3}(b+d+f)}{b+d+f}=\\dfrac{2}{3}$"
      ],
      "check": "取一组特值 $a=c=e=2$，$b=d=f=3$，代入得 $\\dfrac{2+2+2}{3+3+3}=\\dfrac{6}{9}=\\dfrac{2}{3}$，结果正确。",
      "pitfalls": [
        "把三个分式的比值 $\\dfrac{2}{3}$ 错加三遍，误填 $2$。"
      ],
      "summary": "几个比值相等且分母之和不为 $0$ 时，所有分子之和除以所有分母之和，结果仍等于原来的比值。"
    },
    "14": {
      "answer": "$\\frac{1}{3}$",
      "knowledge": [
        {
          "name": "用列表法求两步随机事件的概率",
          "content": "一次试验包含两个相互独立的步骤，且每步的各个结果等可能时，用表格列出所有等可能的结果，再用“符合要求的结果数除以总结果数”求概率。"
        }
      ],
      "keys": [
        {
          "q": "数学史、诗词赏析、陶艺三门课程",
          "m": "共有 $3$ 个选项，可以分别记作 $A$，$B$，$C$。",
          "at": [
            [
              1,
              "用 $A$，$B$，$C$ 分别表示数学史、诗词赏析、陶艺"
            ]
          ]
        },
        {
          "q": "每人随机选择其中一门课程",
          "m": "两人互不影响，小波有 $3$ 种选法，小睿也有 $3$ 种选法，且可以选同一门，共 $3\\times3=9$ 种等可能结果。",
          "at": [
            [
              1,
              "小波有 $3$ 种选法，小睿也有 $3$ 种选法"
            ],
            [
              1,
              "共有 $9$ 种等可能的结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "选到同一门课程的概率",
          "m": "在表格里找出两个字母相同的结果数，再除以总结果数 $9$。"
        }
      ],
      "idea": "用字母 $A$，$B$，$C$ 表示三门课程，列出两人选课的 $3\\times3$ 表格，数出所有结果数和同一门课程的结果数再相除。",
      "steps": [
        {
          "title": "列表数出结果并求概率",
          "work": [
            "用 $A$，$B$，$C$ 分别表示数学史、诗词赏析、陶艺",
            "小波有 $3$ 种选法，小睿也有 $3$ 种选法，列表见图解",
            "由表格可知，共有 $9$ 种等可能的结果",
            "两人选到同一门课程的结果有 $(A,A)$，$(B,B)$，$(C,C)$，共 $3$ 种（图中红色填充格）",
            "$\\therefore P(\\text{选到同一门课程})=\\dfrac{3}{9}=\\dfrac{1}{3}$"
          ],
          "why": "两个人都从三门课中任选一门，列表能不重不漏地看清全部 $9$ 种组合。"
        }
      ],
      "end": [
        1,
        "$\\therefore P(\\text{选到同一门课程})=\\dfrac{3}{9}=\\dfrac{1}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 182\"><rect x=\"116\" y=\"56\" width=\"84\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"200\" y=\"94\" width=\"84\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"284\" y=\"132\" width=\"84\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"12\" x2=\"116\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"12\" x2=\"200\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284\" y1=\"12\" x2=\"284\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"368\" y1=\"12\" x2=\"368\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"368\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"368\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"368\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"368\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"368\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"116\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"110\" y=\"30\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">小睿</text><text x=\"20\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">小波</text><text x=\"158\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"64\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"242\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"64\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"326\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"64\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"158\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"242\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"326\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"158\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"242\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"326\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"158\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"242\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"326\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text></svg>",
          "caption": "小波和小睿随机选课的列表（$A$ 数学史，$B$ 诗词赏析，$C$ 陶艺）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "两人选到同一门课程的 $3$ 种结果"
            }
          ]
        }
      ],
      "pitfalls": [
        "把 $(A,B)$ 和 $(B,A)$ 当成同一种结果，漏算总结果数（误以为只有 $6$ 种），会错填 $\\dfrac{3}{6}=\\dfrac{1}{2}$。小波选 $A$、小睿选 $B$ 和小波选 $B$、小睿选 $A$ 是两种不同的结果。"
      ],
      "summary": "两人各自随机选课属于“可重复的两步试验”，列表时对角线上的相同组合不能划掉，再用符合数除以总数。"
    },
    "15": {
      "answer": "$\\frac{9}{4}$",
      "knowledge": [
        {
          "name": "同角的余角相等（一线三垂直模型）",
          "content": "一条直线上有三个直角（这里 $\\angle B=\\angle AEF=\\angle C=90^\\circ$）时，利用平角和直角三角形两锐角互余，总能得到一对锐角相等，从而证出两个直角三角形相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。列比例式时要严格按相似记号中的顶点顺序找对应边。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "矩形四个角都是直角，所以 $\\angle B=\\angle C=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ]
          ]
        },
        {
          "q": "$E$ 是 $BC$ 的中点",
          "m": "把 $BC$ 分成相等的两段，$BE=EC=\\dfrac{1}{2}BC=3$。",
          "at": [
            [
              1,
              "$\\because E$ 是 $BC$ 的中点，$BC=6$"
            ]
          ]
        },
        {
          "q": "$EF\\perp AE$",
          "m": "$\\angle AEF=90^\\circ$，与平角 $\\angle BEC=180^\\circ$ 合起来得到 $\\angle AEB+\\angle FEC=90^\\circ$，推出 $\\angle BAE=\\angle FEC$。",
          "at": [
            [
              2,
              "$\\because EF\\perp AE$"
            ]
          ]
        },
        {
          "q": "$AB=4$，$BC=6$",
          "m": "算出 $BE=EC=3$ 后，$\\triangle ABE$ 的两条直角边 $AB=4$、$BE=3$ 和 $\\triangle ECF$ 的直角边 $EC=3$ 都已知。",
          "at": [
            [
              1,
              "$\\because E$ 是 $BC$ 的中点，$BC=6$"
            ],
            [
              3,
              "$\\dfrac{4}{3}=\\dfrac{3}{CF}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$CF$ 的长",
          "m": "由 $\\triangle ABE\\sim\\triangle ECF$ 列比例式求出 $CF$。"
        }
      ],
      "idea": "先由中点求出 $BE=EC=3$，再用“同角的余角相等”证 $\\triangle ABE\\sim\\triangle ECF$，最后列对应边的比例式求 $CF$。",
      "steps": [
        {
          "title": "由矩形性质和中点求 $BE$，$EC$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle B=\\angle C=90^\\circ$（矩形的四个角都是直角）",
            "$\\because E$ 是 $BC$ 的中点，$BC=6$",
            "$\\therefore BE=EC=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times6=3$（中点的定义）"
          ],
          "why": "先把矩形里的直角和已知线段的长度算全，方便后面列比例式。"
        },
        {
          "title": "证明 $\\triangle ABE\\sim\\triangle ECF$",
          "work": [
            "$\\because EF\\perp AE$",
            "$\\therefore\\angle AEF=90^\\circ$（垂直的定义）",
            "$\\because$ 点 $E$ 在线段 $BC$ 上",
            "$\\therefore\\angle AEB+\\angle FEC=180^\\circ-\\angle AEF=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "$\\because$ 在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle B=90^\\circ$",
            "$\\therefore\\angle BAE+\\angle AEB=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle BAE=\\angle FEC$（同角的余角相等）",
            "$\\because\\angle B=\\angle C=90^\\circ$，$\\angle BAE=\\angle FEC$",
            "$\\therefore\\triangle ABE\\sim\\triangle ECF$（两角分别相等的两个三角形相似）"
          ],
          "why": "边 $BC$ 上排着 $\\angle B$、$\\angle AEF$、$\\angle C$ 三个直角，利用 $\\angle AEB$ 当桥梁就能找到另一对相等的锐角。"
        },
        {
          "title": "列比例式求 $CF$",
          "work": [
            "$\\because\\triangle ABE\\sim\\triangle ECF$",
            "$\\therefore\\dfrac{AB}{EC}=\\dfrac{BE}{CF}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{3}=\\dfrac{3}{CF}$（代入 $AB=4$，$EC=3$，$BE=3$）",
            "$4CF=9$（交叉相乘）",
            "$CF=\\dfrac{9}{4}$（两边都除以 $4$）"
          ],
          "why": "点 $A$ 对点 $E$、点 $B$ 对点 $C$、点 $E$ 对点 $F$，所以长直角边 $AB$ 对应 $EC$，短直角边 $BE$ 对应 $CF$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$CF=\\dfrac{9}{4}$"
      ],
      "check": "检验点 $F$ 确实在线段 $DC$ 上：矩形中 $CD=AB=4$，算出的 $CF=\\dfrac{9}{4}=2.25<4$，且在 $\\triangle ABE$ 与 $\\triangle ECF$ 中 $\\dfrac{AB}{BE}=\\dfrac{4}{3}$，$\\dfrac{EC}{CF}=\\dfrac{3}{\\frac{9}{4}}=\\dfrac{4}{3}$，两直角边之比相等，正确。",
      "pitfalls": [
        "把竖直边 $AB$ 误当成和竖直边 $CF$ 对应，列出 $\\dfrac{AB}{CF}=\\dfrac{BE}{EC}$，会错算成 $CF=4$。注意 $\\angle BAE=\\angle FEC$，所以 $AB$ 的对应边是 $EC$，不是 $CF$。"
      ],
      "summary": "看到一条直线上有三个直角（一线三垂直），先用“同角的余角相等”找等角证相似，再严格按顶点对应顺序写比例式。"
    },
    "16": {
      "answer": "$1:2$",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等，两条对角线互相平分。本题中既有 $AB\\parallel CD$、$AB=CD$，又有 $OD=OB$。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似，相似三角形的对应边成比例。平行四边形内部对边平行，常能构成“8 字形”相似三角形。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "得到 $AB\\parallel CD$ 且 $AB=CD$，由此在点 $E$ 两侧构成“8 字形”相似三角形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              2,
              "$\\therefore DF\\parallel AB$"
            ],
            [
              3,
              "$\\because CD=AB$"
            ]
          ]
        },
        {
          "q": "$AC$ 与 $BD$ 相交于 $O$",
          "m": "平行四边形的对角线互相平分，所以 $OB=OD$。",
          "at": [
            [
              1,
              "$\\therefore AB\\parallel CD$，$AB=CD$，$OB=OD$"
            ]
          ]
        },
        {
          "q": "$E$ 为 $OD$ 的中点",
          "m": "设 $DE=x$，则 $EO=x$，$OD=OB=2x$，于是 $BE=BO+EO=3x$，得到 $DE:BE=1:3$。",
          "at": [
            [
              1,
              "$\\because E$ 为 $OD$ 的中点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DF:FC$",
          "m": "先求 $DF:DC$，再用 $FC=DC-DF$ 算出 $DF:FC$。"
        }
      ],
      "idea": "先利用对角线互相平分和中点算出 $DE:BE=1:3$，再证 $\\triangle DFE\\sim\\triangle BAE$ 得到 $DF:AB=1:3$，最后结合 $DC=AB$ 求出 $DF:FC$。",
      "steps": [
        {
          "title": "求 $DE$ 与 $BE$ 的比",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形，对角线 $AC$ 与 $BD$ 相交于点 $O$",
            "$\\therefore AB\\parallel CD$，$AB=CD$，$OB=OD$（平行四边形的对边平行且相等，对角线互相平分）",
            "$\\because E$ 为 $OD$ 的中点",
            "设 $DE=x$（$x>0$），则 $EO=DE=x$，$OD=2x$",
            "$\\therefore OB=OD=2x$",
            "$\\therefore BE=OB+EO=2x+x=3x$",
            "$\\therefore\\dfrac{DE}{BE}=\\dfrac{x}{3x}=\\dfrac{1}{3}$"
          ],
          "why": "点 $E$ 在对角线 $BD$ 上，先把 $DE$ 和 $BE$ 都用 $x$ 表示出来，就能得到 $DE$ 与 $BE$ 的比。"
        },
        {
          "title": "证明 $\\triangle DFE\\sim\\triangle BAE$，求 $DF:AB$",
          "work": [
            "$\\because AB\\parallel CD$，点 $F$ 在边 $CD$ 上",
            "$\\therefore DF\\parallel AB$",
            "$\\therefore\\angle FDE=\\angle ABE$，$\\angle DFE=\\angle BAE$（两直线平行，内错角相等）",
            "$\\therefore\\triangle DFE\\sim\\triangle BAE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{BA}=\\dfrac{DE}{BE}=\\dfrac{1}{3}$（相似三角形的对应边成比例）"
          ],
          "why": "$DF\\parallel AB$ 且线段 $BD$、$AF$ 相交于点 $E$，构成“8 字形”相似，能把 $BD$ 上的比传到边 $CD$ 上。"
        },
        {
          "title": "由 $DF:CD$ 求 $DF:FC$",
          "work": [
            "$\\because CD=AB$",
            "$\\therefore\\dfrac{DF}{CD}=\\dfrac{1}{3}$，即 $DF=\\dfrac{1}{3}CD$",
            "$\\because$ 点 $F$ 在线段 $CD$ 上",
            "$\\therefore FC=CD-DF=CD-\\dfrac{1}{3}CD=\\dfrac{2}{3}CD$",
            "$\\therefore DF:FC=\\dfrac{1}{3}CD:\\dfrac{2}{3}CD=1:2$"
          ],
          "why": "题目问的是 $DF:FC$，不是 $DF:CD$，要用整条边 $CD$ 减去 $DF$ 得到 $FC$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore DF:FC=\\dfrac{1}{3}CD:\\dfrac{2}{3}CD=1:2$"
      ],
      "pitfalls": [
        "算出 $DF:CD=1:3$ 后直接填 $1:3$，没有看清题目问的是 $DF:FC$（部分比另一部分），不是 $DF:CD$（部分比整体）。",
        "算 $BE$ 时漏加 $EO$，把 $BE$ 错当成 $BO=2x$，会错算出 $DF:CD=1:2$、$DF:FC=1:1$。"
      ],
      "summary": "平行四边形里求对边上的线段比：用对角线中点算出对角线上的线段比，再用平行线构造“8 字形”相似转化到边上，最后注意区分“部分比部分”和“部分比整体”。"
    },
    "17": {
      "answer": "峡谷的宽 $AO$ 为 $100\\text{m}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。测量宽度问题中，常由两个直角和一对对顶角证相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。按对应顶点顺序写出比例式，代入三个已知长度就能求出第四条边的长。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\perp AO$，$DB\\perp AB$",
          "m": "得到一对直角 $\\angle OAC=\\angle DBC=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because AB\\perp AO$，$DB\\perp AB$"
            ]
          ]
        },
        {
          "q": "$DO$ 和 $AB$ 的交点 $C$",
          "m": "两条直线相交于点 $C$，得到一对相等的对顶角 $\\angle ACO=\\angle BCD$。",
          "at": [
            [
              1,
              "$\\because DO$ 与 $AB$ 相交于点 $C$"
            ]
          ]
        },
        {
          "q": "$AC=120\\text{m}$，$CB=60\\text{m}$，$BD=50\\text{m}$",
          "m": "这三条边都在比例式里，代入就能求出 $AO$。",
          "at": [
            [
              2,
              "$\\dfrac{AO}{50}=\\dfrac{120}{60}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "峡谷的宽 $AO$",
          "m": "求出 $AO$ 的长度并带上单位 $\\text{m}$。"
        }
      ],
      "idea": "先用两个直角和一对对顶角证明 $\\triangle AOC\\sim\\triangle BDC$，再用对应边成比例列式求出 $AO$。",
      "steps": [
        {
          "title": "证明 $\\triangle AOC\\sim\\triangle BDC$",
          "work": [
            "$\\because AB\\perp AO$，$DB\\perp AB$",
            "$\\therefore\\angle OAC=\\angle DBC=90^\\circ$（垂直的定义）",
            "$\\because DO$ 与 $AB$ 相交于点 $C$",
            "$\\therefore\\angle ACO=\\angle BCD$（对顶角相等）",
            "$\\therefore\\triangle AOC\\sim\\triangle BDC$（两角分别相等的两个三角形相似）"
          ],
          "why": "$AO$ 在 $\\triangle AOC$ 里，$BD$ 在 $\\triangle BDC$ 里，先证这两个直角三角形相似，就能把未知的 $AO$ 和已知的 $BD$ 联系起来。"
        },
        {
          "title": "列比例式求 $AO$",
          "work": [
            "$\\because\\triangle AOC\\sim\\triangle BDC$",
            "$\\therefore\\dfrac{AO}{BD}=\\dfrac{AC}{BC}$（相似三角形的对应边成比例）",
            "$\\dfrac{AO}{50}=\\dfrac{120}{60}$（代入 $BD=50$，$AC=120$，$BC=60$）",
            "$\\dfrac{AO}{50}=2$（$\\dfrac{120}{60}=2$）",
            "$AO=100$（两边都乘 $50$）",
            "答：峡谷的宽 $AO$ 为 $100\\text{m}$"
          ],
          "why": "按顶点对应顺序，$A$ 对 $B$、$O$ 对 $D$、$C$ 对 $C$，所以 $AO$ 对应 $BD$，$AC$ 对应 $BC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "答：峡谷的宽 $AO$ 为 $100\\text{m}$"
      ],
      "pitfalls": [
        "把比例式左右两边的分子、分母顺序写反，写成 $\\dfrac{AO}{50}=\\dfrac{60}{120}$，会错算成 $AO=25\\text{m}$。题干已知 $AC=120\\text{m}$ 是 $CB=60\\text{m}$ 的 $2$ 倍，所以 $AO$ 应该是 $BD$ 的 $2$ 倍。",
        "解答应用题最后忘记写单位“$\\text{m}$”和“答”。"
      ],
      "summary": "测河宽、测峡谷宽：找两个直角和一对对顶角证“8 字形”相似，再按对应边列比例式求解。"
    },
    "18": {
      "answer": "（1）$x_1=3$，$x_2=1$；（2）$x_1=-2$，$x_2=1$",
      "knowledge": [
        {
          "name": "十字相乘法（因式分解法）解一元二次方程",
          "content": "对于 $x^2+px+q=0$，如果能找到两个数 $a$，$b$，使得 $a+b=p$ 且 $a\\cdot b=q$，就能分解成 $(x+a)(x+b)=0$，进而由 $x+a=0$ 或 $x+b=0$ 求出两个根。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-4x+3=0$",
          "m": "找两个数，积是 $+3$、和是 $-4$，这两个数是 $-1$ 和 $-3$。",
          "at": [
            [
              1,
              "$(x-3)(x-1)=0$"
            ]
          ]
        },
        {
          "q": "$x^2+x-2=0$",
          "m": "找两个数，积是 $-2$、和是 $+1$，这两个数是 $+2$ 和 $-1$。",
          "at": [
            [
              2,
              "$(x+2)(x-1)=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解方程",
          "m": "每小题都要写出两个根 $x_1$ 和 $x_2$。"
        }
      ],
      "idea": "两个方程的二次项系数都是 $1$ 且常数项很小，都适合先因式分解成两个一次因式的乘积，再分别令每个因式为 $0$ 求解。",
      "steps": [
        {
          "title": "（1）用因式分解法解 $x^2-4x+3=0$",
          "work": [
            "$x^2-4x+3=0$",
            "$(-3)\\times(-1)=3$，$(-3)+(-1)=-4$",
            "$(x-3)(x-1)=0$（因式分解）",
            "$x-3=0$ 或 $x-1=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$\\therefore x_1=3$，$x_2=1$（分别移项）"
          ],
          "why": "常数项 $3$ 是正数、一次项系数 $-4$ 是负数，所以拆分出的两个数都是负数。"
        },
        {
          "title": "（2）用因式分解法解 $x^2+x-2=0$",
          "work": [
            "$x^2+x-2=0$",
            "$2\\times(-1)=-2$，$2+(-1)=1$",
            "$(x+2)(x-1)=0$（因式分解）",
            "$x+2=0$ 或 $x-1=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$\\therefore x_1=-2$，$x_2=1$（分别移项）"
          ],
          "why": "常数项 $-2$ 是负数，说明拆分出的两个数一正一负；一次项系数 $+1$ 是正数，说明绝对值大的那个数是正数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore x_1=-2$，$x_2=1$"
      ],
      "check": "把根代回原方程验算：（1）$3^2-4\\times3+3=9-12+3=0$，$1^2-4\\times1+3=1-4+3=0$；（2）$(-2)^2+(-2)-2=4-2-2=0$，$1^2+1-2=0$，全部成立。",
      "pitfalls": [
        "把第（2）问因式分解成 $(x-2)(x+1)=0$，符号正好写反；拆完后一定把括号里的两个常数相加，检查是不是等于一次项系数 $+1$。",
        "写出 $(x+2)(x-1)=0$ 后，不移项直接抄括号里的数，错写成 $x_1=2$，$x_2=-1$。"
      ],
      "summary": "解 $x^2+px+q=0$：先找积为 $q$、和为 $p$ 的两个数写成 $(x+a)(x+b)=0$，再分别令括号等于 $0$ 并移项变号。"
    },
    "19": {
      "answer": "由菱形性质得 $AB=AD=BC=CD$、$\\angle B=\\angle D$，结合 $CE=CF$ 得 $BE=DF$，由 SAS 证得 $\\triangle ABE\\cong\\triangle ADF$，故 $AE=AF$",
      "knowledge": [
        {
          "name": "菱形的性质",
          "content": "菱形的四条边都相等，两组对角分别相等。在菱形 $ABCD$ 中，有 $AB=AD=BC=CD$ 且 $\\angle B=\\angle D$。"
        },
        {
          "name": "全等三角形的判定（SAS）与性质",
          "content": "两边和它们的夹角分别相等的两个三角形全等（SAS）；全等三角形的对应边相等。要证明两条线段相等时，常把这两条线段放进两个三角形里证全等。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "提供四条边相等（$AB=AD=BC=CD$）和一组对角相等（$\\angle B=\\angle D$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ]
          ]
        },
        {
          "q": "$CE=CF$",
          "m": "用相等的边 $BC$、$CD$ 分别减去相等的 $CE$、$CF$，就能得到 $BE=DF$。",
          "at": [
            [
              1,
              "$\\because CE=CF$"
            ]
          ]
        },
        {
          "q": "点 $E$ 在边 $BC$ 上，点 $F$ 在边 $CD$ 上",
          "src": "题图",
          "m": "说明 $BE=BC-CE$，$DF=CD-CF$，且 $AE$ 在 $\\triangle ABE$ 中、$AF$ 在 $\\triangle ADF$ 中。",
          "at": [
            [
              1,
              "$\\because$ 点 $E$ 在边 $BC$ 上，点 $F$ 在边 $CD$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$AE=AF$",
          "m": "证明 $\\triangle ABE\\cong\\triangle ADF$，由对应边相等得出 $AE=AF$。"
        }
      ],
      "idea": "要证 $AE=AF$，把线段 $AE$ 和 $AF$ 放进 $\\triangle ABE$ 和 $\\triangle ADF$ 中，利用菱形的四边相等、对角相等以及等量减等量证出两三角形全等。",
      "steps": [
        {
          "title": "由菱形性质和线段相减得 $BE=DF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AB=AD=BC=CD$，$\\angle B=\\angle D$（菱形的四条边相等，对角相等）",
            "$\\because$ 点 $E$ 在边 $BC$ 上，点 $F$ 在边 $CD$ 上",
            "$\\therefore BE=BC-CE$，$DF=CD-CF$",
            "$\\because CE=CF$，$BC=CD$",
            "$\\therefore BE=DF$（等量减等量，差相等）"
          ],
          "why": "$\\triangle ABE$ 和 $\\triangle ADF$ 已经有一组边 $AB=AD$ 和夹角 $\\angle B=\\angle D$，把 $CE=CF$ 转化成 $BE=DF$ 就凑齐了全等的第三个条件。"
        },
        {
          "title": "证明 $\\triangle ABE\\cong\\triangle ADF$，得出 $AE=AF$",
          "work": [
            "在 $\\triangle ABE$ 和 $\\triangle ADF$ 中：",
            "$AB=AD$（已证）",
            "$\\angle B=\\angle D$（已证）",
            "$BE=DF$（已证）",
            "$\\therefore\\triangle ABE\\cong\\triangle ADF$（SAS）",
            "$\\therefore AE=AF$（全等三角形的对应边相等）"
          ],
          "why": "$\\angle B$ 正好夹在 $AB$ 与 $BE$ 之间，$\\angle D$ 正好夹在 $AD$ 与 $DF$ 之间，满足边角边（SAS）。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AE=AF$（全等三角形的对应边相等）"
      ],
      "pitfalls": [
        "没有看清题图，把点 $E$、$F$ 所在边弄混（题图中 $E$ 在 $BC$ 上、$F$ 在 $CD$ 上），会导致写错三角形的顶点名称。",
        "写全等判定时漏掉三个条件里的夹角 $\\angle B=\\angle D$，或者把全等顶点顺序写错（正确是 $\\triangle ABE\\cong\\triangle ADF$）。"
      ],
      "summary": "菱形里证明两条线段相等：先由菱形写出等边和等角，把已知小线段转化成三角形的边，再用 SAS 证全等。"
    },
    "20": {
      "answer": "$AC=6$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个三角形如果有两组角分别相等，那么这两个三角形相似。小三角形嵌套在大三角形里且共用一个顶角时，公共角是一对相等的角。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。注意反 A 型相似（$DE$ 不平行于 $BC$）中，对应边会左右交叉对应，写比例式必须按顶点对应顺序。"
        }
      ],
      "keys": [
        {
          "q": "$D$，$E$ 分别是 $\\triangle ABC$ 的边 $AB$，$AC$ 上的点",
          "m": "$\\triangle ADE$ 和 $\\triangle ACB$ 共用顶角 $\\angle A$。",
          "at": [
            [
              1,
              "$\\angle A=\\angle A$（公共角）"
            ]
          ]
        },
        {
          "q": "$\\angle AED=\\angle B$",
          "m": "$\\angle AED=\\angle B$ 提供了第二对相等的角，并且说明点 $E$ 对应点 $B$，不是点 $C$。",
          "at": [
            [
              1,
              "$\\angle AED=\\angle B$（已知）"
            ]
          ]
        },
        {
          "q": "$AD=3$，$AB=8$，$AE=4$",
          "m": "三条已知边都在比例式 $\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$ 中，代入即可求 $AC$。",
          "at": [
            [
              2,
              "$\\dfrac{3}{AC}=\\dfrac{4}{8}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $AC$ 的长度",
          "m": "按 $\\triangle ADE\\sim\\triangle ACB$ 的顺序写比例式并解出 $AC$。"
        }
      ],
      "idea": "用已知角 $\\angle AED=\\angle B$ 加上公共角 $\\angle A$ 证明 $\\triangle ADE\\sim\\triangle ACB$，再按对应顶点顺序列比例式求 $AC$。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\sim\\triangle ACB$",
          "work": [
            "在 $\\triangle ADE$ 和 $\\triangle ACB$ 中：",
            "$\\angle AED=\\angle B$（已知）",
            "$\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ADE\\sim\\triangle ACB$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\angle AED$ 等于 $\\angle B$，所以顶点 $E$ 对应顶点 $B$、顶点 $D$ 对应顶点 $C$，写相似记号时必须把 $E$ 和 $B$ 都放在第三个位置。"
        },
        {
          "title": "列比例式求 $AC$",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ACB$",
            "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{3}{AC}=\\dfrac{4}{8}$（代入 $AD=3$，$AE=4$，$AB=8$）",
            "$\\dfrac{3}{AC}=\\dfrac{1}{2}$（把 $\\dfrac{4}{8}$ 约分）",
            "$AC=6$（交叉相乘）"
          ],
          "why": "按 $\\triangle ADE\\sim\\triangle ACB$，前两位 $AD$ 对 $AC$，一三位 $AE$ 对 $AB$，绝不会把对应边写反。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AC=6$"
      ],
      "pitfalls": [
        "习惯性地把同侧的边当成对应边，误写成 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$，会错算成 $AC=\\dfrac{32}{3}$。这里 $DE$ 不平行于 $BC$，$\\angle AED=\\angle B$ 决定了对应边交叉。"
      ],
      "summary": "反 A 型（共角不平行）相似：先看清已知哪两个角相等，按对应顶点写好相似记号，再照着字母位置列比例式。"
    },
    "21": {
      "answer": "$AB=\\dfrac{16}{3}\\text{cm}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。共角且有一条公共边（母子型相似）时，常利用公共角和已知等角证相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。当两个相似三角形共用一条边 $AC$ 时，常出现 $AC^2=AD\\cdot AB$ 这样的关系。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle B=\\angle ACD$",
          "m": "提供一对相等的角，说明点 $B$ 对应点 $C$（在 $\\triangle ACD$ 里是 $\\angle ACD$）。",
          "at": [
            [
              1,
              "$\\angle ACD=\\angle B$（已知）"
            ]
          ]
        },
        {
          "q": "点 $D$ 在边 $AB$ 上，$\\angle A$ 是 $\\triangle ACD$ 与 $\\triangle ABC$ 的公共角",
          "src": "题图",
          "m": "提供第二对相等的角 $\\angle A=\\angle A$，两对角齐了就能证相似。",
          "at": [
            [
              1,
              "$\\angle A=\\angle A$（公共角）"
            ]
          ]
        },
        {
          "q": "$AC=4\\text{cm}$，$AD=3\\text{cm}$",
          "m": "$AC$ 同时是小三角形 $\\triangle ACD$ 的边和大三角形 $\\triangle ABC$ 的边，在比例式里会出现两次。",
          "at": [
            [
              2,
              "$\\dfrac{4}{AB}=\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $AB$ 的长",
          "m": "解出 $AB$ 后记得写单位 $\\text{cm}$。"
        }
      ],
      "idea": "用已知角 $\\angle ACD=\\angle B$ 和公共角 $\\angle A$ 证明 $\\triangle ACD\\sim\\triangle ABC$，再列比例式求出 $AB$。",
      "steps": [
        {
          "title": "证明 $\\triangle ACD\\sim\\triangle ABC$",
          "work": [
            "在 $\\triangle ACD$ 和 $\\triangle ABC$ 中：",
            "$\\angle ACD=\\angle B$（已知）",
            "$\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\triangle ACD$ 的 $\\angle ACD$ 等于 $\\triangle ABC$ 的 $\\angle B$，所以 $A$ 对 $A$、$C$ 对 $B$、$D$ 对 $C$。"
        },
        {
          "title": "列比例式求 $AB$",
          "work": [
            "$\\because\\triangle ACD\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{AB}=\\dfrac{3}{4}$（代入 $AC=4$，$AD=3$）",
            "$3AB=16$（交叉相乘）",
            "$AB=\\dfrac{16}{3}$（$\\text{cm}$）（两边都除以 $3$）"
          ],
          "why": "按 $\\triangle ACD\\sim\\triangle ABC$，一二位 $AC$ 对 $AB$，一三位 $AD$ 对 $AC$，恰好只有 $AB$ 是未知数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AB=\\dfrac{16}{3}$（$\\text{cm}$）"
      ],
      "check": "点 $D$ 在线段 $AB$ 上，算出的 $AB=\\dfrac{16}{3}>\\dfrac{9}{3}=3=AD$，且 $AC^2=16$，$AD\\cdot AB=3\\times\\dfrac{16}{3}=16$，符合比例关系。",
      "pitfalls": [
        "把共用边 $AC$ 当成自己和自己对应，以为相似比是 $1$，找不到比例式。$AC$ 在小三角形里对的是 $\\angle ADC$，在大三角形里对的是 $\\angle B$，不是对应边。",
        "最终结果忘记写单位 $\\text{cm}$。"
      ],
      "summary": "母子型相似（一大一小共用一角一边）：按等角对齐顶点写出相似，公共边会出现在比例式的一分子和另一分母上。"
    },
    "22": {
      "answer": "$DE=\\dfrac{3}{2}$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "两个三角形如果有两组边的比相等，并且这两组边的夹角相等，那么这两个三角形相似。当题目给出两组边的倍数关系和一对相等的小角时，常把公共角加上（或减去）凑出夹角相等。"
        }
      ],
      "keys": [
        {
          "q": "$AB=2AD$，$AC=2AE$",
          "m": "得到两组边的比相等：$\\dfrac{AD}{AB}=\\dfrac{AE}{AC}=\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "$\\because AB=2AD$，$AC=2AE$"
            ]
          ]
        },
        {
          "q": "$\\angle BAD=\\angle CAE$",
          "m": "这两个角还不是 $\\triangle ADE$ 和 $\\triangle ABC$ 的内角，两边同时加上中间的 $\\angle BAE$ 就得到夹角 $\\angle DAE=\\angle BAC$。",
          "at": [
            [
              2,
              "$\\because\\angle BAD=\\angle CAE$"
            ]
          ]
        },
        {
          "q": "射线 $AB$、$AE$ 夹在射线 $AD$ 与 $AC$ 之间，$\\angle BAE$ 是公共部分",
          "src": "题图",
          "m": "从图上看清射线顺序，才能确定是把 $\\angle BAE$ 加在两个等角上，而不是相减。",
          "at": [
            [
              2,
              "$\\therefore\\angle BAD+\\angle BAE=\\angle CAE+\\angle BAE$"
            ]
          ]
        },
        {
          "q": "$BC=3$",
          "m": "$BC$ 与要求的 $DE$ 是对应边，代入相似比 $\\dfrac{1}{2}$ 就能求出 $DE$。",
          "at": [
            [
              3,
              "$\\dfrac{DE}{3}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $DE$ 的长",
          "m": "由相似三角形对应边成比例算出 $DE$。"
        }
      ],
      "idea": "把两组倍长关系写成边的比相等，再把已知等角各加上 $\\angle BAE$ 凑出夹角相等，证出 $\\triangle ADE\\sim\\triangle ABC$ 后用相似比求 $DE$。",
      "steps": [
        {
          "title": "由倍长关系写出两组边的比",
          "work": [
            "$\\because AB=2AD$，$AC=2AE$",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{1}{2}$，$\\dfrac{AE}{AC}=\\dfrac{1}{2}$（等式两边分别除以 $2AB$ 和 $2AC$）",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{AE}{AC}=\\dfrac{1}{2}$"
          ],
          "why": "要把 $DE$ 和 $BC$ 联系起来，先看包含线段 $DE$ 和 $BC$ 的 $\\triangle ADE$ 和 $\\triangle ABC$ 是否有两组边成比例。"
        },
        {
          "title": "凑出夹角相等并证明相似",
          "work": [
            "$\\because\\angle BAD=\\angle CAE$",
            "$\\therefore\\angle BAD+\\angle BAE=\\angle CAE+\\angle BAE$（等式两边同时加上 $\\angle BAE$）",
            "即 $\\angle DAE=\\angle BAC$",
            "在 $\\triangle ADE$ 和 $\\triangle ABC$ 中：",
            "$\\dfrac{AD}{AB}=\\dfrac{AE}{AC}=\\dfrac{1}{2}$，$\\angle DAE=\\angle BAC$",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "$\\angle DAE$ 是 $AD$ 与 $AE$ 的夹角，$\\angle BAC$ 是 $AB$ 与 $AC$ 的夹角，加上中间的公共角 $\\angle BAE$ 恰好凑成这对夹角。"
        },
        {
          "title": "由相似比求 $DE$",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\dfrac{DE}{3}=\\dfrac{1}{2}$（代入 $BC=3$）",
            "$DE=\\dfrac{3}{2}$（两边都乘 $3$）"
          ],
          "why": "相似比已经是 $\\dfrac{1}{2}$，直接乘 $BC$ 的长就是 $DE$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$DE=\\dfrac{3}{2}$"
      ],
      "pitfalls": [
        "把相似比用反，误写成 $DE=2BC=6$。条件是 $AB=2AD$，大三角形 $\\triangle ABC$ 的边是小三角形 $\\triangle ADE$ 对应边的 $2$ 倍，所以 $DE$ 是 $BC$ 的一半。"
      ],
      "summary": "共顶点的旋转型相似：先看已知的两组边是否成比例，再通过同加或同减中间公共角证夹角相等。"
    },
    "23": {
      "answer": "$CE=\\dfrac{2}{3}$",
      "knowledge": [
        {
          "name": "等边三角形的性质",
          "content": "等边三角形的三条边都相等，三个内角都是 $60^\\circ$。已知等边三角形的一条边长，其余两条边和三个角就全部知道了。"
        },
        {
          "name": "三角形的外角性质（一线三等角模型）",
          "content": "三角形的一个外角等于与它不相邻的两个内角的和。当一条直线上出现三个 $60^\\circ$ 角（这里是 $\\angle B=\\angle ADE=\\angle C=60^\\circ$）时，用外角相等能迅速推出另一对角相等，从而证相似。"
        }
      ],
      "keys": [
        {
          "q": "等边 $\\triangle ABC$",
          "m": "得到 $BC=AB=3$ 和 $\\angle B=\\angle C=60^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是等边三角形"
            ]
          ]
        },
        {
          "q": "$\\angle ADE=60^\\circ$",
          "m": "边 $BC$ 上出现了 $\\angle B$、$\\angle ADE$、$\\angle C$ 三个 $60^\\circ$ 角，用外角 $\\angle ADC$ 当桥梁可证 $\\angle BAD=\\angle CDE$。",
          "at": [
            [
              2,
              "$\\because\\angle B=60^\\circ$，$\\angle ADE=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB=3$，$BD=1$",
          "m": "结合 $BC=3$ 算出 $DC=BC-BD=2$，两个相似三角形的三条边都已知。",
          "at": [
            [
              1,
              "$\\therefore DC=BC-BD=3-1=2$"
            ],
            [
              3,
              "$\\dfrac{3}{2}=\\dfrac{1}{CE}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $CE$ 的长",
          "m": "由 $\\triangle ABD\\sim\\triangle DCE$ 列比例式求 $CE$。"
        }
      ],
      "idea": "先由等边三角形算出 $DC=2$ 和 $\\angle B=\\angle C=60^\\circ$，再利用外角 $\\angle ADC$ 证明 $\\angle BAD=\\angle CDE$，从而证得 $\\triangle ABD\\sim\\triangle DCE$，列比例式求 $CE$。",
      "steps": [
        {
          "title": "由等边三角形求 $DC$ 和 $60^\\circ$ 角",
          "work": [
            "$\\because\\triangle ABC$ 是等边三角形，$AB=3$",
            "$\\therefore BC=AB=3$，$\\angle B=\\angle C=60^\\circ$（等边三角形的三条边相等，三个内角都是 $60^\\circ$）",
            "$\\because$ 点 $D$ 在边 $BC$ 上，$BD=1$",
            "$\\therefore DC=BC-BD=3-1=2$"
          ],
          "why": "要求的 $CE$ 在 $\\triangle DCE$ 里，先把 $\\triangle DCE$ 里能求的边 $DC$ 和角 $\\angle C$ 写出来。"
        },
        {
          "title": "利用外角证明 $\\triangle ABD\\sim\\triangle DCE$",
          "work": [
            "$\\because\\angle ADC$ 是 $\\triangle ABD$ 的外角",
            "$\\therefore\\angle ADC=\\angle B+\\angle BAD$（三角形的外角等于与它不相邻的两个内角的和）",
            "又 $\\angle ADC=\\angle ADE+\\angle CDE$（点 $E$ 在 $\\angle ADC$ 的内部）",
            "$\\therefore\\angle B+\\angle BAD=\\angle ADE+\\angle CDE$（等量代换）",
            "$\\because\\angle B=60^\\circ$，$\\angle ADE=60^\\circ$",
            "$\\therefore\\angle BAD=\\angle CDE$（等式两边同时减去 $60^\\circ$）",
            "在 $\\triangle ABD$ 和 $\\triangle DCE$ 中：",
            "$\\angle B=\\angle C=60^\\circ$，$\\angle BAD=\\angle CDE$",
            "$\\therefore\\triangle ABD\\sim\\triangle DCE$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\angle ADC$ 既能写成 $\\angle B+\\angle BAD$，又能拆成 $\\angle ADE+\\angle CDE$，两头都含 $60^\\circ$，减掉 $60^\\circ$ 就得到另一对相等的角。"
        },
        {
          "title": "列比例式求 $CE$",
          "work": [
            "$\\because\\triangle ABD\\sim\\triangle DCE$",
            "$\\therefore\\dfrac{AB}{DC}=\\dfrac{BD}{CE}$（相似三角形的对应边成比例）",
            "$\\dfrac{3}{2}=\\dfrac{1}{CE}$（代入 $AB=3$，$DC=2$，$BD=1$）",
            "$3CE=2$（交叉相乘）",
            "$CE=\\dfrac{2}{3}$（两边都除以 $3$）"
          ],
          "why": "按 $\\triangle ABD\\sim\\triangle DCE$，点 $A$ 对点 $D$、点 $B$ 对点 $C$、点 $D$ 对点 $E$，所以 $AB$ 对 $DC$，$BD$ 对 $CE$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$CE=\\dfrac{2}{3}$"
      ],
      "pitfalls": [
        "把相似对应顺序写错成 $\\triangle ABD\\sim\\triangle ECD$，列成 $\\dfrac{AB}{EC}=\\dfrac{BD}{CD}$，会错算成 $CE=6$（比边长 $AC=3$ 还长，不可能）。",
        "用外角证明 $\\angle BAD=\\angle CDE$ 时，忘记把 $\\angle ADC$ 拆成 $\\angle ADE+\\angle CDE$，或者忘记先算 $DC=3-1=2$。"
      ],
      "summary": "边上出现三个相等的角（一线三等角，如三个 $60^\\circ$）：用中间的外角作桥梁去掉等角，证出左右两个三角形相似，再按顶点对应顺序求边长。"
    },
    "24": {
      "answer": "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{1}{6}$",
      "knowledge": [
        {
          "name": "等可能事件的概率公式",
          "content": "试验共有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果时，$P(A)=\\dfrac{m}{n}$。"
        },
        {
          "name": "不放回抽取的列表法",
          "content": "从 $n$ 张卡片中不放回地依次抽两张，第一次有 $n$ 种结果，第二次不能抽到同一张，只有 $n-1$ 种结果，总结果数是 $n(n-1)$ 种。列表时要把主对角线（两次相同的格）划掉。"
        }
      ],
      "keys": [
        {
          "q": "共享出行、共享服务、共享物品、共享知识，制成编号为 $A$、$B$、$C$、$D$ 的四张卡片",
          "m": "对应关系是：$A$ 共享出行，$B$ 共享服务，$C$ 共享物品，$D$ 共享知识，共 $4$ 张卡片。",
          "at": [
            [
              1,
              "共有 $4$ 种等可能的结果，其中是“共享服务”（$B$）的有 $1$ 种"
            ],
            [
              2,
              "抽到的两张卡片恰好是“共享出行”（$A$）和“共享知识”（$D$）的结果有 $(A,D)$，$(D,A)$，共 $2$ 种"
            ]
          ]
        },
        {
          "q": "除字母和内容外，其余完全相同",
          "m": "每张卡片被抽到的机会相等，才能用结果数相除求概率。",
          "at": [
            [
              1,
              "共有 $4$ 种等可能的结果"
            ],
            [
              2,
              "共有 $12$ 种等可能的结果"
            ]
          ]
        },
        {
          "q": "（不放回）",
          "m": "极易看漏：第一次抽出的卡片不放回，第二次不能再抽到同一张，所以表格主对角线没有结果，总数是 $12$ 种而不是 $16$ 种。",
          "at": [
            [
              2,
              "第一次有 $4$ 种结果，不放回，第二次从余下的 $3$ 张中抽，有 $3$ 种结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "恰好是“共享出行”和“共享知识”的概率",
          "m": "注意没有要求先后顺序，$(A,D)$ 和 $(D,A)$ 都算符合。"
        }
      ],
      "idea": "第（1）问直接用 $1$ 除以 $4$。第（2）问注意“不放回”，列表划掉主对角线得到 $12$ 种结果，再数出 $(A,D)$ 和 $(D,A)$ 两种结果相除。",
      "steps": [
        {
          "title": "（1）求随机抽一张是“共享服务”的概率",
          "work": [
            "四张卡片除字母和内容外完全相同，随机抽一张共有 $4$ 种等可能的结果，其中是“共享服务”（$B$）的有 $1$ 种",
            "$\\therefore P(\\text{抽到“共享服务”})=\\dfrac{1}{4}$"
          ],
          "why": "四张卡片里只有编号 $B$ 是“共享服务”。"
        },
        {
          "title": "（2）列表求不放回抽两张的概率",
          "work": [
            "第一次有 $4$ 种结果，不放回，第二次从余下的 $3$ 张中抽，有 $3$ 种结果，列表见图解",
            "由表格可知，共有 $12$ 种等可能的结果",
            "抽到的两张卡片恰好是“共享出行”（$A$）和“共享知识”（$D$）的结果有 $(A,D)$，$(D,A)$，共 $2$ 种（图中红色填充格）",
            "$\\therefore P(\\text{恰好是“共享出行”和“共享知识”})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
          ],
          "why": "题目要求抽到的两张卡片是“共享出行”和“共享知识”，没有规定哪张先抽，所以 $(A,D)$ 和 $(D,A)$ 都要数进去。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore P(\\text{恰好是“共享出行”和“共享知识”})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 432 222\"><rect x=\"344\" y=\"58\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"116\" y=\"172\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"12\" x2=\"116\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"192\" y1=\"12\" x2=\"192\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"268\" y1=\"12\" x2=\"268\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"344\" y1=\"12\" x2=\"344\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"420\" y1=\"12\" x2=\"420\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"420\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"58\" x2=\"420\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"96\" x2=\"420\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"134\" x2=\"420\" y2=\"134\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"172\" x2=\"420\" y2=\"172\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"210\" x2=\"420\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"116\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"111\" y=\"30\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"18\" y=\"52\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一次</text><text x=\"154\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"64\" y=\"83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"230\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"64\" y=\"121\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"306\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"64\" y=\"159\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"382\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"64\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"154\" y=\"83\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text><text x=\"230\" y=\"83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"306\" y=\"83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"382\" y=\"83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(A, D)</text><text x=\"154\" y=\"121\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"230\" y=\"121\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text><text x=\"306\" y=\"121\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"382\" y=\"121\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"154\" y=\"159\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"230\" y=\"159\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"306\" y=\"159\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text><text x=\"382\" y=\"159\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"154\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(D, A)</text><text x=\"230\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"306\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"382\" y=\"197\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text></svg>",
          "caption": "第（2）问不放回抽取两张卡片的列表（主对角线“—”表示不放回不能重复）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "恰好是“共享出行”（$A$）和“共享知识”（$D$）的 $2$ 种结果"
            }
          ]
        }
      ],
      "pitfalls": [
        "漏看“不放回”，把 $(A,A)$，$(B,B)$，$(C,C)$，$(D,D)$ 也算进去，总数误算成 $16$，会错算成 $\\dfrac{2}{16}=\\dfrac{1}{8}$。",
        "只数了 $(A,D)$ 而漏掉了 $(D,A)$，会错算成 $\\dfrac{1}{12}$。"
      ],
      "summary": "两步抽卡片求概率：动笔前先圈出“放回”还是“不放回”，不放回列表必须把对角线划掉，再数清楚先后顺序是否都要算。"
    },
    "25": {
      "answer": "经过 $4$ 秒或 $\\dfrac{8}{5}$ 秒",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "两个三角形共用一个角（这里是 $\\angle C$）时，只要夹这个角的两条边对应成比例，两个三角形就相似。"
        },
        {
          "name": "相似三角形的分类讨论",
          "content": "题目用汉字写“$\\triangle PQC$ 和 $\\triangle ABC$ 相似”（没有用符号“$\\sim$”）时，顶点的对应关系没有固定；固定公共角 $\\angle C$ 对 $\\angle C$ 后，另两个顶点有两种对应方式，必须分两种情况分别求解。"
        }
      ],
      "keys": [
        {
          "q": "$AC=8$ 厘米，$BC=16$ 厘米",
          "m": "给出了大三角形夹 $\\angle C$ 的两条边长，也决定了两动点到达终点的时间都是 $8$ 秒。",
          "at": [
            [
              1,
              "$PC=AC-AP=8-t$"
            ],
            [
              1,
              "点 $P$ 到点 $C$ 需 $8\\div1=8$ 秒，点 $Q$ 到点 $B$ 需 $16\\div2=8$ 秒"
            ]
          ]
        },
        {
          "q": "点 $P$ 从点 $A$ 出发，沿着 $AC$ 边向点 $C$ 以 $1$ 厘米/秒的速度运动",
          "m": "经过 $t$ 秒，$AP=t$，注意 $PC$ 是剩下的那一段 $8-t$，不是 $t$。",
          "at": [
            [
              1,
              "$AP=t$（厘米），$PC=AC-AP=8-t$（厘米）"
            ]
          ]
        },
        {
          "q": "点 $Q$ 从点 $C$ 出发，沿着 $CB$ 边向点 $B$ 以 $2$ 厘米/秒的速度运动",
          "m": "经过 $t$ 秒，$CQ=2t$。",
          "at": [
            [
              1,
              "$CQ=2t$（厘米）"
            ]
          ]
        },
        {
          "q": "$\\triangle PQC$ 和 $\\triangle ABC$ 相似",
          "m": "易看漏：这里用汉字“和……相似”，没有固定点 $P$ 对点 $A$，必须分 $\\triangle PQC\\sim\\triangle ABC$ 和 $\\triangle PQC\\sim\\triangle BAC$ 两种情况讨论。",
          "at": [
            [
              2,
              "情况①：当 $\\triangle PQC\\sim\\triangle ABC$ 时"
            ],
            [
              3,
              "情况②：当 $\\triangle PQC\\sim\\triangle BAC$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "经过几秒",
          "m": "算出每种情况的 $t$，并检查是否在 $0<t<8$ 的范围内。"
        }
      ],
      "idea": "设经过 $t$ 秒（$0<t<8$），用 $t$ 表示夹公共角 $\\angle C$ 的两边 $PC$ 和 $CQ$；因为对应顶点未固定，分 $\\triangle PQC\\sim\\triangle ABC$ 和 $\\triangle PQC\\sim\\triangle BAC$ 两种情况列比例方程求解并检验。",
      "steps": [
        {
          "title": "用 $t$ 表示 $PC$，$CQ$ 并确定 $t$ 的范围",
          "work": [
            "设经过 $t$ 秒 $\\triangle PQC$ 和 $\\triangle ABC$ 相似",
            "点 $P$ 到点 $C$ 需 $8\\div1=8$ 秒，点 $Q$ 到点 $B$ 需 $16\\div2=8$ 秒",
            "要构成 $\\triangle PQC$，点 $P$ 和点 $Q$ 都不能与点 $C$ 重合，$\\therefore 0<t<8$",
            "$AP=t$（厘米），$PC=AC-AP=8-t$（厘米），$CQ=2t$（厘米）",
            "在 $\\triangle PQC$ 和 $\\triangle ABC$ 中，$\\angle C=\\angle C$（公共角）"
          ],
          "why": "先写清动点构成的边长和取值范围，才能避免把 $AP$ 错当成 $PC$，并检验最后解出的 $t$ 是否合题意。"
        },
        {
          "title": "情况①：$\\triangle PQC\\sim\\triangle ABC$（$P$ 对 $A$，$Q$ 对 $B$）",
          "work": [
            "情况①：当 $\\triangle PQC\\sim\\triangle ABC$ 时（第一幅图中红色虚线 $PQ$ 与 $AB$ 平行）",
            "$\\because\\angle C$ 是公共角，只需夹 $\\angle C$ 的两边对应成比例，即 $\\dfrac{PC}{AC}=\\dfrac{CQ}{BC}$（两边成比例且夹角相等的两个三角形相似）",
            "$\\dfrac{8-t}{8}=\\dfrac{2t}{16}$（代入 $PC=8-t$，$AC=8$，$CQ=2t$，$BC=16$）",
            "$\\dfrac{8-t}{8}=\\dfrac{t}{8}$（把 $\\dfrac{2t}{16}$ 约分）",
            "$8-t=t$（两边都乘 $8$）",
            "$2t=8$（移项、合并同类项）",
            "$t=4$（两边都除以 $2$）",
            "$0<4<8$，符合题意"
          ],
          "why": "公共角 $\\angle C$ 固定对应 $\\angle C$，第一种对应是 $PC$ 对 $AC$、$CQ$ 对 $BC$。"
        },
        {
          "title": "情况②：$\\triangle PQC\\sim\\triangle BAC$（$P$ 对 $B$，$Q$ 对 $A$）",
          "work": [
            "情况②：当 $\\triangle PQC\\sim\\triangle BAC$ 时（第二幅图中蓝色虚线 $PQ$）",
            "$\\because\\angle C$ 是公共角，只需夹 $\\angle C$ 的两边对应成比例，即 $\\dfrac{PC}{BC}=\\dfrac{CQ}{AC}$（两边成比例且夹角相等的两个三角形相似）",
            "$\\dfrac{8-t}{16}=\\dfrac{2t}{8}$（代入 $PC=8-t$，$BC=16$，$CQ=2t$，$AC=8$）",
            "$8(8-t)=32t$（交叉相乘）",
            "$64-8t=32t$（去括号）",
            "$40t=64$（移项、合并同类项）",
            "$t=\\dfrac{64}{40}=\\dfrac{8}{5}$（两边都除以 $40$ 并约分）",
            "$0<\\dfrac{8}{5}<8$，符合题意",
            "答：经过 $4$ 秒或 $\\dfrac{8}{5}$ 秒时，$\\triangle PQC$ 和 $\\triangle ABC$ 相似"
          ],
          "why": "第二种对应把另两个顶点互换，让 $PC$ 对 $BC$、$CQ$ 对 $AC$，再解一次比例方程。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "答：经过 $4$ 秒或 $\\dfrac{8}{5}$ 秒时，$\\triangle PQC$ 和 $\\triangle ABC$ 相似"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 200.38\"><polygon points=\"122.61,47.79 85.61,103.1 243.66,103.1\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"48.62,158.42 364.71,158.42 122.61,47.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85.61\" y1=\"103.1\" x2=\"243.66\" y2=\"103.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M94.51,89.8 A16,16 0 0,1 101.61,103.1\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M58.62,143.46 A18,18 0 0,1 66.62,158.42\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"48.62\" cy=\"158.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.62\" y=\"172.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"364.71\" cy=\"158.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.71\" y=\"172.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"122.61\" cy=\"47.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.61\" y=\"37.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"85.61\" cy=\"103.1\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"67.61\" y=\"105.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"243.66\" cy=\"103.1\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"250.66\" y=\"97.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"86.11\" y=\"77.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"188.13\" y=\"69.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">8</text></svg>",
          "caption": "情况①：$t=4$ 时，$\\triangle PQC\\sim\\triangle ABC$（$PQ\\parallel AB$）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$t=4$ 时的位置 $PQ$ 及阴影 $\\triangle PQC$（$CP=4$，$CQ=8$）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "对应相等的角：$\\angle CPQ=\\angle A$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 200.38\"><polygon points=\"122.61,47.79 63.42,136.29 171.03,69.91\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"48.62,158.42 364.71,158.42 122.61,47.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.42\" y1=\"136.29\" x2=\"171.03\" y2=\"69.91\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M157.41,78.31 A16,16 0 0,1 156.47,63.26\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M58.62,143.46 A18,18 0 0,1 66.62,158.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"48.62\" cy=\"158.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.62\" y=\"172.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"364.71\" cy=\"158.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.71\" y=\"172.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"122.61\" cy=\"47.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.61\" y=\"37.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"63.42\" cy=\"136.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"45.42\" y=\"136.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"171.03\" cy=\"69.91\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"178.03\" y=\"63.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text><text x=\"58\" y=\"88\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">6.4</text><text x=\"152.82\" y=\"51.85\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3.2</text></svg>",
          "caption": "情况②：$t=\\dfrac{8}{5}$ 时，$\\triangle PQC\\sim\\triangle BAC$（$P$ 对 $B$，$Q$ 对 $A$）",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$t=\\dfrac{8}{5}$ 时的位置 $PQ$ 及阴影 $\\triangle PQC$（$CP=6.4$，$CQ=3.2$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "对应相等的角：$\\angle CQP=\\angle A$"
            }
          ]
        }
      ],
      "check": "分别代回验算：$t=4$ 时 $PC=4$，$CQ=8$，$\\dfrac{PC}{AC}=\\dfrac{4}{8}=\\dfrac{1}{2}$，$\\dfrac{CQ}{BC}=\\dfrac{8}{16}=\\dfrac{1}{2}$，比相等；$t=\\dfrac{8}{5}=1.6$ 时 $PC=6.4$，$CQ=3.2$，$\\dfrac{PC}{BC}=\\dfrac{6.4}{16}=\\dfrac{2}{5}$，$\\dfrac{CQ}{AC}=\\dfrac{3.2}{8}=\\dfrac{2}{5}$，比也相等。",
      "pitfalls": [
        "只算了 $PQ\\parallel AB$ 的第一种情况 $t=4$，漏掉顶点互换的第二种情况 $t=\\dfrac{8}{5}$。",
        "把点 $P$ 走过的路程 $AP=t$ 直接错当成 $PC=t$ 来列比例，忘了点 $P$ 是从点 $A$ 向点 $C$ 运动，$PC=8-t$。"
      ],
      "summary": "双动点共角相似题：先用 $t$ 准确表示夹公共角的两条边并写清 $t$ 的范围，看到“和……相似”务必按两种对应关系分别列方程。"
    },
    "26": {
      "answer": "（1）$\\dfrac{\\sqrt{10}}{3}$；（2）无变化（始终为 $\\dfrac{\\sqrt{10}}{3}$）；（3）$\\sqrt{31}+1$ 或 $\\sqrt{31}-1$",
      "knowledge": [
        {
          "name": "三角形的中位线定理",
          "content": "连接三角形两边中点的线段叫作三角形的中位线，三角形的中位线平行于第三边，并且等于第三边的一半。本题中 $DE$ 是 $\\triangle ABC$ 的中位线，因此 $DE\\parallel AB$ 且 $DE=\\dfrac{1}{2}AB=1$。"
        },
        {
          "name": "旋转的性质",
          "content": "图形旋转前后全等，对应边相等、对应角相等，对应点到旋转中心的距离不变。旋转不改变 $\\triangle EDC$ 的边长和内角。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似（手拉手相似）",
          "content": "两个相似三角形共用一个顶点并绕该顶点旋转时，连接两对对应顶点得到的两个新三角形（本题中的 $\\triangle ACE$ 与 $\\triangle BCD$）也相似，对应边之比保持不变。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle B=90^\\circ$，$AB=2$，$BC=6$",
          "m": "由勾股定理算出 $AC=2\\sqrt{10}$，且在图①里由 $DE\\parallel AB$ 得到 $\\angle EDC=\\angle B=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\angle B=90^\\circ$，$AB=2$，$BC=6$"
            ],
            [
              4,
              "$\\because DE\\parallel AB$，$\\angle B=90^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $D$，$E$ 分别是边 $BC$，$AC$ 的中点",
          "m": "既给出 $BD=CD=3$、$AE=CE=\\sqrt{10}$，又说明 $DE$ 是中位线，$DE=\\dfrac{1}{2}AB=1$ 且 $DE\\parallel AB$。",
          "at": [
            [
              1,
              "$\\because$ 点 $D$，$E$ 分别是边 $BC$，$AC$ 的中点"
            ],
            [
              4,
              "$\\because$ 点 $D$，$E$ 分别是边 $BC$，$AC$ 的中点"
            ]
          ]
        },
        {
          "q": "将 $\\triangle EDC$ 绕点 $C$ 顺时针方向旋转",
          "m": "旋转后 $CD=3$、$CE=\\sqrt{10}$、$DE=1$、$\\angle DCE=\\angle BCA$、$\\angle EDC=90^\\circ$ 都不变。",
          "at": [
            [
              2,
              "由旋转的性质得 $CE=\\sqrt{10}$，$CD=3$，$\\angle DCE=\\angle BCA$"
            ],
            [
              4,
              "由旋转的性质得，在图③和图④中都有 $CD=3$，$DE=1$，$\\angle EDC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$A$，$D$，$E$ 三点共线",
          "m": "共线使 $\\angle ADC=90^\\circ$，可在 $\\mathrm{Rt}\\triangle ADC$ 中用勾股定理求出 $AD=\\sqrt{31}$，再按图③、图④分加减 $DE$ 两种情况。",
          "at": [
            [
              5,
              "在图③中，点 $D$ 在线段 $AE$ 上"
            ],
            [
              5,
              "在图④中，点 $E$ 在线段 $AD$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "直接写出线段 $AE$ 的长",
          "m": "图③和图④对应两个答案，都要写出来。"
        }
      ],
      "idea": "第（1）问用勾股定理求 $AC$ 再除以 $2$ 得 $AE$，与 $BD$ 作比。第（2）问旋转后在图②中把 $AE$、$BD$ 放进 $\\triangle ACE$ 与 $\\triangle BCD$，用两边成比例且夹角相等证相似。第（3）问先由中位线得 $\\angle EDC=90^\\circ$ 和 $DE=1$，共线时用勾股定理求 $AD$，再按点 $D$ 与点 $E$ 的顺序分别加减 $DE$。",
      "steps": [
        {
          "title": "（1）当 $\\alpha=0^\\circ$ 时，求 $\\dfrac{AE}{BD}$",
          "work": [
            "$\\because\\angle B=90^\\circ$，$AB=2$，$BC=6$",
            "$\\therefore AC=\\sqrt{AB^2+BC^2}=\\sqrt{2^2+6^2}=\\sqrt{40}=2\\sqrt{10}$（勾股定理）",
            "$\\because$ 点 $D$，$E$ 分别是边 $BC$，$AC$ 的中点",
            "$\\therefore BD=CD=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times6=3$，$AE=CE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times2\\sqrt{10}=\\sqrt{10}$（中点的定义）",
            "$\\therefore\\dfrac{AE}{BD}=\\dfrac{\\sqrt{10}}{3}$"
          ],
          "why": "先用勾股定理求出斜边 $AC$，再由中点算出 $AE$ 和 $BD$ 的长，直接作比。"
        },
        {
          "title": "（2）图②中证明 $\\triangle ACE\\sim\\triangle BCD$",
          "work": [
            "当 $0^\\circ\\le\\alpha<360^\\circ$ 时，$\\dfrac{AE}{BD}$ 的大小无变化（始终为 $\\dfrac{\\sqrt{10}}{3}$）",
            "在图②中，由旋转的性质得 $CE=\\sqrt{10}$，$CD=3$，$\\angle DCE=\\angle BCA$",
            "$\\because AC=2\\sqrt{10}$，$BC=6$",
            "$\\therefore\\dfrac{CA}{CB}=\\dfrac{2\\sqrt{10}}{6}=\\dfrac{\\sqrt{10}}{3}$，$\\dfrac{CE}{CD}=\\dfrac{\\sqrt{10}}{3}$",
            "$\\therefore\\dfrac{CA}{CB}=\\dfrac{CE}{CD}$",
            "$\\because\\angle DCE=\\angle BCA$",
            "$\\therefore\\angle DCE+\\angle ACD=\\angle BCA+\\angle ACD$（图②中两边同时加上 $\\angle ACD$）",
            "即 $\\angle ACE=\\angle BCD$（第一幅图中绿色弧线标出）",
            "$\\therefore\\triangle ACE\\sim\\triangle BCD$（两边成比例且夹角相等的两个三角形相似，第一幅图中红色与蓝色阴影三角形）"
          ],
          "why": "要证明线段比 $\\dfrac{AE}{BD}$ 不变，就把 $AE$ 和 $BD$ 分别放进共用顶点 $C$ 的 $\\triangle ACE$ 和 $\\triangle BCD$ 里证相似。"
        },
        {
          "title": "（2）由相似得出 $\\dfrac{AE}{BD}$ 不变",
          "work": [
            "$\\because\\triangle ACE\\sim\\triangle BCD$",
            "$\\therefore\\dfrac{AE}{BD}=\\dfrac{CA}{CB}=\\dfrac{\\sqrt{10}}{3}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{AE}{BD}$ 的大小无变化，始终等于 $\\dfrac{\\sqrt{10}}{3}$"
          ],
          "why": "两三角形的相似比只取决于不动的边 $CA$ 和 $CB$，所以旋转过程中比值始终不变。"
        },
        {
          "title": "（3）求旋转后 $DE$ 的长和 $\\angle EDC$ 的度数",
          "work": [
            "在图①中，$\\because$ 点 $D$，$E$ 分别是边 $BC$，$AC$ 的中点",
            "$\\therefore DE$ 是 $\\triangle ABC$ 的中位线（三角形中位线的定义）",
            "$\\therefore DE\\parallel AB$，$DE=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times2=1$（三角形的中位线平行于第三边，并且等于第三边的一半）",
            "$\\because DE\\parallel AB$，$\\angle B=90^\\circ$",
            "$\\therefore\\angle EDC=\\angle B=90^\\circ$（两直线平行，同位角相等）",
            "由旋转的性质得，在图③和图④中都有 $CD=3$，$DE=1$，$\\angle EDC=90^\\circ$"
          ],
          "why": "要求 $A$，$D$，$E$ 共线时的 $AE$，必须先知道 $DE$ 的长度以及 $\\angle EDC$ 是直角。"
        },
        {
          "title": "（3）分图③和图④两种情况求 $AE$",
          "work": [
            "在图③中，点 $D$ 在线段 $AE$ 上，$\\because\\angle EDC=90^\\circ$，$\\therefore\\angle ADC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$，第二幅图上方红色直角）",
            "在图④中，点 $E$ 在线段 $AD$ 上，$\\angle ADC=\\angle EDC=90^\\circ$（第二幅图下方红色直角）",
            "两种情况都在 $\\mathrm{Rt}\\triangle ADC$（第二幅图中橙色阴影三角形）中，$AC=2\\sqrt{10}$，$CD=3$",
            "$\\therefore AD=\\sqrt{AC^2-CD^2}=\\sqrt{(2\\sqrt{10})^2-3^2}=\\sqrt{40-9}=\\sqrt{31}$（勾股定理）",
            "图③中，点 $D$ 在 $A$，$E$ 之间，$AE=AD+DE=\\sqrt{31}+1$（第二幅图上方蓝色短线标出 $DE=1$）",
            "图④中，点 $E$ 在 $A$，$D$ 之间，$AE=AD-DE=\\sqrt{31}-1$（第二幅图下方蓝色短线标出 $DE=1$）",
            "$\\therefore$ 线段 $AE$ 的长为 $\\sqrt{31}+1$ 或 $\\sqrt{31}-1$"
          ],
          "why": "两种共线位置里直角三角形 $ADC$ 的斜边 $AC$ 和直角边 $CD$ 完全相同，算出 $AD=\\sqrt{31}$ 后，再根据 $D$，$E$ 谁在中间分别加或减 $DE=1$。"
        }
      ],
      "crux": 2,
      "end": [
        5,
        "$\\therefore$ 线段 $AE$ 的长为 $\\sqrt{31}+1$ 或 $\\sqrt{31}-1$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 247.24\"><polygon points=\"57.57,88.05 362.43,189.68 283.15,49.92\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"57.57,189.68 362.43,189.68 249.15,87.68\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"57.57,88.05 57.57,189.68 362.43,189.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"362.43,189.68 249.15,87.68 283.15,49.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.57\" y1=\"88.05\" x2=\"283.15\" y2=\"49.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.57\" y1=\"189.68\" x2=\"249.15\" y2=\"87.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"57.57,180.68 66.57,180.68 66.57,189.68\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M339.66,182.09 A24,24 0 0,1 350.59,168.8\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M326.43,189.68 A36,36 0 0,1 335.68,165.59\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"57.57\" cy=\"88.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.57\" y=\"84.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.57\" cy=\"189.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.57\" y=\"203.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"362.43\" cy=\"189.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"369.43\" y=\"203.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"249.15\" cy=\"87.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228\" y=\"83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"283.15\" cy=\"49.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"288.15\" y=\"42.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "第（2）问图②：找出共用顶点 $C$ 的相似三角形 $\\triangle ACE$ 与 $\\triangle BCD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle ACE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BCD$，与 $\\triangle ACE$ 相似"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的夹角：$\\angle ACE=\\angle BCD$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 546.87\"><polygon points=\"65.83,102.74 318.89,58.65 342.64,195.01\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"65.83,314.96 241.83,502.06 342.64,407.23\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"65.83,102.74 65.83,195.01 342.64,195.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"342.64,195.01 318.89,58.65 364.34,50.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.83\" y1=\"102.74\" x2=\"364.34\" y2=\"50.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.83\" y1=\"195.01\" x2=\"318.89\" y2=\"58.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"65.83,314.96 65.83,407.23 342.64,407.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"342.64,407.23 241.83,502.06 210.22,468.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.83\" y1=\"314.96\" x2=\"241.83\" y2=\"502.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.83\" y1=\"407.23\" x2=\"241.83\" y2=\"502.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"65.83,187.01 73.83,187.01 73.83,195.01\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"310.02,60.2 311.56,69.07 320.43,67.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"340.75\" y1=\"49.77\" x2=\"342.47\" y2=\"59.62\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"26.61\" y=\"49.68\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">图③</text><circle cx=\"65.83\" cy=\"102.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.83\" y=\"100.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.83\" cy=\"195.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.83\" y=\"209.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"342.64\" cy=\"195.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.64\" y=\"209.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"318.89\" cy=\"58.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"308.89\" y=\"48.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"364.34\" cy=\"50.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.34\" y=\"44.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><polyline points=\"65.83,399.23 73.83,399.23 73.83,407.23\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"235.66,495.5 242.21,489.34 248.38,495.89\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"222.38\" y1=\"488.68\" x2=\"229.66\" y2=\"481.83\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"26.61\" y=\"280.36\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">图④</text><circle cx=\"65.83\" cy=\"314.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.83\" y=\"312.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.83\" cy=\"407.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.83\" y=\"419.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"342.64\" cy=\"407.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"350.64\" y=\"412.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"241.83\" cy=\"502.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"238.83\" y=\"520.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"210.22\" cy=\"468.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"213\" y=\"451\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "第（3）问：$A$，$D$，$E$ 三点共线的两种位置（上为图③，下为图④）",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle ADC$，由勾股定理得 $AD=\\sqrt{31}$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "共线形成的直角 $\\angle ADC=90^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "中位线长 $DE=1$（图③相加，图④相减）"
            }
          ]
        }
      ],
      "check": "第（1）问中 $\\dfrac{AC}{BC}=\\dfrac{2\\sqrt{10}}{6}=\\dfrac{\\sqrt{10}}{3}$，$\\alpha=180^\\circ$ 时 $AE=AC+CE=3\\sqrt{10}$，$BD=BC+CD=9$，$\\dfrac{AE}{BD}=\\dfrac{3\\sqrt{10}}{9}=\\dfrac{\\sqrt{10}}{3}$，特殊位置也成立；第（3）问由 $5<\\sqrt{31}<6$ 知 $\\sqrt{31}-1$ 在 $4$～$5$ 之间、$\\sqrt{31}+1$ 在 $6$～$7$ 之间，而 $AC-CE=\\sqrt{10}$ 在 $3$～$4$ 之间、$AC+CE=3\\sqrt{10}=\\sqrt{90}$ 在 $9$～$10$ 之间，两种结果都在合理范围内。",
      "pitfalls": [
        "第（2）问把 $\\dfrac{CA}{CE}=\\dfrac{CB}{CD}=2$ 直接当作 $\\triangle ACE$ 与 $\\triangle BCD$ 的相似比；$CA$ 和 $CE$ 在同一个三角形 $\\triangle ACE$ 里，写相似判定时要写成对应边之比 $\\dfrac{CA}{CB}=\\dfrac{CE}{CD}=\\dfrac{\\sqrt{10}}{3}$。",
        "第（3）问只看图③写出 $\\sqrt{31}+1$，漏掉图④中点 $E$ 在线段 $AD$ 上的情况 $\\sqrt{31}-1$。"
      ],
      "summary": "旋转手拉手模型：找共用旋转中心的一对相似三角形证出线段比不变；遇到三点共线求长度时，先看旋转三角形里的直角构造出大直角三角形，再用勾股定理并按点的先后顺序分加减两种情况。"
    }
  }
};
