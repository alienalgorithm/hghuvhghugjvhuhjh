/* 2026 年 10 月济南东方双语实验学校九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-dfsy-oct-2026"] = {
  "q": {
    "1": {
      "answer": "C",
      "knowledge": [
        {
          "name": "同分母分式的加法拆项",
          "content": "分子是两项之和、分母是单项时，可以把分子拆成两项分别除以分母，即 $\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{a}{b}+1$（$b\\ne 0$）。已知 $\\dfrac{a}{b}$ 的值、求 $\\dfrac{a+b}{b}$ 时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=\\frac{3}{5}$",
          "m": "不用分别求出 $a$ 和 $b$，只要把要求的式子变形出 $\\dfrac{a}{b}$，就能整体代入 $\\dfrac{3}{5}$。",
          "at": [
            [
              1,
              "代入 $\\dfrac{a}{b}=\\dfrac{3}{5}$"
            ]
          ]
        },
        {
          "q": "$b\\ne 0$",
          "m": "分母 $b$ 不等于 $0$，保证 $\\dfrac{b}{b}=1$ 成立。",
          "at": [
            [
              1,
              "$\\because b\\ne 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a+b}{b}$ 的值",
          "m": "把分子拆开写成 $\\dfrac{a}{b}+1$ 再计算。"
        }
      ],
      "idea": "把 $\\dfrac{a+b}{b}$ 拆成 $\\dfrac{a}{b}$ 与 $\\dfrac{b}{b}$ 的和，再代入 $\\dfrac{a}{b}=\\dfrac{3}{5}$ 算出结果。",
      "steps": [
        {
          "title": "拆开分子并整体代入",
          "work": [
            "$\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}$（分母相同，分子可以拆开）",
            "$\\because b\\ne 0$，$\\therefore\\dfrac{b}{b}=1$",
            "$\\dfrac{a+b}{b}=\\dfrac{a}{b}+1$",
            "$=\\dfrac{3}{5}+1$（代入 $\\dfrac{a}{b}=\\dfrac{3}{5}$）",
            "$=\\dfrac{3}{5}+\\dfrac{5}{5}=\\dfrac{8}{5}$"
          ],
          "why": "题目只给了比值 $\\dfrac{a}{b}$，没给 $a$、$b$ 各自的值，拆项后正好出现已知的 $\\dfrac{a}{b}$。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{3}{5}+\\dfrac{5}{5}=\\dfrac{8}{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\dfrac{b}{b}$ 误算成 $0$ 或漏加了 $1$，直接写了 $\\dfrac{a}{b}$ 的值 $\\dfrac{3}{5}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只把已知的 $\\dfrac{3}{5}$ 取了倒数，算成了 $\\dfrac{b}{a}=\\dfrac{5}{3}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "拆项为 $\\dfrac{a}{b}+1$，代入 $\\dfrac{3}{5}$ 恰好得 $\\dfrac{8}{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把要求的分式分子、分母写反了，算成了 $\\dfrac{b}{a+b}=\\dfrac{5}{8}$。"
        }
      ],
      "check": "设 $a=3$，$b=5$，满足 $\\dfrac{a}{b}=\\dfrac{3}{5}$ 且 $b\\ne 0$，代入得 $\\dfrac{3+5}{5}=\\dfrac{8}{5}$，结果一致。",
      "pitfalls": [
        "把 $\\dfrac{a+b}{b}$ 中的 $b$ 直接约掉写成 $a+1$ 或 $a$，忘记分子的两项都要除以分母 $b$。"
      ],
      "summary": "已知 $\\dfrac{a}{b}$ 求分式的值：把分子拆成含 $\\dfrac{a}{b}$ 的式子直接代入，或设 $a=3k$、$b=5k$（$k\\ne 0$）代入约分。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "二次函数顶点式的性质",
          "content": "对于顶点式 $y=a(x-h)^2+k$（$a\\ne 0$）：当 $a>0$ 时抛物线开口向上，当 $x=h$ 时 $y$ 有最小值 $k$；当 $a<0$ 时开口向下，当 $x=h$ 时 $y$ 有最大值 $k$；顶点坐标是 $(h,k)$。判断开口方向、顶点和最值时用。"
        },
        {
          "name": "抛物线与 $y$ 轴的交点",
          "content": "抛物线与 $y$ 轴相交时横坐标 $x=0$，把 $x=0$ 代入解析式算出的 $y$ 值就是交点的纵坐标；纵坐标大于 $0$ 交于 $y$ 轴正半轴，小于 $0$ 交于负半轴。"
        }
      ],
      "keys": [
        {
          "q": "$y=(x-2)^2-3$",
          "m": "二次项系数 $a=1$，括号里是 $x-2$，括号外是 $-3$，可以直接读出开口方向、顶点和最值。",
          "at": [
            [
              1,
              "在 $y=(x-2)^2-3$ 中，$a=1$，$h=2$，$k=-3$"
            ],
            [
              2,
              "把 $x=0$ 代入 $y=(x-2)^2-3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "说法正确的是",
          "m": "对照开口方向、顶点坐标、与 $y$ 轴交点和最值四项性质，找出唯一正确的说法。"
        }
      ],
      "idea": "先从顶点式直接读出开口方向、顶点坐标和最值，再令 $x=0$ 算出抛物线与 $y$ 轴的交点坐标，逐项核对。",
      "steps": [
        {
          "title": "由顶点式读出开口、顶点和最值",
          "work": [
            "在 $y=(x-2)^2-3$ 中，$a=1$，$h=2$，$k=-3$",
            "$\\because a=1>0$",
            "$\\therefore$ 抛物线开口向上，当 $x=2$ 时，$y$ 有最小值 $-3$（$a>0$ 时抛物线开口向上，顶点是最低点）",
            "抛物线的顶点坐标是 $(2,-3)$（顶点式 $y=a(x-h)^2+k$ 的顶点是 $(h,k)$）"
          ],
          "why": "题目给的本身就是顶点式，不用展开就能直接看清开口、顶点和最值。"
        },
        {
          "title": "求抛物线与 $y$ 轴的交点",
          "work": [
            "令 $x=0$，把 $x=0$ 代入 $y=(x-2)^2-3$",
            "$y=(0-2)^2-3=(-2)^2-3=4-3=1$",
            "$\\therefore$ 函数图象与 $y$ 轴交于点 $(0,1)$",
            "$\\because 1>0$，$\\therefore$ 函数图象与 $y$ 轴交于正半轴"
          ],
          "why": "选项 C 问与 $y$ 轴交于哪一半轴，必须代入 $x=0$ 算出纵坐标，不能直接看常数 $-3$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 函数图象与 $y$ 轴交于正半轴"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "二次项系数 $a=1>0$，抛物线开口向上，不是开口向下。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把顶点横坐标的符号弄反了；括号里是 $x-2$，顶点横坐标应为 $2$，顶点是 $(2,-3)$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "当 $x=0$ 时 $y=1>0$，图象与 $y$ 轴交于 $(0,1)$，在正半轴上。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "抛物线开口向上，顶点 $(2,-3)$ 是最低点，$-3$ 是最小值，不是最大值。"
        }
      ],
      "pitfalls": [
        "看到顶点式末尾的 $-3$，误以为与 $y$ 轴交于 $(0,-3)$（负半轴）。与 $y$ 轴的交点一定要代入 $x=0$ 计算，不能直接抄顶点纵坐标。"
      ],
      "summary": "看顶点式 $y=a(x-h)^2+k$ 判断性质：开口和最值看 $a$，顶点看 $(h,k)$（横坐标与括号内符号相反），与 $y$ 轴交点令 $x=0$ 代入计算。"
    },
    "3": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。图形中出现三条平行线和两条截线时，按同一方向（如从上到下）对应列出比例式。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD\\parallel EF$",
          "m": "三条平行线截两条直线，被截得的对应线段成比例。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "$AD:DF=3:2$",
          "m": "截线 $AF$ 上、下两段 $AD$ 与 $DF$ 的比是 $3:2$，对应截线 $BE$ 上、下两段 $BC$ 与 $CE$ 的比也是 $3:2$。",
          "at": [
            [
              1,
              "代入 $\\dfrac{AD}{DF}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "q": "$BC=9$",
          "m": "代入比例式后只剩 $CE$ 一个未知数，可以直接解出。",
          "at": [
            [
              1,
              "$BC=9$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $CE$ 的长",
          "m": "列比例式并交叉相乘求出 $CE$。"
        }
      ],
      "idea": "先看清两条截线分别经过 $A$、$D$、$F$ 和 $B$、$C$、$E$，再用平行线分线段成比例定理列式求 $CE$。",
      "steps": [
        {
          "title": "由平行线分线段成比例列式求 $CE$",
          "work": [
            "观察题图可知，两条截线分别交三条平行线于 $A$、$D$、$F$ 和 $B$、$C$、$E$，上段 $AD$ 对应 $BC$，下段 $DF$ 对应 $CE$",
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{AD}{DF}=\\dfrac{BC}{CE}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{3}{2}=\\dfrac{9}{CE}$（代入 $\\dfrac{AD}{DF}=\\dfrac{3}{2}$，$BC=9$）",
            "$3CE=18$（交叉相乘）",
            "$CE=6$（两边都除以 $3$）"
          ],
          "why": "三条平行线把两条截线都分成了上、下两段，只要找准哪两段对应，就能直接列比例式。"
        }
      ],
      "end": [
        1,
        "$CE=6$（两边都除以 $3$）"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "代入 $CE=6$，得 $BC:CE=9:6=3:2$，与 $AD:DF=3:2$ 相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误认为 $CE=BC=9$，没有注意到上、下两段的比是 $3:2$ 而不是 $1:1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若 $CE=12$，则 $BC:CE=9:12=3:4$，与已知的 $3:2$ 不符。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$15$ 是整条线段 $BE=BC+CE=9+6$ 的长，题目求的是下段 $CE$。"
        }
      ],
      "pitfalls": [
        "把比例式写反成 $\\dfrac{AD}{DF}=\\dfrac{CE}{BC}$，会算成 $CE=\\dfrac{27}{2}$；或者求出 $CE=6$ 后又加上 $BC=9$，错选 D。"
      ],
      "summary": "用平行线分线段成比例求线段长：先把同一条截线上的线段成对找出来，按“上段比下段”对齐列比例式。"
    },
    "4": {
      "answer": "B",
      "knowledge": [
        {
          "name": "二次函数图象上的点与函数值",
          "content": "点 $(x_0,y_0)$ 在抛物线 $y=ax^2+bx+c$ 上时，把 $x=x_0$ 代入解析式即可算出纵坐标 $y_0$。含有相同未知常数 $c$ 时，比较含 $c$ 的式子大小即可消去 $c$。"
        },
        {
          "name": "二次函数的对称性与增减性",
          "content": "抛物线 $y=ax^2+bx+c$ 的对称轴为直线 $x=-\\dfrac{b}{2a}$。当 $a<0$ 时开口向下，图象上的点离对称轴越近，纵坐标越大；离对称轴越远，纵坐标越小。"
        }
      ],
      "keys": [
        {
          "q": "$A(-3,y_1)$，$B(-2,y_2)$，$C(2,y_3)$",
          "m": "三个点的横坐标分别是 $-3$、$-2$、$2$，分别代入解析式就能用含 $c$ 的式子表示 $y_1$、$y_2$、$y_3$。",
          "at": [
            [
              1,
              "$x=-3$、$x=-2$、$x=2$"
            ]
          ]
        },
        {
          "q": "$y=-x^2-2x+c$",
          "m": "二次项系数 $a=-1$，一次项系数 $b=-2$，常数项 $c$ 在三个纵坐标里完全相同。",
          "at": [
            [
              1,
              "$y=-x^2-2x+c$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1,y_2,y_3$ 的大小关系",
          "m": "比较三个纵坐标的大小，从大到小排列。"
        }
      ],
      "idea": "把三个点的横坐标分别代入 $y=-x^2-2x+c$，用含 $c$ 的式子算出 $y_1$、$y_2$、$y_3$，再直接比较大小。",
      "steps": [
        {
          "title": "分别代入横坐标求 $y_1$、$y_2$、$y_3$",
          "work": [
            "分别把 $x=-3$、$x=-2$、$x=2$ 代入 $y=-x^2-2x+c$",
            "当 $x=-3$ 时，$y_1=-(-3)^2-2\\times(-3)+c=-9+6+c=c-3$",
            "当 $x=-2$ 时，$y_2=-(-2)^2-2\\times(-2)+c=-4+4+c=c$",
            "当 $x=2$ 时，$y_3=-2^2-2\\times 2+c=-4-4+c=c-8$"
          ],
          "why": "三个点的横坐标都是具体整数，直接代入只需要算简单的加减法，也不容易看错对称轴。"
        },
        {
          "title": "比较 $y_1$、$y_2$、$y_3$ 的大小",
          "work": [
            "$\\because 0>-3>-8$",
            "$\\therefore c>c-3>c-8$（不等式两边都加同一个数 $c$，不等号方向不变）",
            "$\\therefore y_2>y_1>y_3$"
          ],
          "why": "三个式子都含有同一个 $+c$，只要比较后面的常数 $0$、$-3$、$-8$ 就能定出大小，与 $c$ 具体等于几无关。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore y_2>y_1>y_3$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $-x^2$ 前面的负号漏掉，误按 $y=x^2-2x+c$ 错算成 $y_1=c+15$、$y_2=c+8$、$y_3=c$，就会得到 $y_1>y_2>y_3$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$y_2=c$，$y_1=c-3$，$y_3=c-8$，满足 $y_2>y_1>y_3$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "直接按横坐标 $2>-2>-3$ 排序，没有考虑抛物线不是一直上升的。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误以为不知道 $c$ 就无法比较；实际上 $c$ 在三个纵坐标里都作为 $+c$ 出现，比较大小时可以直接抵消。"
        }
      ],
      "check": "用对称轴复验：抛物线对称轴为直线 $x=-\\dfrac{-2}{2\\times(-1)}=-1$，且 $a=-1<0$ 开口向下。三点到直线 $x=-1$ 的水平距离分别是 $|-2-(-1)|=1$、$|-3-(-1)|=2$、$|2-(-1)|=3$，因为 $1<2<3$，离对称轴越近纵坐标越大，所以 $y_2>y_1>y_3$，结论一致。",
      "pitfalls": [
        "把 $-(-3)^2$ 错算成 $(-3)^2=9$。注意负号在平方的外面，要先算 $(-3)^2=9$，再添负号得 $-9$。"
      ],
      "summary": "比较抛物线上几个具体点的纵坐标大小：横坐标是简单数字时直接代入最稳，也可以算各点到对称轴的距离结合开口方向判断。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "黄金分割的定义",
          "content": "把线段 $AC$ 分成两条线段 $AB$ 和 $BC$（$AB>BC$），如果较长线段 $AB$ 与整条线段 $AC$ 的比等于较短线段 $BC$ 与较长线段 $AB$ 的比，即 $\\dfrac{AB}{AC}=\\dfrac{BC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$，那么点 $B$ 叫做线段 $AC$ 的黄金分割点。"
        },
        {
          "name": "分母有理化",
          "content": "当分母形如 $a-\\sqrt{b}$ 时，分子、分母同乘 $a+\\sqrt{b}$，利用平方差公式 $(a-\\sqrt{b})(a+\\sqrt{b})=a^2-b$ 消去分母中的根号。"
        }
      ],
      "keys": [
        {
          "q": "点 $B$ 为 $AC$ 的黄金分割点",
          "m": "较长段与全长的比是 $\\dfrac{\\sqrt{5}-1}{2}$。",
          "at": [
            [
              1,
              "$\\because$ 点 $B$ 为线段 $AC$ 的黄金分割点"
            ]
          ]
        },
        {
          "q": "$AB>BC$",
          "m": "说明 $AB$ 是较长段，$BC$ 是较短段，所以 $\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$，不能把 $BC$ 当成较长段。",
          "at": [
            [
              1,
              "且 $AB>BC$"
            ]
          ]
        },
        {
          "q": "$BC=100\\text{cm}$",
          "m": "已知的是较短段 $BC$，需要先求出 $BC$ 占全长 $AC$ 的比值，再列方程求 $AC$。",
          "at": [
            [
              2,
              "代入 $BC=100$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 长",
          "m": "由 $\\dfrac{BC}{AC}$ 的比值算出 $AC$，并把分母有理化。"
        }
      ],
      "idea": "先用黄金比求出较短段 $BC$ 与全长 $AC$ 的比值，再代入 $BC=100$ 算出 $AC$ 并做分母有理化。",
      "steps": [
        {
          "title": "求出较短段 $BC$ 占全长 $AC$ 的比",
          "work": [
            "$\\because$ 点 $B$ 为线段 $AC$ 的黄金分割点，且 $AB>BC$",
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$（黄金分割的定义）",
            "$\\because BC=AC-AB$",
            "$\\therefore\\dfrac{BC}{AC}=1-\\dfrac{AB}{AC}=1-\\dfrac{\\sqrt{5}-1}{2}$",
            "$=\\dfrac{2-(\\sqrt{5}-1)}{2}=\\dfrac{3-\\sqrt{5}}{2}$"
          ],
          "why": "题目给的是较短段 $BC$ 的长度，不是较长段 $AB$，所以要先用 $1$ 减去 $\\dfrac{AB}{AC}$ 得到 $\\dfrac{BC}{AC}$。"
        },
        {
          "title": "代入 $BC=100$ 并分母有理化求 $AC$",
          "work": [
            "$\\dfrac{100}{AC}=\\dfrac{3-\\sqrt{5}}{2}$（代入 $BC=100$）",
            "$AC=\\dfrac{200}{3-\\sqrt{5}}$（交叉相乘并除以 $3-\\sqrt{5}$）",
            "$=\\dfrac{200(3+\\sqrt{5})}{(3-\\sqrt{5})(3+\\sqrt{5})}$（分子、分母同乘 $3+\\sqrt{5}$）",
            "$=\\dfrac{200(3+\\sqrt{5})}{3^2-(\\sqrt{5})^2}$（平方差公式）",
            "$=\\dfrac{200(3+\\sqrt{5})}{9-5}=\\dfrac{200(3+\\sqrt{5})}{4}$",
            "$=50(3+\\sqrt{5})=50\\sqrt{5}+150$（$\\text{cm}$）"
          ],
          "why": "选项里都没有根号在分母上的形式，必须用平方差公式把分母 $3-\\sqrt{5}$ 化为整数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=50(3+\\sqrt{5})=50\\sqrt{5}+150$（$\\text{cm}$）"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把除法错做成乘法，用 $100\\times\\dfrac{3-\\sqrt{5}}{2}$ 算出 $150-50\\sqrt{5}$；这个数约为 $38.2$，比部分线段 $BC=100$ 还短，不可能。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把较短段 $BC$ 误当成较长段去算 $\\dfrac{200}{\\sqrt{5}-1}$，并且把分母 $(\\sqrt{5}-1)(\\sqrt{5}+1)=4$ 误算成 $2$，就会得到 $100\\sqrt{5}+100$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若 $AC=25\\sqrt{5}+125$，则 $AB=AC-100=25\\sqrt{5}+25$，此时 $\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}+1}{\\sqrt{5}+5}=\\dfrac{\\sqrt{5}}{5}$，不等于 $\\dfrac{\\sqrt{5}-1}{2}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "由 $\\dfrac{BC}{AC}=\\dfrac{3-\\sqrt{5}}{2}$ 和 $BC=100$ 算出的正是 $50\\sqrt{5}+150$。"
        }
      ],
      "check": "用黄金分割等式 $AB^2=AC\\cdot BC$ 检验：$AB=AC-BC=50\\sqrt{5}+50$，则 $AB^2=(50\\sqrt{5}+50)^2=12500+5000\\sqrt{5}+2500=15000+5000\\sqrt{5}$；$AC\\cdot BC=(50\\sqrt{5}+150)\\times 100=15000+5000\\sqrt{5}$，两边相等。",
      "pitfalls": [
        "没有注意 $AB>BC$，直接套公式写成 $BC=\\dfrac{\\sqrt{5}-1}{2}AC$，把较短段当成了较长段。",
        "分母有理化时把 $3^2-(\\sqrt{5})^2$ 错算成 $3-5=-2$ 或 $9-25=-16$。"
      ],
      "summary": "黄金分割计算：先分清哪段长、哪段短，较长段占全长的 $\\dfrac{\\sqrt{5}-1}{2}$，较短段占全长的 $\\dfrac{3-\\sqrt{5}}{2}$。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "二次函数图象与系数 $a$、$b$、$c$ 的关系",
          "content": "抛物线 $y=ax^2+bx+c$（$a\\ne 0$）中：开口向上时 $a>0$，开口向下时 $a<0$；对称轴为直线 $x=-\\dfrac{b}{2a}$；与 $y$ 轴交于 $(0,c)$，交在正半轴时 $c>0$，交在负半轴时 $c<0$。"
        },
        {
          "name": "抛物线的对称性与特殊点函数值",
          "content": "当 $x=-1$ 时 $y=a-b+c$，当 $x=3$ 时 $y=9a+3b+c$；关于对称轴对称的两个横坐标，对应的纵坐标相等。判断含 $a$、$b$、$c$ 的式子正负时，常先代入特殊 $x$ 值，再用对称轴关系消去 $b$。"
        }
      ],
      "keys": [
        {
          "q": "对称轴是直线 $x=1$",
          "m": "直接得到 $-\\dfrac{b}{2a}=1$，也就是 $b=-2a$，既能检验选项 C，又能把 $b$ 换成 $-2a$ 来检验选项 D。",
          "at": [
            [
              1,
              "$\\because$ 对称轴是直线 $x=1$"
            ],
            [
              3,
              "$\\because$ 对称轴是直线 $x=1$，$x=-1$ 与 $x=3$ 到 $1$ 的距离都是 $2$"
            ]
          ]
        },
        {
          "q": "抛物线开口向下，与 $y$ 轴交于正半轴",
          "src": "题图",
          "m": "开口向下说明 $a<0$，与 $y$ 轴交于正半轴说明 $c>0$。",
          "at": [
            [
              2,
              "$\\because$ 抛物线开口向下"
            ],
            [
              2,
              "$\\because$ 抛物线与 $y$ 轴交于正半轴"
            ]
          ]
        },
        {
          "q": "抛物线与 $x$ 轴的左侧交点在 $-1$ 和 $0$ 之间",
          "src": "题图",
          "m": "说明当 $x=-1$ 时，抛物线上的点在 $x$ 轴下方，即 $a-b+c<0$。",
          "at": [
            [
              3,
              "$\\because$ 当 $x=-1$ 时，抛物线上的点在 $x$ 轴下方"
            ]
          ]
        }
      ],
      "idea": "先由对称轴 $x=1$ 直接算出 $2a+b$；再由开口方向、与 $y$ 轴交点确定 $a$、$b$、$c$ 的符号，结合 $x=-1$ 与 $x=3$ 关于直线 $x=1$ 对称，逐项排除其余三项。",
      "steps": [
        {
          "title": "由对称轴求 $a$ 与 $b$ 的关系（判断 C）",
          "work": [
            "$\\because$ 对称轴是直线 $x=1$",
            "$\\therefore -\\dfrac{b}{2a}=1$（抛物线的对称轴公式）",
            "$-b=2a$（$a\\ne 0$，两边都乘 $2a$）",
            "$2a+b=0$（移项），所以 $b=-2a$",
            "选项 C 正确"
          ],
          "why": "对称轴直线 $x=1$ 直接给出了 $a$ 和 $b$ 的等量关系，先写出 $b=-2a$，后面还能用来消元。"
        },
        {
          "title": "确定 $a$、$b$、$c$ 的符号（判断 A）",
          "work": [
            "$\\because$ 抛物线开口向下，$\\therefore a<0$",
            "$\\because b=-2a$ 且 $a<0$，$\\therefore b>0$（负数乘 $-2$ 得正数）",
            "$\\because$ 抛物线与 $y$ 轴交于正半轴（图中绿色点 $(0,c)$），$\\therefore c>0$",
            "$\\therefore abc<0$（一个负数乘两个正数，积是负数）",
            "选项 A 错误"
          ],
          "why": "判断 $abc$ 的正负，必须分别定出 $a$、$b$、$c$ 三个字母的正负号。"
        },
        {
          "title": "利用 $x=-1$ 和 $x=3$ 的函数值（判断 B 和 D）",
          "work": [
            "当 $x=-1$ 时，$y=a\\times(-1)^2+b\\times(-1)+c=a-b+c$",
            "$\\because$ 当 $x=-1$ 时，抛物线上的点在 $x$ 轴下方（图中左侧红色虚线端点）",
            "$\\therefore a-b+c<0$",
            "把 $b=-2a$ 代入 $a-b+c<0$，得 $a-(-2a)+c<0$，即 $3a+c<0$，所以选项 D 错误",
            "$\\because$ 对称轴是直线 $x=1$，$x=-1$ 与 $x=3$ 到 $1$ 的距离都是 $2$",
            "$\\therefore$ 横坐标为 $-1$ 与 $3$ 的两点关于直线 $x=1$ 对称（图中红色虚线连接的两点）",
            "当 $x=3$ 时，$y=9a+3b+c=a-b+c<0$（关于对称轴对称的两点，纵坐标相等）",
            "所以选项 B 错误"
          ],
          "why": "$3a+c$ 缺了 $b$，把 $b=-2a$ 代入 $a-b+c$ 就正好变成 $3a+c$；$9a+3b+c$ 是 $x=3$ 时的纵坐标，利用对称性就能借助 $x=-1$ 的位置判断。"
        }
      ],
      "crux": 3,
      "end": [
        1,
        "$2a+b=0$（移项），所以 $b=-2a$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$a<0$、$b>0$、$c>0$，三数相乘是一负两正，积 $abc<0$，不是大于 $0$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$x=3$ 与 $x=-1$ 关于直线 $x=1$ 对称，两点都在 $x$ 轴下方，故 $9a+3b+c<0$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由对称轴 $-\\dfrac{b}{2a}=1$ 直接化简即得 $2a+b=0$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $b=-2a$ 代入 $a-b+c$ 得 $3a+c$，即当 $x=-1$ 时的纵坐标，该点在 $x$ 轴下方，故 $3a+c<0$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 330.63\"><line x1=\"26\" y1=\"141.66\" x2=\"394\" y2=\"141.66\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"152.17\" y1=\"304.63\" x2=\"152.17\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,141.66 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M152.17,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"93.29,288.56 94.68,282.69 96.08,276.9 97.47,271.17 98.86,265.53 100.26,259.95 101.65,254.45 103.04,249.02 104.44,243.67 105.83,238.39 107.22,233.19 108.62,228.05 110.01,223 111.4,218.01 112.8,213.1 114.19,208.27 115.58,203.5 116.97,198.81 118.37,194.2 119.76,189.66 121.15,185.19 122.55,180.8 123.94,176.48 125.33,172.23 126.73,168.06 128.12,163.96 129.51,159.94 130.91,155.99 132.3,152.11 133.69,148.31 135.09,144.58 136.48,140.93 137.87,137.35 139.27,133.84 140.66,130.4 142.05,127.05 143.44,123.76 144.84,120.55 146.23,117.41 147.62,114.35 149.02,111.35 150.41,108.44 151.8,105.6 153.2,102.83 154.59,100.13 155.98,97.51 157.38,94.96 158.77,92.49 160.16,90.09 161.56,87.76 162.95,85.51 164.34,83.33 165.73,81.23 167.13,79.2 168.52,77.24 169.91,75.36 171.31,73.55 172.7,71.82 174.09,70.15 175.49,68.57 176.88,67.05 178.27,65.61 179.67,64.25 181.06,62.96 182.45,61.74 183.85,60.59 185.24,59.52 186.63,58.52 188.03,57.6 189.42,56.75 190.81,55.98 192.2,55.28 193.6,54.65 194.99,54.09 196.38,53.61 197.78,53.21 199.17,52.88 200.56,52.62 201.96,52.43 203.35,52.32 204.74,52.29 206.14,52.32 207.53,52.43 208.92,52.62 210.32,52.88 211.71,53.21 213.1,53.61 214.49,54.09 215.89,54.65 217.28,55.28 218.67,55.98 220.07,56.75 221.46,57.6 222.85,58.52 224.25,59.52 225.64,60.59 227.03,61.74 228.43,62.96 229.82,64.25 231.21,65.61 232.61,67.05 234,68.57 235.39,70.15 236.79,71.82 238.18,73.55 239.57,75.36 240.96,77.24 242.36,79.2 243.75,81.23 245.14,83.33 246.54,85.51 247.93,87.76 249.32,90.09 250.72,92.49 252.11,94.96 253.5,97.51 254.9,100.13 256.29,102.83 257.68,105.6 259.08,108.44 260.47,111.35 261.86,114.35 263.25,117.41 264.65,120.55 266.04,123.76 267.43,127.05 268.83,130.4 270.22,133.84 271.61,137.35 273.01,140.93 274.4,144.58 275.79,148.31 277.19,152.11 278.58,155.99 279.97,159.94 281.37,163.96 282.76,168.06 284.15,172.23 285.55,176.48 286.94,180.8 288.33,185.19 289.72,189.66 291.12,194.2 292.51,198.81 293.9,203.5 295.3,208.27 296.69,213.1 298.08,218.01 299.48,223 300.87,228.05 302.26,233.19 303.66,238.39 305.05,243.67 306.44,249.02 307.84,254.45 309.23,259.95 310.62,265.53 312.01,271.17 313.41,276.9 314.8,282.69 316.19,288.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"204.74\" y1=\"294.11\" x2=\"204.74\" y2=\"33.89\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"204.74\" y1=\"138.66\" x2=\"204.74\" y2=\"144.66\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"99.6\" y1=\"138.66\" x2=\"99.6\" y2=\"144.66\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"309.89\" y1=\"138.66\" x2=\"309.89\" y2=\"144.66\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"99.6\" y1=\"141.66\" x2=\"99.6\" y2=\"262.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"309.89\" y1=\"141.66\" x2=\"309.89\" y2=\"262.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.6\" y1=\"262.57\" x2=\"309.89\" y2=\"262.57\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.17\" y1=\"89.09\" x2=\"155.17\" y2=\"89.09\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"390\" y=\"159.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"160.17\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"138.17\" y=\"157.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"210.74\" y=\"40.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">x = 1</text><text x=\"209.74\" y=\"156.66\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"81.6\" y=\"135.66\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><text x=\"314.89\" y=\"135.66\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><circle cx=\"99.6\" cy=\"262.57\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"25.6\" y=\"256.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\">(-1, a-b+c)</text><circle cx=\"309.89\" cy=\"262.57\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"315.89\" y=\"256.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\">(3, 9a+3b+c)</text><text x=\"134.17\" y=\"93.09\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><circle cx=\"152.17\" cy=\"104.86\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"108.17\" y=\"106.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">(0, c)</text></svg>",
          "caption": "由对称轴直线 $x=1$ 可知，横坐标为 $-1$ 与 $3$ 的两点对称，均在 $x$ 轴下方",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$x=-1$ 与 $x=3$ 对应的两点，纵坐标相等且都小于 $0$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "抛物线与 $y$ 轴交点 $(0,c)$，在正半轴上"
            }
          ]
        }
      ],
      "pitfalls": [
        "判断 $3a+c$ 时看不出和哪个 $x$ 值有关，忘记用 $b=-2a$ 把 $a-b+c$ 里的 $b$ 消掉。",
        "在对称轴公式 $x=-\\dfrac{b}{2a}$ 中漏掉负号，误推出 $b=2a$，导致 $a$、$b$ 符号关系全错。"
      ],
      "summary": "由抛物线图象判断系数关系：开口定 $a$，对称轴定 $a$、$b$ 关系，与 $y$ 轴交点定 $c$，再用特殊 $x$ 值的纵坐标和对称性判断多项式符号。"
    },
    "7": {
      "answer": "A",
      "knowledge": [
        {
          "name": "二次函数的增减性与对称轴",
          "content": "抛物线 $y=a(x-h)^2+k$ 当 $a>0$ 时开口向上，对称轴为直线 $x=h$：在对称轴左侧（$x\\le h$），$y$ 随 $x$ 的增大而减小；在对称轴右侧（$x\\ge h$），$y$ 随 $x$ 的增大而增大。"
        }
      ],
      "keys": [
        {
          "q": "$y=(x-m)^2-1$",
          "m": "二次项系数 $a=1>0$（开口向上），对称轴是直线 $x=m$，所以在 $x\\le m$ 时 $y$ 随 $x$ 的增大而减小。",
          "at": [
            [
              1,
              "在 $y=(x-m)^2-1$ 中，$a=1>0$，对称轴是直线 $x=m$"
            ]
          ]
        },
        {
          "q": "在 $x<1$ 时，$y$ 随 $x$ 的增大而减小",
          "m": "$x<1$ 这一整段必须全部落在对称轴直线 $x=m$ 的左侧，不能越过对称轴。",
          "at": [
            [
              2,
              "要使 $x<1$ 时 $y$ 随 $x$ 的增大而减小"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m$ 的取值范围",
          "m": "确定 $m$ 与 $1$ 的大小关系，特别要检查 $m=1$ 时成不成立。"
        }
      ],
      "idea": "先写出抛物线开口方向和对称轴，确定 $y$ 随 $x$ 增大而减小的范围，再让 $x<1$ 完全落在这个范围里，并检验边界 $m=1$。",
      "steps": [
        {
          "title": "由开口方向和对称轴确定递减范围",
          "work": [
            "在 $y=(x-m)^2-1$ 中，$a=1>0$，对称轴是直线 $x=m$",
            "$\\therefore$ 抛物线开口向上，当 $x\\le m$ 时，$y$ 随 $x$ 的增大而减小（开口向上的抛物线在对称轴左侧从左往右下降）"
          ],
          "why": "二次函数的增减性以对称轴为分界线，先找出哪一侧是减小的。"
        },
        {
          "title": "对比范围并检验等号",
          "work": [
            "要使 $x<1$ 时 $y$ 随 $x$ 的增大而减小，$x<1$ 必须全部在 $x\\le m$ 的范围内",
            "$\\therefore m\\ge 1$",
            "检验等号：当 $m=1$ 时，抛物线是 $y=(x-1)^2-1$，对称轴是直线 $x=1$，在 $x<1$ 时 $y$ 确实随 $x$ 的增大而减小，所以可以取 $m=1$"
          ],
          "why": "选择题 A 和 C 只差一个等号，必须把 $m=1$ 代回去亲自验证是否成立。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore m\\ge 1$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "当 $m\\ge 1$ 时，$x<1$ 整段都在对称轴直线 $x=m$ 的左侧，满足 $y$ 随 $x$ 的增大而减小。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把不等号方向弄反了；例如取 $m=0$，在 $0<x<1$ 时 $y$ 随 $x$ 的增大而增大，不成立。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了边界 $m=1$；当 $m=1$ 时，对称轴正好是直线 $x=1$，$x<1$ 时仍随 $x$ 的增大而减小。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "既把方向弄反了，又漏掉了边界 $m=1$。"
        }
      ],
      "pitfalls": [
        "看到题干是严格不等号 $x<1$，顺手以为 $m$ 也不能取等号，错选 C。只要对称轴不在 $x<1$ 的内部，边界 $m=1$ 是允许的。"
      ],
      "summary": "由已知范围内的增减性求对称轴参数范围：先画出对称轴哪侧增哪侧减，让已知范围完全落入这一侧，最后单独检验边界能不能取等号。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果一个三角形的两个角分别与另一个三角形的两个角相等，那么这两个三角形相似。一条直线上连续出现三个直角（一线三直角）时，常用“同角的余角相等”证出两个直角三角形相似。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形的两条直角边的平方和等于斜边的平方。当直角三角形的三条边都用同一个未知数表示时，用勾股定理列方程求解。"
        }
      ],
      "keys": [
        {
          "q": "四本竖放，第五本斜放",
          "m": "四本竖放的书紧挨着，占去底部长度 $4\\times 5=20\\text{cm}$，第五本书是矩形 $EFGH$，所以 $\\angle EFG=90^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore BK=4\\times 5=20$（$\\text{cm}$）"
            ],
            [
              2,
              "$\\because$ 第五本书是矩形，$\\therefore\\angle EFG=90^\\circ$"
            ]
          ]
        },
        {
          "q": "厚度为 $5\\text{cm}$，高度为 $20\\text{cm}$",
          "m": "给出斜放书的两条邻边长：$EF=20\\text{cm}$，$FG=5\\text{cm}$，这是两个相似直角三角形的斜边。",
          "at": [
            [
              1,
              "$EF=20$（$\\text{cm}$），$FG=5$（$\\text{cm}$）"
            ]
          ]
        },
        {
          "q": "书架长为 $40\\text{cm}$",
          "m": "书架底边 $BI=40\\text{cm}$，减去四本竖放书占的 $20\\text{cm}$，剩下的 $KI=20\\text{cm}$。",
          "at": [
            [
              1,
              "$\\therefore KI=BI-BK=40-20=20$（$\\text{cm}$）"
            ]
          ]
        },
        {
          "q": "点 $G$ 正好在书架边框上",
          "m": "说明 $GI$ 垂直于书架底边 $BI$，得到 $\\angle FIG=90^\\circ$。",
          "at": [
            [
              2,
              "$\\therefore\\angle EKF=\\angle FIG=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$FI$ 的长",
          "m": "设 $FI=x\\text{cm}$，用 $x$ 表示 $\\text{Rt}\\triangle KEF$ 的两条直角边，再用勾股定理列方程。"
        }
      ],
      "idea": "标出第 $4$ 本书底端右侧顶点 $K$，利用“一线三直角”证明 $\\triangle KEF\\sim\\triangle IFG$，由斜边比 $4:1$ 把 $KE$ 和 $KF$ 都用 $FI=x$ 表示，最后在 $\\text{Rt}\\triangle KEF$ 中用勾股定理列方程。",
      "steps": [
        {
          "title": "标注顶点 $K$，算出已知线段的长",
          "work": [
            "记第 $4$ 本竖放的书底端右侧的顶点为点 $K$（图中红色标出的点 $K$）",
            "$\\because$ 每本书厚 $5\\text{cm}$、高 $20\\text{cm}$，共有 $4$ 本书竖放",
            "$\\therefore BK=4\\times 5=20$（$\\text{cm}$），$EF=20$（$\\text{cm}$），$FG=5$（$\\text{cm}$）",
            "$\\because$ 书架底边长 $BI=40\\text{cm}$",
            "$\\therefore KI=BI-BK=40-20=20$（$\\text{cm}$）"
          ],
          "why": "先把四本竖放书占去的 $20\\text{cm}$ 减掉，剩下的 $KI=20\\text{cm}$ 正好分成 $KF$ 和 $FI$ 两段。"
        },
        {
          "title": "证明 $\\triangle KEF\\sim\\triangle IFG$",
          "work": [
            "$\\because$ 书架和书的截面都是矩形，$\\therefore\\angle EKF=\\angle FIG=90^\\circ$",
            "$\\because$ 第五本书是矩形，$\\therefore\\angle EFG=90^\\circ$",
            "$\\because K$、$F$、$I$ 在书架底边同一条直线上",
            "$\\therefore\\angle KFE+\\angle IFG=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\text{Rt}\\triangle KEF$ 中，$\\angle KFE+\\angle KEF=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle KEF=\\angle IFG$（同角的余角相等，图中红色弧线标出的两个角）",
            "$\\therefore\\triangle KEF\\sim\\triangle IFG$（两角分别相等的两个三角形相似）"
          ],
          "why": "底边 $KI$ 上出现三个直角，这是典型的“一线三直角”图形，一定能证出一对相似直角三角形。"
        },
        {
          "title": "设 $FI=x$，列勾股方程求解",
          "work": [
            "设 $FI=x$（$\\text{cm}$），则 $KF=KI-FI=20-x$（$\\text{cm}$）",
            "$\\because\\triangle KEF\\sim\\triangle IFG$（图中橙色与蓝色三角形）",
            "$\\therefore\\dfrac{KE}{IF}=\\dfrac{EF}{FG}$（相似三角形的对应边成比例）",
            "$\\dfrac{KE}{x}=\\dfrac{20}{5}=4$（代入 $IF=x$，$EF=20$，$FG=5$）",
            "$\\therefore KE=4x$（$\\text{cm}$）",
            "在 $\\text{Rt}\\triangle KEF$ 中，$KE^2+KF^2=EF^2$（勾股定理）",
            "$(4x)^2+(20-x)^2=20^2$",
            "$16x^2+400-40x+x^2=400$（展开括号）",
            "$17x^2-40x=0$（移项、合并同类项）",
            "$x(17x-40)=0$（提公因式）",
            "解得 $x_1=0$（不符合实际，舍去），$x_2=\\dfrac{40}{17}$",
            "$\\therefore FI=\\dfrac{40}{17}\\text{cm}$"
          ],
          "why": "两个相似三角形的斜边比是 $20:5=4:1$，用 $x$ 表示出 $KE=4x$ 和 $KF=20-x$ 后，$\\text{Rt}\\triangle KEF$ 的三边就全知道了。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore FI=\\dfrac{40}{17}\\text{cm}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "在 $\\text{Rt}\\triangle FIG$ 中斜边 $FG=5\\text{cm}$，直角边 $FI$ 必须小于斜边，不能等于 $5\\text{cm}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由相似比 $4:1$ 与勾股定理算出的结果正是 $\\dfrac{40}{17}\\text{cm}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "展开 $(20-x)^2$ 时漏乘了 $2$，错写成 $400-20x+x^2$，就会把方程算成 $17x^2-20x=0$，错得 $\\dfrac{20}{17}\\text{cm}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$8\\text{cm}$ 比斜边 $FG=5\\text{cm}$ 还长，直角边不可能大于斜边。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 312.52\"><polygon points=\"210.8,173.78 210.8,252.76 358.89,252.76\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"358.89,252.76 378.63,252.76 378.63,215.74\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"42.98,252.76 378.63,252.76 378.63,42.98 42.98,42.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.93\" y1=\"252.76\" x2=\"84.93\" y2=\"84.93\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"126.89\" y1=\"252.76\" x2=\"126.89\" y2=\"84.93\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.85\" y1=\"252.76\" x2=\"168.85\" y2=\"84.93\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210.8\" y1=\"252.76\" x2=\"210.8\" y2=\"84.93\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.98\" y1=\"84.93\" x2=\"210.8\" y2=\"84.93\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"210.8,173.78 358.89,252.76 378.63,215.74 230.55,136.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"210.8,244.76 218.8,244.76 218.8,252.76\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"351.83,249 355.59,241.94 362.65,245.7\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"370.63,252.76 370.63,244.76 378.63,244.76\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M224.92,181.31 A16,16 0 0,1 210.8,189.78\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M364.53,242.17 A12,12 0 0,1 370.89,252.76\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"26.98\" y=\"89.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"26.98\" y=\"258.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"214.8\" y=\"80.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"194.8\" y=\"175.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"232.55\" y=\"130.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"384.63\" y=\"219.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"348.89\" y=\"268.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"384.63\" y=\"266.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><circle cx=\"210.8\" cy=\"252.76\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"205.8\" y=\"268.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text></svg>",
          "caption": "标出第 $4$ 本书底端右侧顶点 $K$，可得一线三直角模型 $\\triangle KEF\\sim\\triangle IFG$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle KEF$（斜边 $EF=20\\text{cm}$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle IFG$（斜边 $FG=5\\text{cm}$），与 $\\triangle KEF$ 相似"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "新标顶点 $K$ 及相等的角 $\\angle KEF=\\angle IFG$"
            }
          ]
        }
      ],
      "check": "代入 $x=\\dfrac{40}{17}$ 检验：$KE=\\dfrac{160}{17}$，$KF=20-\\dfrac{40}{17}=\\dfrac{300}{17}$，$KE^2+KF^2=\\dfrac{25600+90000}{289}=\\dfrac{115600}{289}=400=20^2$，且 $KE=\\dfrac{160}{17}<20$，点 $E$ 确实落在线段 $DK$ 上。",
      "pitfalls": [
        "写对应边时把 $KE$ 对成了 $IG$ 而不是 $IF$。按相等的角找对应边：$\\angle KEF=\\angle IFG$，这两个角的对边 $KF$ 与 $IG$ 对应，直角邻边 $KE$ 与 $IF$ 对应。",
        "展开完全平方式 $(20-x)^2$ 时漏掉中间项的 $2$ 倍，错选 C。"
      ],
      "summary": "矩形夹在两条平行边框之间形成“一线三直角”：先证两个直角三角形相似，把三边用同一个未知数表示，再用勾股定理列方程。"
    },
    "9": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "一元二次方程 $Ax^2+Bx+C=0$（$A\\ne 0$）有两个不相等的实数根，当且仅当判别式 $\\Delta=B^2-4AC>0$。求函数图象与直线交点个数时，先联立化成一元二次方程再用判别式。"
        },
        {
          "name": "用配方法求二次三项式的最小值",
          "content": "对于关于 $t$ 的式子 $At^2+Bt+C$（$A>0$），配方成 $A(t+h)^2+k$ 后，因为 $(t+h)^2\\ge 0$，所以对任意实数 $t$，这个式子的最小值是 $k$。要使 $At^2+Bt+C$ 对任意实数 $t$ 恒大于 $0$，只需最小值 $k>0$。"
        }
      ],
      "keys": [
        {
          "q": "纵坐标是横坐标的 $2$ 倍",
          "m": "“倍点”满足 $y=2x$，把 $y=2x$ 代入二次函数解析式就能得到关于 $x$ 的方程。",
          "at": [
            [
              1,
              "令 $y=2x$"
            ]
          ]
        },
        {
          "q": "二次函数 $y=ax^2+(2t-1)x-3t$",
          "m": "题目明确说是二次函数，所以二次项系数 $a\\ne 0$。",
          "at": [
            [
              1,
              "$\\because$ 该函数是关于 $x$ 的二次函数，$\\therefore a\\ne 0$"
            ]
          ]
        },
        {
          "q": "两个不同的“倍点”",
          "m": "关于 $x$ 的一元二次方程有两个不相等的实数根，所以判别式 $\\Delta>0$。",
          "at": [
            [
              2,
              "$\\because$ 有两个不同的“倍点”，$\\therefore$ 方程有两个不相等的实数根"
            ]
          ]
        },
        {
          "q": "对于任意实数 $t$",
          "m": "整理出关于 $t$ 的二次三项式后，无论 $t$ 取什么数都要大于 $0$，因此它的最小值必须大于 $0$。",
          "at": [
            [
              3,
              "要使 $\\Delta>0$ 对任意实数 $t$ 都成立"
            ]
          ]
        },
        {
          "goal": true,
          "q": "实数 $a$ 的取值范围",
          "m": "解关于 $a$ 的不等式，并核对是否满足 $a\\ne 0$。"
        }
      ],
      "idea": "把“倍点”翻译成联立 $y=2x$ 所得的一元二次方程有两个不等实根，算出关于 $x$ 的判别式 $\\Delta$ 并按 $t$ 降幂整理，再对 $t$ 配方，让 $\\Delta$ 的最小值大于 $0$。",
      "steps": [
        {
          "title": "把“倍点”转化为关于 $x$ 的方程",
          "work": [
            "设“倍点” $P$ 的横坐标为 $x$，则它的纵坐标为 $y=2x$",
            "$\\because$ 该函数是关于 $x$ 的二次函数，$\\therefore a\\ne 0$",
            "令 $y=2x$，代入 $y=ax^2+(2t-1)x-3t$，得 $ax^2+(2t-1)x-3t=2x$",
            "$ax^2+(2t-1-2)x-3t=0$（移项、合并同类项）",
            "$ax^2+(2t-3)x-3t=0$"
          ],
          "why": "新定义题的第一步，就是把新名词“倍点”换成我们熟悉的方程关系 $y=2x$。"
        },
        {
          "title": "写出判别式 $\\Delta$ 并按 $t$ 整理",
          "work": [
            "$\\because$ 有两个不同的“倍点”，$\\therefore$ 方程有两个不相等的实数根",
            "$\\therefore\\Delta=(2t-3)^2-4\\cdot a\\cdot(-3t)>0$（一元二次方程有两个不等实根的条件）",
            "$\\Delta=4t^2-12t+9+12at$（展开完全平方式并计算乘法）",
            "$\\Delta=4t^2+12(a-1)t+9$（把含 $t$ 的两项合并在一起）"
          ],
          "why": "因为条件要求对任意实数 $t$ 都要成立，所以把 $\\Delta$ 整理成关于 $t$ 的二次三项式。"
        },
        {
          "title": "对 $t$ 配方，由最小值大于 $0$ 求 $a$ 的范围",
          "work": [
            "$\\Delta=4\\left[t^2+3(a-1)t\\right]+9$（前两项提出 $4$）",
            "$=4\\left[t+\\dfrac{3(a-1)}{2}\\right]^2-4\\cdot\\dfrac{9(a-1)^2}{4}+9$（配成完全平方式，括号里加 $\\left[\\dfrac{3(a-1)}{2}\\right]^2$ 再减去）",
            "$=4\\left[t+\\dfrac{3(a-1)}{2}\\right]^2+9-9(a-1)^2$",
            "$\\because 4\\left[t+\\dfrac{3(a-1)}{2}\\right]^2\\ge 0$ 对任意实数 $t$ 恒成立，且当 $t=-\\dfrac{3(a-1)}{2}$ 时取等号",
            "$\\therefore$ 当 $t$ 为任意实数时，$\\Delta$ 的最小值是 $9-9(a-1)^2$",
            "要使 $\\Delta>0$ 对任意实数 $t$ 都成立，必须且只需最小值 $9-9(a-1)^2>0$",
            "$9(a-1)^2<9$（移项）",
            "$(a-1)^2<1$（两边都除以 $9$）",
            "$-1<a-1<1$（平方小于 $1$ 的数在 $-1$ 和 $1$ 之间）",
            "$0<a<2$（三边同时加 $1$）",
            "当 $0<a<2$ 时已经满足 $a\\ne 0$，所以 $a$ 的取值范围是 $0<a<2$"
          ],
          "why": "一个开口向上的二次式要永远大于 $0$，关键就看它的最低点（最小值）是不是还在 $0$ 的上面。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "所以 $a$ 的取值范围是 $0<a<2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "范围过小，例如取 $a=1$ 时，$\\Delta=4t^2+9\\ge 9>0$ 对任意实数 $t$ 都成立，$a=1$ 也满足条件。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "解 $(a-1)^2<1$ 时漏掉了 $a-1\\ge 0$ 的部分；例如取 $a=\\dfrac{3}{2}$ 时，$\\Delta=4\\left(t+\\dfrac{3}{4}\\right)^2+\\dfrac{27}{4}>0$，也满足条件。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "范围过小，漏掉了 $0<a\\le 1$ 与 $\\dfrac{3}{2}\\le a<2$ 两段，例如 $a=1$ 时 $\\Delta=4t^2+9>0$ 同样成立。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "由最小值 $9-9(a-1)^2>0$ 解得的完整范围正是 $0<a<2$，且满足 $a\\ne 0$。"
        }
      ],
      "check": "检查边界值：当 $a=0$ 时不是二次函数；当 $a=2$ 时，$\\Delta=4t^2+12t+9=(2t+3)^2$，取 $t=-\\dfrac{3}{2}$ 时 $\\Delta=0$，此时只有一个“倍点”，不合要求；当 $a=1$ 时，$\\Delta=4t^2+9\\ge 9>0$ 恒成立。边界 $0$ 和 $2$ 恰好吻合。",
      "pitfalls": [
        "把关于 $x$ 的判别式求出来后，误把 $t$ 当成常数去解，没有意识到要让 $\\Delta$ 作为关于 $t$ 的式子恒大于 $0$。",
        "计算判别式时把 $-4\\cdot a\\cdot(-3t)$ 的符号算错成 $-12at$，会把 $(a-1)^2<1$ 错算成 $(a+1)^2<1$，得出 $-2<a<0$。"
      ],
      "summary": "函数含参数且对任意 $t$ 都满足两交点问题：先联立列方程求判别式 $\\Delta$，再按 $t$ 配方，让最小值大于 $0$ 即可求出参数范围。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "正方形的性质",
          "content": "正方形的四条边相等，四个角都是 $90^\\circ$；对角线相等、互相垂直平分，且每条对角线平分一组对角（分成两个 $45^\\circ$ 角），对角线长度等于边长的 $\\sqrt{2}$ 倍。"
        },
        {
          "name": "线段垂直平分线的性质",
          "content": "线段垂直平分线上的点到这条线段两个端点的距离相等。正方形的一条对角线垂直平分另一条对角线，因此对角线上任意一点到另两个顶点的距离相等。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例。看到乘积等式如 $BD^2=DE\\cdot DH$ 时，先写成比例式 $\\dfrac{BD}{DH}=\\dfrac{DE}{BD}$，再找对应三角形证明相似。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边相等、对边平行，对角线 $BD=\\sqrt{2}AB$，且 $\\angle ABD=\\angle CBD=45^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              2,
              "$\\because BD=\\sqrt{2}AB$"
            ]
          ]
        },
        {
          "q": "$AC$ 与 $BD$ 交于点 $O$",
          "m": "$AC$ 垂直平分 $BD$，点 $E$ 在 $AC$ 上，所以 $EB=ED$。",
          "at": [
            [
              3,
              "$\\because AC$ 垂直平分 $BD$，点 $E$ 在 $AC$ 上"
            ]
          ]
        },
        {
          "q": "$BH=BD$",
          "m": "一方面给出 $BH=\\sqrt{2}AB$，另一方面得到等腰 $\\triangle DBH$，可算出底角都是 $22.5^\\circ$。",
          "at": [
            [
              1,
              "$\\because BH=BD=\\sqrt{2}a$"
            ],
            [
              3,
              "$\\because BD=BH$"
            ]
          ]
        },
        {
          "q": "分别交 $AC$，$BC$ 于点 $E$，$F$",
          "m": "交点 $F$ 在 $BC$ 上构成平行线相似 $\\triangle FCD\\sim\\triangle FBH$，交点 $E$ 在 $AC$ 上得到 $EB=ED$ 和相似 $\\triangle DBE\\sim\\triangle DHB$。",
          "at": [
            [
              1,
              "$\\therefore\\triangle FCD\\sim\\triangle FBH$"
            ],
            [
              4,
              "$\\therefore\\triangle DBE\\sim\\triangle DHB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确结论的个数",
          "m": "把①②③④逐个推证，数清正确的有几个。"
        }
      ],
      "idea": "设正方形边长为 $a$，则 $BD=BH=\\sqrt{2}a$。结论①用平行线证相似，结论②直接代入边长化简，结论③用等腰三角形和垂直平分线算出两个 $22.5^\\circ$ 角，结论④把 $2AB^2$ 换成 $BD^2$ 后证 $\\triangle DBE\\sim\\triangle DHB$。",
      "steps": [
        {
          "title": "验证结论①：证 $\\triangle FCD\\sim\\triangle FBH$",
          "work": [
            "设正方形 $ABCD$ 的边长 $AB=BC=CD=AD=a$（$a>0$）",
            "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore CD\\parallel AB$（即 $CD\\parallel BH$），$BD=\\sqrt{2}a$",
            "$\\because BH=BD=\\sqrt{2}a$（图中绿色短刻度标出的两条等长线段）",
            "$\\because CD\\parallel BH$，$\\therefore\\angle FCD=\\angle FBH$，$\\angle FDC=\\angle FHB$（两直线平行，内错角相等）",
            "$\\therefore\\triangle FCD\\sim\\triangle FBH$（两角分别相等的两个三角形相似，图中蓝色三角形）",
            "$\\therefore\\dfrac{CF}{BF}=\\dfrac{CD}{BH}=\\dfrac{a}{\\sqrt{2}a}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$（相似三角形的对应边成比例）",
            "结论①正确"
          ],
          "why": "求 $CF$ 与 $BF$ 的比，看到 $CD\\parallel BH$ 就想到“$8$ 字型”相似三角形。"
        },
        {
          "title": "验证结论②：直接算 $\\dfrac{AD}{AH}$",
          "work": [
            "$\\because$ 点 $H$ 在 $AB$ 的延长线上，$\\therefore AH=AB+BH$",
            "$\\because BD=\\sqrt{2}AB$，$BH=BD$，$\\therefore BH=\\sqrt{2}a$，$AH=a+\\sqrt{2}a=(1+\\sqrt{2})a$",
            "$\\therefore\\dfrac{AD}{AH}=\\dfrac{a}{(1+\\sqrt{2})a}=\\dfrac{1}{\\sqrt{2}+1}$",
            "$=\\dfrac{\\sqrt{2}-1}{(\\sqrt{2}+1)(\\sqrt{2}-1)}=\\dfrac{\\sqrt{2}-1}{2-1}=\\sqrt{2}-1$（分母有理化）",
            "结论②正确"
          ],
          "why": "$AD$ 和 $AH$ 都能直接用 $a$ 表示，代入后做一次分母有理化就行。"
        },
        {
          "title": "验证结论③：算角证 $BE$ 平分 $\\angle CBD$",
          "work": [
            "$\\because BD$ 是正方形 $ABCD$ 的对角线，$\\therefore\\angle ABD=\\angle CBD=45^\\circ$",
            "$\\because$ 点 $H$ 在 $AB$ 的延长线上，$\\therefore\\angle DBH=180^\\circ-\\angle ABD=180^\\circ-45^\\circ=135^\\circ$（邻补角互补）",
            "在 $\\triangle DBH$ 中，$\\because BD=BH$",
            "$\\therefore\\angle BDH=\\angle BHD=\\dfrac{180^\\circ-135^\\circ}{2}=22.5^\\circ$（等边对等角，三角形内角和是 $180^\\circ$）",
            "$\\because AC$ 垂直平分 $BD$，点 $E$ 在 $AC$ 上，$\\therefore EB=ED$（线段垂直平分线上的点到线段两端点距离相等）",
            "$\\therefore\\angle EBD=\\angle EDB=22.5^\\circ$（等边对等角，图中红色弧线标出的角）",
            "$\\therefore\\angle EBC=\\angle CBD-\\angle EBD=45^\\circ-22.5^\\circ=22.5^\\circ$",
            "$\\therefore\\angle EBD=\\angle EBC$，即 $BE$ 平分 $\\angle CBD$",
            "结论③正确"
          ],
          "why": "已知 $BH=BD$ 算出 $\\angle BDH=22.5^\\circ$，再利用正方形对称性 $EB=ED$ 把这个角传到 $\\angle EBD$，恰好是 $\\angle CBD=45^\\circ$ 的一半。"
        },
        {
          "title": "验证结论④：证 $\\triangle DBE\\sim\\triangle DHB$",
          "work": [
            "在 $\\triangle DBE$ 与 $\\triangle DHB$ 中（$\\triangle DBE$ 为图中橙色三角形）",
            "$\\angle BDE=\\angle HDB$（公共角）",
            "$\\angle DBE=\\angle DHB=22.5^\\circ$（第 $3$ 步已求得，图中红色弧线）",
            "$\\therefore\\triangle DBE\\sim\\triangle DHB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DB}{DH}=\\dfrac{DE}{DB}$（相似三角形的对应边成比例）",
            "$\\therefore DB^2=DE\\cdot DH$（交叉相乘）",
            "$\\because BD=\\sqrt{2}AB$，$\\therefore BD^2=(\\sqrt{2}AB)^2=2AB^2$",
            "$\\therefore 2AB^2=DE\\cdot DH$",
            "结论④正确；综上，①②③④全部正确，共 $4$ 个"
          ],
          "why": "结论④的 $2AB^2$ 就是对角线 $BD$ 的平方，变成 $BD^2=DE\\cdot DH$ 后，就是共边共角型相似 $\\triangle DBE\\sim\\triangle DHB$ 的乘积式。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "结论④正确；综上，①②③④全部正确，共 $4$ 个"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏判了三个正确结论，实际上①②③④都成立。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏判了两个正确结论，实际上①②③④都成立。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏判了一个正确结论，常见的是没有把④中的 $2AB^2$ 转化成 $BD^2$，误以为④不成立。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "结论①②③④全部正确，共 $4$ 个。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 236.72\"><polygon points=\"185.28,106.88 185.28,51.44 51.44,51.44\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"185.28,106.88 185.28,185.28 374.54,185.28\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"51.44,51.44 185.28,185.28 146.08,90.64\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"51.44,185.28 185.28,185.28 185.28,51.44 51.44,51.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.44\" y1=\"185.28\" x2=\"185.28\" y2=\"51.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185.28\" y1=\"185.28\" x2=\"51.44\" y2=\"51.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185.28\" y1=\"185.28\" x2=\"374.54\" y2=\"185.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.44\" y1=\"51.44\" x2=\"374.54\" y2=\"185.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185.28\" y1=\"185.28\" x2=\"146.08\" y2=\"90.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M71.77,59.86 A22,22 0 0,1 67,67\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M348.54,185.28 A26,26 0 0,1 350.52,175.33\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M169.72,169.72 A22,22 0 0,1 176.86,164.95\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M175.33,161.25 A26,26 0 0,1 185.28,159.28\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"117.65\" y1=\"125.43\" x2=\"125.43\" y2=\"117.65\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"111.29\" y1=\"119.07\" x2=\"119.07\" y2=\"111.29\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"275.41\" y1=\"179.78\" x2=\"275.41\" y2=\"190.78\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"284.41\" y1=\"179.78\" x2=\"284.41\" y2=\"190.78\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"35.44\" y=\"199.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"180.28\" y=\"202.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"191.28\" y=\"47.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"35.44\" y=\"47.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"96.36\" y=\"123.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"143.08\" y=\"79.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"192.28\" y=\"102.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"380.54\" y=\"195.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
          "caption": "由 $BD=BH$ 与对称性得四个 $22.5^\\circ$ 等角及两组相似三角形",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle FCD\\sim\\triangle FBH$（用于结论①）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle DBE$（与 $\\triangle DHB$ 相似，用于结论④）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "四个相等的 $22.5^\\circ$ 角（用于结论③④）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等线段 $BD=BH$"
            }
          ]
        }
      ],
      "pitfalls": [
        "写结论④的相似三角形时顶点顺序写错成 $\\triangle DBE\\sim\\triangle DBH$，导致比例式对不上。对应关系是 $D$ 对 $D$、$B$ 对 $H$、$E$ 对 $B$。"
      ],
      "summary": "正方形中出现 $BH=BD$ 延长模型：抓住两个关键点，即等腰三角形顶角 $135^\\circ$ 给出 $22.5^\\circ$ 角，正方形对称性给出 $EB=ED$，且 $2AB^2$ 可以随时与 $BD^2$ 互换。"
    },
    "11": {
      "answer": "$2$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个三角形如果有两对角分别相等，那么这两个三角形相似。两线段相交形成的“$8$ 字型”图形中，对顶角总是天然相等的一对角。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "写相似时对应顶点放在相同位置，列比例式时对应边写在相同的分子、分母位置上。"
        }
      ],
      "keys": [
        {
          "q": "$AD$ 与 $BC$ 相交于点 $O$",
          "m": "两直线相交在点 $O$ 处形成对顶角 $\\angle AOC=\\angle BOD$。",
          "at": [
            [
              1,
              "$\\angle AOC=\\angle BOD$（对顶角相等）"
            ]
          ]
        },
        {
          "q": "$\\angle A=\\angle B$",
          "m": "结合对顶角相等，就能用两角分别相等证明 $\\triangle OAC\\sim\\triangle OBD$。",
          "at": [
            [
              1,
              "$\\angle A=\\angle B$（已知）"
            ]
          ]
        },
        {
          "q": "$\\frac{OB}{OA}=\\frac{1}{3}$",
          "m": "$OB$ 和 $OA$ 是对应边，给出相似比为 $1:3$。",
          "at": [
            [
              2,
              "代入 $\\dfrac{OB}{OA}=\\dfrac{1}{3}$"
            ]
          ]
        },
        {
          "q": "$AC=6$",
          "m": "$AC$ 与要求的 $BD$ 是对应边，代入比例式就能算出 $BD$。",
          "at": [
            [
              2,
              "$AC=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BD$ 的长",
          "m": "由相似比列方程求 $BD$。"
        }
      ],
      "idea": "先用已知等角和对顶角证明 $\\triangle OAC\\sim\\triangle OBD$，再按对应顶点顺序写出边比求 $BD$。",
      "steps": [
        {
          "title": "证明 $\\triangle OAC\\sim\\triangle OBD$",
          "work": [
            "在 $\\triangle OAC$ 与 $\\triangle OBD$ 中",
            "$\\angle A=\\angle B$（已知）",
            "$\\angle AOC=\\angle BOD$（对顶角相等）",
            "$\\therefore\\triangle OAC\\sim\\triangle OBD$（两角分别相等的两个三角形相似）"
          ],
          "why": "题目给了 $\\angle A=\\angle B$，图形里还有一对对顶角，两对角齐了就能证相似。"
        },
        {
          "title": "由对应边成比例求 $BD$",
          "work": [
            "$\\because\\triangle OAC\\sim\\triangle OBD$",
            "$\\therefore\\dfrac{BD}{AC}=\\dfrac{OB}{OA}$（相似三角形的对应边成比例）",
            "$\\dfrac{BD}{6}=\\dfrac{1}{3}$（代入 $\\dfrac{OB}{OA}=\\dfrac{1}{3}$，$AC=6$）",
            "$3BD=6$（交叉相乘）",
            "$BD=2$（两边都除以 $3$）"
          ],
          "why": "顶点 $O$ 对 $O$、$A$ 对 $B$、$C$ 对 $D$，所以 $BD$ 对 $AC$，$OB$ 对 $OA$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$BD=2$（两边都除以 $3$）"
      ],
      "pitfalls": [
        "把比例式分子、分母写反，列成 $\\dfrac{BD}{AC}=\\dfrac{OA}{OB}=3$，会错填 $18$。分子要同属 $\\triangle OBD$，分母要同属 $\\triangle OAC$。"
      ],
      "summary": "“$8$ 字型”找相似：先用对顶角加一对等角证相似，再严格按顶点顺序对齐分子、分母列比例式。"
    },
    "12": {
      "answer": "$x_1=-1$，$x_2=4$（若不等号为 $<$，解集为 $-1<x<4$；若不等号为 $>$，解集为 $x<-1$ 或 $x>4$）",
      "knowledge": [
        {
          "name": "函数图象交点与方程、不等式的关系",
          "content": "抛物线 $y=ax^2+c$ 与直线 $y=mx+n$ 交点的横坐标，就是方程 $ax^2+c=mx+n$ 的根。在同一个横坐标 $x$ 处，哪个图象在上方，哪个函数值就更大：抛物线在直线下方对应 $ax^2+c<mx+n$，抛物线在直线上方对应 $ax^2+c>mx+n$。"
        }
      ],
      "keys": [
        {
          "q": "交于两点 $A(-1,p)$，$B(4,q)$",
          "m": "两个交点的横坐标 $-1$ 和 $4$ 既是方程的解，也是划分不等式解集的分界点。",
          "at": [
            [
              1,
              "两个交点 $A(-1,p)$ 与 $B(4,q)$ 的横坐标分别是 $-1$ 和 $4$"
            ]
          ]
        },
        {
          "q": "抛物线开口向上",
          "src": "题图",
          "m": "开口向上决定了在两个交点之间抛物线在直线下方，在两个交点外侧抛物线在直线上方。",
          "at": [
            [
              2,
              "由抛物线开口向上可知"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不等式 $ax^2+c=mx+n$ 的解",
          "m": "原题出现“不等式”与“$=$”并存，既给出方程的解，也分别写出小于号和大于号对应的解集。"
        }
      ],
      "idea": "先由两交点的横坐标写出方程 $ax^2+c=mx+n$ 的两个根，再过点 $A$、$B$ 作 $x$ 轴的垂线（图中红色虚线），分区域看抛物线与直线的上下位置写出不等式解集。",
      "steps": [
        {
          "title": "按等号写出方程的解",
          "work": [
            "$\\because$ 抛物线 $y=ax^2+c$ 与直线 $y=mx+n$ 交于 $A(-1,p)$、$B(4,q)$",
            "两个交点 $A(-1,p)$ 与 $B(4,q)$ 的横坐标分别是 $-1$ 和 $4$",
            "$\\therefore$ 方程 $ax^2+c=mx+n$ 的解是 $x_1=-1$，$x_2=4$（两函数图象交点的横坐标就是联立方程的解）"
          ],
          "why": "交点处两个函数的纵坐标相等，所以交点横坐标就是等式成立时的 $x$ 值。"
        },
        {
          "title": "补充两种不等号对应的解集",
          "work": [
            "过点 $A$、$B$ 分别作 $x$ 轴的垂线（图中红色虚线），以 $x=-1$ 和 $x=4$ 为界把 $x$ 轴分成三段",
            "由抛物线开口向上可知：当 $-1<x<4$ 时，抛物线（图中蓝色部分）在直线下方，此时 $ax^2+c<mx+n$",
            "当 $x<-1$ 或 $x>4$ 时，抛物线（图中绿色部分）在直线上方，此时 $ax^2+c>mx+n$",
            "$\\therefore$ 若原式为 $ax^2+c<mx+n$，解集为 $-1<x<4$；若原式为 $ax^2+c>mx+n$，解集为 $x<-1$ 或 $x>4$"
          ],
          "why": "题干写了“不等式”，式子却印成等号，把两种不等号对应的解集都写清，无论原意是哪一种都能直接看懂。"
        }
      ],
      "crux": 2,
      "end": [
        1,
        "$\\therefore$ 方程 $ax^2+c=mx+n$ 的解是 $x_1=-1$，$x_2=4$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 320.56\"><line x1=\"24\" y1=\"177.32\" x2=\"386\" y2=\"177.32\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"151.76\" y1=\"296.56\" x2=\"151.76\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,177.32 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M151.76,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"28.26,172.95 28.76,173.68 29.27,174.41 29.78,175.14 30.28,175.86 30.79,176.58 31.29,177.3 31.8,178.01 32.3,178.72 32.81,179.43 33.32,180.14 33.82,180.84 34.33,181.54 34.83,182.23 35.34,182.92 35.84,183.61 36.35,184.3 36.86,184.98 37.36,185.67 37.87,186.34 38.37,187.02 38.88,187.69 39.39,188.36 39.89,189.02 40.4,189.69 40.9,190.35 41.41,191 41.91,191.66 42.42,192.31 42.93,192.96 43.43,193.6 43.94,194.24 44.44,194.88 44.95,195.52 45.45,196.15 45.96,196.78 46.47,197.41 46.97,198.03 47.48,198.65 47.98,199.27 48.49,199.88 48.99,200.49 49.5,201.1 50.01,201.71 50.51,202.31 51.02,202.91 51.52,203.51 52.03,204.1 52.53,204.69 53.04,205.28 53.55,205.86 54.05,206.45 54.56,207.03 55.06,207.6 55.57,208.17 56.07,208.74 56.58,209.31 57.09,209.87 57.59,210.43 58.1,210.99 58.6,211.55 59.11,212.1 59.61,212.65 60.12,213.19 60.63,213.73 61.13,214.27 61.64,214.81 62.14,215.34 62.65,215.88 63.15,216.4 63.66,216.93 64.17,217.45 64.67,217.97 65.18,218.48 65.68,219 66.19,219.51 66.69,220.01 67.2,220.52 67.71,221.02 68.21,221.51 68.72,222.01 69.22,222.5 69.73,222.99 70.23,223.47 70.74,223.96 71.25,224.44 71.75,224.91 72.26,225.39 72.76,225.86 73.27,226.32 73.78,226.79 74.28,227.25 74.79,227.71 75.29,228.17 75.8,228.62 76.3,229.07 76.81,229.51 77.32,229.96 77.82,230.4 78.33,230.84 78.83,231.27 79.34,231.7 79.84,232.13 80.35,232.56 80.86,232.98 81.36,233.4 81.87,233.81 82.37,234.23 82.88,234.64 83.38,235.05 83.89,235.45 84.4,235.85 84.9,236.25 85.41,236.65 85.91,237.04 86.42,237.43 86.92,237.81 87.43,238.2 87.94,238.58 88.44,238.96 88.95,239.33 89.45,239.7 89.96,240.07 90.46,240.44 90.97,240.8 91.48,241.16 91.98,241.51 92.49,241.87 92.99,242.22 93.5,242.57 94,242.91 94.51,243.25 95.02,243.59 95.52,243.93 96.03,244.26 96.53,244.59 97.04,244.91 97.54,245.24 98.05,245.56 98.56,245.87 99.06,246.19 99.57,246.5 100.07,246.81 100.58,247.11 101.08,247.42 101.59,247.72 102.1,248.01 102.6,248.31 103.11,248.6 103.61,248.88 104.12,249.17 104.62,249.45 105.13,249.73 105.64,250 106.14,250.28 106.65,250.55 107.15,250.81 107.66,251.07 108.16,251.34 108.67,251.59 109.18,251.85\" stroke=\"#16a34a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"322.12,92.14 322.3,91.78 322.48,91.42 322.66,91.05 322.84,90.69 323.02,90.33 323.2,89.96 323.38,89.6 323.57,89.23 323.75,88.87 323.93,88.5 324.11,88.14 324.29,87.77 324.47,87.4 324.65,87.04 324.83,86.67 325.01,86.3 325.19,85.93 325.38,85.56 325.56,85.19 325.74,84.82 325.92,84.45 326.1,84.08 326.28,83.71 326.46,83.34 326.64,82.97 326.82,82.6 327,82.23 327.19,81.85 327.37,81.48 327.55,81.11 327.73,80.73 327.91,80.36 328.09,79.99 328.27,79.61 328.45,79.24 328.63,78.86 328.81,78.48 329,78.11 329.18,77.73 329.36,77.35 329.54,76.98 329.72,76.6 329.9,76.22 330.08,75.84 330.26,75.46 330.44,75.08 330.62,74.7 330.81,74.32 330.99,73.94 331.17,73.56 331.35,73.18 331.53,72.8 331.71,72.41 331.89,72.03 332.07,71.65 332.25,71.27 332.43,70.88 332.62,70.5 332.8,70.11 332.98,69.73 333.16,69.34 333.34,68.96 333.52,68.57 333.7,68.19 333.88,67.8 334.06,67.41 334.24,67.02 334.43,66.64 334.61,66.25 334.79,65.86 334.97,65.47 335.15,65.08 335.33,64.69 335.51,64.3 335.69,63.91 335.87,63.52 336.05,63.13 336.24,62.74 336.42,62.34 336.6,61.95 336.78,61.56 336.96,61.16 337.14,60.77 337.32,60.38 337.5,59.98 337.68,59.59 337.86,59.19 338.05,58.8 338.23,58.4 338.41,58 338.59,57.61 338.77,57.21 338.95,56.81 339.13,56.41 339.31,56.02 339.49,55.62 339.67,55.22 339.86,54.82 340.04,54.42 340.22,54.02 340.4,53.62 340.58,53.22 340.76,52.81 340.94,52.41 341.12,52.01 341.3,51.61 341.48,51.21 341.67,50.8 341.85,50.4 342.03,49.99 342.21,49.59 342.39,49.18 342.57,48.78 342.75,48.37 342.93,47.97 343.11,47.56 343.29,47.15 343.48,46.75 343.66,46.34 343.84,45.93 344.02,45.52 344.2,45.11 344.38,44.71 344.56,44.3 344.74,43.89 344.92,43.48 345.1,43.07 345.29,42.65 345.47,42.24 345.65,41.83 345.83,41.42 346.01,41.01 346.19,40.59 346.37,40.18 346.55,39.77 346.73,39.35 346.91,38.94 347.1,38.52 347.28,38.11 347.46,37.69 347.64,37.28 347.82,36.86 348,36.44 348.18,36.03 348.36,35.61 348.54,35.19 348.72,34.77 348.91,34.35 349.09,33.93 349.27,33.51 349.45,33.09 349.63,32.67 349.81,32.25 349.99,31.83 350.17,31.41 350.35,30.99 350.53,30.57 350.72,30.14 350.9,29.72 351.08,29.3\" stroke=\"#16a34a\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"109.18,251.85 110.51,252.5 111.84,253.14 113.17,253.75 114.5,254.34 115.83,254.91 117.16,255.47 118.49,256 119.82,256.51 121.15,256.99 122.49,257.46 123.82,257.91 125.15,258.34 126.48,258.74 127.81,259.13 129.14,259.49 130.47,259.83 131.8,260.15 133.13,260.46 134.46,260.74 135.79,261 137.13,261.24 138.46,261.45 139.79,261.65 141.12,261.83 142.45,261.98 143.78,262.12 145.11,262.23 146.44,262.33 147.77,262.4 149.1,262.45 150.43,262.48 151.76,262.49 153.1,262.48 154.43,262.45 155.76,262.4 157.09,262.33 158.42,262.23 159.75,262.12 161.08,261.98 162.41,261.83 163.74,261.65 165.07,261.45 166.4,261.24 167.74,261 169.07,260.74 170.4,260.46 171.73,260.15 173.06,259.83 174.39,259.49 175.72,259.13 177.05,258.74 178.38,258.34 179.71,257.91 181.04,257.46 182.38,256.99 183.71,256.51 185.04,256 186.37,255.47 187.7,254.91 189.03,254.34 190.36,253.75 191.69,253.14 193.02,252.5 194.35,251.85 195.68,251.17 197.01,250.47 198.35,249.76 199.68,249.02 201.01,248.26 202.34,247.48 203.67,246.68 205,245.86 206.33,245.02 207.66,244.15 208.99,243.27 210.32,242.36 211.65,241.44 212.99,240.49 214.32,239.53 215.65,238.54 216.98,237.53 218.31,236.5 219.64,235.45 220.97,234.38 222.3,233.29 223.63,232.17 224.96,231.04 226.29,229.89 227.63,228.71 228.96,227.52 230.29,226.3 231.62,225.06 232.95,223.8 234.28,222.53 235.61,221.23 236.94,219.91 238.27,218.56 239.6,217.2 240.93,215.82 242.26,214.42 243.6,212.99 244.93,211.55 246.26,210.08 247.59,208.59 248.92,207.09 250.25,205.56 251.58,204.01 252.91,202.44 254.24,200.85 255.57,199.24 256.9,197.6 258.24,195.95 259.57,194.28 260.9,192.58 262.23,190.87 263.56,189.13 264.89,187.37 266.22,185.59 267.55,183.8 268.88,181.98 270.21,180.14 271.54,178.27 272.88,176.39 274.21,174.49 275.54,172.57 276.87,170.62 278.2,168.66 279.53,166.67 280.86,164.66 282.19,162.64 283.52,160.59 284.85,158.52 286.18,156.43 287.51,154.32 288.85,152.19 290.18,150.03 291.51,147.86 292.84,145.67 294.17,143.45 295.5,141.22 296.83,138.96 298.16,136.68 299.49,134.39 300.82,132.07 302.15,129.73 303.49,127.37 304.82,124.99 306.15,122.59 307.48,120.16 308.81,117.72 310.14,115.25 311.47,112.77 312.8,110.26 314.13,107.74 315.46,105.19 316.79,102.62 318.13,100.03 319.46,97.42 320.79,94.79 322.12,92.14\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"53.81,293.37 55.81,291.87 57.8,290.38 59.8,288.88 61.8,287.38 63.79,285.88 65.79,284.39 67.79,282.89 69.78,281.39 71.78,279.9 73.78,278.4 75.77,276.9 77.77,275.4 79.76,273.91 81.76,272.41 83.76,270.91 85.75,269.41 87.75,267.92 89.75,266.42 91.74,264.92 93.74,263.43 95.73,261.93 97.73,260.43 99.73,258.93 101.72,257.44 103.72,255.94 105.72,254.44 107.71,252.95 109.71,251.45 111.71,249.95 113.7,248.45 115.7,246.96 117.69,245.46 119.69,243.96 121.69,242.46 123.68,240.97 125.68,239.47 127.68,237.97 129.67,236.48 131.67,234.98 133.66,233.48 135.66,231.98 137.66,230.49 139.65,228.99 141.65,227.49 143.65,225.99 145.64,224.5 147.64,223 149.64,221.5 151.63,220.01 153.63,218.51 155.62,217.01 157.62,215.51 159.62,214.02 161.61,212.52 163.61,211.02 165.61,209.53 167.6,208.03 169.6,206.53 171.59,205.03 173.59,203.54 175.59,202.04 177.58,200.54 179.58,199.04 181.58,197.55 183.57,196.05 185.57,194.55 187.57,193.06 189.56,191.56 191.56,190.06 193.55,188.56 195.55,187.07 197.55,185.57 199.54,184.07 201.54,182.57 203.54,181.08 205.53,179.58 207.53,178.08 209.53,176.59 211.52,175.09 213.52,173.59 215.51,172.09 217.51,170.6 219.51,169.1 221.5,167.6 223.5,166.1 225.5,164.61 227.49,163.11 229.49,161.61 231.48,160.12 233.48,158.62 235.48,157.12 237.47,155.62 239.47,154.13 241.47,152.63 243.46,151.13 245.46,149.64 247.46,148.14 249.45,146.64 251.45,145.14 253.44,143.65 255.44,142.15 257.44,140.65 259.43,139.15 261.43,137.66 263.43,136.16 265.42,134.66 267.42,133.17 269.41,131.67 271.41,130.17 273.41,128.67 275.4,127.18 277.4,125.68 279.4,124.18 281.39,122.68 283.39,121.19 285.39,119.69 287.38,118.19 289.38,116.7 291.37,115.2 293.37,113.7 295.37,112.2 297.36,110.71 299.36,109.21 301.36,107.71 303.35,106.22 305.35,104.72 307.34,103.22 309.34,101.72 311.34,100.23 313.33,98.73 315.33,97.23 317.33,95.73 319.32,94.24 321.32,92.74 323.32,91.24 325.31,89.75 327.31,88.25 329.3,86.75 331.3,85.25 333.3,83.76 335.29,82.26 337.29,80.76 339.29,79.26 341.28,77.77 343.28,76.27 345.27,74.77 347.27,73.28 349.27,71.78 351.26,70.28 353.26,68.78 355.26,67.29 357.25,65.79 359.25,64.29 361.25,62.8 363.24,61.3 365.24,59.8 367.23,58.3 369.23,56.81 371.23,55.31 373.22,53.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.18\" y1=\"177.32\" x2=\"109.18\" y2=\"251.85\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"322.12\" y1=\"177.32\" x2=\"322.12\" y2=\"92.14\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.18\" y1=\"174.32\" x2=\"109.18\" y2=\"180.32\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"322.12\" y1=\"174.32\" x2=\"322.12\" y2=\"180.32\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"382\" y=\"195.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"159.76\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"137.76\" y=\"193.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"109.18\" cy=\"251.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"105.18\" y=\"271.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"322.12\" cy=\"92.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.12\" y=\"104.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"93.18\" y=\"171.32\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><text x=\"318.12\" y=\"193.32\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text></svg>",
          "caption": "过交点 $A$、$B$ 作 $x$ 轴的垂线，把平面分成三段，对照图象上下位置确定解集",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "交点 $A$、$B$ 的横坐标位置 $x=-1$ 与 $x=4$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "抛物线在直线下方（$ax^2+c<mx+n$，即 $-1<x<4$）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "抛物线在直线上方（$ax^2+c>mx+n$，即 $x<-1$ 或 $x>4$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "写解集时把交点的纵坐标 $p$、$q$ 写进范围里。解关于 $x$ 的不等式，只看交点的横坐标 $-1$ 和 $4$。"
      ],
      "summary": "看图解两函数不等式：先找交点横坐标分区域，再看哪段里谁的图象在上方，上方对应更大、下方对应更小。",
      "stemIssue": "题干写“不等式”，但后面的式子印成等号 $ax^2+c=mx+n$，疑为原卷印刷时将不等号“$<$”或“$>$”误印为“$=$”。按字面等式解为 $x_1=-1$，$x_2=4$；若为“$<$”解集是 $-1<x<4$，若为“$>$”解集是 $x<-1$ 或 $x>4$。"
    },
    "13": {
      "answer": "$1$",
      "knowledge": [
        {
          "name": "抛物线的对称性",
          "content": "抛物线上纵坐标相等的两个不同点，一定关于对称轴对称，对称轴是直线 $x=\\dfrac{x_1+x_2}{2}$。反过来，关于对称轴对称的两个横坐标，对应的纵坐标相等。"
        }
      ],
      "keys": [
        {
          "q": "二次函数 $y=ax^2+bx+c$",
          "m": "图象是抛物线，具有轴对称性。",
          "at": [
            [
              1,
              "抛物线 $y=ax^2+bx+c$"
            ]
          ]
        },
        {
          "q": "$x=1$ 与 $x=3$ 对应的 $y$ 值都是 $-2$",
          "src": "题中表格",
          "m": "两个点的纵坐标相等，用它们的横坐标求平均数就能算出对称轴。",
          "at": [
            [
              1,
              "经过点 $(1,-2)$ 和 $(3,-2)$"
            ]
          ]
        },
        {
          "q": "$x=0$ 对应的 $y$ 值是 $1$",
          "src": "题中表格",
          "m": "$x=0$ 与要求的 $x=4$ 正好关于对称轴对称，可直接读出 $y$ 值。",
          "at": [
            [
              2,
              "表里当 $x=0$ 时，$y=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "当 $x=4$ 时",
          "m": "找出 $x=4$ 关于对称轴的对称点，读出对应的 $y$ 值。"
        }
      ],
      "idea": "先从表中找到纵坐标相同的两点 $(1,-2)$ 和 $(3,-2)$ 确定对称轴 $x=2$，再利用 $x=4$ 与 $x=0$ 关于直线 $x=2$ 对称直接得出 $y$ 值。",
      "steps": [
        {
          "title": "由表中对称点确定对称轴",
          "work": [
            "由表可知，抛物线 $y=ax^2+bx+c$ 经过点 $(1,-2)$ 和 $(3,-2)$",
            "$\\because$ 点 $(1,-2)$ 与点 $(3,-2)$ 的纵坐标都是 $-2$",
            "$\\therefore$ 抛物线的对称轴是直线 $x=\\dfrac{1+3}{2}=2$（纵坐标相等的两点关于对称轴对称）"
          ],
          "why": "不用费力求解析式，只要在表里找到两个相同的 $y$ 值，就能立刻算出对称轴。"
        },
        {
          "title": "由对称性求当 $x=4$ 时的 $y$ 值",
          "work": [
            "$\\because\\dfrac{0+4}{2}=2$",
            "$\\therefore$ 横坐标 $x=4$ 与 $x=0$ 关于直线 $x=2$ 对称",
            "表里当 $x=0$ 时，$y=1$",
            "$\\therefore$ 当 $x=4$ 时，$y=1$（抛物线上关于对称轴对称的两点，纵坐标相等）"
          ],
          "why": "$x=4$ 和 $x=0$ 对应的两点到对称轴直线 $x=2$ 的距离都是 $2$，所以这两点的纵坐标一定相等。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 当 $x=4$ 时，$y=1$"
      ],
      "check": "由顶点 $(2,-3)$ 和点 $(0,1)$ 可求得解析式 $y=(x-2)^2-3$，把 $x=4$ 代入得 $(4-2)^2-3=4-3=1$，结果一致。",
      "pitfalls": [
        "没看表里的对称关系，直接把 $x=3$ 对应的 $-2$ 当成规律继续加 $1$，会错填 $-1$。二次函数的 $y$ 值不是均匀增加的，要用对称性或解析式算。"
      ],
      "summary": "由二次函数数值表求未知点的 $y$ 值：先找两个相同的 $y$ 值定出对称轴，再找所求 $x$ 的对称横坐标直接抄对应 $y$ 值。"
    },
    "14": {
      "answer": "$10$",
      "knowledge": [
        {
          "name": "平行于三角形一边的直线截得相似三角形",
          "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。"
        },
        {
          "name": "相似三角形的面积比等于相似比的平方",
          "content": "如果两个三角形相似，对应边的比是 $m:n$，那么它们面积的比是 $m^2:n^2$。求分割出的四边形面积时，常用大三角形面积减去小三角形面积。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel AB$",
          "m": "平行线截出 $\\triangle CDE\\sim\\triangle CAB$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel AB$"
            ]
          ]
        },
        {
          "q": "$CD:AD=2:1$",
          "m": "注意 $AD$ 只是 $AC$ 上被点 $D$ 分出的另一段，不是整条边 $CA$；要把 $CD:AD=2:1$ 换成 $CD:CA=2:3$。",
          "at": [
            [
              1,
              "$\\because CD:AD=2:1$"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 的面积是 $18$",
          "m": "先按面积比算出 $\\triangle CDE$ 的面积，再用 $18$ 减去 $S_{\\triangle CDE}$ 得到四边形 $ABED$ 的面积。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle CAB}=18$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "四边形 $ABED$ 的面积",
          "m": "用 $S_{\\triangle ABC}-S_{\\triangle CDE}$ 求解。"
        }
      ],
      "idea": "先由 $DE\\parallel AB$ 得到 $\\triangle CDE\\sim\\triangle CAB$，再把 $CD:AD=2:1$ 转化为相似比 $CD:CA=2:3$，算出 $\\triangle CDE$ 的面积后从 $18$ 里减去。",
      "steps": [
        {
          "title": "证相似并求出相似比",
          "work": [
            "$\\because DE\\parallel AB$",
            "$\\therefore\\angle CDE=\\angle CAB$，$\\angle CED=\\angle CBA$（两直线平行，同位角相等）",
            "$\\therefore\\triangle CDE\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
            "$\\because CD:AD=2:1$，且点 $D$ 在线段 $AC$ 上，$CA=CD+AD$",
            "$\\therefore\\dfrac{CD}{CA}=\\dfrac{2}{2+1}=\\dfrac{2}{3}$"
          ],
          "why": "相似比是小三角形的边 $CD$ 与大三角形的对应边 $CA$ 之比，不能直接用 $CD:AD$。"
        },
        {
          "title": "由面积比求四边形 $ABED$ 的面积",
          "work": [
            "$\\because\\triangle CDE\\sim\\triangle CAB$",
            "$\\therefore\\dfrac{S_{\\triangle CDE}}{S_{\\triangle CAB}}=\\left(\\dfrac{CD}{CA}\\right)^2=\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{4}{9}$（相似三角形面积的比等于相似比的平方）",
            "$\\because S_{\\triangle CAB}=18$",
            "$\\therefore S_{\\triangle CDE}=18\\times\\dfrac{4}{9}=8$",
            "$\\therefore S_{\\text{四边形}ABED}=S_{\\triangle CAB}-S_{\\triangle CDE}=18-8=10$"
          ],
          "why": "四边形 $ABED$ 不规则，用整个 $\\triangle ABC$ 的面积减去小三角形 $\\triangle CDE$ 的面积最简便。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore S_{\\text{四边形}ABED}=S_{\\triangle CAB}-S_{\\triangle CDE}=18-8=10$"
      ],
      "pitfalls": [
        "把 $CD:AD=2:1$ 直接当成相似比去平方，或者忘记平方直接用 $18\\times\\dfrac{2}{3}=12$。",
        "算出 $S_{\\triangle CDE}=8$ 后直接当成最终答案填了 $8$，漏掉用 $18-8$ 求四边形 $ABED$ 的面积。"
      ],
      "summary": "平行线截三角形求面积：先将分段比换成“部分比整体”得相似比，平方得到面积比，再用减法求截得的四边形面积。"
    },
    "15": {
      "answer": "$\\dfrac{15}{8}$（即 $1.875$）",
      "knowledge": [
        {
          "name": "菱形的性质",
          "content": "菱形的四条边都相等，两组对边分别平行。菱形与折叠结合时，对边平行常产生相等的内错角，进而构成等腰三角形或相似三角形。"
        },
        {
          "name": "翻折（轴对称）的性质",
          "content": "翻折前后的两个图形全等，对应边相等，对应角相等。本题中将 $\\triangle ABE$ 沿 $BE$ 翻折得 $\\triangle A'BE$，就有 $A'B=AB$、$\\angle A'BE=\\angle ABE$。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "平行于三角形一边的直线与其他两边的延长线相交，所构成的三角形与原三角形相似，对应边成比例。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "四条边都等于 $5$，并且 $AB\\parallel CD$，延长折痕 $BE$ 与 $CD$ 的延长线相交就能得到相等的内错角和相似三角形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ],
            [
              3,
              "$\\because DG\\parallel AB$"
            ]
          ]
        },
        {
          "q": "$AB=5$",
          "m": "$AB=AD=CD=5$，翻折后 $A'B=AB=5$。",
          "at": [
            [
              1,
              "$\\therefore AB=AD=CD=5$"
            ],
            [
              3,
              "$\\because AE=AD-DE=5-DE$"
            ]
          ]
        },
        {
          "q": "将 $\\triangle ABE$ 沿 $BE$ 翻折使点 $A$ 的对应点 $A'$ 落在 $CD$ 上",
          "m": "翻折得到 $A'B=AB=5$ 和 $\\angle A'BE=\\angle ABE$，角平分线配平行线必出等腰三角形。",
          "at": [
            [
              2,
              "$\\because\\triangle A'BE$ 由 $\\triangle ABE$ 沿 $BE$ 翻折得到"
            ]
          ]
        },
        {
          "q": "$A'C=3$",
          "m": "算出 $A'D=CD-A'C=5-3=2$，就能由等腰三角形算出延伸段 $DG$ 的长。",
          "at": [
            [
              1,
              "$\\because A'C=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DE=$",
          "m": "把 $DE$ 放进 $\\triangle GDE\\sim\\triangle BAE$ 中列比例式求出来。"
        }
      ],
      "idea": "看到平行线 $AB\\parallel CD$ 和翻折得到的角平分线 $BE$，就延长 $BE$ 交 $CD$ 的延长线于点 $G$，先证出等腰 $\\triangle GA'B$ 算出 $DG=3$，再用 $\\triangle GDE\\sim\\triangle BAE$ 求出 $DE$。",
      "steps": [
        {
          "title": "由菱形边长求 $A'D$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形，$AB=5$",
            "$\\therefore AB=AD=CD=5$，$AB\\parallel CD$（菱形的四条边相等，对边平行）",
            "$\\because A'C=3$，点 $A'$ 在边 $CD$ 上",
            "$\\therefore A'D=CD-A'C=5-3=2$"
          ],
          "why": "先把菱形边上已知的线段 $A'D=2$ 算出来备用。"
        },
        {
          "title": "作辅助线构造等腰 $\\triangle GA'B$，求出 $DG$",
          "work": [
            "延长 $BE$ 与 $CD$ 的延长线相交于点 $G$（图中红色虚线）",
            "$\\because\\triangle A'BE$ 由 $\\triangle ABE$ 沿 $BE$ 翻折得到",
            "$\\therefore A'B=AB=5$，$\\angle A'BE=\\angle ABE$（翻折前后对应边相等、对应角相等）",
            "$\\because AB\\parallel CG$（$G$ 在 $CD$ 的延长线上）",
            "$\\therefore\\angle ABE=\\angle G$（两直线平行，内错角相等）",
            "$\\therefore\\angle A'BG=\\angle A'BE=\\angle G$（点 $E$ 在线段 $BG$ 上，等量代换，图中绿色弧线标出的相等角）",
            "$\\therefore A'G=A'B=5$（等角对等边）",
            "$\\because$ 点 $D$ 在线段 $A'G$ 上",
            "$\\therefore DG=A'G-A'D=5-2=3$"
          ],
          "why": "翻折给出 $\\angle A'BE=\\angle ABE$（相当于角平分线），菱形给出 $AB\\parallel CD$，“角平分线加平行线”延长交出等腰三角形，一下子就求出 $DG$。"
        },
        {
          "title": "证 $\\triangle GDE\\sim\\triangle BAE$，求 $DE$",
          "work": [
            "$\\because DG\\parallel AB$",
            "$\\therefore\\angle G=\\angle ABE$，$\\angle GDE=\\angle BAE$（两直线平行，内错角相等）",
            "$\\therefore\\triangle GDE\\sim\\triangle BAE$（两角分别相等的两个三角形相似，图中橙色与蓝色三角形）",
            "$\\therefore\\dfrac{DE}{AE}=\\dfrac{DG}{BA}$（相似三角形的对应边成比例）",
            "$\\because AE=AD-DE=5-DE$，$DG=3$，$BA=5$",
            "$\\therefore\\dfrac{DE}{5-DE}=\\dfrac{3}{5}$",
            "$5DE=3(5-DE)$（交叉相乘）",
            "$5DE=15-3DE$（去括号）",
            "$8DE=15$（移项、合并同类项）",
            "$DE=\\dfrac{15}{8}$（两边都除以 $8$）"
          ],
          "why": "要求的 $DE$ 和 $AE$ 正好组成 $AD=5$，由 $DG\\parallel AB$ 构成的“$8$ 字型”相似直接给出 $DE$ 与 $AE$ 的比。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$DE=\\dfrac{15}{8}$（两边都除以 $8$）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 301.48\"><polygon points=\"46.52,55.93 169.13,55.93 146.14,129.03\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"312.17,250.87 107.83,250.87 146.14,129.03\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"107.83,250.87 312.17,250.87 373.48,55.93 169.13,55.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.17\" y1=\"250.87\" x2=\"146.14\" y2=\"129.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.17\" y1=\"250.87\" x2=\"250.87\" y2=\"55.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"146.14\" y1=\"129.03\" x2=\"250.87\" y2=\"55.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"146.14\" y1=\"129.03\" x2=\"46.52\" y2=\"55.93\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"169.13\" y1=\"55.93\" x2=\"46.52\" y2=\"55.93\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M290.17,250.87 A22,22 0 0,1 294.44,237.85\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M291.21,235.49 A26,26 0 0,1 304.37,226.07\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M70.52,55.93 A24,24 0 0,1 65.87,70.13\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"91.83\" y=\"262.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"318.17\" y=\"262.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"379.48\" y=\"51.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"165.13\" y=\"45.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"246.87\" y=\"45.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A'</text><text x=\"126.14\" y=\"139.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"46.52\" cy=\"55.93\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"29.52\" y=\"50.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
          "caption": "延长 $BE$ 与 $CD$ 的延长线交于点 $G$，构造等腰 $\\triangle GA'B$ 与 $\\triangle GDE\\sim\\triangle BAE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助延长线 $EG$、$DG$ 及交点 $G$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的角 $\\angle ABE=\\angle A'BE=\\angle G$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle GDE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BAE$，与 $\\triangle GDE$ 相似"
            }
          ]
        }
      ],
      "pitfalls": [
        "没注意 $A'G=5$ 包含 $A'D=2$，错把 $DG$ 当成 $5$ 代入比例式，会错算成 $DE=\\dfrac{5}{2}$。",
        "在 $\\dfrac{DE}{AE}=\\dfrac{3}{5}$ 中把分母 $AE$ 错当成整条边 $AD=5$，会错填 $3$。"
      ],
      "summary": "平行四边形或菱形中遇到翻折产生角平分线：延长折痕与对边延长线相交，必得等腰三角形，再用平行线相似求分段长度。",
      "stemIssue": "原卷配图将边 $AD$ 上的点 $E$ 误印为 $F$，将边 $CD$ 上的点 $A'$ 误印为 $A$，且未画出折痕 $BE$；解答严格按题干文字条件进行，并在图解中补画了正确标注的精确图形。"
    },
    "16": {
      "answer": "（1）$(-6,1)$；（2）$A_2(-4,6)$，$B_2(-6,2)$，顺次连接 $O$、$A_2$、$B_2$ 即得 $\\triangle OA_2B_2$；（3）取网格竖线 $x=3$ 与线段 $O_1A_1$ 的交点即为所求点 $P\\left(3,\\dfrac{7}{2}\\right)$",
      "knowledge": [
        {
          "name": "位似中心的找法",
          "content": "两个图形位似时，每一组对应顶点的连线都经过同一点，这个交点就是位似中心。在网格图中，只要连接两组对应顶点并延长相交，就能读出位似中心的坐标。"
        },
        {
          "name": "以原点为位似中心的坐标规律",
          "content": "以原点 $O(0,0)$ 为位似中心、与原图形相似比为 $k:1$ 且在位似中心同侧时，图形上任意一点 $(x,y)$ 的对应点坐标为 $(kx,ky)$。"
        },
        {
          "name": "平行线分线段成比例定理",
          "content": "网格中的竖直线互相平行且间距相等，可以用相邻竖直线按比例分割一条斜线段。"
        }
      ],
      "keys": [
        {
          "q": "$O(0,0)$，$A(-2,3)$，$B(-3,1)$",
          "m": "已知 $\\triangle OAB$ 的三个顶点坐标，第（2）问把 $A$、$B$ 的坐标乘 $2$ 就能画出 $\\triangle OA_2B_2$。",
          "at": [
            [
              1,
              "已知 $O(0,0)$，$A(-2,3)$，$B(-3,1)$"
            ],
            [
              2,
              "由 $A(-2,3)$ 得 $A_2(-2\\times 2,\\ 3\\times 2)$，即 $A_2(-4,6)$"
            ]
          ]
        },
        {
          "q": "点 $O_1$、$A_1$、$B_1$ 都在格点上",
          "m": "可以直接从网格里准确读出 $O_1(6,-1)$、$A_1(2,5)$、$B_1(0,1)$。",
          "at": [
            [
              1,
              "从网格中读出 $O_1(6,-1)$，$A_1(2,5)$，$B_1(0,1)$"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，在位似中心的同侧",
          "m": "“同侧”说明坐标乘正数，不是乘负数。",
          "at": [
            [
              2,
              "以原点 $O$ 为位似中心且在同侧"
            ]
          ]
        },
        {
          "q": "相似比为 $2:1$",
          "m": "$\\triangle OA_2B_2$ 是原 $\\triangle OAB$ 放大到 $2$ 倍，横、纵坐标都乘 $2$。",
          "at": [
            [
              2,
              "相似比为 $2:1$，横、纵坐标都乘 $2$"
            ]
          ]
        },
        {
          "q": "$A_1P:O_1P=1:3$",
          "m": "把线段 $A_1O_1$ 分成 $1$ 份和 $3$ 份，共 $4$ 份；正好 $A_1$ 到 $O_1$ 水平跨度也是 $4$ 格。",
          "at": [
            [
              3,
              "横坐标从 $2$ 到 $6$ 水平跨度为 $6-2=4$ 格"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $P$ 的坐标",
          "m": "连出对应顶点连线的交点并读坐标。"
        },
        {
          "goal": true,
          "q": "画出与 $\\triangle OAB$ 位似的 $\\triangle OA_2B_2$",
          "m": "先算出 $A_2$、$B_2$ 的坐标，描点顺次连接。"
        },
        {
          "goal": true,
          "q": "在线段 $O_1A_1$ 上找一点 $P$",
          "m": "用竖直网格线截线段 $O_1A_1$，确定格点交线位置。"
        }
      ],
      "idea": "第（1）问读出格点坐标，连 $BB_1$ 与 $OO_1$ 求交点 $P$；第（2）问把 $A$、$B$ 坐标都乘 $2$ 描点连线；第（3）问利用 $A_1$ 到 $O_1$ 水平正好跨 $4$ 格的特点，取竖直网格线 $x=3$ 与 $O_1A_1$ 的交点。",
      "steps": [
        {
          "title": "（1）读格点坐标，找位似中心 $P$",
          "work": [
            "已知 $O(0,0)$，$A(-2,3)$，$B(-3,1)$；从网格中读出 $O_1(6,-1)$，$A_1(2,5)$，$B_1(0,1)$",
            "连接对应点 $BB_1$、$OO_1$、$AA_1$ 并向左延长（图中蓝色虚线）",
            "点 $B(-3,1)$ 与点 $B_1(0,1)$ 纵坐标都是 $1$，所以直线 $BB_1$ 是水平直线 $y=1$",
            "从 $O_1(6,-1)$ 到 $O(0,0)$ 是向左走 $6$ 格、向上走 $1$ 格；继续从 $O(0,0)$ 向左走 $6$ 格、向上走 $1$ 格，正好到达格点 $(-6,1)$",
            "检验 $A(-2,3)$ 与 $A_1(2,5)$：从 $A_1(2,5)$ 到 $A(-2,3)$ 是向左走 $4$ 格、向下走 $2$ 格；再向左走 $4$ 格、向下走 $2$ 格，也恰好到达 $(-6,1)$",
            "$\\therefore$ 位似中心 $P$ 的坐标为 $(-6,1)$"
          ],
          "why": "位似中心是所有对应顶点连线的公共交点，在网格上按水平和竖直的格数规律延长，就能精准找到格点交点。"
        },
        {
          "title": "（2）算坐标并画出 $\\triangle OA_2B_2$",
          "work": [
            "以原点 $O$ 为位似中心且在同侧，相似比为 $2:1$，横、纵坐标都乘 $2$",
            "原点 $O(0,0)$ 对应的仍是 $O(0,0)$",
            "由 $A(-2,3)$ 得 $A_2(-2\\times 2,\\ 3\\times 2)$，即 $A_2(-4,6)$",
            "由 $B(-3,1)$ 得 $B_2(-3\\times 2,\\ 1\\times 2)$，即 $B_2(-6,2)$",
            "在网格中描出 $A_2(-4,6)$、$B_2(-6,2)$，顺次连接 $O$、$A_2$、$B_2$，即得 $\\triangle OA_2B_2$（图中红色三角形）"
          ],
          "why": "题目强调“在位似中心的同侧”，所以只需把原坐标乘正的相似比 $2$。"
        },
        {
          "title": "（3）用网格竖线定出线段 $O_1A_1$ 上的点 $P$",
          "work": [
            "注意第（3）问要找的点 $P$ 与第（1）问的位似中心 $P$ 不同，为了在图解中区分，图解中把第（3）问的点记作 $P'$",
            "端点 $A_1(2,5)$ 与 $O_1(6,-1)$ 的横坐标从 $2$ 到 $6$ 水平跨度为 $6-2=4$ 格",
            "竖直网格线 $x=2$、$x=3$、$x=6$ 互相平行，直线 $x=3$（图中绿色虚线）把水平跨度 $4$ 格分成左段 $3-2=1$ 格和右段 $6-3=3$ 格",
            "设直线 $x=3$ 交线段 $O_1A_1$ 于点 $P$（图中绿色点 $P'$）",
            "$\\therefore\\dfrac{A_1P}{O_1P}=\\dfrac{3-2}{6-3}=\\dfrac{1}{3}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "同时纵坐标从 $5$ 到 $-1$ 下降了 $6$ 格，占 $\\dfrac{1}{4}$ 份即下降 $6\\times\\dfrac{1}{4}=\\dfrac{3}{2}$ 格，$5-\\dfrac{3}{2}=\\dfrac{7}{2}$",
            "$\\therefore$ 网格竖线 $x=3$ 与线段 $O_1A_1$ 的交点 $P\\left(3,\\dfrac{7}{2}\\right)$ 即为所求"
          ],
          "why": "要求比例 $1:3$ 一共是 $4$ 份，而 $A_1$ 和 $O_1$ 的水平距离正好是 $4$ 格，直接借用平行的竖直网格线 $x=3$ 就能一步找出来。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 网格竖线 $x=3$ 与线段 $O_1A_1$ 的交点 $P\\left(3,\\dfrac{7}{2}\\right)$ 即为所求"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 309.14\"><polygon points=\"223.62,223.62 113.14,57.9 57.9,168.38\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"30.29\" y1=\"278.86\" x2=\"30.29\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.9\" y1=\"278.86\" x2=\"57.9\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85.52\" y1=\"278.86\" x2=\"85.52\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.14\" y1=\"278.86\" x2=\"113.14\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.76\" y1=\"278.86\" x2=\"140.76\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.38\" y1=\"278.86\" x2=\"168.38\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196\" y1=\"278.86\" x2=\"196\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.24\" y1=\"278.86\" x2=\"251.24\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.86\" y1=\"278.86\" x2=\"278.86\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306.48\" y1=\"278.86\" x2=\"306.48\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"334.1\" y1=\"278.86\" x2=\"334.1\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.71\" y1=\"278.86\" x2=\"361.71\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"389.33\" y1=\"278.86\" x2=\"389.33\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"416.95\" y1=\"278.86\" x2=\"416.95\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"278.86\" x2=\"416.95\" y2=\"278.86\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"251.24\" x2=\"416.95\" y2=\"251.24\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"196\" x2=\"416.95\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"168.38\" x2=\"416.95\" y2=\"168.38\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"140.76\" x2=\"416.95\" y2=\"140.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"113.14\" x2=\"416.95\" y2=\"113.14\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"85.52\" x2=\"416.95\" y2=\"85.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"57.9\" x2=\"416.95\" y2=\"57.9\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"30.29\" y1=\"30.29\" x2=\"416.95\" y2=\"30.29\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"223.62\" x2=\"428\" y2=\"223.62\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"223.62\" y1=\"287.14\" x2=\"223.62\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M428,223.62 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M223.62,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"223.62,223.62 168.38,140.76 140.76,196\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"389.33,251.24 278.86,85.52 223.62,196\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.9\" y1=\"196\" x2=\"389.33\" y2=\"251.24\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.9\" y1=\"196\" x2=\"278.86\" y2=\"85.52\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.9\" y1=\"196\" x2=\"223.62\" y2=\"196\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223.62,223.62 113.14,57.9 57.9,168.38\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306.48\" y1=\"265.05\" x2=\"306.48\" y2=\"52.38\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"424\" y=\"241.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"231.62\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"209.62\" y=\"239.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"57.9\" cy=\"196\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"41.9\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"113.14\" cy=\"57.9\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"101.14\" y=\"49.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"57.9\" cy=\"168.38\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"35.9\" y=\"164.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"306.48\" cy=\"126.95\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"313.48\" y=\"121.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P'</text><circle cx=\"168.38\" cy=\"140.76\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"165.38\" y=\"127.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"140.76\" cy=\"196\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"122.76\" y=\"185\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"283.86\" y=\"79.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"223.62\" cy=\"196\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"202.62\" y=\"182\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"395.33\" y=\"261.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>",
          "caption": "第（1）问找位似中心 $P(-6,1)$，第（2）问画 $\\triangle OA_2B_2$，第（3）问作竖线 $x=3$ 得交点（图中记作 $P'$）",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对应顶点连线 $OO_1$、$AA_1$、$BB_1$，交于位似中心 $P(-6,1)$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第（2）问所画同侧位似图形 $\\triangle OA_2B_2$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "网格竖线 $x=3$ 与线段 $O_1A_1$ 的交点 $P'(3,\\frac{7}{2})$（即第（3）问所求点 $P$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问把“相似比为 $2:1$”算成缩小一半，或者忘了“同侧”错画到第四象限。",
        "第（3）问把 $A_1P:O_1P=1:3$ 看反成靠近 $O_1$ 那边，错取了竖线 $x=5$。$A_1P$ 占 $1$ 份，点应离 $A_1$ 更近。"
      ],
      "summary": "网格位似题：找位似中心连对应点求交点，以原点为中心的同侧位似直接把坐标乘相似比，在线段上按比找点优先数水平或竖直的格数配平行网格线。"
    },
    "17": {
      "answer": "（1）$y=x^2-2x$；（2）① 描出 $(-1,3)$、$(0,0)$、$(1,-1)$、$(2,0)$、$(3,3)$ 并用平滑曲线顺次连接；② $x\\le 0$ 或 $x\\ge 2$",
      "knowledge": [
        {
          "name": "待定系数法求二次函数解析式",
          "content": "把抛物线上已知点的坐标代入 $y=ax^2+bx+c$，列出关于 $a$、$b$、$c$ 的方程组，解出系数即可。有三个未知系数时，需要三个已知点。"
        },
        {
          "name": "用抛物线图象解一元二次不等式",
          "content": "求 $y\\ge 0$ 时 $x$ 的取值范围，就是在图象上找位于 $x$ 轴上及 $x$ 轴上方的所有部分，读出它们对应的横坐标范围。"
        }
      ],
      "keys": [
        {
          "q": "$y=ax^2+bx+c$",
          "m": "有 $a$、$b$、$c$ 三个未知数，需要从表里取三个完整坐标点代入。",
          "at": [
            [
              1,
              "$y=ax^2+bx+c$"
            ]
          ]
        },
        {
          "q": "表中给出 $(-1,3)$、$(0,0)$、$(2,0)$ 三点",
          "src": "题中表格",
          "m": "其中 $(0,0)$ 直接给出 $c=0$，大大简化计算。",
          "at": [
            [
              1,
              "$(-1,3)$、$(0,0)$、$(2,0)$"
            ]
          ]
        },
        {
          "q": "当 $y\\ge 0$ 时",
          "m": "注意带等号“$\\ge$”，$x$ 轴上的两个交点 $x=0$ 和 $x=2$ 也要包含进去。",
          "at": [
            [
              3,
              "$y\\ge 0$ 对应图象在 $x$ 轴上及上方的部分"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求二次函数的解析式",
          "m": "求出 $a$、$b$、$c$ 后写回 $y=ax^2+bx+c$。"
        },
        {
          "goal": true,
          "q": "$x$ 的取值范围",
          "m": "看抛物线在 $x$ 轴上及上方时 $x$ 的范围。"
        }
      ],
      "idea": "第（1）问把表里三个已知点代入求出 $a$、$b$、$c$；第（2）问先补算出 $m=-1$ 和对称点 $(3,3)$ 描点画图，再对照图象在 $x$ 轴上及上方的部分写出 $x$ 的范围。",
      "steps": [
        {
          "title": "（1）待定系数法求解析式",
          "work": [
            "将 $(-1,3)$、$(0,0)$、$(2,0)$ 代入 $y=ax^2+bx+c$，得",
            "$\\begin{cases} c=0 \\\\ a-b+c=3 \\\\ 4a+2b+c=0 \\end{cases}$",
            "把 $c=0$ 代入后两个方程，得 $a-b=3$ ①，$4a+2b=0$ ②",
            "方程②两边都除以 $2$，得 $2a+b=0$ ③",
            "①$+$③，得 $3a=3$（$-b$ 与 $+b$ 抵消）",
            "$a=1$（两边都除以 $3$）",
            "把 $a=1$ 代入①，得 $1-b=3$，$b=-2$",
            "$\\therefore$ 二次函数的解析式为 $y=x^2-2x$"
          ],
          "why": "表里有四个点，其中 $x=1$ 对应的 $y=m$ 未知，所以用另外三个坐标完整的点列方程组。"
        },
        {
          "title": "（2）① 补全列表并画函数图象",
          "work": [
            "把 $x=1$ 代入 $y=x^2-2x$，得 $m=1^2-2\\times 1=-1$，即顶点为 $(1,-1)$",
            "再取对称点：当 $x=3$ 时，$y=3^2-2\\times 3=3$，得点 $(3,3)$",
            "在平面直角坐标系中描出 $(-1,3)$、$(0,0)$、$(1,-1)$、$(2,0)$、$(3,3)$ 五个点",
            "用平滑的曲线从左往右顺次连接这五个点，向两端适当延伸，即得抛物线 $y=x^2-2x$（见图解）"
          ],
          "why": "画抛物线通常选顶点和它左右各两个对称点，共五个点，画出来对称又准确。"
        },
        {
          "title": "（2）② 看图象写 $y\\ge 0$ 时 $x$ 的范围",
          "work": [
            "$y\\ge 0$ 对应图象在 $x$ 轴上及上方的部分（图中红色曲线）",
            "抛物线与 $x$ 轴的交点是 $(0,0)$ 和 $(2,0)$，且开口向上",
            "在点 $(0,0)$ 及其左侧（$x\\le 0$），和在点 $(2,0)$ 及其右侧（$x\\ge 2$），图象都在 $x$ 轴上或上方",
            "$\\therefore$ 当 $y\\ge 0$ 时，$x$ 的取值范围是 $x\\le 0$ 或 $x\\ge 2$"
          ],
          "why": "两个交点把 $x$ 轴分成三段，中间蓝色一段在 $x$ 轴下方，两边红色两段在 $x$ 轴上方。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 当 $y\\ge 0$ 时，$x$ 的取值范围是 $x\\le 0$ 或 $x\\ge 2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 360.47\"><line x1=\"43.53\" y1=\"326.71\" x2=\"43.53\" y2=\"33.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"92.35\" y1=\"326.71\" x2=\"92.35\" y2=\"33.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"326.71\" x2=\"190\" y2=\"33.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.82\" y1=\"326.71\" x2=\"238.82\" y2=\"33.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.65\" y1=\"326.71\" x2=\"287.65\" y2=\"33.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"336.47\" y1=\"326.71\" x2=\"336.47\" y2=\"33.76\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.76\" y1=\"287.65\" x2=\"346.24\" y2=\"287.65\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.76\" y1=\"190\" x2=\"346.24\" y2=\"190\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.76\" y1=\"141.18\" x2=\"346.24\" y2=\"141.18\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.76\" y1=\"92.35\" x2=\"346.24\" y2=\"92.35\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.76\" y1=\"43.53\" x2=\"346.24\" y2=\"43.53\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"238.82\" x2=\"356\" y2=\"238.82\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"141.18\" y1=\"336.47\" x2=\"141.18\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M356,238.82 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M141.18,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"80.64,42.67 81.01,44.36 81.39,46.05 81.77,47.73 82.15,49.4 82.53,51.07 82.91,52.74 83.28,54.39 83.66,56.04 84.04,57.69 84.42,59.33 84.8,60.96 85.18,62.59 85.55,64.21 85.93,65.83 86.31,67.44 86.69,69.04 87.07,70.64 87.45,72.23 87.82,73.82 88.2,75.4 88.58,76.98 88.96,78.54 89.34,80.11 89.72,81.66 90.09,83.22 90.47,84.76 90.85,86.3 91.23,87.84 91.61,89.36 91.99,90.89 92.37,92.4 92.74,93.91 93.12,95.42 93.5,96.92 93.88,98.41 94.26,99.9 94.64,101.38 95.01,102.85 95.39,104.32 95.77,105.78 96.15,107.24 96.53,108.69 96.91,110.14 97.28,111.58 97.66,113.01 98.04,114.44 98.42,115.86 98.8,117.28 99.18,118.69 99.55,120.1 99.93,121.5 100.31,122.89 100.69,124.28 101.07,125.66 101.45,127.03 101.82,128.4 102.2,129.77 102.58,131.12 102.96,132.48 103.34,133.82 103.72,135.16 104.09,136.5 104.47,137.83 104.85,139.15 105.23,140.47 105.61,141.78 105.99,143.08 106.37,144.38 106.74,145.67 107.12,146.96 107.5,148.24 107.88,149.52 108.26,150.79 108.64,152.05 109.01,153.31 109.39,154.56 109.77,155.81 110.15,157.05 110.53,158.29 110.91,159.51 111.28,160.74 111.66,161.95 112.04,163.17 112.42,164.37 112.8,165.57 113.18,166.76 113.55,167.95 113.93,169.13 114.31,170.31 114.69,171.48 115.07,172.65 115.45,173.8 115.82,174.96 116.2,176.1 116.58,177.24 116.96,178.38 117.34,179.51 117.72,180.63 118.1,181.75 118.47,182.86 118.85,183.97 119.23,185.07 119.61,186.16 119.99,187.25 120.37,188.33 120.74,189.41 121.12,190.48 121.5,191.54 121.88,192.6 122.26,193.65 122.64,194.7 123.01,195.74 123.39,196.78 123.77,197.81 124.15,198.83 124.53,199.85 124.91,200.86 125.28,201.87 125.66,202.87 126.04,203.86 126.42,204.85 126.8,205.83 127.18,206.81 127.55,207.78 127.93,208.74 128.31,209.7 128.69,210.66 129.07,211.6 129.45,212.55 129.82,213.48 130.2,214.41 130.58,215.34 130.96,216.25 131.34,217.17 131.72,218.07 132.1,218.97 132.47,219.87 132.85,220.76 133.23,221.64 133.61,222.52 133.99,223.39 134.37,224.25 134.74,225.11 135.12,225.96 135.5,226.81 135.88,227.65 136.26,228.49 136.64,229.32 137.01,230.14 137.39,230.96 137.77,231.78 138.15,232.58 138.53,233.38 138.91,234.18 139.28,234.97 139.66,235.75 140.04,236.53 140.42,237.3 140.8,238.06 141.18,238.82\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"238.82,238.82 239.2,238.06 239.58,237.3 239.96,236.53 240.34,235.75 240.72,234.97 241.09,234.18 241.47,233.38 241.85,232.58 242.23,231.78 242.61,230.96 242.99,230.14 243.36,229.32 243.74,228.49 244.12,227.65 244.5,226.81 244.88,225.96 245.26,225.11 245.63,224.25 246.01,223.39 246.39,222.52 246.77,221.64 247.15,220.76 247.53,219.87 247.9,218.97 248.28,218.07 248.66,217.17 249.04,216.25 249.42,215.34 249.8,214.41 250.18,213.48 250.55,212.55 250.93,211.6 251.31,210.66 251.69,209.7 252.07,208.74 252.45,207.78 252.82,206.81 253.2,205.83 253.58,204.85 253.96,203.86 254.34,202.87 254.72,201.87 255.09,200.86 255.47,199.85 255.85,198.83 256.23,197.81 256.61,196.78 256.99,195.74 257.36,194.7 257.74,193.65 258.12,192.6 258.5,191.54 258.88,190.48 259.26,189.41 259.63,188.33 260.01,187.25 260.39,186.16 260.77,185.07 261.15,183.97 261.53,182.86 261.9,181.75 262.28,180.63 262.66,179.51 263.04,178.38 263.42,177.24 263.8,176.1 264.18,174.96 264.55,173.8 264.93,172.65 265.31,171.48 265.69,170.31 266.07,169.13 266.45,167.95 266.82,166.76 267.2,165.57 267.58,164.37 267.96,163.17 268.34,161.95 268.72,160.74 269.09,159.51 269.47,158.29 269.85,157.05 270.23,155.81 270.61,154.56 270.99,153.31 271.36,152.05 271.74,150.79 272.12,149.52 272.5,148.24 272.88,146.96 273.26,145.67 273.63,144.38 274.01,143.08 274.39,141.78 274.77,140.47 275.15,139.15 275.53,137.83 275.9,136.5 276.28,135.16 276.66,133.82 277.04,132.48 277.42,131.12 277.8,129.77 278.18,128.4 278.55,127.03 278.93,125.66 279.31,124.28 279.69,122.89 280.07,121.5 280.45,120.1 280.82,118.69 281.2,117.28 281.58,115.86 281.96,114.44 282.34,113.01 282.72,111.58 283.09,110.14 283.47,108.69 283.85,107.24 284.23,105.78 284.61,104.32 284.99,102.85 285.36,101.38 285.74,99.9 286.12,98.41 286.5,96.92 286.88,95.42 287.26,93.91 287.63,92.4 288.01,90.89 288.39,89.36 288.77,87.84 289.15,86.3 289.53,84.76 289.91,83.22 290.28,81.66 290.66,80.11 291.04,78.54 291.42,76.98 291.8,75.4 292.18,73.82 292.55,72.23 292.93,70.64 293.31,69.04 293.69,67.44 294.07,65.83 294.45,64.21 294.82,62.59 295.2,60.96 295.58,59.33 295.96,57.69 296.34,56.04 296.72,54.39 297.09,52.74 297.47,51.07 297.85,49.4 298.23,47.73 298.61,46.05 298.99,44.36 299.36,42.67\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"141.18,238.82 141.79,240.04 142.4,241.23 143.01,242.42 143.62,243.58 144.23,244.74 144.84,245.87 145.45,246.99 146.06,248.1 146.67,249.19 147.28,250.27 147.89,251.33 148.5,252.37 149.11,253.4 149.72,254.42 150.33,255.42 150.94,256.4 151.55,257.37 152.16,258.32 152.77,259.26 153.38,260.18 153.99,261.09 154.6,261.98 155.21,262.86 155.82,263.72 156.43,264.57 157.04,265.4 157.65,266.22 158.26,267.02 158.87,267.8 159.49,268.58 160.1,269.33 160.71,270.07 161.32,270.8 161.93,271.5 162.54,272.2 163.15,272.88 163.76,273.54 164.37,274.19 164.98,274.82 165.59,275.44 166.2,276.04 166.81,276.63 167.42,277.2 168.03,277.76 168.64,278.3 169.25,278.83 169.86,279.34 170.47,279.84 171.08,280.32 171.69,280.78 172.3,281.23 172.91,281.67 173.52,282.09 174.13,282.49 174.74,282.88 175.35,283.25 175.96,283.61 176.57,283.95 177.18,284.28 177.79,284.6 178.4,284.89 179.01,285.18 179.63,285.44 180.24,285.69 180.85,285.93 181.46,286.15 182.07,286.36 182.68,286.55 183.29,286.72 183.9,286.88 184.51,287.03 185.12,287.16 185.73,287.27 186.34,287.37 186.95,287.46 187.56,287.52 188.17,287.58 188.78,287.62 189.39,287.64 190,287.65 190.61,287.64 191.22,287.62 191.83,287.58 192.44,287.53 193.05,287.46 193.66,287.37 194.27,287.27 194.88,287.16 195.49,287.03 196.1,286.88 196.71,286.72 197.32,286.55 197.93,286.36 198.54,286.15 199.15,285.93 199.76,285.69 200.37,285.44 200.99,285.18 201.6,284.89 202.21,284.6 202.82,284.28 203.43,283.95 204.04,283.61 204.65,283.25 205.26,282.88 205.87,282.49 206.48,282.09 207.09,281.67 207.7,281.23 208.31,280.78 208.92,280.32 209.53,279.84 210.14,279.34 210.75,278.83 211.36,278.3 211.97,277.76 212.58,277.2 213.19,276.63 213.8,276.04 214.41,275.44 215.02,274.82 215.63,274.19 216.24,273.54 216.85,272.88 217.46,272.2 218.07,271.5 218.68,270.8 219.29,270.07 219.9,269.33 220.51,268.58 221.12,267.8 221.74,267.02 222.35,266.22 222.96,265.4 223.57,264.57 224.18,263.72 224.79,262.86 225.4,261.98 226.01,261.09 226.62,260.18 227.23,259.26 227.84,258.32 228.45,257.37 229.06,256.4 229.67,255.42 230.28,254.42 230.89,253.4 231.5,252.37 232.11,251.33 232.72,250.27 233.33,249.19 233.94,248.1 234.55,246.99 235.16,245.87 235.77,244.74 236.38,243.58 236.99,242.42 237.6,241.23 238.21,240.04 238.82,238.82\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"235.82\" x2=\"190\" y2=\"241.82\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"238.82\" y1=\"235.82\" x2=\"238.82\" y2=\"241.82\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"92.35\" y1=\"235.82\" x2=\"92.35\" y2=\"241.82\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"138.18\" y1=\"92.35\" x2=\"144.18\" y2=\"92.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"352\" y=\"256.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"149.18\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"127.18\" y=\"254.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"92.35\" cy=\"92.35\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"33.35\" y=\"90.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">(-1, 3)</text><circle cx=\"141.18\" cy=\"238.82\" r=\"2.4\" fill=\"#e11d48\"/><circle cx=\"190\" cy=\"287.65\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"198\" y=\"301.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">(1, -1)</text><circle cx=\"238.82\" cy=\"238.82\" r=\"2.4\" fill=\"#e11d48\"/><circle cx=\"287.65\" cy=\"92.35\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"295.65\" y=\"90.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">(3, 3)</text><text x=\"186\" y=\"254.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"242.82\" y=\"254.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"88.35\" y=\"254.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"123.18\" y=\"96.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text></svg>",
          "caption": "描点画抛物线 $y=x^2-2x$，在 $x$ 轴上及上方的部分对应 $y\\ge 0$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "图象在 $x$ 轴上及上方的部分（$y\\ge 0$，即 $x\\le 0$ 或 $x\\ge 2$）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "图象在 $x$ 轴下方的部分（$y<0$，即 $0<x<2$）"
            }
          ]
        }
      ],
      "check": "第（2）②检验：取 $x=-1$ 得 $y=3\\ge 0$，取 $x=1$ 得 $y=-1<0$，取 $x=3$ 得 $y=3\\ge 0$，边界 $x=0$ 和 $x=2$ 处 $y=0\\ge 0$，范围准确。",
      "pitfalls": [
        "漏掉等号写成 $x<0$ 或 $x>2$。题目问的是 $y\\ge 0$，必须包含 $y=0$ 时的 $x=0$ 和 $x=2$。",
        "把“或”错写成“且”，或者错写成 $0\\le x\\le 2$（那是 $y\\le 0$ 的范围）。"
      ],
      "summary": "由表求二次函数并画图看解集：三点定式后先算顶点再对称描五点；看 $y\\ge 0$ 就找 $x$ 轴上及上方的曲线段，别忘检查端点等号。"
    },
    "18": {
      "answer": "（1）证明见步骤；（2）$BC=\\sqrt{15}$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组对应边成比例，并且这两组边的夹角相等，那么这两个三角形相似（SAS）。公共角往往就是那对相等的夹角。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "证出 $\\triangle ACD\\sim\\triangle ABC$ 后，三组对应边的比都相等，代入已知边长即可求出未知边。"
        }
      ],
      "keys": [
        {
          "q": "$AD=1$，$AB=3$，$AC=\\sqrt{3}$",
          "m": "算一下 $\\dfrac{AD}{AC}$ 和 $\\dfrac{AC}{AB}$，恰好都等于 $\\dfrac{\\sqrt{3}}{3}$，而且这两组边的夹角都是公共角 $\\angle A$。",
          "at": [
            [
              1,
              "$\\because AD=1$，$AB=3$，$AC=\\sqrt{3}$"
            ]
          ]
        },
        {
          "q": "$CD=\\sqrt{5}$",
          "m": "$CD$ 与要求的 $BC$ 正好是相似三角形的一组对应边。",
          "at": [
            [
              2,
              "代入 $CD=\\sqrt{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ACD\\sim\\triangle ABC$",
          "m": "用两组对应边比相等加公共角 $\\angle A$ 证明相似。"
        },
        {
          "goal": true,
          "q": "求 $BC$ 的长",
          "m": "用第（1）问的相似比求 $BC$。"
        }
      ],
      "idea": "第（1）问分别算出 $\\dfrac{AD}{AC}$ 和 $\\dfrac{AC}{AB}$ 发现相等，再加上公共角 $\\angle A$ 证相似；第（2）问直接用对应边成比例求 $BC$。",
      "steps": [
        {
          "title": "（1）计算边比并证明 $\\triangle ACD\\sim\\triangle ABC$",
          "work": [
            "$\\because AD=1$，$AB=3$，$AC=\\sqrt{3}$",
            "$\\therefore\\dfrac{AD}{AC}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$（分子、分母同乘 $\\sqrt{3}$ 有理化）",
            "$\\dfrac{AC}{AB}=\\dfrac{\\sqrt{3}}{3}$",
            "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AC}{AB}$",
            "又 $\\because\\angle CAD=\\angle BAC$（公共角）",
            "$\\therefore\\triangle ACD\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "题目只给了夹着公共角 $\\angle A$ 的三条边，没有给其他角，所以想到算夹边之比用 SAS 证相似。"
        },
        {
          "title": "（2）利用相似比求 $BC$",
          "work": [
            "$\\because\\triangle ACD\\sim\\triangle ABC$（第（1）问已证）",
            "$\\therefore\\dfrac{CD}{BC}=\\dfrac{AC}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{\\sqrt{5}}{BC}=\\dfrac{\\sqrt{3}}{3}$（代入 $CD=\\sqrt{5}$，$\\dfrac{AC}{AB}=\\dfrac{\\sqrt{3}}{3}$）",
            "$\\sqrt{3}BC=3\\sqrt{5}$（交叉相乘）",
            "$BC=\\dfrac{3\\sqrt{5}}{\\sqrt{3}}=\\sqrt{3}\\cdot\\sqrt{5}=\\sqrt{15}$（分子、分母同乘 $\\sqrt{3}$ 约分）"
          ],
          "why": "第（1）问已经把对应顶点排好了：$C$ 对 $B$、$D$ 对 $C$，所以 $CD$ 与 $BC$ 对应。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$BC=\\dfrac{3\\sqrt{5}}{\\sqrt{3}}=\\sqrt{3}\\cdot\\sqrt{5}=\\sqrt{15}$（分子、分母同乘 $\\sqrt{3}$ 约分）"
      ],
      "pitfalls": [
        "把 $\\dfrac{1}{\\sqrt{3}}$ 没有化简，误以为和 $\\dfrac{\\sqrt{3}}{3}$ 不相等。",
        "第（2）问把比例写反成 $\\dfrac{BC}{CD}=\\dfrac{\\sqrt{3}}{3}$，会错算成 $BC=\\dfrac{\\sqrt{15}}{3}$。"
      ],
      "summary": "有公共角且给三条邻边长（其中一条是公共边）：先把公共边写成比例中项验证 $\\dfrac{AD}{AC}=\\dfrac{AC}{AB}$，再用 SAS 证相似求未知边。"
    },
    "19": {
      "answer": "（1）$y=\\dfrac{1}{2}x^2-2x$；（2）$n=-\\dfrac{1}{2}m+3$（$0<m\\le 2$）",
      "knowledge": [
        {
          "name": "待定系数法求二次函数与一次函数表达式",
          "content": "把已知两点的坐标分别代入 $y=ax^2+bx$ 或 $y=kx+d$，列二元一次方程组求出系数。"
        },
        {
          "name": "抛物线的平移与顶点移动规律",
          "content": "抛物线向右平移 $m$ 个单位（$m>0$）、再向上平移 $n$ 个单位（$n>0$）时，它的顶点 $(h,k)$ 也同步平移到 $(h+m,k+n)$。"
        }
      ],
      "keys": [
        {
          "q": "$B(0,2)$，$C(1,-\\frac{3}{2})$",
          "m": "$B(0,2)$ 给出 $OB=2$，并且点 $B$ 是线段 $AB$ 的一个端点；$C\\left(1,-\\dfrac{3}{2}\\right)$ 用于求抛物线系数。",
          "at": [
            [
              1,
              "$\\because B(0,2)$，$\\therefore OB=2$"
            ],
            [
              1,
              "$C\\left(1,-\\dfrac{3}{2}\\right)$"
            ]
          ]
        },
        {
          "q": "点 $A$ 在 $x$ 轴正半轴上，且 $OA=2OB$",
          "m": "算出 $OA=4$，从而确定点 $A$ 的坐标为 $(4,0)$。",
          "at": [
            [
              1,
              "$\\therefore OA=2OB=4$，且点 $A$ 在 $x$ 轴正半轴上"
            ]
          ]
        },
        {
          "q": "二次函数 $y=ax^2+bx$（$a\\ne 0$）的图象经过点 $A$，$C$",
          "m": "表达式里常数项已经是 $0$，只有 $a$、$b$ 两个未知数，代入 $A$、$C$ 两点就够了。",
          "at": [
            [
              1,
              "代入 $y=ax^2+bx$"
            ]
          ]
        },
        {
          "q": "先向右平移 $m$ 个单位，再向上平移 $n$ 个单位",
          "m": "按平移方向约定 $m>0$、$n>0$，原顶点 $(2,-2)$ 移到 $(2+m,-2+n)$。",
          "at": [
            [
              2,
              "向右平移 $m$ 个单位（$m>0$）、再向上平移 $n$ 个单位（$n>0$）"
            ]
          ]
        },
        {
          "q": "顶点恰好落在线段 $AB$ 上",
          "m": "注意是“线段”不是“直线”，新顶点的坐标既要满足直线 $AB$ 的解析式，横坐标还必须在 $0$ 到 $4$ 之间。",
          "at": [
            [
              3,
              "$\\because$ 新顶点 $V'(2+m,-2+n)$ 落在线段 $AB$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求二次函数的表达式",
          "m": "解出 $a$ 和 $b$ 写出解析式。"
        },
        {
          "goal": true,
          "q": "求 $m$ 与 $n$ 的关系",
          "m": "既要写出 $n$ 关于 $m$ 的关系式，又要写出自变量 $m$ 的取值范围。"
        }
      ],
      "idea": "第（1）问先由 $OA=2OB$ 求出 $A(4,0)$，再代入 $A$、$C$ 求抛物线解析式。第（2）问先算出原顶点 $(2,-2)$ 和直线 $AB$ 的解析式，再把平移后的新顶点代入直线 $AB$，并结合“线段 $AB$”和“向右平移”定出 $m$ 的范围。",
      "steps": [
        {
          "title": "（1）求点 $A$ 坐标及抛物线表达式",
          "work": [
            "$\\because B(0,2)$，$\\therefore OB=2$",
            "$\\therefore OA=2OB=4$，且点 $A$ 在 $x$ 轴正半轴上，$\\therefore A(4,0)$",
            "把 $A(4,0)$ 和 $C\\left(1,-\\dfrac{3}{2}\\right)$ 代入 $y=ax^2+bx$，得",
            "$\\begin{cases} 16a+4b=0 \\\\ a+b=-\\dfrac{3}{2} \\end{cases}$",
            "由第一个方程两边除以 $4$，得 $4a+b=0$ ①",
            "用①减去第二个方程 $a+b=-\\dfrac{3}{2}$，得 $3a=\\dfrac{3}{2}$（消去 $b$）",
            "$a=\\dfrac{1}{2}$（两边都除以 $3$）",
            "把 $a=\\dfrac{1}{2}$ 代入①，得 $4\\times\\dfrac{1}{2}+b=0$，$b=-2$",
            "$\\therefore$ 二次函数的表达式为 $y=\\dfrac{1}{2}x^2-2x$"
          ],
          "why": "表达式里没有常数项 $c$，所以求出 $A(4,0)$ 后，两个点就能解出 $a$ 和 $b$。"
        },
        {
          "title": "（2）求原顶点、新顶点以及直线 $AB$ 的表达式",
          "work": [
            "$y=\\dfrac{1}{2}x^2-2x=\\dfrac{1}{2}(x^2-4x)=\\dfrac{1}{2}(x^2-4x+4)-2=\\dfrac{1}{2}(x-2)^2-2$（配方成顶点式）",
            "$\\therefore$ 原抛物线的顶点坐标为 $V(2,-2)$",
            "向右平移 $m$ 个单位（$m>0$）、再向上平移 $n$ 个单位（$n>0$）后，新顶点为 $V'(2+m,-2+n)$（图中蓝色虚线示意平移过程）",
            "设直线 $AB$ 的表达式为 $y=kx+d$（$k\\ne 0$）",
            "把 $A(4,0)$、$B(0,2)$ 代入，得 $d=2$，$4k+2=0$，解得 $k=-\\dfrac{1}{2}$",
            "$\\therefore$ 直线 $AB$ 的表达式为 $y=-\\dfrac{1}{2}x+2$，线段 $AB$ 上点的横坐标满足 $0\\le x\\le 4$"
          ],
          "why": "平移整个抛物线只要盯住顶点的移动就行，同时需要写出线段 $AB$ 的方程才能把新顶点代入。"
        },
        {
          "title": "（2）代入线段 $AB$ 求 $m$ 与 $n$ 的关系及范围",
          "work": [
            "$\\because$ 新顶点 $V'(2+m,-2+n)$ 落在线段 $AB$ 上（图中红色加粗段）",
            "$\\therefore -2+n=-\\dfrac{1}{2}(2+m)+2$",
            "$-2+n=-1-\\dfrac{1}{2}m+2$（去括号）",
            "$-2+n=1-\\dfrac{1}{2}m$（合并常数项）",
            "$n=-\\dfrac{1}{2}m+3$（移项）",
            "$\\because$ 新顶点在线段 $AB$ 上且向右平移，$\\therefore m>0$ 且 $2+m\\le 4$",
            "解得 $0<m\\le 2$（此时 $n=-\\dfrac{1}{2}m+3$ 在 $2$ 到 $3$ 之间，满足 $n>0$）",
            "$\\therefore m$ 与 $n$ 的关系为 $n=-\\dfrac{1}{2}m+3$（$0<m\\le 2$）"
          ],
          "why": "因为限制在“线段 $AB$”而不是整条直线 $AB$，而且是“向右平移”，所以必须同时满足 $m>0$ 和 $2+m\\le 4$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore m$ 与 $n$ 的关系为 $n=-\\dfrac{1}{2}m+3$（$0<m\\le 2$）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 370.41\"><line x1=\"24\" y1=\"193.69\" x2=\"386\" y2=\"193.69\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"91.88\" y1=\"346.41\" x2=\"91.88\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,193.69 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M91.88,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"38.14,60.69 40.23,66.81 42.31,72.85 44.4,78.81 46.48,84.69 48.57,90.5 50.66,96.23 52.74,101.88 54.83,107.46 56.91,112.96 59,118.38 61.08,123.72 63.17,128.99 65.26,134.18 67.34,139.3 69.43,144.34 71.51,149.3 73.6,154.18 75.68,158.99 77.77,163.72 79.86,168.37 81.94,172.95 84.03,177.45 86.11,181.87 88.2,186.21 90.28,190.48 92.37,194.68 94.46,198.79 96.54,202.83 98.63,206.79 100.71,210.67 102.8,214.48 104.88,218.21 106.97,221.86 109.06,225.44 111.14,228.94 113.23,232.36 115.31,235.71 117.4,238.98 119.48,242.17 121.57,245.28 123.66,248.32 125.74,251.28 127.83,254.17 129.91,256.97 132,259.7 134.08,262.36 136.17,264.93 138.26,267.43 140.34,269.86 142.43,272.2 144.51,274.47 146.6,276.66 148.68,278.78 150.77,280.82 152.86,282.78 154.94,284.66 157.03,286.47 159.11,288.2 161.2,289.85 163.29,291.43 165.37,292.93 167.46,294.35 169.54,295.7 171.63,296.97 173.71,298.16 175.8,299.28 177.89,300.31 179.97,301.27 182.06,302.16 184.14,302.97 186.23,303.7 188.31,304.35 190.4,304.93 192.49,305.43 194.57,305.85 196.66,306.2 198.74,306.47 200.83,306.66 202.91,306.77 205,306.81 207.09,306.77 209.17,306.66 211.26,306.47 213.34,306.2 215.43,305.85 217.51,305.43 219.6,304.93 221.69,304.35 223.77,303.7 225.86,302.97 227.94,302.16 230.03,301.27 232.11,300.31 234.2,299.28 236.29,298.16 238.37,296.97 240.46,295.7 242.54,294.35 244.63,292.93 246.71,291.43 248.8,289.85 250.89,288.2 252.97,286.47 255.06,284.66 257.14,282.78 259.23,280.82 261.32,278.78 263.4,276.66 265.49,274.47 267.57,272.2 269.66,269.86 271.74,267.43 273.83,264.93 275.92,262.36 278,259.7 280.09,256.97 282.17,254.17 284.26,251.28 286.34,248.32 288.43,245.28 290.52,242.17 292.6,238.98 294.69,235.71 296.77,232.36 298.86,228.94 300.94,225.44 303.03,221.86 305.12,218.21 307.2,214.48 309.29,210.67 311.37,206.79 313.46,202.83 315.54,198.79 317.63,194.68 319.72,190.48 321.8,186.21 323.89,181.87 325.97,177.45 328.06,172.95 330.14,168.37 332.23,163.72 334.32,158.99 336.4,154.18 338.49,149.3 340.57,144.34 342.66,139.3 344.74,134.18 346.83,128.99 348.92,123.72 351,118.38 353.09,112.96 355.17,107.46 357.26,101.88 359.34,96.23 361.43,90.5 363.52,84.69 365.6,78.81 367.69,72.85 369.77,66.81 371.86,60.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"91.88\" y1=\"80.56\" x2=\"318.13\" y2=\"193.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"137.13\" x2=\"318.13\" y2=\"193.69\" stroke=\"#e11d48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"306.81\" x2=\"261.56\" y2=\"306.81\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"261.56\" y1=\"306.81\" x2=\"261.56\" y2=\"165.41\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"306.81\" x2=\"205\" y2=\"137.13\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"382\" y=\"211.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"99.88\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"77.88\" y=\"209.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"205.00\" cy=\"137.13\" r=\"4\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"228.28\" y=\"321.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">m</text><text x=\"267.56\" y=\"240.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">n</text><circle cx=\"318.13\" cy=\"193.69\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"322.13\" y=\"211.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">A(4, 0)</text><circle cx=\"91.88\" cy=\"80.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"99.88\" y=\"73.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">B(0, 2)</text><circle cx=\"148.44\" cy=\"278.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"132.44\" y=\"290.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"205\" cy=\"306.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161\" y=\"324.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">V(2, -2)</text><circle cx=\"261.56\" cy=\"165.41\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"268.56\" y=\"159.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">V'</text><text x=\"211\" y=\"131.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">(2, 1)</text></svg>",
          "caption": "原顶点 $V(2,-2)$ 向右平移 $m$、向上平移 $n$ 后落在线段 $AB$ 的红色部分上",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "顶点向右平移 $m$ 个单位、再向上平移 $n$ 个单位到达 $V'(2+m,n-2)$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "新顶点 $V'$ 在线段 $AB$ 上的活动范围（$2<2+m\\le 4$，即 $0<m\\le 2$）"
            },
            {
              "color": "#9ca3af",
              "style": "dash",
              "label": "过原顶点 $V(2,-2)$ 的竖直参考线 $x=2$（对应 $m=0$ 的空心边界点 $(2,1)$）"
            }
          ]
        }
      ],
      "check": "取边界 $m=2$：算得 $n=-\\dfrac{1}{2}\\times 2+3=2$，此时新顶点是 $(2+2,-2+2)=(4,0)$，正好是线段 $AB$ 的右端点 $A$；取 $m=1$ 得 $n=2.5$，新顶点 $(3,0.5)$ 代入 $y=-\\dfrac{1}{2}x+2$ 得 $-1.5+2=0.5$，在线段 $AB$ 上。",
      "pitfalls": [
        "忘了写 $m$ 的取值范围 $0<m\\le 2$，或者错把 $m=0$ 也包含进去。题干说“向右平移 $m$ 个单位”，一般要求 $m>0$。",
        "把新顶点纵坐标错写成 $2-n$ 或 $n+2$。原顶点纵坐标是 $-2$，向上平移 $n$ 个单位后是 $-2+n$。"
      ],
      "summary": "抛物线平移后顶点落在某条线段上：用顶点坐标的加减表示新顶点，代入线段所在直线求关系式，最后一定要按线段端点与平移方向限定字母范围。"
    },
    "20": {
      "answer": "（1）$CD=24$；（2）证明见步骤",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "平行线会产生相等的内错角，配合对顶角就能证出“$8$ 字型”相似三角形。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形共用一个角，且夹这个角的两组边成比例，那么这两个三角形相似（SAS）。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD$",
          "m": "平行线给出相等的内错角，用于第（1）问证 $\\triangle ABE\\sim\\triangle CDE$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD$"
            ]
          ]
        },
        {
          "q": "$AB=8$，$AE=4$，$AC=16$",
          "m": "既能算出 $CE=AC-AE=12$ 求 $CD$，又能发现 $\\dfrac{AE}{AB}=\\dfrac{AB}{AC}=\\dfrac{1}{2}$ 用于第（2）问证相似。",
          "at": [
            [
              1,
              "$\\because AE=4$，$AC=16$"
            ],
            [
              2,
              "$\\because AE=4$，$AB=8$，$AC=16$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $CD$ 的长",
          "m": "由 $\\triangle ABE\\sim\\triangle CDE$ 列比例式求解。"
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABE\\sim\\triangle ACB$",
          "m": "验证夹公共角 $\\angle A$ 的两边成比例。"
        }
      ],
      "idea": "第（1）问先算 $CE=12$，由 $AB\\parallel CD$ 证 $\\triangle ABE\\sim\\triangle CDE$ 求 $CD$；第（2）问发现 $\\triangle ABE$ 和 $\\triangle ACB$ 共用 $\\angle A$，算出夹边比都是 $\\dfrac{1}{2}$ 即可证相似。",
      "steps": [
        {
          "title": "（1）证 $\\triangle ABE\\sim\\triangle CDE$ 并求 $CD$",
          "work": [
            "$\\because AE=4$，$AC=16$，且点 $E$ 在线段 $AC$ 上",
            "$\\therefore CE=AC-AE=16-4=12$",
            "$\\because AB\\parallel CD$",
            "$\\therefore\\angle BAE=\\angle DCE$，$\\angle ABE=\\angle CDE$（两直线平行，内错角相等）",
            "$\\therefore\\triangle ABE\\sim\\triangle CDE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AB}{CD}=\\dfrac{AE}{CE}$（相似三角形的对应边成比例）",
            "$\\dfrac{8}{CD}=\\dfrac{4}{12}=\\dfrac{1}{3}$（代入 $AB=8$，$AE=4$，$CE=12$）",
            "$\\therefore CD=24$（交叉相乘）"
          ],
          "why": "求 $CD$ 所在的三角形是 $\\triangle CDE$，与已知边 $AB$、$AE$ 所在的 $\\triangle ABE$ 夹在平行线间，先求出 $CE$ 就能列比。"
        },
        {
          "title": "（2）用 SAS 证明 $\\triangle ABE\\sim\\triangle ACB$",
          "work": [
            "$\\because AE=4$，$AB=8$，$AC=16$",
            "$\\therefore\\dfrac{AE}{AB}=\\dfrac{4}{8}=\\dfrac{1}{2}$，$\\dfrac{AB}{AC}=\\dfrac{8}{16}=\\dfrac{1}{2}$",
            "$\\therefore\\dfrac{AE}{AB}=\\dfrac{AB}{AC}$",
            "又 $\\because\\angle BAE=\\angle CAB$（公共角）",
            "$\\therefore\\triangle ABE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "要证的两个三角形共用 $\\angle BAE$（即 $\\angle CAB$），且夹这个角的四条线段长全部已知，直接算比值即可。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore\\triangle ABE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）"
      ],
      "pitfalls": [
        "第（1）问误把 $AC=16$ 当成 $CE$ 代入比例式，会错算成 $CD=32$。",
        "第（2）问把对应边写错，去算 $\\dfrac{AE}{AC}$ 而不是 $\\dfrac{AE}{AB}$ 和 $\\dfrac{AB}{AC}$。按字母顺序：$A$ 对 $A$、$B$ 对 $C$、$E$ 对 $B$，所以 $AE$ 对 $AB$，$AB$ 对 $AC$。"
      ],
      "summary": "先算分段长度再证平行“$8$ 字型”相似；见到公共角且三边成倍数关系 $4$、$8$、$16$ 时，立刻检验夹角两边是否成比例。"
    },
    "21": {
      "answer": "天堂 $AB$ 的高度约为 $88.8\\text{m}$",
      "knowledge": [
        {
          "name": "矩形的判定与性质",
          "content": "有三个角是直角的四边形是矩形，矩形的对边相等。测高问题中，过观察者眼睛作水平辅助线，可以把下方的地面距离和人眼高度平移到上方。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两直角三角形共用一个锐角时，它们一定相似，对应直角边的比相等。"
        }
      ],
      "keys": [
        {
          "q": "眼睛 $E$、标杆顶点 $C$ 和天堂顶点 $A$ 在同一条直线上",
          "m": "保证 $E$、$C$、$A$ 共线，作水平辅助线后能形成共顶点 $E$ 的两个相似直角三角形。",
          "at": [
            [
              2,
              "$\\because$ 点 $E$、$C$、$A$ 在同一条直线上，$\\angle GEC=\\angle HEA$（公共角）"
            ]
          ]
        },
        {
          "q": "$AB$，$CD$，$EF$ 均与地面垂直",
          "m": "给出三个直角，作水平线 $EH\\perp AB$ 后能得到矩形 $EFDG$ 和矩形 $EFBH$。",
          "at": [
            [
              1,
              "$\\because AB\\perp FB$，$CD\\perp FB$，$EF\\perp FB$"
            ]
          ]
        },
        {
          "q": "①$CD=2\\text{m}$；②$BD=347\\text{m}$；③$DF=2\\text{m}$；④$EF=1.5\\text{m}$",
          "m": "把高度都减去眼睛高度 $1.5\\text{m}$，把两段水平距离相加得 $EH=347+2=349\\text{m}$。",
          "at": [
            [
              1,
              "$\\therefore CG=CD-GD=2-1.5=0.5$（$\\text{m}$）"
            ],
            [
              1,
              "$EH=FB=DF+BD=2+347=349$（$\\text{m}$）"
            ]
          ]
        },
        {
          "q": "结果精确到 $0.1\\text{m}$",
          "m": "算出的精确值 $88.75\\text{m}$ 必须四舍五入保留一位小数写成 $88.8\\text{m}$。",
          "at": [
            [
              3,
              "精确到 $0.1\\text{m}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求天堂 $AB$ 的高度",
          "m": "求出 $AH$ 后别忘加上 $HB=1.5\\text{m}$。"
        }
      ],
      "idea": "过眼睛 $E$ 作水平线 $EH\\perp AB$ 交标杆 $CD$ 于点 $G$，用矩形把地面的长度和人的身高移上去，再由 $\\triangle EGC\\sim\\triangle EHA$ 算出 $AH$，最后加上 $HB$ 并按要求保留一位小数。",
      "steps": [
        {
          "title": "作水平辅助线，用矩形求出各段长度",
          "work": [
            "过点 $E$ 作 $EH\\perp AB$ 于点 $H$，交 $CD$ 于点 $G$（图中红色虚线）",
            "$\\because AB\\perp FB$，$CD\\perp FB$，$EF\\perp FB$，$EH\\perp AB$",
            "$\\therefore\\angle EFB=\\angle CDF=\\angle ABF=\\angle EHB=90^\\circ$（垂直的定义）",
            "$\\therefore$ 四边形 $EFBH$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore EH\\parallel FB$，$HB=EF=1.5$（$\\text{m}$），$EH=FB=DF+BD=2+347=349$（$\\text{m}$）（矩形的对边平行且相等）",
            "$\\because EH\\parallel FB$，$CD\\perp FB$，$\\therefore\\angle EGD+\\angle CDF=180^\\circ$（两直线平行，同旁内角互补），$\\therefore\\angle EGD=180^\\circ-90^\\circ=90^\\circ$",
            "$\\therefore$ 四边形 $EFDG$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore GD=EF=1.5$（$\\text{m}$），$EG=DF=2$（$\\text{m}$）（矩形的对边相等）",
            "$\\therefore CG=CD-GD=2-1.5=0.5$（$\\text{m}$）"
          ],
          "why": "眼睛 $E$ 离地面还有 $1.5\\text{m}$，直接在地面的图形里找不到直角三角形，作水平线 $EH$ 就能切出两个标准的直角三角形。"
        },
        {
          "title": "证明 $\\triangle EGC\\sim\\triangle EHA$，求出 $AH$",
          "work": [
            "$\\because\\angle EGD=90^\\circ$，$\\therefore\\angle EGC=180^\\circ-90^\\circ=90^\\circ$（邻补角互补）",
            "$\\because\\angle EHB=90^\\circ$，$\\therefore\\angle EHA=180^\\circ-90^\\circ=90^\\circ$（邻补角互补）",
            "在 $\\triangle EGC$ 与 $\\triangle EHA$ 中（图中橙色与蓝色三角形）",
            "$\\angle EGC=\\angle EHA=90^\\circ$",
            "$\\because$ 点 $E$、$C$、$A$ 在同一条直线上，$\\angle GEC=\\angle HEA$（公共角）",
            "$\\therefore\\triangle EGC\\sim\\triangle EHA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CG}{AH}=\\dfrac{EG}{EH}$（相似三角形的对应边成比例）",
            "$\\dfrac{0.5}{AH}=\\dfrac{2}{349}$（代入 $CG=0.5$，$EG=2$，$EH=349$）",
            "$2AH=0.5\\times 349=174.5$（交叉相乘）",
            "$AH=87.25$（$\\text{m}$）（两边都除以 $2$）"
          ],
          "why": "竖直边 $CG$ 对应 $AH$，水平边 $EG$ 对应 $EH$，四个量中三个已知，立刻能解出 $AH$。"
        },
        {
          "title": "加上眼睛高度并精确到 $0.1\\text{m}$",
          "work": [
            "$AB=AH+HB=87.25+1.5=88.75\\approx 88.8$（$\\text{m}$）",
            "答：天堂 $AB$ 的高度约为 $88.8\\text{m}$"
          ],
          "why": "$AH$ 是从眼睛所在的水平线往上算的高度，必须补回下面那段 $HB=1.5\\text{m}$，并按题干要求精确到 $0.1\\text{m}$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$AB=AH+HB=87.25+1.5=88.75\\approx 88.8$（$\\text{m}$）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 263.41\"><polygon points=\"58.57,143.89 367.37,143.89 367.37,47.39\" fill=\"#2563eb\" fill-opacity=\"0.11\" stroke=\"none\"/><polygon points=\"58.57,143.89 123.58,143.89 123.58,123.58\" fill=\"#f59e0b\" fill-opacity=\"0.24\" stroke=\"none\"/><line x1=\"58.57\" y1=\"204.84\" x2=\"367.37\" y2=\"204.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.57\" y1=\"204.84\" x2=\"58.57\" y2=\"143.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.58\" y1=\"204.84\" x2=\"123.58\" y2=\"123.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"367.37\" y1=\"204.84\" x2=\"367.37\" y2=\"47.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.57\" y1=\"143.89\" x2=\"367.37\" y2=\"47.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.57\" y1=\"143.89\" x2=\"367.37\" y2=\"143.89\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"58.57,197.84 65.57,197.84 65.57,204.84\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"123.58,197.84 130.58,197.84 130.58,204.84\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"367.37,197.84 360.37,197.84 360.37,204.84\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"123.58,136.89 116.58,136.89 116.58,143.89\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"367.37,136.89 360.37,136.89 360.37,143.89\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"42.57\" y=\"147.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"52.57\" y=\"221.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"111.58\" y=\"115.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"118.58\" y=\"221.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"373.37\" y=\"60.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"363.37\" y=\"221.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"123.58\" cy=\"143.89\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"128.58\" y=\"159.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"367.37\" cy=\"143.89\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"374.37\" y=\"147.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"32.57\" y=\"178.37\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1.5</text><text x=\"87.07\" y=\"220.84\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"233.47\" y=\"220.84\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">347</text><text x=\"129.58\" y=\"137.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">0.5</text></svg>",
          "caption": "过眼睛 $E$ 作水平线 $EH\\perp AB$ 交标杆 $CD$ 于点 $G$（示意比例）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EH\\perp AB$，交 $CD$ 于点 $G$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle EGC$（$CG=0.5\\text{m}$，$EG=2\\text{m}$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle EHA$（$EH=349\\text{m}$），与 $\\triangle EGC$ 相似"
            }
          ]
        }
      ],
      "pitfalls": [
        "列比例式时把 $EH$ 错当成 $BD=347\\text{m}$，漏加了 $DF=2\\text{m}$；$EH$ 是从眼睛 $E$ 到建筑 $AB$ 的总水平距离 $349\\text{m}$。",
        "求出 $AH=87.25\\text{m}$ 后漏加眼睛高度 $1.5\\text{m}$，或者忘记精确到 $0.1\\text{m}$ 直接写了 $88.75\\text{m}$。"
      ],
      "summary": "标杆测高三步法：过眼睛作水平辅助线，用矩形把标杆和底边减掉人眼高或相加凑齐，再用直角三角形相似求上方高度并加回人眼高。"
    },
    "22": {
      "answer": "（1）$y=-\\dfrac{3}{40}(x-4)^2+3$（或 $y=-\\dfrac{3}{40}x^2+\\dfrac{3}{5}x+\\dfrac{9}{5}$）；（2）该次练习小明同学能得满分",
      "knowledge": [
        {
          "name": "用顶点式求抛物线表达式",
          "content": "已知抛物线的顶点坐标 $(h,k)$ 时，先设成顶点式 $y=a(x-h)^2+k$（$a\\ne 0$），再代入抛物线上另一个已知点的坐标即可求出 $a$。"
        },
        {
          "name": "用抛物线判断水平距离是否达标",
          "content": "物体过了最高点后高度随水平距离增大而减小；判断落地点是否超过 $x=10$，既可以把 $x=10$ 代入看此时高度 $y$ 是否仍大于 $0$，也可以令 $y=0$ 算出落地横坐标再与 $10$ 比较。"
        }
      ],
      "keys": [
        {
          "q": "高度 $OP$ 为 $1.8$ 米",
          "m": "出手点 $P$ 在 $y$ 轴正半轴上，坐标是 $(0,1.8)$，用来代入求 $a$。",
          "at": [
            [
              1,
              "点 $P$ 的坐标为 $(0,1.8)$"
            ]
          ]
        },
        {
          "q": "到达最高点时，距出手点的水平距离是 $4$ 米，距水平地面的高度是 $3$ 米",
          "m": "直接给出抛物线的顶点坐标是 $(4,3)$，最适合设顶点式。",
          "at": [
            [
              1,
              "抛物线的顶点坐标为 $(4,3)$"
            ]
          ]
        },
        {
          "q": "达到 $10$ 米为满分",
          "m": "只需检验当 $x=10$ 时实心球是不是还没落地（即 $y\\ge 0$）。",
          "at": [
            [
              2,
              "把 $x=10$ 代入 $y=-\\dfrac{3}{40}(x-4)^2+3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求实心球运动路线所在抛物线的表达式",
          "m": "求出 $a$ 并写出完整的表达式。"
        },
        {
          "goal": true,
          "q": "判断该次练习小明同学能否得满分",
          "m": "通过计算得出结论并作答。"
        }
      ],
      "idea": "第（1）问由最高点 $(4,3)$ 设顶点式，代入 $P(0,1.8)$ 求 $a$；第（2）问把 $x=10$ 代入表达式，算出此时高度仍大于 $0$，说明球在 $10$ 米处还没落地，落地点在 $10$ 米右侧，从而能得满分。",
      "steps": [
        {
          "title": "（1）设顶点式并代入点 $P$ 求表达式",
          "work": [
            "由题意知，抛物线的顶点坐标为 $(4,3)$（图中蓝色虚线标出的最高点），点 $P$ 的坐标为 $(0,1.8)$",
            "设抛物线的表达式为 $y=a(x-4)^2+3$（$a\\ne 0$）",
            "把 $P(0,1.8)$ 代入，得 $a(0-4)^2+3=1.8$",
            "$16a+3=1.8$（计算 $(-4)^2=16$）",
            "$16a=1.8-3=-1.2$（移项）",
            "$a=-\\dfrac{1.2}{16}=-\\dfrac{12}{160}=-\\dfrac{3}{40}$（化为最简分数）",
            "$\\therefore$ 抛物线的表达式为 $y=-\\dfrac{3}{40}(x-4)^2+3$（展开写成一般式为 $y=-\\dfrac{3}{40}x^2+\\dfrac{3}{5}x+\\dfrac{9}{5}$）"
          ],
          "why": "题目直接告诉了最高点的坐标，设顶点式只需要求一个未知数 $a$，比设一般式简单得多。"
        },
        {
          "title": "（2）计算 $x=10$ 时的高度，判断能否满分",
          "work": [
            "把 $x=10$ 代入 $y=-\\dfrac{3}{40}(x-4)^2+3$",
            "$y=-\\dfrac{3}{40}\\times(10-4)^2+3$",
            "$=-\\dfrac{3}{40}\\times 36+3$",
            "$=-\\dfrac{27}{10}+3=-2.7+3=0.3$",
            "$\\because 0.3>0$，且在对称轴直线 $x=4$ 的右侧，$y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 当水平距离为 $10$ 米时，实心球仍在地面上方 $0.3$ 米处（图中红色虚线对应的点 $Q$），落地点 $M$ 的横坐标大于 $10$",
            "答：该次练习小明同学能得满分"
          ],
          "why": "直接代入 $x=10$ 算高度，不用解带根号的方程，一步就能看出球飞过了 $10$ 米。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "答：该次练习小明同学能得满分"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 167.19\"><line x1=\"24\" y1=\"124.65\" x2=\"416\" y2=\"124.65\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"76.97\" y1=\"143.19\" x2=\"76.97\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M416,124.65 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M76.97,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"76.97,76.97 78.68,75.96 80.39,74.96 82.1,73.97 83.81,73 85.52,72.05 87.23,71.12 88.94,70.2 90.65,69.3 92.36,68.41 94.06,67.55 95.77,66.69 97.48,65.86 99.19,65.04 100.9,64.24 102.61,63.45 104.32,62.68 106.03,61.93 107.74,61.19 109.45,60.47 111.16,59.77 112.86,59.09 114.57,58.42 116.28,57.76 117.99,57.13 119.7,56.51 121.41,55.9 123.12,55.32 124.83,54.74 126.54,54.19 128.25,53.65 129.96,53.13 131.67,52.63 133.37,52.14 135.08,51.67 136.79,51.21 138.5,50.78 140.21,50.35 141.92,49.95 143.63,49.56 145.34,49.19 147.05,48.83 148.76,48.49 150.47,48.17 152.17,47.87 153.88,47.58 155.59,47.3 157.3,47.05 159.01,46.81 160.72,46.58 162.43,46.38 164.14,46.19 165.85,46.01 167.56,45.86 169.27,45.72 170.98,45.59 172.68,45.49 174.39,45.39 176.1,45.32 177.81,45.26 179.52,45.22 181.23,45.2 182.94,45.19 184.65,45.2 186.36,45.22 188.07,45.26 189.78,45.32 191.48,45.4 193.19,45.49 194.9,45.6 196.61,45.72 198.32,45.86 200.03,46.02 201.74,46.19 203.45,46.38 205.16,46.59 206.87,46.81 208.58,47.05 210.29,47.31 211.99,47.58 213.7,47.87 215.41,48.18 217.12,48.5 218.83,48.84 220.54,49.2 222.25,49.57 223.96,49.96 225.67,50.36 227.38,50.79 229.09,51.22 230.79,51.68 232.5,52.15 234.21,52.64 235.92,53.14 237.63,53.67 239.34,54.2 241.05,54.76 242.76,55.33 244.47,55.92 246.18,56.52 247.89,57.14 249.6,57.78 251.3,58.43 253.01,59.1 254.72,59.79 256.43,60.49 258.14,61.21 259.85,61.95 261.56,62.7 263.27,63.47 264.98,64.26 266.69,65.06 268.4,65.88 270.1,66.71 271.81,67.57 273.52,68.43 275.23,69.32 276.94,70.22 278.65,71.14 280.36,72.07 282.07,73.03 283.78,73.99 285.49,74.98 287.2,75.98 288.91,77 290.61,78.03 292.32,79.08 294.03,80.15 295.74,81.23 297.45,82.33 299.16,83.45 300.87,84.58 302.58,85.73 304.29,86.9 306,88.08 307.71,89.28 309.41,90.5 311.12,91.73 312.83,92.98 314.54,94.25 316.25,95.53 317.96,96.83 319.67,98.14 321.38,99.47 323.09,100.82 324.8,102.19 326.51,103.57 328.22,104.97 329.92,106.38 331.63,107.81 333.34,109.26 335.05,110.73 336.76,112.21 338.47,113.7 340.18,115.22 341.89,116.75 343.6,118.3 345.31,119.86 347.02,121.44 348.73,123.04 350.43,124.65\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.92\" y1=\"124.65\" x2=\"182.92\" y2=\"45.19\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.92\" y1=\"121.65\" x2=\"182.92\" y2=\"127.65\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"341.84\" y1=\"124.65\" x2=\"341.84\" y2=\"116.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"341.84\" y1=\"121.65\" x2=\"341.84\" y2=\"127.65\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"412\" y=\"142.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"84.97\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"62.97\" y=\"140.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"182.92\" cy=\"45.19\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"166.92\" y=\"35.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">(4, 3)</text><text x=\"178.92\" y=\"140.65\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">4</text><circle cx=\"341.84\" cy=\"116.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"345.84\" y=\"104.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">Q(10, 0.3)</text><text x=\"337.84\" y=\"140.65\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">10</text><circle cx=\"76.97\" cy=\"76.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"17.5\" y=\"80.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">P(0, 1.8)</text><circle cx=\"350.43\" cy=\"124.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"356.43\" y=\"140.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text></svg>",
          "caption": "实心球运动路线：水平距离 $10$ 米处高度仍为 $0.3$ 米，落地点 $M$ 在 $10$ 米右侧",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "最高点 $(4,3)$ 到 $x$ 轴的垂线"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$x=10$ 时点 $Q(10,0.3)$ 仍在 $x$ 轴上方，说明 $OM>10$"
            }
          ]
        }
      ],
      "check": "另用求落地点横坐标检验：令 $y=0$，得 $-\\dfrac{3}{40}(x-4)^2+3=0$，即 $(x-4)^2=40$，取正根 $x=4+2\\sqrt{10}$。因为 $2\\sqrt{10}=\\sqrt{40}>\\sqrt{36}=6$，所以 $OM=4+2\\sqrt{10}>10$，能得满分，结论一致。",
      "pitfalls": [
        "求 $a$ 时把 $1.8-3$ 错算成正数 $1.2$，得出开口向上的抛物线，与实心球先升后降矛盾。",
        "把最高点的水平距离 $4$ 米直接乘 $2$ 当成落地点 $8$ 米，错判不能满分。出手点 $P$ 离地面 $1.8$ 米不在 $x$ 轴上，原点 $O$ 和落地点 $M$ 不关于 $x=4$ 对称。"
      ],
      "summary": "抛物线投掷类应用题：见最高点设顶点式，代入出手点求 $a$；判断是否达标时，把达标距离代入看高度是否仍大于 $0$ 最快捷。"
    },
    "23": {
      "answer": "（1）直线 $x=m$；（2）$m<-\\dfrac{1}{2}$ 或 $m>2$ 或 $m=0$；（3）$\\dfrac{1-\\sqrt{2}}{2}\\le m\\le\\dfrac{1+\\sqrt{2}}{2}$（若要求 $M$、$N$ 两点不重合，则还需 $m\\ne\\dfrac{1}{2}$）",
      "knowledge": [
        {
          "name": "抛物线的对称轴及与 $x$ 轴的交点",
          "content": "抛物线 $y=x^2-2mx=x(x-2m)$ 开口向上，对称轴为直线 $x=m$，与 $x$ 轴的交点坐标可以通过令 $y=0$ 因式分解直接求出，为 $(0,0)$ 和 $(2m,0)$。"
        },
        {
          "name": "抛物线与线段交点个数的分类讨论",
          "content": "判断抛物线与 $x$ 轴上某条线段只有一个交点时，既要考虑另一个交点落在线段外部的情况，也不能漏掉两个交点重合（相切于该线段上）的情况。"
        }
      ],
      "keys": [
        {
          "q": "抛物线 $y=x^2-2mx$",
          "m": "提取公因式得 $y=x(x-2m)$，可见抛物线无论 $m$ 取何值都经过原点 $(0,0)$，另一个与 $x$ 轴交点是 $(2m,0)$。",
          "at": [
            [
              1,
              "抛物线 $y=x^2-2mx$ 中，$a=1$，$b=-2m$"
            ],
            [
              2,
              "令 $y=0$，得 $x^2-2mx=0$"
            ]
          ]
        },
        {
          "q": "点 $A(-1,0)$，$B(4,0)$",
          "m": "线段 $AB$ 在 $x$ 轴上，横坐标范围是 $-1\\le x\\le 4$，原点 $(0,0)$ 已经在这条线段上。",
          "at": [
            [
              2,
              "$\\because$ 线段 $AB$ 在 $x$ 轴上，横坐标范围是 $-1\\le x\\le 4$"
            ]
          ]
        },
        {
          "q": "与线段 $AB$ 只有一个交点",
          "m": "原点 $(0,0)$ 已经占了一个交点，所以另一个交点 $(2m,0)$ 要么和 $(0,0)$ 重合，要么落在线段 $AB$ 外面。",
          "at": [
            [
              2,
              "要使抛物线与线段 $AB$ 只有一个交点"
            ]
          ]
        },
        {
          "q": "$M(1-m,y_1)$，$N(m,y_2)$",
          "m": "把 $x=1-m$ 和 $x=m$ 代入顶点式 $(x-m)^2-m^2$，能立刻消掉 $m^2$ 算出 $y_1-y_2$。",
          "at": [
            [
              3,
              "把 $x=1-m$ 和 $x=m$ 分别代入 $y=(x-m)^2-m^2$"
            ]
          ]
        },
        {
          "q": "$|y_1-y_2|\\le 2$",
          "m": "算出 $y_1-y_2=(1-2m)^2\\ge 0$ 后可直接去掉绝对值号，化为 $(1-2m)^2\\le 2$ 求解。",
          "at": [
            [
              3,
              "$\\therefore |y_1-y_2|=(1-2m)^2\\le 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出抛物线的对称轴",
          "m": "注意写上“直线”二字。"
        },
        {
          "goal": true,
          "q": "求 $m$ 的取值范围",
          "m": "分类写出重合和落在线段外部的全部情况。"
        },
        {
          "goal": true,
          "q": "直接写出 $m$ 的取值范围",
          "m": "解不等式 $(1-2m)^2\\le 2$。"
        }
      ],
      "idea": "第（1）问直接用对称轴公式。第（2）问把 $y=x^2-2mx$ 分解为 $x(x-2m)$，抓住原点 $(0,0)$ 恒在线段 $AB$ 上，分三种情况讨论另一个交点 $(2m,0)$ 的位置。第（3）问配方成顶点式代入两点，化简得 $y_1-y_2=(1-2m)^2$ 再解不等式。",
      "steps": [
        {
          "title": "（1）求抛物线的对称轴",
          "work": [
            "抛物线 $y=x^2-2mx$ 中，$a=1$，$b=-2m$",
            "$\\therefore$ 对称轴是直线 $x=-\\dfrac{-2m}{2\\times 1}=m$"
          ],
          "why": "对称轴是一条直线，写结论时要写成“直线 $x=m$”。"
        },
        {
          "title": "（2）找抛物线与 $x$ 轴的交点，分类求 $m$ 的范围",
          "work": [
            "令 $y=0$，得 $x^2-2mx=0$",
            "$x(x-2m)=0$（提公因式）",
            "解得 $x_1=0$，$x_2=2m$",
            "$\\therefore$ 抛物线与 $x$ 轴的交点为 $O(0,0)$ 和 $(2m,0)$",
            "$\\because$ 线段 $AB$ 在 $x$ 轴上，横坐标范围是 $-1\\le x\\le 4$（图中橙色加粗线段），而 $0$ 满足 $-1\\le 0\\le 4$",
            "$\\therefore$ 抛物线恒经过线段 $AB$ 上的点 $O(0,0)$",
            "要使抛物线与线段 $AB$ 只有一个交点，另一个交点 $(2m,0)$ 只能有以下三种情况：",
            "① 两交点重合于原点 $O$（图中绿色曲线）：$2m=0$，解得 $m=0$",
            "② 点 $(2m,0)$ 在点 $A(-1,0)$ 的左侧（图中红色虚线）：$2m<-1$，解得 $m<-\\dfrac{1}{2}$",
            "③ 点 $(2m,0)$ 在点 $B(4,0)$ 的右侧（图中蓝色虚线）：$2m>4$，解得 $m>2$",
            "检查端点：当 $m=-\\dfrac{1}{2}$ 时交点为 $A(-1,0)$ 和 $O(0,0)$（两个交点）；当 $m=2$ 时交点为 $O(0,0)$ 和 $B(4,0)$（两个交点），均不合要求",
            "综上，$m$ 的取值范围是 $m<-\\dfrac{1}{2}$ 或 $m>2$ 或 $m=0$"
          ],
          "why": "线段 $AB$ 就在 $x$ 轴上，求出抛物线与 $x$ 轴的两个交点后，问题就变成看 $(2m,0)$ 落在哪里，非常清楚。"
        },
        {
          "title": "（3）化简 $|y_1-y_2|\\le 2$，解出 $m$ 的范围",
          "work": [
            "把 $y=x^2-2mx$ 配方，得 $y=(x-m)^2-m^2$",
            "把 $x=1-m$ 和 $x=m$ 分别代入 $y=(x-m)^2-m^2$",
            "$y_1=(1-m-m)^2-m^2=(1-2m)^2-m^2$",
            "$y_2=(m-m)^2-m^2=-m^2$",
            "$\\therefore y_1-y_2=(1-2m)^2-m^2-(-m^2)=(1-2m)^2$",
            "$\\because (1-2m)^2\\ge 0$，$\\therefore |y_1-y_2|=(1-2m)^2\\le 2$",
            "$-\\sqrt{2}\\le 1-2m\\le\\sqrt{2}$（平方不大于 $2$ 的数在 $-\\sqrt{2}$ 和 $\\sqrt{2}$ 之间）",
            "$-1-\\sqrt{2}\\le -2m\\le -1+\\sqrt{2}$（三边同时减 $1$）",
            "$\\dfrac{1-\\sqrt{2}}{2}\\le m\\le\\dfrac{1+\\sqrt{2}}{2}$（三边同时除以 $-2$，不等号方向改变）",
            "说明：当 $m=\\dfrac{1}{2}$ 时，$1-m=m=\\dfrac{1}{2}$，此时点 $M$ 与点 $N$ 重合；若默认题中“两点”表示两个不同的点，则还需排除 $m=\\dfrac{1}{2}$"
          ],
          "why": "注意到点 $N$ 的横坐标 $m$ 正好是对称轴，用顶点式代入就能把 $-m^2$ 整块消掉，不用展开成复杂多项式。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\dfrac{1-\\sqrt{2}}{2}\\le m\\le\\dfrac{1+\\sqrt{2}}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 379.57\"><line x1=\"24\" y1=\"145.3\" x2=\"396\" y2=\"145.3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"153.39\" y1=\"355.57\" x2=\"153.39\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,145.3 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M153.39,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"112.96\" y1=\"145.3\" x2=\"315.13\" y2=\"145.3\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"84.65,28.45 85.51,31.35 86.37,34.22 87.23,37.05 88.09,39.84 88.95,42.6 89.81,45.32 90.67,48 91.53,50.65 92.39,53.26 93.24,55.84 94.1,58.37 94.96,60.88 95.82,63.34 96.68,65.77 97.54,68.16 98.4,70.52 99.26,72.84 100.12,75.12 100.98,77.36 101.84,79.57 102.7,81.75 103.56,83.88 104.41,85.98 105.27,88.04 106.13,90.07 106.99,92.06 107.85,94.02 108.71,95.93 109.57,97.81 110.43,99.66 111.29,101.46 112.15,103.24 113.01,104.97 113.87,106.67 114.73,108.33 115.58,109.96 116.44,111.54 117.3,113.1 118.16,114.61 119.02,116.09 119.88,117.53 120.74,118.94 121.6,120.31 122.46,121.64 123.32,122.94 124.18,124.2 125.04,125.42 125.9,126.61 126.75,127.76 127.61,128.87 128.47,129.95 129.33,130.99 130.19,131.99 131.05,132.96 131.91,133.89 132.77,134.79 133.63,135.65 134.49,136.47 135.35,137.25 136.21,138 137.07,138.71 137.93,139.39 138.78,140.03 139.64,140.63 140.5,141.2 141.36,141.73 142.22,142.22 143.08,142.68 143.94,143.1 144.8,143.48 145.66,143.83 146.52,144.14 147.38,144.41 148.24,144.65 149.1,144.85 149.95,145.01 150.81,145.14 151.67,145.23 152.53,145.29 153.39,145.3 154.25,145.29 155.11,145.23 155.97,145.14 156.83,145.01 157.69,144.85 158.55,144.65 159.41,144.41 160.27,144.14 161.12,143.83 161.98,143.48 162.84,143.1 163.7,142.68 164.56,142.22 165.42,141.73 166.28,141.2 167.14,140.63 168,140.03 168.86,139.39 169.72,138.71 170.58,138 171.44,137.25 172.29,136.47 173.15,135.65 174.01,134.79 174.87,133.89 175.73,132.96 176.59,131.99 177.45,130.99 178.31,129.95 179.17,128.87 180.03,127.76 180.89,126.61 181.75,125.42 182.61,124.2 183.46,122.94 184.32,121.64 185.18,120.31 186.04,118.94 186.9,117.53 187.76,116.09 188.62,114.61 189.48,113.1 190.34,111.54 191.2,109.96 192.06,108.33 192.92,106.67 193.78,104.97 194.63,103.24 195.49,101.46 196.35,99.66 197.21,97.81 198.07,95.93 198.93,94.02 199.79,92.06 200.65,90.07 201.51,88.04 202.37,85.98 203.23,83.88 204.09,81.75 204.95,79.57 205.8,77.36 206.66,75.12 207.52,72.84 208.38,70.52 209.24,68.16 210.1,65.77 210.96,63.34 211.82,60.88 212.68,58.37 213.54,55.84 214.4,53.26 215.26,50.65 216.12,48 216.98,45.32 217.83,42.6 218.69,39.84 219.55,37.05 220.41,34.22 221.27,31.35 222.13,28.45\" stroke=\"#16a34a\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"34.11,31.99 35.09,35.81 36.08,39.58 37.07,43.3 38.05,46.98 39.04,50.6 40.02,54.18 41.01,57.72 41.99,61.2 42.98,64.63 43.96,68.02 44.95,71.36 45.94,74.65 46.92,77.9 47.91,81.09 48.89,84.24 49.88,87.34 50.86,90.39 51.85,93.39 52.84,96.35 53.82,99.25 54.81,102.11 55.79,104.92 56.78,107.69 57.76,110.4 58.75,113.07 59.73,115.69 60.72,118.26 61.71,120.78 62.69,123.25 63.68,125.68 64.66,128.06 65.65,130.39 66.63,132.67 67.62,134.9 68.6,137.09 69.59,139.23 70.58,141.32 71.56,143.36 72.55,145.35 73.53,147.3 74.52,149.2 75.5,151.05 76.49,152.85 77.48,154.6 78.46,156.31 79.45,157.97 80.43,159.58 81.42,161.14 82.4,162.65 83.39,164.12 84.37,165.53 85.36,166.9 86.35,168.23 87.33,169.5 88.32,170.72 89.3,171.9 90.29,173.03 91.27,174.11 92.26,175.14 93.24,176.13 94.23,177.07 95.22,177.96 96.2,178.8 97.19,179.59 98.17,180.33 99.16,181.03 100.14,181.68 101.13,182.28 102.11,182.83 103.1,183.34 104.09,183.79 105.07,184.2 106.06,184.56 107.04,184.87 108.03,185.14 109.01,185.35 110,185.52 110.99,185.64 111.97,185.72 112.96,185.74 113.94,185.72 114.93,185.64 115.91,185.52 116.9,185.35 117.88,185.14 118.87,184.87 119.86,184.56 120.84,184.2 121.83,183.79 122.81,183.34 123.8,182.83 124.78,182.28 125.77,181.68 126.75,181.03 127.74,180.33 128.73,179.59 129.71,178.8 130.7,177.96 131.68,177.07 132.67,176.13 133.65,175.14 134.64,174.11 135.63,173.03 136.61,171.9 137.6,170.72 138.58,169.5 139.57,168.23 140.55,166.9 141.54,165.53 142.52,164.12 143.51,162.65 144.5,161.14 145.48,159.58 146.47,157.97 147.45,156.31 148.44,154.6 149.42,152.85 150.41,151.05 151.39,149.2 152.38,147.3 153.37,145.35 154.35,143.36 155.34,141.32 156.32,139.23 157.31,137.09 158.29,134.9 159.28,132.67 160.27,130.39 161.25,128.06 162.24,125.68 163.22,123.25 164.21,120.78 165.19,118.26 166.18,115.69 167.16,113.07 168.15,110.4 169.14,107.69 170.12,104.92 171.11,102.11 172.09,99.25 173.08,96.35 174.06,93.39 175.05,90.39 176.03,87.34 177.02,84.24 178.01,81.09 178.99,77.9 179.98,74.65 180.96,71.36 181.95,68.02 182.93,64.63 183.92,61.2 184.91,57.72 185.89,54.18 186.88,50.6 187.86,46.98 188.85,43.3 189.83,39.58 190.82,35.81 191.8,31.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"129.94,28.51 131.34,36.28 132.75,43.94 134.15,51.51 135.56,58.98 136.96,66.35 138.37,73.63 139.77,80.81 141.18,87.89 142.59,94.87 143.99,101.75 145.4,108.54 146.8,115.23 148.21,121.82 149.61,128.32 151.02,134.71 152.42,141.01 153.83,147.21 155.23,153.32 156.64,159.32 158.04,165.23 159.45,171.04 160.85,176.75 162.26,182.37 163.66,187.89 165.07,193.31 166.47,198.63 167.88,203.85 169.28,208.98 170.69,214.01 172.09,218.94 173.5,223.77 174.9,228.51 176.31,233.15 177.71,237.69 179.12,242.13 180.52,246.48 181.93,250.73 183.33,254.88 184.74,258.93 186.14,262.88 187.55,266.74 188.95,270.5 190.36,274.16 191.76,277.73 193.17,281.19 194.57,284.56 195.98,287.84 197.38,291.01 198.79,294.09 200.19,297.06 201.6,299.94 203,302.73 204.41,305.41 205.82,308 207.22,310.49 208.63,312.88 210.03,315.18 211.44,317.38 212.84,319.48 214.25,321.48 215.65,323.38 217.06,325.19 218.46,326.9 219.87,328.51 221.27,330.02 222.68,331.44 224.08,332.76 225.49,333.98 226.89,335.1 228.3,336.13 229.7,337.05 231.11,337.88 232.51,338.62 233.92,339.25 235.32,339.79 236.73,340.23 238.13,340.57 239.54,340.81 240.94,340.96 242.35,341.01 243.75,340.96 245.16,340.81 246.56,340.57 247.97,340.23 249.37,339.79 250.78,339.25 252.18,338.62 253.59,337.88 254.99,337.05 256.4,336.13 257.8,335.1 259.21,333.98 260.61,332.76 262.02,331.44 263.42,330.02 264.83,328.51 266.23,326.9 267.64,325.19 269.04,323.38 270.45,321.48 271.86,319.48 273.26,317.38 274.67,315.18 276.07,312.88 277.48,310.49 278.88,308 280.29,305.41 281.69,302.73 283.1,299.94 284.5,297.06 285.91,294.09 287.31,291.01 288.72,287.84 290.12,284.56 291.53,281.19 292.93,277.73 294.34,274.16 295.74,270.5 297.15,266.74 298.55,262.88 299.96,258.93 301.36,254.88 302.77,250.73 304.17,246.48 305.58,242.13 306.98,237.69 308.39,233.15 309.79,228.51 311.2,223.77 312.6,218.94 314.01,214.01 315.41,208.98 316.82,203.85 318.22,198.63 319.63,193.31 321.03,187.89 322.44,182.37 323.84,176.75 325.25,171.04 326.65,165.23 328.06,159.32 329.46,153.32 330.87,147.21 332.27,141.01 333.68,134.71 335.09,128.32 336.49,121.82 337.9,115.23 339.3,108.54 340.71,101.75 342.11,94.87 343.52,87.89 344.92,80.81 346.33,73.63 347.73,66.35 349.14,58.98 350.54,51.51 351.95,43.94 353.35,36.28 354.76,28.51\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"163.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"161.39\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"163.39\" y=\"163.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"112.96\" cy=\"145.3\" r=\"2.4\" fill=\"#f59e0b\"/><text x=\"90.96\" y=\"163.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#f59e0b\">A(-1,0)</text><circle cx=\"315.13\" cy=\"145.3\" r=\"2.4\" fill=\"#f59e0b\"/><text x=\"279.13\" y=\"163.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#f59e0b\">B(4,0)</text><circle cx=\"153.39\" cy=\"145.3\" r=\"3.2\" fill=\"#16a34a\"/><circle cx=\"72.52\" cy=\"145.3\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"44.52\" y=\"137.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">2m</text><circle cx=\"331.3\" cy=\"145.3\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"339.3\" y=\"137.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">2m</text></svg>",
          "caption": "抛物线恒过线段 $AB$ 上的原点 $O$，另一个交点 $(2m,0)$ 与 $O$ 重合或落在线段 $AB$ 外部",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "solid",
              "label": "线段 $AB$（$-1\\le x\\le 4$）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "情况一：$m=0$，两交点重合于原点 $O$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况二：$m<-\\frac{1}{2}$，另一交点 $(2m,0)$ 在点 $A$ 左侧"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况三：$m>2$，另一交点 $(2m,0)$ 在点 $B$ 右侧"
            }
          ]
        }
      ],
      "check": "检验第（3）问端点：取 $m=\\dfrac{1+\\sqrt{2}}{2}$，则 $1-2m=-\\sqrt{2}$，$(1-2m)^2=2$，恰好 $|y_1-y_2|=2$；取 $m=0$，得 $M(1,1)$、$N(0,0)$，$|1-0|=1\\le 2$，且 $0$ 在 $\\dfrac{1-\\sqrt{2}}{2}\\approx -0.21$ 与 $\\dfrac{1+\\sqrt{2}}{2}\\approx 1.21$ 之间，正确。",
      "pitfalls": [
        "第（2）问最容易漏掉 $m=0$ 这一种重合情况，只写出 $m<-\\dfrac{1}{2}$ 或 $m>2$。",
        "第（2）问误把端点 $m=-\\dfrac{1}{2}$ 或 $m=2$ 加上等号；加上等号后，抛物线同时经过原点和端点，与线段 $AB$ 有两个交点。",
        "第（3）问在不等式两边同时除以 $-2$ 时忘记把不等号反向。"
      ],
      "summary": "含参抛物线与 $x$ 轴上线段交点问题：先因式分解找与 $x$ 轴交点，判断定交点是否在线段上，再分“重合”与“落在两端外侧”讨论。"
    },
    "24": {
      "answer": "（1）$\\sqrt{2}$；（2）$\\dfrac{3}{4}$；（3）$\\dfrac{5}{2}a$",
      "knowledge": [
        {
          "name": "相似多边形的性质",
          "content": "相似多边形的对应边成比例。按矩形顶点顺序 $HGBC\\sim ABCD$ 对齐较长边与较短边，就能列出边长比方程。"
        },
        {
          "name": "折叠的性质与勾股定理",
          "content": "折叠前后对应边相等、对应角相等，且折痕垂直平分对应点的连线。已知直角三角形两条边的关系求边长时，设一条边为未知数并用勾股定理列方程。"
        },
        {
          "name": "角平分线的性质与等腰直角三角形",
          "content": "角平分线上的点到角两边的距离相等。直角三角形中有一个 $45^\\circ$ 角时，它是等腰直角三角形，斜边等于直角边的 $\\sqrt{2}$ 倍。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $HGBC\\sim$ 矩形 $ABCD$",
          "m": "对应边成比例：$\\dfrac{HG}{AB}=\\dfrac{GB}{BC}$，其中 $HG=AD$、$GB=\\dfrac{1}{2}AB$，可以直接解出长与宽的比。",
          "at": [
            [
              1,
              "$\\because$ 矩形 $HGBC\\sim$ 矩形 $ABCD$"
            ]
          ]
        },
        {
          "q": "使点 $B$ 落在 $CD$ 边上的点 $H$ 处",
          "m": "点 $H$ 是 $CD$ 中点，折叠后折痕 $FM$ 垂直平分 $BH$，且 $FH=FB$。",
          "at": [
            [
              2,
              "$\\because$ 折叠使点 $B$ 落在 $H$ 处，折痕为 $FM$"
            ]
          ]
        },
        {
          "q": "使点 $B$ 落在边 $CD$ 上的点 $B'$ 处，折痕为 $AN$",
          "m": "得到 $AB'=AB=\\sqrt{2}AD$，在 $\\text{Rt}\\triangle ADB'$ 中立刻算出 $DB'=AD$，进而出现 $45^\\circ$ 和 $22.5^\\circ$ 角，且 $AN\\perp BB'$。",
          "at": [
            [
              4,
              "$\\because$ 折叠使点 $B$ 落在 $CD$ 上的点 $B'$ 处，折痕为 $AN$"
            ]
          ]
        },
        {
          "q": "将 $\\triangle BCB'$ 沿 $BB'$ 翻折，得到 $\\triangle BC'B'$，发现点 $C'$ 恰好落在线段 $AB'$ 上",
          "m": "翻折后 $\\angle BC'B'=\\angle C=90^\\circ$，所以 $BC'\\perp AB'$，$\\triangle AC'B$ 也是等腰直角三角形。",
          "at": [
            [
              4,
              "$\\because\\triangle BC'B'$ 由 $\\triangle BCB'$ 沿 $BB'$ 翻折得到"
            ]
          ]
        },
        {
          "q": "$AP^2-PQ^2=20a$（$a>0$）",
          "m": "利用 $\\text{Rt}\\triangle APB$ 和 $\\text{Rt}\\triangle QPB$ 共用直角边 $BP$，把 $AP^2-PQ^2$ 换成 $AB^2-BQ^2$。",
          "at": [
            [
              6,
              "在 $\\text{Rt}\\triangle APB$ 和 $\\text{Rt}\\triangle QPB$ 中"
            ]
          ]
        },
        {
          "goal": true,
          "q": "较长边 $CD$ 与较短边 $AD$ 的比值",
          "m": "设较短边为 $s$，由相似比求出 $\\dfrac{CD}{AD}$。"
        },
        {
          "goal": true,
          "q": "求 $\\frac{FM}{AC}$ 的值",
          "m": "在第一幅图中先求 $BF$，再证相似求 $BM$，最后算 $FM$ 与 $AC$ 的比。"
        },
        {
          "goal": true,
          "q": "写出 $\\triangle AC'Q$ 的面积",
          "m": "把 $AP^2-PQ^2$ 和 $S_{\\triangle AC'Q}$ 都用 $s^2$ 表示，消去 $s^2$ 得含 $a$ 的代数式。"
        }
      ],
      "idea": "第（1）问由矩形相似列比例式求出长宽比 $\\sqrt{2}$。第（2）问连接 $BH$、$FH$，先在 $\\text{Rt}\\triangle FCH$ 中用勾股定理算出 $BF=\\dfrac{3}{4}BC$，再证 $\\triangle MBF\\sim\\triangle BCH$ 算出 $BM=\\dfrac{3}{4}BA$，即得 $\\dfrac{FM}{AC}=\\dfrac{3}{4}$。第（3）问先利用两次翻折证出等腰直角 $\\triangle AC'B$ 和 $AN\\perp BB'$，作 $QT\\perp AB$ 求出 $C'Q$ 与 $BQ$，最后用 $AP^2-PQ^2=AB^2-BQ^2$ 建立与 $\\triangle AC'Q$ 面积的倍数关系。",
      "steps": [
        {
          "title": "（1）由相似矩形求长与宽的比",
          "work": [
            "设 $A4$ 纸较短边 $AD=BC=s$（$s>0$），较长边 $CD=AB=ks$（$k>1$）",
            "$\\because HG$ 是矩形 $ABCD$ 的对称轴，点 $H$、$G$ 分别是 $CD$、$AB$ 的中点",
            "$\\therefore HG=BC=s$，$GB=HC=\\dfrac{1}{2}AB=\\dfrac{k}{2}s$",
            "$\\because$ 矩形 $HGBC\\sim$ 矩形 $ABCD$",
            "$\\therefore\\dfrac{HG}{AB}=\\dfrac{GB}{BC}$（相似多边形的对应边成比例）",
            "$\\dfrac{s}{ks}=\\dfrac{\\frac{k}{2}s}{s}$，化简得 $\\dfrac{1}{k}=\\dfrac{k}{2}$",
            "$k^2=2$（交叉相乘）",
            "$\\because k>1$，$\\therefore k=\\sqrt{2}$，即 $\\dfrac{CD}{AD}=\\sqrt{2}$"
          ],
          "why": "把较短边设成 $s$、较长边设成 $ks$，代入相似比后 $s$ 自动消掉，立刻解出 $k$。"
        },
        {
          "title": "（2）连接 $FH$、$BH$，在 $\\text{Rt}\\triangle FCH$ 中求 $BF$",
          "work": [
            "在第一幅图解中，连接 $BH$、$FH$，设 $FM$ 与 $BH$ 交于点 $K$（图中红色虚线）",
            "由第（1）问设 $AD=BC=s$，则 $AB=CD=\\sqrt{2}s$，$CH=\\dfrac{1}{2}CD=\\dfrac{\\sqrt{2}}{2}s$",
            "$\\because$ 折叠使点 $B$ 落在 $H$ 处，折痕为 $FM$（不妨设点 $F$ 在 $BC$ 上，点 $M$ 在 $AB$ 上）",
            "$\\therefore FH=FB$，$FM\\perp BH$（折叠的性质：对应线段相等，折痕垂直平分对应点连线）",
            "设 $BF=x$，则 $FH=x$，$CF=BC-BF=s-x$",
            "在 $\\text{Rt}\\triangle FCH$ 中（图中橙色三角形），$CF^2+CH^2=FH^2$（勾股定理）",
            "$(s-x)^2+\\left(\\dfrac{\\sqrt{2}}{2}s\\right)^2=x^2$",
            "$s^2-2sx+x^2+\\dfrac{1}{2}s^2=x^2$（展开括号）",
            "$2sx=\\dfrac{3}{2}s^2$（移项、合并同类项）",
            "$x=\\dfrac{3}{4}s$，即 $BF=\\dfrac{3}{4}s$（两边都除以 $2s$）"
          ],
          "why": "折叠把 $BF$ 转移成 $FH$，正好把未知数 $BF$ 装进直角三角形 $FCH$ 里用勾股定理求出来。"
        },
        {
          "title": "（2）证 $\\triangle MBF\\sim\\triangle BCH$，求 $\\dfrac{FM}{AC}$",
          "work": [
            "$\\because FM\\perp BH$，$\\therefore\\angle BKF=90^\\circ$",
            "在 $\\text{Rt}\\triangle BKF$ 中，$\\angle BFM+\\angle KBF=90^\\circ$（直角三角形的两个锐角互余）",
            "在 $\\text{Rt}\\triangle BCH$ 中，$\\angle CHB+\\angle KBF=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle BFM=\\angle CHB$（同角的余角相等，图中绿色弧线）",
            "又 $\\because\\angle MBF=\\angle BCH=90^\\circ$（矩形的四个角都是直角）",
            "$\\therefore\\triangle MBF\\sim\\triangle BCH$（两角分别相等的两个三角形相似，图中蓝色三角形与 $\\triangle BCH$）",
            "$\\therefore\\dfrac{BM}{BC}=\\dfrac{BF}{CH}$（相似三角形的对应边成比例）",
            "$\\dfrac{BM}{s}=\\dfrac{\\frac{3}{4}s}{\\frac{\\sqrt{2}}{2}s}=\\dfrac{3}{2\\sqrt{2}}=\\dfrac{3\\sqrt{2}}{4}$",
            "$\\therefore BM=\\dfrac{3\\sqrt{2}}{4}s=\\dfrac{3}{4}BA$（$\\because BA=\\sqrt{2}s$）",
            "$\\because\\dfrac{BM}{BA}=\\dfrac{3}{4}$，$\\dfrac{BF}{BC}=\\dfrac{3}{4}$，且 $\\angle MBF=\\angle ABC=90^\\circ$",
            "$\\therefore\\triangle MBF\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\dfrac{FM}{AC}=\\dfrac{BF}{BC}=\\dfrac{3}{4}$（相似三角形的对应边成比例）"
          ],
          "why": "求 $\\dfrac{FM}{AC}$ 时发现 $BM$ 与 $BF$ 分别正好是 $BA$ 和 $BC$ 的 $\\dfrac{3}{4}$，证出 $\\triangle MBF\\sim\\triangle ABC$ 后直接得到比值 $\\dfrac{3}{4}$。"
        },
        {
          "title": "（3）由两次翻折找出等腰直角 $\\triangle AC'B$ 与直角 $\\angle APB$",
          "work": [
            "在第二幅图解中，仍设 $AD=BC=s$，$AB=CD=\\sqrt{2}s$",
            "$\\because$ 折叠使点 $B$ 落在 $CD$ 上的点 $B'$ 处，折痕为 $AN$",
            "$\\therefore AB'=AB=\\sqrt{2}s$，$\\angle BAN=\\angle B'AN$，$AN\\perp BB'$（折痕垂直平分对应点连线，故 $\\angle APB=90^\\circ$）",
            "在 $\\text{Rt}\\triangle ADB'$ 中，$DB'=\\sqrt{AB'^2-AD^2}=\\sqrt{2s^2-s^2}=s=AD$（勾股定理）",
            "$\\therefore\\triangle ADB'$ 是等腰直角三角形，$\\angle DAB'=45^\\circ$",
            "$\\therefore\\angle BAB'=90^\\circ-45^\\circ=45^\\circ$，$\\angle BAN=\\angle B'AN=22.5^\\circ$",
            "$\\because\\triangle BC'B'$ 由 $\\triangle BCB'$ 沿 $BB'$ 翻折得到，点 $C'$ 落在线段 $AB'$ 上",
            "$\\therefore BC'=BC=s$，$\\angle BC'B'=\\angle C=90^\\circ$，$\\therefore\\angle AC'B=180^\\circ-90^\\circ=90^\\circ$（邻补角互补）",
            "在 $\\text{Rt}\\triangle AC'B$ 中，$\\angle BAC'=45^\\circ$，$\\therefore\\angle ABC'=90^\\circ-45^\\circ=45^\\circ$",
            "$\\therefore AC'=BC'=s$（等角对等边）"
          ],
          "why": "$A4$ 纸的边长比 $\\sqrt{2}:1$ 让 $AB'$ 恰好等于 $\\sqrt{2}AD$，从而连续触发两个等腰直角三角形 $\\triangle ADB'$ 和 $\\triangle AC'B$。"
        },
        {
          "title": "（3）作辅助垂线 $QT\\perp AB$，用 $s$ 表示 $C'Q$ 和 $BQ$",
          "work": [
            "过点 $Q$ 作 $QT\\perp AB$ 于点 $T$（第二幅图解中红色虚线）",
            "$\\because AQ$ 平分 $\\angle C'AB$，$QC'\\perp AC'$（点 $Q$ 在线段 $BC'$ 上，且 $BC'\\perp AC'$），$QT\\perp AB$",
            "$\\therefore QT=QC'$（角平分线上的点到角两边的距离相等）",
            "在 $\\text{Rt}\\triangle ATQ$ 和 $\\text{Rt}\\triangle AC'Q$ 中，$AQ=AQ$，$QT=QC'$",
            "$\\therefore\\text{Rt}\\triangle ATQ\\cong\\text{Rt}\\triangle AC'Q$（HL）",
            "$\\therefore AT=AC'=s$（全等三角形的对应边相等）",
            "$\\therefore BT=AB-AT=\\sqrt{2}s-s=(\\sqrt{2}-1)s$",
            "在 $\\text{Rt}\\triangle QTB$ 中（图中蓝色三角形），$\\angle QBT=45^\\circ$",
            "$\\therefore\\triangle QTB$ 是等腰直角三角形，$QT=BT=(\\sqrt{2}-1)s$，$BQ=\\sqrt{2}BT=\\sqrt{2}(\\sqrt{2}-1)s=(2-\\sqrt{2})s$",
            "$\\therefore C'Q=QT=(\\sqrt{2}-1)s$"
          ],
          "why": "要求 $C'Q$ 和 $BQ$ 的长，看到 $AQ$ 是 $\\angle C'AB$ 的平分线且 $QC'\\perp AC'$，向另一边 $AB$ 作垂线 $QT$ 是最直接的办法。"
        },
        {
          "title": "（3）用勾股定理转化 $AP^2-PQ^2$，求出 $\\triangle AC'Q$ 的面积",
          "work": [
            "在 $\\text{Rt}\\triangle APB$ 和 $\\text{Rt}\\triangle QPB$ 中，$\\angle APB=\\angle QPB=90^\\circ$",
            "由勾股定理得 $AP^2=AB^2-BP^2$，$PQ^2=BQ^2-BP^2$",
            "两式相减，得 $AP^2-PQ^2=(AB^2-BP^2)-(BQ^2-BP^2)=AB^2-BQ^2$",
            "$\\because AB=\\sqrt{2}s$，$BQ=(2-\\sqrt{2})s$",
            "$\\therefore AB^2-BQ^2=2s^2-(4-4\\sqrt{2}+2)s^2=2s^2-(6-4\\sqrt{2})s^2=(4\\sqrt{2}-4)s^2=4(\\sqrt{2}-1)s^2$",
            "$\\because AP^2-PQ^2=20a$，$\\therefore 4(\\sqrt{2}-1)s^2=20a$",
            "$\\therefore (\\sqrt{2}-1)s^2=5a$（两边都除以 $4$）",
            "在 $\\text{Rt}\\triangle AC'Q$ 中（图中橙色三角形），$\\angle AC'Q=90^\\circ$",
            "$S_{\\triangle AC'Q}=\\dfrac{1}{2}AC'\\cdot C'Q=\\dfrac{1}{2}\\cdot s\\cdot(\\sqrt{2}-1)s=\\dfrac{1}{2}(\\sqrt{2}-1)s^2$",
            "$=\\dfrac{1}{2}\\times 5a=\\dfrac{5}{2}a$（整体代入 $(\\sqrt{2}-1)s^2=5a$）"
          ],
          "why": "直接算 $AP$ 和 $PQ$ 会出现双重根号，但它们同在以 $BP$ 为公共直角边的两个直角三角形里，平方相减正好把 $BP^2$ 消掉，变成 $AB^2-BQ^2$。"
        }
      ],
      "crux": 6,
      "end": [
        6,
        "$=\\dfrac{1}{2}\\times 5a=\\dfrac{5}{2}a$（整体代入 $(\\sqrt{2}-1)s^2=5a$）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 326.29\"><polygon points=\"347.09,214.29 347.09,265.43 202.44,265.43\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"130.12,60.87 347.09,60.87 347.09,214.29\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"57.8,60.87 347.09,60.87 347.09,265.43 57.8,265.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"202.44\" y1=\"60.87\" x2=\"202.44\" y2=\"265.43\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.8\" y1=\"60.87\" x2=\"347.09\" y2=\"265.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.09\" y1=\"214.29\" x2=\"130.12\" y2=\"60.87\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.09\" y1=\"60.87\" x2=\"202.44\" y2=\"265.43\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.09\" y1=\"214.29\" x2=\"202.44\" y2=\"265.43\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"268.23,158.53 272.85,152 279.38,156.61\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"339.09,60.87 339.09,68.87 347.09,68.87\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"347.09,257.43 339.09,257.43 339.09,265.43\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M332.39,203.89 A18,18 0 0,1 347.09,196.29\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M212.84,250.73 A18,18 0 0,1 220.44,265.43\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"41.8\" y=\"56.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"354.09\" y=\"56.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"354.09\" y=\"279.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"41.8\" y=\"279.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"197.44\" y=\"52.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"197.44\" y=\"283.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"124.12\" y=\"52.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"355.09\" y=\"218.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"274.77\" cy=\"163.15\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"271.77\" y=\"183.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text></svg>",
          "caption": "第（1）（2）问精确图：连接 $BH$、$FH$，折痕 $FM$ 垂直平分 $BH$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $BH$、$FH$ 及垂足 $K$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle FCH$（用勾股定理求 $BF$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle MBF$（与 $\\triangle BCH$ 相似）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的角 $\\angle BFM=\\angle CHB$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 334.48\"><polygon points=\"58.57,63.8 206.34,211.57 267.55,150.36\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"267.55,150.36 267.55,63.8 354.11,63.8\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"58.57,63.8 354.11,63.8 354.11,272.78 58.57,272.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.57\" y1=\"63.8\" x2=\"354.11\" y2=\"186.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.57\" y1=\"63.8\" x2=\"267.55\" y2=\"272.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"354.11\" y1=\"63.8\" x2=\"267.55\" y2=\"272.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"354.11\" y1=\"63.8\" x2=\"206.34\" y2=\"211.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"267.55\" y1=\"150.36\" x2=\"267.55\" y2=\"63.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200.69,205.91 206.34,200.25 212,205.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"303.44,165.22 306.5,157.83 313.89,160.9\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"267.55,71.8 275.55,71.8 275.55,63.8\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"42.57\" y=\"59.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"361.11\" y=\"59.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"361.11\" y=\"286.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"42.57\" y=\"286.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"263.55\" y=\"290.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B'</text><text x=\"362.11\" y=\"190.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"206.34\" cy=\"211.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184.34\" y=\"223.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C'</text><circle cx=\"267.55\" cy=\"150.36\" r=\"2.4\" fill=\"#f59e0b\"/><text x=\"267.55\" y=\"171.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#f59e0b\">Q</text><circle cx=\"310.83\" cy=\"168.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.83\" y=\"163.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"267.55\" cy=\"63.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"262.55\" y=\"55.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">T</text></svg>",
          "caption": "第（3）问精确图：过点 $Q$ 作 $QT\\perp AB$ 于点 $T$，由全等和等腰直角三角形求 $C'Q$ 与 $BQ$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线 $QT\\perp AB$，垂足为点 $T$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "所求面积的 $\\text{Rt}\\triangle AC'Q$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等腰直角三角形 $QTB$（$QT=BT=C'Q$）"
            }
          ]
        }
      ],
      "check": "第（2）问另用勾股定理检验：$FM=\\sqrt{BF^2+BM^2}=\\sqrt{\\dfrac{9}{16}s^2+\\dfrac{18}{16}s^2}=\\dfrac{3\\sqrt{3}}{4}s$，$AC=\\sqrt{AB^2+BC^2}=\\sqrt{2s^2+s^2}=\\sqrt{3}s$，故 $\\dfrac{FM}{AC}=\\dfrac{3}{4}$，一致。",
      "pitfalls": [
        "第（2）问误把 $\\triangle MBF$ 与 $\\triangle FCH$ 当成全等，或者算 $CH$ 时忘了除以 $2$。",
        "第（3）问硬算 $AP$ 和 $PQ$ 的长度，掉进复杂根式里；看到共直角边 $BP$ 时，要用平方差消去 $BP^2$。"
      ],
      "summary": "折叠压轴题：先由折痕垂直平分连线找直角和等边，遇角平分线配直角就向另一边作垂线，遇平方差 $AP^2-PQ^2$ 优先寻找共用直角边用勾股定理相减消元。",
      "stemIssue": "原卷所附的三幅配图字母标注与题干文字不一致（原图①对称轴标为 $EF$，图②出现直角 $\\angle BEG$，图③未标 $B'$、$C'$、$P$、$Q$）。本题严格按题干文字条件推证，并在图解中按题干精确重绘了两幅对应图形。"
    },
    "25": {
      "answer": "（1）$y=-x^2+2x+3$；（2）当点 $M$ 的坐标为 $\\left(\\dfrac{1}{2},\\dfrac{3}{2}\\right)$ 时，线段 $MN$ 的长度最大，最大值为 $\\dfrac{9}{4}$；（3）$1\\le m\\le 2$ 或 $m=1+\\sqrt{7}$",
      "knowledge": [
        {
          "name": "竖直线段长的坐标表示",
          "content": "平行于 $y$ 轴的线段，长度等于上方点的纵坐标减去下方点的纵坐标。求抛物线与直线之间竖直线段的最大值时，设横坐标为 $t$，写出关于 $t$ 的二次函数再配方求最值。"
        },
        {
          "name": "点到 $x$ 轴的距离与分类讨论",
          "content": "点 $(x,y)$ 到 $x$ 轴的距离等于它纵坐标的绝对值 $|y|$：在 $x$ 轴上方时距离为 $y$，在 $x$ 轴下方时距离为 $-y$。动点范围变化导致最高点、最低点或它们在 $x$ 轴的上下位置变化时，必须分段分类讨论。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(-1,0)$，$B(0,3)$ 在抛物线 $y=-x^2+bx+c$ 上",
          "m": "代入这两点就能求出 $b$ 和 $c$，得到完整解析式和顶点 $C(1,4)$。",
          "at": [
            [
              1,
              "把 $A(-1,0)$、$B(0,3)$ 代入 $y=-x^2+bx+c$"
            ]
          ]
        },
        {
          "q": "$BP\\perp y$ 轴",
          "m": "说明点 $P$ 与点 $B(0,3)$ 纵坐标相同，都是 $3$，且 $P$ 与 $B$ 不重合，代入抛物线即可算出 $P(2,3)$。",
          "at": [
            [
              2,
              "$\\because BP\\perp y$ 轴，$B(0,3)$"
            ]
          ]
        },
        {
          "q": "点 $M$ 为线段 $AP$ 上的一个点，过点 $M$ 作直线 $MN\\perp x$ 轴交抛物线于点 $N$",
          "m": "点 $M$ 与点 $N$ 横坐标相同，设为 $t$（$-1\\le t\\le 2$），则 $MN$ 等于点 $N$ 的纵坐标减点 $M$ 的纵坐标。",
          "at": [
            [
              3,
              "设点 $M$ 的横坐标为 $t$（$-1\\le t\\le 2$）"
            ]
          ]
        },
        {
          "q": "若 $m>0$",
          "m": "点 $P$ 在点 $B(0,3)$ 的右侧，图象 $G$ 对应的横坐标范围是 $0\\le x\\le m$。",
          "at": [
            [
              4,
              "$\\because m>0$，图象 $G$ 对应的横坐标范围是 $0\\le x\\le m$"
            ]
          ]
        },
        {
          "q": "最高点和最低点到 $x$ 轴的距离分别为 $d$、$n$",
          "m": "注意是“到 $x$ 轴的距离”而不是“纵坐标”，当最低点落到 $x$ 轴下方时，$n$ 要取纵坐标的相反数。",
          "at": [
            [
              4,
              "最高点和最低点到 $x$ 轴的距离分别是它们纵坐标的绝对值"
            ],
            [
              5,
              "最低点 $P$ 在 $x$ 轴下方，点 $P$ 到 $x$ 轴的距离为 $n=-(-m^2+2m+3)=m^2-2m-3$"
            ]
          ]
        },
        {
          "q": "$d-n=1$",
          "m": "在每一段上分别算出 $d$ 和 $n$，列方程 $d-n=1$ 并检验解是否落在本段范围内。",
          "at": [
            [
              4,
              "$d-n=4-3=1$ 恒成立"
            ],
            [
              5,
              "令 $d-n=1$，得 $4-(m^2-2m-3)=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求该抛物线的解析式",
          "m": "求出 $b$、$c$ 后写出解析式。"
        },
        {
          "goal": true,
          "q": "线段 $MN$ 的长度最大？最大是多少",
          "m": "写出 $MN$ 关于 $t$ 的二次函数配方求最大值，再代回求点 $M$ 坐标。"
        },
        {
          "goal": true,
          "q": "请求出 $m$ 的取值范围",
          "m": "分四段讨论 $m>0$，汇总所有满足 $d-n=1$ 的 $m$。"
        }
      ],
      "idea": "第（1）问代入 $A$、$B$ 求解析式并配出顶点 $C(1,4)$。第（2）问先由 $y=3$ 算出 $P(2,3)$ 和直线 $AP$，再把 $MN$ 表示成关于 $t$ 的二次函数配方求最值。第（3）问以顶点 $x=1$、对称点 $x=2$、$x$ 轴交点 $x=3$ 为分界点，把 $m>0$ 分成四段分别算 $d$、$n$，重点注意 $m>3$ 时最低点在 $x$ 轴下方，$n$ 是纵坐标的相反数。",
      "steps": [
        {
          "title": "（1）待定系数法求抛物线解析式",
          "work": [
            "把 $A(-1,0)$、$B(0,3)$ 代入 $y=-x^2+bx+c$，得",
            "$\\begin{cases} c=3 \\\\ -(-1)^2-b+c=0 \\end{cases}$",
            "把 $c=3$ 代入第二个方程，得 $-1-b+3=0$",
            "$b=2$（移项、合并）",
            "$\\therefore$ 抛物线的解析式为 $y=-x^2+2x+3$",
            "配方得 $y=-(x^2-2x+1)+1+3=-(x-1)^2+4$，顶点为 $C(1,4)$"
          ],
          "why": "先把顶点 $C(1,4)$ 一并配出来，后面第（2）（3）问都要用。"
        },
        {
          "title": "（2）求点 $P$ 坐标与直线 $AP$ 的解析式",
          "work": [
            "$\\because BP\\perp y$ 轴，$B(0,3)$，$\\therefore$ 点 $P$ 的纵坐标为 $3$",
            "令 $-x^2+2x+3=3$，得 $-x^2+2x=0$",
            "$-x(x-2)=0$（提公因式）",
            "解得 $x_1=0$（即点 $B$，舍去），$x_2=2$",
            "$\\therefore P(2,3)$",
            "设直线 $AP$ 的解析式为 $y=kx+d$（$k\\ne 0$），代入 $A(-1,0)$、$P(2,3)$",
            "$\\begin{cases} -k+d=0 \\\\ 2k+d=3 \\end{cases}$",
            "两式相减得 $3k=3$，$k=1$；代入第一个方程得 $d=1$",
            "$\\therefore$ 直线 $AP$ 的解析式为 $y=x+1$"
          ],
          "why": "要把点 $M$ 的纵坐标用横坐标 $t$ 表示，必须先求出线段 $AP$ 所在直线的解析式。"
        },
        {
          "title": "（2）用二次函数求 $MN$ 的最大值及点 $M$ 坐标",
          "work": [
            "设点 $M$ 的横坐标为 $t$（$-1\\le t\\le 2$），则 $M(t,\\ t+1)$",
            "$\\because MN\\perp x$ 轴且点 $N$ 在抛物线上，$\\therefore N(t,\\ -t^2+2t+3)$（第一幅图解中红色线段 $MN$）",
            "在 $-1\\le t\\le 2$ 时，抛物线不在直线 $AP$ 的下方（端点 $A$、$P$ 处重合，其余位置抛物线在直线 $AP$ 上方）",
            "$\\therefore MN=(-t^2+2t+3)-(t+1)$（上方点纵坐标减下方点纵坐标）",
            "$=-t^2+t+2$（去括号、合并同类项）",
            "$=-\\left(t^2-t+\\dfrac{1}{4}\\right)+\\dfrac{1}{4}+2=-\\left(t-\\dfrac{1}{2}\\right)^2+\\dfrac{9}{4}$（配方）",
            "$\\because -1<0$，且 $t=\\dfrac{1}{2}$ 满足 $-1\\le t\\le 2$",
            "$\\therefore$ 当 $t=\\dfrac{1}{2}$ 时，$MN$ 的长度最大，最大值为 $\\dfrac{9}{4}$",
            "把 $t=\\dfrac{1}{2}$ 代入 $y=t+1$，得 $y=\\dfrac{1}{2}+1=\\dfrac{3}{2}$，即 $M\\left(\\dfrac{1}{2},\\dfrac{3}{2}\\right)$"
          ],
          "why": "竖直线段长直接是上下纵坐标相减，化成关于 $t$ 的二次函数后，只要验证顶点横坐标在 $-1\\le t\\le 2$ 内，就能直接读出最大值。"
        },
        {
          "title": "（3）找分界点，讨论 $0<m\\le 3$ 的前三段",
          "work": [
            "令 $-x^2+2x+3=0$，得 $(x-3)(x+1)=0$，抛物线与 $x$ 轴右侧交点为 $D(3,0)$",
            "$\\because m>0$，图象 $G$ 对应的横坐标范围是 $0\\le x\\le m$；最高点和最低点到 $x$ 轴的距离分别是它们纵坐标的绝对值",
            "以顶点 $C(1,4)$、点 $B$ 的对称点 $P_1(2,3)$ 和 $x$ 轴交点 $D(3,0)$ 为分界，分四段讨论：",
            "① 当 $0<m<1$ 时，图象 $G$ 从左往右上升：最高点为 $P$，纵坐标 $-m^2+2m+3$ 在 $3$ 与 $4$ 之间（$3<d<4$）；最低点为 $B(0,3)$，距离 $n=3$。此时 $0<d-n<4-3=1$，不可能有 $d-n=1$",
            "② 当 $1\\le m\\le 2$ 时（第二幅图解中点 $P$ 在红色弧 $CP_1$ 上）：最高点为顶点 $C(1,4)$，距离 $d=4$；最低点为 $B(0,3)$（当 $m=2$ 时点 $P_1$ 与点 $B$ 同高），距离 $n=3$。此时 $d-n=4-3=1$ 恒成立",
            "③ 当 $2<m\\le 3$ 时：最高点为 $C(1,4)$，$d=4$；最低点为 $P$，纵坐标满足 $0\\le -m^2+2m+3<3$，距离 $n=-m^2+2m+3<3$。此时 $d-n=4-n>4-3=1$，不可能有 $d-n=1$"
          ],
          "why": "在 $x=1$ 处最高点从 $P$ 换成 $C$，在 $x=2$ 处最低点从 $B$ 换成 $P$，在 $x=3$ 处最低点 $P$ 穿过 $x$ 轴变成负值，所以自然以 $1$、$2$、$3$ 为分界点。"
        },
        {
          "title": "（3）讨论第四段 $m>3$ 并汇总答案",
          "work": [
            "④ 当 $m>3$ 时：最高点仍是 $C(1,4)$，距离 $d=4$；最低点 $P$ 在 $x$ 轴下方，点 $P$ 到 $x$ 轴的距离为 $n=-(-m^2+2m+3)=m^2-2m-3$（第二幅图解中点 $P_2$ 处的蓝色虚线）",
            "令 $d-n=1$，得 $4-(m^2-2m-3)=1$",
            "$m^2-2m-3=3$（移项）",
            "$m^2-2m-6=0$（移项）",
            "$(m-1)^2=7$（配方：两边同时加 $7$）",
            "解得 $m_1=1+\\sqrt{7}$，$m_2=1-\\sqrt{7}$",
            "$\\because 2<\\sqrt{7}<3$，$\\therefore 1+\\sqrt{7}>3$（保留），$1-\\sqrt{7}<0$（不满足 $m>3$，舍去）",
            "综上，当 $d-n=1$ 时，$m$ 的取值范围是 $1\\le m\\le 2$ 或 $m=1+\\sqrt{7}$"
          ],
          "why": "当点 $P$ 落到 $x$ 轴下方后，点 $P$ 往下越远，到 $x$ 轴的距离 $n$ 反而重新变大，在 $y=-3$（图中最下方绿色虚线）处再次使 $n=3$、$d-n=1$。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "综上，当 $d-n=1$ 时，$m$ 的取值范围是 $1\\le m\\le 2$ 或 $m=1+\\sqrt{7}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 406.4\"><line x1=\"24\" y1=\"324.8\" x2=\"376\" y2=\"324.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"132.8\" y1=\"382.4\" x2=\"132.8\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,324.8 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M132.8,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"52.8,392.8 54.6,384.75 56.4,376.8 58.2,368.96 60,361.21 61.8,353.57 63.6,346.02 65.4,338.58 67.2,331.24 69,324 70.8,316.86 72.6,309.83 74.4,302.89 76.2,296.06 78,289.32 79.8,282.69 81.6,276.16 83.4,269.73 85.2,263.4 87,257.18 88.8,251.05 90.6,245.03 92.4,239.1 94.2,233.28 96,227.56 97.8,221.94 99.6,216.42 101.4,211.01 103.2,205.69 105,200.48 106.8,195.36 108.6,190.35 110.4,185.44 112.2,180.63 114,175.92 115.8,171.32 117.6,166.81 119.4,162.41 121.2,158.1 123,153.9 124.8,149.8 126.6,145.8 128.4,141.9 130.2,138.11 132,134.41 133.8,130.82 135.6,127.32 137.4,123.93 139.2,120.64 141,117.45 142.8,114.36 144.6,111.38 146.4,108.49 148.2,105.71 150,103.02 151.8,100.44 153.6,97.96 155.4,95.58 157.2,93.3 159,91.13 160.8,89.05 162.6,87.08 164.4,85.2 166.2,83.43 168,81.76 169.8,80.19 171.6,78.72 173.4,77.36 175.2,76.09 177,74.93 178.8,73.86 180.6,72.9 182.4,72.04 184.2,71.28 186,70.62 187.8,70.07 189.6,69.61 191.4,69.26 193.2,69 195,68.85 196.8,68.8 198.6,68.85 200.4,69 202.2,69.26 204,69.61 205.8,70.07 207.6,70.62 209.4,71.28 211.2,72.04 213,72.9 214.8,73.86 216.6,74.93 218.4,76.09 220.2,77.36 222,78.72 223.8,80.19 225.6,81.76 227.4,83.43 229.2,85.2 231,87.08 232.8,89.05 234.6,91.13 236.4,93.3 238.2,95.58 240,97.96 241.8,100.44 243.6,103.02 245.4,105.71 247.2,108.49 249,111.38 250.8,114.36 252.6,117.45 254.4,120.64 256.2,123.93 258,127.32 259.8,130.82 261.6,134.41 263.4,138.11 265.2,141.9 267,145.8 268.8,149.8 270.6,153.9 272.4,158.1 274.2,162.41 276,166.81 277.8,171.32 279.6,175.92 281.4,180.63 283.2,185.44 285,190.35 286.8,195.36 288.6,200.48 290.4,205.69 292.2,211.01 294,216.42 295.8,221.94 297.6,227.56 299.4,233.28 301.2,239.1 303,245.03 304.8,251.05 306.6,257.18 308.4,263.4 310.2,269.73 312,276.16 313.8,282.69 315.6,289.32 317.4,296.06 319.2,302.89 321,309.83 322.8,316.86 324.6,324 326.4,331.24 328.2,338.58 330,346.02 331.8,353.57 333.6,361.21 335.4,368.96 337.2,376.8 339,384.75 340.8,392.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132.8\" y1=\"132.8\" x2=\"260.8\" y2=\"132.8\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.8\" y1=\"324.8\" x2=\"260.8\" y2=\"132.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.8\" y1=\"324.8\" x2=\"164.8\" y2=\"228.8\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.8\" y1=\"228.8\" x2=\"164.8\" y2=\"84.8\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"342.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"140.8\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"118.8\" y=\"340.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"164.8,317.8 171.8,317.8 171.8,324.8\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"68.8\" cy=\"324.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.8\" y=\"340.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"132.8\" cy=\"132.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"116.8\" y=\"134.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"196.8\" cy=\"68.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192.8\" y=\"59.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"324.8\" cy=\"324.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"335.8\" y=\"340.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"260.8\" cy=\"132.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.8\" y=\"130.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"164.8\" cy=\"228.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"171.8\" y=\"240.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"164.8\" cy=\"84.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"148.8\" y=\"78.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>",
          "caption": "第（2）问：过线段 $AP$ 上点 $M$ 作竖直线交抛物线于点 $N$，当 $x=\\frac{1}{2}$ 时 $MN$ 最长",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "竖直线段 $MN$（最大值为 $\\frac{9}{4}$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "过点 $M$ 垂直于 $x$ 轴的直线"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 573.52\"><line x1=\"24\" y1=\"307.43\" x2=\"396\" y2=\"307.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"118.48\" y1=\"549.52\" x2=\"118.48\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,307.43 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M118.48,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"38.76,397.33 40.68,388.37 42.6,379.54 44.52,370.83 46.44,362.25 48.36,353.79 50.28,345.46 52.2,337.25 54.11,329.16 56.03,321.2 57.95,313.37 59.87,305.66 61.79,298.08 63.71,290.62 65.63,283.28 67.55,276.07 69.47,268.98 71.39,262.02 73.3,255.18 75.22,248.47 77.14,241.89 79.06,235.42 80.98,229.09 82.9,222.87 84.82,216.78 86.74,210.82 88.66,204.98 90.58,199.27 92.5,193.68 94.41,188.21 96.33,182.88 98.25,177.66 100.17,172.57 102.09,167.6 104.01,162.76 105.93,158.05 107.85,153.46 109.77,148.99 111.69,144.65 113.6,140.43 115.52,136.34 117.44,132.37 119.36,128.53 121.28,124.81 123.2,121.22 125.12,117.75 127.04,114.4 128.96,111.18 130.88,108.09 132.8,105.12 134.71,102.27 136.63,99.55 138.55,96.96 140.47,94.49 142.39,92.14 144.31,89.92 146.23,87.82 148.15,85.85 150.07,84.01 151.99,82.28 153.9,80.69 155.82,79.21 157.74,77.86 159.66,76.64 161.58,75.54 163.5,74.57 165.42,73.72 167.34,73 169.26,72.4 171.18,71.92 173.1,71.57 175.01,71.34 176.93,71.24 178.85,71.27 180.77,71.42 182.69,71.69 184.61,72.09 186.53,72.61 188.45,73.26 190.37,74.03 192.29,74.93 194.2,75.95 196.12,77.1 198.04,78.37 199.96,79.76 201.88,81.29 203.8,82.93 205.72,84.7 207.64,86.6 209.56,88.62 211.48,90.76 213.4,93.03 215.31,95.42 217.23,97.94 219.15,100.59 221.07,103.35 222.99,106.25 224.91,109.27 226.83,112.41 228.75,115.67 230.67,119.07 232.59,122.58 234.5,126.22 236.42,129.99 238.34,133.88 240.26,137.9 242.18,142.04 244.1,146.3 246.02,150.69 247.94,155.21 249.86,159.85 251.78,164.61 253.7,169.5 255.61,174.51 257.53,179.65 259.45,184.91 261.37,190.3 263.29,195.81 265.21,201.45 267.13,207.21 269.05,213.1 270.97,219.11 272.89,225.25 274.8,231.51 276.72,237.89 278.64,244.4 280.56,251.04 282.48,257.8 284.4,264.68 286.32,271.69 288.24,278.83 290.16,286.09 292.08,293.47 294,300.98 295.91,308.61 297.83,316.37 299.75,324.25 301.67,332.26 303.59,340.39 305.51,348.65 307.43,357.03 309.35,365.53 311.27,374.17 313.19,382.92 315.1,391.8 317.02,400.81 318.94,409.94 320.86,419.19 322.78,428.57 324.7,438.07 326.62,447.7 328.54,457.46 330.46,467.34 332.38,477.34 334.3,487.47 336.21,497.72 338.13,508.1 340.05,518.6 341.97,529.22 343.89,539.98 345.81,550.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.86\" y1=\"71.24\" x2=\"372.38\" y2=\"71.24\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.86\" y1=\"130.29\" x2=\"372.38\" y2=\"130.29\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.86\" y1=\"484.57\" x2=\"372.38\" y2=\"484.57\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"177.52,71.24 177.89,71.24 178.26,71.25 178.63,71.26 179,71.28 179.37,71.3 179.74,71.32 180.11,71.35 180.48,71.39 180.85,71.42 181.21,71.47 181.58,71.52 181.95,71.57 182.32,71.63 182.69,71.69 183.06,71.76 183.43,71.83 183.8,71.9 184.17,71.99 184.54,72.07 184.9,72.16 185.27,72.26 185.64,72.35 186.01,72.46 186.38,72.57 186.75,72.68 187.12,72.8 187.49,72.92 187.86,73.05 188.23,73.18 188.6,73.31 188.96,73.45 189.33,73.6 189.7,73.75 190.07,73.9 190.44,74.06 190.81,74.23 191.18,74.4 191.55,74.57 191.92,74.75 192.29,74.93 192.65,75.12 193.02,75.31 193.39,75.5 193.76,75.7 194.13,75.91 194.5,76.12 194.87,76.33 195.24,76.55 195.61,76.78 195.98,77 196.35,77.24 196.71,77.47 197.08,77.72 197.45,77.96 197.82,78.22 198.19,78.47 198.56,78.73 198.93,79 199.3,79.27 199.67,79.54 200.04,79.82 200.4,80.1 200.77,80.39 201.14,80.69 201.51,80.98 201.88,81.29 202.25,81.59 202.62,81.9 202.99,82.22 203.36,82.54 203.73,82.87 204.1,83.2 204.46,83.53 204.83,83.87 205.2,84.21 205.57,84.56 205.94,84.91 206.31,85.27 206.68,85.63 207.05,86 207.42,86.37 207.79,86.75 208.15,87.13 208.52,87.51 208.89,87.9 209.26,88.3 209.63,88.7 210,89.1 210.37,89.51 210.74,89.92 211.11,90.34 211.48,90.76 211.85,91.19 212.21,91.62 212.58,92.05 212.95,92.5 213.32,92.94 213.69,93.39 214.06,93.84 214.43,94.3 214.8,94.77 215.17,95.24 215.54,95.71 215.9,96.19 216.27,96.67 216.64,97.15 217.01,97.65 217.38,98.14 217.75,98.64 218.12,99.15 218.49,99.66 218.86,100.17 219.23,100.69 219.6,101.21 219.96,101.74 220.33,102.27 220.7,102.81 221.07,103.35 221.44,103.9 221.81,104.45 222.18,105.01 222.55,105.57 222.92,106.13 223.29,106.7 223.65,107.28 224.02,107.86 224.39,108.44 224.76,109.03 225.13,109.62 225.5,110.22 225.87,110.82 226.24,111.43 226.61,112.04 226.98,112.65 227.35,113.27 227.71,113.9 228.08,114.53 228.45,115.16 228.82,115.8 229.19,116.45 229.56,117.09 229.93,117.75 230.3,118.4 230.67,119.07 231.04,119.73 231.4,120.4 231.77,121.08 232.14,121.76 232.51,122.45 232.88,123.14 233.25,123.83 233.62,124.53 233.99,125.23 234.36,125.94 234.73,126.65 235.1,127.37 235.46,128.09 235.83,128.82 236.2,129.55 236.57,130.29\" stroke=\"#e11d48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"333.75\" y1=\"307.43\" x2=\"333.75\" y2=\"484.57\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"325.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"126.48\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"104.48\" y=\"323.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"348.38\" y=\"65.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#16a34a\">y=4</text><text x=\"348.38\" y=\"124.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#16a34a\">y=3</text><text x=\"348.38\" y=\"478.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#16a34a\">y=-3</text><circle cx=\"333.75\" cy=\"484.57\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"305.75\" y=\"499.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"118.48\" cy=\"130.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"101.48\" y=\"126.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"177.52\" cy=\"71.24\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"165.52\" y=\"63.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"236.57\" cy=\"130.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"242.57\" y=\"120.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"295.62\" cy=\"307.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.62\" y=\"301.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"339.75\" y=\"400\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">n=3</text></svg>",
          "caption": "第（3）问：最高点到 $x$ 轴距离 $d=4$，当最低点到 $x$ 轴距离 $n=3$ 时有两类位置",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "点 $P$ 落在弧 $CP_1$ 上（$1\\le m\\le 2$），此时最低点为 $B(0,3)$，$n=3$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "点 $P$ 落在 $P_2(1+\\sqrt{7},-3)$ 处，到 $x$ 轴的距离 $n=|-3|=3$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "参考水平线 $y=4$、$y=3$、$y=-3$"
            }
          ]
        }
      ],
      "check": "检验第（3）问特解 $m=1+\\sqrt{7}$：把 $x=1+\\sqrt{7}$ 代入 $y=-(x-1)^2+4$ 得 $y=-(\\sqrt{7})^2+4=-3$，该点到 $x$ 轴的距离 $n=|-3|=3$，最高点 $C(1,4)$ 到 $x$ 轴距离 $d=4$，$d-n=4-3=1$，完全正确。",
      "pitfalls": [
        "第（3）问把“到 $x$ 轴的距离”错当成“纵坐标本身”，会漏掉 $m>3$ 时点 $P$ 落到 $x$ 轴下方（$y=-3$）的解 $m=1+\\sqrt{7}$。",
        "第（2）问求出最大值对应的 $t=\\dfrac{1}{2}$ 后，把 $t=\\dfrac{1}{2}$ 错代入抛物线而不是直线 $AP$，算出的是点 $N$ 的坐标 $\\left(\\dfrac{1}{2},\\dfrac{15}{4}\\right)$ 而不是点 $M$ 的坐标。"
      ],
      "summary": "二次函数综合压轴题：求竖直线段最值用“上纵减下纵”配方法；遇“到 $x$ 轴的距离”求最值差时，先标出顶点、对称点和与 $x$ 轴交点作为分界，特别留意穿过 $x$ 轴后纵坐标变负要加绝对值。"
    }
  }
};
