/* 2023 年 10 月济南市市中区育英中学九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yuying-oct-2023"] = {
  "q": {
    "1": {
      "answer": "A",
      "knowledge": [
        {
          "name": "特殊锐角的三角函数值",
          "content": "记住常见锐角的余弦值：$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$。已知锐角的三角函数值求角的度数时直接对照使用。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle\\alpha$ 为锐角",
          "m": "锐角的度数在 $0^\\circ$ 到 $90^\\circ$ 之间，可以直接排除 $90^\\circ$。",
          "at": [
            [
              1,
              "又 $\\because\\angle\\alpha$ 为锐角"
            ],
            [
              "D",
              "$90^\\circ$ 是直角，不是锐角"
            ]
          ]
        },
        {
          "q": "$\\cos\\alpha=\\frac{\\sqrt{3}}{2}$",
          "m": "看准函数名是余弦 $\\cos$，不是正弦 $\\sin$，对照特殊角余弦值即可。",
          "at": [
            [
              1,
              "$\\because\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle\\alpha=$",
          "m": "求锐角 $\\angle\\alpha$ 的度数。"
        }
      ],
      "idea": "直接对照特殊锐角的余弦值写出 $\\angle\\alpha$ 的度数。",
      "steps": [
        {
          "title": "对照特殊角的余弦值",
          "work": [
            "$\\because\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，且 $\\cos\\alpha=\\dfrac{\\sqrt{3}}{2}$",
            "又 $\\because\\angle\\alpha$ 为锐角",
            "$\\therefore\\angle\\alpha=30^\\circ$（特殊锐角的余弦值与锐角一一对应）"
          ],
          "why": "$\\dfrac{\\sqrt{3}}{2}$ 是常见的特殊三角函数值，直接和特殊角余弦表对照即可。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\angle\\alpha=30^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$30^\\circ$ 是锐角，且 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，不是 $\\dfrac{\\sqrt{3}}{2}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$，而 $\\cos 60^\\circ=\\dfrac{1}{2}$，把余弦当成正弦才会选到 $60^\\circ$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$90^\\circ$ 是直角，不是锐角，而且锐角余弦值 $\\dfrac{\\sqrt{3}}{2}$ 对应的也不是 $90^\\circ$。"
        }
      ],
      "pitfalls": [
        "把 $\\cos\\alpha=\\dfrac{\\sqrt{3}}{2}$ 记成 $\\sin\\alpha=\\dfrac{\\sqrt{3}}{2}$，会错选 C（$60^\\circ$）。"
      ],
      "summary": "已知特殊锐角的三角函数值求角：先看清是 $\\sin$、$\\cos$ 还是 $\\tan$，再对照 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的函数值表。"
    },
    "2": {
      "answer": "B",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b\\ne 0$，$d\\ne 0$），那么 $ad=bc$（交叉相乘积相等）。已知一个分式等式，要找出两个字母之间的倍数关系时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{x}{x-y}=\\frac{1}{2}$",
          "m": "交叉相乘可以去掉分母，先求出 $x$ 和 $y$ 的关系。",
          "at": [
            [
              1,
              "$\\because\\dfrac{x}{x-y}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{x}{y}$ 的值",
          "m": "把 $x$ 换成含 $y$ 的式子，再约去 $y$。"
        }
      ],
      "idea": "先交叉相乘求出 $x$ 与 $y$ 的关系，再代入 $\\dfrac{x}{y}$ 约分。",
      "steps": [
        {
          "title": "交叉相乘，找出 $x$ 与 $y$ 的关系",
          "work": [
            "$\\because\\dfrac{x}{x-y}=\\dfrac{1}{2}$（分母 $x-y\\ne 0$）",
            "$\\therefore 2x=x-y$（比例的基本性质，交叉相乘）",
            "$2x-x=-y$（把右边的 $x$ 移到左边并变号）",
            "$x=-y$（合并同类项）"
          ],
          "why": "要求的式子是 $\\dfrac{x}{y}$，去掉分母把 $x$ 用 $y$ 表示出来就能消去字母。"
        },
        {
          "title": "代入求 $\\dfrac{x}{y}$",
          "work": [
            "若 $y=0$，则由 $x=-y$ 得 $x=0$，此时分母 $x-y=0$，原式无意义，故 $y\\ne 0$",
            "$\\therefore\\dfrac{x}{y}=\\dfrac{-y}{y}=-1$（把 $x=-y$ 代入并约去非零因式 $y$）"
          ],
          "why": "确认分母 $y\\ne 0$ 后，用 $-y$ 替换 $x$ 即可约分得到数值。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\dfrac{x}{y}=\\dfrac{-y}{y}=-1$"
      ],
      "check": "取 $x=1$，$y=-1$，代入原式得 $\\dfrac{1}{1-(-1)}=\\dfrac{1}{2}$，符合条件，此时 $\\dfrac{x}{y}=\\dfrac{1}{-1}=-1$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\dfrac{x}{x-y}$ 直接当成了 $\\dfrac{x}{y}$，漏看了分母里的 $x-$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $x=-y$ 且 $y\\ne 0$，得 $\\dfrac{x}{y}=-1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "移项整理 $2x=x-y$ 时丢掉 $-y$ 前面的负号，错写成 $x=y$，才会得到 $1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把分母里的 $x$ 漏看，错把 $\\dfrac{x}{x-y}=\\dfrac{1}{2}$ 当成 $\\dfrac{x}{-y}=\\dfrac{1}{2}$，才会算出 $-\\dfrac{1}{2}$。"
        }
      ],
      "pitfalls": [
        "移项把 $2x=x-y$ 化成 $x=-y$ 时，容易丢掉 $y$ 前面的负号，错选 C。"
      ],
      "summary": "已知含两个字母的比例式求比值：先交叉相乘化整式，用一个字母表示另一个字母，再代入约分。"
    },
    "3": {
      "answer": "B",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "平行于三角形一边的直线截其他两边，得到的同位角分别相等，从而截得的小三角形与原三角形相似。题目给出三角形内有一条平行线求边长时用。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。列比例式时必须用两个三角形各自的完整边长（例如 $AD$ 与 $AB$ 对应，不能把 $AD$ 与 $DB$ 当成对应边）。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "平行线给出相等的同位角，可以证明 $\\triangle ADE\\sim\\triangle ABC$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AD:DB=3:2$",
          "m": "题目给的是两段之比 $AD:DB$，要先相加得到整条边 $AB$ 的份数，求出 $AD:AB$。",
          "at": [
            [
              2,
              "$\\because AD:DB=3:2$"
            ]
          ]
        },
        {
          "q": "$DE=6\\text{cm}$",
          "m": "$DE$ 与要求的 $BC$ 是对应边，代入比例式就能求出 $BC$。",
          "at": [
            [
              3,
              "$\\dfrac{6}{BC}=\\dfrac{3}{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BC$ 的长",
          "m": "用相似三角形对应边的比列出关于 $BC$ 的比例式。"
        }
      ],
      "idea": "先由 $DE\\parallel BC$ 证 $\\triangle ADE\\sim\\triangle ABC$，再把 $AD:DB=3:2$ 转化为 $AD:AB=3:5$，最后代入比例式求 $BC$。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\sim\\triangle ABC$",
          "work": [
            "$\\because DE\\parallel BC$",
            "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "$DE$ 和 $BC$ 平行，在三角形中形成“A”字形相似结构。"
        },
        {
          "title": "把 $AD:DB$ 转化为相似比 $AD:AB$",
          "work": [
            "$\\because AD:DB=3:2$",
            "设 $AD=3k$，$DB=2k$（$k>0$）",
            "$\\therefore AB=AD+DB=3k+2k=5k$",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{3k}{5k}=\\dfrac{3}{5}$"
          ],
          "why": "$DB$ 是四边形 $DBCE$ 的边，不是 $\\triangle ABC$ 的边；$\\triangle ADE$ 与 $\\triangle ABC$ 的对应边是 $AD$ 和 $AB$。"
        },
        {
          "title": "列比例式求 $BC$",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{DE}{BC}=\\dfrac{AD}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{6}{BC}=\\dfrac{3}{5}$（代入 $DE=6$，$\\dfrac{AD}{AB}=\\dfrac{3}{5}$）",
            "$3BC=30$（交叉相乘）",
            "$BC=10$（$\\text{cm}$，两边都除以 $3$）"
          ],
          "why": "四个量里已知三个，直接交叉相乘就能解出 $BC$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$BC=10$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $AD:AB$ 错算成 $3:4$，列成 $\\dfrac{6}{BC}=\\dfrac{3}{4}$ 才会得到 $8\\text{cm}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "相似比 $\\dfrac{AD}{AB}=\\dfrac{3}{3+2}=\\dfrac{3}{5}$，故 $BC=6\\div\\dfrac{3}{5}=10\\text{cm}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误以为 $D$ 是 $AB$ 中点，把 $DE$ 直接乘 $2$，才会错得 $12\\text{cm}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $DE$ 直接乘比例中的 $3$，没有除以分子 $3$、乘分母 $5$，才会错得 $18\\text{cm}$。"
        }
      ],
      "pitfalls": [
        "直接拿题目给的 $AD:DB=3:2$ 去列比例式 $\\dfrac{DE}{BC}=\\dfrac{AD}{DB}$，忘记 $AB=AD+DB$，会算出错误边长。"
      ],
      "summary": "三角形内平行线求底边：先证小三角形与大三角形相似，再把截得的两段比换算成“上段比全长”代入比例式。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数的图象与增减性",
          "content": "对于反比例函数 $y=\\dfrac{k}{x}$，当 $k<0$ 时，图象位于第二、四象限：第二象限内 $x<0$、$y>0$，第四象限内 $x>0$、$y<0$；并且在每一个象限内，$y$ 随 $x$ 的增大而增大。比较反比例函数上几个点的纵坐标大小时，必须先按象限分正负，再在同一个象限内用增减性比较。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{k}{x}\\ (k<0)$",
          "m": "$k<0$ 说明双曲线在第二、四象限，且在每个象限内 $y$ 随 $x$ 的增大而增大。",
          "at": [
            [
              1,
              "$\\because k<0$"
            ],
            [
              2,
              "又 $\\because$ 在第二象限内，$y$ 随 $x$ 的增大而增大"
            ]
          ]
        },
        {
          "q": "$A(-4,y_1)$，$B(-2,y_2)$，$C(3,y_3)$",
          "m": "点 $A$、$B$ 的横坐标都是负数，都在第二象限；点 $C$ 的横坐标是正数，在第四象限。",
          "at": [
            [
              1,
              "点 $A(-4,y_1)$ 和点 $B(-2,y_2)$ 的横坐标 $-4<0$、$-2<0$"
            ],
            [
              1,
              "点 $C(3,y_3)$ 的横坐标 $3>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1$，$y_2$，$y_3$ 的大小关系",
          "m": "把三个纵坐标按从小到大排列。"
        }
      ],
      "idea": "先根据 $k<0$ 和各点横坐标的正负判断每个点所在的象限，确定 $y_1$、$y_2$ 为正、$y_3$ 为负；再在第二象限内用增减性比较 $y_1$ 与 $y_2$。",
      "steps": [
        {
          "title": "先按象限判断 $y_1$、$y_2$、$y_3$ 的正负",
          "work": [
            "$\\because k<0$",
            "$\\therefore$ 反比例函数 $y=\\dfrac{k}{x}$ 的图象位于第二、四象限",
            "点 $A(-4,y_1)$ 和点 $B(-2,y_2)$ 的横坐标 $-4<0$、$-2<0$，都在第二象限，$\\therefore y_1>0$，$y_2>0$",
            "点 $C(3,y_3)$ 的横坐标 $3>0$，在第四象限，$\\therefore y_3<0$"
          ],
          "why": "反比例函数的两支分在两个象限，不能跨象限直接套“$y$ 随 $x$ 增大而增大”，要先按象限把正数和负数分开。"
        },
        {
          "title": "在第二象限内比较 $y_1$ 与 $y_2$，排出顺序",
          "work": [
            "点 $A(-4,y_1)$ 与点 $B(-2,y_2)$ 都在第二象限，且 $-4<-2<0$",
            "又 $\\because$ 在第二象限内，$y$ 随 $x$ 的增大而增大（$k<0$ 时反比例函数的增减性）",
            "$\\therefore 0<y_1<y_2$",
            "结合第 1 步得到的 $y_3<0$，得 $y_3<y_1<y_2$"
          ],
          "why": "点 $A$ 和点 $B$ 在同一象限，才可以用增减性比较。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "得 $y_3<y_1<y_2$"
      ],
      "check": "取满足 $k<0$ 的特殊值 $k=-12$，分别代入 $y=-\\dfrac{12}{x}$：当 $x=-4$ 时 $y_1=3$；当 $x=-2$ 时 $y_2=6$；当 $x=3$ 时 $y_3=-4$。因为 $-4<3<6$，所以 $y_3<y_1<y_2$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把第二象限的增减性用反了（错当成 $y$ 随 $x$ 增大而减小），才会把 $y_1$、$y_2$ 排成 $y_2<y_1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "忽略了 $y_3$ 是负数，把 $y_3$ 排在了正数 $y_1$ 的后面。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$y_3<0<y_1<y_2$，大小顺序完全符合。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "既把 $y_3$ 错排在了正数之间，又把第二象限的 $y_1$、$y_2$ 顺序排反了。"
        }
      ],
      "pitfalls": [
        "忘记“在每个象限内”的前提，直接由 $-4<-2<3$ 错推出 $y_1<y_2<y_3$。",
        "把 $k<0$ 和 $k>0$ 的增减性记混，在第二象限里错把 $y_1$、$y_2$ 顺序写反，会错选 A。"
      ],
      "summary": "比较反比例函数值的大小：先按横坐标正负分象限定正负，再在同象限内看增减性；选择题也可用符合条件的特殊 $k$ 值直接代入验算。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "待定系数法求反比例函数解析式",
          "content": "反比例函数解析式为 $I=\\dfrac{U}{R}$（$U$ 是非零常数，本题中 $U$ 表示蓄电池的电压）。只要知道图象上一个点的坐标 $(R,I)$，把 $R$、$I$ 相乘就得到常数 $U=IR$。"
        },
        {
          "name": "反比例函数在第一象限的增减性",
          "content": "当常数 $U>0$ 时，在第一象限（$R>0$）内，$I$ 随 $R$ 的增大而减小。已知电流不超过某个值，求电阻的范围时用。"
        }
      ],
      "keys": [
        {
          "q": "电流 $I$（单位：$\\text{A}$）与电阻 $R$（单位：$\\Omega$）是反比例函数关系",
          "m": "设出解析式 $I=\\dfrac{U}{R}$（$R>0$），其中常数 $U$ 就是蓄电池的电压。",
          "at": [
            [
              1,
              "设函数解析式为 $I=\\dfrac{U}{R}$（$U$ 表示蓄电池的电压，$R>0$）"
            ]
          ]
        },
        {
          "q": "图象在第一象限经过点 $(4,9)$",
          "src": "题图",
          "m": "当 $R=4\\Omega$ 时 $I=9\\text{A}$，代入就能求出电压 $U$。",
          "at": [
            [
              1,
              "$\\because$ 题图中的双曲线经过点 $(4,9)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列说法正确的是",
          "m": "先求出函数解析式和电压，再逐项检查哪一条说法成立。"
        }
      ],
      "idea": "先从题图读出点 $(4,9)$ 求出电压 $U$ 和解析式 $I=\\dfrac{36}{R}$，再代入检验每个选项。",
      "steps": [
        {
          "title": "由题图上的点求电压和解析式",
          "work": [
            "设函数解析式为 $I=\\dfrac{U}{R}$（$U$ 表示蓄电池的电压，$R>0$）",
            "$\\because$ 题图中的双曲线经过点 $(4,9)$",
            "$\\therefore 9=\\dfrac{U}{4}$（把 $R=4$，$I=9$ 代入解析式）",
            "$U=9\\times 4=36$（两边都乘 $4$）",
            "$\\therefore$ 蓄电池的电压是 $36\\text{V}$，函数解析式为 $I=\\dfrac{36}{R}$（$R>0$）"
          ],
          "why": "只有先求出定值电压 $U$，才能判断 A、B、C、D 四个选项。"
        },
        {
          "title": "用解析式检验当 $R=6$ 和 $I\\le 10$ 时的取值",
          "work": [
            "当 $R=6\\Omega$ 时，$I=\\dfrac{36}{6}=6\\text{A}$",
            "当 $I=10\\text{A}$ 时，由 $10=\\dfrac{36}{R}$ 得 $R=\\dfrac{36}{10}=3.6\\Omega$",
            "$\\because U=36>0$，在第一象限（$R>0$）内，$I$ 随 $R$ 的增大而减小",
            "$\\therefore$ 当 $I\\le 10\\text{A}$（且 $I>0$）时，$R\\ge 3.6\\Omega$"
          ],
          "why": "电阻和电流都是正数，电流变小对应电阻变大，所以不等号方向要改变。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 当 $I\\le 10\\text{A}$（且 $I>0$）时，$R\\ge 3.6\\Omega$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "分子 $13$ 是把坐标 $4$ 和 $9$ 相加得到的，反比例函数的常数应是横、纵坐标相乘，即 $4\\times 9=36$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "电压 $U=4\\times 9=36\\text{V}$，不是 $18\\text{V}$（误把 $36$ 除以 $2$ 会错得到 $18$）。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $R=6$ 代入 $I=\\dfrac{36}{R}$ 算得 $I=6\\text{A}$，不是 $4\\text{A}$（把 $36$ 除以 $9$ 才会得 $4$）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "当 $I=10\\text{A}$ 时 $R=3.6\\Omega$，又 $R>0$ 时 $I$ 随 $R$ 增大而减小，故 $I\\le 10\\text{A}$ 时 $R\\ge 3.6\\Omega$。"
        }
      ],
      "pitfalls": [
        "把反比例函数 $U=IR$ 错记成 $U=I+R$，把 $4+9=13$ 当成常数，会错选 A。",
        "由 $I\\le 10$ 写 $R$ 的范围时忘了“$I$ 随 $R$ 增大而减小”，错写成 $R\\le 3.6$，会误判 D 不对。"
      ],
      "summary": "反比例函数实际应用题：先从图上找一个已知点，用横、纵坐标相乘求出常数，再按第一象限的增减性判断范围。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "锐角的正切定义",
          "content": "在直角三角形中，一个锐角的正切等于该锐角的对边与邻边的比。当所求的角不在现成的直角三角形里时，要通过作垂线把所求锐角放进直角三角形中。"
        },
        {
          "name": "等腰直角三角形的边角关系",
          "content": "正方形的对角线把直角平分成两个 $45^\\circ$ 角；在等腰直角三角形中，斜边是直角边的 $\\sqrt{2}$ 倍，直角边等于斜边除以 $\\sqrt{2}$（即乘 $\\dfrac{\\sqrt{2}}{2}$）。"
        }
      ],
      "keys": [
        {
          "q": "$A$，$B$，$C$ 是正方形网格的格点",
          "m": "设每个小正方形的边长为 $1$，可以借网格线直接算出边长并找到 $45^\\circ$ 角。",
          "at": [
            [
              1,
              "设每个小正方形的边长为 $1$"
            ]
          ]
        },
        {
          "q": "点 $A$ 在网格左下角，点 $B$ 在右上角，点 $C$ 在点 $B$ 正下方 $1$ 格处",
          "src": "题图",
          "m": "$AB$ 是 $3\\times 3$ 正方形的对角线，长度为 $3\\sqrt{2}$，且 $AB$ 与竖直网格线 $BC$ 的夹角是 $45^\\circ$。",
          "at": [
            [
              1,
              "$AB$ 是 $3\\times 3$ 正方形的对角线"
            ],
            [
              1,
              "$BC=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\tan\\angle BAC$ 的值",
          "m": "过点 $C$ 作 $CD\\perp AB$ 于点 $D$，把 $\\angle BAC$ 放进直角三角形 $ADC$ 里，再算 $\\dfrac{CD}{AD}$。"
        }
      ],
      "idea": "连接 $BC$ 并过点 $C$ 作 $CD\\perp AB$ 于点 $D$，把 $\\angle BAC$ 放进直角三角形 $ADC$ 中；先在等腰直角三角形 $BDC$ 中求出 $CD$ 和 $BD$，再求出 $AD$，最后算正切值。",
      "steps": [
        {
          "title": "连接 $BC$，作高 $CD$，求 $AB$ 与 $\\angle DBC$",
          "work": [
            "设每个小正方形的边长为 $1$",
            "连接 $BC$（图中蓝色虚线），过点 $C$ 作 $CD\\perp AB$ 于点 $D$（图中红色虚线）",
            "由题图网格可知，$AB$ 是 $3\\times 3$ 正方形的对角线，$BC$ 在最右侧竖直网格线上，且 $BC=1$",
            "$\\therefore AB=\\sqrt{3^2+3^2}=3\\sqrt{2}$（勾股定理）",
            "$\\angle DBC=45^\\circ$（正方形的对角线平分直角）"
          ],
          "why": "$\\angle BAC$ 不在直角三角形中，不能直接写对边比邻边；因为 $AB$ 恰好是正方形对角线，向 $AB$ 作垂线 $CD$ 可以构造出含 $45^\\circ$ 角的直角三角形。"
        },
        {
          "title": "在 $\\triangle BDC$ 中求 $CD$ 和 $BD$",
          "work": [
            "$\\because CD\\perp AB$",
            "$\\therefore\\angle BDC=90^\\circ$（垂直的定义）",
            "$\\because\\angle BDC=90^\\circ$，$\\angle DBC=45^\\circ$",
            "$\\therefore\\angle BCD=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\triangle BDC$ 是等腰直角三角形，$BD=CD$（等角对等边）",
            "$\\therefore BD^2+CD^2=BC^2$（勾股定理），即 $2CD^2=1^2=1$",
            "$CD^2=\\dfrac{1}{2}$，得 $CD=BD=\\dfrac{\\sqrt{2}}{2}$（边长取正数）"
          ],
          "why": "在直角三角形 $BDC$ 中已经知道斜边 $BC=1$ 和锐角 $45^\\circ$，可以求出垂线段 $CD$ 和 $BD$ 的长。"
        },
        {
          "title": "在 $\\triangle ADC$ 中求 $AD$ 和 $\\tan\\angle BAC$",
          "work": [
            "$AD=AB-BD=3\\sqrt{2}-\\dfrac{\\sqrt{2}}{2}=\\dfrac{5\\sqrt{2}}{2}$",
            "在直角三角形 $ADC$（图中橙色区域）中，$\\angle ADC=90^\\circ$",
            "$\\therefore\\tan\\angle BAC=\\dfrac{CD}{AD}=\\dfrac{\\dfrac{\\sqrt{2}}{2}}{\\dfrac{5\\sqrt{2}}{2}}=\\dfrac{1}{5}$（锐角正切的定义，分子分母约去 $\\dfrac{\\sqrt{2}}{2}$）"
          ],
          "why": "直角三角形 $ADC$ 的两条直角边 $CD$、$AD$ 都已求出，直接用对边 $CD$ 除以邻边 $AD$ 即可。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore\\tan\\angle BAC=\\dfrac{CD}{AD}=\\dfrac{\\dfrac{\\sqrt{2}}{2}}{\\dfrac{5\\sqrt{2}}{2}}=\\dfrac{1}{5}$"
      ],
      "check": "换用面积法验算：以 $BC=1$ 为底，点 $A$ 到直线 $BC$ 的水平距离是 $3$，所以 $S_{\\triangle ABC}=\\dfrac{1}{2}\\times 1\\times 3=\\dfrac{3}{2}$。又 $S_{\\triangle ABC}=\\dfrac{1}{2}\\cdot AB\\cdot CD=\\dfrac{1}{2}\\times 3\\sqrt{2}\\times CD$，解得 $CD=\\dfrac{\\sqrt{2}}{2}$。再由 $AC=\\sqrt{3^2+2^2}=\\sqrt{13}$，在直角三角形 $ADC$ 中得 $AD=\\sqrt{13-\\dfrac{1}{2}}=\\dfrac{5\\sqrt{2}}{2}$，故 $\\tan\\angle BAC=\\dfrac{1}{5}$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\dfrac{5\\sqrt{26}}{26}$ 是 $\\cos\\angle BAC$（邻边 $AD$ 比斜边 $AC$）的值，不是正切值。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{\\sqrt{26}}{26}$ 是 $\\sin\\angle BAC$（对边 $CD$ 比斜边 $AC$）的值，不是正切值。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "在直角三角形 $ADC$ 中，$\\angle BAC$ 的对边 $CD=\\dfrac{\\sqrt{2}}{2}$，邻边 $AD=\\dfrac{5\\sqrt{2}}{2}$，比值为 $\\dfrac{1}{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误把 $\\angle ACB$ 当成直角，直接拿 $BC=1$ 除以 $AC=\\sqrt{13}$，才会算出 $\\dfrac{\\sqrt{13}}{13}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 368\"><polygon points=\"66,306 266,106 306,146\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"66\" y1=\"306\" x2=\"306\" y2=\"306\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"306\" x2=\"66\" y2=\"66\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"226\" x2=\"306\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"146\" y1=\"306\" x2=\"146\" y2=\"66\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"146\" x2=\"306\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226\" y1=\"306\" x2=\"226\" y2=\"66\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"66\" x2=\"306\" y2=\"66\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306\" y1=\"306\" x2=\"306\" y2=\"66\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"306\" x2=\"306\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"306\" x2=\"306\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306\" y1=\"66\" x2=\"306\" y2=\"146\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306\" y1=\"146\" x2=\"266\" y2=\"106\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"259.64,112.36 266,118.73 272.36,112.36\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M306,84 A18,18 0 0,1 293.27,78.73\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"66\" cy=\"306\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50\" y=\"314\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"306\" cy=\"66\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"314\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"306\" cy=\"146\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"314\" y=\"151\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"266\" cy=\"106\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"252\" y=\"96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><text x=\"283\" y=\"97\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">45°</text></svg>",
          "caption": "连接 $BC$ 并过点 $C$ 作 $CD\\perp AB$ 于点 $D$，在直角三角形 $ADC$ 中求 $\\tan\\angle BAC$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "连接格点 $B$、$C$，得 $BC=1$ 且 $\\angle DBC=45^\\circ$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "过点 $C$ 作 $CD\\perp AB$，垂足为 $D$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "用来求 $\\tan\\angle BAC$ 的直角三角形 $ADC$"
            }
          ]
        }
      ],
      "pitfalls": [
        "没有作垂线构造直角三角形，直接拿网格里的 $BC=1$ 除以 $AC=\\sqrt{13}$，会错选 D。",
        "求出 $CD$、$AD$ 后把正切写成对边比斜边（算成 $\\sin$）或邻边比斜边（算成 $\\cos$），会错选 B 或 A。"
      ],
      "summary": "网格中求非格线锐角的三角函数值：先向格线或正方形对角线作垂线构造直角三角形，再求两条直角边长度。",
      "stemIssue": "题干文字写“连接 $AC$，$BC$”，而原卷题图实际画出的两条实线是 $AB$ 和 $AC$（未画 $BC$）；本题按题图所示 $\\angle BAC$（射线 $AB$ 与射线 $AC$ 的夹角）求解，结论不受影响。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "等高三角形的面积比等于底边比",
          "content": "两个三角形有公共顶点且底边在同一条直线上时，高相等，面积的比等于对应底边的比。已知两个相邻三角形的面积比求底边比时用。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似，对应边的比是 $m:n$ 时，面积的比是 $m^2:n^2$。由底边比推算大三角形面积时用。"
        }
      ],
      "keys": [
        {
          "q": "$S_{\\triangle BDE}:S_{\\triangle CDE}=1:4$",
          "m": "$\\triangle BDE$ 和 $\\triangle CDE$ 共顶点 $D$、底边 $BE$ 与 $CE$ 在同一直线 $BC$ 上，高相等，所以 $BE:CE=1:4$。",
          "at": [
            [
              1,
              "$\\because S_{\\triangle BDE}:S_{\\triangle CDE}=1:4$"
            ]
          ]
        },
        {
          "q": "$DE\\parallel AC$",
          "m": "平行线得到 $\\triangle BDE\\sim\\triangle BAC$，可以由边长比 $BE:BC$ 求出面积比。",
          "at": [
            [
              2,
              "$\\because DE\\parallel AC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$S_{\\triangle BDE}:S_{\\triangle ACD}=$",
          "m": "用同一个字母 $S$ 表示 $\\triangle BDE$、$\\triangle CDE$ 和 $\\triangle ABC$ 的面积，再相减求出 $S_{\\triangle ACD}$。"
        }
      ],
      "idea": "先用等高三角形求出 $BE:CE=1:4$，得到 $BE:BC=1:5$；再由 $DE\\parallel AC$ 证 $\\triangle BDE\\sim\\triangle BAC$ 算出 $S_{\\triangle ABC}$ 是 $S_{\\triangle BDE}$ 的 $25$ 倍；最后把 $\\triangle ABC$ 减去 $\\triangle BDE$ 和 $\\triangle CDE$ 得到 $S_{\\triangle ACD}$。",
      "steps": [
        {
          "title": "由等高三角形求 $BE:BC$",
          "work": [
            "$\\triangle BDE$ 与 $\\triangle CDE$ 有公共顶点 $D$，底边 $BE$、$CE$ 在同一条直线 $BC$ 上，所以两三角形的高相等",
            "$\\because S_{\\triangle BDE}:S_{\\triangle CDE}=1:4$",
            "$\\therefore BE:CE=1:4$（等高的两个三角形，面积的比等于对应底边的比）",
            "设 $BE=k$，$CE=4k$（$k>0$），则 $BC=BE+CE=k+4k=5k$",
            "$\\therefore\\dfrac{BE}{BC}=\\dfrac{k}{5k}=\\dfrac{1}{5}$"
          ],
          "why": "要把面积比变成相似比，必须先找出对应边 $BE$ 与 $BC$ 的比。"
        },
        {
          "title": "由相似求 $S_{\\triangle BDE}:S_{\\triangle ABC}$",
          "work": [
            "$\\because DE\\parallel AC$",
            "$\\therefore\\angle BDE=\\angle A$，$\\angle BED=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle BDE\\sim\\triangle BAC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{S_{\\triangle BDE}}{S_{\\triangle BAC}}=\\left(\\dfrac{BE}{BC}\\right)^2=\\left(\\dfrac{1}{5}\\right)^2=\\dfrac{1}{25}$（相似三角形面积的比等于相似比的平方）"
          ],
          "why": "得到了 $\\triangle BDE$ 与整个 $\\triangle BAC$ 的面积比，就能把大三角形的面积也用份数表示出来。"
        },
        {
          "title": "相减求 $S_{\\triangle ACD}$ 及面积比",
          "work": [
            "设 $S_{\\triangle BDE}=S$（$S>0$）",
            "由 $S_{\\triangle BDE}:S_{\\triangle CDE}=1:4$，得 $S_{\\triangle CDE}=4S$",
            "由 $\\dfrac{S_{\\triangle BDE}}{S_{\\triangle BAC}}=\\dfrac{1}{25}$，得 $S_{\\triangle BAC}=25S$",
            "$\\therefore S_{\\triangle ACD}=S_{\\triangle BAC}-S_{\\triangle BDE}-S_{\\triangle CDE}=25S-S-4S=20S$",
            "$\\therefore S_{\\triangle BDE}:S_{\\triangle ACD}=S:20S=1:20$"
          ],
          "why": "整块 $\\triangle ABC$ 正好由 $\\triangle BDE$、$\\triangle CDE$ 和 $\\triangle ACD$ 三块不重叠地拼成，减去已知的两块就得到 $S_{\\triangle ACD}$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore S_{\\triangle BDE}:S_{\\triangle ACD}=S:20S=1:20$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直接把 $1:4$ 平方当成相似三角形的面积比，错得到 $1:16$，没有把 $BE:CE$ 换算成 $BE:BC$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "减法算错，用 $25S-S-4S$ 应得 $20S$，不是 $18S$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$S_{\\triangle BAC}=25S$，减去 $S_{\\triangle BDE}=S$ 与 $S_{\\triangle CDE}=4S$ 后得 $S_{\\triangle ACD}=20S$，比为 $1:20$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "用 $S_{\\triangle BAC}=25S$ 只减了 $S_{\\triangle BDE}=S$，漏减了 $S_{\\triangle CDE}=4S$，才会错得 $1:24$（$1:24$ 是 $S_{\\triangle BDE}$ 与四边形 $ADEC$ 面积之比）。"
        }
      ],
      "pitfalls": [
        "算出 $S_{\\triangle ABC}=25S$ 后直接用 $25S-S=24S$，漏掉了 $\\triangle CDE$ 的面积 $4S$，会错选 D。",
        "把 $BE:CE=1:4$ 直接当成 $\\triangle BDE$ 与 $\\triangle BAC$ 的相似比，错平方得 $1:16$，会错选 A。"
      ],
      "summary": "平行线分三角形面积比：先借等高三角形把面积比化成底边比，再把“分段比”换成“部分比整体”求相似面积比，最后用面积加减得出目标三角形面积。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "矩形的判定与性质",
          "content": "有三个角是直角的四边形是矩形，矩形的对边相等。测高问题中，人、标杆、旗杆都垂直于地面，过眼睛作水平辅助线后会形成矩形，用来平移水平距离和竖直高度。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两角分别相等的两个三角形相似，对应边的比相等。已知水平距离之比和标杆超出眼睛的高度，可求旗杆超出眼睛的高度。"
        }
      ],
      "keys": [
        {
          "q": "$AB=1.6$ 米，标杆高 $FC=3.2$ 米",
          "m": "标杆高出测量人员眼睛的部分是 $FC-AB=3.2-1.6=1.6$ 米，最后求旗杆高度时还要加回 $1.6$ 米。",
          "at": [
            [
              1,
              "$FG=FC-GC=3.2-1.6=1.6$（米）"
            ],
            [
              3,
              "$\\therefore ED=EH+HD=9.6+1.6=11.2$（米）"
            ]
          ]
        },
        {
          "q": "$BC=1$ 米，$CD=5$ 米",
          "m": "水平辅助线被分成 $AG=1$ 米，总长 $AH=BC+CD=6$ 米。",
          "at": [
            [
              1,
              "$AG=BC=1$（米）"
            ],
            [
              1,
              "$AH=BD=BC+CD=1+5=6$（米）"
            ]
          ]
        },
        {
          "q": "点 $A$ 与标杆顶端处点 $F$，旗杆顶端处点 $E$ 在同一直线上",
          "m": "保证点 $A$、$F$、$E$ 共线，从而 $\\triangle AFG$ 与 $\\triangle AEH$ 有公共角 $\\angle FAG$。",
          "at": [
            [
              2,
              "$\\angle FAG=\\angle EAH$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "旗杆的高度",
          "m": "求整根旗杆 $ED$ 的长，等于 $EH$ 加上 $HD$。"
        }
      ],
      "idea": "过眼睛点 $A$ 作水平垂线 $AH\\perp ED$ 于点 $H$（交标杆 $FC$ 于点 $G$），先用矩形把地面距离和眼睛高度搬上去，再证 $\\triangle AFG\\sim\\triangle AEH$ 求出 $EH$，最后加上 $HD=1.6$ 米。",
      "steps": [
        {
          "title": "作水平辅助线，用矩形求线段长",
          "work": [
            "过点 $A$ 作 $AH\\perp ED$ 于点 $H$，交 $FC$ 于点 $G$（图中红色虚线）",
            "人、标杆、旗杆都垂直于地面 $BD$，即 $AB\\perp BD$，$FC\\perp BD$，$ED\\perp BD$",
            "$\\therefore\\angle ABD=\\angle FCB=\\angle EDB=90^\\circ$（垂直的定义）",
            "又 $\\because AH\\perp ED$，$\\therefore\\angle AHD=90^\\circ$",
            "$\\therefore$ 四边形 $ABDH$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore AH\\parallel BD$，$HD=AB=1.6$（米），$AH=BD=BC+CD=1+5=6$（米）（矩形的对边平行且相等）",
            "又 $\\because AH\\parallel BD$，$\\angle FCB=90^\\circ$，$\\therefore\\angle AGC=180^\\circ-\\angle FCB=90^\\circ$（两直线平行，同旁内角互补）",
            "$\\because\\angle ABC=\\angle FCB=\\angle AGC=90^\\circ$，$\\therefore$ 四边形 $ABCG$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore GC=AB=1.6$（米），$AG=BC=1$（米），$FG=FC-GC=3.2-1.6=1.6$（米）"
          ],
          "why": "眼睛点 $A$ 离地面有 $1.6$ 米，不能直接把 $B$、$C$、$D$ 放在相似三角形里，要先把地面线平移到眼睛的高度。"
        },
        {
          "title": "证明 $\\triangle AFG\\sim\\triangle AEH$",
          "work": [
            "在 $\\triangle AFG$（图中蓝色区域）与 $\\triangle AEH$（图中橙色区域）中",
            "$\\because\\angle AGF=180^\\circ-\\angle AGC=90^\\circ$（平角是 $180^\\circ$），$\\angle AHE=180^\\circ-\\angle AHD=90^\\circ$",
            "$\\therefore\\angle AGF=\\angle AHE$",
            "$\\angle FAG=\\angle EAH$（公共角，因为点 $A$、$F$、$E$ 在同一直线上）",
            "$\\therefore\\triangle AFG\\sim\\triangle AEH$（两角分别相等的两个三角形相似）"
          ],
          "why": "有了这组相似三角形，就能把水平距离之比 $AG:AH$ 传到竖直高度之比 $FG:EH$ 上。"
        },
        {
          "title": "列比例式求 $EH$，再求旗杆高 $ED$",
          "work": [
            "$\\because\\triangle AFG\\sim\\triangle AEH$",
            "$\\therefore\\dfrac{FG}{EH}=\\dfrac{AG}{AH}$（相似三角形的对应边成比例）",
            "$\\dfrac{1.6}{EH}=\\dfrac{1}{6}$（代入 $FG=1.6$，$AG=1$，$AH=6$）",
            "$EH=1.6\\times 6=9.6$（米，交叉相乘）",
            "$\\therefore ED=EH+HD=9.6+1.6=11.2$（米）"
          ],
          "why": "$EH$ 只是眼睛水平线以上的部分，加上下面的 $HD=1.6$ 米才是旗杆的总高度。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore ED=EH+HD=9.6+1.6=11.2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "没有用水平全长 $AH=1+5=6$ 米，或列比例与加法算错，正确旗杆高度应为 $9.6+1.6=11.2$ 米。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$9.6$ 米只是旗杆高出测量人员眼睛的 $EH$ 部分，漏加了眼睛到地面的高度 $AB=1.6$ 米。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "眼睛以上高 $EH=9.6$ 米，加上眼睛高度 $HD=1.6$ 米，旗杆全高 $11.2$ 米。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $EH=9.6$ 米与眼睛离地高度 $1.6$ 米相加时算错，正确结果应为 $9.6+1.6=11.2$ 米，不是 $12.4$ 米。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 470.46\"><polygon points=\"93.08,364.46 125.38,364.46 125.38,312.77\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"93.08,364.46 286.92,364.46 286.92,54.31\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"80.15\" y1=\"416.15\" x2=\"306.31\" y2=\"416.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"93.08\" y1=\"416.15\" x2=\"93.08\" y2=\"364.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.38\" y1=\"416.15\" x2=\"125.38\" y2=\"312.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"286.92\" y1=\"416.15\" x2=\"286.92\" y2=\"54.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"93.08\" y1=\"364.46\" x2=\"286.92\" y2=\"54.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"93.08\" y1=\"364.46\" x2=\"286.92\" y2=\"364.46\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"277.92,416.15 277.92,407.15 286.92,407.15\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"125.38,356.46 133.38,356.46 133.38,364.46\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"286.92,355.46 277.92,355.46 277.92,364.46\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"93.08\" cy=\"364.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"77.08\" y=\"368.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"93.08\" cy=\"416.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"77.08\" y=\"428.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"125.38\" cy=\"416.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.38\" y=\"434.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"286.92\" cy=\"416.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.92\" y=\"428.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"286.92\" cy=\"54.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.92\" y=\"50.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"125.38\" cy=\"312.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"109.38\" y=\"306.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"125.38\" cy=\"364.46\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"130.38\" y=\"379.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"286.92\" cy=\"364.46\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"294.92\" y=\"368.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "过点 $A$ 作 $AH\\perp ED$ 于点 $H$，交 $FC$ 于点 $G$，构造相似三角形 $\\triangle AFG\\sim\\triangle AEH$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "过点 $A$ 作水平辅助线 $AH\\perp ED$，交 $FC$ 于点 $G$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "小直角三角形 $\\triangle AFG$（$AG=1$，$FG=1.6$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "大直角三角形 $\\triangle AEH$（$AH=6$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "算出 $EH=9.6$ 米就立刻选 B，忘记加上测量人员眼睛离地面的高度 $1.6$ 米。",
        "把 $AH$ 错写成 $CD=5$ 米，忘记加上 $BC=1$ 米。"
      ],
      "summary": "用标杆和人眼测高：先过眼睛作水平辅助线形成矩形，再用相似求出水平线以上的高度，最后一定要加上眼睛离地面的高度。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "以原点为位似中心的坐标变化规律",
          "content": "以原点 $O$ 为位似中心，原图形与位似图形的相似比为 $1:k$（即新图形边长是原图形的 $k$ 倍）：若两个图形在原点同侧，对应点坐标乘 $k$；若两个图形在原点异侧，对应点坐标乘 $-k$。反过来由新图形求原图形坐标时，要除以 $k$（异侧时除以 $-k$）。"
        }
      ],
      "keys": [
        {
          "q": "以点 $O$ 为位似中心",
          "m": "位似中心是坐标原点，对应点的横、纵坐标可以直接按统一倍数缩放。",
          "at": [
            [
              1,
              "以原点 $O$ 为位似中心"
            ]
          ]
        },
        {
          "q": "在 $x$ 轴的上方",
          "m": "结合下方作位似图形，说明原三角形与位似三角形在原点 $O$ 的异侧，横、纵坐标符号相反。",
          "at": [
            [
              1,
              "$\\triangle AOB$ 在 $x$ 轴上方，$\\triangle A'OB'$ 在 $x$ 轴下方，两三角形在原点 $O$ 的异侧"
            ]
          ]
        },
        {
          "q": "按 $1:2$ 的相似比作 $\\triangle AOB$ 的位似图形 $\\triangle A'OB'$",
          "m": "$\\triangle AOB$ 与 $\\triangle A'OB'$ 的相似比是 $1:2$，即点 $B'$ 坐标是点 $B$ 坐标的 $-2$ 倍（点 $B$ 坐标是点 $B'$ 坐标的 $-\\dfrac{1}{2}$ 倍）。",
          "at": [
            [
              1,
              "相似比 $\\triangle AOB:\\triangle A'OB'=1:2$"
            ]
          ]
        },
        {
          "q": "$B'$ 的坐标是 $(4,-2)$",
          "m": "把 $B'$ 的横、纵坐标分别乘 $-\\dfrac{1}{2}$（即除以 $-2$）就得到点 $B$ 的坐标。",
          "at": [
            [
              1,
              "由 $B'(4,-2)$ 得"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $B$ 的坐标",
          "m": "注意题目给的是放大后的 $B'$，求的是原来的 $B$。"
        }
      ],
      "idea": "先由两三角形在原点异侧确定符号相反，再根据相似比 $1:2$ 把点 $B'(4,-2)$ 的横、纵坐标都乘 $-\\dfrac{1}{2}$ 得到点 $B$ 的坐标。",
      "steps": [
        {
          "title": "确定缩放倍数与符号，计算点 $B$ 的坐标",
          "work": [
            "$\\because$ 以原点 $O$ 为位似中心，$\\triangle AOB$ 在 $x$ 轴上方，$\\triangle A'OB'$ 在 $x$ 轴下方，两三角形在原点 $O$ 的异侧",
            "又 $\\because$ 相似比 $\\triangle AOB:\\triangle A'OB'=1:2$（题图中 $\\triangle A'OB'$ 是 $\\triangle AOB$ 放大为 $2$ 倍得到的）",
            "$\\therefore$ 点 $B$ 的横、纵坐标分别是点 $B'$ 横、纵坐标的 $-\\dfrac{1}{2}$ 倍",
            "由 $B'(4,-2)$ 得，点 $B$ 的横坐标为 $4\\times\\left(-\\dfrac{1}{2}\\right)=-2$，纵坐标为 $(-2)\\times\\left(-\\dfrac{1}{2}\\right)=1$",
            "$\\therefore$ 点 $B$ 的坐标是 $(-2,1)$"
          ],
          "why": "点 $B'$ 在第四象限，关于原点异侧位似缩回原图形后，点 $B$ 在第二象限，横坐标为负、纵坐标为正，与题图完全相符。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 点 $B$ 的坐标是 $(-2,1)$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "横坐标忘了变号，$(2,1)$ 在第一象限，而题图中点 $B$ 在第二象限。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "横、纵坐标都没有变号，错把异侧位似当成了同侧位似。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "把 $(4,-2)$ 的横、纵坐标都乘 $-\\dfrac{1}{2}$，得到 $(-2,1)$，且符合点 $B$ 在第二象限的位置。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "纵坐标忘了变号，$(-2,-1)$ 在第三象限，不在 $x$ 轴上方。"
        }
      ],
      "pitfalls": [
        "没看清两图形在位似中心的异侧，直接把 $(4,-2)$ 除以 $2$ 而不改符号，会错选 B。",
        "把“按 $1:2$ 作位似图形”理解反，把 $B'$ 的坐标再乘 $-2$ 错算成 $(-8,4)$；看题图可以直接确认 $\\triangle A'OB'$ 比 $\\triangle AOB$ 大。"
      ],
      "summary": "原点位似求坐标：先看同侧还是异侧（同侧同号、异侧反号），再看清给的是原图还是像，最后结合点所在象限核对正负号。"
    },
    "10": {
      "answer": "B",
      "knowledge": [
        {
          "name": "用函数图象解不等式",
          "content": "比较两个函数值 $y_1$ 与 $y_2$ 的大小，就是比较在同一 $x$ 处两条图象的高低：谁的图象在下方，谁的函数值就更小。反比例函数在 $x=0$ 处断开，所以要用交点横坐标和 $y$ 轴（$x=0$）把 $x$ 轴分成几段，再逐段看上下位置。"
        }
      ],
      "keys": [
        {
          "q": "两图象的交点坐标是 $(-1,3)$ 和 $(3,-1)$",
          "src": "题图",
          "m": "交点的横坐标 $-1$ 和 $3$，加上 $y$ 轴（$x=0$），把 $x$ 轴分成四段。",
          "at": [
            [
              1,
              "交点的横坐标分别是 $x=-1$ 和 $x=3$"
            ]
          ]
        },
        {
          "q": "$y_1 < y_2$",
          "m": "找一次函数直线 $y_1$ 在反比例函数双曲线 $y_2$ 下方的那些段。",
          "at": [
            [
              2,
              "直线 $y_1$ 在双曲线 $y_2$ 下方"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 的取值范围",
          "m": "把满足条件的两段合并用“或”连接写出。"
        }
      ],
      "idea": "用两交点的横坐标 $x=-1$、$x=3$ 和 $y$ 轴（$x=0$）作三条竖直分界线，把坐标系分成四块，逐块看哪几块里直线 $y_1$ 在双曲线 $y_2$ 的下方。",
      "steps": [
        {
          "title": "画出三条分界线，把区域分成四段",
          "work": [
            "从题图读出一次函数与反比例函数图象的两个交点坐标为 $(-1,3)$ 和 $(3,-1)$",
            "交点的横坐标分别是 $x=-1$ 和 $x=3$（图中两条红色虚线），又因为反比例函数 $x\\ne 0$，所以 $y$ 轴（$x=0$）也是分界线",
            "三条竖线把 $x\\ne 0$ 的范围分成四段：$x<-1$，$-1<x<0$，$0<x<3$，$x>3$"
          ],
          "why": "在每一段内部，两条曲线都不再相交也不会断开，所以上下位置是固定的。"
        },
        {
          "title": "逐段看哪两段满足直线 $y_1$ 在双曲线 $y_2$ 下方",
          "work": [
            "当 $x<-1$ 时，直线 $y_1$ 在双曲线 $y_2$ 上方，此时 $y_1>y_2$",
            "当 $-1<x<0$ 时，直线 $y_1$ 在双曲线 $y_2$ 下方（图中左侧绿色区域），此时 $y_1<y_2$",
            "当 $0<x<3$ 时，直线 $y_1$ 在双曲线 $y_2$ 上方，此时 $y_1>y_2$",
            "当 $x>3$ 时，直线 $y_1$ 在双曲线 $y_2$ 下方（图中右侧绿色区域），此时 $y_1<y_2$",
            "$\\therefore$ 当 $y_1<y_2$ 时，$x$ 的取值范围是 $-1<x<0$ 或 $x>3$"
          ],
          "why": "同一横坐标处，下方图象的纵坐标更小，所以 $y_1<y_2$ 对应直线在双曲线下方的绿色区域。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 当 $y_1<y_2$ 时，$x$ 的取值范围是 $-1<x<0$ 或 $x>3$"
      ],
      "check": "由两交点 $(-1,3)$、$(3,-1)$ 可算出一次函数为 $y_1=-x+2$，反比例函数为 $y_2=-\\dfrac{3}{x}$。取 $x=-0.5$：$y_1=2.5$，$y_2=6$，$y_1<y_2$ 成立；取 $x=6$：$y_1=-4$，$y_2=-0.5$，$y_1<y_2$ 成立；取 $x=1$：$y_1=1$，$y_2=-3$，$y_1>y_2$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$x<-1$ 或 $0<x<3$ 是直线在双曲线上方（$y_1>y_2$）的范围，把大小方向看反了。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "在 $-1<x<0$ 和 $x>3$ 这两段，直线都位于双曲线下方。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "只写了第二象限内的 $-1<x<0$，漏掉了第四象限内 $x>3$ 这一段。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只写了第四象限内的 $x>3$，漏掉了第二象限内 $-1<x<0$ 这一段。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 392.73\"><polygon points=\"145.51,363.47 181.84,363.47 181.84,36.53 145.51,36.53\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"290.82,363.47 367.1,363.47 367.1,36.53 290.82,36.53\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"210.9\" x2=\"378\" y2=\"210.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.84\" y1=\"370.73\" x2=\"181.84\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M378,210.9 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M181.84,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"29.27,184.95 30.08,184.81 30.89,184.67 31.7,184.53 32.52,184.39 33.33,184.24 34.14,184.09 34.95,183.95 35.77,183.8 36.58,183.64 37.39,183.49 38.21,183.34 39.02,183.18 39.83,183.02 40.64,182.86 41.46,182.7 42.27,182.53 43.08,182.37 43.9,182.2 44.71,182.03 45.52,181.86 46.33,181.68 47.15,181.51 47.96,181.33 48.77,181.15 49.59,180.96 50.4,180.78 51.21,180.59 52.02,180.4 52.84,180.21 53.65,180.01 54.46,179.82 55.28,179.62 56.09,179.42 56.9,179.21 57.71,179 58.53,178.79 59.34,178.58 60.15,178.36 60.96,178.15 61.78,177.92 62.59,177.7 63.4,177.47 64.22,177.24 65.03,177.01 65.84,176.77 66.65,176.53 67.47,176.28 68.28,176.04 69.09,175.78 69.91,175.53 70.72,175.27 71.53,175.01 72.34,174.74 73.16,174.47 73.97,174.2 74.78,173.92 75.6,173.64 76.41,173.35 77.22,173.06 78.03,172.76 78.85,172.46 79.66,172.15 80.47,171.84 81.28,171.53 82.1,171.21 82.91,170.88 83.72,170.55 84.54,170.21 85.35,169.87 86.16,169.52 86.97,169.17 87.79,168.8 88.6,168.44 89.41,168.06 90.23,167.68 91.04,167.3 91.85,166.9 92.66,166.5 93.48,166.09 94.29,165.68 95.1,165.25 95.92,164.82 96.73,164.38 97.54,163.93 98.35,163.48 99.17,163.01 99.98,162.54 100.79,162.05 101.61,161.56 102.42,161.05 103.23,160.53 104.04,160.01 104.86,159.47 105.67,158.92 106.48,158.36 107.29,157.79 108.11,157.2 108.92,156.6 109.73,155.99 110.55,155.37 111.36,154.73 112.17,154.07 112.98,153.4 113.8,152.71 114.61,152.01 115.42,151.29 116.24,150.55 117.05,149.79 117.86,149.02 118.67,148.22 119.49,147.4 120.3,146.57 121.11,145.7 121.93,144.82 122.74,143.91 123.55,142.98 124.36,142.02 125.18,141.03 125.99,140.01 126.8,138.96 127.61,137.89 128.43,136.77 129.24,135.63 130.05,134.45 130.87,133.23 131.68,131.97 132.49,130.67 133.3,129.33 134.12,127.94 134.93,126.5 135.74,125.01 136.56,123.47 137.37,121.87 138.18,120.21 138.99,118.49 139.81,116.71 140.62,114.85 141.43,112.92 142.25,110.91 143.06,108.81 143.87,106.62 144.68,104.34 145.5,101.96 146.31,99.47 147.12,96.86 147.94,94.12 148.75,91.26 149.56,88.24 150.37,85.07 151.19,81.74 152,78.22 152.81,74.5 153.62,70.57 154.44,66.41 155.25,61.99 156.06,57.3 156.88,52.3 157.69,46.96 158.5,41.25 159.31,35.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"207.99,362.26 208.99,356.71 209.98,351.56 210.98,346.76 211.97,342.28 212.96,338.08 213.96,334.14 214.95,330.44 215.95,326.96 216.94,323.67 217.94,320.56 218.93,317.62 219.93,314.84 220.92,312.19 221.91,309.68 222.91,307.29 223.9,305.01 224.9,302.83 225.89,300.76 226.89,298.78 227.88,296.88 228.88,295.06 229.87,293.32 230.86,291.65 231.86,290.04 232.85,288.5 233.85,287.01 234.84,285.59 235.84,284.21 236.83,282.89 237.82,281.61 238.82,280.37 239.81,279.18 240.81,278.03 241.8,276.92 242.8,275.84 243.79,274.8 244.79,273.79 245.78,272.81 246.77,271.86 247.77,270.94 248.76,270.05 249.76,269.18 250.75,268.34 251.75,267.53 252.74,266.73 253.74,265.96 254.73,265.21 255.72,264.48 256.72,263.77 257.71,263.07 258.71,262.4 259.7,261.74 260.7,261.1 261.69,260.47 262.69,259.86 263.68,259.27 264.67,258.69 265.67,258.12 266.66,257.57 267.66,257.03 268.65,256.5 269.65,255.98 270.64,255.48 271.64,254.98 272.63,254.5 273.62,254.03 274.62,253.57 275.61,253.11 276.61,252.67 277.6,252.24 278.6,251.81 279.59,251.4 280.59,250.99 281.58,250.59 282.57,250.2 283.57,249.81 284.56,249.44 285.56,249.07 286.55,248.7 287.55,248.35 288.54,248 289.54,247.66 290.53,247.32 291.52,246.99 292.52,246.67 293.51,246.35 294.51,246.03 295.5,245.73 296.5,245.42 297.49,245.13 298.49,244.84 299.48,244.55 300.47,244.27 301.47,243.99 302.46,243.72 303.46,243.45 304.45,243.18 305.45,242.92 306.44,242.67 307.44,242.42 308.43,242.17 309.42,241.93 310.42,241.69 311.41,241.45 312.41,241.22 313.4,240.99 314.4,240.76 315.39,240.54 316.39,240.32 317.38,240.11 318.37,239.89 319.37,239.68 320.36,239.48 321.36,239.27 322.35,239.07 323.35,238.87 324.34,238.68 325.34,238.49 326.33,238.3 327.32,238.11 328.32,237.92 329.31,237.74 330.31,237.56 331.3,237.38 332.3,237.21 333.29,237.04 334.29,236.87 335.28,236.7 336.27,236.53 337.27,236.37 338.26,236.21 339.26,236.05 340.25,235.89 341.25,235.73 342.24,235.58 343.24,235.43 344.23,235.28 345.22,235.13 346.22,234.98 347.21,234.84 348.21,234.69 349.2,234.55 350.2,234.41 351.19,234.27 352.19,234.14 353.18,234 354.17,233.87 355.17,233.74 356.16,233.61 357.16,233.48 358.15,233.35 359.15,233.23 360.14,233.1 361.14,232.98 362.13,232.86 363.12,232.74 364.12,232.62 365.11,232.5 366.11,232.38 367.1,232.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"80.12\" y1=\"36.53\" x2=\"367.1\" y2=\"323.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.51\" y1=\"363.47\" x2=\"145.51\" y2=\"36.53\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.82\" y1=\"363.47\" x2=\"290.82\" y2=\"36.53\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.51\" y1=\"101.92\" x2=\"181.84\" y2=\"101.92\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.82\" y1=\"247.22\" x2=\"181.84\" y2=\"247.22\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.51\" y1=\"207.9\" x2=\"145.51\" y2=\"213.9\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"290.82\" y1=\"207.9\" x2=\"290.82\" y2=\"213.9\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"374\" y=\"228.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"189.84\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"167.84\" y=\"226.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"145.51\" cy=\"101.92\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"290.82\" cy=\"247.22\" r=\"3\" fill=\"#e11d48\"/><text x=\"93.51\" y=\"93.92\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(-1, 3)</text><text x=\"306.07\" y=\"256.31\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(3, -1)</text><text x=\"126.51\" y=\"226.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><text x=\"295.82\" y=\"204.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><text x=\"187.84\" y=\"105.92\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text><text x=\"163.84\" y=\"251.22\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-1</text><text x=\"78.65\" y=\"56.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"43.8\" y=\"173.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "过两交点作竖直分界线 $x=-1$ 和 $x=3$，结合 $y$ 轴（$x=0$）分四段观察直线在双曲线下方的区域",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "过两交点的分界线 $x=-1$ 与 $x=3$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "两交点对应的纵坐标 $3$ 与 $-1$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "直线在双曲线下方（$y_1<y_2$）的区域：$-1<x<0$ 或 $x>3$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把“$y_1<y_2$”看成“直线在双曲线上方”，会选成反方向的 A。",
        "忘记 $y$ 轴（$x=0$）的分界作用，或者只看一个象限漏掉另一支，会错选 C 或 D。"
      ],
      "summary": "由一次函数与反比例函数图象解不等式：用两个交点的横坐标和 $x=0$ 画三条竖线分四段，谁小就选谁的图象在下面的那两段。",
      "stemIssue": "题干写“一次函数 $y_1=kx+b$ 与反比例函数 $y=\\frac{k}{x}$”，随后又问“$y_1<y_2$”：反比例函数处漏写下标 $2$ 且与一次函数共用系数 $k$（由题图两交点 $(-1,3)$、$(3,-1)$ 可得一次函数为 $y_1=-x+2$，反比例函数为 $y_2=-\\dfrac{3}{x}$，两系数分别是 $-1$ 和 $-3$，并不相等）。按题图上的两交点直接读图比较大小，结论不受影响。"
    },
    "11": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数比例系数 $k$ 的几何意义",
          "content": "过双曲线 $y=\\dfrac{k}{x}$ 上任意一点向一条坐标轴作垂线，该点、垂足和原点围成的直角三角形面积等于 $\\dfrac{1}{2}|k|$。反过来，知道这个直角三角形的面积，就能求出 $|k|$，再根据点所在的象限确定 $k$ 的正负号。"
        },
        {
          "name": "同底等高的三角形面积相等",
          "content": "当一条直线平行于 $x$ 轴时，以该直线上的线段为底，第三个顶点在 $x$ 轴上任意移动，高都不变，三角形面积相等。用来把动顶点 $C$ 换到原点 $O$。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel x$ 轴，点 $C$ 是 $x$ 轴上一点",
          "m": "把点 $C$ 换到 $x$ 轴上的原点 $O$，底边 $AB$ 和高都不变，所以 $S_{\\triangle ABO}=S_{\\triangle ABC}$；同时 $AB\\perp y$ 轴。",
          "at": [
            [
              1,
              "$\\because AB\\parallel x$ 轴，点 $C$ 和原点 $O$ 都在 $x$ 轴上"
            ],
            [
              2,
              "$\\because AB\\parallel x$ 轴，$x$ 轴 $\\perp y$ 轴"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 的面积是 $6$",
          "m": "转化后得到 $S_{\\triangle ABO}=6$，而 $\\triangle ABO$ 正好由 $\\triangle AOD$ 和 $\\triangle BOD$ 拼成。",
          "at": [
            [
              1,
              "$\\therefore S_{\\triangle ABO}=S_{\\triangle ABC}=6$"
            ]
          ]
        },
        {
          "q": "点 $A$ 在双曲线 $y_1=\\frac{2}{x}\\ (x>0)$ 上",
          "m": "可直接用 $k$ 的几何意义算出 $S_{\\triangle AOD}=\\dfrac{1}{2}\\times 2=1$。",
          "at": [
            [
              2,
              "$\\therefore S_{\\triangle AOD}=\\dfrac{1}{2}\\times|2|=1$"
            ]
          ]
        },
        {
          "q": "点 $B$ 在双曲线 $y_2=\\frac{k}{x}\\ (x<0)$ 上",
          "m": "由 $S_{\\triangle BOD}=\\dfrac{1}{2}|k|$ 求 $|k|$；又结合题图点 $B$ 在第二象限，得 $k<0$。",
          "at": [
            [
              3,
              "$\\therefore S_{\\triangle BOD}=\\dfrac{1}{2}|k|$"
            ],
            [
              3,
              "$\\because$ 题图中点 $B$ 在第二象限"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "先求 $|k|$，再定正负。"
        }
      ],
      "idea": "连接 $OA$、$OB$，记 $AB$ 交 $y$ 轴于点 $D$；利用同底等高把 $S_{\\triangle ABC}=6$ 转化为 $S_{\\triangle ABO}=6$，减去第一象限的 $S_{\\triangle AOD}=1$ 得到 $S_{\\triangle BOD}=5$，再用 $k$ 的几何意义求出 $k$。",
      "steps": [
        {
          "title": "连接 $OA$、$OB$，把面积转化为 $S_{\\triangle ABO}$",
          "work": [
            "连接 $OA$、$OB$（图中两条红色虚线），设 $AB$ 与 $y$ 轴交于点 $D$",
            "$\\because AB\\parallel x$ 轴，点 $C$ 和原点 $O$ 都在 $x$ 轴上",
            "$\\therefore\\triangle ABO$ 与 $\\triangle ABC$ 有公共底边 $AB$，且高都等于平行线 $AB$ 与 $x$ 轴之间的距离 $OD$",
            "$\\therefore S_{\\triangle ABO}=S_{\\triangle ABC}=6$（同底等高的三角形面积相等）"
          ],
          "why": "点 $C$ 的具体坐标未知，但点 $C$ 在 $x$ 轴上；把顶点 $C$ 换到原点 $O$，三角形面积不变，就能直接用反比例函数 $k$ 的几何意义。"
        },
        {
          "title": "求 $S_{\\triangle AOD}$ 和 $S_{\\triangle BOD}$",
          "work": [
            "$\\because AB\\parallel x$ 轴，$x$ 轴 $\\perp y$ 轴",
            "$\\therefore AB\\perp y$ 轴，即 $AD\\perp OD$，$BD\\perp OD$（两直线平行，垂直于其中一条的直线也垂直于另一条）",
            "$\\because$ 点 $A$ 在双曲线 $y_1=\\dfrac{2}{x}$ 上，$AD\\perp y$ 轴于点 $D$",
            "$\\therefore S_{\\triangle AOD}=\\dfrac{1}{2}\\times|2|=1$（反比例函数 $k$ 的几何意义，图中蓝色区域）",
            "$\\therefore S_{\\triangle BOD}=S_{\\triangle ABO}-S_{\\triangle AOD}=6-1=5$（图中橙色区域）"
          ],
          "why": "$y$ 轴把 $\\triangle ABO$ 切成了左右两个直角三角形，右边的面积已知是 $1$，剩下的就是左边的面积。"
        },
        {
          "title": "由 $S_{\\triangle BOD}$ 求 $k$",
          "work": [
            "$\\because$ 点 $B$ 在双曲线 $y_2=\\dfrac{k}{x}$ 上，$BD\\perp y$ 轴于点 $D$",
            "$\\therefore S_{\\triangle BOD}=\\dfrac{1}{2}|k|$（反比例函数 $k$ 的几何意义）",
            "$\\therefore\\dfrac{1}{2}|k|=5$",
            "$|k|=10$（两边都乘 $2$）",
            "$\\because$ 题图中点 $B$ 在第二象限，$x<0$ 且 $y>0$",
            "$\\therefore k=xy<0$",
            "$\\therefore k=-10$"
          ],
          "why": "直角三角形面积等于 $|k|$ 的一半，求出 $|k|=10$ 后必须结合象限定出负号。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore k=-10$"
      ],
      "check": "设点 $A$、$B$ 共同的纵坐标为 $y_0>0$，则 $A\\left(\\dfrac{2}{y_0},y_0\\right)$，$B\\left(\\dfrac{k}{y_0},y_0\\right)$（$k<0$），水平边长 $AB=\\dfrac{2}{y_0}-\\dfrac{k}{y_0}=\\dfrac{2-k}{y_0}$。于是 $S_{\\triangle ABC}=\\dfrac{1}{2}\\cdot\\dfrac{2-k}{y_0}\\cdot y_0=\\dfrac{2-k}{2}=6$，解得 $2-k=12$，$k=-10$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把三角形面积公式里的 $\\dfrac{1}{2}$ 漏掉，错算成 $|k|=6$ 再取负，才会得到 $-6$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "计算 $S_{\\triangle AOD}$ 时漏乘 $\\dfrac{1}{2}$ 错算成 $2$，得 $S_{\\triangle BOD}=6-2=4$，再乘 $2$ 取负才会得到 $-8$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$S_{\\triangle BOD}=6-1=5$，所以 $|k|=10$，又点 $B$ 在第二象限，$k=-10$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "忘了减去第一象限内 $\\triangle AOD$ 的面积 $1$，直接把 $6\\times 2$ 取负，才会错得 $-12$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 262.08\"><polygon points=\"300.24,127.28 262.64,202.48 262.64,127.28\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"74.64,127.28 262.64,202.48 262.64,127.28\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"22\" y1=\"202.48\" x2=\"398\" y2=\"202.48\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"262.64\" y1=\"240.08\" x2=\"262.64\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,202.48 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M262.64,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"279.18,31.57 279.86,38.24 280.53,44.41 281.2,50.14 281.87,55.46 282.54,60.43 283.22,65.07 283.89,69.41 284.56,73.49 285.23,77.33 285.91,80.94 286.58,84.36 287.25,87.58 287.92,90.64 288.59,93.53 289.27,96.28 289.94,98.9 290.61,101.39 291.28,103.76 291.95,106.02 292.63,108.19 293.3,110.25 293.97,112.23 294.64,114.13 295.31,115.94 295.99,117.69 296.66,119.36 297.33,120.97 298,122.52 298.67,124.01 299.35,125.45 300.02,126.84 300.69,128.17 301.36,129.46 302.04,130.71 302.71,131.91 303.38,133.08 304.05,134.2 304.72,135.29 305.4,136.35 306.07,137.37 306.74,138.36 307.41,139.33 308.08,140.26 308.76,141.17 309.43,142.05 310.1,142.9 310.77,143.74 311.44,144.54 312.12,145.33 312.79,146.1 313.46,146.84 314.13,147.57 314.81,148.28 315.48,148.97 316.15,149.64 316.82,150.29 317.49,150.93 318.17,151.56 318.84,152.17 319.51,152.76 320.18,153.34 320.85,153.91 321.53,154.46 322.2,155.01 322.87,155.54 323.54,156.05 324.21,156.56 324.89,157.06 325.56,157.54 326.23,158.02 326.9,158.48 327.58,158.94 328.25,159.38 328.92,159.82 329.59,160.25 330.26,160.67 330.94,161.08 331.61,161.48 332.28,161.88 332.95,162.27 333.62,162.65 334.3,163.02 334.97,163.39 335.64,163.75 336.31,164.1 336.98,164.45 337.66,164.79 338.33,165.12 339,165.45 339.67,165.77 340.35,166.09 341.02,166.4 341.69,166.71 342.36,167.01 343.03,167.31 343.71,167.6 344.38,167.89 345.05,168.17 345.72,168.45 346.39,168.72 347.07,168.99 347.74,169.25 348.41,169.51 349.08,169.77 349.75,170.02 350.43,170.27 351.1,170.52 351.77,170.76 352.44,170.99 353.12,171.23 353.79,171.46 354.46,171.69 355.13,171.91 355.8,172.13 356.48,172.35 357.15,172.56 357.82,172.77 358.49,172.98 359.16,173.19 359.84,173.39 360.51,173.59 361.18,173.79 361.85,173.98 362.52,174.17 363.2,174.36 363.87,174.55 364.54,174.73 365.21,174.91 365.88,175.09 366.56,175.27 367.23,175.45 367.9,175.62 368.57,175.79 369.25,175.96 369.92,176.12 370.59,176.29 371.26,176.45 371.93,176.61 372.61,176.77 373.28,176.92 373.95,177.08 374.62,177.23 375.29,177.38 375.97,177.53 376.64,177.68 377.31,177.82 377.98,177.97 378.65,178.11 379.33,178.25 380,178.39 380.67,178.52 381.34,178.66 382.02,178.79 382.69,178.93 383.36,179.06 384.03,179.19 384.7,179.32 385.38,179.44 386.05,179.57 386.72,179.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"33.28,140.84 34.21,140.59 35.14,140.34 36.06,140.08 36.99,139.83 37.92,139.57 38.85,139.31 39.78,139.04 40.71,138.78 41.63,138.51 42.56,138.24 43.49,137.97 44.42,137.69 45.35,137.42 46.28,137.14 47.2,136.86 48.13,136.57 49.06,136.29 49.99,136 50.92,135.71 51.85,135.41 52.77,135.12 53.7,134.82 54.63,134.51 55.56,134.21 56.49,133.9 57.41,133.59 58.34,133.28 59.27,132.96 60.2,132.64 61.13,132.32 62.06,132 62.98,131.67 63.91,131.34 64.84,131.01 65.77,130.67 66.7,130.33 67.63,129.98 68.55,129.64 69.48,129.29 70.41,128.93 71.34,128.58 72.27,128.22 73.19,127.85 74.12,127.49 75.05,127.12 75.98,126.74 76.91,126.36 77.84,125.98 78.76,125.59 79.69,125.2 80.62,124.81 81.55,124.41 82.48,124.01 83.41,123.6 84.33,123.19 85.26,122.78 86.19,122.36 87.12,121.93 88.05,121.51 88.98,121.07 89.9,120.64 90.83,120.19 91.76,119.75 92.69,119.29 93.62,118.84 94.54,118.38 95.47,117.91 96.4,117.44 97.33,116.96 98.26,116.48 99.19,115.99 100.11,115.49 101.04,114.99 101.97,114.49 102.9,113.98 103.83,113.46 104.76,112.94 105.68,112.41 106.61,111.87 107.54,111.33 108.47,110.78 109.4,110.22 110.32,109.66 111.25,109.09 112.18,108.52 113.11,107.93 114.04,107.34 114.97,106.74 115.89,106.14 116.82,105.53 117.75,104.9 118.68,104.28 119.61,103.64 120.54,102.99 121.46,102.34 122.39,101.68 123.32,101 124.25,100.32 125.18,99.63 126.11,98.93 127.03,98.23 127.96,97.51 128.89,96.78 129.82,96.04 130.75,95.29 131.67,94.53 132.6,93.76 133.53,92.98 134.46,92.19 135.39,91.38 136.32,90.56 137.24,89.74 138.17,88.9 139.1,88.04 140.03,87.18 140.96,86.3 141.89,85.4 142.81,84.5 143.74,83.57 144.67,82.64 145.6,81.69 146.53,80.72 147.45,79.74 148.38,78.74 149.31,77.73 150.24,76.7 151.17,75.65 152.1,74.59 153.02,73.51 153.95,72.4 154.88,71.28 155.81,70.14 156.74,68.98 157.67,67.8 158.59,66.6 159.52,65.38 160.45,64.13 161.38,62.87 162.31,61.57 163.24,60.26 164.16,58.92 165.09,57.55 166.02,56.16 166.95,54.74 167.88,53.29 168.8,51.82 169.73,50.31 170.66,48.78 171.59,47.21 172.52,45.61 173.45,43.98 174.37,42.31 175.3,40.61 176.23,38.87 177.16,37.09 178.09,35.28 179.02,33.42 179.94,31.52 180.87,29.58 181.8,27.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.24\" y1=\"127.28\" x2=\"74.64\" y2=\"127.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.24\" y1=\"127.28\" x2=\"168.64\" y2=\"202.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"74.64\" y1=\"127.28\" x2=\"168.64\" y2=\"202.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"262.64\" y1=\"202.48\" x2=\"300.24\" y2=\"127.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"262.64\" y1=\"202.48\" x2=\"74.64\" y2=\"127.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"220.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"270.64\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"248.64\" y=\"218.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"270.64,127.28 270.64,135.28 262.64,135.28\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"300.24\" cy=\"127.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.24\" y=\"119.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"74.64\" cy=\"127.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"57.64\" y=\"121.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"168.64\" cy=\"202.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"162.64\" y=\"220.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"262.64\" cy=\"127.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"246.64\" y=\"121.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
          "caption": "连接 $OA$、$OB$ 并记 $AB$ 与 $y$ 轴的交点为 $D$，利用同底等高把 $\\triangle ABC$ 的面积转化为 $\\triangle ABO$ 的面积",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新添连线 $OA$、$OB$ 及交点 $D$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AOD$，面积为 $\\dfrac{1}{2}\\times2=1$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle BOD$，面积为 $6-1=5$"
            }
          ]
        }
      ],
      "pitfalls": [
        "忘记减去第一象限内 $\\triangle AOD$ 的面积 $1$，直接用 $\\dfrac{1}{2}|k|=6$，会错选 D。",
        "求出 $|k|=10$ 后忘记看点 $B$ 在第二象限需要加负号。"
      ],
      "summary": "双曲线上与坐标轴平行的弦配坐标轴上动点求面积：把动点移到原点，用坐标轴把三角形切成两个直角三角形，再用 $\\dfrac{1}{2}|k|$ 列式。"
    },
    "12": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一线三垂直相似模型",
          "content": "一条直线上有三个直角顶点（或者正方形的边与内部垂直线段构成两个相邻直角三角形），利用“同角的余角相等”可证两个直角三角形相似。本题中直角在点 $E$、$F$ 处形成两次“一线三垂直”。"
        },
        {
          "name": "用公式法解一元二次方程",
          "content": "一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）在 $b^2-4ac\\ge 0$ 时，根为 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。列出的比例式化简成不能十字相乘的一元二次方程时用。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边都相等且等于 $1$，四个角都是 $90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形，$AB=1$"
            ]
          ]
        },
        {
          "q": "四边形 $EFGH$ 由两个正方形组成",
          "m": "四边形 $EFGH$ 是长宽比为 $2:1$ 的矩形，即 $FG=2EF$，且 $\\angle HEF=\\angle EFG=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $EFGH$ 由两个正方形组成"
            ]
          ]
        },
        {
          "q": "点 $A$、$H$、$E$ 在同一条直线上",
          "src": "题图",
          "m": "因为 $A$、$H$、$E$ 共线且 $\\angle HEF=90^\\circ$，所以 $\\angle AEF=90^\\circ$，这是证明 $\\triangle ABE\\sim\\triangle ECF$ 的关键。",
          "at": [
            [
              2,
              "$\\because$ 由题图知点 $A$、$H$、$E$ 在同一条直线上，$\\angle HEF=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $BE$ 的长",
          "m": "直接设 $BE=x$，用相似把各边都用 $x$ 表示出来列方程。"
        }
      ],
      "idea": "直接设 $BE=x$，利用一线三垂直证明 $\\triangle ABE\\sim\\triangle ECF\\sim\\triangle FDG$；先由 $FG=2EF$ 把 $DF$ 和 $CF$ 用 $x$ 表示出来，再由 $\\triangle ABE\\sim\\triangle ECF$ 列出关于 $x$ 的一元二次方程求解。",
      "steps": [
        {
          "title": "整理正方形和矩形的边角关系",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，$AB=1$",
            "$\\therefore AB=BC=CD=DA=1$，$\\angle B=\\angle C=\\angle D=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because$ 四边形 $EFGH$ 由两个正方形组成",
            "$\\therefore$ 四边形 $EFGH$ 是矩形，$\\angle HEF=\\angle EFG=90^\\circ$，$FG=2EF$（两个全等正方形并排拼成长是宽的 $2$ 倍的矩形）"
          ],
          "why": "先写清所有直角和 $FG=2EF$ 这组 $2:1$ 的边长关系，后面证明相似和算相似比都要用。"
        },
        {
          "title": "证明 $\\triangle ABE\\sim\\triangle ECF\\sim\\triangle FDG$",
          "work": [
            "$\\because$ 由题图知点 $A$、$H$、$E$ 在同一条直线上，$\\angle HEF=90^\\circ$",
            "$\\therefore\\angle AEF=90^\\circ$",
            "$\\therefore\\angle AEB+\\angle CEF=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在直角三角形 $ABE$（图中蓝色区域）中，$\\angle B=90^\\circ$，$\\therefore\\angle AEB+\\angle BAE=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle BAE=\\angle CEF$（同角的余角相等，图中红色单弧角）",
            "又 $\\because\\angle B=\\angle C=90^\\circ$",
            "$\\therefore\\triangle ABE\\sim\\triangle ECF$（两角分别相等的两个三角形相似）",
            "在点 $F$ 处，$\\angle EFG=90^\\circ$，$\\therefore\\angle EFC+\\angle DFG=90^\\circ$（平角是 $180^\\circ$）；在直角三角形 $ECF$（图中橙色区域）中，$\\angle EFC+\\angle CEF=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle CEF=\\angle DFG$（同角的余角相等，图中红色单弧角）",
            "又 $\\because\\angle C=\\angle D=90^\\circ$",
            "$\\therefore\\triangle ECF\\sim\\triangle FDG$（两角分别相等的两个三角形相似）"
          ],
          "why": "在点 $E$ 和点 $F$ 处各出现一个直角顶点压在正方形的边上，这是典型的两次“一线三垂直”。"
        },
        {
          "title": "设 $BE=x$，用 $x$ 表示 $EC$、$DF$、$CF$",
          "work": [
            "设 $BE=x$（$0<x<1$），则 $EC=BC-BE=1-x$",
            "$\\because\\triangle ECF\\sim\\triangle FDG$（图中橙色与绿色区域）",
            "$\\therefore\\dfrac{EC}{FD}=\\dfrac{EF}{FG}$（相似三角形的对应边成比例）",
            "代入 $FG=2EF$，得 $\\dfrac{1-x}{FD}=\\dfrac{1}{2}$",
            "$\\therefore FD=2(1-x)=2-2x$（交叉相乘）",
            "$\\therefore CF=CD-FD=1-(2-2x)=2x-1$"
          ],
          "why": "借 $FG:EF=2:1$ 这个已知相似比，把 $CD$ 边上的 $FD$ 和 $CF$ 全都换成含 $x$ 的式子。"
        },
        {
          "title": "用 $\\triangle ABE\\sim\\triangle ECF$ 列方程求 $x$",
          "work": [
            "$\\because\\triangle ABE\\sim\\triangle ECF$",
            "$\\therefore\\dfrac{AB}{EC}=\\dfrac{BE}{CF}$（相似三角形的对应边成比例）",
            "$\\dfrac{1}{1-x}=\\dfrac{x}{2x-1}$（代入 $AB=1$，$EC=1-x$，$BE=x$，$CF=2x-1$）",
            "$2x-1=x(1-x)$（交叉相乘）",
            "$2x-1=x-x^2$（去括号）",
            "$x^2+x-1=0$（移项、合并同类项）",
            "$x=\\dfrac{-1\\pm\\sqrt{1^2-4\\times 1\\times(-1)}}{2\\times 1}=\\dfrac{-1\\pm\\sqrt{5}}{2}$（一元二次方程求根公式）",
            "$\\because x>0$，$\\therefore x=\\dfrac{\\sqrt{5}-1}{2}$，即 $BE=\\dfrac{\\sqrt{5}-1}{2}$"
          ],
          "why": "用第二组相似建立起关于 $x$ 的等式，解出正根就是所求线段 $BE$ 的长。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "即 $BE=\\dfrac{\\sqrt{5}-1}{2}$"
      ],
      "check": "当 $BE=\\dfrac{\\sqrt{5}-1}{2}$ 时，$EC=1-\\dfrac{\\sqrt{5}-1}{2}=\\dfrac{3-\\sqrt{5}}{2}$，$CF=2BE-1=\\sqrt{5}-2$。检验比例：$\\dfrac{AB}{EC}=\\dfrac{2}{3-\\sqrt{5}}=\\dfrac{3+\\sqrt{5}}{2}$；$\\dfrac{BE}{CF}=\\dfrac{\\sqrt{5}-1}{2(\\sqrt{5}-2)}=\\dfrac{(\\sqrt{5}-1)(\\sqrt{5}+2)}{2}=\\dfrac{3+\\sqrt{5}}{2}$，两边相等；且由 $4=\\sqrt{16}<\\sqrt{20}=2\\sqrt{5}<\\sqrt{25}=5$ 得 $0<DG=2CF=2\\sqrt{5}-4<1$，点 $G$ 确在边 $DA$ 上，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "用求根公式时漏除以 $2$，把 $\\dfrac{\\sqrt{5}-1}{2}$ 错写成 $\\sqrt{5}-1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "算成了 $2EC=3-\\sqrt{5}$（即 $DF$ 的长），不是 $BE$ 的长。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\dfrac{3-\\sqrt{5}}{2}$ 是 $CE$ 的长。如果设 $CE=a$ 算出 $a=\\dfrac{3-\\sqrt{5}}{2}$ 后忘了用 $1-a$ 求 $BE$，就会错选 C。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "解方程 $x^2+x-1=0$ 取正根得 $BE=\\dfrac{\\sqrt{5}-1}{2}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 355.42\"><polygon points=\"63.22,292.2 292.2,292.2 292.2,150.68\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"292.2,150.68 292.2,63.22 238.15,63.22\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"238.15,63.22 63.22,63.22 63.22,171.33\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"63.22,292.2 292.2,292.2 292.2,63.22 63.22,63.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"292.2,150.68 238.15,63.22 63.22,171.33 117.27,258.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.68\" y1=\"117.27\" x2=\"204.74\" y2=\"204.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.22\" y1=\"292.2\" x2=\"117.27\" y2=\"258.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"283.2,292.2 283.2,283.2 292.2,283.2\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"292.2,72.22 283.2,72.22 283.2,63.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"72.22,63.22 72.22,72.22 63.22,72.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"284.55,155.41 279.82,147.76 287.47,143.03\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"242.88,70.87 235.22,75.6 230.49,67.95\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M81.93,280.64 A22,22 0 0,1 85.22,292.2\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M282.74,135.37 A18,18 0 0,1 292.2,132.68\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M222.84,72.68 A18,18 0 0,1 220.15,63.22\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"63.22\" cy=\"292.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.22\" y=\"306.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"292.2\" cy=\"292.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"298.2\" y=\"306.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"292.2\" cy=\"63.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"298.2\" y=\"57.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"63.22\" cy=\"63.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.22\" y=\"57.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"292.2\" cy=\"150.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.2\" y=\"154.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"238.15\" cy=\"63.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"234.15\" y=\"53.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"63.22\" cy=\"171.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.22\" y=\"176.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"117.27\" cy=\"258.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.27\" y=\"275.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
          "caption": "利用 $A$、$H$、$E$ 共线与一线三垂直，得到三个相似直角三角形 $\\triangle ABE\\sim\\triangle ECF\\sim\\triangle FDG$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "矩形的直角 $\\angle AEF$、$\\angle EFG$ 及三个相等的锐角 $\\angle BAE=\\angle CEF=\\angle DFG$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "直角三角形 $\\triangle ABE$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "直角三角形 $\\triangle ECF$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "直角三角形 $\\triangle FDG$（与 $\\triangle ECF$ 的相似比为 $2:1$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "设 $CE=a$ 列方程解出 $a=\\dfrac{3-\\sqrt{5}}{2}$ 后忘记题目问的是 $BE=1-a$，会错选 C。",
        "写 $\\triangle ABE\\sim\\triangle ECF$ 的比例式时把对应边顺序写反，会列错方程。"
      ],
      "summary": "正方形中嵌套垂直矩形求边长：抓住边上的直角用“一线三垂直”证连锁相似，设未知数把各段边长表示出来，再由相似比列方程。",
      "stemIssue": "题干文字未注明“点 $A$、$H$、$E$ 在同一条直线上”，该条件需结合题图读取（题图中线段 $AH$ 与 $HE$ 顺次连成一条直线；若无此共线条件，则线段 $BE$ 的长度不唯一）。"
    },
    "13": {
      "answer": "$\\dfrac{210}{11}$",
      "knowledge": [
        {
          "name": "用同一个字母表示多个未知量",
          "content": "已知几个字母之间的连比或相继的比时，可以把最后一个字母当作基准，把前面的字母都用同一个字母表示出来，再代入分式约去这个字母。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=20$",
          "m": "两边都乘 $b$ 得 $a=20b$。",
          "at": [
            [
              1,
              "$\\because\\dfrac{a}{b}=20$"
            ]
          ]
        },
        {
          "q": "$\\frac{b}{c}=10$",
          "m": "两边都乘 $c$ 得 $b=10c$，再代入 $a=20b$ 就把 $a$、$b$ 全换成含 $c$ 的式子。",
          "at": [
            [
              1,
              "$\\because\\dfrac{b}{c}=10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a+b}{b+c}$ 的值",
          "m": "把分子、分母都写成只含 $c$ 的式子，再约去 $c$。"
        }
      ],
      "idea": "把 $b$ 和 $a$ 都用 $c$ 表示出来，代入 $\\dfrac{a+b}{b+c}$ 合并后约去 $c$。",
      "steps": [
        {
          "title": "把 $a$、$b$ 都用 $c$ 表示",
          "work": [
            "$\\because\\dfrac{b}{c}=10$（分母 $c\\ne 0$）",
            "$\\therefore b=10c$（两边都乘 $c$）",
            "$\\because\\dfrac{a}{b}=20$",
            "$\\therefore a=20b=20\\times 10c=200c$（代入 $b=10c$）"
          ],
          "why": "原式里有 $a$、$b$、$c$ 三个字母，统一换成同一个字母 $c$ 才能合并约分。"
        },
        {
          "title": "代入化简求值",
          "work": [
            "$\\dfrac{a+b}{b+c}=\\dfrac{200c+10c}{10c+c}$（代入 $a=200c$，$b=10c$）",
            "$=\\dfrac{210c}{11c}$（分子、分母分别合并同类项）",
            "$=\\dfrac{210}{11}$（因为 $c\\ne 0$，分子分母同除以 $c$）"
          ],
          "why": "把 $a$、$b$ 都换成含 $c$ 的式子后，分子分母就能合并同类项并约去 $c$；且 $210$ 与 $11$ 互质，结果已是最简分数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=\\dfrac{210}{11}$"
      ],
      "check": "取 $c=1$，则 $b=10$，$a=200$，代入得 $\\dfrac{200+10}{10+1}=\\dfrac{210}{11}$，正确。",
      "pitfalls": [
        "把 $a=20b$ 误算成 $a=20c$，忘记再乘 $10$，会错填 $\\dfrac{30}{11}$。"
      ],
      "summary": "连环比求分式值：选定一个基准字母，把其余字母依次用该基准字母表示，再代入约分。"
    },
    "14": {
      "answer": "$1$",
      "knowledge": [
        {
          "name": "反比例函数的定义",
          "content": "形如 $y=\\dfrac{a}{x}$ 或 $y=ax^{-1}$（其中 $a$ 是常数且 $a\\ne 0$）的函数叫反比例函数。用定义求待定字母的值时，必须同时检查两条：一是 $x$ 的指数等于 $-1$，二是系数不等于 $0$。"
        }
      ],
      "keys": [
        {
          "q": "$y=(k^2+k)x^{k^2-k-1}$",
          "m": "系数是 $k^2+k$，自变量 $x$ 的指数是 $k^2-k-1$。",
          "at": [
            [
              1,
              "$k^2-k-1=-1$"
            ],
            [
              1,
              "$k^2+k\\ne 0$"
            ]
          ]
        },
        {
          "q": "是反比例函数",
          "m": "同时要求指数等于 $-1$ 且系数不等于 $0$，缺一不可。",
          "at": [
            [
              1,
              "$\\because$ 函数 $y=(k^2+k)x^{k^2-k-1}$ 是反比例函数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "求出满足指数条件的 $k$ 后，一定要代回系数检验是否不为 $0$。"
        }
      ],
      "idea": "根据反比例函数的定义列出“指数等于 $-1$”和“系数不等于 $0$”两个条件，解方程并检验舍去使系数为 $0$ 的值。",
      "steps": [
        {
          "title": "由定义列条件并解出 $k$",
          "work": [
            "$\\because$ 函数 $y=(k^2+k)x^{k^2-k-1}$ 是反比例函数",
            "$\\therefore$ 必须同时满足 $k^2-k-1=-1$ 且 $k^2+k\\ne 0$（反比例函数的定义）",
            "由 $k^2-k-1=-1$，移项得 $k^2-k=0$",
            "$k(k-1)=0$（提公因式因式分解）",
            "$\\therefore k_1=0$，$k_2=1$"
          ],
          "why": "先把指数条件解出来，得到 $k$ 的两个候选值。"
        },
        {
          "title": "代入系数检验，舍去不合题意的解",
          "work": [
            "当 $k=0$ 时，系数 $k^2+k=0^2+0=0$，不符合 $k^2+k\\ne 0$，故 $k=0$ 舍去",
            "当 $k=1$ 时，系数 $k^2+k=1^2+1=2\\ne 0$，符合要求",
            "$\\therefore k=1$"
          ],
          "why": "如果系数变成 $0$，函数就是 $y=0$，不再是反比例函数。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore k=1$"
      ],
      "check": "把 $k=1$ 代回原式得 $y=(1+1)x^{1-1-1}=2x^{-1}=\\dfrac{2}{x}$，确实是反比例函数。",
      "pitfalls": [
        "只解 $k^2-k-1=-1$ 就把 $0$ 和 $1$ 都填上去，漏检系数 $k^2+k\\ne 0$，会错填“$0$ 或 $1$”。"
      ],
      "summary": "用反比例函数定义求字母的值：牢记两件事，指数等于 $-1$ 且系数不等于 $0$，解完一定要检验系数。"
    },
    "15": {
      "answer": "$-3$",
      "knowledge": [
        {
          "name": "反比例函数与正比例函数交点的对称性",
          "content": "过原点的直线与双曲线 $y=\\dfrac{k}{x}$ 的两个交点关于原点 $O$ 中心对称，原点 $O$ 是两交点连线的中点。"
        },
        {
          "name": "反比例函数比例系数 $k$ 的几何意义",
          "content": "过双曲线 $y=\\dfrac{k}{x}$ 上一点向坐标轴作垂线，该点、垂足与原点组成的直角三角形面积为 $\\dfrac{1}{2}|k|$；再根据双曲线所在象限判断 $k$ 的正负。"
        }
      ],
      "keys": [
        {
          "q": "直线 $AB$ 经过原点 $O$，与双曲线 $y=\\frac{k}{x}\\ (k\\ne 0)$ 交于 $A$、$B$ 两点",
          "m": "交点 $A$ 与点 $B$ 关于原点 $O$ 对称，所以 $OA=OB$，点 $O$ 是 $AB$ 的中点。",
          "at": [
            [
              1,
              "$\\therefore$ 点 $A$ 与点 $B$ 关于原点 $O$ 对称，即 $OA=OB$"
            ]
          ]
        },
        {
          "q": "$AC\\perp y$ 轴于点 $C$",
          "m": "$\\triangle AOC$ 是直角三角形，面积正好等于 $\\dfrac{1}{2}|k|$。",
          "at": [
            [
              2,
              "$\\because$ 点 $A$ 在双曲线 $y=\\dfrac{k}{x}$ 上，$AC\\perp y$ 轴于点 $C$"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 的面积是 $3$",
          "m": "因为 $OA=OB$，$\\triangle AOC$ 和 $\\triangle BOC$ 等底同高，各自面积都是 $3$ 的一半，即 $\\dfrac{3}{2}$。",
          "at": [
            [
              1,
              "$\\therefore S_{\\triangle AOC}=S_{\\triangle BOC}=\\dfrac{1}{2}S_{\\triangle ABC}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "q": "双曲线位于第二、四象限",
          "src": "题图",
          "m": "双曲线在第二、四象限，说明 $k<0$，求完 $|k|$ 后要取负数。",
          "at": [
            [
              2,
              "$\\because$ 题图中双曲线位于第二、四象限"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "由 $\\dfrac{1}{2}|k|=S_{\\triangle AOC}$ 求出 $|k|$，再结合象限定符号。"
        }
      ],
      "idea": "先利用对称性得到 $OA=OB$，推出 $\\triangle AOC$ 的面积是 $\\triangle ABC$ 面积的一半；再由 $k$ 的几何意义求出 $|k|$，最后看双曲线所在象限确定 $k$ 为负数。",
      "steps": [
        {
          "title": "用中心对称求 $S_{\\triangle AOC}$",
          "work": [
            "$\\because$ 过原点的直线 $AB$ 与双曲线 $y=\\dfrac{k}{x}$ 都关于原点 $O$ 中心对称",
            "$\\therefore$ 点 $A$ 与点 $B$ 关于原点 $O$ 对称，即 $OA=OB$（图中红色单刻度）",
            "$\\triangle AOC$（图中蓝色区域）与 $\\triangle BOC$（图中橙色区域）有公共顶点 $C$，底边 $OA$、$OB$ 在同一直线上且 $OA=OB$，所以两三角形等底同高",
            "$\\therefore S_{\\triangle AOC}=S_{\\triangle BOC}=\\dfrac{1}{2}S_{\\triangle ABC}=\\dfrac{3}{2}$（等底同高的三角形面积相等）"
          ],
          "why": "先由中点 $O$ 把大三角形面积平分，就能得到直角三角形 $AOC$ 的面积。"
        },
        {
          "title": "用 $k$ 的几何意义求 $k$",
          "work": [
            "$\\because$ 点 $A$ 在双曲线 $y=\\dfrac{k}{x}$ 上，$AC\\perp y$ 轴于点 $C$",
            "$\\therefore S_{\\triangle AOC}=\\dfrac{1}{2}|k|$（反比例函数 $k$ 的几何意义）",
            "$\\therefore\\dfrac{1}{2}|k|=\\dfrac{3}{2}$",
            "$|k|=3$（两边都乘 $2$）",
            "$\\because$ 题图中双曲线位于第二、四象限",
            "$\\therefore k<0$",
            "$\\therefore k=-3$"
          ],
          "why": "双曲线在第二、四象限时 $k$ 一定是负数，不要漏掉负号。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore k=-3$"
      ],
      "check": "设 $A(a,b)$（$a<0$，$b>0$），则 $B(-a,-b)$，$C(0,b)$。$\\triangle ABC$ 以水平线段 $AC$ 为底（长 $-a$），点 $B$ 到直线 $AC$（$y=b$）的竖直距离为 $b-(-b)=2b$，故 $S_{\\triangle ABC}=\\dfrac{1}{2}\\times(-a)\\times 2b=-ab=3$，即 $k=ab=-3$，正确。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 361.33\"><polygon points=\"120,87.33 190,180.67 190,87.33\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"260,274 190,180.67 190,87.33\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"22\" y1=\"180.67\" x2=\"358\" y2=\"180.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"190\" y1=\"339.33\" x2=\"190\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,180.67 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M190,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"36,138.24 36.69,138.05 37.39,137.86 38.08,137.66 38.78,137.46 39.47,137.26 40.17,137.06 40.86,136.86 41.55,136.66 42.25,136.45 42.94,136.24 43.64,136.03 44.33,135.82 45.02,135.6 45.72,135.38 46.41,135.17 47.11,134.94 47.8,134.72 48.5,134.5 49.19,134.27 49.88,134.04 50.58,133.81 51.27,133.57 51.97,133.34 52.66,133.1 53.35,132.85 54.05,132.61 54.74,132.36 55.44,132.11 56.13,131.86 56.83,131.61 57.52,131.35 58.21,131.09 58.91,130.83 59.6,130.56 60.3,130.3 60.99,130.02 61.68,129.75 62.38,129.47 63.07,129.19 63.77,128.91 64.46,128.62 65.16,128.34 65.85,128.04 66.54,127.75 67.24,127.45 67.93,127.14 68.63,126.84 69.32,126.53 70.01,126.22 70.71,125.9 71.4,125.58 72.1,125.25 72.79,124.93 73.48,124.59 74.18,124.26 74.87,123.92 75.57,123.57 76.26,123.22 76.96,122.87 77.65,122.52 78.34,122.15 79.04,121.79 79.73,121.42 80.43,121.04 81.12,120.66 81.81,120.28 82.51,119.89 83.2,119.49 83.9,119.09 84.59,118.69 85.29,118.27 85.98,117.86 86.67,117.44 87.37,117.01 88.06,116.58 88.76,116.14 89.45,115.69 90.15,115.24 90.84,114.78 91.53,114.32 92.23,113.84 92.92,113.37 93.62,112.88 94.31,112.39 95,111.89 95.7,111.39 96.39,110.87 97.09,110.35 97.78,109.82 98.48,109.28 99.17,108.74 99.86,108.18 100.56,107.62 101.25,107.05 101.95,106.47 102.64,105.88 103.33,105.28 104.03,104.67 104.72,104.05 105.42,103.43 106.11,102.79 106.81,102.14 107.5,101.48 108.19,100.8 108.89,100.12 109.58,99.42 110.28,98.72 110.97,98 111.66,97.27 112.36,96.52 113.05,95.76 113.75,94.99 114.44,94.2 115.14,93.4 115.83,92.58 116.52,91.75 117.22,90.9 117.91,90.04 118.61,89.16 119.3,88.26 119.99,87.34 120.69,86.41 121.38,85.45 122.08,84.48 122.77,83.49 123.47,82.47 124.16,81.44 124.85,80.38 125.55,79.3 126.24,78.2 126.94,77.07 127.63,75.92 128.32,74.74 129.02,73.53 129.71,72.3 130.41,71.03 131.1,69.74 131.8,68.42 132.49,67.06 133.18,65.68 133.88,64.25 134.57,62.8 135.27,61.3 135.96,59.77 136.65,58.2 137.35,56.58 138.04,54.92 138.74,53.22 139.43,51.47 140.13,49.67 140.82,47.82 141.51,45.92 142.21,43.96 142.9,41.95 143.6,39.87 144.29,37.74 144.98,35.53 145.68,33.26 146.37,30.91 147.07,28.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"232.93,332.84 233.63,330.42 234.32,328.07 235.02,325.8 235.71,323.6 236.4,321.46 237.1,319.38 237.79,317.37 238.49,315.41 239.18,313.51 239.88,311.66 240.57,309.86 241.26,308.11 241.96,306.41 242.65,304.75 243.35,303.14 244.04,301.56 244.73,300.03 245.43,298.54 246.12,297.08 246.82,295.66 247.51,294.27 248.2,292.91 248.9,291.59 249.59,290.3 250.29,289.04 250.98,287.8 251.68,286.6 252.37,285.42 253.06,284.26 253.76,283.14 254.45,282.03 255.15,280.95 255.84,279.9 256.53,278.86 257.23,277.85 257.92,276.85 258.62,275.88 259.31,274.93 260.01,273.99 260.7,273.08 261.39,272.18 262.09,271.3 262.78,270.43 263.48,269.58 264.17,268.75 264.87,267.93 265.56,267.13 266.25,266.35 266.95,265.57 267.64,264.81 268.34,264.07 269.03,263.34 269.72,262.62 270.42,261.91 271.11,261.21 271.81,260.53 272.5,259.86 273.19,259.2 273.89,258.55 274.58,257.91 275.28,257.28 275.97,256.66 276.67,256.05 277.36,255.45 278.05,254.86 278.75,254.28 279.44,253.71 280.14,253.15 280.83,252.6 281.52,252.05 282.22,251.51 282.91,250.98 283.61,250.46 284.3,249.95 285,249.44 285.69,248.94 286.38,248.45 287.08,247.97 287.77,247.49 288.47,247.02 289.16,246.55 289.85,246.09 290.55,245.64 291.24,245.2 291.94,244.76 292.63,244.32 293.33,243.9 294.02,243.48 294.71,243.06 295.41,242.65 296.1,242.24 296.8,241.84 297.49,241.45 298.19,241.06 298.88,240.67 299.57,240.29 300.27,239.92 300.96,239.55 301.66,239.18 302.35,238.82 303.04,238.46 303.74,238.11 304.43,237.76 305.13,237.42 305.82,237.08 306.51,236.74 307.21,236.41 307.9,236.08 308.6,235.75 309.29,235.43 309.99,235.12 310.68,234.8 311.37,234.49 312.07,234.19 312.76,233.89 313.46,233.59 314.15,233.29 314.84,233 315.54,232.71 316.23,232.42 316.93,232.14 317.62,231.86 318.32,231.58 319.01,231.31 319.7,231.04 320.4,230.77 321.09,230.5 321.79,230.24 322.48,229.98 323.17,229.72 323.87,229.47 324.56,229.22 325.26,228.97 325.95,228.72 326.65,228.48 327.34,228.24 328.03,228 328.73,227.76 329.42,227.53 330.12,227.29 330.81,227.06 331.5,226.84 332.2,226.61 332.89,226.39 333.59,226.17 334.28,225.95 334.98,225.73 335.67,225.52 336.36,225.3 337.06,225.09 337.75,224.88 338.45,224.68 339.14,224.47 339.84,224.27 340.53,224.07 341.22,223.87 341.92,223.67 342.61,223.48 343.31,223.28 344,223.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71\" y1=\"22\" x2=\"309\" y2=\"339.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"120\" y1=\"87.33\" x2=\"190\" y2=\"87.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260\" y1=\"274\" x2=\"190\" y2=\"87.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"198.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"198\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"176\" y=\"196.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"182,87.33 182,95.33 190,95.33\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"150.2\" y1=\"137.6\" x2=\"159.8\" y2=\"130.4\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"229.8\" y1=\"223.73\" x2=\"220.2\" y2=\"230.93\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"120\" cy=\"87.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"98\" y=\"84.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"260\" cy=\"274\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"268\" y=\"286\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"190\" cy=\"87.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"197\" y=\"82.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text></svg>",
          "caption": "点 $A$、$B$ 关于原点 $O$ 对称，$O$ 是 $AB$ 的中点，$\\triangle AOC$ 与 $\\triangle BOC$ 等底同高",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "对称得到相等的两段 $OA=OB$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AOC$，面积等于 $\\dfrac{1}{2}|k|$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle BOC$，与 $\\triangle AOC$ 面积相等"
            }
          ]
        }
      ],
      "pitfalls": [
        "忘记看双曲线在第二、四象限，漏掉负号错填 $3$。",
        "把 $\\triangle ABC$ 的面积直接当成 $\\dfrac{1}{2}|k|$，算成 $k=-6$；其实 $S_{\\triangle ABC}=|k|$。"
      ],
      "summary": "过原点的直线与双曲线交于 $A$、$B$，向坐标轴作垂线形成 $\\triangle ABC$ 时，利用 $OA=OB$ 把面积减半得 $S_{\\triangle AOC}=\\dfrac{1}{2}|k|$，再看象限定符号。"
    },
    "16": {
      "answer": "$2\\sqrt{2}$ 或 $\\frac{8\\sqrt{2}}{3}$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形有一组角相等，且夹这组角的两边对应成比例，那么这两个三角形相似。当题目说“顶点为……的三角形与顶点为……的三角形相似”而没有用“$\\sim$”固定对应顺序时，必须把夹相等角的两边的两种对应顺序分别讨论。"
        },
        {
          "name": "正方形的对角线性质",
          "content": "边长为 $a$ 的正方形，对角线长为 $\\sqrt{2}a$，且对角线平分一组对角，与每条边的夹角都是 $45^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$，边长为 $4$",
          "m": "四条边都是 $4$，对角线 $BD=4\\sqrt{2}$，且 $\\angle ABF=\\angle EDF=45^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore AB=CD=4$"
            ],
            [
              1,
              "$BD=\\sqrt{4^2+4^2}=4\\sqrt{2}$"
            ],
            [
              1,
              "$\\angle ABF=\\angle EDF=45^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $E$ 是边 $CD$ 上的中点",
          "m": "得到 $DE=\\dfrac{1}{2}CD=2$。",
          "at": [
            [
              1,
              "$\\therefore DE=\\dfrac{1}{2}CD=2$"
            ]
          ]
        },
        {
          "q": "顶点为 $A$、$B$、$F$ 的三角形与顶点为 $D$、$E$、$F$ 的三角形相似",
          "m": "没有用符号“$\\sim$”写死对应顶点，必须分两种对应顺序讨论，不能漏解。",
          "at": [
            [
              2,
              "情况①：$\\triangle BAF_1\\sim\\triangle DEF_1$"
            ],
            [
              3,
              "情况②：$\\triangle BAF_2\\sim\\triangle DF_2E$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BF$ 的值",
          "m": "设 $BF=x$，按两种对应情况分别列比例式求 $x$。"
        }
      ],
      "idea": "先由正方形性质算出 $BD=4\\sqrt{2}$、$DE=2$，并找到相等的固定角 $\\angle ABF=\\angle EDF=45^\\circ$；设 $BF=x$，分 $\\triangle BAF\\sim\\triangle DEF$ 和 $\\triangle BAF\\sim\\triangle DFE$ 两种对应情况列比例式求解，并核实是否存在其他角对应方式。",
      "steps": [
        {
          "title": "先求出定长与固定相等角",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，边长为 $4$",
            "$\\therefore AB=CD=4$，$\\angle BCD=90^\\circ$，$BD=\\sqrt{4^2+4^2}=4\\sqrt{2}$（勾股定理）",
            "$\\angle ABF=\\angle EDF=45^\\circ$（正方形的对角线平分内角，图中两处绿色角弧）",
            "$\\because$ 点 $E$ 是边 $CD$ 的中点",
            "$\\therefore DE=\\dfrac{1}{2}CD=2$",
            "设 $BF=x$（$0<x<4\\sqrt{2}$），则 $DF=BD-BF=4\\sqrt{2}-x$"
          ],
          "why": "两个三角形里已经有了一组确定的 $45^\\circ$ 角，而且夹这组角的四条边分别是 $BA=4$、$BF=x$ 和 $DE=2$、$DF=4\\sqrt{2}-x$，全都能用 $x$ 表示。"
        },
        {
          "title": "情况①：当 $\\angle ABF$ 与 $\\angle EDF$ 对应，且 $BA$ 对应 $DE$（即 $\\triangle BAF_1\\sim\\triangle DEF_1$）",
          "work": [
            "情况①：$\\triangle BAF_1\\sim\\triangle DEF_1$（第一幅图中蓝色与橙色区域，此时 $F_1$ 为 $AE$ 与 $BD$ 的交点）",
            "$\\therefore\\dfrac{BA}{DE}=\\dfrac{BF_1}{DF_1}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{2}=\\dfrac{x}{4\\sqrt{2}-x}$（代入 $BA=4$，$DE=2$，$BF_1=x$，$DF_1=4\\sqrt{2}-x$）",
            "$2=\\dfrac{x}{4\\sqrt{2}-x}$",
            "$2(4\\sqrt{2}-x)=x$（两边都乘 $4\\sqrt{2}-x$）",
            "$8\\sqrt{2}-2x=x$（去括号）",
            "$3x=8\\sqrt{2}$（移项、合并同类项）",
            "$x=\\dfrac{8\\sqrt{2}}{3}$（满足 $0<\\dfrac{8\\sqrt{2}}{3}<4\\sqrt{2}$）"
          ],
          "why": "夹 $45^\\circ$ 角的两条边分别是定边和动边，第一种对应是定边对定边（$BA$ 对 $DE$）、动边对动边（$BF$ 对 $DF$）。"
        },
        {
          "title": "情况②：当 $\\angle ABF$ 与 $\\angle EDF$ 对应，且 $BA$ 对应 $DF$（即 $\\triangle BAF_2\\sim\\triangle DF_2E$）",
          "work": [
            "情况②：$\\triangle BAF_2\\sim\\triangle DF_2E$（第二幅图中蓝色与橙色区域）",
            "$\\therefore\\dfrac{BA}{DF_2}=\\dfrac{BF_2}{DE}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{4\\sqrt{2}-x}=\\dfrac{x}{2}$（代入 $BA=4$，$DE=2$，$BF_2=x$，$DF_2=4\\sqrt{2}-x$）",
            "$x(4\\sqrt{2}-x)=8$（交叉相乘）",
            "$x^2-4\\sqrt{2}x+8=0$（去括号、移项）",
            "$(x-2\\sqrt{2})^2=0$（完全平方公式，$(2\\sqrt{2})^2=8$）",
            "$x=2\\sqrt{2}$（满足 $0<2\\sqrt{2}<4\\sqrt{2}$，此时点 $F_2$ 恰为 $BD$ 的中点）"
          ],
          "why": "第二种对应是定边对动边（$BA$ 对 $DF$）、动边对定边（$BF$ 对 $DE$）。"
        },
        {
          "title": "排除 $\\angle ABF$ 与 $\\angle EDF$ 不对应的情况，汇总结论",
          "work": [
            "若 $\\angle ABF=45^\\circ$ 不对应 $\\angle EDF=45^\\circ$，那么在相似对应下，$\\angle ABF$ 必对应 $\\triangle DEF$ 中的另一个角，于是 $\\triangle DEF$ 有两个 $45^\\circ$ 角，从而两个三角形都是等腰直角三角形",
            "在 $\\triangle ABF$ 中，当 $\\angle BAF=45^\\circ$ 时 $\\angle AFB=90^\\circ$，点 $F$ 为 $BD$ 中点，即 $BF=2\\sqrt{2}$（已包含在情况②中）；当 $\\angle AFB=45^\\circ$ 时 $\\angle BAF=90^\\circ$，点 $F$ 与点 $D$ 重合，不能构成 $\\triangle DEF$",
            "$\\therefore$ 不存在其他解，综上 $BF$ 的值为 $2\\sqrt{2}$ 或 $\\dfrac{8\\sqrt{2}}{3}$"
          ],
          "why": "补上这一步就能确定没有任何漏解。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\therefore$ 不存在其他解，综上 $BF$ 的值为 $2\\sqrt{2}$ 或 $\\dfrac{8\\sqrt{2}}{3}$"
      ],
      "check": "检验 $BF_2=2\\sqrt{2}$：点 $F_2$ 是正方形中心，所以 $\\triangle BAF_2$ 中 $AF_2=BF_2=2\\sqrt{2}$、$\\angle AF_2B=90^\\circ$，是等腰直角三角形；同时 $F_2E$ 是 $\\triangle DBC$ 的中位线，$F_2E\\parallel BC$，$F_2E=2=DE$，$\\angle DEF_2=90^\\circ$，$\\triangle DF_2E$ 也是等腰直角三角形，确实相似。检验 $BF_1=\\dfrac{8\\sqrt{2}}{3}$：此时 $DF_1=\\dfrac{4\\sqrt{2}}{3}$，$\\dfrac{BF_1}{DF_1}=2=\\dfrac{AB}{DE}$，且夹角都是 $45^\\circ$，确实相似。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 354.15\"><polygon points=\"60.04,60.04 60.04,294.11 216.09,138.06\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"294.11,60.04 294.11,177.07 216.09,138.06\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60.04,60.04 60.04,294.11 294.11,294.11 294.11,60.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.04\" y1=\"294.11\" x2=\"294.11\" y2=\"60.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.04\" y1=\"60.04\" x2=\"216.09\" y2=\"138.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"294.11\" y1=\"177.07\" x2=\"216.09\" y2=\"138.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60.04,274.11 A20,20 0 0,1 74.18,279.97\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M294.11,80.04 A20,20 0 0,1 279.97,74.18\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"60.04\" cy=\"60.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.04\" y=\"54.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.04\" cy=\"294.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.04\" y=\"308.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"294.11\" cy=\"294.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.11\" y=\"308.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"294.11\" cy=\"60.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.11\" y=\"54.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"294.11\" cy=\"177.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"303.11\" y=\"182.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"216.09\" cy=\"138.06\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"212.09\" y=\"162.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>",
          "caption": "情况①：$\\triangle BAF_1\\sim\\triangle DEF_1$，此时 $A$、$F_1$、$E$ 共线，$BF_1=\\dfrac{8\\sqrt{2}}{3}$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "点 $F_1$ 对应的连线 $AF_1$、$EF_1$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "一组相等的角 $\\angle ABF_1=\\angle EDF_1=45^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BAF_1$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle DEF_1$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 354.15\"><polygon points=\"60.04,60.04 60.04,294.11 177.07,177.07\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"294.11,60.04 294.11,177.07 177.07,177.07\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60.04,60.04 60.04,294.11 294.11,294.11 294.11,60.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.04\" y1=\"294.11\" x2=\"294.11\" y2=\"60.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.04\" y1=\"60.04\" x2=\"177.07\" y2=\"177.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"294.11\" y1=\"177.07\" x2=\"177.07\" y2=\"177.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60.04,274.11 A20,20 0 0,1 74.18,279.97\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M294.11,80.04 A20,20 0 0,1 279.97,74.18\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><polyline points=\"170.71,170.71 164.35,177.07 170.71,183.44\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"294.11,168.07 285.11,168.07 285.11,177.07\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"60.04\" cy=\"60.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.04\" y=\"54.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.04\" cy=\"294.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.04\" y=\"308.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"294.11\" cy=\"294.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.11\" y=\"308.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"294.11\" cy=\"60.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.11\" y=\"54.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"294.11\" cy=\"177.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"303.11\" y=\"182.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"177.07\" cy=\"177.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"182.07\" y=\"197.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "情况②：$\\triangle BAF_2\\sim\\triangle DF_2E$，此时 $F_2$ 为 $BD$ 中点，$BF_2=2\\sqrt{2}$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "点 $F_2$ 对应的连线 $AF_2$、$EF_2$ 及两个直角"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "一组相等的角 $\\angle ABF_2=\\angle EDF_2=45^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等腰直角三角形 $\\triangle BAF_2$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角三角形 $\\triangle DF_2E$"
            }
          ]
        }
      ],
      "pitfalls": [
        "习惯性地只写“$A$ 对 $E$、$B$ 对 $D$、$F$ 对 $F$”（即 $A$、$F$、$E$ 共线那一种），漏掉 $F$ 在 $BD$ 中点时的第二个解 $2\\sqrt{2}$。",
        "解 $x^2-4\\sqrt{2}x+8=0$ 时看不出这是完全平方式 $(x-2\\sqrt{2})^2=0$，展开求根公式容易算错根号。"
      ],
      "summary": "用文字描述“以某三点为顶点的两个三角形相似”时，对应顶点未固定：先找相等的固定角，再把夹这个角的两边的两种对应比例都算一遍。"
    },
    "17": {
      "answer": "$12$",
      "knowledge": [
        {
          "name": "平行四边形对角线平分面积",
          "content": "平行四边形的一条对角线把平行四边形分成两个全等的三角形，每个三角形的面积都等于平行四边形面积的一半。题目给出平行四边形内两块图形的面积比时，常连对角线转化为两个等高三角形的面积比。"
        },
        {
          "name": "坐标系中平行四边形对边的平移关系",
          "content": "平行四边形的对边平行且相等、方向一致，因此从点 $A$ 到点 $B$ 横、纵坐标各自变化了多少，从点 $D$ 到点 $C$ 横、纵坐标也变化同样多。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$ 的顶点 $A$，$B$ 的坐标分别是 $A(-1,0)$，$B(0,-2)$",
          "m": "从 $A(-1,0)$ 到 $B(0,-2)$ 横坐标加 $1$、纵坐标减 $2$，所以点 $C$ 也是由点 $D$ 横坐标加 $1$、纵坐标减 $2$ 得到的；同时 $AO=1$。",
          "at": [
            [
              2,
              "$\\because A(-1,0)$，$\\therefore AO=1$"
            ],
            [
              3,
              "从点 $A(-1,0)$ 到点 $B(0,-2)$"
            ]
          ]
        },
        {
          "q": "四边形 $BCDE$ 的面积是 $\\triangle ABE$ 面积的 $5$ 倍",
          "m": "加上 $\\triangle ABE$ 自身，整个平行四边形的面积是 $\\triangle ABE$ 的 $6$ 倍，一半 $\\triangle ABD$ 就是 $\\triangle ABE$ 的 $3$ 倍，由此得 $AE:AD=1:3$。",
          "at": [
            [
              1,
              "$\\because S_{\\text{四边形}BCDE}=5S_{\\triangle ABE}$"
            ]
          ]
        },
        {
          "q": "顶点 $C$，$D$ 在双曲线 $y=\\frac{k}{x}$ 上",
          "m": "点 $C$ 和点 $D$ 横、纵坐标的乘积都等于 $k$，据此列方程求出纵坐标和 $k$。",
          "at": [
            [
              3,
              "$\\because$ 点 $D(2,b)$ 与点 $C(3,b-2)$ 都在双曲线 $y=\\dfrac{k}{x}$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k=$",
          "m": "先由面积比求出点 $D$ 的横坐标，再由平移关系和双曲线求出纵坐标与 $k$。"
        }
      ],
      "idea": "连接 $BD$，把面积倍数关系转化为 $S_{\\triangle ABE}:S_{\\triangle ABD}=1:3$，由等高三角形得 $AE:AD=1:3$；再作 $DH\\perp x$ 轴于点 $H$，用相似求出点 $D$ 的横坐标为 $2$；最后由平行四边形平移关系写出点 $C$ 的坐标，代入双曲线解出 $k$。",
      "steps": [
        {
          "title": "连接 $BD$，用面积比求 $AE:AD$",
          "work": [
            "连接 $BD$（图中红色虚线）",
            "$\\because S_{\\text{四边形}BCDE}=5S_{\\triangle ABE}$",
            "$\\therefore S_{\\text{平行四边形}ABCD}=S_{\\triangle ABE}+S_{\\text{四边形}BCDE}=S_{\\triangle ABE}+5S_{\\triangle ABE}=6S_{\\triangle ABE}$",
            "$\\because$ 平行四边形的对角线 $BD$ 把平行四边形分成面积相等的两部分",
            "$\\therefore S_{\\triangle ABD}=\\dfrac{1}{2}S_{\\text{平行四边形}ABCD}=3S_{\\triangle ABE}$",
            "$\\triangle ABE$（图中橙色区域）与 $\\triangle ABD$（橙色与绿色区域之和）有公共顶点 $B$，底边 $AE$、$AD$ 在同一直线上，所以两三角形的高相等",
            "$\\therefore\\dfrac{AE}{AD}=\\dfrac{S_{\\triangle ABE}}{S_{\\triangle ABD}}=\\dfrac{1}{3}$（等高的两个三角形，面积的比等于对应底边的比）"
          ],
          "why": "平行四边形里的不规则四边形 $BCDE$ 不好直接算，连上对角线 $BD$ 后，就把面积比转化成了同一条边上的线段比 $AE:AD$。"
        },
        {
          "title": "作垂线 $DH\\perp x$ 轴，用相似求点 $D$ 的横坐标",
          "work": [
            "过点 $D$ 作 $DH\\perp x$ 轴于点 $H$（图中蓝色虚线）",
            "$\\because$ 边 $AD$ 交 $y$ 轴于点 $E$，$OE\\perp x$ 轴，$DH\\perp x$ 轴",
            "$\\therefore OE\\parallel DH$（在同一平面内，垂直于同一直线的两条直线互相平行）",
            "$\\therefore\\angle AOE=\\angle AHD=90^\\circ$，$\\angle AEO=\\angle ADH$（两直线平行，同位角相等）",
            "$\\therefore\\triangle AOE\\sim\\triangle AHD$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AO}{AH}=\\dfrac{AE}{AD}=\\dfrac{1}{3}$（相似三角形的对应边成比例）",
            "$\\because A(-1,0)$，$\\therefore AO=1$",
            "$\\therefore\\dfrac{1}{AH}=\\dfrac{1}{3}$，解得 $AH=3$",
            "$\\because$ 点 $A$ 在 $x$ 轴负半轴，由题图知点 $D$ 在第一象限，故点 $H$ 在 $x$ 轴正半轴",
            "$\\therefore OH=AH-AO=3-1=2$，即点 $D$ 的横坐标为 $2$"
          ],
          "why": "知道了点 $D$ 在 $AD$ 上的比例位置，过 $D$ 向 $x$ 轴作垂线，就能直接把比例传到 $x$ 轴上算出点 $D$ 的横坐标。"
        },
        {
          "title": "由平移关系写点 $C$ 坐标，代入双曲线求 $k$",
          "work": [
            "设点 $D$ 的坐标为 $(2,b)$（$b>0$）",
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore CD\\parallel AB$ 且 $CD=AB$，方向一致",
            "从点 $A(-1,0)$ 到点 $B(0,-2)$，横坐标增加了 $0-(-1)=1$，纵坐标减少了 $0-(-2)=2$",
            "$\\therefore$ 从点 $D(2,b)$ 到点 $C$，横坐标也增加 $1$、纵坐标也减少 $2$，得点 $C$ 的坐标为 $(2+1,\\ b-2)$，即 $C(3,b-2)$",
            "$\\because$ 点 $D(2,b)$ 与点 $C(3,b-2)$ 都在双曲线 $y=\\dfrac{k}{x}$ 上",
            "$\\therefore 2b=k$ 且 $3(b-2)=k$",
            "$\\therefore 2b=3(b-2)$",
            "$2b=3b-6$（去括号）",
            "$b=6$（移项、合并同类项）",
            "$\\therefore k=2b=2\\times 6=12$"
          ],
          "why": "点 $C$ 和点 $D$ 的横坐标都已经确定为 $3$ 和 $2$，纵坐标只差 $2$，利用双曲线上横纵坐标乘积相等立刻就能解出 $b$ 和 $k$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore k=2b=2\\times 6=12$"
      ],
      "check": "验证所有点坐标：$A(-1,0)$，$B(0,-2)$，$D(2,6)$，$C(3,4)$。直线 $AD$ 的解析式为 $y=2x+2$，交 $y$ 轴于 $E(0,2)$，故 $BE=2-(-2)=4$，$S_{\\triangle ABE}=\\dfrac{1}{2}\\times 4\\times 1=2$。在 $\\triangle BDE$ 中，以 $y$ 轴上的 $BE=4$ 为底，高为点 $D(2,6)$ 到 $y$ 轴的距离 $2$，得 $S_{\\triangle BDE}=\\dfrac{1}{2}\\times 4\\times 2=4$；于是 $S_{\\triangle ABD}=S_{\\triangle ABE}+S_{\\triangle BDE}=2+4=6$，$S_{\\text{平行四边形}ABCD}=2S_{\\triangle ABD}=12$，$S_{\\text{四边形}BCDE}=12-2=10=5\\times 2$，且 $2\\times 6=3\\times 4=12$，全部吻合。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 506\"><polygon points=\"68.67,358 115.33,451.33 115.33,264.67\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"115.33,451.33 115.33,264.67 208.67,78\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"358\" x2=\"358\" y2=\"358\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"115.33\" y1=\"484\" x2=\"115.33\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,358 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M115.33,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"195.6,32.42 196.56,36.25 197.51,40 198.47,43.66 199.43,47.23 200.38,50.73 201.34,54.15 202.3,57.49 203.25,60.76 204.21,63.96 205.17,67.09 206.12,70.16 207.08,73.16 208.04,76.1 208.99,78.98 209.95,81.8 210.91,84.56 211.86,87.27 212.82,89.93 213.78,92.53 214.73,95.09 215.69,97.6 216.65,100.05 217.6,102.47 218.56,104.84 219.52,107.16 220.47,109.44 221.43,111.68 222.39,113.88 223.34,116.05 224.3,118.17 225.26,120.26 226.21,122.31 227.17,124.33 228.13,126.31 229.08,128.26 230.04,130.17 231,132.06 231.95,133.91 232.91,135.73 233.87,137.53 234.82,139.29 235.78,141.03 236.74,142.74 237.69,144.42 238.65,146.08 239.61,147.71 240.56,149.32 241.52,150.9 242.48,152.46 243.43,153.99 244.39,155.5 245.35,156.99 246.3,158.46 247.26,159.91 248.22,161.34 249.17,162.74 250.13,164.13 251.09,165.49 252.04,166.84 253,168.17 253.96,169.48 254.91,170.77 255.87,172.05 256.83,173.3 257.78,174.54 258.74,175.77 259.7,176.98 260.65,178.17 261.61,179.34 262.57,180.5 263.52,181.65 264.48,182.78 265.44,183.9 266.39,185 267.35,186.09 268.31,187.16 269.26,188.23 270.22,189.27 271.18,190.31 272.13,191.33 273.09,192.34 274.05,193.34 275,194.33 275.96,195.3 276.92,196.27 277.87,197.22 278.83,198.16 279.79,199.09 280.74,200.01 281.7,200.92 282.66,201.82 283.61,202.7 284.57,203.58 285.53,204.45 286.48,205.31 287.44,206.16 288.4,207 289.35,207.83 290.31,208.65 291.27,209.46 292.22,210.26 293.18,211.06 294.14,211.84 295.09,212.62 296.05,213.39 297.01,214.15 297.96,214.91 298.92,215.65 299.88,216.39 300.83,217.12 301.79,217.84 302.75,218.56 303.7,219.27 304.66,219.97 305.62,220.66 306.57,221.35 307.53,222.03 308.49,222.7 309.44,223.37 310.4,224.03 311.36,224.68 312.31,225.33 313.27,225.97 314.23,226.61 315.18,227.24 316.14,227.86 317.1,228.48 318.05,229.09 319.01,229.69 319.97,230.29 320.92,230.89 321.88,231.47 322.84,232.06 323.79,232.64 324.75,233.21 325.71,233.78 326.66,234.34 327.62,234.9 328.58,235.45 329.53,236 330.49,236.54 331.45,237.08 332.4,237.61 333.36,238.14 334.32,238.66 335.27,239.18 336.23,239.69 337.19,240.2 338.14,240.71 339.1,241.21 340.06,241.71 341.01,242.2 341.97,242.69 342.93,243.18 343.88,243.66 344.84,244.13 345.8,244.61 346.75,245.07 347.71,245.54 348.67,246\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"68.67,358 115.33,451.33 255.33,171.33 208.67,78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"115.33\" y1=\"451.33\" x2=\"208.67\" y2=\"78\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.67\" y1=\"78\" x2=\"208.67\" y2=\"358\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"376\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"123.33\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"101.33\" y=\"374\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"200.67,358 200.67,350 208.67,350\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"68.67\" cy=\"358\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.67\" y=\"353\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"115.33\" cy=\"451.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"122.33\" y=\"463.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"255.33\" cy=\"171.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"263.33\" y=\"167.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"208.67\" cy=\"78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"215.67\" y=\"72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"115.33\" cy=\"264.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"99.33\" y=\"260.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"208.67\" cy=\"358\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"213.67\" y=\"374\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
          "caption": "连接 $BD$ 并作 $DH\\perp x$ 轴于点 $H$，由面积比求出 $AE:AD=1:3$，从而得到点 $D$ 的横坐标 $OH=2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对角线 $BD$，把平行四边形分成面积相等的两半"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $DH\\perp x$ 轴于点 $H$，构造 $\\triangle AOE\\sim\\triangle AHD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ABE$（占 $\\triangle ABD$ 面积的 $\\dfrac{1}{3}$）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle BDE$（面积是 $\\triangle ABE$ 的 $2$ 倍）"
            }
          ]
        }
      ],
      "pitfalls": [
        "把“四边形 $BCDE$ 的面积是 $\\triangle ABE$ 的 $5$ 倍”错当成“平行四边形面积是 $\\triangle ABE$ 的 $5$ 倍”，漏加 $\\triangle ABE$ 本身的 $1$ 份。",
        "算出 $AH=3$ 后直接把 $3$ 当成点 $D$ 的横坐标，忘记点 $A$ 在 $(-1,0)$ 处，要减去 $AO=1$ 才得到 $OH=2$。"
      ],
      "summary": "平行四边形与反比例函数综合：连对角线把面积比变成边长比，向坐标轴作垂线求横坐标，再用对边平移关系写出另一点坐标代入双曲线求 $k$。"
    },
    "18": {
      "answer": "$\\dfrac{5\\sqrt{3}}{6}$",
      "knowledge": [
        {
          "name": "折叠的对称性质",
          "content": "把图形沿折痕折叠使两点重合时，折痕垂直平分这两个对应点的连线，且折叠前后的对应边相等、对应角相等。"
        },
        {
          "name": "平行线的判定与性质",
          "content": "在同一平面内，垂直于同一条直线的两条直线互相平行；两直线平行，同位角相等。遇到求折叠后斜放的锐角三角函数值时，常通过平行线和等角把所求角转移到已知边长的直角三角形中。"
        }
      ],
      "keys": [
        {
          "q": "矩形纸片 $ABCD$ 中，$AB=8\\sqrt{3}$，$AD=10$，点 $E$ 是 $CD$ 中点",
          "m": "矩形四个角都是直角，$CD=AB=8\\sqrt{3}$，故 $DE=4\\sqrt{3}$；在直角三角形 $ADE$ 中两条直角边全已知，可以直接算 $\\tan\\angle AED$。",
          "at": [
            [
              4,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AB=8\\sqrt{3}$，$AD=10$"
            ],
            [
              4,
              "$\\because$ 点 $E$ 是 $CD$ 中点"
            ]
          ]
        },
        {
          "q": "第一次折叠纸片使点 $A$ 与点 $E$ 重合",
          "m": "折痕 $MN$ 垂直平分 $AE$，且对应角相等：$\\angle MEN=\\angle MAN=90^\\circ$，以及 $\\angle NME=\\angle AMN$。",
          "at": [
            [
              1,
              "$\\because$ 第一次折叠使点 $A$ 与点 $E$ 重合，折痕为 $MN$"
            ]
          ]
        },
        {
          "q": "第二次折叠纸片使点 $N$ 与点 $E$ 重合",
          "m": "折痕 $HG$ 垂直平分 $NE$，所以 $HG\\perp NE$，且 $\\angle EHG=\\angle NHG$。",
          "at": [
            [
              3,
              "$\\because$ 第二次折叠使点 $N$ 与点 $E$ 重合，折痕为 $HG$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\tan\\angle EHG=$",
          "m": "把 $\\angle EHG$ 一步步转化为边长已知的直角三角形 $ADE$ 中的 $\\angle AED$。"
        }
      ],
      "idea": "不必先硬算折痕长度，而是通过两次折叠的垂直和角相等关系，证明 $ME\\parallel HG$，一步步导角得出 $\\angle EHG=\\angle NHG=\\angle NME=\\angle AMN=\\angle AED$，最后直接在直角三角形 $ADE$ 中计算 $\\tan\\angle AED$。",
      "steps": [
        {
          "title": "连接 $AE$，写出第一次折叠得到的直角与等角",
          "work": [
            "连接 $AE$，交折痕 $MN$ 于点 $O$（图中蓝色虚线）",
            "$\\because$ 第一次折叠使点 $A$ 与点 $E$ 重合，折痕为 $MN$",
            "$\\therefore MN\\perp AE$，即 $\\angle AOM=90^\\circ$（折叠折痕垂直平分对应点的连线）",
            "且 $\\angle MEN=\\angle MAN=90^\\circ$，$\\angle NME=\\angle AMN$（折叠前后对应角相等）"
          ],
          "why": "第一次折叠把矩形的直角 $\\angle A$ 折到了 $\\angle MEN$，还把 $MN$ 变成了 $AE$ 的垂线，这两处直角是后面导角和证平行的关键。"
        },
        {
          "title": "证明 $\\angle AMN=\\angle AED$",
          "work": [
            "在直角三角形 $ADE$（图中橙色区域）中，$\\angle D=90^\\circ$",
            "$\\therefore\\angle AED+\\angle DAE=90^\\circ$（直角三角形的两个锐角互余）",
            "在直角三角形 $AOM$ 中，$\\angle AOM=90^\\circ$",
            "$\\therefore\\angle AMN+\\angle OAM=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because$ 点 $O$ 在线段 $AE$ 上，点 $M$ 在线段 $AD$ 上，$\\angle OAM$ 与 $\\angle DAE$ 是同一个角",
            "$\\therefore\\angle AMN=\\angle AED$（同角的余角相等）",
            "结合第 1 步的 $\\angle NME=\\angle AMN$，得 $\\angle NME=\\angle AED$"
          ],
          "why": "把 $\\angle NME$ 转到了边长全部已知的直角三角形 $ADE$ 里。"
        },
        {
          "title": "利用第二次折叠证明 $ME\\parallel HG$，得到 $\\angle EHG=\\angle AED$",
          "work": [
            "记折痕 $HG$ 与线段 $NE$ 的交点为 $K$",
            "$\\because$ 第二次折叠使点 $N$ 与点 $E$ 重合，折痕为 $HG$",
            "$\\therefore HG\\perp NE$（折叠折痕垂直平分对应点的连线），且 $\\angle EHG=\\angle NHG$（折叠前后对应角相等）",
            "由第 1 步知 $\\angle MEN=90^\\circ$，即 $ME\\perp NE$",
            "$\\because ME\\perp NE$ 且 $HG\\perp NE$",
            "$\\therefore ME\\parallel HG$（在同一平面内，垂直于同一条直线的两条直线互相平行）",
            "$\\because$ 点 $H$ 在线段 $MN$ 上，截线 $MN$ 截平行线 $ME$、$HG$",
            "$\\therefore\\angle NHG=\\angle NME$（两直线平行，同位角相等）",
            "综合以上等式，得 $\\angle EHG=\\angle NHG=\\angle NME=\\angle AMN=\\angle AED$（图中五个红色单弧角）"
          ],
          "why": "两条线都垂直于 $NE$ 就互相平行，平行线把 $\\angle NHG$ 与 $\\angle NME$ 连了起来。"
        },
        {
          "title": "在直角三角形 $ADE$ 中求 $\\tan\\angle EHG$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=8\\sqrt{3}$，$AD=10$",
            "$\\therefore CD=AB=8\\sqrt{3}$，$\\angle D=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\because$ 点 $E$ 是 $CD$ 中点",
            "$\\therefore DE=\\dfrac{1}{2}CD=\\dfrac{1}{2}\\times 8\\sqrt{3}=4\\sqrt{3}$",
            "在直角三角形 $ADE$ 中，$\\angle AED$ 的对边是 $AD=10$，邻边是 $DE=4\\sqrt{3}$",
            "$\\therefore\\tan\\angle EHG=\\tan\\angle AED=\\dfrac{AD}{DE}=\\dfrac{10}{4\\sqrt{3}}=\\dfrac{5}{2\\sqrt{3}}=\\dfrac{5\\sqrt{3}}{6}$（分母有理化，分子分母同乘 $\\sqrt{3}$）"
          ],
          "why": "相等的角正切值相等，直接用直角三角形 $ADE$ 的两条直角边相除即可，避免了繁琐的线段计算。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore\\tan\\angle EHG=\\tan\\angle AED=\\dfrac{AD}{DE}=\\dfrac{10}{4\\sqrt{3}}=\\dfrac{5}{2\\sqrt{3}}=\\dfrac{5\\sqrt{3}}{6}$"
      ],
      "check": "换用具体边长与相似独立验算：设 $DM=x$，则 $MA=ME=10-x$，在直角三角形 $MDE$ 中由 $x^2+(4\\sqrt{3})^2=(10-x)^2$ 解得 $x=\\dfrac{13}{5}$，$ME=\\dfrac{37}{5}$。过点 $N$ 作 $NF\\perp CD$ 于点 $F$，则 $NF=AD=10$，由 $\\angle D=\\angle EFN=\\angle MEN=90^\\circ$ 证得 $\\triangle MDE\\sim\\triangle EFN$，得 $\\dfrac{DE}{FN}=\\dfrac{ME}{EN}$，代入 $\\dfrac{4\\sqrt{3}}{10}=\\dfrac{37/5}{EN}$ 解得 $EN=\\dfrac{37\\sqrt{3}}{6}$。在直角三角形 $MEN$ 中，$\\tan\\angle EHG=\\tan\\angle NME=\\dfrac{EN}{ME}=\\dfrac{37\\sqrt{3}/6}{37/5}=\\dfrac{5\\sqrt{3}}{6}$，两次结果一致。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 347.76\"><polygon points=\"53.09,294.67 53.09,55.49 218.8,55.49\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"53.09,294.67 384.51,294.67 384.51,55.49 53.09,55.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.09\" y1=\"117.67\" x2=\"308.56\" y2=\"294.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.09\" y1=\"117.67\" x2=\"218.8\" y2=\"55.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"308.56\" y1=\"294.67\" x2=\"218.8\" y2=\"55.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180.83\" y1=\"206.17\" x2=\"384.51\" y2=\"129.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180.83\" y1=\"206.17\" x2=\"218.8\" y2=\"55.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.09\" y1=\"294.67\" x2=\"218.8\" y2=\"55.49\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"53.09,64.49 62.09,64.49 62.09,55.49\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"131.39,181.65 124.82,177.1 129.37,170.52\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"211.31,58.3 214.12,65.79 221.61,62.98\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"256.19,177.89 253.38,170.4 260.87,167.59\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M206.28,73.57 A22,22 0 0,1 196.8,55.49\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M66.25,126.78 A16,16 0 0,1 53.09,133.67\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M75.56,109.24 A24,24 0 0,1 72.82,131.34\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M195.81,200.55 A16,16 0 0,1 193.98,215.28\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M186.69,182.9 A24,24 0 0,1 203.3,197.74\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"53.09\" cy=\"294.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.09\" y=\"308.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"384.51\" cy=\"294.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"390.51\" y=\"308.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"384.51\" cy=\"55.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"390.51\" y=\"49.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"53.09\" cy=\"55.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.09\" y=\"49.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"218.8\" cy=\"55.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"214.8\" y=\"45.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"53.09\" cy=\"117.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.09\" y=\"121.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"308.56\" cy=\"294.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.56\" y=\"312.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"135.95\" cy=\"175.08\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"124.95\" y=\"158.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">O</text><circle cx=\"180.83\" cy=\"206.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"168.83\" y=\"226.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"263.68\" cy=\"175.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271.68\" y=\"183.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">K</text><circle cx=\"384.51\" cy=\"129.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"391.51\" y=\"133.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text></svg>",
          "caption": "连接 $AE$ 交 $MN$ 于点 $O$，记 $HG$ 交 $NE$ 于点 $K$，把 $\\angle EHG$ 逐步转化为直角三角形 $ADE$ 中的 $\\angle AED$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "连接 $AE$ 交 $MN$ 于点 $O$（$MN\\perp AE$）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "五个相等的角 $\\angle EHG=\\angle NHG=\\angle NME=\\angle AMN=\\angle AED$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "用来求 $\\tan\\angle AED$ 的直角三角形 $ADE$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把 $\\angle AED$ 的对边和邻边写反，算成 $\\dfrac{DE}{AD}=\\dfrac{2\\sqrt{3}}{5}$。",
        "忘记把 $\\dfrac{5}{2\\sqrt{3}}$ 分母有理化，没有化成最简形式 $\\dfrac{5\\sqrt{3}}{6}$。"
      ],
      "summary": "多次折叠求锐角三角函数值：优先用“折痕垂直平分对应点连线”找垂直与平行，把所求角转移到边长已知的直角三角形中。"
    },
    "19": {
      "answer": "$3$",
      "knowledge": [
        {
          "name": "实数混合运算常用规则",
          "content": "负数的绝对值等于它的相反数；负整数指数幂 $a^{-p}=\\dfrac{1}{a^p}$（$a\\ne 0$），特别是 $\\left(\\dfrac{1}{2}\\right)^{-1}=2$；任何非零数的 $0$ 次幂都等于 $1$；特殊角正切值 $\\tan 60^\\circ=\\sqrt{3}$。"
        }
      ],
      "keys": [
        {
          "q": "$| -\\sqrt{3} | + \\left(\\frac{1}{2}\\right)^{-1} + (\\pi+1)^0 - \\tan 60^\\circ$",
          "m": "算式由绝对值、负整数指数幂、$0$ 次幂和特殊角正切值四项组成，先把四项分别化简再做加减。",
          "at": [
            [
              1,
              "原式 $=\\sqrt{3}+2+1-\\sqrt{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算：",
          "m": "逐项算清各项数值，再合并同类二次根式和整数。"
        }
      ],
      "idea": "把算式中的四项分别化简成最简实数，再按从左到右加减合并同类项。",
      "steps": [
        {
          "title": "分别化简四项，再合并计算",
          "work": [
            "分别算出四项的值：$| -\\sqrt{3} |=\\sqrt{3}$（负数的绝对值是它的相反数），$\\left(\\dfrac{1}{2}\\right)^{-1}=2$（一个非零数的 $-1$ 次幂等于它的倒数），$(\\pi+1)^0=1$（非零数的 $0$ 次幂等于 $1$），$\\tan 60^\\circ=\\sqrt{3}$（特殊角的正切值）",
            "原式 $=\\sqrt{3}+2+1-\\sqrt{3}$（把四项的结果代入原式）",
            "$=(\\sqrt{3}-\\sqrt{3})+(2+1)$（加法交换律与结合律）",
            "$=0+3=3$"
          ],
          "why": "实数混合运算要先算绝对值、乘方和三角函数值，最后再做加减。"
        }
      ],
      "end": [
        1,
        "$=0+3=3$"
      ],
      "pitfalls": [
        "把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 错算成 $-\\dfrac{1}{2}$ 或 $-2$，忘记负指数是取倒数而不是变负号。",
        "把 $(\\pi+1)^0$ 错算成 $0$，忘记任何非零数的 $0$ 次幂都等于 $1$。"
      ],
      "summary": "实数混合计算：逐项化简绝对值、负指数幂、零指数幂和特殊角三角函数值，每一步写清楚，最后合并同类二次根式与有理数。"
    },
    "20": {
      "answer": "（1）证明见解析；（2）$AD=\\dfrac{10\\sqrt{3}}{3}$",
      "knowledge": [
        {
          "name": "手拉手相似模型（两边成比例且夹角相等）",
          "content": "两个有公共顶点的相似三角形绕公共顶点旋转一定角度后，对应夹角同加（或同减）公共角仍然相等，结合对应边成比例，就能证明两对“拉手”边组成的三角形相似。"
        },
        {
          "name": "含 $30^\\circ$ 角的直角三角形性质",
          "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，两条直角边的比（短直角边比长直角边）等于 $\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB=\\angle DCE=90^\\circ$",
          "m": "一方面说明 $\\triangle ACB$ 和 $\\triangle DCE$ 都是直角三角形；另一方面两边同时加上公共角 $\\angle BCD$ 就得到 $\\angle ACD=\\angle BCE$。",
          "at": [
            [
              1,
              "$\\because\\angle ACB=\\angle DCE=90^\\circ$"
            ],
            [
              2,
              "$\\because\\angle ACB=\\angle DCE=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle ABC=\\angle CED=\\angle CAE=30^\\circ$",
          "m": "$\\angle ABC=\\angle CED=30^\\circ$ 用来证 $\\dfrac{AC}{BC}=\\dfrac{DC}{EC}=\\dfrac{\\sqrt{3}}{3}$；$\\angle CAE=30^\\circ$ 与 $\\angle BAC=60^\\circ$ 相加恰好得到 $\\angle BAE=90^\\circ$。",
          "at": [
            [
              1,
              "$\\angle ABC=\\angle CED=30^\\circ$"
            ],
            [
              3,
              "$\\because\\angle CAE=30^\\circ$"
            ]
          ]
        },
        {
          "q": "$AC=3$，$AE=8$",
          "m": "先由 $AC=3$ 算出 $AB=6$，再在直角三角形 $ABE$ 中结合 $AE=8$ 用勾股定理算出 $BE=10$。",
          "at": [
            [
              3,
              "$\\therefore AB=2AC=2\\times 3=6$"
            ],
            [
              3,
              "$\\therefore BE=\\sqrt{AB^2+AE^2}=\\sqrt{6^2+8^2}=\\sqrt{36+64}=\\sqrt{100}=10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ACD\\sim\\triangle BCE$",
          "m": "找齐两边成比例且夹角相等。"
        },
        {
          "goal": true,
          "q": "求 $AD$",
          "m": "先求 $AD$ 的对应边 $BE$，再用第（1）问的相似比求 $AD$。"
        }
      ],
      "idea": "第（1）问在两个直角三角形中用 $\\tan 30^\\circ$ 得到 $\\dfrac{AC}{BC}=\\dfrac{DC}{EC}$，再把两直角都加上公共角 $\\angle BCD$ 得到夹角相等，从而证出相似。第（2）问由 $\\angle BAC=60^\\circ$ 和 $\\angle CAE=30^\\circ$ 拼出直角 $\\angle BAE=90^\\circ$，用勾股定理求出 $BE=10$，再按相似比求 $AD$。",
      "steps": [
        {
          "title": "（1）求证两边成比例 $\\dfrac{AC}{BC}=\\dfrac{DC}{EC}$",
          "work": [
            "$\\because\\angle ACB=\\angle DCE=90^\\circ$，$\\angle ABC=\\angle CED=30^\\circ$",
            "$\\therefore$ 在直角三角形 $ACB$ 中，$\\dfrac{AC}{BC}=\\tan\\angle ABC=\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$（锐角正切的定义）",
            "在直角三角形 $DCE$ 中，$\\dfrac{DC}{EC}=\\tan\\angle CED=\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$（锐角正切的定义）",
            "$\\therefore\\dfrac{AC}{BC}=\\dfrac{DC}{EC}=\\dfrac{\\sqrt{3}}{3}$"
          ],
          "why": "要证 $\\triangle ACD\\sim\\triangle BCE$，$\\triangle ACD$ 和 $\\triangle BCE$ 的公共顶点是 $C$，先看夹角 $C$ 的两边 $AC$、$CD$ 与 $BC$、$CE$ 的比是否相等。"
        },
        {
          "title": "（1）证夹角相等，完成相似证明",
          "work": [
            "$\\because\\angle ACB=\\angle DCE=90^\\circ$",
            "$\\therefore\\angle ACB+\\angle BCD=\\angle DCE+\\angle BCD$（等式两边同时加同一个角，结果仍相等）",
            "即 $\\angle ACD=\\angle BCE$（图中绿色角弧）",
            "在 $\\triangle ACD$（图中蓝色区域）和 $\\triangle BCE$（图中橙色区域）中，$\\dfrac{AC}{BC}=\\dfrac{DC}{EC}$ 且 $\\angle ACD=\\angle BCE$",
            "$\\therefore\\triangle ACD\\sim\\triangle BCE$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "注意对应顶点顺序：$A$ 对 $B$、$C$ 对 $C$、$D$ 对 $E$，刚好是夹角两边的对应比例。"
        },
        {
          "title": "（2）证 $\\angle BAE=90^\\circ$，并用勾股定理求 $BE$",
          "work": [
            "在直角三角形 $ACB$ 中，$\\angle ACB=90^\\circ$，$\\angle ABC=30^\\circ$，$AC=3$",
            "$\\therefore\\angle BAC=90^\\circ-30^\\circ=60^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore AB=2AC=2\\times 3=6$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
            "$\\because\\angle CAE=30^\\circ$，且射线 $AC$ 在 $\\angle BAE$ 的内部",
            "$\\therefore\\angle BAE=\\angle BAC+\\angle CAE=60^\\circ+30^\\circ=90^\\circ$（图中红色直角符号）",
            "在直角三角形 $BAE$ 中，$AB=6$，$AE=8$",
            "$\\therefore BE=\\sqrt{AB^2+AE^2}=\\sqrt{6^2+8^2}=\\sqrt{36+64}=\\sqrt{100}=10$（勾股定理）"
          ],
          "why": "由第（1）问知道 $AD$ 对应 $BE$；要求 $AD$，先利用 $\\angle CAE=30^\\circ$ 凑出直角三角形 $BAE$ 求出 $BE$。"
        },
        {
          "title": "（2）由相似比求 $AD$",
          "work": [
            "$\\because\\triangle ACD\\sim\\triangle BCE$（第（1）问已证）",
            "$\\therefore\\dfrac{AD}{BE}=\\dfrac{AC}{BC}$（相似三角形的对应边成比例）",
            "由第 1 步知 $\\dfrac{AC}{BC}=\\dfrac{\\sqrt{3}}{3}$，代入 $BE=10$，得 $\\dfrac{AD}{10}=\\dfrac{\\sqrt{3}}{3}$",
            "$\\therefore AD=\\dfrac{10\\sqrt{3}}{3}$（两边都乘 $10$）"
          ],
          "why": "把第（1）问的相似比和刚求出的 $BE=10$ 代进去，一步即得 $AD$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore AD=\\dfrac{10\\sqrt{3}}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 340.14\"><polygon points=\"228.3,55.27 228.3,155.1 152.84,231.94\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"55.4,155.1 228.3,155.1 361.4,285.81\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"228.3\" y1=\"55.27\" x2=\"55.4\" y2=\"155.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.3\" y1=\"55.27\" x2=\"228.3\" y2=\"155.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.4\" y1=\"155.1\" x2=\"228.3\" y2=\"155.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.3\" y1=\"155.1\" x2=\"152.84\" y2=\"231.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.3\" y1=\"155.1\" x2=\"361.4\" y2=\"285.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"152.84\" y1=\"231.94\" x2=\"361.4\" y2=\"285.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.3\" y1=\"55.27\" x2=\"152.84\" y2=\"231.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.3\" y1=\"55.27\" x2=\"361.4\" y2=\"285.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.4\" y1=\"155.1\" x2=\"361.4\" y2=\"285.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"228.3,146.1 219.3,146.1 219.3,155.1\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"221.99,161.52 228.42,167.82 234.72,161.4\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"217.91,61.27 223.91,71.67 234.3,65.67\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M216.39,167.23 A17,17 0 0,1 228.3,138.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M246.85,173.31 A26,26 0 0,1 202.3,155.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"228.3\" cy=\"55.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"224.3\" y=\"45.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.4\" cy=\"155.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.4\" y=\"160.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"228.3\" cy=\"155.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.3\" y=\"151.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"152.84\" cy=\"231.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.84\" y=\"245.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"361.4\" cy=\"285.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"369.4\" y=\"297.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "两直角加公共角 $\\angle BCD$ 得 $\\angle ACD=\\angle BCE$，从而 $\\triangle ACD\\sim\\triangle BCE$；第（2）问证得 $\\angle BAE=90^\\circ$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的夹角 $\\angle ACD=\\angle BCE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle ACD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle BCE$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "第（2）问求出的直角 $\\angle BAE=60^\\circ+30^\\circ=90^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问把比例式写成 $\\dfrac{AC}{DC}=\\dfrac{BC}{EC}$ 后忘记验证这就是 $\\dfrac{AC}{BC}=\\dfrac{DC}{EC}$，或者把对应顶点顺序写错。",
        "第（2）问把相似比写反，用 $BE=10$ 乘 $\\sqrt{3}$ 错算成 $AD=10\\sqrt{3}$；在 $\\triangle ACB$ 中短直角边 $AC$ 小于长直角边 $BC$，所以 $AD$ 应小于 $BE$。"
      ],
      "summary": "共顶点的两个相似直角三角形常形成“手拉手相似”：先证两边成比例、夹角同加公共角相等得相似，再借助隐藏的 $60^\\circ+30^\\circ=90^\\circ$ 用勾股定理求对应边。"
    },
    "21": {
      "answer": "（1）$y=-3$；（2）$\\dfrac{3}{2}<x<3$；（3）$y<-6$ 或 $y>3$（函数图象见图解）",
      "knowledge": [
        {
          "name": "画反比例函数图象的步骤",
          "content": "画 $y=\\dfrac{k}{x}$ 的图象分三步：列表（在 $x<0$ 和 $x>0$ 两边各取几个方便计算的整数点，注意 $x\\ne 0$）、描点、连线（用光滑曲线分别连接第一、三象限各点，曲线无限接近坐标轴但永不相交）。"
        },
        {
          "name": "反比例函数在跨象限区间的取值范围",
          "content": "当自变量 $x$ 的范围跨过 $0$（如 $-1<x<2$ 且 $x\\ne 0$）时，必须拆成负数段（$-1<x<0$）和正数段（$0<x<2$）分别看对应的两支图象，绝不能只把两个端点代入夹在中间。"
        }
      ],
      "keys": [
        {
          "q": "函数 $y=\\frac{6}{x}$",
          "m": "$k=6>0$，图象在第一、三象限，且在每个象限内 $y$ 随 $x$ 的增大而减小；$6$ 的因数有 $\\pm 1$、$\\pm 2$、$\\pm 3$、$\\pm 6$，最适合用来列表描点。",
          "at": [
            [
              1,
              "列表取 $6$ 的正负因数"
            ],
            [
              3,
              "$\\because k=6>0$，在第一象限内 $y$ 随 $x$ 的增大而减小"
            ]
          ]
        },
        {
          "q": "当 $x=-2$ 时",
          "m": "在第三象限分支上找到横坐标为 $-2$ 的点，读出纵坐标并代入验算。",
          "at": [
            [
              2,
              "把 $x=-2$ 代入 $y=\\dfrac{6}{x}$"
            ]
          ]
        },
        {
          "q": "当 $2 < y < 4$ 时",
          "m": "$y$ 全为正数，只看第一象限这一支；先算出 $y=2$ 和 $y=4$ 对应的 $x$，再根据增减性写出范围。",
          "at": [
            [
              3,
              "当 $y=2$ 时，$\\dfrac{6}{x}=2$"
            ],
            [
              3,
              "当 $y=4$ 时，$\\dfrac{6}{x}=4$"
            ]
          ]
        },
        {
          "q": "当 $-1 < x < 2$，且 $x\\ne 0$ 时",
          "m": "区间跨过了 $0$，必须拆成 $-1<x<0$ 和 $0<x<2$ 两段分别看两支双曲线。",
          "at": [
            [
              4,
              "把 $-1<x<2$ 且 $x\\ne 0$ 拆成 $-1<x<0$ 和 $0<x<2$ 两段"
            ]
          ]
        },
        {
          "goal": true,
          "q": "作出函数 $y=\\frac{6}{x}$ 的图象",
          "m": "规范列表、描点并用光滑曲线画出两支双曲线。"
        }
      ],
      "idea": "先取 $6$ 的正负因数列表、描点、用光滑曲线画出双曲线两支；第（1）问直接代入求值，第（2）问在第一象限由端点和增减性求 $x$ 范围，第（3）问把跨 $0$ 的区间拆成负、正两段分别求 $y$ 范围。",
      "steps": [
        {
          "title": "列表、描点、连线作出 $y=\\dfrac{6}{x}$ 的图象",
          "work": [
            "列表取 $6$ 的正负因数：当 $x=-6,-3,-2,-1,1,2,3,6$ 时，对应的 $y=-1,-2,-3,-6,6,3,2,1$",
            "在坐标系中依次描出点 $(-6,-1)$，$(-3,-2)$，$(-2,-3)$，$(-1,-6)$，$(1,6)$，$(2,3)$，$(3,2)$，$(6,1)$",
            "用光滑的曲线分别顺次连接第三象限内的各点和第一象限内的各点，得到双曲线的两支（图中蓝色实线），两支都不与坐标轴相交"
          ],
          "why": "取 $6$ 的因数作横坐标，纵坐标也全都是整数，描点最准确。"
        },
        {
          "title": "（1）求 $x=-2$ 时 $y$ 的值",
          "work": [
            "从图中第三象限的蓝色曲线上找到横坐标为 $-2$ 的点 $(-2,-3)$（图中红色虚线标出）",
            "把 $x=-2$ 代入 $y=\\dfrac{6}{x}$，得 $y=\\dfrac{6}{-2}=-3$"
          ],
          "why": "读图与代入解析式相互核对，确保不出错。"
        },
        {
          "title": "（2）求 $2<y<4$ 时 $x$ 的取值范围",
          "work": [
            "当 $y=2$ 时，$\\dfrac{6}{x}=2$，解得 $x=3$",
            "当 $y=4$ 时，$\\dfrac{6}{x}=4$，解得 $x=\\dfrac{6}{4}=\\dfrac{3}{2}$",
            "$\\because k=6>0$，在第一象限内 $y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 当 $2<y<4$ 时，$x$ 的取值范围是 $\\dfrac{3}{2}<x<3$（图中橙色区域）"
          ],
          "why": "$y$ 的值在 $2$ 和 $4$ 之间都是正数，只落在第一象限这一支上，直接由两端点定出 $x$ 的区间。"
        },
        {
          "title": "（3）分两段求 $-1<x<2$ 且 $x\\ne 0$ 时 $y$ 的取值范围",
          "work": [
            "把 $-1<x<2$ 且 $x\\ne 0$ 拆成 $-1<x<0$ 和 $0<x<2$ 两段",
            "当 $x=-1$ 时，$y=\\dfrac{6}{-1}=-6$；在第三象限内，当 $-1<x<0$ 时，$x$ 越接近 $0$，双曲线向下越低（图中左侧绿色虚线右侧部分），所以 $y<-6$",
            "当 $x=2$ 时，$y=\\dfrac{6}{2}=3$；在第一象限内，当 $0<x<2$ 时，$x$ 越接近 $0$，双曲线向上越高（图中右侧绿色虚线左侧部分），所以 $y>3$",
            "$\\therefore$ 当 $-1<x<2$ 且 $x\\ne 0$ 时，$y$ 的取值范围是 $y<-6$ 或 $y>3$"
          ],
          "why": "$x$ 从负数跨到正数时图象在 $x=0$ 处断开并分别趋向无限低和无限高，必须分成第三象限和第一象限两段来读图。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore$ 当 $-1<x<2$ 且 $x\\ne 0$ 时，$y$ 的取值范围是 $y<-6$ 或 $y>3$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 420\"><polygon points=\"249.28,212.81 291.37,212.81 291.37,156.69 289.62,155.49 287.87,154.25 286.11,152.95 284.36,151.58 282.6,150.16 280.85,148.67 279.1,147.11 277.34,145.46 275.59,143.74 273.84,141.92 272.08,140 270.33,137.98 268.57,135.84 266.82,133.58 265.07,131.18 263.31,128.63 261.56,125.91 259.81,123.01 258.05,119.92 256.3,116.6 254.54,113.04 252.79,109.2 251.04,105.06 249.28,100.57\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"38.84\" y1=\"381.16\" x2=\"375.55\" y2=\"381.16\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"381.16\" x2=\"38.84\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"353.1\" x2=\"375.55\" y2=\"353.1\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.9\" y1=\"381.16\" x2=\"66.9\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"325.04\" x2=\"375.55\" y2=\"325.04\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.96\" y1=\"381.16\" x2=\"94.96\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"296.99\" x2=\"375.55\" y2=\"296.99\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.01\" y1=\"381.16\" x2=\"123.01\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"268.93\" x2=\"375.55\" y2=\"268.93\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.07\" y1=\"381.16\" x2=\"151.07\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"240.87\" x2=\"375.55\" y2=\"240.87\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"179.13\" y1=\"381.16\" x2=\"179.13\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"184.75\" x2=\"375.55\" y2=\"184.75\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"235.25\" y1=\"381.16\" x2=\"235.25\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"156.69\" x2=\"375.55\" y2=\"156.69\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.31\" y1=\"381.16\" x2=\"263.31\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"128.63\" x2=\"375.55\" y2=\"128.63\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.37\" y1=\"381.16\" x2=\"291.37\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"100.57\" x2=\"375.55\" y2=\"100.57\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"319.43\" y1=\"381.16\" x2=\"319.43\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"72.51\" x2=\"375.55\" y2=\"72.51\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.49\" y1=\"381.16\" x2=\"347.49\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.84\" y1=\"44.45\" x2=\"375.55\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"375.55\" y1=\"381.16\" x2=\"375.55\" y2=\"44.45\" stroke=\"#e5e7eb\" stroke-width=\"0.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"212.81\" x2=\"398\" y2=\"212.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"207.19\" y1=\"398\" x2=\"207.19\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,212.81 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M207.19,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"38.84\" y1=\"209.81\" x2=\"38.84\" y2=\"215.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"94.96\" y1=\"209.81\" x2=\"94.96\" y2=\"215.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"263.31\" y1=\"209.81\" x2=\"263.31\" y2=\"215.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"319.43\" y1=\"209.81\" x2=\"319.43\" y2=\"215.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"375.55\" y1=\"209.81\" x2=\"375.55\" y2=\"215.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"151.07\" y1=\"209.81\" x2=\"151.07\" y2=\"215.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.19\" y1=\"381.16\" x2=\"210.19\" y2=\"381.16\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.19\" y1=\"325.04\" x2=\"210.19\" y2=\"325.04\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.19\" y1=\"268.93\" x2=\"210.19\" y2=\"268.93\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.19\" y1=\"156.69\" x2=\"210.19\" y2=\"156.69\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.19\" y1=\"100.57\" x2=\"210.19\" y2=\"100.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204.19\" y1=\"44.45\" x2=\"210.19\" y2=\"44.45\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"233.01,29.81 233.95,36.26 234.9,42.27 235.84,47.89 236.78,53.15 237.73,58.08 238.67,62.72 239.61,67.09 240.56,71.21 241.5,75.1 242.44,78.79 243.39,82.28 244.33,85.6 245.27,88.75 246.22,91.75 247.16,94.61 248.11,97.33 249.05,99.94 249.99,102.43 250.94,104.81 251.88,107.09 252.82,109.27 253.77,111.37 254.71,113.38 255.65,115.32 256.6,117.18 257.54,118.97 258.48,120.7 259.43,122.36 260.37,123.97 261.31,125.52 262.26,127.01 263.2,128.46 264.14,129.86 265.09,131.21 266.03,132.52 266.98,133.78 267.92,135.01 268.86,136.2 269.81,137.36 270.75,138.48 271.69,139.56 272.64,140.62 273.58,141.64 274.52,142.64 275.47,143.61 276.41,144.55 277.35,145.47 278.3,146.37 279.24,147.24 280.18,148.08 281.13,148.91 282.07,149.72 283.01,150.5 283.96,151.27 284.9,152.01 285.85,152.74 286.79,153.45 287.73,154.15 288.68,154.83 289.62,155.49 290.56,156.14 291.51,156.78 292.45,157.4 293.39,158 294.34,158.6 295.28,159.18 296.22,159.74 297.17,160.3 298.11,160.85 299.05,161.38 300,161.9 300.94,162.41 301.89,162.92 302.83,163.41 303.77,163.89 304.72,164.36 305.66,164.83 306.6,165.28 307.55,165.73 308.49,166.17 309.43,166.6 310.38,167.02 311.32,167.44 312.26,167.84 313.21,168.24 314.15,168.64 315.09,169.02 316.04,169.4 316.98,169.78 317.92,170.14 318.87,170.5 319.81,170.86 320.76,171.21 321.7,171.55 322.64,171.89 323.59,172.22 324.53,172.54 325.47,172.87 326.42,173.18 327.36,173.49 328.3,173.8 329.25,174.1 330.19,174.4 331.13,174.69 332.08,174.98 333.02,175.26 333.96,175.54 334.91,175.82 335.85,176.09 336.79,176.35 337.74,176.62 338.68,176.88 339.63,177.13 340.57,177.39 341.51,177.64 342.46,177.88 343.4,178.12 344.34,178.36 345.29,178.6 346.23,178.83 347.17,179.06 348.12,179.28 349.06,179.51 350,179.73 350.95,179.94 351.89,180.16 352.83,180.37 353.78,180.58 354.72,180.78 355.66,180.99 356.61,181.19 357.55,181.39 358.5,181.58 359.44,181.78 360.38,181.97 361.33,182.16 362.27,182.34 363.21,182.53 364.16,182.71 365.1,182.89 366.04,183.07 366.99,183.24 367.93,183.42 368.87,183.59 369.82,183.76 370.76,183.92 371.7,184.09 372.65,184.25 373.59,184.42 374.54,184.58 375.48,184.73 376.42,184.89 377.37,185.05 378.31,185.2 379.25,185.35 380.2,185.5 381.14,185.65 382.08,185.79 383.03,185.94 383.97,186.08\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"30.42,239.53 31.36,239.67 32.3,239.82 33.25,239.96 34.19,240.11 35.14,240.26 36.08,240.41 37.02,240.57 37.97,240.72 38.91,240.88 39.85,241.04 40.8,241.2 41.74,241.36 42.68,241.52 43.63,241.69 44.57,241.86 45.51,242.02 46.46,242.2 47.4,242.37 48.34,242.55 49.29,242.72 50.23,242.9 51.18,243.08 52.12,243.27 53.06,243.46 54.01,243.64 54.95,243.84 55.89,244.03 56.84,244.22 57.78,244.42 58.72,244.62 59.67,244.83 60.61,245.03 61.55,245.24 62.5,245.45 63.44,245.67 64.38,245.89 65.33,246.11 66.27,246.33 67.21,246.55 68.16,246.78 69.1,247.02 70.05,247.25 70.99,247.49 71.93,247.73 72.88,247.98 73.82,248.23 74.76,248.48 75.71,248.73 76.65,248.99 77.59,249.26 78.54,249.52 79.48,249.8 80.42,250.07 81.37,250.35 82.31,250.63 83.25,250.92 84.2,251.21 85.14,251.51 86.08,251.81 87.03,252.12 87.97,252.43 88.92,252.75 89.86,253.07 90.8,253.39 91.75,253.73 92.69,254.06 93.63,254.41 94.58,254.75 95.52,255.11 96.46,255.47 97.41,255.84 98.35,256.21 99.29,256.59 100.24,256.97 101.18,257.37 102.12,257.77 103.07,258.17 104.01,258.59 104.95,259.01 105.9,259.44 106.84,259.88 107.79,260.33 108.73,260.78 109.67,261.25 110.62,261.72 111.56,262.2 112.5,262.7 113.45,263.2 114.39,263.71 115.33,264.23 116.28,264.77 117.22,265.31 118.16,265.87 119.11,266.44 120.05,267.02 120.99,267.61 121.94,268.22 122.88,268.84 123.83,269.47 124.77,270.12 125.71,270.78 126.66,271.46 127.6,272.16 128.54,272.87 129.49,273.6 130.43,274.35 131.37,275.11 132.32,275.9 133.26,276.7 134.2,277.53 135.15,278.38 136.09,279.25 137.03,280.14 137.98,281.06 138.92,282 139.86,282.97 140.81,283.97 141.75,284.99 142.7,286.05 143.64,287.14 144.58,288.26 145.53,289.41 146.47,290.6 147.41,291.83 148.36,293.1 149.3,294.4 150.24,295.76 151.19,297.15 152.13,298.6 153.07,300.09 154.02,301.64 154.96,303.25 155.9,304.91 156.85,306.64 157.79,308.43 158.73,310.29 159.68,312.23 160.62,314.24 161.57,316.34 162.51,318.53 163.45,320.81 164.4,323.19 165.34,325.67 166.28,328.28 167.23,331 168.17,333.86 169.11,336.86 170.06,340.01 171,343.33 171.94,346.82 172.89,350.51 173.83,354.4 174.77,358.52 175.72,362.89 176.66,367.53 177.61,372.46 178.55,377.72 179.49,383.34 180.44,389.35 181.38,395.8\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.07\" y1=\"212.81\" x2=\"151.07\" y2=\"296.99\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.19\" y1=\"296.99\" x2=\"151.07\" y2=\"296.99\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.19\" y1=\"100.57\" x2=\"249.28\" y2=\"100.57\" stroke=\"#f59e0b\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.28\" y1=\"100.57\" x2=\"249.28\" y2=\"212.81\" stroke=\"#f59e0b\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.19\" y1=\"156.69\" x2=\"291.37\" y2=\"156.69\" stroke=\"#f59e0b\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.37\" y1=\"156.69\" x2=\"291.37\" y2=\"212.81\" stroke=\"#f59e0b\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"179.13\" y1=\"389.58\" x2=\"179.13\" y2=\"212.81\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.31\" y1=\"212.81\" x2=\"263.31\" y2=\"36.03\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"207.19\" y1=\"128.63\" x2=\"263.31\" y2=\"128.63\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"230.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"215.19\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"193.19\" y=\"228.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"34.84\" y=\"228.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text><text x=\"90.96\" y=\"228.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"259.31\" y=\"228.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"315.43\" y=\"228.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"371.55\" y=\"228.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"142.07\" y=\"205.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"189.19\" y=\"385.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text><text x=\"189.19\" y=\"329.04\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"189.19\" y=\"272.93\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"189.19\" y=\"160.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"189.19\" y=\"104.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"189.19\" y=\"48.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><circle cx=\"38.84\" cy=\"240.87\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"123.01\" cy=\"268.93\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"151.07\" cy=\"296.99\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"179.13\" cy=\"381.16\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"235.25\" cy=\"44.45\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"263.31\" cy=\"128.63\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"291.37\" cy=\"156.69\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"375.55\" cy=\"184.75\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"151.07\" cy=\"296.99\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"99.07\" y=\"312.99\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">(-2, -3)</text><circle cx=\"263.31\" cy=\"128.63\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"269.31\" y=\"122.63\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">(2, 3)</text><circle cx=\"179.13\" cy=\"381.16\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"123.13\" y=\"386.16\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">(-1, -6)</text></svg>",
          "caption": "函数 $y=\\dfrac{6}{x}$ 的图象及第（1）（2）（3）问对应的关键点与分界线",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "作出的反比例函数 $y=\\dfrac{6}{x}$ 的两支图象与描出的整点"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（1）问：$x=-2$ 对应的点 $(-2,-3)$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "第（2）问：$2<y<4$ 对应的范围 $\\dfrac{3}{2}<x<3$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "第（3）问：分界点 $(-1,-6)$ 与 $(2,3)$，对应 $y<-6$ 或 $y>3$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问直接把端点 $x=-1$ 和 $x=2$ 代入得 $-6$ 和 $3$，错写成 $-6<y<3$；这是跨象限反比例函数最容易掉进的陷阱，看图即可发现 $y$ 在两头向外延伸，而不是夹在中间。",
        "画双曲线时用直尺连成折线，或者把曲线画到与坐标轴相交，都会被扣分。"
      ],
      "summary": "由反比例函数图象求取值范围：先看区间是否跨过 $0$；同象限内直接卡两端点，跨过 $0$ 时务必拆成负、正两段分别看两支图象。"
    },
    "22": {
      "answer": "（1）$y=-x-2$，$C(-2,0)$；（2）$6$；（3）$P(4,0)$ 或 $P(-8,0)$",
      "knowledge": [
        {
          "name": "待定系数法求一次函数解析式",
          "content": "已知直线上两个点的坐标，分别代入 $y=kx+b$ 得到二元一次方程组，解出 $k$ 和 $b$ 即可得到解析式；求直线与 $x$ 轴的交点时，令 $y=0$ 解方程。"
        },
        {
          "name": "割补法求坐标系中斜三角形的面积",
          "content": "三角形的三条边都不在坐标轴上，但有一条边与坐标轴相交（如 $AB$ 交 $x$ 轴于点 $C$）时，以原点到交点的线段 $OC$ 为公共底，把原三角形拆成坐标轴上、下两个三角形分别算面积再相加。"
        }
      ],
      "keys": [
        {
          "q": "反比例函数 $y=-\\frac{8}{x}$ 的图象交于 $A(-4,2)$，$B(2,c)$ 两点",
          "m": "点 $B$ 在反比例函数图象上，把 $x=2$ 代入 $y=-\\dfrac{8}{x}$ 先求出 $c$，得到点 $B$ 的完整坐标。",
          "at": [
            [
              1,
              "$\\because$ 点 $B(2,c)$ 在反比例函数 $y=-\\dfrac{8}{x}$ 的图象上"
            ]
          ]
        },
        {
          "q": "一次函数与 $x$ 轴交于点 $C$",
          "m": "点 $C$ 的纵坐标是 $0$，令 $y=0$ 可求出 $C$ 的坐标；同时点 $C$ 把 $\\triangle AOB$ 分成上下两块。",
          "at": [
            [
              1,
              "令 $y=0$，得 $-x-2=0$"
            ],
            [
              2,
              "$OC=|-2|=2$"
            ]
          ]
        },
        {
          "q": "点 $P$ 为 $x$ 轴上的一点",
          "m": "点 $P$ 可以在点 $C$ 的右边，也可以在点 $C$ 的左边，所以线段长 $CP$ 要加绝对值，有两个解。",
          "at": [
            [
              3,
              "设点 $P$ 的坐标为 $(m,0)$，则 $CP=|m-(-2)|=|m+2|$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle BCP}=2S_{\\triangle AOB}$",
          "m": "由第（2）问得 $S_{\\triangle BCP}=12$，以 $x$ 轴上的 $CP$ 为底、$|y_B|$ 为高列方程求 $CP$。",
          "at": [
            [
              3,
              "$\\because S_{\\triangle BCP}=2S_{\\triangle AOB}=2\\times 6=12$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求一次函数的解析式和点 $C$ 的坐标",
          "m": "先求 $B$ 的坐标，再求 $k$、$b$ 和 $C$。"
        },
        {
          "goal": true,
          "q": "求出点 $P$ 的坐标",
          "m": "写出 $x$ 轴上满足条件的两个点的坐标。"
        }
      ],
      "idea": "第（1）问先由反比例函数求出点 $B$ 的坐标，再用待定系数法求一次函数解析式和点 $C$；第（2）问连接 $OA$、$OB$，用 $x$ 轴把 $\\triangle AOB$ 分成 $\\triangle AOC$ 和 $\\triangle BOC$ 相加求面积；第（3）问以 $CP$ 为底、点 $B$ 到 $x$ 轴的距离为高列出绝对值方程，求出点 $P$ 的两个位置。",
      "steps": [
        {
          "title": "（1）求点 $B$、一次函数解析式及点 $C$ 的坐标",
          "work": [
            "$\\because$ 点 $B(2,c)$ 在反比例函数 $y=-\\dfrac{8}{x}$ 的图象上",
            "$\\therefore c=-\\dfrac{8}{2}=-4$，即点 $B$ 的坐标为 $(2,-4)$",
            "把 $A(-4,2)$ 和 $B(2,-4)$ 分别代入一次函数 $y=kx+b$，得方程组：$-4k+b=2$ 和 $2k+b=-4$",
            "用第二个方程减去第一个方程：$(2k+b)-(-4k+b)=-4-2$",
            "$6k=-6$（合并同类项）",
            "$k=-1$（两边都除以 $6$）",
            "把 $k=-1$ 代入 $2k+b=-4$，得 $2\\times(-1)+b=-4$，解得 $b=-2$",
            "$\\therefore$ 一次函数的解析式为 $y=-x-2$",
            "令 $y=0$，得 $-x-2=0$，解得 $x=-2$",
            "$\\therefore$ 点 $C$ 的坐标为 $(-2,0)$"
          ],
          "why": "先补齐点 $B$ 的纵坐标，有两个已知点才能确定一次函数的两个待定系数 $k$ 和 $b$。"
        },
        {
          "title": "（2）用分割法求 $\\triangle AOB$ 的面积",
          "work": [
            "连接 $OA$、$OB$（图中红色虚线）",
            "由点 $C(-2,0)$ 得 $OC=|-2|=2$",
            "$\\triangle AOC$ 以 $OC$ 为底，高是点 $A(-4,2)$ 到 $x$ 轴的距离 $|y_A|=2$，$\\therefore S_{\\triangle AOC}=\\dfrac{1}{2}\\times OC\\times |y_A|=\\dfrac{1}{2}\\times 2\\times 2=2$",
            "$\\triangle BOC$ 以 $OC$ 为底，高是点 $B(2,-4)$ 到 $x$ 轴的距离 $|y_B|=|-4|=4$，$\\therefore S_{\\triangle BOC}=\\dfrac{1}{2}\\times OC\\times |y_B|=\\dfrac{1}{2}\\times 2\\times 4=4$",
            "$\\therefore S_{\\triangle AOB}=S_{\\triangle AOC}+S_{\\triangle BOC}=2+4=6$（图中橙色区域）"
          ],
          "why": "$\\triangle AOB$ 的三条边都不在坐标轴上，利用交点 $C$ 沿 $x$ 轴切成上下两个底边都是 $OC$ 的三角形，底和高都能直接从坐标读出来。"
        },
        {
          "title": "（3）列绝对值方程求点 $P$ 的两个坐标",
          "work": [
            "$\\because S_{\\triangle BCP}=2S_{\\triangle AOB}=2\\times 6=12$",
            "设点 $P$ 的坐标为 $(m,0)$，则 $CP=|m-(-2)|=|m+2|$",
            "点 $C$ 和点 $P$ 都在 $x$ 轴上，以 $CP$ 为底，高是点 $B(2,-4)$ 到 $x$ 轴的距离 $|y_B|=4$",
            "$\\therefore\\dfrac{1}{2}\\times |m+2|\\times 4=12$",
            "$2|m+2|=12$",
            "$|m+2|=6$（两边都除以 $2$）",
            "$\\therefore m+2=6$ 或 $m+2=-6$",
            "解得 $m=4$ 或 $m=-8$",
            "$\\therefore$ 点 $P$ 的坐标为 $(4,0)$ 或 $(-8,0)$（图中蓝色点 $P_1$ 和 $P_2$）"
          ],
          "why": "点 $P$ 在 $x$ 轴上没有限定在点 $C$ 的哪一侧，向左走 $6$ 个单位和向右走 $6$ 个单位都能围出面积为 $12$ 的三角形。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 点 $P$ 的坐标为 $(4,0)$ 或 $(-8,0)$"
      ],
      "check": "验算第（3）问：当 $P_1(4,0)$ 时，$CP_1=4-(-2)=6$，$S_{\\triangle BCP_1}=\\dfrac{1}{2}\\times 6\\times 4=12=2\\times 6$；当 $P_2(-8,0)$ 时，$CP_2=-2-(-8)=6$，$S_{\\triangle BCP_2}=\\dfrac{1}{2}\\times 6\\times 4=12=2\\times 6$，两解均成立。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 306.22\"><polygon points=\"161.14,86.22 268.16,139.73 321.68,246.76\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"139.73\" x2=\"418\" y2=\"139.73\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"268.16\" y1=\"284.22\" x2=\"268.16\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M418,139.73 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M268.16,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"32.7,115.41 33.86,115.29 35.01,115.16 36.16,115.04 37.32,114.92 38.47,114.79 39.63,114.67 40.78,114.54 41.93,114.41 43.09,114.28 44.24,114.15 45.4,114.02 46.55,113.89 47.7,113.75 48.86,113.61 50.01,113.48 51.16,113.34 52.32,113.19 53.47,113.05 54.63,112.91 55.78,112.76 56.93,112.61 58.09,112.47 59.24,112.32 60.4,112.16 61.55,112.01 62.7,111.85 63.86,111.7 65.01,111.54 66.17,111.38 67.32,111.21 68.47,111.05 69.63,110.88 70.78,110.71 71.93,110.54 73.09,110.37 74.24,110.19 75.4,110.02 76.55,109.84 77.7,109.66 78.86,109.47 80.01,109.29 81.17,109.1 82.32,108.91 83.47,108.72 84.63,108.52 85.78,108.33 86.94,108.13 88.09,107.92 89.24,107.72 90.4,107.51 91.55,107.3 92.7,107.09 93.86,106.87 95.01,106.65 96.17,106.43 97.32,106.21 98.47,105.98 99.63,105.75 100.78,105.51 101.94,105.27 103.09,105.03 104.24,104.79 105.4,104.54 106.55,104.29 107.71,104.04 108.86,103.78 110.01,103.51 111.17,103.25 112.32,102.98 113.47,102.7 114.63,102.43 115.78,102.14 116.94,101.86 118.09,101.57 119.24,101.27 120.4,100.97 121.55,100.66 122.71,100.35 123.86,100.04 125.01,99.72 126.17,99.39 127.32,99.06 128.48,98.73 129.63,98.39 130.78,98.04 131.94,97.69 133.09,97.33 134.24,96.96 135.4,96.59 136.55,96.21 137.71,95.83 138.86,95.44 140.01,95.04 141.17,94.63 142.32,94.22 143.48,93.8 144.63,93.37 145.78,92.93 146.94,92.48 148.09,92.03 149.25,91.57 150.4,91.09 151.55,90.61 152.71,90.12 153.86,89.62 155.01,89.11 156.17,88.59 157.32,88.06 158.48,87.51 159.63,86.96 160.78,86.39 161.94,85.81 163.09,85.22 164.25,84.61 165.4,84 166.55,83.36 167.71,82.72 168.86,82.05 170.02,81.37 171.17,80.68 172.32,79.97 173.48,79.24 174.63,78.49 175.78,77.73 176.94,76.95 178.09,76.14 179.25,75.32 180.4,74.47 181.55,73.6 182.71,72.71 183.86,71.79 185.02,70.85 186.17,69.88 187.32,68.88 188.48,67.85 189.63,66.8 190.78,65.71 191.94,64.59 193.09,63.44 194.25,62.24 195.4,61.02 196.55,59.75 197.71,58.44 198.86,57.08 200.02,55.68 201.17,54.24 202.32,52.74 203.48,51.19 204.63,49.58 205.79,47.91 206.94,46.18 208.09,44.38 209.25,42.52 210.4,40.57 211.55,38.55 212.71,36.45 213.86,34.25 215.02,31.96 216.17,29.57 217.32,27.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"309.64,277.83 310.25,275.83 310.86,273.88 311.47,271.99 312.08,270.15 312.69,268.36 313.3,266.62 313.91,264.93 314.52,263.28 315.13,261.68 315.74,260.11 316.35,258.59 316.96,257.1 317.57,255.65 318.18,254.24 318.79,252.85 319.4,251.51 320.01,250.19 320.62,248.91 321.23,247.65 321.84,246.42 322.45,245.22 323.06,244.05 323.67,242.9 324.28,241.78 324.89,240.68 325.51,239.61 326.12,238.56 326.73,237.53 327.34,236.52 327.95,235.53 328.56,234.56 329.17,233.61 329.78,232.68 330.39,231.77 331,230.88 331.61,230 332.22,229.14 332.83,228.3 333.44,227.47 334.05,226.66 334.66,225.86 335.27,225.07 335.88,224.3 336.49,223.55 337.1,222.81 337.71,222.08 338.32,221.36 338.93,220.66 339.54,219.97 340.15,219.29 340.76,218.62 341.38,217.96 341.99,217.31 342.6,216.68 343.21,216.05 343.82,215.43 344.43,214.83 345.04,214.23 345.65,213.65 346.26,213.07 346.87,212.5 347.48,211.94 348.09,211.39 348.7,210.84 349.31,210.31 349.92,209.78 350.53,209.26 351.14,208.75 351.75,208.25 352.36,207.75 352.97,207.26 353.58,206.78 354.19,206.3 354.8,205.83 355.41,205.37 356.02,204.92 356.64,204.47 357.25,204.02 357.86,203.58 358.47,203.15 359.08,202.73 359.69,202.31 360.3,201.89 360.91,201.48 361.52,201.08 362.13,200.68 362.74,200.29 363.35,199.9 363.96,199.52 364.57,199.14 365.18,198.76 365.79,198.39 366.4,198.03 367.01,197.67 367.62,197.31 368.23,196.96 368.84,196.62 369.45,196.27 370.06,195.93 370.67,195.6 371.28,195.27 371.89,194.94 372.51,194.62 373.12,194.3 373.73,193.99 374.34,193.67 374.95,193.36 375.56,193.06 376.17,192.76 376.78,192.46 377.39,192.17 378,191.87 378.61,191.59 379.22,191.3 379.83,191.02 380.44,190.74 381.05,190.46 381.66,190.19 382.27,189.92 382.88,189.65 383.49,189.39 384.1,189.13 384.71,188.87 385.32,188.61 385.93,188.36 386.54,188.11 387.15,187.86 387.76,187.62 388.38,187.37 388.99,187.13 389.6,186.89 390.21,186.66 390.82,186.43 391.43,186.19 392.04,185.96 392.65,185.74 393.26,185.51 393.87,185.29 394.48,185.07 395.09,184.85 395.7,184.64 396.31,184.42 396.92,184.21 397.53,184 398.14,183.79 398.75,183.59 399.36,183.38 399.97,183.18 400.58,182.98 401.19,182.78 401.8,182.59 402.41,182.39 403.02,182.2 403.63,182.01 404.25,181.82 404.86,181.63 405.47,181.44 406.08,181.26 406.69,181.08 407.3,180.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"107.62\" y1=\"32.7\" x2=\"353.78\" y2=\"278.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.16\" y1=\"139.73\" x2=\"161.14\" y2=\"86.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.16\" y1=\"139.73\" x2=\"321.68\" y2=\"246.76\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"321.68\" y1=\"246.76\" x2=\"375.19\" y2=\"139.73\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"321.68\" y1=\"246.76\" x2=\"54.11\" y2=\"139.73\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"157.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"276.16\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"254.16\" y=\"155.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"161.14\" cy=\"86.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"157.14\" y=\"75.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"321.68\" cy=\"246.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.68\" y=\"248.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"214.65\" cy=\"139.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"198.65\" y=\"157.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"375.19\" cy=\"139.73\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"371.19\" y=\"129.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"54.11\" cy=\"139.73\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"46.11\" y=\"129.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "连接 $OA$、$OB$ 用 $x$ 轴把 $\\triangle AOB$ 分成两块求面积；$x$ 轴上满足条件的点 $P$ 在点 $C$ 的左、右两侧各有一个",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（2）问连接 $OA$、$OB$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "由 $\\triangle AOC$ 与 $\\triangle BOC$ 拼成的 $\\triangle AOB$（面积为 $6$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "第（3）问两种位置 $P_1(4,0)$、$P_2(-8,0)$ 及连线 $BP_1$、$BP_2$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问求 $S_{\\triangle BOC}$ 时把点 $B$ 的纵坐标 $-4$ 直接代入而忘了加绝对值，会算成 $2+(-4)=-2$。",
        "第（3）问只求了点 $C$ 右侧的 $(4,0)$，漏掉了左侧的 $(-8,0)$；坐标轴上已知线段长度求点坐标时一定要考虑左右（或上下）两种方向。"
      ],
      "summary": "一次函数与反比例函数交点面积问题：用交点与坐标轴把斜三角形一分为二求面积；坐标轴上动点按面积反推坐标时，用绝对值表示底边长，避免漏解。"
    },
    "23": {
      "answer": "（1）$BD=EC$，$EA^2=EB^2+EC^2$；（2）$EA^2=EC^2+2BE^2$（理由见解析）；（3）$2$",
      "knowledge": [
        {
          "name": "等腰三角形手拉手全等与相似",
          "content": "两个顶角相等的等腰三角形共一个底角顶点（本题中共同的底角顶点是 $A$）：当顶角为 $60^\\circ$ 时，两个都是等边三角形，腰与底相等，得到全等（SAS）；当顶角为 $90^\\circ$ 时，两个都是等腰直角三角形，腰与底之比都是 $\\dfrac{\\sqrt{2}}{2}$，得到相似（两边成比例且夹角相等）。"
        },
        {
          "name": "直角三角形的勾股定理",
          "content": "当两锐角和为 $90^\\circ$ 经等角代换拼出一个直角（本题中 $\\angle DBE=90^\\circ$）后，直角三角形三边满足两直角边的平方和等于斜边的平方，从而建立三条线段之间的平方关系。"
        }
      ],
      "keys": [
        {
          "q": "$BA=BC$，$DA=DE$，且 $\\angle ABC=\\angle ADE=\\alpha$",
          "m": "$\\triangle ABC$ 和 $\\triangle ADE$ 是两个顶角都为 $\\alpha$ 的等腰三角形，点 $A$ 是共同的底角顶点，底角相等，腰与底的比也相等。",
          "at": [
            [
              1,
              "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=60^\\circ$"
            ],
            [
              3,
              "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle ACE+\\angle ABE=90^\\circ$",
          "m": "把 $\\angle ACE$ 换成全等或相似得到的对应角 $\\angle ABD$，就能拼出 $\\angle DBE=90^\\circ$，这是用勾股定理的桥梁。",
          "at": [
            [
              2,
              "$\\because\\angle ACE+\\angle ABE=90^\\circ$"
            ],
            [
              4,
              "$\\because\\angle ACE+\\angle ABE=90^\\circ$"
            ]
          ]
        },
        {
          "q": "当点 $E$ 在线段 $CD$ 上时",
          "m": "说明 $D$、$E$、$C$ 三点共线，由此可得 $\\angle AEC=180^\\circ-45^\\circ=135^\\circ$，进而推出 $\\angle BDE=45^\\circ$，使 $\\triangle BDE$ 成为等腰直角三角形。",
          "at": [
            [
              5,
              "$\\because$ 点 $E$ 在线段 $CD$ 上，$D$、$E$、$C$ 三点共线"
            ]
          ]
        },
        {
          "q": "$BC=2\\sqrt{5}$",
          "m": "在等腰直角三角形 $ABC$ 中可算出斜边 $AC=2\\sqrt{10}$，再在直角三角形 $ADC$ 中用勾股定理算出边长。",
          "at": [
            [
              6,
              "$\\because$ 在等腰直角三角形 $ABC$ 中，$BC=2\\sqrt{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "请写出线段 $EA$，$EB$，$EC$ 的数量关系，并说明理由",
          "m": "仿照第（1）问，把全等升级为相似，代入直角三角形 $DBE$ 的勾股定理。"
        },
        {
          "goal": true,
          "q": "直接写出 $\\triangle BDE$ 的面积",
          "m": "求出等腰直角三角形 $BDE$ 的直角边长 $BD$，再算面积。"
        }
      ],
      "idea": "第（1）问证 $\\triangle ABD\\cong\\triangle ACE$ 得 $BD=EC$ 和 $\\angle DBE=90^\\circ$，用勾股定理得 $EA^2=EB^2+EC^2$。第（2）问把全等换成相似 $\\triangle ABD\\sim\\triangle ACE$，同样推出 $\\angle DBE=90^\\circ$，并把 $DE=\\dfrac{\\sqrt{2}}{2}EA$、$BD=\\dfrac{\\sqrt{2}}{2}EC$ 代入勾股定理。第（3）问由 $D$、$E$、$C$ 共线推出 $\\angle ADB=\\angle AEC=135^\\circ$ 和 $\\angle BDE=45^\\circ$，得到 $AD=DE=EC$，在直角三角形 $ADC$ 中用勾股定理算出边长后求面积。",
      "steps": [
        {
          "title": "（1）当 $\\alpha=60^\\circ$ 时，证 $\\triangle ABD\\cong\\triangle ACE$ 得 $BD=EC$",
          "work": [
            "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=60^\\circ$",
            "$\\therefore\\triangle ABC$ 和 $\\triangle ADE$ 都是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore AB=AC$，$AD=AE=DE$，$\\angle BAC=\\angle DAE=60^\\circ$（等边三角形的三条边相等，三个角都是 $60^\\circ$）",
            "$\\therefore\\angle DAE-\\angle BAE=\\angle BAC-\\angle BAE$，即 $\\angle BAD=\\angle CAE$",
            "在 $\\triangle ABD$ 和 $\\triangle ACE$ 中，$AB=AC$，$\\angle BAD=\\angle CAE$，$AD=AE$",
            "$\\therefore\\triangle ABD\\cong\\triangle ACE$（SAS）",
            "$\\therefore BD=EC$，$\\angle ABD=\\angle ACE$（全等三角形的对应边相等，对应角相等）"
          ],
          "why": "两个等边三角形共顶点 $A$，是标准的手拉手全等模型，先证全等把 $EC$ 搬到 $BD$ 上。"
        },
        {
          "title": "（1）拼出直角 $\\angle DBE=90^\\circ$，得 $EA$、$EB$、$EC$ 的关系",
          "work": [
            "$\\because\\angle ACE+\\angle ABE=90^\\circ$，且 $\\angle ABD=\\angle ACE$",
            "$\\therefore\\angle ABD+\\angle ABE=90^\\circ$，即 $\\angle DBE=90^\\circ$",
            "在直角三角形 $DBE$ 中，$DE^2=EB^2+BD^2$（勾股定理）",
            "$\\because DE=EA$，$BD=EC$",
            "$\\therefore EA^2=EB^2+EC^2$"
          ],
          "why": "已知的两角之和 $90^\\circ$ 通过全等代换集中到同一个角 $\\angle DBE$ 里，立即就能用勾股定理。"
        },
        {
          "title": "（2）当 $\\alpha=90^\\circ$ 时，证 $\\triangle ABD\\sim\\triangle ACE$",
          "work": [
            "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=90^\\circ$",
            "$\\therefore\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形",
            "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
            "由勾股定理得 $AC=\\sqrt{AB^2+BC^2}=\\sqrt{2}AB$，$AE=\\sqrt{AD^2+DE^2}=\\sqrt{2}AD$",
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$，$\\dfrac{AD}{AE}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$",
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AD}{AE}$，即 $\\dfrac{AB}{AD}=\\dfrac{AC}{AE}$",
            "又 $\\because\\angle BAD=\\angle DAE-\\angle BAE=45^\\circ-\\angle BAE$，$\\angle CAE=\\angle BAC-\\angle BAE=45^\\circ-\\angle BAE$",
            "$\\therefore\\angle BAD=\\angle CAE$",
            "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似，第一幅图中蓝色与橙色区域）"
          ],
          "why": "从 $60^\\circ$ 变成 $90^\\circ$ 后，腰和底不再相等，而是变成了固定的 $\\dfrac{\\sqrt{2}}{2}$ 倍，所以全等自然升级为相似。"
        },
        {
          "title": "（2）推导出 $EA^2=EC^2+2BE^2$",
          "work": [
            "$\\because\\triangle ABD\\sim\\triangle ACE$",
            "$\\therefore\\angle ABD=\\angle ACE$（相似三角形的对应角相等），$\\dfrac{BD}{EC}=\\dfrac{AB}{AC}=\\dfrac{\\sqrt{2}}{2}$（相似三角形的对应边成比例）",
            "$\\therefore BD=\\dfrac{\\sqrt{2}}{2}EC$",
            "$\\because\\angle ACE+\\angle ABE=90^\\circ$，且 $\\angle ABD=\\angle ACE$",
            "$\\therefore\\angle ABD+\\angle ABE=90^\\circ$，即 $\\angle DBE=90^\\circ$（第一幅图中红色直角符号）",
            "在直角三角形 $DBE$ 中，$DE^2=BD^2+BE^2$（勾股定理）",
            "又 $\\because$ 等腰直角三角形 $ADE$ 中 $EA=\\sqrt{2}DE$，$\\therefore DE=\\dfrac{\\sqrt{2}}{2}EA$",
            "把 $DE=\\dfrac{\\sqrt{2}}{2}EA$ 和 $BD=\\dfrac{\\sqrt{2}}{2}EC$ 代入 $DE^2=BD^2+BE^2$：",
            "$\\left(\\dfrac{\\sqrt{2}}{2}EA\\right)^2=\\left(\\dfrac{\\sqrt{2}}{2}EC\\right)^2+BE^2$",
            "$\\dfrac{1}{2}EA^2=\\dfrac{1}{2}EC^2+BE^2$",
            "两边都乘 $2$，得 $EA^2=EC^2+2BE^2$"
          ],
          "why": "仍然把三条边先都换到直角三角形 $DBE$ 的三边上，再用勾股定理化简。"
        },
        {
          "title": "（3）由 $D$、$E$、$C$ 共线证 $\\triangle BDE$ 是等腰直角三角形，且 $AD=DE=EC$",
          "work": [
            "$\\because$ 点 $E$ 在线段 $CD$ 上，$D$、$E$、$C$ 三点共线（第二幅图中红色虚线）",
            "在等腰直角三角形 $ADE$ 中，$\\angle DEA=45^\\circ$",
            "$\\therefore\\angle AEC=180^\\circ-\\angle DEA=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
            "由第（2）问已证 $\\triangle ABD\\sim\\triangle ACE$，得 $\\angle ADB=\\angle AEC=135^\\circ$（相似三角形的对应角相等）",
            "又 $\\because\\angle ADE=90^\\circ$",
            "$\\therefore\\angle BDE=\\angle ADB-\\angle ADE=135^\\circ-90^\\circ=45^\\circ$（第二幅图中绿色角弧）",
            "由第（2）问已证 $\\angle DBE=90^\\circ$（第二幅图中红色直角符号）",
            "$\\therefore\\angle BED=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\triangle BDE$（第二幅图中橙色区域）是等腰直角三角形，$BD=BE$，$DE=\\sqrt{2}BD$",
            "又由第（2）问知 $BD=\\dfrac{\\sqrt{2}}{2}EC$，即 $EC=\\sqrt{2}BD$",
            "$\\therefore AD=DE=EC=\\sqrt{2}BD$"
          ],
          "why": "三点共线给出的 $180^\\circ-45^\\circ=135^\\circ$ 是打开第（3）问的钥匙，传到 $\\angle ADB$ 后减掉 $90^\\circ$，立刻得到 $45^\\circ$。"
        },
        {
          "title": "（3）在直角三角形 $ADC$ 中用勾股定理求边长和面积",
          "work": [
            "$\\because$ 在等腰直角三角形 $ABC$ 中，$BC=2\\sqrt{5}$，$\\angle ABC=90^\\circ$",
            "$\\therefore AC=\\sqrt{2}BC=\\sqrt{2}\\times 2\\sqrt{5}=2\\sqrt{10}$",
            "设 $AD=DE=EC=x$（$x>0$），则 $DC=DE+EC=x+x=2x$",
            "$\\because$ 点 $E$ 在线段 $CD$ 上且 $\\angle ADE=90^\\circ$，$\\therefore\\angle ADC=90^\\circ$（第二幅图中蓝色直角三角形 $ADC$）",
            "在直角三角形 $ADC$ 中，$AD^2+DC^2=AC^2$（勾股定理）",
            "$x^2+(2x)^2=(2\\sqrt{10})^2$",
            "$5x^2=40$（合并同类项）",
            "$x^2=8$（两边都除以 $5$）",
            "$\\because DE=\\sqrt{2}BD$，即 $x=\\sqrt{2}BD$，$\\therefore BD^2=\\dfrac{x^2}{2}=\\dfrac{8}{2}=4$",
            "$\\therefore BD=BE=2$（边长取正数）",
            "$\\therefore S_{\\triangle BDE}=\\dfrac{1}{2}\\times BD\\times BE=\\dfrac{1}{2}\\times 2\\times 2=2$"
          ],
          "why": "点 $E$ 在线段 $CD$ 上，所以 $\\angle ADC$ 就是直角 $\\angle ADE$，在直角三角形 $ADC$ 里一条勾股定理就能直接算出 $x^2=8$。"
        }
      ],
      "crux": 5,
      "end": [
        6,
        "$\\therefore S_{\\triangle BDE}=\\dfrac{1}{2}\\times BD\\times BE=\\dfrac{1}{2}\\times 2\\times 2=2$"
      ],
      "check": "用第（2）问结论验算第（3）问：由 $x=2\\sqrt{2}$ 得 $EA=\\sqrt{2}AD=4$，$EC=2\\sqrt{2}$，$BE=2$；检验 $EA^2=4^2=16$，$EC^2+2BE^2=(2\\sqrt{2})^2+2\\times 2^2=8+8=16$，两边相等，正确。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 258.58\"><polygon points=\"51.26,207.32 197.56,61.01 93.85,86.7\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"51.26,207.32 343.86,207.32 214.47,129.29\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"51.26,207.32 197.56,61.01 343.86,207.32\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"51.26,207.32 93.85,86.7 214.47,129.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.56\" y1=\"61.01\" x2=\"93.85\" y2=\"86.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.56\" y1=\"61.01\" x2=\"214.47\" y2=\"129.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.86\" y1=\"207.32\" x2=\"214.47\" y2=\"129.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"192.61,65.96 197.56,70.91 202.51,65.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"90.85,95.18 99.34,98.18 102.34,89.69\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"185.91,63.9 188.8,75.55 200.45,72.66\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"51.26\" cy=\"207.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.26\" y=\"221.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"197.56\" cy=\"61.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"193.56\" y=\"51.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"343.86\" cy=\"207.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.86\" y=\"221.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"93.85\" cy=\"86.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"76.85\" y=\"82.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"214.47\" cy=\"129.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.47\" y=\"121.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "第（2）问：证明 $\\triangle ABD\\sim\\triangle ACE$（手拉手相似），再由角相加得 $\\angle DBE=90^\\circ$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle ABD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ACE$（与 $\\triangle ABD$ 相似，相似比为 $\\sqrt{2}:1$）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "由 $\\angle ABD+\\angle ABE=90^\\circ$ 证出的直角 $\\angle DBE$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 257.02\"><polygon points=\"50.01,207 109.08,88.88 345.32,207\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"197.67,59.35 109.08,88.88 227.2,147.94\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"50.01,207 197.67,59.35 345.32,207\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.01\" y1=\"207\" x2=\"109.08\" y2=\"88.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.01\" y1=\"207\" x2=\"227.2\" y2=\"147.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.67\" y1=\"59.35\" x2=\"109.08\" y2=\"88.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.67\" y1=\"59.35\" x2=\"227.2\" y2=\"147.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.08\" y1=\"88.88\" x2=\"345.32\" y2=\"207\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"105.05,96.93 113.1,100.96 117.12,92.91\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"189.13,62.2 191.97,70.74 200.51,67.89\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M134.69,80.34 A27,27 0 0,1 133.22,100.96\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"50.01\" cy=\"207\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.01\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"197.67\" cy=\"59.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"193.67\" y=\"49.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"345.32\" cy=\"207\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"351.32\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"109.08\" cy=\"88.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"91.08\" y=\"84.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"227.2\" cy=\"147.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.2\" y=\"167.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "第（3）问：当点 $E$ 在线段 $CD$ 上时，$\\triangle BDE$ 为等腰直角三角形，在直角三角形 $ADC$ 中用勾股定理求边长",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "共线线段 $DC$（含点 $E$）及直角 $\\angle DBE=90^\\circ$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "由 $135^\\circ-90^\\circ$ 求得的 $\\angle BDE=45^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角三角形 $\\triangle BDE$（面积为 $2$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "直角三角形 $\\triangle ADC$（$\\angle ADC=90^\\circ$，$DC=2AD$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问误把 $\\triangle ABD$ 与 $\\triangle ACE$ 的对应边写反，错写成 $BD=\\sqrt{2}EC$，导致系数 $2$ 的位置写错。",
        "第（3）问没有利用共线推出 $\\angle AEC=135^\\circ$，找不到 $\\angle BDE=45^\\circ$ 和直角三角形 $ADC$，就会卡住算不出边长。"
      ],
      "summary": "共底角顶点的手拉手探究题：第（1）问全等、第（2）问相似，套路一脉相承；遇到三点共线先用平角 $180^\\circ$ 算补角，再借相似把角传过去找特殊直角三角形。"
    },
    "24": {
      "answer": "（1）$y=\\dfrac{12}{x}\\ (x>0)$；（2）$\\tan\\angle BAM=\\dfrac{1}{3}$，$\\tan\\angle NAE=\\dfrac{1}{2}$；（3）$y=\\dfrac{1}{2}x+1$",
      "knowledge": [
        {
          "name": "坐标系中两点到原点的距离（勾股定理）",
          "content": "过第一象限点 $A(a,b)$ 作 $AM\\perp x$ 轴于点 $M$，则在直角三角形 $AOM$ 中，$OM=a$、$AM=b$，满足 $a^2+b^2=OA^2$。已知点在直线上且到原点距离固定时，用这条关系列一元二次方程求点坐标。"
        },
        {
          "name": "“$45^\\circ$ 半角正切”阅读材料结论",
          "content": "当两个锐角满足 $\\alpha+\\beta=45^\\circ$ 时，如果 $\\tan\\alpha=\\dfrac{1}{2}$，那么 $\\tan\\beta=\\dfrac{1}{3}$；如果 $\\tan\\alpha=\\dfrac{1}{3}$，那么 $\\tan\\beta=\\dfrac{1}{2}$。在矩形中出现 $45^\\circ$ 旋转角时，用 $90^\\circ-45^\\circ=45^\\circ$ 凑出两锐角和为 $45^\\circ$ 即可直接套用。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y=3x-9$ 与反比例函数 $y=\\frac{m}{x}\\ (x>0)$ 的图象交于点 $A$，与 $x$ 轴交于点 $B$",
          "m": "点 $A$ 在直线上，可设 $A(a,3a-9)$；令 $y=0$ 可求点 $B(3,0)$。",
          "at": [
            [
              1,
              "设点 $A$ 的坐标为 $(a,3a-9)$"
            ],
            [
              2,
              "令 $y=3x-9$ 中 $y=0$"
            ]
          ]
        },
        {
          "q": "点 $A$ 在第一象限（$y>0$）",
          "src": "题图",
          "m": "解出 $a$ 的两个正根后，要保证纵坐标 $3a-9>0$（即 $a>3$），据此舍去在第四象限的解。",
          "at": [
            [
              1,
              "$\\because$ 由题图知点 $A$ 在第一象限，$3a-9>0$，即 $a>3$"
            ]
          ]
        },
        {
          "q": "$OA=5$",
          "m": "在直角三角形 $AOM$ 中用 $OM^2+AM^2=OA^2$ 列出关于 $a$ 的方程。",
          "at": [
            [
              1,
              "$a^2+(3a-9)^2=5^2$"
            ]
          ]
        },
        {
          "q": "将直线 $AB$ 绕点 $A$ 顺时针旋转 $45^\\circ$ 后的直线与 $y$ 轴交于点 $E$",
          "m": "得到 $\\angle BAE=45^\\circ$；又矩形 $OMAN$ 中 $\\angle MAN=90^\\circ$，所以 $\\angle BAM+\\angle NAE=45^\\circ$，正好能用阅读材料的结论。",
          "at": [
            [
              3,
              "$\\because$ 直线 $AB$ 绕点 $A$ 顺时针旋转 $45^\\circ$ 得到直线 $AE$"
            ]
          ]
        },
        {
          "q": "若 $\\alpha+\\beta=45^\\circ$ 时，当 $\\tan\\alpha=\\frac{1}{3}$，则 $\\tan\\beta=\\frac{1}{2}$",
          "m": "算出 $\\tan\\angle BAM=\\dfrac{1}{3}$ 后，直接代入阅读材料结论就得 $\\tan\\angle NAE=\\dfrac{1}{2}$。",
          "at": [
            [
              3,
              "根据阅读材料的结论，当两锐角和为 $45^\\circ$ 且其中一个角的正切为 $\\dfrac{1}{3}$ 时，另一个角的正切为 $\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求直线 $AE$ 的解析式",
          "m": "先在直角三角形 $ANE$ 中算出 $NE$ 和点 $E$ 的坐标，再用 $A$、$E$ 两点求直线解析式。"
        }
      ],
      "idea": "第（1）问设 $A(a,3a-9)$，在直角三角形 $AOM$ 中用勾股定理结合第一象限条件解出 $A(4,3)$，从而求出 $m=12$。第（2）问先求 $B(3,0)$ 算出 $\\tan\\angle BAM=\\dfrac{1}{3}$，再由矩形角 $90^\\circ$ 减去旋转角 $45^\\circ$ 得两角和为 $45^\\circ$，套用阅读材料结论直接得 $\\tan\\angle NAE=\\dfrac{1}{2}$。第（3）问在直角三角形 $ANE$ 中求 $NE=2$、得 $E(0,1)$，最后用待定系数法求直线 $AE$ 的解析式。",
      "steps": [
        {
          "title": "（1）用勾股定理求点 $A$ 的坐标与反比例函数解析式",
          "work": [
            "设点 $A$ 的坐标为 $(a,3a-9)$（因为点 $A$ 在直线 $y=3x-9$ 上）",
            "$\\because$ 由题图知点 $A$ 在第一象限，$3a-9>0$，即 $a>3$",
            "$\\because AM\\perp x$ 轴于点 $M$，$\\therefore OM=a$，$AM=3a-9$",
            "在直角三角形 $AOM$ 中，$OM^2+AM^2=OA^2$（勾股定理）",
            "$a^2+(3a-9)^2=5^2$（代入 $OM=a$，$AM=3a-9$，$OA=5$）",
            "$a^2+9a^2-54a+81=25$（展开完全平方式）",
            "$10a^2-54a+56=0$（合并同类项、移项）",
            "$5a^2-27a+28=0$（两边都除以 $2$）",
            "$(a-4)(5a-7)=0$（因式分解）",
            "$\\therefore a_1=4$，$a_2=\\dfrac{7}{5}$",
            "$\\because a>3$，$\\therefore a=\\dfrac{7}{5}$ 舍去，取 $a=4$",
            "此时 $3a-9=3\\times 4-9=3$，$\\therefore$ 点 $A$ 的坐标为 $(4,3)$",
            "把 $A(4,3)$ 代入 $y=\\dfrac{m}{x}$，得 $3=\\dfrac{m}{4}$，解得 $m=12$",
            "$\\therefore$ 反比例函数的解析式为 $y=\\dfrac{12}{x}\\ (x>0)$"
          ],
          "why": "点 $A$ 在直线上，只用一个字母 $a$ 就能表示横、纵坐标，结合 $OA=5$ 就能列出一元二次方程。"
        },
        {
          "title": "（2）求 $\\tan\\angle BAM$",
          "work": [
            "令 $y=3x-9$ 中 $y=0$，得 $3x-9=0$，解得 $x=3$，$\\therefore B(3,0)$，$OB=3$",
            "由 $A(4,3)$ 和 $AM\\perp x$ 轴于点 $M$，得 $M(4,0)$，$OM=4$，$AM=3$",
            "$\\therefore BM=OM-OB=4-3=1$",
            "在直角三角形 $ABM$（图中蓝色区域）中，$\\angle AMB=90^\\circ$",
            "$\\therefore\\tan\\angle BAM=\\dfrac{BM}{AM}=\\dfrac{1}{3}$（锐角正切的定义）"
          ],
          "why": "点 $B$ 和点 $M$ 都在 $x$ 轴上，直接相减就能得到直角边 $BM=1$。"
        },
        {
          "title": "（2）利用矩形与阅读材料结论求 $\\tan\\angle NAE$",
          "work": [
            "$\\because AM\\perp x$ 轴，$AN\\perp y$ 轴，$x$ 轴 $\\perp y$ 轴",
            "$\\therefore$ 四边形 $OMAN$ 是矩形（有三个角是直角的四边形是矩形），$\\angle MAN=90^\\circ$",
            "$\\because$ 直线 $AB$ 绕点 $A$ 顺时针旋转 $45^\\circ$ 得到直线 $AE$，且射线 $AB$、$AE$ 都在 $\\angle MAN$ 内部",
            "$\\therefore\\angle BAE=45^\\circ$（图中红色角弧）",
            "$\\therefore\\angle BAM+\\angle NAE=\\angle MAN-\\angle BAE=90^\\circ-45^\\circ=45^\\circ$",
            "根据阅读材料的结论，当两锐角和为 $45^\\circ$ 且其中一个角的正切为 $\\dfrac{1}{3}$ 时，另一个角的正切为 $\\dfrac{1}{2}$",
            "$\\therefore\\tan\\angle NAE=\\dfrac{1}{2}$"
          ],
          "why": "把矩形的 $90^\\circ$ 拆成 $\\angle BAM$、$45^\\circ$、$\\angle NAE$ 三部分，刚好对齐阅读材料里的 $\\alpha+\\beta=45^\\circ$ 模型。"
        },
        {
          "title": "（3）求点 $E$ 的坐标，再用待定系数法求直线 $AE$ 的解析式",
          "work": [
            "由矩形 $OMAN$ 和 $A(4,3)$ 得 $AN=OM=4$，$ON=AM=3$，$\\angle ANE=90^\\circ$",
            "在直角三角形 $ANE$（图中绿色区域）中，$\\tan\\angle NAE=\\dfrac{NE}{AN}=\\dfrac{1}{2}$",
            "$\\therefore\\dfrac{NE}{4}=\\dfrac{1}{2}$，解得 $NE=2$（两边都乘 $4$）",
            "$\\because$ 点 $E$ 在线段 $ON$ 上，$\\therefore OE=ON-NE=3-2=1$",
            "$\\therefore$ 点 $E$ 的坐标为 $(0,1)$",
            "设直线 $AE$ 的解析式为 $y=kx+b$（$k\\ne 0$）",
            "把 $E(0,1)$ 和 $A(4,3)$ 代入 $y=kx+b$，得 $b=1$ 和 $4k+b=3$",
            "把 $b=1$ 代入 $4k+b=3$，得 $4k+1=3$，$4k=2$，解得 $k=\\dfrac{1}{2}$",
            "$\\therefore$ 直线 $AE$ 的解析式为 $y=\\dfrac{1}{2}x+1$"
          ],
          "why": "由 $\\tan\\angle NAE=\\dfrac{1}{2}$ 算出 $NE=2$ 后，用 $ON$ 减去 $NE$ 就得到点 $E$ 的纵坐标，再和点 $A$ 一起定出直线 $AE$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore$ 直线 $AE$ 的解析式为 $y=\\dfrac{1}{2}x+1$"
      ],
      "check": "验算第（1）问：$4^2+3^2=25=5^2$，且 $3\\times 4-9=3$，正确。验算第（3）问：把 $A(4,3)$ 代入 $y=\\dfrac{1}{2}x+1$ 得 $\\dfrac{1}{2}\\times 4+1=3$，把 $E(0,1)$ 代入得 $1$，且在直角三角形 $ANE$ 中 $NE=3-1=2$，$\\dfrac{NE}{AN}=\\dfrac{2}{4}=\\dfrac{1}{2}$，正确。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 402.91\"><polygon points=\"295.45,158.73 252.73,286.91 295.45,286.91\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"295.45,158.73 124.55,158.73 124.55,244.18\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"22\" y1=\"286.91\" x2=\"398\" y2=\"286.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"124.55\" y1=\"380.91\" x2=\"124.55\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,286.91 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M124.55,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"210,30.55 211.09,33.79 212.19,36.95 213.28,40.03 214.38,43.04 215.47,45.98 216.57,48.85 217.66,51.65 218.76,54.38 219.85,57.05 220.95,59.66 222.04,62.21 223.14,64.71 224.23,67.15 225.33,69.54 226.42,71.87 227.52,74.16 228.61,76.4 229.71,78.59 230.8,80.74 231.9,82.84 232.99,84.9 234.09,86.92 235.18,88.9 236.28,90.84 237.37,92.74 238.47,94.61 239.56,96.44 240.66,98.23 241.75,100 242.85,101.73 243.94,103.42 245.04,105.09 246.13,106.73 247.23,108.34 248.32,109.92 249.42,111.47 250.51,112.99 251.61,114.49 252.7,115.96 253.8,117.41 254.89,118.84 255.99,120.24 257.08,121.61 258.17,122.97 259.27,124.3 260.36,125.61 261.46,126.9 262.55,128.17 263.65,129.42 264.74,130.65 265.84,131.86 266.93,133.05 268.03,134.23 269.12,135.38 270.22,136.52 271.31,137.64 272.41,138.75 273.5,139.84 274.6,140.91 275.69,141.97 276.79,143.01 277.88,144.04 278.98,145.05 280.07,146.05 281.17,147.03 282.26,148.01 283.36,148.96 284.45,149.91 285.55,150.84 286.64,151.76 287.74,152.67 288.83,153.56 289.93,154.44 291.02,155.31 292.12,156.17 293.21,157.02 294.31,157.86 295.4,158.69 296.5,159.5 297.59,160.31 298.69,161.11 299.78,161.89 300.88,162.67 301.97,163.43 303.07,164.19 304.16,164.94 305.26,165.68 306.35,166.41 307.44,167.13 308.54,167.84 309.63,168.55 310.73,169.24 311.82,169.93 312.92,170.61 314.01,171.28 315.11,171.95 316.2,172.6 317.3,173.25 318.39,173.9 319.49,174.53 320.58,175.16 321.68,175.78 322.77,176.39 323.87,177 324.96,177.6 326.06,178.19 327.15,178.78 328.25,179.36 329.34,179.94 330.44,180.51 331.53,181.07 332.63,181.63 333.72,182.18 334.82,182.72 335.91,183.26 337.01,183.8 338.1,184.33 339.2,184.85 340.29,185.37 341.39,185.88 342.48,186.39 343.58,186.89 344.67,187.39 345.77,187.88 346.86,188.37 347.96,188.85 349.05,189.33 350.15,189.8 351.24,190.27 352.34,190.74 353.43,191.2 354.52,191.65 355.62,192.1 356.71,192.55 357.81,192.99 358.9,193.43 360,193.87 361.09,194.3 362.19,194.72 363.28,195.15 364.38,195.56 365.47,195.98 366.57,196.39 367.66,196.8 368.76,197.2 369.85,197.6 370.95,198 372.04,198.39 373.14,198.78 374.23,199.17 375.33,199.55 376.42,199.93 377.52,200.31 378.61,200.68 379.71,201.05 380.8,201.42 381.9,201.78 382.99,202.14 384.09,202.5 385.18,202.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.95\" y1=\"370.23\" x2=\"338.18\" y2=\"30.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.09\" y1=\"286.91\" x2=\"295.45\" y2=\"158.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.55\" y1=\"286.91\" x2=\"295.45\" y2=\"158.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.45\" y1=\"158.73\" x2=\"295.45\" y2=\"286.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.45\" y1=\"158.73\" x2=\"124.55\" y2=\"158.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"132.55\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"110.55\" y=\"302.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"295.45,278.91 287.45,278.91 287.45,286.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"132.55,158.73 132.55,166.73 124.55,166.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M295.45,186.73 A28,28 0 0,1 286.6,185.29\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M289.13,177.7 A20,20 0 0,1 277.57,167.67\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M270.41,171.25 A28,28 0 0,1 267.45,158.73\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"253.15\" y=\"203.16\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">45°</text><circle cx=\"295.45\" cy=\"158.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.45\" y=\"156.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"252.73\" cy=\"286.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.73\" y=\"280.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"295.45\" cy=\"286.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.45\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"124.55\" cy=\"158.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.55\" y=\"162.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"124.55\" cy=\"244.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.55\" y=\"240.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "在矩形 $OMAN$ 中，由 $\\angle BAM+\\angle NAE=45^\\circ$ 与阅读材料直接得 $\\tan\\angle NAE=\\dfrac{1}{2}$，再在直角三角形 $ANE$ 中求点 $E$ 的坐标",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "旋转角 $\\angle BAE=45^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "直角三角形 $\\triangle ABM$（$\\tan\\angle BAM=\\dfrac{1}{3}$）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "直角三角形 $\\triangle ANE$（$\\tan\\angle NAE=\\dfrac{1}{2}$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问求出 $a=4$ 和 $a=\\dfrac{7}{5}$ 时没有结合题图点 $A$ 在第一象限（$y>0$）舍去 $a=\\dfrac{7}{5}$；当 $a=\\dfrac{7}{5}$ 时点 $A$ 的纵坐标为 $-\\dfrac{24}{5}<0$，在第四象限。",
        "第（3）问算出 $NE=2$ 后直接把 $2$ 当成点 $E$ 的纵坐标，错写成 $E(0,2)$；$NE$ 是点 $E$ 到点 $N$ 的距离，点 $E$ 的纵坐标是 $OE=ON-NE=3-2=1$。"
      ],
      "summary": "阅读理解型函数几何综合题：读透材料的核心条件（两锐角和为 $45^\\circ$ 且正切值 $\\dfrac{1}{2}$ 与 $\\dfrac{1}{3}$ 互推），在新图里借坐标轴垂线构矩形，凑出 $90^\\circ-45^\\circ=45^\\circ$ 直接迁移套用。"
    }
  }
};
