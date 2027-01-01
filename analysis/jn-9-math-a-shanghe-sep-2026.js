/* 2026 年 9 月济南市商河实验中学九年级（上）第一次月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shanghe-sep-2026"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程的定义",
          "content": "只含有一个未知数，并且未知数的最高次数是 $2$ 的整式方程，叫作一元二次方程。一般形式为 $ax^2+bx+c=0$（$a\\ne 0$）。判断一个方程是不是一元二次方程时，先看是不是整式方程，再看有几个未知数，最后化简看未知数的最高次数是不是 $2$。"
        }
      ],
      "keys": [
        {
          "q": "下列方程中",
          "m": "要把 A、B、C、D 四个方程逐个对照三个条件来检查，不能只看式子里有没有平方号。",
          "at": [
            [
              1,
              "逐个对照三个条件检查四个方程"
            ]
          ]
        },
        {
          "goal": true,
          "q": "是一元二次方程的是",
          "m": "找出同时满足整式方程、只含一个未知数、未知数最高次数是 $2$ 这三个条件的选项。"
        }
      ],
      "idea": "把四个方程逐个对照一元二次方程的三个条件：整式方程、只含一个未知数、未知数最高次数是 $2$，三个都满足的才是答案。",
      "steps": [
        {
          "title": "逐个对照定义筛查四个方程",
          "work": [
            "一元二次方程要同时满足：整式方程、只含一个未知数、化简后未知数的最高次数是 $2$",
            "逐个对照三个条件检查四个方程：",
            "A. $3x+5^2=0$ 可化为 $3x+25=0$，未知数 $x$ 的最高次数是 $1$，是一元一次方程",
            "B. $x^2+5y=3$ 含有 $x$ 和 $y$ 两个未知数，不是一元方程",
            "C. $\\dfrac{3}{x}+x=7$ 中未知数 $x$ 在分母上，是分式方程，不是整式方程",
            "D. $x^2+2x=3$ 移项得 $x^2+2x-3=0$，是整式方程，只含一个未知数 $x$，且 $x$ 的最高次数是 $2$",
            "因此是一元二次方程的是 D"
          ],
          "why": "三个条件缺一不可，必须逐项核对，不能凭感觉只看有没有“$^2$”。"
        }
      ],
      "end": [
        1,
        "是一元二次方程的是 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "式子里的 $5^2$ 是常数 $25$，未知数 $x$ 的次数只有 $1$，是一元一次方程。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "同时含有 $x$ 和 $y$ 两个未知数，不满足“只含一个未知数”。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "分母里含有未知数 $x$，属于分式方程，不是整式方程。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "移项后为 $x^2+2x-3=0$，同时满足整式方程、一个未知数、最高次数为 $2$。"
        }
      ],
      "pitfalls": [
        "看到 A 项里的 $5^2$ 就当成二次项，错选 A。判断次数只看未知数 $x$ 的指数，不看数字的指数。"
      ],
      "summary": "判别一元二次方程：先化简，再查“整式方程、一个未知数、未知数最高次数是 $2$”三条是否全满足。"
    },
    "2": {
      "answer": "B",
      "knowledge": [
        {
          "name": "用配方法变形一元二次方程",
          "content": "当二次项系数是 $1$ 时，先把常数项移到等号右边，再在等号两边同时加上一次项系数一半的平方，左边就配成完全平方式 $(x+p)^2=q$。题目要求配方变形或解方程时用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+6x-7=0$",
          "m": "二次项系数是 $1$，一次项系数是 $6$，$6$ 的一半是 $3$，两边要同时加 $3^2=9$。",
          "at": [
            [
              1,
              "$x^2+6x=7$"
            ],
            [
              2,
              "$x^2+6x+3^2=7+3^2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "配方后可变形为",
          "m": "把方程化成 $(x+p)^2=q$ 的形式。"
        }
      ],
      "idea": "先将常数项 $-7$ 移到等号右边，再在方程两边同时加上一次项系数 $6$ 的一半的平方 $9$，把左边写成完全平方式。",
      "steps": [
        {
          "title": "移项",
          "work": [
            "$x^2+6x=7$（把常数项 $-7$ 移到等号右边，移项要变号）"
          ],
          "why": "先把常数项移走，左边只留 $x^2$ 和 $6x$，方便配成完全平方式。"
        },
        {
          "title": "两边同时加 $3^2$ 并写成完全平方式",
          "work": [
            "一次项系数 $6$ 的一半是 $3$，$3$ 的平方是 $3^2=9$",
            "$x^2+6x+3^2=7+3^2$（等式两边同时加 $9$）",
            "$x^2+6x+9=16$",
            "$(x+3)^2=16$（左边写成完全平方式）"
          ],
          "why": "只有两边同时加上同一个数 $9$，等式才保持成立。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$(x+3)^2=16$"
      ],
      "check": "把 $(x+3)^2=16$ 展开得 $x^2+6x+9=16$，两边同时减 $16$ 得 $x^2+6x-7=0$，与原方程完全一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "展开 $(x+3)^2=4$ 得 $x^2+6x+5=0$，常数项是 $5$ 不是 $-7$；右边应是 $7+9=16$，不是 $4$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "移项后两边都加 $9$，左边为 $(x+3)^2$，右边为 $7+9=16$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "括号里符号写反了，一次项是 $+6x$，应配成 $(x+3)^2$，而 $(x-3)^2=16$ 展开后是 $x^2-6x-7=0$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只在左边加了 $9$，忘记在右边 $7$ 上也加 $9$，导致右边仍留在 $7$。"
        }
      ],
      "pitfalls": [
        "只在等号左边加 $9$，忘了右边也加 $9$，会错选 D。",
        "没有把 $-7$ 变号移项，写成 $-7+9=2$，也会算错右边常数。"
      ],
      "summary": "二次项系数为 $1$ 的配方：先移常数项，再两边同加一次项系数一半的平方。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b\\ne 0$，$d\\ne 0$），那么两外项的积等于两内项的积，即 $ad=bc$。反过来，判断一个比例式与原乘积等式是否一致，直接交叉相乘看结果相不相同。"
        }
      ],
      "keys": [
        {
          "q": "$7x=9y$",
          "m": "不管比例式怎么写，交叉相乘后必须变回 $7x=9y$，也就是说 $7$ 和 $x$ 要在对角位置上，$9$ 和 $y$ 要在对角位置上。",
          "at": [
            [
              1,
              "$7x=9y$"
            ]
          ]
        },
        {
          "q": "比例式",
          "m": "把每个选项的比例式交叉相乘，还原成乘积等式来核对。",
          "at": [
            [
              1,
              "交叉相乘"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中错误的是",
          "m": "注意本题要选变形后与 $7x=9y$ 不一致的那一项，不是选写对的。"
        }
      ],
      "idea": "把四个选项的比例式逐个交叉相乘，看哪一项算出来不是 $7x=9y$。",
      "steps": [
        {
          "title": "将各选项逐个交叉相乘核对",
          "work": [
            "根据比例的基本性质，把每个选项交叉相乘，看是否与 $7x=9y$ 一致：",
            "A. 由 $\\dfrac{7}{y}=\\dfrac{9}{x}$ 交叉相乘，得 $7x=9y$，正确",
            "B. 由 $\\dfrac{x}{y}=\\dfrac{9}{7}$ 交叉相乘，得 $7x=9y$，正确",
            "C. 由 $\\dfrac{y}{9}=\\dfrac{x}{7}$ 交叉相乘，得 $7y=9x$，与 $7x=9y$ 不一致，错误",
            "D. 由 $\\dfrac{y}{7}=\\dfrac{x}{9}$ 交叉相乘，得 $9y=7x$，即 $7x=9y$，正确",
            "因此变形错误的是 C"
          ],
          "why": "乘积式变比例式有多种写法，把每个选项交叉相乘变回乘积式最不容易出错。"
        }
      ],
      "end": [
        1,
        "变形错误的是 C"
      ],
      "check": "取一组满足 $7x=9y$ 的数 $x=9$，$y=7$，代入 C 项左边得 $\\dfrac{7}{9}$，右边得 $\\dfrac{9}{7}$，两边不相等，说明 C 项错误。",
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "交叉相乘得 $7x=9y$，变形正确。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "交叉相乘得 $7x=9y$，变形正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "交叉相乘得 $7y=9x$，把 $7$ 和 $9$ 配错了字母，与原等式 $7x=9y$ 不一致。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "交叉相乘得 $9y=7x$，也就是 $7x=9y$，变形正确。"
        }
      ],
      "pitfalls": [
        "误以为“谁挨着谁就写在同一边”，把 $7x=9y$ 直接写成 $\\dfrac{x}{7}=\\dfrac{y}{9}$，实际上 $7$ 与 $x$ 必须处于分子和另一边分母的对角位置。",
        "没看清“错误的是”，看到 A 项是对的就直接选了 A。"
      ],
      "summary": "乘积等式改写比例式：同乘的两个数必须放对角，检查时交叉相乘还原即可。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "矩形和菱形的判定",
          "content": "在平行四边形的前提下：有一个角是直角，或对角线相等，就能判定是矩形；有一组邻边相等，或对角线互相垂直，就能判定是菱形。"
        },
        {
          "name": "正方形的判定",
          "content": "正方形既是矩形又是菱形。平行四边形要变成正方形，必须同时满足矩形的条件（如一个角是直角或对角线相等）和菱形的条件（如一组邻边相等或对角线互相垂直），缺一不可。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 是平行四边形",
          "m": "已经具备平行四边形这个大前提，只需要核对各选项新加的条件能推出什么图形。",
          "at": [
            [
              1,
              "在平行四边形 $ABCD$ 中"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列结论中错误的是",
          "m": "逐项核对，找出推不出结论的那一项，注意要选错误的一项。"
        }
      ],
      "idea": "以“平行四边形 $ABCD$”为前提，逐个对照矩形、菱形、正方形的判定定理，看哪一项缺少必要条件。",
      "steps": [
        {
          "title": "逐项对照特殊平行四边形的判定定理",
          "work": [
            "在平行四边形 $ABCD$ 中逐项判断：",
            "A. 当 $\\angle ABC=90^\\circ$ 时，有一个角是直角的平行四边形是矩形，结论正确",
            "B. 当 $AC=BD$ 时，对角线相等的平行四边形是矩形，结论正确",
            "C. 当 $AB=BC$ 时，有一组邻边相等的平行四边形是菱形，结论正确",
            "D. 当 $AC\\perp BD$ 时，对角线互相垂直的平行四边形只能判定是菱形，不一定有直角（也不一定有 $AC=BD$），因此不一定是正方形，结论错误",
            "因此结论错误的是 D"
          ],
          "why": "平行四边形加上一个条件只能升级成矩形或菱形，想直接变成正方形，必须同时具备矩形和菱形两边的条件。"
        }
      ],
      "end": [
        1,
        "结论错误的是 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "有一个角是直角的平行四边形是矩形，判定正确。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "对角线相等的平行四边形是矩形，判定正确。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "有一组邻边相等的平行四边形是菱形，判定正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "对角线互相垂直的平行四边形只是菱形，还缺少“一个角是直角”或“对角线相等”的条件，不能直接判定为正方形。"
        }
      ],
      "pitfalls": [
        "把菱形的判定条件“对角线互相垂直”记成了正方形的判定条件，忘了普通菱形对角线也垂直。"
      ],
      "summary": "平行四边形变矩形加“直角或对角线相等”，变菱形加“邻边相等或对角线垂直”，变正方形两类条件都要有。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$），根的判别式 $\\Delta=b^2-4ac$。当 $\\Delta>0$ 时，方程有两个不相等的实数根；当 $\\Delta=0$ 时，有两个相等的实数根；当 $\\Delta<0$ 时，无实数根。已知根的个数求字母范围时用。"
        }
      ],
      "keys": [
        {
          "q": "一元二次方程",
          "m": "“一元二次方程”是容易看漏的条件，说明二次项系数不能等于 $0$，即 $m\\ne 0$。",
          "at": [
            [
              1,
              "二次项系数 $m\\ne 0$"
            ]
          ]
        },
        {
          "q": "$mx^2+2x-1=0$",
          "m": "对应系数为 $a=m$，$b=2$，$c=-1$，代入判别式时要带着 $c=-1$ 的负号。",
          "at": [
            [
              2,
              "$a=m$，$b=2$，$c=-1$"
            ]
          ]
        },
        {
          "q": "有两个不相等的实数根",
          "m": "说明根的判别式 $\\Delta=b^2-4ac>0$。",
          "at": [
            [
              2,
              "$\\therefore \\Delta=b^2-4ac>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m$ 的取值范围",
          "m": "把 $m\\ne 0$ 和判别式解出的不等式合在一起写出。"
        }
      ],
      "idea": "先由“一元二次方程”写下 $m\\ne 0$，再由“有两个不相等的实数根”列判别式大于 $0$ 的不等式求出范围，最后在数轴上合并两个条件。",
      "steps": [
        {
          "title": "列出二次项系数不为 $0$ 的条件",
          "work": [
            "$\\because$ 方程 $mx^2+2x-1=0$ 是关于 $x$ 的一元二次方程",
            "$\\therefore$ 二次项系数 $m\\ne 0$（一元二次方程的定义）"
          ],
          "why": "如果 $m=0$，方程会变成 $2x-1=0$，只有一个根，不再是一元二次方程。"
        },
        {
          "title": "用根的判别式列不等式求解",
          "work": [
            "方程中 $a=m$，$b=2$，$c=-1$",
            "$\\because$ 方程有两个不相等的实数根",
            "$\\therefore \\Delta=b^2-4ac>0$（一元二次方程有两个不相等的实数根时，根的判别式大于 $0$）",
            "$2^2-4\\cdot m\\cdot(-1)>0$（代入 $a$，$b$，$c$）",
            "$4+4m>0$（$-4\\cdot m\\cdot(-1)=+4m$）",
            "$4m>-4$（移项）",
            "$m>-1$（两边都除以 $4$，不等号方向不变）"
          ],
          "why": "有两个不相等的实数根对应的条件是 $\\Delta>0$，把系数代入就能解出 $m$。"
        },
        {
          "title": "合并两个条件",
          "work": [
            "在数轴上同时表示 $m>-1$（图中红色射线，$-1$ 处画空心圆圈）和 $m\\ne 0$（图中 $0$ 处画蓝色空心圆圈）",
            "$\\therefore m>-1$ 且 $m\\ne 0$"
          ],
          "why": "两个条件必须同时满足，因为 $0$ 在 $m>-1$ 的范围内，所以必须把 $m=0$ 单独挖去。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore m>-1$ 且 $m\\ne 0$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 148\"><rect x=\"116.00\" y=\"53.00\" width=\"248.50\" height=\"38.50\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><line x1=\"25.00\" y1=\"91.50\" x2=\"371.50\" y2=\"91.50\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M377.50,91.50 l-9,-4 l0,8 z\" fill=\"#1f2937\"/><line x1=\"46.00\" y1=\"87.50\" x2=\"46.00\" y2=\"95.50\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"116.00\" y1=\"87.50\" x2=\"116.00\" y2=\"95.50\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"186.00\" y1=\"87.50\" x2=\"186.00\" y2=\"95.50\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"256.00\" y1=\"87.50\" x2=\"256.00\" y2=\"95.50\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"326.00\" y1=\"87.50\" x2=\"326.00\" y2=\"95.50\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"116.00\" y1=\"91.50\" x2=\"116.00\" y2=\"53.00\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"116.00\" y1=\"53.00\" x2=\"364.50\" y2=\"53.00\" stroke=\"#e11d48\" stroke-width=\"2.2\"/><path d=\"M369.50,53.00 l-8,-4 l0,8 z\" fill=\"#e11d48\"/><line x1=\"186.00\" y1=\"91.50\" x2=\"186.00\" y2=\"53.00\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"369.50\" y=\"111.50\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">m</text><text x=\"46.00\" y=\"112.50\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\">−2</text><text x=\"116.00\" y=\"112.50\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#e11d48\">−1</text><text x=\"186.00\" y=\"112.50\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#2563eb\">0</text><text x=\"256.00\" y=\"112.50\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\">1</text><text x=\"326.00\" y=\"112.50\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\">2</text><circle cx=\"116.00\" cy=\"91.50\" r=\"4.5\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"2\"/><circle cx=\"186.00\" cy=\"91.50\" r=\"4.5\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"186.00\" cy=\"53.00\" r=\"4.5\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"275.25\" y=\"43.00\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">m &gt; −1</text><text x=\"186.00\" y=\"43.00\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">m ≠ 0</text></svg>",
          "caption": "数轴表示 $m>-1$ 且 $m\\ne 0$：$-1$ 和 $0$ 两处均为不含该点的空心圆圈",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "$m>-1$ 的范围（$-1$ 处为空心圆圈，向右延伸）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$m\\ne 0$ 的限制（$0$ 处挖去空心圆圈）"
            }
          ]
        }
      ],
      "check": "取 $m=1$（满足 $m>-1$ 且 $m\\ne 0$）代入原方程得 $x^2+2x-1=0$，$\\Delta=4+4=8>0$，有两个不相等实数根；取 $m=0$ 得 $2x-1=0$，只有一个根，所以必须排除 $m=0$。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把判别式不等号写反成 $4+4m<0$ 才会解出 $m<-1$；此时 $\\Delta<0$，方程无实数根。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "在 $4+4m>0$ 移项时忘了把 $4$ 变成 $-4$，算成 $4m>4$ 得 $m>1$，漏掉了 $-1<m\\le 1$ 且 $m\\ne 0$ 的部分。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "算判别式时漏掉了 $c=-1$ 的负号，把 $4-4m(-1)$ 错算成 $4-4m>0$，解出了 $m<1$ 且 $m\\ne 0$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "同时满足 $\\Delta=4+4m>0$（即 $m>-1$）和二次项系数 $m\\ne 0$。"
        }
      ],
      "pitfalls": [
        "漏看“一元二次方程”带来的隐含条件 $m\\ne 0$，如果选项里有“$m>-1$”很容易错选。",
        "把 $c=-1$ 当成 $c=1$，把 $-4\\cdot m\\cdot(-1)$ 错算成 $-4m$，会错选 C。"
      ],
      "summary": "已知含字母系数的一元二次方程的根的情况求字母范围：先写二次项系数不为 $0$，再算 $\\Delta$，最后把两个范围合并。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "用列表法估计一元二次方程的近似解",
          "content": "随着 $x$ 连续变化，代数式 $ax^2+bx+c$ 的值也连续变化。如果在相邻的两个 $x$ 值处，$ax^2+bx+c$ 的值一个是负数、一个是正数，那么在这两个 $x$ 值之间，必有一个 $x$ 使 $ax^2+bx+c=0$。"
        }
      ],
      "keys": [
        {
          "q": "$x=3.24$ 时 $ax^2+bx+c=-0.02$，$x=3.25$ 时 $ax^2+bx+c=0.03$",
          "src": "题干表格",
          "m": "相邻两列的值一负一正，说明 $ax^2+bx+c$ 在这两个 $x$ 值之间由负变正，一定会经过 $0$。",
          "at": [
            [
              1,
              "当 $x=3.24$ 时，$ax^2+bx+c=-0.02<0$"
            ],
            [
              1,
              "当 $x=3.25$ 时，$ax^2+bx+c=0.03>0$"
            ]
          ]
        },
        {
          "q": "方程 $ax^2+bx+c=0$",
          "m": "方程的解就是让 $ax^2+bx+c$ 恰好等于 $0$ 时的 $x$ 值。",
          "at": [
            [
              2,
              "使 $ax^2+bx+c=0$ 的解"
            ]
          ]
        },
        {
          "goal": true,
          "q": "一个解 $x$ 的范围",
          "m": "锁定表格里让式子的值由负变正（或由正变负）的那一对相邻 $x$ 值。"
        }
      ],
      "idea": "看表格第二行中哪两个相邻的数一正一负，它们正上方对应的两个 $x$ 值就夹着方程的一个解。",
      "steps": [
        {
          "title": "在表格中找一正一负的相邻两列",
          "work": [
            "观察表格第二行 $ax^2+bx+c$ 的值：$-0.06$，$-0.02$，$0.03$，$0.09$",
            "当 $x=3.24$ 时，$ax^2+bx+c=-0.02<0$（负数）",
            "当 $x=3.25$ 时，$ax^2+bx+c=0.03>0$（正数）"
          ],
          "why": "从负数变到正数，中间必然经过 $0$，而 $0$ 正是方程右边的数。"
        },
        {
          "title": "确定解的范围",
          "work": [
            "$\\because x$ 从 $3.24$ 增大到 $3.25$ 时，$ax^2+bx+c$ 的值从 $-0.02$ 变到 $0.03$，由负变正经过了 $0$",
            "$\\therefore$ 使 $ax^2+bx+c=0$ 的解 $x$ 一定在 $3.24$ 和 $3.25$ 之间，即 $3.24<x<3.25$"
          ],
          "why": "表格第一行对应的是 $x$ 的取值范围，不是第二行的数值本身。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$3.24<x<3.25$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "表格没有给出 $x=3.22$ 的值，且在 $x=3.23$ 处值为 $-0.06$，比 $x=3.24$ 处更偏离 $0$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$x=3.23$ 时值为 $-0.06$，$x=3.24$ 时值为 $-0.02$，两个值都是负数，没有穿过 $0$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$x=3.24$ 时值为 $-0.02<0$，$x=3.25$ 时值为 $0.03>0$，一负一正，中间必有一解。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$x=3.25$ 时值为 $0.03$，$x=3.26$ 时值为 $0.09$，两个值都是正数，没有穿过 $0$。"
        }
      ],
      "pitfalls": [
        "误看第二行最小的负值或离 $0$ 最近的单个数值，而没有检查相邻两列的符号是否相反。"
      ],
      "summary": "用表格估计方程的解：在第二行找相邻的一负一正两个数，第一行对应的两个 $x$ 值就是解的范围。"
    },
    "7": {
      "answer": "B",
      "knowledge": [
        {
          "name": "单循环比赛场次公式",
          "content": "共有 $x$ 个队参赛，每两个队之间只比赛一场（单循环）时，每个队要与其余 $(x-1)$ 个队各赛一场；因为甲队和乙队的比赛被两队各数了一次，所以总场次为 $\\dfrac{1}{2}x(x-1)$。遇到握手、单循环比赛、两两连线段问题时用。"
        }
      ],
      "keys": [
        {
          "q": "邀请 $x$ 个队参赛",
          "m": "共有 $x$ 个队，每个队不和自己赛，所以每个队要赛 $(x-1)$ 场。",
          "at": [
            [
              1,
              "每个队都要与其余 $(x-1)$ 个队各赛一场"
            ]
          ]
        },
        {
          "q": "每个队之间都要比赛一场",
          "m": "每两个队只比一场，用 $x(x-1)$ 计算会把每场比赛重复数 $2$ 次，因此要乘 $\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "实际总比赛场次为 $\\dfrac{1}{2}x(x-1)$ 场"
            ]
          ]
        },
        {
          "q": "安排 $7$ 天，每天安排 $4$ 场比赛",
          "m": "用天数乘每天的场次，算出整个赛程总共打 $7\\times 4=28$ 场。",
          "at": [
            [
              2,
              "赛程总场次 $=7\\times 4=28$（场）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 满足的方程",
          "m": "把含 $x$ 的总场次式子与算出来的 $28$ 用等号连起来。"
        }
      ],
      "idea": "先用含 $x$ 的式子表示单循环比赛的总场次，再算出 $7$ 天的实际总场次，令两个总场次相等列出方程。",
      "steps": [
        {
          "title": "用含 $x$ 的式子表示总比赛场次",
          "work": [
            "共有 $x$ 个队，每个队都要与其余 $(x-1)$ 个队各赛一场，按队累加共记了 $x(x-1)$ 场",
            "因为任意两队之间只比赛一场，每场比赛都被这两个队各算了一次，重复了一倍",
            "所以实际总比赛场次为 $\\dfrac{1}{2}x(x-1)$ 场"
          ],
          "why": "先想单个队要打几场，再考虑“甲对乙”和“乙对甲”是同一场比赛，就不会漏掉 $\\dfrac{1}{2}$。"
        },
        {
          "title": "算出赛程总场次并列方程",
          "work": [
            "赛程总场次 $=7\\times 4=28$（场）",
            "根据总场次相等，得 $\\dfrac{1}{2}x(x-1)=28$"
          ],
          "why": "用两种方法表示同一个量（总场次），它们一定相等。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\dfrac{1}{2}x(x-1)=28$"
      ],
      "check": "解 $\\dfrac{1}{2}x(x-1)=28$ 得 $x(x-1)=56$，$x=8$（负根舍去）。$8$ 个队两两比赛一场，第 $1$ 队打 $7$ 场、第 $2$ 队再打 $6$ 场……共 $7+6+5+4+3+2+1=28$ 场，正好 $7$ 天每天 $4$ 场。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把每个队的对手数写成了 $x+1$，一个队不能与自己比赛，对手数应是 $x-1$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "单循环总场次是 $\\dfrac{1}{2}x(x-1)$，与 $7\\times 4=28$ 相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "既把对手数错写成 $x+1$，又漏掉了去重的系数 $\\dfrac{1}{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏乘了 $\\dfrac{1}{2}$，把每场比赛重复计算了两次（$x(x-1)=28$ 对应每两队比两场的双循环）。"
        }
      ],
      "pitfalls": [
        "分不清“单循环（乘 $\\dfrac{1}{2}$）”和“双循环/互赠礼物（不乘 $\\dfrac{1}{2}$）”，容易漏掉 $\\dfrac{1}{2}$ 错选 D。"
      ],
      "summary": "两两之间只进行一次（单循环比赛、握手）用 $\\dfrac{1}{2}x(x-1)$，互相都要做一次（互送贺卡、主客场双循环）用 $x(x-1)$。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "折叠的性质",
          "content": "折叠前后的两个图形全等，对应边相等、对应角相等。在矩形中折叠时，把折过去重合的边和直角全部标出来，就能把已知边转移到新的直角三角形里。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形两条直角边的平方和等于斜边的平方。当直角三角形的三边中已知一条边，另外两条边又能用同一个未知数表示时，用勾股定理列方程求解。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "四个角都是 $90^\\circ$，对边相等，即 $CD=AB=5\\text{cm}$，$BC=AD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              2,
              "$CD=AB=5\\text{cm}$"
            ]
          ]
        },
        {
          "q": "$AB=5\\text{cm}$",
          "m": "结合 $\\triangle ABF$ 的面积可以立刻算出 $BF$，同时得到对边 $CD=5\\text{cm}$。",
          "at": [
            [
              1,
              "$\\therefore \\dfrac{1}{2}\\times 5\\times BF=30$"
            ]
          ]
        },
        {
          "q": "$\\triangle ABF$ 的面积是 $30\\text{cm}^2$",
          "m": "$\\triangle ABF$ 是直角三角形，知道面积和一条直角边 $AB$，就能求出另一条直角边 $BF$。",
          "at": [
            [
              1,
              "$\\because S_{\\triangle ABF}=\\dfrac{1}{2}AB\\cdot BF=30$"
            ]
          ]
        },
        {
          "q": "沿直线 $AE$ 把 $\\triangle ADE$ 折叠，使点 $D$ 恰好落在边 $BC$ 上一点 $F$ 处",
          "m": "折叠前后对应边相等，所以 $AD=AF$，$EF=DE$。",
          "at": [
            [
              2,
              "$\\therefore AD=AF=13\\text{cm}$，$EF=DE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$CE$ 的长",
          "m": "设 $CE=x\\text{cm}$，把 $EF$ 和 $CF$ 都算出来，在直角三角形 $ECF$ 中用勾股定理列方程。"
        }
      ],
      "idea": "先用 $\\triangle ABF$ 的面积求出 $BF$，再用勾股定理求 $AF$；由折叠把 $AF$ 传给 $AD$ 和 $BC$ 从而算出 $CF$，最后在直角三角形 $ECF$ 中设 $CE=x$ 用勾股定理求解。",
      "steps": [
        {
          "title": "在直角三角形 $ABF$ 中求 $BF$ 和 $AF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore \\angle B=\\angle C=\\angle D=90^\\circ$，$AD=BC$，$CD=AB=5\\text{cm}$（矩形的四个角都是直角，对边相等）",
            "$\\because S_{\\triangle ABF}=\\dfrac{1}{2}AB\\cdot BF=30$，$AB=5\\text{cm}$",
            "$\\therefore \\dfrac{1}{2}\\times 5\\times BF=30$",
            "$\\therefore BF=12\\text{cm}$（两边都乘 $2$ 再除以 $5$）",
            "在直角三角形 $ABF$ 中，$\\angle B=90^\\circ$",
            "$\\therefore AF=\\sqrt{AB^2+BF^2}=\\sqrt{5^2+12^2}=\\sqrt{25+144}=\\sqrt{169}=13\\text{cm}$（勾股定理）"
          ],
          "why": "已知直角边 $AB$ 和橙色直角三角形 $ABF$ 的面积，先算出 $BF$ 和斜边 $AF$，才能通过折叠求矩形的长。"
        },
        {
          "title": "用折叠性质求出 $AD$ 和 $CF$",
          "work": [
            "$\\because$ 沿直线 $AE$ 将 $\\triangle ADE$ 折叠得到 $\\triangle AFE$",
            "$\\therefore AD=AF=13\\text{cm}$，$EF=DE$（折叠前后对应边相等，图中蓝色单短线和红色双短线分别标出）",
            "$\\therefore BC=AD=13\\text{cm}$，$CD=AB=5\\text{cm}$",
            "$\\therefore CF=BC-BF=13-12=1\\text{cm}$"
          ],
          "why": "把 $AF$ 的长传给 $AD$ 再传给 $BC$，减去 $BF$ 就得到绿色直角三角形 $ECF$ 的一条直角边 $CF$。"
        },
        {
          "title": "在直角三角形 $ECF$ 中用勾股定理求 $CE$",
          "work": [
            "设 $CE=x\\text{cm}$，则 $DE=CD-CE=(5-x)\\text{cm}$",
            "$\\therefore EF=DE=(5-x)\\text{cm}$",
            "在直角三角形 $ECF$ 中，$\\angle C=90^\\circ$",
            "$\\therefore CE^2+CF^2=EF^2$（勾股定理）",
            "$x^2+1^2=(5-x)^2$（代入 $CE=x$，$CF=1$，$EF=5-x$）",
            "$x^2+1=25-10x+x^2$（右边展开完全平方）",
            "$10x=24$（两边消去 $x^2$，移项合并）",
            "$x=\\dfrac{24}{10}=\\dfrac{12}{5}$（两边都除以 $10$ 并约分）",
            "$\\therefore CE=\\dfrac{12}{5}\\text{cm}$"
          ],
          "why": "绿色直角三角形 $ECF$ 的三边分别为 $1$，$x$，$5-x$，只含一个未知数 $x$，用勾股定理即可消去 $x^2$ 解出 $x$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore CE=\\dfrac{12}{5}\\text{cm}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 216.71\"><polygon points=\"43.1,48.12 43.1,173.61 344.27,173.61\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"369.37,113.37 369.37,173.61 344.27,173.61\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"43.1\" y1=\"48.12\" x2=\"369.37\" y2=\"48.12\" stroke=\"#9ca3af\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.37\" y1=\"48.12\" x2=\"369.37\" y2=\"113.37\" stroke=\"#9ca3af\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.1\" y1=\"48.12\" x2=\"43.1\" y2=\"173.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.1\" y1=\"173.61\" x2=\"369.37\" y2=\"173.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.37\" y1=\"173.61\" x2=\"369.37\" y2=\"113.37\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.1\" y1=\"48.12\" x2=\"369.37\" y2=\"113.37\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.1\" y1=\"48.12\" x2=\"344.27\" y2=\"173.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.37\" y1=\"113.37\" x2=\"344.27\" y2=\"173.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"43.1,164.61 52.1,164.61 52.1,173.61\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"369.37,165.61 361.37,165.61 361.37,173.61\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"335.97,170.15 339.43,161.84 347.74,165.3\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"206.24\" y1=\"43.12\" x2=\"206.24\" y2=\"53.12\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"195.61\" y1=\"106.25\" x2=\"191.76\" y2=\"115.48\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"374.37\" y1=\"78.75\" x2=\"364.37\" y2=\"78.75\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"374.37\" y1=\"82.75\" x2=\"364.37\" y2=\"82.75\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"362.21\" y1=\"143.57\" x2=\"352.98\" y2=\"139.72\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"360.67\" y1=\"147.26\" x2=\"351.44\" y2=\"143.41\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"43.1\" cy=\"48.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"28.1\" y=\"44.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"43.1\" cy=\"173.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"28.1\" y=\"187.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"369.37\" cy=\"173.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"377.37\" y=\"187.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"369.37\" cy=\"48.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.37\" y=\"44.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"369.37\" cy=\"113.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378.37\" y=\"118.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"344.27\" cy=\"173.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.27\" y=\"189.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"28.1\" y=\"115.86\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"187.69\" y=\"189.61\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">12</text><text x=\"200.24\" y=\"39.12\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">13</text><text x=\"163.14\" y=\"121.86\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">13</text><text x=\"353.82\" y=\"190.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">1</text><text x=\"379.37\" y=\"148.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">x</text><text x=\"379.37\" y=\"85.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">5−x</text></svg>",
          "caption": "折叠前后各边长度关系：$AD=AF=13$，$DE=EF=5-x$，在绿色直角三角形 $ECF$ 中列方程",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "直角三角形 $ABF$（面积 $30\\text{cm}^2$，先求出 $BF=12$、$AF=13$）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "折叠后相等的边 $AD=AF=13$ 及直角 $\\angle AFE=90^\\circ$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "折叠后相等的边 $DE=EF=5-x$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "直角三角形 $ECF$（三边为 $1$、$x$、$5-x$，用勾股定理求 $x$）"
            }
          ]
        }
      ],
      "check": "用相似三角形再验一遍：由折叠得 $\\angle AFE=\\angle D=90^\\circ$，所以 $\\angle AFB+\\angle EFC=90^\\circ$；又 $\\angle BAF+\\angle AFB=90^\\circ$，得 $\\angle BAF=\\angle EFC$。加上 $\\angle B=\\angle C=90^\\circ$，得 $\\triangle ABF\\sim\\triangle FCE$，所以 $\\dfrac{AB}{FC}=\\dfrac{BF}{CE}$，代入 $\\dfrac{5}{1}=\\dfrac{12}{CE}$，得 $CE=\\dfrac{12}{5}$，与勾股定理结果完全一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把结果 $\\dfrac{12}{5}$ 的分子和分母颠倒了（或在用相似 $\\triangle ABF\\sim\\triangle FCE$ 时把对应边写反成 $\\dfrac{5}{12}=\\dfrac{CE}{1}$）。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "解方程 $x^2+1^2=(5-x)^2$ 得 $10x=24$，即 $CE=\\dfrac{12}{5}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误把 $CE$ 当成与 $CF=1$ 相等，再用 $1$ 和 $1$ 算斜边才会得到 $\\sqrt{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$1$ 是线段 $CF$ 的长（$13-12=1$），不是题目要求的 $CE$ 的长。"
        }
      ],
      "pitfalls": [
        "算 $\\triangle ABF$ 面积时漏掉 $\\dfrac{1}{2}$，把 $5\\times BF=30$ 算成 $BF=6$，后面全部连锁出错。",
        "算出 $CF=1$ 后误当成 $CE$，会错选 D。"
      ],
      "summary": "矩形折叠求线段长：先把折叠前后相等的边标出来，再在含待求边的小直角三角形里设未知数用勾股定理列方程。"
    },
    "9": {
      "answer": "B",
      "knowledge": [
        {
          "name": "菱形的性质与面积公式",
          "content": "菱形的对角线互相垂直且平分，菱形的面积等于两条对角线乘积的一半，即 $S_{\\text{菱形}}=\\dfrac{1}{2}AC\\cdot BD$。已知面积和一条对角线（或半条对角线）求另一条对角线时用。"
        },
        {
          "name": "直角三角形斜边上的中线性质",
          "content": "直角三角形斜边上的中线等于斜边的一半。在有垂直（出现直角）又有中点（如对角线交点）的图形里，立刻想到这条性质。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$ 的对角线 $AC$，$BD$ 相交于点 $O$",
          "m": "菱形的对角线互相平分，所以 $BD=2OB$，且点 $O$ 是 $AC$ 的中点。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形，对角线 $AC$，$BD$ 交于点 $O$"
            ],
            [
              2,
              "$\\because$ 点 $O$ 是 $AC$ 的中点"
            ]
          ]
        },
        {
          "q": "$OB=6$",
          "m": "$OB$ 是对角线 $BD$ 的一半，乘 $2$ 就得到整条对角线 $BD=12$。",
          "at": [
            [
              1,
              "$\\therefore BD=2OB=2\\times 6=12$"
            ]
          ]
        },
        {
          "q": "菱形 $ABCD$ 的面积为 $54$",
          "m": "代入菱形面积公式 $\\dfrac{1}{2}AC\\cdot BD=54$，就能求出对角线 $AC$ 的长。",
          "at": [
            [
              1,
              "$\\because S_{\\text{菱形}ABCD}=\\dfrac{1}{2}AC\\cdot BD=54$"
            ]
          ]
        },
        {
          "q": "$AE\\perp BC$ 于点 $E$",
          "m": "$\\angle AEC=90^\\circ$，说明 $\\triangle AEC$ 是以 $AC$ 为斜边的直角三角形。",
          "at": [
            [
              2,
              "$\\because AE\\perp BC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$OE$ 的长",
          "m": "$OE$ 是直角三角形 $AEC$ 斜边 $AC$ 上的中线，求出 $AC$ 再除以 $2$ 即可。"
        }
      ],
      "idea": "先由 $OB=6$ 求出整条对角线 $BD=12$，再用菱形面积求出另一条对角线 $AC$，最后在直角三角形 $AEC$ 中用斜边上的中线等于斜边的一半求出 $OE$。",
      "steps": [
        {
          "title": "由菱形的性质和面积公式求 $AC$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形，对角线 $AC$，$BD$ 交于点 $O$",
            "$\\therefore BD=2OB=2\\times 6=12$，点 $O$ 是 $AC$ 的中点（菱形的对角线互相平分）",
            "$\\because S_{\\text{菱形}ABCD}=\\dfrac{1}{2}AC\\cdot BD=54$",
            "$\\therefore \\dfrac{1}{2}\\times AC\\times 12=54$（代入 $BD=12$）",
            "$6AC=54$",
            "$AC=9$（两边都除以 $6$）"
          ],
          "why": "题目给了半条对角线 $OB$ 和菱形面积，先求出整条对角线 $AC$，就知道了直角三角形 $AEC$ 的斜边长。"
        },
        {
          "title": "用直角三角形斜边上的中线性质求 $OE$",
          "work": [
            "$\\because AE\\perp BC$",
            "$\\therefore \\angle AEC=90^\\circ$（垂直的定义），即 $\\triangle AEC$ 是直角三角形，斜边是 $AC$",
            "$\\because$ 点 $O$ 是 $AC$ 的中点",
            "$\\therefore OE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 9=4.5$（直角三角形斜边上的中线等于斜边的一半）"
          ],
          "why": "点 $O$ 是斜边 $AC$ 的中点，$OE$ 连着直角顶点 $E$ 和斜边中点 $O$，正好是斜边上的中线，不需要去算 $AE$ 和 $EC$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore OE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 9=4.5$"
      ],
      "check": "反算面积检验：若 $OE=4.5$，则 $OA=OC=4.5$，$AC=9$，$OB=6$，菱形边长 $AB=\\sqrt{4.5^2+6^2}=7.5$；高 $AE=54\\div 7.5=7.2$，在直角三角形 $ABE$ 中 $BE=\\sqrt{7.5^2-7.2^2}=2.1$，则 $EC=7.5-2.1=5.4$，在直角三角形 $AEC$ 中 $AE^2+EC^2=7.2^2+5.4^2=81=9^2=AC^2$，全部吻合。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $OE=4$，则 $AC=8$，菱形面积为 $\\dfrac{1}{2}\\times 8\\times 12=48$，不是 $54$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由面积求得 $AC=9$，再取斜边 $AC$ 的一半得 $OE=4.5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若 $OE=5$，则 $AC=10$，菱形面积为 $\\dfrac{1}{2}\\times 10\\times 12=60$，不是 $54$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $OE=5.5$，则 $AC=11$，菱形面积为 $\\dfrac{1}{2}\\times 11\\times 12=66$，不是 $54$。"
        }
      ],
      "pitfalls": [
        "把 $OB=6$ 直接当成整条对角线 $BD=6$ 代入面积公式，会算成 $AC=18$、$OE=9$。",
        "菱形面积公式漏掉 $\\dfrac{1}{2}$，直接用 $54\\div 12=4.5$ 当成 $AC$，再除以 $2$ 会错算成 $2.25$。"
      ],
      "summary": "菱形里看到对角线交点 $O$ 和垂直线段，立刻找以对角线为斜边的直角三角形，用斜边上的中线等于斜边的一半。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "正方形的对角线性质",
          "content": "正方形的两条对角线相等、互相垂直平分，且每条对角线平分一组对角（分成两个 $45^\\circ$ 角）。交点 $O$ 到四条边的距离都等于边长的一半。"
        },
        {
          "name": "垂线段最短",
          "content": "连接直线外一点与直线上各点的所有线段中，垂线段最短。求动点到定点的最小距离（如动点 $E$ 在边 $BC$ 上时 $OE$ 的最小值）时用。"
        },
        {
          "name": "直角三角形斜边上的中线与等边三角形判定",
          "content": "直角三角形斜边上的中线等于斜边的一半；三条边都相等的三角形是等边三角形，等边三角形的每个内角都是 $60^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $2\\sqrt{2}$ 的正方形 $ABCD$",
          "m": "边长 $BC=2\\sqrt{2}$，对角线平分直角得 $45^\\circ$ 角，且中心 $O$ 到边 $BC$ 的距离为边长的一半 $\\sqrt{2}$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              4,
              "$\\because BC=2\\sqrt{2}$"
            ]
          ]
        },
        {
          "q": "对角线 $AC$，$BD$ 相交于点 $O$",
          "m": "得到 $OB=OC$，$\\angle BOC=90^\\circ$，$\\angle OBE=\\angle OCF=45^\\circ$，这三条是证明 $\\triangle OBE\\cong\\triangle OCF$ 的核心条件。",
          "at": [
            [
              1,
              "$\\therefore OB=OC$，$\\angle BOC=90^\\circ$，$\\angle OBE=\\angle OCF=45^\\circ$"
            ]
          ]
        },
        {
          "q": "$OF\\perp OE$ 交 $CD$ 于点 $F$",
          "m": "$\\angle EOF=90^\\circ$，和 $\\angle BOC=90^\\circ$ 配合能用同角的余角相等得到 $\\angle BOE=\\angle COF$。",
          "at": [
            [
              1,
              "$\\because OF\\perp OE$"
            ]
          ]
        },
        {
          "q": "点 $G$ 为 $EF$ 中点",
          "m": "直角三角形 $OEF$ 和直角三角形 $ECF$ 共用斜边 $EF$，连接 $OG$ 后可得 $OG=CG=GF=\\dfrac{1}{2}EF$。",
          "at": [
            [
              5,
              "$\\because$ 点 $G$ 是斜边 $EF$ 的中点"
            ]
          ]
        },
        {
          "q": "当 $OG=FC$ 时",
          "m": "把 $OG=CG=GF$ 和 $OG=FC$ 连起来，就能得到 $CG=GF=FC$，证明 $\\triangle CFG$ 是等边三角形。",
          "at": [
            [
              5,
              "$\\because OG=FC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确的结论是",
          "m": "对①②③④逐个推证判断，选出全部正确的组合。"
        }
      ],
      "idea": "先证明 $\\triangle OBE\\cong\\triangle OCF$，得到 $OE=OF$ 和 $BE=CF$；由此直接判断①和②，把③的周长转化为 $BC+\\sqrt{2}OE$ 用垂线段最短求最小值，④连接 $OG$ 利用斜边中线证出等边三角形 $CFG$。",
      "steps": [
        {
          "title": "证明 $\\triangle OBE\\cong\\triangle OCF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，对角线 $AC$，$BD$ 交于点 $O$",
            "$\\therefore OB=OC$，$\\angle BOC=90^\\circ$，$\\angle OBE=\\angle OCF=45^\\circ$（正方形对角线相等、互相垂直平分，且平分每个内角）",
            "$\\because OF\\perp OE$",
            "$\\therefore \\angle EOF=90^\\circ$（垂直的定义）",
            "$\\because \\angle BOE+\\angle COE=\\angle BOC=90^\\circ$，$\\angle COF+\\angle COE=\\angle EOF=90^\\circ$",
            "$\\therefore \\angle BOE=\\angle COF$（同角的余角相等）",
            "在 $\\triangle OBE$ 和 $\\triangle OCF$ 中，$\\angle OBE=\\angle OCF$，$OB=OC$，$\\angle BOE=\\angle COF$",
            "$\\therefore \\triangle OBE\\cong\\triangle OCF$（ASA，第一幅图中橙色与蓝色三角形）",
            "$\\therefore OE=OF$，$BE=CF$（全等三角形的对应边相等）"
          ],
          "why": "正方形中心引出两条互相垂直的射线，绕中心 $O$ 旋转 $90^\\circ$ 就能重合，先证全等把动点 $E$、$F$ 的边角关系锁死。"
        },
        {
          "title": "判断结论①",
          "work": [
            "$\\because \\angle EOF=90^\\circ$，$OE=OF$（第 1 步已证）",
            "$\\therefore \\triangle OEF$ 是等腰直角三角形",
            "$\\therefore \\angle OEF=\\dfrac{180^\\circ-90^\\circ}{2}=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
            "$\\therefore$ 结论①正确"
          ],
          "why": "两条腰 $OE$、$OF$ 相等且夹角是直角，立刻得出底角为 $45^\\circ$。"
        },
        {
          "title": "判断结论②",
          "work": [
            "$S_{\\triangle OEF}=\\dfrac{1}{2}OE\\cdot OF=\\dfrac{1}{2}OE^2$（$\\angle EOF=90^\\circ$，$OE=OF$）",
            "当点 $E$ 在边 $BC$ 上运动时，点 $O$ 到点 $E$ 的距离 $OE$ 会随着点 $E$ 的位置变化而变化（点 $E$ 越靠近边 $BC$ 的中点，$OE$ 越短；点 $E$ 越靠近点 $B$ 或点 $C$，$OE$ 越长）",
            "$\\therefore \\triangle OEF$ 的面积 $\\dfrac{1}{2}OE^2$ 会随着 $OE$ 变化而变化，结论②错误"
          ],
          "why": "面积不变的是四边形 $OECF$（始终等于 $\\triangle OBC$ 的面积），不是 $\\triangle OEF$，不能把四边形 $OECF$ 与 $\\triangle OEF$ 混为一谈。"
        },
        {
          "title": "作垂线 $OH\\perp BC$，判断结论③",
          "work": [
            "过点 $O$ 作 $OH\\perp BC$ 于点 $H$（第一幅图中红色虚线）",
            "$\\because BC=2\\sqrt{2}$，$BE=CF$（第 1 步已证）",
            "$\\therefore CE+CF=CE+BE=BC=2\\sqrt{2}$",
            "在等腰直角三角形 $OEF$ 中，$EF=\\sqrt{OE^2+OF^2}=\\sqrt{2OE^2}=\\sqrt{2}OE$（勾股定理）",
            "$\\therefore \\triangle CEF$ 的周长 $=CE+CF+EF=2\\sqrt{2}+\\sqrt{2}OE$",
            "$\\because$ 点 $O$ 是定点，点 $E$ 在边 $BC$ 上，$OH\\perp BC$",
            "$\\therefore$ 当点 $E$ 与点 $H$ 重合时，$OE$ 最短，最小值为 $OH$（垂线段最短）",
            "$\\because$ 正方形边长为 $2\\sqrt{2}$，对角线 $BD=\\sqrt{(2\\sqrt{2})^2+(2\\sqrt{2})^2}=4$，得 $OB=2$",
            "在直角三角形 $OBH$ 中，$\\angle OHB=90^\\circ$，$\\angle OBH=45^\\circ$，$\\therefore \\angle BOH=90^\\circ-45^\\circ=45^\\circ=\\angle OBH$（直角三角形的两个锐角互余）",
            "$\\therefore OH=BH$（等角对等边），由勾股定理 $OH^2+BH^2=OB^2$ 得 $2OH^2=4$，$OH^2=2$，即 $OH=\\sqrt{2}$（且 $BH=\\sqrt{2}=\\dfrac{1}{2}BC$，说明点 $H$ 是边 $BC$ 的中点，动点 $E$ 可以与点 $H$ 重合）",
            "$\\therefore \\triangle CEF$ 周长的最小值 $=2\\sqrt{2}+\\sqrt{2}\\times\\sqrt{2}=2+2\\sqrt{2}$",
            "$\\therefore$ 结论③正确"
          ],
          "why": "把 $CF$ 换成 $BE$ 后，$CE+CF$ 变成了定值 $BC$，求周长最小就只剩下求 $OE$ 最小，用垂线段最短即可解决。"
        },
        {
          "title": "连接 $OG$，判断结论④",
          "work": [
            "连接 $OG$（第二幅图中红色虚线）",
            "$\\because$ 点 $G$ 是斜边 $EF$ 的中点，$\\angle EOF=90^\\circ$，$\\angle ECF=90^\\circ$",
            "$\\therefore OG=\\dfrac{1}{2}EF$，$CG=\\dfrac{1}{2}EF$（直角三角形斜边上的中线等于斜边的一半），又 $GF=\\dfrac{1}{2}EF$（中点的定义）",
            "$\\therefore OG=CG=GF$",
            "$\\because OG=FC$",
            "$\\therefore FC=CG=GF$（等量代换，第二幅图中绿色单短线标出 $OG=CG=GF=FC$）",
            "$\\therefore \\triangle CFG$ 是等边三角形（三条边相等的三角形是等边三角形，第二幅图中绿色三角形）",
            "$\\therefore \\angle EFC=\\angle GFC=60^\\circ$（等边三角形的每个内角都是 $60^\\circ$）",
            "$\\therefore$ 结论④正确",
            "综上，正确的结论是①③④"
          ],
          "why": "$\\triangle OEF$ 和 $\\triangle ECF$ 共用同一条斜边 $EF$，连出 $OG$ 后立刻把 $OG$、$CG$、$GF$ 变成相等的三条线段，结合 $OG=FC$ 就能造出等边三角形。"
        }
      ],
      "crux": 1,
      "end": [
        5,
        "正确的结论是①③④"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 370\"><polygon points=\"183.63,183.63 54.38,312.87 120.18,312.87\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"183.63,183.63 312.87,312.87 312.87,247.07\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"54.38,54.38 54.38,312.87 312.87,312.87 312.87,54.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.38\" y1=\"54.38\" x2=\"312.87\" y2=\"312.87\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.38\" y1=\"312.87\" x2=\"312.87\" y2=\"54.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.63\" y1=\"183.63\" x2=\"120.18\" y2=\"312.87\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.63\" y1=\"183.63\" x2=\"312.87\" y2=\"247.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"120.18\" y1=\"312.87\" x2=\"312.87\" y2=\"247.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.63\" y1=\"183.63\" x2=\"183.63\" y2=\"312.87\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"179.66,191.71 187.74,195.67 191.71,187.6\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"183.63,303.87 192.63,303.87 192.63,312.87\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"87.28\" y1=\"307.87\" x2=\"87.28\" y2=\"317.87\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"307.87\" y1=\"279.97\" x2=\"317.87\" y2=\"279.97\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"157.28\" y1=\"248.66\" x2=\"148.3\" y2=\"244.25\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"155.51\" y1=\"252.25\" x2=\"146.54\" y2=\"247.84\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"248.66\" y1=\"209.98\" x2=\"244.25\" y2=\"218.96\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"252.25\" y1=\"211.74\" x2=\"247.84\" y2=\"220.72\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M65.7,301.56 A16,16 0 0,1 70.38,312.87\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M301.56,301.56 A16,16 0 0,1 312.87,296.87\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"54.38\" cy=\"54.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.38\" y=\"50.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.38\" cy=\"312.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.38\" y=\"326.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"312.87\" cy=\"312.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.87\" y=\"326.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.87\" cy=\"54.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.87\" y=\"50.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"183.63\" cy=\"183.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.63\" y=\"187.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"120.18\" cy=\"312.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"115.18\" y=\"330.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"312.87\" cy=\"247.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.87\" y=\"252.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"183.63\" cy=\"312.87\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"178.63\" y=\"330.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "证明 $\\triangle OBE\\cong\\triangle OCF$（判断①②），并作 $OH\\perp BC$ 求 $OE$ 的最小值（判断③）",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle OBE$（与蓝色 $\\triangle OCF$ 全等）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle OCF$，蓝色单短线标出 $BE=CF$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "绿色双短线标出相等的腰 $OE=OF$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线段 $OH\\perp BC$（$OE$ 的最小值 $OH=\\sqrt{2}$）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 370\"><polygon points=\"312.87,312.87 312.87,218.26 230.94,265.57\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M312.87,218.26 L312.87,235.26 A17,17 0 0,1 298.15,226.76 Z\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"54.38,54.38 54.38,312.87 312.87,312.87 312.87,54.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.38\" y1=\"54.38\" x2=\"312.87\" y2=\"312.87\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.38\" y1=\"312.87\" x2=\"312.87\" y2=\"54.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.63\" y1=\"183.63\" x2=\"149\" y2=\"312.87\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.63\" y1=\"183.63\" x2=\"312.87\" y2=\"218.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149\" y1=\"312.87\" x2=\"312.87\" y2=\"218.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.87\" y1=\"312.87\" x2=\"230.94\" y2=\"265.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.63\" y1=\"183.63\" x2=\"230.94\" y2=\"265.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"181.3,192.32 189.99,194.65 192.32,185.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"312.87,303.87 303.87,303.87 303.87,312.87\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"211.61\" y1=\"222.1\" x2=\"202.95\" y2=\"227.1\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"269.41\" y1=\"293.55\" x2=\"274.41\" y2=\"284.89\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"269.41\" y1=\"237.58\" x2=\"274.41\" y2=\"246.24\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"317.87\" y1=\"265.57\" x2=\"307.87\" y2=\"265.57\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M312.87,235.26 A17,17 0 0,1 298.15,226.76\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"54.38\" cy=\"54.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.38\" y=\"50.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.38\" cy=\"312.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.38\" y=\"326.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"312.87\" cy=\"312.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.87\" y=\"326.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.87\" cy=\"54.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.87\" y=\"50.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"183.63\" cy=\"183.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.63\" y=\"187.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"149\" cy=\"312.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144\" y=\"330.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"312.87\" cy=\"218.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.87\" y=\"223.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"230.94\" cy=\"265.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.94\" y=\"283.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"291\" y=\"248\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">60°</text></svg>",
          "caption": "当 $OG=FC$ 时，连接 $OG$ 得 $OG=CG=GF=FC$，$\\triangle CFG$ 为等边三角形（判断④）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新增中线 $OG$（直角三角形 $OEF$ 斜边上的中线）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "等边三角形 $CFG$，绿色单短线标出四条等长线段 $OG=CG=GF=FC$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "等边三角形的内角 $\\angle EFC=60^\\circ$"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏掉了正确的结论④，连接 $OG$ 可以证出 $\\triangle CFG$ 是等边三角形，从而 $\\angle EFC=60^\\circ$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误把②当成正确的，并漏掉了①和④；面积不变的是四边形 $OECF$，不是 $\\triangle OEF$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了正确的结论③，利用 $CE+CF=BC=2\\sqrt{2}$ 和垂线段最短可求出最小周长是 $2+2\\sqrt{2}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "①③④均成立，②中 $\\triangle OEF$ 面积随 $OE$ 变化而变化，不成立。"
        }
      ],
      "pitfalls": [
        "把“四边形 $OECF$ 的面积不变”错记成“$\\triangle OEF$ 的面积不变”，从而误判②正确。",
        "做结论④时只盯着 $\\triangle OEF$ 忘了用题图里已经画好的中线 $CG$，错失证明等边三角形 $CFG$ 的捷径。"
      ],
      "summary": "正方形中心加垂直旋转模型：先证 $\\triangle OBE\\cong\\triangle OCF$ 得等腰直角三角形和定和 $CE+CF=BC$，求最值找垂线段，遇斜边中点连斜边中线。"
    },
    "11": {
      "answer": "$\\dfrac{5}{3}$",
      "knowledge": [
        {
          "name": "比例的设 $k$ 法与拆项法",
          "content": "已知两个数的比 $\\dfrac{b}{a}=\\dfrac{3}{2}$ 时，可以设 $b=3k$、$a=2k$（$k\\ne 0$）代入求值；也可以先把 $\\dfrac{a+b}{b}$ 拆成 $\\dfrac{a}{b}+1$，再代入 $\\dfrac{a}{b}$ 的倒数值。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{b}{a}=\\frac{3}{2}$",
          "m": "看清分子是 $b$、分母是 $a$，可以设 $b=3k$，$a=2k$（$k\\ne 0$），不要把 $a$ 和 $b$ 弄反。",
          "at": [
            [
              1,
              "设 $b=3k$，$a=2k$（$k\\ne 0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a+b}{b}=$",
          "m": "把 $a=2k$、$b=3k$ 代入分子和分母，约去 $k$ 即可。"
        }
      ],
      "idea": "由 $\\dfrac{b}{a}=\\dfrac{3}{2}$ 设 $b=3k$、$a=2k$（$k\\ne 0$），代入 $\\dfrac{a+b}{b}$ 化简约去 $k$。",
      "steps": [
        {
          "title": "设 $k$ 代入求值",
          "work": [
            "$\\because \\dfrac{b}{a}=\\dfrac{3}{2}$",
            "设 $b=3k$，$a=2k$（$k\\ne 0$）",
            "$\\therefore \\dfrac{a+b}{b}=\\dfrac{2k+3k}{3k}$（代入 $a=2k$，$b=3k$）",
            "$=\\dfrac{5k}{3k}$（分子合并同类项）",
            "$=\\dfrac{5}{3}$（分子、分母同时约去 $k$）"
          ],
          "why": "设 $k$ 法直接把 $a$ 和 $b$ 对应的份数写出来，最不容易把 $\\dfrac{b}{a}$ 和 $\\dfrac{a}{b}$ 看反。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{5}{3}$"
      ],
      "check": "用拆项法再算一遍：由 $\\dfrac{b}{a}=\\dfrac{3}{2}$ 得倒数 $\\dfrac{a}{b}=\\dfrac{2}{3}$，所以 $\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{2}{3}+1=\\dfrac{5}{3}$，结果相同。",
      "pitfalls": [
        "习惯性地把已知看成 $\\dfrac{a}{b}=\\dfrac{3}{2}$，代入 $\\dfrac{a}{b}+1$ 会错填 $\\dfrac{5}{2}$。"
      ],
      "summary": "已知比值求分式的值：先看清谁在分子谁在分母，设份数 $k$ 代入约分最稳妥。"
    },
    "12": {
      "answer": "$2$",
      "knowledge": [
        {
          "name": "平行线加角平分线出等腰三角形",
          "content": "两条平行线被一条直线所截，内错角相等；如果这条截线又是一条角平分线，就会得到同一三角形里的两个角相等，再由“等角对等边”得到等腰三角形。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形两条直角边的平方和等于斜边的平方。已知直角三角形的斜边和一条直角边，就能求出另一条直角边。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "得到 $AD\\parallel BC$，$BC=AD=10$，$\\angle B=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              2,
              "在直角三角形 $ABE$ 中，$\\angle B=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$AD=10$，$AB=6$",
          "m": "$AD=10$ 用来传给 $AE$ 和 $BC$，$AB=6$ 和 $AE=10$ 一起在直角三角形 $ABE$ 里求 $BE$。",
          "at": [
            [
              1,
              "$AD=BC=10$"
            ],
            [
              2,
              "$AB=6$"
            ]
          ]
        },
        {
          "q": "$DE$ 平分 $\\angle AEC$",
          "m": "得到 $\\angle AED=\\angle DEC$，与平行线得到的内错角相等连起来就能推出 $AE=AD$。",
          "at": [
            [
              1,
              "$\\because DE$ 平分 $\\angle AEC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$CE$ 的长",
          "m": "先算出 $BE$，再用 $BC-BE$ 求出 $CE$。"
        }
      ],
      "idea": "用矩形对边平行和角平分线证出 $\\triangle ADE$ 是等腰三角形，得到 $AE=AD=10$，再在直角三角形 $ABE$ 中用勾股定理求 $BE$，最后用 $BC$ 减 $BE$ 得 $CE$。",
      "steps": [
        {
          "title": "证明 $AE=AD=10$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore AD\\parallel BC$，$AD=BC=10$，$\\angle B=90^\\circ$（矩形的对边平行且相等，四个角都是直角）",
            "$\\therefore \\angle ADE=\\angle DEC$（两直线平行，内错角相等）",
            "$\\because DE$ 平分 $\\angle AEC$",
            "$\\therefore \\angle AED=\\angle DEC$（角平分线的定义）",
            "$\\therefore \\angle ADE=\\angle AED$（等量代换）",
            "$\\therefore AE=AD=10$（等角对等边）"
          ],
          "why": "看到矩形对边平行又给角平分线，立刻把相等的角传递到 $\\triangle ADE$ 里，就能把 $AD$ 的长度搬到 $AE$ 上。"
        },
        {
          "title": "在直角三角形 $ABE$ 中求 $BE$，再求 $CE$",
          "work": [
            "在直角三角形 $ABE$ 中，$\\angle B=90^\\circ$，$AB=6$，$AE=10$",
            "$\\therefore BE=\\sqrt{AE^2-AB^2}=\\sqrt{10^2-6^2}=\\sqrt{100-36}=\\sqrt{64}=8$（勾股定理）",
            "$\\therefore CE=BC-BE=10-8=2$"
          ],
          "why": "点 $E$ 在边 $BC$ 上，$BC=10$ 已知道，算出 $BE$ 后相减就是 $CE$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore CE=BC-BE=10-8=2$"
      ],
      "check": "用角平分线判定再验一遍：当 $CE=2$ 时，$BE=8$，在直角三角形 $ABE$ 中得 $AE=\\sqrt{6^2+8^2}=10$。在 $\\triangle ADE$ 中，以 $AD=10$ 为底、高为 $AB=6$，得 $S_{\\triangle ADE}=\\dfrac{1}{2}\\times 10\\times 6=30$；改以 $AE=10$ 为底，则点 $D$ 到 $AE$ 的距离为 $\\dfrac{2\\times 30}{10}=6$，恰好等于点 $D$ 到 $EC$ 的距离 $CD=6$。角的内部到角两边距离相等的点在角的平分线上，所以 $DE$ 确实平分 $\\angle AEC$。",
      "pitfalls": [
        "把求出的 $BE=8$ 直接当成答案填进去，忘记题目问的是 $CE$ 而不是 $BE$。",
        "误以为 $DE$ 平分的是 $\\angle ADC$，算成 $CE=CD=6$。"
      ],
      "summary": "矩形里出现角平分线，先用“平行加角平分线”找等腰三角形，再用勾股定理算边长。"
    },
    "13": {
      "answer": "$20$",
      "knowledge": [
        {
          "name": "三角形的中位线定理",
          "content": "连接三角形两边中点的线段叫作三角形的中位线。三角形的中位线平行于第三边，并且等于第三边的一半。遇到四边形各边中点连成的“中点四边形”时，把原四边形沿对角线分成两个三角形来用中位线定理。"
        },
        {
          "name": "矩形的判定与面积",
          "content": "有一个角是直角的平行四边形是矩形，矩形的面积等于长乘宽。"
        }
      ],
      "keys": [
        {
          "q": "$A_1$，$B_1$，$C_1$，$D_1$ 是四边形 $ABCD$ 的中点四边形",
          "m": "点 $A_1$，$B_1$，$C_1$，$D_1$ 分别是四条边 $AB$，$BC$，$CD$，$DA$ 的中点，连线都是各三角形的中位线。",
          "at": [
            [
              1,
              "点 $A_1$，$B_1$，$C_1$，$D_1$ 分别是边 $AB$，$BC$，$CD$，$DA$ 的中点"
            ]
          ]
        },
        {
          "q": "$AC=8$，$BD=10$",
          "m": "中位线等于对应对角线的一半，因此中点四边形的两条邻边长分别是 $4$ 和 $5$。",
          "at": [
            [
              1,
              "$A_1B_1=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 8=4$"
            ],
            [
              2,
              "$A_1D_1=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 10=5$"
            ]
          ]
        },
        {
          "q": "对角线 $AC$，$BD$ 互相垂直",
          "m": "中点四边形的邻边分别平行于 $AC$ 和 $BD$，所以邻边也互相垂直，中点四边形是矩形。",
          "at": [
            [
              2,
              "$\\because AC\\perp BD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "四边形 $A_1B_1C_1D_1$ 的面积",
          "m": "先证明四边形 $A_1B_1C_1D_1$ 是矩形，再把长和宽相乘。"
        }
      ],
      "idea": "用三角形中位线定理证出四边形 $A_1B_1C_1D_1$ 是平行四边形并求出邻边长，再由 $AC\\perp BD$ 推出邻边垂直，证明四边形 $A_1B_1C_1D_1$ 是矩形后用长乘宽算面积。",
      "steps": [
        {
          "title": "用中位线定理证明四边形 $A_1B_1C_1D_1$ 是平行四边形",
          "work": [
            "$\\because$ 点 $A_1$，$B_1$，$C_1$，$D_1$ 分别是边 $AB$，$BC$，$CD$，$DA$ 的中点",
            "$\\therefore$ 在 $\\triangle ABC$ 中，$A_1B_1\\parallel AC$，$A_1B_1=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 8=4$（三角形中位线定理）",
            "在 $\\triangle ADC$ 中，$D_1C_1\\parallel AC$，$D_1C_1=\\dfrac{1}{2}AC=4$（三角形中位线定理）",
            "$\\therefore A_1B_1\\parallel D_1C_1$ 且 $A_1B_1=D_1C_1$（平行于同一直线的两直线平行，等量代换）",
            "$\\therefore$ 四边形 $A_1B_1C_1D_1$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）"
          ],
          "why": "对角线 $AC$ 把原四边形分成 $\\triangle ABC$ 和 $\\triangle ADC$，正好分别得到一组对边平行且相等。"
        },
        {
          "title": "证明四边形 $A_1B_1C_1D_1$ 是矩形并求面积",
          "work": [
            "在 $\\triangle ABD$ 中，$A_1$，$D_1$ 分别是 $AB$，$AD$ 的中点",
            "$\\therefore A_1D_1\\parallel BD$，$A_1D_1=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 10=5$（三角形中位线定理）",
            "$\\because AC\\perp BD$，$A_1B_1\\parallel AC$",
            "$\\therefore A_1B_1\\perp BD$（两条平行线中一条垂直于某直线，另一条也垂直于该直线）",
            "$\\because A_1D_1\\parallel BD$",
            "$\\therefore A_1B_1\\perp A_1D_1$，即 $\\angle D_1A_1B_1=90^\\circ$（垂直于平行线中的一条直线，也垂直于另一条直线）",
            "$\\therefore$ 平行四边形 $A_1B_1C_1D_1$ 是矩形（有一个角是直角的平行四边形是矩形）",
            "$\\therefore S_{\\text{矩形}A_1B_1C_1D_1}=A_1B_1\\times A_1D_1=4\\times 5=20$"
          ],
          "why": "有了平行四边形，再加上对角线垂直传递过来的一个直角，就确定是矩形，面积直接长乘宽。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore S_{\\text{矩形}A_1B_1C_1D_1}=A_1B_1\\times A_1D_1=4\\times 5=20$"
      ],
      "check": "用面积关系再验一遍：对角线互相垂直的四边形 $ABCD$ 的面积为 $\\dfrac{1}{2}AC\\cdot BD=\\dfrac{1}{2}\\times 8\\times 10=40$；任意四边形的中点四边形面积都等于原四边形面积的一半，即 $\\dfrac{1}{2}\\times 40=20$，完全一致。",
      "pitfalls": [
        "把中点四边形的面积算成原四边形面积 $40$，忘记了中点四边形的边长是原对角线的一半，面积是 $\\dfrac{1}{2}\\times 40=20$。",
        "错用“对角线乘积的一半”去算 $4\\times 5\\div 2=10$。$4$ 和 $5$ 是矩形的邻边长，不是对角线，矩形面积直接是 $4\\times 5=20$。"
      ],
      "summary": "对角线互相垂直的四边形，它的中点四边形是矩形，长和宽分别是两条对角线的一半。"
    },
    "14": {
      "answer": "$\\dfrac{24}{5}$",
      "knowledge": [
        {
          "name": "矩形的对角线性质",
          "content": "矩形的对角线相等且互相平分，两条对角线把矩形分成面积相等的四个三角形，每个小三角形的面积都是矩形面积的 $\\dfrac{1}{4}$。"
        },
        {
          "name": "等面积法",
          "content": "用两种不同的方式表示同一个三角形的面积，列出等式求未知的高（或两条高的和）。遇到动点到两条等长线段的垂线段之和时，连线分割三角形用等面积法最简便。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "对角线相等且互相平分，交点 $O$ 满足 $OA=OD=\\dfrac{1}{2}BD$，且 $\\angle BAD=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ]
          ]
        },
        {
          "q": "$AB=6$，$AD=8$",
          "m": "用勾股定理算出对角线 $BD=10$，就能得到 $OA=OD=5$，还能算出 $\\triangle AOD$ 的面积。",
          "at": [
            [
              1,
              "$BD=\\sqrt{AB^2+AD^2}=\\sqrt{6^2+8^2}=\\sqrt{36+64}=10$"
            ],
            [
              2,
              "$S_{\\triangle ABD}=\\dfrac{1}{2}AB\\cdot AD=\\dfrac{1}{2}\\times 6\\times 8=24$"
            ]
          ]
        },
        {
          "q": "$PE\\perp AC$ 于 $E$，$PF\\perp BD$ 于 $F$",
          "m": "连接 $PO$ 后，$PE$ 就是 $\\triangle AOP$ 底边 $OA$ 上的高，$PF$ 就是 $\\triangle DOP$ 底边 $OD$ 上的高。",
          "at": [
            [
              3,
              "$\\because PE\\perp AC$，$PF\\perp BD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$PE+PF$ 的值",
          "m": "不需要单独求 $PE$ 和 $PF$，把它们放进同一个面积等式里整体求出和。"
        }
      ],
      "idea": "设对角线 $AC$、$BD$ 交于点 $O$，连接 $PO$ 把 $\\triangle AOD$ 分成 $\\triangle AOP$ 和 $\\triangle DOP$，分别用底乘高除以 $2$ 表示面积，再用总面积等于 $S_{\\triangle AOD}$ 整体求出 $PE+PF$。",
      "steps": [
        {
          "title": "求对角线一半的长 $OA$ 和 $OD$",
          "work": [
            "设矩形的对角线 $AC$ 与 $BD$ 交于点 $O$",
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore \\angle BAD=90^\\circ$，$AC=BD$，$OA=\\dfrac{1}{2}AC$，$OD=\\dfrac{1}{2}BD$（矩形的四个角都是直角，对角线相等且互相平分）",
            "在直角三角形 $ABD$ 中，$BD=\\sqrt{AB^2+AD^2}=\\sqrt{6^2+8^2}=\\sqrt{36+64}=10$（勾股定理）",
            "$\\therefore OA=OD=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times 10=5$"
          ],
          "why": "后面用等面积法要把 $OA$ 和 $OD$ 当作两个小三角形的底，而且它们相等才能把 $PE+PF$ 合并到括号里。"
        },
        {
          "title": "求 $\\triangle AOD$ 的面积",
          "work": [
            "在直角三角形 $ABD$ 中，$S_{\\triangle ABD}=\\dfrac{1}{2}AB\\cdot AD=\\dfrac{1}{2}\\times 6\\times 8=24$",
            "$\\because$ 点 $O$ 是 $BD$ 的中点",
            "$\\therefore OB=OD$，$\\triangle AOB$ 和 $\\triangle AOD$ 等底同高",
            "$\\therefore S_{\\triangle AOD}=\\dfrac{1}{2}S_{\\triangle ABD}=\\dfrac{1}{2}\\times 24=12$（等底同高的两个三角形面积相等）"
          ],
          "why": "算出 $\\triangle AOD$ 的确切面积，等面积法等号左边就有了具体数字。"
        },
        {
          "title": "连接 $PO$，用等面积法求 $PE+PF$",
          "work": [
            "连接 $PO$（图中红色虚线），$\\triangle AOD$ 被分成 $\\triangle AOP$（图中橙色三角形）和 $\\triangle DOP$（图中蓝色三角形）",
            "$\\because PE\\perp AC$，$PF\\perp BD$，且点 $O$ 分别在 $AC$、$BD$ 上",
            "$\\therefore S_{\\triangle AOP}=\\dfrac{1}{2}OA\\cdot PE$，$S_{\\triangle DOP}=\\dfrac{1}{2}OD\\cdot PF$（三角形的面积等于底乘高除以 $2$）",
            "$\\because S_{\\triangle AOP}+S_{\\triangle DOP}=S_{\\triangle AOD}$",
            "$\\therefore \\dfrac{1}{2}OA\\cdot PE+\\dfrac{1}{2}OD\\cdot PF=12$",
            "$\\dfrac{1}{2}\\times 5\\cdot PE+\\dfrac{1}{2}\\times 5\\cdot PF=12$（代入 $OA=OD=5$）",
            "$\\dfrac{5}{2}(PE+PF)=12$（提取公因式 $\\dfrac{5}{2}$）",
            "$PE+PF=12\\times\\dfrac{2}{5}=\\dfrac{24}{5}$（两边都乘 $\\dfrac{2}{5}$）"
          ],
          "why": "点 $P$ 是动点，$PE$ 和 $PF$ 各自都在变，不能单算；连 $PO$ 后 $PE$、$PF$ 成了等底的两个三角形的高，正好打包求出它们的和。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$PE+PF=12\\times\\dfrac{2}{5}=\\dfrac{24}{5}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 325.25\"><polygon points=\"48.68,52.34 195,162.08 165.74,52.34\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"341.32,52.34 195,162.08 165.74,52.34\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"48.68,52.34 48.68,271.82 341.32,271.82 341.32,52.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.68\" y1=\"52.34\" x2=\"341.32\" y2=\"271.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.68\" y1=\"271.82\" x2=\"341.32\" y2=\"52.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"165.74\" y1=\"52.34\" x2=\"123.6\" y2=\"108.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"165.74\" y1=\"52.34\" x2=\"228.95\" y2=\"136.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"165.74\" y1=\"52.34\" x2=\"195\" y2=\"162.08\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"128.4,102.12 134.8,106.92 130,113.32\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"224.15,130.22 217.75,135.02 222.55,141.42\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"48.68\" cy=\"52.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.68\" y=\"48.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"48.68\" cy=\"271.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.68\" y=\"285.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"341.32\" cy=\"271.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"347.32\" y=\"285.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"341.32\" cy=\"52.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"347.32\" y=\"48.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"165.74\" cy=\"52.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"160.74\" y=\"43.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"195\" cy=\"162.08\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"190\" y=\"183.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">O</text><circle cx=\"123.6\" cy=\"108.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.6\" y=\"120.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"228.95\" cy=\"136.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.95\" y=\"149.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"33.68\" y=\"167.08\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"191\" y=\"288.82\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">8</text></svg>",
          "caption": "设对角线交点为 $O$，连接 $PO$，用 $S_{\\triangle AOP}+S_{\\triangle DOP}=S_{\\triangle AOD}$ 整体求 $PE+PF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新增辅助线 $PO$ 及对角线交点 $O$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle AOP$（底为 $OA=5$，高为 $PE$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle DOP$（底为 $OD=5$，高为 $PF$）"
            }
          ]
        }
      ],
      "check": "取特殊位置检验：因为 $PE+PF$ 是定值，令动点 $P$ 与点 $A$ 重合，此时 $PE=0$，$PF$ 是直角三角形 $ABD$ 斜边 $BD$ 上的高，由 $\\dfrac{1}{2}AB\\cdot AD=\\dfrac{1}{2}BD\\cdot PF$ 得 $PF=\\dfrac{6\\times 8}{10}=\\dfrac{24}{5}$，所以 $PE+PF=0+\\dfrac{24}{5}=\\dfrac{24}{5}$，结果正确。",
      "pitfalls": [
        "把 $\\triangle AOD$ 的面积错算成矩形面积的一半 $24$，会错填 $\\dfrac{48}{5}$。$\\triangle AOD$ 只是矩形的 $\\dfrac{1}{4}$，面积是 $12$。",
        "列面积式子时忘了除以 $2$，写成 $5(PE+PF)=12$，会错填 $\\dfrac{12}{5}$。"
      ],
      "summary": "看到动点到两条相等线段的垂线段之和，连顶点到动点，用等面积法整体求解。"
    },
    "15": {
      "answer": "$90^\\circ-2\\alpha$",
      "knowledge": [
        {
          "name": "正方形中的半角模型（截长补短构造全等）",
          "content": "在正方形 $ABCD$ 中，当顶点 $A$ 引出的两条射线夹角为 $45^\\circ$（正好是 $90^\\circ$ 的一半）时，把其中一个直角三角形旋转补到另一条边外侧（即延长 $CB$ 到 $G$ 使 $BG=DF$，连接 $AG$），连续证明两次 SAS 全等，就能把分散的角和边聚在一起。"
        },
        {
          "name": "直角三角形的两锐角互余与平角定义",
          "content": "直角三角形两个锐角的和等于 $90^\\circ$；一条直线上相邻的几个角组成平角，它们的和等于 $180^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边相等（$AB=AD$），四个角都是 $90^\\circ$（$\\angle B=\\angle C=\\angle D=\\angle BAD=90^\\circ$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              3,
              "$\\because \\angle B=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle EAF=45^\\circ$",
          "m": "$\\angle EAF=45^\\circ$ 恰好是 $\\angle BAD=90^\\circ$ 的一半，说明剩下两个角 $\\angle BAE+\\angle DAF=45^\\circ$，这是凑出第二次全等的关键。",
          "at": [
            [
              2,
              "$\\because \\angle BAD=90^\\circ$，$\\angle EAF=45^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle BAE=\\alpha$",
          "m": "在直角三角形 $ABE$ 中立刻算出 $\\angle AEB=90^\\circ-\\alpha$，再由全等传给 $\\angle AEF$。",
          "at": [
            [
              3,
              "$\\angle BAE=\\alpha$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle EFC$",
          "m": "先算出 $\\angle FEC$，再在直角三角形 $ECF$ 中用 $90^\\circ$ 减去 $\\angle FEC$。"
        }
      ],
      "idea": "延长 $CB$ 至点 $G$ 使 $BG=DF$，连接 $AG$，先证 $\\triangle ABG\\cong\\triangle ADF$ 把 $\\angle DAF$ 搬到 $\\angle BAE$ 旁边凑出 $45^\\circ$，再证 $\\triangle AEG\\cong\\triangle AEF$ 得到 $\\angle AEF=\\angle AEB$，最后由平角和直角三角形互余算出 $\\angle EFC$。",
      "steps": [
        {
          "title": "作辅助线，证明 $\\triangle ABG\\cong\\triangle ADF$",
          "work": [
            "延长 $CB$ 至点 $G$，使 $BG=DF$，连接 $AG$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AB=AD$，$\\angle ABC=\\angle D=\\angle C=\\angle BAD=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because$ 点 $G$ 在 $CB$ 的延长线上",
            "$\\therefore \\angle ABG=180^\\circ-\\angle ABC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "$\\therefore \\angle ABG=\\angle D$",
            "在 $\\triangle ABG$ 和 $\\triangle ADF$ 中，$AB=AD$，$\\angle ABG=\\angle D$，$BG=DF$",
            "$\\therefore \\triangle ABG\\cong\\triangle ADF$（SAS，图中两个橙色三角形）",
            "$\\therefore AG=AF$，$\\angle BAG=\\angle DAF$（全等三角形的对应边相等，对应角相等）"
          ],
          "why": "$\\angle BAE$ 和 $\\angle DAF$ 分开在 $45^\\circ$ 角的两边，把 $\\triangle ADF$ 补到 $AB$ 左侧变成 $\\triangle ABG$，就能让这两个角拼在一起。"
        },
        {
          "title": "证明 $\\triangle AEG\\cong\\triangle AEF$，得到 $\\angle AEF=\\angle AEB$",
          "work": [
            "$\\because \\angle BAD=90^\\circ$，$\\angle EAF=45^\\circ$",
            "$\\therefore \\angle BAE+\\angle DAF=90^\\circ-45^\\circ=45^\\circ$",
            "$\\because \\angle BAG=\\angle DAF$（第 1 步已证）",
            "$\\therefore \\angle EAG=\\angle BAE+\\angle BAG=45^\\circ=\\angle EAF$",
            "在 $\\triangle AEG$ 和 $\\triangle AEF$ 中，$AE=AE$（公共边），$\\angle EAG=\\angle EAF$，$AG=AF$",
            "$\\therefore \\triangle AEG\\cong\\triangle AEF$（SAS）",
            "$\\therefore \\angle AEF=\\angle AEG$（全等三角形的对应角相等）",
            "$\\because$ 点 $G$，$B$，$E$ 在同一条直线上，点 $B$ 在点 $G$ 和点 $E$ 之间",
            "$\\therefore \\angle AEG$ 就是 $\\angle AEB$，即 $\\angle AEF=\\angle AEB$"
          ],
          "why": "凑出 $45^\\circ$ 夹角和相等的边 $AG=AF$，正好再证一次 SAS 全等，从而把 $\\angle AEF$ 转化成容易算的 $\\angle AEB$。"
        },
        {
          "title": "用 $\\alpha$ 依次算出 $\\angle AEB$、$\\angle FEC$ 和 $\\angle EFC$",
          "work": [
            "在直角三角形 $ABE$ 中，$\\because \\angle B=90^\\circ$，$\\angle BAE=\\alpha$",
            "$\\therefore \\angle AEB=90^\\circ-\\alpha$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle AEF=\\angle AEB=90^\\circ-\\alpha$（等量代换）",
            "$\\because$ 点 $B$，$E$，$C$ 在同一条直线上",
            "$\\therefore \\angle AEB+\\angle AEF+\\angle FEC=180^\\circ$（平角是 $180^\\circ$）",
            "$\\therefore \\angle FEC=180^\\circ-(90^\\circ-\\alpha)-(90^\\circ-\\alpha)=2\\alpha$（去括号并合并同类项）",
            "在直角三角形 $ECF$ 中，$\\because \\angle C=90^\\circ$",
            "$\\therefore \\angle EFC=90^\\circ-\\angle FEC=90^\\circ-2\\alpha$（直角三角形的两个锐角互余）"
          ],
          "why": "通过点 $E$ 处的平角算出 $\\angle FEC=2\\alpha$，再在直角三角形 $ECF$ 中求余角就得到 $\\angle EFC$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore \\angle EFC=90^\\circ-\\angle FEC=90^\\circ-2\\alpha$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 313.11\"><polygon points=\"156.46,49.57 156.46,259.35 49.57,259.35\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"156.46,49.57 366.24,49.57 366.24,156.46\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"156.46,49.57 156.46,259.35 366.24,259.35 366.24,49.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.46\" y1=\"49.57\" x2=\"224.62\" y2=\"259.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.46\" y1=\"49.57\" x2=\"366.24\" y2=\"156.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.62\" y1=\"259.35\" x2=\"366.24\" y2=\"156.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.46\" y1=\"259.35\" x2=\"49.57\" y2=\"259.35\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.46\" y1=\"49.57\" x2=\"49.57\" y2=\"259.35\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"156.46,251.35 148.46,251.35 148.46,259.35\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"358.24,49.57 358.24,57.57 366.24,57.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"103.01\" y1=\"264.35\" x2=\"103.01\" y2=\"254.35\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"371.24\" y1=\"103.01\" x2=\"361.24\" y2=\"103.01\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"108.37\" y1=\"154.95\" x2=\"99.46\" y2=\"150.41\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"106.56\" y1=\"158.51\" x2=\"97.65\" y2=\"153.97\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"261.84\" y1=\"97.65\" x2=\"257.3\" y2=\"106.56\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"265.4\" y1=\"99.46\" x2=\"260.86\" y2=\"108.37\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M165.73,78.1 A30,30 0 0,1 156.46,79.57\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M156.46,71.57 A22,22 0 0,1 146.47,69.17\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M178.46,49.57 A22,22 0 0,1 176.06,59.55\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"156.46\" cy=\"49.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"148.46\" y=\"40.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"156.46\" cy=\"259.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.46\" y=\"277.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"366.24\" cy=\"259.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.24\" y=\"273.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"366.24\" cy=\"49.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.24\" y=\"45.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"224.62\" cy=\"259.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"220.62\" y=\"277.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"366.24\" cy=\"156.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"374.24\" y=\"161.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"49.57\" cy=\"259.35\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"33.57\" y=\"273.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"164.27\" y=\"129.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">α</text></svg>",
          "caption": "延长 $CB$ 至 $G$ 使 $BG=DF$ 并连接 $AG$，连证两次 SAS 全等得 $\\angle AEF=\\angle AEB$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新增辅助线 $BG$、$AG$，红色单短线标出 $BG=DF$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "第一次全等的两个三角形 $\\triangle ABG\\cong\\triangle ADF$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "蓝色双短线标出 $AG=AF$，蓝弧标出 $\\angle BAE=\\alpha$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "绿弧标出相等的角 $\\angle BAG=\\angle DAF$"
            }
          ]
        }
      ],
      "check": "取特殊值检验：若 $\\alpha=22.5^\\circ$，则 $\\angle BAE=\\angle DAF=22.5^\\circ$，图形关于对角线 $AC$ 对称，得 $BE=DF$、$CE=CF$，直角三角形 $ECF$ 为等腰直角三角形，$\\angle EFC=45^\\circ$。代入 $90^\\circ-2\\alpha=90^\\circ-2\\times 22.5^\\circ=45^\\circ$，结果吻合。",
      "pitfalls": [
        "算 $\\angle FEC=180^\\circ-(90^\\circ-\\alpha)-(90^\\circ-\\alpha)$ 时去括号漏变号，把 $+\\alpha$ 算成 $-\\alpha$。",
        "算出 $\\angle FEC=2\\alpha$ 后误以为就是题目所求，忘记题目问的是 $\\angle EFC$，还要用 $90^\\circ$ 减一次。"
      ],
      "summary": "正方形里遇 $45^\\circ$ 半角：旋转补全等（延长一边截等长线段），连证两次 SAS 全等，把角度都转到直角三角形里算。"
    },
    "16": {
      "answer": "（1）$x_1=4$，$x_2=-4$；（2）$x_1=-3+\\sqrt{5}$，$x_2=-3-\\sqrt{5}$；（3）$x_1=x_2=\\dfrac{1}{2}$；（4）无实数根；（5）$x_1=1$，$x_2=4$；（6）$x_1=6$，$x_2=-1$",
      "knowledge": [
        {
          "name": "一元二次方程的四种常用解法",
          "content": "按特点选最简便的方法：缺一次项（$ax^2=c$）用直接开平方法；能看出公因式或十字相乘用因式分解法；二次项系数为 $1$ 且一次项系数为偶数用配方法；其余先算判别式 $\\Delta=b^2-4ac$，若 $\\Delta<0$ 直接判无实数根，若 $\\Delta\\ge 0$ 用求根公式。"
        }
      ],
      "keys": [
        {
          "q": "$2x^2=32$",
          "m": "没有一次项，两边先除以 $2$ 再直接开平方最简便。",
          "at": [
            [
              1,
              "$2x^2=32$"
            ]
          ]
        },
        {
          "q": "$x^2+6x+4=0$",
          "m": "二次项系数是 $1$，一次项系数 $6$ 是偶数，用配方法计算最简单。",
          "at": [
            [
              2,
              "$x^2+6x+4=0$"
            ]
          ]
        },
        {
          "q": "$4(x^2-x)=-1$",
          "m": "展开移项后是 $4x^2-4x+1=0$，正好是完全平方式 $(2x-1)^2=0$。",
          "at": [
            [
              3,
              "$4(x^2-x)=-1$"
            ]
          ]
        },
        {
          "q": "$2x^2-x+1=0$",
          "m": "不容易因式分解，先算判别式 $\\Delta=b^2-4ac$ 看有没有实数根。",
          "at": [
            [
              4,
              "$2x^2-x+1=0$"
            ]
          ]
        },
        {
          "q": "$(x-1)^2=3x-3$",
          "m": "右边 $3x-3=3(x-1)$ 与左边有公因式 $(x-1)$，必须移项提公因式，绝对不能两边同时除以 $(x-1)$。",
          "at": [
            [
              5,
              "$(x-1)^2=3x-3$"
            ]
          ]
        },
        {
          "q": "$x^2-5x-6=0$",
          "m": "常数项 $-6=(-6)\\times 1$ 且 $-6+1=-5$，直接用因式分解法最快。",
          "at": [
            [
              6,
              "$x^2-5x-6=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解下列一元二次方程",
          "m": "依次选择合适的方法解出 $6$ 道方程，有根写全 $x_1$、$x_2$，无根写明无实数根。"
        }
      ],
      "idea": "观察每道方程的结构特点，分别选用直接开平方法、配方法、完全平方公式、判别式法和因式分解法求解。",
      "steps": [
        {
          "title": "（1）直接开平方法解 $2x^2=32$",
          "work": [
            "$2x^2=32$",
            "$x^2=16$（两边都除以 $2$）",
            "$x=\\pm 4$（直接开平方，$16$ 的平方根是 $4$ 和 $-4$）",
            "$\\therefore x_1=4$，$x_2=-4$"
          ],
          "why": "方程不含一次项，化出 $x^2=16$ 后直接开平方最快。"
        },
        {
          "title": "（2）配方法解 $x^2+6x+4=0$",
          "work": [
            "$x^2+6x+4=0$",
            "$x^2+6x=-4$（移项）",
            "$x^2+6x+9=-4+9$（两边同时加一次项系数 $6$ 一半的平方 $3^2=9$）",
            "$(x+3)^2=5$（左边写成完全平方式）",
            "$x+3=\\pm\\sqrt{5}$（直接开平方）",
            "$x=-3\\pm\\sqrt{5}$（移项）",
            "$\\therefore x_1=-3+\\sqrt{5}$，$x_2=-3-\\sqrt{5}$"
          ],
          "why": "二次项系数是 $1$ 且一次项系数 $6$ 是偶数，配方不用分母，不容易算错。"
        },
        {
          "title": "（3）整理后用完全平方公式解 $4(x^2-x)=-1$",
          "work": [
            "$4(x^2-x)=-1$",
            "$4x^2-4x=-1$（去括号）",
            "$4x^2-4x+1=0$（移项）",
            "$(2x-1)^2=0$（左边正好是完全平方式）",
            "$2x-1=0$",
            "$\\therefore x_1=x_2=\\dfrac{1}{2}$"
          ],
          "why": "先化为一般形式，认出 $4x^2-4x+1=(2x-1)^2$ 后一步得出重根，注意两个相等的实数根要写成 $x_1=x_2=\\dfrac{1}{2}$。"
        },
        {
          "title": "（4）用判别式判断 $2x^2-x+1=0$",
          "work": [
            "$2x^2-x+1=0$ 中，$a=2$，$b=-1$，$c=1$",
            "$\\Delta=b^2-4ac=(-1)^2-4\\times 2\\times 1$（代入 $a$，$b$，$c$）",
            "$=1-8=-7$",
            "$\\because \\Delta=-7<0$",
            "$\\therefore$ 原方程无实数根"
          ],
          "why": "公式法第一步先算判别式，发现小于 $0$ 就能直接停下写结论。"
        },
        {
          "title": "（5）移项提公因式解 $(x-1)^2=3x-3$",
          "work": [
            "$(x-1)^2=3x-3$",
            "$(x-1)^2=3(x-1)$（右边提出公因数 $3$）",
            "$(x-1)^2-3(x-1)=0$（移项）",
            "$(x-1)(x-1-3)=0$（提取公因式 $(x-1)$）",
            "$(x-1)(x-4)=0$（括号内合并常数）",
            "$x-1=0$ 或 $x-4=0$",
            "$\\therefore x_1=1$，$x_2=4$"
          ],
          "why": "两边都有因式 $(x-1)$，移项提公因式可以保留 $x-1=0$ 这个根，防止漏根。"
        },
        {
          "title": "（6）因式分解法解 $x^2-5x-6=0$",
          "work": [
            "$x^2-5x-6=0$",
            "因为 $(-6)\\times 1=-6$ 且 $(-6)+1=-5$，分解因式得 $(x-6)(x+1)=0$",
            "$x-6=0$ 或 $x+1=0$",
            "$\\therefore x_1=6$，$x_2=-1$"
          ],
          "why": "二次项系数为 $1$，常数项 $-6$ 拆成 $-6$ 和 $1$ 正好凑出一次项系数 $-5$，分解因式最快。"
        }
      ],
      "crux": 5,
      "end": [
        6,
        "$\\therefore x_1=6$，$x_2=-1$"
      ],
      "pitfalls": [
        "第（5）小题在 $(x-1)^2=3(x-1)$ 两边直接同时除以 $(x-1)$，会漏掉 $x_1=1$ 这个根。",
        "第（6）小题把 $-6$ 错拆成 $-2$ 和 $-3$（积是 $+6$ 不是 $-6$），会错解成 $x_1=2$，$x_2=3$。"
      ],
      "summary": "解一元二次方程先看形式选方法，遇到两边都有含 $x$ 的公因式时，必须移项提公因式，不能直接约去。"
    },
    "17": {
      "answer": "$\\triangle ABC\\sim\\triangle ADE$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果一个三角形的两个角分别与另一个三角形的两个角相等，那么这两个三角形相似（简记为 AA）。书写相似时，对应顶点必须按相同的顺序排列。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle 1=\\angle 2$",
          "m": "两个角分别加上中间夹着的同一个角 $\\angle DAC$，就能凑出 $\\triangle ABC$ 和 $\\triangle ADE$ 中的一对对应角。",
          "at": [
            [
              1,
              "$\\because \\angle 1=\\angle 2$（已知）"
            ]
          ]
        },
        {
          "q": "$\\angle 1$ 是 $\\angle BAD$，$\\angle 2$ 是 $\\angle CAE$，$\\angle DAC$ 夹在射线 $AD$ 与 $AC$ 之间",
          "src": "题图",
          "m": "从题图看出 $\\angle BAC=\\angle 1+\\angle DAC$，$\\angle DAE=\\angle 2+\\angle DAC$。",
          "at": [
            [
              1,
              "$\\therefore \\angle 1+\\angle DAC=\\angle 2+\\angle DAC$"
            ]
          ]
        },
        {
          "q": "$\\angle B=\\angle D$",
          "m": "$\\angle B=\\angle D$ 直接给出了第二对相等的对应角。",
          "at": [
            [
              2,
              "$\\angle B=\\angle D$（已知）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABC\\sim\\triangle ADE$",
          "m": "找出两对分别相等的对应角即可证明相似。"
        }
      ],
      "idea": "把已知的 $\\angle 1=\\angle 2$ 两边同时加上中间的 $\\angle DAC$ 得到 $\\angle BAC=\\angle DAE$，再结合已知的 $\\angle B=\\angle D$，由两角分别相等证得相似。",
      "steps": [
        {
          "title": "由 $\\angle 1=\\angle 2$ 证明 $\\angle BAC=\\angle DAE$",
          "work": [
            "$\\because \\angle 1=\\angle 2$（已知）",
            "$\\therefore \\angle 1+\\angle DAC=\\angle 2+\\angle DAC$（等式的性质，两边同时加上同一个角 $\\angle DAC$）",
            "即 $\\angle BAC=\\angle DAE$"
          ],
          "why": "$\\angle 1$ 和 $\\angle 2$ 都不是 $\\triangle ABC$ 与 $\\triangle ADE$ 的内角，加上公共部分 $\\angle DAC$ 后正好变成两个三角形的内角 $\\angle BAC$ 和 $\\angle DAE$。"
        },
        {
          "title": "由两角分别相等证明三角形相似",
          "work": [
            "在 $\\triangle ABC$ 和 $\\triangle ADE$ 中：",
            "$\\angle BAC=\\angle DAE$（已证）",
            "$\\angle B=\\angle D$（已知）",
            "$\\therefore \\triangle ABC\\sim\\triangle ADE$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个三角形已经有两对对应角相等（顶点 $A$ 对应 $A$，顶点 $B$ 对应 $D$，顶点 $C$ 对应 $E$），直接满足相似判定条件。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore \\triangle ABC\\sim\\triangle ADE$"
      ],
      "pitfalls": [
        "把 $\\angle 1=\\angle 2$ 直接当成两个三角形的内角来用，漏写“两边同时加上 $\\angle DAC$ 得 $\\angle BAC=\\angle DAE$”这一步，在解答题里会被扣分。"
      ],
      "summary": "遇有公共顶点的旋转型相似证明：把相等的小角同时加上（或减去）夹在中间的公共角，凑出三角形的内角再证相似。"
    },
    "18": {
      "answer": "$BD=6$",
      "knowledge": [
        {
          "name": "矩形的对角线性质",
          "content": "矩形的对角线相等且互相平分。因此对角线交点 $O$ 到四个顶点的距离都相等，即 $OA=OB=OC=OD=\\dfrac{1}{2}BD$。"
        },
        {
          "name": "等边三角形的判定与性质",
          "content": "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形；等边三角形的三条边都相等。矩形对角线夹角为 $60^\\circ$ 或 $120^\\circ$ 时常用来求边长或对角线长。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$ 的对角线 $AC$、$BD$ 交于点 $O$",
          "m": "得到 $OA=OB=\\dfrac{1}{2}BD$，说明 $\\triangle AOB$ 是等腰三角形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，对角线 $AC$、$BD$ 交于点 $O$"
            ]
          ]
        },
        {
          "q": "$\\angle AOB=60^\\circ$",
          "m": "等腰三角形 $AOB$ 有一个角是 $60^\\circ$，所以 $\\triangle AOB$ 是等边三角形，三条边都相等。",
          "at": [
            [
              2,
              "$\\because OA=OB$，$\\angle AOB=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB=3$",
          "m": "由等边三角形性质得出 $OB=AB=3$，乘 $2$ 就得到 $BD$。",
          "at": [
            [
              2,
              "$\\therefore OB=AB=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $BD$ 的长",
          "m": "先求对角线的一半 $OB$，再乘 $2$ 算出整条对角线 $BD$。"
        }
      ],
      "idea": "先由矩形对角线相等且互相平分得到 $OA=OB$，结合 $\\angle AOB=60^\\circ$ 证出 $\\triangle AOB$ 是等边三角形，从而 $OB=AB=3$，最后 $BD=2OB=6$。",
      "steps": [
        {
          "title": "由矩形的性质得 $OA=OB$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，对角线 $AC$、$BD$ 交于点 $O$",
            "$\\therefore AC=BD$，$OA=\\dfrac{1}{2}AC$，$OB=\\dfrac{1}{2}BD$（矩形的对角线相等且互相平分）",
            "$\\therefore OA=OB=\\dfrac{1}{2}BD$（等量代换）"
          ],
          "why": "先说明 $OA=OB$，才能把 $\\triangle AOB$ 判定成等腰三角形。"
        },
        {
          "title": "证明 $\\triangle AOB$ 是等边三角形并求 $BD$",
          "work": [
            "$\\because OA=OB$，$\\angle AOB=60^\\circ$",
            "$\\therefore \\triangle AOB$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore OB=AB=3$（等边三角形的三条边都相等）",
            "$\\therefore BD=2OB=2\\times 3=6$"
          ],
          "why": "把已知的 $AB=3$ 传到半条对角线 $OB$ 上，再乘 $2$ 就求出了整条对角线 $BD$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore BD=2OB=2\\times 3=6$"
      ],
      "pitfalls": [
        "算出 $OB=3$ 后忘记乘 $2$，直接把 $3$ 写成 $BD$ 的长。"
      ],
      "summary": "矩形对角线夹角为 $60^\\circ$ 时，先证出等边三角形，就能立刻得到对角线是较短边的 $2$ 倍。"
    },
    "19": {
      "answer": "小道的宽为 $1$ 米",
      "knowledge": [
        {
          "name": "平移法转化面积问题",
          "content": "矩形草地或花坛里修横竖相交的小道时，把横道平移到最底边、竖道平移到最右边，两条小道的总面积不变，剩余部分正好拼成一个完整的小矩形，长和宽分别是原来的长和宽各减去小道的宽。"
        }
      ],
      "keys": [
        {
          "q": "长为 $30\\text{m}$、宽为 $20\\text{m}$",
          "m": "平移后剩余矩形的长为 $(30-x)\\text{m}$、宽为 $(20-x)\\text{m}$，而且小道宽 $x$ 必须小于花坛的宽 $20\\text{m}$。",
          "at": [
            [
              1,
              "长为 $(30-x)\\text{m}$、宽为 $(20-x)\\text{m}$"
            ],
            [
              3,
              "$x$ 必须满足 $0<x<20$"
            ]
          ]
        },
        {
          "q": "相互垂直的两条等宽小道",
          "m": "设小道宽为 $x\\text{m}$，把横向小道平移到底边、竖向小道平移到右边，剩余部分无缝拼成一个完整矩形。",
          "at": [
            [
              1,
              "将两条小道分别平移到矩形的底边和右边"
            ]
          ]
        },
        {
          "q": "剩余面积为 $551\\text{m}^2$",
          "m": "平移后剩余小矩形的长乘宽就等于 $551$，据此列出一元二次方程。",
          "at": [
            [
              2,
              "$(30-x)(20-x)=551$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "小道的宽为多少米",
          "m": "解出 $x$ 后检验是否小于 $20$，舍去超出范围的根并作答。"
        }
      ],
      "idea": "设小道的宽为 $x\\text{m}$，把两条小道分别平移到边缘，剩余花坛拼成长 $(30-x)\\text{m}$、宽 $(20-x)\\text{m}$ 的矩形，由面积等于 $551\\text{m}^2$ 列方程求解并检验。",
      "steps": [
        {
          "title": "设未知数，用平移法表示剩余矩形的长和宽",
          "work": [
            "设小道的宽为 $x\\text{m}$",
            "将两条小道分别平移到矩形的底边和右边（图中红色虚线标出平移后的边界）",
            "剩余的四块花坛正好拼成一个长为 $(30-x)\\text{m}$、宽为 $(20-x)\\text{m}$ 的大矩形（图中绿色区域）"
          ],
          "why": "直接用总面积减两条小道容易忘加交叉重叠的那个小正方形 $x^2$，平移后直接拼成一个完整矩形，列式最不容易错。"
        },
        {
          "title": "列一元二次方程并求解",
          "work": [
            "根据剩余面积为 $551\\text{m}^2$，列方程：",
            "$(30-x)(20-x)=551$（矩形的面积等于长乘宽）",
            "$600-30x-20x+x^2=551$（展开左边括号）",
            "$x^2-50x+600-551=0$（移项整理）",
            "$x^2-50x+49=0$（合并同类项）",
            "$(x-1)(x-49)=0$（因式分解，$(-1)\\times(-49)=49$，$(-1)+(-49)=-50$）",
            "$x_1=1$，$x_2=49$"
          ],
          "why": "整理成一般形式后，常数项 $49=1\\times 49$ 正好凑出一次项系数 $-50$，因式分解最简便。"
        },
        {
          "title": "检验并作答",
          "work": [
            "$\\because$ 花坛的宽为 $20\\text{m}$，所以小道的宽 $x$ 必须满足 $0<x<20$",
            "$\\therefore x_2=49$ 大于花坛的宽 $20\\text{m}$，舍去；取 $x=1$",
            "答：小道的宽为 $1$ 米"
          ],
          "why": "实际问题解出的根必须结合图形尺寸检验，不能超过矩形较短的边。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "答：小道的宽为 $1$ 米"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 456 166\"><rect x=\"38\" y=\"28\" width=\"156\" height=\"104\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><rect x=\"38\" y=\"80\" width=\"156\" height=\"18\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"none\"/><rect x=\"128\" y=\"28\" width=\"18\" height=\"104\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"none\"/><line x1=\"38\" y1=\"80\" x2=\"128\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"146\" y1=\"80\" x2=\"194\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"38\" y1=\"98\" x2=\"128\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"146\" y1=\"98\" x2=\"194\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"128\" y1=\"28\" x2=\"128\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"128\" y1=\"98\" x2=\"128\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"146\" y1=\"28\" x2=\"146\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"146\" y1=\"98\" x2=\"146\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1\"/><rect x=\"38\" y=\"28\" width=\"156\" height=\"104\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"116\" y=\"20\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">30 m</text><text x=\"32\" y=\"85\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">20 m</text><text x=\"137\" y=\"94\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">x</text><text x=\"116\" y=\"152\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">平移前</text><line x1=\"204\" y1=\"80\" x2=\"238\" y2=\"80\" stroke=\"#e11d48\" stroke-width=\"2\"/><path d=\"M242,80 l-9,-4.5 l0,9 z\" fill=\"#e11d48\"/><text x=\"221\" y=\"72\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\">平移</text><rect x=\"252\" y=\"28\" width=\"138\" height=\"86\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><rect x=\"252\" y=\"114\" width=\"156\" height=\"18\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"none\"/><rect x=\"390\" y=\"28\" width=\"18\" height=\"104\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"none\"/><line x1=\"252\" y1=\"114\" x2=\"390\" y2=\"114\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"390\" y1=\"28\" x2=\"390\" y2=\"114\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><rect x=\"252\" y=\"28\" width=\"156\" height=\"104\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"321\" y=\"20\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">30 − x</text><text x=\"399\" y=\"20\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">x</text><text x=\"414\" y=\"76\" text-anchor=\"start\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">20 − x</text><text x=\"416\" y=\"127\" text-anchor=\"start\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">x</text><text x=\"321\" y=\"76\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#16a34a\">551 m²</text><text x=\"330\" y=\"152\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">平移后</text></svg>",
          "caption": "将横竖两条小道分别平移到矩形的底边和右边，四块剩余花坛拼成一个完整矩形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "平移方向与平移后小道的内边界（宽均为 $x$）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "剩余花坛拼成的矩形，长 $(30-x)\\text{m}$、宽 $(20-x)\\text{m}$，面积 $551\\text{m}^2$"
            }
          ]
        }
      ],
      "check": "用总面积减法再算一遍：花坛总面积 $30\\times 20=600\\text{m}^2$，横道面积 $30\\times 1=30\\text{m}^2$，竖道面积 $20\\times 1=20\\text{m}^2$，交叉重叠小正方形面积 $1\\times 1=1\\text{m}^2$，剩余面积 $=600-30-20+1=551\\text{m}^2$，完全吻合。",
      "pitfalls": [
        "如果不平移而直接列 $30\\times 20-30x-20x=551$，会把两条小道交叉重合的 $x^2$ 多减一次，得出错误方程 $50x=49$。",
        "忘记检验并舍去 $x=49$，把两个解都写进答句里。"
      ],
      "summary": "矩形里修横竖小道求剩余面积：把小道平移到边缘，直接列 $(a-x)(b-x)=S_{\\text{剩}}$，解完记得检验宽小于短边。"
    },
    "20": {
      "answer": "（1）$\\triangle ADE\\cong\\triangle CBF$；（2）四边形 $BFDE$ 是菱形",
      "knowledge": [
        {
          "name": "平行四边形的性质与判定",
          "content": "平行四边形的对边平行且相等，对角相等；一组对边平行且相等的四边形是平行四边形。"
        },
        {
          "name": "菱形的判定与直角三角形斜边中线性质",
          "content": "有一组邻边相等的平行四边形是菱形；直角三角形斜边上的中线等于斜边的一半。"
        }
      ],
      "keys": [
        {
          "q": "▱$ABCD$",
          "m": "得到对边平行且相等（$AD=CB$，$AB\\parallel CD$，$AB=CD$）以及对角相等（$\\angle A=\\angle C$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是平行四边形，所以 $AB\\parallel CD$，$AB=CD$"
            ]
          ]
        },
        {
          "q": "$E$，$F$ 分别为边 $AB$，$CD$ 的中点",
          "m": "等长对边的一半也相等，既得 $AE=CF$（用于第（1）问全等），又得 $BE=DF$（用于第（2）问证平行四边形），同时点 $E$ 是直角三角形斜边 $AB$ 的中点。",
          "at": [
            [
              1,
              "$\\because E$，$F$ 分别为边 $AB$，$CD$ 的中点"
            ],
            [
              2,
              "$\\because E$，$F$ 分别是 $AB$，$CD$ 的中点"
            ],
            [
              3,
              "$\\because$ 点 $E$ 是斜边 $AB$ 的中点"
            ]
          ]
        },
        {
          "q": "$AD\\perp BD$",
          "m": "得到 $\\angle ADB=90^\\circ$，说明 $\\triangle ADB$ 是以 $AB$ 为斜边的直角三角形，从而斜边中线 $DE=\\dfrac{1}{2}AB=BE$。",
          "at": [
            [
              3,
              "$\\because AD\\perp BD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ADE\\cong\\triangle CBF$",
          "m": "用 $AD=CB$、$\\angle A=\\angle C$、$AE=CF$ 按 SAS 证明。"
        },
        {
          "goal": true,
          "q": "四边形 $BFDE$ 是什么特殊四边形",
          "m": "先证四边形 $BFDE$ 是平行四边形，再证邻边 $DE=BE$ 判定为菱形。"
        }
      ],
      "idea": "第（1）问用平行四边形的对边相等、对角相等和中点条件按 SAS 证明全等。第（2）问先由 $BE\\parallel DF$ 且 $BE=DF$ 证出四边形 $BFDE$ 是平行四边形，再在直角三角形 $ADB$ 中用斜边中线得到 $DE=BE$，判定四边形 $BFDE$ 是菱形。",
      "steps": [
        {
          "title": "（1）用 SAS 证明 $\\triangle ADE\\cong\\triangle CBF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AD=CB$，$AB=CD$，$\\angle A=\\angle C$（平行四边形的对边相等，对角相等）",
            "$\\because E$，$F$ 分别为边 $AB$，$CD$ 的中点",
            "$\\therefore AE=\\dfrac{1}{2}AB$，$CF=\\dfrac{1}{2}CD$（中点的定义）",
            "$\\therefore AE=CF$（等量代换）",
            "在 $\\triangle ADE$ 和 $\\triangle CBF$ 中，$AD=CB$，$\\angle A=\\angle C$，$AE=CF$",
            "$\\therefore \\triangle ADE\\cong\\triangle CBF$（SAS）"
          ],
          "why": "两个三角形有两边和它们的夹角（$\\angle A$ 与 $\\angle C$）分别对应相等，直接用 SAS。"
        },
        {
          "title": "（2）先证明四边形 $BFDE$ 是平行四边形",
          "work": [
            "四边形 $BFDE$ 是菱形，证明如下：",
            "$\\because$ 四边形 $ABCD$ 是平行四边形，所以 $AB\\parallel CD$，$AB=CD$（平行四边形的对边平行且相等）",
            "$\\because E$，$F$ 分别是 $AB$，$CD$ 的中点",
            "$\\therefore BE=\\dfrac{1}{2}AB$，$DF=\\dfrac{1}{2}CD$（中点的定义）",
            "$\\therefore BE=DF$，且 $BE\\parallel DF$（点 $E$ 在 $AB$ 上，点 $F$ 在 $CD$ 上）",
            "$\\therefore$ 四边形 $BFDE$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）"
          ],
          "why": "要证四边形是菱形，通常先证它是平行四边形，再补一个“一组邻边相等”的条件。"
        },
        {
          "title": "（2）证邻边 $DE=BE$，得出四边形 $BFDE$ 是菱形",
          "work": [
            "$\\because AD\\perp BD$",
            "$\\therefore \\angle ADB=90^\\circ$（垂直的定义），即 $\\triangle ADB$ 是直角三角形，斜边是 $AB$",
            "$\\because$ 点 $E$ 是斜边 $AB$ 的中点",
            "$\\therefore DE=\\dfrac{1}{2}AB=BE$（直角三角形斜边上的中线等于斜边的一半）",
            "$\\because$ 四边形 $BFDE$ 是平行四边形，且 $DE=BE$",
            "$\\therefore$ 四边形 $BFDE$ 是菱形（有一组邻边相等的平行四边形是菱形）"
          ],
          "why": "$AD\\perp BD$ 制造出直角三角形 $ADB$，点 $E$ 恰好是斜边 $AB$ 的中点，斜边中线 $DE$ 就自然等于 $BE$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 四边形 $BFDE$ 是菱形"
      ],
      "pitfalls": [
        "第（2）问忘了先回答“四边形 $BFDE$ 是菱形”，或者没先证平行四边形就直接用 $DE=BE$ 下结论说四边形 $BFDE$ 是菱形。",
        "写全等时顶点顺序没对齐（如写成 $\\triangle ADE\\cong\\triangle BCF$），一定要按 $A\\leftrightarrow C$、$D\\leftrightarrow B$、$E\\leftrightarrow F$ 对齐。"
      ],
      "summary": "证菱形常用路线：先证平行四边形，再找垂直加中点用斜边中线证出一组邻边相等。"
    },
    "21": {
      "answer": "（1）$m<\\dfrac{3}{2}$；（2）$m=1$",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）有两个不相等的实数根，等价于 $\\Delta=b^2-4ac>0$。求字母参数的取值范围，以及检验算出的参数值能否保留时，都要用到这条判别条件。"
        },
        {
          "name": "一元二次方程根与系数的关系",
          "content": "如果 $x_1$，$x_2$ 是方程 $ax^2+bx+c=0$（$a\\ne 0$）的两个实数根，那么 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。求 $x_1^2+x_2^2$ 时，用恒等变形 $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$ 转化为和与积。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+2(m-1)x+m^2-2=0$",
          "m": "读出系数 $a=1$，$b=2(m-1)$，$c=m^2-2$，既用来算判别式，也用来写 $x_1+x_2$ 和 $x_1x_2$。",
          "at": [
            [
              1,
              "$a=1$，$b=2(m-1)$，$c=m^2-2$"
            ],
            [
              2,
              "$x_1+x_2=-2(m-1)=2-2m$"
            ]
          ]
        },
        {
          "q": "有两个不相等的实数根 $x_1$，$x_2$",
          "m": "说明 $\\Delta>0$；第（2）问解出 $m$ 后，必须回过头检查是否满足第（1）问的范围。",
          "at": [
            [
              1,
              "$\\therefore \\Delta=b^2-4ac>0$"
            ],
            [
              3,
              "由第（1）问知 $m<\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "q": "$x_1^2+x_2^2-x_1x_2=3$",
          "m": "把 $x_1^2+x_2^2$ 换成 $(x_1+x_2)^2-2x_1x_2$，整式变成 $(x_1+x_2)^2-3x_1x_2=3$，再代入含 $m$ 的式子。",
          "at": [
            [
              2,
              "$\\therefore x_1^2+x_2^2-x_1x_2=(x_1+x_2)^2-3x_1x_2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $m$ 的取值范围",
          "m": "解 $\\Delta>0$ 的一元一次不等式。"
        },
        {
          "goal": true,
          "q": "求 $m$ 的值",
          "m": "列出关于 $m$ 的方程求解，再用第（1）问的范围检验取舍。"
        }
      ],
      "idea": "第（1）问列 $\\Delta>0$ 解出 $m$ 的范围。第（2）问写出 $x_1+x_2$ 和 $x_1x_2$，把 $x_1^2+x_2^2-x_1x_2$ 变形为 $(x_1+x_2)^2-3x_1x_2$ 代入解方程，最后用第（1）问的范围舍去使 $\\Delta\\le 0$ 的解。",
      "steps": [
        {
          "title": "（1）用判别式求 $m$ 的取值范围",
          "work": [
            "方程中 $a=1$，$b=2(m-1)$，$c=m^2-2$",
            "$\\because$ 方程有两个不相等的实数根",
            "$\\therefore \\Delta=b^2-4ac>0$（一元二次方程有两个不相等的实数根时，根的判别式大于 $0$）",
            "$[2(m-1)]^2-4\\times 1\\times(m^2-2)>0$（代入 $a$，$b$，$c$）",
            "$4(m^2-2m+1)-4m^2+8>0$（先展开平方和括号）",
            "$4m^2-8m+4-4m^2+8>0$（去括号）",
            "$-8m+12>0$（合并同类项，$4m^2$ 与 $-4m^2$ 抵消）",
            "$-8m>-12$（移项）",
            "$m<\\dfrac{3}{2}$（两边都除以 $-8$，不等号方向要改变）"
          ],
          "why": "二次项系数是常数 $1\\ne 0$，只需满足判别式大于 $0$；注意除以负数 $-8$ 时必须把 $>$ 变成 $<$。"
        },
        {
          "title": "（2）用根与系数的关系变形并列方程",
          "work": [
            "由一元二次方程根与系数的关系，得",
            "$x_1+x_2=-2(m-1)=2-2m$，$x_1x_2=m^2-2$",
            "$\\because x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$",
            "$\\therefore x_1^2+x_2^2-x_1x_2=(x_1+x_2)^2-3x_1x_2$",
            "$\\therefore (2-2m)^2-3(m^2-2)=3$（代入 $x_1+x_2$ 和 $x_1x_2$，且已知式子等于 $3$）",
            "$4-8m+4m^2-3m^2+6=3$（展开括号）",
            "$m^2-8m+10-3=0$（合并同类项并移项）",
            "$m^2-8m+7=0$"
          ],
          "why": "我们不知道 $x_1$ 和 $x_2$ 各自是多少，但知道它们的和与积，用完全平方公式把平方和化成和与积就能把 $x_1$、$x_2$ 全消掉。"
        },
        {
          "title": "（2）解方程并用第（1）问范围检验",
          "work": [
            "由 $m^2-8m+7=0$ 因式分解，得 $(m-1)(m-7)=0$",
            "$m_1=1$，$m_2=7$",
            "由第（1）问知 $m<\\dfrac{3}{2}$",
            "$\\because 7>\\dfrac{3}{2}$（当 $m=7$ 时 $\\Delta<0$，原方程没有实数根），$1<\\dfrac{3}{2}$",
            "$\\therefore m=7$ 舍去，得 $m=1$"
          ],
          "why": "用根与系数的关系有个大前提：方程必须真的有实数根，所以求出的 $m$ 一定要代回 $\\Delta>0$ 检验。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore m=7$ 舍去，得 $m=1$"
      ],
      "check": "把 $m=1$ 代回原方程得 $x^2-1=0$，两根是 $x_1=1$，$x_2=-1$（两个不相等实数根）；计算 $x_1^2+x_2^2-x_1x_2=1^2+(-1)^2-1\\times(-1)=1+1+1=3$，完全成立。",
      "pitfalls": [
        "第（1）问在 $-8m>-12$ 两边除以 $-8$ 时忘了把不等号反向，错解成 $m>\\dfrac{3}{2}$。",
        "第（2）问把 $x_1^2+x_2^2-x_1x_2$ 错变形为 $(x_1+x_2)^2-x_1x_2$，忘了 $x_1^2+x_2^2$ 本身要减 $2x_1x_2$，一共要减 $3x_1x_2$。",
        "解出 $m=1$ 和 $m=7$ 后忘记用 $m<\\dfrac{3}{2}$ 检验，把 $m=7$ 留了下来。"
      ],
      "summary": "含参方程两根对称式求参数：先由判别式定出参数范围，再用和与积变形列方程，最后一定回判别式验根取舍。"
    },
    "22": {
      "answer": "（1）$20\\%$；（2）售价应定为 $66$ 元",
      "knowledge": [
        {
          "name": "平均增长率公式",
          "content": "起始量为 $a$，连续两次以相同的增长率 $x$ 增长后，最终量为 $a(1+x)^2$。题目从 $2$ 月到 $4$ 月经过两个月且月增长率相同时用。"
        },
        {
          "name": "销售利润的数量关系",
          "content": "总利润 $=$ 每台利润 $\\times$ 销售量，其中每台利润 $=$ 售价 $-$ 进价。涨价时，设涨价 $a$ 元，单件利润增加 $a$ 元，同时按比例扣减销售量。"
        }
      ],
      "keys": [
        {
          "q": "$2$ 月份销售 $150$ 台，$4$ 月份销售 $216$ 台",
          "m": "从 $2$ 月到 $4$ 月经历了 $2$ 月到 $3$ 月、$3$ 月到 $4$ 月两个月的增长，起始量 $150$，最终量 $216$。",
          "at": [
            [
              1,
              "$150(1+x)^2=216$"
            ]
          ]
        },
        {
          "q": "月增长率相同",
          "m": "设月增长率为 $x$，连续乘两次 $(1+x)$。",
          "at": [
            [
              1,
              "设该商品销售量的月增长率为 $x$"
            ]
          ]
        },
        {
          "q": "进价为 $48$ 元/台，售价为 $58$ 元/台，$5$ 月份可卖 $400$ 台",
          "m": "原来每台赚 $58-48=10$ 元，销量是 $400$ 台。",
          "at": [
            [
              2,
              "原来每台利润为 $58-48=10$ 元"
            ]
          ]
        },
        {
          "q": "每涨 $5$ 元，销售量就减少 $40$ 件",
          "m": "算成每涨 $1$ 元减少的件数：$40\\div 5=8$ 件，涨价 $a$ 元就减少 $8a$ 台。",
          "at": [
            [
              2,
              "每涨 $1$ 元，销售量减少 $40\\div 5=8$ 台"
            ]
          ]
        },
        {
          "q": "每月获得 $6048$ 元利润",
          "m": "用每台利润乘销售量等于 $6048$ 列方程。",
          "at": [
            [
              3,
              "$(10+a)(400-8a)=6048$"
            ]
          ]
        },
        {
          "q": "让利顾客",
          "m": "算出两个涨价方案后，选售价较低的那一个。",
          "at": [
            [
              3,
              "$\\because$ 要让利顾客，应定较低的售价"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求该商品销售量的月增长率",
          "m": "算出 $x$ 后写成百分数。"
        },
        {
          "goal": true,
          "q": "售价应定为多少元",
          "m": "求出涨价额 $a$ 后，还要加回原售价 $58$ 元。"
        }
      ],
      "idea": "第（1）问用两月连增公式 $150(1+x)^2=216$ 直接开平方求增长率。第（2）问先算出每涨 $1$ 元少卖 $8$ 台，设涨价 $a$ 元，由“单台利润 $\\times$ 销量 $=6048$”列方程，求出 $a$ 后按“让利顾客”取较小值再加 $58$。",
      "steps": [
        {
          "title": "（1）列平均增长率方程并求解",
          "work": [
            "设该商品销售量的月增长率为 $x$",
            "$3$ 月份销售 $150(1+x)$ 台，$4$ 月份销售 $150(1+x)^2$ 台",
            "根据题意，得 $150(1+x)^2=216$",
            "$(1+x)^2=\\dfrac{216}{150}=\\dfrac{36}{25}=1.44$（两边都除以 $150$）",
            "$1+x=1.2$ 或 $1+x=-1.2$（直接开平方）",
            "$x_1=0.2=20\\%$，$x_2=-2.2$",
            "$\\because$ 销售量在增长，增长率不能小于 $-1$（且应大于 $0$），$\\therefore x_2=-2.2$ 舍去",
            "答：该商品销售量的月增长率为 $20\\%$"
          ],
          "why": "这类方程左边已经是 $(1+x)^2$ 的平方形式，除掉系数 $150$ 后直接开平方，不要把括号展开自找麻烦。"
        },
        {
          "title": "（2）设涨价 $a$ 元，表示每台利润和销售量",
          "work": [
            "原来每台利润为 $58-48=10$ 元",
            "$\\because$ 每涨 $5$ 元销售量减少 $40$ 件",
            "$\\therefore$ 每涨 $1$ 元，销售量减少 $40\\div 5=8$ 台",
            "设每台涨价 $a$ 元（则售价为 $(58+a)$ 元）",
            "此时每台利润为 $(10+a)$ 元，月销售量为 $(400-8a)$ 台"
          ],
          "why": "直接设售价 $y$ 算出的常数高达 $5940$，不好分解因式；设涨价 $a$ 元，方程里的数字小得多，计算更轻松。"
        },
        {
          "title": "（2）列利润方程求解，按“让利顾客”定售价",
          "work": [
            "根据总利润 $=$ 每台利润 $\\times$ 销售量，列方程：",
            "$(10+a)(400-8a)=6048$",
            "$8(10+a)(50-a)=6048$（从 $400-8a$ 中提取公因数 $8$）",
            "$(10+a)(50-a)=756$（两边都除以 $8$）",
            "$500-10a+50a-a^2=756$（展开左边括号）",
            "$-a^2+40a+500-756=0$（移项合并）",
            "$a^2-40a+256=0$（两边都乘 $-1$）",
            "$(a-8)(a-32)=0$（因式分解，$(-8)\\times(-32)=256$，$(-8)+(-32)=-40$）",
            "$a_1=8$，$a_2=32$",
            "$\\because$ 要让利顾客，应定较低的售价，所以涨价额取较小值，$a_2=32$ 舍去，取 $a=8$",
            "$\\therefore$ 售价应定为 $58+8=66$（元）",
            "答：售价应定为 $66$ 元"
          ],
          "why": "先提公因数 $8$ 再两边除以 $8$，能让二次项系数直接变成 $1$，因式分解非常清晰。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "答：售价应定为 $66$ 元"
      ],
      "check": "代回题意检验：售价定为 $66$ 元时，比原价 $58$ 元涨了 $8$ 元，每台利润 $66-48=18$ 元，少卖 $8\\times 8=64$ 台，实卖 $400-64=336$ 台，总利润 $18\\times 336=6048$ 元；另一种方案定 $58+32=90$ 元（$42\\times 144=6048$ 元），价格更高不利于顾客，所以选 $66$ 元完全正确。",
      "pitfalls": [
        "第（1）问误以为从 $2$ 月到 $4$ 月增长了 $3$ 次，列成 $150(1+x)^3=216$。$2$ 月到 $3$ 月是第 $1$ 次，$3$ 月到 $4$ 月是第 $2$ 次，一共两次。",
        "第（2）问求出涨价额 $a=8$ 后忘记加原售价 $58$，或者漏看“让利顾客”把 $66$ 元和 $90$ 元两个答案都保留。"
      ],
      "summary": "增长率题看清增长了几次用 $a(1+x)^n=b$；利润题设涨（降）价额 $a$，先提公因数简化数字，解完按“让利顾客”取舍并加回原价。"
    },
    "23": {
      "answer": "（1）$5-t$，$2t$；（2）$2$ 秒或 $3$ 秒；（3）存在，当 $t=\\dfrac{5}{2}$ 秒（$2.5$ 秒）时，$\\triangle PBQ$ 面积最大，最大面积为 $\\dfrac{25}{4}\\text{cm}^2$（$6.25\\text{cm}^2$）",
      "knowledge": [
        {
          "name": "动点问题的线段表示与时间范围",
          "content": "动点走过的路程 $=$ 速度 $\\times$ 时间。若两个点同时出发、一个到达终点就全部停止，运动时间 $t$ 的上限取两个点到达各自终点所用时间中较小的那一个。"
        },
        {
          "name": "用配方法求二次三项式的最大值",
          "content": "因为任何实数的平方都大于或等于 $0$，即 $(t-h)^2\\ge 0$，所以 $-(t-h)^2\\le 0$，从而 $-(t-h)^2+k\\le k$。当 $t=h$（且 $h$ 在允许的范围内）时，式子取得最大值 $k$。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle B=90^\\circ$，$AB=5\\text{cm}$，$BC=7\\text{cm}$",
          "m": "$\\triangle PBQ$ 是直角三角形，面积等于 $\\dfrac{1}{2}PB\\cdot BQ$；$AB=5$ 和 $BC=7$ 决定了两点到达终点的时间。",
          "at": [
            [
              1,
              "$AB=5\\text{cm}$，$BC=7\\text{cm}$"
            ],
            [
              2,
              "$\\because \\angle B=90^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $P$ 从点 $A$ 开始沿 $AB$ 边向点 $B$ 以 $1\\text{cm/s}$ 的速度移动",
          "m": "走了 $t$ 秒后 $AP=t\\text{cm}$，剩余的 $PB=AB-AP=5-t$；点 $P$ 到达点 $B$ 需 $5\\div 1=5$ 秒。",
          "at": [
            [
              1,
              "$AP=1\\times t=t$（cm）"
            ]
          ]
        },
        {
          "q": "点 $Q$ 从点 $B$ 开始沿 $BC$ 边向点 $C$ 以 $2\\text{cm/s}$ 的速度移动",
          "m": "走了 $t$ 秒后 $BQ=2t\\text{cm}$；点 $Q$ 到达点 $C$ 需 $7\\div 2=3.5$ 秒。",
          "at": [
            [
              1,
              "$BQ=2\\times t=2t$（cm）"
            ]
          ]
        },
        {
          "q": "当一个点到达终点时另一点也随之停止运动",
          "m": "点 $Q$ 用 $3.5$ 秒先到达终点，所以 $t$ 的范围是 $0\\le t\\le 3.5$，第（2）（3）问算出的 $t$ 都必须检查是否不超过 $3.5$。",
          "at": [
            [
              1,
              "运动时间 $t$ 的取值范围是 $0\\le t\\le 3.5$"
            ],
            [
              2,
              "$\\because 0<2\\le 3.5$ 且 $0<3\\le 3.5$"
            ],
            [
              3,
              "$\\because 0<\\dfrac{5}{2}\\le 3.5$"
            ]
          ]
        },
        {
          "q": "$\\triangle PBQ$ 的面积等于 $6\\text{cm}^2$",
          "m": "把 $\\dfrac{1}{2}PB\\cdot BQ=6$ 列成关于 $t$ 的一元二次方程求解。",
          "at": [
            [
              2,
              "$\\dfrac{1}{2}(5-t)\\cdot 2t=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "用含 $t$ 的代数式表示 $PB$、$BQ$ 的值",
          "m": "注意点 $P$ 是从点 $A$ 出发走向点 $B$，$PB$ 要用 $AB$ 减去走过的 $AP$。"
        },
        {
          "goal": true,
          "q": "使得 $\\triangle PBQ$ 的面积最大",
          "m": "把面积式子配方成 $-(t-h)^2+k$，看 $h$ 是否在 $0\\le t\\le 3.5$ 内。"
        }
      ],
      "idea": "先算出两动点各自走完所需时间，定出 $0\\le t\\le 3.5$ 并写出 $PB=5-t$、$BQ=2t$；第（2）问由直角三角形面积等于 $6$ 列方程求 $t$；第（3）问对面积式子 $-t^2+5t$ 配方，利用平方的非负性求出最大值并检验 $t$ 在允许范围内。",
      "steps": [
        {
          "title": "（1）确定运动时间范围，表示 $PB$ 和 $BQ$",
          "work": [
            "已知 $AB=5\\text{cm}$，$BC=7\\text{cm}$",
            "点 $P$ 到达终点 $B$ 所需时间为 $5\\div 1=5$（秒），点 $Q$ 到达终点 $C$ 所需时间为 $7\\div 2=3.5$（秒）",
            "$\\because$ 点 $Q$ 先到达终点，另一点也随之停止，且 $3.5<5$",
            "$\\therefore$ 运动时间 $t$ 的取值范围是 $0\\le t\\le 3.5$",
            "运动 $t$ 秒后，$AP=1\\times t=t$（cm），$BQ=2\\times t=2t$（cm）",
            "$\\therefore PB=AB-AP=5-t$（cm）",
            "即 $PB=5-t$，$BQ=2t$"
          ],
          "why": "动点题第一步先算时间范围，后面解出的每个 $t$ 才有检验的标准；注意 $P$ 从 $A$ 出发，走过的是 $AP$ 而不是 $PB$。"
        },
        {
          "title": "（2）列方程求面积等于 $6\\text{cm}^2$ 时的时间 $t$",
          "work": [
            "$\\because \\angle B=90^\\circ$",
            "$\\therefore S_{\\triangle PBQ}=\\dfrac{1}{2}PB\\cdot BQ$（直角三角形的面积等于两条直角边乘积的一半）",
            "当面积等于 $6\\text{cm}^2$ 时，列方程：$\\dfrac{1}{2}(5-t)\\cdot 2t=6$",
            "$t(5-t)=6$（$\\dfrac{1}{2}$ 与 $2$ 约去）",
            "$5t-t^2=6$（去括号）",
            "$t^2-5t+6=0$（移项整理）",
            "$(t-2)(t-3)=0$（因式分解）",
            "$t_1=2$，$t_2=3$",
            "$\\because 0<2\\le 3.5$ 且 $0<3\\le 3.5$，两个时间都在运动时间范围内",
            "答：$2$ 秒或 $3$ 秒后，$\\triangle PBQ$ 的面积等于 $6\\text{cm}^2$"
          ],
          "why": "两个解 $2$ 和 $3$ 都没有超过 $3.5$ 秒，说明运动过程中面积先增大到超过 $6$、再减小回 $6$，因此两个时刻都成立。"
        },
        {
          "title": "（3）用配方法求 $\\triangle PBQ$ 面积的最大值",
          "work": [
            "存在。理由如下：",
            "$S_{\\triangle PBQ}=\\dfrac{1}{2}(5-t)\\cdot 2t=t(5-t)=-t^2+5t$",
            "$=-(t^2-5t)$（提出负号）",
            "$=-\\left(t^2-5t+\\dfrac{25}{4}-\\dfrac{25}{4}\\right)$（括号内加上并减去 $5$ 的一半的平方 $\\left(\\dfrac{5}{2}\\right)^2=\\dfrac{25}{4}$）",
            "$=-\\left(t-\\dfrac{5}{2}\\right)^2+\\dfrac{25}{4}$（前三项写成完全平方式，把 $-\\dfrac{25}{4}$ 乘括号外的负号拿出变成 $+\\dfrac{25}{4}$）",
            "$\\because \\left(t-\\dfrac{5}{2}\\right)^2\\ge 0$（任何实数的平方都是非负数）",
            "$\\therefore -\\left(t-\\dfrac{5}{2}\\right)^2\\le 0$（不等式两边同乘 $-1$，不等号方向改变）",
            "$\\therefore -\\left(t-\\dfrac{5}{2}\\right)^2+\\dfrac{25}{4}\\le \\dfrac{25}{4}$（不等式两边同加 $\\dfrac{25}{4}$，不等号方向不变）",
            "当 $t=\\dfrac{5}{2}$（即 $2.5$）时，$-\\left(t-\\dfrac{5}{2}\\right)^2=0$，面积取得最大值 $\\dfrac{25}{4}$",
            "$\\because 0<\\dfrac{5}{2}\\le 3.5$，此时两动点都在边上运动",
            "答：存在，当 $t=\\dfrac{5}{2}$ 秒（$2.5$ 秒）时，$\\triangle PBQ$ 的面积最大，最大面积为 $\\dfrac{25}{4}\\text{cm}^2$（$6.25\\text{cm}^2$）"
          ],
          "why": "把 $-t^2+5t$ 配成负的完全平方加常数，利用平方大于等于 $0$ 就能直接看出最大值，最后一定要核对 $t=2.5$ 没有超过终点时间 $3.5$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "答：存在，当 $t=\\dfrac{5}{2}$ 秒（$2.5$ 秒）时，$\\triangle PBQ$ 的面积最大，最大面积为 $\\dfrac{25}{4}\\text{cm}^2$（$6.25\\text{cm}^2$）"
      ],
      "check": "把 $t=2$、$t=2.5$、$t=3$ 分别代回算面积：$t=2$ 时 $PB=3$，$BQ=4$，$S=\\dfrac{1}{2}\\times 3\\times 4=6$；$t=3$ 时 $PB=2$，$BQ=6$，$S=\\dfrac{1}{2}\\times 2\\times 6=6$；$t=2.5$ 时 $PB=2.5$，$BQ=5$，$S=\\dfrac{1}{2}\\times 2.5\\times 5=6.25$，恰好大于 $6$。",
      "pitfalls": [
        "第（1）问没看清点 $P$ 的出发点是 $A$，直接把 $PB$ 写成 $t$，导致后面三问全错。",
        "第（3）问配方时把括号里的 $-\\dfrac{25}{4}$ 拿出来忘了乘括号前面的负号，错写成 $-\\left(t-\\dfrac{5}{2}\\right)^2-\\dfrac{25}{4}$。",
        "漏算运动时间上限 $3.5$ 秒，没有检验 $t=2$、$3$、$2.5$ 是否在 $0\\le t\\le 3.5$ 内。"
      ],
      "summary": "动点面积问题：先求时间上限、看清出发点写线段，列面积方程后一定验时间范围，求最值用配方法。"
    },
    "24": {
      "answer": "（1）$BE=DE$；（2）① 矩形 $DEFG$ 是正方形；② 正方形 $DEFG$ 的边长为 $3\\sqrt{5}$",
      "knowledge": [
        {
          "name": "正方形的对称性与手拉手全等模型",
          "content": "正方形的对角线平分一组对角（分成两个 $45^\\circ$ 角），对角线上任意一点到另外两个顶点的距离相等。两个共顶点的正方形（如 $ABCD$ 与 $DEFG$ 共顶点 $D$），常通过“同角的余角相等”证出 SAS 全等（手拉手模型）。"
        },
        {
          "name": "正方形的判定",
          "content": "有一组邻边相等的矩形是正方形。已知四边形已经是矩形时，只需再证明一组邻边相等。"
        },
        {
          "name": "等腰直角三角形与勾股定理",
          "content": "含 $45^\\circ$ 角的直角三角形是等腰直角三角形，两条直角边相等且斜边是直角边的 $\\sqrt{2}$ 倍。遇 $45^\\circ$ 角和已知斜边求线段长时，常作垂线构造等腰直角三角形。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 为正方形",
          "m": "四条边相等，四个角都是 $90^\\circ$，对角线 $AC$ 平分 $\\angle BCD$ 和 $\\angle BAD$（都是 $45^\\circ$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              3,
              "$\\therefore AD=CD$，$\\angle ADC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$E$ 为对角线 $AC$ 上一点",
          "m": "$CE$ 是 $\\triangle CBE$ 和 $\\triangle CDE$ 的公共边，且 $\\angle BCE=\\angle DCE=45^\\circ$；第（2）② 问中 $\\angle DAE=45^\\circ$ 用来造等腰直角三角形。",
          "at": [
            [
              1,
              "$\\angle BCE=\\angle DCE=45^\\circ$"
            ],
            [
              4,
              "$\\angle EAH=45^\\circ$"
            ]
          ]
        },
        {
          "q": "$EF\\perp DE$，交边 $BC$ 于点 $F$",
          "m": "$\\angle DEF=90^\\circ$，和 $\\angle FCD=90^\\circ$ 一起，由四边形 $EFCD$ 内角和得出 $\\angle EFC+\\angle EDC=180^\\circ$。",
          "at": [
            [
              2,
              "$\\because EF\\perp DE$"
            ]
          ]
        },
        {
          "q": "以 $DE$，$EF$ 为邻边作矩形 $DEFG$",
          "m": "第（2）① 问只需再证邻边 $DE=EF$ 就能得正方形；第（2）② 问中正方形 $DEFG$ 给出 $DE=DG$ 和 $\\angle EDG=90^\\circ$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $DEFG$ 是矩形"
            ],
            [
              3,
              "$\\because$ 四边形 $DEFG$ 是正方形"
            ]
          ]
        },
        {
          "q": "边长为 $9$，$CG=3\\sqrt{2}$",
          "m": "由手拉手全等把 $CG=3\\sqrt{2}$ 搬到 $AE$ 上，再结合 $AD=9$ 算出直角三角形 $DEH$ 的两条直角边。",
          "at": [
            [
              3,
              "$\\therefore AE=CG=3\\sqrt{2}$"
            ],
            [
              4,
              "$\\therefore DH=AD-AH=9-3=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$BE=DE$",
          "m": "证明 $\\triangle CBE\\cong\\triangle CDE$（SAS）。"
        },
        {
          "goal": true,
          "q": "求证：矩形 $DEFG$ 是正方形",
          "m": "借第（1）问的 $BE=DE$ 和 $\\angle EBC=\\angle EDC$，证出 $EF=BE$ 从而 $EF=DE$。"
        },
        {
          "goal": true,
          "q": "求正方形 $DEFG$ 的边长",
          "m": "即求 $DE$ 的长：先证 $\\triangle ADE\\cong\\triangle CDG$ 得 $AE=3\\sqrt{2}$，再过点 $E$ 作 $EH\\perp AD$ 用勾股定理求 $DE$。"
        }
      ],
      "idea": "第（1）问证 $\\triangle CBE\\cong\\triangle CDE$ 得到 $BE=DE$ 和 $\\angle EBC=\\angle EDC$。第（2）① 问用四边形 $EFCD$ 内角和与平角推出 $\\angle EFB=\\angle EDC=\\angle EBF$，得 $EF=BE=DE$ 证出正方形。第（2）② 问证手拉手全等 $\\triangle ADE\\cong\\triangle CDG$ 把 $CG$ 转成 $AE$，再作 $EH\\perp AD$ 用勾股定理求 $DE$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle CBE\\cong\\triangle CDE$，得出 $BE=DE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore CB=CD$，$\\angle BCE=\\angle DCE=45^\\circ$（正方形的四条边相等，对角线平分一组对角）",
            "在 $\\triangle CBE$ 和 $\\triangle CDE$ 中，$CB=CD$，$\\angle BCE=\\angle DCE$，$CE=CE$（公共边）",
            "$\\therefore \\triangle CBE\\cong\\triangle CDE$（SAS）",
            "$\\therefore BE=DE$，$\\angle EBC=\\angle EDC$（全等三角形的对应边相等，对应角相等）"
          ],
          "why": "同时记下 $\\angle EBC=\\angle EDC$，下一问证 $EF=BE$ 时马上要用。"
        },
        {
          "title": "（2）① 证明 $EF=BE=DE$，得出矩形 $DEFG$ 是正方形",
          "work": [
            "$\\because EF\\perp DE$，四边形 $ABCD$ 是正方形",
            "$\\therefore \\angle DEF=90^\\circ$，$\\angle FCD=90^\\circ$（垂直的定义，正方形的四个角都是直角）",
            "在四边形 $EFCD$ 中，$\\angle DEF+\\angle EFC+\\angle FCD+\\angle EDC=360^\\circ$（四边形的内角和等于 $360^\\circ$）",
            "$\\therefore \\angle EFC+\\angle EDC=360^\\circ-90^\\circ-90^\\circ=180^\\circ$",
            "$\\because$ 点 $F$ 在边 $BC$ 上",
            "$\\therefore \\angle EFB+\\angle EFC=180^\\circ$（平角是 $180^\\circ$）",
            "$\\therefore \\angle EFB=\\angle EDC$（同角的补角相等）",
            "$\\because$ 由第（1）问已证 $\\angle EBC=\\angle EDC$，即 $\\angle EBF=\\angle EDC$",
            "$\\therefore \\angle EFB=\\angle EBF$（等量代换）",
            "$\\therefore EF=BE$（等角对等边）",
            "$\\because$ 由第（1）问已证 $BE=DE$",
            "$\\therefore EF=DE$（等量代换）",
            "$\\because$ 四边形 $DEFG$ 是矩形，且 $EF=DE$",
            "$\\therefore$ 矩形 $DEFG$ 是正方形（有一组邻边相等的矩形是正方形）"
          ],
          "why": "看到第（1）问刚证完 $BE=DE$，立刻想到只要再证 $EF=BE$ 就能搭桥连出 $EF=DE$，用四边形对角互补把 $\\angle EDC$ 传到 $\\angle EFB$ 正好搞定。"
        },
        {
          "title": "（2）② 证明 $\\triangle ADE\\cong\\triangle CDG$，求出 $AE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD=CD$，$\\angle ADC=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because$ 四边形 $DEFG$ 是正方形（第（2）① 问已证）",
            "$\\therefore DE=DG$，$\\angle EDG=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because \\angle ADE+\\angle EDC=\\angle ADC=90^\\circ$，$\\angle CDG+\\angle EDC=\\angle EDG=90^\\circ$",
            "$\\therefore \\angle ADE=\\angle CDG$（同角的余角相等）",
            "在 $\\triangle ADE$ 和 $\\triangle CDG$ 中，$AD=CD$，$\\angle ADE=\\angle CDG$，$DE=DG$",
            "$\\therefore \\triangle ADE\\cong\\triangle CDG$（SAS，图中两个蓝色三角形）",
            "$\\therefore AE=CG=3\\sqrt{2}$（全等三角形的对应边相等，图中绿色单短线标出）"
          ],
          "why": "$CG$ 在图形外面孤零零的，两个正方形共用顶点 $D$，用手拉手全等就能把 $CG$ 搬到对角线上的线段 $AE$。"
        },
        {
          "title": "（2）② 过点 $E$ 作 $EH\\perp AD$，用勾股定理求 $DE$",
          "work": [
            "过点 $E$ 作 $EH\\perp AD$ 于点 $H$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形，$AC$ 是对角线",
            "$\\therefore \\angle EAH=45^\\circ$（正方形的对角线平分内角）",
            "在直角三角形 $AEH$ 中，$\\angle AHE=90^\\circ$，$\\angle EAH=45^\\circ$",
            "$\\therefore \\angle AEH=90^\\circ-45^\\circ=45^\\circ=\\angle EAH$（直角三角形的两个锐角互余）",
            "$\\therefore AH=EH$（等角对等边）",
            "由勾股定理得 $AH^2+EH^2=AE^2$",
            "$2AH^2=(3\\sqrt{2})^2=18$（代入 $EH=AH$，$AE=3\\sqrt{2}$）",
            "$AH^2=9$（两边都除以 $2$）",
            "$\\therefore AH=EH=3$（长度取正数）",
            "$\\because AD=9$",
            "$\\therefore DH=AD-AH=9-3=6$",
            "在直角三角形 $DEH$ 中，$\\angle DHE=90^\\circ$",
            "$\\therefore DE=\\sqrt{EH^2+DH^2}=\\sqrt{3^2+6^2}=\\sqrt{9+36}=\\sqrt{45}=3\\sqrt{5}$（勾股定理）",
            "$\\therefore$ 正方形 $DEFG$ 的边长为 $3\\sqrt{5}$"
          ],
          "why": "$\\angle EAH=45^\\circ$ 且已知斜边 $AE=3\\sqrt{2}$，向边 $AD$ 作垂线 $EH$ 立刻得到整数边长 $AH=EH=3$ 和 $DH=6$，在直角三角形 $DEH$ 里算 $DE$ 完全不用分数。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore$ 正方形 $DEFG$ 的边长为 $3\\sqrt{5}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 345.59\"><polygon points=\"47.89,58.52 287.07,58.52 127.62,138.25\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"287.07,297.7 287.07,58.52 366.79,217.97\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"47.89,58.52 47.89,297.7 287.07,297.7 287.07,58.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.89\" y1=\"58.52\" x2=\"287.07\" y2=\"297.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.89\" y1=\"297.7\" x2=\"127.62\" y2=\"138.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.07\" y1=\"58.52\" x2=\"127.62\" y2=\"138.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"127.62\" y1=\"138.25\" x2=\"207.34\" y2=\"297.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.34\" y1=\"297.7\" x2=\"366.79\" y2=\"217.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.07\" y1=\"58.52\" x2=\"366.79\" y2=\"217.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.07\" y1=\"297.7\" x2=\"366.79\" y2=\"217.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"127.62\" y1=\"138.25\" x2=\"127.62\" y2=\"58.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"127.62,67.52 136.62,67.52 136.62,58.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"135.67,134.22 139.69,142.27 131.64,146.3\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"91.29\" y1=\"94.85\" x2=\"84.22\" y2=\"101.92\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"323.4\" y1=\"254.3\" x2=\"330.47\" y2=\"261.37\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"47.89\" cy=\"58.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.89\" y=\"54.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.89\" cy=\"297.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.89\" y=\"311.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"287.07\" cy=\"297.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"291.07\" y=\"314.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"287.07\" cy=\"58.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.07\" y=\"52.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"127.62\" cy=\"138.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"110.62\" y=\"144.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"207.34\" cy=\"297.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"202.34\" y=\"315.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"366.79\" cy=\"217.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"374.79\" y=\"222.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"127.62\" cy=\"58.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"122.62\" y=\"49.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"83.75\" y=\"50.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><text x=\"203.34\" y=\"50.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">6</text><text x=\"133.62\" y=\"102.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text></svg>",
          "caption": "证手拉手全等 $\\triangle ADE\\cong\\triangle CDG$ 得 $AE=CG=3\\sqrt{2}$，再作 $EH\\perp AD$ 求 $DE$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "全等三角形 $\\triangle ADE\\cong\\triangle CDG$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "绿色单短线标出对应边 $AE=CG=3\\sqrt{2}$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新增垂线 $EH\\perp AD$（得等腰直角三角形 $AEH$，$AH=EH=3$，进而 $DH=6$）"
            }
          ]
        }
      ],
      "check": "换一条路再算一遍：由 $\\triangle ADE\\cong\\triangle CDG$ 还可得 $\\angle DCG=\\angle DAE=45^\\circ$，所以 $\\angle ECG=\\angle ACD+\\angle DCG=45^\\circ+45^\\circ=90^\\circ$。正方形 $ABCD$ 的对角线 $AC=\\sqrt{9^2+9^2}=9\\sqrt{2}$，故 $CE=AC-AE=9\\sqrt{2}-3\\sqrt{2}=6\\sqrt{2}$。在直角三角形 $ECG$ 中，$EG=\\sqrt{CE^2+CG^2}=\\sqrt{(6\\sqrt{2})^2+(3\\sqrt{2})^2}=\\sqrt{72+18}=\\sqrt{90}=3\\sqrt{10}$。因为 $EG$ 是正方形 $DEFG$ 的对角线，所以边长 $DE=\\dfrac{3\\sqrt{10}}{\\sqrt{2}}=3\\sqrt{5}$，与前面结果完全一致。",
      "pitfalls": [
        "第（2）① 问漏用“矩形”这个前提直接由 $DE=EF$ 下结论，或者把全等顶点写错导致角对不上。",
        "第（2）② 问证出 $\\triangle ADE\\cong\\triangle CDG$ 后，忘记正方形 $DEFG$ 已经是第（2）① 问证过的结论，不知道 $DE=DG$ 从哪来。",
        "化简 $\\sqrt{45}$ 时没化到最简二次根式 $3\\sqrt{5}$。"
      ],
      "summary": "共顶点的两个正方形压轴题：先用角传递证正方形，再找手拉手全等转移已知线段，遇 $45^\\circ$ 角作垂线构造等腰直角三角形用勾股定理求边长。"
    }
  }
};
