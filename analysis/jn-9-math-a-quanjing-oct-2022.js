/* 2022 年 10 月济南市市中区泉景中学九年级（上）第一次月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-quanjing-oct-2022"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "反比例函数图象上点的坐标特征",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$）的图象上，当且仅当横坐标与纵坐标的积 $xy=k$。判断一个点在不在反比例函数图象上时，直接把横、纵坐标相乘，看结果是否等于 $k$。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{8}{x}$",
          "m": "反比例系数 $k=8$，图象上任意一点的横、纵坐标相乘都等于 $8$。",
          "at": [
            [
              1,
              "图象上的点 $(x,y)$ 都满足 $xy=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "在反比例函数 $y=\\frac{8}{x}$ 图象上的是",
          "m": "把四个选项里点的横坐标和纵坐标相乘，找出积等于 $8$ 的那一项。"
        }
      ],
      "idea": "逐个计算四个选项中点的横、纵坐标乘积，乘积等于 $8$ 的点就在图象上。",
      "steps": [
        {
          "title": "计算各点横、纵坐标的积",
          "work": [
            "对于 $y=\\dfrac{8}{x}$，图象上的点 $(x,y)$ 都满足 $xy=8$",
            "点 $(-1,8)$：$(-1)\\times 8=-8\\ne 8$",
            "点 $(-2,4)$：$(-2)\\times 4=-8\\ne 8$",
            "点 $(1,7)$：$1\\times 7=7\\ne 8$",
            "点 $(2,4)$：$2\\times 4=8$，符合要求"
          ],
          "why": "直接算 $xy$ 是否等于 $8$，比代入算分数更快，也不容易漏看负号。"
        }
      ],
      "end": [
        1,
        "点 $(2,4)$：$2\\times 4=8$，符合要求"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "横、纵坐标异号，乘积是 $-8$，不是 $8$，只看数字 $1\\times 8=8$ 漏掉负号会错选。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "横、纵坐标异号，乘积是 $-8$，不是 $8$，漏掉 $-2$ 前面的负号会错选。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "横、纵坐标的积是 $7$，把乘法错当成加法 $1+7=8$ 会错选。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "横、纵坐标的积 $2\\times 4=8$，满足 $y=\\dfrac{8}{x}$。"
        }
      ],
      "pitfalls": [
        "只看数字的积是不是 $8$，忘记看正负号，会错选 A 或 B。"
      ],
      "summary": "判断点在不在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，直接算横坐标乘纵坐标是不是等于 $k$。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "比例的基本性质与设 $k$ 法",
          "content": "如果 $a:b=m:n$（$b\\ne 0$，$n\\ne 0$），那么两内项的积等于两外项的积，即 $na=mb$；也可以设 $a=mk$，$b=nk$（$k>0$，线段长为正数），把 $a$、$b$ 都换成含 $k$ 的式子来判断等式是否一定成立。"
        },
        {
          "name": "合比性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{m}{n}$，两边同时加 $1$，得 $\\dfrac{a+b}{b}=\\dfrac{m+n}{n}$。已知两条线段的比，求含 $a+b$ 的比值时用。"
        }
      ],
      "keys": [
        {
          "q": "已知线段 $a$、$b$",
          "m": "线段的长度都是正数，所以 $a>0$，$b>0$。",
          "at": [
            [
              1,
              "设 $a=5k$，$b=2k$（$k>0$）"
            ]
          ]
        },
        {
          "q": "$a:b=5:2$",
          "m": "只知道两条线段长度的比，不知道各自具体是多少，可以设 $a=5k$，$b=2k$。",
          "at": [
            [
              1,
              "$\\because a:b=5:2$"
            ]
          ]
        },
        {
          "q": "一定正确",
          "m": "不管 $k$ 取什么正数都要成立，只在某一个 $k$ 值下成立的不算。",
          "at": [
            [
              2,
              "不论 $k$ 取什么正数，结果都是 $\\dfrac{7}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列各式中一定正确的是",
          "m": "用 $a=5k$、$b=2k$ 代入各选项检验。"
        }
      ],
      "idea": "由 $a:b=5:2$ 设 $a=5k$、$b=2k$（$k>0$），代入四个式子看哪一个能消掉 $k$ 并且左右两边相等。",
      "steps": [
        {
          "title": "用同一个正数 $k$ 表示 $a$ 和 $b$",
          "work": [
            "$\\because a:b=5:2$，且 $a$、$b$ 是线段",
            "$\\therefore$ 设 $a=5k$，$b=2k$（$k>0$）"
          ],
          "why": "$a:b=5:2$ 只说明 $a$ 是 $5$ 份、$b$ 是 $2$ 份，每一份的长记作 $k$，这样不会误把 $a$ 当成 $5$、$b$ 当成 $2$。"
        },
        {
          "title": "检验 $\\dfrac{a+b}{b}$ 的值",
          "work": [
            "$\\dfrac{a+b}{b}=\\dfrac{5k+2k}{2k}$（代入 $a=5k$，$b=2k$）",
            "$=\\dfrac{7k}{2k}$（分子合并同类项）",
            "$=\\dfrac{7}{2}$（分子、分母同除以 $k$）",
            "不论 $k$ 取什么正数，结果都是 $\\dfrac{7}{2}$，所以 $\\dfrac{a+b}{b}=\\dfrac{7}{2}$ 一定正确"
          ],
          "why": "分子、分母里的 $k$ 可以约掉，结果是一个固定的数，所以对所有满足条件的线段都成立。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "所以 $\\dfrac{a+b}{b}=\\dfrac{7}{2}$ 一定正确"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $a:b=5:2$ 误当成 $a=5$、$b=2$ 会得到 $a+b=7$；实际上 $a+b=7k$，当 $k=2$ 时 $a+b=14$，不一定等于 $7$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "两内项之积等于两外项之积，由 $a:b=5:2$ 应得 $2a=5b$，把内项和外项乘反了才会写成 $5a=2b$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\dfrac{a}{b}=\\dfrac{5}{2}$ 两边加 $1$，得 $\\dfrac{a+b}{b}=\\dfrac{5}{2}+1=\\dfrac{7}{2}$，恒成立。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "代入 $a=5k$、$b=2k$ 得 $\\dfrac{5k+5}{2k+2}=\\dfrac{5(k+1)}{2(k+1)}=\\dfrac{5}{2}$，恒等于 $\\dfrac{5}{2}$，不等于 $1$。"
        }
      ],
      "pitfalls": [
        "把比例关系 $a:b=5:2$ 直接当成具体长度 $a=5$、$b=2$，会错选 A。",
        "记错比例的基本性质，把“内项积等于外项积”写成前项乘前项，会错选 B。"
      ],
      "summary": "已知 $a:b=m:n$ 判断等式是否恒成立，先设 $a=mk$、$b=nk$ 代入，能约掉 $k$ 且两边相等的才一定正确。"
    },
    "3": {
      "answer": "D",
      "knowledge": [
        {
          "name": "平行于三角形一边的直线截得的三角形相似",
          "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。题中出现三角形里有一条线段平行于底边时用。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "如果两个三角形的相似比是 $m:n$，那么面积的比是 $m^2:n^2$。求面积比时一定要把对应边的比平方。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "平行线能推出同位角相等，直接得到 $\\triangle ADE\\sim\\triangle ABC$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AD:BD=2:1$",
          "m": "题目给的是 $AD$ 和 $BD$ 的比，不是 $AD$ 和 $AB$ 的比，要先算出 $AD:AB$。",
          "at": [
            [
              1,
              "$\\because AD:BD=2:1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$S_{\\triangle ADE}$ 和 $S_{\\triangle ABC}$ 的比",
          "m": "先求相似比 $AD:AB$，再把相似比平方得到面积比。"
        }
      ],
      "idea": "先由 $AD:BD=2:1$ 求出对应边的比 $AD:AB$，再由 $DE\\parallel BC$ 证明相似，最后把相似比平方。",
      "steps": [
        {
          "title": "求相似比 $AD:AB$",
          "work": [
            "$\\because AD:BD=2:1$",
            "$\\therefore$ 设 $AD=2k$，$BD=k$（$k>0$）",
            "$\\therefore AB=AD+BD=2k+k=3k$（点 $D$ 在边 $AB$ 上）",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{2k}{3k}=\\dfrac{2}{3}$",
            "$\\because DE\\parallel BC$",
            "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似），相似比为 $\\dfrac{2}{3}$"
          ],
          "why": "$BD$ 不是 $\\triangle ABC$ 的边，$AB$ 才是和 $AD$ 对应的边，必须先求 $AD:AB$。"
        },
        {
          "title": "把相似比平方求面积比",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ABC$，相似比为 $\\dfrac{2}{3}$",
            "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{4}{9}$（相似三角形面积的比等于相似比的平方）"
          ],
          "why": "题目问的是面积比，不是周长比或边长比，要把 $\\dfrac{2}{3}$ 平方。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{4}{9}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\dfrac{2}{3}$ 是相似比 $AD:AB$，求面积比时忘记平方会错选。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{3}{4}$ 既不是相似比 $\\dfrac{2}{3}$，也不是面积比 $\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{4}{9}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\dfrac{4}{5}$ 是 $S_{\\triangle ADE}$ 与四边形 $DBCE$ 面积的比（$4:(9-4)$），题目问的是 $S_{\\triangle ADE}$ 与 $S_{\\triangle ABC}$ 的比。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "相似比是 $2:3$，面积比是 $2^2:3^2=\\dfrac{4}{9}$。"
        }
      ],
      "pitfalls": [
        "把 $AD:BD=2:1$ 直接当成相似比，忘了 $AB=AD+BD$。",
        "求出相似比 $\\dfrac{2}{3}$ 后忘了平方，会错选 A；或者误算成与梯形 $DBCE$ 的面积比，会错选 C。"
      ],
      "summary": "遇 $DE\\parallel BC$ 求面积比：先看清给的是 $AD:BD$ 还是 $AD:AB$，求出相似比后再平方。"
    },
    "4": {
      "answer": "B",
      "knowledge": [
        {
          "name": "一元二次方程的定义与根的判别式",
          "content": "一元二次方程 $Ax^2+Bx+C=0$ 必须满足二次项系数 $A\\ne 0$；判别式 $\\Delta=B^2-4AC$。当 $\\Delta>0$ 时有两个不相等的实数根，当 $\\Delta=0$ 时有两个相等的实数根，当 $\\Delta<0$ 时无实数根。"
        }
      ],
      "keys": [
        {
          "q": "一元二次方程",
          "m": "二次项系数不能为 $0$，即 $a-1\\ne 0$，得 $a\\ne 1$。",
          "at": [
            [
              1,
              "$\\therefore a-1\\ne 0$，即 $a\\ne 1$"
            ]
          ]
        },
        {
          "q": "$(a-1)x^2-2x+1=0$",
          "m": "方程各项系数分别是二次项系数 $a-1$、一次项系数 $-2$、常数项 $1$。",
          "at": [
            [
              2,
              "$\\therefore\\Delta=(-2)^2-4(a-1)\\times 1<0$"
            ]
          ]
        },
        {
          "q": "无实数根",
          "m": "要求根的判别式 $\\Delta<0$，注意不是 $\\Delta>0$ 或 $\\Delta\\ge 0$。",
          "at": [
            [
              2,
              "$\\because$ 方程无实数根"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a$ 的取值范围",
          "m": "联立二次项系数不为 $0$ 和 $\\Delta<0$，求出 $a$ 的范围。"
        }
      ],
      "idea": "先根据一元二次方程的定义写出 $a-1\\ne 0$，再由无实数根列不等式 $\\Delta<0$ 求解，最后把两个条件合在一起。",
      "steps": [
        {
          "title": "检查二次项系数",
          "work": [
            "$\\because$ 方程 $(a-1)x^2-2x+1=0$ 是关于 $x$ 的一元二次方程",
            "$\\therefore a-1\\ne 0$，即 $a\\ne 1$（一元二次方程的二次项系数不能为 $0$）"
          ],
          "why": "含字母的二次项系数必须先保证不为 $0$，养成先检查的习惯。"
        },
        {
          "title": "列判别式不等式并求解",
          "work": [
            "$\\because$ 方程无实数根",
            "$\\therefore\\Delta=(-2)^2-4(a-1)\\times 1<0$（方程无实数根时判别式小于 $0$）",
            "$4-4a+4<0$（计算 $(-2)^2=4$，去括号 $-4(a-1)=-4a+4$）",
            "$8-4a<0$（合并常数项）",
            "$-4a<-8$（移项）",
            "$a>2$（两边同除以 $-4$，不等号方向改变）",
            "$\\because a>2$ 已经满足 $a\\ne 1$",
            "$\\therefore a$ 的取值范围是 $a>2$"
          ],
          "why": "把判别式小于 $0$ 化简为一元一次不等式，解出后与 $a\\ne 1$ 取公共部分。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore a$ 的取值范围是 $a>2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把“无实数根”误列成 $\\Delta>0$，或者两边同除以 $-4$ 时忘记改变不等号方向，都会错得 $a<2$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $\\Delta=8-4a<0$ 解得 $a>2$，且此时 $a-1>1\\ne 0$，全部条件都满足。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "取 $a=-3$（满足 $a<-2$）代入方程得 $-4x^2-2x+1=0$，此时 $\\Delta=(-2)^2-4\\times(-4)\\times 1=20>0$，方程有两个不相等的实数根，不满足无实数根。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$a<2$ 且 $a\\ne 1$ 对应的是“有两个不相等的实数根”（$\\Delta>0$ 且 $a-1\\ne 0$），与“无实数根”正好相反。"
        }
      ],
      "check": "取 $a=3$ 代入方程得 $2x^2-2x+1=0$，判别式 $\\Delta=4-8=-4<0$，无实数根；取 $a=0$ 代入得 $-x^2-2x+1=0$，$\\Delta=4+4=8>0$，有实数根，说明 $a>2$ 正确。",
      "pitfalls": [
        "解不等式 $-4a<-8$ 时，两边同除以负数 $-4$ 忘记改变不等号方向，会错选 A。",
        "没有看清“无实数根”，按“有两个不相等的实数根”来算，会错选 D。"
      ],
      "summary": "已知一元二次方程根的情况求字母范围：先保二次项系数不为 $0$，再看根的个数定 $\\Delta$ 的符号，解不等式除以负数要变号。"
    },
    "5": {
      "answer": "A",
      "knowledge": [
        {
          "name": "反比例函数求值与增减性",
          "content": "已知反比例函数表达式和点的横坐标，直接代入就能算出纵坐标并比较大小；也可以看 $k$ 的符号：$k<0$ 时图象在第二、四象限，第二象限内 $y>0$，第四象限内 $y<0$，且在每个象限内 $y$ 随 $x$ 的增大而增大。"
        }
      ],
      "keys": [
        {
          "q": "$y=-\\frac{2}{x}$",
          "m": "表达式里没有未知系数，把每个点的横坐标代入就能直接算出纵坐标。",
          "at": [
            [
              1,
              "分别代入 $y=-\\dfrac{2}{x}$"
            ]
          ]
        },
        {
          "q": "$A(-2, y_1)$，$B(2, y_2)$，$C(3, y_3)$",
          "m": "三个点的横坐标分别是 $-2$、$2$、$3$，其中点 $A$ 在第二象限，点 $B$、$C$ 在第四象限。",
          "at": [
            [
              1,
              "当 $x=-2$ 时"
            ],
            [
              1,
              "当 $x=2$ 时"
            ],
            [
              1,
              "当 $x=3$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1$，$y_2$，$y_3$ 的大小关系",
          "m": "算出三个具体的数后，按从小到大排列。"
        }
      ],
      "idea": "函数解析式和三个点的横坐标都已知，直接代入算出 $y_1$、$y_2$、$y_3$ 的值，再比较大小。",
      "steps": [
        {
          "title": "分别代入求 $y_1$、$y_2$、$y_3$",
          "work": [
            "把 $x=-2$、$x=2$、$x=3$ 分别代入 $y=-\\dfrac{2}{x}$：",
            "当 $x=-2$ 时，$y_1=-\\dfrac{2}{-2}=1$",
            "当 $x=2$ 时，$y_2=-\\dfrac{2}{2}=-1$",
            "当 $x=3$ 时，$y_3=-\\dfrac{2}{3}$"
          ],
          "why": "直接算出具体数值最稳妥，不会因为跨象限错用增减性。"
        },
        {
          "title": "按从小到大比较三个数",
          "work": [
            "$\\because -1 < -\\dfrac{2}{3} < 1$（两个负数比较，绝对值大的反而小；负数小于正数）",
            "$\\therefore y_2 < y_3 < y_1$"
          ],
          "why": "先比两个负数 $-1$ 和 $-\\dfrac{2}{3}$，再与正数 $1$ 比较，顺序一目了然。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore y_2 < y_3 < y_1$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$-1 < -\\dfrac{2}{3} < 1$，即 $y_2 < y_3 < y_1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "比较两个负数 $-1$ 和 $-\\dfrac{2}{3}$ 时，误以为 $-\\dfrac{2}{3}$ 比 $-1$ 小，或者误把 $k<0$ 记成“在每个象限内 $y$ 随 $x$ 增大而减小”，都会错选。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把正数 $y_1=1$ 排在了负数 $y_2=-1$ 的左边，符号弄反了。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只看横坐标 $-2 < 2 < 3$，忘记反比例函数不是在所有实数上一直增大，跨象限错用“$y$ 随 $x$ 增大而增大”会错选。"
        }
      ],
      "check": "用图象增减性验一遍：$k=-2<0$，点 $A$ 横坐标 $-2<0$ 在第二象限，所以 $y_1>0$；点 $B$、$C$ 横坐标 $2<3$ 都在第四象限，$y<0$ 且 $y$ 随 $x$ 增大而增大，所以 $y_2<y_3<0<y_1$，一致。",
      "pitfalls": [
        "不区分象限，看到 $k=-2<0$ 就直接由 $-2<2<3$ 得出 $y_1<y_2<y_3$，会错选 D。",
        "两个负数比大小时忘记“绝对值大的反而小”，错把 $-\\dfrac{2}{3}$ 当成比 $-1$ 小，会错选 B。"
      ],
      "summary": "已知具体解析式和横坐标比较反比例函数值：直接代入算出数再比较，跨象限绝不直接用增减性。"
    },
    "6": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一次函数图象与 $a$、$b$ 符号的关系",
          "content": "直线 $y=ax+b$ 从左往右上升时 $a>0$，下降时 $a<0$；与 $y$ 轴交在正半轴时 $b>0$，交在负半轴时 $b<0$。看直线就能定出 $a$ 和 $b$ 的正负。"
        },
        {
          "name": "反比例函数图象与系数符号的关系",
          "content": "双曲线 $y=\\dfrac{k}{x}$ 在 $k>0$ 时位于第一、三象限，在 $k<0$ 时位于第二、四象限。本题中 $k=ab$，当 $a$、$b$ 同号时 $ab>0$，异号时 $ab<0$。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{ab}{x}$",
          "m": "双曲线在第一、三象限说明 $ab>0$，在第二、四象限说明 $ab<0$。",
          "at": [
            [
              1,
              "算出 $ab$ 的正负"
            ],
            [
              2,
              "与双曲线位于第二、四象限（要求 $ab<0$）一致"
            ]
          ]
        },
        {
          "q": "$y=ax+b$",
          "m": "由直线的升降定 $a$ 的正负，由直线与 $y$ 轴的交点位置定 $b$ 的正负。",
          "at": [
            [
              1,
              "先看直线 $y=ax+b$ 的走向和与 $y$ 轴的交点"
            ]
          ]
        },
        {
          "q": "四幅题图中的直线与双曲线位置",
          "src": "题图",
          "m": "逐幅图从直线推出 $ab$ 的符号，再核对双曲线所在的象限。",
          "at": [
            [
              2,
              "图 A 中直线从左往右上升、交 $y$ 轴负半轴"
            ],
            [
              2,
              "图 D 中直线从左往右上升、交 $y$ 轴负半轴"
            ]
          ]
        },
        {
          "goal": true,
          "q": "大致图象可能是",
          "m": "找出直线推出的 $ab$ 符号与双曲线所在象限不矛盾的那一幅图。"
        }
      ],
      "idea": "逐项先由直线定出 $a$、$b$ 的正负并算出 $ab$ 的符号，再看是否与同一幅图中双曲线所在的象限一致。",
      "steps": [
        {
          "title": "明确判断方法",
          "work": [
            "先看直线 $y=ax+b$ 的走向和与 $y$ 轴的交点，确定 $a$、$b$ 的正负",
            "再算出 $ab$ 的正负（同号得正，异号得负）",
            "最后核对双曲线 $y=\\dfrac{ab}{x}$：$ab>0$ 应在第一、三象限，$ab<0$ 应在第二、四象限"
          ],
          "why": "一次函数一条直线就能同时定出 $a$ 和 $b$ 两个符号，再回头验双曲线最省事。"
        },
        {
          "title": "逐图检验四个选项",
          "work": [
            "图 A 中直线从左往右上升、交 $y$ 轴负半轴，得 $a>0$，$b<0$，所以 $ab<0$；但双曲线在第一、三象限（要求 $ab>0$），矛盾",
            "图 B 中直线从左往右下降、交 $y$ 轴负半轴，得 $a<0$，$b<0$，所以 $ab>0$；但双曲线在第二、四象限（要求 $ab<0$），矛盾",
            "图 C 中直线从左往右下降、交 $y$ 轴正半轴，得 $a<0$，$b>0$，所以 $ab<0$；但双曲线在第一、三象限（要求 $ab>0$），矛盾",
            "图 D 中直线从左往右上升、交 $y$ 轴负半轴，得 $a>0$，$b<0$，所以 $ab<0$，与双曲线位于第二、四象限（要求 $ab<0$）一致"
          ],
          "why": "逐幅图写出 $a$、$b$、$ab$ 的正负，就能确保不会看花眼。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "与双曲线位于第二、四象限（要求 $ab<0$）一致"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直线给出 $a>0$、$b<0$，所以 $ab<0$，而双曲线画在了第一、三象限（$ab>0$），互相矛盾。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直线给出 $a<0$、$b<0$，负负得正应有 $ab>0$，而双曲线画在了第二、四象限（$ab<0$），互相矛盾。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "直线给出 $a<0$、$b>0$，所以 $ab<0$，而双曲线画在了第一、三象限（$ab>0$），互相矛盾。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "直线给出 $a>0$、$b<0$，得 $ab<0$，与第二、四象限的双曲线完全吻合。"
        }
      ],
      "pitfalls": [
        "把直线和 $x$ 轴的交点当成 $b$ 的符号，其实 $b$ 看的是直线与 $y$ 轴的交点在原点上方还是下方。",
        "图 B 中看到 $a<0$、$b<0$ 就误以为 $ab<0$，忘记两个负数相乘得正数。"
      ],
      "summary": "一次函数与反比例函数共存题：先由直线定 $a$、$b$ 的符号，再算 $ab$ 的正负去核对双曲线所在象限。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "坡比（坡度）的定义",
          "content": "斜坡的铅直高度与水平宽度的比叫作坡比（坡度），记作 $i=\\dfrac{\\text{铅直高度}}{\\text{水平宽度}}$。题中出现“坡比是 $1:2$”时，先分清哪条边是铅直高度、哪条边是水平宽度。"
        },
        {
          "name": "等腰直角三角形与勾股定理",
          "content": "有一个角是 $45^\\circ$ 的直角三角形是等腰直角三角形，两条直角边相等；在直角三角形中，两条直角边的平方和等于斜边的平方。"
        }
      ],
      "keys": [
        {
          "q": "层高 $AB$ 为 $6\\text{m}$",
          "m": "铅直高度 $AB=6\\text{m}$，而且题图里标注了 $\\angle B=90^\\circ$。",
          "at": [
            [
              1,
              "$AB=6\\text{m}$"
            ],
            [
              2,
              "$\\dfrac{6}{BD}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$\\angle ACB$ 为 $45^\\circ$",
          "m": "$\\triangle ABC$ 是等腰直角三角形，由此可以算出改造前的扶梯长 $AC$。",
          "at": [
            [
              1,
              "$\\because\\angle B=90^\\circ$，$\\angle ACB=45^\\circ$"
            ]
          ]
        },
        {
          "q": "改造后扶梯 $AD$ 的坡比是 $1:2$",
          "m": "铅直高度 $AB$ 与水平宽度 $BD$ 的比是 $1:2$，据此先求 $BD$，再求 $AD$。",
          "at": [
            [
              2,
              "$\\because$ 扶梯 $AD$ 的坡比是 $1:2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "改造后扶梯 $AD$ 相比改造前 $AC$ 增加的长度",
          "m": "求出 $AD$ 和 $AC$ 后，计算 $AD-AC$。"
        }
      ],
      "idea": "先在 $\\text{Rt}\\triangle ABC$ 中求 $AC$，再由坡比求出 $BD$ 并在 $\\text{Rt}\\triangle ABD$ 中用勾股定理求 $AD$，最后算 $AD-AC$。",
      "steps": [
        {
          "title": "求改造前扶梯 $AC$ 的长",
          "work": [
            "由题图知 $\\angle B=90^\\circ$，且 $AB=6\\text{m}$",
            "$\\because\\angle B=90^\\circ$，$\\angle ACB=45^\\circ$",
            "$\\therefore\\angle BAC=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore BC=AB=6\\text{m}$（等角对等边）",
            "$\\therefore AC=\\sqrt{AB^2+BC^2}=\\sqrt{6^2+6^2}=\\sqrt{72}=6\\sqrt{2}\\text{m}$（勾股定理）"
          ],
          "why": "$\\triangle ABC$ 已知直角、一个 $45^\\circ$ 角和一条直角边，可以直接求出斜边 $AC$。"
        },
        {
          "title": "由坡比求 $BD$，再用勾股定理求 $AD$",
          "work": [
            "$\\because$ 扶梯 $AD$ 的坡比是 $1:2$",
            "$\\therefore\\dfrac{AB}{BD}=\\dfrac{1}{2}$（坡比等于铅直高度与水平宽度的比）",
            "$\\dfrac{6}{BD}=\\dfrac{1}{2}$（代入 $AB=6\\text{m}$）",
            "$BD=12\\text{m}$（交叉相乘）",
            "在 $\\text{Rt}\\triangle ABD$ 中，$AD=\\sqrt{AB^2+BD^2}=\\sqrt{6^2+12^2}=\\sqrt{36+144}=\\sqrt{180}=6\\sqrt{5}\\text{m}$（勾股定理）"
          ],
          "why": "坡比给出的是 $AB$ 与 $BD$ 的比，不是 $AB$ 与斜坡 $AD$ 的比，所以要先算 $BD$ 再用勾股定理求 $AD$。"
        },
        {
          "title": "求增加的长度",
          "work": [
            "$AD-AC=(6\\sqrt{5}-6\\sqrt{2})\\text{m}$"
          ],
          "why": "题目问的是改造后扶梯相比改造前增加的长度，即斜坡 $AD$ 减斜坡 $AC$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$AD-AC=(6\\sqrt{5}-6\\sqrt{2})\\text{m}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$6\\text{m}$ 是水平宽度增加的长度 $BD-BC=12-6=6\\text{m}$，不是扶梯斜坡长度的增加量。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把坡比 $1:2$ 误当成 $AB:AD=1:2$，会误算出 $AD=12\\text{m}$，从而错得 $(12-6\\sqrt{2})\\text{m}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把改造后的 $AD$ 错算成 $4\\sqrt{3}\\text{m}$，又用改造前的 $AC=6\\sqrt{2}\\text{m}$ 去减，改造后坡度变缓，扶梯应比原来更长（应算 $AD-AC$）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "改造前 $AC=6\\sqrt{2}\\text{m}$，改造后 $AD=6\\sqrt{5}\\text{m}$，增加了 $(6\\sqrt{5}-6\\sqrt{2})\\text{m}$。"
        }
      ],
      "pitfalls": [
        "把坡比 $1:2$ 误解为“高度与斜坡长度之比”，算出 $AD=12\\text{m}$，会错选 B。",
        "把“扶梯增加的长度”算成水平距离 $CD=BD-BC=6\\text{m}$，会错选 A。"
      ],
      "summary": "遇坡比先记住“铅直高度比水平宽度”，求出两条直角边后，再用勾股定理算斜坡长。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "位似图形的性质",
          "content": "位似图形是特殊的相似图形，每一组对应点到位似中心的距离之比都等于相似比，且每组对应点与位似中心都在同一条直线上。"
        },
        {
          "name": "数轴（或 $x$ 轴）上两点间的距离与坐标",
          "content": "点 $C$ 的横坐标为 $1$，在点 $C$ 右侧距离为 $d$ 的点横坐标是 $1+d$，在点 $C$ 左侧距离为 $d$ 的点横坐标是 $1-d$。"
        }
      ],
      "keys": [
        {
          "q": "点 $C$ 的坐标是 $(1, 0)$",
          "m": "位似中心不是原点，而是 $(1,0)$，不能直接把 $a$ 乘 $-2$。",
          "at": [
            [
              2,
              "点 $C$ 的横坐标是 $1$"
            ],
            [
              2,
              "点 $N$ 在点 $C(1,0)$ 的左侧"
            ]
          ]
        },
        {
          "q": "在 $x$ 轴的下方作 $\\triangle ABC$ 的位似图形 $\\triangle A'B'C$",
          "m": "两个三角形在位似中心 $C$ 的两侧，所以点 $B'$ 和点 $B$ 也在点 $C$ 的左右两侧。",
          "at": [
            [
              1,
              "点 $B$、$C$、$B'$ 在同一条直线上，且点 $B$ 与点 $B'$ 在点 $C$ 的两侧"
            ]
          ]
        },
        {
          "q": "放大到原来的 $2$ 倍",
          "m": "相似比是 $2:1$，所以 $B'C=2BC$，对应水平距离 $CN=2CM$。",
          "at": [
            [
              1,
              "$\\dfrac{B'C}{BC}=2$"
            ]
          ]
        },
        {
          "q": "点 $B$ 的横坐标是 $a$",
          "m": "垂足 $M$ 的横坐标就是 $a$，在题图位置下 $CM=a-1$。",
          "at": [
            [
              2,
              "$\\therefore CM=a-1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $B$ 的对应点 $B'$ 的横坐标",
          "m": "垂足 $N$ 的横坐标就是点 $B'$ 的横坐标。"
        }
      ],
      "idea": "过点 $B$、$B'$ 分别向 $x$ 轴作垂线，证明所得两个直角三角形相似，利用水平距离变成原来的 $2$ 倍且方向相反求出点 $B'$ 的横坐标。",
      "steps": [
        {
          "title": "作垂线，证 $\\triangle B'CN\\sim\\triangle BCM$",
          "work": [
            "过点 $B$ 作 $BM\\perp x$ 轴于点 $M$（图中红色虚线），过点 $B'$ 作 $B'N\\perp x$ 轴于点 $N$（图中蓝色虚线）",
            "$\\therefore\\angle BMC=\\angle B'NC=90^\\circ$（垂直的定义）",
            "$\\because\\triangle A'B'C$ 与 $\\triangle ABC$ 关于点 $C$ 位似，且在 $x$ 轴下方放大到原来的 $2$ 倍",
            "$\\therefore$ 点 $B$、$C$、$B'$ 在同一条直线上，且点 $B$ 与点 $B'$ 在点 $C$ 的两侧，$\\dfrac{B'C}{BC}=2$（位似图形的性质）",
            "$\\therefore\\angle B'CN=\\angle BCM$（对顶角相等）",
            "$\\therefore\\triangle B'CN\\sim\\triangle BCM$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CN}{CM}=\\dfrac{B'C}{BC}=2$（相似三角形的对应边成比例）",
            "$\\therefore CN=2CM$"
          ],
          "why": "求点的横坐标就是看点到 $y$ 轴或点 $C$ 的水平距离，向 $x$ 轴作垂线就能把斜边比 $B'C:BC$ 转化成水平距离比 $CN:CM$。"
        },
        {
          "title": "由点 $C$ 的横坐标算点 $B'$ 的横坐标",
          "work": [
            "按题图位置，点 $M$ 在点 $C$ 的右侧，点 $C$ 的横坐标是 $1$，点 $M$ 的横坐标是 $a$",
            "$\\therefore CM=a-1$",
            "$\\therefore CN=2CM=2(a-1)$",
            "$\\because$ 点 $N$ 在点 $C(1,0)$ 的左侧",
            "$\\therefore$ 点 $N$ 的横坐标为 $1-2(a-1)$",
            "$1-2(a-1)=1-2a+2=3-2a$（去括号、合并同类项）",
            "$\\because B'N\\perp x$ 轴，点 $B'$ 与点 $N$ 横坐标相同",
            "$\\therefore$ 点 $B'$ 的横坐标是 $3-2a$"
          ],
          "why": "从点 $C$ 的横坐标 $1$ 出发向左走 $2(a-1)$ 个单位，就是用 $1$ 减去 $2(a-1)$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 点 $B'$ 的横坐标是 $3-2a$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 362.95\"><polygon points=\"329.68,98.11 246.32,139.79 329.68,139.79\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"79.58,223.16 246.32,139.79 79.58,139.79\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"139.79\" x2=\"376\" y2=\"139.79\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"338.95\" x2=\"200\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,139.79 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M200,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"283.37,56.42 329.68,98.11 246.32,139.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"172.21,306.53 79.58,223.16 246.32,139.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"329.68\" y1=\"98.11\" x2=\"329.68\" y2=\"139.79\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.58\" y1=\"223.16\" x2=\"79.58\" y2=\"139.79\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"157.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"208\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"186\" y=\"155.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"329.68,131.79 321.68,131.79 321.68,139.79\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"79.58,148.79 88.58,148.79 88.58,139.79\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"283.37\" cy=\"56.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"278.37\" y=\"48.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"329.68\" cy=\"98.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336.68\" y=\"94.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"246.32\" cy=\"139.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"232.32\" y=\"131.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"252.32\" y=\"155.79\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><circle cx=\"172.21\" cy=\"306.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150\" y=\"323\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A'</text><circle cx=\"79.58\" cy=\"223.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"57.58\" y=\"228.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B'</text><circle cx=\"329.68\" cy=\"139.79\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"323.68\" y=\"157.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"79.58\" cy=\"139.79\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"73.58\" y=\"131.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text></svg>",
          "caption": "过点 $B$、$B'$ 分别作 $x$ 轴的垂线，构造相似三角形 $\\triangle BCM$ 与 $\\triangle B'CN$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $BM$ 及 $\\triangle BCM$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $B'N$ 及 $\\triangle B'CN$（与 $\\triangle BCM$ 相似，相似比为 $2:1$）"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把位似中心误当成原点 $(0,0)$，直接用 $a$ 乘 $-2$ 会错得 $-2a$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把异侧误当成同侧且漏加点 $C$ 的横坐标 $1$，算成 $2(a-1)=2a-2$ 会错选。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $1-2(a-1)=3-2a$ 得到点 $B'$ 的横坐标是 $3-2a$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "算成了 $2(a-1)-1=2a-3$，把左右方向减反了。"
        }
      ],
      "check": "用平移法验一遍：把整个图形向左平移 $1$ 个单位，位似中心 $C(1,0)$ 移到原点 $(0,0)$，点 $B$ 横坐标变成 $a-1$；关于原点异侧放大 $2$ 倍，横坐标变成 $-2(a-1)=2-2a$；再向右平移 $1$ 个单位移回原位，横坐标变成 $(2-2a)+1=3-2a$，而且无论 $a$ 大于、等于还是小于 $1$ 都成立。",
      "pitfalls": [
        "没看清位似中心是 $C(1,0)$ 而不是原点 $O$，直接把横坐标乘 $-2$，会错选 A。",
        "去括号 $1-2(a-1)$ 时，把 $-2\\times(-1)$ 算成 $-2$，错得 $-1-2a$。"
      ],
      "summary": "位似中心不是原点时，先作垂线用相似（或先平移到原点、缩放后再平移回去），别直接拿坐标乘相似比。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。直角三角形中出现平行线和等角的余角时，常能找到相似的直角三角形。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。写比例式时要按对应顶点的顺序一一对齐。"
        }
      ],
      "keys": [
        {
          "q": "直角三角形 $ABC$ 中，$\\angle C=90^\\circ$",
          "m": "两个锐角互余，即 $\\angle A+\\angle B=90^\\circ$，这能把左边小三角形的角和右边小三角形的角联系起来。",
          "at": [
            [
              1,
              "$\\because$ 在 $\\triangle ABC$ 中，$\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "边长分别为 $a$，$b$，$c$",
          "m": "结合题图，三个正方形紧挨着放在斜边 $AB$ 上，顶边都平行于 $AB$，在中间正方形左右两侧形成两个小直角三角形。",
          "at": [
            [
              1,
              "由正方形的性质得 $DE\\parallel AB$，$FG\\parallel AB$"
            ],
            [
              2,
              "$EP=c-a=c-2$，$QF=c-b=c-3$"
            ]
          ]
        },
        {
          "q": "$a=2$，$b=3$",
          "m": "代入两个小直角三角形的边长，就能列出只含 $c$ 的方程。",
          "at": [
            [
              2,
              "代入 $DE=2$，$EP=c-2$，$QF=c-3$，$FG=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$c$ 值为",
          "m": "解出含 $c$ 的方程，取正数解。"
        }
      ],
      "idea": "给中间正方形左右两侧的两个小直角三角形标上字母，证明它们相似，再用对应边成比例列出关于 $c$ 的方程。",
      "steps": [
        {
          "title": "标字母，证明 $\\triangle DEP\\sim\\triangle QFG$",
          "work": [
            "按图解标出顶点：中间正方形的左上、右上顶点为 $P$、$Q$；左边正方形的左上、右上顶点为 $D$、$E$；右边正方形的左上、右上顶点为 $F$、$G$",
            "由正方形的性质得 $DE\\parallel AB$，$FG\\parallel AB$，$\\angle DEP=\\angle QFG=90^\\circ$",
            "$\\therefore\\angle PDE=\\angle A$，$\\angle QGF=\\angle B$（两直线平行，同位角相等）",
            "$\\because$ 在 $\\triangle ABC$ 中，$\\angle C=90^\\circ$",
            "$\\therefore\\angle A+\\angle B=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle PDE+\\angle QGF=90^\\circ$（等量代换）",
            "$\\because$ 在 $\\text{Rt}\\triangle QFG$ 中，$\\angle FQG+\\angle QGF=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle PDE=\\angle FQG$（同角的余角相等）",
            "又 $\\because\\angle DEP=\\angle QFG=90^\\circ$",
            "$\\therefore\\triangle DEP\\sim\\triangle QFG$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个阴影直角三角形的直角边恰好把 $a$、$b$、$c$ 全装进去了，利用 $\\angle A+\\angle B=90^\\circ$ 就能证出它们相似。"
        },
        {
          "title": "列比例式求 $c$",
          "work": [
            "$\\because\\triangle DEP\\sim\\triangle QFG$",
            "$\\therefore\\dfrac{DE}{QF}=\\dfrac{EP}{FG}$（相似三角形的对应边成比例）",
            "由三个正方形的边长分别是 $a=2$、$b=3$、$c$，得 $DE=a=2$，$FG=b=3$，$EP=c-a=c-2$，$QF=c-b=c-3$",
            "代入 $DE=2$，$EP=c-2$，$QF=c-3$，$FG=3$，得 $\\dfrac{2}{c-3}=\\dfrac{c-2}{3}$",
            "$(c-2)(c-3)=6$（交叉相乘）",
            "$c^2-5c+6=6$（多项式相乘展开）",
            "$c^2-5c=0$（两边都减 $6$）",
            "$c(c-5)=0$（提公因式）",
            "$c_1=0$，$c_2=5$",
            "$\\because c$ 是正方形的边长，$c>0$",
            "$\\therefore c=5$"
          ],
          "why": "注意对应关系：$DE$（水平边）对应 $QF$（竖直边），$EP$（竖直边）对应 $FG$（水平边），交叉相乘后常数项 $6$ 刚好消掉。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore c=5$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 241.29\"><polygon points=\"73.47,154.96 116.36,154.96 116.36,90.62\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"223.58,90.62 223.58,133.51 287.91,133.51\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"44.87,197.84 384.41,197.84 149.35,41.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"73.47,197.84 116.36,197.84 116.36,154.96 73.47,154.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"116.36,197.84 223.58,197.84 223.58,90.62 116.36,90.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223.58,197.84 287.91,197.84 287.91,133.51 223.58,133.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"144.35,48.62 151.84,53.62 156.84,46.13\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"108.36,154.96 108.36,146.96 116.36,146.96\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"223.58,125.51 231.58,125.51 231.58,133.51\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M81.79,142.47 A15,15 0 0,1 88.47,154.96\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M236.06,98.94 A15,15 0 0,1 223.58,105.62\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"29.87\" y=\"203.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"391.41\" y=\"203.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"144.35\" y=\"33.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"54.47\" y=\"152.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><text x=\"121.36\" y=\"166.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"101.36\" y=\"86.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"229.58\" y=\"84.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text><text x=\"208.58\" y=\"145.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><text x=\"294.91\" y=\"131.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><text x=\"83.91\" y=\"181.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">a=2</text><text x=\"165.97\" y=\"149.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">c</text><text x=\"244.74\" y=\"170.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">b=3</text></svg>",
          "caption": "标出中间正方形左右两侧的直角三角形 $\\triangle DEP$ 和 $\\triangle QFG$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle DEP$（$DE=2$，$EP=c-2$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle QFG$（$QF=c-3$，$FG=3$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的锐角 $\\angle PDE=\\angle FQG$（都等于 $\\angle A$）"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $c=4$，则左边直角三角形两直角边为 $2$ 和 $2$，右边为 $1$ 和 $3$，不相似。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若 $c=2\\sqrt{5}$，代入相似比例式左边得 $(2\\sqrt{5}-2)(2\\sqrt{5}-3)=26-10\\sqrt{5}\\ne 6$，不满足相似三角形对应边成比例。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由相似比例式解得 $c=a+b=2+3=5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $a$、$b$ 相乘得 $2\\times 3=6$，混淆了 $c=a+b$ 与 $c=ab$。"
        }
      ],
      "check": "当 $c=5$ 时，$\\triangle DEP$ 的两直角边 $DE=2$、$EP=3$；$\\triangle QFG$ 的两直角边 $QF=2$、$FG=3$，两个三角形不仅相似而且全等，满足 $\\angle PDE+\\angle QGF=90^\\circ$，正确。",
      "pitfalls": [
        "把两个小直角三角形的水平边和水平边配对，列成 $\\dfrac{2}{3}=\\dfrac{c-2}{c-3}$，会解不出正确结果。要按相等的角找对边。"
      ],
      "summary": "直角三角形内紧挨着放三个正方形，中间正方形左右两侧的小直角三角形相似，恒有 $c=a+b$。"
    },
    "10": {
      "answer": "A",
      "knowledge": [
        {
          "name": "等腰直角三角形斜边中点的性质",
          "content": "等腰直角三角形一条直角边在 $x$ 轴上时，斜边中点向 $x$ 轴作垂线，垂足恰好是这条直角边的中点，且斜边中点的纵坐标等于两条直角边长的一半。"
        },
        {
          "name": "反比例函数上点的坐标积为定值",
          "content": "点 $(x,y)$ 在 $y=\\dfrac{k}{x}$ 图象上时，$xy=k$。把多个等腰直角三角形依次排在 $x$ 轴上时，用“前 $n$ 个纵坐标的和”表示横坐标，能凑出平方差公式。"
        }
      ],
      "keys": [
        {
          "q": "分别以 $A_1$，$A_2$，$A_3$，$\\cdots$ 为直角顶点，一条直角边在 $x$ 轴正半轴上的等腰直角三角形",
          "m": "第 $n$ 个三角形的水平直角边和竖直直角边相等，斜边中点的纵坐标 $y_n$ 等于该直角边长的一半，即水平直角边长为 $2y_n$。",
          "at": [
            [
              1,
              "每个等腰直角三角形在 $x$ 轴上的直角边长都是对应中点纵坐标的 $2$ 倍"
            ]
          ]
        },
        {
          "q": "斜边的中点 $C_1(x_1, y_1)$，$C_2(x_2, y_2)$，$C_3(x_3, y_3)$，$\\cdots$ 均在反比例函数 $y=\\frac{4}{x}\\ (x>0)$ 的图象上",
          "m": "每个中点都满足 $x_n y_n=4$，且 $y_n>0$。",
          "at": [
            [
              2,
              "$x_1y_1=4$"
            ],
            [
              3,
              "$x_ny_n=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1+y_2+\\cdots+y_{10}$ 的值",
          "m": "找出前 $n$ 个纵坐标之和 $S_n=y_1+y_2+\\cdots+y_n$ 的规律，再取 $n=10$。"
        }
      ],
      "idea": "过斜边中点向 $x$ 轴作垂线，发现每个三角形的底边长都是对应中点纵坐标的 $2$ 倍；记前 $n$ 个纵坐标之和为 $S_n$，代入 $x_n y_n=4$ 凑出平方差公式直接求 $S_{10}$。",
      "steps": [
        {
          "title": "找出水平直角边长与纵坐标 $y_n$ 的关系",
          "work": [
            "过点 $C_1$ 作 $C_1D_1\\perp x$ 轴于点 $D_1$（图中红色虚线），过点 $C_2$ 作 $C_2D_2\\perp x$ 轴于点 $D_2$（图中红色虚线）",
            "$\\because\\triangle OA_1B_1$ 是等腰直角三角形，$\\angle OA_1B_1=90^\\circ$",
            "$\\therefore\\angle A_1OB_1=45^\\circ$，$OA_1=A_1B_1$（等腰直角三角形的底角是 $45^\\circ$，两腰相等）",
            "$\\because C_1D_1\\perp OA_1$，$\\angle A_1OB_1=45^\\circ$",
            "$\\therefore\\triangle OD_1C_1$ 是等腰直角三角形（图中蓝色填充），$OD_1=C_1D_1=y_1$",
            "$\\because C_1D_1\\parallel B_1A_1$（都垂直于 $x$ 轴），且 $C_1$ 是 $OB_1$ 的中点",
            "$\\therefore D_1$ 是 $OA_1$ 的中点（经过三角形一边中点且平行于另一边的直线平分第三边）",
            "$\\therefore OA_1=2OD_1=2y_1$",
            "按同样的方法，对于第 $2$ 个三角形 $\\triangle A_1A_2B_2$，有 $A_1D_2=C_2D_2=y_2$，$A_1A_2=2y_2$",
            "对任意第 $n$ 个三角形，每个等腰直角三角形在 $x$ 轴上的直角边长都是对应中点纵坐标的 $2$ 倍，即 $A_{n-1}A_n=2y_n$（规定 $A_0$ 为点 $O$）"
          ],
          "why": "作垂线后，小三角形 $\\triangle OD_1C_1$ 也是等腰直角三角形，且正好是 $\\triangle OA_1B_1$ 边长的一半，这样就能把横坐标全用 $y_1,y_2,\\cdots$ 表示出来。"
        },
        {
          "title": "先算前两项，看清规律",
          "work": [
            "对于点 $C_1(x_1,y_1)$：$x_1=OD_1=y_1$",
            "代入 $x_1y_1=4$，得 $y_1^2=4$",
            "$\\because y_1>0$，$\\therefore y_1=2$",
            "对于点 $C_2(x_2,y_2)$：$x_2=OA_1+A_1D_2=2y_1+y_2$",
            "代入 $x_2y_2=4$，得 $(2y_1+y_2)y_2=4$",
            "把 $2y_1+y_2$ 写成 $(y_1+y_2)+y_1$，把 $y_2$ 写成 $(y_1+y_2)-y_1$，得 $(y_1+y_2)^2-y_1^2=4$",
            "$\\therefore (y_1+y_2)^2=y_1^2+4=4+4=8$"
          ],
          "why": "先算前两项就能发现：把和记成一个整体，正好出现平方差公式，不用硬算每一项的根式。"
        },
        {
          "title": "用整体和 $S_n$ 推出 $y_1+y_2+\\cdots+y_{10}$",
          "work": [
            "记 $S_n=y_1+y_2+\\cdots+y_n$（$n\\ge 1$），规定 $S_0=0$",
            "则第 $n$ 个点 $C_n$ 的纵坐标 $y_n=S_n-S_{n-1}$",
            "前 $n-1$ 个三角形在 $x$ 轴上的底边总长为 $OA_{n-1}=2y_1+2y_2+\\cdots+2y_{n-1}=2S_{n-1}$",
            "$\\therefore x_n=OA_{n-1}+y_n=2S_{n-1}+(S_n-S_{n-1})=S_n+S_{n-1}$",
            "代入 $x_ny_n=4$，得 $(S_n+S_{n-1})(S_n-S_{n-1})=4$",
            "$\\therefore S_n^2-S_{n-1}^2=4$（平方差公式）",
            "从 $n=1$ 到 $n=10$ 依次写出：$S_1^2-S_0^2=4$，$S_2^2-S_1^2=4$，$\\cdots$，$S_{10}^2-S_9^2=4$",
            "把这 $10$ 个等式的左右两边分别相加，中间项全部抵消，得 $S_{10}^2-S_0^2=4\\times 10=40$",
            "$\\because S_0=0$，$\\therefore S_{10}^2=40$",
            "$\\because S_{10}>0$，$\\therefore S_{10}=\\sqrt{40}=2\\sqrt{10}$",
            "即 $y_1+y_2+\\cdots+y_{10}=2\\sqrt{10}$"
          ],
          "why": "题目要的正好是前 $10$ 项的和 $S_{10}$，写出 $S_n^2-S_{n-1}^2=4$ 后累加，一步就能消去中间所有项。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "即 $y_1+y_2+\\cdots+y_{10}=2\\sqrt{10}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 297.45\"><polygon points=\"50.73,233.36 139.82,233.36 139.82,144.27\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"228.91,233.36 265.81,233.36 265.81,196.46\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"233.36\" x2=\"416\" y2=\"233.36\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"50.73\" y1=\"273.45\" x2=\"50.73\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M416,233.36 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M50.73,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"89.93,30.88 91.47,38.54 93.01,45.65 94.55,52.25 96.09,58.4 97.63,64.15 99.17,69.53 100.72,74.58 102.26,79.33 103.8,83.81 105.34,88.03 106.88,92.02 108.42,95.79 109.96,99.37 111.51,102.77 113.05,106 114.59,109.07 116.13,112 117.67,114.8 119.21,117.47 120.75,120.02 122.29,122.46 123.84,124.8 125.38,127.04 126.92,129.19 128.46,131.25 130,133.24 131.54,135.15 133.08,136.99 134.62,138.76 136.17,140.46 137.71,142.11 139.25,143.7 140.79,145.23 142.33,146.72 143.87,148.15 145.41,149.54 146.95,150.88 148.5,152.18 150.04,153.44 151.58,154.66 153.12,155.85 154.66,157 156.2,158.11 157.74,159.2 159.28,160.25 160.83,161.27 162.37,162.27 163.91,163.24 165.45,164.18 166.99,165.09 168.53,165.99 170.07,166.86 171.61,167.71 173.16,168.53 174.7,169.34 176.24,170.12 177.78,170.89 179.32,171.64 180.86,172.37 182.4,173.09 183.94,173.78 185.49,174.46 187.03,175.13 188.57,175.78 190.11,176.42 191.65,177.04 193.19,177.65 194.73,178.25 196.28,178.83 197.82,179.4 199.36,179.96 200.9,180.51 202.44,181.05 203.98,181.57 205.52,182.09 207.06,182.59 208.61,183.09 210.15,183.58 211.69,184.05 213.23,184.52 214.77,184.98 216.31,185.43 217.85,185.87 219.39,186.31 220.94,186.73 222.48,187.15 224.02,187.56 225.56,187.96 227.1,188.36 228.64,188.75 230.18,189.13 231.72,189.51 233.27,189.88 234.81,190.25 236.35,190.6 237.89,190.96 239.43,191.3 240.97,191.64 242.51,191.98 244.05,192.31 245.6,192.63 247.14,192.95 248.68,193.27 250.22,193.58 251.76,193.88 253.3,194.18 254.84,194.48 256.38,194.77 257.93,195.06 259.47,195.34 261.01,195.62 262.55,195.89 264.09,196.16 265.63,196.43 267.17,196.69 268.71,196.95 270.26,197.21 271.8,197.46 273.34,197.71 274.88,197.95 276.42,198.2 277.96,198.43 279.5,198.67 281.05,198.9 282.59,199.13 284.13,199.36 285.67,199.58 287.21,199.8 288.75,200.02 290.29,200.23 291.83,200.44 293.38,200.65 294.92,200.86 296.46,201.06 298,201.26 299.54,201.46 301.08,201.66 302.62,201.85 304.16,202.05 305.71,202.23 307.25,202.42 308.79,202.61 310.33,202.79 311.87,202.97 313.41,203.15 314.95,203.32 316.49,203.5 318.04,203.67 319.58,203.84 321.12,204.01 322.66,204.18 324.2,204.34 325.74,204.5 327.28,204.66 328.82,204.82 330.37,204.98 331.91,205.14 333.45,205.29 334.99,205.44 336.53,205.59 338.07,205.74 339.61,205.89 341.15,206.03 342.7,206.18 344.24,206.32 345.78,206.46 347.32,206.6 348.86,206.74 350.4,206.88 351.94,207.01 353.48,207.15 355.03,207.28 356.57,207.41 358.11,207.54 359.65,207.67 361.19,207.8 362.73,207.92 364.27,208.05 365.82,208.17 367.36,208.3 368.9,208.42 370.44,208.54 371.98,208.66 373.52,208.77 375.06,208.89 376.6,209.01 378.15,209.12 379.69,209.24 381.23,209.35 382.77,209.46 384.31,209.57 385.85,209.68 387.39,209.79 388.93,209.9 390.48,210 392.02,210.11 393.56,210.21 395.1,210.32 396.64,210.42 398.18,210.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"50.73,233.36 228.91,233.36 228.91,55.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"228.91,233.36 302.71,233.36 302.71,159.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"302.71,233.36 359.35,233.36 359.35,176.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.82\" y1=\"144.27\" x2=\"139.82\" y2=\"233.36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"265.81\" y1=\"196.46\" x2=\"265.81\" y2=\"233.36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"412\" y=\"251.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"58.73\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"36.73\" y=\"249.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"220.91,233.36 220.91,225.36 228.91,225.36\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"295.71,233.36 295.71,226.36 302.71,226.36\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"353.35,233.36 353.35,227.36 359.35,227.36\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"132.82,233.36 132.82,226.36 139.82,226.36\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"259.81,233.36 259.81,227.36 265.81,227.36\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"139.82\" cy=\"144.27\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"155\" y=\"143\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"265.81\" cy=\"196.46\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"240\" y=\"177\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"331.03\" cy=\"205.05\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"316\" y=\"184\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"139.82\" cy=\"233.36\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"131.82\" y=\"251.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"265.81\" cy=\"233.36\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"257.81\" y=\"251.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"220.91\" y=\"251.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"296.71\" y=\"251.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"355.35\" y=\"251.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">3</tspan></text><text x=\"234.91\" y=\"57.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"306.71\" y=\"155.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"363.35\" y=\"172.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">3</tspan></text></svg>",
          "caption": "过中点 $C_1$、$C_2$ 向 $x$ 轴作垂线，垂足为 $D_1$、$D_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $C_1D_1$、$C_2D_2$ 及斜边中点 $C_1$、$C_2$、$C_3$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等腰直角三角形 $\\triangle OD_1C_1$ 与 $\\triangle A_1D_2C_2$（两直角边都等于对应纵坐标）"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $S_{10}^2=40$ 且 $S_{10}>0$，得 $S_{10}=2\\sqrt{10}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误算成 $S_9=2\\sqrt{9}=6$，把 $10$ 项错当成 $9$ 项会错选。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$4\\sqrt{2}=2\\sqrt{8}$，这是前 $8$ 项的和 $S_8$，把 $10$ 项错算成 $8$ 项会错选。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$2\\sqrt{7}=\\sqrt{28}$，是 $n=7$ 时的结果，与 $10$ 项不符。"
        }
      ],
      "check": "单独算前 $3$ 项核对规律：$y_1=2$；$y_2=2\\sqrt{2}-2$，这时 $x_2=4+(2\\sqrt{2}-2)=2\\sqrt{2}+2$，$x_2y_2=(2\\sqrt{2})^2-2^2=4$；$y_3=2\\sqrt{3}-2\\sqrt{2}$，这时 $x_3=4\\sqrt{2}+(2\\sqrt{3}-2\\sqrt{2})=2\\sqrt{3}+2\\sqrt{2}$，$x_3y_3=(2\\sqrt{3})^2-(2\\sqrt{2})^2=4$。每一项都满足 $y_n=2\\sqrt{n}-2\\sqrt{n-1}$，累加 $10$ 项正得 $2\\sqrt{10}$。",
      "pitfalls": [
        "忘记 $C_n$ 是斜边中点，把底边长误当成 $y_n$ 而不是 $2y_n$，会算错 $x_n$ 的表达式。",
        "算出 $S_{10}^2=40$ 后忘记化简 $\\sqrt{40}=2\\sqrt{10}$，或把 $4\\times 10$ 错算成 $4+10$。"
      ],
      "summary": "反比例函数上排成一串的等腰直角三角形求纵坐标之和：把前 $n$ 项和记为 $S_n$，用 $x_n y_n=k$ 化成平方差 $S_n^2-S_{n-1}^2=k$ 再累加。"
    },
    "11": {
      "answer": "$5$",
      "knowledge": [
        {
          "name": "一元二次方程根与系数的关系",
          "content": "如果一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）的两个根是 $x_1$、$x_2$，那么 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。已知一个根且一次项系数不含字母，求另一个根时用两根之和最快。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-4x+m+2=0$",
          "m": "二次项系数 $a=1$，一次项系数 $b=-4$，都不含 $m$，可以直接算出两根之和。",
          "at": [
            [
              1,
              "$\\therefore x_1+x_2=-\\dfrac{-4}{1}=4$"
            ]
          ]
        },
        {
          "q": "有一个根为 $-1$",
          "m": "设 $x_1=-1$，代入两根之和就能直接求出另一个根 $x_2$，不用先求 $m$。",
          "at": [
            [
              1,
              "代入 $x_1=-1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "另一个根",
          "m": "求出 $x_2$ 的值。"
        }
      ],
      "idea": "用根与系数的关系直接写出两根之和等于 $4$，代入已知根 $-1$ 求出另一个根。",
      "steps": [
        {
          "title": "用两根之和求另一个根",
          "work": [
            "设方程 $x^2-4x+m+2=0$ 的两个根为 $x_1$、$x_2$",
            "$\\because a=1$，$b=-4$",
            "$\\therefore x_1+x_2=-\\dfrac{-4}{1}=4$（一元二次方程根与系数的关系）",
            "代入 $x_1=-1$，得 $-1+x_2=4$",
            "$x_2=5$（移项）"
          ],
          "why": "一次项系数里没有字母 $m$，用两根之和能绕开 $m$ 直接算出结果。"
        }
      ],
      "end": [
        1,
        "$x_2=5$"
      ],
      "check": "换一种办法验：把 $x=-1$ 代入方程得 $(-1)^2-4\\times(-1)+m+2=0$，即 $1+4+m+2=0$，得 $m=-7$；原方程为 $x^2-4x-5=0$，因式分解得 $(x-5)(x+1)=0$，另一个根确实是 $5$。",
      "pitfalls": [
        "把两根之和误记成 $\\dfrac{b}{a}=-4$（漏了公式里的负号），会错算出 $x_2=-3$。",
        "算出 $4-(-1)$ 时漏掉括号里的负号，错算成 $4-1=3$。"
      ],
      "summary": "已知一元二次方程一个根求另一个根：优先看 $a$、$b$ 还是 $a$、$c$ 不含字母，直接用两根之和或两根之积。"
    },
    "12": {
      "answer": "$28$",
      "knowledge": [
        {
          "name": "相似三角形的对应角相等",
          "content": "用“$\\sim$”写两个三角形相似时，对应顶点写在相同的位置上，对应位置的角相等。先按字母顺序找准对应角，再代入已知条件。"
        },
        {
          "name": "三角形内角和定理",
          "content": "三角形三个内角的和等于 $180^\\circ$。知道一个角和另两个角的倍数关系时，设较小角列出方程即可。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ADE\\sim\\triangle ACB$",
          "m": "第二个字母 $D$ 对应第二个字母 $C$，所以 $\\angle ADE=\\angle C$，注意不是 $\\angle ADE=\\angle B$。",
          "at": [
            [
              1,
              "$\\because\\triangle ADE\\sim\\triangle ACB$"
            ]
          ]
        },
        {
          "q": "$\\angle ADE=\\frac{1}{4}\\angle B$",
          "m": "把 $\\angle ADE$ 换成 $\\angle C$，就得到 $\\angle C=\\dfrac{1}{4}\\angle B$，即 $\\angle B=4\\angle C$。",
          "at": [
            [
              1,
              "$\\because\\angle ADE=\\dfrac{1}{4}\\angle B$"
            ]
          ]
        },
        {
          "q": "$\\angle A=40^\\circ$",
          "m": "在 $\\triangle ABC$ 里，把 $\\angle A=40^\\circ$ 和 $\\angle B=4\\angle C$ 代入内角和等于 $180^\\circ$。",
          "at": [
            [
              2,
              "代入 $\\angle A=40^\\circ$，$\\angle B=4\\angle C$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle C=$",
          "m": "横线后面已经印了“$^\\circ$”，最后填度数里的数字 $28$。"
        }
      ],
      "idea": "先由相似三角形对应角相等得 $\\angle C=\\angle ADE$，从而把 $\\angle B$ 表示成 $4\\angle C$，再在 $\\triangle ABC$ 中用内角和求 $\\angle C$。",
      "steps": [
        {
          "title": "找出 $\\angle B$ 与 $\\angle C$ 的关系",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ACB$",
            "$\\therefore\\angle ADE=\\angle C$（相似三角形的对应角相等，顶点 $D$ 与顶点 $C$ 对应）",
            "$\\because\\angle ADE=\\dfrac{1}{4}\\angle B$",
            "$\\therefore\\angle C=\\dfrac{1}{4}\\angle B$（等量代换）",
            "$\\therefore\\angle B=4\\angle C$（两边都乘 $4$）"
          ],
          "why": "把 $\\angle ADE$ 转化成 $\\angle C$ 后，未知角就都集中到 $\\triangle ABC$ 里了。"
        },
        {
          "title": "在 $\\triangle ABC$ 中用内角和求 $\\angle C$",
          "work": [
            "在 $\\triangle ABC$ 中，$\\angle A+\\angle B+\\angle C=180^\\circ$（三角形内角和等于 $180^\\circ$）",
            "代入 $\\angle A=40^\\circ$，$\\angle B=4\\angle C$，得 $40^\\circ+4\\angle C+\\angle C=180^\\circ$",
            "$40^\\circ+5\\angle C=180^\\circ$（合并同类项）",
            "$5\\angle C=140^\\circ$（移项）",
            "$\\angle C=28^\\circ$（两边同除以 $5$）",
            "横线后已有“$^\\circ$”，故填 $28$"
          ],
          "why": "$\\triangle ABC$ 的三个角都能用已知数和 $\\angle C$ 表示，一次方程就能解出 $\\angle C$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "横线后已有“$^\\circ$”，故填 $28$"
      ],
      "check": "$\\angle C=28^\\circ$ 时，$\\angle B=4\\times 28^\\circ=112^\\circ$，$\\angle A+\\angle B+\\angle C=40^\\circ+112^\\circ+28^\\circ=180^\\circ$，正确。",
      "pitfalls": [
        "不看相似符号的字母顺序，误以为 $\\angle ADE=\\angle B$，会导出 $\\angle B=\\dfrac{1}{4}\\angle B$ 的矛盾。",
        "把 $\\angle B=4\\angle C$ 代入后忘记还要再加一个 $\\angle C$，错列成 $40^\\circ+4\\angle C=180^\\circ$ 而错填 $35$。"
      ],
      "summary": "遇 $\\triangle ADE\\sim\\triangle ACB$ 先按字母位置找对应角，不要凭图形直觉以为 $DE\\parallel BC$。"
    },
    "13": {
      "answer": "$0 < x < 2$ 或 $x > 6$",
      "knowledge": [
        {
          "name": "用函数图象解不等式",
          "content": "求 $y_1<y_2$ 时 $x$ 的取值范围，就是看自变量 $x$ 取哪些值时，函数 $y_1$ 的图象在函数 $y_2$ 图象的下方。先找到两图象交点的横坐标和 $y$ 轴（$x=0$），把 $x$ 轴分成几段，再逐段看上下位置。"
        }
      ],
      "keys": [
        {
          "q": "相交于 $A(2, 3)$，$B(6, 1)$ 两点",
          "m": "两个交点的横坐标 $2$ 和 $6$ 是上下位置互换的分界点；代入这两点还能确定 $y_1$ 和 $y_2$ 的表达式。",
          "at": [
            [
              1,
              "交点 $A(2,3)$、$B(6,1)$ 的横坐标分别是 $2$ 和 $6$"
            ],
            [
              2,
              "把 $A(2,3)$、$B(6,1)$ 分别代入"
            ]
          ]
        },
        {
          "q": "$y_1 < y_2$",
          "m": "找直线 $y_1$ 在双曲线 $y_2$ 下方（也就是双曲线 $y_2$ 在直线 $y_1$ 上方）对应的 $x$ 范围，且不含等号。",
          "at": [
            [
              1,
              "满足 $y_1<y_2$ 就是双曲线 $y_2$ 在直线 $y_1$ 的上方"
            ]
          ]
        },
        {
          "q": "反比例函数 $y_2=\\frac{k_2}{x}$",
          "m": "反比例函数自变量 $x\\ne 0$，且图象在第一、三象限有两支，别忘了检查 $x<0$ 那一支。",
          "at": [
            [
              2,
              "检查 $x<0$ 的情况"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 的取值范围",
          "m": "把所有满足 $y_1<y_2$ 的区间用“或”连接写全。"
        }
      ],
      "idea": "以 $x=0$ 和两交点横坐标 $x=2$、$x=6$ 为分界，先在第一象限看双曲线在哪两段位于直线上方，再检查第三象限（$x<0$）是否满足。",
      "steps": [
        {
          "title": "在第一象限（$x>0$）分段看图象上下位置",
          "work": [
            "过交点 $A(2,3)$、$B(6,1)$ 分别作 $x$ 轴的垂线（图中蓝色虚线），交点 $A(2,3)$、$B(6,1)$ 的横坐标分别是 $2$ 和 $6$",
            "满足 $y_1<y_2$ 就是双曲线 $y_2$ 在直线 $y_1$ 的上方（图中红色实线标出的部分）",
            "当 $0<x<2$ 时，双曲线在直线的上方，即 $y_1<y_2$",
            "当 $2<x<6$ 时，直线在双曲线的上方，即 $y_1>y_2$",
            "当 $x>6$ 时，双曲线在直线的上方，即 $y_1<y_2$"
          ],
          "why": "交点把第一象限分成三段，每段内两条曲线不会再相交，上下关系固定。"
        },
        {
          "title": "检查 $x<0$ 的情况并写出最终范围",
          "work": [
            "把 $A(2,3)$、$B(6,1)$ 分别代入 $y_2=\\dfrac{k_2}{x}$ 和 $y_1=k_1x+b$，得 $k_2=2\\times 3=6$，$y_2=\\dfrac{6}{x}$；由 $2k_1+b=3$ 和 $6k_1+b=1$ 两式相减得 $4k_1=-2$，解得 $k_1=-\\dfrac{1}{2}$，代回得 $b=4$，即 $y_1=-\\dfrac{1}{2}x+4$",
            "检查 $x<0$ 的情况：当 $x<0$ 时，$-\\dfrac{1}{2}x>0$，所以 $y_1=-\\dfrac{1}{2}x+4>4>0$；而 $y_2=\\dfrac{6}{x}<0$",
            "$\\therefore$ 当 $x<0$ 时，恒有 $y_1>y_2$，不满足 $y_1<y_2$",
            "综上，当 $y_1<y_2$ 时，$x$ 的取值范围为 $0<x<2$ 或 $x>6$"
          ],
          "why": "题图虽然只画了第一象限，但反比例函数在 $x<0$ 时还有第三象限的分支，检验一遍才能确定没有漏解。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "综上，当 $y_1<y_2$ 时，$x$ 的取值范围为 $0<x<2$ 或 $x>6$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 318.11\"><line x1=\"24\" y1=\"196.65\" x2=\"386\" y2=\"196.65\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"129.82\" y1=\"294.11\" x2=\"129.82\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,196.65 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M129.82,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"35.14,37.92 37.26,38.98 39.38,40.05 41.51,41.11 43.63,42.17 45.75,43.23 47.88,44.29 50,45.35 52.12,46.42 54.25,47.48 56.37,48.54 58.49,49.6 60.62,50.66 62.74,51.72 64.86,52.79 66.99,53.85 69.11,54.91 71.23,55.97 73.36,57.03 75.48,58.09 77.6,59.16 79.73,60.22 81.85,61.28 83.97,62.34 86.1,63.4 88.22,64.46 90.34,65.53 92.47,66.59 94.59,67.65 96.71,68.71 98.84,69.77 100.96,70.83 103.08,71.9 105.21,72.96 107.33,74.02 109.45,75.08 111.58,76.14 113.7,77.2 115.82,78.27 117.95,79.33 120.07,80.39 122.19,81.45 124.32,82.51 126.44,83.57 128.56,84.64 130.69,85.7 132.81,86.76 134.93,87.82 137.06,88.88 139.18,89.94 141.3,91 143.43,92.07 145.55,93.13 147.67,94.19 149.8,95.25 151.92,96.31 154.04,97.37 156.16,98.44 158.29,99.5 160.41,100.56 162.53,101.62 164.66,102.68 166.78,103.74 168.9,104.81 171.03,105.87 173.15,106.93 175.27,107.99 177.4,109.05 179.52,110.11 181.64,111.18 183.77,112.24 185.89,113.3 188.01,114.36 190.14,115.42 192.26,116.48 194.38,117.55 196.51,118.61 198.63,119.67 200.75,120.73 202.88,121.79 205,122.85 207.12,123.92 209.25,124.98 211.37,126.04 213.49,127.1 215.62,128.16 217.74,129.22 219.86,130.29 221.99,131.35 224.11,132.41 226.23,133.47 228.36,134.53 230.48,135.59 232.6,136.66 234.73,137.72 236.85,138.78 238.97,139.84 241.1,140.9 243.22,141.96 245.34,143.02 247.47,144.09 249.59,145.15 251.71,146.21 253.84,147.27 255.96,148.33 258.08,149.39 260.2,150.46 262.33,151.52 264.45,152.58 266.57,153.64 268.7,154.7 270.82,155.76 272.94,156.83 275.07,157.89 277.19,158.95 279.31,160.01 281.44,161.07 283.56,162.13 285.68,163.2 287.81,164.26 289.93,165.32 292.05,166.38 294.18,167.44 296.3,168.5 298.42,169.57 300.55,170.63 302.67,171.69 304.79,172.75 306.92,173.81 309.04,174.87 311.16,175.94 313.29,177 315.41,178.06 317.53,179.12 319.66,180.18 321.78,181.24 323.9,182.31 326.03,183.37 328.15,184.43 330.27,185.49 332.4,186.55 334.52,187.61 336.64,188.68 338.77,189.74 340.89,190.8 343.01,191.86 345.14,192.92 347.26,193.98 349.38,195.05 351.51,196.11 353.63,197.17 355.75,198.23 357.88,199.29 360,200.35 362.12,201.41 364.25,202.48 366.37,203.54 368.49,204.6 370.62,205.66 372.74,206.72 374.86,207.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"29.57,243.06 29.89,243.21 30.21,243.36 30.54,243.51 30.86,243.66 31.18,243.81 31.5,243.97 31.82,244.12 32.14,244.28 32.47,244.44 32.79,244.6 33.11,244.76 33.43,244.92 33.75,245.08 34.08,245.24 34.4,245.41 34.72,245.57 35.04,245.74 35.36,245.9 35.69,246.07 36.01,246.24 36.33,246.41 36.65,246.59 36.97,246.76 37.3,246.93 37.62,247.11 37.94,247.29 38.26,247.46 38.58,247.64 38.91,247.82 39.23,248.01 39.55,248.19 39.87,248.37 40.19,248.56 40.52,248.75 40.84,248.93 41.16,249.12 41.48,249.32 41.8,249.51 42.13,249.7 42.45,249.9 42.77,250.09 43.09,250.29 43.41,250.49 43.74,250.69 44.06,250.9 44.38,251.1 44.7,251.31 45.02,251.52 45.35,251.72 45.67,251.94 45.99,252.15 46.31,252.36 46.63,252.58 46.96,252.79 47.28,253.01 47.6,253.23 47.92,253.46 48.24,253.68 48.57,253.91 48.89,254.13 49.21,254.36 49.53,254.6 49.85,254.83 50.18,255.06 50.5,255.3 50.82,255.54 51.14,255.78 51.46,256.02 51.79,256.27 52.11,256.52 52.43,256.77 52.75,257.02 53.07,257.27 53.4,257.53 53.72,257.78 54.04,258.04 54.36,258.31 54.68,258.57 55,258.84 55.33,259.1 55.65,259.38 55.97,259.65 56.29,259.93 56.61,260.2 56.94,260.48 57.26,260.77 57.58,261.05 57.9,261.34 58.22,261.63 58.55,261.93 58.87,262.22 59.19,262.52 59.51,262.82 59.83,263.13 60.16,263.44 60.48,263.75 60.8,264.06 61.12,264.37 61.44,264.69 61.77,265.02 62.09,265.34 62.41,265.67 62.73,266 63.05,266.33 63.38,266.67 63.7,267.01 64.02,267.36 64.34,267.7 64.66,268.06 64.99,268.41 65.31,268.77 65.63,269.13 65.95,269.5 66.27,269.87 66.6,270.24 66.92,270.61 67.24,271 67.56,271.38 67.88,271.77 68.21,272.16 68.53,272.56 68.85,272.96 69.17,273.36 69.49,273.77 69.82,274.19 70.14,274.61 70.46,275.03 70.78,275.46 71.1,275.89 71.43,276.33 71.75,276.77 72.07,277.21 72.39,277.67 72.71,278.12 73.04,278.58 73.36,279.05 73.68,279.52 74,280 74.32,280.49 74.65,280.98 74.97,281.47 75.29,281.97 75.61,282.48 75.93,282.99 76.26,283.51 76.58,284.04 76.9,284.57 77.22,285.11 77.54,285.65 77.86,286.2 78.19,286.76 78.51,287.33 78.83,287.9 79.15,288.48 79.47,289.07 79.8,289.66 80.12,290.26 80.44,290.87 80.76,291.49 81.08,292.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"185.51,113.11 186.2,114.14 186.9,115.15 187.6,116.13 188.29,117.09 188.99,118.02 189.68,118.94 190.38,119.83 191.08,120.7 191.77,121.56 192.47,122.39 193.17,123.21 193.86,124 194.56,124.79 195.25,125.55 195.95,126.3 196.65,127.03 197.34,127.75 198.04,128.45 198.73,129.14 199.43,129.82 200.13,130.48 200.82,131.13 201.52,131.76 202.22,132.39 202.91,133 203.61,133.6 204.3,134.19 205,134.77 205.7,135.33 206.39,135.89 207.09,136.44 207.78,136.98 208.48,137.5 209.18,138.02 209.87,138.53 210.57,139.03 211.27,139.53 211.96,140.01 212.66,140.49 213.35,140.95 214.05,141.41 214.75,141.87 215.44,142.31 216.14,142.75 216.83,143.18 217.53,143.61 218.23,144.02 218.92,144.43 219.62,144.84 220.32,145.24 221.01,145.63 221.71,146.02 222.4,146.4 223.1,146.77 223.8,147.14 224.49,147.51 225.19,147.86 225.88,148.22 226.58,148.57 227.28,148.91 227.97,149.25 228.67,149.58 229.37,149.91 230.06,150.24 230.76,150.56 231.45,150.87 232.15,151.18 232.85,151.49 233.54,151.79 234.24,152.09 234.93,152.39 235.63,152.68 236.33,152.97 237.02,153.25 237.72,153.53 238.42,153.81 239.11,154.08 239.81,154.35 240.5,154.61 241.2,154.88 241.9,155.14 242.59,155.39 243.29,155.65 243.98,155.9 244.68,156.14 245.38,156.39 246.07,156.63 246.77,156.87 247.47,157.1 248.16,157.33 248.86,157.56 249.55,157.79 250.25,158.02 250.95,158.24 251.64,158.46 252.34,158.67 253.03,158.89 253.73,159.1 254.43,159.31 255.12,159.52 255.82,159.72 256.52,159.93 257.21,160.13 257.91,160.33 258.6,160.52 259.3,160.72 260,160.91 260.69,161.1 261.39,161.29 262.08,161.47 262.78,161.66 263.48,161.84 264.17,162.02 264.87,162.2 265.57,162.37 266.26,162.55 266.96,162.72 267.65,162.89 268.35,163.06 269.05,163.23 269.74,163.4 270.44,163.56 271.13,163.72 271.83,163.89 272.53,164.05 273.22,164.2 273.92,164.36 274.62,164.52 275.31,164.67 276.01,164.82 276.7,164.97 277.4,165.12 278.1,165.27 278.79,165.42 279.49,165.56 280.18,165.71 280.88,165.85 281.58,165.99 282.27,166.13 282.97,166.27 283.67,166.41 284.36,166.54 285.06,166.68 285.75,166.81 286.45,166.94 287.15,167.08 287.84,167.21 288.54,167.33 289.23,167.46 289.93,167.59 290.63,167.72 291.32,167.84 292.02,167.96 292.72,168.09 293.41,168.21 294.11,168.33 294.8,168.45 295.5,168.57 296.2,168.68 296.89,168.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"157.66,29.57 157.84,30.61 158.01,31.63 158.18,32.64 158.36,33.64 158.53,34.63 158.71,35.61 158.88,36.57 159.05,37.53 159.23,38.47 159.4,39.4 159.58,40.32 159.75,41.23 159.92,42.12 160.1,43.01 160.27,43.89 160.45,44.76 160.62,45.62 160.79,46.46 160.97,47.3 161.14,48.13 161.32,48.95 161.49,49.77 161.66,50.57 161.84,51.36 162.01,52.15 162.19,52.92 162.36,53.69 162.53,54.45 162.71,55.21 162.88,55.95 163.06,56.69 163.23,57.42 163.4,58.14 163.58,58.85 163.75,59.56 163.93,60.26 164.1,60.95 164.28,61.63 164.45,62.31 164.62,62.98 164.8,63.65 164.97,64.31 165.15,64.96 165.32,65.61 165.49,66.24 165.67,66.88 165.84,67.5 166.02,68.13 166.19,68.74 166.36,69.35 166.54,69.95 166.71,70.55 166.89,71.14 167.06,71.73 167.23,72.31 167.41,72.89 167.58,73.46 167.76,74.02 167.93,74.58 168.1,75.14 168.28,75.69 168.45,76.23 168.63,76.77 168.8,77.31 168.97,77.84 169.15,78.36 169.32,78.88 169.5,79.4 169.67,79.91 169.84,80.42 170.02,80.92 170.19,81.42 170.37,81.92 170.54,82.41 170.71,82.89 170.89,83.37 171.06,83.85 171.24,84.33 171.41,84.8 171.58,85.26 171.76,85.72 171.93,86.18 172.11,86.64 172.28,87.09 172.45,87.53 172.63,87.98 172.8,88.42 172.98,88.85 173.15,89.29 173.32,89.72 173.5,90.14 173.67,90.57 173.85,90.98 174.02,91.4 174.2,91.81 174.37,92.22 174.54,92.63 174.72,93.03 174.89,93.43 175.07,93.83 175.24,94.22 175.41,94.61 175.59,95 175.76,95.39 175.94,95.77 176.11,96.15 176.28,96.53 176.46,96.9 176.63,97.27 176.81,97.64 176.98,98 177.15,98.37 177.33,98.73 177.5,99.08 177.68,99.44 177.85,99.79 178.02,100.14 178.2,100.49 178.37,100.83 178.55,101.17 178.72,101.51 178.89,101.85 179.07,102.19 179.24,102.52 179.42,102.85 179.59,103.18 179.76,103.5 179.94,103.83 180.11,104.15 180.29,104.47 180.46,104.78 180.63,105.1 180.81,105.41 180.98,105.72 181.16,106.03 181.33,106.33 181.5,106.64 181.68,106.94 181.85,107.24 182.03,107.54 182.2,107.83 182.38,108.13 182.55,108.42 182.72,108.71 182.9,109 183.07,109.29 183.25,109.57 183.42,109.85 183.59,110.13 183.77,110.41 183.94,110.69 184.12,110.97 184.29,111.24 184.46,111.51 184.64,111.78 184.81,112.05 184.99,112.32 185.16,112.58 185.33,112.85 185.51,113.11\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"296.89,168.8 297.38,168.88 297.87,168.96 298.35,169.04 298.84,169.12 299.33,169.2 299.82,169.28 300.3,169.36 300.79,169.43 301.28,169.51 301.77,169.59 302.25,169.67 302.74,169.74 303.23,169.82 303.71,169.89 304.2,169.97 304.69,170.04 305.18,170.12 305.66,170.19 306.15,170.26 306.64,170.33 307.13,170.41 307.61,170.48 308.1,170.55 308.59,170.62 309.08,170.69 309.56,170.76 310.05,170.83 310.54,170.9 311.02,170.97 311.51,171.04 312,171.11 312.49,171.18 312.97,171.24 313.46,171.31 313.95,171.38 314.44,171.45 314.92,171.51 315.41,171.58 315.9,171.64 316.38,171.71 316.87,171.77 317.36,171.84 317.85,171.9 318.33,171.97 318.82,172.03 319.31,172.09 319.8,172.16 320.28,172.22 320.77,172.28 321.26,172.34 321.75,172.41 322.23,172.47 322.72,172.53 323.21,172.59 323.69,172.65 324.18,172.71 324.67,172.77 325.16,172.83 325.64,172.89 326.13,172.95 326.62,173.01 327.11,173.06 327.59,173.12 328.08,173.18 328.57,173.24 329.05,173.3 329.54,173.35 330.03,173.41 330.52,173.47 331,173.52 331.49,173.58 331.98,173.63 332.47,173.69 332.95,173.74 333.44,173.8 333.93,173.85 334.42,173.91 334.9,173.96 335.39,174.01 335.88,174.07 336.36,174.12 336.85,174.17 337.34,174.23 337.83,174.28 338.31,174.33 338.8,174.38 339.29,174.44 339.78,174.49 340.26,174.54 340.75,174.59 341.24,174.64 341.72,174.69 342.21,174.74 342.7,174.79 343.19,174.84 343.67,174.89 344.16,174.94 344.65,174.99 345.14,175.04 345.62,175.09 346.11,175.14 346.6,175.18 347.08,175.23 347.57,175.28 348.06,175.33 348.55,175.38 349.03,175.42 349.52,175.47 350.01,175.52 350.5,175.56 350.98,175.61 351.47,175.66 351.96,175.7 352.45,175.75 352.93,175.79 353.42,175.84 353.91,175.88 354.39,175.93 354.88,175.97 355.37,176.02 355.86,176.06 356.34,176.11 356.83,176.15 357.32,176.2 357.81,176.24 358.29,176.28 358.78,176.33 359.27,176.37 359.76,176.41 360.24,176.46 360.73,176.5 361.22,176.54 361.7,176.58 362.19,176.62 362.68,176.67 363.17,176.71 363.65,176.75 364.14,176.79 364.63,176.83 365.12,176.87 365.6,176.91 366.09,176.96 366.58,177 367.06,177.04 367.55,177.08 368.04,177.12 368.53,177.16 369.01,177.2 369.5,177.24 369.99,177.27 370.48,177.31 370.96,177.35 371.45,177.39 371.94,177.43 372.43,177.47 372.91,177.51 373.4,177.55 373.89,177.58 374.37,177.62 374.86,177.66\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185.51\" y1=\"113.11\" x2=\"185.51\" y2=\"196.65\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"296.89\" y1=\"168.8\" x2=\"296.89\" y2=\"196.65\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"133.16\" y1=\"196.65\" x2=\"182.17\" y2=\"196.65\" stroke=\"#e11d48\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.23\" y1=\"196.65\" x2=\"369.29\" y2=\"196.65\" stroke=\"#e11d48\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"382\" y=\"214.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"137.82\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"115.82\" y=\"212.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"129.8\" cy=\"196.6\" r=\"3.2\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"185.5\" cy=\"196.6\" r=\"3.2\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"296.9\" cy=\"196.6\" r=\"3.2\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"185.51\" cy=\"113.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"196.51\" y=\"106.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A(2,3)</text><circle cx=\"296.89\" cy=\"168.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"303.89\" y=\"160.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(6,1)</text><text x=\"181.51\" y=\"214.65\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text><text x=\"292.89\" y=\"214.65\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">6</text><text x=\"70.98\" y=\"40.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"28\" y=\"280\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "找出双曲线 $y_2$ 在直线 $y_1$ 上方的部分（$x<0$ 时直线恒在双曲线上方）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "双曲线在直线上方的部分及对应的 $x$ 轴区间（$0<x<2$ 或 $x>6$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "过交点 $A$、$B$ 作 $x$ 轴的垂线，确定分界点 $x=2$ 和 $x=6$"
            }
          ]
        }
      ],
      "check": "取具体数值代入检验：$x=1$ 时 $y_1=3.5<y_2=6$（满足）；$x=3$ 时 $y_1=2.5>y_2=2$（不满足）；$x=8$ 时 $y_1=0<y_2=0.75$（满足）；$x=-2$ 时 $y_1=5>y_2=-3$（不满足），完全吻合。",
      "pitfalls": [
        "把 $0<x<2$ 错写成 $x<2$，忽略了 $x=0$ 时反比例函数无意义且 $x<0$ 时 $y_1>y_2$。",
        "看反不等号，把 $y_1<y_2$ 当成直线在上方，错填成 $2<x<6$。"
      ],
      "summary": "一次函数与反比例函数比大小：按 $x=0$ 和交点横坐标把 $x$ 轴分段，逐段看谁在上方，特别不能漏掉 $x>0$ 的下界 $0$。"
    },
    "14": {
      "answer": "$\\dfrac{2\\sqrt{5}}{5}$",
      "knowledge": [
        {
          "name": "锐角正弦的定义",
          "content": "在直角三角形中，锐角 $\\alpha$ 的正弦等于 $\\alpha$ 的对边与斜边的比，即 $\\sin\\alpha=\\dfrac{\\text{对边}}{\\text{斜边}}$。网格中求锐角三角函数值，关键是把角放进（或转化进）顶点都在格点上的直角三角形。"
        },
        {
          "name": "勾股定理及其逆定理",
          "content": "网格中斜线段的长可以用横向格数与纵向格数的平方和开方求出；如果三角形三边满足 $a^2+b^2=c^2$，那么这个三角形是直角三角形，边 $c$ 所对的角是 $90^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $1$ 的正方形网格中",
          "m": "每个小正方形边长是 $1$，格点之间的距离都可以用勾股定理精确算出来。",
          "at": [
            [
              1,
              "由边长为 $1$ 的网格得"
            ]
          ]
        },
        {
          "q": "点 $B$、$C$、$D$ 在格点上",
          "m": "点 $A$ 不在格点上，不好直接算 $AD$ 和 $AC$，应找与 $\\angle ADC$ 相等的格点角。",
          "at": [
            [
              1,
              "延长 $CD$ 经过的下一个格点记为 $E$"
            ]
          ]
        },
        {
          "q": "连接 $BD$ 并延长，交网格线于点 $A$",
          "m": "点 $A$、$D$、$B$ 在同一条直线上，延长 $CD$ 到格点 $E$ 后，$\\angle ADC$ 和 $\\angle BDE$ 正好是对顶角。",
          "at": [
            [
              1,
              "$\\because$ 点 $A$、$D$、$B$ 共线，点 $C$、$D$、$E$ 共线"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\sin\\angle ADC=$",
          "m": "在格点直角三角形 $\\triangle BDE$ 中算 $\\sin\\angle BDE$。"
        }
      ],
      "idea": "点 $A$ 不在格点上，延长 $CD$ 到上方格点 $E$ 并连接 $BE$，把 $\\angle ADC$ 转化为对顶角 $\\angle BDE$，用勾股定理的逆定理证明 $\\angle BED=90^\\circ$，再直接求正弦。",
      "steps": [
        {
          "title": "作格点辅助线，把 $\\angle ADC$ 转化为 $\\angle BDE$",
          "work": [
            "观察网格中 $C$ 到 $D$ 是向右 $1$ 格、向上 $1$ 格，延长 $CD$ 经过的下一个格点记为 $E$（在点 $D$ 向右 $1$ 格、向上 $1$ 格的网格上边界处），连接 $DE$、$BE$（图中红色虚线）",
            "$\\because$ 点 $A$、$D$、$B$ 共线，点 $C$、$D$、$E$ 共线",
            "$\\therefore\\angle ADC=\\angle BDE$（对顶角相等）",
            "由边长为 $1$ 的网格得：",
            "$DE=\\sqrt{1^2+1^2}=\\sqrt{2}$（水平 $1$ 格，竖直 $1$ 格）",
            "$BE=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$（水平 $2$ 格，竖直 $2$ 格）",
            "$BD=\\sqrt{3^2+1^2}=\\sqrt{10}$（水平 $3$ 格，竖直 $1$ 格）"
          ],
          "why": "点 $A$ 不在格点上，算边长很麻烦；把 $CD$ 延长一格到格点 $E$，三个顶点 $B$、$D$、$E$ 全是格点，而且 $\\angle BDE$ 和 $\\angle ADC$ 相等。"
        },
        {
          "title": "证 $\\angle BED=90^\\circ$，求 $\\sin\\angle ADC$",
          "work": [
            "$\\because DE^2+BE^2=(\\sqrt{2})^2+(2\\sqrt{2})^2=2+8=10$，$BD^2=(\\sqrt{10})^2=10$",
            "$\\therefore DE^2+BE^2=BD^2$",
            "$\\therefore\\triangle BDE$ 是直角三角形（图中蓝色填充），且 $\\angle BED=90^\\circ$（勾股定理的逆定理）",
            "$\\therefore\\sin\\angle BDE=\\dfrac{BE}{BD}=\\dfrac{2\\sqrt{2}}{\\sqrt{10}}$（锐角正弦等于对边比斜边）",
            "$=\\dfrac{2}{\\sqrt{5}}$（分子、分母同除以 $\\sqrt{2}$）",
            "$=\\dfrac{2\\sqrt{5}}{5}$（分子、分母同乘 $\\sqrt{5}$ 分母有理化）",
            "$\\therefore\\sin\\angle ADC=\\sin\\angle BDE=\\dfrac{2\\sqrt{5}}{5}$"
          ],
          "why": "先用勾股定理的逆定理确认直角在点 $E$，再找 $\\angle BDE$ 的对边 $BE$ 与斜边 $BD$ 的比。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\sin\\angle ADC=\\sin\\angle BDE=\\dfrac{2\\sqrt{5}}{5}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 263.81\"><polygon points=\"344.23,198.04 135.38,128.42 205,58.81\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"65.77\" y1=\"198.04\" x2=\"65.77\" y2=\"58.81\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.38\" y1=\"198.04\" x2=\"135.38\" y2=\"58.81\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"198.04\" x2=\"205\" y2=\"58.81\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"274.62\" y1=\"198.04\" x2=\"274.62\" y2=\"58.81\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.23\" y1=\"198.04\" x2=\"344.23\" y2=\"58.81\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.77\" y1=\"198.04\" x2=\"344.23\" y2=\"198.04\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.77\" y1=\"128.42\" x2=\"344.23\" y2=\"128.42\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.77\" y1=\"58.81\" x2=\"344.23\" y2=\"58.81\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.77\" y1=\"105.22\" x2=\"344.23\" y2=\"198.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.77\" y1=\"198.04\" x2=\"135.38\" y2=\"128.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.38\" y1=\"128.42\" x2=\"205\" y2=\"58.81\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.23\" y1=\"198.04\" x2=\"205\" y2=\"58.81\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"197.93,65.88 205,72.95 212.07,65.88\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M121.24,142.57 A20,20 0 0,1 116.41,122.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M149.53,114.28 A20,20 0 0,1 154.36,134.75\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"65.77\" cy=\"105.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.77\" y=\"109.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"344.23\" cy=\"198.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"351.23\" y=\"212.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"65.77\" cy=\"198.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.77\" y=\"212.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"135.38\" cy=\"128.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"131.38\" y=\"116.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"205\" cy=\"58.81\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"201\" y=\"48.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
          "caption": "延长 $CD$ 到格点 $E$，连接 $BE$，构造直角三角形 $\\triangle BDE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新添辅助线 $DE$、$BE$ 及直角标记 $\\angle BED=90^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "直角三角形 $\\triangle BDE$（$BE=2\\sqrt{2}$，$BD=\\sqrt{10}$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的对顶角 $\\angle ADC=\\angle BDE$"
            }
          ]
        }
      ],
      "check": "用面积法验一遍：$BC=4$，点 $D$ 到 $BC$ 的高为 $1$，所以 $S_{\\triangle BCD}=\\dfrac{1}{2}\\times 4\\times 1=2$；而 $CD=\\sqrt{2}$，$B$ 到直线 $CD$ 的距离就是 $BE=2\\sqrt{2}$，验证 $\\dfrac{1}{2}\\times CD\\times BE=\\dfrac{1}{2}\\times\\sqrt{2}\\times 2\\sqrt{2}=2$，完全一致。",
      "pitfalls": [
        "把 $\\sin\\angle BDE$ 错算成邻边比斜边 $\\dfrac{DE}{BD}=\\dfrac{\\sqrt{5}}{5}$，分不清正弦是对边比斜边、余弦是邻边比斜边。",
        "结果停在 $\\dfrac{2}{\\sqrt{5}}$ 忘记分母有理化。"
      ],
      "summary": "网格中角的顶点或边端不在格点上时，利用对顶角、平行线或延长线，把角搬到格点直角三角形中再求三角函数。"
    },
    "15": {
      "answer": "$12$",
      "knowledge": [
        {
          "name": "反比例函数系数 $k$ 的几何意义",
          "content": "过反比例函数 $y=\\dfrac{k}{x}$ 图象上一点向一条坐标轴作垂线，该点、垂足与原点围成的直角三角形面积等于 $\\dfrac{1}{2}|k|$。注意第一象限 $k>0$ 时 $|k|=k$，第二象限 $k<0$ 时 $|k|=-k$。"
        },
        {
          "name": "同底等高的三角形面积相等",
          "content": "如果两个三角形有一条公共底边，且这条底边对面的两个顶点都在平行于底边的同一条直线上，那么这两个三角形等高，面积相等。"
        }
      ],
      "keys": [
        {
          "q": "点 $B$，$A$ 分别在反比例函数 $y_1=\\frac{a}{x}$ 和 $y_2=\\frac{b}{x}$ 的图象上",
          "m": "结合题图，点 $B$ 在第一象限所以 $a>0$，点 $A$ 在第二象限所以 $b<0$。",
          "at": [
            [
              2,
              "点 $B$ 在第一象限的双曲线 $y_1=\\dfrac{a}{x}$ 上，故 $a>0$"
            ],
            [
              2,
              "点 $A$ 在第二象限的双曲线 $y_2=\\dfrac{b}{x}$ 上，故 $b<0$"
            ]
          ]
        },
        {
          "q": "$AB\\parallel x$ 轴，点 $C$ 在 $x$ 轴的负半轴上",
          "m": "点 $C$ 和原点 $O$ 都在 $x$ 轴上，所以 $\\triangle ABC$ 和 $\\triangle ABO$ 同底等高，面积相等。",
          "at": [
            [
              1,
              "$\\because AB\\parallel x$ 轴，点 $C$ 和原点 $O$ 都在 $x$ 轴上"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle ABC}=6$",
          "m": "转化为 $S_{\\triangle ABO}=6$，再拆成 $y$ 轴左右两个直角三角形的面积之和。",
          "at": [
            [
              1,
              "$\\therefore S_{\\triangle ABO}=S_{\\triangle ABC}=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a-b$ 的值",
          "m": "利用 $S_{\\triangle OBD}+S_{\\triangle OAD}=6$ 求出 $a-b$。"
        }
      ],
      "idea": "连接 $OA$、$OB$，把 $\\triangle ABC$ 等积转化为 $\\triangle ABO$，再按 $y$ 轴把 $\\triangle ABO$ 拆成左右两个直角三角形，利用系数 $k$ 的几何意义直接求 $a-b$。",
      "steps": [
        {
          "title": "连接 $OA$、$OB$，等积转化",
          "work": [
            "连接 $OA$、$OB$（图中红色虚线），设线段 $AB$ 与 $y$ 轴交于点 $D$",
            "$\\because AB\\parallel x$ 轴，点 $C$ 和原点 $O$ 都在 $x$ 轴上",
            "$\\therefore\\triangle ABO$ 与 $\\triangle ABC$ 同底（公共底 $AB$）等高（平行线 $AB$ 与 $x$ 轴之间的距离相等）",
            "$\\therefore S_{\\triangle ABO}=S_{\\triangle ABC}=6$（同底等高的两个三角形面积相等）"
          ],
          "why": "点 $C$ 的具体位置没给，说明面积与点 $C$ 在 $x$ 轴上哪一点无关，把点 $C$ 滑到原点 $O$ 就能用反比例系数 $k$ 的几何意义。"
        },
        {
          "title": "用 $k$ 的几何意义求 $a-b$",
          "work": [
            "$\\because AB\\parallel x$ 轴，$y$ 轴 $\\perp x$ 轴",
            "$\\therefore AB\\perp y$ 轴，即 $BD\\perp OD$，$AD\\perp OD$",
            "由题图知，点 $B$ 在第一象限的双曲线 $y_1=\\dfrac{a}{x}$ 上，故 $a>0$",
            "$\\therefore S_{\\triangle OBD}=\\dfrac{1}{2}|a|=\\dfrac{1}{2}a$（反比例函数系数 $k$ 的几何意义，图中红色填充）",
            "由题图知，点 $A$ 在第二象限的双曲线 $y_2=\\dfrac{b}{x}$ 上，故 $b<0$",
            "$\\therefore S_{\\triangle OAD}=\\dfrac{1}{2}|b|=-\\dfrac{1}{2}b$（因为 $b<0$，所以 $|b|=-b$，图中蓝色填充）",
            "$\\because S_{\\triangle ABO}=S_{\\triangle OBD}+S_{\\triangle OAD}$",
            "$\\therefore\\dfrac{1}{2}a+\\left(-\\dfrac{1}{2}b\\right)=6$",
            "$\\dfrac{1}{2}(a-b)=6$",
            "$a-b=12$（两边都乘 $2$）"
          ],
          "why": "点 $A$ 在第二象限，所以 $b$ 是负数，面积必须取正数 $-\\dfrac{1}{2}b$，相加正好凑出 $a-b$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$a-b=12$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230.56\"><polygon points=\"182.44,175.56 113.56,106.67 182.44,106.67\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"182.44,175.56 320.22,106.67 182.44,106.67\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"175.56\" x2=\"396\" y2=\"175.56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"182.44\" y1=\"206.56\" x2=\"182.44\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,175.56 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M182.44,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"34.33,143.51 35.05,143.36 35.78,143.2 36.5,143.04 37.22,142.88 37.94,142.71 38.66,142.55 39.38,142.38 40.1,142.22 40.82,142.05 41.55,141.87 42.27,141.7 42.99,141.53 43.71,141.35 44.43,141.17 45.15,140.99 45.87,140.81 46.59,140.62 47.31,140.44 48.04,140.25 48.76,140.06 49.48,139.86 50.2,139.67 50.92,139.47 51.64,139.27 52.36,139.07 53.08,138.87 53.81,138.66 54.53,138.46 55.25,138.25 55.97,138.03 56.69,137.82 57.41,137.6 58.13,137.38 58.85,137.16 59.57,136.93 60.3,136.7 61.02,136.47 61.74,136.24 62.46,136 63.18,135.76 63.9,135.52 64.62,135.28 65.34,135.03 66.07,134.78 66.79,134.52 67.51,134.27 68.23,134.01 68.95,133.74 69.67,133.47 70.39,133.2 71.11,132.93 71.83,132.65 72.56,132.37 73.28,132.08 74,131.79 74.72,131.5 75.44,131.2 76.16,130.9 76.88,130.6 77.6,130.29 78.33,129.98 79.05,129.66 79.77,129.34 80.49,129.01 81.21,128.68 81.93,128.34 82.65,128 83.37,127.65 84.09,127.3 84.82,126.95 85.54,126.58 86.26,126.22 86.98,125.84 87.7,125.47 88.42,125.08 89.14,124.69 89.86,124.3 90.59,123.89 91.31,123.48 92.03,123.07 92.75,122.65 93.47,122.22 94.19,121.78 94.91,121.34 95.63,120.89 96.35,120.43 97.08,119.96 97.8,119.49 98.52,119.01 99.24,118.52 99.96,118.02 100.68,117.51 101.4,117 102.12,116.47 102.85,115.94 103.57,115.39 104.29,114.84 105.01,114.27 105.73,113.69 106.45,113.11 107.17,112.51 107.89,111.9 108.61,111.28 109.34,110.64 110.06,110 110.78,109.34 111.5,108.66 112.22,107.98 112.94,107.27 113.66,106.56 114.38,105.83 115.11,105.08 115.83,104.32 116.55,103.54 117.27,102.74 117.99,101.93 118.71,101.09 119.43,100.24 120.15,99.37 120.87,98.48 121.6,97.56 122.32,96.63 123.04,95.67 123.76,94.69 124.48,93.68 125.2,92.65 125.92,91.59 126.64,90.51 127.37,89.39 128.09,88.25 128.81,87.08 129.53,85.87 130.25,84.63 130.97,83.36 131.69,82.05 132.41,80.7 133.14,79.31 133.86,77.88 134.58,76.41 135.3,74.9 136.02,73.33 136.74,71.72 137.46,70.05 138.18,68.34 138.9,66.56 139.63,64.72 140.35,62.83 141.07,60.86 141.79,58.83 142.51,56.72 143.23,54.53 143.95,52.26 144.67,49.91 145.4,47.46 146.12,44.92 146.84,42.28 147.56,39.52 148.28,36.65 149,33.65 149.72,30.53\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"247.89,30.53 248.73,32.36 249.57,34.15 250.41,35.9 251.25,37.61 252.09,39.27 252.93,40.89 253.77,42.48 254.61,44.03 255.45,45.54 256.28,47.02 257.12,48.46 257.96,49.87 258.8,51.26 259.64,52.61 260.48,53.93 261.32,55.23 262.16,56.49 263,57.73 263.84,58.95 264.68,60.14 265.52,61.31 266.36,62.45 267.2,63.57 268.04,64.67 268.88,65.75 269.72,66.8 270.56,67.84 271.4,68.85 272.24,69.85 273.08,70.83 273.92,71.79 274.76,72.74 275.6,73.66 276.43,74.57 277.27,75.47 278.11,76.35 278.95,77.21 279.79,78.06 280.63,78.89 281.47,79.71 282.31,80.52 283.15,81.31 283.99,82.09 284.83,82.85 285.67,83.61 286.51,84.35 287.35,85.08 288.19,85.8 289.03,86.51 289.87,87.2 290.71,87.89 291.55,88.56 292.39,89.23 293.23,89.88 294.07,90.52 294.91,91.16 295.75,91.78 296.58,92.4 297.42,93.01 298.26,93.61 299.1,94.2 299.94,94.78 300.78,95.35 301.62,95.92 302.46,96.47 303.3,97.02 304.14,97.56 304.98,98.1 305.82,98.63 306.66,99.15 307.5,99.66 308.34,100.16 309.18,100.66 310.02,101.16 310.86,101.64 311.7,102.12 312.54,102.6 313.38,103.06 314.22,103.53 315.06,103.98 315.9,104.43 316.73,104.88 317.57,105.32 318.41,105.75 319.25,106.18 320.09,106.6 320.93,107.02 321.77,107.43 322.61,107.84 323.45,108.24 324.29,108.64 325.13,109.04 325.97,109.43 326.81,109.81 327.65,110.19 328.49,110.57 329.33,110.94 330.17,111.3 331.01,111.67 331.85,112.03 332.69,112.38 333.53,112.73 334.37,113.08 335.21,113.42 336.05,113.76 336.88,114.1 337.72,114.43 338.56,114.76 339.4,115.09 340.24,115.41 341.08,115.73 341.92,116.04 342.76,116.35 343.6,116.66 344.44,116.97 345.28,117.27 346.12,117.57 346.96,117.86 347.8,118.16 348.64,118.45 349.48,118.73 350.32,119.02 351.16,119.3 352,119.58 352.84,119.85 353.68,120.13 354.52,120.4 355.36,120.66 356.2,120.93 357.03,121.19 357.87,121.45 358.71,121.71 359.55,121.97 360.39,122.22 361.23,122.47 362.07,122.72 362.91,122.96 363.75,123.21 364.59,123.45 365.43,123.69 366.27,123.92 367.11,124.16 367.95,124.39 368.79,124.62 369.63,124.85 370.47,125.08 371.31,125.3 372.15,125.52 372.99,125.74 373.83,125.96 374.67,126.18 375.51,126.39 376.35,126.61 377.18,126.82 378.02,127.03 378.86,127.23 379.7,127.44 380.54,127.64 381.38,127.85 382.22,128.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"113.56,106.67 320.22,106.67 79.11,175.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.44\" y1=\"175.56\" x2=\"113.56\" y2=\"106.67\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.44\" y1=\"175.56\" x2=\"320.22\" y2=\"106.67\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"193.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"190.44\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"168.44\" y=\"191.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"182.44,114.67 190.44,114.67 190.44,106.67\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"113.56\" cy=\"106.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"97.56\" y=\"100.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"320.22\" cy=\"106.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"327.22\" y=\"101.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"79.11\" cy=\"175.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"71.11\" y=\"193.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"182.44\" cy=\"106.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.44\" y=\"99.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"50.44\" y=\"65.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"292.67\" y=\"58.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>",
          "caption": "连接 $OA$、$OB$，把 $\\triangle ABC$ 的面积转化为 $\\triangle OAB$ 的面积",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $OA$、$OB$ 及 $\\triangle OBD$（面积为 $\\dfrac{1}{2}a$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle OAD$（面积为 $-\\dfrac{1}{2}b$）"
            }
          ]
        }
      ],
      "check": "设 $A$、$B$ 的纵坐标都是 $h$（$h>0$），则 $B\\left(\\dfrac{a}{h},h\\right)$，$A\\left(\\dfrac{b}{h},h\\right)$，水平线段长 $AB=\\dfrac{a}{h}-\\dfrac{b}{h}=\\dfrac{a-b}{h}$；$S_{\\triangle ABC}=\\dfrac{1}{2}\\cdot AB\\cdot h=\\dfrac{1}{2}\\cdot\\dfrac{a-b}{h}\\cdot h=\\dfrac{a-b}{2}=6$，同样得 $a-b=12$。",
      "pitfalls": [
        "忘记点 $A$ 在第二象限、$b<0$，误把 $S_{\\triangle OAD}$ 写成 $\\dfrac{1}{2}b$，列成 $\\dfrac{1}{2}(a+b)=6$。",
        "忘记三角形面积公式里的 $\\dfrac{1}{2}$，直接把 $a-b$ 错填成 $6$。"
      ],
      "summary": "双曲线上一点连着平行于坐标轴的线段求三角形面积：把动顶点滑到原点，再用 $\\dfrac{1}{2}|k|$，一定要根据象限去绝对值。"
    },
    "16": {
      "answer": "①②④",
      "knowledge": [
        {
          "name": "一线三直角（同角的余角相等）",
          "content": "一条直线上出现三个直角时（本题直线 $BC$ 上有 $\\angle B=\\angle FEN=\\angle C=90^\\circ$），平角减去中间的直角得两个锐角互余，再用直角三角形两锐角互余，就能得到两对锐角分别相等，从而证出相似。"
        },
        {
          "name": "线段垂直平分线的性质",
          "content": "线段垂直平分线上的点到这条线段两个端点的距离相等。本题 $MN$ 垂直平分 $DE$，直接给出 $EN=DN$，配合勾股定理可求出 $CN$。"
        },
        {
          "name": "全等三角形的判定（ASA）",
          "content": "两角和它们的夹边分别相等的两个三角形全等。正方形中两条互相垂直且两端分别在两对对边上的线段，常通过向边作垂线证明全等从而得出两线段相等。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 是正方形，$AB=6$",
          "m": "四条边都是 $6$，四个角都是 $90^\\circ$，$AB\\parallel CD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              2,
              "$BC=CD=AB=6$"
            ]
          ]
        },
        {
          "q": "$E$ 是 $BC$ 中点",
          "m": "$BE=CE=\\dfrac{1}{2}BC=3$，在 $\\text{Rt}\\triangle ECD$ 中可直接算出 $DE=3\\sqrt{5}$。",
          "at": [
            [
              2,
              "$\\because E$ 是 $BC$ 的中点，$BC=6$"
            ]
          ]
        },
        {
          "q": "$DE$ 的垂直平分线分别交 $AB$、$DE$、$CD$ 于 $M$、$O$、$N$",
          "m": "既给出 $MN\\perp DE$（用来证 $MN=DE$），又给出 $EN=DN$（用来求 $CN$）。",
          "at": [
            [
              2,
              "$\\because MN$ 是 $DE$ 的垂直平分线"
            ],
            [
              3,
              "$\\because MN$ 垂直平分 $DE$"
            ]
          ]
        },
        {
          "q": "过 $E$ 作 $EF\\perp EN$ 交 $AB$ 于 $F$",
          "m": "$\\angle FEN=90^\\circ$，与 $\\angle B=\\angle C=90^\\circ$ 组成“一线三直角”，立即能证 $\\triangle BEF\\sim\\triangle CNE$。",
          "at": [
            [
              1,
              "$\\because EF\\perp EN$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确结论是",
          "m": "把①②③④四条结论逐条算清楚，写下所有正确结论的序号。"
        }
      ],
      "idea": "先用一线三直角判断①；再过点 $N$ 作 $AB$ 的垂线证全等判断②；接着用垂直平分线性质 $EN=DN$ 和勾股定理求出 $CN$，最后由①的相似算出 $BF$、$AF$、$EF$ 判断③④。",
      "steps": [
        {
          "title": "判断结论①：证 $\\triangle BEF\\sim\\triangle CNE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore\\angle B=\\angle C=90^\\circ$（正方形的四个角都是直角）",
            "$\\because EF\\perp EN$",
            "$\\therefore\\angle FEN=90^\\circ$（垂直的定义）",
            "$\\therefore\\angle BEF+\\angle CEN=180^\\circ-90^\\circ=90^\\circ$（点 $E$ 在边 $BC$ 上，$\\angle BEC$ 是平角）",
            "$\\because$ 在 $\\text{Rt}\\triangle CNE$ 中，$\\angle CNE+\\angle CEN=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle BEF=\\angle CNE$（同角的余角相等）",
            "又 $\\because\\angle B=\\angle C=90^\\circ$",
            "$\\therefore\\triangle BEF\\sim\\triangle CNE$（两角分别相等的两个三角形相似；图中蓝色三角形与绿色三角形）",
            "故结论①正确"
          ],
          "why": "点 $B$、$E$、$C$ 共线，且 $\\angle B=\\angle FEN=\\angle C=90^\\circ$，利用平角和直角三角形互余就能证出角相等。"
        },
        {
          "title": "判断结论②：作垂线证全等，求 $MN$",
          "work": [
            "过点 $N$ 作 $NP\\perp AB$ 于点 $P$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形，$BC=CD=AB=6$，$\\angle B=\\angle C=90^\\circ$",
            "$\\therefore$ 四边形 $PBCN$ 有三个直角（$\\angle NPB=\\angle B=\\angle C=90^\\circ$），是矩形",
            "$\\therefore PN=BC=6=CD$，$\\angle PNC=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\therefore\\angle PND=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$），且 $\\angle MPN=90^\\circ=\\angle ECD$（$NP\\perp AB$ 且正方形中 $\\angle C=90^\\circ$）",
            "$\\because MN$ 是 $DE$ 的垂直平分线",
            "$\\therefore MN\\perp DE$，$\\angle DON=90^\\circ$",
            "在 $\\text{Rt}\\triangle DON$ 中，$\\angle ODN+\\angle OND=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\because\\angle PND=90^\\circ$，$\\therefore\\angle MNP+\\angle OND=90^\\circ$",
            "$\\therefore\\angle MNP=\\angle ODN$，即 $\\angle MNP=\\angle EDC$（同角的余角相等）",
            "在 $\\triangle MPN$ 和 $\\triangle ECD$ 中，$\\angle MPN=\\angle ECD=90^\\circ$，$PN=CD$，$\\angle MNP=\\angle EDC$",
            "$\\therefore\\triangle MPN\\cong\\triangle ECD$（ASA；图中红色填充与 $\\triangle ECD$ 全等）",
            "$\\therefore MN=ED$（全等三角形的对应边相等）",
            "$\\because E$ 是 $BC$ 的中点，$BC=6$，$\\therefore CE=BE=3$",
            "在 $\\text{Rt}\\triangle ECD$ 中，$ED=\\sqrt{CE^2+CD^2}=\\sqrt{3^2+6^2}=\\sqrt{45}=3\\sqrt{5}$（勾股定理）",
            "$\\therefore MN=3\\sqrt{5}$，结论②正确"
          ],
          "why": "在正方形里求夹在两对边之间、且与已知线段 $DE$ 垂直的线段 $MN$，向对边作垂线就能直接构出与 $\\triangle ECD$ 全等的直角三角形。"
        },
        {
          "title": "先求 $CN$，再判断结论③和④",
          "work": [
            "$\\because MN$ 垂直平分 $DE$，点 $N$ 在 $MN$ 上",
            "$\\therefore EN=DN$（线段垂直平分线上的点到线段两端点的距离相等）",
            "设 $CN=x$，则 $DN=CD-CN=6-x$，$\\therefore EN=6-x$",
            "在 $\\text{Rt}\\triangle CNE$ 中，$CN^2+CE^2=EN^2$（勾股定理）",
            "$x^2+3^2=(6-x)^2$（代入 $CN=x$，$CE=3$，$EN=6-x$）",
            "$x^2+9=36-12x+x^2$（展开右边）",
            "$12x=27$（两边同时减去 $x^2$，再移项、合并）",
            "$x=\\dfrac{9}{4}$（两边同除以 $12$ 并约分），即 $CN=\\dfrac{9}{4}$",
            "$\\because\\triangle BEF\\sim\\triangle CNE$（第 1 步已证）",
            "$\\therefore\\dfrac{BF}{CE}=\\dfrac{BE}{CN}$（相似三角形的对应边成比例）",
            "$\\dfrac{BF}{3}=\\dfrac{3}{\\dfrac{9}{4}}$（代入 $BE=3$，$CE=3$，$CN=\\dfrac{9}{4}$）",
            "$\\dfrac{BF}{3}=\\dfrac{4}{3}$（计算 $\\dfrac{3}{\\frac{9}{4}}=3\\times\\dfrac{4}{9}=\\dfrac{4}{3}$）",
            "$BF=4$（两边都乘 $3$）",
            "$\\therefore AF=AB-BF=6-4=2$",
            "$\\therefore BF=2AF\\ne\\dfrac{5}{2}AF$，故结论③错误",
            "在 $\\text{Rt}\\triangle BEF$ 中，$EF=\\sqrt{BE^2+BF^2}=\\sqrt{3^2+4^2}=5$（勾股定理）",
            "$\\therefore\\triangle BEF$ 的周长 $=BE+BF+EF=3+4+5=12$，故结论④正确",
            "综上，正确结论是 ①②④"
          ],
          "why": "利用 $EN=DN$ 在 $\\text{Rt}\\triangle CNE$ 中列勾股方程求出 $CN$，再借第 1 步的相似把 $CN$ 传给 $BF$，③和④就一次都算出来了。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "综上，正确结论是 ①②④"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 373.52\"><polygon points=\"71.43,94.08 318.57,217.65 71.43,217.65\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"71.43,310.33 195,310.33 71.43,145.57\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"318.57,310.33 318.57,217.65 195,310.33\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"71.43,63.19 71.43,310.33 318.57,310.33 318.57,63.19\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"318.57\" y1=\"63.19\" x2=\"195\" y2=\"310.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.43\" y1=\"94.08\" x2=\"318.57\" y2=\"217.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"195\" y1=\"310.33\" x2=\"318.57\" y2=\"217.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"195\" y1=\"310.33\" x2=\"71.43\" y2=\"145.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"318.57\" y1=\"217.65\" x2=\"71.43\" y2=\"217.65\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"260.36,179.61 267.52,183.18 263.94,190.34\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"190.2,303.93 196.6,299.13 201.4,305.53\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"71.43,209.65 79.43,209.65 79.43,217.65\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"55.43\" y=\"61.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"325.57\" y=\"61.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"55.43\" y=\"322.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"325.57\" y=\"322.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"195\" cy=\"310.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190\" y=\"328.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"256.79\" cy=\"186.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"237.79\" y=\"199.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"71.43\" cy=\"94.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.43\" y=\"97.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"71.43\" cy=\"145.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.43\" y=\"150.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"318.57\" cy=\"217.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"326.57\" y=\"222.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"71.43\" cy=\"217.65\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"55.43\" y=\"222.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text></svg>",
          "caption": "过点 $N$ 作 $NP\\perp AB$ 于点 $P$，构造全等三角形 $\\triangle MPN\\cong\\triangle ECD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $NP$ 及 $\\triangle MPN$（与 $\\triangle ECD$ 全等，得 $MN=ED$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BEF$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle CNE$（与 $\\triangle BEF$ 相似）"
            }
          ]
        }
      ],
      "check": "用 $\\text{Rt}\\triangle CNE$ 与 $\\text{Rt}\\triangle BEF$ 的边比验一遍：$CN:CE:EN=\\dfrac{9}{4}:3:\\dfrac{15}{4}=3:4:5$，而 $BE:BF:EF=3:4:5$，三边对应成比例且都是 $3:4:5$ 直角三角形，全部数据自洽。",
      "pitfalls": [
        "解 $x^2+9=(6-x)^2$ 时展开错写成 $36-6x+x^2$，会算错 $CN$，导致③和④全错。",
        "写相似比例式时没对齐对应顶点，把 $BF$ 错对应成 $CN$，会算错 $BF$。"
      ],
      "summary": "正方形中遇垂直平分线和“一线三直角”：先用互余证相似，再用垂直平分线得等边列勾股方程，最后过端点作对边垂线证全等求斜线段长。"
    },
    "17": {
      "answer": "（1）$x_1=-1$，$x_2=\\dfrac{1}{2}$；（2）$1-\\dfrac{\\sqrt{3}}{3}$",
      "knowledge": [
        {
          "name": "因式分解法解一元二次方程",
          "content": "当方程两边有相同的含 $x$ 因式时，不能直接约掉这个因式（否则会丢根），应全部移到一边，提取公因式化为 $A\\cdot B=0$，再分别令 $A=0$ 和 $B=0$。"
        },
        {
          "name": "特殊角的三角函数值",
          "content": "$\\sin 30^\\circ=\\dfrac{1}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$，$\\tan 45^\\circ=1$，$\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$。注意 $\\sin^2 30^\\circ$ 表示 $(\\sin 30^\\circ)^2$。"
        }
      ],
      "keys": [
        {
          "q": "$2x(x+1)=x+1$",
          "m": "两边都有公因式 $(x+1)$，移项后提公因式最简便，切忌两边直接除以 $(x+1)$。",
          "at": [
            [
              1,
              "$2x(x+1)-(x+1)=0$"
            ]
          ]
        },
        {
          "q": "$2\\sin^2 30^\\circ - \\frac{\\cos 60^\\circ}{\\tan 45^\\circ} - (\\tan 30^\\circ - 1)$",
          "m": "先把四个特殊角的三角函数值准确代进去，再按先乘方、再乘除、最后去括号加减的顺序计算。",
          "at": [
            [
              2,
              "$=2\\times\\left(\\dfrac{1}{2}\\right)^2-\\dfrac{\\dfrac{1}{2}}{1}-\\left(\\dfrac{\\sqrt{3}}{3}-1\\right)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算",
          "m": "第（1）题求出两个根，第（2）题算出最简结果。"
        }
      ],
      "idea": "第（1）题把右边的 $(x+1)$ 移到左边提取公因式；第（2）题先逐个代入特殊角三角函数值，再逐步化简，注意括号前的负号。",
      "steps": [
        {
          "title": "（1）移项提公因式解方程",
          "work": [
            "$2x(x+1)=x+1$",
            "$2x(x+1)-(x+1)=0$（把右边的 $x+1$ 整体移到左边）",
            "$(x+1)(2x-1)=0$（提取公因式 $x+1$）",
            "$x+1=0$ 或 $2x-1=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$x_1=-1$，$x_2=\\dfrac{1}{2}$"
          ],
          "why": "如果两边直接除以 $x+1$，就会把 $x+1=0$ 这个根丢掉，所以必须先移项再提公因式。"
        },
        {
          "title": "（2）代入特殊角三角函数值并化简",
          "work": [
            "原式 $=2\\sin^2 30^\\circ - \\dfrac{\\cos 60^\\circ}{\\tan 45^\\circ} - (\\tan 30^\\circ - 1)$",
            "$=2\\times\\left(\\dfrac{1}{2}\\right)^2-\\dfrac{\\dfrac{1}{2}}{1}-\\left(\\dfrac{\\sqrt{3}}{3}-1\\right)$（代入 $\\sin 30^\\circ=\\dfrac{1}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$，$\\tan 45^\\circ=1$，$\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$）",
            "$=2\\times\\dfrac{1}{4}-\\dfrac{1}{2}-\\left(\\dfrac{\\sqrt{3}}{3}-1\\right)$（先算乘方 $\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$，分母 $1$ 省略）",
            "$=\\dfrac{1}{2}-\\dfrac{1}{2}-\\dfrac{\\sqrt{3}}{3}+1$（算乘法 $2\\times\\dfrac{1}{4}=\\dfrac{1}{2}$，去括号注意 $-(-1)=+1$）",
            "$=1-\\dfrac{\\sqrt{3}}{3}$（$\\dfrac{1}{2}-\\dfrac{1}{2}=0$）"
          ],
          "why": "一步只做一件事，特别盯紧括号外面的负号，去括号时括号内每一项都要变号。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=1-\\dfrac{\\sqrt{3}}{3}$"
      ],
      "check": "第（1）题代入验根：$x=-1$ 时左边 $2(-1)\\times 0=0$，右边 $0$；$x=\\dfrac{1}{2}$ 时左边 $2\\times\\dfrac{1}{2}\\times\\dfrac{3}{2}=\\dfrac{3}{2}$，右边 $\\dfrac{1}{2}+1=\\dfrac{3}{2}$，两个根都成立。",
      "pitfalls": [
        "第（1）题两边同除以 $x+1$ 得 $2x=1$，漏掉根 $x_1=-1$。",
        "第（2）题去掉 $-\\left(\\dfrac{\\sqrt{3}}{3}-1\\right)$ 的括号时，忘记把 $-1$ 变成 $+1$，会错算成 $-1-\\dfrac{\\sqrt{3}}{3}$。"
      ],
      "summary": "解含公因式的方程先移项再提公因式；算三角函数混合运算记准特殊角的值，去括号前先看负号。"
    },
    "18": {
      "answer": "$DC$ 的长为 $1$ 或 $2$",
      "knowledge": [
        {
          "name": "等边三角形的性质",
          "content": "等边三角形的三条边都相等，三个内角都是 $60^\\circ$。"
        },
        {
          "name": "一线三等角证相似",
          "content": "一条直线上有三个相等的角（本题边 $BC$ 上有 $\\angle B=\\angle ADE=\\angle C=60^\\circ$）时，利用三角形内角和与平角（或三角形外角性质），能证出两个三角形的两对角分别相等，从而相似。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 是等边三角形",
          "m": "三边都等于 $AB=3$，且 $\\angle B=\\angle C=60^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是等边三角形"
            ],
            [
              2,
              "$BC=AB=3$"
            ]
          ]
        },
        {
          "q": "$\\angle ADE=60^\\circ$",
          "m": "与 $\\angle B=\\angle C=60^\\circ$ 在边 $BC$ 上形成三个 $60^\\circ$ 角，能推出 $\\angle BAD=\\angle CDE$。",
          "at": [
            [
              1,
              "$\\angle ADE=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB=3$，$EC=\\frac{2}{3}$",
          "m": "设 $DC=x$ 后，$BD=3-x$，把四条边代入相似比例式就能列方程求 $x$。",
          "at": [
            [
              2,
              "代入 $AB=3$，$DC=x$，$BD=3-x$，$CE=\\dfrac{2}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $DC$ 的长",
          "m": "解关于 $DC$ 的一元二次方程，并检验解是否满足点 $D$ 在边 $BC$ 上。"
        }
      ],
      "idea": "先用“三个 $60^\\circ$ 角”证明 $\\triangle ABD\\sim\\triangle DCE$，再设 $DC=x$，用 $BD=3-x$ 列比例式解一元二次方程。",
      "steps": [
        {
          "title": "证明 $\\triangle ABD\\sim\\triangle DCE$",
          "work": [
            "$\\because\\triangle ABC$ 是等边三角形",
            "$\\therefore\\angle B=\\angle C=60^\\circ$，$BC=AB=3$（等边三角形的三条边相等，三个角都是 $60^\\circ$）",
            "在 $\\triangle ABD$ 中，$\\angle BAD+\\angle ADB=180^\\circ-\\angle B=180^\\circ-60^\\circ=120^\\circ$（三角形内角和等于 $180^\\circ$）",
            "$\\because$ 点 $D$ 在边 $BC$ 上，$\\angle ADE=60^\\circ$",
            "$\\therefore\\angle CDE+\\angle ADB=180^\\circ-\\angle ADE=180^\\circ-60^\\circ=120^\\circ$（平角是 $180^\\circ$）",
            "$\\therefore\\angle BAD=\\angle CDE$（同角的补角相等，都等于 $120^\\circ-\\angle ADB$）",
            "又 $\\because\\angle B=\\angle C=60^\\circ$",
            "$\\therefore\\triangle ABD\\sim\\triangle DCE$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\angle BAD$ 和 $\\angle CDE$ 加上同一个角 $\\angle ADB$ 都等于 $120^\\circ$，这样就能凑出第二对相等的角。"
        },
        {
          "title": "列比例式并解方程求 $DC$",
          "work": [
            "$\\because\\triangle ABD\\sim\\triangle DCE$",
            "$\\therefore\\dfrac{AB}{DC}=\\dfrac{BD}{CE}$（相似三角形的对应边成比例）",
            "设 $DC=x$（$0<x<3$），则 $BD=BC-DC=3-x$（由第 1 步 $BC=AB=3$）",
            "代入 $AB=3$，$DC=x$，$BD=3-x$，$CE=\\dfrac{2}{3}$，得 $\\dfrac{3}{x}=\\dfrac{3-x}{\\dfrac{2}{3}}$",
            "$x(3-x)=3\\times\\dfrac{2}{3}$（交叉相乘）",
            "$3x-x^2=2$（去括号、计算右边）",
            "$x^2-3x+2=0$（全部移到右边，再左右互换）",
            "$(x-1)(x-2)=0$（因式分解）",
            "$x_1=1$，$x_2=2$",
            "$1$ 和 $2$ 都满足 $0<x<3$，符合题意",
            "$\\therefore DC$ 的长为 $1$ 或 $2$"
          ],
          "why": "按对应顶点顺序 $A\\leftrightarrow D$、$B\\leftrightarrow C$、$D\\leftrightarrow E$ 写比例式，解出两个正根后都要检验点 $D$ 在边 $BC$ 上。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore DC$ 的长为 $1$ 或 $2$"
      ],
      "check": "分别代回比例式验证：当 $DC=1$ 时，$BD=2$，$\\dfrac{AB}{DC}=\\dfrac{3}{1}=3$，$\\dfrac{BD}{CE}=\\dfrac{2}{\\frac{2}{3}}=3$；当 $DC=2$ 时，$BD=1$，$\\dfrac{AB}{DC}=\\dfrac{3}{2}$，$\\dfrac{BD}{CE}=\\dfrac{1}{\\frac{2}{3}}=\\dfrac{3}{2}$，两组都相等。",
      "pitfalls": [
        "解出 $x=1$ 和 $x=2$ 后，受题图上 $BD$ 看起来比 $DC$ 短的影响，随意舍去其中一个答案。题目没规定 $BD$ 和 $DC$ 谁长，两个解都成立。"
      ],
      "summary": "等边三角形里一条边上出现 $60^\\circ$ 角，立刻想到“一线三等角”证两边小三角形相似，再设未知数解方程。"
    },
    "19": {
      "answer": "（1）平均增长率为 $25\\%$；（2）售价应上涨 $6$ 元",
      "knowledge": [
        {
          "name": "平均增长率公式",
          "content": "基数为 $a$，连续两年平均增长率都是 $x$，两年后的数量为 $a(1+x)^2$。解出两个根后，负根（不合实际）要舍去。"
        },
        {
          "name": "销售利润问题的数量关系",
          "content": "每千克利润 $=$ 售价 $-$ 进价；每周总利润 $=$ 每千克利润 $\\times$ 每周销售量。求出方程的根后，必须核对题目给出的售价上限等限制条件。"
        }
      ],
      "keys": [
        {
          "q": "$2019$ 年种植 $64$ 亩，到 $2021$ 年的种植面积达到 $100$ 亩",
          "m": "从 $2019$ 年到 $2021$ 年经过了 $2$ 年，列方程 $64(1+x)^2=100$。",
          "at": [
            [
              1,
              "$64(1+x)^2=100$"
            ]
          ]
        },
        {
          "q": "售价为 $8$ 元/千克时，每周能售出 $400$ 千克，售价每上涨 $1$ 元，每周销售量减少 $20$ 千克",
          "m": "设售价上涨 $y$ 元，新售价为 $(8+y)$ 元/千克，每周销售量为 $(400-20y)$ 千克。",
          "at": [
            [
              2,
              "上涨后售价为 $(8+y)$ 元/千克，每周销售量为 $(400-20y)$ 千克"
            ]
          ]
        },
        {
          "q": "进价为 $6$ 元/千克",
          "m": "每千克利润是新售价减进价，即 $(8+y-6)=(y+2)$ 元。",
          "at": [
            [
              2,
              "每千克利润为 $(8+y-6)=(y+2)$ 元"
            ]
          ]
        },
        {
          "q": "该水果售价不能超过 $15$ 元",
          "m": "限制条件是 $8+y\\le 15$，用来在两个正根中取舍。",
          "at": [
            [
              3,
              "$\\because$ 该水果售价不能超过 $15$ 元"
            ]
          ]
        },
        {
          "q": "每周获利 $2240$ 元",
          "m": "总利润等于 $2240$，据此列出关于 $y$ 的一元二次方程。",
          "at": [
            [
              2,
              "$(y+2)(400-20y)=2240$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "售价应上涨多少元",
          "m": "注意题目问的是“上涨多少元”（即 $y$），不是上涨后的售价。"
        }
      ],
      "idea": "第（1）题直接套用两年平均增长率公式开平方求解；第（2）题设售价上涨 $y$ 元，分别表示每千克利润和每周销量，列方程求解后按“售价不超过 $15$ 元”舍去不合题意的根。",
      "steps": [
        {
          "title": "（1）列方程求平均增长率",
          "work": [
            "设该基地这两年“玫瑰香”种植面积的平均增长率为 $x$",
            "根据“$2019$ 年面积 $\\times(1+\\text{平均增长率})^2=2021$ 年面积”，列方程：",
            "$64(1+x)^2=100$",
            "$(1+x)^2=\\dfrac{100}{64}=\\dfrac{25}{16}$（两边同除以 $64$ 并约分）",
            "$1+x=\\dfrac{5}{4}$ 或 $1+x=-\\dfrac{5}{4}$（直接开平方）",
            "$x_1=\\dfrac{1}{4}=25\\%$，$x_2=-\\dfrac{9}{4}$",
            "$\\because$ 增长率不能小于 $-1$（且本题种植面积增加，$x>0$），$\\therefore x_2=-\\dfrac{9}{4}$ 舍去",
            "答：该基地这两年“玫瑰香”种植面积的平均增长率为 $25\\%$"
          ],
          "why": "$64$ 和 $100$ 都是完全平方数，把 $64$ 除到右边直接开平方，比展开括号再套公式简单得多。"
        },
        {
          "title": "（2）设未知数，列利润方程并求解",
          "work": [
            "设售价应上涨 $y$ 元",
            "则上涨后售价为 $(8+y)$ 元/千克，每周销售量为 $(400-20y)$ 千克，每千克利润为 $(8+y-6)=(y+2)$ 元",
            "根据“每千克利润 $\\times$ 每周销售量 $=$ 每周获利”，列方程：",
            "$(y+2)(400-20y)=2240$",
            "$(y+2)(20-y)=112$（两边同除以 $20$，先化小数字）",
            "$20y-y^2+40-2y=112$（展开括号）",
            "$-y^2+18y-72=0$（移项、合并同类项）",
            "$y^2-18y+72=0$（两边同乘 $-1$）",
            "$(y-6)(y-12)=0$（因式分解）",
            "$y_1=6$，$y_2=12$"
          ],
          "why": "先在等式两边同除以 $20$，系数马上变小，很容易十字相乘因式分解。"
        },
        {
          "title": "（2）按售价上限检验并作答",
          "work": [
            "$\\because$ 该水果售价不能超过 $15$ 元",
            "当 $y=6$ 时，售价为 $8+6=14$（元），$14\\le 15$，符合题意",
            "当 $y=12$ 时，售价为 $8+12=20$（元），$20>15$，不符合题意，舍去",
            "答：售价应上涨 $6$ 元"
          ],
          "why": "应用题解出两个正根后，一定要回到题干核对每一条实际限制条件。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "答：售价应上涨 $6$ 元"
      ],
      "check": "第（1）题：$64\\times 1.25=80$，$80\\times 1.25=100$（亩）；第（2）题：上涨 $6$ 元后售价 $14$ 元，每千克赚 $14-6=8$ 元，每周卖 $400-20\\times 6=280$ 千克，总获利 $8\\times 280=2240$ 元，完全正确。",
      "pitfalls": [
        "第（2）题把“不能超过 $15$ 元”误当成“上涨的金额 $y\\le 15$”，导致把 $y=12$ 错留下来。$15$ 元限制的是上涨后的售价 $8+y$。",
        "把“售价上涨 $y$ 元”误记成“售价为 $y$ 元”，最后写成 $14$ 元答非所问。"
      ],
      "summary": "增长率问题先除系数再直接开平方；利润应用题列“单件利润 $\\times$ 销量 $=$ 总利润”，解完必查价格或销量限制。"
    },
    "20": {
      "answer": "（1）$\\triangle A_1B_1C_1$ 见图解（顶点 $A_1(2,1)$，$B_1(1,4)$，$C_1(3,2)$），点 $C_1$ 的坐标为 $(3,2)$；（2）$\\triangle A_2B_2C_2$ 见图解（顶点 $A_2(-4,2)$，$B_2(-2,8)$，$C_2(-6,4)$），点 $C_2$ 的坐标为 $(-6,4)$；（3）$D_2(2a,2b)$",
      "knowledge": [
        {
          "name": "关于 $y$ 轴对称的点的坐标规律",
          "content": "点 $(x,y)$ 关于 $y$ 轴对称的点的坐标是 $(-x,y)$，也就是横坐标互为相反数，纵坐标不变。"
        },
        {
          "name": "以原点为位似中心的坐标变化",
          "content": "以原点 $O$ 为位似中心，把图形放大为原来的 $k$ 倍时：新图形与原图形在原点同侧，对应点坐标都乘 $k$；在原点异侧，对应点坐标都乘 $-k$。"
        }
      ],
      "keys": [
        {
          "q": "$A(-2, 1)$，$B(-1, 4)$，$C(-3, 2)$",
          "m": "把这三个顶点的坐标按对称、位似规律逐个算出新坐标，再描点连线。",
          "at": [
            [
              1,
              "由 $A(-2,1)$ 得 $A_1(2,1)$"
            ],
            [
              2,
              "由 $A(-2,1)$ 得 $A_2(-4,2)$"
            ]
          ]
        },
        {
          "q": "关于 $y$ 轴对称",
          "m": "横坐标变相反数，纵坐标不变。",
          "at": [
            [
              1,
              "关于 $y$ 轴对称时，横坐标互为相反数，纵坐标不变"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，位似比为 $1:2$，在 $y$ 轴的左侧",
          "m": "原 $\\triangle ABC$ 也在 $y$ 轴左侧，说明新图形与原图形在原点同侧，放大到原来的 $2$ 倍，横、纵坐标都乘 $2$。",
          "at": [
            [
              2,
              "新图形 $\\triangle A_2B_2C_2$ 与原图形 $\\triangle ABC$ 都在 $y$ 轴左侧（原点同侧），放大到原来的 $2$ 倍"
            ]
          ]
        },
        {
          "q": "点 $D(a, b)$ 在线段 $AB$ 上",
          "m": "图形上每一个点的坐标变化规律和三个顶点完全相同。",
          "at": [
            [
              3,
              "线段 $AB$ 上任意一点 $D(a,b)$ 的横、纵坐标都乘 $2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "经过（2）的变化后 $D$ 的对应点 $D_2$ 的坐标",
          "m": "把 $a$ 和 $b$ 都乘 $2$。"
        }
      ],
      "idea": "先根据坐标变化规律算出第（1）问对称后、第（2）问同侧放大 $2$ 倍后的各顶点坐标，再在网格中描点连线，第（3）问沿用第（2）问的坐标规律。",
      "steps": [
        {
          "title": "（1）求对称顶点坐标并画 $\\triangle A_1B_1C_1$",
          "work": [
            "关于 $y$ 轴对称时，横坐标互为相反数，纵坐标不变",
            "由 $A(-2,1)$ 得 $A_1(2,1)$",
            "由 $B(-1,4)$ 得 $B_1(1,4)$",
            "由 $C(-3,2)$ 得 $C_1(3,2)$",
            "在坐标系中描出点 $A_1$、$B_1$、$C_1$，顺次连接，即得 $\\triangle A_1B_1C_1$（图中红色三角形）",
            "点 $C_1$ 的坐标为 $(3,2)$"
          ],
          "why": "先算准三个顶点的坐标再在格点上描点，画图又快又准。"
        },
        {
          "title": "（2）求位似顶点坐标并画 $\\triangle A_2B_2C_2$",
          "work": [
            "$\\because$ 位似中心是原点 $O$，位似比为 $1:2$，新图形 $\\triangle A_2B_2C_2$ 与原图形 $\\triangle ABC$ 都在 $y$ 轴左侧（原点同侧），放大到原来的 $2$ 倍",
            "$\\therefore$ 三个顶点的横坐标和纵坐标都乘 $2$",
            "由 $A(-2,1)$ 得 $A_2(-4,2)$",
            "由 $B(-1,4)$ 得 $B_2(-2,8)$",
            "由 $C(-3,2)$ 得 $C_2(-6,4)$",
            "在坐标系中描出点 $A_2$、$B_2$、$C_2$，顺次连接，即得 $\\triangle A_2B_2C_2$（图中蓝色三角形）",
            "点 $C_2$ 的坐标为 $(-6,4)$"
          ],
          "why": "“位似比为 $1:2$”并且要求“放大后”，说明边长变成原来的 $2$ 倍；“在 $y$ 轴的左侧”指明了同侧，所以乘正数 $2$。"
        },
        {
          "title": "（3）写对应点 $D_2$ 的坐标",
          "work": [
            "按第（2）问的变换规律，线段 $AB$ 上任意一点 $D(a,b)$ 的横、纵坐标都乘 $2$",
            "$\\therefore$ 点 $D_2$ 的坐标为 $(2a,2b)$"
          ],
          "why": "位似变换对图形上的每一个点都适用，不只是三个顶点。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 点 $D_2$ 的坐标为 $(2a,2b)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 384.14\"><polygon points=\"301.96,289.04 269.64,192.07 334.29,256.71\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"108.04,256.71 172.68,62.79 43.39,192.07\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"43.39\" y1=\"353.68\" x2=\"43.39\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"75.71\" y1=\"353.68\" x2=\"75.71\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"108.04\" y1=\"353.68\" x2=\"108.04\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.36\" y1=\"353.68\" x2=\"140.36\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"172.68\" y1=\"353.68\" x2=\"172.68\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"353.68\" x2=\"205\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.32\" y1=\"353.68\" x2=\"237.32\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269.64\" y1=\"353.68\" x2=\"269.64\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"301.96\" y1=\"353.68\" x2=\"301.96\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"334.29\" y1=\"353.68\" x2=\"334.29\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"366.61\" y1=\"353.68\" x2=\"366.61\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"353.68\" x2=\"366.61\" y2=\"353.68\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"321.36\" x2=\"366.61\" y2=\"321.36\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"289.04\" x2=\"366.61\" y2=\"289.04\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"256.71\" x2=\"366.61\" y2=\"256.71\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"224.39\" x2=\"366.61\" y2=\"224.39\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"192.07\" x2=\"366.61\" y2=\"192.07\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"159.75\" x2=\"366.61\" y2=\"159.75\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"127.43\" x2=\"366.61\" y2=\"127.43\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"95.11\" x2=\"366.61\" y2=\"95.11\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"62.79\" x2=\"366.61\" y2=\"62.79\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.39\" y1=\"30.46\" x2=\"366.61\" y2=\"30.46\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"321.36\" x2=\"386\" y2=\"321.36\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"237.32\" y1=\"360.14\" x2=\"237.32\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,321.36 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M237.32,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"205\" y1=\"318.36\" x2=\"205\" y2=\"324.36\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"269.64\" y1=\"318.36\" x2=\"269.64\" y2=\"324.36\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"237.32\" y1=\"321.36\" x2=\"108.04\" y2=\"256.71\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.32\" y1=\"321.36\" x2=\"172.68\" y2=\"62.79\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.32\" y1=\"321.36\" x2=\"43.39\" y2=\"192.07\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"172.68,289.04 205,192.07 140.36,256.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"301.96,289.04 269.64,192.07 334.29,256.71\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"108.04,256.71 172.68,62.79 43.39,192.07\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"382\" y=\"339.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"245.32\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"223.32\" y=\"337.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"201\" y=\"337.36\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">−1</text><text x=\"265.64\" y=\"337.36\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><circle cx=\"172.68\" cy=\"289.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"156.68\" y=\"305.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">A</text><circle cx=\"205\" cy=\"192.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"210\" y=\"186.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B</text><circle cx=\"140.36\" cy=\"256.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"133.36\" y=\"245.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><circle cx=\"301.96\" cy=\"289.04\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"305.96\" y=\"305.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"269.64\" cy=\"192.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"274.64\" y=\"186.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"334.29\" cy=\"256.71\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"341.29\" y=\"260.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"108.04\" cy=\"256.71\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"91\" y=\"278\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"172.68\" cy=\"62.79\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"178.68\" y=\"58.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"43.39\" cy=\"192.07\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"21\" y=\"182\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "在坐标系中画出对称图形 $\\triangle A_1B_1C_1$ 和位似图形 $\\triangle A_2B_2C_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "关于 $y$ 轴对称的 $\\triangle A_1B_1C_1$（$C_1(3,2)$）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "放大后的位似图形 $\\triangle A_2B_2C_2$（$C_2(-6,4)$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "位似中心 $O$ 与各对应顶点的连线"
            }
          ]
        }
      ],
      "check": "看图解中的绿色虚线：原点 $O$ 分别与 $A,A_2$、$B,B_2$、$C,C_2$ 三点共线，且 $OA_2=2OA$，$OB_2=2OB$，$OC_2=2OC$，说明位似图形完全正确。",
      "pitfalls": [
        "第（1）问把关于 $y$ 轴对称错记成纵坐标变号，画出关于 $x$ 轴对称的图形。",
        "第（2）问没注意“在 $y$ 轴的左侧”，把坐标乘 $-2$ 画到了第四象限，连带第（3）问也会错写成 $(-2a,-2b)$。"
      ],
      "summary": "坐标系作图先算顶点坐标：关于 $y$ 轴对称“横反纵不变”；以原点为位似中心放大 $2$ 倍，同侧乘 $2$，异侧乘 $-2$。"
    },
    "21": {
      "answer": "（1）一次函数解析式为 $y=x+1$，反比例函数解析式为 $y=\\dfrac{6}{x}$；（2）$p\\le -2$ 或 $p>0$",
      "knowledge": [
        {
          "name": "待定系数法求一次函数与反比例函数解析式",
          "content": "求反比例函数 $y=\\dfrac{k_2}{x}$ 只需一个已知点求出 $k_2=xy$；求一次函数 $y=k_1x+b$ 需把两个已知点代入列二元一次方程组。"
        },
        {
          "name": "反比例函数的增减性与跨象限比较",
          "content": "对于 $y=\\dfrac{k}{x}$（$k>0$），第一象限的纵坐标全是正数，第三象限的纵坐标全是负数，且在每个象限内 $y$ 随 $x$ 的增大而减小。已知函数值大小求自变量范围时，必须把两个象限都检查一遍。"
        }
      ],
      "keys": [
        {
          "q": "$A(2, m)$，$B(n, -2)$",
          "m": "点 $A$ 在第一象限所以 $m>0$；求出反比例函数后，把 $B(n,-2)$ 代入就能求出 $n$。",
          "at": [
            [
              1,
              "由题图知点 $A(2,m)$ 在第一象限"
            ],
            [
              2,
              "把 $B(n,-2)$ 代入 $y=\\dfrac{6}{x}$"
            ]
          ]
        },
        {
          "q": "$AC\\perp x$ 轴，垂足为 $C$，且 $S_{\\triangle OAC}=3$",
          "m": "$\\triangle OAC$ 是直角三角形，$OC=2$、$AC=m$，用面积公式能直接求出 $m$。",
          "at": [
            [
              1,
              "$\\because AC\\perp x$ 轴，$S_{\\triangle OAC}=3$"
            ]
          ]
        },
        {
          "q": "$P(p, y_1)$，$Q(-2, y_2)$ 是函数 $y=\\frac{k_2}{x}$ 图象上的两点，且 $y_1\\ge y_2$",
          "m": "先算出 $y_2=-3$，再在双曲线 $y=\\dfrac{6}{x}$ 的两支上找出所有纵坐标不小于 $-3$ 的点。",
          "at": [
            [
              3,
              "把 $x=-2$ 代入 $y=\\dfrac{6}{x}$"
            ],
            [
              3,
              "在第三象限（$p<0$）"
            ],
            [
              3,
              "在第一象限（$p>0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出实数 $p$ 的取值范围",
          "m": "把第三象限和第一象限里满足条件的 $p$ 合并写出来，注意 $p=-2$ 能取等号，$p=0$ 不能取。"
        }
      ],
      "idea": "第（1）问先由 $\\triangle OAC$ 的面积求出点 $A$ 的纵坐标 $m$，进而定出反比例函数、点 $B$ 坐标和一次函数；第（2）问先求 $y_2=-3$，再结合双曲线在第一、三象限的两支分别讨论。",
      "steps": [
        {
          "title": "（1）由面积求点 $A$ 坐标及反比例函数解析式",
          "work": [
            "由题图知点 $A(2,m)$ 在第一象限，所以 $m>0$，$OC=2$，$AC=m$",
            "$\\because AC\\perp x$ 轴，$S_{\\triangle OAC}=3$（图中绿色填充）",
            "$\\therefore\\dfrac{1}{2}\\cdot OC\\cdot AC=3$（直角三角形面积公式）",
            "$\\dfrac{1}{2}\\times 2\\times m=3$（代入 $OC=2$，$AC=m$）",
            "$m=3$",
            "$\\therefore$ 点 $A$ 的坐标为 $(2,3)$",
            "把 $A(2,3)$ 代入 $y=\\dfrac{k_2}{x}$，得 $3=\\dfrac{k_2}{2}$",
            "$k_2=6$（两边都乘 $2$）",
            "$\\therefore$ 反比例函数的解析式为 $y=\\dfrac{6}{x}$"
          ],
          "why": "三角形 $OAC$ 的底 $OC$ 已知是 $2$，高 $AC$ 就是 $m$，面积等于 $3$ 立刻给出 $m=3$。"
        },
        {
          "title": "（1）求点 $B$ 坐标及一次函数解析式",
          "work": [
            "把 $B(n,-2)$ 代入 $y=\\dfrac{6}{x}$，得 $-2=\\dfrac{6}{n}$",
            "$-2n=6$（两边都乘 $n$）",
            "$n=-3$（两边同除以 $-2$）",
            "$\\therefore$ 点 $B$ 的坐标为 $(-3,-2)$",
            "把 $A(2,3)$ 和 $B(-3,-2)$ 代入 $y=k_1x+b$，得：",
            "$2k_1+b=3$，$-3k_1+b=-2$",
            "两式相减，得 $2k_1-(-3k_1)=3-(-2)$",
            "$5k_1=5$，$k_1=1$",
            "把 $k_1=1$ 代入 $2k_1+b=3$，得 $2+b=3$，$b=1$",
            "$\\therefore$ 一次函数的解析式为 $y=x+1$"
          ],
          "why": "点 $B$ 同时在两条图象上，先用已经求出来的反比例函数定出点 $B$ 的完整坐标，再求一次函数。"
        },
        {
          "title": "（2）分两支求满足 $y_1\\ge y_2$ 的 $p$ 的范围",
          "work": [
            "把 $x=-2$ 代入 $y=\\dfrac{6}{x}$，得 $y_2=\\dfrac{6}{-2}=-3$，即点 $Q(-2,-3)$ 在第三象限",
            "过点 $Q(-2,-3)$ 作水平直线 $y=-3$ 和竖直线 $x=-2$（图中蓝色虚线），我们要找双曲线上位于直线 $y=-3$ 上方及交点处的点（图中红色实线部分）",
            "① 在第三象限（$p<0$）：$\\because k_2=6>0$，$\\therefore y$ 随 $x$ 的增大而减小",
            "要使 $y_1\\ge y_2$（即 $y_1\\ge -3$），需要横坐标 $p\\le -2$",
            "② 在第一象限（$p>0$）：所有点的纵坐标都满足 $y_1=\\dfrac{6}{p}>0>-3=y_2$",
            "$\\therefore$ 所有 $p>0$ 都满足 $y_1\\ge y_2$",
            "综上，实数 $p$ 的取值范围是 $p\\le -2$ 或 $p>0$"
          ],
          "why": "双曲线有两支，只看点 $Q$ 所在的第三象限一定会漏掉整个第一象限，画一条水平线 $y=-3$ 就能一眼看全两支。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "综上，实数 $p$ 的取值范围是 $p\\le -2$ 或 $p>0$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 369.66\"><polygon points=\"200,187.86 260.69,96.83 260.69,187.86\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"187.86\" x2=\"376\" y2=\"187.86\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"345.66\" x2=\"200\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,187.86 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M200,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"42.21,315.31 43.97,313.55 45.73,311.78 47.5,310.02 49.26,308.26 51.03,306.49 52.79,304.73 54.55,302.96 56.32,301.2 58.08,299.44 59.84,297.67 61.61,295.91 63.37,294.14 65.14,292.38 66.9,290.62 68.66,288.85 70.43,287.09 72.19,285.33 73.96,283.56 75.72,281.8 77.48,280.03 79.25,278.27 81.01,276.51 82.77,274.74 84.54,272.98 86.3,271.22 88.07,269.45 89.83,267.69 91.59,265.92 93.36,264.16 95.12,262.4 96.88,260.63 98.65,258.87 100.41,257.11 102.18,255.34 103.94,253.58 105.7,251.81 107.47,250.05 109.23,248.29 110.99,246.52 112.76,244.76 114.52,242.99 116.29,241.23 118.05,239.47 119.81,237.7 121.58,235.94 123.34,234.18 125.11,232.41 126.87,230.65 128.63,228.88 130.4,227.12 132.16,225.36 133.92,223.59 135.69,221.83 137.45,220.07 139.22,218.3 140.98,216.54 142.74,214.77 144.51,213.01 146.27,211.25 148.03,209.48 149.8,207.72 151.56,205.96 153.33,204.19 155.09,202.43 156.85,200.66 158.62,198.9 160.38,197.14 162.14,195.37 163.91,193.61 165.67,191.84 167.44,190.08 169.2,188.32 170.96,186.55 172.73,184.79 174.49,183.03 176.26,181.26 178.02,179.5 179.78,177.73 181.55,175.97 183.31,174.21 185.07,172.44 186.84,170.68 188.6,168.92 190.37,167.15 192.13,165.39 193.89,163.62 195.66,161.86 197.42,160.1 199.18,158.33 200.95,156.57 202.71,154.81 204.48,153.04 206.24,151.28 208,149.51 209.77,147.75 211.53,145.99 213.29,144.22 215.06,142.46 216.82,140.69 218.59,138.93 220.35,137.17 222.11,135.4 223.88,133.64 225.64,131.88 227.41,130.11 229.17,128.35 230.93,126.58 232.7,124.82 234.46,123.06 236.22,121.29 237.99,119.53 239.75,117.77 241.52,116 243.28,114.24 245.04,112.47 246.81,110.71 248.57,108.95 250.33,107.18 252.1,105.42 253.86,103.66 255.63,101.89 257.39,100.13 259.15,98.36 260.92,96.6 262.68,94.84 264.44,93.07 266.21,91.31 267.97,89.54 269.74,87.78 271.5,86.02 273.26,84.25 275.03,82.49 276.79,80.73 278.56,78.96 280.32,77.2 282.08,75.43 283.85,73.67 285.61,71.91 287.37,70.14 289.14,68.38 290.9,66.62 292.67,64.85 294.43,63.09 296.19,61.32 297.96,59.56 299.72,57.8 301.48,56.03 303.25,54.27 305.01,52.51 306.78,50.74 308.54,48.98 310.3,47.21 312.07,45.45 313.83,43.69 315.59,41.92 317.36,40.16 319.12,38.39 320.89,36.63 322.65,34.87 324.41,33.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"139.31,278.9 139.46,279.12 139.61,279.35 139.77,279.58 139.92,279.82 140.07,280.05 140.22,280.28 140.37,280.52 140.52,280.75 140.68,280.99 140.83,281.23 140.98,281.47 141.13,281.71 141.28,281.95 141.43,282.2 141.59,282.44 141.74,282.69 141.89,282.94 142.04,283.19 142.19,283.44 142.34,283.69 142.5,283.94 142.65,284.19 142.8,284.45 142.95,284.71 143.1,284.97 143.26,285.23 143.41,285.49 143.56,285.75 143.71,286.01 143.86,286.28 144.01,286.54 144.17,286.81 144.32,287.08 144.47,287.35 144.62,287.63 144.77,287.9 144.92,288.18 145.08,288.45 145.23,288.73 145.38,289.01 145.53,289.29 145.68,289.58 145.83,289.86 145.99,290.15 146.14,290.44 146.29,290.73 146.44,291.02 146.59,291.31 146.74,291.61 146.9,291.9 147.05,292.2 147.2,292.5 147.35,292.8 147.5,293.1 147.66,293.41 147.81,293.72 147.96,294.02 148.11,294.34 148.26,294.65 148.41,294.96 148.57,295.28 148.72,295.6 148.87,295.91 149.02,296.24 149.17,296.56 149.32,296.89 149.48,297.21 149.63,297.54 149.78,297.87 149.93,298.21 150.08,298.54 150.23,298.88 150.39,299.22 150.54,299.56 150.69,299.9 150.84,300.25 150.99,300.6 151.14,300.95 151.3,301.3 151.45,301.66 151.6,302.01 151.75,302.37 151.9,302.73 152.06,303.1 152.21,303.46 152.36,303.83 152.51,304.2 152.66,304.57 152.81,304.95 152.97,305.33 153.12,305.71 153.27,306.09 153.42,306.47 153.57,306.86 153.72,307.25 153.88,307.64 154.03,308.04 154.18,308.44 154.33,308.84 154.48,309.24 154.63,309.65 154.79,310.06 154.94,310.47 155.09,310.88 155.24,311.3 155.39,311.72 155.54,312.14 155.7,312.57 155.85,313 156,313.43 156.15,313.86 156.3,314.3 156.46,314.74 156.61,315.18 156.76,315.63 156.91,316.08 157.06,316.53 157.21,316.99 157.37,317.45 157.52,317.91 157.67,318.38 157.82,318.85 157.97,319.32 158.12,319.8 158.28,320.28 158.43,320.76 158.58,321.25 158.73,321.74 158.88,322.23 159.03,322.73 159.19,323.23 159.34,323.73 159.49,324.24 159.64,324.76 159.79,325.27 159.94,325.79 160.1,326.32 160.25,326.85 160.4,327.38 160.55,327.92 160.7,328.46 160.86,329 161.01,329.55 161.16,330.1 161.31,330.66 161.46,331.22 161.61,331.79 161.77,332.36 161.92,332.94 162.07,333.52 162.22,334.1 162.37,334.69 162.52,335.29 162.68,335.89 162.83,336.49 162.98,337.1 163.13,337.71 163.28,338.33 163.43,338.96 163.59,339.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"33.1,220.97 33.77,221.1 34.43,221.23 35.09,221.37 35.76,221.5 36.42,221.64 37.09,221.77 37.75,221.91 38.41,222.05 39.08,222.19 39.74,222.34 40.41,222.48 41.07,222.62 41.73,222.77 42.4,222.92 43.06,223.07 43.72,223.22 44.39,223.37 45.05,223.52 45.72,223.67 46.38,223.83 47.04,223.98 47.71,224.14 48.37,224.3 49.03,224.46 49.7,224.62 50.36,224.78 51.03,224.95 51.69,225.11 52.35,225.28 53.02,225.45 53.68,225.62 54.34,225.79 55.01,225.97 55.67,226.14 56.34,226.32 57,226.5 57.66,226.68 58.33,226.86 58.99,227.04 59.66,227.23 60.32,227.42 60.98,227.6 61.65,227.79 62.31,227.99 62.97,228.18 63.64,228.38 64.3,228.58 64.97,228.78 65.63,228.98 66.29,229.18 66.96,229.39 67.62,229.6 68.28,229.81 68.95,230.02 69.61,230.23 70.28,230.45 70.94,230.67 71.6,230.89 72.27,231.12 72.93,231.34 73.59,231.57 74.26,231.8 74.92,232.03 75.59,232.27 76.25,232.51 76.91,232.75 77.58,232.99 78.24,233.24 78.91,233.49 79.57,233.74 80.23,233.99 80.9,234.25 81.56,234.51 82.22,234.77 82.89,235.04 83.55,235.31 84.22,235.58 84.88,235.85 85.54,236.13 86.21,236.41 86.87,236.7 87.53,236.99 88.2,237.28 88.86,237.57 89.53,237.87 90.19,238.17 90.85,238.48 91.52,238.79 92.18,239.1 92.84,239.42 93.51,239.74 94.17,240.07 94.84,240.4 95.5,240.73 96.16,241.07 96.83,241.41 97.49,241.76 98.16,242.11 98.82,242.47 99.48,242.83 100.15,243.19 100.81,243.56 101.47,243.94 102.14,244.32 102.8,244.7 103.47,245.09 104.13,245.49 104.79,245.89 105.46,246.3 106.12,246.71 106.78,247.13 107.45,247.56 108.11,247.99 108.78,248.43 109.44,248.87 110.1,249.32 110.77,249.78 111.43,250.24 112.09,250.71 112.76,251.19 113.42,251.68 114.09,252.17 114.75,252.67 115.41,253.18 116.08,253.69 116.74,254.22 117.41,254.75 118.07,255.3 118.73,255.85 119.4,256.41 120.06,256.97 120.72,257.55 121.39,258.14 122.05,258.74 122.72,259.35 123.38,259.97 124.04,260.6 124.71,261.24 125.37,261.89 126.03,262.56 126.7,263.23 127.36,263.92 128.03,264.62 128.69,265.34 129.35,266.07 130.02,266.81 130.68,267.56 131.34,268.33 132.01,269.12 132.67,269.92 133.34,270.74 134,271.57 134.66,272.42 135.33,273.29 135.99,274.18 136.66,275.08 137.32,276 137.98,276.95 138.65,277.91 139.31,278.9\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"235.81,33.57 236.63,37.02 237.45,40.32 238.26,43.48 239.08,46.5 239.9,49.41 240.72,52.19 241.54,54.87 242.36,57.44 243.18,59.91 244,62.3 244.82,64.59 245.64,66.81 246.46,68.94 247.28,71 248.1,72.99 248.92,74.92 249.74,76.78 250.55,78.58 251.37,80.32 252.19,82.01 253.01,83.64 253.83,85.23 254.65,86.77 255.47,88.26 256.29,89.71 257.11,91.12 257.93,92.49 258.75,93.82 259.57,95.11 260.39,96.37 261.21,97.59 262.02,98.79 262.84,99.95 263.66,101.08 264.48,102.18 265.3,103.26 266.12,104.31 266.94,105.33 267.76,106.33 268.58,107.3 269.4,108.25 270.22,109.18 271.04,110.09 271.86,110.97 272.68,111.84 273.5,112.69 274.31,113.52 275.13,114.33 275.95,115.12 276.77,115.9 277.59,116.66 278.41,117.4 279.23,118.13 280.05,118.84 280.87,119.54 281.69,120.23 282.51,120.9 283.33,121.56 284.15,122.2 284.97,122.84 285.78,123.46 286.6,124.07 287.42,124.67 288.24,125.25 289.06,125.83 289.88,126.39 290.7,126.95 291.52,127.49 292.34,128.03 293.16,128.56 293.98,129.07 294.8,129.58 295.62,130.08 296.44,130.57 297.26,131.05 298.07,131.53 298.89,132 299.71,132.45 300.53,132.91 301.35,133.35 302.17,133.79 302.99,134.22 303.81,134.64 304.63,135.06 305.45,135.47 306.27,135.87 307.09,136.27 307.91,136.66 308.73,137.05 309.54,137.43 310.36,137.8 311.18,138.17 312,138.53 312.82,138.89 313.64,139.25 314.46,139.59 315.28,139.94 316.1,140.27 316.92,140.61 317.74,140.94 318.56,141.26 319.38,141.58 320.2,141.9 321.02,142.21 321.83,142.51 322.65,142.82 323.47,143.12 324.29,143.41 325.11,143.7 325.93,143.99 326.75,144.27 327.57,144.55 328.39,144.83 329.21,145.1 330.03,145.37 330.85,145.64 331.67,145.9 332.49,146.16 333.3,146.42 334.12,146.67 334.94,146.92 335.76,147.17 336.58,147.41 337.4,147.65 338.22,147.89 339.04,148.13 339.86,148.36 340.68,148.59 341.5,148.82 342.32,149.04 343.14,149.26 343.96,149.48 344.78,149.7 345.59,149.92 346.41,150.13 347.23,150.34 348.05,150.55 348.87,150.75 349.69,150.95 350.51,151.15 351.33,151.35 352.15,151.55 352.97,151.74 353.79,151.94 354.61,152.13 355.43,152.32 356.25,152.5 357.06,152.69 357.88,152.87 358.7,153.05 359.52,153.23 360.34,153.41 361.16,153.58 361.98,153.75 362.8,153.93 363.62,154.1 364.44,154.26 365.26,154.43 366.08,154.6 366.9,154.76\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.69\" y1=\"96.83\" x2=\"260.69\" y2=\"187.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"187.86\" x2=\"260.69\" y2=\"96.83\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.1\" y1=\"278.9\" x2=\"357.79\" y2=\"278.9\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.31\" y1=\"278.9\" x2=\"139.31\" y2=\"187.86\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"205.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"208\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"186\" y=\"203.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"252.69,187.86 252.69,179.86 260.69,179.86\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"260.69\" cy=\"96.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"276\" y=\"101\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">A</text><circle cx=\"108.97\" cy=\"248.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"93\" y=\"233\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B</text><circle cx=\"260.69\" cy=\"187.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"256.69\" y=\"205.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><circle cx=\"139.31\" cy=\"278.9\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"118\" y=\"297\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">Q</text><text x=\"129.31\" y=\"179.86\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">−2</text><text x=\"301.24\" y=\"270.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">y = −3</text></svg>",
          "caption": "过点 $Q(-2,-3)$ 作直线 $y=-3$，找出双曲线 $y=\\dfrac{6}{x}$ 上纵坐标不小于 $-3$ 的部分",
          "legend": [
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "第（1）问中的 $\\triangle OAC$（面积为 $3$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "过点 $Q$ 的水平线 $y=-3$ 与竖直线 $x=-2$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "满足 $y_1\\ge y_2$ 的双曲线部分（对应 $p\\le -2$ 或 $p>0$）"
            }
          ]
        }
      ],
      "check": "第（2）题取点验证：$p=-3$ 时 $y_1=-2>-3$（满足）；$p=-1$ 时 $y_1=-6<-3$（不满足）；$p=100$ 时 $y_1=0.06>-3$（满足），说明 $p\\le -2$ 或 $p>0$ 准确无误。",
      "pitfalls": [
        "第（2）问只在第三象限用增减性得出 $p\\le -2$，忘记第一象限 $p>0$ 时 $y_1>0>-3$ 全部成立，漏掉“或 $p>0$”。",
        "把 $p>0$ 误写成 $p\\ge 0$，忘记反比例函数分母 $p$ 不能为 $0$。"
      ],
      "summary": "已知反比例函数上一点纵坐标求 $y_1\\ge y_2$ 的范围：画水平线 $y=y_2$，找出双曲线在水平线上方（含交点）的所有部分，绝不漏看另一象限的分支。"
    },
    "22": {
      "answer": "雷峰塔的高度 $AB$ 为 $62$ 米",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "标杆和塔都垂直于地面，所以标杆平行于塔，从而形成两对相似的直角三角形。用两次相似就能消掉测不到的水平距离 $CA$。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，竖直边的比等于水平边的比。当有两个未知数（塔高和塔底距离）时，两次测量列出两个比例式联立求解。"
        }
      ],
      "keys": [
        {
          "q": "垂直于地面竖立了高度为 $2$ 米的标杆 $CD$",
          "m": "标杆 $CD$、平移后的标杆 $GH$ 和塔 $AB$ 都垂直于地面，且 $CD=GH=2$ 米。",
          "at": [
            [
              1,
              "$\\because CD\\perp FA$，$GH\\perp FA$，$AB\\perp FA$"
            ],
            [
              2,
              "代入 $CD=2$，$EC=3$"
            ]
          ]
        },
        {
          "q": "测得 $EC=3$ 米",
          "m": "第一次测量得到 $\\triangle ECD\\sim\\triangle EAB$，其中 $EA=EC+CA=3+x$。",
          "at": [
            [
              2,
              "$\\dfrac{2}{h}=\\dfrac{3}{3+x}$"
            ]
          ]
        },
        {
          "q": "测得 $FG=5$ 米，$GC=60$ 米",
          "m": "第二次测量得到 $\\triangle FGH\\sim\\triangle FAB$，注意 $FA=FG+GC+CA=5+60+x=65+x$。",
          "at": [
            [
              2,
              "$FA=FG+GC+CA=5+60+x=65+x$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算雷峰塔的高度 $AB$",
          "m": "联立两个比例式，先消去 $CA$（或先求 $CA$）算出 $AB$。"
        }
      ],
      "idea": "设塔高 $AB=h$ 米、$CA=x$ 米，利用两次竖立标杆分别证出 $\\triangle ECD\\sim\\triangle EAB$ 和 $\\triangle FGH\\sim\\triangle FAB$，列出两个比例式联立求出 $h$。",
      "steps": [
        {
          "title": "证明两对三角形相似",
          "work": [
            "$\\because CD\\perp FA$，$GH\\perp FA$，$AB\\perp FA$（标杆与塔都垂直于地面）",
            "$\\therefore\\angle ECD=\\angle EAB=90^\\circ$，$\\angle FGH=\\angle FAB=90^\\circ$（垂直的定义）",
            "在 $\\triangle ECD$ 与 $\\triangle EAB$ 中，$\\angle ECD=\\angle EAB=90^\\circ$，$\\angle E=\\angle E$（公共角）",
            "$\\therefore\\triangle ECD\\sim\\triangle EAB$（两角分别相等的两个三角形相似）",
            "在 $\\triangle FGH$ 与 $\\triangle FAB$ 中，$\\angle FGH=\\angle FAB=90^\\circ$，$\\angle F=\\angle F$（公共角）",
            "$\\therefore\\triangle FGH\\sim\\triangle FAB$（两角分别相等的两个三角形相似）"
          ],
          "why": "塔底点 $A$ 到点 $C$ 的距离没法直接量，所以用两次测量构造两对相似三角形，列出两个等式把未知距离消掉。"
        },
        {
          "title": "列比例式联立求塔高 $AB$",
          "work": [
            "设雷峰塔的高度 $AB=h$ 米，$CA=x$ 米",
            "由平移知 $GH=CD=2$ 米",
            "由 $\\triangle ECD\\sim\\triangle EAB$，得 $\\dfrac{CD}{AB}=\\dfrac{EC}{EA}$（相似三角形的对应边成比例）",
            "代入 $CD=2$，$EC=3$，$EA=EC+CA=3+x$，得 $\\dfrac{2}{h}=\\dfrac{3}{3+x}$",
            "由 $\\triangle FGH\\sim\\triangle FAB$，得 $\\dfrac{GH}{AB}=\\dfrac{FG}{FA}$（相似三角形的对应边成比例）",
            "因为点 $F$、$G$、$E$、$C$、$A$ 依次在同一直线上，$FA=FG+GC+CA=5+60+x=65+x$",
            "代入 $GH=2$，$FG=5$，得 $\\dfrac{2}{h}=\\dfrac{5}{65+x}$",
            "$\\because$ 两个比例式的左边都是 $\\dfrac{2}{h}$",
            "$\\therefore\\dfrac{3}{3+x}=\\dfrac{5}{65+x}$（等量代换）",
            "$3(65+x)=5(3+x)$（交叉相乘）",
            "$195+3x=15+5x$（去括号）",
            "$2x=180$（移项、合并同类项）",
            "$x=90$（两边同除以 $2$）",
            "把 $x=90$ 代入 $\\dfrac{2}{h}=\\dfrac{3}{3+x}$，得 $\\dfrac{2}{h}=\\dfrac{3}{93}=\\dfrac{1}{31}$",
            "$h=62$（交叉相乘）",
            "答：雷峰塔的高度 $AB$ 为 $62$ 米"
          ],
          "why": "两个比例式左边都是 $\\dfrac{2}{h}$，直接让右边相等就能先求出 $x=90$，再代回算出 $h=62$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "答：雷峰塔的高度 $AB$ 为 $62$ 米"
      ],
      "check": "代回第二次测量的比例式检验：$FA=5+60+90=155$ 米，$\\dfrac{FG}{FA}=\\dfrac{5}{155}=\\dfrac{1}{31}$，$\\dfrac{GH}{AB}=\\dfrac{2}{62}=\\dfrac{1}{31}$，两个比完全相等。",
      "pitfalls": [
        "写 $FA$ 时漏算 $GC=60$ 或者多加一次 $EC=3$。看题图：$G$ 在 $F$ 和 $C$ 之间，点 $E$ 在线段 $GC$ 上，所以 $FA=FG+GC+CA=65+x$，不需要再加 $EC$。"
      ],
      "summary": "两次标杆测高题：标杆与塔构成两对相似直角三角形，先看清地面上各点的排列顺序写出底边总长，再联立两个比例式消元。"
    },
    "23": {
      "answer": "（1）$9$；$3$；（2）$x^2+10x-2=(x+5)^2-27$，最小值为 $-27$；（3）$S_1>S_2$",
      "knowledge": [
        {
          "name": "配方法求二次多项式的最小值",
          "content": "对于 $x^2+bx+c$，加上再减去一次项系数一半的平方 $\\left(\\dfrac{b}{2}\\right)^2$，可变形为 $\\left(x+\\dfrac{b}{2}\\right)^2+n$；因为任意实数的平方都不小于 $0$，所以当 $x=-\\dfrac{b}{2}$ 时，多项式取得最小值 $n$。"
        },
        {
          "name": "作差法比较两个代数式的大小",
          "content": "比较 $S_1$ 与 $S_2$ 的大小，先计算 $S_1-S_2$：若 $S_1-S_2>0$，则 $S_1>S_2$；若 $S_1-S_2=0$，则 $S_1=S_2$；若 $S_1-S_2<0$，则 $S_1<S_2$。"
        }
      ],
      "keys": [
        {
          "q": "变形为 $(x+m)^2+n$ 的形式，然后由 $(x+m)^2\\ge 0$ 就可求出多项式 $x^2+bx+c$ 的最小值",
          "m": "阅读材料给出的固定套路：配方时加“一次项系数一半的平方”，再减同一个数。",
          "at": [
            [
              2,
              "加上再减去 $10$ 的一半的平方，即 $5^2=25$"
            ],
            [
              3,
              "$=(a-3)^2+1$"
            ]
          ]
        },
        {
          "q": "$x^2-6x+$",
          "m": "一次项系数是 $-6$，它的一半是 $-3$，平方是 $9$。",
          "at": [
            [
              1,
              "一次项系数 $-6$ 的一半是 $-3$，$(-3)^2=9$"
            ]
          ]
        },
        {
          "q": "$x^2+10x-2$",
          "m": "一次项系数是 $10$，它的一半是 $5$，平方是 $25$。",
          "at": [
            [
              2,
              "$x^2+10x-2=x^2+10x+25-25-2$"
            ]
          ]
        },
        {
          "q": "第一个长方形边长分别是 $2a+5$、$3a+2$，面积为 $S_1$",
          "m": "用长乘宽写出 $S_1=(2a+5)(3a+2)$，再展开成多项式。",
          "at": [
            [
              3,
              "$S_1=(2a+5)(3a+2)=6a^2+4a+15a+10=6a^2+19a+10$"
            ]
          ]
        },
        {
          "q": "第二个长方形边长分别是 $5a$、$a+5$，面积为 $S_2$",
          "m": "用长乘宽写出 $S_2=5a(a+5)$，再与 $S_1$ 作差配方。",
          "at": [
            [
              3,
              "$S_2=5a(a+5)=5a^2+25a$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "试比较 $S_1$ 与 $S_2$ 的大小，并说明理由",
          "m": "算出 $S_1-S_2$ 并配成完全平方式加正数的形式，证明 $S_1-S_2>0$。"
        }
      ],
      "idea": "第（1）（2）问按材料示范配成完全平方式；第（3）问先计算 $S_1-S_2$，化简后再配方，证明差始终大于 $0$。",
      "steps": [
        {
          "title": "（1）配成完全平方式填空",
          "work": [
            "在 $x^2-6x$ 中，一次项系数 $-6$ 的一半是 $-3$，$(-3)^2=9$",
            "$\\therefore x^2-6x+9=(x-3)^2$",
            "故两空依次填 $9$；$3$"
          ],
          "why": "照完全平方公式 $(x-m)^2=x^2-2mx+m^2$，由 $2m=6$ 得 $m=3$，$m^2=9$。"
        },
        {
          "title": "（2）配方并求最小值",
          "work": [
            "加上再减去 $10$ 的一半的平方，即 $5^2=25$：",
            "$x^2+10x-2=x^2+10x+25-25-2$",
            "$=(x+5)^2-27$（前三项合并为 $(x+5)^2$，后面合并 $-25-2=-27$）",
            "$\\because$ 不论 $x$ 取何值，都有 $(x+5)^2\\ge 0$（任意实数的平方都是非负数）",
            "$\\therefore (x+5)^2-27\\ge -27$",
            "$\\therefore$ 当 $x=-5$ 时，$x^2+10x-2$ 取得最小值，最小值为 $-27$"
          ],
          "why": "加上 $25$ 凑完全平方后必须再减 $25$，才能保证原式的值不变。"
        },
        {
          "title": "（3）作差并配方比较 $S_1$ 与 $S_2$ 的大小",
          "work": [
            "$S_1=(2a+5)(3a+2)=6a^2+4a+15a+10=6a^2+19a+10$",
            "$S_2=5a(a+5)=5a^2+25a$",
            "$S_1-S_2=(6a^2+19a+10)-(5a^2+25a)$",
            "$=6a^2+19a+10-5a^2-25a$（去括号）",
            "$=a^2-6a+10$（合并同类项）",
            "$=a^2-6a+9+1$（把 $10$ 拆成 $9+1$，利用第（1）问的结果）",
            "$=(a-3)^2+1$",
            "$\\because (a-3)^2\\ge 0$（任意实数的平方都是非负数）",
            "$\\therefore (a-3)^2+1\\ge 1>0$",
            "$\\therefore S_1-S_2>0$，即 $S_1>S_2$"
          ],
          "why": "两个含字母的多项式直接看不出谁大谁小，相减后得到二次三项式，正好用阅读材料的配方法判断出差恒为正数。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore S_1-S_2>0$，即 $S_1>S_2$"
      ],
      "check": "取 $a=3$ 代入检验：$S_1=(6+5)(9+2)=11\\times 11=121$，$S_2=15\\times 8=120$，$S_1-S_2=1$，正好等于 $(3-3)^2+1=1>0$。",
      "pitfalls": [
        "第（2）问加上 $25$ 后忘记减 $25$，错配成 $(x+5)^2-2$。",
        "第（3）问只代一个特殊值（如 $a=1$）说明 $S_1>S_2$，不能代表所有 $a$ 都成立，必须用作差配方严格证明。"
      ],
      "summary": "配方法三步：加减一次项系数一半的平方 → 写完全平方加常数 → 用非负性定最值或比较大小。"
    },
    "24": {
      "answer": "（1）$BC=6\\text{cm}$；（2）当 $0 < t \\le 3$ 时，$S=t^2$；当 $3 < t < 8$ 时，$S=-\\dfrac{3}{5}t^2+\\dfrac{24}{5}t$；（3）$t=\\dfrac{24}{11}\\text{s}$",
      "knowledge": [
        {
          "name": "动点路程与分段讨论",
          "content": "路程 $=$ 速度 $\\times$ 时间。当动点在折线上运动时，要以转折点到达的时间为分界，把运动过程分成两段，每段单独表示线段长与面积。"
        },
        {
          "name": "直角三角形相似的分类讨论",
          "content": "“以 $P$、$C$、$Q$ 为顶点的三角形和 $\\triangle ABC$ 相似”没有写“$\\sim$”符号，对应顶点顺序不固定，需要按直角位置和两条直角边的对应关系分类讨论，并检查算出的 $t$ 是否在当前时间段内。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle C=90^\\circ$，$AC=8\\text{cm}$",
          "m": "直角边 $AC=8\\text{cm}$，既是点 $Q$ 的总路程，又能在第（1）问用勾股定理求 $BC$。",
          "at": [
            [
              1,
              "$Q$ 走完 $AC=8\\text{cm}$"
            ],
            [
              1,
              "$8^2+x^2=(16-x)^2$"
            ]
          ]
        },
        {
          "q": "动点 $P$ 从点 $C$ 出发沿着 $C-B-A$ 的方向以 $2\\text{cm/s}$ 的速度向终点 $A$ 运动",
          "m": "点 $P$ 在折线 $C-B-A$ 上运动，速度 $2\\text{cm/s}$，过转折点 $B$ 后运动方向改变，第（2）（3）问必须分 $P$ 在 $CB$ 上和 $P$ 在 $BA$ 上两段讨论。",
          "at": [
            [
              1,
              "$CB+BA=2\\times 8=16$"
            ],
            [
              2,
              "点 $P$ 到达点 $B$ 所需时间为 $\\dfrac{6}{2}=3$"
            ],
            [
              3,
              "当 $3<t<8$ 时，点 $P$ 在边 $BA$ 上"
            ]
          ]
        },
        {
          "q": "另一动点 $Q$ 同时从点 $A$ 出发沿着 $AC$ 方向以 $1\\text{cm/s}$ 的速度向终点 $C$ 运动，$P$、$Q$ 两点同时到达各自的终点",
          "m": "由点 $Q$ 算总时间 $8\\text{s}$，因为同时到达终点，所以点 $P$ 总路程 $CB+BA=16\\text{cm}$；任意时刻 $AQ=t\\text{cm}$，$CQ=(8-t)\\text{cm}$。",
          "at": [
            [
              1,
              "总运动时间为 $\\dfrac{8}{1}=8$"
            ],
            [
              2,
              "$AQ=t$"
            ]
          ]
        },
        {
          "q": "以 $P$、$C$、$Q$ 为顶点的三角形和 $\\triangle ABC$ 相似",
          "m": "没用“$\\sim$”指定对应顶点顺序，必须分清哪一个角是直角、哪两条边对应，并把 $P$ 在 $CB$ 和 $BA$ 两段都检查完。",
          "at": [
            [
              4,
              "情况一：当 $0<t\\le 3$ 时（点 $P$ 在 $CB$ 上）"
            ],
            [
              5,
              "情况二：当 $3<t<8$ 时（点 $P$ 在 $BA$ 上）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $S$ 与 $t$ 的函数关系式，并写出 $t$ 的取值范围",
          "m": "分别写出 $0<t\\le 3$ 和 $3<t<8$ 两段的表达式。"
        }
      ],
      "idea": "第（1）问先由点 $Q$ 算出总时间 $8\\text{s}$，得 $CB+BA=16\\text{cm}$，用勾股定理求出 $BC=6\\text{cm}$、$AB=10\\text{cm}$；第（2）问按 $t=3$ 分段，点 $P$ 在 $BA$ 上时作高 $PH\\perp AC$ 用相似求高；第（3）问在两段中分别按直角位置和对应边顺序全面讨论并取舍。",
      "steps": [
        {
          "title": "（1）求总时间并用勾股定理求 $BC$",
          "work": [
            "点 $Q$ 走完 $AC=8\\text{cm}$ 的总运动时间为 $\\dfrac{8}{1}=8$（$\\text{s}$）",
            "$\\because P$、$Q$ 两点同时出发且同时到达终点",
            "$\\therefore$ 点 $P$ 走完折线 $C-B-A$ 的时间也是 $8\\text{s}$，总路程 $CB+BA=2\\times 8=16$（$\\text{cm}$）",
            "设 $BC=x\\text{cm}$，则 $AB=(16-x)\\text{cm}$",
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$AC^2+BC^2=AB^2$（勾股定理）",
            "$8^2+x^2=(16-x)^2$（代入 $AC=8$，$BC=x$，$AB=16-x$）",
            "$64+x^2=256-32x+x^2$（展开右边）",
            "$32x=192$（两边同减 $x^2$，移项、合并）",
            "$x=6$（两边同除以 $32$）",
            "$\\therefore BC=6\\text{cm}$，且 $AB=16-6=10\\text{cm}$"
          ],
          "why": "“同时到达终点”把两条动点路线的时间绑在了一起，先由已知边 $AC$ 算出总时间，就能得到 $BC+AB$。"
        },
        {
          "title": "（2）当 $0<t\\le 3$ 时（点 $P$ 在 $CB$ 上），求 $S$",
          "work": [
            "点 $P$ 到达点 $B$ 所需时间为 $\\dfrac{6}{2}=3$（$\\text{s}$）",
            "当 $t=0$ 或 $t=8$ 时，$P$、$Q$、$A$ 构不成三角形，所以 $0<t<8$",
            "当 $0<t\\le 3$ 时，点 $P$ 在边 $CB$ 上，$AQ=t$，$CP=2t$",
            "$\\because\\angle C=90^\\circ$，$\\therefore CP\\perp AC$，即 $CP$ 是 $\\triangle APQ$ 中边 $AQ$ 上的高",
            "$\\therefore S=\\dfrac{1}{2}\\cdot AQ\\cdot CP=\\dfrac{1}{2}\\cdot t\\cdot 2t=t^2$"
          ],
          "why": "$\\triangle APQ$ 是钝角三角形，边 $AQ$ 在直线 $AC$ 上，过顶点 $P$ 向直线 $AC$ 所作的高正好就是直角边 $CP$。"
        },
        {
          "title": "（2）当 $3<t<8$ 时（点 $P$ 在 $BA$ 上），作高求 $S$",
          "work": [
            "当 $3<t<8$ 时，点 $P$ 在边 $BA$ 上，已走总路程为 $2t$，剩下到终点 $A$ 的路程 $AP=16-2t$",
            "过点 $P$ 作 $PH\\perp AC$ 于点 $H$（第一幅图中红色虚线），则 $PH$ 是 $\\triangle APQ$ 中边 $AQ$ 上的高",
            "$\\because PH\\perp AC$，$BC\\perp AC$",
            "$\\therefore\\angle AHP=\\angle ACB=90^\\circ$",
            "又 $\\because\\angle PAH=\\angle BAC$（公共角）",
            "$\\therefore\\triangle APH\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{PH}{BC}=\\dfrac{AP}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{PH}{6}=\\dfrac{16-2t}{10}$（代入 $BC=6$，$AB=10$，$AP=16-2t$）",
            "$PH=\\dfrac{6(16-2t)}{10}=\\dfrac{3}{5}(16-2t)$",
            "$\\therefore S=\\dfrac{1}{2}\\cdot AQ\\cdot PH=\\dfrac{1}{2}\\cdot t\\cdot\\dfrac{3}{5}(16-2t)=\\dfrac{3}{5}t(8-t)=-\\dfrac{3}{5}t^2+\\dfrac{24}{5}t$"
          ],
          "why": "点 $P$ 拐上斜边 $BA$ 后，高不再是 $CP$，必须过点 $P$ 向底边 $AQ$ 所在的 $AC$ 作垂线 $PH$，利用相似把 $PH$ 用 $t$ 表示出来。"
        },
        {
          "title": "（3）情况一：当 $0<t\\le 3$ 时（点 $P$ 在 $CB$ 上）",
          "work": [
            "此时 $CP=2t$，$CQ=AC-AQ=8-t$，$\\angle PCQ=\\angle ACB=90^\\circ$",
            "要使以 $P$、$C$、$Q$ 为顶点的三角形和 $\\triangle ABC$ 相似，直角 $\\angle PCQ$ 必对应直角 $\\angle ACB$，两条直角边有两种对应方式：",
            "① 若 $\\triangle PCQ\\sim\\triangle BCA$，则 $\\dfrac{CP}{BC}=\\dfrac{CQ}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{2t}{6}=\\dfrac{8-t}{8}$（代入 $CP=2t$，$BC=6$，$CQ=8-t$，$AC=8$）",
            "$\\dfrac{t}{3}=\\dfrac{8-t}{8}$（左边约分）",
            "$8t=3(8-t)$（交叉相乘）",
            "$8t=24-3t$（去括号），$11t=24$（移项、合并），$t=\\dfrac{24}{11}$",
            "检验：$0<\\dfrac{24}{11}<3$，符合条件（见第二幅图，此时 $PQ\\parallel AB$）",
            "② 若 $\\triangle PCQ\\sim\\triangle ACB$，则 $\\dfrac{CP}{AC}=\\dfrac{CQ}{BC}$",
            "$\\dfrac{2t}{8}=\\dfrac{8-t}{6}$，即 $\\dfrac{t}{4}=\\dfrac{8-t}{6}$",
            "$6t=4(8-t)$（交叉相乘），$6t=32-4t$，$10t=32$，$t=\\dfrac{16}{5}=3.2$",
            "检验：$3.2>3$，不在 $0<t\\le 3$ 范围内，舍去"
          ],
          "why": "两条直角边对应顺序有两种，都要列出来算，算完一定要核对是否落在 $0<t\\le 3$ 内。"
        },
        {
          "title": "（3）情况二：当 $3<t<8$ 时（点 $P$ 在 $BA$ 上），检验是否存在相似",
          "work": [
            "此时点 $P$ 在边 $BA$ 上（不含端点），射线 $CP$ 在 $\\angle ACB$ 内部，所以 $0^\\circ<\\angle PCQ<90^\\circ$，$\\angle PCQ$ 不可能是直角",
            "若 $\\triangle PCQ$ 与直角三角形 $\\triangle ABC$ 相似，只能是 $\\angle CQP=90^\\circ$ 或 $\\angle CPQ=90^\\circ$：",
            "① 若 $\\angle CQP=90^\\circ$，则 $PQ\\perp AC$，即点 $Q$ 与第（2）问中的垂足 $H$ 重合，$AQ=AH$",
            "由第（2）问 $\\triangle APH\\sim\\triangle ABC$ 得 $\\dfrac{AH}{AC}=\\dfrac{AP}{AB}$，即 $AH=\\dfrac{8}{10}(16-2t)=\\dfrac{4}{5}(16-2t)$",
            "令 $t=\\dfrac{4}{5}(16-2t)$，解得 $5t=64-8t$，$13t=64$，$t=\\dfrac{64}{13}$（在 $3<t<8$ 内）",
            "此时 $CQ=8-\\dfrac{64}{13}=\\dfrac{40}{13}$，$PQ=PH=\\dfrac{3}{5}\\left(16-\\dfrac{128}{13}\\right)=\\dfrac{3}{5}\\times\\dfrac{80}{13}=\\dfrac{48}{13}$",
            "两直角边之比 $\\dfrac{CQ}{PQ}=\\dfrac{40}{48}=\\dfrac{5}{6}$，既不等于 $\\dfrac{BC}{AC}=\\dfrac{3}{4}$，也不等于 $\\dfrac{AC}{BC}=\\dfrac{4}{3}$，所以不相似",
            "② 若 $\\angle CPQ=90^\\circ$，则 $CQ$ 必须是 $\\text{Rt}\\triangle CPQ$ 的斜边，应有 $CQ>PC$",
            "但由第（2）问知，$PH=\\dfrac{3}{5}(16-2t)=\\dfrac{6}{5}(8-t)=\\dfrac{6}{5}CQ>CQ$（因为 $8-t>0$）",
            "又 $\\because PH\\perp AC$，且点 $P$ 在边 $BA$ 上不含端点 $B$，垂足 $H$ 在边 $AC$ 上不与点 $C$ 重合，$\\therefore PC>PH$（垂线段最短）",
            "$\\therefore PC>PH>CQ$，与斜边 $CQ$ 最长矛盾，故 $\\angle CPQ$ 不可能等于 $90^\\circ$",
            "综上，当 $3<t<8$ 时不存在满足条件的 $t$；所以当 $t=\\dfrac{24}{11}\\text{s}$ 时，以 $P$、$C$、$Q$ 为顶点的三角形和 $\\triangle ABC$ 相似"
          ],
          "why": "不能只看第一段有解就停笔，第二段也要严格排除：直角在 $Q$ 时两直角边比不对，直角在 $P$ 时斜边 $CQ$ 反而比高 $PH$ 还短，不可能成立。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "所以当 $t=\\dfrac{24}{11}\\text{s}$ 时，以 $P$、$C$、$Q$ 为顶点的三角形和 $\\triangle ABC$ 相似"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365 417.26\"><polygon points=\"70.52,59.33 249.69,298.21 70.52,208.63\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"70.52,59.33 294.48,357.93 70.52,357.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.69\" y1=\"298.21\" x2=\"70.52\" y2=\"208.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.69\" y1=\"298.21\" x2=\"70.52\" y2=\"298.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"79.52,357.93 79.52,348.93 70.52,348.93\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"79.52,298.21 79.52,289.21 70.52,289.21\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"54.52\" y=\"61.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"301.48\" y=\"369.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"54.52\" y=\"369.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"70.52\" cy=\"208.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.52\" y=\"213.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"249.69\" cy=\"298.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.69\" y=\"294.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"70.52\" cy=\"298.21\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"52.52\" y=\"303.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（2）问当 $3<t<8$ 时：点 $P$ 在边 $BA$ 上，作 $PH\\perp AC$ 于点 $H$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "动点构成的 $\\triangle APQ$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "新添高线 $PH$（$PH\\parallel BC$）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365 417.26\"><polygon points=\"233.4,357.93 70.52,357.93 70.52,140.76\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"70.52,59.33 294.48,357.93 70.52,357.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.4\" y1=\"357.93\" x2=\"70.52\" y2=\"140.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"79.52,357.93 79.52,348.93 70.52,348.93\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M83.72,76.93 A22,22 0 0,1 70.52,81.33\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M83.72,158.36 A22,22 0 0,1 70.52,162.76\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"54.52\" y=\"61.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"301.48\" y=\"369.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"54.52\" y=\"369.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"70.52\" cy=\"140.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.52\" y=\"145.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"233.4\" cy=\"357.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228.4\" y=\"375.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text></svg>",
          "caption": "第（3）问当 $t=\\dfrac{24}{11}$ 时：$\\triangle PCQ\\sim\\triangle BCA$，此时 $PQ\\parallel AB$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "与 $\\triangle BCA$ 相似的 $\\triangle PCQ$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等的对应角 $\\angle CQP=\\angle CAB$"
            }
          ]
        }
      ],
      "check": "检验第（2）问分段衔接处 $t=3$：第一段 $S=3^2=9$；第二段 $S=-\\dfrac{3}{5}\\times 9+\\dfrac{24}{5}\\times 3=-\\dfrac{27}{5}+\\dfrac{72}{5}=\\dfrac{45}{5}=9$，两段在 $t=3$ 处无缝接上。",
      "pitfalls": [
        "第（2）问写出 $t$ 的范围时，把 $t=0$ 或 $t=8$ 也包含进去；当 $t=0$ 或 $t=8$ 时三点共线或重合，构不成三角形。",
        "第（3）问在第一段算出 $t=\\dfrac{16}{5}$ 后忘记检验 $t\\le 3$，把 $t=\\dfrac{16}{5}$ 错留在答案里。"
      ],
      "summary": "折线双动点问题：先找转折点时间分段；求面积选坐标轴或直角边上的线段作底，作垂线用相似求高；证相似必须分类讨论并逐个验范围。"
    },
    "25": {
      "answer": "（1）$a=3$，$k=3$；（2）① $CE=\\dfrac{9}{4}$；② $m=1$ 或 $m=5$",
      "knowledge": [
        {
          "name": "图形平移的坐标变化规律",
          "content": "图形向右平移 $m$ 个单位长度（$m>0$），图形上每个点的横坐标加 $m$，纵坐标不变。平移后对应线段平行且相等。"
        },
        {
          "name": "勾股定理的逆定理与直角三角形分类讨论",
          "content": "平面直角坐标系中，两点 $(x_1,y_1)$ 与 $(x_2,y_2)$ 之间距离的平方是 $(x_1-x_2)^2+(y_1-y_2)^2$。判断三角形何时为直角三角形，按三个顶点分别为直角顶点分成三种情况，用两条边的平方和等于第三条边的平方列方程。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(1, a)$、点 $B(0, 1)$ 在直线 $y=2x+b$ 上",
          "m": "先代入点 $B(0,1)$ 求出 $b$，再代入点 $A(1,a)$ 求出 $a$。",
          "at": [
            [
              1,
              "把 $B(0,1)$ 代入 $y=2x+b$"
            ],
            [
              1,
              "把 $A(1,a)$ 代入 $y=2x+1$"
            ]
          ]
        },
        {
          "q": "反比例函数 $y=\\frac{k}{x}\\ (x>0)$ 的图象经过点 $A$",
          "m": "把求出的点 $A$ 坐标代入，立即可得 $k$。",
          "at": [
            [
              1,
              "把 $A(1,3)$ 代入 $y=\\dfrac{k}{x}$"
            ]
          ]
        },
        {
          "q": "将线段 $AB$ 向右平移 $m$ 个单位长度（$m>0$），得到对应线段 $CD$",
          "m": "横坐标加 $m$、纵坐标不变，所以 $C(1+m,3)$，$D(m,1)$，且 $m>0$ 用来取舍。",
          "at": [
            [
              2,
              "点 $C$ 的坐标为 $(1+m,3)$，点 $D$ 的坐标为 $(m,1)$"
            ],
            [
              3,
              "$C(1+m,3)$、$D(m,1)$（$m>0$）"
            ]
          ]
        },
        {
          "q": "点 $D$ 恰好落在反比例函数图象上",
          "m": "把 $D(m,1)$ 代入 $y=\\dfrac{3}{x}$，先求出 $m$，就能定出点 $C$ 和点 $E$ 的坐标。",
          "at": [
            [
              2,
              "$\\because$ 点 $D(m,1)$ 在反比例函数 $y=\\dfrac{3}{x}$ 的图象上"
            ]
          ]
        },
        {
          "q": "若 $\\triangle ACD$ 是直角三角形",
          "m": "没有指定哪一个角是直角，必须分 $\\angle ACD=90^\\circ$、$\\angle CAD=90^\\circ$、$\\angle ADC=90^\\circ$ 三种情况讨论。",
          "at": [
            [
              4,
              "① 若 $\\angle ACD=90^\\circ$"
            ],
            [
              4,
              "② 若 $\\angle CAD=90^\\circ$"
            ],
            [
              4,
              "③ 若 $\\angle ADC=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求所有满足条件的 $m$ 值",
          "m": "写出全部满足 $m>0$ 的解。"
        }
      ],
      "idea": "第（1）问依次代入点 $B$、点 $A$ 求出 $b$、$a$、$k$；第（2）①问先写出平移后的 $C$、$D$ 坐标，由点 $D$ 在双曲线上定出 $m=3$，再用纵坐标相减求 $CE$；第（2）②问先算出 $\\triangle ACD$ 三边长的平方，再分三种直角情况用勾股定理列方程。",
      "steps": [
        {
          "title": "（1）依次代入求 $a$ 和 $k$",
          "work": [
            "把 $B(0,1)$ 代入 $y=2x+b$，得 $2\\times 0+b=1$，即 $b=1$",
            "$\\therefore$ 直线的解析式为 $y=2x+1$",
            "把 $A(1,a)$ 代入 $y=2x+1$，得 $a=2\\times 1+1=3$",
            "$\\therefore$ 点 $A$ 的坐标为 $(1,3)$",
            "把 $A(1,3)$ 代入 $y=\\dfrac{k}{x}$，得 $3=\\dfrac{k}{1}$，即 $k=3$",
            "$\\therefore a=3$，$k=3$，反比例函数解析式为 $y=\\dfrac{3}{x}$"
          ],
          "why": "直线上只差 $b$ 不知道，点 $B$ 坐标完整，先求 $b$ 再顺着求 $a$ 和 $k$。"
        },
        {
          "title": "（2）① 求平移距离 $m$ 和线段 $CE$ 的长",
          "work": [
            "$\\because$ 线段 $AB$ 向右平移 $m$ 个单位长度得到线段 $CD$，且 $A(1,3)$、$B(0,1)$",
            "$\\therefore$ 点 $C$ 的坐标为 $(1+m,3)$，点 $D$ 的坐标为 $(m,1)$（向右平移 $m$ 个单位，横坐标加 $m$，纵坐标不变）",
            "$\\because$ 点 $D(m,1)$ 在反比例函数 $y=\\dfrac{3}{x}$ 的图象上",
            "$\\therefore 1=\\dfrac{3}{m}$，解得 $m=3$",
            "$\\therefore$ 点 $C$ 的坐标为 $(1+3,3)$，即 $C(4,3)$",
            "$\\because CF\\perp x$ 轴于点 $F$，交反比例函数图象于点 $E$",
            "$\\therefore$ 点 $E$ 的横坐标与点 $C$ 相同，都是 $4$",
            "把 $x=4$ 代入 $y=\\dfrac{3}{x}$，得 $y=\\dfrac{3}{4}$，即 $E\\left(4,\\dfrac{3}{4}\\right)$",
            "$\\therefore CE=3-\\dfrac{3}{4}=\\dfrac{9}{4}$（竖直线段的长等于上方纵坐标减下方纵坐标）"
          ],
          "why": "$CF$ 垂直于 $x$ 轴，所以点 $E$ 和点 $C$ 同横坐标，算出点 $E$ 纵坐标直接相减就是 $CE$。"
        },
        {
          "title": "（2）② 用 $m$ 表示 $\\triangle ACD$ 三边长的平方",
          "work": [
            "已知 $A(1,3)$、$C(1+m,3)$、$D(m,1)$（$m>0$）",
            "$AC$ 与 $x$ 轴平行，$AC=(1+m)-1=m$，故 $AC^2=m^2$",
            "由平移知 $CD=AB$，而 $A(1,3)$、$B(0,1)$ 水平相差 $1-0=1$、竖直相差 $3-1=2$",
            "$\\therefore CD^2=AB^2=1^2+2^2=5$（勾股定理）",
            "点 $A(1,3)$ 与点 $D(m,1)$ 水平相差 $|m-1|$、竖直相差 $3-1=2$",
            "$\\therefore AD^2=(m-1)^2+2^2=m^2-2m+1+4=m^2-2m+5$（勾股定理）"
          ],
          "why": "先统一把三条边长的平方算出来，后面不管哪个角是直角，直接代入勾股定理就行，既不会漏情况，也不容易算错。"
        },
        {
          "title": "（2）② 分三种直角情况列方程求 $m$",
          "work": [
            "① 若 $\\angle ACD=90^\\circ$，则 $AC^2+CD^2=AD^2$（勾股定理）",
            "$m^2+5=m^2-2m+5$（代入第 3 步三边平方）",
            "$2m=0$（两边同减 $m^2$ 和 $5$，移项）",
            "$m=0$，与已知 $m>0$ 矛盾，舍去",
            "② 若 $\\angle CAD=90^\\circ$，则 $AC^2+AD^2=CD^2$（勾股定理）",
            "$m^2+(m^2-2m+5)=5$",
            "$2m^2-2m=0$（合并同类项、两边同减 $5$）",
            "$2m(m-1)=0$（提公因式）",
            "$m_1=0$（舍去，因为 $m>0$），$m_2=1$（图中红色虚线 $\\triangle AC_1D_1$）",
            "③ 若 $\\angle ADC=90^\\circ$，则 $AD^2+CD^2=AC^2$（勾股定理）",
            "$(m^2-2m+5)+5=m^2$",
            "$-2m+10=0$（两边同减 $m^2$，合并常数项）",
            "$2m=10$（移项），$m=5$（图中蓝色虚线 $\\triangle AC_2D_2$）",
            "综上，满足条件的 $m$ 值为 $1$ 或 $5$"
          ],
          "why": "用勾股定理把三个顶点全扫一遍，自然就能排除 $\\angle ACD=90^\\circ$，并准确找到 $m=1$ 和 $m=5$ 两个解。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "综上，满足条件的 $m$ 值为 $1$ 或 $5$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 292.87\"><polygon points=\"117.05,87.67 166.03,87.67 117.05,185.62\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"117.05,87.67 361.92,87.67 312.95,185.62\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"234.59\" x2=\"406\" y2=\"234.59\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"68.08\" y1=\"268.87\" x2=\"68.08\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M406,234.59 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M68.08,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"38.69,244.38 39.35,243.07 40.01,241.75 40.67,240.44 41.32,239.12 41.98,237.8 42.64,236.49 43.3,235.17 43.96,233.86 44.62,232.54 45.27,231.22 45.93,229.91 46.59,228.59 47.25,227.27 47.91,225.96 48.56,224.64 49.22,223.33 49.88,222.01 50.54,220.69 51.2,219.38 51.85,218.06 52.51,216.74 53.17,215.43 53.83,214.11 54.49,212.8 55.14,211.48 55.8,210.16 56.46,208.85 57.12,207.53 57.78,206.22 58.44,204.9 59.09,203.58 59.75,202.27 60.41,200.95 61.07,199.63 61.73,198.32 62.38,197 63.04,195.69 63.7,194.37 64.36,193.05 65.02,191.74 65.67,190.42 66.33,189.1 66.99,187.79 67.65,186.47 68.31,185.16 68.96,183.84 69.62,182.52 70.28,181.21 70.94,179.89 71.6,178.58 72.26,177.26 72.91,175.94 73.57,174.63 74.23,173.31 74.89,171.99 75.55,170.68 76.2,169.36 76.86,168.05 77.52,166.73 78.18,165.41 78.84,164.1 79.49,162.78 80.15,161.46 80.81,160.15 81.47,158.83 82.13,157.52 82.78,156.2 83.44,154.88 84.1,153.57 84.76,152.25 85.42,150.94 86.07,149.62 86.73,148.3 87.39,146.99 88.05,145.67 88.71,144.35 89.37,143.04 90.02,141.72 90.68,140.41 91.34,139.09 92,137.77 92.66,136.46 93.31,135.14 93.97,133.82 94.63,132.51 95.29,131.19 95.95,129.88 96.6,128.56 97.26,127.24 97.92,125.93 98.58,124.61 99.24,123.3 99.89,121.98 100.55,120.66 101.21,119.35 101.87,118.03 102.53,116.71 103.19,115.4 103.84,114.08 104.5,112.77 105.16,111.45 105.82,110.13 106.48,108.82 107.13,107.5 107.79,106.19 108.45,104.87 109.11,103.55 109.77,102.24 110.42,100.92 111.08,99.6 111.74,98.29 112.4,96.97 113.06,95.66 113.71,94.34 114.37,93.02 115.03,91.71 115.69,90.39 116.35,89.07 117.01,87.76 117.66,86.44 118.32,85.13 118.98,83.81 119.64,82.49 120.3,81.18 120.95,79.86 121.61,78.55 122.27,77.23 122.93,75.91 123.59,74.6 124.24,73.28 124.9,71.96 125.56,70.65 126.22,69.33 126.88,68.02 127.53,66.7 128.19,65.38 128.85,64.07 129.51,62.75 130.17,61.43 130.83,60.12 131.48,58.8 132.14,57.49 132.8,56.17 133.46,54.85 134.12,53.54 134.77,52.22 135.43,50.91 136.09,49.59 136.75,48.27 137.41,46.96 138.06,45.64 138.72,44.32 139.38,43.01 140.04,41.69 140.7,40.38 141.35,39.06 142.01,37.74 142.67,36.43 143.33,35.11 143.99,33.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"103.34,30.53 105.11,40.28 106.88,49.14 108.65,57.23 110.42,64.64 112.18,71.46 113.95,77.75 115.72,83.57 117.49,88.98 119.26,94.01 121.03,98.71 122.8,103.1 124.57,107.22 126.34,111.09 128.11,114.73 129.88,118.16 131.65,121.4 133.41,124.46 135.18,127.37 136.95,130.12 138.72,132.74 140.49,135.23 142.26,137.59 144.03,139.85 145.8,142.01 147.57,144.07 149.34,146.04 151.11,147.93 152.88,149.74 154.65,151.47 156.41,153.14 158.18,154.73 159.95,156.27 161.72,157.75 163.49,159.18 165.26,160.55 167.03,161.87 168.8,163.15 170.57,164.38 172.34,165.58 174.11,166.73 175.88,167.84 177.64,168.92 179.41,169.96 181.18,170.97 182.95,171.95 184.72,172.9 186.49,173.82 188.26,174.72 190.03,175.59 191.8,176.43 193.57,177.25 195.34,178.05 197.11,178.82 198.88,179.58 200.64,180.31 202.41,181.03 204.18,181.72 205.95,182.4 207.72,183.06 209.49,183.71 211.26,184.34 213.03,184.95 214.8,185.55 216.57,186.13 218.34,186.7 220.11,187.26 221.87,187.8 223.64,188.34 225.41,188.86 227.18,189.37 228.95,189.86 230.72,190.35 232.49,190.83 234.26,191.29 236.03,191.75 237.8,192.19 239.57,192.63 241.34,193.06 243.11,193.48 244.87,193.89 246.64,194.29 248.41,194.69 250.18,195.08 251.95,195.46 253.72,195.83 255.49,196.2 257.26,196.56 259.03,196.91 260.8,197.25 262.57,197.59 264.34,197.93 266.1,198.25 267.87,198.58 269.64,198.89 271.41,199.2 273.18,199.51 274.95,199.81 276.72,200.1 278.49,200.39 280.26,200.68 282.03,200.96 283.8,201.23 285.57,201.51 287.34,201.77 289.1,202.04 290.87,202.29 292.64,202.55 294.41,202.8 296.18,203.05 297.95,203.29 299.72,203.53 301.49,203.76 303.26,203.99 305.03,204.22 306.8,204.45 308.57,204.67 310.33,204.89 312.1,205.1 313.87,205.32 315.64,205.52 317.41,205.73 319.18,205.93 320.95,206.13 322.72,206.33 324.49,206.53 326.26,206.72 328.03,206.91 329.8,207.1 331.57,207.28 333.33,207.46 335.1,207.64 336.87,207.82 338.64,208 340.41,208.17 342.18,208.34 343.95,208.51 345.72,208.67 347.49,208.84 349.26,209 351.03,209.16 352.8,209.32 354.56,209.47 356.33,209.63 358.1,209.78 359.87,209.93 361.64,210.08 363.41,210.23 365.18,210.37 366.95,210.51 368.72,210.66 370.49,210.8 372.26,210.93 374.03,211.07 375.8,211.21 377.56,211.34 379.33,211.47 381.1,211.6 382.87,211.73 384.64,211.86 386.41,211.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.05\" y1=\"87.67\" x2=\"166.03\" y2=\"87.67\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"166.03\" y1=\"87.67\" x2=\"117.05\" y2=\"185.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.05\" y1=\"87.67\" x2=\"117.05\" y2=\"185.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"166.03\" y1=\"87.67\" x2=\"361.92\" y2=\"87.67\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.92\" y1=\"87.67\" x2=\"312.95\" y2=\"185.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.05\" y1=\"87.67\" x2=\"312.95\" y2=\"185.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"402\" y=\"252.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"76.08\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"54.08\" y=\"250.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"126.05,87.67 126.05,96.67 117.05,96.67\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"304.9,181.59 308.92,173.54 316.97,177.57\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"117.05\" cy=\"87.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"99.05\" y=\"81.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"68.08\" cy=\"185.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.08\" y=\"189.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"166.03\" cy=\"87.67\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"162.03\" y=\"77.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"117.05\" cy=\"185.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"123.05\" y=\"199.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"361.92\" cy=\"87.67\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"367.92\" y=\"81.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"312.95\" cy=\"185.62\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"321.95\" y=\"189.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（2）②问：使 $\\triangle ACD$ 成为直角三角形的两种平移位置",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$m=1$ 时的 $\\text{Rt}\\triangle AC_1D_1$（$\\angle C_1AD_1=90^\\circ$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$m=5$ 时的 $\\text{Rt}\\triangle AC_2D_2$（$\\angle AD_2C_2=90^\\circ$）"
            }
          ]
        }
      ],
      "check": "代入两个解核对坐标：当 $m=1$ 时，$A(1,3)$、$C(2,3)$、$D(1,1)$，$AC$ 水平、$AD$ 竖直，确实 $\\angle CAD=90^\\circ$；当 $m=5$ 时，$A(1,3)$、$C(6,3)$、$D(5,1)$，$AC^2=25$，$AD^2=4^2+2^2=20$，$CD^2=1^2+2^2=5$，$20+5=25$，确实 $\\angle ADC=90^\\circ$。",
      "pitfalls": [
        "第（2）②问凭眼睛看题图以为只有 $\\angle ADC=90^\\circ$ 一种情况，漏掉 $m=1$。",
        "由 $2m(m-1)=0$ 得出 $m=0$ 和 $m=1$ 后，忘记题目条件 $m>0$（且 $m=0$ 时 $A$ 与 $C$ 重合构不成三角形），把 $m=0$ 错写进答案。"
      ],
      "summary": "坐标系中的直角三角形存在性问题：先用参数表示三边长的平方，再按三个顶点分别为直角列出三个勾股方程，最后按参数范围取舍。"
    },
    "26": {
      "answer": "（1）$BF=DE$ 且 $BF\\perp DE$；（2）$BF=DE$；（3）① $DE=\\dfrac{3}{4}BF$（或 $BF=\\dfrac{4}{3}DE$）且 $BF\\perp DE$；② $500$",
      "knowledge": [
        {
          "name": "共顶点旋转全等与相似模型（手拉手模型）",
          "content": "两个图形共用一个旋转顶点 $C$，从 $C$ 引出的两组边成相等比例（全等时比为 $1:1$），且两图形在点 $C$ 处的内角相等；顺时针旋转后同时加上中间夹角 $\\angle DCF$，即可由 SAS 证出全等或相似。"
        },
        {
          "name": "对角线互相垂直的四边形的平方和性质",
          "content": "若四边形的两条对角线 $BF$ 与 $DE$ 互相垂直于点 $O$，则在交点 $O$ 周围的四个直角三角形中应用勾股定理，恒有两组对边的平方和相等：$DF^2+BE^2=BD^2+EF^2$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$ 和等腰 $\\text{Rt}\\triangle CEF$",
          "m": "给出 $CB=CD$，$CF=CE$，$\\angle BCD=\\angle FCE=90^\\circ$，旋转后能证 $\\triangle BCF\\cong\\triangle DCE$。",
          "at": [
            [
              1,
              "$CB=CD$，$CF=CE$，$\\angle BCD=\\angle FCE=90^\\circ$"
            ]
          ]
        },
        {
          "q": "菱形 $ABCD$ 和等腰 $\\triangle CEF$，其中 $CE=CF$，$\\angle BCD=\\angle FCE$",
          "m": "菱形四条边相等仍有 $CB=CD$，加上 $CF=CE$ 和 $\\angle BCD=\\angle FCE$，仍然用 SAS 证全等。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ]
          ]
        },
        {
          "q": "矩形 $ABCD$ 和 $\\text{Rt}\\triangle CEF$，其中 $\\angle ECF=90^\\circ$ 且 $\\frac{CE}{CF}=\\frac{CD}{BC}=\\frac{3}{4}$",
          "m": "两组对应边不再相等，而是比例都等于 $\\dfrac{3}{4}$，夹角仍然相等，所以从全等升级为相似，相似比为 $\\dfrac{3}{4}$。",
          "at": [
            [
              3,
              "$\\because\\dfrac{CD}{BC}=\\dfrac{CE}{CF}=\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "q": "绕点 $C$ 按顺时针方向旋转",
          "m": "结合图 2、图 3、图 4，射线 $CF$ 转到了 $CD$ 的右侧，所以要用 $\\angle BCD$ 和 $\\angle FCE$ 同时加上 $\\angle DCF$ 得到 $\\angle BCF=\\angle DCE$。",
          "at": [
            [
              1,
              "$\\angle BCD+\\angle DCF=\\angle FCE+\\angle DCF$"
            ],
            [
              2,
              "$\\therefore\\angle BCD+\\angle DCF=\\angle FCE+\\angle DCF$"
            ],
            [
              3,
              "$\\angle BCD+\\angle DCF=\\angle FCE+\\angle DCF$"
            ]
          ]
        },
        {
          "q": "$CE=6$，$AB=12$",
          "m": "配合第（3）问的比例 $\\dfrac{3}{4}$，先算出 $BC=16$ 和 $CF=8$，再算 $BD^2+EF^2$。",
          "at": [
            [
              5,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AB=12$"
            ],
            [
              5,
              "$\\because CE=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "探索线段 $BF$ 与 $DE$ 的关系",
          "m": "线段的关系既要写数量关系（比值或相等），又要写位置关系（垂直）。"
        }
      ],
      "idea": "第（1）（2）问都用 SAS 证 $\\triangle BCF\\cong\\triangle DCE$，第（1）问再利用直角推出 $BF\\perp DE$；第（3）①问把全等换成 SAS 相似，得到数量比 $\\dfrac{3}{4}$ 和垂直关系；第（3）②问利用 $BF\\perp DE$ 把 $DF^2+BE^2$ 转化为 $BD^2+EF^2$ 计算。",
      "steps": [
        {
          "title": "（1）判断正方形旋转后 $BF$ 与 $DE$ 的关系",
          "work": [
            "在正方形 $ABCD$ 和等腰 $\\text{Rt}\\triangle CEF$ 中，$CB=CD$，$CF=CE$，$\\angle BCD=\\angle FCE=90^\\circ$",
            "由图 2，射线 $CF$ 在 $CD$ 右侧，两边同加 $\\angle DCF$，得 $\\angle BCD+\\angle DCF=\\angle FCE+\\angle DCF$，即 $\\angle BCF=\\angle DCE$",
            "$\\therefore\\triangle BCF\\cong\\triangle DCE$（SAS）",
            "$\\therefore BF=DE$，$\\angle CBF=\\angle CDE$（全等三角形的对应边相等，对应角相等）",
            "设 $BF$ 交 $CD$ 于点 $G$，交 $DE$ 于点 $O$，在 $\\triangle BCG$ 中，$\\angle CBG+\\angle BGC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\angle ODG=\\angle CBG$，$\\angle DGO=\\angle BGC$（对顶角相等）",
            "$\\therefore\\angle ODG+\\angle DGO=90^\\circ$，$\\angle DOG=180^\\circ-90^\\circ=90^\\circ$（三角形内角和等于 $180^\\circ$），即 $BF\\perp DE$",
            "$\\therefore BF$ 与 $DE$ 的关系是 $BF=DE$ 且 $BF\\perp DE$"
          ],
          "why": "题目问两条线段的“关系”，包含数量关系和位置关系两方面，缺一不可。"
        },
        {
          "title": "（2）证明菱形与等腰三角形情形下 $BF=DE$",
          "work": [
            "证明：$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore CB=CD$（菱形的四条边相等）",
            "$\\because\\angle BCD=\\angle FCE$（已知），且图 3 中射线 $CF$ 在 $CD$ 右侧",
            "$\\therefore\\angle BCD+\\angle DCF=\\angle FCE+\\angle DCF$（等式性质），即 $\\angle BCF=\\angle DCE$",
            "在 $\\triangle BCF$ 和 $\\triangle DCE$ 中：",
            "$CB=CD$，$\\angle BCF=\\angle DCE$，$CF=CE$（已知）",
            "$\\therefore\\triangle BCF\\cong\\triangle DCE$（SAS）",
            "$\\therefore BF=DE$（全等三角形的对应边相等）"
          ],
          "why": "和第（1）问思路完全一致：只要共顶点的两组边相等、夹角相等，不需要 $90^\\circ$ 也能证全等得 $BF=DE$。"
        },
        {
          "title": "（3）① 证 $\\triangle DCE\\sim\\triangle BCF$，得数量关系",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\angle ECF=90^\\circ$",
            "$\\therefore\\angle BCD=\\angle FCE=90^\\circ$（矩形的四个角都是直角）",
            "由图 4（见图解），射线 $CF$ 在 $CD$ 右侧，两边同加 $\\angle DCF$，得 $\\angle BCD+\\angle DCF=\\angle FCE+\\angle DCF$，即 $\\angle DCE=\\angle BCF$",
            "$\\because\\dfrac{CD}{BC}=\\dfrac{CE}{CF}=\\dfrac{3}{4}$（已知）",
            "$\\therefore\\triangle DCE\\sim\\triangle BCF$（两边成比例且夹角相等的两个三角形相似；图中红色填充与蓝色填充）",
            "$\\therefore\\dfrac{DE}{BF}=\\dfrac{CD}{BC}=\\dfrac{3}{4}$，$\\angle CDE=\\angle CBF$（相似三角形的对应边成比例，对应角相等）",
            "$\\therefore DE=\\dfrac{3}{4}BF$（或 $BF=\\dfrac{4}{3}DE$）"
          ],
          "why": "把正方形改成矩形后，邻边不再相等但比值仍与 $\\triangle CEF$ 两直角边的比相同，全等就自然变成了相似。"
        },
        {
          "title": "（3）① 证明位置关系 $BF\\perp DE$",
          "work": [
            "设 $BF$ 与 $CD$ 交于点 $G$，与 $DE$ 交于点 $O$（见图解）",
            "$\\because$ 在 $\\text{Rt}\\triangle BCG$ 中，$\\angle BCG=90^\\circ$",
            "$\\therefore\\angle CBG+\\angle BGC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\angle ODG=\\angle CBG$（第 3 步已证 $\\angle CDE=\\angle CBF$），$\\angle DGO=\\angle BGC$（对顶角相等）",
            "$\\therefore\\angle ODG+\\angle DGO=90^\\circ$（等量代换）",
            "在 $\\triangle DOG$ 中，$\\angle DOG=180^\\circ-(\\angle ODG+\\angle DGO)=180^\\circ-90^\\circ=90^\\circ$（三角形内角和等于 $180^\\circ$）",
            "$\\therefore BF\\perp DE$",
            "综上，$DE=\\dfrac{3}{4}BF$（或 $BF=\\dfrac{4}{3}DE$）且 $BF\\perp DE$"
          ],
          "why": "相似同样给出 $\\angle CDE=\\angle CBF$，借用“八字形”$\\triangle BCG$ 和 $\\triangle DOG$ 的对顶角，直接把直角 $\\angle BCG$ 传递到 $\\angle DOG$。"
        },
        {
          "title": "（3）② 连接对角线 $BD$，转化计算 $DF^2+BE^2$",
          "work": [
            "连接 $BD$（图中绿色虚线）",
            "$\\because BF\\perp DE$ 于点 $O$（第 4 步已证）",
            "$\\therefore\\angle DOF=\\angle BOE=\\angle BOD=\\angle FOE=90^\\circ$（垂直的定义）",
            "在四个直角三角形中分别用勾股定理：",
            "$DF^2=OD^2+OF^2$，$BE^2=OB^2+OE^2$",
            "$BD^2=OB^2+OD^2$，$EF^2=OE^2+OF^2$",
            "$\\therefore DF^2+BE^2=(OD^2+OF^2)+(OB^2+OE^2)=(OB^2+OD^2)+(OE^2+OF^2)=BD^2+EF^2$",
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=12$，$\\therefore CD=AB=12$（矩形的对边相等）",
            "由 $\\dfrac{CD}{BC}=\\dfrac{3}{4}$，得 $\\dfrac{12}{BC}=\\dfrac{3}{4}$，$BC=16$",
            "在 $\\text{Rt}\\triangle BCD$ 中，$BD^2=BC^2+CD^2=16^2+12^2=256+144=400$（勾股定理）",
            "$\\because CE=6$，由 $\\dfrac{CE}{CF}=\\dfrac{3}{4}$，得 $\\dfrac{6}{CF}=\\dfrac{3}{4}$，$CF=8$",
            "在 $\\text{Rt}\\triangle CEF$ 中，$EF^2=CE^2+CF^2=6^2+8^2=36+64=100$（勾股定理）",
            "$\\therefore DF^2+BE^2=BD^2+EF^2=400+100=500$"
          ],
          "why": "$DF$ 和 $BE$ 随旋转角度变化而变化，无法单独算出，利用 $BF\\perp DE$ 重组勾股定理的四项平方，就能转化成与旋转角无关的定值 $BD^2+EF^2$。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "$\\therefore DF^2+BE^2=BD^2+EF^2=400+100=500$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 334.14\"><polygon points=\"291.42,48.65 291.42,226.28 359.46,283.38\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"54.57,226.28 291.42,226.28 367.54,135.56\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"54.57,48.65 54.57,226.28 291.42,226.28 291.42,48.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"291.42,226.28 359.46,283.38 367.54,135.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"226.28\" x2=\"367.54\" y2=\"135.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.42\" y1=\"48.65\" x2=\"359.46\" y2=\"283.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.42\" y1=\"48.65\" x2=\"367.54\" y2=\"135.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"226.28\" x2=\"359.46\" y2=\"283.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"226.28\" x2=\"291.42\" y2=\"48.65\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"318.33,141.5 310.65,143.73 312.88,151.41\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M81.46,218.49 A28,28 0 0,1 82.57,226.28\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M298.1,71.7 A24,24 0 0,1 291.42,72.65\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"38.57\" y=\"46.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"38.57\" y=\"236.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"274\" y=\"244\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"287.42\" y=\"38.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"375.54\" y=\"138.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"365.46\" y=\"296.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"291.42\" cy=\"157.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"275.42\" y=\"152.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">G</text><circle cx=\"320.56\" cy=\"149.18\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"327\" y=\"137\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">O</text></svg>",
          "caption": "第（3）问图 4：记 $BF$ 与 $CD$ 交于点 $G$，与 $DE$ 交于点 $O$，并连接对角线 $BD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle DCE$ 及垂直标记 $BF\\perp DE$（点 $O$ 处直角）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BCF$（与 $\\triangle DCE$ 相似）及相等对应角 $\\angle CBF=\\angle CDE$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "第（3）②问新添对角线 $BD$（用于转化 $DF^2+BE^2=BD^2+EF^2$）"
            }
          ]
        }
      ],
      "check": "取旋转角为 $0^\\circ$（即初始位置，点 $F$ 在 $CD$ 上、点 $E$ 在 $BC$ 延长线上）验一遍：$DF=CD-CF=12-8=4$，$BE=BC+CE=16+6=22$，$DF^2+BE^2=4^2+22^2=16+484=500$，与结果完全一致。",
      "pitfalls": [
        "第（1）问和第（3）①问只写数量关系 $BF=DE$ 或 $DE=\\dfrac{3}{4}BF$，漏写位置关系 $BF\\perp DE$；或者看错顺时针旋转后射线 $CF$ 的位置，把“同时加上 $\\angle DCF$”错写成“同时减去 $\\angle DCF$”。",
        "第（3）②问忘记利用上一问证出的 $BF\\perp DE$，去硬算旋转后的 $DF$ 和 $BE$，陷入死胡同。"
      ],
      "summary": "共顶点旋转压轴题：按“边成比例 + 同加夹角”用 SAS 证全等或相似，由对应角相等借对顶角传直角；遇到对角线互相垂直求平方和，直接转化为另两条对边的平方和。"
    }
  }
};
