/* 2023 年 10 月济南市历城区华山中学九年级（上）10 月月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-huashan-oct-2023"] = { q: {
  "1": {
    "answer": "D",
    "knowledge": [
      {
        "name": "一元二次方程的根的定义",
        "content": "能使一元二次方程左右两边相等的未知数的值，叫做这个方程的根。题目告诉我们某个数是方程的根，求方程里的未知字母时，把这个数代入方程的 $x$，就能列式求字母。"
      }
    ],
    "keys": [
      {
        "q": "$x=1$ 是关于 $x$ 的方程 $x^2+x+a=0$ 的一个根",
        "m": "把 $x=1$ 代入 $x^2+x+a=0$，左右两边相等，就能算出 $a$。",
        "at": [
          [
            1,
            "把 $x=1$ 代入方程 $x^2+x+a=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$a$ 的值",
        "m": "解关于 $a$ 的一元一次方程。"
      }
    ],
    "idea": "把已知的根 $x=1$ 直接代入方程，得到关于 $a$ 的一次方程，解出 $a$ 即可。",
    "steps": [
      {
        "title": "代入 $x=1$ 求 $a$",
        "work": [
          "把 $x=1$ 代入方程 $x^2+x+a=0$，得",
          "$1^2+1+a=0$（方程的根使方程左右两边相等）",
          "$2+a=0$（计算 $1^2+1=2$）",
          "$a=-2$（移项）"
        ],
        "why": "方程里除了 $x$ 只有 $a$ 不知道，代入已知的 $x=1$，方程就只剩一个未知数 $a$。"
      }
    ],
    "end": [
      1,
      "$a=-2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $1^2+1$ 错算成 $1$ 且移项漏变号，或直接把根 $x=1$ 当成了 $a$ 的值。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "算出 $2+a=0$ 后移项忘记变号，误写成了 $a=2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $1^2+1$ 漏加了一个 $1$，算成 $1+a=0$ 才会得到 $a=-1$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "当 $a=-2$ 时，方程为 $x^2+x-2=0$，代入 $x=1$ 得 $1+1-2=0$，等式成立。"
      }
    ],
    "pitfalls": [
      "移项时忘记改变符号，由 $2+a=0$ 错写成 $a=2$，导致错选 B。"
    ],
    "summary": "已知方程的一个根求待定字母：把根代入原方程，再解关于字母的方程。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "轴对称图形",
        "content": "把一个图形沿某一条直线折叠，直线两旁的部分能完全重合，这个图形就是轴对称图形，这条直线叫做对称轴。判断时先找能不能画出一条把左右或上下分成一模一样的直线。"
      },
      {
        "name": "中心对称图形",
        "content": "把一个图形绕着某一个点旋转 $180^\\circ$，旋转后的图形能和原来的图形完全重合，这个图形就是中心对称图形。判断时可以把图案倒过来（上下左右都颠倒）看是否和原来一样。"
      }
    ],
    "keys": [
      {
        "q": "既是轴对称图形，又是中心对称图形",
        "m": "两个条件必须同时满足：既能对折重合，又能绕中心旋转 $180^\\circ$ 重合，只满足一个的不符合。",
        "at": [
          [
            1,
            "先看能否沿某条直线对折重合（轴对称）"
          ],
          [
            2,
            "把图案绕中心旋转 $180^\\circ$（即上下颠倒）"
          ]
        ]
      }
    ],
    "idea": "逐个观察四个选项的图案，分别检查轴对称和旋转 $180^\\circ$ 后的样子，找出两条都满足的图案。",
    "steps": [
      {
        "title": "先筛选轴对称图形",
        "work": [
          "先看能否沿某条直线对折重合（轴对称）",
          "图 A 沿竖直中线对折，左右两边完全重合，是轴对称图形",
          "图 B（六瓣雪花）沿竖直中线或水平中线对折，两边完全重合，是轴对称图形",
          "图 C 沿竖直中线对折，左右两边完全重合，是轴对称图形",
          "图 D 内部四个直角三角形像风车一样同向旋绕，找不到一条直线使对折后重合，不是轴对称图形"
        ],
        "why": "先用轴对称排除不符合的选项，可以缩小检查范围。"
      },
      {
        "title": "再检查中心对称图形",
        "work": [
          "把图案绕中心旋转 $180^\\circ$（即上下颠倒），看能否与原图重合",
          "图 A 上方是一片花瓣、下方是尖角，旋转 $180^\\circ$ 后花瓣朝下、三角形底边朝下，不能与原图重合，不是中心对称图形",
          "图 B 上下对称且左右对称，六个雪花瓣均匀分布，旋转 $180^\\circ$ 后每一瓣都落到对面同样形状的位置上，是中心对称图形",
          "图 C 上方是一个菱形、下方是两个菱形，旋转 $180^\\circ$ 后变成上方两个菱形、下方一个菱形，不能与原图重合，不是中心对称图形",
          "只有图 B 同时满足轴对称和中心对称，选 B"
        ],
        "why": "判断中心对称最直观的办法就是想象把图案倒过来看，看上下方向有没有变。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "只有图 B 同时满足轴对称和中心对称，选 B"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "图 A 是轴对称图形，但图 A 是三等分旋转结构，旋转 $180^\\circ$ 后上下颠倒，不能重合，不是中心对称图形。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "六瓣雪花既可以沿对称轴对折重合，也可以绕中心旋转 $180^\\circ$ 与原图重合。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "图 C 是轴对称图形，但旋转 $180^\\circ$ 后上面的单个菱形转到下面，与原图不同，不是中心对称图形。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "图 D 绕中心旋转 $180^\\circ$ 能与原图重合，是中心对称图形，但对折不能重合，不是轴对称图形。"
      }
    ],
    "pitfalls": [
      "把三等分分布的图案（图 A、图 C）误当成中心对称图形。奇数瓣（如 $3$ 瓣、$5$ 瓣）图案旋转 $180^\\circ$ 后上下方向会反转，不能与原图重合，不是中心对称图形。"
    ],
    "summary": "同时判断轴对称和中心对称：找对折线看轴对称，倒过来看中心对称，偶数瓣均匀图案通常两样都满足。"
  },
  "3": {
    "answer": "C",
    "knowledge": [
      {
        "name": "配方法解一元二次方程",
        "content": "二次项系数为 $1$ 时，先把常数项移到等号右边，再在方程两边同时加上一次项系数一半的平方，把左边写成完全平方式 $(x+m)^2=n$ 的形式。题目要求配方变形或解方程时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-6x+4=0$",
        "m": "二次项系数已经是 $1$，一次项系数是 $-6$，$-6$ 的一半是 $-3$，平方是 $9$。",
        "at": [
          [
            1,
            "$x^2-6x=-4$"
          ],
          [
            2,
            "一次项系数 $-6$ 的一半是 $-3$，$(-3)^2=9$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "配方后得的方程",
        "m": "化成形如 $(x-m)^2=n$ 的式子。"
      }
    ],
    "idea": "先把常数项 $4$ 移到等号右边，再在两边同时加上一次项系数 $-6$ 一半的平方 $9$，把左边写成完全平方式。",
    "steps": [
      {
        "title": "移项",
        "work": [
          "$x^2-6x+4=0$",
          "$x^2-6x=-4$（把常数项 $4$ 移到等号右边，要变号）"
        ],
        "why": "把含 $x$ 的项留在左边，常数项移到右边，方便左边单独凑完全平方。"
      },
      {
        "title": "两边同时加 $9$ 配方",
        "work": [
          "一次项系数 $-6$ 的一半是 $-3$，$(-3)^2=9$",
          "$x^2-6x+9=-4+9$（等式两边同时加 $9$，等式仍成立）",
          "$(x-3)^2=5$（左边逆用完全平方公式 $a^2-2ab+b^2=(a-b)^2$，右边 $-4+9=5$）"
        ],
        "why": "加上一次项系数一半的平方，左边就能正好写成一个括号的平方。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$(x-3)^2=5$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "一次项是 $-6x$，配方后括号里应是减号 $(x-3)^2$，写成 $(x+3)^2$ 把符号弄反了。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "左边加了 $9$，右边却错减了 $9$，算成 $-4-9=-13$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "移项得 $-4$，两边同加 $9$ 后右边为 $-4+9=5$，左边为 $(x-3)^2$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把常数项 $4$ 移到右边时忘记变号，算成 $4+9=13$。"
      }
    ],
    "check": "把 $(x-3)^2=5$ 展开得 $x^2-6x+9=5$，移项得 $x^2-6x+4=0$，与原方程完全一致。",
    "pitfalls": [
      "移项时忘记把 $+4$ 变成 $-4$，会错算出 $4+9=13$ 而错选 D。",
      "只在左边加 $9$、右边忘加或错减 $9$，会错选 B。"
    ],
    "summary": "配方法三步走：化二次项系数为 $1$，移常数项到右边，两边同加一次项系数一半的平方。"
  },
  "4": {
    "answer": "B",
    "knowledge": [
      {
        "name": "一元二次方程的定义",
        "content": "形如 $ax^2+bx+c=0$ 的方程，只有满足二次项系数 $a\\ne 0$，才是一元二次方程。题目里出现“一元二次方程”且二次项系数含有字母时，必须先写 $a\\ne 0$。"
      },
      {
        "name": "一元二次方程根的判别式",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne 0$），判别式 $\\Delta=b^2-4ac$。当 $\\Delta\\ge 0$ 时，方程有实数根（其中 $\\Delta>0$ 有两个不相等的实数根，$\\Delta=0$ 有两个相等的实数根）；当 $\\Delta<0$ 时，方程没有实数根。"
      }
    ],
    "keys": [
      {
        "q": "一元二次方程",
        "m": "易漏条件：二次项系数不能等于 $0$，即 $k+1\\ne 0$。",
        "at": [
          [
            1,
            "$\\because$ 方程是一元二次方程"
          ]
        ]
      },
      {
        "q": "$(k+1)x^2+2x-1=0$",
        "m": "对应系数 $a=k+1$，$b=2$，$c=-1$，代入判别式时不要漏掉 $c$ 的负号。",
        "at": [
          [
            2,
            "方程中 $a=k+1$，$b=2$，$c=-1$"
          ]
        ]
      },
      {
        "q": "有实数根",
        "m": "“有实数根”包含两个相等和两个不相等两种情况，所以判别式 $\\Delta\\ge 0$，不能漏掉等号。",
        "at": [
          [
            2,
            "$\\because$ 方程有实数根"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$k$ 的取值范围",
        "m": "把两个条件的结果合在一起写出最终范围。"
      }
    ],
    "idea": "先由“一元二次方程”列出二次项系数不为 $0$，再由“有实数根”列出 $\\Delta\\ge 0$，最后把两个条件合并。",
    "steps": [
      {
        "title": "由一元二次方程定义求限制条件",
        "work": [
          "$\\because$ 方程是一元二次方程",
          "$\\therefore$ 二次项系数 $k+1\\ne 0$（一元二次方程的二次项系数不能为 $0$）",
          "$\\therefore k\\ne -1$（移项）"
        ],
        "why": "二次项系数里藏着字母 $k$，如果 $k=-1$，二次项就消失了，不再是一元二次方程。"
      },
      {
        "title": "由判别式 $\\Delta\\ge 0$ 求 $k$ 的范围",
        "work": [
          "方程中 $a=k+1$，$b=2$，$c=-1$",
          "$\\because$ 方程有实数根",
          "$\\therefore\\Delta=b^2-4ac\\ge 0$（一元二次方程有实数根的条件）",
          "$2^2-4(k+1)(-1)\\ge 0$（代入 $a$，$b$，$c$ 的值）",
          "$4+4(k+1)\\ge 0$（$-4\\times(-1)=+4$）",
          "$4+4k+4\\ge 0$（去括号）",
          "$4k+8\\ge 0$（合并同类项）",
          "$4k\\ge -8$（移项）",
          "$k\\ge -2$（两边同时除以 $4$，正数不变号）",
          "综合 $k\\ne -1$ 和 $k\\ge -2$，得 $k\\ge -2$ 且 $k\\ne -1$"
        ],
        "why": "方程有实数根就用判别式大于等于 $0$ 来列不等式。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "综合 $k\\ne -1$ 和 $k\\ge -2$，得 $k\\ge -2$ 且 $k\\ne -1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只算了 $\\Delta\\ge 0$，漏掉了“一元二次方程”要求的二次项系数 $k+1\\ne 0$，把 $k=-1$ 包含了进去。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "既满足判别式 $\\Delta=4k+8\\ge 0$（即 $k\\ge -2$），又排除了使二次项系数为 $0$ 的 $k=-1$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "解 $4k+8\\ge 0$ 移项时忘记变号，错写成 $4k\\ge 8$ 得到 $k\\ge 2$，且漏掉了 $k\\ne -1$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把“有实数根”的条件 $\\Delta\\ge 0$ 错写成了 $\\Delta\\le 0$（或解 $4k\\ge -8$ 时错误地改变了不等号方向），并且漏掉了 $k\\ne -1$。"
      }
    ],
    "pitfalls": [
      "只看“有实数根”列 $\\Delta\\ge 0$，忘了检查二次项系数 $k+1\\ne 0$，这是最容易错选 A 的地方。",
      "把 $c=-1$ 错当成 $c=1$ 代入 $b^2-4ac$，会算错不等号方向。"
    ],
    "summary": "已知一元二次方程根的情况求字母范围：先查二次项系数不为 $0$，再列判别式不等式，最后取公共范围。"
  },
  "5": {
    "answer": "A",
    "knowledge": [
      {
        "name": "等可能事件的概率公式",
        "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么事件 $A$ 发生的概率为 $P(A)=\\dfrac{m}{n}$。已知球的总个数和摸到某种颜色球的概率，求该颜色球的个数时，用总个数乘概率。"
      }
    ],
    "keys": [
      {
        "q": "$16$ 个除颜色外其他完全相同的球",
        "m": "每个球被摸到的机会相等，总个数 $16$ 做分母。",
        "at": [
          [
            1,
            "共有 $16$ 个除颜色外完全相同的球"
          ]
        ]
      },
      {
        "q": "摸到黑球的概率为 $\\frac{3}{4}$",
        "m": "黑球个数占总个数 $16$ 的 $\\dfrac{3}{4}$。",
        "at": [
          [
            1,
            "$\\dfrac{x}{16}=\\dfrac{3}{4}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计袋中黑球的个数",
        "m": "设黑球个数为 $x$，列方程求出 $x$。"
      }
    ],
    "idea": "用“黑球个数除以球的总个数等于摸到黑球的概率”列出方程求解。",
    "steps": [
      {
        "title": "列方程求黑球个数",
        "work": [
          "共有 $16$ 个除颜色外完全相同的球，设袋中黑球的个数为 $x$",
          "$\\dfrac{x}{16}=\\dfrac{3}{4}$（摸到黑球的概率等于黑球个数除以总个数）",
          "$x=16\\times\\dfrac{3}{4}$（两边同时乘 $16$）",
          "$x=12$"
        ],
        "why": "$16$ 个球除颜色外完全相同，每个球被摸到的可能性一样，可以直接用个数比表示概率。"
      }
    ],
    "end": [
      1,
      "$x=12$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$12$ 个黑球在 $16$ 个球中占 $\\dfrac{12}{16}=\\dfrac{3}{4}$，与题目概率一致。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "如果有 $6$ 个黑球，摸到黑球的概率为 $\\dfrac{6}{16}=\\dfrac{3}{8}$，不是 $\\dfrac{3}{4}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把黑球概率 $\\dfrac{3}{4}$ 错当成了白球比例，算出了非黑球的个数 $16\\times\\left(1-\\dfrac{3}{4}\\right)=4$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "总球数和摸到黑球的概率都已经确定，黑球个数可以直接算出，不是不能确定。"
      }
    ],
    "pitfalls": [
      "把总个数除以概率，算成 $16\\div\\dfrac{3}{4}$，结果大于 $16$ 一定不对；部分个数等于总数乘概率。"
    ],
    "summary": "已知总个数和概率求某类物品的个数：用总个数直接乘概率。"
  },
  "6": {
    "answer": "D",
    "knowledge": [
      {
        "name": "特殊平行四边形的对角线性质与判定",
        "content": "平行四边形的对角线互相平分；矩形的对角线相等且互相平分；菱形的对角线互相垂直平分且平分每组对角；正方形的对角线相等且互相垂直平分。判定矩形或正方形时，必须先具备平行四边形的前提，不能只看对角线相等或垂直。"
      }
    ],
    "keys": [
      {
        "q": "正确的是",
        "m": "找出没有反例、条件完整且符合性质的那一项。",
        "at": [
          [
            1,
            "逐项检查每个说法的前提条件和性质"
          ]
        ]
      }
    ],
    "idea": "逐个对照平行四边形、矩形、菱形、正方形的对角线性质与判定条件，给错误的说法举出反例。",
    "steps": [
      {
        "title": "逐项辨析对角线性质与判定",
        "work": [
          "逐项检查每个说法的前提条件和性质",
          "A 项说“对角线相等的四边形是矩形”：缺少“平行四边形”前提，等腰梯形的对角线也相等，但不是矩形，所以 A 错误",
          "B 项说“对角线互相垂直的四边形是正方形”：缺少“平行四边形”和“对角线相等”两个条件，一般菱形（或对角线互相垂直的任意四边形）都不是正方形，所以 B 错误",
          "C 项说“平行四边形的对角线平分一组对角”：只有菱形（及正方形）的对角线才平分每一组对角，一般邻边不相等的平行四边形的对角线不平分对角，所以 C 错误",
          "D 项说“矩形的对角线相等且互相平分”：矩形既是特殊的平行四边形（对角线互相平分），又具有对角线相等的性质，所以 D 正确"
        ],
        "why": "特殊四边形的概念题，最容易漏掉“平行四边形”这个前提，或把菱形的性质安到一般平行四边形上。"
      }
    ],
    "end": [
      1,
      "所以 D 正确"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "反例：等腰梯形的对角线相等，但不是矩形。应为“对角线相等的平行四边形是矩形”。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "反例：非正方形的菱形对角线互相垂直，但不是正方形。应为“对角线互相垂直平分且相等的四边形是正方形”。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "邻边不相等的平行四边形（如一般长方形），对角线不会把对角分成相等的两半；“对角线平分一组对角”是菱形的性质。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "矩形继承了平行四边形“对角线互相平分”的性质，且自身满足“对角线相等”。"
      }
    ],
    "pitfalls": [
      "看到“对角线相等”就想到矩形，漏看前面写的是“四边形”而不是“平行四边形”，容易错选 A。"
    ],
    "summary": "判断四边形真假命题：先盯住主语是“四边形”还是“平行四边形”，再想有没有反例（如等腰梯形、一般菱形）。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。当 $a\\parallel b\\parallel c$ 截直线 $m$，$n$ 得交点 $A$，$B$，$C$ 和 $D$，$E$，$F$ 时，有 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$。题目出现三条平行线截出多段线段时直接用。"
      }
    ],
    "keys": [
      {
        "q": "直线 $a\\parallel b\\parallel c$",
        "m": "三条平行线截两条直线，左右两边的对应线段成比例，即 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$。",
        "at": [
          [
            1,
            "$\\because a\\parallel b\\parallel c$"
          ]
        ]
      },
      {
        "q": "$AB=2$，$BC=4$，$DE=3$",
        "m": "比例式里四条线段已知三条，代入就能求第四条。",
        "at": [
          [
            1,
            "$\\dfrac{2}{4}=\\dfrac{3}{EF}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$EF$ 的长",
        "m": "解比例式算出 $EF$。"
      }
    ],
    "idea": "直接由平行线分线段成比例定理写出对应线段的比，再代入已知长度求出 $EF$。",
    "steps": [
      {
        "title": "列比例式求 $EF$",
        "work": [
          "$\\because a\\parallel b\\parallel c$",
          "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
          "$\\dfrac{2}{4}=\\dfrac{3}{EF}$（代入 $AB=2$，$BC=4$，$DE=3$）",
          "$2EF=4\\times 3$（交叉相乘）",
          "$2EF=12$",
          "$EF=6$（两边同时除以 $2$）"
        ],
        "why": "题图中点 $A$，$B$，$C$ 从上到下在直线 $m$ 上，点 $D$，$E$，$F$ 从上到下在直线 $n$ 上，$AB$ 对 $DE$，$BC$ 对 $EF$，正好都是上面段比下面段。"
      }
    ],
    "end": [
      1,
      "$EF=6$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "误用加减规律，以为 $BC$ 比 $AB$ 多 $2$ 所以 $EF$ 也比 $DE$ 多 $2$，错算成 $3+2=5$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$BC$ 是 $AB$ 的 $2$ 倍，$EF$ 也是 $DE$ 的 $2$ 倍，即 $3\\times 2=6$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $BC$ 和 $DE$ 相加 $4+3=7$，没有按比例计算。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $EF=8$，则 $\\dfrac{DE}{EF}=\\dfrac{3}{8}$，不等于 $\\dfrac{AB}{BC}=\\dfrac{2}{4}$。"
      }
    ],
    "pitfalls": [
      "把比例关系错当成差值相等，由 $BC-AB=2$ 错推 $EF-DE=2$，从而错选 A。"
    ],
    "summary": "三条平行线截两条直线求线段：上下对应写比例式，再交叉相乘求解。"
  },
  "8": {
    "answer": "D",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角分别与另一个三角形的两个角相等，那么这两个三角形相似。路灯投影问题中，物体和灯柱都垂直于地面，与光线构成的两个直角三角形共用一个锐角，直接证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。写比例式时，要注意用整条大边（如 $PC=PB+BC$），不能误用其中一段 $PB$。"
      }
    ],
    "keys": [
      {
        "q": "树高 $AB=2\\text{m}$，树影 $BC=3\\text{m}$",
        "m": "$AB$ 和 $BC$ 是小直角三角形 $\\triangle ABC$ 的两条直角边。",
        "at": [
          [
            2,
            "$\\dfrac{2}{OP}=\\dfrac{3}{7.5}$"
          ]
        ]
      },
      {
        "q": "水平距离 $BP=4.5\\text{m}$",
        "m": "$BP$ 只是路灯到树的距离，大直角三角形 $\\triangle OPC$ 的底边是 $PC=BP+BC$。",
        "at": [
          [
            2,
            "$PC=BP+BC=4.5+3=7.5$"
          ]
        ]
      },
      {
        "q": "灯柱 $OP\\perp PC$，小树 $AB\\perp PC$，光线 $O$，$A$，$C$ 共线",
        "src": "题图",
        "m": "两个直角 $\\angle ABC=\\angle OPC=90^\\circ$ 且共用 $\\angle C$，可直接证 $\\triangle ABC\\sim\\triangle OPC$。",
        "at": [
          [
            1,
            "$\\because AB\\perp PC$，$OP\\perp PC$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "路灯的高度 $OP$",
        "m": "由相似三角形对应边成比例求出 $OP$。"
      }
    ],
    "idea": "先证明小树和影子构成的 $\\triangle ABC$ 与路灯构成的 $\\triangle OPC$ 相似，算出整条底边 $PC$ 的长，再列比例式求 $OP$。",
    "steps": [
      {
        "title": "证明 $\\triangle ABC\\sim\\triangle OPC$",
        "work": [
          "$\\because AB\\perp PC$，$OP\\perp PC$（小树和路灯柱都垂直于地面）",
          "$\\therefore\\angle ABC=\\angle OPC=90^\\circ$（垂直的定义）",
          "$\\because\\angle ACB=\\angle OCP$（公共角）",
          "$\\therefore\\triangle ABC\\sim\\triangle OPC$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个直角三角形共顶点 $C$ 且都有直角，用两角相等证相似最直接。"
      },
      {
        "title": "求 $PC$ 并列比例式算 $OP$",
        "work": [
          "$PC=BP+BC=4.5+3=7.5$（m）（由题图可知，点 $B$ 在线段 $PC$ 上）",
          "$\\because\\triangle ABC\\sim\\triangle OPC$",
          "$\\therefore\\dfrac{AB}{OP}=\\dfrac{BC}{PC}$（相似三角形的对应边成比例）",
          "$\\dfrac{2}{OP}=\\dfrac{3}{7.5}$（代入 $AB=2$，$BC=3$，$PC=7.5$）",
          "$3OP=2\\times 7.5$（交叉相乘）",
          "$3OP=15$",
          "$OP=5$（m）（两边同时除以 $3$）"
        ],
        "why": "$\\triangle OPC$ 的水平直角边是整条 $PC$，不是 $BP$，必须先把 $BP$ 和 $BC$ 加起来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$OP=5$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把大三角形的底边 $PC$ 误写成了 $BP=4.5$，列成 $\\dfrac{2}{OP}=\\dfrac{3}{4.5}$ 会错算出 $OP=3$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若 $OP=4\\text{m}$，则 $\\dfrac{AB}{OP}=\\dfrac{1}{2}$，而 $\\dfrac{BC}{PC}=\\dfrac{3}{7.5}=\\dfrac{2}{5}$，两个比不相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把水平距离 $BP=4.5\\text{m}$ 直接当成了路灯高度。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "当 $OP=5\\text{m}$ 时，$\\dfrac{2}{5}=\\dfrac{3}{7.5}$，满足相似比。"
      }
    ],
    "pitfalls": [
      "列比例式时直接用 $BP=4.5$ 代替 $PC$，这是中心投影题最高频的失误，会错选 A。"
    ],
    "summary": "路灯投影求高：用树和影构成的直角三角形与灯柱构成的大直角三角形相似，底边务必加上影长。"
  },
  "9": {
    "answer": "B",
    "knowledge": [
      {
        "name": "相似多边形的性质",
        "content": "如果两个多边形相似，那么两个多边形的对应边成比例，且面积的比等于相似比的平方。判断两个矩形相似时，必须用“长比长等于宽比宽”。"
      }
    ],
    "keys": [
      {
        "q": "边 $AD$ 长为 $8\\text{cm}$，边 $AB$ 长为 $6\\text{cm}$",
        "m": "原矩形的长是 $8\\text{cm}$、宽是 $6\\text{cm}$，长与宽的比是 $8:6$。",
        "at": [
          [
            1,
            "原矩形 $ABCD$ 的长 $AD=8$，宽 $AB=6$"
          ]
        ]
      },
      {
        "q": "从中截去一个矩形（图中阴影部分）",
        "m": "看题图：阴影矩形包含原矩形的宽 $AB=6\\text{cm}$，另一条边在 $AD$ 上，且比 $AD=8\\text{cm}$ 短，因此 $AB=6\\text{cm}$ 是阴影矩形的长边。",
        "at": [
          [
            1,
            "设阴影矩形为 $ABFE$（点 $E$ 在 $AD$ 上，点 $F$ 在 $BC$ 上）"
          ]
        ]
      },
      {
        "q": "所截矩形与原矩形相似",
        "m": "两个矩形的“长比长等于宽比宽”，即 $\\dfrac{AB}{AD}=\\dfrac{AE}{AB}$。",
        "at": [
          [
            2,
            "$\\therefore\\dfrac{AE}{AB}=\\dfrac{AB}{AD}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "所截矩形的面积",
        "m": "求出阴影矩形的宽 $AE$ 后，再乘长 $AB=6$。"
      }
    ],
    "idea": "先看题图确定阴影矩形的哪条边是长、哪条边是宽，再用相似矩形对应边成比例求出阴影矩形的宽，最后算面积。",
    "steps": [
      {
        "title": "确定两个矩形的长和宽的对应关系",
        "work": [
          "设阴影矩形为 $ABFE$（点 $E$ 在 $AD$ 上，点 $F$ 在 $BC$ 上）",
          "原矩形 $ABCD$ 的长 $AD=8$，宽 $AB=6$",
          "$\\because$ 点 $E$ 在边 $AD$ 上，阴影矩形只是原矩形的一部分，$AE<AD=8$",
          "若 $AE$ 是阴影矩形的长，则由相似得 $\\dfrac{AE}{6}=\\dfrac{8}{6}$，得 $AE=8$，与 $AE<8$ 矛盾",
          "$\\therefore$ 阴影矩形 $ABFE$ 的长是 $AB=6$，宽是 $AE$"
        ],
        "why": "两个矩形相似时，长必须对应长、宽必须对应宽，不能随手把 $AE$ 对应到 $AD$。"
      },
      {
        "title": "求宽 $AE$ 并计算阴影矩形的面积",
        "work": [
          "$\\because$ 矩形 $ABFE$ 与矩形 $ABCD$ 相似",
          "$\\therefore\\dfrac{AE}{AB}=\\dfrac{AB}{AD}$（相似多边形的对应边成比例：宽比宽等于长比长）",
          "$\\dfrac{AE}{6}=\\dfrac{6}{8}$（代入 $AB=6$，$AD=8$）",
          "$8AE=36$（交叉相乘）",
          "$AE=4.5$（cm）（两边同时除以 $8$）",
          "所截矩形的面积为 $AB\\times AE=6\\times 4.5=27$（$\\text{cm}^2$）"
        ],
        "why": "求出了宽 $AE$，用长乘宽就能得到阴影矩形的面积。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "所截矩形的面积为 $AB\\times AE=6\\times 4.5=27$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "若面积为 $28\\text{cm}^2$，则宽 $AE=\\dfrac{28}{6}=\\dfrac{14}{3}\\text{cm}$，此时宽长比 $\\dfrac{14}{3}\\div 6=\\dfrac{7}{9}\\ne\\dfrac{6}{8}$，不相似。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "宽 $AE=4.5\\text{cm}$，长 $AB=6\\text{cm}$，比值 $4.5:6=3:4=6:8$，面积为 $6\\times 4.5=27\\text{cm}^2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "用 $6\\times 4.5$ 乘法算错，或把原矩形剩余空白部分的面积 $48-27=21$ 当成了所截阴影矩形的面积。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若面积为 $20\\text{cm}^2$，则宽 $AE=\\dfrac{20}{6}=\\dfrac{10}{3}\\text{cm}$，宽长比 $\\dfrac{10}{3}\\div 6=\\dfrac{5}{9}\\ne\\dfrac{6}{8}$，与原矩形不相似。"
      }
    ],
    "check": "用面积比验一遍：原矩形面积是 $8\\times 6=48$，相似比是 $\\dfrac{6}{8}=\\dfrac{3}{4}$，所截矩形面积 $=48\\times\\left(\\dfrac{3}{4}\\right)^2=48\\times\\dfrac{9}{16}=27$，正确。",
    "pitfalls": [
      "求出阴影矩形面积 $27$ 后，又用 $48-27=21$ 算成了空白部分面积，错选 C。",
      "没有判断出 $AB=6$ 在阴影矩形中变成了长边，导致比例列错。"
    ],
    "summary": "矩形里截出相似小矩形：原矩形的宽变成小矩形的长，相似比是原宽比原长，面积比等于相似比的平方。"
  },
  "10": {
    "answer": "D",
    "knowledge": [
      {
        "name": "正方形的边角与对角线性质",
        "content": "正方形的四个角都是 $90^\\circ$，对角线把直角分成两个 $45^\\circ$ 角，且对角线长度等于边长的 $\\sqrt{2}$ 倍。题目同时出现两个正方形共顶点时，常利用直角、$45^\\circ$ 角和 $\\sqrt{2}$ 倍关系找全等或相似。"
      },
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形的两组对应边成比例，并且这两组边的夹角相等，那么这两个三角形相似。两个共顶点的正方形中，对角线与边的比都是 $\\sqrt{2}$，是构造这类相似的经典信号。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。要证乘积式 $AF^2=AH\\cdot AC$ 时，先把乘积改写成比例 $\\dfrac{AF}{AC}=\\dfrac{AH}{AF}$，再找含这三条线段的相似三角形。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "$\\angle BAD=90^\\circ$，对角线 $AC$ 满足 $\\angle CAD=\\angle ACB=45^\\circ$，且 $\\dfrac{AC}{AD}=\\sqrt{2}$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 和四边形 $AEFG$ 都是正方形"
          ],
          [
            2,
            "$\\therefore\\dfrac{AC}{AD}=\\sqrt{2}$，$\\dfrac{AF}{AG}=\\sqrt{2}$"
          ],
          [
            3,
            "$\\angle ACF=\\angle ACB=45^\\circ$"
          ],
          [
            4,
            "$\\therefore\\angle DAM=\\angle DAC=45^\\circ$"
          ]
        ]
      },
      {
        "q": "以 $AF$ 为对角线作正方形 $AEFG$",
        "m": "$\\angle EAG=90^\\circ$，$\\angle FAG=\\angle AFG=45^\\circ$，$\\dfrac{AF}{AG}=\\sqrt{2}$，且 $AF^2=2AE^2$。",
        "at": [
          [
            1,
            "$\\therefore\\angle EAG=\\angle BAD=90^\\circ$"
          ],
          [
            2,
            "$\\angle FAG=\\angle CAD=45^\\circ$"
          ],
          [
            3,
            "$\\therefore AF^2=AE^2+EF^2=2AE^2$"
          ]
        ]
      },
      {
        "q": "边 $FG$ 与正方形 $ABCD$ 的对角线 $AC$ 相交于点 $H$",
        "m": "点 $H$ 在 $AC$ 和 $FG$ 上，把 $\\triangle AFH$ 和 $\\triangle ACF$ 联系起来，用来验证结论③。",
        "at": [
          [
            3,
            "$\\because$ 点 $H$ 在边 $FG$ 和对角线 $AC$ 上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确的个数",
        "m": "依次证明①②③④是否成立，最后数出成立的个数。"
      }
    ],
    "idea": "用两个 $90^\\circ$ 角减公共角证①；用对角线与边的比都是 $\\sqrt{2}$ 且夹角相等证②；由 $\\triangle AFH\\sim\\triangle ACF$ 证③；由②得到的 $45^\\circ$ 对应角，延长 $DG$ 交 $AC$ 于点 $M$ 证④。",
    "steps": [
      {
        "title": "判断结论①：证明 $\\angle EAB=\\angle GAD$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 和四边形 $AEFG$ 都是正方形",
          "$\\therefore\\angle EAG=\\angle BAD=90^\\circ$（正方形的四个角都是直角）",
          "$\\therefore\\angle EAB+\\angle BAG=90^\\circ$，$\\angle GAD+\\angle BAG=90^\\circ$",
          "$\\therefore\\angle EAB=\\angle GAD$（同角的余角相等）",
          "结论①正确"
        ],
        "why": "$\\angle EAG$ 和 $\\angle BAD$ 都是 $90^\\circ$，且中间重叠了公共角 $\\angle BAG$。"
      },
      {
        "title": "判断结论②：证明 $\\triangle AFC\\sim\\triangle AGD$",
        "work": [
          "$\\because AC$ 是正方形 $ABCD$ 的对角线，$AF$ 是正方形 $AEFG$ 的对角线",
          "$\\therefore\\dfrac{AC}{AD}=\\sqrt{2}$，$\\dfrac{AF}{AG}=\\sqrt{2}$（正方形的对角线等于边长的 $\\sqrt{2}$ 倍），即 $\\dfrac{AF}{AG}=\\dfrac{AC}{AD}$",
          "且 $\\angle FAG=\\angle CAD=45^\\circ$（正方形的对角线平分直角）",
          "$\\because\\angle FAC=\\angle FAG-\\angle CAG=45^\\circ-\\angle CAG$，$\\angle GAD=\\angle CAD-\\angle CAG=45^\\circ-\\angle CAG$",
          "$\\therefore\\angle FAC=\\angle GAD$",
          "$\\therefore\\triangle AFC\\sim\\triangle AGD$（两边成比例且夹角相等的两个三角形相似）",
          "结论②正确"
        ],
        "why": "在图解中淡橙色的 $\\triangle AFC$ 与淡蓝色的 $\\triangle AGD$ 共顶点 $A$，两组对角线与边的比都是 $\\sqrt{2}$，只需再证夹角相等。"
      },
      {
        "title": "判断结论③：证明 $2AE^2=AH\\cdot AC$",
        "work": [
          "$\\because$ 点 $H$ 在边 $FG$ 和对角线 $AC$ 上，点 $F$ 在边 $BC$ 上",
          "$\\therefore\\angle AFH=\\angle AFG=45^\\circ$，$\\angle ACF=\\angle ACB=45^\\circ$（正方形的对角线与边的夹角是 $45^\\circ$）",
          "$\\therefore\\angle AFH=\\angle ACF$",
          "$\\because\\angle FAH=\\angle CAF$（公共角）",
          "$\\therefore\\triangle AFH\\sim\\triangle ACF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AF}{AC}=\\dfrac{AH}{AF}$（相似三角形的对应边成比例）",
          "$\\therefore AF^2=AH\\cdot AC$（交叉相乘）",
          "$\\because$ 在正方形 $AEFG$ 中，$\\angle AEF=90^\\circ$，$AE=EF$",
          "$\\therefore AF^2=AE^2+EF^2=2AE^2$（勾股定理）",
          "$\\therefore 2AE^2=AH\\cdot AC$（等量代换）",
          "结论③正确"
        ],
        "why": "把 $2AE^2$ 看成对角线 $AF$ 的平方，等式就变成 $AF^2=AH\\cdot AC$，立刻想到找共边 $AF$ 的子母相似三角形 $\\triangle AFH$ 与 $\\triangle ACF$。"
      },
      {
        "title": "判断结论④：证明 $DG\\perp AC$",
        "work": [
          "延长 $DG$ 交 $AC$ 于点 $M$（图中红色虚线）",
          "$\\because\\triangle AFC\\sim\\triangle AGD$（第 2 步已证）",
          "$\\therefore\\angle ADG=\\angle ACF$（相似三角形的对应角相等，图中绿色标记角）",
          "$\\because\\angle ACF=45^\\circ$",
          "$\\therefore\\angle ADM=\\angle ADG=45^\\circ$",
          "$\\because AC$ 是正方形 $ABCD$ 的对角线",
          "$\\therefore\\angle DAM=\\angle DAC=45^\\circ$（正方形的对角线平分直角）",
          "$\\therefore$ 在 $\\triangle ADM$ 中，$\\angle AMD=180^\\circ-\\angle DAM-\\angle ADM=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和定理）",
          "$\\therefore DG\\perp AC$（垂直的定义）",
          "结论④正确，四个结论全部正确，共 $4$ 个"
        ],
        "why": "第 2 步已经证出相似，对应角直接送来 $\\angle ADG=45^\\circ$，和 $\\angle DAC=45^\\circ$ 凑成 $90^\\circ$，第三个角自然是直角。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "结论④正确，四个结论全部正确，共 $4$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只看出①正确，漏掉了由正方形对角线性质推出的相似关系②③④。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "漏掉了③和④中的结论。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "通常在③里没有把 $2AE^2$ 转化为 $AF^2$，或在④里忘了利用②的对应角 $\\angle ADG=45^\\circ$，少算了 $1$ 个。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "①②③④四个结论均可由正方形性质和相似三角形严格证明成立。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 327.9\"><polygon points=\"125.78,57.93 223.33,269.98 337.83,269.98\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"125.78,57.93 280.58,115.18 337.83,57.93\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"125.78,57.93 125.78,269.98 337.83,269.98 337.83,57.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.78\" y1=\"57.93\" x2=\"337.83\" y2=\"269.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.78\" y1=\"57.93\" x2=\"223.33\" y2=\"269.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"125.78,57.93 68.53,212.72 223.33,269.98 280.58,115.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"337.83\" y1=\"57.93\" x2=\"280.58\" y2=\"115.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"280.58\" y1=\"115.18\" x2=\"231.81\" y2=\"163.95\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"224.74,156.88 231.81,149.81 238.88,156.88\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M315.83,269.98 A22,22 0 0,1 322.27,254.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M322.27,73.48 A22,22 0 0,1 315.83,57.93\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"125.78\" cy=\"57.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"111.78\" y=\"51.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"125.78\" cy=\"269.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"111.78\" y=\"283.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"337.83\" cy=\"269.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.83\" y=\"283.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"337.83\" cy=\"57.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.83\" y=\"51.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"68.53\" cy=\"212.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.53\" y=\"218.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"223.33\" cy=\"269.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.33\" y=\"286.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"280.58\" cy=\"115.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"289.58\" y=\"128.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"254.24\" cy=\"186.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"263.24\" y=\"191.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"231.81\" cy=\"163.95\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"212.81\" y=\"174.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
        "caption": "延长 $DG$ 交 $AC$ 于点 $M$，标出相似的 $\\triangle AFC$ 与 $\\triangle AGD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "延长 $DG$ 交 $AC$ 于点 $M$，且 $\\angle AMD=90^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AFC$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle AGD$，与 $\\triangle AFC$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "$\\angle ACF=\\angle ADG=45^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "验证③时直接拿 $AE$ 去找相似三角形会卡住，必须先用 $AF^2=2AE^2$ 换成对角线 $AF$。",
      "证明②时把 $45^\\circ-\\angle CAG$ 错写成“同角的余角相等”，余角是和为 $90^\\circ$，这里是用等角 $45^\\circ$ 减同一个角 $\\angle CAG$。"
    ],
    "summary": "共顶点的两个正方形综合题：抓住 $90^\\circ$ 角、$45^\\circ$ 角和对角线等于边长的 $\\sqrt{2}$ 倍，先证旋转相似，再顺势推角和垂直。"
  },
  "11": {
    "answer": "$\\dfrac{2}{5}$",
    "knowledge": [
      {
        "name": "设参数 $k$ 求比值",
        "content": "已知 $a:b=m:n$ 时，可以设 $a=mk$，$b=nk$（$k\\ne 0$），代入要求值的齐次分式中，$k$ 会自动约掉。已知两数之比求分式的值时用。"
      }
    ],
    "keys": [
      {
        "q": "$a:b=2:3$",
        "m": "可设 $a=2k$，$b=3k$（$k\\ne 0$），把两个字母统一成一个字母 $k$。",
        "at": [
          [
            1,
            "设 $a=2k$，$b=3k$（$k\\ne 0$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a}{a+b}$ 的值",
        "m": "代入 $a=2k$，$b=3k$ 化简约分。"
      }
    ],
    "idea": "按比例设 $a=2k$，$b=3k$（$k\\ne 0$），代入分式约去 $k$ 即可。",
    "steps": [
      {
        "title": "设 $k$ 代入求值",
        "work": [
          "$\\because a:b=2:3$",
          "$\\therefore$ 设 $a=2k$，$b=3k$（$k\\ne 0$）",
          "$\\dfrac{a}{a+b}=\\dfrac{2k}{2k+3k}$（代入 $a=2k$，$b=3k$）",
          "$=\\dfrac{2k}{5k}$（合并分母同类项）",
          "$=\\dfrac{2}{5}$（分子分母约去 $k$）"
        ],
        "why": "题目只给了 $a$ 和 $b$ 的比，没有给具体数值，设 $k$ 后分子分母都能合并成含 $k$ 的单项式，正好约分。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{2}{5}$"
    ],
    "check": "取特殊值 $a=2$，$b=3$，满足 $a:b=2:3$，代入得 $\\dfrac{2}{2+3}=\\dfrac{2}{5}$，正确。",
    "pitfalls": [
      "把 $\\dfrac{a}{a+b}$ 错拆成 $\\dfrac{a}{a}+\\dfrac{a}{b}=1+\\dfrac{2}{3}=\\dfrac{5}{3}$。分母是和时不能拆开，只有分子是和时才能拆。"
    ],
    "summary": "已知 $a:b$ 求含 $a$，$b$ 的分式值：设 $a=2k$，$b=3k$，代入合并约分。"
  },
  "12": {
    "answer": "$-2$",
    "knowledge": [
      {
        "name": "方程的根与整体代入法",
        "content": "如果 $m$ 是方程的根，把 $x=m$ 代入方程后得到的等式一定成立。求代数式的值时，把所求式子变形出和等式里一样的整体，直接整体代入，不用先解出 $m$。"
      }
    ],
    "keys": [
      {
        "q": "$m$ 是方程 $x^2-2x-3=0$ 的根",
        "m": "把 $x=m$ 代入得 $m^2-2m-3=0$，移项就能得到 $m^2-2m=3$。",
        "at": [
          [
            1,
            "$\\therefore m^2-2m-3=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$1-m^2+2m$ 的值",
        "m": "把后两项 $-m^2+2m$ 提出负号，变成 $-(m^2-2m)$，再整体代入。"
      }
    ],
    "idea": "先把 $x=m$ 代入方程求出 $m^2-2m$ 的值，再把 $1-m^2+2m$ 添括号凑出 $m^2-2m$ 整体代入。",
    "steps": [
      {
        "title": "由方程的根得出 $m^2-2m$ 的值",
        "work": [
          "$\\because m$ 是方程 $x^2-2x-3=0$ 的根",
          "$\\therefore m^2-2m-3=0$（方程的根使方程成立）",
          "$\\therefore m^2-2m=3$（移项）"
        ],
        "why": "先看要求值的式子里含有 $-m^2+2m$，正好和 $m^2-2m$ 互为相反数，所以把常数 $-3$ 移到右边。"
      },
      {
        "title": "整体代入求值",
        "work": [
          "$1-m^2+2m=1-(m^2-2m)$（后两项提出负号，括号里每一项都变号）",
          "$=1-3$（代入 $m^2-2m=3$）",
          "$=-2$"
        ],
        "why": "整体代入比先求 $m$ 再平方算快得多，也不容易算错符号。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=-2$"
    ],
    "check": "解方程 $(x-3)(x+1)=0$ 得 $m=3$ 或 $m=-1$。当 $m=3$ 时，$1-9+6=-2$；当 $m=-1$ 时，$1-1-2=-2$，结果一致。",
    "pitfalls": [
      "把 $-m^2+2m$ 添括号时，括号里忘记变号，错写成 $1-(m^2+2m)$；或者直接把 $m^2-2m=3$ 错当成 $1+3=4$。"
    ],
    "summary": "已知方程的根求代数式的值：代入方程得到二次项和一次项的整体值，再把所求式子添括号整体替换。"
  },
  "13": {
    "answer": "$\\dfrac{1}{4}$",
    "knowledge": [
      {
        "name": "用树状图求两步试验的概率",
        "content": "连续做两步随机试验时，画树状图可以把所有等可能的结果不重复、不遗漏地列出来。再用符合条件的结果数除以总结果数，就得到概率。"
      }
    ],
    "keys": [
      {
        "q": "一枚均匀的硬币",
        "m": "硬币质地均匀，每次抛掷出现“正面”和“反面”的可能性相同。",
        "at": [
          [
            1,
            "每次抛掷出现正面和反面的可能性相同"
          ]
        ]
      },
      {
        "q": "连续抛掷两次",
        "m": "第一次有 $2$ 种结果，第二次也有 $2$ 种结果，画树状图列出全部 $4$ 种组合。",
        "at": [
          [
            1,
            "由树状图可知，共有 $4$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两次正面朝上的概率",
        "m": "数出树状图里两次都是“正”的结果数，再除以总结果数 $4$。"
      }
    ],
    "idea": "画出连续抛掷两次硬币的树状图，数出总结果数和两次都正面朝上的结果数，相除即得概率。",
    "steps": [
      {
        "title": "画树状图求概率",
        "work": [
          "硬币均匀，每次抛掷出现正面和反面的可能性相同，画出树状图（见图解）",
          "由树状图可知，共有 $4$ 种等可能的结果：（正，正），（正，反），（反，正），（反，反）",
          "其中两次正面朝上的结果只有（正，正）这 $1$ 种（图中红色路径和红色方框）",
          "$\\therefore P(\\text{两次正面朝上})=\\dfrac{1}{4}$（符合条件的结果数除以总结果数）"
        ],
        "why": "（正，反）和（反，正）顺序不同，是两种不同的结果，画树状图能一眼看清一共是 $4$ 种而不是 $3$ 种。"
      }
    ],
    "end": [
      1,
      "$\\therefore P(\\text{两次正面朝上})=\\dfrac{1}{4}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 196\"><text x=\"120\" y=\"24\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">第一次</text><text x=\"235\" y=\"24\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">第二次</text><text x=\"332\" y=\"24\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">所有结果</text><rect x=\"280\" y=\"42\" width=\"104\" height=\"28\" rx=\"4\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"26\" y=\"117\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">开始</text><line x1=\"46\" y1=\"112\" x2=\"102\" y2=\"72\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"46\" y1=\"112\" x2=\"102\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"118\" y=\"77\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">正</text><text x=\"118\" y=\"157\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">反</text><line x1=\"134\" y1=\"72\" x2=\"216\" y2=\"56\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"134\" y1=\"72\" x2=\"216\" y2=\"88\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"134\" y1=\"152\" x2=\"216\" y2=\"136\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"134\" y1=\"152\" x2=\"216\" y2=\"168\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"232\" y=\"61\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">正</text><text x=\"332\" y=\"61\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">(正，正)</text><text x=\"232\" y=\"93\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">反</text><text x=\"332\" y=\"93\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">(正，反)</text><text x=\"232\" y=\"141\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">正</text><text x=\"332\" y=\"141\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">(反，正)</text><text x=\"232\" y=\"173\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">反</text><text x=\"332\" y=\"173\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">(反，反)</text></svg>",
        "caption": "连续抛掷一枚均匀硬币两次的树状图（共 $4$ 种等可能的结果）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两次都正面朝上的路径和结果（共 $1$ 种）"
          }
        ]
      }
    ],
    "pitfalls": [
      "把结果误认为只有“两正、一正一反、两反”这 $3$ 种等可能结果，从而错填 $\\dfrac{1}{3}$。其实“一正一反”包含（正，反）和（反，正）两种，占了 $2$ 份。"
    ],
    "summary": "两步随机试验求概率：画树状图或列表分清先后顺序，再用符合的结果数除以总结果数。"
  },
  "14": {
    "answer": "$24$",
    "knowledge": [
      {
        "name": "菱形的边与对角线性质",
        "content": "菱形的四条边都相等；菱形的两条对角线互相垂直且平分，把菱形分成四个全等的直角三角形。已知周长和一条对角线求面积时，先由周长求边长，再在直角三角形中用勾股定理求另一条对角线的一半。"
      },
      {
        "name": "菱形的面积公式",
        "content": "菱形的面积等于两条对角线乘积的一半，即 $S=\\dfrac{1}{2}\\times AC\\times BD$。"
      }
    ],
    "keys": [
      {
        "q": "菱形的周长为 $20$",
        "m": "菱形四条边相等，一条边长是 $20\\div 4=5$，这是直角三角形的斜边。",
        "at": [
          [
            1,
            "$\\therefore AB=20\\div 4=5$"
          ]
        ]
      },
      {
        "q": "一条对角线长为 $8$",
        "m": "对角线互相平分，这条对角线的一半是 $8\\div 2=4$，这是直角三角形的一条直角边。",
        "at": [
          [
            1,
            "$OA=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 8=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "菱形的面积",
        "m": "求出另一条对角线 $BD$ 后，用 $\\dfrac{1}{2}AC\\cdot BD$ 算面积。"
      }
    ],
    "idea": "画出菱形 $ABCD$ 及两条对角线，先由周长算出边长 $5$，再在直角三角形 $AOB$ 中用勾股定理求出半条对角线 $OB$，最后代入对角线面积公式。",
    "steps": [
      {
        "title": "求边长和已知对角线的一半",
        "work": [
          "画菱形 $ABCD$，连接对角线 $AC$（图中蓝色虚线）和 $BD$（图中红色虚线），交点为 $O$",
          "$\\because$ 菱形 $ABCD$ 的周长为 $20$，四条边都相等",
          "$\\therefore AB=20\\div 4=5$",
          "$\\because$ 菱形的对角线互相垂直且平分",
          "$\\therefore AC\\perp BD$（即 $\\angle AOB=90^\\circ$），设 $AC=8$，则 $OA=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 8=4$"
        ],
        "why": "对角线互相垂直平分，能把边长和半条对角线放进同一个直角三角形 $\\triangle AOB$（图中淡橙色区域）里。"
      },
      {
        "title": "用勾股定理求另一条对角线，再算面积",
        "work": [
          "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle AOB=90^\\circ$，$AB=5$，$OA=4$",
          "$\\therefore OB=\\sqrt{AB^2-OA^2}=\\sqrt{5^2-4^2}=\\sqrt{25-16}=\\sqrt{9}=3$（勾股定理）",
          "$\\therefore BD=2OB=2\\times 3=6$（对角线互相平分）",
          "$\\therefore$ 菱形的面积为 $\\dfrac{1}{2}\\times AC\\times BD=\\dfrac{1}{2}\\times 8\\times 6=24$（菱形的面积等于两条对角线乘积的一半）"
        ],
        "why": "算出 $OB=3$ 后别忘乘 $2$ 得到整条对角线 $BD=6$，最后再代入面积公式。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 菱形的面积为 $\\dfrac{1}{2}\\times AC\\times BD=\\dfrac{1}{2}\\times 8\\times 6=24$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 303.92\"><polygon points=\"51.67,151.96 190,151.96 190,48.21\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"51.67,151.96 190,48.21 328.33,151.96 190,255.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.67\" y1=\"151.96\" x2=\"328.33\" y2=\"151.96\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"48.21\" x2=\"190\" y2=\"255.71\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"180,151.96 180,141.96 190,141.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"51.67\" cy=\"151.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.67\" y=\"156.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"190\" cy=\"48.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185\" y=\"39.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"328.33\" cy=\"151.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"335.33\" y=\"156.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"190\" cy=\"255.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185\" y=\"273.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"190\" cy=\"151.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"198\" y=\"170\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"105.92\" y=\"83.98\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"113.38\" y=\"167.96\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">4</text><text x=\"197\" y=\"104.08\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">3</text></svg>",
        "caption": "画出菱形 $ABCD$ 的两条对角线 $AC$ 和 $BD$，交点为 $O$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "已知对角线 $AC=8$，半长 $OA=4$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "另一条对角线 $BD$，半长 $OB=3$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle AOB$，用来求 $OB$"
          }
        ]
      }
    ],
    "check": "菱形被对角线分成 $4$ 个全等的 $\\mathrm{Rt}\\triangle AOB$，每个面积是 $\\dfrac{1}{2}\\times 4\\times 3=6$，$4\\times 6=24$，正确。",
    "pitfalls": [
      "算出 $OB=3$ 后忘记乘 $2$ 就当成对角线长，会错算成 $\\dfrac{1}{2}\\times 8\\times 3=12$。",
      "用菱形面积公式时漏乘 $\\dfrac{1}{2}$，错算成 $8\\times 6=48$。"
    ],
    "summary": "已知菱形周长和一条对角线求面积：周长除以 $4$ 得斜边，对角线除以 $2$ 得直角边，勾股求另一半再乘 $2$，最后两对角线相乘除以 $2$。"
  },
  "15": {
    "answer": "$15$",
    "knowledge": [
      {
        "name": "一次函数的等速变化特征",
        "content": "对于一次函数 $h=kt+b$（$k\\ne 0$），自变量 $t$ 每增加 $1$，函数值 $h$ 总是增加相同的数 $k$，即任意两组正确数据的变化率 $\\dfrac{h_2-h_1}{t_2-t_1}$ 都等于 $k$。从表格里揪出错误数据时，比较相邻或两两之间的变化率就能找到。"
      },
      {
        "name": "待定系数法求一次函数表达式",
        "content": "把两组正确的 $(t,h)$ 代入 $h=kt+b$ 求出 $k$ 和 $b$，再把已知的 $h$ 值代入表达式解出对应的 $t$。"
      }
    ],
    "keys": [
      {
        "q": "水位 $h\\ (\\text{cm})$ 是时间 $t\\ (\\text{min})$ 的一次函数",
        "m": "可设 $h=kt+b$（$k\\ne 0$），时间每增加 $1\\text{min}$，水位增加量 $k$ 必须相同。",
        "at": [
          [
            1,
            "设一次函数为 $h=kt+b$（$k\\ne 0$）"
          ]
        ]
      },
      {
        "q": "其中有一个 $h$ 的值记录错误",
        "m": "表格里 $4$ 组数据中有 $3$ 组满足同一个一次函数，只有 $1$ 组不符合，必须先排除错的那一组。",
        "at": [
          [
            1,
            "因此错误的数据是 $t=3$ 时 $h=3.4$"
          ]
        ]
      },
      {
        "q": "$t$ 为 $1$，$2$，$3$，$5$ 时，对应的 $h$ 依次为 $2.4$，$2.8$，$3.4$，$4$",
        "src": "题干表格",
        "m": "用任意两组算每分钟的上升量，找出一致的那 $3$ 组数据。",
        "at": [
          [
            1,
            "取 $(1,2.4)$ 和 $(2,2.8)$ 算每分钟水位上升量"
          ]
        ]
      },
      {
        "goal": true,
        "q": "当 $h$ 为 $8\\text{cm}$ 时，对应的时间 $t$",
        "m": "把 $h=8$ 代入求好的一次函数表达式解 $t$。"
      }
    ],
    "idea": "先比较各组数据每分钟水位上升的速度，找出满足同一规律的 $3$ 组正确数据并排除错误数据，求出一次函数表达式，再代入 $h=8$ 求 $t$。",
    "steps": [
      {
        "title": "找出错误数据并求函数表达式",
        "work": [
          "设一次函数为 $h=kt+b$（$k\\ne 0$）",
          "取 $(1,2.4)$ 和 $(2,2.8)$ 算每分钟水位上升量：$k=\\dfrac{2.8-2.4}{2-1}=0.4$",
          "把 $k=0.4$ 和 $(1,2.4)$ 代入 $h=kt+b$，得 $0.4\\times 1+b=2.4$",
          "$b=2.4-0.4=2$（移项），表达式为 $h=0.4t+2$",
          "用 $h=0.4t+2$ 检验另外两组数据：",
          "当 $t=3$ 时，$h=0.4\\times 3+2=3.2\\ne 3.4$",
          "当 $t=5$ 时，$h=0.4\\times 5+2=4$，与表格中的 $4$ 完全吻合",
          "$(1,2.4)$，$(2,2.8)$，$(5,4)$ 这 $3$ 组数据都在同一条直线 $h=0.4t+2$ 上，因此错误的数据是 $t=3$ 时 $h=3.4$"
        ],
        "why": "一次函数只有 $1$ 个数据记错，所以至少有 $3$ 个点在同一条直线上；先用前两个点定出直线，再去检验后面两个点，若对上第 $4$ 个点就说明这 $3$ 组都正确。"
      },
      {
        "title": "令 $h=8$ 求时间 $t$",
        "work": [
          "把 $h=8$ 代入 $h=0.4t+2$，得 $0.4t+2=8$",
          "$0.4t=8-2$（移项）",
          "$0.4t=6$",
          "$t=6\\div 0.4=15$（两边同时除以 $0.4$）"
        ],
        "why": "已知水位 $h=8$ 求时间 $t$，直接代入验证好的一次函数解方程即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$t=6\\div 0.4=15$"
    ],
    "check": "检验另外两组任意配对：用 $(1,2.4)$ 和 $(3,3.4)$ 算出表达式 $h=0.5t+1.9$，代入 $t=2$ 得 $2.9\\ne 2.8$，代入 $t=5$ 得 $4.4\\ne 4$，不能同时满足 $3$ 组数据，说明正确表达式唯一是 $h=0.4t+2$。",
    "pitfalls": [
      "没注意表格最后一列是 $t=5$（从 $3$ 跳到了 $5$，间隔 $2$ 分钟），误以为每格都隔 $1$ 分钟，用 $4-3.4=0.6$ 去比较差值而判断错哪个数有误。"
    ],
    "summary": "表格中找一次函数的错误数据：先算每分钟的变化量 $\\dfrac{h_2-h_1}{t_2-t_1}$ 定出表达式，看哪 $3$ 组数据同时满足同一表达式，剩下的那组就是错的。"
  },
  "16": {
    "answer": "$\\dfrac{\\sqrt{2}}{2}$",
    "knowledge": [
      {
        "name": "平行四边形的判定与性质",
        "content": "一组对边平行且相等的四边形是平行四边形；平行四边形的对角线互相平分。题目里有平行线段且出现线段中点时，构造平行四边形可以把中点转移到另一条对角线上。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形中，斜边的平方等于两条直角边的平方和。把要求的线段转化成直角三角形斜边的一半，再用勾股定理算出斜边长。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$ 与 $CEFG$",
        "m": "矩形对边平行且相等，四个角都是 $90^\\circ$，所以 $AD\\parallel BC$，$GF\\parallel CE$，$AD=BC$，$GF=CE$，$CG=EF$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 和四边形 $CEFG$ 都是矩形"
          ]
        ]
      },
      {
        "q": "点 $B$，$C$，$E$ 共线，点 $C$，$D$，$G$ 共线",
        "m": "$B$，$C$，$E$ 共线保证 $AD\\parallel GF$；$C$，$D$，$G$ 共线保证 $DG=CG-CD$ 且 $\\angle MDG=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 点 $B$，$C$，$E$ 共线"
          ],
          [
            3,
            "$\\because$ 点 $C$，$D$，$G$ 共线"
          ]
        ]
      },
      {
        "q": "取 $AF$ 的中点 $H$",
        "m": "$H$ 是平行四边形 $AMFG$ 对角线 $AF$ 的中点，因此也是另一条对角线 $MG$ 的中点，得到 $GH=\\dfrac{1}{2}MG$。",
        "at": [
          [
            2,
            "$\\because$ 点 $H$ 是 $AF$ 的中点"
          ]
        ]
      },
      {
        "q": "$BC=EF=2$，$CD=CE=1$",
        "m": "$AD=2$、$GF=1$，所以 $AD$ 的一半正好等于 $GF$；同时 $DG=2-1=1$。",
        "at": [
          [
            1,
            "$\\therefore AD=BC=2$，$GF=CE=1$"
          ],
          [
            3,
            "$\\therefore DG=CG-CD=2-1=1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$GH=$",
        "m": "先求 $MG$ 的长，再除以 $2$ 得到 $GH$。"
      }
    ],
    "idea": "观察到 $GF=1$ 正好是 $AD=2$ 的一半且 $GF\\parallel AD$，取 $AD$ 的中点 $M$ 构造平行四边形 $AMFG$，利用对角线互相平分得到 $GH=\\dfrac{1}{2}MG$，最后在直角三角形 $MDG$ 中用勾股定理求 $MG$。",
    "steps": [
      {
        "title": "取 $AD$ 中点 $M$，证明四边形 $AMFG$ 是平行四边形",
        "work": [
          "取 $AD$ 的中点 $M$，连接 $AG$，$MF$（图中蓝色虚线）和 $HM$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 和四边形 $CEFG$ 都是矩形",
          "$\\therefore AD=BC=2$，$GF=CE=1$，$CG=EF=2$，$AD\\parallel BC$，$GF\\parallel CE$，$\\angle ADC=90^\\circ$（矩形的对边平行且相等，四个角都是直角）",
          "$\\because$ 点 $M$ 是 $AD$ 的中点",
          "$\\therefore AM=MD=\\dfrac{1}{2}AD=\\dfrac{1}{2}\\times 2=1$（中点的定义）",
          "$\\therefore AM=GF=1$",
          "$\\because$ 点 $B$，$C$，$E$ 共线，$AD\\parallel BC$，$GF\\parallel CE$",
          "$\\therefore AD\\parallel GF$，即 $AM\\parallel GF$（平行于同一条直线的两条直线平行）",
          "$\\therefore$ 四边形 $AMFG$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）"
        ],
        "why": "$AD=2$ 是 $GF=1$ 的两倍且互相平行，取 $AD$ 的中点 $M$ 就能让 $AM$ 与 $GF$ 平行且相等，立刻造出平行四边形。"
      },
      {
        "title": "说明 $GH=\\dfrac{1}{2}MG$",
        "work": [
          "$\\because$ 四边形 $AMFG$ 是平行四边形，$AF$ 和 $MG$ 是平行四边形 $AMFG$ 的两条对角线",
          "$\\therefore AF$ 与 $MG$ 互相平分（平行四边形的对角线互相平分）",
          "$\\because$ 点 $H$ 是 $AF$ 的中点",
          "$\\therefore$ 对角线 $MG$ 经过点 $H$，且点 $H$ 也是 $MG$ 的中点（两条对角线的交点就是各自的中点）",
          "$\\therefore GH=\\dfrac{1}{2}MG$"
        ],
        "why": "平行四边形两条对角线互相平分，已知一条对角线 $AF$ 的中点是 $H$，另一条对角线 $MG$ 必然也从 $H$ 穿过并被 $H$ 平分。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle MDG$ 中求 $MG$ 和 $GH$",
        "work": [
          "$\\because$ 点 $C$，$D$，$G$ 共线，$CG=2$，$CD=1$",
          "$\\therefore DG=CG-CD=2-1=1$",
          "$\\because\\angle ADC=90^\\circ$，点 $C$，$D$，$G$ 共线",
          "$\\therefore\\angle MDG=180^\\circ-\\angle ADC=180^\\circ-90^\\circ=90^\\circ$（平角的定义）",
          "在 $\\mathrm{Rt}\\triangle MDG$（图中淡橙色区域）中，$MD=1$，$DG=1$",
          "$\\therefore MG=\\sqrt{MD^2+DG^2}=\\sqrt{1^2+1^2}=\\sqrt{2}$（勾股定理）",
          "$\\therefore GH=\\dfrac{1}{2}MG=\\dfrac{\\sqrt{2}}{2}$"
        ],
        "why": "$MD$ 和 $DG$ 的长度都是 $1$，且夹角 $\\angle MDG$ 是直角，直接用勾股定理就能算出 $MG$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore GH=\\dfrac{1}{2}MG=\\dfrac{\\sqrt{2}}{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 341.35\"><polygon points=\"170.68,170.68 279.32,170.68 279.32,62.03\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"62.03,170.68 62.03,279.32 279.32,279.32 279.32,170.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"279.32,279.32 387.97,279.32 387.97,62.03 279.32,62.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.03\" y1=\"170.68\" x2=\"387.97\" y2=\"62.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.32\" y1=\"62.03\" x2=\"225\" y2=\"116.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"225\" y1=\"116.35\" x2=\"170.68\" y2=\"170.68\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.03\" y1=\"170.68\" x2=\"279.32\" y2=\"62.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.68\" y1=\"170.68\" x2=\"387.97\" y2=\"62.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"269.32,170.68 269.32,160.68 279.32,160.68\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"62.03\" cy=\"170.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.03\" y=\"175.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.03\" cy=\"279.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.03\" y=\"294.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"279.32\" cy=\"279.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"274.32\" y=\"297.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"279.32\" cy=\"170.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.32\" y=\"183.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"387.97\" cy=\"279.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"393.97\" y=\"294.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"387.97\" cy=\"62.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"393.97\" y=\"56.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"279.32\" cy=\"62.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.32\" y=\"54.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"225\" cy=\"116.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"212\" y=\"112.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"170.68\" cy=\"170.68\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"164.68\" y=\"188.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
        "caption": "取 $AD$ 的中点 $M$，构造平行四边形 $AMFG$ 和直角三角形 $MDG$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "连接 $HM$，$M$，$H$，$G$ 共线且 $GH=\\dfrac{1}{2}MG$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "连接 $AG$、$MF$，构成平行四边形 $AMFG$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle MDG$（$MD=1$，$DG=1$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "算出 $MG=\\sqrt{2}$ 后忘记除以 $2$，误把 $\\sqrt{2}$ 当成 $GH$ 的长。",
      "误把 $DG$ 当成 $CG=2$，忘记减去 $CD=1$。"
    ],
    "summary": "矩形拼接图形中出现斜线中点：利用平行边构造平行四边形或倍长中线，把中点连线变成直角三角形斜边的一半。"
  },
  "17": {
    "answer": "（1）$2$；（2）$3-\\sqrt{3}$",
    "knowledge": [
      {
        "name": "算术平方根、立方根与绝对值",
        "content": "非负数 $a$ 的算术平方根 $\\sqrt{a}\\ge 0$；正数的立方根是正数；负数的绝对值是这个负数的相反数，即当 $a<0$ 时 $|a|=-a$。遇到 $|\\sqrt{3}-2|$ 要先比较 $\\sqrt{3}$ 和 $2$ 的大小再去掉绝对值符号。"
      },
      {
        "name": "零指数幂与负整数指数幂",
        "content": "任何不等于 $0$ 的数的 $0$ 次幂都等于 $1$（$a^0=1$，$a\\ne 0$）；$a^{-p}=\\dfrac{1}{a^p}$（$a\\ne 0$），特别地 $\\left(\\dfrac{1}{2}\\right)^{-1}=2$。"
      }
    ],
    "keys": [
      {
        "q": "$\\sqrt{4}-|-2|+(\\sqrt{6})^0-(-1)$",
        "m": "第（1）题中 $\\sqrt{4}=2$，$|-2|=2$，非零数的 $0$ 次幂 $(\\sqrt{6})^0=1$，$-(-1)=1$。",
        "at": [
          [
            1,
            "$\\sqrt{4}=2$，$|-2|=2$，$(\\sqrt{6})^0=1$，$-(-1)=1$"
          ]
        ]
      },
      {
        "q": "$\\sqrt[3]{8}+|\\sqrt{3}-2|-\\left(\\frac{1}{2}\\right)^{-1}+(\\pi-2023)^0$",
        "m": "第（2）题中 $\\sqrt{3}<2$ 故 $|\\sqrt{3}-2|=2-\\sqrt{3}$，负一次幂 $\\left(\\dfrac{1}{2}\\right)^{-1}=2$，$(\\pi-2023)^0=1$。",
        "at": [
          [
            2,
            "$\\sqrt[3]{8}=2$，$|\\sqrt{3}-2|=2-\\sqrt{3}$，$\\left(\\dfrac{1}{2}\\right)^{-1}=2$，$(\\pi-2023)^0=1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算",
        "m": "先逐项化简每一个根式、绝对值和幂，再从左到右做加减。"
      }
    ],
    "idea": "两道题都先分别把每一小项的根号、绝对值、零指数幂和负指数幂算出结果，再按顺序做加减运算。",
    "steps": [
      {
        "title": "（1）逐项化简再加减",
        "work": [
          "分别化简每一项：$\\sqrt{4}=2$，$|-2|=2$，$(\\sqrt{6})^0=1$，$-(-1)=1$",
          "原式 $=2-2+1+1$",
          "$=0+1+1$",
          "$=2$"
        ],
        "why": "先算乘方、开方和绝对值，再算加减，每一项单独化简最不容易出错。"
      },
      {
        "title": "（2）逐项化简再合并同类项",
        "work": [
          "先比较大小：$\\because 3<4$，$\\therefore\\sqrt{3}<\\sqrt{4}=2$，$\\therefore\\sqrt{3}-2<0$",
          "分别化简每一项：$\\sqrt[3]{8}=2$，$|\\sqrt{3}-2|=2-\\sqrt{3}$，$\\left(\\dfrac{1}{2}\\right)^{-1}=2$，$(\\pi-2023)^0=1$",
          "原式 $=2+(2-\\sqrt{3})-2+1$",
          "$=2+2-\\sqrt{3}-2+1$（去括号）",
          "$=3-\\sqrt{3}$（合并有理数项 $2+2-2+1=3$）"
        ],
        "why": "把 $|\\sqrt{3}-2|$ 化简时一定要先判断里面的正负号，里面的数是负数，去掉绝对值符号要变成这个负数的相反数。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=3-\\sqrt{3}$"
    ],
    "pitfalls": [
      "把 $(\\sqrt{6})^0$ 或 $(\\pi-2023)^0$ 错算成 $0$，任何非零数的 $0$ 次幂都是 $1$。",
      "直接把 $|\\sqrt{3}-2|$ 写成 $\\sqrt{3}-2$，没有比较 $\\sqrt{3}$ 与 $2$ 的大小。",
      "把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 错算成 $-\\dfrac{1}{2}$ 或 $-2$，负指数是取倒数而不是变负号。"
    ],
    "summary": "实数混合计算：先分别化简开方、绝对值、零次幂和负整数次幂，特别注意判断绝对值内的正负，再做加减。"
  },
  "18": {
    "answer": "（1）$x_1=2$，$x_2=\\dfrac{1}{3}$；（2）$x_1=\\dfrac{3}{2}$，$x_2=1$",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "把方程右边化为 $0$，左边分解成两个一次因式的积 $A\\cdot B=0$，则 $A=0$ 或 $B=0$。当方程两边有相同的公因式（如 $x-2$）时，不能直接两边同除以公因式，应移项后提取公因式。"
      },
      {
        "name": "公式法解一元二次方程",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne 0$），当 $\\Delta=b^2-4ac\\ge 0$ 时，方程的根为 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。适合所有一元二次方程，不用猜因式。"
      }
    ],
    "keys": [
      {
        "q": "$3x(x-2)=x-2$",
        "m": "等号左右两边都有公因式 $(x-2)$，移到左边提取公因式最简单，切忌两边同除以 $(x-2)$。",
        "at": [
          [
            1,
            "$3x(x-2)-(x-2)=0$"
          ]
        ]
      },
      {
        "q": "$2x^2-5x+3=0$",
        "m": "已化为一般形式，$a=2$，$b=-5$，$c=3$，可直接用求根公式（或十字相乘法）求解。",
        "at": [
          [
            2,
            "方程中 $a=2$，$b=-5$，$c=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解下列一元二次方程",
        "m": "每道题都要写出两个根 $x_1$ 和 $x_2$。"
      }
    ],
    "idea": "第（1）题移项提取公因式 $(x-2)$；第（2）题用公式法算出判别式并代入求根公式。",
    "steps": [
      {
        "title": "（1）移项、提取公因式求解",
        "work": [
          "$3x(x-2)=x-2$",
          "$3x(x-2)-(x-2)=0$（把右边的 $x-2$ 整体移到左边，添括号）",
          "$(x-2)(3x-1)=0$（提取公因式 $x-2$，注意 $-(x-2)=-1\\cdot(x-2)$）",
          "$x-2=0$ 或 $3x-1=0$（两因式乘积为 $0$，至少有一个因式为 $0$）",
          "$x_1=2$，$x_2=\\dfrac{1}{3}$"
        ],
        "why": "两边都含有 $x-2$，移项后整体提公因式，既不会漏根又算得快。"
      },
      {
        "title": "（2）用公式法求解",
        "work": [
          "方程中 $a=2$，$b=-5$，$c=3$",
          "$\\Delta=b^2-4ac=(-5)^2-4\\times 2\\times 3=25-24=1>0$",
          "$x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}=\\dfrac{-(-5)\\pm\\sqrt{1}}{2\\times 2}$（代入求根公式）",
          "$x=\\dfrac{5\\pm 1}{4}$",
          "$\\therefore x_1=\\dfrac{5+1}{4}=\\dfrac{6}{4}=\\dfrac{3}{2}$，$x_2=\\dfrac{5-1}{4}=\\dfrac{4}{4}=1$"
        ],
        "why": "二次项系数不是 $1$ 时，公式法一步步代入最稳妥，不会因为猜错十字相乘而出错。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore x_1=\\dfrac{5+1}{4}=\\dfrac{6}{4}=\\dfrac{3}{2}$，$x_2=\\dfrac{5-1}{4}=\\dfrac{4}{4}=1$"
    ],
    "check": "第（2）题用因式分解验一遍：$2x^2-5x+3=(2x-3)(x-1)=0$，解得 $x_1=\\dfrac{3}{2}$，$x_2=1$，与公式法结果相同。",
    "pitfalls": [
      "第（1）题把方程两边直接同时除以 $(x-2)$，得到 $3x=1$ 即 $x=\\dfrac{1}{3}$，会漏掉 $x=2$ 这个根（因为 $x-2$ 可能等于 $0$）。",
      "第（1）题提取 $(x-2)$ 后漏写 $-1$，错写成 $(x-2)\\cdot 3x=0$。"
    ],
    "summary": "解一元二次方程先观察结构：两边有相同公因式就移项提公因式，一般形式可直接用公式法或因式分解法。"
  },
  "19": {
    "answer": "$-\\dfrac{5}{2}\\le x<\\dfrac{1}{2}$",
    "knowledge": [
      {
        "name": "解一元一次不等式的步骤与变号法则",
        "content": "依次进行去分母、去括号、移项、合并同类项、系数化为 $1$。最关键的一条：不等式两边同时乘或除以同一个负数时，不等号的方向必须改变。"
      },
      {
        "name": "在数轴上表示不等式组的解集",
        "content": "大于向右画，小于向左画；含等号（$\\ge$ 或 $\\le$）画实心圆点，不含等号（$>$ 或 $<$）画空心圆圈。两个解集重叠的公共部分就是不等式组的解集。"
      }
    ],
    "keys": [
      {
        "q": "$\\begin{cases} x-2\\le 3(x+1) \\\\ x-\\frac{3}{2}>\\frac{4x-5}{3} \\end{cases}$",
        "m": "两个不等式要分别解出各自的范围，再求这两个范围的公共部分。",
        "at": [
          [
            1,
            "解不等式①：$x-2\\le 3(x+1)$"
          ],
          [
            2,
            "解不等式②：$x-\\dfrac{3}{2}>\\dfrac{4x-5}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "将解集在数轴上表示出来",
        "m": "画数轴时必须区分实心圆点（含等号）和空心圆圈（不含等号）。"
      }
    ],
    "idea": "分别解出两个一元一次不等式，注意两边除以负数时不等号要转向，再在数轴上画出两个解集并找出公共部分。",
    "steps": [
      {
        "title": "解第一个不等式",
        "work": [
          "解不等式①：$x-2\\le 3(x+1)$",
          "$x-2\\le 3x+3$（去括号）",
          "$x-3x\\le 3+2$（移项）",
          "$-2x\\le 5$（合并同类项）",
          "$x\\ge -\\dfrac{5}{2}$（两边同时除以 $-2$，除以负数不等号改变方向）"
        ],
        "why": "先去掉括号并把含 $x$ 的项移到左边，最后系数化为 $1$ 时 $-2$ 是负数，必须反转不等号。"
      },
      {
        "title": "解第二个不等式",
        "work": [
          "解不等式②：$x-\\dfrac{3}{2}>\\dfrac{4x-5}{3}$",
          "$6x-9>2(4x-5)$（去分母，两边每一项都乘 $2$ 和 $3$ 的最小公倍数 $6$）",
          "$6x-9>8x-10$（去括号）",
          "$6x-8x>-10+9$（移项）",
          "$-2x>-1$（合并同类项）",
          "$x<\\dfrac{1}{2}$（两边同时除以 $-2$，除以负数不等号改变方向）"
        ],
        "why": "去分母时 $x$ 这一项容易漏乘 $6$，右边分子 $4x-5$ 是整体要加括号。"
      },
      {
        "title": "在数轴上表示并写出解集",
        "work": [
          "在数轴上标出 $-\\dfrac{5}{2}$（即 $-2.5$，位于 $-3$ 和 $-2$ 正中间），画实心圆点并向右画折线（图中红色线）",
          "在数轴上标出 $\\dfrac{1}{2}$（即 $0.5$，位于 $0$ 和 $1$ 正中间），画空心圆圈并向左画折线（图中蓝色线）",
          "两条折线的公共部分（图中淡橙色区域）为 $-\\dfrac{5}{2}\\le x<\\dfrac{1}{2}$",
          "$\\therefore$ 原不等式组的解集为 $-\\dfrac{5}{2}\\le x<\\dfrac{1}{2}$"
        ],
        "why": "借数轴看公共部分最不容易把左右端点写反或漏掉等号。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 原不等式组的解集为 $-\\dfrac{5}{2}\\le x<\\dfrac{1}{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 140\"><rect x=\"108.6\" y=\"64\" width=\"129.9\" height=\"30\" fill=\"#f59e0b\" fill-opacity=\"0.18\"/><line x1=\"22\" y1=\"94\" x2=\"424\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M428,94 l-9,-4 l0,8 z\" fill=\"#1f2937\"/><line x1=\"43.6\" y1=\"90\" x2=\"43.6\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"43.6\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−4</text><line x1=\"86.9\" y1=\"90\" x2=\"86.9\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"86.9\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−3</text><line x1=\"130.2\" y1=\"90\" x2=\"130.2\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"130.2\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−2</text><line x1=\"173.5\" y1=\"90\" x2=\"173.5\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"173.5\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−1</text><line x1=\"216.8\" y1=\"90\" x2=\"216.8\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"216.8\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">0</text><line x1=\"260.1\" y1=\"90\" x2=\"260.1\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"260.1\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">1</text><line x1=\"303.4\" y1=\"90\" x2=\"303.4\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"303.4\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><line x1=\"346.7\" y1=\"90\" x2=\"346.7\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"346.7\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><line x1=\"390.0\" y1=\"90\" x2=\"390.0\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"390.0\" y=\"114\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><polyline points=\"108.6,94 108.6,64 412.0,64\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2\"/><path d=\"M416.0,64 l-8,-4 l0,8 z\" fill=\"#e11d48\"/><circle cx=\"108.6\" cy=\"94\" r=\"4.2\" fill=\"#e11d48\"/><text x=\"108.6\" y=\"56\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">−5/2</text><polyline points=\"238.5,94 238.5,36 32.0,36\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M26.0,36 l8,-4 l0,8 z\" fill=\"#2563eb\"/><circle cx=\"238.5\" cy=\"94\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"238.5\" y=\"28\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">1/2</text></svg>",
        "caption": "不等式组两个解集在数轴上的表示及公共部分",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "$x\\ge-\\dfrac{5}{2}$（$-\\dfrac{5}{2}$ 处画实心圆点，向右）"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "$x<\\dfrac{1}{2}$（$\\dfrac{1}{2}$ 处画空心圆圈，向左）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "公共部分：$-\\dfrac{5}{2}\\le x<\\dfrac{1}{2}$"
          }
        ]
      }
    ],
    "check": "取解集内的整数 $x=0$ 代入原不等式组：①左边 $-2\\le$ 右边 $3$ 成立，②左边 $-1.5>$ 右边 $-\\dfrac{5}{3}\\approx -1.67$ 成立；取边界外 $x=1$ 代入②：左边 $-0.5>$ 右边 $-\\dfrac{1}{3}$ 不成立，说明方向正确。",
    "pitfalls": [
      "解不等式②去分母乘 $6$ 时，漏给前面的 $x$ 乘 $6$，错写成 $x-9>2(4x-5)$。",
      "两边同时除以 $-2$ 时忘记改变不等号方向。",
      "画数轴时把 $-\\dfrac{5}{2}$ 处的实心圆点和 $\\dfrac{1}{2}$ 处的空心圆圈画反。"
    ],
    "summary": "解不等式组：分别解每个不等式（去分母不漏项、除以负数必变号），再用数轴找公共部分。"
  },
  "20": {
    "answer": "化简结果为 $\\dfrac{1}{x-1}$，当 $x=2023$ 时，原式的值为 $\\dfrac{1}{2022}$",
    "knowledge": [
      {
        "name": "分式的混合运算顺序",
        "content": "先算括号里面的（通分化成单个分式），再把除法变成乘以除式的倒数；能因式分解的分子、分母先因式分解（如完全平方公式 $x^2-2x+1=(x-1)^2$、平方差公式 $x^2-1=(x+1)(x-1)$），最后约分化成最简分式。"
      }
    ],
    "keys": [
      {
        "q": "$\\left(1-\\frac{x}{x+1}\\right)\\div\\frac{x^2-2x+1}{x^2-1}$",
        "m": "括号内把 $1$ 通分成 $\\dfrac{x+1}{x+1}$ 相减；除式的分子用完全平方公式、分母用平方差公式因式分解，再把除法变倒数相乘。",
        "at": [
          [
            1,
            "$=\\left(\\dfrac{x+1}{x+1}-\\dfrac{x}{x+1}\\right)\\div\\dfrac{(x-1)^2}{(x+1)(x-1)}$"
          ],
          [
            1,
            "$=\\dfrac{1}{x+1}\\cdot\\dfrac{(x+1)(x-1)}{(x-1)^2}$"
          ]
        ]
      },
      {
        "q": "其中 $x=2023$",
        "m": "必须先化到最简分式再代入 $x=2023$，并且确认 $2023$ 不会让原式分母为 $0$。",
        "at": [
          [
            2,
            "把 $x=2023$ 代入 $\\dfrac{1}{x-1}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "先化简，再求值",
        "m": "写出化简后的最简结果，再代入求值。"
      }
    ],
    "idea": "先把括号内通分、除式分子分母因式分解，再把除法化为乘法并约分，化到最简后代入 $x=2023$。",
    "steps": [
      {
        "title": "通分、因式分解并约分化简",
        "work": [
          "原式 $=\\left(\\dfrac{x+1}{x+1}-\\dfrac{x}{x+1}\\right)\\div\\dfrac{(x-1)^2}{(x+1)(x-1)}$（把 $1$ 通分为 $\\dfrac{x+1}{x+1}$；分子用完全平方公式，分母用平方差公式）",
          "$=\\dfrac{x+1-x}{x+1}\\div\\dfrac{(x-1)^2}{(x+1)(x-1)}$（同分母分式相减，分母不变、分子相减）",
          "$=\\dfrac{1}{x+1}\\cdot\\dfrac{(x+1)(x-1)}{(x-1)^2}$（除以一个分式等于乘以这个分式的倒数）",
          "$=\\dfrac{1}{x-1}$（分子分母约去公因式 $x+1$ 和一个 $x-1$）"
        ],
        "why": "先因式分解再倒数相乘，公因式一眼就能看清，约分一步到位。"
      },
      {
        "title": "代入 $x=2023$ 求值",
        "work": [
          "把 $x=2023$ 代入 $\\dfrac{1}{x-1}$，得",
          "原式 $=\\dfrac{1}{2023-1}=\\dfrac{1}{2022}$"
        ],
        "why": "化简后的式子只有一项，把 $x=2023$ 代进去口算就能得出结果。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "原式 $=\\dfrac{1}{2023-1}=\\dfrac{1}{2022}$"
    ],
    "check": "取 $x=2$ 代入原式：$\\left(1-\\dfrac{2}{3}\\right)\\div\\dfrac{4-4+1}{4-1}=\\dfrac{1}{3}\\div\\dfrac{1}{3}=1$；代入化简结果 $\\dfrac{1}{2-1}=1$，完全一致。",
    "pitfalls": [
      "把除法改成乘法时忘了把除式的分子和分母颠倒过来。",
      "没有先化简就直接把 $x=2023$ 代入原式，计算量巨大且不符合“先化简”的要求。"
    ],
    "summary": "分式化简求值四步：括号内通分、多项式因式分解、除法变倒数相乘、约分后代入求值。"
  },
  "21": {
    "answer": "$DF=AB$",
    "knowledge": [
      {
        "name": "矩形的性质",
        "content": "矩形的四个角都是 $90^\\circ$，对边平行且相等。要证两条线段相等，常利用矩形的对边平行得内错角相等、四个直角得直角相等，去证明两个三角形全等。"
      },
      {
        "name": "两角分别相等且其中一组等角的对边相等的两个三角形全等（AAS）",
        "content": "在两个三角形中，如果两个角分别相等，且其中一组等角所对的边也相等，那么这两个三角形全等。本题中相等的边 $AD$ 和 $EA$ 分别是直角的对边，不是两等角的夹边，因此用的是 AAS。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "提供 $\\angle B=90^\\circ$ 和 $AD\\parallel BC$（从而得到内错角 $\\angle DAF=\\angle AEB$）。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$AE=AD$",
        "m": "$AE$ 和 $AD$ 分别是 $\\triangle EAB$ 和 $\\triangle ADF$ 中直角的对边，提供了全等所需的一组等边。",
        "at": [
          [
            2,
            "$\\begin{cases} \\angle DFA=\\angle B \\\\ \\angle DAF=\\angle AEB \\\\ AD=EA \\end{cases}$"
          ]
        ]
      },
      {
        "q": "$DF\\perp AE$",
        "m": "提供直角 $\\angle DFA=90^\\circ$，与矩形的直角 $\\angle B=90^\\circ$ 相等。",
        "at": [
          [
            1,
            "$\\because DF\\perp AE$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$DF=AB$",
        "m": "只要证明含 $DF$ 的 $\\triangle ADF$ 和含 $AB$ 的 $\\triangle EAB$ 全等，就能得出对应边相等。"
      }
    ],
    "idea": "把要证的 $DF$ 和 $AB$ 分别放进 $\\triangle ADF$ 和 $\\triangle EAB$ 中，用矩形的平行得内错角相等，加上两个直角和已知的 $AD=AE$，用 AAS 证全等。",
    "steps": [
      {
        "title": "找齐两组相等的角",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle B=90^\\circ$，$AD\\parallel BC$（矩形的四个角都是直角，对边平行）",
          "$\\because$ 点 $E$ 在边 $BC$ 上，$AD\\parallel BC$",
          "$\\therefore\\angle DAF=\\angle AEB$（两直线平行，内错角相等）",
          "$\\because DF\\perp AE$",
          "$\\therefore\\angle DFA=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle DFA=\\angle B$（等量代换）"
        ],
        "why": "要证 $\\triangle ADF$ 和 $\\triangle EAB$ 全等，已经有一组边 $AD=EA$，从垂直和平行里正好能挖出两组等角。"
      },
      {
        "title": "证三角形全等得出 $DF=AB$",
        "work": [
          "在 $\\triangle ADF$ 和 $\\triangle EAB$ 中：",
          "$\\begin{cases} \\angle DFA=\\angle B \\\\ \\angle DAF=\\angle AEB \\\\ AD=EA \\end{cases}$",
          "$\\therefore\\triangle ADF\\cong\\triangle EAB$（AAS，两角分别相等且其中一组等角的对边相等的两个三角形全等）",
          "$\\therefore DF=AB$（全等三角形的对应边相等）"
        ],
        "why": "等边 $AD$ 对着直角 $\\angle DFA$，等边 $EA$ 对着直角 $\\angle B$，不是两角的夹边，所以理由写 AAS。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore DF=AB$"
    ],
    "pitfalls": [
      "把全等判定依据错写成 ASA。这里 $AD$ 和 $EA$ 是直角所对的斜边，不是 $\\angle DFA$ 与 $\\angle DAF$ 的夹边，必须是 AAS。",
      "写全等三角形对应顶点顺序错写成 $\\triangle ADF\\cong\\triangle ABE$，应按对应角对齐：$A$ 对 $E$、$D$ 对 $A$、$F$ 对 $B$，写成 $\\triangle ADF\\cong\\triangle EAB$。"
    ],
    "summary": "矩形中证线段相等：先找包含两条线段且条件集中的两个直角三角形，用对边平行找内错角，结合直角和已知等边证全等。"
  },
  "22": {
    "answer": "（1）$40$ 人；（2）$126^\\circ$；（3）$C$ 项目为 $10$ 人，补全条形图见图解；（4）$120$ 人",
    "knowledge": [
      {
        "name": "条形统计图与扇形统计图的联合计算",
        "content": "总人数等于某一项目的具体人数除以该项目所占的百分比；某项目所在扇形的圆心角度数等于 $360^\\circ$ 乘该项目占总人数的比例。"
      },
      {
        "name": "用样本估计总体",
        "content": "用样本中某类别所占的比例乘总体人数，就可以估计总体中该类别的人数。"
      }
    ],
    "keys": [
      {
        "q": "条形图中 $A$ 有 $12$ 人、$B$ 有 $14$ 人、$D$ 有 $4$ 人；扇形图中 $A$ 占 $30\\%$",
        "src": "题图",
        "m": "$A$ 项目同时知道具体人数 $12$ 和占比 $30\\%$，这是求全班总人数的突破口。",
        "at": [
          [
            1,
            "$A$ 项目有 $12$ 人，且在扇形统计图中占 $30\\%$"
          ],
          [
            2,
            "$B$ 项目有 $14$ 人"
          ],
          [
            3,
            "$40-12-14-4=10$"
          ],
          [
            4,
            "样本中选择 $D$ 项目的有 $4$ 人"
          ]
        ]
      },
      {
        "q": "D. 博物旅行",
        "m": "“博物旅行”对应的字母是 $D$，第（4）问要用 $D$ 项目的人数 $4$ 人来算比例。",
        "at": [
          [
            4,
            "“博物旅行”对应 $D$ 项目"
          ]
        ]
      },
      {
        "q": "该校有 $1200$ 名学生",
        "m": "总体人数是 $1200$，乘以样本中 $D$ 项目的占比就能估计全校人数。",
        "at": [
          [
            4,
            "$1200\\times\\dfrac{4}{40}=120$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "（1）求该班学生总人数；（2）计算 $B$ 项目所在扇形的圆心角的度数；（3）将条形统计图补充完整；（4）请你估计选择“博物旅行”项目学生的人数",
        "src": "题干四小问",
        "m": "按顺序依次算出总人数、圆心角、$C$ 项目人数并补图、全校估计人数。"
      }
    ],
    "idea": "先用 $A$ 项目的人数和百分比算出全班总人数，再分别算 $B$ 的圆心角、用总人数减其余三项得 $C$ 的人数并补全条形图，最后用 $D$ 的样本占比乘 $1200$。",
    "steps": [
      {
        "title": "（1）求该班学生总人数",
        "work": [
          "由条形统计图和扇形统计图可知，选择 $A$ 项目有 $12$ 人，且在扇形统计图中占 $30\\%$",
          "该班学生总人数为 $12\\div 30\\%=12\\div 0.3=40$（人）（总人数等于部分人数除以对应百分比）"
        ],
        "why": "四个项目里只有 $A$ 同时给出了人数和百分比，先从 $A$ 入手才能算出总人数。"
      },
      {
        "title": "（2）求 $B$ 项目所在扇形的圆心角度数",
        "work": [
          "由条形统计图可知，选择 $B$ 项目有 $14$ 人",
          "$B$ 项目所在扇形的圆心角度数为 $360^\\circ\\times\\dfrac{14}{40}=126^\\circ$（圆心角度数等于 $360^\\circ$ 乘所占比例）"
        ],
        "why": "整个圆周是 $360^\\circ$，$B$ 占总人数的 $\\dfrac{14}{40}$，圆心角就占 $360^\\circ$ 的 $\\dfrac{14}{40}$。"
      },
      {
        "title": "（3）求 $C$ 项目人数并补全条形统计图",
        "work": [
          "$C$ 项目的人数为 $40-12-14-4=10$（人）（总人数减去 $A$，$B$，$D$ 三个项目的人数）",
          "在条形统计图中 $C$ 项目的上方补画高为 $10$ 的直条，并标上数字 $10$（见图解中红色直条）"
        ],
        "why": "每个学生必须且只能选一个项目，四项人数之和等于全班总人数 $40$。"
      },
      {
        "title": "（4）估计全校选择“博物旅行”的人数",
        "work": [
          "“博物旅行”对应 $D$ 项目，样本中选择 $D$ 项目的有 $4$ 人，占样本总人数的 $\\dfrac{4}{40}$",
          "估计该校选择“博物旅行”项目的学生人数为 $1200\\times\\dfrac{4}{40}=120$（人）（用样本比例估计总体）"
        ],
        "why": "样本中 $D$ 占 $10\\%$，按同样比例推算 $1200$ 名学生中约有 $120$ 人。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "估计该校选择“博物旅行”项目的学生人数为 $1200\\times\\dfrac{4}{40}=120$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 260\"><line x1=\"56\" y1=\"224\" x2=\"362\" y2=\"224\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"56\" y1=\"224\" x2=\"56\" y2=\"28\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M366,224 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M56,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><text x=\"50\" y=\"20\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">人数</text><text x=\"364\" y=\"244\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">项目</text><text x=\"44\" y=\"240\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><line x1=\"56\" y1=\"206.0\" x2=\"61\" y2=\"206.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"210.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">2</text><line x1=\"56\" y1=\"188.0\" x2=\"61\" y2=\"188.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"192.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">4</text><line x1=\"56\" y1=\"170.0\" x2=\"61\" y2=\"170.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"174.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">6</text><line x1=\"56\" y1=\"152.0\" x2=\"61\" y2=\"152.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"156.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">8</text><line x1=\"56\" y1=\"134.0\" x2=\"61\" y2=\"134.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"138.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">10</text><line x1=\"56\" y1=\"116.0\" x2=\"61\" y2=\"116.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"120.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">12</text><line x1=\"56\" y1=\"98.0\" x2=\"61\" y2=\"98.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"102.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">14</text><line x1=\"56\" y1=\"80.0\" x2=\"61\" y2=\"80.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"84.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">16</text><line x1=\"56\" y1=\"62.0\" x2=\"61\" y2=\"62.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"66.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">18</text><line x1=\"56\" y1=\"44.0\" x2=\"61\" y2=\"44.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"48\" y=\"48.0\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">20</text><rect x=\"92\" y=\"116.0\" width=\"38\" height=\"108.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"111\" y=\"110.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">12</text><text x=\"111\" y=\"242\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><rect x=\"162\" y=\"98.0\" width=\"38\" height=\"126.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"181\" y=\"92.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">14</text><text x=\"181\" y=\"242\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><rect x=\"232\" y=\"134.0\" width=\"38\" height=\"90.0\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"251\" y=\"128.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#e11d48\" text-anchor=\"middle\">10</text><text x=\"251\" y=\"242\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">C</text><rect x=\"302\" y=\"188.0\" width=\"38\" height=\"36.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"321\" y=\"182.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><text x=\"321\" y=\"242\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">D</text></svg>",
        "caption": "第（3）问补全后的条形统计图（$C$ 项目为 $10$ 人）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "补画的 $C$ 项目直条，高度对应 $10$ 人"
          }
        ]
      }
    ],
    "check": "检验各项目人数之和：$12+14+10+4=40$；对应圆心角之和：$108^\\circ+126^\\circ+90^\\circ+36^\\circ=360^\\circ$，完全闭合。",
    "pitfalls": [
      "第（1）问用乘法错算成 $12\\times 30\\%=3.6$，已知部分和占比求总数要用除法。",
      "第（3）问算出 $C$ 为 $10$ 人后，只在卷面写字而忘了在条形图上画直条和标数。"
    ],
    "summary": "双统计图题通用入口：找同时在条形图和扇形图里都有数据的那一组，先用除法算出总人数，后面各问就能顺推。"
  },
  "23": {
    "answer": "（1）养鸡场的长为 $15\\text{m}$，宽为 $10\\text{m}$；（2）不能达到 $200\\text{m}^2$",
    "knowledge": [
      {
        "name": "一元二次方程解决几何面积应用题",
        "content": "用未知数表示长方形的长和宽，根据“长 $\\times$ 宽 $=$ 面积”列一元二次方程。解出两个根后，一定要结合实际限制条件（如靠墙一边的长不能超过墙长）检验并舍去不合题意的根。"
      },
      {
        "name": "用判别式判断能否达到某面积",
        "content": "列出方程 $ax^2+bx+c=0$（$a\\ne 0$）后，计算 $\\Delta=b^2-4ac$。如果 $\\Delta<0$，方程没有实数根，说明无法围成所要求的面积。"
      }
    ],
    "keys": [
      {
        "q": "墙长为 $18\\text{m}$",
        "m": "易漏限制：靠墙的边 $AD$（等于 $BC$）长度不能超过 $18\\text{m}$，解完方程必须拿这个条件检验。",
        "at": [
          [
            2,
            "当 $x=7.5$ 时，$AD=BC=35-2\\times 7.5=20>18$，超过墙长 $18\\text{m}$，不合题意，舍去"
          ]
        ]
      },
      {
        "q": "另三边用竹篱笆围成，篱笆总长 $35\\text{m}$",
        "m": "看题图：$AD$ 靠墙，所以竹篱笆只围 $AB$，$BC$，$CD$ 三条边，设 $AB=x\\text{m}$，则 $BC=(35-2x)\\text{m}$。",
        "at": [
          [
            1,
            "设垂直于墙的边 $AB=x\\text{m}$，则平行于墙的边 $BC=(35-2x)\\text{m}$"
          ]
        ]
      },
      {
        "q": "面积为 $150\\text{m}^2$",
        "m": "由“长 $\\times$ 宽 $=150$”列出方程 $x(35-2x)=150$。",
        "at": [
          [
            1,
            "$x(35-2x)=150$"
          ]
        ]
      },
      {
        "q": "能否达到 $200\\text{m}^2$",
        "m": "先假设能达到，列出方程 $x(35-2x)=200$，用判别式判断有没有实数根。",
        "at": [
          [
            3,
            "令 $x(35-2x)=200$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "养鸡场的长和宽各为多少",
        "m": "写出符合墙长限制的长和宽（均带单位 $\\text{m}$）。"
      }
    ],
    "idea": "设垂直于墙的边长为 $x\\text{m}$，则平行于墙的边长为 $(35-2x)\\text{m}$。第（1）问列方程求解后用墙长 $18\\text{m}$ 检验取舍；第（2）问令面积等于 $200$，用判别式判断方程无实数根。",
    "steps": [
      {
        "title": "（1）设未知数并列方程",
        "work": [
          "设垂直于墙的边 $AB=x\\text{m}$，则平行于墙的边 $BC=(35-2x)\\text{m}$（$AB+BC+CD=35$ 且 $AB=CD$）",
          "由长方形面积等于 $150\\text{m}^2$，列方程：$x(35-2x)=150$",
          "$35x-2x^2=150$（去括号）",
          "$2x^2-35x+150=0$（全部移到等号右边并整理）"
        ],
        "why": "设垂直于墙的边为 $x$，另一条边是 $35-2x$，没有分母，解方程更方便。"
      },
      {
        "title": "（1）解方程并结合墙长检验",
        "work": [
          "在方程 $2x^2-35x+150=0$ 中，$a=2$，$b=-35$，$c=150$",
          "$\\Delta=(-35)^2-4\\times 2\\times 150=1225-1200=25$",
          "$x=\\dfrac{35\\pm\\sqrt{25}}{2\\times 2}=\\dfrac{35\\pm 5}{4}$（求根公式）",
          "$\\therefore x_1=\\dfrac{35-5}{4}=7.5$，$x_2=\\dfrac{35+5}{4}=10$",
          "检验靠墙的边 $AD$（$AD=BC$）是否超过墙长 $18\\text{m}$：",
          "当 $x=7.5$ 时，$AD=BC=35-2\\times 7.5=20>18$，超过墙长 $18\\text{m}$，不合题意，舍去",
          "当 $x=10$ 时，$AD=BC=35-2\\times 10=15\\le 18$，符合题意",
          "答：养鸡场的长为 $15\\text{m}$，宽为 $10\\text{m}$"
        ],
        "why": "方程的两个根都是正数，很容易漏检验；必须算出对应的靠墙边长，和墙长 $18\\text{m}$ 比大小。"
      },
      {
        "title": "（2）用判别式判断是否能达到 $200\\text{m}^2$",
        "work": [
          "不能达到 $200\\text{m}^2$，理由如下：",
          "令 $x(35-2x)=200$",
          "$35x-2x^2=200$（去括号）",
          "$2x^2-35x+200=0$（移项整理）",
          "$\\Delta=(-35)^2-4\\times 2\\times 200=1225-1600=-375<0$",
          "$\\because\\Delta<0$，$\\therefore$ 方程 $2x^2-35x+200=0$ 没有实数根（判别式小于 $0$ 时一元二次方程无实数根）",
          "$\\therefore$ 围成养鸡场的面积不能达到 $200\\text{m}^2$"
        ],
        "why": "想知道面积能不能等于 $200$，就把面积设为 $200$ 列方程，看是否存在满足条件的边长 $x$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 围成养鸡场的面积不能达到 $200\\text{m}^2$"
    ],
    "check": "检验第（1）问：篱笆总长 $10+15+10=35\\text{m}$，面积 $15\\times 10=150\\text{m}^2$，靠墙边 $15\\text{m}\\le 18\\text{m}$，全部满足。",
    "pitfalls": [
      "第（1）问解出 $x_1=7.5$ 和 $x_2=10$ 后忘记用墙长 $18\\text{m}$ 检验，把 $20\\text{m}$ 和 $7.5\\text{m}$ 也当成正确答案。",
      "错把 $35$ 当成四条边的周长，把平行于墙的边错写成 $\\dfrac{35-2x}{2}$。"
    ],
    "summary": "靠墙围长方形应用题：三边总长等于两宽加一长，解出方程后务必用墙长检验靠墙边，判断能否达到某面积直接算判别式。"
  },
  "24": {
    "answer": "（1）$CD=\\dfrac{15}{2}$；（2）$\\triangle ABE\\sim\\triangle ACB$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。出现平行线和两条相交线段围成的对顶三角形（“8”字形）时，直接用内错角相等证相似。"
      },
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "两个三角形有两组对应边的比相等，并且这两组边的夹角相等，那么这两个三角形相似。有公共角且已知公共角两边长度时，优先算两边的比。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\parallel CD$",
        "m": "平行线给出两对相等的内错角，直接证明 $\\triangle ABE\\sim\\triangle CDE$。",
        "at": [
          [
            1,
            "$\\because AB\\parallel CD$"
          ]
        ]
      },
      {
        "q": "$AB=6$，$AE=4$，$AC=9$",
        "m": "先算 $CE=AC-AE=5$ 供第（1）问求 $CD$；第（2）问里 $AE=4$，$AB=6$，$AC=9$ 正好满足 $\\dfrac{AE}{AB}=\\dfrac{AB}{AC}=\\dfrac{2}{3}$。",
        "at": [
          [
            1,
            "$\\therefore CE=AC-AE=9-4=5$"
          ],
          [
            2,
            "$\\therefore\\dfrac{AE}{AB}=\\dfrac{4}{6}=\\dfrac{2}{3}$，$\\dfrac{AB}{AC}=\\dfrac{6}{9}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "（1）求 $CD$ 的长；（2）求证：$\\triangle ABE\\sim\\triangle ACB$",
        "src": "题干两小问",
        "m": "第（1）问用平行证相似算比例，第（2）问用公共角和两边成比例证相似。"
      }
    ],
    "idea": "第（1）问先算 $CE=5$，由 $AB\\parallel CD$ 证 $\\triangle ABE\\sim\\triangle CDE$ 求 $CD$；第（2）问抓住公共角 $\\angle A$，算出夹角两边的比相等即可证相似。",
    "steps": [
      {
        "title": "（1）证 $\\triangle ABE\\sim\\triangle CDE$ 并求 $CD$",
        "work": [
          "$\\because$ 点 $E$ 在线段 $AC$ 上，$AE=4$，$AC=9$",
          "$\\therefore CE=AC-AE=9-4=5$",
          "$\\because AB\\parallel CD$",
          "$\\therefore\\angle BAE=\\angle DCE$，$\\angle ABE=\\angle CDE$（两直线平行，内错角相等）",
          "$\\therefore\\triangle ABE\\sim\\triangle CDE$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AB}{CD}=\\dfrac{AE}{CE}$（相似三角形的对应边成比例）",
          "$\\dfrac{6}{CD}=\\dfrac{4}{5}$（代入 $AB=6$，$AE=4$，$CE=5$）",
          "$4CD=30$（交叉相乘）",
          "$CD=\\dfrac{15}{2}$（两边同时除以 $4$ 并约分）"
        ],
        "why": "$AB$ 和 $CD$ 平行且 $AC$ 与 $BD$ 交于点 $E$，构成典型的平行相似，先算出 $CE$ 就能列比例式求 $CD$。"
      },
      {
        "title": "（2）用两边成比例且夹角相等证 $\\triangle ABE\\sim\\triangle ACB$",
        "work": [
          "$\\because AE=4$，$AB=6$，$AC=9$",
          "$\\therefore\\dfrac{AE}{AB}=\\dfrac{4}{6}=\\dfrac{2}{3}$，$\\dfrac{AB}{AC}=\\dfrac{6}{9}=\\dfrac{2}{3}$",
          "$\\therefore\\dfrac{AE}{AB}=\\dfrac{AB}{AC}$",
          "又 $\\because\\angle BAE=\\angle CAB$（公共角）",
          "$\\therefore\\triangle ABE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "两个三角形共用 $\\angle A$，没有其他已知角，自然想到分别算 $\\angle A$ 两边在两个三角形里的比值。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore\\triangle ABE\\sim\\triangle ACB$"
    ],
    "pitfalls": [
      "第（1）问误把 $AC=9$ 直接当成 $CE$ 代入比例式，忘记减掉 $AE=4$。",
      "第（2）问把对应边配错，去算 $\\dfrac{AE}{AC}$ 和 $\\dfrac{AB}{BC}$；应按 $\\triangle ABE\\sim\\triangle ACB$ 的顶点顺序，小边配小边（$AE$ 配 $AB$），大边配大边（$AB$ 配 $AC$）。"
    ],
    "summary": "遇平行线交叉三角形用两角相等证相似；有公共角且已知多条边长时，按短边配短边、长边配长边检验两边成比例。"
  },
  "25": {
    "answer": "（1）$10\\text{cm}$；（2）$t=2$；（3）$t=3$ 或 $t=\\dfrac{40}{11}$",
    "knowledge": [
      {
        "name": "动点线段长的表示与时间范围",
        "content": "路程等于速度乘时间。动点从端点出发沿线段靠近或远离某点时，靠近终点用“总长减已走的路程”，远离起点直接用“已走的路程”。多点同时运动、遇端点即停时，时间上限取各点到达所需时间的最小值。"
      },
      {
        "name": "直角三角形相似的分类讨论",
        "content": "题目说“以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似”而没有用“$\\sim$”固定对应顺序时，必须分类讨论。两直角必定对应（$\\angle C=\\angle C=90^\\circ$），两条直角边有两种对应方式：$\\dfrac{CP}{CA}=\\dfrac{CQ}{CB}$ 或 $\\dfrac{CP}{CB}=\\dfrac{CQ}{CA}$。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$，$AC=20\\text{cm}$，$BC=15\\text{cm}$",
        "m": "$\\triangle CPQ$ 也是直角三角形，可用勾股定理算 $PQ$，且 $\\angle C$ 是两个三角形共同的直角。",
        "at": [
          [
            1,
            "$CP=AC-AP=20-4t$"
          ],
          [
            2,
            "在 $\\mathrm{Rt}\\triangle CPQ$ 中，$\\angle C=90^\\circ$"
          ]
        ]
      },
      {
        "q": "点 $P$ 的速度是 $4\\text{cm/s}$，点 $Q$ 的速度是 $2\\text{cm/s}$",
        "m": "运动 $t$ 秒后，$AP=4t$，所以 $CP=20-4t$；$Q$ 从 $C$ 出发，所以 $CQ=2t$。",
        "at": [
          [
            1,
            "$AP=4t$"
          ],
          [
            1,
            "$CQ=2t$"
          ]
        ]
      },
      {
        "q": "当有一点到达所在线段的端点时，就停止运动",
        "m": "易漏范围：点 $P$ 走完 $AC$ 需 $20\\div 4=5\\text{s}$，点 $Q$ 走完 $BC$ 需 $15\\div 2=7.5\\text{s}$，所以 $0\\le t\\le 5$，超出 $5$ 秒的解必须舍去。",
        "at": [
          [
            1,
            "$\\therefore 0\\le t\\le 5$"
          ],
          [
            3,
            "$\\because 0\\le t\\le 5$，$\\therefore t=6$ 超出运动时间范围，舍去"
          ]
        ]
      },
      {
        "q": "以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似",
        "m": "没有写“$\\sim$”，对应顶点顺序不确定，除直角 $C$ 对 $C$ 外，要分 $P$ 对 $A$ 和 $P$ 对 $B$ 两种情况讨论。",
        "at": [
          [
            4,
            "情况一：$\\triangle CPQ\\sim\\triangle CAB$"
          ],
          [
            4,
            "情况二：$\\triangle CPQ\\sim\\triangle CBA$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "（1）$P$，$Q$ 两点之间的距离是多少？（2）当 $t$ 为多少时，$PQ$ 的长度等于 $4\\sqrt{10}$？（3）当 $t$ 为多少时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似？",
        "src": "题干三小问",
        "m": "依次用 $t$ 表示线段、列勾股方程并检验范围、分两种相似情况列比例方程。"
      }
    ],
    "idea": "先用 $t$ 写出 $CP=20-4t$ 和 $CQ=2t$，并定出运动时间范围 $0\\le t\\le 5$。第（1）（2）问都在 $\\mathrm{Rt}\\triangle CPQ$ 中用勾股定理，第（2）问注意舍去超时的根；第（3）问分 $\\triangle CPQ\\sim\\triangle CAB$ 和 $\\triangle CPQ\\sim\\triangle CBA$ 两种情况求解。",
    "steps": [
      {
        "title": "先确定线段表达式和 $t$ 的取值范围",
        "work": [
          "运动 $t$ 秒后，点 $P$ 从 $A$ 沿 $AC$ 向 $C$ 运动，点 $Q$ 从 $C$ 沿 $CB$ 向 $B$ 运动",
          "$AP=4t$，$CP=AC-AP=20-4t$，$CQ=2t$（单位：$\\text{cm}$）",
          "点 $P$ 到达点 $C$ 需要 $20\\div 4=5$（秒），点 $Q$ 到达点 $B$ 需要 $15\\div 2=7.5$（秒）",
          "$\\because$ 当有一点到达端点时就停止运动",
          "$\\therefore 0\\le t\\le 5$（取两个时间中较小的 $5$ 秒为上限）"
        ],
        "why": "动点题先写清每条边关于 $t$ 的式子和时间上限，后面三问都能直接拿来用，也不会忘记舍去不合题意的根。"
      },
      {
        "title": "（1）当 $t=3$ 时求 $PQ$",
        "work": [
          "当 $t=3$ 时，$CP=20-4\\times 3=8$（cm），$CQ=2\\times 3=6$（cm）",
          "在 $\\mathrm{Rt}\\triangle CPQ$ 中，$\\angle C=90^\\circ$",
          "$\\therefore PQ=\\sqrt{CP^2+CQ^2}=\\sqrt{8^2+6^2}=\\sqrt{64+36}=\\sqrt{100}=10$（cm）（勾股定理）"
        ],
        "why": "已知 $t=3$，先算出两条直角边 $CP$ 和 $CQ$，直接用勾股定理求斜边 $PQ$。"
      },
      {
        "title": "（2）由 $PQ=4\\sqrt{10}$ 列方程求 $t$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle CPQ$ 中，$CP^2+CQ^2=PQ^2$（勾股定理）",
          "$(20-4t)^2+(2t)^2=(4\\sqrt{10})^2$（代入 $CP=20-4t$，$CQ=2t$，$PQ=4\\sqrt{10}$）",
          "$400-160t+16t^2+4t^2=160$（展开左边，右边 $(4\\sqrt{10})^2=16\\times 10=160$）",
          "$20t^2-160t+240=0$（移项、合并同类项）",
          "$t^2-8t+12=0$（两边同时除以 $20$）",
          "$(t-2)(t-6)=0$（因式分解）",
          "$t_1=2$，$t_2=6$",
          "$\\because 0\\le t\\le 5$，$\\therefore t=6$ 超出运动时间范围，舍去",
          "$\\therefore t=2$"
        ],
        "why": "把 $PQ^2$ 写成方程解出 $t$ 后，必须拿第 1 步求出的 $0\\le t\\le 5$ 去筛一遍。"
      },
      {
        "title": "（3）分类讨论求相似时的 $t$",
        "work": [
          "要使 $C$，$P$，$Q$ 围成三角形，须 $0<t<5$；两三角形共用直角 $\\angle PCQ=\\angle ACB=90^\\circ$，分两种对应情况讨论：",
          "情况一：$\\triangle CPQ\\sim\\triangle CAB$（见第一幅图，图中红色虚线 $PQ$ 平行于 $AB$，图中蓝色标记角 $\\angle CPQ=\\angle A$）",
          "$\\dfrac{CP}{CA}=\\dfrac{CQ}{CB}$（相似三角形的对应边成比例）",
          "$\\dfrac{20-4t}{20}=\\dfrac{2t}{15}$（代入各边长）",
          "$15(20-4t)=40t$（交叉相乘）",
          "$300-60t=40t$（去括号）",
          "$100t=300$（移项、合并）",
          "$t=3$（满足 $0<3<5$，符合题意）",
          "情况二：$\\triangle CPQ\\sim\\triangle CBA$（见第二幅图，图中绿色虚线 $PQ$ 使 $\\angle CPQ=\\angle B$，图中蓝色标记角）",
          "$\\dfrac{CP}{CB}=\\dfrac{CQ}{CA}$（相似三角形的对应边成比例）",
          "$\\dfrac{20-4t}{15}=\\dfrac{2t}{20}$（代入各边长）",
          "$20(20-4t)=30t$（交叉相乘）",
          "$400-80t=30t$（去括号）",
          "$110t=400$（移项、合并）",
          "$t=\\dfrac{40}{11}$（满足 $0<\\dfrac{40}{11}<5$，符合题意）",
          "综上，当 $t=3$ 或 $t=\\dfrac{40}{11}$ 时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
        ],
        "why": "题目用文字说“以点 $C$，$P$，$Q$ 为顶点的三角形”而不是符号 $\\triangle CPQ\\sim\\triangle CAB$，这就是提醒必须把两条直角边的两种对应关系都算出来。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "综上，当 $t=3$ 或 $t=\\dfrac{40}{11}$ 时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 249.85\"><polygon points=\"242.38,52.27 164.88,110.39 285.97,110.39\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"48.64,197.58 351.36,197.58 242.38,52.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.88\" y1=\"110.39\" x2=\"285.97\" y2=\"110.39\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"234.38,58.27 240.38,66.27 248.38,60.27\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M179.28,99.59 A18,18 0 0,1 182.88,110.39\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M66.24,184.38 A22,22 0 0,1 70.64,197.58\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"48.64\" cy=\"197.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.64\" y=\"209.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"351.36\" cy=\"197.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.36\" y=\"209.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"242.38\" cy=\"52.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"238.38\" y=\"42.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"164.88\" cy=\"110.39\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"148.88\" y=\"106.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"285.97\" cy=\"110.39\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"293.97\" y=\"108.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"189.63\" y=\"75.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">8</text><text x=\"271.18\" y=\"77.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">6</text></svg>",
        "caption": "第（3）问情况一：$\\triangle CPQ\\sim\\triangle CAB$（$t=3$ 时，$PQ\\parallel AB$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "$t=3$ 时的线段 $PQ$ 及 $\\triangle CPQ$（$CP=8$，$CQ=6$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "对应角 $\\angle CPQ=\\angle A$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 249.85\"><polygon points=\"242.38,52.27 189.54,91.9 295.22,122.72\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"48.64,197.58 351.36,197.58 242.38,52.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.54\" y1=\"91.9\" x2=\"295.22\" y2=\"122.72\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"234.38,58.27 240.38,66.27 248.38,60.27\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M202.34,82.3 A16,16 0 0,1 204.9,96.38\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M329.36,197.58 A22,22 0 0,1 338.16,179.98\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"48.64\" cy=\"197.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.64\" y=\"209.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"351.36\" cy=\"197.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.36\" y=\"209.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"242.38\" cy=\"52.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"238.38\" y=\"42.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"189.54\" cy=\"91.9\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"173.54\" y=\"85.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P</text><circle cx=\"295.22\" cy=\"122.72\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"303.22\" y=\"120.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q</text></svg>",
        "caption": "第（3）问情况二：$\\triangle CPQ\\sim\\triangle CBA$（$t=\\dfrac{40}{11}$ 时）",
        "legend": [
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "$t=\\dfrac{40}{11}$ 时的线段 $PQ$ 及 $\\triangle CPQ$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "对应角 $\\angle CPQ=\\angle B$"
          }
        ]
      }
    ],
    "check": "检验第（3）问情况二：$t=\\dfrac{40}{11}$ 时，$CP=20-\\dfrac{160}{11}=\\dfrac{60}{11}$，$CQ=\\dfrac{80}{11}$，比值 $\\dfrac{CP}{CB}=\\dfrac{60}{11\\times 15}=\\dfrac{4}{11}$，$\\dfrac{CQ}{CA}=\\dfrac{80}{11\\times 20}=\\dfrac{4}{11}$，两比相等，正确。",
    "pitfalls": [
      "第（2）问忘了 $0\\le t\\le 5$ 的限制，把 $t=6$ 也保留成答案（$t=6$ 时点 $P$ 早已越过点 $C$）。",
      "第（3）问只算了 $PQ\\parallel AB$ 的 $t=3$ 这一种情况，漏掉了交换两条直角边对应的情况二 $t=\\dfrac{40}{11}$。"
    ],
    "summary": "直角三角形双动点题：先定时间上限，再把边写成 $t$ 的式子；文字说“以三点为顶点相似”时，务必分两种对应边讨论。"
  },
  "26": {
    "answer": "（1）①$\\angle EAB=\\angle CBA$，$BE=2CF$（或 $CF=\\dfrac{1}{2}BE$）；②仍然成立；（2）$BE=2\\sqrt{3}CF$",
    "knowledge": [
      {
        "name": "等腰三角形“三线合一”与直角三角形斜边中线性质",
        "content": "等腰三角形底边上的高、中线、顶角平分线重合；直角三角形斜边上的中线等于斜边的一半。遇到等腰三角形和线段中点时，常作底边上的高（即中线）与中位线联动。"
      },
      {
        "name": "三角形中位线定理",
        "content": "连接三角形两边中点的线段叫做三角形的中位线，中位线平行于第三边且等于第三边的一半。题目给出一条边的中点（如点 $F$ 是 $BD$ 的中点），再取另一条边的中点，就能构造中位线把线段折半并转移方向。"
      },
      {
        "name": "含 $30^\\circ$ 角的直角三角形的三边关系",
        "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半；由勾股定理可推出，$60^\\circ$ 角所对的直角边等于 $30^\\circ$ 角所对直角边的 $\\sqrt{3}$ 倍。"
      }
    ],
    "keys": [
      {
        "q": "等腰 $\\triangle ABC$ 中，$AC=BC$",
        "m": "两个底角相等（$\\angle CAB=\\angle CBA$），作底边 $AB$ 上的高就能平分底边 $AB$。",
        "at": [
          [
            1,
            "$\\because AC=BC$，$\\angle CAB=45^\\circ$"
          ],
          [
            2,
            "$\\because AC=BC$，$CM\\perp AB$"
          ],
          [
            4,
            "$\\because AC=BC$，点 $T$ 是 $AB$ 的中点"
          ]
        ]
      },
      {
        "q": "$\\angle DAE=90^\\circ$，$\\angle ADE=\\frac{1}{2}\\angle ACB$",
        "m": "当 $\\angle ACB=90^\\circ$ 时 $\\angle ADE=45^\\circ$，得 $AE=AD$；当 $\\angle ACB=120^\\circ$ 时 $\\angle ADE=60^\\circ$，得 $AE=\\sqrt{3}AD$。",
        "at": [
          [
            1,
            "$\\angle ADE=\\dfrac{1}{2}\\angle ACB=45^\\circ$"
          ],
          [
            2,
            "$\\angle ADE=45^\\circ$"
          ],
          [
            5,
            "$\\angle ADE=\\dfrac{1}{2}\\angle ACB=60^\\circ$"
          ]
        ]
      },
      {
        "q": "点 $F$ 是 $BD$ 的中点",
        "m": "第（1）问①里 $CF$ 是 $\\mathrm{Rt}\\triangle BCD$ 斜边中线；②里 $BF=\\dfrac{1}{2}BD$ 推出 $MF=\\dfrac{1}{2}AD$；第（2）问里和 $AB$ 中点 $T$ 构成 $\\triangle ABD$ 的中位线 $FT$。",
        "at": [
          [
            1,
            "$\\because$ 点 $F$ 是 $BD$ 的中点"
          ],
          [
            3,
            "$\\because$ 点 $F$ 是 $BD$ 的中点，$\\therefore BF=\\dfrac{1}{2}BD$"
          ],
          [
            4,
            "$\\because$ 点 $T$ 是 $AB$ 的中点，点 $F$ 是 $BD$ 的中点"
          ]
        ]
      },
      {
        "q": "思路一：作等腰 $\\triangle ABC$ 底边上的高 $CM$，并取 $BE$ 的中点 $N$",
        "m": "第（1）问②按此思路，$MN$ 是 $\\triangle ABE$ 的中位线，证明 $\\triangle CMF\\cong\\triangle BMN$ 就能把 $CF$ 与 $BN=\\dfrac{1}{2}BE$ 联系起来。",
        "at": [
          [
            2,
            "作 $CM\\perp AB$ 于点 $M$"
          ],
          [
            2,
            "取 $BE$ 的中点 $N$，连接 $MN$"
          ]
        ]
      },
      {
        "q": "当 $\\angle CAB=30^\\circ$ 时",
        "m": "$\\angle ACB=120^\\circ$，$\\triangle CTB$ 和 $\\triangle ADE$ 都是含 $30^\\circ$ 角的直角三角形，边的比出现 $\\sqrt{3}$。",
        "at": [
          [
            4,
            "$\\because AC=BC$，$\\angle CAB=30^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "（1）①请直接写出 $\\angle EAB$ 与 $\\angle CBA$ 的数量关系、线段 $BE$ 与线段 $CF$ 的数量关系；②线段 $BE$ 与线段 $CF$ 的数量关系是否仍然成立？（2）写出线段 $BE$ 与线段 $CF$ 的数量关系，并说明理由",
        "src": "题干三小问",
        "m": "依次解决特殊位置、旋转到 $AB$ 上的位置、以及底角变为 $30^\\circ$ 后的一般推广。"
      }
    ],
    "idea": "第（1）问①用全等 $\\triangle ABE\\cong\\triangle ABD$ 得 $BE=BD$，再由直角三角形斜边中线得 $CF=\\dfrac{1}{2}BD$；第（1）问②沿用思路一，作高 $CM$ 并取 $BE$ 中点 $N$，借中位线 $MN$ 证明 $\\triangle CMF\\cong\\triangle BMN$；第（2）问同样取底边 $AB$ 中点 $T$ 连 $CT$，$FT$，构造中位线并证明 $\\triangle BAE\\sim\\triangle CTF$。",
    "steps": [
      {
        "title": "（1）① 求 $\\angle EAB$ 与 $\\angle CBA$ 以及 $BE$ 与 $CF$ 的数量关系",
        "work": [
          "$\\because AC=BC$，$\\angle CAB=45^\\circ$",
          "$\\therefore\\angle CBA=\\angle CAB=45^\\circ$（等边对等角），$\\angle ACB=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和定理）",
          "在题图 1 中，点 $D$ 在边 $AC$ 上，$\\angle DAE=90^\\circ$，$\\angle DAB=\\angle CAB=45^\\circ$",
          "$\\therefore\\angle EAB=\\angle DAE-\\angle DAB=90^\\circ-45^\\circ=45^\\circ$",
          "$\\therefore\\angle EAB=\\angle CBA$",
          "在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\angle DAE=90^\\circ$，$\\angle ADE=\\dfrac{1}{2}\\angle ACB=45^\\circ$",
          "$\\therefore\\angle AED=90^\\circ-45^\\circ=45^\\circ=\\angle ADE$（直角三角形的两个锐角互余）",
          "$\\therefore AE=AD$（等角对等边）",
          "在 $\\triangle ABE$ 和 $\\triangle ABD$ 中，$AE=AD$，$\\angle EAB=\\angle DAB=45^\\circ$，$AB=AB$",
          "$\\therefore\\triangle ABE\\cong\\triangle ABD$（SAS），$\\therefore BE=BD$（全等三角形的对应边相等）",
          "在 $\\mathrm{Rt}\\triangle BCD$ 中，$\\angle BCD=\\angle ACB=90^\\circ$，$\\because$ 点 $F$ 是 $BD$ 的中点",
          "$\\therefore CF=\\dfrac{1}{2}BD$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\therefore BE=2CF$（等量代换）"
        ],
        "why": "$\\angle EAB$ 和 $\\angle DAB$ 都是 $45^\\circ$，且 $AE=AD$，共用边 $AB$，顺手就能证出 $BE=BD$，再对接斜边中线 $CF$。"
      },
      {
        "title": "（1）② 按思路一作辅助线，求 $CM$，$BM$ 和 $MN$",
        "work": [
          "结论 $BE=2CF$ 仍然成立，证明如下：",
          "作 $CM\\perp AB$ 于点 $M$（第一幅图中红色虚线），取 $BE$ 的中点 $N$，连接 $MN$（第一幅图中蓝色虚线）",
          "由第 1 步已证得 $\\angle ACB=90^\\circ$，$\\angle ADE=45^\\circ$，$AE=AD$",
          "$\\because AC=BC$，$CM\\perp AB$",
          "$\\therefore$ 点 $M$ 是 $AB$ 的中点，即 $AM=BM=\\dfrac{1}{2}AB$（等腰三角形三线合一），$\\angle CMB=90^\\circ$",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，点 $M$ 是斜边 $AB$ 的中点",
          "$\\therefore CM=\\dfrac{1}{2}AB=BM$（直角三角形斜边上的中线等于斜边的一半）",
          "在 $\\triangle ABE$ 中，$\\because$ 点 $M$ 是 $AB$ 的中点，点 $N$ 是 $BE$ 的中点",
          "$\\therefore MN$ 是 $\\triangle ABE$ 的中位线，$MN\\parallel AE$ 且 $MN=\\dfrac{1}{2}AE=\\dfrac{1}{2}AD$（三角形中位线定理）",
          "$\\because$ 点 $D$ 在 $AB$ 上，$\\angle DAE=90^\\circ$，即 $\\angle BAE=90^\\circ$",
          "$\\therefore\\angle BMN=\\angle BAE=90^\\circ$（两直线平行，同位角相等）"
        ],
        "why": "作高 $CM$ 既得到了直角又得到了底边中点 $M$，再配上 $BE$ 的中点 $N$，立刻构出中位线 $MN$，把 $AE$ 折半转移到 $AB$ 边上。"
      },
      {
        "title": "（1）② 证明 $MF=MN$ 及 $\\triangle CMF\\cong\\triangle BMN$",
        "work": [
          "$\\because$ 点 $F$ 是 $BD$ 的中点，$\\therefore BF=\\dfrac{1}{2}BD$",
          "$\\because$ 点 $D$ 在线段 $AB$ 上，$\\therefore BD<AB$，$\\therefore BF=\\dfrac{1}{2}BD<\\dfrac{1}{2}AB=BM$，即点 $F$ 在线段 $BM$ 上，$\\therefore\\angle CMF=\\angle CMB=90^\\circ$",
          "$\\therefore MF=BM-BF=\\dfrac{1}{2}AB-\\dfrac{1}{2}BD=\\dfrac{1}{2}(AB-BD)=\\dfrac{1}{2}AD$",
          "$\\because MN=\\dfrac{1}{2}AD$（第 2 步已证），$\\therefore MF=MN$",
          "在 $\\triangle CMF$（第一幅图中淡红色区域）和 $\\triangle BMN$（第一幅图中淡蓝色区域）中：",
          "$\\begin{cases} CM=BM \\\\ \\angle CMF=\\angle BMN=90^\\circ \\\\ MF=MN \\end{cases}$",
          "$\\therefore\\triangle CMF\\cong\\triangle BMN$（SAS）",
          "$\\therefore CF=BN$（全等三角形的对应边相等）",
          "$\\because$ 点 $N$ 是 $BE$ 的中点，$\\therefore BE=2BN=2CF$"
        ],
        "why": "用 $BM-BF$ 算出 $MF=\\dfrac{1}{2}(AB-BD)=\\dfrac{1}{2}AD$，无论点 $D$ 在 $M$ 的左边还是右边都同样成立，直接完成 SAS 全等。"
      },
      {
        "title": "（2）取 $AB$ 中点 $T$，求 $\\dfrac{AB}{CT}$ 与 $\\angle CTF$",
        "work": [
          "数量关系为 $BE=2\\sqrt{3}CF$，理由如下：",
          "取 $AB$ 的中点 $T$，连接 $CT$（第二幅图中红色虚线）和 $FT$（第二幅图中蓝色虚线）",
          "$\\because AC=BC$，$\\angle CAB=30^\\circ$",
          "$\\therefore\\angle CBA=30^\\circ$（等边对等角），$\\angle ACB=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（三角形内角和定理）",
          "$\\because AC=BC$，点 $T$ 是 $AB$ 的中点",
          "$\\therefore CT\\perp AB$（等腰三角形三线合一），$\\angle CTB=90^\\circ$，$BT=\\dfrac{1}{2}AB$",
          "在 $\\mathrm{Rt}\\triangle CTB$ 中，$\\angle CTB=90^\\circ$，$\\angle CBT=30^\\circ$",
          "$\\therefore BC=2CT$（在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\therefore BT=\\sqrt{BC^2-CT^2}=\\sqrt{(2CT)^2-CT^2}=\\sqrt{3}CT$（勾股定理）",
          "$\\therefore AB=2BT=2\\sqrt{3}CT$，即 $\\dfrac{AB}{CT}=2\\sqrt{3}$",
          "在 $\\triangle ABD$ 中，$\\because$ 点 $T$ 是 $AB$ 的中点，点 $F$ 是 $BD$ 的中点",
          "$\\therefore FT$ 是 $\\triangle ABD$ 的中位线，$FT\\parallel AD$，$FT=\\dfrac{1}{2}AD$（即 $AD=2FT$）（三角形中位线定理）",
          "$\\therefore\\angle FTB=\\angle DAB=\\angle CAB=30^\\circ$（两直线平行，同位角相等）",
          "$\\therefore\\angle CTF=\\angle CTB-\\angle FTB=90^\\circ-30^\\circ=60^\\circ$（第二幅图中绿色标记角）"
        ],
        "why": "和第（1）问②的思路一脉相承：见到 $BD$ 中点 $F$ 和等腰底边 $AB$，取 $AB$ 中点 $T$ 既得到底边高 $CT$，又能连出 $\\triangle ABD$ 的中位线 $FT$。"
      },
      {
        "title": "（2）求 $\\dfrac{AE}{FT}$ 与 $\\angle BAE$，证 $\\triangle BAE\\sim\\triangle CTF$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\angle DAE=90^\\circ$，$\\angle ADE=\\dfrac{1}{2}\\angle ACB=60^\\circ$",
          "$\\therefore\\angle AED=90^\\circ-60^\\circ=30^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore DE=2AD$（在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\therefore AE=\\sqrt{DE^2-AD^2}=\\sqrt{(2AD)^2-AD^2}=\\sqrt{3}AD$（勾股定理）",
          "$\\because AD=2FT$（第 4 步已证）",
          "$\\therefore AE=\\sqrt{3}\\times 2FT=2\\sqrt{3}FT$，即 $\\dfrac{AE}{FT}=2\\sqrt{3}$",
          "又在题图 3 中，$\\angle BAE=\\angle DAE-\\angle DAB=90^\\circ-30^\\circ=60^\\circ$（第二幅图中绿色标记角）",
          "$\\therefore\\angle BAE=\\angle CTF=60^\\circ$，且 $\\dfrac{AB}{CT}=\\dfrac{AE}{FT}=2\\sqrt{3}$",
          "$\\therefore\\triangle BAE\\sim\\triangle CTF$（两边成比例且夹角相等的两个三角形相似；第二幅图中淡橙色与淡蓝色三角形）",
          "$\\therefore\\dfrac{BE}{CF}=\\dfrac{AB}{CT}=2\\sqrt{3}$（相似三角形的对应边成比例）",
          "$\\therefore BE=2\\sqrt{3}CF$"
        ],
        "why": "$\\triangle BAE$ 的两条边 $AB$，$AE$ 分别是 $\\triangle CTF$ 对应边 $CT$，$FT$ 的 $2\\sqrt{3}$ 倍，夹角又都是 $60^\\circ$，相似比立刻给出 $BE$ 与 $CF$ 的倍数关系。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore BE=2\\sqrt{3}CF$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 347.06\"><polygon points=\"210,56.82 210,202.71 253.76,202.71\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"355.88,202.71 210,202.71 210,246.47\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"64.12,202.71 355.88,202.71 210,56.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"64.12,202.71 151.65,202.71 64.12,290.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"355.88\" y1=\"202.71\" x2=\"64.12\" y2=\"290.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"56.82\" x2=\"253.76\" y2=\"202.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"56.82\" x2=\"210\" y2=\"202.71\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"202.71\" x2=\"210\" y2=\"246.47\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"203.64,63.19 210,69.55 216.36,63.19\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"73.12,202.71 73.12,211.71 64.12,211.71\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"210,193.71 219,193.71 219,202.71\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"210,211.71 219,211.71 219,202.71\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"64.12\" cy=\"202.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.12\" y=\"207.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"355.88\" cy=\"202.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"362.88\" y=\"207.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"56.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205\" y=\"47.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"151.65\" cy=\"202.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"146.65\" y=\"193.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"64.12\" cy=\"290.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.12\" y=\"302.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"253.76\" cy=\"202.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"261.76\" y=\"196.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"210\" cy=\"202.71\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"193\" y=\"196.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"210\" cy=\"246.47\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"214\" y=\"264.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text></svg>",
        "caption": "第（1）问②（思路一）：作高 $CM$ 并取 $BE$ 的中点 $N$，构造全等三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "底边上的高 $CM$ 及 $\\triangle CMF$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "$\\triangle ABE$ 的中位线 $MN$ 及 $\\triangle BMN$（与 $\\triangle CMF$ 全等）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 319.91\"><polygon points=\"363.41,140.91 56.59,140.91 125.62,260.49\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"210,52.34 210,140.91 244.52,120.99\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"56.59,140.91 363.41,140.91 210,52.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"56.59,140.91 125.62,101.06 125.62,260.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"363.41\" y1=\"140.91\" x2=\"125.62\" y2=\"101.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"363.41\" y1=\"140.91\" x2=\"125.62\" y2=\"260.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"52.34\" x2=\"244.52\" y2=\"120.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"52.34\" x2=\"210\" y2=\"140.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244.52\" y1=\"120.99\" x2=\"210\" y2=\"140.91\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"64.38,136.41 68.88,144.21 61.09,148.71\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"210,132.91 202,132.91 202,140.91\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M78.59,140.91 A22,22 0 0,1 67.59,159.97\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M210,118.91 A22,22 0 0,1 229.05,129.91\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"56.59\" cy=\"140.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.59\" y=\"145.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"363.41\" cy=\"140.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.41\" y=\"145.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"52.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205\" y=\"43.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"125.62\" cy=\"101.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"111.62\" y=\"93.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"125.62\" cy=\"260.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"111.62\" y=\"274.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"244.52\" cy=\"120.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"251.52\" y=\"114.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"210\" cy=\"140.91\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"196\" y=\"157.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">T</text></svg>",
        "caption": "第（2）问：取 $AB$ 的中点 $T$，连接 $CT$ 和 $FT$，构造相似三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "底边上的中线（也是高）$CT$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "$\\triangle ABD$ 的中位线 $FT$ 及 $\\triangle CTF$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle BAE$，与 $\\triangle CTF$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "$\\angle BAE=\\angle CTF=60^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（1）问②用线段差求 $MF$ 时，按画图位置默认点 $D$ 在 $M$ 左侧去列方程会漏说明位置；直接写 $MF=BM-BF=\\dfrac{1}{2}(AB-BD)=\\dfrac{1}{2}AD$ 对点 $D$ 在 $AB$ 上任何位置都成立。",
      "第（2）问容易把 $BE$ 与 $CF$ 的倍数误算成 $\\sqrt{3}$ 倍，忘记了中位线 $FT=\\dfrac{1}{2}AD$ 还要再乘一个 $2$，合起来是 $2\\sqrt{3}$ 倍。"
    ],
    "summary": "等腰三角形配线段中点的压轴题：取底边中点作底边上的高，再连出中位线，把中点线段放进与大三角形全等或相似的小三角形里求比值。"
  }
} };
