/* 2023 年 11 月济南市天桥区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-tianqiao-mid-2023"] = { q: {
  "1": {
    "answer": "C",
    "knowledge": [
      {
        "name": "俯视图",
        "content": "从物体的正上方往下看，看到的平面图形叫做俯视图。看得见的轮廓线和棱画成实线，被挡住、看不见的棱画成虚线。判断或画出几何体从上面看到的图形时用。"
      }
    ],
    "keys": [
      {
        "q": "零件",
        "m": "题图中的零件是一个长方体在顶面中间挖出一条贯通前后的矩形凹槽。",
        "at": [
          [
            1,
            "顶面中间挖出一条贯通前后的矩形凹槽"
          ]
        ]
      },
      {
        "goal": true,
        "q": "俯视图",
        "m": "俯视图是从正上方往下看，不是从正面箭头方向看。"
      }
    ],
    "idea": "先看零件从正上方往下看的外轮廓，再看顶面凹槽的两条棱能不能直接看见。",
    "steps": [
      {
        "title": "确定外轮廓和中间线条",
        "work": [
          "观察题图中的立体零件，它是一个长方体在顶面中间挖出一条贯通前后的矩形凹槽。",
          "从正上方往下看，整个零件的外轮廓是一个横向的长方形。",
          "凹槽左右两侧的两条竖直棱线把长方形分成左、中、右三部分。"
        ],
        "why": "先把整体形状和内部凹槽分开看，不容易漏掉中间的线条。"
      },
      {
        "title": "判断中间两条线是实线还是虚线",
        "work": [
          "凹槽在零件的顶面开口，上方没有任何遮挡。",
          "因此从正上方往下看时，凹槽左右两侧的两条棱都能直接看见，应画成实线。",
          "俯视图是一个长方形内有两条竖直实线，对应选项 C。"
        ],
        "why": "选项 B 和选项 C 的区别只在中间两条线是虚线还是实线，必须看清这两条棱有没有被挡住。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "对应选项 C"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "这是从正面箭头方向看到的图形，也就是主视图，不是俯视图。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "外框长方形正确，但中间两条竖线画成了虚线。虚线表示被挡住的棱，而凹槽在顶面开口，这两条棱从上方可以直接看见，应画实线。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "外轮廓是长方形，顶面凹槽的两条竖直棱线直接可见，画成两条实线。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "这是一个竖直的空白长方形，里面没有凹槽对应的线条，既不是俯视图，也不是完整的左视图（从左面看中间还应有一条横向虚线表示凹槽底面）。"
      }
    ],
    "pitfalls": [
      "没有看清题目问的是“俯视图”，跟着立体图上的“正面”箭头去看，会错选 A。",
      "把凹槽的两条棱误当成看不见的线而画成虚线，会错选 B。"
    ],
    "summary": "判断俯视图：从正上方往下看，先定外框形状，再看内部棱线是否被遮挡，看得见画实线，看不见画虚线。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "比例的基本性质",
        "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b\\ne 0$，$d\\ne 0$），那么 $ad=bc$（两内项之积等于两外项之积）；反过来，如果 $ad=bc$ 且字母都不为 $0$，也可以化成比例式。把乘积式改写成比例式，或检验比例式是否成立时用。"
      }
    ],
    "keys": [
      {
        "q": "$2a=3b$",
        "m": "把等式两边都除以同一个非零数化成比例式，或者把各选项交叉相乘看能否变回 $2a=3b$。",
        "at": [
          [
            1,
            "$\\because 2a=3b$"
          ]
        ]
      },
      {
        "q": "$ab\\ne 0$",
        "m": "说明 $a$ 和 $b$ 都不等于 $0$，可以放心做分母，也可以在等式两边同时除以 $a$ 或 $b$。",
        "at": [
          [
            1,
            "$\\therefore a$ 和 $b$ 都不为 $0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "比例式成立",
        "m": "找出交叉相乘后正好得到 $2a=3b$ 的那一项。"
      }
    ],
    "idea": "把已知等式 $2a=3b$ 两边同除以 $6$ 直接化成比例式，再用交叉相乘逐项核对。",
    "steps": [
      {
        "title": "将乘积式化成比例式",
        "work": [
          "$\\because ab\\ne 0$，$\\therefore a$ 和 $b$ 都不为 $0$（两个数的积不为 $0$，则这两个数都不为 $0$）",
          "$\\because 2a=3b$",
          "$\\therefore\\dfrac{2a}{6}=\\dfrac{3b}{6}$（等式两边同时除以 $6$）",
          "$\\therefore\\dfrac{a}{3}=\\dfrac{b}{2}$（分子分母约分）",
          "与选项 B 一致"
        ],
        "why": "选项 B 的分母是 $3$ 和 $2$，$2$ 和 $3$ 的最小公倍数是 $6$，两边同除以 $6$ 就能直接消去分子上的系数。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\dfrac{a}{3}=\\dfrac{b}{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "交叉相乘得 $ab=6$，与 $2a=3b$ 不同。例如取 $a=6$，$b=4$ 满足 $2a=3b$，但 $\\dfrac{6}{2}=3$，$\\dfrac{3}{4}=0.75$，左右两边不相等。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "交叉相乘得 $2a=3b$，与已知等式等价。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "交叉相乘得 $3a=2b$，把系数 $2$ 和 $3$ 的位置放反了。正确变形应为 $\\dfrac{a}{b}=\\dfrac{3}{2}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "交叉相乘得 $2b=3a$，同样把系数 $2$ 和 $3$ 放反了。正确变形应为 $\\dfrac{b}{a}=\\dfrac{2}{3}$。"
      }
    ],
    "pitfalls": [
      "看到 $2a=3b$ 就顺手写成 $\\dfrac{a}{b}=\\dfrac{2}{3}$，会错选 C。记住口诀：$a$ 和 $2$ 相乘，$b$ 和 $3$ 相乘，写成分数后 $a$ 与 $2$ 必须在对角位置。"
    ],
    "summary": "判断比例式是否正确，最稳的办法是把每个选项交叉相乘，看结果是不是原来的乘积等式。"
  },
  "3": {
    "answer": "A",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。题图中有三条互相平行的直线 $l_1\\parallel l_2\\parallel l_3$ 时，截得的上段比下段相等，即 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$。"
      }
    ],
    "keys": [
      {
        "q": "三条平行线所截",
        "m": "满足平行线分线段成比例定理的条件，两组截得的对应线段成比例。",
        "at": [
          [
            1,
            "平行线分线段成比例定理"
          ]
        ]
      },
      {
        "q": "$DE=3$，$EF=6$",
        "m": "右边直线上段与下段的比是 $3:6=1:2$，左边直线上 $AB:BC$ 也应等于 $1:2$。",
        "at": [
          [
            1,
            "$DE=3$，$EF=6$"
          ]
        ]
      },
      {
        "q": "$BC=8$",
        "m": "$BC$ 和 $EF$ 同在 $l_2$ 与 $l_3$ 之间，是对应线段。",
        "at": [
          [
            1,
            "代入 $BC=8$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AB=$",
        "m": "列出比例式解出 $AB$。"
      }
    ],
    "idea": "找出位于同一对平行线之间的对应线段，用平行线分线段成比例定理列方程求 $AB$。",
    "steps": [
      {
        "title": "列比例式求 $AB$",
        "work": [
          "$\\because l_1\\parallel l_2\\parallel l_3$（题图中三条水平直线互相平行）",
          "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（平行线分线段成比例定理）",
          "$\\dfrac{AB}{8}=\\dfrac{3}{6}$（代入 $BC=8$，$DE=3$，$EF=6$）",
          "$\\dfrac{AB}{8}=\\dfrac{1}{2}$（将 $\\dfrac{3}{6}$ 约分）",
          "$AB=4$（等式两边都乘 $8$）"
        ],
        "why": "$AB$ 与 $DE$ 同在 $l_1$ 和 $l_2$ 之间，$BC$ 与 $EF$ 同在 $l_2$ 和 $l_3$ 之间，它们是一一对应的线段。"
      }
    ],
    "end": [
      1,
      "$AB=4$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$AB:BC=4:8=1:2$，与 $DE:EF=3:6=1:2$ 相等。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "直接把 $AB$ 当成和 $BC$ 一样长，忽略了 $DE=3$ 只是 $EF=6$ 的一半。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$12$ 是整条线段 $AC=AB+BC=4+8$ 的长，题目要求的是其中一段 $AB$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$9$ 是右边整条线段 $DF=DE+EF=3+6$ 的长，误把右边两段的和当成了 $AB$。"
      }
    ],
    "pitfalls": [
      "对应关系写反，列成 $\\dfrac{AB}{BC}=\\dfrac{EF}{DE}$，会错算成 $AB=16$。写比例式时，分子必须同在上面两条平行线之间，分母必须同在下面两条平行线之间。"
    ],
    "summary": "平行线分线段成比例：先对齐上下位置找出对应线段，再列比例式求解。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一元二次方程的解（根）",
        "content": "能使一元二次方程左右两边相等的未知数的值，叫做一元二次方程的解。已知方程的一个解、要求方程中的字母系数时，直接把这个解代入方程即可。"
      }
    ],
    "keys": [
      {
        "q": "$x=1$",
        "m": "方程的解使等式成立，把 $x=1$ 代入方程就能消去 $x$，只剩下 $m$。",
        "at": [
          [
            1,
            "把 $x=1$ 代入方程"
          ]
        ]
      },
      {
        "q": "$x^2-mx+3=0$",
        "m": "代入 $x=1$ 后得到关于 $m$ 的一元一次方程。",
        "at": [
          [
            1,
            "$1^2-m\\times 1+3=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的值",
        "m": "解出 $m$。"
      }
    ],
    "idea": "把已知解 $x=1$ 代入方程 $x^2-mx+3=0$，解关于 $m$ 的一元一次方程。",
    "steps": [
      {
        "title": "代入 $x=1$ 求 $m$",
        "work": [
          "把 $x=1$ 代入方程 $x^2-mx+3=0$",
          "$1^2-m\\times 1+3=0$",
          "$1-m+3=0$（计算 $1^2=1$，$m\\times 1=m$）",
          "$4-m=0$（合并常数项 $1+3=4$）",
          "$m=4$（移项）"
        ],
        "why": "$x=1$ 是方程的解，代入后等号一定成立。"
      }
    ],
    "end": [
      1,
      "$m=4$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "当 $m=6$ 时，把 $x=1$ 代入方程左边得 $1^2-6\\times 1+3=-2\\ne 0$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $1^2$ 错算成 $2$，列成 $2-m+3=0$ 会错得 $m=5$；代入 $m=5$ 时方程左边为 $1-5+3=-1\\ne 0$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "当 $m=4$ 时，把 $x=1$ 代入方程左边得 $1^2-4\\times 1+3=0$，左右两边相等。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "代入 $x=1$ 时漏算了 $x^2$ 这一项，写成了 $-m+3=0$，才会错算成 $m=3$。"
      }
    ],
    "pitfalls": [
      "移项时忘记改变符号，由 $4-m=0$ 错写成 $m=-4$。"
    ],
    "summary": "已知方程的一个解求字母系数：直接代入解的值，再解关于系数的一元一次方程。"
  },
  "5": {
    "answer": "C",
    "knowledge": [
      {
        "name": "反比例函数图象上点的坐标特征",
        "content": "如果点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$）的图象上，那么把点的横坐标代入 $x$、纵坐标代入 $y$ 时等式成立，且满足 $xy=k$。已知点的一个坐标求另一个坐标时用。"
      }
    ],
    "keys": [
      {
        "q": "$y=\\frac{6}{x}$",
        "m": "函数表达式已知，只要知道横坐标就能直接算出纵坐标。",
        "at": [
          [
            1,
            "代入 $y=\\dfrac{6}{x}$"
          ]
        ]
      },
      {
        "q": "$(-2, a)$",
        "m": "横坐标是 $-2$，纵坐标是 $a$，不要漏掉 $-2$ 的负号。",
        "at": [
          [
            1,
            "把 $x=-2$，$y=a$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$a$ 的值",
        "m": "算出纵坐标 $a$。"
      }
    ],
    "idea": "把点 $(-2,a)$ 的坐标直接代入反比例函数 $y=\\dfrac{6}{x}$ 即可求出 $a$。",
    "steps": [
      {
        "title": "代入坐标求 $a$",
        "work": [
          "$\\because$ 反比例函数 $y=\\dfrac{6}{x}$ 的图象经过点 $(-2,a)$",
          "把 $x=-2$，$y=a$ 代入 $y=\\dfrac{6}{x}$",
          "$a=\\dfrac{6}{-2}$",
          "$a=-3$"
        ],
        "why": "图象经过一个点，这个点的坐标就满足函数表达式。"
      }
    ],
    "end": [
      1,
      "$a=-3$"
    ],
    "check": "用横、纵坐标的积检验：$(-2)\\times(-3)=6$，正好等于比例系数 $k=6$，正确。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "直接把比例系数 $6$ 当成了 $a$，没有除以横坐标 $-2$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "直接照抄了点的横坐标 $-2$，而当 $x=-2$ 时纵坐标是 $-3$，不是 $-2$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "当 $x=-2$ 时，$a=\\dfrac{6}{-2}=-3$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "计算除法时漏掉了 $-2$ 前面的负号，错算成了 $\\dfrac{6}{2}=3$。"
      }
    ],
    "pitfalls": [
      "除法运算时丢掉负号，错算成 $3$ 而选 D。"
    ],
    "summary": "点在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，直接代入坐标（或利用 $xy=k$）即可求未知坐标。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "特殊平行四边形的对角线判定",
        "content": "对角线互相平分的四边形是平行四边形；对角线相等的平行四边形是矩形；对角线互相垂直的平行四边形是菱形；对角线互相垂直且相等的平行四边形是正方形。做真假命题判断题时，必须核对前提是“四边形”还是“平行四边形”。"
      }
    ],
    "keys": [
      {
        "q": "下列命题",
        "m": "四个选项都在用对角线判定特殊四边形，要重点检查有没有漏掉“平行四边形”（即对角线互相平分）这个前提。",
        "at": [
          [
            1,
            "逐项检查四个命题的前提条件"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确的是",
        "m": "找出条件充分、举不出反例的真命题。"
      }
    ],
    "idea": "逐个检查四个选项是否具备“平行四边形（对角线互相平分）”的前提，对缺少前提的选项举出反例。",
    "steps": [
      {
        "title": "对照特殊平行四边形的对角线判定体系",
        "work": [
          "逐项检查四个命题的前提条件：",
          "从普通四边形出发，必须先具备“对角线互相平分”才能成为平行四边形；仅有对角线相等、或仅有对角线互相垂直且相等，都缺少“对角线互相平分”的前提，不能直接判定为平行四边形、矩形或正方形。",
          "在“平行四边形”的前提下，加“对角线相等”得矩形，加“对角线互相垂直”得菱形，加“对角线互相垂直且相等”得正方形。",
          "核对四个选项可知，选项 A、B、D 的前提都只是“四边形”，缺少“对角线互相平分”；只有选项 C 的前提是“平行四边形”并加上“对角线互相垂直”，符合菱形的判定定理。",
          "因此正确的是 C。"
        ],
        "why": "矩形、菱形、正方形都是特殊的平行四边形，从普通四边形出发判定它们时，绝不能少了“对角线互相平分”。"
      }
    ],
    "end": [
      1,
      "因此正确的是 C"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "缺少“对角线互相平分”的条件。反例：等腰梯形的对角线相等，但不是平行四边形。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把前提“平行四边形”漏写成了“四边形”。反例：等腰梯形的对角线相等，但不是矩形。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "前提是平行四边形，再加上对角线互相垂直，完全符合菱形的判定定理。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把前提“平行四边形”漏写成了“四边形”。两条长度相等且互相垂直、但不互相平分的线段作为对角线连成的四边形不是正方形。"
      }
    ],
    "pitfalls": [
      "读题过快，没有注意选项 B 和选项 D 写的是“四边形”而不是“平行四边形”，容易错选 B 或 D。"
    ],
    "summary": "看对角线判特殊平行四边形：先盯住前提是不是“平行四边形”，不是平行四边形就一定要加“对角线互相平分”。"
  },
  "7": {
    "answer": "D",
    "knowledge": [
      {
        "name": "反比例函数 $y=\\dfrac{k}{x}$ 的图象与性质",
        "content": "当 $k<0$ 时，图象的两支分别位于第二、四象限，关于原点对称；在每一个象限内，$y$ 随 $x$ 的增大而增大。比较图象上两点纵坐标的大小时，必须先看两点是否在同一个象限内。"
      }
    ],
    "keys": [
      {
        "q": "$y=-\\frac{2}{x}$",
        "m": "比例系数 $k=-2<0$，图象在第二、四象限，且在每个象限内 $y$ 随 $x$ 增大而增大。",
        "at": [
          [
            1,
            "比例系数 $k=-2<0$"
          ]
        ]
      },
      {
        "q": "不正确",
        "m": "易漏词：本题要选说法错误的那一项，不是选正确的。",
        "at": [
          [
            2,
            "与选项 D 的 $y_1<y_2$ 矛盾"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列说法",
        "m": "逐项核对四条关于反比例函数图象与性质的描述。"
      }
    ],
    "idea": "先由 $k=-2<0$ 核对前三条性质，再用跨象限的具体点检验选项 D 的增减性说法。",
    "steps": [
      {
        "title": "核对选项 A、B、C",
        "work": [
          "在 $y=-\\dfrac{2}{x}$ 中，比例系数 $k=-2<0$。",
          "由 $k<0$ 可知，图象分布在第二、四象限，选项 A 正确。",
          "反比例函数的图象都关于原点对称，选项 B 正确。",
          "把 $x=1$ 代入 $y=-\\dfrac{2}{x}$，得 $y=-\\dfrac{2}{1}=-2$，图象经过点 $(1,-2)$，选项 C 正确。"
        ],
        "why": "前三条都可以直接用 $k$ 的符号和代入点坐标判断出来。"
      },
      {
        "title": "用具体点检验选项 D",
        "work": [
          "反比例函数 $y=-\\dfrac{2}{x}$ 只在“每个象限内”满足 $y$ 随 $x$ 增大而增大，选项 D 漏掉了“在每个象限内”的条件。",
          "取图象上第二象限的点 $A(-1,2)$ 和第四象限的点 $B(1,-2)$。",
          "此时 $x_1=-1$，$x_2=1$，满足 $x_1<x_2$，但 $y_1=2$，$y_2=-2$，得到 $y_1>y_2$，与选项 D 的 $y_1<y_2$ 矛盾。",
          "因此选项 D 说法错误，选 D。"
        ],
        "why": "第二象限的点纵坐标都是正数，第四象限的点纵坐标都是负数，跨象限时 $x$ 变大、$y$ 反而变小。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "因此选项 D 说法错误，选 D"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "因为 $k=-2<0$，所以反比例函数 $y=-\\dfrac{2}{x}$ 的图象分布在第二、四象限。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$）的图象都是中心对称图形，对称中心是原点。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "当 $x=1$ 时，$y=-\\dfrac{2}{1}=-2$，点 $(1,-2)$ 在该函数图象上。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "漏掉了“在每个象限内”的前提。例如点 $A(-1,2)$ 和点 $B(1,-2)$ 都在图象上且 $-1<1$，但 $2>-2$，不满足 $y_1<y_2$。"
      }
    ],
    "pitfalls": [
      "背诵性质时漏记“在每一个象限内”，以为 $k<0$ 时只要 $x_1<x_2$ 就一定有 $y_1<y_2$。",
      "没有看清“不正确”，看第一眼觉得 A 对就直接选了 A。"
    ],
    "summary": "判断反比例函数增减性时，务必检查有没有限定“在每一个象限内”；没有限定就举一正一负两个 $x$ 值作为反例。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "平行四边形的性质",
        "content": "平行四边形的对边平行且相等。在平行四边形中看到一边上的分点并连线交对角线时，常利用对边平行找“8 字形”相似三角形。"
      },
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "两个三角形相似，如果对应边的比是 $m:n$，那么它们面积的比是 $m^2:n^2$。求两个相似三角形的面积比时，求出相似比后必须平方。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "对边平行且相等，即 $DC\\parallel AB$ 且 $DC=AB$，既能证相似，又能把 $DE:DC$ 换成 $DE:AB$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ]
        ]
      },
      {
        "q": "$DE:EC=4:1$",
        "m": "$DE$ 占 $4$ 份，$EC$ 占 $1$ 份，整条边 $DC$ 占 $4+1=5$ 份，所以 $DE:DC=4:5$。",
        "at": [
          [
            1,
            "$\\because DE:EC=4:1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle DEF$ 的面积与 $\\triangle BAF$ 的面积之比",
        "m": "先证 $\\triangle DEF\\sim\\triangle BAF$ 求出相似比，再把相似比平方。"
      }
    ],
    "idea": "先由平行四边形的对边相等和 $DE:EC=4:1$ 求出 $DE:BA=4:5$，再由对边平行证 $\\triangle DEF\\sim\\triangle BAF$，最后把相似比平方得到面积比。",
    "steps": [
      {
        "title": "求出对应边的比 $DE:BA$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore DC\\parallel AB$，$DC=AB$（平行四边形的对边平行且相等）",
          "$\\because DE:EC=4:1$",
          "$\\therefore$ 设 $DE=4k$，$EC=k$（$k>0$），则 $DC=DE+EC=4k+k=5k$",
          "$\\therefore BA=DC=5k$（等量代换）",
          "$\\therefore\\dfrac{DE}{BA}=\\dfrac{4k}{5k}=\\dfrac{4}{5}$"
        ],
        "why": "$DE$ 和 $BA$ 分别是 $\\triangle DEF$ 和 $\\triangle BAF$ 的边，先把这两条边的比求出来。"
      },
      {
        "title": "证明相似并求面积之比",
        "work": [
          "$\\because DC\\parallel AB$，点 $E$ 在边 $DC$ 上",
          "$\\therefore DE\\parallel AB$",
          "$\\therefore\\angle EDF=\\angle ABF$，$\\angle DEF=\\angle BAF$（两直线平行，内错角相等）",
          "$\\therefore\\triangle DEF\\sim\\triangle BAF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{S_{\\triangle DEF}}{S_{\\triangle BAF}}=\\left(\\dfrac{DE}{BA}\\right)^2=\\left(\\dfrac{4}{5}\\right)^2=\\dfrac{16}{25}$（相似三角形面积的比等于相似比的平方）",
          "即 $\\triangle DEF$ 的面积与 $\\triangle BAF$ 的面积之比为 $16:25$"
        ],
        "why": "$DE\\parallel AB$ 构成标准的“8 字形”相似，对应顶点顺序是 $D$ 对 $B$、$E$ 对 $A$、$F$ 对 $F$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "即 $\\triangle DEF$ 的面积与 $\\triangle BAF$ 的面积之比为 $16:25$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$4:5$ 是 $\\triangle DEF$ 与 $\\triangle BAF$ 的相似比（对应边的比），求面积比时忘记把相似比平方。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $DE:DC$ 错算成了 $(4-1):4=3:4$ 再平方得到 $9:16$，而 $DC=DE+EC$ 应是 $4+1=5$ 份。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "相似比是 $4:5$，面积之比等于 $4^2:5^2=16:25$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $DE$ 的份数错减成 $3$，且忘记求平方。"
      }
    ],
    "pitfalls": [
      "求出相似比 $4:5$ 后直接选 A，忘记“面积比等于相似比的平方”。",
      "误把 $DE:EC=4:1$ 当成 $DE:AB=4:1$，算成 $16:1$。$AB$ 等于整条边 $DC=DE+EC$。"
    ],
    "summary": "平行四边形对边平行产生“8 字形”相似：先由线段分段比求出对边比，再把相似比平方求面积比。"
  },
  "9": {
    "answer": "D",
    "knowledge": [
      {
        "name": "平均增长率模型",
        "content": "如果初始量是 $a$，每次增长率都是 $x$，那么经过 $1$ 次增长后变成 $a(1+x)$，经过 $2$ 次增长后变成 $a(1+x)^2$。题目说“累计”时，要把每一天（或每一期）的量全部相加。"
      }
    ],
    "keys": [
      {
        "q": "第一天票房约 $2$ 亿元",
        "m": "第一天的基数是 $2$ 亿元，后面两天都在此基础上按增长率 $x$ 连续增长。",
        "at": [
          [
            1,
            "第一天票房为 $2$ 亿元"
          ]
        ]
      },
      {
        "q": "每天票房按相同的增长率增长",
        "m": "第二天在第一天基础上乘 $(1+x)$，第三天在第二天基础上再乘 $(1+x)$。",
        "at": [
          [
            1,
            "第二天票房为 $2(1+x)$ 亿元"
          ]
        ]
      },
      {
        "q": "三天后累计票房收入达 $10$ 亿元",
        "m": "易漏词“累计”：等号左边必须是第一天、第二天、第三天三天票房的总和。",
        "at": [
          [
            2,
            "三天累计票房为 $10$ 亿元"
          ]
        ]
      },
      {
        "goal": true,
        "q": "方程可以列为",
        "m": "写出表示三天累计票房等于 $10$ 亿元的方程。"
      }
    ],
    "idea": "先分别写出第一天、第二天、第三天的票房，再把三天票房相加等于 $10$。",
    "steps": [
      {
        "title": "分别表示三天的票房",
        "work": [
          "第一天票房为 $2$ 亿元。",
          "第二天票房为 $2(1+x)$ 亿元（在第一天 $2$ 亿元的基础上增长率是 $x$）。",
          "第三天票房为 $2(1+x)(1+x)=2(1+x)^2$ 亿元（在第二天 $2(1+x)$ 亿元的基础上再按增长率 $x$ 增长）。"
        ],
        "why": "每一天都是在前一天的基础上增长，所以第三天要乘两次 $(1+x)$。"
      },
      {
        "title": "根据累计票房列方程",
        "work": [
          "$\\because$ 三天累计票房为 $10$ 亿元",
          "$\\therefore$ 第一天票房 $+$ 第二天票房 $+$ 第三天票房 $=10$",
          "可列方程为 $2+2(1+x)+2(1+x)^2=10$"
        ],
        "why": "题目给的是“累计票房”，要把三天分别得到的式子全部加起来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$2+2(1+x)+2(1+x)^2=10$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "既漏掉了初始基数 $2$，又没有把第一天和第二天的票房加进来。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$2(1+x)^2=10$ 表示“第三天当天的票房是 $10$ 亿元”，漏掉了题目中的“累计”二字。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把第二天的票房错写成了 $2x$。$2x$ 只是第二天比第一天多出的部分，漏加了第一天的基数 $2$，第二天票房应是 $2+2x=2(1+x)$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "第一天 $2$、第二天 $2(1+x)$、第三天 $2(1+x)^2$ 相加等于 $10$，准确表示三天累计票房。"
      }
    ],
    "pitfalls": [
      "没看清“累计”二字，把三天总票房错列成第三天单日票房 $2(1+x)^2=10$，会错选 B。"
    ],
    "summary": "增长率应用题一定要圈出“第几天”还是“累计几天”：单天只写一项，累计要把每一天全部相加。"
  },
  "10": {
    "answer": "B",
    "knowledge": [
      {
        "name": "折叠的性质",
        "content": "折叠前后的两个图形全等，对应边相等、对应角相等。矩形折叠题中，先把折过去后相等的边和直角标出来，再用勾股定理求边长。"
      },
      {
        "name": "一线三垂直相似模型",
        "content": "一条直线上出现三个直角（或两对互相垂直的线段构成两个直角三角形）时，利用“同角的余角相等”可以快速得到两对对应角相等，从而证明两个直角三角形相似。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "四个角都是 $90^\\circ$，$BC=AD=5$，$CD=AB=4$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "沿 $BF$ 折叠，点 $C$ 落在 $AD$ 边上的点 $E$ 处",
        "m": "折叠得到 $BE=BC=5$，$EF=CF$，$\\angle BEF=\\angle C=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 矩形沿 $BF$ 折叠，点 $C$ 落在点 $E$ 处"
          ]
        ]
      },
      {
        "q": "$AD=5$，$AB=4$",
        "m": "在 $\\mathrm{Rt}\\triangle ABE$ 中结合 $BE=5$ 可用勾股定理求 $AE=3$，进而得 $DE=2$。",
        "at": [
          [
            1,
            "代入 $BE=5$，$AB=4$"
          ]
        ]
      },
      {
        "q": "过点 $E$ 作 $BM$ 的垂线交 $BC$ 于点 $N$，垂足为 $H$",
        "m": "有垂直线段 $EN\\perp BM$，过点 $E$ 作 $EK\\perp BC$ 构造直角三角形，就能证 $\\triangle BCM\\sim\\triangle EKN$ 求 $\\dfrac{BM}{EN}$。",
        "at": [
          [
            4,
            "$\\because EN\\perp BM$，垂足为 $H$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确的结论有",
        "m": "逐条检验①②③④，再数出正确结论的个数。"
      }
    ],
    "idea": "先用折叠和勾股定理求出 $AE$、$DE$，再用“一线三垂直”证明①并算出 $EF$ 和 $CF$ 判断②③；检验④时过点 $E$ 作 $EK\\perp BC$ 构造与 $\\triangle BCM$ 相似的直角三角形。",
    "steps": [
      {
        "title": "由折叠与勾股定理求 $AE$ 和 $DE$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$AD=5$，$AB=4$",
          "$\\therefore\\angle A=\\angle C=\\angle D=90^\\circ$，$BC=AD=5$，$CD=AB=4$（矩形的四个角都是直角，对边相等）",
          "$\\because$ 矩形沿 $BF$ 折叠，点 $C$ 落在点 $E$ 处",
          "$\\therefore BE=BC=5$，$EF=CF$，$\\angle BEF=\\angle C=90^\\circ$（折叠前后对应边相等，对应角相等）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$AE=\\sqrt{BE^2-AB^2}=\\sqrt{5^2-4^2}=3$（勾股定理，代入 $BE=5$，$AB=4$）",
          "$\\therefore DE=AD-AE=5-3=2$"
        ],
        "why": "折叠把已知的 $BC=5$ 搬到了斜边 $BE$ 上，在 $\\mathrm{Rt}\\triangle ABE$ 里立刻就能算出 $AE$ 和 $DE$。"
      },
      {
        "title": "检验结论①：证明 $\\triangle ABE\\sim\\triangle DEF$",
        "work": [
          "$\\because$ 点 $E$ 在边 $AD$ 上，$\\angle BEF=90^\\circ$",
          "$\\therefore\\angle AEB+\\angle DEF=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "$\\because\\angle A=90^\\circ$",
          "$\\therefore\\angle AEB+\\angle ABE=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle ABE=\\angle DEF$（同角的余角相等）",
          "又 $\\because\\angle A=\\angle D=90^\\circ$",
          "$\\therefore\\triangle ABE\\sim\\triangle DEF$（两角分别相等的两个三角形相似），结论①正确"
        ],
        "why": "边 $AD$ 上出现了 $\\angle A$、$\\angle BEF$、$\\angle D$ 三个直角，这就是典型的“一线三垂直”相似。"
      },
      {
        "title": "检验结论②和③：求 $CF$ 并核对比例式",
        "work": [
          "$\\because\\triangle ABE\\sim\\triangle DEF$",
          "$\\therefore\\dfrac{AB}{DE}=\\dfrac{BE}{EF}=\\dfrac{AE}{DF}$（相似三角形的对应边成比例）",
          "$\\dfrac{4}{2}=\\dfrac{5}{EF}$（代入 $AB=4$，$DE=2$，$BE=5$）",
          "$2=\\dfrac{5}{EF}$，解得 $EF=\\dfrac{5}{2}$",
          "$\\therefore CF=EF=\\dfrac{5}{2}\\ne 2$，结论③错误",
          "又 $\\because\\dfrac{AE}{BE}=\\dfrac{3}{5}$，而 $\\dfrac{DE}{EF}=\\dfrac{2}{\\frac{5}{2}}=\\dfrac{4}{5}$",
          "$\\therefore\\dfrac{AE}{BE}\\ne\\dfrac{DE}{EF}$，结论②错误（与 $AE$ 对应的是 $DF$，不是 $DE$）"
        ],
        "why": "按 $\\triangle ABE\\sim\\triangle DEF$ 的对应顶点顺序写出三组边比，就能同时检验②和③。"
      },
      {
        "title": "检验结论④：作 $EK\\perp BC$ 证明相似求 $\\dfrac{BM}{EN}$",
        "work": [
          "过点 $E$ 作 $EK\\perp BC$ 于点 $K$（图中红色虚线）",
          "$\\because\\angle A=\\angle ABC=\\angle EKB=90^\\circ$",
          "$\\therefore$ 四边形 $ABKE$ 是矩形（有三个角是直角的四边形是矩形），$\\therefore EK=AB=4$（矩形的对边相等）",
          "当点 $M$ 不与点 $C$ 重合时：",
          "$\\because EN\\perp BM$，垂足为 $H$",
          "$\\therefore\\angle BHN=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle CBM+\\angle BNH=90^\\circ$（直角三角形的两个锐角互余）",
          "在 $\\mathrm{Rt}\\triangle EKN$ 中，$\\angle KEN+\\angle KNE=90^\\circ$（直角三角形的两个锐角互余），且 $\\angle KNE$ 与 $\\angle BNH$ 是同一个角",
          "$\\therefore\\angle CBM=\\angle KEN$（同角的余角相等）",
          "又 $\\because\\angle C=\\angle EKN=90^\\circ$",
          "$\\therefore\\triangle BCM\\sim\\triangle EKN$（两角分别相等的两个三角形相似，对应图中蓝色和橙色三角形）",
          "$\\therefore\\dfrac{BM}{EN}=\\dfrac{BC}{EK}=\\dfrac{5}{4}$（相似三角形的对应边成比例）",
          "当点 $M$ 与点 $C$ 重合时，$BM=BC=5$，$EN$ 与 $EK$ 重合，$EN=4$，仍有 $\\dfrac{BM}{EN}=\\dfrac{5}{4}$",
          "因此结论④正确；由此可知，正确的结论是①④，共 $2$ 个"
        ],
        "why": "矩形内两条线段互相垂直，把其中一条放到直角三角形里，过另一条的端点向对边作垂线，就能造出一对相似直角三角形，把动线段之比化成定边 $BC$ 与 $AB$ 之比。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "正确的结论是①④，共 $2$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "漏判了结论④。点 $M$ 虽是动点，但 $BM$ 与 $EN$ 始终垂直，比值恒等于矩形的长宽比 $BC:AB=5:4$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "只有结论①和结论④正确，结论②写错了对应边，结论③应为 $CF=\\dfrac{5}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "多把结论②或结论③判对了。若不看对应顶点顺序，容易误以为 $\\dfrac{AE}{BE}=\\dfrac{DE}{EF}$；或把 $DE=2$ 误当成 $CF=2$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把错误的结论②和③都算成了正确。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 347.48\"><polygon points=\"51.18,290.46 342.98,290.46 342.98,208.75\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"226.26,57.02 226.26,290.46 291.63,290.46\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"51.18,57.02 51.18,290.46 342.98,290.46 342.98,57.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.18\" y1=\"290.46\" x2=\"226.26\" y2=\"57.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.26\" y1=\"57.02\" x2=\"342.98\" y2=\"144.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.18\" y1=\"290.46\" x2=\"342.98\" y2=\"144.56\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.18\" y1=\"290.46\" x2=\"342.98\" y2=\"208.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.26\" y1=\"57.02\" x2=\"291.63\" y2=\"290.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.26\" y1=\"57.02\" x2=\"226.26\" y2=\"290.46\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"333.98,290.46 333.98,281.46 342.98,281.46\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"226.26,281.46 235.26,281.46 235.26,290.46\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"266.44,230.19 264.28,222.48 271.99,220.32\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M74.29,283.99 A24,24 0 0,1 75.18,290.46\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M232.73,80.13 A24,24 0 0,1 226.26,81.02\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"51.18\" cy=\"57.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.18\" y=\"53.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"51.18\" cy=\"290.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.18\" y=\"304.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"342.98\" cy=\"290.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.98\" y=\"304.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"342.98\" cy=\"57.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.98\" y=\"53.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"226.26\" cy=\"57.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.26\" y=\"48.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"342.98\" cy=\"144.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.98\" y=\"148.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"342.98\" cy=\"208.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.98\" y=\"213.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"226.26\" cy=\"290.46\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"221.26\" y=\"308.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"291.63\" cy=\"290.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"287.63\" y=\"308.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"274.15\" cy=\"228.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"260.15\" y=\"250.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
        "caption": "过点 $E$ 作 $EK\\perp BC$，构造 $\\triangle BCM\\sim\\triangle EKN$ 检验结论④",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $EK\\perp BC$ 及垂足 $K$，$EK=AB=4$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle BCM$，与 $\\triangle EKN$ 相似；蓝色弧标出相等角 $\\angle CBM=\\angle KEN$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle EKN$，斜边 $EN$ 与 $BM$ 垂直"
          }
        ]
      }
    ],
    "check": "用勾股定理另算 $CF$ 检验结论③：设 $CF=x$，则 $EF=x$，$DF=4-x$。在 $\\mathrm{Rt}\\triangle DEF$ 中，$2^2+(4-x)^2=x^2$，展开得 $4+16-8x+x^2=x^2$，得 $8x=20$，$x=\\dfrac{5}{2}$，与相似求得的结果一致。",
    "pitfalls": [
      "结论②极具迷惑性：只看分子都是横边 $AE$、$DE$，忘记 $\\triangle ABE\\sim\\triangle DEF$ 中 $A$ 对 $D$、$B$ 对 $E$、$E$ 对 $F$，与 $AE$ 对应的是 $DF$ 而不是 $DE$。",
      "做结论④时以为点 $M$ 在运动、比值就会跟着变，没有想到作垂线构造相似把动比转化成矩形长宽的定比。"
    ],
    "summary": "矩形内出现折叠先用一线三垂直证相似、严查顶点对应；出现动线段互相垂直，向边作垂线造相似，把动线段比转化为矩形长宽之比。"
  },
  "11": {
    "answer": "$x_1=0$，$x_2=1$",
    "knowledge": [
      {
        "name": "用因式分解法解一元二次方程",
        "content": "把方程右边化成 $0$，左边分解成两个一次因式的积 $A\\cdot B=0$，再由 $A=0$ 或 $B=0$ 分别求解。方程两边含有相同的未知数公因式时，必须移项提公因式，绝不能两边直接除以未知数。"
      }
    ],
    "keys": [
      {
        "q": "$x^2=x$",
        "m": "两边都有因式 $x$，先把右边的 $x$ 移到左边变成 $x^2-x=0$，再提公因式 $x$。",
        "at": [
          [
            1,
            "移项得 $x^2-x=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "根是",
        "m": "写出方程的两个根，不要漏掉 $0$。"
      }
    ],
    "idea": "先移项使右边为 $0$，再提取公因式 $x$ 求解。",
    "steps": [
      {
        "title": "移项并因式分解",
        "work": [
          "原方程为 $x^2=x$",
          "移项得 $x^2-x=0$",
          "$x(x-1)=0$（提取公因式 $x$）",
          "$x=0$ 或 $x-1=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
          "$\\therefore x_1=0$，$x_2=1$"
        ],
        "why": "移项后左边两项都含 $x$，提公因式一步就能拆成两个一次方程。"
      }
    ],
    "end": [
      1,
      "$\\therefore x_1=0$，$x_2=1$"
    ],
    "check": "代入检验：当 $x=0$ 时，$0^2=0$ 成立；当 $x=1$ 时，$1^2=1$ 成立。",
    "pitfalls": [
      "方程两边直接同除以 $x$ 得到 $x=1$，漏掉了 $x=0$ 这个根。因为 $x$ 可能等于 $0$，不能做除数。"
    ],
    "summary": "解两边都含未知数公因式的一元二次方程：先移项归零，再提公因式，切忌直接约去未知数。"
  },
  "12": {
    "answer": "$\\frac{5}{3}$",
    "knowledge": [
      {
        "name": "设 $k$ 法求比例式的值",
        "content": "当几个比相等时，设它们的比值都等于 $k$（$k\\ne 0$），就能把每个字母都用含 $k$ 的式子表示，再代入所求分式约去 $k$。已知两个或几个字母的比、求齐次分式的值时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{2}=\\frac{b}{3}$",
        "m": "设两个比都等于 $k$，得到 $a=2k$，$b=3k$。",
        "at": [
          [
            1,
            "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a+b}{b}=$",
        "m": "代入 $a=2k$，$b=3k$ 化简约分。"
      }
    ],
    "idea": "用设 $k$ 法把 $a$ 和 $b$ 都换成含 $k$ 的式子，代入 $\\dfrac{a+b}{b}$ 约去 $k$。",
    "steps": [
      {
        "title": "设 $k$ 表示 $a$、$b$ 并代入化简",
        "work": [
          "因 $b$ 在分母中，$b\\ne 0$，设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$（$k\\ne 0$）",
          "$\\therefore a=2k$，$b=3k$（$\\dfrac{a}{2}=k$ 两边同乘 $2$，$\\dfrac{b}{3}=k$ 两边同乘 $3$）",
          "$\\dfrac{a+b}{b}=\\dfrac{2k+3k}{3k}$（代入 $a=2k$，$b=3k$）",
          "$=\\dfrac{5k}{3k}$（分子合并同类项）",
          "$=\\dfrac{5}{3}$（分子、分母同时约去 $k$）"
        ],
        "why": "不需要知道 $a$ 和 $b$ 具体是多少，只要知道它们都是 $k$ 的几倍，商里的 $k$ 就会自动约掉。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{5}{3}$"
    ],
    "check": "换一种拆项法检验：由 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 得 $\\dfrac{a}{b}=\\dfrac{2}{3}$，所以 $\\dfrac{a+b}{b}=\\dfrac{a}{b}+1=\\dfrac{2}{3}+1=\\dfrac{5}{3}$，一致。",
    "pitfalls": [
      "把 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 错看成 $a=3k$，$b=2k$，会错填 $\\dfrac{5}{2}$。"
    ],
    "summary": "已知相等的比求分式的值：设比值为 $k$，把所有字母都换成含 $k$ 的式子再代入约分。"
  },
  "13": {
    "answer": "2000",
    "knowledge": [
      {
        "name": "用频率估计概率（标记重捕法）",
        "content": "经过大量重复试验，某一事件发生的频率稳定在某个常数附近，就可以用这个常数估计该事件的概率。捕鱼估计总数时，满足 $\\dfrac{\\text{有标记的鱼数}}{\\text{鱼塘总鱼数}}\\approx\\text{有标记鱼的稳定频率}$。"
      }
    ],
    "keys": [
      {
        "q": "捕获 $50$ 条鱼，在每一条鱼身上做好标记",
        "m": "水塘里有标记的鱼总数是 $50$ 条，作为分子。",
        "at": [
          [
            1,
            "有标记的鱼共 $50$ 条"
          ]
        ]
      },
      {
        "q": "频率稳定在 $2.5\\%$ 左右",
        "m": "把稳定的频率 $2.5\\%=0.025$ 当作捞到有标记的鱼的概率估计值。",
        "at": [
          [
            1,
            "$\\dfrac{50}{x}=2.5\\%$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计有鱼",
        "m": "设鱼塘中约有 $x$ 条鱼，列方程求 $x$。"
      }
    ],
    "idea": "把稳定的频率 $2.5\\%$ 当作捞到标记鱼的概率，用“标记鱼数除以总鱼数等于概率”列方程。",
    "steps": [
      {
        "title": "列方程求水塘中鱼的总数",
        "work": [
          "设鱼塘中估计有鱼 $x$ 条，其中有标记的鱼共 $50$ 条",
          "多次实验后有记号的频率稳定在 $2.5\\%$ 左右，用频率估计概率，得 $\\dfrac{50}{x}=2.5\\%$",
          "$\\dfrac{50}{x}=0.025$（将 $2.5\\%$ 化成小数 $0.025$）",
          "$x=50\\div 0.025$（两边同乘 $x$，再同除以 $0.025$）",
          "$x=2000$"
        ],
        "why": "每条鱼被捞到的机会大致相同，有标记的鱼占总鱼数的比例约等于反复打捞时有标记鱼所占的频率。"
      }
    ],
    "end": [
      1,
      "$x=2000$"
    ],
    "check": "验算：$2000\\times 2.5\\%=2000\\times 0.025=50$，正好等于放归的 $50$ 条标记鱼，正确。",
    "pitfalls": [
      "把 $2.5\\%$ 错化成 $0.25$，错算成 $50\\div 0.25=200$。百分数化小数要把小数点向左移动两位，$2.5\\%=0.025$。"
    ],
    "summary": "标记重捕估总数：用标记数除以稳定的频率，转化百分数时注意小数点向左移两位。"
  },
  "14": {
    "answer": "$15-5\\sqrt{5}$",
    "knowledge": [
      {
        "name": "黄金分割",
        "content": "把一条线段 $AC$ 分成较长段 $AB$ 和较短段 $BC$，如果 $\\dfrac{AB}{AC}=\\dfrac{BC}{AB}$，那么点 $B$ 叫做线段 $AC$ 的黄金分割点，比值 $\\dfrac{\\sqrt{5}-1}{2}$ 叫做黄金比。求黄金分割后的较长段用 $AB=\\dfrac{\\sqrt{5}-1}{2}AC$，求较短段用 $BC=AC-AB$。"
      }
    ],
    "keys": [
      {
        "q": "$B$ 为 $AC$ 的黄金分割点（$AB>BC$）",
        "m": "$AB$ 是较长段，满足 $AB=\\dfrac{\\sqrt{5}-1}{2}AC$，$BC$ 是较短段。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$"
          ]
        ]
      },
      {
        "q": "$AC$ 的长度为 $10\\text{cm}$",
        "m": "代入 $AC=10$ 先算出 $AB$，再用 $10-AB$ 求 $BC$。",
        "at": [
          [
            1,
            "代入 $AC=10$"
          ]
        ]
      },
      {
        "q": "结果保留根号",
        "m": "易漏要求：最终结果写成含 $\\sqrt{5}$ 的精确形式，不要取近似小数。",
        "at": [
          [
            2,
            "结果保留根号"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$BC$ 的长度",
        "m": "务必看清问的是较短段 $BC$，不是较长段 $AB$。"
      }
    ],
    "idea": "先用黄金比求出较长线段 $AB$，再用总长 $AC$ 减去 $AB$ 求出较短线段 $BC$。",
    "steps": [
      {
        "title": "求较长段 $AB$ 的长",
        "work": [
          "$\\because$ 点 $B$ 为线段 $AC$ 的黄金分割点，且 $AB>BC$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$（黄金分割的定义）",
          "$AB=\\dfrac{\\sqrt{5}-1}{2}\\times 10$（代入 $AC=10$）",
          "$AB=5(\\sqrt{5}-1)=5\\sqrt{5}-5$（cm）"
        ],
        "why": "黄金比 $\\dfrac{\\sqrt{5}-1}{2}$ 对应的是“较长段除以总长”，所以先算出较长段 $AB$。"
      },
      {
        "title": "求较短段 $BC$ 的长",
        "work": [
          "$\\because A$，$B$，$C$ 三点在同一直线上，点 $B$ 在线段 $AC$ 上",
          "$\\therefore BC=AC-AB$",
          "$BC=10-(5\\sqrt{5}-5)$（代入 $AC=10$，$AB=5\\sqrt{5}-5$）",
          "$BC=10-5\\sqrt{5}+5$（去括号，括号前是负号，里面两项都要变号）",
          "$BC=15-5\\sqrt{5}$（cm，结果保留根号）"
        ],
        "why": "整条线段由 $AB$ 和 $BC$ 拼成，知道总长和较长段，一减就得较短段。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$BC=15-5\\sqrt{5}$"
    ],
    "check": "检验 $AB$ 与 $BC$ 之和：$(5\\sqrt{5}-5)+(15-5\\sqrt{5})=10=AC$，且 $5\\sqrt{5}-5\\approx 6.18>15-5\\sqrt{5}\\approx 3.82$，满足 $AB>BC$。",
    "pitfalls": [
      "没看清题目要求的是较短段 $BC$，算出较长段 $5\\sqrt{5}-5$ 就直接填上去。",
      "算 $10-(5\\sqrt{5}-5)$ 去括号时漏变 $-5$ 的符号，错写成 $10-5\\sqrt{5}-5=5-5\\sqrt{5}$（这是负数，长度不可能为负）。"
    ],
    "summary": "黄金分割求线段长：先看清求较长段还是较短段，较长段直接乘 $\\dfrac{\\sqrt{5}-1}{2}$，较短段用总长减较长段。"
  },
  "15": {
    "answer": "4",
    "knowledge": [
      {
        "name": "反比例函数比例系数 $k$ 的几何意义",
        "content": "过反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$）图象上任意一点向坐标轴作垂线，该点、垂足与原点所围成的直角三角形面积等于 $\\dfrac{1}{2}|k|$。题目给出与坐标轴平行的线段及与原点连成的三角形面积时，常用面积差转化成 $k$ 的差。"
      }
    ],
    "keys": [
      {
        "q": "第一象限的图象",
        "m": "两条曲线都在第一象限，所以 $k_1>0$，$k_2>0$，去掉绝对值号直接取正。",
        "at": [
          [
            1,
            "$\\because$ 两条曲线都在第一象限，$\\therefore k_1>0$，$k_2>0$"
          ]
        ]
      },
      {
        "q": "直线 $AB\\parallel x$ 轴",
        "m": "记直线 $AB$ 与 $y$ 轴交于点 $C$，则 $BC\\perp y$ 轴，得到两个直角三角形 $\\triangle AOC$ 和 $\\triangle BOC$。",
        "at": [
          [
            1,
            "$\\because$ 直线 $AB\\parallel x$ 轴，$\\therefore BC\\perp y$ 轴"
          ]
        ]
      },
      {
        "q": "$S_{\\triangle AOB}=2$",
        "m": "$\\triangle AOB$ 的面积等于 $\\triangle BOC$ 的面积减去 $\\triangle AOC$ 的面积，由此列方程求 $k_2-k_1$。",
        "at": [
          [
            2,
            "代入 $S_{\\triangle AOB}=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$k_2-k_1$ 的值",
        "m": "整体求出 $k_2-k_1$，不必分别求 $k_1$ 和 $k_2$。"
      }
    ],
    "idea": "标出直线 $AB$ 与 $y$ 轴的交点 $C$，用 $k$ 的几何意义分别表示 $\\triangle AOC$ 和 $\\triangle BOC$ 的面积，再作差等于 $2$。",
    "steps": [
      {
        "title": "用 $k_1$、$k_2$ 表示两个直角三角形的面积",
        "work": [
          "记直线 $AB$ 与 $y$ 轴的交点为点 $C$（图中红色点 $C$）",
          "$\\because$ 直线 $AB\\parallel x$ 轴，$\\therefore BC\\perp y$ 轴（图中红色直角符号）",
          "$\\because$ 两条曲线都在第一象限，$\\therefore k_1>0$，$k_2>0$（反比例函数图象在第一象限时比例系数为正）",
          "$\\because$ 点 $A$ 在 $y=\\dfrac{k_1}{x}$ 上，$AC\\perp y$ 轴，$\\therefore S_{\\triangle AOC}=\\dfrac{1}{2}|k_1|=\\dfrac{1}{2}k_1$（反比例函数比例系数 $k$ 的几何意义，图中蓝色区域）",
          "$\\because$ 点 $B$ 在 $y=\\dfrac{k_2}{x}$ 上，$BC\\perp y$ 轴，$\\therefore S_{\\triangle BOC}=\\dfrac{1}{2}|k_2|=\\dfrac{1}{2}k_2$（反比例函数比例系数 $k$ 的几何意义）"
        ],
        "why": "$\\triangle AOB$ 本身不是直角三角形，补上 $y$ 轴交点 $C$ 后就拆成了两个以原点和垂足为顶点的直角三角形。"
      },
      {
        "title": "作面积差求 $k_2-k_1$",
        "work": [
          "$\\because k_1<k_2$，在纵坐标相同时点 $A$ 的横坐标小于点 $B$ 的横坐标，点 $A$ 在线段 $CB$ 上",
          "$\\therefore S_{\\triangle AOB}=S_{\\triangle BOC}-S_{\\triangle AOC}$（图中橙色区域等于 $\\triangle BOC$ 减去蓝色区域）",
          "$2=\\dfrac{1}{2}k_2-\\dfrac{1}{2}k_1$（代入 $S_{\\triangle AOB}=2$，$S_{\\triangle BOC}=\\dfrac{1}{2}k_2$，$S_{\\triangle AOC}=\\dfrac{1}{2}k_1$）",
          "$2=\\dfrac{1}{2}(k_2-k_1)$（提取 $\\dfrac{1}{2}$）",
          "$k_2-k_1=4$（两边都乘 $2$）"
        ],
        "why": "两块直角三角形面积相减，正好把 $k_2-k_1$ 作为一个整体凑出来。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$k_2-k_1=4$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 327.86\"><polygon points=\"56.76,276.9 114.69,161.03 56.76,161.03\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"56.76,276.9 114.69,161.03 230.55,161.03\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"22\" y1=\"276.9\" x2=\"358\" y2=\"276.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.76\" y1=\"305.86\" x2=\"56.76\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,276.9 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M56.76,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"84.57,35.52 86.17,48.65 87.77,60.43 89.37,71.06 90.97,80.69 92.57,89.46 94.17,97.47 95.77,104.83 97.37,111.62 98.97,117.88 100.57,123.69 102.17,129.09 103.77,134.12 105.37,138.82 106.97,143.22 108.57,147.35 110.17,151.23 111.77,154.89 113.37,158.34 114.97,161.6 116.57,164.68 118.17,167.61 119.77,170.38 121.37,173.02 122.97,175.53 124.57,177.92 126.17,180.2 127.77,182.38 129.38,184.47 130.98,186.46 132.58,188.37 134.18,190.2 135.78,191.95 137.38,193.64 138.98,195.26 140.58,196.82 142.18,198.32 143.78,199.76 145.38,201.16 146.98,202.5 148.58,203.8 150.18,205.05 151.78,206.26 153.38,207.43 154.98,208.56 156.58,209.66 158.18,210.72 159.78,211.75 161.38,212.74 162.98,213.71 164.58,214.65 166.18,215.56 167.78,216.44 169.38,217.3 170.98,218.14 172.58,218.95 174.18,219.74 175.79,220.51 177.39,221.25 178.99,221.98 180.59,222.69 182.19,223.38 183.79,224.06 185.39,224.72 186.99,225.36 188.59,225.98 190.19,226.59 191.79,227.19 193.39,227.77 194.99,228.34 196.59,228.9 198.19,229.44 199.79,229.97 201.39,230.49 202.99,231 204.59,231.49 206.19,231.98 207.79,232.46 209.39,232.92 210.99,233.38 212.59,233.83 214.19,234.26 215.79,234.69 217.39,235.11 218.99,235.52 220.59,235.93 222.2,236.33 223.8,236.71 225.4,237.1 227,237.47 228.6,237.84 230.2,238.2 231.8,238.55 233.4,238.9 235,239.24 236.6,239.57 238.2,239.9 239.8,240.23 241.4,240.54 243,240.86 244.6,241.16 246.2,241.47 247.8,241.76 249.4,242.05 251,242.34 252.6,242.62 254.2,242.9 255.8,243.18 257.4,243.44 259,243.71 260.6,243.97 262.2,244.23 263.8,244.48 265.4,244.73 267,244.97 268.61,245.21 270.21,245.45 271.81,245.68 273.41,245.92 275.01,246.14 276.61,246.37 278.21,246.59 279.81,246.8 281.41,247.02 283.01,247.23 284.61,247.44 286.21,247.64 287.81,247.85 289.41,248.05 291.01,248.24 292.61,248.44 294.21,248.63 295.81,248.82 297.41,249.01 299.01,249.19 300.61,249.37 302.21,249.55 303.81,249.73 305.41,249.9 307.01,250.08 308.61,250.25 310.21,250.41 311.81,250.58 313.41,250.74 315.02,250.91 316.62,251.07 318.22,251.23 319.82,251.38 321.42,251.54 323.02,251.69 324.62,251.84 326.22,251.99 327.82,252.13 329.42,252.28 331.02,252.42 332.62,252.57 334.22,252.71 335.82,252.84 337.42,252.98 339.02,253.12 340.62,253.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"137.86,28.62 139.13,32.44 140.4,36.14 141.66,39.74 142.93,43.23 144.2,46.61 145.47,49.9 146.73,53.1 148,56.21 149.27,59.23 150.53,62.17 151.8,65.03 153.07,67.82 154.34,70.54 155.6,73.18 156.87,75.76 158.14,78.28 159.41,80.73 160.67,83.12 161.94,85.45 163.21,87.73 164.47,89.96 165.74,92.13 167.01,94.26 168.28,96.33 169.54,98.36 170.81,100.34 172.08,102.28 173.34,104.18 174.61,106.04 175.88,107.86 177.15,109.64 178.41,111.38 179.68,113.09 180.95,114.76 182.22,116.39 183.48,118 184.75,119.57 186.02,121.12 187.28,122.63 188.55,124.11 189.82,125.57 191.09,126.99 192.35,128.4 193.62,129.77 194.89,131.12 196.16,132.45 197.42,133.75 198.69,135.02 199.96,136.28 201.22,137.51 202.49,138.73 203.76,139.92 205.03,141.09 206.29,142.24 207.56,143.37 208.83,144.48 210.09,145.58 211.36,146.65 212.63,147.71 213.9,148.75 215.16,149.78 216.43,150.79 217.7,151.78 218.97,152.76 220.23,153.72 221.5,154.67 222.77,155.6 224.03,156.52 225.3,157.43 226.57,158.32 227.84,159.2 229.1,160.06 230.37,160.91 231.64,161.75 232.91,162.58 234.17,163.4 235.44,164.2 236.71,165 237.97,165.78 239.24,166.55 240.51,167.31 241.78,168.06 243.04,168.8 244.31,169.53 245.58,170.25 246.84,170.97 248.11,171.67 249.38,172.36 250.65,173.04 251.91,173.72 253.18,174.38 254.45,175.04 255.72,175.69 256.98,176.33 258.25,176.96 259.52,177.59 260.78,178.2 262.05,178.81 263.32,179.41 264.59,180.01 265.85,180.6 267.12,181.18 268.39,181.75 269.66,182.32 270.92,182.87 272.19,183.43 273.46,183.97 274.72,184.51 275.99,185.05 277.26,185.58 278.53,186.1 279.79,186.61 281.06,187.12 282.33,187.63 283.59,188.13 284.86,188.62 286.13,189.11 287.4,189.59 288.66,190.07 289.93,190.54 291.2,191.01 292.47,191.47 293.73,191.93 295,192.38 296.27,192.82 297.53,193.27 298.8,193.7 300.07,194.14 301.34,194.57 302.6,194.99 303.87,195.41 305.14,195.83 306.41,196.24 307.67,196.65 308.94,197.05 310.21,197.45 311.47,197.84 312.74,198.23 314.01,198.62 315.28,199.01 316.54,199.39 317.81,199.76 319.08,200.13 320.34,200.5 321.61,200.87 322.88,201.23 324.15,201.59 325.41,201.95 326.68,202.3 327.95,202.65 329.22,202.99 330.48,203.33 331.75,203.67 333.02,204.01 334.28,204.34 335.55,204.67 336.82,205 338.09,205.32 339.35,205.64 340.62,205.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.76\" y1=\"161.03\" x2=\"323.24\" y2=\"161.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.76\" y1=\"276.9\" x2=\"114.69\" y2=\"161.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.76\" y1=\"276.9\" x2=\"230.55\" y2=\"161.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"294.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"64.76\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"42.76\" y=\"292.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"56.76,170.03 65.76,170.03 65.76,161.03\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"56.76\" cy=\"161.03\" r=\"3\" fill=\"#e11d48\"/><text x=\"39.76\" y=\"166.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"114.69\" cy=\"161.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"117.69\" y=\"152.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"230.55\" cy=\"161.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"235.55\" y=\"152.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"271.1\" y=\"239.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">y = k<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">/x</tspan></text><text x=\"271.1\" y=\"173.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">y = k<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">/x</tspan></text></svg>",
        "caption": "直线 $AB$ 与 $y$ 轴交于点 $C$，$S_{\\triangle AOB}=S_{\\triangle BOC}-S_{\\triangle AOC}$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "直线 $AB$ 与 $y$ 轴的交点 $C$ 及直角标记（$BC\\perp y$ 轴）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle AOC$，面积等于 $\\dfrac{1}{2}k_1$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AOB$，面积等于 $\\dfrac{1}{2}k_2-\\dfrac{1}{2}k_1=2$"
          }
        ]
      }
    ],
    "check": "取具体数值检验：令 $k_1=2$，$k_2=6$（满足 $k_2-k_1=4$），取直线 $y=2$，交点为 $A(1,2)$、$B(3,2)$，则 $AB=3-1=2$，高 $OC=2$，$S_{\\triangle AOB}=\\dfrac{1}{2}\\times 2\\times 2=2$，完全符合。",
    "pitfalls": [
      "忘记直角三角形面积公式里的 $\\dfrac{1}{2}$，直接写成 $k_2-k_1=2$，错填 $2$。"
    ],
    "summary": "两条反比例函数曲线与平行于坐标轴的直线围成三角形：用直线与坐标轴的交点拆成两个直角三角形作面积差，再乘 $2$ 得到 $|k_2-k_1|$。"
  },
  "16": {
    "answer": "$\\frac{4\\sqrt{5}}{5}$",
    "knowledge": [
      {
        "name": "正方形中的“十字架”垂直模型",
        "content": "在正方形 $ABCD$ 中，如果在邻边 $AB$、$BC$ 上取点 $M$、$N$ 满足 $AM=BN$，那么由 SAS 可证 $\\triangle DAM\\cong\\triangle ABN$，进一步利用直角三角形两锐角互余可得 $MD\\perp AN$。"
      },
      {
        "name": "三角形中位线定理",
        "content": "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。已知对角线中点 $O$ 时，取邻边中点连线就能得到与边平行且长度为边长一半的线段。"
      },
      {
        "name": "勾股定理与相似三角形",
        "content": "求正方形内两条斜线段交点到中心的距离时，常分别过交点和中心向边作垂线，用相似三角形求出横向、纵向距离，再在直角三角形中用勾股定理求解。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$ 的边长为 $4$",
        "m": "$AD=AB=BC=4$，$\\angle DAB=\\angle ABC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形，边长为 $4$"
          ]
        ]
      },
      {
        "q": "$O$ 为对角线 $BD$ 的中点",
        "m": "取 $AD$ 中点 $E$ 连接 $OE$，$OE$ 是 $\\triangle DAB$ 的中位线，可得 $OE=2$ 且 $OE\\perp AD$。",
        "at": [
          [
            3,
            "$\\because$ 点 $O$ 是 $BD$ 的中点，点 $E$ 是 $AD$ 的中点"
          ]
        ]
      },
      {
        "q": "$BM=2AM$",
        "m": "结合 $AM+BM=AB=4$，可求出 $AM=\\dfrac{4}{3}$。",
        "at": [
          [
            1,
            "$\\because BM=2AM$，$AM+BM=AB=4$"
          ]
        ]
      },
      {
        "q": "$BN=AM$",
        "m": "结合 $DA=AB$ 和直角，证明 $\\triangle DAM\\cong\\triangle ABN$，从而推出 $\\angle APD=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because BN=AM$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$OP$ 的长",
        "m": "把 $OP$ 放进直角三角形 $OHP$ 中，求出两直角边 $OH$ 和 $PH$ 后用勾股定理。"
      }
    ],
    "idea": "先证 $\\triangle DAM\\cong\\triangle ABN$ 得到 $AN\\perp MD$；再过点 $P$ 作 $PF\\perp AD$，利用相似求出 $AF$ 和 $PF$；最后取 $AD$ 中点 $E$ 连 $OE$ 并作 $PH\\perp OE$，在 $\\mathrm{Rt}\\triangle OHP$ 中用勾股定理求 $OP$。",
    "steps": [
      {
        "title": "求 $AM$ 并证明 $\\angle APD=90^\\circ$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形，边长为 $4$",
          "$\\therefore DA=AB=4$，$\\angle DAM=\\angle ABN=90^\\circ$（正方形的四条边相等，四个角都是直角）",
          "$\\because BM=2AM$，$AM+BM=AB=4$",
          "$\\therefore AM+2AM=4$，$3AM=4$，$AM=\\dfrac{4}{3}$",
          "在 $\\triangle DAM$ 和 $\\triangle ABN$ 中：",
          "$DA=AB$，$\\angle DAM=\\angle ABN=90^\\circ$，$\\because BN=AM$（即 $AM=BN$）",
          "$\\therefore\\triangle DAM\\cong\\triangle ABN$（SAS）",
          "$\\therefore\\angle ADM=\\angle BAN$（全等三角形的对应角相等）",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle DAM$ 中，$\\angle ADM+\\angle AMD=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle BAN+\\angle AMD=90^\\circ$（等量代换），即 $\\angle PAM+\\angle PMA=90^\\circ$",
          "$\\therefore$ 在 $\\triangle APM$ 中，$\\angle APM=180^\\circ-90^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）",
          "$\\therefore\\angle APD=180^\\circ-\\angle APM=90^\\circ$（平角是 $180^\\circ$，图中蓝色直角符号）"
        ],
        "why": "看到正方形邻边上有相等线段 $AM=BN$，立刻证全等得垂直，这是打开后面相似关系的钥匙。"
      },
      {
        "title": "作 $PF\\perp AD$，用相似求 $AF$ 和 $PF$",
        "work": [
          "过点 $P$ 作 $PF\\perp AD$ 于点 $F$（图中红色虚线）",
          "$\\because\\angle DFP=\\angle DAM=90^\\circ$，$\\angle FDP=\\angle ADM$（公共角）",
          "$\\therefore\\triangle DFP\\sim\\triangle DAM$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DF}{PF}=\\dfrac{DA}{AM}=\\dfrac{4}{\\frac{4}{3}}=3$（相似三角形的对应边成比例）",
          "又 $\\because\\angle APF+\\angle FPD=\\angle APD=90^\\circ$，$\\angle FDP+\\angle FPD=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle APF=\\angle FDP=\\angle ADM$（同角的余角相等）",
          "又 $\\because\\angle PFA=\\angle DAM=90^\\circ$",
          "$\\therefore\\triangle PFA\\sim\\triangle DAM$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{PF}{AF}=\\dfrac{DA}{AM}=3$（相似三角形的对应边成比例）",
          "设 $AF=x$（$x>0$），则 $PF=3x$，$DF=3PF=9x$",
          "$\\because AF+DF=AD=4$",
          "$\\therefore x+9x=4$，$10x=4$，$x=\\dfrac{2}{5}$",
          "$\\therefore AF=\\dfrac{2}{5}$，$PF=3\\times\\dfrac{2}{5}=\\dfrac{6}{5}$"
        ],
        "why": "在直角三角形 $APD$ 里作斜边 $AD$ 上的高 $PF$，分出的两个小直角三角形都与 $\\triangle DAM$ 相似，直角边之比都是 $3:1$，设一个未知数 $x$ 就能避开根号直接算出 $AF$ 和 $PF$。"
      },
      {
        "title": "构造矩形 $EFPH$，求 $OH$ 和 $PH$",
        "work": [
          "取 $AD$ 的中点 $E$，连接 $OE$（图中蓝色虚线），再过点 $P$ 作 $PH\\perp OE$ 于点 $H$（图中红色虚线）",
          "$\\because$ 点 $O$ 是 $BD$ 的中点，点 $E$ 是 $AD$ 的中点",
          "$\\therefore OE\\parallel AB$，$OE=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 4=2$（三角形中位线定理），且 $AE=\\dfrac{1}{2}AD=2$",
          "$\\because AB\\perp AD$，$OE\\parallel AB$",
          "$\\therefore OE\\perp AD$，即 $\\angle FEH=90^\\circ$（两平行线中一条垂直于第三条直线，另一条也垂直于第三条直线，图中蓝色直角符号）",
          "$\\because\\angle PFE=\\angle FEH=\\angle EHP=90^\\circ$",
          "$\\therefore$ 四边形 $EFPH$ 是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore EH=PF=\\dfrac{6}{5}$，$PH=EF=AE-AF=2-\\dfrac{2}{5}=\\dfrac{8}{5}$（矩形的对边相等；因 $AF=\\dfrac{2}{5}<AE=2$，点 $F$ 在线段 $AE$ 上）",
          "$\\therefore OH=OE-EH=2-\\dfrac{6}{5}=\\dfrac{4}{5}$（因 $EH=\\dfrac{6}{5}<OE=2$，点 $H$ 在线段 $OE$ 上）"
        ],
        "why": "点 $O$ 和点 $P$ 到正方形两条邻边的距离都清楚了，用中位线 $OE$ 和垂线 $PH$ 就能把 $OP$ 放进直角三角形 $OHP$ 里。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle OHP$ 中用勾股定理求 $OP$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle OHP$（图中橙色区域）中，$\\angle OHP=90^\\circ$",
          "$OP=\\sqrt{OH^2+PH^2}$（勾股定理）",
          "$=\\sqrt{\\left(\\dfrac{4}{5}\\right)^2+\\left(\\dfrac{8}{5}\\right)^2}$（代入 $OH=\\dfrac{4}{5}$，$PH=\\dfrac{8}{5}$）",
          "$=\\sqrt{\\dfrac{16}{25}+\\dfrac{64}{25}}=\\sqrt{\\dfrac{80}{25}}=\\dfrac{4\\sqrt{5}}{5}$"
        ],
        "why": "两条直角边已经求出，直接用勾股定理并化简二次根式即可。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$=\\sqrt{\\dfrac{16}{25}+\\dfrac{64}{25}}=\\sqrt{\\dfrac{80}{25}}=\\dfrac{4\\sqrt{5}}{5}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\"><polygon points=\"200,200 145.23,200 145.23,309.54\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"63.08,336.92 336.92,336.92 336.92,63.08 63.08,63.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"336.92\" y1=\"336.92\" x2=\"63.08\" y2=\"63.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.08\" y1=\"336.92\" x2=\"336.92\" y2=\"245.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.36\" y1=\"336.92\" x2=\"63.08\" y2=\"63.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"200\" x2=\"145.23\" y2=\"309.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"200\" x2=\"63.08\" y2=\"200\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.23\" y1=\"309.54\" x2=\"63.08\" y2=\"309.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.23\" y1=\"309.54\" x2=\"145.23\" y2=\"200\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"137.64,312.07 135.11,304.48 142.7,301.95\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"71.08,309.54 71.08,301.54 63.08,301.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"153.23,200 153.23,208 145.23,208\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"71.08,200 71.08,208 63.08,208\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"63.08\" cy=\"336.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.08\" y=\"350.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"336.92\" cy=\"336.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"342.92\" y=\"350.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"336.92\" cy=\"63.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"342.92\" y=\"59.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"63.08\" cy=\"63.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.08\" y=\"59.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"200\" cy=\"200\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"207\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"154.36\" cy=\"336.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.36\" y=\"354.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"336.92\" cy=\"245.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.92\" y=\"250.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"145.23\" cy=\"309.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.23\" y=\"324.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"63.08\" cy=\"200\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"46.08\" y=\"205\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text><circle cx=\"63.08\" cy=\"309.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"46.08\" y=\"314.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"145.23\" cy=\"200\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"139.23\" y=\"191\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "作中位线 $OE$ 与垂线 $PF$、$PH$，在 $\\mathrm{Rt}\\triangle OHP$ 中求 $OP$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "中位线 $OE$（$E$ 为 $AD$ 中点）及直角 $\\angle APD$、$\\angle FEH$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "垂线 $PF\\perp AD$、$PH\\perp OE$ 及垂足 $F$、$H$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle OHP$，两直角边 $OH=\\dfrac{4}{5}$，$PH=\\dfrac{8}{5}$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没有把 $BM=2AM$ 换成 $AM=\\dfrac{4}{3}$，误把 $AM$ 当成 $2$，后面整道题数据全错。",
      "在 $\\triangle PFA\\sim\\triangle DAM$ 中写错对应边，把 $\\dfrac{PF}{AF}$ 错写成 $\\dfrac{1}{3}$ 而不是 $3$。由 $\\angle APF=\\angle ADM$ 可知，$PF$ 对应 $DA$，$AF$ 对应 $AM$。"
    ],
    "summary": "正方形中遇邻边等长线段先证垂直，再把动交点向边作垂线，利用直角三角形母子相似求到两边的距离，最后用勾股定理求到中心的距离。"
  },
  "17": {
    "answer": "$x_1=-1$，$x_2=-3$",
    "knowledge": [
      {
        "name": "用因式分解法解一元二次方程",
        "content": "对于 $x^2+(p+q)x+pq=0$，可以分解为 $(x+p)(x+q)=0$，从而直接解得 $x_1=-p$，$x_2=-q$。当常数项能拆成两个整数之积、且这两个整数之和等于一次项系数时，用因式分解法最简便。"
      }
    ],
    "keys": [
      {
        "q": "$x^2+4x+3=0$",
        "m": "常数项 $3=1\\times 3$，且 $1+3=4$ 正好是一次项系数，可以直接因式分解。",
        "at": [
          [
            1,
            "$(x+1)(x+3)=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解方程",
        "m": "求出方程的两个实数根。"
      }
    ],
    "idea": "把 $x^2+4x+3$ 因式分解成 $(x+1)(x+3)$，再令每个因式分别为 $0$ 求解。",
    "steps": [
      {
        "title": "因式分解求解",
        "work": [
          "原方程为 $x^2+4x+3=0$",
          "$(x+1)(x+3)=0$（因为 $1\\times 3=3$ 且 $1+3=4$，将左边因式分解）",
          "$x+1=0$ 或 $x+3=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
          "$\\therefore x_1=-1$，$x_2=-3$（移项）"
        ],
        "why": "方程二次项系数是 $1$，常数项 $3$ 只有 $1\\times 3$ 一组正因数，一眼就能配出一次项系数 $4$。"
      }
    ],
    "end": [
      1,
      "$\\therefore x_1=-1$，$x_2=-3$"
    ],
    "check": "代入检验：当 $x=-1$ 时，$(-1)^2+4\\times(-1)+3=1-4+3=0$；当 $x=-3$ 时，$(-3)^2+4\\times(-3)+3=9-12+3=0$，两个根都正确。",
    "pitfalls": [
      "从 $(x+1)(x+3)=0$ 写答案时忘记移项变号，错写成 $x_1=1$，$x_2=3$。"
    ],
    "summary": "解系数简单的整系数一元二次方程，先试因式分解，拆出两个一次因式后注意移项变号。"
  },
  "18": {
    "answer": "$\\triangle ABE\\cong\\triangle ADF$",
    "knowledge": [
      {
        "name": "菱形的性质",
        "content": "菱形的四条边都相等，菱形的对角相等。证明菱形中的两个三角形全等时，直接提取四边相等和对角相等作为条件。"
      },
      {
        "name": "三角形全等的判定（AAS）",
        "content": "两角分别相等且其中一组等角的对边相等的两个三角形全等。已知两个直角、一组等角和斜边相等时，用 AAS 即可直接证明全等。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD$ 是菱形",
        "m": "由菱形的性质直接得到 $AB=AD$ 和 $\\angle B=\\angle D$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ]
        ]
      },
      {
        "q": "$AE\\perp BC$ 于点 $E$，$AF\\perp CD$ 于点 $F$",
        "m": "垂直得到两个直角 $\\angle AEB=\\angle AFD=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because AE\\perp BC$，$AF\\perp CD$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle ABE\\cong\\triangle ADF$",
        "m": "把两组等角和一组等边凑齐，用 AAS 完成证明。"
      }
    ],
    "idea": "由菱形性质得到 $AB=AD$、$\\angle B=\\angle D$，由两条垂线得到两个直角，再用 AAS 证明两三角形全等。",
    "steps": [
      {
        "title": "由菱形性质和垂直条件凑齐三组条件",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore AB=AD$，$\\angle B=\\angle D$（菱形的四条边相等，菱形的对角相等）",
          "$\\because AE\\perp BC$，$AF\\perp CD$",
          "$\\therefore\\angle AEB=\\angle AFD=90^\\circ$（垂直的定义）"
        ],
        "why": "要证的两个三角形是 $\\triangle ABE$ 和 $\\triangle ADF$，先从题目条件里找出它们对应的边和角。"
      },
      {
        "title": "用 AAS 证明全等",
        "work": [
          "在 $\\triangle ABE$ 和 $\\triangle ADF$ 中：",
          "$\\angle AEB=\\angle AFD$（已证）",
          "$\\angle B=\\angle D$（已证）",
          "$AB=AD$（已证）",
          "$\\therefore\\triangle ABE\\cong\\triangle ADF$（AAS）"
        ],
        "why": "$AB$ 是 $\\angle AEB$ 的对边，$AD$ 是 $\\angle AFD$ 的对边，满足两角和其中一角的对边分别相等。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\triangle ABE\\cong\\triangle ADF$"
    ],
    "pitfalls": [
      "把判定依据误写成 HL。本题还没有证出直角边 $AE=AF$ 或 $BE=DF$，用的是两角一边，依据是 AAS 而不是 HL。"
    ],
    "summary": "菱形中证三角形全等：先用菱形四边相等、对角相等提取条件，再结合垂直得到的直角选准判定定理（这里是 AAS）。"
  },
  "19": {
    "answer": "树高为 $4$ 米",
    "knowledge": [
      {
        "name": "光的反射定律与相似测高",
        "content": "光在平面镜上反射时，反射角等于入射角，因此入射光线、反射光线与水平镜面的夹角也相等。加上人和树都垂直于地面得到的两个直角，就能证明两个直角三角形相似，再列比例式求高度。"
      }
    ],
    "keys": [
      {
        "q": "镜面反射的原理",
        "m": "法线 $OF\\perp AB$，反射角等于入射角（$\\angle COF=\\angle DOF$），因此光线与地面的夹角（即 $\\angle COF$ 与 $\\angle DOF$ 各自的余角）也相等，即 $\\angle COA=\\angle DOB$。",
        "at": [
          [
            1,
            "$\\because\\angle COF=\\angle DOF$"
          ]
        ]
      },
      {
        "q": "三点在同一水平线上",
        "m": "人和树都竖直立在水平地面上，得到 $\\angle CAO=\\angle DBO=90^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore\\angle CAO=\\angle DBO=90^\\circ$"
          ]
        ]
      },
      {
        "q": "眼睛与地面的高度为 $1.6$ 米，$OA=2.4$ 米，$OB=6$ 米",
        "m": "在题图中即 $CA=1.6$ 米，$OA=2.4$ 米，$OB=6$ 米，代入比例式即可求树高 $DB$。",
        "at": [
          [
            2,
            "代入 $CA=1.6$，$OA=2.4$，$OB=6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "树高",
        "m": "求出题图中线段 $DB$ 的长度。"
      }
    ],
    "idea": "先利用反射定律和地面垂直证 $\\triangle CAO\\sim\\triangle DBO$，再由对应边成比例算出树高 $DB$。",
    "steps": [
      {
        "title": "证明 $\\triangle CAO\\sim\\triangle DBO$",
        "work": [
          "在题图中，$CA$ 表示人的眼睛到地面的高度，$DB$ 表示树高，$OF$ 是过镜子点 $O$ 且垂直于地面 $AB$ 的虚线（法线）",
          "$\\because$ 点 $A$、$O$、$B$ 在同一水平线上，人和树均垂直于地面",
          "$\\therefore\\angle CAO=\\angle DBO=90^\\circ$，$\\angle AOF=\\angle BOF=90^\\circ$（垂直的定义）",
          "$\\because\\angle COF=\\angle DOF$（光的反射定律：反射角等于入射角）",
          "$\\therefore\\angle COA=90^\\circ-\\angle COF=90^\\circ-\\angle DOF=\\angle DOB$（等角的余角相等）",
          "$\\therefore\\triangle CAO\\sim\\triangle DBO$（两角分别相等的两个三角形相似）"
        ],
        "why": "镜面反射测高一定要先把反射角等于入射角转化成三角形内部的角 $\\angle COA=\\angle DOB$，才能证相似。"
      },
      {
        "title": "列比例式求树高 $DB$",
        "work": [
          "$\\because\\triangle CAO\\sim\\triangle DBO$",
          "$\\therefore\\dfrac{CA}{DB}=\\dfrac{OA}{OB}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.6}{DB}=\\dfrac{2.4}{6}$（代入 $CA=1.6$，$OA=2.4$，$OB=6$）",
          "$2.4\\times DB=1.6\\times 6$（交叉相乘）",
          "$2.4\\times DB=9.6$",
          "$DB=4$（米，两边同时除以 $2.4$）",
          "答：树高为 $4$ 米。"
        ],
        "why": "$CA$ 和 $DB$ 都是竖直高度，$OA$ 和 $OB$ 都是水平距离，分别对应。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$DB=4$"
    ],
    "check": "验算比值：$\\dfrac{1.6}{4}=0.4$，$\\dfrac{2.4}{6}=0.4$，两个比相等，正确。",
    "pitfalls": [
      "比例式写反，列成 $\\dfrac{1.6}{DB}=\\dfrac{6}{2.4}$，会错算成 $0.64$ 米（树比人还矮，一看就不合理）。"
    ],
    "summary": "镜面反射测高：先用反射角等于入射角推出与地面的夹角相等，证两直角三角形相似，再按“人高比树高等于人距镜比树距镜”列方程。"
  },
  "20": {
    "answer": "（1）$\\triangle ABC\\sim\\triangle DAC$；（2）$AC=4$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角与另一个三角形的两个角分别相等，那么这两个三角形相似。当两个三角形共用一个顶角（公共角）且题目又给了一对等角时，直接用此定理判定。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应顶点的连线是对应边，对应边的比相等。写比例式时严格按相似记号中的字母顺序对齐。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle CAD=\\angle B$",
        "m": "题目直接给出第一对相等的角。",
        "at": [
          [
            1,
            "$\\because\\angle B=\\angle CAD$"
          ]
        ]
      },
      {
        "q": "$\\angle C$ 同时是 $\\triangle ABC$ 和 $\\triangle DAC$ 的内角",
        "src": "题图",
        "m": "公共角 $\\angle C=\\angle C$ 是第二对相等的角。",
        "at": [
          [
            1,
            "$\\angle C=\\angle C$（公共角）"
          ]
        ]
      },
      {
        "q": "$BC=8$",
        "m": "$BC$ 是 $\\triangle ABC$ 的边，对应 $\\triangle DAC$ 中的边 $AC$。",
        "at": [
          [
            2,
            "代入 $BC=8$"
          ]
        ]
      },
      {
        "q": "$CD=2$",
        "m": "$CD$ 是 $\\triangle DAC$ 的边，对应 $\\triangle ABC$ 中的边 $AC$。",
        "at": [
          [
            2,
            "$CD=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AC$ 的长",
        "m": "由第（1）问的相似写出含 $AC$ 的比例式求解。"
      }
    ],
    "idea": "第（1）问用已知等角和公共角 $\\angle C$ 证相似；第（2）问按 $\\triangle ABC\\sim\\triangle DAC$ 的顶点顺序写出含 $AC$ 的比例式求出 $AC$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle ABC\\sim\\triangle DAC$",
        "work": [
          "在 $\\triangle ABC$ 和 $\\triangle DAC$ 中：",
          "$\\because\\angle B=\\angle CAD$（已知）",
          "$\\angle C=\\angle C$（公共角）",
          "$\\therefore\\triangle ABC\\sim\\triangle DAC$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\triangle DAC$ 在 $\\triangle ABC$ 的内部，共用 $\\angle C$，再配上已知的 $\\angle B=\\angle CAD$ 就凑够了两对等角。"
      },
      {
        "title": "（2）列比例式求 $AC$ 的长",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle DAC$（第（1）问已证）",
          "$\\therefore\\dfrac{AC}{CD}=\\dfrac{BC}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{AC}{2}=\\dfrac{8}{AC}$（代入 $BC=8$，$CD=2$）",
          "$AC^2=16$（交叉相乘）",
          "$\\because AC>0$（线段长度是正数）",
          "$\\therefore AC=4$"
        ],
        "why": "在 $\\triangle ABC\\sim\\triangle DAC$ 中，$A$ 对 $D$、$B$ 对 $A$、$C$ 对 $C$，所以第一、三字母连成的 $AC$ 对应 $DC$，第二、三字母连成的 $BC$ 对应 $AC$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore AC=4$"
    ],
    "pitfalls": [
      "写比例式时不看顶点对应顺序，把 $AC$ 和 $BC$ 错配成 $CD$ 的对应边，导致无法求出 $AC$。",
      "由 $AC^2=16$ 得出结果时忘记说明 $AC>0$，或者直接写成 $AC=\\pm 4$。"
    ],
    "summary": "公共角配一组等角构成母子相似模型：先证相似，再严格按顶点顺序找对应边，常会出现公共边平方等于两底边之积的形式。"
  },
  "21": {
    "answer": "（1）作图见图解，$P(-5, -1)$；（2）作图见图解；（3）$(2a, 2b)$",
    "knowledge": [
      {
        "name": "位似中心的作图确定",
        "content": "位似图形的每一组对应点所在的直线都经过位似中心。在网格中找位似中心时，分别连接两组或三组对应点并延长，它们的交点就是位似中心。"
      },
      {
        "name": "以原点为位似中心的坐标变化规律",
        "content": "在平面直角坐标系中，以原点 $O$ 为位似中心，位似比为 $k$ 时：新图形与原图形在原点同侧，对应点坐标为 $(kx,ky)$；在原点异侧，对应点坐标为 $(-kx,-ky)$。"
      }
    ],
    "keys": [
      {
        "q": "$O(0, 0)$，$A(-2, -1)$，$B(-1, -3)$",
        "m": "在题图方格纸中读出 $O_1(5,1)$、$A_1(1,-1)$、$B_1(3,-5)$ 后连线找交点 $P$；第（2）问把 $A$、$B$ 的坐标乘 $2$ 得新顶点。",
        "at": [
          [
            1,
            "连接对应点 $O_1$ 与 $O$"
          ],
          [
            2,
            "由 $A(-2,-1)$ 得"
          ]
        ]
      },
      {
        "q": "关于点 $P$ 为位似中心的位似图形",
        "m": "每组对应点的连线都经过点 $P$，把 $O_1O$、$A_1A$、$B_1B$ 连线延长，交点就是 $P$。",
        "at": [
          [
            1,
            "位似图形各组对应点的连线都相交于位似中心"
          ]
        ]
      },
      {
        "q": "以原点 $O$ 为位似中心，在位似中心的同侧",
        "m": "同侧位似时，横、纵坐标都乘正的位似比 $2$，符号不变。",
        "at": [
          [
            2,
            "横坐标和纵坐标都乘 $2$"
          ],
          [
            3,
            "横、纵坐标都乘 $2$"
          ]
        ]
      },
      {
        "q": "位似比为 $2:1$",
        "m": "$\\triangle OA_2B_2$ 是 $\\triangle OAB$ 放大 $2$ 倍得到的图形。",
        "at": [
          [
            2,
            "位似比为 $2:1$"
          ],
          [
            3,
            "位似比为 $2:1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "对应点 $M_2$ 的坐标",
        "m": "把内部点 $M(a,b)$ 的横、纵坐标都乘 $2$。"
      }
    ],
    "idea": "第（1）问连接三组对应点并延长，交点就是位似中心 $P$；第（2）问同侧放大 $2$ 倍，把 $A$、$B$ 的坐标都乘 $2$ 后描点连线；第（3）问按相同规律把 $(a,b)$ 乘 $2$。",
    "steps": [
      {
        "title": "（1）连线找位似中心 $P$ 并读出坐标",
        "work": [
          "由题图方格纸读出 $\\triangle O_1A_1B_1$ 的顶点坐标为 $O_1(5,1)$，$A_1(1,-1)$，$B_1(3,-5)$",
          "位似图形各组对应点的连线都相交于位似中心",
          "分别连接对应点 $O_1$ 与 $O$、$A_1$ 与 $A$、$B_1$ 与 $B$ 并向左延长（图中三条蓝色虚线）",
          "三条直线交于同一个格点 $P$，从原点向左数 $5$ 格、向下数 $1$ 格，可得 $P(-5,-1)$"
        ],
        "why": "连两条对应点连线就能定出交点，再连第三条可以顺便检验有没有画偏。"
      },
      {
        "title": "（2）计算顶点坐标并画出 $\\triangle OA_2B_2$",
        "work": [
          "$\\because$ 以原点 $O$ 为位似中心，在位似中心的同侧画位似图形，位似比为 $2:1$",
          "$\\therefore$ 把 $\\triangle OAB$ 各顶点的横坐标和纵坐标都乘 $2$（以原点为位似中心且在同侧的位似坐标变换规律）",
          "点 $O(0,0)$ 的对应点仍是 $O(0,0)$",
          "由 $A(-2,-1)$ 得 $A_2(-2\\times 2,\\ -1\\times 2)$，即 $A_2(-4,-2)$",
          "由 $B(-1,-3)$ 得 $B_2(-1\\times 2,\\ -3\\times 2)$，即 $B_2(-2,-6)$",
          "在方格纸中描出点 $A_2(-4,-2)$ 和点 $B_2(-2,-6)$，顺次连接 $O$、$A_2$、$B_2$，所得 $\\triangle OA_2B_2$（图中红色三角形）即为所求"
        ],
        "why": "原点是位似中心且在同侧，直接把横、纵坐标都乘 $2$ 就能精准定位每个新顶点。"
      },
      {
        "title": "（3）写出对应点 $M_2$ 的坐标",
        "work": [
          "图形上任意一点的坐标变化规律与顶点相同，将点 $M(a,b)$ 的横、纵坐标都乘 $2$",
          "$\\therefore$ 对应点 $M_2$ 的坐标为 $(2a,2b)$"
        ],
        "why": "同侧位似比为 $2:1$ 且中心为原点，图形内外的每个点都满足横、纵坐标同时乘 $2$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore$ 对应点 $M_2$ 的坐标为 $(2a,2b)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 336.06\"><polygon points=\"205.04,111.09 91.17,168.03 148.1,281.9\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"34.23\" y1=\"310.36\" x2=\"34.23\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.7\" y1=\"310.36\" x2=\"62.7\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"91.17\" y1=\"310.36\" x2=\"91.17\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.64\" y1=\"310.36\" x2=\"119.64\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"148.1\" y1=\"310.36\" x2=\"148.1\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"176.57\" y1=\"310.36\" x2=\"176.57\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205.04\" y1=\"310.36\" x2=\"205.04\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.5\" y1=\"310.36\" x2=\"233.5\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"261.97\" y1=\"310.36\" x2=\"261.97\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.44\" y1=\"310.36\" x2=\"290.44\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"318.91\" y1=\"310.36\" x2=\"318.91\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.37\" y1=\"310.36\" x2=\"347.37\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"375.84\" y1=\"310.36\" x2=\"375.84\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"310.36\" x2=\"375.84\" y2=\"310.36\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"281.9\" x2=\"375.84\" y2=\"281.9\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"253.43\" x2=\"375.84\" y2=\"253.43\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"224.96\" x2=\"375.84\" y2=\"224.96\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"196.5\" x2=\"375.84\" y2=\"196.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"168.03\" x2=\"375.84\" y2=\"168.03\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"139.56\" x2=\"375.84\" y2=\"139.56\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"111.09\" x2=\"375.84\" y2=\"111.09\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"82.63\" x2=\"375.84\" y2=\"82.63\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.23\" y1=\"54.16\" x2=\"375.84\" y2=\"54.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"20\" y1=\"111.09\" x2=\"410\" y2=\"111.09\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"205.04\" y1=\"316.06\" x2=\"205.04\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M410,111.09 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M205.04,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"347.37\" y1=\"82.63\" x2=\"62.7\" y2=\"139.56\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.5\" y1=\"139.56\" x2=\"62.7\" y2=\"139.56\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.44\" y1=\"253.43\" x2=\"62.7\" y2=\"139.56\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"205.04,111.09 148.1,139.56 176.57,196.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"347.37,82.63 233.5,139.56 290.44,253.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"205.04,111.09 91.17,168.03 148.1,281.9\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"406\" y=\"129.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"213.04\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"189.04\" y=\"105.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"148.1\" cy=\"139.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142.1\" y=\"157.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"176.57\" cy=\"196.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184.57\" y=\"190.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"347.37\" cy=\"82.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"353.37\" y=\"77.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"233.5\" cy=\"139.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217.5\" y=\"156.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"290.44\" cy=\"253.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296.44\" y=\"265.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"62.7\" cy=\"139.56\" r=\"3\" fill=\"#2563eb\"/><text x=\"44.7\" y=\"144.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"91.17\" cy=\"168.03\" r=\"3\" fill=\"#e11d48\"/><text x=\"67.17\" y=\"182.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"148.1\" cy=\"281.9\" r=\"3\" fill=\"#e11d48\"/><text x=\"124.1\" y=\"291.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "位似中心 $P(-5,-1)$ 与同侧放大后的 $\\triangle OA_2B_2$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对应点连线 $O_1O$、$A_1A$、$B_1B$ 及其交点 $P(-5,-1)$（第（1）问）"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "以原点 $O$ 为中心同侧位似比为 $2:1$ 的 $\\triangle OA_2B_2$（第（2）问）"
          }
        ]
      }
    ],
    "check": "核对点 $P(-5,-1)$ 到对应点的距离比：点 $O(0,0)$ 在点 $P(-5,-1)$ 右 $5$ 格、上 $1$ 格；点 $O_1(5,1)$ 在点 $P(-5,-1)$ 右 $10$ 格、上 $2$ 格，恰好是 $2$ 倍。点 $A$ 与 $A_1$、点 $B$ 与 $B_1$ 也是精确的 $2$ 倍，正确。",
    "pitfalls": [
      "第（1）问错把坐标原点 $O$ 当成 $\\triangle O_1A_1B_1$ 与 $\\triangle OAB$ 的位似中心，没有看清直线 $A_1A$ 并不经过原点。",
      "第（2）问漏看“同侧”，把坐标乘 $-2$ 画到了第一象限。"
    ],
    "summary": "网格位似题：找位似中心就连对应点找交点；以原点为中心画位似图形，同侧乘正位似比，异侧乘负位似比。"
  },
  "22": {
    "answer": "（1）$(0, -1)$、$(1, -1)$、$(2, -1)$、$(0, -2)$、$(1, -2)$、$(2, -2)$、$(0, 0)$、$(1, 0)$、$(2, 0)$；（2）$\\frac{2}{9}$",
    "knowledge": [
      {
        "name": "用列表法求两步随机试验的概率",
        "content": "一次试验包含两步、每一步有有限种等可能结果时，用表格列出所有组合，既不重复也不遗漏。所求概率等于满足条件的结果数除以所有等可能结果的总数。"
      },
      {
        "name": "点在一次函数图象上的条件",
        "content": "点 $(x,y)$ 在直线 $y=-x+1$ 上，当且仅当把点的横坐标代入 $-x+1$ 算出的结果正好等于该点的纵坐标 $y$。"
      }
    ],
    "keys": [
      {
        "q": "分别标有数字 $0$，$1$，$2$",
        "m": "横坐标 $x$ 有 $0$、$1$、$2$ 这 $3$ 种取值。",
        "at": [
          [
            1,
            "甲袋中 $x$ 有 $0$，$1$，$2$ 三种取值"
          ]
        ]
      },
      {
        "q": "分别标有数字 $-1$，$-2$，$0$",
        "m": "纵坐标 $y$ 有 $-1$、$-2$、$0$ 这 $3$ 种取值，两步共有 $3\\times 3=9$ 种坐标。",
        "at": [
          [
            1,
            "乙袋中 $y$ 有 $-1$，$-2$，$0$ 三种取值"
          ]
        ]
      },
      {
        "q": "完全相同的小球",
        "m": "保证每种结果出现的可能性相同，可以用“满足的结果数除以总结果数”算概率。",
        "at": [
          [
            2,
            "共有 $9$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "在函数 $y=-x+1$ 的图象上",
        "m": "把 $9$ 个点的横坐标逐个代入 $y=-x+1$，看算出的值是否等于纵坐标。",
        "at": [
          [
            2,
            "逐一检验是否满足 $y=-x+1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "概率",
        "m": "用满足条件的点数除以 $9$。"
      }
    ],
    "idea": "第（1）问列表列出甲袋 $3$ 个数与乙袋 $3$ 个数配成的全部 $9$ 个坐标；第（2）问逐个代入 $y=-x+1$ 筛选出满足条件的点再算概率。",
    "steps": [
      {
        "title": "（1）列表写出点 $M(x,y)$ 所有可能的坐标",
        "work": [
          "甲袋中 $x$ 有 $0$，$1$，$2$ 三种取值，乙袋中 $y$ 有 $-1$，$-2$，$0$ 三种取值",
          "列表见图解，点 $M(x,y)$ 所有可能的坐标为：",
          "$(0,-1)$，$(1,-1)$，$(2,-1)$，$(0,-2)$，$(1,-2)$，$(2,-2)$，$(0,0)$，$(1,0)$，$(2,0)$，共 $9$ 种"
        ],
        "why": "两次抽取相互独立，用 $3\\times 3$ 表格能把全部 $9$ 种有序数对不重不漏地排出来。"
      },
      {
        "title": "（2）检验各点并求概率",
        "work": [
          "由表格可知，共有 $9$ 种等可能的结果",
          "逐一检验是否满足 $y=-x+1$：",
          "当 $x=0$ 时，$-x+1=1$，而乙袋中没有 $1$，所以 $(0,-1)$、$(0,-2)$、$(0,0)$ 都不在图象上",
          "当 $x=1$ 时，$-x+1=0$，只有 $(1,0)$ 满足条件",
          "当 $x=2$ 时，$-x+1=-1$，只有 $(2,-1)$ 满足条件",
          "因此点 $M(x,y)$ 在函数 $y=-x+1$ 图象上的结果有 $(1,0)$ 和 $(2,-1)$，共 $2$ 种（图解表格中红色高亮的两格）",
          "$\\therefore P=\\dfrac{2}{9}$"
        ],
        "why": "按 $x=0,1,2$ 分别算出直线对应的 $y$ 值，再去乙袋里找有没有这个数，比 $9$ 个点逐个试算更不容易出错。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P=\\dfrac{2}{9}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 408 182\"><rect x=\"306\" y=\"56\" width=\"90\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"216\" y=\"132\" width=\"90\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"12\" x2=\"126\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"12\" x2=\"216\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"306\" y1=\"12\" x2=\"306\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"396\" y1=\"12\" x2=\"396\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"396\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"396\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"396\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"396\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"396\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"126\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"120\" y=\"30\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">甲袋 x</text><text x=\"18\" y=\"49\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">乙袋 y</text><text x=\"171\" y=\"40\" font-family=\"Times New Roman, serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">0</text><text x=\"261\" y=\"40\" font-family=\"Times New Roman, serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">1</text><text x=\"351\" y=\"40\" font-family=\"Times New Roman, serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><text x=\"69\" y=\"81\" font-family=\"Times New Roman, serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">−1</text><text x=\"171\" y=\"81\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(0, −1)</text><text x=\"261\" y=\"81\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(1, −1)</text><text x=\"351\" y=\"81\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(2, −1)</text><text x=\"69\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">−2</text><text x=\"171\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(0, −2)</text><text x=\"261\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(1, −2)</text><text x=\"351\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(2, −2)</text><text x=\"69\" y=\"157\" font-family=\"Times New Roman, serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">0</text><text x=\"171\" y=\"157\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(0, 0)</text><text x=\"261\" y=\"157\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(1, 0)</text><text x=\"351\" y=\"157\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(2, 0)</text></svg>",
        "caption": "第（1）问点 $M(x,y)$ 所有可能坐标的列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "在函数 $y=-x+1$ 图象上的 $2$ 个点：$(1,0)$ 和 $(2,-1)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把横坐标 $x$ 和纵坐标 $y$ 颠倒（把乙袋当成 $x$、甲袋当成 $y$），检验时会出错。题干明确规定甲袋是 $x$、乙袋是 $y$。"
    ],
    "summary": "两步抽数拼坐标求概率：先按题干分清横纵坐标并列表，再按横坐标代入函数式筛选满足条件的点。"
  },
  "23": {
    "answer": "生物园的长为 $6\\text{m}$，宽为 $5\\text{m}$",
    "knowledge": [
      {
        "name": "一元二次方程解决靠墙围面积问题",
        "content": "一面靠墙用篱笆围长方形时，篱笆只围三条边（两条垂直于墙的边和一条平行于墙的边）。设垂直于墙的一边为 $x$，则平行于墙的一边为“篱笆总长 $-2x$”。解出两个根后，必须检查平行于墙的一边是否超过墙长。"
      }
    ],
    "keys": [
      {
        "q": "$16\\text{m}$ 的篱笆",
        "m": "篱笆只围三面，设垂直于墙的一边长为 $x\\text{ m}$，则平行于墙的一边长为 $(16-2x)\\text{ m}$。",
        "at": [
          [
            1,
            "平行于墙的一边长为 $(16-2x)\\text{ m}$"
          ]
        ]
      },
      {
        "q": "墙长 $8\\text{m}$",
        "m": "易漏限制：平行于墙的一边不能超过 $8\\text{ m}$，求出两个解后必须逐个检验取舍。",
        "at": [
          [
            3,
            "$\\because 10>8$，超过墙长，舍去"
          ]
        ]
      },
      {
        "q": "面积是 $30\\text{m}^2$",
        "m": "长方形面积等于两条邻边的积，由此列出方程 $x(16-2x)=30$。",
        "at": [
          [
            1,
            "$x(16-2x)=30$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "生物园的长和宽",
        "m": "检验保留有效解后，写出生物园的长和宽。"
      }
    ],
    "idea": "设垂直于墙的边长为 $x\\text{ m}$，用 $16-2x$ 表示平行于墙的边长，由面积为 $30\\text{ m}^2$ 列方程求解，再用墙长 $8\\text{ m}$ 检验取舍。",
    "steps": [
      {
        "title": "设未知数并列方程",
        "work": [
          "设长方形生物园垂直于墙的一边长为 $x\\text{ m}$",
          "因为一面靠墙、另三面用总长 $16\\text{ m}$ 的篱笆围成，所以平行于墙的一边长为 $(16-2x)\\text{ m}$",
          "根据“长方形面积 $=$ 垂直于墙的边长 $\\times$ 平行于墙的边长 $=30\\text{ m}^2$”，列方程：",
          "$x(16-2x)=30$"
        ],
        "why": "设垂直于墙的边为 $x$，另一边是 $16-2x$，不含分数，比设平行于墙的边为 $x$ 计算更方便。"
      },
      {
        "title": "解一元二次方程",
        "work": [
          "$16x-2x^2=30$（去括号）",
          "$2x^2-16x+30=0$（移项，使二次项系数为正）",
          "$x^2-8x+15=0$（两边同时除以 $2$）",
          "$(x-3)(x-5)=0$（因式分解）",
          "$x-3=0$ 或 $x-5=0$",
          "$x_1=3$，$x_2=5$"
        ],
        "why": "先除以公因数 $2$，系数变小后一眼就能因式分解。"
      },
      {
        "title": "结合墙长 $8\\text{ m}$ 检验并作答",
        "work": [
          "当 $x=3$ 时，平行于墙的一边长为 $16-2\\times 3=10\\text{（m）}$，$\\because 10>8$，超过墙长，舍去",
          "当 $x=5$ 时，平行于墙的一边长为 $16-2\\times 5=6\\text{（m）}$，$\\because 6\\le 8$，没有超过墙长，可以围成",
          "答：生物园的长为 $6\\text{ m}$，宽为 $5\\text{ m}$。"
        ],
        "why": "靠墙的那条边必须借用墙壁，长度绝不能大于墙长 $8\\text{ m}$。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "答：生物园的长为 $6\\text{ m}$，宽为 $5\\text{ m}$。"
    ],
    "check": "验算：篱笆用去 $5+5+6=16\\text{（m）}$，面积为 $6\\times 5=30\\text{（m}^2\\text{）}$，靠墙边 $6\\text{ m}\\le 8\\text{ m}$，全部满足条件。",
    "pitfalls": [
      "解出 $x_1=3$、$x_2=5$ 后没有用墙长 $8\\text{ m}$ 检验，把“长 $10\\text{ m}$、宽 $3\\text{ m}$”也写进答案。",
      "忘记一面靠墙，按四面篱笆列成 $x(8-x)=30$，导致方程无实数解。"
    ],
    "summary": "靠墙围长方形应用题：三面用篱笆（设垂墙边为 $x$，靠墙边为总长减 $2x$），解完方程务必用墙长检验取舍。"
  },
  "24": {
    "answer": "（1）$(5-t)\\text{cm}$，$t\\text{cm}$；（2）$t=\\frac{20}{9}$；（3）存在，$t=\\frac{20}{13}$",
    "knowledge": [
      {
        "name": "相似三角形的对应边成比例",
        "content": "用“$\\sim$”写出两个三角形相似时，对应顶点已经按顺序一一对齐。已知 $\\triangle APQ\\sim\\triangle ABC$，直接写 $\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$ 列方程求解。"
      },
      {
        "name": "等腰三角形的“三线合一”",
        "content": "等腰三角形底边上的高也是底边上的中线。当动点满足 $PC=PQ$ 时，过点 $P$ 作底边 $CQ$ 的垂线 $PD$，垂足 $D$ 就是 $CQ$ 的中点，即 $CD=\\dfrac{1}{2}CQ$。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$，$AC=4\\text{cm}$，$BC=3\\text{cm}$",
        "m": "先在 $\\mathrm{Rt}\\triangle ABC$ 中用勾股定理算出斜边 $AB=5\\text{ cm}$。",
        "at": [
          [
            1,
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{4^2+3^2}=5$"
          ]
        ]
      },
      {
        "q": "速度为 $1\\text{cm/s}$",
        "m": "运动 $t\\text{ s}$ 后，两点走过的路程都是 $t\\text{ cm}$，即 $BP=t$，$AQ=t$。",
        "at": [
          [
            1,
            "$BP=t$，$AQ=t$"
          ]
        ]
      },
      {
        "q": "$0<t<4$",
        "m": "易漏范围：算出的 $t$ 必须落在 $0$ 与 $4$ 之间才成立。",
        "at": [
          [
            2,
            "满足 $0<t<4$"
          ],
          [
            4,
            "满足 $0<\\dfrac{20}{13}<4$"
          ]
        ]
      },
      {
        "q": "$\\triangle APQ\\sim\\triangle ABC$",
        "m": "用了相似符号“$\\sim$”，对应顶点已经固定为 $A$ 对 $A$、$P$ 对 $B$、$Q$ 对 $C$，无需分类讨论。",
        "at": [
          [
            2,
            "$\\because\\triangle APQ\\sim\\triangle ABC$"
          ]
        ]
      },
      {
        "q": "$PC=PQ$",
        "m": "$\\triangle PCQ$ 以 $CQ$ 为底，过点 $P$ 作 $PD\\perp AC$ 于点 $D$，由三线合一得 $CD=DQ=\\dfrac{1}{2}CQ$。",
        "at": [
          [
            3,
            "$\\because PC=PQ$，$PD\\perp CQ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出此时 $t$ 的值",
        "m": "用含 $t$ 的式子表示 $CD$ 和 $CQ$，再解方程求出 $t$。"
      }
    ],
    "idea": "第（1）问先算斜边 $AB=5$，再用减法表出 $AP$；第（2）问按相似顶点顺序直接列比例式；第（3）问作 $PD\\perp AC$，利用三线合一和 $\\triangle APD\\sim\\triangle ABC$ 列方程求 $t$。",
    "steps": [
      {
        "title": "（1）求斜边 $AB$，表示 $AP$ 和 $AQ$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$AC=4\\text{ cm}$，$BC=3\\text{ cm}$",
          "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{4^2+3^2}=5$（cm，勾股定理）",
          "运动时间为 $t\\text{ s}$，两点速度均为 $1\\text{ cm/s}$，所以 $BP=t$，$AQ=t$（单位：cm）",
          "$\\therefore AP=AB-BP=(5-t)\\text{ cm}$，$AQ=t\\text{ cm}$"
        ],
        "why": "点 $P$ 是从点 $B$ 出发向点 $A$ 运动，走过的路程是 $BP$，所以剩下的 $AP$ 要用 $AB$ 减去 $BP$。"
      },
      {
        "title": "（2）利用 $\\triangle APQ\\sim\\triangle ABC$ 求 $t$",
        "work": [
          "$\\because\\triangle APQ\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{5-t}{5}=\\dfrac{t}{4}$（代入 $AP=5-t$，$AB=5$，$AQ=t$，$AC=4$）",
          "$4(5-t)=5t$（交叉相乘）",
          "$20-4t=5t$（去括号）",
          "$9t=20$（移项、合并同类项）",
          "$t=\\dfrac{20}{9}$（两边都除以 $9$，满足 $0<t<4$）",
          "此时 $\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}=\\dfrac{5}{9}$ 且 $\\angle A=\\angle A$（公共角），由两边成比例且夹角相等可知 $\\triangle APQ\\sim\\triangle ABC$，故当 $t=\\dfrac{20}{9}$ 时，$\\triangle APQ\\sim\\triangle ABC$"
        ],
        "why": "题目直接写出 $\\triangle APQ\\sim\\triangle ABC$，对应边已经确定，$AP$ 对 $AB$，$AQ$ 对 $AC$。"
      },
      {
        "title": "（3）作高 $PD\\perp AC$，把 $PC=PQ$ 转化为线段等式",
        "work": [
          "假设存在某一时刻使 $PC=PQ$（图中蓝色虚线连接 $PC$）",
          "过点 $P$ 作 $PD\\perp AC$ 于点 $D$（图中红色虚线）",
          "$\\because PC=PQ$，$PD\\perp CQ$",
          "$\\therefore CD=DQ=\\dfrac{1}{2}CQ$（等腰三角形底边上的高平分底边）",
          "$\\because CQ=AC-AQ=4-t$",
          "$\\therefore CD=\\dfrac{1}{2}(4-t)=2-\\dfrac{1}{2}t$"
        ],
        "why": "动点题里出现两斜边相等 $PC=PQ$，作底边 $CQ$ 上的高把等腰条件转化为水平边 $AC$ 上的中点关系，就能避开复杂的平方运算。"
      },
      {
        "title": "（3）利用 $\\triangle APD\\sim\\triangle ABC$ 另表 $CD$ 并求解 $t$",
        "work": [
          "$\\because PD\\perp AC$，$\\angle ACB=90^\\circ$",
          "$\\therefore\\angle ADP=\\angle ACB=90^\\circ$（垂直的定义）",
          "又 $\\because\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle APD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AP}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{AD}{4}=\\dfrac{5-t}{5}$（代入 $AC=4$，$AP=5-t$，$AB=5$）",
          "$AD=\\dfrac{4(5-t)}{5}=4-\\dfrac{4}{5}t$（两边都乘 $4$）",
          "$\\therefore CD=AC-AD=4-\\left(4-\\dfrac{4}{5}t\\right)=\\dfrac{4}{5}t$",
          "由第 3 步与本步对 $CD$ 的两个表达式相等，得 $\\dfrac{4}{5}t=2-\\dfrac{1}{2}t$",
          "$8t=20-5t$（两边同时乘 $10$ 去分母）",
          "$13t=20$（移项、合并同类项）",
          "$t=\\dfrac{20}{13}$（两边都除以 $13$，满足 $0<\\dfrac{20}{13}<4$）",
          "此时 $PD\\perp CQ$ 且 $CD=DQ$，由线段垂直平分线的性质可知确有 $PC=PQ$",
          "$\\therefore$ 存在，此时 $t=\\dfrac{20}{13}$"
        ],
        "why": "两条路算出同一条线段 $CD$，令它们相等就得到关于 $t$ 的一元一次方程。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore$ 存在，此时 $t=\\dfrac{20}{13}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 328.8\"><polygon points=\"145.23,119.76 57.6,267.64 232.86,267.64\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"342.4,267.64 57.6,54.04 57.6,267.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.23\" y1=\"119.76\" x2=\"232.86\" y2=\"267.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.23\" y1=\"119.76\" x2=\"57.6\" y2=\"267.64\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.23\" y1=\"119.76\" x2=\"145.23\" y2=\"267.64\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"67.6,267.64 67.6,257.64 57.6,257.64\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"145.23,258.64 154.23,258.64 154.23,267.64\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"106.58\" y1=\"196.76\" x2=\"96.25\" y2=\"190.64\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"194.21\" y1=\"190.64\" x2=\"183.88\" y2=\"196.76\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"99.42\" y1=\"262.64\" x2=\"99.42\" y2=\"272.64\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"103.42\" y1=\"262.64\" x2=\"103.42\" y2=\"272.64\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"187.05\" y1=\"262.64\" x2=\"187.05\" y2=\"272.64\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"191.05\" y1=\"262.64\" x2=\"191.05\" y2=\"272.64\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"57.6\" cy=\"267.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.6\" y=\"281.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"342.4\" cy=\"267.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.4\" y=\"281.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.6\" cy=\"54.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.6\" y=\"52.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"145.23\" cy=\"119.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"151.23\" y=\"111.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"232.86\" cy=\"267.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228.86\" y=\"285.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"145.23\" cy=\"267.64\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"140.23\" y=\"285.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
        "caption": "第（3）问在 $t=\\dfrac{20}{13}$ 时作 $PD\\perp AC$，由三线合一得 $CD=DQ$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "连线 $PC$ 及单刻度标出等腰条件 $PC=PQ$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助高 $PD\\perp AC$ 及垂足 $D$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "双刻度标出三线合一结论 $CD=DQ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等腰三角形 $\\triangle PQC$"
          }
        ]
      }
    ],
    "check": "代入 $t=\\dfrac{20}{13}$ 检验：$AQ=\\dfrac{20}{13}$，$CQ=4-\\dfrac{20}{13}=\\dfrac{32}{13}$，$CD=\\dfrac{4}{5}\\times\\dfrac{20}{13}=\\dfrac{16}{13}=\\dfrac{1}{2}CQ$，$DQ=\\dfrac{32}{13}-\\dfrac{16}{13}=\\dfrac{16}{13}=CD$，满足 $PC=PQ$，正确。",
    "pitfalls": [
      "第（1）问没有看清点 $P$ 是从 $B$ 向 $A$ 走，把 $AP$ 错写成 $t$，导致后面（2）（3）两问全错。",
      "第（2）问要注意区分符号“$\\triangle APQ\\sim\\triangle ABC$”（顶点对应固定，只有一种情况）与中文表述“以 $A,P,Q$ 为顶点的三角形与 $\\triangle ABC$ 相似”（需分两种情况讨论）。"
    ],
    "summary": "动点等腰三角形问题：作底边上的高把等腰转化成中点，再用相似把垂足位置用 $t$ 表示出来列一次方程。"
  },
  "25": {
    "answer": "（1）一次函数为 $y=x+1$，反比例函数为 $y=\\frac{2}{x}$；（2）$B(-2, -1)$，$S_{\\triangle AOB}=\\frac{3}{2}$；（3）$M(0, -3)$",
    "knowledge": [
      {
        "name": "一次函数与反比例函数的交点",
        "content": "把已知点坐标代入解析式求待定系数；求两个函数图象的交点坐标，只需把两个表达式联立成方程组，消去 $y$ 解一元二次方程。"
      },
      {
        "name": "用坐标轴分割求三角形面积",
        "content": "三角形的顶点在原点、另外两个顶点在 $y$ 轴两侧时，以直线与 $y$ 轴的交点线段 $OC$ 为公共底，把大三角形拆成左右两个三角形面积相加，即 $S_{\\triangle AOB}=\\dfrac{1}{2}OC\\cdot(|x_A|+|x_B|)$。"
      },
      {
        "name": "矩形的性质与等腰直角三角形",
        "content": "矩形的四个角都是直角，对边平行且相等。当直线的倾斜角使得垂线构成的直角三角形两直角边相等时，利用 $45^\\circ$ 等腰直角三角形可以直接算出直角顶点在坐标轴上的对应点。"
      }
    ],
    "keys": [
      {
        "q": "与 $y$ 轴交于点 $C(0, 1)$",
        "m": "代入 $y=x+b$ 立刻得 $b=1$；第（2）问还用 $OC=1$ 作公共底求 $\\triangle AOB$ 的面积。",
        "at": [
          [
            1,
            "把点 $C(0,1)$ 代入 $y=x+b$"
          ],
          [
            3,
            "$\\therefore OC=1$"
          ]
        ]
      },
      {
        "q": "交于点 $A(a, 2)$",
        "m": "点 $A$ 同时在直线和反比例函数图象上，先代入直线求出 $a$，再代入反比例函数求出 $k$。",
        "at": [
          [
            1,
            "把点 $A(a,2)$ 代入 $y=x+1$"
          ]
        ]
      },
      {
        "q": "点 $M$ 为 $y$ 轴上的一个动点",
        "m": "点 $M$ 在 $y$ 轴上，横坐标为 $0$，与点 $C$、垂足 $E$ 共线。",
        "at": [
          [
            4,
            "$\\because$ 点 $M$ 在 $y$ 轴上"
          ]
        ]
      },
      {
        "q": "四边形 $ABMN$ 是矩形",
        "m": "按顶点顺序 $A,B,M,N$，$AB$ 与 $BM$ 是邻边，因此必有 $\\angle ABM=90^\\circ$。",
        "at": [
          [
            4,
            "$\\because$ 四边形 $ABMN$ 是矩形"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出 $M$ 点坐标",
        "m": "由 $\\angle CBM=90^\\circ$ 和等腰直角三角形算出点 $M$ 的纵坐标。"
      }
    ],
    "idea": "第（1）问依次代入点 $C$ 和点 $A$ 求解析式；第（2）问联立求点 $B$，用 $OC$ 把 $\\triangle AOB$ 拆成左右两部分算面积；第（3）问由矩形得 $\\angle ABM=90^\\circ$，作 $BE\\perp y$ 轴发现等腰直角三角形求出点 $M$。",
    "steps": [
      {
        "title": "（1）求一次函数和反比例函数的解析式",
        "work": [
          "把点 $C(0,1)$ 代入 $y=x+b$，得 $0+b=1$，解得 $b=1$",
          "$\\therefore$ 一次函数的解析式为 $y=x+1$",
          "$\\because$ 点 $A(a,2)$ 在直线 $y=x+1$ 上",
          "把点 $A(a,2)$ 代入 $y=x+1$，得 $a+1=2$，解得 $a=1$",
          "$\\therefore$ 点 $A$ 的坐标为 $(1,2)$",
          "$\\because$ 点 $A(1,2)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
          "$\\therefore k=1\\times 2=2$",
          "$\\therefore$ 反比例函数的解析式为 $y=\\dfrac{2}{x}$"
        ],
        "why": "一次函数 $y=x+b$ 只有一个未知数 $b$，先用已知点 $C$ 求出 $b$，再顺藤摸瓜求出点 $A$ 和 $k$。"
      },
      {
        "title": "（2）联立解析式求点 $B$ 的坐标",
        "work": [
          "联立 $y=x+1$ 与 $y=\\dfrac{2}{x}$，得 $x+1=\\dfrac{2}{x}$",
          "$x^2+x=2$（两边同乘 $x$，$x\\ne 0$）",
          "$x^2+x-2=0$（移项）",
          "$(x+2)(x-1)=0$（因式分解）",
          "解得 $x_1=1$，$x_2=-2$",
          "其中 $x=1$ 对应点 $A(1,2)$；当 $x=-2$ 时，$y=-2+1=-1$",
          "$\\therefore$ 点 $B$ 的坐标为 $(-2,-1)$"
        ],
        "why": "两个函数图象的交点同时满足两个解析式，联立求解得到的另一个根就是点 $B$ 的横坐标。"
      },
      {
        "title": "（2）分割求 $\\triangle AOB$ 的面积",
        "work": [
          "连接 $OA$、$OB$（图中绿色虚线），$y$ 轴上的线段 $OC$ 将 $\\triangle AOB$（图中绿色区域）分成 $\\triangle AOC$ 和 $\\triangle BOC$",
          "$\\because C(0,1)$，$\\therefore OC=1$",
          "$\\triangle AOC$ 中，以 $OC$ 为底，点 $A(1,2)$ 到 $y$ 轴的距离为高，高为 $1$",
          "$\\triangle BOC$ 中，以 $OC$ 为底，点 $B(-2,-1)$ 到 $y$ 轴的距离为高，高为 $|-2|=2$",
          "$\\therefore S_{\\triangle AOB}=S_{\\triangle AOC}+S_{\\triangle BOC}=\\dfrac{1}{2}\\times 1\\times 1+\\dfrac{1}{2}\\times 1\\times 2=\\dfrac{1}{2}+1=\\dfrac{3}{2}$"
        ],
        "why": "$\\triangle AOB$ 三条边都不在坐标轴上，沿着 $y$ 轴切开后，两个小三角形都以 $OC$ 为底，高直接就是横坐标的绝对值。"
      },
      {
        "title": "（3）作 $BE\\perp y$ 轴，利用等腰直角三角形求点 $M$ 的坐标",
        "work": [
          "$\\because$ 四边形 $ABMN$ 是矩形",
          "$\\therefore\\angle ABM=90^\\circ$（矩形的四个角都是直角，图中红色直角符号）",
          "$\\because$ 点 $C(0,1)$ 在线段 $AB$ 上，$\\therefore\\angle CBM=\\angle ABM=90^\\circ$",
          "过点 $B(-2,-1)$ 作 $BE\\perp y$ 轴于点 $E$（图中蓝色虚线），则点 $E$ 的坐标为 $(0,-1)$",
          "$\\therefore BE=|-2|=2$，$CE=1-(-1)=2$",
          "在 $\\mathrm{Rt}\\triangle BEC$ 中，$\\angle BEC=90^\\circ$，$BE=CE=2$",
          "$\\therefore\\angle BCE=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
          "$\\because$ 点 $M$ 在 $y$ 轴上且 $\\angle CBM=90^\\circ$",
          "点 $M$ 不能与点 $C$ 重合（否则 $A$、$B$、$M$ 三点共线，构不成矩形）；若点 $M$ 在点 $C$ 上方，则 $\\angle BCM=180^\\circ-45^\\circ=135^\\circ$，此时 $\\angle BCM+\\angle CBM=135^\\circ+90^\\circ=225^\\circ>180^\\circ$，与 $\\triangle BCM$ 内角和为 $180^\\circ$ 矛盾，因此点 $M$ 必在点 $C$ 下方，且 $\\angle BCM=45^\\circ$",
          "在 $\\mathrm{Rt}\\triangle BEC$ 中，$\\angle CBE=90^\\circ-45^\\circ=45^\\circ<90^\\circ=\\angle CBM$，所以点 $M$ 必在点 $E$ 下方（此时 $\\angle BME$ 与 $\\angle BMC$ 是同一个角）",
          "在 $\\mathrm{Rt}\\triangle CBM$ 中，$\\angle BMC=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "在 $\\mathrm{Rt}\\triangle BEM$ 中，$\\angle BEM=90^\\circ$，$\\angle BME=45^\\circ$",
          "$\\therefore\\angle EBM=90^\\circ-45^\\circ=45^\\circ=\\angle BME$（直角三角形的两个锐角互余）",
          "$\\therefore EM=BE=2$（等角对等边）",
          "$\\because$ 点 $E$ 为 $(0,-1)$，点 $M$ 在点 $E$ 下方 $2$ 个单位处",
          "$\\therefore$ 点 $M$ 的纵坐标为 $-1-2=-3$，即 $M(0,-3)$",
          "又因点 $N$ 是平面内任意一点，将点 $M(0,-3)$ 按点 $B(-2,-1)$ 到点 $A(1,2)$ 的平移方向（向右 $3$ 个单位、向上 $3$ 个单位）平移得点 $N(3,0)$，可使 $MN\\parallel AB$ 且 $MN=AB$，结合 $\\angle ABM=90^\\circ$，所得四边形 $ABMN$（图中红色虚线补成的矩形）确为矩形",
          "$\\therefore$ 点 $M$ 的坐标为 $(0,-3)$"
        ],
        "why": "作 $BE\\perp y$ 轴后发现 $BE=CE=2$，立即认出 $45^\\circ$ 角，不用解复杂方程就能一眼推出 $EM=BE=2$。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "$\\therefore$ 点 $M$ 的坐标为 $(0,-3)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 410\"><polygon points=\"242.6,102.22 192.47,202.49 92.19,252.63\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"202.49\" x2=\"388\" y2=\"202.49\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"192.47\" y1=\"388\" x2=\"192.47\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,202.49 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M192.47,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"220.54,23.43 221.53,29.5 222.51,35.16 223.49,40.47 224.48,45.45 225.46,50.13 226.45,54.54 227.43,58.71 228.41,62.64 229.4,66.37 230.38,69.9 231.37,73.25 232.35,76.44 233.33,79.48 234.32,82.37 235.3,85.13 236.29,87.76 237.27,90.28 238.25,92.69 239.24,95 240.22,97.22 241.21,99.34 242.19,101.39 243.17,103.35 244.16,105.23 245.14,107.05 246.12,108.8 247.11,110.49 248.09,112.12 249.08,113.69 250.06,115.2 251.04,116.67 252.03,118.09 253.01,119.46 254,120.79 254.98,122.07 255.96,123.32 256.95,124.53 257.93,125.7 258.92,126.84 259.9,127.94 260.88,129.01 261.87,130.05 262.85,131.07 263.84,132.05 264.82,133.01 265.8,133.94 266.79,134.85 267.77,135.73 268.76,136.59 269.74,137.43 270.72,138.25 271.71,139.05 272.69,139.83 273.68,140.59 274.66,141.33 275.64,142.05 276.63,142.76 277.61,143.45 278.59,144.12 279.58,144.78 280.56,145.43 281.55,146.06 282.53,146.67 283.51,147.28 284.5,147.87 285.48,148.44 286.47,149.01 287.45,149.56 288.43,150.11 289.42,150.64 290.4,151.16 291.39,151.67 292.37,152.17 293.35,152.66 294.34,153.14 295.32,153.61 296.31,154.08 297.29,154.53 298.27,154.98 299.26,155.42 300.24,155.85 301.23,156.27 302.21,156.68 303.19,157.09 304.18,157.49 305.16,157.88 306.15,158.27 307.13,158.65 308.11,159.02 309.1,159.39 310.08,159.75 311.06,160.1 312.05,160.45 313.03,160.79 314.02,161.13 315,161.46 315.98,161.79 316.97,162.11 317.95,162.43 318.94,162.74 319.92,163.05 320.9,163.35 321.89,163.65 322.87,163.94 323.86,164.23 324.84,164.51 325.82,164.79 326.81,165.07 327.79,165.34 328.78,165.61 329.76,165.88 330.74,166.14 331.73,166.39 332.71,166.65 333.7,166.9 334.68,167.14 335.66,167.38 336.65,167.62 337.63,167.86 338.62,168.09 339.6,168.32 340.58,168.55 341.57,168.77 342.55,169 343.53,169.21 344.52,169.43 345.5,169.64 346.49,169.85 347.47,170.06 348.45,170.26 349.44,170.47 350.42,170.67 351.41,170.86 352.39,171.06 353.37,171.25 354.36,171.44 355.34,171.63 356.33,171.81 357.31,172 358.29,172.18 359.28,172.35 360.26,172.53 361.25,172.71 362.23,172.88 363.21,173.05 364.2,173.22 365.18,173.38 366.17,173.55 367.15,173.71 368.13,173.87 369.12,174.03 370.1,174.19 371.09,174.35 372.07,174.5 373.05,174.65 374.04,174.8 375.02,174.95 376,175.1 376.99,175.25 377.97,175.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"32.03,233.83 32.85,233.99 33.68,234.16 34.51,234.32 35.34,234.49 36.16,234.66 36.99,234.83 37.82,235 38.65,235.18 39.47,235.35 40.3,235.53 41.13,235.71 41.95,235.9 42.78,236.08 43.61,236.27 44.44,236.46 45.26,236.65 46.09,236.84 46.92,237.03 47.75,237.23 48.57,237.43 49.4,237.63 50.23,237.84 51.05,238.04 51.88,238.25 52.71,238.47 53.54,238.68 54.36,238.9 55.19,239.12 56.02,239.34 56.85,239.56 57.67,239.79 58.5,240.02 59.33,240.25 60.15,240.49 60.98,240.73 61.81,240.97 62.64,241.22 63.46,241.46 64.29,241.72 65.12,241.97 65.95,242.23 66.77,242.49 67.6,242.76 68.43,243.02 69.25,243.3 70.08,243.57 70.91,243.85 71.74,244.14 72.56,244.42 73.39,244.71 74.22,245.01 75.04,245.31 75.87,245.61 76.7,245.92 77.53,246.23 78.35,246.55 79.18,246.87 80.01,247.2 80.84,247.53 81.66,247.87 82.49,248.21 83.32,248.55 84.14,248.91 84.97,249.26 85.8,249.63 86.63,249.99 87.45,250.37 88.28,250.75 89.11,251.13 89.94,251.53 90.76,251.93 91.59,252.33 92.42,252.74 93.24,253.16 94.07,253.59 94.9,254.02 95.73,254.46 96.55,254.91 97.38,255.37 98.21,255.83 99.04,256.3 99.86,256.78 100.69,257.27 101.52,257.77 102.34,258.28 103.17,258.8 104,259.32 104.83,259.86 105.65,260.4 106.48,260.96 107.31,261.53 108.14,262.11 108.96,262.7 109.79,263.3 110.62,263.92 111.44,264.54 112.27,265.18 113.1,265.84 113.93,266.5 114.75,267.19 115.58,267.88 116.41,268.59 117.24,269.32 118.06,270.06 118.89,270.82 119.72,271.6 120.54,272.39 121.37,273.21 122.2,274.04 123.03,274.89 123.85,275.77 124.68,276.66 125.51,277.58 126.34,278.52 127.16,279.48 127.99,280.47 128.82,281.48 129.64,282.52 130.47,283.59 131.3,284.68 132.13,285.81 132.95,286.97 133.78,288.16 134.61,289.39 135.43,290.65 136.26,291.94 137.09,293.28 137.92,294.66 138.74,296.08 139.57,297.54 140.4,299.05 141.23,300.61 142.05,302.22 142.88,303.88 143.71,305.6 144.53,307.38 145.36,309.22 146.19,311.13 147.02,313.11 147.84,315.16 148.67,317.29 149.5,319.5 150.33,321.8 151.15,324.18 151.98,326.67 152.81,329.26 153.63,331.96 154.46,334.78 155.29,337.72 156.12,340.8 156.94,344.02 157.77,347.4 158.6,350.94 159.43,354.65 160.25,358.56 161.08,362.68 161.91,367.01 162.73,371.59 163.56,376.43 164.39,381.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"37.04\" y1=\"307.78\" x2=\"312.79\" y2=\"32.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.47\" y1=\"202.49\" x2=\"242.6\" y2=\"102.22\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.47\" y1=\"202.49\" x2=\"92.19\" y2=\"252.63\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"92.19\" y1=\"252.63\" x2=\"192.47\" y2=\"252.63\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"92.19\" y1=\"252.63\" x2=\"192.47\" y2=\"352.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.47\" y1=\"352.9\" x2=\"342.88\" y2=\"202.49\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"342.88\" y1=\"202.49\" x2=\"242.6\" y2=\"102.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"220.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"200.47\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"175.47\" y=\"221.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"184.47,252.63 184.47,244.63 192.47,244.63\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"98.56,246.27 104.92,252.63 98.56,258.99\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"242.6\" cy=\"102.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"252.6\" y=\"108.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"92.19\" cy=\"252.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"70.19\" y=\"258.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"192.47\" cy=\"152.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"175.47\" y=\"148.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"192.47\" cy=\"252.63\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"199.47\" y=\"257.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text><circle cx=\"192.47\" cy=\"352.9\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"200.47\" y=\"364.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"342.88\" cy=\"202.49\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"348.88\" y=\"218.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>",
        "caption": "$\\triangle AOB$ 的面积分割及矩形 $ABMN$ 的位置",
        "legend": [
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "第（2）问所求 $\\triangle AOB$，绿色虚线为 $OA$、$OB$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "辅助垂线 $BE\\perp y$ 轴及垂足 $E(0,-1)$，$BE=CE=EM=2$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "矩形 $ABMN$ 的边 $BM$、$MN$、$NA$ 及直角 $\\angle ABM$"
          }
        ]
      }
    ],
    "check": "用勾股定理逆定理检验 $\\angle ABM=90^\\circ$：$A(1,2)$、$B(-2,-1)$、$M(0,-3)$，则 $AB^2=(1-(-2))^2+(2-(-1))^2=18$，$BM^2=(0-(-2))^2+(-3-(-1))^2=8$，$AM^2=(0-1)^2+(-3-2)^2=26$，因为 $18+8=26$，满足 $AB^2+BM^2=AM^2$，确有 $\\angle ABM=90^\\circ$。",
    "pitfalls": [
      "第（2）问求 $\\triangle BOC$ 的高时漏加绝对值，直接用 $x_B=-2$ 代入，把面积错算成 $\\dfrac{1}{2}-1=-\\dfrac{1}{2}$。",
      "第（3）问忽略了字母顺序“四边形 $ABMN$”已经固定了 $AB$ 与 $BM$ 为邻边（$\\angle ABM=90^\\circ$），误把 $\\angle BAM=90^\\circ$ 算成另一解。"
    ],
    "summary": "反比例与一次函数综合题：求交点联立方程，求斜三角形面积沿坐标轴切开，遇矩形直角就向坐标轴作垂线用等腰直角或勾股定理求坐标。"
  },
  "26": {
    "answer": "（1）①$AE=FC$，$AE\\perp FC$；②$AE=2FC$，$AE\\perp FC$（理由见步骤）；（2）①$FC=6$；②$\\frac{5}{3}$",
    "knowledge": [
      {
        "name": "直角三角形中的“手拉手”相似（全等）模型",
        "content": "当两个直角三角形共直角顶点且对应直角边之比同为 $k$ 时，由同角的余角相等得夹角相等，两边成比例且夹角相等，就能证得另一对三角形相似（$k=1$ 时全等），从而同时得到对应边的比和垂直关系。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。当两个直角三角形共用同一条斜边 $EF$ 时，斜边中点 $M$ 到两个直角顶点 $D$、$C$ 的距离相等，由此立刻判定点 $M$ 落在 $CD$ 的垂直平分线上。"
      },
      {
        "name": "垂线段最短与中位线",
        "content": "直线外一定点到该直线上所有点的连线中，垂线段最短。确定动点的运动直线后，作垂线段即可求最小值。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ABC=90^\\circ$",
        "m": "与 $DF\\perp DE$ 共同给出两个直角，用来证夹角相等，并推出 $\\angle ACF=90^\\circ$（即 $AE\\perp FC$）。",
        "at": [
          [
            1,
            "$\\because\\angle ABC=90^\\circ$"
          ],
          [
            2,
            "$\\angle ABC=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$DF\\perp DE$",
        "m": "得到 $\\angle EDF=90^\\circ$；第（2）②问中与 $\\angle ECF=90^\\circ$ 配合，由斜边中线推出 $DM=CM$。",
        "at": [
          [
            1,
            "$\\therefore\\angle EBF=90^\\circ$"
          ],
          [
            6,
            "$\\because\\angle EDF=90^\\circ$，$\\angle ECF=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\frac{AB}{BC}=\\frac{DE}{DF}=k$",
        "m": "两组边比同为 $k$，配上相等的夹角就是手拉手全等（$k=1$）或相似（$k=2$）的核心。",
        "at": [
          [
            1,
            "$\\because k=1$，$\\therefore AB=BC$，$BE=BF$"
          ],
          [
            2,
            "$\\therefore\\dfrac{AB}{BC}=\\dfrac{BE}{BF}=2$"
          ]
        ]
      },
      {
        "q": "$BD=2CD$",
        "m": "说明 $CD=\\dfrac{1}{3}BC$，过点 $D$ 作 $DG\\parallel AB$ 交 $AC$ 于点 $G$，就能把大直角三角形按 $\\dfrac{1}{3}$ 缩到点 $D$ 处继续用手拉手。",
        "at": [
          [
            3,
            "$\\because BD=2CD$"
          ],
          [
            7,
            "$\\because BD=2CD$，$BC=5$"
          ]
        ]
      },
      {
        "q": "$AE=2$，$S_{\\triangle CDF}=6$",
        "m": "先用全等把 $\\triangle CDF$ 的面积转成 $\\triangle GDE$ 的面积，再用底 $GE$ 和高 $DH$ 列一元二次方程。",
        "at": [
          [
            4,
            "代入 $AE=2$，$S_{\\triangle GDE}=6$"
          ]
        ]
      },
      {
        "q": "点 $M$、$N$ 分别为 $EF$ 和 $AC$ 的中点，若 $AB=10$",
        "m": "点 $M$ 是公共斜边 $EF$ 的中点，定出点 $M$ 在 $CD$ 的垂直平分线上运动；点 $N$ 是 $AC$ 中点，取 $BC$ 中点 $L$ 得平行线间距离。",
        "at": [
          [
            6,
            "点 $M$ 是 $EF$ 的中点"
          ],
          [
            7,
            "由 $AB=10$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "写出 $MN$ 最小值",
        "m": "找到点 $M$ 的运动直线后，利用垂线段最短求出 $MN$ 的最小值。"
      }
    ],
    "idea": "第（1）问直接以公共顶点 $B$ 为旋转中心证手拉手全等或相似；第（2）问点 $D$ 移到 $BC$ 上后，过点 $D$ 作 $DG\\parallel AB$ 交 $AC$ 于点 $G$，造出与 $\\triangle ABC$ 相似的 $\\triangle GDC$ 恢复手拉手模型；第（2）①问转面积列方程求 $FC$；第（2）②问由双直角共斜边 $EF$ 确定点 $M$ 在 $CD$ 的垂直平分线上运动，再由垂线段最短求 $MN$ 最小值。",
    "steps": [
      {
        "title": "（1）① $D$ 与 $B$ 重合且 $k=1$，求 $AE$ 和 $FC$ 的关系",
        "work": [
          "$\\because$ 点 $D$ 与点 $B$ 重合，$DF\\perp DE$，$\\therefore\\angle EBF=90^\\circ$（垂直的定义）",
          "$\\because\\angle ABC=90^\\circ$，$\\angle EBF=90^\\circ$，且点 $F$、点 $C$ 在直线 $BE$ 同侧，$\\therefore\\angle ABE+\\angle EBC=90^\\circ$，$\\angle CBF+\\angle EBC=90^\\circ$",
          "$\\therefore\\angle ABE=\\angle CBF$（同角的余角相等）",
          "$\\because k=1$，$\\therefore AB=BC$，$BE=BF$",
          "在 $\\triangle ABE$ 和 $\\triangle CBF$ 中，$AB=CB$，$\\angle ABE=\\angle CBF$，$BE=BF$",
          "$\\therefore\\triangle ABE\\cong\\triangle CBF$（SAS）",
          "$\\therefore AE=FC$，$\\angle A=\\angle BCF$（全等三角形对应边相等，对应角相等）",
          "$\\because\\angle ABC=90^\\circ$，$\\therefore\\angle A+\\angle ACB=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle ACF=\\angle ACB+\\angle BCF=\\angle ACB+\\angle A=90^\\circ$（等量代换）",
          "$\\because$ 点 $E$ 在边 $AC$ 上，$\\therefore AE\\perp FC$"
        ],
        "why": "两个等腰直角三角形共直角顶点 $B$，手拉手全等直接同时给出线段相等和角相等，再用互余推出垂直。"
      },
      {
        "title": "（1）② $D$ 与 $B$ 重合且 $k=2$，猜想并说明理由",
        "work": [
          "猜想：$AE=2FC$，$AE\\perp FC$",
          "$\\because$ 点 $D$ 与点 $B$ 重合，$DF\\perp DE$，$\\angle ABC=90^\\circ$",
          "$\\therefore\\angle ABE+\\angle EBC=90^\\circ$，$\\angle CBF+\\angle EBC=90^\\circ$",
          "$\\therefore\\angle ABE=\\angle CBF$（同角的余角相等）",
          "$\\because k=2$，$\\therefore\\dfrac{AB}{BC}=\\dfrac{BE}{BF}=2$，即 $\\dfrac{AB}{CB}=\\dfrac{BE}{BF}=2$",
          "$\\therefore\\triangle ABE\\sim\\triangle CBF$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{AE}{CF}=\\dfrac{AB}{CB}=2$，$\\angle A=\\angle BCF$（相似三角形对应边成比例，对应角相等）",
          "$\\therefore AE=2FC$",
          "$\\because\\angle ABC=90^\\circ$，$\\therefore\\angle A+\\angle ACB=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle ACF=\\angle ACB+\\angle BCF=\\angle ACB+\\angle A=90^\\circ$，即 $AE\\perp FC$"
        ],
        "why": "$k$ 从 $1$ 变成 $2$ 后，全等自然推广为相似比是 $2$ 的相似三角形，角度关系完全不变。"
      },
      {
        "title": "（2）① 构造 $DG\\parallel AB$ 与 $DH\\perp AC$，证明 $\\triangle GDE\\cong\\triangle CDF$",
        "work": [
          "过点 $D$ 作 $DG\\parallel AB$ 交 $AC$ 于点 $G$（第一幅图中红色虚线），再过点 $D$ 作 $DH\\perp AC$ 于点 $H$（第一幅图中蓝色虚线）",
          "$\\because DG\\parallel AB$，$\\angle ABC=90^\\circ$",
          "$\\therefore\\angle GDC=\\angle ABC=90^\\circ$，$\\angle DGC=\\angle A$（两直线平行，同位角相等）",
          "$\\therefore\\triangle GDC\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\because k=1$，$\\therefore\\dfrac{GD}{DC}=\\dfrac{AB}{BC}=1$，即 $GD=DC$，且 $\\angle C=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
          "$\\because BD=2CD$，$\\therefore\\dfrac{CD}{CB}=\\dfrac{1}{3}$（$CB=BD+CD=3CD$），由 $\\triangle GDC\\sim\\triangle ABC$ 得 $\\dfrac{CG}{CA}=\\dfrac{CD}{CB}=\\dfrac{1}{3}$，故 $AG=CA-CG=2CG$",
          "设 $DH=m$（$m>0$）。在等腰直角三角形 $GDC$ 中，$DH\\perp GC$，由等腰直角三角形三线合一及斜边中线性质得 $GH=HC=DH=m$，所以 $CG=2m$，$AG=2CG=4m$",
          "当点 $E$ 在线段 $AG$ 上且不与点 $G$ 重合时（若点 $E$ 与点 $G$ 重合，则点 $F$ 与点 $C$ 重合，$S_{\\triangle CDF}=0\\ne 6$；若点 $E$ 在线段 $GC$ 内部，则由 $\\angle GDE=90^\\circ-\\angle EDC=\\angle CDF$ 及 $GD=CD$、$DE=DF$ 仍得 $\\triangle GDE\\cong\\triangle CDF$，从而 $S_{\\triangle CDF}=S_{\\triangle GDE}=\\dfrac{1}{2}GE\\cdot DH$，但此时 $4m=AG<AE=2$ 得 $m<\\dfrac{1}{2}$，$GE<CG=2m<1$，导致 $S_{\\triangle CDF}<\\dfrac{1}{2}\\times 1\\times\\dfrac{1}{2}=\\dfrac{1}{4}<6$，矛盾）：",
          "$\\because\\angle GDC=\\angle EDF=90^\\circ$，$\\therefore\\angle GDE+\\angle GDF=90^\\circ$，$\\angle CDF+\\angle GDF=90^\\circ$",
          "$\\therefore\\angle GDE=\\angle CDF$（同角的余角相等）",
          "又 $\\because GD=CD$，$DE=DF$（$k=1$）",
          "$\\therefore\\triangle GDE\\cong\\triangle CDF$（SAS，第一幅图中两块橙色区域）",
          "$\\therefore FC=GE$，$S_{\\triangle GDE}=S_{\\triangle CDF}=6$（全等三角形对应边相等，面积相等）"
        ],
        "why": "点 $D$ 离开点 $B$ 后，在点 $D$ 处作 $DG\\parallel AB$ 就能把第（1）问的手拉手模型原封不动搬过来，并把难算的 $\\triangle CDF$ 面积转到以 $AC$ 为底的 $\\triangle GDE$ 上。"
      },
      {
        "title": "（2）① 列方程求 $m$，再求 $FC$",
        "work": [
          "$\\because$ 点 $E$ 在线段 $AG$ 上，$AG=4m$，$AE=2$",
          "$\\therefore GE=AG-AE=4m-2$",
          "在 $\\triangle GDE$ 中，$DH=m$ 是边 $GE$ 上的高，代入 $AE=2$，$S_{\\triangle GDE}=6$：",
          "$\\dfrac{1}{2}(4m-2)m=6$",
          "$(2m-1)m=6$（括号内乘 $\\dfrac{1}{2}$）",
          "$2m^2-m-6=0$（去括号并移项）",
          "$(2m+3)(m-2)=0$（因式分解）",
          "解得 $m_1=-\\dfrac{3}{2}$（长度不能为负，舍去），$m_2=2$",
          "$\\therefore FC=GE=4m-2=4\\times 2-2=6$"
        ],
        "why": "$GE$ 和高 $DH$ 都能用同一个参数 $m$ 表示，代入面积 $6$ 就化成一元二次方程。"
      },
      {
        "title": "（2）② 构造 $DG\\parallel AB$，证明 $\\angle ECF=90^\\circ$",
        "work": [
          "在第二幅图中，过点 $D$ 作 $DG\\parallel AB$ 交 $AC$ 于点 $G$（第二幅图中蓝色虚线）",
          "由 $DG\\parallel AB$ 且 $\\angle ABC=90^\\circ$，得 $\\angle GDC=\\angle ABC=90^\\circ$，$\\angle DGC=\\angle A$（两直线平行，同位角相等），$\\triangle GDC\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{GD}{DC}=\\dfrac{AB}{BC}=2=\\dfrac{DE}{DF}$",
          "当点 $E$ 在线段 $AG$ 上时，由 $\\angle GDE+\\angle GDF=90^\\circ$ 且 $\\angle CDF+\\angle GDF=90^\\circ$，得 $\\angle GDE=\\angle CDF$（同角的余角相等）",
          "$\\therefore\\triangle GDE\\sim\\triangle CDF$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\angle DCF=\\angle DGE=180^\\circ-\\angle DGC=180^\\circ-\\angle A$（相似三角形对应角相等，平角是 $180^\\circ$）",
          "又 $\\because\\angle ACB=90^\\circ-\\angle A$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle ECF=\\angle DCF-\\angle ACB=(180^\\circ-\\angle A)-(90^\\circ-\\angle A)=90^\\circ$",
          "（若点 $E$ 在线段 $GC$ 上，由 $\\angle GDE=90^\\circ-\\angle EDC$、$\\angle CDF=90^\\circ-\\angle EDC$ 仍有 $\\triangle GDE\\sim\\triangle CDF$，得 $\\angle DCF=\\angle DGC=\\angle A$，从而 $\\angle ECF=\\angle ACB+\\angle DCF=90^\\circ$）"
        ],
        "why": "不管点 $E$ 在边 $AC$ 上怎么动（不与点 $G$ 重合），点 $F$ 始终满足 $\\angle ECF=90^\\circ$，这为下一步用斜边中线创造了条件。"
      },
      {
        "title": "（2）② 确定动点 $M$ 的运动直线",
        "work": [
          "连接 $DM$、$CM$（第二幅图中橙色虚线）",
          "$\\because\\angle EDF=90^\\circ$，$\\angle ECF=90^\\circ$，点 $M$ 是 $EF$ 的中点",
          "$\\therefore DM=\\dfrac{1}{2}EF$，$CM=\\dfrac{1}{2}EF$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\therefore DM=CM$（等量代换）",
          "$\\therefore$ 点 $M$ 在线段 $CD$ 的垂直平分线上（到线段两端距离相等的点在这条线段的垂直平分线上）",
          "（当点 $E$ 与点 $G$ 重合时，点 $F$ 与点 $C$ 重合，此时点 $M$ 是 $CG$ 的中点，在 $\\mathrm{Rt}\\triangle GDC$ 中斜边中线 $DM=CM=\\dfrac{1}{2}CG$，点 $M$ 仍在 $CD$ 的垂直平分线上）",
          "设 $CD$ 的中点为 $K$，则点 $M$ 始终在过点 $K$ 且垂直于 $BC$ 的直线 $KM$（第二幅图中红色虚线）上运动"
        ],
        "why": "动点 $M$ 到两个定点 $C$、$D$ 的距离始终相等，一下子就锁死了点 $M$ 的运动轨迹是定直线 $KM$。"
      },
      {
        "title": "（2）② 垂线段最短求 $MN$ 的最小值",
        "work": [
          "由 $AB=10$ 且 $\\dfrac{AB}{BC}=2$，得 $BC=5$",
          "$\\because BD=2CD$，$BC=5$，$\\therefore CD=\\dfrac{1}{3}BC=\\dfrac{5}{3}$",
          "$\\because$ 点 $K$ 是 $CD$ 的中点，$\\therefore CK=\\dfrac{1}{2}CD=\\dfrac{5}{6}$",
          "取 $BC$ 的中点 $L$，连接 $NL$（第二幅图中绿色虚线）",
          "$\\because$ 点 $N$ 是 $AC$ 的中点，点 $L$ 是 $BC$ 的中点",
          "$\\therefore NL\\parallel AB$（三角形中位线定理），$CL=\\dfrac{1}{2}BC=\\dfrac{5}{2}$",
          "$\\because AB\\perp BC$，$NL\\parallel AB$，$\\therefore NL\\perp BC$（两平行线中一条垂直于第三条直线，另一条也垂直于第三条直线）",
          "由“垂线段最短”可知，当 $MN\\perp KM$ 时，$MN$ 取得最小值（第二幅图中绿色直角符号所在位置）",
          "此时 $\\angle NMK=\\angle MKL=\\angle NLK=90^\\circ$，$\\therefore$ 四边形 $MNKL$（第二幅图中绿色区域）是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore MN=KL=CL-CK=\\dfrac{5}{2}-\\dfrac{5}{6}=\\dfrac{5}{3}$（矩形的对边相等）",
          "（在矩形 $MNKL$ 中，该垂足位置满足 $KM=NL=\\dfrac{1}{2}AB=5$；当点 $E$ 与点 $G$ 重合时点 $M$ 为 $CG$ 中点，到 $BC$ 的距离为 $\\dfrac{1}{2}DG=\\dfrac{5}{3}<5$；当点 $E$ 靠近点 $A$ 时，点 $A$ 到 $BC$ 的距离为 $10$ 且点 $F$ 在直线 $BC$ 上靠近点 $A$ 的一侧，中点 $M$ 到 $BC$ 的距离大于 $\\dfrac{1}{2}\\times 10=5$，因此垂足位置可以取到，最小值 $\\dfrac{5}{3}$ 成立）"
        ],
        "why": "$NL$ 和 $KM$ 都垂直于 $BC$，两条平行线之间的距离直接就是线段 $KL=CL-CK$，连勾股定理和根号都省去了。"
      }
    ],
    "crux": 6,
    "end": [
      7,
      "$\\therefore MN=KL=CL-CK=\\dfrac{5}{2}-\\dfrac{5}{6}=\\dfrac{5}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 410\"><polygon points=\"251.25,205 302.64,153.61 97.08,205\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"354.03,205 302.64,153.61 354.03,359.17\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"45.69,205 199.86,50.83 354.03,205\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"199.86\" y1=\"50.83\" x2=\"97.08\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"302.64\" y1=\"153.61\" x2=\"97.08\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"302.64\" y1=\"153.61\" x2=\"354.03\" y2=\"359.17\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.08\" y1=\"205\" x2=\"354.03\" y2=\"359.17\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"354.03\" y1=\"359.17\" x2=\"354.03\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"302.64\" y1=\"153.61\" x2=\"251.25\" y2=\"205\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"302.64\" y1=\"153.61\" x2=\"302.64\" y2=\"205\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"193.5,57.2 199.86,63.56 206.23,57.2\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"296.98,159.27 302.64,164.92 308.3,159.27\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"302.64,197 310.64,197 310.64,205\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"45.69\" cy=\"205\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.69\" y=\"217\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"199.86\" cy=\"50.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"194.86\" y=\"41.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"354.03\" cy=\"205\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"361.03\" y=\"209\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"302.64\" cy=\"153.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.64\" y=\"147.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"97.08\" cy=\"205\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"83.08\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"354.03\" cy=\"359.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"361.03\" y=\"369.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"251.25\" cy=\"205\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"237.25\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"302.64\" cy=\"205\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"297.64\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
        "caption": "第（2）①问：作 $DG\\parallel AB$ 和 $DH\\perp AC$，将 $S_{\\triangle CDF}$ 转化为 $S_{\\triangle GDE}$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $DG\\parallel AB$ 及直角 $\\angle GDC$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "高 $DH\\perp AC$ 及垂足 $H$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "全等三角形 $\\triangle GDE$ 与 $\\triangle CDF$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 314.44\"><polygon points=\"229.03,219.07 207.49,176 336.69,111.4 358.22,154.47\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"46,176 304.39,46.8 368.99,176\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.46\" y1=\"132.93\" x2=\"89.07\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.46\" y1=\"132.93\" x2=\"368.99\" y2=\"262.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"89.07\" y1=\"176\" x2=\"368.99\" y2=\"262.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"368.99\" y1=\"262.13\" x2=\"368.99\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"229.03\" y1=\"219.07\" x2=\"207.49\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.46\" y1=\"132.93\" x2=\"261.33\" y2=\"176\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.46\" y1=\"132.93\" x2=\"229.03\" y2=\"219.07\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"368.99\" y1=\"176\" x2=\"229.03\" y2=\"219.07\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"358.22\" y1=\"154.47\" x2=\"196.73\" y2=\"235.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.49\" y1=\"176\" x2=\"336.69\" y2=\"111.4\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"296.34,50.83 300.37,58.88 308.41,54.85\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"351.07,158.05 354.64,165.2 361.8,161.62\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"225.45,211.91 232.6,208.33 236.18,215.49\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"46\" cy=\"176\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31\" y=\"188\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"304.39\" cy=\"46.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.39\" y=\"37.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"368.99\" cy=\"176\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.99\" y=\"180\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"347.46\" cy=\"132.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.46\" y=\"128.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"89.07\" cy=\"176\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"83.07\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"368.99\" cy=\"262.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.99\" y=\"272.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"229.03\" cy=\"219.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.03\" y=\"238.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"207.49\" cy=\"176\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"193.49\" y=\"192\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"261.33\" cy=\"176\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"247.33\" y=\"170\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><circle cx=\"358.22\" cy=\"154.47\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"366.22\" y=\"153.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"336.69\" cy=\"111.4\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"344.69\" y=\"106.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">L</text></svg>",
        "caption": "第（2）②问：点 $M$ 在 $CD$ 的垂直平分线 $KM$ 上运动，当 $MN\\perp KM$ 时 $MN=KL=\\dfrac{5}{3}$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "辅助线 $DG\\parallel AB$，用于证 $\\angle ECF=90^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "dash",
            "label": "斜边中线 $DM$、$CM$（$DM=CM=\\dfrac{1}{2}EF$）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "$CD$ 的垂直平分线 $KM$（点 $M$ 的运动直线）及中点 $K$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "中位线 $NL$（$L$ 为 $BC$ 中点）及最小值矩形 $MNKL$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）①问想直接硬算 $\\triangle CDF$ 的底和高，没有想到用 $DG\\parallel AB$ 把全等三角形搬回到 $AC$ 边上，导致计算陷入死胡同。",
      "第（2）②问误以为点 $M$ 随点 $E$ 任意乱动，找不到运动规律；记住“双直角共斜边，斜边中点到两直角顶点等距”就能立刻锁定垂直平分线。"
    ],
    "summary": "旋转相似压轴题三板斧：直角顶点移到边上就作平行线造小相似恢复手拉手，双直角共斜边取中点锁定垂直平分线，最后用垂线段最短求最值。"
  }
} };
