/* 2026 年 9 月济南市九年级（上）9 月学情自测数学模拟卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-jinan-sep-2026"] = {
  "q": {
    "1": {
      "answer": "C",
      "knowledge": [
        {
          "name": "矩形与菱形的性质对比",
          "content": "矩形和菱形都是特殊的平行四边形，对角线都互相平分，任意多边形的外角和都是 $360^\\circ$。矩形独有的性质是四个角都是直角、对角线相等；菱形独有的性质是四条边都相等、对角线互相垂直。比较两种特殊平行四边形的相同点与不同点时用。"
        }
      ],
      "keys": [
        {
          "q": "矩形具有",
          "m": "要找的性质必须对每一个矩形都成立。",
          "at": [
            [
              1,
              "矩形一定具有的性质"
            ]
          ]
        },
        {
          "q": "菱形不一定具有",
          "m": "易看漏“不一定”三个字：只有特殊菱形（正方形）才满足、一般菱形不满足的性质才是要选的。",
          "at": [
            [
              1,
              "菱形不一定具有"
            ],
            [
              "C",
              "不是所有菱形都具有对角线相等的性质"
            ]
          ]
        },
        {
          "goal": true,
          "q": "性质是",
          "m": "逐条比对矩形和菱形的性质，选出矩形一定有、菱形不一定有的那一条。"
        }
      ],
      "idea": "把矩形和菱形的性质列出来逐条对比，找出矩形一定有、一般菱形没有的那一条。",
      "steps": [
        {
          "title": "对比矩形与菱形的性质",
          "work": [
            "矩形一定具有的性质：四个角都是直角，对角线相等且互相平分，外角和为 $360^\\circ$",
            "菱形一定具有的性质：四条边都相等，对角线互相垂直且互相平分，外角和为 $360^\\circ$",
            "一般菱形的对角线长度不相等（只有四个角都是直角的正方形才相等）",
            "$\\therefore$ “对角线相等”是矩形一定具有而菱形不一定具有的性质，选 C"
          ],
          "why": "先分别写出两种图形必然满足的性质，再找只属于矩形、不属于一般菱形的那一条，不容易混。"
        }
      ],
      "end": [
        1,
        "选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "每个菱形的对角线都互相垂直；一般矩形的对角线不垂直，只有邻边相等的矩形（正方形）才互相垂直。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "任意多边形的外角和都是 $360^\\circ$，菱形和矩形都一定具有这条性质。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "不是所有菱形都具有对角线相等的性质，只有正方形的对角线才相等，而每个矩形的对角线都相等。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "菱形和矩形都是特殊的平行四边形，对角线都一定互相平分。"
        }
      ],
      "pitfalls": [
        "把“矩形具有而菱形不一定具有”看反成“菱形具有而矩形不一定具有”，会错选 A。"
      ],
      "summary": "区分矩形与菱形的对角线性质：矩形记“相等”，菱形记“垂直”，矩形和菱形共有的性质是“互相平分”。"
    },
    "2": {
      "answer": "D",
      "knowledge": [
        {
          "name": "菱形的性质",
          "content": "菱形的对边平行，两条对角线互相垂直，并且每一条对角线平分一组对角。在菱形里求对角线分出的角度时用。"
        },
        {
          "name": "直角三角形的两个锐角互余",
          "content": "直角三角形中，两个锐角的和等于 $90^\\circ$。知道一个锐角的度数，用 $90^\\circ$ 减去已知锐角就得到另一个锐角。"
        }
      ],
      "keys": [
        {
          "q": "$AC$，$BD$ 是菱形 $ABCD$ 的对角线",
          "m": "菱形的对边 $AB\\parallel CD$，且对角线 $AC\\perp BD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ],
            [
              2,
              "$\\because AC$，$BD$ 是菱形 $ABCD$ 的对角线"
            ]
          ]
        },
        {
          "q": "$\\angle 1=20^\\circ$",
          "m": "利用平行线的内错角相等，可以把 $20^\\circ$ 转移到 $\\angle BDC$。",
          "at": [
            [
              1,
              "$\\therefore\\angle BDC=\\angle 1=20^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle 1$ 是 $\\angle ABD$，$\\angle 2$ 是 $\\angle ACD$",
          "src": "题图",
          "m": "看清两个角所在的位置，把 $\\angle 2$ 和 $\\angle BDC$ 放进同一个直角三角形里。",
          "at": [
            [
              2,
              "$\\angle OCD=\\angle 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle 2$ 的度数",
          "m": "在 $\\mathrm{Rt}\\triangle COD$ 中用两锐角互余算出 $\\angle 2$。"
        }
      ],
      "idea": "先用菱形对边平行把 $\\angle 1$ 转化成内错角 $\\angle BDC$，再用对角线互相垂直，在直角三角形中求出 $\\angle 2$。",
      "steps": [
        {
          "title": "利用对边平行求 $\\angle BDC$",
          "work": [
            "设对角线 $AC$ 与 $BD$ 相交于点 $O$",
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AB\\parallel CD$（菱形的对边平行）",
            "$\\therefore\\angle BDC=\\angle 1=20^\\circ$（两直线平行，内错角相等）"
          ],
          "why": "$\\angle 1$ 在顶点 $B$ 处，$\\angle 2$ 在顶点 $C$ 处，利用 $AB\\parallel CD$ 把已知角搬到 $\\triangle COD$ 中。"
        },
        {
          "title": "在 $\\mathrm{Rt}\\triangle COD$ 中求 $\\angle 2$",
          "work": [
            "$\\because AC$，$BD$ 是菱形 $ABCD$ 的对角线",
            "$\\therefore AC\\perp BD$，即 $\\angle COD=90^\\circ$（菱形的对角线互相垂直）",
            "在 $\\mathrm{Rt}\\triangle COD$ 中，$\\angle CDO=\\angle BDC=20^\\circ$，$\\angle OCD=\\angle 2$",
            "$\\therefore\\angle 2=90^\\circ-20^\\circ=70^\\circ$（直角三角形的两个锐角互余）"
          ],
          "why": "对角线垂直把菱形分成四个直角三角形，$\\angle 2$ 与 $\\angle CDO$ 正好是 $\\mathrm{Rt}\\triangle COD$ 的两个锐角。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore\\angle 2=90^\\circ-20^\\circ=70^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\angle 2$ 错当成 $\\angle 1$ 的内错角。$\\angle 1$（即 $\\angle ABD$）的内错角是 $\\angle BDC$，不是 $\\angle ACD$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$40^\\circ$ 是 $\\angle ABC=2\\angle 1=40^\\circ$ 的度数，不是 $\\angle 2$ 的度数。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "在 $\\mathrm{Rt}\\triangle COD$ 中，$90^\\circ-20^\\circ=70^\\circ$，不是 $50^\\circ$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$\\angle BDC=20^\\circ$ 且 $\\angle COD=90^\\circ$，所以 $\\angle 2=90^\\circ-20^\\circ=70^\\circ$。"
        }
      ],
      "check": "换一种办法验：菱形的对角线平分内角，所以 $\\angle ABC=2\\angle 1=40^\\circ$；因为 $AB\\parallel CD$，同旁内角互补得 $\\angle BCD=180^\\circ-40^\\circ=140^\\circ$；对角线 $CA$ 平分 $\\angle BCD$，得 $\\angle 2=\\dfrac{1}{2}\\times 140^\\circ=70^\\circ$，结果一致。",
      "pitfalls": [
        "没看清图上 $\\angle 2$ 的位置，把 $\\angle 2$ 当成 $\\angle BDC$，会错选 A。"
      ],
      "summary": "菱形里用对角线求角：先画或想出对角线垂直得到的 $90^\\circ$，再配合对边平行或角平分线把已知角转进同一个直角三角形。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$），判别式 $\\Delta=b^2-4ac$。当 $\\Delta>0$ 时，方程有两个不相等的实数根；当 $\\Delta=0$ 时，方程有两个相等的实数根；当 $\\Delta<0$ 时，方程没有实数根。判断方程有几个实数根时用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-2x-5=0$",
          "m": "已经是一般形式，读出 $a=1$，$b=-2$，$c=-5$，注意 $b$ 和 $c$ 都带负号。",
          "at": [
            [
              1,
              "$a=1$，$b=-2$，$c=-5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "根的情况",
          "m": "计算判别式 $\\Delta=b^2-4ac$，看 $\\Delta$ 是大于 $0$、等于 $0$ 还是小于 $0$。"
        }
      ],
      "idea": "写出 $a$、$b$、$c$ 的值，代入 $\\Delta=b^2-4ac$ 计算符号即可判断。",
      "steps": [
        {
          "title": "计算判别式并判断",
          "work": [
            "方程 $x^2-2x-5=0$ 中，$a=1$，$b=-2$，$c=-5$",
            "$\\Delta=b^2-4ac=(-2)^2-4\\times 1\\times(-5)$",
            "$=4+20=24$",
            "$\\because\\Delta=24>0$",
            "$\\therefore$ 方程有两个不相等的实数根"
          ],
          "why": "判断一元二次方程根的个数不用解方程，直接算判别式 $\\Delta$ 的符号最直接。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 方程有两个不相等的实数根"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏掉 $c=-5$ 的负号，把判别式错算成 $(-2)^2-4\\times 1\\times 5=4-20=-16<0$，就会误判为没有实数根。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只有判别式 $\\Delta=0$ 时方程才有两个相等的实数根，本题 $\\Delta=24>0$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "判别式 $\\Delta=24>0$，所以方程有两个不相等的实数根。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "方程的系数都是确定的常数，判别式可以算出具体数值，根的情况可以确定。"
        }
      ],
      "pitfalls": [
        "代入 $c=-5$ 时忘记加括号和负号，把 $-4\\times 1\\times(-5)$ 错算成 $-20$，会错选 A。"
      ],
      "summary": "判断一元二次方程根的情况：先化为一般形式，连同符号读出 $a$、$b$、$c$，再算 $\\Delta=b^2-4ac$ 看正负。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "菱形的对角线互相垂直",
          "content": "菱形的两条对角线互相垂直且互相平分，把菱形分成四个全等的直角三角形。在菱形里找直角三角形时用。"
        },
        {
          "name": "直角三角形斜边上的中线性质",
          "content": "直角三角形斜边上的中线等于斜边的一半。直角三角形中出现斜边中点时，优先想到这条定理。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "对角线 $AC\\perp BD$，所以 $\\angle AOB=90^\\circ$，$\\triangle AOB$ 是直角三角形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ]
          ]
        },
        {
          "q": "$E$ 是 $AB$ 的中点",
          "m": "$EO$ 连接直角顶点 $O$ 和斜边 $AB$ 的中点 $E$，是斜边上的中线。",
          "at": [
            [
              2,
              "$\\because$ 点 $E$ 是斜边 $AB$ 的中点"
            ]
          ]
        },
        {
          "q": "$AB=4$",
          "m": "斜边长为 $4$，斜边上的中线等于斜边长的一半。",
          "at": [
            [
              2,
              "代入 $AB=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$EO$ 的长",
          "m": "由 $EO=\\dfrac{1}{2}AB$ 求出长度。"
        }
      ],
      "idea": "先由菱形对角线互相垂直说明 $\\triangle AOB$ 是直角三角形，再用“直角三角形斜边上的中线等于斜边的一半”求 $EO$。",
      "steps": [
        {
          "title": "说明 $\\triangle AOB$ 是直角三角形",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形，对角线 $AC$、$BD$ 相交于点 $O$",
            "$\\therefore AC\\perp BD$（菱形的对角线互相垂直）",
            "$\\therefore\\angle AOB=90^\\circ$，$\\triangle AOB$ 是直角三角形，斜边是 $AB$"
          ],
          "why": "只有先说明 $\\angle AOB=90^\\circ$，才能使用直角三角形斜边中线的性质。"
        },
        {
          "title": "求 $EO$ 的长",
          "work": [
            "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\because$ 点 $E$ 是斜边 $AB$ 的中点",
            "$\\therefore EO=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半）",
            "$EO=\\dfrac{1}{2}\\times 4=2$（代入 $AB=4$）"
          ],
          "why": "点 $E$ 是斜边 $AB$ 的中点，连线 $EO$ 正好是斜边上的中线。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$EO=\\dfrac{1}{2}\\times 4=2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把“斜边的一半”错用成“斜边的 $2$ 倍”，算成了 $4\\times 2=8$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "错算成 $4+2=6$，不符合斜边上的中线等于斜边一半的数量关系。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "错把 $EO$ 当成等于斜边 $AB=4$，忘记除以 $2$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$EO$ 是 $\\mathrm{Rt}\\triangle AOB$ 斜边 $AB$ 上的中线，长为 $\\dfrac{1}{2}\\times 4=2$。"
        }
      ],
      "check": "换一种办法验：菱形对角线互相平分，所以 $O$ 是 $AC$ 的中点；又 $E$ 是 $AB$ 的中点，所以 $EO$ 是 $\\triangle ABC$ 的中位线，$EO=\\dfrac{1}{2}BC=\\dfrac{1}{2}AB=2$，结果一致。",
      "pitfalls": [
        "忘记菱形的对角线互相垂直，不知道 $\\angle AOB=90^\\circ$，就想不到用斜边上的中线性质。"
      ],
      "summary": "菱形里遇到边的中点连向对角线交点：既可用直角三角形斜边上的中线性质，也可用三角形中位线定理，结果都是菱形边长的一半。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程的解（根）的意义",
          "content": "使方程左右两边相等的未知数的值叫做方程的根。已知方程的一个根，直接把这个数代入原方程，就能得到一个关于参数的等式。"
        },
        {
          "name": "整体代入思想",
          "content": "所求代数式刚好在等式里成块出现时，不必把单个字母解出来，直接把这一整块通过移项求值。"
        }
      ],
      "keys": [
        {
          "q": "$x=1$ 是关于 $x$ 的方程 $x^2+2ax+a^2=3$ 的一个根",
          "m": "把 $x=1$ 代入方程，左右两边仍然相等。",
          "at": [
            [
              1,
              "把 $x=1$ 代入方程 $x^2+2ax+a^2=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "代数式 $a^2+2a$ 的值",
          "m": "代入后观察等式，把 $a^2+2a$ 当作一个整体移项求值。"
        }
      ],
      "idea": "把 $x=1$ 代入方程，整理后直接把 $a^2+2a$ 整体留在等号左边，常数移到右边。",
      "steps": [
        {
          "title": "代入根并整体移项求值",
          "work": [
            "把 $x=1$ 代入方程 $x^2+2ax+a^2=3$",
            "$1^2+2a\\times 1+a^2=3$",
            "$1+2a+a^2=3$",
            "$a^2+2a=3-1$（移项，把 $1$ 移到等号右边变号）",
            "$a^2+2a=2$"
          ],
          "why": "代入 $x=1$ 后式子里正好出现 $a^2+2a$，直接移项就能算出结果，不需要先解出无理数 $a$。"
        }
      ],
      "end": [
        1,
        "$a^2+2a=2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把常数项移项方向弄反或漏算符号，实际上 $3-1=2$，不是 $-1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误以为方程右边是 $1$，由 $1+2a+a^2=1$ 错得 $a^2+2a=0$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把已知的根 $x=1$ 直接当成所求代数式的值，没有代入原方程计算。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "代入 $x=1$ 得 $1+2a+a^2=3$，移项得 $a^2+2a=2$。"
        }
      ],
      "pitfalls": [
        "试图先解出 $a$ 的具体值再代入 $a^2+2a$，不仅要用到无理数 $a=-1\\pm\\sqrt{3}$，还容易算错。"
      ],
      "summary": "已知方程的根求含参数的代数式的值：先把根代入方程，再看能不能把目标代数式当作整体直接求出来。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "菱形的判定定理",
          "content": "在已经是平行四边形的前提下，只要满足下面两条之一就能判定为菱形：（1）有一组邻边相等；（2）对角线互相垂直。给平行四边形补条件变菱形时用。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 是平行四边形",
          "m": "已经有平行四边形的全部性质（对边相等、对角相等、对角线互相平分），再加这些已有性质没有用。",
          "at": [
            [
              1,
              "在平行四边形的基础上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "为菱形的是",
          "m": "找“邻边相等”或“对角线互相垂直”的条件。"
        }
      ],
      "idea": "对照菱形的判定定理，排除平行四边形本来就有的条件和判定矩形的条件。",
      "steps": [
        {
          "title": "对照菱形的判定定理逐项判断",
          "work": [
            "在平行四边形的基础上，判定菱形需要“一组邻边相等”或“对角线互相垂直”",
            "条件 $AC\\perp BD$ 表示对角线互相垂直",
            "$\\therefore$ 添加 $AC\\perp BD$ 可以使平行四边形 $ABCD$ 为菱形，选 C"
          ],
          "why": "平行四边形变成菱形只需补足菱形特有的边或对角线条件。"
        }
      ],
      "end": [
        1,
        "选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$AB\\perp BC$ 说明 $\\angle B=90^\\circ$，有一个角是直角的平行四边形是矩形，不是菱形。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\angle A=\\angle C$ 是平行四边形本身就具有的“对角相等”性质，添加后仍是普通平行四边形。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "对角线互相垂直的平行四边形是菱形。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$AB=CD$ 是平行四边形本身就具有的“对边相等”性质，要“邻边相等”（如 $AB=BC$）才能判定菱形。"
        }
      ],
      "pitfalls": [
        "看到“边相等”就选 D，没有看清 $AB$ 和 $CD$ 是对边不是邻边。"
      ],
      "summary": "平行四边形变特殊四边形：加直角或对角线相等变矩形，加邻边相等或对角线垂直变菱形。"
    },
    "7": {
      "answer": "B",
      "knowledge": [
        {
          "name": "矩形的性质",
          "content": "矩形的对角线相等，对边平行且相等。在坐标系中遇到矩形，常用对角线相等求长度，用对边平行且相等构造全等直角三角形。"
        },
        {
          "name": "两角及其中一角的对边分别相等的两个三角形全等（AAS）",
          "content": "两个三角形有两组角相等，且其中一组相等角的对边也相等，这两个三角形全等。坐标轴两侧由平行线构造的直角三角形常这样证全等。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $OABC$ 是矩形",
          "m": "对角线 $OB=AC$，并且对边 $OA\\parallel BC$、$OA=BC$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $OABC$ 是矩形"
            ],
            [
              2,
              "$\\because OA\\parallel BC$，$OA=BC$"
            ]
          ]
        },
        {
          "q": "点 $B$ 是 $y$ 轴正半轴上一点",
          "m": "点 $B$ 在 $y$ 轴正半轴上，知道 $OB$ 的长就知道点 $B$ 的纵坐标。",
          "at": [
            [
              1,
              "$\\because$ 点 $B$ 在 $y$ 轴正半轴上"
            ]
          ]
        },
        {
          "q": "$AC=5$",
          "m": "由矩形对角线相等直接得 $OB=5$。",
          "at": [
            [
              1,
              "$\\therefore OB=AC=5$"
            ]
          ]
        },
        {
          "q": "$A(2,1)$",
          "m": "点 $A$ 的纵坐标是 $1$，过点 $A$ 向 $y$ 轴作垂线，垂足 $M$ 到原点 $O$ 的距离 $OM=1$。",
          "at": [
            [
              3,
              "$\\because A(2,1)$"
            ]
          ]
        },
        {
          "q": "点 $C$ 在第二象限",
          "m": "点 $C$ 的纵坐标是正数，垂足 $N$ 在 $y$ 轴正半轴上。",
          "at": [
            [
              3,
              "$\\because$ 点 $C$ 在第二象限"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $C$ 的纵坐标",
          "m": "过点 $C$ 向 $y$ 轴作垂线，求出垂足 $N$ 到原点 $O$ 的距离 $ON$。"
        }
      ],
      "idea": "先由矩形对角线相等得到 $OB=5$，再过点 $A$、$C$ 分别向 $y$ 轴作垂线，用全等三角形算出 $BN=OM=1$，最后用 $OB-BN$ 得 $ON$。",
      "steps": [
        {
          "title": "求 $OB$ 的长",
          "work": [
            "$\\because$ 四边形 $OABC$ 是矩形，$AC=5$",
            "$\\therefore OB=AC=5$（矩形的对角线相等）",
            "$\\because$ 点 $B$ 在 $y$ 轴正半轴上",
            "$\\therefore$ 点 $B$ 的坐标是 $(0,5)$"
          ],
          "why": "点 $B$ 在 $y$ 轴上，$OB$ 的长就是点 $B$ 的纵坐标，由已知的 $AC=5$ 就能直接得到。"
        },
        {
          "title": "作垂线，证明 $\\triangle OAM\\cong\\triangle BCN$",
          "work": [
            "过点 $A$ 作 $AM\\perp y$ 轴于点 $M$（图中红色虚线），过点 $C$ 作 $CN\\perp y$ 轴于点 $N$（图中蓝色虚线）",
            "$\\therefore\\angle AMO=\\angle CNB=90^\\circ$（垂直的定义）",
            "$\\because OA\\parallel BC$，$OA=BC$（矩形的对边平行且相等）",
            "$\\therefore\\angle AOM=\\angle CBN$（两直线平行，内错角相等，图中绿色角弧）",
            "在 $\\triangle OAM$（图中红色阴影）和 $\\triangle BCN$（图中蓝色阴影）中",
            "$\\angle AMO=\\angle CNB$，$\\angle AOM=\\angle CBN$，$OA=BC$",
            "$\\therefore\\triangle OAM\\cong\\triangle BCN$（AAS）",
            "$\\therefore BN=OM$（全等三角形的对应边相等）"
          ],
          "why": "要求点 $C$ 的纵坐标，向 $y$ 轴作垂线把纵坐标变成线段 $ON$，再利用矩形对边平行且相等构造全等三角形。"
        },
        {
          "title": "求点 $C$ 的纵坐标",
          "work": [
            "$\\because A(2,1)$，$AM\\perp y$ 轴于点 $M$",
            "$\\therefore OM=1$（点 $A$ 的纵坐标是 $1$）",
            "$\\therefore BN=OM=1$",
            "$\\because$ 在 $\\mathrm{Rt}\\triangle OCB$ 中，$CN$ 是斜边 $OB$ 上的高，$\\therefore$ 垂足 $N$ 在线段 $OB$ 上",
            "$\\therefore ON=OB-BN=5-1=4$",
            "$\\because$ 点 $C$ 在第二象限，纵坐标是正数",
            "$\\therefore$ 点 $C$ 的纵坐标是 $4$"
          ],
          "why": "知道了 $OB=5$ 和 $BN=1$，相减就得到 $ON$，也就是点 $C$ 的纵坐标。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 点 $C$ 的纵坐标是 $4$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $OM$ 误当成点 $A$ 的横坐标 $2$，算成 $5-2=3$。纵坐标对应竖直方向的长度，应是 $1$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $OB=AC=5$ 和 $BN=OM=1$，得 $ON=5-1=4$，所以点 $C$ 的纵坐标是 $4$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误把 $BN$ 算成 $\\dfrac{1}{2}$，得到 $5-\\dfrac{1}{2}=\\dfrac{9}{2}$；由全等知 $BN=OM=1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$5$ 是点 $B$ 的纵坐标，不是点 $C$ 的纵坐标。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 380.39\"><polygon points=\"174.9,317.61 276.84,266.65 174.9,266.65\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"174.9,62.77 72.97,113.74 174.9,113.74\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"317.61\" x2=\"338\" y2=\"317.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"174.9\" y1=\"358.39\" x2=\"174.9\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M338,317.61 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M174.9,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"174.9,317.61 276.84,266.65 174.9,62.77 72.97,113.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.84\" y1=\"266.65\" x2=\"72.97\" y2=\"113.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.84\" y1=\"266.65\" x2=\"174.9\" y2=\"266.65\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.97\" y1=\"113.74\" x2=\"174.9\" y2=\"113.74\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"334\" y=\"335.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"182.9\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><polyline points=\"183.9,266.65 183.9,275.65 174.9,275.65\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"165.9,113.74 165.9,104.74 174.9,104.74\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M174.9,295.61 A22,22 0 0,1 194.58,307.77\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M174.9,84.77 A22,22 0 0,1 155.23,72.61\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"174.9\" cy=\"317.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"158.9\" y=\"333.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"276.84\" cy=\"266.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"283.84\" y=\"271.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"174.9\" cy=\"62.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"182.9\" y=\"64.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"72.97\" cy=\"113.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.97\" y=\"117.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"174.9\" cy=\"266.65\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"154.9\" y=\"269.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"174.9\" cy=\"113.74\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"182.9\" y=\"118.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text></svg>",
          "caption": "过点 $A$、$C$ 分别向 $y$ 轴作垂线，构造全等直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $AM\\perp y$ 轴及红色阴影 $\\triangle OAM$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $CN\\perp y$ 轴及蓝色阴影 $\\triangle BCN$（与 $\\triangle OAM$ 全等）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "内错角 $\\angle AOM=\\angle CBN$"
            }
          ]
        }
      ],
      "check": "由 $\\triangle OAM\\cong\\triangle BCN$ 还可得 $CN=AM=2$，点 $C$ 在第二象限，所以 $C(-2,4)$。检验两件事：$OA^2+OC^2=(2^2+1^2)+(2^2+4^2)=5+20=25$，$AC^2=(2-(-2))^2+(1-4)^2=16+9=25$，满足直角和 $AC=5$，正确。",
      "pitfalls": [
        "把点 $A(2,1)$ 的横坐标 $2$ 当成 $OM$ 的长度，用 $5-2=3$ 错选 A。"
      ],
      "summary": "坐标系中的矩形或平行四边形求点坐标：向坐标轴作垂线构造全等直角三角形，把未知点的坐标转化成已知线段长的和差。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "正方形与等边三角形的性质",
          "content": "正方形的四条边相等，四个内角都是 $90^\\circ$；等边三角形的三条边相等，三个内角都是 $60^\\circ$。正方形和等边三角形共用一条边时，公共边把两个图形的边长全部连成相等的线段。"
        },
        {
          "name": "等腰三角形两底角相等（等边对等角）",
          "content": "等腰三角形的两个底角相等，知道顶角时，用 $180^\\circ$ 减去顶角的度数，再除以 $2$，就得到每个底角的度数。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 是正方形",
          "m": "$AB=BC=CD$，且 $\\angle ABC=\\angle BCD=\\angle BAD=\\angle CDA=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$\\triangle CBE$ 是等边三角形",
          "m": "$BE=BC=CE$，且 $\\angle EBC=\\angle ECB=60^\\circ$，能和正方形的边凑出等腰三角形。",
          "at": [
            [
              1,
              "$\\because\\triangle CBE$ 是等边三角形"
            ]
          ]
        },
        {
          "q": "点 $E$ 在正方形 $ABCD$ 内部",
          "src": "题图",
          "m": "$\\angle ABE$ 是 $90^\\circ$ 减 $60^\\circ$，不是相加。",
          "at": [
            [
              1,
              "$\\therefore\\angle ABE=\\angle ABC-\\angle EBC=90^\\circ-60^\\circ=30^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle AED$ 的度数",
          "m": "先求出 $\\angle EAD$ 和 $\\angle EDA$，再在 $\\triangle AED$ 中用内角和求 $\\angle AED$。"
        }
      ],
      "idea": "正方形和等边三角形共用边 $BC$，得到两个顶角为 $30^\\circ$ 的等腰三角形 $\\triangle ABE$ 和 $\\triangle DCE$，算出底角 $75^\\circ$，再求出 $\\triangle AED$ 的两个底角都是 $15^\\circ$。",
      "steps": [
        {
          "title": "在等腰 $\\triangle ABE$ 中求 $\\angle EAD$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AB=BC=CD$，$\\angle ABC=\\angle BCD=\\angle BAD=\\angle CDA=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because\\triangle CBE$ 是等边三角形",
            "$\\therefore BE=BC=CE$，$\\angle EBC=\\angle ECB=60^\\circ$（等边三角形的三条边相等，三个角都是 $60^\\circ$）",
            "$\\therefore AB=BE$（等量代换）",
            "$\\therefore\\angle ABE=\\angle ABC-\\angle EBC=90^\\circ-60^\\circ=30^\\circ$",
            "在 $\\triangle ABE$ 中，$\\angle BAE=\\angle BEA=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle EAD=\\angle BAD-\\angle BAE=90^\\circ-75^\\circ=15^\\circ$"
          ],
          "why": "共用边 $BC$ 把 $AB$ 和 $BE$ 连成相等的边，$\\triangle ABE$ 是等腰三角形，知道顶角 $30^\\circ$ 就能算出底角。"
        },
        {
          "title": "在等腰 $\\triangle DCE$ 中求 $\\angle EDA$",
          "work": [
            "$\\because CD=BC$，$CE=BC$",
            "$\\therefore CD=CE$（等量代换）",
            "$\\angle DCE=\\angle BCD-\\angle ECB=90^\\circ-60^\\circ=30^\\circ$",
            "在 $\\triangle DCE$ 中，$\\angle CDE=\\angle CED=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle EDA=\\angle CDA-\\angle CDE=90^\\circ-75^\\circ=15^\\circ$"
          ],
          "why": "右边的 $\\triangle DCE$ 也是腰长等于正方形边长、顶角为 $30^\\circ$ 的等腰三角形，可以求出 $\\angle EDA$。"
        },
        {
          "title": "在 $\\triangle AED$ 中求 $\\angle AED$",
          "work": [
            "在 $\\triangle AED$ 中，$\\angle AED=180^\\circ-\\angle EAD-\\angle EDA$（三角形内角和为 $180^\\circ$）",
            "$\\angle AED=180^\\circ-15^\\circ-15^\\circ=150^\\circ$"
          ],
          "why": "$\\triangle AED$ 中另外两个角已经算出，直接用内角和相减。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\angle AED=180^\\circ-15^\\circ-15^\\circ=150^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "求 $\\angle AED$ 时只减了一个 $15^\\circ$，算成 $180^\\circ-15^\\circ=165^\\circ$，漏减了 $\\angle EDA=15^\\circ$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\angle EAD=\\angle EDA=15^\\circ$，所以 $\\angle AED=180^\\circ-15^\\circ-15^\\circ=150^\\circ$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $\\angle EAD$ 和 $\\angle EDA$ 误当成 $30^\\circ$，算成 $180^\\circ-30^\\circ-30^\\circ=120^\\circ$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "错把 $\\angle BAE$ 算成 $50^\\circ$，得出 $\\angle EAD=40^\\circ$、$\\angle AED=180^\\circ-40^\\circ-40^\\circ=100^\\circ$。"
        }
      ],
      "check": "用点 $E$ 处的周角验一遍：$\\angle BEA=75^\\circ$，$\\angle BEC=60^\\circ$，$\\angle CED=75^\\circ$，所以 $\\angle AED=360^\\circ-75^\\circ-60^\\circ-75^\\circ=150^\\circ$，结果一致。",
      "pitfalls": [
        "没发现 $AB=BE$，不知道 $\\triangle ABE$ 是等腰三角形，就会卡住算不出 $\\angle BAE$。"
      ],
      "summary": "正方形和等边三角形共用一条边时，先标出所有相等的边找等腰三角形，再用 $90^\\circ$ 和 $60^\\circ$ 的差算顶角和底角。"
    },
    "9": {
      "answer": "B",
      "knowledge": [
        {
          "name": "平均增长率问题",
          "content": "初始量为 $a$，经过两次相同增长率 $x$ 的增长后达到 $b$，满足方程 $a(1+x)^2=b$。求解“连续两次增长（或下降）”的平均增长率时用。"
        }
      ],
      "keys": [
        {
          "q": "初始训练数据量为 $325$ 万亿个标记",
          "m": "初始量 $a=325$。",
          "at": [
            [
              1,
              "第一次扩容后为 $325(1+x)$ 万亿个"
            ]
          ]
        },
        {
          "q": "两次数据扩容",
          "m": "连续增长两次，所以 $(1+x)$ 要平方。",
          "at": [
            [
              1,
              "第二次扩容后为 $325(1+x)^2$ 万亿个"
            ]
          ]
        },
        {
          "q": "最终的训练数据量达到 $468$ 万亿个标记",
          "m": "最终量 $b=468$，写在等号右边。",
          "at": [
            [
              1,
              "$325(1+x)^2=468$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这两次数据扩容的平均增长率",
          "m": "设平均增长率为 $x$，解出正根并化成百分数。"
        }
      ],
      "idea": "设平均增长率为 $x$，套用 $a(1+x)^2=b$ 列出方程，用直接开平方法求解。",
      "steps": [
        {
          "title": "设未知数并列方程",
          "work": [
            "设这两次数据扩容的平均增长率为 $x$",
            "第一次扩容后为 $325(1+x)$ 万亿个，第二次扩容后为 $325(1+x)^2$ 万亿个",
            "列方程：$325(1+x)^2=468$"
          ],
          "why": "第二次扩容是在第一次扩容后的基数上再增长 $x$，所以要乘两次 $(1+x)$。"
        },
        {
          "title": "解方程并检验",
          "work": [
            "$(1+x)^2=\\dfrac{468}{325}$（两边都除以 $325$）",
            "$(1+x)^2=\\dfrac{36}{25}$（分子、分母同除以公因数 $13$）",
            "$(1+x)^2=1.44$",
            "$1+x=1.2$ 或 $1+x=-1.2$（两边直接开平方）",
            "$x_1=0.2=20\\%$，$x_2=-2.2$",
            "$\\because$ 扩容后数据量增加，增长率不能为负数",
            "$\\therefore$ 舍去 $x_2=-2.2$，这两次数据扩容的平均增长率为 $20\\%$"
          ],
          "why": "先约分把 $\\dfrac{468}{325}$ 化成完全平方数 $\\dfrac{36}{25}$，不用展开括号就能直接开平方。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "这两次数据扩容的平均增长率为 $20\\%$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若平均增长率为 $10\\%$，两次扩容后为 $325\\times(1+10\\%)^2=393.25$ 万亿个，不是 $468$ 万亿个。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "两次扩容后为 $325\\times(1+20\\%)^2=325\\times 1.44=468$ 万亿个。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若平均增长率为 $15\\%$，两次扩容后为 $325\\times(1+15\\%)^2=429.8125$ 万亿个，不是 $468$ 万亿个。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若平均增长率为 $25\\%$，两次扩容后为 $325\\times(1+25\\%)^2=507.8125$ 万亿个，不是 $468$ 万亿个。"
        }
      ],
      "pitfalls": [
        "把两次增长错列成 $325(1+2x)=468$，会错算成 $x=0.22$，忘记第二次是在第一次增长后的基础上增长。"
      ],
      "summary": "增长率方程 $a(1+x)^2=b$：先两边除以 $a$ 约分成平方数，再用直接开平方法求解，最后舍去不合实际的负根。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "正方形与全等三角形（SAS）",
          "content": "正方形四条边相等、四个角都是直角，在邻边或其延长线上截取相等线段时，常能用“两边及其夹角分别相等（SAS）”证出全等三角形，得到相等线段和 $90^\\circ$ 夹角。"
        },
        {
          "name": "等腰三角形三线合一与垂直平分线的性质",
          "content": "等腰三角形底边上的高也是底边上的中线，所以高所在的直线垂直平分底边；线段垂直平分线上的点到这条线段两个端点的距离相等。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方。当直角三角形的三边都能用同一个未知数 $x$ 表示时，用勾股定理列方程求 $x$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "$AD=AB=BC=CD$，$\\angle D=\\angle ABC=\\angle BAD=\\angle C=90^\\circ$，且 $\\angle ABF=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              4,
              "$\\therefore BC=CD=5$"
            ]
          ]
        },
        {
          "q": "$BF=DE$",
          "m": "配合 $AD=AB$ 和直角，能证 $\\triangle ADE\\cong\\triangle ABF$（SAS）。",
          "at": [
            [
              1,
              "$DE=BF$（已知）"
            ],
            [
              4,
              "$BF=DE=x$"
            ]
          ]
        },
        {
          "q": "过点 $A$ 作 $EF$ 的垂线 $AG$ 交 $EF$ 于点 $H$",
          "m": "在等腰三角形 $AEF$ 中，$AH\\perp EF$ 说明 $AG$ 垂直平分 $EF$。",
          "at": [
            [
              2,
              "$\\because AE=AF$，$AH\\perp EF$"
            ]
          ]
        },
        {
          "q": "$BG=3$，$CG=2$",
          "m": "点 $G$ 在边 $BC$ 上，可得正方形边长为 $3+2=5$，还能在 $\\mathrm{Rt}\\triangle GCE$ 中用勾股定理求 $DE$。",
          "at": [
            [
              4,
              "$\\therefore BC=BG+CG=3+2=5$"
            ],
            [
              4,
              "$2^2+(5-x)^2=(3+x)^2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确的个数",
          "m": "逐一检验①②③④四个结论，最后数出有几个正确。"
        }
      ],
      "idea": "先证 $\\triangle ADE\\cong\\triangle ABF$，直接判定①和③，再用等腰三角形三线合一判定②；最后连接 $GE$，用垂直平分线性质得 $GE=GF$，在 $\\mathrm{Rt}\\triangle GCE$ 中列勾股方程求出 $DE$ 以检验④。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\cong\\triangle ABF$，判断结论①",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD=AB$，$\\angle D=\\angle ABC=\\angle BAD=\\angle C=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because$ 点 $F$ 在 $CB$ 的延长线上",
            "$\\therefore\\angle ABF=180^\\circ-\\angle ABC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\triangle ADE$（图中蓝色阴影）和 $\\triangle ABF$（图中蓝色阴影）中",
            "$AD=AB$，$\\angle D=\\angle ABF=90^\\circ$，$DE=BF$（已知）",
            "$\\therefore\\triangle ADE\\cong\\triangle ABF$（SAS）",
            "$\\therefore AE=AF$，$\\angle DAE=\\angle BAF$（全等三角形的对应边相等，对应角相等）",
            "$\\therefore$ 结论①正确"
          ],
          "why": "$AE$ 和 $AF$ 分别在 $\\triangle ADE$ 和 $\\triangle ABF$ 中，题目又给了 $BF=DE$，立刻想到证这两个直角三角形全等。"
        },
        {
          "title": "用三线合一判断结论②",
          "work": [
            "$\\because AE=AF$，$AH\\perp EF$（已知 $AG$ 垂直 $EF$ 于点 $H$）",
            "$\\therefore EH=FH$（等腰三角形底边上的高与底边上的中线重合）",
            "$\\therefore AG$ 垂直平分 $EF$（既垂直又经过中点）",
            "$\\therefore$ 结论②正确"
          ],
          "why": "刚证出 $AE=AF$，再配上已知的垂线 $AH\\perp EF$，正好满足等腰三角形三线合一。"
        },
        {
          "title": "证明 $\\angle EAF=90^\\circ$，判断结论③",
          "work": [
            "$\\because\\angle DAE=\\angle BAF$（第 1 步已证）",
            "$\\therefore\\angle EAF=\\angle BAF+\\angle BAE=\\angle DAE+\\angle BAE=\\angle BAD=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle AEF$ 中，$EF^2=AE^2+AF^2$（勾股定理）",
            "$\\because AE=AF$",
            "$\\therefore EF^2=AE^2+AE^2=2AE^2$",
            "$\\therefore$ 结论③正确"
          ],
          "why": "$EF^2=2AE^2$ 是等腰直角三角形的典型特征，只要把 $\\angle DAE$ 换成 $\\angle BAF$，就能凑出 $\\angle EAF=\\angle BAD=90^\\circ$。"
        },
        {
          "title": "连接 $GE$ 求 $DE$，判断结论④",
          "work": [
            "连接 $GE$（图中红色虚线）",
            "$\\because AG$ 垂直平分 $EF$（第 2 步已证），点 $G$ 在 $AG$ 上",
            "$\\therefore GE=GF$（线段垂直平分线上的点到这条线段两个端点的距离相等）",
            "$\\because$ 点 $G$ 在边 $BC$ 上，$BG=3$，$CG=2$",
            "$\\therefore BC=BG+CG=3+2=5$，$\\therefore BC=CD=5$",
            "设 $DE=x$，则 $BF=DE=x$，$CE=CD-DE=5-x$",
            "$GF=BG+BF=3+x$，$\\therefore GE=GF=3+x$",
            "在 $\\mathrm{Rt}\\triangle GCE$（图中绿色阴影）中，$\\angle C=90^\\circ$",
            "$CG^2+CE^2=GE^2$（勾股定理）",
            "$2^2+(5-x)^2=(3+x)^2$",
            "$4+25-10x+x^2=9+6x+x^2$（展开完全平方式）",
            "$29-10x=9+6x$（两边同时减去 $x^2$ 并合并）",
            "$29-9=6x+10x$（移项，移到等号另一边要变号）",
            "$16x=20$（合并同类项）",
            "$x=\\dfrac{20}{16}=1.25$（两边都除以 $16$）",
            "$\\because DE=1.25\\ne 1.5$，$\\therefore$ 结论④错误",
            "综上，正确的结论是①②③，共 $3$ 个"
          ],
          "why": "看到结论②“$AG$ 垂直平分 $EF$”和点 $G$ 在 $AG$ 上，就连接 $GE$ 把 $GF$ 转化成 $GE$，把未知数 $x$ 集中到 $\\mathrm{Rt}\\triangle GCE$ 里。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "综上，正确的结论是①②③，共 $3$ 个"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "只看出①正确，漏掉了由全等和三线合一推出的②③。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏判了②或③中的一个，实际上①②③三个结论都成立。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "①②③都成立，④中实际求得 $DE=1.25$，不是 $1.5$，所以正确的有 $3$ 个。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把④也判成了正确。解 $2^2+(5-x)^2=(3+x)^2$ 时，若把 $29-9$ 错算成 $24$，再除以 $16$ 就会误得 $1.5$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 336.77\"><polygon points=\"110.72,57.49 332.51,57.49 332.51,112.94\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"110.72,57.49 110.72,279.28 55.27,279.28\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"243.79,279.28 332.51,279.28 332.51,112.94\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"110.72,57.49 110.72,279.28 332.51,279.28 332.51,57.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.27\" y1=\"279.28\" x2=\"110.72\" y2=\"279.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"110.72\" y1=\"57.49\" x2=\"332.51\" y2=\"112.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"110.72\" y1=\"57.49\" x2=\"55.27\" y2=\"279.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"332.51\" y1=\"112.94\" x2=\"55.27\" y2=\"279.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"110.72\" y1=\"57.49\" x2=\"243.79\" y2=\"279.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"243.79\" y1=\"279.28\" x2=\"332.51\" y2=\"112.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"189.26,188.39 196.98,183.76 201.61,191.48\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"323.51,279.28 323.51,270.28 332.51,270.28\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"110.72\" cy=\"57.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"96.72\" y=\"51.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"332.51\" cy=\"57.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"338.51\" y=\"51.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"110.72\" cy=\"279.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.72\" y=\"297.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"332.51\" cy=\"279.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"338.51\" y=\"295.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"55.27\" cy=\"279.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.27\" y=\"295.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"243.79\" cy=\"279.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"239.79\" y=\"297.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"332.51\" cy=\"112.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"340.51\" y=\"116.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"193.89\" cy=\"196.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"202.89\" y=\"210.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
          "caption": "连接 $GE$，利用 $AG$ 垂直平分 $EF$ 得 $GE=GF$，再在 $\\mathrm{Rt}\\triangle GCE$ 中列勾股方程",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "全等三角形 $\\triangle ADE$ 与 $\\triangle ABF$（SAS）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "连接辅助线 $GE$，由垂直平分线性质得 $GE=GF$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle GCE$，用来列勾股方程求 $DE$"
            }
          ]
        }
      ],
      "check": "把 $DE=1.25$ 代回检验：$CE=5-1.25=3.75$，$CG=2$，$CG^2+CE^2=4+14.0625=18.0625$；而 $GF=3+1.25=4.25$，$GF^2=18.0625$，正好满足 $GE=GF$，正确。",
      "pitfalls": [
        "遇到多结论题容易凭感觉猜④也对，没有连接 $GE$ 列出勾股方程精确算出 $DE=1.25$，会错选 D。"
      ],
      "summary": "正方形中“截相等线段到邻边延长线”模型：先证一对直角三角形全等得等腰直角三角形，再结合垂直平分线连接端点，把边长转进右下角的直角三角形列勾股方程。"
    },
    "11": {
      "answer": "$3$，$-5$，$-4$",
      "knowledge": [
        {
          "name": "一元二次方程的一般形式",
          "content": "一元二次方程的一般形式是 $ax^2+bx+c=0$（$a\\ne 0$），其中 $a$ 是二次项系数，$b$ 是一次项系数，$c$ 是常数项。读出各项系数前，必须先把方程右边化为 $0$，且系数要连同前面的符号一起读。"
        }
      ],
      "keys": [
        {
          "q": "$3x^2-5x=4$",
          "m": "等号右边是 $4$ 不是 $0$，必须先把 $4$ 移到等号左边并变号。",
          "at": [
            [
              1,
              "$3x^2-5x-4=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "二次项系数",
          "m": "化为一般形式后，连同符号依次写出二次项系数、一次项系数和常数项。"
        }
      ],
      "idea": "先把常数 $4$ 移到等号左边化成一般形式，再按顺序连同符号写出三个系数。",
      "steps": [
        {
          "title": "化为一般形式并写出各项系数",
          "work": [
            "把 $4$ 移到等号左边，得 $3x^2-5x-4=0$",
            "对照一般形式 $ax^2+bx+c=0$",
            "二次项系数 $a=3$，一次项系数 $b=-5$，常数项 $c=-4$"
          ],
          "why": "只有在右边为 $0$ 的一般形式下，常数项的符号才是正确的。"
        }
      ],
      "end": [
        1,
        "二次项系数 $a=3$，一次项系数 $b=-5$，常数项 $c=-4$"
      ],
      "pitfalls": [
        "忘记把 $4$ 移到左边变号，把常数项错填成 $4$；或者漏掉一次项系数 $-5$ 前面的负号，错填成 $5$。"
      ],
      "summary": "找一元二次方程的系数：先移项让右边等于 $0$，再带着每项前面的符号读数。"
    },
    "12": {
      "answer": "96",
      "knowledge": [
        {
          "name": "菱形的面积公式",
          "content": "菱形的面积等于两条对角线长的乘积的一半，即 $S=\\dfrac{1}{2}AC\\cdot BD$。已知菱形两条对角线的长度求面积时直接用。"
        }
      ],
      "keys": [
        {
          "q": "菱形中国结",
          "m": "菱形面积等于两条对角线乘积的一半。",
          "at": [
            [
              1,
              "$S=\\dfrac{1}{2}\\times AC\\times BD$"
            ]
          ]
        },
        {
          "q": "$AC=12\\text{cm}$，$BD=16\\text{cm}$",
          "m": "题图中 $AC$ 和 $BD$ 正是两条对角线，直接代入公式计算。",
          "at": [
            [
              1,
              "$=\\dfrac{1}{2}\\times 12\\times 16$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "菱形的面积",
          "m": "算出数值即可，填空横线后面已经给出了单位 $\\text{cm}^2$。"
        }
      ],
      "idea": "直接套用“菱形面积等于对角线乘积的一半”计算。",
      "steps": [
        {
          "title": "代入菱形面积公式计算",
          "work": [
            "$S=\\dfrac{1}{2}\\times AC\\times BD$（菱形的面积等于两条对角线长乘积的一半）",
            "$=\\dfrac{1}{2}\\times 12\\times 16$（代入 $AC=12$，$BD=16$）",
            "$=6\\times 16=96$（$\\text{cm}^2$）"
          ],
          "why": "两条对角线把菱形分成四个直角三角形，合起来的面积就是两条对角线乘积的一半。"
        }
      ],
      "end": [
        1,
        "$=6\\times 16=96$"
      ],
      "pitfalls": [
        "忘记乘 $\\dfrac{1}{2}$，直接算成 $12\\times 16=192$。"
      ],
      "summary": "已知对角线互相垂直的四边形（如菱形、正方形）的两条对角线长，面积就等于两对角线乘积的一半。"
    },
    "13": {
      "answer": "-5",
      "knowledge": [
        {
          "name": "一元二次方程根与系数的关系",
          "content": "若一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$，且 $\\Delta\\ge 0$）的两个根是 $x_1$、$x_2$，则 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。求含 $x_1+x_2$ 与 $x_1x_2$ 的对称式的值时用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-3x-8=0$",
          "m": "方程中 $a=1$，$b=-3$，$c=-8$，先确认 $\\Delta>0$，再直接写出 $x_1+x_2$ 和 $x_1x_2$。",
          "at": [
            [
              1,
              "$a=1$，$b=-3$，$c=-8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x_1x_2+x_1+x_2=$",
          "m": "把 $x_1x_2$ 和 $x_1+x_2$ 的值整体代入相加。"
        }
      ],
      "idea": "先验证判别式大于 $0$，再用根与系数的关系写出 $x_1+x_2$ 和 $x_1x_2$，最后直接相加。",
      "steps": [
        {
          "title": "用根与系数的关系求两根之和与两根之积",
          "work": [
            "方程 $x^2-3x-8=0$ 中，$a=1$，$b=-3$，$c=-8$",
            "$\\Delta=(-3)^2-4\\times 1\\times(-8)=9+32=41>0$，方程有两个不相等的实数根",
            "$x_1+x_2=-\\dfrac{b}{a}=-\\dfrac{-3}{1}=3$（一元二次方程根与系数的关系）",
            "$x_1x_2=\\dfrac{c}{a}=\\dfrac{-8}{1}=-8$（一元二次方程根与系数的关系）"
          ],
          "why": "直接解方程会带根号，用根与系数的关系能直接算出两根之和与两根之积。"
        },
        {
          "title": "整体代入求值",
          "work": [
            "$x_1x_2+x_1+x_2=-8+3=-5$"
          ],
          "why": "把上一步算出的 $-8$ 和 $3$ 分别替换 $x_1x_2$ 和 $x_1+x_2$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x_1x_2+x_1+x_2=-8+3=-5$"
      ],
      "pitfalls": [
        "把 $x_1+x_2=-\\dfrac{b}{a}$ 前面的负号漏掉，错算成 $x_1+x_2=-3$，从而错填 $-11$。"
      ],
      "summary": "已知方程两根求含 $x_1+x_2$ 和 $x_1x_2$ 的式子：牢记 $x_1+x_2=-\\dfrac{b}{a}$ 带负号、$x_1x_2=\\dfrac{c}{a}$ 不带负号，整体代入计算。"
    },
    "14": {
      "answer": "56",
      "knowledge": [
        {
          "name": "折叠的性质",
          "content": "图形折叠前后的两部分全等，对应边相等，对应角相等。遇到折叠题，先把折过去重合的边和角都列出来。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知两条边求第三条边，或用未知数表示三边列方程时用。"
        }
      ],
      "keys": [
        {
          "q": "矩形纸片 $ABCD$",
          "m": "$\\angle B=90^\\circ$，对边相等，算出 $AB$ 后就能用 $2(AB+BC)$ 求周长。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              3,
              "矩形的对边相等，周长 $=2\\times(AB+BC)$"
            ]
          ]
        },
        {
          "q": "$BC=16$",
          "m": "$BC$ 被点 $E$ 分成 $BE$ 和 $EC$，减去 $BE$ 就得到 $EC$。",
          "at": [
            [
              1,
              "$\\therefore EC=BC-BE=16-6=10$"
            ]
          ]
        },
        {
          "q": "折叠纸片使边 $AB$ 与对角线 $AC$ 重合，点 $B$ 落在点 $F$ 处，折痕为 $AE$",
          "m": "折叠后 $\\triangle AFE$ 与 $\\triangle ABE$ 全等，所以 $BE=EF$，$AF=AB$，$\\angle AFE=\\angle B=90^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore BE=EF$，$AF=AB$，$\\angle AFE=\\angle B=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$EF=6$",
          "m": "既给出 $BE=6$，又给出 $\\mathrm{Rt}\\triangle EFC$ 的一条直角边 $EF=6$。",
          "at": [
            [
              1,
              "$\\because EF=6$"
            ],
            [
              2,
              "$CF=\\sqrt{EC^2-EF^2}=\\sqrt{10^2-6^2}=\\sqrt{64}=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "矩形纸片 $ABCD$ 的周长",
          "m": "先设 $AB=x$ 求出 $AB$，再算周长 $2(AB+BC)$。"
        }
      ],
      "idea": "先用折叠性质得 $BE=EF=6$，算出 $EC=10$；再在 $\\mathrm{Rt}\\triangle EFC$ 中用勾股定理求 $CF=8$；最后设 $AB=x$，在 $\\mathrm{Rt}\\triangle ABC$ 中用勾股定理求出 $AB$ 并算周长。",
      "steps": [
        {
          "title": "由折叠性质写出等量关系，求出 $EC$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle B=90^\\circ$（矩形的四个角都是直角）",
            "$\\because$ 沿 $AE$ 折叠使边 $AB$ 与 $AC$ 重合，点 $B$ 落在点 $F$ 处",
            "$\\therefore BE=EF$，$AF=AB$，$\\angle AFE=\\angle B=90^\\circ$（折叠前后对应边相等，对应角相等）",
            "$\\because EF=6$，$\\therefore BE=6$",
            "$\\therefore EC=BC-BE=16-6=10$（代入 $BC=16$，$BE=6$）"
          ],
          "why": "把折叠藏起来的相等线段和直角写出来，才能发现 $\\triangle EFC$ 是已知两边的直角三角形。"
        },
        {
          "title": "在 $\\mathrm{Rt}\\triangle EFC$ 中求 $CF$",
          "work": [
            "$\\because$ 点 $F$ 在对角线 $AC$ 上，$\\angle AFE=90^\\circ$",
            "$\\therefore\\angle EFC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\mathrm{Rt}\\triangle EFC$ 中，$CF=\\sqrt{EC^2-EF^2}=\\sqrt{10^2-6^2}=\\sqrt{64}=8$（勾股定理）"
          ],
          "why": "算出 $CF=8$ 后，对角线 $AC=AF+CF$ 就能用 $AB$ 表示出来。"
        },
        {
          "title": "在 $\\mathrm{Rt}\\triangle ABC$ 中求 $AB$ 并算周长",
          "work": [
            "设 $AB=x$，则 $AF=AB=x$，$AC=AF+CF=x+8$",
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle B=90^\\circ$",
            "$AB^2+BC^2=AC^2$（勾股定理）",
            "$x^2+16^2=(x+8)^2$",
            "$x^2+256=x^2+16x+64$（展开完全平方式）",
            "$16x=256-64=192$（两边同时减去 $x^2$ 并移项）",
            "$x=12$（两边都除以 $16$），即 $AB=12$",
            "矩形的对边相等，周长 $=2\\times(AB+BC)$",
            "$\\therefore$ 矩形纸片 $ABCD$ 的周长为 $2\\times(12+16)=56$"
          ],
          "why": "在 $\\mathrm{Rt}\\triangle ABC$ 中，三条边分别是 $x$、$16$、$x+8$，列勾股方程刚好能把 $x^2$ 消掉，求出 $AB$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 矩形纸片 $ABCD$ 的周长为 $2\\times(12+16)=56$"
      ],
      "check": "代入 $AB=12$ 验：$AC=\\sqrt{12^2+16^2}=\\sqrt{144+256}=20$，减去 $AF=AB=12$ 得 $CF=8$，与 $\\mathrm{Rt}\\triangle EFC$ 算出的 $CF=8$ 完全一致。",
      "pitfalls": [
        "算出 $AB=12$ 后直接把 $12$ 当成答案，忘记题目求的是矩形的周长 $2(AB+BC)$。",
        "漏乘 $2$，只算 $AB+BC=12+16=28$。"
      ],
      "summary": "矩形折叠求边长或周长：先用折叠找直角和等边，在小直角三角形里算出一段边，再设未知数在大直角三角形里列勾股方程。"
    },
    "15": {
      "answer": "$\\sqrt{17}$",
      "knowledge": [
        {
          "name": "平行四边形的判定与性质",
          "content": "一组对边平行且相等的四边形是平行四边形；平行四边形的对边相等。要把分散的两条动线段平移到同一个动点处时，常构造平行四边形。"
        },
        {
          "name": "轴对称求线段和最小值（将军饮马模型）",
          "content": "两个定点在一条直线的同一侧，动点在这条直线上运动时，作其中一个定点关于这条直线的对称点，利用垂直平分线性质把折线转化成两定点之间的线段，由“两点之间线段最短”求最小值。"
        },
        {
          "name": "菱形的对角线性质与勾股定理",
          "content": "菱形的对角线互相垂直平分，把菱形分成四个全等的直角三角形，已知边长和一条对角线长，可用勾股定理求出另一条对角线的一半。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "四条边都等于 $3$，$BC\\parallel AD$ 且 $BC=AD$，对角线 $AC\\perp BD$ 且互相平分。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ],
            [
              2,
              "$\\because$ 菱形的对角线互相垂直平分"
            ]
          ]
        },
        {
          "q": "$AD=3$，$BD=2$",
          "m": "菱形边长为 $3$，半对角线 $OD=OB=1$，用勾股定理可求 $OC=2\\sqrt{2}$。",
          "at": [
            [
              4,
              "$\\therefore CD=AD=3$，$OD=OB=\\dfrac{1}{2}BD=1$"
            ]
          ]
        },
        {
          "q": "$E$ 为线段 $AC$ 上的动点",
          "m": "点 $E$ 在线段 $AC$ 上移动时，点 $F$ 沿着与 $AC$ 平行的直线移动。",
          "at": [
            [
              2,
              "$\\therefore DF\\parallel AC$"
            ]
          ]
        },
        {
          "q": "四边形 $DAEF$ 为平行四边形",
          "m": "$EF\\parallel AD$ 且 $EF=AD$，与 $BC$ 凑成平行四边形 $BCFE$ 从而把 $BE$ 换成 $CF$；同时 $DF\\parallel AE$（即 $DF\\parallel AC$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $DAEF$ 是平行四边形"
            ],
            [
              2,
              "$\\because$ 四边形 $DAEF$ 是平行四边形"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BE+BF$ 的最小值",
          "m": "先把 $BE$ 换成 $CF$，再作点 $B$ 关于直线 $DF$ 的对称点 $B'$，把 $CF+BF$ 拉直为 $B'C$。"
        }
      ],
      "idea": "先证四边形 $BCFE$ 是平行四边形，把 $BE+BF$ 转化成共端点 $F$ 的折线 $CF+BF$；再说明点 $F$ 在过点 $D$ 且垂直于 $BD$ 的直线上运动；最后延长 $BD$ 到对称点 $B'$，把 $CF+BF$ 拉直成 $B'C$，在 $\\mathrm{Rt}\\triangle B'OC$ 中用勾股定理求出 $B'C$。",
      "steps": [
        {
          "title": "连接 $CF$，证明 $BE=CF$",
          "work": [
            "连接 $CF$（图中绿色虚线）",
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore BC\\parallel AD$，$BC=AD$（菱形的对边平行且四条边相等）",
            "$\\because$ 四边形 $DAEF$ 是平行四边形",
            "$\\therefore EF\\parallel AD$，$EF=AD$（平行四边形的对边平行且相等）",
            "$\\therefore BC\\parallel EF$，$BC=EF$（平行于同一条直线的两条直线互相平行，等量代换）",
            "$\\therefore$ 四边形 $BCFE$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）",
            "$\\therefore BE=CF$（平行四边形的对边相等）",
            "$\\therefore BE+BF=CF+BF$"
          ],
          "why": "$BE$ 和 $BF$ 的动点分别是 $E$ 和 $F$，有两个动点不好直接求最值；把 $BE$ 换成 $CF$ 后，两条线段就都连在同一个动点 $F$ 上了。"
        },
        {
          "title": "确定动点 $F$ 所在的直线",
          "work": [
            "设对角线 $AC$ 与 $BD$ 相交于点 $O$",
            "$\\because$ 菱形的对角线互相垂直平分",
            "$\\therefore AC\\perp BD$，即 $\\angle BOC=90^\\circ$",
            "$\\because$ 四边形 $DAEF$ 是平行四边形",
            "$\\therefore DF\\parallel AE$，点 $E$ 在线段 $AC$ 上，$\\therefore DF\\parallel AC$",
            "$\\therefore\\angle BDF=\\angle BOC=90^\\circ$（两直线平行，同位角相等）",
            "$\\therefore$ 直线 $DF\\perp BD$ 于点 $D$，动点 $F$ 在过点 $D$ 且垂直于 $BD$ 的直线上运动"
          ],
          "why": "要先弄清动点 $F$ 在哪条定直线上走，才能以这条定直线为对称轴作对称点。"
        },
        {
          "title": "作对称点 $B'$，将 $CF+BF$ 拉直为 $B'C$",
          "work": [
            "延长 $BD$ 到点 $B'$，使 $DB'=BD=2$，连接 $B'F$（图中蓝色虚线）和 $B'C$（图中红色虚线）",
            "$\\because$ 直线 $DF\\perp BB'$ 于点 $D$，且 $DB'=BD$",
            "$\\therefore$ 直线 $DF$ 是线段 $BB'$ 的垂直平分线",
            "$\\therefore BF=B'F$（线段垂直平分线上的点到这条线段两个端点的距离相等）",
            "$\\therefore BE+BF=CF+BF=CF+B'F\\ge B'C$（两点之间线段最短）",
            "当点 $B'$、$F$、$C$ 三点共线时，$CF+B'F$ 取得最小值 $B'C$"
          ],
          "why": "定点 $B$ 和 $C$ 在直线 $DF$ 的同一侧，把点 $B$ 翻折到直线 $DF$ 另一侧的 $B'$ 处，折线 $CF+B'F$ 就可以直接拉直。"
        },
        {
          "title": "在 $\\mathrm{Rt}\\triangle B'OC$ 中用勾股定理求 $B'C$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形，$AD=3$，$BD=2$",
            "$\\therefore CD=AD=3$，$OD=OB=\\dfrac{1}{2}BD=1$（菱形的四条边相等，对角线互相平分）",
            "在 $\\mathrm{Rt}\\triangle COD$ 中，$\\angle COD=90^\\circ$",
            "$OC=\\sqrt{CD^2-OD^2}=\\sqrt{3^2-1^2}=\\sqrt{8}=2\\sqrt{2}$（勾股定理）",
            "$OB'=OD+DB'=1+2=3$",
            "在 $\\mathrm{Rt}\\triangle B'OC$（图中橙色阴影）中，$\\angle B'OC=90^\\circ$",
            "$B'C=\\sqrt{OB'^2+OC^2}=\\sqrt{3^2+(2\\sqrt{2})^2}=\\sqrt{9+8}=\\sqrt{17}$（勾股定理）",
            "$\\therefore BE+BF$ 的最小值为 $\\sqrt{17}$"
          ],
          "why": "$B'$ 在 $BD$ 的延长线上，$OC\\perp BB'$，所以 $\\triangle B'OC$ 刚好是直角三角形，直接用勾股定理求斜边 $B'C$。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "$\\therefore BE+BF$ 的最小值为 $\\sqrt{17}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 318.18\"><polygon points=\"210,49.42 210,213.92 365.1,213.92\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"54.9,213.92 210,268.76 365.1,213.92 210,159.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.9\" y1=\"213.92\" x2=\"365.1\" y2=\"213.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"268.76\" x2=\"210\" y2=\"159.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"159.09\" x2=\"274.62\" y2=\"159.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.52\" y1=\"213.92\" x2=\"274.62\" y2=\"159.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"268.76\" x2=\"119.52\" y2=\"213.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"268.76\" x2=\"274.62\" y2=\"159.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.1\" y1=\"213.92\" x2=\"274.62\" y2=\"159.09\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"159.09\" x2=\"210\" y2=\"49.42\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"49.42\" x2=\"274.62\" y2=\"159.09\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"49.42\" x2=\"365.1\" y2=\"213.92\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"210,150.09 219,150.09 219,159.09\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"210,204.92 219,204.92 219,213.92\" stroke=\"#f59e0b\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"54.9\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.9\" y=\"218.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"365.1\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"373.1\" y=\"218.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"210\" cy=\"268.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205\" y=\"286.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"159.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"194\" y=\"153.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"210\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"195\" y=\"229.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"119.52\" cy=\"213.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.52\" y=\"229.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"274.62\" cy=\"159.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"281.62\" y=\"155.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"210\" cy=\"49.42\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"218\" y=\"45.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B'</text></svg>",
          "caption": "连接 $CF$ 将 $BE$ 转化为 $CF$，再作点 $B$ 关于直线 $DF$ 的对称点 $B'$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "连接 $CF$，由平行四边形 $BCFE$ 得 $BE=CF$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "延长 $BD$ 到 $B'$ 使 $DB'=BD$，连接 $B'F$，得 $BF=B'F$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "连接 $B'C$，即 $BE+BF$ 的最小值线段"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle B'OC$，用勾股定理求 $B'C$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把 $OB'$ 误算成 $BD+DB'=4$，忘记原点 $O$ 在 $BD$ 的中点，从点 $O$ 到点 $B'$ 是 $OD+DB'=1+2=3$。",
        "没有先通过平行四边形 $BCFE$ 把双动点问题变成单动点 $F$ 的折线和，直接硬算会无从下手。"
      ],
      "summary": "双动点线段和求最小值：先用平行四边形平移一条线段，把两个动点合并成同一个动点，再用轴对称（将军饮马）把折线拉直，最后放进直角三角形用勾股定理计算。",
      "check": "验算最值点能否取到：设 $B'C$ 交直线 $DF$ 于点 $F_0$，则 $\\triangle B'OC$ 被直线 $DF$ 分成 $\\triangle B'DF_0$ 和直角梯形 $ODF_0C$。$\\triangle B'OC$ 的面积 $=\\dfrac{1}{2}\\times 3\\times 2\\sqrt{2}=3\\sqrt{2}$，两块面积之和 $=\\dfrac{1}{2}\\times 2\\times DF_0+\\dfrac{1}{2}(DF_0+2\\sqrt{2})\\times 1=\\dfrac{3}{2}DF_0+\\sqrt{2}$，解得 $DF_0=\\dfrac{4\\sqrt{2}}{3}$。平行四边形 $DAEF$ 中 $AE=DF$，此时 $AE=\\dfrac{4\\sqrt{2}}{3}<AC=4\\sqrt{2}$，点 $E$ 落在线段 $AC$ 上，等号能取到。"
    },
    "16": {
      "answer": "（1）$x_1=\\dfrac{-1+\\sqrt{7}}{3}$，$x_2=\\dfrac{-1-\\sqrt{7}}{3}$；（2）$x_1=\\sqrt{5}+\\sqrt{3}$，$x_2=\\sqrt{5}-\\sqrt{3}$",
      "knowledge": [
        {
          "name": "公式法解一元二次方程",
          "content": "先把方程化为一般形式 $ax^2+bx+c=0$（$a\\ne 0$），算出 $\\Delta=b^2-4ac$；当 $\\Delta\\ge 0$ 时，代入求根公式 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ 并化简。"
        },
        {
          "name": "配方法解一元二次方程",
          "content": "当二次项系数为 $1$ 时，把常数项移到等号右边，方程两边同时加上一次项系数一半的平方，把左边写成完全平方式 $(x+p)^2=q$，再直接开平方求解。"
        }
      ],
      "keys": [
        {
          "q": "$(3x-1)(x+1)=1$；（公式法）",
          "m": "题目指定用公式法：先展开移项化成一般形式，再算 $\\Delta$ 代入求根公式。",
          "at": [
            [
              1,
              "$(3x-1)(x+1)=1$"
            ],
            [
              2,
              "代入求根公式"
            ]
          ]
        },
        {
          "q": "$x^2-2\\sqrt{5}x+2=0$．（配方法）",
          "m": "题目指定用配方法：一次项系数是 $-2\\sqrt{5}$，一半是 $-\\sqrt{5}$，两边同加 $(\\sqrt{5})^2=5$。",
          "at": [
            [
              3,
              "$x^2-2\\sqrt{5}x+5=-2+5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解方程",
          "m": "严格按每小题要求的方法写出变形过程，并把结果化到最简。"
        }
      ],
      "idea": "第（1）问先展开移项化成一般形式再用求根公式；第（2）问把常数项 $2$ 移到右边，两边同加 $5$ 配方后直接开平方。",
      "steps": [
        {
          "title": "（1）化为一般形式，计算判别式",
          "work": [
            "$(3x-1)(x+1)=1$",
            "$3x^2+3x-x-1=1$（展开左边括号）",
            "$3x^2+2x-1=1$（合并同类项）",
            "$3x^2+2x-2=0$（把右边的 $1$ 移到左边变号）",
            "在方程 $3x^2+2x-2=0$ 中，$a=3$，$b=2$，$c=-2$",
            "$\\Delta=b^2-4ac=2^2-4\\times 3\\times(-2)=4+24=28>0$"
          ],
          "why": "用求根公式前必须先化成右边为 $0$ 的一般形式，才能准确读出 $a$、$b$、$c$。"
        },
        {
          "title": "（1）代入求根公式并化简",
          "work": [
            "代入求根公式 $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$",
            "$x=\\dfrac{-2\\pm\\sqrt{28}}{2\\times 3}$",
            "$x=\\dfrac{-2\\pm 2\\sqrt{7}}{6}$（化简 $\\sqrt{28}=\\sqrt{4\\times 7}=2\\sqrt{7}$）",
            "$x=\\dfrac{-1\\pm\\sqrt{7}}{3}$（分子、分母同除以 $2$）",
            "$\\therefore x_1=\\dfrac{-1+\\sqrt{7}}{3}$，$x_2=\\dfrac{-1-\\sqrt{7}}{3}$"
          ],
          "why": "化简最简二次根式后，分子两项与分母都有公因数 $2$，必须约分到最简。"
        },
        {
          "title": "（2）移项并配方",
          "work": [
            "$x^2-2\\sqrt{5}x+2=0$",
            "$x^2-2\\sqrt{5}x=-2$（移项，把常数项 $2$ 移到右边）",
            "$x^2-2\\sqrt{5}x+5=-2+5$（一次项系数 $-2\\sqrt{5}$ 的一半是 $-\\sqrt{5}$，两边同加 $(-\\sqrt{5})^2=5$）",
            "$(x-\\sqrt{5})^2=3$（左边写成完全平方式，右边合并）"
          ],
          "why": "二次项系数已经是 $1$，两边补上一次项系数一半的平方就能凑成完全平方式。"
        },
        {
          "title": "（2）直接开平方求解",
          "work": [
            "$x-\\sqrt{5}=\\pm\\sqrt{3}$（两边直接开平方）",
            "$x=\\sqrt{5}\\pm\\sqrt{3}$（移项）",
            "$\\therefore x_1=\\sqrt{5}+\\sqrt{3}$，$x_2=\\sqrt{5}-\\sqrt{3}$"
          ],
          "why": "右边 $3>0$，开平方得到正负两个平方根，不要漏掉负号。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore x_1=\\sqrt{5}+\\sqrt{3}$，$x_2=\\sqrt{5}-\\sqrt{3}$"
      ],
      "check": "用根与系数的关系验一遍：（1）中 $x_1+x_2=-\\dfrac{2}{3}=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{(-1)^2-(\\sqrt{7})^2}{9}=-\\dfrac{6}{9}=-\\dfrac{2}{3}=\\dfrac{c}{a}$；（2）中 $x_1+x_2=2\\sqrt{5}$，$x_1x_2=(\\sqrt{5})^2-(\\sqrt{3})^2=5-3=2$，两问都正确。",
      "pitfalls": [
        "第（1）问约分时只约 $-2$ 不约 $2\\sqrt{7}$，写成 $\\dfrac{-1\\pm 2\\sqrt{7}}{3}$。",
        "第（2）问配方时左边加了 $5$，右边忘记加 $5$，会错写成 $(x-\\sqrt{5})^2=-2$ 而误以为无解。"
      ],
      "summary": "按指定方法解一元二次方程：公式法先化一般式再算 $\\Delta$ 与约分；配方法先移常数项，再两边同加一次项系数一半的平方。"
    },
    "17": {
      "answer": "（1）证明见步骤（$\\Delta=m^2+16>0$）；（2）$m=3$，方程的另一个根为 $-2$",
      "knowledge": [
        {
          "name": "判别式与非负数的性质",
          "content": "任何实数的平方都大于或等于 $0$（$m^2\\ge 0$），所以 $m^2$ 加上一个正数一定大于 $0$。证明“不论参数取何值方程总有两个不相等的实数根”时，就把 $\\Delta$ 化成“完全平方式 $+$ 正数”的形式。"
        },
        {
          "name": "方程的根的意义",
          "content": "已知一元二次方程的一个根，把这个根代入方程可求出未知参数，再把参数代回方程就能解出另一个根。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+(m-4)x-2m=0$",
          "m": "方程的三个系数是 $a=1$，$b=m-4$，$c=-2m$，注意 $c$ 前面有负号。",
          "at": [
            [
              1,
              "$a=1$，$b=m-4$，$c=-2m$"
            ],
            [
              2,
              "$x^2+(m-4)x-2m=0$"
            ]
          ]
        },
        {
          "q": "该方程的一个根为 $3$",
          "m": "把 $x=3$ 代入原方程，就能解出 $m$。",
          "at": [
            [
              2,
              "把 $x=3$ 代入"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不论 $m$ 为何值，该方程总有两个不相等的实数根",
          "m": "计算判别式 $\\Delta$ 并说明 $\\Delta$ 恒大于 $0$。"
        },
        {
          "goal": true,
          "q": "求 $m$ 的值和方程的另一个根",
          "m": "先求 $m$，再求方程的另一个根，两样都要回答。"
        }
      ],
      "idea": "第（1）问展开判别式 $\\Delta$，发现 $-8m$ 与 $+8m$ 恰好抵消得到 $m^2+16>0$；第（2）问代入 $x=3$ 求出 $m=3$，再代回方程因式分解求另一个根。",
      "steps": [
        {
          "title": "（1）计算判别式并判断符号",
          "work": [
            "方程 $x^2+(m-4)x-2m=0$ 中，$a=1$，$b=m-4$，$c=-2m$",
            "$\\Delta=b^2-4ac=(m-4)^2-4\\times 1\\times(-2m)$",
            "$=m^2-8m+16+8m$（展开 $(m-4)^2$ 并算乘法）",
            "$=m^2+16$（$-8m$ 与 $+8m$ 合并为 $0$）",
            "$\\because$ 不论 $m$ 为何实数，都有 $m^2\\ge 0$",
            "$\\therefore\\Delta=m^2+16\\ge 16>0$",
            "$\\therefore$ 不论 $m$ 为何值，该方程总有两个不相等的实数根"
          ],
          "why": "要证明总有两个不相等的实数根，就是证明 $\\Delta>0$ 对一切实数 $m$ 都成立。"
        },
        {
          "title": "（2）代入 $x=3$ 求 $m$",
          "work": [
            "把 $x=3$ 代入方程 $x^2+(m-4)x-2m=0$",
            "$3^2+3(m-4)-2m=0$",
            "$9+3m-12-2m=0$（去括号）",
            "$m-3=0$（合并同类项）",
            "$m=3$（移项）"
          ],
          "why": "方程的根一定使方程成立，把 $x=3$ 代入后只剩未知数 $m$。"
        },
        {
          "title": "（2）代回 $m=3$ 求另一个根",
          "work": [
            "把 $m=3$ 代入原方程，得 $x^2+(3-4)x-2\\times 3=0$",
            "即 $x^2-x-6=0$",
            "$(x-3)(x+2)=0$（十字相乘法因式分解）",
            "$x_1=3$，$x_2=-2$",
            "$\\therefore m=3$，方程的另一个根为 $-2$"
          ],
          "why": "已知其中一个根是 $3$，因式分解一定有因式 $(x-3)$，立刻就能分解出 $(x+2)$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore m=3$，方程的另一个根为 $-2$"
      ],
      "check": "用根与系数的关系验第（2）问：$m=3$ 时，两根之积应为 $\\dfrac{c}{a}=-2m=-6$，由 $3\\times(-2)=-6$ 符合；两根之和应为 $-\\dfrac{b}{a}=-(m-4)=1$，由 $3+(-2)=1$ 也符合。",
      "pitfalls": [
        "第（1）问展开 $(m-4)^2$ 时漏写中间项 $-8m$，或者忘记 $-4\\times(-2m)$ 是 $+8m$，导致化简不出 $m^2+16$。",
        "第（2）问求出 $m=3$ 后忘记继续求方程的另一个根。"
      ],
      "summary": "含参一元二次方程证明“恒有两不等实根”，就把 $\\Delta$ 化简成“平方项 $+$ 正数”；已知一根求参数和另一根，先代入求参数，再因式分解或用根与系数的关系求另一根。"
    },
    "18": {
      "answer": "（1）证明见步骤；（2）$CD=5$",
      "knowledge": [
        {
          "name": "直角三角形斜边上的中线性质",
          "content": "直角三角形斜边上的中线等于斜边的一半。在直角三角形中看到斜边中点时，就能得到三条相等线段：$AD=BD=CD=\\dfrac{1}{2}AB$。"
        },
        {
          "name": "等腰三角形三线合一与三角形中位线定理",
          "content": "等腰三角形底边上的高与底边上的中线重合；连接三角形两边中点的线段叫做三角形的中位线，三角形的中位线平行于第三边，并且等于第三边的一半。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB=90^\\circ$",
          "m": "$\\triangle ABC$ 是直角三角形，斜边是 $AB$，可用斜边中线性质和勾股定理。",
          "at": [
            [
              1,
              "$\\because\\angle ACB=90^\\circ$"
            ],
            [
              3,
              "$\\because\\angle ACB=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$D$ 是 $AB$ 的中点",
          "m": "$CD$ 是斜边上的中线，所以 $CD=BD=\\dfrac{1}{2}AB$；同时 $D$ 是中位线的一个端点。",
          "at": [
            [
              1,
              "$D$ 是斜边 $AB$ 的中点"
            ],
            [
              2,
              "$\\because D$ 是 $AB$ 的中点，$E$ 是 $BC$ 的中点"
            ]
          ]
        },
        {
          "q": "$DE\\perp BC$ 于点 $E$",
          "m": "在等腰三角形 $BCD$ 中，底边上的高 $DE$ 也是中线，推出 $E$ 是 $BC$ 的中点。",
          "at": [
            [
              1,
              "$\\because CD=BD$，$DE\\perp BC$"
            ]
          ]
        },
        {
          "q": "$AC=8$，$BC=6$",
          "m": "两条直角边已知，用勾股定理先算斜边 $AB$，再取一半得 $CD$。",
          "at": [
            [
              3,
              "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{8^2+6^2}=10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DE=\\frac{1}{2}AC$",
          "m": "证明 $DE$ 是 $\\triangle ABC$ 的中位线即可。"
        },
        {
          "goal": true,
          "q": "求 $CD$ 的长",
          "m": "用 $CD=\\dfrac{1}{2}AB$ 算出结果。"
        }
      ],
      "idea": "第（1）问先由斜边上的中线得 $CD=BD$，再用等腰三角形三线合一证明 $E$ 是 $BC$ 的中点，从而得到 $DE$ 是 $\\triangle ABC$ 的中位线；第（2）问用勾股定理求出斜边 $AB$，取一半就是 $CD$。",
      "steps": [
        {
          "title": "（1）证明 $E$ 是 $BC$ 的中点",
          "work": [
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\because\\angle ACB=90^\\circ$，$D$ 是斜边 $AB$ 的中点",
            "$\\therefore CD=BD=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半）",
            "$\\because CD=BD$，$DE\\perp BC$",
            "$\\therefore E$ 是 $BC$ 的中点（等腰三角形底边上的高与底边上的中线重合）"
          ],
          "why": "要证明 $DE$ 是中位线，已经知道 $D$ 是 $AB$ 的中点，只需再证出 $E$ 是 $BC$ 的中点；题目专门让我们连接了 $CD$，正好提示用等腰三角形 $BCD$。"
        },
        {
          "title": "（1）用中位线定理证明 $DE=\\dfrac{1}{2}AC$",
          "work": [
            "$\\because D$ 是 $AB$ 的中点，$E$ 是 $BC$ 的中点",
            "$\\therefore DE$ 是 $\\triangle ABC$ 的中位线（三角形中位线的定义）",
            "$\\therefore DE=\\dfrac{1}{2}AC$（三角形的中位线等于第三边的一半）"
          ],
          "why": "$D$、$E$ 分别是 $AB$、$BC$ 两边的中点，直接套用三角形中位线定理就得到结论。"
        },
        {
          "title": "（2）求 $CD$ 的长",
          "work": [
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\because\\angle ACB=90^\\circ$，$AC=8$，$BC=6$",
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{8^2+6^2}=10$（勾股定理）",
            "$\\therefore CD=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 10=5$（由第 1 步 $CD=\\dfrac{1}{2}AB$）"
          ],
          "why": "第（1）问已经证出 $CD=\\dfrac{1}{2}AB$，只要先用勾股定理算出斜边 $AB$，除以 $2$ 就得 $CD$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore CD=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 10=5$"
      ],
      "check": "检验第（2）问：在 $\\mathrm{Rt}\\triangle CDE$ 中，$DE=\\dfrac{1}{2}AC=4$，$CE=\\dfrac{1}{2}BC=3$，所以 $CD=\\sqrt{DE^2+CE^2}=\\sqrt{4^2+3^2}=5$，与用斜边中线算出的结果一致。",
      "pitfalls": [
        "第（1）问直接由 $DE\\parallel AC$ 和 $D$ 是 $AB$ 中点就跳步写“$E$ 是 $BC$ 中点”，没有说明理由；通过 $CD=BD$ 和等腰三角形三线合一来证，步步有据，不会扣分。"
      ],
      "summary": "直角三角形中出现斜边中点：先标出 $AD=BD=CD=\\dfrac{1}{2}AB$，再结合垂线和等腰三角形三线合一找另一边的中点。"
    },
    "19": {
      "answer": "$x_1=\\sqrt{3}$，$x_2=-\\sqrt{3}$",
      "knowledge": [
        {
          "name": "换元法解双二次方程",
          "content": "形如 $ax^4+bx^2+c=0$ 的方程，因为 $x^4=(x^2)^2$，可设 $x^2=y$，把四次方程降次成一元二次方程 $ay^2+by+c=0$。解出 $y$ 后必须代回 $x^2=y$，并舍去使 $x^2<0$ 的负数解。"
        }
      ],
      "keys": [
        {
          "q": "视为一个整体",
          "m": "仿照阅读材料的换元思路，把 $x^2$ 看作一个整体，设 $x^2=y$。",
          "at": [
            [
              1,
              "设 $x^2=y$"
            ]
          ]
        },
        {
          "q": "$x^4-x^2-6=0$",
          "m": "把 $x^4$ 写成 $(x^2)^2$，代换后化成 $y^2-y-6=0$。",
          "at": [
            [
              1,
              "原方程可化为 $y^2-y-6=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "根据以上材料解方程",
          "m": "先求 $y$，再代回求 $x$，注意检验 $x^2\\ge 0$。"
        }
      ],
      "idea": "设 $x^2=y$ 将四次方程化成关于 $y$ 的一元二次方程，解出两个 $y$ 值后分别代回 $x^2=y$，舍去负值即可。",
      "steps": [
        {
          "title": "换元降次，解关于 $y$ 的方程",
          "work": [
            "设 $x^2=y$，则 $x^4=(x^2)^2=y^2$",
            "原方程可化为 $y^2-y-6=0$",
            "$(y-3)(y+2)=0$（十字相乘法因式分解）",
            "$y_1=3$，$y_2=-2$"
          ],
          "why": "方程里只含 $x^4$ 和 $x^2$，把 $x^2$ 换成 $y$，次数就从四次降成二次。"
        },
        {
          "title": "代回 $x^2=y$ 求 $x$ 并检验",
          "work": [
            "当 $y=3$ 时，$x^2=3$，$\\therefore x=\\pm\\sqrt{3}$",
            "当 $y=-2$ 时，$x^2=-2$",
            "$\\because$ 任何实数的平方都大于或等于 $0$（$x^2\\ge 0$）",
            "$\\therefore x^2=-2$ 没有实数根，舍去",
            "$\\therefore$ 原方程的根为 $x_1=\\sqrt{3}$，$x_2=-\\sqrt{3}$"
          ],
          "why": "求出 $y$ 还不是最终答案，必须代回 $x^2=y$ 求 $x$，同时注意 $x^2$ 不可能等于负数。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 原方程的根为 $x_1=\\sqrt{3}$，$x_2=-\\sqrt{3}$"
      ],
      "check": "把 $x=\\sqrt{3}$ 和 $x=-\\sqrt{3}$ 分别代入原方程：$(\\pm\\sqrt{3})^4-(\\pm\\sqrt{3})^2-6=9-3-6=0$，成立。",
      "pitfalls": [
        "算出 $y_1=3$，$y_2=-2$ 就停笔，忘记代回求 $x$。",
        "没有检查 $x^2\\ge 0$，乱对 $x^2=-2$ 开平方。"
      ],
      "summary": "用换元法解高次方程分三步：设整体降次、解新方程、代回求原未知数并舍去不合非负性的解。"
    },
    "20": {
      "answer": "（1）证明见步骤；（2）① 或 ③（填一个即可）",
      "knowledge": [
        {
          "name": "矩形的判定定理",
          "content": "有三个角是直角的四边形是矩形。证明四个内角平分线围成的四边形是矩形时，常用“平行线同旁内角互补 $\\to$ 半角之和为 $90^\\circ$ $\\to$ 三角形内角和得直角”的路线。"
        },
        {
          "name": "正方形与矩形的判定",
          "content": "有一组邻边相等的矩形是正方形；有一个角是直角的平行四边形是矩形，对角线相等的平行四边形也是矩形。"
        }
      ],
      "keys": [
        {
          "q": "▱$ABCD$",
          "m": "对边平行，相邻两个内角互补（和为 $180^\\circ$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              4,
              "当 ▱$ABCD$ 是矩形（邻边 $AB\\ne BC$）时"
            ]
          ]
        },
        {
          "q": "四个内角的平分线分别相交于点 $E$，$F$，$G$，$H$",
          "m": "相邻两个内角的平分线把互补两角各分一半，两个半角之和是 $90^\\circ$，所以平分线互相垂直。",
          "at": [
            [
              1,
              "$\\because AF$ 平分 $\\angle DAB$，$BH$ 平分 $\\angle ABC$"
            ],
            [
              2,
              "$\\because BH$ 平分 $\\angle ABC$，$CH$ 平分 $\\angle BCD$"
            ],
            [
              3,
              "$\\because DF$ 平分 $\\angle ADC$，$CH$ 平分 $\\angle BCD$"
            ]
          ]
        },
        {
          "q": "① $AB\\perp BC$；② $AB=BC$；③ ▱$ABCD$ 对角线相等",
          "m": "逐个分析条件使 ▱$ABCD$ 变成什么图形，再看矩形 $EFGH$ 的邻边是否相等。",
          "at": [
            [
              4,
              "条件① $AB\\perp BC$ 和条件③“▱$ABCD$ 对角线相等”"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：四边形 $EFGH$ 是矩形",
          "m": "证出四边形 $EFGH$ 有三个内角都是 $90^\\circ$。"
        },
        {
          "goal": true,
          "q": "使四边形 $EFGH$ 为正方形",
          "m": "从①②③中选出一个能让矩形 $EFGH$ 邻边相等的序号。"
        }
      ],
      "idea": "第（1）问用平行四边形邻角互补配合角平分线，依次证出四边形 $EFGH$ 的三个角 $\\angle HEF$、$\\angle EHG$、$\\angle HGF$ 都是 $90^\\circ$；第（2）问当 ▱$ABCD$ 为矩形（即选①或③）时，角平分线分出 $45^\\circ$ 角，推出 $EH=EF$，从而矩形 $EFGH$ 是正方形。",
      "steps": [
        {
          "title": "（1）证明 $\\angle HEF=90^\\circ$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AD\\parallel BC$（平行四边形的对边平行）",
            "$\\therefore\\angle DAB+\\angle ABC=180^\\circ$（两直线平行，同旁内角互补）",
            "$\\because AF$ 平分 $\\angle DAB$，$BH$ 平分 $\\angle ABC$",
            "$\\therefore\\angle EAB=\\dfrac{1}{2}\\angle DAB$，$\\angle EBA=\\dfrac{1}{2}\\angle ABC$（角平分线的定义）",
            "$\\therefore\\angle EAB+\\angle EBA=\\dfrac{1}{2}(\\angle DAB+\\angle ABC)=\\dfrac{1}{2}\\times 180^\\circ=90^\\circ$",
            "在 $\\triangle ABE$ 中，$\\angle AEB=180^\\circ-(\\angle EAB+\\angle EBA)=180^\\circ-90^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle HEF=\\angle AEB=90^\\circ$（对顶角相等）"
          ],
          "why": "相邻两个内角互补，角平分线把这两个内角的和减半成 $90^\\circ$，就能在 $\\triangle ABE$ 中算出直角，再由对顶角转进四边形 $EFGH$。"
        },
        {
          "title": "（1）证明 $\\angle EHG=90^\\circ$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore AB\\parallel CD$",
            "$\\therefore\\angle ABC+\\angle BCD=180^\\circ$（两直线平行，同旁内角互补）",
            "$\\because BH$ 平分 $\\angle ABC$，$CH$ 平分 $\\angle BCD$",
            "$\\therefore\\angle HBC=\\dfrac{1}{2}\\angle ABC$，$\\angle HCB=\\dfrac{1}{2}\\angle BCD$（角平分线的定义）",
            "$\\therefore\\angle HBC+\\angle HCB=\\dfrac{1}{2}(\\angle ABC+\\angle BCD)=90^\\circ$",
            "在 $\\triangle BCH$ 中，$\\angle EHG=\\angle BHC=180^\\circ-90^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）"
          ],
          "why": "用同样思路找四边形 $EFGH$ 的第二个直角 $\\angle EHG$。"
        },
        {
          "title": "（1）证明 $\\angle HGF=90^\\circ$ 并判定矩形",
          "work": [
            "$\\because AD\\parallel BC$，$\\therefore\\angle ADC+\\angle BCD=180^\\circ$（两直线平行，同旁内角互补）",
            "$\\because DF$ 平分 $\\angle ADC$，$CH$ 平分 $\\angle BCD$",
            "$\\therefore\\angle GDC=\\dfrac{1}{2}\\angle ADC$，$\\angle GCD=\\dfrac{1}{2}\\angle BCD$（角平分线的定义）",
            "$\\therefore\\angle GDC+\\angle GCD=\\dfrac{1}{2}(\\angle ADC+\\angle BCD)=90^\\circ$",
            "在 $\\triangle CDG$ 中，$\\angle CGD=180^\\circ-90^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle HGF=\\angle CGD=90^\\circ$（对顶角相等）",
            "$\\because$ 在四边形 $EFGH$ 中，$\\angle HEF=\\angle EHG=\\angle HGF=90^\\circ$",
            "$\\therefore$ 四边形 $EFGH$ 是矩形（有三个角是直角的四边形是矩形）"
          ],
          "why": "凑齐三个直角，就能直接用矩形的判定定理得出结论。"
        },
        {
          "title": "（2）分析三个条件，选出正确序号",
          "work": [
            "条件① $AB\\perp BC$ 和条件③“▱$ABCD$ 对角线相等”都能使 ▱$ABCD$ 成为矩形",
            "当 ▱$ABCD$ 是矩形（邻边 $AB\\ne BC$）时，四个内角都是 $90^\\circ$，各角平分线把直角分成 $45^\\circ$，所以 $\\triangle ABE$、$\\triangle BCH$、$\\triangle ADF$ 都是等腰直角三角形",
            "由矩形对边相等得 $AD=BC$；由等腰直角三角形斜边等于直角边的 $\\sqrt{2}$ 倍得 $AE=BE=\\dfrac{\\sqrt{2}}{2}AB$，$BH=AF=\\dfrac{\\sqrt{2}}{2}BC$",
            "当 $AB<BC$ 时，$EH=BH-BE=\\dfrac{\\sqrt{2}}{2}(BC-AB)$，$EF=AF-AE=\\dfrac{\\sqrt{2}}{2}(BC-AB)$；当 $AB>BC$ 时，$EH=BE-BH=\\dfrac{\\sqrt{2}}{2}(AB-BC)$，$EF=AE-AF=\\dfrac{\\sqrt{2}}{2}(AB-BC)$，两种情况都有 $EH=EF$",
            "有一组邻边相等的矩形是正方形，所以选①或③都能使四边形 $EFGH$ 为正方形",
            "若选② $AB=BC$，则 ▱$ABCD$ 变成菱形，四条角平分线就是两条对角线，四条线交于同一点，围不成四边形 $EFGH$",
            "$\\therefore$ 应选 ① 或 ③（填一个即可）"
          ],
          "why": "必须实际算一下邻边 $EH$ 和 $EF$ 的长度，不能凭直觉以为菱形能出正方形，因为菱形的角平分线会重合到对角线上。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore$ 应选 ① 或 ③（填一个即可）"
      ],
      "pitfalls": [
        "第（2）问凭直觉误选② $AB=BC$，忽略了菱形的四条内角平分线就是两条对角线，四条角平分线相交于同一点，根本构不成四边形 $EFGH$。"
      ],
      "summary": "平行四边形四个内角的平分线围成矩形；当这个平行四边形本身是矩形（且不是正方形）时，围成的矩形就会变成正方形。"
    },
    "21": {
      "answer": "（1）$45^\\circ$；（2）$\\alpha+\\beta$ 是定值，为 $45^\\circ$",
      "knowledge": [
        {
          "name": "等边三角形与等腰三角形的性质",
          "content": "三条边都相等的三角形是等边三角形，三个内角都是 $60^\\circ$；等腰三角形的两个底角相等，顶角等于 $180^\\circ$ 减去底角的 $2$ 倍。"
        },
        {
          "name": "正方形的边角性质",
          "content": "正方形的四条边相等，四个内角都是 $90^\\circ$。当内部一点到某个顶点的距离等于正方形边长时，这点和这个顶点的两条邻边会组成两个等腰三角形。"
        }
      ],
      "keys": [
        {
          "q": "点 $E$ 在正方形 $ABCD$ 内部",
          "m": "正方形四边相等且四角都是 $90^\\circ$；点 $E$ 在内部保证了 $\\angle BCE+\\angle DCE=\\angle BCD=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              4,
              "$\\because$ 点 $E$ 在正方形 $ABCD$ 内部"
            ]
          ]
        },
        {
          "q": "$EC=BC=ED$",
          "m": "配合正方形 $BC=CD$，得 $EC=ED=CD$，所以 $\\triangle CDE$ 是等边三角形，每个角都是 $60^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore EC=ED=CD$"
            ]
          ]
        },
        {
          "q": "$EC=BC$，$\\angle ABE=\\alpha$，$\\angle ADE=\\beta$",
          "m": "因为 $BC=CD$，所以 $EC=BC=CD$，$\\triangle BCE$ 和 $\\triangle DCE$ 都是等腰三角形，可把 $\\angle BCE$、$\\angle DCE$ 分别用 $\\alpha$、$\\beta$ 表示。",
          "at": [
            [
              3,
              "$\\therefore EC=BC=CD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\angle ABE+\\angle ADE$ 的度数",
          "m": "先分别求出 $\\angle ADE$ 和 $\\angle ABE$，再相加。"
        },
        {
          "goal": true,
          "q": "探究 $\\alpha+\\beta$ 是否为定值",
          "m": "分别用 $\\alpha$、$\\beta$ 表示 $\\angle BCE$ 和 $\\angle DCE$，再把这两个角的和设为 $90^\\circ$。"
        }
      ],
      "idea": "第（1）问先证 $\\triangle CDE$ 是等边三角形，依次求出 $\\angle ADE=30^\\circ$ 和 $\\angle ABE=15^\\circ$；第（2）问抓住 $EC=BC=CD$，在等腰 $\\triangle BCE$ 和等腰 $\\triangle DCE$ 中分别推出 $\\angle BCE=2\\alpha$、$\\angle DCE=2\\beta$，两角相加等于 $\\angle BCD=90^\\circ$ 即得 $\\alpha+\\beta=45^\\circ$。",
      "steps": [
        {
          "title": "（1）证 $\\triangle CDE$ 是等边三角形，求 $\\angle ADE$ 和 $\\angle BCE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore BC=CD$，$\\angle ABC=\\angle BCD=\\angle ADC=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because EC=BC=ED$",
            "$\\therefore EC=ED=CD$（等量代换）",
            "$\\therefore\\triangle CDE$ 是等边三角形（三条边都相等的三角形是等边三角形）",
            "$\\therefore\\angle CDE=\\angle DCE=60^\\circ$（等边三角形的三个内角都是 $60^\\circ$）",
            "$\\therefore\\angle ADE=\\angle ADC-\\angle CDE=90^\\circ-60^\\circ=30^\\circ$",
            "$\\angle BCE=\\angle BCD-\\angle DCE=90^\\circ-60^\\circ=30^\\circ$"
          ],
          "why": "$EC=BC=ED$ 和 $BC=CD$ 把 $\\triangle CDE$ 的三条边连成等长，马上得到 $60^\\circ$ 角，再从 $90^\\circ$ 里减出两个 $30^\\circ$ 角。"
        },
        {
          "title": "（1）在等腰 $\\triangle BCE$ 中求 $\\angle ABE$ 并求和",
          "work": [
            "在 $\\triangle BCE$ 中，$\\because EC=BC$，$\\angle BCE=30^\\circ$",
            "$\\therefore\\angle CBE=\\angle CEB=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle ABE=\\angle ABC-\\angle CBE=90^\\circ-75^\\circ=15^\\circ$",
            "$\\therefore\\angle ABE+\\angle ADE=15^\\circ+30^\\circ=45^\\circ$"
          ],
          "why": "$\\triangle BCE$ 也是等腰三角形，知道顶角 $\\angle BCE=30^\\circ$，算出底角 $\\angle CBE=75^\\circ$，就能求出 $\\angle ABE$。"
        },
        {
          "title": "（2）用 $\\alpha$ 和 $\\beta$ 分别表示 $\\angle BCE$ 和 $\\angle DCE$",
          "work": [
            "连接 $BE$（图中蓝色虚线）、$CE$（图中红色虚线）、$DE$（图中绿色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形，且 $EC=BC$",
            "$\\therefore EC=BC=CD$（图中红色短刻度）",
            "在等腰 $\\triangle BCE$（图中蓝色阴影）中，$\\angle CBE=\\angle ABC-\\angle ABE=90^\\circ-\\alpha$",
            "$\\because BC=EC$",
            "$\\therefore\\angle CEB=\\angle CBE=90^\\circ-\\alpha$（等边对等角）",
            "$\\therefore\\angle BCE=180^\\circ-2(90^\\circ-\\alpha)=180^\\circ-180^\\circ+2\\alpha=2\\alpha$（三角形内角和为 $180^\\circ$）",
            "在等腰 $\\triangle DCE$（图中绿色阴影）中，$\\angle CDE=\\angle ADC-\\angle ADE=90^\\circ-\\beta$",
            "$\\because CD=EC$",
            "$\\therefore\\angle CED=\\angle CDE=90^\\circ-\\beta$（等边对等角）",
            "$\\therefore\\angle DCE=180^\\circ-2(90^\\circ-\\beta)=180^\\circ-180^\\circ+2\\beta=2\\beta$（三角形内角和为 $180^\\circ$）"
          ],
          "why": "两个等腰三角形共用顶点 $C$，把两个底角用 $90^\\circ-\\alpha$ 和 $90^\\circ-\\beta$ 写出来，两个顶角正好化简成 $2\\alpha$ 和 $2\\beta$。"
        },
        {
          "title": "（2）利用 $\\angle BCD=90^\\circ$ 求出 $\\alpha+\\beta$",
          "work": [
            "$\\because$ 点 $E$ 在正方形 $ABCD$ 内部",
            "$\\therefore\\angle BCE+\\angle DCE=\\angle BCD=90^\\circ$",
            "$\\therefore 2\\alpha+2\\beta=90^\\circ$（代入 $\\angle BCE=2\\alpha$，$\\angle DCE=2\\beta$）",
            "$\\therefore\\alpha+\\beta=45^\\circ$（两边都除以 $2$）",
            "$\\therefore\\alpha+\\beta$ 是定值，为 $45^\\circ$"
          ],
          "why": "$\\angle BCE$ 和 $\\angle DCE$ 合起来正好是正方形的直角 $\\angle BCD=90^\\circ$，立刻把 $\\alpha$ 和 $\\beta$ 联系到一个等式里。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore\\alpha+\\beta$ 是定值，为 $45^\\circ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><polygon points=\"62.35,297.65 297.65,297.65 122.79,140.2\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"297.65,62.35 297.65,297.65 122.79,140.2\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"62.35,62.35 62.35,297.65 297.65,297.65 297.65,62.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.35\" y1=\"297.65\" x2=\"122.79\" y2=\"140.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"297.65\" y1=\"62.35\" x2=\"122.79\" y2=\"140.2\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"297.65\" y1=\"297.65\" x2=\"122.79\" y2=\"140.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"291.65\" x2=\"180\" y2=\"303.65\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"291.65\" y1=\"180\" x2=\"303.65\" y2=\"180\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"206.2\" y1=\"223.38\" x2=\"214.23\" y2=\"214.47\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M62.35,255.65 A42,42 0 0,1 77.4,258.44\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M261.11,78.62 A40,40 0 0,1 257.65,62.35\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"67.86\" y=\"244.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">α</text><text x=\"235.26\" y=\"80.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\">β</text><circle cx=\"62.35\" cy=\"62.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.35\" y=\"58.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.35\" cy=\"297.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.35\" y=\"311.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"297.65\" cy=\"297.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.65\" y=\"311.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"297.65\" cy=\"62.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.65\" y=\"58.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"122.79\" cy=\"140.2\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"105.79\" y=\"136.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
          "caption": "第（2）问一般情形：$EC=BC=CD$ 构成两个等腰三角形 $\\triangle BCE$ 与 $\\triangle DCE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "线段 $CE$ 及红色短刻度：三条等长边 $BC=EC=CD$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等腰 $\\triangle BCE$、蓝色虚线 $BE$ 与角 $\\alpha=\\angle ABE$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "等腰 $\\triangle DCE$、绿色虚线 $DE$ 与角 $\\beta=\\angle ADE$"
            }
          ]
        }
      ],
      "check": "把第（1）问的特例代进第（2）问的式子检验：第（1）问中 $\\alpha=15^\\circ$，$\\beta=30^\\circ$，对应 $\\angle BCE=2\\alpha=30^\\circ$，$\\angle DCE=2\\beta=60^\\circ$，相加正好是 $90^\\circ$，完全吻合。",
      "pitfalls": [
        "第（2）问沿用第（1）问里的条件 $ED=EC$，把 $\\triangle CDE$ 还当成等边三角形来算，这样只算了特例，不能证明一般规律。"
      ],
      "summary": "正方形内出现 $EC=BC$ 时，记住同时也有 $EC=CD$，利用这两个共顶点的等腰三角形，把角集中到直角 $\\angle BCD$ 处相加。"
    },
    "22": {
      "answer": "（1）证明见步骤；（2）$AE=2\\sqrt{3}$",
      "knowledge": [
        {
          "name": "菱形的判定与性质",
          "content": "有一组邻边相等的平行四边形是菱形；菱形的四条边都相等。平行四边形里出现“对角线平分内角”时，常结合平行线内错角相等证出邻边相等。"
        },
        {
          "name": "等边三角形的高与勾股定理",
          "content": "等边三角形底边上的高平分底边，把等边三角形分成两个全等的直角三角形，用勾股定理即可由边长求出高。"
        }
      ],
      "keys": [
        {
          "q": "▱$ABCD$",
          "m": "平行四边形对边平行，得 $AD\\parallel BC$；只要再证出一组邻边相等就是菱形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "$BD$ 平分 $\\angle ABC$",
          "m": "$\\angle ABD=\\angle CBD$，配合 $AD\\parallel BC$ 的内错角相等，可证 $AB=AD$。",
          "at": [
            [
              1,
              "$\\because BD$ 平分 $\\angle ABC$"
            ]
          ]
        },
        {
          "q": "$AE\\perp BC$",
          "m": "$AE$ 既是等边三角形 $ABC$ 底边上的高（平分 $BC$），又是 $\\mathrm{Rt}\\triangle ABE$ 的一条直角边。",
          "at": [
            [
              2,
              "$\\because AE\\perp BC$"
            ]
          ]
        },
        {
          "q": "周长为 $16$，$AB=AC$",
          "m": "菱形每条边长都是 $16\\div 4=4$，再加上 $AB=AC$，说明 $\\triangle ABC$ 是边长为 $4$ 的等边三角形。",
          "at": [
            [
              2,
              "$\\therefore AB=BC=16\\div 4=4$"
            ],
            [
              2,
              "$\\because AB=AC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：四边形 $ABCD$ 是菱形",
          "m": "在平行四边形的基础上证出邻边 $AB=AD$。"
        },
        {
          "goal": true,
          "q": "求 $AE$ 的长",
          "m": "先求 $BE$，再在 $\\mathrm{Rt}\\triangle ABE$ 中用勾股定理求 $AE$。"
        }
      ],
      "idea": "第（1）问用平行线内错角相等和角平分线证出 $\\angle ABD=\\angle ADB$，从而 $AB=AD$ 判定菱形；第（2）问算出边长为 $4$，结合 $AB=AC$ 得等边 $\\triangle ABC$，用三线合一和勾股定理求高 $AE$。",
      "steps": [
        {
          "title": "（1）证 $AB=AD$，判定四边形 $ABCD$ 是菱形",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AD\\parallel BC$（平行四边形的对边平行）",
            "$\\therefore\\angle ADB=\\angle CBD$（两直线平行，内错角相等）",
            "$\\because BD$ 平分 $\\angle ABC$",
            "$\\therefore\\angle ABD=\\angle CBD$（角平分线的定义）",
            "$\\therefore\\angle ABD=\\angle ADB$（等量代换）",
            "$\\therefore AB=AD$（等角对等边）",
            "$\\therefore$ 平行四边形 $ABCD$ 是菱形（有一组邻边相等的平行四边形是菱形）"
          ],
          "why": "平行线加角平分线必出等腰三角形，得到邻边 $AB=AD$ 就满足菱形的判定条件。"
        },
        {
          "title": "（2）判定 $\\triangle ABC$ 为等边三角形，用勾股定理求 $AE$",
          "work": [
            "$\\because$ 菱形 $ABCD$ 的周长为 $16$，四条边都相等",
            "$\\therefore AB=BC=16\\div 4=4$",
            "$\\because AB=AC$",
            "$\\therefore AB=BC=AC=4$，即 $\\triangle ABC$ 是等边三角形",
            "$\\because AE\\perp BC$",
            "$\\therefore BE=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times 4=2$（等腰三角形底边上的高与底边上的中线重合）",
            "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle AEB=90^\\circ$",
            "$AE=\\sqrt{AB^2-BE^2}=\\sqrt{4^2-2^2}=\\sqrt{16-4}=\\sqrt{12}=2\\sqrt{3}$（勾股定理）"
          ],
          "why": "先认出 $\\triangle ABC$ 是边长为 $4$ 的等边三角形，才能确定垂足 $E$ 是 $BC$ 的中点，再用勾股定理算高。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AE=\\sqrt{AB^2-BE^2}=\\sqrt{4^2-2^2}=\\sqrt{16-4}=\\sqrt{12}=2\\sqrt{3}$"
      ],
      "pitfalls": [
        "第（2）问忘记化简 $\\sqrt{12}$，直接写成 $\\sqrt{12}$ 而不是最简二次根式 $2\\sqrt{3}$。",
        "求菱形边长时把周长 $16$ 除以 $2$，错算成边长为 $8$。"
      ],
      "summary": "平行四边形里看到“对角线平分内角”就证菱形；菱形里看到“短对角线等于边长”就认出等边三角形，用三线合一和勾股定理求高。",
      "check": "用菱形面积的两种算法验一遍：对角线互相垂直平分，所以 $AO=\\dfrac{1}{2}AC=2$，在 $\\mathrm{Rt}\\triangle AOB$ 中 $BO=\\sqrt{AB^2-AO^2}=\\sqrt{4^2-2^2}=2\\sqrt{3}$，故 $BD=4\\sqrt{3}$。菱形面积 $=\\dfrac{1}{2}AC\\cdot BD=\\dfrac{1}{2}\\times 4\\times 4\\sqrt{3}=8\\sqrt{3}$，又菱形面积 $=BC\\cdot AE=4AE$，得 $AE=8\\sqrt{3}\\div 4=2\\sqrt{3}$，结果一致。"
    },
    "23": {
      "answer": "（1）每件文创产品的售价应降低 $10$ 元；（2）不能，理由见步骤（对应方程的判别式 $\\Delta=-75<0$，无实数根）",
      "knowledge": [
        {
          "name": "销售利润问题的数量关系",
          "content": "每件利润 $=$ 售价 $-$ 成本，每天总利润 $=$ 每件利润 $\\times$ 每天销售量。设降价为 $x$ 元时，分别写出降价后的每件利润和每天销售量，相乘等于目标利润。"
        },
        {
          "name": "用判别式判断实际问题能否达到目标值",
          "content": "问“能不能达到某个利润”时，先假设能达到并列出方程，化成一般形式后计算判别式 $\\Delta$：若 $\\Delta<0$，方程没有实数根，说明不能达到。"
        }
      ],
      "keys": [
        {
          "q": "生产成本是 $30$ 元，售价定为每件 $50$ 元时，每天能售出 $40$ 件",
          "m": "降价前每件赚 $50-30=20$ 元，每天卖 $40$ 件。",
          "at": [
            [
              1,
              "每件利润为 $(50-30-x)=(20-x)$ 元"
            ]
          ]
        },
        {
          "q": "售价每降低 $1$ 元，每天会多售出 $8$ 件",
          "m": "降低 $x$ 元时，每天多售出 $8x$ 件，日销量变为 $(40+8x)$ 件。",
          "at": [
            [
              1,
              "每天售出 $(40+8x)$ 件"
            ]
          ]
        },
        {
          "q": "每天利润达到 $1200$ 元",
          "m": "把“每件利润 $\\times$ 每天销量”设为 $1200$ 列方程。",
          "at": [
            [
              1,
              "$(20-x)(40+8x)=1200$"
            ]
          ]
        },
        {
          "q": "尽可能让利于顾客",
          "m": "易看漏的条件：两个解都能赚 $1200$ 元时，选降价更多（售价更低）的那个解。",
          "at": [
            [
              2,
              "$\\because$ 要尽可能让利于顾客"
            ]
          ]
        },
        {
          "q": "每天利润能够达到 $1400$ 元吗",
          "m": "假设能达到 $1400$ 元列方程，算判别式 $\\Delta$ 判断有没有实数根。",
          "at": [
            [
              3,
              "$(20-x)(40+8x)=1400$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求出相应的降价方案",
          "m": "算出每件应降低多少元，并写出完整的答句。"
        }
      ],
      "idea": "设每件售价降低 $x$ 元，用 $x$ 表示出单件利润 $(20-x)$ 元和日销量 $(40+8x)$ 件；第（1）问令乘积等于 $1200$ 解方程并取较大值，第（2）问令乘积等于 $1400$，算判别式小于 $0$ 说明不能达到。",
      "steps": [
        {
          "title": "（1）设未知数并列出方程",
          "work": [
            "设每件文创产品的售价降低 $x$ 元",
            "降价后每件利润为 $(50-30-x)=(20-x)$ 元，每天售出 $(40+8x)$ 件",
            "根据“每件利润 $\\times$ 每天销量 $=$ 每天总利润”，列方程：",
            "$(20-x)(40+8x)=1200$"
          ],
          "why": "降价会使单件利润减少 $x$ 元、日销量增加 $8x$ 件，把单件利润和日销量都用 $x$ 表示后相乘就得到总利润方程。"
        },
        {
          "title": "（1）解方程并根据条件取舍",
          "work": [
            "$800+160x-40x-8x^2=1200$（展开左边括号）",
            "$-8x^2+120x-400=0$（移项、合并同类项）",
            "$x^2-15x+50=0$（两边都除以 $-8$）",
            "$(x-5)(x-10)=0$（因式分解）",
            "$x_1=5$，$x_2=10$",
            "检验：$x=5$ 和 $x=10$ 时，售价分别为 $45$ 元和 $40$ 元，都高于成本 $30$ 元",
            "$\\because$ 要尽可能让利于顾客",
            "$\\therefore$ 应选择降价更多的方案，取 $x=10$（舍去 $x=5$）",
            "答：每件文创产品的售价应降低 $10$ 元"
          ],
          "why": "降价 $10$ 元比降价 $5$ 元售价更低，顾客花钱更少，才满足“尽可能让利于顾客”。"
        },
        {
          "title": "（2）列方程并用判别式判断",
          "work": [
            "不能。理由如下：",
            "假设每件文创产品的售价降低 $x$ 元时，每天利润能够达到 $1400$ 元",
            "列方程：$(20-x)(40+8x)=1400$",
            "$800+160x-40x-8x^2=1400$（展开左边括号）",
            "$800+120x-8x^2=1400$（合并同类项）",
            "$-8x^2+120x-600=0$（移项）",
            "$x^2-15x+75=0$（两边都除以 $-8$）",
            "在方程 $x^2-15x+75=0$ 中，$a=1$，$b=-15$，$c=75$",
            "$\\Delta=b^2-4ac=(-15)^2-4\\times 1\\times 75=225-300=-75<0$",
            "$\\therefore$ 该方程没有实数根",
            "答：每天利润不能达到 $1400$ 元"
          ],
          "why": "假设能达到后如果解不出实数 $x$，就证明不存在满足条件的降价方案。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "答：每天利润不能达到 $1400$ 元"
      ],
      "check": "代回题意验第（1）问：降价 $10$ 元后，售价 $40$ 元，每件赚 $40-30=10$ 元，每天卖 $40+8\\times 10=120$ 件，每天利润 $10\\times 120=1200$ 元，正确。",
      "pitfalls": [
        "把“让利于顾客”理解反了，以为降价 $5$ 元更小就选 $5$ 元。降价越多，售价越便宜，顾客越实惠。",
        "化简 $-8x^2+120x-400=0$ 时两边除以 $-8$ 忘记把 $+120x$ 和 $-400$ 变号。"
      ],
      "summary": "降价利润问题：写出“降价后每件利润 $\\times$ 降价后每天销量 $=$ 目标利润”的方程；解出两根后按“让利于顾客”选降价大的，问“能否达到”就看判别式 $\\Delta$ 是否小于 $0$。"
    },
    "24": {
      "answer": "（1）当 $0\\le t\\le 3$ 时，$S=4t$；当 $3<t\\le 9$ 时，$S=12$；当 $9<t\\le 12$ 时，$S=48-4t$；（2）$t=2$ 或 $t=10$；（3）$2\\le t\\le 2.5$ 或 $9.5\\le t\\le 10$",
      "knowledge": [
        {
          "name": "动点问题的分段函数",
          "content": "动点沿着折线在不同边上运动时，三角形的高随时间变化的规律会改变。先用“路程 $\\div$ 速度”算出经过每个顶点的时刻作为分界点，再按每一段分别写表达式。"
        },
        {
          "name": "利用分段表达式求时间值与取值范围",
          "content": "已知面积 $S$ 求时间 $t$ 或 $t$ 的范围时，要逐段代入对应表达式解方程或解不等式，并检查结果是否落在这一段允许的 $t$ 的范围内。"
        }
      ],
      "keys": [
        {
          "q": "$AB=6\\text{cm}$，$BC=12\\text{cm}$",
          "m": "矩形对边相等，所以 $CD=6\\text{cm}$，$DA=12\\text{cm}$，总路程 $CD+DA+AB=24\\text{cm}$。",
          "at": [
            [
              1,
              "$\\therefore CD=AB=6\\text{cm}$，$DA=BC=12\\text{cm}$"
            ]
          ]
        },
        {
          "q": "$OC=4\\text{cm}$",
          "m": "$\\triangle OPC$ 的底边 $OC$ 固定为 $4\\text{cm}$，面积只由点 $P$ 到边 $BC$ 的高决定。",
          "at": [
            [
              2,
              "代入 $OC=4$"
            ]
          ]
        },
        {
          "q": "以 $2\\text{cm/s}$ 的速度沿 $C\\to D\\to A\\to B$ 的方向",
          "m": "经过 $t$ 秒点 $P$ 走过 $2t\\text{cm}$，到达 $D$、$A$、$B$ 的时刻分别是 $3$ 秒、$9$ 秒、$12$ 秒。",
          "at": [
            [
              1,
              "走完 $CD$ 用时 $6\\div 2=3$ 秒"
            ],
            [
              2,
              "$PC=2t$"
            ]
          ]
        },
        {
          "q": "面积为 $8\\text{cm}^2$",
          "m": "在三段表达式中分别令 $S=8$ 解出 $t$，并核对是否在对应时间段内。",
          "at": [
            [
              5,
              "① 当 $0\\le t\\le 3$ 时，令 $4t=8$"
            ]
          ]
        },
        {
          "q": "$8\\le S\\le 10$",
          "m": "在上升段和下降段分别解 $8\\le S\\le 10$，注意下降段系数为负，除以负数要改变不等号方向。",
          "at": [
            [
              6,
              "$8\\le 4t\\le 10$"
            ],
            [
              6,
              "$8\\le 48-4t\\le 10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$S$ 与 $t$ 之间的函数表达式",
          "m": "分三段写出 $S$ 关于 $t$ 的式子及每段 $t$ 的取值范围。"
        }
      ],
      "idea": "先算出点 $P$ 经过 $D$、$A$、$B$ 三个顶点的时间分界点 $3$ 秒、$9$ 秒、$12$ 秒；再以 $OC=4$ 为底，分三段写出点 $P$ 到边 $BC$ 的高，得到分段表达式；第（2）（3）问在各段分别解方程和不等式，并结合分段函数图象核对。",
      "steps": [
        {
          "title": "（1）算出三段运动的时间分界点",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=6\\text{cm}$，$BC=12\\text{cm}$",
            "$\\therefore CD=AB=6\\text{cm}$，$DA=BC=12\\text{cm}$（矩形的对边相等）",
            "点 $P$ 的速度为 $2\\text{cm/s}$，走完 $CD$ 用时 $6\\div 2=3$ 秒",
            "走到点 $A$ 共走 $CD+DA=6+12=18\\text{cm}$，用时 $18\\div 2=9$ 秒",
            "走到点 $B$ 共走 $CD+DA+AB=6+12+6=24\\text{cm}$，用时 $24\\div 2=12$ 秒",
            "因此把运动过程分成三段：$0\\le t\\le 3$、$3<t\\le 9$、$9<t\\le 12$"
          ],
          "why": "点 $P$ 每拐一次弯，高的算式就会变一次，所以必须先用路程除以速度定好三个时间段。"
        },
        {
          "title": "（1）第一段：点 $P$ 在边 $CD$ 上（$0\\le t\\le 3$）",
          "work": [
            "此时点 $P$ 在边 $CD$ 上（第一幅图中红色点 $P_1$，红色虚线 $OP_1$，红色阴影 $\\triangle OP_1C$）",
            "$PC=2t$（路程等于速度乘时间）",
            "$\\because$ 矩形中 $\\angle C=90^\\circ$，$\\therefore PC\\perp OC$",
            "$S=\\dfrac{1}{2}\\times OC\\times PC=\\dfrac{1}{2}\\times 4\\times 2t=4t$（代入 $OC=4$，$PC=2t$）"
          ],
          "why": "在 $CD$ 上时，$PC$ 与底边 $OC$ 垂直，$PC$ 就是 $\\triangle OPC$ 的高。"
        },
        {
          "title": "（1）第二段：点 $P$ 在边 $DA$ 上（$3<t\\le 9$）",
          "work": [
            "此时点 $P$ 在边 $DA$ 上（第一幅图中蓝色点 $P_2$，蓝色虚线 $OP_2$、$CP_2$）",
            "过点 $P_2$ 作 $P_2H\\perp BC$ 于点 $H$（第一幅图中蓝色虚线 $P_2H$）",
            "$\\because AD\\parallel BC$，$\\angle C=90^\\circ$",
            "$\\therefore P_2H=CD=6$（平行线间的距离处处相等）",
            "$S=\\dfrac{1}{2}\\times OC\\times P_2H=\\dfrac{1}{2}\\times 4\\times 6=12$"
          ],
          "why": "点 $P$ 在顶边 $DA$ 上移动时，底边 $OC$ 不变，高始终等于矩形的宽 $6\\text{cm}$，所以面积保持不变。"
        },
        {
          "title": "（1）第三段：点 $P$ 在边 $AB$ 上（$9<t\\le 12$）",
          "work": [
            "此时点 $P$ 在边 $AB$ 上（第一幅图中绿色点 $P_3$，绿色虚线 $OP_3$、$CP_3$）",
            "从点 $C$ 到点 $B$ 的总路程是 $24\\text{cm}$，点 $P$ 已走过 $2t\\text{cm}$",
            "$\\therefore PB=24-2t$",
            "$\\because$ 矩形中 $\\angle B=90^\\circ$，$\\therefore PB\\perp BC$，$PB$ 是 $\\triangle OPC$ 中底边 $OC$ 上的高",
            "$S=\\dfrac{1}{2}\\times OC\\times PB=\\dfrac{1}{2}\\times 4\\times(24-2t)=2(24-2t)=48-4t$",
            "综上，$S$ 与 $t$ 的函数表达式为：当 $0\\le t\\le 3$ 时，$S=4t$；当 $3<t\\le 9$ 时，$S=12$；当 $9<t\\le 12$ 时，$S=48-4t$"
          ],
          "why": "在最后一段 $AB$ 上，用总路程 $24$ 减去已走路程 $2t$，就得到剩下的垂线段 $PB$ 的长度。"
        },
        {
          "title": "（2）令 $S=8$，分三段求 $t$",
          "work": [
            "结合第二幅图中红色虚线 $S=8$，分三段求解：",
            "① 当 $0\\le t\\le 3$ 时，令 $4t=8$，解得 $t=2$（在 $0\\le t\\le 3$ 范围内）",
            "② 当 $3<t\\le 9$ 时，$S=12\\ne 8$，无解",
            "③ 当 $9<t\\le 12$ 时，令 $48-4t=8$，移项得 $4t=40$，解得 $t=10$（在 $9<t\\le 12$ 范围内）",
            "$\\therefore$ 当 $\\triangle OPC$ 的面积为 $8\\text{cm}^2$ 时，$t=2$ 或 $t=10$"
          ],
          "why": "面积从 $0$ 升到 $12$，保持 $12$，再降回 $0$，所以面积为 $8$ 在上升段和下降段各出现一次。"
        },
        {
          "title": "（3）解不等式求 $8\\le S\\le 10$ 时 $t$ 的取值范围",
          "work": [
            "结合第二幅图中红色虚线 $S=8$、绿色虚线 $S=10$ 及两段橙色高亮部分：",
            "① 当 $0\\le t\\le 3$ 时，$8\\le 4t\\le 10$",
            "各部分同时除以 $4$，得 $2\\le t\\le 2.5$（在 $0\\le t\\le 3$ 范围内）",
            "② 当 $3<t\\le 9$ 时，$S=12>10$，不满足 $8\\le S\\le 10$",
            "③ 当 $9<t\\le 12$ 时，$8\\le 48-4t\\le 10$",
            "各部分同时减去 $48$，得 $-40\\le -4t\\le -38$",
            "各部分同时除以 $-4$（不等号方向改变），得 $9.5\\le t\\le 10$（在 $9<t\\le 12$ 范围内）",
            "$\\therefore$ 当 $8\\le S\\le 10$ 时，$t$ 的取值范围是 $2\\le t\\le 2.5$ 或 $9.5\\le t\\le 10$"
          ],
          "why": "同样分成上升段和下降段分别列双不等式，就能不漏掉后半段的 $9.5\\le t\\le 10$。"
        }
      ],
      "crux": 4,
      "end": [
        6,
        "$\\therefore$ 当 $8\\le S\\le 10$ 时，$t$ 的取值范围是 $2\\le t\\le 2.5$ 或 $9.5\\le t\\le 10$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 261.35\"><polygon points=\"265.07,209.73 370.47,209.73 370.47,99.05\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"54.26,51.62 54.26,209.73 370.47,209.73 370.47,51.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"265.07\" y1=\"209.73\" x2=\"370.47\" y2=\"99.05\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"265.07\" y1=\"209.73\" x2=\"199.19\" y2=\"51.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"370.47\" y1=\"209.73\" x2=\"199.19\" y2=\"51.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"199.19\" y1=\"51.62\" x2=\"199.19\" y2=\"209.73\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"265.07\" y1=\"209.73\" x2=\"54.26\" y2=\"114.86\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"370.47\" y1=\"209.73\" x2=\"54.26\" y2=\"114.86\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"199.19,201.73 207.19,201.73 207.19,209.73\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"54.26,201.73 62.26,201.73 62.26,209.73\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"370.47,201.73 362.47,201.73 362.47,209.73\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"54.26\" cy=\"51.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.26\" y=\"47.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.26\" cy=\"209.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.26\" y=\"224.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"370.47\" cy=\"209.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.47\" y=\"224.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"370.47\" cy=\"51.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.47\" y=\"47.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"265.07\" cy=\"209.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"261.07\" y=\"226.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"370.47\" cy=\"99.05\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"377.47\" y=\"103.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"199.19\" cy=\"51.62\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"193.19\" y=\"42.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"199.19\" cy=\"209.73\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"194.19\" y=\"226.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><circle cx=\"54.26\" cy=\"114.86\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"30.26\" y=\"118.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P<tspan font-size=\"11\" dy=\"4\">3</tspan></text></svg>",
          "caption": "第（1）问：动点 $P$ 在 $CD$、$DA$、$AB$ 三条边上的位置与对应的高",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第一段点 $P_1$（在 $CD$ 上），红虚线 $OP_1$ 与红阴影 $\\triangle OP_1C$，高为 $P_1C$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "第二段点 $P_2$（在 $DA$ 上），蓝虚线 $OP_2$、$CP_2$ 及高 $P_2H=6$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "第三段点 $P_3$（在 $AB$ 上），绿虚线 $OP_3$、$CP_3$，高为 $P_3B$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 320.65\"><polygon points=\"117.62,264.05 129.82,264.05 129.82,105.42 117.62,137.14\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"300.65,264.05 312.86,264.05 312.86,137.14 300.65,105.42\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"20\" y1=\"264.05\" x2=\"430\" y2=\"264.05\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"68.81\" y1=\"300.65\" x2=\"68.81\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M430,264.05 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M68.81,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"142.02\" y1=\"264.05\" x2=\"142.02\" y2=\"73.69\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.45\" y1=\"264.05\" x2=\"288.45\" y2=\"73.69\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.81\" y1=\"73.69\" x2=\"142.02\" y2=\"73.69\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.81\" y1=\"137.14\" x2=\"366.55\" y2=\"137.14\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.81\" y1=\"105.42\" x2=\"366.55\" y2=\"105.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.62\" y1=\"264.05\" x2=\"117.62\" y2=\"137.14\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.86\" y1=\"264.05\" x2=\"312.86\" y2=\"137.14\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.82\" y1=\"264.05\" x2=\"129.82\" y2=\"105.42\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.65\" y1=\"264.05\" x2=\"300.65\" y2=\"105.42\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"68.81,264.05 142.02,73.69 288.45,73.69 361.67,264.05\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.62\" y1=\"137.14\" x2=\"129.82\" y2=\"105.42\" stroke=\"#f59e0b\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.65\" y1=\"105.42\" x2=\"312.86\" y2=\"137.14\" stroke=\"#f59e0b\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.62\" y1=\"261.05\" x2=\"117.62\" y2=\"267.05\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"142.02\" y1=\"261.05\" x2=\"142.02\" y2=\"267.05\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"288.45\" y1=\"261.05\" x2=\"288.45\" y2=\"267.05\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"312.86\" y1=\"261.05\" x2=\"312.86\" y2=\"267.05\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"361.67\" y1=\"261.05\" x2=\"361.67\" y2=\"267.05\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"65.81\" y1=\"137.14\" x2=\"71.81\" y2=\"137.14\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"65.81\" y1=\"105.42\" x2=\"71.81\" y2=\"105.42\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><line x1=\"65.81\" y1=\"73.69\" x2=\"71.81\" y2=\"73.69\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"426\" y=\"282.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">t</text><text x=\"76.81\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">S</text><text x=\"54.81\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"113.62\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"139.02\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"284.45\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">9</text><text x=\"306.86\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">10</text><text x=\"355.67\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text><text x=\"53.81\" y=\"141.14\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">8</text><text x=\"47.81\" y=\"109.42\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">10</text><text x=\"47.81\" y=\"77.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text><circle cx=\"117.62\" cy=\"137.14\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"312.86\" cy=\"137.14\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"129.82\" cy=\"105.42\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"300.65\" cy=\"105.42\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"142.02\" cy=\"73.69\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"288.45\" cy=\"73.69\" r=\"2.5\" fill=\"#1f2937\"/><text x=\"77.82\" y=\"97.42\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">(2.5, 10)</text><text x=\"307.65\" y=\"97.42\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">(9.5, 10)</text><text x=\"371.55\" y=\"141.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">S=8</text><text x=\"371.55\" y=\"109.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">S=10</text></svg>",
          "caption": "第（2）（3）问：$S$ 与 $t$ 的分段函数图象，对应 $S=8$ 与 $8\\le S\\le 10$ 的时间段",
          "legend": [
            {
              "color": "#9ca3af",
              "style": "dash",
              "label": "拐点辅助虚线：$t=3$、$t=9$、$S=12$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $S=8$，与折线交于 $t=2$ 和 $t=10$（第（2）问）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "直线 $S=10$，与折线交于 $(2.5,10)$ 和 $(9.5,10)$"
            },
            {
              "color": "#f59e0b",
              "style": "solid",
              "label": "满足 $8\\le S\\le 10$ 的两段：$2\\le t\\le 2.5$ 和 $9.5\\le t\\le 10$（第（3）问）"
            }
          ]
        }
      ],
      "check": "检验衔接点：在 $t=3$ 时，$4t=12$ 与第二段 $S=12$ 相等；在 $t=9$ 时，$48-4\\times 9=12$ 与第二段相等；在 $t=12$ 时，$48-4\\times 12=0$，点 $P$ 回到 $B$ 处面积为 $0$，三段完全衔接。",
      "pitfalls": [
        "第三段计算 $PB$ 时写成 $2t-18$，这是点 $P$ 刚走过的 $AP$ 长度，不是到边 $BC$ 的高 $PB$；高应该是 $6-(2t-18)=24-2t$。",
        "第（2）（3）问只算第一段 $0\\le t\\le 3$，漏掉了下降段 $9<t\\le 12$ 对应的 $t=10$ 和 $9.5\\le t\\le 10$。"
      ],
      "summary": "矩形动点求面积分段函数：先算拐点时间，再用“总路程减已走路程”求最后一段的高；反求时间时，把上升段和下降段都查一遍。"
    },
    "25": {
      "answer": "（1）问题 1：$AE=EF$（证明见步骤）；问题 2：成立，$AE=EF$（证明见步骤）；（2）$\\triangle ADF$ 周长的最小值为 $3\\sqrt{5}+3$",
      "knowledge": [
        {
          "name": "截长补短构造全等三角形（ASA）",
          "content": "在正方形里，两条相等或互补的线段不在同一个全等对里时，在邻边上截取（或延长）等长线段构造等腰直角三角形，凑出 $135^\\circ$ 或 $45^\\circ$ 角，再用“两角及其夹边分别相等（ASA）”证明全等。"
        },
        {
          "name": "轴对称求三角形周长最小值（将军饮马模型）",
          "content": "三角形一边长度固定，另两边共用一个在定直线上运动的顶点时，作一个固定顶点关于这条定直线的对称点，用 SAS 全等把折线转化为定长连线，由“两点之间线段最短”求最小值。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$，边长为 $3$",
          "m": "$AB=BC=CD=AD=3$，四个内角都是 $90^\\circ$；第（2）问中 $AD=3$ 固定不变，只需使 $AF+DF$ 最小。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              5,
              "$AD=3$ 是定长"
            ]
          ]
        },
        {
          "q": "$\\angle AEF=90^\\circ$",
          "m": "直角带来等角：点 $E$ 在边 $BC$ 上时由同角的余角相等得 $\\angle MAE=\\angle FEC$；在延长线上时两角都等于 $90^\\circ+\\angle AEB$。",
          "at": [
            [
              1,
              "$\\because\\angle AEF=90^\\circ$"
            ],
            [
              3,
              "$\\because\\angle AEF=90^\\circ$"
            ]
          ]
        },
        {
          "q": "正方形外角的平分线 $CF$",
          "m": "$CF$ 把 $90^\\circ$ 外角分成两个 $45^\\circ$ 角，既造出 $135^\\circ$（或 $45^\\circ$）角证全等，又使边 $CD$ 沿 $CF$ 翻折后恰好落在 $BC$ 的延长线上。",
          "at": [
            [
              1,
              "$\\because CF$ 是正方形外角的平分线"
            ],
            [
              3,
              "$CF$ 是正方形外角 $\\angle DCE$ 的平分线"
            ],
            [
              5,
              "$\\because CF$ 平分正方形的外角 $\\angle DCN$"
            ]
          ]
        },
        {
          "q": "点 $E$ 在边 $BC$ 上",
          "m": "此时 $BE<AB$，在边 $AB$ 上截取 $BM=BE$，得 $AM=EC$ 并构造出 $135^\\circ$ 角。",
          "at": [
            [
              1,
              "在边 $AB$ 上截取点 $M$，使 $BM=BE$"
            ]
          ]
        },
        {
          "q": "点 $E$ 在 $BC$ 的延长线上",
          "m": "此时 $BE>AB$，把截取改为延长 $BA$ 到点 $M$ 使 $BM=BE$，同样得 $AM=EC$ 和 $45^\\circ$ 角。",
          "at": [
            [
              3,
              "延长 $BA$ 到点 $M$，使 $BM=BE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\triangle ADF$ 周长的最小值",
          "m": "在 $BC$ 延长线上取 $CN=CD=3$，把 $DF$ 换成 $NF$，用 $AN$ 加上 $AD$ 得最小周长。"
        }
      ],
      "idea": "第（1）问两小题用同一种思想：在射线 $BA$ 上取点 $M$ 使 $BM=BE$（点 $E$ 在边 $BC$ 上时截取，在延长线上时延长 $BA$），凑出 $AM=EC$ 和相等的 $135^\\circ$ 或 $45^\\circ$ 角，用 ASA 证 $\\triangle AME\\cong\\triangle ECF$ 得 $AE=EF$；第（2）问在 $BC$ 延长线上取点 $N$ 使 $CN=CD=3$，用 SAS 证 $DF=NF$，把 $AF+DF$ 拉直成 $AN$，在 $\\mathrm{Rt}\\triangle ABN$ 中用勾股定理求 $AN$。",
      "steps": [
        {
          "title": "（1）问题 1：截取 $BM=BE$，找出三组全等条件",
          "work": [
            "猜想：$AE=EF$",
            "在边 $AB$ 上截取点 $M$，使 $BM=BE$，连接 $EM$（第一幅图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AB=BC$，$\\angle B=\\angle BCD=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\therefore AB-BM=BC-BE$，即 $AM=EC$",
            "在 $\\triangle BME$ 中，$\\angle B=90^\\circ$，$BM=BE$",
            "$\\therefore\\angle BME=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
            "$\\therefore\\angle AME=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
            "$\\because CF$ 是正方形外角的平分线，正方形在点 $C$ 处的外角为 $90^\\circ$",
            "$\\therefore\\angle DCF=45^\\circ$，$\\angle ECF=\\angle BCD+\\angle DCF=90^\\circ+45^\\circ=135^\\circ$",
            "$\\therefore\\angle AME=\\angle ECF$（第一幅图中红色角弧）",
            "$\\because\\angle AEF=90^\\circ$，$\\therefore\\angle AEB+\\angle FEC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle AEB+\\angle BAE=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle MAE=\\angle FEC$（同角的余角相等）"
          ],
          "why": "看见外角平分线造出的 $\\angle ECF=135^\\circ$，就在边 $AB$ 上截取 $BM=BE$，造出等腰直角三角形 $BME$，等腰直角三角形 $BME$ 的外角 $\\angle AME$ 也正好是 $135^\\circ$，而且顺带得到 $AM=EC$。"
        },
        {
          "title": "（1）问题 1：证明 $\\triangle AME\\cong\\triangle ECF$",
          "work": [
            "在 $\\triangle AME$（第一幅图中蓝色阴影）和 $\\triangle ECF$（第一幅图中绿色阴影）中",
            "$\\angle MAE=\\angle FEC$，$AM=EC$，$\\angle AME=\\angle ECF$",
            "$\\therefore\\triangle AME\\cong\\triangle ECF$（ASA）",
            "$\\therefore AE=EF$（全等三角形的对应边相等）"
          ],
          "why": "按对应顶点 $A\\leftrightarrow E$、$M\\leftrightarrow C$、$E\\leftrightarrow F$ 对齐三组条件，直接用 ASA 证出 $AE=EF$。"
        },
        {
          "title": "（1）问题 2：延长 $BA$ 使 $BM=BE$，找出三组全等条件",
          "work": [
            "问题 1 中的结论仍然成立，即 $AE=EF$",
            "延长 $BA$ 到点 $M$，使 $BM=BE$，连接 $EM$（第二幅图中红色虚线）",
            "$\\because AB=BC$，$BM=BE$",
            "$\\therefore BM-AB=BE-BC$，即 $AM=EC$",
            "在 $\\triangle BME$ 中，$\\angle B=90^\\circ$，$BM=BE$",
            "$\\therefore\\angle AME=\\angle BME=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$，点 $A$ 在线段 $BM$ 上）",
            "$\\because$ 点 $E$ 在 $BC$ 的延长线上，$CF$ 是正方形外角 $\\angle DCE$ 的平分线",
            "$\\therefore\\angle ECF=\\dfrac{1}{2}\\angle DCE=\\dfrac{1}{2}\\times 90^\\circ=45^\\circ$",
            "$\\therefore\\angle AME=\\angle ECF$（第二幅图中红色角弧）",
            "$\\because\\angle MAE$ 是 $\\triangle ABE$ 的外角",
            "$\\therefore\\angle MAE=\\angle B+\\angle AEB=90^\\circ+\\angle AEB$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\because\\angle AEF=90^\\circ$，且点 $C$ 在线段 $BE$ 上（射线 $EC$ 与射线 $EB$ 重合）",
            "$\\therefore\\angle FEC=\\angle AEF+\\angle AEB=90^\\circ+\\angle AEB$",
            "$\\therefore\\angle MAE=\\angle FEC$"
          ],
          "why": "点 $E$ 跑到 $C$ 右侧后，$BE$ 比 $AB$ 长，不能在边 $AB$ 内部截取，改为沿 $B\\to A$ 方向延长到 $M$ 使 $BM=BE$，就能保持 $AM=EC$ 并凑出两个 $45^\\circ$ 角。"
        },
        {
          "title": "（1）问题 2：证明 $\\triangle AME\\cong\\triangle ECF$",
          "work": [
            "在 $\\triangle AME$（第二幅图中蓝色阴影）和 $\\triangle ECF$（第二幅图中绿色阴影）中",
            "$\\angle MAE=\\angle FEC$，$AM=EC$，$\\angle AME=\\angle ECF$",
            "$\\therefore\\triangle AME\\cong\\triangle ECF$（ASA）",
            "$\\therefore AE=EF$（全等三角形的对应边相等）"
          ],
          "why": "和问题 1 完全相同的对应顶点顺序，再用 ASA 证出 $AE=EF$。"
        },
        {
          "title": "（2）在 $BC$ 延长线上取对称点 $N$，将 $DF$ 转化为 $NF$",
          "work": [
            "$\\triangle ADF$ 的周长 $=AD+AF+DF$，其中 $AD=3$ 是定长",
            "要求 $\\triangle ADF$ 周长的最小值，只需求 $AF+DF$ 的最小值",
            "在 $BC$ 的延长线上取点 $N$，使 $CN=CD=3$（第三幅图中蓝色短刻度），连接 $NF$（第三幅图中蓝色虚线）和 $AN$（第三幅图中红色虚线）",
            "$\\because CF$ 平分正方形的外角 $\\angle DCN$",
            "$\\therefore\\angle DCF=\\angle NCF=45^\\circ$（第三幅图中绿色角弧）",
            "在 $\\triangle CDF$（第三幅图中蓝色阴影）和 $\\triangle CNF$（第三幅图中绿色阴影）中",
            "$CD=CN$，$\\angle DCF=\\angle NCF$，$CF=CF$（公共边）",
            "$\\therefore\\triangle CDF\\cong\\triangle CNF$（SAS）",
            "$\\therefore DF=NF$（全等三角形的对应边相等）"
          ],
          "why": "点 $F$ 在定射线 $CF$ 上移动，而 $CF$ 是 $\\angle DCN$ 的平分线，把边 $CD$ 沿 $CF$ 对折到 $BC$ 延长线的 $CN$ 处，就能把折线 $AF+DF$ 变成 $AF+NF$。"
        },
        {
          "title": "（2）利用两点之间线段最短求最小周长",
          "work": [
            "$\\therefore AF+DF=AF+NF\\ge AN$（两点之间线段最短）",
            "当点 $A$、$F$、$N$ 三点共线，即点 $F$ 运动到线段 $AN$ 与射线 $CF$ 的交点 $F_0$（第三幅图中红色点）时，$AF+DF$ 取得最小值 $AN$",
            "在 $\\mathrm{Rt}\\triangle ABN$ 中，$\\angle ABN=90^\\circ$，$AB=3$，$BN=BC+CN=3+3=6$",
            "$\\therefore AN=\\sqrt{AB^2+BN^2}=\\sqrt{3^2+6^2}=\\sqrt{9+36}=\\sqrt{45}=3\\sqrt{5}$（勾股定理）",
            "$\\therefore\\triangle ADF$ 周长的最小值为 $AD+AN=3+3\\sqrt{5}=3\\sqrt{5}+3$"
          ],
          "why": "$\\triangle ABN$ 是直角三角形，两条直角边 $AB=3$、$BN=6$ 都知道，直接用勾股定理算出最短线段 $AN$，再加定边 $AD=3$。"
        }
      ],
      "crux": 1,
      "end": [
        6,
        "$\\therefore\\triangle ADF$ 周长的最小值为 $AD+AN=3+3\\sqrt{5}=3\\sqrt{5}+3$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 294.95\"><polygon points=\"62.85,57.02 62.85,138.72 156.23,232.1\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"156.23,232.1 237.93,232.1 331.31,138.72\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"62.85,57.02 62.85,232.1 237.93,232.1 237.93,57.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.93\" y1=\"232.1\" x2=\"360.49\" y2=\"232.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.93\" y1=\"232.1\" x2=\"354.66\" y2=\"115.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.85\" y1=\"57.02\" x2=\"156.23\" y2=\"232.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.23\" y1=\"232.1\" x2=\"331.31\" y2=\"138.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.85\" y1=\"138.72\" x2=\"156.23\" y2=\"232.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"151.99,224.16 159.94,219.92 164.17,227.86\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M62.85,122.72 A16,16 0 0,1 74.17,150.04\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M221.93,232.1 A16,16 0 0,1 249.25,220.78\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"62.85\" cy=\"57.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.85\" y=\"53.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.85\" cy=\"232.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.85\" y=\"247.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"237.93\" cy=\"232.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"234.93\" y=\"249.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"237.93\" cy=\"57.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.93\" y=\"53.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"156.23\" cy=\"232.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"151.23\" y=\"249.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"331.31\" cy=\"138.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"338.31\" y=\"142.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"62.85\" cy=\"138.72\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"41.85\" y=\"143.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "第（1）问问题 1：在边 $AB$ 上截取 $BM=BE$，连接 $EM$ 证 $\\triangle AME\\cong\\triangle ECF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EM$ 与相等的 $135^\\circ$ 角弧（$\\angle AME=\\angle ECF$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AME$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle ECF$（与 $\\triangle AME$ 全等）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 298.6\"><polygon points=\"58.96,120.55 58.96,54.85 247.85,243.74\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"247.85,243.74 182.15,243.74 371.04,54.85\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"58.96,120.55 58.96,243.74 182.15,243.74 182.15,120.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.15\" y1=\"243.74\" x2=\"297.13\" y2=\"243.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.15\" y1=\"243.74\" x2=\"387.47\" y2=\"38.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.96\" y1=\"120.55\" x2=\"247.85\" y2=\"243.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"247.85\" y1=\"243.74\" x2=\"371.04\" y2=\"54.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.96\" y1=\"120.55\" x2=\"58.96\" y2=\"54.85\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.96\" y1=\"54.85\" x2=\"247.85\" y2=\"243.74\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"240.31,238.83 245.23,231.29 252.77,236.21\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M71.69,67.58 A18,18 0 0,1 58.96,72.85\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M194.88,231.02 A18,18 0 0,1 200.15,243.74\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"58.96\" cy=\"120.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.96\" y=\"124.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"58.96\" cy=\"243.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.96\" y=\"258.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"182.15\" cy=\"243.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"178.15\" y=\"260.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"182.15\" cy=\"120.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.15\" y=\"114.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"247.85\" cy=\"243.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.85\" y=\"260.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"371.04\" cy=\"54.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378.04\" y=\"58.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"58.96\" cy=\"54.85\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"39.96\" y=\"58.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "第（1）问问题 2：延长 $BA$ 到点 $M$ 使 $BM=BE$，连接 $EM$ 证 $\\triangle AME\\cong\\triangle ECF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $AM$、辅助线 $EM$ 与相等的 $45^\\circ$ 角弧（$\\angle AME=\\angle ECF$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AME$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle ECF$（与 $\\triangle AME$ 全等）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 282.71\"><polygon points=\"215,215 215,62.63 306.42,123.58\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"215,215 367.37,215 306.42,123.58\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"62.63,62.63 62.63,215 215,215 215,62.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"215\" x2=\"387.68\" y2=\"215\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"215\" x2=\"341.97\" y2=\"88.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.63\" y1=\"62.63\" x2=\"154.05\" y2=\"215\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.05\" y1=\"215\" x2=\"306.42\" y2=\"123.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.63\" y1=\"62.63\" x2=\"306.42\" y2=\"123.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"62.63\" x2=\"306.42\" y2=\"123.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"367.37\" y1=\"215\" x2=\"306.42\" y2=\"123.58\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.63\" y1=\"62.63\" x2=\"367.37\" y2=\"215\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"209.00\" y1=\"158.62\" x2=\"221.00\" y2=\"158.62\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"298.80\" y1=\"209.00\" x2=\"298.80\" y2=\"221.00\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M215,197 A18,18 0 0,1 227.73,202.27\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M230.56,199.44 A22,22 0 0,1 237,215\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"62.63\" cy=\"62.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.63\" y=\"58.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.63\" cy=\"215\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.63\" y=\"230\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"215\" cy=\"215\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"211\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"215\" cy=\"62.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"221\" y=\"57.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"154.05\" cy=\"215\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150.05\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"306.42\" cy=\"123.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"313.42\" y=\"126.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"367.37\" cy=\"215\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"372.37\" y=\"231\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><circle cx=\"265.79\" cy=\"164.21\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"269.79\" y=\"184.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">0</tspan></text></svg>",
          "caption": "第（2）问：在 $BC$ 延长线上取 $CN=CD=3$，把 $AF+DF$ 拉直为 $AN$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "取 $CN=CD$（蓝短刻度）、连蓝虚线 $NF$ 与蓝阴影 $\\triangle CDF$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "绿阴影 $\\triangle CNF$（与 $\\triangle CDF$ 全等）及相等的 $45^\\circ$ 角弧"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "连接 $AN$（最短路径），与射线 $CF$ 交于点 $F_0$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问问题 2 误把“延长 $BA$ 到点 $M$”做成“延长 $AB$（向下延长）到点 $M$”，向下延长时 $AM=AB+BM$ 不等于 $EC=BE-BC$，证不出全等。",
        "第（2）问算出最短距离 $AN=3\\sqrt{5}$ 后直接当成最终答案，忘记加上固定边 $AD=3$。"
      ],
      "summary": "正方形配外角平分线和 $90^\\circ$ 动角：在射线 $BA$ 上取 $BM=BE$ 构造 ASA 全等；遇到角平分线上的动点求折线和最小值，沿角平分线把一条邻边对折到另一边，再用勾股定理算两点间线段长。",
      "check": "检验第（2）问交点 $F_0$ 确实能由射线 $BC$ 上的点 $E$ 达到：过点 $F_0$ 作 $F_0Q\\perp BC$ 延长线于点 $Q$，设 $CQ=QF_0=a$（因为 $\\angle NCF=45^\\circ$）。在边 $BC$ 上取点 $E_0$ 使 $BE_0=1$，则 $CE_0=2$；取 $a=1$ 时，$BQ=4$，$E_0Q=3$，$QF_0=1$。算得 $AE_0^2=3^2+1^2=10$，$E_0F_0^2=3^2+1^2=10$，$AF_0^2=4^2+(3-1)^2=20=AE_0^2+E_0F_0^2$，满足 $\\angle AE_0F_0=90^\\circ$；且 $AF_0=\\sqrt{20}=2\\sqrt{5}$，$DF_0=\\sqrt{1^2+2^2}=\\sqrt{5}$，$AF_0+DF_0=3\\sqrt{5}=AN$，最值确实可取到。"
    }
  }
};