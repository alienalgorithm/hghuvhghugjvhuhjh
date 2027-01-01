/* 2023 年 12 月济南市槐荫区九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-huaiyin-dec-2023"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "二次根式的化简与加减",
          "content": "把被开方数中的分母化去，并把能开得尽方的因数开到根号外面，化成最简二次根式后再合并同类二次根式。计算含有根号的式子时用。"
        },
        {
          "name": "夹逼法估算无理数的大小",
          "content": "要估算 $\\sqrt{a}$（$a>0$）的范围，找相邻两个整数的平方把 $a$ 夹在中间；如果前面有负号，不等号的方向要反过来。"
        }
      ],
      "keys": [
        {
          "q": "$m=5\\sqrt{\\frac{1}{5}}-\\sqrt{45}$",
          "m": "先把两项都化成含 $\\sqrt{5}$ 的最简二次根式，合并后再把系数放回根号里比较大小。",
          "at": [
            [
              1,
              "$m=5\\sqrt{\\dfrac{1}{5}}-\\sqrt{45}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "实数 $m$ 所在的范围",
          "m": "算出 $m$ 介于哪两个相邻整数之间。"
        }
      ],
      "idea": "先化简两项二次根式并合并成一个二次根式，再把根号外的因数放回根号内，用相邻两个完全平方数夹出范围。",
      "steps": [
        {
          "title": "化简并合并二次根式",
          "work": [
            "$m=5\\sqrt{\\dfrac{1}{5}}-\\sqrt{45}$",
            "$=5\\times\\dfrac{\\sqrt{5}}{5}-3\\sqrt{5}$（$\\sqrt{\\dfrac{1}{5}}=\\dfrac{\\sqrt{5}}{5}$，$\\sqrt{45}=\\sqrt{9\\times5}=3\\sqrt{5}$）",
            "$=\\sqrt{5}-3\\sqrt{5}$（约去分母 $5$）",
            "$=-2\\sqrt{5}$（合并同类二次根式）",
            "$=-\\sqrt{20}$（把正数 $2$ 平方后移进根号：$2^2\\times5=20$）"
          ],
          "why": "化成 $-\\sqrt{20}$ 这种只有一个根号的形式，比分别估算两项再相减更准确，不会出现误差。"
        },
        {
          "title": "估算 $-\\sqrt{20}$ 的范围",
          "work": [
            "$\\because 16<20<25$",
            "$\\therefore\\sqrt{16}<\\sqrt{20}<\\sqrt{25}$（被开方数越大，算术平方根越大）",
            "$\\therefore 4<\\sqrt{20}<5$（$\\sqrt{16}=4$，$\\sqrt{25}=5$）",
            "$\\therefore -5<-\\sqrt{20}<-4$（不等式两边同乘 $-1$，不等号方向改变）",
            "$\\therefore -5<m<-4$（代入 $m=-\\sqrt{20}$）"
          ],
          "why": "$20$ 正好在 $4^2=16$ 和 $5^2=25$ 之间，加上负号后要记得反转不等号方向。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore -5<m<-4$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $-\\sqrt{20}$ 和 $-\\sqrt{25}=-5$ 的大小比反了，$-\\sqrt{20}$ 应大于 $-5$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$m=-\\sqrt{20}$，介于 $-\\sqrt{25}=-5$ 与 $-\\sqrt{16}=-4$ 之间。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $-2\\sqrt{5}$ 中的 $2$ 移进根号时忘记平方，错算成 $-\\sqrt{10}$，由 $-\\sqrt{16}<-\\sqrt{10}<-\\sqrt{9}$ 才会错认为 $-4<m<-3$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $5\\sqrt{\\dfrac{1}{5}}$ 错化成 $5\\sqrt{5}$ 或漏掉合并后的负号，才会以为 $m$ 大于 $-3$。"
        }
      ],
      "check": "用 $\\sqrt{5}\\approx2.236$ 验算：$m=-2\\sqrt{5}\\approx-4.472$，确实在 $-5$ 和 $-4$ 之间。",
      "pitfalls": [
        "把 $2$ 移进根号时忘记平方，错把 $-2\\sqrt{5}$ 写成 $-\\sqrt{10}$，会错选 C。",
        "由 $4<\\sqrt{20}<5$ 加负号时不改变不等号方向，会弄错大小顺序。"
      ],
      "summary": "估算二次根式加减的范围：先化简合并成单个二次根式，再把根号外的正因数平方放回根号内，找相邻两个完全平方数夹逼。"
    },
    "2": {
      "answer": "B",
      "knowledge": [
        {
          "name": "正多边形的旋转对称性",
          "content": "正 $n$ 边形绕中心旋转，每转过一个中心角 $\\dfrac{360^\\circ}{n}$ 就会与原图形重合；因此旋转角只要是 $\\dfrac{360^\\circ}{n}$ 的正整数倍，图形都能与自身重合。"
        }
      ],
      "keys": [
        {
          "q": "正六边形",
          "m": "边数 $n=6$，先算出正六边形的中心角是 $60^\\circ$。",
          "at": [
            [
              1,
              "正六边形的中心角为 $\\dfrac{360^\\circ}{6}=60^\\circ$"
            ]
          ]
        },
        {
          "q": "绕其中心旋转后仍与原图形重合",
          "m": "旋转角必须是中心角 $60^\\circ$ 的整数倍。",
          "at": [
            [
              1,
              "旋转角必须是 $60^\\circ$ 的正整数倍"
            ]
          ]
        },
        {
          "q": "不可能是",
          "m": "本题要选出**不能**使图形重合的角度，也就是不是 $60^\\circ$ 整数倍的角。",
          "at": [
            [
              2,
              "$90^\\circ$ 不是 $60^\\circ$ 的整数倍"
            ]
          ]
        },
        {
          "goal": true,
          "q": "旋转角的大小不可能是",
          "m": "逐个检验四个角是不是 $60^\\circ$ 的整数倍。"
        }
      ],
      "idea": "先求正六边形的中心角，再看哪一个选项不是这个中心角的整数倍。",
      "steps": [
        {
          "title": "求正六边形的中心角",
          "work": [
            "正六边形的中心角为 $\\dfrac{360^\\circ}{6}=60^\\circ$",
            "$\\therefore$ 绕中心旋转后仍与原图形重合时，旋转角必须是 $60^\\circ$ 的正整数倍（即 $60^\\circ$，$120^\\circ$，$180^\\circ$，$240^\\circ$，$300^\\circ$，$360^\\circ$ 等）"
          ],
          "why": "正六边形的 $6$ 个顶点把圆周平均分成 $6$ 份，每转过一份，每个顶点正好落到下一个顶点的位置。"
        },
        {
          "title": "对照四个角度判断",
          "work": [
            "$60^\\circ=1\\times60^\\circ$，$180^\\circ=3\\times60^\\circ$，$360^\\circ=6\\times60^\\circ$，都是 $60^\\circ$ 的整数倍",
            "$90^\\circ$ 不是 $60^\\circ$ 的整数倍（$90\\div60=1.5$）",
            "$\\therefore$ 旋转角的大小不可能是 $90^\\circ$"
          ],
          "why": "转 $90^\\circ$ 时，顶点落到两条相邻边的中点位置，无法与原正六边形重合。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 旋转角的大小不可能是 $90^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$60^\\circ$ 是正六边形的最小旋转角，旋转 $60^\\circ$ 后每个顶点转到相邻顶点位置，与原图形重合。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$90^\\circ$ 不是 $60^\\circ$ 的整数倍，正六边形绕中心旋转 $90^\\circ$ 后不能与原图形重合；正四边形（正方形）旋转 $90^\\circ$ 才能重合。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$180^\\circ=3\\times60^\\circ$，正六边形也是中心对称图形，旋转 $180^\\circ$ 后与原图形重合。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$360^\\circ=6\\times60^\\circ$，任何图形绕中心旋转一周都会与原图形重合。"
        }
      ],
      "pitfalls": [
        "没看清“不可能是”，把最小的重合角 $60^\\circ$ 选成了答案。",
        "把正六边形和正方形的旋转角混淆，误以为 $90^\\circ$ 也可以重合。"
      ],
      "summary": "正 $n$ 边形绕中心旋转与自身重合的条件：旋转角是 $\\dfrac{360^\\circ}{n}$ 的整数倍。"
    },
    "3": {
      "answer": "A",
      "knowledge": [
        {
          "name": "分式方程的解法与增根",
          "content": "解分式方程要先化为整式方程求出未知数，再检验分母是否为 $0$；使最简公分母为 $0$ 的根是增根，不是原分式方程的解。已知分式方程解的范围求参数时，必须同时满足解的条件和分母不为 $0$。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{x}{x-1}+1=\\frac{m}{1-x}$",
          "m": "右边分母 $1-x$ 与左边分母 $x-1$ 互为相反数，化为同分母时要注意把 $+\\dfrac{m}{1-x}$ 变成 $-\\dfrac{m}{x-1}$。",
          "at": [
            [
              1,
              "$\\dfrac{x}{x-1}+1=-\\dfrac{m}{x-1}$"
            ]
          ]
        },
        {
          "q": "解为非负数",
          "m": "“非负数”包含 $0$ 和正数，也就是 $x\\ge0$；同时作为分式方程的解，还必须保证分母 $x-1\\ne0$（即 $x\\ne1$）。",
          "at": [
            [
              2,
              "$\\because$ 方程的解为非负数，且分母 $x-1\\ne0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m$ 的取值范围",
          "m": "把 $x\\ge0$ 和 $x\\ne1$ 都转化成关于 $m$ 的不等式和不等关系。"
        }
      ],
      "idea": "先去分母用含 $m$ 的式子表示 $x$，再由“非负数（$x\\ge0$）”和“分母不为 $0$（$x\\ne1$）”两个条件求出 $m$ 的范围。",
      "steps": [
        {
          "title": "解分式方程，用含 $m$ 的式子表示 $x$",
          "work": [
            "$\\dfrac{x}{x-1}+1=-\\dfrac{m}{x-1}$（因为 $1-x=-(x-1)$）",
            "$x+(x-1)=-m$（方程两边同乘最简公分母 $x-1$）",
            "$2x-1=-m$（去括号、合并同类项）",
            "$2x=1-m$（移项）",
            "$x=\\dfrac{1-m}{2}$（两边同除以 $2$）"
          ],
          "why": "只有先把 $x$ 用 $m$ 表示出来，才能把关于 $x$ 的要求变成关于 $m$ 的条件。"
        },
        {
          "title": "同时列“非负数”和“分母不为 $0$”两个条件",
          "work": [
            "$\\because$ 方程的解为非负数，且分母 $x-1\\ne0$",
            "$\\therefore x\\ge0$ 且 $x\\ne1$",
            "$\\therefore\\dfrac{1-m}{2}\\ge0$ 且 $\\dfrac{1-m}{2}\\ne1$（代入 $x=\\dfrac{1-m}{2}$）",
            "由 $\\dfrac{1-m}{2}\\ge0$ 得 $1-m\\ge0$，即 $m\\le1$",
            "由 $\\dfrac{1-m}{2}\\ne1$ 得 $1-m\\ne2$，即 $m\\ne-1$",
            "$\\therefore m\\le1$ 且 $m\\ne-1$"
          ],
          "why": "分式方程有解不仅要满足 $x\\ge0$，还必须排除使分母为 $0$ 的增根 $x=1$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore m\\le1$ 且 $m\\ne-1$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $x=\\dfrac{1-m}{2}\\ge0$ 得 $m\\le1$，由 $x\\ne1$ 得 $m\\ne-1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把右边的 $1-x$ 错看成 $x-1$ 漏了变号，解成 $x=\\dfrac{m+1}{2}$，就会错算出 $m\\ge-1$ 且 $m\\ne1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把“非负数”误当成“正数”（$x>0$），漏掉了 $x=0$ 对应的 $m=1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "既漏了 $1-x=-(x-1)$ 的变号，又把“非负数”当成了“正数”。"
        }
      ],
      "check": "取 $m=1$ 代入原方程：$\\dfrac{x}{x-1}+1=\\dfrac{1}{1-x}$，解得 $x=0$，分母 $-1\\ne0$ 且 $0$ 是非负数，说明 $m=1$ 可以取到；取 $m=-1$ 得 $x=1$，分母为 $0$ 无意义，说明 $m\\ne-1$。",
      "pitfalls": [
        "去分母时直接把 $1-x$ 当成 $x-1$，没有变号，会错选 B。",
        "把“非负数”漏掉 $0$ 写成 $x>0$，会错选 C；或忘记排除增根 $x=1$。"
      ],
      "summary": "已知分式方程解的范围求参数：先用参数表示 $x$，再联立“解的范围”与“最简公分母不为 $0$”两个条件。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "网格中构造全等直角三角形（SAS）",
          "content": "在单位正方形网格中，两条斜线段所在的直角三角形如果两直角边对应相等，就可以用 $\\mathrm{SAS}$ 证明全等，从而把一个角转移到另一个位置。"
        },
        {
          "name": "三角形的外角性质",
          "content": "三角形的外角等于与它不相邻的两个内角的和。要把两个分散的角合并成一个已知角时常用。"
        }
      ],
      "keys": [
        {
          "q": "每个小正方形的边长都是一个单位长度",
          "m": "数格子就能得到横纵线段的长度：水平和竖直的网格线互相垂直。",
          "at": [
            [
              1,
              "$CB=1$，$BD=4$"
            ],
            [
              1,
              "$HE=1$，$HB=4$"
            ]
          ]
        },
        {
          "q": "线段 $AB$，$CD$ 交于点 $F$",
          "m": "点 $F$ 在线段 $CD$ 上，所以 $\\angle CFB$ 是 $\\triangle FBD$ 的外角，等于 $\\angle FBD+\\angle FDB$。",
          "at": [
            [
              2,
              "$\\angle CFB$ 是 $\\triangle FBD$ 的外角"
            ]
          ]
        },
        {
          "q": "$\\angle CFB=\\alpha$",
          "m": "把 $\\angle FBD$ 和 $\\angle FDB$ 转移到点 $B$ 附近拼起来，就能和 $\\alpha$ 联系上。",
          "at": [
            [
              2,
              "$\\angle ABD+\\angle BDC=\\angle CFB=\\alpha$"
            ]
          ]
        },
        {
          "q": "点 $A$，$B$，$C$，$D$，$E$ 位于网格格点上，$C$ 在 $B$ 左 $1$ 格，$D$ 在 $B$ 上 $4$ 格，$E$ 在 $B$ 右 $4$ 格、下 $1$ 格",
          "src": "题图",
          "m": "$\\triangle CBD$ 和向右构造的 $\\triangle EHB$ 两直角边都是 $1$ 和 $4$，正好全等。",
          "at": [
            [
              1,
              "延长 $CB$ 向右 $4$ 个单位长度至格点 $H$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle ABE$ 等于",
          "m": "把 $\\angle ABE$ 拆成 $\\angle ABD$、直角 $\\angle DBH$ 和 $\\angle HBE$ 三部分相加。"
        }
      ],
      "idea": "在网格中取格点 $H$，连出两个直角边分别为 $1$ 和 $4$ 的全等直角三角形 $\\triangle CBD$ 与 $\\triangle EHB$，把 $\\angle BDC$ 转移为 $\\angle HBE$，再用外角性质把 $\\angle ABD+\\angle HBE$ 凑成 $\\alpha$。",
      "steps": [
        {
          "title": "取格点 $H$，证明 $\\triangle CBD\\cong\\triangle EHB$",
          "work": [
            "连接 $CB$，$BD$，延长 $CB$ 向右 $4$ 个单位长度至格点 $H$，连接 $HE$（图中红色虚线）",
            "由网格可知，$CB=1$，$BD=4$，$\\angle CBD=90^\\circ$；$HE=1$，$HB=4$，$\\angle EHB=90^\\circ$",
            "在 $\\triangle CBD$ 和 $\\triangle EHB$ 中，",
            "$\\begin{cases}CB=EH=1\\\\\\angle CBD=\\angle EHB=90^\\circ\\\\BD=HB=4\\end{cases}$",
            "$\\therefore\\triangle CBD\\cong\\triangle EHB$（$\\mathrm{SAS}$）",
            "$\\therefore\\angle BDC=\\angle HBE$（全等三角形的对应角相等）"
          ],
          "why": "线段 $CD$ 是“右 $1$ 上 $4$”，线段 $BE$ 是“右 $4$ 下 $1$”，这两条线段所在的网格直角三角形直角边都是 $1$ 和 $4$，取格点 $H$ 就能证全等来转移角。"
        },
        {
          "title": "用外角性质求 $\\angle ABE$",
          "work": [
            "$\\because$ 点 $F$ 是 $AB$ 与 $CD$ 的交点，$\\angle CFB$ 是 $\\triangle FBD$ 的外角",
            "$\\therefore\\angle FBD+\\angle FDB=\\angle CFB$（三角形的外角等于与它不相邻的两个内角的和）",
            "即 $\\angle ABD+\\angle BDC=\\angle CFB=\\alpha$",
            "$\\because\\angle BDC=\\angle HBE$（第 $1$ 步已证）",
            "$\\therefore\\angle ABD+\\angle HBE=\\alpha$",
            "$\\because BD$ 竖直向上，$BH$ 水平向右，$\\therefore\\angle DBH=90^\\circ$",
            "$\\therefore\\angle ABE=\\angle ABD+\\angle DBH+\\angle HBE=90^\\circ+\\alpha$"
          ],
          "why": "点 $B$ 处竖直的 $BD$ 和水平的 $BH$ 把 $\\angle ABE$ 分成了三块，中间是 $90^\\circ$，左右两块之和正好等于 $\\alpha$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\angle ABE=\\angle ABD+\\angle DBH+\\angle HBE=90^\\circ+\\alpha$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\angle ABE$ 误当成与 $\\alpha$ 互补的角，没有拆出中间的 $90^\\circ$ 直角。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "错把 $\\triangle FBC$ 当成以 $\\alpha$ 为底角的等腰三角形，推出 $180^\\circ-2\\alpha$，与网格边长不符。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\angle ABE$ 等于中间的直角 $90^\\circ$ 加上左右两角之和 $\\alpha$，即 $90^\\circ+\\alpha$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误以为 $\\angle ABD$ 和 $\\angle HBE$ 各自都等于 $\\alpha$，才会加出 $90^\\circ+2\\alpha$；实际是两角之和等于 $\\alpha$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><line x1=\"24\" y1=\"356\" x2=\"24\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"356\" x2=\"356\" y2=\"356\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"71.43\" y1=\"356\" x2=\"71.43\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"308.57\" x2=\"356\" y2=\"308.57\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"118.86\" y1=\"356\" x2=\"118.86\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"261.14\" x2=\"356\" y2=\"261.14\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"166.29\" y1=\"356\" x2=\"166.29\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"213.71\" x2=\"356\" y2=\"213.71\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"213.71\" y1=\"356\" x2=\"213.71\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"166.29\" x2=\"356\" y2=\"166.29\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"261.14\" y1=\"356\" x2=\"261.14\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"118.86\" x2=\"356\" y2=\"118.86\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"308.57\" y1=\"356\" x2=\"308.57\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"71.43\" x2=\"356\" y2=\"71.43\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"356\" y1=\"356\" x2=\"356\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><line x1=\"24\" y1=\"24\" x2=\"356\" y2=\"24\" stroke=\"#1f2937\" stroke-opacity=\"0.22\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><polygon points=\"71.43,261.14 118.86,261.14 118.86,71.43\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"308.57,308.57 308.57,261.14 118.86,261.14\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"71.43\" y1=\"166.29\" x2=\"118.86\" y2=\"261.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.43\" y1=\"261.14\" x2=\"118.86\" y2=\"71.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"118.86\" y1=\"261.14\" x2=\"308.57\" y2=\"308.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.43\" y1=\"261.14\" x2=\"118.86\" y2=\"261.14\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"118.86\" y1=\"261.14\" x2=\"118.86\" y2=\"71.43\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"118.86\" y1=\"261.14\" x2=\"308.57\" y2=\"261.14\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"308.57\" y1=\"261.14\" x2=\"308.57\" y2=\"308.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"110.86,261.14 110.86,253.14 118.86,253.14\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"300.57,261.14 300.57,269.14 308.57,269.14\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"118.86,251.14 128.86,251.14 128.86,261.14\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M94.39,212.22 A16,16 0 0,1 83.36,213.43\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M118.86,93.43 A22,22 0 0,1 113.52,92.77\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M142.86,261.14 A24,24 0 0,1 142.14,266.96\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"71.43\" cy=\"166.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.43\" y=\"162.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"118.86\" cy=\"261.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"104.86\" y=\"279.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"71.43\" cy=\"261.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.43\" y=\"277.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"118.86\" cy=\"71.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"124.86\" y=\"65.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"308.57\" cy=\"308.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"314.57\" y=\"322.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"87.24\" cy=\"197.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"94.24\" y=\"201.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"308.57\" cy=\"261.14\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"314.57\" y=\"255.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"85.24\" y=\"225.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">α</text></svg>",
          "caption": "取格点 $H$，连出两个全等的直角三角形 $\\triangle CBD$ 与 $\\triangle EHB$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CB$，$BD$，$BH$，$HE$ 与标注的 $\\angle CFB=\\alpha$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "全等的直角三角形 $\\triangle CBD$ 和 $\\triangle EHB$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "直角 $\\angle DBH$ 及相等的锐角 $\\angle BDC=\\angle HBE$"
            }
          ]
        }
      ],
      "pitfalls": [
        "找全等三角形时没有数清格子，把 $BD=4$ 数成 $3$ 或把对应顶点写错，导致角转移错误。",
        "误认为 $\\angle ABD=\\alpha$ 且 $\\angle HBE=\\alpha$，会错选 D。"
      ],
      "summary": "网格求角题：数清斜线段的横纵格数，构造全等网格直角三角形转移角，再利用直角和三角形外角拼凑目标角。"
    },
    "5": {
      "answer": "A",
      "knowledge": [
        {
          "name": "周期性数列规律",
          "content": "按固定递推公式依次算出前几项，一旦出现与前面相同的数，后面的数就会不断循环。设循环周期为 $T$，求第 $n$ 项时用 $n$ 除以 $T$ 看余数：余数是 $r$（$1\\le r<T$）就等于第 $r$ 项，能整除就等于第 $T$ 项。"
        }
      ],
      "keys": [
        {
          "q": "$a_{n+1}=\\frac{1+a_n}{1-a_n}$",
          "m": "后一项完全由前一项决定，所以只要某一项和前面重复，数列就会开始循环。",
          "at": [
            [
              1,
              "代入递推关系 $a_{n+1}=\\dfrac{1+a_n}{1-a_n}$"
            ]
          ]
        },
        {
          "q": "$a_1=2$",
          "m": "从 $a_1=2$ 开始逐项代入，算出前几项找循环周期。",
          "at": [
            [
              1,
              "$a_1=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a_{2023}$ 的值",
          "m": "用 $2023$ 除以周期，根据余数确定对应哪一项。"
        }
      ],
      "idea": "从 $a_1=2$ 开始逐项算出 $a_2$，$a_3$，$a_4$，$a_5$，发现每 $4$ 个数循环一次，再用 $2023$ 除以 $4$ 看余数。",
      "steps": [
        {
          "title": "逐项计算前 $5$ 项，找出周期",
          "work": [
            "已知 $a_1=2$，依次代入递推关系 $a_{n+1}=\\dfrac{1+a_n}{1-a_n}$：",
            "$a_2=\\dfrac{1+2}{1-2}=\\dfrac{3}{-1}=-3$",
            "$a_3=\\dfrac{1+(-3)}{1-(-3)}=\\dfrac{-2}{4}=-\\dfrac{1}{2}$",
            "$a_4=\\dfrac{1+\\left(-\\dfrac{1}{2}\\right)}{1-\\left(-\\dfrac{1}{2}\\right)}=\\dfrac{\\dfrac{1}{2}}{\\dfrac{3}{2}}=\\dfrac{1}{3}$",
            "$a_5=\\dfrac{1+\\dfrac{1}{3}}{1-\\dfrac{1}{3}}=\\dfrac{\\dfrac{4}{3}}{\\dfrac{2}{3}}=2=a_1$",
            "$\\therefore$ 这列数以 $2$，$-3$，$-\\dfrac{1}{2}$，$\\dfrac{1}{3}$ 每 $4$ 个数为一个周期循环出现"
          ],
          "why": "只有算到与 $a_1$ 再次相等的项，才能确认循环周期的长度。"
        },
        {
          "title": "用 $2023$ 除以周期 $4$ 求 $a_{2023}$",
          "work": [
            "$2023\\div4=505\\cdots\\cdots3$（即 $2023=4\\times505+3$）",
            "余数是 $3$，说明 $a_{2023}$ 是新周期里的第 $3$ 个数",
            "$\\therefore a_{2023}=a_3=-\\dfrac{1}{2}$"
          ],
          "why": "前面 $505$ 个完整周期一共 $2020$ 个数，剩下的第 $2021$、$2022$、$2023$ 个数分别对应 $a_1$、$a_2$、$a_3$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore a_{2023}=a_3=-\\dfrac{1}{2}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$2023=4\\times505+3$，余数为 $3$，对应周期中的第 $3$ 个数 $a_3=-\\dfrac{1}{2}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{1}{3}$ 是第 $4$ 项 $a_4$，对应能被 $4$ 整除的序号（如 $a_{2024}$），不是 $a_{2023}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$-3$ 是第 $2$ 项 $a_2$，对应除以 $4$ 余 $2$ 的序号（如 $a_{2022}$）。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$2$ 是第 $1$ 项 $a_1$，对应除以 $4$ 余 $1$ 的序号（如 $a_{2021}$）。"
        }
      ],
      "pitfalls": [
        "计算 $a_3$ 或 $a_4$ 时减负数忘记变加号（如把 $1-(-3)$ 错算成 $-2$），会算错整条周期。",
        "把周期误看成 $5$（把重复出现的 $a_5$ 也算进一个周期里），会算错余数。"
      ],
      "summary": "递推数列求大序号项：先耐心算出前几项直到出现重复，确认周期 $T$，再用序号除以 $T$ 看余数。"
    },
    "6": {
      "answer": "D",
      "knowledge": [
        {
          "name": "新定义转化为方程",
          "content": "遇到新定义点的名称时，直接把定义翻译成横坐标 $x$ 与纵坐标 $y$ 之间的等式，再与函数表达式联立。"
        },
        {
          "name": "二次函数在限定区间上的最值",
          "content": "求二次函数 $c=a(x-h)^2+k$ 在区间 $m<x<n$ 上的取值范围时，先看对称轴 $x=h$ 是否在区间内：如果在区间内，顶点取到最值（能取等号）；另一侧边界看离对称轴更远的端点（开区间端点取不到等号）。"
        }
      ],
      "keys": [
        {
          "q": "纵坐标是横坐标的 $3$ 倍",
          "m": "“三倍点”就是满足 $y=3x$ 的点。",
          "at": [
            [
              1,
              "设这个“三倍点”为 $(x,3x)$"
            ]
          ]
        },
        {
          "q": "在 $-3<x<1$ 的范围内",
          "m": "自变量 $x$ 的取值范围是开区间 $-3<x<1$，端点 $-3$ 和 $1$ 都取不到。",
          "at": [
            [
              2,
              "当 $-3<x<1$ 时"
            ]
          ]
        },
        {
          "q": "二次函数 $y=-x^2-x+c$ 的图象上至少存在一个“三倍点”",
          "m": "联立 $y=3x$ 与 $y=-x^2-x+c$，只要在 $-3<x<1$ 内有解，$c$ 就能取到对应的函数值。",
          "at": [
            [
              1,
              "$\\therefore 3x=-x^2-x+c$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$c$ 的取值范围",
          "m": "把 $c$ 分离出来写成关于 $x$ 的二次函数，求这个二次函数在 $-3<x<1$ 上的取值范围。"
        }
      ],
      "idea": "把“三倍点”代入二次函数，分离出 $c=x^2+4x=(x+2)^2-4$，转化为求这个二次函数在 $-3<x<1$ 上的取值范围。",
      "steps": [
        {
          "title": "由“三倍点”列出 $c$ 关于 $x$ 的表达式",
          "work": [
            "设这个“三倍点”为 $(x,3x)$，它在 $y=-x^2-x+c$ 的图象上",
            "$\\therefore 3x=-x^2-x+c$（代入 $y=3x$）",
            "$c=x^2+4x$（移项，把 $c$ 单独留在一边）",
            "$c=x^2+4x+4-4=(x+2)^2-4$（配方成顶点式）"
          ],
          "why": "把参数 $c$ 单独分离出来后，问题就变成了最熟悉的“求二次函数在给定区间上的取值范围”。"
        },
        {
          "title": "在 $-3<x<1$ 上求 $c$ 的取值范围",
          "work": [
            "二次函数 $c=(x+2)^2-4$ 的图象开口向上，对称轴是直线 $x=-2$，顶点是 $(-2,-4)$",
            "当 $-3<x<1$ 时（图中红色曲线部分），对称轴 $x=-2$ 在 $-3<x<1$ 内部",
            "$\\therefore$ 当 $x=-2$ 时，$c$ 取得最小值 $-4$（可以取到等号）",
            "比较两端点到对称轴 $x=-2$ 的距离：$|1-(-2)|=3$，$|{-3}-(-2)|=1$",
            "端点 $x=1$ 离对称轴更远，代入 $x=1$ 得 $c=(1+2)^2-4=5$；代入 $x=-3$ 得 $c=(-3+2)^2-4=-3$",
            "$\\because x<1$ 不能取到 $x=1$，$\\therefore c<5$（不能取等号）",
            "$\\therefore c$ 的取值范围是 $-4\\le c<5$（图中 $c$ 轴上绿色线段）"
          ],
          "why": "开口向上的抛物线离对称轴越远函数值越大，所以上界由离 $-2$ 更远的端点 $x=1$ 决定，而最小值由区间内的顶点决定。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore c$ 的取值范围是 $-4\\le c<5$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直接对原函数 $y=-x^2-x+c$ 配方而没有与 $y=3x$ 联立，错把对称轴当成 $x=-\\dfrac{1}{2}$，才会算出 $-\\dfrac{1}{4}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只算了离对称轴较近的端点 $x=-3$ 对应的 $c=-3$，没有比较另一端 $x=1$ 对应的 $c=5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "没有把 $3x$ 移项后正确合并为 $+4x$，错算了对称轴和顶点纵坐标。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$c=(x+2)^2-4$ 在 $x=-2$ 处取最小值 $-4$，在 $x=1$ 处趋近上界 $5$，故 $-4\\le c<5$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 373.77\"><line x1=\"26\" y1=\"203.53\" x2=\"374\" y2=\"203.53\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"247.91\" y1=\"347.77\" x2=\"247.91\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M374,203.53 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M247.91,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"31.04,167.75 32.82,172.22 34.61,176.62 36.39,180.95 38.17,185.22 39.95,189.41 41.73,193.54 43.51,197.59 45.29,201.58 47.07,205.5 48.85,209.35 50.63,213.13 52.42,216.84 54.2,220.48 55.98,224.05 57.76,227.55 59.54,230.99 61.32,234.35 63.1,237.65 64.88,240.87 66.66,244.03 68.44,247.12 70.23,250.13 72.01,253.08 73.79,255.96 75.57,258.78 77.35,261.52 79.13,264.19 80.91,266.79 82.69,269.33 84.47,271.79 86.25,274.19 88.03,276.51 89.82,278.77 91.6,280.96 93.38,283.08 95.16,285.13 96.94,287.11 98.72,289.02 100.5,290.86 102.28,292.64 104.06,294.34 105.84,295.98 107.63,297.54 109.41,299.04 111.19,300.47 112.97,301.82 114.75,303.11 116.53,304.33 118.31,305.48 120.09,306.57 121.87,307.58 123.65,308.52 125.44,309.4 127.22,310.2 129,310.94 130.78,311.6 132.56,312.2 134.34,312.73 136.12,313.19 137.9,313.58 139.68,313.9 141.46,314.15 143.25,314.33 145.03,314.44 146.81,314.49 148.59,314.46 150.37,314.37 152.15,314.2 153.93,313.97 155.71,313.67 157.49,313.3 159.27,312.86 161.05,312.35 162.84,311.77 164.62,311.12 166.4,310.4 168.18,309.62 169.96,308.76 171.74,307.84 173.52,306.84 175.3,305.78 177.08,304.65 178.86,303.44 180.65,302.17 182.43,300.83 184.21,299.43 185.99,297.95 187.77,296.4 189.55,294.78 191.33,293.1 193.11,291.34 194.89,289.52 196.67,287.62 198.46,285.66 200.24,283.63 202.02,281.53 203.8,279.36 205.58,277.12 207.36,274.81 209.14,272.44 210.92,269.99 212.7,267.47 214.48,264.89 216.27,262.23 218.05,259.51 219.83,256.72 221.61,253.86 223.39,250.92 225.17,247.92 226.95,244.85 228.73,241.72 230.51,238.51 232.29,235.23 234.07,231.89 235.86,228.47 237.64,224.99 239.42,221.43 241.2,217.81 242.98,214.12 244.76,210.36 246.54,206.53 248.32,202.63 250.1,198.66 251.88,194.62 253.67,190.51 255.45,186.34 257.23,182.09 259.01,177.78 260.79,173.39 262.57,168.94 264.35,164.42 266.13,159.83 267.91,155.17 269.69,150.44 271.48,145.64 273.26,140.77 275.04,135.83 276.82,130.83 278.6,125.75 280.38,120.61 282.16,115.39 283.94,110.11 285.72,104.76 287.5,99.34 289.29,93.85 291.07,88.29 292.85,82.66 294.63,76.96 296.41,71.19 298.19,65.35 299.97,59.45 301.75,53.47 303.53,47.43 305.31,41.32 307.1,35.13 308.88,28.88 310.66,22.56 312.44,16.17 314.22,9.71 316,3.18\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"96.61,286.75 97.87,288.12 99.13,289.45 100.39,290.75 101.65,292.02 102.91,293.25 104.17,294.45 105.43,295.61 106.7,296.73 107.96,297.83 109.22,298.88 110.48,299.91 111.74,300.89 113,301.85 114.26,302.77 115.52,303.65 116.78,304.5 118.04,305.32 119.3,306.1 120.57,306.84 121.83,307.55 123.09,308.23 124.35,308.87 125.61,309.48 126.87,310.05 128.13,310.59 129.39,311.09 130.65,311.56 131.91,311.99 133.17,312.39 134.43,312.75 135.7,313.08 136.96,313.38 138.22,313.64 139.48,313.86 140.74,314.05 142,314.21 143.26,314.33 144.52,314.42 145.78,314.47 147.04,314.49 148.3,314.47 149.57,314.42 150.83,314.33 152.09,314.21 153.35,314.05 154.61,313.86 155.87,313.64 157.13,313.38 158.39,313.08 159.65,312.75 160.91,312.39 162.17,311.99 163.43,311.56 164.7,311.09 165.96,310.59 167.22,310.05 168.48,309.48 169.74,308.87 171,308.23 172.26,307.55 173.52,306.84 174.78,306.1 176.04,305.32 177.3,304.5 178.57,303.65 179.83,302.77 181.09,301.85 182.35,300.89 183.61,299.91 184.87,298.88 186.13,297.83 187.39,296.73 188.65,295.61 189.91,294.45 191.17,293.25 192.43,292.02 193.7,290.75 194.96,289.45 196.22,288.12 197.48,286.75 198.74,285.34 200,283.9 201.26,282.43 202.52,280.92 203.78,279.38 205.04,277.8 206.3,276.19 207.57,274.54 208.83,272.86 210.09,271.14 211.35,269.39 212.61,267.61 213.87,265.79 215.13,263.93 216.39,262.04 217.65,260.12 218.91,258.16 220.17,256.17 221.43,254.14 222.7,252.07 223.96,249.98 225.22,247.84 226.48,245.68 227.74,243.47 229,241.24 230.26,238.97 231.52,236.66 232.78,234.32 234.04,231.95 235.3,229.54 236.57,227.09 237.83,224.61 239.09,222.1 240.35,219.55 241.61,216.97 242.87,214.35 244.13,211.7 245.39,209.01 246.65,206.29 247.91,203.53 249.17,200.74 250.43,197.91 251.7,195.05 252.96,192.16 254.22,189.23 255.48,186.26 256.74,183.26 258,180.23 259.26,177.16 260.52,174.06 261.78,170.92 263.04,167.75 264.3,164.54 265.57,161.3 266.83,158.02 268.09,154.71 269.35,151.36 270.61,147.98 271.87,144.57 273.13,141.12 274.39,137.63 275.65,134.11 276.91,130.56 278.17,126.97 279.43,123.35 280.7,119.69 281.96,116 283.22,112.27 284.48,108.51 285.74,104.71 287,100.88 288.26,97.01 289.52,93.11 290.78,89.18 292.04,85.21 293.3,81.2 294.57,77.16 295.83,73.09 297.09,68.98 298.35,64.83\" stroke=\"#e11d48\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"96.61\" y1=\"203.53\" x2=\"96.61\" y2=\"286.75\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"147.04\" y1=\"203.53\" x2=\"147.04\" y2=\"314.49\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"147.04\" y1=\"314.49\" x2=\"247.91\" y2=\"314.49\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.35\" y1=\"203.53\" x2=\"298.35\" y2=\"64.83\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.35\" y1=\"64.83\" x2=\"247.91\" y2=\"64.83\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"247.91\" y1=\"314.49\" x2=\"247.91\" y2=\"64.83\" stroke=\"#16a34a\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"96.61\" y1=\"200.53\" x2=\"96.61\" y2=\"206.53\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"147.04\" y1=\"200.53\" x2=\"147.04\" y2=\"206.53\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"298.35\" y1=\"200.53\" x2=\"298.35\" y2=\"206.53\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"370\" y=\"221.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"255.91\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">c</text><text x=\"254\" y=\"219.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"86.61\" y=\"195.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"139.04\" y=\"195.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"295.35\" y=\"219.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><circle cx=\"147.04\" cy=\"314.49\" r=\"3.4\" fill=\"#e11d48\"/><circle cx=\"96.61\" cy=\"286.75\" r=\"3.6\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"298.35\" cy=\"64.83\" r=\"3.6\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"247.91\" cy=\"314.49\" r=\"3.4\" fill=\"#16a34a\"/><circle cx=\"247.91\" cy=\"64.83\" r=\"3.6\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"125.04\" y=\"332.49\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(-2, -4)</text><text x=\"36\" y=\"296\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(-3, -3)</text><text x=\"306.35\" y=\"68.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(1, 5)</text><text x=\"255.91\" y=\"319.49\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">-4</text><text x=\"231.91\" y=\"69.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">5</text></svg>",
          "caption": "二次函数 $c=(x+2)^2-4$ 在 $-3<x<1$ 上的图象及对应的 $c$ 值范围",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "$-3<x<1$ 对应的抛物线部分（顶点实心，两端空心）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "端点 $x=-3$，$x=1$ 与顶点 $x=-2$ 的对应虚线"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "$c$ 轴上对应的取值范围 $-4\\le c<5$"
            }
          ]
        }
      ],
      "check": "取 $c=0$（在 $-4\\le c<5$ 内），解 $-x^2-x=3x$ 得 $x=0$ 或 $x=-4$，其中 $x=0$ 在 $-3<x<1$ 内，对应三倍点 $(0,0)$ 存在；取 $c=5$ 得 $x=1$ 或 $x=-5$，都不在 $-3<x<1$ 内，说明 $c<5$ 不能取等号。",
      "pitfalls": [
        "直接把两个端点 $x=-3$ 和 $x=1$ 代入就写成 $-3<c<5$，漏掉了区间内的顶点最小值 $-4$。",
        "没有注意 $x<1$ 是严格不等号，误写成 $-4\\le c\\le5$。"
      ],
      "summary": "函数在区间内存在满足条件的点求参数范围：分离参数写成关于 $x$ 的二次函数，画简图看顶点和较远端点，注意端点能不能取等号。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "尺规作角平分线",
          "content": "以角的顶点为圆心画弧交两边于两点，再分别以这两点为圆心、大于两点距离一半的长为半径画弧，两弧交点与顶点的连线就是这个角的平分线。"
        },
        {
          "name": "顶角为 $36^\\circ$ 的等腰三角形（黄金三角形）",
          "content": "顶角为 $36^\\circ$ 的等腰三角形，两个底角都是 $72^\\circ$；作底角平分线后会分出两个更小的等腰三角形，且底边与腰的比等于黄金比 $\\dfrac{\\sqrt{5}-1}{2}$。"
        },
        {
          "name": "同高三角形的面积比等于底边之比",
          "content": "两个三角形共用同一条高时，它们的面积比等于各自底边的比。"
        }
      ],
      "keys": [
        {
          "q": "$AB=AC$，$\\angle BAC=36^\\circ$",
          "m": "$\\triangle ABC$ 是顶角 $36^\\circ$ 的等腰三角形，两个底角 $\\angle B=\\angle ACB=72^\\circ$。",
          "at": [
            [
              1,
              "$\\because AB=AC$，$\\angle BAC=36^\\circ$"
            ]
          ]
        },
        {
          "q": "以点 $C$ 为圆心，以 $BC$ 为半径作弧交 $AC$ 于点 $D$，再分别以 $B$，$D$ 为圆心，以大于 $\\frac{1}{2}BD$ 的长为半径作弧，两弧相交于点 $P$，作射线 $CP$ 交 $AB$ 于点 $E$",
          "m": "这是标准的尺规作角平分线步骤，说明射线 $CE$ 平分 $\\angle ACB$。",
          "at": [
            [
              1,
              "由尺规作图步骤可知，$CE$ 平分 $\\angle ACB$"
            ]
          ]
        },
        {
          "q": "不正确",
          "m": "本题要选出**错误**的那一项，验证出哪个比值算错了就是答案。",
          "at": [
            [
              3,
              "$\\therefore$ 选项 C 的结论不正确"
            ]
          ]
        },
        {
          "goal": true,
          "q": "以下结论**不正确**的是",
          "m": "依次判断四个选项中的角、边长关系、线段比和面积比。"
        }
      ],
      "idea": "先认出尺规作图作的是 $\\angle ACB$ 的平分线 $CE$，算出各角度得出等腰线段 $BC=CE=AE$，再证 $\\triangle ABC\\sim\\triangle CBE$ 列方程求出 $\\dfrac{BC}{AC}$，从而检验 C 和 D。",
      "steps": [
        {
          "title": "由尺规作图求角度，检验选项 A、B",
          "work": [
            "$\\because AB=AC$，$\\angle BAC=36^\\circ$",
            "$\\therefore\\angle B=\\angle ACB=\\dfrac{180^\\circ-36^\\circ}{2}=72^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
            "由尺规作图步骤可知，$CE$ 平分 $\\angle ACB$",
            "$\\therefore\\angle BCE=\\angle ACE=\\dfrac{1}{2}\\angle ACB=36^\\circ$（角平分线的定义，选项 A 正确）",
            "$\\because\\angle ACE=\\angle BAC=36^\\circ$",
            "$\\therefore AE=CE$（等角对等边）",
            "在 $\\triangle BCE$ 中，$\\angle BEC=180^\\circ-\\angle B-\\angle BCE=180^\\circ-72^\\circ-36^\\circ=72^\\circ$",
            "$\\because\\angle BEC=\\angle B=72^\\circ$",
            "$\\therefore BC=CE$（等角对等边）",
            "$\\therefore BC=CE=AE$（选项 B 正确）"
          ],
          "why": "先把所有角度算出来，就能发现 $\\triangle ACE$ 和 $\\triangle BCE$ 都是等腰三角形。"
        },
        {
          "title": "证相似求 $\\dfrac{BC}{AC}$",
          "work": [
            "在 $\\triangle ABC$ 和 $\\triangle CBE$ 中，$\\angle BAC=\\angle BCE=36^\\circ$，$\\angle B=\\angle B$（公共角）",
            "$\\therefore\\triangle ABC\\sim\\triangle CBE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AB}{CB}=\\dfrac{BC}{BE}$（相似三角形的对应边成比例）",
            "设 $AC=AB=a$，$BC=AE=x$（$a>0$，$x>0$），则 $BE=AB-AE=a-x$",
            "$\\therefore\\dfrac{a}{x}=\\dfrac{x}{a-x}$，交叉相乘得 $x^2+ax-a^2=0$",
            "由一元二次方程求根公式，得 $x=\\dfrac{-a\\pm\\sqrt{a^2+4a^2}}{2}=\\dfrac{-1\\pm\\sqrt{5}}{2}a$",
            "$\\because x>0$，$\\therefore x=\\dfrac{\\sqrt{5}-1}{2}a$，即 $\\dfrac{BC}{AC}=\\dfrac{\\sqrt{5}-1}{2}$"
          ],
          "why": "$\\triangle ABC$ 和 $\\triangle CBE$ 都是顶角 $36^\\circ$、底角 $72^\\circ$ 的等腰三角形，相似比能直接建立 $BC$ 与 $AC$ 的二次方程。"
        },
        {
          "title": "计算 $\\dfrac{BE}{AC}$ 和 $\\dfrac{S_{\\triangle AEC}}{S_{\\triangle BEC}}$，检验选项 C、D",
          "work": [
            "$\\dfrac{BE}{AC}=\\dfrac{a-x}{a}=1-\\dfrac{x}{a}=1-\\dfrac{\\sqrt{5}-1}{2}=\\dfrac{3-\\sqrt{5}}{2}\\ne\\dfrac{\\sqrt{5}-1}{2}$",
            "$\\therefore$ 选项 C 的结论不正确",
            "$\\triangle AEC$ 与 $\\triangle BEC$ 以 $AE$，$BE$ 为底时，共用点 $C$ 到 $AB$ 的高",
            "$\\therefore\\dfrac{S_{\\triangle AEC}}{S_{\\triangle BEC}}=\\dfrac{AE}{BE}=\\dfrac{BC}{BE}$（同高三角形的面积比等于底边之比，且 $AE=BC$）",
            "由第 $2$ 步 $\\dfrac{AB}{BC}=\\dfrac{BC}{BE}$ 且 $AB=AC$，得 $\\dfrac{BC}{BE}=\\dfrac{AC}{BC}=\\dfrac{2}{\\sqrt{5}-1}=\\dfrac{2(\\sqrt{5}+1)}{(\\sqrt{5}-1)(\\sqrt{5}+1)}=\\dfrac{\\sqrt{5}+1}{2}$（分母有理化，选项 D 正确）"
          ],
          "why": "黄金比 $\\dfrac{\\sqrt{5}-1}{2}$ 是较长段 $AE$（即 $BC$）与全长 $AB$（即 $AC$）的比，不是较短段 $BE$ 与 $AC$ 的比。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 选项 C 的结论不正确"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$CE$ 平分 $\\angle ACB=72^\\circ$，所以 $\\angle BCE=36^\\circ$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由等角对等边得 $BC=CE$ 且 $AE=CE$，所以 $BC=AE$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把黄金比 $\\dfrac{\\sqrt{5}-1}{2}$ 错当成了较短段 $\\dfrac{BE}{AC}$ 的比值；实际 $\\dfrac{BC}{AC}=\\dfrac{AE}{AC}=\\dfrac{\\sqrt{5}-1}{2}$，而 $\\dfrac{BE}{AC}=\\dfrac{3-\\sqrt{5}}{2}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$\\triangle AEC$ 与 $\\triangle BEC$ 同高，面积比等于 $\\dfrac{AE}{BE}=\\dfrac{AC}{BC}=\\dfrac{2}{\\sqrt{5}-1}=\\dfrac{\\sqrt{5}+1}{2}$。"
        }
      ],
      "pitfalls": [
        "记混黄金分割点分成的两段：较长段 $AE$ 占全长 $AB$ 的 $\\dfrac{\\sqrt{5}-1}{2}$，较短段 $BE$ 占全长的 $\\dfrac{3-\\sqrt{5}}{2}$。",
        "选项 D 忘了分母有理化，把 $\\dfrac{2}{\\sqrt{5}-1}$ 错看成不等于 $\\dfrac{\\sqrt{5}+1}{2}$。"
      ],
      "summary": "黄金三角形（$36^\\circ$-$72^\\circ$-$72^\\circ$）问题：由角平分线得等腰线段与相似，记住较长段与全长的比是 $\\dfrac{\\sqrt{5}-1}{2}$，较短段与全长的比是 $\\dfrac{3-\\sqrt{5}}{2}$。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "三角形的内心",
          "content": "三角形三条内角平分线的交点叫内心。连接顶点与内心的线段平分这个内角。"
        },
        {
          "name": "圆周角定理",
          "content": "一条弧所对的圆周角等于它所对的圆心角的一半。在三角形外接圆中，由内角求圆心角时常用。"
        }
      ],
      "keys": [
        {
          "q": "点 $O$ 是 $\\triangle ABC$ 外接圆的圆心",
          "m": "$OB$ 和 $OC$ 都是外接圆半径（$OB=OC$），且 $\\angle BOC$ 是 $\\overset{\\frown}{BC}$ 所对的圆心角。",
          "at": [
            [
              2,
              "连接 $OC$（图中红色虚线）"
            ],
            [
              2,
              "$\\because OB=OC$"
            ]
          ]
        },
        {
          "q": "点 $I$ 是 $\\triangle ABC$ 的内心",
          "m": "$AI$ 平分 $\\angle BAC$，知道 $\\angle CAI$ 就能算出整个 $\\angle BAC$。",
          "at": [
            [
              1,
              "$\\because$ 点 $I$ 是 $\\triangle ABC$ 的内心"
            ]
          ]
        },
        {
          "q": "$\\angle CAI=35^\\circ$",
          "m": "乘 $2$ 就得到圆周角 $\\angle BAC=70^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore\\angle BAC=2\\angle CAI=2\\times35^\\circ=70^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle OBC$ 的度数",
          "m": "在等腰三角形 $OBC$ 中，用 $(180^\\circ-\\angle BOC)\\div2$ 求底角。"
        }
      ],
      "idea": "先用内心的性质求出 $\\angle BAC$，再连接 $OC$，用圆周角定理求出圆心角 $\\angle BOC$，最后在等腰三角形 $OBC$ 中求底角 $\\angle OBC$。",
      "steps": [
        {
          "title": "由内心求 $\\angle BAC$",
          "work": [
            "$\\because$ 点 $I$ 是 $\\triangle ABC$ 的内心",
            "$\\therefore AI$ 平分 $\\angle BAC$（三角形的内心是三条内角平分线的交点）",
            "$\\therefore\\angle BAC=2\\angle CAI=2\\times35^\\circ=70^\\circ$（角平分线的定义）"
          ],
          "why": "$\\angle CAI$ 是 $\\angle BAC$ 的一半，先还原出整个圆周角 $\\angle BAC$，才能和外心 $O$ 联系起来。"
        },
        {
          "title": "连接 $OC$，由圆周角定理求 $\\angle OBC$",
          "work": [
            "连接 $OC$（图中红色虚线）",
            "$\\because$ 点 $O$ 是 $\\triangle ABC$ 外接圆的圆心",
            "$\\therefore\\angle BOC=2\\angle BAC=2\\times70^\\circ=140^\\circ$（同弧 $\\overset{\\frown}{BC}$ 所对的圆心角等于圆周角的 $2$ 倍）",
            "$\\because OB=OC$（同圆的半径相等）",
            "$\\therefore\\angle OBC=\\angle OCB$（等边对等角）",
            "$\\therefore\\angle OBC=\\dfrac{180^\\circ-\\angle BOC}{2}=\\dfrac{180^\\circ-140^\\circ}{2}=20^\\circ$（三角形内角和为 $180^\\circ$）"
          ],
          "why": "连出另一条半径 $OC$ 后，$\\angle OBC$ 就放进了等腰三角形 $OBC$ 里。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore\\angle OBC=\\dfrac{180^\\circ-\\angle BOC}{2}=\\dfrac{180^\\circ-140^\\circ}{2}=20^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\angle BOC$ 错算成 $150^\\circ$ 或在 $180^\\circ-140^\\circ$ 计算失误，才会得到 $15^\\circ$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误用 $35^\\circ\\div2$ 直接求 $\\angle OBC$，混淆了内心与外心的角度关系。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\angle BAC=70^\\circ$，$\\angle BOC=140^\\circ$，等腰 $\\triangle OBC$ 的底角 $\\angle OBC=20^\\circ$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $\\angle BOC$ 当成 $130^\\circ$ 或误用 $90^\\circ-65^\\circ$，才会得到 $25^\\circ$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 375.46\"><polygon points=\"190,194.54 62,241.13 318,241.13\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><circle cx=\"190\" cy=\"194.54\" r=\"136.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><polygon points=\"213.65,60.39 62,241.13 318,241.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"194.54\" x2=\"62\" y2=\"241.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"203.62\" y1=\"175.09\" x2=\"213.65\" y2=\"60.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"194.54\" x2=\"318\" y2=\"241.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"127.71\" y1=\"222.53\" x2=\"124.29\" y2=\"213.14\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"255.71\" y1=\"213.14\" x2=\"252.29\" y2=\"222.53\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M224.65,79.45 A22,22 0 0,1 211.74,82.31\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M211.39,86.29 A26,26 0 0,1 196.94,80.31\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M208.79,201.38 A20,20 0 0,1 171.21,201.38\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M84.55,232.92 A24,24 0 0,1 86,241.13\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"213.65\" cy=\"60.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217.65\" y=\"52.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62\" cy=\"241.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44\" y=\"253.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"318\" cy=\"241.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"326\" y=\"253.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"190\" cy=\"194.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174\" y=\"186.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"203.62\" cy=\"175.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"210.62\" y=\"179.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><text x=\"217.65\" y=\"108.39\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">35°</text><text x=\"176\" y=\"230.54\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">140°</text></svg>",
          "caption": "连接半径 $OC$，在等腰三角形 $OBC$ 中由圆心角 $\\angle BOC$ 求 $\\angle OBC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线半径 $OC$（与 $OB$ 相等）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "由内心得到的 $\\angle BAC=70^\\circ$ 及对应圆心角 $\\angle BOC=140^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰三角形 $OBC$（$OB=OC$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "所求底角 $\\angle OBC$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把内心 $I$ 错当成外心，直接用 $35^\\circ$ 去乘 $2$ 当作 $\\angle BOC=70^\\circ$，漏掉了一次翻倍。",
        "求等腰三角形底角时忘记除以 $2$，错算成 $40^\\circ$。"
      ],
      "summary": "内心与外心同题求角：内心平分顶角得圆周角，连半径用圆周角定理得圆心角，再在半径构成的等腰三角形中求底角。"
    },
    "9": {
      "answer": "B",
      "knowledge": [
        {
          "name": "等边三角形的旋转构造方法",
          "content": "遇到等边三角形中同一个顶点引出的三条线段（如 $AP$，$BP$，$CP$）要拼成三角形时，绕等边三角形的一个顶点旋转 $60^\\circ$，可把其中两条边重合，把三条分散线段集中到同一个三角形中。"
        },
        {
          "name": "等边三角形的判定",
          "content": "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。"
        }
      ],
      "keys": [
        {
          "q": "等边 $\\triangle ABC$",
          "m": "$AB=AC$ 且 $\\angle BAC=60^\\circ$，绕点 $A$ 逆时针旋转 $60^\\circ$ 正好能让 $AB$ 与 $AC$ 重合。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是等边三角形，$\\therefore AB=AC$，$\\angle BAC=\\angle B=\\angle ACB=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle APC=104^\\circ$",
          "m": "由此算出邻补角 $\\angle APB=76^\\circ$，旋转后 $\\angle AQC$ 也等于 $76^\\circ$。",
          "at": [
            [
              2,
              "$\\because\\angle APC=104^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "在以线段 $AP$，$BP$，$CP$ 为边的三角形中，最小内角的大小",
          "m": "用旋转拼出三边为 $AP$，$BP$，$CP$ 的三角形，再算出它的三个内角找最小的。"
        }
      ],
      "idea": "将 $\\triangle ABP$ 绕点 $A$ 逆时针旋转 $60^\\circ$ 得到 $\\triangle ACQ$，连接 $PQ$，证明 $\\triangle APQ$ 是等边三角形，于是 $\\triangle PCQ$ 的三边恰好是 $AP$，$BP$，$CP$，最后算出 $\\triangle PCQ$ 的三个内角。",
      "steps": [
        {
          "title": "旋转 $\\triangle ABP$，把 $AP$，$BP$，$CP$ 集中到 $\\triangle PCQ$",
          "work": [
            "$\\because\\triangle ABC$ 是等边三角形，$\\therefore AB=AC$，$\\angle BAC=\\angle B=\\angle ACB=60^\\circ$",
            "将 $\\triangle ABP$ 绕点 $A$ 逆时针旋转 $60^\\circ$ 得到 $\\triangle ACQ$，连接 $PQ$（图中红色虚线）",
            "$\\therefore\\triangle ABP\\cong\\triangle ACQ$，$\\angle PAQ=60^\\circ$（旋转的性质）",
            "$\\therefore AP=AQ$，$BP=CQ$，$\\angle ACQ=\\angle B=60^\\circ$，$\\angle AQC=\\angle APB$（全等三角形的对应边相等，对应角相等）",
            "$\\because AP=AQ$ 且 $\\angle PAQ=60^\\circ$",
            "$\\therefore\\triangle APQ$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore PQ=AP$，$\\angle APQ=\\angle AQP=60^\\circ$",
            "$\\therefore\\triangle PCQ$（图中橙色区域）的三边 $PQ=AP$，$CQ=BP$，$CP=CP$，正是以 $AP$，$BP$，$CP$ 为边的三角形"
          ],
          "why": "$AP$，$BP$，$CP$ 原来不围成一个三角形；绕点 $A$ 旋转 $60^\\circ$ 既能把 $BP$ 搬到 $CQ$，又能造出等边三角形把 $AP$ 变成 $PQ$。"
        },
        {
          "title": "计算 $\\triangle PCQ$ 的三个内角，找最小内角",
          "work": [
            "$\\because\\angle APC=104^\\circ$，点 $P$ 在边 $BC$ 上",
            "$\\therefore\\angle APB=180^\\circ-104^\\circ=76^\\circ$（邻补角互补）",
            "$\\therefore\\angle AQC=\\angle APB=76^\\circ$",
            "$\\therefore\\angle PQC=\\angle AQC-\\angle AQP=76^\\circ-60^\\circ=16^\\circ$",
            "$\\angle QPC=\\angle APC-\\angle APQ=104^\\circ-60^\\circ=44^\\circ$",
            "$\\angle PCQ=\\angle ACB+\\angle ACQ=60^\\circ+60^\\circ=120^\\circ$",
            "比较三个内角 $16^\\circ<44^\\circ<120^\\circ$，$\\therefore$ 最小内角的大小为 $16^\\circ$"
          ],
          "why": "三个内角都由 $60^\\circ$ 和已知的 $104^\\circ$、$76^\\circ$ 直接加减得到，算完三个角还能顺手检查内角和是否等于 $180^\\circ$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 最小内角的大小为 $16^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $180^\\circ-104^\\circ$ 错算成 $74^\\circ$，再用 $74^\\circ-60^\\circ$ 才会错算出 $14^\\circ$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "拼成的 $\\triangle PCQ$ 三个内角分别是 $16^\\circ$，$44^\\circ$，$120^\\circ$，最小内角是 $16^\\circ$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "用 $104^\\circ-80^\\circ$ 或在减法时错算了 $\\angle APB$ 与 $60^\\circ$ 的差，才会得到 $24^\\circ$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $\\angle APB$ 误算成 $86^\\circ$（把 $180-104$ 进位算错），再减 $60^\\circ$ 才会得到 $26^\\circ$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 303.31\"><polygon points=\"161.18,50.82 210.55,248.82 357.34,107.07\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"210.55,248.82 275.49,248.82 357.34,107.07\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"161.18,50.82 46.86,248.82 275.49,248.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"161.18\" y1=\"50.82\" x2=\"210.55\" y2=\"248.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"161.18\" y1=\"50.82\" x2=\"357.34\" y2=\"107.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"275.49\" y1=\"248.82\" x2=\"357.34\" y2=\"107.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210.55\" y1=\"248.82\" x2=\"357.34\" y2=\"107.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190.71\" y1=\"148.61\" x2=\"181.01\" y2=\"151.03\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"260.64\" y1=\"74.14\" x2=\"257.88\" y2=\"83.75\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"280.47\" y1=\"174.35\" x2=\"287.41\" y2=\"181.54\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"126.7\" y1=\"243.82\" x2=\"126.7\" y2=\"253.82\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"130.7\" y1=\"243.82\" x2=\"130.7\" y2=\"253.82\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"311.09\" y1=\"177.18\" x2=\"319.75\" y2=\"182.18\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"313.09\" y1=\"173.71\" x2=\"321.75\" y2=\"178.71\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M343.34,131.32 A28,28 0 0,1 337.19,126.52\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"161.18\" cy=\"50.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"156.18\" y=\"42.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"46.86\" cy=\"248.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.86\" y=\"262.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"275.49\" cy=\"248.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"279.49\" y=\"266.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"210.55\" cy=\"248.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205.55\" y=\"266.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"357.34\" cy=\"107.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"364.34\" y=\"103.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
          "caption": "将 $\\triangle ABP$ 绕点 $A$ 逆时针旋转 $60^\\circ$ 得 $\\triangle ACQ$，构造以 $AP$，$BP$，$CP$ 为边的 $\\triangle PCQ$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "旋转得到的 $AQ$，$CQ$ 及连线 $PQ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等边三角形 $APQ$（$AP=AQ=PQ$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "三边长分别为 $AP$，$BP$，$CP$ 的 $\\triangle PCQ$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等线段 $BP=CQ$ 及最小内角 $\\angle PQC$"
            }
          ]
        }
      ],
      "check": "验算 $\\triangle PCQ$ 的内角和：$16^\\circ+44^\\circ+120^\\circ=180^\\circ$，正确。",
      "pitfalls": [
        "没有把 $AP$，$BP$，$CP$ 通过旋转拼进同一个三角形，直接去算 $\\triangle ABP$ 的最小角 $\\angle BAP=44^\\circ$。",
        "求 $\\angle APB=180^\\circ-104^\\circ$ 时退位出错，算成 $74^\\circ$ 或 $86^\\circ$。"
      ],
      "summary": "等边三角形里把三条分散线段拼成一个三角形：绕一个顶点旋转 $60^\\circ$，造出等边三角形和目标三角形，再由 $60^\\circ$ 加减求角。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "正方形中的十字架全等模型",
          "content": "正方形中，过邻边两端所作的两条线段若对应的截线段相等（如 $DE=CF$），则两个直角三角形全等，且这两条线段互相垂直。"
        },
        {
          "name": "轴对称转化线段和最小值（垂线段最短）",
          "content": "动点在对称轴上，求“动点到定点距离 $+$ 动点到定直线距离”的最小值时，把定点对称到另一侧，转化为“另一侧定点到定直线的垂线段长度”。"
        },
        {
          "name": "双垂直相似（射影型）",
          "content": "直角三角形斜边上的高分出的两个小直角三角形都与原直角三角形相似，由此得到直角边的平方等于它在斜边上的射影与斜边的乘积（如 $DE^2=GE\\cdot AE$）。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$ 的边长为 $4$",
          "m": "$AD=DC=BC=4$，$\\angle ADC=\\angle BCD=90^\\circ$，对角线 $AC$ 满足点 $D$ 到 $AC$ 的距离为 $\\dfrac{1}{2}BD=2\\sqrt{2}$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形，边长为 $4$"
            ],
            [
              3,
              "$\\because$ 正方形 $ABCD$ 边长为 $4$"
            ]
          ]
        },
        {
          "q": "$BF=CE$",
          "m": "用 $DC=BC$ 减去相等的两段，立刻得到 $DE=CF$，从而证 $\\triangle ADE\\cong\\triangle DCF$。",
          "at": [
            [
              1,
              "$\\because BF=CE$"
            ]
          ]
        },
        {
          "q": "$AE$ 平分 $\\angle CAD$",
          "m": "角平分线配合垂直 $AE\\perp DF$，立刻用 $\\mathrm{ASA}$ 证出 $\\triangle ADG\\cong\\triangle AMG$，推出 $AE$ 垂直平分 $DM$。",
          "at": [
            [
              1,
              "$\\because AE$ 平分 $\\angle CAD$"
            ]
          ]
        },
        {
          "q": "$P$ 是线段 $AG$ 上的一个动点，过点 $P$ 作 $PN\\perp AC$ 垂足为 $N$",
          "m": "因为 $AE$ 垂直平分 $DM$，动点 $P$ 在对称轴 $AG$ 上，所以 $PM=PD$，把 $PM+PN$ 转化为 $PD+PN$。",
          "at": [
            [
              3,
              "$\\because$ 点 $P$ 在 $DM$ 的垂直平分线 $AG$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确的是",
          "m": "逐条检验①②③④四个结论，注意不要漏算对称后的真实最小值和面积。"
        }
      ],
      "idea": "先用 $BF=CE$ 证 $\\triangle ADE\\cong\\triangle DCF$ 得 $AE\\perp DF$，结合角平分线证出①正确且 $AM=AD=4$；再用 $\\triangle DGE\\sim\\triangle ADE$ 证③；最后由对称性作 $DN'\\perp AC$，一次算清②的最小值和④的面积。",
      "steps": [
        {
          "title": "证 $AE$ 垂直平分 $DM$（检验结论①）",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，边长为 $4$",
            "$\\therefore AD=DC=BC=4$，$\\angle ADC=\\angle BCD=90^\\circ$",
            "$\\because BF=CE$，$\\therefore DC-CE=BC-BF$，即 $DE=CF$",
            "在 $\\triangle ADE$ 和 $\\triangle DCF$ 中，$AD=DC$，$\\angle ADE=\\angle DCF=90^\\circ$，$DE=CF$",
            "$\\therefore\\triangle ADE\\cong\\triangle DCF$（$\\mathrm{SAS}$）",
            "$\\therefore\\angle DAE=\\angle CDF$（全等三角形的对应角相等）",
            "$\\because\\angle CDF+\\angle ADG=\\angle ADC=90^\\circ$",
            "$\\therefore\\angle DAE+\\angle ADG=90^\\circ$（等量代换）",
            "$\\therefore\\angle AGD=180^\\circ-90^\\circ=90^\\circ$，即 $AE\\perp DF$",
            "$\\because AE$ 平分 $\\angle CAD$，$\\therefore\\angle DAG=\\angle MAG$",
            "在 $\\triangle ADG$ 和 $\\triangle AMG$ 中，$\\angle DAG=\\angle MAG$，$AG=AG$，$\\angle AGD=\\angle AGM=90^\\circ$",
            "$\\therefore\\triangle ADG\\cong\\triangle AMG$（$\\mathrm{ASA}$）",
            "$\\therefore DG=MG$，$AM=AD=4$（全等三角形的对应边相等）",
            "又 $AE\\perp DM$，$\\therefore AE$ 垂直平分 $DM$（结论①正确）"
          ],
          "why": "先由全等得到 $AE\\perp DF$，再和“$AE$ 平分 $\\angle CAD$”合起来，正好凑出角平分线加垂直的等腰模型，得出垂直平分线。"
        },
        {
          "title": "用直角三角形相似检验结论③",
          "work": [
            "在 $\\triangle DGE$ 和 $\\triangle ADE$ 中，$\\angle DGE=\\angle ADE=90^\\circ$，$\\angle GED=\\angle DEA$（公共角）",
            "$\\therefore\\triangle DGE\\sim\\triangle ADE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DE}{AE}=\\dfrac{GE}{DE}$（相似三角形的对应边成比例）",
            "$\\therefore DE^2=GE\\cdot AE$（交叉相乘）",
            "$\\because DE=CF$（第 $1$ 步已证），$\\therefore CF^2=GE\\cdot AE$（结论③正确）"
          ],
          "why": "看到乘积式 $CF^2=GE\\cdot AE$，先用相等线段把 $CF$ 换成与 $GE$，$AE$ 在同一个直角三角形里的 $DE$，再用相似。"
        },
        {
          "title": "作 $DN'\\perp AC$，检验结论②和结论④",
          "work": [
            "过点 $D$ 作 $DN'\\perp AC$ 于点 $N'$，交线段 $AG$ 于点 $P'$（图中红色虚线），连接 $P'M$（图中蓝色虚线）",
            "$\\because$ 点 $P$ 在 $DM$ 的垂直平分线 $AG$ 上",
            "$\\therefore PM=PD$（线段垂直平分线上的点到线段两端点的距离相等）",
            "$\\therefore PM+PN=PD+PN\\ge DN'$（垂线段最短，当点 $P$ 与 $P'$ 重合、点 $N$ 与 $N'$ 重合时取等号）",
            "$\\because$ 正方形 $ABCD$ 边长为 $4$，对角线 $AC=BD=4\\sqrt{2}$ 且 $BD\\perp AC$",
            "$\\therefore$ 点 $N'$ 是正方形的中心，$AN'=DN'=\\dfrac{1}{2}BD=2\\sqrt{2}$（又 $AN'=2\\sqrt{2}<4=AM$，故点 $N'$ 在线段 $AM$ 上，垂线段 $DN'$ 必与线段 $AG$ 相交于内部点 $P'$）",
            "$\\therefore PM+PN$ 的最小值为 $2\\sqrt{2}\\ne3\\sqrt{2}$（结论②错误）",
            "$\\because AM=4$（第 $1$ 步已证），$AM$ 边上的高正是 $DN'=2\\sqrt{2}$",
            "$\\therefore S_{\\triangle ADM}=\\dfrac{1}{2}\\times AM\\times DN'=\\dfrac{1}{2}\\times4\\times2\\sqrt{2}=4\\sqrt{2}\\ne6\\sqrt{2}$（结论④错误）",
            "综上，正确的结论是①③"
          ],
          "why": "作完 $DN'\\perp AC$ 一举两得：线段 $DN'$ 既是 $PM+PN$ 转化后的最短垂线段，又正好是 $\\triangle ADM$（图中橙色区域）以 $AM$ 为底的高。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "综上，正确的结论是①③"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把结论②当成了正确的，且漏选了正确的结论③；$PM+PN$ 的最小值是 $2\\sqrt{2}$，不是 $3\\sqrt{2}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "结论②④均错误，且漏选了正确的结论①。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把结论④当成了正确的；$\\triangle ADM$ 的底 $AM=4$、高 $DN'=2\\sqrt{2}$，面积是 $4\\sqrt{2}$，不是 $6\\sqrt{2}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "只有①和③正确，②的最小值应为 $2\\sqrt{2}$，④的面积应为 $4\\sqrt{2}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 373.74\"><polygon points=\"61.58,61.58 312.15,61.58 238.76,238.76\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"61.58,61.58 61.58,312.15 312.15,312.15 312.15,61.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.58\" y1=\"61.58\" x2=\"312.15\" y2=\"312.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.58\" y1=\"61.58\" x2=\"312.15\" y2=\"165.37\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.15\" y1=\"61.58\" x2=\"208.36\" y2=\"312.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.15\" y1=\"61.58\" x2=\"186.87\" y2=\"186.87\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.76\" y1=\"134.97\" x2=\"238.76\" y2=\"238.76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"268.07,147.11 271.13,139.72 278.52,142.78\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"180.5,180.5 186.87,174.14 193.23,180.5\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"298.42\" y1=\"107.79\" x2=\"289.18\" y2=\"103.97\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"261.73\" y1=\"196.38\" x2=\"252.49\" y2=\"192.55\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"61.58\" cy=\"61.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.58\" y=\"57.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"61.58\" cy=\"312.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.58\" y=\"326.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"312.15\" cy=\"312.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.15\" y=\"326.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.15\" cy=\"61.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.15\" y=\"57.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"312.15\" cy=\"165.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.15\" y=\"171.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"208.36\" cy=\"312.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"202.36\" y=\"330.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"275.46\" cy=\"150.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"274.46\" y=\"170.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"238.76\" cy=\"238.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"246.76\" y=\"242.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"186.87\" cy=\"186.87\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"166.87\" y=\"202.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N'</text><circle cx=\"238.76\" cy=\"134.97\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"220.76\" y=\"126.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P'</text></svg>",
          "caption": "过点 $D$ 作 $DN'\\perp AC$ 交 $AE$ 于 $P'$，把 $PM+PN$ 转化为 $PD+PN$，并同时得到 $\\triangle ADM$ 的高",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "点 $D$ 到 $AC$ 的垂线段 $DN'$（$PM+PN$ 的最小值及 $\\triangle ADM$ 的高）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称线段 $P'M$（$P'M=P'D$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "$AE$ 垂直平分 $DM$（$AE\\perp DF$ 且 $DG=GM$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "第④条结论所求面积的 $\\triangle ADM$"
            }
          ]
        }
      ],
      "pitfalls": [
        "证 $\\triangle ADG\\cong\\triangle AMG$ 时只注意 $AE\\perp DF$，忘了还要用到 $AM=AD=4$ 来算第④条面积。",
        "求 $PM+PN$ 最小值时没有检验交点 $P'$ 是否在线段 $AG$ 上（因为 $M$ 在 $AC$ 上且 $AM=4>AN'=2\\sqrt{2}$，点 $N'$ 在线段 $AM$ 上，所以 $DN'$ 确实交线段 $AG$ 于内部点 $P'$）。"
      ],
      "summary": "正方形中遇“等截线段 $+$ 角平分线”：先证全等得垂直，再由角平分线得垂直平分线，把动点最值和面积都转化到点 $D$ 到对角线 $AC$ 的垂线段上。"
    },
    "11": {
      "answer": "2019",
      "knowledge": [
        {
          "name": "方程的解与整体代入法",
          "content": "把已知的解代入方程得到字母之间的关系式，再把所求代数式变形，凑出这个整体直接代入，不需要单独求出每个字母的值。"
        }
      ],
      "keys": [
        {
          "q": "$x=3$ 是关于 $x$ 的方程 $ax^2-bx=6$ 的解",
          "m": "把 $x=3$ 代入方程，就能得到 $a$ 和 $b$ 之间的一个等式。",
          "at": [
            [
              1,
              "把 $x=3$ 代入方程 $ax^2-bx=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$2023-6a+2b$ 的值",
          "m": "把 $-6a+2b$ 提公因式 $-2$，凑出 $3a-b$ 整体代入。"
        }
      ],
      "idea": "把 $x=3$ 代入方程化简得到 $3a-b=2$，再把 $-6a+2b$ 写成 $-2(3a-b)$ 整体代入。",
      "steps": [
        {
          "title": "代入 $x=3$，化简得 $3a-b$ 的值",
          "work": [
            "把 $x=3$ 代入方程 $ax^2-bx=6$，得 $a\\times3^2-3b=6$",
            "$9a-3b=6$",
            "$3a-b=2$（方程两边同除以 $3$）"
          ],
          "why": "一个方程有两个未知数 $a$ 和 $b$，求不出各自的值，只能化简出它们组合在一起的整体 $3a-b$。"
        },
        {
          "title": "把所求式子变形后整体代入",
          "work": [
            "$2023-6a+2b=2023-2(3a-b)$（把 $-6a+2b$ 提出公因式 $-2$）",
            "$=2023-2\\times2$（代入 $3a-b=2$）",
            "$=2023-4=2019$"
          ],
          "why": "$-6a+2b$ 正好是 $3a-b$ 的 $-2$ 倍，提公因式就能直接代换。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$=2023-4=2019$"
      ],
      "check": "任取满足 $3a-b=2$ 的一组数，如 $a=1$，$b=1$：原方程 $1\\times3^2-1\\times3=6$ 成立，所求式子 $2023-6\\times1+2\\times1=2019$，正确。",
      "pitfalls": [
        "提负号时括号里的 $+2b$ 忘记变号，写成 $2023-2(3a+b)$，就凑不出 $3a-b$。"
      ],
      "summary": "一个方程含两个参数求代数式的值：代入已知解化简，观察系数倍数，用整体代入法求解。"
    },
    "12": {
      "answer": "15",
      "knowledge": [
        {
          "name": "正方形的性质",
          "content": "正方形的四条边都相等，四个角都是 $90^\\circ$。"
        },
        {
          "name": "等边三角形与等腰三角形的性质",
          "content": "三条边都相等的三角形是等边三角形，每个内角都是 $60^\\circ$；等腰三角形的两个底角相等，都等于 $\\dfrac{180^\\circ-\\text{顶角}}{2}$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "$AB=AD$ 且 $\\angle DAB=\\angle ADC=90^\\circ$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "分别以点 $A$，$B$ 为圆心，以 $AB$ 的长为半径画弧，两弧交于点 $E$",
          "m": "半径都等于 $AB$，所以 $AE=AB$ 且 $BE=AB$，$\\triangle ABE$ 是等边三角形。",
          "at": [
            [
              1,
              "由作图可知，$AE=AB$，$BE=AB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle CDE=$",
          "m": "先求等腰三角形 $ADE$ 的底角 $\\angle ADE$，再用 $90^\\circ$ 减去 $\\angle ADE$。"
        }
      ],
      "idea": "连接 $AE$，$BE$，由作图半径相等证出 $\\triangle ABE$ 是等边三角形，推出 $\\angle DAE=30^\\circ$ 和等腰 $\\triangle ADE$，求出 $\\angle ADE=75^\\circ$，最后用 $90^\\circ-75^\\circ$ 得 $\\angle CDE$。",
      "steps": [
        {
          "title": "连接 $AE$，$BE$，证明 $\\triangle ABE$ 是等边三角形",
          "work": [
            "连接 $AE$，$BE$（图中红色虚线）",
            "由作图可知，$AE=AB$，$BE=AB$（同圆的半径相等）",
            "$\\therefore AE=BE=AB$",
            "$\\therefore\\triangle ABE$ 是等边三角形（三条边都相等的三角形是等边三角形）",
            "$\\therefore\\angle BAE=60^\\circ$（等边三角形的每个内角都是 $60^\\circ$）"
          ],
          "why": "两条弧的圆心分别是 $A$ 和 $B$，把交点 $E$ 与两个圆心连起来，半径相等的条件才能显露出来。"
        },
        {
          "title": "在等腰三角形 $ADE$ 中求 $\\angle ADE$，再求 $\\angle CDE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD=AB$，$\\angle DAB=\\angle ADC=90^\\circ$（正方形的四条边都相等，四个角都是直角）",
            "$\\therefore\\angle DAE=\\angle DAB-\\angle BAE=90^\\circ-60^\\circ=30^\\circ$",
            "$\\because AD=AB$，$AE=AB$，$\\therefore AD=AE$（等量代换）",
            "$\\therefore\\angle ADE=\\angle AED=\\dfrac{180^\\circ-\\angle DAE}{2}=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle CDE=\\angle ADC-\\angle ADE=90^\\circ-75^\\circ=15^\\circ$"
          ],
          "why": "$AD$ 和 $AE$ 都等于正方形的边长 $AB$，所以 $\\triangle ADE$（图中橙色区域）是顶角为 $30^\\circ$ 的等腰三角形。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\angle CDE=\\angle ADC-\\angle ADE=90^\\circ-75^\\circ=15^\\circ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365 359.02\"><polygon points=\"59.89,299.13 299.13,299.13 179.51,91.94\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"59.89,299.13 59.89,59.89 179.51,91.94\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"59.89,299.13 299.13,299.13 299.13,59.89 59.89,59.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"237.68,139.05 229.06,129.96 219.97,121.34 210.45,113.2 200.51,105.58 190.19,98.48 179.51,91.94 168.5,85.96 157.2,80.57 145.62,75.78 133.82,71.6 121.81,68.04 109.63,65.11 97.31,62.83 84.89,61.2 72.41,60.21 59.89,59.89\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"299.13,59.89 286.61,60.21 274.12,61.2 261.71,62.83 249.39,65.11 237.21,68.04 225.2,71.6 213.39,75.78 201.82,80.57 190.52,85.96 179.51,91.94 168.83,98.48 158.51,105.58 148.57,113.2 139.05,121.34 129.96,129.96 121.34,139.05\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.89\" y1=\"59.89\" x2=\"179.51\" y2=\"91.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.89\" y1=\"299.13\" x2=\"179.51\" y2=\"91.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.13\" y1=\"299.13\" x2=\"179.51\" y2=\"91.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.89\" y1=\"179.51\" x2=\"64.89\" y2=\"179.51\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"179.51\" y1=\"294.13\" x2=\"179.51\" y2=\"304.13\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"115.37\" y1=\"193.04\" x2=\"124.03\" y2=\"198.04\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"234.99\" y1=\"198.04\" x2=\"243.65\" y2=\"193.04\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M87.89,59.89 A28,28 0 0,1 86.93,67.13\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"59.89\" cy=\"299.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.89\" y=\"313.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"299.13\" cy=\"299.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.13\" y=\"313.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"299.13\" cy=\"59.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.13\" y=\"53.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"59.89\" cy=\"59.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.89\" y=\"53.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"179.51\" cy=\"91.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.51\" y=\"122\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "连接 $AE$，$BE$ 构造等边三角形 $ABE$ 和等腰三角形 $ADE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AE$，$BE$ 及等长边 $AD=AB=AE=BE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等边三角形 $ABE$（$\\angle BAE=60^\\circ$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰三角形 $ADE$（$\\angle DAE=30^\\circ$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "所求角 $\\angle CDE$"
            }
          ]
        }
      ],
      "pitfalls": [
        "求出 $\\angle ADE=75^\\circ$ 就直接当成答案，忘记题目问的是 $\\angle CDE$，还要用 $90^\\circ$ 减一次。"
      ],
      "summary": "正方形内作等边三角形：连出等边三角形的两条边，立刻产生顶角 $30^\\circ$、底角 $75^\\circ$ 的等腰三角形，再用 $90^\\circ$ 相减得 $15^\\circ$。"
    },
    "13": {
      "answer": "6.9",
      "knowledge": [
        {
          "name": "切线的性质与切线长定理",
          "content": "圆的切线垂直于过切点的半径；从圆外一点引圆的两条切线，圆心和这一点的连线平分两条切线的夹角。圆与两条相交直线同时相切时，连圆心与切点和交点构造直角三角形。"
        },
        {
          "name": "特殊角的三角函数值",
          "content": "在直角三角形中，$\\tan 60^\\circ=\\dfrac{\\text{对边}}{\\text{邻边}}=\\sqrt{3}$。"
        }
      ],
      "keys": [
        {
          "q": "$AB=4\\text{cm}$",
          "m": "$AB$ 是从点 $A$ 到切点 $B$ 的切线长，也就是 $\\mathrm{Rt}\\triangle OAB$ 中 $60^\\circ$ 角的邻边。",
          "at": [
            [
              2,
              "代入 $AB=4$"
            ]
          ]
        },
        {
          "q": "三角尺靠在直尺上，点 $A$ 左侧三角尺内角为 $60^\\circ$，光盘与直尺切于点 $B$，与三角尺斜边相切",
          "src": "题图",
          "m": "直尺边是一条直线，所以两条切线的夹角 $\\angle BAC=180^\\circ-60^\\circ=120^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore\\angle BAC=180^\\circ-60^\\circ=120^\\circ$"
            ]
          ]
        },
        {
          "q": "精确到 $0.1\\text{cm}$，参考数据：$\\sqrt{3}\\approx 1.73$",
          "m": "最后结果要保留一位小数，不能写成 $4\\sqrt{3}$ 或 $6.92$。",
          "at": [
            [
              2,
              "$OB=4\\sqrt{3}\\approx4\\times1.73=6.92\\approx6.9$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这张光盘的半径",
          "m": "在 $\\mathrm{Rt}\\triangle OAB$ 中用正切值求半径 $OB$。"
        }
      ],
      "idea": "设光盘圆心为 $O$，与三角尺斜边的切点为 $C$，连接 $OA$，$OB$，$OC$。由平角得 $\\angle BAC=120^\\circ$，由切线长定理得 $\\angle OAB=60^\\circ$，在 $\\mathrm{Rt}\\triangle OAB$ 中用 $\\tan 60^\\circ$ 求 $OB$。",
      "steps": [
        {
          "title": "连圆心与切点，求 $\\angle OAB$",
          "work": [
            "设圆形光盘的圆心为 $O$，光盘与三角尺斜边的切点为 $C$，连接 $OA$，$OB$，$OC$（图中红色虚线）",
            "$\\because AB$，$AC$ 都是 $\\odot O$ 的切线",
            "$\\therefore OB\\perp AB$，$OC\\perp AC$（圆的切线垂直于过切点的半径），即 $\\angle OBA=\\angle OCA=90^\\circ$",
            "由题图可知，三角尺的 $60^\\circ$ 角与 $\\angle BAC$ 互为邻补角",
            "$\\therefore\\angle BAC=180^\\circ-60^\\circ=120^\\circ$（平角为 $180^\\circ$）",
            "$\\because AB$，$AC$ 是从点 $A$ 引出的 $\\odot O$ 的两条切线",
            "$\\therefore OA$ 平分 $\\angle BAC$（切线长定理：圆心和这一点的连线平分两条切线的夹角）",
            "$\\therefore\\angle OAB=\\dfrac{1}{2}\\angle BAC=\\dfrac{1}{2}\\times120^\\circ=60^\\circ$"
          ],
          "why": "遇到圆和两条直线相切，“见切点连半径、连圆心与交点”就能立刻构造出含特殊角的直角三角形。"
        },
        {
          "title": "在 $\\mathrm{Rt}\\triangle OAB$ 中求半径 $OB$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle OAB$（图中蓝色区域）中，$\\angle OBA=90^\\circ$，$\\angle OAB=60^\\circ$",
            "$\\tan\\angle OAB=\\dfrac{OB}{AB}$（正切的定义：对边比邻边）",
            "$\\therefore OB=AB\\cdot\\tan 60^\\circ$",
            "代入 $AB=4$，$\\tan 60^\\circ=\\sqrt{3}$，得 $OB=4\\sqrt{3}\\approx4\\times1.73=6.92\\approx6.9$（$\\text{cm}$）"
          ],
          "why": "已知 $60^\\circ$ 角的邻边 $AB$，要求对边 $OB$，选正切最直接。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$OB=4\\sqrt{3}\\approx4\\times1.73=6.92\\approx6.9$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 362.53\"><polygon points=\"231.85,165.75 156.91,295.56 231.85,295.56\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"29.49,295.56 370.51,295.56 370.51,325.54 29.49,325.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"48.23,295.56 156.91,295.56 48.23,107.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"231.85\" cy=\"165.75\" r=\"129.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"231.85\" cy=\"165.75\" r=\"21.55\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"231.85\" y1=\"165.75\" x2=\"156.91\" y2=\"295.56\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"231.85\" y1=\"165.75\" x2=\"231.85\" y2=\"295.56\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"231.85\" y1=\"165.75\" x2=\"119.43\" y2=\"230.65\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"231.85,286.56 222.85,286.56 222.85,295.56\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"127.23,226.15 131.73,233.95 123.93,238.45\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M134.91,295.56 A22,22 0 0,1 145.91,276.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M166.41,279.1 A19,19 0 0,1 175.91,295.56\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"156.91\" cy=\"295.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"151.91\" y=\"313.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"231.85\" cy=\"295.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"227.85\" y=\"313.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"231.85\" cy=\"165.75\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"257\" y=\"152\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">O</text><circle cx=\"119.43\" cy=\"230.65\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"98.43\" y=\"234.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><text x=\"104.44\" y=\"282.44\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">60°</text><text x=\"192.51\" y=\"276.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">60°</text></svg>",
          "caption": "设圆心为 $O$，切点为 $B$，$C$，连接 $OA$，$OB$，$OC$ 构造 $\\mathrm{Rt}\\triangle OAB$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $OA$ 及过切点的半径 $OB$，$OC$（$OB\\perp AB$，$OC\\perp AC$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "用于解直角三角形求半径的 $\\mathrm{Rt}\\triangle OAB$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "由切线长定理平分得到的 $\\angle OAB=60^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "直接把三角尺上的 $60^\\circ$ 当成 $\\angle BAC$，平分后得到 $\\angle OAB=30^\\circ$，会错算成 $\\dfrac{4\\sqrt{3}}{3}\\approx2.3$。",
        "忘了“精确到 $0.1\\text{cm}$”，直接填 $4\\sqrt{3}$ 或 $6.92$。"
      ],
      "summary": "两切线夹角测圆半径：先看夹角是内角还是外角（补角），再连圆心与切点、交点，平分夹角后解直角三角形。"
    },
    "14": {
      "answer": "$1.5$（满足 $1<k<2$ 的任意实数均可）",
      "knowledge": [
        {
          "name": "函数交点与一元二次方程的根",
          "content": "求反比例函数与一次函数图象的交点横坐标，把两个表达式联立化为一元二次方程，方程的两个根就是两个交点的横坐标。"
        },
        {
          "name": "一元二次方程根与系数的关系",
          "content": "方程 $ax^2+bx+c=0$（$a\\ne0$）有两个实数根 $x_1$，$x_2$ 时，$x_1+x_2=-\\dfrac{b}{a}$，$x_1\\cdot x_2=\\dfrac{c}{a}$。已知两根之积的符号求参数时用。"
        }
      ],
      "keys": [
        {
          "q": "$k>1$ 且 $k\\ne 2$",
          "m": "$k$ 本身已经限定大于 $1$ 且不等于 $2$，最后要和求出的范围取公共部分。",
          "at": [
            [
              2,
              "结合已知条件 $k>1$ 且 $k\\ne2$"
            ]
          ]
        },
        {
          "q": "反比例函数 $y=\\frac{6-3k}{x}$",
          "m": "与一次函数联立时，$6-3k$ 就是化成一元二次方程后的常数项。",
          "at": [
            [
              1,
              "联立 $\\dfrac{6-3k}{x}=-7x+b$"
            ]
          ]
        },
        {
          "q": "一次函数 $y=-7x+b$",
          "m": "整理成一元二次方程后，二次项系数是 $7$。",
          "at": [
            [
              1,
              "$7x^2-bx+(6-3k)=0$"
            ]
          ]
        },
        {
          "q": "$x_1\\cdot x_2>0$",
          "m": "用根与系数的关系 $x_1\\cdot x_2=\\dfrac{c}{a}$，立刻得到关于 $k$ 的不等式。",
          "at": [
            [
              2,
              "$\\therefore x_1\\cdot x_2=\\dfrac{6-3k}{7}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出一个满足条件的 $k$ 值",
          "m": "求出 $k$ 的取值范围后，在范围内任写一个具体的数即可。"
        }
      ],
      "idea": "联立两个函数表达式化为一元二次方程，用根与系数的关系表示 $x_1\\cdot x_2$，由 $x_1\\cdot x_2>0$ 求出 $k<2$，结合 $k>1$ 取范围内的一个具体数。",
      "steps": [
        {
          "title": "联立两个函数，化为一元二次方程",
          "work": [
            "联立 $\\dfrac{6-3k}{x}=-7x+b$",
            "$6-3k=-7x^2+bx$（方程两边同乘 $x$，$x\\ne0$）",
            "$7x^2-bx+(6-3k)=0$（移项，化为一般形式）"
          ],
          "why": "两个交点的横坐标 $x_1$，$x_2$ 就是这个一元二次方程的两个实数根。"
        },
        {
          "title": "用根与系数的关系求 $k$ 的范围并取值",
          "work": [
            "$\\because$ 两个函数图象共有两个交点，$x_1$，$x_2$ 是方程 $7x^2-bx+(6-3k)=0$ 的两个根",
            "$\\therefore x_1\\cdot x_2=\\dfrac{6-3k}{7}$（一元二次方程根与系数的关系：$x_1\\cdot x_2=\\dfrac{c}{a}$）",
            "$\\because x_1\\cdot x_2>0$，$\\therefore\\dfrac{6-3k}{7}>0$",
            "$6-3k>0$（两边同乘 $7$）",
            "$-3k>-6$（移项）",
            "$k<2$（两边同除以 $-3$，不等号方向改变）",
            "结合已知条件 $k>1$ 且 $k\\ne2$，得 $1<k<2$",
            "$\\therefore$ 可取 $k=1.5$（写出满足 $1<k<2$ 的任意实数均可）"
          ],
          "why": "常数项 $6-3k$ 与二次项系数 $7$ 的比值就是 $x_1\\cdot x_2$，完全不需要知道 $b$ 的具体值。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 可取 $k=1.5$"
      ],
      "check": "从图象角度验一遍：$x_1\\cdot x_2>0$ 说明两个交点横坐标同号，落在反比例函数的同一支上。一次函数 $y=-7x+b$ 从左往右下降（一次项系数 $-7<0$），要与反比例函数的同一支交于两点，双曲线必须在第一、三象限，即 $6-3k>0$，得 $k<2$；结合 $k>1$ 得 $1<k<2$，与代数法一致。",
      "pitfalls": [
        "忘记结合题目开头括号里的 $k>1$，错填 $0$ 或 $-1$。",
        "解 $-3k>-6$ 时忘记改变不等号方向，错解成 $k>2$，就会错填 $3$。"
      ],
      "summary": "一次函数与反比例函数交点横坐标的乘积或和：联立化成一元二次方程，直接用根与系数的关系列式。"
    },
    "15": {
      "answer": "$2\\sqrt{5}-2$",
      "knowledge": [
        {
          "name": "反比例函数图象上点的坐标特征",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上时，横纵坐标的乘积等于 $k$，即 $xy=k$。图象上有两个点时，它们的横纵坐标乘积相等。"
        },
        {
          "name": "一线三垂直（K 字形）全等模型",
          "content": "坐标系中出现等腰直角三角形时，过直角顶点作平行于坐标轴的直线，再过另外两个顶点向这条直线作垂线，可以构造出一对全等的直角三角形，从而把边的长度转化为点的坐标。"
        }
      ],
      "keys": [
        {
          "q": "反比例函数 $y=\\frac{k}{x}\\ (x>0)$ 的图象上",
          "m": "点 $A$ 和点 $B$ 在第一象限（横、纵坐标都大于 $0$），且横、纵坐标的乘积都等于 $k$。",
          "at": [
            [
              2,
              "$\\because$ 点 $A(m,2)$ 与点 $B(m+2,2-m)$ 都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上"
            ]
          ]
        },
        {
          "q": "点 $A$ 的坐标为 $(m, 2)$",
          "m": "由此知 $m>0$，点 $A$ 到 $y$ 轴距离为 $m$，到 $x$ 轴距离为 $2$，且 $k=2m$。",
          "at": [
            [
              1,
              "$\\because A(m,2)$ 且 $m>0$"
            ],
            [
              2,
              "$\\therefore k=2m=(m+2)(2-m)$"
            ]
          ]
        },
        {
          "q": "$OA=AB$，$\\angle OAB=90^\\circ$",
          "m": "$\\triangle OAB$ 是以 $A$ 为直角顶点的等腰直角三角形，过直角顶点 $A$ 作水平辅助线就能构造一线三垂直全等。",
          "at": [
            [
              1,
              "$\\because\\angle OAB=90^\\circ$"
            ],
            [
              1,
              "$OA=AB$"
            ]
          ]
        },
        {
          "q": "点 $B$ 在点 $A$ 的右下方（即 $x_B>x_A$，$y_B<y_A$）",
          "src": "题图",
          "m": "由图确定点 $B$ 的横坐标比点 $A$ 大、纵坐标比点 $A$ 小，从而准确写出 $B(m+2,2-m)$。",
          "at": [
            [
              1,
              "由题图知点 $B$ 在点 $A$ 的右下方"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "先列方程求出正数 $m$，再算 $k=2m$。"
        }
      ],
      "idea": "过直角顶点 $A$ 作 $y$ 轴的垂线并延长，过点 $B$ 向这条直线作垂线，构造全等直角三角形 $\\triangle DAO\\cong\\triangle CBA$ 表示出点 $B$ 的坐标，再利用 $A$，$B$ 两点横纵坐标乘积相等列方程求 $m$，进而求 $k$。",
      "steps": [
        {
          "title": "构造“一线三垂直”全等，用 $m$ 表示点 $B$ 的坐标",
          "work": [
            "过点 $A$ 作 $AD\\perp y$ 轴于点 $D$，延长 $DA$，过点 $B$ 作 $BC\\perp DA$ 的延长线于点 $C$（图中红色虚线）",
            "$\\therefore\\angle ADO=\\angle BCA=90^\\circ$（垂直的定义）",
            "$\\because\\angle OAB=90^\\circ$，$\\therefore\\angle DAO+\\angle BAC=180^\\circ-90^\\circ=90^\\circ$（平角为 $180^\\circ$）",
            "$\\because$ 在 $\\mathrm{Rt}\\triangle DAO$ 中，$\\angle DAO+\\angle AOD=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle AOD=\\angle BAC$（同角的余角相等）",
            "在 $\\triangle DAO$ 和 $\\triangle CBA$ 中，$\\angle ADO=\\angle BCA=90^\\circ$，$\\angle AOD=\\angle BAC$，$OA=AB$",
            "$\\therefore\\triangle DAO\\cong\\triangle CBA$（$\\mathrm{AAS}$）",
            "$\\because A(m,2)$ 且 $m>0$，$\\therefore AD=m$，$OD=2$",
            "$\\therefore BC=AD=m$，$AC=OD=2$（全等三角形的对应边相等）",
            "由题图知点 $B$ 在点 $A$ 的右下方，$\\therefore$ 点 $B$ 的横坐标为 $DC=AD+AC=m+2$，纵坐标为 $OD-BC=2-m$",
            "$\\therefore B(m+2,2-m)$"
          ],
          "why": "坐标系里出现斜放的等腰直角三角形，作水平或竖直的“一线三垂直”是最稳妥的把几何等长换成坐标差的办法。"
        },
        {
          "title": "利用 $x_A y_A=x_B y_B$ 列方程求 $m$ 和 $k$",
          "work": [
            "$\\because$ 点 $A(m,2)$ 与点 $B(m+2,2-m)$ 都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
            "$\\therefore k=2m=(m+2)(2-m)$",
            "$2m=4-m^2$（平方差公式：$(2+m)(2-m)=4-m^2$）",
            "$m^2+2m-4=0$（移项）",
            "$(m+1)^2=5$（配方，两边同时加 $1$ 并把 $-4$ 移到右边）",
            "$m+1=\\pm\\sqrt{5}$，$\\therefore m_1=\\sqrt{5}-1$，$m_2=-\\sqrt{5}-1$",
            "$\\because m>0$，$\\therefore m=\\sqrt{5}-1$（负根舍去；此时 $2-m=3-\\sqrt{5}>0$，符合第一象限）",
            "$\\therefore k=2m=2(\\sqrt{5}-1)=2\\sqrt{5}-2$"
          ],
          "why": "两个点都在同一条双曲线上，横纵坐标乘积相等直接给出关于 $m$ 的一元二次方程。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore k=2m=2(\\sqrt{5}-1)=2\\sqrt{5}-2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 306.24\"><polygon points=\"65.88,107.76 152.15,107.76 65.88,247.35\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"291.74,107.76 291.74,194.03 152.15,107.76\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"24\" y1=\"247.35\" x2=\"366\" y2=\"247.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"65.88\" y1=\"282.24\" x2=\"65.88\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,247.35 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M65.88,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"125.2,44.35 126.62,49.09 128.04,53.61 129.46,57.93 130.88,62.06 132.29,66.02 133.71,69.81 135.13,73.44 136.55,76.93 137.96,80.28 139.38,83.51 140.8,86.61 142.22,89.59 143.63,92.47 145.05,95.24 146.47,97.92 147.89,100.5 149.31,103 150.72,105.41 152.14,107.74 153.56,110 154.98,112.18 156.39,114.3 157.81,116.35 159.23,118.34 160.65,120.27 162.07,122.14 163.48,123.96 164.9,125.73 166.32,127.45 167.74,129.11 169.15,130.74 170.57,132.32 171.99,133.85 173.41,135.35 174.82,136.81 176.24,138.23 177.66,139.61 179.08,140.96 180.5,142.28 181.91,143.56 183.33,144.81 184.75,146.04 186.17,147.23 187.58,148.4 189,149.54 190.42,150.65 191.84,151.74 193.26,152.8 194.67,153.84 196.09,154.86 197.51,155.86 198.93,156.83 200.34,157.79 201.76,158.72 203.18,159.64 204.6,160.53 206.01,161.41 207.43,162.27 208.85,163.11 210.27,163.94 211.69,164.75 213.1,165.55 214.52,166.33 215.94,167.09 217.36,167.84 218.77,168.58 220.19,169.31 221.61,170.02 223.03,170.71 224.45,171.4 225.86,172.07 227.28,172.73 228.7,173.38 230.12,174.02 231.53,174.65 232.95,175.27 234.37,175.87 235.79,176.47 237.2,177.05 238.62,177.63 240.04,178.2 241.46,178.76 242.88,179.31 244.29,179.85 245.71,180.38 247.13,180.9 248.55,181.42 249.96,181.93 251.38,182.43 252.8,182.92 254.22,183.4 255.64,183.88 257.05,184.35 258.47,184.82 259.89,185.27 261.31,185.72 262.72,186.17 264.14,186.61 265.56,187.04 266.98,187.46 268.39,187.88 269.81,188.29 271.23,188.7 272.65,189.1 274.07,189.5 275.48,189.89 276.9,190.28 278.32,190.66 279.74,191.03 281.15,191.41 282.57,191.77 283.99,192.13 285.41,192.49 286.83,192.84 288.24,193.19 289.66,193.53 291.08,193.87 292.5,194.21 293.91,194.54 295.33,194.86 296.75,195.18 298.17,195.5 299.58,195.82 301,196.13 302.42,196.43 303.84,196.74 305.26,197.04 306.67,197.33 308.09,197.63 309.51,197.92 310.93,198.2 312.34,198.48 313.76,198.76 315.18,199.04 316.6,199.31 318.02,199.58 319.43,199.85 320.85,200.11 322.27,200.38 323.69,200.63 325.1,200.89 326.52,201.14 327.94,201.39 329.36,201.64 330.77,201.88 332.19,202.13 333.61,202.37 335.03,202.6 336.45,202.84 337.86,203.07 339.28,203.3 340.7,203.53 342.12,203.75 343.53,203.97 344.95,204.19 346.37,204.41 347.79,204.63 349.21,204.84 350.62,205.05 352.04,205.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"65.88,247.35 152.15,107.76 291.74,194.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.88\" y1=\"107.76\" x2=\"291.74\" y2=\"107.76\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.74\" y1=\"194.03\" x2=\"291.74\" y2=\"107.76\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"265.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"73.88\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"51.88\" y=\"263.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"147.42,115.41 155.07,120.14 159.81,112.49\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"65.88,116.76 74.88,116.76 74.88,107.76\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"282.74,107.76 282.74,116.76 291.74,116.76\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"152.15\" cy=\"107.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"157\" y=\"98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"291.74\" cy=\"194.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.74\" y=\"191.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"65.88\" cy=\"107.76\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"48.88\" y=\"112.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"291.74\" cy=\"107.76\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"297.74\" y=\"101.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text></svg>",
          "caption": "过点 $A$ 作 $y$ 轴的垂线并延长，过点 $B$ 作垂线构造全等直角三角形 $\\triangle DAO\\cong\\triangle CBA$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线 $CD\\perp y$ 轴与 $BC\\perp CD$（一线三垂直）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "全等的直角三角形 $\\triangle DAO$ 与 $\\triangle CBA$"
            }
          ]
        }
      ],
      "check": "代入检验点 $B$ 的坐标乘积：$x_B y_B=(\\sqrt{5}+1)(3-\\sqrt{5})=3\\sqrt{5}-5+3-\\sqrt{5}=2\\sqrt{5}-2=k$，正确。",
      "pitfalls": [
        "求出 $m=\\sqrt{5}-1$ 就直接当成 $k$ 填进去，忘了 $k=2m$ 还要乘 $2$。",
        "把点 $B$ 的纵坐标错写成 $m-2$ 或 $2+m$，没有看清点 $B$ 在点 $A$ 下方且在第一象限。"
      ],
      "summary": "坐标系中斜放的等腰直角三角形求坐标：过直角顶点作平行于坐标轴的线构造“一线三垂直”全等，再代回函数表达式列方程。"
    },
    "16": {
      "answer": "$(n^2+n+1, n^2+2n+2)$",
      "knowledge": [
        {
          "name": "通过相邻两项的差找二次规律",
          "content": "观察一列数相邻两项的差：如果差依次增加相同的数（如 $+4$，$+6$，$+8$，$+10$），说明通项是关于 $n$ 的二次多项式，可以通过拆成“完全平方数加常数”或“相邻整数乘积加常数”写出第 $n$ 项。"
        }
      ],
      "keys": [
        {
          "q": "$(3, 5)$；$(7, 10)$；$(13, 17)$；$(21, 26)$；$(31, 37)\\cdots$",
          "m": "把每个数对拆成“第一个数”和“第二个数”两列数，分别找第 $n$ 个数的规律。",
          "at": [
            [
              1,
              "数对中第一个数依次为：$3$，$7$，$13$，$21$，$31$，$\\cdots$"
            ],
            [
              2,
              "数对中第二个数依次为：$5$，$10$，$17$，$26$，$37$，$\\cdots$"
            ]
          ]
        },
        {
          "q": "单把每个数对中的第一个或第二个数字按顺序排列起来研究",
          "m": "题目已经点明做法：把横、纵两个位置分开各自找通项公式。",
          "at": [
            [
              1,
              "分别把每个数减 $1$"
            ],
            [
              2,
              "分别把每个数减 $1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "第 $n$ 个数对",
          "m": "把找到的两个用 $n$ 表示的式子放回括号里，写成有序数对的形式。"
        }
      ],
      "idea": "照题目提示把所有数对的第一个数单独排一列、第二个数单独排一列，各自减 $1$ 后分别看出“相邻正整数的积”和“完全平方数”的规律。",
      "steps": [
        {
          "title": "找第 $n$ 个数对中第一个数的规律",
          "work": [
            "数对中第一个数依次为：$3$，$7$，$13$，$21$，$31$，$\\cdots$",
            "分别把每个数减 $1$，得到：$2$，$6$，$12$，$20$，$30$，$\\cdots$",
            "观察与序号 $n$ 的关系：",
            "第 $1$ 个：$3=1\\times2+1$",
            "第 $2$ 个：$7=2\\times3+1$",
            "第 $3$ 个：$13=3\\times4+1$",
            "第 $4$ 个：$21=4\\times5+1$",
            "第 $5$ 个：$31=5\\times6+1$",
            "$\\therefore$ 第 $n$ 个数对的第一个数是 $n(n+1)+1=n^2+n+1$"
          ],
          "why": "相邻两项的差分别是 $4$，$6$，$8$，$10$，差每次多 $2$，减 $1$ 后立刻露出 $1\\times2$，$2\\times3$，$3\\times4$ 的结构。"
        },
        {
          "title": "找第 $n$ 个数对中第二个数的规律并合成数对",
          "work": [
            "数对中第二个数依次为：$5$，$10$，$17$，$26$，$37$，$\\cdots$",
            "分别把每个数减 $1$，得到：$4$，$9$，$16$，$25$，$36$，$\\cdots$，恰好是连续的完全平方数",
            "第 $1$ 个：$5=2^2+1=(1+1)^2+1$",
            "第 $2$ 个：$10=3^2+1=(2+1)^2+1$",
            "第 $3$ 个：$17=4^2+1=(3+1)^2+1$",
            "第 $4$ 个：$26=5^2+1=(4+1)^2+1$",
            "第 $5$ 个：$37=6^2+1=(5+1)^2+1$",
            "$\\therefore$ 第 $n$ 个数对的第二个数是 $(n+1)^2+1=n^2+2n+2$",
            "$\\therefore$ 第 $n$ 个数对是 $(n^2+n+1, n^2+2n+2)$"
          ],
          "why": "$5$，$10$，$17$，$26$，$37$ 都只比完全平方数 $4$，$9$，$16$，$25$，$36$ 多 $1$，注意第 $1$ 个对应的是 $2^2$ 即 $(1+1)^2$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 第 $n$ 个数对是 $(n^2+n+1, n^2+2n+2)$"
      ],
      "check": "代入 $n=5$ 验算：第一个数 $5^2+5+1=31$，第二个数 $5^2+2\\times5+2=37$，正好是第 $5$ 个数对 $(31,37)$；再看原图中第 $1$ 个数对差 $2$、第 $2$ 个差 $3$、第 $3$ 个差 $4$、第 $n$ 个差 $n+1$，而 $(n^2+2n+2)-(n^2+n+1)=n+1$，完全吻合。",
      "pitfalls": [
        "把第二个数写成 $n^2+1$，没有对齐序号（$n=1$ 时是 $5=2^2+1$，不是 $1^2+1=2$）。",
        "忘记加括号，或者把 $n(n+1)+1$ 展开时漏掉 $+1$。"
      ],
      "summary": "有序数对找规律：把两个位置拆开分别列举，和完全平方数 $n^2$ 或相邻整数乘积 $n(n+1)$ 对照，最后代回前几项核对序号。"
    },
    "17": {
      "answer": "$3$",
      "knowledge": [
        {
          "name": "绝对值、负整数指数幂与零指数幂",
          "content": "负数的绝对值是它的相反数；$a^{-p}=\\dfrac{1}{a^p}$（$a\\ne0$）；$a^0=1$（$a\\ne0$）。实数混合运算时先逐项化简。"
        },
        {
          "name": "特殊角的三角函数值",
          "content": "$\\tan 60^\\circ=\\sqrt{3}$。"
        }
      ],
      "keys": [
        {
          "q": "$|{-\\sqrt{3}}|+\\left(\\frac{1}{2}\\right)^{-1}+(\\pi+1)^0-\\tan 60^\\circ$",
          "m": "一共有四项，先分别算出每一项的值，再做加减法。",
          "at": [
            [
              1,
              "$|{-\\sqrt{3}}|=\\sqrt{3}$"
            ],
            [
              1,
              "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$"
            ],
            [
              1,
              "$(\\pi+1)^0=1$"
            ],
            [
              1,
              "$\\tan 60^\\circ=\\sqrt{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算",
          "m": "写出逐项化简和最后加减的过程。"
        }
      ],
      "idea": "把绝对值、负指数幂、零指数幂和 $\\tan 60^\\circ$ 分别算出结果，再合并加减。",
      "steps": [
        {
          "title": "分别计算四项",
          "work": [
            "$|{-\\sqrt{3}}|=\\sqrt{3}$（负数的绝对值是它的相反数）",
            "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$（一个非零分数的 $-1$ 次幂等于它的倒数）",
            "$(\\pi+1)^0=1$（任何不等于 $0$ 的数的 $0$ 次幂都等于 $1$）",
            "$\\tan 60^\\circ=\\sqrt{3}$（特殊角的三角函数值）"
          ],
          "why": "四项互不干扰，各自化简清楚再合在一起，最不容易出符号错。"
        },
        {
          "title": "代入原式加减",
          "work": [
            "原式 $=\\sqrt{3}+2+1-\\sqrt{3}$",
            "$=(\\sqrt{3}-\\sqrt{3})+(2+1)$（加法交换律和结合律）",
            "$=0+3=3$"
          ],
          "why": "$+\\sqrt{3}$ 和 $-\\sqrt{3}$ 互为相反数，相抵消为 $0$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=0+3=3$"
      ],
      "pitfalls": [
        "把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 错算成 $-\\dfrac{1}{2}$ 或 $-2$；负指数表示取倒数，不是改变正负号。",
        "记混 $\\tan 60^\\circ$ 与 $\\tan 30^\\circ$，错把 $\\tan 60^\\circ$ 写成 $\\dfrac{\\sqrt{3}}{3}$。"
      ],
      "summary": "实数混合计算：先逐项化简绝对值、负指数幂、零指数幂和特殊角三角函数，再统一加减。"
    },
    "18": {
      "answer": "化简结果为 $\\dfrac{2}{a-2}$，原式的值为 $\\sqrt{2}$",
      "knowledge": [
        {
          "name": "分式的混合运算",
          "content": "先算括号里的加减，再算乘除；遇到分母是多项式时先因式分解找最简公分母，除以一个分式等于乘它的倒数。"
        },
        {
          "name": "完全平方公式与平方差公式",
          "content": "$a^2-4a+4=(a-2)^2$；$(a+2)(a-2)=a^2-4$。分式化简中常用于分解分母和展开分子。"
        }
      ],
      "keys": [
        {
          "q": "$\\left(\\frac{a}{a^2-4a+4}+\\frac{a+2}{2a-a^2}\\right)\\div\\frac{2}{a^2-2a}$",
          "m": "注意第二个分母 $2a-a^2=-a(a-2)$ 与 $(a-2)^2$ 符号相反，提负号后公分母就是 $a(a-2)^2$。",
          "at": [
            [
              1,
              "$2a-a^2=-a(a-2)$"
            ]
          ]
        },
        {
          "q": "$a=\\sqrt{2}+2$",
          "m": "先化简到最简分式再代入，这样 $a-2$ 里的 $+2$ 和 $-2$ 正好消去。",
          "at": [
            [
              3,
              "把 $a=\\sqrt{2}+2$ 代入 $\\dfrac{2}{a-2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "先化简，再求值",
          "m": "先写出最简分式，再代入求具体数值。"
        }
      ],
      "idea": "先把各分母因式分解，提负号统一括号内因式 $(a-2)$，通分合并后再把除法改成乘倒数约分，最后代入 $a=\\sqrt{2}+2$。",
      "steps": [
        {
          "title": "因式分解各分母，统一符号",
          "work": [
            "$a^2-4a+4=(a-2)^2$（完全平方公式）",
            "$2a-a^2=-a(a-2)$（提公因式 $-a$）",
            "$a^2-2a=a(a-2)$（提公因式 $a$）",
            "$\\therefore$ 原式 $=\\left[\\dfrac{a}{(a-2)^2}-\\dfrac{a+2}{a(a-2)}\\right]\\cdot\\dfrac{a(a-2)}{2}$（第二个分式分母提负号变减号，除法变乘倒数）"
          ],
          "why": "先分解因式再通分，既能找到最简公分母，又能提前看出约分机会。"
        },
        {
          "title": "括号内通分并与括号外约分",
          "work": [
            "原式 $=\\left[\\dfrac{a^2}{a(a-2)^2}-\\dfrac{(a+2)(a-2)}{a(a-2)^2}\\right]\\cdot\\dfrac{a(a-2)}{2}$（通分，最简公分母为 $a(a-2)^2$）",
            "$=\\dfrac{a^2-(a^2-4)}{a(a-2)^2}\\cdot\\dfrac{a(a-2)}{2}$（分子用平方差公式 $(a+2)(a-2)=a^2-4$）",
            "$=\\dfrac{a^2-a^2+4}{a(a-2)^2}\\cdot\\dfrac{a(a-2)}{2}$（去括号，括号前是减号，$-4$ 变成 $+4$）",
            "$=\\dfrac{4}{a(a-2)^2}\\cdot\\dfrac{a(a-2)}{2}$（分子合并同类项）",
            "$=\\dfrac{2}{a-2}$（约去公因式 $2a(a-2)$）"
          ],
          "why": "分子的 $a^2$ 刚好抵消，只剩常数 $4$，和外面的 $a(a-2)$ 约分后式子非常简洁。"
        },
        {
          "title": "代入求值",
          "work": [
            "把 $a=\\sqrt{2}+2$ 代入 $\\dfrac{2}{a-2}$，得",
            "原式 $=\\dfrac{2}{(\\sqrt{2}+2)-2}=\\dfrac{2}{\\sqrt{2}}$",
            "$=\\dfrac{2\\sqrt{2}}{\\sqrt{2}\\cdot\\sqrt{2}}=\\sqrt{2}$（分母有理化）"
          ],
          "why": "$a=\\sqrt{2}+2$ 使原式所有分母均不为 $0$（$a\\ne0$ 且 $a\\ne2$），可以代入。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$=\\dfrac{2\\sqrt{2}}{\\sqrt{2}\\cdot\\sqrt{2}}=\\sqrt{2}$"
      ],
      "check": "取 $a=3$ 代入原式验算化简结果：原式 $=\\left(\\dfrac{3}{1}+\\dfrac{5}{-3}\\right)\\div\\dfrac{2}{3}=\\dfrac{4}{3}\\times\\dfrac{3}{2}=2$；化简式 $\\dfrac{2}{3-2}=2$，两边相等，化简正确。",
      "pitfalls": [
        "把 $\\dfrac{a+2}{2a-a^2}$ 分解成 $\\dfrac{a+2}{a(2-a)}$ 后没有提负号变减号，导致通分符号错。",
        "分子 $a^2-(a^2-4)$ 去括号时漏变号写成 $a^2-a^2-4=-4$，会把最终结果错算成 $-\\sqrt{2}$。"
      ],
      "summary": "分式化简求值：先分解分母统一符号，通分合并时注意减号后的括号变号，约到最简后再代入并做分母有理化。"
    },
    "19": {
      "answer": "（1）四边形 $ABCD$ 是菱形；（2）$80$",
      "knowledge": [
        {
          "name": "菱形的判定（对角线法）",
          "content": "对角线互相垂直的平行四边形是菱形。已知平行四边形，只要证出两条对角线互相垂直就能判定它是菱形。"
        },
        {
          "name": "菱形的性质与面积公式",
          "content": "菱形的对角线互相垂直平分，且菱形的面积等于两条对角线乘积的一半，即 $S=\\dfrac{1}{2}AC\\cdot BD$。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "平行四边形的对角线互相平分，连接 $BD$ 交 $AC$ 于点 $O$ 后立即有 $OB=OD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "$BE=DE$",
          "m": "配合 $OB=OD$ 和公共边 $OE$，用 $\\mathrm{SSS}$ 证出 $\\triangle BOE\\cong\\triangle DOE$，从而得 $AC\\perp BD$。",
          "at": [
            [
              1,
              "$BE=DE$"
            ]
          ]
        },
        {
          "q": "$AB=10$，$\\tan\\angle BAC=2$",
          "m": "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\dfrac{OB}{OA}=\\tan\\angle BAO=2$，设 $OA=x$、$OB=2x$ 后用勾股定理求 $x$。",
          "at": [
            [
              2,
              "$\\because\\tan\\angle BAC=2$"
            ],
            [
              2,
              "$AB=10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：四边形 $ABCD$ 是菱形",
          "m": "在平行四边形的基础上证出对角线 $AC\\perp BD$。"
        },
        {
          "goal": true,
          "q": "求四边形 $ABCD$ 的面积",
          "m": "求出两条对角线 $AC$ 和 $BD$ 的长，用 $\\dfrac{1}{2}AC\\cdot BD$ 算面积。"
        }
      ],
      "idea": "第（1）问连接对角线 $BD$ 交 $AC$ 于点 $O$，用 $\\mathrm{SSS}$ 证 $\\triangle BOE\\cong\\triangle DOE$ 得 $AC\\perp BD$，从而证得菱形。第（2）问在 $\\mathrm{Rt}\\triangle AOB$ 中按正切比设 $OA=x$、$OB=2x$，用勾股定理求 $x$ 后算面积。",
      "steps": [
        {
          "title": "（1）连接 $BD$，证 $AC\\perp BD$ 从而证菱形",
          "work": [
            "连接 $BD$ 交 $AC$ 于点 $O$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore OB=OD$（平行四边形的对角线互相平分）",
            "由题图可知点 $E$ 与点 $O$ 不重合，在 $\\triangle BOE$ 和 $\\triangle DOE$ 中，",
            "$\\begin{cases}OB=OD\\\\BE=DE\\\\OE=OE\\end{cases}$",
            "$\\therefore\\triangle BOE\\cong\\triangle DOE$（$\\mathrm{SSS}$）",
            "$\\therefore\\angle BOE=\\angle DOE$（全等三角形的对应角相等）",
            "$\\because\\angle BOE+\\angle DOE=180^\\circ$（平角为 $180^\\circ$）",
            "$\\therefore\\angle BOE=\\angle DOE=90^\\circ$，即 $AC\\perp BD$",
            "$\\because$ 四边形 $ABCD$ 是平行四边形且 $AC\\perp BD$",
            "$\\therefore$ 四边形 $ABCD$ 是菱形（对角线互相垂直的平行四边形是菱形）"
          ],
          "why": "要证平行四边形是菱形，添出另一条对角线 $BD$ 后，$OB=OD$ 和已知的 $BE=DE$ 正好合在一起构成垂直。"
        },
        {
          "title": "（2）在 $\\mathrm{Rt}\\triangle AOB$ 中求对角线长和面积",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AC\\perp BD$，$AC=2OA$，$BD=2OB$（菱形的对角线互相垂直平分）",
            "在 $\\mathrm{Rt}\\triangle AOB$（图中蓝色区域）中，$\\angle AOB=90^\\circ$",
            "$\\because\\tan\\angle BAC=2$，即 $\\tan\\angle BAO=\\dfrac{OB}{OA}=2$",
            "设 $OA=x$（$x>0$），则 $OB=2x$",
            "由勾股定理，得 $OA^2+OB^2=AB^2$",
            "代入 $AB=10$，得 $x^2+(2x)^2=10^2$",
            "$5x^2=100$（合并同类项）",
            "$x^2=20$（两边同除以 $5$）",
            "$\\therefore x=2\\sqrt{5}$（$x>0$，取正根）",
            "$\\therefore OA=2\\sqrt{5}$，$OB=4\\sqrt{5}$",
            "$\\therefore AC=2OA=4\\sqrt{5}$，$BD=2OB=8\\sqrt{5}$",
            "$\\therefore S_{\\text{菱形}ABCD}=\\dfrac{1}{2}AC\\cdot BD=\\dfrac{1}{2}\\times4\\sqrt{5}\\times8\\sqrt{5}=80$"
          ],
          "why": "知道直角三角形斜边 $AB$ 和两条直角边的比，设一份为 $x$ 再列勾股方程最清晰。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore S_{\\text{菱形}ABCD}=\\dfrac{1}{2}AC\\cdot BD=\\dfrac{1}{2}\\times4\\sqrt{5}\\times8\\sqrt{5}=80$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 256.45\"><polygon points=\"159.81,52.62 198.09,129.18 44.97,205.74\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"159.81,52.62 44.97,205.74 236.37,205.74 351.2,52.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"159.81\" y1=\"52.62\" x2=\"236.37\" y2=\"205.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.97\" y1=\"205.74\" x2=\"217.23\" y2=\"167.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"351.2\" y1=\"52.62\" x2=\"217.23\" y2=\"167.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.97\" y1=\"205.74\" x2=\"351.2\" y2=\"52.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"193.61,120.24 184.67,124.71 189.14,133.65\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"123.76\" y1=\"171.93\" x2=\"119.29\" y2=\"162.99\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"272.41\" y1=\"86.43\" x2=\"276.88\" y2=\"95.38\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"159.81\" cy=\"52.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"149.81\" y=\"44.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"44.97\" cy=\"205.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"28.97\" y=\"217.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"236.37\" cy=\"205.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"240.37\" y=\"221.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"351.2\" cy=\"52.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.2\" y=\"46.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"217.23\" cy=\"167.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"224.23\" y=\"175.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"198.09\" cy=\"129.18\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"175.09\" y=\"122.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">O</text></svg>",
          "caption": "连接对角线 $BD$ 交 $AC$ 于点 $O$，证 $AC\\perp BD$ 并在 $\\mathrm{Rt}\\triangle AOB$ 中求对角线长",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助对角线 $BD$ 与垂足 $O$（$AC\\perp BD$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "平行四边形对角线互相平分得 $OB=OD$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "第（2）问解直角三角形用的 $\\mathrm{Rt}\\triangle AOB$"
            }
          ]
        }
      ],
      "check": "也可直接用 $x^2=20$ 算面积：$S_{\\text{菱形}ABCD}=4S_{\\triangle AOB}=4\\times\\dfrac{1}{2}\\cdot x\\cdot 2x=4x^2=4\\times20=80$，不需要开根号结果一样。",
      "pitfalls": [
        "把 $\\tan\\angle BAO=2$ 看成 $\\dfrac{OA}{OB}=2$，虽然这里算出来的菱形面积凑巧相同，但步骤中的三角函数定义是错的（$\\angle BAO$ 的对边是 $OB$，邻边是 $OA$）。",
        "算菱形面积时忘了乘 $\\dfrac{1}{2}$，错算成 $160$；或忘了把 $OA$、$OB$ 乘 $2$ 变成整条对角线，错算成 $20$。"
      ],
      "summary": "平行四边形证菱形：连接对角线证垂直；求菱形面积：在两条对角线分出的直角三角形里求出半条对角线，再用 $S=\\dfrac{1}{2}AC\\cdot BD$。"
    },
    "20": {
      "answer": "（1）补全统计图见图解（$7$ 分 $3$ 人，$8$ 分 $14$ 人），$a=8$，$b=8.55$，$c=87.5\\%$；（2）$1050$ 人；（3）第二次测试的平均数、中位数和合格率都比第一次大幅提高，说明本次专项安全教育活动效果显著",
      "knowledge": [
        {
          "name": "平均数、众数与合格率",
          "content": "加权平均数等于所有数据总和除以总人数；众数是一组数据中出现次数最多的数；合格率等于合格人数除以总人数再乘 $100\\%$。"
        },
        {
          "name": "用样本估计总体",
          "content": "总体中达到合格水平的估计人数等于总体总人数乘样本合格率。"
        }
      ],
      "keys": [
        {
          "q": "随机抽取了 $40$ 名学生",
          "m": "两次测试的样本总人数都是 $40$ 人，算人数、平均数、合格率都要用 $40$。",
          "at": [
            [
              1,
              "总人数是 $40$ 人"
            ],
            [
              2,
              "第二次测试平均数 $b=\\dfrac{6\\times2+7\\times3+8\\times14+9\\times13+10\\times8}{40}$"
            ]
          ]
        },
        {
          "q": "设定 $8$ 分及以上为合格",
          "m": "第二次测试中，合格人数包含 $8$ 分、$9$ 分、$10$ 分三个分数段的人数之和。",
          "at": [
            [
              2,
              "合格人数为 $8$ 分、$9$ 分、$10$ 分人数之和"
            ]
          ]
        },
        {
          "q": "第一次测试各分数人数：$2$ 分 $4$ 人，$5$ 分 $6$ 人，$6$ 分 $8$ 人，$7$ 分 $8$ 人，$8$ 分 $12$ 人，$9$ 分 $2$ 人",
          "src": "表 1",
          "m": "出现次数最多的分数是 $8$ 分（$12$ 人），这就是第一次的众数 $a$。",
          "at": [
            [
              2,
              "由表 $1$ 可知，第一次测试中 $8$ 分出现 $12$ 次，次数最多"
            ]
          ]
        },
        {
          "q": "第二次测试中 $8$ 分占 $35\\%$；$6$ 分 $2$ 人、$9$ 分 $13$ 人、$10$ 分 $8$ 人",
          "src": "图 1 和图 2",
          "m": "先用 $40\\times35\\%$ 算出 $8$ 分人数，再用总数 $40$ 减去其余四组算出 $7$ 分人数。",
          "at": [
            [
              1,
              "得 $8$ 分的人数为 $40\\times35\\%=14$（人）"
            ],
            [
              1,
              "得 $7$ 分的人数为 $40-2-14-13-8=3$（人）"
            ]
          ]
        },
        {
          "q": "全校学生以 $1200$ 人计算",
          "m": "用 $1200$ 乘第二次测试的合格率 $c$，估计全校合格人数。",
          "at": [
            [
              3,
              "$1200\\times87.5\\%=1050$（人）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "将图 $2$ 中的统计图补充完整，并直接写出 $a$，$b$，$c$ 的值",
          "m": "补画出 $7$ 分和 $8$ 分两个条形，并算出 $a$，$b$，$c$。"
        }
      ],
      "idea": "第（1）问先结合图 $1$ 的百分比和图 $2$ 的已知人数算出 $8$ 分和 $7$ 分人数补全条形图，再分别由表 $1$ 和补全后的数据算出 $a$，$b$，$c$；第（2）问用总人数乘合格率；第（3）问对照表 $2$ 里的平均数、中位数、合格率逐项比较。",
      "steps": [
        {
          "title": "（1）算出缺失两组人数，补全图 $2$",
          "work": [
            "第二次测试抽查的总人数是 $40$ 人",
            "由图 $1$ 知得 $8$ 分的占 $35\\%$，$\\therefore$ 得 $8$ 分的人数为 $40\\times35\\%=14$（人）",
            "由图 $2$ 知得 $6$ 分、$9$ 分、$10$ 分的人数分别为 $2$ 人、$13$ 人、$8$ 人",
            "$\\therefore$ 得 $7$ 分的人数为 $40-2-14-13-8=3$（人）",
            "在图 $2$ 中补画出 $7$ 分（高 $3$）和 $8$ 分（高 $14$）两条条形（图中红色条形）"
          ],
          "why": "扇形图给了 $8$ 分所占的百分比，正好填补条形图里缺的两个数中的一个，剩下的 $7$ 分人数用总人数 $40$ 相减即可。"
        },
        {
          "title": "（1）求 $a$，$b$，$c$ 的值",
          "work": [
            "由表 $1$ 可知，第一次测试中 $8$ 分出现 $12$ 次，次数最多，$\\therefore$ 众数 $a=8$",
            "第二次测试平均数 $b=\\dfrac{6\\times2+7\\times3+8\\times14+9\\times13+10\\times8}{40}$",
            "$=\\dfrac{12+21+112+117+80}{40}=\\dfrac{342}{40}=8.55$",
            "第二次测试的合格人数为 $8$ 分、$9$ 分、$10$ 分人数之和：$14+13+8=35$（人）",
            "$\\therefore$ 合格率 $c=\\dfrac{35}{40}\\times100\\%=87.5\\%$"
          ],
          "why": "算加权平均数时必须用每个分数乘对应人数再求和，不能把五个分数直接加起来除以 $5$。"
        },
        {
          "title": "（2）估计全校合格人数",
          "work": [
            "$1200\\times87.5\\%=1050$（人）",
            "答：估计专项安全教育活动后全校达到合格水平的学生有 $1050$ 人"
          ],
          "why": "用样本的合格率估计全校总体的合格率。"
        },
        {
          "title": "（3）从多角度分析活动效果",
          "work": [
            "从平均数看：活动后平均分由 $6.4$ 分提高到 $8.55$ 分，整体水平明显上升",
            "从中位数看：活动后中位数由 $7$ 分提高到 $9$ 分，说明一半以上学生的成绩达到了 $9$ 分及以上",
            "从合格率看：活动后合格率由 $35\\%$ 大幅提高到 $87.5\\%$，说明绝大多数学生掌握了安全知识",
            "综合以上三个角度，本次专项安全教育活动效果显著"
          ],
          "why": "题目要求“从多角度分析”，对照表 $2$ 里平均数、中位数、合格率三个指标分别写出具体数值变化最有说服力。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "综合以上三个角度，本次专项安全教育活动效果显著"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 250\"><line x1=\"48\" y1=\"188\" x2=\"368\" y2=\"188\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"192\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><line x1=\"48\" y1=\"166\" x2=\"368\" y2=\"166\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"170\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><line x1=\"48\" y1=\"144\" x2=\"368\" y2=\"144\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"148\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><line x1=\"48\" y1=\"122\" x2=\"368\" y2=\"122\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"126\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><line x1=\"48\" y1=\"100\" x2=\"368\" y2=\"100\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"104\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><line x1=\"48\" y1=\"78\" x2=\"368\" y2=\"78\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"82\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text><line x1=\"48\" y1=\"56\" x2=\"368\" y2=\"56\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"60\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">14</text><line x1=\"48\" y1=\"34\" x2=\"368\" y2=\"34\" stroke=\"#1f2937\" stroke-opacity=\"0.2\" stroke-width=\"0.9\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"38\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">16</text><text x=\"40\" y=\"214\" text-anchor=\"end\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">0</text><line x1=\"48\" y1=\"210\" x2=\"382\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"48\" y1=\"210\" x2=\"48\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M382,210 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M48,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><text x=\"56\" y=\"24\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">人数/人</text><text x=\"378\" y=\"240\" text-anchor=\"end\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">分数/分</text><rect x=\"77\" y=\"188\" width=\"34\" height=\"22\" fill=\"#1f2937\" fill-opacity=\"0.14\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"94\" y=\"182\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"94\" y=\"228\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><rect x=\"137\" y=\"177\" width=\"34\" height=\"33\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"154\" y=\"171\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">3</text><text x=\"154\" y=\"228\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">7</text><rect x=\"197\" y=\"56\" width=\"34\" height=\"154\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"214\" y=\"50\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">14</text><text x=\"214\" y=\"228\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">8</text><rect x=\"257\" y=\"67\" width=\"34\" height=\"143\" fill=\"#1f2937\" fill-opacity=\"0.14\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"274\" y=\"61\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">13</text><text x=\"274\" y=\"228\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">9</text><rect x=\"317\" y=\"122\" width=\"34\" height=\"88\" fill=\"#1f2937\" fill-opacity=\"0.14\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"334\" y=\"116\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">8</text><text x=\"334\" y=\"228\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">10</text></svg>",
          "caption": "第（1）问补全后的第二次测试成绩条形统计图",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "补全的两个条形：$7$ 分（$3$ 人）和 $8$ 分（$14$ 人）"
            }
          ]
        }
      ],
      "check": "核对第二次测试的中位数是否与表 $2$ 一致：总人数 $40$ 人，按分数从小到大排，第 $20$、$21$ 名都是 $9$ 分（$2+3+14=19$，第 $20$ 至 $32$ 名都是 $9$ 分），中位数确实是 $9$ 分；众数是 $8$ 分（$14>13$），与表 $2$ 完全一致。",
      "pitfalls": [
        "求众数 $a$ 时错写成最多的次数 $12$，而不是对应的分数 $8$。",
        "求合格率 $c$ 时漏把 $8$ 分算进合格人数（“$8$ 分及以上”包含 $8$ 分），会错算成 $52.5\\%$。"
      ],
      "summary": "扇形图与条形图综合：先用总人数和已知百分比补齐缺失人数，再算加权平均数与合格率；多角度评价时对照表格逐一引用具体数据。"
    },
    "21": {
      "answer": "该风力发电机塔杆 $PD$ 的高度约为 $32$ 米",
      "knowledge": [
        {
          "name": "仰角、俯角与坡角",
          "content": "仰角是视线在水平线上方与水平线的夹角；俯角是视线在水平线下方与水平线的夹角；坡角是斜坡与水平面的夹角。水平线互相平行，可用内错角把俯角转移到直角三角形里。"
        },
        {
          "name": "解直角三角形（设未知数列方程）",
          "content": "当多个直角三角形共用公共边或彼此长度有和差关系时，设要求的高度为 $x$，用含 $x$ 的式子表示各直角边，再代入正切值列方程求解。"
        }
      ],
      "keys": [
        {
          "q": "坡角为 $30^\\circ$",
          "m": "在 $\\mathrm{Rt}\\triangle CDE$ 中，$\\angle DCE=30^\\circ$，坡高 $DE$ 等于斜坡长 $CD$ 的一半。",
          "at": [
            [
              1,
              "在 $\\mathrm{Rt}\\triangle CDE$（图中橙色区域）中，$\\angle DCE=30^\\circ$"
            ]
          ]
        },
        {
          "q": "斜坡 $CD$ 长 $16$ 米",
          "m": "代入 $CD=16$，立即算出 $DE=8$ 米。",
          "at": [
            [
              1,
              "$\\therefore DE=CD\\cdot\\sin 30^\\circ=16\\times\\dfrac{1}{2}=8$"
            ]
          ]
        },
        {
          "q": "在地面点 $A$ 处测得风力发电机塔杆顶端 $P$ 点的仰角为 $45^\\circ$",
          "m": "$\\triangle PAE$ 是等腰直角三角形，所以水平距离 $AE$ 等于总高度 $PE$。",
          "at": [
            [
              2,
              "$\\because\\angle PAE=45^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $A$ 的正上方 $53$ 米的点 $B$ 处测得 $P$ 点的俯角为 $18^\\circ$",
          "m": "$AB=53$ 米，俯角 $\\angle GBP=18^\\circ$ 由平行线转成 $\\angle BPF=18^\\circ$，用来在 $\\mathrm{Rt}\\triangle BFP$ 里列正切方程。",
          "at": [
            [
              2,
              "$\\therefore BF=AB-AF=53-(x+8)=45-x$"
            ],
            [
              3,
              "$\\because BG\\parallel PF$，$\\therefore\\angle BPF=\\angle GBP=18^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\tan 18^\\circ\\approx 0.325$",
          "m": "在 $\\mathrm{Rt}\\triangle BFP$ 中用 $\\tan 18^\\circ=\\dfrac{BF}{PF}$ 列方程，正好用到这个参考数据。",
          "at": [
            [
              3,
              "$\\therefore\\dfrac{45-x}{x+8}\\approx0.325$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求该风力发电机塔杆 $PD$ 的高度",
          "m": "设 $PD=x$ 米，解方程求出 $x$ 并作答。"
        }
      ],
      "idea": "过点 $P$ 作 $PF\\perp AB$ 于点 $F$，延长 $PD$ 交地面 $AC$ 的延长线于点 $E$，造出矩形 $AFPE$ 和三个直角三角形。先在 $\\mathrm{Rt}\\triangle CDE$ 中求 $DE=8$ 米，再设 $PD=x$ 米，利用 $45^\\circ$ 角表示出 $PF$ 和 $BF$，最后在 $\\mathrm{Rt}\\triangle BFP$ 中用 $\\tan 18^\\circ$ 列方程。",
      "steps": [
        {
          "title": "作水平和竖直辅助线，先求坡高 $DE$",
          "work": [
            "过点 $P$ 作 $PF\\perp AB$ 于点 $F$，延长 $PD$ 交 $AC$ 的延长线于点 $E$（图中红色虚线）",
            "由题意知，$AB\\perp AE$，$PE\\perp AE$，$PF\\perp AB$",
            "$\\therefore\\angle FAE=\\angle AEP=\\angle AFP=90^\\circ$",
            "$\\therefore$ 四边形 $AFPE$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore PF=AE$，$AF=PE$（矩形的对边相等）",
            "在 $\\mathrm{Rt}\\triangle CDE$（图中橙色区域）中，$\\angle DCE=30^\\circ$，$CD=16$ 米",
            "$\\therefore DE=CD\\cdot\\sin 30^\\circ=16\\times\\dfrac{1}{2}=8$（米）（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）"
          ],
          "why": "塔杆 $PD$ 建在斜坡上，延长 $PD$ 到地面才能把坡高 $DE$ 和地面仰角 $45^\\circ$ 放进直角三角形里。"
        },
        {
          "title": "设 $PD=x$ 米，用 $x$ 表示 $PF$ 和 $BF$",
          "work": [
            "设塔杆 $PD=x$ 米，则 $PE=PD+DE=(x+8)$ 米",
            "在 $\\mathrm{Rt}\\triangle PAE$ 中，$\\angle PEA=90^\\circ$，$\\because\\angle PAE=45^\\circ$",
            "$\\therefore\\angle APE=90^\\circ-45^\\circ=45^\\circ=\\angle PAE$（直角三角形的两个锐角互余）",
            "$\\therefore AE=PE=(x+8)$ 米（等角对等边）",
            "$\\therefore PF=AE=(x+8)$ 米，$AF=PE=(x+8)$ 米（矩形对边相等）",
            "$\\therefore BF=AB-AF=53-(x+8)=45-x$（米）"
          ],
          "why": "$45^\\circ$ 仰角把竖直高度 $PE$ 直接变成了水平距离 $AE$，从而把 $\\mathrm{Rt}\\triangle BFP$ 的两条直角边都用同一个字母 $x$ 表示出来。"
        },
        {
          "title": "在 $\\mathrm{Rt}\\triangle BFP$ 中列方程求 $x$",
          "work": [
            "$BG$ 与 $PF$ 均为水平线（均垂直于 $AB$），故 $BG\\parallel PF$",
            "$\\because BG\\parallel PF$，$\\therefore\\angle BPF=\\angle GBP=18^\\circ$（两直线平行，内错角相等）",
            "在 $\\mathrm{Rt}\\triangle BFP$（图中蓝色区域）中，$\\angle BFP=90^\\circ$，$\\tan\\angle BPF=\\dfrac{BF}{PF}$",
            "$\\therefore\\dfrac{45-x}{x+8}\\approx0.325$（代入 $BF=45-x$，$PF=x+8$，$\\tan 18^\\circ\\approx0.325$）",
            "$45-x\\approx0.325(x+8)$（两边同乘 $x+8$）",
            "$45-x\\approx0.325x+2.6$（去括号，$0.325\\times8=2.6$）",
            "$1.325x\\approx42.4$（移项、合并同类项）",
            "$x\\approx42.4\\div1.325=32$",
            "答：该风力发电机塔杆 $PD$ 的高度约为 $32$ 米"
          ],
          "why": "直角三角形 $BFP$ 已知锐角 $18^\\circ$ 和两条直角边的含 $x$ 表达式，用正切建立方程就能解出 $x$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$x\\approx42.4\\div1.325=32$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 461.37\"><polygon points=\"228.4,400.84 317.37,349.47 317.37,400.84\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60.53,60.53 60.53,144 317.37,144\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"34.84\" y1=\"400.84\" x2=\"362.32\" y2=\"400.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.53\" y1=\"400.84\" x2=\"60.53\" y2=\"60.53\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.53\" y1=\"400.84\" x2=\"317.37\" y2=\"144\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.53\" y1=\"60.53\" x2=\"317.37\" y2=\"144\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.37\" y1=\"144\" x2=\"317.37\" y2=\"349.47\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.4\" y1=\"400.84\" x2=\"362.32\" y2=\"323.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.53\" y1=\"60.53\" x2=\"349.47\" y2=\"60.53\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.37\" y1=\"144\" x2=\"60.53\" y2=\"144\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.37\" y1=\"349.47\" x2=\"317.37\" y2=\"400.84\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.53,135 69.53,135 69.53,144\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"317.37,391.84 308.37,391.84 308.37,400.84\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M76.08,385.29 A22,22 0 0,1 82.53,400.84\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M247.45,389.84 A22,22 0 0,1 250.4,400.84\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M86.53,60.53 A26,26 0 0,1 85.25,68.56\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M291.37,144 A26,26 0 0,1 292.64,135.96\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"60.53\" cy=\"400.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.53\" y=\"418.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.53\" cy=\"60.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.53\" y=\"64.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"228.4\" cy=\"400.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.4\" y=\"418.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"317.37\" cy=\"349.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.37\" y=\"343.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"317.37\" cy=\"144\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"324.37\" y=\"146\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"317.37\" cy=\"400.84\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"313.37\" y=\"418.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"60.53\" cy=\"144\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"44.53\" y=\"149\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"353.47\" y=\"64.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"108.68\" y=\"386.72\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">45°</text><text x=\"269.85\" y=\"391.85\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#f59e0b\">30°</text><text x=\"150.42\" y=\"77.22\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">18°</text></svg>",
          "caption": "过点 $P$ 作 $PF\\perp AB$ 并延长 $PD$ 交地面于点 $E$，构造矩形 $AFPE$ 与三个直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线 $PF$ 与延长线 $DE$（四边形 $AFPE$ 是矩形）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle CDE$（求得 $DE=8$ 米）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "仰角 $\\angle PAE=45^\\circ$（得 $AE=PE$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "含 $18^\\circ$ 角的 $\\mathrm{Rt}\\triangle BFP$（列方程求塔杆高）"
            }
          ]
        }
      ],
      "check": "把 $x=32$ 代回验证：$PE=32+8=40$ 米，$PF=40$ 米，$BF=53-40=13$ 米，$\\dfrac{BF}{PF}=\\dfrac{13}{40}=0.325=\\tan 18^\\circ$，完全符合。",
      "pitfalls": [
        "直接设 $PE=x$ 求出 $40$ 米后忘记减去坡高 $DE=8$ 米，错把 $40$ 米当成塔杆高度。",
        "把俯角 $18^\\circ$ 错标成 $\\angle PBF$（光线与竖直线 $AB$ 的夹角），会导致把正切比写反。"
      ],
      "summary": "斜坡加高低两点测高题：把斜线段和俯仰角全部放进横平竖直的矩形与直角三角形中，利用 $45^\\circ$ 转化水平距离，再用正切列方程。"
    },
    "22": {
      "answer": "（1）反比例函数表达式为 $y=-\\dfrac{12}{x}$，一次函数表达式为 $y=-\\dfrac{3}{2}x+3$；（2）$9$；（3）$x<-2$ 或 $0<x<4$",
      "knowledge": [
        {
          "name": "待定系数法求函数表达式",
          "content": "把已知交点坐标代入反比例函数 $y=\\dfrac{k}{x}$ 求出 $k$，再求出另一个交点坐标，把两个交点代入一次函数 $y=ax+b$ 解二元一次方程组求 $a$，$b$。"
        },
        {
          "name": "分割法求坐标系中三角形的面积",
          "content": "三角形的边都不在坐标轴上时，用坐标轴（如 $y$ 轴上的线段 $OC$）把三角形分成左右两块，两块共用底边 $OC$，高分别是两个顶点横坐标的绝对值。"
        },
        {
          "name": "利用函数图象解不等式",
          "content": "求 $\\dfrac{k}{x}<ax+b$ 的解集，就是找出反比例函数图象位于一次函数图象下方时对应的自变量 $x$ 的取值范围，注意反比例函数在 $x=0$ 处断开，要以交点横坐标和 $y$ 轴为界分区间读图。"
        }
      ],
      "keys": [
        {
          "q": "$A(-m, 3m)$，$B(4, -3)$",
          "m": "点 $B(4,-3)$ 坐标完整，先代入点 $B$ 求 $k$，再代入点 $A$ 求 $m$ 和一次函数。",
          "at": [
            [
              1,
              "把 $B(4,-3)$ 代入 $y=\\dfrac{k}{x}$"
            ],
            [
              1,
              "把 $A(-m,3m)$ 代入 $y=-\\dfrac{12}{x}$"
            ]
          ]
        },
        {
          "q": "点 $A$ 在第二象限",
          "src": "题图",
          "m": "第二象限横坐标为负、纵坐标为正，即 $-m<0$ 且 $3m>0$，所以 $m>0$，据此舍去负根 $m=-2$。",
          "at": [
            [
              1,
              "$\\because$ 由题图知点 $A(-m,3m)$ 在第二象限"
            ]
          ]
        },
        {
          "q": "与 $y$ 轴交于点 $C$",
          "m": "令 $x=0$ 求出点 $C$ 坐标，用线段 $OC$ 把 $\\triangle AOB$ 分成 $\\triangle AOC$ 和 $\\triangle BOC$。",
          "at": [
            [
              2,
              "令 $x=0$，得 $y=3$，$\\therefore C(0,3)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\triangle AOB$ 的面积",
          "m": "把 $\\triangle AOC$ 和 $\\triangle BOC$ 的面积相加。"
        },
        {
          "goal": true,
          "q": "不等式 $\\frac{k}{x}<ax+b$ 的解集",
          "m": "看图中反比例函数图象在直线下方时的 $x$ 取值范围。"
        }
      ],
      "idea": "第（1）问先代入点 $B$ 求 $k$，再代入点 $A$ 求 $m$ 确定点 $A$ 坐标，最后求一次函数；第（2）问求点 $C$ 坐标，把 $\\triangle AOB$ 按 $y$ 轴分割成左右两个三角形求面积；第（3）问过 $A$，$B$ 作竖直分界线，分四段读出双曲线在直线下方的区间。",
      "steps": [
        {
          "title": "（1）求反比例函数和一次函数的表达式",
          "work": [
            "把 $B(4,-3)$ 代入 $y=\\dfrac{k}{x}$，得 $-3=\\dfrac{k}{4}$，解得 $k=-12$",
            "$\\therefore$ 反比例函数的表达式为 $y=-\\dfrac{12}{x}$",
            "把 $A(-m,3m)$ 代入 $y=-\\dfrac{12}{x}$，得 $3m=\\dfrac{-12}{-m}$，即 $3m^2=12$",
            "$m^2=4$，解得 $m=2$ 或 $m=-2$",
            "$\\because$ 由题图知点 $A(-m,3m)$ 在第二象限，$\\therefore -m<0$，$3m>0$，即 $m>0$",
            "$\\therefore m=2$（舍去 $m=-2$），点 $A$ 的坐标为 $(-2,6)$",
            "把 $A(-2,6)$，$B(4,-3)$ 分别代入 $y=ax+b$，得 $\\begin{cases}-2a+b=6\\\\4a+b=-3\\end{cases}$",
            "两式相减得 $6a=-9$，解得 $a=-\\dfrac{3}{2}$",
            "把 $a=-\\dfrac{3}{2}$ 代入 $-2a+b=6$，得 $3+b=6$，解得 $b=3$",
            "$\\therefore$ 一次函数的表达式为 $y=-\\dfrac{3}{2}x+3$"
          ],
          "why": "点 $B$ 没有任何未知字母，是突破口；求出 $k$ 以后点 $A$ 的 $m$ 才能求出来。"
        },
        {
          "title": "（2）分割求 $\\triangle AOB$ 的面积",
          "work": [
            "在 $y=-\\dfrac{3}{2}x+3$ 中，令 $x=0$，得 $y=3$，$\\therefore C(0,3)$，$OC=3$（图中绿色线段）",
            "点 $A(-2,6)$ 到 $y$ 轴的距离为 $|{-2}|=2$，点 $B(4,-3)$ 到 $y$ 轴的距离为 $|4|=4$",
            "$S_{\\triangle AOC}=\\dfrac{1}{2}\\times OC\\times|x_A|=\\dfrac{1}{2}\\times3\\times2=3$",
            "$S_{\\triangle BOC}=\\dfrac{1}{2}\\times OC\\times|x_B|=\\dfrac{1}{2}\\times3\\times4=6$",
            "$\\therefore S_{\\triangle AOB}=S_{\\triangle AOC}+S_{\\triangle BOC}=3+6=9$"
          ],
          "why": "$OC$ 在 $y$ 轴上，长度直接由点 $C$ 纵坐标读出，左右两块的高就是 $A$，$B$ 两点横坐标的绝对值。"
        },
        {
          "title": "（3）看图写不等式 $\\dfrac{k}{x}<ax+b$ 的解集",
          "work": [
            "过交点 $A(-2,6)$ 和 $B(4,-3)$ 作 $x$ 轴的垂线 $x=-2$ 和 $x=4$（图中红色虚线），加上 $y$ 轴（$x=0$），把 $x$ 轴分成四段：",
            "当 $x<-2$ 时，反比例函数图象在一次函数图象下方，满足 $\\dfrac{k}{x}<ax+b$",
            "当 $-2<x<0$ 时，反比例函数图象在一次函数图象上方，不满足",
            "当 $0<x<4$ 时，反比例函数图象在一次函数图象下方，满足 $\\dfrac{k}{x}<ax+b$",
            "当 $x>4$ 时，反比例函数图象在一次函数图象上方，不满足",
            "$\\therefore$ 不等式 $\\dfrac{k}{x}<ax+b$ 的解集为 $x<-2$ 或 $0<x<4$（图中 $x$ 轴上蓝色线段）"
          ],
          "why": "反比例函数在 $x=0$ 处没有意义，必须以 $x=-2$、$x=0$、$x=4$ 三条竖线为界，把左右两支分别和直线比高低。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 不等式 $\\dfrac{k}{x}<ax+b$ 的解集为 $x<-2$ 或 $0<x<4$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 394.75\"><polygon points=\"144.84,66.03 197.37,223.64 302.45,302.45\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"223.64\" x2=\"376\" y2=\"223.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"197.37\" y1=\"370.75\" x2=\"197.37\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,223.64 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M197.37,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"31.88,173.61 32.64,173.37 33.41,173.14 34.17,172.9 34.93,172.67 35.7,172.42 36.46,172.18 37.22,171.94 37.99,171.69 38.75,171.44 39.51,171.19 40.28,170.93 41.04,170.67 41.81,170.41 42.57,170.15 43.33,169.89 44.1,169.62 44.86,169.35 45.62,169.08 46.39,168.8 47.15,168.52 47.91,168.24 48.68,167.95 49.44,167.67 50.2,167.38 50.97,167.08 51.73,166.79 52.49,166.49 53.26,166.18 54.02,165.88 54.78,165.57 55.55,165.26 56.31,164.94 57.07,164.62 57.84,164.3 58.6,163.97 59.36,163.64 60.13,163.31 60.89,162.97 61.65,162.63 62.42,162.28 63.18,161.94 63.94,161.58 64.71,161.23 65.47,160.86 66.24,160.5 67,160.13 67.76,159.75 68.53,159.38 69.29,158.99 70.05,158.61 70.82,158.21 71.58,157.82 72.34,157.41 73.11,157.01 73.87,156.6 74.63,156.18 75.4,155.76 76.16,155.33 76.92,154.9 77.69,154.46 78.45,154.01 79.21,153.56 79.98,153.11 80.74,152.65 81.5,152.18 82.27,151.7 83.03,151.22 83.79,150.74 84.56,150.24 85.32,149.74 86.08,149.24 86.85,148.72 87.61,148.2 88.37,147.67 89.14,147.14 89.9,146.59 90.66,146.04 91.43,145.48 92.19,144.92 92.96,144.34 93.72,143.76 94.48,143.16 95.25,142.56 96.01,141.95 96.77,141.33 97.54,140.7 98.3,140.06 99.06,139.41 99.83,138.75 100.59,138.08 101.35,137.4 102.12,136.71 102.88,136.01 103.64,135.3 104.41,134.57 105.17,133.83 105.93,133.08 106.7,132.32 107.46,131.55 108.22,130.76 108.99,129.96 109.75,129.14 110.51,128.31 111.28,127.46 112.04,126.6 112.8,125.73 113.57,124.84 114.33,123.93 115.09,123 115.86,122.06 116.62,121.1 117.39,120.12 118.15,119.12 118.91,118.11 119.68,117.07 120.44,116.01 121.2,114.93 121.97,113.83 122.73,112.71 123.49,111.56 124.26,110.39 125.02,109.2 125.78,107.98 126.55,106.73 127.31,105.46 128.07,104.15 128.84,102.82 129.6,101.46 130.36,100.07 131.13,98.65 131.89,97.19 132.65,95.7 133.42,94.17 134.18,92.61 134.94,91 135.71,89.36 136.47,87.68 137.23,85.95 138,84.18 138.76,82.36 139.52,80.5 140.29,78.59 141.05,76.62 141.81,74.6 142.58,72.52 143.34,70.39 144.11,68.19 144.87,65.93 145.63,63.6 146.4,61.21 147.16,58.74 147.92,56.19 148.69,53.57 149.45,50.86 150.21,48.06 150.98,45.17 151.74,42.19 152.5,39.1 153.27,35.9 154.03,32.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"255.16,366.93 255.87,365.2 256.58,363.51 257.28,361.86 257.99,360.25 258.69,358.68 259.4,357.14 260.11,355.64 260.81,354.17 261.52,352.73 262.22,351.33 262.93,349.95 263.64,348.61 264.34,347.29 265.05,346 265.75,344.74 266.46,343.5 267.17,342.29 267.87,341.1 268.58,339.93 269.28,338.79 269.99,337.67 270.7,336.57 271.4,335.5 272.11,334.44 272.81,333.4 273.52,332.39 274.23,331.39 274.93,330.41 275.64,329.44 276.34,328.5 277.05,327.57 277.76,326.66 278.46,325.76 279.17,324.88 279.87,324.01 280.58,323.16 281.29,322.32 281.99,321.5 282.7,320.69 283.4,319.89 284.11,319.11 284.81,318.34 285.52,317.58 286.23,316.83 286.93,316.1 287.64,315.38 288.34,314.66 289.05,313.96 289.76,313.27 290.46,312.59 291.17,311.92 291.87,311.26 292.58,310.62 293.29,309.97 293.99,309.34 294.7,308.72 295.4,308.11 296.11,307.51 296.82,306.91 297.52,306.32 298.23,305.74 298.93,305.17 299.64,304.61 300.35,304.06 301.05,303.51 301.76,302.97 302.46,302.44 303.17,301.91 303.88,301.39 304.58,300.88 305.29,300.37 305.99,299.87 306.7,299.38 307.41,298.9 308.11,298.42 308.82,297.94 309.52,297.48 310.23,297.01 310.94,296.56 311.64,296.11 312.35,295.66 313.05,295.22 313.76,294.79 314.47,294.36 315.17,293.94 315.88,293.52 316.58,293.1 317.29,292.69 318,292.29 318.7,291.89 319.41,291.5 320.11,291.11 320.82,290.72 321.53,290.34 322.23,289.96 322.94,289.59 323.64,289.22 324.35,288.85 325.06,288.49 325.76,288.14 326.47,287.79 327.17,287.44 327.88,287.09 328.59,286.75 329.29,286.41 330,286.08 330.7,285.75 331.41,285.42 332.11,285.1 332.82,284.78 333.53,284.46 334.23,284.15 334.94,283.83 335.64,283.53 336.35,283.22 337.06,282.92 337.76,282.62 338.47,282.33 339.17,282.04 339.88,281.75 340.59,281.46 341.29,281.18 342,280.9 342.7,280.62 343.41,280.34 344.12,280.07 344.82,279.8 345.53,279.53 346.23,279.27 346.94,279 347.65,278.74 348.35,278.49 349.06,278.23 349.76,277.98 350.47,277.73 351.18,277.48 351.88,277.23 352.59,276.99 353.29,276.75 354,276.51 354.71,276.27 355.41,276.04 356.12,275.8 356.82,275.57 357.53,275.34 358.24,275.12 358.94,274.89 359.65,274.67 360.35,274.45 361.06,274.23 361.77,274.01 362.47,273.8 363.18,273.58 363.88,273.37 364.59,273.16 365.3,272.95 366,272.75 366.71,272.54 367.41,272.34 368.12,272.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"118.57,26.63 119.96,28.72 121.36,30.81 122.75,32.91 124.15,35 125.54,37.09 126.94,39.19 128.34,41.28 129.73,43.37 131.13,45.47 132.52,47.56 133.92,49.65 135.31,51.75 136.71,53.84 138.1,55.93 139.5,58.03 140.9,60.12 142.29,62.21 143.69,64.31 145.08,66.4 146.48,68.49 147.87,70.59 149.27,72.68 150.66,74.77 152.06,76.87 153.46,78.96 154.85,81.05 156.25,83.15 157.64,85.24 159.04,87.33 160.43,89.43 161.83,91.52 163.22,93.61 164.62,95.71 166.01,97.8 167.41,99.89 168.81,101.99 170.2,104.08 171.6,106.17 172.99,108.26 174.39,110.36 175.78,112.45 177.18,114.54 178.57,116.64 179.97,118.73 181.37,120.82 182.76,122.92 184.16,125.01 185.55,127.1 186.95,129.2 188.34,131.29 189.74,133.38 191.13,135.48 192.53,137.57 193.93,139.66 195.32,141.76 196.72,143.85 198.11,145.94 199.51,148.04 200.9,150.13 202.3,152.22 203.69,154.32 205.09,156.41 206.49,158.5 207.88,160.6 209.28,162.69 210.67,164.78 212.07,166.88 213.46,168.97 214.86,171.06 216.25,173.16 217.65,175.25 219.04,177.34 220.44,179.44 221.84,181.53 223.23,183.62 224.63,185.72 226.02,187.81 227.42,189.9 228.81,192 230.21,194.09 231.6,196.18 233,198.28 234.4,200.37 235.79,202.46 237.19,204.56 238.58,206.65 239.98,208.74 241.37,210.84 242.77,212.93 244.16,215.02 245.56,217.12 246.96,219.21 248.35,221.3 249.75,223.4 251.14,225.49 252.54,227.58 253.93,229.68 255.33,231.77 256.72,233.86 258.12,235.96 259.51,238.05 260.91,240.14 262.31,242.24 263.7,244.33 265.1,246.42 266.49,248.51 267.89,250.61 269.28,252.7 270.68,254.79 272.07,256.89 273.47,258.98 274.87,261.07 276.26,263.17 277.66,265.26 279.05,267.35 280.45,269.45 281.84,271.54 283.24,273.63 284.63,275.73 286.03,277.82 287.43,279.91 288.82,282.01 290.22,284.1 291.61,286.19 293.01,288.29 294.4,290.38 295.8,292.47 297.19,294.57 298.59,296.66 299.99,298.75 301.38,300.85 302.78,302.94 304.17,305.03 305.57,307.13 306.96,309.22 308.36,311.31 309.75,313.41 311.15,315.5 312.54,317.59 313.94,319.69 315.34,321.78 316.73,323.87 318.13,325.97 319.52,328.06 320.92,330.15 322.31,332.25 323.71,334.34 325.1,336.43 326.5,338.53 327.9,340.62 329.29,342.71 330.69,344.81 332.08,346.9 333.48,348.99 334.87,351.09 336.27,353.18 337.66,355.27 339.06,357.37 340.46,359.46 341.85,361.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.37\" y1=\"223.64\" x2=\"144.84\" y2=\"66.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.37\" y1=\"223.64\" x2=\"302.45\" y2=\"302.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.37\" y1=\"223.64\" x2=\"197.37\" y2=\"144.84\" stroke=\"#16a34a\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"144.84\" y1=\"223.64\" x2=\"144.84\" y2=\"66.03\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"302.45\" y1=\"223.64\" x2=\"302.45\" y2=\"302.45\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"31.88\" y1=\"223.64\" x2=\"144.84\" y2=\"223.64\" stroke=\"#2563eb\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.37\" y1=\"223.64\" x2=\"302.45\" y2=\"223.64\" stroke=\"#2563eb\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"241.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"205.37\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"183.37\" y=\"239.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"144.84\" cy=\"223.64\" r=\"3.4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"197.37\" cy=\"223.64\" r=\"3.4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"302.45\" cy=\"223.64\" r=\"3.4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"144.84\" cy=\"66.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"127.84\" y=\"68.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"302.45\" cy=\"302.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"315\" y=\"314\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"197.37\" cy=\"144.84\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"204.37\" y=\"142.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">C</text><text x=\"136.84\" y=\"241.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-2</text><text x=\"299.45\" y=\"215.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text></svg>",
          "caption": "用 $OC$ 分割求 $\\triangle AOB$ 面积，并由交点横坐标 $-2$，$4$ 读出不等式的解集",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle AOB$（分成 $\\triangle AOC$ 与 $\\triangle BOC$）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "公共底边 $OC=3$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "交点 $A$，$B$ 的竖直分界线 $x=-2$ 与 $x=4$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "反比例函数图象在一次函数下方的解集：$x<-2$ 或 $0<x<4$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问直接用点 $A$ 的横坐标 $-2$ 代替高，算成 $4+(-2)=2$，把面积错算成 $3$；距离必须取绝对值 $|{-2}|=2$。",
        "第（3）问忘记 $y$ 轴的分界，漏写 $x>0$ 直接把 $0<x<4$ 错写成 $x<4$，或者用“且”代替“或”。"
      ],
      "summary": "一次函数与反比例函数综合：先用完整已知点求 $k$，再用 $y$ 轴交点分割求面积，解不等式时一定用交点横坐标和 $y$ 轴三条竖线划分区间。"
    },
    "23": {
      "answer": "（1）当矩形花园平行于墙的长为 $60$ 米、垂直于墙的宽为 $20$ 米时面积最大，最大面积为 $1200$ 平方米；（2）最多可以购买 $1400$ 株牡丹",
      "knowledge": [
        {
          "name": "用二次函数求面积最大值",
          "content": "把矩形面积表示为单变量二次函数 $S=a(w-h)^2+k$；当 $a<0$ 且 $w=h$ 在实际取值范围内时，$w=h$ 时 $S$ 取最大值 $k$。"
        },
        {
          "name": "一元一次不等式解费用最值问题",
          "content": "根据“两种商品总费用 $\\le$ 预算”列一元一次不等式，求出所求数量的上限。"
        }
      ],
      "keys": [
        {
          "q": "一面靠墙（墙足够长）",
          "m": "靠墙的那一边不需要篱笆，且平行于墙的长度没有上限限制（只要大于 $0$）。",
          "at": [
            [
              1,
              "设矩形花园垂直于墙的宽为 $w$ 米（$0<w<40$），则平行于墙的长为 $(120-3w)$ 米"
            ]
          ]
        },
        {
          "q": "用一道篱笆把花园分为 $A$，$B$ 两块",
          "m": "结合题图，垂直于墙的方向共有 $3$ 道篱笆（左右两边加中间分隔的一道），平行于墙的有 $1$ 道篱笆。",
          "at": [
            [
              1,
              "则平行于墙的长为 $(120-3w)$ 米"
            ]
          ]
        },
        {
          "q": "已定购篱笆 $120$ 米",
          "m": "$3\\times\\text{宽}+\\text{长}=120$，用宽就能表示出长。",
          "at": [
            [
              1,
              "则平行于墙的长为 $(120-3w)$ 米"
            ]
          ]
        },
        {
          "q": "每平方米种植 $2$ 株，知牡丹每株售价 $25$ 元，芍药每株售价 $15$ 元",
          "m": "总面积 $1200$ 平方米共种 $2400$ 株；设购买牡丹 $x$ 株，则芍药为 $(2400-x)$ 株。",
          "at": [
            [
              2,
              "花园共种植花卉 $1200\\times2=2400$（株）"
            ],
            [
              2,
              "$25x+15(2400-x)\\le50000$"
            ]
          ]
        },
        {
          "q": "不超过 $5$ 万元",
          "m": "“不超过”就是 $\\le$，注意单位换算：$5$ 万元 $=50000$ 元。",
          "at": [
            [
              2,
              "$25x+15(2400-x)\\le50000$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求最多可以购买多少株牡丹",
          "m": "解不等式求出牡丹株数 $x$ 的最大值。"
        }
      ],
      "idea": "第（1）问看图数清垂直于墙有 $3$ 道篱笆，设宽为 $w$ 米写出面积 $S$ 关于 $w$ 的二次函数并配方求最大值；第（2）问先算出总株数 $2400$ 株，设牡丹 $x$ 株，按总费用不超过 $50000$ 元列不等式求解。",
      "steps": [
        {
          "title": "（1）建立面积关于宽的二次函数并配方求最大值",
          "work": [
            "由题图可知，垂直于墙的篱笆共有 $3$ 道，平行于墙的篱笆有 $1$ 道",
            "设矩形花园垂直于墙的宽为 $w$ 米（$0<w<40$），则平行于墙的长为 $(120-3w)$ 米",
            "花园面积 $S=w(120-3w)=-3w^2+120w$",
            "$=-3(w^2-40w)$（提取二次项系数 $-3$）",
            "$=-3(w^2-40w+400)+1200$（配方，括号内加 $20^2=400$，括号外加 $3\\times400=1200$）",
            "$=-3(w-20)^2+1200$",
            "$\\because -3<0$，抛物线开口向下，且 $w=20$ 在 $0<w<40$ 范围内",
            "$\\therefore$ 当 $w=20$ 时，$S$ 取得最大值 $1200$，此时平行于墙的长为 $120-3\\times20=60$（米）",
            "答：当矩形花园平行于墙的长为 $60$ 米、垂直于墙的宽为 $20$ 米时面积最大，最大面积为 $1200$ 平方米"
          ],
          "why": "垂直于墙的 $3$ 段长度相等，设每段宽为未知数 $w$ 不会出现分数，配方最顺手。"
        },
        {
          "title": "（2）列一元一次不等式求最多购买牡丹的株数",
          "work": [
            "在最大面积 $1200$ 平方米下，花园共种植花卉 $1200\\times2=2400$（株）",
            "设购买牡丹 $x$ 株，则购买芍药 $(2400-x)$ 株",
            "由购买费用不超过 $5$ 万元（即 $50000$ 元），列不等式：",
            "$25x+15(2400-x)\\le50000$",
            "$25x+36000-15x\\le50000$（去括号）",
            "$10x\\le14000$（移项、合并同类项）",
            "$x\\le1400$（两边同除以 $10$）",
            "答：最多可以购买 $1400$ 株牡丹"
          ],
          "why": "因为牡丹单价（$25$ 元）高于芍药单价（$15$ 元），种的牡丹越多总费用越高，所以费用恰好等于 $50000$ 元时牡丹株数达到最大。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x\\le1400$"
      ],
      "check": "验算第（2）问费用：买 $1400$ 株牡丹（占 $700$ 平方米）花 $1400\\times25=35000$ 元，买 $1000$ 株芍药（占 $500$ 平方米）花 $1000\\times15=15000$ 元，合计 $50000$ 元 $=5$ 万元，且总面积 $700+500=1200$ 平方米，正确。",
      "pitfalls": [
        "第（1）问漏数中间分隔的一道篱笆，错列成 $S=w(120-2w)$，会把最大面积错算成 $1800$ 平方米。",
        "第（2）问漏乘“每平方米种植 $2$ 株”，或者把 $5$ 万元直接写成 $5$，导致数量级算错。"
      ],
      "summary": "围栏面积最值与应用题：先看图数清有几段宽，配方求顶点得最大面积；费用预算问题先统一单位，按总费用 $\\le$ 预算列不等式。"
    },
    "24": {
      "answer": "（1）$S_{\\triangle ABF}:S_{\\triangle ACF}=AB:AC$；（2）$AB:AC=BF:CF$；（3）$AF^2=AB\\cdot AC-BF\\cdot CF$；（4）$DE^2=DF\\cdot DA$",
      "knowledge": [
        {
          "name": "角平分线的性质",
          "content": "角平分线上的点到角两边的距离相等。三角形的内心在每个内角的平分线上。"
        },
        {
          "name": "同弧所对的圆周角相等",
          "content": "在同圆或等圆中，同弧或等弧所对的圆周角相等。圆内接三角形证相似或倒角时最常用。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例，交叉相乘可得到线段乘积式（如 $BF\\cdot CF=AF\\cdot DF$）。"
        }
      ],
      "keys": [
        {
          "q": "点 $E$ 是 $\\triangle ABC$ 的内心",
          "m": "$AE$ 平分 $\\angle BAC$，$BE$ 平分 $\\angle ABC$；由此既能得等距高 $FG=FH$，又能得角相等证相似与等腰。",
          "at": [
            [
              1,
              "$\\because$ 点 $E$ 是 $\\triangle ABC$ 的内心"
            ],
            [
              3,
              "$\\because AF$ 平分 $\\angle BAC$"
            ],
            [
              4,
              "$\\because$ 点 $E$ 是 $\\triangle ABC$ 的内心，$\\therefore BE$ 平分 $\\angle ABC$"
            ]
          ]
        },
        {
          "q": "$AE$ 的延长线与边 $BC$ 相交于点 $F$，与 $\\triangle ABC$ 的外接圆相交于点 $D$",
          "m": "$AD$ 是圆的一条弦，且 $AD=AF+DF$；连 $DB$，$DC$ 后就能用同弧所对圆周角相等找相似三角形。",
          "at": [
            [
              3,
              "连接 $DB$，$DC$（第二幅图中红色虚线）"
            ],
            [
              3,
              "$\\because AD=AF+DF$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$AF^2=AB\\cdot AC-BF\\cdot CF$",
          "m": "把 $AB\\cdot AC$ 转化成 $AD\\cdot AF$，把 $BF\\cdot CF$ 转化成 $AF\\cdot DF$，再拆开 $AD=AF+DF$。"
        },
        {
          "goal": true,
          "q": "线段 $DF$，$DE$，$DA$ 三者之间存在的等量关系",
          "m": "先猜想并验证 $DE=DB$，再由 $\\triangle BFD\\sim\\triangle ABD$ 得 $DB^2=DF\\cdot DA$。"
        }
      ],
      "idea": "第（1）问由角平分线性质作 $FG\\perp AB$，$FH\\perp AC$ 得等高，面积比即为底边比 $AB:AC$；第（2）问作高 $AM\\perp BC$ 得同一面积比也等于 $BF:CF$，等量代换即证角平分线定理；第（3）问连 $DB$，$DC$，用两对圆周角相似把 $BF\\cdot CF$ 和 $AB\\cdot AC$ 都换成含 $AF$ 的乘积；第（4）问连 $BE$ 证 $DE=DB$，再由相似得 $DE^2=DF\\cdot DA$。",
      "steps": [
        {
          "title": "（1）作角平分线垂线，证明 $S_{\\triangle ABF}:S_{\\triangle ACF}=AB:AC$",
          "work": [
            "过点 $F$ 作 $FG\\perp AB$ 于点 $G$，$FH\\perp AC$ 于点 $H$（第一幅图中红色虚线）",
            "$\\because$ 点 $E$ 是 $\\triangle ABC$ 的内心，$\\therefore AE$ 平分 $\\angle BAC$（内心是三角形三条内角平分线的交点）",
            "$\\because$ 点 $F$ 在 $AE$ 的延长线上，$FG\\perp AB$，$FH\\perp AC$",
            "$\\therefore FG=FH$（角平分线上的点到角两边的距离相等）",
            "$\\because S_{\\triangle ABF}=\\dfrac{1}{2}AB\\cdot FG$，$S_{\\triangle ACF}=\\dfrac{1}{2}AC\\cdot FH$",
            "$\\therefore S_{\\triangle ABF}:S_{\\triangle ACF}=\\left(\\dfrac{1}{2}AB\\cdot FG\\right):\\left(\\dfrac{1}{2}AC\\cdot FH\\right)=AB:AC$"
          ],
          "why": "要让面积比等于 $AB:AC$，就以 $AB$，$AC$ 为底作高，角平分线正好保证两条高相等。"
        },
        {
          "title": "（2）作公共高 $AM$，证明 $AB:AC=BF:CF$",
          "work": [
            "过点 $A$ 作 $AM\\perp BC$ 于点 $M$（第一幅图中蓝色虚线）",
            "$\\because S_{\\triangle ABF}=\\dfrac{1}{2}BF\\cdot AM$，$S_{\\triangle ACF}=\\dfrac{1}{2}CF\\cdot AM$",
            "$\\therefore S_{\\triangle ABF}:S_{\\triangle ACF}=BF:CF$（同高三角形的面积比等于底边之比）",
            "结合第（1）问结论 $S_{\\triangle ABF}:S_{\\triangle ACF}=AB:AC$",
            "$\\therefore AB:AC=BF:CF$（等量代换）"
          ],
          "why": "同一个面积比，换 $BF$，$CF$ 为底再表示一次，就能把 $AB:AC$ 和 $BF:CF$ 连通起来。"
        },
        {
          "title": "（3）连接 $DB$，$DC$，用两对相似证明 $AF^2=AB\\cdot AC-BF\\cdot CF$",
          "work": [
            "连接 $DB$，$DC$（第二幅图中红色虚线）",
            "在 $\\triangle BFD$（第二幅图中橙色区域）和 $\\triangle AFC$ 中：",
            "$\\because\\angle FBD=\\angle FAC$（同弧 $\\overset{\\frown}{CD}$ 所对的圆周角相等），$\\angle BFD=\\angle AFC$（对顶角相等）",
            "$\\therefore\\triangle BFD\\sim\\triangle AFC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BF}{AF}=\\dfrac{DF}{CF}$（相似三角形的对应边成比例）",
            "$\\therefore BF\\cdot CF=AF\\cdot DF$（交叉相乘）",
            "再看 $\\triangle ABF$ 和 $\\triangle ADC$：",
            "$\\because AF$ 平分 $\\angle BAC$，$\\therefore\\angle BAF=\\angle DAC$",
            "$\\because\\angle ABF=\\angle ADC$（同弧 $\\overset{\\frown}{AC}$ 所对的圆周角相等）",
            "$\\therefore\\triangle ABF\\sim\\triangle ADC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AB}{AD}=\\dfrac{AF}{AC}$（相似三角形的对应边成比例）",
            "$\\therefore AB\\cdot AC=AD\\cdot AF$（交叉相乘）",
            "$\\because AD=AF+DF$，$\\therefore AB\\cdot AC=(AF+DF)\\cdot AF=AF^2+AF\\cdot DF$",
            "代入 $AF\\cdot DF=BF\\cdot CF$，得 $AB\\cdot AC=AF^2+BF\\cdot CF$",
            "$\\therefore AF^2=AB\\cdot AC-BF\\cdot CF$（移项）"
          ],
          "why": "式子里有 $BF\\cdot CF$ 和 $AB\\cdot AC$ 两组乘积，连 $DB$，$DC$ 后把这两组乘积拆进圆内接相似三角形里，正好都带出公共因子 $AF$。"
        },
        {
          "title": "（4）写出并理解猜想 $DE^2=DF\\cdot DA$",
          "work": [
            "猜想：$DE^2=DF\\cdot DA$（本题只要求直接写出结论，下面说明推导理由帮助理解）",
            "推导思路：连接 $BE$（第二幅图中蓝色虚线）",
            "$\\because$ 点 $E$ 是 $\\triangle ABC$ 的内心，$\\therefore BE$ 平分 $\\angle ABC$，即 $\\angle ABE=\\angle CBE$",
            "又 $\\angle CBD=\\angle CAD$（同弧 $\\overset{\\frown}{CD}$ 所对的圆周角相等），$\\angle CAD=\\angle BAE$（$AE$ 平分 $\\angle BAC$），$\\therefore\\angle CBD=\\angle BAE$",
            "$\\therefore\\angle DBE=\\angle CBD+\\angle CBE=\\angle BAE+\\angle ABE=\\angle BED$（三角形外角性质）",
            "$\\therefore DE=DB$（等角对等边）",
            "在 $\\triangle BFD$ 和 $\\triangle ABD$ 中，$\\angle FBD=\\angle BAD$，$\\angle BDF=\\angle ADB$（公共角），$\\therefore\\triangle BFD\\sim\\triangle ABD$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DB}{DA}=\\dfrac{DF}{DB}$（相似三角形的对应边成比例），即 $DB^2=DF\\cdot DA$",
            "代入 $DE=DB$，得 $DE^2=DF\\cdot DA$"
          ],
          "why": "遇到三条共线线段 $DF$，$DE$，$DA$ 问等量关系，首先联想到射影型乘积 $DE^2=DF\\cdot DA$；通过内心证出 $DE=DB$（鸡爪模型），就能把 $DE$ 换成相似三角形里的公共边 $DB$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "猜想：$DE^2=DF\\cdot DA$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><circle cx=\"190\" cy=\"190\" r=\"142.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><polygon points=\"243.56,57.43 55.64,238.9 324.36,238.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"243.56\" y1=\"57.43\" x2=\"190\" y2=\"332.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.29\" y1=\"238.9\" x2=\"134.63\" y2=\"162.63\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.29\" y1=\"238.9\" x2=\"305.15\" y2=\"195.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"243.56\" y1=\"57.43\" x2=\"243.56\" y2=\"238.9\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"167.86\" y1=\"204.24\" x2=\"175.05\" y2=\"197.29\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"254.69\" y1=\"212.77\" x2=\"258.75\" y2=\"221.91\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"140.38,157.07 145.94,162.82 140.19,168.38\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"301.9,188.47 294.59,191.72 297.85,199.03\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"243.56,230.9 235.56,230.9 235.56,238.9\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"243.56\" cy=\"57.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.56\" y=\"51.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.64\" cy=\"238.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.64\" y=\"246.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"324.36\" cy=\"238.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.36\" y=\"246.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"190\" cy=\"332.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184\" y=\"350.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"221.3\" cy=\"171.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205.3\" y=\"173.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"208.29\" cy=\"238.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"194.29\" y=\"254.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"134.63\" cy=\"162.63\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"117.63\" y=\"158.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"305.15\" cy=\"195.77\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"313.15\" y=\"199.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"243.56\" cy=\"238.9\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"249.56\" y=\"254.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text></svg>",
          "caption": "第（1）（2）问辅助线：作垂线 $FG$，$FH$ 得等高，再作高 $AM$ 连通面积比与底边比",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（1）问辅助线 $FG\\perp AB$，$FH\\perp AC$（角平分线性质得 $FG=FH$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "第（2）问辅助线 $AM\\perp BC$（$\\triangle ABF$ 与 $\\triangle ACF$ 的公共高）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><polygon points=\"55.64,238.9 208.29,238.9 190,332.98\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><circle cx=\"190\" cy=\"190\" r=\"142.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><polygon points=\"243.56,57.43 55.64,238.9 324.36,238.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"243.56\" y1=\"57.43\" x2=\"190\" y2=\"332.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"332.98\" x2=\"55.64\" y2=\"238.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"332.98\" x2=\"324.36\" y2=\"238.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.64\" y1=\"238.9\" x2=\"221.3\" y2=\"171.97\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M239.36,79.03 A22,22 0 0,1 227.74,72.71\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M254.14,81.18 A26,26 0 0,1 238.6,82.95\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M79.64,238.9 A24,24 0 0,1 75.3,252.67\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"243.56\" cy=\"57.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.56\" y=\"51.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.64\" cy=\"238.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.64\" y=\"246.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"324.36\" cy=\"238.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"331.36\" y=\"246.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"190\" cy=\"332.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184\" y=\"350.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"221.3\" cy=\"171.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"229.3\" y=\"173.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"208.29\" cy=\"238.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"214.29\" y=\"254.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
          "caption": "第（3）（4）问辅助线：连 $DB$，$DC$ 找两对相似三角形，连 $BE$ 得 $DE=DB$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（3）问辅助线 $DB$，$DC$（构造相似三角形）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "核心相似三角形 $\\triangle BFD$（与 $\\triangle AFC$、$\\triangle ABD$ 均相似）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的角 $\\angle BAD=\\angle CAD=\\angle CBD$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "第（4）问辅助线 $BE$（连接后可证 $DE=DB$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问证 $\\triangle BFD\\sim\\triangle AFC$ 或 $\\triangle ABF\\sim\\triangle ADC$ 时写错对应顶点顺序，把比例式写成 $\\dfrac{AB}{AC}=\\dfrac{AF}{AD}$，乘不出 $AB\\cdot AC$。",
        "第（4）问凭感觉把共线三线段关系猜成 $DE=\\dfrac{1}{2}(DF+DA)$，忽略了圆内接内心模型的相似比例关系。"
      ],
      "summary": "圆内接三角形配角平分线与内心：先用面积法证角平分线比例，再连圆周交点 $D$ 与另两顶点，靠同弧圆周角找相似和“$DE=DB$”等腰关系。"
    },
    "25": {
      "answer": "（1）$\\angle BDC=60^\\circ$，$\\dfrac{DG}{BE}=\\sqrt{3}$；（2）$BE=\\sqrt{3}$；（3）$4\\sqrt{3}$",
      "knowledge": [
        {
          "name": "旋转 $90^\\circ$ 产生的直角相似（一线三直角 / 旋转相似）",
          "content": "射线 $AE$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得射线 $AG$，利用同角的余角相等得 $\\angle DAG=\\angle BAE$，配合矩形的直角立即得到 $\\triangle ADG\\sim\\triangle ABE$。"
        },
        {
          "name": "过直角顶点作垂线构造全等（AAS）",
          "content": "矩形 $AEFG$ 中对边相等且邻边垂直，过点 $F$ 向直线 $CG$ 作垂线 $FM$，能构造出与 $\\triangle ABE$ 全等的 $\\triangle GMF$，把隐藏的线段长搬到已知角所在的直角三角形中。"
        },
        {
          "name": "旋转转化折线最小值（费马 / 旋转共线模型）",
          "content": "遇到以定点 $E$ 为顶点的等腰线段 $EA=EC$ 且夹角 $\\angle AEC=120^\\circ$，求动点 $P$（满足 $PE$ 为定长）到 $A$，$C$ 的距离和 $PA+PC$ 的最小值时，绕点 $E$ 旋转 $120^\\circ$ 使 $A$ 与 $C$ 重合，把 $PA+PC$ 变为 $PC+CP'\\ge PP'$。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$ 中，$AB=2$，$AD=2\\sqrt{3}$",
          "m": "$CD=AB=2$，$BC=AD=2\\sqrt{3}$，直角的对边比是 $\\sqrt{3}$，马上算出 $\\angle BDC=60^\\circ$ 和相似比 $\\sqrt{3}$。",
          "at": [
            [
              1,
              "在 $\\mathrm{Rt}\\triangle BCD$ 中，$BC=AD=2\\sqrt{3}$，$CD=AB=2$"
            ],
            [
              1,
              "$\\therefore\\dfrac{DG}{BE}=\\dfrac{AD}{AB}=\\dfrac{2\\sqrt{3}}{2}=\\sqrt{3}$"
            ]
          ]
        },
        {
          "q": "将射线 $AE$ 绕点 $A$ 逆时针旋转 $90^\\circ$，交 $CD$ 延长线于点 $G$",
          "m": "$\\angle EAG=90^\\circ$，与矩形的 $\\angle BAD=90^\\circ$ 共用 $\\angle DAE$，得出 $\\angle DAG=\\angle BAE$。",
          "at": [
            [
              1,
              "$\\because\\angle BAD=90^\\circ$，$\\angle EAG=90^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $F$ 在射线 $BD$ 上",
          "m": "$B$，$D$，$F$ 三点共线，所以对顶角 $\\angle MDF=\\angle BDC=60^\\circ$，且点 $F$ 在直线 $AD$ 上方。",
          "at": [
            [
              2,
              "$\\because$ 点 $F$ 在射线 $BD$ 上，点 $M$ 在 $DG$ 上"
            ]
          ]
        },
        {
          "q": "当 $EA=EC$ 时",
          "m": "在 $\\mathrm{Rt}\\triangle ABE$ 中用勾股定理算出 $BE=\\dfrac{2\\sqrt{3}}{3}$，$EA=EC=\\dfrac{4\\sqrt{3}}{3}$，且 $\\angle AEC=120^\\circ$。",
          "at": [
            [
              3,
              "$\\because EA=EC$"
            ]
          ]
        },
        {
          "q": "在平面内有一动点 $P$，满足 $PE=EF$",
          "m": "$PE$ 是定长 $4$，动点 $P$ 在以 $E$ 为圆心、$4$ 为半径的圆上运动，旋转 $120^\\circ$ 后 $PP'=4\\sqrt{3}$ 是定长。",
          "at": [
            [
              4,
              "$\\because PE=EF=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $PA+PC$ 的最小值",
          "m": "旋转 $\\triangle AEP$ 把 $PA+PC$ 化成 $PC+CP'$，算出定长 $PP'$ 并验证三点能共线。"
        }
      ],
      "idea": "第（1）问用正切求 $\\angle BDC=60^\\circ$，证 $\\triangle ADG\\sim\\triangle ABE$ 得 $\\dfrac{DG}{BE}=\\sqrt{3}$；第（2）问作 $FM\\perp CG$，证 $\\triangle ABE\\cong\\triangle GMF$ 得 $GM=2$、$MF=BE$，在含 $60^\\circ$ 角的 $\\mathrm{Rt}\\triangle DMF$ 中设 $DM=x$ 列方程；第（3）问先求 $EA=EC=\\dfrac{4\\sqrt{3}}{3}$、$\\angle AEC=120^\\circ$ 及 $EF=AG=4$，再将 $\\triangle AEP$ 绕点 $E$ 顺时针旋转 $120^\\circ$ 得 $\\triangle CEP'$，由 $PA+PC=P'C+PC\\ge PP'$ 求最小值。",
      "steps": [
        {
          "title": "（1）求 $\\angle BDC$ 的度数和 $\\dfrac{DG}{BE}$ 的值",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle B=\\angle C=\\angle BAD=\\angle ADC=90^\\circ$，$CD=AB=2$，$BC=AD=2\\sqrt{3}$",
            "在 $\\mathrm{Rt}\\triangle BCD$ 中，$BC=AD=2\\sqrt{3}$，$CD=AB=2$",
            "$\\therefore\\tan\\angle BDC=\\dfrac{BC}{CD}=\\dfrac{2\\sqrt{3}}{2}=\\sqrt{3}$",
            "$\\therefore\\angle BDC=60^\\circ$（特殊角的三角函数值）",
            "$\\because$ 点 $G$ 在 $CD$ 的延长线上，$\\therefore\\angle ADG=180^\\circ-90^\\circ=90^\\circ=\\angle ABE$",
            "$\\because\\angle BAD=90^\\circ$，$\\angle EAG=90^\\circ$",
            "$\\therefore\\angle DAG+\\angle DAE=90^\\circ$，$\\angle BAE+\\angle DAE=90^\\circ$",
            "$\\therefore\\angle DAG=\\angle BAE$（同角的余角相等）",
            "$\\therefore\\triangle ADG\\sim\\triangle ABE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DG}{BE}=\\dfrac{AD}{AB}=\\dfrac{2\\sqrt{3}}{2}=\\sqrt{3}$（相似三角形的对应边成比例）"
          ],
          "why": "旋转 $90^\\circ$ 与矩形的 $90^\\circ$ 重叠出公共角 $\\angle DAE$，同角的余角相等立刻给出相似条件。"
        },
        {
          "title": "（2）作 $FM\\perp CG$，构造全等并列方程求 $BE$",
          "work": [
            "过点 $F$ 作 $FM\\perp CG$ 于点 $M$（第一幅图中红色虚线）",
            "$\\because$ 四边形 $AEFG$ 是矩形，$\\therefore AE=GF$，$\\angle AGF=90^\\circ$",
            "$\\because\\angle AGD+\\angle MGF=\\angle AGF=90^\\circ$，且在 $\\mathrm{Rt}\\triangle ADG$ 中 $\\angle AGD+\\angle DAG=90^\\circ$",
            "$\\therefore\\angle MGF=\\angle DAG$（同角的余角相等）",
            "结合第（1）问 $\\angle DAG=\\angle BAE$，得 $\\angle MGF=\\angle BAE$",
            "在 $\\triangle ABE$ 和 $\\triangle GMF$（第一幅图中蓝色区域）中，$\\angle ABE=\\angle GMF=90^\\circ$，$\\angle BAE=\\angle MGF$，$AE=GF$",
            "$\\therefore\\triangle ABE\\cong\\triangle GMF$（$\\mathrm{AAS}$）",
            "$\\therefore GM=AB=2$，$MF=BE$（全等三角形的对应边相等）",
            "$\\because$ 点 $F$ 在射线 $BD$ 上，点 $M$ 在 $DG$ 上，$\\therefore\\angle MDF=\\angle BDC=60^\\circ$（对顶角相等）",
            "设 $DM=x$（$x>0$），在 $\\mathrm{Rt}\\triangle DMF$（第一幅图中橙色区域）中，$\\angle DMF=90^\\circ$",
            "$\\therefore MF=DM\\cdot\\tan 60^\\circ=\\sqrt{3}x$，即 $BE=MF=\\sqrt{3}x$",
            "又 $DG=DM+GM=x+2$，代入第（1）问结论 $\\dfrac{DG}{BE}=\\sqrt{3}$，得",
            "$\\dfrac{x+2}{\\sqrt{3}x}=\\sqrt{3}$",
            "$x+2=3x$（两边同乘 $\\sqrt{3}x$）",
            "$2x=2$，解得 $x=1$",
            "$\\therefore BE=\\sqrt{3}x=\\sqrt{3}$"
          ],
          "why": "点 $F$ 落在射线 $BD$ 上给了对顶角 $60^\\circ$，作 $FM\\perp CG$ 既凑出含 $60^\\circ$ 角的直角三角形，又顺手把矩形对边 $GF=AE$ 放进全等三角形里。"
        },
        {
          "title": "（3）先算 $BE$，$EA$，$\\angle AEC$ 和定长 $EF$",
          "work": [
            "设 $BE=t$（$t>0$），则 $EC=BC-BE=2\\sqrt{3}-t$",
            "$\\because EA=EC$，$\\therefore EA=2\\sqrt{3}-t$",
            "在 $\\mathrm{Rt}\\triangle ABE$ 中，由勾股定理得 $AB^2+BE^2=EA^2$",
            "$2^2+t^2=(2\\sqrt{3}-t)^2$",
            "$4+t^2=12-4\\sqrt{3}t+t^2$（展开右边完全平方）",
            "$4\\sqrt{3}t=8$（消去 $t^2$ 并移项）",
            "$t=\\dfrac{8}{4\\sqrt{3}}=\\dfrac{2\\sqrt{3}}{3}$（分母有理化）",
            "$\\therefore BE=\\dfrac{2\\sqrt{3}}{3}$，$EA=EC=2\\sqrt{3}-\\dfrac{2\\sqrt{3}}{3}=\\dfrac{4\\sqrt{3}}{3}$",
            "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\tan\\angle BAE=\\dfrac{BE}{AB}=\\dfrac{\\frac{2\\sqrt{3}}{3}}{2}=\\dfrac{\\sqrt{3}}{3}$，$\\therefore\\angle BAE=30^\\circ$，$\\angle AEB=60^\\circ$",
            "$\\therefore\\angle AEC=180^\\circ-60^\\circ=120^\\circ$（邻补角互补）",
            "由第（1）问 $\\dfrac{DG}{BE}=\\sqrt{3}$，得 $DG=\\sqrt{3}\\times\\dfrac{2\\sqrt{3}}{3}=2$",
            "在 $\\mathrm{Rt}\\triangle ADG$ 中，$AG=\\sqrt{AD^2+DG^2}=\\sqrt{(2\\sqrt{3})^2+2^2}=\\sqrt{12+4}=4$",
            "$\\because$ 四边形 $AEFG$ 是矩形，$\\therefore EF=AG=4$"
          ],
          "why": "只有先算出等腰三角形 $EAC$ 的顶角 $\\angle AEC=120^\\circ$ 和圆的半径 $PE=EF=4$，才知道该绕点 $E$ 旋转多少度。"
        },
        {
          "title": "（3）旋转 $\\triangle AEP$ 转化 $PA+PC$，求最小值并验证共线",
          "work": [
            "将 $\\triangle AEP$ 绕点 $E$ 顺时针旋转 $120^\\circ$ 得到 $\\triangle CEP'$，连接 $PP'$（第二幅图中红色虚线）",
            "$\\because EA=EC$ 且 $\\angle AEC=120^\\circ$，$\\therefore$ 点 $A$ 旋转后恰好与点 $C$ 重合",
            "$\\because PE=EF=4$，$\\therefore EP'=EP=4$，$P'C=PA$，$\\angle PEP'=120^\\circ$（旋转的性质）",
            "过点 $E$ 作 $EH\\perp PP'$ 于点 $H$（第二幅图中蓝色虚线）",
            "$\\because EP=EP'=4$，$\\angle PEP'=120^\\circ$",
            "$\\therefore\\angle PEH=60^\\circ$，$PP'=2PH$（等腰三角形三线合一）",
            "在 $\\mathrm{Rt}\\triangle EHP$ 中，$EH=EP\\cdot\\cos 60^\\circ=4\\times\\dfrac{1}{2}=2$，$PH=EP\\cdot\\sin 60^\\circ=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$",
            "$\\therefore PP'=2PH=4\\sqrt{3}$",
            "$\\therefore PA+PC=P'C+PC\\ge PP'=4\\sqrt{3}$（两点之间线段最短，当点 $C$ 落在线段 $PP'$ 上时取等号）",
            "检验等号能否成立：点 $E$ 到弦 $PP'$ 的距离 $EH=2$，而 $EC=\\dfrac{4\\sqrt{3}}{3}\\approx2.31$，满足 $EH<EC<EP$（即 $2<\\dfrac{4\\sqrt{3}}{3}<4$）",
            "$\\therefore$ 当点 $P$ 绕点 $E$ 转到合适位置（如 $EP\\perp BC$ 且在 $BC$ 上方）时，点 $C$ 恰好落在线段 $PP'$ 上，此时 $P$，$C$，$P'$ 三点共线",
            "$\\therefore PA+PC$ 的最小值为 $4\\sqrt{3}$"
          ],
          "why": "$A$ 和 $C$ 到 $E$ 距离相等、夹角 $120^\\circ$，绕 $E$ 旋转 $120^\\circ$ 就把两条折线段 $PA$ 和 $PC$ 首尾接成 $P'C+PC$，而且 $PP'$ 长度固定不变。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore PA+PC$ 的最小值为 $4\\sqrt{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 394.52\"><polygon points=\"54.86,224.65 54.86,334.18 149.72,334.18\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"244.59,60.34 244.59,169.88 339.45,169.88\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"244.59,224.65 244.59,169.88 339.45,169.88\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"54.86,224.65 54.86,334.18 244.59,334.18 244.59,224.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244.59\" y1=\"224.65\" x2=\"244.59\" y2=\"60.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"54.86,224.65 149.72,334.18 339.45,169.88 244.59,60.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.86\" y1=\"334.18\" x2=\"339.45\" y2=\"169.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"339.45\" y1=\"169.88\" x2=\"244.59\" y2=\"169.88\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"244.59,160.88 253.59,160.88 253.59,169.88\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M244.59,206.65 A18,18 0 0,1 260.18,215.65\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M244.59,242.65 A18,18 0 0,1 229,233.65\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"54.86\" cy=\"224.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.86\" y=\"228.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.86\" cy=\"334.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.86\" y=\"346.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"244.59\" cy=\"334.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.59\" y=\"350.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"244.59\" cy=\"224.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226.59\" y=\"216.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"149.72\" cy=\"334.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"145.72\" y=\"352.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"339.45\" cy=\"169.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"346.45\" y=\"173.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"244.59\" cy=\"60.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"238.59\" y=\"52.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"244.59\" cy=\"169.88\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"222.59\" y=\"174.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "第（2）问辅助线：过点 $F$ 作 $FM\\perp CG$，把 $BE$ 转化到 $\\mathrm{Rt}\\triangle DMF$ 中列方程",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线 $FM\\perp CG$，垂足为 $M$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "全等三角形 $\\triangle ABE\\cong\\triangle GMF$（得 $GM=2$，$MF=BE$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "含 $60^\\circ$ 角的 $\\mathrm{Rt}\\triangle DMF$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "对顶角 $\\angle MDF=\\angle BDC=60^\\circ$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 415.72\"><polygon points=\"128.07,290.78 68.86,69.83 349.02,349.99\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"62.03,176.41 62.03,290.78 260.13,290.78 260.13,176.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.13\" y1=\"176.41\" x2=\"260.13\" y2=\"62.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"62.03,176.41 128.07,290.78 326.17,176.41 260.13,62.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.86\" y1=\"69.83\" x2=\"62.03\" y2=\"176.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.86\" y1=\"69.83\" x2=\"128.07\" y2=\"290.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.86\" y1=\"69.83\" x2=\"260.13\" y2=\"290.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"128.07\" y1=\"290.78\" x2=\"349.02\" y2=\"349.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.13\" y1=\"290.78\" x2=\"349.02\" y2=\"349.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.86\" y1=\"69.83\" x2=\"349.02\" y2=\"349.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"128.07\" y1=\"290.78\" x2=\"208.94\" y2=\"209.91\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"203.28,215.56 197.63,209.91 203.28,204.25\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"90.72\" y1=\"236.09\" x2=\"99.38\" y2=\"231.09\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"194.1\" y1=\"285.78\" x2=\"194.1\" y2=\"295.78\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"62.03\" cy=\"176.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.03\" y=\"180.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.03\" cy=\"290.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.03\" y=\"302.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"260.13\" cy=\"290.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.13\" y=\"308.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"260.13\" cy=\"176.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"266.13\" y=\"170.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"128.07\" cy=\"290.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.07\" y=\"308.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"326.17\" cy=\"176.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"332.17\" y=\"181.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"260.13\" cy=\"62.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.13\" y=\"56.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"68.86\" cy=\"69.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.86\" y=\"63.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"349.02\" cy=\"349.99\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"355.02\" y=\"357.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P'</text><circle cx=\"208.94\" cy=\"209.91\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"214.94\" y=\"203.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
          "caption": "第（3）问辅助线：将 $\\triangle AEP$ 绕点 $E$ 顺时针旋转 $120^\\circ$ 得 $\\triangle CEP'$，将 $PA+PC$ 转化为折线 $PC+CP'$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "旋转得到的 $EP'$，$CP'$ 及定长线段 $PP'=4\\sqrt{3}$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "顶角为 $120^\\circ$、腰长为 $4$ 的等腰三角形 $EPP'$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "高 $EH\\perp PP'$（$EH=2$，用于求 $PP'$ 及验证共线）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "旋转重合的等腰边 $EA=EC$"
            }
          ]
        }
      ],
      "check": "第（3）问验证特例：当 $EP\\perp BC$ 且点 $P$ 在 $BC$ 上方时，$\\angle PEC=90^\\circ$，$\\angle CEP'=120^\\circ-90^\\circ=30^\\circ$，$\\triangle EPP'$ 是 $120^\\circ$ 等腰三角形，底角 $\\angle EPP'=30^\\circ$；在 $\\mathrm{Rt}\\triangle EPC$ 中 $\\tan\\angle EPC=\\dfrac{EC}{EP}=\\dfrac{\\frac{4\\sqrt{3}}{3}}{4}=\\dfrac{\\sqrt{3}}{3}$，所以 $\\angle EPC=30^\\circ=\\angle EPP'$，点 $C$ 确在线段 $PP'$ 上，此时 $PA+PC=PP'=4\\sqrt{3}$。",
      "pitfalls": [
        "第（2）问把 $GM=2$ 漏加在 $DG$ 上，错把 $DG$ 当成 $DM=x$，会解不出正数。",
        "第（3）问只套旋转求出 $PP'=4\\sqrt{3}$ 而忘了说明 $EH<EC<EP$（能否三点共线），或把旋转方向弄反（应顺时针绕 $E$ 旋转 $120^\\circ$ 使 $EA$ 转到 $EC$）。"
      ],
      "summary": "矩形旋转压轴题：前两问靠“同角余角”证相似和作垂线构造全等；最后一问认出 $EA=EC$ 与 $120^\\circ$ 夹角，用绕定点旋转 $120^\\circ$ 化折为直。"
    },
    "26": {
      "answer": "（1）$C(0,2)$，$D(5,2)$；（2）$P\\left(\\dfrac{3}{2},\\dfrac{15}{4}\\right)$；（3）① $(1,6)$，$(4,6)$，$(5,2)$；② $a=\\dfrac{1}{2}$",
      "knowledge": [
        {
          "name": "抛物线的对称性",
          "content": "抛物线 $y=-ax^2+5ax+2$ 的对称轴是直线 $x=\\dfrac{5}{2}$；纵坐标相等的两个点关于对称轴对称，它们的横坐标之和等于 $5$。"
        },
        {
          "name": "轴对称的性质与翻折直线",
          "content": "把直线 $PD$ 沿直线 $AD$ 翻折得到直线 $DM$，则直线 $DM$ 上任意一点 $M$ 关于直线 $AD$ 的对称点 $N$ 必在直线 $PD$ 上，且对称轴上任意一点到 $M$，$N$ 的距离相等（$AN=AM$，$DN=DM$）。"
        },
        {
          "name": "二次函数与图形边界的交点分类讨论",
          "content": "判断抛物线与正方形四条边的交点个数时，先比较正方形的左右横坐标与抛物线对称轴的位置，再比较抛物线在正方形左、右边界及顶点处的纵坐标与正方形上下边界的高低。"
        }
      ],
      "keys": [
        {
          "q": "抛物线 $y=-ax^2+5ax+2\\ (a>0)$",
          "m": "开口向下，对称轴恒为直线 $x=\\dfrac{5}{2}$，且无论 $a$ 取何正数，抛物线都过定点 $C(0,2)$ 和 $D(5,2)$。",
          "at": [
            [
              1,
              "对称轴为直线 $x=-\\dfrac{5a}{2(-a)}=\\dfrac{5}{2}$"
            ],
            [
              4,
              "抛物线 $y=-ax^2+5ax+2$ 开口向下，对称轴为直线 $x=\\dfrac{5}{2}$"
            ]
          ]
        },
        {
          "q": "当 $a=\\frac{1}{3}$ 时",
          "m": "代入得确定抛物线 $y=-\\dfrac{1}{3}x^2+\\dfrac{5}{3}x+2$，令 $y=0$ 求出左侧交点 $A(-1,0)$。",
          "at": [
            [
              2,
              "当 $a=\\dfrac{1}{3}$ 时，抛物线表达式为 $y=-\\dfrac{1}{3}x^2+\\dfrac{5}{3}x+2$"
            ]
          ]
        },
        {
          "q": "将直线 $PD$ 沿直线 $AD$ 翻折，交 $x$ 轴于点 $M(4, 0)$",
          "m": "作点 $M(4,0)$ 关于直线 $AD$ 的对称点 $N$，点 $N$ 就在直线 $PD$ 上；由对称轴上的点到对称点等距得 $AN=AM$ 且 $DN=DM$。",
          "at": [
            [
              2,
              "设点 $M(4,0)$ 关于直线 $AD$ 的对称点为 $N(m,n)$"
            ]
          ]
        },
        {
          "q": "两点 $E\\left(\\frac{1}{a}, a+1\\right)$，$F(5, a+1)$，以线段 $EF$ 为边向上作正方形 $EFGH$",
          "m": "$EF$ 水平（纵坐标都是 $a+1$），注意 $E$ 可能在 $F$ 左边（$a>\\dfrac{1}{5}$）也可能在 $F$ 右边（$0<a<\\dfrac{1}{5}$），边长是 $\\left|5-\\dfrac{1}{a}\\right|$。",
          "at": [
            [
              3,
              "$E(1,2)$，$F(5,2)$"
            ],
            [
              4,
              "分 $0<a<\\dfrac{1}{5}$ 和 $a>\\dfrac{1}{5}$ 讨论"
            ]
          ]
        },
        {
          "q": "有且仅有两个交点，且这两个交点到 $x$ 轴的距离之差为 $\\frac{5}{2}$",
          "m": "先找出使交点恰好为 $2$ 个的 $a$ 范围，再由两个交点纵坐标绝对值之差等于 $\\dfrac{5}{2}$ 列方程求 $a$。",
          "at": [
            [
              5,
              "两个交点都在 $x$ 轴上方，它们到 $x$ 轴的距离之差为 $\\left(a+6-\\dfrac{1}{a}\\right)-2=\\dfrac{5}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求点 $P$ 的坐标",
          "m": "求出直线 $DN$ 的表达式后与抛物线联立，取横坐标不等于 $5$ 的交点。"
        },
        {
          "goal": true,
          "q": "求 $a$ 的值",
          "m": "解方程并检验 $a$ 落在对应的有效区间内。"
        }
      ],
      "idea": "第（1）问令 $x=0$ 得 $C$，用对称轴 $x=\\dfrac{5}{2}$ 得 $D$；第（2）问由对称性列 $AN^2=AM^2$ 与 $DN^2=DM^2$ 求出点 $M$ 关于 $AD$ 的对称点 $N(3,3)$，求直线 $DN$ 与抛物线联立得 $P$；第（3）①问直接写出 $a=1$ 时正方形四边并与抛物线联立验证；第（3）②问按 $a$ 的大小讨论正方形与抛物线的交点个数，确定只有 $\\sqrt{5}-2<a<1$ 时可能满足距离差为 $\\dfrac{5}{2}$，列方程解出 $a=\\dfrac{1}{2}$。",
      "steps": [
        {
          "title": "（1）求点 $C$，$D$ 的坐标",
          "work": [
            "在 $y=-ax^2+5ax+2$ 中，令 $x=0$，得 $y=2$，$\\therefore C(0,2)$",
            "抛物线的对称轴为直线 $x=-\\dfrac{5a}{2(-a)}=\\dfrac{5}{2}$",
            "$\\because CD\\parallel x$ 轴，$\\therefore$ 点 $C$ 与点 $D$ 关于直线 $x=\\dfrac{5}{2}$ 对称",
            "$\\therefore$ 点 $D$ 的横坐标为 $2\\times\\dfrac{5}{2}-0=5$，纵坐标为 $2$，即 $D(5,2)$"
          ],
          "why": "对称轴不含参数 $a$，纵坐标相等的点关于对称轴对称，直接得出 $D(5,2)$。"
        },
        {
          "title": "（2）求对称点 $N$ 的坐标，再联立求点 $P$",
          "work": [
            "当 $a=\\dfrac{1}{3}$ 时，抛物线表达式为 $y=-\\dfrac{1}{3}x^2+\\dfrac{5}{3}x+2$",
            "令 $y=0$，得 $-\\dfrac{1}{3}x^2+\\dfrac{5}{3}x+2=0$，两边同乘 $-3$ 得 $x^2-5x-6=0$",
            "$(x-6)(x+1)=0$，解得 $x_1=-1$，$x_2=6$",
            "$\\because$ 点 $A$ 在点 $B$ 的左侧，$\\therefore A(-1,0)$，$B(6,0)$",
            "设点 $M(4,0)$ 关于直线 $AD$ 的对称点为 $N(m,n)$（第一幅图中红色点），连接 $MN$ 交 $AD$ 于点 $Q$（红色虚线），连接 $AN$（蓝色虚线）",
            "由翻折的性质知，点 $N$ 在直线 $PD$ 上，且点 $A$，$D$ 在 $MN$ 的垂直平分线上",
            "$\\therefore AN=AM$，$DN=DM$（线段垂直平分线上的点到线段两端点的距离相等）",
            "$AM=4-(-1)=5$，由勾股定理得 $DM^2=(5-4)^2+(2-0)^2=1+4=5$",
            "过点 $N$ 分别向坐标轴作垂线，由勾股定理得",
            "$\\begin{cases}(m+1)^2+n^2=5^2=25\\\\(m-5)^2+(n-2)^2=5\\end{cases}$",
            "两式相减：$[(m+1)^2-(m-5)^2]+[n^2-(n-2)^2]=20$",
            "$(12m-24)+(4n-4)=20$（分别展开合并）",
            "$12m+4n=48$，两边同除以 $4$ 得 $n=12-3m$",
            "代入 $(m-5)^2+(n-2)^2=5$，得 $(m-5)^2+(10-3m)^2=5$",
            "$m^2-10m+25+100-60m+9m^2=5$（展开）",
            "$10m^2-70m+120=0$，两边同除以 $10$ 得 $m^2-7m+12=0$",
            "$(m-3)(m-4)=0$，解得 $m=3$ 或 $m=4$",
            "$m=4$ 对应点 $M(4,0)$ 本身（舍去），$\\therefore m=3$，$n=12-3\\times3=3$，即 $N(3,3)$",
            "设直线 $DN$（即直线 $PD$）为 $y=kx+b$，代入 $D(5,2)$，$N(3,3)$ 得 $\\begin{cases}5k+b=2\\\\3k+b=3\\end{cases}$",
            "解得 $k=-\\dfrac{1}{2}$，$b=\\dfrac{9}{2}$，故直线 $PD$ 为 $y=-\\dfrac{1}{2}x+\\dfrac{9}{2}$",
            "联立 $\\begin{cases}y=-\\dfrac{1}{3}x^2+\\dfrac{5}{3}x+2\\\\y=-\\dfrac{1}{2}x+\\dfrac{9}{2}\\end{cases}$，得 $-\\dfrac{1}{3}x^2+\\dfrac{5}{3}x+2=-\\dfrac{1}{2}x+\\dfrac{9}{2}$",
            "两边同乘 $-6$ 得 $2x^2-10x-12=3x-27$，即 $2x^2-13x+15=0$",
            "$(2x-3)(x-5)=0$，解得 $x_1=\\dfrac{3}{2}$，$x_2=5$（点 $D$ 横坐标，舍去）",
            "把 $x=\\dfrac{3}{2}$ 代入 $y=-\\dfrac{1}{2}x+\\dfrac{9}{2}$，得 $y=-\\dfrac{3}{4}+\\dfrac{9}{2}=\\dfrac{15}{4}$",
            "$\\therefore$ 点 $P$ 的坐标为 $\\left(\\dfrac{3}{2},\\dfrac{15}{4}\\right)$"
          ],
          "why": "翻折直线 $PD$ 到 $DM$，找直线上定点 $M$ 关于折痕 $AD$ 的对称点 $N$，用 $AN=AM$ 和 $DN=DM$ 列勾股方程就能直接算出 $N$，不用任何超纲公式。"
        },
        {
          "title": "（3）① 当 $a=1$ 时，逐边求所有交点坐标",
          "work": [
            "当 $a=1$ 时，抛物线为 $y=-x^2+5x+2$，$E(1,2)$，$F(5,2)$，正方形边长 $EF=5-1=4$",
            "向上作正方形 $EFGH$，得 $G(5,6)$，$H(1,6)$，四条边满足 $1\\le x\\le5$ 且 $2\\le y\\le6$",
            "下边 $EF$（$y=2$，$1\\le x\\le5$）：令 $-x^2+5x+2=2$ 得 $x=0$（舍去）或 $x=5$，得交点 $(5,2)$",
            "上边 $GH$（$y=6$，$1\\le x\\le5$）：令 $-x^2+5x+2=6$ 得 $x^2-5x+4=0$，解得 $x=1$ 或 $x=4$，均在 $[1,5]$ 内，得交点 $(1,6)$，$(4,6)$",
            "左边 $EH$（$x=1$，$2\\le y\\le6$）：代入 $x=1$ 得 $y=6$，即已求出的 $(1,6)$",
            "右边 $FG$（$x=5$，$2\\le y\\le6$）：代入 $x=5$ 得 $y=2$，即已求出的 $(5,2)$",
            "$\\therefore$ 所有交点坐标为 $(1,6)$，$(4,6)$，$(5,2)$"
          ],
          "why": "正方形的边是四条线段而不是直线，每条边解出交点后都要检验是否在边的范围内，并去掉顶点处重复计算的交点。"
        },
        {
          "title": "（3）② 分类讨论交点个数，确定唯一有效区间",
          "work": [
            "抛物线 $y=-ax^2+5ax+2$ 开口向下，对称轴为直线 $x=\\dfrac{5}{2}$，顶点纵坐标为 $y_{\\text{顶}}=\\dfrac{25}{4}a+2$",
            "注意 $a\\ne\\dfrac{1}{5}$（否则 $E$，$F$ 重合不能构成正方形），分 $0<a<\\dfrac{1}{5}$ 和 $a>\\dfrac{1}{5}$ 讨论：",
            "情况一：当 $0<a<\\dfrac{1}{5}$ 时，$\\dfrac{1}{a}>5$，点 $F(5,a+1)$ 在点 $E\\left(\\dfrac{1}{a},a+1\\right)$ 左侧，正方形横坐标范围是 $5\\le x\\le\\dfrac{1}{a}$",
            "因为对称轴 $x=\\dfrac{5}{2}<5$，抛物线在 $5\\le x\\le\\dfrac{1}{a}$ 上从 $y(5)=2$ 一直下降",
            "正方形下边纵坐标为 $y_{\\text{下}}=a+1>1$，因此正方形内的抛物线各点纵坐标都满足 $1<y\\le2$",
            "即便有两个交点，两个交点到 $x$ 轴的距离之差也小于 $2-1=1<\\dfrac{5}{2}$，不符合题意（舍去）",
            "情况二：当 $a>\\dfrac{1}{5}$ 时，$\\dfrac{1}{a}<5$，正方形边长为 $5-\\dfrac{1}{a}$，下边 $y_{\\text{下}}=a+1$，上边 $y_{\\text{上}}=a+1+\\left(5-\\dfrac{1}{a}\\right)=a+6-\\dfrac{1}{a}$",
            "把左边界 $x=\\dfrac{1}{a}$ 代入抛物线得 $y_1=-a\\cdot\\dfrac{1}{a^2}+5a\\cdot\\dfrac{1}{a}+2=7-\\dfrac{1}{a}$；右边界 $x=5$ 处 $y_2=2$",
            "比较左边界处抛物线与上边的高低：$y_{\\text{上}}-y_1=\\left(a+6-\\dfrac{1}{a}\\right)-\\left(7-\\dfrac{1}{a}\\right)=a-1$",
            "比较右边界处抛物线与下边的高低：$y_2-y_{\\text{下}}=2-(a+1)=1-a$",
            "① 当 $a=1$ 时，由第（3）①问知共有 $3$ 个交点，不符合“有且仅有两个交点”（舍去）",
            "② 当 $a>1$ 时，$\\dfrac{1}{a}<1<\\dfrac{5}{2}<5$，且 $y_{\\text{顶}}-y_{\\text{上}}=\\left(\\dfrac{25}{4}a+2\\right)-\\left(a+6-\\dfrac{1}{a}\\right)=\\dfrac{21}{4}a-4+\\dfrac{1}{a}>\\dfrac{21}{4}\\times1-4+0=\\dfrac{5}{4}>0$",
            "同时 $y_1<y_{\\text{上}}$ 且 $y_2=2<y_{\\text{下}}$，抛物线先从上边下方升至上边上方（穿过左边或下边 $1$ 次、上边 $1$ 次），再从上边上方降至下边下方（穿过上边 $1$ 次、下边 $1$ 次），共有 $4$ 个交点，不符合题意（舍去）",
            "③ 当 $\\dfrac{1}{5}<a<1$ 时，$y_1>y_{\\text{上}}$ 且 $y_2=2>y_{\\text{下}}$，抛物线在左边界上方、右边界处纵坐标为 $2$；要使右边界上的点 $D(5,2)$ 落在边 $FG$ 上且与上边 $GH$ 有交点，需 $y_{\\text{上}}>2$",
            "解 $a+6-\\dfrac{1}{a}>2$ 得 $a^2+4a-1>0$，结合 $a>0$ 得 $a>\\sqrt{5}-2$（当 $\\dfrac{1}{5}<a\\le\\sqrt{5}-2$ 时 $y_{\\text{上}}\\le2$，仅有 $0$ 个或 $1$ 个交点，舍去）",
            "当 $\\sqrt{5}-2<a<1$ 时，抛物线开口向下且 $y_1>y_{\\text{上}}>2=y_2>y_{\\text{下}}$，因此在 $\\dfrac{1}{a}\\le x\\le5$ 上抛物线恒高于下边 $EF$，不与左边 $EH$、下边 $EF$ 相交；抛物线从左边界上方降至右边界点 $D(5,2)$（低于上边 $GH$），故与上边 $GH$ 恰交于一点 $T$，与右边 $FG$ 恰交于点 $D(5,2)$（第二幅图中红色两点），共有 $2$ 个交点"
          ],
          "why": "把左、右边界处的函数值 $7-\\dfrac{1}{a}$ 和 $2$ 直接与正方形上下边作差，恰好都化简出 $a-1$，立刻把所有 $a>\\dfrac{1}{5}$ 的情形分得清清楚楚。"
        },
        {
          "title": "（3）② 列方程求 $a$ 的值并检验",
          "work": [
            "在 $\\sqrt{5}-2<a<1$ 条件下，两交点纵坐标分别是 $y_T=a+6-\\dfrac{1}{a}$ 和 $y_D=2$",
            "两个交点都在 $x$ 轴上方，它们到 $x$ 轴的距离之差为 $\\left(a+6-\\dfrac{1}{a}\\right)-2=\\dfrac{5}{2}$（第二幅图中绿色线段 $DG$）",
            "$a+4-\\dfrac{1}{a}=\\dfrac{5}{2}$",
            "$a+\\dfrac{3}{2}-\\dfrac{1}{a}=0$（移项合并）",
            "$2a^2+3a-2=0$（两边同乘 $2a$，$a>0$）",
            "$(2a-1)(a+2)=0$（因式分解）",
            "解得 $a_1=\\dfrac{1}{2}$，$a_2=-2$（不合 $a>0$，舍去）",
            "检验：$\\sqrt{5}-2\\approx0.236<\\dfrac{1}{2}<1$，$a=\\dfrac{1}{2}$ 满足全部条件",
            "$\\therefore a=\\dfrac{1}{2}$"
          ],
          "why": "求出正根后一定要回代检验是否满足 $\\sqrt{5}-2<a<1$，确认交点数确实是 $2$ 个。"
        }
      ],
      "crux": 4,
      "end": [
        5,
        "$\\therefore a=\\dfrac{1}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 415 298.23\"><line x1=\"24\" y1=\"228.35\" x2=\"391\" y2=\"228.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"103.24\" y1=\"274.23\" x2=\"103.24\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M391,228.35 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M103.24,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"42.77,274.96 44.83,269.57 46.89,264.25 48.94,258.99 51,253.81 53.06,248.69 55.12,243.64 57.18,238.66 59.24,233.75 61.3,228.9 63.36,224.12 65.42,219.41 67.48,214.77 69.54,210.19 71.6,205.69 73.65,201.25 75.71,196.87 77.77,192.57 79.83,188.33 81.89,184.16 83.95,180.06 86.01,176.03 88.07,172.07 90.13,168.17 92.19,164.34 94.25,160.58 96.31,156.88 98.36,153.26 100.42,149.7 102.48,146.21 104.54,142.78 106.6,139.43 108.66,136.14 110.72,132.92 112.78,129.77 114.84,126.69 116.9,123.67 118.96,120.72 121.02,117.84 123.07,115.03 125.13,112.28 127.19,109.61 129.25,107 131.31,104.45 133.37,101.98 135.43,99.57 137.49,97.24 139.55,94.97 141.61,92.76 143.67,90.63 145.73,88.56 147.78,86.56 149.84,84.63 151.9,82.76 153.96,80.97 156.02,79.24 158.08,77.58 160.14,75.99 162.2,74.46 164.26,73 166.32,71.61 168.38,70.29 170.44,69.04 172.49,67.85 174.55,66.73 176.61,65.68 178.67,64.7 180.73,63.79 182.79,62.94 184.85,62.16 186.91,61.45 188.97,60.8 191.03,60.23 193.09,59.72 195.15,59.28 197.2,58.91 199.26,58.6 201.32,58.36 203.38,58.19 205.44,58.09 207.5,58.06 209.56,58.09 211.62,58.19 213.68,58.36 215.74,58.6 217.8,58.91 219.85,59.28 221.91,59.72 223.97,60.23 226.03,60.8 228.09,61.45 230.15,62.16 232.21,62.94 234.27,63.79 236.33,64.7 238.39,65.68 240.45,66.73 242.51,67.85 244.56,69.04 246.62,70.29 248.68,71.61 250.74,73 252.8,74.46 254.86,75.99 256.92,77.58 258.98,79.24 261.04,80.97 263.1,82.76 265.16,84.63 267.22,86.56 269.27,88.56 271.33,90.63 273.39,92.76 275.45,94.97 277.51,97.24 279.57,99.57 281.63,101.98 283.69,104.45 285.75,107 287.81,109.61 289.87,112.28 291.93,115.03 293.98,117.84 296.04,120.72 298.1,123.67 300.16,126.69 302.22,129.77 304.28,132.92 306.34,136.14 308.4,139.43 310.46,142.78 312.52,146.21 314.58,149.7 316.64,153.26 318.69,156.88 320.75,160.58 322.81,164.34 324.87,168.17 326.93,172.07 328.99,176.03 331.05,180.06 333.11,184.16 335.17,188.33 337.23,192.57 339.29,196.87 341.35,201.25 343.4,205.69 345.46,210.19 347.52,214.77 349.58,219.41 351.64,224.12 353.7,228.9 355.76,233.75 357.82,238.66 359.88,243.64 361.94,248.69 364,253.81 366.06,258.99 368.11,264.25 370.17,269.57 372.23,274.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"36.51\" y1=\"236.69\" x2=\"349.3\" y2=\"132.43\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"114.71\" y1=\"46.42\" x2=\"343.87\" y2=\"161\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"257.55\" y1=\"253.38\" x2=\"324.27\" y2=\"119.92\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"270.06\" y1=\"228.35\" x2=\"228.35\" y2=\"103.24\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.53\" y1=\"228.35\" x2=\"228.35\" y2=\"103.24\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"387\" y=\"246.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"111.24\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"89.24\" y=\"244.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"241.62,168.33 239.09,160.74 246.67,158.21\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"254.89\" y1=\"198.66\" x2=\"264.37\" y2=\"195.49\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"243.52\" y1=\"132.94\" x2=\"234.03\" y2=\"136.1\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"61.53\" cy=\"228.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.53\" y=\"222.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"353.47\" cy=\"228.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.47\" y=\"222.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"103.24\" cy=\"144.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"86.24\" y=\"148.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"311.76\" cy=\"144.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306\" y=\"124\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"270.06\" cy=\"228.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"276.06\" y=\"244.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"165.8\" cy=\"71.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.8\" y=\"61.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"228.35\" cy=\"103.24\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"233.35\" y=\"95.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><circle cx=\"249.2\" cy=\"165.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"233\" y=\"188\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
          "caption": "第（2）问辅助线：作点 $M(4,0)$ 关于直线 $AD$ 的对称点 $N(3,3)$，直线 $DN$ 即直线 $PD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对称点连线 $MN\\perp AD$，垂足为 $Q$（$MQ=NQ$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "连接 $AN$（由对称性得 $AN=AM=5$，$DN=DM=\\sqrt{5}$）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 415 368.54\"><polygon points=\"172.66,237.7 312.03,237.7 312.03,98.33 172.66,98.33\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"24\" y1=\"307.38\" x2=\"391\" y2=\"307.38\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"79.75\" y1=\"344.54\" x2=\"79.75\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M391,307.38 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M79.75,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"37.94,337.81 39.91,331.14 41.89,324.55 43.86,318.05 45.83,311.63 47.81,305.29 49.78,299.04 51.76,292.87 53.73,286.79 55.71,280.79 57.68,274.88 59.65,269.04 61.63,263.3 63.6,257.63 65.58,252.05 67.55,246.56 69.53,241.14 71.5,235.81 73.48,230.57 75.45,225.41 77.42,220.33 79.4,215.34 81.37,210.43 83.35,205.61 85.32,200.87 87.3,196.21 89.27,191.64 91.24,187.15 93.22,182.74 95.19,178.42 97.17,174.18 99.14,170.03 101.12,165.96 103.09,161.97 105.07,158.07 107.04,154.25 109.01,150.52 110.99,146.87 112.96,143.3 114.94,139.82 116.91,136.42 118.89,133.11 120.86,129.88 122.83,126.73 124.81,123.67 126.78,120.69 128.76,117.79 130.73,114.98 132.71,112.26 134.68,109.61 136.66,107.05 138.63,104.58 140.6,102.19 142.58,99.88 144.55,97.66 146.53,95.52 148.5,93.46 150.48,91.49 152.45,89.6 154.42,87.8 156.4,86.08 158.37,84.44 160.35,82.89 162.32,81.42 164.3,80.03 166.27,78.73 168.24,77.52 170.22,76.38 172.19,75.34 174.17,74.37 176.14,73.49 178.12,72.69 180.09,71.98 182.07,71.35 184.04,70.8 186.01,70.34 187.99,69.97 189.96,69.67 191.94,69.46 193.91,69.34 195.89,69.29 197.86,69.34 199.83,69.46 201.81,69.67 203.78,69.97 205.76,70.34 207.73,70.8 209.71,71.35 211.68,71.98 213.66,72.69 215.63,73.49 217.6,74.37 219.58,75.34 221.55,76.38 223.53,77.52 225.5,78.73 227.48,80.03 229.45,81.42 231.42,82.89 233.4,84.44 235.37,86.08 237.35,87.8 239.32,89.6 241.3,91.49 243.27,93.46 245.25,95.52 247.22,97.66 249.19,99.88 251.17,102.19 253.14,104.58 255.12,107.05 257.09,109.61 259.07,112.26 261.04,114.98 263.01,117.79 264.99,120.69 266.96,123.67 268.94,126.73 270.91,129.88 272.89,133.11 274.86,136.42 276.84,139.82 278.81,143.3 280.78,146.87 282.76,150.52 284.73,154.25 286.71,158.07 288.68,161.97 290.66,165.96 292.63,170.03 294.6,174.18 296.58,178.42 298.55,182.74 300.53,187.15 302.5,191.64 304.48,196.21 306.45,200.87 308.43,205.61 310.4,210.43 312.37,215.34 314.35,220.33 316.32,225.41 318.3,230.57 320.27,235.81 322.25,241.14 324.22,246.56 326.19,252.05 328.17,257.63 330.14,263.3 332.12,269.04 334.09,274.88 336.07,280.79 338.04,286.79 340.01,292.87 341.99,299.04 343.96,305.29 345.94,311.63 347.91,318.05 349.89,324.55 351.86,331.14 353.84,337.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"172.66,237.7 312.03,237.7 312.03,98.33 172.66,98.33\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.03\" y1=\"214.47\" x2=\"312.03\" y2=\"98.33\" stroke=\"#16a34a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.75\" y1=\"214.47\" x2=\"312.03\" y2=\"214.47\" stroke=\"#e11d48\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"387\" y=\"325.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"87.75\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"65.75\" y=\"323.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"79.75\" cy=\"214.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"62.75\" y=\"218.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.03\" cy=\"214.47\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"320.03\" y=\"219.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"247.83\" cy=\"98.33\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"253.83\" y=\"90.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">T</text><circle cx=\"172.66\" cy=\"237.7\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"156.66\" y=\"251.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text><circle cx=\"312.03\" cy=\"237.7\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"297.03\" y=\"255.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"312.03\" cy=\"98.33\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"319.03\" y=\"92.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><circle cx=\"172.66\" cy=\"98.33\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"154.66\" y=\"112.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><text x=\"322.99\" y=\"160.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">5/2</text></svg>",
          "caption": "第（3）②问：当 $\\sqrt{5}-2<a<1$ 时，抛物线与正方形的边恰有两个交点 $D$ 和 $T$（图中以 $a=\\dfrac{1}{2}$ 为例）",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "以 $EF$ 为边向上作的正方形 $EFGH$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "抛物线与正方形边的两个交点 $D(5,2)$ 与 $T$ 及水平线 $CD$（$y=2$）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "两交点到 $x$ 轴的距离之差 $DG=y_T-2=\\dfrac{5}{2}$"
            }
          ]
        }
      ],
      "check": "代入 $a=\\dfrac{1}{2}$ 验证：抛物线为 $y=-\\dfrac{1}{2}x^2+\\dfrac{5}{2}x+2$，正方形 $E(2,1.5)$，$F(5,1.5)$，$G(5,4.5)$，$H(2,4.5)$。左边界 $x=2$ 处 $y=5>4.5$；右边界 $x=5$ 处 $y=2\\in(1.5,4.5)$ 得 $D(5,2)$；上边 $y=4.5$ 解得 $x=\\dfrac{5+\\sqrt{5}}{2}\\approx3.62\\in(2,5)$ 得 $T$（另一根 $\\approx1.38<2$ 舍去）；下边 $y=1.5$ 无 $[2,5]$ 内交点。恰有两个交点，纵坐标差 $4.5-2=2.5=\\dfrac{5}{2}$，完全正确。",
      "pitfalls": [
        "第（2）问解出 $m=3$ 或 $m=4$ 时忘了舍去原已知点 $M(4,0)$；或联立直线与抛物线后忘了舍去点 $D$ 的横坐标 $x=5$。",
        "第（3）②问漏掉对 $0<a<\\dfrac{1}{5}$ 和 $a>1$ 的排除说明，或者写正方形上边纵坐标时错写成 $a+1+\\left(5-\\dfrac{1}{a}\\right)=6-\\dfrac{1}{a}$（漏了前面的 $a$）。"
      ],
      "summary": "二次函数翻折与正方形交点压轴题：翻折直线找定点对称点并用等距列方程；图形交点分类讨论抓住左右边界函数值与正方形上下边的差值，分段数清交点个数再求解。"
    }
  }
};
