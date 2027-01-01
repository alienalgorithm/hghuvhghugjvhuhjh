/* 2024-2025学年济南外国语学校贯通班选拔数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-b-jiwai-guantong-2025"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "分式有意义的条件",
          "content": "分式 $\\dfrac{A}{B}$ 有意义的条件是分母 $B\\ne 0$，与分子 $A$ 是什么数无关。求分式中字母的取值范围时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{1}{x+1}$ 有意义",
          "m": "分式有意义就是分母不能等于 $0$，所以 $x+1\\ne 0$。",
          "at": [
            [
              1,
              "$\\because$ 分式 $\\dfrac{1}{x+1}$ 有意义"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 的取值范围",
          "m": "解出不等式 $x+1\\ne 0$，得到 $x$ 不能取的数。"
        }
      ],
      "idea": "让分母 $x+1$ 不等于 $0$，移项求出 $x$ 的取值范围。",
      "steps": [
        {
          "title": "由分母不为 $0$ 列式求解",
          "work": [
            "$\\because$ 分式 $\\dfrac{1}{x+1}$ 有意义",
            "$\\therefore x+1\\ne 0$（分式有意义的条件是分母不为 $0$）",
            "$\\therefore x\\ne -1$（两边都减 $1$）"
          ],
          "why": "在除法里除数不能是 $0$，分式的分母相当于除数，所以必须不等于 $0$。"
        }
      ],
      "end": [
        1,
        "$\\therefore x\\ne -1$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $x+1\\ne 0$ 里的 $+1$ 移到右边时忘了变号，写成了 $x\\ne 1$。当 $x=1$ 时，分母是 $1+1=2\\ne 0$，分式有意义。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "当 $x\\ne -1$ 时，分母 $x+1\\ne 0$，分式有意义。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$x\\ge -1$ 是二次根式 $\\sqrt{x+1}$ 有意义的条件。当 $x=-1$ 时分母为 $0$，分式无意义，且当 $x=-2$ 时分母为 $-1\\ne 0$，分式仍然有意义。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$x>-1$ 是 $\\dfrac{1}{\\sqrt{x+1}}$ 有意义的条件。分式 $\\dfrac{1}{x+1}$ 的分母可以是负数，只要不等于 $0$ 就可以。"
        }
      ],
      "pitfalls": [
        "把分式有意义和二次根式有意义混淆，多加了“大于”或“大于等于”的限制，错选 C 或 D。"
      ],
      "summary": "求分式有意义的条件：直接令分母 $\\ne 0$，解出字母不能取的值。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平面直角坐标系中点的平移规律",
          "content": "把点 $(x,y)$ 向右平移 $a$ 个单位长度，横坐标加 $a$，变为 $(x+a,y)$；向左平移则横坐标减 $a$。向上平移 $b$ 个单位长度，纵坐标加 $b$，变为 $(x,y+b)$；向下平移则纵坐标减 $b$。简称“右加左减，上加下减”。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(1,4)$",
          "m": "平移前点的横坐标是 $1$，纵坐标是 $4$。",
          "at": [
            [
              1,
              "点 $A(1,4)$"
            ]
          ]
        },
        {
          "q": "向右平移 $2$ 个单位长度",
          "m": "向右平移改横坐标，在原横坐标 $1$ 上加 $2$。",
          "at": [
            [
              1,
              "横坐标变为 $1+2=3$"
            ]
          ]
        },
        {
          "q": "向下平移 $1$ 个单位长度",
          "m": "向下平移改纵坐标，在原纵坐标 $4$ 上减 $1$。",
          "at": [
            [
              1,
              "纵坐标变为 $4-1=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "平移后所得点的坐标",
          "m": "把算出的新横坐标和新纵坐标写成一对坐标。"
        }
      ],
      "idea": "向右平移给横坐标加 $2$，向下平移给纵坐标减 $1$，分别算出来即可。",
      "steps": [
        {
          "title": "分别计算平移后的横、纵坐标",
          "work": [
            "点 $A(1,4)$ 向右平移 $2$ 个单位长度，横坐标变为 $1+2=3$（向右平移横坐标加）",
            "再向下平移 $1$ 个单位长度，纵坐标变为 $4-1=3$（向下平移纵坐标减）",
            "$\\therefore$ 平移后所得点的坐标为 $(3,3)$"
          ],
          "why": "左右平移只改变横坐标，上下平移只改变纵坐标，两次平移互不影响。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 平移后所得点的坐标为 $(3,3)$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "横坐标 $1+2=3$，纵坐标 $4-1=3$，坐标为 $(3,3)$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "横坐标 $1+2=3$ 算对了，但纵坐标没有按 $4-1=3$ 计算，而是直接把平移量 $1$ 当成了新纵坐标（或误减了 $3$）。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "横坐标把向右平移 $2$ 个单位错算成减 $2$（$1-2=-1$），纵坐标也没有按 $4-1=3$ 计算。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "纵坐标 $4-1=3$ 算对了，横坐标把向右平移 $2$ 个单位错算成向左减 $2$，得到 $1-2=-1$。"
        }
      ],
      "pitfalls": [
        "把“右加左减”记反，向右平移错减 $2$，会错选 D。"
      ],
      "summary": "点的坐标平移：横坐标看左右（右加左减），纵坐标看上下（上加下减）。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "菱形的性质",
          "content": "菱形的四条边都相等，两条对角线互相垂直且平分。已知菱形对角线的一半长求边长或周长时用。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方，即 $a^2+b^2=c^2$。在直角三角形里已知两边求第三边时用。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "四条边长度都相等，算出一条边 $AB$，再乘 $4$ 就是周长。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ]
          ]
        },
        {
          "q": "$A(2,0)$，$B(0,1)$",
          "m": "点 $A$ 在 $x$ 轴正半轴上得 $OA=2$，点 $B$ 在 $y$ 轴正半轴上得 $OB=1$。",
          "at": [
            [
              1,
              "$\\because A(2,0)$，$B(0,1)$"
            ]
          ]
        },
        {
          "q": "点 $C$，$D$ 在坐标轴上",
          "m": "菱形的两条对角线就在两条坐标轴上，交点是原点 $O$，所以 $\\angle AOB=90^\\circ$。",
          "at": [
            [
              1,
              "$\\angle AOB=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$ABCD$ 的周长",
          "m": "先求边长 $AB$，再乘 $4$。"
        }
      ],
      "idea": "由点 $A$、$B$ 的坐标读出 $OA$ 和 $OB$ 的长，在 $\\mathrm{Rt}\\triangle AOB$ 中用勾股定理求边长 $AB$，再乘 $4$ 得周长。",
      "steps": [
        {
          "title": "在 $\\mathrm{Rt}\\triangle AOB$ 中求边长 $AB$",
          "work": [
            "$\\because A(2,0)$，$B(0,1)$，点 $O$ 是坐标原点",
            "$\\therefore OA=2$，$OB=1$，$\\angle AOB=90^\\circ$（两条坐标轴互相垂直）",
            "$\\therefore AB=\\sqrt{OA^2+OB^2}=\\sqrt{2^2+1^2}=\\sqrt{4+1}=\\sqrt{5}$（勾股定理）"
          ],
          "why": "$OA$ 和 $OB$ 是直角边，$AB$ 是斜边，勾股定理能直接算出菱形的一条边长。"
        },
        {
          "title": "求菱形 $ABCD$ 的周长",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AB=BC=CD=DA=\\sqrt{5}$（菱形的四条边都相等）",
            "$\\therefore$ 菱形 $ABCD$ 的周长 $=4AB=4\\sqrt{5}$"
          ],
          "why": "四条边一样长，周长等于边长的 $4$ 倍。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 菱形 $ABCD$ 的周长 $=4AB=4\\sqrt{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\sqrt{5}$ 只是菱形一条边 $AB$ 的长度，忘记乘 $4$ 求周长。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "用勾股定理时把加法错算成减法，算成 $AB=\\sqrt{2^2-1^2}=\\sqrt{3}$，再乘 $4$ 得到 $4\\sqrt{3}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "一条边长是 $\\sqrt{5}$，四条边之和为 $4\\sqrt{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "算出 $AB^2=2^2+1^2=5$ 后忘记开平方，把 $5$ 当成边长，乘 $4$ 得到 $20$。"
        }
      ],
      "pitfalls": [
        "求出一条边长 $\\sqrt{5}$ 就直接选 A，漏掉了题目问的是“周长”。"
      ],
      "summary": "坐标系里的菱形求周长：由坐标轴交点读出两条半对角线的长，勾股定理算边长，再乘 $4$。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$），判别式 $\\Delta=b^2-4ac$。当 $\\Delta>0$ 时有两个不相等实数根；当 $\\Delta=0$ 时有两个相等实数根；当 $\\Delta<0$ 时没有实数根。已知根的个数求字母的值时用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-4x+k=0$",
          "m": "读出系数：$a=1$，$b=-4$，$c=k$。",
          "at": [
            [
              1,
              "在方程 $x^2-4x+k=0$ 中，$a=1$，$b=-4$，$c=k$"
            ]
          ]
        },
        {
          "q": "两个相等实数根",
          "m": "有两个相等实数根，说明判别式 $\\Delta=b^2-4ac=0$。",
          "at": [
            [
              1,
              "$\\therefore\\Delta=b^2-4ac=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "把 $a$、$b$、$c$ 代入 $\\Delta=0$，解方程求出 $k$。"
        }
      ],
      "idea": "写出 $a$、$b$、$c$，由两个相等实数根令判别式 $\\Delta=0$，解关于 $k$ 的方程。",
      "steps": [
        {
          "title": "由判别式等于 $0$ 列方程求 $k$",
          "work": [
            "在方程 $x^2-4x+k=0$ 中，$a=1$，$b=-4$，$c=k$",
            "$\\because$ 方程有两个相等实数根",
            "$\\therefore\\Delta=b^2-4ac=0$（一元二次方程有两个相等实数根时判别式等于 $0$）",
            "$(-4)^2-4\\times1\\times k=0$（代入 $a=1$，$b=-4$，$c=k$）",
            "$16-4k=0$",
            "$-4k=-16$（移项）",
            "$k=4$（两边都除以 $-4$）"
          ],
          "why": "题目只告诉了实数根的个数，判别式 $\\Delta$ 是把根的个数和系数联系起来的唯一桥梁。"
        }
      ],
      "end": [
        1,
        "$k=4$"
      ],
      "check": "把 $k=4$ 代回方程得 $x^2-4x+4=0$，即 $(x-2)^2=0$，解得 $x_1=x_2=2$，确实有两个相等实数根。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $k=-1$ 代入得 $\\Delta=16-4\\times(-1)=20>0$，方程有两个不相等实数根。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $k=1$ 代入得 $\\Delta=16-4\\times1=12>0$，方程有两个不相等实数根。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $(-4)^2$ 错算成 $-16$，列出 $-16-4k=0$ 才会解出 $k=-4$。把 $k=-4$ 代入得 $\\Delta=32>0$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "把 $k=4$ 代入得 $\\Delta=16-4\\times4=0$，方程有两个相等实数根。"
        }
      ],
      "pitfalls": [
        "计算 $(-4)^2$ 时丢掉括号算成 $-4^2=-16$，会错算出 $k=-4$ 而错选 C。"
      ],
      "summary": "看到一元二次方程“有两个相等实数根”，立刻列出 $b^2-4ac=0$ 求解。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似多边形的判定",
          "content": "如果两个边数相同的多边形，各角分别相等，且各边成比例，那么这两个多边形相似。在网格里判断两个图形是否相似，看横、纵两个方向是否按相同的倍数同时放大或缩小。"
        }
      ],
      "keys": [
        {
          "q": "各个小正方形的边长均为 $1$",
          "m": "可以直接数格子算出每个阴影图形的宽、高以及每条斜边的长度。",
          "at": [
            [
              1,
              "图甲：总宽占 $4$ 格、总高占 $2$ 格"
            ]
          ]
        },
        {
          "q": "阴影部分图形分别记作甲、乙、丙、丁",
          "m": "逐一读出甲、乙、丙、丁四个图形的横向和纵向格数。",
          "at": [
            [
              1,
              "图丁：总宽占 $8$ 格、总高占 $4$ 格"
            ]
          ]
        },
        {
          "goal": true,
          "q": "是相似形的",
          "m": "找出横向和纵向同时按相同倍数缩放的两个图形。"
        }
      ],
      "idea": "分别数出甲、乙、丙、丁的总宽度、总高度和各条边的水平与竖直格数，找出横、纵方向按同一倍数放大的两个图形。",
      "steps": [
        {
          "title": "读取四个图形的横、纵格数与各边长",
          "work": [
            "图甲：总宽占 $4$ 格、总高占 $2$ 格；上方两条斜边各占横 $2$ 格纵 $1$ 格，长为 $\\sqrt{2^2+1^2}=\\sqrt{5}$；下方四条斜边各占横 $1$ 格纵 $1$ 格，长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$",
            "图乙：总宽占 $8$ 格、总高占 $2$ 格；上方两条斜边各占横 $4$ 格纵 $1$ 格，长为 $\\sqrt{4^2+1^2}=\\sqrt{17}$；下方四条斜边各占横 $2$ 格纵 $1$ 格，长为 $\\sqrt{2^2+1^2}=\\sqrt{5}$",
            "图丙：总宽占 $4$ 格、总高占 $4$ 格；上方两条斜边各占横 $2$ 格纵 $2$ 格，长为 $\\sqrt{2^2+2^2}=2\\sqrt{2}$；下方四条斜边各占横 $1$ 格纵 $2$ 格，长为 $\\sqrt{1^2+2^2}=\\sqrt{5}$",
            "图丁：总宽占 $8$ 格、总高占 $4$ 格；上方两条斜边各占横 $4$ 格纵 $2$ 格，长为 $\\sqrt{4^2+2^2}=2\\sqrt{5}$；下方四条斜边各占横 $2$ 格纵 $2$ 格，长为 $\\sqrt{2^2+2^2}=2\\sqrt{2}$"
          ],
          "why": "两个网格图形是否相似，不能靠眼睛猜，必须数格子算清每条边的水平和竖直跨度。"
        },
        {
          "title": "比较对应边的比和对应角",
          "work": [
            "图丁中每个顶点相对于所在网格左下角的水平格数和竖直格数，都恰好是图甲对应顶点的 $2$ 倍",
            "$\\therefore$ 图丁与图甲的各条对应边之比都是 $\\dfrac{2\\sqrt{5}}{\\sqrt{5}}=\\dfrac{2\\sqrt{2}}{\\sqrt{2}}=2$，且每条斜边的倾斜方向完全相同，各对应角都相等",
            "$\\therefore$ 甲和丁是相似形"
          ],
          "why": "只有横、纵两个方向同时乘 $2$，才不会把图形拉扁或拉瘦，对应角才保持相等、对应边才成比例。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 甲和丁是相似形"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "图乙相比图甲只把横向拉长到 $2$ 倍（宽 $4\\to8$），纵向仍是 $2$ 格没变。上方斜边比是 $\\sqrt{17}:\\sqrt{5}$，下方斜边比是 $\\sqrt{5}:\\sqrt{2}$，比例不相等，且内角变扁了。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "图乙与图丁总宽都是 $8$ 格，但图乙总高 $2$ 格、图丁总高 $4$ 格，只在纵向差 $2$ 倍，对应边不成比例，不是相似形。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "图丙相比图甲只把纵向拉长到 $2$ 倍（高 $2\\to4$），横向仍是 $4$ 格没变。上方斜边比是 $2\\sqrt{2}:\\sqrt{5}$，下方斜边比是 $\\sqrt{5}:\\sqrt{2}$，比例不相等，且内角变尖了。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "图丁的横向格数和纵向格数都是图甲的 $2$ 倍，各对应角相等，各对应边之比都是 $2:1$。"
        }
      ],
      "pitfalls": [
        "只看形状大致像箭头就凭感觉选，没检查横向和纵向的放大倍数是否一致。"
      ],
      "summary": "网格里找相似多边形：数出每个图形的总宽、总高和每段斜边的横纵格数，横、纵放大倍数完全一样的才相似。"
    },
    "6": {
      "answer": "B",
      "knowledge": [
        {
          "name": "平均增长率模型",
          "content": "如果起始量是 $a$，平均每次的增长率是 $x$，那么经过 $1$ 次增长后是 $a(1+x)$，经过 $2$ 次增长后是 $a(1+x)^2$。如果题目给的是几个月合起来的“总产值”，就要把每个月的产值全部相加。"
        }
      ],
      "keys": [
        {
          "q": "一月份工业产值达 $50$ 亿元",
          "m": "$50$ 亿元是增长前的起始量。",
          "at": [
            [
              1,
              "一月份产值为 $50$ 亿元"
            ]
          ]
        },
        {
          "q": "平均每月的增长率为 $x$",
          "m": "二月份比一月份增长一次，是 $50(1+x)$；三月份比二月份再增长一次，是 $50(1+x)^2$。",
          "at": [
            [
              1,
              "二月份产值为 $50(1+x)$ 亿元"
            ],
            [
              1,
              "三月份产值为 $50(1+x)^2$ 亿元"
            ]
          ]
        },
        {
          "q": "第一季度总产值为 $175$ 亿元",
          "m": "第一季度包含一月、二月、三月三个月，要三个月相加等于 $175$，不是只有三月份等于 $175$。",
          "at": [
            [
              2,
              "一月份产值 $+$ 二月份产值 $+$ 三月份产值 $=175$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "可列方程为",
          "m": "把三个月产值的代数式相加，令总和等于 $175$。"
        }
      ],
      "idea": "分别写出二月、三月的产值，再把一月、二月、三月三个月的产值相加等于 $175$。",
      "steps": [
        {
          "title": "用 $x$ 表示三个月的产值",
          "work": [
            "一月份产值为 $50$ 亿元",
            "二月份产值为 $50(1+x)$ 亿元（在一月份基础上增长一次）",
            "三月份产值为 $50(1+x)^2$ 亿元（在二月份基础上再增长一次）"
          ],
          "why": "增长率是按上一个月作为基数计算的，二月乘一个 $(1+x)$，三月再乘一个 $(1+x)$。"
        },
        {
          "title": "根据第一季度总产值列方程",
          "work": [
            "第一季度包括一月、二月、三月，相等关系为：一月份产值 $+$ 二月份产值 $+$ 三月份产值 $=175$",
            "$\\therefore 50+50(1+x)+50(1+x)^2=175$"
          ],
          "why": "“总产值”要把三个月的产值合在一起。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore 50+50(1+x)+50(1+x)^2=175$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$50(1+x)^2$ 只是三月份一个月的产值，把“第一季度总产值”误当成了“三月份产值”。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "把一月 $50$、二月 $50(1+x)$、三月 $50(1+x)^2$ 三个月的产值相加等于 $175$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "只加了二月份和三月份，漏加了一月份的 $50$ 亿元。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只加了一月份和三月份，漏加了二月份的 $50(1+x)$ 亿元。"
        }
      ],
      "pitfalls": [
        "没看清“第一季度总产值”，以为 $175$ 亿元只是三月份的产值，直接套公式错选 A。"
      ],
      "summary": "增长率应用题先看清等号右边是“最后一次的量”还是“几次的总和”：总和必须把每一项都加起来。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "等腰直角三角形的勾股定理",
          "content": "直角边长为 $a$ 的等腰直角三角形，斜边的平方等于 $a^2+a^2=2a^2$。求等腰直角三角形斜边的平方时用。"
        },
        {
          "name": "平方差公式",
          "content": "$a^2-b^2=(a+b)(a-b)$。已知两数的和 $a+b$ 与差 $a-b$，求平方差时用，不用先分别求出 $a$ 和 $b$。"
        }
      ],
      "keys": [
        {
          "q": "$AC=BC$，$DC=EC$，$\\angle ACB=\\angle DCE=90^\\circ$",
          "m": "$\\triangle ABC$ 和 $\\triangle CDE$ 都是等腰直角三角形，设 $AC=BC=a$、$DC=EC=b$，就能用 $a$、$b$ 表示斜边平方。",
          "at": [
            [
              1,
              "设 $AC=BC=a$，$DC=EC=b$"
            ],
            [
              2,
              "$\\therefore AB^2=AC^2+BC^2=a^2+a^2=2a^2$"
            ]
          ]
        },
        {
          "q": "点 $C$ 在线段 $BD$ 上，点 $E$ 在线段 $AC$ 上",
          "src": "题图",
          "m": "从题图看出 $BD$ 是 $BC$ 与 $CD$ 的和，$AE$ 是 $AC$ 与 $EC$ 的差。",
          "at": [
            [
              1,
              "点 $C$ 在线段 $BD$ 上，点 $E$ 在线段 $AC$ 上"
            ]
          ]
        },
        {
          "q": "$BD=8$，$AE=3$",
          "m": "直接给出 $a+b=8$ 和 $a-b=3$，刚好凑出平方差公式需要的和与差。",
          "at": [
            [
              1,
              "$\\therefore BD=BC+DC=a+b=8$"
            ],
            [
              1,
              "$AE=AC-EC=a-b=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AB^2-DE^2$ 的值",
          "m": "把 $AB^2-DE^2$ 写成 $2(a^2-b^2)$，再套平方差公式整体代入。"
        }
      ],
      "idea": "设两个等腰直角三角形的直角边分别为 $a$ 和 $b$，由 $BD$ 和 $AE$ 得到 $a+b$ 与 $a-b$，用勾股定理和平方差公式整体代入求 $AB^2-DE^2$。",
      "steps": [
        {
          "title": "设直角边长，写出 $a+b$ 与 $a-b$",
          "work": [
            "设 $AC=BC=a$，$DC=EC=b$（$a>b>0$）",
            "由题图知点 $C$ 在线段 $BD$ 上，点 $E$ 在线段 $AC$ 上",
            "$\\therefore BD=BC+DC=a+b=8$",
            "$AE=AC-EC=a-b=3$"
          ],
          "why": "$BD$ 和 $AE$ 正好分别是两条直角边的和与差，设出 $a$、$b$ 后数量关系一眼看清。"
        },
        {
          "title": "用勾股定理和平方差公式求 $AB^2-DE^2$",
          "work": [
            "$\\because\\angle ACB=90^\\circ$，$\\angle DCE=90^\\circ$",
            "$\\therefore AB^2=AC^2+BC^2=a^2+a^2=2a^2$（勾股定理）",
            "$DE^2=DC^2+EC^2=b^2+b^2=2b^2$（勾股定理）",
            "$\\therefore AB^2-DE^2=2a^2-2b^2$",
            "$=2(a^2-b^2)$（提取公因式 $2$）",
            "$=2(a+b)(a-b)$（平方差公式）",
            "$=2\\times8\\times3=48$（代入 $a+b=8$，$a-b=3$）"
          ],
          "why": "把斜边的平方换回直角边的平方后，出现了 $a^2-b^2$，正好能用已知的 $a+b$ 和 $a-b$ 整体代入。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$=2\\times8\\times3=48$"
      ],
      "check": "也可以先解出 $a$、$b$ 验算：由 $a+b=8$ 和 $a-b=3$ 相加得 $2a=11$，$a=5.5$，$b=2.5$；$AB^2=2\\times5.5^2=60.5$，$DE^2=2\\times2.5^2=12.5$，$60.5-12.5=48$，结果一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$20$ 既不是 $a^2-b^2=24$，也不是 $2(a^2-b^2)=48$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "忘记等腰直角三角形斜边的平方等于直角边平方的 $2$ 倍，漏乘了 $2$，算成 $8\\times3=24$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$AB^2-DE^2=2(a+b)(a-b)=2\\times8\\times3=48$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "多乘了一个 $2$，把系数 $2$ 错当成了 $4$，算成 $4\\times8\\times3=96$。"
        }
      ],
      "pitfalls": [
        "把 $AB^2$ 错写成 $a^2$ 而漏掉系数 $2$，直接算 $8\\times3=24$，会错选 B。"
      ],
      "summary": "已知两数之和与两数之差求平方差：把目标式化成 $k(a^2-b^2)=k(a+b)(a-b)$，整体代入最省事。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "白银矩形与比例计算",
          "content": "一个长方形对折后得到的半个长方形与原长方形的长宽比相等，设原长方形长为 $L$、宽为 $W$，由 $\\dfrac{L}{W}=\\dfrac{W}{\\frac{L}{2}}$ 得 $\\dfrac{L}{W}=\\sqrt{2}$。"
        },
        {
          "name": "勾股定理与分母有理化",
          "content": "已知菱形的边长与高，作高构造直角三角形，用勾股定理可以算出两条对角线的长。分母含有 $a-\\sqrt{b}$ 时，分子分母同乘 $a+\\sqrt{b}$ 化去分母中的根号。"
        }
      ],
      "keys": [
        {
          "q": "A4 纸，对折后得到两个全等的 A5 纸",
          "m": "A4 纸对折后，A5 纸的长等于 A4 纸的宽，A5 纸的宽等于 A4 纸长的一半。",
          "at": [
            [
              1,
              "对折后所得 A5 纸的长为 $W$，宽为 $\\dfrac{L}{2}$"
            ]
          ]
        },
        {
          "q": "长与宽的比都等于白银比",
          "m": "列出 $\\dfrac{L}{W}=\\dfrac{W}{\\frac{L}{2}}$，可以算出白银比是 $\\sqrt{2}$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{L}{W}=\\dfrac{W}{\\frac{L}{2}}$"
            ]
          ]
        },
        {
          "q": "菱形的边长与高之比为白银比",
          "m": "设白银菱形的高为 $1$，则边长为 $\\sqrt{2}$，再用勾股定理算出菱形的长、短对角线。",
          "at": [
            [
              2,
              "设白银菱形 $ABCD$ 的高 $BE=1$，则边长 $AB=AD=\\sqrt{2}$"
            ]
          ]
        },
        {
          "q": "图 3 矩形地毯纵、横方向各拼了 $2$ 个白银菱形",
          "src": "题图",
          "m": "矩形地毯的长等于 $2$ 条长对角线（$2AC$），宽等于 $2$ 条短对角线（$2BD$），所以地毯长宽比等于单个白银菱形的长、短对角线之比。",
          "at": [
            [
              3,
              "矩形地毯的长由 $2$ 条长对角线拼成（为 $2AC$），宽由 $2$ 条短对角线拼成（为 $2BD$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这个矩形地毯的长宽比",
          "m": "先算出白银菱形的长、短对角线之比，再求矩形地毯的长宽比 $\\dfrac{2AC}{2BD}$。"
        }
      ],
      "idea": "先由 A4 纸对折成 A5 纸算出白银比等于 $\\sqrt{2}$；再设白银菱形高为 $1$、边长为 $\\sqrt{2}$，作高用勾股定理求出长、短两条对角线的比，即得图 3 中矩形地毯的长宽比。",
      "steps": [
        {
          "title": "由 A4 纸与 A5 纸求出白银比",
          "work": [
            "设 A4 纸的长为 $L$，宽为 $W$（$L>W>0$），对折后所得 A5 纸的长为 $W$，宽为 $\\dfrac{L}{2}$",
            "$\\because$ A4 纸与 A5 纸的长宽比都等于白银比",
            "$\\therefore\\dfrac{L}{W}=\\dfrac{W}{\\frac{L}{2}}$",
            "$\\dfrac{L^2}{2}=W^2$（交叉相乘）",
            "$\\dfrac{L^2}{W^2}=2$（两边同乘 $2$ 再除以 $W^2$）",
            "$\\because\\dfrac{L}{W}>0$，$\\therefore\\dfrac{L}{W}=\\sqrt{2}$，即白银比为 $\\sqrt{2}$"
          ],
          "why": "题目没有直接告诉白银比是多少，必须先用 A4 纸对折成 A5 纸的关系把白银比算出来。"
        },
        {
          "title": "在白银菱形中作高，求两条对角线的平方",
          "work": [
            "画白银菱形 $ABCD$，过点 $B$ 作 $BE\\perp AD$ 于点 $E$，过点 $C$ 作 $CF\\perp AD$ 交 $AD$ 延长线于点 $F$（图中红色虚线）",
            "设白银菱形 $ABCD$ 的高 $BE=1$，则边长 $AB=AD=\\sqrt{2}$（边长与高之比为白银比 $\\sqrt{2}$）",
            "在 $\\mathrm{Rt}\\triangle ABE$ 中，$AE=\\sqrt{AB^2-BE^2}=\\sqrt{(\\sqrt{2})^2-1^2}=1$（勾股定理）",
            "$\\therefore AE=BE=1$，$\\triangle ABE$ 是等腰直角三角形（图中淡橙色三角形，锐角 $\\angle BAE=45^\\circ$），$ED=AD-AE=\\sqrt{2}-1$",
            "在 $\\mathrm{Rt}\\triangle BED$ 中，短对角线 $BD$（图中绿色虚线）满足 $BD^2=BE^2+ED^2=1^2+(\\sqrt{2}-1)^2=1+2-2\\sqrt{2}+1=4-2\\sqrt{2}$（勾股定理）",
            "$\\because$ 四边形 $ABCD$ 是菱形，$\\therefore BC\\parallel AD$，$BC=AD=\\sqrt{2}$（菱形的对边平行且相等）",
            "$\\because BC\\parallel AD$，$BE\\perp AD$，$CF\\perp AD$，$\\therefore$ 四边形 $BCFE$ 是矩形（有三个角是直角的四边形是矩形），$CF=BE=1$，$EF=BC=\\sqrt{2}$",
            "$\\therefore DF=EF-ED=\\sqrt{2}-(\\sqrt{2}-1)=1$，$AF=AD+DF=\\sqrt{2}+1$",
            "在 $\\mathrm{Rt}\\triangle AFC$（图中淡蓝色三角形）中，长对角线 $AC$（图中蓝色虚线）满足 $AC^2=AF^2+CF^2=(\\sqrt{2}+1)^2+1^2=2+2\\sqrt{2}+1+1=4+2\\sqrt{2}$（勾股定理）"
          ],
          "why": "只求长、短对角线的比，可以把高设为 $1$ 来简化计算；作出两条高就能把两条斜对角线放进直角三角形里。"
        },
        {
          "title": "求长、短对角线之比，得出矩形地毯长宽比",
          "work": [
            "$\\dfrac{AC^2}{BD^2}=\\dfrac{4+2\\sqrt{2}}{4-2\\sqrt{2}}=\\dfrac{2+\\sqrt{2}}{2-\\sqrt{2}}$（分子分母同除以 $2$）",
            "$=\\dfrac{(2+\\sqrt{2})^2}{(2-\\sqrt{2})(2+\\sqrt{2})}=\\dfrac{4+4\\sqrt{2}+2}{4-2}=\\dfrac{6+4\\sqrt{2}}{2}=3+2\\sqrt{2}$（分母有理化）",
            "$\\because(\\sqrt{2}+1)^2=2+2\\sqrt{2}+1=3+2\\sqrt{2}$，且 $\\dfrac{AC}{BD}>0$",
            "$\\therefore\\dfrac{AC}{BD}=\\sqrt{2}+1$",
            "由题图中的图 3 可知，矩形地毯的长由 $2$ 条长对角线拼成（为 $2AC$），宽由 $2$ 条短对角线拼成（为 $2BD$）",
            "$\\therefore$ 矩形地毯的长宽比为 $\\dfrac{2AC}{2BD}=\\dfrac{AC}{BD}=\\sqrt{2}+1$"
          ],
          "why": "先算平方比再开平方，可以把 $3+2\\sqrt{2}$ 写成完全平方 $(\\sqrt{2}+1)^2$，避免二重根号。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 矩形地毯的长宽比为 $\\dfrac{2AC}{2BD}=\\dfrac{AC}{BD}=\\sqrt{2}+1$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\sqrt{2}$ 是白银比（即白银菱形的边长与高之比），不是白银菱形长、短对角线之比。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "白银菱形的长对角线与短对角线之比为 $\\sqrt{2}+1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\sqrt{5}-1$ 与黄金分割比 $\\dfrac{\\sqrt{5}-1}{2}$ 相关，本题用的是白银比 $\\sqrt{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\sqrt{5}$ 也来自黄金分割相关的无理数，不是由 $\\sqrt{2}$ 算出的结果。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 263.81\"><polygon points=\"66.07,186.29 180.56,186.29 180.56,71.8\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"66.07,186.29 342.48,186.29 342.48,71.8\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"66.07,186.29 180.56,71.8 342.48,71.8 227.99,186.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"227.99\" y1=\"186.29\" x2=\"342.48\" y2=\"186.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180.56\" y1=\"71.8\" x2=\"180.56\" y2=\"186.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"342.48\" y1=\"71.8\" x2=\"342.48\" y2=\"186.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.07\" y1=\"186.29\" x2=\"342.48\" y2=\"71.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180.56\" y1=\"71.8\" x2=\"227.99\" y2=\"186.29\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"180.56,177.29 171.56,177.29 171.56,186.29\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"342.48,177.29 333.48,177.29 333.48,186.29\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M83.04,169.32 A24,24 0 0,1 90.07,186.29\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"66.07\" cy=\"186.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.07\" y=\"198.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"180.56\" cy=\"71.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166.56\" y=\"63.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"342.48\" cy=\"71.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"350.48\" y=\"65.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"227.99\" cy=\"186.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"223.99\" y=\"206.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"180.56\" cy=\"186.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"176.56\" y=\"206.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"342.48\" cy=\"186.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"348.48\" y=\"202.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"114.16\" y=\"115.30\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">√2</text><text x=\"165.68\" y=\"103.85\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">1</text><text x=\"358.51\" y=\"129.04\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">1</text><text x=\"123.32\" y=\"206.90\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\" text-anchor=\"middle\">1</text><text x=\"285.23\" y=\"206.90\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">1</text></svg>",
          "caption": "设白银菱形 $ABCD$ 的边长为 $\\sqrt{2}$、高为 $1$，用勾股定理求对角线之比",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "高 $BE$、$CF$ 与延长线 $DF$（长度均为 $1$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "长对角线 $AC$ 及淡蓝色 $\\mathrm{Rt}\\triangle AFC$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "短对角线 $BD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角 $\\triangle ABE$ 与 $45^\\circ$ 锐角"
            }
          ]
        }
      ],
      "pitfalls": [
        "算出白银比是 $\\sqrt{2}$ 就直接选 A，忘记还要继续求白银菱形两条对角线的比。"
      ],
      "summary": "新概念几何题：先按文字定义算出基本比例（白银比 $\\sqrt{2}$），再设简单边长构造直角三角形求目标比值。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "分式的化简与规律归纳",
          "content": "繁分式化简时，分子和分母同时乘以分母里的最简公分母，可以一步消去小分母。规律题至少算出前 $3$ 项，确认规律是每次翻倍还是每次加常数。"
        },
        {
          "name": "分式的分离常数法",
          "content": "把分子写成与分母成倍数的形式再拆开，如 $\\dfrac{32x+1}{4x+1}=\\dfrac{8(4x+1)-7}{4x+1}=8-\\dfrac{7}{4x+1}$，分子变成常数后，就能通过找常数因数判断分式何时为整数。"
        }
      ],
      "keys": [
        {
          "q": "第三次操作将 $\\frac{x}{4x+1}$ 作为新的 $x$ 代入 $F_2$ 中",
          "m": "$F_1$、$F_2$、$F_3$ 是用来标记第 $1$ 次、第 $2$ 次、第 $3$ 次操作后所得新式子的记号；代入对象是 $F_2$，不是最初的 $\\dfrac{x}{x+1}$。",
          "at": [
            [
              1,
              "把 $\\dfrac{x}{4x+1}$ 替换 $F_2=\\dfrac{x}{4x+1}$ 中的 $x$"
            ]
          ]
        },
        {
          "q": "若 $\\frac{1}{2}<x<1$",
          "m": "正数取倒数不等号方向改变，由 $\\dfrac{1}{2}<x<1$ 可以推出 $1<\\dfrac{1}{x}<2$。",
          "at": [
            [
              2,
              "$\\because\\dfrac{1}{2}<x<1$"
            ]
          ]
        },
        {
          "q": "不存在整数 $x$ 使得 $\\frac{F_2}{F_5}$ 的值为负整数",
          "m": "要检验有没有满足条件的整数 $x$，同时注意使分母 $F_5=0$ 的 $x=0$ 不能取。",
          "at": [
            [
              3,
              "$\\because$ 分母 $F_5=\\dfrac{x}{32x+1}\\ne 0$，$\\therefore x\\ne 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "结论中正确的有",
          "m": "把①②③逐一判断对错，再数正确的个数。"
        }
      ],
      "idea": "先严格按操作规则算出 $F_3$ 并找出 $F_n$ 的规律，判断①；再把 $\\dfrac{1}{F_n}$ 拆成 $2^n+\\dfrac{1}{x}$ 判断②；最后化简 $\\dfrac{F_2}{F_5}$ 并分离常数判断③。",
      "steps": [
        {
          "title": "计算 $F_3$ 并总结 $F_n$ 的规律，判断①",
          "work": [
            "把 $\\dfrac{x}{4x+1}$ 替换 $F_2=\\dfrac{x}{4x+1}$ 中的 $x$，得",
            "$F_3=\\dfrac{\\dfrac{x}{4x+1}}{4\\times\\dfrac{x}{4x+1}+1}$",
            "$=\\dfrac{x}{4x+(4x+1)}$（分子分母同乘 $4x+1$）",
            "$=\\dfrac{x}{8x+1}$",
            "$\\because F_3=\\dfrac{x}{8x+1}\\ne\\dfrac{x}{6x+1}$，$\\therefore$ 结论①错误",
            "观察 $F_1=\\dfrac{x}{2x+1}$，$F_2=\\dfrac{x}{4x+1}$，$F_3=\\dfrac{x}{8x+1}$，每次操作把 $F_n$ 代入自身，分母中 $x$ 的系数翻倍",
            "$\\therefore F_n=\\dfrac{x}{2^n x+1}$（由此得 $F_4=\\dfrac{x}{16x+1}$，$F_5=\\dfrac{x}{32x+1}$，$F_6=\\dfrac{x}{64x+1}$）"
          ],
          "why": "只看 $2$ 和 $4$ 容易误以为下一个是 $6$，动手算一遍 $F_3$ 就能发现分母系数是 $2$、$4$、$8$ 每次翻倍。"
        },
        {
          "title": "化简倒数和并估计范围，判断②",
          "work": [
            "$\\dfrac{1}{F_2}=\\dfrac{4x+1}{x}=4+\\dfrac{1}{x}$，$\\dfrac{1}{F_4}=\\dfrac{16x+1}{x}=16+\\dfrac{1}{x}$，$\\dfrac{1}{F_6}=\\dfrac{64x+1}{x}=64+\\dfrac{1}{x}$",
            "$\\therefore\\dfrac{1}{F_2}+\\dfrac{1}{F_4}+\\dfrac{1}{F_6}=4+16+64+\\dfrac{3}{x}=84+\\dfrac{3}{x}$",
            "$\\because\\dfrac{1}{2}<x<1$",
            "$\\therefore 1<\\dfrac{1}{x}<2$（都是正数，取倒数不等号改变方向）",
            "$\\therefore 3<\\dfrac{3}{x}<6$（不等式两边同乘正数 $3$）",
            "$\\therefore 87<84+\\dfrac{3}{x}<90$（不等式两边同加 $84$）",
            "$\\therefore$ 结论②正确"
          ],
          "why": "求倒数后分子变成两项之和、分母只有单项 $x$，拆开后常数和 $\\dfrac{1}{x}$ 分离开，范围一目了然。"
        },
        {
          "title": "化简 $\\dfrac{F_2}{F_5}$ 并分离常数，判断③",
          "work": [
            "$\\because$ 分母 $F_5=\\dfrac{x}{32x+1}\\ne 0$，$\\therefore x\\ne 0$",
            "$\\dfrac{F_2}{F_5}=\\dfrac{x}{4x+1}\\div\\dfrac{x}{32x+1}=\\dfrac{x}{4x+1}\\times\\dfrac{32x+1}{x}=\\dfrac{32x+1}{4x+1}$",
            "$=\\dfrac{8(4x+1)-7}{4x+1}=8-\\dfrac{7}{4x+1}$（分离常数）",
            "要使 $8-\\dfrac{7}{4x+1}$ 是整数，整数 $4x+1$ 必须是 $7$ 的因数，即 $4x+1$ 只能等于 $1$，$-1$，$7$，$-7$",
            "若 $4x+1=1$，得 $x=0$（使分母 $F_5=0$，舍去）；若 $4x+1=-1$，得 $x=-\\dfrac{1}{2}$（不是整数）；若 $4x+1=7$，得 $x=\\dfrac{3}{2}$（不是整数）",
            "若 $4x+1=-7$，得 $x=-2$（是整数），代入得 $8-\\dfrac{7}{-7}=8+1=9$，是正整数，不是负整数",
            "$\\therefore$ 不存在整数 $x$ 使得 $\\dfrac{F_2}{F_5}$ 的值为负整数，结论③正确",
            "综上，正确的结论是②③，共 $2$ 个"
          ],
          "why": "分离常数后，只要把 $7$ 的四个整数因数全部试完，就能确定所有使分式为整数的整数 $x$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "综上，正确的结论是②③，共 $2$ 个"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "②和③都是正确的，不是 $0$ 个。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏判了②或③。例如按错误规律 $F_n=\\dfrac{x}{2nx+1}$ 算②，会算成 $4+8+12+\\dfrac{3}{x}=24+\\dfrac{3}{x}$，从而误判②错。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "①错误，②和③都正确，共有 $2$ 个正确结论。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把分母系数 $2$、$4$ 误当成每次加 $2$ 的规律，错以为 $F_3=\\dfrac{x}{6x+1}$ 正确，就会多算一个①。"
        }
      ],
      "pitfalls": [
        "没实际计算 $F_3$ 就猜 $2$、$4$ 后是 $6$，导致错判①正确。",
        "在③中忘记排除使分母为 $0$ 的 $x=0$，或者忘了检查 $x=-2$ 时结果是正整数 $9$ 而非负整数。"
      ],
      "summary": "分式迭代规律题：一定要亲手算到第 $3$ 项确认规律，判断分式取整数值时先分离常数再列举分子的因数。"
    },
    "10": {
      "answer": "B",
      "knowledge": [
        {
          "name": "正方形的对称性与角平分线性质",
          "content": "正方形的对角线平分一组对角（每个角都是 $45^\\circ$），角平分线上的点到角两边的距离相等。点在正方形对角线上时，向两条邻边作垂线可得到相等线段和全等三角形。"
        },
        {
          "name": "全等三角形的判定（SAS、ASA）与等腰三角形性质",
          "content": "两边及其夹角分别相等的两个三角形全等（SAS）；两角及其夹边分别相等的两个三角形全等（ASA）。等腰三角形的两个底角相等，顶角等于 $180^\\circ$ 减去底角的 $2$ 倍。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$ 中，点 $E$ 是 $AC$ 上一点",
          "m": "$AD=AB$，$\\angle DAE=\\angle BAE=45^\\circ$，既能证 $\\triangle ADE\\cong\\triangle ABE$，又能说明点 $E$ 到 $AB$、$AD$ 的距离相等。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形，点 $E$ 在对角线 $AC$ 上"
            ],
            [
              2,
              "$\\because AC$ 平分 $\\angle DAB$，$EM\\perp AB$，$EN\\perp AD$"
            ]
          ]
        },
        {
          "q": "$EF\\perp ED$",
          "m": "$\\angle FED=90^\\circ$，配合垂线构出的 $\\angle MEN=90^\\circ$，可以用同角的余角相等得到全等需要的等角。",
          "at": [
            [
              2,
              "$\\because EF\\perp ED$，$\\therefore\\angle FED=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle ADF=\\alpha$",
          "m": "求出 $\\angle EDF=45^\\circ$ 后，就能把 $\\angle ADE$ 用 $\\alpha$ 表示为 $45^\\circ+\\alpha$。",
          "at": [
            [
              3,
              "$\\because\\angle ADF=\\alpha$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle BEF$ 的度数",
          "m": "证出 $EF=EB$ 后，在等腰 $\\triangle BEF$ 里用 $180^\\circ$ 减去两个底角求出顶角 $\\angle BEF$。"
        }
      ],
      "idea": "先用正方形的对称性证 $\\triangle ADE\\cong\\triangle ABE$ 得 $ED=EB$；再过点 $E$ 向 $AB$、$AD$ 作垂线证 $\\triangle EMF\\cong\\triangle END$ 得 $EF=ED$，推出等腰直角 $\\triangle DEF$ 和等腰 $\\triangle BEF$，最后导角求 $\\angle BEF$。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\cong\\triangle ABE$，得 $ED=EB$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，点 $E$ 在对角线 $AC$ 上",
            "$\\therefore AD=AB$，$\\angle DAE=\\angle BAE=45^\\circ$（正方形的四条边相等，对角线平分一组对角）",
            "在 $\\triangle ADE$ 和 $\\triangle ABE$ 中：$AD=AB$，$\\angle DAE=\\angle BAE$，$AE=AE$（公共边）",
            "$\\therefore\\triangle ADE\\cong\\triangle ABE$（SAS）",
            "$\\therefore ED=EB$，$\\angle ADE=\\angle ABE$（全等三角形的对应边相等，对应角相等）"
          ],
          "why": "正方形沿对角线 $AC$ 折叠可以完全重合，先证全等把 $\\triangle ADE$ 的边和角搬到 $\\triangle ABE$ 中。"
        },
        {
          "title": "作双垂线证 $\\triangle EMF\\cong\\triangle END$，得 $EF=ED$",
          "work": [
            "过点 $E$ 作 $EM\\perp AB$ 于点 $M$，$EN\\perp AD$ 于点 $N$（图中红色虚线）",
            "$\\because AC$ 平分 $\\angle DAB$，$EM\\perp AB$，$EN\\perp AD$",
            "$\\therefore EM=EN$（角平分线上的点到角两边的距离相等），$\\angle EMF=\\angle END=90^\\circ$",
            "$\\because\\angle DAB=\\angle EMA=\\angle ENA=90^\\circ$",
            "$\\therefore$ 四边形 $AMEN$ 是矩形（有三个角是直角的四边形是矩形），$\\angle MEN=90^\\circ$",
            "$\\because EF\\perp ED$，$\\therefore\\angle FED=90^\\circ$",
            "$\\therefore\\angle MEF+\\angle FEN=90^\\circ$，$\\angle NED+\\angle FEN=90^\\circ$",
            "$\\therefore\\angle MEF=\\angle NED$（同角的余角相等）",
            "在 $\\triangle EMF$ 和 $\\triangle END$ 中：$\\angle EMF=\\angle END=90^\\circ$，$EM=EN$，$\\angle MEF=\\angle NED$",
            "$\\therefore\\triangle EMF\\cong\\triangle END$（ASA，图中淡红色与淡蓝色三角形）",
            "$\\therefore EF=ED$（全等三角形的对应边相等）"
          ],
          "why": "点 $E$ 在角平分线上且有直角 $\\angle FED=90^\\circ$，向两边作垂线就能构成“双垂直”全等模型，把 $EF$ 和 $ED$ 联系起来。"
        },
        {
          "title": "在等腰 $\\triangle BEF$ 中求 $\\angle BEF$",
          "work": [
            "$\\because EF=ED$，$\\angle FED=90^\\circ$",
            "$\\therefore\\triangle DEF$ 是等腰直角三角形，$\\angle EDF=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
            "$\\because\\angle ADF=\\alpha$（图中绿色角弧），射线 $DF$ 在 $\\angle ADE$ 内部",
            "$\\therefore\\angle ADE=\\angle ADF+\\angle EDF=45^\\circ+\\alpha$",
            "$\\therefore\\angle EBF=\\angle ABE=\\angle ADE=45^\\circ+\\alpha$（等量代换）",
            "$\\because EB=ED$ 且 $EF=ED$，$\\therefore EB=EF$（图中绿色短刻度）",
            "$\\therefore\\angle EFB=\\angle EBF=45^\\circ+\\alpha$（等边对等角）",
            "在 $\\triangle BEF$ 中，$\\angle BEF=180^\\circ-\\angle EBF-\\angle EFB=180^\\circ-2(45^\\circ+\\alpha)=90^\\circ-2\\alpha$（三角形内角和定理）"
          ],
          "why": "有了 $EB=ED=EF$，等腰直角 $\\triangle DEF$ 和等腰 $\\triangle BEF$ 串联在一起，顺着角就能算出 $\\angle BEF$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\angle BEF=180^\\circ-\\angle EBF-\\angle EFB=180^\\circ-2(45^\\circ+\\alpha)=90^\\circ-2\\alpha$"
      ],
      "check": "取特殊位置检验：当点 $E$ 无限接近正方形中心时，点 $F$ 无限接近点 $A$，$\\alpha$ 接近 $0^\\circ$，此时 $EF$ 接近 $EA$、$EB$ 垂直于 $EA$，$\\angle BEF$ 接近 $90^\\circ$。代入 $90^\\circ-2\\alpha$ 得 $90^\\circ$，而 $2\\alpha=0^\\circ$、$45^\\circ+\\alpha=45^\\circ$、$3\\alpha=0^\\circ$ 都不对。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\angle BEF$ 和 $90^\\circ$ 补角的关系搞混，漏掉了 $90^\\circ$ 相减。例如 $\\alpha$ 接近 $0^\\circ$ 时 $\\angle BEF$ 应接近 $90^\\circ$，不是 $0^\\circ$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由等腰 $\\triangle BEF$ 的两个底角都是 $45^\\circ+\\alpha$，得顶角 $\\angle BEF=180^\\circ-2(45^\\circ+\\alpha)=90^\\circ-2\\alpha$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$45^\\circ+\\alpha$ 是等腰 $\\triangle BEF$ 的底角 $\\angle EBF$ 和 $\\angle EFB$ 的度数，不是顶角 $\\angle BEF$ 的度数。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\alpha$ 增大时底角 $45^\\circ+\\alpha$ 增大，顶角 $\\angle BEF$ 应变小，不可能随 $\\alpha$ 增大而变成 $3\\alpha$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 375.12\"><polygon points=\"233.94,233.94 67.94,233.94 67.94,155.82\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"233.94,233.94 233.94,67.94 312.06,67.94\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"67.94,67.94 67.94,312.06 312.06,312.06 312.06,67.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.94\" y1=\"67.94\" x2=\"312.06\" y2=\"312.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.06\" y1=\"67.94\" x2=\"233.94\" y2=\"233.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.94\" y1=\"233.94\" x2=\"67.94\" y2=\"155.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.94\" y1=\"312.06\" x2=\"233.94\" y2=\"233.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.06\" y1=\"67.94\" x2=\"67.94\" y2=\"155.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.94\" y1=\"233.94\" x2=\"67.94\" y2=\"233.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.94\" y1=\"233.94\" x2=\"233.94\" y2=\"67.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"237.77,225.8 229.63,221.97 225.8,230.11\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"75.94,233.94 75.94,225.94 67.94,225.94\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"233.94,75.94 241.94,75.94 241.94,67.94\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M285.71,77.43 A28,28 0 0,1 284.06,67.94\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"253.47\" y=\"82.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\" text-anchor=\"middle\">α</text><line x1=\"148.81\" y1=\"199.41\" x2=\"153.07\" y2=\"190.36\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"268.48\" y1=\"148.81\" x2=\"277.52\" y2=\"153.07\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"153.07\" y1=\"277.52\" x2=\"148.81\" y2=\"268.48\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"67.94\" cy=\"67.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"51.94\" y=\"63.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"67.94\" cy=\"312.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"51.94\" y=\"324.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"312.06\" cy=\"312.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"320.06\" y=\"324.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.06\" cy=\"67.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"320.06\" y=\"63.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"233.94\" cy=\"233.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"245.94\" y=\"238.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"67.94\" cy=\"155.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"51.94\" y=\"159.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"67.94\" cy=\"233.94\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"47.94\" y=\"238.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"233.94\" cy=\"67.94\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"229.94\" y=\"57.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>",
          "caption": "过点 $E$ 作 $EM\\perp AB$、$EN\\perp AD$，构造 $\\triangle EMF\\cong\\triangle END$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新作垂线 $EM$、$EN$ 及淡红色 $\\triangle EMF$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "淡蓝色 $\\triangle END$，与 $\\triangle EMF$ 全等"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "$\\angle ADF=\\alpha$ 及相等线段 $EF=ED=EB$ 的短刻度"
            }
          ]
        }
      ],
      "pitfalls": [
        "算出 $\\angle EBF=45^\\circ+\\alpha$ 就误当成答案选 C，没看清题目问的是 $\\angle BEF$。"
      ],
      "summary": "正方形对角线上一点连出直角：向相邻两边作垂线证全等，能直接得到两条线段相等和 $45^\\circ$ 等腰直角三角形。"
    },
    "11": {
      "answer": "$2x(x+3)(x-3)$",
      "knowledge": [
        {
          "name": "因式分解的步骤（提公因式法 + 平方差公式）",
          "content": "因式分解先看各项有没有公因式，有公因式先提取公因式；再看括号里能不能用平方差公式 $a^2-b^2=(a+b)(a-b)$ 或完全平方公式继续分解，直到每一项都不能再分解为止。"
        }
      ],
      "keys": [
        {
          "q": "$2x^3-18x=$",
          "m": "两项都含有数字因数 $2$ 和字母因数 $x$，先提公因式 $2x$，剩下的 $x^2-9$ 还能用平方差公式。",
          "at": [
            [
              1,
              "$2x^3-18x=2x(x^2-9)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "因式分解",
          "m": "写成几个整式相乘的最简形式，每个因式都不能再分解。"
        }
      ],
      "idea": "先提取公因式 $2x$，再对括号里的 $x^2-9$ 用平方差公式继续分解。",
      "steps": [
        {
          "title": "先提公因式，再用平方差公式",
          "work": [
            "$2x^3-18x=2x(x^2-9)$（提取公因式 $2x$）",
            "$=2x(x^2-3^2)$",
            "$=2x(x+3)(x-3)$（平方差公式 $a^2-b^2=(a+b)(a-b)$）"
          ],
          "why": "提完公因式后，括号里的 $x^2-9$ 还是两数的平方差，必须分解彻底。"
        }
      ],
      "end": [
        1,
        "$=2x(x+3)(x-3)$"
      ],
      "check": "展开验算：$2x(x+3)(x-3)=2x(x^2-9)=2x^3-18x$，与原式相同。",
      "pitfalls": [
        "只提取公因式写成 $2x(x^2-9)$ 就停下，没有继续用平方差公式分解彻底。"
      ],
      "summary": "因式分解口诀：一提公因式，二套公式，三查是否分解彻底。"
    },
    "12": {
      "answer": "$43^\\circ$",
      "knowledge": [
        {
          "name": "旋转的性质",
          "content": "旋转前后的两个图形全等，对应边相等，对应角相等，对应点与旋转中心连线的夹角等于旋转角。旋转题先把相等的边和相等的角标出来。"
        },
        {
          "name": "等腰三角形的性质",
          "content": "等腰三角形的两条腰相等，两个底角相等（等边对等角），底角等于 $\\dfrac{180^\\circ-\\text{顶角}}{2}$。"
        }
      ],
      "keys": [
        {
          "q": "绕点 $A$ 逆时针旋转 $43^\\circ$ 得到 $\\triangle ADE$",
          "m": "点 $B$ 转到点 $D$，所以 $AB=AD$，$\\angle BAD=43^\\circ$，且对应角 $\\angle ADE=\\angle B$。",
          "at": [
            [
              1,
              "$\\therefore AB=AD$，$\\angle BAD=43^\\circ$，$\\angle ADE=\\angle B$"
            ]
          ]
        },
        {
          "q": "点 $B$ 的对应点 $D$ 恰好落在边 $BC$ 上",
          "m": "$B$、$D$、$C$ 三点在同一条直线上，所以 $\\angle BDC=180^\\circ$，能把 $\\angle ADB$、$\\angle ADE$ 和 $\\angle CDE$ 合在一起。",
          "at": [
            [
              2,
              "$\\because$ 点 $D$ 在边 $BC$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle CDE$ 的度数",
          "m": "用平角 $180^\\circ$ 减去 $\\angle ADB$ 和 $\\angle ADE$。"
        }
      ],
      "idea": "由旋转得到等腰 $\\triangle ABD$ 且 $\\angle ADE=\\angle B$，先求出 $\\angle ADB$ 和 $\\angle ADE$，再用平角 $180^\\circ$ 减掉这两个角。",
      "steps": [
        {
          "title": "在等腰 $\\triangle ABD$ 中求 $\\angle ADB$ 和 $\\angle ADE$",
          "work": [
            "$\\because\\triangle ABC$ 绕点 $A$ 逆时针旋转 $43^\\circ$ 得到 $\\triangle ADE$，点 $B$ 的对应点是点 $D$",
            "$\\therefore AB=AD$，$\\angle BAD=43^\\circ$，$\\angle ADE=\\angle B$（旋转前后对应边相等、对应角相等，对应点与旋转中心连线的夹角等于旋转角）",
            "在 $\\triangle ABD$ 中，$\\because AB=AD$",
            "$\\therefore\\angle B=\\angle ADB=\\dfrac{180^\\circ-\\angle BAD}{2}=\\dfrac{180^\\circ-43^\\circ}{2}=68.5^\\circ$（等边对等角，三角形内角和定理）",
            "$\\therefore\\angle ADE=\\angle B=68.5^\\circ$（等量代换）"
          ],
          "why": "$AB$ 旋转到 $AD$，两条边自然相等，马上就能算出 $\\triangle ABD$ 的两个底角。"
        },
        {
          "title": "利用平角求 $\\angle CDE$",
          "work": [
            "$\\because$ 点 $D$ 在边 $BC$ 上",
            "$\\therefore\\angle ADB+\\angle ADE+\\angle CDE=180^\\circ$（平角的定义）",
            "$\\therefore\\angle CDE=180^\\circ-68.5^\\circ-68.5^\\circ=43^\\circ$"
          ],
          "why": "$\\angle ADB$、$\\angle ADE$ 和要求的 $\\angle CDE$ 拼成了一个平角，知道前两个角就能直接相减。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\angle CDE=180^\\circ-68.5^\\circ-68.5^\\circ=43^\\circ$"
      ],
      "check": "用整体代换验算：在 $\\triangle ABD$ 中 $\\angle ADB+\\angle B+\\angle BAD=180^\\circ$，而在平角 $\\angle BDC$ 中 $\\angle ADB+\\angle ADE+\\angle CDE=180^\\circ$，因为 $\\angle ADE=\\angle B$，所以 $\\angle CDE=\\angle BAD=43^\\circ$。",
      "pitfalls": [
        "算出 $\\angle ADB=68.5^\\circ$ 就停步，误以为 $\\angle CDE=68.5^\\circ$。"
      ],
      "summary": "三角形绕顶点旋转且对应点落在对边上时，必出现等腰三角形，结合平角可以快速导出所求角等于旋转角。"
    },
    "13": {
      "answer": "$0$",
      "knowledge": [
        {
          "name": "一元二次方程的定义与方程的根",
          "content": "形如 $ax^2+bx+c=0$ 的方程是一元二次方程，必须满足二次项系数 $a\\ne 0$。已知方程的一个根，把这个根代入方程中，等式一定成立。"
        }
      ],
      "keys": [
        {
          "q": "一元二次方程",
          "m": "最容易看漏的条件：二次项系数 $a-1$ 不能等于 $0$，所以 $a\\ne 1$。",
          "at": [
            [
              2,
              "$\\because$ 原方程是一元二次方程，$\\therefore a-1\\ne 0$"
            ]
          ]
        },
        {
          "q": "$(a-1)x^2-a^2x+1=0$",
          "m": "二次项系数是 $a-1$，不是常数。",
          "at": [
            [
              1,
              "$(a-1)\\times1^2-a^2\\times1+1=0$"
            ]
          ]
        },
        {
          "q": "一个根为 $1$",
          "m": "把 $x=1$ 代入方程，就能得到关于 $a$ 的方程。",
          "at": [
            [
              1,
              "把 $x=1$ 代入方程 $(a-1)x^2-a^2x+1=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a$ 的值",
          "m": "解出 $a$ 后，一定要把让二次项系数为 $0$ 的值舍去。"
        }
      ],
      "idea": "先把 $x=1$ 代入方程求出 $a$ 的两个可能值，再根据一元二次方程二次项系数不为 $0$ 舍去 $a=1$。",
      "steps": [
        {
          "title": "代入 $x=1$ 解出 $a$ 的可能值",
          "work": [
            "把 $x=1$ 代入方程 $(a-1)x^2-a^2x+1=0$，得",
            "$(a-1)\\times1^2-a^2\\times1+1=0$",
            "$a-1-a^2+1=0$（去括号）",
            "$-a^2+a=0$（合并同类项）",
            "$a^2-a=0$（两边同乘 $-1$）",
            "$a(a-1)=0$（提取公因式 $a$）",
            "$a_1=0$，$a_2=1$"
          ],
          "why": "方程的根一定满足方程，把 $x=1$ 代进去就消去了 $x$。"
        },
        {
          "title": "检验二次项系数，舍去不合条件的值",
          "work": [
            "$\\because$ 原方程是一元二次方程，$\\therefore a-1\\ne 0$（一元二次方程的二次项系数不能为 $0$）",
            "$\\therefore a\\ne 1$",
            "$\\therefore$ 舍去 $a_2=1$，得 $a=0$"
          ],
          "why": "如果 $a=1$，原方程就变成 $-x+1=0$，不再是一元二次方程。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 舍去 $a_2=1$，得 $a=0$"
      ],
      "check": "把 $a=0$ 代回原方程得 $-x^2+1=0$，是一元二次方程，且当 $x=1$ 时 $-1^2+1=0$，成立。",
      "pitfalls": [
        "忘记检验二次项系数 $a-1\\ne 0$，把 $0$ 或 $1$ 都填成答案。"
      ],
      "summary": "凡是题目写了“一元二次方程”且二次项系数含字母，求完字母的值后必须检验二次项系数 $\\ne 0$。"
    },
    "14": {
      "answer": "$4$",
      "knowledge": [
        {
          "name": "平移与轴对称求最短路径（造桥选址模型）",
          "content": "求折线 $AP+PQ+QE$ 的最小值且 $PQ$ 长度固定在直线上滑动时，先把一个端点沿 $QP$ 方向平移 $PQ$ 的长度，把 $QE$ 搬到点 $P$ 处消去定长线段，再作对称点，用“两点之间线段最短”找到点 $P$ 的位置。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似，相似三角形的对应边成比例。找到线段交点 $P$ 后，常利用垂直得到的两个相似直角三角形求线段长。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$ 中，$AB=4$，$BC=7$",
          "m": "$\\angle B=\\angle C=90^\\circ$，$CD=AB=4$，$AD=BC=7$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AB=4$，$BC=7$"
            ]
          ]
        },
        {
          "q": "点 $E$ 为 $CD$ 中点",
          "m": "$CE=DE=2$，线段 $AE$ 的长度固定不变，而且 $E''H=CE=2$。",
          "at": [
            [
              1,
              "$\\because$ 点 $E$ 是 $CD$ 中点，$\\therefore CE=DE=2$"
            ]
          ]
        },
        {
          "q": "$PQ=1$",
          "m": "定长动线段 $PQ=1$ 不能直接做对称，要先将点 $E$ 向左平移 $1$ 个单位长度消去这段定长，水平总长变为 $7-1=6$。",
          "at": [
            [
              2,
              "将点 $E$ 沿平行于 $CB$ 的方向向左平移 $1$ 个单位长度至点 $E'$"
            ],
            [
              3,
              "$\\therefore BH=BC-CH=7-1=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "四边形 $APQE$ 周长最小时，$BP$ 的长",
          "m": "$AE$ 和 $PQ$ 是定值，周长最小就是 $AP+QE$ 最小，连出直线 $AE''$ 交 $BC$ 于点 $P$ 再求 $BP$。"
        }
      ],
      "idea": "$AE$ 和 $PQ$ 长度不变，只需让 $AP+QE$ 最小。先把点 $E$ 向左平移 $1$ 个单位到 $E'$ 把 $QE$ 换成 $PE'$，再作 $E'$ 关于 $BC$ 的对称点 $E''$，连 $AE''$ 交 $BC$ 于 $P$，最后用相似直角三角形求 $BP$。",
      "steps": [
        {
          "title": "确定哪些边是定值，明确转化目标",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=4$，$BC=7$",
            "$\\therefore\\angle B=\\angle C=\\angle D=90^\\circ$，$CD=AB=4$，$AD=BC=7$（矩形的性质）",
            "$\\because$ 点 $E$ 是 $CD$ 中点，$\\therefore CE=DE=2$",
            "四边形 $APQE$ 的周长 $=AP+PQ+QE+AE$",
            "$\\because AE$ 的长固定不变，且 $PQ=1$ 为定值",
            "$\\therefore$ 四边形 $APQE$ 的周长最小，就是 $AP+QE$ 最小"
          ],
          "why": "先剥离掉不变的边 $AE$ 和 $PQ$，就能把问题聚焦到动线段之和 $AP+QE$ 上。"
        },
        {
          "title": "先平移消去 $PQ$，再作轴对称化折为直",
          "work": [
            "将点 $E$ 沿平行于 $CB$ 的方向向左平移 $1$ 个单位长度至点 $E'$（图中蓝色虚线 $EE'$），连接 $PE'$（图中绿色虚线）",
            "$\\because EE'\\parallel PQ$ 且 $EE'=PQ=1$",
            "$\\therefore$ 四边形 $PQEE'$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）",
            "$\\therefore QE=PE'$（平行四边形的对边相等）",
            "作点 $E'$ 关于直线 $BC$ 的对称点 $E''$（图中蓝色虚线 $E'E''$，交 $BC$ 于点 $H$），连接 $AE''$ 交 $BC$ 于点 $P$（图中红色虚线）",
            "由轴对称的性质得 $PE'=PE''$，$\\therefore AP+QE=AP+PE'=AP+PE''\\ge AE''$（两点之间线段最短）",
            "$\\therefore$ 当点 $P$ 为线段 $AE''$ 与 $BC$ 的交点时，$AP+QE$ 最小，此时四边形 $APQE$ 周长最小"
          ],
          "why": "$AP$ 和 $QE$ 中间被定长线段 $PQ$ 隔开了，平移把两条折线接到同一个动点 $P$ 上，对称再把折线拉直。"
        },
        {
          "title": "用相似直角三角形求 $BP$ 的长",
          "work": [
            "由平移与对称知 $E'H\\perp BC$，$E''H=E'H=CE=2$，$CH=EE'=1$",
            "$\\therefore BH=BC-CH=7-1=6$",
            "在 $\\triangle ABP$（图中淡橙色三角形）和 $\\triangle E''HP$（图中淡蓝色三角形）中",
            "$\\angle ABP=\\angle E''HP=90^\\circ$，$\\angle APB=\\angle E''PH$（对顶角相等）",
            "$\\therefore\\triangle ABP\\sim\\triangle E''HP$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BP}{HP}=\\dfrac{AB}{E''H}$（相似三角形的对应边成比例）",
            "$\\dfrac{BP}{HP}=\\dfrac{4}{2}=2$（代入 $AB=4$，$E''H=2$），即 $BP=2HP$",
            "$\\because BP+HP=BH=6$，$\\therefore 2HP+HP=6$，解得 $HP=2$",
            "$\\therefore BP=2\\times2=4$（此时 $BQ=BP+PQ=5<7$，点 $P$、$Q$ 都在线段 $BC$ 上）"
          ],
          "why": "两个直角三角形夹着一对对顶角，相似比就是 $AB:E''H=4:2=2:1$，按比例分线段 $BH=6$ 最快捷。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore BP=2\\times2=4$"
      ],
      "check": "检验此时最短和：当 $BP=4$ 时，$AP=\\sqrt{4^2+4^2}=4\\sqrt{2}$，$CQ=7-5=2$，$QE=\\sqrt{2^2+2^2}=2\\sqrt{2}$，$AP+QE=6\\sqrt{2}$；而 $AE''=\\sqrt{BH^2+(AB+E''H)^2}=\\sqrt{6^2+6^2}=6\\sqrt{2}$，刚好取到最小值。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 388.05\"><polygon points=\"52.34,52.34 52.34,241.25 241.25,241.25\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"335.71,335.71 335.71,241.25 241.25,241.25\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"52.34,52.34 52.34,241.25 382.94,241.25 382.94,52.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.34\" y1=\"52.34\" x2=\"382.94\" y2=\"146.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.34\" y1=\"52.34\" x2=\"241.25\" y2=\"241.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.48\" y1=\"241.25\" x2=\"382.94\" y2=\"146.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.94\" y1=\"146.8\" x2=\"335.71\" y2=\"146.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"335.71\" y1=\"146.8\" x2=\"335.71\" y2=\"335.71\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"241.25\" y1=\"241.25\" x2=\"335.71\" y2=\"146.8\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.34\" y1=\"52.34\" x2=\"335.71\" y2=\"335.71\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"335.71,249.25 327.71,249.25 327.71,241.25\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"52.34,233.25 60.34,233.25 60.34,241.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"52.34\" cy=\"52.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.34\" y=\"50.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"52.34\" cy=\"241.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.34\" y=\"255.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"382.94\" cy=\"241.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"389.94\" y=\"255.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"382.94\" cy=\"52.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"389.94\" y=\"50.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"382.94\" cy=\"146.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"390.94\" y=\"150.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"241.25\" cy=\"241.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226.25\" y=\"259.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"288.48\" cy=\"241.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"284.48\" y=\"259.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"335.71\" cy=\"146.8\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"311.71\" y=\"150.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E′</text><circle cx=\"335.71\" cy=\"335.71\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"343.71\" y=\"341.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E″</text><circle cx=\"335.71\" cy=\"241.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"341.71\" y=\"257.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><text x=\"37.22\" y=\"146.80\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><text x=\"352.71\" y=\"288.48\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">2</text><text x=\"264.87\" y=\"229.45\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">1</text></svg>",
          "caption": "将点 $E$ 左移 $1$ 至 $E'$，再作对称点 $E''$，连 $AE''$ 交 $BC$ 于点 $P$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "平移线 $EE'$、对称线 $E'E''$ 及淡蓝色 $\\triangle E''HP$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "转化后的线段 $PE'$（$PE'=QE$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "最短路径 $AE''$，与 $BC$ 交于点 $P$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "淡橙色 $\\triangle ABP$，与 $\\triangle E''HP$ 相似"
            }
          ]
        }
      ],
      "pitfalls": [
        "忘记先把 $BC=7$ 减去定长 $PQ=1$，直接把 $7$ 按 $2:1$ 分配，会错填 $\\dfrac{14}{3}$。"
      ],
      "summary": "遇定长动线段求周长最小（造桥选址）：先平移把动线段两端合到一点，再对称连直线，最后用相似求交点位置。"
    },
    "15": {
      "answer": "$(8,0)$ 或 $(2,0)$ 或 $(5,12)$",
      "knowledge": [
        {
          "name": "线段平移的坐标规律",
          "content": "线段平移时，线段上所有点移动的方向和距离都相同。先用已知一对对应点算出横、纵坐标的变化量，再套用到另一个端点上。"
        },
        {
          "name": "菱形的判定与存在性分类讨论",
          "content": "四条边都相等的四边形是菱形（正方形也是特殊的菱形）。已知三个顶点 $B$、$C$、$D$ 找第四个点 $M$ 构成菱形，未指定顶点顺序时，必有 $\\triangle BCD$ 的两条边相等，应按 $CB=CD$、$BC=BD$、$DC=DB$ 三种情况分类讨论。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(6,0)$，点 $B(8,6)$，将线段 $AB$ 平移至 $OC$",
          "m": "点 $A(6,0)$ 平移到原点 $O(0,0)$ 是向左平移 $6$ 个单位，所以点 $B(8,6)$ 左移 $6$ 个单位得 $C(2,6)$，$BC=6$ 且 $BC\\parallel x$ 轴。",
          "at": [
            [
              1,
              "点 $B(8,6)$ 向左平移 $6$ 个单位长度得到 $C(2,6)$"
            ]
          ]
        },
        {
          "q": "点 $D$ 在 $x$ 轴的正半轴上移动（不与点 $O$、$A$ 重合）",
          "m": "设 $D(d,0)$，求出 $d$ 后要检查 $d>0$ 且 $d\\ne 6$。",
          "at": [
            [
              2,
              "设点 $D$ 的坐标为 $(d,0)$（$d>0$ 且 $d\\ne 6$）"
            ]
          ]
        },
        {
          "q": "点 $M$ 与点 $B$、$C$、$D$ 构成的四边形为菱形",
          "m": "没有限定字母排列顺序，且正方形也是特殊的菱形，要分 $CB=CD$、$BC=BD$、$DC=DB$ 三种情况讨论。",
          "at": [
            [
              2,
              "① 当 $CB=CD$ 时"
            ],
            [
              3,
              "② 当 $BC=BD$ 时"
            ],
            [
              4,
              "③ 当 $DC=DB$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $M$ 的坐标",
          "m": "把每种情况算出的点 $M$ 的坐标全部写全。"
        }
      ],
      "idea": "先由平移求出 $C(2,6)$ 和 $BC=6$；再按菱形相邻两边相等分 $CB=CD$、$BC=BD$、$DC=DB$ 三种情况分别求出点 $D$，进而确定第四个顶点 $M$ 的坐标。",
      "steps": [
        {
          "title": "由平移求点 $C$ 的坐标与 $BC$ 的长",
          "work": [
            "$\\because$ 线段 $AB$ 平移至 $OC$，点 $A(6,0)$ 的对应点是原点 $O(0,0)$",
            "$\\therefore$ 平移方式为向左平移 $6$ 个单位长度",
            "$\\therefore$ 点 $B(8,6)$ 向左平移 $6$ 个单位长度得到 $C(2,6)$",
            "$\\because$ 点 $B(8,6)$ 和点 $C(2,6)$ 的纵坐标都是 $6$",
            "$\\therefore BC\\parallel x$ 轴，$BC=8-2=6$，且直线 $BC$ 到 $x$ 轴的距离为 $6$"
          ],
          "why": "先定出固定线段 $BC$ 的长度和位置，才能判断 $\\triangle BCD$ 何时是等腰三角形。"
        },
        {
          "title": "情况①：当 $CB=CD$ 时，求 $M_1$",
          "work": [
            "设点 $D$ 的坐标为 $(d,0)$（$d>0$ 且 $d\\ne 6$）",
            "① 当 $CB=CD$ 时，以 $CB$、$CD$ 为菱形的两条邻边，须 $CD=CB=6$",
            "$\\because$ 点 $C(2,6)$ 到 $x$ 轴的垂线段长已经是 $6$（图中红色虚线 $CD_1$）",
            "$\\therefore$ 只有当 $CD\\perp x$ 轴时 $CD$ 才等于 $6$，即 $d=2$，得 $D_1(2,0)$（满足 $2>0$ 且 $2\\ne 6$）",
            "此时 $CB\\perp CD_1$，菱形 $CBM_1D_1$ 是正方形（图中淡橙色区域），对角线为 $BD_1$（图中红色虚线）",
            "$\\because D_1M_1\\parallel CB$ 且 $D_1M_1=CB=6$，点 $D_1(2,0)$ 向右平移 $6$ 个单位长度得 $M_1(8,0)$"
          ],
          "why": "点到直线的距离中垂线段最短，点 $C$ 到 $x$ 轴距离恰好等于 $6$，所以 $CD=6$ 只有垂足 $(2,0)$ 这一个点。"
        },
        {
          "title": "情况②：当 $BC=BD$ 时，求 $M_2$",
          "work": [
            "② 当 $BC=BD$ 时，以 $BC$、$BD$ 为菱形的两条邻边，须 $BD=BC=6$",
            "$\\because$ 点 $B(8,6)$ 到 $x$ 轴的垂线段长已经是 $6$（图中蓝色虚线 $BD_2$）",
            "$\\therefore$ 只有当 $BD\\perp x$ 轴时 $BD$ 才等于 $6$，即 $d=8$，得 $D_2(8,0)$（满足 $8>0$ 且 $8\\ne 6$）",
            "此时 $BC\\perp BD_2$，菱形 $BCM_2D_2$ 是正方形，对角线为 $CD_2$（图中蓝色虚线）",
            "$\\because D_2M_2\\parallel BC$ 且 $D_2M_2=BC=6$，点 $D_2(8,0)$ 向左平移 $6$ 个单位长度得 $M_2(2,0)$"
          ],
          "why": "和情况①对称，点 $B$ 到 $x$ 轴距离也恰好是 $6$，所以 $BD=6$ 唯一对应垂足 $(8,0)$。"
        },
        {
          "title": "情况③：当 $DC=DB$ 时，求 $M_3$",
          "work": [
            "③ 当 $DC=DB$ 时，以 $DC$、$DB$ 为菱形的两条邻边，$BC$ 为对角线",
            "$\\because DC=DB$，$\\therefore$ 点 $D$ 在线段 $BC$ 的垂直平分线上",
            "$\\because C(2,6)$，$B(8,6)$，$\\therefore BC$ 的中点坐标为 $\\left(\\dfrac{2+8}{2},6\\right)=(5,6)$，垂直平分线是直线 $x=5$",
            "$\\therefore d=5$，得 $D_3(5,0)$（满足 $5>0$ 且 $5\\ne 6$）",
            "菱形 $BD_3CM_3$（图中绿色虚线）的对角线 $D_3M_3$ 与 $BC$ 互相垂直平分，交点是 $(5,6)$",
            "$\\therefore$ 点 $M_3$ 与点 $D_3(5,0)$ 关于直线 $y=6$ 对称，$M_3$ 的纵坐标为 $6+(6-0)=12$，横坐标为 $5$，即 $M_3(5,12)$",
            "综上，点 $M$ 的坐标为 $(8,0)$ 或 $(2,0)$ 或 $(5,12)$"
          ],
          "why": "$BC$ 水平放置，它的垂直平分线是一条竖直线 $x=5$，与 $x$ 轴交点一眼就能定出来。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "综上，点 $M$ 的坐标为 $(8,0)$ 或 $(2,0)$ 或 $(5,12)$"
      ],
      "check": "验证情况③四边长：$D_3(5,0)$、$B(8,6)$、$C(2,6)$、$M_3(5,12)$，四条边长均为 $\\sqrt{3^2+6^2}=3\\sqrt{5}$，确实是菱形；情况①②四条边长均为 $6$，是正方形（也是特殊菱形）。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 536.64\"><polygon points=\"124.88,260.44 314.03,260.44 314.03,449.59 124.88,449.59\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"314.03,260.44 219.46,449.59 124.88,260.44 219.46,71.29\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"449.59\" x2=\"396\" y2=\"449.59\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61.83\" y1=\"512.64\" x2=\"61.83\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,449.59 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M61.83,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"61.83\" y1=\"449.59\" x2=\"124.88\" y2=\"260.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.88\" y1=\"260.44\" x2=\"314.03\" y2=\"260.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"250.98\" y1=\"449.59\" x2=\"314.03\" y2=\"260.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.88\" y1=\"260.44\" x2=\"124.88\" y2=\"449.59\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.03\" y1=\"260.44\" x2=\"314.03\" y2=\"449.59\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.03\" y1=\"260.44\" x2=\"124.88\" y2=\"449.59\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.88\" y1=\"260.44\" x2=\"314.03\" y2=\"449.59\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.03\" y1=\"260.44\" x2=\"219.46\" y2=\"449.59\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.88\" y1=\"260.44\" x2=\"219.46\" y2=\"449.59\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.03\" y1=\"260.44\" x2=\"219.46\" y2=\"71.29\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.88\" y1=\"260.44\" x2=\"219.46\" y2=\"71.29\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"219.46\" y1=\"449.59\" x2=\"219.46\" y2=\"71.29\" stroke=\"#16a34a\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"467.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"69.83\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"47.83\" y=\"465.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"250.98\" cy=\"449.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.98\" y=\"467.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"314.03\" cy=\"260.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"322.03\" y=\"256.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"124.88\" cy=\"260.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.88\" y=\"256.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"124.88\" cy=\"449.59\" r=\"3\" fill=\"#e11d48\"/><text x=\"124.88\" y=\"471.66\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\"><tspan font-style=\"italic\" fill=\"#e11d48\">D</tspan><tspan font-size=\"11\" dy=\"4\" fill=\"#e11d48\">1</tspan><tspan dy=\"-4\" fill=\"#1f2937\">/</tspan><tspan font-style=\"italic\" fill=\"#2563eb\">M</tspan><tspan font-size=\"11\" dy=\"4\" fill=\"#2563eb\">2</tspan></text><circle cx=\"314.03\" cy=\"449.59\" r=\"3\" fill=\"#2563eb\"/><text x=\"318.76\" y=\"471.66\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\"><tspan font-style=\"italic\" fill=\"#e11d48\">M</tspan><tspan font-size=\"11\" dy=\"4\" fill=\"#e11d48\">1</tspan><tspan dy=\"-4\" fill=\"#1f2937\">/</tspan><tspan font-style=\"italic\" fill=\"#2563eb\">D</tspan><tspan font-size=\"11\" dy=\"4\" fill=\"#2563eb\">2</tspan></text><circle cx=\"219.46\" cy=\"449.59\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"203.46\" y=\"467.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">D<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"219.46\" cy=\"71.29\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"227.46\" y=\"75.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M<tspan font-size=\"11\" dy=\"4\">3</tspan></text><polyline points=\"124.88,442.59 131.88,442.59 131.88,449.59\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"314.03,442.59 307.03,442.59 307.03,449.59\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/></svg>",
          "caption": "构成菱形的三种情况：$M_1(8,0)$、$M_2(2,0)$、$M_3(5,12)$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况①（$CB=CD_1$）：垂线 $CD_1$、对角线 $BD_1$ 与点 $M_1(8,0)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况②（$BC=BD_2$）：垂线 $BD_2$、对角线 $CD_2$ 与点 $M_2(2,0)$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "情况①与情况②共用的正方形区域"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "情况③（$D_3B=D_3C$）：菱形 $BD_3CM_3$ 与点 $M_3(5,12)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "忘记正方形也是特殊的菱形，只写出 $(5,12)$ 而漏掉 $(8,0)$ 和 $(2,0)$。",
        "以为点 $D$ 只能在线段 $OA$ 上，误把 $D_2(8,0)$ 舍去，从而漏掉 $M_2(2,0)$。题干说的是“$x$ 轴的正半轴上（不与 $O$、$A$ 重合）”，$d=8$ 完全满足条件。"
      ],
      "summary": "已知三点找第四点构成菱形（未定顶点顺序）：按三边两两相等分三类讨论，先求动点再平移或对称定第四点，切记正方形也是特殊菱形。"
    },
    "16": {
      "answer": "（1）$x_1=-2+\\sqrt{5}$，$x_2=-2-\\sqrt{5}$；（2）$x_1=1$，$x_2=2$",
      "knowledge": [
        {
          "name": "配方法解一元二次方程",
          "content": "二次项系数为 $1$ 且一次项系数为偶数时，把常数项移到右边，两边同时加上一次项系数一半的平方，左边配成完全平方后再开平方求解。"
        },
        {
          "name": "因式分解法解一元二次方程",
          "content": "当方程两边有相同的含 $x$ 因式时，先把右边的项全部移到左边令右边等于 $0$，再提取公因式化为 $A\\cdot B=0$，得 $A=0$ 或 $B=0$。绝不能两边直接除以含 $x$ 的因式，否则会漏根。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+4x-1=0$",
          "m": "二次项系数是 $1$，一次项系数 $4$ 是偶数，一半的平方是 $2^2=4$，用配方法最方便。",
          "at": [
            [
              1,
              "$x^2+4x+4=1+4$"
            ]
          ]
        },
        {
          "q": "$(x-1)(x+3)=5(x-1)$",
          "m": "左右两边都有公因式 $(x-1)$，必须移项后提取公因式，不能两边直接除以 $(x-1)$。",
          "at": [
            [
              2,
              "$(x-1)(x+3)-5(x-1)=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解方程",
          "m": "分别求出两个一元二次方程的全部根。"
        }
      ],
      "idea": "第（1）题用配方法（一次项系数为偶数）；第（2）题移项后提取公因式 $(x-1)$，化为两个一次因式乘积为 $0$。",
      "steps": [
        {
          "title": "（1）用配方法解 $x^2+4x-1=0$",
          "work": [
            "$x^2+4x=1$（移项，把常数项移到右边）",
            "$x^2+4x+4=1+4$（两边同时加一次项系数一半的平方 $2^2=4$）",
            "$(x+2)^2=5$（左边写成完全平方式）",
            "$x+2=\\pm\\sqrt{5}$（两边直接开平方）",
            "$x=-2\\pm\\sqrt{5}$（移项）",
            "$\\therefore x_1=-2+\\sqrt{5}$，$x_2=-2-\\sqrt{5}$"
          ],
          "why": "$x^2+4x-1$ 不能用整数十字相乘分解，一次项系数 $4$ 是偶数，配方比公式法算得更快且不易错。"
        },
        {
          "title": "（2）用因式分解法解 $(x-1)(x+3)=5(x-1)$",
          "work": [
            "$(x-1)(x+3)-5(x-1)=0$（移项，使方程右边为 $0$）",
            "$(x-1)(x+3-5)=0$（提取公因式 $(x-1)$）",
            "$(x-1)(x-2)=0$（合并括号里的同类项）",
            "$\\therefore x-1=0$ 或 $x-2=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$\\therefore x_1=1$，$x_2=2$"
          ],
          "why": "两边都有 $(x-1)$，移项提公因式比先全部展开再因式分解省一步，也不会漏掉 $x=1$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore x_1=1$，$x_2=2$"
      ],
      "check": "代入检验：（1）$x=-2+\\sqrt{5}$ 时，$(-2+\\sqrt{5})^2+4(-2+\\sqrt{5})-1=(9-4\\sqrt{5})+(-8+4\\sqrt{5})-1=0$；（2）$x=1$ 时两边均为 $0$，$x=2$ 时左边 $=1\\times5=5$，右边 $=5\\times1=5$，都成立。",
      "pitfalls": [
        "第（2）题两边直接除以 $(x-1)$ 得到 $x+3=5$，解出 $x=2$，漏掉了使 $x-1=0$ 的根 $x=1$。"
      ],
      "summary": "解一元二次方程先观察结构：有公因式就移项提公因式，二次项系数为 $1$ 且一次项系数为偶数就配方。"
    },
    "17": {
      "answer": "化简得 $a^2-a$（或 $a(a-1)$）；取 $a=2$，原式 $=2$",
      "knowledge": [
        {
          "name": "分式的混合运算顺序",
          "content": "先算括号里的加减（先通分再合并分子），再把除法变成乘以除式的倒数，能因式分解的先因式分解，最后约去公因式。"
        },
        {
          "name": "分式化简求值的选数红线",
          "content": "选字母的值代入时，必须回看化简前的原式：原式里所有分式的分母都不能为 $0$，而且作为除式的分式其分子也不能为 $0$（因为倒数之后它会变成分母）。"
        }
      ],
      "keys": [
        {
          "q": "$\\left(a+\\frac{1-4a}{a+2}\\right)\\div\\frac{a-1}{a^2+2a}$",
          "m": "把整式 $a$ 写成 $\\dfrac{a(a+2)}{a+2}$ 与后面的分式通分，除法改写成乘以 $\\dfrac{a^2+2a}{a-1}$。",
          "at": [
            [
              1,
              "原式 $=\\left(\\dfrac{a(a+2)}{a+2}+\\dfrac{1-4a}{a+2}\\right)\\div\\dfrac{a-1}{a(a+2)}$"
            ]
          ]
        },
        {
          "q": "从 $-2$，$0$，$1$，$2$ 中选取一个合适的数",
          "m": "这四个数里有陷阱：$-2$、$0$、$1$ 都会让原式分母或除式为 $0$，只能选 $a=2$。",
          "at": [
            [
              2,
              "在 $-2$，$0$，$1$，$2$ 中，只能取 $a=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "先化简，再求值",
          "m": "先化简到最简整式，再挑合法的 $a$ 代入算出数值。"
        }
      ],
      "idea": "先把括号内通分化成完全平方式，再把除法化乘法、因式分解后约分；选数时逐一排除使原式各分母和除式分子为 $0$ 的数。",
      "steps": [
        {
          "title": "先通分、因式分解，再约分化简",
          "work": [
            "原式 $=\\left(\\dfrac{a(a+2)}{a+2}+\\dfrac{1-4a}{a+2}\\right)\\div\\dfrac{a-1}{a(a+2)}$（括号内通分，除式分母提公因式 $a$）",
            "$=\\dfrac{a^2+2a+1-4a}{a+2}\\times\\dfrac{a(a+2)}{a-1}$（同分母分子相加，除法变乘倒数）",
            "$=\\dfrac{a^2-2a+1}{a+2}\\times\\dfrac{a(a+2)}{a-1}$（合并分子同类项）",
            "$=\\dfrac{(a-1)^2}{a+2}\\times\\dfrac{a(a+2)}{a-1}$（分子用完全平方公式分解）",
            "$=a(a-1)$（约去公因式 $a+2$ 和 $a-1$，也可写成 $a^2-a$）"
          ],
          "why": "只有把分子和分母都分解成因式相乘，才能约分干净。"
        },
        {
          "title": "检验取值限制并代入求值",
          "work": [
            "要使原分式算式有意义，必须满足：",
            "① 分母 $a+2\\ne 0$，即 $a\\ne -2$",
            "② 分母 $a^2+2a=a(a+2)\\ne 0$，即 $a\\ne 0$ 且 $a\\ne -2$",
            "③ 除式 $\\dfrac{a-1}{a^2+2a}\\ne 0$，所以分子 $a-1\\ne 0$，即 $a\\ne 1$",
            "$\\therefore$ 在 $-2$，$0$，$1$，$2$ 中，只能取 $a=2$",
            "当 $a=2$ 时，原式 $=2\\times(2-1)=2$"
          ],
          "why": "化简后的 $a(a-1)$ 看起来 $0$ 和 $1$ 都能代，但代入原式会让除数为 $0$ 或分母为 $0$，所以必须看原式选数。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "当 $a=2$ 时，原式 $=2\\times(2-1)=2$"
      ],
      "check": "把 $a=2$ 直接代入原式检验：$\\left(2+\\dfrac{1-8}{2+2}\\right)\\div\\dfrac{2-1}{4+4}=\\left(2-\\dfrac{7}{4}\\right)\\div\\dfrac{1}{8}=\\dfrac{1}{4}\\times8=2$，化简正确。",
      "pitfalls": [
        "只看化简结果 $a(a-1)$，以为取 $a=0$ 或 $a=1$ 算得 $0$ 最简单，忘记 $a=0$ 使 $a^2+2a=0$、$a=1$ 使除式分子 $a-1=0$。"
      ],
      "summary": "分式化简选数铁律：原式里每个分母和每个除式的分子都不能为 $0$，先划掉禁用数再代入。"
    },
    "18": {
      "answer": "$CE\\parallel AF$",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等。题目给平行四边形时，先写出需要的对边平行和相等，用来找全等三角形的边和内错角。"
        },
        {
          "name": "全等三角形的判定（SAS）与平行线的判定",
          "content": "两边及其夹角分别相等的两个三角形全等（SAS）。两条直线被第三条直线所截，如果内错角相等，那么这两条直线平行。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "得到对边相等 $CD=AB$，对边平行 $CD\\parallel AB$，进而得到内错角 $\\angle CDE=\\angle ABF$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "点 $E$、$F$ 在 $BD$ 上",
          "m": "$B$、$F$、$E$、$D$ 在同一条直线上，$\\angle CED$ 与 $\\angle CEF$ 互补，$\\angle AFB$ 与 $\\angle AFE$ 互补。",
          "at": [
            [
              2,
              "$\\because$ 点 $E$、$F$ 在线段 $BD$ 上"
            ]
          ]
        },
        {
          "q": "$DE=BF$",
          "m": "加上 $CD=AB$ 和夹角 $\\angle CDE=\\angle ABF$，刚好凑齐 SAS 证明 $\\triangle CDE\\cong\\triangle ABF$。",
          "at": [
            [
              1,
              "$DE=BF$（已知）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$CE\\parallel AF$",
          "m": "证出内错角 $\\angle CEF=\\angle AFE$，就能推出 $CE\\parallel AF$。"
        }
      ],
      "idea": "由平行四边形的对边平行且相等证出 $\\triangle CDE\\cong\\triangle ABF$，得到 $\\angle CED=\\angle AFB$，再由等角的补角相等推出内错角 $\\angle CEF=\\angle AFE$，证得 $CE\\parallel AF$。",
      "steps": [
        {
          "title": "证明 $\\triangle CDE\\cong\\triangle ABF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore CD=AB$，$CD\\parallel AB$（平行四边形的对边平行且相等）",
            "$\\therefore\\angle CDE=\\angle ABF$（两直线平行，内错角相等）",
            "在 $\\triangle CDE$ 和 $\\triangle ABF$ 中：$CD=AB$，$\\angle CDE=\\angle ABF$，$DE=BF$（已知）",
            "$\\therefore\\triangle CDE\\cong\\triangle ABF$（SAS）",
            "$\\therefore\\angle CED=\\angle AFB$（全等三角形的对应角相等）"
          ],
          "why": "$CE$ 在 $\\triangle CDE$ 里，$AF$ 在 $\\triangle ABF$ 里，证这两个三角形全等能得到角相等。"
        },
        {
          "title": "由补角相等转化为内错角，证 $CE\\parallel AF$",
          "work": [
            "$\\because$ 点 $E$、$F$ 在线段 $BD$ 上",
            "$\\therefore\\angle CED+\\angle CEF=180^\\circ$，$\\angle AFB+\\angle AFE=180^\\circ$（平角的定义）",
            "$\\because\\angle CED=\\angle AFB$",
            "$\\therefore\\angle CEF=\\angle AFE$（等角的补角相等）",
            "$\\therefore CE\\parallel AF$（内错角相等，两直线平行）"
          ],
          "why": "$\\angle CED$ 和 $\\angle AFB$ 不是 $CE$、$AF$ 被 $BD$ 所截的内错角，必须换成它们的邻补角 $\\angle CEF$ 和 $\\angle AFE$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore CE\\parallel AF$（内错角相等，两直线平行）"
      ],
      "pitfalls": [
        "证出 $\\angle CED=\\angle AFB$ 后直接写 $CE\\parallel AF$，漏掉了转化成内错角 $\\angle CEF=\\angle AFE$ 这一步。"
      ],
      "summary": "平行四边形对角线上截等长线段证平行：先证一对三角形全等得等角，再借平角换成内错角证平行。"
    },
    "19": {
      "answer": "（1）$A_1(-2,3)$，$B_1(0,0)$，$C_1(-4,-2)$（见图解）；（2）$A_2(-5,-2)$ 或 $(5,-6)$；（3）$8$",
      "knowledge": [
        {
          "name": "图形的平移作图",
          "content": "平移一个三角形，只需按“右加左减、上加下减”分别算出三个顶点的对应坐标，描出新顶点后顺次连接即可。"
        },
        {
          "name": "绕格点旋转 $90^\\circ$ 的坐标求法",
          "content": "以旋转中心为直角顶点，把目标点相对于旋转中心的横向、纵向格数画成直角三角形，逆时针或顺时针转 $90^\\circ$ 时，两条直角边互换方向，长度不变。题目未指明旋转方向时，必须分逆时针和顺时针两种情况。"
        },
        {
          "name": "割补法求网格三角形面积",
          "content": "当三角形的三条边都不平行于坐标轴时，用刚好包住三角形的最小长方形面积，减去周围三个直角三角形的面积。"
        }
      ],
      "keys": [
        {
          "q": "$A(2,1)$，$B(4,-2)$，$C(0,-4)$",
          "src": "题图",
          "m": "先从网格坐标图准确读出原三角形三个顶点的坐标。",
          "at": [
            [
              1,
              "由题图读出 $A(2,1)$，$B(4,-2)$，$C(0,-4)$"
            ]
          ]
        },
        {
          "q": "先向左平移 $4$ 个单位，再向上平移 $2$ 个单位",
          "m": "每个顶点的横坐标减 $4$，纵坐标加 $2$。",
          "at": [
            [
              1,
              "把三个顶点的横坐标都减 $4$、纵坐标都加 $2$"
            ]
          ]
        },
        {
          "q": "绕点 $C$ 旋转 $90$ 度",
          "m": "最容易看漏的地方：没有说顺时针还是逆时针，必须分两种方向讨论，有两个答案。",
          "at": [
            [
              2,
              "题目未指明旋转方向，分逆时针和顺时针两种情况"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出点 $A_2$ 的坐标",
          "m": "写出逆时针和顺时针旋转 $90^\\circ$ 得到的两个坐标。"
        },
        {
          "goal": true,
          "q": "求出 $\\triangle A_2B_2C_2$ 的面积",
          "m": "旋转不改变三角形面积，直接求 $\\triangle ABC$ 的面积。"
        }
      ],
      "idea": "先读出 $A$、$B$、$C$ 的坐标；第（1）问横减 $4$ 纵加 $2$ 画出 $\\triangle A_1B_1C_1$；第（2）问按逆时针、顺时针两种方向绕点 $C$ 旋转 $90^\\circ$ 求 $A_2$；第（3）问由旋转全等用外接长方形割补法算 $\\triangle ABC$ 面积。",
      "steps": [
        {
          "title": "（1）求平移后的顶点并画 $\\triangle A_1B_1C_1$",
          "work": [
            "由题图读出 $A(2,1)$，$B(4,-2)$，$C(0,-4)$",
            "把三个顶点的横坐标都减 $4$、纵坐标都加 $2$，得：",
            "$A_1(2-4,\\ 1+2)=(-2,3)$",
            "$B_1(4-4,\\ -2+2)=(0,0)$",
            "$C_1(0-4,\\ -4+2)=(-4,-2)$",
            "在坐标系中描出 $A_1$、$B_1$、$C_1$ 并顺次连接，得到 $\\triangle A_1B_1C_1$（图中红色虚线三角形）"
          ],
          "why": "三角形平移后的位置由三个顶点的位置唯一确定。"
        },
        {
          "title": "（2）分逆时针、顺时针两种方向求点 $A_2$ 的坐标",
          "work": [
            "从点 $C(0,-4)$ 到点 $A(2,1)$，横向向右走了 $2-0=2$ 格，纵向向上走了 $1-(-4)=5$ 格",
            "题目未指明旋转方向，分逆时针和顺时针两种情况：",
            "① 绕点 $C$ 逆时针旋转 $90^\\circ$：原来的“向上 $5$ 格”转到“向左 $5$ 格”，“向右 $2$ 格”转到“向上 $2$ 格”（图中蓝色虚线）",
            "$\\therefore$ 点 $A_2$ 的坐标为 $(0-5,\\ -4+2)=(-5,-2)$",
            "② 绕点 $C$ 顺时针旋转 $90^\\circ$：原来的“向上 $5$ 格”转到“向右 $5$ 格”，“向右 $2$ 格”转到“向下 $2$ 格”（图中绿色虚线）",
            "$\\therefore$ 点 $A'_2$ 的坐标为 $(0+5,\\ -4-2)=(5,-6)$",
            "综上，点 $A_2$ 的坐标为 $(-5,-2)$ 或 $(5,-6)$"
          ],
          "why": "把从 $C$ 到 $A$ 拆成竖直 $5$ 格和水平 $2$ 格两条互相垂直的直角边，旋转 $90^\\circ$ 后两条边依然沿着网格线，不容易算错符号。"
        },
        {
          "title": "（3）用割补法求 $\\triangle A_2B_2C_2$ 的面积",
          "work": [
            "$\\because$ 旋转不改变图形的形状和大小，$\\therefore S_{\\triangle A_2B_2C_2}=S_{\\triangle ABC}$",
            "画包住 $\\triangle ABC$（图中淡橙色三角形）的最小长方形：横坐标从 $0$ 到 $4$（宽为 $4$），纵坐标从 $-4$ 到 $1$（高为 $5$）",
            "长方形面积 $=4\\times5=20$",
            "左上角直角三角形（直角边为 $2$ 和 $5$）的面积 $=\\dfrac{1}{2}\\times2\\times5=5$",
            "右上角直角三角形（直角边为 $2$ 和 $3$）的面积 $=\\dfrac{1}{2}\\times2\\times3=3$",
            "右下角直角三角形（直角边为 $4$ 和 $2$）的面积 $=\\dfrac{1}{2}\\times4\\times2=4$",
            "$\\therefore S_{\\triangle A_2B_2C_2}=S_{\\triangle ABC}=20-5-3-4=8$"
          ],
          "why": "$\\triangle ABC$ 的三条边都是斜的，直接算底和高很麻烦，用长方形减去周围三个直角三角形最准确。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore S_{\\triangle A_2B_2C_2}=S_{\\triangle ABC}=20-5-3-4=8$"
      ],
      "check": "检验旋转半径与垂直关系：$CA^2=2^2+5^2=29$；到 $A_2(-5,-2)$ 的距离平方为 $(-5-0)^2+(-2+4)^2=25+4=29$，且 $AA_2^2=(-5-2)^2+(-2-1)^2=49+9=58=CA^2+CA_2^2$；到 $A'_2(5,-6)$ 的距离平方为 $(5-0)^2+(-6+4)^2=25+4=29$，且 $(AA'_2)^2=(5-2)^2+(-6-1)^2=9+49=58=CA^2+(CA'_2)^2$，由勾股定理逆定理知均与 $CA$ 垂直且半径相等。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 395.34\"><polygon points=\"268.56,126.79 330.2,219.25 206.92,280.89\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"145.28,65.15 206.92,157.61 83.64,219.25\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"52.82\" y1=\"342.52\" x2=\"52.82\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.64\" y1=\"342.52\" x2=\"83.64\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"114.46\" y1=\"342.52\" x2=\"114.46\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.28\" y1=\"342.52\" x2=\"145.28\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"176.1\" y1=\"342.52\" x2=\"176.1\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.74\" y1=\"342.52\" x2=\"237.74\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.56\" y1=\"342.52\" x2=\"268.56\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.38\" y1=\"342.52\" x2=\"299.38\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"330.2\" y1=\"342.52\" x2=\"330.2\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.02\" y1=\"342.52\" x2=\"361.02\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"342.52\" x2=\"361.02\" y2=\"342.52\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"311.7\" x2=\"361.02\" y2=\"311.7\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"280.89\" x2=\"361.02\" y2=\"280.89\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"250.07\" x2=\"361.02\" y2=\"250.07\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"219.25\" x2=\"361.02\" y2=\"219.25\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"188.43\" x2=\"361.02\" y2=\"188.43\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"126.79\" x2=\"361.02\" y2=\"126.79\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"95.97\" x2=\"361.02\" y2=\"95.97\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"65.15\" x2=\"361.02\" y2=\"65.15\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"34.33\" x2=\"361.02\" y2=\"34.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"157.61\" x2=\"398\" y2=\"157.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"206.92\" y1=\"373.34\" x2=\"206.92\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,157.61 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M206.92,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"52.82\" y1=\"154.61\" x2=\"52.82\" y2=\"160.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"83.64\" y1=\"154.61\" x2=\"83.64\" y2=\"160.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"145.28\" y1=\"154.61\" x2=\"145.28\" y2=\"160.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"268.56\" y1=\"154.61\" x2=\"268.56\" y2=\"160.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"330.2\" y1=\"154.61\" x2=\"330.2\" y2=\"160.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"361.02\" y1=\"154.61\" x2=\"361.02\" y2=\"160.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"203.92\" y1=\"342.52\" x2=\"209.92\" y2=\"342.52\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"203.92\" y1=\"280.89\" x2=\"209.92\" y2=\"280.89\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"203.92\" y1=\"219.25\" x2=\"209.92\" y2=\"219.25\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"203.92\" y1=\"65.15\" x2=\"209.92\" y2=\"65.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polygon points=\"268.56,126.79 330.2,219.25 206.92,280.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"145.28,65.15 206.92,157.61 83.64,219.25\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"206.92\" y1=\"280.89\" x2=\"52.82\" y2=\"219.25\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"219.25\" x2=\"52.82\" y2=\"280.89\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.82\" y1=\"280.89\" x2=\"206.92\" y2=\"280.89\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"206.92\" y1=\"280.89\" x2=\"361.02\" y2=\"342.52\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.02\" y1=\"342.52\" x2=\"361.02\" y2=\"280.89\" stroke=\"#16a34a\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.02\" y1=\"280.89\" x2=\"206.92\" y2=\"280.89\" stroke=\"#16a34a\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"175.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"214.92\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"193.5\" y=\"178\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"48.82\" y=\"173.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-5</text><text x=\"79.64\" y=\"173.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"141.28\" y=\"173.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"264.56\" y=\"173.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"326.2\" y=\"173.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"357.02\" y=\"173.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"188.92\" y=\"346.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text><text x=\"188.92\" y=\"296.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"188.92\" y=\"223.25\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"188.92\" y=\"69.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><polyline points=\"210.26,272.53 201.9,269.19 198.56,277.54\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"210.26,272.53 218.62,275.87 215.27,284.23\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"268.56\" cy=\"126.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"275.56\" y=\"121.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"330.2\" cy=\"219.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"337.2\" y=\"224.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"206.92\" cy=\"280.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"212.92\" y=\"302.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"145.28\" cy=\"65.15\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"139.28\" y=\"55.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"206.92\" cy=\"157.61\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"213.92\" y=\"150.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"83.64\" cy=\"219.25\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"63.64\" y=\"207.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"52.82\" cy=\"219.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"30.82\" y=\"225.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"361.02\" cy=\"342.52\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"366.02\" y=\"356.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">A′<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "平移后的 $\\triangle A_1B_1C_1$ 及绕点 $C$ 逆时针、顺时针旋转 $90^\\circ$ 的位置",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "原三角形 $\\triangle ABC$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "平移后的 $\\triangle A_1B_1C_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "绕点 $C$ 逆时针旋转 $90^\\circ$ 得到的 $CA_2$，$A_2(-5,-2)$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "绕点 $C$ 顺时针旋转 $90^\\circ$ 得到的 $CA'_2$，$A'_2(5,-6)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问只想到逆时针旋转而漏掉顺时针旋转，少写一个解 $(5,-6)$。",
        "第（2）问误把旋转中心当成原点 $O$，而不是点 $C(0,-4)$。"
      ],
      "summary": "坐标系网格变换题：平移直接改坐标；旋转 $90^\\circ$ 没说方向必分顺逆两种；斜三角形面积用外接长方形减三个直角三角形。"
    },
    "20": {
      "answer": "（1）四边形 $ABCD$ 是菱形；（2）$OE=2\\sqrt{3}$",
      "knowledge": [
        {
          "name": "菱形的判定与性质",
          "content": "有一组邻边相等的平行四边形是菱形。菱形的四条边相等，两条对角线互相垂直平分，且每一条对角线平分一组对角。"
        },
        {
          "name": "等边三角形的判定与三角形外角定理",
          "content": "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。三角形的一个外角等于与它不相邻的两个内角的和。"
        }
      ],
      "keys": [
        {
          "q": "$AD\\parallel BC$，$AD=BC$",
          "m": "一组对边平行且相等，直接判定四边形 $ABCD$ 是平行四边形，同时提供内错角相等。",
          "at": [
            [
              1,
              "$\\because AD\\parallel BC$，$AD=BC$"
            ],
            [
              1,
              "$\\because AD\\parallel BC$，$\\therefore\\angle ADB=\\angle CBD$"
            ]
          ]
        },
        {
          "q": "$BD$ 平分 $\\angle ABC$",
          "m": "“角平分线 + 平行线”组合必出等腰三角形，能推得 $AB=AD$。",
          "at": [
            [
              1,
              "$\\because BD$ 平分 $\\angle ABC$"
            ]
          ]
        },
        {
          "q": "$AD=4$，$\\angle DAB=60^\\circ$",
          "m": "配合菱形邻边相等 $AB=AD$，得出 $\\triangle ABD$ 是等边三角形，$BD=4$、$\\angle ADB=60^\\circ$、$\\angle OAD=30^\\circ$。",
          "at": [
            [
              2,
              "$\\because AB=AD=4$，$\\angle DAB=60^\\circ$"
            ]
          ]
        },
        {
          "q": "延长 $AD$ 至点 $E$，使 $DE=BO$",
          "m": "$BO=OD$，所以 $DE=OD$，$\\triangle ODE$ 是等腰三角形，且 $\\angle ADB$ 是 $\\triangle ODE$ 的外角。",
          "at": [
            [
              3,
              "$\\because DE=BO$ 且 $BO=OD=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：四边形 $ABCD$ 是菱形",
          "m": "先证平行四边形，再证一组邻边相等。"
        },
        {
          "goal": true,
          "q": "求 $OE$ 的长",
          "m": "证出 $\\angle E=\\angle OAD=30^\\circ$，把求 $OE$ 转化为求 $OA$。"
        }
      ],
      "idea": "第（1）问先证平行四边形，再用“平行线 + 角平分线”得等腰推出邻边相等，证得菱形；第（2）问由 $60^\\circ$ 菱形得出等边 $\\triangle ABD$ 并算出 $OA=2\\sqrt{3}$，再利用 $DE=OD$ 和外角算出 $\\angle E=30^\\circ=\\angle OAD$，从而 $OE=OA$。",
      "steps": [
        {
          "title": "（1）证明四边形 $ABCD$ 是菱形",
          "work": [
            "$\\because AD\\parallel BC$，$AD=BC$",
            "$\\therefore$ 四边形 $ABCD$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）",
            "$\\because BD$ 平分 $\\angle ABC$",
            "$\\therefore\\angle ABD=\\angle CBD$（角平分线的定义）",
            "$\\because AD\\parallel BC$，$\\therefore\\angle ADB=\\angle CBD$（两直线平行，内错角相等）",
            "$\\therefore\\angle ABD=\\angle ADB$（等量代换）",
            "$\\therefore AB=AD$（等角对等边）",
            "$\\because$ 四边形 $ABCD$ 是平行四边形，且 $AB=AD$",
            "$\\therefore$ 四边形 $ABCD$ 是菱形（有一组邻边相等的平行四边形是菱形）"
          ],
          "why": "平行线把 $\\angle CBD$ 搬成 $\\angle ADB$，与 $\\angle ABD$ 相等，自然凑出邻边相等。"
        },
        {
          "title": "（2）利用等边 $\\triangle ABD$ 求出 $OD$ 和 $OA$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AB=AD=4$，$AC\\perp BD$，$BO=OD=\\dfrac{1}{2}BD$，$AC$ 平分 $\\angle DAB$（菱形的性质）",
            "$\\because AB=AD=4$，$\\angle DAB=60^\\circ$",
            "$\\therefore\\triangle ABD$ 是等边三角形（图中淡橙色三角形，有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore BD=AD=4$，$\\angle ADB=60^\\circ$（图中绿色角弧）",
            "$\\therefore BO=OD=\\dfrac{1}{2}\\times4=2$，$\\angle OAD=\\dfrac{1}{2}\\angle DAB=30^\\circ$（图中蓝色角弧）",
            "在 $\\mathrm{Rt}\\triangle AOD$ 中，$\\angle AOD=90^\\circ$，$AD=4$，$OD=2$",
            "$\\therefore OA=\\sqrt{AD^2-OD^2}=\\sqrt{4^2-2^2}=\\sqrt{12}=2\\sqrt{3}$（勾股定理）"
          ],
          "why": "含 $60^\\circ$ 角的菱形对角线分出等边三角形和含 $30^\\circ$ 角的直角三角形，把已知长度先算出来。"
        },
        {
          "title": "（2）证出 $\\triangle OAE$ 是等腰三角形，得 $OE=OA$",
          "work": [
            "$\\because DE=BO$ 且 $BO=OD=2$",
            "$\\therefore DE=OD=2$（图中红色短刻度）",
            "$\\therefore\\angle E=\\angle DOE$（等边对等角）",
            "$\\because$ 点 $E$ 在 $AD$ 的延长线上，$\\angle ADB$ 是 $\\triangle ODE$ 的外角",
            "$\\therefore\\angle E+\\angle DOE=\\angle ADB=60^\\circ$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "$\\therefore\\angle E=\\dfrac{60^\\circ}{2}=30^\\circ$（图中蓝色角弧）",
            "$\\because\\angle OAE=\\angle OAD=30^\\circ$",
            "$\\therefore\\angle E=\\angle OAE$",
            "$\\therefore OE=OA=2\\sqrt{3}$（等角对等边，图中蓝色粗实线）"
          ],
          "why": "看到 $DE=BO=OD$ 立刻想到等腰 $\\triangle ODE$，由外角 $60^\\circ$ 推出 $\\angle E=30^\\circ$，恰好与 $\\angle OAD$ 相等，免去了作高辅助线的麻烦。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore OE=OA=2\\sqrt{3}$"
      ],
      "check": "另法验证：过点 $D$ 作 $DF\\perp OE$ 于点 $F$，在等腰 $\\triangle ODE$ 中 $OD=DE=2$、$\\angle E=30^\\circ$，则 $DF=1$，$EF=\\sqrt{2^2-1^2}=\\sqrt{3}$，$OE=2EF=2\\sqrt{3}$，结果一致。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 289.26\"><polygon points=\"361.28,228.06 262.08,56.24 162.88,228.06\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"212.48,142.15 361.28,228.06 63.68,228.06\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"361.28,228.06 262.08,56.24 63.68,56.24 162.88,228.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.28\" y1=\"228.06\" x2=\"63.68\" y2=\"56.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"262.08\" y1=\"56.24\" x2=\"162.88\" y2=\"228.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"162.88\" y1=\"228.06\" x2=\"63.68\" y2=\"228.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.48\" y1=\"142.15\" x2=\"63.68\" y2=\"228.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.48\" y1=\"142.15\" x2=\"63.68\" y2=\"228.06\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.48\" y1=\"142.15\" x2=\"361.28\" y2=\"228.06\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.88\" y1=\"188.1\" x2=\"182.48\" y2=\"182.1\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"113.28\" y1=\"234.06\" x2=\"113.28\" y2=\"222.06\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"242.48\" y1=\"102.19\" x2=\"232.08\" y2=\"96.19\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"220.27,146.65 215.77,154.44 207.98,149.94\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M87.93,214.06 A28,28 0 0,1 91.68,228.06\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M333.28,228.06 A28,28 0 0,1 337.03,214.06\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M173.88,209.01 A22,22 0 0,1 184.88,228.06\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M175.88,205.54 A26,26 0 0,1 188.88,228.06\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"115.76\" y=\"215.66\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">30°</text><text x=\"299.28\" y=\"215.66\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">30°</text><text x=\"191.65\" y=\"211.20\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\" text-anchor=\"middle\">60°</text><circle cx=\"361.28\" cy=\"228.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"369.28\" y=\"234.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"262.08\" cy=\"56.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"269.08\" y=\"50.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"63.68\" cy=\"56.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.68\" y=\"50.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"162.88\" cy=\"228.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"158.88\" y=\"248.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"63.68\" cy=\"228.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.68\" y=\"234.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"212.48\" cy=\"142.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.48\" y=\"140.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text></svg>",
          "caption": "第（2）问：由等边 $\\triangle ABD$ 与等腰 $\\triangle ODE$ 推出等腰 $\\triangle OAE$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等边 $\\triangle ABD$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "等腰 $\\triangle OAE$（$OE=OA=2\\sqrt{3}$，两底角均为 $30^\\circ$）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等线段 $BO=OD=DE=2$ 的短刻度"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "外角 $\\angle ADB=60^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把条件 $DE=BO$ 看成 $DE=BD=4$，导致算错 $\\angle E$ 和 $OE$。"
      ],
      "summary": "“平行 + 角平分线”出等腰三角形；遇 $60^\\circ$ 菱形和等长延长线，多用外角定理导角找等腰三角形。"
    },
    "21": {
      "answer": "（1）是，$40=11^2-9^2$；（2）成立；（3）不一定：当 $m-n=3$ 或 $7$ 时是“和谐数”，当 $m-n=1$ 或 $5$ 时不是“和谐数”",
      "knowledge": [
        {
          "name": "用字母表示连续正奇数",
          "content": "任意两个连续正奇数可以写成 $2k-1$ 和 $2k+1$（其中 $k$ 为正整数）。当 $k=1$ 时是 $1$ 和 $3$，$k=2$ 时是 $3$ 和 $5$，正好覆盖所有连续正奇数对。"
        },
        {
          "name": "平方差公式与整除判定",
          "content": "$(2k+1)^2-(2k-1)^2=8k$。一个正整数是“和谐数”，当且仅当这个正整数是 $8$ 的正整数倍。判断含两个字母的式子能否被 $8$ 整除时，把式子拆成已知整除部分的线性组合。"
        }
      ],
      "keys": [
        {
          "q": "两个连续正奇数的平方差",
          "m": "设两连续正奇数为 $2k-1$ 与 $2k+1$（$k$ 为正整数），平方差恒等于 $8k$，即“和谐数”就是 $8$ 的正整数倍。",
          "at": [
            [
              1,
              "$40=121-81=11^2-9^2$"
            ],
            [
              2,
              "设任意两个连续正奇数为 $2k-1$ 和 $2k+1$（$k$ 为正整数）"
            ]
          ]
        },
        {
          "q": "$m$，$n$ 为正整数，且 $m>n$",
          "m": "$m-n$ 是正整数；又 $9^2-(m-n)^2$ 是正整数，所以 $m-n$ 只能取 $1$ 到 $8$ 之间的整数。",
          "at": [
            [
              3,
              "设 $d=m-n$，$\\because m$、$n$ 为正整数且 $m>n$，$\\therefore d$ 为正整数"
            ]
          ]
        },
        {
          "q": "$9^2-(m-n)^2$ 和 $m+n-1$ 都是“和谐数”",
          "m": "分别由“都是 $8$ 的正整数倍”列出条件：求出所有满足条件的 $m-n$，并设 $m+n-1=8p$（$p$ 为正整数）。",
          "at": [
            [
              3,
              "$\\because 9^2-d^2=81-d^2$ 是“和谐数”"
            ],
            [
              4,
              "$\\because m+n-1$ 是“和谐数”，可设 $m+n-1=8p$（$p$ 为正整数）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "判断 $40$ 是否为“和谐数”",
          "m": "由 $8k=40$ 算出 $k=5$，验证 $40$ 能否写成两个连续正奇数 $9$ 和 $11$ 的平方差。"
        },
        {
          "goal": true,
          "q": "判断 $7m-5n-3$ 是否为“和谐数”",
          "m": "把 $7m-5n-3$ 拆成 $(m+n-1)$ 和 $(m-n)$ 的组合，对 $m-n$ 的每个可能值逐一检验。"
        }
      ],
      "idea": "第（1）问用 $11^2-9^2=40$ 直接验证；第（2）问设两连续正奇数为 $2k-1$ 与 $2k+1$ 证明平方差等于 $8k$，同时指出正整数是“和谐数”等价于这个正整数是 $8$ 的正整数倍；第（3）问先找出 $m-n$ 的所有可能值 $1$、$3$、$5$、$7$，再把 $7m-5n-3$ 拆成 $(m+n-1)+6(m-n)-2$ 逐一分类检验。",
      "steps": [
        {
          "title": "（1）判断 $40$ 是否为“和谐数”",
          "work": [
            "$40$ 是“和谐数”",
            "理由：$40=121-81=11^2-9^2$",
            "$9$ 和 $11$ 是两个连续正奇数，所以 $40$ 是“和谐数”"
          ],
          "why": "观察题干例子 $8=3^2-1^2$、$16=5^2-3^2$、$24=7^2-5^2$，分别是 $8\\times1$、$8\\times2$、$8\\times3$，那么 $40=8\\times5$ 对应的就是第 $5$ 对连续正奇数 $9$ 和 $11$。"
        },
        {
          "title": "（2）证明“和谐数都能被 $8$ 整除”成立",
          "work": [
            "这条性质成立",
            "设任意两个连续正奇数为 $2k-1$ 和 $2k+1$（$k$ 为正整数）",
            "$(2k+1)^2-(2k-1)^2=[(2k+1)+(2k-1)][(2k+1)-(2k-1)]$（平方差公式）",
            "$=4k\\times2=8k$",
            "$\\because k$ 为正整数，$\\therefore 8k$ 能被 $8$ 整除，即任意“和谐数”都能被 $8$ 整除",
            "反过来，任意一个 $8$ 的正整数倍 $8k$（$k$ 为正整数）都可以写成 $(2k+1)^2-(2k-1)^2$，所以一个正整数是“和谐数”，当且仅当这个正整数是 $8$ 的正整数倍"
          ],
          "why": "最后补上反过来的结论，第（3）问就能直接用“是否为 $8$ 的正整数倍”来判断一个数是不是“和谐数”。"
        },
        {
          "title": "（3）找出 $m-n$ 的所有可能值",
          "work": [
            "设 $d=m-n$，$\\because m$、$n$ 为正整数且 $m>n$，$\\therefore d$ 为正整数",
            "$\\because 9^2-d^2=81-d^2$ 是“和谐数”，$\\therefore 81-d^2$ 必须是 $8$ 的正整数倍",
            "$\\because 81-d^2>0$，$\\therefore d^2<81$，即 $d$ 只能从 $1$，$2$，$3$，$4$，$5$，$6$，$7$，$8$ 中取",
            "逐一检验这 $8$ 个数：",
            "当 $d=1$ 时，$81-1=80=8\\times10$（是）；当 $d=2$ 时，$81-4=77$（不能被 $8$ 整除）",
            "当 $d=3$ 时，$81-9=72=8\\times9$（是）；当 $d=4$ 时，$81-16=65$（不能被 $8$ 整除）",
            "当 $d=5$ 时，$81-25=56=8\\times7$（是）；当 $d=6$ 时，$81-36=45$（不能被 $8$ 整除）",
            "当 $d=7$ 时，$81-49=32=8\\times4$（是）；当 $d=8$ 时，$81-64=17$（不能被 $8$ 整除）",
            "$\\therefore d=m-n$ 的值只能是 $1$，$3$，$5$，$7$"
          ],
          "why": "$9^2-d^2$ 是“和谐数”并不要求 $d$ 必须是与 $9$ 相邻的奇数 $7$，只要结果 $81-d^2$ 能写成另一对连续正奇数的平方差（也就是 $8$ 的正整数倍）就成立。"
        },
        {
          "title": "（3）拆项并分类检验 $7m-5n-3$",
          "work": [
            "$\\because m+n-1$ 是“和谐数”，可设 $m+n-1=8p$（$p$ 为正整数），即 $m+n=8p+1$",
            "验证 $m$、$n$ 是否存在：由 $m+n=8p+1$（奇数）与 $m-n=d$（$1$、$3$、$5$、$7$ 都是奇数），解得 $m=\\dfrac{8p+1+d}{2}$，$n=\\dfrac{8p+1-d}{2}$；因为 $p\\ge 1$ 且 $d\\le 7$，所以 $8p+1-d\\ge 2$，$m$、$n$ 均为正整数且 $m>n$，四个 $d$ 值都能取到",
            "把 $7m-5n-3$ 拆成 $(m+n-1)$ 与 $(m-n)$ 的组合：",
            "$7m-5n-3=(m+n-1)+6(m-n)-2=8p+6d-2$",
            "因为 $p\\ge 1$、$d\\ge 1$，所以 $8p+6d-2\\ge 8+6-2=12>0$，一定是正整数",
            "① 当 $d=1$ 时，$8p+6\\times1-2=8p+4$，除以 $8$ 余 $4$，不是“和谐数”（例如取 $p=1$ 即 $m=5$，$n=4$ 时，得 $7\\times5-5\\times4-3=12$，不能被 $8$ 整除）",
            "② 当 $d=3$ 时，$8p+6\\times3-2=8p+16=8(p+2)$，是 $8$ 的正整数倍，是“和谐数”",
            "③ 当 $d=5$ 时，$8p+6\\times5-2=8p+28=8(p+3)+4$，除以 $8$ 余 $4$，不是“和谐数”（例如取 $p=1$ 即 $m=7$，$n=2$ 时，得 $7\\times7-5\\times2-3=36$，不能被 $8$ 整除）",
            "④ 当 $d=7$ 时，$8p+6\\times7-2=8p+40=8(p+5)$，是 $8$ 的正整数倍，是“和谐数”",
            "综上，$7m-5n-3$ 不一定是“和谐数”：当 $m-n=3$ 或 $7$ 时是“和谐数”，当 $m-n=1$ 或 $5$ 时不是“和谐数”"
          ],
          "why": "要让 $7m-5n-3$ 里出现已知的 $(m+n-1)$ 和 $(m-n)$，先凑系数：$1\\times(m+n)+6\\times(m-n)=7m-5n$，再补常数项 $-1-2=-3$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "综上，$7m-5n-3$ 不一定是“和谐数”：当 $m-n=3$ 或 $7$ 时是“和谐数”，当 $m-n=1$ 或 $5$ 时不是“和谐数”"
      ],
      "pitfalls": [
        "看到 $9^2-(m-n)^2$ 是“和谐数”就想当然认为 $m-n$ 只能等于 $7$，忽略了 $9^2-1^2=80=21^2-19^2$、$9^2-3^2=72=19^2-17^2$、$9^2-5^2=56=15^2-13^2$ 也都是“和谐数”，从而错答“一定是和谐数”。"
      ],
      "summary": "新定义整除探究题：先把新定义等价转化成简单的整除特征（$8$ 的正整数倍），再把未知式子拆成已知条件的组合，不遗漏地分类讨论。"
    },
    "22": {
      "answer": "（1）甲种单价 $30$ 元/件，乙种单价 $40$ 元/件；（2）购进甲种 $133$ 件、乙种 $67$ 件时费用最少，最少费用为 $6670$ 元",
      "knowledge": [
        {
          "name": "列分式方程解应用题",
          "content": "用“总价 $\\div$ 单价 $=$ 数量”表示两种商品的购买数量，根据数量相等列分式方程。解完分式方程后，必须把解代入最简公分母检验是否为 $0$，且检验是否合乎实际。"
        },
        {
          "name": "一次函数的增减性求最值",
          "content": "一次函数 $w=km+b$ 中，当 $k<0$ 时，$w$ 随 $m$ 的增大而减小。要求 $w$ 的最小值，就在 $m$ 允许取到的范围里取最大的整数。"
        }
      ],
      "keys": [
        {
          "q": "每件乙种文创产品的价格比每件甲种文创产品的价格多 $10$ 元",
          "m": "设甲种单价为 $x$ 元/件，则乙种单价为 $(x+10)$ 元/件。",
          "at": [
            [
              1,
              "设甲种文创产品的单价为 $x$ 元/件，则乙种文创产品的单价为 $(x+10)$ 元/件"
            ]
          ]
        },
        {
          "q": "用 $300$ 元购进甲种文创产品的数量与用 $400$ 元购进乙种文创产品的数量相同",
          "m": "写出相等关系 $\\dfrac{300}{x}=\\dfrac{400}{x+10}$。",
          "at": [
            [
              1,
              "$\\dfrac{300}{x}=\\dfrac{400}{x+10}$"
            ]
          ]
        },
        {
          "q": "共 $200$ 件",
          "m": "设购进甲种 $m$ 件，则购进乙种 $(200-m)$ 件。",
          "at": [
            [
              2,
              "设购进甲种文创产品 $m$ 件，则购进乙种文创产品 $(200-m)$ 件"
            ]
          ]
        },
        {
          "q": "购进甲种文创产品的件数不超过乙种文创产品件数的 $2$ 倍",
          "m": "“不超过”就是“$\\le$”，列出不等式 $m\\le 2(200-m)$，注意 $m$ 必须取整数。",
          "at": [
            [
              2,
              "$m\\le 2(200-m)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求甲、乙两种文创产品的单价",
          "m": "解分式方程并检验，写出两种单价。"
        },
        {
          "goal": true,
          "q": "求出购买文创产品的最少费用及相应的购买方案",
          "m": "写出总费用关于 $m$ 的一次函数，结合 $m$ 的最大整数值求出最少费用和方案。"
        }
      ],
      "idea": "第（1）问以购买数量相等列分式方程并检验；第（2）问先由数量限制解出甲种件数 $m$ 的最大整数值，再写出总费用的一次函数，根据斜率正负确定取最大值 $m=133$ 时费用最少。",
      "steps": [
        {
          "title": "（1）列分式方程求甲、乙两种产品的单价",
          "work": [
            "设甲种文创产品的单价为 $x$ 元/件，则乙种文创产品的单价为 $(x+10)$ 元/件",
            "相等关系：$300$ 元购进甲种的数量 $=400$ 元购进乙种的数量",
            "$\\dfrac{300}{x}=\\dfrac{400}{x+10}$",
            "$300(x+10)=400x$（方程两边同乘最简公分母 $x(x+10)$）",
            "$300x+3000=400x$（去括号）",
            "$3000=100x$（移项、合并同类项）",
            "$x=30$（两边都除以 $100$）",
            "经检验，当 $x=30$ 时 $x(x+10)=30\\times40=1200\\ne 0$，$\\therefore x=30$ 是原分式方程的解，且合乎实际",
            "$x+10=30+10=40$（元/件）",
            "答：甲种文创产品单价为 $30$ 元/件，乙种文创产品单价为 $40$ 元/件"
          ],
          "why": "单价已知差值、总价给定、数量相等，设较便宜的甲种单价为 $x$ 最方便。"
        },
        {
          "title": "（2）求甲种件数 $m$ 的取值范围",
          "work": [
            "设购进甲种文创产品 $m$ 件，则购进乙种文创产品 $(200-m)$ 件，总费用为 $w$ 元",
            "$m\\le 2(200-m)$（甲种件数不超过乙种件数的 $2$ 倍）",
            "$m\\le 400-2m$（去括号）",
            "$3m\\le 400$（移项、合并）",
            "$m\\le\\dfrac{400}{3}=133\\dfrac{1}{3}$（两边都除以 $3$）",
            "$\\because m$ 为非负整数，$\\therefore m$ 的最大整数值为 $133$"
          ],
          "why": "先定出 $m$ 能取的最大值，后面判断单调性后就能直接取端点。"
        },
        {
          "title": "（2）列费用函数，求最少费用和购买方案",
          "work": [
            "$w=30m+40(200-m)$（总费用 $=$ 甲种费用 $+$ 乙种费用）",
            "$w=30m+8000-40m$（去括号）",
            "$w=-10m+8000$（合并同类项）",
            "$\\because$ 一次项系数 $-10<0$，$\\therefore w$ 随 $m$ 的增大而减小",
            "$\\therefore$ 当 $m$ 取最大整数 $133$ 时，$w$ 最小",
            "此时最少费用 $w=-10\\times133+8000=6670$（元），乙种件数为 $200-133=67$（件）",
            "答：购进甲种文创产品 $133$ 件、乙种文创产品 $67$ 件时费用最少，最少费用为 $6670$ 元"
          ],
          "why": "甲种比乙种便宜 $10$ 元，所以甲种买得越多、总费用越低，在允许范围内尽量多买甲种。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "此时最少费用 $w=-10\\times133+8000=6670$（元），乙种件数为 $200-133=67$（件）"
      ],
      "check": "验算方案：$133\\le 2\\times67=134$ 满足限制；总费用 $30\\times133+40\\times67=3990+2680=6670$ 元；若甲买 $134$ 件则乙买 $66$ 件，$134>2\\times66=132$ 超出限制，所以 $133$ 件确实是最优方案。",
      "pitfalls": [
        "第（1）问解分式方程忘记写“经检验”，解答题会被扣步骤分。",
        "第（2）问把 $m\\le 133\\dfrac{1}{3}$ 错取成 $m=134$，忘记向上取整会违反不超过 $2$ 倍的条件。"
      ],
      "summary": "分式方程与最值优化综合题：解分式方程必验根；求费用最值先解自变量的整数范围，再用一次函数的增减性选端点。"
    },
    "23": {
      "answer": "（1）正方形；矩形；（2）$DF=N'F$；（3）$\\dfrac{2\\sqrt{3}}{3}$ 或 $\\dfrac{4\\sqrt{3}}{3}$",
      "knowledge": [
        {
          "name": "折叠的性质与折痕特征",
          "content": "折叠前后的两个图形全等，对应边相等、对应角相等；折痕所在直线垂直平分任意一对对应点的连线。"
        },
        {
          "name": "直角三角形全等的判定（HL）与含 $30^\\circ$ 角的直角三角形",
          "content": "斜边和一条直角边分别相等的两个直角三角形全等（HL）。在含 $30^\\circ$ 角的直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，三边之比为 $1:\\sqrt{3}:2$。"
        }
      ],
      "keys": [
        {
          "q": "矩形纸片 $ABCD$，其中 $AB=3$，$BC=3+2\\sqrt{3}$",
          "m": "折出正方形 $ABMN$ 的边长为 $3$ 后，剩下的矩形 $NMCD$ 宽 $MN=3$、长 $MC=ND=2\\sqrt{3}$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AB=3$，$BC=3+2\\sqrt{3}$"
            ]
          ]
        },
        {
          "q": "使 $\\angle NME=30^\\circ$，将 $\\triangle MNE$ 沿 $ME$ 折叠得到 $\\triangle MN'E$",
          "m": "在含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle MNE$ 里能算出 $NE=\\sqrt{3}$，正好是 $ND$ 的一半；同时折叠得 $EN'=EN=\\sqrt{3}$、$\\angle MN'E=90^\\circ$。",
          "at": [
            [
              2,
              "$\\angle NME=30^\\circ$"
            ],
            [
              3,
              "由折叠的性质得 $EN'=EN=\\sqrt{3}$"
            ]
          ]
        },
        {
          "q": "使点 $M$ 落在直线 $MC$ 上的点 $M'$",
          "m": "易看漏的词是“直线 $MC$”：点 $M'$ 既可以落在线段 $MC$ 上，也可以落在 $MC$ 的延长线上；同时折痕 $HG$ 垂直平分 $MM'$。",
          "at": [
            [
              4,
              "$\\because$ 折叠使点 $M$ 落在直线 $MC$ 上的点 $M'$ 处，折痕为 $HG$"
            ]
          ]
        },
        {
          "q": "$\\triangle HM'F$ 是直角三角形",
          "m": "先算出 $\\angle M'HF=60^\\circ$ 固定不变，所以直角只能在顶点 $M'$ 或顶点 $F$ 处，必须分两种情况。",
          "at": [
            [
              5,
              "情况①：当 $\\angle HM'F=90^\\circ$ 时"
            ],
            [
              6,
              "情况②：当 $\\angle HFM'=90^\\circ$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$DF=N'F$",
          "m": "连接 $EF$，用 HL 证明 $\\mathrm{Rt}\\triangle EDF\\cong\\mathrm{Rt}\\triangle EN'F$。"
        },
        {
          "goal": true,
          "q": "直接写出 $MG$ 的长",
          "m": "两种直角情况分别求出 $MH$，再在含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle MGH$ 中求 $MG$。"
        }
      ],
      "idea": "第（1）问由折叠得邻边相等且三个角是直角判定正方形 $ABMN$，余下矩形 $NMCD$；第（2）问先算出 $NE=DE=EN'=\\sqrt{3}$，连 $EF$ 用 HL 证全等；第（3）问算出 $\\triangle MCF$ 边长并发现 $\\angle M'HF=60^\\circ$ 恒定，分 $\\angle HM'F=90^\\circ$ 与 $\\angle HFM'=90^\\circ$ 两种情况分别求 $MG$。",
      "steps": [
        {
          "title": "（1）判断四边形 $ABMN$ 和四边形 $NMCD$ 的形状",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=3$，$BC=3+2\\sqrt{3}$",
            "$\\therefore\\angle A=\\angle ABC=\\angle C=\\angle D=90^\\circ$，$AD=BC=3+2\\sqrt{3}$，$CD=AB=3$（矩形的性质）",
            "由折叠得 $BM=BA=3$，$\\angle BMN=\\angle A=90^\\circ$（折叠前后对应边相等、对应角相等）",
            "$\\because$ 四边形 $ABMN$ 中 $\\angle A=\\angle ABM=\\angle BMN=90^\\circ$，且 $AB=BM$",
            "$\\therefore$ 四边形 $ABMN$ 是正方形（有三个角是直角的四边形是矩形，有一组邻边相等的矩形是正方形）",
            "$\\therefore MN=AB=3$，$\\angle NMC=180^\\circ-\\angle BMN=90^\\circ$",
            "$\\because$ 四边形 $NMCD$ 中 $\\angle NMC=\\angle C=\\angle D=90^\\circ$，且 $MC=BC-BM=2\\sqrt{3}\\ne CD=3$",
            "$\\therefore$ 四边形 $NMCD$ 是矩形"
          ],
          "why": "先算清 $MC=2\\sqrt{3}\\ne 3$，确认 $NMCD$ 是矩形而不是正方形，后面的边长计算都要用到这两个数。"
        },
        {
          "title": "（2）计算 $NE$、$DE$ 的长",
          "work": [
            "在矩形 $NMCD$ 中，$MN=CD=3$，$ND=MC=2\\sqrt{3}$，$\\angle MNE=\\angle D=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle MNE$ 中，$\\angle MNE=90^\\circ$，$\\angle NME=30^\\circ$（图中橙色角弧），$MN=3$",
            "设 $NE=x$（$x>0$），则 $ME=2x$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
            "由勾股定理得 $x^2+3^2=(2x)^2$，$x^2+9=4x^2$，$3x^2=9$，$x^2=3$",
            "$\\therefore x=\\sqrt{3}$，即 $NE=\\sqrt{3}$",
            "$\\therefore DE=ND-NE=2\\sqrt{3}-\\sqrt{3}=\\sqrt{3}$"
          ],
          "why": "算出 $NE$ 恰好等于 $ND$ 的一半，才能发现 $DE=NE=EN'$ 这个隐藏的相等关系。"
        },
        {
          "title": "（2）连接 $EF$，用 HL 证明 $DF=N'F$",
          "work": [
            "连接 $EF$（第一幅图中红色虚线）",
            "由折叠的性质得 $EN'=EN=\\sqrt{3}$，$\\angle MN'E=\\angle MNE=90^\\circ$",
            "$\\therefore ED=EN'=\\sqrt{3}$（图中绿色短刻度），$\\angle EN'F=180^\\circ-\\angle MN'E=90^\\circ=\\angle D$",
            "在 $\\mathrm{Rt}\\triangle EDF$（第一幅图中淡红色三角形）和 $\\mathrm{Rt}\\triangle EN'F$（第一幅图中淡蓝色三角形）中：$EF=EF$（公共斜边），$ED=EN'$",
            "$\\therefore\\mathrm{Rt}\\triangle EDF\\cong\\mathrm{Rt}\\triangle EN'F$（HL）",
            "$\\therefore DF=N'F$（全等三角形的对应边相等）"
          ],
          "why": "要证的两条线段 $DF$ 和 $N'F$ 有公共端点 $F$，连接 $EF$ 就把它们分别放进两个共用斜边的直角三角形里。"
        },
        {
          "title": "（3）求 $\\triangle MCF$ 的边长，并确定 $\\angle M'HF=60^\\circ$",
          "work": [
            "在图 2 中，由折叠得 $\\angle N'ME=\\angle NME=30^\\circ$，$\\therefore\\angle NMN'=60^\\circ$",
            "$\\therefore\\angle FMC=\\angle NMC-\\angle NMN'=90^\\circ-60^\\circ=30^\\circ$",
            "在 $\\mathrm{Rt}\\triangle MCF$ 中，$\\angle C=90^\\circ$，$\\angle FMC=30^\\circ$，$MC=2\\sqrt{3}$",
            "设 $CF=y$（$y>0$），则 $MF=2y$，由勾股定理 $y^2+(2\\sqrt{3})^2=(2y)^2$ 得 $3y^2=12$，$y=2$",
            "$\\therefore CF=2$，$MF=4$，$\\angle MFC=60^\\circ$",
            "$\\because$ 折叠使点 $M$ 落在直线 $MC$ 上的点 $M'$ 处，折痕为 $HG$",
            "$\\therefore HG\\perp MC$，$MG=M'G$，$HM=HM'$，$\\angle HM'G=\\angle HMG=30^\\circ$（折叠的性质，折痕垂直平分对应点连线）",
            "$\\because\\angle M'HF$ 是 $\\triangle MHM'$ 的外角",
            "$\\therefore\\angle M'HF=\\angle HMG+\\angle HM'G=30^\\circ+30^\\circ=60^\\circ$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "$\\because\\angle M'HF=60^\\circ\\ne 90^\\circ$，$\\therefore\\triangle HM'F$ 为直角三角形只有 $\\angle HM'F=90^\\circ$ 和 $\\angle HFM'=90^\\circ$ 两种情况"
          ],
          "why": "先算出不变的角 $\\angle M'HF=60^\\circ$，就能立刻排除 $\\angle M'HF=90^\\circ$，只剩两种直角情况。"
        },
        {
          "title": "（3）情况①：当 $\\angle HM'F=90^\\circ$ 时，求 $MG$",
          "work": [
            "情况①：当 $\\angle HM'F=90^\\circ$ 时（第二幅图上方红色虚线），点 $M'$ 落在线段 $MC$ 上",
            "在 $\\mathrm{Rt}\\triangle HM'F$ 中，$\\angle HM'F=90^\\circ$，$\\angle M'HF=60^\\circ$，$\\therefore\\angle HFM'=30^\\circ$",
            "$\\therefore HF=2HM'=2MH$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半，且 $HM'=MH$）",
            "$\\because MH+HF=MF=4$，$\\therefore MH+2MH=4$，解得 $MH=\\dfrac{4}{3}$",
            "在 $\\mathrm{Rt}\\triangle MGH$ 中，$\\angle MGH=90^\\circ$，$\\angle HMG=30^\\circ$，$\\therefore HG=\\dfrac{1}{2}MH=\\dfrac{2}{3}$",
            "由勾股定理得 $MG=\\sqrt{MH^2-HG^2}=\\sqrt{\\left(\\dfrac{4}{3}\\right)^2-\\left(\\dfrac{2}{3}\\right)^2}=\\sqrt{\\dfrac{12}{9}}=\\dfrac{2\\sqrt{3}}{3}$",
            "检验：$MG=\\dfrac{2\\sqrt{3}}{3}<2\\sqrt{3}=MC$，$MH=\\dfrac{4}{3}<4=MF$，点 $G$、$H$ 都在边上，满足条件"
          ],
          "why": "利用 $MH+HF=4$ 把 $HF$ 换成 $2MH$，直接算出 $MH$，不用去算复杂的线段差。"
        },
        {
          "title": "（3）情况②：当 $\\angle HFM'=90^\\circ$ 时，求 $MG$",
          "work": [
            "情况②：当 $\\angle HFM'=90^\\circ$ 时（第二幅图下方蓝色虚线），点 $M'$ 落在 $MC$ 的延长线上",
            "在 $\\mathrm{Rt}\\triangle HM'F$ 中，$\\angle HFM'=90^\\circ$，$\\angle M'HF=60^\\circ$，$\\therefore\\angle HM'F=30^\\circ$",
            "$\\therefore HF=\\dfrac{1}{2}HM'=\\dfrac{1}{2}MH$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半，且 $HM'=MH$）",
            "$\\because MH+HF=MF=4$，$\\therefore MH+\\dfrac{1}{2}MH=4$，$\\dfrac{3}{2}MH=4$，解得 $MH=\\dfrac{8}{3}$",
            "在 $\\mathrm{Rt}\\triangle MGH$ 中，$\\angle MGH=90^\\circ$，$\\angle HMG=30^\\circ$，$\\therefore HG=\\dfrac{1}{2}MH=\\dfrac{4}{3}$",
            "由勾股定理得 $MG=\\sqrt{MH^2-HG^2}=\\sqrt{\\left(\\dfrac{8}{3}\\right)^2-\\left(\\dfrac{4}{3}\\right)^2}=\\sqrt{\\dfrac{48}{9}}=\\dfrac{4\\sqrt{3}}{3}$",
            "检验：$MG=\\dfrac{4\\sqrt{3}}{3}<2\\sqrt{3}=MC$，$MH=\\dfrac{8}{3}<4=MF$，点 $G$、$H$ 都在边上，满足条件",
            "综上，$MG$ 的长为 $\\dfrac{2\\sqrt{3}}{3}$ 或 $\\dfrac{4\\sqrt{3}}{3}$"
          ],
          "why": "题干写的是“落在直线 $MC$ 上”，允许点 $M'$ 落在 $MC$ 延长线上，只要折痕的端点 $G$、$H$ 仍在线段 $MC$ 和 $MF$ 上就成立。"
        }
      ],
      "crux": 4,
      "end": [
        6,
        "综上，$MG$ 的长为 $\\dfrac{2\\sqrt{3}}{3}$ 或 $\\dfrac{4\\sqrt{3}}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 357.43\"><polygon points=\"196.23,69.28 326.94,69.28 326.94,144.75\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"196.23,69.28 261.59,182.49 326.94,144.75\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"65.51,295.69 326.94,295.69 326.94,69.28 65.51,69.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.51\" y1=\"295.69\" x2=\"196.23\" y2=\"69.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.51\" y1=\"295.69\" x2=\"326.94\" y2=\"144.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.23\" y1=\"69.28\" x2=\"261.59\" y2=\"182.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.23\" y1=\"69.28\" x2=\"326.94\" y2=\"144.75\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"317.94,69.28 317.94,78.28 326.94,78.28\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"257.09,174.69 264.88,170.19 269.38,177.99\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"65.51,78.28 74.51,78.28 74.51,69.28\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"130.87\" y1=\"64.28\" x2=\"130.87\" y2=\"74.28\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"261.59\" y1=\"64.28\" x2=\"261.59\" y2=\"74.28\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"233.24\" y1=\"123.38\" x2=\"224.58\" y2=\"128.38\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M65.51,269.69 A26,26 0 0,1 78.51,273.18\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"92.68\" y=\"216.45\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#f59e0b\" text-anchor=\"middle\">30°</text><circle cx=\"65.51\" cy=\"295.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.51\" y=\"307.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"326.94\" cy=\"295.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"334.94\" y=\"307.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"326.94\" cy=\"69.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"334.94\" y=\"65.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"65.51\" cy=\"69.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.51\" y=\"65.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"196.23\" cy=\"69.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192.23\" y=\"59.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"326.94\" cy=\"144.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"335.94\" y=\"148.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"261.59\" cy=\"182.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"263.59\" y=\"200.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N′</text></svg>",
          "caption": "第（2）问：连接 $EF$，证明 $\\mathrm{Rt}\\triangle EDF\\cong\\mathrm{Rt}\\triangle EN'F$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新作辅助线 $EF$ 及淡红色 $\\mathrm{Rt}\\triangle EDF$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "淡蓝色 $\\mathrm{Rt}\\triangle EN'F$，与 $\\mathrm{Rt}\\triangle EDF$ 全等"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等线段 $NE=ED=EN'=\\sqrt{3}$ 的短刻度"
            },
            {
              "color": "#f59e0b",
              "style": "mark",
              "label": "已知角 $\\angle NME=30^\\circ$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 489.5\"><polygon points=\"135.48,155.18 217.13,202.32 298.78,60.89\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"217.13,327.25 380.44,421.54 298.78,280.11\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"53.82,202.32 298.78,202.32 298.78,60.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.48\" y1=\"155.18\" x2=\"135.48\" y2=\"202.32\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.48\" y1=\"155.18\" x2=\"217.13\" y2=\"202.32\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"217.13\" y1=\"202.32\" x2=\"298.78\" y2=\"60.89\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"53.82,421.54 298.78,421.54 298.78,280.11\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.78\" y1=\"421.54\" x2=\"380.44\" y2=\"421.54\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"217.13\" y1=\"327.25\" x2=\"217.13\" y2=\"421.54\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"217.13\" y1=\"327.25\" x2=\"380.44\" y2=\"421.54\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.78\" y1=\"280.11\" x2=\"380.44\" y2=\"421.54\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"290.78,202.32 290.78,194.32 298.78,194.32\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"135.48,195.32 128.48,195.32 128.48,202.32\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"210.2,198.32 214.2,191.39 221.13,195.39\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"53.82\" cy=\"202.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.82\" y=\"214.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"298.78\" cy=\"202.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.78\" y=\"214.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"298.78\" cy=\"60.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.78\" y=\"56.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"135.48\" cy=\"202.32\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"130.48\" y=\"220.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"135.48\" cy=\"155.18\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"123.48\" y=\"147.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"217.13\" cy=\"202.32\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"213.13\" y=\"220.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M′</text><text x=\"124.54\" y=\"71.50\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">情况① ∠HM′F = 90°</text><polyline points=\"290.78,421.54 290.78,413.54 298.78,413.54\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"217.13,414.54 210.13,414.54 210.13,421.54\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"291.85,284.11 295.85,291.04 302.78,287.04\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"53.82\" cy=\"421.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.82\" y=\"433.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"298.78\" cy=\"421.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"294.78\" y=\"439.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"298.78\" cy=\"280.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.78\" y=\"272.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"217.13\" cy=\"421.54\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"212.13\" y=\"439.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><circle cx=\"217.13\" cy=\"327.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"205.13\" y=\"319.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><circle cx=\"380.44\" cy=\"421.54\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"386.44\" y=\"435.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M′</text><text x=\"117.46\" y=\"290.71\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">情况② ∠HFM′ = 90°</text></svg>",
          "caption": "第（3）问：$\\triangle HM'F$ 为直角三角形的两种情况",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况①（$\\angle HM'F=90^\\circ$）：折痕 $HG$ 与直角三角形 $HM'F$，$MG=\\dfrac{2\\sqrt{3}}{3}$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况②（$\\angle HFM'=90^\\circ$）：折痕 $HG$、延长线 $CM'$ 与直角三角形 $HM'F$，$MG=\\dfrac{4\\sqrt{3}}{3}$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问没注意“直线 $MC$”，以为点 $M'$ 必须在线段 $MC$ 里面，漏掉了 $\\angle HFM'=90^\\circ$ 这一解 $\\dfrac{4\\sqrt{3}}{3}$。"
      ],
      "summary": "矩形折叠综合题：折痕垂直平分对应点连线；遇直角三角形存在性先找定角排除一种可能，再看清“直线”还是“线段”分类求解。"
    },
    "24": {
      "answer": "（1）$a=-3$，$b=\\dfrac{3}{2}$，$A(-2,0)$，$C(3,0)$；（2）$D\\left(\\dfrac{14}{5},\\dfrac{3}{5}\\right)$ 或 $D\\left(\\dfrac{6}{5},\\dfrac{27}{5}\\right)$；（3）$N\\left(-\\dfrac{17}{4},\\dfrac{17}{4}\\right)$ 或 $N\\left(-\\dfrac{13}{2},-\\dfrac{13}{2}\\right)$",
      "knowledge": [
        {
          "name": "待定系数法求一次函数解析式与交点",
          "content": "直线经过已知点，把点的横、纵坐标代入解析式即可求出未知系数；求直线与 $x$ 轴交点令 $y=0$。"
        },
        {
          "name": "坐标系中的面积割补与分类讨论",
          "content": "动点在直线上运动，构成三角形的面积可以拆成以 $x$ 轴上定线段 $AC$ 为底的两个三角形面积的和或差，必须按动点在直线上的不同区间分类讨论。"
        },
        {
          "name": "一线三垂直全等模型与正方形对角线性质",
          "content": "当正方形的一条边在坐标系中斜放且直角顶点为动点 $M$ 时，过点 $M$ 向两坐标轴作垂线构造全等直角三角形；正方形的对角线互相平分，两条对角线的中点坐标相同。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y_1=\\frac{3}{4}x+b$ 与 $y_2=ax+9$ 交于点 $B(2,3)$",
          "m": "交点 $B(2,3)$ 同时在两条直线上，分别代入即可求出 $b$ 和 $a$。",
          "at": [
            [
              1,
              "把 $B(2,3)$ 代入 $y_1=\\dfrac{3}{4}x+b$"
            ],
            [
              1,
              "把 $B(2,3)$ 代入 $y_2=ax+9$"
            ]
          ]
        },
        {
          "q": "分别交 $x$ 轴于 $A$、$C$ 两点",
          "m": "令 $y_1=0$ 求点 $A$，令 $y_2=0$ 求点 $C$。",
          "at": [
            [
              1,
              "令 $y_1=0$，得 $\\dfrac{3}{4}x+\\dfrac{3}{2}=0$"
            ],
            [
              1,
              "令 $y_2=0$，得 $-3x+9=0$"
            ]
          ]
        },
        {
          "q": "在直线 $BC$ 上找一点 $D$，使得 $\\triangle ABD$ 是 $\\triangle ABO$ 的面积的 $2$ 倍",
          "m": "点 $D$ 在“直线 $BC$”上，可以在点 $B$ 下方，也可以在点 $B$ 上方，分位置用 $AC$ 作底表达面积。",
          "at": [
            [
              2,
              "由题意 $S_{\\triangle ABD}=2S_{\\triangle ABO}=2\\times3=6$"
            ]
          ]
        },
        {
          "q": "四边形 $AMPN$ 是正方形",
          "m": "顶点顺序固定为 $A-M-P-N$，所以 $AM=PM$、$\\angle AMP=90^\\circ$，对角线 $AP$ 与 $MN$ 互相平分。",
          "at": [
            [
              4,
              "$\\because$ 四边形 $AMPN$ 是正方形，$\\therefore AM=PM$，$\\angle AMP=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求出点 $D$ 的坐标",
          "m": "先算 $y_D$，再代入直线 $BC$ 求 $x_D$。"
        },
        {
          "goal": true,
          "q": "求出点 $N$ 的坐标",
          "m": "先由垂线全等求出点 $M$ 和点 $P$，再用对角线中点相同求出点 $N$。"
        }
      ],
      "idea": "第（1）问代入交点 $B$ 求 $a$、$b$，再令 $y=0$ 求 $A$、$C$；第（2）问算出目标面积 $6$，按点 $D$ 在直线 $BC$ 上的位置拆成 $S_{\\triangle ABC}$ 与 $S_{\\triangle ACD}$ 的和或差求纵坐标；第（3）问过点 $M$ 向两坐标轴作垂线证 $\\triangle AEM\\cong\\triangle PFM$ 得 $|x_M|=|y_M|$，分第一、第四象限两种情况求 $M$、$P$，再用对角线中点公式求 $N$。",
      "steps": [
        {
          "title": "（1）求 $a$、$b$ 及点 $A$、$C$ 的坐标",
          "work": [
            "把 $B(2,3)$ 代入 $y_1=\\dfrac{3}{4}x+b$，得 $\\dfrac{3}{4}\\times2+b=3$，$\\dfrac{3}{2}+b=3$，解得 $b=\\dfrac{3}{2}$",
            "$\\therefore y_1=\\dfrac{3}{4}x+\\dfrac{3}{2}$",
            "把 $B(2,3)$ 代入 $y_2=ax+9$，得 $2a+9=3$，$2a=-6$，解得 $a=-3$",
            "$\\therefore y_2=-3x+9$",
            "令 $y_1=0$，得 $\\dfrac{3}{4}x+\\dfrac{3}{2}=0$，$\\dfrac{3}{4}x=-\\dfrac{3}{2}$，解得 $x=-2$，$\\therefore A(-2,0)$",
            "令 $y_2=0$，得 $-3x+9=0$，解得 $x=3$，$\\therefore C(3,0)$"
          ],
          "why": "两条直线各只有一个未知系数，一个交点 $B(2,3)$ 就能把两条解析式都定出来。"
        },
        {
          "title": "（2）算出 $S_{\\triangle ABO}$ 与 $S_{\\triangle ABC}$，判断点 $D$ 的位置范围",
          "work": [
            "$\\because A(-2,0)$，$C(3,0)$，$B(2,3)$，$\\therefore OA=2$，$AC=3-(-2)=5$，点 $B$ 到 $x$ 轴的距离为 $3$",
            "$S_{\\triangle ABO}=\\dfrac{1}{2}\\times OA\\times3=\\dfrac{1}{2}\\times2\\times3=3$",
            "由题意 $S_{\\triangle ABD}=2S_{\\triangle ABO}=2\\times3=6$",
            "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AC\\times3=\\dfrac{1}{2}\\times5\\times3=\\dfrac{15}{2}$",
            "设点 $D$ 的坐标为 $(t,-3t+9)$，纵坐标记作 $y_D=-3t+9$",
            "若点 $D$ 在点 $C$ 处或在 $BC$ 的延长线上（$y_D\\le 0$），则 $S_{\\triangle ABD}=S_{\\triangle ABC}+S_{\\triangle ACD}\\ge\\dfrac{15}{2}>6$，不可能"
          ],
          "why": "$AC$ 在 $x$ 轴上，用 $AC$ 作底计算 $\\triangle ABC$ 和 $\\triangle ACD$ 的面积最简单，先排除 $x$ 轴下方的情况。"
        },
        {
          "title": "（2）分点 $D$ 在线段 $BC$ 上与 $CB$ 延长线上两种情况求解",
          "work": [
            "① 当点 $D$ 在线段 $BC$ 上（$0<y_D<3$，第一幅图中红色虚线 $AD_1$）时：",
            "$S_{\\triangle ABD}=S_{\\triangle ABC}-S_{\\triangle ACD}=\\dfrac{15}{2}-\\dfrac{1}{2}\\times5\\times y_D=6$",
            "$\\dfrac{5}{2}y_D=\\dfrac{15}{2}-6=\\dfrac{3}{2}$（移项、合并），解得 $y_D=\\dfrac{3}{5}$",
            "代入 $-3t+9=\\dfrac{3}{5}$，得 $3t=9-\\dfrac{3}{5}=\\dfrac{42}{5}$，解得 $t=\\dfrac{14}{5}$，$\\therefore D_1\\left(\\dfrac{14}{5},\\dfrac{3}{5}\\right)$",
            "② 当点 $D$ 在 $CB$ 的延长线上（$y_D>3$，第一幅图中蓝色虚线 $AD_2$）时：",
            "$S_{\\triangle ABD}=S_{\\triangle ACD}-S_{\\triangle ABC}=\\dfrac{1}{2}\\times5\\times y_D-\\dfrac{15}{2}=6$",
            "$\\dfrac{5}{2}y_D=6+\\dfrac{15}{2}=\\dfrac{27}{2}$（移项、合并），解得 $y_D=\\dfrac{27}{5}$",
            "代入 $-3t+9=\\dfrac{27}{5}$，得 $3t=9-\\dfrac{27}{5}=\\dfrac{18}{5}$，解得 $t=\\dfrac{6}{5}$，$\\therefore D_2\\left(\\dfrac{6}{5},\\dfrac{27}{5}\\right)$",
            "综上，点 $D$ 的坐标为 $\\left(\\dfrac{14}{5},\\dfrac{3}{5}\\right)$ 或 $\\left(\\dfrac{6}{5},\\dfrac{27}{5}\\right)$"
          ],
          "why": "点 $D$ 在点 $B$ 上方和下方时，面积相减的顺序相反，分开列方程就不会丢解。"
        },
        {
          "title": "（3）作双垂线证 $\\triangle AEM\\cong\\triangle PFM$，锁定点 $M$ 的位置",
          "work": [
            "$\\because$ 四边形 $AMPN$ 是正方形，$\\therefore AM=PM$，$\\angle AMP=90^\\circ$，且对角线 $AP$ 与 $MN$ 互相平分",
            "直线 $BC$ 的解析式为 $y=-3x+9$，经过第一、二、四象限，设点 $M(m,-3m+9)$，$P(0,p)$",
            "若点 $M$ 在坐标轴上：当 $M(3,0)$ 时 $AM$ 在 $x$ 轴上，$MP\\perp x$ 轴无法交于 $y$ 轴；当 $M(0,9)$ 时 $MP$ 在 $y$ 轴上，$AM\\perp y$ 轴无法过 $A(-2,0)$，均不成立",
            "若 $m=-2$，得 $M(-2,15)$，此时 $AM$ 竖直且长 $15$，$MP$ 水平且长 $2$，$AM\\ne PM$，不成立",
            "对其余位置的点 $M$，过点 $M$ 作 $ME\\perp x$ 轴于点 $E$，$MF\\perp y$ 轴于点 $F$，则四边形 $OEMF$ 是矩形，$\\angle EMF=90^\\circ$",
            "$\\because\\angle AMP=\\angle EMF=90^\\circ$，$\\therefore\\angle AME=\\angle PMF$（同角的余角相等或等量加减）",
            "在 $\\triangle AEM$ 和 $\\triangle PFM$ 中：$\\angle AEM=\\angle PFM=90^\\circ$，$\\angle AME=\\angle PMF$，$AM=PM$",
            "$\\therefore\\triangle AEM\\cong\\triangle PFM$（AAS）",
            "$\\therefore ME=MF$，$AE=PF$（全等三角形的对应边相等）",
            "由 $ME=MF$ 得 $|y_M|=|x_M|$，即 $-3m+9=m$ 或 $-3m+9=-m$"
          ],
          "why": "点 $A$ 在 $x$ 轴上、点 $P$ 在 $y$ 轴上，过直角顶点 $M$ 向两坐标轴作垂线正好构成“一线三垂直”全等，一下子就把 $M$ 的横纵坐标关系锁死在 $|x_M|=|y_M|$。"
        },
        {
          "title": "（3）分两种情况求 $M$、$P$ 及点 $N$ 的坐标",
          "work": [
            "① 当 $-3m+9=m$ 时，$4m=9$，解得 $m=\\dfrac{9}{4}$，得 $M_1\\left(\\dfrac{9}{4},\\dfrac{9}{4}\\right)$（在第一象限，第二幅图中红色虚线）",
            "此时 $E_1\\left(\\dfrac{9}{4},0\\right)$，$F_1\\left(0,\\dfrac{9}{4}\\right)$，$P_1F_1=AE_1=\\dfrac{9}{4}-(-2)=\\dfrac{17}{4}$",
            "因为点 $A$ 在点 $E_1$ 左侧、$M_1$ 在第一象限，由 $\\angle AM_1P_1=90^\\circ$ 知点 $P_1$ 在点 $F_1$ 上方，故 $p=\\dfrac{9}{4}+\\dfrac{17}{4}=\\dfrac{13}{2}$，即 $P_1\\left(0,\\dfrac{13}{2}\\right)$",
            "由对角线 $AP_1$ 与 $M_1N_1$ 的中点相同，得 $\\dfrac{x_A+x_{P_1}}{2}=\\dfrac{x_{M_1}+x_{N_1}}{2}$，$\\dfrac{y_A+y_{P_1}}{2}=\\dfrac{y_{M_1}+y_{N_1}}{2}$",
            "$\\therefore x_{N_1}=-2+0-\\dfrac{9}{4}=-\\dfrac{17}{4}$，$y_{N_1}=0+\\dfrac{13}{2}-\\dfrac{9}{4}=\\dfrac{17}{4}$，即 $N_1\\left(-\\dfrac{17}{4},\\dfrac{17}{4}\\right)$",
            "② 当 $-3m+9=-m$ 时，$2m=9$，解得 $m=\\dfrac{9}{2}$，得 $M_2\\left(\\dfrac{9}{2},-\\dfrac{9}{2}\\right)$（在第四象限，第二幅图中蓝色虚线）",
            "此时 $E_2\\left(\\dfrac{9}{2},0\\right)$，$F_2\\left(0,-\\dfrac{9}{2}\\right)$，$P_2F_2=AE_2=\\dfrac{9}{2}-(-2)=\\dfrac{13}{2}$",
            "因为点 $A$ 在点 $E_2$ 左侧、$M_2$ 在第四象限，由 $\\angle AM_2P_2=90^\\circ$ 知点 $P_2$ 在点 $F_2$ 下方，故 $p=-\\dfrac{9}{2}-\\dfrac{13}{2}=-11$，即 $P_2(0,-11)$",
            "由对角线 $AP_2$ 与 $M_2N_2$ 的中点相同，得 $x_{N_2}=-2+0-\\dfrac{9}{2}=-\\dfrac{13}{2}$，$y_{N_2}=0+(-11)-\\left(-\\dfrac{9}{2}\\right)=-\\dfrac{13}{2}$，即 $N_2\\left(-\\dfrac{13}{2},-\\dfrac{13}{2}\\right)$",
            "综上，点 $N$ 的坐标为 $\\left(-\\dfrac{17}{4},\\dfrac{17}{4}\\right)$ 或 $\\left(-\\dfrac{13}{2},-\\dfrac{13}{2}\\right)$"
          ],
          "why": "在求出 $M$ 和 $P$ 之后，直接利用正方形两条对角线中点重合的性质，一步就能算出第四个顶点 $N$。"
        }
      ],
      "crux": 4,
      "end": [
        5,
        "综上，点 $N$ 的坐标为 $\\left(-\\dfrac{17}{4},\\dfrac{17}{4}\\right)$ 或 $\\left(-\\dfrac{13}{2},-\\dfrac{13}{2}\\right)$"
      ],
      "check": "检验正方形边长与对角线：情况①中 $AM_1^2=\\left(\\dfrac{17}{4}\\right)^2+\\left(\\dfrac{9}{4}\\right)^2=\\dfrac{370}{16}$，$P_1M_1^2=\\left(\\dfrac{9}{4}\\right)^2+\\left(\\dfrac{17}{4}\\right)^2=\\dfrac{370}{16}$，$AP_1^2=2^2+\\left(\\dfrac{13}{2}\\right)^2=\\dfrac{740}{16}=2AM_1^2$，确为正方形；情况②中 $AM_2^2=P_2M_2^2=\\dfrac{250}{4}$，$AP_2^2=125=2AM_2^2$，也确为正方形。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 450.16\"><polygon points=\"74.27,365.84 275.35,215.03 315.57,335.68\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"74.27,365.84 275.35,215.03 235.14,94.38\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"365.84\" x2=\"396\" y2=\"365.84\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"174.81\" y1=\"426.16\" x2=\"174.81\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,365.84 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M174.81,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"34.05\" y1=\"396\" x2=\"355.78\" y2=\"154.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"338.19\" y1=\"403.54\" x2=\"220.05\" y2=\"49.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"74.27\" y1=\"365.84\" x2=\"315.57\" y2=\"335.68\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"74.27\" y1=\"365.84\" x2=\"235.14\" y2=\"94.38\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"383.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"182.81\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"160.81\" y=\"381.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"74.27\" cy=\"365.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"60.27\" y=\"357.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"275.35\" cy=\"215.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"285.35\" y=\"227.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"325.62\" cy=\"365.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"335.62\" y=\"359.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"315.57\" cy=\"335.68\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"325.57\" y=\"339.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"235.14\" cy=\"94.38\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"244.14\" y=\"92.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（2）问：直线 $BC$ 上满足 $S_{\\triangle ABD}=6$ 的两个位置 $D_1$、$D_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况①：点 $D_1\\left(\\dfrac{14}{5},\\dfrac{3}{5}\\right)$ 在线段 $BC$ 上，淡红色 $\\triangle ABD_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况②：点 $D_2\\left(\\dfrac{6}{5},\\dfrac{27}{5}\\right)$ 在 $CB$ 延长线上，淡蓝色 $\\triangle ABD_2$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 577.31\"><polygon points=\"173.63,236.37 284.74,177.55 225.91,66.44 114.81,125.26\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"173.63,236.37 343.56,354.01 225.91,523.94 55.99,406.3\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"22\" y1=\"236.37\" x2=\"388\" y2=\"236.37\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"225.91\" y1=\"555.31\" x2=\"225.91\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,236.37 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M225.91,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"238.99\" y1=\"40.3\" x2=\"367.09\" y2=\"424.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"173.63,236.37 284.74,177.55 225.91,66.44 114.81,125.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.74\" y1=\"177.55\" x2=\"284.74\" y2=\"236.37\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.74\" y1=\"177.55\" x2=\"225.91\" y2=\"177.55\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"173.63,236.37 343.56,354.01 225.91,523.94 55.99,406.3\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.56\" y1=\"354.01\" x2=\"343.56\" y2=\"236.37\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.56\" y1=\"354.01\" x2=\"225.91\" y2=\"354.01\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"254.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"233.91\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"211.91\" y=\"252.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"284.74,229.37 277.74,229.37 277.74,236.37\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"232.91,177.55 232.91,170.55 225.91,170.55\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"343.56,243.37 336.56,243.37 336.56,236.37\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"232.91,354.01 232.91,361.01 225.91,361.01\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"173.63\" cy=\"236.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"149.63\" y=\"231.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"278.2\" cy=\"157.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.2\" y=\"151.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"304.34\" cy=\"236.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.34\" y=\"226.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"284.74\" cy=\"177.55\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"292.74\" y=\"181.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"225.91\" cy=\"66.44\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"203.91\" y=\"62.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"114.81\" cy=\"125.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"88.81\" y=\"121.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"284.74\" cy=\"236.37\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"263\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"225.91\" cy=\"177.55\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"201.91\" y=\"181.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"343.56\" cy=\"354.01\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"350.56\" y=\"360.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"225.91\" cy=\"523.94\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"233.91\" y=\"528.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"55.99\" cy=\"406.3\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"29.99\" y=\"410.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"343.56\" cy=\"236.37\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"349.56\" y=\"228.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"225.91\" cy=\"354.01\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"201.91\" y=\"359.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（3）问：构成正方形 $AMPN$ 的两种情况与双垂线全等模型",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况①：第一象限正方形 $AM_1P_1N_1$ 及垂线 $M_1E_1$、$M_1F_1$，$N_1\\left(-\\dfrac{17}{4},\\dfrac{17}{4}\\right)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况②：第四象限正方形 $AM_2P_2N_2$ 及垂线 $M_2E_2$、$M_2F_2$，$N_2\\left(-\\dfrac{13}{2},-\\dfrac{13}{2}\\right)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问只考虑线段 $BC$ 上的点 $D_1$，漏掉了点 $B$ 左上方 $CB$ 延长线上的点 $D_2$。",
        "第（3）问只把 $ME=MF$ 写成 $y_M=x_M$，忘了绝对值还有 $y_M=-x_M$，从而漏掉第四象限的一解 $\\left(-\\dfrac{13}{2},-\\dfrac{13}{2}\\right)$。"
      ],
      "summary": "一次函数与特殊四边形综合：看到“直线”上的动点先查双解；直角顶点在斜直线上、另两点在坐标轴上时，过直角顶点向两坐标轴作垂线构造全等。"
    },
    "25": {
      "answer": "（1）$CG=\\dfrac{3\\sqrt{2}}{2}$，$BE=3\\sqrt{10}$；（2）结论仍然成立（$CG=DG$ 且 $CG\\perp DG$）；（3）$45^\\circ$ 或 $225^\\circ$",
      "knowledge": [
        {
          "name": "倍长中线法构造全等三角形",
          "content": "题目出现中点且中点连着一条线段时，把这条线段延长一倍构造全等三角形（SAS），可以把分散的线段和角集中到同一个三角形里，并得到平行关系。"
        },
        {
          "name": "等腰直角三角形斜边中线的性质与逆定理",
          "content": "等腰直角三角形斜边上的中线既垂直于斜边，又等于斜边的一半。反过来，如果三角形一边上的中线等于这条边的一半，那么这个三角形是以这条边为斜边的直角三角形。"
        }
      ],
      "keys": [
        {
          "q": "点 $G$ 为 $BE$ 的中点",
          "m": "第（1）（2）问由中点 $G$ 倍长中线 $CG$ 构造 $\\triangle BGC\\cong\\triangle EGF$；第（3）问由 $BG=EG=CG$ 推出 $\\angle BCE=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 点 $G$ 是 $CF$ 的中点"
            ],
            [
              2,
              "$\\because$ 点 $G$ 是 $BE$ 中点，$\\therefore BG=EG$"
            ],
            [
              5,
              "$\\because$ 点 $G$ 是 $BE$ 的中点，$\\therefore BG=EG=\\dfrac{1}{2}BE$"
            ]
          ]
        },
        {
          "q": "当 $AD=6$，$AC=3$ 时",
          "m": "等腰直角三角形得 $BC=AC=3$，$DE=AD=6$，算出 $CD=DF=3$。",
          "at": [
            [
              1,
              "$\\because AD=6$，$AC=3$"
            ]
          ]
        },
        {
          "q": "将 $\\triangle ADE$ 绕点 $A$ 逆时针旋转 $\\alpha$ 度（$0<\\alpha<45^\\circ$）",
          "m": "旋转后 $A$、$C$、$D$ 不再共线，$CG$ 延长后不经过 $DE$，改为倍长 $CG$ 到 $F$ 使 $GF=CG$，再利用 $\\triangle ACD\\cong\\triangle EFD$。",
          "at": [
            [
              2,
              "延长 $CG$ 至点 $F$，使 $GF=CG$"
            ]
          ]
        },
        {
          "q": "逆时针旋转 $\\beta$ 度（$0<\\beta<360^\\circ$），当 $BG=CG$ 时",
          "m": "整圈 $0^\\circ$～$360^\\circ$ 内，$E$ 落到直线 $AC$ 上有两个位置（射线 $AC$ 上与射线 $CA$ 延长线上），注意不要漏掉 $225^\\circ$。",
          "at": [
            [
              5,
              "当 $BG=CG$ 时，$CG=BG=EG=\\dfrac{1}{2}BE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "分析此时上述结论是否成立",
          "m": "先明确回答仍然成立，再证明 $CG=DG$ 且 $CG\\perp DG$。"
        },
        {
          "goal": true,
          "q": "直接写出旋转角 $\\beta$ 的度数",
          "m": "找出射线 $AE$ 逆时针转到与直线 $AC$ 重合的两个角度。"
        }
      ],
      "idea": "第（1）问顺着小颖的思路在等腰直角 $\\triangle CDF$ 中算 $CG$，补矩形用勾股定理算 $BE$；第（2）问类比小颖思路，倍长 $CG$ 至 $F$ 先证 $\\triangle BGC\\cong\\triangle EGF$，再证 $\\triangle ACD\\cong\\triangle EFD$ 得到等腰直角 $\\triangle CDF$；第（3）问由 $BG=EG=CG$ 得出 $\\angle BCE=90^\\circ$，转化为点 $E$ 落在直线 $AC$ 上求两个旋转角。",
      "steps": [
        {
          "title": "（1）按小颖思路求 $CG$，构直角三角形求 $BE$",
          "work": [
            "$\\because\\triangle ABC$、$\\triangle ADE$ 是等腰直角三角形，$\\angle ACB=\\angle ADE=90^\\circ$",
            "$\\because AD=6$，$AC=3$，$\\therefore BC=AC=3$，$DE=AD=6$，$CD=AD-AC=6-3=3$",
            "由小颖思路中 $\\triangle BGC\\cong\\triangle EGF$，得 $EF=BC=3$，$CG=FG$",
            "$\\therefore DF=DE-EF=6-3=3=CD$",
            "在 $\\mathrm{Rt}\\triangle CDF$ 中，$\\angle CDF=90^\\circ$，$CD=DF=3$，$\\therefore CF=\\sqrt{3^2+3^2}=3\\sqrt{2}$（勾股定理）",
            "$\\because$ 点 $G$ 是 $CF$ 的中点，$\\therefore CG=\\dfrac{1}{2}CF=\\dfrac{3\\sqrt{2}}{2}$",
            "过点 $B$ 作 $BM\\perp DE$ 交 $ED$ 的延长线于点 $M$，由 $\\angle BCD=\\angle CDM=\\angle M=90^\\circ$ 得四边形 $BCDM$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore BM=CD=3$，$DM=BC=3$，$\\therefore EM=DE+DM=6+3=9$",
            "在 $\\mathrm{Rt}\\triangle BME$ 中，$BE=\\sqrt{BM^2+EM^2}=\\sqrt{3^2+9^2}=\\sqrt{90}=3\\sqrt{10}$（勾股定理）"
          ],
          "why": "$CD=DF=3$ 构成等腰直角三角形可直接算 $CG$；把斜线段 $BE$ 放进直角三角形 $BME$ 里就能用勾股定理算长。"
        },
        {
          "title": "（2）倍长中线 $CG$，证 $\\triangle BGC\\cong\\triangle EGF$",
          "work": [
            "结论仍然成立，即 $CG=DG$ 且 $CG\\perp DG$",
            "延长 $CG$ 至点 $F$，使 $GF=CG$，连接 $EF$、$DF$、$CD$（第一幅图中红色虚线）",
            "$\\because$ 点 $G$ 是 $BE$ 中点，$\\therefore BG=EG$",
            "在 $\\triangle BGC$ 和 $\\triangle EGF$ 中：$BG=EG$，$\\angle BGC=\\angle EGF$（对顶角相等），$CG=FG$",
            "$\\therefore\\triangle BGC\\cong\\triangle EGF$（SAS）",
            "$\\therefore EF=BC$，$\\angle GBC=\\angle GEF$（全等三角形的对应边相等、对应角相等）",
            "$\\therefore EF\\parallel BC$（内错角相等，两直线平行）"
          ],
          "why": "旋转后 $CG$ 延长线不再交到 $DE$ 上，但保留“以 $G$ 为中点倍长 $CG$”的核心做法，仍然能构造出和第（1）问一样的全等三角形。"
        },
        {
          "title": "（2）证 $\\angle CAD=\\angle FED$ 与 $\\triangle ACD\\cong\\triangle EFD$",
          "work": [
            "延长 $AC$ 交 $DE$ 于点 $H$，继续延长交直线 $EF$ 于点 $M$（第一幅图中蓝色虚线）",
            "$\\because BC\\perp AC$ 且 $EF\\parallel BC$，$\\therefore EF\\perp AC$，即 $\\angle EMH=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle ADH$ 与 $\\mathrm{Rt}\\triangle EMH$ 中，$\\angle ADH=\\angle EMH=90^\\circ$，$\\angle AHD=\\angle EHM$（对顶角相等）",
            "$\\therefore\\angle DAH=\\angle MEH$（等角的余角相等），即 $\\angle CAD=\\angle FED$",
            "$\\because AC=BC$ 且 $EF=BC$，$\\therefore AC=EF$；又 $AD=ED$",
            "在 $\\triangle ACD$（第一幅图中淡橙色三角形）和 $\\triangle EFD$（第一幅图中淡蓝色三角形）中：$AC=EF$，$\\angle CAD=\\angle FED$，$AD=ED$",
            "$\\therefore\\triangle ACD\\cong\\triangle EFD$（SAS）",
            "$\\therefore CD=FD$，$\\angle ADC=\\angle EDF$（全等三角形的对应边相等、对应角相等）"
          ],
          "why": "利用 $EF\\perp AC$ 和 $DE\\perp AD$ 这两个直角，顺着对顶角就能把旋转角 $\\angle CAD$ 搬到 $\\angle FED$，凑出 SAS 全等。"
        },
        {
          "title": "（2）证 $\\triangle CDF$ 是等腰直角三角形，得出 $CG=DG$ 且 $CG\\perp DG$",
          "work": [
            "$\\because\\angle ADE=90^\\circ$，$\\angle ADC=\\angle EDF$",
            "$\\therefore\\angle CDF=\\angle CDE+\\angle EDF=\\angle CDE+\\angle ADC=\\angle ADE=90^\\circ$",
            "又 $\\because CD=FD$，$\\therefore\\triangle CDF$ 是等腰直角三角形",
            "$\\because CG=FG$，点 $G$ 是斜边 $CF$ 的中点",
            "$\\therefore CG=DG$ 且 $CG\\perp DG$（等腰三角形三线合一，且直角三角形斜边上的中线等于斜边的一半）"
          ],
          "why": "把 $\\angle EDF$ 换成 $\\angle ADC$，就正好拼回原直角 $\\angle ADE=90^\\circ$，于是 $\\triangle CDF$ 是等腰直角三角形，结论水到渠成。"
        },
        {
          "title": "（3）把 $BG=CG$ 转化为点 $E$ 落在直线 $AC$ 上，求旋转角 $\\beta$",
          "work": [
            "$\\because$ 点 $G$ 是 $BE$ 的中点，$\\therefore BG=EG=\\dfrac{1}{2}BE$",
            "当 $BG=CG$ 时，$CG=BG=EG=\\dfrac{1}{2}BE$",
            "$\\therefore\\angle BCE=90^\\circ$（三角形一边上的中线等于这边的一半，则这个三角形是以这边为斜边的直角三角形）",
            "$\\because\\angle ACB=90^\\circ$，$\\therefore$ 直线 $CE$ 与直线 $AC$ 重合，即点 $E$ 落在直线 $AC$（第二幅图中灰色虚线）上",
            "在初始位置（图 1）中，$\\angle DAE=45^\\circ$，射线 $AE$ 在射线 $AC$ 的右侧 $45^\\circ$ 处",
            "① 当射线 $AE$ 逆时针旋转至与射线 $AC$ 重合（点 $E_1$ 在射线 $AC$ 上，第二幅图中红色虚线）时，旋转角 $\\beta=45^\\circ$",
            "② 当射线 $AE$ 继续逆时针旋转 $180^\\circ$ 至与射线 $CA$ 的延长线重合（点 $E_2$ 在射线 $CA$ 延长线上，第二幅图中蓝色虚线）时，旋转角 $\\beta=45^\\circ+180^\\circ=225^\\circ$",
            "综上，旋转角 $\\beta$ 的度数为 $45^\\circ$ 或 $225^\\circ$"
          ],
          "why": "$BG=CG$ 表面上是中点线段相等，结合 $BG=EG$ 立刻等价于 $\\angle BCE=90^\\circ$，也就是说动点 $E$ 只要转到直线 $AC$ 上就满足条件。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "综上，旋转角 $\\beta$ 的度数为 $45^\\circ$ 或 $225^\\circ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 457.2\"><polygon points=\"173.6,402.4 173.6,292.4 83.31,154.32\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"331.39,64.03 221.39,64.03 83.31,154.32\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"173.6,402.4 63.6,292.4 173.6,292.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"173.6,402.4 83.31,154.32 331.39,64.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.6\" y1=\"292.4\" x2=\"331.39\" y2=\"64.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"173.6\" y1=\"292.4\" x2=\"197.49\" y2=\"178.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.31\" y1=\"154.32\" x2=\"197.49\" y2=\"178.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.49\" y1=\"178.21\" x2=\"221.39\" y2=\"64.03\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.39\" y1=\"64.03\" x2=\"221.39\" y2=\"64.03\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.31\" y1=\"154.32\" x2=\"221.39\" y2=\"64.03\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"173.6\" y1=\"292.4\" x2=\"83.31\" y2=\"154.32\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"173.6\" y1=\"292.4\" x2=\"173.6\" y2=\"64.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"221.39\" y1=\"64.03\" x2=\"173.6\" y2=\"64.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"181.6,64.03 181.6,72.03 173.6,72.03\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"86.38,162.78 94.84,159.7 91.76,151.24\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"189.66,176.58 191.3,168.75 199.13,170.38\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"173.6\" cy=\"402.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"168.6\" y=\"422.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"63.6\" cy=\"292.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.6\" y=\"296.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"173.6\" cy=\"292.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.6\" y=\"300.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"83.31\" cy=\"154.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"65.31\" y=\"152.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"331.39\" cy=\"64.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.39\" y=\"62.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"197.49\" cy=\"178.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205.49\" y=\"192.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"221.39\" cy=\"64.03\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"217.39\" y=\"54.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"173.6\" cy=\"121.46\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"181.6\" y=\"139.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><circle cx=\"173.6\" cy=\"64.03\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"155.6\" y=\"60.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text></svg>",
          "caption": "第（2）问：倍长中线 $CG$ 至 $F$，构造 $\\triangle BGC\\cong\\triangle EGF$ 与 $\\triangle ACD\\cong\\triangle EFD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "倍长中线辅助线 $GF$、$EF$、$DF$ 及线段 $CD$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "延长线 $CM$、$FM$ 及淡蓝色 $\\triangle EFD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "淡橙色 $\\triangle ACD$，与 $\\triangle EFD$ 全等"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 552.41\"><polygon points=\"85.55,184.41 177.35,184.41 177.35,46.52\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"85.55,184.41 177.35,184.41 177.35,505.88\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"177.35\" y1=\"523.35\" x2=\"177.35\" y2=\"29.06\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"177.35,276.2 85.55,184.41 177.35,184.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"177.35\" y1=\"276.2\" x2=\"339.76\" y2=\"113.8\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"177.35,276.2 62.51,161.36 177.35,46.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85.55\" y1=\"184.41\" x2=\"177.35\" y2=\"46.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"177.35\" y1=\"184.41\" x2=\"131.45\" y2=\"115.47\" stroke=\"#e11d48\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"177.35,276.2 292.19,391.04 177.35,505.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85.55\" y1=\"184.41\" x2=\"177.35\" y2=\"505.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"177.35\" y1=\"184.41\" x2=\"131.45\" y2=\"345.15\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"223.53,230.02 221.05,227.66 218.45,225.44 215.74,223.36 212.92,221.43 210.01,219.64 207,218.01 203.91,216.53 200.75,215.23 197.53,214.08 194.25,213.11 190.93,212.32 187.56,211.69 184.17,211.25 180.77,210.98 177.35,210.89\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"206.06,247.49 204.52,246.03 202.9,244.65 201.21,243.36 199.46,242.15 197.65,241.04 195.78,240.03 193.86,239.11 191.9,238.3 189.89,237.59 187.86,236.99 185.79,236.49 183.7,236.1 181.59,235.82 179.47,235.66 177.35,235.6 175.22,235.66 173.1,235.82 171,236.1 168.91,236.49 166.84,236.99 164.8,237.59 162.8,238.3 160.83,239.11 158.91,240.03 157.05,241.04 155.23,242.15 153.48,243.36 151.8,244.65 150.18,246.03 148.64,247.49 147.17,249.04 145.79,250.65 144.5,252.34 143.3,254.09 142.18,255.9 141.17,257.77 140.26,259.69 139.44,261.65 138.73,263.66 138.13,265.7 137.63,267.76 137.24,269.85 136.97,271.96 136.8,274.08 136.74,276.2 136.8,278.33 136.97,280.45 137.24,282.56 137.63,284.65 138.13,286.71 138.73,288.75 139.44,290.75 140.26,292.72 141.17,294.64 142.18,296.51 143.3,298.32 144.5,300.07 145.79,301.76 147.17,303.37 148.64,304.91 150.18,306.38 151.8,307.76 153.48,309.05 155.23,310.26 157.05,311.37 158.91,312.38 160.83,313.3 162.8,314.11 164.8,314.82 166.84,315.42 168.91,315.92 171,316.31 173.1,316.58 175.22,316.75 177.35,316.81\" stroke=\"#2563eb\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"339.76\" cy=\"113.8\" r=\"2.4\" fill=\"#9ca3af\"/><text x=\"346.76\" y=\"109.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#9ca3af\">E</text><polyline points=\"169.35,184.41 169.35,176.41 177.35,176.41\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"169.35,184.41 169.35,192.41 177.35,192.41\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"210.89\" y=\"203.83\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\">45°</text><text x=\"90.85\" y=\"295.62\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">225°</text><circle cx=\"177.35\" cy=\"276.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"186.35\" y=\"281.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"85.55\" cy=\"184.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"67.55\" y=\"188.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"177.35\" cy=\"184.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185.35\" y=\"188.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"62.51\" cy=\"161.36\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"38.51\" y=\"157.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"177.35\" cy=\"46.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"185.35\" y=\"50.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"131.45\" cy=\"115.47\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"141.45\" y=\"119.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"292.19\" cy=\"391.04\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"299.19\" y=\"399.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"177.35\" cy=\"505.88\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"185.35\" y=\"510.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"131.45\" cy=\"345.15\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"107.45\" y=\"351.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（3）问：当点 $E$ 转到直线 $AC$ 上时，$\\angle BCE=90^\\circ$ 且 $BG=CG$",
          "legend": [
            {
              "color": "#9ca3af",
              "style": "dash",
              "label": "直线 $AC$ 与初始位置射线 $AE$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "逆时针旋转 $45^\\circ$，点 $E_1$ 落在射线 $AC$ 上，直角三角形 $BCE_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "逆时针旋转 $225^\\circ$，点 $E_2$ 落在射线 $CA$ 延长线上，直角三角形 $BCE_2$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问受图 2 影响，盲目延长 $CG$ 与 $DE$ 相交，旋转后 $CG$ 延长线不再是等长倍长，必须改按 $GF=CG$ 倍长中线。",
        "第（3）问只想到点 $E$ 转到射线 $AC$ 上得 $45^\\circ$，忽略了 $0<\\beta<360^\\circ$ 还能转到射线 $CA$ 延长线上得 $225^\\circ$。"
      ],
      "summary": "旋转与中点压轴题：见中点常倍长中线把分散线段搬到一起构造“手拉手”全等；遇“中线等于半边”立刻联想到直角三角形。"
    }
  }
};
