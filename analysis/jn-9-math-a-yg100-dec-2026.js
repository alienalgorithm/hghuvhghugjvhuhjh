/* 2026年12月济南市槐荫区阳光100中学九年级上学期学力调研数学试题 · 逐题精讲 */
(function () {
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yg100-dec-2026"] = { q: {
  "1": {
    "answer": "C",
    "knowledge": [
      {
        "name": "分式的拆项与比例性质",
        "content": "分子是两项之和、分母是单项时，可以拆成两个分式相加：$\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{a}{b}+1$（$b\\neq 0$）。"
      }
    ],
    "keys": [
      {
        "q": "$\\dfrac{a}{b}=\\dfrac{3}{5}\\,(b\\neq 0)$",
        "m": "已知 $a$ 与 $b$ 的比是 $\\dfrac{3}{5}$，只要把所求式子凑出 $\\dfrac{a}{b}$ 就能直接代入。",
        "at": [
          [
            1,
            "$\\therefore \\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{a}{b}+1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\dfrac{a+b}{b}$ 的值为",
        "m": "把分子拆开除以 $b$，化成含 $\\dfrac{a}{b}$ 的式子再算。"
      }
    ],
    "idea": "把 $\\dfrac{a+b}{b}$ 拆成 $\\dfrac{a}{b}+1$，直接代入 $\\dfrac{a}{b}=\\dfrac{3}{5}$ 计算。",
    "steps": [
      {
        "title": "拆开分式再代入",
        "work": [
          "$\\because b\\neq 0$",
          "$\\therefore \\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{a}{b}+1$（分式拆项）",
          "把 $\\dfrac{a}{b}=\\dfrac{3}{5}$ 代入，得 $\\dfrac{a+b}{b}=\\dfrac{3}{5}+1=\\dfrac{8}{5}$"
        ],
        "why": "所求式子分母是 $b$，分子里的 $b$ 除以 $b$ 正好得 $1$，剩下的恰好是已知的 $\\dfrac{a}{b}$。"
      }
    ],
    "end": [
      1,
      "$\\dfrac{a+b}{b}=\\dfrac{3}{5}+1=\\dfrac{8}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $\\dfrac{a}{b}$ 的值直接当成了答案，漏加了 $\\dfrac{b}{b}=1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "分子与分母算颠倒，求成了 $\\dfrac{b}{a}$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "拆项代入得到 $\\dfrac{3}{5}+1=\\dfrac{8}{5}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把结果求成了倒数 $\\dfrac{b}{a+b}=\\dfrac{5}{8}$。"
      }
    ],
    "check": "也可设 $a=3k, b=5k\\,(k\\neq 0)$，代入得 $\\dfrac{3k+5k}{5k}=\\dfrac{8k}{5k}=\\dfrac{8}{5}$，结果一致。",
    "summary": "已知 $\\dfrac{a}{b}$ 求分式的值，能拆项直接拆项，不能直接拆的就设 $a=3k, b=5k$ 代入消去 $k$。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "锐角正弦的定义",
        "content": "在直角三角形中，锐角 $A$ 的正弦等于 $\\angle A$ 的对边与斜边的比：$\\sin A=\\dfrac{\\angle A\\text{ 的对边}}{\\text{斜边}}$。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$",
        "m": "直角是 $\\angle C$，它正对的边 $AB$ 是斜边。",
        "at": [
          [
            1,
            "斜边是 $AB=5$"
          ]
        ]
      },
      {
        "q": "$AB=5$",
        "m": "给出斜边长度为 $5$。",
        "at": [
          [
            1,
            "斜边是 $AB=5$"
          ]
        ]
      },
      {
        "q": "$BC=3$",
        "m": "$BC$ 是 $\\angle A$ 正对的边（对边），长度为 $3$。",
        "at": [
          [
            1,
            "$\\angle A$ 的对边是 $BC=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\sin A$ 的值为",
        "m": "用 $\\angle A$ 的对边除以斜边。"
      }
    ],
    "idea": "先认清直角 $\\angle C$ 对应的斜边 $AB$ 和 $\\angle A$ 的对边 $BC$，再代入正弦定义。",
    "steps": [
      {
        "title": "按正弦定义直接求比值",
        "work": [
          "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，斜边是 $AB=5$，$\\angle A$ 的对边是 $BC=3$",
          "$\\therefore \\sin A=\\dfrac{BC}{AB}=\\dfrac{3}{5}$（锐角正弦的定义）"
        ],
        "why": "求 $\\sin A$ 只需要 $\\angle A$ 的对边和斜边，题目两个数都已直接给出。"
      }
    ],
    "end": [
      1,
      "$\\therefore \\sin A=\\dfrac{BC}{AB}=\\dfrac{3}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$\\dfrac{3}{4}$ 是 $\\tan A=\\dfrac{BC}{AC}$ 的值（用勾股定理算出 $AC=4$），不是 $\\sin A$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "对边 $BC=3$ 比斜边 $AB=5$，得 $\\sin A=\\dfrac{3}{5}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$\\dfrac{4}{5}$ 是 $\\cos A=\\dfrac{AC}{AB}$ 的值，把邻边当成了对边。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把斜边与邻边写反了，且锐角正弦的值一定小于 $1$。"
      }
    ],
    "summary": "算三角函数先找直角定斜边，再看清所求锐角的对边与邻边。"
  },
  "3": {
    "answer": "D",
    "knowledge": [
      {
        "name": "菱形、矩形、正方形的性质对比",
        "content": "平行四边形对角线互相平分；矩形在此基础上增加“对角线相等、四个角是直角”；菱形增加“对角线互相垂直、四条边相等”；正方形同时具备矩形和菱形的全部性质。"
      }
    ],
    "keys": [
      {
        "q": "特殊平行四边形的性质说法正确的是",
        "m": "注意每句话里的“一定”，只要有反例就错。",
        "at": [
          [
            "D",
            "同时具备矩形和菱形的全部性质"
          ]
        ]
      }
    ],
    "idea": "把菱形、矩形、正方形各自独有的性质对号入座，找出没有反例的那一项。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "菱形的对角线一定互相垂直且平分，但**不一定相等**（拉扁的菱形一长一短，只有正方形才相等）。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "矩形的对角线一定相等且互相平分，但**不一定互相垂直**（细长矩形的两条对角线夹角不是 $90^\\circ$）。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "菱形的对角相等、邻角互补，但四个角**不一定相等**（如内角为 $60^\\circ, 120^\\circ, 60^\\circ, 120^\\circ$ 的菱形）。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "正方形既是特殊的矩形又是特殊的菱形，同时具备矩形和菱形的全部性质，所以对角线一定互相垂直、平分且相等。"
      }
    ],
    "pitfalls": [
      "容易把矩形的“对角线相等”和菱形的“对角线垂直”张冠李戴，画一个很扁的菱形和一个很细长的矩形就能一眼分清。"
    ],
    "summary": "矩形抓“角直、线等”，菱形抓“边等、线垂”，正方形两者全占。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一元二次方程根的判别式",
        "content": "对于一元二次方程 $ax^2+bx+c=0\\,(a\\neq 0)$，判别式 $\\Delta=b^2-4ac$。$\\Delta>0$ 有两个不相等的实数根；$\\Delta=0$ 有两个相等的实数根；$\\Delta\\ge 0$ 有实数根；$\\Delta<0$ 没有实数根。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-4x-m=0$",
        "m": "读出系数 $a=1$，$b=-4$，$c=-m$（注意 $c$ 前面的负号）。",
        "at": [
          [
            1,
            "$a=1$，$b=-4$，$c=-m$"
          ]
        ]
      },
      {
        "q": "有实数根",
        "m": "包括“两个不等实根”和“两个相等实根”，所以判别式 $\\Delta\\ge 0$（必须带等号）。",
        "at": [
          [
            1,
            "$\\therefore \\Delta=b^2-4ac\\ge 0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "实数 $m$ 的取值范围是",
        "m": "解关于 $m$ 的一元一次不等式。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore m\\ge -4$"
    ],
    "idea": "找出系数 $a, b, c$，由“有实数根”列不等式 $\\Delta\\ge 0$，解出 $m$ 的范围。",
    "steps": [
      {
        "title": "列出判别式不等式",
        "work": [
          "方程 $x^2-4x-m=0$ 中，$a=1$，$b=-4$，$c=-m$",
          "$\\because$ 方程有实数根",
          "$\\therefore \\Delta=b^2-4ac\\ge 0$（一元二次方程有实数根的条件）",
          "代入得 $(-4)^2-4\\times1\\times(-m)\\ge 0$",
          "化简得 $16+4m\\ge 0$"
        ],
        "why": "$-4\\times1\\times(-m)=+4m$，负负得正千万不要漏掉负号。"
      },
      {
        "title": "解不等式",
        "work": [
          "移项得 $4m\\ge -16$",
          "系数化为 $1$（两边同除以正数 $4$，不等号方向不变）：",
          "$\\therefore m\\ge -4$"
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把常数项 $c=-m$ 误写成 $+m$，算成 $16-4m\\ge 0$ 就会得到 $m\\le 4$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "既漏了 $c$ 的负号，又把“有实数根”错当成 $\\Delta>0$（丢了等号）。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $16+4m\\ge 0$ 解得 $m\\ge -4$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "漏掉了 $\\Delta=0$（两个相等实数根）的情况，少了等号。"
      }
    ],
    "pitfalls": [
      "“有实数根”对应 $\\Delta\\ge 0$（含等号），“有两个不相等的实数根”才对应 $\\Delta>0$。"
    ],
    "summary": "判断方程有无实根先写全 $a, b, c$（带符号），再看清要不要带等号。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "反比例函数点的坐标与增减性",
        "content": "点 $(x, y)$ 在 $y=\\dfrac{k}{x}$ 上时满足 $y=\\dfrac{k}{x}$。当 $k>0$ 时，图象在第一、三象限，在每个象限内 $y$ 随 $x$ 的增大而减小（第一象限的 $y$ 全为正，第三象限的 $y$ 全为负）。"
      }
    ],
    "keys": [
      {
        "q": "点 $(-4, y_1)$、$(-2, y_2)$、$(3, y_3)$",
        "m": "三个横坐标都给成了具体数字，可以直接代入算出 $y_1, y_2, y_3$ 的确切值。",
        "at": [
          [
            1,
            "$\\therefore y_1=\\dfrac{12}{-4}=-3$"
          ]
        ]
      },
      {
        "q": "$y=\\dfrac{12}{x}$",
        "m": "用 $12$ 分别除以 $-4$、$-2$、$3$ 即可比较大小。",
        "at": [
          [
            1,
            "$y_3=\\dfrac{12}{3}=4$"
          ]
        ]
      }
    ],
    "idea": "三个点的横坐标都是具体数字，直接代入解析式算出 $y_1, y_2, y_3$ 再比大小，最稳且不会跨象限出错。",
    "steps": [
      {
        "title": "直接代入求出三个纵坐标",
        "work": [
          "$\\because$ 三个点都在 $y=\\dfrac{12}{x}$ 的图象上",
          "$\\therefore y_1=\\dfrac{12}{-4}=-3$，$y_2=\\dfrac{12}{-2}=-6$，$y_3=\\dfrac{12}{3}=4$",
          "$\\because 4>-3>-6$",
          "$\\therefore y_3>y_1>y_2$"
        ],
        "why": "直接算具体数值可以避免“跨象限乱用增减性”的错误。"
      }
    ],
    "end": [
      1,
      "$\\therefore y_3>y_1>y_2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把两个负数比反了：$-3>-6$，所以 $y_1>y_2$，不是 $y_2>y_1$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "由 $4>-3>-6$ 得 $y_3>y_1>y_2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "误把反比例函数当成全局递减，忽略了 $x=3$ 在第一象限（$y_3>0$）而 $x=-4, -2$ 在第三象限（$y_1, y_2<0$）。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把正数 $y_3=4$ 排到了最小，违背正数大于负数。"
      }
    ],
    "pitfalls": [
      "反比例函数的增减性只能在**同一象限内**使用，横坐标有正有负时千万不要直接按横坐标大小排顺序。"
    ],
    "summary": "比较反比例函数上已知横坐标的点，直接代入算出纵坐标最稳妥。"
  },
  "6": {
    "answer": "B",
    "knowledge": [
      {
        "name": "圆内接四边形的性质",
        "content": "如果四边形的四个顶点都在同一个圆上，叫做圆内接四边形。圆内接四边形的对角互补，即相对的两个内角之和等于 $180^\\circ$。"
      }
    ],
    "keys": [
      {
        "q": "$A$，$B$，$C$，$D$ 是 $\\odot O$ 上的四点",
        "m": "四边形 $ABCD$ 是 $\\odot O$ 的内接四边形，对角 $\\angle B$ 与 $\\angle D$ 互补。",
        "at": [
          [
            1,
            "$\\therefore \\angle B+\\angle D=180^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle D=70^\\circ$",
        "m": "用 $180^\\circ$ 减去 $70^\\circ$ 即得 $\\angle B$。",
        "at": [
          [
            1,
            "$\\therefore \\angle B=180^\\circ-70^\\circ=110^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle B$ 的度数为",
        "m": "求出 $\\angle D$ 的补角。"
      }
    ],
    "idea": "由四个顶点都在圆上判断四边形 $ABCD$ 是圆内接四边形，用对角互补直接求 $\\angle B$。",
    "steps": [
      {
        "title": "利用圆内接四边形对角互补求解",
        "work": [
          "$\\because$ 点 $A, B, C, D$ 都在 $\\odot O$ 上，即四边形 $ABCD$ 是 $\\odot O$ 的内接四边形",
          "$\\therefore \\angle B+\\angle D=180^\\circ$（圆内接四边形的对角互补）",
          "$\\because \\angle D=70^\\circ$",
          "$\\therefore \\angle B=180^\\circ-70^\\circ=110^\\circ$"
        ]
      }
    ],
    "end": [
      1,
      "$\\therefore \\angle B=180^\\circ-70^\\circ=110^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "计算 $180^\\circ-70^\\circ$ 算错成了 $100^\\circ$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "由对角互补得 $180^\\circ-70^\\circ=110^\\circ$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把圆内接四边形的对角误记成“相等”而不是“互补”。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$109^\\circ$ 与 $70^\\circ$ 之和为 $179^\\circ$，不互补。"
      }
    ],
    "summary": "四个顶点都在圆上，立刻想到“圆内接四边形对角互补”。"
  },
  "7": {
    "answer": "A",
    "knowledge": [
      {
        "name": "抛物线的平移规律",
        "content": "把 $y=a(x-h)^2+k$ 左右平移改括号里的 $x$（左加右减），上下平移改括号外的常数（上加下减），二次项系数 $a$ 保持不变。"
      }
    ],
    "keys": [
      {
        "q": "抛物线 $y=3x^2$",
        "m": "原顶点是 $(0,0)$，二次项系数 $a=3$ 平移前后不变。",
        "at": [
          [
            1,
            "$y=3(x+2)^2$"
          ]
        ]
      },
      {
        "q": "向左平移 $2$ 个单位长度",
        "m": "在括号里把 $x$ 换成 $x+2$（左加右减）。",
        "at": [
          [
            1,
            "$y=3(x+2)^2$"
          ]
        ]
      },
      {
        "q": "向下平移 $5$ 个单位长度",
        "m": "在式子最后减去 $5$（上加下减）。",
        "at": [
          [
            1,
            "$y=3(x+2)^2-5$"
          ]
        ]
      }
    ],
    "idea": "按“左加右减、上加下减”依次改写 $x$ 和常数项，也可直接看顶点 $(0,0)\\to(-2,-5)$ 写顶点式。",
    "steps": [
      {
        "title": "按平移规律分两步改写",
        "work": [
          "将 $y=3x^2$ 向左平移 $2$ 个单位长度，把 $x$ 换成 $x+2$，得 $y=3(x+2)^2$",
          "再向下平移 $5$ 个单位长度，在等号右边减 $5$，得 $y=3(x+2)^2-5$"
        ],
        "why": "也可以看顶点：原顶点 $(0,0)$ 向左移 $2$、向下移 $5$ 变成 $(-2,-5)$，代入顶点式 $y=3(x-h)^2+k$ 同样得 $y=3(x+2)^2-5$。"
      }
    ],
    "end": [
      1,
      "$y=3(x+2)^2-5$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "顶点移至 $(-2,-5)$，解析式为 $y=3(x+2)^2-5$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把左右平移的 $2$ 和上下平移的 $5$ 填反了位置，且上下方向也错。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "左右方向和上下方向全写反了（写成了右移 $2$、上移 $5$）。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把向下平移 $5$ 个单位错写成了 $+5$。"
      }
    ],
    "summary": "怕背错“左加右减”时，直接移顶点 $(0,0)\\to(-2,-5)$ 再代顶点式 $y=a(x-h)^2+k$，绝对不出错。"
  },
  "8": {
    "answer": "A",
    "knowledge": [
      {
        "name": "一次函数与反比例函数图像和系数的关系",
        "content": "反比例函数 $y=\\dfrac{k}{x}$：$k>0$ 在第一、三象限，$k<0$ 在第二、四象限。一次函数 $y=kx+k$：斜率是 $k$，$y$ 轴截距也是 $k$，故 $k>0$ 过一、二、三象限，$k<0$ 过二、三、四象限。"
      }
    ],
    "keys": [
      {
        "q": "一次函数 $y=kx+k\\,(k\\neq 0)$",
        "m": "斜率 $k$ 和 $y$ 轴截距 $k$ 符号相同：若上升必交 $y$ 轴正半轴，若下降必交 $y$ 轴负半轴。",
        "at": [
          [
            1,
            "$y=kx+k$ 经过第一、二、三象限"
          ],
          [
            2,
            "$y=kx+k$ 经过第二、三、四象限"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\dfrac{k}{x}\\,(k\\neq 0)$",
        "m": "与一次函数用的是同一个 $k$，两个图像推出的 $k$ 的正负必须一致。",
        "at": [
          [
            1,
            "反比例函数 $y=\\dfrac{k}{x}$ 的图象在第一、三象限"
          ],
          [
            2,
            "反比例函数 $y=\\dfrac{k}{x}$ 的图象在第二、四象限"
          ]
        ]
      }
    ],
    "crux": 1,
    "idea": "按 $k>0$ 和 $k<0$ 分两种情况，写出两个函数各自经过的象限，再对照四个选项排除矛盾的图。",
    "steps": [
      {
        "title": "情况一：当 $k>0$ 时",
        "work": [
          "反比例函数 $y=\\dfrac{k}{x}$ 的图象在第一、三象限",
          "一次函数 $y=kx+k$ 斜率 $k>0$（左低右高）且与 $y$ 轴交于 $(0, k)$（正半轴），故 $y=kx+k$ 经过第一、二、三象限",
          "对照四幅图，选项 A 与此完全一致"
        ]
      },
      {
        "title": "情况二：当 $k<0$ 时",
        "work": [
          "反比例函数 $y=\\dfrac{k}{x}$ 的图象在第二、四象限",
          "一次函数 $y=kx+k$ 斜率 $k<0$（左高右低）且与 $y$ 轴交于 $(0, k)$（负半轴），故 $y=kx+k$ 经过第二、三、四象限",
          "四个选项中没有符合这一情况的图像"
        ],
        "why": "也可以看出直线 $y=kx+k=k(x+1)$ 恒过定点 $(-1,0)$，直接检查直线过不过 $x$ 轴负半轴上的 $(-1,0)$ 就能秒排 B、C、D。"
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "双曲线在第一、三象限（$k>0$），直线过第一、二、三象限（$k>0$），两者一致。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "双曲线在第一、三象限说明 $k>0$，但直线下降（$k<0$），自相矛盾。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "双曲线在第二、四象限说明 $k<0$，但直线交 $y$ 轴正半轴（$k>0$），自相矛盾。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "直线上升说明 $k>0$，但直线交 $y$ 轴负半轴（$k<0$），直线自身就矛盾。"
      }
    ],
    "summary": "同参函数共存图，按 $k>0$ 和 $k<0$ 两种情况画草图，分别比对斜率、截距和象限是否全部一致。"
  },
  "9": {
    "answer": "C",
    "knowledge": [
      {
        "name": "相似三角形的性质",
        "content": "相似三角形的对应边成比例（比例等于相似比），面积之比等于相似比的平方。写对应边时严格按照相似记号里字母的先后顺序一一对应。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle OAB\\sim\\triangle OCD$",
        "m": "顶点按顺序对应：$O\\leftrightarrow O$，$A\\leftrightarrow C$，$B\\leftrightarrow D$，对应边是 $OA\\leftrightarrow OC$、$OB\\leftrightarrow OD$、$AB\\leftrightarrow CD$。",
        "at": [
          [
            1,
            "$\\therefore \\dfrac{OA}{OC}=\\dfrac{OB}{OD}=\\dfrac{AB}{CD}=\\dfrac{3}{2}$"
          ]
        ]
      },
      {
        "q": "$OA:OC=3:2$",
        "m": "$\\triangle OAB$ 与 $\\triangle OCD$ 的相似比是 $3:2$。",
        "at": [
          [
            1,
            "$\\therefore \\dfrac{OA}{OC}=\\dfrac{OB}{OD}=\\dfrac{AB}{CD}=\\dfrac{3}{2}$"
          ],
          [
            2,
            "$\\dfrac{S_1}{S_2}=\\left(\\dfrac{OA}{OC}\\right)^2=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$"
          ]
        ]
      }
    ],
    "crux": 1,
    "end": [
      1,
      "$\\therefore \\dfrac{OD}{OB}=\\dfrac{2}{3}$"
    ],
    "idea": "先按字母顺序写出三组对应边的比和面积比，再对照四个选项逐一核对。",
    "steps": [
      {
        "title": "按字母对应顺序写出边的比",
        "work": [
          "$\\because \\triangle OAB\\sim\\triangle OCD$ 且 $OA:OC=3:2$",
          "$\\therefore \\dfrac{OA}{OC}=\\dfrac{OB}{OD}=\\dfrac{AB}{CD}=\\dfrac{3}{2}$（相似三角形对应边成比例）",
          "把 $\\dfrac{OB}{OD}=\\dfrac{3}{2}$ 取倒数，得：",
          "$\\therefore \\dfrac{OD}{OB}=\\dfrac{2}{3}$"
        ]
      },
      {
        "title": "写出面积比核对选项 B",
        "work": [
          "$\\dfrac{S_1}{S_2}=\\left(\\dfrac{OA}{OC}\\right)^2=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$（相似三角形面积比等于相似比的平方）"
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$OB$ 对应 $OD$，不对应 $CD$，$\\dfrac{OB}{CD}$ 不是对应边之比，无法确定。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "面积比等于相似比的**平方**，应为 $\\dfrac{9}{4}$，不是 $\\dfrac{3}{2}$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $\\dfrac{OB}{OD}=\\dfrac{3}{2}$ 取倒数得 $\\dfrac{OD}{OB}=\\dfrac{2}{3}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$AB$ 对应 $CD$，不对应 $OD$，$\\dfrac{AB}{OD}$ 不是对应边之比。"
      }
    ],
    "summary": "见 $\\sim$ 记号直接按字母位置配对写边比，别靠眼睛猜哪条边对哪条边；面积比别忘平方。"
  },
  "10": {
    "answer": "B",
    "knowledge": [
      {
        "name": "二次函数顶点式的图像性质",
        "content": "对于 $y=a(x-h)^2+k$：$a>0$ 开口向上，$|a|$ 相同则开口大小相同；对称轴为直线 $x=h$，顶点为 $(h, k)$；当 $a>0$ 时，在对称轴右侧（$x>h$）$y$ 随 $x$ 增大而增大，左侧（$x<h$）随 $x$ 增大而减小。"
      }
    ],
    "keys": [
      {
        "q": "$y=3x^2+1$ 和 $y=3(x-1)^2$",
        "m": "两个函数 $a$ 都是 $3$，但第一个顶点 $(0,1)$、对称轴 $x=0$，第二个顶点 $(1,0)$、对称轴 $x=1$。",
        "at": [
          [
            1,
            "$a=3>0$"
          ],
          [
            2,
            "顶点坐标为 $(0,1)$"
          ],
          [
            3,
            "在 $0<x<1$ 这一段"
          ]
        ]
      }
    ],
    "crux": 2,
    "idea": "把两个函数的 $a$、对称轴、顶点坐标和增减区间并排写出来，逐条检验①～④。",
    "steps": [
      {
        "title": "判断①④（开口方向与开口大小）",
        "work": [
          "两个函数的二次项系数都是 $a=3>0$",
          "$\\therefore$ 开口都向上（①正确），且 $|a|$ 相等，开口大小一样（④正确）"
        ]
      },
      {
        "title": "判断②（对称轴与顶点坐标）",
        "work": [
          "$y=3x^2+1=3(x-0)^2+1$：对称轴是 $y$ 轴（$x=0$），顶点坐标为 $(0,1)$",
          "$y=3(x-1)^2=3(x-1)^2+0$：对称轴是直线 $x=1$，顶点坐标为 $(1,0)$",
          "两者对称轴和顶点都不是题目所说的，故②错误"
        ]
      },
      {
        "title": "判断③（$x>0$ 时的增减性）",
        "work": [
          "$y=3x^2+1$ 对称轴是 $x=0$，当 $x>0$ 时 $y$ 随 $x$ 增大而增大",
          "$y=3(x-1)^2$ 对称轴是 $x=1$，当 $x>1$ 时才随 $x$ 增大而增大，在 $0<x<1$ 这一段反而随 $x$ 增大而减小，故③错误",
          "综上所述，正确的说法有①④，共 $2$ 个"
        ],
        "why": "增减性的分界线是各自的对称轴 $x=h$，不是 $x=0$。"
      }
    ],
    "end": [
      3,
      "共 $2$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "漏掉了①或④其中一条。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "只有①和④正确，共 $2$ 个。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "误判③成立，忘了 $y=3(x-1)^2$ 的对称轴在 $x=1$ 而不是 $x=0$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把两个函数的顶点都误当成了原点 $(0,0)$。"
      }
    ],
    "summary": "比较两个抛物线性质，先各自列出“$a$、对称轴 $x=h$、顶点 $(h,k)$”三要素，就不会被混淆。"
  },
  "11": {
    "answer": "C",
    "knowledge": [
      {
        "name": "反比例函数系数 $k$ 的几何意义",
        "content": "过反比例函数 $y=\\dfrac{k}{x}$ 图象上任意一点 $A$ 作 $x$ 轴的垂线，垂足为 $B$，连接 $AO$，所得直角三角形 $ABO$ 的面积恒等于 $\\dfrac{1}{2}|k|$。结合图象所在象限确定 $k$ 的正负号。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\perp x$ 轴",
        "m": "$AB$ 竖直向下，所以 $AB\\parallel y$ 轴；以 $AB$ 为底、第三个顶点在 $y$ 轴上的三角形面积都相等。",
        "at": [
          [
            1,
            "$\\therefore AB\\parallel y$ 轴"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 的面积为 $5$",
        "m": "把顶点 $C$ 沿着 $y$ 轴滑到原点 $O$，面积不变，得 $S_{\\triangle ABO}=5$。",
        "at": [
          [
            1,
            "$\\therefore S_{\\triangle ABO}=S_{\\triangle ABC}=5$"
          ]
        ]
      },
      {
        "q": "$y=\\dfrac{k}{x}\\,(x<0)$",
        "m": "结合题图，双曲线这一支在第二象限（$x<0, y>0$），所以 $k=xy<0$。",
        "at": [
          [
            2,
            "图象在第二象限，$\\therefore k<0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$k$ 的值是",
        "m": "先算 $|k|$，再按象限定正负号。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore k=-10$"
    ],
    "idea": "连接 $AO$（图中红色虚线），利用平行线间等底等高把 $\\triangle ABC$ 的面积转化成 $\\triangle ABO$ 的面积，再用 $\\dfrac{1}{2}|k|=5$ 和第二象限 $k<0$ 求出 $k$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 218\"><polygon points=\"145.0,38.0 145.0,182.0 235.0,106.4\" fill=\"#64748b\" fill-opacity=\"0.16\"/><polygon points=\"145.0,38.0 145.0,182.0 235.0,182.0\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><line x1=\"20\" y1=\"182\" x2=\"318\" y2=\"182\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M 322 182 l -7 -3.5 v 7 z\" fill=\"#1f2937\"/><line x1=\"235\" y1=\"206\" x2=\"235\" y2=\"16\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M 235 12 l -3.5 7 h 7 z\" fill=\"#1f2937\"/><path d=\"M 26.2 119.9 L 31.6 118.3 L 37.0 116.5 L 42.4 114.7 L 47.8 112.8 L 53.2 110.7 L 58.6 108.5 L 64.0 106.2 L 69.4 103.7 L 74.8 101.1 L 80.2 98.3 L 85.6 95.3 L 91.0 92.0 L 96.4 88.5 L 101.8 84.7 L 107.2 80.6 L 112.6 76.1 L 118.0 71.2 L 123.4 65.9 L 128.8 60.0 L 134.2 53.4 L 139.6 46.2 L 145.0 38.0 L 150.4 28.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"145.0\" y1=\"38.0\" x2=\"145.0\" y2=\"182.0\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"145.0\" y1=\"38.0\" x2=\"235.0\" y2=\"106.4\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"145.0\" y1=\"182.0\" x2=\"235.0\" y2=\"106.4\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"145.0\" y1=\"38.0\" x2=\"235.0\" y2=\"182.0\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><polyline points=\"135.0,182.0 135.0,172.0 145.0,172.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"312\" y=\"198\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"242\" y=\"24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"128.0\" y=\"40.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"140.0\" y=\"200.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"242.0\" y=\"110.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"241.0\" y=\"199.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text></svg>",
        "caption": "连接 $AO$（红色虚线），由 $AB\\parallel y$ 轴将 $S_{\\triangle ABC}$ 等积转化为 $S_{\\triangle ABO}$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "蓝色：公共底边 $AB\\perp x$ 轴，故 $AB\\parallel y$ 轴"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红色虚线 $AO$ 与红底 $\\triangle ABO$：与 $\\triangle ABC$ 同底等高，面积等于 $\\dfrac{1}{2}|k|$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "作辅助线 $AO$，转化三角形面积",
        "work": [
          "连接 $AO$（图中红色虚线）",
          "$\\because AB\\perp x$ 轴，且 $y$ 轴 $\\perp x$ 轴",
          "$\\therefore AB\\parallel y$ 轴（垂直于同一条直线的两条直线平行）",
          "$\\because$ 点 $C$ 和点 $O$ 都在 $y$ 轴上，$\\triangle ABO$ 与 $\\triangle ABC$ 有公共底边 $AB$，且高都等于平行线 $AB$ 与 $y$ 轴之间的距离",
          "$\\therefore S_{\\triangle ABO}=S_{\\triangle ABC}=5$（同底等高的两个三角形面积相等）"
        ],
        "why": "看到点 $C$ 在 $y$ 轴上飘着没给坐标，说明不管 $C$ 在 $y$ 轴哪里面积都一样，立刻连 $AO$ 移到原点 $O$。"
      },
      {
        "title": "由 $k$ 的几何意义求 $k$ 并定符号",
        "work": [
          "$\\because$ 点 $A$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，且 $AB\\perp x$ 轴",
          "$\\therefore S_{\\triangle ABO}=\\dfrac{1}{2}|k|=5$（反比例函数系数 $k$ 的几何意义）",
          "$\\therefore |k|=10$",
          "$\\because$ 由题图可知图象在第二象限，$\\therefore k<0$",
          "$\\therefore k=-10$"
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "算出了 $|k|=10$，但忘了看图像在第二象限（$k<0$），漏掉了负号。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "计算错误，与面积 $5$ 无关。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $\\dfrac{1}{2}|k|=5$ 且 $k<0$，得 $k=-10$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把三角形面积误当成了矩形面积 $|k|=5$，忘了乘 $2$。"
      }
    ],
    "pitfalls": [
      "反比例函数求 $k$ 最常见的两处丢分：一是忘了三角形面积要乘 $2$，二是忘了看象限定负号。"
    ],
    "summary": "平行于坐标轴的底边配上另一坐标轴上的动点，必用“同底等高”把顶点滑到原点 $O$，再套 $\\dfrac{1}{2}|k|$。"
  },
  "12": {
    "answer": "B",
    "knowledge": [
      {
        "name": "平面直角坐标系中两点间的距离公式",
        "content": "点 $P(x_1, y_1)$ 与点 $Q(x_2, y_2)$ 之间距离的平方为 $PQ^2=(x_1-x_2)^2+(y_1-y_2)^2$。"
      },
      {
        "name": "二次函数配方求最值",
        "content": "对于 $y=a(t-h)^2+k$，当 $a>0$ 时，在 $t=h$ 处取得最小值 $k$。"
      }
    ],
    "keys": [
      {
        "q": "$A(3,0)$，$B(9,0)$",
        "m": "两点纵坐标都是 $0$，代入距离平方公式很简洁。",
        "at": [
          [
            1,
            "$AP^2=(t-3)^2+\\left(\\dfrac{\\sqrt{3}}{3}t\\right)^2=t^2-6t+9+\\dfrac{1}{3}t^2$"
          ]
        ]
      },
      {
        "q": "$P$ 是函数 $y=\\dfrac{\\sqrt{3}}{3}x$ 图象上一动点",
        "m": "设 $P$ 的横坐标为 $t$，纵坐标就一定是 $\\dfrac{\\sqrt{3}}{3}t$，把两个变量变成一个变量 $t$。",
        "at": [
          [
            1,
            "设点 $P$ 的坐标为 $\\left(t,\\dfrac{\\sqrt{3}}{3}t\\right)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AP^2+BP^2$ 的最小值为",
        "m": "写成关于 $t$ 的二次函数，配方求出最小值。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$AP^2+BP^2$ 取得最小值 $36$"
    ],
    "idea": "设动点 $P$ 的坐标为 $\\left(t,\\dfrac{\\sqrt{3}}{3}t\\right)$，用两点间距离公式把 $AP^2+BP^2$ 化成关于 $t$ 的二次函数，再配方求最小值。",
    "steps": [
      {
        "title": "用含 $t$ 的式子表示 $AP^2+BP^2$",
        "work": [
          "设点 $P$ 的坐标为 $\\left(t,\\dfrac{\\sqrt{3}}{3}t\\right)$",
          "由两点间距离公式（勾股定理）：",
          "$AP^2=(t-3)^2+\\left(\\dfrac{\\sqrt{3}}{3}t\\right)^2=t^2-6t+9+\\dfrac{1}{3}t^2$",
          "$BP^2=(t-9)^2+\\left(\\dfrac{\\sqrt{3}}{3}t\\right)^2=t^2-18t+81+\\dfrac{1}{3}t^2$",
          "两式相加，合并同类项：",
          "$AP^2+BP^2=\\left(1+\\dfrac{1}{3}+1+\\dfrac{1}{3}\\right)t^2+(-6-18)t+(9+81)=\\dfrac{8}{3}t^2-24t+90$"
        ],
        "why": "因为求的是平方和 $AP^2+BP^2$，没有根号，直接设坐标代距离公式最直白。"
      },
      {
        "title": "配方求二次函数的最小值",
        "work": [
          "提取二次项系数 $\\dfrac{8}{3}$：$AP^2+BP^2=\\dfrac{8}{3}(t^2-9t)+90$",
          "括号内加上并减去一次项系数一半的平方 $\\left(\\dfrac{9}{2}\\right)^2=\\dfrac{81}{4}$：",
          "$AP^2+BP^2=\\dfrac{8}{3}\\left(t-\\dfrac{9}{2}\\right)^2-\\dfrac{8}{3}\\times\\dfrac{81}{4}+90$",
          "计算常数项：$-\\dfrac{8}{3}\\times\\dfrac{81}{4}+90=-54+90=36$",
          "$\\therefore AP^2+BP^2=\\dfrac{8}{3}\\left(t-\\dfrac{9}{2}\\right)^2+36$",
          "$\\because \\dfrac{8}{3}>0$，当 $t=\\dfrac{9}{2}$ 时，$AP^2+BP^2$ 取得最小值 $36$"
        ]
      }
    ],
    "check": "几何验算：取 $AB$ 中点 $M(6,0)$，由中线公式 $AP^2+BP^2=2PM^2+2AM^2=2PM^2+18$。直线 $y=\\dfrac{\\sqrt{3}}{3}x$ 与 $x$ 轴夹角为 $30^\\circ$，点 $M(6,0)$ 到直线的垂线段最短长度 $PM_{\\min}=6\\sin 30^\\circ=3$，故最小值为 $2\\times3^2+18=36$，完全一致。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "配方算常数项或合并 $\\dfrac{2}{3}t^2$ 时计算失误。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "配方得 $\\dfrac{8}{3}\\left(t-\\dfrac{9}{2}\\right)^2+36$，最小值为 $36$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "误把 $t=6$（$AB$ 中点横坐标）直接代入得 $\\dfrac{8}{3}\\times36-144+90=42$，未垂直到直线上。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "计算 $AP^2+BP^2$ 时漏加了一项 $\\dfrac{1}{3}t^2$ 或常数项算错。"
      }
    ],
    "summary": "坐标系里求线段平方和的最值，设动点参数坐标并用距离公式化成二次函数配方即可。"
  },
  "13": {
    "answer": "B",
    "knowledge": [
      {
        "name": "二次函数图象与系数 $a, b, c$ 的关系",
        "content": "开口方向定 $a$；与 $y$ 轴交点定 $c$；对称轴 $x=-\\dfrac{b}{2a}$ 定 $b$ 的符号及 $a, b$ 数量关系；$x=-1, 1, 2$ 对应的函数值分别是 $a-b+c$、$a+b+c$、$4a+2b+c$。"
      }
    ],
    "keys": [
      {
        "q": "开口向下，与 y 轴交于正半轴，对称轴为直线 x=1，x=-1 时图象在 x 轴下方",
        "src": "题图",
        "m": "依次读出 $a<0$，$c>0$，$-\\dfrac{b}{2a}=1$，以及 $x=-1$ 时 $y<0$。",
        "at": [
          [
            1,
            "得 $a<0$"
          ],
          [
            2,
            "$x=-1$ 时"
          ],
          [
            3,
            "$x=2$ 时的点与 $x=0$ 时的点关于 $x=1$ 对称"
          ]
        ]
      },
      {
        "q": "$m\\neq 1$ 的实数",
        "m": "抛物线开口向下且对称轴是 $x=1$，所以 $x=1$ 处取得唯一最大值。",
        "at": [
          [
            4,
            "$x=1$ 时 $y$ 取得最大值"
          ]
        ]
      }
    ],
    "crux": 1,
    "end": [
      4,
      "共 $3$ 个"
    ],
    "idea": "先从图像读出 $a, b, c$ 符号和 $2a+b=0$，再分别代入 $x=-1$、利用对称看 $x=2$、利用顶点最大值检验第⑤条。",
    "steps": [
      {
        "title": "判断④和①（由开口、交点、对称轴定 $a, b, c$）",
        "work": [
          "由题图：抛物线开口向下，得 $a<0$；与 $y$ 轴交于正半轴，得 $c>0$",
          "对称轴为直线 $x=1$，即 $-\\dfrac{b}{2a}=1$",
          "两边同乘 $2a$ 得 $-b=2a$，移项得 $2a+b=0$（④正确）",
          "由 $b=-2a$ 且 $a<0$，得 $b>0$",
          "$\\therefore abc<0$（一负两正相乘得负），故①错误"
        ]
      },
      {
        "title": "判断②（代入 $x=-1$）",
        "work": [
          "由题图可知，当 $x=-1$ 时，抛物线在 $x$ 轴下方，函数值 $y<0$",
          "把 $x=-1$ 代入 $y=ax^2+bx+c$，得 $a-b+c<0$",
          "移项得 $a+c<b$，故②正确"
        ]
      },
      {
        "title": "判断③（用对称性看 $x=2$）",
        "work": [
          "因为对称轴是直线 $x=1$，所以 $x=2$ 时的点与 $x=0$ 时的点关于 $x=1$ 对称，纵坐标相等",
          "把 $x=2$ 代入得 $y=4a+2b+c$；把 $x=0$ 代入得 $y=c>0$",
          "$\\therefore 4a+2b+c=c>0$，故③正确"
        ],
        "why": "也可以用 $2a+b=0$ 直接代换：$4a+2b+c=2(2a+b)+c=0+c=c>0$。"
      },
      {
        "title": "判断⑤（利用顶点的最大值）",
        "work": [
          "抛物线开口向下，对称轴为 $x=1$，所以 $x=1$ 时 $y$ 取得最大值 $a+b+c$",
          "当 $m\\neq 1$ 时，$am^2+bm+c<a+b+c$",
          "两边同时减去 $c$，得 $am^2+bm<a+b$，故⑤错误",
          "综上，正确的结论是②③④，共 $3$ 个"
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "漏选了②③④中的一条（常见是没看出 $x=2$ 与 $x=0$ 对称）。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "②③④三条正确，共 $3$ 个。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把第⑤条不等号方向看反，或误以为 $abc>0$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "五条并未全部正确，①和⑤都是错的。"
      }
    ],
    "summary": "二次函数多结论题口诀：先看 $a, c$ 和对称轴，再代 $-1, 1, 2$ 看高低，含 $m$ 比大小一定用顶点最值。"
  },
  "14": {
    "answer": "$4$",
    "knowledge": [
      {
        "name": "扇形弧长公式",
        "content": "圆心角为 $n^\\circ$、半径为 $r$ 的扇形，弧长 $l=\\dfrac{n\\pi r}{180}$。"
      }
    ],
    "keys": [
      {
        "q": "圆心角为 $135^\\circ$",
        "m": "弧长公式里的 $n=135$。",
        "at": [
          [
            1,
            "$\\dfrac{135\\pi r}{180}=3\\pi$"
          ]
        ]
      },
      {
        "q": "弧长为 $3\\pi\\,\\text{cm}$",
        "m": "弧长公式里的 $l=3\\pi$，代入解方程求 $r$。",
        "at": [
          [
            1,
            "$\\dfrac{135\\pi r}{180}=3\\pi$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "此扇形的半径是",
        "m": "解出半径 $r$ 的数值（横线后已有单位 $\\text{cm}$，只填数字）。"
      }
    ],
    "idea": "把 $n=135$ 和 $l=3\\pi$ 直接代入弧长公式 $l=\\dfrac{n\\pi r}{180}$，解方程求 $r$。",
    "steps": [
      {
        "title": "代入弧长公式解方程",
        "work": [
          "设此扇形的半径为 $r\\,\\text{cm}$",
          "由弧长公式 $l=\\dfrac{n\\pi r}{180}$，代入 $n=135$，$l=3\\pi$：",
          "$\\dfrac{135\\pi r}{180}=3\\pi$",
          "先约分 $\\dfrac{135}{180}=\\dfrac{3}{4}$，并两边同除以 $\\pi$，得 $\\dfrac{3}{4}r=3$",
          "两边同乘 $\\dfrac{4}{3}$，得 $r=4$"
        ]
      }
    ],
    "end": [
      1,
      "$r=4$"
    ],
    "pitfalls": [
      "弧长公式分母是 $180$，不要和扇形面积公式 $\\dfrac{n\\pi r^2}{360}$ 的分母 $360$ 混在一起。"
    ],
    "summary": "记清两个分母：弧长 $\\dfrac{n\\pi r}{180}$，面积 $\\dfrac{n\\pi r^2}{360}$。"
  },
  "15": {
    "answer": "$30$",
    "knowledge": [
      {
        "name": "特殊锐角的三角函数值",
        "content": "$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle A$ 为锐角",
        "m": "$0^\\circ<\\angle A<90^\\circ$，在此范围内余弦值与角度一一对应。",
        "at": [
          [
            1,
            "$\\angle A$ 为锐角"
          ]
        ]
      },
      {
        "q": "$\\cos A=\\dfrac{\\sqrt{3}}{2}$",
        "m": "对照特殊角余弦值表，$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$。",
        "at": [
          [
            1,
            "$\\because \\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$"
          ]
        ]
      }
    ],
    "idea": "直接对照特殊角的余弦值表写出角度（横线后已有“度”字，填 $30$ 即可）。",
    "steps": [
      {
        "title": "由特殊角余弦值直接得出角度",
        "work": [
          "$\\because \\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，且 $\\angle A$ 为锐角",
          "$\\therefore \\angle A=30^\\circ$，即度数等于 $30$"
        ]
      }
    ],
    "end": [
      1,
      "$\\therefore \\angle A=30^\\circ$"
    ],
    "pitfalls": [
      "不要把 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$ 和 $\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$ 记反：余弦随角度变大而变小，$\\dfrac{\\sqrt{3}}{2}>\\dfrac{1}{2}$，所以对应较小的 $30^\\circ$。"
    ],
    "summary": "余弦值越大，对应的锐角越小。"
  },
  "16": {
    "answer": "$3\\pi-\\dfrac{9\\sqrt{3}}{4}$",
    "knowledge": [
      {
        "name": "求弓形阴影面积的方法",
        "content": "弓形面积 = 对应扇形面积 $-$ 对应等腰三角形面积。扇形面积公式 $S=\\dfrac{n\\pi r^2}{360}$。"
      },
      {
        "name": "菱形性质与圆周角定理",
        "content": "菱形四条边相等、对角相等。同圆半径相等，等边对等角。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$",
        "m": "四边相等、对角相等，所以 $AB=AD=6$，$\\angle B=\\angle D=30^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore AB=AD=6$，$\\angle B=\\angle D=30^\\circ$"
          ]
        ]
      },
      {
        "q": "以 $AB$ 为直径作 $\\odot O$",
        "m": "半径 $r=OB=OE=\\dfrac{1}{2}AB=3$。",
        "at": [
          [
            1,
            "半径 $OB=OE=3$"
          ]
        ]
      },
      {
        "q": "$AD=6$，$\\angle D=30^\\circ$",
        "m": "结合等腰三角形 $OBE$，算出顶角圆心角 $\\angle BOE=120^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore \\angle BOE=180^\\circ-30^\\circ-30^\\circ=120^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "阴影部分的面积为",
        "m": "用扇形 $BOE$ 的面积减去 $\\triangle OBE$ 的面积。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$S_{\\text{阴影}}=S_{\\text{扇形}BOE}-S_{\\triangle OBE}=3\\pi-\\dfrac{9\\sqrt{3}}{4}$"
    ],
    "idea": "连接 $OE$（图中红色虚线）和 $AE$（图中蓝色虚线），先算出半径 $3$ 和圆心角 $\\angle BOE=120^\\circ$，再用扇形 $BOE$ 面积减去 $\\triangle OBE$ 面积。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 220\"><path d=\"M 137.9 103.0 L 60.0 148.0 A 90 90 0 0 0 215.9 148.0 Z\" fill=\"#2563eb\" fill-opacity=\"0.12\"/><path d=\"M 60.0 148.0 A 90 90 0 0 0 215.9 148.0 Z\" fill=\"#e11d48\" fill-opacity=\"0.24\"/><circle cx=\"137.9\" cy=\"103.0\" r=\"90\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"215.9,58.0 60.0,148.0 240.0,148.0 395.9,58.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"137.9\" y1=\"103.0\" x2=\"215.9\" y2=\"148.0\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><line x1=\"215.9\" y1=\"58.0\" x2=\"215.9\" y2=\"148.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"205.9,148.0 205.9,138.0 215.9,138.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><path d=\"M 124.1 111.0 A 16 16 0 0 0 151.8 111.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"137.9\" cy=\"103.0\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"137.9\" y=\"137.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">120°</text><text x=\"82.0\" y=\"143.0\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#1f2937\">30°</text><text x=\"209.9\" y=\"48.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"42.0\" y=\"156.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"246.0\" y=\"164.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"401.9\" y=\"63.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"211.9\" y=\"166.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"121.9\" y=\"97.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text></svg>",
        "caption": "连接 $OE$（红虚线）与 $AE$（蓝虚线）：红底弓形面积 = 扇形 $BOE$ 面积 $-$ $\\triangle OBE$ 面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $OE$ 与圆心角 $120^\\circ$，红底为所求阴影弓形"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝虚线 $AE\\perp BC$，用于求 $\\triangle OBE$ 的底 $BE$ 与高"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "求半径和圆心角 $\\angle BOE$",
        "work": [
          "连接 $OE$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是菱形，$AD=6$，$\\angle D=30^\\circ$",
          "$\\therefore AB=AD=6$，$\\angle B=\\angle D=30^\\circ$（菱形的四条边相等、对角相等）",
          "$\\because AB$ 是 $\\odot O$ 的直径，$\\therefore$ 半径 $OB=OE=3$",
          "在 $\\triangle OBE$ 中，$\\because OB=OE$，$\\therefore \\angle OEB=\\angle B=30^\\circ$（等边对等角）",
          "$\\therefore \\angle BOE=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（三角形内角和定理）"
        ],
        "why": "求阴影弓形面积，第一时间连接圆心 $O$ 和弦的端点 $E$，凑出扇形 $BOE$ 和 $\\triangle OBE$。"
      },
      {
        "title": "分别计算扇形 $BOE$ 和 $\\triangle OBE$ 的面积",
        "work": [
          "$S_{\\text{扇形}BOE}=\\dfrac{120}{360}\\times\\pi\\times3^2=\\dfrac{1}{3}\\times9\\pi=3\\pi$",
          "连接 $AE$（图中蓝色虚线），$\\because AB$ 是直径，$\\therefore \\angle AEB=90^\\circ$（直径所对圆周角是直角）",
          "在 $\\text{Rt}\\triangle ABE$ 中，$\\angle B=30^\\circ$，$AB=6$：",
          "$AE=AB\\cdot\\sin 30^\\circ=6\\times\\dfrac{1}{2}=3$，$BE=AB\\cdot\\cos 30^\\circ=6\\times\\dfrac{\\sqrt{3}}{2}=3\\sqrt{3}$",
          "$\\because O$ 是 $AB$ 的中点，$\\therefore S_{\\triangle OBE}=\\dfrac{1}{2}S_{\\triangle ABE}=\\dfrac{1}{2}\\times\\left(\\dfrac{1}{2}\\times BE\\times AE\\right)=\\dfrac{1}{4}\\times3\\sqrt{3}\\times3=\\dfrac{9\\sqrt{3}}{4}$"
        ],
        "why": "也可以过 $O$ 作 $OH\\perp BE$，在含 $30^\\circ$ 的直角三角形中得高 $OH=\\dfrac{3}{2}$，同样算出 $\\dfrac{1}{2}\\times3\\sqrt{3}\\times\\dfrac{3}{2}=\\dfrac{9\\sqrt{3}}{4}$。"
      },
      {
        "title": "相减得阴影部分面积",
        "work": [
          "$S_{\\text{阴影}}=S_{\\text{扇形}BOE}-S_{\\triangle OBE}=3\\pi-\\dfrac{9\\sqrt{3}}{4}$"
        ]
      }
    ],
    "pitfalls": [
      "算 $S_{\\triangle OBE}$ 时容易漏乘中点带来的 $\\dfrac{1}{2}$，错写成 $S_{\\triangle ABE}=\\dfrac{9\\sqrt{3}}{2}$。"
    ],
    "summary": "见弓形阴影，连半径凑“扇形 $-$ 三角形”；算等腰三角形面积可利用中点减半或作底边高。"
  },
  "17": {
    "answer": "$(1,0)$",
    "knowledge": [
      {
        "name": "抛物线的对称性",
        "content": "二次函数 $y=ax^2+bx+c$ 的对称轴是直线 $x=-\\dfrac{b}{2a}$。抛物线上纵坐标相等的两个点 $(x_1, y_0)$ 和 $(x_2, y_0)$ 关于对称轴对称，满足 $\\dfrac{x_1+x_2}{2}=-\\dfrac{b}{2a}$。"
      }
    ],
    "keys": [
      {
        "q": "$y=ax^2+2ax+c\\,(a\\neq 0)$",
        "m": "这里 $b=2a$，代进对称轴公式 $x=-\\dfrac{b}{2a}$ 会把 $a$ 约掉，直接得到对称轴 $x=-1$。",
        "at": [
          [
            1,
            "$x=-\\dfrac{b}{2a}=-\\dfrac{2a}{2a}=-1$"
          ]
        ]
      },
      {
        "q": "一个交点的坐标为 $(-3,0)$",
        "m": "利用对称轴 $x=-1$ 求 $(-3,0)$ 的对称点，就是另一个交点。",
        "at": [
          [
            2,
            "$\\dfrac{-3+x_2}{2}=-1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "另一个交点的坐标为",
        "m": "写成坐标形式 $(x_2, 0)$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "另一个交点的坐标为 $(1,0)$"
    ],
    "idea": "先由 $b=2a$ 算出对称轴为直线 $x=-1$，再利用对称轴是两交点的中点算出另一个交点坐标。",
    "steps": [
      {
        "title": "求抛物线的对称轴",
        "work": [
          "在 $y=ax^2+2ax+c\\,(a\\neq 0)$ 中，一次项系数 $b=2a$",
          "$\\therefore$ 对称轴为直线 $x=-\\dfrac{b}{2a}=-\\dfrac{2a}{2a}=-1$"
        ],
        "why": "看到一次项系数里带着 $a$，就是提醒我们求对称轴时 $a$ 可以直接约分消去。"
      },
      {
        "title": "利用对称性求另一个交点坐标",
        "work": [
          "设另一个交点的坐标为 $(x_2, 0)$",
          "由抛物线的对称性，两交点 $(-3,0)$ 与 $(x_2,0)$ 的中点在对称轴 $x=-1$ 上：",
          "$\\dfrac{-3+x_2}{2}=-1$",
          "两边同乘 $2$ 得 $-3+x_2=-2$，解得 $x_2=1$",
          "$\\therefore$ 另一个交点的坐标为 $(1,0)$"
        ]
      }
    ],
    "pitfalls": [
      "题目问的是“坐标”，答案必须带括号写成 $(1,0)$，只写 $1$ 会丢分。"
    ],
    "summary": "二次函数里只给 $a$ 和 $b$ 的倍数关系，第一步就是算对称轴 $x=-\\dfrac{b}{2a}$。"
  },
  "18": {
    "answer": "$\\dfrac{16}{5}$",
    "knowledge": [
      {
        "name": "折叠的性质与一线三等角相似",
        "content": "折叠前后的对应边相等、对应角相等。一条直线上出现三个相等的角（本题为三个 $60^\\circ$ 角），利用三角形外角性质一定可以推出两个三角形相似。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ABC=60^\\circ$，$AB=3$，$BC=4$",
        "m": "平行四边形对边相等、邻角互补，得 $AD=4$，$\\angle D=\\angle B=60^\\circ$，$\\angle BAD=120^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore AD=4$，$AD\\parallel BC$，$\\angle BAD=180^\\circ-60^\\circ=120^\\circ$"
          ]
        ]
      },
      {
        "q": "$BE=2AE$",
        "m": "结合 $AB=3$，直接分出 $AE=1$、$BE=2$。",
        "at": [
          [
            1,
            "$\\therefore AE=1$，$BE=2$"
          ]
        ]
      },
      {
        "q": "使点 $D$ 落在 $AB$ 上的点 $E$ 处",
        "m": "由折叠得 $EM=DM$，且 $\\angle MEG=\\angle D=60^\\circ$。",
        "at": [
          [
            2,
            "$EM=DM=4-2m$"
          ],
          [
            3,
            "$\\angle MEG=\\angle D=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$BG=$",
        "m": "先解 $\\triangle AEM$ 算出 $AM$，再构造等边 $\\triangle APM$ 用一线三等角相似求 $BG$。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$BG=\\dfrac{16}{5}$"
    ],
    "idea": "在 $BA$ 延长线上截取 $AP=AM$ 构造等边 $\\triangle APM$（图中红色虚线），先作高 $MQ\\perp AP$（图中绿色虚线）用勾股定理算出 $AM$，再利用直线 $PB$ 上三个 $60^\\circ$ 角证 $\\triangle EPM\\sim\\triangle GBE$ 求出 $BG$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 288\"><polygon points=\"106.0,164.5 178.0,39.8 223.0,117.7\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><polygon points=\"224.8,258.0 52.0,258.0 106.0,164.5\" fill=\"#2563eb\" fill-opacity=\"0.13\"/><line x1=\"52.0\" y1=\"258.0\" x2=\"133.0\" y2=\"117.7\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"133.0\" y1=\"117.7\" x2=\"223.0\" y2=\"117.7\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"223.0\" y1=\"117.7\" x2=\"349.0\" y2=\"117.7\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\"/><line x1=\"349.0\" y1=\"117.7\" x2=\"268.0\" y2=\"258.0\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\"/><line x1=\"52.0\" y1=\"258.0\" x2=\"268.0\" y2=\"258.0\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"106.0\" y1=\"164.5\" x2=\"223.0\" y2=\"117.7\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"106.0\" y1=\"164.5\" x2=\"224.8\" y2=\"258.0\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"133.0\" y1=\"117.7\" x2=\"178.0\" y2=\"39.8\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><line x1=\"178.0\" y1=\"39.8\" x2=\"223.0\" y2=\"117.7\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><line x1=\"223.0\" y1=\"117.7\" x2=\"155.5\" y2=\"78.7\" stroke=\"#16a34a\" stroke-width=\"1.7\" stroke-dasharray=\"5 3\"/><text x=\"174.0\" y=\"31.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"137.5\" y=\"82.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\">Q</text><text x=\"115.0\" y=\"121.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"88.0\" y=\"168.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"34.0\" y=\"266.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"220.8\" y=\"277.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><text x=\"274.0\" y=\"266.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"227.0\" y=\"109.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"355.0\" y=\"121.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#64748b\">D</text></svg>",
        "caption": "延长 $BA$ 取 $AP=AM$ 构造等边 $\\triangle APM$，红底 $\\triangle EPM$ 与蓝底 $\\triangle GBE$ 构成一线三等角相似",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $AP, PM$ 与红底 $\\triangle EPM$：等边三角形补出 $\\angle P=60^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "绿虚线 $MQ\\perp AP$：把含 $120^\\circ$ 角的 $\\triangle AEM$ 放进直角三角形求 $AM$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底 $\\triangle GBE$：与 $\\triangle EPM$ 相似，对应边比例直接算出 $BG$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "算出 $AE, BE$ 并构造等边 $\\triangle APM$",
        "work": [
          "$\\because AB=3$，$BE=2AE$，$\\therefore AE=1$，$BE=2$",
          "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\angle ABC=60^\\circ$，$BC=4$",
          "$\\therefore AD=4$，$AD\\parallel BC$，$\\angle BAD=180^\\circ-60^\\circ=120^\\circ$，$\\angle D=\\angle B=60^\\circ$",
          "在 $BA$ 的延长线上截取 $AP=AM$，连接 $PM$（图中红色虚线）",
          "$\\because \\angle MAP=180^\\circ-\\angle BAD=60^\\circ$ 且 $AP=AM$",
          "$\\therefore \\triangle APM$ 是等边三角形，$\\angle P=60^\\circ$，$AP=PM=AM$"
        ],
        "why": "$angle BAD=120^\\circ$ 的补角正好是 $60^\\circ$，截取 $AP=AM$ 立刻造出一个角为 $60^\\circ$ 的等边三角形，和 $\\angle B=60^\\circ$、$\\angle MEG=60^\\circ$ 凑成“一线三 $60^\\circ$”。"
      },
      {
        "title": "作高 $MQ\\perp AP$ 用勾股定理求 $AM$",
        "work": [
          "过点 $M$ 作 $MQ\\perp AP$ 于点 $Q$（图中绿色虚线）",
          "在 $\\text{Rt}\\triangle AMQ$ 中，$\\angle MAQ=60^\\circ$，设 $AQ=m$，则 $AM=2m$，$MQ=\\sqrt{3}m$",
          "$\\because AD=4$，$\\therefore DM=AD-AM=4-2m$",
          "由折叠的性质得 $EM=DM=4-2m$，且 $EQ=EA+AQ=1+m$",
          "在 $\\text{Rt}\\triangle MEQ$ 中，由勾股定理 $MQ^2+EQ^2=EM^2$：",
          "$(\\sqrt{3}m)^2+(1+m)^2=(4-2m)^2$",
          "展开得 $3m^2+1+2m+m^2=16-16m+4m^2$",
          "两边消去 $4m^2$，移项合并得 $18m=15$，解得 $m=\\dfrac{5}{6}$",
          "$\\therefore AM=AP=PM=2m=\\dfrac{5}{3}$，$PE=AE+AP=1+\\dfrac{5}{3}=\\dfrac{8}{3}$"
        ],
        "why": "设 $AQ=m$ 可以避免分数，方程里的 $4m^2$ 刚好消掉变成一元一次方程。"
      },
      {
        "title": "用一线三等角证明 $\\triangle EPM\\sim\\triangle GBE$",
        "work": [
          "由折叠的性质得 $\\angle MEG=\\angle D=60^\\circ$",
          "在直线 $PB$ 上，平角 $\\angle PEB$ 满足：$\\angle PEM+\\angle MEG+\\angle BEG=180^\\circ$，故 $\\angle PEM+\\angle BEG=120^\\circ$",
          "在 $\\triangle GBE$ 中，$\\angle B=60^\\circ$，由内角和得 $\\angle EGB+\\angle BEG=120^\\circ$",
          "$\\therefore \\angle PEM=\\angle EGB$（同角的补角相等）",
          "又 $\\because \\angle P=\\angle B=60^\\circ$",
          "$\\therefore \\triangle EPM\\sim\\triangle GBE$（两角分别相等的两个三角形相似）"
        ]
      },
      {
        "title": "列相似比求出 $BG$",
        "work": [
          "$\\because \\triangle EPM\\sim\\triangle GBE$",
          "$\\therefore \\dfrac{PE}{BG}=\\dfrac{PM}{BE}$（相似三角形对应边成比例）",
          "代入 $PE=\\dfrac{8}{3}$，$PM=\\dfrac{5}{3}$，$BE=2$：$\\dfrac{\\frac{8}{3}}{BG}=\\dfrac{\\frac{5}{3}}{2}$",
          "交叉相乘得 $\\dfrac{5}{3}BG=\\dfrac{16}{3}$，解得 $BG=\\dfrac{16}{5}$"
        ]
      }
    ],
    "pitfalls": [
      "对应边千万不要写错：$\\angle P=\\angle B$、$\\angle PEM=\\angle EGB$、$\\angle PME=\\angle BEG$，所以 $PE$ 对应 $GB$，$PM$ 对应 $BE$。"
    ],
    "summary": "折叠问题遇到 $60^\\circ$（或 $120^\\circ$）角，常用“补等边三角形”凑一线三等角相似。"
  },
  "19": {
    "answer": "$-4$",
    "knowledge": [
      {
        "name": "实数混合运算五项基本法则",
        "content": "$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$；$\\sqrt{12}=2\\sqrt{3}$；负数的绝对值是它的相反数；$a^{-1}=\\dfrac{1}{a}\\,(a\\neq 0)$；任何非零数的 $0$ 次幂都等于 $1$。"
      }
    ],
    "keys": [
      {
        "q": "$4\\sin 60^\\circ-\\sqrt{12}-|-3|+\\left(-\\dfrac{1}{2}\\right)^{-1}+(\\pi-3.14)^0$",
        "m": "先分别把 5 个小项逐一化简，再按从左到右做加减。",
        "at": [
          [
            1,
            "$4\\sin 60^\\circ=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$"
          ]
        ]
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=-4$"
    ],
    "idea": "把算式拆成 5 个部分分别化简，再合并二次根式和整数。",
    "steps": [
      {
        "title": "逐项化简每一部分",
        "work": [
          "$4\\sin 60^\\circ=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$",
          "$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt{3}$",
          "$|-3|=3$，前面是减号，所以 $-|-3|=-3$",
          "$\\left(-\\dfrac{1}{2}\\right)^{-1}=-2$（负整数指数幂等于底数的倒数，符号不变）",
          "$(\\pi-3.14)^0=1$（因为 $\\pi\\approx 3.14159\\neq 3.14$，非零数的 $0$ 次幂为 $1$）"
        ]
      },
      {
        "title": "代入原式合并计算",
        "work": [
          "原式 $=2\\sqrt{3}-2\\sqrt{3}-3-2+1$",
          "$=0-5+1$",
          "$=-4$"
        ]
      }
    ],
    "pitfalls": [
      "$-|-3|$ 容易错算成 $+3$：先算绝对值 $|-3|=3$，再保留外面的负号得 $-3$。",
      "$\\left(-\\dfrac{1}{2}\\right)^{-1}$ 是取倒数得 $-2$，不要丢掉负号。"
    ],
    "summary": "实数混合计算分两步：第一行稳稳把每一项化简，第二行再加减合并。"
  },
  "20": {
    "answer": "（1）$x_1=0$，$x_2=-4$；（2）$x_1=\\dfrac{2}{3}$，$x_2=-1$",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "把方程右边化为 $0$，左边分解成两个一次因式的乘积 $A\\cdot B=0$，再令 $A=0$ 或 $B=0$ 分别求解。"
      }
    ],
    "keys": [
      {
        "q": "$x^2+4x=0$",
        "m": "没有常数项，直接提取公因式 $x$。",
        "at": [
          [
            1,
            "$x(x+4)=0$"
          ]
        ]
      },
      {
        "q": "$3x^2+x-2=0$",
        "m": "用十字相乘法分解左边二次三项式（$3\\times1+(-2)\\times1=+1$）。",
        "at": [
          [
            2,
            "$(3x-2)(x+1)=0$"
          ]
        ]
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$x_1=\\dfrac{2}{3}$，$x_2=-1$"
    ],
    "idea": "第（1）题提公因式 $x$，切忌两边同除以 $x$ 漏根；第（2）题用十字相乘法分解成两个一次因式。",
    "steps": [
      {
        "title": "（1）提公因式解 $x^2+4x=0$",
        "work": [
          "左边提取公因式 $x$：$x(x+4)=0$",
          "$\\therefore x=0$ 或 $x+4=0$",
          "解得 $x_1=0$，$x_2=-4$"
        ],
        "why": "方程缺常数项时，提公因式法最快，且一定有一个根是 $0$。"
      },
      {
        "title": "（2）十字相乘法解 $3x^2+x-2=0$",
        "work": [
          "将 $3x^2$ 拆成 $3x\\cdot x$，将 $-2$ 拆成 $(-2)\\times1$，交叉相乘的和为 $3x\\cdot1+(-2)\\cdot x=+x$，正好等于中间项",
          "分解因式得：$(3x-2)(x+1)=0$",
          "$\\therefore 3x-2=0$ 或 $x+1=0$",
          "解得 $x_1=\\dfrac{2}{3}$，$x_2=-1$"
        ]
      }
    ],
    "check": "代入验根：（1）$0^2+0=0$，$(-4)^2+4(-4)=0$；（2）$3\\left(\\dfrac{2}{3}\\right)^2+\\dfrac{2}{3}-2=\\dfrac{4}{3}+\\dfrac{2}{3}-2=0$，$3(-1)^2+(-1)-2=0$，全部成立。",
    "pitfalls": [
      "解 $x^2+4x=0$ 时绝不能两边同除以 $x$，否则会漏掉 $x=0$ 这个根。"
    ],
    "summary": "解一元二次方程先观察能不能提公因式或十字相乘，算完顺手把两根代回原方程检验。"
  },
  "21": {
    "answer": "证明：由菱形性质得 $BA=BC=AD=DC$、$\\angle A=\\angle C$，结合 $BE\\perp AD$、$BF\\perp CD$ 用 AAS 证 $\\triangle ABE\\cong\\triangle CBF$，得 $AE=CF$，再由 $AD-AE=DC-CF$ 即证 $DE=DF$。",
    "knowledge": [
      {
        "name": "菱形的性质与全等三角形判定（AAS）",
        "content": "菱形四条边相等、对角相等。两角分别相等且其中一组等角的对边相等的两个三角形全等（AAS）。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD$ 是菱形",
        "m": "四条边相等（$BA=BC=AD=DC$），对角相等（$\\angle A=\\angle C$）。",
        "at": [
          [
            1,
            "$\\therefore BA=BC=AD=DC$，$\\angle A=\\angle C$"
          ]
        ]
      },
      {
        "q": "$BE\\perp AD$ 于点 $E$，$BF\\perp CD$ 于点 $F$",
        "m": "得到两个直角 $\\angle BEA=\\angle BFC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore \\angle BEA=\\angle BFC=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$DE=DF$",
        "m": "$DE=AD-AE$、$DF=DC-CF$，已知 $AD=DC$，只要先证 $AE=CF$ 即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore DE=DF$"
    ],
    "idea": "要证 $DE=DF$，看图它们分别是 $AD$ 和 $DC$ 截去 $AE$、$CF$ 后剩下的段。先用 AAS 证 $\\triangle ABE\\cong\\triangle CBF$ 得 $AE=CF$，再等量相减即可。",
    "steps": [
      {
        "title": "证明 $\\triangle ABE\\cong\\triangle CBF$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore BA=BC=AD=DC$，$\\angle A=\\angle C$（菱形的四条边相等、对角相等）",
          "$\\because BE\\perp AD$，$BF\\perp CD$",
          "$\\therefore \\angle BEA=\\angle BFC=90^\\circ$（垂直的定义）",
          "在 $\\triangle ABE$ 和 $\\triangle CBF$ 中：",
          "$\\begin{cases}\\angle BEA=\\angle BFC=90^\\circ\\\\\\angle A=\\angle C\\\\BA=BC\\end{cases}$",
          "$\\therefore \\triangle ABE\\cong\\triangle CBF\\,(\\text{AAS})$"
        ],
        "why": "两个三角形里已有两组角相等和一组斜边相等，直接满足 AAS。"
      },
      {
        "title": "等量相减得出 $DE=DF$",
        "work": [
          "$\\because \\triangle ABE\\cong\\triangle CBF$",
          "$\\therefore AE=CF$（全等三角形的对应边相等）",
          "$\\because AD=DC$",
          "$\\therefore AD-AE=DC-CF$",
          "$\\therefore DE=DF$"
        ]
      }
    ],
    "summary": "几何证明里求证两条“剩余线段”相等，常用“全等证截去段相等 + 整段相减”。"
  },
  "22": {
    "answer": "（1）证明见步骤；（2）$AE=10$",
    "knowledge": [
      {
        "name": "两角相等判定三角形相似（AA）",
        "content": "两角分别相等的两个三角形相似。在正方形中，对边平行提供内错角相等，四角为 $90^\\circ$ 提供直角相等。"
      },
      {
        "name": "勾股定理与相似比求线段长",
        "content": "在直角三角形中 $c=\\sqrt{a^2+b^2}$；相似三角形对应边成比例。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "$\\angle B=90^\\circ$ 且 $AD\\parallel BC$（平行线的内错角相等）。",
        "at": [
          [
            1,
            "$\\therefore AD\\parallel BC$，$\\angle B=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$EF\\perp AM$",
        "m": "得到直角 $\\angle AFE=90^\\circ$，与正方形的 $\\angle B=90^\\circ$ 相等。",
        "at": [
          [
            1,
            "$\\therefore \\angle AFE=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$F$ 是 $AM$ 的中点",
        "m": "求出 $AM$ 后取一半就得 $AF=\\dfrac{1}{2}AM$。",
        "at": [
          [
            2,
            "$\\therefore AF=\\dfrac{1}{2}AM=\\sqrt{10}$"
          ]
        ]
      },
      {
        "q": "$AB=6$，$BM=2$",
        "m": "在 $\\text{Rt}\\triangle ABM$ 中直接用勾股定理求斜边 $AM$。",
        "at": [
          [
            2,
            "$\\therefore AM=\\sqrt{AB^2+BM^2}=\\sqrt{6^2+2^2}=\\sqrt{40}=2\\sqrt{10}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AE$ 的长",
        "m": "利用第（1）问的相似结论列对应边比例求 $AE$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore AE=10$"
    ],
    "idea": "第（1）问找两组相等的角（一组直角 + 一组平行线内错角）证相似；第（2）问先用勾股定理算 $AM$ 和中点段 $AF$，再代入第（1）问相似比求 $AE$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle ABM\\sim\\triangle EFA$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AD\\parallel BC$，$\\angle B=90^\\circ$（正方形对边平行、四个角都是直角）",
          "$\\therefore \\angle AMB=\\angle EAF$（两直线平行，内错角相等）",
          "$\\because EF\\perp AM$，垂足为 $F$",
          "$\\therefore \\angle AFE=90^\\circ$（垂直的定义）",
          "$\\therefore \\angle B=\\angle AFE$",
          "$\\therefore \\triangle ABM\\sim\\triangle EFA$（两角分别相等的两个三角形相似）"
        ]
      },
      {
        "title": "（2）用勾股定理求 $AM$ 和 $AF$",
        "work": [
          "在 $\\text{Rt}\\triangle ABM$ 中，$\\angle B=90^\\circ$，$AB=6$，$BM=2$",
          "$\\therefore AM=\\sqrt{AB^2+BM^2}=\\sqrt{6^2+2^2}=\\sqrt{40}=2\\sqrt{10}$（勾股定理）",
          "$\\because F$ 是 $AM$ 的中点",
          "$\\therefore AF=\\dfrac{1}{2}AM=\\sqrt{10}$"
        ]
      },
      {
        "title": "（2）列相似比例式求 $AE$",
        "work": [
          "$\\because \\triangle ABM\\sim\\triangle EFA$",
          "$\\therefore \\dfrac{BM}{AF}=\\dfrac{AM}{AE}$（相似三角形对应边成比例）",
          "代入 $BM=2$，$AF=\\sqrt{10}$，$AM=2\\sqrt{10}$：",
          "$\\dfrac{2}{\\sqrt{10}}=\\dfrac{2\\sqrt{10}}{AE}$",
          "交叉相乘得 $2\\cdot AE=2\\sqrt{10}\\times\\sqrt{10}=20$",
          "$\\therefore AE=10$"
        ],
        "why": "直接按 $\\triangle ABM\\sim\\triangle EFA$ 的字母顺序对应：$BM\\leftrightarrow FA$、$AM\\leftrightarrow EA$，绝不会写错比例。"
      }
    ],
    "pitfalls": [
      "列比例式时要看清 $BM$ 对应 $FA$（最短边对最短边），不要把 $AB$ 错配成 $AF$。"
    ],
    "summary": "第（1）问证出相似，第（2）问求线段长一定优先把已知边放进第（1）问的比例式里。"
  },
  "23": {
    "answer": "（1）一次函数解析式为 $y=x+5$，反比例函数解析式为 $y=-\\dfrac{4}{x}\\,(x<0)$；（2）$x<-4$ 或 $-1<x<0$",
    "knowledge": [
      {
        "name": "待定系数法求函数解析式",
        "content": "两点确定一条直线（代入列二元一次方程组求 $k, b$）；一点确定一条双曲线（$m=xy$）。"
      },
      {
        "name": "数形结合解函数不等式",
        "content": "$kx+b<\\dfrac{m}{x}$ 表示“在相同横坐标 $x$ 处，直线的图象位于双曲线的下方”。以交点横坐标和 $y$ 轴（$x=0$）为分界线分段读取区间。"
      }
    ],
    "keys": [
      {
        "q": "相交于 $A(-4,1)$、$B$ 两点",
        "m": "点 $A(-4,1)$ 同时在直线和双曲线上，既能求 $m$，又能和 $C$ 一起求直线。",
        "at": [
          [
            1,
            "将 $A(-4,1)$、$C(-5,0)$ 代入"
          ],
          [
            1,
            "$m=(-4)\\times1=-4$"
          ]
        ]
      },
      {
        "q": "与 $x$ 轴相交于点 $C(-5,0)$",
        "m": "直线经过 $A(-4,1)$ 和 $C(-5,0)$，可列方程组求 $k, b$。",
        "at": [
          [
            1,
            "将 $A(-4,1)$、$C(-5,0)$ 代入"
          ]
        ]
      },
      {
        "q": "当 $x<0$ 时，求关于 $x$ 的不等式 $kx+b<\\dfrac{m}{x}$ 的解集",
        "m": "在 $y$ 轴左侧找“直线在双曲线下方”的 $x$ 区间，别忘写 $x<0$ 的上界。",
        "at": [
          [
            3,
            "$x<-4$ 或 $-1<x<0$"
          ]
        ]
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$x<-4$ 或 $-1<x<0$"
    ],
    "idea": "第（1）问分别用待定系数法求两个解析式；第（2）问联立方程组解出点 $B$ 坐标，再按交点横坐标 $x=-4$、$x=-1$ 把 $x<0$ 切成三段，找出直线在双曲线下方的那两段（图中蓝色区域）。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 246\"><rect x=\"28\" y=\"16\" width=\"103.0\" height=\"182\" fill=\"#2563eb\" fill-opacity=\"0.11\"/><rect x=\"239.0\" y=\"16\" width=\"36.0\" height=\"182\" fill=\"#2563eb\" fill-opacity=\"0.11\"/><line x1=\"22\" y1=\"198\" x2=\"322\" y2=\"198\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M 326 198 l -7 -3.5 v 7 z\" fill=\"#1f2937\"/><line x1=\"275\" y1=\"236\" x2=\"275\" y2=\"14\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M 275 10 l -3.5 7 h 7 z\" fill=\"#1f2937\"/><path d=\"M 41.0 175.8 L 45.3 175.4 L 49.6 175.0 L 54.0 174.5 L 58.3 174.1 L 62.6 173.6 L 66.9 173.1 L 71.2 172.6 L 75.6 172.0 L 79.9 171.4 L 84.2 170.8 L 88.5 170.2 L 92.8 169.5 L 97.2 168.9 L 101.5 168.1 L 105.8 167.4 L 110.1 166.6 L 114.4 165.7 L 118.8 164.8 L 123.1 163.9 L 127.4 162.9 L 131.7 161.8 L 136.0 160.7 L 140.4 159.5 L 144.7 158.2 L 149.0 156.9 L 153.3 155.4 L 157.6 153.8 L 162.0 152.1 L 166.3 150.3 L 170.6 148.3 L 174.9 146.2 L 179.2 143.9 L 183.6 141.3 L 187.9 138.5 L 192.2 135.4 L 196.5 131.9 L 200.8 128.1 L 205.2 123.8 L 209.5 118.9 L 213.8 113.3 L 218.1 106.9 L 222.4 99.4 L 226.8 90.5 L 231.1 80.0 L 235.4 67.1 L 239.7 51.1 L 244.0 30.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"51.8\" y1=\"241.2\" x2=\"289.4\" y2=\"3.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"131.0\" y1=\"162.0\" x2=\"131.0\" y2=\"198\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"5 3\"/><line x1=\"239.0\" y1=\"54.0\" x2=\"239.0\" y2=\"198\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"5 3\"/><circle cx=\"131.0\" cy=\"162.0\" r=\"3.5\" fill=\"#e11d48\"/><circle cx=\"239.0\" cy=\"54.0\" r=\"3.5\" fill=\"#e11d48\"/><text x=\"316\" y=\"214\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"282\" y=\"22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"281\" y=\"214\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><text x=\"73.0\" y=\"156.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">A(-4, 1)</text><text x=\"181.0\" y=\"48.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">B(-1, 4)</text><text x=\"85.0\" y=\"215.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"123.0\" y=\"214\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#e11d48\">-4</text><text x=\"231.0\" y=\"214\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#e11d48\">-1</text><text x=\"76\" y=\"34\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#2563eb\">x&lt;-4</text><text x=\"257.0\" y=\"34\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#2563eb\">-1&lt;x&lt;0</text></svg>",
        "caption": "以交点横坐标 $x=-4$ 和 $x=-1$（红虚线）为界，蓝色区域内直线位于双曲线下方",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线：两交点横坐标 $x=-4$、$x=-1$（分界线）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝色区域：直线在双曲线下方的区间 $x<-4$ 与 $-1<x<0$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）求一次函数与反比例函数的解析式",
        "work": [
          "将 $A(-4,1)$、$C(-5,0)$ 代入 $y=kx+b$，得：",
          "$\\begin{cases}-4k+b=1\\\\-5k+b=0\\end{cases}$",
          "两式相减（上式减下式）得 $k=1$，代入 $-5\\times1+b=0$ 得 $b=5$",
          "$\\therefore$ 一次函数的解析式为 $y=x+5$",
          "将 $A(-4,1)$ 代入反比例函数 $y=\\dfrac{m}{x}\\,(x<0)$，得 $m=(-4)\\times1=-4$",
          "$\\therefore$ 反比例函数的解析式为 $y=-\\dfrac{4}{x}\\,(x<0)$"
        ]
      },
      {
        "title": "（2）联立解析式求交点 $B$ 的坐标",
        "work": [
          "联立 $\\begin{cases}y=x+5\\\\y=-\\dfrac{4}{x}\\end{cases}$，消去 $y$ 得 $x+5=-\\dfrac{4}{x}$",
          "两边同乘 $x\\,(x<0)$ 得 $x^2+5x=-4$，移项得 $x^2+5x+4=0$",
          "因式分解得 $(x+4)(x+1)=0$，解得 $x_1=-4$，$x_2=-1$",
          "当 $x=-1$ 时，$y=-1+5=4$，$\\therefore$ 点 $B$ 的坐标为 $(-1,4)$"
        ]
      },
      {
        "title": "（2）看图按分界线写出不等式解集",
        "work": [
          "在 $x<0$ 的范围内，两交点横坐标 $x=-4$ 和 $x=-1$（图中红色虚线）把区间分成三段：",
          "当 $x<-4$ 时，直线在双曲线下方（满足 $kx+b<\\dfrac{m}{x}$）",
          "当 $-4<x<-1$ 时，直线在双曲线上方（不满足）",
          "当 $-1<x<0$ 时，直线在双曲线下方（满足 $kx+b<\\dfrac{m}{x}$）",
          "$\\therefore$ 当 $x<0$ 时，不等式 $kx+b<\\dfrac{m}{x}$ 的解集为 $x<-4$ 或 $-1<x<0$"
        ],
        "why": "口诀“三线四区”：两交点垂线加 $y$ 轴，把图切成几条竖带，每条竖带里看哪条线在下面即可。"
      }
    ],
    "pitfalls": [
      "写右半段解集时极易漏写 $<0$ 而误写成 $x>-1$，题目限定 $x<0$ 且双曲线不过 $y$ 轴，必须写成 $-1<x<0$。"
    ],
    "summary": "解一次函数与反比例函数不等式：先联立求交点横坐标，再画竖直分界线逐段看上下。"
  },
  "24": {
    "answer": "（1）甲同学的成绩约为 $14.64\\,\\text{cm}$；（2）乙同学的成绩约为 $9.90\\,\\text{cm}$",
    "knowledge": [
      {
        "name": "作垂线把多边形拆成直角三角形和矩形",
        "content": "遇到非直角图形中求水平/竖直距离，过拐点向底边作垂线，构造出直角三角形（用正弦、余弦算边）和矩形（对边相等转移线段）。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ABC=150^\\circ$，$\\angle BCD=30^\\circ$",
        "m": "同旁内角和 $150^\\circ+30^\\circ=180^\\circ$，说明 $AB\\parallel CD$，作高后可构出矩形 $BPDE$。",
        "at": [
          [
            1,
            "$\\therefore \\angle ABC+\\angle BCD=180^\\circ$"
          ]
        ]
      },
      {
        "q": "$AB=58\\,\\text{cm}$，$BC=40\\,\\text{cm}$，$CD=78\\,\\text{cm}$",
        "m": "在 $\\text{Rt}\\triangle BPC$ 中先算出 $CP$，再用 $AE=AB+CP-CD$ 求甲成绩。",
        "at": [
          [
            2,
            "$\\therefore AE=AB-BE=AB-(CD-CP)=AB+CP-CD$"
          ]
        ]
      },
      {
        "q": "$\\angle ABC=122^\\circ$，$\\angle BCD=45^\\circ$，$ED\\perp CD$，$AE\\perp ED$",
        "m": "过 $B$ 作 $BM\\perp CD$ 交 $AE$ 延长线于 $N$，算出 $\\angle CBM=45^\\circ$，立刻推出 $\\angle ABN=122^\\circ-45^\\circ=77^\\circ$。",
        "at": [
          [
            3,
            "$\\therefore \\angle ABN=\\angle ABC-\\angle CBM=122^\\circ-45^\\circ=77^\\circ$"
          ]
        ]
      },
      {
        "q": "结果精确到 $0.01\\,\\text{cm}$",
        "m": "中间步骤至少保留三位小数，最后四舍五入保留两位小数。",
        "at": [
          [
            2,
            "$14.64\\,\\text{cm}$"
          ],
          [
            4,
            "$9.90\\,\\text{cm}$"
          ]
        ]
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$AE\\approx 28.987+59.414-78.5=9.901\\approx 9.90\\,\\text{cm}$"
    ],
    "idea": "两问都是过拐点 $B$ 向底边 $CD$ 作垂线（图中红色虚线），把水平总长度拆成“左直角三角形水平边 + 右上水平边”，减去 $CD$ 就是伸出脚尖的成绩 $AE$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 164\"><rect x=\"88.1\" y=\"89.0\" width=\"80.2\" height=\"37.0\" fill=\"#2563eb\" fill-opacity=\"0.1\"/><line x1=\"24.0\" y1=\"126.0\" x2=\"168.3\" y2=\"126.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"24.0\" y1=\"126.0\" x2=\"88.1\" y2=\"89.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88.1\" y1=\"89.0\" x2=\"195.4\" y2=\"89.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"168.3\" y1=\"89.0\" x2=\"168.3\" y2=\"126.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88.1\" y1=\"89.0\" x2=\"88.1\" y2=\"126.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"5 3\"/><polyline points=\"81.1,126.0 81.1,119.0 88.1,119.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><polyline points=\"161.3,126.0 161.3,119.0 168.3,119.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"11.0\" y=\"131.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"172.3\" y=\"132.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"83.1\" y=\"82.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"84.1\" y=\"141.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">P</text><text x=\"164.3\" y=\"82.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"199.4\" y=\"93.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"108\" y=\"156\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">图 1（甲）</text><rect x=\"301.6\" y=\"97.8\" width=\"91.6\" height=\"28.2\" fill=\"#2563eb\" fill-opacity=\"0.1\"/><line x1=\"248.0\" y1=\"126.0\" x2=\"393.2\" y2=\"126.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"248.0\" y1=\"126.0\" x2=\"301.6\" y2=\"72.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"301.6\" y1=\"72.4\" x2=\"411.5\" y2=\"97.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"393.2\" y1=\"97.8\" x2=\"411.5\" y2=\"97.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"393.2\" y1=\"97.8\" x2=\"393.2\" y2=\"126.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"301.6\" y1=\"72.4\" x2=\"301.6\" y2=\"126.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"5 3\"/><line x1=\"301.6\" y1=\"97.8\" x2=\"393.2\" y2=\"97.8\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"5 3\"/><polyline points=\"294.6,126.0 294.6,119.0 301.6,119.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><polyline points=\"386.2,126.0 386.2,119.0 393.2,119.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"235.0\" y=\"131.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"397.2\" y=\"132.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"297.6\" y=\"65.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"295.6\" y=\"141.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">M</text><text x=\"287.6\" y=\"102.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">N</text><text x=\"381.2\" y=\"111.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"415.5\" y=\"101.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"336\" y=\"156\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">图 2（乙）</text></svg>",
        "caption": "图 1 作红虚线 $BP\\perp CD$ 构矩形 $BPDE$；图 2 作红虚线 $BM\\perp CD$ 并延长 $AE$ 交于 $N$ 构矩形 $NMDE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $BP$、$BM$：过 $B$ 作 $CD$ 的垂线，拆出直角三角形"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底矩形 $BPDE$ 与 $NMDE$：利用对边相等把 $DP$、$MD$ 转移到上方"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）甲同学：作 $BP\\perp CD$ 证矩形 $BPDE$",
        "work": [
          "过点 $B$ 作 $BP\\perp CD$，垂足为点 $P$（图 1 红色虚线），则 $\\angle BPC=\\angle BPD=90^\\circ$",
          "$\\because \\angle ABC=150^\\circ$，$\\angle BCD=30^\\circ$",
          "$\\therefore \\angle ABC+\\angle BCD=180^\\circ$",
          "$\\therefore AB\\parallel CD$（同旁内角互补，两直线平行）",
          "$\\therefore \\angle PBE=180^\\circ-\\angle BPD=90^\\circ$（两直线平行，同旁内角互补）",
          "又 $\\because ED\\perp CD$，即 $\\angle PDE=90^\\circ$",
          "$\\therefore$ 四边形 $BPDE$ 是矩形（有三个角是直角的四边形是矩形），$\\therefore BE=DP$"
        ]
      },
      {
        "title": "（1）甲同学：算 $CP$ 并求出 $AE$",
        "work": [
          "在 $\\text{Rt}\\triangle BPC$ 中，$\\angle BPC=90^\\circ$，$\\angle BCD=30^\\circ$，$BC=40\\,\\text{cm}$",
          "$CP=BC\\cdot\\cos 30^\\circ=40\\times\\dfrac{\\sqrt{3}}{2}=20\\sqrt{3}\\approx 20\\times1.732=34.640\\,\\text{cm}$",
          "$\\because DP=CD-CP$ 且 $BE=DP$",
          "$\\therefore AE=AB-BE=AB-(CD-CP)=AB+CP-CD$",
          "代入得 $AE\\approx 58+34.640-78=14.640\\approx 14.64\\,\\text{cm}$",
          "答：甲同学的成绩约为 $14.64\\,\\text{cm}$。"
        ]
      },
      {
        "title": "（2）乙同学：作 $BM\\perp CD$ 交 $AE$ 延长线于 $N$ 并求 $\\angle ABN$",
        "work": [
          "过点 $B$ 作 $BM\\perp CD$，垂足为点 $M$（图 2 红色虚线），延长 $AE$ 交 $BM$ 于点 $N$（图 2 蓝色虚线）",
          "$\\because AE\\perp ED$，$ED\\perp CD$，$BM\\perp CD$",
          "$\\therefore \\angle DEN=\\angle EDM=\\angle NMD=90^\\circ$",
          "$\\therefore$ 四边形 $NMDE$ 是矩形，$\\therefore NE=MD$，$\\angle ANB=90^\\circ$",
          "在 $\\text{Rt}\\triangle BMC$ 中，$\\angle BMC=90^\\circ$，$\\angle BCD=45^\\circ$",
          "$\\therefore \\angle CBM=90^\\circ-45^\\circ=45^\\circ$",
          "$\\therefore \\angle ABN=\\angle ABC-\\angle CBM=122^\\circ-45^\\circ=77^\\circ$"
        ],
        "why": "题目参考数据正好给了 $77^\\circ$ 的三角函数值，看见 $122^\\circ-45^\\circ=77^\\circ$ 就说明辅助线完全画对了。"
      },
      {
        "title": "（2）乙同学：算 $CM$、$AN$ 并求出 $AE$",
        "work": [
          "在 $\\text{Rt}\\triangle BMC$ 中，$BC=41\\,\\text{cm}$，$\\angle BCD=45^\\circ$",
          "$CM=BC\\cdot\\cos 45^\\circ=41\\times\\dfrac{\\sqrt{2}}{2}\\approx 41\\times\\dfrac{1.414}{2}=41\\times0.707=28.987\\,\\text{cm}$",
          "在 $\\text{Rt}\\triangle ANB$ 中，$\\angle ANB=90^\\circ$，$AB=61\\,\\text{cm}$，$\\angle ABN=77^\\circ$",
          "$AN=AB\\cdot\\sin 77^\\circ\\approx 61\\times0.974=59.414\\,\\text{cm}$",
          "$\\because NE=MD=CD-CM$",
          "$\\therefore AE=AN-NE=AN-(CD-CM)=CM+AN-CD$",
          "代入得 $AE\\approx 28.987+59.414-78.5=9.901\\approx 9.90\\,\\text{cm}$",
          "答：乙同学的成绩约为 $9.90\\,\\text{cm}$。"
        ]
      }
    ],
    "pitfalls": [
      "题目要求精确到 $0.01\\,\\text{cm}$，$9.90$ 末尾的 $0$ 不能省略写成 $9.9$。"
    ],
    "summary": "解直角三角形实际应用题，参考数据给了哪个角（如 $77^\\circ$），就想办法作垂线把那个角拆出来。"
  },
  "25": {
    "answer": "（1）$y_1=-\\dfrac{1}{5}(x-7)^2+10\\,(1\\le x\\le 12)$；$y_2=\\begin{cases}\\dfrac{4}{5}x+\\dfrac{6}{5}&(1\\le x\\le 8)\\\\-x+\\dfrac{78}{5}&(8<x\\le 12)\\end{cases}$；（2）$5$ 月份这种产品每件的销售利润最大，最大为 $4$ 元",
    "knowledge": [
      {
        "name": "二次函数顶点式与分段一次函数",
        "content": "已知顶点 $(h, k)$ 时直接设顶点式 $y=a(x-h)^2+k$，再代入另一个点求 $a$。折线由两条线段组成，按拐点横坐标分段用待定系数法求解。"
      },
      {
        "name": "销售利润公式",
        "content": "每件销售利润 $=$ 销售单价 $-$ 生产成本，即 $y=y_1-y_2$。"
      }
    ],
    "keys": [
      {
        "q": "$7$ 月份该产品的销售单价最高，为 $10$ 元/件",
        "m": "抛物线 $ABC$ 的顶点坐标是 $B(7, 10)$，可直接设顶点式。",
        "at": [
          [
            1,
            "设 $y_1=a(x-7)^2+10$"
          ]
        ]
      },
      {
        "q": "点 C(12,5)、D(1,2)、E(8, 38/5)、F(12, 18/5)",
        "src": "题图",
        "m": "读出图像上四个关键端点坐标，分别代入求抛物线与两段折线。",
        "at": [
          [
            1,
            "把 $C(12,5)$ 代入"
          ],
          [
            2,
            "经过 $D(1,2)$、$E\\left(8,\\dfrac{38}{5}\\right)$"
          ],
          [
            3,
            "经过 $E\\left(8,\\dfrac{38}{5}\\right)$、$F\\left(12,\\dfrac{18}{5}\\right)$"
          ]
        ]
      },
      {
        "q": "从 $1$ 月份到 $8$ 月份",
        "m": "取值范围是 $1\\le x\\le 8$，利润公式里的成本 $y_2$ 只能选第一段 $\\dfrac{4}{5}x+\\dfrac{6}{5}$。",
        "at": [
          [
            4,
            "当 $1\\le x\\le 8$ 时"
          ]
        ]
      },
      {
        "goal": true,
        "q": "问几月份这种产品每件的销售利润最大，最大时多少元",
        "m": "算出二次函数 $y=y_1-y_2$ 的对称轴，确认在 $1\\sim 8$ 范围内后求最大值。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "$y_{\\text{最大}}=4$"
    ],
    "idea": "第（1）问由顶点 $B(7,10)$ 和点 $C(12,5)$ 求抛物线 $y_1$，再由 $D, E, F$ 坐标分两段求折线 $y_2$；第（2）问在 $1\\le x\\le 8$ 内用 $y_1-y_2$ 得到开口向下的二次函数，配方求最大值。",
    "steps": [
      {
        "title": "（1）求抛物线 $y_1$ 的函数关系式",
        "work": [
          "由题意知抛物线顶点为 $B(7, 10)$，设 $y_1=a(x-7)^2+10$",
          "由题图读出点 $C(12, 5)$ 在抛物线上，把 $C(12,5)$ 代入：",
          "$5=a(12-7)^2+10$",
          "$25a=-5$，解得 $a=-\\dfrac{1}{5}$",
          "$\\therefore y_1=-\\dfrac{1}{5}(x-7)^2+10\\,(1\\le x\\le 12)$"
        ]
      },
      {
        "title": "（1）求折线 $DE$ 段（$1\\le x\\le 8$）的解析式",
        "work": [
          "当 $1\\le x\\le 8$ 时，设 $y_2=kx+b$",
          "由题图知线段 $DE$ 经过 $D(1,2)$、$E\\left(8,\\dfrac{38}{5}\\right)$，代入得：",
          "$\\begin{cases}k+b=2\\\\8k+b=\\dfrac{38}{5}\\end{cases}$",
          "下式减上式得 $7k=\\dfrac{28}{5}$，解得 $k=\\dfrac{4}{5}$，代入得 $b=2-\\dfrac{4}{5}=\\dfrac{6}{5}$",
          "$\\therefore y_2=\\dfrac{4}{5}x+\\dfrac{6}{5}\\,(1\\le x\\le 8)$"
        ]
      },
      {
        "title": "（1）求折线 $EF$ 段（$8<x\\le 12$）的解析式",
        "work": [
          "当 $8<x\\le 12$ 时，设 $y_2=mx+n$",
          "由题图知线段 $EF$ 经过 $E\\left(8,\\dfrac{38}{5}\\right)$、$F\\left(12,\\dfrac{18}{5}\\right)$，代入得：",
          "$\\begin{cases}8m+n=\\dfrac{38}{5}\\\\12m+n=\\dfrac{18}{5}\\end{cases}$",
          "下式减上式得 $4m=-4$，解得 $m=-1$，代入得 $n=\\dfrac{38}{5}+8=\\dfrac{78}{5}$",
          "$\\therefore y_2=\\begin{cases}\\dfrac{4}{5}x+\\dfrac{6}{5}&(1\\le x\\le 8)\\\\-x+\\dfrac{78}{5}&(8<x\\le 12)\\end{cases}$"
        ]
      },
      {
        "title": "（2）列 $1\\sim 8$ 月份的利润函数并求最大值",
        "work": [
          "设每件销售利润为 $y$ 元。当 $1\\le x\\le 8$ 时：",
          "$y=y_1-y_2=-\\dfrac{1}{5}(x-7)^2+10-\\left(\\dfrac{4}{5}x+\\dfrac{6}{5}\\right)$",
          "展开得 $y=-\\dfrac{1}{5}(x^2-14x+49)+10-\\dfrac{4}{5}x-\\dfrac{6}{5}$",
          "合并同类项：$y=-\\dfrac{1}{5}x^2+\\left(\\dfrac{14}{5}-\\dfrac{4}{5}\\right)x+\\left(-\\dfrac{49}{5}+\\dfrac{50}{5}-\\dfrac{6}{5}\\right)=-\\dfrac{1}{5}x^2+2x-1$",
          "配方得 $y=-\\dfrac{1}{5}(x-5)^2+4$",
          "$\\because -\\dfrac{1}{5}<0$，且 $x=5$ 在 $1\\le x\\le 8$ 内且为整数月份",
          "$\\therefore$ 当 $x=5$ 时，$y_{\\text{最大}}=4$",
          "答：从 $1$ 月份到 $8$ 月份，$5$ 月份这种产品每件的销售利润最大，最大为 $4$ 元。"
        ],
        "why": "记得核对取最值时的 $x=5$ 既在 $1\\sim 8$ 范围内，又是整数月份。"
      }
    ],
    "pitfalls": [
      "写 $y_2$ 时一定要写明两段的自变量取值范围 $1\\le x\\le 8$ 和 $8<x\\le 12$。",
      "减 $y_2$ 时整个式子必须加括号，漏括号会把 $-\\dfrac{6}{5}$ 错算成 $+\\dfrac{6}{5}$。"
    ],
    "summary": "折线函数按拐点分段求，利润问题用 $y_1-y_2$ 展开合并后配方，务必检查对称轴是否在给定区间内。"
  },
  "26": {
    "answer": "（1）证明见步骤；（2）$BF=\\dfrac{10}{3}$",
    "knowledge": [
      {
        "name": "切线的性质定理",
        "content": "圆的切线垂直于经过切点的半径（见切线，连切点得垂直）。"
      },
      {
        "name": "全等转移线段与平行线“8字形”相似",
        "content": "角平分线配双垂直构造全等三角形转移线段；平行线截两条相交线段一定构成“8字形”相似三角形。"
      }
    ],
    "keys": [
      {
        "q": "直线 $l$ 与 $\\odot O$ 相切于点 $D$",
        "m": "连接圆心与切点 $OD$，立刻得 $OD\\perp l$，与 $BE\\perp l$ 推出 $OD\\parallel BE$。",
        "at": [
          [
            1,
            "$\\therefore OD\\perp l$"
          ],
          [
            1,
            "$\\therefore OD\\parallel BE$"
          ]
        ]
      },
      {
        "q": "$DF=2$",
        "m": "$DF$ 与要求的 $BF$ 都在弦 $BD$ 上，由 $OD\\parallel BE$ 构成的 $\\triangle ODF\\sim\\triangle EBF$ 中只要算出 $OD:BE$ 就能求 $BF$。",
        "at": [
          [
            4,
            "$\\therefore \\dfrac{DF}{BF}=\\dfrac{OD}{BE}$"
          ]
        ]
      },
      {
        "q": "$\\cos\\angle ABC=\\dfrac{2}{3}$",
        "m": "由 $OD\\parallel BE$ 把 $\\angle ABC$ 移成 $\\angle GOD$，作 $DG\\perp AB$ 设半径为 $r$ 即可算出 $OG=\\dfrac{2}{3}r$。",
        "at": [
          [
            2,
            "$\\cos\\angle GOD=\\dfrac{OG}{OD}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $BF$ 的长",
        "m": "把 $BE$ 和 $OD$ 都用半径 $r$ 表示，代入相似比约掉 $r$ 即得 $BF$。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore BF=\\dfrac{10}{3}$"
    ],
    "idea": "第（1）问连接 $OD$（红虚线），用切线垂直证 $OD\\parallel BE$ 再结合半径相等证角平分线；第（2）问作 $DG\\perp AB$（蓝虚线），设半径为 $r$ 算出 $BG=\\dfrac{5}{3}r$，再证 $\\triangle DBG\\cong\\triangle DBE$ 得 $BE=\\dfrac{5}{3}r$，最后由 $\\triangle ODF\\sim\\triangle EBF$ 求出 $BF$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 264\"><polygon points=\"165.0,162.0 113.0,103.9 161.8,125.7\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><polygon points=\"156.3,65.1 243.0,162.0 161.8,125.7\" fill=\"#2563eb\" fill-opacity=\"0.13\"/><circle cx=\"165.0\" cy=\"162.0\" r=\"78.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"87.0\" y1=\"162.0\" x2=\"243.0\" y2=\"162.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"81.7\" y1=\"131.9\" x2=\"184.7\" y2=\"39.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"243.0\" y1=\"162.0\" x2=\"156.3\" y2=\"65.1\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"243.0\" y1=\"162.0\" x2=\"113.0\" y2=\"103.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"165.0\" y1=\"162.0\" x2=\"156.3\" y2=\"65.1\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"165.0\" y1=\"162.0\" x2=\"113.0\" y2=\"103.9\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><line x1=\"113.0\" y1=\"103.9\" x2=\"113.0\" y2=\"162.0\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><polyline points=\"113.0,152.0 123.0,152.0 123.0,162.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"71.0\" y=\"168.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"251.0\" y=\"168.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"160.0\" y=\"181.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"107.0\" y=\"181.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><text x=\"95.0\" y=\"99.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"142.3\" y=\"57.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"181.7\" y=\"82.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"168.8\" y=\"121.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">F</text><text x=\"188.7\" y=\"45.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l</text></svg>",
        "caption": "连接 $OD$（红虚线）并作 $DG\\perp AB$（蓝虚线）：红底 $\\triangle ODF$ 与蓝底 $\\triangle EBF$ 构成“8字形”相似",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $OD$（连切点垂直 $l$）与红底 $\\triangle ODF$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝虚线 $DG\\perp AB$（用 $\\cos\\angle GOD=\\dfrac{2}{3}$ 算 $OG$）与蓝底 $\\triangle EBF$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）连接 $OD$，证明 $BD$ 平分 $\\angle ABC$",
        "work": [
          "连接 $OD$（图中红色虚线）",
          "$\\because$ 直线 $l$ 与 $\\odot O$ 相切于点 $D$",
          "$\\therefore OD\\perp l$，即 $\\angle ODE=90^\\circ$（圆的切线垂直于过切点的半径）",
          "$\\because BE\\perp l$，$\\therefore \\angle BED=90^\\circ$",
          "$\\therefore \\angle ODE+\\angle BED=180^\\circ$，$\\therefore OD\\parallel BE$（同旁内角互补，两直线平行）",
          "$\\therefore \\angle ODB=\\angle DBC$（两直线平行，内错角相等）",
          "$\\because OB=OD$（同圆的半径相等），$\\therefore \\angle ODB=\\angle OBD$（等边对等角）",
          "$\\therefore \\angle OBD=\\angle DBC$，即 $BD$ 平分 $\\angle ABC$"
        ]
      },
      {
        "title": "（2）作 $DG\\perp AB$，用半径 $r$ 表示 $OG$ 和 $BG$",
        "work": [
          "过点 $D$ 作 $DG\\perp AB$，垂足为点 $G$（图中蓝色虚线），设 $\\odot O$ 的半径为 $r$",
          "$\\because OD\\parallel BE$，$\\therefore \\angle GOD=\\angle ABC$（两直线平行，同位角相等）",
          "在 $\\text{Rt}\\triangle DGO$ 中，$\\angle DGO=90^\\circ$，$OD=r$",
          "$\\cos\\angle GOD=\\dfrac{OG}{OD}=\\dfrac{2}{3}$，$\\therefore OG=\\dfrac{2}{3}r$",
          "$\\therefore BG=OG+OB=\\dfrac{2}{3}r+r=\\dfrac{5}{3}r$"
        ],
        "why": "因为 $\\cos\\angle ABC$ 是比值，设半径为 $r$ 就能把 $OG, BG, BE$ 全部写成 $r$ 的倍数，最后比值里 $r$ 会自动约掉。"
      },
      {
        "title": "（2）证全等把 $BG$ 转移到 $BE$",
        "work": [
          "在 $\\triangle DBG$ 和 $\\triangle DBE$ 中：",
          "$\\begin{cases}\\angle DGB=\\angle DEB=90^\\circ\\\\\\angle DBG=\\angle DBE\\\\DB=DB\\end{cases}$",
          "$\\therefore \\triangle DBG\\cong\\triangle DBE\\,(\\text{AAS})$",
          "$\\therefore BE=BG=\\dfrac{5}{3}r$（全等三角形的对应边相等）"
        ],
        "why": "第（1）问已经证明 $BD$ 是角平分线，又刚作了 $DG\\perp AB$ 配合题中 $DE\\perp BE$，角平分线双垂直立刻全等！"
      },
      {
        "title": "（2）用“8字形”相似求出 $BF$",
        "work": [
          "$\\because OD\\parallel BE$",
          "$\\therefore \\angle ODF=\\angle EBF$，$\\angle OFD=\\angle EFB$",
          "$\\therefore \\triangle ODF\\sim\\triangle EBF$（两角分别相等的两个三角形相似）",
          "$\\therefore \\dfrac{DF}{BF}=\\dfrac{OD}{BE}$（相似三角形对应边成比例）",
          "代入 $DF=2$，$OD=r$，$BE=\\dfrac{5}{3}r$：",
          "$\\dfrac{2}{BF}=\\dfrac{r}{\\frac{5}{3}r}=\\dfrac{3}{5}$",
          "解得 $3\\cdot BF=10$",
          "$\\therefore BF=\\dfrac{10}{3}$"
        ]
      }
    ],
    "summary": "圆中切线配垂直必出平行线；已知角平分线和余弦值，设半径 $r$ 作垂线，用全等转边再用平行线“8字形”相似收尾。"
  },
  "27": {
    "answer": "（1）二次函数表达式为 $y=-x^2+2x+3$，直线 $BC$ 表达式为 $y=-x+3$；（2）① $D(2,3)$；② 点 $N$ 的纵坐标为 $2+\\sqrt{3}$ 或 $2-\\sqrt{3}$",
    "knowledge": [
      {
        "name": "抛物线交点式与竖直线段长（铅垂高）",
        "content": "过 $x$ 轴上 $(x_1, 0)$、$(x_2, 0)$ 且二次项系数为 $a$ 的抛物线可直接写成 $y=a(x-x_1)(x-x_2)$。同一条铅垂线上两点距离等于“上纵坐标 $-$ 下纵坐标”。"
      },
      {
        "name": "关于 $45^\\circ$ 直线的轴对称转化",
        "content": "直线 $BC$ 与坐标轴夹角为 $45^\\circ$，竖直线（平行于 $y$ 轴）关于 $45^\\circ$ 直线的对称直线必是水平线（平行于 $x$ 轴），反之亦然。"
      }
    ],
    "keys": [
      {
        "q": "经过 $A(-1,0)$，$B(3,0)$ 两点",
        "m": "已知与 $x$ 轴两交点及 $a=-1$，直接用交点式写出抛物线。",
        "at": [
          [
            1,
            "$y=-(x+1)(x-3)=-x^2+2x+3$"
          ]
        ]
      },
      {
        "q": "第一象限内图象上的一点",
        "m": "点 $D$ 横坐标 $m$ 满足 $0<m<3$，解出 $m=3$ 时要舍去。",
        "at": [
          [
            2,
            "解得 $m=2$ 或 $m=3$"
          ]
        ]
      },
      {
        "q": "$DE=\\sqrt{2}BE$",
        "m": "$BO=OC=3$ 说明 $\\triangle OBC$ 是等腰直角三角形，斜边 $BE=\\sqrt{2}\\cdot EF$，所以 $\\sqrt{2}BE$ 直接化为整数倍 $2(3-m)$。",
        "at": [
          [
            2,
            "$\\therefore \\sqrt{2}BE=2(3-m)$"
          ]
        ]
      },
      {
        "q": "点 $N$ 为点 $M$ 关于直线 $BC$ 的对称点，当点 $N$ 落在直线 $l$ 上时",
        "m": "直线 $l: x=2$ 是竖直线，它关于倾角 $45^\\circ$ 的直线 $BC$ 对称后会变成过 $E(2,1)$ 的水平线 $y=1$，所以点 $M$ 必在 $y=1$ 上。",
        "at": [
          [
            3,
            "点 $M$ 的纵坐标一定等于 $1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $N$ 的纵坐标",
        "m": "求出两个满足 $y_M=1$ 的点 $M$，再按对称算出对应的两个 $y_N$（不能漏掉 $N$ 在 $E$ 下方的情况）。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "点 $N$ 的纵坐标为 $2+\\sqrt{3}$ 或 $2-\\sqrt{3}$"
    ],
    "idea": "第（1）问用交点式求抛物线与直线 $BC$；第（2）①问利用 $\\angle OBC=45^\\circ$ 把 $\\sqrt{2}BE$ 化成 $2(3-m)$ 解出 $D(2,3)$；第（2）②问抓住直线 $BC$ 倾角 $45^\\circ$，把“$N$ 在竖直线 $x=2$ 上”转化为“$M$ 在水平线 $y=1$ 上”，求出两个 $M$ 点再分别求对称点 $N$ 的纵坐标（图中蓝、绿两组对称点）。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 256\"><line x1=\"25\" y1=\"210\" x2=\"340\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M 342 210 l -7 -3.5 v 7 z\" fill=\"#1f2937\"/><line x1=\"115\" y1=\"245\" x2=\"115\" y2=\"14\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M 115 10 l -3.5 7 h 7 z\" fill=\"#1f2937\"/><path d=\"M 55.0 252.0 L 60.0 230.5 L 65.0 210.0 L 70.0 190.5 L 75.0 172.0 L 80.0 154.5 L 85.0 138.0 L 90.0 122.5 L 95.0 108.0 L 100.0 94.5 L 105.0 82.0 L 110.0 70.5 L 115.0 60.0 L 120.0 50.5 L 125.0 42.0 L 130.0 34.5 L 135.0 28.0 L 140.0 22.5 L 145.0 18.0 L 150.0 14.5 L 155.0 12.0 L 160.0 10.5 L 165.0 10.0 L 170.0 10.5 L 175.0 12.0 L 180.0 14.5 L 185.0 18.0 L 190.0 22.5 L 195.0 28.0 L 200.0 34.5 L 205.0 42.0 L 210.0 50.5 L 215.0 60.0 L 220.0 70.5 L 225.0 82.0 L 230.0 94.5 L 235.0 108.0 L 240.0 122.5 L 245.0 138.0 L 250.0 154.5 L 255.0 172.0 L 260.0 190.5 L 265.0 210.0 L 270.0 230.5 L 275.0 252.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"90.0\" y1=\"35.0\" x2=\"285.0\" y2=\"230.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"215.0\" y1=\"5.0\" x2=\"215.0\" y2=\"235.0\" stroke=\"#64748b\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/><line x1=\"78.4\" y1=\"160.0\" x2=\"251.6\" y2=\"160.0\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"5 3\"/><line x1=\"78.4\" y1=\"160.0\" x2=\"215.0\" y2=\"23.4\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><line x1=\"251.6\" y1=\"160.0\" x2=\"215.0\" y2=\"196.6\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><circle cx=\"78.4\" cy=\"160.0\" r=\"3.5\" fill=\"#2563eb\"/><circle cx=\"215.0\" cy=\"23.4\" r=\"3.5\" fill=\"#2563eb\"/><circle cx=\"251.6\" cy=\"160.0\" r=\"3.5\" fill=\"#16a34a\"/><circle cx=\"215.0\" cy=\"196.6\" r=\"3.5\" fill=\"#16a34a\"/><circle cx=\"215.0\" cy=\"160.0\" r=\"3\" fill=\"#e11d48\"/><text x=\"334\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"102\" y=\"20\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"101\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><text x=\"50.0\" y=\"227.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">A</text><text x=\"269.0\" y=\"227.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B</text><text x=\"99.0\" y=\"58.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><text x=\"221.0\" y=\"64.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">D</text><text x=\"221.0\" y=\"155.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">E</text><text x=\"221.0\" y=\"17.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#64748b\">l</text><text x=\"56.4\" y=\"154.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">M₁</text><text x=\"221.0\" y=\"27.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">N₁</text><text x=\"257.6\" y=\"164.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">M₂</text><text x=\"221.0\" y=\"201.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">N₂</text></svg>",
        "caption": "竖直线 $l: x=2$ 关于 $45^\\circ$ 直线 $BC$ 的对称线为红色水平虚线 $y=1$，与抛物线交于 $M_1, M_2$ 两点，分别对称得 $N_1, N_2$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线：水平线 $y=1$（直线 $l$ 关于 $BC$ 的对称直线），交点 $E(2,1)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝色：$M_1(1-\\sqrt{3}, 1)$ 与对称点 $N_1(2, 2+\\sqrt{3})$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "绿色：$M_2(1+\\sqrt{3}, 1)$ 与对称点 $N_2(2, 2-\\sqrt{3})$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）求二次函数和直线 $BC$ 的表达式",
        "work": [
          "$\\because$ 抛物线 $y=-x^2+bx+c$ 经过 $A(-1,0)$、$B(3,0)$",
          "$\\therefore$ 由交点式得 $y=-(x+1)(x-3)=-x^2+2x+3$",
          "令 $x=0$，得 $y=3$，$\\therefore C(0, 3)$",
          "设直线 $BC$ 的表达式为 $y=kx+d$，代入 $B(3,0)$、$C(0,3)$：",
          "$\\begin{cases}3k+d=0\\\\d=3\\end{cases}$，解得 $k=-1$，$d=3$",
          "$\\therefore$ 直线 $BC$ 的表达式为 $y=-x+3$"
        ]
      },
      {
        "title": "（2）① 利用 $\\angle OBC=45^\\circ$ 列方程求点 $D$ 的坐标",
        "work": [
          "设点 $D(m, -m^2+2m+3)$，其中 $0<m<3$，则点 $E(m, -m+3)$，直线 $l$ 与 $x$ 轴交于点 $F(m, 0)$",
          "$DE=(-m^2+2m+3)-(-m+3)=-m^2+3m$",
          "$\\because OB=OC=3$ 且 $\\angle BOC=90^\\circ$，$\\therefore \\angle OBC=45^\\circ$",
          "在等腰直角三角形 $EFB$ 中，$EF=FB=3-m$，$BE=\\sqrt{2}EF=\\sqrt{2}(3-m)$",
          "$\\therefore \\sqrt{2}BE=2(3-m)$",
          "由 $DE=\\sqrt{2}BE$，得 $-m^2+3m=2(3-m)$",
          "移项整理得 $m^2-5m+6=0$，因式分解得 $(m-2)(m-3)=0$",
          "解得 $m=2$ 或 $m=3$（舍去，因为点 $D$ 在第一象限内）",
          "把 $m=2$ 代入抛物线得 $y=-4+4+3=3$，$\\therefore D(2, 3)$，此时 $E(2, 1)$，直线 $l$ 为 $x=2$"
        ]
      },
      {
        "title": "（2）② 由 $45^\\circ$ 对称性锁定点 $M$ 必在水平线 $y=1$ 上",
        "work": [
          "直线 $l: x=2$ 与直线 $BC$ 交于点 $E(2, 1)$，由于 $l\\perp x$ 轴且 $\\angle OBC=45^\\circ$，所以 $l$ 与 $BC$ 的夹角为 $45^\\circ$",
          "因为点 $N$ 在直线 $l$ 上且点 $M$ 与点 $N$ 关于直线 $BC$ 对称，所以直线 $EM$ 与直线 $EN$（即 $l$）关于 $BC$ 对称",
          "两条对称线与 $BC$ 夹角都是 $45^\\circ$，故 $\\angle MEN=45^\\circ+45^\\circ=90^\\circ$，即 $EM\\perp l$",
          "$\\because l\\perp x$ 轴，$\\therefore EM\\parallel x$ 轴（图中红色水平虚线），故点 $M$ 的纵坐标一定等于 $1$（即 $y_M=y_E=1$）",
          "把 $y=1$ 代入抛物线 $y=-x^2+2x+3$：",
          "$-t^2+2t+3=1$，整理得 $t^2-2t-2=0$",
          "配方得 $(t-1)^2=3$，解得 $t_1=1-\\sqrt{3}$ 或 $t_2=1+\\sqrt{3}$"
        ],
        "why": "把竖直线 $l$ 整体关于 $45^\\circ$ 直线 $BC$ 翻折过去，立刻变成水平线 $y=1$，一下就把复杂的点对称化成最简单的“求抛物线与水平线交点”。"
      },
      {
        "title": "（2）② 分两种情况求点 $N$ 的纵坐标",
        "work": [
          "因为点 $M$、$N$ 关于 $BC$ 对称且 $E$ 在 $BC$ 上，所以 $EN=EM$，且 $M$ 在 $E$ 左侧时 $N$ 在 $E$ 上方，$M$ 在 $E$ 右侧时 $N$ 在 $E$ 下方：",
          "情况 1（图中蓝色）：当 $t_1=1-\\sqrt{3}$ 时，$M_1(1-\\sqrt{3}, 1)$ 在 $E(2,1)$ 左侧，$EM_1=2-(1-\\sqrt{3})=1+\\sqrt{3}$",
          "此时 $N_1$ 在 $E(2,1)$ 上方，$y_{N_1}=1+(1+\\sqrt{3})=2+\\sqrt{3}$",
          "情况 2（图中绿色）：当 $t_2=1+\\sqrt{3}$ 时，$M_2(1+\\sqrt{3}, 1)$ 在 $E(2,1)$ 右侧，$EM_2=(1+\\sqrt{3})-2=\\sqrt{3}-1$",
          "此时 $N_2$ 在 $E(2,1)$ 下方，$y_{N_2}=1-(\\sqrt{3}-1)=2-\\sqrt{3}$",
          "综上所述，点 $N$ 的纵坐标为 $2+\\sqrt{3}$ 或 $2-\\sqrt{3}$"
        ]
      }
    ],
    "check": "验算对称：直线 $BC$ 为 $x+y=3$。$M_1(1-\\sqrt{3}, 1)$ 与 $N_1(2, 2+\\sqrt{3})$ 的中点横纵坐标之和为 $\\dfrac{(1-\\sqrt{3})+2}{2}+\\dfrac{1+(2+\\sqrt{3})}{2}=3$（在 $BC$ 上），连线斜率为 $\\dfrac{1+\\sqrt{3}}{1+\\sqrt{3}}=1$（与 $BC$ 斜率 $-1$ 垂直）；同理 $M_2(1+\\sqrt{3}, 1)$ 与 $N_2(2, 2-\\sqrt{3})$ 也严格关于 $BC$ 对称。",
    "pitfalls": [
      "极易只画出 $M$ 在 $E$ 左侧的情况漏掉 $t_2=1+\\sqrt{3}$，或者忘了当 $M$ 在 $E$ 右侧时对称点 $N$ 落在 $E$ 的**下方**（要用 $1-EM$ 而不是 $1+EM$）。"
    ],
    "summary": "遇到倾角 $45^\\circ$ 的直线作对称轴，记住“竖直线 $\\leftrightarrow$ 水平线”，直接把动点轨迹对称过去求交点。"
  }
} };
})();
