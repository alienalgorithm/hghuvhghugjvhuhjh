/* 2025 年 10 月山东省实验中学量子班选拔第一轮数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-sdshiyan-liangzi-2025"] = {
  "q": {
    "1": {
      "answer": "2",
      "knowledge": [
        {
          "name": "一元一次不等式的解法",
          "content": "解带分母的一元一次不等式，依次做去分母、去括号、移项、合并同类项、系数化为 $1$。两边同时乘或除以正数时不等号方向不变，乘或除以负数时不等号方向要改变。"
        },
        {
          "name": "正整数的含义",
          "content": "正整数是大于 $0$ 的整数，即 $1$，$2$，$3$，……；$0$ 和负整数都不是正整数。求不等式的正整数解时，要在解集里只挑大于 $0$ 的整数。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{1}{6}(x+1)+\\frac{1}{2}(x+2)+\\frac{1}{3}(x-10)<0$",
          "m": "三个分母 $6$、$2$、$3$ 的最小公倍数是 $6$，不等式两边都乘 $6$ 就能把分母全部去掉。",
          "at": [
            [
              1,
              "不等式两边都乘 $6$"
            ]
          ]
        },
        {
          "q": "正整数解",
          "m": "只找大于 $0$ 的整数，$0$ 和负整数都不算，并且要求出共有几个。",
          "at": [
            [
              2,
              "满足 $x<\\dfrac{13}{6}$ 的正整数只有 $x=1$ 和 $x=2$"
            ]
          ]
        }
      ],
      "idea": "先把不等式去分母、去括号、移项合并，求出 $x$ 的解集，再在数轴上数出解集里大于 $0$ 的整数有几个。",
      "steps": [
        {
          "title": "解一元一次不等式",
          "work": [
            "不等式两边都乘 $6$，得 $(x+1)+3(x+2)+2(x-10)<0$（$6$ 是正数，不等号方向不变）",
            "$x+1+3x+6+2x-20<0$（去括号）",
            "$6x-13<0$（合并同类项：$x+3x+2x=6x$，$1+6-20=-13$）",
            "$6x<13$（移项，$-13$ 移到右边变 $+13$）",
            "$x<\\dfrac{13}{6}$（两边都除以正数 $6$，不等号方向不变）"
          ],
          "why": "不等式里含有分母 $6$、$2$、$3$，先乘最小公倍数 $6$ 化成整式不等式，计算不容易出错。"
        },
        {
          "title": "数出解集里的正整数解",
          "work": [
            "$\\dfrac{13}{6}=2+\\dfrac{1}{6}$，在数轴上位于 $2$ 和 $3$ 之间（图中红色空心圆圈位置）",
            "不等式的解集 $x<\\dfrac{13}{6}$ 在 $\\dfrac{13}{6}$ 的左侧（图中红色虚线和淡红色区域）",
            "满足 $x<\\dfrac{13}{6}$ 的正整数只有 $x=1$ 和 $x=2$（图中两个蓝色实心点）",
            "$\\therefore$ 原不等式的正整数解共有 $2$ 个"
          ],
          "why": "把 $\\dfrac{13}{6}$ 拆成整数加真分数 $2+\\dfrac{1}{6}$，就能立刻看出解集里最大的正整数是 $2$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 原不等式的正整数解共有 $2$ 个"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 153.8\"><polygon points=\"40.3,92.15 233.47,92.15 233.47,58.6 40.3,58.6\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"28.1\" y1=\"92.15\" x2=\"375.8\" y2=\"92.15\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.3\" y1=\"89.15\" x2=\"40.3\" y2=\"95.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"101.3\" y1=\"89.15\" x2=\"101.3\" y2=\"95.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"162.3\" y1=\"89.15\" x2=\"162.3\" y2=\"95.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"223.3\" y1=\"89.15\" x2=\"223.3\" y2=\"95.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.3\" y1=\"89.15\" x2=\"284.3\" y2=\"95.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"345.3\" y1=\"89.15\" x2=\"345.3\" y2=\"95.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"233.47\" y1=\"92.15\" x2=\"233.47\" y2=\"58.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.47\" y1=\"58.6\" x2=\"37.25\" y2=\"58.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M375.80,92.15 L367.58,95.82 L367.58,88.48 Z\" fill=\"#1f2937\"/><text x=\"380.8\" y=\"97.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"36.3\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"97.3\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">0</text><text x=\"158.3\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"219.3\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"280.3\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"341.3\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><path d=\"M37.25,58.60 L45.47,54.93 L45.47,62.27 Z\" fill=\"#e11d48\"/><circle cx=\"233.47\" cy=\"92.15\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"241.47\" y=\"56.6\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">13/6</text><circle cx=\"162.3\" cy=\"92.15\" r=\"4.5\" fill=\"#2563eb\"/><circle cx=\"223.3\" cy=\"92.15\" r=\"4.5\" fill=\"#2563eb\"/><text x=\"158.3\" y=\"80.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"211.3\" y=\"80.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text></svg>",
          "caption": "在数轴上表示解集 $x<\\dfrac{13}{6}$ 并标出正整数解",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "解集 $x<\\dfrac{13}{6}$（空心圆圈表示不含 $\\dfrac{13}{6}$）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "满足条件的正整数解 $x=1$ 和 $x=2$"
            }
          ]
        }
      ],
      "check": "把 $x=2$ 代入原不等式左边：$\\dfrac{3}{6}+\\dfrac{4}{2}+\\dfrac{-8}{3}=\\dfrac{1}{2}+2-\\dfrac{8}{3}=-\\dfrac{1}{6}<0$，成立；把 $x=3$ 代入左边：$\\dfrac{4}{6}+\\dfrac{5}{2}+\\dfrac{-7}{3}=\\dfrac{5}{6}>0$，不成立。所以正整数解确为 $1$ 和 $2$，共 $2$ 个。",
      "pitfalls": [
        "把 $0$ 算进正整数里，错数成 $0$、$1$、$2$ 共 $3$ 个。$0$ 既不是正数也不是负数，不算正整数。",
        "去分母时右边虽然是 $0$，但左边每一项都要乘 $6$，容易漏乘中间项 $\\dfrac{1}{2}(x+2)$ 里的 $3$ 或漏乘括号里的常数项。"
      ],
      "summary": "求不等式的正整数解：先按步骤求出解集，把分数化成带分数，再只数大于 $0$ 的整数。"
    },
    "2": {
      "answer": "$a\\le -3$",
      "knowledge": [
        {
          "name": "绝对值的化简（零点分段法）",
          "content": "当 $A\\ge 0$ 时 $|A|=A$，当 $A<0$ 时 $|A|=-A$。式子里有两个绝对值时，先令每个绝对值里面的式子等于 $0$，求出分界点，把数轴分成三段分别去掉绝对值符号。"
        },
        {
          "name": "不等式无解的条件",
          "content": "记左边式子的值为 $M$。如果 $M<a$ 对任意实数 $x$ 都不成立（即无解），那么对任意实数 $x$ 都有 $M\\ge a$，也就是说 $a$ 不能大于 $M$ 的最小值。"
        }
      ],
      "keys": [
        {
          "q": "$|3x+1|-|2-3x|<a$",
          "m": "左边的式子含有两个绝对值，可以分别找出令绝对值里面式子等于 $0$ 的 $x$ 值，分三段去掉绝对值符号。",
          "at": [
            [
              1,
              "令 $3x+1=0$，得 $x=-\\dfrac{1}{3}$；令 $2-3x=0$，得 $x=\\dfrac{2}{3}$"
            ]
          ]
        },
        {
          "q": "无解",
          "m": "无论 $x$ 取什么实数，左边的值都不能小于 $a$，也就是说 $a$ 要小于或等于左边的最小值。",
          "at": [
            [
              3,
              "$\\because$ 不等式 $M<a$ 无解"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a$ 的取值范围",
          "m": "求出左边的最小值后，还要特别检验 $a$ 能不能取等号。"
        }
      ],
      "idea": "先记 $M=|3x+1|-|2-3x|$，找出两个分界点 $x=-\\dfrac{1}{3}$ 和 $x=\\dfrac{2}{3}$，分三段求出 $M$ 的最小值；再根据 $M<a$ 无解确定 $a$ 的范围并检验端点。",
      "steps": [
        {
          "title": "找分界点，分三段去掉绝对值符号",
          "work": [
            "记 $M=|3x+1|-|2-3x|$",
            "令 $3x+1=0$，得 $x=-\\dfrac{1}{3}$；令 $2-3x=0$，得 $x=\\dfrac{2}{3}$（图中两条绿色虚线为分界线）",
            "① 当 $x<-\\dfrac{1}{3}$ 时，$3x+1<0$，$2-3x>0$",
            "$M=-(3x+1)-(2-3x)=-3x-1-2+3x=-3$",
            "② 当 $-\\dfrac{1}{3}\\le x\\le\\dfrac{2}{3}$ 时，$3x+1\\ge 0$，$2-3x\\ge 0$",
            "$M=(3x+1)-(2-3x)=3x+1-2+3x=6x-1$",
            "③ 当 $x>\\dfrac{2}{3}$ 时，$3x+1>0$，$2-3x<0$",
            "$M=(3x+1)-[-(2-3x)]=3x+1+2-3x=3$"
          ],
          "why": "去掉绝对值符号要先知道里面式子的正负，两个分界点把所有实数分成三段，每段里两个绝对值里面的正负号都固定不变。"
        },
        {
          "title": "求出 $M$ 的最小值",
          "work": [
            "在第二段 $-\\dfrac{1}{3}\\le x\\le\\dfrac{2}{3}$ 中，不等式各边都乘 $6$，得 $-2\\le 6x\\le 4$",
            "各边都减 $1$，得 $-3\\le 6x-1\\le 3$，即 $-3\\le M\\le 3$",
            "综合三段的结果：当 $x\\le -\\dfrac{1}{3}$ 时 $M=-3$，当 $-\\dfrac{1}{3}\\le x\\le\\dfrac{2}{3}$ 时 $-3\\le M\\le 3$，当 $x>\\dfrac{2}{3}$ 时 $M=3$",
            "$\\therefore$ 对任意实数 $x$，都有 $M\\ge -3$，且 $M$ 的最小值是 $-3$（在 $x\\le -\\dfrac{1}{3}$ 时取到）"
          ],
          "why": "把三段中 $M$ 的取值合起来看，就能找到 $M$ 的最低点。"
        },
        {
          "title": "由不等式无解求 $a$ 的范围",
          "work": [
            "$\\because$ 不等式 $M<a$ 无解",
            "$\\therefore$ 对任意实数 $x$，都不满足 $M<a$，即对任意实数 $x$ 都有 $M\\ge a$",
            "检验端点 $a=-3$：此时不等式为 $M<-3$，因为 $M$ 始终大于或等于 $-3$，所以 $M<-3$ 仍然无解，$a=-3$ 可以取到",
            "若 $a>-3$，取 $x=-1$ 时 $M=-3<a$，不等式有解，不合要求",
            "$\\therefore a\\le -3$（图中红色虚线 $M=a$ 在折线最低点 $M=-3$ 上或下方淡红色区域内）"
          ],
          "why": "不等式里是严格小于号“$<$”，当 $a$ 刚好等于最小值 $-3$ 时也不会有解，所以结果必须带等号。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore a\\le -3$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 381.08\"><polygon points=\"44.4,344.46 375.6,344.46 375.6,284.31 44.4,284.31\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"26\" y1=\"178.15\" x2=\"394\" y2=\"178.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"191.6\" y1=\"355.08\" x2=\"191.6\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,178.15 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M191.6,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"160.93\" y1=\"333.85\" x2=\"160.93\" y2=\"50.77\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.93\" y1=\"333.85\" x2=\"252.93\" y2=\"50.77\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"44.4,284.31 160.93,284.31 252.93,72 375.6,72\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.4\" y1=\"316.15\" x2=\"375.6\" y2=\"316.15\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.93\" y1=\"175.15\" x2=\"160.93\" y2=\"181.15\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><line x1=\"252.93\" y1=\"175.15\" x2=\"252.93\" y2=\"181.15\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><line x1=\"188.6\" y1=\"72\" x2=\"194.6\" y2=\"72\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"188.6\" y1=\"284.31\" x2=\"194.6\" y2=\"284.31\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"390\" y=\"196.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"199.6\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"177.6\" y=\"194.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"160.93\" cy=\"284.31\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"252.93\" cy=\"72\" r=\"3.6\" fill=\"#2563eb\"/><text x=\"124.93\" y=\"194.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">-1/3</text><text x=\"258.93\" y=\"194.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2/3</text><text x=\"175.6\" y=\"77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"197.6\" y=\"278.31\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"58.2\" y=\"275.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">M = -3</text><text x=\"297.4\" y=\"63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">M = 3</text><text x=\"288.2\" y=\"309.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">M = a</text></svg>",
          "caption": "$M=|3x+1|-|2-3x|$ 随 $x$ 变化的折线与直线 $M=a$ 的位置关系",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "两条分界线 $x=-\\dfrac{1}{3}$ 与 $x=\\dfrac{2}{3}$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "折线的两个拐点 $(-\\dfrac{1}{3},-3)$ 和 $(\\dfrac{2}{3},3)$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $M=a$ 位于 $M=-3$ 上或淡红色区域内时，折线不会落到直线 $M=a$ 的下方"
            }
          ]
        }
      ],
      "check": "取 $a=-3$，无论 $x$ 取何值都有 $|3x+1|-|2-3x|\\ge -3$，不存在 $x$ 使左边的式子小于 $-3$，无解；取 $a=-2.9$，当 $x=-1$ 时左边为 $|-2|-|5|=2-5=-3<-2.9$，有解。故临界值确为 $-3$ 且含等号。",
      "pitfalls": [
        "漏掉等号，错填 $a<-3$。当 $a=-3$ 时，$|3x+1|-|2-3x|<-3$ 依然没有实数解，所以 $-3$ 是符合条件的。",
        "去绝对值时弄错 $|2-3x|$ 的正负：当 $x<-\\dfrac{1}{3}$ 时 $3x<-1$，所以 $2-3x>3>0$，去掉绝对值后是 $2-3x$ 而不是 $3x-2$。"
      ],
      "summary": "含两个绝对值的不等式无解问题：先零点分段求出左边表达式的最小值，再由无解写出参数范围，最后单独检验等号是否成立。"
    },
    "3": {
      "answer": "$120^\\circ$",
      "knowledge": [
        {
          "name": "切线的性质定理",
          "content": "圆的切线垂直于过切点的半径。题目给出圆的切线和切点时，常连接圆心与切点，构造直角三角形。"
        },
        {
          "name": "含 $30^\\circ$ 角的直角三角形与三角形外角性质",
          "content": "在直角三角形中，如果一条直角边等于斜边的一半，那么这条直角边所对的锐角是 $30^\\circ$；三角形的外角等于与它不相邻的两个内角的和。"
        }
      ],
      "keys": [
        {
          "q": "$BC$ 为 $\\odot O$ 在点 $B$ 处的切线",
          "m": "连接半径 $OB$ 就能得到 $\\angle OBC=90^\\circ$，并且切线上的点 $C$ 不会落在圆的内部。",
          "at": [
            [
              1,
              "$\\because BC$ 是 $\\odot O$ 的切线，切点为 $B$"
            ],
            [
              2,
              "$\\because BC$ 是 $\\odot O$ 在点 $B$ 处的切线"
            ]
          ]
        },
        {
          "q": "$AD$ 为 $\\odot O$ 的直径",
          "m": "圆心 $O$ 是 $AD$ 的中点，所以 $OA=OD=OB$，且 $AD=2AO=2$。",
          "at": [
            [
              1,
              "$\\because AD$ 是 $\\odot O$ 的直径"
            ]
          ]
        },
        {
          "q": "直线 $AD$ 与 $BC$ 交于点 $C$",
          "m": "点 $C$ 在直线 $AD$ 上，需要判断点 $C$ 是在线段 $AD$ 上、$AD$ 延长线上还是 $DA$ 延长线上。",
          "at": [
            [
              1,
              "若点 $C$ 在线段 $AD$ 上"
            ]
          ]
        },
        {
          "q": "$AO=1$，$DC=1$",
          "m": "半径是 $1$，加上 $DC=1$，就能算出 $OC=2$，正好是半径 $OB$ 的 $2$ 倍。",
          "at": [
            [
              1,
              "$AO=1$"
            ],
            [
              1,
              "$\\therefore OC=OD+DC=1+1=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle ABC=$",
          "m": "把 $\\angle ABC$ 拆成 $\\angle OBA+\\angle OBC$ 两部分分别求。"
        }
      ],
      "idea": "连接半径 $OB$ 得到直角三角形 $OBC$，先确定点 $C$ 必在 $AD$ 的延长线上、算出 $OC=2$，求出 $\\angle BOC=60^\\circ$，再用等腰三角形 $OAB$ 求出 $\\angle OBA=30^\\circ$，最后相加得 $\\angle ABC$。",
      "steps": [
        {
          "title": "确定点 $C$ 的位置并求 $OC$",
          "work": [
            "$\\because AD$ 是 $\\odot O$ 的直径，$AO=1$",
            "$\\therefore$ $\\odot O$ 的半径 $r=OA=OD=OB=1$，直径 $AD=2$",
            "$\\because BC$ 是 $\\odot O$ 的切线，切点为 $B$",
            "$\\therefore$ 直线 $BC$ 上除切点 $B$ 外其余点都在 $\\odot O$ 外部，点 $C$ 不能在 $\\odot O$ 内部",
            "若点 $C$ 在线段 $AD$ 上，由 $DC=1=OD$ 得 $C$ 与圆心 $O$ 重合，但圆心 $O$ 在圆内，不可能",
            "若点 $C$ 在 $DA$ 的延长线上，则 $DC=DA+AC=2+AC>2$，与 $DC=1$ 矛盾",
            "$\\therefore$ 点 $C$ 在 $AD$ 的延长线上，$A$、$O$、$D$、$C$ 依次共线",
            "$\\therefore OC=OD+DC=1+1=2$"
          ],
          "why": "题目只说“直线 $AD$ 与 $BC$ 交于点 $C$”，先排除另外两种位置，才能放心把 $OC$ 算成 $OD+DC$。"
        },
        {
          "title": "连接 $OB$，在 $\\text{Rt}\\triangle OBC$ 中求 $\\angle BOC$",
          "work": [
            "连接 $OB$（图中红色虚线）",
            "$\\because BC$ 是 $\\odot O$ 在点 $B$ 处的切线",
            "$\\therefore OB\\perp BC$，即 $\\angle OBC=90^\\circ$（圆的切线垂直于过切点的半径）",
            "在 $\\text{Rt}\\triangle OBC$ 中（图中淡橙色三角形），$OB=1$，$OC=2$，即 $OB=\\dfrac{1}{2}OC$",
            "$\\therefore \\angle OCB=30^\\circ$（在直角三角形中，如果一条直角边等于斜边的一半，那么这条直角边所对的锐角是 $30^\\circ$）",
            "$\\therefore \\angle BOC=90^\\circ-30^\\circ=60^\\circ$（直角三角形的两个锐角互余，图中绿色角弧）"
          ],
          "why": "看到切线和切点，马上连接过切点的半径 $OB$，直角三角形里斜边 $OC=2$ 是直角边 $OB=1$ 的 $2$ 倍，特殊角就出来了。"
        },
        {
          "title": "求 $\\angle OBA$ 和 $\\angle ABC$",
          "work": [
            "$\\because OA=OB=1$（同圆的半径相等）",
            "$\\therefore \\angle OAB=\\angle OBA$（等边对等角，图中蓝色角弧）",
            "$\\because$ 点 $A$、$O$、$C$ 共线，$\\angle BOC$ 是 $\\triangle OAB$ 的外角",
            "$\\therefore \\angle OAB+\\angle OBA=\\angle BOC=60^\\circ$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\therefore \\angle OBA=\\dfrac{1}{2}\\times 60^\\circ=30^\\circ$",
            "$\\because$ 点 $O$ 在线段 $AC$ 上，射线 $BO$ 在 $\\angle ABC$ 内部",
            "$\\therefore \\angle ABC=\\angle OBA+\\angle OBC=30^\\circ+90^\\circ=120^\\circ$"
          ],
          "why": "$\\angle ABC$ 正好被半径 $OB$ 分成 $\\angle OBA$ 和直角 $\\angle OBC$ 两部分，只差 $\\angle OBA$ 就能求出来。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore \\angle ABC=\\angle OBA+\\angle OBC=30^\\circ+90^\\circ=120^\\circ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 295.68\"><polygon points=\"157.37,152.61 205,70.1 347.89,152.61\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><circle cx=\"157.37\" cy=\"152.61\" r=\"95.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"62.11\" y1=\"152.61\" x2=\"347.89\" y2=\"152.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.11\" y1=\"152.61\" x2=\"205\" y2=\"70.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"70.1\" x2=\"347.89\" y2=\"152.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"157.37\" y1=\"152.61\" x2=\"205\" y2=\"70.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200,78.77 208.66,83.77 213.66,75.1\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"109.74\" y1=\"157.61\" x2=\"109.74\" y2=\"147.61\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"205\" y1=\"147.61\" x2=\"205\" y2=\"157.61\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"300.26\" y1=\"147.61\" x2=\"300.26\" y2=\"157.61\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"176.85\" y1=\"108.86\" x2=\"185.51\" y2=\"113.86\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M168.37,133.55 A22,22 0 0,1 179.37,152.61\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M84.62,139.61 A26,26 0 0,1 88.11,152.61\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M194,89.16 A22,22 0 0,1 185.95,81.1\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"157.37\" cy=\"152.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147.37\" y=\"172.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"62.11\" cy=\"152.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.11\" y=\"157.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"252.63\" cy=\"152.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"259.63\" y=\"170.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"347.89\" cy=\"152.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.89\" y=\"157.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"205\" cy=\"70.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"201\" y=\"58.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"188.81\" y=\"137.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">60°</text><text x=\"104.97\" y=\"139.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">30°</text></svg>",
          "caption": "连接半径 $OB$ 构造直角三角形 $OBC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线半径 $OB$，红短线标记 $OA=OB=OD=DC=1$，红色小方角为 $\\angle OBC=90^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle OBC$，斜边 $OC=2$ 是 $OB=1$ 的 $2$ 倍"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "$\\angle BOC=60^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "$\\angle OAB=\\angle OBA=30^\\circ$"
            }
          ]
        }
      ],
      "check": "换一种算法检验：在 $\\triangle ABC$ 中，已求得 $\\angle BAC=30^\\circ$、$\\angle BCA=30^\\circ$，由三角形内角和定理得 $\\angle ABC=180^\\circ-30^\\circ-30^\\circ=120^\\circ$，与 $\\angle OBA+\\angle OBC=120^\\circ$ 一致。",
      "pitfalls": [
        "只算到 $\\angle OBA=30^\\circ$ 或 $\\angle BOC=60^\\circ$ 就停步，忘记把 $\\angle OBA$ 和 $\\angle OBC=90^\\circ$ 相加。",
        "误把 $DC=1$ 当成 $OC=1$，忘记加上半径 $OD=1$，导致无法识别 $30^\\circ$、$60^\\circ$ 特殊角。"
      ],
      "summary": "遇到圆的切线先连过切点的半径造直角，再借助同圆半径相等把角转化到等腰三角形里求。"
    },
    "4": {
      "answer": "42",
      "knowledge": [
        {
          "name": "分类加法与分步乘法计数",
          "content": "完成一件事可以分成几类互不重叠的办法时，把各类方法数相加；完成一件事需要分成连续的几步时，把每一步的方法数相乘。含有重复数字的组数问题，常按重复数字的个数分类计算。"
        }
      ],
      "keys": [
        {
          "q": "$1$，$1$，$2$，$2$，$3$，$4$",
          "m": "共有 $1$、$2$、$3$、$4$ 四种不同数字，其中 $1$ 和 $2$ 各有两个，没有数字出现三次，也没有 $0$，首位不用单独排除。",
          "at": [
            [
              1,
              "共有 $1$，$2$，$3$，$4$ 这 $4$ 种不同的数字"
            ],
            [
              2,
              "重复数字只能选 $1$ 或 $2$，有 $2$ 种选法"
            ]
          ]
        },
        {
          "q": "取 $3$ 个数组成三位数",
          "m": "三位数的百位、十位、个位有顺序之分，选完数字还要考虑它们的排列位置。",
          "at": [
            [
              1,
              "百位有 $4$ 种选法，十位从剩下的 $3$ 种数字里选有 $3$ 种选法，个位从剩下的 $2$ 种数字里选有 $2$ 种选法"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不同的三位数",
          "m": "重复的数字互换位置算同一个三位数，不能重复数，所以要按是否含重复数字分类。"
        }
      ],
      "idea": "因为六个数里每种数字最多出现两次，组成的三位数只有两类：三个数字全不同，或者恰有两个数字相同；分别算出两类的个数再相加。",
      "steps": [
        {
          "title": "第一类：三个数位上的数字各不相同",
          "work": [
            "六个数中共有 $1$，$2$，$3$，$4$ 这 $4$ 种不同的数字，且不含 $0$",
            "百位有 $4$ 种选法，十位从剩下的 $3$ 种数字里选有 $3$ 种选法，个位从剩下的 $2$ 种数字里选有 $2$ 种选法",
            "第一类共有 $4\\times 3\\times 2=24$（个）不同的三位数"
          ],
          "why": "三个数字互不相同，就相当于从 $4$ 种数字里依次给百位、十位、个位挑不重复的数字。"
        },
        {
          "title": "第二类：恰有两个数位上的数字相同",
          "work": [
            "第 1 步：选重复出现两次的数字。只有 $1$ 和 $2$ 各自有两个，所以重复数字只能选 $1$ 或 $2$，有 $2$ 种选法",
            "第 2 步：选另一个只出现一次的数字。从其余 $3$ 种不同数字里任选 $1$ 个，有 $3$ 种选法",
            "第 3 步：安排那个只出现一次的数字所在的位置。这个只出现一次的数字可以放在百位、十位或个位，有 $3$ 种放法（剩下两个位置都填重复数字）",
            "第二类共有 $2\\times 3\\times 3=18$（个）不同的三位数"
          ],
          "why": "先定下只出现一次的数字放在哪一位，剩下的两个位置填相同的数字，就不会把两个相同的 $1$ 互换位置多算一遍。"
        },
        {
          "title": "合并两类求总数",
          "work": [
            "因为没有数字出现 $3$ 次，不存在三个数位数字全相同的三位数",
            "$\\therefore$ 一共可以组成 $24+18=42$（个）不同的三位数"
          ],
          "why": "两类情况既不重复也不遗漏，直接相加得到总数。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 一共可以组成 $24+18=42$（个）不同的三位数"
      ],
      "check": "把第二类逐组列出来核对：用两个 $1$ 配 $2$ 得 $112$、$121$、$211$（$3$ 个），配 $3$ 得 $3$ 个，配 $4$ 得 $3$ 个，共 $9$ 个；用两个 $2$ 配 $1$、$3$、$4$ 各得 $3$ 个，也共 $9$ 个，合计 $18$ 个；第一类选出 $3$ 种数字有“$1$、$2$、$3$”，“$1$、$2$、$4$”，“$1$、$3$、$4$”，“$2$、$3$、$4$”共 $4$ 组，每组排成 $6$ 个三位数，共 $24$ 个。总数 $24+18=42$ 个，正确。",
      "pitfalls": [
        "把六个数当成六个不同的数来排，算成 $6\\times 5\\times 4=120$，没有去掉两个 $1$ 或两个 $2$ 互换产生的重复三位数。",
        "计算第二类时忘记乘位置数 $3$，只算成 $2\\times 3=6$，导致总数错算成 $30$。"
      ],
      "summary": "含重复元素的组数问题：按数字重复的次数分类，先选数字再安排不重复数字的位置，最后把各类相加。"
    },
    "5": {
      "answer": "1",
      "knowledge": [
        {
          "name": "完全平方公式与配方法",
          "content": "$a^2\\pm 2ab+b^2=(a\\pm b)^2$，且任意实数的平方都大于或等于 $0$。求含两个字母的二次多项式的最小值时，先选一个字母为主进行配方，再对剩下的另一个字母配方，化成“两个平方式加常数”的形式。"
        }
      ],
      "keys": [
        {
          "q": "任意实数 $m$，$n$",
          "m": "$m$ 和 $n$ 都可以取任何实数，只要两个平方式能同时等于 $0$，最小值就能真正取到。",
          "at": [
            [
              3,
              "当且仅当 $m+\\dfrac{3n-2}{2}=0$ 且 $n-2=0$ 时"
            ]
          ]
        },
        {
          "q": "$P=m^2+3mn+3n^2-2m-6n+5$",
          "m": "$m^2$ 的系数是 $1$，把 $m$ 看成主未知数、把 $n$ 暂时看成常数，先对 $m$ 配方最方便。",
          "at": [
            [
              1,
              "$P=m^2+(3n-2)m+3n^2-6n+5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$P$ 的最小值",
          "m": "配成两个非负平方式加一个常数，还要检验这两个平方式能不能同时为 $0$。"
        }
      ],
      "idea": "先把 $P$ 按 $m$ 整理并配方，把含 $m$ 的项全部收进一个完全平方式里，再对剩下的关于 $n$ 的二次式配方，最后检验取等号的条件。",
      "steps": [
        {
          "title": "以 $m$ 为主进行第一次配方",
          "work": [
            "$P=m^2+(3n-2)m+3n^2-6n+5$（把含 $m$ 的项 $3mn$ 和 $-2m$ 合并在一起）",
            "$=m^2+(3n-2)m+\\left(\\dfrac{3n-2}{2}\\right)^2-\\left(\\dfrac{3n-2}{2}\\right)^2+3n^2-6n+5$（加上并减去一次项系数 $3n-2$ 一半的平方）",
            "$=\\left(m+\\dfrac{3n-2}{2}\\right)^2-\\dfrac{9n^2-12n+4}{4}+3n^2-6n+5$（前三项写成完全平方式，展开第四项）",
            "$=\\left(m+\\dfrac{3n-2}{2}\\right)^2+\\left(3-\\dfrac{9}{4}\\right)n^2+(3-6)n+(5-1)$（合并关于 $n$ 的同类项）",
            "$=\\left(m+\\dfrac{3n-2}{2}\\right)^2+\\dfrac{3}{4}n^2-3n+4$"
          ],
          "why": "$m^2$ 的系数正好是 $1$，先对 $m$ 配方能把交叉项 $3mn$ 和 $-2m$ 一次性全收进括号里，外面就只剩下字母 $n$。"
        },
        {
          "title": "对剩下的关于 $n$ 的式子进行第二次配方",
          "work": [
            "$\\dfrac{3}{4}n^2-3n+4=\\dfrac{3}{4}(n^2-4n)+4$（把 $n^2$ 和 $n$ 两项提取公因数 $\\dfrac{3}{4}$）",
            "$=\\dfrac{3}{4}(n^2-4n+4-4)+4$（括号内加 $4$ 再减 $4$，因为 $-4$ 一半的平方是 $4$）",
            "$=\\dfrac{3}{4}(n-2)^2-3+4$（把 $\\dfrac{3}{4}\\times(-4)=-3$ 拿到括号外面）",
            "$=\\dfrac{3}{4}(n-2)^2+1$",
            "$\\therefore P=\\left(m+\\dfrac{3n-2}{2}\\right)^2+\\dfrac{3}{4}(n-2)^2+1$"
          ],
          "why": "现在括号外只剩单字母 $n$ 的二次式，继续配方就能化出常数下界。"
        },
        {
          "title": "由平方的非负性确定最小值并检验取等条件",
          "work": [
            "$\\because \\left(m+\\dfrac{3n-2}{2}\\right)^2\\ge 0$，$\\dfrac{3}{4}(n-2)^2\\ge 0$（任意实数的平方非负）",
            "$\\therefore P\\ge 0+0+1=1$",
            "当且仅当 $m+\\dfrac{3n-2}{2}=0$ 且 $n-2=0$ 时，等号成立",
            "由 $n-2=0$ 得 $n=2$，代入 $m+\\dfrac{3n-2}{2}=0$ 得 $m+\\dfrac{6-2}{2}=0$，即 $m=-2$",
            "$\\therefore$ 当 $m=-2$，$n=2$ 时，$P$ 取得最小值 $1$"
          ],
          "why": "光证明 $P\\ge 1$ 还不够，必须算出确实有一组实数 $m$、$n$ 让两个平方式同时为 $0$，才能断定 $1$ 就是最小值。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore$ 当 $m=-2$，$n=2$ 时，$P$ 取得最小值 $1$"
      ],
      "check": "把 $m=-2$，$n=2$ 代入原式：$P=(-2)^2+3\\times(-2)\\times 2+3\\times 2^2-2\\times(-2)-6\\times 2+5=4-12+12+4-12+5=1$，确实能取到 $1$。",
      "pitfalls": [
        "展开 $-\\dfrac{9n^2-12n+4}{4}$ 时忘记把括号前面的负号分配给每一项，把 $+3n-1$ 错写成 $-3n+1$。",
        "第二次配方提出 $\\dfrac{3}{4}$ 后，忘记把括号里减去的 $4$ 乘上 $\\dfrac{3}{4}$ 再拿出去，误算成 $-4+4=0$。"
      ],
      "summary": "求二元二次式的最值：先固定一个字母为主配方消除交叉项，再对另一个字母配方，最后检验两个平方能否同时为 $0$。"
    },
    "6": {
      "answer": "0",
      "knowledge": [
        {
          "name": "一次函数的定义与增减性",
          "content": "形如 $y=kx+b$（$k\\ne 0$）的函数是一次函数。当 $k>0$ 时，$y$ 随 $x$ 的增大而增大；当 $k<0$ 时，$y$ 随 $x$ 的增大而减小。在给定的 $x$ 范围内，一次函数的最大值和最小值一定出现在两个端点处。"
        }
      ],
      "keys": [
        {
          "q": "一次函数 $y=(a-5)x+4a-3$",
          "m": "是一次函数说明 $x$ 的系数 $a-5\\ne 0$，并且函数是上升还是下降取决于 $a-5$ 的正负。",
          "at": [
            [
              1,
              "$\\because y=(a-5)x+4a-3$ 是一次函数"
            ]
          ]
        },
        {
          "q": "$2\\le x\\le 5$",
          "m": "一次函数在两端的 $x=2$ 和 $x=5$ 处分别取到最大值和最小值，先算出这两个端点的 $y$ 值。",
          "at": [
            [
              1,
              "当 $x=2$ 时，$y=2(a-5)+4a-3=6a-13$"
            ]
          ]
        },
        {
          "q": "既能取到大于 $6$ 的值，又能取到小于 $4$ 的值",
          "m": "因为 $y$ 连续变化，所以只要在这段范围里 $y$ 的最大值大于 $6$、最小值小于 $4$ 就可以。",
          "at": [
            [
              2,
              "此时需 $y$ 的最大值 $9a-28>6$ 且最小值 $6a-13<4$"
            ],
            [
              3,
              "此时需 $y$ 的最大值 $6a-13>6$ 且最小值 $9a-28<4$"
            ]
          ]
        },
        {
          "q": "整数",
          "m": "最后要从求出的 $a$ 的范围里挑整数，如果范围里没有整数，答案就是 $0$ 个。",
          "at": [
            [
              4,
              "在 $\\dfrac{19}{6}<a<\\dfrac{32}{9}$ 之间没有任何整数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "可能取值",
          "m": "分 $a>5$ 和 $a<5$ 两种情况分别求 $a$ 的范围，再数整数个数。"
        }
      ],
      "idea": "先算出端点 $x=2$ 和 $x=5$ 对应的两个 $y$ 值，再按 $a-5>0$ 和 $a-5<0$ 两种情况分别列出“最大值大于 $6$、最小值小于 $4$”的不等式组，最后看解集里有几个整数。",
      "steps": [
        {
          "title": "写出一次函数的条件和两个端点处的 $y$ 值",
          "work": [
            "$\\because y=(a-5)x+4a-3$ 是一次函数",
            "$\\therefore a-5\\ne 0$，即 $a\\ne 5$（一次函数一次项系数不能为 $0$）",
            "当 $x=2$ 时，$y=2(a-5)+4a-3=6a-13$",
            "当 $x=5$ 时，$y=5(a-5)+4a-3=9a-28$"
          ],
          "why": "一次函数在 $2\\le x\\le 5$ 上的最大值和最小值一定在端点 $x=2$ 和 $x=5$ 处取到，先算出来方便后面直接列不等式。"
        },
        {
          "title": "讨论第一种情况：$a-5>0$（即 $a>5$）",
          "work": [
            "当 $a>5$ 时，$y$ 随 $x$ 的增大而增大",
            "$\\therefore$ 在 $2\\le x\\le 5$ 内，$y$ 的最小值在 $x=2$ 处取到，为 $6a-13$；最大值在 $x=5$ 处取到，为 $9a-28$",
            "此时需 $y$ 的最大值 $9a-28>6$ 且最小值 $6a-13<4$",
            "由 $6a-13<4$ 得 $6a<17$，即 $a<\\dfrac{17}{6}$",
            "$\\because a>5$ 与 $a<\\dfrac{17}{6}$ 矛盾",
            "$\\therefore$ 当 $a>5$ 时无解"
          ],
          "why": "系数的正负不确定，必须先分清谁是最大值、谁是最小值。"
        },
        {
          "title": "讨论第二种情况：$a-5<0$（即 $a<5$）",
          "work": [
            "当 $a<5$ 时，$y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 在 $2\\le x\\le 5$ 内，$y$ 的最大值在 $x=2$ 处取到，为 $6a-13$；最小值在 $x=5$ 处取到，为 $9a-28$",
            "此时需 $y$ 的最大值 $6a-13>6$ 且最小值 $9a-28<4$",
            "由 $6a-13>6$ 得 $6a>19$，即 $a>\\dfrac{19}{6}$",
            "由 $9a-28<4$ 得 $9a<32$，即 $a<\\dfrac{32}{9}$",
            "$\\therefore \\dfrac{19}{6}<a<\\dfrac{32}{9}$（满足前提 $a<5$）"
          ],
          "why": "$y$ 随 $x$ 增大而减小时，左端点 $x=2$ 最高、右端点 $x=5$ 最低，只要左端点高于 $6$ 且右端点低于 $4$，中间一定同时跨过 $6$ 和 $4$（见图中红色虚线 $a=3.4$）。"
        },
        {
          "title": "数出符合条件的整数 $a$ 的个数",
          "work": [
            "$\\because \\dfrac{19}{6}=3+\\dfrac{1}{6}>3$，$\\dfrac{32}{9}=3+\\dfrac{5}{9}<4$",
            "$\\therefore 3<\\dfrac{19}{6}<a<\\dfrac{32}{9}<4$",
            "在 $\\dfrac{19}{6}<a<\\dfrac{32}{9}$ 之间没有任何整数",
            "$\\therefore$ 符合条件的整数 $a$ 有 $0$ 个"
          ],
          "why": "把两个端点分数拆成整数加真分数，立刻能看出它们夹在相邻两个整数 $3$ 和 $4$ 之间。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore$ 符合条件的整数 $a$ 有 $0$ 个"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 386.55\"><polygon points=\"158.89,351.25 312.22,351.25 312.22,35.29 158.89,35.29\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"26\" y1=\"309.43\" x2=\"394\" y2=\"309.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.67\" y1=\"360.55\" x2=\"56.67\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,309.43 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M56.67,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"158.89\" y1=\"351.25\" x2=\"158.89\" y2=\"35.29\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.22\" y1=\"351.25\" x2=\"312.22\" y2=\"35.29\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"158.89\" y1=\"306.43\" x2=\"158.89\" y2=\"312.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"312.22\" y1=\"306.43\" x2=\"312.22\" y2=\"312.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.67\" y1=\"216.51\" x2=\"342.89\" y2=\"216.51\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.67\" y1=\"170.04\" x2=\"342.89\" y2=\"170.04\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.67\" y1=\"216.51\" x2=\"59.67\" y2=\"216.51\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"53.67\" y1=\"170.04\" x2=\"59.67\" y2=\"170.04\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"158.89\" y1=\"53.88\" x2=\"312.22\" y2=\"123.58\" stroke=\"#16a34a\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"158.89\" y1=\"137.52\" x2=\"312.22\" y2=\"249.03\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"158.89\" y1=\"193.27\" x2=\"312.22\" y2=\"332.67\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"390\" y=\"327.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"64.67\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"42.67\" y=\"325.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"145.89\" y=\"325.43\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"318.22\" y=\"303.43\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"38.67\" y=\"220.51\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"38.67\" y=\"174.04\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"345.44\" y=\"174.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y = 6</text><text x=\"345.44\" y=\"220.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y = 4</text><circle cx=\"158.89\" cy=\"53.88\" r=\"3.2\" fill=\"#16a34a\"/><circle cx=\"312.22\" cy=\"123.58\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"240.67\" y=\"74.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">a = 4</text><circle cx=\"158.89\" cy=\"137.52\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"312.22\" cy=\"249.03\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"319.33\" y=\"257.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">a = 3.4</text><circle cx=\"158.89\" cy=\"193.27\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"312.22\" cy=\"332.67\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"319.33\" y=\"336.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">a = 3</text></svg>",
          "caption": "$2\\le x\\le 5$ 内 $a=3$、$a=4$ 与 $a=3.4$ 三条线段对比",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$2\\le x\\le 5$ 对应的竖直区域"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "非整数 $a=3.4$：左端 $7.4>6$，右端 $2.6<4$，符合条件"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "整数 $a=3$：左端最高只有 $5$，取不到大于 $6$ 的值"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "整数 $a=4$：右端最低还有 $8$，取不到小于 $4$ 的值"
            }
          ]
        }
      ],
      "check": "直接检验相邻整数：当 $a=3$ 时，$y=-2x+9$（图中蓝色虚线），在 $2\\le x\\le 5$ 上 $y$ 在 $-1$ 到 $5$ 之间，取不到大于 $6$ 的值；当 $a=4$ 时，$y=-x+13$（图中绿色虚线），在 $2\\le x\\le 5$ 上 $y$ 在 $8$ 到 $11$ 之间，取不到小于 $4$ 的值。所以确实没有任何整数 $a$ 满足条件。",
      "pitfalls": [
        "看到算出的整数个数是 $0$ 就怀疑自己算错，或者把 $3+\\dfrac{1}{6}$ 错看成小于 $3$，把 $a=3$ 算进去。",
        "没有按 $a>5$ 与 $a<5$ 分类，直接把 $x=2$ 当最小值、$x=5$ 当最大值，虽巧合无解却漏掉真正有实数解的 $a<5$ 情形。"
      ],
      "summary": "一次函数在给定范围里取值：先按一次项系数的正负分增减两类，再让最大端点值和最小端点值分别满足要求。"
    },
    "7": {
      "answer": "6",
      "knowledge": [
        {
          "name": "三角形的外角性质与相似三角形的对应角",
          "content": "三角形的外角大于任何一个与它不相邻的内角。两个三角形相似时，三个内角分别对应相等。"
        },
        {
          "name": "完全平方变形求两数和的最小值",
          "content": "对任意正数 $x$、$y$，有 $(x+y)^2=(x-y)^2+4xy\\ge 4xy$，当且仅当 $x=y$ 时取等号。已知两段长度的乘积是定值、求两段长度之和的最小值时用。"
        }
      ],
      "keys": [
        {
          "q": "$CD$ 将 $\\triangle ABC$ 分为了两个相似的三角形 $\\triangle ACD$ 与 $\\triangle CBD$",
          "m": "点 $D$ 在边 $AB$ 上，利用平角与外角关系可以证明 $\\angle ADC=\\angle BDC=90^\\circ$，且按顶点对应顺序有 $\\triangle ACD\\sim\\triangle CBD$。",
          "at": [
            [
              1,
              "$\\because$ 点 $D$ 在线段 $AB$ 上，将 $\\triangle ABC$ 分成 $\\triangle ACD$ 和 $\\triangle CBD$"
            ],
            [
              2,
              "$\\because \\triangle ACD\\sim\\triangle CBD$"
            ]
          ]
        },
        {
          "q": "$CD=3$",
          "m": "代入相似得到的比例式，就能算出 $AD\\cdot BD=9$ 这个定值。",
          "at": [
            [
              2,
              "$\\therefore AD\\cdot BD=CD^2=3^2=9$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AB$ 的最小值",
          "m": "$AB=AD+BD$，已知 $AD\\cdot BD=9$，用完全平方公式求出 $AD+BD$ 的最小值。"
        }
      ],
      "idea": "先利用外角大于不相邻内角证明 $\\angle ADC=\\angle BDC=90^\\circ$，再由 $\\triangle ACD\\sim\\triangle CBD$ 得到 $AD\\cdot BD=CD^2=9$，最后把 $(AD+BD)^2$ 写成 $(AD-BD)^2+4AD\\cdot BD$ 求出 $AB$ 的最小值。",
      "steps": [
        {
          "title": "证明 $\\angle ADC=\\angle BDC=90^\\circ$",
          "work": [
            "$\\because$ 点 $D$ 在线段 $AB$ 上，将 $\\triangle ABC$ 分成 $\\triangle ACD$ 和 $\\triangle CBD$",
            "$\\therefore \\angle ADC+\\angle BDC=180^\\circ$（平角是 $180^\\circ$）",
            "假设 $\\angle ADC>\\angle BDC$，则 $\\angle ADC>90^\\circ$",
            "$\\because \\angle ADC$ 是 $\\triangle CBD$ 的外角",
            "$\\therefore \\angle ADC=\\angle B+\\angle BCD$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\therefore \\angle ADC>\\angle B$ 且 $\\angle ADC>\\angle BCD$",
            "又因为假设 $\\angle ADC>\\angle BDC$，所以 $\\angle ADC$ 大于 $\\triangle CBD$ 的全部三个内角，两个三角形不可能相似，矛盾",
            "若假设 $\\angle BDC>\\angle ADC$，用同样的外角关系可知 $\\angle BDC$ 大于 $\\triangle ACD$ 的全部三个内角，同样矛盾",
            "$\\therefore \\angle ADC=\\angle BDC=90^\\circ$（图中红色直角标记）"
          ],
          "why": "不能直接猜 $CD\\perp AB$；抓住 $\\angle ADC$ 和 $\\angle BDC$ 互为邻补角且分别是另一个三角形的外角，就能严格推出它们都是直角。"
        },
        {
          "title": "由相似求出 $AD\\cdot BD$ 的值",
          "work": [
            "$\\because \\triangle ACD\\sim\\triangle CBD$（对应顶点依次为 $A$ 对 $C$，$C$ 对 $B$，$D$ 对 $D$）",
            "$\\therefore \\dfrac{AD}{CD}=\\dfrac{CD}{BD}$（相似三角形的对应边成比例）",
            "$\\therefore AD\\cdot BD=CD^2=3^2=9$（交叉相乘并代入 $CD=3$）"
          ],
          "why": "两个直角三角形的直角都在点 $D$（图中淡橙色 $\\triangle ACD$ 与淡紫色 $\\triangle CBD$）：若按 $\\angle A=\\angle B$ 对应，由公共边 $CD=CD$ 可得两三角形全等，$AD=BD$ 可任意小，$AB$ 没有最小值；按题干对应顺序 $\\triangle ACD\\sim\\triangle CBD$，比例式里 $CD$ 同时出现在分子和分母中，交叉相乘正好把 $AD$ 和 $BD$ 的积变成定值 $9$。"
        },
        {
          "title": "用完全平方公式求 $AB$ 的最小值",
          "work": [
            "$\\because$ 点 $D$ 在线段 $AB$ 上",
            "$\\therefore AB=AD+BD$",
            "$AB^2=(AD+BD)^2=AD^2+2AD\\cdot BD+BD^2$",
            "$=(AD-BD)^2+4AD\\cdot BD$（因为 $(AD-BD)^2=AD^2-2AD\\cdot BD+BD^2$）",
            "$=(AD-BD)^2+4\\times 9=(AD-BD)^2+36$（代入 $AD\\cdot BD=9$）",
            "$\\because (AD-BD)^2\\ge 0$（任意实数的平方非负）",
            "$\\therefore AB^2\\ge 36$",
            "$\\because AB>0$",
            "$\\therefore AB\\ge 6$，当且仅当 $AD=BD=3$ 时取等号",
            "$\\therefore AB$ 的最小值为 $6$"
          ],
          "why": "已知两数之积求两数之和的最小值，把 $(AD+BD)^2$ 改写成 $(AD-BD)^2+4AD\\cdot BD$，就能利用平方非负直接看出最小值。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore AB$ 的最小值为 $6$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 255.74\"><polygon points=\"52.99,197.92 149.61,52.99 149.61,197.92\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"149.61,52.99 367.01,197.92 149.61,197.92\" fill=\"#7c3aed\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"52.99,197.92 367.01,197.92 149.61,52.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.61\" y1=\"52.99\" x2=\"149.61\" y2=\"197.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"149.61,187.92 159.61,187.92 159.61,197.92\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"149.61,187.92 139.61,187.92 139.61,197.92\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M65.19,179.62 A22,22 0 0,1 74.99,197.92\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M167.92,65.19 A22,22 0 0,1 149.61,74.99\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M149.61,78.99 A26,26 0 0,1 135.19,74.62\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M149.61,82.99 A30,30 0 0,1 132.97,77.95\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M339.01,197.92 A28,28 0 0,1 343.72,182.39\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M335.01,197.92 A32,32 0 0,1 340.39,180.17\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"52.99\" cy=\"197.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.99\" y=\"203.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"367.01\" cy=\"197.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.01\" y=\"203.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"149.61\" cy=\"52.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.61\" y=\"41.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"149.61\" cy=\"197.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.61\" y=\"216.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"155.61\" y=\"137.7\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#e11d48\">3</text></svg>",
          "caption": "$CD\\perp AB$ 且 $\\triangle ACD\\sim\\triangle CBD$（以 $AD=2$，$BD=4.5$ 为例）",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ACD$"
            },
            {
              "color": "#7c3aed",
              "style": "fill",
              "label": "$\\triangle CBD$，与 $\\triangle ACD$ 相似"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "$CD\\perp AB$，$CD=3$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "对应角 $\\angle A=\\angle BCD$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "对应角 $\\angle ACD=\\angle B$"
            }
          ]
        }
      ],
      "check": "取 $AD=BD=3$，$CD=3$ 且 $CD\\perp AB$，此时 $AB=6$，$\\triangle ACD$ 和 $\\triangle CBD$ 都是直角边为 $3$ 的等腰直角三角形，满足 $\\triangle ACD\\sim\\triangle CBD$；若取 $AD=2$，$BD=4.5$，则 $AD\\cdot BD=9$，但 $AB=6.5>6$。故最小值确为 $6$。",
      "pitfalls": [
        "没有按字母顺序对应顶点，把 $\\triangle ACD$ 与 $\\triangle CBD$ 错写成 $\\dfrac{AD}{BD}=\\dfrac{CD}{CD}$，无法求出 $AB$ 的下界。",
        "直接凭感觉当成等腰直角三角形取 $AD=BD=3$，缺少证明 $CD\\perp AB$ 和证明 $AB\\ge 6$ 的依据，在解答题中会丢步分。"
      ],
      "summary": "一线段把三角形分成两个相似三角形时，先用外角推出该线段是高，再列对应边比例得乘积定值，用 $(x+y)^2=(x-y)^2+4xy$ 求和的最小值。"
    },
    "8": {
      "answer": "$23:13$",
      "knowledge": [
        {
          "name": "等高三角形的面积比等于底的比",
          "content": "两个三角形的高相等时，它们面积的比等于对应底边的比。题目给出一边上的线段比、求面积比或反过来由面积比求线段比时用。"
        },
        {
          "name": "梯形与三角形的面积关系",
          "content": "梯形面积等于上底加下底的和乘高除以 $2$。连一条对角线后，梯形被分成两个同高的三角形，它们的面积比等于上底与下底的比。"
        }
      ],
      "keys": [
        {
          "q": "梯形 $ABCD$ 中，$AD\\parallel BC$",
          "m": "上下底平行，所以 $\\triangle ABD$ 和 $\\triangle ABC$ 的高都等于梯形的高。",
          "at": [
            [
              1,
              "$\\because$ 梯形 $ABCD$ 中 $AD\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AM:BM=2:3$",
          "m": "$AM$ 占 $AB$ 的 $\\dfrac{2}{5}$，$BM$ 占 $AB$ 的 $\\dfrac{3}{5}$，连 $MD$、$MC$ 就能按底边比求出 $\\triangle AMD$ 和 $\\triangle BMC$ 的面积。",
          "at": [
            [
              2,
              "$\\because AM:BM=2:3$"
            ]
          ]
        },
        {
          "q": "$AD:BC=2:3$",
          "m": "$\\triangle ABD$ 的面积占梯形的 $\\dfrac{2}{5}$，$\\triangle ABC$ 的面积占梯形的 $\\dfrac{3}{5}$。",
          "at": [
            [
              1,
              "$\\because AD:BC=2:3$"
            ]
          ]
        },
        {
          "q": "点 $N$ 在边 $CD$ 上",
          "m": "点 $N$ 不能超出线段 $CD$，所以上部四边形 $AMND$ 的面积最大只能到 $S_{\\triangle AMD}+S_{\\triangle MCD}$，用来检验两种面积比情况是否都成立。",
          "at": [
            [
              3,
              "$\\because$ 点 $N$ 在边 $CD$ 上"
            ]
          ]
        },
        {
          "q": "分成两部分的面积比为 $1:2$",
          "m": "可能是上部占 $\\dfrac{1}{3}$、下部占 $\\dfrac{2}{3}$，也可能是上部占 $\\dfrac{2}{3}$、下部占 $\\dfrac{1}{3}$，两种都要检验。",
          "at": [
            [
              3,
              "$MN$ 将梯形分成两部分的面积比为 $1:2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$CN:DN=$",
          "m": "先算出 $\\triangle MNC$ 和 $\\triangle MND$ 的面积，再用等高三角形面积比等于底边比，注意分子是 $CN$、分母是 $DN$。"
        }
      ],
      "idea": "设梯形面积为 $S$，连接对角线 $BD$、$AC$ 与辅助线 $MD$、$MC$，依次用总面积 $S$ 表示 $\\triangle AMD$、$\\triangle BMC$、$\\triangle MCD$ 的面积；接着检验上部面积占 $\\dfrac{1}{3}S$ 和 $\\dfrac{2}{3}S$ 两种情况，排掉不可能的一种，最后由 $\\triangle MNC$ 与 $\\triangle MND$ 的面积比求出 $CN:DN$。",
      "steps": [
        {
          "title": "用梯形总面积 $S$ 表示 $S_{\\triangle ABD}$ 和 $S_{\\triangle ABC}$",
          "work": [
            "设梯形 $ABCD$ 的面积为 $S$，高为 $h$，连接 $BD$、$AC$（图中两条蓝色虚线）",
            "$\\because$ 梯形 $ABCD$ 中 $AD\\parallel BC$",
            "$\\therefore \\triangle ABD$ 以 $AD$ 为底的高和 $\\triangle ABC$ 以 $BC$ 为底的高都等于 $h$",
            "$S_{\\triangle ABD}=\\dfrac{1}{2}AD\\cdot h$，$S_{\\triangle ABC}=\\dfrac{1}{2}BC\\cdot h$，$S=\\dfrac{1}{2}(AD+BC)\\cdot h$",
            "$\\because AD:BC=2:3$",
            "$\\therefore S_{\\triangle ABD}=\\dfrac{2}{2+3}S=\\dfrac{2}{5}S$，$S_{\\triangle ABC}=\\dfrac{3}{2+3}S=\\dfrac{3}{5}S$"
          ],
          "why": "把所有三角形的面积都换算成梯形总面积 $S$ 的几分之几，就能直接做加减比较。"
        },
        {
          "title": "连接 $MD$、$MC$，求出 $\\triangle AMD$、$\\triangle BMC$ 和 $\\triangle MCD$ 的面积",
          "work": [
            "连接 $MD$、$MC$（图中两条红色虚线）",
            "$\\because AM:BM=2:3$",
            "$\\therefore \\dfrac{AM}{AB}=\\dfrac{2}{5}$，$\\dfrac{BM}{AB}=\\dfrac{3}{5}$",
            "$\\because \\triangle AMD$ 与 $\\triangle ABD$ 分别以 $AM$、$AB$ 为底时高相同（都是点 $D$ 到直线 $AB$ 的距离）",
            "$\\therefore S_{\\triangle AMD}=\\dfrac{2}{5}S_{\\triangle ABD}=\\dfrac{2}{5}\\times\\dfrac{2}{5}S=\\dfrac{4}{25}S$（等高三角形的面积比等于底的比）",
            "$\\because \\triangle BMC$ 与 $\\triangle ABC$ 分别以 $BM$、$AB$ 为底时高相同（都是点 $C$ 到直线 $AB$ 的距离）",
            "$\\therefore S_{\\triangle BMC}=\\dfrac{3}{5}S_{\\triangle ABC}=\\dfrac{3}{5}\\times\\dfrac{3}{5}S=\\dfrac{9}{25}S$（等高三角形的面积比等于底的比）",
            "$\\therefore S_{\\triangle MCD}=S-S_{\\triangle AMD}-S_{\\triangle BMC}=S-\\dfrac{4}{25}S-\\dfrac{9}{25}S=\\dfrac{12}{25}S$"
          ],
          "why": "$MN$ 把梯形分成两块不规则四边形，连 $MD$、$MC$ 后，上部四边形 $AMND$ 就拆成已知面积的 $\\triangle AMD$ 和随 $N$ 移动的 $\\triangle MND$。"
        },
        {
          "title": "分类检验面积比 $1:2$ 的两种情况",
          "work": [
            "$MN$ 将梯形分成两部分的面积比为 $1:2$，故上部四边形 $AMND$（图中淡橙色区域）的面积可能是 $\\dfrac{1}{3}S$ 或 $\\dfrac{2}{3}S$",
            "$\\because$ 点 $N$ 在边 $CD$ 上，$\\triangle MND$ 在 $\\triangle MCD$ 内部（或与 $\\triangle MCD$ 重合）",
            "$\\therefore$ 四边形 $AMND$ 的面积 $=S_{\\triangle AMD}+S_{\\triangle MND}\\le S_{\\triangle AMD}+S_{\\triangle MCD}=\\dfrac{4}{25}S+\\dfrac{12}{25}S=\\dfrac{16}{25}S$",
            "$\\because \\dfrac{16}{25}=\\dfrac{48}{75}<\\dfrac{50}{75}=\\dfrac{2}{3}$",
            "$\\therefore$ 四边形 $AMND$ 的面积不可能等于 $\\dfrac{2}{3}S$，只能等于 $\\dfrac{1}{3}S$"
          ],
          "why": "题目没说哪一部分占 $1$ 份、哪一部分占 $2$ 份，必须把两种可能都检验一遍，算出上限 $\\dfrac{16}{25}S$ 就能立刻排除 $\\dfrac{2}{3}S$。"
        },
        {
          "title": "求出 $S_{\\triangle MND}$、$S_{\\triangle MNC}$ 与 $CN:DN$",
          "work": [
            "$S_{\\triangle MND}=$ 四边形 $AMND$ 的面积 $-S_{\\triangle AMD}=\\dfrac{1}{3}S-\\dfrac{4}{25}S=\\dfrac{25}{75}S-\\dfrac{12}{75}S=\\dfrac{13}{75}S$",
            "$S_{\\triangle MNC}=S_{\\triangle MCD}-S_{\\triangle MND}=\\dfrac{12}{25}S-\\dfrac{13}{75}S=\\dfrac{36}{75}S-\\dfrac{13}{75}S=\\dfrac{23}{75}S$",
            "$\\because \\triangle MNC$ 与 $\\triangle MND$ 分别以 $CN$、$DN$ 为底时高相同（都是点 $M$ 到直线 $CD$ 的距离）",
            "$\\therefore \\dfrac{CN}{DN}=\\dfrac{S_{\\triangle MNC}}{S_{\\triangle MND}}=\\dfrac{\\dfrac{23}{75}S}{\\dfrac{13}{75}S}=\\dfrac{23}{13}$（等高三角形的面积比等于底的比）",
            "$\\therefore CN:DN=23:13$"
          ],
          "why": "$\\triangle MNC$ 和 $\\triangle MND$ 共用顶点 $M$、底边在同一条边 $CD$ 上，底边之比直接等于面积之比。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\therefore CN:DN=23:13$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 254.67\"><polygon points=\"96.33,48.11 79.8,110.11 325.39,104.08 303,48.11\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"96.33,48.11 55,203.11 365,203.11 303,48.11\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.8\" y1=\"110.11\" x2=\"325.39\" y2=\"104.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55\" y1=\"203.11\" x2=\"303\" y2=\"48.11\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"96.33\" y1=\"48.11\" x2=\"365\" y2=\"203.11\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.8\" y1=\"110.11\" x2=\"303\" y2=\"48.11\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.8\" y1=\"110.11\" x2=\"365\" y2=\"203.11\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"96.33\" cy=\"48.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"80.33\" y=\"42.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"303\" cy=\"48.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"310\" y=\"42.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"55\" cy=\"203.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38\" y=\"209.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"365\" cy=\"203.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"373\" y=\"209.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"79.8\" cy=\"110.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"58.8\" y=\"114.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"325.39\" cy=\"104.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"334.39\" y=\"108.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text></svg>",
          "caption": "连接对角线 $BD$、$AC$ 与辅助线 $MD$、$MC$ 拆分梯形面积",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "上部四边形 $AMND$，面积占梯形的 $\\dfrac{1}{3}$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对角线 $BD$、$AC$，用于求 $S_{\\triangle ABD}$ 与 $S_{\\triangle ABC}$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $MD$、$MC$，把梯形拆成 $\\triangle AMD$、$\\triangle BMC$ 和 $\\triangle MCD$"
            }
          ]
        }
      ],
      "check": "核对下部面积：四边形 $MBCN$ 的面积 $=S_{\\triangle BMC}+S_{\\triangle MNC}=\\dfrac{9}{25}S+\\dfrac{23}{75}S=\\dfrac{27+23}{75}S=\\dfrac{50}{75}S=\\dfrac{2}{3}S$，上部面积为 $\\dfrac{1}{3}S$，两部分面积之比恰好是 $1:2$。",
      "pitfalls": [
        "把所求的顺序写反，算出 $DN:CN=13:23$ 就直接填 $13:23$，没有看清题目问的是 $CN:DN$。",
        "忘记分类检验，如果设 $\\dfrac{DN}{CD}=t$，直接按上部占 $\\dfrac{2}{3}$ 列式 $\\dfrac{4}{25}+\\dfrac{12}{25}t=\\dfrac{2}{3}$ 会得出 $t=\\dfrac{19}{18}>1$，却没有检查点 $N$ 在边 $CD$ 上要求 $DN\\le CD$（即 $t\\le 1$），误以为有两个答案。"
      ],
      "summary": "梯形里一条截线分面积求线段比：连截线一端点与另一腰两端的辅助线，把四边形拆成三角形，用总面积 $S$ 算出各块占比再转化成底边比。"
    },
    "9": {
      "answer": "26",
      "knowledge": [
        {
          "name": "三角形的内心、外心与垂径定理",
          "content": "三角形的内心是三条角平分线的交点，外心是外接圆的圆心。垂径定理：垂直于弦的直径（或过圆心且垂直于弦的直线）平分这条弦。"
        },
        {
          "name": "圆周角定理的推论与三角形相似",
          "content": "同弧或等弧所对的圆周角相等；相等的圆周角所对的弧和弦也相等。两个三角形有两组角分别相等时相似，对应边成比例。"
        }
      ],
      "keys": [
        {
          "q": "内心与外心的连线垂直于一个角的角平分线",
          "m": "设这个角为 $\\angle A$，内心为 $I$，外心为 $O$，延长角平分线 $AI$ 交外接圆于点 $D$，由 $OI\\perp AD$ 和垂径定理直接得出 $AI=DI$。",
          "at": [
            [
              1,
              "$\\because OI\\perp AD$，且 $O$ 是 $\\odot O$ 的圆心，$AD$ 是 $\\odot O$ 的弦"
            ]
          ]
        },
        {
          "q": "奇异角的两边长为 $36$ 和 $16$",
          "m": "即 $AB=36$，$AC=16$，把它们代入两对相似三角形的比例式就能分别求出 $BE$ 和 $CE$。",
          "at": [
            [
              3,
              "$\\therefore BE=\\dfrac{DC}{AD}\\cdot AB=\\dfrac{1}{2}\\times 36=18$"
            ],
            [
              4,
              "$\\therefore CE=\\dfrac{DB}{AD}\\cdot AC=\\dfrac{1}{2}\\times 16=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "另一条边的长度",
          "m": "也就是求奇异角 $\\angle A$ 的对边 $BC$ 的长，把 $BC$ 拆成 $BE+CE$ 来求。"
        }
      ],
      "idea": "先读懂新定义：设奇异角为 $\\angle A$，内心为 $I$、外心为 $O$，则 $OI\\perp AI$。作出外接圆 $\\odot O$，延长 $AI$ 交 $BC$ 于点 $E$、交 $\\odot O$ 于点 $D$；先证 $AI=DI=DB=DC$（即 $AD=2DB=2DC$），再用两对相似三角形分别把 $BE$ 和 $CE$ 算出来相加。",
      "steps": [
        {
          "title": "作外接圆并延长 $AI$，由垂径定理证 $AI=DI$",
          "work": [
            "按题意设 $\\triangle ABC$ 的奇异角是 $\\angle A$，$AB=36$，$AC=16$，内心是 $I$（三条角平分线的交点），外心是 $O$（外接圆的圆心），则 $OI\\perp AI$",
            "作 $\\triangle ABC$ 的外接圆 $\\odot O$（图中蓝色虚线圆），延长 $AI$ 交 $BC$ 于点 $E$，交 $\\odot O$ 于点 $D$（图中红色虚线 $ID$）",
            "$\\because AB=36\\ne 16=AC$，$\\triangle ABC$ 不是以 $A$ 为顶点的等腰三角形，$O$ 与 $I$ 不重合且 $O$ 不在弦 $AD$ 上",
            "$\\because OI\\perp AD$，且 $O$ 是 $\\odot O$ 的圆心，$AD$ 是 $\\odot O$ 的弦",
            "$\\therefore AI=DI$（垂径定理：过圆心垂直于弦的直线平分弦）"
          ],
          "why": "“外心”提醒我们画出外接圆 $\\odot O$，延长角平分线 $AI$ 得到弦 $AD$ 后，$OI\\perp AD$ 正好套上垂径定理。"
        },
        {
          "title": "连接 $DB$、$DC$、$BI$，证明 $DB=DC=DI$，从而 $AD=2DB=2DC$",
          "work": [
            "连接 $DB$、$DC$（图中红色虚线）和 $BI$（图中绿色虚线）",
            "$\\because I$ 是 $\\triangle ABC$ 的内心",
            "$\\therefore AD$ 平分 $\\angle BAC$，$BI$ 平分 $\\angle ABC$，即 $\\angle BAD=\\angle CAD$，$\\angle ABI=\\angle CBI$",
            "$\\because \\angle BAD=\\angle CAD$",
            "$\\therefore \\overset{\\frown}{BD}=\\overset{\\frown}{CD}$，$DB=DC$（同圆中相等的圆周角所对的弧相等、所对的弦相等）",
            "$\\because \\angle DBC$ 和 $\\angle DAC$ 都对 $\\overset{\\frown}{CD}$",
            "$\\therefore \\angle DBC=\\angle DAC=\\angle BAI$（同弧所对的圆周角相等）",
            "$\\therefore \\angle DBI=\\angle DBC+\\angle CBI=\\angle BAI+\\angle ABI$",
            "$\\because \\angle BID$ 是 $\\triangle ABI$ 的外角",
            "$\\therefore \\angle BID=\\angle BAI+\\angle ABI$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\therefore \\angle DBI=\\angle BID$",
            "$\\therefore DB=DI$（等角对等边）",
            "$\\because AI=DI$（第 1 步已证），$DB=DC=DI$",
            "$\\therefore AD=AI+DI=2DI=2DB=2DC$（图中 $AI=DI=DB=DC$，红短线标出 $AI$、$DB$、$DC$ 等长）"
          ],
          "why": "内心平分内角，再配外接圆的圆周角，就能证明 $\\triangle DBI$ 是等腰三角形，把 $DI$ 转化到圆周上的弦 $DB$ 和 $DC$。"
        },
        {
          "title": "证 $\\triangle ABE\\sim\\triangle ADC$，求出 $BE$",
          "work": [
            "在 $\\triangle ABE$ 和 $\\triangle ADC$ 中：",
            "$\\angle BAE=\\angle DAC$（$AD$ 平分 $\\angle BAC$）",
            "$\\angle ABE=\\angle ADC$（同圆中 $\\overset{\\frown}{AC}$ 所对的圆周角相等）",
            "$\\therefore \\triangle ABE\\sim\\triangle ADC$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{BE}{DC}=\\dfrac{AB}{AD}$（相似三角形的对应边成比例）",
            "$\\because AD=2DC$（第 2 步已证），即 $\\dfrac{DC}{AD}=\\dfrac{1}{2}$",
            "$\\therefore BE=\\dfrac{DC}{AD}\\cdot AB=\\dfrac{1}{2}\\times 36=18$"
          ],
          "why": "已知 $AB=36$ 和 $\\dfrac{DC}{AD}=\\dfrac{1}{2}$，找同时包含 $AB$、$BE$ 和 $AD$、$DC$ 的一对相似三角形，就能直接算出 $BE$。"
        },
        {
          "title": "证 $\\triangle ACE\\sim\\triangle ADB$，求出 $CE$ 和 $BC$",
          "work": [
            "在 $\\triangle ACE$ 和 $\\triangle ADB$ 中：",
            "$\\angle CAE=\\angle DAB$（$AD$ 平分 $\\angle BAC$）",
            "$\\angle ACE=\\angle ADB$（点 $C$、$D$ 在弦 $AB$ 的同侧，同弧 $\\overset{\\frown}{AB}$ 所对的圆周角相等）",
            "$\\therefore \\triangle ACE\\sim\\triangle ADB$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{CE}{DB}=\\dfrac{AC}{AD}$（相似三角形的对应边成比例）",
            "$\\because AD=2DB$（第 2 步已证），即 $\\dfrac{DB}{AD}=\\dfrac{1}{2}$",
            "$\\therefore CE=\\dfrac{DB}{AD}\\cdot AC=\\dfrac{1}{2}\\times 16=8$",
            "$\\therefore BC=BE+CE=18+8=26$"
          ],
          "why": "用完全相同的办法再求 $CE$，把 $BE$ 和 $CE$ 相加就得到第三边 $BC$ 的长度。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\therefore BC=BE+CE=18+8=26$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 422.48\"><circle cx=\"210\" cy=\"212.48\" r=\"165.78\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\"/><polygon points=\"60.93,139.96 359.07,139.96 161.69,53.9\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.93\" y1=\"139.96\" x2=\"168.59\" y2=\"100.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"212.48\" x2=\"168.59\" y2=\"100.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.59\" y1=\"100.24\" x2=\"276.25\" y2=\"60.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.25\" y1=\"60.52\" x2=\"359.07\" y2=\"139.96\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.25\" y1=\"60.52\" x2=\"161.69\" y2=\"53.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"359.07\" y1=\"139.96\" x2=\"168.59\" y2=\"100.24\" stroke=\"#16a34a\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"171.71,108.68 163.26,111.8 160.15,103.35\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"113.03\" y1=\"115.41\" x2=\"116.49\" y2=\"124.79\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"321.12\" y1=\"96.63\" x2=\"314.2\" y2=\"103.85\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"218.68\" y1=\"62.2\" x2=\"219.26\" y2=\"52.22\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"60.93\" cy=\"139.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.93\" y=\"145.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"359.07\" cy=\"139.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"367.07\" y=\"147.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"161.69\" cy=\"53.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"153.69\" y=\"42.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"276.25\" cy=\"60.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"283.25\" y=\"52.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"222.42\" cy=\"80.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"220.42\" y=\"99.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"168.59\" cy=\"100.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"153.59\" y=\"90.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><circle cx=\"210\" cy=\"212.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217\" y=\"220.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"78\" y=\"84\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">16</text><text x=\"152.31\" y=\"155.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">36</text></svg>",
          "caption": "作外接圆 $\\odot O$，延长角平分线 $AI$ 交 $BC$ 于 $E$、交 $\\odot O$ 于 $D$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$\\triangle ABC$ 的外接圆 $\\odot O$（本题中 $\\angle C$ 是钝角，圆心 $O$ 在三角形外）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $ID$、$DB$、$DC$，红短线标记 $AI=DB=DC$（同时 $DI=AI$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "辅助线 $BI$，用于证明 $\\angle DBI=\\angle BID$"
            }
          ]
        }
      ],
      "check": "检验三边 $36$、$16$、$26$ 能否组成三角形：$16+26=42>36$，满足两边之和大于第三边；并且 $BE:CE=18:8=9:4$，与 $AB:AC=36:16=9:4$ 一致（满足角平分线分对边的比等于两边之比）。",
      "pitfalls": [
        "看到新名词“奇异三角形”发慌，其实只要先画外接圆、把“内心和外心连线垂直角平分线”翻译成 $OI\\perp AI$，就是标准的垂径定理和圆周角问题。",
        "写相似比例时把对应边写反，错把 $\\triangle ABE\\sim\\triangle ADC$ 写成 $\\dfrac{BE}{AD}=\\dfrac{AB}{DC}$，导致算不出 $BE=\\dfrac{1}{2}AB$。"
      ],
      "summary": "同时出现三角形的内心和外心时，画外接圆并延长角平分线交圆于一点，常用垂径定理、等腰三角形 $DB=DC=DI$ 与圆周角相似解题。"
    },
    "10": {
      "answer": "12",
      "knowledge": [
        {
          "name": "函数图象交点与方程的根",
          "content": "两个函数图象交点的横坐标，就是联立两个函数表达式得到的方程的实数根。要求所有交点坐标都是整数，既要考虑方程所有实数根都是整数的情形，也不能遗漏部分因子无实数根、只剩已知整点交点的情形。"
        },
        {
          "name": "一元二次方程根的判别式与平方差分解",
          "content": "方程 $x^2+bx+c=0$（$b$、$c$ 为整数）的判别式 $\\Delta=b^2-4c$。当 $\\Delta<0$ 时无实数根；当 $\\Delta\\ge 0$ 时，根是整数要求 $\\Delta$ 等于某个非负整数的平方。遇到 $u^2-k^2=N$ 时，用平方差公式 $(u-k)(u+k)=N$ 按因数分解求整数解。"
        }
      ],
      "keys": [
        {
          "q": "二次函数 $y=x^2+(a-7)x+6$",
          "m": "与反比例函数联立后可以因式分解出一个固定的公因式 $(x-1)$。",
          "at": [
            [
              1,
              "$y=x^2+(a-7)x+6$"
            ]
          ]
        },
        {
          "q": "反比例函数 $y=\\frac{a}{x}$",
          "m": "自变量 $x\\ne 0$，并且横坐标 $x$ 与纵坐标 $y$ 满足 $xy=a$。",
          "at": [
            [
              1,
              "$y=\\dfrac{a}{x}$"
            ]
          ]
        },
        {
          "q": "所有交点横、纵坐标都是整数",
          "m": "两图象一定交于整点 $(1,a)$；其余部分既可以没有实数交点（此时全部交点就是 $(1,a)$），也可以有交点且全是整点。",
          "at": [
            [
              2,
              "① 当 $\\Delta<0$ 时，方程 $x^2+(a-6)x+a=0$ 没有实数根"
            ],
            [
              3,
              "② 当 $\\Delta\\ge 0$ 时，方程 $x^2+(a-6)x+a=0$ 有实数根"
            ]
          ]
        },
        {
          "q": "正整数 $a$",
          "m": "$a$ 必须是大于 $0$ 的整数，所以后面算出的 $a=0$ 必须舍去。",
          "at": [
            [
              3,
              "解得 $a=16$ 或 $a=0$（$a$ 是正整数，舍去 $a=0$）"
            ]
          ]
        }
      ],
      "idea": "联立两函数并去分母，按含 $a$ 与不含 $a$ 分组因式分解，发现两图象恒交于整点 $(1,a)$，其余交点由 $x^2+(a-6)x+a=0$ 决定；再分判别式 $\\Delta<0$（无其余交点）和 $\\Delta\\ge 0$（其余交点全是整点）两类计数。",
      "steps": [
        {
          "title": "联立两函数并因式分解",
          "work": [
            "联立 $y=x^2+(a-7)x+6$ 与 $y=\\dfrac{a}{x}$（$x\\ne 0$），得 $x^2+(a-7)x+6=\\dfrac{a}{x}$",
            "两边都乘 $x$，移项得 $x^3+(a-7)x^2+6x-a=0$",
            "把不含 $a$ 的项和含 $a$ 的项分开：$(x^3-7x^2+6x)+a(x^2-1)=0$",
            "$x(x-1)(x-6)+a(x-1)(x+1)=0$（分别因式分解）",
            "$(x-1)[x(x-6)+a(x+1)]=0$（提取公因式 $x-1$）",
            "$(x-1)[x^2+(a-6)x+a]=0$（括号内展开合并）",
            "当 $x=1$ 时，$y=\\dfrac{a}{1}=a$；因为 $a$ 是正整数，所以两图象一定经过整点 $(1,a)$"
          ],
          "why": "高次方程看起来吓人，把含参数 $a$ 的项和不含 $a$ 的项拆开分组，公因式 $(x-1)$ 马上就会露出来，剩下的只是二次方程。"
        },
        {
          "title": "第一类：二次方程无实数根（$\\Delta<0$）",
          "work": [
            "其余交点的横坐标满足 $x^2+(a-6)x+a=0$（当 $x=0$ 时左边为 $a>0$，所以 $x=0$ 不是根）",
            "计算判别式：$\\Delta=(a-6)^2-4a=a^2-12a+36-4a=a^2-16a+36=(a-8)^2-28$",
            "① 当 $\\Delta<0$ 时，方程 $x^2+(a-6)x+a=0$ 没有实数根，两图象只有一个交点 $(1,a)$，横、纵坐标都是整数（见第一幅图 $a=8$）",
            "由 $(a-8)^2-28<0$ 得 $(a-8)^2<28$",
            "$\\because 5^2=25<28<36=6^2$，$a$ 是整数",
            "$\\therefore |a-8|\\le 5$，即 $-5\\le a-8\\le 5$",
            "解得 $3\\le a\\le 13$",
            "这里共有 $3$，$4$，$5$，$6$，$7$，$8$，$9$，$10$，$11$，$12$，$13$，计 $11$ 个正整数 $a$"
          ],
          "why": "题目说“所有交点横、纵坐标都是整数”，如果二次方程没有实根，整幅图只有 $(1,a)$ 这一个交点，点 $(1,a)$ 已经是整点，这一类最容易被漏掉。"
        },
        {
          "title": "第二类：二次方程有实数根（$\\Delta\\ge 0$）且交点全为整点",
          "work": [
            "② 当 $\\Delta\\ge 0$ 时，方程 $x^2+(a-6)x+a=0$ 有实数根，且只要横坐标 $x$ 是整数，纵坐标 $y=x^2+(a-7)x+6$ 也必然是整数",
            "由求根公式 $x=\\dfrac{-(a-6)\\pm\\sqrt{\\Delta}}{2}$，两根都是整数要求 $\\Delta$ 是某个非负整数 $k$ 的平方，即 $(a-8)^2-28=k^2$",
            "移项并令 $u=|a-8|$（$u$ 是非负整数），得 $u^2-k^2=28$",
            "$(u-k)(u+k)=28$（平方差公式）",
            "$\\because u+k$ 与 $u-k$ 相加得 $2u$（偶数），所以 $u+k$ 与 $u-k$ 同为奇数或同为偶数；又乘积 $28$ 是偶数且 $u+k\\ge u-k>0$",
            "$\\therefore u-k$ 与 $u+k$ 都是正偶数，而 $28$ 拆成两个正偶数相乘只有 $28=2\\times 14$",
            "$\\therefore u-k=2$，$u+k=14$，解得 $u=8$，$k=6$",
            "由 $|a-8|=8$ 得 $a-8=8$ 或 $a-8=-8$，解得 $a=16$ 或 $a=0$（$a$ 是正整数，舍去 $a=0$）",
            "检验 $a=16$：方程为 $x^2+10x+16=0$，即 $(x+2)(x+8)=0$，得 $x=-2$ 或 $x=-8$，对应交点 $(-2,-8)$ 和 $(-8,-2)$ 都是整点（见第二幅图）",
            "综合两类，符合条件的正整数 $a$ 共有 $11+1=12$（个）"
          ],
          "why": "把 $(a-8)^2-k^2=28$ 用平方差公式分解成两个整数的积，就能把所有可能的 $a$ 全部找齐，不会漏解。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "综合两类，符合条件的正整数 $a$ 共有 $11+1=12$（个）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 325.33\"><line x1=\"24\" y1=\"189.33\" x2=\"376\" y2=\"189.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"301.33\" x2=\"200\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,189.33 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M200,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"88,32 89.2,34.39 90.4,36.74 91.6,39.06 92.8,41.36 94,43.63 95.2,45.86 96.4,48.07 97.6,50.24 98.8,52.38 100,54.5 101.2,56.59 102.4,58.64 103.6,60.67 104.8,62.66 106,64.63 107.2,66.56 108.4,68.47 109.6,70.34 110.8,72.19 112,74 113.2,75.79 114.4,77.54 115.6,79.27 116.8,80.96 118,82.63 119.2,84.26 120.4,85.87 121.6,87.44 122.8,88.98 124,90.5 125.2,91.98 126.4,93.44 127.6,94.86 128.8,96.26 130,97.63 131.2,98.96 132.4,100.27 133.6,101.54 134.8,102.79 136,104 137.2,105.19 138.4,106.34 139.6,107.47 140.8,108.56 142,109.63 143.2,110.66 144.4,111.67 145.6,112.64 146.8,113.59 148,114.5 149.2,115.39 150.4,116.24 151.6,117.07 152.8,117.86 154,118.63 155.2,119.36 156.4,120.07 157.6,120.74 158.8,121.39 160,122 161.2,122.59 162.4,123.14 163.6,123.67 164.8,124.16 166,124.63 167.2,125.06 168.4,125.47 169.6,125.84 170.8,126.19 172,126.5 173.2,126.78 174.4,127.04 175.6,127.27 176.8,127.46 178,127.63 179.2,127.76 180.4,127.87 181.6,127.94 182.8,127.99 184,128 185.2,127.99 186.4,127.94 187.6,127.87 188.8,127.76 190,127.63 191.2,127.46 192.4,127.27 193.6,127.04 194.8,126.78 196,126.5 197.2,126.19 198.4,125.84 199.6,125.47 200.8,125.06 202,124.63 203.2,124.16 204.4,123.67 205.6,123.14 206.8,122.59 208,122 209.2,121.39 210.4,120.74 211.6,120.07 212.8,119.36 214,118.63 215.2,117.86 216.4,117.07 217.6,116.24 218.8,115.39 220,114.5 221.2,113.59 222.4,112.64 223.6,111.67 224.8,110.66 226,109.63 227.2,108.56 228.4,107.47 229.6,106.34 230.8,105.18 232,104 233.2,102.79 234.4,101.54 235.6,100.27 236.8,98.96 238,97.63 239.2,96.26 240.4,94.86 241.6,93.44 242.8,91.98 244,90.5 245.2,88.99 246.4,87.44 247.6,85.87 248.8,84.26 250,82.63 251.2,80.96 252.4,79.27 253.6,77.54 254.8,75.78 256,74 257.2,72.19 258.4,70.34 259.6,68.47 260.8,66.56 262,64.63 263.2,62.66 264.4,60.67 265.6,58.64 266.8,56.58 268,54.5 269.2,52.39 270.4,50.24 271.6,48.07 272.8,45.86 274,43.63 275.2,41.36 276.4,39.06 277.6,36.74 278.8,34.38 280,32\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"217.6,34.18 218.53,41.97 219.46,49.01 220.39,55.41 221.32,61.25 222.25,66.61 223.18,71.53 224.11,76.07 225.04,80.28 225.97,84.19 226.9,87.82 227.83,91.21 228.76,94.39 229.69,97.36 230.62,100.15 231.55,102.78 232.48,105.26 233.41,107.6 234.34,109.81 235.27,111.91 236.2,113.9 237.13,115.79 238.06,117.59 238.99,119.3 239.92,120.93 240.85,122.49 241.78,123.98 242.71,125.4 243.64,126.76 244.57,128.07 245.5,129.32 246.43,130.52 247.36,131.68 248.29,132.79 249.22,133.85 250.15,134.88 251.08,135.87 252.01,136.83 252.94,137.75 253.87,138.64 254.8,139.5 255.73,140.34 256.66,141.14 257.59,141.92 258.52,142.67 259.45,143.4 260.38,144.11 261.31,144.79 262.24,145.46 263.17,146.11 264.1,146.73 265.03,147.34 265.96,147.93 266.89,148.51 267.82,149.07 268.75,149.61 269.68,150.14 270.61,150.66 271.54,151.16 272.47,151.65 273.4,152.13 274.33,152.6 275.26,153.05 276.19,153.49 277.12,153.93 278.05,154.35 278.98,154.76 279.91,155.16 280.84,155.55 281.77,155.94 282.7,156.31 283.63,156.68 284.56,157.04 285.49,157.39 286.42,157.74 287.35,158.07 288.28,158.4 289.21,158.72 290.14,159.04 291.07,159.35 292,159.65 292.93,159.95 293.86,160.24 294.79,160.53 295.72,160.81 296.65,161.08 297.58,161.35 298.51,161.61 299.44,161.87 300.37,162.13 301.3,162.38 302.23,162.62 303.16,162.86 304.09,163.1 305.02,163.33 305.95,163.56 306.88,163.78 307.81,164 308.74,164.22 309.67,164.43 310.6,164.64 311.53,164.85 312.46,165.05 313.39,165.25 314.32,165.45 315.25,165.64 316.18,165.83 317.11,166.02 318.04,166.2 318.97,166.38 319.9,166.56 320.83,166.73 321.76,166.91 322.69,167.08 323.62,167.24 324.55,167.41 325.48,167.57 326.41,167.73 327.34,167.89 328.27,168.04 329.2,168.2 330.13,168.35 331.06,168.5 331.99,168.64 332.92,168.79 333.85,168.93 334.78,169.07 335.71,169.21 336.64,169.35 337.57,169.48 338.5,169.62 339.43,169.75 340.36,169.88 341.29,170.01 342.22,170.13 343.15,170.26 344.08,170.38 345.01,170.5 345.94,170.62 346.87,170.74 347.8,170.86 348.73,170.97 349.66,171.09 350.59,171.2 351.52,171.31 352.45,171.42 353.38,171.53 354.31,171.64 355.24,171.74 356.17,171.85 357.1,171.95 358.03,172.05 358.96,172.16 359.89,172.25 360.82,172.35 361.75,172.45 362.68,172.55 363.61,172.64 364.54,172.74 365.47,172.83 366.4,172.92\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"33.6,205.74 34.48,205.83 35.37,205.92 36.25,206.01 37.14,206.1 38.02,206.19 38.9,206.28 39.79,206.38 40.67,206.47 41.56,206.57 42.44,206.66 43.32,206.76 44.21,206.86 45.09,206.96 45.98,207.06 46.86,207.16 47.74,207.27 48.63,207.37 49.51,207.48 50.4,207.59 51.28,207.69 52.16,207.8 53.05,207.92 53.93,208.03 54.82,208.14 55.7,208.26 56.58,208.37 57.47,208.49 58.35,208.61 59.24,208.73 60.12,208.85 61,208.98 61.89,209.1 62.77,209.23 63.66,209.36 64.54,209.49 65.42,209.62 66.31,209.76 67.19,209.89 68.08,210.03 68.96,210.17 69.84,210.31 70.73,210.46 71.61,210.6 72.5,210.75 73.38,210.9 74.26,211.05 75.15,211.2 76.03,211.36 76.92,211.52 77.8,211.68 78.68,211.84 79.57,212.01 80.45,212.17 81.34,212.35 82.22,212.52 83.1,212.69 83.99,212.87 84.87,213.05 85.76,213.24 86.64,213.42 87.52,213.61 88.41,213.8 89.29,214 90.18,214.2 91.06,214.4 91.94,214.6 92.83,214.81 93.71,215.02 94.6,215.24 95.48,215.46 96.36,215.68 97.25,215.91 98.13,216.14 99.02,216.37 99.9,216.61 100.78,216.86 101.67,217.1 102.55,217.36 103.44,217.61 104.32,217.87 105.2,218.14 106.09,218.41 106.97,218.69 107.86,218.97 108.74,219.26 109.62,219.55 110.51,219.85 111.39,220.15 112.28,220.46 113.16,220.78 114.04,221.1 114.93,221.43 115.81,221.77 116.7,222.11 117.58,222.46 118.46,222.82 119.35,223.19 120.23,223.57 121.12,223.95 122,224.34 122.88,224.74 123.77,225.15 124.65,225.57 125.54,226 126.42,226.44 127.3,226.9 128.19,227.36 129.07,227.83 129.96,228.32 130.84,228.82 131.72,229.33 132.61,229.85 133.49,230.39 134.38,230.94 135.26,231.51 136.14,232.1 137.03,232.7 137.91,233.31 138.8,233.95 139.68,234.6 140.56,235.28 141.45,235.97 142.33,236.68 143.22,237.42 144.1,238.18 144.98,238.97 145.87,239.78 146.75,240.62 147.64,241.48 148.52,242.38 149.4,243.3 150.29,244.26 151.17,245.26 152.06,246.29 152.94,247.36 153.82,248.47 154.71,249.62 155.59,250.82 156.48,252.07 157.36,253.37 158.24,254.73 159.13,256.14 160.01,257.62 160.9,259.16 161.78,260.78 162.66,262.47 163.55,264.24 164.43,266.11 165.32,268.06 166.2,270.12 167.08,272.29 167.97,274.58 168.85,277 169.74,279.56 170.62,282.28 171.5,285.16 172.39,288.23 173.27,291.5 174.16,294.99 175.04,298.74\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"207.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"208\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"186\" y=\"205.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"232\" cy=\"104\" r=\"4\" fill=\"#e11d48\"/><text x=\"240\" y=\"108\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">(1, 8)</text><text x=\"46.4\" y=\"45.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">a = 8</text></svg>",
          "caption": "第一类代表（$a=8$）：抛物线不与第三象限双曲线相交，仅有整点交点 $(1,8)$",
          "legend": [
            {
              "color": "#1f2937",
              "style": "solid",
              "label": "抛物线 $y=x^2+x+6$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "双曲线 $y=\\dfrac{8}{x}$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "唯一交点 $(1,8)$，为整点"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 299.1\"><line x1=\"24\" y1=\"160.01\" x2=\"386\" y2=\"160.01\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"285.56\" y1=\"275.1\" x2=\"285.56\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,160.01 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M285.56,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"72.13,32.79 73.33,37.34 74.53,41.84 75.74,46.3 76.94,50.71 78.14,55.07 79.35,59.39 80.55,63.66 81.75,67.89 82.96,72.07 84.16,76.2 85.36,80.29 86.57,84.33 87.77,88.33 88.97,92.28 90.17,96.18 91.38,100.04 92.58,103.85 93.78,107.61 94.99,111.33 96.19,115.01 97.39,118.63 98.6,122.21 99.8,125.75 101,129.24 102.21,132.68 103.41,136.07 104.61,139.42 105.82,142.73 107.02,145.98 108.22,149.2 109.43,152.36 110.63,155.48 111.83,158.55 113.04,161.58 114.24,164.56 115.44,167.5 116.64,170.39 117.85,173.23 119.05,176.02 120.25,178.77 121.46,181.48 122.66,184.14 123.86,186.75 125.07,189.31 126.27,191.83 127.47,194.31 128.68,196.73 129.88,199.12 131.08,201.45 132.29,203.74 133.49,205.98 134.69,208.18 135.9,210.33 137.1,212.44 138.3,214.49 139.51,216.51 140.71,218.47 141.91,220.39 143.11,222.27 144.32,224.09 145.52,225.88 146.72,227.61 147.93,229.3 149.13,230.94 150.33,232.54 151.54,234.09 152.74,235.6 153.94,237.06 155.15,238.47 156.35,239.84 157.55,241.16 158.76,242.43 159.96,243.66 161.16,244.84 162.37,245.98 163.57,247.07 164.77,248.11 165.98,249.11 167.18,250.06 168.38,250.96 169.58,251.82 170.79,252.64 171.99,253.4 173.19,254.13 174.4,254.8 175.6,255.43 176.8,256.01 178.01,256.55 179.21,257.04 180.41,257.48 181.62,257.88 182.82,258.23 184.02,258.54 185.23,258.8 186.43,259.01 187.63,259.18 188.84,259.3 190.04,259.38 191.24,259.4 192.45,259.39 193.65,259.32 194.85,259.21 196.05,259.06 197.26,258.86 198.46,258.61 199.66,258.32 200.87,257.98 202.07,257.59 203.27,257.16 204.48,256.68 205.68,256.16 206.88,255.59 208.09,254.97 209.29,254.31 210.49,253.6 211.7,252.84 212.9,252.04 214.1,251.19 215.31,250.3 216.51,249.36 217.71,248.38 218.92,247.34 220.12,246.27 221.32,245.14 222.52,243.97 223.73,242.76 224.93,241.49 226.13,240.18 227.34,238.83 228.54,237.43 229.74,235.98 230.95,234.49 232.15,232.95 233.35,231.37 234.56,229.73 235.76,228.06 236.96,226.33 238.17,224.56 239.37,222.75 240.57,220.89 241.78,218.98 242.98,217.02 244.18,215.02 245.38,212.98 246.59,210.88 247.79,208.75 248.99,206.56 250.2,204.33 251.4,202.05 252.6,199.73 253.81,197.36 255.01,194.94 256.21,192.48 257.42,189.98 258.62,187.42 259.82,184.82 261.03,182.18 262.23,179.48 263.43,176.75 264.64,173.96 265.84,171.13 267.04,168.25 268.25,165.33 269.45,162.36 270.65,159.35 271.85,156.29 273.06,153.18 274.26,150.03 275.46,146.83 276.67,143.58 277.87,140.29 279.07,136.95 280.28,133.57 281.48,130.14 282.68,126.66 283.89,123.14 285.09,119.57 286.29,115.96 287.5,112.3 288.7,108.59 289.9,104.84 291.11,101.04 292.31,97.19 293.51,93.3 294.72,89.36 295.92,85.38 297.12,81.35 298.32,77.27 299.53,73.15 300.73,68.98 301.93,64.77 303.14,60.51 304.34,56.2 305.54,51.85 306.75,47.45 307.95,43.01 309.15,38.52 310.36,33.98 311.56,29.4 312.76,24.77\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"303.35,28.72 303.82,32.15 304.3,35.41 304.78,38.5 305.26,41.45 305.73,44.25 306.21,46.93 306.69,49.48 307.17,51.93 307.64,54.26 308.12,56.5 308.6,58.64 309.07,60.7 309.55,62.68 310.03,64.58 310.51,66.4 310.98,68.16 311.46,69.85 311.94,71.48 312.42,73.06 312.89,74.58 313.37,76.04 313.85,77.46 314.33,78.83 314.8,80.16 315.28,81.44 315.76,82.68 316.24,83.88 316.71,85.05 317.19,86.18 317.67,87.28 318.14,88.34 318.62,89.38 319.1,90.38 319.58,91.36 320.05,92.31 320.53,93.24 321.01,94.13 321.49,95.01 321.96,95.86 322.44,96.69 322.92,97.5 323.4,98.29 323.87,99.06 324.35,99.81 324.83,100.54 325.3,101.26 325.78,101.95 326.26,102.63 326.74,103.3 327.21,103.95 327.69,104.58 328.17,105.21 328.65,105.81 329.12,106.41 329.6,106.99 330.08,107.56 330.56,108.11 331.03,108.66 331.51,109.19 331.99,109.71 332.47,110.23 332.94,110.73 333.42,111.22 333.9,111.7 334.37,112.17 334.85,112.64 335.33,113.09 335.81,113.54 336.28,113.97 336.76,114.4 337.24,114.82 337.72,115.24 338.19,115.64 338.67,116.04 339.15,116.43 339.63,116.82 340.1,117.2 340.58,117.57 341.06,117.93 341.53,118.29 342.01,118.64 342.49,118.99 342.97,119.33 343.44,119.67 343.92,120 344.4,120.32 344.88,120.64 345.35,120.96 345.83,121.27 346.31,121.57 346.79,121.87 347.26,122.17 347.74,122.46 348.22,122.74 348.69,123.02 349.17,123.3 349.65,123.57 350.13,123.84 350.6,124.11 351.08,124.37 351.56,124.63 352.04,124.88 352.51,125.13 352.99,125.38 353.47,125.62 353.95,125.86 354.42,126.1 354.9,126.33 355.38,126.56 355.86,126.79 356.33,127.02 356.81,127.24 357.29,127.45 357.76,127.67 358.24,127.88 358.72,128.09 359.2,128.3 359.67,128.5 360.15,128.7 360.63,128.9 361.11,129.1 361.58,129.29 362.06,129.49 362.54,129.68 363.02,129.86 363.49,130.05 363.97,130.23 364.45,130.41 364.92,130.59 365.4,130.76 365.88,130.94 366.36,131.11 366.83,131.28 367.31,131.45 367.79,131.61 368.27,131.78 368.74,131.94 369.22,132.1 369.7,132.26 370.18,132.41 370.65,132.57 371.13,132.72 371.61,132.87 372.08,133.02 372.56,133.17 373.04,133.32 373.52,133.46 373.99,133.61 374.47,133.75 374.95,133.89 375.43,134.03 375.9,134.16 376.38,134.3 376.86,134.43 377.34,134.57 377.81,134.7 378.29,134.83 378.77,134.96 379.25,135.09 379.72,135.21\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"34.46,169.31 35.61,169.35 36.76,169.4 37.92,169.44 39.07,169.49 40.22,169.53 41.37,169.57 42.52,169.62 43.67,169.67 44.82,169.71 45.97,169.76 47.12,169.81 48.27,169.85 49.42,169.9 50.57,169.95 51.73,170 52.88,170.05 54.03,170.1 55.18,170.15 56.33,170.2 57.48,170.25 58.63,170.3 59.78,170.35 60.93,170.41 62.08,170.46 63.23,170.52 64.38,170.57 65.54,170.62 66.69,170.68 67.84,170.74 68.99,170.79 70.14,170.85 71.29,170.91 72.44,170.97 73.59,171.03 74.74,171.09 75.89,171.15 77.04,171.21 78.2,171.27 79.35,171.34 80.5,171.4 81.65,171.46 82.8,171.53 83.95,171.59 85.1,171.66 86.25,171.73 87.4,171.8 88.55,171.86 89.7,171.93 90.85,172.01 92.01,172.08 93.16,172.15 94.31,172.22 95.46,172.3 96.61,172.37 97.76,172.45 98.91,172.52 100.06,172.6 101.21,172.68 102.36,172.76 103.51,172.84 104.67,172.92 105.82,173 106.97,173.09 108.12,173.17 109.27,173.26 110.42,173.34 111.57,173.43 112.72,173.52 113.87,173.61 115.02,173.7 116.17,173.8 117.32,173.89 118.48,173.99 119.63,174.08 120.78,174.18 121.93,174.28 123.08,174.38 124.23,174.49 125.38,174.59 126.53,174.7 127.68,174.8 128.83,174.91 129.98,175.02 131.14,175.13 132.29,175.25 133.44,175.36 134.59,175.48 135.74,175.6 136.89,175.72 138.04,175.84 139.19,175.97 140.34,176.09 141.49,176.22 142.64,176.35 143.79,176.48 144.95,176.62 146.1,176.76 147.25,176.89 148.4,177.04 149.55,177.18 150.7,177.33 151.85,177.48 153,177.63 154.15,177.78 155.3,177.94 156.45,178.1 157.61,178.26 158.76,178.43 159.91,178.6 161.06,178.77 162.21,178.94 163.36,179.12 164.51,179.3 165.66,179.49 166.81,179.68 167.96,179.87 169.11,180.07 170.26,180.27 171.42,180.47 172.57,180.68 173.72,180.89 174.87,181.11 176.02,181.33 177.17,181.56 178.32,181.79 179.47,182.02 180.62,182.26 181.77,182.51 182.92,182.76 184.08,183.02 185.23,183.29 186.38,183.56 187.53,183.83 188.68,184.12 189.83,184.4 190.98,184.7 192.13,185.01 193.28,185.32 194.43,185.64 195.58,185.96 196.73,186.3 197.89,186.65 199.04,187 200.19,187.36 201.34,187.74 202.49,188.12 203.64,188.52 204.79,188.92 205.94,189.34 207.09,189.77 208.24,190.21 209.39,190.67 210.55,191.14 211.7,191.63 212.85,192.13 214,192.64 215.15,193.18 216.3,193.73 217.45,194.3 218.6,194.89 219.75,195.5 220.9,196.13 222.05,196.78 223.2,197.46 224.36,198.17 225.51,198.9 226.66,199.66 227.81,200.45 228.96,201.27 230.11,202.12 231.26,203.02 232.41,203.95 233.56,204.92 234.71,205.94 235.86,207 237.02,208.11 238.17,209.28 239.32,210.51 240.47,211.8 241.62,213.15 242.77,214.58 243.92,216.09 245.07,217.69 246.22,219.37 247.37,221.16 248.52,223.06 249.67,225.08 250.83,227.24 251.98,229.54 253.13,232.01 254.28,234.66 255.43,237.51 256.58,240.59 257.73,243.92 258.88,247.54 260.03,251.49 261.18,255.8 262.33,260.55 263.48,265.79 264.64,271.61\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"382\" y=\"178.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"293.56\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"271.56\" y=\"176.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"306.49\" cy=\"48.41\" r=\"4\" fill=\"#e11d48\"/><text x=\"313.49\" y=\"52.41\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(1, 16)</text><circle cx=\"243.71\" cy=\"215.81\" r=\"4\" fill=\"#e11d48\"/><text x=\"189.71\" y=\"219.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(-2, -8)</text><circle cx=\"118.16\" cy=\"173.96\" r=\"4\" fill=\"#e11d48\"/><text x=\"66.16\" y=\"193.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(-8, -2)</text><text x=\"314.86\" y=\"250.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">a = 16</text></svg>",
          "caption": "第二类唯一正整数（$a=16$）：抛物线与双曲线恰有三个整点交点",
          "legend": [
            {
              "color": "#1f2937",
              "style": "solid",
              "label": "抛物线 $y=x^2+9x+6$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "双曲线 $y=\\dfrac{16}{x}$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "三个整点交点 $(1,16)$、$(-2,-8)$、$(-8,-2)$"
            }
          ]
        }
      ],
      "check": "检验边界 $a=2$ 与 $a=14$：当 $a=2$ 时方程 $x^2-4x+2=0$ 的根是 $2\\pm\\sqrt{2}$，不是整数；当 $a=14$ 时方程 $x^2+8x+14=0$ 的根是 $-4\\pm\\sqrt{2}$，不是整数；当 $a=3$ 时 $\\Delta=-3<0$ 无实根，仅交于 $(1,3)$；当 $a=13$ 时 $\\Delta=-3<0$ 无实根，仅交于 $(1,13)$。边界完全准确。",
      "pitfalls": [
        "漏掉第一类 $\\Delta<0$ 的情况，只算了 $\\Delta=k^2$ 错填 $1$ 个。其实只要两图象只有 $(1,a)$ 一个交点，也满足“所有交点都是整点”。",
        "解 $|a-8|=8$ 时忘记“正整数 $a$”的限制，把 $a=0$ 也算进去（且反比例函数系数 $a$ 也不能为 $0$），会多算 $1$ 个错填 $13$。"
      ],
      "summary": "含参双函数交点全为整点：先分组因式分解降次，再对剩余二次方程分“无实根”和“判别式为完全平方数”两类讨论。"
    },
    "11": {
      "answer": "（1）$\\dfrac{\\sqrt{10}}{10}$；（2）$\\dfrac{8\\sqrt{10}}{5}$",
      "knowledge": [
        {
          "name": "直角三角形斜边中线的性质",
          "content": "直角三角形斜边上的中线等于斜边的一半。遇到直角三角形斜边中线 $CD$ 时，立刻写出 $CD=AD=BD=\\dfrac{1}{2}AB$，得到两个等腰三角形。"
        },
        {
          "name": "同角的余角相等与锐角三角函数",
          "content": "如果两个角加上同一个角都等于 $90^\\circ$，那么这两个角相等。在直角三角形中，一个锐角的正弦等于对边比斜边，正切等于对边比邻边；角相等时，它们的三角函数值也相等。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB=90^\\circ$",
          "m": "$\\triangle ABC$ 是直角三角形，且 $\\angle ACH$ 与 $\\angle BCD$ 互余。",
          "at": [
            [
              1,
              "$\\because$ 在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$CD$ 为斜边 $AB$ 的中线",
          "m": "斜边上的中线等于斜边的一半，得到 $CD=BD=\\dfrac{1}{2}AB$，从而 $\\angle BCD=\\angle B$，第（2）问还能由 $CD=3$ 直接得 $AB=6$。",
          "at": [
            [
              1,
              "$CD$ 为斜边 $AB$ 的中线"
            ],
            [
              3,
              "$\\because CD$ 为斜边 $AB$ 的中线"
            ]
          ]
        },
        {
          "q": "$AH\\perp CD$ 于点 $H$，交 $BC$ 于点 $E$",
          "m": "$\\angle AHC=90^\\circ$，让 $\\angle CAH$ 也与 $\\angle ACH$ 互余，从而把 $\\angle B$ 转化到 $\\text{Rt}\\triangle AHC$ 里的 $\\angle CAH$。",
          "at": [
            [
              1,
              "$\\because AH\\perp CD$ 于点 $H$"
            ]
          ]
        },
        {
          "q": "$AH=3CH$",
          "m": "在 $\\text{Rt}\\triangle AHC$ 中知道了两条直角边的比，设 $CH=k$、$AH=3k$ 就能算出 $\\angle CAH$ 的正弦和正切。",
          "at": [
            [
              2,
              "设 $CH=k$（$k>0$），由 $AH=3CH$ 得 $AH=3k$"
            ]
          ]
        },
        {
          "q": "$CD=3$",
          "m": "第（2）问给出中线长，乘 $2$ 就得斜边 $AB=6$，进而逐一算出 $AC$、$BC$、$CE$。",
          "at": [
            [
              3,
              "$CD=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\sin B$",
          "m": "把 $\\angle B$ 换成与 $\\angle B$ 相等、且在已知边比直角三角形里的 $\\angle CAH$ 来求。"
        },
        {
          "goal": true,
          "q": "求 $BE$",
          "m": "点 $E$ 在边 $BC$ 上，分别求出 $BC$ 和 $CE$，相减就得到 $BE$。"
        }
      ],
      "idea": "第（1）问先用斜边中线性质和同角的余角相等证明 $\\angle B=\\angle CAH$，再在 $\\text{Rt}\\triangle AHC$ 中由 $AH=3CH$ 求出 $\\sin\\angle CAH$；第（2）问由 $CD=3$ 得 $AB=6$，用第（1）问的三角函数依次算出 $AC$、$BC$ 和 $CE$，相减得 $BE$。",
      "steps": [
        {
          "title": "（1）证明 $\\angle B=\\angle CAH$",
          "work": [
            "$\\because$ 在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$CD$ 为斜边 $AB$ 的中线",
            "$\\therefore CD=BD=AD=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半，图中红色短线标记）",
            "$\\therefore \\angle BCD=\\angle B$（等边对等角）",
            "$\\because \\angle ACB=90^\\circ$，点 $H$ 在 $CD$ 上",
            "$\\therefore \\angle ACH+\\angle BCD=90^\\circ$",
            "$\\because AH\\perp CD$ 于点 $H$",
            "$\\therefore \\angle AHC=90^\\circ$（垂直的定义，图中绿色小方角）",
            "$\\therefore \\angle CAH+\\angle ACH=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle CAH=\\angle BCD$（同角的余角相等）",
            "$\\therefore \\angle B=\\angle CAH$（等量代换，图中三个蓝色角弧相等）"
          ],
          "why": "已知条件 $AH=3CH$ 在 $\\text{Rt}\\triangle AHC$（图中淡橙色三角形）里，而题目要求 $\\sin B$，先通过等腰三角形和互余关系把 $\\angle B$ 转移到 $\\text{Rt}\\triangle AHC$ 里。"
        },
        {
          "title": "（1）在 $\\text{Rt}\\triangle AHC$ 中求 $\\sin B$",
          "work": [
            "设 $CH=k$（$k>0$），由 $AH=3CH$ 得 $AH=3k$",
            "在 $\\text{Rt}\\triangle AHC$ 中，$\\angle AHC=90^\\circ$",
            "$AC=\\sqrt{AH^2+CH^2}=\\sqrt{(3k)^2+k^2}=\\sqrt{10k^2}=\\sqrt{10}k$（勾股定理）",
            "$\\therefore \\sin\\angle CAH=\\dfrac{CH}{AC}=\\dfrac{k}{\\sqrt{10}k}=\\dfrac{1}{\\sqrt{10}}=\\dfrac{\\sqrt{10}}{10}$（分子、分母同乘 $\\sqrt{10}$ 化简）",
            "$\\because \\angle B=\\angle CAH$（第 1 步已证）",
            "$\\therefore \\sin B=\\sin\\angle CAH=\\dfrac{\\sqrt{10}}{10}$"
          ],
          "why": "知道直角三角形两条直角边的比，设公因式 $k$ 就能用勾股定理算出斜边，再按正弦的定义求对边与斜边的比。"
        },
        {
          "title": "（2）求 $AB$、$AC$ 和 $BC$",
          "work": [
            "$\\because CD$ 为斜边 $AB$ 的中线，$CD=3$",
            "$\\therefore AB=2CD=2\\times 3=6$（直角三角形斜边上的中线等于斜边的一半）",
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\sin B=\\dfrac{AC}{AB}=\\dfrac{\\sqrt{10}}{10}$",
            "$\\therefore AC=AB\\cdot\\sin B=6\\times\\dfrac{\\sqrt{10}}{10}=\\dfrac{3\\sqrt{10}}{5}$",
            "在 $\\text{Rt}\\triangle AHC$ 中，$\\tan\\angle CAH=\\dfrac{CH}{AH}=\\dfrac{k}{3k}=\\dfrac{1}{3}$",
            "$\\because \\angle B=\\angle CAH$",
            "$\\therefore \\tan B=\\dfrac{AC}{BC}=\\dfrac{1}{3}$",
            "$\\therefore BC=3AC=3\\times\\dfrac{3\\sqrt{10}}{5}=\\dfrac{9\\sqrt{10}}{5}$"
          ],
          "why": "利用 $\\tan B=\\dfrac{1}{3}$ 直接由 $AC$ 乘 $3$ 得到 $BC$，比用勾股定理开大根号省事且不容易算错。"
        },
        {
          "title": "（2）在 $\\text{Rt}\\triangle ACE$ 中求 $CE$，再算 $BE$",
          "work": [
            "在 $\\text{Rt}\\triangle ACE$ 中，$\\angle ACE=90^\\circ$，点 $H$ 在 $AE$ 上，所以 $\\angle CAE=\\angle CAH$",
            "$\\therefore \\tan\\angle CAE=\\dfrac{CE}{AC}=\\tan\\angle CAH=\\dfrac{1}{3}$",
            "$\\therefore CE=\\dfrac{1}{3}AC=\\dfrac{1}{3}\\times\\dfrac{3\\sqrt{10}}{5}=\\dfrac{\\sqrt{10}}{5}$",
            "$\\because$ 点 $E$ 在边 $BC$ 上",
            "$\\therefore BE=BC-CE=\\dfrac{9\\sqrt{10}}{5}-\\dfrac{\\sqrt{10}}{5}=\\dfrac{8\\sqrt{10}}{5}$"
          ],
          "why": "$\\angle CAE$ 就是 $\\angle CAH$，$\\angle CAE$ 的正切还是 $\\dfrac{1}{3}$，已知 $AC$ 马上就能算出 $CE$。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "$\\therefore BE=BC-CE=\\dfrac{9\\sqrt{10}}{5}-\\dfrac{\\sqrt{10}}{5}=\\dfrac{8\\sqrt{10}}{5}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 205.16\"><polygon points=\"47.33,42.72 81.86,146.33 47.33,157.84\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"392.67,157.84 47.33,157.84 220,100.28\" fill=\"#7c3aed\" fill-opacity=\"0.11\" stroke=\"none\"/><polygon points=\"47.33,42.72 392.67,157.84 47.33,157.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.33\" y1=\"157.84\" x2=\"220\" y2=\"100.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.33\" y1=\"42.72\" x2=\"85.7\" y2=\"157.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"47.33,149.34 55.83,149.34 55.83,157.84\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"79.33,138.74 71.74,141.27 74.27,148.86\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"132.08\" y1=\"124.31\" x2=\"135.24\" y2=\"133.8\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"135.24\" y1=\"66.76\" x2=\"132.08\" y2=\"76.24\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"304.76\" y1=\"133.8\" x2=\"307.92\" y2=\"124.31\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M54.92,65.49 A24,24 0 0,1 47.33,66.72\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M65.35,151.83 A19,19 0 0,1 66.33,157.84\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M358.67,157.84 A34,34 0 0,1 360.42,147.09\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"47.33\" cy=\"42.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.33\" y=\"32.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.33\" cy=\"157.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.33\" y=\"172.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"392.67\" cy=\"157.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"398.67\" y=\"172.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"220\" cy=\"100.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"225\" y=\"90.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"85.7\" cy=\"157.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"81.7\" y=\"176.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"81.86\" cy=\"146.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"86.86\" y=\"136.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
          "caption": "标出等长线段 $CD=AD=BD$ 与相等锐角 $\\angle CAH=\\angle BCD=\\angle B$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle AHC$，已知 $AH=3CH$"
            },
            {
              "color": "#7c3aed",
              "style": "fill",
              "label": "等腰 $\\triangle BCD$，$CD=BD$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "红短线标记 $CD=AD=BD$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的角 $\\angle CAH=\\angle BCD=\\angle B$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "直角 $\\angle ACB=90^\\circ$ 和 $\\angle AHC=90^\\circ$"
            }
          ]
        }
      ],
      "check": "核对 $\\text{Rt}\\triangle ABC$ 的勾股定理：$AC^2+BC^2=\\left(\\dfrac{3\\sqrt{10}}{5}\\right)^2+\\left(\\dfrac{9\\sqrt{10}}{5}\\right)^2=\\dfrac{90}{25}+\\dfrac{810}{25}=\\dfrac{900}{25}=36=6^2=AB^2$，完全成立。",
      "pitfalls": [
        "在 $\\text{Rt}\\triangle AHC$ 里把 $\\angle CAH$ 的对边和邻边弄混，错算成 $\\sin\\angle CAH=\\dfrac{AH}{AC}=\\dfrac{3\\sqrt{10}}{10}$。$\\angle CAH$ 的对边是 $CH$，不是 $AH$。",
        "第（2）问算出 $CE=\\dfrac{\\sqrt{10}}{5}$ 或 $BC=\\dfrac{9\\sqrt{10}}{5}$ 就误当成最终结果，忘记用 $BC-CE$ 求 $BE$。"
      ],
      "summary": "直角三角形中出现斜边中线与斜边中线的垂线时，先用“斜边中线等一半”和“同角的余角相等”导角，再把锐角三角函数搬到已知边比的直角三角形里计算。"
    },
    "12": {
      "answer": "化简结果：$\\dfrac{3}{(x+1)(x+7)}$（或 $\\dfrac{3}{x^2+8x+7}$）；代入求值：$-\\dfrac{3}{4}$",
      "knowledge": [
        {
          "name": "十字相乘法因式分解",
          "content": "对 $x^2+(p+q)x+pq$，找两个数 $p$、$q$ 使它们的和等于一次项系数、积等于常数项，就可分解为 $(x+p)(x+q)$。分式化简前常先分解各分母。"
        },
        {
          "name": "分式的裂项相消法",
          "content": "当分母是两个相差常数 $d$ 的因式相乘时，有 $\\dfrac{1}{A\\cdot B}=\\dfrac{1}{d}\\left(\\dfrac{1}{A}-\\dfrac{1}{B}\\right)$（其中 $B-A=d$）。多个连续分式相加时，裂项后中间项会两两抵消。"
        },
        {
          "name": "平方差公式",
          "content": "$(a-b)(a+b)=a^2-b^2$。代入无理数求值时，把两个因式分别算出来，常能直接套用平方差公式消去根号。"
        }
      ],
      "keys": [
        {
          "q": "$\\dfrac{1}{x^2+4x+3}+\\dfrac{1}{x^2+8x+15}+\\dfrac{1}{x^2+12x+35}$",
          "m": "三个分母都是二次三项式，先分别因式分解，会发现它们正好首尾相连，相邻因式都相差 $2$。",
          "at": [
            [
              1,
              "$x^2+4x+3=(x+1)(x+3)$"
            ]
          ]
        },
        {
          "q": "$x=\\sqrt{5}-4$",
          "m": "代入化简后的 $(x+1)(x+7)$，分别得到 $\\sqrt{5}-3$ 和 $\\sqrt{5}+3$，正好用平方差公式。",
          "at": [
            [
              4,
              "当 $x=\\sqrt{5}-4$ 时，$x+1=\\sqrt{5}-4+1=\\sqrt{5}-3$，$x+7=\\sqrt{5}-4+7=\\sqrt{5}+3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "化简",
          "m": "裂项抵消后通分合并成最简分式。"
        },
        {
          "goal": true,
          "q": "求出该式",
          "m": "代入 $x=\\sqrt{5}-4$ 前，先确认原式各分母都不为 $0$，再算最简分数。"
        }
      ],
      "idea": "先把三个分母各自因式分解，发现分母分别是 $(x+1)(x+3)$、$(x+3)(x+5)$、$(x+5)(x+7)$；再用裂项相消消掉中间两项并通分化简，最后把 $x=\\sqrt{5}-4$ 代入，用平方差公式算出结果。",
      "steps": [
        {
          "title": "把三个分母分别因式分解",
          "work": [
            "$x^2+4x+3=(x+1)(x+3)$（$1+3=4$，$1\\times 3=3$）",
            "$x^2+8x+15=(x+3)(x+5)$（$3+5=8$，$3\\times 5=15$）",
            "$x^2+12x+35=(x+5)(x+7)$（$5+7=12$，$5\\times 7=35$）",
            "$\\therefore$ 原式 $=\\dfrac{1}{(x+1)(x+3)}+\\dfrac{1}{(x+3)(x+5)}+\\dfrac{1}{(x+5)(x+7)}$"
          ],
          "why": "直接把三个二次分母通分计算量很大，先因式分解能看清分母之间的结构联系。"
        },
        {
          "title": "裂项并抵消中间项",
          "work": [
            "$\\because (x+3)-(x+1)=2$，$(x+5)-(x+3)=2$，$(x+7)-(x+5)=2$",
            "$\\therefore \\dfrac{1}{(x+1)(x+3)}=\\dfrac{1}{2}\\left(\\dfrac{1}{x+1}-\\dfrac{1}{x+3}\\right)$",
            "$\\dfrac{1}{(x+3)(x+5)}=\\dfrac{1}{2}\\left(\\dfrac{1}{x+3}-\\dfrac{1}{x+5}\\right)$",
            "$\\dfrac{1}{(x+5)(x+7)}=\\dfrac{1}{2}\\left(\\dfrac{1}{x+5}-\\dfrac{1}{x+7}\\right)$",
            "原式 $=\\dfrac{1}{2}\\left(\\dfrac{1}{x+1}-\\dfrac{1}{x+3}+\\dfrac{1}{x+3}-\\dfrac{1}{x+5}+\\dfrac{1}{x+5}-\\dfrac{1}{x+7}\\right)$（提取公因式 $\\dfrac{1}{2}$）",
            "$=\\dfrac{1}{2}\\left(\\dfrac{1}{x+1}-\\dfrac{1}{x+7}\\right)$（中间的 $-\\dfrac{1}{x+3}$ 与 $+\\dfrac{1}{x+3}$、$-\\dfrac{1}{x+5}$ 与 $+\\dfrac{1}{x+5}$ 相互抵消）"
          ],
          "why": "每个分母的两个因式都相差 $2$ 且首尾相接，拆成两分式之差乘 $\\dfrac{1}{2}$，中间项就能全部消掉。"
        },
        {
          "title": "通分得到最简结果",
          "work": [
            "$\\dfrac{1}{2}\\left(\\dfrac{1}{x+1}-\\dfrac{1}{x+7}\\right)=\\dfrac{1}{2}\\cdot\\dfrac{(x+7)-(x+1)}{(x+1)(x+7)}$（通分）",
            "$=\\dfrac{1}{2}\\cdot\\dfrac{6}{(x+1)(x+7)}$（分子相减：$x+7-x-1=6$）",
            "$=\\dfrac{3}{(x+1)(x+7)}$（约去公因数 $2$，也可写成 $\\dfrac{3}{x^2+8x+7}$）"
          ],
          "why": "把两项合并成一个最简分式，既满足化简要求，也方便下一步代入求值。"
        },
        {
          "title": "代入 $x=\\sqrt{5}-4$ 求值",
          "work": [
            "当 $x=\\sqrt{5}-4$ 时，$x+1=\\sqrt{5}-4+1=\\sqrt{5}-3$，$x+7=\\sqrt{5}-4+7=\\sqrt{5}+3$",
            "同时 $x+3=\\sqrt{5}-1\\ne 0$，$x+5=\\sqrt{5}+1\\ne 0$，原式各分母均不为 $0$，代入有意义",
            "原式 $=\\dfrac{3}{(\\sqrt{5}-3)(\\sqrt{5}+3)}$",
            "$=\\dfrac{3}{(\\sqrt{5})^2-3^2}$（平方差公式）",
            "$=\\dfrac{3}{5-9}$",
            "$=-\\dfrac{3}{4}$"
          ],
          "why": "先分别算出 $x+1$ 和 $x+7$ 再相乘，刚好凑出平方差公式，比直接代入 $x^2+8x+7$ 展开更快。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$=-\\dfrac{3}{4}$"
      ],
      "check": "取简单数值 $x=0$ 验算化简结果：原式 $=\\dfrac{1}{3}+\\dfrac{1}{15}+\\dfrac{1}{35}=\\dfrac{35+7+3}{105}=\\dfrac{45}{105}=\\dfrac{3}{7}$；化简式 $=\\dfrac{3}{1\\times 7}=\\dfrac{3}{7}$，完全一致。",
      "pitfalls": [
        "裂项时忘记乘系数 $\\dfrac{1}{2}$，直接写成 $\\dfrac{1}{x+1}-\\dfrac{1}{x+3}$，导致结果扩大为正确的 $2$ 倍，错算出 $\\dfrac{6}{(x+1)(x+7)}$ 和 $-\\dfrac{3}{2}$。",
        "计算 $(\\sqrt{5}-3)(\\sqrt{5}+3)$ 时把顺序弄反，错算成 $9-5=4$，漏掉负号。"
      ],
      "summary": "分母是多个首尾相连的二次三项式相加：先因式分解，再按两因式之差提取系数裂项相消，最后通分代入。"
    },
    "13": {
      "answer": "（1）$k=3$；（2）$k=1$，$3$，$4$，$5$，$8$；（3）$\\lambda\\ne -1$",
      "knowledge": [
        {
          "name": "一元二次方程有实数根的条件",
          "content": "方程 $ax^2+bx+c=0$ 是一元二次方程且有两个实数根，必须同时满足二次项系数 $a\\ne 0$ 和判别式 $\\Delta=b^2-4ac\\ge 0$。求出参数的值或范围后，一定要回到这两个条件里检验。"
        },
        {
          "name": "一元二次方程根与系数的关系",
          "content": "若一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）的两个实数根是 $x_1$、$x_2$，则 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。遇到含 $x_1$、$x_2$ 的对称式或两根比值问题时，先把式子化成只含 $x_1+x_2$ 和 $x_1x_2$ 的形式。"
        },
        {
          "name": "分离常数法求整除条件",
          "content": "把形如 $\\dfrac{Ak+B}{Ck+D}$ 的分式拆成“整数加一个分子是常数的分式”，这个式子是整数当且仅当分母是分子常数的整数因数（包括正因数和负因数）。"
        }
      ],
      "keys": [
        {
          "q": "一元二次方程：$3kx^2-3kx+k-2=0$",
          "m": "二次项系数 $3k$ 不能为 $0$，即 $k\\ne 0$；并且由系数能写出 $x_1+x_2=1$ 和 $x_1x_2=\\dfrac{k-2}{3k}$。",
          "at": [
            [
              1,
              "$\\because$ 方程 $3kx^2-3kx+k-2=0$ 是一元二次方程"
            ]
          ]
        },
        {
          "q": "两实根为 $x_1$，$x_2$",
          "m": "有两个实数根（可以是相等的实数根），所以判别式 $\\Delta\\ge 0$，由此先定出 $k$ 的允许范围 $0<k\\le 8$。",
          "at": [
            [
              1,
              "$\\because$ 方程有两个实数根，$\\therefore \\Delta=(-3k)^2-4\\cdot 3k\\cdot(k-2)\\ge 0$"
            ]
          ]
        },
        {
          "q": "$x_1=\\lambda x_2$",
          "m": "希腊字母 $\\lambda$（读作“兰姆达”）表示根 $x_1$ 是根 $x_2$ 的倍数；当 $x_2\\ne 0$ 时 $\\lambda=\\dfrac{x_1}{x_2}$，结合 $x_1+x_2=1$ 还能直接推出 $(\\lambda+1)x_2=1$。",
          "at": [
            [
              3,
              "$\\because x_1=\\lambda x_2$ 且 $\\lambda+\\dfrac{1}{\\lambda}$ 有意义"
            ],
            [
              5,
              "把 $x_1=\\lambda x_2$ 代入 $x_1+x_2=1$"
            ]
          ]
        },
        {
          "q": "$(2x_1-x_2)(x_1-2x_2)=1$",
          "m": "展开后是关于 $x_1$、$x_2$ 的对称式，可以全部改写成 $x_1+x_2$ 和 $x_1x_2$ 来求 $k$。",
          "at": [
            [
              2,
              "$(2x_1-x_2)(x_1-2x_2)=2x_1^2-5x_1x_2+2x_2^2$"
            ]
          ]
        },
        {
          "q": "$\\lambda+\\frac{1}{\\lambda}$ 为整数",
          "m": "先注意分母 $\\lambda\\ne 0$（从而 $x_1\\ne 0$、$x_2\\ne 0$，即 $k\\ne 2$），再把 $\\lambda+\\dfrac{1}{\\lambda}$ 化成 $1+\\dfrac{6}{k-2}$。",
          "at": [
            [
              3,
              "$\\lambda+\\dfrac{1}{\\lambda}=\\dfrac{x_1}{x_2}+\\dfrac{x_2}{x_1}=\\dfrac{x_1^2+x_2^2}{x_1x_2}$"
            ]
          ]
        },
        {
          "q": "整数 $k$",
          "m": "不但要使 $k-2$ 是 $6$ 的整数因数，还必须落在第 1 步求出的 $0<k\\le 8$ 范围内且 $k\\ne 2$。",
          "at": [
            [
              4,
              "符合条件的整数 $k$ 必须满足 $0<k\\le 8$ 且 $k\\ne 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $k$ 的值",
          "m": "算出 $k$ 后一定要检验是否满足 $0<k\\le 8$。"
        },
        {
          "goal": true,
          "q": "求 $\\lambda$ 的取值范围",
          "m": "既要说明 $\\lambda$ 不能取 $-1$，也要证明对每个不等于 $-1$ 的实数 $\\lambda$ 都能找到满足 $0<k\\le 8$ 的 $k$。"
        }
      ],
      "idea": "先由二次项系数不为 $0$ 和判别式非负定出 $0<k\\le 8$，并写出 $x_1+x_2=1$、$x_1x_2=\\dfrac{k-2}{3k}$。第（1）问展开代入求 $k$；第（2）问把 $\\lambda+\\dfrac{1}{\\lambda}$ 化为 $1+\\dfrac{6}{k-2}$ 按因数筛选整数 $k$；第（3）问由 $x_1+x_2=1$ 得 $\\lambda\\ne -1$，再把 $k$ 反表示为 $\\lambda$ 的式子验证 $0<k\\le 8$ 恒成立。",
      "steps": [
        {
          "title": "先求 $k$ 的取值范围与两根的和、积",
          "work": [
            "$\\because$ 方程 $3kx^2-3kx+k-2=0$ 是一元二次方程",
            "$\\therefore 3k\\ne 0$，即 $k\\ne 0$（一元二次方程的二次项系数不能为 $0$）",
            "$\\because$ 方程有两个实数根，$\\therefore \\Delta=(-3k)^2-4\\cdot 3k\\cdot(k-2)\\ge 0$",
            "$9k^2-12k^2+24k\\ge 0$（展开）",
            "$-3k^2+24k\\ge 0$（合并同类项）",
            "$k(k-8)\\le 0$（两边都除以 $-3$，不等号方向改变，并提取公因式 $k$）",
            "两个因数 $k$ 与 $k-8$ 的积小于或等于 $0$，又 $k>k-8$，所以必有 $k\\ge 0$ 且 $k-8\\le 0$，即 $0\\le k\\le 8$",
            "结合 $k\\ne 0$，得 $0<k\\le 8$",
            "由一元二次方程根与系数的关系，得 $x_1+x_2=-\\dfrac{-3k}{3k}=1$，$x_1x_2=\\dfrac{k-2}{3k}$"
          ],
          "why": "三小问都要用到 $k$ 的范围以及 $x_1+x_2$、$x_1x_2$，先把公共准备做齐，后面每问都能直接调用。"
        },
        {
          "title": "（1）化简代数式求 $k$",
          "work": [
            "$(2x_1-x_2)(x_1-2x_2)=2x_1^2-5x_1x_2+2x_2^2$（按多项式乘法展开并合并）",
            "$=2(x_1^2+x_2^2)-5x_1x_2$",
            "$=2[(x_1+x_2)^2-2x_1x_2]-5x_1x_2$（利用 $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$）",
            "$=2(x_1+x_2)^2-9x_1x_2$（去括号、合并）",
            "代入 $x_1+x_2=1$，$x_1x_2=\\dfrac{k-2}{3k}$ 和已知条件 $(2x_1-x_2)(x_1-2x_2)=1$：",
            "$2\\times 1^2-9\\cdot\\dfrac{k-2}{3k}=1$",
            "$2-\\dfrac{3(k-2)}{k}=1$（约去公因数 $3$）",
            "$\\dfrac{3(k-2)}{k}=1$（移项）",
            "$3k-6=k$（两边都乘 $k$ 并去括号）",
            "$2k=6$，$k=3$",
            "检验：$k=3$ 满足 $0<k\\le 8$，故 $k=3$"
          ],
          "why": "把对称式改写成只含 $x_1+x_2$ 和 $x_1x_2$ 的式子，就不用去解复杂的求根公式。"
        },
        {
          "title": "（2）把 $\\lambda+\\dfrac{1}{\\lambda}$ 化成只含 $k$ 的式子",
          "work": [
            "$\\because x_1=\\lambda x_2$ 且 $\\lambda+\\dfrac{1}{\\lambda}$ 有意义",
            "$\\therefore \\lambda\\ne 0$；又由 $x_1+x_2=1$ 可知 $x_2\\ne 0$（否则 $x_1=\\lambda x_2=0$，两根之和为 $0$，矛盾），结合 $\\lambda\\ne 0$ 得 $x_1=\\lambda x_2\\ne 0$，即 $x_1x_2=\\dfrac{k-2}{3k}\\ne 0$，故 $k\\ne 2$",
            "$\\therefore \\lambda=\\dfrac{x_1}{x_2}$，$\\dfrac{1}{\\lambda}=\\dfrac{x_2}{x_1}$",
            "$\\lambda+\\dfrac{1}{\\lambda}=\\dfrac{x_1}{x_2}+\\dfrac{x_2}{x_1}=\\dfrac{x_1^2+x_2^2}{x_1x_2}$（通分）",
            "$=\\dfrac{(x_1+x_2)^2-2x_1x_2}{x_1x_2}=\\dfrac{(x_1+x_2)^2}{x_1x_2}-2$（拆开分子）",
            "$=\\dfrac{1^2}{\\dfrac{k-2}{3k}}-2=\\dfrac{3k}{k-2}-2$（代入 $x_1+x_2=1$ 和 $x_1x_2=\\dfrac{k-2}{3k}$）",
            "$=\\dfrac{3(k-2)+6}{k-2}-2=3+\\dfrac{6}{k-2}-2=1+\\dfrac{6}{k-2}$（分离常数）"
          ],
          "why": "把分式化成“整数加上分子是常数的分式”之后，只需要看分母 $k-2$ 能不能整除常数 $6$，问题立刻变简单。"
        },
        {
          "title": "（2）按 $6$ 的因数筛选所有整数 $k$",
          "work": [
            "$\\because 1+\\dfrac{6}{k-2}$ 是整数，$k$ 是整数",
            "$\\therefore k-2$ 必须是 $6$ 的整数因数",
            "$6$ 的全部整数因数是 $-6$，$-3$，$-2$，$-1$，$1$，$2$，$3$，$6$",
            "对应求得 $k$ 依次为 $-4$，$-1$，$0$，$1$，$3$，$4$，$5$，$8$",
            "符合条件的整数 $k$ 必须满足 $0<k\\le 8$ 且 $k\\ne 2$",
            "舍去 $-4$，$-1$，$0$（不满足 $k>0$）",
            "$\\therefore$ 所有满足条件的整数 $k$ 为 $1$，$3$，$4$，$5$，$8$"
          ],
          "why": "找因数时正负因数都要列全，再用第 1 步得到的 $0<k\\le 8$ 逐一筛选，既不漏掉负因数也不会保留无实根的 $k$。"
        },
        {
          "title": "（3）求 $\\lambda$ 的必要条件：$\\lambda\\ne -1$",
          "work": [
            "把 $x_1=\\lambda x_2$ 代入 $x_1+x_2=1$，得 $\\lambda x_2+x_2=1$",
            "$(\\lambda+1)x_2=1$（提取公因式 $x_2$）",
            "若 $\\lambda=-1$，则左边为 $0\\cdot x_2=0$，右边为 $1$，两边不相等，方程无解",
            "$\\therefore \\lambda\\ne -1$"
          ],
          "why": "第（3）问不再出现 $\\dfrac{1}{\\lambda}$，所以 $\\lambda=0$（此时 $x_1=0$，$x_2=1$，$k=2$）是允许的；只有 $\\lambda=-1$ 会让两根之和变成 $0$，与 $x_1+x_2=1$ 矛盾。"
        },
        {
          "title": "（3）反解 $k$，验证任意 $\\lambda\\ne -1$ 都能取到",
          "work": [
            "当 $\\lambda\\ne -1$ 时，由 $(\\lambda+1)x_2=1$ 得 $x_2=\\dfrac{1}{\\lambda+1}$，从而 $x_1=\\lambda x_2=\\dfrac{\\lambda}{\\lambda+1}$",
            "代入 $x_1x_2=\\dfrac{k-2}{3k}$，得 $\\dfrac{\\lambda}{(\\lambda+1)^2}=\\dfrac{k-2}{3k}=\\dfrac{1}{3}-\\dfrac{2}{3k}$",
            "移项得 $\\dfrac{2}{3k}=\\dfrac{1}{3}-\\dfrac{\\lambda}{(\\lambda+1)^2}=\\dfrac{(\\lambda+1)^2-3\\lambda}{3(\\lambda+1)^2}=\\dfrac{\\lambda^2-\\lambda+1}{3(\\lambda+1)^2}$",
            "两边都乘 $3$ 得 $\\dfrac{2}{k}=\\dfrac{\\lambda^2-\\lambda+1}{(\\lambda+1)^2}$",
            "$\\because \\lambda^2-\\lambda+1=\\left(\\lambda-\\dfrac{1}{2}\\right)^2+\\dfrac{3}{4}>0$（配方，平方非负再加 $\\dfrac{3}{4}$ 恒为正数）",
            "$\\therefore$ 可取倒数得 $k=\\dfrac{2(\\lambda+1)^2}{\\lambda^2-\\lambda+1}$",
            "验证 $k>0$：$\\because \\lambda\\ne -1$，$\\therefore (\\lambda+1)^2>0$，又分母 $\\lambda^2-\\lambda+1>0$，$\\therefore k>0$",
            "验证 $k\\le 8$：$8-k=8-\\dfrac{2(\\lambda+1)^2}{\\lambda^2-\\lambda+1}=\\dfrac{8(\\lambda^2-\\lambda+1)-2(\\lambda^2+2\\lambda+1)}{\\lambda^2-\\lambda+1}=\\dfrac{6\\lambda^2-12\\lambda+6}{\\lambda^2-\\lambda+1}=\\dfrac{6(\\lambda-1)^2}{\\lambda^2-\\lambda+1}\\ge 0$",
            "$\\therefore$ 对任意不等于 $-1$ 的实数 $\\lambda$，对应的 $k$ 都满足 $0<k\\le 8$，且方程恰有实根 $x_1=\\dfrac{\\lambda}{\\lambda+1}$、$x_2=\\dfrac{1}{\\lambda+1}$ 满足 $x_1=\\lambda x_2$",
            "$\\therefore \\lambda$ 的取值范围是 $\\lambda\\ne -1$"
          ],
          "why": "只推出 $\\lambda\\ne -1$ 还不能保证其他数都能取到，把 $k$ 用 $\\lambda$ 表示出来并验证 $0<k\\le 8$ 恒成立，结论才真正严密。"
        }
      ],
      "crux": 6,
      "end": [
        6,
        "$\\therefore \\lambda$ 的取值范围是 $\\lambda\\ne -1$"
      ],
      "check": "抽检第（2）问边界与特殊值：$k=1$ 时 $1+\\dfrac{6}{-1}=-5$（整数），方程 $3x^2-3x-1=0$ 有两异号实根；$k=8$ 时 $1+\\dfrac{6}{6}=2$（整数），方程 $24x^2-24x+6=0$ 有等根 $x_1=x_2=\\dfrac{1}{2}$，$\\lambda=1$。第（3）问检验 $\\lambda=0$：得 $k=2$，方程 $6x^2-6x=0$ 的根是 $x_1=0$、$x_2=1$，满足 $0=0\\times 1$，说明 $\\lambda=0$ 确实能取到。",
      "pitfalls": [
        "第（2）问漏掉 $6$ 的负因数 $-1$，会少写答案 $k=1$；或者忘记检验 $0<k\\le 8$，错把 $k=-4$、$-1$、$0$ 也写进去。",
        "第（3）问受第（2）问影响，误以为 $\\lambda$ 也不能为 $0$，错填成 $\\lambda\\ne -1$ 且 $\\lambda\\ne 0$。第（3）问只受大题干 $x_1=\\lambda x_2$ 约束，当 $k=2$、$x_1=0$、$x_2=1$ 时 $\\lambda$ 可以取 $0$。"
      ],
      "summary": "含参一元二次方程综合题：先定二次项系数非零和判别式非负的范围，再把所求式改写成两根之和与积；求参数范围时既要推必要条件，也要反代验证充分性。"
    }
  }
};
