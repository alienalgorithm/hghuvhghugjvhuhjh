/* 2024 年 10 月济南市章丘区九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-zhangqiu-oct-2024"] = { q: {
  "1": {
    "answer": "D",
    "knowledge": [
      {
        "name": "一元二次方程的定义",
        "content": "只含有一个未知数、未知数的最高次数是 $2$，并且方程两边都是整式的方程叫作一元二次方程。一般形式是 $ax^2+bx+c=0$（$a\\ne 0$）。判断一个方程是不是一元二次方程时，必须先化简整理，再逐条检查这三点。"
      }
    ],
    "keys": [
      {
        "q": "关于 $x$ 的一元二次方程",
        "m": "必须同时满足三个条件：整式方程、只含未知数 $x$、化简后 $x$ 的最高次数是 $2$ 且二次项系数不为 $0$。",
        "at": [
          [
            1,
            "一元二次方程必须同时满足三个条件"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列方程",
        "m": "把四个选项逐个化简，找出全部满足三个条件的那一项。"
      }
    ],
    "idea": "先明确一元二次方程的三个条件，再把含有括号的选项展开化简，逐项对照排除。",
    "steps": [
      {
        "title": "逐项化简并对照定义判断",
        "work": [
          "一元二次方程必须同时满足三个条件：整式方程、只含未知数 $x$、化简后 $x^2$ 的系数不为 $0$ 且最高次数是 $2$",
          "选项 A：$ax^2+bx+c=0$ 没有写 $a\\ne 0$，当 $a=0$ 时不是一元二次方程",
          "选项 B：$\\dfrac{1}{x^2}+\\dfrac{1}{x}=2$ 的分母里含有未知数 $x$，是分式方程，不是整式方程",
          "选项 C：$x^2+2x=x^2-1$ 两边都减去 $x^2$，得 $2x=-1$，移项得 $2x+1=0$，未知数 $x$ 的最高次数是 $1$，是一元一次方程",
          "选项 D：$3(x+1)^2=2(x+1)$ 展开得 $3(x^2+2x+1)=2x+2$",
          "去括号得 $3x^2+6x+3=2x+2$",
          "移项、合并同类项得 $3x^2+4x+1=0$，二次项系数是 $3\\ne 0$，是关于 $x$ 的一元二次方程"
        ],
        "why": "不能只看方程表面有没有 $x^2$，像选项 C 化简后 $x^2$ 会抵消，必须整理成一般形式再判断。"
      }
    ],
    "end": [
      1,
      "移项、合并同类项得 $3x^2+4x+1=0$，二次项系数是 $3\\ne 0$，是关于 $x$ 的一元二次方程"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "没有限定 $a\\ne 0$，如果 $a=0$，方程就会变成 $bx+c=0$，不再是二次方程。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "未知数 $x$ 在分母里，这是分式方程，不符合“整式方程”的要求。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "左右两边都有 $x^2$，移项合并后二次项抵消，化简成 $2x+1=0$，是一元一次方程。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "展开整理后得到 $3x^2+4x+1=0$，是整式方程，只含未知数 $x$，且二次项系数 $3\\ne 0$。"
      }
    ],
    "pitfalls": [
      "背了“$ax^2+bx+c=0$ 是一元二次方程的一般形式”，忘记后面的条件 $a\\ne 0$，会错选 A。",
      "看到选项 C 左边有 $x^2$ 就直接认定是二次方程，没有先移项合并同类项。"
    ],
    "summary": "判断一元二次方程：先看是不是整式方程，再化简合并，最后确认二次项系数一定不为 $0$。"
  },
  "2": {
    "answer": "D",
    "knowledge": [
      {
        "name": "用列表法求概率（不放回）",
        "content": "随机先后取出两个物品且不放回时，每一种有序结果出现的可能性相同。用表格列出全部等可能的结果（划去自己配自己的格子），再用符合要求的结果数除以总结果数，就得到概率。"
      }
    ],
    "keys": [
      {
        "q": "$2$ 双鞋",
        "m": "一共是 $4$ 只鞋，把第 $1$ 双的两只记作 $A_1$、$A_2$，第 $2$ 双的两只记作 $B_1$、$B_2$。",
        "at": [
          [
            1,
            "第 $1$ 双鞋的两只分别记为 $A_1$、$A_2$"
          ]
        ]
      },
      {
        "q": "随机取出两只",
        "m": "相当于不放回地先后取两只鞋，同一只鞋不能重复取，每种取法机会相等。",
        "at": [
          [
            1,
            "不放回地取出两只"
          ]
        ]
      },
      {
        "goal": true,
        "q": "刚好配成一双鞋的概率",
        "m": "在表格里数出同一字母配对的结果数，再除以总结果数。"
      }
    ],
    "idea": "给 $4$ 只鞋编号，列出不放回取两只鞋的表格，数出能配成一双的结果数和总结果数再相除。",
    "steps": [
      {
        "title": "编号并列表写出所有结果",
        "work": [
          "把第 $1$ 双鞋的两只分别记为 $A_1$、$A_2$，把第 $2$ 双鞋的两只分别记为 $B_1$、$B_2$",
          "从这 $4$ 只鞋中不放回地取出两只，第一只有 $4$ 种取法，第二只从剩下的 $3$ 只中取，有 $3$ 种取法",
          "列表见图解（图中灰色格子表示同一只鞋不能重复取，划去不计），共有 $4\\times 3=12$ 种等可能的结果"
        ],
        "why": "一共有 $4$ 只鞋，编号后再列表能保证不重不漏。"
      },
      {
        "title": "数出配成一双的结果并求概率",
        "work": [
          "图中红色填充的格子是刚好配成一双鞋的结果：$(A_1,A_2)$、$(A_2,A_1)$、$(B_1,B_2)$、$(B_2,B_1)$，共 $4$ 种",
          "$\\therefore P=\\dfrac{4}{12}=\\dfrac{1}{3}$（符合条件的结果数除以总结果数）"
        ],
        "why": "同属第 $1$ 双或同属第 $2$ 双的两只鞋才能配成一双。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore P=\\dfrac{4}{12}=\\dfrac{1}{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "误以为只有“配成”和“配不成”两种等可能结果，实际上配不成的结果有 $8$ 种，比配成的 $4$ 种多一倍。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把第 $1$ 双配成算了 $2$ 种，漏掉了第 $2$ 双也能配成，算成 $\\dfrac{2}{12}=\\dfrac{1}{6}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "忘了“不放回”，把表格里划去的 $4$ 个灰色格子也算进总数，算成 $\\dfrac{4}{16}=\\dfrac{1}{4}$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "共有 $12$ 种等可能结果，其中 $4$ 种能配成一双，概率为 $\\dfrac{4}{12}=\\dfrac{1}{3}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 436 224\"><rect x=\"112\" y=\"56\" width=\"78\" height=\"39\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"190\" y=\"56\" width=\"78\" height=\"39\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"112\" y=\"95\" width=\"78\" height=\"39\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"190\" y=\"95\" width=\"78\" height=\"39\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"268\" y=\"134\" width=\"78\" height=\"39\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"346\" y=\"134\" width=\"78\" height=\"39\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"268\" y=\"173\" width=\"78\" height=\"39\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"346\" y=\"173\" width=\"78\" height=\"39\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"12\" x2=\"112\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"268\" y1=\"12\" x2=\"268\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"346\" y1=\"12\" x2=\"346\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"424\" y1=\"12\" x2=\"424\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"424\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"424\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"95\" x2=\"424\" y2=\"95\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"134\" x2=\"424\" y2=\"134\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"173\" x2=\"424\" y2=\"173\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"212\" x2=\"424\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"112\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"106\" y=\"30\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">第二只</text><text x=\"18\" y=\"49\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\">第一只</text><text x=\"151\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"62\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"229\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"62\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"307\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"62\" y=\"158\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"385\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"62\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"151\" y=\"80\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"229\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">, </tspan>A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"307\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">, </tspan>B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"385\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">, </tspan>B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"151\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">, </tspan>A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"229\" y=\"119\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"307\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">, </tspan>B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"385\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">, </tspan>B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"151\" y=\"158\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">, </tspan>A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"229\" y=\"158\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">, </tspan>A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"307\" y=\"158\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"385\" y=\"158\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">, </tspan>B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"151\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">, </tspan>A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"229\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">, </tspan>A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"307\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">, </tspan>B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"385\" y=\"197\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "不放回任取两只鞋的 $12$ 种等可能结果列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "刚好配成一双鞋的 $4$ 种结果"
          },
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "同一只鞋不能重复取，划去不计"
          }
        ]
      }
    ],
    "check": "换一种想法验一遍：无论第一只拿到哪一只鞋，柜子里都只剩下 $3$ 只鞋，其中只有 $1$ 只能和第一只鞋配成一双，所以配成一双的概率直接是 $\\dfrac{1}{3}$。",
    "pitfalls": [
      "忘记把同一只鞋重复取出的 $4$ 个格子划去，总结果数误算成 $16$，会错选 C。"
    ],
    "summary": "从几件成对物品中任取两件求概率：先逐件编号，画不放回列表，再用符合的结果数除以总结果数。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "配方法",
        "content": "把二次项系数为 $1$ 的一元二次方程 $x^2+bx+c=0$ 配方时，先移项得 $x^2+bx=-c$，再在方程两边同时加上一次项系数一半的平方 $\\left(\\dfrac{b}{2}\\right)^2$，左边就化成完全平方式 $\\left(x+\\dfrac{b}{2}\\right)^2$。"
      }
    ],
    "keys": [
      {
        "q": "配方法",
        "m": "常数项移到右边后，两边同时加上一次项系数一半的平方。",
        "at": [
          [
            1,
            "两边都加上 $4^2=16$"
          ]
        ]
      },
      {
        "q": "$x^2+8x+7=0$",
        "m": "二次项系数是 $1$，一次项系数是 $8$，$8$ 的一半是 $4$。",
        "at": [
          [
            1,
            "$x^2+8x=-7$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "方程可化为",
        "m": "把左边写成 $(x+m)^2$ 的形式，右边算成常数。"
      }
    ],
    "idea": "先把 $+7$ 移到等号右边，再在两边都加上 $8$ 的一半的平方 $16$，把左边写成完全平方式。",
    "steps": [
      {
        "title": "移项并配方",
        "work": [
          "$x^2+8x+7=0$",
          "$x^2+8x=-7$（把常数项 $+7$ 移到等号右边，移项要变号）",
          "一次项系数是 $8$，$8$ 的一半是 $4$，两边都加上 $4^2=16$",
          "$x^2+8x+16=-7+16$（等式两边同时加同一个数，等式仍成立）",
          "$(x+4)^2=9$（左边逆用完全平方公式 $a^2+2ab+b^2=(a+b)^2$）"
        ],
        "why": "加上 $16$ 后，左边正好是 $x^2+2\\cdot x\\cdot 4+4^2$，能写成 $(x+4)^2$。"
      }
    ],
    "end": [
      1,
      "$(x+4)^2=9$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "括号里的符号写反了，$(x-4)^2=9$ 展开后是 $x^2-8x+7=0$，一次项是 $-8x$ 而不是 $+8x$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "移项得 $x^2+8x=-7$，两边加 $16$ 化为 $(x+4)^2=9$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "括号里直接照抄了 $8$ 而没有取一半 $4$，而且右边把 $+7$ 移项没变号，误算成 $7+16=23$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "括号里没有取 $8$ 的一半，还把加号错写成了减号。"
      }
    ],
    "check": "把 $(x+4)^2=9$ 展开验算：$x^2+8x+16=9$，移项得 $x^2+8x+7=0$，与原方程完全一致。",
    "pitfalls": [
      "把 $+7$ 移到等号右边时忘记变号，算成 $7+16=23$。",
      "忘记把一次项系数 $8$ 先除以 $2$，直接写成了 $(x+8)^2$。"
    ],
    "summary": "配方法三步走：二次项系数化为 $1$，常数项移到右边，两边同加一次项系数一半的平方。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "平行四边形的面积与菱形的判定",
        "content": "两组对边分别平行的四边形是平行四边形；平行四边形的面积等于底乘这条底边上的高。有一组邻边相等的平行四边形是菱形。已知两条高相等要证邻边相等时，常用面积相等列等式。"
      }
    ],
    "keys": [
      {
        "q": "一条处处等宽的丝带",
        "m": "同一条丝带的两条长边互相平行，且丝带各处的宽度都相等。",
        "at": [
          [
            1,
            "丝带的两条长边互相平行"
          ],
          [
            2,
            "丝带处处等宽"
          ]
        ]
      },
      {
        "q": "部分重叠",
        "m": "重叠部分由丝带的两组平行长边围成，交角大小不固定，不一定是 $90^\\circ$。",
        "at": [
          [
            1,
            "两组对边分别平行"
          ]
        ]
      },
      {
        "goal": true,
        "q": "一定是",
        "m": "找在任意重叠角度下都必然成立的图形名称。"
      }
    ],
    "idea": "先用丝带两边平行证明重叠部分是平行四边形，再作两条高，利用丝带等宽和面积相等证明邻边相等，从而判定重叠部分是菱形。",
    "steps": [
      {
        "title": "先证重叠部分是平行四边形",
        "work": [
          "把丝带重叠部分的四个顶点依次记为 $A$、$B$、$C$、$D$（图中橙色填充区域）",
          "$\\because$ 丝带的两条长边互相平行",
          "$\\therefore AD\\parallel BC$，$AB\\parallel CD$",
          "$\\therefore$ 四边形 $ABCD$ 是平行四边形（两组对边分别平行的四边形是平行四边形）"
        ],
        "why": "两条交叉的丝带各有两条平行边，正好围出四边形 $ABCD$ 的两组对边。"
      },
      {
        "title": "作两条高，用面积相等证邻边相等",
        "work": [
          "过点 $A$ 作 $AE\\perp BC$ 交 $BC$ 于点 $E$（图中红色虚线），作 $AF\\perp CD$ 交 $CD$ 于点 $F$（图中蓝色虚线）",
          "$\\because$ 丝带处处等宽，$AE$ 和 $AF$ 都是丝带的宽度",
          "$\\therefore AE=AF$",
          "$\\because S_{\\text{平行四边形}ABCD}=BC\\cdot AE=CD\\cdot AF$（平行四边形的面积等于底乘高）",
          "$\\therefore BC=CD$（两边都除以正数 $AE$，因为 $AE=AF>0$）",
          "$\\therefore$ 平行四边形 $ABCD$ 是菱形（有一组邻边相等的平行四边形是菱形）"
        ],
        "why": "“处处等宽”给的是两条高相等，用同一平行四边形的两种面积写法就能把高相等转化为邻边相等。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 平行四边形 $ABCD$ 是菱形"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只有当两段丝带正好互相垂直（夹角为 $90^\\circ$）时重叠部分才是正方形，倾斜重叠时四个角不是直角。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "矩形要求四个角都是直角，丝带倾斜重叠时角不是直角，而且邻边必然相等，不会出现邻边不等的矩形。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "无论丝带以什么角度重叠，重叠部分都是邻边相等的平行四边形，所以一定是菱形。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "正方形只是菱形的特例，且邻边不等的矩形根本不可能出现，题目问的是“一定是”，只有菱形对所有角度都成立。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 294.67\"><polygon points=\"39.49,205.63 379.26,205.63 379.26,89.04 39.49,89.04\" fill=\"#9ca3af\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"83.62,259.67 215.67,259.67 335.13,34.99 203.08,34.99\" fill=\"#9ca3af\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"174.35,89.04 112.36,205.63 244.4,205.63 306.39,89.04\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"39.49\" y1=\"205.63\" x2=\"379.26\" y2=\"205.63\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.26\" y1=\"89.04\" x2=\"39.49\" y2=\"89.04\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.62\" y1=\"259.67\" x2=\"203.08\" y2=\"34.99\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215.67\" y1=\"259.67\" x2=\"335.13\" y2=\"34.99\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"174.35,89.04 112.36,205.63 244.4,205.63 306.39,89.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"174.35\" y1=\"89.04\" x2=\"174.35\" y2=\"205.63\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"174.35\" y1=\"89.04\" x2=\"277.29\" y2=\"143.77\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"174.35,196.63 183.35,196.63 183.35,205.63\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"269.34,139.55 265.12,147.5 273.07,151.72\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"174.35\" cy=\"89.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"158.35\" y=\"83.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"112.36\" cy=\"205.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"91.36\" y=\"219.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"244.4\" cy=\"205.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.4\" y=\"221.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"306.39\" cy=\"89.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"314.39\" y=\"83.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"174.35\" cy=\"205.63\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"170.35\" y=\"222.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"277.29\" cy=\"143.77\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"285.29\" y=\"150.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text></svg>",
        "caption": "两条等宽丝带重叠成平行四边形 $ABCD$，作高 $AE$、$AF$",
        "legend": [
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "两条处处等宽的丝带"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "两条丝带重叠的部分：平行四边形 $ABCD$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $A$ 作 $BC$ 边上的高 $AE$（等于丝带宽度）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "过点 $A$ 作 $CD$ 边上的高 $AF$（等于丝带宽度）"
          }
        ]
      }
    ],
    "pitfalls": [
      "以为丝带垂直交叉就能得到正方形，没注意到题目问的是“一定是”，会错选 A 或 D。"
    ],
    "summary": "等宽纸条或丝带交叉重叠：先由对边平行得平行四边形，再用“等宽即等高”加面积法证邻边相等，得出菱形。"
  },
  "5": {
    "answer": "C",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "把 $x^2+px+q=0$ 分解成 $(x+m)(x+n)=0$（其中 $m+n=p$，$mn=q$），从而得到 $x=-m$ 或 $x=-n$。"
      },
      {
        "name": "三角形的三边关系",
        "content": "三角形任意两边的和大于第三边。已知等腰三角形的两条边长求周长时，必须分情况讨论哪条边是腰，并用两短边之和是否大于最长边来检验。"
      }
    ],
    "keys": [
      {
        "q": "等腰三角形",
        "m": "必须分情况讨论哪个根作腰、哪个根作底边，并且检验三边能否围成三角形。",
        "at": [
          [
            2,
            "分两种情况讨论"
          ]
        ]
      },
      {
        "q": "方程 $x^2-9x+18=0$ 的两根",
        "m": "先解这个方程，求出两条边的具体长度。",
        "at": [
          [
            1,
            "$x^2-9x+18=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "周长",
        "m": "把能构成三角形的那一组三条边相加。"
      }
    ],
    "idea": "先解方程求出两根 $3$ 和 $6$，再分腰长为 $3$ 和腰长为 $6$ 两种情况，用三角形三边关系舍去不成立的情况。",
    "steps": [
      {
        "title": "解方程求两根",
        "work": [
          "$x^2-9x+18=0$",
          "$(x-3)(x-6)=0$（因为 $(-3)+(-6)=-9$，$(-3)\\times(-6)=18$）",
          "$x-3=0$ 或 $x-6=0$",
          "$x_1=3$，$x_2=6$"
        ],
        "why": "先求出方程的两个根，才能知道等腰三角形边长的候选数值。"
      },
      {
        "title": "分类讨论并检验三边关系",
        "work": [
          "分两种情况讨论：",
          "情况 1：腰长为 $3$、底边长为 $6$，三边长为 $3$、$3$、$6$",
          "$\\because 3+3=6$，不大于第三边 $6$（不满足三角形任意两边的和大于第三边）",
          "$\\therefore 3$、$3$、$6$ 不能构成三角形，这种情况舍去",
          "情况 2：腰长为 $6$、底边长为 $3$，三边长为 $6$、$6$、$3$",
          "$\\because 3+6=9>6$（两短边之和大于最长边），能构成三角形",
          "$\\therefore$ 周长为 $6+6+3=15$"
        ],
        "why": "题目只说两条边长是 $3$ 和 $6$，没有说明谁是腰，必须两种都试再检验。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 周长为 $6+6+3=15$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $3$ 当作腰算成 $3+3+6=12$，没有检验 $3+3=6$ 不能围成三角形。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "只把方程的两个根相加 $3+6=9$，漏掉了三角形的第三条边。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "只有 $6$、$6$、$3$ 能构成三角形，周长为 $6+6+3=15$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "想到了分类讨论，但漏掉了用三角形三边关系检验，没有舍去 $12$。"
      }
    ],
    "pitfalls": [
      "算出 $3+3+6=12$ 和 $6+6+3=15$ 后直接选 D，忘记检查 $3+3=6$ 围不成三角形。"
    ],
    "summary": "等腰三角形求周长：先求出边长，再分情况讨论谁是腰，最后一定用“两短边之和大于最长边”检验。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一元二次方程根的判别式",
        "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$），判别式 $\\Delta=b^2-4ac$。当 $\\Delta>0$ 时方程有两个不相等的实数根；当 $\\Delta=0$ 时有两个相等的实数根；当 $\\Delta<0$ 时无实数根。题目说“有实数根”时，条件是 $\\Delta\\ge 0$。"
      }
    ],
    "keys": [
      {
        "q": "一元二次方程",
        "m": "二次项系数不能为 $0$，即 $k\\ne 0$，这是最容易漏掉的条件。",
        "at": [
          [
            1,
            "$\\therefore k\\ne 0$"
          ]
        ]
      },
      {
        "q": "$kx^2+4x-2=0$",
        "m": "二次项系数是 $k$，一次项系数是 $4$，常数项是 $-2$。",
        "at": [
          [
            2,
            "$\\Delta=4^2-4\\times k\\times(-2)=16+8k$"
          ]
        ]
      },
      {
        "q": "有实数根",
        "m": "包含有两个相等实数根和有两个不相等实数根两种情况，所以 $\\Delta\\ge 0$（必须带等号）。",
        "at": [
          [
            2,
            "$\\therefore\\Delta\\ge 0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$k$ 的取值范围",
        "m": "同时满足 $k\\ne 0$ 和 $\\Delta\\ge 0$。"
      }
    ],
    "idea": "同时列两个条件：由“一元二次方程”得 $k\\ne 0$，由“有实数根”得 $\\Delta\\ge 0$，合并两个结果。",
    "steps": [
      {
        "title": "写出二次项系数的限制",
        "work": [
          "$\\because$ 方程 $kx^2+4x-2=0$ 是关于 $x$ 的一元二次方程",
          "$\\therefore k\\ne 0$（一元二次方程的二次项系数不能为 $0$）"
        ],
        "why": "一旦 $k=0$，方程就变成 $4x-2=0$，不再是一元二次方程。"
      },
      {
        "title": "由判别式 $\\Delta\\ge 0$ 求范围并合并",
        "work": [
          "$\\because$ 方程有实数根",
          "$\\therefore\\Delta\\ge 0$（有实数根包括两个相等或两个不相等的实数根）",
          "$\\Delta=4^2-4\\times k\\times(-2)=16+8k$",
          "$16+8k\\ge 0$",
          "$8k\\ge -16$（移项）",
          "$k\\ge -2$（两边都除以正数 $8$，不等号方向不变）",
          "综合 $k\\ne 0$ 与 $k\\ge -2$，得 $k\\ge -2$ 且 $k\\ne 0$"
        ],
        "why": "把常数项 $-2$ 连同负号代入 $b^2-4ac$，再与第 1 步的 $k\\ne 0$ 结合起来。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "综合 $k\\ne 0$ 与 $k\\ge -2$，得 $k\\ge -2$ 且 $k\\ne 0$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "漏掉了“一元二次方程”要求的 $k\\ne 0$，当 $k=0$ 时方程变成一元一次方程。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把“有实数根”错当成“有两个不相等的实数根”，漏掉了 $k=-2$（此时 $\\Delta=0$，方程有两个相等的实数根 $x_1=x_2=1$）。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "同时满足 $\\Delta=16+8k\\ge 0$（即 $k\\ge -2$）和二次项系数 $k\\ne 0$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "解 $8k\\ge -16$ 时把不等号方向弄反了，例如取 $k=-3$ 时 $\\Delta=16+8\\times(-3)=-8<0$，没有实数根。"
      }
    ],
    "check": "代入边界值 $k=-2$ 验算：方程变为 $-2x^2+4x-2=0$，两边除以 $-2$ 得 $(x-1)^2=0$，有实数根 $x_1=x_2=1$，所以 $-2$ 可以取到。",
    "pitfalls": [
      "忘记检查二次项系数 $k\\ne 0$，错选 A。",
      "把“有实数根”写成 $\\Delta>0$ 而漏掉等号，错选 B。"
    ],
    "summary": "含字母系数的一元二次方程判别式问题：先写“二次项系数不为 $0$”，再分清“有实数根（$\\Delta\\ge 0$）”与“有两个不相等实数根（$\\Delta>0$）”。"
  },
  "7": {
    "answer": "A",
    "knowledge": [
      {
        "name": "菱形的性质与等边三角形的判定",
        "content": "菱形的四条边都相等。有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。菱形中遇到 $60^\\circ$ 内角时，常连接短对角线构造等边三角形。"
      },
      {
        "name": "三角形的中位线定理",
        "content": "连接三角形两边中点的线段叫作三角形的中位线，三角形的中位线平行于第三边，并且等于第三边的一半。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$",
        "m": "菱形的四条边都相等，所以 $AB=AD$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ]
        ]
      },
      {
        "q": "$\\angle A=60^\\circ$，$AD=4$",
        "m": "等腰三角形 $ABD$ 有一个 $60^\\circ$ 角，连接 $BD$ 就能得到等边三角形 $ABD$，求出 $BD=4$。",
        "at": [
          [
            1,
            "$\\because\\angle A=60^\\circ$，$AB=AD=4$"
          ]
        ]
      },
      {
        "q": "点 $E$、$F$ 分别是 $DP$、$BP$ 的中点",
        "m": "$EF$ 是 $\\triangle PDB$ 的中位线，等于定长 $BD$ 的一半，不随点 $P$ 移动而变化。",
        "at": [
          [
            2,
            "$\\because$ 点 $E$、$F$ 分别是 $DP$、$BP$ 的中点"
          ]
        ]
      },
      {
        "goal": true,
        "q": "线段 $EF$ 的长",
        "m": "连接 $BD$，求出 $BD$ 后除以 $2$。"
      }
    ],
    "idea": "连接对角线 $BD$，先由菱形和 $\\angle A=60^\\circ$ 证出 $\\triangle ABD$ 是等边三角形得到 $BD=4$，再用中位线定理得 $EF=\\dfrac{1}{2}BD$。",
    "steps": [
      {
        "title": "连接 $BD$，证明 $\\triangle ABD$ 是等边三角形",
        "work": [
          "连接 $BD$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore AB=AD=4$（菱形的四条边都相等）",
          "$\\because\\angle A=60^\\circ$，$AB=AD=4$",
          "$\\therefore\\triangle ABD$ 是等边三角形（图中橙色填充区域，有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
          "$\\therefore BD=AD=4$（等边三角形的三条边都相等）"
        ],
        "why": "$E$、$F$ 分别是 $DP$、$BP$ 的中点，连出第三边 $BD$ 才能用中位线定理，而且 $\\angle A=60^\\circ$ 正好让 $\\triangle ABD$ 成为等边三角形。"
      },
      {
        "title": "用三角形中位线定理求 $EF$",
        "work": [
          "$\\because$ 点 $E$、$F$ 分别是 $DP$、$BP$ 的中点",
          "$\\therefore EF$（图中蓝色实线）是 $\\triangle PDB$ 的中位线",
          "$\\therefore EF=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 4=2$（三角形的中位线等于第三边的一半）"
        ],
        "why": "无论点 $P$ 在 $AB$ 上怎么动，$EF$ 始终是 $\\triangle PDB$ 的中位线，长度永远是 $BD$ 的一半。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore EF=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 4=2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$BD=4$，$EF$ 是 $\\triangle PDB$ 的中位线，所以 $EF=\\dfrac{1}{2}BD=2$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "算出了对角线 $BD=4$，忘记把 $BD$ 乘 $\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $\\angle A=60^\\circ$ 误当成 $90^\\circ$，按正方形对角线算得 $BD=4\\sqrt{2}$，再取一半得 $2\\sqrt{2}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "错算成了长对角线 $AC=4\\sqrt{3}$ 的一半，而 $EF$ 对应的是短对角线 $BD$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 278.54\"><polygon points=\"51.27,222.31 249.58,222.31 150.42,50.57\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"51.27,222.31 249.58,222.31 348.73,50.57 150.42,50.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.42\" y1=\"50.57\" x2=\"120.68\" y2=\"222.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.58\" y1=\"222.31\" x2=\"150.42\" y2=\"50.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.55\" y1=\"136.44\" x2=\"185.13\" y2=\"222.31\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M62.27,203.26 A22,22 0 0,1 73.27,222.31\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\"/><text x=\"77.05\" y=\"209.92\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">60°</text><circle cx=\"51.27\" cy=\"222.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.27\" y=\"234.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"249.58\" cy=\"222.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"255.58\" y=\"236.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"348.73\" cy=\"50.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"354.73\" y=\"44.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"150.42\" cy=\"50.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"136.42\" y=\"43.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"120.68\" cy=\"222.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"114.68\" y=\"240.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"135.55\" cy=\"136.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.55\" y=\"140.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"185.13\" cy=\"222.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.13\" y=\"240.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "连接对角线 $BD$，构造等边三角形 $ABD$ 和中位线 $EF$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线：连接对角线 $BD$，$BD=4$"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "$\\triangle PDB$ 的中位线 $EF$，$EF=\\dfrac{1}{2}BD$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等边三角形 $ABD$（$AB=AD$ 且 $\\angle A=60^\\circ$）"
          }
        ]
      }
    ],
    "check": "取特殊位置验一遍：把动点 $P$ 移动到点 $A$ 处，此时 $E$ 是 $DA$ 中点，$F$ 是 $BA$ 中点，$AE=AF=2$ 且 $\\angle A=60^\\circ$，$\\triangle AEF$ 是边长为 $2$ 的等边三角形，所以 $EF=2$，正确。",
    "pitfalls": [
      "看到“动点 $P$”就慌了，没发现连接 $BD$ 后 $EF$ 始终等于定长 $BD$ 的一半。"
    ],
    "summary": "看到两条有公共端点的线段上各有一个中点，立刻连接另外两个端点，用中位线把动线段转化为定长线段。"
  },
  "8": {
    "answer": "D",
    "knowledge": [
      {
        "name": "矩形面积列一元二次方程",
        "content": "求大矩形内部某个小矩形的面积时，先分别在长度方向和宽度方向上，从总长、总宽里减去周围所有边框和其他部分的宽度，得到小矩形的长和宽，再按“长 $\\times$ 宽 $=$ 面积”列方程。"
      }
    ],
    "keys": [
      {
        "q": "手卷长 $1000$ 厘米，宽 $40$ 厘米",
        "m": "整个手卷的总长是 $1000$ 厘米，总宽是 $40$ 厘米。",
        "at": [
          [
            1,
            "手卷总长 $1000$ 厘米"
          ],
          [
            1,
            "手卷总宽 $40$ 厘米"
          ]
        ]
      },
      {
        "q": "引首和拖尾完全相同，其宽度都为 $100$ 厘米",
        "m": "在手卷的长度方向上，引首和拖尾一共占去 $2\\times 100$ 厘米。",
        "at": [
          [
            1,
            "引首和拖尾共占 $2\\times 100$ 厘米"
          ]
        ]
      },
      {
        "q": "隔水的宽度为 $x$ 厘米",
        "m": "看原题图，沿长度方向有 $4$ 条隔水，沿宽度方向上下各有 $1$ 条隔水。",
        "at": [
          [
            1,
            "共有 $4$ 条宽为 $x$ 厘米的隔水"
          ],
          [
            1,
            "上下各有 $1$ 条宽为 $x$ 厘米的隔水"
          ]
        ]
      },
      {
        "q": "画心的面积为 $15200$ 平方厘米",
        "m": "把画心的长与宽相乘，令乘积等于 $15200$。",
        "at": [
          [
            2,
            "画心的面积为 $15200$ 平方厘米"
          ]
        ]
      },
      {
        "goal": true,
        "q": "可列方程",
        "m": "写出含 $x$ 的方程即可。"
      }
    ],
    "idea": "看原题图分别数清长度方向和宽度方向各有几条隔水，表示出画心的长和宽，再相乘等于 $15200$。",
    "steps": [
      {
        "title": "分别表示画心的长和宽",
        "work": [
          "沿手卷总长 $1000$ 厘米的方向，从左到右依次是：左外侧隔水、拖尾、拖尾与画心之间的隔水、画心、画心与引首之间的隔水、引首、右外侧隔水",
          "这一方向上共有 $4$ 条宽为 $x$ 厘米的隔水，引首和拖尾共占 $2\\times 100$ 厘米",
          "$\\therefore$ 画心的长为 $(1000-2\\times 100-4x)$ 厘米",
          "沿手卷总宽 $40$ 厘米的方向，画心上下各有 $1$ 条宽为 $x$ 厘米的隔水",
          "$\\therefore$ 画心的宽为 $(40-2x)$ 厘米"
        ],
        "why": "外框四周都有隔水，沿手卷长度方向看，画心左右两侧加上手卷最左、最右两边一共是 $4$ 条隔水。"
      },
      {
        "title": "根据画心面积列方程",
        "work": [
          "$\\because$ 画心的面积为 $15200$ 平方厘米（矩形面积等于长乘宽）",
          "$\\therefore (1000-2\\times 100-4x)(40-2x)=15200$"
        ],
        "why": "把第 1 步写出的长和宽直接相乘，等于题目给出的画心面积。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore (1000-2\\times 100-4x)(40-2x)=15200$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "表示画心的长时只减去了 $4x$，漏减了引首和拖尾占去的 $2\\times 100$ 厘米。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把长度方向上的 $4$ 条隔水和宽度方向上的 $2$ 条隔水数反了，而且右边把 $15200$ 漏写了一个 $0$，写成了 $1520$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "长度方向上只数了画心左右两侧的 $2$ 条隔水，漏掉了手卷最左端和最右端外侧的 $2$ 条隔水。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "画心长为 $1000-2\\times 100-4x$，画心宽为 $40-2x$，乘积等于 $15200$。"
      }
    ],
    "pitfalls": [
      "没有仔细看手卷最左端和最右端的边框，把长度方向上的 $4$ 条隔水少算成 $2$ 条，错选 C。"
    ],
    "summary": "图形边框面积列方程：沿长、宽两个方向各从头数到尾，把所有空白边框和其他区域都扣干净。"
  },
  "9": {
    "answer": "D",
    "knowledge": [
      {
        "name": "正方形的判定",
        "content": "既是矩形又是菱形的四边形是正方形。在已知平行四边形的前提下，只需同时满足一个矩形条件（有一个角是直角，或对角线相等）和一个菱形条件（有一组邻边相等，或对角线互相垂直），就能判定这个平行四边形是正方形。"
      },
      {
        "name": "平行四边形的性质",
        "content": "平行四边形的对边平行且相等，对角线互相平分（即 $OA=OC=\\dfrac{1}{2}AC$，$OB=OD=\\dfrac{1}{2}BD$）。"
      }
    ],
    "keys": [
      {
        "q": "▱$ABCD$",
        "m": "已知四边形 $ABCD$ 是平行四边形，只需同时证出四边形 $ABCD$ 既是矩形又是菱形，即可判定为正方形。",
        "at": [
          [
            1,
            "平行四边形 $ABCD$"
          ],
          [
            3,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            4,
            "$\\because$ 平行四边形 $ABCD$ 中 $AB\\parallel CD$"
          ]
        ]
      },
      {
        "q": "① $AB=BC$，$\\angle A=90^\\circ$",
        "m": "一组邻边相等配一个直角。",
        "at": [
          [
            1,
            "$AB=BC$"
          ]
        ]
      },
      {
        "q": "② $AC\\perp BD$，$AC=BD$",
        "m": "对角线同时垂直且相等。",
        "at": [
          [
            2,
            "$AC\\perp BD$"
          ]
        ]
      },
      {
        "q": "③ $OA=OD$，$BC=CD$",
        "m": "由对角线互相平分可把 $OA=OD$ 转化为 $AC=BD$。",
        "at": [
          [
            3,
            "$\\because OA=OD$"
          ]
        ]
      },
      {
        "q": "④ $\\angle BOC=90^\\circ$，$\\angle ABD=\\angle DCA$",
        "m": "由 $\\angle BOC=90^\\circ$ 得对角线垂直；利用 $AB\\parallel CD$ 的内错角把 $\\angle ABD=\\angle DCA$ 转化为 $OC=OD$。",
        "at": [
          [
            4,
            "$\\because\\angle BOC=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "能判定",
        "m": "逐组检验①～④，数出能判定正方形的组数。"
      }
    ],
    "idea": "已知是平行四边形，对每组条件分别检查能不能同时推出“菱形”和“矩形”两个结论。",
    "steps": [
      {
        "title": "判断第①组条件",
        "work": [
          "在平行四边形 $ABCD$ 中，由 $AB=BC$ 得平行四边形 $ABCD$ 是菱形（有一组邻边相等的平行四边形是菱形）",
          "又 $\\angle A=90^\\circ$，得菱形 $ABCD$ 是正方形（有一个角是直角的菱形是正方形）",
          "第①组能判定"
        ],
        "why": "同时具备邻边相等和直角，一步就能合成为正方形。"
      },
      {
        "title": "判断第②组条件",
        "work": [
          "在平行四边形 $ABCD$ 中，由 $AC\\perp BD$ 得平行四边形 $ABCD$ 是菱形（对角线互相垂直的平行四边形是菱形）",
          "由 $AC=BD$ 得菱形 $ABCD$ 是正方形（对角线相等的菱形是正方形）",
          "第②组能判定"
        ],
        "why": "对角线垂直给菱形，对角线相等给矩形，合起来就是正方形。"
      },
      {
        "title": "判断第③组条件",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore AC=2OA$，$BD=2OD$（平行四边形的对角线互相平分）",
          "$\\because OA=OD$",
          "$\\therefore AC=BD$（等量代换）",
          "$\\therefore$ 平行四边形 $ABCD$ 是矩形（对角线相等的平行四边形是矩形）",
          "又 $\\because BC=CD$",
          "$\\therefore$ 矩形 $ABCD$ 是正方形（有一组邻边相等的矩形是正方形）",
          "第③组能判定"
        ],
        "why": "$OA$ 和 $OD$ 分别是两条对角线的一半，一半相等说明整条对角线相等。"
      },
      {
        "title": "判断第④组条件",
        "work": [
          "$\\because\\angle BOC=90^\\circ$",
          "$\\therefore AC\\perp BD$（垂直的定义）",
          "$\\therefore$ 平行四边形 $ABCD$ 是菱形（对角线互相垂直的平行四边形是菱形）",
          "$\\because$ 平行四边形 $ABCD$ 中 $AB\\parallel CD$（平行四边形的对边平行）",
          "$\\therefore\\angle ABD=\\angle CDB$（两直线平行，内错角相等）",
          "$\\because\\angle ABD=\\angle DCA$",
          "$\\therefore\\angle CDB=\\angle DCA$（等量代换），即 $\\angle ODC=\\angle OCD$",
          "$\\therefore OC=OD$（等角对等边）",
          "$\\therefore AC=2OC=2OD=BD$（平行四边形的对角线互相平分）",
          "$\\therefore$ 菱形 $ABCD$ 是正方形（对角线相等的菱形是正方形）",
          "第④组能判定，故能判定的共有 $4$ 组"
        ],
        "why": "第④组最隐蔽，关键是用 $AB\\parallel CD$ 把 $\\angle ABD$ 转到 $\\triangle OCD$ 里的 $\\angle ODC$，凑出等腰三角形 $OCD$。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "第④组能判定，故能判定的共有 $4$ 组"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只看出了最直接的 $1$ 组，实际上①②③④全部能判定。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "只认出了①和②，没有把③里的 $OA=OD$ 和④里的角相等转化成对角线相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏判了第④组，没有利用 $AB\\parallel CD$ 将 $\\angle ABD=\\angle DCA$ 转化为 $\\angle ODC=\\angle OCD$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "四组条件在平行四边形的前提下，都能同时推出菱形条件和矩形条件。"
      }
    ],
    "pitfalls": [
      "看到第④组的 $\\angle ABD=\\angle DCA$ 不在同一个三角形里，以为推不出结论，错选 C。"
    ],
    "summary": "在平行四边形里判正方形：拆成“矩形条件 $+$ 菱形条件”两栏，把隐蔽的角或半条对角线往这两栏转化。"
  },
  "10": {
    "answer": "C",
    "knowledge": [
      {
        "name": "分类讨论解含新定义的方程",
        "content": "式子里含有需要比较大小的记号（如 $\\max(a,b)$）时，按大小关系分成几种情况，把记号化成普通代数式再解方程；每种情况解出来的根，必须检验是否满足这种情况的前提条件，不满足的要舍去。"
      }
    ],
    "keys": [
      {
        "q": "用 $\\max(a, b)$ 表示其中较大的数",
        "m": "比较 $x$ 和 $-x$ 的大小：当 $x\\ge 0$ 时较大数是 $x$；当 $x<0$ 时较大数是 $-x$。",
        "at": [
          [
            1,
            "当 $x\\ge 0$ 时，$x\\ge -x$，所以 $\\max(x,-x)=x$"
          ],
          [
            2,
            "当 $x<0$ 时，$-x>x$，所以 $\\max(x,-x)=-x$"
          ]
        ]
      },
      {
        "q": "方程 $x\\cdot\\max(x, -x)=2x+1$",
        "m": "分两种情况消去 $\\max$ 后，各自得到一个一元二次方程。",
        "at": [
          [
            1,
            "$x\\cdot x=2x+1$"
          ],
          [
            2,
            "$x\\cdot(-x)=2x+1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解",
        "m": "把两种情况里各自检验合格的根合并在一起。"
      }
    ],
    "idea": "按 $x\\ge 0$ 和 $x<0$ 分两种情况去掉 $\\max(x,-x)$，分别解一元二次方程，并按各自的前提取舍。",
    "steps": [
      {
        "title": "情况 1：当 $x\\ge 0$ 时解方程",
        "work": [
          "当 $x\\ge 0$ 时，$x\\ge -x$，所以 $\\max(x,-x)=x$",
          "原方程化为 $x\\cdot x=2x+1$",
          "$x^2-2x-1=0$（移项）",
          "$x^2-2x=1$（把 $-1$ 移到右边）",
          "$x^2-2x+1=1+1$（两边都加 $1$ 配方）",
          "$(x-1)^2=2$",
          "$x-1=\\sqrt{2}$ 或 $x-1=-\\sqrt{2}$（直接开平方）",
          "$x=1+\\sqrt{2}$ 或 $x=1-\\sqrt{2}$",
          "$\\because 1<\\sqrt{2}$，所以 $1-\\sqrt{2}<0$，不满足前提 $x\\ge 0$，舍去；$1+\\sqrt{2}>0$，满足前提 $x\\ge 0$，保留",
          "$\\therefore$ 当 $x\\ge 0$ 时，方程的解为 $x=1+\\sqrt{2}$"
        ],
        "why": "必须先定出 $x$ 与 $-x$ 谁大，才能把 $\\max(x,-x)$ 换成具体的式子；解完要检查是否真的满足 $x\\ge 0$。"
      },
      {
        "title": "情况 2：当 $x<0$ 时解方程并汇总",
        "work": [
          "当 $x<0$ 时，$-x>x$，所以 $\\max(x,-x)=-x$",
          "原方程化为 $x\\cdot(-x)=2x+1$",
          "$-x^2=2x+1$",
          "$x^2+2x+1=0$（把 $-x^2$ 移到右边）",
          "$(x+1)^2=0$（完全平方公式）",
          "$x=-1$",
          "$\\because -1<0$，满足前提 $x<0$，保留",
          "$\\therefore$ 原方程的解为 $x_1=-1$，$x_2=1+\\sqrt{2}$"
        ],
        "why": "$x<0$ 时 $-x$ 是正数，比负数 $x$ 大，所以 $\\max(x,-x)$ 等于 $-x$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 原方程的解为 $x_1=-1$，$x_2=1+\\sqrt{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $(x+1)^2=0$ 错解成了 $x=1$。把 $x=1$ 代入原方程，左边是 $1\\times 1=1$，右边是 $2\\times 1+1=3$，两边不相等。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "两个根都不成立：$x=1$ 使左边 $1\\ne$ 右边 $3$；$x=1-\\sqrt{2}$ 是负数，代入左边得 $-(1-\\sqrt{2})^2=2\\sqrt{2}-3$，右边得 $3-2\\sqrt{2}$，也不相等。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "当 $x=-1$ 时左右两边都是 $-1$；当 $x=1+\\sqrt{2}$ 时左右两边都是 $3+2\\sqrt{2}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "在 $x\\ge 0$ 的情况里，错留了负根 $1-\\sqrt{2}$ 而舍去了正根 $1+\\sqrt{2}$。"
      }
    ],
    "check": "直接把 $x=-1$ 代入原方程：左边 $(-1)\\times\\max(-1,1)=(-1)\\times 1=-1$，右边 $2\\times(-1)+1=-1$；把 $x=1+\\sqrt{2}$ 代入：左边 $(1+\\sqrt{2})^2=3+2\\sqrt{2}$，右边 $2(1+\\sqrt{2})+1=3+2\\sqrt{2}$，两个根都成立。",
    "pitfalls": [
      "在 $x\\ge 0$ 的情况下解出 $1\\pm\\sqrt{2}$ 后，忘记用 $x\\ge 0$ 舍去 $1-\\sqrt{2}$。",
      "把 $-x^2=2x+1$ 移项时写错符号成 $x^2-2x+1=0$，算出 $x=1$，错选 A。"
    ],
    "summary": "遇到分段定义的新符号解方程：先按分界点分类讨论，再分别解方程，最后逐个根回代前提条件检验。"
  },
  "11": {
    "answer": "$0.25$",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "在大量重复试验中，某个事件发生的频率会逐渐稳定在某个常数附近，这个常数就可以作为该事件发生概率的估计值。"
      }
    ],
    "keys": [
      {
        "q": "某个事件发生的频率情况如表所示",
        "m": "随着试验次数增多，看频率逐渐稳定在哪个数的附近。",
        "at": [
          [
            1,
            "当试验次数增大到 $500$、$1000$、$2000$ 时"
          ]
        ]
      },
      {
        "q": "试验次数增多时，频率依次为 $0.249$、$0.252$、$0.251$",
        "src": "题干表格",
        "m": "这些频率都在 $0.25$ 上下很小的范围内波动。",
        "at": [
          [
            1,
            "频率在 $0.25$ 附近稳定波动"
          ]
        ]
      },
      {
        "q": "精确到 $0.01$",
        "m": "最终结果保留两位小数。",
        "at": [
          [
            1,
            "精确到 $0.01$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计这个事件发生的概率",
        "m": "写出频率的稳定值。"
      }
    ],
    "idea": "观察表格中试验次数较大时的频率数据，找出这些频率稳定在哪个两位小数附近。",
    "steps": [
      {
        "title": "由稳定频率估计概率",
        "work": [
          "观察题干表格，当试验次数增大到 $500$、$1000$、$2000$ 时，频率分别是 $0.249$、$0.252$、$0.251$",
          "这些频率在 $0.25$ 附近稳定波动",
          "$\\therefore$ 精确到 $0.01$，估计这个事件发生的概率是 $0.25$"
        ],
        "why": "试验次数越多，频率越接近真实概率，所以主要看大次数时的稳定值。"
      }
    ],
    "end": [
      1,
      "估计这个事件发生的概率是 $0.25$"
    ],
    "pitfalls": [
      "把最后一次试验的频率 $0.251$ 直接照抄，没有按括号里的要求“精确到 $0.01$”保留两位小数。"
    ],
    "summary": "用频率估计概率：看试验次数最大的一段频率稳定在哪个常数附近，并按题目要求的精确度保留小数位。"
  },
  "12": {
    "answer": "$-11$",
    "knowledge": [
      {
        "name": "一元二次方程根与系数的关系",
        "content": "如果一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$，且 $\\Delta\\ge 0$）的两个根是 $x_1$、$x_2$，那么 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。求含 $x_1+x_2$、$x_1x_2$ 的代数式的值时，直接整体代入最简便。"
      }
    ],
    "keys": [
      {
        "q": "方程 $x^2+5x-6=0$ 的两个根分别为 $x_1$，$x_2$",
        "m": "这里 $a=1$，$b=5$，$c=-6$，可以直接写出 $x_1+x_2$ 和 $x_1x_2$。",
        "at": [
          [
            1,
            "$a=1$，$b=5$，$c=-6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$x_1x_2+x_1+x_2$ 的值",
        "m": "把 $x_1x_2$ 和 $x_1+x_2$ 整体代入相加。"
      }
    ],
    "idea": "用根与系数的关系直接写出 $x_1+x_2$ 和 $x_1x_2$，再代入相加。",
    "steps": [
      {
        "title": "用根与系数的关系求 $x_1+x_2$ 和 $x_1x_2$",
        "work": [
          "方程 $x^2+5x-6=0$ 中，$a=1$，$b=5$，$c=-6$",
          "$\\Delta=5^2-4\\times 1\\times(-6)=25+24=49>0$（确认方程有两个实数根）",
          "$\\therefore x_1+x_2=-\\dfrac{b}{a}=-\\dfrac{5}{1}=-5$，$x_1x_2=\\dfrac{c}{a}=\\dfrac{-6}{1}=-6$（一元二次方程根与系数的关系）"
        ],
        "why": "要求的式子直接由 $x_1x_2$ 和 $x_1+x_2$ 组成，不需要先解方程。"
      },
      {
        "title": "整体代入计算",
        "work": [
          "$x_1x_2+x_1+x_2=-6+(-5)$（代入 $x_1x_2=-6$，$x_1+x_2=-5$）",
          "$=-11$"
        ],
        "why": "两个负数相加，取负号并把绝对值相加。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=-11$"
    ],
    "check": "直接解方程验算：$(x+6)(x-1)=0$ 得 $x_1=-6$，$x_2=1$，则 $x_1x_2+x_1+x_2=(-6)\\times 1+(-6)+1=-6-6+1=-11$，结果一致。",
    "pitfalls": [
      "忘记 $x_1+x_2=-\\dfrac{b}{a}$ 前面的负号，错算成 $x_1+x_2=5$，导致结果错填为 $-6+5=-1$。",
      "把常数项 $-6$ 的负号漏掉，错算成 $x_1x_2=6$，导致结果错填为 $6-5=1$。"
    ],
    "summary": "用根与系数的关系时，先写清 $a$、$b$、$c$ 的符号，牢记两根之和带负号、两根之积不带负号。"
  },
  "13": {
    "answer": "$4$",
    "knowledge": [
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。知道斜边中线长就能乘 $2$ 求出斜边长。"
      },
      {
        "name": "三角形的中位线定理",
        "content": "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。"
      }
    ],
    "keys": [
      {
        "q": "直角三角形斜边的中线长是 $4\\,\\text{cm}$",
        "m": "斜边长是斜边中线长的 $2$ 倍，即 $8\\,\\text{cm}$。",
        "at": [
          [
            1,
            "$\\therefore AB=2CD=2\\times 4=8\\,\\text{cm}$"
          ]
        ]
      },
      {
        "q": "两条直角边中点",
        "m": "连接两条直角边中点的线段就是平行于斜边的中位线，等于斜边的一半。",
        "at": [
          [
            2,
            "线段 $EF$ 是 $\\triangle ABC$ 的中位线"
          ]
        ]
      },
      {
        "goal": true,
        "q": "连线长",
        "m": "用斜边长除以 $2$，注意题干横线后面已经写了单位 $\\text{cm}$，只填数字。"
      }
    ],
    "idea": "先由斜边上的中线长求出斜边长，再由中位线定理求出两条直角边中点的连线长。",
    "steps": [
      {
        "title": "求直角三角形的斜边长",
        "work": [
          "设直角三角形 $ABC$ 中 $\\angle C=90^\\circ$，斜边是 $AB$，点 $D$ 是斜边 $AB$ 的中点，则 $CD=4\\,\\text{cm}$",
          "$\\because CD$ 是 $\\mathrm{Rt}\\triangle ABC$ 斜边 $AB$ 上的中线",
          "$\\therefore CD=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\therefore AB=2CD=2\\times 4=8\\,\\text{cm}$"
        ],
        "why": "中位线和斜边中线都与斜边 $AB$ 有关，所以把斜边 $AB$ 当作桥梁。"
      },
      {
        "title": "求两条直角边中点的连线长",
        "work": [
          "设点 $E$、$F$ 分别是直角边 $AC$、$BC$ 的中点",
          "$\\therefore$ 线段 $EF$ 是 $\\triangle ABC$ 的中位线（连接三角形两边中点的线段叫作三角形的中位线）",
          "$\\therefore EF=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 8=4\\,\\text{cm}$（三角形的中位线等于第三边的一半）"
        ],
        "why": "一条直角边中点连另一条直角边中点，对应的第三边正好是斜边 $AB$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore EF=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 8=4\\,\\text{cm}$"
    ],
    "pitfalls": [
      "把“斜边中线等于斜边的一半”记反成“斜边是中线的一半”，把斜边错算成 $2\\,\\text{cm}$，结果错填 $1$。"
    ],
    "summary": "直角三角形里，斜边上的中线和两条直角边中点的连线都等于斜边的一半，所以这两条线段长度相等。"
  },
  "14": {
    "answer": "$6$",
    "knowledge": [
      {
        "name": "菱形的性质",
        "content": "菱形的四条边都相等，两条对角线互相垂直并且互相平分。对角线把菱形分成四个全等的直角三角形，常配合勾股定理求边长或对角线长。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。看到直角三角形的斜边上有中点，立刻把直角顶点和这个中点联系起来。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$ 的周长为 $26$",
        "m": "菱形四条边相等，每条边长 $AB=\\dfrac{26}{4}=\\dfrac{13}{2}$，且对角线互相垂直平分。",
        "at": [
          [
            1,
            "$\\therefore AB=\\dfrac{26}{4}=\\dfrac{13}{2}$"
          ]
        ]
      },
      {
        "q": "$BD$ 的长为 $5$",
        "m": "对角线互相平分得 $OB=\\dfrac{5}{2}$，在 $\\mathrm{Rt}\\triangle AOB$ 里就能用勾股定理求出 $OA$。",
        "at": [
          [
            1,
            "$OB=\\dfrac{1}{2}BD=\\dfrac{5}{2}$"
          ]
        ]
      },
      {
        "q": "$AE\\perp BC$",
        "m": "得出 $\\angle AEC=90^\\circ$，所以 $\\triangle AEC$ 是直角三角形，点 $O$ 是斜边 $AC$ 的中点。",
        "at": [
          [
            2,
            "$\\because AE\\perp BC$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$OE=$",
        "m": "$OE$ 是 $\\mathrm{Rt}\\triangle AEC$ 斜边 $AC$ 上的中线，等于 $\\dfrac{1}{2}AC$，也就是 $OA$。"
      }
    ],
    "idea": "先用菱形周长和 $BD$ 的长，在 $\\mathrm{Rt}\\triangle AOB$ 中用勾股定理算出 $OA$；再在 $\\mathrm{Rt}\\triangle AEC$ 中利用斜边中线性质得出 $OE=OA$。",
    "steps": [
      {
        "title": "在 $\\mathrm{Rt}\\triangle AOB$ 中求 $OA$",
        "work": [
          "$\\because$ 菱形 $ABCD$ 的周长为 $26$",
          "$\\therefore AB=\\dfrac{26}{4}=\\dfrac{13}{2}$（菱形的四条边都相等）",
          "$\\because$ 菱形 $ABCD$ 的对角线 $AC$、$BD$ 交于点 $O$，$BD=5$",
          "$\\therefore AC\\perp BD$，$OA=OC=\\dfrac{1}{2}AC$，$OB=\\dfrac{1}{2}BD=\\dfrac{5}{2}$（菱形的对角线互相垂直且平分）",
          "$\\therefore$ 在 $\\mathrm{Rt}\\triangle AOB$ 中，$OA=\\sqrt{AB^2-OB^2}$（勾股定理）",
          "$OA=\\sqrt{\\left(\\dfrac{13}{2}\\right)^2-\\left(\\dfrac{5}{2}\\right)^2}=\\sqrt{\\dfrac{169}{4}-\\dfrac{25}{4}}=\\sqrt{\\dfrac{144}{4}}=\\sqrt{36}=6$"
        ],
        "why": "要求 $OE$，先看 $O$ 是 $AC$ 的中点，所以先算出 $OA$（即 $AC$ 的一半）。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle AEC$ 中求 $OE$",
        "work": [
          "$\\because AE\\perp BC$ 交 $CB$ 延长线于点 $E$",
          "$\\therefore\\angle AEC=90^\\circ$（垂直的定义）",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle AEC$ 中，点 $O$ 是斜边 $AC$ 的中点",
          "$\\therefore OE=\\dfrac{1}{2}AC=OA=6$（直角三角形斜边上的中线等于斜边的一半）"
        ],
        "why": "$\\triangle AEC$ 以 $AC$ 为斜边，点 $O$ 正好是斜边中点，不用再单独求 $AE$ 和 $EC$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore OE=\\dfrac{1}{2}AC=OA=6$"
    ],
    "pitfalls": [
      "求出 $OA=6$ 后把 $AC=12$ 当成 $OE$，忘记斜边上的中线是斜边的一半而不是整条斜边。",
      "把 $BD=5$ 直接当成 $OB=5$ 代入勾股定理，忘了对角线要先除以 $2$。"
    ],
    "summary": "菱形对角线交点 $O$ 是每条对角线的中点，一旦某条对角线成了直角三角形的斜边，就立刻用斜边中线等于斜边的一半。"
  },
  "15": {
    "answer": "①②③⑤",
    "knowledge": [
      {
        "name": "正方形的性质与三角形全等（SAS）",
        "content": "正方形的四条边都相等，四个角都是 $90^\\circ$。两条互相垂直且交于正方形内部的线段，常通过证明两个直角三角形全等（SAS）来推出线段相等、垂直和面积相等。"
      },
      {
        "name": "线段垂直平分线的性质",
        "content": "线段垂直平分线上的点到线段两个端点的距离相等。反过来，如果垂直于某条线段的直线上的点到两端点距离不相等，那么垂足就不是线段的中点。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "四条边相等（$AB=BC=CD=AD$），四个角都是 $90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ]
        ]
      },
      {
        "q": "$CE=DF$",
        "m": "用相等的边 $CD=AD$ 分别减去 $CE$ 和 $DF$，可得 $DE=AF$，凑齐 SAS 全等条件。",
        "at": [
          [
            1,
            "$\\because CE=DF$"
          ]
        ]
      },
      {
        "q": "$AE$、$BF$ 相交于点 $O$",
        "m": "交点 $O$ 让两个全等三角形共用 $\\triangle AOF$（用来证③），并在 $\\triangle AOB$ 里算出 $\\angle AOB=90^\\circ$（用来证②）。",
        "at": [
          [
            2,
            "在 $\\triangle AOB$ 中"
          ],
          [
            3,
            "两边同时减去 $S_{\\triangle AOF}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确的有",
        "m": "逐条检验①～⑤，把所有正确结论的序号都写全。"
      }
    ],
    "idea": "先证 $\\triangle BAF\\cong\\triangle ADE$（SAS），由此顺次推出①②③⑤都正确；再用反证思路连接 $BE$，证明 $BO$ 不是 $AE$ 的垂直平分线，从而排除④。",
    "steps": [
      {
        "title": "证明 $\\triangle BAF\\cong\\triangle ADE$，判断结论①",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore BA=AD=CD$，$\\angle BAF=\\angle ADE=90^\\circ$（正方形的四条边相等，四个角都是直角）",
          "$\\because CE=DF$",
          "$\\therefore CD-CE=AD-DF$，即 $DE=AF$（等式的性质）",
          "在 $\\triangle BAF$（图中蓝色填充）和 $\\triangle ADE$（图中橙色填充）中：",
          "$BA=AD$，$\\angle BAF=\\angle ADE=90^\\circ$，$AF=DE$",
          "$\\therefore\\triangle BAF\\cong\\triangle ADE$（SAS）",
          "$\\therefore BF=AE$，即 $AE=BF$（全等三角形的对应边相等），结论①正确"
        ],
        "why": "$AE$ 和 $BF$ 分别在两个直角三角形 $\\triangle ADE$ 和 $\\triangle BAF$ 里，证明这两个三角形全等是后面所有结论的源头。"
      },
      {
        "title": "利用全等三角形的对应角判断结论②和⑤",
        "work": [
          "$\\because\\triangle BAF\\cong\\triangle ADE$",
          "$\\therefore\\angle ABF=\\angle DAE$，$\\angle AFB=\\angle DEA$（全等三角形的对应角相等）",
          "$\\because\\angle BAE+\\angle DAE=\\angle BAD=90^\\circ$",
          "$\\therefore\\angle BAE+\\angle ABF=90^\\circ$（等量代换）",
          "在 $\\triangle AOB$ 中，$\\angle AOB=180^\\circ-(\\angle BAE+\\angle ABF)=180^\\circ-90^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）",
          "$\\therefore AE\\perp BF$（图中绿色直角标记），结论②正确",
          "$\\because$ 点 $E$ 在边 $CD$ 上，$\\angle DEA+\\angle AEC=180^\\circ$（邻补角互补）",
          "$\\therefore\\angle AFB+\\angle AEC=180^\\circ$（把 $\\angle DEA$ 换成相等的 $\\angle AFB$），结论⑤正确"
        ],
        "why": "一组对应角 $\\angle ABF=\\angle DAE$ 用来推垂直，另一组对应角 $\\angle AFB=\\angle DEA$ 用来推互补。"
      },
      {
        "title": "用面积同减判断结论③",
        "work": [
          "$\\because\\triangle BAF\\cong\\triangle ADE$",
          "$\\therefore S_{\\triangle BAF}=S_{\\triangle ADE}$（全等三角形的面积相等）",
          "两边同时减去 $S_{\\triangle AOF}$，得 $S_{\\triangle BAF}-S_{\\triangle AOF}=S_{\\triangle ADE}-S_{\\triangle AOF}$",
          "$\\therefore S_{\\triangle AOB}=S_{\\text{四边形}DEOF}$，结论③正确"
        ],
        "why": "$\\triangle AOB$ 和四边形 $DEOF$ 正好是两个全等三角形各自扣去重叠部分 $\\triangle AOF$ 后剩下的区域。"
      },
      {
        "title": "连接 $BE$，判断结论④并汇总",
        "work": [
          "连接 $BE$（图中红色虚线）",
          "假设 $AO=OE$，又已证 $BO\\perp AE$，则 $BO$ 是线段 $AE$ 的垂直平分线",
          "那么必有 $BA=BE$（线段垂直平分线上的点到线段两个端点的距离相等）",
          "但点 $E$ 在边 $CD$ 上且不与点 $C$ 重合时，在 $\\mathrm{Rt}\\triangle BCE$ 中，斜边 $BE>BC$（直角三角形的斜边大于直角边）",
          "$\\because BC=BA$，$\\therefore BE>BA$，与 $BA=BE$ 矛盾",
          "$\\therefore$ 此时 $AO\\ne OE$（只有点 $E$ 与点 $C$ 重合时才相等），结论④不成立",
          "综上，正确的结论有①②③⑤"
        ],
        "why": "如果垂线 $BO$ 还平分了线段 $AE$，那么直线 $BO$ 就是线段 $AE$ 的垂直平分线，会迫使 $BA=BE$，连出 $BE$ 立刻看出 $BA=BE$ 与“斜边大于直角边”矛盾。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "正确的结论有①②③⑤"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><polygon points=\"53.36,326.64 53.36,57.84 174.32,57.84\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"53.36,57.84 322.16,57.84 322.16,178.8\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"53.36,57.84 53.36,326.64 322.16,326.64 322.16,57.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.36\" y1=\"57.84\" x2=\"322.16\" y2=\"178.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.36\" y1=\"326.64\" x2=\"174.32\" y2=\"57.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.36\" y1=\"326.64\" x2=\"322.16\" y2=\"178.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"145.74,99.41 142.05,107.62 150.26,111.31\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"53.36\" cy=\"57.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.36\" y=\"52.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"53.36\" cy=\"326.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.36\" y=\"340.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"322.16\" cy=\"326.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"328.16\" y=\"340.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"322.16\" cy=\"57.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"329.16\" y=\"52.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"174.32\" cy=\"57.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"170.32\" y=\"48.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"322.16\" cy=\"178.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"330.16\" y=\"183.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"153.95\" cy=\"103.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"157.95\" y=\"121.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text></svg>",
        "caption": "全等三角形 $\\triangle BAF$ 与 $\\triangle ADE$，及检验④的辅助线 $BE$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "全等三角形之一：$\\triangle BAF$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "全等三角形之二：$\\triangle ADE$（与 $\\triangle BAF$ 全等）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "垂直标记：$\\angle AOB=90^\\circ$（即 $AE\\perp BF$）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $BE$：用于判断④，在 $\\mathrm{Rt}\\triangle BCE$ 中 $BE>BC=AB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "只凭原图看起来 $AO$ 和 $OE$ 差不多长，误以为④正确而多填了④。",
      "写结论⑤时没有把 $\\angle AFB$ 换成 $\\angle DEA$，看不出 $\\angle AFB$ 和 $\\angle AEC$ 互补，漏填⑤。"
    ],
    "summary": "正方形中十字交叉的两条相等线段：先证 SAS 全等，再用对应边、对应角、面积同减推结论；判断中点就用垂直平分线配斜边大于直角边检验。"
  },
  "16": {
    "answer": "（1）$x_1=\\sqrt{6}+1$，$x_2=-\\sqrt{6}+1$；（2）$x_1=\\dfrac{-\\sqrt{6}+6}{4}$，$x_2=\\dfrac{-\\sqrt{6}-6}{4}$；（3）$x_1=-4$，$x_2=1$；（4）$x_1=3$，$x_2=4$",
    "knowledge": [
      {
        "name": "一元二次方程的常用解法",
        "content": "解一元二次方程按简便程度优先选择：① 能提取公因式或分解成 $(x+m)(x+n)=0$ 时用因式分解法；② 二次项系数是 $1$、一次项系数是偶数时用配方法；③ 系数含根号或分数、不易分解时用求根公式 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$（$b^2-4ac\\ge 0$）。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-2x=5$",
        "m": "二次项系数是 $1$，一次项系数 $-2$ 是偶数，用配方法最快。",
        "at": [
          [
            1,
            "$x^2-2x+1=5+1$"
          ]
        ]
      },
      {
        "q": "$-2x^2-\\sqrt{6}x+\\frac{15}{4}=0$",
        "m": "含根号和分数，先两边同乘 $-1$ 把二次项系数化正，再用公式法。",
        "at": [
          [
            2,
            "$2x^2+\\sqrt{6}x-\\dfrac{15}{4}=0$"
          ]
        ]
      },
      {
        "q": "$(x+4)^2=5(x+4)$",
        "m": "两边都有公因式 $(x+4)$，绝不能直接约去 $(x+4)$，要移项后提取公因式。",
        "at": [
          [
            3,
            "$(x+4)^2-5(x+4)=0$"
          ]
        ]
      },
      {
        "q": "$x^2-7x+12=0$",
        "m": "$-3$ 和 $-4$ 相加得 $-7$、相乘得 $12$，直接因式分解。",
        "at": [
          [
            4,
            "$(x-3)(x-4)=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解方程",
        "m": "四道小题分别求出两个根，并写成 $x_1$、$x_2$ 的规范形式。"
      }
    ],
    "idea": "四道方程特点不同：第（1）题用配方法，第（2）题用公式法，第（3）（4）题用因式分解法。",
    "steps": [
      {
        "title": "（1）用配方法解 $x^2-2x=5$",
        "work": [
          "$x^2-2x=5$",
          "$x^2-2x+1=5+1$（两边都加一次项系数 $-2$ 一半的平方 $1$）",
          "$(x-1)^2=6$（左边写成完全平方式）",
          "$x-1=\\sqrt{6}$ 或 $x-1=-\\sqrt{6}$（直接开平方）",
          "$\\therefore x_1=\\sqrt{6}+1$，$x_2=-\\sqrt{6}+1$（两边都加 $1$）"
        ],
        "why": "常数项 $5$ 已经在右边，一次项系数 $-2$ 是偶数，两边加 $1$ 就能立刻配方。"
      },
      {
        "title": "（2）用公式法解 $-2x^2-\\sqrt{6}x+\\dfrac{15}{4}=0$",
        "work": [
          "方程两边都乘 $-1$，得 $2x^2+\\sqrt{6}x-\\dfrac{15}{4}=0$",
          "这里 $a=2$，$b=\\sqrt{6}$，$c=-\\dfrac{15}{4}$",
          "$\\Delta=b^2-4ac=(\\sqrt{6})^2-4\\times 2\\times\\left(-\\dfrac{15}{4}\\right)=6+30=36>0$",
          "$\\therefore x=\\dfrac{-\\sqrt{6}\\pm\\sqrt{36}}{2\\times 2}=\\dfrac{-\\sqrt{6}\\pm 6}{4}$（代入求根公式）",
          "$\\therefore x_1=\\dfrac{-\\sqrt{6}+6}{4}$，$x_2=\\dfrac{-\\sqrt{6}-6}{4}$"
        ],
        "why": "先把二次项系数变成正数 $2$，代入求根公式时分母 $2a=4$ 为正数，不容易出符号错误；且 $4\\times 2\\times\\dfrac{15}{4}=30$ 正好约去分母。"
      },
      {
        "title": "（3）用提公因式法解 $(x+4)^2=5(x+4)$",
        "work": [
          "$(x+4)^2-5(x+4)=0$（把右边的 $5(x+4)$ 移到左边）",
          "$(x+4)(x+4-5)=0$（提取公因式 $x+4$）",
          "$(x+4)(x-1)=0$（括号内合并常数）",
          "$x+4=0$ 或 $x-1=0$",
          "$\\therefore x_1=-4$，$x_2=1$"
        ],
        "why": "移项后提取公因式 $(x+4)$，既避免展开计算，又不会漏掉 $x=-4$ 这个根。"
      },
      {
        "title": "（4）用因式分解法解 $x^2-7x+12=0$",
        "work": [
          "$x^2-7x+12=0$",
          "$(x-3)(x-4)=0$（因为 $(-3)+(-4)=-7$，$(-3)\\times(-4)=12$）",
          "$x-3=0$ 或 $x-4=0$",
          "$\\therefore x_1=3$，$x_2=4$"
        ],
        "why": "常数项 $12$ 容易拆成 $(-3)\\times(-4)$，因式分解一步到位。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$\\therefore x_1=3$，$x_2=4$"
    ],
    "check": "用两根之和验算第（2）题：$x_1+x_2=\\dfrac{-\\sqrt{6}+6-\\sqrt{6}-6}{4}=-\\dfrac{\\sqrt{6}}{2}$，而 $-\\dfrac{b}{a}=-\\dfrac{\\sqrt{6}}{2}$；两根之积 $x_1x_2=\\dfrac{(-\\sqrt{6})^2-6^2}{16}=\\dfrac{6-36}{16}=-\\dfrac{15}{8}$，而 $\\dfrac{c}{a}=\\dfrac{-15/4}{2}=-\\dfrac{15}{8}$，完全正确。",
    "pitfalls": [
      "第（3）题直接把方程两边同时除以 $(x+4)$ 得到 $x+4=5$，解出 $x=1$，漏掉了 $x=-4$ 这个根。",
      "第（2）题计算判别式时漏掉 $c=-\\dfrac{15}{4}$ 的负号，错算成 $6-30=-24$。"
    ],
    "summary": "解一元二次方程先观察结构再选方法：有公因式先移项提公因式，切忌直接两边除以含未知数的因式。"
  },
  "17": {
    "answer": "证明见解析（证 $\\triangle ABE\\cong\\triangle ADF$（AAS）可得 $BE=DF$）",
    "knowledge": [
      {
        "name": "菱形的性质",
        "content": "菱形的四条边都相等，对角相等。在菱形里证明三角形全等时，常直接取两组相等的边和相等的对角。"
      },
      {
        "name": "三角形全等的判定（AAS）",
        "content": "两角分别相等且其中一组等角的对边相等的两个三角形全等（简写成 AAS）。写全等符号时，对应顶点必须写在相同的位置上。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$",
        "m": "菱形的四条边都相等，对角相等，所以 $AB=AD$ 且 $\\angle B=\\angle D$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ]
        ]
      },
      {
        "q": "$\\angle AEB=\\angle AFD$",
        "m": "$\\angle AEB=\\angle AFD$ 是第二组相等的角，与 $\\angle B=\\angle D$ 和 $AB=AD$ 一起凑齐 AAS 全等条件。",
        "at": [
          [
            2,
            "$\\angle AEB=\\angle AFD$（已知）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$BE=DF$",
        "m": "把 $BE$ 和 $DF$ 放到 $\\triangle ABE$ 和 $\\triangle ADF$ 中，证这两个三角形全等。"
      }
    ],
    "idea": "先由菱形的性质得到 $AB=AD$ 和 $\\angle B=\\angle D$，再结合已知角用 AAS 证明 $\\triangle ABE\\cong\\triangle ADF$，从而得到 $BE=DF$。",
    "steps": [
      {
        "title": "由菱形的性质写出相等的边和角",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore AB=AD$，$\\angle B=\\angle D$（菱形的四条边都相等，对角相等）"
        ],
        "why": "要证的 $BE$ 和 $DF$ 分别在 $\\triangle ABE$ 和 $\\triangle ADF$ 里，先把菱形能给这两个三角形提供的相等边和角写出来。"
      },
      {
        "title": "证明 $\\triangle ABE\\cong\\triangle ADF$ 并得出结论",
        "work": [
          "在 $\\triangle ABE$ 和 $\\triangle ADF$ 中：",
          "$\\angle B=\\angle D$（已证）",
          "$\\angle AEB=\\angle AFD$（已知）",
          "$AB=AD$（已证）",
          "$\\therefore\\triangle ABE\\cong\\triangle ADF$（AAS）",
          "$\\therefore BE=DF$（全等三角形的对应边相等）"
        ],
        "why": "相等的边 $AB$、$AD$ 分别是等角 $\\angle AEB$、$\\angle AFD$ 的对边，不是两角的夹边，所以判定依据是 AAS。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore BE=DF$"
    ],
    "pitfalls": [
      "把全等依据 AAS 误写成 ASA：$AB$ 是 $\\angle AEB$ 的对边，两角 $\\angle B$ 与 $\\angle AEB$ 的夹边是 $BE$，不是 $AB$。"
    ],
    "summary": "证两条线段相等先找这两条线段所在的两个三角形，列出菱形给出的等边和等角，对照边角位置选准 AAS 或 ASA。"
  },
  "18": {
    "answer": "（1）$a=\\dfrac{1}{2}$，另一根为 $-\\dfrac{3}{2}$；（2）证明见解析（$\\Delta=(a-2)^2+4>0$）",
    "knowledge": [
      {
        "name": "方程的根的定义与根与系数的关系",
        "content": "使方程左右两边相等的未知数的值是方程的根，把已知根代入方程就能求出待定字母。求出字母后，可用 $x_1+x_2=-\\dfrac{b}{a}$ 或 $x_1x_2=\\dfrac{c}{a}$ 直接求出另一根。"
      },
      {
        "name": "用配方法判断判别式的正负",
        "content": "要证明含有字母的判别式 $\\Delta$ 对任意实数都大于 $0$，通常把 $\\Delta$ 配方成 $(a+m)^2+n$（$n>0$）的形式，再利用“任意实数的平方都是非负数”得出 $\\Delta\\ge n>0$。"
      }
    ],
    "keys": [
      {
        "q": "$x^2+ax+a-2=0$",
        "m": "二次项系数为 $1$，一次项系数为 $a$，常数项为 $a-2$。",
        "at": [
          [
            1,
            "把 $x=1$ 代入方程 $x^2+ax+a-2=0$"
          ],
          [
            3,
            "二次项系数为 $1$，一次项系数为 $a$，常数项为 $a-2$"
          ]
        ]
      },
      {
        "q": "一个根为 $1$",
        "m": "把 $x=1$ 代入原方程，就能列出关于 $a$ 的一元一次方程。",
        "at": [
          [
            1,
            "$1^2+a\\times 1+a-2=0$"
          ]
        ]
      },
      {
        "q": "不论 $a$ 取何实数",
        "m": "提醒我们把判别式 $\\Delta$ 配方成完全平方式加正数的形式，说明 $\\Delta$ 恒大于 $0$。",
        "at": [
          [
            3,
            "$=(a-2)^2+4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $a$ 的值及该方程的另一根",
        "m": "第（1）问有两个要答的量，求出 $a$ 后还要算出另一根。"
      },
      {
        "goal": true,
        "q": "都有两个不相等的实数根",
        "m": "第（2）问的目标是证明判别式 $\\Delta>0$。"
      }
    ],
    "idea": "第（1）问先把 $x=1$ 代入求出 $a$，再用根与系数的关系求另一根；第（2）问写出判别式 $\\Delta$ 并配方，说明 $\\Delta$ 始终大于 $0$。",
    "steps": [
      {
        "title": "（1）代入 $x=1$ 求 $a$",
        "work": [
          "把 $x=1$ 代入方程 $x^2+ax+a-2=0$，得：",
          "$1^2+a\\times 1+a-2=0$",
          "$2a-1=0$（合并同类项）",
          "$2a=1$（移项）",
          "$a=\\dfrac{1}{2}$（两边都除以 $2$）"
        ],
        "why": "方程的根代入方程后左右两边相等，可直接解出唯一的未知数 $a$。"
      },
      {
        "title": "（1）求方程的另一根",
        "work": [
          "设方程的另一根为 $x_2$",
          "由一元二次方程根与系数的关系，得 $1+x_2=-a$（两根之和等于 $-\\dfrac{b}{a}$）",
          "把 $a=\\dfrac{1}{2}$ 代入，得 $1+x_2=-\\dfrac{1}{2}$",
          "$x_2=-\\dfrac{1}{2}-1=-\\dfrac{3}{2}$（移项）",
          "$\\therefore a=\\dfrac{1}{2}$，该方程的另一根为 $-\\dfrac{3}{2}$"
        ],
        "why": "已经知道一个根是 $1$，用两根之和 $-a$ 直接减 $1$，比重新解分数系数方程更快捷。"
      },
      {
        "title": "（2）计算判别式并配方证明",
        "work": [
          "方程 $x^2+ax+a-2=0$ 中，二次项系数为 $1$，一次项系数为 $a$，常数项为 $a-2$",
          "$\\Delta=a^2-4\\times 1\\times(a-2)$（判别式公式 $\\Delta=b^2-4ac$）",
          "$=a^2-4a+8$（去括号）",
          "$=(a^2-4a+4)+4$（把 $8$ 拆成 $4+4$，前三项凑成完全平方式）",
          "$=(a-2)^2+4$",
          "$\\because$ 不论 $a$ 取何实数，都有 $(a-2)^2\\ge 0$（任意实数的平方都是非负数）",
          "$\\therefore\\Delta=(a-2)^2+4\\ge 4>0$",
          "$\\therefore$ 不论 $a$ 取何实数，该方程都有两个不相等的实数根（判别式大于 $0$ 时方程有两个不相等的实数根）"
        ],
        "why": "常数项 $a-2$ 整体要加括号；把 $a^2-4a+8$ 配方成 $(a-2)^2+4$ 后，最小也是 $4$，绝不可能小于或等于 $0$。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore$ 不论 $a$ 取何实数，该方程都有两个不相等的实数根"
    ],
    "check": "检验第（1）问：把 $a=\\dfrac{1}{2}$、$x=-\\dfrac{3}{2}$ 代入原方程左边，得 $\\left(-\\dfrac{3}{2}\\right)^2+\\dfrac{1}{2}\\times\\left(-\\dfrac{3}{2}\\right)+\\dfrac{1}{2}-2=\\dfrac{9}{4}-\\dfrac{3}{4}-\\dfrac{6}{4}=0$，正确。",
    "pitfalls": [
      "第（2）问写判别式时漏掉括号，把 $a^2-4(a-2)$ 错写成 $a^2-4a-2$，导致配方失败。",
      "第（1）问求出 $a=\\dfrac{1}{2}$ 就停笔，忘了答“另一根为 $-\\dfrac{3}{2}$”。"
    ],
    "summary": "证含参方程恒有两个不相等实数根：写出 $\\Delta$ 后配方成“完全平方式 $+$ 正数”，利用非负性证 $\\Delta>0$。"
  },
  "19": {
    "answer": "（1）证明见解析；（2）四边形 $ADCF$ 是菱形（证明见解析）",
    "knowledge": [
      {
        "name": "三角形全等的判定（ASA）",
        "content": "两角和它们的夹边分别相等的两个三角形全等（简写成 ASA）。有平行线和中点组成“8 字形”三角形时，常借内错角相等和对顶角相等证全等。"
      },
      {
        "name": "平行四边形与菱形的判定",
        "content": "一组对边平行且相等的四边形是平行四边形；有一组邻边相等的平行四边形是菱形。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle BAC=90^\\circ$，$AD$ 是斜边上的中线",
        "m": "点 $D$ 是 $BC$ 中点，得 $BD=CD$；同时由斜边中线性质得 $AD=\\dfrac{1}{2}BC=CD$。",
        "at": [
          [
            2,
            "$\\because\\angle BAC=90^\\circ$，$AD$ 是斜边 $BC$ 上的中线"
          ]
        ]
      },
      {
        "q": "$E$ 是 $AD$ 的中点",
        "m": "得 $AE=DE$，是证明 $\\triangle AEF\\cong\\triangle DEB$ 的夹边。",
        "at": [
          [
            1,
            "$\\therefore AE=DE$（中点的定义）"
          ]
        ]
      },
      {
        "q": "$AF\\parallel BC$",
        "m": "第（1）问用来得内错角 $\\angle FAE=\\angle BDE$；第（2）问用来得 $AF\\parallel CD$，配 $AF=CD$ 证平行四边形。",
        "at": [
          [
            1,
            "$\\because AF\\parallel BC$"
          ],
          [
            2,
            "又 $\\because AF\\parallel BC$，点 $D$、$C$ 在 $BC$ 上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$BD=AF$",
        "m": "证明 $\\triangle AEF\\cong\\triangle DEB$ 即可。"
      },
      {
        "goal": true,
        "q": "判断四边形 $ADCF$ 的形状",
        "m": "先证四边形 $ADCF$ 是平行四边形，再结合邻边 $AD=CD$ 判定为菱形。"
      }
    ],
    "idea": "第（1）问用平行线的内错角、中点和对顶角证明 $\\triangle AEF\\cong\\triangle DEB$（ASA）得 $BD=AF$；第（2）问把 $AF=BD$ 换成 $AF=CD$，结合 $AF\\parallel CD$ 证平行四边形，再用直角三角形斜边中线得 $AD=CD$ 证菱形。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle AEF\\cong\\triangle DEB$，得出 $BD=AF$",
        "work": [
          "$\\because AF\\parallel BC$，点 $D$ 在 $BC$ 上",
          "$\\therefore\\angle FAE=\\angle BDE$（两直线平行，内错角相等）",
          "$\\because E$ 是 $AD$ 的中点",
          "$\\therefore AE=DE$（中点的定义）",
          "在 $\\triangle AEF$ 和 $\\triangle DEB$ 中：",
          "$\\angle FAE=\\angle BDE$（已证）",
          "$AE=DE$（已证）",
          "$\\angle AEF=\\angle DEB$（对顶角相等）",
          "$\\therefore\\triangle AEF\\cong\\triangle DEB$（ASA）",
          "$\\therefore AF=DB$，即 $BD=AF$（全等三角形的对应边相等）"
        ],
        "why": "$BD$ 和 $AF$ 夹在平行线和交于点 $E$ 的两条线段之间，正好构成对顶的 $\\triangle AEF$ 和 $\\triangle DEB$。"
      },
      {
        "title": "（2）先证四边形 $ADCF$ 是平行四边形，再证是菱形",
        "work": [
          "四边形 $ADCF$ 是菱形，证明如下：",
          "$\\because\\angle BAC=90^\\circ$，$AD$ 是斜边 $BC$ 上的中线",
          "$\\therefore BD=CD$（中线的定义），且 $AD=\\dfrac{1}{2}BC=CD$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\because$ 由（1）得 $AF=BD$，且 $BD=CD$",
          "$\\therefore AF=CD$（等量代换）",
          "又 $\\because AF\\parallel BC$，点 $D$、$C$ 在 $BC$ 上",
          "$\\therefore AF\\parallel CD$",
          "$\\therefore$ 四边形 $ADCF$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）",
          "$\\because AD=CD$（已证）",
          "$\\therefore$ 平行四边形 $ADCF$ 是菱形（有一组邻边相等的平行四边形是菱形）"
        ],
        "why": "第（1）问已经备好了 $AF=BD$，用 $D$ 是 $BC$ 中点把 $BD$ 换成 $CD$，立刻就凑齐了平行四边形的条件；直角条件专门用来给菱形提供 $AD=CD$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 平行四边形 $ADCF$ 是菱形"
    ],
    "pitfalls": [
      "第（2）问没有先证明四边形 $ADCF$ 是平行四边形，就直接写“因为 $AD=CD$，所以四边形 $ADCF$ 是菱形”，会丢步骤分。",
      "第（2）问开头忘了先明确写出判断结论“四边形 $ADCF$ 是菱形”。"
    ],
    "summary": "平行线加中点先证“8 字形”三角形全等；证菱形按“先证平行四边形，再加一组邻边相等”的两步走。"
  },
  "20": {
    "answer": "（1）$(1-m)$，$(300+1000m)$；（2）当 $m$ 定为 $0.4$ 时，才能使该店每天获取的利润是 $420$ 元并且卖出的菜煎饼更多",
    "knowledge": [
      {
        "name": "销售利润问题的数量关系",
        "content": "每天总利润 $=$ 单个利润 $\\times$ 每天销量。单价每降 $a$ 元多卖 $b$ 件时，降价 $m$ 元相当于降了 $\\dfrac{m}{a}$ 个 $a$ 元，多卖出的件数是 $b\\times\\dfrac{m}{a}$。"
      }
    ],
    "keys": [
      {
        "q": "平均每天可卖出 $300$ 个菜煎饼，卖出 $1$ 个菜煎饼的利润是 $1$ 元",
        "m": "降价前单个利润 $1$ 元、销量 $300$ 个；单价降 $m$ 元，单个利润就减 $m$ 元。",
        "at": [
          [
            1,
            "每个菜煎饼的利润为 $(1-m)$ 元"
          ]
        ]
      },
      {
        "q": "零售单价每降 $0.1$ 元，平均每天可多卖出 $100$ 个",
        "m": "降价 $m$ 元包含 $\\dfrac{m}{0.1}=10m$ 个 $0.1$ 元，每天多卖出 $100\\times 10m=1000m$ 个。",
        "at": [
          [
            1,
            "$300+100\\times\\dfrac{m}{0.1}=300+1000m$"
          ]
        ]
      },
      {
        "q": "$0<m<1$",
        "m": "解出的 $m$ 必须满足 $0<m<1$。",
        "at": [
          [
            2,
            "均满足 $0<m<1$"
          ]
        ]
      },
      {
        "q": "利润是 $420$ 元",
        "m": "用“单个利润 $\\times$ 每天销量 $=420$”列出方程。",
        "at": [
          [
            2,
            "$(1-m)(300+1000m)=420$"
          ]
        ]
      },
      {
        "q": "卖出的菜煎饼更多",
        "m": "两个根都满足范围时，选销量更大的那个 $m$。",
        "at": [
          [
            3,
            "要使卖出的菜煎饼更多"
          ]
        ]
      },
      {
        "goal": true,
        "q": "当 $m$ 定为多少时",
        "m": "先解出两个 $m$，再按销量更多确定最终取值。"
      }
    ],
    "idea": "第（1）问用 $m$ 表示降价后的单个利润和每天销量；第（2）问列方程求出两个根，再比较两种降价下的销量取舍。",
    "steps": [
      {
        "title": "（1）表示降价后的单个利润和每天销量",
        "work": [
          "零售单价下降 $m$ 元后，每个菜煎饼的利润减少 $m$ 元，所以每个菜煎饼的利润为 $(1-m)$ 元",
          "单价每降 $0.1$ 元多卖出 $100$ 个，降价 $m$ 元共多卖出 $100\\times\\dfrac{m}{0.1}=1000m$ 个",
          "$\\therefore$ 该店平均每天可卖出 $300+100\\times\\dfrac{m}{0.1}=300+1000m$ 个菜煎饼"
        ],
        "why": "先算 $m$ 元里面有几个 $0.1$ 元（即 $\\dfrac{m}{0.1}=10m$），再乘 $100$ 就得到增加的销量。"
      },
      {
        "title": "（2）列方程并求解 $m$",
        "work": [
          "根据“每天总利润 $=$ 单个利润 $\\times$ 每天销量”，列方程：",
          "$(1-m)(300+1000m)=420$",
          "$300+1000m-300m-1000m^2=420$（多项式相乘展开）",
          "$-1000m^2+700m-120=0$（移项、合并同类项）",
          "$50m^2-35m+6=0$（两边都除以 $-20$）",
          "$(10m-3)(5m-2)=0$（因式分解：$(10m)(5m)=50m^2$，$-20m-15m=-35m$，$(-3)(-2)=6$）",
          "$10m-3=0$ 或 $5m-2=0$",
          "$m_1=0.3$，$m_2=0.4$，均满足 $0<m<1$"
        ],
        "why": "先把方程两边同除以 $-20$ 化小系数并把二次项系数化正，因式分解就更轻松。"
      },
      {
        "title": "（2）根据销量更多进行取舍并作答",
        "work": [
          "当 $m=0.3$ 时，每天卖出 $300+1000\\times 0.3=600$ 个",
          "当 $m=0.4$ 时，每天卖出 $300+1000\\times 0.4=700$ 个",
          "$\\because 700>600$，要使卖出的菜煎饼更多，应取 $m=0.4$",
          "答：当 $m$ 定为 $0.4$ 时，才能使该店每天获取的利润是 $420$ 元并且卖出的菜煎饼更多"
        ],
        "why": "两个降价幅度都能赚到 $420$ 元，分别算出销量再比较，取舍一眼清楚。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "应取 $m=0.4$"
    ],
    "check": "验算利润：当 $m=0.4$ 时，单个利润 $1-0.4=0.6$ 元，卖出 $700$ 个，总利润 $0.6\\times 700=420$ 元；当 $m=0.3$ 时，单个利润 $0.7$ 元，卖出 $600$ 个，总利润 $0.7\\times 600=420$ 元，且 $700>600$，正确。",
    "pitfalls": [
      "第（1）问把增加的销量错写成 $100m$，忘记除以 $0.1$（每降 $0.1$ 元就多卖 $100$ 个，不是每降 $1$ 元多卖 $100$ 个）。",
      "第（2）问把 $m=0.3$ 和 $m=0.4$ 都保留，漏看了“卖出的菜煎饼更多”。"
    ],
    "summary": "销售降价问题：增加的销量 $=$ 每次增销量 $\\times\\dfrac{\\text{总降价}}{\\text{每次降价}}$，解出两根后务必按销量或实惠要求取舍。"
  },
  "21": {
    "answer": "（1）树状图见图解，共有 $12$ 种等可能结果：$(2,1)$，$(2,-3)$，$(2,-4)$，$(1,2)$，$(1,-3)$，$(1,-4)$，$(-3,2)$，$(-3,1)$，$(-3,-4)$，$(-4,2)$，$(-4,1)$，$(-4,-3)$；（2）$\\dfrac{1}{6}$",
    "knowledge": [
      {
        "name": "用树状图求两步不放回试验的概率",
        "content": "不放回摸取两次时，第二次的分支不能包含第一次已经摸走的卡片。列出全部等可能结果后，用符合条件的结果数除以总结果数就得到概率。"
      },
      {
        "name": "一次函数 $y=mx+n$ 的图象与系数符号",
        "content": "对于一次函数 $y=mx+n$（$m\\ne 0$），当 $m<0$ 时直线从左往右下降（经过第二、四象限）；当 $n<0$ 时直线与 $y$ 轴交在负半轴（经过第三象限）。因此直线经过第二、三、四象限的条件是 $m<0$ 且 $n<0$。"
      }
    ],
    "keys": [
      {
        "q": "数 $2$，$1$，$-3$，$-4$",
        "m": "共有 $4$ 张卡片，其中有 $2$ 个正数、$2$ 个负数。",
        "at": [
          [
            1,
            "第一次摸取 $m$ 有 $2$、$1$、$-3$、$-4$ 共 $4$ 种结果"
          ]
        ]
      },
      {
        "q": "不放回",
        "m": "第一次摸出的卡片不再放回去，第二次只能从其余 $3$ 张里摸，所以总结果数是 $4\\times 3=12$ 种。",
        "at": [
          [
            1,
            "不放回地摸取第二次，每次只剩 $3$ 张卡片"
          ]
        ]
      },
      {
        "q": "经过第二、三、四象限",
        "m": "要求一次函数 $y=mx+n$ 同时满足 $m<0$ 且 $n<0$。",
        "at": [
          [
            2,
            "$m<0$ 且 $n<0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "概率",
        "m": "数出树状图里 $m$ 和 $n$ 都是负数的结果数，再除以 $12$。"
      }
    ],
    "idea": "第（1）问按不放回画出 $4\\times 3=12$ 条分支的树状图；第（2）问把“经过第二、三、四象限”翻译成 $m<0$ 且 $n<0$，在树状图中数出符合条件的结果数求概率。",
    "steps": [
      {
        "title": "（1）画树状图列出所有等可能的结果",
        "work": [
          "第一次摸取 $m$ 有 $2$、$1$、$-3$、$-4$ 共 $4$ 种结果",
          "不放回地摸取第二次，每次只剩 $3$ 张卡片，画树状图见图解",
          "由树状图可知，共有 $4\\times 3=12$ 种等可能的结果，分别是：$(2,1)$，$(2,-3)$，$(2,-4)$，$(1,2)$，$(1,-3)$，$(1,-4)$，$(-3,2)$，$(-3,1)$，$(-3,-4)$，$(-4,2)$，$(-4,1)$，$(-4,-3)$"
        ],
        "why": "题目明确要求画树状图或列表，把所有 $12$ 个有序数对完整写出来才能不丢分。"
      },
      {
        "title": "（2）找出满足条件的结果并计算概率",
        "work": [
          "$\\because$ 一次函数 $y=mx+n$ 的图象经过第二、三、四象限",
          "$\\therefore m<0$ 且 $n<0$（直线从左往右下降且与 $y$ 轴交在负半轴）",
          "在树状图的 $12$ 种等可能结果中，满足 $m<0$ 且 $n<0$ 的结果有 $(-3,-4)$、$(-4,-3)$（图中红色标注），共 $2$ 种",
          "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$（符合条件的结果数除以总结果数）"
        ],
        "why": "先由象限定出 $m$、$n$ 的正负号，再去树状图里逐一筛选，就不会漏看或错选。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 436 336\"><text x=\"38\" y=\"22\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1f2937\">开始</text><text x=\"132\" y=\"22\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1f2937\">第一次 (<tspan font-family=\"Times New Roman, serif\" font-style=\"italic\">m</tspan>)</text><text x=\"248\" y=\"22\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1f2937\">第二次 (<tspan font-family=\"Times New Roman, serif\" font-style=\"italic\">n</tspan>)</text><text x=\"356\" y=\"22\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#1f2937\">结果 (<tspan font-family=\"Times New Roman, serif\" font-style=\"italic\">m</tspan>, <tspan font-family=\"Times New Roman, serif\" font-style=\"italic\">n</tspan>)</text><line x1=\"12\" y1=\"30\" x2=\"424\" y2=\"30\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\"/><line x1=\"52\" y1=\"180\" x2=\"116\" y2=\"75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"132\" y=\"80\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><line x1=\"148\" y1=\"75\" x2=\"232\" y2=\"52\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"57\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">1</text><line x1=\"264\" y1=\"52\" x2=\"310\" y2=\"52\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"57\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(2, 1)</text><line x1=\"148\" y1=\"75\" x2=\"232\" y2=\"75\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"80\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−3</text><line x1=\"264\" y1=\"75\" x2=\"310\" y2=\"75\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"80\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(2, −3)</text><line x1=\"148\" y1=\"75\" x2=\"232\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"103\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−4</text><line x1=\"264\" y1=\"98\" x2=\"310\" y2=\"98\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"103\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(2, −4)</text><line x1=\"52\" y1=\"180\" x2=\"116\" y2=\"144\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"132\" y=\"149\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">1</text><line x1=\"148\" y1=\"144\" x2=\"232\" y2=\"121\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"126\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><line x1=\"264\" y1=\"121\" x2=\"310\" y2=\"121\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"126\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(1, 2)</text><line x1=\"148\" y1=\"144\" x2=\"232\" y2=\"144\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"149\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−3</text><line x1=\"264\" y1=\"144\" x2=\"310\" y2=\"144\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"149\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(1, −3)</text><line x1=\"148\" y1=\"144\" x2=\"232\" y2=\"167\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"172\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−4</text><line x1=\"264\" y1=\"167\" x2=\"310\" y2=\"167\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"172\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(1, −4)</text><line x1=\"52\" y1=\"180\" x2=\"116\" y2=\"213\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"132\" y=\"218\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">−3</text><line x1=\"148\" y1=\"213\" x2=\"232\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"195\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><line x1=\"264\" y1=\"190\" x2=\"310\" y2=\"190\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"195\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(−3, 2)</text><line x1=\"148\" y1=\"213\" x2=\"232\" y2=\"213\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"218\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">1</text><line x1=\"264\" y1=\"213\" x2=\"310\" y2=\"213\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"218\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(−3, 1)</text><rect x=\"312\" y=\"226\" width=\"88\" height=\"20\" rx=\"4\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"148\" y1=\"213\" x2=\"232\" y2=\"236\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"248\" y=\"241\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">−4</text><line x1=\"264\" y1=\"236\" x2=\"310\" y2=\"236\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"356\" y=\"241\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(−3, −4)</text><line x1=\"52\" y1=\"180\" x2=\"116\" y2=\"282\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"132\" y=\"287\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">−4</text><line x1=\"148\" y1=\"282\" x2=\"232\" y2=\"259\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"264\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><line x1=\"264\" y1=\"259\" x2=\"310\" y2=\"259\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"264\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(−4, 2)</text><line x1=\"148\" y1=\"282\" x2=\"232\" y2=\"282\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"248\" y=\"287\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">1</text><line x1=\"264\" y1=\"282\" x2=\"310\" y2=\"282\" stroke=\"#1f2937\" stroke-opacity=\"0.35\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><text x=\"356\" y=\"287\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(−4, 1)</text><rect x=\"312\" y=\"295\" width=\"88\" height=\"20\" rx=\"4\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"148\" y1=\"282\" x2=\"232\" y2=\"305\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"248\" y=\"310\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">−3</text><line x1=\"264\" y1=\"305\" x2=\"310\" y2=\"305\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"356\" y=\"310\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(−4, −3)</text><circle cx=\"38\" cy=\"180\" r=\"3.5\" fill=\"#1f2937\"/></svg>",
        "caption": "不放回摸取两张卡片的树状图（共 $12$ 种等可能结果）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "满足 $m<0$ 且 $n<0$ 的 $2$ 种结果：$(-3,-4)$ 和 $(-4,-3)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "漏看“不放回”，画出 $4\\times 4=16$ 种结果，把 $(-3,-3)$ 和 $(-4,-4)$ 也算进去，错得概率 $\\dfrac{4}{16}=\\dfrac{1}{4}$。",
      "把“经过第二、三、四象限”记成 $m<0$、$n>0$（$m<0$、$n>0$ 经过的是第一、二、四象限），会把符合条件的结果数错数成 $4$ 种。"
    ],
    "summary": "概率结合一次函数问题：先看清放回还是不放回画出全部结果，再把图象经过的象限转化为 $m$、$n$ 的正负号来数数。"
  },
  "22": {
    "answer": "（1）$(72-3x)$；（2）自行车车棚的长为 $57\\,\\text{m}$，宽为 $5\\,\\text{m}$；（3）不能，理由见解析（方程 $y^2-24y+150=0$ 判别式 $\\Delta=-24<0$ 无实数根）",
    "knowledge": [
      {
        "name": "围栏面积问题列一元二次方程",
        "content": "靠墙围矩形且含隔栏、出口时，先数清垂直于墙的竖边有几道、出口各扣去多少米，写出平行于墙的边长表达式，再用“长 $\\times$ 宽 $=$ 面积”列方程，解完后务必检验边长是否超过墙长以及是否满足长大于宽。"
      },
      {
        "name": "用判别式判断能否达到给定面积",
        "content": "判断能不能围出指定面积时，按相同结构列出方程，若判别式 $\\Delta=b^2-4ac<0$，则方程无实数根，说明不能围成。"
      }
    ],
    "keys": [
      {
        "q": "可利用墙长为 $60\\,\\text{m}$",
        "m": "车棚的长度 $BC$ 不能超过 $60\\,\\text{m}$，解出答案后必须检验。",
        "at": [
          [
            2,
            "$BC=72-3\\times 5=57\\le 60$"
          ]
        ]
      },
      {
        "q": "总长 $70\\,\\text{m}$ 的不锈钢栅栏",
        "m": "所有实际用到的栅栏段加起来等于 $70\\,\\text{m}$。",
        "at": [
          [
            1,
            "$2(x-1)+x+BC=70$"
          ]
        ]
      },
      {
        "q": "左右两侧各开一个 $1\\,\\text{m}$ 的出口",
        "m": "左右两边各用栅栏 $(x-1)\\,\\text{m}$，中间隔栏没有出口用 $x\\,\\text{m}$，共减 $2\\,\\text{m}$。",
        "at": [
          [
            1,
            "左右两侧各少用 $1\\,\\text{m}$ 栅栏，中间隔栏长 $x\\,\\text{m}$"
          ]
        ]
      },
      {
        "q": "面积为 $285\\,\\text{m}^2$",
        "m": "用宽度 $x$ 乘长度 $(72-3x)$ 等于 $285$ 列方程。",
        "at": [
          [
            2,
            "$x(72-3x)=285$"
          ]
        ]
      },
      {
        "q": "面积为 $450\\,\\text{m}^2$",
        "m": "设扩建后的宽为 $y\\,\\text{m}$，列方程并用判别式判断有没有实数解。",
        "at": [
          [
            3,
            "$y(72-3y)=450$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "试求出自行车车棚的长和宽",
        "m": "算出 $x$ 后，别忘了同时答出长 $BC$ 和宽 $AB$。"
      }
    ],
    "idea": "第（1）问用栅栏总长 $70\\,\\text{m}$ 扣去三道竖边（含两个 $1\\,\\text{m}$ 出口）得 $BC$；第（2）问列方程解出两根后，按“长大于宽且不超过墙长”取舍；第（3）问列方程算判别式 $\\Delta<0$ 说明不能。",
    "steps": [
      {
        "title": "（1）用含 $x$ 的式子表示长度 $BC$",
        "work": [
          "车棚宽度 $AB=x\\,\\text{m}$，左右两侧各少用 $1\\,\\text{m}$ 栅栏，中间隔栏长 $x\\,\\text{m}$",
          "由栅栏总长为 $70\\,\\text{m}$，得 $2(x-1)+x+BC=70$",
          "$3x-2+BC=70$（去括号、合并同类项）",
          "$\\therefore BC=70-3x+2=72-3x$（移项），即车棚长度 $BC$ 为 $(72-3x)\\,\\text{m}$"
        ],
        "why": "开口处不需要栅栏，所以左右两侧用料都是 $(x-1)\\,\\text{m}$，而中间隔栏没有开口，用料是 $x\\,\\text{m}$。"
      },
      {
        "title": "（2）列方程求车棚的长和宽",
        "work": [
          "根据“宽 $\\times$ 长 $=$ 面积”，列方程：",
          "$x(72-3x)=285$",
          "$72x-3x^2=285$（去括号）",
          "$3x^2-72x+285=0$（移项）",
          "$x^2-24x+95=0$（两边都除以 $3$）",
          "$(x-5)(x-19)=0$（因式分解：$(-5)+(-19)=-24$，$(-5)\\times(-19)=95$）",
          "$x_1=5$，$x_2=19$",
          "当 $x=19$ 时，$BC=72-3\\times 19=15\\,\\text{m}$，此时车棚长度 $BC=15\\,\\text{m}$ 比宽度 $AB=19\\,\\text{m}$ 还短，违背了长大于宽，故 $x=19$ 舍去",
          "当 $x=5$ 时，$BC=72-3\\times 5=57\\le 60$（不超过墙长 $60\\,\\text{m}$，且 $57>5$）",
          "答：自行车车棚的长为 $57\\,\\text{m}$，宽为 $5\\,\\text{m}$"
        ],
        "why": "解出两个正根后，既要检验长度 $BC$ 是否超过墙长 $60\\,\\text{m}$，也要检验长度 $BC$ 是否大于宽度 $AB$。"
      },
      {
        "title": "（3）判断能否围成 $450\\,\\text{m}^2$ 的车棚",
        "work": [
          "不能，理由如下：",
          "沿用“山”字形结构，设扩建后车棚的宽度 $AB$ 为 $y\\,\\text{m}$，则长度 $BC$ 为 $(72-3y)\\,\\text{m}$",
          "若面积为 $450\\,\\text{m}^2$，则 $y(72-3y)=450$",
          "$3y^2-72y+450=0$（展开、移项）",
          "$y^2-24y+150=0$（两边都除以 $3$）",
          "$\\Delta=(-24)^2-4\\times 1\\times 150=576-600=-24<0$（判别式小于 $0$）",
          "$\\therefore$ 该方程没有实数根，故不能围成面积为 $450\\,\\text{m}^2$ 的自行车车棚"
        ],
        "why": "方程无实数根意味着找不到任何实数宽 $y$ 使面积达到 $450\\,\\text{m}^2$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "故不能围成面积为 $450\\,\\text{m}^2$ 的自行车车棚"
    ],
    "check": "用配方法检验第（3）问的面积上限：$y(72-3y)=-3(y^2-24y)=-3(y^2-24y+144)+432=-3(y-12)^2+432\\le 432<450$，面积最大只有 $432\\,\\text{m}^2$，确实达不到 $450\\,\\text{m}^2$。",
    "pitfalls": [
      "第（1）问把“左右两侧各开一个 $1\\,\\text{m}$ 出口”算成在 $70$ 里减 $2$，错得 $68-3x$。实际上开口省下 $2\\,\\text{m}$ 栅栏，可以让 $BC$ 多出 $2\\,\\text{m}$，所以是 $72-3x$。",
      "第（2）问把 $x=19$ 也保留，忽略了 $x=19$ 时长度 $BC=15<19$，比宽还短。"
    ],
    "summary": "带开口的围栏问题：列总用料等式 $2(x-1)+x+BC=70$ 最不容易加减反号；解完方程要同时检验墙长和“长大于宽”。"
  },
  "23": {
    "answer": "（1）$PB=(5-t)\\,\\text{cm}$，$BQ=2t\\,\\text{cm}$（$0\\le t\\le 3$）；（2）$t=0$ 或 $2$ 秒；（3）存在，$t=1$ 秒",
    "knowledge": [
      {
        "name": "动点问题中的时间范围",
        "content": "双动点同时运动、其中一个先到达终点就都停止时，运动时间 $t$ 的上限由先到达终点的那个动点决定，解出的 $t$ 必须落在 $0\\le t\\le t_{\\text{停}}$ 内。"
      },
      {
        "name": "割补法求多边形面积",
        "content": "求矩形切去一角后剩下的五边形面积时，用“矩形面积减去切去的直角三角形面积”比把五边形拆开算更简便。"
      }
    ],
    "keys": [
      {
        "q": "$AB=5\\,\\text{cm}$，$BC=6\\,\\text{cm}$",
        "m": "$PB=AB-AP=5-t$，且矩形 $ABCD$ 的面积是 $5\\times 6=30\\,\\text{cm}^2$。",
        "at": [
          [
            1,
            "$\\therefore PB=AB-AP=(5-t)\\,\\text{cm}$"
          ],
          [
            3,
            "$S_{\\text{矩形}ABCD}=5\\times 6=30\\,\\text{cm}^2$"
          ]
        ]
      },
      {
        "q": "以 $1\\,\\text{cm/s}$ 的速度运动",
        "m": "运动 $t$ 秒后，点 $P$ 走过的路程 $AP=t\\,\\text{cm}$。",
        "at": [
          [
            1,
            "$AP=1\\times t=t\\,\\text{cm}$"
          ]
        ]
      },
      {
        "q": "以 $2\\,\\text{cm/s}$ 的速度运动",
        "m": "运动 $t$ 秒后，点 $Q$ 走过的路程 $BQ=2t\\,\\text{cm}$。",
        "at": [
          [
            1,
            "$BQ=2\\times t=2t\\,\\text{cm}$"
          ]
        ]
      },
      {
        "q": "当点 $Q$ 运动到点 $C$ 时，两点停止运动",
        "m": "点 $Q$ 走完 $BC=6\\,\\text{cm}$ 用时 $6\\div 2=3$ 秒，所以 $0\\le t\\le 3$，超出 $3$ 的解要舍去。",
        "at": [
          [
            1,
            "$\\therefore 0\\le t\\le 3$"
          ],
          [
            3,
            "$t_2=4$ 超出 $0\\le t\\le 3$，舍去"
          ]
        ]
      },
      {
        "q": "五边形 $APQCD$ 的面积等于 $26\\,\\text{cm}^2$",
        "m": "等价于切去的直角三角形 $PBQ$ 的面积等于 $30-26=4\\,\\text{cm}^2$。",
        "at": [
          [
            3,
            "$S_{\\triangle PBQ}=30-26=4\\,\\text{cm}^2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$PQ$ 的长度等于 $5\\,\\text{cm}$",
        "m": "在 $\\mathrm{Rt}\\triangle PBQ$ 中用勾股定理列方程求 $t$。"
      }
    ],
    "idea": "第（1）问用路程 $=$ 速度 $\\times$ 时间写出 $PB$、$BQ$ 及 $t$ 的范围；第（2）问在 $\\mathrm{Rt}\\triangle PBQ$ 中用勾股定理列方程；第（3）问用矩形面积减 $\\triangle PBQ$ 面积列方程并检验 $0\\le t\\le 3$。",
    "steps": [
      {
        "title": "（1）表示 $PB$、$BQ$ 并确定 $t$ 的取值范围",
        "work": [
          "运动 $t$ 秒时，$AP=1\\times t=t\\,\\text{cm}$，$BQ=2\\times t=2t\\,\\text{cm}$",
          "$\\therefore PB=AB-AP=(5-t)\\,\\text{cm}$",
          "点 $Q$ 从点 $B$ 运动到点 $C$ 需要的时间为 $6\\div 2=3$（秒），点 $P$ 运动到点 $B$ 需要 $5\\div 1=5$（秒）",
          "$\\because$ 当点 $Q$ 运动到点 $C$ 时两点停止运动",
          "$\\therefore 0\\le t\\le 3$"
        ],
        "why": "先定出 $t$ 的上限 $3$ 秒，后面两问解完方程才有明确的取舍依据。"
      },
      {
        "title": "（2）用勾股定理求 $PQ=5\\,\\text{cm}$ 时的 $t$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle B=90^\\circ$（矩形的四个角都是直角）",
          "在 $\\mathrm{Rt}\\triangle PBQ$ 中，$PB^2+BQ^2=PQ^2$（勾股定理）",
          "代入 $PB=5-t$，$BQ=2t$，$PQ=5$，得 $(5-t)^2+(2t)^2=5^2$",
          "$25-10t+t^2+4t^2=25$（展开）",
          "$5t^2-10t=0$（移项、合并同类项）",
          "$5t(t-2)=0$（提取公因式 $5t$）",
          "$t_1=0$，$t_2=2$",
          "因为 $0$ 和 $2$ 都满足 $0\\le t\\le 3$，所以当 $t=0$ 或 $t=2$ 秒时，$PQ$ 的长度等于 $5\\,\\text{cm}$"
        ],
        "why": "不要以为 $t=0$ 没开始动就舍去：$t=0$ 时点 $P$ 在点 $A$、点 $Q$ 在点 $B$，$PQ$ 就是 $AB=5\\,\\text{cm}$。"
      },
      {
        "title": "（3）用面积差判断是否存在满足条件的 $t$",
        "work": [
          "存在，理由如下：",
          "$S_{\\text{矩形}ABCD}=5\\times 6=30\\,\\text{cm}^2$",
          "五边形 $APQCD$ 的面积等于 $26\\,\\text{cm}^2$，即 $S_{\\triangle PBQ}=30-26=4\\,\\text{cm}^2$",
          "$\\because\\angle B=90^\\circ$，$\\therefore S_{\\triangle PBQ}=\\dfrac{1}{2}\\cdot PB\\cdot BQ=\\dfrac{1}{2}(5-t)\\cdot 2t=4$",
          "$t(5-t)=4$（化简 $\\dfrac{1}{2}\\times 2=1$）",
          "$5t-t^2=4$（去括号）",
          "$t^2-5t+4=0$（移项）",
          "$(t-1)(t-4)=0$（因式分解）",
          "$t_1=1$，$t_2=4$",
          "$t_2=4$ 超出 $0\\le t\\le 3$，舍去；$t_1=1$ 满足 $0<t<3$",
          "$\\therefore$ 存在，此时 $t=1$ 秒"
        ],
        "why": "矩形面积减去 $\\triangle PBQ$ 的面积就是五边形 $APQCD$ 的面积，算直角三角形的面积最简单。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore$ 存在，此时 $t=1$ 秒"
    ],
    "check": "检验第（2）问：$t=2$ 时 $PB=3\\,\\text{cm}$，$BQ=4\\,\\text{cm}$，$PQ=\\sqrt{3^2+4^2}=5\\,\\text{cm}$；检验第（3）问：$t=1$ 时 $PB=4\\,\\text{cm}$，$BQ=2\\,\\text{cm}$，$S_{\\triangle PBQ}=\\dfrac{1}{2}\\times 4\\times 2=4\\,\\text{cm}^2$，五边形面积 $30-4=26\\,\\text{cm}^2$，均正确。",
    "pitfalls": [
      "第（2）问解 $5t^2-10t=0$ 时两边直接除以 $t$，漏掉 $t=0$ 这个解。",
      "第（3）问没有检验 $0\\le t\\le 3$，把 $t=4$ 也保留了下来（$t=4$ 时点 $Q$ 已经走过点 $C$）。"
    ],
    "summary": "矩形双动点问题：先求停止时间 $t$ 的范围，直角三角形里用勾股定理和面积公式列方程，解完必用时间范围取舍。"
  },
  "24": {
    "answer": "（1）证明见解析；（2）① 证明见解析；② 正方形 $DEFG$ 的边长为 $3\\sqrt{5}$",
    "knowledge": [
      {
        "name": "正方形的对称性与判定",
        "content": "正方形的对角线平分一组对角（分成两个 $45^\\circ$ 角），对角线上任意一点到相邻两个顶点的距离相等。有一组邻边相等的矩形是正方形。"
      },
      {
        "name": "手拉手全等模型",
        "content": "共顶点 $D$ 的两个正方形 $ABCD$ 与 $DEFG$ 中，$AD=CD$、$DE=DG$，且 $\\angle ADC=\\angle EDG=90^\\circ$，同减去公共角 $\\angle EDC$ 得 $\\angle ADE=\\angle CDG$，由 SAS 立得 $\\triangle ADE\\cong\\triangle CDG$，可把线段 $CG$ 转移到对角线 $AC$ 上的 $AE$。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD$ 为正方形，$E$ 为对角线 $AC$ 上一点",
        "m": "得 $CB=CD$、$\\angle BCE=\\angle DCE=45^\\circ$，既能证（1）中的 $BE=DE$，又能给出 $\\angle ACD=45^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形，$AC$ 是对角线"
          ],
          [
            3,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ]
        ]
      },
      {
        "q": "$EF\\perp DE$",
        "m": "得 $\\angle DEF=90^\\circ$，与 $\\angle BCD=90^\\circ$ 配合，可在四边形 $EFCD$ 中推出 $\\angle EFB=\\angle EDC$。",
        "at": [
          [
            2,
            "$\\because EF\\perp DE$"
          ]
        ]
      },
      {
        "q": "以 $DE$，$EF$ 为邻边作矩形 $DEFG$",
        "m": "（2）①只需证邻边 $DE=EF$ 即可得正方形；（2）②由正方形得 $DE=DG$、$\\angle EDG=90^\\circ$。",
        "at": [
          [
            2,
            "$\\therefore$ 矩形 $DEFG$ 是正方形"
          ],
          [
            3,
            "$\\because$ 四边形 $DEFG$ 是正方形"
          ]
        ]
      },
      {
        "q": "边长为 $9$，$CG=3\\sqrt{2}$",
        "m": "算出对角线 $AC=9\\sqrt{2}$；由全等把 $CG$ 转化为 $AE=3\\sqrt{2}$，从而求出 $CE=6\\sqrt{2}$。",
        "at": [
          [
            4,
            "$AC=\\sqrt{9^2+9^2}=9\\sqrt{2}$"
          ],
          [
            4,
            "$AE=CG=3\\sqrt{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求正方形 $DEFG$ 的边长",
        "m": "连接 $EG$，在 $\\mathrm{Rt}\\triangle ECG$ 中先求 $EG^2$，再由 $2DE^2=EG^2$ 求出 $DE$。"
      }
    ],
    "idea": "第（1）问证 $\\triangle CBE\\cong\\triangle CDE$ 得 $BE=DE$ 和 $\\angle EBC=\\angle EDC$；第（2）①在四边形 $EFCD$ 中推 $\\angle EFB=\\angle EDC=\\angle EBF$ 得 $BE=EF$，从而 $DE=EF$；第（2）②证手拉手全等 $\\triangle ADE\\cong\\triangle CDG$，转化出 $\\mathrm{Rt}\\triangle ECG$ 求出 $EG$ 再求边长 $DE$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle CBE\\cong\\triangle CDE$，得 $BE=DE$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形，$AC$ 是对角线",
          "$\\therefore CB=CD$，$\\angle BCE=\\angle DCE=45^\\circ$（正方形的四条边相等，对角线平分一组对角）",
          "在 $\\triangle CBE$ 和 $\\triangle CDE$ 中：",
          "$CB=CD$（已证）",
          "$\\angle BCE=\\angle DCE$（已证）",
          "$CE=CE$（公共边）",
          "$\\therefore\\triangle CBE\\cong\\triangle CDE$（SAS）",
          "$\\therefore BE=DE$，$\\angle CBE=\\angle CDE$（全等三角形的对应边相等、对应角相等）"
        ],
        "why": "选 $\\triangle CBE$ 和 $\\triangle CDE$（而不是 $\\triangle ABE$ 和 $\\triangle ADE$），顺手就能得到 $\\angle CBE=\\angle CDE$，正好给第（2）①问直接用。"
      },
      {
        "title": "（2）① 证明 $BE=EF$，从而证矩形 $DEFG$ 是正方形",
        "work": [
          "$\\because EF\\perp DE$，$\\therefore\\angle DEF=90^\\circ$（垂直的定义）",
          "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore\\angle BCD=90^\\circ$",
          "在四边形 $EFCD$ 中，$\\angle EDC+\\angle EFC=360^\\circ-\\angle DEF-\\angle BCD=360^\\circ-90^\\circ-90^\\circ=180^\\circ$（四边形内角和为 $360^\\circ$）",
          "$\\because$ 点 $F$ 在边 $BC$ 上，$\\therefore\\angle EFB+\\angle EFC=180^\\circ$（邻补角互补）",
          "$\\therefore\\angle EFB=\\angle EDC$（同角的补角相等）",
          "$\\because$ 由（1）得 $\\angle CBE=\\angle CDE$，即 $\\angle EBF=\\angle EDC$",
          "$\\therefore\\angle EBF=\\angle EFB$（等量代换）",
          "$\\therefore BE=EF$（等角对等边）",
          "$\\because$ 由（1）得 $BE=DE$，$\\therefore DE=EF$（等量代换）",
          "$\\therefore$ 矩形 $DEFG$ 是正方形（有一组邻边相等的矩形是正方形；若点 $F$ 恰好与点 $C$ 重合，则 $\\triangle DEC$ 中 $\\angle DEC=90^\\circ$、$\\angle ECD=45^\\circ$，也有 $DE=EC=EF$）"
        ],
        "why": "借助第（1）问的 $BE=DE$，把目标“证 $DE=EF$”转化为在 $\\triangle EBF$ 里“证 $BE=EF$”，不用添任何辅助线。"
      },
      {
        "title": "（2）② 证手拉手全等 $\\triangle ADE\\cong\\triangle CDG$",
        "work": [
          "连接 $CG$（图中蓝色虚线）",
          "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore AD=CD$，$\\angle ADC=90^\\circ$，$\\angle DAE=\\angle ACD=45^\\circ$",
          "$\\because$ 四边形 $DEFG$ 是正方形（由①已证），$\\therefore DE=DG$，$\\angle EDG=90^\\circ$",
          "$\\therefore\\angle ADE+\\angle EDC=90^\\circ$，$\\angle CDG+\\angle EDC=90^\\circ$",
          "$\\therefore\\angle ADE=\\angle CDG$（同角的余角相等）",
          "在 $\\triangle ADE$（图中橙色填充）和 $\\triangle CDG$（图中紫色填充）中：",
          "$AD=CD$，$\\angle ADE=\\angle CDG$，$DE=DG$",
          "$\\therefore\\triangle ADE\\cong\\triangle CDG$（SAS）",
          "$\\therefore AE=CG$，$\\angle DCG=\\angle DAE=45^\\circ$（全等三角形的对应边相等、对应角相等）"
        ],
        "why": "共顶点 $D$ 的两个正方形自带 $AD=CD$、$DE=DG$ 和两个 $90^\\circ$ 角，构成典型的手拉手全等，能把孤立的 $CG$ 搬到 $AC$ 上。"
      },
      {
        "title": "（2）② 连接 $EG$，在 $\\mathrm{Rt}\\triangle ECG$ 中求正方形 $DEFG$ 的边长",
        "work": [
          "连接 $EG$（图中红色虚线）",
          "在 $\\mathrm{Rt}\\triangle ADC$ 中，$AC=\\sqrt{9^2+9^2}=9\\sqrt{2}$（勾股定理）",
          "由第 3 步得 $AE=CG=3\\sqrt{2}$，且 $\\angle DCG=45^\\circ$",
          "$\\therefore CE=AC-AE=9\\sqrt{2}-3\\sqrt{2}=6\\sqrt{2}$",
          "$\\because$ 点 $E$ 在对角线 $AC$ 上，$\\therefore\\angle ECD=\\angle ACD=45^\\circ$，$\\angle ECG=\\angle ECD+\\angle DCG=45^\\circ+45^\\circ=90^\\circ$（图中绿色直角标记）",
          "在 $\\mathrm{Rt}\\triangle ECG$ 中，$EG^2=CE^2+CG^2=(6\\sqrt{2})^2+(3\\sqrt{2})^2=72+18=90$（勾股定理）",
          "$\\because$ 四边形 $DEFG$ 是正方形，$\\therefore DE=DG$，$\\angle EDG=90^\\circ$",
          "在 $\\mathrm{Rt}\\triangle EDG$ 中，$DE^2+DG^2=EG^2$（勾股定理），即 $2DE^2=90$",
          "$DE^2=45$（两边都除以 $2$）",
          "$\\therefore DE=\\sqrt{45}=3\\sqrt{5}$（边长为正数），即正方形 $DEFG$ 的边长为 $3\\sqrt{5}$"
        ],
        "why": "$\\angle ACD=45^\\circ$ 加上全等得出的 $\\angle DCG=45^\\circ$ 正好拼成 $90^\\circ$，连出 $EG$ 就能直接用两次勾股定理求出边长 $DE$。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "即正方形 $DEFG$ 的边长为 $3\\sqrt{5}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 341.38\"><polygon points=\"48.83,54.07 284.69,54.07 127.45,132.69\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"284.69,289.93 284.69,54.07 363.31,211.31\" fill=\"#7c3aed\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"48.83,54.07 48.83,289.93 284.69,289.93 284.69,54.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.83\" y1=\"54.07\" x2=\"284.69\" y2=\"289.93\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.69\" y1=\"54.07\" x2=\"127.45\" y2=\"132.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.83\" y1=\"289.93\" x2=\"127.45\" y2=\"132.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"127.45\" y1=\"132.69\" x2=\"206.07\" y2=\"289.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.69\" y1=\"54.07\" x2=\"363.31\" y2=\"211.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"206.07\" y1=\"289.93\" x2=\"363.31\" y2=\"211.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.69\" y1=\"289.93\" x2=\"363.31\" y2=\"211.31\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"127.45\" y1=\"132.69\" x2=\"363.31\" y2=\"211.31\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"277.62,282.86 284.69,275.79 291.76,282.86\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"48.83\" cy=\"54.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.83\" y=\"50.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"48.83\" cy=\"289.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.83\" y=\"303.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"284.69\" cy=\"289.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.69\" y=\"307.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"284.69\" cy=\"54.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"289.69\" y=\"48.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"127.45\" cy=\"132.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.45\" y=\"133.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"206.07\" cy=\"289.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"202.07\" y=\"307.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"363.31\" cy=\"211.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.31\" y=\"216.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text></svg>",
        "caption": "第（2）②问：连接 $CG$、$EG$，构造手拉手全等与 $\\mathrm{Rt}\\triangle ECG$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ADE$（与 $\\triangle CDG$ 全等）"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "$\\triangle CDG$（由 $\\triangle ADE\\cong\\triangle CDG$ 得 $AE=CG$）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "连接 $CG$，已知 $CG=3\\sqrt{2}$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线：连接 $EG$，在 $\\mathrm{Rt}\\triangle ECG$ 中用勾股定理"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "直角标记：$\\angle ECG=\\angle ECD+\\angle DCG=90^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）②问求出 $EG=3\\sqrt{10}$ 后直接当成正方形 $DEFG$ 的边长，忘了 $EG$ 是对角线，边长还要除以 $\\sqrt{2}$。",
      "写手拉手全等时把对应顶点写乱（例如把 $\\triangle ADE\\cong\\triangle CDG$ 错写成 $\\triangle ADE\\cong\\triangle CGD$），会推错对应角。"
    ],
    "summary": "共顶点的两个正方形必藏手拉手全等：由 SAS 把外侧线段转到对角线上，再利用两个 $45^\\circ$ 角拼出直角，连对角线用勾股定理求解。"
  },
  "25": {
    "answer": "（1）$\\triangle AFE$，$EF=DF+BE$；（2）$EF=DF-BE$（证明见解析）；（3）$DE=3\\sqrt{5}$",
    "knowledge": [
      {
        "name": "旋转的性质",
        "content": "旋转前后的两个图形全等，对应线段相等，对应角相等，且对应点与旋转中心连线的夹角等于旋转角。当图形中出现共端点的两条等长线段且夹角为 $90^\\circ$，中间又含 $45^\\circ$ 角时，常把一侧三角形旋转 $90^\\circ$ 拼接（半角模型）。"
      },
      {
        "name": "等腰直角三角形的性质与勾股定理",
        "content": "等腰直角三角形的两个底角都是 $45^\\circ$；把其中一个底角旋转到另一个底角旁，两个 $45^\\circ$ 角正好拼成 $90^\\circ$，从而可以用勾股定理求线段长。"
      }
    ],
    "keys": [
      {
        "q": "把 $\\triangle ABE$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 至 $\\triangle ADG$",
        "m": "旋转把 $BE$ 搬到 $DG$，并把 $\\angle BAE$ 搬到 $\\angle DAG$，与 $\\angle DAF$ 拼成 $45^\\circ$ 角。",
        "at": [
          [
            1,
            "由旋转的性质得 $AE=AG$，$BE=DG$，$\\angle BAE=\\angle DAG$"
          ]
        ]
      },
      {
        "q": "边 $CB$、$DC$ 的延长线上",
        "m": "第（2）问的点 $E$、$F$ 移到延长线上，同样逆时针旋转 $90^\\circ$ 后，点 $G$ 会落在线段 $CD$ 上，数量关系由相加变为相减。",
        "at": [
          [
            2,
            "点 $E$ 在边 $CB$ 的延长线上"
          ]
        ]
      },
      {
        "q": "$\\angle BAC=90^\\circ$，$AB=AC$",
        "m": "$\\triangle ABC$ 是等腰直角三角形，两底角都是 $45^\\circ$，且可以把 $\\triangle ABD$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 至 $\\triangle ACG$。",
        "at": [
          [
            4,
            "$\\because\\angle BAC=90^\\circ$，$AB=AC$"
          ]
        ]
      },
      {
        "q": "$\\angle BAD+\\angle EAC=45^\\circ$",
        "m": "由此既得 $\\angle DAE=45^\\circ$，又得旋转后拼出的 $\\angle EAG=45^\\circ$。",
        "at": [
          [
            5,
            "$\\because\\angle BAD+\\angle EAC=45^\\circ$"
          ]
        ]
      },
      {
        "q": "$BD=3$，$EC=6$",
        "m": "旋转后 $CG=BD=3$，在 $\\mathrm{Rt}\\triangle ECG$ 里由勾股定理直接求出 $EG$。",
        "at": [
          [
            5,
            "代入 $EC=6$，$CG=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $DE$ 的长",
        "m": "把 $DE$ 转化为 $\\mathrm{Rt}\\triangle ECG$ 的斜边 $EG$ 来计算。"
      }
    ],
    "idea": "三问全部用同一个半角旋转方法：绕直角顶点 $A$ 逆时针旋转 $90^\\circ$，把等长的两条边重合，先拼出 $45^\\circ$ 角证 SAS 全等，再转化为同一条直线上的加减或直角三角形的勾股定理。",
    "steps": [
      {
        "title": "（1）补全思路梳理的两个空",
        "work": [
          "由旋转的性质得 $AE=AG$，$BE=DG$，$\\angle BAE=\\angle DAG$",
          "$\\because\\angle BAD=90^\\circ$，$\\angle EAF=45^\\circ$",
          "$\\therefore\\angle BAE+\\angle DAF=90^\\circ-45^\\circ=45^\\circ$",
          "$\\therefore\\angle FAG=\\angle DAF+\\angle DAG=\\angle DAF+\\angle BAE=45^\\circ=\\angle FAE$",
          "在 $\\triangle AFG$ 和 $\\triangle AFE$ 中：$AF=AF$（公共边），$\\angle FAG=\\angle FAE$，$AG=AE$",
          "$\\therefore\\triangle AFG\\cong\\triangle AFE$（SAS）",
          "$\\therefore EF=FG=DF+DG=DF+BE$（点 $F$、$D$、$G$ 共线且 $DG=BE$）"
        ],
        "why": "写全等三角形时注意顶点顺序：$A$ 对 $A$，$F$ 对 $F$，$G$ 对 $E$，所以空里填 $\\triangle AFE$。"
      },
      {
        "title": "（2）旋转 $\\triangle ABE$ 并证明点 $G$ 在线段 $DF$ 上",
        "work": [
          "猜想数量关系为：$EF=DF-BE$",
          "证明：把 $\\triangle ABE$（图解 1 中蓝色填充）绕点 $A$ 逆时针旋转 $90^\\circ$ 至 $\\triangle ADG$（图解 1 中橙色填充），连接 $AG$（图解 1 中红色虚线）",
          "由旋转的性质得 $AB$ 与 $AD$ 重合，$AE=AG$，$BE=DG$（图解 1 中绿色等长标记），$\\angle BAE=\\angle DAG$，$\\angle ADG=\\angle ABE$",
          "$\\because$ 点 $E$ 在边 $CB$ 的延长线上，$\\angle ABC=90^\\circ$，$\\therefore\\angle ABE=180^\\circ-90^\\circ=90^\\circ$（邻补角互补）",
          "$\\therefore\\angle ADG=90^\\circ=\\angle ADC$；又点 $E$ 在边 $CB$ 的延长线上（位于直线 $AB$ 上方），绕点 $A$ 逆时针旋转 $90^\\circ$ 后点 $G$ 落在直线 $AD$ 左侧，故点 $G$ 落在射线 $DC$ 上",
          "又 $\\because$ 射线 $AB$ 在 $\\angle EAF$ 内部，$\\therefore\\angle BAE<\\angle EAF=45^\\circ$，在 $\\mathrm{Rt}\\triangle ABE$ 中 $\\angle AEB=90^\\circ-\\angle BAE>45^\\circ>\\angle BAE$，故 $BE<AB=CD$（在同一个三角形中，大角对大边）",
          "$\\because$ 点 $F$ 在边 $DC$ 的延长线上，$\\therefore CD<DF$，从而 $DG=BE<CD<DF$，点 $G$ 在线段 $CD$ 上（即在线段 $DF$ 上）"
        ],
        "why": "确认点 $G$ 在线段 $DF$ 之间，后面写 $FG=DF-DG$ 才严密无漏洞。"
      },
      {
        "title": "（2）证明 $\\triangle AFG\\cong\\triangle AFE$，得出 $EF=DF-BE$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore\\angle BAD=90^\\circ$，又射线 $AF$ 在 $\\angle BAD$ 内部，故 $\\angle DAF=90^\\circ-\\angle BAF$",
          "$\\because\\angle EAF=\\angle BAE+\\angle BAF=45^\\circ$，$\\angle DAG=\\angle BAE$",
          "$\\therefore\\angle FAG=\\angle DAF-\\angle DAG=(90^\\circ-\\angle BAF)-\\angle BAE=90^\\circ-(\\angle BAF+\\angle BAE)=90^\\circ-45^\\circ=45^\\circ$",
          "$\\therefore\\angle FAG=\\angle FAE$",
          "在 $\\triangle AFG$ 和 $\\triangle AFE$ 中：$AF=AF$（公共边），$\\angle FAG=\\angle FAE$，$AG=AE$",
          "$\\therefore\\triangle AFG\\cong\\triangle AFE$（SAS）",
          "$\\therefore EF=FG$（全等三角形的对应边相等）",
          "$\\because$ 点 $G$ 在线段 $DF$ 上，$\\therefore FG=DF-DG=DF-BE$，即 $EF=DF-BE$"
        ],
        "why": "和第（1）问一样构造出 $\\angle FAG=45^\\circ$，只是这次点 $G$ 落在线段 $DF$ 内部，所以 $FG$ 变成了差 $DF-DG$。"
      },
      {
        "title": "（3）把 $\\triangle ABD$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 构造直角三角形",
        "work": [
          "$\\because\\angle BAC=90^\\circ$，$AB=AC$",
          "$\\therefore\\angle B=\\angle ACB=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
          "把 $\\triangle ABD$（图解 2 中蓝色填充）绕点 $A$ 逆时针旋转 $90^\\circ$ 至 $\\triangle ACG$（图解 2 中紫色填充，边 $AG$、$CG$ 为蓝色虚线），连接 $EG$（图解 2 中红色虚线）",
          "由旋转的性质得 $AD=AG$，$CG=BD=3$，$\\angle CAG=\\angle BAD$，$\\angle ACG=\\angle B=45^\\circ$",
          "$\\therefore\\angle ECG=\\angle ACB+\\angle ACG=45^\\circ+45^\\circ=90^\\circ$（图解 2 中绿色直角标记）"
        ],
        "why": "$AB=AC$ 且 $\\angle BAC=90^\\circ$ 和正方形的邻边条件一模一样，旋转 $90^\\circ$ 后两个 $45^\\circ$ 底角正好合成 $90^\\circ$。"
      },
      {
        "title": "（3）证 $\\triangle AED\\cong\\triangle AEG$ 并用勾股定理求 $DE$",
        "work": [
          "$\\because\\angle BAD+\\angle EAC=45^\\circ$，$\\angle BAC=90^\\circ$",
          "$\\therefore\\angle EAD=\\angle BAC-(\\angle BAD+\\angle EAC)=90^\\circ-45^\\circ=45^\\circ$",
          "$\\angle EAG=\\angle EAC+\\angle CAG=\\angle EAC+\\angle BAD=45^\\circ$（已证 $\\angle CAG=\\angle BAD$）",
          "$\\therefore\\angle EAD=\\angle EAG$",
          "在 $\\triangle AED$ 和 $\\triangle AEG$ 中：$AE=AE$（公共边），$\\angle EAD=\\angle EAG$，$AD=AG$",
          "$\\therefore\\triangle AED\\cong\\triangle AEG$（SAS）",
          "$\\therefore DE=EG$（全等三角形的对应边相等）",
          "在 $\\mathrm{Rt}\\triangle ECG$（图解 2 中橙色填充）中，代入 $EC=6$，$CG=3$：",
          "$EG=\\sqrt{EC^2+CG^2}=\\sqrt{6^2+3^2}=\\sqrt{36+9}=\\sqrt{45}=3\\sqrt{5}$（勾股定理）",
          "$\\therefore DE=EG=3\\sqrt{5}$"
        ],
        "why": "通过全等把 $DE$ 转化到直角三角形 $ECG$ 的斜边 $EG$ 上，已知的 $BD=3$ 和 $EC=6$ 正好是 $\\mathrm{Rt}\\triangle ECG$ 的两条直角边。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore DE=EG=3\\sqrt{5}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 315.17\"><polygon points=\"365.93,103.86 208.69,103.86 208.69,51.45\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"365.93,103.86 365.93,261.1 313.52,261.1\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"365.93,103.86 208.69,103.86 208.69,261.1 365.93,261.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.69\" y1=\"103.86\" x2=\"208.69\" y2=\"51.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.69\" y1=\"261.1\" x2=\"51.45\" y2=\"261.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.93\" y1=\"103.86\" x2=\"208.69\" y2=\"51.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.93\" y1=\"103.86\" x2=\"51.45\" y2=\"261.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.69\" y1=\"51.45\" x2=\"51.45\" y2=\"261.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.93\" y1=\"103.86\" x2=\"313.52\" y2=\"261.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"203.69\" y1=\"77.66\" x2=\"213.69\" y2=\"77.66\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"339.72\" y1=\"266.1\" x2=\"339.72\" y2=\"256.1\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"365.93\" cy=\"103.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.93\" y=\"99.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"208.69\" cy=\"103.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"191.69\" y=\"106.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"208.69\" cy=\"261.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"204.69\" y=\"279.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"365.93\" cy=\"261.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.93\" y=\"277.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"208.69\" cy=\"51.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"193.69\" y=\"47.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"51.45\" cy=\"261.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.45\" y=\"277.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"313.52\" cy=\"261.1\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"308.52\" y=\"279.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
        "caption": "第（2）问：将 $\\triangle ABE$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 至 $\\triangle ADG$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "原三角形 $\\triangle ABE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABE$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得到的 $\\triangle ADG$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $AG$（$AG=AE$，$\\angle FAG=\\angle FAE=45^\\circ$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "等长标记：$BE=DG$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 364.67\"><polygon points=\"305.82,54.28 51.99,54.28 100.47,102.75\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"305.82,54.28 305.82,308.1 354.3,259.63\" fill=\"#7c3aed\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"208.87,211.15 305.82,308.1 354.3,259.63\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"305.82,54.28 51.99,54.28 305.82,308.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305.82\" y1=\"54.28\" x2=\"100.47\" y2=\"102.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305.82\" y1=\"54.28\" x2=\"208.87\" y2=\"211.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305.82\" y1=\"54.28\" x2=\"354.3\" y2=\"259.63\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305.82\" y1=\"308.1\" x2=\"354.3\" y2=\"259.63\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.87\" y1=\"211.15\" x2=\"354.3\" y2=\"259.63\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"295.82,54.28 295.82,64.28 305.82,64.28\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"298.75,301.03 305.82,293.96 312.89,301.03\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"60.23\" y=\"90.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"241.34\" y=\"271.63\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"336.06\" y=\"296.87\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text><circle cx=\"305.82\" cy=\"54.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"312.82\" y=\"49.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"51.99\" cy=\"54.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.99\" y=\"51.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"305.82\" cy=\"308.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.82\" y=\"327.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"100.47\" cy=\"102.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"83.47\" y=\"114.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"208.87\" cy=\"211.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192.87\" y=\"225.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"354.3\" cy=\"259.63\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"362.3\" y=\"264.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text></svg>",
        "caption": "第（3）问：将 $\\triangle ABD$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 至 $\\triangle ACG$，连接 $EG$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "淡蓝色 $\\triangle ABD$ 绕点 $A$ 逆时针旋转 $90^\\circ$，得蓝色虚线 $AG$、$CG$（$CG=BD=3$）"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "旋转后的 $\\triangle ACG$（与 $\\triangle ABD$ 全等）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线：连接 $EG$（由 $\\triangle AED\\cong\\triangle AEG$ 得 $DE=EG$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "直角三角形 $ECG$（用勾股定理求 $EG$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "直角标记：$\\angle ECG=\\angle ACB+\\angle ACG=90^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（1）问填全等三角形时未按对应顶点顺序写，把 $\\triangle AFE$ 错写成 $\\triangle AEF$；第（2）问把关系写反成 $EF=BE-DF$，没注意到 $DF>CD>BE$。",
      "第（3）问套用第（1）问的“相加”关系错算成 $DE=3+6=9$，忽略了第（3）问旋转后拼出的是 $90^\\circ$ 角而不是 $180^\\circ$ 平角，应该用勾股定理求斜边。"
    ],
    "summary": "直角含 $45^\\circ$ 半角模型：绕直角顶点旋转 $90^\\circ$，正方形里拼成 $180^\\circ$ 共线做加减，等腰直角三角形里拼成 $90^\\circ$ 用勾股定理。"
  }
} };
