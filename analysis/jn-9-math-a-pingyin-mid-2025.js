/* 2025 年 11 月济南市平阴县九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-pingyin-mid-2025"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "简单组合体的俯视图",
          "content": "从几何体的正上方往下看，得到的平面图形叫俯视图。从上面直接看得见的棱画成实线，被上方部分挡住、看不见的棱画成虚线。题目要求选出或画出从上面看到的图形时用。"
        }
      ],
      "keys": [
        {
          "q": "图②所示的几何体",
          "m": "看题图中的图②：几何体是左低右高的两级台阶，底面是一个横向的长方形，中间有一条竖向的分界棱。",
          "at": [
            [
              1,
              "图②是一个左低右高的两级台阶几何体"
            ],
            [
              2,
              "左低右高两级台阶交界处的那条棱在几何体的上表面"
            ]
          ]
        },
        {
          "goal": true,
          "q": "俯视图",
          "m": "俯视图是从正上方往下看，不是从正面或左面看。"
        }
      ],
      "idea": "先从正上方看几何体的整体外轮廓，再判断两级台阶交界处的那条棱能不能看见，确定画成实线还是虚线。",
      "steps": [
        {
          "title": "确定外轮廓的形状",
          "work": [
            "图②是一个左低右高的两级台阶几何体，左右方向比前后方向长",
            "从正上方往下看，整体的外轮廓是一个横向的长方形"
          ],
          "why": "俯视图的左右宽度与主视图相同，先看外轮廓就能排除竖着放的图形。"
        },
        {
          "title": "判断中间分界线的位置和实虚",
          "work": [
            "左低右高两级台阶交界处的那条棱在几何体的上表面，上方没有东西挡住这条棱",
            "从正上方往下看，这条交界棱看得见，所以画成一条竖直的实线",
            "俯视图是横向长方形里有一条竖直实线，选 D"
          ],
          "why": "确定看不看得见是画三视图时判断实线与虚线的依据。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "这是从正面看到的图形（主视图），能看出左低右高的台阶形状，不是从上面看到的。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "这是从左面看到的图形（左视图），外轮廓是竖着的长方形，中间横向实线是较低台阶的顶边。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "这是从右面看到的图形（右视图），从右面看时较低台阶被较高部分挡住，所以交界棱画成横向虚线。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "外轮廓是横向长方形，中间竖直实线表示从正上方看得见的两级台阶交界棱。"
        }
      ],
      "pitfalls": [
        "没有看清“俯视图”三个字，按图②下方的“正面”箭头去看，会错选主视图 A。",
        "混淆俯视图和左视图的观察方向，把竖直长方形当成俯视图，会错选 B。"
      ],
      "summary": "判断俯视图：先从正上方看整体外轮廓是横是竖，再看内部交界棱有没有被遮挡，不被遮挡画实线，被遮挡画虚线。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。例如当 $AB\\parallel CD\\parallel EF$ 时，有 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$ 和 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$。题目出现三条平行线和两条截线、求线段长时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD\\parallel EF$",
          "m": "三条直线互相平行，截左右两条直线得到的对应线段成比例。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "$AC=2$，$AE=5$，$BD=1.5$",
          "m": "$AC$ 和 $BD$ 都是上半段，$AE$ 和要求的 $BF$ 都是整条长线段，正好组成一组对应比例。",
          "at": [
            [
              1,
              "$\\dfrac{2}{5}=\\dfrac{1.5}{BF}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BF$ 的长",
          "m": "$BF$ 是右边整条线段的长，不是下面那一小段 $DF$ 的长。"
        }
      ],
      "idea": "由三条平行线写出“上半段比整段”的比例式，把已知的三条线段长代入，直接解出 $BF$。",
      "steps": [
        {
          "title": "列比例式求 $BF$",
          "work": [
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{2}{5}=\\dfrac{1.5}{BF}$（代入 $AC=2$，$AE=5$，$BD=1.5$）",
            "$2BF=5\\times1.5$（交叉相乘）",
            "$2BF=7.5$",
            "$BF=\\dfrac{7.5}{2}=\\dfrac{15}{4}$（两边都除以 $2$，化成分数）"
          ],
          "why": "$AC$ 对应 $BD$，$AE$ 对应 $BF$，直接用 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$ 一步就能算出 $BF$，不用先求 $DF$。"
        }
      ],
      "end": [
        1,
        "$BF=\\dfrac{7.5}{2}=\\dfrac{15}{4}$"
      ],
      "check": "换一条路验：先算 $CE=AE-AC=5-2=3$，由 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$ 得 $\\dfrac{2}{3}=\\dfrac{1.5}{DF}$，解得 $DF=2.25=\\dfrac{9}{4}$，再算 $BF=BD+DF=\\dfrac{3}{2}+\\dfrac{9}{4}=\\dfrac{15}{4}$，结果相同。",
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "代入 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$ 算出的 $BF$ 正是 $\\dfrac{15}{4}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{9}{4}$ 是下面那一段 $DF$ 的长（由 $\\dfrac{2}{3}=\\dfrac{1.5}{DF}$ 算出），忘记再加上 $BD=1.5$ 才会错算出 $\\dfrac{9}{4}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "只算了 $\\dfrac{AE}{AC}=\\dfrac{5}{2}$，没有再乘 $BD=1.5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把已知的 $AC=2$ 和 $AE=5$ 直接相加得到 $7$，没有利用对应线段成比例的关系。"
        }
      ],
      "pitfalls": [
        "把题目要问的整段 $BF$ 看成下半段 $DF$，求出 $DF=\\dfrac{9}{4}$ 就停笔，会错选 B。",
        "写比例式时左右不对应，把上半段 $AC$ 比整段 $AE$ 对应成下半段比整段，会算错结果。"
      ],
      "summary": "平行线截线段求长：先看清要求的是整段还是分段，再保证等号左右两边都是“上比整”或“上比下”，最后代入求解。"
    },
    "3": {
      "answer": "B",
      "knowledge": [
        {
          "name": "反比例函数的图象与性质",
          "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）：当 $k>0$ 时，双曲线位于第一、三象限，在每个象限内 $y$ 随 $x$ 的增大而减小；当 $k<0$ 时，双曲线位于第二、四象限，在每个象限内 $y$ 随 $x$ 的增大而增大。由于 $x\\ne0$ 且 $y\\ne0$，图象与两条坐标轴永不相交。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{2}{x}$",
          "m": "这里的比例系数 $k=2>0$，决定了双曲线所在的象限和每个象限内的增减变化。",
          "at": [
            [
              1,
              "在反比例函数 $y=\\dfrac{2}{x}$ 中，比例系数 $k=2>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列结论正确的是",
          "m": "依据 $k=2>0$ 逐条检查四个选项，找出唯一正确的说法。"
        }
      ],
      "idea": "先读出比例系数 $k=2>0$，再依次核对象限位置、每个象限内的增减性、$x>2$ 时 $y$ 的范围以及与坐标轴的交点情况。",
      "steps": [
        {
          "title": "由 $k=2>0$ 确定图象的象限、增减性与交点",
          "work": [
            "在反比例函数 $y=\\dfrac{2}{x}$ 中，比例系数 $k=2>0$",
            "$\\therefore$ 图象位于第一、三象限（$k>0$ 时反比例函数图象在第一、三象限）",
            "$\\therefore$ 在每个象限内，$y$ 随 $x$ 的增大而减小，即当 $x<0$ 时，$y$ 随 $x$ 的增大而减小（$k>0$ 时反比例函数在每个象限内 $y$ 随 $x$ 的增大而减小）",
            "$\\because x\\ne0$ 且 $y=\\dfrac{2}{x}\\ne0$",
            "$\\therefore$ 图象与 $x$ 轴、$y$ 轴都没有交点（坐标轴上的点至少有一个坐标为 $0$）"
          ],
          "why": "反比例函数的象限和增减性完全由比例系数 $k$ 的正负决定，先定出 $k=2>0$ 就能一次判断三条结论。"
        },
        {
          "title": "判断 $x>2$ 时 $y$ 的取值范围",
          "work": [
            "当 $x=2$ 时，$y=\\dfrac{2}{2}=1$",
            "$\\because$ 当 $x>0$ 时，$y>0$ 且 $y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 当 $x>2$ 时，$0<y<1$，不是 $y>1$",
            "对照四个选项，只有 B 的结论正确"
          ],
          "why": "要判断 $x>2$ 时 $y$ 与 $1$ 的大小关系，先算出分界点 $x=2$ 对应的 $y=1$，再结合第一象限内“$x$ 越大 $y$ 越小”来推。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "只有 B 的结论正确"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "这里 $k=2>0$，图象应位于第一、三象限；只有当 $k<0$ 时图象才位于第二、四象限。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$k=2>0$，在第三象限（即 $x<0$ 时）$y$ 随 $x$ 的增大而减小。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "当 $x>2$ 时 $y$ 变小而不是变大，例如取 $x=4$ 得 $y=\\dfrac{2}{4}=\\dfrac{1}{2}<1$，实际应是 $0<y<1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "分母 $x$ 不能为 $0$，分子 $2$ 也不为 $0$，所以 $x$ 和 $y$ 都不能等于 $0$，图象与坐标轴没有交点。"
        }
      ],
      "pitfalls": [
        "看到“$x>2$”就顺手把不等号方向照抄成“$y>1$”，忘记 $k>0$ 时在第一象限内 $y$ 随 $x$ 增大而减小，会错选 C。",
        "把“当 $x<0$ 时”误当成“$k<0$”，会误以为 B 项不对。"
      ],
      "summary": "判断反比例函数性质：先看 $k$ 的正负定象限和增减性，遇到比较范围的选项可以代一个具体的数验证。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "配方法解一元二次方程",
          "content": "对于二次项系数为 $1$ 的方程 $x^2+bx+c=0$，先把常数项 $c$ 移到等号右边，再在方程两边同时加上一次项系数一半的平方 $\\left(\\dfrac{b}{2}\\right)^2$，左边就配成完全平方式 $\\left(x+\\dfrac{b}{2}\\right)^2$。题目要求把方程左边配成完全平方式时用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-8x+15=0$",
          "m": "二次项系数已经是 $1$，一次项系数 $-8$ 的一半是 $-4$，平方得 $16$。",
          "at": [
            [
              1,
              "方程两边同时加上 $(-4)^2=16$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "左边配成一个完全平方式后，所得的方程",
          "m": "移项后两边同加 $16$，写成 $(x-4)^2=\\text{常数}$ 的形式。"
        }
      ],
      "idea": "先把常数项 $15$ 移到右边变号，再在两边同时加上一次项系数 $-8$ 的一半的平方 $16$，把左边写成完全平方式。",
      "steps": [
        {
          "title": "移项并两边同时加 $16$",
          "work": [
            "$x^2-8x=-15$（把 $+15$ 移到等号右边，变成 $-15$）",
            "一次项系数 $-8$ 的一半是 $-4$，平方得 $(-4)^2=16$",
            "方程两边同时加上 $(-4)^2=16$，得 $x^2-8x+16=-15+16$",
            "$(x-4)^2=1$（左边用完全平方公式 $a^2-2ab+b^2=(a-b)^2$ 化简，右边算出 $-15+16=1$）"
          ],
          "why": "移项后再加一次项系数一半的平方，才能保证等号两边同时变化、方程同解。"
        }
      ],
      "end": [
        1,
        "$(x-4)^2=1$"
      ],
      "check": "把 $(x-4)^2=1$ 展开：$x^2-8x+16=1$，把 $1$ 移到左边得 $x^2-8x+15=0$，与原方程完全一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "括号里应填一次项系数 $-8$ 的一半 $-4$，不是 $-6$；展开 $(x-6)^2=1$ 得 $x^2-12x+35=0$，与原方程不同。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把常数项 $15$ 移到等号右边时忘记变号，算成 $15+16=31$ 才会得到右边是 $31$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "移项得 $-15$，两边同时加 $(-4)^2=16$，左边是 $(x-4)^2$，右边是 $-15+16=1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "左边配成 $(x-4)^2$ 相当于加了 $16$，右边却错加了 $8$，算成 $-15+8=-7$。"
        }
      ],
      "pitfalls": [
        "移项时忘记把 $+15$ 变成 $-15$，算出 $15+16=31$，会错选 B。",
        "配方时两边误加一次项系数的绝对值 $8$ 而不是一半的平方 $16$，算出 $-15+8=-7$，会错选 D。"
      ],
      "summary": "二次项系数为 $1$ 时配方：先移常数项并变号，再在两边同加一次项系数一半的平方。"
    },
    "5": {
      "answer": "A",
      "knowledge": [
        {
          "name": "一元二次方程根与系数的关系",
          "content": "如果一元二次方程 $ax^2+bx+c=0$（$a\\ne0$）的两个实数根是 $x_1$ 和 $x_2$，那么 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。已知方程的一个根和一次项系数、求另一个根时，直接用两根之和公式最简便。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+5x-m=0$",
          "m": "这里 $a=1$，$b=5$，所以两根之和等于 $-\\dfrac{5}{1}=-5$，不需要先求 $m$。",
          "at": [
            [
              1,
              "$\\therefore x_1+x_2=-\\dfrac{5}{1}=-5$"
            ]
          ]
        },
        {
          "q": "一个根是 $-6$",
          "m": "把 $x_1=-6$ 代入两根之和的关系式，就能直接求出另一根 $x_2$。",
          "at": [
            [
              1,
              "$-6+x_2=-5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "另一个根",
          "m": "解出 $x_2$ 的值。"
        }
      ],
      "idea": "用一元二次方程两根之和等于 $-\\dfrac{b}{a}$，代入已知根 $-6$，一步求出另一个根。",
      "steps": [
        {
          "title": "用两根之和求另一个根",
          "work": [
            "设方程 $x^2+5x-m=0$ 的两个根分别为 $x_1$，$x_2$，其中 $x_1=-6$",
            "在方程 $x^2+5x-m=0$ 中，$a=1$，$b=5$",
            "$\\therefore x_1+x_2=-\\dfrac{5}{1}=-5$（一元二次方程根与系数的关系）",
            "$-6+x_2=-5$（代入 $x_1=-6$）",
            "$x_2=-5+6$（把 $-6$ 移到等号右边变成 $+6$）",
            "$x_2=1$"
          ],
          "why": "常数项 $-m$ 含有未知字母，而一次项系数 $5$ 和二次项系数 $1$ 都是已知数，用两根之和能绕开 $m$ 直接求解。"
        }
      ],
      "end": [
        1,
        "$x_2=1$"
      ],
      "check": "换一种方法验：把 $x=-6$ 代入原方程，得 $(-6)^2+5\\times(-6)-m=0$，即 $36-30-m=0$，解得 $m=6$。原方程是 $x^2+5x-6=0$，因式分解得 $(x+6)(x-1)=0$，两根是 $-6$ 和 $1$，正确。",
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$-6+1=-5$，正好等于 $-\\dfrac{b}{a}=-5$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若另一根是 $2$，两根之和是 $-6+2=-4$，不等于 $-5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若另一根是 $-1$，两根之和是 $-6+(-1)=-7$，不等于 $-5$；移项时把 $-5+6$ 算成 $5-6=-1$ 就会错算出 $-1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若另一根是 $-2$，两根之和是 $-6+(-2)=-8$，不等于 $-5$。"
        }
      ],
      "pitfalls": [
        "把两根之和公式记成 $x_1+x_2=\\dfrac{b}{a}=5$（漏掉负号），会错算出 $x_2=11$。",
        "把 $-6+x_2=-5$ 移项时没有把 $-6$ 变号，算成 $-5-6=-11$。"
      ],
      "summary": "已知一元二次方程的一个根求另一个根：优先看系数，一次项系数已知就用 $x_1+x_2=-\\dfrac{b}{a}$，常数项已知就用 $x_1x_2=\\dfrac{c}{a}$。"
    },
    "6": {
      "answer": "B",
      "knowledge": [
        {
          "name": "平均增长率问题",
          "content": "如果初始量是 $a$，每期的平均增长率是 $x$，那么经过 $1$ 期后的量是 $a(1+x)$，经过 $2$ 期后的量是 $a(1+x)^2$。题目给出起始量、经过两期后的最终量，要求列增长率方程时用。"
        }
      ],
      "keys": [
        {
          "q": "一月份的 $8000$ 辆",
          "m": "初始量是 $8000$ 辆。",
          "at": [
            [
              1,
              "一月份销售量为 $8000$ 辆"
            ]
          ]
        },
        {
          "q": "增加到三月份的 $12000$ 辆",
          "m": "从一月份到三月份经过了 $2$ 个月，且 $12000$ 辆只是三月份单月的销量，不是三个月销量之和。",
          "at": [
            [
              1,
              "$8000(1+x)(1+x)=8000(1+x)^2$"
            ],
            [
              1,
              "$8000(1+x)^2=12000$"
            ]
          ]
        },
        {
          "q": "平均每月增长率为 $x$",
          "m": "每个月的销量都是在上一个月的基础上乘 $(1+x)$。",
          "at": [
            [
              1,
              "二月份销售量为 $8000(1+x)$ 辆"
            ]
          ]
        },
        {
          "goal": true,
          "q": "可列方程为",
          "m": "用三月份销量的代数式等于 $12000$ 列出方程。"
        }
      ],
      "idea": "从一月份的销量出发，先乘一次 $(1+x)$ 得到二月份销量，再乘一次 $(1+x)$ 得到三月份销量，令三月份销量等于 $12000$。",
      "steps": [
        {
          "title": "依次写出二月、三月的销量并列方程",
          "work": [
            "一月份销售量为 $8000$ 辆",
            "按平均每月增长率 $x$ 计算，二月份销售量为 $8000(1+x)$ 辆",
            "三月份在二月份的基础上再增长 $x$，所以三月份销售量为 $8000(1+x)(1+x)=8000(1+x)^2$ 辆",
            "因为三月份销售量为 $12000$ 辆，所以列方程得 $8000(1+x)^2=12000$"
          ],
          "why": "增长率是以上一个月为基数计算的，一月到三月连续增长两次，因此连续乘两次 $(1+x)$。"
        }
      ],
      "end": [
        1,
        "$8000(1+x)^2=12000$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "左边的 $8000(1+2x)$ 把两个月的增长率直接相加，没有以二月份销量为基数再增长；且右边把三月份销量 $12000$ 少写了一个 $0$，写成了 $1200$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "左边 $8000(1+x)^2$ 正是经过两个月连续增长后的三月份销量，右边是三月份销量 $12000$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "左边算的是一月、二月、三月三个月的销量总和，但题目给的 $12000$ 辆只是三月份单月的销量。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "左边把连续乘两次 $(1+x)$ 错写成了乘 $2$ 再乘 $(1+x)$，表示的是二月份销量的 $2$ 倍。"
        }
      ],
      "pitfalls": [
        "没有分清“三月份的销量”和“第一季度（一至三月）的总销量”，把三个月销量全部加起来，会错选 C。",
        "把连续两次按增长率 $x$ 增长误写成 $(1+2x)$，会错选 A。"
      ],
      "summary": "列平均增长率方程：看清经过几期、最终量是单期量还是几期总和，经过两期的单期量用“初始量 $\\times(1+x)^2=$ 最终量”。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数的象限符号与增减性",
          "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k<0$）：图象位于第二、四象限。第二象限内的点满足 $x<0$、$y>0$，第四象限内的点满足 $x>0$、$y<0$；在每一个象限内，$y$ 随 $x$ 的增大而增大。比较双曲线上几个点的纵坐标大小时用。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{k}{x}(k<0)$",
          "m": "$k<0$ 说明双曲线在第二、四象限，且在每个象限内 $y$ 随 $x$ 的增大而增大。",
          "at": [
            [
              1,
              "$\\because k<0$"
            ],
            [
              2,
              "$\\because k<0$，在第二象限内 $y$ 随 $x$ 的增大而增大"
            ]
          ]
        },
        {
          "q": "$A(-4, y_1)$，$B(-2, y_2)$，$C(3, y_3)$",
          "m": "点 $A$、$B$ 的横坐标都是负数，在第二象限；点 $C$ 的横坐标是正数，在第四象限。",
          "at": [
            [
              1,
              "点 $A(-4,y_1)$ 和点 $B(-2,y_2)$ 的横坐标小于 $0$"
            ],
            [
              1,
              "点 $C(3,y_3)$ 的横坐标大于 $0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1$，$y_2$，$y_3$ 的大小关系",
          "m": "先按象限分出正负，再比较同在第二象限的两个纵坐标。"
        }
      ],
      "idea": "先根据横坐标的正负判断三个点各自所在的象限，定出 $y_1$、$y_2$ 是正数、$y_3$ 是负数；再利用第二象限内 $y$ 随 $x$ 的增大而增大，比较 $y_1$ 和 $y_2$。",
      "steps": [
        {
          "title": "先由象限定出正负",
          "work": [
            "$\\because k<0$",
            "$\\therefore$ 反比例函数 $y=\\dfrac{k}{x}$ 的图象位于第二、四象限（$k<0$ 时反比例函数图象在第二、四象限）",
            "点 $A(-4,y_1)$ 和点 $B(-2,y_2)$ 的横坐标小于 $0$，都在第二象限，所以 $y_1>0$，$y_2>0$",
            "点 $C(3,y_3)$ 的横坐标大于 $0$，在第四象限，所以 $y_3<0$",
            "$\\therefore y_3<y_1$ 且 $y_3<y_2$（负数小于正数）"
          ],
          "why": "反比例函数的增减性只能在同一个象限内用，先分象限定正负，马上就知道 $y_3$ 最小。"
        },
        {
          "title": "比较同在第二象限的 $y_1$ 和 $y_2$",
          "work": [
            "$\\because k<0$，在第二象限内 $y$ 随 $x$ 的增大而增大",
            "点 $A$ 的横坐标 $-4$ 小于点 $B$ 的横坐标 $-2$（即 $-4<-2<0$）",
            "$\\therefore y_1<y_2$（在第二象限内 $y$ 随 $x$ 的增大而增大）",
            "结合第 1 步，得 $y_3<y_1<y_2$"
          ],
          "why": "点 $A$ 和点 $B$ 都在第二象限，就可以直接用这个象限内的增减性比较。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "结合第 1 步，得 $y_3<y_1<y_2$"
      ],
      "check": "取满足 $k<0$ 的具体数 $k=-12$ 代入检验：$y_1=\\dfrac{-12}{-4}=3$，$y_2=\\dfrac{-12}{-2}=6$，$y_3=\\dfrac{-12}{3}=-4$，确实满足 $-4<3<6$，即 $y_3<y_1<y_2$。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把第二象限内的增减性用反了，按“$y$ 随 $x$ 增大而减小”判断就会把 $y_1$ 和 $y_2$ 的顺序弄反。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "忽略了三个点的正负号，直接按横坐标的绝对值 $|-4|>|3|>|-2|$ 比较出 $|y_1|<|y_3|<|y_2|$；但点 $C$ 在第四象限，$y_3$ 是负数，应排在最前面。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "点 $C$ 在第四象限得 $y_3<0$，点 $A$、$B$ 在第二象限且 $-4<-2$ 得 $0<y_1<y_2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "既把负数 $y_3$ 排在了正数 $y_2$ 的后面，又弄反了 $y_1$ 和 $y_2$ 的大小顺序。"
        }
      ],
      "pitfalls": [
        "忘记“在每个象限内”的前提，看见 $k<0$ 就直接从 $-4<-2<3$ 推出 $y_1<y_2<y_3$，漏掉了正负号的变化。",
        "把 $k<0$ 的增减性记反，在第二象限里写成 $y_2<y_1$，会错选 A。"
      ],
      "summary": "比较反比例函数上点的纵坐标大小：先分象限定正负，再在同一象限内用增减性比较，也可以给 $k$ 取一个具体值代入核对。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等，周长等于两条邻边长度之和的 $2$ 倍。题目给出平行四边形求边长、找平行线证相似时用。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似；相似三角形的对应边成比例。平行线与相交线围成“8”字形三角形时常用。"
        }
      ],
      "keys": [
        {
          "q": "▱$ABCD$",
          "m": "对边平行且相等，所以 $AB\\parallel CD$（即 $AB\\parallel DF$），且 $BC=AD$，$CD=AB$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              3,
              "$\\because$ 平行四边形的对边相等"
            ]
          ]
        },
        {
          "q": "$DE:AE=1:2$",
          "m": "既是求 $AE$ 和 $AD$ 的条件，也是 $\\triangle FDE$ 与 $\\triangle BAE$ 的相似比。",
          "at": [
            [
              1,
              "$\\because DE:AE=1:2$，$DE=3$"
            ],
            [
              2,
              "$\\therefore\\dfrac{DF}{AB}=\\dfrac{DE}{AE}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$DE=3$，$DF=4$",
          "m": "用 $DE=3$ 算出 $AD$，用 $DF=4$ 和相似比算出 $AB$。",
          "at": [
            [
              1,
              "$\\because DE:AE=1:2$，$DE=3$"
            ],
            [
              2,
              "$\\dfrac{4}{AB}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "▱$ABCD$ 的周长",
          "m": "先分别求出两条邻边 $AB$ 和 $AD$ 的长，再算 $2(AB+AD)$。"
        }
      ],
      "idea": "先由 $DE:AE=1:2$ 和 $DE=3$ 求出 $AE$ 与 $AD$；再由平行四边形对边平行证明 $\\triangle FDE\\sim\\triangle BAE$，求出 $AB$；最后算周长。",
      "steps": [
        {
          "title": "求 $AE$ 和 $AD$ 的长",
          "work": [
            "$\\because DE:AE=1:2$，$DE=3$",
            "$\\therefore AE=2DE=2\\times3=6$",
            "$\\therefore AD=AE+DE=6+3=9$"
          ],
          "why": "点 $E$ 在边 $AD$ 上，知道 $DE$ 和两段的比，就能立刻算出整条边 $AD$。"
        },
        {
          "title": "证明 $\\triangle FDE\\sim\\triangle BAE$ 并求 $AB$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AB\\parallel CD$（平行四边形的对边平行）",
            "$\\because$ 点 $F$ 在 $CD$ 的延长线上，$\\therefore AB\\parallel DF$（点 $C$、$D$、$F$ 在同一直线上）",
            "$\\therefore\\angle FDE=\\angle BAE$（两直线平行，内错角相等）",
            "又 $\\angle FED=\\angle BEA$（对顶角相等）",
            "$\\therefore\\triangle FDE\\sim\\triangle BAE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{AB}=\\dfrac{DE}{AE}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{AB}=\\dfrac{1}{2}$（代入 $DF=4$）",
            "$AB=8$（交叉相乘）"
          ],
          "why": "$DF$ 和要求的 $AB$ 互相平行，线段 $AD$ 和 $BF$ 又交于点 $E$，正好组成一对相似三角形。"
        },
        {
          "title": "计算平行四边形的周长",
          "work": [
            "$\\because$ 平行四边形的对边相等",
            "$\\therefore BC=AD=9$，$CD=AB=8$",
            "$\\therefore$ 平行四边形 $ABCD$ 的周长为 $2\\times(AB+AD)=2\\times(8+9)=34$"
          ],
          "why": "平行四边形的四条边由两组相等的对边组成，算出两条邻边就能求周长。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 平行四边形 $ABCD$ 的周长为 $2\\times(AB+AD)=2\\times(8+9)=34$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "平行四边形两条邻边之和已经是 $8+9=17$，四条边的周长是 $17\\times2=34$，不是 $21$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "求 $AD$ 时只用了 $AE=6$ 而漏加了 $DE=3$，按 $2\\times(8+6)=28$ 来算就会得到 $28$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $AB=8$、$AD=9$ 算得周长为 $2\\times(8+9)=34$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把两条邻边 $8$ 和 $9$ 相加再乘 $2$ 得 $34$，不是 $48$。"
        }
      ],
      "pitfalls": [
        "把 $DE:AE=1:2$ 当成 $DF:AB=2:1$（相似比写反），会错算出 $AB=2$，周长算成 $22$。",
        "算出 $AE=6$ 后直接把 $AE$ 当成整条边 $AD$，漏加 $DE=3$，会错选 B。"
      ],
      "summary": "平行四边形与延长线交点求边长：利用对边平行证“8”字形三角形相似，按对应顶点顺序写出边之比，算出邻边后再求周长。"
    },
    "9": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于对应边之比（即相似比）。中心投影问题中，点光源到胶片的距离和到屏幕的距离就是两个相似三角形的对应高。"
        }
      ],
      "keys": [
        {
          "q": "投射到与胶片平行的屏幕上",
          "m": "$AB\\parallel CD$，由此可以证明 $\\triangle OAB\\sim\\triangle OCD$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD$"
            ]
          ]
        },
        {
          "q": "$AB=3\\text{cm}$，胶片与屏幕的距离 $EF$ 为定值",
          "m": "设 $EF=d$（$d$ 是不变的常数），则点光源到屏幕的距离 $OF=OE+EF=x+d$。",
          "at": [
            [
              1,
              "设胶片与屏幕的距离 $EF=d$（$d$ 为定值），则 $OF=OE+EF=x+d$"
            ]
          ]
        },
        {
          "q": "$OE$ 长为 $x$（单位：$\\text{cm}$），$CD$ 长为 $y$（单位：$\\text{cm}$）",
          "m": "$OE$ 和 $OF$ 是对应高，$AB$ 和 $CD$ 是对应底边，写出比例式就能把 $y$ 用 $x$ 表示出来。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AB}{CD}=\\dfrac{OE}{OF}$"
            ]
          ]
        },
        {
          "q": "当 $x=60$ 时，$y=43$",
          "m": "代入关系式就能求出定值 $3d$（即 $d$），得到具体的函数表达式。",
          "at": [
            [
              2,
              "把 $x=60$，$y=43$ 代入 $y=\\dfrac{3d}{x}+3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y$ 与 $x$ 的函数关系",
          "m": "把式子整理成 $y$ 等于含 $x$ 的表达式。"
        }
      ],
      "idea": "先由 $AB\\parallel CD$ 证明 $\\triangle OAB\\sim\\triangle OCD$，用对应高的比等于相似比列出含定值 $d$ 的关系式并化成 $y=\\dfrac{3d}{x}+3$，再代入 $x=60$、$y=43$ 求出 $3d$。",
      "steps": [
        {
          "title": "由相似三角形推导出 $y$ 与 $x$ 的关系式",
          "work": [
            "设胶片与屏幕的距离 $EF=d$（$d$ 为定值），则 $OF=OE+EF=x+d$",
            "$\\because AB\\parallel CD$",
            "$\\therefore\\angle OAB=\\angle OCD$，$\\angle OBA=\\angle ODC$（两直线平行，同位角相等）",
            "$\\therefore\\triangle OAB\\sim\\triangle OCD$（两角分别相等的两个三角形相似）",
            "由距离的定义及题图中的直角标记可知，$OE\\perp AB$，$OF\\perp CD$，所以 $OE$、$OF$ 分别是 $\\triangle OAB$ 与 $\\triangle OCD$ 的对应高",
            "$\\therefore\\dfrac{AB}{CD}=\\dfrac{OE}{OF}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{3}{y}=\\dfrac{x}{x+d}$（代入 $AB=3$，$CD=y$，$OE=x$，$OF=x+d$）",
            "$xy=3(x+d)$（交叉相乘）",
            "$xy=3x+3d$（去括号）",
            "$y=\\dfrac{3x+3d}{x}=3+\\dfrac{3d}{x}=\\dfrac{3d}{x}+3$（两边都除以 $x$，拆开分子）"
          ],
          "why": "不知道函数类型时，先用几何相似把 $y$ 和 $x$ 的精确等量关系写出来，自然就看出函数长什么样。"
        },
        {
          "title": "代入 $x=60$、$y=43$ 求出定值 $3d$",
          "work": [
            "把 $x=60$，$y=43$ 代入 $y=\\dfrac{3d}{x}+3$",
            "$43=\\dfrac{3d}{60}+3$",
            "$\\dfrac{3d}{60}=40$（两边都减 $3$）",
            "$3d=2400$（两边都乘 $60$）",
            "$\\therefore y=\\dfrac{2400}{x}+3$"
          ],
          "why": "式子里只需要 $3d$ 这一个整体，算出 $3d=2400$ 回代就得到最终表达式。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore y=\\dfrac{2400}{x}+3$"
      ],
      "check": "算出 $d=2400\\div3=800\\text{ cm}$，此时 $OF=60+800=860\\text{ cm}$。验算对应高的比：$\\dfrac{OE}{OF}=\\dfrac{60}{860}=\\dfrac{3}{43}$，正好等于 $\\dfrac{AB}{CD}=\\dfrac{3}{43}$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "误把 $y$ 与 $x$ 当成正比例函数 $y=kx$，代入 $(60,43)$ 算出 $k=\\dfrac{43}{60}$；但 $x$ 越大（光源越远）像 $CD$ 应越小，不是越大。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误把关系式设成一次函数 $y=kx+3$，代入 $(60,43)$ 算出 $k=\\dfrac{43-3}{60}=\\dfrac{2}{3}$，同样违背 $x$ 增大时 $y$ 减小的规律。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误以为 $y$ 与 $x$ 成反比例 $y=\\dfrac{k}{x}$，直接算 $60\\times43=2580$，漏掉了分式化简后的常数项 $+3$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "符合由相似推出的 $y=\\dfrac{3d}{x}+3$，且 $x=60$ 时 $y=\\dfrac{2400}{60}+3=43$。"
        }
      ],
      "pitfalls": [
        "没有先列几何关系式就凭直觉猜 $y$ 与 $x$ 是反比例函数 $y=\\dfrac{k}{x}$，算成 $k=60\\times43=2580$，会错选 C。",
        "把距离 $EF$ 当成点光源到屏幕的距离 $OF$，漏加了 $OE=x$，也会把常数项 $+3$ 弄丢。"
      ],
      "summary": "投影与函数综合题：先由平行证相似，用对应高的比等于相似比写出等式，再整理成用 $x$ 表示 $y$ 的式子，最后代入已知数据求常数。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "直角三角形全等的判定（AAS 与 HL）",
          "content": "两角及其中一角的对边对应相等的两个三角形全等（AAS）；斜边和一条直角边对应相等的两个直角三角形全等（HL）。正方形中出现互相垂直的线段和相等线段时，常用来证明边相等、角相等。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似，相似三角形的对应边成比例。直角三角形中通过“同角的余角相等”找到相等的锐角，是证明相似的常用办法。"
        },
        {
          "name": "等腰三角形三线合一",
          "content": "等腰三角形顶角的平分线、底边上的中线、底边上的高互相重合。已知两条腰相等且有顶角平分线时，可直接推出这条顶角平分线垂直平分底边。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$ 中，$AB=2$，$E$ 是 $BC$ 的中点",
          "m": "$BC=CD=2$，$\\angle B=\\angle BCD=90^\\circ$，$BE=EC=1$，用勾股定理能算出 $ED=\\sqrt{5}$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形，$AB=2$，$E$ 是 $BC$ 的中点"
            ],
            [
              1,
              "$ED=\\sqrt{CD^2+CE^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$"
            ]
          ]
        },
        {
          "q": "在 $BC$ 延长线上取点 $F$ 使 $EF=ED$",
          "m": "$EF=\\sqrt{5}$，既能算 $BF=1+\\sqrt{5}$，又是证 $\\triangle FME\\cong\\triangle DCE$ 的等边条件。",
          "at": [
            [
              2,
              "$EF=ED$（已知）"
            ],
            [
              3,
              "$\\therefore BF=BE+EF=1+\\sqrt{5}$"
            ]
          ]
        },
        {
          "q": "过点 $F$ 作 $FG\\perp ED$ 交 $ED$ 于点 $M$",
          "m": "$\\angle FME=\\angle GME=90^\\circ$，与 $\\angle BCD=90^\\circ$ 配合能用“同角的余角相等”推出 $\\angle MFE=\\angle CDE$。",
          "at": [
            [
              1,
              "$\\because FG\\perp ED$ 于点 $M$"
            ],
            [
              3,
              "$\\because\\angle GBE=\\angle GME=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确结论的个数",
          "m": "把①②③④逐个推算清楚，再数正确结论共有几个。"
        }
      ],
      "idea": "先利用互余证明 $\\angle NFC=\\angle EDC$，由 $\\triangle FCN\\sim\\triangle DCE$ 判断①；再证 $\\triangle FME\\cong\\triangle DCE$ 得 $EM=EC=1$，利用原图线段 $EN$ 证 $\\mathrm{Rt}\\triangle EMN\\cong\\mathrm{Rt}\\triangle ECN$ 判断②；接着由 $\\triangle FBG\\sim\\triangle DCE$ 求出 $BG$，证 $\\mathrm{Rt}\\triangle GBE\\cong\\mathrm{Rt}\\triangle GME$ 判断④；最后设原图线段 $CM$ 与 $EN$ 交于点 $H$，由 $\\triangle EHC\\sim\\triangle GBE$ 算出 $\\dfrac{CM}{EG}$ 判断③。",
      "steps": [
        {
          "title": "求 $ED$ 的长，并证明 $\\triangle FCN\\sim\\triangle DCE$，判断①",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，$AB=2$，$E$ 是 $BC$ 的中点",
            "$\\therefore BC=CD=2$，$\\angle B=\\angle DCE=\\angle FCN=90^\\circ$，$BE=CE=1$（正方形的四条边相等、四个角都是直角，中点平分线段）",
            "在 $\\mathrm{Rt}\\triangle DCE$ 中，$ED=\\sqrt{CD^2+CE^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理）",
            "$\\because FG\\perp ED$ 于点 $M$",
            "$\\therefore\\angle FME=90^\\circ$，$\\angle NFC+\\angle DEC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\angle DCE=90^\\circ$，$\\therefore\\angle EDC+\\angle DEC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle NFC=\\angle EDC$（同角的余角相等）",
            "$\\because\\angle FCN=\\angle DCE=90^\\circ$，$\\angle NFC=\\angle EDC$",
            "$\\therefore\\triangle FCN\\sim\\triangle DCE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CN}{CE}=\\dfrac{CF}{CD}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{CN}{CF}=\\dfrac{CE}{CD}=\\dfrac{1}{2}$（比例的性质，代入 $CE=1$，$CD=2$）",
            "结论①正确"
          ],
          "why": "$CN$ 和 $CF$ 都是 $\\mathrm{Rt}\\triangle FCN$ 的直角边，证 $\\mathrm{Rt}\\triangle FCN$ 与三边已知的 $\\mathrm{Rt}\\triangle DCE$ 相似，比值立刻就出来。"
        },
        {
          "title": "证两次全等，判断②",
          "work": [
            "在 $\\triangle FME$ 和 $\\triangle DCE$ 中：$\\angle FME=\\angle DCE=90^\\circ$，$\\angle MFE=\\angle CDE$（第 1 步已证），$EF=ED$（已知）",
            "$\\therefore\\triangle FME\\cong\\triangle DCE$（AAS）",
            "$\\therefore EM=EC=1$（全等三角形的对应边相等）",
            "观察原图中的线段 $EN$（图中红色实线）",
            "在 $\\mathrm{Rt}\\triangle EMN$ 和 $\\mathrm{Rt}\\triangle ECN$ 中，$EN=EN$（公共斜边），$EM=EC$（已证）",
            "$\\therefore\\mathrm{Rt}\\triangle EMN\\cong\\mathrm{Rt}\\triangle ECN$（HL）",
            "$\\therefore NM=NC$，$\\angle MEN=\\angle CEN$（全等三角形的对应边相等、对应角相等）",
            "结论②正确"
          ],
          "why": "题目给了 $EF=ED$，正好把相似升级为全等得出 $EM=EC$；借助原图中的线段 $EN$，两个直角三角形共享斜边 $EN$，用 HL 就能推出 $NM=NC$。"
        },
        {
          "title": "求 $BG$ 的长并计算四边形 $GBEM$ 的面积，判断④",
          "work": [
            "$\\because\\angle FBG=\\angle DCE=90^\\circ$，$\\angle BFG=\\angle CDE$（第 1 步已证）",
            "$\\therefore\\triangle FBG\\sim\\triangle DCE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BG}{CE}=\\dfrac{BF}{CD}$（相似三角形的对应边成比例）",
            "$\\because EF=ED=\\sqrt{5}$，$BE=1$，$\\therefore BF=BE+EF=1+\\sqrt{5}$",
            "$\\dfrac{BG}{1}=\\dfrac{1+\\sqrt{5}}{2}$，即 $BG=\\dfrac{\\sqrt{5}+1}{2}$（代入 $CE=1$，$CD=2$，$BF=1+\\sqrt{5}$）",
            "$\\because\\angle GBE=\\angle GME=90^\\circ$，$GE=GE$（公共斜边），$BE=ME=1$（第 1、2 步已证 $BE=CE=1$ 且 $ME=CE=1$）",
            "$\\therefore\\mathrm{Rt}\\triangle GBE\\cong\\mathrm{Rt}\\triangle GME$（HL）",
            "$\\therefore S_{\\triangle GME}=S_{\\triangle GBE}$，$\\angle BEG=\\angle MEG$（全等三角形面积相等、对应角相等）",
            "$\\therefore S_{\\text{四边形}GBEM}=S_{\\triangle GBE}+S_{\\triangle GME}=2S_{\\triangle GBE}$（图中橙色阴影区域）",
            "$=2\\times\\dfrac{1}{2}\\times BE\\times BG=1\\times\\dfrac{\\sqrt{5}+1}{2}=\\dfrac{\\sqrt{5}+1}{2}$",
            "结论④正确"
          ],
          "why": "四边形 $GBEM$ 可以沿对角线 $GE$ 分成两个直角三角形，由 $BE=ME=1$ 证得这两个直角三角形全等，面积算起来最省事。"
        },
        {
          "title": "设 $CM$ 与 $EN$ 交于点 $H$，计算 $\\dfrac{CM}{EG}$，判断③",
          "work": [
            "设原图中的线段 $CM$（图中蓝色实线）与 $EN$ 交于点 $H$",
            "$\\because EM=EC$ 且 $\\angle MEN=\\angle CEN$（第 2 步已证）",
            "$\\therefore EN\\perp CM$，$CH=MH=\\dfrac{1}{2}CM$（等腰三角形三线合一）",
            "$\\because\\angle BEG+\\angle MEG+\\angle MEN+\\angle CEN=180^\\circ$（点 $B$、$E$、$C$ 在同一直线上）",
            "且 $\\angle BEG=\\angle MEG$，$\\angle MEN=\\angle CEN$",
            "$\\therefore 2\\angle BEG+2\\angle CEN=180^\\circ$，即 $\\angle BEG+\\angle CEN=90^\\circ$",
            "$\\because$ 在 $\\mathrm{Rt}\\triangle GBE$ 中，$\\angle BEG+\\angle BGE=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle CEN=\\angle BGE$（同角的余角相等）",
            "$\\because\\angle EHC=\\angle GBE=90^\\circ$，$\\angle HEC=\\angle BGE$",
            "$\\therefore\\triangle EHC\\sim\\triangle GBE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{HC}{BE}=\\dfrac{EC}{GE}$（相似三角形的对应边成比例）",
            "$\\dfrac{HC}{1}=\\dfrac{1}{EG}$，即 $HC=\\dfrac{1}{EG}$（代入 $BE=1$，$EC=1$）",
            "$\\therefore CM=2HC=\\dfrac{2}{EG}$",
            "在 $\\mathrm{Rt}\\triangle GBE$ 中，$EG^2=BE^2+BG^2=1^2+\\left(\\dfrac{\\sqrt{5}+1}{2}\\right)^2=1+\\dfrac{6+2\\sqrt{5}}{4}=\\dfrac{5+\\sqrt{5}}{2}$（勾股定理）",
            "$\\therefore\\dfrac{CM}{EG}=\\dfrac{2}{EG^2}=\\dfrac{2}{\\dfrac{5+\\sqrt{5}}{2}}=\\dfrac{4}{5+\\sqrt{5}}=\\dfrac{4(5-\\sqrt{5})}{(5+\\sqrt{5})(5-\\sqrt{5})}=\\dfrac{4(5-\\sqrt{5})}{20}=\\dfrac{5-\\sqrt{5}}{5}$",
            "$\\because 5<6.25=2.5^2$，得 $\\sqrt{5}<2.5$，所以 $5-\\sqrt{5}>2.5=\\dfrac{5}{2}$，从而 $\\dfrac{CM}{EG}=\\dfrac{5-\\sqrt{5}}{5}>\\dfrac{1}{2}$，即 $\\dfrac{CM}{EG}\\ne\\dfrac{1}{2}$",
            "结论③错误；综上，正确结论是①②④，共 $3$ 个"
          ],
          "why": "$CM$ 和 $EG$ 不在同一个三角形里，借助 $EN\\perp CM$ 构造出与 $\\triangle GBE$ 相似的 $\\triangle EHC$，就能算出 $CM$ 与 $EG$ 的精确关系。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "正确结论是①②④，共 $3$ 个"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 308.88\"><polygon points=\"65.93,94.99 65.93,245.75 159.1,245.75 200.76,162.41\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"65.93,59.4 65.93,245.75 252.27,245.75 252.27,59.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.27\" y1=\"245.75\" x2=\"367.43\" y2=\"245.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"159.1\" y1=\"245.75\" x2=\"252.27\" y2=\"59.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"367.43\" y1=\"245.75\" x2=\"65.93\" y2=\"94.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.93\" y1=\"94.99\" x2=\"159.1\" y2=\"245.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"159.1\" y1=\"245.75\" x2=\"252.27\" y2=\"188.16\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.27\" y1=\"245.75\" x2=\"200.76\" y2=\"162.41\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"208.81,166.44 204.79,174.49 196.74,170.46\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"65.93,236.75 74.93,236.75 74.93,245.75\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"252.27,236.75 261.27,236.75 261.27,245.75\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"220.56,207.76 224.24,213.71 230.2,210.03\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"175.46\" y1=\"201.84\" x2=\"184.4\" y2=\"206.32\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"205.68\" y1=\"240.75\" x2=\"205.68\" y2=\"250.75\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"112.51\" y1=\"240.75\" x2=\"112.51\" y2=\"250.75\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"65.93\" cy=\"59.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.93\" y=\"55.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.93\" cy=\"245.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.93\" y=\"261.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"252.27\" cy=\"245.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"247.27\" y=\"263.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"252.27\" cy=\"59.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"258.27\" y=\"53.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"159.1\" cy=\"245.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"154.1\" y=\"263.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"367.43\" cy=\"245.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"373.43\" y=\"259.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"65.93\" cy=\"94.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.93\" y=\"99.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"200.76\" cy=\"162.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184.76\" y=\"151.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"252.27\" cy=\"188.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"260.27\" y=\"184.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"226.52\" cy=\"204.08\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"235.52\" y=\"210.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
          "caption": "标出线段 $EN$ 与 $CM$ 的交点 $H$、等长线段及四边形 $GBEM$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "线段 $EN$（突出标出），证明 $\\mathrm{Rt}\\triangle EMN\\cong\\mathrm{Rt}\\triangle ECN$ 并垂直平分 $CM$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "线段 $CM$（突出标出），与 $EN$ 垂直交于点 $H$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "等长刻度：$BE=EC=EM=1$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "四边形 $GBEM$，由两个全等直角三角形 $GBE$ 和 $GME$ 拼成"
            }
          ]
        }
      ],
      "check": "换一种算法验算④：$S_{\\triangle GBF}=\\dfrac{1}{2}BF\\cdot BG=\\dfrac{1}{2}(1+\\sqrt{5})\\cdot\\dfrac{1+\\sqrt{5}}{2}=\\dfrac{3+\\sqrt{5}}{2}$，而 $S_{\\triangle FME}=S_{\\triangle DCE}=\\dfrac{1}{2}\\times2\\times1=1$，所以 $S_{\\text{四边形}GBEM}=S_{\\triangle GBF}-S_{\\triangle FME}=\\dfrac{3+\\sqrt{5}}{2}-1=\\dfrac{\\sqrt{5}+1}{2}$，结果一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏掉了另外 $2$ 个正确结论，①②④都是正确的。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏掉了①②④中的 $1$ 个正确结论。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "①②④都成立，只有③不成立（实际 $\\dfrac{CM}{EG}=\\dfrac{5-\\sqrt{5}}{5}\\ne\\dfrac{1}{2}$），共 $3$ 个正确。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误把③也当成正确的了。由相似得出的是 $CM\\cdot EG=2$，不是 $\\dfrac{CM}{EG}=\\dfrac{1}{2}$。"
        }
      ],
      "pitfalls": [
        "写 $\\triangle FCN\\sim\\triangle DCE$ 时弄反对应顶点顺序，把 $\\dfrac{CN}{CF}$ 错算成 $\\dfrac{CD}{CE}=2$，会误判①错误。",
        "看到 $\\dfrac{CN}{CF}=\\dfrac{1}{2}$ 就想当然以为 $\\dfrac{CM}{EG}$ 也是 $\\dfrac{1}{2}$，没有实际算出 $CM$ 与 $EG$ 的关系，会错选 D。"
      ],
      "summary": "正方形中出现互相垂直且相等的线段时，先用“同角的余角相等”找全等与相似，再把等长线段传到公共斜边上用 HL 证全等。"
    },
    "11": {
      "answer": "$\\dfrac{4}{3}$",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "如果 $\\dfrac{a}{c}=\\dfrac{b}{d}$（$c\\ne0$，$d\\ne0$），那么交叉相乘有 $ad=bc$；若 $b\\ne0$，两边再同时除以 $bd$，就得到 $\\dfrac{a}{b}=\\dfrac{c}{d}$。已知一个比例式求另一组数的比值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{4}=\\frac{b}{3}$",
          "m": "交叉相乘得 $3a=4b$，再把 $b$ 除到左边、$3$ 除到右边，就能得到 $\\dfrac{a}{b}$。",
          "at": [
            [
              1,
              "$\\because\\dfrac{a}{4}=\\dfrac{b}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a}{b}$ 的值",
          "m": "写出最简分数 $\\dfrac{4}{3}$。"
        }
      ],
      "idea": "把比例式交叉相乘化成等积式 $3a=4b$，再两边同时除以 $3b$ 求出 $\\dfrac{a}{b}$。",
      "steps": [
        {
          "title": "变形求 $\\dfrac{a}{b}$",
          "work": [
            "$\\because\\dfrac{a}{4}=\\dfrac{b}{3}$",
            "$\\therefore 3a=4b$（比例的基本性质，交叉相乘）",
            "由式子 $\\dfrac{a}{b}$ 有意义可知 $b\\ne0$",
            "$\\therefore\\dfrac{a}{b}=\\dfrac{4}{3}$（等式两边同时除以 $3b$）"
          ],
          "why": "先化成乘积相等的形式再同时除以 $3b$，不容易把分子和分母写颠倒。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\dfrac{a}{b}=\\dfrac{4}{3}$"
      ],
      "check": "取 $a=4$，$b=3$，满足 $\\dfrac{4}{4}=\\dfrac{3}{3}=1$，此时 $\\dfrac{a}{b}=\\dfrac{4}{3}$，正确。",
      "pitfalls": [
        "把分子和分母写反，看到 $3a=4b$ 就误写成 $\\dfrac{a}{b}=\\dfrac{3}{4}$。验算一下：把 $a=3$、$b=4$ 代回原式得 $\\dfrac{3}{4}\\ne\\dfrac{4}{3}$，马上能发现写反了。"
      ],
      "summary": "由 $\\dfrac{a}{4}=\\dfrac{b}{3}$ 求 $\\dfrac{a}{b}$：可以直接设 $a=4k$、$b=3k$（$k\\ne0$），或者交叉相乘后再变回分数，最后取一组特值检查是否写反。"
    },
    "12": {
      "answer": "$\\dfrac{1}{3}$",
      "knowledge": [
        {
          "name": "用列表法求概率",
          "content": "试验分两步且每一种结果出现的可能性相同时，用表格把所有等可能的结果不重不漏地列出来，所求事件的概率等于“符合条件的结果数”除以“总结果数”。不放回地选取两件物品时，不能选同一件，表格对角线上的格子要排除。"
        }
      ],
      "keys": [
        {
          "q": "质量为 $20\\text{g}$ 和 $70\\text{g}$",
          "m": "右端比左端重 $70-20=50\\text{g}$，左端必须再加总质量为 $50\\text{g}$ 的两件物品才能平衡。",
          "at": [
            [
              1,
              "$70-20=50$（$\\text{g}$）"
            ]
          ]
        },
        {
          "q": "从质量为 $10\\text{g}$，$20\\text{g}$，$30\\text{g}$ 的三件物品中，随机选取两件",
          "m": "三件物品各只有一件，选两件是不放回抽取，共有 $3\\times2=6$ 种等可能结果。",
          "at": [
            [
              2,
              "共有 $6$ 种等可能的结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "天平恢复平衡的概率",
          "m": "数出质量之和正好是 $50\\text{g}$ 的结果数，再除以总结果数。"
        }
      ],
      "idea": "先算出左端托盘还需要增加多少克质量，再列表写出从三件物品中不放回地选两件的所有结果，数出符合条件的结果数求概率。",
      "steps": [
        {
          "title": "算出左端需要增加的质量",
          "work": [
            "天平右端质量为 $70\\text{g}$，左端已有质量为 $20\\text{g}$",
            "要使天平恢复平衡，左端还需放置的物品总质量为 $70-20=50$（$\\text{g}$）"
          ],
          "why": "只有天平左右两端总质量相等，天平才会平衡。"
        },
        {
          "title": "列表求概率",
          "work": [
            "从 $10\\text{g}$、$20\\text{g}$、$30\\text{g}$ 三件物品中不放回地选两件，列出全部情况（见图解表格，灰色对角线表示同一件物品不能重复选）",
            "由表格可知，共有 $6$ 种等可能的结果，分别是 $(10,20)$、$(10,30)$、$(20,10)$、$(20,30)$、$(30,10)$、$(30,20)$",
            "其中质量之和为 $50\\text{g}$ 的有 $(20,30)$ 和 $(30,20)$，共 $2$ 种（图中红色填充的格子）",
            "$\\therefore P(\\text{天平恢复平衡})=\\dfrac{2}{6}=\\dfrac{1}{3}$"
          ],
          "why": "列表能清楚地区分不放回抽取时的全部等可能结果，避免漏数或重复。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore P(\\text{天平恢复平衡})=\\dfrac{2}{6}=\\dfrac{1}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 196\"><rect x=\"118\" y=\"58\" width=\"90\" height=\"40\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><rect x=\"208\" y=\"98\" width=\"90\" height=\"40\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><rect x=\"298\" y=\"98\" width=\"90\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"208\" y=\"138\" width=\"90\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"298\" y=\"138\" width=\"90\" height=\"40\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><line x1=\"14\" y1=\"14\" x2=\"14\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"118\" y1=\"14\" x2=\"118\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"208\" y1=\"14\" x2=\"208\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"298\" y1=\"14\" x2=\"298\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"388\" y1=\"14\" x2=\"388\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"14\" x2=\"388\" y2=\"14\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"58\" x2=\"388\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"98\" x2=\"388\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"138\" x2=\"388\" y2=\"138\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"178\" x2=\"388\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"14\" x2=\"118\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"112\" y=\"31\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二件</text><text x=\"20\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一件</text><text x=\"163\" y=\"41\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">10 g</text><text x=\"66\" y=\"83\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">10 g</text><text x=\"253\" y=\"41\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">20 g</text><text x=\"66\" y=\"123\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">20 g</text><text x=\"343\" y=\"41\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">30 g</text><text x=\"66\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">30 g</text><text x=\"163\" y=\"83\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"253\" y=\"83\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(10, 20) 和30</text><text x=\"343\" y=\"83\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(10, 30) 和40</text><text x=\"163\" y=\"123\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(20, 10) 和30</text><text x=\"253\" y=\"123\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"343\" y=\"123\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(20, 30) 和50</text><text x=\"163\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(30, 10) 和40</text><text x=\"253\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(30, 20) 和50</text><text x=\"343\" y=\"163\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
          "caption": "从三件物品中不放回地选取两件的所有等可能结果",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "质量之和为 $50$ g、使天平恢复平衡的 $2$ 种结果"
            }
          ]
        }
      ],
      "pitfalls": [
        "忘记这是“不放回”地选两件，把 $(10,10)$、$(20,20)$、$(30,30)$ 也算进去，会错算成总结果有 $9$ 种、概率为 $\\dfrac{2}{9}$。",
        "直接把 $70\\text{g}$ 当成要凑的质量，忘记左盘原本已经有 $20\\text{g}$。"
      ],
      "summary": "选取物品求概率：先明确要满足的数值条件，再看是否放回，用列表把所有等可能结果写全后再算比值。"
    },
    "13": {
      "answer": "$30$",
      "knowledge": [
        {
          "name": "三边成比例的两个三角形相似",
          "content": "如果两个三角形的三组对应边的比相等，那么这两个三角形相似。题目直接给出三组边之比相等时用。"
        },
        {
          "name": "相似三角形周长的比等于相似比",
          "content": "两个三角形相似时，它们的周长之比等于对应边之比（即相似比）。已知相似比和两个三角形周长的和或差、求周长时，用设 $k$ 法最简便。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{AB}{DE}=\\frac{BC}{EF}=\\frac{CA}{FD}=\\frac{3}{2}$",
          "m": "三组对应边成比例，推出 $\\triangle ABC\\sim\\triangle DEF$ 且相似比为 $3:2$，所以周长之比也是 $3:2$。",
          "at": [
            [
              1,
              "$\\because\\dfrac{AB}{DE}=\\dfrac{BC}{EF}=\\dfrac{CA}{FD}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "q": "周长之差为 $15\\text{cm}$",
          "m": "用大的周长 $3k$ 减去小的周长 $2k$ 等于 $15$，可以求出每份 $k$。",
          "at": [
            [
              2,
              "$\\therefore 3k-2k=15$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle DEF$ 的周长",
          "m": "$\\triangle DEF$ 对应比中的 $2$ 份，算出 $k$ 后要算 $2k$，不要算成 $3k$。"
        }
      ],
      "idea": "先由三边成比例判定两个三角形相似，得到周长之比是 $3:2$；再设两个周长分别为 $3k$ 和 $2k$，利用周长之差为 $15\\text{cm}$ 求出 $k$，从而算出 $\\triangle DEF$ 的周长。",
      "steps": [
        {
          "title": "判定相似并得到周长之比",
          "work": [
            "$\\because\\dfrac{AB}{DE}=\\dfrac{BC}{EF}=\\dfrac{CA}{FD}=\\dfrac{3}{2}$",
            "$\\therefore\\triangle ABC\\sim\\triangle DEF$，相似比为 $3:2$（三边成比例的两个三角形相似）",
            "$\\therefore\\triangle ABC$ 与 $\\triangle DEF$ 的周长之比为 $3:2$（相似三角形周长的比等于相似比）"
          ],
          "why": "题目给的是三边的比，要先推出相似，才能把边的比转化成周长的比。"
        },
        {
          "title": "设份数求 $\\triangle DEF$ 的周长",
          "work": [
            "设 $\\triangle ABC$ 的周长为 $3k\\text{ cm}$，$\\triangle DEF$ 的周长为 $2k\\text{ cm}$（$k>0$）",
            "$\\because\\triangle ABC$ 和 $\\triangle DEF$ 的周长之差为 $15\\text{ cm}$",
            "$\\therefore 3k-2k=15$",
            "$k=15$（合并同类项）",
            "$\\therefore\\triangle DEF$ 的周长为 $2k=2\\times15=30$（$\\text{cm}$）"
          ],
          "why": "用同一个字母 $k$ 表示两个周长，把“周长之差为 $15$”变成一元一次方程，一步算出 $k$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\triangle DEF$ 的周长为 $2k=2\\times15=30$"
      ],
      "check": "$\\triangle ABC$ 的周长是 $3\\times15=45\\text{ cm}$，$\\triangle DEF$ 的周长是 $30\\text{ cm}$，两个周长的比是 $45:30=3:2$，差是 $45-30=15\\text{ cm}$，两个条件都符合。",
      "pitfalls": [
        "把周长之比误当成相似比的平方 $9:4$，会错算出 $k=3$、周长为 $12$。相似比的平方是面积之比，不是周长之比。",
        "算出 $k=15$ 后错算了 $\\triangle ABC$ 的周长 $3k=45$，没有看清题目问的是 $\\triangle DEF$ 的周长。"
      ],
      "summary": "已知相似比和周长差求周长：周长之比等于相似比，按比设成 $3k$、$2k$，由差值求出 $k$，再看清题目问的是哪一个三角形。"
    },
    "14": {
      "answer": "$3+\\sqrt{5}$",
      "knowledge": [
        {
          "name": "线段垂直平分线的性质",
          "content": "线段垂直平分线上的点到这条线段两个端点的距离相等。尺规作图“分别以 $A$、$B$ 为圆心，大于 $\\dfrac{1}{2}AB$ 为半径作弧交于 $M$、$N$”画出的直线 $MN$ 就是 $AB$ 的垂直平分线。"
        },
        {
          "name": "等腰三角形的性质与判定",
          "content": "等边对等角，等角对等边；等腰三角形底边上的高也是底边上的中线（三线合一）。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "当一个三角形的两个角分别等于另一个三角形的两个角时，两个三角形相似，对应边成比例。含有 $36^\\circ$ 和 $72^\\circ$ 的等腰三角形中常藏着共角相似。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB=90^\\circ$，$\\angle B=36^\\circ$",
          "m": "能推出 $\\angle BAC=54^\\circ$，且 $AC\\perp DE$，是后面推所有 $36^\\circ$、$72^\\circ$ 角和平分底边 $DE$ 的起点。",
          "at": [
            [
              1,
              "$\\because\\angle ACB=90^\\circ$，$\\angle B=36^\\circ$"
            ],
            [
              2,
              "$\\because AC\\perp DE$"
            ]
          ]
        },
        {
          "q": "分别以点 $A$ 和 $B$ 为圆心，以大于 $\\frac{1}{2}AB$ 的长为半径作弧，两弧相交于点 $M$ 和 $N$，作直线 $MN$ 交 $BC$ 于点 $D$",
          "m": "直线 $MN$ 是线段 $AB$ 的垂直平分线，所以 $BD=AD$，$\\angle DAB=\\angle B=36^\\circ$。",
          "at": [
            [
              1,
              "由尺规作图可知，直线 $MN$（图中绿色虚线）是线段 $AB$ 的垂直平分线"
            ]
          ]
        },
        {
          "q": "以点 $A$ 为圆心，以 $AD$ 的长为半径作弧交射线 $BC$ 于点 $E$",
          "m": "同圆的半径相等，所以 $AE=AD=4$，$\\triangle ADE$ 是等腰三角形。",
          "at": [
            [
              2,
              "由作弧可知 $AE=AD=4$"
            ]
          ]
        },
        {
          "q": "$AD=4$",
          "m": "由此知道 $AE=AD=BD=4$，要求 $BC=BD+CD$，只差求出 $CD$。",
          "at": [
            [
              1,
              "$\\therefore BD=AD=4$"
            ],
            [
              3,
              "$\\dfrac{x}{4}=\\dfrac{4}{4+x}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BC$ 的长",
          "m": "$BC=BD+CD$，先由相似求出 $DE$，再取一半得 $CD$，最后加上 $BD=4$。"
        }
      ],
      "idea": "先由垂直平分线得出 $BD=AD=4$ 和 $\\angle DAB=36^\\circ$，再由 $AE=AD=4$ 与 $AC\\perp DE$ 推出 $EC=CD$ 以及 $\\angle E=\\angle ADE=72^\\circ$、$\\angle DAE=36^\\circ$；接着证明 $\\triangle DAE\\sim\\triangle ABE$，列方程求出 $DE$，取 $DE$ 的一半得 $CD$，加上 $BD$ 即得 $BC$。",
      "steps": [
        {
          "title": "用垂直平分线求 $BD$ 和各角的度数",
          "work": [
            "$\\because\\angle ACB=90^\\circ$，$\\angle B=36^\\circ$",
            "$\\therefore\\angle BAC=90^\\circ-36^\\circ=54^\\circ$（直角三角形的两个锐角互余）",
            "由尺规作图可知，直线 $MN$（图中绿色虚线）是线段 $AB$ 的垂直平分线",
            "$\\therefore BD=AD=4$（线段垂直平分线上的点到线段两个端点的距离相等）",
            "$\\therefore\\angle DAB=\\angle B=36^\\circ$（等边对等角）",
            "$\\therefore\\angle CAD=\\angle BAC-\\angle DAB=54^\\circ-36^\\circ=18^\\circ$",
            "$\\angle ADC=\\angle B+\\angle DAB=36^\\circ+36^\\circ=72^\\circ$（三角形的外角等于与它不相邻的两个内角的和）"
          ],
          "why": "看见“分别以 $A$、$B$ 为圆心作弧”立刻识别出垂直平分线，把 $AD=4$ 传到 $BD$ 上，并算出 $\\angle ADC=72^\\circ$。"
        },
        {
          "title": "在等腰 $\\triangle ADE$ 中求角并证 $\\triangle DAE\\sim\\triangle ABE$",
          "work": [
            "由作弧可知 $AE=AD=4$（图中红色短刻度表示 $AE=AD=BD=4$）",
            "$\\therefore\\angle E=\\angle ADE=72^\\circ$（点 $E$、$C$、$D$ 共线故 $\\angle ADE=\\angle ADC=72^\\circ$，等边对等角，图中蓝色双弧角）",
            "$\\therefore\\angle DAE=180^\\circ-72^\\circ-72^\\circ=36^\\circ$（三角形内角和是 $180^\\circ$，图中绿色单弧角）",
            "$\\because AC\\perp DE$（$\\angle ACB=90^\\circ$，点 $E$、$C$、$D$、$B$ 在同一直线上）且 $AE=AD$",
            "$\\therefore EC=CD=\\dfrac{1}{2}DE$（等腰三角形三线合一）",
            "在 $\\triangle DAE$（图中红色阴影）和 $\\triangle ABE$（图中蓝色阴影）中：$\\angle DAE=\\angle ABE=36^\\circ$（图中绿色单弧角），$\\angle AED=\\angle BEA=72^\\circ$（公共角）",
            "$\\therefore\\triangle DAE\\sim\\triangle ABE$（两角分别相等的两个三角形相似）"
          ],
          "why": "把所有角都算出来后，发现 $\\triangle DAE$ 和 $\\triangle ABE$ 都有 $36^\\circ$ 和公共角 $72^\\circ$，自然找到相似三角形。"
        },
        {
          "title": "列一元二次方程求 $DE$，再求 $BC$",
          "work": [
            "设 $DE=x$（$x>0$），则 $BE=BD+DE=4+x$",
            "$\\because\\triangle DAE\\sim\\triangle ABE$",
            "$\\therefore\\dfrac{DE}{AE}=\\dfrac{AE}{BE}$（相似三角形的对应边成比例）",
            "$\\dfrac{x}{4}=\\dfrac{4}{4+x}$（代入 $DE=x$，$AE=4$，$BE=4+x$）",
            "$x(4+x)=16$（交叉相乘）",
            "$x^2+4x-16=0$（去括号、移项）",
            "用求根公式解得 $x=\\dfrac{-4\\pm\\sqrt{4^2-4\\times1\\times(-16)}}{2}=\\dfrac{-4\\pm\\sqrt{80}}{2}=\\dfrac{-4\\pm4\\sqrt{5}}{2}=-2\\pm2\\sqrt{5}$",
            "$\\because x>0$，$\\therefore x=2\\sqrt{5}-2$（舍去负数根 $-2-2\\sqrt{5}$）",
            "$\\therefore CD=\\dfrac{1}{2}DE=\\dfrac{2\\sqrt{5}-2}{2}=\\sqrt{5}-1$",
            "$\\therefore BC=BD+CD=4+(\\sqrt{5}-1)=3+\\sqrt{5}$"
          ],
          "why": "比例式里同时出现 $DE$ 和 $BE=4+DE$，设 $DE=x$ 就能化成只含 $x$ 的一元二次方程。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore BC=BD+CD=4+(\\sqrt{5}-1)=3+\\sqrt{5}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 311.04\"><polygon points=\"179.12,242.92 119.11,58.21 59.09,242.92\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"119.11,58.21 373.34,242.92 59.09,242.92\" fill=\"#2563eb\" fill-opacity=\"0.08\" stroke=\"none\"/><line x1=\"59.09\" y1=\"242.92\" x2=\"373.34\" y2=\"242.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.11\" y1=\"58.21\" x2=\"119.11\" y2=\"242.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.11\" y1=\"58.21\" x2=\"373.34\" y2=\"242.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.11\" y1=\"58.21\" x2=\"179.12\" y2=\"242.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.11\" y1=\"58.21\" x2=\"59.09\" y2=\"242.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"163.43\" y1=\"264.52\" x2=\"284.75\" y2=\"97.54\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"119.11,233.92 128.11,233.92 128.11,242.92\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"239.75,145.86 235.05,152.33 241.52,157.04\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M351.34,242.92 A22,22 0 0,1 355.54,229.99\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M127.76,84.84 A28,28 0 0,1 110.45,84.84\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M64.04,227.7 A16,16 0 0,1 75.09,242.92\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M65.27,223.9 A20,20 0 0,1 79.09,242.92\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M163.12,242.92 A16,16 0 0,1 174.18,227.7\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M159.12,242.92 A20,20 0 0,1 172.94,223.9\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"93.85\" y1=\"152.11\" x2=\"84.34\" y2=\"149.02\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"153.87\" y1=\"149.02\" x2=\"144.36\" y2=\"152.11\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"276.23\" y1=\"237.92\" x2=\"276.23\" y2=\"247.92\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"119.11\" cy=\"58.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"113.11\" y=\"48.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"373.34\" cy=\"242.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"380.34\" y=\"247.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"119.11\" cy=\"242.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"113.11\" y=\"261.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"179.12\" cy=\"242.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"183.12\" y=\"261.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"59.09\" cy=\"242.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.09\" y=\"258.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"145.43\" y=\"274.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><text x=\"290.75\" y=\"93.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N</text></svg>",
          "caption": "标出等长线段与 $36^\\circ$、$72^\\circ$ 角，找出 $\\triangle DAE\\sim\\triangle ABE$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "线段 $AB$ 的垂直平分线 $MN$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "等长刻度：$AE=AD=BD=4$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "单弧角：$\\angle B=\\angle DAE=36^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "双弧角：$\\angle E=\\angle ADE=72^\\circ$"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle DAE$（与蓝色阴影 $\\triangle ABE$ 相似）"
            }
          ]
        }
      ],
      "check": "把 $DE=2\\sqrt{5}-2$ 代回比例式检验：$BE=4+(2\\sqrt{5}-2)=2\\sqrt{5}+2$，$DE\\cdot BE=(2\\sqrt{5}-2)(2\\sqrt{5}+2)=20-4=16=4^2=AE^2$，完全成立。",
      "pitfalls": [
        "把 $DE=2\\sqrt{5}-2$ 直接当成 $CD$ 去加 $BD=4$，忘记 $C$ 是 $DE$ 的中点、$CD=\\dfrac{1}{2}DE$，会错填 $2+2\\sqrt{5}$。",
        "写 $\\triangle DAE\\sim\\triangle ABE$ 的对应边比例时把字母对应弄乱，误把 $AD$ 和 $AB$ 之外的边错配。"
      ],
      "summary": "直角三角形中出现 $36^\\circ$ 和垂直平分线时，先算出 $36^\\circ$、$72^\\circ$ 角找等腰三角形，再利用共角相似列一元二次方程求边长。"
    },
    "15": {
      "answer": "$3$",
      "knowledge": [
        {
          "name": "反比例函数图象上点的坐标特征",
          "content": "双曲线 $y=\\dfrac{k}{x}$ 上任意一点的横坐标与纵坐标的乘积都等于 $k$。几何图形的顶点在双曲线上时，设一个字母表示横坐标，其余点的坐标都可以用这个字母和 $k$ 表示出来。"
        },
        {
          "name": "三角形面积公式",
          "content": "三角形的面积等于底乘这条底边上的高再除以 $2$。当一边与坐标轴平行时，优先选这条边作底，这条底边对应的高就是垂直于这条边的水平或竖直线段。"
        }
      ],
      "keys": [
        {
          "q": "点 $A$ 在 $x$ 轴正半轴上，图象在第一象限",
          "src": "题图",
          "m": "设 $A(a,0)$（$a>0$），且点 $E$、$C$ 的横纵坐标都是正数，$k>0$。",
          "at": [
            [
              1,
              "设点 $A$ 的坐标为 $(a,0)$（$a>0$）"
            ]
          ]
        },
        {
          "q": "边 $BC\\perp y$ 轴，边 $AB\\perp x$ 轴且与函数图象交于 $E$ 点",
          "m": "$A$、$E$、$B$ 三点横坐标相同，都是 $a$；$B$、$C$ 两点纵坐标相同。",
          "at": [
            [
              1,
              "$\\because AB\\perp x$ 轴，点 $E$ 在线段 $AB$ 上且在双曲线 $y=\\dfrac{k}{x}$ 上"
            ],
            [
              1,
              "$\\because BC\\perp y$ 轴，点 $C$ 在双曲线 $y=\\dfrac{k}{x}$ 上"
            ]
          ]
        },
        {
          "q": "$AE:BE=1:2$",
          "m": "$BE=2AE$，所以 $AB=AE+BE=3AE$，由此能求出点 $B$ 和点 $C$ 的纵坐标是点 $E$ 纵坐标的 $3$ 倍。",
          "at": [
            [
              1,
              "$\\because AE:BE=1:2$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle ACE}=1$",
          "m": "用含 $a$ 和 $k$ 的式子表示出 $\\triangle ACE$ 的面积，字母 $a$ 会自动约掉，直接算出 $k$。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle ACE}=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "解出 $k$。"
        }
      ],
      "idea": "设点 $A(a,0)$，顺着竖直线段 $AB$ 和水平线段 $BC$ 依次用 $a$ 和 $k$ 表示出点 $E$、$B$、$C$ 的坐标，求出底 $AE$ 和高 $BC$，代入 $\\triangle ACE$ 的面积公式消去 $a$ 求 $k$。",
      "steps": [
        {
          "title": "用 $a$ 和 $k$ 依次表示点 $E$、$B$、$C$ 的坐标",
          "work": [
            "设点 $A$ 的坐标为 $(a,0)$（$a>0$）",
            "$\\because AB\\perp x$ 轴，点 $E$ 在线段 $AB$ 上且在双曲线 $y=\\dfrac{k}{x}$ 上",
            "$\\therefore$ 点 $E$ 的横坐标为 $a$，纵坐标为 $\\dfrac{k}{a}$，即 $E\\left(a,\\dfrac{k}{a}\\right)$",
            "$\\therefore AE=\\dfrac{k}{a}$（点 $E$ 的纵坐标减去点 $A$ 的纵坐标 $0$）",
            "$\\because AE:BE=1:2$，$\\therefore BE=2AE=\\dfrac{2k}{a}$",
            "$\\therefore AB=AE+BE=\\dfrac{k}{a}+\\dfrac{2k}{a}=\\dfrac{3k}{a}$，即点 $B$ 的坐标为 $\\left(a,\\dfrac{3k}{a}\\right)$",
            "$\\because BC\\perp y$ 轴，点 $C$ 在双曲线 $y=\\dfrac{k}{x}$ 上",
            "$\\therefore$ 点 $C$ 的纵坐标与点 $B$ 相同，都是 $\\dfrac{3k}{a}$",
            "把 $y=\\dfrac{3k}{a}$ 代入 $y=\\dfrac{k}{x}$，得 $x=\\dfrac{k}{\\dfrac{3k}{a}}=\\dfrac{a}{3}$，即 $C\\left(\\dfrac{a}{3},\\dfrac{3k}{a}\\right)$"
          ],
          "why": "竖直线段上横坐标不变，水平线段上纵坐标不变，抓住这两条规律就能把所有顶点坐标串起来。"
        },
        {
          "title": "用底 $AE$ 和高 $BC$ 表示 $S_{\\triangle ACE}$ 求 $k$",
          "work": [
            "连接 $CE$（图中红色虚线）",
            "线段 $BC$ 平行于 $x$ 轴，所以 $BC=a-\\dfrac{a}{3}=\\dfrac{2a}{3}$（点 $B$ 的横坐标减去点 $C$ 的横坐标，图中蓝色粗线）",
            "$\\because\\angle B=90^\\circ$，即 $BC\\perp AB$，且点 $A$、$E$ 在直线 $AB$ 上",
            "$\\therefore BC$ 就是 $\\triangle ACE$ 中底边 $AE$（图中红色粗线）上的高",
            "$\\therefore S_{\\triangle ACE}=\\dfrac{1}{2}\\times AE\\times BC=\\dfrac{1}{2}\\times\\dfrac{k}{a}\\times\\dfrac{2a}{3}=\\dfrac{k}{3}$（图中橙色阴影三角形，分子分母中的 $a$ 和 $2$ 恰好约去）",
            "$\\because S_{\\triangle ACE}=1$",
            "$\\therefore\\dfrac{k}{3}=1$",
            "$\\therefore k=3$（两边都乘 $3$）"
          ],
          "why": "$\\triangle ACE$ 是钝角三角形，高 $BC$ 落在底边 $AE$ 的延长线上，正好是直角三角形 $ABC$ 的直角边 $BC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore k=3$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 385.76\"><polygon points=\"278.32,317.48 135.92,103.88 278.32,246.28\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"22\" y1=\"317.48\" x2=\"378\" y2=\"317.48\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"64.72\" y1=\"363.76\" x2=\"64.72\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M378,317.48 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M64.72,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"115.98,20.81 117.53,29.51 119.08,37.72 120.63,45.46 122.18,52.8 123.73,59.74 125.28,66.33 126.82,72.6 128.37,78.55 129.92,84.23 131.47,89.64 133.02,94.81 134.57,99.74 136.12,104.47 137.66,108.99 139.21,113.32 140.76,117.48 142.31,121.47 143.86,125.31 145.41,129 146.96,132.54 148.5,135.96 150.05,139.26 151.6,142.43 153.15,145.5 154.7,148.46 156.25,151.32 157.8,154.08 159.34,156.76 160.89,159.35 162.44,161.85 163.99,164.28 165.54,166.63 167.09,168.91 168.64,171.13 170.19,173.28 171.73,175.36 173.28,177.39 174.83,179.36 176.38,181.28 177.93,183.14 179.48,184.95 181.03,186.72 182.57,188.44 184.12,190.11 185.67,191.74 187.22,193.33 188.77,194.88 190.32,196.39 191.87,197.87 193.41,199.31 194.96,200.71 196.51,202.08 198.06,203.42 199.61,204.73 201.16,206.01 202.71,207.26 204.25,208.49 205.8,209.68 207.35,210.85 208.9,212 210.45,213.12 212,214.22 213.55,215.29 215.09,216.34 216.64,217.37 218.19,218.38 219.74,219.37 221.29,220.34 222.84,221.3 224.39,222.23 225.93,223.14 227.48,224.04 229.03,224.92 230.58,225.79 232.13,226.63 233.68,227.47 235.23,228.28 236.77,229.09 238.32,229.88 239.87,230.65 241.42,231.41 242.97,232.16 244.52,232.89 246.07,233.62 247.62,234.33 249.16,235.02 250.71,235.71 252.26,236.39 253.81,237.05 255.36,237.7 256.91,238.35 258.46,238.98 260,239.6 261.55,240.21 263.1,240.82 264.65,241.41 266.2,242 267.75,242.57 269.3,243.14 270.84,243.7 272.39,244.25 273.94,244.79 275.49,245.32 277.04,245.85 278.59,246.37 280.14,246.88 281.68,247.38 283.23,247.88 284.78,248.37 286.33,248.85 287.88,249.33 289.43,249.8 290.98,250.26 292.52,250.72 294.07,251.17 295.62,251.62 297.17,252.05 298.72,252.49 300.27,252.91 301.82,253.34 303.36,253.75 304.91,254.16 306.46,254.57 308.01,254.97 309.56,255.36 311.11,255.75 312.66,256.14 314.2,256.52 315.75,256.9 317.3,257.27 318.85,257.64 320.4,258 321.95,258.36 323.5,258.71 325.04,259.06 326.59,259.4 328.14,259.75 329.69,260.08 331.24,260.42 332.79,260.75 334.34,261.07 335.89,261.39 337.43,261.71 338.98,262.03 340.53,262.34 342.08,262.65 343.63,262.95 345.18,263.25 346.73,263.55 348.27,263.85 349.82,264.14 351.37,264.42 352.92,264.71 354.47,264.99 356.02,265.27 357.57,265.55 359.11,265.82 360.66,266.09 362.21,266.36 363.76,266.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.32\" y1=\"317.48\" x2=\"278.32\" y2=\"103.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.32\" y1=\"103.88\" x2=\"135.92\" y2=\"103.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.32\" y1=\"317.48\" x2=\"135.92\" y2=\"103.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.32\" y1=\"317.48\" x2=\"278.32\" y2=\"246.28\" stroke=\"#e11d48\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.32\" y1=\"103.88\" x2=\"135.92\" y2=\"103.88\" stroke=\"#2563eb\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.92\" y1=\"103.88\" x2=\"278.32\" y2=\"246.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"374\" y=\"335.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"72.72\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"50.72\" y=\"333.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"278.32,112.88 269.32,112.88 269.32,103.88\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"278.32,308.48 269.32,308.48 269.32,317.48\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"278.32\" cy=\"317.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"273.32\" y=\"336.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"278.32\" cy=\"103.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"285.32\" y=\"97.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"135.92\" cy=\"103.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"115.92\" y=\"107.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"207.12\" cy=\"210.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"189.12\" y=\"224.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"278.32\" cy=\"246.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"288.32\" y=\"240.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"153.72\" y=\"61.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">y = k/x</text></svg>",
          "caption": "连接 $CE$，以 $AE$ 为底、$BC$ 为高表示 $\\triangle ACE$ 的面积",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "底边 $AE$（长 $\\dfrac{k}{a}$）与红虚线 $CE$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "$AE$ 边上的高 $BC$（长 $\\dfrac{2a}{3}$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "面积为 $1$ 的 $\\triangle ACE$"
            }
          ]
        }
      ],
      "check": "取 $a=3$、$k=3$ 代入验证：$A(3,0)$、$E(3,1)$、$B(3,3)$、$C(1,3)$，此时 $AE=1$、$BE=2$ 满足 $AE:BE=1:2$，$BC=3-1=2$，$S_{\\triangle ACE}=\\dfrac{1}{2}\\times1\\times2=1$，所有条件均满足。",
      "pitfalls": [
        "把点 $C$ 的横坐标直接当成 $BC$ 的长（写成 $\\dfrac{a}{3}$ 而不是 $a-\\dfrac{a}{3}=\\dfrac{2a}{3}$），会错算出 $\\dfrac{k}{6}=1$、$k=6$。",
        "把 $AE:BE=1:2$ 误当成 $AE:AB=1:2$，会算出 $B\\left(a,\\dfrac{2k}{a}\\right)$、$C\\left(\\dfrac{a}{2},\\dfrac{2k}{a}\\right)$，错得 $k=4$。"
      ],
      "summary": "反比例函数与图形面积结合：设一个辅助字母表示横坐标，利用垂直坐标轴的特点依次写出各点坐标，代入面积公式后辅助字母会自动约掉。"
    },
    "16": {
      "answer": "（1）$x_1=\\dfrac{1}{2}$，$x_2=2$；（2）$x_1=3$，$x_2=-3$",
      "knowledge": [
        {
          "name": "因式分解法解一元二次方程",
          "content": "先把方程右边化为 $0$，再把左边分解成两个一次因式的乘积，利用“若 $A\\cdot B=0$，则 $A=0$ 或 $B=0$”分别解出两个根。方程能直接十字相乘或含有公因式时优先使用。"
        }
      ],
      "keys": [
        {
          "q": "$2x^2-5x+2=0$",
          "m": "右边已经是 $0$，二次项系数 $2=2\\times1$，常数项 $2=(-1)\\times(-2)$，交叉相乘的和正好是 $-5$，适合因式分解。",
          "at": [
            [
              1,
              "$(2x-1)(x-2)=0$"
            ]
          ]
        },
        {
          "q": "$2x(x-3)=(x-3)^2$",
          "m": "方程两边都有公因式 $(x-3)$，必须先移项再提取公因式，千万不能直接两边除以 $(x-3)$。",
          "at": [
            [
              2,
              "$2x(x-3)-(x-3)^2=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解下列方程",
          "m": "分别求出两个方程的全部实数根。"
        }
      ],
      "idea": "第（1）题用因式分解把左边写成 $(2x-1)(x-2)=0$ 求解；第（2）题先把右边整体移到左边，提取公因式 $(x-3)$ 后求解。",
      "steps": [
        {
          "title": "（1）因式分解解方程 $2x^2-5x+2=0$",
          "work": [
            "$2x^2-5x+2=0$",
            "$(2x-1)(x-2)=0$（因式分解：$2\\times(-2)+1\\times(-1)=-5$）",
            "$2x-1=0$ 或 $x-2=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$2x=1$ 或 $x=2$（移项）",
            "$x_1=\\dfrac{1}{2}$，$x_2=2$"
          ],
          "why": "系数较小且能拆成整数乘积，因式分解比公式法更不容易算错。"
        },
        {
          "title": "（2）移项并提取公因式解方程 $2x(x-3)=(x-3)^2$",
          "work": [
            "$2x(x-3)=(x-3)^2$",
            "$2x(x-3)-(x-3)^2=0$（把 $(x-3)^2$ 移到等号左边）",
            "$(x-3)[2x-(x-3)]=0$（提取公因式 $(x-3)$）",
            "$(x-3)(2x-x+3)=0$（去小括号，括号前面是减号，里面各项变号）",
            "$(x-3)(x+3)=0$（合并同类项）",
            "$x-3=0$ 或 $x+3=0$",
            "$x_1=3$，$x_2=-3$"
          ],
          "why": "方程两边都有 $(x-3)$，移项提取公因式既省去了展开再分解的麻烦，又能保住 $x=3$ 这个根。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$x_1=3$，$x_2=-3$"
      ],
      "check": "（1）把 $x=\\dfrac{1}{2}$ 代入：$2\\times\\dfrac{1}{4}-\\dfrac{5}{2}+2=0$；把 $x=2$ 代入：$8-10+2=0$。（2）把 $x=3$ 代入：两边都为 $0$；把 $x=-3$ 代入：左边 $2\\times(-3)\\times(-6)=36$，右边 $(-6)^2=36$，全部成立。",
      "pitfalls": [
        "第（2）题直接在原方程两边除以 $(x-3)$，得到 $2x=x-3$ 即 $x=-3$，会漏掉 $x=3$ 这个根。因为 $(x-3)$ 可能等于 $0$，不能做除数。",
        "第（2）题去括号时忘记变号，把 $2x-(x-3)$ 错写成 $2x-x-3=x-3$，会错算出两个根都是 $3$。"
      ],
      "summary": "解一元二次方程两边有相同因式时，一定先移到同一边再提取公因式，绝不能直接约去含未知数的因式。"
    },
    "17": {
      "answer": "（1）$m>-4$；（2）$m=4$",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne0$），判别式 $\\Delta=b^2-4ac$。方程有两个不相等的实数根时，$\\Delta>0$；有两个相等的实数根时，$\\Delta=0$；没有实数根时，$\\Delta<0$。"
        },
        {
          "name": "一元二次方程根与系数的关系",
          "content": "若一元二次方程 $ax^2+bx+c=0$（$a\\ne0$）有两个实数根 $x_1$、$x_2$，则 $x_1+x_2=-\\dfrac{b}{a}$，$x_1\\cdot x_2=\\dfrac{c}{a}$。解出参数后，必须检验参数是否满足 $\\Delta>0$（或 $\\Delta\\ge0$）的前提。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+4x-m=0$",
          "m": "这里 $a=1$，$b=4$，常数项 $c=-m$（注意 $-m$ 前面的负号）。",
          "at": [
            [
              1,
              "在方程 $x^2+4x-m=0$ 中，$a=1$，$b=4$，$c=-m$"
            ],
            [
              2,
              "$x_1+x_2=-\\dfrac{4}{1}=-4$，$x_1\\cdot x_2=\\dfrac{-m}{1}=-m$"
            ]
          ]
        },
        {
          "q": "有两个不相等的实数根",
          "m": "说明判别式 $\\Delta$ 严格大于 $0$，不能取等号；第（2）问求出的 $m$ 也必须满足这个范围。",
          "at": [
            [
              1,
              "$\\because$ 方程有两个不相等的实数根，$\\therefore\\Delta>0$"
            ],
            [
              2,
              "经检验，$m=4$ 满足第（1）问中 $m>-4$ 的条件"
            ]
          ]
        },
        {
          "q": "$x_1+x_2=x_1\\cdot x_2$",
          "m": "把两根之和与两根之积分别用数字和含 $m$ 的式子代进去，就得到关于 $m$ 的方程。",
          "at": [
            [
              2,
              "$\\because x_1+x_2=x_1\\cdot x_2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求实数 $m$ 的取值范围",
          "m": "解不等式 $\\Delta>0$。"
        },
        {
          "goal": true,
          "q": "求 $m$ 的值",
          "m": "解出 $m$ 后检验是否满足 $m>-4$。"
        }
      ],
      "idea": "第（1）问代入 $a=1$、$b=4$、$c=-m$ 列不等式 $\\Delta>0$ 求解；第（2）问写出 $x_1+x_2$ 和 $x_1\\cdot x_2$ 代入等式求出 $m$，再核对是否满足 $m>-4$。",
      "steps": [
        {
          "title": "（1）由判别式 $\\Delta>0$ 求 $m$ 的取值范围",
          "work": [
            "在方程 $x^2+4x-m=0$ 中，$a=1$，$b=4$，$c=-m$",
            "$\\because$ 方程有两个不相等的实数根，$\\therefore\\Delta>0$（一元二次方程根的判别式）",
            "$\\Delta=b^2-4ac=4^2-4\\times1\\times(-m)=16+4m$",
            "$16+4m>0$",
            "$4m>-16$（移项）",
            "$m>-4$（两边都除以 $4$，不等号方向不变）"
          ],
          "why": "判别式决定了实数根的个数，“两个不相等的实数根”对应 $\\Delta>0$。"
        },
        {
          "title": "（2）用根与系数的关系求 $m$ 并检验",
          "work": [
            "由一元二次方程根与系数的关系得：$x_1+x_2=-\\dfrac{4}{1}=-4$，$x_1\\cdot x_2=\\dfrac{-m}{1}=-m$",
            "$\\because x_1+x_2=x_1\\cdot x_2$",
            "$\\therefore -4=-m$",
            "$m=4$（两边都乘 $-1$）",
            "经检验，$m=4$ 满足第（1）问中 $m>-4$ 的条件",
            "$\\therefore m=4$"
          ],
          "why": "直接用两根之和与两根之积替换等式两边，不用解出 $x_1$ 和 $x_2$ 就能求 $m$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore m=4$"
      ],
      "check": "当 $m=4$ 时，原方程是 $x^2+4x-4=0$，$\\Delta=16+16=32>0$，确有两个不相等的实数根 $x_1=-2+2\\sqrt{2}$、$x_2=-2-2\\sqrt{2}$，且 $x_1+x_2=-4$，$x_1x_2=(-2)^2-(2\\sqrt{2})^2=4-8=-4$，满足 $x_1+x_2=x_1x_2$。",
      "pitfalls": [
        "把常数项 $c$ 错看成 $m$（漏掉负号），会把 $\\Delta$ 算成 $16-4m>0$，错得 $m<4$，也会把 $x_1x_2$ 错写成 $m$，错得 $m=-4$。",
        "第（2）问求出 $m$ 后忘记与第（1）问的 $m>-4$ 对照检验，在解答题中容易丢分。"
      ],
      "summary": "含参一元二次方程问题：先把 $a$、$b$、$c$ 连同符号写清楚，第（1）问列 $\\Delta$ 不等式，第（2）问用根与系数的关系求解并检验参数是否在范围内。"
    },
    "18": {
      "answer": "$4$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。当题图里一大一小两个三角形共用一个角，题目又给了一对相等的角时，直接证相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。写比例式时，严格按相似记号中对应顶点的顺序配对。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle CAD=\\angle B$",
          "m": "已经给出一对相等的角，再找一对公共角就能证明两个三角形相似。",
          "at": [
            [
              1,
              "$\\because\\angle CAD=\\angle B$（已知）"
            ]
          ]
        },
        {
          "q": "$\\angle C$ 是 $\\triangle CAD$ 和 $\\triangle CBA$ 的公共角",
          "src": "题图",
          "m": "$\\angle C=\\angle C$ 就是第二对相等的角。",
          "at": [
            [
              1,
              "$\\angle C=\\angle C$（公共角）"
            ]
          ]
        },
        {
          "q": "$BC=8$",
          "m": "$BC$ 是大三角形 $\\triangle CBA$ 中与 $AC$ 对应的边。",
          "at": [
            [
              2,
              "$\\dfrac{AC}{8}=\\dfrac{2}{AC}$"
            ]
          ]
        },
        {
          "q": "$CD=2$",
          "m": "$CD$ 是小三角形 $\\triangle CAD$ 中与 $AC$ 对应的边。",
          "at": [
            [
              2,
              "$\\dfrac{AC}{8}=\\dfrac{2}{AC}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $AC$ 的长",
          "m": "由相似得出 $AC^2=BC\\cdot CD$，开平方取正数。"
        }
      ],
      "idea": "用已知的一对等角和公共角 $\\angle C$ 证明 $\\triangle CAD\\sim\\triangle CBA$，再按对应顶点顺序写出含 $AC$、$BC$、$CD$ 的比例式，求出 $AC$。",
      "steps": [
        {
          "title": "证明 $\\triangle CAD\\sim\\triangle CBA$",
          "work": [
            "在 $\\triangle CAD$ 和 $\\triangle CBA$ 中：",
            "$\\because\\angle CAD=\\angle B$（已知）",
            "$\\angle C=\\angle C$（公共角）",
            "$\\therefore\\triangle CAD\\sim\\triangle CBA$（两角分别相等的两个三角形相似）"
          ],
          "why": "要求的 $AC$ 同时是 $\\triangle CAD$ 和 $\\triangle CBA$ 的公共边，证明这两个三角形相似就能把 $AC$、$BC$、$CD$ 放进同一个比例式里。"
        },
        {
          "title": "列比例式求 $AC$",
          "work": [
            "$\\because\\triangle CAD\\sim\\triangle CBA$",
            "$\\therefore\\dfrac{AC}{BC}=\\dfrac{CD}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{AC}{8}=\\dfrac{2}{AC}$（代入 $BC=8$，$CD=2$）",
            "$AC^2=8\\times2=16$（交叉相乘）",
            "$\\because AC>0$（线段长度是正数）",
            "$\\therefore AC=4$"
          ],
          "why": "在 $\\triangle CAD\\sim\\triangle CBA$ 中，点 $C$ 对 $C$、点 $A$ 对 $B$、点 $D$ 对 $A$，所以 $CA$ 对应 $CB$，$CD$ 对应 $CA$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AC=4$"
      ],
      "pitfalls": [
        "没有按对应顶点写相似，把 $\\triangle CAD$ 错写成 $\\triangle CAD\\sim\\triangle CAB$，进而列出错误比例式 $\\dfrac{AC}{AC}=\\dfrac{CD}{CB}$。",
        "把 $AC^2=16$ 忘开平方直接写成 $AC=16$，或者没写 $AC>0$ 就直接舍去 $-4$。"
      ],
      "summary": "共角型相似求公共边：找公共角配已知等角证相似，严按对应顶点顺序写出“公共边的平方等于两段边之积”，再开方取正值。"
    },
    "19": {
      "answer": "（1）$1152$ 元；（2）$55$ 元",
      "knowledge": [
        {
          "name": "销售利润问题的数量关系",
          "content": "每件利润 $=$ 销售单价 $-$ 每件成本；每天总利润 $=$ 每件利润 $\\times$ 每天销售量。涨价后销量减少时，新销量 $=$ 原销量 $-$ 每涨 $1$ 元减少的件数 $\\times$ 涨价元数。"
        },
        {
          "name": "用一元二次方程解决实际问题",
          "content": "设未知数并写明单位，根据等量关系列出方程，解出两个根后必须结合题目中的限制条件检验取舍，最后写出完整答句。"
        }
      ],
      "keys": [
        {
          "q": "每件的成本是 $40$ 元",
          "m": "每件利润等于销售单价减 $40$。",
          "at": [
            [
              1,
              "每件利润为 $52-40=12$（元）"
            ],
            [
              2,
              "每件利润为 $(x-40)$ 元"
            ]
          ]
        },
        {
          "q": "销售单价是 $50$ 元时，每天的销售量是 $100$ 件，而销售单价每提高 $1$ 元，每天就减少售出 $2$ 件",
          "m": "单价定为 $x$ 元时，比 $50$ 元提高了 $(x-50)$ 元，每天销量减少 $2(x-50)$ 件，即销量为 $100-2(x-50)$ 件。",
          "at": [
            [
              1,
              "每天销售量为 $100-2\\times(52-50)=96$（件）"
            ],
            [
              2,
              "每天销售量为 $100-2(x-50)=100-2x+100=200-2x$（件）"
            ]
          ]
        },
        {
          "q": "要求销售单价不得超过 $65$ 元",
          "m": "这是关键限制条件：$x\\le65$，解出两个根以后要用 $x\\le65$ 来舍去不合题意的根。",
          "at": [
            [
              2,
              "$\\because$ 题目要求销售单价不得超过 $65$ 元，即 $x\\le65$"
            ]
          ]
        },
        {
          "q": "盈利 $1350$ 元",
          "m": "每天总利润等于 $1350$，用来列一元二次方程。",
          "at": [
            [
              2,
              "$(x-40)(200-2x)=1350$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "每天的销售利润",
          "m": "先算单价 $52$ 元时的单件利润和日销量，再相乘。"
        },
        {
          "goal": true,
          "q": "每件工艺品售价应为多少元",
          "m": "列方程求解并检验是否超过 $65$ 元。"
        }
      ],
      "idea": "第（1）问直接算出单价 $52$ 元时的单件利润和销量再相乘；第（2）问设售价为 $x$ 元，用 $x$ 表示单件利润和每天销量，按“单件利润 $\\times$ 日销量 $=1350$”列一元二次方程求解，再按 $x\\le65$ 取舍。",
      "steps": [
        {
          "title": "（1）计算单价为 $52$ 元时的每天利润",
          "work": [
            "当销售单价为 $52$ 元时，每件利润为 $52-40=12$（元）",
            "单价比 $50$ 元提高了 $52-50=2$（元）",
            "每天销售量为 $100-2\\times(52-50)=96$（件）",
            "每天的销售利润为 $12\\times96=1152$（元）",
            "答：若销售单价为每件 $52$ 元，每天的销售利润为 $1152$ 元"
          ],
          "why": "先分别算出单件利润和减少后的日销量，再相乘，数字清楚不易出错。"
        },
        {
          "title": "（2）设未知数列方程并检验取舍",
          "work": [
            "设每件工艺品售价应为 $x$ 元",
            "则每件利润为 $(x-40)$ 元",
            "每天销售量为 $100-2(x-50)=100-2x+100=200-2x$（件）",
            "根据“每件利润 $\\times$ 每天销售量 $=$ 每天盈利 $1350$ 元”，列方程得：",
            "$(x-40)(200-2x)=1350$",
            "$200x-2x^2-8000+80x=1350$（展开左边）",
            "$-2x^2+280x-9350=0$（移项、合并同类项）",
            "$x^2-140x+4675=0$（两边都除以 $-2$）",
            "$(x-55)(x-85)=0$（因式分解：$55\\times85=4675$，$55+85=140$）",
            "$x_1=55$，$x_2=85$",
            "$\\because$ 题目要求销售单价不得超过 $65$ 元，即 $x\\le65$",
            "$\\therefore x_2=85$ 不符合题意，舍去，取 $x=55$",
            "答：每件工艺品售价应为 $55$ 元"
          ],
          "why": "把“涨价元数”写成 $(x-50)$ 再代入销量公式，就能直接求出最终售价 $x$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "答：每件工艺品售价应为 $55$ 元"
      ],
      "check": "售价 $55$ 元时，每件赚 $55-40=15$ 元，比 $50$ 元贵了 $5$ 元，每天少卖 $2\\times5=10$ 件，每天卖 $90$ 件，总利润 $15\\times90=1350$ 元，且 $55\\le65$，完全满足要求。",
      "pitfalls": [
        "忘记题目里“销售单价不得超过 $65$ 元”的限制，把 $55$ 元和 $85$ 元两个解都保留作答。",
        "把销量写成 $100-2x$（忘记减去原来的基准价 $50$ 元），会导致方程列错。"
      ],
      "summary": "涨降价利润应用题：写清“单件利润”和“变化后的销量”两个式子，相乘等于目标利润列方程，解完一定要对照限价条件检验取舍。"
    },
    "20": {
      "answer": "（1）$1$；（2）游戏不公平，规则对小颖更加有利（$P(\\text{小明获胜})=\\dfrac{1}{6}$，$P(\\text{小颖获胜})=\\dfrac{1}{3}$）",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "大量重复试验时，某个事件发生的频率会稳定在这个事件发生的概率附近。摸球试验中，摸到蓝球的概率等于“蓝球个数除以球的总个数”。已知频率和部分球数求未知球数时用。"
        },
        {
          "name": "用列表法判断游戏是否公平",
          "content": "列出所有等可能的结果，分别算出双方获胜的概率。如果双方获胜的概率相等，游戏公平；如果不等，游戏不公平，概率大的一方更有利。“同时各摸 $1$ 个球”相当于不放回地摸两个球，两个蓝球虽然颜色相同但彼此是不同的球，要标成蓝$_1$、蓝$_2$ 以保证每个结果等可能。"
        }
      ],
      "keys": [
        {
          "q": "红球有 $1$ 个，蓝球有 $2$ 个",
          "m": "设白球有 $n$ 个，则口袋里总球数为 $(1+2+n)$ 个。",
          "at": [
            [
              1,
              "设口袋中白球有 $n$ 个，则口袋中共有 $(1+2+n)$ 个小球"
            ]
          ]
        },
        {
          "q": "大量重复试验后，发现蓝球出现的频率稳定在 $0.5$ 附近",
          "m": "用频率估计概率，可知摸到蓝球的概率是 $0.5$，据此列方程求白球个数。",
          "at": [
            [
              1,
              "由大量重复试验中蓝球频率稳定在 $0.5$ 附近，可估计摸到蓝球的概率为 $0.5$"
            ]
          ]
        },
        {
          "q": "两人同时从口袋中各摸出 $1$ 个小球",
          "m": "“同时各摸 $1$ 个”意味着两个人不可能摸到同一个球，属于不放回抽取，共 $4\\times3=12$ 种等可能结果。",
          "at": [
            [
              2,
              "两人同时各摸 $1$ 个小球，不能摸到同一个球，列表见图解"
            ]
          ]
        },
        {
          "q": "颜色相同，则小明获胜；若两人摸出的小球颜色可配成紫色（红色和蓝色可配成紫色），则小颖获胜",
          "m": "在表格里分别数出“两球同色”的格子数和“一红一蓝”的格子数，再分别除以 $12$。",
          "at": [
            [
              2,
              "两人摸出小球颜色相同的结果有（蓝$_1$，蓝$_2$）、（蓝$_2$，蓝$_1$），共 $2$ 种"
            ],
            [
              2,
              "两人摸出小球颜色可配成紫色（一红一蓝）的结果有（红，蓝$_1$）、（红，蓝$_2$）、（蓝$_1$，红）、（蓝$_2$，红），共 $4$ 种"
            ]
          ]
        },
        {
          "goal": true,
          "q": "游戏是否公平，若不公平，规则对谁更加有利",
          "m": "比较小明和小颖获胜的概率大小，写出明确结论。"
        }
      ],
      "idea": "第（1）问把稳定频率 $0.5$ 当作摸到蓝球的概率，列方程求出白球有 $1$ 个；第（2）问把 $4$ 个球记为红、蓝$_1$、蓝$_2$、白，列出不放回抽取的 $12$ 种等可能结果，分别算出小明和小颖获胜的概率再比较。",
      "steps": [
        {
          "title": "（1）用频率估计概率求白球个数",
          "work": [
            "设口袋中白球有 $n$ 个，则口袋中共有 $(1+2+n)$ 个小球",
            "由大量重复试验中蓝球频率稳定在 $0.5$ 附近，可估计摸到蓝球的概率为 $0.5$",
            "$\\dfrac{2}{1+2+n}=0.5$（摸到蓝球的概率等于蓝球个数除以总球数）",
            "$2=0.5(3+n)$（两边都乘 $3+n$）",
            "$3+n=4$（两边都除以 $0.5$）",
            "$n=1$（移项）",
            "经检验，$n=1$ 是原分式方程的解且符合题意",
            "$\\therefore$ 口袋中白球的数量为 $1$ 个"
          ],
          "why": "试验次数很大且每次摸完放回，频率稳定值 $0.5$ 就是摸到蓝球的概率估计值。"
        },
        {
          "title": "（2）列表计算两人获胜的概率并判断公平性",
          "work": [
            "将袋中的 $4$ 个球分别记为红、蓝$_1$、蓝$_2$、白",
            "两人同时各摸 $1$ 个小球，不能摸到同一个球，列表见图解（灰色对角线排除）",
            "由表格可知，共有 $12$ 种等可能的结果",
            "两人摸出小球颜色相同的结果有（蓝$_1$，蓝$_2$）、（蓝$_2$，蓝$_1$），共 $2$ 种（图中蓝色填充的格子）",
            "$\\therefore P(\\text{小明获胜})=\\dfrac{2}{12}=\\dfrac{1}{6}$",
            "两人摸出小球颜色可配成紫色（一红一蓝）的结果有（红，蓝$_1$）、（红，蓝$_2$）、（蓝$_1$，红）、（蓝$_2$，红），共 $4$ 种（图中红色填充的格子）",
            "$\\therefore P(\\text{小颖获胜})=\\dfrac{4}{12}=\\dfrac{1}{3}$",
            "$\\because\\dfrac{1}{6}<\\dfrac{1}{3}$，即 $P(\\text{小明获胜})<P(\\text{小颖获胜})$",
            "$\\therefore$ 这个游戏不公平，规则对小颖更加有利"
          ],
          "why": "两个蓝球虽然颜色相同，但摸出时被选中的机会各占一份，标上编号蓝$_1$、蓝$_2$ 才能保证表格里每一个结果都是等可能的。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 这个游戏不公平，规则对小颖更加有利"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 236\"><rect x=\"96\" y=\"56\" width=\"83\" height=\"42\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><rect x=\"179\" y=\"56\" width=\"83\" height=\"42\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"262\" y=\"56\" width=\"83\" height=\"42\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"96\" y=\"98\" width=\"83\" height=\"42\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"179\" y=\"98\" width=\"83\" height=\"42\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><rect x=\"262\" y=\"98\" width=\"83\" height=\"42\" fill=\"#2563eb\" fill-opacity=\"0.16\"/><rect x=\"96\" y=\"140\" width=\"83\" height=\"42\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"179\" y=\"140\" width=\"83\" height=\"42\" fill=\"#2563eb\" fill-opacity=\"0.16\"/><rect x=\"262\" y=\"140\" width=\"83\" height=\"42\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><rect x=\"345\" y=\"182\" width=\"83\" height=\"42\" fill=\"#e5e7eb\" fill-opacity=\"0.55\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"12\" x2=\"96\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"179\" y1=\"12\" x2=\"179\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"262\" y1=\"12\" x2=\"262\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"345\" y1=\"12\" x2=\"345\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"428\" y1=\"12\" x2=\"428\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"428\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"428\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"98\" x2=\"428\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"140\" x2=\"428\" y2=\"140\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"182\" x2=\"428\" y2=\"182\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"224\" x2=\"428\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"96\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"91\" y=\"29\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">小颖</text><text x=\"18\" y=\"48\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">小明</text><text x=\"137.5\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">红</text><text x=\"54\" y=\"82\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">红</text><text x=\"220.5\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"54\" y=\"124\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"303.5\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"54\" y=\"166\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"386.5\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">白</text><text x=\"54\" y=\"208\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">白</text><text x=\"137.5\" y=\"82\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"220.5\" y=\"82\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(红, 蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"303.5\" y=\"82\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(红, 蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"386.5\" y=\"82\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(红, 白)</text><text x=\"137.5\" y=\"124\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 红)</text><text x=\"220.5\" y=\"124\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"303.5\" y=\"124\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\">(蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"386.5\" y=\"124\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, 白)</text><text x=\"137.5\" y=\"166\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 红)</text><text x=\"220.5\" y=\"166\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\">(蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"303.5\" y=\"166\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"386.5\" y=\"166\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, 白)</text><text x=\"137.5\" y=\"208\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(白, 红)</text><text x=\"220.5\" y=\"208\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(白, 蓝<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"303.5\" y=\"208\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(白, 蓝<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"386.5\" y=\"208\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
          "caption": "第（2）问两人同时各摸 $1$ 球的所有 $12$ 种等可能结果",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "两球颜色相同（小明获胜），共 $2$ 种"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "一红一蓝可配成紫色（小颖获胜），共 $4$ 种"
            }
          ]
        }
      ],
      "pitfalls": [
        "没有区分两个蓝球，只按“红、蓝、白”三种颜色列 $3\\times3$ 表格，导致每个结果不再等可能，算错概率。",
        "忘记“同时各摸 $1$ 个”属于不放回抽取，把对角线上的 $4$ 种情况也算进去，会错算出总结果 $16$ 种、小明获胜概率 $\\dfrac{6}{16}=\\dfrac{3}{8}$。"
      ],
      "summary": "摸球判断游戏公平性：有多个同色球必须编号，看清放回还是不放回，列表算出双方概率再比较大小。"
    },
    "21": {
      "answer": "（1）$(-5,-1)$；（2）作图见图解，顶点坐标分别为 $O(0,0)$、$A_2(-4,-2)$、$B_2(-2,-6)$；（3）$(2a,2b)$",
      "knowledge": [
        {
          "name": "位似中心的确定方法",
          "content": "两个位似图形中，每一组对应点所在的直线都经过位似中心。在网格中，连接两组对应顶点并延长，两条直线的交点就是位似中心。"
        },
        {
          "name": "以原点为位似中心的坐标变化规律",
          "content": "在平面直角坐标系中，以原点 $O$ 为位似中心，将图形按相似比 $k$ 进行位似变换：若新图形与原图形在原点的同侧，则对应点 $(x,y)$ 变为 $(kx,ky)$；若在原点的异侧，则变为 $(-kx,-ky)$。"
        }
      ],
      "keys": [
        {
          "q": "$O_1(5,1)$、$A_1(1,-1)$、$B_1(3,-5)$",
          "src": "题图",
          "m": "从方格纸中读出 $\\triangle O_1A_1B_1$ 三个顶点的坐标，再连接对应点 $O_1O$ 和 $A_1A$ 找交点。",
          "at": [
            [
              1,
              "由方格纸读出 $O_1(5,1)$，$A_1(1,-1)$，$B_1(3,-5)$"
            ]
          ]
        },
        {
          "q": "$O(0,0)$，$A(-2,-1)$，$B(-1,-3)$",
          "m": "第（1）问用 $O$、$A$、$B$ 连对应点找位似中心 $P$；第（2）问把 $O$、$A$、$B$ 的坐标乘 $2$ 得新顶点。",
          "at": [
            [
              1,
              "连接对应顶点 $O_1(5,1)$ 与 $O(0,0)$ 并向左延长"
            ],
            [
              2,
              "由 $A(-2,-1)$ 得 $A_2(-2\\times2,-1\\times2)$，即 $A_2(-4,-2)$"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，在位似中心的同侧",
          "m": "位似中心是原点且在同侧，对应点的横、纵坐标都乘正数 $2$，符号不变。",
          "at": [
            [
              2,
              "$\\because$ 以原点 $O$ 为位似中心，在同侧且位似比为 $2:1$"
            ]
          ]
        },
        {
          "q": "位似比为 $2:1$",
          "m": "$\\triangle OA_2B_2$ 的边长是 $\\triangle OAB$ 边长的 $2$ 倍，横、纵坐标都要乘 $2$。",
          "at": [
            [
              2,
              "$\\therefore$ 将 $\\triangle OAB$ 各顶点的横、纵坐标都乘 $2$"
            ]
          ]
        },
        {
          "q": "点 $M$ 的坐标为 $(a,b)$",
          "m": "图形内部任意一点按同样的坐标变化规律变换，横、纵坐标都乘 $2$。",
          "at": [
            [
              3,
              "将点 $M(a,b)$ 的横、纵坐标都乘 $2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $P$ 的坐标",
          "m": "写出两组对应点连线的交点坐标。"
        },
        {
          "goal": true,
          "q": "画出 $\\triangle OAB$ 的一个位似 $\\triangle OA_2B_2$",
          "m": "先算顶点坐标，再描点顺次连接。"
        },
        {
          "goal": true,
          "q": "对应点 $M_2$ 的坐标",
          "m": "对点 $M(a,b)$ 套用同侧位似比 $2:1$ 的坐标变化规律。"
        }
      ],
      "idea": "第（1）问读出 $\\triangle O_1A_1B_1$ 的顶点坐标，连接对应点 $O_1O$ 和 $A_1A$ 并延长，找到交点 $P$；第（2）问因为以原点为中心且同侧放大 $2$ 倍，把 $O$、$A$、$B$ 的横、纵坐标都乘 $2$ 描点连线；第（3）问对点 $M(a,b)$ 套用同样的变化规律。",
      "steps": [
        {
          "title": "（1）连对应点找位似中心 $P$",
          "work": [
            "由方格纸读出 $O_1(5,1)$，$A_1(1,-1)$，$B_1(3,-5)$",
            "连接对应顶点 $O_1(5,1)$ 与 $O(0,0)$ 并向左延长（图中蓝色虚线），这条直线经过 $(0,0)$ 和 $(-5,-1)$",
            "连接对应顶点 $A_1(1,-1)$ 与 $A(-2,-1)$ 并向左延长（图中蓝色虚线），这是一条水平直线 $y=-1$",
            "两条直线交于格点 $P(-5,-1)$",
            "再连接 $B_1(3,-5)$ 与 $B(-1,-3)$ 并向左延长（图中蓝色虚线），同样经过点 $P(-5,-1)$",
            "$\\therefore$ 点 $P$ 的坐标为 $(-5,-1)$"
          ],
          "why": "位似图形的每组对应点连线必过位似中心，画两条线交出点 $P$ 后，用第三组对应点 $B_1B$ 顺手验一下更稳妥。"
        },
        {
          "title": "（2）算坐标并画出 $\\triangle OA_2B_2$",
          "work": [
            "$\\because$ 以原点 $O$ 为位似中心，在同侧且位似比为 $2:1$",
            "$\\therefore$ 将 $\\triangle OAB$ 各顶点的横、纵坐标都乘 $2$（以原点为位似中心的同侧位似坐标变化规律）",
            "点 $O(0,0)$ 的对应点仍是 $O(0,0)$",
            "由 $A(-2,-1)$ 得 $A_2(-2\\times2,-1\\times2)$，即 $A_2(-4,-2)$",
            "由 $B(-1,-3)$ 得 $B_2(-1\\times2,-3\\times2)$，即 $B_2(-2,-6)$",
            "在方格纸中描出点 $O$、$A_2$、$B_2$，顺次连接，图中红色实线围成的 $\\triangle OA_2B_2$ 即为所求"
          ],
          "why": "以原点为位似中心时，直接按同侧乘 $k$ 的规律先算出整数坐标再描点，画得又快又准。"
        },
        {
          "title": "（3）写出对应点 $M_2$ 的坐标",
          "work": [
            "图形上及图形内部的每个点都满足相同的坐标变化规律",
            "将点 $M(a,b)$ 的横、纵坐标都乘 $2$",
            "$\\therefore$ 对应点 $M_2$ 的坐标为 $(2a,2b)$"
          ],
          "why": "位似变换对图形内部的所有点一视同仁，规律和顶点完全一致。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore$ 对应点 $M_2$ 的坐标为 $(2a,2b)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 368.13\"><polygon points=\"220,123.13 95,185.63 157.5,310.63\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"32.5\" y1=\"341.88\" x2=\"32.5\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.75\" y1=\"341.88\" x2=\"63.75\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95\" y1=\"341.88\" x2=\"95\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"126.25\" y1=\"341.88\" x2=\"126.25\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"157.5\" y1=\"341.88\" x2=\"157.5\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"188.75\" y1=\"341.88\" x2=\"188.75\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.25\" y1=\"341.88\" x2=\"251.25\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.5\" y1=\"341.88\" x2=\"282.5\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"313.75\" y1=\"341.88\" x2=\"313.75\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"345\" y1=\"341.88\" x2=\"345\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"376.25\" y1=\"341.88\" x2=\"376.25\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"407.5\" y1=\"341.88\" x2=\"407.5\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"341.88\" x2=\"407.5\" y2=\"341.88\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"310.63\" x2=\"407.5\" y2=\"310.63\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"279.38\" x2=\"407.5\" y2=\"279.38\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"248.13\" x2=\"407.5\" y2=\"248.13\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"216.88\" x2=\"407.5\" y2=\"216.88\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"185.63\" x2=\"407.5\" y2=\"185.63\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"154.38\" x2=\"407.5\" y2=\"154.38\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"91.88\" x2=\"407.5\" y2=\"91.88\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"60.62\" x2=\"407.5\" y2=\"60.62\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.5\" y1=\"29.37\" x2=\"407.5\" y2=\"29.37\" stroke=\"#d1d5db\" stroke-width=\"0.75\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"20\" y1=\"123.13\" x2=\"420\" y2=\"123.13\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"220\" y1=\"348.13\" x2=\"220\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M420,123.13 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M220,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"63.75\" y1=\"154.38\" x2=\"376.25\" y2=\"91.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.75\" y1=\"154.38\" x2=\"251.25\" y2=\"154.38\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.75\" y1=\"154.38\" x2=\"313.75\" y2=\"279.38\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"220,123.13 157.5,154.38 188.75,216.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"376.25,91.88 251.25,154.38 313.75,279.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"220,123.13 95,185.63 157.5,310.63\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"416\" y=\"141.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"228\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"204\" y=\"117.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"157.5\" cy=\"154.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"151.5\" y=\"174.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"188.75\" cy=\"216.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"199.75\" y=\"213.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"376.25\" cy=\"91.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"381.25\" y=\"85.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"251.25\" cy=\"154.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.25\" y=\"172.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"313.75\" cy=\"279.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.75\" y=\"285.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"63.75\" cy=\"154.38\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"45.75\" y=\"159.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"95\" cy=\"185.63\" r=\"3\" fill=\"#e11d48\"/><text x=\"73\" y=\"197.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"157.5\" cy=\"310.63\" r=\"3\" fill=\"#e11d48\"/><text x=\"135.5\" y=\"322.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "连接对应点找位似中心 $P(-5,-1)$，并画出同侧放大 $2$ 倍的 $\\triangle OA_2B_2$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对应点连线 $O_1O$、$A_1A$、$B_1B$，交于位似中心 $P(-5,-1)$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第（2）问所求的位似三角形 $\\triangle OA_2B_2$"
            }
          ]
        }
      ],
      "check": "验算第（1）问中点关系：$P(-5,-1)$ 与 $O_1(5,1)$ 的中点是 $(0,0)=O$，$P(-5,-1)$ 与 $A_1(1,-1)$ 的中点是 $(-2,-1)=A$，$P(-5,-1)$ 与 $B_1(3,-5)$ 的中点是 $(-1,-3)=B$，三组对应线段之比都是 $1:2$，说明 $P(-5,-1)$ 准确无误。",
      "pitfalls": [
        "没有注意第（2）问的“同侧”二字，把坐标乘了 $-2$ 画到了第一象限，导致第（2）（3）问都错。",
        "把“$\\triangle OA_2B_2$ 与 $\\triangle OAB$ 的位似比为 $2:1$”看反成缩小为原来的 $\\dfrac{1}{2}$，错算成 $A_2(-1,-0.5)$。"
      ],
      "summary": "网格位似题：找位似中心就延长两组对应点连线找交点；以原点为位似中心作图，同侧横纵坐标同乘 $k$，异侧同乘 $-k$。"
    },
    "22": {
      "answer": "（1）$y=3x+20$（$0\\le x\\le10$）；$y=\\dfrac{1500}{x}$（$30\\le x\\le45$）；（2）开始学习后第 $35$ 分钟时学生的注意力更集中；（3）能实现，可在开始学习后第 $\\dfrac{20}{3}$ 分钟至第 $37.5$ 分钟内安排不少于 $30$ 分钟的连续时段（例如安排在第 $7$ 分钟至第 $37$ 分钟进行）",
      "knowledge": [
        {
          "name": "待定系数法求一次函数与反比例函数解析式",
          "content": "线段对应的是一次函数 $y=kx+b$（$k\\ne0$），代入两个端点坐标列方程组求 $k$ 和 $b$；双曲线对应的是反比例函数 $y=\\dfrac{m}{x}$（$m\\ne0$），代入一个已知点坐标直接算出 $m=xy$。实际问题中必须写清自变量 $x$ 的取值范围。"
        },
        {
          "name": "结合分段函数图象解决实际问题",
          "content": "比较某两个时刻的函数值时，先看各时刻落在哪一段，再代入对应解析式求值比较；求函数值不低于某常数 $y_0$ 的持续时间时，画出水平线 $y=y_0$，求出这条水平线与上升段和下降段的两个交点横坐标，再作差求时长。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(0,20)$，$B(10,50)$，$C(30,50)$",
          "src": "题图",
          "m": "用点 $A$、$B$ 求线段 $AB$ 的解析式，用点 $C$ 求双曲线 $CD$ 的解析式。",
          "at": [
            [
              1,
              "由题图可知 $A(0,20)$，$B(10,50)$，$C(30,50)$"
            ]
          ]
        },
        {
          "q": "一节 $45$ 分钟的课",
          "m": "曲线 $CD$ 到 $x=45$ 结束，所以曲线 $CD$ 的自变量范围是 $30\\le x\\le45$。",
          "at": [
            [
              1,
              "一节课共 $45$ 分钟，$\\therefore$ 曲线 $CD$ 的函数解析式为 $y=\\dfrac{1500}{x}$（$30\\le x\\le45$）"
            ]
          ]
        },
        {
          "q": "第 $5$ 分钟时与第 $35$ 分钟时",
          "m": "$x=5$ 在 $0\\le x\\le10$ 段，代线段 $AB$；$x=35$ 在 $30\\le x\\le45$ 段，代双曲线 $CD$。",
          "at": [
            [
              2,
              "当 $x=5$ 时（在 $0\\le x\\le10$ 内），代入 $y=3x+20$"
            ],
            [
              2,
              "当 $x=35$ 时（在 $30\\le x\\le45$ 内），代入 $y=\\dfrac{1500}{x}$"
            ]
          ]
        },
        {
          "q": "至少需要 $30$ 分钟才能完成，为了确保效果，要求学习时的注意力指标数不低于 $40$",
          "m": "先求 $y=40$ 对应的两个时刻 $x_1$ 和 $x_2$，再比较持续时长 $x_2-x_1$ 是否大于或等于 $30$ 分钟。",
          "at": [
            [
              3,
              "令 $y=40$（图中红色虚线）"
            ],
            [
              3,
              "$\\because\\dfrac{185}{6}>\\dfrac{180}{6}=30$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这样的要求能否实现？如果能，请给出此环节时间安排的具体方案",
          "m": "不仅要回答“能实现”，还要写出一个具体的起止时间方案（如第 $7$ 分钟至第 $37$ 分钟）。"
        }
      ],
      "idea": "第（1）问从题图读出点 $A$、$B$、$C$ 的坐标，用待定系数法分别求出线段 $AB$ 和曲线 $CD$ 的解析式并标注范围；第（2）问分别把 $x=5$ 和 $x=35$ 代入对应解析式比大小；第（3）问求出 $y=40$ 截得的起止时刻，算总时长与 $30$ 分钟比较，再给出具体安排方案。",
      "steps": [
        {
          "title": "（1）求线段 $AB$ 和曲线 $CD$ 的函数解析式",
          "work": [
            "由题图可知 $A(0,20)$，$B(10,50)$，$C(30,50)$",
            "设线段 $AB$ 的函数解析式为 $y=kx+b$（$k\\ne0$）",
            "把 $A(0,20)$ 代入得 $b=20$",
            "把 $B(10,50)$ 和 $b=20$ 代入得 $10k+20=50$",
            "$10k=30$（移项）",
            "$k=3$（两边都除以 $10$）",
            "$\\therefore$ 线段 $AB$ 的函数解析式为 $y=3x+20$（$0\\le x\\le10$）",
            "设双曲线 $CD$ 的函数解析式为 $y=\\dfrac{m}{x}$（$m\\ne0$）",
            "把 $C(30,50)$ 代入得 $50=\\dfrac{m}{30}$",
            "$m=30\\times50=1500$（两边都乘 $30$）",
            "一节课共 $45$ 分钟，$\\therefore$ 曲线 $CD$ 的函数解析式为 $y=\\dfrac{1500}{x}$（$30\\le x\\le45$）"
          ],
          "why": "先认清每一段图象的形状：$AB$ 是线段用一次函数，$CD$ 是双曲线的一部分用反比例函数，再代入对应端点即可。"
        },
        {
          "title": "（2）分别求出 $x=5$ 和 $x=35$ 时的注意力指标数并比较",
          "work": [
            "当 $x=5$ 时（在 $0\\le x\\le10$ 内），代入 $y=3x+20$，得 $y=3\\times5+20=35$（图中左侧蓝色虚线对应点）",
            "当 $x=35$ 时（在 $30\\le x\\le45$ 内），代入 $y=\\dfrac{1500}{x}$，得 $y=\\dfrac{1500}{35}=\\dfrac{300}{7}$（图中右侧蓝色虚线对应点）",
            "$\\because 35=\\dfrac{245}{7}<\\dfrac{300}{7}$",
            "$\\therefore$ 开始学习后第 $35$ 分钟时学生的注意力更集中"
          ],
          "why": "注意力指标数越大说明注意力越集中，把两个时刻分别代入各自所在的解析式就能准确比较。"
        },
        {
          "title": "（3）求 $y\\ge40$ 的持续时长并给出具体方案",
          "work": [
            "令 $y=40$（图中红色虚线）",
            "在线段 $AB$ 上，令 $3x+20=40$，移项得 $3x=20$",
            "两边都除以 $3$，得 $x=\\dfrac{20}{3}$",
            "在双曲线 $CD$ 上，令 $\\dfrac{1500}{x}=40$，两边都乘 $x$ 得 $40x=1500$",
            "两边都除以 $40$，得 $x=\\dfrac{1500}{40}=37.5$",
            "由图象可知：在 $0\\le x\\le10$ 上 $y$ 随 $x$ 增大而增大，在 $10\\le x\\le30$ 上 $y=50>40$，在 $30\\le x\\le45$ 上 $y$ 随 $x$ 增大而减小",
            "$\\therefore$ 当 $\\dfrac{20}{3}\\le x\\le37.5$ 时（图中绿色阴影时段），注意力指标数不低于 $40$",
            "这段连续时间的长度为 $37.5-\\dfrac{20}{3}=\\dfrac{75}{2}-\\dfrac{20}{3}=\\dfrac{225-40}{6}=\\dfrac{185}{6}$（分钟）",
            "$\\because\\dfrac{185}{6}>\\dfrac{180}{6}=30$",
            "$\\therefore$ 这样的要求能实现",
            "具体方案：可将“探究思考，归纳新知”环节安排在开始学习后第 $7$ 分钟至第 $37$ 分钟进行（共 $30$ 分钟，且满足 $\\dfrac{20}{3}<7$，$37<37.5$，答案不唯一，在 $\\dfrac{20}{3}$ 分钟至 $37.5$ 分钟内取不少于 $30$ 分钟的连续时段均可）"
          ],
          "why": "只要找到 $y=40$ 与上升段、下降段的两个交点，就能算出注意力保持在 $40$ 及以上的最长连续时间。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 这样的要求能实现"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 332.66\"><polygon points=\"110.39,273.74 317.37,273.74 317.37,105.91 110.39,105.91\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"273.74\" x2=\"408\" y2=\"273.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"65.63\" y1=\"310.66\" x2=\"65.63\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,273.74 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M65.63,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"132.77\" y1=\"273.74\" x2=\"132.77\" y2=\"63.96\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"267.03\" y1=\"273.74\" x2=\"267.03\" y2=\"63.96\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.63\" y1=\"63.96\" x2=\"132.77\" y2=\"63.96\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.63\" y1=\"189.83\" x2=\"132.77\" y2=\"63.96\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132.77\" y1=\"63.96\" x2=\"267.03\" y2=\"63.96\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"267.03,63.96 267.66,64.61 268.28,65.26 268.91,65.9 269.54,66.55 270.17,67.18 270.8,67.82 271.43,68.45 272.06,69.07 272.69,69.7 273.32,70.31 273.95,70.93 274.58,71.54 275.21,72.15 275.84,72.75 276.47,73.35 277.1,73.95 277.73,74.54 278.35,75.13 278.98,75.71 279.61,76.3 280.24,76.88 280.87,77.45 281.5,78.02 282.13,78.59 282.76,79.16 283.39,79.72 284.02,80.28 284.65,80.84 285.28,81.39 285.91,81.94 286.54,82.48 287.17,83.03 287.79,83.57 288.42,84.11 289.05,84.64 289.68,85.17 290.31,85.7 290.94,86.22 291.57,86.75 292.2,87.27 292.83,87.78 293.46,88.3 294.09,88.81 294.72,89.31 295.35,89.82 295.98,90.32 296.61,90.82 297.23,91.32 297.86,91.81 298.49,92.31 299.12,92.79 299.75,93.28 300.38,93.76 301.01,94.25 301.64,94.72 302.27,95.2 302.9,95.67 303.53,96.15 304.16,96.61 304.79,97.08 305.42,97.54 306.05,98.01 306.68,98.46 307.3,98.92 307.93,99.37 308.56,99.83 309.19,100.28 309.82,100.72 310.45,101.17 311.08,101.61 311.71,102.05 312.34,102.49 312.97,102.92 313.6,103.36 314.23,103.79 314.86,104.22 315.49,104.64 316.12,105.07 316.74,105.49 317.37,105.91 318,106.33 318.63,106.75 319.26,107.16 319.89,107.57 320.52,107.98 321.15,108.39 321.78,108.8 322.41,109.2 323.04,109.61 323.67,110.01 324.3,110.4 324.93,110.8 325.56,111.2 326.18,111.59 326.81,111.98 327.44,112.37 328.07,112.75 328.7,113.14 329.33,113.52 329.96,113.9 330.59,114.28 331.22,114.66 331.85,115.04 332.48,115.41 333.11,115.79 333.74,116.16 334.37,116.52 335,116.89 335.63,117.26 336.25,117.62 336.88,117.98 337.51,118.34 338.14,118.7 338.77,119.06 339.4,119.42 340.03,119.77 340.66,120.12 341.29,120.47 341.92,120.82 342.55,121.17 343.18,121.52 343.81,121.86 344.44,122.2 345.07,122.54 345.69,122.88 346.32,123.22 346.95,123.56 347.58,123.89 348.21,124.23 348.84,124.56 349.47,124.89 350.1,125.22 350.73,125.55 351.36,125.87 351.99,126.2 352.62,126.52 353.25,126.85 353.88,127.17 354.51,127.49 355.13,127.8 355.76,128.12 356.39,128.44 357.02,128.75 357.65,129.06 358.28,129.37 358.91,129.68 359.54,129.99 360.17,130.3 360.8,130.6 361.43,130.91 362.06,131.21 362.69,131.51 363.32,131.81 363.95,132.11 364.58,132.41 365.2,132.71 365.83,133 366.46,133.3 367.09,133.59 367.72,133.88\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.63\" y1=\"105.91\" x2=\"381.15\" y2=\"105.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"110.39\" y1=\"105.91\" x2=\"110.39\" y2=\"273.74\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.37\" y1=\"105.91\" x2=\"317.37\" y2=\"273.74\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.2\" y1=\"126.89\" x2=\"99.2\" y2=\"273.74\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.59\" y1=\"93.93\" x2=\"300.59\" y2=\"273.74\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132.77\" y1=\"270.74\" x2=\"132.77\" y2=\"276.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"267.03\" y1=\"270.74\" x2=\"267.03\" y2=\"276.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"367.72\" y1=\"270.74\" x2=\"367.72\" y2=\"276.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"62.63\" y1=\"189.83\" x2=\"68.63\" y2=\"189.83\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"62.63\" y1=\"105.91\" x2=\"68.63\" y2=\"105.91\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"62.63\" y1=\"63.96\" x2=\"68.63\" y2=\"63.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"404\" y=\"291.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"73.63\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"51.63\" y=\"289.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"128.77\" y=\"289.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><text x=\"263.03\" y=\"289.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">30</text><text x=\"363.72\" y=\"289.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">45</text><text x=\"47.63\" y=\"193.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">20</text><text x=\"47.63\" y=\"109.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">40</text><text x=\"47.63\" y=\"67.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">50</text><text x=\"96.39\" y=\"301.74\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">20/3</text><text x=\"305.37\" y=\"291.74\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">37.5</text><text x=\"96.2\" y=\"289.74\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">5</text><text x=\"292.59\" y=\"301.74\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">35</text><circle cx=\"65.63\" cy=\"189.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"75.63\" y=\"198.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"132.77\" cy=\"63.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"128.77\" y=\"54.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"267.03\" cy=\"63.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271.03\" y=\"54.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"367.72\" cy=\"133.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.72\" y=\"127.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"110.39\" cy=\"105.91\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"317.37\" cy=\"105.91\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"99.2\" cy=\"126.89\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"300.59\" cy=\"93.93\" r=\"3\" fill=\"#2563eb\"/><text x=\"346.94\" y=\"97.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">y = 40</text></svg>",
          "caption": "标出第 $5$、$35$ 分钟对应的点及 $y=40$ 截得的时段",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$x=5$（$y=35$）与 $x=35$（$y=\\dfrac{300}{7}$）对应的位置"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $y=40$，与 $AB$、$CD$ 交于 $x=\\dfrac{20}{3}$ 和 $x=37.5$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "注意力指标数不低于 $40$ 的连续时段（共 $\\dfrac{185}{6}$ 分钟）"
            }
          ]
        }
      ],
      "check": "检验所给方案：第 $7$ 分钟时 $y=3\\times7+20=41\\ge40$；第 $37$ 分钟时 $y=\\dfrac{1500}{37}>\\dfrac{1480}{37}=40$；中间 $10$ 至 $30$ 分钟恒为 $50\\ge40$；总时长 $37-7=30$ 分钟，完全达标。",
      "pitfalls": [
        "第（1）问写出函数解析式后忘记写自变量取值范围 $0\\le x\\le10$ 和 $30\\le x\\le45$，解答题常因此扣分。",
        "第（3）问算出总时长超过 $30$ 分钟、回答“能实现”后，忘记按题目要求写出具体的时间安排方案。"
      ],
      "summary": "分段函数应用题：先逐段写出解析式和自变量范围，求某时刻的值要选对分段，求满足 $y\\ge y_0$ 的持续时长就令 $y=y_0$ 找两端时刻作差。"
    },
    "23": {
      "answer": "（1）$14$ 米；（2）$0.5$ 米",
      "knowledge": [
        {
          "name": "利用相似三角形测高（作水平辅助线）",
          "content": "当人、标杆、建筑物都垂直于地面时，过人头顶点作水平线垂直于建筑物，可以把下方高度相等的部分截成矩形，上方则构成“A”字形相似三角形，用对应边成比例求出上方高度，最后再加上人的身高。"
        }
      ],
      "keys": [
        {
          "q": "头顶点 $E$、杆顶点 $A$、楼顶点 $C$ 在一条直线上",
          "m": "视线 $EAC$ 是一条直线，过点 $E$ 作水平线后，小直角三角形与大直角三角形共用 $\\angle E$。",
          "at": [
            [
              1,
              "$\\angle AEH=\\angle CEM$（公共角）"
            ]
          ]
        },
        {
          "q": "$EF=1.5$ 米，“标杆” $AB=2.5$ 米",
          "m": "作水平线后，标杆高出人头顶的部分 $AH=2.5-1.5=1$ 米，楼下方被截掉的部分 $MD=1.5$ 米。",
          "at": [
            [
              1,
              "$AH=AB-HB=2.5-1.5=1$（米）"
            ],
            [
              1,
              "$\\therefore CD=CM+MD=12.5+1.5=14$"
            ]
          ]
        },
        {
          "q": "$BD=23$ 米，$FB=2$ 米",
          "m": "人到标杆的水平距离 $EH=FB=2$ 米，人到大楼的总水平距离 $EM=FB+BD=25$ 米。",
          "at": [
            [
              1,
              "$EH=FB=2$（米），$EM=FD=FB+BD=2+23=25$（米）"
            ]
          ]
        },
        {
          "q": "小明站在原来的位置，同学们通过移动标杆",
          "m": "人到楼的总距离 $EM=25$ 米不变，标杆高出人头顶的 $A'H'=1$ 米也不变，变化的是标杆到人的距离 $FB'$。",
          "at": [
            [
              2,
              "$EM=25$（米），$A'H'=2.5-1.5=1$（米）"
            ]
          ]
        },
        {
          "q": "$GD=11.5$ 米",
          "m": "点 $G$ 高出人头顶的高度 $GM=GD-MD=11.5-1.5=10$ 米。",
          "at": [
            [
              2,
              "$GM=GD-MD=11.5-1.5=10$（米）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "大楼的高度 $CD$",
          "m": "先求 $CM$，再加身高 $MD=1.5$ 米。"
        },
        {
          "goal": true,
          "q": "标杆 $AB$ 应该向大楼方向移动多少米",
          "m": "求出移动后的 $FB'$，再减去原来的 $FB=2$ 米。"
        }
      ],
      "idea": "第（1）问过点 $E$ 作水平线 $EM\\perp CD$ 交 $AB$ 于点 $H$，把人、标杆和楼都减去 $1.5$ 米，用 $\\triangle EAH\\sim\\triangle ECM$ 求出 $CM$，再加上 $1.5$ 米得 $CD$；第（2）问在同一水平线上对移动后的标杆 $A'B'$ 再用相似 $\\triangle EA'H'\\sim\\triangle EGM$ 求出新的距离 $FB'$，再与 $2$ 米作差。",
      "steps": [
        {
          "title": "（1）作水平辅助线，证相似求 $CM$ 与 $CD$",
          "work": [
            "过点 $E$ 作 $EM\\perp CD$ 于点 $M$，交 $AB$ 于点 $H$（第一幅图中红色虚线）",
            "$\\because$ 小明、标杆、大楼都垂直于地面 $FD$",
            "$\\therefore\\angle EFB=\\angle ABF=\\angle CDF=90^\\circ$，又 $\\angle EMD=90^\\circ$",
            "$\\therefore$ 四边形 $EFBH$ 和四边形 $EFDM$ 都是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore HB=MD=EF=1.5$（米），$EH=FB=2$（米），$EM=FD=FB+BD=2+23=25$（米）（矩形的对边相等）",
            "$AH=AB-HB=2.5-1.5=1$（米）",
            "$\\because\\angle EHA=\\angle EMC=90^\\circ$，$\\angle AEH=\\angle CEM$（公共角）",
            "$\\therefore\\triangle EAH\\sim\\triangle ECM$（两角分别相等的两个三角形相似，图中蓝色与橙色阴影三角形）",
            "$\\therefore\\dfrac{AH}{CM}=\\dfrac{EH}{EM}$（相似三角形的对应边成比例）",
            "$\\dfrac{1}{CM}=\\dfrac{2}{25}$（代入 $AH=1$，$EH=2$，$EM=25$）",
            "$2CM=25$（交叉相乘）",
            "$CM=12.5$（米）（两边都除以 $2$）",
            "$\\therefore CD=CM+MD=12.5+1.5=14$（米）",
            "答：大楼的高度 $CD$ 为 $14$ 米"
          ],
          "why": "人、标杆和大楼都不从同一个点出发，过点 $E$ 作水平线后，上方就形成共顶点 $E$ 的“A”字形相似直角三角形。"
        },
        {
          "title": "（2）求移动后标杆到小明的距离，再算移动距离",
          "work": [
            "设移动后的标杆位置为 $A'B'$（第二幅图中蓝色实线），与水平线 $EM$（红色虚线）交于点 $H'$，视线 $EA'G$ 为图中绿色虚线",
            "因为小明位置和标杆长度不变，所以 $EM=25$（米），$A'H'=2.5-1.5=1$（米），$MD=1.5$（米）",
            "$GM=GD-MD=11.5-1.5=10$（米）",
            "$\\because\\angle EH'A'=\\angle EMG=90^\\circ$，$\\angle A'EH'=\\angle GEM$（公共角）",
            "$\\therefore\\triangle EA'H'\\sim\\triangle EGM$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{A'H'}{GM}=\\dfrac{EH'}{EM}$（相似三角形的对应边成比例）",
            "$\\dfrac{1}{10}=\\dfrac{EH'}{25}$（代入 $A'H'=1$，$GM=10$，$EM=25$）",
            "$10EH'=25$（交叉相乘）",
            "$EH'=2.5$（米）（两边都除以 $10$）",
            "由矩形性质得 $FB'=EH'=2.5$（米）",
            "$\\therefore BB'=FB'-FB=2.5-2=0.5$（米）",
            "答：标杆 $AB$ 应该向大楼方向移动 $0.5$ 米"
          ],
          "why": "测量的目标高度从 $14$ 米降低到了 $11.5$ 米，用完全相同的相似关系先算出新的水平距离 $FB'$，再和原来的 $FB$ 相减就知道移动了多少米。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "答：标杆 $AB$ 应该向大楼方向移动 $0.5$ 米"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 276.24\"><polygon points=\"49.53,209.26 76.38,195.84 76.38,209.26\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"49.53,209.26 385.1,41.48 385.1,209.26\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"33.42\" y1=\"229.4\" x2=\"406.58\" y2=\"229.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.53\" y1=\"229.4\" x2=\"49.53\" y2=\"209.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.38\" y1=\"229.4\" x2=\"76.38\" y2=\"195.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.1\" y1=\"229.4\" x2=\"385.1\" y2=\"41.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.53\" y1=\"209.26\" x2=\"385.1\" y2=\"41.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.53\" y1=\"209.26\" x2=\"385.1\" y2=\"209.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"76.38,202.26 83.38,202.26 83.38,209.26\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"385.1,200.26 376.1,200.26 376.1,209.26\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"385.1,220.4 376.1,220.4 376.1,229.4\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"49.53\" cy=\"229.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.53\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"76.38\" cy=\"229.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"74.38\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"385.1\" cy=\"229.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"380.1\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"49.53\" cy=\"209.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.53\" y=\"213.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"76.38\" cy=\"195.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"66.38\" y=\"185.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"385.1\" cy=\"41.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"391.1\" y=\"37.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"76.38\" cy=\"209.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"82.38\" y=\"224.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"385.1\" cy=\"209.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"392.1\" y=\"213.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "第（1）问：过点 $E$ 作水平辅助线 $EM\\perp CD$，构造 $\\triangle EAH\\sim\\triangle ECM$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "水平线 $EM\\perp CD$，交 $AB$ 于点 $H$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle EAH$（标杆上方形成的小直角三角形）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ECM$（与蓝色阴影 $\\triangle EAH$ 相似）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 276.24\"><polygon points=\"49.53,209.26 385.1,75.03 385.1,209.26\" fill=\"#16a34a\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"33.42\" y1=\"229.4\" x2=\"406.58\" y2=\"229.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.53\" y1=\"229.4\" x2=\"49.53\" y2=\"209.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.1\" y1=\"229.4\" x2=\"385.1\" y2=\"41.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.38\" y1=\"229.4\" x2=\"76.38\" y2=\"195.84\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.09\" y1=\"229.4\" x2=\"83.09\" y2=\"195.84\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.53\" y1=\"209.26\" x2=\"385.1\" y2=\"75.03\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.53\" y1=\"209.26\" x2=\"385.1\" y2=\"209.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"385.1,200.26 376.1,200.26 376.1,209.26\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"385.1,220.4 376.1,220.4 376.1,229.4\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"49.53\" cy=\"229.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.53\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"76.38\" cy=\"229.4\" r=\"2.4\" fill=\"#9ca3af\"/><text x=\"68.38\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#9ca3af\">B</text><circle cx=\"83.09\" cy=\"229.4\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"87.09\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B'</text><circle cx=\"385.1\" cy=\"229.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"380.1\" y=\"247.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"49.53\" cy=\"209.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.53\" y=\"213.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"83.09\" cy=\"195.84\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"79.09\" y=\"185.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A'</text><circle cx=\"385.1\" cy=\"41.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"391.1\" y=\"37.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"385.1\" cy=\"75.03\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"392.1\" y=\"77.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">G</text><circle cx=\"83.09\" cy=\"209.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"91.09\" y=\"224.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H'</text><circle cx=\"385.1\" cy=\"209.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"392.1\" y=\"213.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "第（2）问：标杆右移到 $A'B'$，视线 $EA'G$ 瞄准楼上点 $G$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "移动后的标杆 $A'B'$（灰色虚线为原位置 $AB$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "新的视线 $EA'G$，与红虚线 $EM$ 围成 $\\triangle EA'H'\\sim\\triangle EGM$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "水平线 $EM\\perp CD$，交 $A'B'$ 于点 $H'$"
            }
          ]
        }
      ],
      "check": "验算第（2）问：标杆右移 $0.5$ 米后，距小明 $2.5$ 米、距大楼 $22.5$ 米，每前进 $2.5$ 米视线升高 $1$ 米，前进 $25$ 米正好升高 $10$ 米，加上人身高 $1.5$ 米得 $11.5$ 米，与 $GD=11.5$ 米吻合。",
      "pitfalls": [
        "第（1）问用 $EM$ 时忘记加上 $FB=2$ 米，直接拿 $BD=23$ 米当成 $EM$，会错算出 $CD=13$ 米。",
        "求出 $CM=12.5$ 米后忘记加上小明身高 $1.5$ 米，或第（2）问求出 $FB'=2.5$ 米后忘记减去原来的 $2$ 米。"
      ],
      "summary": "标杆测高问题：过眼睛（头顶点）作水平线，把人和标杆都减去身高转化成“A”字形相似，列比例式时一定分清分母是人到楼的总距离，最后别忘加回身高。"
    },
    "24": {
      "answer": "（1）$y=\\dfrac{4}{x}$（$x>0$）；（2）$B(4,1)$；（3）$Q\\left(\\dfrac{8}{3},0\\right)$",
      "knowledge": [
        {
          "name": "函数图象交点与待定系数法",
          "content": "两条函数图象的交点同时满足两个函数的表达式。已知交点的一个坐标和其中一个解析式时，先代入求出完整的交点坐标，再代入另一个解析式求出未知系数。"
        },
        {
          "name": "等腰直角三角形的性质",
          "content": "正比例函数 $y=x$ 的图象在第一象限与 $x$ 轴、$y$ 轴的夹角都是 $45^\\circ$，过 $y=x$ 上任意一点向 $x$ 轴作垂线，得到的直角三角形都是等腰直角三角形，两个锐角都是 $45^\\circ$。"
        },
        {
          "name": "三角形的外角性质与相似三角形",
          "content": "三角形的一个外角等于与它不相邻的两个内角的和。遇到形如 $\\angle 1=\\angle 2+45^\\circ$ 的角度关系时，常借助外角把加减转化成某一个角等于 $45^\\circ$，进而构造相似三角形求解。"
        }
      ],
      "keys": [
        {
          "q": "与正比例函数 $y=x$ 的图象交于点 $A(2,a)$",
          "m": "把 $x=2$ 代入 $y=x$ 得 $a=2$，即 $A(2,2)$，再代入反比例函数就能求出 $k$；同时直线 $OA$ 与 $x$ 轴正半轴夹角为 $45^\\circ$。",
          "at": [
            [
              1,
              "把点 $A(2,a)$ 代入 $y=x$，得 $a=2$"
            ],
            [
              4,
              "$\\because$ 点 $A(2,2)$、$P(4,4)$ 都在直线 $y=x$ 上"
            ]
          ]
        },
        {
          "q": "点 $P$ 在线段 $OA$ 的延长线上",
          "m": "点 $P$ 在射线 $OA$ 上且在点 $A$ 的右上方，所以可设 $P(m,m)$，且 $m>2$。",
          "at": [
            [
              2,
              "设点 $P$ 的坐标为 $(m,m)$（$m>2$）"
            ]
          ]
        },
        {
          "q": "线段 $PB=\\frac{3}{4}OC$",
          "m": "$PB$ 是点 $P$ 与点 $B$ 的纵坐标之差，$OC$ 是横坐标 $m$，由此列方程可求 $m$。",
          "at": [
            [
              2,
              "$\\because PB=\\dfrac{3}{4}OC$"
            ]
          ]
        },
        {
          "q": "连接 $AB$ 并延长，与 $x$ 轴交于点 $D$",
          "m": "由点 $A(2,2)$ 和 $B(4,1)$ 求出直线 $AB$ 的解析式，令 $y=0$ 就能算出点 $D$ 的坐标。",
          "at": [
            [
              3,
              "设直线 $AB$ 的解析式为 $y=k_1x+b_1$（$k_1\\ne0$）"
            ]
          ]
        },
        {
          "q": "点 $Q$ 为 $x$ 轴上一点，且满足 $\\angle AQO=\\angle ADO+\\angle OPC$",
          "m": "由 $\\angle OPC=45^\\circ$ 化简为 $\\angle AQO=\\angle ADO+45^\\circ$；先排除 $x$ 轴负半轴和点 $D$ 右侧，确定点 $Q$ 在线段 $OD$ 上，再用外角得 $\\angle QAD=45^\\circ$。",
          "at": [
            [
              4,
              "$\\therefore$ 条件 $\\angle AQO=\\angle ADO+\\angle OPC$ 就是 $\\angle AQO=\\angle ADO+45^\\circ$"
            ],
            [
              5,
              "$\\therefore\\angle QAD=45^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求点 $B$ 的坐标",
          "m": "求出 $m$ 后算出 $B\\left(m,\\dfrac{4}{m}\\right)$。"
        },
        {
          "goal": true,
          "q": "求点 $Q$ 的坐标",
          "m": "证 $\\triangle DAQ\\sim\\triangle DOA$ 求出 $DQ$，再用 $OD-DQ$ 算出 $OQ$。"
        }
      ],
      "idea": "第（1）问先由 $y=x$ 求出 $A(2,2)$ 再求 $k$；第（2）问设 $P(m,m)$（$m>2$），用 $m$ 表示 $PB$ 和 $OC$ 列方程求 $m$；第（3）问先求直线 $AB$ 与 $x$ 轴的交点 $D(6,0)$，再识别出 $\\angle OPC=\\angle AOD=45^\\circ$，说明点 $Q$ 只能在线段 $OD$ 上，利用外角推出 $\\angle QAD=45^\\circ=\\angle AOD$，最后由 $\\triangle DAQ\\sim\\triangle DOA$ 算出 $DQ$ 和点 $Q$ 的坐标。",
      "steps": [
        {
          "title": "（1）求反比例函数的表达式",
          "work": [
            "把点 $A(2,a)$ 代入 $y=x$，得 $a=2$",
            "$\\therefore$ 点 $A$ 的坐标为 $(2,2)$",
            "把 $A(2,2)$ 代入 $y=\\dfrac{k}{x}$，得 $2=\\dfrac{k}{2}$",
            "$k=4$（两边都乘 $2$）",
            "$\\therefore$ 反比例函数的表达式为 $y=\\dfrac{4}{x}$（$x>0$）"
          ],
          "why": "点 $A$ 同时在两条函数图象上，先用已知的正比例函数补全点 $A$ 的纵坐标，再求反比例函数的 $k$。"
        },
        {
          "title": "（2）设点 $P$ 坐标列方程，求点 $B$ 的坐标",
          "work": [
            "设点 $P$ 的坐标为 $(m,m)$（$m>2$）",
            "$\\because$ 直线 $l$ 过点 $P$ 且平行于 $y$ 轴，交 $x$ 轴于点 $C$，交 $y=\\dfrac{4}{x}$（$x>0$）于点 $B$",
            "$\\therefore C(m,0)$，$B\\left(m,\\dfrac{4}{m}\\right)$",
            "$\\therefore OC=m$，$PB=m-\\dfrac{4}{m}$（点 $P$ 在点 $B$ 上方，纵坐标相减）",
            "$\\because PB=\\dfrac{3}{4}OC$",
            "$\\therefore m-\\dfrac{4}{m}=\\dfrac{3}{4}m$",
            "$\\dfrac{1}{4}m=\\dfrac{4}{m}$（移项、合并同类项）",
            "$m^2=16$（因为 $m>2>0$，两边都乘 $4m$）",
            "$m_1=4$，$m_2=-4$",
            "$\\because m>2$，$\\therefore m=-4$ 舍去，取 $m=4$",
            "把 $m=4$ 代入 $y=\\dfrac{4}{x}$，得 $y=\\dfrac{4}{4}=1$",
            "$\\therefore$ 点 $B$ 的坐标为 $(4,1)$"
          ],
          "why": "点 $P$、$B$、$C$ 在同一条竖直线上，横坐标都是 $m$，把 $PB$ 和 $OC$ 都写成含 $m$ 的式子就能解出 $m$。"
        },
        {
          "title": "（3）求直线 $AB$ 与 $x$ 轴的交点 $D$ 的坐标",
          "work": [
            "设直线 $AB$ 的解析式为 $y=k_1x+b_1$（$k_1\\ne0$）",
            "把 $A(2,2)$ 和 $B(4,1)$ 代入，得方程组：$2k_1+b_1=2$，$4k_1+b_1=1$",
            "两式相减，得 $2k_1=-1$",
            "$k_1=-\\dfrac{1}{2}$（两边都除以 $2$）",
            "把 $k_1=-\\dfrac{1}{2}$ 代入 $2k_1+b_1=2$，得 $-1+b_1=2$",
            "$b_1=3$（移项）",
            "$\\therefore$ 直线 $AB$ 的解析式为 $y=-\\dfrac{1}{2}x+3$",
            "令 $y=0$，得 $-\\dfrac{1}{2}x+3=0$，解得 $x=6$",
            "$\\therefore$ 点 $D$ 的坐标为 $(6,0)$，$OD=6$"
          ],
          "why": "后面要用到 $\\triangle DOA$ 的边长 $OD$ 和 $AD$，所以先把交点 $D$ 的坐标算出来。"
        },
        {
          "title": "（3）求出 $\\angle OPC=\\angle AOD=45^\\circ$，并确定点 $Q$ 的位置",
          "work": [
            "$\\because$ 点 $A(2,2)$、$P(4,4)$ 都在直线 $y=x$ 上，且 $PC\\perp x$ 轴于点 $C(4,0)$",
            "$\\therefore OC=PC=4$，$\\angle PCO=90^\\circ$",
            "$\\therefore\\triangle OPC$ 是等腰直角三角形，$\\angle OPC=\\angle POC=45^\\circ$（即 $\\angle AOD=45^\\circ$，图中蓝色角弧）",
            "$\\therefore$ 条件 $\\angle AQO=\\angle ADO+\\angle OPC$ 就是 $\\angle AQO=\\angle ADO+45^\\circ$",
            "分析点 $Q$ 在 $x$ 轴上的可能位置（点 $Q$ 不能与原点 $O$ 重合，也不能与点 $D$ 重合，否则 $\\angle AQO=\\angle ADO\\ne\\angle ADO+45^\\circ$）：",
            "① 若点 $Q$ 在 $x$ 轴负半轴上，在 $\\triangle AOQ$ 中，$\\angle AOD$ 是外角，有 $\\angle AOD=\\angle AQO+\\angle OAQ$，所以 $\\angle AQO<\\angle AOD=45^\\circ<\\angle ADO+45^\\circ$，不可能成立",
            "② 若点 $Q$ 在点 $D$ 右侧（即 $x_Q>6$），在 $\\triangle AQD$ 中，$\\angle ADO$ 是外角，有 $\\angle ADO=\\angle AQO+\\angle QAD$，所以 $\\angle AQO<\\angle ADO<\\angle ADO+45^\\circ$，不可能成立",
            "$\\therefore$ 点 $Q$ 只能在线段 $OD$ 上（连接 $AQ$，图中红色虚线）"
          ],
          "why": "题目只说“点 $Q$ 为 $x$ 轴上一点”，必须先逐段检查 $x$ 轴，排除了负半轴和点 $D$ 右侧，才能放心把点 $Q$ 画在线段 $OD$ 上且不漏解。"
        },
        {
          "title": "（3）用外角与相似三角形求点 $Q$ 的坐标",
          "work": [
            "当点 $Q$ 在线段 $OD$ 上时，$\\angle AQO$ 是 $\\triangle AQD$ 的外角",
            "$\\therefore\\angle AQO=\\angle ADO+\\angle QAD$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "对比已知条件 $\\angle AQO=\\angle ADO+45^\\circ$",
            "$\\therefore\\angle QAD=45^\\circ$（图中顶点 $A$ 处蓝色角弧）",
            "$\\because\\angle QAD=\\angle AOD=45^\\circ$，$\\angle ADQ=\\angle ODA$（公共角）",
            "$\\therefore\\triangle DAQ\\sim\\triangle DOA$（两角分别相等的两个三角形相似，图中橙色阴影三角形与 $\\triangle DOA$ 相似）",
            "$\\therefore\\dfrac{DQ}{DA}=\\dfrac{DA}{DO}$（相似三角形的对应边成比例）",
            "过点 $A$ 作 $AH\\perp x$ 轴于点 $H$（图中绿色虚线），则 $H(2,0)$，$AH=2$，$HD=6-2=4$",
            "在 $\\mathrm{Rt}\\triangle AHD$ 中，$DA^2=AH^2+HD^2=2^2+4^2=20$（勾股定理）",
            "把 $DA^2=20$、$DO=6$ 代入 $DQ\\cdot DO=DA^2$，得 $6DQ=20$",
            "$DQ=\\dfrac{20}{6}=\\dfrac{10}{3}$（两边都除以 $6$ 并约分）",
            "$\\therefore OQ=OD-DQ=6-\\dfrac{10}{3}=\\dfrac{8}{3}$",
            "$\\because$ 点 $Q$ 在 $x$ 轴正半轴上，$\\therefore$ 点 $Q$ 的坐标为 $\\left(\\dfrac{8}{3},0\\right)$"
          ],
          "why": "一旦用外角把条件变成 $\\angle QAD=45^\\circ$，$\\angle QAD$ 正好等于 $\\angle AOD=45^\\circ$，立刻就出现了共角 $\\angle D$ 的相似三角形 $\\triangle DAQ\\sim\\triangle DOA$。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "$\\therefore$ 点 $Q$ 的坐标为 $\\left(\\dfrac{8}{3},0\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 341.12\"><polygon points=\"359.75,281.03 156.59,179.45 190.45,281.03\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"281.03\" x2=\"408\" y2=\"281.03\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"55.01\" y1=\"319.12\" x2=\"55.01\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,281.03 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M55.01,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"96.66,33.27 98.5,43.73 100.33,53.33 102.16,62.19 104,70.39 105.83,78 107.67,85.07 109.5,91.67 111.34,97.84 113.17,103.62 115.01,109.04 116.84,114.14 118.68,118.95 120.51,123.49 122.35,127.79 124.18,131.85 126.02,135.71 127.85,139.37 129.69,142.85 131.52,146.16 133.36,149.32 135.19,152.33 137.03,155.21 138.86,157.97 140.69,160.6 142.53,163.13 144.36,165.55 146.2,167.87 148.03,170.1 149.87,172.25 151.7,174.31 153.54,176.3 155.37,178.21 157.21,180.06 159.04,181.84 160.88,183.56 162.71,185.22 164.55,186.82 166.38,188.38 168.22,189.88 170.05,191.33 171.89,192.74 173.72,194.1 175.56,195.43 177.39,196.71 179.23,197.96 181.06,199.17 182.89,200.34 184.73,201.48 186.56,202.59 188.4,203.67 190.23,204.72 192.07,205.74 193.9,206.74 195.74,207.7 197.57,208.65 199.41,209.57 201.24,210.46 203.08,211.34 204.91,212.19 206.75,213.02 208.58,213.84 210.42,214.63 212.25,215.4 214.09,216.16 215.92,216.9 217.76,217.62 219.59,218.33 221.42,219.02 223.26,219.7 225.09,220.36 226.93,221.01 228.76,221.64 230.6,222.26 232.43,222.87 234.27,223.46 236.1,224.05 237.94,224.62 239.77,225.18 241.61,225.73 243.44,226.27 245.28,226.79 247.11,227.31 248.95,227.82 250.78,228.32 252.62,228.81 254.45,229.29 256.29,229.76 258.12,230.22 259.96,230.68 261.79,231.13 263.62,231.56 265.46,232 267.29,232.42 269.13,232.84 270.96,233.25 272.8,233.65 274.63,234.04 276.47,234.43 278.3,234.82 280.14,235.19 281.97,235.56 283.81,235.93 285.64,236.29 287.48,236.64 289.31,236.99 291.15,237.33 292.98,237.67 294.82,238 296.65,238.32 298.49,238.65 300.32,238.96 302.15,239.28 303.99,239.58 305.82,239.89 307.66,240.19 309.49,240.48 311.33,240.77 313.16,241.06 315,241.34 316.83,241.62 318.67,241.89 320.5,242.16 322.34,242.43 324.17,242.69 326.01,242.95 327.84,243.21 329.68,243.46 331.51,243.71 333.35,243.95 335.18,244.2 337.02,244.44 338.85,244.67 340.68,244.91 342.52,245.14 344.35,245.37 346.19,245.59 348.02,245.81 349.86,246.03 351.69,246.25 353.53,246.46 355.36,246.67 357.2,246.88 359.03,247.09 360.87,247.29 362.7,247.49 364.54,247.69 366.37,247.89 368.21,248.08 370.04,248.27 371.88,248.46 373.71,248.65 375.55,248.84 377.38,249.02 379.22,249.2 381.05,249.38 382.88,249.56 384.72,249.73 386.55,249.9 388.39,250.08 390.22,250.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.01\" y1=\"281.03\" x2=\"296.26\" y2=\"39.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"258.17\" y1=\"77.87\" x2=\"258.17\" y2=\"281.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.59\" y1=\"179.45\" x2=\"359.75\" y2=\"281.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.59\" y1=\"179.45\" x2=\"190.45\" y2=\"281.03\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.59\" y1=\"179.45\" x2=\"156.59\" y2=\"281.03\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"299.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"63.01\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"41.01\" y=\"297.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"258.17,272.03 249.17,272.03 249.17,281.03\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"156.59,273.03 148.59,273.03 148.59,281.03\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M70.57,265.47 A22,22 0 0,1 77.01,281.03\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M176.27,189.29 A22,22 0 0,1 163.55,200.32\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M258.17,97.87 A20,20 0 0,1 244.03,92.01\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"156.59\" cy=\"179.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.59\" y=\"184.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"258.17\" cy=\"77.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"240.17\" y=\"71.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"258.17\" cy=\"230.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.17\" y=\"226.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"258.17\" cy=\"281.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254.17\" y=\"300.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"359.75\" cy=\"281.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"356.75\" y=\"300.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"190.45\" cy=\"281.03\" r=\"3\" fill=\"#e11d48\"/><text x=\"186.45\" y=\"300.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><circle cx=\"156.59\" cy=\"281.03\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"150.59\" y=\"300.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text></svg>",
          "caption": "第（3）问：连接 $AQ$ 并作 $AH\\perp x$ 轴，利用 $\\triangle DAQ\\sim\\triangle DOA$ 求 $Q$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AQ$，使 $\\angle AQO=\\angle ADO+45^\\circ$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "垂线 $AH\\perp x$ 轴，用于求 $AD$ 的长"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "三个 $45^\\circ$ 角：$\\angle OPC=\\angle AOD=\\angle QAD=45^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle DAQ$（与 $\\triangle DOA$ 相似）"
            }
          ]
        }
      ],
      "check": "验算第（3）问：在 $\\triangle DAQ$ 中，$DA=2\\sqrt{5}$，$DQ=\\dfrac{10}{3}$；在 $\\triangle DOA$ 中，$DO=6$，$DA=2\\sqrt{5}$。$\\triangle DAQ$ 和 $\\triangle DOA$ 的夹角都是 $\\angle D$，且 $\\dfrac{DQ}{DA}=\\dfrac{10/3}{2\\sqrt{5}}=\\dfrac{\\sqrt{5}}{3}$，$\\dfrac{DA}{DO}=\\dfrac{2\\sqrt{5}}{6}=\\dfrac{\\sqrt{5}}{3}$，两边成比例且夹角相等，确有 $\\angle QAD=\\angle AOD=45^\\circ$。",
      "pitfalls": [
        "第（2）问解出 $m^2=16$ 时忘记点 $P$ 在线段 $OA$ 的延长线上（$m>2$），把 $m=-4$ 漏掉舍去或写进了答案。",
        "第（3）问算出 $DQ=\\dfrac{10}{3}$ 后直接把 $\\left(\\dfrac{10}{3},0\\right)$ 当成点 $Q$ 的坐标，忘记点 $Q$ 的横坐标是 $OQ=OD-DQ=6-\\dfrac{10}{3}=\\dfrac{8}{3}$。"
      ],
      "summary": "函数与角度综合题：看到直线 $y=x$ 立刻想到 $45^\\circ$ 角；遇到角度和差关系，先用三角形外角转化成单个特殊角，再找共角相似三角形算线段长。"
    },
    "25": {
      "answer": "（1）证明见步骤（由 $\\triangle DCG\\cong\\triangle BCE$ 得 $DG=BE$）；（2）$DG=\\dfrac{2}{3}BE$（或 $BE=\\dfrac{3}{2}DG$）；（3）$5\\sqrt{13}$",
      "knowledge": [
        {
          "name": "旋转型全等与相似（手拉手模型）",
          "content": "两个正方形或两个相似矩形共用一个直角顶点且绕该顶点处于同方向时，利用“同角的余角相等”可证夹角相等，从而由 SAS 证出全等或相似，把两条动线段直接联系起来。"
        },
        {
          "name": "动点轨迹与轴对称求最短路径",
          "content": "先通过垂线与相似确定动点到定直线的距离为定值，从而找到动点运动所在的定直线；当两个定点在定直线同侧、求动点到两定点距离之和最小时，作其中一个定点关于该定直线的对称点，连接对称点与另一个定点，线段长即为最小值（两点之间线段最短）。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 是正方形",
          "m": "$CD=CB$，$\\angle BCD=90^\\circ$，与正方形 $CEFG$ 共用直角顶点 $C$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 和四边形 $CEFG$ 都是正方形"
            ]
          ]
        },
        {
          "q": "四边形 $ABCD$ 是矩形，$AB=4$，$BC=6$",
          "m": "$CD=AB=4$，$CB=6$，所以 $\\dfrac{CD}{CB}=\\dfrac{4}{6}=\\dfrac{2}{3}$，正好和矩形 $CEFG$ 的边长比相等。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AB=4$，$BC=6$"
            ],
            [
              3,
              "$\\therefore CH=\\dfrac{2}{3}CD=\\dfrac{2}{3}\\times4=\\dfrac{8}{3}$"
            ]
          ]
        },
        {
          "q": "$CG:CE=2:3$",
          "m": "推出 $\\dfrac{CG}{CE}=\\dfrac{CD}{CB}=\\dfrac{2}{3}$，既在第（2）问证 $\\triangle DCG\\sim\\triangle BCE$，又在第（3）问证点 $G$ 到 $CD$ 的距离恒为 $\\dfrac{8}{3}$。",
          "at": [
            [
              2,
              "$\\therefore\\dfrac{CD}{CB}=\\dfrac{CG}{CE}=\\dfrac{2}{3}$"
            ],
            [
              3,
              "$\\therefore\\dfrac{CH}{CD}=\\dfrac{HG}{DE}=\\dfrac{CG}{CE}=\\dfrac{2}{3}$"
            ]
          ]
        },
        {
          "q": "点 $E$ 是 $AD$ 边上的一个动点",
          "m": "点 $E$ 在线段 $AD$ 上运动时 $0\\le DE\\le6$，对应的点 $G$ 在定直线 $l$ 上高度在 $0$ 到 $4$ 之间运动，保证最优交点能够取到。",
          "at": [
            [
              3,
              "$\\because$ 点 $E$ 在线段 $AD$ 上运动，$0\\le DE\\le6$，$\\therefore 0\\le HG\\le4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$DG=BE$",
          "m": "证明 $\\triangle DCG\\cong\\triangle BCE$（SAS）。"
        },
        {
          "goal": true,
          "q": "线段 $DG$ 与 $BE$ 有怎样的数量关系",
          "m": "类比第（1）问，由全等改为证明 $\\triangle DCG\\sim\\triangle BCE$。"
        },
        {
          "goal": true,
          "q": "$\\frac{3}{2}BG+BE$ 的最小值",
          "m": "先提取 $\\dfrac{3}{2}$ 把 $BE$ 换成 $DG$，再找点 $G$ 的运动直线用对称求 $BG+DG$ 的最小值。"
        }
      ],
      "idea": "第（1）问利用两个正方形共顶点 $C$ 证明 $\\triangle DCG\\cong\\triangle BCE$（SAS）得 $DG=BE$；第（2）问照同样思路把全等改为相似 $\\triangle DCG\\sim\\triangle BCE$，得出 $DG=\\dfrac{2}{3}BE$；第（3）问先化成 $\\dfrac{3}{2}(BG+DG)$，再过点 $G$ 向 $BC$ 延长线作垂线，由相似证明点 $G$ 在距 $CD$ 右侧 $\\dfrac{8}{3}$ 的定直线 $l$ 上运动，最后作点 $D$ 关于 $l$ 的对称点 $D'$，用勾股定理求 $BD'$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle DCG\\cong\\triangle BCE$，得出 $DG=BE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 和四边形 $CEFG$ 都是正方形",
            "$\\therefore CD=CB$，$CG=CE$，$\\angle BCD=\\angle ECG=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because\\angle BCE+\\angle DCE=\\angle BCD=90^\\circ$，$\\angle DCG+\\angle DCE=\\angle ECG=90^\\circ$",
            "$\\therefore\\angle DCG=\\angle BCE$（同角的余角相等）",
            "在 $\\triangle DCG$ 和 $\\triangle BCE$ 中：$CD=CB$，$\\angle DCG=\\angle BCE$，$CG=CE$",
            "$\\therefore\\triangle DCG\\cong\\triangle BCE$（SAS）",
            "$\\therefore DG=BE$（全等三角形的对应边相等）"
          ],
          "why": "$DG$ 和 $BE$ 分别在以公共顶点 $C$ 为顶点的两个三角形里，两个正方形给出的相等邻边和直角正好满足 SAS。"
        },
        {
          "title": "（2）类比证明 $\\triangle DCG\\sim\\triangle BCE$，得出数量关系",
          "work": [
            "线段 $DG$ 与 $BE$ 的数量关系是：$DG=\\dfrac{2}{3}BE$（或 $BE=\\dfrac{3}{2}DG$）",
            "理由如下：",
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=4$，$BC=6$",
            "$\\therefore CD=AB=4$，$CB=6$，$\\angle BCD=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\therefore\\dfrac{CD}{CB}=\\dfrac{4}{6}=\\dfrac{2}{3}$",
            "$\\because$ 四边形 $CEFG$ 是矩形，且 $CG:CE=2:3$",
            "$\\therefore\\angle ECG=90^\\circ$，$\\dfrac{CG}{CE}=\\dfrac{2}{3}$",
            "$\\therefore\\dfrac{CD}{CB}=\\dfrac{CG}{CE}=\\dfrac{2}{3}$",
            "$\\because\\angle BCE+\\angle DCE=\\angle BCD=90^\\circ$，$\\angle DCG+\\angle DCE=\\angle ECG=90^\\circ$",
            "$\\therefore\\angle DCG=\\angle BCE$（同角的余角相等，第一幅图中绿色角弧）",
            "$\\therefore\\triangle DCG\\sim\\triangle BCE$（两边成比例且夹角相等的两个三角形相似，第一幅图中蓝色与红色阴影三角形）",
            "$\\therefore\\dfrac{DG}{BE}=\\dfrac{CD}{CB}=\\dfrac{2}{3}$（相似三角形的对应边成比例）",
            "$\\therefore DG=\\dfrac{2}{3}BE$"
          ],
          "why": "两个矩形的宽与长之比都是 $2:3$，把第（1）问中“两边相等”换成“两边成比例”，全等就自然升级成相似。"
        },
        {
          "title": "（3）确定点 $G$ 的运动直线 $l$",
          "work": [
            "由第（2）问得 $DG=\\dfrac{2}{3}BE$，所以 $\\dfrac{3}{2}BG+BE=\\dfrac{3}{2}\\left(BG+\\dfrac{2}{3}BE\\right)=\\dfrac{3}{2}(BG+DG)$",
            "过点 $G$ 作 $GH\\perp BC$ 的延长线于点 $H$（第二幅图中绿色虚线）",
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle CDE=90^\\circ$，$\\angle DCH=180^\\circ-\\angle BCD=90^\\circ$（矩形的四个角都是直角，邻补角互补）",
            "$\\because\\angle DCE+\\angle DCG=\\angle ECG=90^\\circ$，$\\angle HCG+\\angle DCG=\\angle DCH=90^\\circ$",
            "$\\therefore\\angle HCG=\\angle DCE$（同角的余角相等）",
            "又 $\\angle CHG=\\angle CDE=90^\\circ$",
            "$\\therefore\\triangle CHG\\sim\\triangle CDE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CH}{CD}=\\dfrac{HG}{DE}=\\dfrac{CG}{CE}=\\dfrac{2}{3}$（相似三角形的对应边成比例）",
            "$\\therefore CH=\\dfrac{2}{3}CD=\\dfrac{2}{3}\\times4=\\dfrac{8}{3}$（定值），$HG=\\dfrac{2}{3}DE$",
            "$\\therefore$ 点 $H$ 是 $BC$ 延长线上的定点，点 $G$ 始终在过点 $H$ 且垂直于 $BC$ 的定直线 $l$（第二幅图中竖直绿色虚线）上运动",
            "$\\because$ 点 $E$ 在线段 $AD$ 上运动，$0\\le DE\\le6$，$\\therefore 0\\le HG\\le4$，即点 $G$ 运动在直线 $l$ 上高度从 $0$ 到 $4$ 的线段 $HM$ 上（其中 $M$ 是直线 $l$ 与 $AD$ 延长线的交点）"
          ],
          "why": "要把 $BG+DG$ 求最小值，必须先弄清动点 $G$ 在哪条线上运动；向 $BC$ 延长线作垂线，构造“一线三垂直”相似，就能发现 $CH$ 是不变的定值。"
        },
        {
          "title": "（3）作对称点求 $BG+DG$ 的最小值，再求原式最小值",
          "work": [
            "设直线 $l$ 与 $AD$ 的延长线交于点 $M$，因为 $AD\\parallel BC$ 且 $l\\perp BC$，所以 $AD\\perp l$，$DM=CH=\\dfrac{8}{3}$",
            "作点 $D$ 关于直线 $l$ 的对称点 $D'$（在 $AD$ 的延长线上），则 $MD'=DM=\\dfrac{8}{3}$（图中蓝色单刻度），$DD'=2\\times\\dfrac{8}{3}=\\dfrac{16}{3}$",
            "由轴对称的性质，对直线 $l$ 上任意一点 $G$ 都有 $DG=D'G$（图中蓝色双刻度）",
            "$\\therefore BG+DG=BG+D'G\\ge BD'$（两点之间线段最短，当点 $B$、$G$、$D'$ 共线时取等号）",
            "连接 $BD'$（第二幅图中红色虚线）交直线 $l$ 于点 $G$，因为点 $B$ 高度为 $0$、点 $D'$ 高度为 $4$，交点 $G$ 恰好在线段 $HM$ 上，所以等号可以取到",
            "在 $\\mathrm{Rt}\\triangle BAD'$（第二幅图中橙色阴影）中，$\\angle BAD'=90^\\circ$，$AB=4$，$AD'=AD+DD'=6+\\dfrac{16}{3}=\\dfrac{34}{3}$",
            "$\\therefore BD'=\\sqrt{AB^2+AD'^2}=\\sqrt{4^2+\\left(\\dfrac{34}{3}\\right)^2}=\\sqrt{16+\\dfrac{1156}{9}}=\\sqrt{\\dfrac{144+1156}{9}}=\\sqrt{\\dfrac{1300}{9}}=\\dfrac{10\\sqrt{13}}{3}$（勾股定理）",
            "$\\therefore BG+DG$ 的最小值为 $\\dfrac{10\\sqrt{13}}{3}$",
            "$\\therefore\\dfrac{3}{2}BG+BE=\\dfrac{3}{2}(BG+DG)$ 的最小值为 $\\dfrac{3}{2}\\times\\dfrac{10\\sqrt{13}}{3}=5\\sqrt{13}$"
          ],
          "why": "定点 $B$ 和 $D$ 都在动点直线 $l$ 的左侧，把点 $D$ 对称翻折到 $l$ 右侧的 $D'$ 后，折线 $BG+DG$ 就拉直成了线段 $BD'$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore\\dfrac{3}{2}BG+BE=\\dfrac{3}{2}(BG+DG)$ 的最小值为 $\\dfrac{3}{2}\\times\\dfrac{10\\sqrt{13}}{3}=5\\sqrt{13}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 346.59\"><polygon points=\"54.23,292.36 269.09,292.36 118.69,149.12\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"269.09,149.12 269.09,292.36 364.58,192.1\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"54.23,149.12 54.23,292.36 269.09,292.36 269.09,149.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"269.09,292.36 118.69,149.12 214.18,48.86 364.58,192.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.23\" y1=\"292.36\" x2=\"118.69\" y2=\"149.12\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269.09\" y1=\"149.12\" x2=\"364.58\" y2=\"192.1\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M247.09,292.36 A22,22 0 0,1 253.15,277.19\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M269.09,270.36 A22,22 0 0,1 284.26,276.43\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"54.23\" cy=\"149.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.23\" y=\"153.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.23\" cy=\"292.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.23\" y=\"308.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"269.09\" cy=\"292.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.09\" y=\"311.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"269.09\" cy=\"149.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"274.09\" y=\"143.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"118.69\" cy=\"149.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.69\" y=\"140.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"214.18\" cy=\"48.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"210.18\" y=\"39.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"364.58\" cy=\"192.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.58\" y=\"196.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text></svg>",
          "caption": "第（2）问：证明 $\\triangle DCG\\sim\\triangle BCE$，得出 $DG=\\dfrac{2}{3}BE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle BCE$ 与对应边 $BE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle DCG$ 与对应边 $DG$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的夹角：$\\angle BCE=\\angle DCG$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 242\"><polygon points=\"48.8,190.23 48.8,71.13 386.24,71.13\" fill=\"#f59e0b\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"48.8,71.13 48.8,190.23 227.44,190.23 227.44,71.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"227.44\" y1=\"190.23\" x2=\"306.84\" y2=\"190.23\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"227.44\" y1=\"71.13\" x2=\"386.24\" y2=\"71.13\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306.84\" y1=\"203.62\" x2=\"306.84\" y2=\"36.89\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"227.44\" y1=\"190.23\" x2=\"90.83\" y2=\"71.13\" stroke=\"#9ca3af\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"227.44\" y1=\"190.23\" x2=\"306.84\" y2=\"99.15\" stroke=\"#9ca3af\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.8\" y1=\"190.23\" x2=\"386.24\" y2=\"71.13\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"227.44\" y1=\"71.13\" x2=\"306.84\" y2=\"99.15\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"267.14\" y1=\"66.13\" x2=\"267.14\" y2=\"76.13\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"346.54\" y1=\"66.13\" x2=\"346.54\" y2=\"76.13\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"266.92\" y1=\"79.76\" x2=\"263.59\" y2=\"89.19\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"270.69\" y1=\"81.09\" x2=\"267.36\" y2=\"90.52\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"342.99\" y1=\"81.09\" x2=\"346.32\" y2=\"90.52\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"346.76\" y1=\"79.76\" x2=\"350.09\" y2=\"89.19\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><polyline points=\"298.84,190.23 298.84,182.23 306.84,182.23\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"298.84,71.13 298.84,79.13 306.84,79.13\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"48.8,80.13 57.8,80.13 57.8,71.13\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"48.8\" cy=\"71.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.8\" y=\"67.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"48.8\" cy=\"190.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.8\" y=\"206.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"227.44\" cy=\"190.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"223.44\" y=\"209.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"227.44\" cy=\"71.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.44\" y=\"61.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"90.83\" cy=\"71.13\" r=\"2.4\" fill=\"#9ca3af\"/><text x=\"85.83\" y=\"61.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#9ca3af\">E</text><circle cx=\"306.84\" cy=\"190.23\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"312.84\" y=\"206.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><circle cx=\"306.84\" cy=\"71.13\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"287.84\" y=\"63.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><circle cx=\"386.24\" cy=\"71.13\" r=\"3\" fill=\"#2563eb\"/><text x=\"392.24\" y=\"67.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D'</text><circle cx=\"306.84\" cy=\"99.15\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"314.84\" y=\"115.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"312.84\" y=\"38.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\">l</text></svg>",
          "caption": "第（3）问：确定点 $G$ 的运动直线 $l$，作点 $D$ 关于 $l$ 的对称点 $D'$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "点 $G$ 所在的定直线 $l$（距 $CD$ 右侧 $\\dfrac{8}{3}$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称点 $D'$ 与等长线段 $DG=D'G$、$DM=MD'=\\dfrac{8}{3}$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "线段 $BD'$，与直线 $l$ 的交点 $G$ 使 $BG+DG$ 最小"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "用于勾股定理求 $BD'$ 的 $\\mathrm{Rt}\\triangle BAD'$"
            }
          ]
        }
      ],
      "check": "验证取等号时点 $E$ 确实在线段 $AD$ 上：点 $B$ 到 $l$ 的水平距离是 $6+\\dfrac{8}{3}=\\dfrac{26}{3}$，到 $D'$ 的水平距离是 $\\dfrac{34}{3}$，由相似得交点 $G$ 的高度 $HG=4\\times\\dfrac{26/3}{34/3}=\\dfrac{52}{17}$，对应 $DE=\\dfrac{3}{2}HG=\\dfrac{78}{17}\\approx4.59$，满足 $0<\\dfrac{78}{17}<6$，确实在线段 $AD$ 上。",
      "pitfalls": [
        "第（3）问直接把 $BG+DG$ 的最小值误当成 $BD=\\sqrt{4^2+6^2}=2\\sqrt{13}$，没有发现点 $G$ 始终在直线 $CD$ 的右侧、不可能落在线段 $BD$ 上。",
        "算出 $BG+DG$ 的最小值 $\\dfrac{10\\sqrt{13}}{3}$ 后，忘记最后还要乘外面的系数 $\\dfrac{3}{2}$。"
      ],
      "summary": "带系数的两条动线段之和求最小值：先提取系数用前一问的相似把系数消掉转化成 $BG+DG$，再找动点所在定直线，最后作对称点用勾股定理求直连线段长。"
    }
  }
};
