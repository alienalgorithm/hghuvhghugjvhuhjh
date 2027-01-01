/* 2026年10月济南稼轩学校九年级上学期期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-jiaxuan-mid-2026"] = { q: {
  "1": {
    "answer": "A",
    "knowledge": [
      {
        "name": "俯视图",
        "content": "从物体的正上方往下看，看到的平面图形叫俯视图。看得见的棱画成实线，被物体挡住、看不见的棱画成虚线。选三视图里的俯视图时用。"
      }
    ],
    "keys": [
      {
        "q": "正三棱柱",
        "m": "正三棱柱有两个正三角形底面和三个一样大的长方形侧面。",
        "at": [
          [
            1,
            "正三棱柱横放在水平面上"
          ]
        ]
      },
      {
        "q": "正三棱柱横放，正面箭头指向前面的三角形底面，最上面的棱从前向后延伸",
        "src": "题图",
        "m": "确定了观看方向：前、后是三角形，左、右是斜面，最上面的棱沿着前后方向走。",
        "at": [
          [
            1,
            "最上面的那条棱从前到后延伸"
          ],
          [
            2,
            "画在长方形正中间，是一条竖直的实线"
          ]
        ]
      },
      {
        "goal": true,
        "q": "俯视图",
        "m": "俯视图是从正上方往下看，保持左右方向和从正面看一致。"
      }
    ],
    "idea": "先从正上方看整个正三棱柱的外框形状，再看最上面那条棱的方向以及能不能被看见。",
    "steps": [
      {
        "title": "确定外轮廓的形状",
        "work": [
          "题图中的正三棱柱横放在水平面上，底面长方形铺在下面",
          "从正上方往下看，前后两条边是前后两个三角形底面的底边，左右两条边是下面长方形侧面的左右两条棱，合起来外轮廓是一个长方形",
          "最上面的那条棱从前到后延伸，正好把上面的两个斜面隔开"
        ],
        "why": "先看最外面的边界，就能排除形状不对的图。"
      },
      {
        "title": "判断中间棱的方向和虚实",
        "work": [
          "从正上方往下看时，前后方向在图里表现为上下（竖直）方向",
          "最上面的那条棱在正三棱柱的最高处，没有东西挡住这条棱，看得见",
          "所以这条棱画在长方形正中间，是一条竖直的实线，选 A"
        ],
        "why": "四个选项的外框都是长方形，区别只在中间有没有线、线是竖的还是横的、是实线还是虚线。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "选 A"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "外框是长方形，中间的竖直实线表示最上面那条从前到后延伸、看得见的棱。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "中间的竖线画成了虚线。虚线表示被挡住看不见的棱，而这条棱在最上面，没有被挡住。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏画了最上面那条看得见的棱，这个图实际是正三棱柱的左视图。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "中间的实线画成了横线，只有把正三棱柱转过 $90^\\circ$、让最上面的棱左右放置时，从上面看到的才是横线。"
      }
    ],
    "pitfalls": [
      "忘记画中间看得见的棱，只看底面的长方形，会错选 C。",
      "把最上面的棱看成横向的，没有按正面箭头的方向摆放俯视图，会错选 D。"
    ],
    "summary": "选俯视图：先看正面的方向定好左右和前后，再画外轮廓，最后把上面看得见的棱画成实线、被挡住的棱画成虚线。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "平行线分线段成比例",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。例如 $AD\\parallel BE\\parallel CF$ 时，$\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$。三条平行线夹出已知线段、求另一条对应线段时用。"
      }
    ],
    "keys": [
      {
        "q": "$AD \\parallel BE \\parallel CF$",
        "m": "有三条互相平行的直线，可以用平行线分线段成比例列出比例式。",
        "at": [
          [
            1,
            "$\\because AD\\parallel BE\\parallel CF$"
          ]
        ]
      },
      {
        "q": "$AB = 4$，$BC = 3$，$DF = 14$",
        "m": "题干给的是整段 $DF$ 的长，所以左边也要先算出整段 $AC=AB+BC$ 来和 $DF$ 对应。",
        "at": [
          [
            1,
            "$AC=AB+BC=4+3=7$"
          ],
          [
            2,
            "$\\dfrac{4}{7}=\\dfrac{DE}{14}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$DE$ 的长",
        "m": "找出 $DE$ 与 $DF$ 的比等于哪两条线段的比。"
      }
    ],
    "idea": "先算出整段 $AC$ 的长，再用平行线分线段成比例列出含 $DE$ 的比例式求解。",
    "steps": [
      {
        "title": "算 $AC$ 的长，写对应线段的比例式",
        "work": [
          "$AC=AB+BC=4+3=7$",
          "$\\because AD\\parallel BE\\parallel CF$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$（两条直线被一组平行线所截，所得的对应线段成比例）"
        ],
        "why": "已知的是整条线段 $DF$，所以把 $AB$ 和 $BC$ 相加得到整条线段 $AC$，才能和 $DF$ 对应。"
      },
      {
        "title": "代入数据求 $DE$",
        "work": [
          "$\\dfrac{4}{7}=\\dfrac{DE}{14}$（代入 $AB=4$，$AC=7$，$DF=14$）",
          "$7DE=56$（交叉相乘）",
          "$DE=8$（两边都除以 $7$）"
        ],
        "why": "比例式里只剩 $DE$ 未知，交叉相乘就能解出 $DE$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$DE=8$"
    ],
    "check": "算出 $DE=8$ 后，$EF=DF-DE=14-8=6$。检查 $DE:EF=8:6=4:3$，正好等于 $AB:BC=4:3$，正确。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$6$ 是下面那段 $EF$ 的长，不是上面那段 $DE$ 的长，把 $AB$ 和 $BC$ 的顺序用反会得到 $6$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $DE$ 当成了 $DF$ 的一半，没有按 $AB:BC=4:3$ 来分 $14$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$DE$ 占 $DF$ 的 $\\dfrac{4}{7}$，算出 $14\\times\\dfrac{4}{7}=8$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "当 $DE=9$ 时 $EF=5$，$9:5$ 不等于 $4:3$。"
      }
    ],
    "pitfalls": [
      "没有先算 $AC=AB+BC=7$，直接列成 $\\dfrac{4}{3}=\\dfrac{DE}{14}$，把局部 $BC$ 当成整体 $AC$。",
      "求出 $EF=6$ 后误当成 $DE$，错选 A。"
    ],
    "summary": "平行线分线段成比例：先看已知是“部分”还是“整体”，左右两条截线保持同样的“部分比整体”关系。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "二次函数的顶点式",
        "content": "抛物线 $y=a(x-h)^2+k$（$a\\ne0$）的顶点坐标是 $(h,k)$。横坐标 $h$ 和括号里常数项的符号相反，纵坐标 $k$ 和括号外面的常数项相同。函数已写成顶点式、直接求顶点时用。"
      }
    ],
    "keys": [
      {
        "q": "$y = 5(x + 1)^{2} - 2$",
        "m": "已经是顶点式，把 $x+1$ 改写成 $x-(-1)$，就能直接读出 $h$ 和 $k$。",
        "at": [
          [
            1,
            "把 $y=5(x+1)^2-2$ 写成 $y=5[x-(-1)]^2+(-2)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "顶点坐标",
        "m": "读出顶点 $(h,k)$ 的横坐标和纵坐标。"
      }
    ],
    "idea": "把式子对照顶点式 $y=a(x-h)^2+k$，直接读出 $h$ 和 $k$。",
    "steps": [
      {
        "title": "对照顶点式读出顶点坐标",
        "work": [
          "把 $y=5(x+1)^2-2$ 写成 $y=5[x-(-1)]^2+(-2)$",
          "对照顶点式 $y=a(x-h)^2+k$，得 $h=-1$，$k=-2$",
          "$\\therefore$ 抛物线的顶点坐标是 $(-1,-2)$"
        ],
        "why": "顶点式括号里是减号 $x-h$，先化成减一个数的样子不容易把符号看反。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 抛物线的顶点坐标是 $(-1,-2)$"
    ],
    "check": "当 $x=-1$ 时，$5(-1+1)^2-2=-2$；当 $x$ 取任何别的数时，$(x+1)^2>0$，函数值都大于 $-2$，所以 $(-1,-2)$ 就是最低点（顶点）。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把括号外面的 $-2$ 的负号弄丢了，纵坐标应该是 $-2$，不是 $2$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "括号里是 $x+1$，横坐标是 $-1$；括号外是 $-2$，纵坐标是 $-2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把括号里的 $+1$ 直接照抄成横坐标 $1$，忘记横坐标和括号里的符号相反。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "横坐标和纵坐标的符号都弄反了。"
      }
    ],
    "pitfalls": [
      "看到 $(x+1)^2$ 直接把横坐标写成 $1$，会错选 C。记住让平方项等于 $0$ 的 $x$ 值才是顶点的横坐标。"
    ],
    "summary": "顶点式读顶点：括号内取相反数得横坐标，括号外照抄符号得纵坐标。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "菱形的面积公式与对角线性质",
        "content": "菱形的面积等于两条对角线乘积的一半，即 $S=\\dfrac{1}{2}AC\\cdot BD$；并且菱形的对角线互相平分。已知面积和一条对角线求另一条对角线时用。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。在直角三角形中看到斜边的中点与直角顶点的连线时用。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$ 的面积为 $14$",
        "m": "菱形面积等于两条对角线乘积的一半，可以和 $BD$ 一起算出 $AC$。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{1}{2}AC\\cdot BD=14$"
          ]
        ]
      },
      {
        "q": "对角线 $AC$ 与 $BD$ 相交于点 $O$",
        "m": "菱形的对角线互相平分，所以点 $O$ 是 $AC$ 的中点。",
        "at": [
          [
            2,
            "$\\therefore$ 点 $O$ 是 $AC$ 的中点（菱形的对角线互相平分）"
          ]
        ]
      },
      {
        "q": "对角线 $BD$ 的长为 $7$",
        "m": "把 $BD=7$ 代入面积公式就能求出 $AC$。",
        "at": [
          [
            1,
            "$\\dfrac{1}{2}AC\\times7=14$"
          ]
        ]
      },
      {
        "q": "$AE \\perp BC$ 于点 $E$",
        "m": "$\\angle AEC=90^\\circ$，所以 $\\triangle AEC$ 是以 $AC$ 为斜边的直角三角形。",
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
        "m": "$OE$ 正好是直角三角形 $AEC$ 斜边 $AC$ 上的中线。"
      }
    ],
    "idea": "先用菱形面积公式求出对角线 $AC$，再在直角三角形 $AEC$ 中用“斜边上的中线等于斜边的一半”求 $OE$。",
    "steps": [
      {
        "title": "由菱形面积求对角线 $AC$",
        "work": [
          "$\\because$ 菱形 $ABCD$ 的面积为 $14$",
          "$\\therefore\\dfrac{1}{2}AC\\cdot BD=14$（菱形的面积等于两条对角线乘积的一半）",
          "$\\dfrac{1}{2}AC\\times7=14$（代入 $BD=7$）",
          "$7AC=28$（两边都乘 $2$）",
          "$AC=4$（两边都除以 $7$）"
        ],
        "why": "题干给了菱形的面积和一条对角线 $BD$，立刻能把另一条对角线 $AC$ 算出来。"
      },
      {
        "title": "在 $\\text{Rt}\\triangle AEC$ 中求 $OE$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形，对角线 $AC$ 与 $BD$ 相交于点 $O$",
          "$\\therefore$ 点 $O$ 是 $AC$ 的中点（菱形的对角线互相平分）",
          "$\\because AE\\perp BC$",
          "$\\therefore\\angle AEC=90^\\circ$（垂直的定义）",
          "$\\therefore$ 在 $\\text{Rt}\\triangle AEC$ 中，$OE=\\dfrac{1}{2}AC$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\therefore OE=\\dfrac{1}{2}\\times4=2$（代入 $AC=4$）"
        ],
        "why": "点 $E$ 是直角顶点，点 $O$ 是斜边 $AC$ 的中点，$OE$ 正好连在直角顶点和斜边中点之间。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore OE=\\dfrac{1}{2}\\times4=2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把菱形面积误用成 $AC\\cdot BD=14$ 会算出 $AC=2$，再取一半就会错得 $1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$4$ 是对角线 $AC$ 的全长，忘记再除以 $2$ 就会错得 $4$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "先求出 $AC=4$，再由斜边中线性质得 $OE=\\dfrac{1}{2}AC=2$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$OE$ 等于 $AC$ 的一半，即 $2$，不是 $5$。"
      }
    ],
    "pitfalls": [
      "算菱形面积时漏掉前面的 $\\dfrac{1}{2}$，把 $AC$ 算成 $2$，会错选 A。",
      "算出 $AC=4$ 后直接当成答案，忘记 $OE$ 只有 $AC$ 的一半，会错选 B。"
    ],
    "summary": "菱形里遇到垂线和对角线交点：先用面积求对角线，再用“对角线互相平分 + 直角三角形斜边上的中线”求线段长。"
  },
  "5": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一元二次方程根与系数的关系",
        "content": "如果一元二次方程 $ax^2+bx+c=0$（$a\\ne0$）有两个实数根 $x_1$，$x_2$，那么 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。求关于两根的对称代数式的值时用。"
      }
    ],
    "keys": [
      {
        "q": "方程 $x^{2} - x - 2 = 0$ 的两个根是 $x_{1}$ 和 $x_{2}$",
        "m": "对照 $ax^2+bx+c=0$ 得 $a=1$，$b=-1$，$c=-2$，可以马上写出两根之和与两根之积。",
        "at": [
          [
            1,
            "在方程 $x^2-x-2=0$ 中，$a=1$，$b=-1$，$c=-2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$x_{1}^{2} x_{2} + x_{1} x_{2}^{2}$ 的值",
        "m": "提取公因式 $x_1x_2$，把原式变成只含 $x_1x_2$ 和 $x_1+x_2$ 的式子。"
      }
    ],
    "idea": "先用根与系数的关系写出 $x_1+x_2$ 和 $x_1x_2$，再把所求式子提取公因式后代入。",
    "steps": [
      {
        "title": "写出 $x_1+x_2$ 和 $x_1x_2$",
        "work": [
          "在方程 $x^2-x-2=0$ 中，$a=1$，$b=-1$，$c=-2$",
          "$\\Delta=(-1)^2-4\\times1\\times(-2)=1+8=9>0$（方程有两个不相等的实数根）",
          "$\\therefore x_1+x_2=-\\dfrac{-1}{1}=1$，$x_1x_2=\\dfrac{-2}{1}=-2$（一元二次方程根与系数的关系）"
        ],
        "why": "所求式子关于 $x_1$，$x_2$ 对称，用根与系数的关系最直接。"
      },
      {
        "title": "因式分解并代入求值",
        "work": [
          "$x_1^2x_2+x_1x_2^2=x_1x_2(x_1+x_2)$（提取公因式 $x_1x_2$）",
          "$=(-2)\\times1$（代入 $x_1x_2=-2$，$x_1+x_2=1$）",
          "$=-2$"
        ],
        "why": "两项都含有 $x_1x_2$，提出来后括号里正好是 $x_1+x_2$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=-2$"
    ],
    "check": "直接解方程：$(x-2)(x+1)=0$，两根为 $2$ 和 $-1$。代入原式得 $2^2\\times(-1)+2\\times(-1)^2=-4+2=-2$，正确。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把原本相乘的 $x_1x_2(x_1+x_2)$ 误算成了相加，即 $(-2)+1=-1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$1$ 只是 $x_1+x_2$ 的值，忘记再乘 $x_1x_2=-2$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$x_1x_2(x_1+x_2)=(-2)\\times1=-2$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把两根之和漏掉负号错算成 $x_1+x_2=-1$，算成 $(-2)\\times(-1)=2$，或者漏掉 $x_1x_2=-2$ 的负号，都会错得 $2$。"
      }
    ],
    "pitfalls": [
      "套用 $x_1+x_2=-\\dfrac{b}{a}$ 时忘记前面的负号，把 $x_1+x_2$ 算成 $-1$，会错选 D。"
    ],
    "summary": "求关于两根的式子的值：先变形成只含 $x_1+x_2$ 和 $x_1x_2$ 的形式，再代入根与系数的关系；代入时一定带紧系数的正负号。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "平均增长率问题",
        "content": "如果原来的量是 $a$，每个周期的平均增长率都是 $x$，那么经过 $1$ 个周期后是 $a(1+x)$，经过 $2$ 个周期后是 $a(1+x)^2$。题目给出连续两个时间段的起始量和最终量、列方程时用。"
      }
    ],
    "keys": [
      {
        "q": "$3$ 月份此款飞行器产量为 $1200$ 台",
        "m": "$1200$ 是起始月份的产量，作增长前的基数。",
        "at": [
          [
            1,
            "$4$ 月份的产量为 $1200(1+x)$ 台"
          ]
        ]
      },
      {
        "q": "$5$ 月份的产量为 $1600$ 台",
        "m": "$1600$ 是连续增长两次后的最终产量，放在等号右边。",
        "at": [
          [
            1,
            "$1200(1+x)^2=1600$"
          ]
        ]
      },
      {
        "q": "这两个月产量的月平均增长率为 $x$",
        "m": "从 $3$ 月到 $4$ 月增长一次，从 $4$ 月到 $5$ 月再增长一次，一共乘两次 $(1+x)$。",
        "at": [
          [
            1,
            "$5$ 月份的产量为 $1200(1+x)(1+x)=1200(1+x)^2$ 台"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列方程正确的是",
        "m": "写出由 $3$ 月产量推到 $5$ 月产量的等式。"
      }
    ],
    "idea": "按月份一步一步算：先由 $3$ 月产量写出 $4$ 月产量，再由 $4$ 月产量写出 $5$ 月产量，再令 $5$ 月产量等于 $1600$。",
    "steps": [
      {
        "title": "依次写出 $4$ 月和 $5$ 月的产量并列方程",
        "work": [
          "$3$ 月份的产量为 $1200$ 台，月平均增长率为 $x$",
          "$4$ 月份的产量为 $1200(1+x)$ 台（在 $3$ 月份的基础上增长 $x$）",
          "$5$ 月份的产量为 $1200(1+x)(1+x)=1200(1+x)^2$ 台（在 $4$ 月份的基础上再增长 $x$）",
          "根据 $5$ 月份产量为 $1600$ 台，列方程 $1200(1+x)^2=1600$"
        ],
        "why": "$5$ 月份的增长是以 $4$ 月份的产量为基础，不是以 $3$ 月份为基础，所以要连续乘两次 $(1+x)$。"
      }
    ],
    "end": [
      1,
      "$1200(1+x)^2=1600$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只乘了一次 $(1+x)$，等号左边是 $4$ 月份的产量，少算了 $4$ 月到 $5$ 月这一次增长。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把两个月的增长直接加成 $2x$，没有把 $4$ 月份新增加的产量也算进 $5$ 月份的增长基数里。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "连续两个月各乘一次 $(1+x)$，得到 $1200(1+x)^2=1600$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把下降率公式当成增长率公式，且把基数和最终量写反了。增长率是加 $x$，不是减 $x$。"
      }
    ],
    "pitfalls": [
      "看到“两个月”就写成 $1+2x$，会错选 B。月平均增长率是逐月累乘，要写成 $(1+x)^2$。"
    ],
    "summary": "连续两个周期的平均增长率问题，记住公式：起始量 $\\times(1+x)^2=$ 最终量。"
  },
  "7": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一次函数图象与 $a$、$b$ 的符号",
        "content": "直线 $y=ax+b$（$a\\ne0$）从左往右下降时 $a<0$，上升时 $a>0$；与 $y$ 轴交在负半轴时 $b<0$，交在正半轴时 $b>0$。由直线经过的象限判断字母符号时用。"
      },
      {
        "name": "二次函数的开口方向与对称轴",
        "content": "抛物线 $y=ax^2+bx+c$（$a\\ne0$）在 $a>0$ 时开口向上，$a<0$ 时开口向下；对称轴是直线 $x=-\\dfrac{b}{2a}$。由系数符号识别抛物线图象时用。"
      }
    ],
    "keys": [
      {
        "q": "经过第二、三、四象限",
        "m": "直线不经过第一象限，说明从左往右下降（$a<0$），且与 $y$ 轴交在负半轴（$b<0$）。",
        "at": [
          [
            1,
            "$\\because$ 一次函数 $y=ax+b$ 的图象经过第二、三、四象限"
          ]
        ]
      },
      {
        "q": "二次函数 $y = ax^{2} + bx$",
        "m": "式子里的 $a$、$b$ 和一次函数相同，且常数项为 $0$，图象经过原点。",
        "at": [
          [
            2,
            "抛物线 $y=ax^2+bx$ 开口向下"
          ]
        ]
      },
      {
        "goal": true,
        "q": "图象只可能是",
        "m": "根据开口方向和对称轴在 $y$ 轴哪一侧来排除选项。"
      }
    ],
    "idea": "先由一次函数经过的象限定出 $a$ 和 $b$ 的正负，再据此确定抛物线的开口方向和对称轴位置。",
    "steps": [
      {
        "title": "由一次函数判断 $a$ 和 $b$ 的符号",
        "work": [
          "$\\because$ 一次函数 $y=ax+b$ 的图象经过第二、三、四象限",
          "$\\therefore$ 直线从左往右下降，且与 $y$ 轴交于负半轴（直线不经过第一象限）",
          "$\\therefore a<0$，$b<0$（一次函数系数与图象位置的关系）"
        ],
        "why": "两个函数共用同一个 $a$ 和 $b$，必须先把 $a$、$b$ 的符号定下来。"
      },
      {
        "title": "判断抛物线的开口方向和对称轴位置",
        "work": [
          "$\\because a<0$",
          "$\\therefore$ 抛物线 $y=ax^2+bx$ 开口向下（二次项系数小于 $0$ 时抛物线开口向下）",
          "$\\because a<0$，$b<0$",
          "$\\therefore\\dfrac{b}{2a}>0$（两个负数相除得正数）",
          "$\\therefore-\\dfrac{b}{2a}<0$（正数前面加负号是负数）",
          "$\\therefore$ 对称轴在 $y$ 轴的左侧（对称轴是直线 $x=-\\dfrac{b}{2a}$，且 $-\\dfrac{b}{2a}<0$）",
          "开口向下且对称轴在 $y$ 轴左侧的是图 C"
        ],
        "why": "四个选项的抛物线都过原点，只要看开口朝上还是朝下、对称轴在 $y$ 轴左边还是右边，就能唯一确定答案。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "图 C"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "抛物线开口向上，对应 $a>0$，与 $a<0$ 矛盾。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "抛物线开口向上且对称轴在 $y$ 轴右侧，对应 $a>0$、$b<0$，与 $a<0$ 矛盾。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "抛物线经过原点、开口向下，且对称轴在 $y$ 轴左侧，两项判断都符合。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "开口向下与 $a<0$ 相符，但对称轴在 $y$ 轴右侧说明 $-\\dfrac{b}{2a}>0$，在 $a<0$ 时需要 $b>0$，与 $b<0$ 矛盾。"
      }
    ],
    "pitfalls": [
      "算对称轴 $x=-\\dfrac{b}{2a}$ 时漏掉最前面的负号，看到 $a<0$、$b<0$ 误以为对称轴在 $y$ 轴右侧，会错选 D。"
    ],
    "summary": "两函数共用系数选图：先看直线经过的象限定 $a$、$b$ 符号，再看抛物线开口方向（$a$）和对称轴位置（$-\\dfrac{b}{2a}$）。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "两个三角形相似、相似比为 $m:n$ 时，它们的对应边之比是 $m:n$，面积之比是 $m^2:n^2$。平行四边形内由平行边构成“X 字形”相似求面积比时用。"
      },
      {
        "name": "等高三角形的面积比",
        "content": "两个三角形的高相等时，它们的面积之比等于对应底边之比。两个三角形共用同一条边所在的直线且共用第三个顶点时用。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "对边平行且相等（$DC\\parallel AB$，$DC=AB$），对角线 $BD$ 把平行四边形分成面积相等的两个三角形。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            3,
            "$S_{\\triangle BCD}=S_{\\triangle ABD}=28k$（平行四边形的对角线把平行四边形分成两个面积相等的三角形）"
          ]
        ]
      },
      {
        "q": "$DE : EC = 3 : 1$",
        "m": "$DE$ 占 $DC$ 的 $3$ 份，$EC$ 占 $1$ 份，整条 $DC$ 占 $4$ 份，所以 $DE:AB=3:4$。",
        "at": [
          [
            1,
            "$\\because DE:EC=3:1$"
          ]
        ]
      },
      {
        "q": "连接 $AE$ 交 $BD$ 于点 $F$",
        "m": "构成 $\\triangle DEF$ 和 $\\triangle BAF$ 这一对相似三角形，同时把 $BD$ 分成 $DF$ 和 $BF$ 两段。",
        "at": [
          [
            1,
            "$\\therefore\\triangle DEF\\sim\\triangle BAF$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle DAF$ 与四边形 $BCEF$ 的面积之比",
        "m": "把所有图形的面积都用同一个字母 $k$ 表示出来，再作比。"
      }
    ],
    "idea": "先证 $\\triangle DEF\\sim\\triangle BAF$ 并得到相似比 $3:4$，设 $S_{\\triangle DEF}=9k$，依次用 $k$ 表示出 $\\triangle BAF$、$\\triangle DAF$ 和 $\\triangle BCD$ 的面积，再相减求四边形 $BCEF$ 的面积。",
    "steps": [
      {
        "title": "证明 $\\triangle DEF\\sim\\triangle BAF$ 并求相似比",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore DC\\parallel AB$，$DC=AB$（平行四边形的对边平行且相等）",
          "$\\because DE:EC=3:1$",
          "$\\therefore\\dfrac{DE}{DC}=\\dfrac{3}{3+1}=\\dfrac{3}{4}$，即 $\\dfrac{DE}{AB}=\\dfrac{3}{4}$（$DC=DE+EC$ 且 $DC=AB$）",
          "$\\because DE\\parallel AB$",
          "$\\therefore\\angle EDF=\\angle ABF$，$\\angle DEF=\\angle BAF$（两直线平行，内错角相等）",
          "$\\therefore\\triangle DEF\\sim\\triangle BAF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DF}{BF}=\\dfrac{DE}{AB}=\\dfrac{3}{4}$（相似三角形的对应边成比例）"
        ],
        "why": "$DE$ 和 $AB$ 平行且能算出长度比，构成“X 字形”相似，能同时得到边长比和面积比。"
      },
      {
        "title": "用 $k$ 表示 $\\triangle DEF$、$\\triangle BAF$、$\\triangle DAF$ 的面积",
        "work": [
          "$\\because\\triangle DEF\\sim\\triangle BAF$，相似比为 $3:4$",
          "$\\therefore\\dfrac{S_{\\triangle DEF}}{S_{\\triangle BAF}}=\\left(\\dfrac{3}{4}\\right)^2=\\dfrac{9}{16}$（相似三角形面积的比等于相似比的平方）",
          "设 $S_{\\triangle DEF}=9k$（$k>0$，图中红色区域），则 $S_{\\triangle BAF}=16k$（图中蓝色区域）",
          "$\\because\\triangle DAF$ 和 $\\triangle BAF$ 的底边 $DF$ 和 $BF$ 在同一条直线上，且共用顶点 $A$（高相等）",
          "$\\therefore\\dfrac{S_{\\triangle DAF}}{S_{\\triangle BAF}}=\\dfrac{DF}{BF}=\\dfrac{3}{4}$（等高三角形的面积之比等于底边之比）",
          "$\\therefore S_{\\triangle DAF}=\\dfrac{3}{4}\\times16k=12k$（图中绿色区域）"
        ],
        "why": "把面积设成 $9k$ 和 $16k$，后面算出来的每块面积都是整数倍的 $k$，不容易出错。"
      },
      {
        "title": "求四边形 $BCEF$ 的面积及所求比值",
        "work": [
          "$S_{\\triangle ABD}=S_{\\triangle DAF}+S_{\\triangle BAF}=12k+16k=28k$",
          "$S_{\\triangle BCD}=S_{\\triangle ABD}=28k$（平行四边形的对角线把平行四边形分成两个面积相等的三角形）",
          "$\\therefore S_{\\text{四边形}BCEF}=S_{\\triangle BCD}-S_{\\triangle DEF}=28k-9k=19k$（图中橙色区域）",
          "$\\therefore S_{\\triangle DAF}:S_{\\text{四边形}BCEF}=12k:19k=12:19$"
        ],
        "why": "四边形 $BCEF$ 不规则，用 $\\triangle BCD$ 减去 $\\triangle DEF$ 就能直接算出来。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore S_{\\triangle DAF}:S_{\\text{四边形}BCEF}=12k:19k=12:19$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 283.28\"><polygon points=\"115.38,54.1 290.46,54.1 187.91,129.13\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"284.62,229.18 51.18,229.18 187.91,129.13\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"115.38,54.1 51.18,229.18 187.91,129.13\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"284.62,229.18 348.82,54.1 290.46,54.1 187.91,129.13\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"51.18,229.18 284.62,229.18 348.82,54.1 115.38,54.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.18\" y1=\"229.18\" x2=\"290.46\" y2=\"54.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.62\" y1=\"229.18\" x2=\"115.38\" y2=\"54.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"51.18\" cy=\"229.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.18\" y=\"241.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"284.62\" cy=\"229.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"290.62\" y=\"241.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"348.82\" cy=\"54.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"354.82\" y=\"50.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"115.38\" cy=\"54.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"101.38\" y=\"48.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"290.46\" cy=\"54.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.46\" y=\"46.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"187.91\" cy=\"129.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"183.91\" y=\"148.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"189.92\" y=\"83.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">9k</text><text x=\"163.57\" y=\"201.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">16k</text><text x=\"106.16\" y=\"141.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">12k</text><text x=\"270.7\" y=\"143.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#b45309\">19k</text></svg>",
        "caption": "用 $k$ 标出平行四边形内四个区域的面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle DEF$，面积为 $9k$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle BAF$，面积为 $16k$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle DAF$，面积为 $12k$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "四边形 $BCEF$，面积为 $28k-9k=19k$"
          }
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$3:4$ 是 $DE:AB$（即相似比），不是 $\\triangle DAF$ 与四边形 $BCEF$ 的面积比。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$9:16$ 是 $\\triangle DEF$ 与 $\\triangle BAF$ 的面积比，没有看清题目问的是哪两个图形。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$S_{\\triangle DAF}=12k$，$S_{\\text{四边形}BCEF}=19k$，比值为 $12:19$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$9:28$ 是 $\\triangle DEF$ 与 $\\triangle BCD$ 的面积比，既弄错了前项也忘记减去 $\\triangle DEF$。"
      }
    ],
    "pitfalls": [
      "把 $DE:EC=3:1$ 直接当成 $DE:AB=3:1$，忘记 $AB=DC=DE+EC$ 占 $4$ 份。",
      "算出 $S_{\\triangle DEF}=9k$、$S_{\\triangle BAF}=16k$ 后，忘记用等高三角形求出 $S_{\\triangle DAF}=12k$，直接拿 $9:16$ 当答案，会错选 B。"
    ],
    "summary": "平行四边形里的面积比：先找“X 字形”相似定出面积份数，再用等高三角形补出相邻三角形的面积，最后用半个平行四边形相减求不规则四边形。"
  },
  "9": {
    "answer": "B",
    "knowledge": [
      {
        "name": "尺规作角平分线",
        "content": "以角的顶点为圆心画弧交两边于两点，再分别以这两点为圆心、大于两点距离一半为半径画弧交于一点，过顶点与该交点的射线就是这个角的平分线。看到题目描述这套作弧步骤时，直接识别出角平分线。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。直角三角形中如果共用一个锐角，这两个直角三角形一定相似。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$ 中，$AB = 6$，$BC = 8$",
        "m": "$\\angle BCD=90^\\circ$，$CD=AB=6$，在直角三角形 $BCD$ 中用勾股定理能算出 $BD=10$。",
        "at": [
          [
            1,
            "$\\therefore CD=AB=6$，$\\angle BCD=90^\\circ$"
          ],
          [
            1,
            "$\\therefore BD=\\sqrt{BC^2+CD^2}=\\sqrt{8^2+6^2}=10$"
          ]
        ]
      },
      {
        "q": "大于 $\\frac{1}{2}EF$ 长为半径作弧交于点 $P$，作射线 $BP$",
        "m": "这套作弧步骤是尺规作角平分线的标准画法，说明射线 $BP$ 平分 $\\angle DBC$，即 $\\angle DBG=\\angle QBG$。",
        "at": [
          [
            2,
            "由尺规作图可知，射线 $BP$ 平分 $\\angle DBC$"
          ]
        ]
      },
      {
        "q": "过点 $D$ 作 $BP$ 的垂线交 $BC$ 的延长线于点 $Q$，垂足为点 $G$",
        "m": "$\\angle BGD=\\angle BGQ=90^\\circ$，和角平分线合起来能证全等，同时给 $\\triangle DGH$ 提供直角。",
        "at": [
          [
            2,
            "$\\because DQ\\perp BP$ 于点 $G$"
          ],
          [
            4,
            "$\\because\\angle DGH=\\angle DCQ=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$HG$ 的长",
        "m": "$HG$ 是直角三角形 $DGH$ 的直角边，用相似三角形把 $HG$ 和已知边联系起来。"
      }
    ],
    "idea": "先由尺规作图认出 $BP$ 是角平分线，结合垂直证 $\\triangle BGD\\cong\\triangle BGQ$ 求出 $CQ$ 和 $DG$，再证 $\\triangle DGH\\sim\\triangle DCQ$ 求出 $HG$。",
    "steps": [
      {
        "title": "在 $\\text{Rt}\\triangle BCD$ 中求 $BD$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$AB=6$，$BC=8$",
          "$\\therefore CD=AB=6$，$\\angle BCD=90^\\circ$（矩形的对边相等，四个角都是直角）",
          "$\\therefore BD=\\sqrt{BC^2+CD^2}=\\sqrt{8^2+6^2}=10$（勾股定理）"
        ],
        "why": "矩形的两条邻边 $6$ 和 $8$ 已知，先算出对角线 $BD$，后面求 $BQ$ 要用到。"
      },
      {
        "title": "证 $\\triangle BGD\\cong\\triangle BGQ$，求 $CQ$",
        "work": [
          "由尺规作图可知，射线 $BP$ 平分 $\\angle DBC$",
          "$\\therefore\\angle DBG=\\angle QBG$（角平分线的定义，点 $Q$ 在 $BC$ 的延长线上，图中绿色角弧）",
          "$\\because DQ\\perp BP$ 于点 $G$",
          "$\\therefore\\angle BGD=\\angle BGQ=90^\\circ$（垂直的定义）",
          "在 $\\triangle BGD$ 和 $\\triangle BGQ$ 中，$\\angle DBG=\\angle QBG$，$BG=BG$（公共边），$\\angle BGD=\\angle BGQ$",
          "$\\therefore\\triangle BGD\\cong\\triangle BGQ$（ASA）",
          "$\\therefore BQ=BD=10$，$DG=QG$（全等三角形的对应边相等，图中蓝色等长短线）",
          "$\\therefore CQ=BQ-BC=10-8=2$（点 $C$ 在线段 $BQ$ 上，代入 $BQ=10$，$BC=8$）"
        ],
        "why": "角平分线加上垂直于角平分线的线段，一定会构造出关于角平分线对称的全等三角形。"
      },
      {
        "title": "在 $\\text{Rt}\\triangle DCQ$ 中求 $DQ$ 和 $DG$",
        "work": [
          "$\\because$ 点 $Q$ 在 $BC$ 的延长线上，$\\angle BCD=90^\\circ$",
          "$\\therefore\\angle DCQ=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "$\\therefore DQ=\\sqrt{CD^2+CQ^2}=\\sqrt{6^2+2^2}=\\sqrt{40}=2\\sqrt{10}$（勾股定理）",
          "$\\because DG=QG=\\dfrac{1}{2}DQ$",
          "$\\therefore DG=\\dfrac{1}{2}\\times2\\sqrt{10}=\\sqrt{10}$（代入 $DQ=2\\sqrt{10}$）"
        ],
        "why": "算出 $CQ=2$ 后，直角三角形 $DCQ$ 的两条直角边都知道了，可以马上求出 $DQ$ 和 $DQ$ 的一半 $DG$。"
      },
      {
        "title": "证 $\\triangle DGH\\sim\\triangle DCQ$，求 $HG$",
        "work": [
          "$\\because\\angle DGH=\\angle DCQ=90^\\circ$，$\\angle GDH=\\angle CDQ$（公共角）",
          "$\\therefore\\triangle DGH\\sim\\triangle DCQ$（两角分别相等的两个三角形相似，图中红色和蓝色区域）",
          "$\\therefore\\dfrac{HG}{CQ}=\\dfrac{DG}{CD}$（相似三角形的对应边成比例）",
          "$\\dfrac{HG}{2}=\\dfrac{\\sqrt{10}}{6}$（代入 $CQ=2$，$DG=\\sqrt{10}$，$CD=6$）",
          "$HG=\\dfrac{2\\sqrt{10}}{6}=\\dfrac{\\sqrt{10}}{3}$（两边都乘 $2$，约分）"
        ],
        "why": "要求的 $HG$（图中红色粗线）和刚求出的 $DG$ 是 $\\triangle DGH$ 的两条直角边，$\\triangle DGH$ 和 $\\triangle DCQ$ 共用顶点 $D$ 的锐角，证相似就能一步算出 $HG$。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$HG=\\dfrac{2\\sqrt{10}}{6}=\\dfrac{\\sqrt{10}}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 287.62\"><polygon points=\"300.43,47.31 300.43,237.15 363.7,237.15\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"300.43,47.31 332.07,142.23 300.43,152.78\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"47.31,47.31 47.31,237.15 300.43,237.15 300.43,47.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.31\" y1=\"237.15\" x2=\"300.43\" y2=\"47.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.43\" y1=\"237.15\" x2=\"363.7\" y2=\"237.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.43\" y1=\"47.31\" x2=\"363.7\" y2=\"237.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.31\" y1=\"237.15\" x2=\"382.69\" y2=\"125.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.43\" y1=\"152.78\" x2=\"332.07\" y2=\"142.23\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"300.43,228.15 309.43,228.15 309.43,237.15\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"329.22,133.69 320.68,136.54 323.53,145.08\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M73.87,228.29 A28,28 0 0,1 75.31,237.15\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M74.51,216.75 A34,34 0 0,1 79.57,226.4\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"320.99\" y1=\"93.19\" x2=\"311.5\" y2=\"96.35\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"352.63\" y1=\"188.11\" x2=\"343.14\" y2=\"191.27\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"47.31\" cy=\"47.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.31\" y=\"45.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.31\" cy=\"237.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.31\" y=\"249.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"300.43\" cy=\"237.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296.43\" y=\"255.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"300.43\" cy=\"47.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.43\" y=\"41.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"363.7\" cy=\"237.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"368.7\" y=\"251.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"300.43\" cy=\"152.78\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"283.43\" y=\"170.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"332.07\" cy=\"142.23\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"341.07\" y=\"156.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"386.69\" y=\"123.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"32.31\" y=\"147.23\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"169.87\" y=\"253.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"328.07\" y=\"253.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text></svg>",
        "caption": "由全等得 $BQ=BD=10$、$DG=QG$，再由 $\\triangle DGH\\sim\\triangle DCQ$ 求 $HG$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle DGH$，红色粗线是要求的 $HG$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle DCQ$，与 $\\triangle DGH$ 相似；蓝色短线表示 $DG=QG$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "角平分线分出的等角 $\\angle DBG=\\angle QBG$"
          }
        ]
      }
    ],
    "check": "换一种算法验算：由角平分线性质，过 $H$ 作 $HM\\perp BD$，得 $HM=HC$、$BM=BC=8$、$DM=2$。设 $HC=x$，在 $\\text{Rt}\\triangle DMH$ 中 $x^2+2^2=(6-x)^2$，解得 $x=\\dfrac{8}{3}$，故 $DH=6-\\dfrac{8}{3}=\\dfrac{10}{3}$。再在 $\\text{Rt}\\triangle DGH$ 中算 $HG=\\sqrt{DH^2-DG^2}=\\sqrt{\\dfrac{100}{9}-10}=\\dfrac{\\sqrt{10}}{3}$，结果一致。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $DG=\\sqrt{10}$ 漏掉根号或误把 $HG$ 当成 $CQ$ 的一半，会错得 $1$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$HG=DG\\cdot\\dfrac{CQ}{CD}=\\sqrt{10}\\times\\dfrac{2}{6}=\\dfrac{\\sqrt{10}}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "写相似比时误把 $BC=8$ 当成 $CD$，列成 $\\dfrac{HG}{2}=\\dfrac{\\sqrt{10}}{8}$，会错算成 $\\dfrac{\\sqrt{10}}{4}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $CQ=2$ 错当成 $1$，或者忘记把 $\\dfrac{\\sqrt{10}}{6}$ 乘 $2$，会错得 $\\dfrac{\\sqrt{10}}{6}$。"
      }
    ],
    "pitfalls": [
      "没有认出题目里的尺规作图步骤就是画角平分线，导致看不出 $\\triangle BGD\\cong\\triangle BGQ$。",
      "写 $\\triangle DGH\\sim\\triangle DCQ$ 的比例式时弄混直角边，误把 $HG$ 对成 $CD$，会算出大于 $DG$ 的错误结果。"
    ],
    "summary": "看到“角平分线 + 垂线”，先证全等构造等腰三角形；求垂线段一侧的小线段，再找共锐角的直角三角形证相似。"
  },
  "10": {
    "answer": "D",
    "knowledge": [
      {
        "name": "二次函数在限定范围内的最值与取值范围",
        "content": "把含有参数的方程化成“参数 $=$ 二次式”的形式，参数能取到哪些值，就等于这个二次式在给定的 $x$ 范围内能取到的函数值范围。先看顶点横坐标是否在给定范围内，再算端点处的函数值；注意端点能不能取到，决定写 $\\le$ 还是 $<$。"
      }
    ],
    "keys": [
      {
        "q": "纵坐标是横坐标的 $2$ 倍",
        "m": "把文字翻译成等式：这个点满足 $y=2x$。",
        "at": [
          [
            1,
            "设抛物线上的“二倍点”为 $(x,2x)$"
          ]
        ]
      },
      {
        "q": "在 $-3 < x < 1$ 的范围内",
        "m": "注意两头都是严格小于号，不包含 $x=-3$ 和 $x=1$ 这两个端点。",
        "at": [
          [
            2,
            "对称轴是直线 $x=-\\dfrac{3}{2}$，在 $-3<x<1$ 的范围内"
          ],
          [
            3,
            "$\\because x$ 取不到 $-3$ 和 $1$"
          ]
        ]
      },
      {
        "q": "二次函数 $y = -x^{2} - x + c$",
        "m": "把 $y=2x$ 代入这个解析式，就能把 $c$ 单独表示出来。",
        "at": [
          [
            1,
            "$-x^2-x+c=2x$"
          ]
        ]
      },
      {
        "q": "至少存在一个“二倍点”",
        "m": "说明在 $-3<x<1$ 内至少有一个 $x$ 能让等式 $c=x^2+3x$ 成立，也就是 $c$ 必须落在 $x^2+3x$ 的取值范围内。",
        "at": [
          [
            1,
            "问题转化为：在 $-3<x<1$ 内，二次函数 $w=x^2+3x$ 的函数值能取到哪些数"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$c$ 的取值范围",
        "m": "写出 $c$ 的下限和上限，并检查两端能不能取等号。"
      }
    ],
    "idea": "把“二倍点” $y=2x$ 代入抛物线解出 $c=x^2+3x$，再配方画出辅助抛物线 $w=x^2+3x$ 在 $-3<x<1$ 这一段，看纵坐标 $w$ 的最低点和最高边界。",
    "steps": [
      {
        "title": "消去 $y$，用 $x$ 表示 $c$",
        "work": [
          "设抛物线上的“二倍点”为 $(x,2x)$（横坐标为 $x$，纵坐标为 $2x$）",
          "把 $(x,2x)$ 代入 $y=-x^2-x+c$，得 $-x^2-x+c=2x$",
          "$c=x^2+3x$（把 $-x^2-x$ 移到等号右边）",
          "问题转化为：在 $-3<x<1$ 内，二次函数 $w=x^2+3x$ 的函数值能取到哪些数"
        ],
        "why": "把 $c$ 单独留在一边，就不用让原抛物线上下移动，只要看一条固定抛物线在 $-3<x<1$ 这一段的高低范围。"
      },
      {
        "title": "配方求辅助抛物线的最低点",
        "work": [
          "$w=x^2+3x=x^2+3x+\\dfrac{9}{4}-\\dfrac{9}{4}=\\left(x+\\dfrac{3}{2}\\right)^2-\\dfrac{9}{4}$",
          "$\\because$ 二次项系数 $1>0$，抛物线 $w=x^2+3x$ 开口向上",
          "对称轴是直线 $x=-\\dfrac{3}{2}$，在 $-3<x<1$ 的范围内",
          "$\\therefore$ 当 $x=-\\dfrac{3}{2}$ 时，$w$ 取得最小值 $-\\dfrac{9}{4}$（图中红色实心点，可以取到）"
        ],
        "why": "开口向上的抛物线，只要顶点落在限定范围内，顶点就是最低点。"
      },
      {
        "title": "算两个端点的高度，定出 $c$ 的范围",
        "work": [
          "当 $x=-3$ 时，$w=(-3)^2+3\\times(-3)=9-9=0$",
          "当 $x=1$ 时，$w=1^2+3\\times1=1+3=4$",
          "比较两个端点，$4>0$，所以这一段抛物线（图中蓝色实线）的最高边界是 $w=4$（图中上方红色虚线）",
          "$\\because x$ 取不到 $-3$ 和 $1$（图中两个蓝色空心圆），且解 $x^2+3x=4$ 得 $(x+4)(x-1)=0$，即 $x=1$ 或 $x=-4$，都不在 $-3<x<1$ 内",
          "$\\therefore w$ 可以取到 $-\\dfrac{9}{4}$ 到 $4$ 之间的所有数，包含 $-\\dfrac{9}{4}$，不包含 $4$",
          "$\\therefore c$ 的取值范围是 $-\\dfrac{9}{4}\\le c<4$"
        ],
        "why": "最高点一定出现在离对称轴更远的那个端点附近，而且必须单独检查 $c=4$ 时有没有范围里的 $x$ 满足条件。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore c$ 的取值范围是 $-\\dfrac{9}{4}\\le c<4$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 493.54\"><polygon points=\"57.42,422.2 352.58,422.2 352.58,74.12 57.42,74.12\" fill=\"#e11d48\" fill-opacity=\"0.08\" stroke=\"none\"/><line x1=\"24\" y1=\"296.89\" x2=\"386\" y2=\"296.89\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"257.91\" y1=\"469.54\" x2=\"257.91\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,296.89 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M257.91,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"40.71,101.41 42.54,110.12 44.36,118.72 46.19,127.19 48.02,135.54 49.84,143.77 51.67,151.88 53.5,159.87 55.33,167.75 57.15,175.5 58.98,183.13 60.81,190.64 62.64,198.04 64.46,205.31 66.29,212.46 68.12,219.49 69.95,226.41 71.77,233.2 73.6,239.87 75.43,246.43 77.26,252.86 79.08,259.17 80.91,265.36 82.74,271.44 84.57,277.39 86.39,283.22 88.22,288.94 90.05,294.53 91.88,300.01 93.7,305.36 95.53,310.59 97.36,315.71 99.18,320.7 101.01,325.57 102.84,330.33 104.67,334.96 106.49,339.48 108.32,343.87 110.15,348.15 111.98,352.3 113.8,356.34 115.63,360.25 117.46,364.04 119.29,367.72 121.11,371.27 122.94,374.71 124.77,378.02 126.6,381.22 128.42,384.29 130.25,387.25 132.08,390.09 133.91,392.8 135.73,395.4 137.56,397.87 139.39,400.23 141.21,402.46 143.04,404.58 144.87,406.57 146.7,408.45 148.52,410.21 150.35,411.84 152.18,413.36 154.01,414.75 155.83,416.03 157.66,417.19 159.49,418.22 161.32,419.14 163.14,419.94 164.97,420.61 166.8,421.17 168.63,421.61 170.45,421.92 172.28,422.12 174.11,422.2 175.94,422.16 177.76,421.99 179.59,421.71 181.42,421.31 183.25,420.79 185.07,420.14 186.9,419.38 188.73,418.5 190.55,417.5 192.38,416.37 194.21,415.13 196.04,413.77 197.86,412.29 199.69,410.69 201.52,408.96 203.35,407.12 205.17,405.16 207,403.08 208.83,400.88 210.66,398.56 212.48,396.12 214.31,393.55 216.14,390.87 217.97,388.07 219.79,385.15 221.62,382.11 223.45,378.95 225.28,375.67 227.1,372.27 228.93,368.75 230.76,365.11 232.59,361.35 234.41,357.47 236.24,353.47 238.07,349.35 239.89,345.11 241.72,340.75 243.55,336.27 245.38,331.67 247.2,326.95 249.03,322.11 250.86,317.15 252.69,312.07 254.51,306.87 256.34,301.55 258.17,296.11 260,290.55 261.82,284.87 263.65,279.07 265.48,273.15 267.31,267.11 269.13,260.95 270.96,254.67 272.79,248.28 274.62,241.76 276.44,235.12 278.27,228.36 280.1,221.48 281.93,214.48 283.75,207.36 285.58,200.13 287.41,192.77 289.23,185.29 291.06,177.69 292.89,169.97 294.72,162.14 296.54,154.18 298.37,146.1 300.2,137.9 302.03,129.59 303.85,121.15 305.68,112.59 307.51,103.91 309.34,95.12 311.16,86.2 312.99,77.16 314.82,68.01 316.65,58.73 318.47,49.33 320.3,39.81 322.13,30.18 323.96,20.42 325.78,10.54 327.61,0.55 329.44,-9.57 331.26,-19.8 333.09,-30.16\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"90.83,296.89 92.22,301.03 93.62,305.11 95.01,309.11 96.4,313.04 97.79,316.91 99.18,320.7 100.58,324.43 101.97,328.08 103.36,331.67 104.75,335.18 106.15,338.63 107.54,342 108.93,345.31 110.32,348.55 111.72,351.71 113.11,354.81 114.5,357.84 115.89,360.8 117.28,363.69 118.68,366.51 120.07,369.26 121.46,371.94 122.85,374.55 124.25,377.09 125.64,379.56 127.03,381.96 128.42,384.29 129.82,386.56 131.21,388.75 132.6,390.87 133.99,392.93 135.38,394.91 136.78,396.83 138.17,398.67 139.56,400.45 140.95,402.15 142.35,403.79 143.74,405.35 145.13,406.85 146.52,408.28 147.92,409.63 149.31,410.92 150.7,412.14 152.09,413.29 153.48,414.37 154.88,415.38 156.27,416.32 157.66,417.19 159.05,417.99 160.45,418.72 161.84,419.38 163.23,419.97 164.62,420.49 166.02,420.95 167.41,421.33 168.8,421.64 170.19,421.89 171.58,422.06 172.98,422.17 174.37,422.2 175.76,422.17 177.15,422.06 178.55,421.89 179.94,421.64 181.33,421.33 182.72,420.95 184.12,420.49 185.51,419.97 186.9,419.38 188.29,418.72 189.68,417.99 191.08,417.19 192.47,416.32 193.86,415.38 195.25,414.37 196.65,413.29 198.04,412.14 199.43,410.92 200.82,409.63 202.22,408.28 203.61,406.85 205,405.35 206.39,403.79 207.78,402.15 209.18,400.45 210.57,398.67 211.96,396.83 213.35,394.91 214.75,392.93 216.14,390.87 217.53,388.75 218.92,386.56 220.32,384.29 221.71,381.96 223.1,379.56 224.49,377.09 225.88,374.55 227.28,371.94 228.67,369.26 230.06,366.51 231.45,363.69 232.85,360.8 234.24,357.84 235.63,354.81 237.02,351.71 238.42,348.55 239.81,345.31 241.2,342 242.59,338.63 243.98,335.18 245.38,331.67 246.77,328.08 248.16,324.43 249.55,320.7 250.95,316.91 252.34,313.04 253.73,309.11 255.12,305.11 256.52,301.03 257.91,296.89 259.3,292.68 260.69,288.4 262.08,284.05 263.48,279.63 264.87,275.14 266.26,270.58 267.65,265.95 269.05,261.25 270.44,256.48 271.83,251.64 273.22,246.73 274.62,241.76 276.01,236.71 277.4,231.59 278.79,226.41 280.18,221.15 281.58,215.83 282.97,210.43 284.36,204.97 285.75,199.43 287.15,193.83 288.54,188.15 289.93,182.41 291.32,176.6 292.72,170.71 294.11,164.76 295.5,158.74 296.89,152.65 298.28,146.49 299.68,140.26 301.07,133.96 302.46,127.59 303.85,121.15 305.25,114.64 306.64,108.06 308.03,101.41 309.42,94.69 310.82,87.91 312.21,81.05 313.6,74.12\" stroke=\"#2563eb\" stroke-width=\"2.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.42\" y1=\"422.2\" x2=\"352.58\" y2=\"422.2\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.42\" y1=\"74.12\" x2=\"352.58\" y2=\"74.12\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"174.37\" y1=\"296.89\" x2=\"174.37\" y2=\"422.2\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"313.6\" y1=\"296.89\" x2=\"313.6\" y2=\"74.12\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"90.83\" y1=\"293.89\" x2=\"90.83\" y2=\"299.89\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"313.6\" y1=\"293.89\" x2=\"313.6\" y2=\"299.89\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><text x=\"382\" y=\"314.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"265.91\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">w</text><text x=\"263.91\" y=\"313.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"174.37\" cy=\"422.2\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"134.37\" y=\"440.2\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(−3/2, −9/4)</text><circle cx=\"90.83\" cy=\"296.89\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"313.60\" cy=\"74.12\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"76.83\" y=\"314.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">−3</text><text x=\"309.6\" y=\"312.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"320.6\" y=\"65.12\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(1, 4)</text><text x=\"241.91\" y=\"70.12\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"263.91\" y=\"417.2\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">−9/4</text></svg>",
        "caption": "辅助抛物线 $w=x^2+3x$ 在 $-3<x<1$ 这一段的高度范围",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "$-3<x<1$ 这一段抛物线，两端为空心点 $(-3,0)$ 和 $(1,4)$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "下界 $w=-\\dfrac{9}{4}$（可取到）与上界 $w=4$（取不到）"
          }
        ]
      }
    ],
    "check": "取临界值验一遍：$c=-\\dfrac{9}{4}$ 时，$-x^2-x-\\dfrac{9}{4}=2x$ 即 $\\left(x+\\dfrac{3}{2}\\right)^2=0$，得 $x=-\\dfrac{3}{2}$，在 $-3<x<1$ 内；$c=4$ 时，$x^2+3x=4$ 得 $x=1$ 或 $x=-4$，都不在 $-3<x<1$ 内；取 $x=0.9$（在 $-3<x<1$ 内），对应 $c=0.9^2+3\\times0.9=3.51<4$，说明不小于 $-\\dfrac{9}{4}$ 且小于 $4$ 的数都能取到。正确。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把方程列成 $-x^2-x+c=0$ 只看判别式 $\\Delta\\ge0$，既忘了代入 $y=2x$，又忽略了 $-3<x<1$ 的范围限制，会错算出 $c\\ge-\\dfrac{1}{4}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "忘记把 $-x$ 和右边的 $2x$ 合并成 $3x$，配方算错下界为 $-\\dfrac{1}{4}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "上界算错成了 $-\\dfrac{1}{4}$，没有把端点 $x=1$ 代入 $x^2+3x$ 得到 $4$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "顶点在范围内所以 $-\\dfrac{9}{4}$ 能取到，端点 $x=1$ 取不到所以 $c<4$。"
      }
    ],
    "pitfalls": [
      "把“至少存在一个二倍点”只当成判别式 $\\Delta\\ge0$，忽略了 $-3<x<1$ 的限制，会漏掉上限 $c<4$。",
      "忘记检查端点是不是实心点，把 $c<4$ 错写成 $c\\le4$。"
    ],
    "summary": "限定范围内方程有解求参数范围：把参数单独移到等号一边，求另一边二次函数在该范围内的函数值取值范围，并逐一核对两端能否取等号。"
  },
  "11": {
    "answer": "$\\dfrac{1}{2}$",
    "knowledge": [
      {
        "name": "同分母分式拆项",
        "content": "$\\dfrac{a-b}{b}=\\dfrac{a}{b}-\\dfrac{b}{b}=\\dfrac{a}{b}-1$。已知 $\\dfrac{a}{b}$ 的值，求分子是 $a$、$b$ 的加减式且分母是 $b$（或 $a$）的分式时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{b} = \\frac{3}{2}$",
        "m": "不用求出 $a$ 和 $b$ 各自是多少，把 $\\dfrac{a}{b}$ 整体换成 $\\dfrac{3}{2}$ 即可。",
        "at": [
          [
            1,
            "$=\\dfrac{3}{2}-1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a - b}{b} =$",
        "m": "把分子拆开，凑出已知的 $\\dfrac{a}{b}$。"
      }
    ],
    "idea": "把 $\\dfrac{a-b}{b}$ 拆成两个分式的差，再代入 $\\dfrac{a}{b}=\\dfrac{3}{2}$。",
    "steps": [
      {
        "title": "拆开分子并代入",
        "work": [
          "$\\dfrac{a-b}{b}=\\dfrac{a}{b}-\\dfrac{b}{b}$（分母相同，分子相减可以拆成两个分数相减）",
          "$=\\dfrac{a}{b}-1$（$\\dfrac{b}{b}=1$）",
          "$=\\dfrac{3}{2}-1$（代入 $\\dfrac{a}{b}=\\dfrac{3}{2}$）",
          "$=\\dfrac{1}{2}$"
        ],
        "why": "已知的是 $\\dfrac{a}{b}$，拆开分子后正好出现 $\\dfrac{a}{b}$ 和常数 $1$。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{1}{2}$"
    ],
    "check": "取 $a=3$，$b=2$，满足 $\\dfrac{a}{b}=\\dfrac{3}{2}$，代入得 $\\dfrac{3-2}{2}=\\dfrac{1}{2}$，正确。",
    "pitfalls": [
      "把 $\\dfrac{b}{b}$ 当成 $0$，会错写成 $\\dfrac{3}{2}$；非零的数除以它本身等于 $1$。"
    ],
    "summary": "已知比值求分式的值：把分子按分母拆开变成含已知比值的式子，或者直接设 $a=3k$、$b=2k$ 代入约分。"
  },
  "12": {
    "answer": "$0.93$",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "在大量重复试验中，某事件发生的频率会逐渐稳定在某个常数附近，可以把这个稳定的常数作为该事件概率的估计值。给出不同试验次数下的频率统计表、估计概率时用。"
      }
    ],
    "keys": [
      {
        "q": "| 0.9290 | 0.9310 | 0.9297 |",
        "m": "抽取零件数达到 $1000$、$2000$、$3000$ 时，优等品的频率都紧紧贴近 $0.93$。",
        "at": [
          [
            1,
            "当抽取的零件数增大到 $1000$、$2000$、$3000$ 时，优等品的频率分别是 $0.9290$、$0.9310$、$0.9297$"
          ]
        ]
      },
      {
        "q": "结果精确到 $0.01$",
        "m": "最后结果要保留两位小数，按四舍五入看小数点后第三位。",
        "at": [
          [
            1,
            "精确到 $0.01$ 均为 $0.93$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "任意抽取一个零件是优等品的概率的估计值",
        "m": "写出频率稳定到的两位小数。"
      }
    ],
    "idea": "看试验次数最大的几组频率稳定在哪个两位小数附近。",
    "steps": [
      {
        "title": "由大量试验的频率确定概率估计值",
        "work": [
          "观察表格，当抽取的零件数增大到 $1000$、$2000$、$3000$ 时，优等品的频率分别是 $0.9290$、$0.9310$、$0.9297$",
          "这些频率都稳定在 $0.93$ 附近，且精确到 $0.01$ 均为 $0.93$",
          "$\\therefore$ 任意抽取一个零件是优等品的概率的估计值为 $0.93$（用大量重复试验中稳定的频率估计概率）"
        ],
        "why": "试验次数越多，频率越接近真实概率，重点看表格右侧样本量最大的几列。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 任意抽取一个零件是优等品的概率的估计值为 $0.93$"
    ],
    "pitfalls": [
      "把所有 $7$ 个频率直接求平均数，或者只看 $100$ 个零件时的 $0.91$，没有抓住“抽取次数越大越接近稳定值”。",
      "写成了 $0.9297$ 或 $0.9$，漏看了“结果精确到 $0.01$”。"
    ],
    "summary": "用频率估计概率：看试验次数最大时频率稳定在哪个数值附近，再按题目要求的位数四舍五入。"
  },
  "13": {
    "answer": "$16-6\\sqrt{2}$",
    "knowledge": [
      {
        "name": "平行投影中物高与影长成比例",
        "content": "同一时刻太阳光可以看作平行光线，竖直物体的高度与它在水平面上的影长之比是一个固定值。影子一部分落在地面、一部分落在墙面上时，从墙上影子的顶端向原物体作水平垂线，把问题分成矩形和直角三角形来算。"
      }
    ],
    "keys": [
      {
        "q": "甲楼 $AB$ 高 $16$ 米",
        "m": "$AB=16$，求出上面那段 $AF$ 后，用 $16-AF$ 就是 $DE$。",
        "at": [
          [
            2,
            "$\\therefore DE=BF=AB-AF=16-6\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "物高与影长的比是 $1 : \\sqrt{2}$",
        "m": "在平行光线下，竖直段 $AF$ 与水平影长 $EF$ 的比也是 $1:\\sqrt{2}$。",
        "at": [
          [
            2,
            "$\\therefore\\dfrac{AF}{EF}=\\dfrac{1}{\\sqrt{2}}$"
          ]
        ]
      },
      {
        "q": "两楼相距 $BD$ 为 $12$ 米",
        "m": "作水平线 $EF$ 后，矩形对边相等，$EF=BD=12$。",
        "at": [
          [
            1,
            "$\\therefore EF=BD=12$"
          ]
        ]
      },
      {
        "q": "结果保留根号",
        "m": "不要把 $\\sqrt{2}$ 换成小数，直接化简成最简二次根式。",
        "at": [
          [
            2,
            "$AF=\\dfrac{12}{\\sqrt{2}}=\\dfrac{12\\sqrt{2}}{2}=6\\sqrt{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "高 $DE =$",
        "m": "通过矩形把 $DE$ 搬到甲楼的下半段 $BF$ 上来求。"
      }
    ],
    "idea": "过点 $E$ 作 $EF\\perp AB$ 于点 $F$，利用矩形把 $DE$ 转化成 $BF$，再由物高与影长的比算出上半段 $AF$。",
    "steps": [
      {
        "title": "作辅助线 $EF\\perp AB$，构造矩形 $BDEF$",
        "work": [
          "过点 $E$ 作 $EF\\perp AB$ 于点 $F$（图中红色虚线）",
          "$\\because$ 甲楼 $AB$ 和乙楼 $CD$ 都垂直于地面 $BD$",
          "$\\therefore\\angle ABD=\\angle BDE=\\angle EFB=90^\\circ$（垂直的定义）",
          "$\\therefore$ 四边形 $BDEF$ 是矩形（有三个角是直角的四边形是矩形，图中蓝色区域）",
          "$\\therefore EF=BD=12$（米），$BF=DE$（矩形的对边相等）"
        ],
        "why": "太阳光被乙楼挡住了，从影子的顶端 $E$ 向甲楼作水平线，就能看出 $AF$ 的水平影长正好就是两楼间距 $EF$。"
      },
      {
        "title": "由物高与影长的比求 $AF$，再求 $DE$",
        "work": [
          "$EF$ 水平，$AF$ 竖直，光线 $AE$ 把 $AF$ 的影子正好投在水平线段 $EF$ 上（图中橙色区域）",
          "$\\because$ 此时物高与影长的比是 $1:\\sqrt{2}$",
          "$\\therefore\\dfrac{AF}{EF}=\\dfrac{1}{\\sqrt{2}}$（同一时刻平行光线下，物高与水平影长成比例）",
          "$\\dfrac{AF}{12}=\\dfrac{1}{\\sqrt{2}}$（代入 $EF=12$）",
          "$AF=\\dfrac{12}{\\sqrt{2}}=\\dfrac{12\\sqrt{2}}{2}=6\\sqrt{2}$（米，分子、分母同乘 $\\sqrt{2}$ 化简）",
          "$\\therefore DE=BF=AB-AF=16-6\\sqrt{2}$（米）"
        ],
        "why": "算出上半段 $AF$ 后，用整栋甲楼的高 $AB$ 减去 $AF$，就得到下半段 $BF$，也就是墙上的影高 $DE$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore DE=BF=AB-AF=16-6\\sqrt{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 454.76\"><polygon points=\"81.21,96.01 303.24,253.01 81.21,253.01\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"81.21,392.05 303.24,392.05 303.24,253.01 81.21,253.01\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><line x1=\"29.4\" y1=\"392.05\" x2=\"358.75\" y2=\"392.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"81.21\" y1=\"392.05\" x2=\"81.21\" y2=\"96.01\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303.24\" y1=\"392.05\" x2=\"303.24\" y2=\"49.75\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.1\" y1=\"61.99\" x2=\"303.24\" y2=\"253.01\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303.24\" y1=\"253.01\" x2=\"81.21\" y2=\"253.01\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"81.21,243.01 91.21,243.01 91.21,253.01\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"81.21,383.05 90.21,383.05 90.21,392.05\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"303.24,383.05 294.24,383.05 294.24,392.05\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"81.21\" cy=\"96.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"87.21\" y=\"88.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"81.21\" cy=\"392.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"76.21\" y=\"410.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"303.24\" cy=\"49.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.24\" y=\"47.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"303.24\" cy=\"392.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"298.24\" y=\"410.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"303.24\" cy=\"253.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"310.24\" y=\"258.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"81.21\" cy=\"253.01\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"65.21\" y=\"258.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"185.22\" y=\"409.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text><text x=\"185.22\" y=\"269.01\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">12</text></svg>",
        "caption": "过点 $E$ 作 $EF\\perp AB$，把影子问题拆成矩形 $BDEF$ 和直角三角形 $AEF$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $EF\\perp AB$，$EF=BD=12$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle AEF$，满足 $AF:EF=1:\\sqrt{2}$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "矩形 $BDEF$，故 $DE=BF=AB-AF$"
          }
        ]
      }
    ],
    "check": "换一种办法验算：若没有乙楼，甲楼在地面的全影长为 $16\\sqrt{2}$ 米，超出乙楼脚底 $D$ 的影长为 $(16\\sqrt{2}-12)$ 米，这部分影长对应的墙高为 $\\dfrac{16\\sqrt{2}-12}{\\sqrt{2}}=16-6\\sqrt{2}$ 米，完全一致。",
    "pitfalls": [
      "把物高与影长的比 $1:\\sqrt{2}$ 写反成 $\\dfrac{AF}{12}=\\sqrt{2}$，算出 $AF=12\\sqrt{2}>16$，比楼还高，肯定不对。",
      "直接把算出的 $AF=6\\sqrt{2}$ 当成 $DE$ 填进去，忘记还要用 $16$ 去减。"
    ],
    "summary": "太阳光下影子落到墙上：过墙上影子的顶端向原物体作水平垂线，用矩形转移距离和高度，再按物高与影长的比列式。"
  },
  "14": {
    "answer": "$m<1$",
    "knowledge": [
      {
        "name": "一元二次方程根的判别式",
        "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne0$），根的判别式 $\\Delta=b^2-4ac$。$\\Delta>0$ 时方程有两个不相等的实数根；$\\Delta=0$ 时有两个相等的实数根；$\\Delta<0$ 时没有实数根。由根的个数求字母的取值范围时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^{2} + 2x + m = 0$",
        "m": "二次项系数 $a=1$（已经是非零常数），一次项系数 $b=2$，常数项 $c=m$。",
        "at": [
          [
            1,
            "在方程 $x^2+2x+m=0$ 中，$a=1$，$b=2$，$c=m$"
          ]
        ]
      },
      {
        "q": "有两个不相等的实数根",
        "m": "等价于根的判别式严格大于 $0$（不能等于 $0$）。",
        "at": [
          [
            1,
            "$\\therefore\\Delta=b^2-4ac>0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的取值范围",
        "m": "解关于 $m$ 的一元一次不等式。"
      }
    ],
    "idea": "套用判别式 $\\Delta=b^2-4ac>0$，列出关于 $m$ 的不等式并求解。",
    "steps": [
      {
        "title": "列判别式不等式并求解",
        "work": [
          "在方程 $x^2+2x+m=0$ 中，$a=1$，$b=2$，$c=m$",
          "$\\because$ 方程有两个不相等的实数根",
          "$\\therefore\\Delta=b^2-4ac>0$（一元二次方程有两个不相等的实数根时，判别式大于 $0$）",
          "$2^2-4\\times1\\times m>0$（代入 $a=1$，$b=2$，$c=m$）",
          "$4-4m>0$",
          "$-4m>-4$（移项）",
          "$m<1$（两边同除以负数 $-4$，不等号方向改变）"
        ],
        "why": "二次项系数 $1$ 不含字母，直接用判别式大于 $0$ 就能确定 $m$ 的范围。"
      }
    ],
    "end": [
      1,
      "$m<1$"
    ],
    "check": "取 $m=0$（满足 $m<1$），方程是 $x^2+2x=0$，有 $0$ 和 $-2$ 两个不等实根；取 $m=1$，方程是 $(x+1)^2=0$，只有两个相等实根，所以不能取等号，只能写 $m<1$。",
    "pitfalls": [
      "把“有两个不相等的实数根”误写成 $\\Delta\\ge0$，会多写等号错填 $m\\le1$。",
      "解 $-4m>-4$ 时两边除以 $-4$ 忘记改变不等号方向，会错填 $m>1$。"
    ],
    "summary": "已知根的个数求参数范围：先读准 $a$、$b$、$c$，再按“不等实根 $\\Delta>0$，实根 $\\Delta\\ge0$”列不等式，除以负数记得变号。"
  },
  "15": {
    "answer": "$\\left(\\dfrac{3}{4}\\right)^{2026}$",
    "knowledge": [
      {
        "name": "等腰直角三角形的性质",
        "content": "直角三角形中有一个锐角是 $45^\\circ$ 时，另一个锐角也是 $45^\\circ$，两条直角边相等。题干出现高和 $45^\\circ$ 角时先用来求直角边。"
      },
      {
        "name": "平行截三角形得相似（A 字形相似）",
        "content": "平行于三角形一边的直线和其他两边相交，所截得的三角形与原三角形相似。直角三角形内连续作内接正方形时，每次都能得到与原直角三角形相似的新直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle B = 45^{\\circ}$",
        "m": "在直角三角形 $ABD$ 中，这个 $45^\\circ$ 角能推出 $BD=AD=1$。",
        "at": [
          [
            1,
            "$\\because\\angle B=45^\\circ$，$\\angle ADB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$BC = 4$，$BC$ 边上的高 $AD = 1$",
        "m": "$AD\\perp BC$ 给出直角，并且 $CD=BC-BD=4-1=3$，定出了 $\\triangle ADC$ 的两条直角边。",
        "at": [
          [
            1,
            "$\\therefore BD=AD=1$"
          ],
          [
            1,
            "$\\therefore CD=BC-BD=4-1=3$"
          ]
        ]
      },
      {
        "q": "四边形 $P_{1}Q_{1}H_{1}D$ 为正方形",
        "m": "正方形的四边相等且对边平行，$Q_1H_1\\parallel AD$，截出 $\\triangle Q_1H_1C\\sim\\triangle ADC$。",
        "at": [
          [
            2,
            "$\\because$ 四边形 $P_1Q_1H_1D$ 是正方形"
          ]
        ]
      },
      {
        "q": "四边形 $P_{2}Q_{2}H_{2}H_{1}$ 为正方形",
        "m": "同样截出 $\\triangle Q_2H_2C\\sim\\triangle Q_1H_1C$，每多作一个正方形，边长就乘一次相同的比例。",
        "at": [
          [
            3,
            "$\\because$ 四边形 $P_2Q_2H_2H_1$ 是正方形"
          ]
        ]
      },
      {
        "goal": true,
        "q": "线段 $P_{2026}Q_{2026}$ 的长度",
        "m": "算出前两三个正方形的边长，找到第 $n$ 个正方形边长的规律，再代入 $n=2026$。"
      }
    ],
    "idea": "先由 $\\angle B=45^\\circ$ 求出 $BD=1$、$CD=3$，再用相似依次求出第 $1$、$2$、$3$ 个正方形的边长，找出每次乘 $\\dfrac{3}{4}$ 的规律。",
    "steps": [
      {
        "title": "先求 $BD$ 和 $CD$ 的长",
        "work": [
          "$\\because AD$ 是 $BC$ 边上的高",
          "$\\therefore\\angle ADB=\\angle ADC=90^\\circ$（高的定义）",
          "$\\because\\angle B=45^\\circ$，$\\angle ADB=90^\\circ$",
          "$\\therefore\\angle BAD=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore BD=AD=1$（等角对等边）",
          "$\\therefore CD=BC-BD=4-1=3$（点 $D$ 在边 $BC$ 上，代入 $BC=4$，$BD=1$）"
        ],
        "why": "所有正方形都在高 $AD$ 的右侧，必须先把右侧直角三角形 $ADC$ 的底边 $CD$ 算出来。"
      },
      {
        "title": "求第一个正方形的边长 $P_1Q_1$",
        "work": [
          "设正方形 $P_1Q_1H_1D$ 的边长为 $a_1$（图中红色正方形），则 $P_1Q_1=Q_1H_1=DH_1=a_1$",
          "$\\because$ 四边形 $P_1Q_1H_1D$ 是正方形",
          "$\\therefore Q_1H_1\\parallel AD$（正方形的对边平行）",
          "$\\therefore\\triangle Q_1H_1C\\sim\\triangle ADC$（平行于三角形一边的直线截其他两边所得三角形与原三角形相似）",
          "$\\therefore\\dfrac{Q_1H_1}{AD}=\\dfrac{H_1C}{DC}$（相似三角形的对应边成比例）",
          "$\\dfrac{a_1}{1}=\\dfrac{3-a_1}{3}$（代入 $AD=1$，$DC=3$，$H_1C=DC-DH_1=3-a_1$）",
          "$3a_1=3-a_1$（两边都乘 $3$）",
          "$4a_1=3$（移项、合并）",
          "$a_1=\\dfrac{3}{4}$，即 $P_1Q_1=\\dfrac{3}{4}$"
        ],
        "why": "利用 $Q_1H_1\\parallel AD$ 构造相似，把边长 $a_1$ 放进一个一次方程里就能解出来。"
      },
      {
        "title": "求第 $2$、$3$ 个正方形的边长并总结规律",
        "work": [
          "由上一步可知，$\\triangle Q_1H_1C\\sim\\triangle ADC$，且相似比为 $\\dfrac{Q_1H_1}{AD}=\\dfrac{3}{4}$",
          "$\\therefore H_1C=\\dfrac{3}{4}DC=\\dfrac{3}{4}\\times3=\\dfrac{9}{4}$（相似三角形的对应边成比例）",
          "设正方形 $P_2Q_2H_2H_1$（图中蓝色正方形）的边长为 $a_2$",
          "$\\because$ 四边形 $P_2Q_2H_2H_1$ 是正方形，$\\therefore Q_2H_2\\parallel P_2H_1$（正方形的对边平行）；又点 $P_2$ 在 $Q_1H_1$ 上且 $Q_1H_1\\parallel AD$，$\\therefore Q_2H_2\\parallel AD$（平行于同一条直线的两条直线互相平行）",
          "$\\therefore\\triangle Q_2H_2C\\sim\\triangle ADC$（平行于三角形一边的直线截其他两边所得三角形与原三角形相似）",
          "$\\therefore\\dfrac{Q_2H_2}{AD}=\\dfrac{H_2C}{DC}$，即 $\\dfrac{a_2}{1}=\\dfrac{\\dfrac{9}{4}-a_2}{3}$（相似三角形的对应边成比例，其中 $H_2C=H_1C-a_2=\\dfrac{9}{4}-a_2$）",
          "$3a_2=\\dfrac{9}{4}-a_2$（两边都乘 $3$）",
          "$4a_2=\\dfrac{9}{4}$（移项、合并），$a_2=\\dfrac{9}{16}=\\left(\\dfrac{3}{4}\\right)^2$（两边都除以 $4$）",
          "按同样的方法，$H_2C=H_1C-a_2=\\dfrac{9}{4}-\\dfrac{9}{16}=\\dfrac{27}{16}$，设第 $3$ 个正方形（图中绿色正方形）的边长为 $a_3$，由 $\\triangle Q_3H_3C\\sim\\triangle ADC$ 得 $\\dfrac{a_3}{1}=\\dfrac{\\dfrac{27}{16}-a_3}{3}$",
          "解得 $4a_3=\\dfrac{27}{16}$，$a_3=\\dfrac{27}{64}=\\left(\\dfrac{3}{4}\\right)^3$",
          "每向右侧新画一个正方形，右侧新直角三角形与前一个直角三角形的相似比都是 $\\dfrac{3}{4}$，因此第 $n$ 个正方形的边长 $P_nQ_n=\\left(\\dfrac{3}{4}\\right)^n$",
          "当 $n=2026$ 时，$P_{2026}Q_{2026}=\\left(\\dfrac{3}{4}\\right)^{2026}$"
        ],
        "why": "每一个新正方形都是在前一个右侧相似三角形里按同样方式作出的，所以边长每次都缩小为原来的 $\\dfrac{3}{4}$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$P_{2026}Q_{2026}=\\left(\\dfrac{3}{4}\\right)^{2026}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 184.71\"><polygon points=\"135.74,133.22 198.94,133.22 198.94,70.03 135.74,70.03\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"198.94,133.22 246.33,133.22 246.33,85.82 198.94,85.82\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"246.33,133.22 281.88,133.22 281.88,97.67 246.33,97.67\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"135.74,48.96 51.49,133.22 388.51,133.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.74\" y1=\"48.96\" x2=\"135.74\" y2=\"133.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"135.74,70.03 198.94,70.03 198.94,133.22\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"198.94,85.82 246.33,85.82 246.33,133.22\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"246.33,97.67 281.88,97.67 281.88,133.22\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"135.74,125.22 143.74,125.22 143.74,133.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M64.22,120.49 A18,18 0 0,1 69.49,133.22\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"135.74\" cy=\"48.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"131.74\" y=\"40.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"51.49\" cy=\"133.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.49\" y=\"145.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"388.51\" cy=\"133.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"394.51\" y=\"143.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"135.74\" cy=\"133.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"130.74\" y=\"151.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"135.74\" cy=\"70.03\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"139.74\" y=\"85.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"198.94\" cy=\"70.03\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"200.94\" y=\"63.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"198.94\" cy=\"133.22\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"191.94\" y=\"151.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">H<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"198.94\" cy=\"85.82\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"202.94\" y=\"100.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"246.33\" cy=\"85.82\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"248.33\" y=\"78.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"246.33\" cy=\"133.22\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"239.33\" y=\"151.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">H<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"281.88\" cy=\"97.67\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"284.88\" y=\"90.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">Q<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"281.88\" cy=\"133.22\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"274.88\" y=\"151.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">H<tspan font-size=\"11\" dy=\"4\">3</tspan></text><text x=\"78.45\" y=\"124.48\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#d97706\">45°</text></svg>",
        "caption": "前三个内接正方形与右侧依次缩小的相似直角三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "第 $1$ 个正方形 $P_1Q_1H_1D$，边长 $\\dfrac{3}{4}$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "第 $2$ 个正方形 $P_2Q_2H_2H_1$，边长 $\\left(\\dfrac{3}{4}\\right)^2$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "第 $3$ 个正方形 $P_3Q_3H_3H_2$，边长 $\\left(\\dfrac{3}{4}\\right)^3$"
          }
        ]
      }
    ],
    "pitfalls": [
      "忘记先用 $\\angle B=45^\\circ$ 减掉 $BD=1$，直接拿 $BC=4$ 当成 $CD$，会错算出第一个正方形边长为 $\\dfrac{4}{5}$。",
      "把第 $2026$ 个正方形的指数多减 $1$ 写成 $\\left(\\dfrac{3}{4}\\right)^{2025}$。检验第 $1$ 个正方形是 $\\left(\\dfrac{3}{4}\\right)^1$，序号和指数正好相同。"
    ],
    "summary": "直角三角形内连续作正方形求规律：先用相似算出第 $1$ 个正方形边长和相似比，每多作 $1$ 个就再乘一次相似比，最后对照 $n=1$ 核对指数。"
  },
  "16": {
    "answer": "（1）$x_1=5$，$x_2=1$；（2）$x_1=3+\\sqrt{5}$，$x_2=3-\\sqrt{5}$",
    "knowledge": [
      {
        "name": "直接开平方法",
        "content": "把方程化成 $(x+m)^2=n$（$n\\ge0$）的形式后，两边同时开平方得 $x+m=\\pm\\sqrt{n}$，再移项求出两个根。方程左边已是完全平方式时最省事。"
      },
      {
        "name": "配方法解一元二次方程",
        "content": "把二次项系数化为 $1$ 后，把常数项移到右边，两边都加上一次项系数一半的平方，把左边写成完全平方式再开平方。二次项系数是 $1$ 且一次项系数是偶数时用配方法最快。"
      }
    ],
    "keys": [
      {
        "q": "$2(x - 3)^{2} = 8$",
        "m": "左边已经是一个平方乘以 $2$，先两边除以 $2$ 就能直接开平方，不用展开括号。",
        "at": [
          [
            1,
            "$(x-3)^2=4$（两边都除以 $2$）"
          ]
        ]
      },
      {
        "q": "$x^{2} - 6x + 4 = 0$",
        "m": "二次项系数是 $1$，一次项系数 $-6$ 是偶数，一半是 $-3$，配方只需两边加 $9$。",
        "at": [
          [
            2,
            "$x^2-6x+9=-4+9$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解下列方程",
        "m": "每小题求出两个根，并写成 $x_1=\\cdots$，$x_2=\\cdots$ 的规范格式。"
      }
    ],
    "idea": "第（1）题用直接开平方法，先除以 $2$ 再开平方；第（2）题用配方法，移项后两边加 $9$ 化成完全平方式再开平方。",
    "steps": [
      {
        "title": "（1）直接开平方法解方程",
        "work": [
          "$2(x-3)^2=8$",
          "$(x-3)^2=4$（两边都除以 $2$）",
          "$x-3=2$ 或 $x-3=-2$（$4$ 的平方根是 $2$ 和 $-2$）",
          "$x=3+2$ 或 $x=3-2$（移项）",
          "$\\therefore x_1=5$，$x_2=1$"
        ],
        "why": "方程本来就是 $(x-3)^2$ 的形式，展开再解反而绕远路。"
      },
      {
        "title": "（2）配方法解方程",
        "work": [
          "$x^2-6x+4=0$",
          "$x^2-6x=-4$（移项）",
          "$x^2-6x+9=-4+9$（一次项系数 $-6$ 的一半是 $-3$，$(-3)^2=9$，两边都加 $9$）",
          "$(x-3)^2=5$（左边写成完全平方式，右边合并）",
          "$x-3=\\sqrt{5}$ 或 $x-3=-\\sqrt{5}$（开平方）",
          "$\\therefore x_1=3+\\sqrt{5}$，$x_2=3-\\sqrt{5}$（移项）"
        ],
        "why": "$x^2-6x+4=0$ 不能直接用整数十字相乘，一次项系数 $-6$ 是偶数，配方一步就能得到 $(x-3)^2=5$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore x_1=3+\\sqrt{5}$，$x_2=3-\\sqrt{5}$"
    ],
    "check": "第（1）题把 $x=5$ 和 $x=1$ 代回左边：$2(5-3)^2=8$，$2(1-3)^2=8$，都成立。第（2）题用根与系数的关系检验：$x_1+x_2=(3+\\sqrt{5})+(3-\\sqrt{5})=6$，$x_1x_2=(3+\\sqrt{5})(3-\\sqrt{5})=9-5=4$，与方程 $x^2-6x+4=0$ 完全吻合。",
    "pitfalls": [
      "开平方时漏写负的平方根，例如由 $(x-3)^2=4$ 只写 $x-3=2$，会漏掉 $x_2=1$。",
      "第（2）题移项后左边加 $9$ 时，右边忘记同步加 $9$，会错算出 $(x-3)^2=-4$ 无解。"
    ],
    "summary": "解一元二次方程先看结构：已有完全平方就用直接开平方法；二次项系数为 $1$ 且一次项系数是偶数就优先配方。"
  },
  "17": {
    "answer": "证明见步骤（证 $\\triangle BEC\\cong\\triangle DFC$ 得 $CE=CF$，再由 $BC=CD$ 相减得 $BF=DE$）",
    "knowledge": [
      {
        "name": "菱形的四条边相等",
        "content": "菱形的四条边都相等。在菱形里证明三角形全等或线段相减相等时，最先写出邻边相等。"
      },
      {
        "name": "两角及其中一角的对边对应相等（AAS）",
        "content": "两个三角形有两对角分别相等，且其中一对等角的对边也相等，这两个三角形全等。直角三角形有公共锐角且斜边相等时用。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$",
        "m": "菱形的四条边相等，所以 $BC=CD$，既给全等提供相等的斜边，又能用来做线段相减。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ],
          [
            2,
            "$\\because BC=CD$，$CF=CE$"
          ]
        ]
      },
      {
        "q": "$BE \\perp CD$ 于点 $E$，$DF \\perp BC$ 于点 $F$",
        "m": "给出两个直角 $\\angle BEC=\\angle DFC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because BE\\perp CD$，$DF\\perp BC$"
          ]
        ]
      },
      {
        "q": "$\\angle C$ 同时在 $\\triangle BEC$ 和 $\\triangle DFC$ 中",
        "src": "题图",
        "m": "$\\angle C$ 是两个直角三角形的公共角。",
        "at": [
          [
            1,
            "$\\angle C=\\angle C$（公共角）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$BF = DE$",
        "m": "$BF=BC-CF$，$DE=CD-CE$，只要先证明 $CF=CE$ 就行。"
      }
    ],
    "idea": "先把目标 $BF=DE$ 转化为证明 $CF=CE$，再利用菱形 $BC=CD$、两个直角和公共角 $\\angle C$ 证明 $\\triangle BEC\\cong\\triangle DFC$。",
    "steps": [
      {
        "title": "证明 $\\triangle BEC\\cong\\triangle DFC$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore BC=CD$（菱形的四条边相等）",
          "$\\because BE\\perp CD$，$DF\\perp BC$",
          "$\\therefore\\angle BEC=\\angle DFC=90^\\circ$（垂直的定义）",
          "在 $\\triangle BEC$ 和 $\\triangle DFC$ 中，",
          "$\\angle BEC=\\angle DFC=90^\\circ$，",
          "$\\angle C=\\angle C$（公共角），",
          "$BC=DC$",
          "$\\therefore\\triangle BEC\\cong\\triangle DFC$（AAS）"
        ],
        "why": "$BF$ 和 $DE$ 不在容易直接证全等的三角形里，而边 $BC$、$CD$ 上余下的 $CF$ 和 $CE$ 分别在 $\\triangle DFC$ 和 $\\triangle BEC$ 中，这两个三角形条件齐全。"
      },
      {
        "title": "由对应边相等作差得 $BF=DE$",
        "work": [
          "$\\because\\triangle BEC\\cong\\triangle DFC$",
          "$\\therefore CE=CF$（全等三角形的对应边相等）",
          "$\\because BC=CD$，$CF=CE$",
          "$\\therefore BC-CF=CD-CE$（等式两边减去相等的量，差仍相等）",
          "即 $BF=DE$"
        ],
        "why": "在题图中，垂足 $F$ 落在线段 $BC$ 上、垂足 $E$ 落在线段 $CD$ 上，用整条边减去相等的一段，剩下的两段必然相等。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "即 $BF=DE$"
    ],
    "pitfalls": [
      "把 $\\triangle BEC\\cong\\triangle DFC$ 的判定理由误写成 ASA。在这两个三角形中，相等的边 $BC$ 和 $DC$ 是直角的对边，不是两角的夹边，应写 AAS（不能写 HL，因为目前还没有证出另一条直角边相等）。",
      "对应顶点顺序写反，写成 $\\triangle BEC\\cong\\triangle FDC$。直角顶点 $E$ 必须对应直角顶点 $F$。"
    ],
    "summary": "菱形中过两个顶点向邻边作高，直接用公共角、直角和邻边相等按 AAS 证全等，再用等量减等量得剩余线段相等。"
  },
  "18": {
    "answer": "（1）$(0,-2)$；（2）$A_2(-2,0)$，$B_2(-8,2)$，$C_2(-6,-4)$，作图见第一幅图解；（3）作图见第二幅图解",
    "knowledge": [
      {
        "name": "位似中心的找法",
        "content": "位似图形的每组对应顶点的连线都经过位似中心。在坐标系里，连出两组对应点所在直线，它们的交点就是位似中心。"
      },
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心、相似比为 $k$ 时，若新图形与原图形在原点异侧，对应点的横、纵坐标都乘 $-k$；若在同侧，则都乘 $k$。"
      },
      {
        "name": "矩形对角线互相平分与三角形中位线",
        "content": "把网格中的斜线段作为格点矩形的一条对角线，连出该矩形的另一条对角线，两条对角线的交点就是这条斜线段的中点。连接三角形两边中点的线段叫中位线，它平行于第三边。"
      }
    ],
    "keys": [
      {
        "q": "点 $A$，$B$，$C$ 的坐标分别为 $(1, 0)$，$(4, -1)$，$(3, 2)$",
        "m": "画位似图形和找格点矩形都要用到这三个点的坐标。",
        "at": [
          [
            2,
            "由 $A(1,0)$ 得 $A_2(1\\times(-2),\\ 0\\times(-2))$，即 $A_2(-2,0)$"
          ],
          [
            3,
            "以 $AB$ 为对角线找格点矩形 $AHBG$"
          ]
        ]
      },
      {
        "q": "以点 $P$ 为位似中心",
        "m": "连接对应点 $A_1A$、$B_1B$、$C_1C$ 并延长，三条直线的交点就是点 $P$。",
        "at": [
          [
            1,
            "分别连接对应顶点 $A_1A$、$B_1B$、$C_1C$ 并延长（第一幅图中蓝色虚线）"
          ]
        ]
      },
      {
        "q": "$A_1(2,2)$，$B_1(8,0)$，$C_1(6,6)$",
        "src": "题图",
        "m": "在网格里读出三个对应点的坐标，就能准确延长连线找到交点 $P$。",
        "at": [
          [
            1,
            "由题图网格读出 $A_1(2,2)$，$B_1(8,0)$，$C_1(6,6)$"
          ]
        ]
      },
      {
        "q": "在 $y$ 轴左侧",
        "m": "$\\triangle ABC$ 整体在 $y$ 轴右侧，新图形在 $y$ 轴左侧说明两个三角形在原点 $O$ 的异侧，坐标要乘负数。",
        "at": [
          [
            2,
            "$\\because\\triangle ABC$ 在 $y$ 轴右侧，$\\triangle A_2B_2C_2$ 在 $y$ 轴左侧"
          ]
        ]
      },
      {
        "q": "相似比为 $2 : 1$",
        "m": "新图形放大为原来的 $2$ 倍，结合异侧可知横、纵坐标都乘 $-2$。",
        "at": [
          [
            2,
            "$\\therefore$ 把 $\\triangle ABC$ 各顶点的横、纵坐标都乘 $-2$"
          ]
        ]
      },
      {
        "q": "仅用无刻度的直尺",
        "m": "不能量长度也不能画圆弧，必须利用网格格点和矩形对角线互相平分来找中点。",
        "at": [
          [
            3,
            "利用格点矩形的对角线互相平分来找 $AB$ 和 $BC$ 的中点"
          ]
        ]
      },
      {
        "goal": true,
        "q": "与 $AC$ 边平行的中位线 $DE$",
        "m": "分别找到边 $AB$ 的中点 $D$ 和边 $BC$ 的中点 $E$，再连接 $DE$。"
      }
    ],
    "idea": "第（1）问连接对应顶点找交点；第（2）问把三个顶点坐标同乘 $-2$ 描点连线；第（3）问在网格里分别把 $AB$、$BC$ 当成格点矩形的对角线，画另一条对角线交出中点 $D$、$E$ 后连线。",
    "steps": [
      {
        "title": "（1）连对应点找位似中心 $P$",
        "work": [
          "由题图网格读出 $A_1(2,2)$，$B_1(8,0)$，$C_1(6,6)$",
          "分别连接对应顶点 $A_1A$、$B_1B$、$C_1C$ 并延长（第一幅图中蓝色虚线）",
          "从 $A_1(2,2)$ 到 $A(1,0)$ 向左 $1$ 格、向下 $2$ 格，再向左 $1$ 格、向下 $2$ 格到达点 $(0,-2)$",
          "从 $B_1(8,0)$ 到 $B(4,-1)$ 向左 $4$ 格、向下 $1$ 格，再向左 $4$ 格、向下 $1$ 格也到达点 $(0,-2)$",
          "从 $C_1(6,6)$ 到 $C(3,2)$ 向左 $3$ 格、向下 $4$ 格，再向左 $3$ 格、向下 $4$ 格同样到达点 $(0,-2)$",
          "$\\therefore$ 位似中心 $P$ 的坐标为 $(0,-2)$（位似图形对应顶点的连线都经过位似中心）"
        ],
        "why": "位似图形所有对应点的连线必交于位似中心，顺着格点步长延长就能精确落到交点上。"
      },
      {
        "title": "（2）算坐标并画 $\\triangle A_2B_2C_2$",
        "work": [
          "$\\because\\triangle ABC$ 在 $y$ 轴右侧，$\\triangle A_2B_2C_2$ 在 $y$ 轴左侧，位似中心为原点 $O$，且相似比为 $2:1$",
          "$\\therefore$ 两个三角形在原点 $O$ 的异侧（位于 $y$ 轴的两侧）",
          "$\\therefore$ 把 $\\triangle ABC$ 各顶点的横、纵坐标都乘 $-2$（以原点为位似中心、相似比为 $k$ 且在原点异侧时，对应点坐标乘 $-k$）",
          "由 $A(1,0)$ 得 $A_2(1\\times(-2),\\ 0\\times(-2))$，即 $A_2(-2,0)$",
          "由 $B(4,-1)$ 得 $B_2(4\\times(-2),\\ (-1)\\times(-2))$，即 $B_2(-8,2)$",
          "由 $C(3,2)$ 得 $C_2(3\\times(-2),\\ 2\\times(-2))$，即 $C_2(-6,-4)$",
          "在坐标系中描出 $A_2$、$B_2$、$C_2$ 并顺次连接，即得 $\\triangle A_2B_2C_2$（第一幅图中红色三角形，图中绿色虚线展示了对应点 $C$ 与 $C_2$ 的连线经过位似中心原点 $O$）"
        ],
        "why": "先算准三个对应点的整数坐标再描点，画图既快又不会偏格。"
      },
      {
        "title": "（3）无刻度直尺作中位线 $DE$",
        "work": [
          "要使中位线 $DE\\parallel AC$，点 $D$、$E$ 必须是边 $AB$、$BC$ 的中点",
          "利用格点矩形的对角线互相平分来找 $AB$ 和 $BC$ 的中点",
          "① 以 $AB$ 为对角线找格点矩形 $AHBG$，另两个格点顶点是 $G(1,-1)$ 和 $H(4,0)$；用直尺连接 $GH$（第二幅图中蓝色虚线），与 $AB$ 交于点 $D$，则点 $D$ 是 $AB$ 的中点（矩形的对角线互相平分）",
          "② 以 $BC$ 为对角线找格点矩形 $MBNC$，另两个格点顶点是 $M(3,-1)$ 和 $N(4,2)$；用直尺连接 $MN$（第二幅图中绿色虚线），与 $BC$ 交于点 $E$，则点 $E$ 是 $BC$ 的中点（矩形的对角线互相平分）",
          "③ 用直尺连接 $DE$（第二幅图中红色实线），线段 $DE$ 即为所求的中位线（三角形的中位线平行于第三边）"
        ],
        "why": "无刻度直尺只能连接已知格点，构造以斜边为对角线的格点矩形，连另一条对角线就能精确截出中点。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "线段 $DE$ 即为所求的中位线"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 297.7\"><polygon points=\"174.59,168.16 45.89,125.25 88.79,253.96\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24.44\" y1=\"275.41\" x2=\"24.44\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"45.89\" y1=\"275.41\" x2=\"45.89\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.34\" y1=\"275.41\" x2=\"67.34\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.79\" y1=\"275.41\" x2=\"88.79\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"110.24\" y1=\"275.41\" x2=\"110.24\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"131.69\" y1=\"275.41\" x2=\"131.69\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.14\" y1=\"275.41\" x2=\"153.14\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"174.59\" y1=\"275.41\" x2=\"174.59\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.04\" y1=\"275.41\" x2=\"196.04\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"217.49\" y1=\"275.41\" x2=\"217.49\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.94\" y1=\"275.41\" x2=\"238.94\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.39\" y1=\"275.41\" x2=\"260.39\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"281.84\" y1=\"275.41\" x2=\"281.84\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303.3\" y1=\"275.41\" x2=\"303.3\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"324.75\" y1=\"275.41\" x2=\"324.75\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"346.2\" y1=\"275.41\" x2=\"346.2\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"367.65\" y1=\"275.41\" x2=\"367.65\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"389.1\" y1=\"275.41\" x2=\"389.1\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"275.41\" x2=\"389.1\" y2=\"275.41\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"253.96\" x2=\"389.1\" y2=\"253.96\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"232.51\" x2=\"389.1\" y2=\"232.51\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"211.06\" x2=\"389.1\" y2=\"211.06\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"189.61\" x2=\"389.1\" y2=\"189.61\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"168.16\" x2=\"389.1\" y2=\"168.16\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"146.7\" x2=\"389.1\" y2=\"146.7\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"125.25\" x2=\"389.1\" y2=\"125.25\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"103.8\" x2=\"389.1\" y2=\"103.8\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"82.35\" x2=\"389.1\" y2=\"82.35\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"60.9\" x2=\"389.1\" y2=\"60.9\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.44\" y1=\"39.45\" x2=\"389.1\" y2=\"39.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"18\" y1=\"168.16\" x2=\"432\" y2=\"168.16\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"217.49\" y1=\"279.7\" x2=\"217.49\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M432,168.16 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M217.49,18 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"217.49\" y1=\"211.06\" x2=\"260.39\" y2=\"125.25\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"217.49\" y1=\"211.06\" x2=\"389.1\" y2=\"168.16\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"217.49\" y1=\"211.06\" x2=\"346.2\" y2=\"39.45\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"281.84\" y1=\"125.25\" x2=\"88.79\" y2=\"253.96\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"238.94,168.16 303.3,189.61 281.84,125.25\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"260.39,125.25 389.1,168.16 346.2,39.45\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"174.59,168.16 45.89,125.25 88.79,253.96\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"428\" y=\"186.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"225.49\" y=\"24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"200\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"238.94\" cy=\"168.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254\" y=\"164\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><circle cx=\"303.3\" cy=\"189.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"308.3\" y=\"202.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><circle cx=\"281.84\" cy=\"125.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.84\" y=\"128.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><circle cx=\"260.39\" cy=\"125.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"240.39\" y=\"121.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"389.1\" cy=\"168.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"394.1\" y=\"161.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"346.2\" cy=\"39.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"351.2\" y=\"35.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"217.49\" cy=\"211.06\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"201.49\" y=\"221.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">P</text><circle cx=\"174.59\" cy=\"168.16\" r=\"3\" fill=\"#e11d48\"/><text x=\"158.59\" y=\"160.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"45.89\" cy=\"125.25\" r=\"3\" fill=\"#e11d48\"/><text x=\"29.89\" y=\"119.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"88.79\" cy=\"253.96\" r=\"3\" fill=\"#e11d48\"/><text x=\"68.79\" y=\"265.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（1）（2）问：位似中心 $P(0,-2)$ 与放大后的 $\\triangle A_2B_2C_2$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对应点连线 $A_1A$、$B_1B$、$C_1C$，交于位似中心 $P(0,-2)$"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "第（2）问所求位似图形 $\\triangle A_2B_2C_2$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "对应点 $C$ 与 $C_2$ 的连线，经过位似中心原点 $O$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 337.24\"><polygon points=\"101.42,205.27 284.69,205.27 284.69,266.36 101.42,266.36\" fill=\"#2563eb\" fill-opacity=\"0.08\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><polygon points=\"223.6,266.36 284.69,266.36 284.69,83.09 223.6,83.09\" fill=\"#16a34a\" fill-opacity=\"0.08\" stroke=\"#16a34a\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><line x1=\"40.33\" y1=\"296.91\" x2=\"40.33\" y2=\"34.22\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"101.42\" y1=\"296.91\" x2=\"101.42\" y2=\"34.22\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"162.51\" y1=\"296.91\" x2=\"162.51\" y2=\"34.22\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"223.6\" y1=\"296.91\" x2=\"223.6\" y2=\"34.22\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.69\" y1=\"296.91\" x2=\"284.69\" y2=\"34.22\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"345.78\" y1=\"296.91\" x2=\"345.78\" y2=\"34.22\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.33\" y1=\"266.36\" x2=\"345.78\" y2=\"266.36\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.33\" y1=\"205.27\" x2=\"345.78\" y2=\"205.27\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.33\" y1=\"144.18\" x2=\"345.78\" y2=\"144.18\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.33\" y1=\"83.09\" x2=\"345.78\" y2=\"83.09\" stroke=\"#d1d5db\" stroke-width=\"0.85\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"205.27\" x2=\"358\" y2=\"205.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"40.33\" y1=\"315.24\" x2=\"40.33\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,205.27 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M40.33,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"101.42\" y1=\"266.36\" x2=\"284.69\" y2=\"205.27\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"223.6\" y1=\"266.36\" x2=\"284.69\" y2=\"83.09\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"101.42,205.27 284.69,266.36 223.6,83.09\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"193.05\" y1=\"235.82\" x2=\"254.15\" y2=\"174.73\" stroke=\"#e11d48\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"223.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"48.33\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"26.33\" y=\"221.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"101.42\" cy=\"205.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"87.42\" y=\"198.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"284.69\" cy=\"266.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"290.69\" y=\"280.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"223.6\" cy=\"83.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"209.6\" y=\"77.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"101.42\" cy=\"266.36\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"86.42\" y=\"280.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">G</text><circle cx=\"284.69\" cy=\"205.27\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"290.69\" y=\"198.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">H</text><circle cx=\"223.6\" cy=\"266.36\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"209.6\" y=\"282.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">M</text><circle cx=\"284.69\" cy=\"83.09\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"291.69\" y=\"79.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">N</text><circle cx=\"193.05\" cy=\"235.82\" r=\"3.3\" fill=\"#e11d48\"/><text x=\"188.05\" y=\"253.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"254.15\" cy=\"174.73\" r=\"3.3\" fill=\"#e11d48\"/><text x=\"267\" y=\"181\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
        "caption": "第（3）问放大图：利用格点矩形对角线找出中点 $D$、$E$ 并连接 $DE$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "格点矩形 $AHBG$ 的对角线 $GH$，交 $AB$ 于中点 $D$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "格点矩形 $MBNC$ 的对角线 $MN$，交 $BC$ 于中点 $E$"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "所求与 $AC$ 平行的中位线 $DE$"
          }
        ]
      }
    ],
    "check": "验证第（3）问：$D(2.5,-0.5)$，$E(3.5,0.5)$，从 $D$ 到 $E$ 向右 $1$ 格、向上 $1$ 格；从 $A(1,0)$ 到 $C(3,2)$ 向右 $2$ 格、向上 $2$ 格，方向相同且长度正好是一半，所以 $DE\\parallel AC$ 且 $DE=\\dfrac{1}{2}AC$。",
    "pitfalls": [
      "第（2）问漏看“在 $y$ 轴左侧”，把坐标乘了正 $2$ 画到 $y$ 轴右侧。",
      "第（3）问没有保留辅助格点对角线的作图痕迹，或者连错边画成了平行于 $AB$ 或 $BC$ 的中位线。"
    ],
    "summary": "网格作图题：找位似中心连对应点求交点，异侧位似坐标乘 $-k$，无刻度直尺找斜线段中点就构造格点矩形连另一条对角线。"
  },
  "19": {
    "answer": "（1）证明见步骤；（2）$DF=\\dfrac{4\\sqrt{5}}{3}$",
    "knowledge": [
      {
        "name": "平行四边形的性质",
        "content": "平行四边形的对边相等、对角相等。在平行四边形里证相似或算边长时，常把已知边或已知角转化到对边、对角上。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似；相似三角形的对应边成比例。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "得到对角相等 $\\angle A=\\angle C$，以及对边相等 $CD=AB$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            2,
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$AB=4$"
          ]
        ]
      },
      {
        "q": "$\\angle EDB = \\angle A$",
        "m": "点 $E$、$F$、$D$ 在同一条直线上，$\\angle EDB$ 就是 $\\angle BDF$，和 $\\angle A=\\angle C$ 接上就得到 $\\angle BDF=\\angle C$。",
        "at": [
          [
            1,
            "$\\because\\angle EDB=\\angle A$"
          ]
        ]
      },
      {
        "q": "$\\angle DBF$ 与 $\\angle CBD$ 是公共角",
        "src": "题图",
        "m": "点 $F$ 在边 $BC$ 上，两个三角形共用角 $B$，凑齐两对相等的角。",
        "at": [
          [
            1,
            "$\\angle DBF=\\angle CBD$（公共角）"
          ]
        ]
      },
      {
        "q": "$BD = 3\\sqrt{5}$，$BC = 9$，$AB = 4$",
        "m": "先由 $CD=AB=4$ 得到 $\\triangle BCD$ 的边 $CD$，再代入相似比例式求 $DF$。",
        "at": [
          [
            2,
            "$\\dfrac{DF}{4}=\\dfrac{3\\sqrt{5}}{9}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $DF$ 的长",
        "m": "按第（1）问证出的相似三角形对应顺序写出含 $DF$ 的比例式。"
      }
    ],
    "idea": "第（1）问用平行四边形对角相等搭桥得出 $\\angle BDF=\\angle C$，加上公共角证相似；第（2）问先把 $AB$ 换成 $CD$，再套第（1）问的相似比例式。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle BDF\\sim\\triangle BCD$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore\\angle A=\\angle C$（平行四边形的对角相等）",
          "$\\because\\angle EDB=\\angle A$，且点 $F$ 在线段 $DE$ 上（$\\angle EDB$ 与 $\\angle BDF$ 是同一个角）",
          "$\\therefore\\angle BDF=\\angle C$（等量代换）",
          "在 $\\triangle BDF$ 和 $\\triangle BCD$ 中，",
          "$\\angle BDF=\\angle C$，",
          "$\\angle DBF=\\angle CBD$（公共角）",
          "$\\therefore\\triangle BDF\\sim\\triangle BCD$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\angle A$ 不在要证的两个三角形里，用平行四边形对角相等把 $\\angle A$ 换成 $\\angle C$，立刻连上了。"
      },
      {
        "title": "（2）由相似三角形对应边成比例求 $DF$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形，$AB=4$",
          "$\\therefore CD=AB=4$（平行四边形的对边相等）",
          "$\\because\\triangle BDF\\sim\\triangle BCD$（第（1）问已证）",
          "$\\therefore\\dfrac{DF}{CD}=\\dfrac{BD}{BC}$（相似三角形的对应边成比例）",
          "$\\dfrac{DF}{4}=\\dfrac{3\\sqrt{5}}{9}$（代入 $CD=4$，$BD=3\\sqrt{5}$，$BC=9$）",
          "$\\dfrac{DF}{4}=\\dfrac{\\sqrt{5}}{3}$（右边约分）",
          "$DF=\\dfrac{4\\sqrt{5}}{3}$（两边都乘 $4$）"
        ],
        "why": "按 $\\triangle BDF\\sim\\triangle BCD$ 的字母顺序，$DF$（第 $2$、$3$ 个字母）对应 $CD$，$BD$（第 $1$、$2$ 个字母）对应 $BC$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$DF=\\dfrac{4\\sqrt{5}}{3}$"
    ],
    "pitfalls": [
      "写比例式时找错对应边，误把 $DF$ 和 $BD$ 当成对应边写成 $\\dfrac{DF}{3\\sqrt{5}}=\\dfrac{4}{9}$，没有照着 $\\triangle BDF\\sim\\triangle BCD$ 的字母顺序配对。"
    ],
    "summary": "平行四边形里证相似：善用对角相等转角、对边相等转边，写比例式严格按相似符号两边的字母位置一一对应。"
  },
  "20": {
    "answer": "古树 $AB$ 的高度为 $15$ 米",
    "knowledge": [
      {
        "name": "等腰直角三角形的性质",
        "content": "在直角三角形中，如果一个锐角是 $45^\\circ$，那么另一条直角边与这条直角边相等。测倾器测得仰角为 $45^\\circ$ 时，物体高度等于水平距离。"
      },
      {
        "name": "利用平面镜反射构造相似三角形测高",
        "content": "光线射到水平平面镜上反射时，反射角等于入射角，所以两条光线与水平地面的夹角相等；再结合物体与人都垂直于地面，得到两个相似直角三角形，用对应边成比例列方程。"
      }
    ],
    "keys": [
      {
        "q": "栅栏 $CD = 29$ 米",
        "m": "虽然不知道点 $B$ 到 $C$、$D$ 各自多远，但把 $EC$、$CD$、$DH$ 加起来就得到整段 $EH$ 的长。",
        "at": [
          [
            1,
            "$EH=EC+CD+DH=1+29+5=35$（米）"
          ]
        ]
      },
      {
        "q": "看到树顶 $A$ 与镜面上的标记重合",
        "m": "由光的反射定律可知，入射光线和反射光线与地面的夹角相等，即 $\\angle GEF=\\angle AEB$。",
        "at": [
          [
            2,
            "$\\because\\angle GEF=\\angle AEB$"
          ]
        ]
      },
      {
        "q": "$FG = 1.5$ 米，$EF = 2$ 米，$EC = 1$ 米",
        "m": "$FG$ 和 $EF$ 是小直角三角形 $GFE$ 的两条直角边，$EC$ 用来拼出总长 $EH$。",
        "at": [
          [
            1,
            "$EH=EC+CD+DH=1+29+5=35$（米）"
          ],
          [
            2,
            "$\\dfrac{1.5}{x}=\\dfrac{2}{35-x}$"
          ]
        ]
      },
      {
        "q": "仰角为 $45^{\\circ}$，$DH = 5$ 米",
        "m": "$\\angle AHB=45^\\circ$ 说明 $BH=AB=x$，从而可以把 $EB$ 也用 $x$ 表示成 $35-x$。",
        "at": [
          [
            1,
            "$\\because\\angle AHB=45^\\circ$，$\\angle ABH=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出古树 $AB$ 的高度",
        "m": "设 $AB=x$ 米，把 $EB$ 用 $x$ 表示后代入相似比例式解方程。"
      }
    ],
    "idea": "设古树高 $AB=x$ 米，先在右边用 $45^\\circ$ 仰角得到 $BH=x$，从而算出 $EB=35-x$，再在左边证 $\\triangle GFE\\sim\\triangle ABE$ 列方程求 $x$。",
    "steps": [
      {
        "title": "设树高为 $x$ 米，用 $x$ 表示 $EB$",
        "work": [
          "设古树 $AB$ 的高度为 $x$ 米（$x>0$）",
          "$\\because$ 古树 $AB$ 垂直于地面 $FH$",
          "$\\therefore\\angle ABH=\\angle ABE=90^\\circ$（垂直的定义）",
          "$\\because\\angle AHB=45^\\circ$，$\\angle ABH=90^\\circ$",
          "$\\therefore\\angle BAH=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余，图中绿色区域）",
          "$\\therefore BH=AB=x$ 米（等角对等边）",
          "由题图知，点 $E$、$C$、$B$、$D$、$H$ 依次在同一条直线上",
          "$EH=EC+CD+DH=1+29+5=35$（米）",
          "$\\therefore EB=EH-BH=(35-x)$ 米"
        ],
        "why": "栅栏挡住了树底 $B$，无法直接量出 $EB$，借助右边 $45^\\circ$ 仰角得出 $BH=x$，就能用总长 $EH$ 减去 $BH$ 得到 $EB$。"
      },
      {
        "title": "证 $\\triangle GFE\\sim\\triangle ABE$，列方程求 $x$",
        "work": [
          "$\\because$ 小刚站立垂直于地面，$\\therefore\\angle GFE=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle GFE=\\angle ABE=90^\\circ$（等量代换）",
          "$\\because\\angle GEF=\\angle AEB$（反射角等于入射角，等角的余角相等，图中红色角弧）",
          "$\\therefore\\triangle GFE\\sim\\triangle ABE$（两角分别相等的两个三角形相似，图中蓝色和红色区域）",
          "$\\therefore\\dfrac{FG}{AB}=\\dfrac{EF}{EB}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.5}{x}=\\dfrac{2}{35-x}$（代入 $FG=1.5$，$AB=x$，$EF=2$，$EB=35-x$）",
          "$1.5(35-x)=2x$（交叉相乘）",
          "$52.5-1.5x=2x$（去括号）",
          "$3.5x=52.5$（移项、合并）",
          "$x=15$（两边都除以 $3.5$）",
          "经检验，$x=15$ 是原方程的解，且此时 $CB=EB-EC=19>0$，$BD=BH-DH=10>0$，符合题意",
          "答：古树 $AB$ 的高度为 $15$ 米"
        ],
        "why": "现在 $\\triangle GFE$ 和 $\\triangle ABE$ 的两组对应直角边都能用数字或 $x$ 表示，列比例式正好得到一元一次方程。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "答：古树 $AB$ 的高度为 $15$ 米"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 238.56\"><polygon points=\"41.1,173.48 41.1,187.87 60.29,187.87\" fill=\"#2563eb\" fill-opacity=\"0.28\" stroke=\"none\"/><polygon points=\"252.13,43.98 252.13,187.87 60.29,187.87\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"252.13,43.98 252.13,187.87 396.02,187.87\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"26.71\" y1=\"187.87\" x2=\"413.29\" y2=\"187.87\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.1\" y1=\"187.87\" x2=\"41.1\" y2=\"173.48\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.1\" y1=\"173.48\" x2=\"60.29\" y2=\"187.87\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.29\" y1=\"187.87\" x2=\"252.13\" y2=\"43.98\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.13\" y1=\"43.98\" x2=\"252.13\" y2=\"187.87\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.13\" y1=\"43.98\" x2=\"396.02\" y2=\"187.87\" stroke=\"#16a34a\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"252.13,178.87 243.13,178.87 243.13,187.87\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M77.89,174.67 A22,22 0 0,1 82.29,187.87\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M48.29,187.87 A12,12 0 0,1 50.69,180.67\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M374.02,187.87 A22,22 0 0,1 380.46,172.31\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"252.13\" cy=\"43.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"247.13\" y=\"35.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"41.1\" cy=\"173.48\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"27.1\" y=\"168.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><circle cx=\"41.1\" cy=\"187.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"27.1\" y=\"203.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"60.29\" cy=\"187.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.29\" y=\"204.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"69.88\" cy=\"187.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"75.88\" y=\"204.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"252.13\" cy=\"187.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"247.13\" y=\"204.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"348.06\" cy=\"187.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.06\" y=\"204.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"396.02\" cy=\"187.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"399.02\" y=\"204.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"341.34\" y=\"170.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">45°</text><text x=\"258.13\" y=\"119.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">x</text></svg>",
        "caption": "左侧平面镜构造 $\\triangle GFE\\sim\\triangle ABE$，右侧仰角 $45^\\circ$ 构造等腰直角三角形 $ABH$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle GFE$（$FG=1.5$，$EF=2$）"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle ABE$，与 $\\triangle GFE$ 相似；红色角弧表示反射形成的等角"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "等腰直角三角形 $ABH$，得 $BH=AB=x$"
          }
        ]
      }
    ],
    "check": "把 $x=15$ 代回验证：$BH=15$，$EB=35-15=20$，$\\dfrac{FG}{AB}=\\dfrac{1.5}{15}=\\dfrac{1}{10}$，$\\dfrac{EF}{EB}=\\dfrac{2}{20}=\\dfrac{1}{10}$，两边相等；且点 $B$ 到 $C$ 的距离 $20-1=19$ 米，到 $D$ 的距离 $15-5=10$ 米，$19+10=29$ 米，正好等于栅栏长 $CD$。",
    "pitfalls": [
      "算 $EH$ 时漏加 $EC=1$ 米或 $DH=5$ 米，误把 $29$ 当成 $EH$，会算错 $EB$。",
      "比例式左右两边对应边顺序写反，列成 $\\dfrac{1.5}{x}=\\dfrac{35-x}{2}$，交叉相乘会变成解不出整洁结果的二次方程 $x^2-35x+3=0$。"
    ],
    "summary": "底部无法到达的两次测高问题：设高为 $x$，把两边的水平段用 $x$ 和已知总长串联起来，再用相似或等腰直角三角形列方程。"
  },
  "21": {
    "answer": "（1）$200$，$20$，$135$；（2）$380$ 人；（3）$\\dfrac{2}{3}$",
    "knowledge": [
      {
        "name": "扇形统计图与频数表的联动",
        "content": "总人数 $=$ 某组的频数 $\\div$ 该组所占百分比；某组扇形的圆心角度数 $=360^\\circ\\times$ 该组频数占总人数的比例。统计表和扇形图都不完整时，找同时给出频数和百分比的那一组作突破口。"
      },
      {
        "name": "用样本估计总体",
        "content": "总体中某类人数 $\\approx$ 总体总人数 $\\times$ 样本中该类人数所占的比例。由抽样数据推算全校人数时用。"
      },
      {
        "name": "用列表法求不放回两步试验的概率",
        "content": "从 $n$ 个对象中不放回地选两个，列表时把主对角线（同一个对象重复被选）划掉，剩下的等可能结果共有 $n(n-1)$ 种，概率等于符合条件的结果数除以总结果数。"
      }
    ],
    "keys": [
      {
        "q": "| $D$ | $x < 80$ | $36$ |",
        "m": "统计表给出了 $D$ 等级的频数是 $36$，和扇形图里 $D$ 等级的百分比配对就能算出总人数。",
        "at": [
          [
            1,
            "随机抽取的学生人数为 $36\\div18\\%=200$（人）"
          ]
        ]
      },
      {
        "q": "$D$ 等级占总人数的 $18\\%$",
        "src": "题图",
        "m": "扇形统计图只标出了 $D$ 等级是 $18\\%$，配对统计表里 $D$ 等级的频数 $36$ 就是整道题的突破口。",
        "at": [
          [
            1,
            "随机抽取的学生人数为 $36\\div18\\%=200$（人）"
          ]
        ]
      },
      {
        "q": "该校共有 $800$ 人参加比赛",
        "m": "用样本中 $B$ 等级及以上的比例乘总人数 $800$，估计全校人数。",
        "at": [
          [
            2,
            "$800\\times\\dfrac{95}{200}=380$（人）"
          ]
        ]
      },
      {
        "q": "两名男生和两名女生，现从中随机挑选两名同学",
        "m": "一共 $4$ 名同学，一次挑 $2$ 人不能重复选同一个人，是不放回抽取，共有 $12$ 种等可能结果。",
        "at": [
          [
            3,
            "不放回挑选两人，列出所有结果见图解表格（主对角线为同一人，划去）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "恰好选中“一男一女”的概率",
        "m": "在列表里数出所有一男一女的结果，除以总结果数 $12$。"
      }
    ],
    "idea": "第（1）问用 $D$ 等级的频数 $36$ 和占比 $18\\%$ 求出总人数，再依次求 $n$ 和 $B$ 的圆心角；第（2）问用样本中 $A$、$B$ 两级之和的占比乘 $800$；第（3）问列表去掉对角线，数出一男一女的结果数求概率。",
    "steps": [
      {
        "title": "（1）求抽样人数、$n$ 和 $B$ 等级扇形圆心角",
        "work": [
          "由统计表知 $D$ 等级频数为 $36$，由扇形统计图知 $D$ 等级占 $18\\%$",
          "$\\therefore$ 随机抽取的学生人数为 $36\\div18\\%=200$（人），依据“总人数 $=$ 某组频数 $\\div$ 该组所占百分比”",
          "$n=200-75-69-36=20$（总人数减去其余三组的频数）",
          "$B$ 等级对应扇形的圆心角为 $360^\\circ\\times\\dfrac{75}{200}=135^\\circ$",
          "$\\therefore$ 三个空依次填 $200$，$20$，$135$"
        ],
        "why": "只有 $D$ 等级同时知道人数和百分比，所以先从 $D$ 等级算出总人数。"
      },
      {
        "title": "（2）估计全校成绩达到 $B$ 等级及以上的人数",
        "work": [
          "样本中 $B$ 等级及以上包括 $A$ 等级和 $B$ 等级，人数为 $20+75=95$（人）",
          "$800\\times\\dfrac{95}{200}=380$（人）",
          "答：估计该校成绩达到 $B$ 等级及以上的有 $380$ 人"
        ],
        "why": "“$B$ 等级及以上”指的是成绩不低于 $B$ 等级，不要把最高级 $A$ 等级漏掉。"
      },
      {
        "title": "（3）列表求恰好选中“一男一女”的概率",
        "work": [
          "把两名男生记作 $\\text{男}_1$、$\\text{男}_2$，两名女生记作 $\\text{女}_1$、$\\text{女}_2$",
          "不放回挑选两人，列出所有结果见图解表格（主对角线为同一人，划去）",
          "由表格可知，共有 $12$ 种等可能的结果",
          "其中恰好是“一男一女”的结果有 $8$ 种（图中红色底纹格子）",
          "$\\therefore P(\\text{恰好选中“一男一女”})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
        ],
        "why": "挑两名同学不能重复挑同一个人，列表后划掉主对角线，每一种顺序都等可能，不容易漏数。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore P(\\text{恰好选中“一男一女”})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"108\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e5e7eb\" fill-opacity=\"0.65\"/><rect x=\"260\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e5e7eb\" fill-opacity=\"0.65\"/><rect x=\"260\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"108\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"260\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e5e7eb\" fill-opacity=\"0.65\"/><rect x=\"108\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e5e7eb\" fill-opacity=\"0.65\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"29\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">第2人</text><text x=\"17\" y=\"50\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\">第1人</text><text x=\"146\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"60\" y=\"80\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"222\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"60\" y=\"118\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"298\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"60\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"374\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"60\" y=\"194\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"146\" y=\"80\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#6b7280\">—</text><text x=\"222\" y=\"80\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#1f2937\">(男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"298\" y=\"80\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"374\" y=\"80\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"146\" y=\"118\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#1f2937\">(男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"222\" y=\"118\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#6b7280\">—</text><text x=\"298\" y=\"118\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"374\" y=\"118\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"146\" y=\"156\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"222\" y=\"156\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"298\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#6b7280\">—</text><text x=\"374\" y=\"156\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#1f2937\">(女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"146\" y=\"194\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 男<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"222\" y=\"194\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 男<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"298\" y=\"194\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#1f2937\">(女<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 女<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"374\" y=\"194\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#6b7280\">—</text></svg>",
        "caption": "第（3）问不放回挑选两名同学的列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好选中“一男一女”的 $8$ 种结果（总有效结果共 $12$ 种）"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问把“$B$ 等级及以上”误算成只算 $B$ 等级（漏加 $A$ 等级的 $20$ 人），会错算出 $300$ 人。",
      "第（3）问列表时忘记划掉主对角线上的 $4$ 种重复情况，把分母错写成 $16$，会错算出 $\\dfrac{8}{16}=\\dfrac{1}{2}$。"
    ],
    "summary": "统计与概率综合题：先找“频数 + 百分比”双已知的一组求总数；抽两人不放回，列表记得划掉主对角线。"
  },
  "22": {
    "answer": "（1）$y=-\\dfrac{1}{4}(x-2)^2+2.25$（或 $y=-0.25(x-2)^2+2.25$，也可写成 $y=-\\dfrac{1}{4}x^2+x+1.25$）；（2）$3$ 米",
    "knowledge": [
      {
        "name": "用顶点式求二次函数解析式",
        "content": "已知抛物线的顶点坐标 $(h,k)$ 时，直接设顶点式 $y=a(x-h)^2+k$，再代入抛物线上另一个点的坐标就能求出 $a$。实际抛物线问题给出最高点和高度时用。"
      },
      {
        "name": "抛物线的上下平移",
        "content": "抛物线的形状（$a$）和对称轴位置（$h$）都不变时，抛物线只发生上下平移，新解析式可以设为 $y=a(x-h)^2+k$，其中只有 $k$ 变化。调整发球高度改变落地点时用。"
      }
    ],
    "keys": [
      {
        "q": "点 $A$ 的高度为 $1.25$ 米",
        "m": "点 $A$ 在 $y$ 轴上，说明抛物线经过点 $A(0,1.25)$。",
        "at": [
          [
            1,
            "点 $A$ 的坐标为 $(0,1.25)$"
          ]
        ]
      },
      {
        "q": "最高点离地面的距离为 $2.25$ 米",
        "m": "顶点的纵坐标 $k=2.25$。",
        "at": [
          [
            1,
            "抛物线的顶点坐标为 $(2,2.25)$"
          ]
        ]
      },
      {
        "q": "最高点处离发球机器人的水平距离为 $2$ 米",
        "m": "顶点的横坐标 $h=2$，对称轴是直线 $x=2$。",
        "at": [
          [
            1,
            "抛物线的顶点坐标为 $(2,2.25)$"
          ]
        ]
      },
      {
        "q": "落地点到点 $O$ 的水平距离增加 $1$ 米",
        "m": "先求原落地点 $B$ 的横坐标 $5$，加 $1$ 得到新落地点 $B'(6,0)$。",
        "at": [
          [
            2,
            "新落地点 $B'$ 到点 $O$ 的水平距离为 $5+1=6$（米），即 $B'(6,0)$"
          ]
        ]
      },
      {
        "q": "抛物线的形状和对称轴位置都不变",
        "m": "$a=-\\dfrac{1}{4}$ 和 $h=2$ 保持不变，新抛物线可以直接设为 $y=-\\dfrac{1}{4}(x-2)^2+k$。",
        "at": [
          [
            3,
            "设调整后的抛物线解析式为 $y=-\\dfrac{1}{4}(x-2)^2+k$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "弹射出口高度 $OA$ 应调整为多少米",
        "m": "求出新解析式后，令 $x=0$ 算出对应的 $y$ 值。"
      }
    ],
    "idea": "第（1）问由最高点直接设顶点式，代入点 $A$ 求 $a$；第（2）问先令 $y=0$ 求原落地点，再加 $1$ 得新落地点，代入只改常数 $k$ 的新顶点式求 $k$，最后令 $x=0$ 得新高度。",
    "steps": [
      {
        "title": "（1）用顶点式求函数解析式",
        "work": [
          "由题意，抛物线的顶点坐标为 $(2,2.25)$，点 $A$ 的坐标为 $(0,1.25)$",
          "设抛物线的函数解析式为 $y=a(x-2)^2+2.25$",
          "把 $A(0,1.25)$ 代入，得 $1.25=a(0-2)^2+2.25$",
          "$1.25=4a+2.25$（$(0-2)^2=4$）",
          "$4a=1.25-2.25$（移项）",
          "$4a=-1$",
          "$a=-0.25=-\\dfrac{1}{4}$（两边都除以 $4$）",
          "$\\therefore y$ 与 $x$ 的函数解析式为 $y=-\\dfrac{1}{4}(x-2)^2+2.25$（展开为 $y=-\\dfrac{1}{4}x^2+x+1.25$）"
        ],
        "why": "题目直接给出了最高点的水平距离和高度，也就是顶点坐标，设顶点式只需算一个字母 $a$。"
      },
      {
        "title": "（2）求原来的落地点和新落地点",
        "work": [
          "在原抛物线 $y=-\\dfrac{1}{4}(x-2)^2+2.25$ 中，令 $y=0$（落地时高度为 $0$）",
          "$-\\dfrac{1}{4}(x-2)^2+2.25=0$",
          "$\\dfrac{1}{4}(x-2)^2=2.25$（移项）",
          "$(x-2)^2=9$（两边都乘 $4$）",
          "$x-2=3$ 或 $x-2=-3$（开平方）",
          "$x_1=5$，$x_2=-1$",
          "$\\because$ 落地点 $B$ 在 $x$ 轴正半轴上，$\\therefore x=-1$ 舍去，原落地点 $B(5,0)$",
          "新落地点 $B'$ 到点 $O$ 的水平距离为 $5+1=6$（米），即 $B'(6,0)$"
        ],
        "why": "要知道新落地点在哪里，必须先算出原来球落在哪里。"
      },
      {
        "title": "（2）求新抛物线和调整后的高度 $OA$",
        "work": [
          "$\\because$ 抛物线的形状和对称轴位置都不变（形状不变即 $a=-\\dfrac{1}{4}$ 不变，对称轴仍是直线 $x=2$，图中蓝色虚线）",
          "$\\therefore$ 设调整后的抛物线解析式为 $y=-\\dfrac{1}{4}(x-2)^2+k$（图中红色虚线）",
          "把新落地点 $B'(6,0)$ 代入，得 $-\\dfrac{1}{4}(6-2)^2+k=0$",
          "$-\\dfrac{1}{4}\\times16+k=0$",
          "$-4+k=0$",
          "$k=4$",
          "$\\therefore$ 新抛物线的解析式为 $y=-\\dfrac{1}{4}(x-2)^2+4$",
          "令 $x=0$，得 $y=-\\dfrac{1}{4}(0-2)^2+4=-1+4=3$",
          "答：发球机器人的弹射出口高度 $OA$ 应调整为 $3$ 米"
        ],
        "why": "算出新的顶点高度 $k=4$ 后，弹射出口在 $y$ 轴上（$x=0$），把 $x=0$ 代入新解析式才是新的出口高度。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "答：发球机器人的弹射出口高度 $OA$ 应调整为 $3$ 米"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 306.72\"><line x1=\"22\" y1=\"250.97\" x2=\"398\" y2=\"250.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"65.38\" y1=\"284.72\" x2=\"65.38\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,250.97 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M65.38,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"161.79\" y1=\"250.97\" x2=\"161.79\" y2=\"36.46\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"65.38,190.72 66.89,189.22 68.4,187.75 69.9,186.3 71.41,184.88 72.92,183.48 74.42,182.1 75.93,180.75 77.44,179.42 78.94,178.11 80.45,176.83 81.96,175.57 83.46,174.34 84.97,173.12 86.47,171.93 87.98,170.77 89.49,169.63 90.99,168.51 92.5,167.42 94.01,166.34 95.51,165.3 97.02,164.27 98.53,163.27 100.03,162.3 101.54,161.34 103.04,160.41 104.55,159.51 106.06,158.62 107.56,157.77 109.07,156.93 110.58,156.12 112.08,155.33 113.59,154.56 115.1,153.82 116.6,153.1 118.11,152.41 119.62,151.74 121.12,151.09 122.63,150.47 124.13,149.87 125.64,149.29 127.15,148.74 128.65,148.21 130.16,147.7 131.67,147.22 133.17,146.76 134.68,146.33 136.19,145.91 137.69,145.53 139.2,145.16 140.71,144.82 142.21,144.5 143.72,144.21 145.22,143.94 146.73,143.69 148.24,143.47 149.74,143.27 151.25,143.09 152.76,142.94 154.26,142.81 155.77,142.7 157.28,142.62 158.78,142.56 160.29,142.52 161.79,142.51 163.3,142.52 164.81,142.56 166.31,142.62 167.82,142.7 169.33,142.81 170.83,142.94 172.34,143.09 173.85,143.27 175.35,143.47 176.86,143.69 178.37,143.94 179.87,144.21 181.38,144.5 182.88,144.82 184.39,145.16 185.9,145.53 187.4,145.91 188.91,146.33 190.42,146.76 191.92,147.22 193.43,147.7 194.94,148.21 196.44,148.74 197.95,149.29 199.46,149.87 200.96,150.47 202.47,151.09 203.97,151.74 205.48,152.41 206.99,153.1 208.49,153.82 210,154.56 211.51,155.33 213.01,156.12 214.52,156.93 216.03,157.77 217.53,158.62 219.04,159.51 220.54,160.41 222.05,161.34 223.56,162.3 225.06,163.27 226.57,164.27 228.08,165.3 229.58,166.34 231.09,167.42 232.6,168.51 234.1,169.63 235.61,170.77 237.12,171.93 238.62,173.12 240.13,174.34 241.63,175.57 243.14,176.83 244.65,178.11 246.15,179.42 247.66,180.75 249.17,182.1 250.67,183.48 252.18,184.88 253.69,186.3 255.19,187.75 256.7,189.22 258.21,190.72 259.71,192.24 261.22,193.78 262.72,195.34 264.23,196.93 265.74,198.54 267.24,200.18 268.75,201.84 270.26,203.52 271.76,205.23 273.27,206.96 274.78,208.71 276.28,210.49 277.79,212.29 279.29,214.11 280.8,215.96 282.31,217.83 283.81,219.73 285.32,221.65 286.83,223.59 288.33,225.55 289.84,227.54 291.35,229.56 292.85,231.59 294.36,233.65 295.87,235.73 297.37,237.84 298.88,239.97 300.38,242.12 301.89,244.3 303.4,246.5 304.9,248.73 306.41,250.97\" stroke=\"#1f2937\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"65.38,106.36 67.19,104.57 69,102.81 70.81,101.09 72.62,99.4 74.42,97.74 76.23,96.12 78.04,94.54 79.85,92.98 81.65,91.46 83.46,89.98 85.27,88.52 87.08,87.11 88.88,85.72 90.69,84.37 92.5,83.06 94.31,81.77 96.12,80.53 97.92,79.31 99.73,78.13 101.54,76.98 103.35,75.87 105.15,74.79 106.96,73.75 108.77,72.74 110.58,71.76 112.38,70.82 114.19,69.91 116,69.03 117.81,68.19 119.62,67.38 121.42,66.61 123.23,65.87 125.04,65.16 126.85,64.49 128.65,63.85 130.46,63.25 132.27,62.67 134.08,62.14 135.88,61.64 137.69,61.17 139.5,60.73 141.31,60.33 143.12,59.96 144.92,59.63 146.73,59.33 148.54,59.07 150.35,58.83 152.15,58.64 153.96,58.47 155.77,58.34 157.58,58.25 159.38,58.18 161.19,58.16 163,58.16 164.81,58.2 166.62,58.27 168.42,58.38 170.23,58.52 172.04,58.7 173.85,58.91 175.65,59.15 177.46,59.43 179.27,59.74 181.08,60.08 182.88,60.46 184.69,60.87 186.5,61.32 188.31,61.8 190.12,62.31 191.92,62.86 193.73,63.44 195.54,64.06 197.35,64.71 199.15,65.39 200.96,66.11 202.77,66.86 204.58,67.65 206.38,68.47 208.19,69.32 210,70.21 211.81,71.13 213.62,72.08 215.42,73.07 217.23,74.09 219.04,75.15 220.85,76.24 222.65,77.36 224.46,78.52 226.27,79.71 228.08,80.94 229.88,82.2 231.69,83.49 233.5,84.82 235.31,86.18 237.12,87.58 238.92,89.01 240.73,90.47 242.54,91.97 244.35,93.5 246.15,95.06 247.96,96.66 249.77,98.29 251.58,99.96 253.38,101.66 255.19,103.39 257,105.16 258.81,106.96 260.62,108.8 262.42,110.67 264.23,112.57 266.04,114.51 267.85,116.48 269.65,118.49 271.46,120.53 273.27,122.6 275.08,124.71 276.88,126.85 278.69,129.02 280.5,131.23 282.31,133.47 284.12,135.75 285.92,138.06 287.73,140.41 289.54,142.78 291.35,145.2 293.15,147.64 294.96,150.12 296.77,152.64 298.58,155.18 300.38,157.77 302.19,160.38 304,163.03 305.81,165.71 307.62,168.43 309.42,171.18 311.23,173.97 313.04,176.79 314.85,179.64 316.65,182.52 318.46,185.45 320.27,188.4 322.08,191.39 323.88,194.41 325.69,197.47 327.5,200.56 329.31,203.68 331.12,206.84 332.92,210.03 334.73,213.26 336.54,216.52 338.35,219.81 340.15,223.14 341.96,226.5 343.77,229.89 345.58,233.32 347.38,236.78 349.19,240.28 351,243.81 352.81,247.38 354.62,250.97\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"268.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"73.38\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"51.38\" y=\"266.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"65.38\" cy=\"190.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.38\" y=\"195.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"71.38\" y=\"202.72\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">1.25</text><circle cx=\"65.38\" cy=\"106.36\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"45.38\" y=\"111.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><text x=\"72.38\" y=\"118.36\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">3</text><circle cx=\"161.79\" cy=\"142.51\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"167.79\" y=\"136.51\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">(2, 2.25)</text><circle cx=\"161.79\" cy=\"58.15\" r=\"3\" fill=\"#e11d48\"/><text x=\"168.79\" y=\"52.15\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">(2, 4)</text><circle cx=\"306.41\" cy=\"250.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311.41\" y=\"243.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"302.41\" y=\"267.97\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">5</text><circle cx=\"354.62\" cy=\"250.97\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"359.62\" y=\"243.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B'</text><text x=\"350.62\" y=\"267.97\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">6</text><text x=\"157.79\" y=\"267.97\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">2</text><text x=\"167.79\" y=\"204.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">x = 2</text></svg>",
        "caption": "调整前后羽毛球的抛物线轨迹（形状和对称轴 $x=2$ 不变）",
        "legend": [
          {
            "color": "#1f2937",
            "style": "solid",
            "label": "原抛物线，起点 $A(0,1.25)$，落地点 $B(5,0)$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "上移后的抛物线，起点 $A'(0,3)$，落地点 $B'(6,0)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "不变的对称轴，直线 $x=2$"
          }
        ]
      }
    ],
    "check": "看向上平移的距离：新顶点高度 $4$ 比原顶点高度 $2.25$ 高了 $1.75$ 米，整个抛物线向上平移了 $1.75$ 米，所以起点高度也应增加 $1.75$ 米：$1.25+1.75=3$ 米，完全一致。",
    "pitfalls": [
      "第（2）问算出 $k=4$ 就直接当成弹射出口高度 $OA$。$4$ 米是调整后羽毛球的最高点高度，不是起点 $A'$ 的高度。",
      "把“落地点水平距离增加 $1$ 米”理解成抛物线向右平移 $1$ 个单位长度，忽略了题干里“对称轴位置不变”的条件。"
    ],
    "summary": "抛物线平移实际题：先由顶点式定原解析式；“形状和对称轴不变”就是只上下平移，把顶点式末尾常数换成 $k$，代入新落地点求 $k$，再令 $x=0$ 求起点高度。"
  },
  "23": {
    "answer": "（1）$20-4t$，$5t$；（2）存在，$t=1$ 或 $t=4$；（3）存在，$t=\\dfrac{160}{57}$",
    "knowledge": [
      {
        "name": "平行四边形的判定与性质",
        "content": "一组对边平行且相等的四边形是平行四边形；平行四边形的对边相等、对角相等，面积等于底乘高。动点题中证出两条平行线段长度相等时，立刻联想到平行四边形。"
      },
      {
        "name": "线段垂直平分线的性质与等腰三角形三线合一",
        "content": "线段垂直平分线上的点到线段两个端点的距离相等（$PM=PN$）；过等腰三角形的顶点向底边作高，垂足正好是底边的中点。看到“点在垂直平分线上”，立刻转化为两条线段相等。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C = 90^{\\circ}$，$AB = 25\\text{ cm}$，$AC = 20\\text{ cm}$",
        "m": "在直角三角形 $ABC$ 中用勾股定理马上算出 $BC=15$ cm，三边比是 $3:4:5$。",
        "at": [
          [
            2,
            "$\\therefore BC=\\sqrt{AB^2-AC^2}=\\sqrt{25^2-20^2}=15$"
          ]
        ]
      },
      {
        "q": "速度为 $5\\text{ cm/s}$",
        "m": "经过 $t$ 秒，$AP=5t$ cm，正好和后面算出的 $MN=5t$ cm 相等。",
        "at": [
          [
            2,
            "$\\because AP=5t$，$MN=5t$"
          ]
        ]
      },
      {
        "q": "速度为 $4\\text{ cm/s}$",
        "m": "经过 $t$ 秒，$CM=4t$ cm，所以 $AM=AC-CM=20-4t$ cm。",
        "at": [
          [
            1,
            "运动 $t$ 秒时，$CM=4t$ cm"
          ]
        ]
      },
      {
        "q": "$MN \\parallel AB$",
        "m": "推出 $\\triangle CMN\\sim\\triangle CAB$，可以算出 $MN$ 和 $CN$，同时说明 $MN\\parallel AP$。",
        "at": [
          [
            1,
            "$\\because MN\\parallel AB$"
          ],
          [
            2,
            "$\\because MN\\parallel AB$，点 $P$ 在 $AB$ 上"
          ]
        ]
      },
      {
        "q": "$0 < t < 5$",
        "m": "解出 $t$ 后，必须检验 $t$ 是否在这个范围内。",
        "at": [
          [
            2,
            "$1$ 和 $4$ 都满足 $0<t<5$"
          ],
          [
            3,
            "$\\because 0<\\dfrac{160}{57}<5$，符合题意"
          ]
        ]
      },
      {
        "q": "点 $P$ 在线段 $MN$ 的垂直平分线上",
        "m": "说明 $PM=PN$，过点 $P$ 作 $MN$ 的垂线，垂足 $K$ 正好是 $MN$ 的中点。",
        "at": [
          [
            3,
            "$\\because$ 点 $P$ 在线段 $MN$ 的垂直平分线上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "直接写出 $t$ 的值",
        "m": "利用第（2）问已证的平行四边形 $AMNP$，把角和边转化进直角三角形 $PKN$ 里列方程。"
      }
    ],
    "idea": "第（1）问用 $MN\\parallel AB$ 证相似求 $MN$；第（2）问先证四边形 $AMNP$ 是平行四边形，用底 $AM$ 乘高 $CN$ 列方程；第（3）问由 $PM=PN$ 作高 $PK\\perp MN$，证 $\\triangle PKN\\sim\\triangle BCA$ 列出关于 $t$ 的一次方程。",
    "steps": [
      {
        "title": "（1）用含 $t$ 的式子表示 $AM$ 和 $MN$",
        "work": [
          "运动 $t$ 秒时，$CM=4t$ cm",
          "$\\therefore AM=AC-CM=(20-4t)$ cm",
          "$\\because MN\\parallel AB$",
          "$\\therefore\\triangle CMN\\sim\\triangle CAB$（平行于三角形一边的直线截其他两边所得三角形与原三角形相似）",
          "$\\therefore\\dfrac{MN}{AB}=\\dfrac{CM}{CA}$（相似三角形的对应边成比例）",
          "$\\dfrac{MN}{25}=\\dfrac{4t}{20}$（代入 $AB=25$，$CM=4t$，$CA=20$）",
          "$\\dfrac{MN}{25}=\\dfrac{t}{5}$（右边约分）",
          "$MN=5t$（cm，两边都乘 $25$）"
        ],
        "why": "$MN$ 平行于斜边 $AB$，用“A 字形”相似能直接把 $CM$ 的长度转化为 $MN$ 的长度。"
      },
      {
        "title": "（2）证四边形 $AMNP$ 是平行四边形，列面积方程",
        "work": [
          "$\\because\\angle C=90^\\circ$，$AB=25$ cm，$AC=20$ cm",
          "$\\therefore BC=\\sqrt{AB^2-AC^2}=\\sqrt{25^2-20^2}=15$（cm，勾股定理）",
          "$\\because\\triangle CMN\\sim\\triangle CAB$",
          "$\\therefore\\dfrac{CN}{CB}=\\dfrac{CM}{CA}=\\dfrac{4t}{20}=\\dfrac{t}{5}$（相似三角形的对应边成比例）",
          "$\\therefore CN=15\\times\\dfrac{t}{5}=3t$（cm）",
          "$\\because MN\\parallel AB$，点 $P$ 在 $AB$ 上，$\\therefore MN\\parallel AP$",
          "$\\because AP=5t$，$MN=5t$，$\\therefore MN=AP$",
          "$\\therefore$ 四边形 $AMNP$ 是平行四边形（一组对边平行且相等的四边形是平行四边形，图中橙色区域）",
          "$\\because\\angle C=90^\\circ$，$\\therefore NC\\perp AC$（垂直的定义），而点 $A$、$M$ 都在 $AC$ 上，所以 $CN$ 是平行四边形 $AMNP$ 以 $AM$ 为底的高",
          "$\\therefore S_{\\text{四边形}AMNP}=AM\\cdot CN=(20-4t)\\cdot3t$",
          "令 $(20-4t)\\cdot3t=48$",
          "$60t-12t^2=48$（去括号）",
          "$12t^2-60t+48=0$（移项）",
          "$t^2-5t+4=0$（两边都除以 $12$）",
          "$(t-1)(t-4)=0$（因式分解）",
          "$t_1=1$，$t_2=4$",
          "$1$ 和 $4$ 都满足 $0<t<5$，$\\therefore$ 存在，$t=1$ 或 $t=4$"
        ],
        "why": "发现 $MN$ 和 $AP$ 不仅平行还恰好都等于 $5t$，四边形 $AMNP$ 是平行四边形，面积就能直接用“底 $AM\\times$ 高 $CN$”算。"
      },
      {
        "title": "（3）作高 $PK\\perp MN$，证相似求 $t$",
        "work": [
          "$\\because$ 点 $P$ 在线段 $MN$ 的垂直平分线上",
          "$\\therefore PM=PN$（线段垂直平分线上的点到线段两个端点的距离相等）",
          "过点 $P$ 作 $PK\\perp MN$ 于点 $K$（图中红色虚线）",
          "$\\therefore NK=MK=\\dfrac{1}{2}MN=\\dfrac{5}{2}t$（等腰三角形底边上的高也是底边上的中线，图中红色短线）",
          "$\\because$ 四边形 $AMNP$ 是平行四边形",
          "$\\therefore PN=AM=20-4t$，$\\angle PNM=\\angle PAM=\\angle CAB$（平行四边形的对边相等，对角相等，图中绿色角弧）",
          "$\\because\\angle PKN=\\angle C=90^\\circ$，$\\angle PNM=\\angle CAB$",
          "$\\therefore\\triangle PKN\\sim\\triangle BCA$（两角分别相等的两个三角形相似，图中蓝色区域）",
          "$\\therefore\\dfrac{NK}{AC}=\\dfrac{PN}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{\\dfrac{5}{2}t}{20}=\\dfrac{20-4t}{25}$（代入 $NK=\\dfrac{5}{2}t$，$AC=20$，$PN=20-4t$，$AB=25$）",
          "$\\dfrac{t}{8}=\\dfrac{20-4t}{25}$（左边分子分母化简）",
          "$25t=8(20-4t)$（交叉相乘）",
          "$25t=160-32t$（去括号）",
          "$57t=160$（移项、合并）",
          "$t=\\dfrac{160}{57}$（两边都除以 $57$）",
          "$\\because 0<\\dfrac{160}{57}<5$，符合题意，$\\therefore$ 存在，$t=\\dfrac{160}{57}$"
        ],
        "why": "由 $PM=PN$ 想到作等腰三角形底边的高 $PK$，既用上了底边一半 $NK=\\dfrac{5}{2}t$，又靠平行四边形对角相等造出与 $\\triangle ACB$ 相似的直角三角形。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$t=\\dfrac{160}{57}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 449.52\"><polygon points=\"68.34,55.1 68.34,200.29 207.73,386.14 207.73,240.95\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"207.73,240.95 138.04,293.22 207.73,386.14\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"68.34,55.1 316.62,386.14 68.34,386.14\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.34\" y1=\"200.29\" x2=\"207.73\" y2=\"386.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.73\" y1=\"240.95\" x2=\"207.73\" y2=\"386.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.73\" y1=\"240.95\" x2=\"68.34\" y2=\"200.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.73\" y1=\"240.95\" x2=\"138.04\" y2=\"293.22\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"68.34,377.14 77.34,377.14 77.34,386.14\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"145.24,287.82 150.64,295.02 143.44,300.42\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"107.19\" y1=\"243.75\" x2=\"99.19\" y2=\"249.75\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"176.88\" y1=\"336.68\" x2=\"168.88\" y2=\"342.68\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M81.54,72.7 A22,22 0 0,1 68.34,77.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M194.53,368.54 A22,22 0 0,1 207.73,364.14\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"68.34\" cy=\"55.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"64.34\" y=\"47.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"316.62\" cy=\"386.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"322.62\" y=\"398.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"68.34\" cy=\"386.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.34\" y=\"398.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"68.34\" cy=\"200.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.34\" y=\"205.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"207.73\" cy=\"386.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"202.73\" y=\"404.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"207.73\" cy=\"240.95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"214.73\" y=\"236.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"138.04\" cy=\"293.22\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"122.04\" y=\"305.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text></svg>",
        "caption": "第（3）问：过点 $P$ 作 $PK\\perp MN$ 于中点 $K$，构造 $\\triangle PKN\\sim\\triangle BCA$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "平行四边形 $AMNP$，对边 $PN=AM=20-4t$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $PK\\perp MN$，垂足 $K$ 为 $MN$ 中点（$NK=\\dfrac{5}{2}t$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle PKN$，与 $\\triangle BCA$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "平行四边形对角 $\\angle PNM=\\angle CAB$"
          }
        ]
      }
    ],
    "check": "换勾股定理验第（3）问：过 $P$ 作 $PH\\perp AC$ 于 $H$，由矩形 $CHPN$ 得 $PH=CN=3t$，$CH=PN=20-4t$，$MH=|CH-CM|=|20-8t|$。令 $PM^2=PN^2$ 得 $(3t)^2+(20-8t)^2=(20-4t)^2$，化简得 $57t^2-160t=0$，因 $t>0$ 解得 $t=\\dfrac{160}{57}$，完全一致。",
    "pitfalls": [
      "第（2）问把 $CM=4t$ 当成 $AM$，导致方程列错。",
      "第（3）问误以为 $PM=PN$ 时点 $P$ 在 $AC$ 中点水平线上，没有利用等腰三角形三线合一列精确方程。"
    ],
    "summary": "直角三角形双动点题：先用平行相似把各边都写成含 $t$ 的式子，留意“平行且相等”构造平行四边形；遇到垂直平分线就转化为等腰三角形，作底边高证相似。"
  },
  "24": {
    "answer": "（1）证明见步骤；（2）$5$；（3）$10$",
    "knowledge": [
      {
        "name": "“一线三等角”相似模型",
        "content": "一条直线上有三个相等的角（如 $\\angle A=\\angle B=\\angle CDF=45^\\circ$）时，利用三角形内角和与平角（或三角形外角）能推出另外一对锐角相等，从而证出两个三角形相似。题中直线同侧出现三个相等的角时马上想到这个模型。"
      },
      {
        "name": "等腰直角三角形三边关系",
        "content": "等腰直角三角形的斜边等于直角边的 $\\sqrt{2}$ 倍。由斜边求直角边就除以 $\\sqrt{2}$，由直角边求斜边就乘 $\\sqrt{2}$。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB = 90^{\\circ}$，$AC = BC$",
        "m": "$\\triangle ABC$ 是等腰直角三角形，得出 $\\angle A=\\angle B=45^\\circ$，和 $\\angle CDF=45^\\circ$ 凑成一线三等角。",
        "at": [
          [
            1,
            "$\\because\\angle ACB=90^\\circ$，$AC=BC$"
          ]
        ]
      },
      {
        "q": "$\\angle CDF = 45^{\\circ}$",
        "m": "在直线 $AB$ 上出现第三个 $45^\\circ$ 角，能推出 $\\angle ACD=\\angle BDF$。",
        "at": [
          [
            1,
            "$\\because\\angle BDC=\\angle CDF+\\angle BDF=45^\\circ+\\angle BDF$"
          ],
          [
            2,
            "$\\because\\angle A=\\angle B=\\angle CDF=45^\\circ$"
          ]
        ]
      },
      {
        "q": "点 $D$ 是 $AB$ 边的中点",
        "m": "$AD=BD$，代入 $AD\\cdot BD=AC\\cdot BF$ 后变成 $AD^2=72$，能直接算出 $AD$ 和 $AB$。",
        "at": [
          [
            2,
            "$\\because$ 点 $D$ 是 $AB$ 边的中点，$\\therefore AD=BD$"
          ]
        ]
      },
      {
        "q": "$AB = 4\\sqrt{2}$，$\\angle B = 45^{\\circ}$",
        "m": "第（3）问里也有 $45^\\circ$ 角，提醒我们在边 $CD$ 上再造一个 $45^\\circ$ 角凑一线三等角。",
        "at": [
          [
            4,
            "$\\because\\angle B=45^\\circ$，$\\angle ADE=45^\\circ$，$\\angle EFD=45^\\circ$"
          ],
          [
            4,
            "$\\therefore DF=\\sqrt{2}AB=\\sqrt{2}\\times4\\sqrt{2}=8$"
          ]
        ]
      },
      {
        "q": "以 $A$ 为直角顶点作等腰直角三角形 $ADE$",
        "m": "得出 $\\angle ADE=\\angle AED=45^\\circ$ 以及斜边与直角边的比 $\\dfrac{AD}{DE}=\\dfrac{1}{\\sqrt{2}}$。",
        "at": [
          [
            4,
            "$\\because\\triangle ADE$ 是以 $A$ 为直角顶点的等腰直角三角形"
          ]
        ]
      },
      {
        "q": "$CE = 2\\sqrt{5}$",
        "m": "$CE$ 在 $\\triangle EFC$ 和 $\\triangle DEC$ 这对共角相似三角形的公共边上，代入比例式就能求出 $FC$。",
        "at": [
          [
            5,
            "$x(x+8)=(2\\sqrt{5})^2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $CD$ 的长",
        "m": "先用一线三等角算出 $DF=8$，再用相似算出 $FC=2$，相加得 $CD$。"
      }
    ],
    "idea": "第（1）问用一线三等角证 $\\triangle ACD\\sim\\triangle BDF$；第（2）问延续第（1）问求出 $AB$，再延长 $AC$、$BF$ 补成等腰直角三角形求 $CF$；第（3）问作辅助线 $EF$ 使 $\\angle EFD=45^\\circ$，先套一线三等角算出 $DF=8$，再证 $\\triangle EFC\\sim\\triangle DEC$ 算出 $FC=2$。",
    "steps": [
      {
        "title": "（1）证 $\\triangle ACD\\sim\\triangle BDF$",
        "work": [
          "$\\because\\angle ACB=90^\\circ$，$AC=BC$",
          "$\\therefore\\angle A=\\angle B=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
          "在 $\\triangle ACD$ 中，$\\angle BDC$ 是外角，$\\therefore\\angle BDC=\\angle A+\\angle ACD=45^\\circ+\\angle ACD$（三角形的外角等于与它不相邻的两个内角的和）",
          "又 $\\because\\angle BDC=\\angle CDF+\\angle BDF=45^\\circ+\\angle BDF$",
          "$\\therefore\\angle ACD=\\angle BDF$（等式两边同时减去 $45^\\circ$）",
          "$\\because\\angle A=\\angle B$，$\\angle ACD=\\angle BDF$",
          "$\\therefore\\triangle ACD\\sim\\triangle BDF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AC}{BD}=\\dfrac{AD}{BF}$（相似三角形的对应边成比例）",
          "$\\therefore AC\\cdot BF=AD\\cdot BD$（交叉相乘）"
        ],
        "why": "要证的乘积式里有 $AC$、$AD$ 和 $BD$、$BF$，正好分别是 $\\triangle ACD$ 和 $\\triangle BDF$ 的边，由三个 $45^\\circ$ 角凑出相似。"
      },
      {
        "title": "（2）先套用第（1）问的相似，求出 $AB$",
        "work": [
          "$\\because\\angle A=\\angle B=\\angle CDF=45^\\circ$",
          "在 $\\triangle ACD$ 中，$\\angle ADC+\\angle ACD=180^\\circ-45^\\circ=135^\\circ$（三角形内角和为 $180^\\circ$）",
          "在平角 $\\angle ADB$ 中，$\\angle ADC+\\angle BDF=180^\\circ-45^\\circ=135^\\circ$",
          "$\\therefore\\angle ACD=\\angle BDF$（等式两边同时减去 $\\angle ADC$）",
          "$\\therefore\\triangle ACD\\sim\\triangle BDF$（两角分别相等的两个三角形相似，第一幅图中蓝色和绿色区域）",
          "$\\therefore\\dfrac{AC}{BD}=\\dfrac{AD}{BF}$，即 $AD\\cdot BD=AC\\cdot BF$（相似三角形的对应边成比例，交叉相乘）",
          "$\\because$ 点 $D$ 是 $AB$ 边的中点，$\\therefore AD=BD$（线段中点的定义）",
          "$\\therefore AD^2=9\\times8=72$（代入 $AC=9$，$BF=8$）",
          "$\\therefore AD=\\sqrt{72}=6\\sqrt{2}$（线段长为正数）",
          "$\\therefore AB=2AD=12\\sqrt{2}$（$D$ 是 $AB$ 中点，代入 $AD=6\\sqrt{2}$）"
        ],
        "why": "第（2）问仍然满足 $\\angle A=\\angle B=\\angle CDF=45^\\circ$，先沿用第（1）问的结论把底边 $AB$ 算出来。"
      },
      {
        "title": "（2）延长 $AC$、$BF$ 交于点 $P$，用勾股定理求 $CF$",
        "work": [
          "分别延长 $AC$ 和 $BF$，交于点 $P$（第一幅图中红色虚线）",
          "$\\because\\angle A=\\angle B=45^\\circ$",
          "$\\therefore\\angle P=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）",
          "$\\therefore PA=PB$（等角对等边），$\\triangle PAB$ 是等腰直角三角形",
          "$\\therefore PA^2+PB^2=AB^2$（勾股定理），即 $2PA^2=(12\\sqrt{2})^2=288$",
          "$PA^2=144$（两边都除以 $2$）",
          "$PA=PB=12$（开平方，线段长为正数）",
          "$\\therefore PC=PA-AC=12-9=3$，$PF=PB-BF=12-8=4$（点 $C$ 在线段 $AP$ 上，点 $F$ 在线段 $BP$ 上）",
          "在 $\\text{Rt}\\triangle PCF$（第一幅图中红色区域）中，$CF=\\sqrt{PC^2+PF^2}=\\sqrt{3^2+4^2}=5$（勾股定理）"
        ],
        "why": "四边形 $ABFC$ 有两个 $45^\\circ$ 底角，把两条腰延长交到一起，就补回了第（1）问的等腰直角三角形，且 $CF$ 正好落在切出来的直角三角形斜边上。"
      },
      {
        "title": "（3）构造 $45^\\circ$ 角，用一线三等角求 $DF$",
        "work": [
          "$\\because\\triangle ADE$ 是以 $A$ 为直角顶点的等腰直角三角形",
          "$\\therefore\\angle DAE=90^\\circ$，$AD=AE$，$\\angle ADE=\\angle AED=45^\\circ$，$DE=\\sqrt{AD^2+AE^2}=\\sqrt{2}AD$（等腰直角三角形的性质与勾股定理）",
          "$\\because$ 点 $E$ 在边 $AC$ 上，$\\therefore\\angle DEC=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
          "在 $\\triangle DEC$ 中，$\\angle C+\\angle EDC=180^\\circ-135^\\circ=45^\\circ$，$\\therefore\\angle C<45^\\circ$（三角形内角和为 $180^\\circ$，且 $\\angle EDC>0^\\circ$）",
          "在边 $DC$ 上取点 $F$，连接 $EF$（第二幅图中红色虚线），使 $\\angle EFD=45^\\circ$（因为 $\\angle C<45^\\circ$，点 $F$ 落在线段 $DC$ 上）",
          "$\\because\\angle B=45^\\circ$，$\\angle ADE=45^\\circ$，$\\angle EFD=45^\\circ$（第二幅图中三个红色角弧）",
          "在 $\\triangle ABD$ 中，$\\angle BAD+\\angle ADB=180^\\circ-45^\\circ=135^\\circ$；在直线 $BC$ 上，$\\angle FDE+\\angle ADB=180^\\circ-45^\\circ=135^\\circ$",
          "$\\therefore\\angle BAD=\\angle FDE$（等式两边同时减去 $\\angle ADB$）",
          "$\\because\\angle B=\\angle DFE=45^\\circ$，$\\angle BAD=\\angle FDE$",
          "$\\therefore\\triangle ABD\\sim\\triangle DFE$（两角分别相等的两个三角形相似，第二幅图中蓝色和橙色区域）",
          "$\\therefore\\dfrac{AB}{DF}=\\dfrac{AD}{DE}=\\dfrac{1}{\\sqrt{2}}$（相似三角形的对应边成比例）",
          "$\\therefore DF=\\sqrt{2}AB=\\sqrt{2}\\times4\\sqrt{2}=8$"
        ],
        "why": "直线 $BC$ 上已经有 $\\angle B=45^\\circ$ 和 $\\angle ADE=45^\\circ$ 这两个 $45^\\circ$ 角，再补一个 $\\angle EFD=45^\\circ$ 就正好凑成前两问的“一线三等角”，直接把 $DF$ 算成定值 $8$。"
      },
      {
        "title": "（3）证 $\\triangle EFC\\sim\\triangle DEC$，求 $FC$ 和 $CD$",
        "work": [
          "$\\because$ 点 $F$ 在线段 $DC$ 上，$\\angle EFD=45^\\circ$",
          "$\\therefore\\angle EFC=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
          "$\\because\\angle DEC=135^\\circ$（上一步已得），$\\therefore\\angle EFC=\\angle DEC$",
          "在 $\\triangle EFC$ 和 $\\triangle DEC$ 中，$\\angle EFC=\\angle DEC$，$\\angle ECF=\\angle DCE$（公共角）",
          "$\\therefore\\triangle EFC\\sim\\triangle DEC$（两角分别相等的两个三角形相似，第二幅图中绿色区域与 $\\triangle DEC$）",
          "$\\therefore\\dfrac{FC}{EC}=\\dfrac{EC}{DC}$（相似三角形的对应边成比例）",
          "$\\therefore FC\\cdot DC=EC^2$（交叉相乘）",
          "设 $FC=x$（$x>0$），则 $DC=DF+FC=8+x$",
          "$x(x+8)=(2\\sqrt{5})^2$（代入 $EC=2\\sqrt{5}$）",
          "$x^2+8x=20$",
          "$x^2+8x-20=0$（移项）",
          "$(x+10)(x-2)=0$（因式分解）",
          "$x_1=2$，$x_2=-10$（线段长不能为负，舍去）",
          "$\\therefore FC=2$，$CD=DF+FC=8+2=10$"
        ],
        "why": "造出 $\\angle EFD=45^\\circ$ 后，$\\angle EFD$ 的邻补角 $\\angle EFC=135^\\circ$ 恰好等于 $\\angle DEC$，加上公共角 $\\angle C$ 又得到一对相似三角形，正好用上 $CE=2\\sqrt{5}$。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore FC=2$，$CD=DF+FC=8+2=10$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 267.25\"><polygon points=\"210,47.75 168.46,89.29 265.39,103.14\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"43.83,213.92 168.46,89.29 210,213.92\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"376.17,213.92 210,213.92 265.39,103.14\" fill=\"#16a34a\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"43.83,213.92 376.17,213.92 265.39,103.14 168.46,89.29\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.46\" y1=\"89.29\" x2=\"210\" y2=\"213.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"213.92\" x2=\"265.39\" y2=\"103.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.46\" y1=\"89.29\" x2=\"210\" y2=\"47.75\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"265.39\" y1=\"103.14\" x2=\"210\" y2=\"47.75\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"202.93,54.82 210,61.89 217.07,54.82\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M57.97,199.77 A20,20 0 0,1 63.83,213.92\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M356.17,213.92 A20,20 0 0,1 362.03,199.77\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M203.04,193.05 A22,22 0 0,1 219.84,194.24\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"43.83\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"27.83\" y=\"225.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"376.17\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"382.17\" y=\"225.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205\" y=\"231.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"168.46\" cy=\"89.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.46\" y=\"86.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"265.39\" cy=\"103.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"273.39\" y=\"100.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"210\" cy=\"47.75\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"206\" y=\"38.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"174.23\" y=\"65.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><text x=\"245.7\" y=\"72.44\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"91.14\" y=\"149.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">9</text><text x=\"328.78\" y=\"156.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text></svg>",
        "caption": "第（2）问：延长 $AC$、$BF$ 交于点 $P$，补成等腰直角三角形 $PAB$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助延长线 $CP$、$FP$，交于直角顶点 $P$"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle PCF$（$PC=3$，$PF=4$，得 $CF=5$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ACD$ 与蓝色角弧（$\\angle A=\\angle B=\\angle CDF=45^\\circ$）"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle BDF$，与 $\\triangle ACD$ 相似"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 213.71\"><polygon points=\"163.43,47.46 50.29,160.6 106.86,160.6\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"106.86,160.6 333.14,160.6 276.57,104.03\" fill=\"#f59e0b\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"276.57,104.03 333.14,160.6 389.71,160.6\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"163.43,47.46 50.29,160.6 389.71,160.6\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"163.43\" y1=\"47.46\" x2=\"106.86\" y2=\"160.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"106.86\" y1=\"160.6\" x2=\"276.57\" y2=\"104.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.57\" y1=\"104.03\" x2=\"333.14\" y2=\"160.6\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"159.4,55.51 167.45,59.53 171.48,51.48\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M64.43,146.46 A20,20 0 0,1 70.29,160.6\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M116.7,140.92 A22,22 0 0,1 127.73,153.64\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M315.14,160.6 A18,18 0 0,1 320.41,147.87\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"163.43\" cy=\"47.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"159.43\" y=\"39.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"50.29\" cy=\"160.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.29\" y=\"172.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"106.86\" cy=\"160.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"101.86\" y=\"178.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"276.57\" cy=\"104.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"280.57\" y=\"96.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"333.14\" cy=\"160.6\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"328.14\" y=\"178.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"389.71\" cy=\"160.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"395.71\" y=\"172.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"216\" y=\"177.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#d97706\">8</text><text x=\"357.43\" y=\"177.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2</text></svg>",
        "caption": "第（3）问：在 $DC$ 上取点 $F$ 使 $\\angle EFD=45^\\circ$，构造两对相似三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $EF$，使 $\\angle EFD=45^\\circ$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "三个 $45^\\circ$ 角：$\\angle B=\\angle ADE=\\angle EFD=45^\\circ$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ABD$，与 $\\triangle DFE$ 相似，得 $DF=8$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle DFE$，由一线三等角得 $\\triangle ABD\\sim\\triangle DFE$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle EFC$，与 $\\triangle DEC$ 相似，得 $FC=2$"
          }
        ]
      }
    ],
    "check": "第（3）问换垂线法验算：过 $A$ 作 $AH\\perp BC$ 于 $H$，由 $AB=4\\sqrt{2}$、$\\angle B=45^\\circ$ 得 $BH=AH=4$。当 $CD=10$ 且 $DH=2$（即 $BD=2$）时，$AD=\\sqrt{4^2+2^2}=2\\sqrt{5}=AE$，$HC=CD-DH=8$，于是 $AC=\\sqrt{4^2+8^2}=4\\sqrt{5}$，得 $CE=AC-AE=2\\sqrt{5}$，与题干完全吻合。",
    "pitfalls": [
      "第（2）问算出 $PA=12$ 后，把 $AC=9$ 和 $BF=8$ 当成直角边直接算 $\\sqrt{9^2+8^2}$，忘记用 $12$ 去减得 $PC=3$、$PF=4$。",
      "第（3）问没有想到延续前两问的“一线三等角”去构造 $\\angle EFD=45^\\circ$，或者解出 $FC=2$ 后忘记加上 $DF=8$。"
    ],
    "summary": "几何压轴题各问层层递进：第（1）问给出的“一线三等角”就是后面两问的钥匙；缺角就补成等腰直角三角形或在直线上造出第三个等角。"
  },
  "25": {
    "answer": "（1）$y=-x^2-x+2$；（2）① 存在，$m=-\\dfrac{2}{3}$ 或 $m=\\dfrac{3-\\sqrt{17}}{2}$；② $m=\\dfrac{-3-\\sqrt{41}}{8}$",
    "knowledge": [
      {
        "name": "待定系数法求抛物线与直线解析式",
        "content": "把已知点的坐标代入函数表达式，列出方程或方程组求出未知系数。求抛物线和线段 $MB$ 所在直线解析式时用。"
      },
      {
        "name": "直角三角形的分类讨论与勾股定理逆定理",
        "content": "不知道直角三角形哪个角是直角时，按三个顶点依次分类讨论。在坐标系里，用两点横纵坐标差表示三边平方，由两短边平方和等于斜边平方列方程。"
      },
      {
        "name": "构造“一线三垂直”求相等的锐角",
        "content": "已知一个直角三角形中某个锐角的对边与邻边之比（如 $\\text{Rt}\\triangle AOC$ 中 $\\angle OCA$ 满足 $OA:OC=1:2$），要构造与这个锐角相等的角时，过一顶点作垂线构造相似直角三角形，再向坐标轴作垂线用“一线三垂直”相似算出新点坐标。"
      }
    ],
    "keys": [
      {
        "q": "点 $B$ 的坐标是 $(-2, 0)$，点 $C$ 的坐标是 $(0, 2)$",
        "m": "两点都在抛物线上，代入就能求出 $b$ 和 $c$。",
        "at": [
          [
            1,
            "$\\because$ 抛物线 $y=-x^2+bx+c$ 经过点 $C(0,2)$ 和点 $B(-2,0)$"
          ]
        ]
      },
      {
        "q": "$M$ 是抛物线的顶点",
        "m": "把抛物线配方求出顶点 $M$ 的坐标，再和点 $B$ 一起求出线段 $MB$ 所在的直线解析式。",
        "at": [
          [
            2,
            "配方得 $y=-\\left(x+\\dfrac{1}{2}\\right)^2+\\dfrac{9}{4}$，$\\therefore M\\left(-\\dfrac{1}{2},\\dfrac{9}{4}\\right)$"
          ]
        ]
      },
      {
        "q": "$P$ 为线段 $MB$ 上的一个动点",
        "m": "点 $P$ 在线段 $MB$ 上（不是抛物线上），所以横坐标 $m$ 满足 $-2<m\\le-\\dfrac{1}{2}$，纵坐标代入直线 $MB$。",
        "at": [
          [
            2,
            "$\\therefore$ 动点 $P$ 的坐标为 $\\left(m,\\dfrac{3}{2}m+3\\right)$（$-2<m\\le-\\dfrac{1}{2}$）"
          ]
        ]
      },
      {
        "q": "过点 $P$ 作 $PD \\perp x$ 轴于点 $D$，$D$ 点坐标为 $(m, 0)$",
        "m": "点 $P$ 与点 $D$ 横坐标都是 $m$，且 $PD$ 是竖直线段，长度等于点 $P$ 的纵坐标。",
        "at": [
          [
            2,
            "$\\because PD\\perp x$ 轴于点 $D(m,0)$"
          ]
        ]
      },
      {
        "q": "$\\triangle PCD$ 为直角三角形",
        "m": "没有指明哪个角是直角，必须按 $\\angle PDC=90^\\circ$、$\\angle CPD=90^\\circ$、$\\angle PCD=90^\\circ$ 分三种情况讨论。",
        "at": [
          [
            3,
            "分三种情况讨论直角顶点的位置"
          ]
        ]
      },
      {
        "q": "$\\angle PCD = \\angle OCA$",
        "m": "先求点 $A(1,0)$ 得到 $OA:OC=1:2$，再过点 $D$ 作 $DQ\\perp CD$ 构造 $\\triangle CDQ\\sim\\triangle COA$ 来用上这个等角。",
        "at": [
          [
            4,
            "$\\because\\angle PCD=\\angle OCA$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求抛物线的解析式",
        "m": "求出 $b$、$c$ 后写回抛物线表达式。"
      },
      {
        "goal": true,
        "q": "请求出 $m$ 的值",
        "m": "分情况求出所有符合 $-2<m\\le-\\dfrac{1}{2}$ 的 $m$。"
      },
      {
        "goal": true,
        "q": "直接写出 $m$ 的值",
        "m": "求出唯一落在 $-2<m\\le-\\dfrac{1}{2}$ 内的 $m$。"
      }
    ],
    "idea": "第（1）问代入 $B$、$C$ 求抛物线；第（2）问先求直线 $MB$ 的解析式，用 $m$ 表示点 $P$；①按三个角分别可能是直角分类讨论并检验范围；②过 $D$ 作 $DQ\\perp CD$ 交 $CP$ 延长线于 $Q$，用相似和一线三垂直求出点 $Q$ 的坐标，再利用 $C$、$P$、$Q$ 三点共线列方程求 $m$。",
    "steps": [
      {
        "title": "（1）待定系数法求抛物线的解析式",
        "work": [
          "$\\because$ 抛物线 $y=-x^2+bx+c$ 经过点 $C(0,2)$ 和点 $B(-2,0)$",
          "把 $C(0,2)$ 代入，得 $c=2$",
          "把 $B(-2,0)$ 和 $c=2$ 代入，得 $-(-2)^2+b\\times(-2)+2=0$",
          "$-4-2b+2=0$",
          "$-2b=2$（移项、合并）",
          "$b=-1$（两边都除以 $-2$）",
          "$\\therefore$ 抛物线的解析式为 $y=-x^2-x+2$"
        ],
        "why": "常数项 $c$ 由 $y$ 轴交点 $C(0,2)$ 一眼得出，再代入点 $B$ 就求出 $b$。"
      },
      {
        "title": "（2）求顶点 $M$ 与线段 $MB$ 的解析式，用 $m$ 表示点 $P$",
        "work": [
          "$y=-x^2-x+2=-(x^2+x)+2=-\\left(x^2+x+\\dfrac{1}{4}-\\dfrac{1}{4}\\right)+2$",
          "配方得 $y=-\\left(x+\\dfrac{1}{2}\\right)^2+\\dfrac{9}{4}$，$\\therefore M\\left(-\\dfrac{1}{2},\\dfrac{9}{4}\\right)$",
          "设直线 $MB$ 的解析式为 $y=k_1x+d$（$k_1\\ne0$）",
          "把 $B(-2,0)$ 和 $M\\left(-\\dfrac{1}{2},\\dfrac{9}{4}\\right)$ 代入，得 $-2k_1+d=0$，$-\\dfrac{1}{2}k_1+d=\\dfrac{9}{4}$",
          "由 $-2k_1+d=0$ 得 $d=2k_1$，代入第二式得 $-\\dfrac{1}{2}k_1+2k_1=\\dfrac{9}{4}$",
          "$\\dfrac{3}{2}k_1=\\dfrac{9}{4}$，$k_1=\\dfrac{3}{2}$，$d=3$",
          "$\\therefore$ 直线 $MB$ 的解析式为 $y=\\dfrac{3}{2}x+3$",
          "$\\because PD\\perp x$ 轴于点 $D(m,0)$，点 $P$ 在线段 $MB$ 上（点 $P$ 不能与点 $B$ 重合，否则 $P$、$D$ 重合不能构成三角形）",
          "$\\therefore$ 动点 $P$ 的坐标为 $\\left(m,\\dfrac{3}{2}m+3\\right)$（$-2<m\\le-\\dfrac{1}{2}$）"
        ],
        "why": "一定要看清点 $P$ 在线段 $MB$ 上而不是抛物线上，先求出直线 $MB$ 才能正确表示点 $P$ 的纵坐标。"
      },
      {
        "title": "（2）① 分三种情况讨论 $\\triangle PCD$ 为直角三角形",
        "work": [
          "分三种情况讨论直角顶点的位置：",
          "情况一：若 $\\angle PDC=90^\\circ$。$\\because PD\\perp x$ 轴，$\\therefore\\angle PDO=90^\\circ$；又点 $C(0,2)$ 在 $x$ 轴上方，$\\therefore\\angle PDC<\\angle PDO=90^\\circ$，不可能是直角",
          "情况二：若 $\\angle CPD=90^\\circ$（第一幅图中红色虚线 $\\triangle P_1CD_1$）。$\\because PD\\perp x$ 轴，$\\therefore PC\\parallel x$ 轴，点 $P$ 与点 $C$ 纵坐标相等",
          "$\\therefore\\dfrac{3}{2}m+3=2$",
          "$\\dfrac{3}{2}m=-1$（移项），$m=-\\dfrac{2}{3}$（两边都乘 $\\dfrac{2}{3}$），满足 $-2<-\\dfrac{2}{3}\\le-\\dfrac{1}{2}$，符合题意",
          "情况三：若 $\\angle PCD=90^\\circ$（第一幅图中蓝色虚线 $\\triangle P_2CD_2$）。由勾股定理得 $PC^2+CD^2=PD^2$",
          "$PD=\\dfrac{3}{2}m+3$（$m>-2$，故 $PD>0$），由勾股定理由横、纵坐标差得 $CD^2=(m-0)^2+(0-2)^2=m^2+4$，$PC^2=(m-0)^2+\\left(\\dfrac{3}{2}m+3-2\\right)^2=m^2+\\left(\\dfrac{3}{2}m+1\\right)^2$",
          "$\\therefore m^2+\\left(\\dfrac{3}{2}m+1\\right)^2+m^2+4=\\left(\\dfrac{3}{2}m+3\\right)^2$",
          "$2m^2+\\dfrac{9}{4}m^2+3m+5=\\dfrac{9}{4}m^2+9m+9$（展开并合并左边）",
          "$2m^2-6m-4=0$（移项、合并）",
          "$m^2-3m-2=0$（两边都除以 $2$）",
          "$m=\\dfrac{3\\pm\\sqrt{(-3)^2-4\\times1\\times(-2)}}{2}=\\dfrac{3\\pm\\sqrt{17}}{2}$（求根公式）",
          "$\\because 4<\\sqrt{17}<5$，$\\therefore\\dfrac{3+\\sqrt{17}}{2}>0$ 舍去；而 $-2<\\dfrac{3-\\sqrt{17}}{2}<-\\dfrac{1}{2}$（$3-\\sqrt{17}<-1$ 且 $3-\\sqrt{17}>-4$），符合题意",
          "$\\therefore$ 存在，$m=-\\dfrac{2}{3}$ 或 $m=\\dfrac{3-\\sqrt{17}}{2}$"
        ],
        "why": "竖直线段 $PD$ 让前两种情况非常直接；第三种情况用勾股定理直接列方程，不用提前判断点 $P$ 在点 $C$ 的上方还是下方，不易漏解。"
      },
      {
        "title": "（2）② 构造一线三垂直，求辅助点 $Q$ 的坐标",
        "work": [
          "在抛物线 $y=-x^2-x+2$ 中令 $y=0$，得 $-x^2-x+2=0$，即 $(x+2)(x-1)=0$，$\\therefore A(1,0)$，$OA=1$，$OC=2$",
          "在 $CD$ 靠近点 $P$ 的一侧过点 $D$ 作 $DQ\\perp CD$ 交直线 $CP$ 于点 $Q$（第二幅图中红色虚线），再过点 $Q$ 作 $QF\\perp x$ 轴于点 $F$（第二幅图中蓝色虚线）",
          "$\\because\\angle PCD=\\angle OCA$（第二幅图中绿色角弧），$\\angle CDQ=\\angle COA=90^\\circ$",
          "$\\therefore\\triangle CDQ\\sim\\triangle COA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DQ}{CD}=\\dfrac{OA}{OC}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
          "$\\because\\angle QFD=\\angle DOC=90^\\circ$，$\\angle QDF+\\angle CDO=90^\\circ$，$\\angle OCD+\\angle CDO=90^\\circ$",
          "$\\therefore\\angle QDF=\\angle OCD$（同角的余角相等）",
          "$\\therefore\\triangle QFD\\sim\\triangle DOC$（两角分别相等的两个三角形相似，第二幅图中蓝色和橙色区域）",
          "$\\therefore\\dfrac{QF}{OD}=\\dfrac{DF}{OC}=\\dfrac{DQ}{CD}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
          "$\\because D(m,0)$ 在 $x$ 轴负半轴上，$\\therefore OD=-m$，$OC=2$",
          "$\\therefore QF=\\dfrac{1}{2}OD=-\\dfrac{1}{2}m$，$DF=\\dfrac{1}{2}OC=1$（代入 $OD=-m$，$OC=2$）",
          "$\\because$ 点 $Q$ 在点 $D$ 的左上方，$\\therefore$ 点 $Q$ 的坐标为 $\\left(m-1,-\\dfrac{1}{2}m\\right)$"
        ],
        "why": "在坐标系里处理 $\\angle PCD=\\angle OCA$，最稳的办法就是给 $\\angle PCD$ 补出一个直角三角形 $\\triangle CDQ$ 去和 $\\triangle COA$ 相似，再向 $x$ 轴作垂线用“一线三垂直”算出点 $Q$ 的坐标。"
      },
      {
        "title": "（2）② 利用 $C$、$P$、$Q$ 三点共线求 $m$",
        "work": [
          "$\\because$ 点 $C(0,2)$、$P\\left(m,\\dfrac{3}{2}m+3\\right)$、$Q\\left(m-1,-\\dfrac{1}{2}m\\right)$ 在同一条直线 $CQ$ 上",
          "设直线 $CQ$ 的解析式为 $y=kx+2$（经过 $C(0,2)$，常数项为 $2$）",
          "把点 $P$ 代入得 $km+2=\\dfrac{3}{2}m+3$，$\\therefore k=\\dfrac{\\dfrac{3}{2}m+1}{m}$（$m<0$，故 $m\\ne0$）",
          "把点 $Q$ 代入得 $k(m-1)+2=-\\dfrac{1}{2}m$，$\\therefore k=\\dfrac{-\\dfrac{1}{2}m-2}{m-1}$（$m<0$，故 $m-1\\ne0$）",
          "$\\therefore\\dfrac{\\dfrac{3}{2}m+1}{m}=\\dfrac{-\\dfrac{1}{2}m-2}{m-1}$",
          "$(m-1)\\left(\\dfrac{3}{2}m+1\\right)=m\\left(-\\dfrac{1}{2}m-2\\right)$（交叉相乘）",
          "$\\dfrac{3}{2}m^2-\\dfrac{1}{2}m-1=-\\dfrac{1}{2}m^2-2m$（两边分别去括号、合并）",
          "$2m^2+\\dfrac{3}{2}m-1=0$（全部移到左边、合并）",
          "$4m^2+3m-2=0$（两边都乘 $2$）",
          "$m=\\dfrac{-3\\pm\\sqrt{3^2-4\\times4\\times(-2)}}{8}=\\dfrac{-3\\pm\\sqrt{41}}{8}$（求根公式）",
          "$\\because 6<\\sqrt{41}<7$，$\\therefore\\dfrac{-3+\\sqrt{41}}{8}>0$ 舍去；$-2<\\dfrac{-3-\\sqrt{41}}{8}<-\\dfrac{1}{2}$，符合题意",
          "$\\therefore m=\\dfrac{-3-\\sqrt{41}}{8}$"
        ],
        "why": "点 $C$、$P$、$Q$ 在同一条直线 $y=kx+2$ 上，分别代入 $P$ 和 $Q$ 求出同一个 $k$ 并令两个式子相等，就能列出关于 $m$ 的方程。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore m=\\dfrac{-3-\\sqrt{41}}{8}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 462.17\"><polygon points=\"238.59,112.07 324.37,112.07 238.59,369.4\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"252.11,91.78 324.37,112.07 252.11,369.4\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"22\" y1=\"369.4\" x2=\"408\" y2=\"369.4\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"324.37\" y1=\"440.17\" x2=\"324.37\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,369.4 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M324.37,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"43.87,443.05 46.07,435.71 48.26,428.45 50.46,421.26 52.65,414.14 54.85,407.1 57.05,400.14 59.24,393.25 61.44,386.43 63.63,379.69 65.83,373.03 68.02,366.44 70.22,359.93 72.41,353.49 74.61,347.12 76.8,340.83 79,334.61 81.19,328.47 83.39,322.41 85.59,316.42 87.78,310.5 89.98,304.66 92.17,298.9 94.37,293.21 96.56,287.59 98.76,282.05 100.95,276.58 103.15,271.19 105.34,265.88 107.54,260.63 109.73,255.47 111.93,250.38 114.13,245.36 116.32,240.42 118.52,235.55 120.71,230.76 122.91,226.04 125.1,221.4 127.3,216.83 129.49,212.34 131.69,207.92 133.88,203.58 136.08,199.31 138.27,195.12 140.47,191 142.67,186.96 144.86,182.99 147.06,179.1 149.25,175.28 151.45,171.54 153.64,167.87 155.84,164.28 158.03,160.76 160.23,157.32 162.42,153.95 164.62,150.66 166.81,147.44 169.01,144.29 171.21,141.22 173.4,138.23 175.6,135.31 177.79,132.47 179.99,129.7 182.18,127 184.38,124.39 186.57,121.84 188.77,119.37 190.96,116.98 193.16,114.66 195.35,112.41 197.55,110.24 199.74,108.15 201.94,106.13 204.14,104.18 206.33,102.31 208.53,100.52 210.72,98.8 212.92,97.15 215.11,95.58 217.31,94.09 219.5,92.67 221.7,91.32 223.89,90.05 226.09,88.85 228.28,87.73 230.48,86.69 232.68,85.72 234.87,84.82 237.07,84 239.26,83.25 241.46,82.58 243.65,81.99 245.85,81.46 248.04,81.02 250.24,80.65 252.43,80.35 254.63,80.13 256.82,79.98 259.02,79.91 261.22,79.91 263.41,79.99 265.61,80.14 267.8,80.37 270,80.67 272.19,81.05 274.39,81.5 276.58,82.03 278.78,82.63 280.97,83.31 283.17,84.06 285.36,84.89 287.56,85.79 289.76,86.77 291.95,87.82 294.15,88.94 296.34,90.15 298.54,91.42 300.73,92.77 302.93,94.2 305.12,95.7 307.32,97.28 309.51,98.93 311.71,100.65 313.9,102.46 316.1,104.33 318.3,106.28 320.49,108.31 322.69,110.41 324.88,112.58 327.08,114.83 329.27,117.16 331.47,119.56 333.66,122.03 335.86,124.58 338.05,127.21 340.25,129.91 342.44,132.68 344.64,135.53 346.84,138.46 349.03,141.46 351.23,144.53 353.42,147.68 355.62,150.91 357.81,154.21 360.01,157.58 362.2,161.03 364.4,164.55 366.59,168.15 368.79,171.83 370.98,175.57 373.18,179.4 375.37,183.3 377.57,187.27 379.77,191.32 381.96,195.44 384.16,199.64 386.35,203.91 388.55,208.26 390.74,212.68 392.94,217.18 395.13,221.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.03\" y1=\"79.9\" x2=\"67.03\" y2=\"369.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.59\" y1=\"112.07\" x2=\"324.37\" y2=\"112.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.59\" y1=\"112.07\" x2=\"238.59\" y2=\"369.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"324.37\" y1=\"112.07\" x2=\"238.59\" y2=\"369.4\" stroke=\"#e11d48\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.11\" y1=\"91.78\" x2=\"324.37\" y2=\"112.07\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.11\" y1=\"91.78\" x2=\"252.11\" y2=\"369.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"324.37\" y1=\"112.07\" x2=\"252.11\" y2=\"369.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"387.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"332.37\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"310.37\" y=\"385.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"247.59,112.07 247.59,121.07 238.59,121.07\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"315.7,109.63 313.27,118.3 321.93,120.73\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"67.03\" cy=\"369.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48\" y=\"362\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"324.37\" cy=\"112.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.37\" y=\"116.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"260.03\" cy=\"79.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.03\" y=\"71.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"238.59\" cy=\"112.07\" r=\"3\" fill=\"#e11d48\"/><text x=\"210.59\" y=\"117.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"238.59\" cy=\"369.4\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"218.59\" y=\"387.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"252.11\" cy=\"91.78\" r=\"3\" fill=\"#2563eb\"/><text x=\"230\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"252.11\" cy=\"369.4\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"254.11\" y=\"387.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（2）问①：线段 $MB$ 上使 $\\triangle PCD$ 为直角三角形的两个位置",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况二：$\\angle CP_1D_1=90^\\circ$，$P_1C\\parallel x$ 轴，$m=-\\dfrac{2}{3}$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况三：$\\angle P_2CD_2=90^\\circ$，$m=\\dfrac{3-\\sqrt{17}}{2}$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 348.09\"><polygon points=\"66.68,218.98 66.68,274.31 160.83,274.31\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"160.83,274.31 271.49,274.31 271.49,86.02\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"274.31\" x2=\"408\" y2=\"274.31\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"271.49\" y1=\"326.09\" x2=\"271.49\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,274.31 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M271.49,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"66.25,328.2 68.23,321.6 70.2,315.08 72.18,308.65 74.16,302.29 76.13,296.02 78.11,289.84 80.09,283.74 82.07,277.72 84.04,271.78 86.02,265.92 88,260.15 89.97,254.46 91.95,248.86 93.93,243.34 95.9,237.9 97.88,232.54 99.86,227.27 101.84,222.08 103.81,216.97 105.79,211.95 107.77,207.01 109.74,202.15 111.72,197.38 113.7,192.69 115.68,188.08 117.65,183.55 119.63,179.11 121.61,174.75 123.58,170.47 125.56,166.28 127.54,162.17 129.52,158.14 131.49,154.2 133.47,150.34 135.45,146.56 137.42,142.86 139.4,139.25 141.38,135.72 143.35,132.28 145.33,128.91 147.31,125.63 149.29,122.44 151.26,119.32 153.24,116.29 155.22,113.34 157.19,110.48 159.17,107.7 161.15,105 163.13,102.38 165.1,99.85 167.08,97.4 169.06,95.03 171.03,92.75 173.01,90.55 174.99,88.43 176.96,86.4 178.94,84.45 180.92,82.58 182.9,80.79 184.87,79.09 186.85,77.47 188.83,75.93 190.8,74.48 192.78,73.11 194.76,71.82 196.74,70.62 198.71,69.5 200.69,68.46 202.67,67.51 204.64,66.63 206.62,65.85 208.6,65.14 210.58,64.52 212.55,63.98 214.53,63.52 216.51,63.15 218.48,62.86 220.46,62.65 222.44,62.52 224.41,62.48 226.39,62.52 228.37,62.65 230.35,62.86 232.32,63.15 234.3,63.52 236.28,63.98 238.25,64.52 240.23,65.14 242.21,65.85 244.19,66.63 246.16,67.51 248.14,68.46 250.12,69.5 252.09,70.62 254.07,71.82 256.05,73.11 258.02,74.48 260,75.93 261.98,77.47 263.96,79.09 265.93,80.79 267.91,82.58 269.89,84.45 271.86,86.4 273.84,88.43 275.82,90.55 277.8,92.75 279.77,95.03 281.75,97.4 283.73,99.85 285.7,102.38 287.68,105 289.66,107.7 291.64,110.48 293.61,113.34 295.59,116.29 297.57,119.32 299.54,122.44 301.52,125.63 303.5,128.91 305.47,132.28 307.45,135.72 309.43,139.25 311.41,142.86 313.38,146.56 315.36,150.34 317.34,154.2 319.31,158.14 321.29,162.17 323.27,166.28 325.25,170.47 327.22,174.75 329.2,179.11 331.18,183.55 333.15,188.08 335.13,192.69 337.11,197.38 339.08,202.15 341.06,207.01 343.04,211.95 345.02,216.97 346.99,222.08 348.97,227.27 350.95,232.54 352.92,237.9 354.9,243.34 356.88,248.86 358.86,254.46 360.83,260.15 362.81,265.92 364.79,271.78 366.76,277.72 368.74,283.74 370.72,289.84 372.7,296.02 374.67,302.29 376.65,308.65 378.63,315.08 380.6,321.6 382.58,328.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.41\" y1=\"62.48\" x2=\"83.2\" y2=\"274.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.63\" y1=\"274.31\" x2=\"271.49\" y2=\"86.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.83\" y1=\"157.86\" x2=\"160.83\" y2=\"274.31\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"271.49\" y1=\"86.02\" x2=\"160.83\" y2=\"274.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"271.49\" y1=\"86.02\" x2=\"160.83\" y2=\"157.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.83\" y1=\"157.86\" x2=\"66.68\" y2=\"218.98\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.83\" y1=\"274.31\" x2=\"66.68\" y2=\"218.98\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.68\" y1=\"218.98\" x2=\"66.68\" y2=\"274.31\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"292.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"279.49\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"257.49\" y=\"290.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"153.07,269.75 157.63,261.99 165.39,266.55\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"66.68,266.31 74.68,266.31 74.68,274.31\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M258.31,108.44 A26,26 0 0,1 249.68,100.18\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M283.12,109.27 A26,26 0 0,1 271.49,112.02\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"365.63\" cy=\"274.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.63\" y=\"290.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"83.2\" cy=\"274.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.2\" y=\"291.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"271.49\" cy=\"86.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"278.49\" y=\"84.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"224.41\" cy=\"62.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.41\" y=\"53.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"160.83\" cy=\"274.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"156.83\" y=\"291.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"160.83\" cy=\"157.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.83\" y=\"151.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"66.68\" cy=\"218.98\" r=\"3\" fill=\"#e11d48\"/><text x=\"50.68\" y=\"212.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><circle cx=\"66.68\" cy=\"274.31\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"51.68\" y=\"291.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text></svg>",
        "caption": "第（2）问②：作 $DQ\\perp CD$ 与 $QF\\perp x$ 轴，构造一线三垂直求 $m$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $DQ\\perp CD$ 及 $CP$ 的延长线，交于点 $Q$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "辅助线 $QF\\perp x$ 轴与蓝色区域 $\\triangle QFD$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle DOC$，与 $\\triangle QFD$ 相似（一线三垂直）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角：$\\angle PCD=\\angle OCA$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没看清“$P$ 为线段 $MB$ 上的一个动点”，把点 $P$ 当成抛物线上的点设成 $(m,-m^2-m+2)$，导致整个第（2）问全错。",
      "第（2）问①漏掉检验范围 $-2<m\\le-\\dfrac{1}{2}$，把正根 $\\dfrac{3+\\sqrt{17}}{2}$ 也写进答案。"
    ],
    "summary": "二次函数动点综合题：先看清动点在线段上还是抛物线上并标出 $m$ 的范围；直角三角形按三个顶点分类讨论；等角问题作垂线配“一线三垂直”相似，再用三点共线列方程。"
  }
} };
