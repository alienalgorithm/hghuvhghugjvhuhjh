/* 2025 年 11 月济南市长清区八年级上学期期中数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-a-changqing-mid-2025"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "算术平方根的定义",
          "content": "如果一个正数 $x$ 的平方等于 $a$（即 $x^2=a$），那么这个正数 $x$ 叫作 $a$ 的算术平方根，记作 $\\sqrt{a}$；规定 $0$ 的算术平方根是 $0$。求一个非负数的算术平方根时，结果一定是非负数（不能是负数，也不能带正负号）。"
        }
      ],
      "keys": [
        {
          "q": "$4$",
          "m": "要找平方等于 $4$ 的数。",
          "at": [
            [
              1,
              "$\\because 2^2=4$"
            ]
          ]
        },
        {
          "q": "算术平方根",
          "m": "算术平方根只取正的那个平方根，不是 $\\pm 2$，也不是负数。",
          "at": [
            [
              1,
              "$2>0$"
            ],
            [
              "A",
              "不能是负数"
            ],
            [
              "C",
              "算术平方根只取正的那一个"
            ]
          ]
        }
      ],
      "idea": "找出平方等于 $4$ 的正数即可。",
      "steps": [
        {
          "title": "按算术平方根的定义求解",
          "work": [
            "$\\because 2^2=4$ 且 $2>0$",
            "$\\therefore 4$ 的算术平方根是 $2$（算术平方根是非负的平方根）"
          ],
          "why": "算术平方根必须同时满足两个条件：平方等于原数，并且本身不小于 $0$。"
        }
      ],
      "end": [
        1,
        "$\\therefore 4$ 的算术平方根是 $2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$-2$ 是 $4$ 的负平方根，算术平方根不能是负数。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$2^2=4$ 且 $2>0$，$2$ 正是 $4$ 的算术平方根。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\pm 2$ 是 $4$ 的平方根，把“算术平方根”当成“平方根”会错选 C；算术平方根只取正的那一个。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$(\\sqrt{2})^2=2$，不是 $4$；误把 $4$ 先开方成 $2$ 又多加了一次根号会得到 $\\sqrt{2}$。"
        }
      ],
      "pitfalls": [
        "把“算术平方根”看成“平方根”，误选 C（$\\pm 2$）。记住：有“算术”二字只写非负数，没有“算术”二字且原数为正数时才写正负两个数。"
      ],
      "summary": "求正数 $a$ 的算术平方根：找平方等于 $a$ 的那个正数。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "无理数与有理数的区分",
          "content": "无限不循环小数叫作无理数；整数、分数、有限小数和无限循环小数都是有理数。判断一个数是不是无理数时，要先能化简的先化简（例如 $\\sqrt{4}=2$），再看是否属于无限不循环小数。"
        }
      ],
      "keys": [
        {
          "q": "无理数",
          "m": "无理数是无限不循环小数；看到带根号的数要先看能不能开得尽方。",
          "at": [
            [
              1,
              "无限不循环小数"
            ],
            [
              1,
              "$\\sqrt{4}=2$"
            ]
          ]
        }
      ],
      "idea": "先把能化简的数化简，再逐个判断哪一个是无限不循环小数。",
      "steps": [
        {
          "title": "逐个化简并判断类别",
          "work": [
            "$\\because \\pi$ 是无限不循环小数",
            "$\\therefore \\dfrac{\\pi}{3}$ 也是无限不循环小数，是无理数（无理数的定义）",
            "$0.13133$ 是有限小数，可以写成分数 $\\dfrac{13133}{100000}$，是有理数",
            "$\\dfrac{1}{3}$ 是分数，是有理数",
            "$\\sqrt{4}=2$（$2^2=4$ 且 $2>0$），$2$ 是整数，是有理数"
          ],
          "why": "只有先化简 $\\sqrt{4}$，才不会误把带根号的有理数当成无理数。"
        }
      ],
      "end": [
        1,
        "$\\therefore \\dfrac{\\pi}{3}$ 也是无限不循环小数，是无理数"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$\\pi$ 是无限不循环小数，除以非零整数 $3$ 后仍是无限不循环小数，属于无理数。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$0.13133$ 后面没有省略号，只是有限小数，属于有理数。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\dfrac{1}{3}$ 是分数，化成小数是无限循环小数 $0.\\dot{3}$，属于有理数。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\sqrt{4}$ 化简后是整数 $2$，不是带根号就一定是无理数。"
        }
      ],
      "pitfalls": [
        "看到 $\\sqrt{4}$ 带根号就直接当成无理数，忘记先化简成 $2$。",
        "把有限小数 $0.13133$ 看成无限不循环小数 $0.131331333\\cdots$，没有注意末尾没有省略号。"
      ],
      "summary": "识别无理数：先化简，再认准三类常见无理数（含 $\\pi$ 的数、开方开不尽的数、有规律但不循环的无限小数）。"
    },
    "3": {
      "answer": "B",
      "knowledge": [
        {
          "name": "平面直角坐标系中各象限点的坐标符号",
          "content": "第一象限 $(+,+)$，第二象限 $(-,+)$，第三象限 $(-,-)$，第四象限 $(+,-)$。判断点在哪个象限时，先看横坐标的正负，再看纵坐标的正负。"
        }
      ],
      "keys": [
        {
          "q": "点 $(-2,3)$",
          "m": "横坐标是 $-2$（负数），纵坐标是 $3$（正数）。",
          "at": [
            [
              1,
              "横坐标 $-2<0$"
            ],
            [
              1,
              "纵坐标 $3>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "所在的象限",
          "m": "对照四个象限的符号规律确定位置。"
        }
      ],
      "idea": "分别判断横坐标 $-2$ 和纵坐标 $3$ 的正负，再对应到象限。",
      "steps": [
        {
          "title": "由横、纵坐标的符号确定象限",
          "work": [
            "点 $(-2,3)$ 的横坐标 $-2<0$，在 $y$ 轴左侧",
            "点 $(-2,3)$ 的纵坐标 $3>0$，在 $x$ 轴上方",
            "$\\therefore$ 点 $(-2,3)$ 在第二象限（第二象限内点的坐标符号为 $(-,+)$）"
          ],
          "why": "横坐标定左右、纵坐标定上下，合起来就能确定象限。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 点 $(-2,3)$ 在第二象限"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "第一象限要求横、纵坐标都是正数，而 $-2$ 是负数。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "横坐标为负、纵坐标为正，正好符合第二象限的符号特征。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "第三象限要求横、纵坐标都是负数，而纵坐标 $3$ 是正数。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "第四象限要求横坐标为正、纵坐标为负，把横、纵坐标的符号看反会错选 D。"
        }
      ],
      "pitfalls": [
        "把横坐标和纵坐标的顺序记反，误把 $(-2,3)$ 当成横正纵负的第四象限，错选 D。"
      ],
      "summary": "判断点的象限：按“先横后纵”看正负，对照 $(+,+)$、$(-,+)$、$(-,-)$、$(+,-)$。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "二次根式的加减法则",
          "content": "先把各二次根式化成最简二次根式，再把被开方数相同的二次根式（同类二次根式）的系数相加减，根号部分不变。被开方数不同的最简二次根式不能合并。"
        },
        {
          "name": "二次根式的乘除法则",
          "content": "$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$（$a\\ge 0$，$b\\ge 0$）；$\\sqrt{a}\\div\\sqrt{b}=\\sqrt{\\dfrac{a}{b}}$（$a\\ge 0$，$b>0$）。二次根式相乘除时，把被开方数相乘除，根号不能丢，最后再化简。"
        }
      ],
      "keys": [
        {
          "q": "计算正确",
          "m": "把四个选项按加减、乘除法则逐个算一遍，找出结果完全对的那一项。",
          "at": [
            [
              1,
              "计算正确"
            ]
          ]
        }
      ],
      "idea": "分别按二次根式的加减法则和乘除法则计算四个选项，核对等号右边是否正确。",
      "steps": [
        {
          "title": "逐项按法则检验计算结果",
          "work": [
            "选项 A：$\\sqrt{2}$ 与 $\\sqrt{3}$ 的被开方数不同，不是同类二次根式，不能合并，所以 $\\sqrt{2}+\\sqrt{3}\\ne\\sqrt{5}$",
            "选项 B：$3\\sqrt{3}-\\sqrt{3}=(3-1)\\sqrt{3}=2\\sqrt{3}\\ne 3$（合并同类二次根式，系数相减、根号部分不变）",
            "选项 C：$\\sqrt{24}\\div\\sqrt{6}=\\sqrt{24\\div 6}=\\sqrt{4}=2\\ne 4$（二次根式的除法法则）",
            "选项 D：$\\sqrt{3}\\times\\sqrt{5}=\\sqrt{3\\times 5}=\\sqrt{15}$（二次根式的乘法法则），计算正确"
          ],
          "why": "二次根式加减和乘除的规则完全不同，逐个套用对应法则能避免混用。"
        }
      ],
      "end": [
        1,
        "计算正确"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把二次根式相加错算成了被开方数相加，只有乘法才能把被开方数相乘。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "错把 $\\sqrt{3}$ 整个减掉了，正确做法是把系数 $3$ 和 $1$ 相减，保留 $\\sqrt{3}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "算出被开方数 $24\\div 6=4$ 后丢掉了根号，忘记还要取 $\\sqrt{4}=2$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "符合二次根式乘法法则，被开方数 $3\\times 5=15$，根号保留，$\\sqrt{15}$ 已是最简二次根式。"
        }
      ],
      "pitfalls": [
        "把加减法当成乘法来做，误以为 $\\sqrt{2}+\\sqrt{3}=\\sqrt{5}$。",
        "做 $\\sqrt{24}\\div\\sqrt{6}$ 时算完 $24\\div 6=4$ 忘记保留根号，误选 C。"
      ],
      "summary": "二次根式运算分清加减和乘除：加减只合同类系数，乘除把被开方数相乘除后再化简。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "三角形内角和定理",
          "content": "三角形三个内角的和等于 $180^\\circ$。已知三个角的比时，可以设每份为 $x$，列方程求出最大角是不是 $90^\\circ$。"
        },
        {
          "name": "勾股定理的逆定理",
          "content": "如果三角形两条较短边的平方和等于最长边的平方，那么这个三角形是直角三角形；如果不相等，就不是直角三角形。已知三边长度判断是否为直角三角形时用。"
        }
      ],
      "keys": [
        {
          "q": "不是直角三角形",
          "m": "看清“不是”两个字，要找不满足直角三角形条件的选项。",
          "at": [
            [
              2,
              "不是直角三角形"
            ]
          ]
        }
      ],
      "idea": "选项 A 用三角形内角和求最大角，选项 B、C、D 用勾股定理的逆定理逐个检验两条较短边的平方和是否等于最长边的平方。",
      "steps": [
        {
          "title": "先检验选项 A、B、C",
          "work": [
            "选项 A：设 $\\angle A=x$，$\\angle B=2x$，$\\angle C=3x$，则 $x+2x+3x=180^\\circ$（三角形内角和定理）",
            "$6x=180^\\circ$（合并同类项）",
            "$x=30^\\circ$（两边都除以 $6$）",
            "$\\therefore \\angle C=3\\times 30^\\circ=90^\\circ$，$\\triangle ABC$ 是直角三角形（有一个角是 $90^\\circ$ 的三角形是直角三角形）",
            "选项 B：最长边是 $AB=\\sqrt{5}$，$AC^2+BC^2=1^2+2^2=1+4=5$，$AB^2=(\\sqrt{5})^2=5$",
            "$\\because AC^2+BC^2=AB^2$，$\\therefore \\triangle ABC$ 是直角三角形（勾股定理的逆定理）",
            "选项 C：最长边是 $AB=10$，$AC^2+BC^2=6^2+8^2=36+64=100$，$AB^2=10^2=100$",
            "$\\because AC^2+BC^2=AB^2$，$\\therefore \\triangle ABC$ 是直角三角形（勾股定理的逆定理）"
          ],
          "why": "已知角的比就求最大角，已知三边就拿两条较短边的平方和与最长边的平方比较。"
        },
        {
          "title": "再检验选项 D",
          "work": [
            "选项 D：三条边是 $\\sqrt{3}$、$\\sqrt{4}$、$\\sqrt{5}$，最长边是 $AB=\\sqrt{5}$",
            "$AC^2+BC^2=(\\sqrt{3})^2+(\\sqrt{4})^2=3+4=7$",
            "$AB^2=(\\sqrt{5})^2=5$",
            "$\\because 7\\ne 5$，即 $AC^2+BC^2\\ne AB^2$",
            "$\\therefore \\triangle ABC$ 不是直角三角形（直角三角形两条较短边的平方和必须等于最长边的平方）"
          ],
          "why": "不能因为 $3$、$4$、$5$ 是一组勾股数，就误以为 $\\sqrt{3}$、$\\sqrt{4}$、$\\sqrt{5}$ 也能构成直角三角形，必须真的平方再相加。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore \\triangle ABC$ 不是直角三角形"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "三个角依次是 $30^\\circ$、$60^\\circ$、$90^\\circ$，有一个直角，是直角三角形。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$1^2+2^2=(\\sqrt{5})^2$，满足勾股定理的逆定理，是直角三角形。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$6^2+8^2=10^2$，满足勾股定理的逆定理，是直角三角形。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "平方后是 $3+4=7\\ne 5$，不满足勾股定理的逆定理；把 $3^2+4^2=5^2$ 错当成 $(\\sqrt{3})^2+(\\sqrt{4})^2=(\\sqrt{5})^2$ 会漏判 D。"
        }
      ],
      "pitfalls": [
        "看到 $\\sqrt{3}$、$\\sqrt{4}$、$\\sqrt{5}$ 里有 $3$、$4$、$5$，不动手平方就以为是直角三角形。",
        "漏看“不是”两个字，算出 A 是直角三角形就急着选 A。"
      ],
      "summary": "已知三边判直角三角形：找出最长边，分别平方，看两条较短边的平方和是否等于最长边的平方。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "一次函数 $y=kx+b$（$k\\ne 0$）的图象与性质",
          "content": "$k>0$ 时 $y$ 随 $x$ 的增大而增大，直线从左往右上升；$k<0$ 时 $y$ 随 $x$ 的增大而减小，直线从左往右下降。$b>0$ 时直线与 $y$ 轴交于正半轴，$b<0$ 时与 $y$ 轴交于负半轴。"
        },
        {
          "name": "一次函数图象的上下平移",
          "content": "直线 $y=kx$ 向上平移 $b$（$b>0$）个单位长度得到 $y=kx+b$；向下平移 $b$（$b>0$）个单位长度得到 $y=kx-b$。口诀是“上加下减”，改的是常数项。"
        }
      ],
      "keys": [
        {
          "q": "一次函数 $y=-2x+5$",
          "m": "这里 $k=-2<0$，$b=5>0$，图象下降且与 $y$ 轴交在原点上方。",
          "at": [
            [
              1,
              "$k=-2<0$，$b=5>0$"
            ],
            [
              2,
              "向上平移 $5$ 个单位长度"
            ]
          ]
        },
        {
          "q": "结论错误",
          "m": "本题要找说错的那一项，不是找对的那一项。",
          "at": [
            [
              2,
              "选项 C 的结论错误"
            ]
          ]
        }
      ],
      "idea": "先读出 $k=-2$ 和 $b=5$ 的符号，再对照一次函数的象限、交点、平移和增减性逐项判断。",
      "steps": [
        {
          "title": "判断象限、与 $x$ 轴交点和增减性",
          "work": [
            "一次函数 $y=-2x+5$ 中，$k=-2<0$，$b=5>0$",
            "$\\therefore$ 图象从左往右下降，与 $y$ 轴交于正半轴，经过第一、二、四象限（一次函数的图象性质），选项 A 正确",
            "把 $x=\\dfrac{5}{2}$ 代入 $y=-2x+5$，得 $y=-2\\times\\dfrac{5}{2}+5=-5+5=0$",
            "$\\therefore$ 图象经过点 $\\left(\\dfrac{5}{2},0\\right)$（点的坐标满足函数解析式，点就在函数图象上），选项 B 正确",
            "$\\because k=-2<0$，$\\therefore y$ 随 $x$ 的增大而减小（一次函数的增减性）",
            "$\\because -2<3$，$\\therefore y_1>y_2$（由 $y$ 随 $x$ 的增大而减小），选项 D 正确"
          ],
          "why": "一次函数的四个核心考点就是象限、交点、平移和增减性，逐条验证不容易漏。"
        },
        {
          "title": "判断平移方向",
          "work": [
            "直线 $y=-2x$ 向上平移 $5$ 个单位长度，常数项加 $5$，得到 $y=-2x+5$",
            "若向下平移 $5$ 个单位长度，常数项减 $5$，得到的是 $y=-2x-5$",
            "$\\therefore$ 选项 C 的结论错误"
          ],
          "why": "上下平移遵循“上加下减”，式子后面是 $+5$，对应向上平移。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 选项 C 的结论错误"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$k=-2<0$、$b=5>0$ 时，直线确实经过第一、二、四象限。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "把 $x=\\dfrac{5}{2}$ 代入解析式正好算出 $y=0$，点在图象上。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把“向上平移”说成了“向下平移”，向下平移 $5$ 个单位长度得到的是 $y=-2x-5$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$k=-2<0$ 时 $y$ 随 $x$ 增大而减小，也可直接算出 $y_1=9$、$y_2=-1$，确实有 $y_1>y_2$。"
        }
      ],
      "check": "检验选项 D 还可以直接代入：$x=-2$ 时 $y_1=-2\\times(-2)+5=9$；$x=3$ 时 $y_2=-2\\times 3+5=-1$，因为 $9>-1$，所以 $y_1>y_2$，正确。",
      "pitfalls": [
        "记反上下平移方向，看到 $-2x$ 里的负号误以为是向下平移。",
        "判断选项 D 时忘记 $k<0$ 时不等号要变方向，误把 $-2<3$ 推出 $y_1<y_2$。"
      ],
      "summary": "判断一次函数 $y=kx+b$ 的结论：看 $k$ 定升降与增减，看 $b$ 定与 $y$ 轴交点和上下平移，求点直接代入。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "直角三角形两条直角边的平方和等于斜边的平方。已知两条直角边求斜边时，斜边等于两条直角边平方和的算术平方根。"
        },
        {
          "name": "旋转与数轴上的无理数",
          "content": "线段绕一个端点旋转时长度不变。以原点为旋转中心，线段另一端落到数轴正半轴时，该点表示的数是正的线段长；落到负半轴时，要在前面加负号。"
        }
      ],
      "keys": [
        {
          "q": "直角三角形 $OBC$ 的直角边 $BC$ 的长为 $1$",
          "m": "一条直角边 $BC=1$。",
          "at": [
            [
              1,
              "$BC=1$"
            ]
          ]
        },
        {
          "q": "点 $C$ 对应数轴上的 $-2$，$\\angle OCB=90^\\circ$，点 $A$ 在原点 $O$ 右侧",
          "src": "题图",
          "m": "从题图读出另一条直角边 $OC=2$，以及点 $A$ 在正半轴上，所以点 $A$ 表示正数。",
          "at": [
            [
              1,
              "$OC=2$"
            ],
            [
              2,
              "点 $A$ 在原点 $O$ 的右侧"
            ]
          ]
        },
        {
          "q": "线段 $OB$ 绕点 $O$ 旋转，使点 $B$ 落在数轴上并记为点 $A$",
          "m": "旋转不改变线段长度，所以 $OA=OB$。",
          "at": [
            [
              2,
              "$\\therefore OA=OB=\\sqrt{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $A$ 表示的实数",
          "m": "求出 $OA$ 的长度，再结合点 $A$ 在原点的哪一侧定符号。"
        }
      ],
      "idea": "先从数轴上读出直角边 $OC$ 的长度，用勾股定理算出斜边 $OB$，再由旋转得 $OA=OB$ 并判断符号。",
      "steps": [
        {
          "title": "用勾股定理求 $OB$ 的长",
          "work": [
            "由题图可知，点 $O$ 对应 $0$，点 $C$ 对应 $-2$，所以 $OC=2$",
            "在 $\\mathrm{Rt}\\triangle OBC$ 中，$\\angle OCB=90^\\circ$，$OC=2$，$BC=1$",
            "$OB=\\sqrt{OC^2+BC^2}=\\sqrt{2^2+1^2}=\\sqrt{4+1}=\\sqrt{5}$（勾股定理）"
          ],
          "why": "$OA$ 的长度等于 $OB$，而 $OB$ 是直角三角形 $OBC$ 的斜边，先求 $OB$。"
        },
        {
          "title": "确定点 $A$ 表示的实数",
          "work": [
            "$\\because$ 线段 $OB$ 绕点 $O$ 旋转后，点 $B$ 落到数轴上的点 $A$",
            "$\\therefore OA=OB=\\sqrt{5}$（旋转不改变线段的长度）",
            "$\\because$ 点 $A$ 在原点 $O$ 的右侧（数轴的正半轴上）",
            "$\\therefore$ 点 $A$ 表示的实数是 $\\sqrt{5}$"
          ],
          "why": "在数轴上写点表示的数，既要算清到原点的距离，也要看清在原点的左边还是右边。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 点 $A$ 表示的实数是 $\\sqrt{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$1$ 是直角边 $BC$ 的长，不是斜边 $OB$ 的长。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $OC$ 错看成 $1$，算成 $\\sqrt{1^2+1^2}$ 会得到 $\\sqrt{2}$；题图中点 $C$ 在 $-2$ 处，$OC=2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把勾股定理错写成减法 $\\sqrt{2^2-1^2}$ 会得到 $\\sqrt{3}$；$OB$ 是斜边，要把两条直角边的平方相加。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$OA=OB=\\sqrt{2^2+1^2}=\\sqrt{5}$，且点 $A$ 在原点右侧，表示 $\\sqrt{5}$。"
        }
      ],
      "check": "看题图中点 $A$ 的位置：点 $A$ 落在 $2$ 和 $3$ 之间且靠近 $2$，而 $\\sqrt{5}\\approx 2.24$，位置吻合。",
      "pitfalls": [
        "把 $OB$ 当成直角边用减法算成 $\\sqrt{2^2-1^2}=\\sqrt{3}$，错选 C。",
        "若旋转到原点左侧，要写 $-\\sqrt{5}$，做这类题一定要看清点 $A$ 在原点哪一侧。"
      ],
      "summary": "数轴旋转找无理数：看清直角边长度，用勾股定理求斜边，再看落点在原点左负右正定符号。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "由一次函数图象判断系数符号",
          "content": "对于直线 $y=kx+b$（$k\\ne 0$），图象从左往右上升说明 $k>0$，下降说明 $k<0$；图象与 $y$ 轴交于原点上方说明 $b>0$，交于原点下方说明 $b<0$。"
        },
        {
          "name": "由系数符号确定一次函数大致图象",
          "content": "判断直线 $y=mx+n$（$m\\ne 0$）的大致图象时，看一次项系数 $m$ 的正负定升降方向，看常数项 $n$ 的正负定与 $y$ 轴交点在原点上方还是下方。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y=kx+b$ 从左往右上升，与 $y$ 轴交于原点上方",
          "src": "题图",
          "m": "从左往右上升推出 $k>0$，与 $y$ 轴交于原点上方推出 $b>0$。",
          "at": [
            [
              1,
              "从左往右上升"
            ],
            [
              1,
              "与 $y$ 轴交于原点上方"
            ]
          ]
        },
        {
          "q": "函数 $y=-bx+k$",
          "m": "这里的 $x$ 的系数变成了 $-b$，常数项变成了 $k$，两个字母的位置和符号都变了。",
          "at": [
            [
              2,
              "函数 $y=-bx+k$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "图象大致是",
          "m": "根据 $-b$ 和 $k$ 的正负，确定新直线的升降方向和与 $y$ 轴交点位置。"
        }
      ],
      "idea": "先从原直线图象读出 $k$ 和 $b$ 的正负，再算出新函数 $y=-bx+k$ 中 $-b$ 和 $k$ 的正负，最后对应选出图象。",
      "steps": [
        {
          "title": "由题图判断 $k$ 和 $b$ 的符号",
          "work": [
            "观察题图中直线 $y=kx+b$，直线从左往右上升",
            "$\\therefore k>0$（一次函数图象从左往右上升时，一次项系数大于 $0$）",
            "直线 $y=kx+b$ 与 $y$ 轴交于原点上方（$y$ 轴正半轴）",
            "$\\therefore b>0$（一次函数图象与 $y$ 轴交于正半轴时，常数项大于 $0$）"
          ],
          "why": "两个函数用的是同一对字母 $k$ 和 $b$，必须先由已知图象定出 $k$、$b$ 的正负。"
        },
        {
          "title": "判断 $y=-bx+k$ 的图象特征",
          "work": [
            "在函数 $y=-bx+k$ 中，$x$ 的系数是 $-b$，常数项是 $k$",
            "$\\because b>0$，$\\therefore -b<0$",
            "$\\therefore$ 直线 $y=-bx+k$ 从左往右下降（一次项系数小于 $0$）",
            "$\\because k>0$",
            "$\\therefore$ 直线 $y=-bx+k$ 与 $y$ 轴交于原点上方（常数项大于 $0$，交于 $y$ 轴正半轴）",
            "$\\therefore$ 直线 $y=-bx+k$ 经过第一、二、四象限，对应图 C"
          ],
          "why": "确定直线的大致画法，只要看清升降方向和与 $y$ 轴交点的上下位置两件事就够了。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "对应图 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "图 A 从左往右上升、与 $y$ 轴交于正半轴，需要一次项系数大于 $0$，而这里 $-b<0$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "图 B 从左往右上升、与 $y$ 轴交于负半轴，需要一次项系数大于 $0$ 且常数项小于 $0$，两项都不符合。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "图 C 从左往右下降（对应 $-b<0$），且与 $y$ 轴交于原点上方（对应 $k>0$）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "图 D 从左往右下降是对的，但与 $y$ 轴交于原点下方，需要常数项 $k<0$，而这里 $k>0$。"
        }
      ],
      "check": "取一组具体数值检验：设 $k=1$，$b=2$，直线 $y=x+2$ 上升且过 $(0,2)$，符合题图；此时 $y=-bx+k$ 是 $y=-2x+1$，下降且过 $(0,1)$，正好是图 C。",
      "pitfalls": [
        "漏看 $y=-bx+k$ 里 $b$ 前面的负号，误以为一次项系数是正的，错选 A。",
        "习惯性地把常数项当成 $b$、把一次项系数当成 $k$，没有注意两个字母已经互换位置。"
      ],
      "summary": "已知一条直线判断另一条含同字母的直线：先由已知图定字母正负，再看清目标式子里一次项系数和常数项分别是谁、正负如何。"
    },
    "9": {
      "answer": "B",
      "knowledge": [
        {
          "name": "待定系数法求一次函数解析式",
          "content": "已知两个量满足一次函数关系，先设 $y=kx+b$（$k\\ne 0$），再把两组已知的 $(x,y)$ 代入求出 $k$ 和 $b$。得到解析式后，已知 $x$ 可以求 $y$，已知 $y$ 可以列方程求 $x$。"
        }
      ],
      "keys": [
        {
          "q": "满足一次函数关系",
          "m": "可以设 $y=kx+b$（$k\\ne 0$）。",
          "at": [
            [
              1,
              "设 $y=kx+b$（$k\\ne 0$）"
            ]
          ]
        },
        {
          "q": "当 $x=0$ 时 $y=2.5$；当 $x=1$ 时 $y=8$；当 $x=2$ 时 $y=13.5$",
          "src": "题干表格",
          "m": "用前两组数可以直接算出 $b$ 和 $k$，第三组数正好用来验算。",
          "at": [
            [
              1,
              "把 $x=0$，$y=2.5$ 代入"
            ],
            [
              1,
              "把 $x=1$，$y=8$ 和 $b=2.5$ 代入"
            ]
          ]
        },
        {
          "q": "水平距离是 $41\\text{cm}$",
          "m": "水平距离对应字母 $y$，所以令 $y=41$，不要代到 $x$ 里。",
          "at": [
            [
              2,
              "把 $y=41$ 代入 $y=5.5x+2.5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "此时挂重物",
          "m": "求出对应 $y=41$ 的 $x$ 值。"
        }
      ],
      "idea": "先用表格里的两组数据用待定系数法求出 $y$ 关于 $x$ 的一次函数解析式，再把 $y=41$ 代入解方程求 $x$。",
      "steps": [
        {
          "title": "求一次函数解析式",
          "work": [
            "设 $y=kx+b$（$k\\ne 0$）",
            "把 $x=0$，$y=2.5$ 代入，得 $0\\times k+b=2.5$，即 $b=2.5$",
            "把 $x=1$，$y=8$ 和 $b=2.5$ 代入，得 $1\\times k+2.5=8$",
            "$k=8-2.5=5.5$（移项）",
            "$\\therefore y=5.5x+2.5$",
            "检验表格第三组数：当 $x=2$ 时，$y=5.5\\times 2+2.5=11+2.5=13.5$，与表格一致"
          ],
          "why": "$x=0$ 那一组能直接给出常数项 $b$，计算最省事；第三组数据顺手检验，确保解析式没算错。"
        },
        {
          "title": "令 $y=41$ 求物重 $x$",
          "work": [
            "把 $y=41$ 代入 $y=5.5x+2.5$，得 $5.5x+2.5=41$",
            "$5.5x=41-2.5$（移项）",
            "$5.5x=38.5$",
            "$x=38.5\\div 5.5=7$（两边都除以 $5.5$）"
          ],
          "why": "水平距离是 $y$、物重是 $x$，把已知的 $y=41$ 代进去就变成一元一次方程。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x=38.5\\div 5.5=7$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $x=8$ 代入得 $y=5.5\\times 8+2.5=46.5\\ne 41$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "当 $x=7$ 时，$y=5.5\\times 7+2.5=38.5+2.5=41$，正好是 $41\\text{cm}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $x=5$ 代入得 $y=5.5\\times 5+2.5=30\\ne 41$；忘记减掉空秤时的 $2.5\\text{cm}$，或者把每千克增加的距离错算成 $8\\text{cm}$，用 $41\\div 8\\approx 5.1$ 估算会错选 $5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "当 $x=10$ 时，$y=5.5\\times 10+2.5=57.5\\ne 41$。"
        }
      ],
      "check": "不用函数式也能直接算：空秤时距离是 $2.5\\text{cm}$，每多挂 $1\\text{kg}$ 距离增加 $8-2.5=5.5\\text{cm}$；从 $2.5\\text{cm}$ 增加到 $41\\text{cm}$ 共增加了 $38.5\\text{cm}$，挂重 $38.5\\div 5.5=7\\text{kg}$，结果一致。",
      "pitfalls": [
        "错把 $y=8$ 当成每挂 $1\\text{kg}$ 增加的距离，漏掉 $x=0$ 时已有 $2.5\\text{cm}$ 的初始距离。",
        "没有看清 $41\\text{cm}$ 是 $y$ 而不是 $x$，错把 $41$ 代入 $x$。"
      ],
      "summary": "表格型一次函数应用题：优先用 $x=0$ 求出 $b$，再用另一组数求 $k$，最后分清已知数是 $x$ 还是 $y$ 再代入。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "全等三角形的判定（ASA 与 SAS）与性质",
          "content": "两角及其夹边分别相等的两个三角形全等（ASA）；两边及其夹角分别相等的两个三角形全等（SAS）。全等三角形的对应边相等、对应角相等、面积相等。"
        },
        {
          "name": "等腰三角形“三线合一”",
          "content": "等腰三角形顶角的平分线、底边上的中线、底边上的高互相重合。在等腰三角形中已知顶角平分线时，可以直接得到这条顶角平分线垂直平分底边。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方。要证明三条线段满足平方和关系时，常通过全等把分散的线段集中到同一个直角三角形中。"
        }
      ],
      "keys": [
        {
          "q": "$AB=AC$，$\\angle BAC=90^\\circ$",
          "m": "$\\triangle ABC$ 是等腰直角三角形，所以 $\\angle ABC=\\angle C=45^\\circ$。",
          "at": [
            [
              1,
              "$\\because AB=AC$，$\\angle BAC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$FB\\perp BC$",
          "m": "$\\angle FBC=90^\\circ$，减去 $\\angle ABC=45^\\circ$ 就得 $\\angle FBA=45^\\circ=\\angle C$，并且 $\\triangle FBD$ 和 $\\triangle FBE$ 都是直角三角形。",
          "at": [
            [
              1,
              "$\\because FB\\perp BC$"
            ],
            [
              2,
              "在 $\\mathrm{Rt}\\triangle FBD$（图中橙色阴影三角形）中"
            ],
            [
              4,
              "在 $\\mathrm{Rt}\\triangle FBE$ 中"
            ]
          ]
        },
        {
          "q": "$FA\\perp AE$",
          "m": "$\\angle FAE=90^\\circ=\\angle BAC$，各减去公共角 $\\angle BAE$ 得到 $\\angle FAB=\\angle EAC$，而且 $\\triangle FAE$ 是直角三角形。",
          "at": [
            [
              1,
              "$\\because FA\\perp AE$"
            ],
            [
              2,
              "$\\because \\angle FAE=90^\\circ$"
            ],
            [
              4,
              "在 $\\mathrm{Rt}\\triangle FAE$ 中"
            ]
          ]
        },
        {
          "q": "$\\angle DAE=45^\\circ$",
          "m": "从 $\\angle FAE=90^\\circ$ 减去 $\\angle DAE=45^\\circ$，得 $\\angle FAD=45^\\circ=\\angle EAD$，从而 $AD$ 平分 $\\angle FAE$。",
          "at": [
            [
              2,
              "$\\because \\angle FAE=90^\\circ$，$\\angle DAE=45^\\circ$"
            ],
            [
              3,
              "$\\angle FAH=\\angle EAH=45^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确的是",
          "m": "逐个验证结论①②③④是否成立。"
        }
      ],
      "idea": "先证 $\\triangle ABF\\cong\\triangle ACE$ 推出①；再连辅助线 $DF$，证 $\\triangle AFD\\cong\\triangle AED$，在 $\\mathrm{Rt}\\triangle FBD$ 中用勾股定理推出②；再由等腰 $\\triangle AFE$ 的“三线合一”判断③；最后结合 $\\mathrm{Rt}\\triangle FBE$ 和 $\\mathrm{Rt}\\triangle FAE$ 的勾股定理推出④。",
      "steps": [
        {
          "title": "证明 $\\triangle ABF\\cong\\triangle ACE$，判断结论①",
          "work": [
            "$\\because AB=AC$，$\\angle BAC=90^\\circ$",
            "$\\therefore \\angle ABC=\\angle C=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
            "$\\because FB\\perp BC$，$\\therefore \\angle FBC=90^\\circ$（垂直的定义）",
            "$\\therefore \\angle FBA=\\angle FBC-\\angle ABC=90^\\circ-45^\\circ=45^\\circ=\\angle C$",
            "$\\because FA\\perp AE$，$\\therefore \\angle FAE=90^\\circ=\\angle BAC$（垂直的定义）",
            "$\\therefore \\angle FAE-\\angle BAE=\\angle BAC-\\angle BAE$，即 $\\angle FAB=\\angle EAC$",
            "在 $\\triangle ABF$（图中左侧蓝色阴影三角形）和 $\\triangle ACE$（图中右侧蓝色阴影三角形）中，$\\angle FAB=\\angle EAC$，$AB=AC$，$\\angle FBA=\\angle C$",
            "$\\therefore \\triangle ABF\\cong\\triangle ACE$（ASA）",
            "$\\therefore BF=CE$，$AF=AE$（全等三角形的对应边相等）",
            "$\\therefore$ 结论①正确"
          ],
          "why": "要证 $CE=BF$，把 $CE$ 和 $BF$ 分别放到 $\\triangle ACE$ 和 $\\triangle ABF$ 中；这两组三角形有一组已知等边 $AB=AC$，还有两个 $90^\\circ$ 角可用来找等角。"
        },
        {
          "title": "连接 $DF$，证明 $\\triangle AFD\\cong\\triangle AED$，判断结论②",
          "work": [
            "连接 $DF$（图中红色虚线）",
            "$\\because \\angle FAE=90^\\circ$，$\\angle DAE=45^\\circ$",
            "$\\therefore \\angle FAD=\\angle FAE-\\angle DAE=90^\\circ-45^\\circ=45^\\circ=\\angle EAD$",
            "在 $\\triangle AFD$ 和 $\\triangle AED$ 中，$AF=AE$，$\\angle FAD=\\angle EAD$，$AD=AD$",
            "$\\therefore \\triangle AFD\\cong\\triangle AED$（SAS）",
            "$\\therefore DF=DE$（全等三角形的对应边相等）",
            "在 $\\mathrm{Rt}\\triangle FBD$（图中橙色阴影三角形）中，$\\angle FBD=90^\\circ$",
            "$\\therefore BD^2+BF^2=DF^2$（勾股定理）",
            "把 $BF=CE$、$DF=DE$ 代入，得 $BD^2+CE^2=DE^2$",
            "$\\therefore$ 结论②正确"
          ],
          "why": "$BD$、$DE$、$CE$ 在同一条直线上，没法直接用勾股定理；连出 $DF$ 后，$BF$ 换成 $CE$、$DF$ 换成 $DE$，三条线段正好凑成直角三角形 $FBD$。"
        },
        {
          "title": "用“三线合一”算 $\\dfrac{1}{4}AD\\cdot EF$，判断结论③",
          "work": [
            "记 $AD$ 与 $EF$ 的交点为 $H$（图中绿色点 $H$）",
            "在 $\\triangle AFE$ 中，$AF=AE$，且 $\\angle FAH=\\angle EAH=45^\\circ$（$AH$ 平分顶角 $\\angle FAE$）",
            "$\\therefore AD\\perp EF$（等腰三角形“三线合一”），即 $FH\\perp AD$，$EH\\perp AD$",
            "$\\therefore S_{\\triangle AFD}=\\dfrac{1}{2}AD\\cdot FH$，$S_{\\triangle AED}=\\dfrac{1}{2}AD\\cdot EH$（三角形面积公式）",
            "两式相加，得 $S_{\\triangle AFD}+S_{\\triangle AED}=\\dfrac{1}{2}AD\\cdot(FH+EH)=\\dfrac{1}{2}AD\\cdot EF$",
            "$\\because \\triangle AFD\\cong\\triangle AED$，$\\therefore S_{\\triangle AFD}=S_{\\triangle AED}$（全等三角形的面积相等）",
            "$\\therefore 2S_{\\triangle AED}=\\dfrac{1}{2}AD\\cdot EF$，即 $S_{\\triangle AED}=\\dfrac{1}{4}AD\\cdot EF$",
            "$\\because D$、$E$ 是线段 $BC$ 上的两点，$DE<BC$，且 $\\triangle AED$ 与 $\\triangle ACB$ 以 $BC$ 所在直线为底时高相等",
            "$\\therefore S_{\\triangle AED}<S_{\\triangle ACB}$，故 $S_{\\triangle ACB}\\ne\\dfrac{1}{4}AD\\cdot EF$",
            "$\\therefore$ 结论③错误"
          ],
          "why": "看见 $AD\\cdot EF$ 就检查 $AD$ 和 $EF$ 是不是互相垂直；算出 $\\dfrac{1}{4}AD\\cdot EF$ 真正表示的是 $\\triangle AED$ 的面积，而不是整个 $\\triangle ACB$ 的面积。"
        },
        {
          "title": "两次用勾股定理，判断结论④",
          "work": [
            "在 $\\mathrm{Rt}\\triangle FBE$ 中，$\\angle FBE=90^\\circ$",
            "$\\therefore BF^2+BE^2=EF^2$（勾股定理）",
            "在 $\\mathrm{Rt}\\triangle FAE$ 中，$\\angle FAE=90^\\circ$ 且 $AF=AE$",
            "$\\therefore EF^2=AF^2+AE^2=AE^2+AE^2=2AE^2$（勾股定理）",
            "$\\therefore BF^2+BE^2=2AE^2$",
            "把第 1 步得到的 $BF=CE$ 代入，得 $CE^2+BE^2=2AE^2$",
            "$\\therefore$ 结论④正确",
            "综上，正确的结论是①②④"
          ],
          "why": "式子右边出现 $2AE^2$，正是等腰直角三角形 $FAE$ 斜边 $EF$ 的平方，于是用 $EF^2$ 把两个直角三角形连起来。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "综上，正确的结论是①②④"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把结论③误判为正确；$\\dfrac{1}{4}AD\\cdot EF$ 等于 $S_{\\triangle ADE}$，比 $S_{\\triangle ACB}$ 小。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏掉了正确的结论①，又多选了错误的结论③。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "结论①②④均能通过全等三角形和勾股定理严格证明，只有结论③错误。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏掉了结论①；其实结论②和④的证明都要先用到①里的 $CE=BF$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 262.03\"><polygon points=\"212.55,49.48 59.67,202.36 59.67,105.12\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"212.55,49.48 365.42,202.36 268.19,202.36\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"59.67,105.12 59.67,202.36 141.26,202.36\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"212.55\" y1=\"49.48\" x2=\"59.67\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.55\" y1=\"49.48\" x2=\"365.42\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.67\" y1=\"202.36\" x2=\"365.42\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.55\" y1=\"49.48\" x2=\"141.26\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.55\" y1=\"49.48\" x2=\"268.19\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.67\" y1=\"105.12\" x2=\"59.67\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.67\" y1=\"105.12\" x2=\"212.55\" y2=\"49.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.67\" y1=\"105.12\" x2=\"268.19\" y2=\"202.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.26\" y1=\"202.36\" x2=\"59.67\" y2=\"105.12\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"59.67,193.36 68.67,193.36 68.67,202.36\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"167.31,146.49 174.56,149.87 171.18,157.12\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M202.41,71.23 A24,24 0 0,1 190,57.69\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M222.47,76.73 A29,29 0 0,1 200.29,75.76\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M59.67,182.36 A20,20 0 0,1 73.81,188.21\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M59.67,178.36 A24,24 0 0,1 76.64,185.39\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M345.42,202.36 A20,20 0 0,1 351.28,188.21\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M341.42,202.36 A24,24 0 0,1 348.45,185.39\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"212.55\" cy=\"49.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"208.55\" y=\"39.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"59.67\" cy=\"202.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.67\" y=\"210.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"365.42\" cy=\"202.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.42\" y=\"210.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"141.26\" cy=\"202.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"136.26\" y=\"220.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"268.19\" cy=\"202.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"264.19\" y=\"220.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"59.67\" cy=\"105.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.67\" y=\"109.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"163.93\" cy=\"153.74\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"147.5\" y=\"140.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text></svg>",
          "caption": "连接 $DF$，利用两组全等与三个直角三角形判断四个结论",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $DF$，由全等得 $DF=DE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "全等三角形 $\\triangle ABF\\cong\\triangle ACE$ 与等角 $\\angle FBA=\\angle C=45^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle FBD$，用来证明 $BD^2+CE^2=DE^2$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "等角 $\\angle FAD=\\angle EAD=45^\\circ$ 及交点 $H$ 处 $AD\\perp EF$"
            }
          ]
        }
      ],
      "pitfalls": [
        "算出 $S_{\\triangle AED}=\\dfrac{1}{4}AD\\cdot EF$ 后，没看清结论③左边写的是整个 $\\triangle ACB$ 的面积（不是 $\\triangle AED$ 的面积），误判结论③正确。",
        "写全等对应顶点时容易写乱，必须按 $\\triangle ABF\\cong\\triangle ACE$（$A$ 对 $A$、$B$ 对 $C$、$F$ 对 $E$）核对对应边。"
      ],
      "summary": "等腰直角三角形含 $45^\\circ$ 半角：先用外侧全等搬移边，再连辅助线证半角全等，把分散线段集中到直角三角形里用勾股定理。"
    },
    "11": {
      "answer": "$<$",
      "knowledge": [
        {
          "name": "平方法比较正数大小",
          "content": "两个正数比较大小时，可以把整数写成算术平方根的形式（$a=\\sqrt{a^2}$），再比较被开方数的大小：被开方数越大，它的算术平方根也越大。"
        }
      ],
      "keys": [
        {
          "q": "$\\sqrt{17}$",
          "m": "带根号的正数，被开方数是 $17$。",
          "at": [
            [
              1,
              "$\\because 17<25$"
            ]
          ]
        },
        {
          "q": "$5$",
          "m": "把整数 $5$ 改写成带根号的 $\\sqrt{25}$，就能直接比被开方数。",
          "at": [
            [
              1,
              "$5=\\sqrt{5^2}=\\sqrt{25}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "比较大小",
          "m": "在横线上填 $<$、$>$ 或 $=$。"
        }
      ],
      "idea": "把整数 $5$ 写成 $\\sqrt{25}$，再比较被开方数 $17$ 和 $25$ 的大小。",
      "steps": [
        {
          "title": "统一写成算术平方根再比较",
          "work": [
            "$5=\\sqrt{5^2}=\\sqrt{25}$",
            "$\\because 17<25$",
            "$\\therefore \\sqrt{17}<\\sqrt{25}$（被开方数越小，算术平方根越小）",
            "$\\therefore \\sqrt{17}<5$"
          ],
          "why": "一个带根号、一个不带根号不好直接比，都放进根号里就能一眼看出大小。"
        }
      ],
      "end": [
        1,
        "$\\therefore \\sqrt{17}<5$"
      ],
      "pitfalls": [
        "直接拿 $17$ 和 $5$ 比较，忘记 $17$ 在根号里面，错填 $>$。"
      ],
      "summary": "整数与算术平方根比大小：把整数平方放进根号里，再比被开方数。"
    },
    "12": {
      "answer": "$-6$",
      "knowledge": [
        {
          "name": "坐标轴上点的坐标特征",
          "content": "$x$ 轴上的点纵坐标等于 $0$；$y$ 轴上的点横坐标等于 $0$。看到点在 $x$ 轴上，立刻令纵坐标等于 $0$ 列方程。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(n-1,n+6)$",
          "m": "横坐标是 $n-1$，纵坐标是 $n+6$。",
          "at": [
            [
              1,
              "$\\therefore n+6=0$"
            ]
          ]
        },
        {
          "q": "在 $x$ 轴上",
          "m": "$x$ 轴上所有点的纵坐标都是 $0$。",
          "at": [
            [
              1,
              "$\\because$ 点 $A(n-1,n+6)$ 在 $x$ 轴上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$n$ 的值",
          "m": "解关于 $n$ 的一元一次方程。"
        }
      ],
      "idea": "利用“$x$ 轴上的点纵坐标为 $0$”列方程求出 $n$。",
      "steps": [
        {
          "title": "令纵坐标等于 $0$，解方程",
          "work": [
            "$\\because$ 点 $A(n-1,n+6)$ 在 $x$ 轴上",
            "$\\therefore n+6=0$（$x$ 轴上的点纵坐标为 $0$）",
            "$n=-6$（移项）"
          ],
          "why": "在 $x$ 轴上意味着上下高度是 $0$，所以纵坐标 $n+6$ 一定等于 $0$。"
        }
      ],
      "end": [
        1,
        "$n=-6$"
      ],
      "check": "把 $n=-6$ 代回点 $A$ 的坐标，得 $A(-7,0)$，纵坐标是 $0$，确实在 $x$ 轴上。",
      "pitfalls": [
        "把“在 $x$ 轴上”记成“横坐标为 $0$”，误列 $n-1=0$ 错填 $1$。"
      ],
      "summary": "点在 $x$ 轴上令纵坐标为 $0$，点在 $y$ 轴上令横坐标为 $0$。"
    },
    "13": {
      "answer": "$(1,1)$",
      "knowledge": [
        {
          "name": "在方格纸中用已知两点确定坐标系与坐标",
          "content": "先数两个已知点在水平和竖直方向相差的格数，与它们横、纵坐标的差对照，确定每一格代表几个单位长度以及正方向；再从已知点出发按格数加减求出目标点的坐标。"
        }
      ],
      "keys": [
        {
          "q": "吴起镇会师的坐标为 $(2,2)$",
          "m": "把吴起镇会师当作参照点，从 $(2,2)$ 出发加减格数。",
          "at": [
            [
              1,
              "横坐标增加 $5-2=3$"
            ],
            [
              2,
              "从吴起镇会师 $(2,2)$ 出发"
            ]
          ]
        },
        {
          "q": "瑞金的坐标为 $(5,-4)$",
          "m": "和吴起镇会师对比，用来确认每格是不是 $1$ 个单位长度、向右和向上是不是正方向。",
          "at": [
            [
              1,
              "横坐标增加 $5-2=3$"
            ],
            [
              1,
              "纵坐标减少 $2-(-4)=6$"
            ]
          ]
        },
        {
          "q": "瑞金在吴起镇会师向右 $3$ 格、向下 $6$ 格处；会宁会师（五角星处）在吴起镇会师向左 $1$ 格、向下 $1$ 格处",
          "src": "题图",
          "m": "直接在网格里数清相对格数，不必画整套坐标轴也能算准。",
          "at": [
            [
              1,
              "向右 $3$ 格、向下 $6$ 格"
            ],
            [
              2,
              "向左 $1$ 格、向下 $1$ 格"
            ]
          ]
        },
        {
          "goal": true,
          "q": "会宁会师的点的坐标",
          "m": "把吴起镇会师的横、纵坐标分别按格数加减。"
        }
      ],
      "idea": "先用吴起镇会师和瑞金核对每格对应的单位长度和正方向，再从吴起镇会师数到会宁会师算出坐标。",
      "steps": [
        {
          "title": "确定每格长度与坐标轴正方向",
          "work": [
            "由题图网格可知，从吴起镇会师到瑞金，需要向右 $3$ 格、向下 $6$ 格",
            "对比坐标 $(2,2)$ 和 $(5,-4)$：横坐标增加 $5-2=3$，纵坐标减少 $2-(-4)=6$",
            "$\\therefore$ 网格中每一小格表示 $1$ 个单位长度，向右为 $x$ 轴正方向，向上为 $y$ 轴正方向"
          ],
          "why": "两个已知点不仅能找原点，还能确认一格到底代表 $1$ 还是 $2$，以及正方向有没有反向。"
        },
        {
          "title": "由相对位置求会宁会师的坐标",
          "work": [
            "由题图网格可知，会宁会师（五角星处）在吴起镇会师向左 $1$ 格、向下 $1$ 格处",
            "从吴起镇会师 $(2,2)$ 出发，向左 $1$ 格横坐标减 $1$：$2-1=1$",
            "向下 $1$ 格纵坐标减 $1$：$2-1=1$",
            "$\\therefore$ 会宁会师的点的坐标为 $(1,1)$"
          ],
          "why": "向右加、向左减；向上加、向下减，从最近的已知点出发最不容易数错格。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 会宁会师的点的坐标为 $(1,1)$"
      ],
      "check": "从瑞金 $(5,-4)$ 反向验算：在题图里从瑞金到会宁会师（五角星）需要向左 $4$ 格、向上 $5$ 格，横坐标 $5-4=1$，纵坐标 $-4+5=1$，仍是 $(1,1)$，正确。",
      "pitfalls": [
        "把“向下 $1$ 格”错算成纵坐标加 $1$，会错填 $(1,3)$。",
        "把表示会宁会师的五角星看错成下面的黑点“过草地”，会数错格数。"
      ],
      "summary": "网格求坐标：先用两个已知点确定每格长度和正方向，再从最近的已知点按“左减右加、下减上加”算出坐标。"
    },
    "14": {
      "answer": "$(-6,0)$ 或 $\\left(\\frac{3}{2},0\\right)$",
      "knowledge": [
        {
          "name": "一次函数与坐标轴的交点",
          "content": "求直线与 $x$ 轴的交点时令 $y=0$；求直线与 $y$ 轴的交点时令 $x=0$。"
        },
        {
          "name": "折叠（轴对称）的性质",
          "content": "折叠前后的两个图形全等，对应边相等。将 $\\triangle ABC$ 沿 $BC$ 折叠后点 $A$ 落到 $A'$，必有 $BA'=BA$ 和 $CA'=CA$。"
        },
        {
          "name": "勾股定理列方程求线段长",
          "content": "在直角三角形中，把未知点的坐标设成一个字母，用该字母表示三边后，代入勾股定理即可列出方程求出坐标。"
        }
      ],
      "keys": [
        {
          "q": "一次函数 $y=-\\frac{3}{4}x+3$ 的图象与 $x$ 轴交于点 $A$，与 $y$ 轴交于点 $B$",
          "m": "分别令 $y=0$ 和 $x=0$ 求出 $A$、$B$ 的坐标，再用勾股定理求 $AB$ 的长。",
          "at": [
            [
              1,
              "令 $y=0$"
            ],
            [
              1,
              "令 $x=0$"
            ]
          ]
        },
        {
          "q": "$C$ 是 $x$ 轴上一动点",
          "m": "点 $C$ 可以在原点左侧，也可以在原点右侧，设 $C(m,0)$，不能只按题图画在左侧。",
          "at": [
            [
              2,
              "设点 $C$ 的坐标为 $(m,0)$"
            ],
            [
              3,
              "设点 $C$ 的坐标为 $(m,0)$"
            ]
          ]
        },
        {
          "q": "将 $\\triangle ABC$ 沿 $BC$ 所在的直线折叠",
          "m": "折叠后对应边相等，所以 $BA'=BA=5$，$CA'=CA$。",
          "at": [
            [
              2,
              "$BA'=BA=5$，$CA'=CA$"
            ],
            [
              3,
              "$BA'=BA=5$，$CA'=CA$"
            ]
          ]
        },
        {
          "q": "点 $A$ 落在 $y$ 轴上",
          "m": "在 $y$ 轴上到点 $B(0,3)$ 距离等于 $5$ 的点有两个：在点 $B$ 下方的 $(0,-2)$ 和在点 $B$ 上方的 $(0,8)$，必须分两种情况讨论。",
          "at": [
            [
              2,
              "点 $A'$ 落在 $y$ 轴负半轴上"
            ],
            [
              3,
              "点 $A'$ 落在 $y$ 轴正半轴上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $C$ 的坐标",
          "m": "两种情况各算出一个点 $C$ 的坐标，合起来写全。"
        }
      ],
      "idea": "先求 $A$、$B$ 坐标和 $AB=5$；点 $A$ 折到 $y$ 轴上的点 $A'$ 满足 $BA'=5$，在 $y$ 轴上有上方和下方两个位置，分两种情况在 $\\mathrm{Rt}\\triangle OCA'$ 中用勾股定理列方程求点 $C$。",
      "steps": [
        {
          "title": "求点 $A$、点 $B$ 的坐标及 $AB$ 的长",
          "work": [
            "在 $y=-\\dfrac{3}{4}x+3$ 中，令 $y=0$，得 $-\\dfrac{3}{4}x+3=0$，解得 $x=4$，$\\therefore A(4,0)$，$OA=4$",
            "令 $x=0$，得 $y=3$，$\\therefore B(0,3)$，$OB=3$",
            "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle AOB=90^\\circ$",
            "$AB=\\sqrt{OA^2+OB^2}=\\sqrt{4^2+3^2}=\\sqrt{16+9}=5$（勾股定理）"
          ],
          "why": "折叠后 $BA'=BA$，必须先算出 $A$、$B$ 坐标和 $AB$ 的长度，才能定出点 $A'$ 的位置。"
        },
        {
          "title": "情况一：点 $A'$ 落在 $y$ 轴负半轴（点 $B$ 下方）",
          "work": [
            "设折叠后点 $A$ 的对应点为 $A'$，由折叠的性质得 $BA'=BA=5$，$CA'=CA$",
            "当点 $A'$ 落在 $y$ 轴负半轴上时（第一幅图中红色点 $A'$），$OA'=BA'-OB=5-3=2$",
            "$\\therefore A'(0,-2)$",
            "设点 $C$ 的坐标为 $(m,0)$，则点 $C$ 到原点 $O$ 的距离 $OC=|m|$，到点 $A(4,0)$ 的距离 $CA=|4-m|$，所以 $CA'=CA=|4-m|$",
            "在 $\\mathrm{Rt}\\triangle OCA'$（第一幅图中橙色阴影三角形）中，$OC^2+OA'^2=CA'^2$（勾股定理）",
            "$m^2+2^2=(4-m)^2$（$|m|^2=m^2$，$|4-m|^2=(4-m)^2$）",
            "$m^2+4=16-8m+m^2$（展开右边完全平方式）",
            "$8m=16-4$（两边消去 $m^2$ 并移项）",
            "$8m=12$（合并常数项）",
            "$m=\\dfrac{3}{2}$（两边都除以 $8$；因为 $0<\\dfrac{3}{2}<4$，所以点 $C$ 落在线段 $OA$ 上）",
            "$\\therefore C\\left(\\dfrac{3}{2},0\\right)$"
          ],
          "why": "$OB=3$ 小于 $BA'=5$，从点 $B$ 向下量 $5$ 个单位长度会越过原点 $O$，落在 $y$ 轴负半轴上。"
        },
        {
          "title": "情况二：点 $A'$ 落在 $y$ 轴正半轴（点 $B$ 上方）",
          "work": [
            "由折叠的性质仍得 $BA'=BA=5$，$CA'=CA$",
            "当点 $A'$ 落在 $y$ 轴正半轴上时（第二幅图中红色点 $A'$），$OA'=OB+BA'=3+5=8$",
            "$\\therefore A'(0,8)$",
            "设点 $C$ 的坐标为 $(m,0)$，则点 $C$ 到原点 $O$ 的距离 $OC=|m|$，到点 $A(4,0)$ 的距离 $CA=|4-m|$，所以 $CA'=CA=|4-m|$",
            "在 $\\mathrm{Rt}\\triangle OCA'$（第二幅图中橙色阴影三角形）中，$OC^2+OA'^2=CA'^2$（勾股定理）",
            "$m^2+8^2=(4-m)^2$（$|m|^2=m^2$，$|4-m|^2=(4-m)^2$）",
            "$m^2+64=16-8m+m^2$（展开完全平方式）",
            "$8m=16-64$（两边消去 $m^2$ 并移项）",
            "$8m=-48$（合并常数项）",
            "$m=-6$（两边都除以 $8$；因为 $-6<0$，所以点 $C$ 落在 $x$ 轴负半轴上）",
            "$\\therefore C(-6,0)$",
            "综上，点 $C$ 的坐标为 $(-6,0)$ 或 $\\left(\\dfrac{3}{2},0\\right)$"
          ],
          "why": "从点 $B$ 向上量 $5$ 个单位长度得到另一个落点 $A'(0,8)$；此时 $OA'=8>OA=4$，算出的 $m=-6<0$ 说明点 $C$ 落在 $x$ 轴负半轴上。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "综上，点 $C$ 的坐标为 $(-6,0)$ 或 $\\left(\\dfrac{3}{2},0\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 404.78\"><polygon points=\"98.33,232.12 172.66,232.12 98.33,331.22\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"232.12\" x2=\"356\" y2=\"232.12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"98.33\" y1=\"380.78\" x2=\"98.33\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M356,232.12 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M98.33,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"48.78\" y1=\"46.3\" x2=\"341.13\" y2=\"265.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"98.33\" y1=\"83.46\" x2=\"172.66\" y2=\"232.12\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"172.66\" y1=\"232.12\" x2=\"98.33\" y2=\"331.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"98.33\" y1=\"83.46\" x2=\"98.33\" y2=\"331.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"352\" y=\"250.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"106.33\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"84.33\" y=\"248.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"107.33,232.12 107.33,241.12 98.33,241.12\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"234.6\" y1=\"227.12\" x2=\"234.6\" y2=\"237.12\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"139.49\" y1=\"284.67\" x2=\"131.49\" y2=\"278.67\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"296.54\" cy=\"232.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"298.54\" y=\"222.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"98.33\" cy=\"83.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"81.33\" y=\"96.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"172.66\" cy=\"232.12\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"176.66\" y=\"222.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C</text><circle cx=\"98.33\" cy=\"331.22\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"78.33\" y=\"337.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><text x=\"220.6\" y=\"253\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">4 − m</text><text x=\"84.33\" y=\"286.67\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"130.49\" y=\"224.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">m</text></svg>",
          "caption": "情况一：点 $A$ 折到 $y$ 轴负半轴上的 $A'(0,-2)$，得 $C\\left(\\dfrac{3}{2},0\\right)$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "折痕 $BC$ 与点 $C$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "折后的对应边 $CA'$、$BA'$（短刻度表示 $CA=CA'$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "列勾股方程用的 $\\mathrm{Rt}\\triangle OCA'$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 354.58\"><polygon points=\"228.39,285.16 58.06,285.16 228.39,58.06\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"285.16\" x2=\"376\" y2=\"285.16\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"228.39\" y1=\"330.58\" x2=\"228.39\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,285.16 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M228.39,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"194.32\" y1=\"174.45\" x2=\"358\" y2=\"297.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.39\" y1=\"200\" x2=\"58.06\" y2=\"285.16\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.06\" y1=\"285.16\" x2=\"228.39\" y2=\"58.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.39\" y1=\"200\" x2=\"228.39\" y2=\"58.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"303.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"236.39\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"214.39\" y=\"301.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"219.39,285.16 219.39,276.16 228.39,276.16\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"200\" y1=\"280.16\" x2=\"200\" y2=\"290.16\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"139.23\" y1=\"168.61\" x2=\"147.23\" y2=\"174.61\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"341.94\" cy=\"285.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.94\" y=\"275.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"228.39\" cy=\"200\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.39\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"58.06\" cy=\"285.16\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"50.06\" y=\"303.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C</text><circle cx=\"228.39\" cy=\"58.06\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"236.39\" y=\"62.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><text x=\"236.39\" y=\"133.03\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">5</text><text x=\"236.39\" y=\"246.58\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"281.16\" y=\"301.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text></svg>",
          "caption": "情况二：点 $A$ 折到 $y$ 轴正半轴上的 $A'(0,8)$，得 $C(-6,0)$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "折痕 $BC$ 与点 $C$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "折后的对应边 $CA'$、$BA'$（短刻度表示 $CA=CA'$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "列勾股方程用的 $\\mathrm{Rt}\\triangle OCA'$"
            }
          ]
        }
      ],
      "check": "分别检验两组 $CA'=CA$：当 $C\\left(\\dfrac{3}{2},0\\right)$、$A'(0,-2)$ 时，$CA=4-\\dfrac{3}{2}=\\dfrac{5}{2}$，$CA'=\\sqrt{\\left(\\dfrac{3}{2}\\right)^2+2^2}=\\sqrt{\\dfrac{25}{4}}=\\dfrac{5}{2}$；当 $C(-6,0)$、$A'(0,8)$ 时，$CA=4-(-6)=10$，$CA'=\\sqrt{6^2+8^2}=10$，两组都相等。",
      "pitfalls": [
        "只看题图把点 $C$ 画在 $x$ 轴负半轴，漏掉点 $A'$ 落在 $y$ 轴负半轴时的解 $\\left(\\dfrac{3}{2},0\\right)$。",
        "情况二里设 $OC=c$（正数）算出 $c=6$ 后，忘记点 $C$ 在 $x$ 轴负半轴，把坐标错写成 $(6,0)$。"
      ],
      "summary": "折叠使顶点落到坐标轴上：先用折叠等边找落点（注意正负半轴两种位置），再在坐标轴围成的直角三角形里用勾股定理列方程。"
    },
    "15": {
      "answer": "$y=\\frac{2}{31}x$",
      "knowledge": [
        {
          "name": "正比例函数的解析式",
          "content": "经过原点 $O(0,0)$ 和点 $(x_0,y_0)$（$x_0\\ne 0$）的直线解析式为 $y=kx$，其中比例系数 $k=\\dfrac{y_0}{x_0}$。"
        },
        {
          "name": "坐标平移与中点规律",
          "content": "水平向右平移时横坐标加上移动的距离；竖直线段的中点纵坐标是两端点纵坐标的平均数（底端在 $x$ 轴上时，中点纵坐标正好减半）。"
        }
      ],
      "keys": [
        {
          "q": "点 $C(2,4)$",
          "m": "起点坐标已知：横坐标 $OB=2$，纵坐标 $BC=4$。",
          "at": [
            [
              1,
              "$OB=2$，$BC=4$"
            ]
          ]
        },
        {
          "q": "点 $A_1$ 是 $BC$ 的中点",
          "m": "每往后推一步，新点 $C_n$ 的纵坐标都变成前一个点纵坐标的一半。",
          "at": [
            [
              1,
              "纵坐标都变成前一个点纵坐标的一半"
            ]
          ]
        },
        {
          "q": "$BB_1=\\frac{1}{2}OB$",
          "m": "每往后推一步，横坐标向右多加的那一段都变成上一段的一半。",
          "at": [
            [
              1,
              "每次向右增加的距离都变成上一次增加距离的一半"
            ]
          ]
        },
        {
          "q": "点 $B$，$B_1$，$B_2$，$\\cdots\\cdots$ 在 $x$ 轴正半轴上依次向右排列，各 $C_n$ 均在第一象限",
          "src": "题图",
          "m": "说明横坐标是不断向右相加的，纵坐标始终是正数。",
          "at": [
            [
              1,
              "点 $B_1$，$B_2$，$B_3$，$B_4$ 在 $x$ 轴正半轴上依次向右排列"
            ]
          ]
        },
        {
          "goal": true,
          "q": "直线 $l_5$ 的解析式",
          "m": "注意对应编号：$l_1$ 过 $C$，$l_2$ 过 $C_1$，所以 $l_5$ 过点 $C_4$。"
        }
      ],
      "idea": "看清对应编号（$l_5$ 过原点 $O$ 和点 $C_4$），按“纵坐标每次减半、横坐标增量每次减半”依次算出 $C_1$、$C_2$、$C_3$、$C_4$ 的坐标，最后代入 $y=kx$ 求 $k$。",
      "steps": [
        {
          "title": "梳理横、纵坐标的变化规律",
          "work": [
            "由 $C(2,4)$ 且 $BC\\perp x$ 轴、$AC\\perp y$ 轴，得 $OB=2$，$BC=4$",
            "由题图可知，点 $B_1$，$B_2$，$B_3$，$B_4$ 在 $x$ 轴正半轴上依次向右排列",
            "按题意，$A_1$ 是 $BC$ 的中点、$A_1C_1\\perp y$ 轴，$A_2$ 是 $B_1C_1$ 的中点、$A_2C_2\\perp y$ 轴，$\\cdots\\cdots$，每次推进，新点的纵坐标都变成前一个点纵坐标的一半",
            "同时，$BB_1=\\dfrac{1}{2}OB$，$B_1B_2=\\dfrac{1}{2}BB_1$，$\\cdots\\cdots$，每次向右增加的距离都变成上一次增加距离的一半"
          ],
          "why": "先看懂每一步横、纵坐标各自怎么变，再一步步往后推，就不会被下标绕晕。"
        },
        {
          "title": "依次求出 $C_1$、$C_2$、$C_3$、$C_4$ 的坐标",
          "work": [
            "求 $C_1$：$BB_1=\\dfrac{1}{2}\\times 2=1$，横坐标 $OB_1=2+1=3$；纵坐标为 $4\\times\\dfrac{1}{2}=2$，所以 $C_1(3,2)$",
            "求 $C_2$：$B_1B_2=\\dfrac{1}{2}\\times 1=\\dfrac{1}{2}$，横坐标 $OB_2=3+\\dfrac{1}{2}=\\dfrac{7}{2}$；纵坐标为 $2\\times\\dfrac{1}{2}=1$，所以 $C_2\\left(\\dfrac{7}{2},1\\right)$",
            "求 $C_3$：$B_2B_3=\\dfrac{1}{2}\\times\\dfrac{1}{2}=\\dfrac{1}{4}$，横坐标 $OB_3=\\dfrac{7}{2}+\\dfrac{1}{4}=\\dfrac{15}{4}$；纵坐标为 $1\\times\\dfrac{1}{2}=\\dfrac{1}{2}$，所以 $C_3\\left(\\dfrac{15}{4},\\dfrac{1}{2}\\right)$",
            "求 $C_4$：$B_3B_4=\\dfrac{1}{2}\\times\\dfrac{1}{4}=\\dfrac{1}{8}$，横坐标 $OB_4=\\dfrac{15}{4}+\\dfrac{1}{8}=\\dfrac{31}{8}$；纵坐标为 $\\dfrac{1}{2}\\times\\dfrac{1}{2}=\\dfrac{1}{4}$，所以 $C_4\\left(\\dfrac{31}{8},\\dfrac{1}{4}\\right)$"
          ],
          "why": "题目只问到 $l_5$，只要递推 $4$ 次就能精确算出 $C_4$，一步步算最稳妥。"
        },
        {
          "title": "求直线 $l_5$ 的解析式",
          "work": [
            "对照编号：$l_1$ 过 $C$，$l_2$ 过 $C_1$，$l_3$ 过 $C_2$，$l_4$ 过 $C_3$，所以 $l_5$ 经过原点 $O$ 和点 $C_4\\left(\\dfrac{31}{8},\\dfrac{1}{4}\\right)$",
            "设直线 $l_5$ 的解析式为 $y=kx$（$k\\ne 0$）",
            "把 $x=\\dfrac{31}{8}$，$y=\\dfrac{1}{4}$ 代入，得 $\\dfrac{31}{8}k=\\dfrac{1}{4}$",
            "$k=\\dfrac{1}{4}\\div\\dfrac{31}{8}=\\dfrac{1}{4}\\times\\dfrac{8}{31}=\\dfrac{2}{31}$（除以一个数等于乘这个数的倒数）",
            "$\\therefore$ 直线 $l_5$ 的解析式为 $y=\\dfrac{2}{31}x$"
          ],
          "why": "直线过原点一定是正比例函数 $y=kx$，代入 $C_4$ 的坐标即可求出 $k$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 直线 $l_5$ 的解析式为 $y=\\dfrac{2}{31}x$"
      ],
      "check": "对照前几条直线的比例系数：$l_1$ 是 $2=\\dfrac{2}{1}$，$l_2$ 是 $\\dfrac{2}{3}$，$l_3$ 是 $\\dfrac{2}{7}$，$l_4$ 是 $\\dfrac{2}{15}$，$l_5$ 是 $\\dfrac{2}{31}$，分母依次是 $2^1-1$、$2^2-1$、$2^3-1$、$2^4-1$、$2^5-1$，规律完全一致。",
      "pitfalls": [
        "把直线 $l_5$ 误当成过点 $C_5$，多推了一步会错填 $y=\\dfrac{2}{63}x$。一定要看清 $l_1$ 对应 $C$，下标差 $1$。",
        "把 $BB_1=\\dfrac{1}{2}OB$ 误当成 $OB_1=\\dfrac{1}{2}OB$，忘记加上前面的 $OB$。"
      ],
      "summary": "递推坐标找解析式：先核对直线与点的下标对应关系，再按规则一步步推出目标点的横、纵坐标，最后代入解析式。"
    },
    "16": {
      "answer": "（1）$5\\sqrt{3}$；（2）$4$",
      "knowledge": [
        {
          "name": "同类二次根式的合并",
          "content": "被开方数相同的最简二次根式可以合并：把根号前面的系数相加减，根号和被开方数不变。没有写系数的二次根式（如 $\\sqrt{3}$），系数是 $1$。"
        },
        {
          "name": "二次根式的乘除混合运算",
          "content": "只有乘除运算时，按从左到右的顺序计算；利用 $\\sqrt{a}\\div\\sqrt{b}=\\sqrt{\\dfrac{a}{b}}$（$a\\ge 0$，$b>0$）和 $\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$（$a\\ge 0$，$b\\ge 0$）可以把被开方数放到同一个根号内计算后再开方。"
        }
      ],
      "keys": [
        {
          "q": "$4\\sqrt{3}-\\sqrt{3}+2\\sqrt{3}$",
          "m": "三项都含有 $\\sqrt{3}$，是同类二次根式，直接把系数 $4$、$-1$、$2$ 合并。",
          "at": [
            [
              1,
              "$=(4-1+2)\\sqrt{3}$"
            ]
          ]
        },
        {
          "q": "$\\sqrt{12}\\div\\sqrt{6}\\times\\sqrt{8}$",
          "m": "同级乘除运算必须从左往右算，不能先算后面的 $\\sqrt{6}\\times\\sqrt{8}$。",
          "at": [
            [
              2,
              "$=\\sqrt{12\\div 6}\\times\\sqrt{8}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算",
          "m": "写出每一步化简过程，结果化成最简形式。"
        }
      ],
      "idea": "第（1）题合并同类二次根式；第（2）题按从左往右的顺序先做除法再做乘法，最后把 $\\sqrt{16}$ 开方。",
      "steps": [
        {
          "title": "（1）合并同类二次根式",
          "work": [
            "原式 $=4\\sqrt{3}-1\\times\\sqrt{3}+2\\sqrt{3}$（$-\\sqrt{3}$ 的系数是 $-1$）",
            "$=(4-1+2)\\sqrt{3}$（合并同类二次根式，系数相加减，根号部分不变）",
            "$=5\\sqrt{3}$"
          ],
          "why": "三项的根号部分都是最简二次根式 $\\sqrt{3}$，直接把系数合在一起就行。"
        },
        {
          "title": "（2）从左到右进行二次根式乘除",
          "work": [
            "原式 $=\\sqrt{12\\div 6}\\times\\sqrt{8}$（从左往右，先按二次根式除法法则算 $\\sqrt{12}\\div\\sqrt{6}$）",
            "$=\\sqrt{2}\\times\\sqrt{8}$",
            "$=\\sqrt{2\\times 8}$（二次根式的乘法法则）",
            "$=\\sqrt{16}$",
            "$=4$（$4^2=16$ 且 $4>0$）"
          ],
          "why": "先算 $\\sqrt{12}\\div\\sqrt{6}=\\sqrt{2}$，数字一下子变小，再乘 $\\sqrt{8}$ 正好凑出完全平方数 $16$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$=4$"
      ],
      "pitfalls": [
        "第（1）题把 $-\\sqrt{3}$ 的系数当成 $0$，算成 $(4+2)\\sqrt{3}=6\\sqrt{3}$。",
        "第（2）题违背从左到右的顺序，先算 $\\sqrt{6}\\times\\sqrt{8}=\\sqrt{48}$，再用 $\\sqrt{12}\\div\\sqrt{48}$ 会错算成 $\\dfrac{1}{2}$。"
      ],
      "summary": "二次根式基础计算：加减看同类合系数，乘除混合严格从左往右算，最后务必化到最简。"
    },
    "17": {
      "answer": "（1）$\\sqrt{6}$；（2）$5-2\\sqrt{3}$",
      "knowledge": [
        {
          "name": "二次根式混合运算顺序",
          "content": "先算乘除，再把结果化成最简二次根式，最后合并同类二次根式。被开方数含能开得尽方的因数（如 $24=4\\times 6$）时，要把平方因数开出根号外。"
        },
        {
          "name": "平方差公式与完全平方公式",
          "content": "$(a+b)(a-b)=a^2-b^2$；$(a-b)^2=a^2-2ab+b^2$。在二次根式计算中，$(k\\sqrt{m})^2=k^2m$，注意系数 $k$ 也要平方。"
        }
      ],
      "keys": [
        {
          "q": "$\\sqrt{48}\\div\\sqrt{2}-\\sqrt{\\frac{1}{2}}\\times\\sqrt{12}$",
          "m": "分前后两段先分别算除和乘，化简后再相减。",
          "at": [
            [
              1,
              "$=\\sqrt{48\\div 2}-\\sqrt{\\dfrac{1}{2}\\times 12}$"
            ]
          ]
        },
        {
          "q": "$(7+4\\sqrt{3})(7-4\\sqrt{3})+(\\sqrt{3}-1)^2$",
          "m": "前半部分用平方差公式，后半部分用完全平方公式。",
          "at": [
            [
              2,
              "$=7^2-(4\\sqrt{3})^2+(\\sqrt{3})^2-2\\times\\sqrt{3}\\times 1+1^2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算",
          "m": "逐步化简到最简二次根式。"
        }
      ],
      "idea": "第（1）题先分别计算除法和乘法，再化简 $\\sqrt{24}$ 并相减；第（2）题前半部分用平方差公式、后半部分用完全平方公式展开后再合并。",
      "steps": [
        {
          "title": "（1）先算乘除，再化简相减",
          "work": [
            "原式 $=\\sqrt{48\\div 2}-\\sqrt{\\dfrac{1}{2}\\times 12}$（二次根式的乘除法则）",
            "$=\\sqrt{24}-\\sqrt{6}$",
            "$=\\sqrt{4\\times 6}-\\sqrt{6}$（把 $24$ 拆成完全平方数 $4$ 与 $6$ 的积）",
            "$=2\\sqrt{6}-\\sqrt{6}$（$\\sqrt{4}=2$）",
            "$=\\sqrt{6}$（合并同类二次根式，$(2-1)\\sqrt{6}=\\sqrt{6}$）"
          ],
          "why": "只有先把乘除算完、把 $\\sqrt{24}$ 化成最简二次根式 $2\\sqrt{6}$，才能发现两项都是 $\\sqrt{6}$ 的同类项。"
        },
        {
          "title": "（2）用乘法公式展开再合并",
          "work": [
            "原式 $=7^2-(4\\sqrt{3})^2+(\\sqrt{3})^2-2\\times\\sqrt{3}\\times 1+1^2$（前半部分用平方差公式，后半部分用完全平方公式）",
            "$=49-48+3-2\\sqrt{3}+1$（$(4\\sqrt{3})^2=4^2\\times(\\sqrt{3})^2=16\\times 3=48$）",
            "$=(49-48+3+1)-2\\sqrt{3}$（把常数项合并在一起）",
            "$=5-2\\sqrt{3}$"
          ],
          "why": "$(7+4\\sqrt{3})(7-4\\sqrt{3})$ 是一加一减同一对数，用平方差公式能一下子把根号消掉。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$=5-2\\sqrt{3}$"
      ],
      "pitfalls": [
        "算 $(4\\sqrt{3})^2$ 时忘记把外面的 $4$ 平方，误算成 $4\\times 3=12$。",
        "展开 $(\\sqrt{3}-1)^2$ 时漏掉中间交叉项 $-2\\sqrt{3}$，错算成 $3+1=4$。"
      ],
      "summary": "二次根式混合计算：乘除化简凑同类，遇到结构对称的括号果断套用平方差公式和完全平方公式。"
    },
    "18": {
      "answer": "（1）$x=\\pm 2$；（2）$x=5$",
      "knowledge": [
        {
          "name": "利用平方根解方程",
          "content": "把方程整理成 $x^2=a$（$a>0$）的形式，两边开平方得 $x=\\pm\\sqrt{a}$。正数的平方根有两个，它们互为相反数，绝不能漏掉负的那个。"
        },
        {
          "name": "利用立方根解方程",
          "content": "把方程整理成 $A^3=b$ 的形式，两边开立方得 $A=\\sqrt[3]{b}$。任何实数都只有一个立方根，正数的立方根是正数，负数的立方根是负数。"
        }
      ],
      "keys": [
        {
          "q": "$2x^2=8$",
          "m": "先两边除以 $2$ 变成 $x^2=4$，再开平方，注意有正负两个解。",
          "at": [
            [
              1,
              "$x^2=4$"
            ]
          ]
        },
        {
          "q": "$(x-1)^3=64$",
          "m": "把 $(x-1)$ 看作一个整体直接开立方，立方根只有一个正数 $4$。",
          "at": [
            [
              2,
              "$x-1=\\sqrt[3]{64}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 的值",
          "m": "分别求出两个方程的解。"
        }
      ],
      "idea": "第（1）题先系数化为 $1$ 再开平方；第（2）题把 $x-1$ 看成一个整体直接开立方，再移项求 $x$。",
      "steps": [
        {
          "title": "（1）系数化为 $1$，再开平方",
          "work": [
            "$2x^2=8$",
            "$x^2=4$（两边都除以 $2$）",
            "$x=\\pm\\sqrt{4}$（开平方，正数 $4$ 有两个互为相反数的平方根）",
            "$x=\\pm 2$（即 $x=2$ 或 $x=-2$）"
          ],
          "why": "平方项前面有系数 $2$，必须先除掉系数再开平方。"
        },
        {
          "title": "（2）整体开立方，再移项",
          "work": [
            "$(x-1)^3=64$",
            "$x-1=\\sqrt[3]{64}$（两边开立方）",
            "$x-1=4$（因为 $4^3=64$）",
            "$x=4+1$（移项）",
            "$x=5$"
          ],
          "why": "把括号里的 $x-1$ 当成一个整体直接开立方，就不用把三次方展开。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x=5$"
      ],
      "check": "分别代入原方程验证：（1）$x=2$ 时 $2\\times 2^2=8$，$x=-2$ 时 $2\\times(-2)^2=8$；（2）$x=5$ 时 $(5-1)^3=4^3=64$，全部成立。",
      "pitfalls": [
        "第（1）题由 $x^2=4$ 只写 $x=2$，漏掉负根 $x=-2$。",
        "第（2）题错把立方根也写成正负两个，误以为 $x-1=\\pm 4$；注意 $(-4)^3=-64\\ne 64$。"
      ],
      "summary": "用开方解方程：开平方正数有两解（写 $\\pm$），开立方只有一解（符号和原数相同）。"
    },
    "19": {
      "answer": "（1）图见图解，$A_1(1,2)$，$B_1(2,-3)$；（2）$\\dfrac{13}{2}$；（3）图见图解（$P\\left(-\\dfrac{7}{4},0\\right)$），最小值为 $5$",
      "knowledge": [
        {
          "name": "关于竖直线 $x=a$ 对称的点的坐标规律",
          "content": "点 $(x,y)$ 关于竖直线 $x=a$ 对称时，纵坐标不变，两点到直线 $x=a$ 的水平距离相等且分居两侧（横坐标之和等于 $2a$，即对称点横坐标为 $2a-x$）。"
        },
        {
          "name": "网格中求斜三角形面积的“补形法”",
          "content": "当三角形的三条边都不与坐标轴平行时，沿水平和竖直网格线画一个刚好包住三角形的长方形，用长方形面积减去周围三个直角三角形的面积。"
        },
        {
          "name": "轴对称求两条线段和的最小值",
          "content": "两定点在定直线的同一侧，在定直线上找一点使它到两定点的距离之和最小时，作其中一个定点关于定直线的对称点，连接对称点与另一个定点，交定直线于所求点，此时连线段的长就是最小值（依据：两点之间线段最短）。"
        }
      ],
      "keys": [
        {
          "q": "$A(-3,2)$，$B(-4,-3)$，$C(-1,-1)$",
          "m": "三个顶点坐标已知，可算出到直线 $l$ 的水平距离，也能定出外包长方形的长和宽。",
          "at": [
            [
              1,
              "点 $A(-3,2)$"
            ],
            [
              2,
              "画一个刚好包住 $\\triangle ABC$ 的长方形"
            ]
          ]
        },
        {
          "q": "直线 $l$ 经过点 $(-1,0)$，并且与 $y$ 轴平行",
          "m": "直线 $l$ 上所有点的横坐标都是 $-1$，点 $C(-1,-1)$ 正好就在直线 $l$ 上。",
          "at": [
            [
              1,
              "直线 $l$ 上每个点的横坐标都是 $-1$"
            ]
          ]
        },
        {
          "q": "$\\triangle A_1B_1C_1$ 与 $\\triangle ABC$ 关于直线 $l$ 对称",
          "m": "找每个顶点关于直线 $l$ 的对称点，顺次连接就得到 $\\triangle A_1B_1C_1$。",
          "at": [
            [
              1,
              "顺次连接 $A_1B_1$、$B_1C_1$、$C_1A_1$"
            ]
          ]
        },
        {
          "q": "在 $x$ 轴上找一点 $P$，使得 $PB+PC$ 的值最小",
          "m": "点 $B$、$C$ 都在 $x$ 轴下方（同侧），作点 $C$ 关于 $x$ 轴的对称点 $C'$，连接 $BC'$ 与 $x$ 轴的交点就是点 $P$。",
          "at": [
            [
              3,
              "作点 $C(-1,-1)$ 关于 $x$ 轴的对称点 $C'(-1,1)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\triangle ABC$ 的面积",
          "m": "用外包长方形面积减去周围三个直角三角形面积。"
        },
        {
          "goal": true,
          "q": "$PB+PC$ 的最小值",
          "m": "利用勾股定理求出线段 $BC'$ 的长。"
        }
      ],
      "idea": "第（1）问按到直线 $l$（横坐标为 $-1$）的水平距离相等找出对称顶点并连线；第（2）问用 $3\\times 5$ 外包长方形减周围三个直角三角形算面积；第（3）问作点 $C$ 关于 $x$ 轴的对称点 $C'$，连 $BC'$ 交 $x$ 轴于点 $P$，用勾股定理算 $BC'$。",
      "steps": [
        {
          "title": "（1）作 $\\triangle A_1B_1C_1$ 并求 $A_1$、$B_1$ 的坐标",
          "work": [
            "由题意，直线 $l$ 上每个点的横坐标都是 $-1$",
            "点 $A(-3,2)$ 在直线 $l$ 左侧，到直线 $l$ 的水平距离是 $-1-(-3)=2$",
            "$\\therefore$ 点 $A$ 的对称点 $A_1$ 在直线 $l$ 右侧 $2$ 个单位处，纵坐标不变，横坐标为 $-1+2=1$，即 $A_1(1,2)$",
            "点 $B(-4,-3)$ 在直线 $l$ 左侧，到直线 $l$ 的水平距离是 $-1-(-4)=3$",
            "$\\therefore$ 点 $B$ 的对称点 $B_1$ 在直线 $l$ 右侧 $3$ 个单位处，纵坐标不变，横坐标为 $-1+3=2$，即 $B_1(2,-3)$",
            "点 $C(-1,-1)$ 就在直线 $l$ 上，所以它的对称点 $C_1$ 与点 $C$ 重合，即 $C_1(-1,-1)$",
            "在坐标系中描出 $A_1$、$B_1$、$C_1$，顺次连接 $A_1B_1$、$B_1C_1$、$C_1A_1$，得到 $\\triangle A_1B_1C_1$（第一幅图中红色虚线三角形）"
          ],
          "why": "画轴对称图形只要先找到三个顶点的对称点，关于竖直线对称时纵坐标不动，左右到对称轴的距离相等。"
        },
        {
          "title": "（2）用补形法求 $\\triangle ABC$ 的面积",
          "work": [
            "过 $A(-3,2)$、$B(-4,-3)$、$C(-1,-1)$ 所在网格线画一个刚好包住 $\\triangle ABC$ 的长方形（第一幅图中蓝色虚线长方形）",
            "长方形的水平宽为 $-1-(-4)=3$，竖直高为 $2-(-3)=5$，面积为 $3\\times 5=15$",
            "左上角直角三角形的两条直角边分别为 $-3-(-4)=1$ 和 $2-(-3)=5$，面积为 $\\dfrac{1}{2}\\times 1\\times 5=\\dfrac{5}{2}$",
            "右上角直角三角形的两条直角边分别为 $-1-(-3)=2$ 和 $2-(-1)=3$，面积为 $\\dfrac{1}{2}\\times 2\\times 3=3$",
            "右下角直角三角形的两条直角边分别为 $-1-(-4)=3$ 和 $-1-(-3)=2$，面积为 $\\dfrac{1}{2}\\times 3\\times 2=3$",
            "$\\therefore S_{\\triangle ABC}=15-\\dfrac{5}{2}-3-3=15-\\dfrac{17}{2}=\\dfrac{13}{2}$"
          ],
          "why": "$\\triangle ABC$ 三条边都是斜的，底和高都不好直接数，包成格点长方形后减掉三个直角三角形最准确。"
        },
        {
          "title": "（3）作对称点标出点 $P$，并求 $PB+PC$ 的最小值",
          "work": [
            "点 $B(-4,-3)$ 和点 $C(-1,-1)$ 都在 $x$ 轴下方，作点 $C(-1,-1)$ 关于 $x$ 轴的对称点 $C'(-1,1)$（第二幅图中红色点 $C'$，关于 $x$ 轴对称时横坐标不变、纵坐标互为相反数）",
            "连接 $BC'$（第二幅图中红色虚线），与 $x$ 轴交于点 $P$（图中红色点 $P$），点 $P$ 即为所求",
            "$\\because$ 点 $C$ 与点 $C'$ 关于 $x$ 轴对称，点 $P$ 在 $x$ 轴上",
            "$\\therefore PC=PC'$（轴对称的性质，图中绿色虚线 $PC$ 与 $PC'$ 相等）",
            "$\\therefore PB+PC=PB+PC'=BC'$（当 $B$、$P$、$C'$ 三点共线时，两点之间线段最短，$PB+PC'$ 取得最小值）",
            "取格点 $K(-1,-3)$，连接 $BK$、$KC'$（第二幅图中蓝色虚线），在 $\\mathrm{Rt}\\triangle BKC'$（图中橙色阴影三角形）中，$\\angle BKC'=90^\\circ$",
            "$BK=-1-(-4)=3$，$KC'=1-(-3)=4$",
            "$\\therefore BC'=\\sqrt{BK^2+KC'^2}=\\sqrt{3^2+4^2}=\\sqrt{9+16}=5$（勾股定理）",
            "$\\therefore PB+PC$ 的最小值是 $5$"
          ],
          "why": "点 $B$ 和点 $C$ 在 $x$ 轴同侧，折线 $PB+PC$ 弯在一起不好求最短；把点 $C$ 翻到 $x$ 轴另一侧的 $C'$，折线就能拉直成线段 $BC'$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore PB+PC$ 的最小值是 $5$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 356.09\"><line x1=\"31.70\" y1=\"316.68\" x2=\"31.70\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"70.21\" y1=\"316.68\" x2=\"70.21\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"108.72\" y1=\"316.68\" x2=\"108.72\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"147.23\" y1=\"316.68\" x2=\"147.23\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"185.74\" y1=\"316.68\" x2=\"185.74\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"262.77\" y1=\"316.68\" x2=\"262.77\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"301.28\" y1=\"316.68\" x2=\"301.28\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"339.79\" y1=\"316.68\" x2=\"339.79\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"378.30\" y1=\"316.68\" x2=\"378.30\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"316.68\" x2=\"378.30\" y2=\"316.68\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"278.17\" x2=\"378.30\" y2=\"278.17\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"239.66\" x2=\"378.30\" y2=\"239.66\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"201.15\" x2=\"378.30\" y2=\"201.15\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"124.13\" x2=\"378.30\" y2=\"124.13\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"85.62\" x2=\"378.30\" y2=\"85.62\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"31.70\" y1=\"47.11\" x2=\"378.30\" y2=\"47.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><polygon points=\"108.72,85.62 70.21,278.17 185.74,201.15\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"162.64\" x2=\"386\" y2=\"162.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"224.26\" y1=\"332.09\" x2=\"224.26\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,162.64 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M224.26,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"70.21\" y1=\"159.64\" x2=\"70.21\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108.72\" y1=\"159.64\" x2=\"108.72\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"147.23\" y1=\"159.64\" x2=\"147.23\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"185.74\" y1=\"159.64\" x2=\"185.74\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"262.77\" y1=\"159.64\" x2=\"262.77\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"301.28\" y1=\"159.64\" x2=\"301.28\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"339.79\" y1=\"159.64\" x2=\"339.79\" y2=\"165.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"221.26\" y1=\"278.17\" x2=\"227.26\" y2=\"278.17\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"221.26\" y1=\"239.66\" x2=\"227.26\" y2=\"239.66\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"221.26\" y1=\"201.15\" x2=\"227.26\" y2=\"201.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"221.26\" y1=\"124.13\" x2=\"227.26\" y2=\"124.13\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"221.26\" y1=\"85.62\" x2=\"227.26\" y2=\"85.62\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"185.74\" y1=\"320.53\" x2=\"185.74\" y2=\"35.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"108.72,85.62 70.21,278.17 185.74,201.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"70.21,85.62 185.74,85.62 185.74,278.17 70.21,278.17\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"262.77,85.62 301.28,278.17 185.74,201.15\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"382\" y=\"180.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"232.26\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"229\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"50\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"103.72\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"142.23\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"190\" y=\"156\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"257.77\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"296.28\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"334.79\" y=\"178.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"206.26\" y=\"282.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"206.26\" y=\"243.66\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"231.26\" y=\"205.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"206.26\" y=\"128.13\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"206.26\" y=\"89.62\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"173.74\" y=\"45.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l</text><circle cx=\"108.72\" cy=\"85.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"102.72\" y=\"76.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"70.21\" cy=\"278.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"54.21\" y=\"290.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"185.74\" cy=\"201.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"160\" y=\"200\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"262.77\" cy=\"85.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"268.77\" y=\"78.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"301.28\" cy=\"278.17\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"307.28\" y=\"290.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"185.74\" cy=\"201.15\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"201\" y=\"200\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>",
          "caption": "第（1）（2）问：作关于直线 $l$ 的对称三角形 $\\triangle A_1B_1C_1$ 及面积外包长方形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对称图形 $\\triangle A_1B_1C_1$（$C_1$ 与 $C$ 重合）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "补形法所画的 $3\\times 5$ 外包长方形"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "要求面积的 $\\triangle ABC$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 370.46\"><line x1=\"33.77\" y1=\"336.69\" x2=\"33.77\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"82.63\" y1=\"336.69\" x2=\"82.63\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"131.49\" y1=\"336.69\" x2=\"131.49\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"180.34\" y1=\"336.69\" x2=\"180.34\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"229.20\" y1=\"336.69\" x2=\"229.20\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"326.91\" y1=\"336.69\" x2=\"326.91\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"33.77\" y1=\"336.69\" x2=\"326.91\" y2=\"336.69\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"33.77\" y1=\"287.83\" x2=\"326.91\" y2=\"287.83\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"33.77\" y1=\"238.97\" x2=\"326.91\" y2=\"238.97\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"33.77\" y1=\"190.11\" x2=\"326.91\" y2=\"190.11\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"33.77\" y1=\"92.40\" x2=\"326.91\" y2=\"92.40\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"33.77\" y1=\"43.54\" x2=\"326.91\" y2=\"43.54\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><polygon points=\"82.63,287.83 229.2,287.83 229.2,92.4\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"24\" y1=\"141.26\" x2=\"366\" y2=\"141.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"278.06\" y1=\"346.46\" x2=\"278.06\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,141.26 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M278.06,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"82.63\" y1=\"138.26\" x2=\"82.63\" y2=\"144.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.49\" y1=\"138.26\" x2=\"131.49\" y2=\"144.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"180.34\" y1=\"138.26\" x2=\"180.34\" y2=\"144.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"229.2\" y1=\"138.26\" x2=\"229.2\" y2=\"144.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"326.91\" y1=\"138.26\" x2=\"326.91\" y2=\"144.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"275.06\" y1=\"287.83\" x2=\"281.06\" y2=\"287.83\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"275.06\" y1=\"238.97\" x2=\"281.06\" y2=\"238.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"275.06\" y1=\"190.11\" x2=\"281.06\" y2=\"190.11\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"275.06\" y1=\"92.4\" x2=\"281.06\" y2=\"92.4\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"229.2\" y1=\"190.11\" x2=\"229.2\" y2=\"92.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"82.63\" y1=\"287.83\" x2=\"229.2\" y2=\"92.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.56\" y1=\"141.26\" x2=\"229.2\" y2=\"190.11\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"82.63\" y1=\"287.83\" x2=\"229.2\" y2=\"287.83\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"229.2\" y1=\"287.83\" x2=\"229.2\" y2=\"190.11\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"159.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"286.06\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"264.06\" y=\"157.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"77.63\" y=\"157.26\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"126.49\" y=\"157.26\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"162.34\" y=\"134.26\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"234.2\" y=\"157.26\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"321.91\" y=\"157.26\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"260.06\" y=\"291.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"260.06\" y=\"242.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"260.06\" y=\"194.11\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"260.06\" y=\"96.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><polyline points=\"220.2,287.83 220.2,278.83 229.2,278.83\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"82.63\" cy=\"287.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"65.63\" y=\"299.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"229.2\" cy=\"190.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.2\" y=\"195.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"229.2\" cy=\"92.4\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"236.2\" y=\"87.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C'</text><circle cx=\"192.56\" cy=\"141.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"187.56\" y=\"129.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"229.2\" cy=\"287.83\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"236.2\" y=\"299.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">K</text><text x=\"151.91\" y=\"303.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text><text x=\"171\" y=\"244\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#2563eb\">KC' = 4</text></svg>",
          "caption": "第（3）问：作点 $C$ 关于 $x$ 轴的对称点 $C'$，连 $BC'$ 交 $x$ 轴于点 $P$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "最短连线 $BC'$ 及对称点 $C'(-1,1)$、交点 $P$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称连线 $CC'$ 与直角边 $BK=3$、$KC'=4$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "线段 $PC$，与 $PC'$ 相等"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "求 $BC'$ 长用的 $\\mathrm{Rt}\\triangle BKC'$"
            }
          ]
        }
      ],
      "check": "第（3）问也可以求点 $P$ 的具体坐标来验证：设直线 $BC'$ 为 $y=kx+b$，代入 $B(-4,-3)$ 和 $C'(-1,1)$ 得 $y=\\dfrac{4}{3}x+\\dfrac{7}{3}$，令 $y=0$ 得 $P\\left(-\\dfrac{7}{4},0\\right)$，正好落在 $-2$ 和 $-1$ 之间靠近 $-2$ 的位置，与图解吻合。",
      "pitfalls": [
        "第（1）问误把直线 $l$ 当成 $y$ 轴，把 $A_1$ 错写成 $(3,2)$、$B_1$ 错写成 $(4,-3)$。",
        "第（3）问算 $KC'$ 时漏看负号，把 $1-(-3)$ 错算成 $1-3=-2$。"
      ],
      "summary": "网格对称综合题：关于竖直线对称看水平距离，斜三角形面积用补形减直角三角形，同侧最短路径作对称点连直线再用勾股定理。"
    },
    "20": {
      "answer": "（1）$P(0,6)$；（2）$P(-2,5)$；（3）$P(-20,-4)$",
      "knowledge": [
        {
          "name": "坐标轴上与平行于坐标轴的直线上点的坐标特征",
          "content": "点在 $y$ 轴上时横坐标为 $0$；两点连线平行于 $x$ 轴时，两点的纵坐标相等（且两点不重合，横坐标不等）。"
        },
        {
          "name": "点到坐标轴的距离",
          "content": "点 $(x,y)$ 到 $x$ 轴的距离等于纵坐标的绝对值 $|y|$，到 $y$ 轴的距离等于横坐标的绝对值 $|x|$。去掉绝对值时，必须结合点所在的象限定正负号。"
        }
      ],
      "keys": [
        {
          "q": "点 $P(2a-2,a+5)$",
          "m": "横坐标是 $2a-2$，纵坐标是 $a+5$，求出 $a$ 后要代回两个坐标里。",
          "at": [
            [
              1,
              "$\\therefore 2a-2=0$"
            ],
            [
              2,
              "$a+5=5$"
            ],
            [
              3,
              "$\\therefore |a+5|=4$"
            ]
          ]
        },
        {
          "q": "点 $P$ 在 $y$ 轴上",
          "m": "$y$ 轴上的点横坐标等于 $0$。",
          "at": [
            [
              1,
              "$\\because$ 点 $P$ 在 $y$ 轴上"
            ]
          ]
        },
        {
          "q": "点 $Q$ 的坐标为 $(4,5)$，直线 $PQ\\parallel x$ 轴",
          "m": "平行于 $x$ 轴的直线上所有点纵坐标相同，所以点 $P$ 的纵坐标等于 $5$。",
          "at": [
            [
              2,
              "$\\because PQ\\parallel x$ 轴，且 $Q(4,5)$"
            ]
          ]
        },
        {
          "q": "点 $P$ 在第三象限",
          "m": "第三象限内横、纵坐标都小于 $0$，用来把绝对值变成确定的负数，并检验横坐标是不是负数。",
          "at": [
            [
              3,
              "$\\because$ 点 $P$ 在第三象限"
            ]
          ]
        },
        {
          "q": "到 $x$ 轴的距离等于 $4$",
          "m": "到 $x$ 轴的距离看纵坐标的绝对值，即 $|a+5|=4$。",
          "at": [
            [
              3,
              "$\\because$ 点 $P$ 到 $x$ 轴的距离等于 $4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求出点 $P$ 的坐标",
          "m": "三问都要把求出的 $a$ 代回，写成 $(x,y)$ 的坐标形式，不能只写 $a$。"
        }
      ],
      "idea": "三问分别把几何条件翻译成关于 $a$ 的方程：在 $y$ 轴上令横坐标为 $0$，平行于 $x$ 轴令纵坐标相等，在第三象限且到 $x$ 轴距离为 $4$ 令纵坐标等于 $-4$，解出 $a$ 再代回求坐标。",
      "steps": [
        {
          "title": "（1）点 $P$ 在 $y$ 轴上求坐标",
          "work": [
            "$\\because$ 点 $P$ 在 $y$ 轴上",
            "$\\therefore 2a-2=0$（$y$ 轴上的点横坐标为 $0$）",
            "$2a=2$（移项），$a=1$（两边都除以 $2$）",
            "把 $a=1$ 代入纵坐标 $a+5$，得 $1+5=6$",
            "$\\therefore$ 点 $P$ 的坐标为 $(0,6)$"
          ],
          "why": "在 $y$ 轴上就是横坐标为 $0$，由此先定出字母 $a$。"
        },
        {
          "title": "（2）直线 $PQ\\parallel x$ 轴求坐标",
          "work": [
            "$\\because PQ\\parallel x$ 轴，且 $Q(4,5)$",
            "$\\therefore$ 点 $P$ 与点 $Q$ 的纵坐标相等，即 $a+5=5$（平行于 $x$ 轴的直线上各点纵坐标相等）",
            "$a=0$（移项）",
            "把 $a=0$ 代入横坐标 $2a-2$，得 $2\\times 0-2=-2$（$-2\\ne 4$，点 $P$ 与点 $Q$ 不重合）",
            "$\\therefore$ 点 $P$ 的坐标为 $(-2,5)$"
          ],
          "why": "平行于 $x$ 轴的直线是一条水平线，直线上所有点的高度（纵坐标）都一样。"
        },
        {
          "title": "（3）在第三象限且到 $x$ 轴距离为 $4$ 求坐标",
          "work": [
            "$\\because$ 点 $P$ 到 $x$ 轴的距离等于 $4$",
            "$\\therefore |a+5|=4$（点到 $x$ 轴的距离等于纵坐标的绝对值）",
            "$\\because$ 点 $P$ 在第三象限",
            "$\\therefore$ 点 $P$ 的横坐标和纵坐标都小于 $0$（第三象限点的坐标符号为 $(-,-)$）",
            "$\\therefore a+5=-4$（结合 $|a+5|=4$ 与纵坐标 $a+5<0$）",
            "$a=-4-5=-9$（移项）",
            "把 $a=-9$ 代入横坐标 $2a-2$，得 $2\\times(-9)-2=-18-2=-20$",
            "检查：$-20<0$ 且 $-4<0$，点 $(-20,-4)$ 确实在第三象限",
            "$\\therefore$ 点 $P$ 的坐标为 $(-20,-4)$"
          ],
          "why": "距离是正数，但第三象限的纵坐标是负数，所以纵坐标不是 $4$ 而是 $-4$；最后检查横坐标也是负数才算完整。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 点 $P$ 的坐标为 $(-20,-4)$"
      ],
      "pitfalls": [
        "第（3）问把“到 $x$ 轴的距离等于 $4$”错记成横坐标绝对值为 $4$，误列 $2a-2=-4$。",
        "第（3）问忽略第三象限纵坐标为负，直接列 $a+5=4$ 算出 $a=-1$，得到 $P(-4,4)$（在第二象限，不合题意）。"
      ],
      "summary": "含参数点的坐标问题：把位置条件翻译成横、纵坐标的方程求出参数，再代回坐标并检查象限或重合情况。"
    },
    "21": {
      "answer": "（1）$y=0.6x-10$，$y=0.8x-90$；（2）$146$ 元；（3）$300$ 千瓦时",
      "knowledge": [
        {
          "name": "分段（阶梯）计费的一次函数模型",
          "content": "阶梯收费不是把全部用量都按最高单价算，而是把前面的满额段按各自单价算好固定费用，再加上超出当前分界点的那一部分乘该段单价。已知费用反求用量时，先算各分界点的费用，确定落在哪一段再列方程。"
        }
      ],
      "keys": [
        {
          "q": "不超过 $200$ 千瓦时每千瓦时 $0.55$ 元；超过 $200$ 到 $400$ 千瓦时的部分每千瓦时 $0.6$ 元；超过 $400$ 千瓦时的部分每千瓦时 $0.8$ 元",
          "src": "题干表格",
          "m": "分界点是 $200$ 千瓦时和 $400$ 千瓦时，先算出满 $200$ 千瓦时需 $110$ 元、满 $400$ 千瓦时需 $230$ 元。",
          "at": [
            [
              1,
              "$200\\times 0.55=110$"
            ],
            [
              1,
              "$110+200\\times 0.6=230$"
            ]
          ]
        },
        {
          "q": "当 $200<x\\le 400$ 时",
          "m": "分成前 $200$ 千瓦时和超出 $200$ 的 $(x-200)$ 千瓦时两段收费。",
          "at": [
            [
              1,
              "当 $200<x\\le 400$ 时"
            ]
          ]
        },
        {
          "q": "当 $x>400$ 时",
          "m": "分成前 $200$、中间 $200$ 和超出 $400$ 的 $(x-400)$ 三段收费。",
          "at": [
            [
              1,
              "当 $x>400$ 时"
            ]
          ]
        },
        {
          "q": "用电量为 $260$ 千瓦时",
          "m": "$260$ 在 $200$ 和 $400$ 之间，代入第二段解析式 $y=0.6x-10$。",
          "at": [
            [
              2,
              "$\\because 200<260\\le 400$"
            ]
          ]
        },
        {
          "q": "缴电费 $170$ 元",
          "m": "先拿 $170$ 与分界点电费 $110$ 元、$230$ 元比较，定出在哪一段再解方程。",
          "at": [
            [
              3,
              "$\\because 110<170\\le 230$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出 $y$ 与 $x$ 的关系式",
          "m": "分别化简 $200<x\\le 400$ 和 $x>400$ 两段的解析式。"
        },
        {
          "goal": true,
          "q": "八月份用电量为多少千瓦时",
          "m": "确定所在收费段后列方程解出 $x$。"
        }
      ],
      "idea": "第（1）问按阶梯逐段累加费用并化简；第（2）问判断 $260$ 所在区间后直接代入；第（3）问先把 $170$ 元与两档满额电费比较，定出区间后再解方程。",
      "steps": [
        {
          "title": "（1）分别写出两段的函数关系式",
          "work": [
            "前 $200$ 千瓦时的电费为 $200\\times 0.55=110$（元）",
            "当 $200<x\\le 400$ 时，超过 $200$ 千瓦时的部分是 $(x-200)$ 千瓦时",
            "$y=110+0.6(x-200)$",
            "$=110+0.6x-120$（去括号）",
            "$=0.6x-10$（合并常数项）",
            "用电满 $400$ 千瓦时的电费为 $110+200\\times 0.6=230$（元）",
            "当 $x>400$ 时，超过 $400$ 千瓦时的部分是 $(x-400)$ 千瓦时",
            "$y=230+0.8(x-400)$",
            "$=230+0.8x-320$（去括号）",
            "$=0.8x-90$（合并常数项）"
          ],
          "why": "只有超过分界点的那一部分才按更高单价收，前面已经用满的段要按各自原单价算。"
        },
        {
          "title": "（2）代入 $x=260$ 求七月份电费",
          "work": [
            "$\\because 200<260\\le 400$",
            "$\\therefore$ 把 $x=260$ 代入 $y=0.6x-10$",
            "$y=0.6\\times 260-10=156-10=146$（元）",
            "答：该户七月份的电费为 $146$ 元。"
          ],
          "why": "先确认 $260$ 落在第二档，再挑对应的关系式代入。"
        },
        {
          "title": "（3）先定档，再求八月份用电量",
          "work": [
            "由第（1）问可知，用电 $200$ 千瓦时缴电费 $110$ 元，用电 $400$ 千瓦时缴电费 $230$ 元",
            "$\\because 110<170\\le 230$",
            "$\\therefore$ 八月份用电量满足 $200<x\\le 400$，适用关系式 $y=0.6x-10$",
            "把 $y=170$ 代入，得 $0.6x-10=170$",
            "$0.6x=180$（移项）",
            "$x=180\\div 0.6=300$（两边都除以 $0.6$）",
            "答：该户居民八月份用电量为 $300$ 千瓦时。"
          ],
          "why": "反求用电量时，必须先用分界点的电费 $110$ 元和 $230$ 元判断 $170$ 元落在哪一档，才能选对解析式。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$x=180\\div 0.6=300$"
      ],
      "check": "用分段直接验算第（3）问：前 $200$ 千瓦时花 $200\\times 0.55=110$ 元，剩余 $300-200=100$ 千瓦时花 $100\\times 0.6=60$ 元，合计 $110+60=170$ 元，正确。",
      "pitfalls": [
        "第（1）问把全部 $x$ 都乘高单价，误写成 $y=0.6x$ 或 $y=0.8x$，忘记前面部分仍按低单价算。",
        "第（3）问不先判断电费落在哪一档，胡乱代入 $0.8x-90=170$ 会错算出 $x=325$（但 $325$ 不满足 $x>400$）。"
      ],
      "summary": "阶梯计费问题：先算每个分界点的总费用，超额部分用“总用量减分界点”乘该档单价；反求用量时先按费用定档再解方程。"
    },
    "22": {
      "answer": "（1）① $1.7$，$15$；② $21.7$ 米；（2）$8$ 米",
      "knowledge": [
        {
          "name": "长方形（三个角是直角的四边形）的性质",
          "content": "有三个角是直角的四边形是长方形，长方形的对边相等。在测量高度的问题里，常用长方形把地面的水平距离和人手的高度平移到直角三角形的边上。"
        },
        {
          "name": "勾股定理的实际应用",
          "content": "直角三角形中，一条直角边等于斜边平方与另一条直角边平方之差的算术平方根；斜边等于两条直角边平方和的算术平方根。风筝高度变化时，抓住水平距离不变，分别在前后两个直角三角形中用勾股定理。"
        }
      ],
      "keys": [
        {
          "q": "水平距离 $ED$ 的长为 $15$ 米，$BC\\perp AD$",
          "src": "题干表格",
          "m": "加上 $AD$、$BE$ 都垂直于地面 $ED$，四边形 $BCDE$ 是长方形，所以 $BC=ED=15$ 米。",
          "at": [
            [
              1,
              "$BC=ED=15$"
            ]
          ]
        },
        {
          "q": "风筝线 $AB$ 的长为 $25$ 米",
          "src": "题干表格",
          "m": "$AB$ 是 $\\mathrm{Rt}\\triangle ABC$ 的斜边，用来求 $AC$，最后也要用来减新的风筝线长。",
          "at": [
            [
              2,
              "$AB=25$"
            ],
            [
              3,
              "$AB-A'B=25-17=8$"
            ]
          ]
        },
        {
          "q": "手到地面的距离 $BE$ 为 $1.7$ 米",
          "src": "题干表格",
          "m": "由长方形对边相等得 $CD=BE=1.7$ 米，求出 $AC$ 后还要加上 $CD$ 才是 $AD$。",
          "at": [
            [
              1,
              "$\\therefore CD=BE=1.7$"
            ],
            [
              2,
              "$\\therefore AD=AC+CD=20+1.7=21.7$"
            ]
          ]
        },
        {
          "q": "沿 $AD$ 方向下降 $12$ 米",
          "m": "新位置 $A'$ 使直角边 $A'C=AC-12=8$ 米。",
          "at": [
            [
              3,
              "$A'C=AC-12=20-12=8$"
            ]
          ]
        },
        {
          "q": "在 $ED$ 的长度保持不变的前提下",
          "m": "说明下降后水平直角边 $BC$ 仍然是 $15$ 米。",
          "at": [
            [
              3,
              "$\\therefore BC=ED=15$ 米不变"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求风筝离地面的垂直高度 $AD$",
          "m": "先算 $AC$，再加上 $CD$。"
        },
        {
          "goal": true,
          "q": "手中的风筝线应该往回收多少米",
          "m": "用原来的风筝线长 $25$ 米减去下降后的新风筝线长 $A'B$。"
        }
      ],
      "idea": "第（1）问先由长方形得到 $CD$ 和 $BC$，在 $\\mathrm{Rt}\\triangle ABC$ 中用勾股定理求 $AC$，再加 $CD$ 得 $AD$；第（2）问把下降 $12$ 米后的新高度 $A'C=8$ 米与不变的 $BC=15$ 米代入勾股定理求新线长 $A'B$，再与 $25$ 米作差。",
      "steps": [
        {
          "title": "（1）① 求 $CD$ 和 $BC$",
          "work": [
            "$\\because BC\\perp AD$，$AD\\perp ED$（垂直高度垂直于地面），$BE\\perp ED$（手到地面的距离垂直于地面）",
            "$\\therefore \\angle BCD=\\angle CDE=\\angle DEB=90^\\circ$（垂直的定义）",
            "$\\therefore$ 四边形 $BCDE$ 是长方形（有三个角是直角的四边形是长方形）",
            "$\\therefore CD=BE=1.7$（米），$BC=ED=15$（米）（长方形的对边相等）"
          ],
          "why": "通过长方形，把地面上的水平距离 $ED$ 和手高 $BE$ 转化到直角三角形和 $AD$ 边上。"
        },
        {
          "title": "（1）② 求风筝离地面的垂直高度 $AD$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$AB=25$ 米，$BC=15$ 米",
            "$AC=\\sqrt{AB^2-BC^2}=\\sqrt{25^2-15^2}=\\sqrt{625-225}=\\sqrt{400}=20$（米）（勾股定理）",
            "$\\therefore AD=AC+CD=20+1.7=21.7$（米）",
            "答：风筝离地面的垂直高度 $AD$ 为 $21.7$ 米。"
          ],
          "why": "$AC$ 只是风筝比手高出的部分，离地面的总高度必须加上手离地面的高度 $CD$。"
        },
        {
          "title": "（2）求应往回收的风筝线长度",
          "work": [
            "设风筝沿 $AD$ 方向下降 $12$ 米后到达点 $A'$（图中红色点 $A'$，蓝色虚线 $AA'=12$ 米）",
            "则 $A'C=AC-12=20-12=8$（米）",
            "$\\because ED$ 的长度保持不变，$\\therefore BC=ED=15$ 米不变",
            "在 $\\mathrm{Rt}\\triangle A'BC$（图中橙色阴影三角形）中，$\\angle A'CB=90^\\circ$",
            "$A'B=\\sqrt{A'C^2+BC^2}=\\sqrt{8^2+15^2}=\\sqrt{64+225}=\\sqrt{289}=17$（米）（勾股定理，图中红色虚线）",
            "$\\therefore$ 应该往回收的风筝线长度为 $AB-A'B=25-17=8$（米）",
            "答：小明同学手中的风筝线应该往回收 $8$ 米。"
          ],
          "why": "风筝下降 $12$ 米不等于线也收 $12$ 米，因为风筝线是斜边，必须重新用勾股定理算出新斜边再相减。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$AB-A'B=25-17=8$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 403.41\"><polygon points=\"70.94,323.08 272.12,323.08 272.12,215.79\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"46.8\" y1=\"345.88\" x2=\"315.04\" y2=\"345.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70.94\" y1=\"323.08\" x2=\"70.94\" y2=\"345.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272.12\" y1=\"54.85\" x2=\"272.12\" y2=\"345.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70.94\" y1=\"323.08\" x2=\"272.12\" y2=\"323.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272.12\" y1=\"54.85\" x2=\"70.94\" y2=\"323.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272.12\" y1=\"215.79\" x2=\"70.94\" y2=\"323.08\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272.12\" y1=\"54.85\" x2=\"272.12\" y2=\"215.79\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"263.12,323.08 263.12,314.08 272.12,314.08\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"263.12,345.88 263.12,336.88 272.12,336.88\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"79.94,345.88 79.94,336.88 70.94,336.88\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"272.12\" cy=\"54.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"279.12\" y=\"58.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"272.12\" cy=\"215.79\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"280.12\" y=\"219.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><circle cx=\"70.94\" cy=\"323.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"54.94\" y=\"319.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"272.12\" cy=\"323.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"280.12\" y=\"321.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"272.12\" cy=\"345.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"268.12\" y=\"363.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"70.94\" cy=\"345.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"65.94\" y=\"363.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"157.53\" y=\"362.88\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">15 m</text><text x=\"34.94\" y=\"338.48\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">1.7 m</text><text x=\"130.09\" y=\"165.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">25 m</text><text x=\"280.12\" y=\"139.32\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">12 m</text><text x=\"280.12\" y=\"273.44\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">8 m</text><text x=\"158.92\" y=\"251.73\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">17 m</text></svg>",
          "caption": "第（2）问：风筝沿 $AD$ 下降 $12$ 米到 $A'$ 后，在 $\\mathrm{Rt}\\triangle A'BC$ 中求新线长 $A'B$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "风筝下降的距离 $AA'=12\\text{ m}$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "下降后的风筝线 $A'B=17\\text{ m}$ 及 $A'C=8\\text{ m}$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "用来算新线长的 $\\mathrm{Rt}\\triangle A'BC$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问算出 $AC=20$ 米就直接当成 $AD$，漏加上手离地面的高度 $1.7$ 米。",
        "第（2）问误以为风筝下降 $12$ 米，线就往回收 $12$ 米，或者算出 $A'B=17$ 米后忘记用 $25-17$ 求回收的长度。"
      ],
      "summary": "测高与高度变化问题：先借长方形把底面距离和人高搬进直角三角形，再抓住不变边两次用勾股定理，最后看清问的是新线长还是收线长度。"
    },
    "23": {
      "answer": "（1）$2$；（2）图见图解（以 $(0,-2)$ 为顶点、关于 $y$ 轴对称的“V”形折线）；（3）① $0$，$-2$；② $(2\\sqrt{2}-1)$ 秒",
      "knowledge": [
        {
          "name": "描点法画函数图象",
          "content": "画未知函数图象分三步：列表（代入 $x$ 算出 $y$）、描点（在坐标系中标出各对应点）、连线（按横坐标从小到大顺次连接）。"
        },
        {
          "name": "绝对值的非负性与函数最小值",
          "content": "对于任何实数 $x$，都有 $|x|\\ge 0$，且当 $x=0$ 时 $|x|=0$。因此 $y=|x|-2$ 在 $x=0$ 时取得最小值 $-2$，图象呈关于 $y$ 轴对称的“V”形。"
        },
        {
          "name": "坐标系中动点与线段长度计算",
          "content": "$y$ 轴上两点之间的距离等于上方点纵坐标减去下方点纵坐标；斜线段长度可借助坐标轴构成直角三角形用勾股定理求。"
        }
      ],
      "keys": [
        {
          "q": "函数 $y=|x|-2$",
          "m": "把任意 $x$ 取绝对值再减 $2$ 就得 $y$；当 $x\\ge 0$ 时 $y=x-2$，当 $x<0$ 时 $y=-x-2$，是两条射线组成的“V”形折线。",
          "at": [
            [
              1,
              "把 $x=4$ 代入 $y=|x|-2$"
            ],
            [
              2,
              "函数 $y=|x|-2$ 的图象"
            ]
          ]
        },
        {
          "q": "表中 $x=4$ 时对应 $y=a$，其余 $8$ 组对应值依次为 $(-4,2)$ 到 $(3,1)$",
          "src": "题干表格",
          "m": "代入 $x=4$ 得 $a$，再用全部 $9$ 个点描点连线。",
          "at": [
            [
              1,
              "把 $x=4$ 代入 $y=|x|-2$"
            ],
            [
              2,
              "依次描出表中 $9$ 个点"
            ]
          ]
        },
        {
          "q": "$A(0,-2)$，$B(2,0)$",
          "m": "点 $A$ 在 $y$ 轴负半轴（$OA=2$），点 $B$ 在 $x$ 轴正半轴（$OB=2$），用勾股定理求 $AB$。",
          "at": [
            [
              4,
              "$\\therefore OA=2$，$OB=2$"
            ]
          ]
        },
        {
          "q": "以每秒 $2$ 个单位长度的速度，从原点出发沿 $y$ 轴正方向运动",
          "m": "设用时 $t$ 秒（$t>0$），则 $OP=2t$，点 $P$ 在 $y$ 轴正半轴上，坐标为 $(0,2t)$。",
          "at": [
            [
              4,
              "设运动用时为 $t$ 秒（$t>0$），则 $OP=2t$"
            ]
          ]
        },
        {
          "q": "$PA=2AB$",
          "m": "把 $PA$ 用 $t$ 表示出来，代入 $PA=2AB$ 列一元一次方程求 $t$。",
          "at": [
            [
              4,
              "令 $PA=2AB$，得 $2t+2=4\\sqrt{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y$ 的值最小",
          "m": "从图象最低点读出对应的 $x$ 和最小 $y$ 值。"
        },
        {
          "goal": true,
          "q": "此时用时多少秒",
          "m": "解方程求出 $t$，结果保留最简二次根式并带单位。"
        }
      ],
      "idea": "第（1）（2）问代入求 $a$ 后按表格描点连出“V”形折线；第（3）问①从最低点 $(0,-2)$ 读出最小值；②先用勾股定理求 $AB=2\\sqrt{2}$，再用 $PA=OP+OA=2t+2$ 列出方程解出 $t$。",
      "steps": [
        {
          "title": "（1）代入求 $a$ 的值",
          "work": [
            "把 $x=4$ 代入 $y=|x|-2$，得 $a=|4|-2=4-2=2$"
          ],
          "why": "表格中 $a$ 是 $x=4$ 对应的函数值，直接代入表达式即可。"
        },
        {
          "title": "（2）描点并画出函数图象",
          "work": [
            "在平面直角坐标系中依次描出表中 $9$ 个点：$(-4,2)$、$(-3,1)$、$(-2,0)$、$(-1,-1)$、$(0,-2)$、$(1,-1)$、$(2,0)$、$(3,1)$、$(4,2)$",
            "按 $x$ 从小到大的顺序，分别以 $(0,-2)$ 为端点向左上、右上用直尺连成两条射线，即得函数 $y=|x|-2$ 的图象（图中蓝色实线“V”形折线）"
          ],
          "why": "当 $x\\ge 0$ 时 $y=x-2$、当 $x\\le 0$ 时 $y=-x-2$，左右两边都是一次函数的射线，在 $(0,-2)$ 处对接成“V”形。"
        },
        {
          "title": "（3）① 观察图象求最小值",
          "work": [
            "由函数图象可知，最低点是 $(0,-2)$",
            "$\\therefore$ 当 $x=0$ 时，$y$ 的值最小，最小值为 $-2$（也可由 $|x|\\ge 0$ 得 $|x|-2\\ge -2$ 验证）"
          ],
          "why": "图象最低的那个点，横坐标就是取最小值时的 $x$，纵坐标就是最小值。"
        },
        {
          "title": "（3）② 列方程求动点运动时间",
          "work": [
            "$\\because A(0,-2)$，$B(2,0)$，$\\therefore OA=2$，$OB=2$",
            "在 $\\mathrm{Rt}\\triangle AOB$（图中橙色阴影三角形）中，$\\angle AOB=90^\\circ$",
            "$AB=\\sqrt{OA^2+OB^2}=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$（勾股定理，图中红色虚线 $AB$）",
            "$\\therefore 2AB=2\\times 2\\sqrt{2}=4\\sqrt{2}$",
            "设运动用时为 $t$ 秒（$t>0$），则 $OP=2t$，点 $P$ 在 $y$ 轴正半轴上（图中红色点 $P$）",
            "$\\because$ 点 $P$ 在原点上方，点 $A(0,-2)$ 在原点下方",
            "$\\therefore PA=OP+OA=2t+2$（图中红色虚线 $PA$）",
            "令 $PA=2AB$，得 $2t+2=4\\sqrt{2}$",
            "$2t=4\\sqrt{2}-2$（移项）",
            "$t=2\\sqrt{2}-1$（两边都除以 $2$）",
            "答：此时用时 $(2\\sqrt{2}-1)$ 秒。"
          ],
          "why": "点 $P$ 在原点上方、点 $A$ 在原点下方，两段 $OP$ 和 $OA$ 接在一起才是 $PA$，不要漏加 $OA=2$。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$t=2\\sqrt{2}-1$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 340.38\"><line x1=\"30.96\" y1=\"309.42\" x2=\"30.96\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"65.77\" y1=\"309.42\" x2=\"65.77\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"100.58\" y1=\"309.42\" x2=\"100.58\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"135.38\" y1=\"309.42\" x2=\"135.38\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"170.19\" y1=\"309.42\" x2=\"170.19\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"239.81\" y1=\"309.42\" x2=\"239.81\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"274.62\" y1=\"309.42\" x2=\"274.62\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"309.42\" y1=\"309.42\" x2=\"309.42\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"344.23\" y1=\"309.42\" x2=\"344.23\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"379.04\" y1=\"309.42\" x2=\"379.04\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"309.42\" x2=\"379.04\" y2=\"309.42\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"274.62\" x2=\"379.04\" y2=\"274.62\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"239.81\" x2=\"379.04\" y2=\"239.81\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"170.19\" x2=\"379.04\" y2=\"170.19\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"135.38\" x2=\"379.04\" y2=\"135.38\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"100.58\" x2=\"379.04\" y2=\"100.58\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"65.77\" x2=\"379.04\" y2=\"65.77\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"30.96\" y1=\"30.96\" x2=\"379.04\" y2=\"30.96\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><polygon points=\"205,205 205,274.62 274.62,205\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"205\" x2=\"386\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"205\" y1=\"316.38\" x2=\"205\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,205 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M205,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"65.77\" y1=\"202\" x2=\"65.77\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"100.58\" y1=\"202\" x2=\"100.58\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"135.38\" y1=\"202\" x2=\"135.38\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"170.19\" y1=\"202\" x2=\"170.19\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"239.81\" y1=\"202\" x2=\"239.81\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"274.62\" y1=\"202\" x2=\"274.62\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"309.42\" y1=\"202\" x2=\"309.42\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"344.23\" y1=\"202\" x2=\"344.23\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202\" y1=\"274.62\" x2=\"208\" y2=\"274.62\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202\" y1=\"239.81\" x2=\"208\" y2=\"239.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202\" y1=\"170.19\" x2=\"208\" y2=\"170.19\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202\" y1=\"135.38\" x2=\"208\" y2=\"135.38\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202\" y1=\"100.58\" x2=\"208\" y2=\"100.58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202\" y1=\"65.77\" x2=\"208\" y2=\"65.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"48.37,117.98 205,274.62 361.63,117.98\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"77.71\" x2=\"205\" y2=\"274.62\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"274.62\" x2=\"274.62\" y2=\"205\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"382\" y=\"223\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"213\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"191\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"60.77\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"95.58\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"121.38\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"165.19\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"234.81\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"277\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"304.42\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"339.23\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"184\" y=\"285\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"187\" y=\"243.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"187\" y=\"174.19\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"187\" y=\"139.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"187\" y=\"104.58\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"187\" y=\"69.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><circle cx=\"65.77\" cy=\"135.38\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"100.58\" cy=\"170.19\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"135.38\" cy=\"205\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"170.19\" cy=\"239.81\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"205\" cy=\"274.62\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"239.81\" cy=\"239.81\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"274.62\" cy=\"205\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"309.42\" cy=\"170.19\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"344.23\" cy=\"135.38\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"205\" cy=\"274.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"213\" y=\"288.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A</text><circle cx=\"274.62\" cy=\"205\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"262.62\" y=\"196\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B</text><circle cx=\"205\" cy=\"77.71\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"213\" y=\"81.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"308.38\" y=\"112.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">y = |x| − 2</text></svg>",
          "caption": "函数 $y=|x|-2$ 的“V”形图象及动点 $P$ 满足 $PA=2AB$ 时的位置",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "描点连线得到的函数 $y=|x|-2$ 的图象"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "线段 $AB$ 与 $PA$ 及点 $A$、$B$、$P$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "用来求 $AB$ 长的 $\\mathrm{Rt}\\triangle AOB$"
            }
          ]
        }
      ],
      "check": "把 $t=2\\sqrt{2}-1$ 代回检验：$OP=2(2\\sqrt{2}-1)=4\\sqrt{2}-2$，$PA=OP+OA=(4\\sqrt{2}-2)+2=4\\sqrt{2}=2\\times 2\\sqrt{2}=2AB$，正确。",
      "pitfalls": [
        "第（2）问只把表格里的 $9$ 个点连成线段，忘记向两端延伸成射线（自变量 $x$ 可以取任意实数）。",
        "第（3）问②错把 $PA$ 当成 $OP=2t$，忘记加上 $OA=2$，会错算出 $t=2\\sqrt{2}$。"
      ],
      "summary": "新函数探究题：照表描点连线看最低点；动点问题把动点移动的路程用 $vt$ 表示，再看清两点在原点的同侧还是异侧求距离。"
    },
    "24": {
      "answer": "（1）$\\sqrt{3}-\\sqrt{2}$，$\\sqrt{6}+\\sqrt{5}$；（2）① $<$，$<$；② $<$；（3）$1$",
      "knowledge": [
        {
          "name": "分母有理化（利用平方差公式）",
          "content": "利用 $(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b})=a-b$，给分子、分母同时乘分母的有理化因式，可以把分母中的根号消去。"
        },
        {
          "name": "分子有理化与倒数比大小",
          "content": "比较 $\\sqrt{n+1}-\\sqrt{n}$ 这类差的大小时，把差式看成分母为 $1$ 的分数形式，分子、分母同乘 $\\sqrt{n+1}+\\sqrt{n}$，化成 $\\dfrac{1}{\\sqrt{n+1}+\\sqrt{n}}$；分子同为正数 $1$ 时，分母越大，分数越小。"
        }
      ],
      "keys": [
        {
          "q": "利用有理化因式可以化去分母中的根号",
          "m": "$\\sqrt{a}+\\sqrt{b}$ 与 $\\sqrt{a}-\\sqrt{b}$ 互为有理化因式，分子、分母同乘分母的有理化因式即可化简。",
          "at": [
            [
              1,
              "分子、分母同乘 $\\sqrt{3}-\\sqrt{2}$"
            ],
            [
              2,
              "先分母有理化"
            ]
          ]
        },
        {
          "q": "$\\sqrt{2025}-\\sqrt{2024}$",
          "m": "两个大数的根号相减不好直接估算，倒过来用分子有理化化成 $\\dfrac{1}{\\sqrt{2025}+\\sqrt{2024}}$ 再比大小。",
          "at": [
            [
              3,
              "$\\therefore \\sqrt{2025}-\\sqrt{2024}<\\sqrt{2024}-\\sqrt{2023}$"
            ]
          ]
        },
        {
          "q": "$\\sqrt{2025+x}+\\sqrt{2023+x}=2$",
          "m": "已知和式的值，要求差式的值，把和式与差式相乘正好能用平方差公式消去 $x$。",
          "at": [
            [
              4,
              "把 $\\sqrt{2025+x}+\\sqrt{2023+x}=2$ 代入"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\sqrt{2025+x}-\\sqrt{2023+x}$ 的值",
          "m": "不必先解出 $x$，直接用平方差公式整体求差式的值。"
        }
      ],
      "idea": "第（1）问用平方差公式做分母有理化；第（2）问①先比和再把分式化简套用前一个结论，②反过来做分子有理化比正分母大小；第（3）问把已知和式与所求差式相乘，用平方差公式消去 $x$ 直接算出结果。",
      "steps": [
        {
          "title": "（1）分母有理化",
          "work": [
            "$\\dfrac{1}{\\sqrt{3}+\\sqrt{2}}=\\dfrac{\\sqrt{3}-\\sqrt{2}}{(\\sqrt{3}+\\sqrt{2})(\\sqrt{3}-\\sqrt{2})}$（分子、分母同乘 $\\sqrt{3}-\\sqrt{2}$）",
            "$=\\dfrac{\\sqrt{3}-\\sqrt{2}}{(\\sqrt{3})^2-(\\sqrt{2})^2}$（平方差公式）",
            "$=\\dfrac{\\sqrt{3}-\\sqrt{2}}{3-2}=\\sqrt{3}-\\sqrt{2}$",
            "$\\dfrac{1}{\\sqrt{6}-\\sqrt{5}}=\\dfrac{\\sqrt{6}+\\sqrt{5}}{(\\sqrt{6}-\\sqrt{5})(\\sqrt{6}+\\sqrt{5})}$（分子、分母同乘 $\\sqrt{6}+\\sqrt{5}$）",
            "$=\\dfrac{\\sqrt{6}+\\sqrt{5}}{6-5}=\\sqrt{6}+\\sqrt{5}$（平方差公式）"
          ],
          "why": "和式乘差式、差式乘和式，分母套平方差公式正好等于 $1$，根号立刻消失。"
        },
        {
          "title": "（2）① 比较两组数的大小",
          "work": [
            "$\\because 2=\\sqrt{4}$，且被开方数 $2<4$，$\\therefore \\sqrt{2}<\\sqrt{4}=2$（被开方数越小，算术平方根越小）",
            "两边同时加 $\\sqrt{3}$，得 $\\sqrt{3}+\\sqrt{2}<2+\\sqrt{3}$",
            "对第二组数先分母有理化：",
            "$\\dfrac{1}{\\sqrt{3}-\\sqrt{2}}=\\dfrac{\\sqrt{3}+\\sqrt{2}}{(\\sqrt{3}-\\sqrt{2})(\\sqrt{3}+\\sqrt{2})}=\\dfrac{\\sqrt{3}+\\sqrt{2}}{3-2}=\\sqrt{3}+\\sqrt{2}$",
            "$\\dfrac{1}{2-\\sqrt{3}}=\\dfrac{2+\\sqrt{3}}{(2-\\sqrt{3})(2+\\sqrt{3})}=\\dfrac{2+\\sqrt{3}}{4-3}=2+\\sqrt{3}$",
            "$\\because \\sqrt{3}+\\sqrt{2}<2+\\sqrt{3}$，$\\therefore \\dfrac{1}{\\sqrt{3}-\\sqrt{2}}<\\dfrac{1}{2-\\sqrt{3}}$"
          ],
          "why": "第二组两个带根号的分数分母有理化后，正好就是第一组刚比完大小的两个数，前后是连在一起的。"
        },
        {
          "title": "（2）② 用分子有理化比较大小",
          "work": [
            "$\\sqrt{2025}-\\sqrt{2024}=\\dfrac{(\\sqrt{2025}-\\sqrt{2024})(\\sqrt{2025}+\\sqrt{2024})}{\\sqrt{2025}+\\sqrt{2024}}=\\dfrac{2025-2024}{\\sqrt{2025}+\\sqrt{2024}}=\\dfrac{1}{\\sqrt{2025}+\\sqrt{2024}}$（分子、分母同乘有理化因式）",
            "$\\sqrt{2024}-\\sqrt{2023}=\\dfrac{(\\sqrt{2024}-\\sqrt{2023})(\\sqrt{2024}+\\sqrt{2023})}{\\sqrt{2024}+\\sqrt{2023}}=\\dfrac{2024-2023}{\\sqrt{2024}+\\sqrt{2023}}=\\dfrac{1}{\\sqrt{2024}+\\sqrt{2023}}$",
            "$\\because 2025>2023$，$\\therefore \\sqrt{2025}>\\sqrt{2023}$（被开方数越大，算术平方根越大）",
            "$\\therefore \\sqrt{2025}+\\sqrt{2024}>\\sqrt{2024}+\\sqrt{2023}>0$",
            "$\\therefore \\dfrac{1}{\\sqrt{2025}+\\sqrt{2024}}<\\dfrac{1}{\\sqrt{2024}+\\sqrt{2023}}$（分子都是正数 $1$，分母越大分数值越小）",
            "$\\therefore \\sqrt{2025}-\\sqrt{2024}<\\sqrt{2024}-\\sqrt{2023}$"
          ],
          "why": "直接相减没法比，乘有理化因式把“差”变成“分母是和的分数”，加号两边越大分母越大、分数反而越小。"
        },
        {
          "title": "（3）整体相乘求差式的值",
          "work": [
            "把已知式与所求式相乘：",
            "$(\\sqrt{2025+x}+\\sqrt{2023+x})(\\sqrt{2025+x}-\\sqrt{2023+x})$",
            "$=(\\sqrt{2025+x})^2-(\\sqrt{2023+x})^2$（平方差公式）",
            "$=(2025+x)-(2023+x)$（二次根式的性质 $(\\sqrt{a})^2=a$）",
            "$=2025+x-2023-x=2$（去括号、合并同类项）",
            "把 $\\sqrt{2025+x}+\\sqrt{2023+x}=2$ 代入，得 $2(\\sqrt{2025+x}-\\sqrt{2023+x})=2$",
            "$\\therefore \\sqrt{2025+x}-\\sqrt{2023+x}=1$（两边都除以 $2$）"
          ],
          "why": "两个根号里面的数只差 $2$，而且两个式子互为有理化因式，直接相乘就能把未知数 $x$ 彻底消掉，不用费力去求 $x$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore \\sqrt{2025+x}-\\sqrt{2023+x}=1$"
      ],
      "check": "第（3）问也可以顺手算出 $x$ 来检验：由和为 $2$、差为 $1$ 得 $\\sqrt{2025+x}=\\dfrac{3}{2}$、$\\sqrt{2023+x}=\\dfrac{1}{2}$，平方后 $2025+x=\\dfrac{9}{4}$ 且 $2023+x=\\dfrac{1}{4}$，解出同一个 $x=-2022.75$，确实存在且成立。",
      "pitfalls": [
        "第（2）问②觉得 $2025$ 比 $2024$ 大，就直接错填 $>$，没有意识到相减之后变成倒数，分母越大反而越小。",
        "第（3）问去括号 $(2025+x)-(2023+x)$ 时忘记把后面的 $+x$ 变号成 $-x$，导致 $x$ 消不掉。"
      ],
      "summary": "含 $\\sqrt{A}\\pm\\sqrt{B}$ 的化简、比大小与求值：紧紧抓住互为有理化因式相乘等于 $A-B$ 这一工具，能化简分母、转化差式也能整体消元。"
    },
    "25": {
      "answer": "（1）$k=2$，$m=4$；（2）$(0,4)$ 或 $(0,-4)$；（3）$\\left(\\dfrac{8\\sqrt{5}}{5},\\dfrac{16\\sqrt{5}}{5}\\right)$ 或 $\\left(-\\dfrac{8\\sqrt{5}}{5},-\\dfrac{16\\sqrt{5}}{5}\\right)$",
      "knowledge": [
        {
          "name": "两直线交点坐标与函数解析式的关系",
          "content": "两直线的交点同时在两条直线上，把交点坐标代入任意一条直线的解析式，等式都成立。先代入不含未知系数的直线求交点，再代入另一条求系数。"
        },
        {
          "name": "坐标系中以坐标轴上的线段为底求三角形面积",
          "content": "三角形的一条边在 $y$ 轴上时，这条边作为底，对应的高就是第三个顶点横坐标的绝对值。已知三角形面积反求坐标轴上动点位置时，通常在原点上下（或左右）各有一个解。"
        },
        {
          "name": "等腰三角形的定义与勾股定理求坐标",
          "content": "以 $AN$ 为底的等腰 $\\triangle OAN$，两条腰是 $OA$ 和 $ON$，必须满足 $ON=OA$（且三点不共线）。用动点横坐标 $n$ 表示出动点坐标，再向坐标轴作垂线，用勾股定理列方程求 $n$。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y=-2x+8$ 与 $y$ 轴、$x$ 轴分别交于 $A$，$B$ 两点",
          "m": "令 $x=0$ 得 $A(0,8)$，即 $OA=8$，$OA=8$ 是第（2）（3）问共用的关键长度。",
          "at": [
            [
              2,
              "令 $x=0$，得 $y=8$，$\\therefore A(0,8)$，$OA=8$"
            ],
            [
              4,
              "$\\therefore ON=OA=8$"
            ]
          ]
        },
        {
          "q": "与直线 $y=kx\\ (k\\ne 0)$ 交于点 $C(2,m)$",
          "m": "先把 $C(2,m)$ 代入 $y=-2x+8$ 求 $m$，再代入 $y=kx$ 求 $k$。",
          "at": [
            [
              1,
              "把 $C(2,m)$ 代入 $y=-2x+8$"
            ],
            [
              1,
              "把 $C(2,4)$ 代入 $y=kx$"
            ]
          ]
        },
        {
          "q": "点 $P$ 在 $y$ 轴上，且 $S_{\\triangle OCP}=\\frac{1}{2}S_{\\triangle OCA}$",
          "m": "点 $P$ 在 $y$ 轴上，$OP$ 和 $OA$ 都在 $y$ 轴上且高相同，算出 $OP=4$ 后要注意 $y$ 轴正、负半轴有两个点。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle OCP}=\\dfrac{1}{2}S_{\\triangle OCA}$"
            ],
            [
              2,
              "点 $P$ 在 $y$ 轴正半轴或负半轴上"
            ]
          ]
        },
        {
          "q": "过点 $M$ 作直线 $MN\\parallel y$ 轴，直线 $MN$ 与直线 $y=kx$ 交于点 $N$",
          "m": "平行于 $y$ 轴的直线上所有点横坐标相同，所以点 $N$ 的横坐标也是 $n$，又在 $y=2x$ 上，得 $N(n,2n)$。",
          "at": [
            [
              3,
              "$\\therefore$ 点 $N$ 的横坐标与点 $M$ 相同，也是 $n$"
            ]
          ]
        },
        {
          "q": "$\\triangle OAN$ 是以 $AN$ 为底的等腰三角形",
          "m": "看清“以 $AN$ 为底”，只说明 $ON=OA$，不要多算其他情况，但也不要漏掉 $n$ 取负数的那一支。",
          "at": [
            [
              4,
              "$\\because \\triangle OAN$ 是以 $AN$ 为底的等腰三角形"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求点 $P$ 的坐标",
          "m": "写出 $y$ 轴正、负半轴上的两个坐标。"
        },
        {
          "goal": true,
          "q": "直接写出点 $N$ 的坐标",
          "m": "求出 $n$ 的正、负两个值后分别写出对应点 $N$ 的坐标。"
        }
      ],
      "idea": "第（1）问依次把点 $C$ 代入两条直线求 $m$ 和 $k$；第（2）问先求 $A(0,8)$ 与 $S_{\\triangle OCA}$，再由 $S_{\\triangle OCP}$ 算出 $OP=4$，分原点上、下写出两点；第（3）问表示出 $N(n,2n)$，向 $x$ 轴作垂线，由 $ON=OA=8$ 列勾股方程求出正、负两个 $n$。",
      "steps": [
        {
          "title": "（1）求 $m$ 和 $k$ 的值",
          "work": [
            "$\\because$ 点 $C(2,m)$ 在直线 $y=-2x+8$ 上",
            "$\\therefore$ 把 $C(2,m)$ 代入 $y=-2x+8$，得 $m=-2\\times 2+8=-4+8=4$",
            "$\\therefore C(2,4)$",
            "$\\because$ 点 $C(2,4)$ 在直线 $y=kx$ 上",
            "$\\therefore$ 把 $C(2,4)$ 代入 $y=kx$，得 $2k=4$",
            "$k=2$（两边都除以 $2$）",
            "$\\therefore k=2$，$m=4$"
          ],
          "why": "直线 $y=-2x+8$ 是完全已知的，先代入 $y=-2x+8$ 求出点 $C$ 的完整坐标，再代入 $y=kx$ 求 $k$。"
        },
        {
          "title": "（2）用面积求 $OP$ 的长及点 $P$ 的坐标",
          "work": [
            "在 $y=-2x+8$ 中，令 $x=0$，得 $y=8$，$\\therefore A(0,8)$，$OA=8$",
            "点 $C(2,4)$ 到 $y$ 轴的距离等于点 $C$ 横坐标的绝对值，即 $2$（第一幅图中过点 $C$ 向 $y$ 轴所作垂线段，即红色虚线的长）",
            "$\\therefore S_{\\triangle OCA}=\\dfrac{1}{2}\\times OA\\times 2=\\dfrac{1}{2}\\times 8\\times 2=8$（三角形面积公式）",
            "$\\because S_{\\triangle OCP}=\\dfrac{1}{2}S_{\\triangle OCA}$",
            "$\\therefore S_{\\triangle OCP}=\\dfrac{1}{2}\\times 8=4$",
            "点 $P$ 在 $y$ 轴上，$\\triangle OCP$ 以 $OP$ 为底时，高也是点 $C$ 到 $y$ 轴的距离 $2$",
            "$\\therefore \\dfrac{1}{2}\\times OP\\times 2=4$（三角形面积公式）",
            "$OP=4$（化简左边系数）",
            "$\\because$ 点 $P$ 在 $y$ 轴正半轴或负半轴上（第一幅图中红色点 $P_1$ 和蓝色点 $P_2$）",
            "$\\therefore$ 点 $P$ 的坐标为 $(0,4)$ 或 $(0,-4)$"
          ],
          "why": "$\\triangle OCP$ 和 $\\triangle OCA$ 的底都在 $y$ 轴上，高都是点 $C$ 到 $y$ 轴的距离；只知道 $OP=4$，必须同时考虑原点上方和下方两个位置。"
        },
        {
          "title": "（3）用 $n$ 表示点 $N$ 的坐标",
          "work": [
            "$\\because$ 点 $M$ 的横坐标为 $n$，直线 $MN\\parallel y$ 轴，且交直线 $y=2x$ 于点 $N$",
            "$\\therefore$ 点 $N$ 的横坐标与点 $M$ 相同，也是 $n$（平行于 $y$ 轴的直线上各点横坐标相等）",
            "把 $x=n$ 代入 $y=2x$，得纵坐标为 $2n$",
            "$\\therefore$ 点 $N$ 的坐标为 $(n,2n)$"
          ],
          "why": "题目只告诉了点 $M$ 的横坐标 $n$，通过 $MN\\parallel y$ 轴就能把横坐标 $n$ 传给点 $N$。"
        },
        {
          "title": "（3）由 $ON=OA$ 用勾股定理求点 $N$ 的坐标",
          "work": [
            "$\\because \\triangle OAN$ 是以 $AN$ 为底的等腰三角形",
            "$\\therefore ON=OA=8$（等腰三角形的两腰相等，第二幅图中橙色双刻度标出 $OA=ON_1=ON_2=8$），且点 $N$ 不在 $y$ 轴上（$n\\ne 0$）",
            "过点 $N$ 作 $NH\\perp x$ 轴于点 $H$（第二幅图中蓝色虚线 $N_1H_1$、$N_2H_2$），则 $OH=|n|$，$NH=|2n|$",
            "在 $\\mathrm{Rt}\\triangle OHN$ 中，$\\angle OHN=90^\\circ$",
            "$OH^2+NH^2=ON^2$（勾股定理）",
            "$n^2+(2n)^2=8^2$（$|n|^2=n^2$，$|2n|^2=4n^2$）",
            "$n^2+4n^2=64$",
            "$5n^2=64$（合并同类项）",
            "$n^2=\\dfrac{64}{5}$（两边都除以 $5$）",
            "$n=\\pm\\sqrt{\\dfrac{64}{5}}=\\pm\\dfrac{8}{\\sqrt{5}}=\\pm\\dfrac{8\\sqrt{5}}{5}$（分母有理化）",
            "当 $n=\\dfrac{8\\sqrt{5}}{5}$ 时，$2n=\\dfrac{16\\sqrt{5}}{5}$，得 $N_1\\left(\\dfrac{8\\sqrt{5}}{5},\\dfrac{16\\sqrt{5}}{5}\\right)$（第二幅图中红色三角形顶点 $N_1$）",
            "当 $n=-\\dfrac{8\\sqrt{5}}{5}$ 时，$2n=-\\dfrac{16\\sqrt{5}}{5}$，得 $N_2\\left(-\\dfrac{8\\sqrt{5}}{5},-\\dfrac{16\\sqrt{5}}{5}\\right)$（第二幅图中绿色三角形顶点 $N_2$）",
            "$\\therefore$ 点 $N$ 的坐标为 $\\left(\\dfrac{8\\sqrt{5}}{5},\\dfrac{16\\sqrt{5}}{5}\\right)$ 或 $\\left(-\\dfrac{8\\sqrt{5}}{5},-\\dfrac{16\\sqrt{5}}{5}\\right)$"
          ],
          "why": "直线 $y=2x$ 同时经过第一象限和第三象限，原点两侧各有一个到原点距离等于 $8$ 的点，开平方时正负两支都要保留。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore$ 点 $N$ 的坐标为 $\\left(\\dfrac{8\\sqrt{5}}{5},\\dfrac{16\\sqrt{5}}{5}\\right)$ 或 $\\left(-\\dfrac{8\\sqrt{5}}{5},-\\dfrac{16\\sqrt{5}}{5}\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 465.13\"><polygon points=\"151.69,293.57 208.44,180.07 151.69,180.07\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"151.69,293.57 208.44,180.07 151.69,407.08\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"293.57\" x2=\"356\" y2=\"293.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"151.69\" y1=\"441.13\" x2=\"151.69\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M356,293.57 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M151.69,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"134.67\" y1=\"32.51\" x2=\"282.22\" y2=\"327.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100.62\" y1=\"395.73\" x2=\"276.55\" y2=\"43.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.44\" y1=\"180.07\" x2=\"151.69\" y2=\"180.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.44\" y1=\"180.07\" x2=\"151.69\" y2=\"407.08\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"352\" y=\"311.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"159.69\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"134.69\" y=\"287.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><polyline points=\"151.69,189.07 160.69,189.07 160.69,180.07\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"151.69\" cy=\"66.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.69\" y=\"70.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"265.2\" cy=\"293.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"273.2\" y=\"287.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"208.44\" cy=\"180.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"220\" y=\"185\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"151.69\" cy=\"180.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"127.69\" y=\"185.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"151.69\" cy=\"407.08\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"127.69\" y=\"412.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"177.07\" y=\"172.07\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"136.69\" y=\"127.32\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">4</text><text x=\"136.69\" y=\"240.82\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">4</text><text x=\"136.69\" y=\"354.32\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">4</text></svg>",
          "caption": "第（2）问：以 $OP$ 为底、点 $C$ 到 $y$ 轴的距离 $2$ 为高，得 $P_1(0,4)$ 与 $P_2(0,-4)$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "上方解 $\\triangle OCP_1$ 与高 $CP_1=2$（$P_1(0,4)$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "下方解 $\\triangle OCP_2$ 与连线 $CP_2$（$P_2(0,-4)$）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 472.55\"><polygon points=\"189.1,250.43 189.1,61.74 273.49,81.66\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"189.1,250.43 189.1,61.74 104.72,419.2\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"250.43\" x2=\"366\" y2=\"250.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"189.1\" y1=\"448.55\" x2=\"189.1\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,250.43 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M189.1,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"174.95\" y1=\"33.43\" x2=\"302.32\" y2=\"288.17\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.76\" y1=\"439.12\" x2=\"295.24\" y2=\"38.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.49\" y1=\"81.66\" x2=\"273.49\" y2=\"250.43\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"104.72\" y1=\"419.2\" x2=\"104.72\" y2=\"250.43\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.1\" y1=\"61.74\" x2=\"273.49\" y2=\"81.66\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.1\" y1=\"61.74\" x2=\"104.72\" y2=\"419.2\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"268.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"197.1\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"196.1\" y=\"266.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><polyline points=\"265.49,250.43 265.49,242.43 273.49,242.43\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"112.72,250.43 112.72,258.43 104.72,258.43\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"184.1\" y1=\"158.08\" x2=\"194.1\" y2=\"158.08\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><line x1=\"184.1\" y1=\"154.08\" x2=\"194.1\" y2=\"154.08\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><line x1=\"225.93\" y1=\"165.6\" x2=\"234.87\" y2=\"170.07\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><line x1=\"227.72\" y1=\"162.02\" x2=\"236.66\" y2=\"166.49\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><line x1=\"152.28\" y1=\"335.26\" x2=\"143.33\" y2=\"330.79\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><line x1=\"150.49\" y1=\"338.84\" x2=\"141.54\" y2=\"334.36\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><circle cx=\"189.1\" cy=\"61.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"172.1\" y=\"65.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"283.45\" cy=\"250.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.45\" y=\"244.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"236.28\" cy=\"156.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"216.28\" y=\"159.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"273.49\" cy=\"230.51\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"280.49\" y=\"223.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"273.49\" cy=\"81.66\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"281.49\" y=\"83.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"273.49\" cy=\"250.43\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"255.49\" y=\"267.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"104.72\" cy=\"419.2\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"112.72\" y=\"425.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"104.72\" cy=\"250.43\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"94.72\" y=\"241.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（3）问：在直线 $y=2x$ 上取 $ON=OA=8$，第一、三象限各有一点 $N_1$、$N_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "第一象限解 $\\triangle OAN_1$ 及底边 $AN_1$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "第三象限解 $\\triangle OAN_2$ 及底边 $AN_2$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "向 $x$ 轴作的垂线 $N_1H_1$（与直线 $AB$ 交于点 $M_1$）、$N_2H_2$（辅助求 $ON$）"
            },
            {
              "color": "#f59e0b",
              "style": "mark",
              "label": "相等的腰 $OA=ON_1=ON_2=8$"
            }
          ]
        }
      ],
      "check": "把点 $N_1\\left(\\dfrac{8\\sqrt{5}}{5},\\dfrac{16\\sqrt{5}}{5}\\right)$ 代回验证到原点的距离：$ON_1^2=\\dfrac{64\\times 5}{25}+\\dfrac{256\\times 5}{25}=\\dfrac{320}{5}=64$，所以 $ON_1=8=OA$；$N_2$ 平方后数值相同，$ON_2=8=OA$，都正确。",
      "pitfalls": [
        "第（2）问漏掉 $y$ 轴负半轴上的点 $P_2(0,-4)$，只写 $(0,4)$。",
        "第（3）问由 $n^2=\\dfrac{64}{5}$ 只取正根，漏掉第三象限里的点 $N_2\\left(-\\dfrac{8\\sqrt{5}}{5},-\\dfrac{16\\sqrt{5}}{5}\\right)$。",
        "第（3）问把 $(2n)^2$ 错算成 $2n^2$，忘记把系数 $2$ 平方，会错列成 $3n^2=64$。"
      ],
      "summary": "一次函数综合动点题：求交点先代已知直线；坐标轴上面积动点不忘上下两解；等腰三角形先定清哪条边是底，再用参数坐标结合勾股定理列方程并保留正负根。"
    }
  }
};
