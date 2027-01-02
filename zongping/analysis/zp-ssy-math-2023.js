/* 2023年山东省实验中学推荐生招生考试数学试题 · 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-ssy-math-2023"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程根的定义（降次法）",
          "content": "若 $a$ 是方程 $x^2+px+q=0$ 的根，则 $a^2+pa+q=0$，由此可得到 $a^2=-pa-q$ 或 $a^2+pa=-q$。当待求式含有 $a^3$、$a^2$ 等高次项时，用方程本身把高次降为一次，可以避免直接用求根公式计算复杂根式。"
        },
        {
          "name": "一元二次方程根与系数的关系（韦达定理）",
          "content": "若一元二次方程 $Ax^2+Bx+C=0$（$A\\ne 0$，且 $\\Delta\\ge 0$）的两个实数根为 $a, b$，则两根之和 $a+b=-\\dfrac{B}{A}$，两根之积 $ab=\\dfrac{C}{A}$。题中同时出现两个根且可凑出 $a+b$ 或 $ab$ 时直接使用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+x-2020=0$",
          "m": "把根 $a$ 代入方程立得 $a^2+a=2020$，正好可以用来对 $a^3+a^2$ 降次。",
          "at": [
            [
              1,
              "$a^2+a-2020=0$"
            ]
          ]
        },
        {
          "q": "两个实数根",
          "m": "$a, b$ 是同一方程的两根，可直接用韦达定理写出 $a+b=-1$。",
          "at": [
            [
              1,
              "$a+b=-\\dfrac{1}{1}=-1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a^3+a^2+3a+2023b$",
          "m": "先提取公因式降次，再合并 $a$ 的同类项，看能否和 $2023b$ 凑成 $2023(a+b)$。"
        }
      ],
      "idea": "不解方程，先由根的定义写出 $a^2+a=2020$，由韦达定理写出 $a+b=-1$；再把 $a^3+a^2$ 改写成 $a(a^2+a)$ 降次，合并后恰好出现 $2023(a+b)$，整体代入即得答案。",
      "steps": [
        {
          "title": "由根的定义与韦达定理列出两个基本关系",
          "work": [
            "先验证判别式：$\\Delta=1^2-4\\times 1\\times(-2020)=8081>0$，方程确有两个不相等的实数根",
            "$\\because a$ 是方程 $x^2+x-2020=0$ 的实数根，将 $x=a$ 代入方程得 $a^2+a-2020=0$",
            "$\\therefore a^2+a=2020$",
            "$\\because a, b$ 是方程 $x^2+x-2020=0$ 的两个实数根",
            "$\\therefore$ 由根与系数的关系得 $a+b=-\\dfrac{1}{1}=-1$"
          ],
          "why": "直接解方程会出现 $\\sqrt{8081}$，运算极其繁琐；先列出 $a^2+a$ 和 $a+b$ 两个简洁恒等式，为后续降次和整体代入做准备。"
        },
        {
          "title": "提取公因式降次并整体代入求值",
          "work": [
            "$a^3+a^2+3a+2023b=a(a^2+a)+3a+2023b$（前两项提取公因式 $a$）",
            "$=2020a+3a+2023b$（将 $a^2+a=2020$ 代入）",
            "$=2023a+2023b$（合并同类项 $2020a+3a=2023a$）",
            "$=2023(a+b)$（提取公因式 $2023$）",
            "$=2023\\times(-1)=-2023$（将 $a+b=-1$ 代入）"
          ],
          "why": "观察到待求式前两项 $a^3+a^2=a(a^2+a)$ 与 $a^2+a=2020$ 精准契合，代入后系数 $2020+3=2023$ 又恰好与 $2023b$ 的系数相同。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$=2023\\times(-1)=-2023$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $2020+3$ 错算成 $2024$，又漏掉 $a+b=-1$ 中的负号，才会错选 A。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "合并系数时误算 $2020+3=2024$，得出 $-2024$，实际 $2020+3=2023$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把两根之和 $a+b=-\\dfrac{b_{\\text{系}}}{a_{\\text{系}}}=-1$ 的负号漏掉，误算成 $2023\\times 1=2023$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "降次化简为 $2023(a+b)=2023\\times(-1)=-2023$，完全正确。"
        }
      ],
      "check": "也可用 $a^2=2020-a$ 逐步降次：$a^3+a^2=a(2020-a)+a^2=2020a$，于是原式 $=2020a+3a+2023b=2023(a+b)=-2023$，结果一致。",
      "pitfalls": [
        "用韦达定理写 $a+b=-\\dfrac{B}{A}$ 时忘记前面的负号，容易错写成 $a+b=1$ 而误选 C。",
        "习惯性地用求根公式硬算 $a, b$，既耗时又极易在三次方展开中出错；见到高次根式求值应优先想“方程降次”。"
      ],
      "summary": "遇到“已知两根求高次不对称代数式的值”，固定套路是：先用方程降次把高次项化为一次项，再合并凑出 $a+b$ 或 $ab$ 整体代入。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "二次根式的化简与非负性",
          "content": "形如 $\\sqrt{a}$ 的二次根式要求被开方数 $a\\ge 0$。当 $A, B$ 是整数时，必须满足 $A\\ge 0$、$B\\ge 0$，特别要注意 $0$ 也是整数，不能遗漏 $A=0$ 或 $B=0$ 的情形。"
        },
        {
          "name": "有理数与无理数的性质（平方法判定完全平方数）",
          "content": "若非负整数 $k$ 的算术平方根 $\\sqrt{k}$ 是有理数，则 $k$ 必是完全平方数。当等式中只剩一个无理根号与整数相等时，可借此确定被开方数的结构。"
        }
      ],
      "keys": [
        {
          "q": "整数 $A, B$",
          "m": "$A, B$ 不仅可以是正整数，也可以取 $0$（因为 $\\sqrt{0}=0$ 有意义），切忌当成“正整数”。",
          "at": [
            [
              1,
              "$\\therefore A, B$ 为非负整数"
            ],
            [
              3,
              "$\\therefore n$ 的全部非负整数取值为 $0, 1, 2, 3, 4$"
            ]
          ]
        },
        {
          "q": "$\\sqrt{A}+2\\sqrt{B}=\\sqrt{128}$",
          "m": "先把 $\\sqrt{128}$ 化成最简二次根式 $8\\sqrt{2}$，再通过移项平方证明 $\\sqrt{B}$ 与 $\\sqrt{A}$ 都必是 $\\sqrt{2}$ 的非负整数倍。",
          "at": [
            [
              1,
              "$\\sqrt{128}=\\sqrt{64\\times 2}=8\\sqrt{2}$"
            ],
            [
              2,
              "$\\sqrt{A}=8\\sqrt{2}-2\\sqrt{B}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "整数对 $(A, B)$ 的个数",
          "m": "求出满足条件的非负整数解的组数，每一组 $(m, n)$ 唯一对应一对有序整数 $(A, B)$。"
        }
      ],
      "idea": "先将 $\\sqrt{128}$ 化简为 $8\\sqrt{2}$，利用移项平方严格证明 $2B$ 是完全平方数，从而令 $\\sqrt{B}=n\\sqrt{2}$、$\\sqrt{A}=m\\sqrt{2}$（$m, n$ 为非负整数），把原方程转化为不定方程 $m+2n=8$，再逐一枚举非负整数解。",
      "steps": [
        {
          "title": "化简等式右边并明确 $A, B$ 的范围",
          "work": [
            "$\\because \\sqrt{A}$ 与 $\\sqrt{B}$ 均有意义，且 $A, B$ 为整数",
            "$\\therefore A, B$ 为非负整数（即 $A\\ge 0$，$B\\ge 0$）",
            "$\\sqrt{128}=\\sqrt{64\\times 2}=8\\sqrt{2}$，故原方程可写为 $\\sqrt{A}+2\\sqrt{B}=8\\sqrt{2}$"
          ],
          "why": "先把右边化为最简二次根式，看清方程的结构，同时先标明非负整数范围，避免漏掉 $0$。"
        },
        {
          "title": "严密证明 $\\sqrt{A}$、$\\sqrt{B}$ 必为 $\\sqrt{2}$ 的非负整数倍",
          "work": [
            "移项得 $\\sqrt{A}=8\\sqrt{2}-2\\sqrt{B}$",
            "两边同时平方：$A=(8\\sqrt{2}-2\\sqrt{B})^2=128+4B-32\\sqrt{2B}$",
            "整理得 $32\\sqrt{2B}=128+4B-A$，即 $\\sqrt{2B}=\\dfrac{128+4B-A}{32}$",
            "$\\because A, B$ 都是整数，$\\therefore \\dfrac{128+4B-A}{32}$ 是有理数，故 $\\sqrt{2B}$ 是有理数",
            "$\\because 2B$ 是非负偶整数，其算术平方根为有理数，必为非负偶数，设 $\\sqrt{2B}=2n$（$n$ 为非负整数）",
            "平方得 $2B=4n^2$，即 $B=2n^2$，从而 $\\sqrt{B}=n\\sqrt{2}$",
            "代回原方程得 $\\sqrt{A}=8\\sqrt{2}-2n\\sqrt{2}=(8-2n)\\sqrt{2}$，设 $m=8-2n$，则 $A=2m^2$"
          ],
          "why": "仅凭直觉说“$\\sqrt{A}$、$\\sqrt{B}$ 与 $\\sqrt{2}$ 是同类二次根式”不够严谨；移项平方后分离出 $\\sqrt{2B}$，一步就能从有理数性质严格推出 $B=2n^2$。"
        },
        {
          "title": "列举非负整数解并统计整数对个数",
          "work": [
            "$\\because \\sqrt{A}=(8-2n)\\sqrt{2}\\ge 0$，$\\therefore 8-2n\\ge 0$，即 $0\\le n\\le 4$",
            "$\\therefore n$ 的全部非负整数取值为 $0, 1, 2, 3, 4$，共 $5$ 个",
            "当 $n=0$ 时，$m=8$，$A=2\\times 8^2=128$，$B=0$，得 $(128, 0)$",
            "当 $n=1$ 时，$m=6$，$A=2\\times 6^2=72$，$B=2$，得 $(72, 2)$",
            "当 $n=2$ 时，$m=4$，$A=2\\times 4^2=32$，$B=8$，得 $(32, 8)$",
            "当 $n=3$ 时，$m=2$，$A=2\\times 2^2=8$，$B=18$，得 $(8, 18)$",
            "当 $n=4$ 时，$m=0$，$A=0$，$B=2\\times 4^2=32$，得 $(0, 32)$",
            "综上，满足条件的整数对 $(A, B)$ 共有 $5$ 组"
          ],
          "why": "逐一代入算出具体数值，既能确保不重不漏，又能直接代回原式检验。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "共有 $5$ 组"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "非负整数 $n\\in\\{0, 1, 2, 3, 4\\}$ 对应 $(128,0)$、$(72,2)$、$(32,8)$、$(8,18)$、$(0,32)$ 共 $5$ 组整数对。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若只漏掉了 $(0, 32)$ 或 $(128, 0)$ 其中之一，就会误数成 $4$ 组。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把题目里的“整数”错看成“正整数”，同时丢掉含 $0$ 的 $(128,0)$ 和 $(0,32)$，就会错选 $3$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误把 $(A, B)$ 当作无序数对合并，或者漏解，才会得到 $2$。"
        }
      ],
      "check": "逐一代回原式：$\\sqrt{128}+0=8\\sqrt{2}$；$\\sqrt{72}+2\\sqrt{2}=6\\sqrt{2}+2\\sqrt{2}=8\\sqrt{2}$；$\\sqrt{32}+2\\sqrt{8}=4\\sqrt{2}+4\\sqrt{2}=8\\sqrt{2}$；$\\sqrt{8}+2\\sqrt{18}=2\\sqrt{2}+6\\sqrt{2}=8\\sqrt{2}$；$0+2\\sqrt{32}=8\\sqrt{2}$，全部成立。",
      "pitfalls": [
        "最常见的失分点是把“整数”看成“正整数”，忘记 $0$ 也是整数，从而漏掉 $(128, 0)$ 和 $(0, 32)$，错选 C。",
        "把 $2\\sqrt{B}$ 中的系数 $2$ 忘记带入，误列成 $m+n=8$，会导致计数偏大。"
      ],
      "summary": "处理 $\\sqrt{A}+k\\sqrt{B}=c\\sqrt{d}$ 型整数解问题：先移项平方证出被开方数是 $d$ 乘完全平方数，再化为一次非负整数不定方程枚举，特别留心 $0$ 是否符合题意。"
    },
    "3": {
      "answer": "A",
      "knowledge": [
        {
          "name": "三角形中位线定理",
          "content": "连接三角形两边中点的线段平行于第三边，且等于第三边的一半。当题目出现“动点是某条线段的中点”时，取另一条含定点的线段的中点，就能构造中位线把动点轨迹转化为定圆（弧）。"
        },
        {
          "name": "弧长公式",
          "content": "半径为 $R$、圆心角为 $n^\\circ$ 的圆弧长为 $l=\\dfrac{n\\pi R}{180}$。已知弧长和圆心角即可反求半径。"
        }
      ],
      "keys": [
        {
          "q": "$P$ 为 $BC$ 中点",
          "m": "$B$ 是定点、$C$ 是圆弧上的动点；取定线段 $OB$ 的中点 $M$，连 $PM$、$OC$，立即得到中位线 $PM=\\dfrac{1}{2}OC$。",
          "at": [
            [
              1,
              "$\\therefore PM$ 是 $\\triangle OBC$ 的中位线"
            ]
          ]
        },
        {
          "q": "$\\angle AOB=120^\\circ$",
          "m": "当点 $C$ 沿弧从 $B$ 运动到 $A$ 时，半径 $OC$ 绕 $O$ 旋转 $120^\\circ$，因 $PM\\parallel OC$，线段 $PM$ 也绕定点 $M$ 旋转 $120^\\circ$。",
          "at": [
            [
              2,
              "圆心角为 $120^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $P$ 所经过的路径长为 $\\pi$",
          "m": "将轨迹弧长表达式等于 $\\pi$，列方程即可求出半径 $r$。",
          "at": [
            [
              3,
              "$\\dfrac{\\pi r}{3}=\\pi$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$OA$ 的长",
          "m": "即扇形 $OBA$ 的半径 $r$。"
        }
      ],
      "idea": "取 $OB$ 的中点 $M$，利用中位线性质得出 $PM=\\dfrac{1}{2}OC=\\dfrac{1}{2}r$ 且 $PM\\parallel OC$，从而确定点 $P$ 的轨迹是以 $M$ 为圆心、$\\dfrac{1}{2}r$ 为半径、圆心角为 $120^\\circ$ 的圆弧，最后由弧长公式求 $r$。",
      "steps": [
        {
          "title": "构造中位线，确定动点 $P$ 的轨迹半径",
          "work": [
            "设扇形 $OBA$ 的半径 $OA=OB=OC=r$",
            "取 $OB$ 的中点 $M$（$M$ 为定点），连接 $OC$、$PM$",
            "$\\because M$ 是 $OB$ 中点，$P$ 是 $BC$ 中点",
            "$\\therefore PM$ 是 $\\triangle OBC$ 的中位线",
            "$\\therefore PM=\\dfrac{1}{2}OC=\\dfrac{1}{2}r$（定值），且 $PM\\parallel OC$"
          ],
          "why": "点 $P$ 是动线段 $BC$ 的中点，而点 $C$ 到定点 $O$ 的距离恒为 $r$，取 $OB$ 中点 $M$ 可把“动点到定点定长”的性质减半传递给 $P$。"
        },
        {
          "title": "确定动点 $P$ 轨迹的起点、终点与圆心角",
          "work": [
            "当点 $C$ 位于起点 $B$ 时，中点 $P$ 与点 $B$ 重合，此时 $MP$ 沿 $MB$ 方向",
            "当点 $C$ 位于终点 $A$ 时，中点 $P$ 到达弦 $AB$ 的中点 $P'$，此时 $MP'\\parallel OA$",
            "$\\because PM\\parallel OC$，点 $C$ 沿 $\\widehat{BA}$ 从 $B$ 运动到 $A$ 时，半径 $OC$ 绕点 $O$ 旋转了 $\\angle AOB=120^\\circ$",
            "$\\therefore$ 线段 $MP$ 绕定点 $M$ 也同向旋转了 $120^\\circ$",
            "$\\therefore$ 点 $P$ 的运动轨迹是以 $M$ 为圆心、半径 $R'=\\dfrac{1}{2}r$、圆心角为 $120^\\circ$ 的圆弧 $\\widehat{BP'}$"
          ],
          "why": "确定圆弧轨迹必须同时找清三要素：圆心（定点 $M$）、半径（定长 $\\dfrac{1}{2}r$）和圆心角（旋转角 $120^\\circ$）。"
        },
        {
          "title": "代入弧长公式求解 $OA$",
          "work": [
            "点 $P$ 经过的路径长为 $l=\\dfrac{120\\times\\pi\\times\\dfrac{1}{2}r}{180}=\\dfrac{\\pi r}{3}$",
            "由题意知路径长为 $\\pi$，故 $\\dfrac{\\pi r}{3}=\\pi$",
            "解得 $r=3$，即 $OA=3$"
          ],
          "why": "也可以直接从位似角度理解：以定点 $B$ 为位似中心、位似比为 $\\dfrac{1}{2}$，点 $C$ 对应点 $P$，故点 $P$ 的路径长是 $\\widehat{AB}$ 长度 $\\dfrac{2\\pi r}{3}$ 的一半，同样得 $\\dfrac{\\pi r}{3}=\\pi$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "解得 $r=3$，即 $OA=3$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "轨迹半径为 $\\dfrac{r}{2}$、圆心角为 $120^\\circ$，由 $\\dfrac{120\\pi(r/2)}{180}=\\pi$ 解得 $OA=r=3$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若 $OA=4$，则点 $P$ 的路径长为 $\\dfrac{4\\pi}{3}\\ne\\pi$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若误把弧长公式记成 $\\dfrac{n\\pi R}{360}$（少了系数 $2$），会算出 $\\dfrac{\\pi r}{6}=\\pi\\Rightarrow r=6$ 而错选 C。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $OA=8$，则点 $P$ 的路径长为 $\\dfrac{8\\pi}{3}\\ne\\pi$。"
        }
      ],
      "check": "当 $r=3$ 时，扇形外弧 $\\widehat{AB}$ 的长为 $\\dfrac{120\\pi\\times 3}{180}=2\\pi$；中点 $P$ 由点 $C$ 以 $B$ 为中心缩小为 $\\dfrac{1}{2}$ 得到，其路径长恰为 $\\dfrac{1}{2}\\times 2\\pi=\\pi$，吻合。",
      "pitfalls": [
        "误以为动点 $P$ 沿直线运动，算出起点 $B$ 到终点 $P'$ 的直线段长度而非圆弧长度。",
        "把弧长公式 $l=\\dfrac{n\\pi R}{180}$ 和扇形面积公式分母 $360$ 混淆，算出 $r=6$ 而错选 C。"
      ],
      "summary": "“瓜豆原理”中点模型：定点连圆上动点，其中点的轨迹一定是半径减半、圆心角相同的圆弧，路径长等于主动点路径长的一半。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><path d=\"M80.0,195.0 A145.0,145.0 0 0,1 297.5,69.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"225.0\" y1=\"195.0\" x2=\"80.0\" y2=\"195.0\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"225.0\" y1=\"195.0\" x2=\"297.5\" y2=\"69.4\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"80.0\" y1=\"195.0\" x2=\"187.5\" y2=\"54.9\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"80.0\" y1=\"195.0\" x2=\"297.5\" y2=\"69.4\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><line x1=\"225.0\" y1=\"195.0\" x2=\"187.5\" y2=\"54.9\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/><line x1=\"152.5\" y1=\"195.0\" x2=\"133.7\" y2=\"125.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/><line x1=\"152.5\" y1=\"195.0\" x2=\"188.8\" y2=\"132.2\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><path d=\"M80.0,195.0 A72.5,72.5 0 0,1 188.8,132.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.2\" stroke-dasharray=\"6 4\"/><path d=\"M201.0,195.0 A24,24 0 0,1 237.0,174.2\" fill=\"none\" stroke=\"#6b7280\" stroke-width=\"1.2\"/><path d=\"M134.5,195.0 A18,18 0 0,1 161.5,179.4\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><circle cx=\"152.5\" cy=\"195.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"133.7\" cy=\"125.0\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"188.8\" cy=\"132.2\" r=\"3.0\" fill=\"#e11d48\"/><circle cx=\"187.5\" cy=\"54.9\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"234.0\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"68.0\" y=\"209.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"310.5\" y=\"65.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"183.5\" y=\"43.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"152.5\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">M</text><text x=\"120.7\" y=\"116.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"186.8\" y=\"122.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P'</text><text x=\"193.0\" y=\"170.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#6b7280\" text-anchor=\"middle\">120°</text><text x=\"127.5\" y=\"173.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#e11d48\" text-anchor=\"middle\">120°</text></svg>",
          "caption": "取 $OB$ 中点 $M$，连接 $OC$、$PM$，由中位线知 $PM=\\dfrac{1}{2}OC$ 且 $PM\\parallel OC$，点 $P$ 的轨迹是以 $M$ 为圆心、$\\dfrac{1}{2}OA$ 为半径、圆心角为 $120^\\circ$ 的红色圆弧 $\\widehat{BP'}$。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "半径 $OC$ 与中位线 $PM$（$PM=\\frac{1}{2}OC$，$PM\\parallel OC$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "点 $P$ 运动轨迹圆弧 $\\widehat{BP'}$（圆心 $M$，圆心角 $120^\\circ$）"
            }
          ]
        }
      ]
    },
    "4": {
      "answer": "ABC",
      "knowledge": [
        {
          "name": "折叠（轴对称）的核心性质",
          "content": "图形沿折痕翻折后，对应边相等、对应角相等，且折痕所在直线是对应点连线的垂直平分线。本题中 $EB=EP$、$\\angle EPG=\\angle EBC=90^\\circ$、折痕 $EF$ 垂直平分 $BP$。"
        },
        {
          "name": "正方形中的“半角模型”与截长补短",
          "content": "在正方形 $ABCD$ 中，当从顶点 $B$ 引出角平分线或折叠形成等角时，过 $B$ 作垂线 $BN\\perp PG$，可依次证出 $\\triangle BAP\\cong\\triangle BNP$（AAS）与 $\\text{Rt}\\triangle BNH\\cong\\text{Rt}\\triangle BCH$（HL），立即得出 $PH=AP+CH$ 与 $\\angle PBH=45^\\circ$。"
        },
        {
          "name": "对角线互相垂直的四边形面积公式",
          "content": "若凸四边形的两条对角线互相垂直，长分别为 $d_1, d_2$，则其面积 $S=\\dfrac{1}{2}d_1 d_2$。本题四边形 $BEPM$ 的对角线 $BP\\perp EM$，可直接套用此公式。"
        }
      ],
      "keys": [
        {
          "q": "正方形纸片 $ABCD$",
          "m": "四边相等、四角都是 $90^\\circ$，由 $BA=BC$ 可以把左边的全等传递到右边构造 HL 全等。",
          "at": [
            [
              2,
              "$\\therefore BA=BC$"
            ]
          ]
        },
        {
          "q": "沿 $EF$ 折叠，使点 $B$ 落在 $AD$ 边的点 $P$ 处",
          "m": "由轴对称得 $EB=EP$、$\\angle EPG=\\angle EBC=90^\\circ$，且折痕 $EF$ 垂直平分 $BP$。",
          "at": [
            [
              1,
              "$EB=EP$，$\\angle EPG=\\angle EBC=90^\\circ$"
            ],
            [
              3,
              "$EF$ 垂直平分 $BP$"
            ]
          ]
        },
        {
          "q": "$BH$ 交 $EF$ 于点 $M$",
          "m": "点 $M$ 在 $BP$ 的垂直平分线 $EF$ 上，因此 $MP=MB$，结合 $\\angle PBH=45^\\circ$ 即可推出 $\\triangle BPM$ 是等腰直角三角形。",
          "at": [
            [
              3,
              "$\\therefore MP=MB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列结论正确的有",
          "m": "不定项选择题，须对 A、B、C、D 逐一严格证明或计算，选出全部正确项。"
        }
      ],
      "idea": "先用折叠得等腰 $\\triangle EBP$ 和直角 $\\angle EPG$，利用等角的余角相等证 A；再作 $BN\\perp PG$ 构造两组全等证 B 并导出半角 $\\angle PBH=45^\\circ$；接着结合折痕垂直平分 $BP$ 证 $\\triangle BPM$ 为等腰直角三角形判断 C；最后利用勾股定理求出边长与对角线 $BP, EM$ 算出 $S_{\\text{四边形}BEPM}$ 判断 D。",
      "steps": [
        {
          "title": "判断 A：利用等腰三角形与余角关系证角平分线",
          "work": [
            "由折叠性质得 $EB=EP$，$\\angle EPG=\\angle EBC=90^\\circ$",
            "$\\because EB=EP$，$\\therefore \\angle EBP=\\angle EPB$（等边对等角）",
            "在 $\\text{Rt}\\triangle ABP$ 中，$\\angle A=90^\\circ$，$\\therefore \\angle APB=90^\\circ-\\angle ABP=90^\\circ-\\angle EBP$",
            "又 $\\because \\angle EPG=90^\\circ$，$\\therefore \\angle BPG=90^\\circ-\\angle EPB$",
            "$\\therefore \\angle APB=\\angle BPG$（等量代换），即 $PB$ 平分 $\\angle APG$，故 A 正确"
          ],
          "why": "要证 $PB$ 平分 $\\angle APG$，只要把 $\\angle APB$ 和 $\\angle BPG$ 都改写成 $90^\\circ$ 减去相等的角。"
        },
        {
          "title": "判断 B：作垂线 $BN\\perp PG$ 证两次三角形全等",
          "work": [
            "过点 $B$ 作 $BN\\perp PG$，垂足为 $N$",
            "在 $\\triangle BAP$ 和 $\\triangle BNP$ 中：$\\angle A=\\angle BNP=90^\\circ$，$\\angle APB=\\angle NPB$（第 1 步已证），$BP=BP$",
            "$\\therefore \\triangle BAP\\cong\\triangle BNP$（AAS），故 $AP=PN$，$BA=BN$",
            "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore BA=BC$，$\\angle C=90^\\circ$，从而 $BN=BC$",
            "在 $\\text{Rt}\\triangle BNH$ 和 $\\text{Rt}\\triangle BCH$ 中：$BH=BH$，$BN=BC$",
            "$\\therefore \\text{Rt}\\triangle BNH\\cong\\text{Rt}\\triangle BCH$（HL），故 $NH=CH$",
            "又 $\\angle BPH=\\angle BPA<90^\\circ$，$\\angle BHP=\\angle BHC<90^\\circ$，点 $N$ 在线段 $PH$ 上",
            "$\\therefore PH=PN+NH=AP+CH$，故 B 正确"
          ],
          "why": "见到“角平分线 + 一侧已有直角（$BA\\perp AP$）”，第一反应就是向角的另一边作垂线 $BN\\perp PG$，立刻把 $BA$ 搬过去与 $BC$ 对接。"
        },
        {
          "title": "判断 C：导出 $\\angle PBH=45^\\circ$ 并证等腰直角三角形",
          "work": [
            "由第 2 步的两组全等得 $\\angle ABP=\\angle NBP$，$\\angle CBH=\\angle NBH$",
            "$\\because \\angle ABP+\\angle NBP+\\angle NBH+\\angle CBH=\\angle ABC=90^\\circ$",
            "$\\therefore 2(\\angle NBP+\\angle NBH)=90^\\circ$，即 $\\angle PBH=45^\\circ$，亦即 $\\angle PBM=45^\\circ$",
            "由折叠性质知，折痕 $EF$ 垂直平分 $BP$；又点 $M$ 在 $EF$ 上，$\\therefore MP=MB$",
            "$\\therefore \\angle BPM=\\angle PBM=45^\\circ$，于是 $\\angle PMB=180^\\circ-45^\\circ-45^\\circ=90^\\circ$",
            "$\\therefore \\triangle BPM$ 是以 $BP$ 为斜边的等腰直角三角形，故 $BP=\\sqrt{2}BM$，C 正确"
          ],
          "why": "要证 $BP=\\sqrt{2}BM$，最直接的思路就是证明 $\\triangle BPM$ 是等腰直角三角形（且 $\\angle PMB=90^\\circ$）。"
        },
        {
          "title": "判断 D：用勾股定理与对角线垂直公式求四边形 $BEPM$ 面积",
          "work": [
            "已知 $BE=\\dfrac{10}{3}$，$AP=2$；由折叠知 $EP=BE=\\dfrac{10}{3}$",
            "在 $\\text{Rt}\\triangle EAP$ 中，$AE=\\sqrt{EP^2-AP^2}=\\sqrt{\\left(\\dfrac{10}{3}\\right)^2-2^2}=\\sqrt{\\dfrac{100}{9}-\\dfrac{36}{9}}=\\sqrt{\\dfrac{64}{9}}=\\dfrac{8}{3}$",
            "正方形边长 $AB=AE+BE=\\dfrac{8}{3}+\\dfrac{10}{3}=6$",
            "在 $\\text{Rt}\\triangle BAP$ 中，$BP=\\sqrt{AB^2+AP^2}=\\sqrt{6^2+2^2}=\\sqrt{40}=2\\sqrt{10}$",
            "设 $BP$ 与 $EF$ 交于点 $O$；因 $EF$ 垂直平分 $BP$，故 $BP\\perp EM$ 且 $BO=PO=\\dfrac{1}{2}BP=\\sqrt{10}$",
            "在 $\\text{Rt}\\triangle EOP$ 中，$EO=\\sqrt{EP^2-PO^2}=\\sqrt{\\dfrac{100}{9}-10}=\\sqrt{\\dfrac{10}{9}}=\\dfrac{\\sqrt{10}}{3}$",
            "在等腰直角 $\\triangle BPM$ 中，$MO$ 是斜边上的高（中线），故 $MO=\\dfrac{1}{2}BP=\\sqrt{10}$",
            "点 $E, M$ 分别在直线 $BP$ 两侧，故 $EM=EO+MO=\\dfrac{\\sqrt{10}}{3}+\\sqrt{10}=\\dfrac{4\\sqrt{10}}{3}$",
            "$\\therefore S_{\\text{四边形}BEPM}=\\dfrac{1}{2}BP\\cdot EM=\\dfrac{1}{2}\\times 2\\sqrt{10}\\times\\dfrac{4\\sqrt{10}}{3}=\\dfrac{40}{3}\\ne\\dfrac{44}{3}$",
            "故选项 D 错误，本题正确选项为 A、B、C"
          ],
          "why": "四边形 $BEPM$ 的两条对角线 $BP$ 和 $EM$ 恰好互相垂直，分别算出 $BP$、$EO$、$MO$ 就能一步算出面积，比拆成坐标或梯形快得多。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "故选项 D 错误，本题正确选项为 A、B、C"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $EB=EP$ 得 $\\angle EBP=\\angle EPB$，再利用 $\\angle A=\\angle EPG=90^\\circ$ 及等角的余角相等，得 $\\angle APB=\\angle BPG$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "作 $BN\\perp PG$ 后，由 $\\triangle BAP\\cong\\triangle BNP$（AAS）得 $AP=PN$，由 $\\text{Rt}\\triangle BNH\\cong\\text{Rt}\\triangle BCH$（HL）得 $CH=NH$，相加即 $PH=AP+CH$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由全等得 $\\angle PBH=45^\\circ$，又由折叠对称得 $MP=MB$，故 $\\triangle BPM$ 为等腰直角三角形，$BP=\\sqrt{2}BM$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "算得正方形边长 $AB=6$，$BP=2\\sqrt{10}$，$EO=\\dfrac{\\sqrt{10}}{3}$，$MO=\\sqrt{10}$，因此 $S_{\\text{四边形}BEPM}=\\dfrac{1}{2}\\times 2\\sqrt{10}\\times\\dfrac{4\\sqrt{10}}{3}=\\dfrac{40}{3}$，不是 $\\dfrac{44}{3}$。"
        }
      ],
      "check": "建系复核：设 $B(0,0), A(0,6), D(6,6), C(6,0), P(2,6), E(0,\\frac{10}{3})$。折痕 $EF$ 为 $x+3y=10$，$H(6,3)$，直线 $BH: y=\\frac{1}{2}x$ 与 $EF$ 交于 $M(4,2)$。用鞋带公式算 $B(0,0), E(0,\\frac{10}{3}), P(2,6), M(4,2)$ 面积得 $\\dfrac{40}{3}$，且 $PH=\\sqrt{4^2+3^2}=5=2+3=AP+CH$，全部吻合。",
      "pitfalls": [
        "求 $S_{\\text{四边形}BEPM}$ 时容易忘记除以 $2$，或错把 $EO$ 算成 $MO$，或把 $\\dfrac{100}{9}-10=\\dfrac{10}{9}$ 算错导致误判 D 正确。",
        "不定项选择题看到前面 A、B、C 都对时容易凭感觉把 D 也选上，遇到具体数值选项必须动笔算到底。"
      ],
      "summary": "正方形一角折到对边上的经典综合题，核心一条龙是：折叠等腰 $\\to$ 角平分线 $\\to$ 作垂线证双全等 $\\to$ 半角 $45^\\circ$ $\\to$ 折痕交点出等腰直角三角形与对角线垂直筝形。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 325 280\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><polygon points=\"55.0,245.0 55.0,135.0 121.0,47.0 187.0,179.0\" fill=\"#fef3c7\" fill-opacity=\"0.7\" stroke=\"none\"/><line x1=\"55.0\" y1=\"47.0\" x2=\"253.0\" y2=\"47.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"47.0\" x2=\"55.0\" y2=\"245.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"253.0\" y1=\"47.0\" x2=\"253.0\" y2=\"201.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"245.0\" x2=\"253.0\" y2=\"245.0\" stroke=\"#6b7280\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><line x1=\"253.0\" y1=\"201.0\" x2=\"253.0\" y2=\"245.0\" stroke=\"#6b7280\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"135.0\" x2=\"253.0\" y2=\"201.0\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"135.0\" x2=\"121.0\" y2=\"47.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"121.0\" y1=\"47.0\" x2=\"279.4\" y2=\"165.8\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"279.4\" y1=\"165.8\" x2=\"253.0\" y2=\"201.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"245.0\" x2=\"121.0\" y2=\"47.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"245.0\" x2=\"253.0\" y2=\"146.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><line x1=\"121.0\" y1=\"47.0\" x2=\"187.0\" y2=\"179.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"55.0\" y1=\"245.0\" x2=\"173.8\" y2=\"86.6\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><path d=\"M168.4,93.8 L175.6,99.2 L181.0,92.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M90.5,138.4 L98.1,140.9 L95.6,148.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M183.0,171.0 L174.9,175.0 L179.0,183.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><circle cx=\"173.8\" cy=\"86.6\" r=\"3.0\" fill=\"#e11d48\"/><circle cx=\"88.0\" cy=\"146.0\" r=\"3.0\" fill=\"#2563eb\"/><circle cx=\"187.0\" cy=\"179.0\" r=\"3.0\" fill=\"#16a34a\"/><text x=\"43.0\" y=\"43.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"263.0\" y=\"43.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"43.0\" y=\"258.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"263.0\" y=\"259.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"123.0\" y=\"37.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">P</text><text x=\"41.0\" y=\"139.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"265.0\" y=\"142.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"293.4\" y=\"170.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"265.0\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"189.0\" y=\"198.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\" text-anchor=\"middle\">M</text><text x=\"185.8\" y=\"78.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">N</text><text x=\"101.0\" y=\"164.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">O</text></svg>",
          "caption": "作 $BN\\perp PG$ 于 $N$（红虚线），证得 $\\triangle BAP\\cong\\triangle BNP$ 与 $\\text{Rt}\\triangle BNH\\cong\\text{Rt}\\triangle BCH$；折痕 $EF$ 与 $BP$ 垂直交于中点 $O$，浅黄区域即为对角线互相垂直的四边形 $BEPM$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线 $BN\\perp PG$（构造双全等）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "对角线 $BP\\perp EM$ 交于中点 $O$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "等腰直角 $\\triangle BPM$ 的直角顶点 $M$"
            }
          ]
        }
      ]
    },
    "5": {
      "answer": "AC",
      "knowledge": [
        {
          "name": "多项式恒等式的赋值法",
          "content": "如果含 $x$ 的展开式对任意实数 $x$ 都成立，可以令 $x=0$ 求常数项 $a_0$；令 $x=1$ 求全部系数和；令 $x=-1$ 求奇偶交替系数和；将后两式相加减即可分离偶次项系数和与奇次项系数和；令 $x=\\dfrac{1}{k}$ 可求带 $\\dfrac{1}{k^n}$ 权重的系数和。"
        }
      ],
      "keys": [
        {
          "q": "$(1-2x)^{2023}=a_0+a_1x+a_2x^2+a_3x^3+\\cdots+a_{2023}x^{2023}$",
          "m": "观察各选项需要的系数结构，分别代入 $x=0$、$x=1$、$x=-1$、$x=\\dfrac{1}{2}$ 即可直接求值，完全无需展开二项式。",
          "at": [
            [
              1,
              "令 $x=0$"
            ],
            [
              2,
              "令 $x=1$"
            ],
            [
              4,
              "令 $x=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$x$ 为任意实数",
          "m": "说明任何实数代入后左右两边都严格相等，保证了赋值法的合法性。",
          "at": [
            [
              2,
              "等式对任意实数 $x$ 成立"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列结论正确的有",
          "m": "逐项核对计算结果与选项中的正负号及起止项（特别是 D 项少了 $a_0$）。"
        }
      ],
      "idea": "用赋值法依次代入 $x=0$、$x=1$、$x=-1$ 与 $x=\\dfrac{1}{2}$：先求 $a_0$，再联立 $x=1$ 与 $x=-1$ 的两式加减分离奇次项与偶次项系数和，最后代入 $x=\\dfrac{1}{2}$ 并移走 $a_0$ 判断 D。",
      "steps": [
        {
          "title": "令 $x=0$ 求常数项 $a_0$（判断 A）",
          "work": [
            "在原恒等式中令 $x=0$，所有含 $x$ 的项都变为 $0$",
            "左边 $=(1-2\\times 0)^{2023}=1^{2023}=1$，右边 $=a_0$",
            "$\\therefore a_0=1$，故选项 A 正确"
          ],
          "why": "要求常数项 $a_0$，令 $x=0$ 可一次性消去全部非常数项。"
        },
        {
          "title": "令 $x=1$ 和 $x=-1$ 写出两个系数和等式",
          "work": [
            "$\\because$ 等式对任意实数 $x$ 成立",
            "令 $x=1$，得 $a_0+a_1+a_2+a_3+\\cdots+a_{2023}=(1-2)^{2023}=(-1)^{2023}=-1$ ……①",
            "令 $x=-1$，得 $a_0-a_1+a_2-a_3+\\cdots-a_{2023}=(1+2)^{2023}=3^{2023}$ ……②"
          ],
          "why": "代入 $1$ 和 $-1$ 会使偶次幂全为 $+1$、奇次幂一正一负，是分离奇偶项系数和的标准操作。"
        },
        {
          "title": "①② 两式相减与相加（判断 B、C）",
          "work": [
            "由 ① $-$ ② 得：$2(a_1+a_3+a_5+\\cdots+a_{2023})=-1-3^{2023}=-(3^{2023}+1)$",
            "两边除以 $2$：$a_1+a_3+a_5+\\cdots+a_{2023}=-\\dfrac{3^{2023}+1}{2}\\ne\\dfrac{3^{2023}+1}{2}$，故选项 B 错误",
            "由 ① $+$ ② 得：$2(a_0+a_2+a_4+\\cdots+a_{2022})=-1+3^{2023}=3^{2023}-1$",
            "两边除以 $2$：$a_0+a_2+a_4+\\cdots+a_{2022}=\\dfrac{3^{2023}-1}{2}$，故选项 C 正确"
          ],
          "why": "做减法时务必看清是“① 减 ②”还是“② 减 ①”：如果是 ② $-$ ①，左边会多出一个负号 $-2(a_1+a_3+\\cdots+a_{2023})$。"
        },
        {
          "title": "令 $x=\\dfrac{1}{2}$ 求加权系数和（判断 D）",
          "work": [
            "令 $x=\\dfrac{1}{2}$，左边 $=\\left(1-2\\times\\dfrac{1}{2}\\right)^{2023}=0^{2023}=0$",
            "右边 $=a_0+\\dfrac{a_1}{2}+\\dfrac{a_2}{2^2}+\\dfrac{a_3}{2^3}+\\cdots+\\dfrac{a_{2023}}{2^{2023}}$",
            "$\\therefore a_0+\\dfrac{a_1}{2}+\\dfrac{a_2}{2^2}+\\dfrac{a_3}{2^3}+\\cdots+\\dfrac{a_{2023}}{2^{2023}}=0$",
            "代入第 1 步求得的 $a_0=1$ 并移项，得 $\\dfrac{a_1}{2}+\\dfrac{a_2}{2^2}+\\dfrac{a_3}{2^3}+\\cdots+\\dfrac{a_{2023}}{2^{2023}}=-a_0=-1\\ne 0$",
            "故选项 D 错误，本题正确选项为 A、C"
          ],
          "why": "看到系数分母依次是 $2^1, 2^2, 2^3, \\dots, 2^{2023}$，说明 $x$ 被赋值为 $\\dfrac{1}{2}$；但必须对照看清选项是从 $a_1$ 开始，而不是从 $a_0$ 开始。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "故选项 D 错误，本题正确选项为 A、C"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "令 $x=0$ 得 $a_0=1^{2023}=1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "奇次项系数和应为 $-\\dfrac{3^{2023}+1}{2}$（为负数），选项 B 丢掉了负号（把 ② $-$ ① 的结果直接当成正的奇次项系数和）。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 ① $+$ ② 除以 $2$ 得偶次项系数和为 $\\dfrac{3^{2023}-1}{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "令 $x=\\dfrac{1}{2}$ 得到的是含 $a_0$ 的总和为 $0$，去掉 $a_0=1$ 后，从 $\\dfrac{a_1}{2}$ 开始的和应为 $-1$，不是 $0$。"
        }
      ],
      "check": "用小奇数次幂 $(1-2x)^3=1-6x+12x^2-8x^3$ 抽检：$a_0=1$；奇次项和 $-6-8=-14=-\\dfrac{3^3+1}{2}$；偶次项和 $1+12=13=\\dfrac{3^3-1}{2}$；$\\dfrac{-6}{2}+\\dfrac{12}{4}+\\dfrac{-8}{8}=-3+3-1=-1$，与结论完全吻合。",
      "pitfalls": [
        "计算奇次项系数和时用 ② $-$ ① 得到 $3^{2023}+1$，却忘了左边是 $-2(a_1+a_3+\\cdots+a_{2023})$，漏掉负号而误选 B。",
        "判断 D 时看到 $1-2\\times\\dfrac{1}{2}=0$ 就立刻选 D，忽略了选项从 $\\dfrac{a_1}{2}$ 起头、并没有包含 $a_0=1$。"
      ],
      "summary": "多项式展开式求系数和一律用赋值法（$x=0, 1, -1, \\frac{1}{k}$），落地前必查两件事：奇次项正负号和首项 $a_0$ 有没有被挖掉。"
    },
    "6": {
      "answer": "$\\dfrac{\\sqrt{2}}{2}$",
      "knowledge": [
        {
          "name": "直线 $y=x$ 的几何特征",
          "content": "直线 $y=x$ 经过原点，平分第一、三象限，与 $x$ 轴、$y$ 轴的夹角均为 $45^\\circ$，且直线上任意一点的横坐标等于纵坐标。水平线或竖直线与它相交时，天然产生 $45^\\circ$ 角，极易构造等腰直角三角形。"
        },
        {
          "name": "等腰直角三角形的边长关系",
          "content": "在含 $45^\\circ$ 角的直角三角形中，直角边 $=$ 斜边 $\\times\\dfrac{\\sqrt{2}}{2}$。利用这条关系可以把点到斜直线 $y=x$ 的垂直距离转化为容易计算的水平距离。"
        }
      ],
      "keys": [
        {
          "q": "$y=x+\\dfrac{1}{x}$",
          "m": "设点 $M$ 坐标为 $\\left(x, x+\\dfrac{1}{x}\\right)$，其纵坐标与横坐标之差恰好是 $\\dfrac{1}{x}$。",
          "at": [
            [
              1,
              "设点 $M$ 的坐标为 $\\left(x, x+\\dfrac{1}{x}\\right)$"
            ]
          ]
        },
        {
          "q": "直线 $l: y=x$",
          "m": "该直线上每一点横纵坐标相等，且与水平线夹角为 $45^\\circ$。",
          "at": [
            [
              2,
              "点 $D$ 在直线 $l: y=x$ 上"
            ]
          ]
        },
        {
          "q": "$MA\\perp y$ 轴，$MB\\perp l$",
          "m": "$MA$ 水平，长为 $|x|$；沿水平方向延长 $AM$ 交 $l$ 于 $D$，就把 $MB$ 放进了以 $MD$ 为斜边的等腰直角三角形中。",
          "at": [
            [
              1,
              "$MA=x$"
            ],
            [
              3,
              "$\\triangle MBD$ 是等腰直角三角形"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$MA\\cdot MB=$",
          "m": "分别用 $x$ 表示 $MA$ 与 $MB$，相乘时 $x$ 与 $\\dfrac{1}{x}$ 相互抵消，得到与 $M$ 位置无关的常数。"
        }
      ],
      "idea": "先看第一象限（$x>0$）：设 $M\\left(x, x+\\dfrac{1}{x}\\right)$，则 $MA=x$；向右延长 $AM$ 交直线 $l: y=x$ 于点 $D$，求出水平距离 $MD=\\dfrac{1}{x}$，再利用 $\\angle MDB=45^\\circ$ 算出 $MB=\\dfrac{\\sqrt{2}}{2x}$，相乘即得 $\\dfrac{\\sqrt{2}}{2}$；最后由中心对称说明 $x<0$ 时结果相同。",
      "steps": [
        {
          "title": "设点 $M$ 坐标并表示 $MA$（$x>0$ 情形）",
          "work": [
            "先考虑如图第一象限一支（$x>0$），设点 $M$ 的坐标为 $\\left(x, x+\\dfrac{1}{x}\\right)$",
            "$\\because MA\\perp y$ 轴于点 $A$，且 $x>0$",
            "$\\therefore$ 点 $A$ 的坐标为 $\\left(0, x+\\dfrac{1}{x}\\right)$，垂线段 $MA=x$"
          ],
          "why": "点到 $y$ 轴的距离直接等于横坐标的绝对值，先在第一象限去掉绝对值符号使推理更直观。"
        },
        {
          "title": "延长 $AM$ 交直线 $l$ 于 $D$，求水平线段 $MD$",
          "work": [
            "延长 $AM$ 交直线 $l: y=x$ 于点 $D$",
            "$\\because AD\\perp y$ 轴，$\\therefore AD\\parallel x$ 轴，点 $D$ 与点 $M$ 的纵坐标相同，均为 $x+\\dfrac{1}{x}$",
            "$\\because$ 点 $D$ 在直线 $l: y=x$ 上，$\\therefore$ 点 $D$ 的横坐标也等于纵坐标，即 $D\\left(x+\\dfrac{1}{x}, x+\\dfrac{1}{x}\\right)$",
            "$\\because x>0$，$\\therefore x+\\dfrac{1}{x}>x$，即点 $D$ 在点 $M$ 的右侧",
            "$\\therefore MD=x_D-x_M=\\left(x+\\dfrac{1}{x}\\right)-x=\\dfrac{1}{x}$"
          ],
          "why": "直接算点 $M$ 到斜线 $y=x$ 的距离需要点到直线距离公式；借助现成的水平线 $AM$ 延长交于 $D$，初中几何就能轻松把斜距转化为水平距 $MD$。"
        },
        {
          "title": "在等腰直角三角形 $MBD$ 中求 $MB$ 与乘积",
          "work": [
            "$\\because$ 直线 $l: y=x$ 与 $x$ 轴正方向夹角为 $45^\\circ$，且 $AD\\parallel x$ 轴",
            "$\\therefore \\angle MDB=45^\\circ$（两直线平行，内错角相等）",
            "又 $\\because MB\\perp l$，$\\therefore \\angle MBD=90^\\circ$，故 $\\triangle MBD$ 是等腰直角三角形",
            "$\\therefore MB=MD\\cdot\\sin 45^\\circ=\\dfrac{1}{x}\\cdot\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{2}}{2x}$",
            "$\\therefore MA\\cdot MB=x\\cdot\\dfrac{\\sqrt{2}}{2x}=\\dfrac{\\sqrt{2}}{2}$"
          ],
          "why": "把 $MA=x$ 和 $MB=\\dfrac{\\sqrt{2}}{2x}$ 相乘，$x$ 自动约掉，说明结果确实是定值。"
        },
        {
          "title": "补充验证第三象限（$x<0$）情形",
          "work": [
            "若点 $M$ 在函数图象的第三象限一支（$x<0$），由于函数 $y=x+\\dfrac{1}{x}$ 与直线 $l: y=x$ 均关于原点 $O$ 成中心对称",
            "点 $M\\left(x, x+\\dfrac{1}{x}\\right)$ 关于原点的对称点 $M'\\left(-x, -x-\\dfrac{1}{x}\\right)$ 在第一象限一支上，且到 $y$ 轴、直线 $l$ 的距离完全相等",
            "故对图象上任意一点 $M$，恒有 $MA\\cdot MB=\\dfrac{\\sqrt{2}}{2}$"
          ],
          "why": "题干说的是“图象上的任一点”，虽配图只画了第一象限，补上一句中心对称验证（或用点到直线距离公式 $MA=|x|$、$MB=\\dfrac{|x-(x+1/x)|}{\\sqrt{2}}=\\dfrac{1}{\\sqrt{2}|x|}$），解答就无懈可击。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "恒有 $MA\\cdot MB=\\dfrac{\\sqrt{2}}{2}$"
      ],
      "check": "取特值 $M(1, 2)$：$MA=1$；$M(1,2)$ 到 $y=x$ 的垂足为 $B(1.5, 1.5)$，$MB=\\sqrt{0.5^2+(-0.5)^2}=\\dfrac{\\sqrt{2}}{2}$，故 $MA\\cdot MB=1\\times\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{2}}{2}$，吻合。",
      "pitfalls": [
        "填空题其实可以先代入特殊点 $M(1, 2)$ 快速猜出定值 $\\dfrac{\\sqrt{2}}{2}$，但平时训练必须掌握“延长水平线造 $45^\\circ$ 直角三角形”的通法。",
        "计算 $MB$ 时把 $\\dfrac{MD}{\\sqrt{2}}$ 错乘成 $\\sqrt{2}MD$，会错写成 $\\sqrt{2}$；记住直角边一定小于斜边 $MD$。"
      ],
      "summary": "遇到求函数图象上动点到直线 $y=\\pm x$ 的垂线段长，记住“横平竖直拉到直线造 $45^\\circ$ 等腰直角三角形”，斜垂线立刻化为水平差（或竖直差）的 $\\dfrac{\\sqrt{2}}{2}$ 倍。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 330 295\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><line x1=\"15.0\" y1=\"220.0\" x2=\"300.6\" y2=\"220.0\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line x1=\"85.0\" y1=\"276.0\" x2=\"85.0\" y2=\"18.4\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M306.6,220.0 l-9,-3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M85.0,12.4 l-3.5,9 h7 z\" fill=\"#1f2937\"/><text x=\"302.6\" y=\"236.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><text x=\"72.0\" y=\"22.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><line x1=\"29.0\" y1=\"217.0\" x2=\"29.0\" y2=\"223.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"29.0\" y=\"235.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">-1</text><line x1=\"82.0\" y1=\"276.0\" x2=\"88.0\" y2=\"276.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"73.0\" y=\"280.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">-1</text><line x1=\"141.0\" y1=\"217.0\" x2=\"141.0\" y2=\"223.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"141.0\" y=\"235.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">1</text><line x1=\"82.0\" y1=\"164.0\" x2=\"88.0\" y2=\"164.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"73.0\" y=\"168.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">1</text><line x1=\"197.0\" y1=\"217.0\" x2=\"197.0\" y2=\"223.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"197.0\" y=\"235.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">2</text><line x1=\"82.0\" y1=\"108.0\" x2=\"88.0\" y2=\"108.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"73.0\" y=\"112.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">2</text><line x1=\"253.0\" y1=\"217.0\" x2=\"253.0\" y2=\"223.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"253.0\" y=\"235.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">3</text><line x1=\"82.0\" y1=\"52.0\" x2=\"88.0\" y2=\"52.0\" stroke=\"#1f2937\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><text x=\"73.0\" y=\"56.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">3</text><text x=\"74.0\" y=\"234.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><polygon points=\"171.8,97.1 189.9,115.1 207.9,97.1\" fill=\"#fee2e2\" fill-opacity=\"0.8\"/><line x1=\"37.4\" y1=\"267.6\" x2=\"281.0\" y2=\"24.0\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><polyline points=\"102.4,22.0 103.7,33.9 105.1,44.1 106.5,52.7 107.9,60.1 109.3,66.6 110.7,72.1 112.0,77.0 113.4,81.3 114.8,85.0 116.2,88.3 117.6,91.2 119.0,93.7 120.3,95.9 121.7,97.9 123.1,99.6 124.5,101.1 125.9,102.4 127.3,103.5 128.6,104.5 130.0,105.3 131.4,106.0 132.8,106.6 134.2,107.1 135.6,107.4 136.9,107.7 138.3,107.9 139.7,108.0 141.1,108.0 142.5,108.0 143.9,107.9 145.2,107.7 146.6,107.5 148.0,107.2 149.4,106.9 150.8,106.5 152.2,106.1 153.6,105.7 154.9,105.2 156.3,104.7 157.7,104.2 159.1,103.6 160.5,103.0 161.9,102.3 163.2,101.7 164.6,101.0 166.0,100.3 167.4,99.5 168.8,98.8 170.2,98.0 171.5,97.2 172.9,96.4 174.3,95.6 175.7,94.7 177.1,93.9 178.5,93.0 179.8,92.1 181.2,91.2 182.6,90.3 184.0,89.3 185.4,88.4 186.8,87.4 188.1,86.5 189.5,85.5 190.9,84.5 192.3,83.5 193.7,82.5 195.1,81.4 196.4,80.4 197.8,79.4 199.2,78.3 200.6,77.3 202.0,76.2 203.4,75.1 204.7,74.1 206.1,73.0 207.5,71.9 208.9,70.8 210.3,69.7 211.7,68.6 213.0,67.5 214.4,66.3 215.8,65.2 217.2,64.1 218.6,62.9 220.0,61.8 221.3,60.7 222.7,59.5 224.1,58.3 225.5,57.2 226.9,56.0 228.3,54.8 229.6,53.7 231.0,52.5 232.4,51.3 233.8,50.1 235.2,48.9 236.6,47.7 237.9,46.6 239.3,45.4 240.7,44.1 242.1,42.9 243.5,41.7 244.9,40.5 246.2,39.3 247.6,38.1 249.0,36.9 250.4,35.6 251.8,34.4 253.2,33.2 254.5,32.0 255.9,30.7 257.3,29.5 258.7,28.2 260.1,27.0 261.5,25.8 262.8,24.5 264.2,23.3 265.6,22.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.9\"/><line x1=\"171.8\" y1=\"97.1\" x2=\"85.0\" y2=\"97.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"171.8\" y1=\"97.1\" x2=\"189.9\" y2=\"115.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M92.0,97.1 L92.0,104.1 L85.0,104.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M184.9,110.2 L180.0,115.1 L184.9,120.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"171.8\" y1=\"97.1\" x2=\"207.9\" y2=\"97.1\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/><circle cx=\"207.9\" cy=\"97.1\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"221.9\" y=\"102.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">D</text><text x=\"201.9\" y=\"87.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">1/x</text><text x=\"213.9\" y=\"119.1\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#e11d48\" text-anchor=\"start\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"3\">∠MDB=45°</text><circle cx=\"171.8\" cy=\"97.1\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"85.0\" cy=\"97.1\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"189.9\" cy=\"115.1\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"163.8\" y=\"87.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"71.0\" y=\"101.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"201.9\" y=\"128.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"289.0\" y=\"36.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">l</text></svg>",
          "caption": "向右延长 $AM$ 交直线 $l: y=x$ 于点 $D\\left(x+\\dfrac{1}{x}, x+\\dfrac{1}{x}\\right)$，得水平线段 $MD=\\dfrac{1}{x}$；在等腰直角 $\\triangle MBD$ 中，$MB=\\dfrac{\\sqrt{2}}{2}MD=\\dfrac{\\sqrt{2}}{2x}$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长 $AM$ 至 $D$，水平差 $MD=\\frac{1}{x}$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "红色阴影：含 $45^\\circ$ 角的等腰直角 $\\triangle MBD$"
            }
          ]
        }
      ]
    },
    "7": {
      "answer": "10",
      "knowledge": [
        {
          "name": "平方差公式因式分解（添项拆项法）",
          "content": "形如 $x^4+3x^2+4$ 的双二次多项式，可通过配成完全平方再用平方差分解：$x^4+3x^2+4=(x^4+4x^2+4)-x^2=(x^2+2)^2-x^2=(x^2+x+2)(x^2-x+2)$。"
        },
        {
          "name": "多项式恒等定理（待定系数法）",
          "content": "如果两个关于 $x$ 的多项式对一切 $x$ 都相等，那么它们各同次项的系数必定分别相等。分式恒等式通分后，只要分母相同，分子必然恒等。"
        }
      ],
      "keys": [
        {
          "q": "$\\dfrac{10x^3+14x}{x^4+3x^2+4}=\\dfrac{mx+n}{x^2+x+2}+\\dfrac{px+q}{x^2-x+2}$",
          "m": "先乘开右边两个分母，确认它们的积正好就是左边分母 $x^4+3x^2+4$，通分后只需比较分子。",
          "at": [
            [
              1,
              "$(x^2+x+2)(x^2-x+2)=x^4+3x^2+4$"
            ]
          ]
        },
        {
          "q": "$m, n, p, q$ 为常数",
          "m": "左边分子与右边通分后的分子恒等，对应次幂系数相等即可列方程组。",
          "at": [
            [
              2,
              "比较等式两边分子的同次项系数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m+n+p+q=$",
          "m": "观察方程组中的 $m+p$ 与 $n+q$，直接相加即可求值，再解出全部四个常数检验方程组有解。"
        }
      ],
      "idea": "先验证右边两分母之积恰好等于左边分母，把右边通分合并分子并按 $x$ 的降幂整理；然后比较两边分子各次项系数列出方程组，直接由 $m+p=10$ 和 $n+q=0$ 得 $m+n+p+q=10$，并解出具体值验算。",
      "steps": [
        {
          "title": "检验分母并对右边通分展开",
          "work": [
            "先算右边两分母的乘积：$(x^2+x+2)(x^2-x+2)=[(x^2+2)+x][(x^2+2)-x]=(x^2+2)^2-x^2=x^4+4x^2+4-x^2=x^4+3x^2+4$",
            "即 $(x^2+x+2)(x^2-x+2)=x^4+3x^2+4$，与左边分母完全相同",
            "对右边通分，分子为 $(mx+n)(x^2-x+2)+(px+q)(x^2+x+2)$",
            "逐项展开：$(mx^3-mx^2+2mx+nx^2-nx+2n)+(px^3+px^2+2px+qx^2+qx+2q)$",
            "按 $x$ 的降幂合并同类项：$(m+p)x^3+(-m+n+p+q)x^2+(2m-n+2p+q)x+2(n+q)$"
          ],
          "why": "通分并按 $x^3, x^2, x, 1$ 降幂排列后，才能与左边的 $10x^3+0\\cdot x^2+14x+0$ 一一对齐。"
        },
        {
          "title": "比较分子同次项系数列方程组",
          "work": [
            "因为分母恒相等，分子恒等，比较等式两边分子的同次项系数，得：",
            "$\\begin{cases} m+p=10 & \\text{①} \\\\ -m+n+p+q=0 & \\text{②} \\\\ 2m-n+2p+q=14 & \\text{③} \\\\ 2(n+q)=0 & \\text{④} \\end{cases}$"
          ],
          "why": "左边缺少 $x^2$ 项和常数项，说明它们的系数都是 $0$，切勿漏写 ② 和 ④。"
        },
        {
          "title": "整体相加求值并解出全部系数检验",
          "work": [
            "由 ④ 得 $n+q=0$",
            "结合 ① 得 $m+n+p+q=(m+p)+(n+q)=10+0=10$",
            "进一步校验方程组是否有解：将 $n+q=0$ 代入 ② 得 $p-m=0$，联立 ① 得 $m=5, p=5$",
            "将 $m=p=5$ 代入 ③ 得 $20+q-n=14$，即 $n-q=6$；联立 $n+q=0$ 解得 $n=3, q=-3$",
            "四元方程组存在唯一解 $(m, n, p, q)=(5, 3, 5, -3)$，故 $m+n+p+q=10$"
          ],
          "why": "虽然 ①④ 两式相加立刻就出 $10$，顺手解出 $m=5, n=3, p=5, q=-3$ 能确认中间两个方程没有矛盾，保证恒等式确实成立。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "故 $m+n+p+q=10$"
      ],
      "check": "令 $x=1$ 代入检验：左边 $=\\dfrac{10+14}{1+3+4}=\\dfrac{24}{8}=3$；右边 $=\\dfrac{5+3}{4}+\\dfrac{5-3}{2}=2+1=3$，完全相等。",
      "pitfalls": [
        "展开 $(mx+n)(x^2-x+2)$ 时符号易出错，导致 $x^2$ 项或 $x$ 项系数算偏；展开后按降幂逐次检查项数（每组 6 项，共 12 项）可杜绝粗心。",
        "误以为令 $x=1$ 就能直接得出 $m+n+p+q$，实际上右边两个分母在 $x=1$ 时分别是 $4$ 和 $2$，并不相等，不能直接合并分子。"
      ],
      "summary": "分式恒等求待定系数：先通分并把分子按降幂排齐，再让两边同次项系数相等；所求为系数整体组合时，往往只挑最高次项和常数项就能快速出结果。"
    },
    "8": {
      "answer": "$\\dfrac{13}{14}$",
      "knowledge": [
        {
          "name": "组合计数（无序选数对应严格递增序列）",
          "content": "从 $n$ 个互不相同的数字中任选 $k$ 个（不考虑先后顺序），选法数为 $\\mathrm{C}_n^k=\\dfrac{n(n-1)\\cdots(n-k+1)}{k!}$。每选出 $k$ 个不同的数字，按从小到大排列的方式只有唯一 $1$ 种，因此“严格递增的 $k$ 位数”个数就等于可选数字的组合数。"
        },
        {
          "name": "古典概型与对立事件（正难则反）",
          "content": "等可能随机抽取时，$P(A)=\\dfrac{\\text{事件 }A\\text{ 包含的结果数}}{\\text{总结果数}}$；当“不满足某条件”的数量很多而“满足该条件”的数量很少时，先算反面概率再用 $P(\\overline{A})=1-P(A)$ 更快捷。"
        }
      ],
      "keys": [
        {
          "q": "三位正整数",
          "m": "百位数字至少为 $1$，又因为百位最小，所以十位和个位也必大于 $1$，数字 $0$ 绝不会出现。",
          "at": [
            [
              1,
              "三个数字均不能为 $0$"
            ]
          ]
        },
        {
          "q": "个位数字大于十位数字，十位数字大于百位数字",
          "m": "只要从 $1\\sim 9$ 这 $9$ 个数字里任选 $3$ 个不同的数字，从小到大排好就唯一组成一个“三位递增数”。",
          "at": [
            [
              1,
              "唯一组成一个“三位递增数”"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不能被 $5$ 整除的概率",
          "m": "先数“能被 $5$ 整除”的个数（个位只能是 $5$），再用 $1$ 减去它的概率即可。"
        }
      ],
      "idea": "先用组合思想算出所有“三位递增数”共 $84$ 个；再抓住“能被 $5$ 整除且个位不为 $0$ $\\Rightarrow$ 个位必为 $5$”，数出被 $5$ 整除的只有 $6$ 个；最后用对立事件概率公式 $1-\\dfrac{6}{84}$ 求解。",
      "steps": [
        {
          "title": "求所有“三位递增数”的总数",
          "work": [
            "设三位递增数为 $\\overline{abc}$，依题意有 $1\\le a<b<c\\le 9$，因此三个数字均不能为 $0$",
            "从 $1, 2, 3, 4, 5, 6, 7, 8, 9$ 这 $9$ 个数字中任意挑选 $3$ 个互不相同的数字，按“小、中、大”顺序分别放到百位、十位、个位，就唯一组成一个“三位递增数”",
            "若考虑先后顺序，选 $3$ 个不同数字有 $9\\times 8\\times 7=504$ 种排法；每 $3$ 个相同数字共有 $3\\times 2\\times 1=6$ 种排列，其中只有 $1$ 种是从小到大递增的",
            "$\\therefore$ 所有“三位递增数”的总个数为 $\\mathrm{C}_9^3=\\dfrac{9\\times 8\\times 7}{3\\times 2\\times 1}=84$（个）"
          ],
          "why": "按百位分类相加（$7\\times 8/2 + 6\\times 7/2 + \\cdots + 1 = 28+21+15+10+6+3+1=84$）也能得出，但用“任选 3 数唯一排序”只需一步除法，既快又不容易加错。"
        },
        {
          "title": "求能被 $5$ 整除的“三位递增数”的个数",
          "work": [
            "能被 $5$ 整除的整数，其个位数字 $c$ 只能是 $0$ 或 $5$",
            "$\\because c>b>a\\ge 1$，$\\therefore c$ 不可能为 $0$，只能有 $c=5$",
            "此时百位 $a$ 与十位 $b$ 需满足 $1\\le a<b<5$，即从 $\\{1, 2, 3, 4\\}$ 中任选 $2$ 个不同数字按从小到大排成百位与十位",
            "$\\therefore$ 能被 $5$ 整除的“三位递增数”共有 $\\mathrm{C}_4^2=\\dfrac{4\\times 3}{2\\times 1}=6$（个），分别是 $125, 135, 145, 235, 245, 345$"
          ],
          "why": "因为只有 $6$ 个数，直接把它们全部列举出来，可以百分之百确认没有漏算或错算。"
        },
        {
          "title": "利用对立事件求不能被 $5$ 整除的概率",
          "work": [
            "不能被 $5$ 整除的“三位递增数”共有 $84-6=78$（个）",
            "$\\therefore$ 随机抽取 $1$ 个不能被 $5$ 整除的概率为 $P=1-\\dfrac{6}{84}=\\dfrac{78}{84}=\\dfrac{13}{14}$"
          ],
          "why": "最终分数别忘了分子分母同除以 $6$ 化为最简分数。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$P=1-\\dfrac{6}{84}=\\dfrac{78}{84}=\\dfrac{13}{14}$"
      ],
      "check": "按百位 $a$ 分类复核总数：$a=1$ 时 $(b,c)$ 从 $2\\sim 9$ 选 2 个有 $28$ 个；$a=2$ 有 $21$ 个；$a=3$ 有 $15$ 个；$a=4$ 有 $10$ 个；$a=5$ 有 $6$ 个；$a=6$ 有 $3$ 个；$a=7$ 有 $1$ 个；总和 $28+21+15+10+6+3+1=84$，完全一致。",
      "pitfalls": [
        "审题不仔细，算成“能被 $5$ 整除的概率 $\\dfrac{1}{14}$”，忘记题目问的是“不能被 $5$ 整除”。",
        "误把 $0$ 也算入可选数字（用 $\\mathrm{C}_{10}^3=120$），忽略了百位数字最小且不能为 $0$。"
      ],
      "summary": "“严格递增多位数”的本质是“选出数字即定顺序”（组合数 $\\mathrm{C}_9^k$）；遇到“不能被某数整除”的概率题，先算“能被整除”的个数再用 $1$ 去减。"
    },
    "9": {
      "answer": "$2$；$9$",
      "knowledge": [
        {
          "name": "绝对值的几何意义与“奇点偶段”最值规律",
          "content": "代数式 $|x-a_1|+|x-a_2|+\\cdots+|x-a_n|$（其中 $a_1\\le a_2\\le\\cdots\\le a_n$）表示数轴上点 $x$ 到 $a_1, a_2, \\dots, a_n$ 的距离之和。由首尾配对的绝对值不等式 $|x-a_1|+|x-a_n|\\ge a_n-a_1$（当 $a_1\\le x\\le a_n$ 时取等号）可知：当 $n$ 为奇数时，在正中间的数（中位数）处取得唯一最小值；当 $n$ 为偶数时，在中间两数闭区间内任意一点取得最小值。"
        },
        {
          "name": "环形均分问题的单参数建模",
          "content": "若干人围成一圈只与相邻两人交换物品时，只要设其中一条边上的净传递量为 $x_1$（规定顺时针为正、逆时针为负），利用每人的“原有 $+$ 进 $-$ 出 $=$ 平均值”，其余各边传递量都能线性表示成 $x_1 - c_i$，从而将总传递量转化为绝对值和求最小值问题。"
        }
      ],
      "keys": [
        {
          "q": "$|x+1|+|x-2|+|x-4|$",
          "m": "看作数轴上点 $x$ 到 $-1, 2, 4$ 三点的距离之和，取中位数 $x=2$ 时最小，同时它也是第二空的铺垫方法。",
          "at": [
            [
              1,
              "三个零点从小到大排列为 $-1, 2, 4$"
            ]
          ]
        },
        {
          "q": "分别有卡片 $12$、$6$、$9$、$3$、$10$ 张",
          "m": "先求卡片总数 $40$ 张，算出均分后每人应有 $8$ 张卡片。",
          "at": [
            [
              2,
              "最终每人手中的卡片数均为 $40\\div 5=8$（张）"
            ]
          ]
        },
        {
          "q": "顺时针方向围成一个小圆圈",
          "m": "设相邻两人间顺时针净调动量为 $x_1, x_2, x_3, x_4, x_5$，借助守恒式全部化为含 $x_1$ 的一次式。",
          "at": [
            [
              2,
              "顺时针净调出给相邻下一位小朋友的卡片数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "最少调动",
          "m": "即求 $|x_1|+|x_2|+|x_3|+|x_4|+|x_5|$ 的最小值，直接套用第一空的绝对值中位数规律。"
        }
      ],
      "idea": "第一空利用绝对值几何意义（首尾配对），在 $-1, 2, 4$ 的中位数 $x=2$ 处取最小值；第二空设相邻顺时针净调动量为 $x_1, x_2, x_3, x_4, x_5$，由每人最终为 $8$ 张把后四个量用 $x_1$ 表示，使调动总数变成五个绝对值之和，再取五个零点的中位数即得最少调动张数。",
      "steps": [
        {
          "title": "求第一空：$|x+1|+|x-2|+|x-4|$ 取最小值时的 $x$",
          "work": [
            "将原式改写为 $|x-(-1)|+|x-2|+|x-4|$，三个零点从小到大排列为 $-1, 2, 4$",
            "将首尾两项配对：$|x+1|+|x-4|=|x+1|+|4-x|\\ge |(x+1)+(4-x)|=5$，当且仅当 $-1\\le x\\le 4$ 时取等号",
            "中间项满足 $|x-2|\\ge 0$，当且仅当 $x=2$ 时取等号",
            "因为 $x=2$ 同时满足 $-1\\le x\\le 4$，所以两处等号可以同时取到",
            "$\\therefore$ 当 $x=2$ 时，原式取得最小值 $5$，故第一空填 $2$"
          ],
          "why": "首尾配对利用绝对值三角不等式 $|u|+|v|\\ge |u+v|$，既证明了最小值是 $5$，又严密说明了等号成立的唯一条件是 $x=2$。"
        },
        {
          "title": "为第二空建立环形卡片调动方程",
          "work": [
            "五位小朋友卡片总数为 $12+6+9+3+10=40$（张），最终每人手中的卡片数均为 $40\\div 5=8$（张）",
            "按顺时针方向，依次设 $A$ 给 $B$、$B$ 给 $C$、$C$ 给 $D$、$D$ 给 $E$、$E$ 给 $A$ 顺时针净调出给相邻下一位小朋友的卡片数分别为 $x_1, x_2, x_3, x_4, x_5$（若某 $x_i<0$，表示逆时针方向调出 $|x_i|$ 张）",
            "根据每人“原有 $+$ 进 $-$ 出 $=8$”列方程：",
            "对 $B$：$6+x_1-x_2=8 \\Rightarrow x_2=x_1-2$",
            "对 $C$：$9+x_2-x_3=8 \\Rightarrow x_3=x_2+1=x_1-1$",
            "对 $D$：$3+x_3-x_4=8 \\Rightarrow x_4=x_3-5=x_1-6$",
            "对 $E$：$10+x_4-x_5=8 \\Rightarrow x_5=x_4+2=x_1-4$",
            "校验 $A$：$12+x_5-x_1=12+(x_1-4)-x_1=8$（自动满足）"
          ],
          "why": "用带正负号的“净调动量”可以避免相邻两人来回互调造成的浪费，并且 5 个未知数被自然消元到只剩 1 个自由未知数 $x_1$。"
        },
        {
          "title": "转化为绝对值和求最少调动张数",
          "work": [
            "调动的卡片总数为 $S=|x_1|+|x_2|+|x_3|+|x_4|+|x_5|$",
            "代入第 2 步结果：$S=|x_1|+|x_1-2|+|x_1-1|+|x_1-6|+|x_1-4|$",
            "将五个零点从小到大排列为 $0, 1, 2, 4, 6$，首尾配对：",
            "$S=(|x_1|+|6-x_1|)+(|x_1-1|+|4-x_1|)+|x_1-2|$",
            "$\\ge |x_1+6-x_1|+|x_1-1+4-x_1|+|x_1-2|=6+3+|x_1-2|\\ge 9$",
            "当且仅当 $x_1=2$（五个零点的中位数）时同时取等号，此时 $S_{\\min}=2+0+1+4+2=9$",
            "故最少调动 $9$ 张卡片"
          ],
          "why": "注意这正是本题前设第一空的用意：先复习 3 项绝对值和的最小值方法，再迁移解决 5 项环形均分的最值模型。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "故最少调动 $9$ 张卡片"
      ],
      "check": "代入最优方案 $x_1=2$：$x_2=0, x_3=1, x_4=-4, x_5=-2$。即 $A$ 给 $B$ 调 $2$ 张，$B, C$ 间不调，$C$ 给 $D$ 调 $1$ 张，$E$ 给 $D$ 调 $4$ 张，$A$ 给 $E$ 调 $2$ 张。最终：$A:12-2-2=8$，$B:6+2=8$，$C:9-1=8$，$D:3+1+4=8$，$E:10+2-4=8$，共调动 $2+0+1+4+2=9$ 张，完全吻合。",
      "pitfalls": [
        "第二空凭直觉贪心调动（例如只把 $A$ 的 $4$ 张全给 $B$、再往下传），很容易算出 $11$ 或 $13$ 张，错失“利用环的另一侧（$A\\to E\\to D$）”省步数的最优方案。",
        "写 $x_2, x_3, x_4, x_5$ 时把“调进”和“调出”的加减号写反，导致零点算错；一定要先固定“顺时针流向”再套“原有 $+$ 上游来 $-$ 给下游 $=8$”。"
      ],
      "summary": "环形均分求最少搬运量是经典的“糖果传递”问题：设顺时针净流量消元到单变量，转化为绝对值和后取零点中位数即得全局最优解。"
    },
    "10": {
      "answer": "（1）探究一：$S_{\\triangle ABC}=\\dfrac{1}{2}ab\\sin\\alpha$；探究二：$S_{\\triangle ABC}=\\dfrac{1}{2}ab\\sin\\alpha$（过程见解析）；（2）$\\dfrac{1}{3}$；（3）$\\dfrac{5}{8}$",
      "knowledge": [
        {
          "name": "三角形的正弦面积公式",
          "content": "任意三角形的面积等于两边之积与这两边夹角正弦值乘积的一半：$S_{\\triangle ABC}=\\dfrac{1}{2}ab\\sin C=\\dfrac{1}{2}bc\\sin A=\\dfrac{1}{2}ac\\sin B$。"
        },
        {
          "name": "共角三角形的面积比定理（鸟头模型）",
          "content": "如果两个三角形有一个角相等（或互补），那么它们的面积之比等于夹这个角的两边乘积之比：若 $\\triangle ADE$ 与 $\\triangle ABC$ 共用 $\\angle A$，则 $\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\dfrac{\\frac{1}{2}AD\\cdot AE\\sin A}{\\frac{1}{2}AB\\cdot AC\\sin A}=\\dfrac{AD}{AB}\\cdot\\dfrac{AE}{AC}$。"
        },
        {
          "name": "对角线分割四边形求面积比",
          "content": "连接凸四边形 $ABCD$ 的对角线 $AC$ 可将其分为 $\\triangle ABC$ 与 $\\triangle ACD$，连接 $BD$ 可分为 $\\triangle ABD$ 与 $\\triangle BCD$。把四边形四个角上的小三角形成对配给对应的对角线分割三角形，就能整体消去各个三角形的未知面积。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ABC=90^\\circ$，$AC=b$，$BC=a$，$\\angle C=\\alpha$",
          "m": "直角三角形中由 $\\sin\\alpha=\\dfrac{AB}{AC}$ 直接求出直角边 $AB=b\\sin\\alpha$。",
          "at": [
            [
              1,
              "$\\therefore AB=AC\\sin\\alpha=b\\sin\\alpha$"
            ]
          ]
        },
        {
          "q": "如图 2，$\\triangle ABC$ 中，$AC=b$，$BC=a$，$\\angle C=\\alpha$",
          "m": "一般三角形没有现成直角，过顶点 $A$ 向 $BC$ 所在直线作高 $AD$，转化为直角三角形求高。",
          "at": [
            [
              2,
              "过点 $A$ 作 $AD\\perp BC$"
            ]
          ]
        },
        {
          "q": "$\\dfrac{AP}{AB}=\\dfrac{BQ}{BC}=\\dfrac{CR}{AC}=\\dfrac{1}{3}$",
          "m": "每条边被分点分成 $\\dfrac{1}{3}$ 和 $\\dfrac{2}{3}$ 两段，用共角面积比分别求出三个角上小三角形占 $\\triangle ABC$ 的比例。",
          "at": [
            [
              3,
              "$\\therefore \\dfrac{AP}{AB}=\\dfrac{1}{3}$"
            ]
          ]
        },
        {
          "q": "$\\dfrac{AE}{EB}=\\dfrac{BF}{FC}=\\dfrac{CG}{GD}=\\dfrac{DH}{HA}=3$",
          "m": "四边各被分成 $\\dfrac{3}{4}$ 和 $\\dfrac{1}{4}$ 两段；连对角线 $AC$、$BD$ 后，四个角上的三角形恰好两两成对合并为整个四边形面积的固定比例。",
          "at": [
            [
              4,
              "连接对角线 $AC$、$BD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{S_{\\text{四边形}EFGH}}{S_{\\text{四边形}ABCD}}$",
          "m": "用总面积 $1$ 减去四周四个角三角形的面积占比，即得内部四边形 $EFGH$ 的面积占比。"
        }
      ],
      "idea": "（1）探究一直接用锐角正弦求高 $AB$，探究二过点 $A$ 作 $BC$ 边上的高 $AD$ 化一般为直角；（2）由共角三角形面积比算出外围三个角三角形各占 $\\triangle ABC$ 的 $\\dfrac{2}{9}$，整体作差得 $\\dfrac{1}{3}$；（3）连对角线 $AC$、$BD$，将外围四个角三角形分成两组对角，每组各占四边形 $ABCD$ 的 $\\dfrac{3}{16}$，整体作差得 $\\dfrac{5}{8}$。",
      "steps": [
        {
          "title": "（1）探究一：求直角 $\\triangle ABC$ 的面积",
          "work": [
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ABC=90^\\circ$，$AC=b$，$BC=a$，$\\angle C=\\alpha$",
            "$\\because \\sin\\alpha=\\dfrac{AB}{AC}$，$\\therefore AB=AC\\sin\\alpha=b\\sin\\alpha$",
            "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}BC\\cdot AB=\\dfrac{1}{2}ab\\sin\\alpha$"
          ],
          "why": "直角三角形中 $AB$ 本身就是 $BC$ 边上的高，直接用锐角三角函数把 $AB$ 换成 $b\\sin\\alpha$。"
        },
        {
          "title": "（1）探究二：推导一般 $\\triangle ABC$ 的面积公式",
          "work": [
            "如图 2（$\\angle C$ 为锐角），过点 $A$ 作 $AD\\perp BC$，垂足为点 $D$",
            "在 $\\text{Rt}\\triangle ADC$ 中，$\\sin\\alpha=\\dfrac{AD}{AC}$，故高 $AD=AC\\sin\\alpha=b\\sin\\alpha$",
            "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}BC\\cdot AD=\\dfrac{1}{2}ab\\sin\\alpha$",
            "（说明：若 $\\angle C=90^\\circ$，则 $S_{\\triangle ABC}=\\dfrac{1}{2}ab=\\dfrac{1}{2}ab\\sin 90^\\circ$；若 $\\angle C$ 为钝角，过 $A$ 作 $AD\\perp BC$ 交 $BC$ 延长线于 $D$，则 $\\angle ACD=180^\\circ-\\alpha$，$AD=b\\sin(180^\\circ-\\alpha)=b\\sin\\alpha$，公式仍成立）"
          ],
          "why": "一般三角形求面积缺高就作高；把高落在含已知角 $\\alpha$ 和已知边 $AC=b$ 的直角三角形 $\\triangle ADC$ 中即可算出。"
        },
        {
          "title": "（2）求 $\\dfrac{S_{\\triangle PQR}}{S_{\\triangle ABC}}$ 的值",
          "work": [
            "$\\because \\dfrac{AP}{AB}=\\dfrac{BQ}{BC}=\\dfrac{CR}{AC}=\\dfrac{1}{3}$，点 $P, Q, R$ 分别在边 $AB, BC, AC$ 上",
            "$\\therefore \\dfrac{AP}{AB}=\\dfrac{1}{3}$，$\\dfrac{AR}{AC}=1-\\dfrac{CR}{AC}=1-\\dfrac{1}{3}=\\dfrac{2}{3}$",
            "由（1）中正弦面积公式得：$\\dfrac{S_{\\triangle APR}}{S_{\\triangle ABC}}=\\dfrac{\\frac{1}{2}AP\\cdot AR\\sin\\angle A}{\\frac{1}{2}AB\\cdot AC\\sin\\angle A}=\\dfrac{AP}{AB}\\cdot\\dfrac{AR}{AC}=\\dfrac{1}{3}\\times\\dfrac{2}{3}=\\dfrac{2}{9}$",
            "同理，对 $\\triangle BQP$（共用 $\\angle B$，且 $\\dfrac{BP}{BA}=\\dfrac{2}{3}$，$\\dfrac{BQ}{BC}=\\dfrac{1}{3}$）和 $\\triangle CRQ$（共用 $\\angle C$，且 $\\dfrac{CR}{CA}=\\dfrac{1}{3}$，$\\dfrac{CQ}{CB}=\\dfrac{2}{3}$），有：",
            "$\\dfrac{S_{\\triangle BQP}}{S_{\\triangle ABC}}=\\dfrac{2}{9}$，$\\dfrac{S_{\\triangle CRQ}}{S_{\\triangle ABC}}=\\dfrac{2}{9}$",
            "$\\therefore \\dfrac{S_{\\triangle PQR}}{S_{\\triangle ABC}}=\\dfrac{S_{\\triangle ABC}-S_{\\triangle APR}-S_{\\triangle BQP}-S_{\\triangle CRQ}}{S_{\\triangle ABC}}=1-\\dfrac{2}{9}\\times 3=\\dfrac{1}{3}$"
          ],
          "why": "内部 $\\triangle PQR$ 的边角都不直接已知，但外围三个角上的小三角形都与大 $\\triangle ABC$ 共用一个内角，因此用“整体减外围”最简洁。"
        },
        {
          "title": "（3）求 $\\dfrac{S_{\\text{四边形}EFGH}}{S_{\\text{四边形}ABCD}}$ 的值",
          "work": [
            "连接对角线 $AC$、$BD$",
            "由 $\\dfrac{AE}{EB}=\\dfrac{BF}{FC}=\\dfrac{CG}{GD}=\\dfrac{DH}{HA}=3$，可知每条边按 $3:1$ 分成两段，即：",
            "$\\dfrac{AE}{AB}=\\dfrac{BF}{BC}=\\dfrac{CG}{CD}=\\dfrac{DH}{DA}=\\dfrac{3}{4}$，$\\dfrac{EB}{AB}=\\dfrac{FC}{BC}=\\dfrac{GD}{CD}=\\dfrac{HA}{DA}=\\dfrac{1}{4}$",
            "先看对角线 $AC$ 分割出的 $\\triangle ACD$ 与 $\\triangle ACB$：",
            "$\\dfrac{S_{\\triangle DHG}}{S_{\\triangle ACD}}=\\dfrac{DH}{DA}\\cdot\\dfrac{DG}{DC}=\\dfrac{3}{4}\\times\\dfrac{1}{4}=\\dfrac{3}{16}$，$\\dfrac{S_{\\triangle BEF}}{S_{\\triangle ACB}}=\\dfrac{BE}{BA}\\cdot\\dfrac{BF}{BC}=\\dfrac{1}{4}\\times\\dfrac{3}{4}=\\dfrac{3}{16}$",
            "$\\therefore S_{\\triangle DHG}+S_{\\triangle BEF}=\\dfrac{3}{16}S_{\\triangle ACD}+\\dfrac{3}{16}S_{\\triangle ACB}=\\dfrac{3}{16}(S_{\\triangle ACD}+S_{\\triangle ACB})=\\dfrac{3}{16}S_{\\text{四边形}ABCD}$",
            "再看对角线 $BD$ 分割出的 $\\triangle ABD$ 与 $\\triangle CBD$：",
            "$\\dfrac{S_{\\triangle AEH}}{S_{\\triangle ABD}}=\\dfrac{AE}{AB}\\cdot\\dfrac{AH}{AD}=\\dfrac{3}{4}\\times\\dfrac{1}{4}=\\dfrac{3}{16}$，$\\dfrac{S_{\\triangle CGF}}{S_{\\triangle CBD}}=\\dfrac{CG}{CD}\\cdot\\dfrac{CF}{CB}=\\dfrac{3}{4}\\times\\dfrac{1}{4}=\\dfrac{3}{16}$",
            "$\\therefore S_{\\triangle AEH}+S_{\\triangle CGF}=\\dfrac{3}{16}(S_{\\triangle ABD}+S_{\\triangle CBD})=\\dfrac{3}{16}S_{\\text{四边形}ABCD}$",
            "$\\therefore \\dfrac{S_{\\text{四边形}EFGH}}{S_{\\text{四边形}ABCD}}=1-\\dfrac{3}{16}-\\dfrac{3}{16}=1-\\dfrac{3}{8}=\\dfrac{5}{8}$"
          ],
          "why": "四边形无法直接对整个图形用三角形面积公式，连接两条对角线后，把相对的两个角三角形配成一组，恰好共用同一个系数 $\\dfrac{3}{16}$，相加时未知的 $\\triangle ACD$ 和 $\\triangle ACB$ 自动合体为完整的四边形 $ABCD$。"
        }
      ],
      "crux": 4,
      "check": "用特殊图形快速验算（3）：取单位正方形 $ABCD$（面积 $1$），四边按 $3:1$ 分割，四个角上都是直角边为 $\\dfrac{3}{4}$ 和 $\\dfrac{1}{4}$ 的直角三角形，每个面积为 $\\dfrac{1}{2}\\times\\dfrac{3}{4}\\times\\dfrac{1}{4}=\\dfrac{3}{32}$，四个共 $\\dfrac{12}{32}=\\dfrac{3}{8}$，中间正方形面积 $=1-\\dfrac{3}{8}=\\dfrac{5}{8}$，与一般凸四边形结果完全相同。",
      "pitfalls": [
        "第（3）问看题不细，误把 $\\dfrac{AE}{EB}=3$ 当成 $\\dfrac{AE}{AB}=\\dfrac{1}{3}$ 或 $\\dfrac{3}{3}$，忘记先换算为占整条边的比例 $\\dfrac{3}{4}$ 与 $\\dfrac{1}{4}$。",
        "第（3）问想直接求每个角三角形占四边形 $ABCD$ 的比例，因为四个角大小未知而卡壳；记住必须“连对角线，把对角两个小三角形打包求和”。"
      ],
      "summary": "正弦面积公式的核心威力在于“消去公共角 $\\sin$ 得夹边乘积比”；推广到四边形时，通过连两条对角线把四角两两配对，总能消去形状差异得到常数比。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 570 248\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><polygon points=\"165.0,55.0 45.0,195.0 225.0,195.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"165.0\" y1=\"55.0\" x2=\"165.0\" y2=\"195.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><path d=\"M165.0,185.0 L175.0,185.0 L175.0,195.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><text x=\"173.0\" y=\"47.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"32.0\" y=\"207.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"237.0\" y=\"207.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"165.0\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">D</text><text x=\"152.0\" y=\"132.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"end\">b·sinα</text><text x=\"202.0\" y=\"120.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">b</text><text x=\"110.0\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">a</text><text x=\"206.0\" y=\"187.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">α</text><text x=\"135.0\" y=\"232.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#4b5563\" text-anchor=\"middle\">（1）作高 AD ⊥ BC</text><polygon points=\"365.0,38.0 327.5,155.8 397.5,49.0\" fill=\"#fee2e2\" fill-opacity=\"0.75\"/><polygon points=\"520.0,195.0 468.8,195.0 501.2,110.2\" fill=\"#fee2e2\" fill-opacity=\"0.75\"/><polygon points=\"315.0,195.0 468.8,195.0 327.5,155.8\" fill=\"#dbeafe\" fill-opacity=\"0.75\"/><polygon points=\"495.0,82.0 397.5,49.0 501.2,110.2\" fill=\"#dbeafe\" fill-opacity=\"0.75\"/><polygon points=\"315.0,195.0 520.0,195.0 495.0,82.0 365.0,38.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"468.8,195.0 501.2,110.2 397.5,49.0 327.5,155.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"315.0\" y1=\"195.0\" x2=\"495.0\" y2=\"82.0\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><line x1=\"520.0\" y1=\"195.0\" x2=\"365.0\" y2=\"38.0\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/><text x=\"302.0\" y=\"205.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"533.0\" y=\"205.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"508.0\" y=\"79.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"352.0\" y=\"35.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"468.8\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"515.2\" y=\"114.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"401.5\" y=\"39.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"312.5\" y=\"159.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"418.0\" y=\"232.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#4b5563\" text-anchor=\"middle\">（3）连对角线 AC、BD 分割四角</text></svg>",
          "caption": "左图：探究二过点 $A$ 作高 $AD\\perp BC$，用 $b\\sin\\alpha$ 表示高；右图：第（3）问连对角线 $AC$（红虚线）打包 $\\triangle DHG$ 与 $\\triangle BEF$，连对角线 $BD$（蓝虚线）打包 $\\triangle AEH$ 与 $\\triangle CGF$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "高 $AD$ 及对角线 $AC$（对应红色角三角形之和）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对角线 $BD$（对应蓝色角三角形之和）"
            }
          ]
        }
      ]
    },
    "11": {
      "answer": "（1）$l_2: y=-x^2+2$，$m=2$；（2）$a=\\dfrac{1}{8}$ 或 $a=\\dfrac{2}{81}$",
      "knowledge": [
        {
          "name": "抛物线配顶点式",
          "content": "将 $y=ax^2+bx+c$ 配成 $y=a(x-h)^2+k$，顶点坐标即为 $(h, k)$。本题 $ax^2-2amx+am^2$ 本身就是完全平方式 $a(x-m)^2$，无需繁琐套公式。"
        },
        {
          "name": "抛物线的中心对称变换",
          "content": "若点 $(x, y)$ 与点 $(x', y')$ 关于中心 $P(x_0, y_0)$ 对称，则 $x+x'=2x_0$，$y+y'=2y_0$。两条抛物线关于点 $P$ 成中心对称时：顶点也关于 $P$ 对称，且开口大小不变、方向相反（二次项系数由 $a$ 变为 $-a$）。"
        },
        {
          "name": "等腰三角形存在性的分类讨论",
          "content": "已知两定点 $A, B$ 和一动点 $C$，判断 $\\triangle ABC$ 为等腰三角形时，必须按三边两两相等分成三类：$AB=BC$、$AB=AC$、$AC=BC$，利用距离平方相等列方程求解，最后务必检验动点范围及三点是否共线。"
        }
      ],
      "keys": [
        {
          "q": "$l_1: y=ax^2-2amx+am^2+2m+2$",
          "m": "前三项提 $a$ 恰好是 $a(x-m)^2$，故顶点 $A(m, 2m+2)$ 与 $a$ 无关。",
          "at": [
            [
              1,
              "$y=a(x^2-2mx+m^2)+2m+2=a(x-m)^2+2m+2$"
            ]
          ]
        },
        {
          "q": "顶点 $B$ 在 $y$ 轴上",
          "m": "说明点 $B$ 的横坐标为 $0$，可设 $B(0, b)$。",
          "at": [
            [
              1,
              "设顶点 $B(0, b)$"
            ]
          ]
        },
        {
          "q": "抛物线 $l_1$ 和 $l_2$ 关于 $P(1, 4)$ 成中心对称",
          "m": "点 $P(1, 4)$ 必是两顶点 $A, B$ 的中点，可一次求出 $m$ 和 $B$；同时利用点对称关系直接写出 $l_2$ 解析式。",
          "at": [
            [
              1,
              "点 $P(1, 4)$ 是线段 $AB$ 的中点"
            ],
            [
              2,
              "抛物线 $l_2$ 的解析式为 $y=-ax^2+2$"
            ]
          ]
        },
        {
          "q": "$l_2$ 与 $x$ 轴正半轴的交点是 $C$",
          "m": "令 $y=0$ 得 $x_C=\\sqrt{\\dfrac{2}{a}}>0$，用 $c=\\sqrt{\\dfrac{2}{a}}>0$ 作中间量解等腰方程更清爽。",
          "at": [
            [
              3,
              "设 $c=\\sqrt{\\dfrac{2}{a}}>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ABC$ 为等腰三角形时，求 $a$ 的值",
          "m": "对 $AB=BC$、$AB=AC$、$AC=BC$ 三种情况逐一列方程求解，并舍去无解或不符合条件的情况。"
        }
      ],
      "idea": "先将 $l_1$ 配成顶点式得 $A(m, 2m+2)$，发现顶点与 $a$ 无关；由 $A, B$ 关于 $P(1,4)$ 对称立得 $m=2$、$A(2,6)$、$B(0,2)$ 及一般解析式 $l_2: y=-ax^2+2$，令 $a=1$ 即完成（1）；第（2）问令 $C(c,0)$（其中 $c=\\sqrt{\\dfrac{2}{a}}>0$），写出 $AB^2, BC^2, AC^2$ 后分三类讨论等腰三角形，反求 $a=\\dfrac{2}{c^2}$ 并检验三点不共线。",
      "steps": [
        {
          "title": "配方求顶点 $A$，由中心对称求 $m$ 与顶点 $B$",
          "work": [
            "将抛物线 $l_1$ 配成顶点式：$y=a(x^2-2mx+m^2)+2m+2=a(x-m)^2+2m+2$",
            "$\\therefore$ 抛物线 $l_1$ 的顶点坐标为 $A(m, 2m+2)$（注意 $A$ 的坐标与参数 $a$ 无关）",
            "设顶点 $B(0, b)$（因点 $B$ 在 $y$ 轴上）",
            "$\\because$ 抛物线 $l_1$ 与 $l_2$ 关于点 $P(1, 4)$ 成中心对称，$\\therefore$ 点 $P(1, 4)$ 是线段 $AB$ 的中点",
            "由中点坐标公式得：$\\begin{cases} \\dfrac{m+0}{2}=1 \\\\ \\dfrac{(2m+2)+b}{2}=4 \\end{cases}$",
            "解得 $m=2$（满足 $m>0$），$b=2$，于是 $A(2, 6)$，$B(0, 2)$"
          ],
          "why": "直接先对含参 $a$ 的 $l_1$ 配方，就能一眼看出 $m=2$、$A(2,6)$、$B(0,2)$ 对任意 $a>0$ 都恒成立，第（1）（2）问可以无缝衔接。"
        },
        {
          "title": "推导 $l_2$ 解析式并完成第（1）问",
          "work": [
            "任取 $l_2$ 上一点 $(x, y)$，它关于 $P(1, 4)$ 的对称点 $(2-x, 8-y)$ 必在 $l_1: y=a(x-2)^2+6$ 上",
            "代入得 $8-y=a[(2-x)-2]^2+6=ax^2+6$",
            "整理得抛物线 $l_2$ 的解析式为 $y=-ax^2+2$",
            "当 $a=1$ 时，$l_2$ 的解析式为 $y=-x^2+2$，且 $m=2$"
          ],
          "why": "用“相关点法”直接代入 $l_1$，严格证明了中心对称后二次项系数变为 $-a$，比仅靠口述更严密。"
        },
        {
          "title": "表示点 $C$ 坐标与 $\\triangle ABC$ 三边长的平方",
          "work": [
            "令 $l_2$ 中 $y=0$，得 $-ax^2+2=0$，即 $x^2=\\dfrac{2}{a}$",
            "$\\because a>0$ 且点 $C$ 在 $x$ 轴正半轴上，$\\therefore x_C=\\sqrt{\\dfrac{2}{a}}>0$",
            "为便于运算，设 $c=\\sqrt{\\dfrac{2}{a}}>0$，则 $C(c, 0)$，且 $a=\\dfrac{2}{c^2}$",
            "已知 $A(2, 6)$，$B(0, 2)$，$C(c, 0)$，分别计算三边长的平方：",
            "$AB^2=(2-0)^2+(6-2)^2=4+16=20$（即 $AB=2\\sqrt{5}$）",
            "$BC^2=(c-0)^2+(0-2)^2=c^2+4$",
            "$AC^2=(c-2)^2+(0-6)^2=(c-2)^2+36$"
          ],
          "why": "直接把 $\\sqrt{\\dfrac{2}{a}}$ 留在距离公式里容易在平方展开时出错；先设 $c=\\sqrt{\\dfrac{2}{a}}>0$ 求出 $c$ 再反算 $a=\\dfrac{2}{c^2}$，清爽又不易错。"
        },
        {
          "title": "分三种情况讨论等腰 $\\triangle ABC$ 并检验",
          "work": [
            "① 当 $AB=BC$ 时，$AB^2=BC^2$，即 $c^2+4=20 \\Rightarrow c^2=16$",
            "由 $c>0$ 得 $c=4$，故 $a=\\dfrac{2}{c^2}=\\dfrac{2}{16}=\\dfrac{1}{8}$",
            "② 当 $AB=AC$ 时，$AB^2=AC^2$，即 $(c-2)^2+36=20 \\Rightarrow (c-2)^2=-16<0$，无实数解（从几何上看，点 $A(2,6)$ 到 $x$ 轴的距离为 $6$，故 $AC\\ge 6>2\\sqrt{5}=AB$，不可能相等）",
            "③ 当 $AC=BC$ 时，$AC^2=BC^2$，即 $(c-2)^2+36=c^2+4$",
            "展开得 $c^2-4c+40=c^2+4 \\Rightarrow 4c=36 \\Rightarrow c=9>0$，故 $a=\\dfrac{2}{c^2}=\\dfrac{2}{81}$",
            "共线检验：直线 $AB$ 的解析式为 $y=2x+2$，与 $x$ 轴交于 $(-1, 0)$，而 $C(c, 0)$ 在 $x$ 轴正半轴上（$c>0$），因此 $A, B, C$ 三点不共线，两种情形均能构成等腰三角形",
            "综上，当 $\\triangle ABC$ 为等腰三角形时，$a=\\dfrac{1}{8}$ 或 $a=\\dfrac{2}{81}$"
          ],
          "why": "分类讨论必须“不重不漏”，最后补上三点不共线的验证，保证满足构成三角形的前提条件。"
        }
      ],
      "crux": 4,
      "check": "代回验证：① $a=\\dfrac{1}{8}$ 时，$l_2: y=-\\dfrac{1}{8}x^2+2$，$C(4,0)$，$AB=\\sqrt{20}=2\\sqrt{5}$，$BC=\\sqrt{16+4}=2\\sqrt{5}$，确有 $AB=BC$；② $a=\\dfrac{2}{81}$ 时，$l_2: y=-\\dfrac{2}{81}x^2+2$，$C(9,0)$，$AC=\\sqrt{7^2+6^2}=\\sqrt{85}$，$BC=\\sqrt{9^2+2^2}=\\sqrt{85}$，确有 $AC=BC$。",
      "pitfalls": [
        "误以为第（2）问里的 $m$ 随 $a$ 变化而重新讨论，其实 $l_1$ 配方后顶点 $A(m, 2m+2)$ 与 $a$ 无关，因此 $m=2$ 在第（2）问中依然成立。",
        "分类讨论等腰三角形时漏掉 $AC=BC$（或错把 $AB=AC$ 解出增根）；以及求完 $c$ 后忘记题目问的是 $a$ 的值，误把 $4$ 或 $9$ 直接当最终答案。"
      ],
      "summary": "抛物线中心对称抓住“顶点对称 + 开口反向等宽”，等腰三角形存在性坚持“设横坐标 $c$ $\\to$ 算三边平方 $\\to$ 分三类列方程 $\\to$ 验范围与不共线”四步闭环。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 605 268\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><line x1=\"45.2\" y1=\"200.0\" x2=\"247.6\" y2=\"200.0\" stroke=\"#4b5563\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"105.0\" y1=\"224.0\" x2=\"105.0\" y2=\"24.0\" stroke=\"#4b5563\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M252.6,200.0 l-7,-3 v6 z\" fill=\"#4b5563\"/><path d=\"M105.0,19.0 l-3,7 h6 z\" fill=\"#4b5563\"/><text x=\"248.6\" y=\"214.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#4b5563\" text-anchor=\"middle\">x</text><text x=\"94.0\" y=\"28.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#4b5563\" text-anchor=\"middle\">y</text><text x=\"95.0\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">O</text><polyline points=\"45.2,27.1 47.5,29.3 49.7,31.6 52.0,33.7 54.3,35.8 56.6,37.9 58.8,39.9 61.1,41.8 63.4,43.7 65.7,45.6 67.9,47.4 70.2,49.2 72.5,50.9 74.8,52.5 77.0,54.1 79.3,55.7 81.6,57.2 83.9,58.7 86.1,60.1 88.4,61.5 90.7,62.8 93.0,64.1 95.2,65.3 97.5,66.5 99.8,67.6 102.1,68.7 104.3,69.7 106.6,70.7 108.9,71.6 111.2,72.5 113.4,73.3 115.7,74.1 118.0,74.8 120.2,75.5 122.5,76.2 124.8,76.8 127.1,77.3 129.3,77.8 131.6,78.2 133.9,78.6 136.2,79.0 138.4,79.3 140.7,79.5 143.0,79.7 145.3,79.8 147.5,79.9 149.8,80.0 152.1,80.0 154.4,79.9 156.6,79.9 158.9,79.7 161.2,79.5 163.5,79.3 165.7,79.0 168.0,78.6 170.3,78.2 172.6,77.8 174.8,77.3 177.1,76.8 179.4,76.2 181.6,75.6 183.9,74.9 186.2,74.1 188.5,73.4 190.7,72.5 193.0,71.7 195.3,70.7 197.6,69.8 199.8,68.7 202.1,67.7 204.4,66.5 206.7,65.4 208.9,64.1 211.2,62.9 213.5,61.5 215.8,60.2 218.0,58.8 220.3,57.3 222.6,55.8 224.9,54.2 227.1,52.6 229.4,50.9 231.7,49.2 234.0,47.5 236.2,45.7 238.5,43.8 240.8,41.9 243.1,40.0 245.3,38.0 247.6,35.9\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polyline points=\"45.2,176.9 47.5,175.6 49.7,174.4 52.0,173.3 54.3,172.1 56.6,171.1 58.8,170.1 61.1,169.1 63.4,168.2 65.7,167.3 67.9,166.5 70.2,165.7 72.5,165.0 74.8,164.3 77.0,163.7 79.3,163.1 81.6,162.6 83.9,162.1 86.1,161.7 88.4,161.3 90.7,161.0 93.0,160.7 95.2,160.5 97.5,160.3 99.8,160.1 102.1,160.0 104.3,160.0 106.6,160.0 108.9,160.1 111.2,160.2 113.4,160.3 115.7,160.5 118.0,160.8 120.2,161.1 122.5,161.5 124.8,161.9 127.1,162.3 129.3,162.8 131.6,163.3 133.9,163.9 136.2,164.6 138.4,165.3 140.7,166.0 143.0,166.8 145.3,167.7 147.5,168.6 149.8,169.5 152.1,170.5 154.4,171.5 156.6,172.6 158.9,173.7 161.2,174.9 163.5,176.1 165.7,177.4 168.0,178.8 170.3,180.1 172.6,181.6 174.8,183.0 177.1,184.6 179.4,186.1 181.6,187.8 183.9,189.4 186.2,191.2 188.5,192.9 190.7,194.7 193.0,196.6 195.3,198.5 197.6,200.5 199.8,202.5 202.1,204.6 204.4,206.7 206.7,208.8 208.9,211.1 211.2,213.3 213.5,215.6 215.8,218.0 218.0,220.4 220.3,222.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\"/><polygon points=\"151.0,80.0 105.0,160.0 197.0,200.0\" fill=\"#fee2e2\" fill-opacity=\"0.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"151.0\" cy=\"80.0\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"105.0\" cy=\"160.0\" r=\"3.0\" fill=\"#2563eb\"/><circle cx=\"128.0\" cy=\"120.0\" r=\"3.0\" fill=\"#16a34a\"/><circle cx=\"197.0\" cy=\"200.0\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"157.0\" y=\"72.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"start\">A(2,6)</text><text x=\"100.0\" y=\"176.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#2563eb\" text-anchor=\"end\">B(0,2)</text><text x=\"136.0\" y=\"125.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"10\" fill=\"#16a34a\" text-anchor=\"start\">P(1,4)</text><text x=\"199.0\" y=\"215.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#e11d48\" text-anchor=\"middle\">C(4,0)</text><text x=\"228.3\" y=\"48.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#64748b\" text-anchor=\"middle\">l₁</text><text x=\"59.0\" y=\"162.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">l₂</text><text x=\"158.4\" y=\"240.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">情况 1：AB = BC</text><text x=\"158.4\" y=\"256.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#e11d48\" text-anchor=\"middle\">C(4, 0)，a = 1/8</text><line x1=\"282.0\" y1=\"18.0\" x2=\"282.0\" y2=\"255.0\" stroke=\"#e5e7eb\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"307.5\" y1=\"200.0\" x2=\"578.4\" y2=\"200.0\" stroke=\"#4b5563\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"360.0\" y1=\"224.0\" x2=\"360.0\" y2=\"24.0\" stroke=\"#4b5563\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M583.4,200.0 l-7,-3 v6 z\" fill=\"#4b5563\"/><path d=\"M360.0,19.0 l-3,7 h6 z\" fill=\"#4b5563\"/><text x=\"579.4\" y=\"214.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#4b5563\" text-anchor=\"middle\">x</text><text x=\"349.0\" y=\"28.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#4b5563\" text-anchor=\"middle\">y</text><text x=\"350.0\" y=\"213.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#4b5563\" text-anchor=\"middle\">O</text><polyline points=\"307.5,70.0 310.5,70.6 313.6,71.2 316.6,71.8 319.7,72.4 322.7,73.0 325.8,73.5 328.8,74.0 331.9,74.5 334.9,75.0 337.9,75.4 341.0,75.8 344.0,76.2 347.1,76.6 350.1,77.0 353.2,77.3 356.2,77.7 359.2,78.0 362.3,78.2 365.3,78.5 368.4,78.7 371.4,79.0 374.5,79.2 377.5,79.3 380.6,79.5 383.6,79.6 386.6,79.7 389.7,79.8 392.7,79.9 395.8,80.0 398.8,80.0 401.9,80.0 404.9,80.0 407.9,80.0 411.0,79.9 414.0,79.8 417.1,79.7 420.1,79.6 423.2,79.5 426.2,79.3 429.3,79.2 432.3,79.0 435.3,78.8 438.4,78.5 441.4,78.3 444.5,78.0 447.5,77.7 450.6,77.4 453.6,77.0 456.6,76.7 459.7,76.3 462.7,75.9 465.8,75.4 468.8,75.0 471.9,74.5 474.9,74.0 478.0,73.5 481.0,73.0 484.0,72.5 487.1,71.9 490.1,71.3 493.2,70.7 496.2,70.1 499.3,69.4 502.3,68.7 505.3,68.0 508.4,67.3 511.4,66.6 514.5,65.8 517.5,65.1 520.6,64.3 523.6,63.4 526.7,62.6 529.7,61.7 532.7,60.9 535.8,60.0 538.8,59.0 541.9,58.1 544.9,57.1 548.0,56.1 551.0,55.1 554.0,54.1 557.1,53.1 560.1,52.0 563.2,50.9 566.2,49.8 569.3,48.7 572.3,47.5 575.4,46.3 578.4,45.2\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polyline points=\"307.5,163.1 310.5,162.7 313.6,162.4 316.6,162.1 319.7,161.8 322.7,161.6 325.8,161.3 328.8,161.1 331.9,160.9 334.9,160.7 337.9,160.5 341.0,160.4 344.0,160.3 347.1,160.2 350.1,160.1 353.2,160.1 356.2,160.0 359.2,160.0 362.3,160.0 365.3,160.0 368.4,160.1 371.4,160.1 374.5,160.2 377.5,160.3 380.6,160.5 383.6,160.6 386.6,160.8 389.7,161.0 392.7,161.2 395.8,161.4 398.8,161.7 401.9,162.0 404.9,162.3 407.9,162.6 411.0,162.9 414.0,163.3 417.1,163.6 420.1,164.0 423.2,164.5 426.2,164.9 429.3,165.4 432.3,165.9 435.3,166.4 438.4,166.9 441.4,167.4 444.5,168.0 447.5,168.6 450.6,169.2 453.6,169.8 456.6,170.5 459.7,171.1 462.7,171.8 465.8,172.5 468.8,173.3 471.9,174.0 474.9,174.8 478.0,175.6 481.0,176.4 484.0,177.2 487.1,178.1 490.1,179.0 493.2,179.9 496.2,180.8 499.3,181.7 502.3,182.7 505.3,183.7 508.4,184.7 511.4,185.7 514.5,186.7 517.5,187.8 520.6,188.9 523.6,190.0 526.7,191.1 529.7,192.2 532.7,193.4 535.8,194.6 538.8,195.8 541.9,197.0 544.9,198.3 548.0,199.6 551.0,200.9 554.0,202.2 557.1,203.5 560.1,204.9 563.2,206.2 566.2,207.6 569.3,209.0 572.3,210.5 575.4,211.9 578.4,213.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.7\"/><polygon points=\"402.0,80.0 360.0,160.0 549.0,200.0\" fill=\"#fee2e2\" fill-opacity=\"0.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"402.0\" cy=\"80.0\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"360.0\" cy=\"160.0\" r=\"3.0\" fill=\"#2563eb\"/><circle cx=\"381.0\" cy=\"120.0\" r=\"3.0\" fill=\"#16a34a\"/><circle cx=\"549.0\" cy=\"200.0\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"408.0\" y=\"72.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"start\">A(2,6)</text><text x=\"355.0\" y=\"176.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#2563eb\" text-anchor=\"end\">B(0,2)</text><text x=\"389.0\" y=\"125.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"10\" fill=\"#16a34a\" text-anchor=\"start\">P(1,4)</text><text x=\"551.0\" y=\"215.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"11\" fill=\"#e11d48\" text-anchor=\"middle\">C(9,0)</text><text x=\"561.3\" y=\"45.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#64748b\" text-anchor=\"middle\">l₁</text><text x=\"320.1\" y=\"153.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">l₂</text><text x=\"454.9\" y=\"240.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">情况 2：AC = BC</text><text x=\"454.9\" y=\"256.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"11\" fill=\"#e11d48\" text-anchor=\"middle\">C(9, 0)，a = 2/81</text></svg>",
          "caption": "抛物线 $l_1$ 与 $l_2$ 关于 $P(1,4)$ 中心对称，两顶点恒为 $A(2,6)$、$B(0,2)$；左图为 $AB=BC$（$C(4,0), a=\\dfrac{1}{8}$），右图为 $AC=BC$（$C(9,0), a=\\dfrac{2}{81}$）。",
          "legend": [
            {
              "color": "#64748b",
              "style": "solid",
              "label": "抛物线 $l_1: y=a(x-2)^2+6$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "对称抛物线 $l_2: y=-ax^2+2$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "满足条件的等腰 $\\triangle ABC$"
            }
          ]
        }
      ]
    }
  }
};
