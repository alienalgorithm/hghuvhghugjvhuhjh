/* 2023 年 11 月济南市槐荫区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-huaiyin-mid-2023"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "特殊角的三角函数值",
          "content": "$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\tan 45^\\circ=1$。遇到 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的三角函数计算题时直接代入。"
        }
      ],
      "keys": [
        {
          "q": "$2\\cos 45^\\circ$",
          "m": "先写出 $\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，再乘前面的 $2$。",
          "at": [
            [
              1,
              "$\\therefore 2\\cos 45^\\circ=2\\times\\dfrac{\\sqrt{2}}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "值等于",
          "m": "算出最简结果。"
        }
      ],
      "idea": "把 $\\cos 45^\\circ$ 换成 $\\dfrac{\\sqrt{2}}{2}$，再和 $2$ 相乘约分。",
      "steps": [
        {
          "title": "代入 $\\cos 45^\\circ$ 并化简",
          "work": [
            "$\\because\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$",
            "$\\therefore 2\\cos 45^\\circ=2\\times\\dfrac{\\sqrt{2}}{2}$",
            "$=\\sqrt{2}$（分子分母同时约去 $2$）"
          ],
          "why": "先把特殊角的三角函数值换成具体实数，再做乘法。"
        }
      ],
      "end": [
        1,
        "$=\\sqrt{2}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\cos 45^\\circ$ 错记成了 $\\dfrac{1}{2}$，算成 $2\\times\\dfrac{1}{2}=1$；$\\dfrac{1}{2}$ 是 $\\sin 30^\\circ$ 或 $\\cos 60^\\circ$ 的值。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$2\\times\\dfrac{\\sqrt{2}}{2}=\\sqrt{2}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $\\cos 45^\\circ$ 错记成了 $\\dfrac{\\sqrt{3}}{2}$，算成 $2\\times\\dfrac{\\sqrt{3}}{2}=\\sqrt{3}$；$\\dfrac{\\sqrt{3}}{2}$ 是 $\\cos 30^\\circ$ 或 $\\sin 60^\\circ$ 的值。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $\\cos 45^\\circ$ 与 $\\tan 45^\\circ=1$ 记混了，算成 $2\\times 1=2$。"
        }
      ],
      "pitfalls": [
        "把 $\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$ 和 $\\sin 30^\\circ=\\dfrac{1}{2}$、$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$ 记混，导致错选 A 或 C。"
      ],
      "summary": "特殊角三角函数计算：牢记 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的函数值，代入后按实数运算化简。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知直角三角形的两条边，求第三条边时用。"
        },
        {
          "name": "锐角三角函数的定义",
          "content": "在 $\\text{Rt}\\triangle ABC$（$\\angle C=90^\\circ$）中，锐角的正弦等于对边比斜边，余弦等于邻边比斜边，正切等于对边比邻边。判断或计算三角函数值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle C=90^\\circ$",
          "m": "说明 $\\angle C$ 所对的边 $AB$ 是斜边，$AC$ 和 $BC$ 是两条直角边。",
          "at": [
            [
              1,
              "$\\because\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB=13$",
          "m": "斜边 $AB$ 的长是 $13$。",
          "at": [
            [
              1,
              "$AB=13$"
            ],
            [
              2,
              "斜边是 $AB=13$"
            ]
          ]
        },
        {
          "q": "$BC=12$",
          "m": "一条直角边 $BC$ 的长是 $12$，结合斜边就能用勾股定理求出另一条直角边 $AC$。",
          "at": [
            [
              1,
              "$BC=12$"
            ],
            [
              2,
              "邻边是 $BC=12$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列三角函数值正确的是",
          "m": "先求三边，再按对边、邻边、斜边的定义逐个算出各三角函数值。"
        }
      ],
      "idea": "先用勾股定理求出直角边 $AC$，再分别算出 $\\sin B$、$\\cos A$、$\\tan B$、$\\cos B$ 的值。",
      "steps": [
        {
          "title": "用勾股定理求直角边 $AC$",
          "work": [
            "$\\because\\angle C=90^\\circ$，$AB=13$，$BC=12$",
            "$\\therefore AC=\\sqrt{AB^2-BC^2}$（勾股定理，$AB$ 是斜边）",
            "$=\\sqrt{13^2-12^2}$",
            "$=\\sqrt{169-144}=\\sqrt{25}=5$"
          ],
          "why": "算锐角三角函数需要用到对边、邻边和斜边，先补齐未知的直角边 $AC$。"
        },
        {
          "title": "按定义计算各三角函数值",
          "work": [
            "$\\angle B$ 的对边是 $AC=5$，邻边是 $BC=12$，斜边是 $AB=13$",
            "$\\angle A$ 的对边是 $BC=12$，邻边是 $AC=5$，斜边是 $AB=13$",
            "$\\therefore\\sin B=\\dfrac{AC}{AB}=\\dfrac{5}{13}$，$\\cos A=\\dfrac{AC}{AB}=\\dfrac{5}{13}$（锐角三角函数的定义）",
            "$\\tan B=\\dfrac{AC}{BC}=\\dfrac{5}{12}$，$\\cos B=\\dfrac{BC}{AB}=\\dfrac{12}{13}$"
          ],
          "why": "分清每个锐角各自的对边和邻边，再套正弦、余弦、正切的定义。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\tan B=\\dfrac{AC}{BC}=\\dfrac{5}{12}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\angle B$ 的对边是 $AC=5$，不是 $BC=12$，把邻边当成对边才得到 $\\dfrac{12}{13}$，正确值应为 $\\dfrac{5}{13}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\angle A$ 的邻边是 $AC=5$，不是 $BC=12$，把对边当成邻边才得到 $\\dfrac{12}{13}$，正确值应为 $\\dfrac{5}{13}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\angle B$ 的对边是 $AC=5$，邻边是 $BC=12$，所以 $\\tan B=\\dfrac{5}{12}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\dfrac{12}{5}$ 是 $\\dfrac{BC}{AC}=\\tan A$；$\\cos B$ 应是邻边比斜边 $\\dfrac{12}{13}$，且锐角余弦值小于 $1$。"
        }
      ],
      "pitfalls": [
        "不先画草图分清 $\\angle A$ 与 $\\angle B$ 的对边和邻边，容易把 $\\sin B$ 与 $\\cos B$ 弄混。"
      ],
      "summary": "求直角三角形的三角函数值：先定斜边、用勾股定理补齐三边，再看清所求角的对边与邻边。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。见到三条互相平行的直线被两条直线所截，求线段长时用。"
        }
      ],
      "keys": [
        {
          "q": "$AD\\parallel BE\\parallel CF$",
          "m": "三条平行线截两条直线，左边两段与右边两段对应成比例。",
          "at": [
            [
              1,
              "$\\because AD\\parallel BE\\parallel CF$"
            ]
          ]
        },
        {
          "q": "$AB=2$",
          "m": "$AB$ 与 $DE$ 都在上面两条平行线之间，是对应线段。",
          "at": [
            [
              1,
              "$AB=2$"
            ]
          ]
        },
        {
          "q": "$BC=4$",
          "m": "$BC$ 与 $EF$ 都在下面两条平行线之间，是对应线段。",
          "at": [
            [
              1,
              "$BC=4$"
            ]
          ]
        },
        {
          "q": "$EF=5$",
          "m": "代入比例式就能解出 $DE$。",
          "at": [
            [
              1,
              "$EF=5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DE$ 的长度",
          "m": "列出包含 $DE$ 的比例式并求解。"
        }
      ],
      "idea": "用平行线分线段成比例定理写出 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$，代入已知长度求解。",
      "steps": [
        {
          "title": "列比例式求 $DE$",
          "work": [
            "$\\because AD\\parallel BE\\parallel CF$",
            "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{2}{4}=\\dfrac{DE}{5}$（代入 $AB=2$，$BC=4$，$EF=5$）",
            "$4DE=10$（交叉相乘）",
            "$DE=\\dfrac{10}{4}=\\dfrac{5}{2}$（两边都除以 $4$ 并约分）"
          ],
          "why": "上段 $AB$ 对应上段 $DE$，下段 $BC$ 对应下段 $EF$，四个量里已知三个，正好列比例方程。"
        }
      ],
      "end": [
        1,
        "$DE=\\dfrac{10}{4}=\\dfrac{5}{2}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $AB+BC=2+4=6$ 错当成了 $DE$；若 $DE=6$，则 $\\dfrac{DE}{EF}=\\dfrac{6}{5}$，与 $\\dfrac{AB}{BC}=\\dfrac{1}{2}$ 不相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若 $DE=\\dfrac{3}{2}$，则 $\\dfrac{DE}{EF}=\\dfrac{3}{10}$，不等于 $\\dfrac{AB}{BC}=\\dfrac{1}{2}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "代入得 $\\dfrac{DE}{EF}=\\dfrac{5/2}{5}=\\dfrac{1}{2}=\\dfrac{AB}{BC}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $DE=\\dfrac{8}{3}$，则 $\\dfrac{DE}{EF}=\\dfrac{8}{15}$，不等于 $\\dfrac{AB}{BC}=\\dfrac{1}{2}$。"
        }
      ],
      "pitfalls": [
        "把比例式左右两边的上下顺序写反，列成 $\\dfrac{AB}{BC}=\\dfrac{EF}{DE}$，会错算成 $DE=10$。"
      ],
      "summary": "平行线分线段成比例：先对齐上段对上段、下段对下段，再代入求未知线段。"
    },
    "4": {
      "answer": "A",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果两个三角形有两个角分别相等，那么这两个三角形相似。有两个直角且有对顶角时，直接用这条判定。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似，对应边的比相等。写比例式时按相似符号中的顶点顺序一一对应。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "说明 $\\angle ABH=90^\\circ$，且边 $BC$ 在井口水平边 $BE$ 上。",
          "at": [
            [
              1,
              "四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "矩形 $BEFG$",
          "m": "说明 $\\angle FEH=90^\\circ$，且井深 $BG=EF$。",
          "at": [
            [
              1,
              "四边形 $BEFG$ 是矩形"
            ]
          ]
        },
        {
          "q": "$AB$ 为 $1$",
          "m": "$AB$ 是 $\\triangle ABH$ 的竖直直角边。",
          "at": [
            [
              2,
              "$AB=1$"
            ]
          ]
        },
        {
          "q": "$BH$ 为 $0.5$",
          "m": "$BH$ 是 $\\triangle ABH$ 的水平直角边，也能用来求 $HE$。",
          "at": [
            [
              2,
              "$BH=0.5$"
            ]
          ]
        },
        {
          "q": "$BE$ 为 $2.5$",
          "m": "用 $BE-BH$ 就能求出 $\\triangle FEH$ 的水平直角边 $HE$。",
          "at": [
            [
              2,
              "$BE=2.5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "井深 $BG$",
          "m": "先求与 $BG$ 相等的 $EF$。"
        }
      ],
      "idea": "先证 $\\triangle ABH\\sim\\triangle FEH$，再算出 $HE=BE-BH$，用相似比求出 $EF$，由矩形对边相等得到 $BG$。",
      "steps": [
        {
          "title": "证明 $\\triangle ABH\\sim\\triangle FEH$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，四边形 $BEFG$ 是矩形",
            "$\\therefore\\angle ABH=90^\\circ$，$\\angle FEH=90^\\circ$，$BG=EF$（正方形和矩形的四个角都是直角，矩形的对边相等）",
            "$\\therefore\\angle ABH=\\angle FEH$（等量代换）",
            "$\\because$ 窥衡杆 $AF$ 与井口边 $BE$ 交于点 $H$",
            "$\\therefore\\angle AHB=\\angle FHE$（对顶角相等）",
            "$\\therefore\\triangle ABH\\sim\\triangle FEH$（两角分别相等的两个三角形相似）"
          ],
          "why": "题图 2 中 $\\triangle ABH$ 和 $\\triangle FEH$ 在点 $H$ 处形成对顶角，且各有一个直角，正好证相似。"
        },
        {
          "title": "列比例式求 $EF$，再得 $BG$",
          "work": [
            "$\\because$ 点 $H$ 在线段 $BE$ 上，$BE=2.5$，$BH=0.5$",
            "$\\therefore HE=BE-BH=2.5-0.5=2$",
            "$\\because\\triangle ABH\\sim\\triangle FEH$",
            "$\\therefore\\dfrac{AB}{EF}=\\dfrac{BH}{HE}$（相似三角形的对应边成比例）",
            "$\\dfrac{1}{EF}=\\dfrac{0.5}{2}$（代入 $AB=1$，$BH=0.5$，$HE=2$）",
            "$0.5EF=2$（交叉相乘）",
            "$EF=4$（两边都除以 $0.5$）",
            "$\\therefore BG=EF=4$（由第 1 步 $BG=EF$）"
          ],
          "why": "点 $A$ 对点 $F$、点 $B$ 对点 $E$、点 $H$ 对点 $H$，所以竖直边 $AB$ 对 $FE$，水平边 $BH$ 对 $EH$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore BG=EF=4$"
      ],
      "check": "换一对三角形验算：由 $BH\\parallel GF$ 得 $\\triangle ABH\\sim\\triangle AGF$，所以 $\\dfrac{AB}{AG}=\\dfrac{BH}{GF}$，即 $\\dfrac{1}{AG}=\\dfrac{0.5}{2.5}=\\dfrac{1}{5}$，得 $AG=5$，则 $BG=AG-AB=5-1=4$，结果一致。",
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "算出 $HE=2$ 后，由 $\\dfrac{1}{EF}=\\dfrac{0.5}{2}$ 得 $BG=EF=4$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "没有从 $BE$ 中减去 $BH$，直接列成 $\\dfrac{1}{BG}=\\dfrac{0.5}{2.5}$，或者求出 $AG=5$ 后忘了减去 $AB=1$，都会得到 $5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若 $BG=6$，则 $EF=6$，$\\dfrac{AB}{EF}=\\dfrac{1}{6}$，不等于 $\\dfrac{BH}{HE}=\\dfrac{1}{4}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $BG=7$，则 $EF=7$，$\\dfrac{AB}{EF}=\\dfrac{1}{7}$，不等于 $\\dfrac{BH}{HE}=\\dfrac{1}{4}$。"
        }
      ],
      "pitfalls": [
        "忘记用 $BE-BH$ 求 $HE$，或者用 $\\triangle ABH\\sim\\triangle AGF$ 算出 $AG=5$ 后直接当成井深 $BG$，会错选 B。"
      ],
      "summary": "测量深度的相似应用：找直角和对顶角证相似，特别注意先算准比例式里每一段的长度。"
    },
    "5": {
      "answer": "D",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等。由对边平行可以找内错角证相似，由对边相等可以把边的比转化到对边上。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "若两个三角形的相似比为 $k$，则它们的面积比为 $k^2$。已知一个三角形的面积求另一个三角形的面积时用。"
        }
      ],
      "keys": [
        {
          "q": "▱$ABCD$",
          "m": "平行四边形的对边 $AD\\parallel BC$ 且 $AD=BC$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "$AE=2ED$",
          "m": "$AD=AE+ED=3ED$，从而得到 $ED$ 与 $BC$ 的比。",
          "at": [
            [
              1,
              "$\\because AE=2ED$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle DEF}=2$",
          "m": "已知小三角形面积，乘面积比的倍数即得大三角形面积。",
          "at": [
            [
              3,
              "$\\dfrac{2}{S_{\\triangle BCF}}=\\dfrac{1}{9}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$S_{\\triangle BCF}$",
          "m": "先求 $\\triangle DEF$ 与 $\\triangle BCF$ 的相似比，再平方求面积比。"
        }
      ],
      "idea": "先由平行四边形对边相等算出 $\\dfrac{ED}{BC}=\\dfrac{1}{3}$，再由 $AD\\parallel BC$ 证 $\\triangle DEF\\sim\\triangle BCF$，最后用面积比等于相似比的平方求 $S_{\\triangle BCF}$。",
      "steps": [
        {
          "title": "求对应边 $ED$ 与 $BC$ 的比",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AD\\parallel BC$，$AD=BC$（平行四边形的对边平行且相等）",
            "$\\because AE=2ED$，点 $E$ 在边 $AD$ 上",
            "$\\therefore AD=AE+ED=2ED+ED=3ED$",
            "$\\therefore BC=AD=3ED$，即 $\\dfrac{ED}{BC}=\\dfrac{1}{3}$"
          ],
          "why": "题目给的是 $AE$ 和 $ED$ 的关系，但相似三角形的对应边是 $ED$ 和 $BC$，要先换算到 $ED:BC$。"
        },
        {
          "title": "证明 $\\triangle DEF\\sim\\triangle BCF$",
          "work": [
            "$\\because AD\\parallel BC$，点 $E$ 在 $AD$ 上",
            "$\\therefore\\angle EDF=\\angle CBF$，$\\angle DEF=\\angle BCF$（两直线平行，内错角相等）",
            "$\\therefore\\triangle DEF\\sim\\triangle BCF$（两角分别相等的两个三角形相似）"
          ],
          "why": "平行线夹着对角线 $BD$ 和线段 $CE$，两组内错角直接给出相似。"
        },
        {
          "title": "用面积比求 $S_{\\triangle BCF}$",
          "work": [
            "$\\because\\triangle DEF\\sim\\triangle BCF$，$\\dfrac{ED}{BC}=\\dfrac{1}{3}$",
            "$\\therefore\\dfrac{S_{\\triangle DEF}}{S_{\\triangle BCF}}=\\left(\\dfrac{ED}{BC}\\right)^2=\\left(\\dfrac{1}{3}\\right)^2=\\dfrac{1}{9}$（相似三角形面积的比等于相似比的平方）",
            "$\\dfrac{2}{S_{\\triangle BCF}}=\\dfrac{1}{9}$（代入 $S_{\\triangle DEF}=2$）",
            "$S_{\\triangle BCF}=2\\times 9=18$"
          ],
          "why": "由对应边的比平方得到面积比，代入已知面积即可。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$S_{\\triangle BCF}=2\\times 9=18$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $ED:BC$ 误当成 $ED:AE=1:2$，且忘记平方，直接算成 $2\\times 2=4$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "求对了相似比 $1:3$，但把面积比直接当成了相似比，算成 $2\\times 3=6$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "算出面积比是 $1:9$ 后，漏乘了 $S_{\\triangle DEF}=2$，直接把 $9$ 当成面积。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "相似比为 $1:3$，面积比为 $1:9$，所以 $S_{\\triangle BCF}=2\\times 9=18$。"
        }
      ],
      "pitfalls": [
        "把 $AE=2ED$ 直接当成 $ED:BC=1:2$，忽略了 $BC=AD=AE+ED=3ED$。",
        "忘记相似三角形面积比等于相似比的平方，直接用 $2\\times 3=6$ 而错选 B。"
      ],
      "summary": "平行四边形中的相似面积题：先把一边上的分点比换成与对边的比，证相似后再把相似比平方。"
    },
    "6": {
      "answer": "D",
      "knowledge": [
        {
          "name": "待定系数法求二次函数表达式",
          "content": "由图象判断函数是二次函数后，设 $s=at^2+bt+c$（$a\\ne 0$），代入已知点的坐标列方程组求出 $a$、$b$、$c$，再用剩余数据检验。"
        }
      ],
      "keys": [
        {
          "q": "图 $2$ 所示的函数图象",
          "m": "题图 2 中的图象经过原点 $(0,0)$ 且向上弯曲，是抛物线的一部分。",
          "at": [
            [
              1,
              "题图 2 图象是过原点的抛物线的一部分"
            ]
          ]
        },
        {
          "q": "以 $t$ 为横坐标，$s$ 为纵坐标",
          "m": "确定自变量是 $t$、因变量是 $s$，每列数据写成点 $(t,s)$ 代入二次函数。",
          "at": [
            [
              1,
              "设 $s=at^2+bt+c$（$a\\ne 0$）"
            ]
          ]
        },
        {
          "q": "如下表所示的几组数据",
          "m": "表格给出 $(0,0)$、$(1,4.5)$、$(2,14)$、$(3,28.5)$、$(4,48)$ 五组 $(t,s)$ 数据，用前三组求系数，用后两组检验。",
          "at": [
            [
              1,
              "把 $(0,0)$，$(1,4.5)$，$(2,14)$ 代入"
            ],
            [
              2,
              "当 $t=3$ 时，$s=\\dfrac{5}{2}\\times 3^2+2\\times 3=22.5+6=28.5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$s$ 与 $t$ 的函数关系式",
          "m": "求出系数 $a$、$b$、$c$，并验证全部数据都满足。"
        }
      ],
      "idea": "设二次函数 $s=at^2+bt+c$，代入前三组数据求出 $a$、$b$、$c$，再把后两组数据代入检验。",
      "steps": [
        {
          "title": "设二次函数并代入前三组数据",
          "work": [
            "由题图 2 图象是过原点的抛物线的一部分，设 $s=at^2+bt+c$（$a\\ne 0$）",
            "把 $(0,0)$，$(1,4.5)$，$(2,14)$ 代入，得",
            "$c=0$",
            "$a+b+0=4.5$，即 $a+b=4.5$ ①（代入 $c=0$）",
            "$4a+2b+0=14$，即 $4a+2b=14$ ②（代入 $c=0$）",
            "由②两边都除以 $2$，得 $2a+b=7$ ③",
            "③ $-$ ①，得 $a=7-4.5=2.5=\\dfrac{5}{2}$",
            "把 $a=2.5$ 代入①，得 $b=4.5-2.5=2$",
            "$\\therefore s=\\dfrac{5}{2}t^2+2t$"
          ],
          "why": "三个未知系数用前三组数字最小的数据去算最简便，$(0,0)$ 直接把 $c$ 定为 $0$。"
        },
        {
          "title": "用后两组数据检验",
          "work": [
            "当 $t=3$ 时，$s=\\dfrac{5}{2}\\times 3^2+2\\times 3=22.5+6=28.5$（与表中数据相同）",
            "当 $t=4$ 时，$s=\\dfrac{5}{2}\\times 4^2+2\\times 4=40+8=48$（与表中数据相同）",
            "$\\therefore s$ 与 $t$ 的函数关系式为 $s=\\dfrac{5}{2}t^2+2t$（选项中写作 $S=\\dfrac{5}{2}t^2+2t$）"
          ],
          "why": "三点只能确定一条抛物线，再检验其余两点才能确认全部五组数据都满足这个表达式。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore s$ 与 $t$ 的函数关系式为 $s=\\dfrac{5}{2}t^2+2t$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $t=1$ 代入得 $\\dfrac{3}{2}+3=4.5$ 看似对，但把 $t=2$ 代入得 $\\dfrac{3}{2}\\times 4+6=12\\ne 14$，只验了一组数就容易误选。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $t=1$ 代入得 $\\dfrac{3}{2}-3=-1.5\\ne 4.5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "一次项系数符号弄反了，把 $t=1$ 代入得 $\\dfrac{5}{2}-2=0.5\\ne 4.5$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "把 $t=0,1,2,3,4$ 分别代入，算出的值依次为 $0,4.5,14,28.5,48$，与表格完全一致。"
        }
      ],
      "pitfalls": [
        "做选择题时只代一组数据 $(1,4.5)$ 就作决定，会误选同样过 $(1,4.5)$ 的 A 项。至少要检验两组非零数据。"
      ],
      "summary": "由表格与图象求二次函数表达式：先用前三组数待定系数，再用其余数据检验。"
    },
    "7": {
      "answer": "B",
      "knowledge": [
        {
          "name": "二次函数图象与系数 $a$、$b$、$c$ 的关系",
          "content": "抛物线 $y=ax^2+bx+c$（$a\\ne 0$）开口向下时 $a<0$，与 $y$ 轴正半轴相交时 $c>0$，对称轴为直线 $x=-\\dfrac{b}{2a}$。结合对称轴位置和特殊点的函数值可判断含 $a$、$b$、$c$ 的式子符号。"
        },
        {
          "name": "不等式的性质",
          "content": "不等式两边同乘一个负数时，不等号的方向必须改变。已知 $a<0$ 且要把对称轴不等式去分母乘 $2a$ 时，最容易忘变号。"
        }
      ],
      "keys": [
        {
          "q": "开口向下，对称轴在 $-1$ 与 $0$ 之间，点 $B$ 在 $(-2,0)$ 左侧",
          "src": "题图",
          "m": "由开口得 $a<0$；由 $-1<-\\dfrac{b}{2a}<0$ 得 $b<0$ 且 $2a<b$；由点 $B$ 在 $-2$ 左侧得 $x=-2$ 时 $y>0$。",
          "at": [
            [
              1,
              "$\\because$ 抛物线开口向下"
            ],
            [
              2,
              "$\\because$ 题图中点 $B$ 在 $(-2,0)$ 的左侧"
            ],
            [
              3,
              "$\\because$ 题图中对称轴在直线 $x=-1$ 的右侧"
            ]
          ]
        },
        {
          "q": "与 $x$ 轴交于点 $A(1, 0)$",
          "m": "把 $x=1$，$y=0$ 代入得 $a+b+c=0$，可以把 $b$ 换成 $-a-c$。",
          "at": [
            [
              4,
              "$\\because$ 抛物线经过点 $A(1,0)$"
            ]
          ]
        },
        {
          "q": "与 $y$ 轴的正半轴交于点 $C$",
          "m": "点 $C$ 坐标是 $(0,c)$，在 $x$ 轴上方，所以 $c>0$。",
          "at": [
            [
              1,
              "$\\because$ 抛物线与 $y$ 轴正半轴交于点 $C(0,c)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确结论的个数",
          "m": "逐一判断①②③④的对错，再统计正确个数。"
        }
      ],
      "idea": "先从题图读出 $a$、$b$、$c$ 的符号判断①，再看 $x=-2$ 处的高度判断②，接着用对称轴 $-1<-\\dfrac{b}{2a}<0$ 判断③，最后把过点 $A(1,0)$ 得到的等式与③的不等式结合判断④。",
      "steps": [
        {
          "title": "判断 $a$、$b$、$c$ 的符号（结论①）",
          "work": [
            "$\\because$ 抛物线开口向下",
            "$\\therefore a<0$",
            "$\\because$ 对称轴（图中红色虚线）在 $y$ 轴左侧，即 $-\\dfrac{b}{2a}<0$",
            "$\\therefore\\dfrac{b}{2a}>0$（两边都乘 $-1$，不等号变向）",
            "$\\because 2a<0$（由 $a<0$ 得）",
            "$\\therefore b<0$（商为正数，分子分母同号）",
            "$\\because$ 抛物线与 $y$ 轴正半轴交于点 $C(0,c)$",
            "$\\therefore c>0$",
            "$\\therefore abc>0$（两个负数与一个正数相乘，积为正数），结论①正确"
          ],
          "why": "判断 $abc$ 的符号，先分别确定 $a$、$b$、$c$ 各自的正负。"
        },
        {
          "title": "看 $x=-2$ 时的函数值（结论②）",
          "work": [
            "把 $x=-2$ 代入 $y=ax^2+bx+c$，得 $y=4a-2b+c$",
            "$\\because$ 题图中点 $B$ 在 $(-2,0)$ 的左侧，且抛物线开口向下",
            "$\\therefore$ 当 $x=-2$ 时，抛物线上的点（图中蓝色虚线顶端）在 $x$ 轴上方",
            "$\\therefore 4a-2b+c>0$，结论②正确"
          ],
          "why": "$4a-2b+c$ 正好是 $x=-2$ 时对应的函数值，看图象在 $x=-2$ 处位于 $x$ 轴上方还是下方即可。"
        },
        {
          "title": "由对称轴位置判断 $2a-b$ 的符号（结论③）",
          "work": [
            "$\\because$ 题图中对称轴在直线 $x=-1$ 的右侧，即 $-\\dfrac{b}{2a}>-1$",
            "$\\therefore\\dfrac{b}{2a}<1$（两边都乘 $-1$，不等号变向）",
            "$\\because 2a<0$",
            "$\\therefore b>2a$（两边都乘负数 $2a$，不等号变向）",
            "$\\therefore 2a-b<0$（移项），结论③错误"
          ],
          "why": "结论③只含 $a$ 和 $b$，直接从对称轴 $-\\dfrac{b}{2a}$ 与 $-1$ 的大小关系去推。"
        },
        {
          "title": "结合点 $A(1,0)$ 判断 $3a+c$（结论④）",
          "work": [
            "$\\because$ 抛物线经过点 $A(1,0)$",
            "$\\therefore a+b+c=0$（代入 $x=1$，$y=0$）",
            "$\\therefore b=-a-c$（移项）",
            "由第 3 步知 $b>2a$",
            "$\\therefore -a-c>2a$（用 $-a-c$ 替换 $b$）",
            "$\\therefore 3a+c<0$（移项），故 $3a+c=0$ 不成立，结论④错误",
            "综上，正确的结论是①②，共 $2$ 个"
          ],
          "why": "结论④只含 $a$ 和 $c$，用点 $A(1,0)$ 的等式消去 $b$，就能和第 3 步的 $b>2a$ 接上。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "正确的结论是①②，共 $2$ 个"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏判了①或②，实际上 $abc>0$ 和 $4a-2b+c>0$ 都成立。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "只有①②正确，③④错误，共 $2$ 个。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把题图中的对称轴错看成了恰好经过 $-1$，从而推出 $b=2a$、$3a+c=0$（误判④对），或在③中乘负数 $2a$ 时忘变号（误判③对），都会多算成 $3$ 个。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "③和④都不成立，不可能四个结论全正确。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 352.26\"><line x1=\"26\" y1=\"256.97\" x2=\"384\" y2=\"256.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"245.42\" y1=\"326.26\" x2=\"245.42\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M384,256.97 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M245.42,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"69.31,362.2 70.93,354.94 72.55,347.77 74.18,340.69 75.8,333.7 77.43,326.8 79.05,320 80.67,313.28 82.3,306.66 83.92,300.13 85.55,293.69 87.17,287.34 88.79,281.08 90.42,274.92 92.04,268.84 93.67,262.86 95.29,256.97 96.91,251.17 98.54,245.46 100.16,239.84 101.79,234.31 103.41,228.88 105.03,223.53 106.66,218.28 108.28,213.12 109.91,208.05 111.53,203.07 113.15,198.18 114.78,193.39 116.4,188.68 118.03,184.07 119.65,179.55 121.27,175.12 122.9,170.78 124.52,166.53 126.15,162.38 127.77,158.31 129.39,154.34 131.02,150.45 132.64,146.66 134.27,142.96 135.89,139.36 137.51,135.84 139.14,132.41 140.76,129.08 142.39,125.84 144.01,122.68 145.63,119.62 147.26,116.65 148.88,113.78 150.51,110.99 152.13,108.3 153.75,105.69 155.38,103.18 157,100.76 158.63,98.43 160.25,96.19 161.87,94.05 163.5,91.99 165.12,90.03 166.75,88.15 168.37,86.37 169.99,84.68 171.62,83.08 173.24,81.58 174.87,80.16 176.49,78.84 178.11,77.6 179.74,76.46 181.36,75.41 182.99,74.45 184.61,73.58 186.23,72.81 187.86,72.12 189.48,71.53 191.11,71.03 192.73,70.61 194.35,70.29 195.98,70.07 197.6,69.93 199.23,69.88 200.85,69.93 202.47,70.07 204.1,70.29 205.72,70.61 207.35,71.03 208.97,71.53 210.59,72.12 212.22,72.81 213.84,73.58 215.47,74.45 217.09,75.41 218.71,76.46 220.34,77.6 221.96,78.84 223.59,80.16 225.21,81.58 226.83,83.08 228.46,84.68 230.08,86.37 231.71,88.15 233.33,90.03 234.95,91.99 236.58,94.05 238.2,96.19 239.83,98.43 241.45,100.76 243.07,103.18 244.7,105.69 246.32,108.3 247.95,110.99 249.57,113.78 251.19,116.65 252.82,119.62 254.44,122.68 256.07,125.84 257.69,129.08 259.31,132.41 260.94,135.84 262.56,139.36 264.19,142.96 265.81,146.66 267.43,150.45 269.06,154.34 270.68,158.31 272.31,162.38 273.93,166.53 275.55,170.78 277.18,175.12 278.8,179.55 280.43,184.07 282.05,188.68 283.67,193.39 285.3,198.18 286.92,203.07 288.55,208.05 290.17,213.12 291.79,218.28 293.42,223.53 295.04,228.88 296.67,234.31 298.29,239.84 299.91,245.46 301.54,251.17 303.16,256.97 304.79,262.86 306.41,268.84 308.03,274.92 309.66,281.08 311.28,287.34 312.91,293.69 314.53,300.13 316.15,306.66 317.78,313.28 319.4,320 321.03,326.8 322.65,333.7 324.27,340.69 325.9,347.77 327.52,354.94 329.15,362.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"199.23\" y1=\"308.94\" x2=\"199.23\" y2=\"40.44\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.94\" y1=\"256.97\" x2=\"129.94\" y2=\"153.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.94\" y1=\"253.97\" x2=\"129.94\" y2=\"259.97\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"187.68\" y1=\"253.97\" x2=\"187.68\" y2=\"259.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"303.16\" y1=\"253.97\" x2=\"303.16\" y2=\"259.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"380\" y=\"274.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"253.42\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"229.42\" y=\"272.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"119.94\" y=\"274.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-2</text><text x=\"175.68\" y=\"274.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><circle cx=\"303.16\" cy=\"256.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.16\" y=\"272.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A(1, 0)</text><circle cx=\"95.29\" cy=\"256.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"77.29\" y=\"272.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"245.42\" cy=\"106.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"253.42\" y=\"104.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"129.94\" cy=\"153.03\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"17.94\" y=\"143.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">(-2, 4a-2b+c)</text><text x=\"123.23\" y=\"47.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">x = -b/(2a)</text></svg>",
          "caption": "对称轴落在 $-1$ 与 $0$ 之间，且 $x=-2$ 时抛物线在 $x$ 轴上方",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对称轴 $x=-\\dfrac{b}{2a}$，满足 $-1<-\\dfrac{b}{2a}<0$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$x=-2$ 处对应的纵坐标 $4a-2b+c>0$"
            }
          ]
        }
      ],
      "pitfalls": [
        "没看清题图里 $-1$ 刻度线在对称轴的左边，误以为对称轴就是 $x=-1$，会把结论④判对而错选 C。",
        "把 $-\\dfrac{b}{2a}>-1$ 变形时，忘记 $a<0$，两边乘 $2a$ 没变号，会把结论③判对。"
      ],
      "summary": "由二次函数图象判断系数结论：先看开口、对称轴、与 $y$ 轴交点定符号，再代特殊 $x$ 值，乘负数一定要变不等号方向。"
    },
    "8": {
      "answer": "A",
      "knowledge": [
        {
          "name": "等边三角形的“三线合一”",
          "content": "等边三角形每条边上的高、中线和对角的平分线互相重合。边长为 $a$ 的等边三角形，高为 $\\dfrac{\\sqrt{3}}{2}a$，顶角被分成两个 $30^\\circ$ 角。"
        },
        {
          "name": "直角三角形中的正切",
          "content": "在直角三角形中，锐角的正切等于对边比邻边。遇到已知锐角正切值但该角不在直角三角形里时，设法找一个与它相等的角放进直角三角形。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $6$ 的等边三角形",
          "m": "作高 $AH\\perp BC$ 后，立即可得 $BH=CH=3$，$\\angle BAH=\\angle CAH=30^\\circ$，$AH=3\\sqrt{3}$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是边长为 $6$ 的等边三角形"
            ]
          ]
        },
        {
          "q": "$\\angle DAE=30^\\circ$",
          "m": "正好等于 $\\angle CAH=30^\\circ$，两角同时减去公共部分 $\\angle HAE$ 就能得到 $\\angle DAH=\\angle EAC$。",
          "at": [
            [
              2,
              "$\\because\\angle DAE=30^\\circ$，$\\angle CAH=30^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\tan\\angle EAC=\\frac{1}{3}$",
          "m": "因为 $\\angle DAH=\\angle EAC$，所以 $\\tan\\angle DAH=\\dfrac{1}{3}$，在 $\\text{Rt}\\triangle ADH$ 中直接算出 $DH$。",
          "at": [
            [
              3,
              "$\\therefore\\tan\\angle DAH=\\tan\\angle EAC=\\dfrac{1}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BD$ 的长度",
          "m": "算出 $DH$ 后，用 $BH-DH$ 求 $BD$。"
        }
      ],
      "idea": "过点 $A$ 作 $BC$ 边上的高 $AH$，利用 $\\angle CAH=\\angle DAE=30^\\circ$ 证出 $\\angle DAH=\\angle EAC$，再在 $\\text{Rt}\\triangle ADH$ 中由正切值求出 $DH$，最后用 $BH-DH$ 得 $BD$。",
      "steps": [
        {
          "title": "作高 $AH\\perp BC$，求 $BH$ 和 $AH$",
          "work": [
            "过点 $A$ 作 $AH\\perp BC$ 于点 $H$（图中红色虚线）",
            "$\\because\\triangle ABC$ 是边长为 $6$ 的等边三角形，$AH\\perp BC$",
            "$\\therefore BH=CH=\\dfrac{1}{2}BC=3$，$\\angle BAH=\\angle CAH=\\dfrac{1}{2}\\angle BAC=30^\\circ$（等边三角形三线合一）",
            "在 $\\text{Rt}\\triangle AHC$ 中，$\\angle AHC=90^\\circ$",
            "$\\therefore AH=\\sqrt{AC^2-CH^2}=\\sqrt{6^2-3^2}=\\sqrt{27}=3\\sqrt{3}$（勾股定理）"
          ],
          "why": "等边三角形作高既能分出两个 $30^\\circ$ 角，又能造出直角三角形来用正切。"
        },
        {
          "title": "确定点 $D$、$E$ 的位置，证 $\\angle DAH=\\angle EAC$",
          "work": [
            "在 $\\text{Rt}\\triangle AHC$ 中，$\\tan\\angle CAH=\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$",
            "$\\because\\tan\\angle EAC=\\dfrac{1}{3}<\\dfrac{\\sqrt{3}}{3}=\\tan\\angle CAH$（$1<\\sqrt{3}$）",
            "$\\therefore\\angle EAC<\\angle CAH=30^\\circ$（锐角的正切值随角度增大而增大）",
            "$\\therefore$ 点 $E$ 在线段 $HC$ 上，又 $\\angle DAE=30^\\circ>\\angle EAC$ 且点 $D$ 在边 $BC$ 上，故点 $D$ 在点 $E$ 的左侧，射线 $AH$ 在 $\\angle DAE$ 的内部",
            "$\\because\\angle DAE=30^\\circ$，$\\angle CAH=30^\\circ$",
            "$\\therefore\\angle DAH+\\angle HAE=30^\\circ$，$\\angle EAC+\\angle HAE=30^\\circ$",
            "$\\therefore\\angle DAH=\\angle EAC$（等量代换，两边同减 $\\angle HAE$，图中蓝色标出的两个角相等）",
            "又 $\\because\\angle DAH=\\angle EAC<30^\\circ=\\angle BAH$，$\\therefore$ 点 $D$ 在线段 $BH$ 上"
          ],
          "why": "已知的是 $\\angle EAC$ 的正切，但 $\\triangle AEC$ 不是直角三角形；把 $\\angle EAC$ 转化成 $\\text{Rt}\\triangle ADH$ 中的 $\\angle DAH$，正切立刻能用上。"
        },
        {
          "title": "在 $\\text{Rt}\\triangle ADH$ 中求 $DH$，再求 $BD$",
          "work": [
            "在 $\\text{Rt}\\triangle ADH$（图中橙色区域）中，$\\angle AHD=90^\\circ$",
            "$\\therefore\\tan\\angle DAH=\\dfrac{DH}{AH}$（正切的定义）",
            "$\\because\\angle DAH=\\angle EAC$，$\\tan\\angle EAC=\\dfrac{1}{3}$",
            "$\\therefore\\tan\\angle DAH=\\tan\\angle EAC=\\dfrac{1}{3}$",
            "$\\dfrac{DH}{3\\sqrt{3}}=\\dfrac{1}{3}$（代入 $AH=3\\sqrt{3}$）",
            "$DH=\\sqrt{3}$（两边都乘 $3\\sqrt{3}$）",
            "$\\because$ 点 $D$ 在线段 $BH$ 上，$BH=3$",
            "$\\therefore BD=BH-DH=3-\\sqrt{3}$"
          ],
          "why": "已经算出 $AH=3\\sqrt{3}$ 和 $\\tan\\angle DAH=\\dfrac{1}{3}$，先求 $DH$，再从 $BH$ 中减去 $DH$ 就得 $BD$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore BD=BH-DH=3-\\sqrt{3}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$BH=3$，$DH=\\sqrt{3}$，所以 $BD=BH-DH=3-\\sqrt{3}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $BH$ 与 $DH$ 相加得 $3+\\sqrt{3}$，算出来的是 $DC=CH+DH$，不是 $BD$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$3\\sqrt{3}$ 是等边三角形的高 $AH$ 的长度，不是 $BD$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\sqrt{3}$ 是 $DH$ 的长度，算完 $DH$ 后忘记再用 $BH-DH$ 求 $BD$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 375.76\"><polygon points=\"205,58.43 120.27,312.62 205,312.62\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><path d=\"M205,58.43 L205,92.43 A34,34 0 0,1 194.25,90.69 Z\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M205,58.43 L227,96.54 A44,44 0 0,1 213.82,101.54 Z\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"205\" y1=\"58.43\" x2=\"58.24\" y2=\"312.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.24\" y1=\"312.62\" x2=\"351.76\" y2=\"312.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"351.76\" y1=\"312.62\" x2=\"205\" y2=\"58.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"58.43\" x2=\"120.27\" y2=\"312.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"58.43\" x2=\"257.02\" y2=\"312.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"58.43\" x2=\"205\" y2=\"312.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"205,302.62 215,302.62 215,312.62\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M205,92.43 A34,34 0 0,1 194.25,90.69\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M227,96.54 A44,44 0 0,1 213.82,101.54\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"205\" cy=\"58.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"200\" y=\"48.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"58.24\" cy=\"312.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.24\" y=\"328.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"351.76\" cy=\"312.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.76\" y=\"328.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"120.27\" cy=\"312.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"114.27\" y=\"330.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"205\" cy=\"312.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"200\" y=\"330.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"257.02\" cy=\"312.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"253.02\" y=\"330.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "过点 $A$ 作 $AH\\perp BC$ 于点 $H$，把 $\\angle EAC$ 转化到 $\\text{Rt}\\triangle ADH$ 中",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "高 $AH$，$AH=3\\sqrt{3}$，$BH=CH=3$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的角 $\\angle DAH=\\angle EAC$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "求 $DH$ 所在的 $\\text{Rt}\\triangle ADH$"
            }
          ]
        }
      ],
      "pitfalls": [
        "求出 $DH=\\sqrt{3}$ 后直接选 D，忘了题目问的是 $BD$ 而不是 $DH$。",
        "没判断点 $D$ 在 $H$ 的左侧还是右侧，误算成 $BH+DH=3+\\sqrt{3}$ 而错选 B。"
      ],
      "summary": "等边三角形里见到 $30^\\circ$ 角和三角函数：优先作高分出 $30^\\circ$ 角，利用角的和差把已知角转化进直角三角形。"
    },
    "9": {
      "answer": "B",
      "knowledge": [
        {
          "name": "配方法解一元二次方程",
          "content": "把方程 $b^2-2b-12=0$ 移项成 $b^2-2b=12$，两边同加一次项系数一半的平方（即 $1$），写成 $(b-1)^2=13$ 再开平方。解出的根还要结合边长为正数取舍。"
        }
      ],
      "keys": [
        {
          "q": "$a^2=b^2+c^2-2bc\\cos A$",
          "m": "题目给了 $\\angle A=60^\\circ$，所以选用含 $\\cos A$ 的这个公式。",
          "at": [
            [
              1,
              "$a^2=b^2+c^2-2bc\\cos A$"
            ]
          ]
        },
        {
          "q": "$AB=2$，$BC=4$",
          "m": "$\\angle C$ 的对边是 $c=AB=2$，$\\angle A$ 的对边是 $a=BC=4$。",
          "at": [
            [
              1,
              "把 $a=4$，$c=2$"
            ]
          ]
        },
        {
          "q": "$\\angle A=60^\\circ$",
          "m": "$\\cos 60^\\circ=\\dfrac{1}{2}$，代入公式能消去三角函数。",
          "at": [
            [
              1,
              "$\\cos 60^\\circ=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 的长",
          "m": "$\\angle B$ 的对边是 $b=AC$，解方程后只留正数根。"
        }
      ],
      "idea": "先对号入座确定 $a=4$、$c=2$、$b=AC$，代入含 $\\cos A$ 的余弦定理公式得到关于 $b$ 的一元二次方程，再配方求解并舍去负根。",
      "steps": [
        {
          "title": "代入公式列方程",
          "work": [
            "在 $\\triangle ABC$ 中，$\\angle A$ 的对边 $a=BC=4$，$\\angle C$ 的对边 $c=AB=2$，设 $\\angle B$ 的对边 $AC=b$（$b>0$）",
            "把 $a=4$，$c=2$，$\\angle A=60^\\circ$ 代入 $a^2=b^2+c^2-2bc\\cos A$（其中 $\\cos 60^\\circ=\\dfrac{1}{2}$）",
            "$4^2=b^2+2^2-2\\times b\\times 2\\times\\dfrac{1}{2}$",
            "$16=b^2+4-2b$",
            "$b^2-2b=12$（移项、合并）"
          ],
          "why": "已知的是 $\\angle A$，三个公式里只有第一个含 $\\cos A$，必须把 $a$、$b$、$c$ 与对边对应准确。"
        },
        {
          "title": "配方法解方程并取舍",
          "work": [
            "$b^2-2b+1=12+1$（两边都加 $1$ 配方）",
            "$(b-1)^2=13$",
            "$b-1=\\sqrt{13}$ 或 $b-1=-\\sqrt{13}$",
            "$b_1=\\sqrt{13}+1$，$b_2=1-\\sqrt{13}$",
            "$\\because\\sqrt{13}>3>1$，$\\therefore 1-\\sqrt{13}<0$",
            "$\\because$ 边长 $b>0$，$\\therefore b_2=1-\\sqrt{13}$ 舍去",
            "$\\therefore AC=\\sqrt{13}+1$"
          ],
          "why": "方程有两个根，三角形的边长必须是正数，所以把负根舍去。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AC=\\sqrt{13}+1$"
      ],
      "check": "验证三边能否构成三角形：$AB=2$，$BC=4$，$AC=\\sqrt{13}+1\\approx 4.61$，满足 $4-2<4.61<4+2$；再把 $b=\\sqrt{13}+1$ 代回右边：$(\\sqrt{13}+1)^2+2^2-2(\\sqrt{13}+1)=14+2\\sqrt{13}+4-2\\sqrt{13}-2=16=4^2$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\triangle ABC$ 误当成直角三角形用勾股定理算 $\\sqrt{4^2-2^2}=\\sqrt{12}=2\\sqrt{3}$，没有使用余弦定理。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "方程 $b^2-2b-12=0$ 的正根就是 $\\sqrt{13}+1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把公式里的减号错写成了加号（即解了 $b^2+2b-12=0$），才会得到正根 $\\sqrt{13}-1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $b=3\\sqrt{2}$ 代入 $b^2-2b-12$ 得 $18-6\\sqrt{2}-12=6-6\\sqrt{2}\\ne 0$，不是方程的根。"
        }
      ],
      "pitfalls": [
        "没有分清 $a$ 是 $\\angle A$ 的对边 $BC$，把 $a$ 和 $b$ 对反，会代错公式。",
        "把公式里的 $-2bc\\cos A$ 漏掉负号，会算成 $b^2+2b-12=0$ 而错选 C。"
      ],
      "summary": "阅读理解型公式题：先把字母与几何边角一一对号入座，再按给定公式代入并解方程取舍。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "二次函数的顶点与增减性",
          "content": "抛物线 $y=(x-m)^2-m$ 开口向上，顶点为 $(m,-m)$，对称轴为直线 $x=m$。当 $x<m$ 时，$y$ 随 $x$ 的增大而减小；当 $x>m$ 时，$y$ 随 $x$ 的增大而增大。"
        },
        {
          "name": "抛物线与线段（多边形）有交点的临界法",
          "content": "含参数的抛物线移动时，与固定图形有交点的最大、最小参数值，通常出现在抛物线刚好经过图形角点（或与边相切）的临界位置。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $OADC$ 中，点 $A(0, 2)$，点 $C(2, 0)$",
          "m": "可知四个顶点为 $O(0,0)$、$A(0,2)$、$D(2,2)$、$C(2,0)$，边在 $0\\le x\\le 2$、$0\\le y\\le 2$ 的边界上。",
          "at": [
            [
              1,
              "正方形 $OADC$ 的四个顶点为 $O(0,0)$，$A(0,2)$，$D(2,2)$，$C(2,0)$"
            ]
          ]
        },
        {
          "q": "$y=(x-m)^2-m$",
          "m": "开口向上，顶点为 $(m,-m)$，顶点都在直线 $y=-x$ 上。",
          "at": [
            [
              1,
              "抛物线 $y=(x-m)^2-m$ 开口向上，顶点为 $(m,-m)$"
            ]
          ]
        },
        {
          "q": "有交点",
          "m": "要求抛物线在 $0\\le x\\le 2$ 的部分不能全部高于正方形上边 $AD$，也不能全部低于下边 $OC$。",
          "at": [
            [
              2,
              "要使抛物线与正方形有交点"
            ],
            [
              3,
              "要使抛物线与正方形有交点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m$ 的最大值和最小值",
          "m": "分别找抛物线向左上方离开点 $A$ 和向右下方离开点 $D$ 的两个临界 $m$ 值。"
        }
      ],
      "idea": "先明确抛物线开口向上、顶点 $(m,-m)$ 沿直线 $y=-x$ 移动。$m$ 减小时抛物线向左上方移动，最后离开点 $A(0,2)$；$m$ 增大时抛物线向右下方移动，最后离开点 $D(2,2)$。分别代入点 $A$ 和点 $D$ 求出临界值并验证中间始终有交点。",
      "steps": [
        {
          "title": "写出正方形顶点与抛物线移动规律",
          "work": [
            "由 $A(0,2)$，$C(2,0)$ 及正方形性质，得正方形 $OADC$ 的四个顶点为 $O(0,0)$，$A(0,2)$，$D(2,2)$，$C(2,0)$",
            "抛物线 $y=(x-m)^2-m$ 开口向上，顶点为 $(m,-m)$，对称轴为直线 $x=m$",
            "当 $m$ 变化时，顶点 $(m,-m)$ 在直线 $y=-x$（图中绿色虚线）上移动"
          ],
          "why": "看清抛物线往哪边移动，才能找准最先碰上和最后离开的是正方形的哪两个顶点。"
        },
        {
          "title": "求 $m$ 的最小值（经过点 $A$ 的临界位置）",
          "work": [
            "当 $m<0$ 时，对称轴 $x=m$ 在 $y$ 轴左侧，在 $0\\le x\\le 2$ 内，$y$ 随 $x$ 的增大而增大",
            "$\\therefore$ 抛物线在 $0\\le x\\le 2$ 内的最低点在 $x=0$ 处，纵坐标为 $(0-m)^2-m=m^2-m>0$（由 $m<0$ 得 $m^2>0$ 且 $-m>0$）",
            "要使抛物线与正方形有交点，需 $x=0$ 处的纵坐标不大于点 $A$ 的纵坐标 $2$，即 $m^2-m\\le 2$",
            "当恰好经过点 $A(0,2)$ 时（图中蓝色虚线），$m^2-m=2$",
            "$m^2-m-2=0$，$(m-2)(m+1)=0$，解得 $m_1=-1$，$m_2=2$",
            "$\\because m<0$，$\\therefore m=-1$（当 $m<-1$ 时，$m^2-m>2$，在 $0\\le x\\le 2$ 内抛物线全在边 $AD$ 上方，无交点）",
            "$\\therefore m$ 的最小值为 $-1$"
          ],
          "why": "$m$ 越往负方向走，顶点越往左上方移，抛物线右支抬得越高，最后卡在左上角点 $A(0,2)$。"
        },
        {
          "title": "求 $m$ 的最大值（经过点 $D$ 的临界位置）",
          "work": [
            "当 $m>2$ 时，对称轴 $x=m$ 在直线 $x=2$ 右侧，在 $0\\le x\\le 2$ 内，$y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 在 $0\\le x\\le 2$ 内，抛物线在 $x=0$ 处的纵坐标 $m^2-m>2$（由 $m>2$ 得 $m(m-1)>2\\times 1=2$），最低点在 $x=2$ 处，纵坐标为 $(2-m)^2-m$",
            "要使抛物线与正方形有交点，需 $x=2$ 处的纵坐标不大于点 $D$ 的纵坐标 $2$，即 $(2-m)^2-m\\le 2$",
            "当恰好经过点 $D(2,2)$ 时（图中红色虚线），$(2-m)^2-m=2$",
            "$m^2-4m+4-m=2$，$m^2-5m+2=0$",
            "由求根公式得 $m=\\dfrac{5\\pm\\sqrt{25-8}}{2}=\\dfrac{5\\pm\\sqrt{17}}{2}$",
            "$\\because 4<\\sqrt{17}<5$，$\\therefore\\dfrac{5-\\sqrt{17}}{2}<\\dfrac{1}{2}<2$（不满足 $m>2$，舍去），$\\dfrac{5+\\sqrt{17}}{2}>\\dfrac{9}{2}>2$，故取 $m=\\dfrac{5+\\sqrt{17}}{2}$",
            "当 $m>\\dfrac{5+\\sqrt{17}}{2}$ 时，$(2-m)^2-m>2$，在 $0\\le x\\le 2$ 内抛物线全在边 $AD$ 上方，无交点",
            "$\\therefore m$ 的最大值为 $\\dfrac{5+\\sqrt{17}}{2}$"
          ],
          "why": "$m$ 往正方向增大超过 $2$ 后，顶点在正方形右下方，抛物线左支从左往右下降，最后离开的是右上角点 $D(2,2)$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore m$ 的最大值为 $\\dfrac{5+\\sqrt{17}}{2}$"
      ],
      "check": "验证中间 $-1\\le m\\le\\dfrac{5+\\sqrt{17}}{2}$ 全程均有交点：当 $-1\\le m\\le 0$ 时，抛物线与 $y$ 轴交点 $(0,m^2-m)$ 的纵坐标在 $0$ 到 $2$ 之间，落在线段 $OA$ 上；当 $0<m\\le 1$ 时，令 $y=0$ 得 $x=m+\\sqrt{m}$，满足 $0<m+\\sqrt{m}\\le 2$，落在线段 $OC$ 上；当 $1<m\\le 4$ 时，令 $y=0$ 得 $x=m-\\sqrt{m}$，满足 $0<m-\\sqrt{m}\\le 2$，落在线段 $OC$ 上；当 $4<m\\le\\dfrac{5+\\sqrt{17}}{2}$ 时，点 $(2,(2-m)^2-m)$ 的纵坐标在 $0$ 到 $2$ 之间，落在线段 $CD$ 上。因此该区间内全程都有交点。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把抛物线经过点 $C(2,0)$ 算出的 $m=4$ 错当成了最大值，实际上 $m=4$ 时抛物线还与上边 $AD$ 相交，继续增大 $m$ 到经过点 $D(2,2)$ 才离开正方形。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "解 $m^2-5m+2=0$ 时误取了较小的根 $\\dfrac{5-\\sqrt{17}}{2}$，而 $\\dfrac{5-\\sqrt{17}}{2}<2$，不是最大值。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "既把经过原点 $O(0,0)$ 的 $m=0$ 错当成了最小值，又把经过点 $C(2,0)$ 的 $m=4$ 错当成了最大值。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "最大值在经过点 $D(2,2)$ 时取到 $\\dfrac{5+\\sqrt{17}}{2}$，最小值在经过点 $A(0,2)$ 时取到 $-1$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 436.53\"><polygon points=\"139.73,197.6 139.73,114.93 222.4,114.93 222.4,197.6\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"197.6\" x2=\"396\" y2=\"197.6\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"139.73\" y1=\"412.53\" x2=\"139.73\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,197.6 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M139.73,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"139.73,197.6 139.73,114.93 222.4,114.93 222.4,197.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.53\" y1=\"98.4\" x2=\"350.53\" y2=\"408.4\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"28.13,36.81 29.02,39.82 29.92,42.8 30.81,45.73 31.7,48.63 32.59,51.48 33.48,54.3 34.37,57.08 35.26,59.83 36.15,62.53 37.05,65.19 37.94,67.82 38.83,70.41 39.72,72.96 40.61,75.47 41.5,77.94 42.39,80.38 43.28,82.77 44.18,85.13 45.07,87.45 45.96,89.73 46.85,91.97 47.74,94.18 48.63,96.34 49.52,98.47 50.41,100.56 51.31,102.61 52.2,104.62 53.09,106.59 53.98,108.53 54.87,110.43 55.76,112.28 56.65,114.1 57.54,115.88 58.44,117.63 59.33,119.33 60.22,121 61.11,122.62 62,124.21 62.89,125.76 63.78,127.28 64.67,128.75 65.57,130.18 66.46,131.58 67.35,132.94 68.24,134.26 69.13,135.54 70.02,136.78 70.91,137.99 71.8,139.15 72.7,140.28 73.59,141.37 74.48,142.42 75.37,143.43 76.26,144.41 77.15,145.34 78.04,146.24 78.93,147.1 79.83,147.92 80.72,148.7 81.61,149.45 82.5,150.15 83.39,150.82 84.28,151.44 85.17,152.03 86.06,152.59 86.96,153.1 87.85,153.57 88.74,154.01 89.63,154.41 90.52,154.76 91.41,155.09 92.3,155.37 93.19,155.61 94.09,155.82 94.98,155.98 95.87,156.11 96.76,156.2 97.65,156.25 98.54,156.27 99.43,156.24 100.32,156.18 101.22,156.07 102.11,155.93 103,155.76 103.89,155.54 104.78,155.28 105.67,154.99 106.56,154.65 107.45,154.28 108.35,153.87 109.24,153.43 110.13,152.94 111.02,152.41 111.91,151.85 112.8,151.25 113.69,150.61 114.58,149.93 115.48,149.21 116.37,148.46 117.26,147.66 118.15,146.83 119.04,145.96 119.93,145.05 120.82,144.1 121.71,143.12 122.61,142.09 123.5,141.03 124.39,139.93 125.28,138.79 126.17,137.61 127.06,136.39 127.95,135.14 128.84,133.84 129.74,132.51 130.63,131.14 131.52,129.73 132.41,128.28 133.3,126.8 134.19,125.27 135.08,123.71 135.97,122.11 136.87,120.47 137.76,118.79 138.65,117.07 139.54,115.32 140.43,113.53 141.32,111.69 142.21,109.82 143.1,107.92 144,105.97 144.89,103.98 145.78,101.96 146.67,99.9 147.56,97.8 148.45,95.66 149.34,93.48 150.23,91.26 151.13,89.01 152.02,86.72 152.91,84.38 153.8,82.01 154.69,79.61 155.58,77.16 156.47,74.67 157.36,72.15 158.26,69.59 159.15,66.99 160.04,64.35 160.93,61.67 161.82,58.96 162.71,56.2 163.6,53.41 164.49,50.58 165.39,47.71 166.28,44.8 167.17,41.85 168.06,38.87 168.95,35.85 169.84,32.78 170.73,29.68\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"205.87,23.62 207,30.32 208.14,36.96 209.28,43.53 210.41,50.05 211.55,56.5 212.69,62.89 213.82,69.21 214.96,75.48 216.1,81.68 217.23,87.82 218.37,93.89 219.51,99.91 220.64,105.86 221.78,111.75 222.92,117.57 224.05,123.34 225.19,129.04 226.33,134.68 227.46,140.25 228.6,145.77 229.74,151.22 230.87,156.61 232.01,161.93 233.15,167.2 234.28,172.4 235.42,177.53 236.56,182.61 237.69,187.62 238.83,192.58 239.97,197.46 241.1,202.29 242.24,207.05 243.38,211.75 244.51,216.39 245.65,220.97 246.79,225.48 247.92,229.93 249.06,234.32 250.2,238.65 251.33,242.91 252.47,247.11 253.61,251.25 254.74,255.32 255.88,259.34 257.02,263.29 258.15,267.17 259.29,271 260.43,274.76 261.56,278.46 262.7,282.1 263.84,285.68 264.97,289.19 266.11,292.64 267.25,296.03 268.38,299.35 269.52,302.62 270.66,305.82 271.79,308.96 272.93,312.03 274.07,315.04 275.2,317.99 276.34,320.88 277.48,323.71 278.61,326.47 279.75,329.17 280.89,331.81 282.02,334.38 283.16,336.9 284.3,339.35 285.43,341.73 286.57,344.06 287.71,346.32 288.84,348.52 289.98,350.66 291.12,352.73 292.25,354.75 293.39,356.7 294.53,358.58 295.66,360.41 296.8,362.17 297.94,363.87 299.07,365.51 300.21,367.08 301.35,368.6 302.48,370.05 303.62,371.43 304.76,372.76 305.89,374.02 307.03,375.22 308.17,376.36 309.3,377.43 310.44,378.45 311.58,379.4 312.71,380.28 313.85,381.11 314.99,381.87 316.12,382.57 317.26,383.21 318.4,383.78 319.53,384.29 320.67,384.74 321.81,385.13 322.94,385.46 324.08,385.72 325.22,385.92 326.35,386.05 327.49,386.13 328.63,386.14 329.76,386.09 330.9,385.98 332.04,385.8 333.17,385.56 334.31,385.26 335.45,384.9 336.58,384.48 337.72,383.99 338.86,383.44 339.99,382.82 341.13,382.15 342.27,381.41 343.4,380.61 344.54,379.75 345.68,378.82 346.81,377.83 347.95,376.78 349.09,375.67 350.22,374.49 351.36,373.25 352.5,371.95 353.63,370.59 354.77,369.16 355.91,367.68 357.04,366.12 358.18,364.51 359.32,362.84 360.45,361.1 361.59,359.3 362.73,357.43 363.86,355.51 365,353.52 366.14,351.47 367.27,349.35 368.41,347.18 369.55,344.94 370.68,342.64 371.82,340.27 372.96,337.85 374.09,335.36 375.23,332.81 376.37,330.19 377.5,327.52 378.64,324.78 379.78,321.98 380.91,319.12 382.05,316.19 383.19,313.2 384.32,310.15 385.46,307.04 386.6,303.86 387.73,300.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"215.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"147.73\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"123.73\" y=\"213.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"139.73\" cy=\"114.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.73\" y=\"108.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A(0, 2)</text><circle cx=\"222.4\" cy=\"114.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"230.4\" y=\"108.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D(2, 2)</text><circle cx=\"222.4\" cy=\"197.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.4\" y=\"215.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C(2, 0)</text><circle cx=\"98.4\" cy=\"156.27\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"44.4\" y=\"172.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(-1, 1)</text><circle cx=\"328.28\" cy=\"386.14\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"270.28\" y=\"402.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">(m, -m)</text><text x=\"203.47\" y=\"327.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">y = -x</text><text x=\"44.67\" y=\"61.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">m = -1</text><text x=\"256\" y=\"61.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">m = (5+√17)/2</text></svg>",
          "caption": "顶点 $(m,-m)$ 沿直线 $y=-x$ 移动时，经过点 $A$ 与经过点 $D$ 的两个临界位置",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$m=-1$ 时的抛物线，恰好经过点 $A(0,2)$（最小值）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$m=\\dfrac{5+\\sqrt{17}}{2}$ 时的抛物线，恰好经过点 $D(2,2)$（最大值）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "所有顶点 $(m,-m)$ 所在的直线 $y=-x$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "正方形 $OADC$"
            }
          ]
        }
      ],
      "pitfalls": [
        "以为抛物线离开正方形的最后一点是右下角 $C(2,0)$，算出 $(2-m)^2-m=0$ 得 $m=4$ 而错选 A。抛物线左支是向左上翘的，经过 $C$ 后还会与上边 $AD$ 相交，最后离开的是右上角 $D(2,2)$。"
      ],
      "summary": "动抛物线与正方形有交点求参数最值：先画出顶点移动路线，判断抛物线最后离开哪两个角点，代入角点坐标并结合对称轴位置取舍。"
    },
    "11": {
      "answer": "$\\dfrac{3}{5}$",
      "knowledge": [
        {
          "name": "比例的性质（设 $k$ 法）",
          "content": "由 $\\dfrac{a}{b}=\\dfrac{m}{n}$ 可设 $a=mk$，$b=nk$（$k\\ne 0$），代入分式约去 $k$ 即可求值。已知两数之比求齐次分式的值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=\\frac{5}{2}$",
          "m": "可以设 $a=5k$，$b=2k$（$k\\ne 0$），把两个字母都用 $k$ 表示。",
          "at": [
            [
              1,
              "设 $a=5k$，$b=2k$（$k\\ne 0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a-b}{a}=$",
          "m": "代入 $a$、$b$ 并约去 $k$。"
        }
      ],
      "idea": "设 $a=5k$，$b=2k$（$k\\ne 0$），代入所求分式化简即可。",
      "steps": [
        {
          "title": "设 $k$ 代入化简",
          "work": [
            "$\\because\\dfrac{a}{b}=\\dfrac{5}{2}$",
            "设 $a=5k$，$b=2k$（$k\\ne 0$）",
            "$\\therefore\\dfrac{a-b}{a}=\\dfrac{5k-2k}{5k}=\\dfrac{3k}{5k}$",
            "$=\\dfrac{3}{5}$（分子分母同时约去 $k$）"
          ],
          "why": "只知道 $a$ 和 $b$ 的比，不知道它们各自的值，用设 $k$ 法就能把 $k$ 约掉。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{3}{5}$"
      ],
      "check": "换拆项法检验：由 $\\dfrac{a}{b}=\\dfrac{5}{2}$ 得 $\\dfrac{b}{a}=\\dfrac{2}{5}$，所以 $\\dfrac{a-b}{a}=\\dfrac{a}{a}-\\dfrac{b}{a}=1-\\dfrac{2}{5}=\\dfrac{3}{5}$，正确。",
      "pitfalls": [
        "把分母看成 $b$，算成 $\\dfrac{5-2}{2}=\\dfrac{3}{2}$。要看清分母是 $a$ 不是 $b$。"
      ],
      "summary": "已知比值求分式的值：用设 $k$ 法代入约分，或把分式拆成含已知比的形式。"
    },
    "12": {
      "answer": "16",
      "knowledge": [
        {
          "name": "坡度（坡比）",
          "content": "斜坡的铅直高度与水平宽度的比叫做坡度（或坡比），记作 $i=\\tan\\alpha=\\dfrac{\\text{铅直高度}}{\\text{水平宽度}}$。拦水坝、山坡类应用题中用来求坡角或水平宽度。"
        },
        {
          "name": "含 $30^\\circ$ 角的直角三角形性质",
          "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。求出坡角为 $30^\\circ$ 后可直接把坝高乘 $2$ 得坡面长。"
        }
      ],
      "keys": [
        {
          "q": "迎水坡 $AB$ 的坡比是 $1:\\sqrt{3}$",
          "m": "即铅直高度 $BC$ 与水平宽度 $AC$ 的比 $\\dfrac{BC}{AC}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$，正好是 $\\tan A$。",
          "at": [
            [
              1,
              "$\\therefore\\tan A=\\dfrac{BC}{AC}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$"
            ]
          ]
        },
        {
          "q": "坝高 $BC=8\\text{m}$",
          "m": "$BC$ 是 $\\angle A=30^\\circ$ 的对边，斜边 $AB$ 是 $BC$ 的 $2$ 倍。",
          "at": [
            [
              2,
              "代入 $BC=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "坡面 $AB$ 的长度",
          "m": "在 $\\text{Rt}\\triangle ABC$ 中求斜边 $AB$。"
        }
      ],
      "idea": "先由坡比算出 $\\tan A=\\dfrac{\\sqrt{3}}{3}$ 得到 $\\angle A=30^\\circ$，再在 $\\text{Rt}\\triangle ABC$ 中用 $30^\\circ$ 角的性质求斜边 $AB$。",
      "steps": [
        {
          "title": "由坡比求坡角 $\\angle A$",
          "work": [
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$",
            "$\\because$ 迎水坡 $AB$ 的坡比是 $1:\\sqrt{3}$",
            "$\\therefore\\tan A=\\dfrac{BC}{AC}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$（坡比等于铅直高度与水平宽度的比）",
            "$\\therefore\\angle A=30^\\circ$（$\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$）"
          ],
          "why": "坡比就是坡角的正切值，先定出特殊角 $\\angle A=30^\\circ$。"
        },
        {
          "title": "求坡面 $AB$ 的长",
          "work": [
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$\\angle A=30^\\circ$",
            "$\\therefore AB=2BC$（直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
            "代入 $BC=8$，得 $AB=2\\times 8$",
            "$\\therefore AB=16$（$\\text{m}$）"
          ],
          "why": "斜边 $AB$ 是 $30^\\circ$ 角对边 $BC$ 的 $2$ 倍，直接乘 $2$ 就得出结果。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AB=16$"
      ],
      "check": "用勾股定理验算：由 $\\dfrac{BC}{AC}=\\dfrac{1}{\\sqrt{3}}$ 得 $AC=8\\sqrt{3}$，则 $AB=\\sqrt{8^2+(8\\sqrt{3})^2}=\\sqrt{64+192}=\\sqrt{256}=16$，正确。",
      "pitfalls": [
        "把坡比误记成“铅直高度比坡面长（斜边）”，直接用 $8\\times\\sqrt{3}=8\\sqrt{3}$ 当成 $AB$。坡比的分母是水平宽度 $AC$，不是斜边 $AB$。"
      ],
      "summary": "坡比问题：先牢记坡比等于铅直高度除以水平宽度（即坡角的正切），再用三角函数或勾股定理求斜坡长。"
    },
    "13": {
      "answer": "②",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组对应边成比例，并且它们的夹角相等，那么这两个三角形相似。网格中的直角三角形，只要比较两条直角边的比是否相等即可。"
        }
      ],
      "keys": [
        {
          "q": "各个小正方形的边长均相等",
          "m": "可以设每个小正方形的边长为 $1$，直接数格数算直角边长度。",
          "at": [
            [
              1,
              "设每个小正方形的边长为 $1$"
            ]
          ]
        },
        {
          "q": "“马走日”",
          "m": "题图中标出的位置①②③④正好都是“马”走日字一步能到达的格点。",
          "at": [
            [
              2,
              "逐个检查位置①②③④"
            ]
          ]
        },
        {
          "q": "“帅”、“车”、“相”所在位置的格点构成的三角形",
          "m": "数格子可知“帅、车、相”构成直角三角形，两条直角边分别是 $4$ 和 $2$。",
          "at": [
            [
              1,
              "“帅”到“车”是水平线段，长为 $4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "“马”应该落在位置",
          "m": "找到能与“炮”、“兵”构成两直角边之比为 $1:2$ 的直角三角形的位置。"
        }
      ],
      "idea": "设每格边长为 $1$，先数出“帅、车、相”三角形的两条直角边之比，再依次检查四个备选位置与“炮、兵”构成的三角形。",
      "steps": [
        {
          "title": "求“帅、车、相”三角形的形状与边长",
          "work": [
            "设每个小正方形的边长为 $1$",
            "由题图数格子：“帅”到“车”是水平线段，长为 $4$；“车”到“相”是竖直线段，长为 $2$",
            "$\\therefore$ “帅、车、相”构成直角三角形，两条直角边之比为 $2:4=1:2$"
          ],
          "why": "要找相似三角形，必须先把已知参考三角形的形状和边的比数清楚。"
        },
        {
          "title": "逐个检验位置①②③④",
          "work": [
            "由题图知，“兵”到“炮”是竖直线段，长为 $2$，逐个检查位置①②③④：",
            "落到位置①时，位置①在“兵”与“炮”之间，三点共线，不能构成三角形",
            "落到位置②时，“炮”到位置②是水平线段，长为 $1$，与“兵”到“炮”垂直，构成直角三角形，两条直角边之比为 $1:2$",
            "由两边成比例且夹角相等（均为 $90^\\circ$），“马、炮、兵”构成的三角形与“帅、车、相”构成的三角形相似",
            "落到位置③时，“炮”到位置③水平长为 $3$，两直角边之比为 $2:3\\ne 1:2$，不相似",
            "落到位置④时，“兵”与“炮”到位置④的距离均为 $\\sqrt{4^2+1^2}=\\sqrt{17}$，三边为 $2$、$\\sqrt{17}$、$\\sqrt{17}$，不满足勾股定理（不是直角三角形），不相似",
            "$\\therefore$ “马”应该落在位置②处"
          ],
          "why": "四个位置逐一排除，能确保不会漏掉多解，也清楚为什么只能选②。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ “马”应该落在位置②处"
      ],
      "pitfalls": [
        "没仔细数“帅”到“车”是 $4$ 格而不是 $3$ 格，或者把“兵”到“炮”当成 $3$ 格，会导致直角边之比算错。"
      ],
      "summary": "网格相似三角形：先设每格边长为 $1$，利用横竖网格线找直角、数边长，再比较直角边的比。"
    },
    "14": {
      "answer": "$(10\\sqrt{5}-10)$ 或 $(30-10\\sqrt{5})$",
      "knowledge": [
        {
          "name": "黄金分割",
          "content": "把线段 $AB$ 分成两条线段 $AC$ 和 $BC$，若较长线段与全长的比等于较短线段与较长线段的比，则这个点叫黄金分割点，较长线段等于全长的 $\\dfrac{\\sqrt{5}-1}{2}$。每条线段有两个黄金分割点，题目没指定谁长时必须分类讨论。"
        }
      ],
      "keys": [
        {
          "q": "舞台 $AB$ 的长为 $20\\text{m}$",
          "m": "全长 $AB=20$，较长一段等于 $20\\times\\dfrac{\\sqrt{5}-1}{2}$。",
          "at": [
            [
              1,
              "$AC=20\\times\\dfrac{\\sqrt{5}-1}{2}$"
            ]
          ]
        },
        {
          "q": "一个黄金分割点",
          "m": "没说明 $AC$ 是较长线段还是较短线段，因此有两个答案。",
          "at": [
            [
              1,
              "当 $AC$ 是较长线段（即 $AC>BC$）时"
            ],
            [
              2,
              "当 $AC$ 是较短线段（即 $AC<BC$）时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 的长",
          "m": "把两种情况算出的结果都写上。"
        }
      ],
      "idea": "一条线段有两个黄金分割点，分别计算 $AC$ 是较长线段和 $AC$ 是较短线段这两种情况。",
      "steps": [
        {
          "title": "情况一：$AC$ 是较长线段",
          "work": [
            "当 $AC$ 是较长线段（即 $AC>BC$）时",
            "$AC=20\\times\\dfrac{\\sqrt{5}-1}{2}$（黄金分割中，较长线段等于全长的 $\\dfrac{\\sqrt{5}-1}{2}$）",
            "$=10(\\sqrt{5}-1)=10\\sqrt{5}-10$（$\\text{m}$）"
          ],
          "why": "黄金分割点靠近 $B$ 端时，$AC$ 是较长段，直接乘黄金比 $\\dfrac{\\sqrt{5}-1}{2}$。"
        },
        {
          "title": "情况二：$AC$ 是较短线段",
          "work": [
            "当 $AC$ 是较短线段（即 $AC<BC$）时，较长线段是 $BC=10\\sqrt{5}-10$",
            "$\\therefore AC=AB-BC=20-(10\\sqrt{5}-10)$",
            "$=20-10\\sqrt{5}+10=30-10\\sqrt{5}$（$\\text{m}$）",
            "综上，$AC$ 的长为 $(10\\sqrt{5}-10)\\text{ m}$ 或 $(30-10\\sqrt{5})\\text{ m}$"
          ],
          "why": "黄金分割点靠近 $A$ 端时，$BC$ 才是较长段，要用全长减去 $BC$ 得到 $AC$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$(10\\sqrt{5}-10)\\text{ m}$ 或 $(30-10\\sqrt{5})\\text{ m}$"
      ],
      "check": "验证较短段与较长段之比：$\\dfrac{30-10\\sqrt{5}}{10\\sqrt{5}-10}=\\dfrac{3-\\sqrt{5}}{\\sqrt{5}-1}=\\dfrac{(3-\\sqrt{5})(\\sqrt{5}+1)}{4}=\\dfrac{2\\sqrt{5}-2}{4}=\\dfrac{\\sqrt{5}-1}{2}$，满足黄金分割定义。",
      "pitfalls": [
        "只写出较长段 $10\\sqrt{5}-10$，漏掉第二种情况 $30-10\\sqrt{5}$。看到“一个黄金分割点”没说长短关系时，一定要写两个解。",
        "去括号 $20-(10\\sqrt{5}-10)$ 时忘了变号，错算成 $10-10\\sqrt{5}$。"
      ],
      "summary": "求黄金分割线段长：先看清题干有没有限定谁是较长段，没限定时两个答案都要算出来。"
    },
    "15": {
      "answer": "$\\dfrac{3}{4}$",
      "knowledge": [
        {
          "name": "正方形的性质",
          "content": "正方形的四条边相等，四个角都是 $90^\\circ$。青朱出入图由三个正方形拼成：直角边 $CB$ 上的正方形 $ABCD$、直角边 $CG$ 上的正方形 $CGFE$、斜边 $BE$ 上的正方形 $BHIE$。"
        },
        {
          "name": "同角的余角相等",
          "content": "如果两个角加上同一个角都等于 $90^\\circ$，那么这两个角相等。当两个直角有公共重叠部分时，用这条性质转化角。"
        }
      ],
      "keys": [
        {
          "q": "“青朱出入图”",
          "m": "图中正方形 $ABCD$、正方形 $CGFE$ 和斜放的正方形 $BHIE$ 的内角都是 $90^\\circ$，且正方形四条边相等。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $CGFE$ 和四边形 $BHIE$ 都是正方形"
            ]
          ]
        },
        {
          "q": "$CB=9$",
          "m": "$\\text{Rt}\\triangle BCE$ 的一条直角边 $CB=9$。",
          "at": [
            [
              2,
              "$\\therefore\\tan\\angle FEI=\\tan\\angle BEC=\\dfrac{CB}{CE}=\\dfrac{9}{12}$"
            ]
          ]
        },
        {
          "q": "$CG=12$",
          "m": "正方形 $CGFE$ 的边长是 $12$，所以 $CE=CG=12$。",
          "at": [
            [
              1,
              "$\\therefore CE=CG=12$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\tan\\angle FEI=$",
          "m": "把 $\\angle FEI$ 转化到三边已知的 $\\text{Rt}\\triangle BCE$ 中求正切。"
        }
      ],
      "idea": "利用正方形 $CGFE$ 和正方形 $BHIE$ 的两个直角有公共角 $\\angle CEI$，证出 $\\angle FEI=\\angle BEC$，再在 $\\text{Rt}\\triangle BCE$ 中算 $\\tan\\angle BEC$。",
      "steps": [
        {
          "title": "证 $\\angle FEI=\\angle BEC$ 并求 $CE$",
          "work": [
            "$\\because$ 四边形 $CGFE$ 和四边形 $BHIE$ 都是正方形（青朱出入图中的两个正方形）",
            "$\\therefore CE=CG=12$，$\\angle CEF=90^\\circ$，$\\angle BEI=90^\\circ$（图中绿色直角标记）",
            "$\\because\\angle FEI+\\angle CEI=\\angle CEF=90^\\circ$，$\\angle BEC+\\angle CEI=\\angle BEI=90^\\circ$",
            "$\\therefore\\angle FEI=\\angle BEC$（同角的余角相等，即图中红色标出的两个角）"
          ],
          "why": "在 $\\text{Rt}\\triangle EFI$（图中蓝色区域）里只知道 $EF=12$，不知道 $FI$；但把 $\\angle FEI$ 换成相等的 $\\angle BEC$，$\\angle BEC$ 所在的 $\\text{Rt}\\triangle BCE$ 两条直角边都知道。"
        },
        {
          "title": "在 $\\text{Rt}\\triangle BCE$ 中求正切值",
          "work": [
            "$\\because$ 四边形 $ABCD$ 和四边形 $CGFE$ 都是正方形，点 $B$、$C$、$G$ 共线",
            "$\\therefore\\angle BCE=90^\\circ$（正方形的内角都是直角）",
            "在 $\\text{Rt}\\triangle BCE$（图中橙色区域）中，$CB=9$，$CE=12$",
            "$\\therefore\\tan\\angle FEI=\\tan\\angle BEC=\\dfrac{CB}{CE}=\\dfrac{9}{12}$（正切的定义）",
            "$=\\dfrac{3}{4}$（分子分母同时约去 $3$）"
          ],
          "why": "等角的三角函数值相等，直接用 $\\angle BEC$ 的对边 $CB$ 除以邻边 $CE$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=\\dfrac{3}{4}$"
      ],
      "check": "也可证全等检验：在 $\\text{Rt}\\triangle EFI$（图中蓝色区域）和 $\\text{Rt}\\triangle ECB$ 中，$\\angle F=\\angle ECB=90^\\circ$，$\\angle FEI=\\angle CEB$，$EI=EB$，所以 $\\triangle EFI\\cong\\triangle ECB$（AAS），得 $FI=CB=9$，故 $\\tan\\angle FEI=\\dfrac{FI}{EF}=\\dfrac{9}{12}=\\dfrac{3}{4}$，一致。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 395.92\"><polygon points=\"57.19,221.89 183.88,221.89 183.88,52.97\" fill=\"#f59e0b\" fill-opacity=\"0.17\" stroke=\"none\"/><polygon points=\"183.88,52.97 352.81,52.97 352.81,179.66\" fill=\"#2563eb\" fill-opacity=\"0.17\" stroke=\"none\"/><path d=\"M183.88,52.97 L183.88,80.97 A28,28 0 0,1 167.08,75.37 Z\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M183.88,52.97 L211.88,52.97 A28,28 0 0,1 206.28,69.77 Z\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"57.19,95.2 57.19,221.89 183.88,221.89 183.88,95.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"183.88,221.89 352.81,221.89 352.81,52.97 183.88,52.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"57.19,221.89 226.12,348.58 352.81,179.66 183.88,52.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"176.68,62.57 186.28,69.77 193.48,60.17\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"183.88,61.97 192.88,61.97 192.88,52.97\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"174.88,221.89 174.88,212.89 183.88,212.89\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"343.81,52.97 343.81,61.97 352.81,61.97\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M183.88,80.97 A28,28 0 0,1 167.08,75.37\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M211.88,52.97 A28,28 0 0,1 206.28,69.77\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"57.19\" cy=\"95.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.19\" y=\"91.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.19\" cy=\"221.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.19\" y=\"227.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"183.88\" cy=\"221.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.88\" y=\"239.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"183.88\" cy=\"95.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"189.88\" y=\"109.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"183.88\" cy=\"52.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"178.88\" y=\"42.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"352.81\" cy=\"52.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"358.81\" y=\"48.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"352.81\" cy=\"221.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"358.81\" y=\"227.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"352.81\" cy=\"179.66\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.81\" y=\"183.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><circle cx=\"226.12\" cy=\"348.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.12\" y=\"366.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"116.54\" y=\"237.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">9</text><text x=\"262.35\" y=\"237.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text><text x=\"262.35\" y=\"44.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text></svg>",
          "caption": "由正方形 $BHIE$ 与正方形 $CGFE$ 的直角，将 $\\angle FEI$ 转化为 $\\angle BEC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等的角 $\\angle FEI=\\angle BEC$（同角的余角相等）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "正方形 $BHIE$ 的直角 $\\angle BEI=90^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "求正切值所在的 $\\text{Rt}\\triangle BCE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\angle FEI$ 所在的 $\\text{Rt}\\triangle EFI$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把对边和邻边写反，算成 $\\dfrac{CE}{CB}=\\dfrac{12}{9}=\\dfrac{4}{3}$。$\\angle BEC$ 的对边是 $CB=9$，邻边是 $CE=12$。"
      ],
      "summary": "网格或正方形拼图求锐角三角函数：利用直角互余把不好算的角转移到边长已知的直角三角形里。"
    },
    "16": {
      "answer": "$(2^{2023}, 2^{2022})$",
      "knowledge": [
        {
          "name": "位似图形的性质",
          "content": "以原点 $O$ 为位似中心的位似图形，所有对应顶点与原点 $O$ 共线，对应边的比等于对应顶点到原点距离的比。借助位似直线找规律，再归纳第 $n$ 个点的坐标。"
        }
      ],
      "keys": [
        {
          "q": "关于原点 $O$ 位似",
          "m": "所有正方形的左上顶点 $A_1,A_2,A_3,\\cdots$ 都在同一条过原点 $O$ 的射线上。",
          "at": [
            [
              2,
              "$\\because$ 这些正方形关于原点 $O$ 位似"
            ]
          ]
        },
        {
          "q": "点 $C_1$ 在 $A_2B_1$ 上，$C_2$ 在 $A_3B_2$ 上",
          "m": "相邻两个正方形紧挨着，下一个正方形左边的横坐标就是上一个正方形右边的横坐标。",
          "at": [
            [
              2,
              "点 $B_1$ 坐标为 $(2,0)$，故 $OB_1=2$"
            ]
          ]
        },
        {
          "q": "点 $A_1$ 坐标为 $(1, 1)$",
          "m": "定出第 $1$ 个正方形边长为 $1$，且射线 $OA_1$ 上每一点的横、纵坐标相等。",
          "at": [
            [
              1,
              "$\\because$ 点 $A_1$ 的坐标为 $(1,1)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $C_{2023}$ 的坐标",
          "m": "先算出 $C_1$、$C_2$、$C_3$ 的坐标找规律，再代入 $n=2023$。"
        }
      ],
      "idea": "先由 $A_1(1,1)$ 算出 $C_1$ 的坐标，再利用所有 $A_n$ 都在射线 $OA_1$ 上（横坐标等于纵坐标）依次推出 $C_2$、$C_3$，找到第 $n$ 个点 $C_n$ 的规律。",
      "steps": [
        {
          "title": "求第 $1$ 个正方形顶点 $C_1$ 的坐标",
          "work": [
            "$\\because$ 点 $A_1$ 的坐标为 $(1,1)$，四边形 $A_1BB_1C_1$ 是正方形且 $BB_1$ 在 $x$ 轴上",
            "$\\therefore OB=1$，正方形 $A_1BB_1C_1$ 的边长 $A_1B=BB_1=B_1C_1=1$",
            "$\\therefore OB_1=OB+BB_1=1+1=2$，即 $B_1(2,0)$",
            "$\\therefore C_1$ 的坐标为 $(2,1)$，即 $(2^1,2^0)$"
          ],
          "why": "点 $C_1$ 的横坐标是 $OB_1$，纵坐标是第 $1$ 个正方形的边长。"
        },
        {
          "title": "求 $C_2$、$C_3$ 的坐标",
          "work": [
            "$\\because$ 这些正方形关于原点 $O$ 位似",
            "$\\therefore$ 点 $O$、$A_1$、$A_2$、$A_3\\cdots$ 共线，又 $A_1B$、$A_2B_1$、$A_3B_2$ 均垂直于 $x$ 轴，故 $\\triangle OA_1B\\sim\\triangle OA_2B_1\\sim\\triangle OA_3B_2$（两角分别相等），得 $\\dfrac{A_2B_1}{OB_1}=\\dfrac{A_3B_2}{OB_2}=\\cdots=\\dfrac{A_1B}{OB}=\\dfrac{1}{1}=1$",
            "$\\therefore$ 每个正方形的边长都等于左下顶点到原点 $O$ 的距离",
            "第 $2$ 个正方形：点 $B_1$ 坐标为 $(2,0)$，故 $OB_1=2$，边长 $A_2B_1=2$，$OB_2=2+2=4$",
            "$\\therefore C_2(4,2)$，即 $(2^2,2^1)$",
            "第 $3$ 个正方形：$OB_2=4$，边长 $A_3B_2=4$，$OB_3=4+4=8$",
            "$\\therefore C_3(8,4)$，即 $(2^3,2^2)$"
          ],
          "why": "每次紧挨着画下一个正方形，边长翻倍，右边界到原点的距离也跟着翻倍。"
        },
        {
          "title": "归纳规律，写出 $C_{2023}$ 的坐标",
          "work": [
            "由 $C_1(2^1,2^0)$，$C_2(2^2,2^1)$，$C_3(2^3,2^2)$，每增加 $1$ 个正方形，横、纵坐标都乘 $2$",
            "$\\therefore$ 第 $n$ 个正方形右上顶点 $C_n$ 的坐标为 $(2^n,2^{n-1})$",
            "把 $n=2023$ 代入，得 $C_{2023}$ 的坐标为 $(2^{2023},2^{2022})$"
          ],
          "why": "规律里横坐标指数等于下标 $n$，纵坐标指数比下标小 $1$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$C_{2023}$ 的坐标为 $(2^{2023},2^{2022})$"
      ],
      "check": "用 $C_n$ 也在过原点的位似射线上验算：$C_1(2,1)$ 的横坐标是纵坐标的 $2$ 倍，而 $2^{2023}=2\\times 2^{2022}$，横坐标恰好是纵坐标的 $2$ 倍，符合位似性质。",
      "pitfalls": [
        "把 $A_{2023}(2^{2022},2^{2022})$ 当成 $C_{2023}$。$A_n$ 是左上顶点，$C_n$ 是右上顶点，横坐标是纵坐标的 $2$ 倍。",
        "指数写错成 $(2^{2022},2^{2021})$。把 $n=1$ 代入验一下：$(2^1,2^0)=(2,1)$ 才和 $C_1(2,1)$ 一致。"
      ],
      "summary": "坐标系位似找规律：先算前三个点的坐标，把数字写成幂的形式，再用 $n=1$ 核对通项公式的指数。"
    },
    "17": {
      "answer": "$\\dfrac{1}{2}$",
      "knowledge": [
        {
          "name": "特殊角的三角函数值",
          "content": "$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\tan 60^\\circ=\\sqrt{3}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$。混合计算时先全部替换成实数，再按先乘除后加减计算。"
        }
      ],
      "keys": [
        {
          "q": "$2\\cos 30^\\circ-\\tan 60^\\circ+\\sin 45^\\circ\\cos 45^\\circ$",
          "m": "四个三角函数都是特殊角，分别代入对应数值再计算。",
          "at": [
            [
              1,
              "原式 $=2\\times\\dfrac{\\sqrt{3}}{2}-\\sqrt{3}+\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}$"
            ]
          ]
        }
      ],
      "idea": "把四个特殊角的三角函数值全部代入，先算乘法，再算加减。",
      "steps": [
        {
          "title": "代入特殊角函数值并计算",
          "work": [
            "原式 $=2\\times\\dfrac{\\sqrt{3}}{2}-\\sqrt{3}+\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}$（分别代入 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\tan 60^\\circ=\\sqrt{3}$，$\\sin 45^\\circ=\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$）",
            "$=\\sqrt{3}-\\sqrt{3}+\\dfrac{2}{4}$（先算两处乘法）",
            "$=0+\\dfrac{1}{2}$（$\\sqrt{3}-\\sqrt{3}=0$，把 $\\dfrac{2}{4}$ 约分为 $\\dfrac{1}{2}$）",
            "$=\\dfrac{1}{2}$"
          ],
          "why": "先把每个三角函数换成实数，再一步一步算乘法和加减，不容易出错。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{1}{2}$"
      ],
      "pitfalls": [
        "把 $\\tan 60^\\circ$ 错记成 $\\dfrac{\\sqrt{3}}{3}$（那是 $\\tan 30^\\circ$），导致两项根式抵消不掉。",
        "把 $\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}$ 错算成 $\\dfrac{2}{2}=1$，忘了分母 $2\\times 2=4$。"
      ],
      "summary": "特殊角三角函数混合运算：逐个准确代入，先乘方和乘除，再合并同类二次根式。"
    },
    "18": {
      "answer": "（1）$BC=3\\sqrt{5}$；（2）$\\sin A=\\dfrac{\\sqrt{5}}{3}$",
      "knowledge": [
        {
          "name": "锐角三角函数的定义",
          "content": "在 $\\text{Rt}\\triangle ABC$（$\\angle C=90^\\circ$）中，$\\cos A=\\dfrac{AC}{AB}$，$\\sin A=\\dfrac{BC}{AB}$。已知一条边和一个三角函数值，可先求出斜边。"
        },
        {
          "name": "勾股定理",
          "content": "在直角三角形中，两条直角边的平方和等于斜边的平方。求出斜边后用勾股定理求另一条直角边。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle C=90^\\circ$",
          "m": "说明斜边是 $AB$，$\\angle A$ 的邻边是 $AC$，对边是 $BC$。",
          "at": [
            [
              1,
              "$\\because$ 在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$AC=6$",
          "m": "$\\angle A$ 的邻边长是 $6$，代入 $\\cos A$ 就能求出斜边 $AB$。",
          "at": [
            [
              1,
              "$\\dfrac{6}{AB}=\\dfrac{2}{3}$"
            ]
          ]
        },
        {
          "q": "$\\cos A=\\frac{2}{3}$",
          "m": "即 $\\dfrac{AC}{AB}=\\dfrac{2}{3}$。",
          "at": [
            [
              1,
              "$\\therefore\\cos A=\\dfrac{AC}{AB}=\\dfrac{2}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $BC$ 的长",
          "m": "先求 $AB$，再用勾股定理求 $BC$。"
        },
        {
          "goal": true,
          "q": "求 $\\sin A$ 的值",
          "m": "用 $BC$ 除以 $AB$ 并约分。"
        }
      ],
      "idea": "先由 $\\cos A=\\dfrac{AC}{AB}$ 算出斜边 $AB$，再用勾股定理求 $BC$，最后按定义算出 $\\sin A=\\dfrac{BC}{AB}$。",
      "steps": [
        {
          "title": "（1）先求斜边 $AB$，再用勾股定理求 $BC$",
          "work": [
            "$\\because$ 在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$",
            "$\\therefore\\cos A=\\dfrac{AC}{AB}=\\dfrac{2}{3}$（余弦的定义：邻边比斜边）",
            "$\\dfrac{6}{AB}=\\dfrac{2}{3}$（代入 $AC=6$）",
            "$2AB=18$（交叉相乘）",
            "$AB=9$（两边都除以 $2$）",
            "$\\therefore BC=\\sqrt{AB^2-AC^2}$（勾股定理）",
            "$=\\sqrt{9^2-6^2}=\\sqrt{81-36}=\\sqrt{45}=3\\sqrt{5}$"
          ],
          "why": "已知 $AC$ 和 $\\cos A$，把 $\\cos A$ 写成 $\\dfrac{AC}{AB}$ 就能先求出斜边 $AB$，进而求 $BC$。"
        },
        {
          "title": "（2）求 $\\sin A$ 的值",
          "work": [
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$BC=3\\sqrt{5}$，$AB=9$",
            "$\\therefore\\sin A=\\dfrac{BC}{AB}$（正弦的定义：对边比斜边）",
            "$=\\dfrac{3\\sqrt{5}}{9}=\\dfrac{\\sqrt{5}}{3}$（分子分母同时约去 $3$）"
          ],
          "why": "第（1）问已经算出对边 $BC$ 和斜边 $AB$，直接相除并化简成最简分数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=\\dfrac{3\\sqrt{5}}{9}=\\dfrac{\\sqrt{5}}{3}$"
      ],
      "check": "用 $\\sin^2 A+\\cos^2 A=1$ 验算：$\\left(\\dfrac{\\sqrt{5}}{3}\\right)^2+\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{5}{9}+\\dfrac{4}{9}=1$，正确。",
      "pitfalls": [
        "把 $\\cos A$ 写反成 $\\dfrac{AB}{AC}=\\dfrac{2}{3}$，算出 $AB=4$ 比直角边 $AC=6$ 还短，明显错误。",
        "化简 $\\sqrt{45}$ 时没化成最简二次根式 $3\\sqrt{5}$，或最后 $\\dfrac{3\\sqrt{5}}{9}$ 忘记约去 $3$。"
      ],
      "summary": "已知直角三角形的一边和余弦值：先用余弦定义求斜边，再用勾股定理求另一条直角边，最后求其他三角函数。"
    },
    "19": {
      "answer": "$\\triangle ABF\\sim\\triangle EAD$",
      "knowledge": [
        {
          "name": "矩形的性质",
          "content": "矩形的四个角都是直角，对边平行且相等。在矩形中找相似三角形，常从直角和平行线的内错角入手。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果两个三角形有两个角分别相等，那么这两个三角形相似。证相似前先按结论字母顺序对好对应角。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "得到 $\\angle D=90^\\circ$，且对边 $AB\\parallel CD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ]
          ]
        },
        {
          "q": "$BF\\perp AE$ 于点 $F$",
          "m": "得到直角 $\\angle AFB=90^\\circ$，与 $\\angle D$ 相等。",
          "at": [
            [
              1,
              "$\\because BF\\perp AE$ 于点 $F$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABF\\sim\\triangle EAD$",
          "m": "对应角是 $\\angle AFB=\\angle EDA$ 和 $\\angle BAF=\\angle AED$。"
        }
      ],
      "idea": "先由矩形和垂直找出一对直角 $\\angle AFB=\\angle EDA=90^\\circ$，再由矩形对边 $AB\\parallel CD$ 找出一对内错角 $\\angle BAF=\\angle AED$，从而证明相似。",
      "steps": [
        {
          "title": "找出一对相等的直角",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle D=90^\\circ$，$AB\\parallel CD$（矩形的四个角都是直角，对边平行）",
            "$\\because BF\\perp AE$ 于点 $F$",
            "$\\therefore\\angle AFB=90^\\circ$（垂直的定义）",
            "$\\therefore\\angle AFB=\\angle EDA$（都等于 $90^\\circ$）"
          ],
          "why": "要证 $\\triangle ABF\\sim\\triangle EAD$，按顶点顺序点 $F$ 对应点 $D$，先说明这两个直角相等。"
        },
        {
          "title": "找出一对相等的内错角，证明相似",
          "work": [
            "$\\because AB\\parallel CD$，点 $E$ 在边 $CD$ 上，点 $F$ 在线段 $AE$ 上",
            "$\\therefore\\angle BAF=\\angle AED$（两直线平行，内错角相等）",
            "$\\because$ 在 $\\triangle ABF$ 和 $\\triangle EAD$ 中，$\\angle AFB=\\angle EDA$，$\\angle BAF=\\angle AED$",
            "$\\therefore\\triangle ABF\\sim\\triangle EAD$（两角分别相等的两个三角形相似）"
          ],
          "why": "按顶点顺序点 $A$ 对应点 $E$，$AB$ 与 $DE$ 平行，截线是 $AE$，内错角正好给出一对相等的对应角。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore\\triangle ABF\\sim\\triangle EAD$"
      ],
      "check": "也可用互余验算：$\\angle BAF+\\angle EAD=\\angle BAD=90^\\circ$，在 $\\text{Rt}\\triangle ABF$ 中 $\\angle BAF+\\angle ABF=90^\\circ$，所以 $\\angle ABF=\\angle EAD$，同样能证出 $\\triangle ABF\\sim\\triangle EAD$。",
      "pitfalls": [
        "把内错角写错成 $\\angle ABF=\\angle AED$，没有核对平行线 $AB\\parallel CD$ 与截线 $AE$ 夹出的两个角分别是 $\\angle BAE$（即 $\\angle BAF$）和 $\\angle AED$。"
      ],
      "summary": "矩形里证两个直角三角形相似：先写一对直角相等，再用对边平行找内错角（或用同角的余角相等）找第二对等角。"
    },
    "20": {
      "answer": "（1）$\\triangle A'B'C'$ 见图解，其中 $A'(-2,2)$，$B'(4,6)$，$C'(0,6)$；（2）$(-2,2)$，$\\dfrac{1}{4}$",
      "knowledge": [
        {
          "name": "以原点为位似中心的坐标变化",
          "content": "在平面直角坐标系中，以原点为位似中心、位似比为 $k$ 时，同侧位似图形对应点的横、纵坐标都乘 $k$；异侧时都乘 $-k$。"
        },
        {
          "name": "位似图形的面积比",
          "content": "位似图形也是相似图形，它们的面积之比等于相似比的平方。注意分清题目问的是“原图形与新图形”的比，还是“新图形与原图形”的比。"
        }
      ],
      "keys": [
        {
          "q": "$A(-1, 1)$，$B(2, 3)$，$C(0, 3)$",
          "m": "把这三个点的横、纵坐标分别乘 $2$，就得到新三角形的三个顶点。",
          "at": [
            [
              1,
              "由 $A(-1,1)$ 得 $A'(-1\\times 2,1\\times 2)$"
            ]
          ]
        },
        {
          "q": "以坐标原点 $O$ 为位似中心",
          "m": "位似中心是原点，可以直接对坐标乘倍数。",
          "at": [
            [
              1,
              "位似中心为原点 $O$"
            ]
          ]
        },
        {
          "q": "在 $x$ 轴上方",
          "m": "$\\triangle ABC$ 本身就在 $x$ 轴上方，所以新图形与原图形在原点同侧，乘正数 $2$，不是 $-2$。",
          "at": [
            [
              1,
              "都在 $x$ 轴上方（原点同侧）"
            ]
          ]
        },
        {
          "q": "位似比为 $2$",
          "m": "$\\triangle A'B'C'$ 的边长是 $\\triangle ABC$ 的 $2$ 倍。",
          "at": [
            [
              1,
              "位似比为 $2$"
            ],
            [
              2,
              "相似比为 $1:2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ABC$ 与 $\\triangle A'B'C'$ 的面积之比",
          "m": "前小后大，相似比是 $1:2$，面积比是 $\\dfrac{1}{4}$。"
        }
      ],
      "idea": "先由“同侧、位似比为 $2$”把三个顶点的横、纵坐标都乘 $2$，描点连线作出 $\\triangle A'B'C'$；再读出 $A'$ 坐标，并把相似比 $1:2$ 平方得到面积比。",
      "steps": [
        {
          "title": "（1）算对应顶点坐标并作图",
          "work": [
            "$\\because\\triangle ABC$ 与 $\\triangle A'B'C'$ 都在 $x$ 轴上方（原点同侧），且位似中心为原点 $O$，位似比为 $2$",
            "$\\therefore$ 对应顶点的横坐标和纵坐标都乘 $2$（以原点为位似中心且同侧，坐标按位似比放缩）",
            "由 $A(-1,1)$ 得 $A'(-1\\times 2,1\\times 2)$，即 $A'(-2,2)$",
            "由 $B(2,3)$ 得 $B'(2\\times 2,3\\times 2)$，即 $B'(4,6)$",
            "由 $C(0,3)$ 得 $C'(0\\times 2,3\\times 2)$，即 $C'(0,6)$",
            "在坐标系中描出 $A'$、$B'$、$C'$，顺次连接得到 $\\triangle A'B'C'$（图中红色三角形）"
          ],
          "why": "先算出三个新顶点的精确坐标再描点，比直接凭肉眼延长射线更准；连接 $OA'$、$OB'$（图中蓝色虚线）可核对三点共线。"
        },
        {
          "title": "（2）写出点 $A'$ 坐标与面积之比",
          "work": [
            "由第 1 步知，点 $A'$ 的坐标为 $(-2,2)$",
            "$\\because\\triangle ABC$ 与 $\\triangle A'B'C'$ 位似，且 $\\triangle ABC$ 与 $\\triangle A'B'C'$ 的相似比为 $1:2$",
            "$\\therefore\\dfrac{S_{\\triangle ABC}}{S_{\\triangle A'B'C'}}=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$（相似三角形面积的比等于相似比的平方）"
          ],
          "why": "题目问的是 $\\triangle ABC$ 与 $\\triangle A'B'C'$ 的面积之比，顺序是小三角形比大三角形，所以相似比写 $1:2$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\dfrac{S_{\\triangle ABC}}{S_{\\triangle A'B'C'}}=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$"
      ],
      "check": "直接算两个三角形的面积验算：在 $\\triangle ABC$ 中，边 $CB$ 水平，长 $2-0=2$，点 $A$ 到直线 $y=3$ 的高为 $3-1=2$，故 $S_{\\triangle ABC}=\\dfrac{1}{2}\\times 2\\times 2=2$；在 $\\triangle A'B'C'$ 中，边 $C'B'$ 长 $4-0=4$，高为 $6-2=4$，故 $S_{\\triangle A'B'C'}=\\dfrac{1}{2}\\times 4\\times 4=8$，面积之比为 $\\dfrac{2}{8}=\\dfrac{1}{4}$，正确。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 363.64\"><polygon points=\"114.18,219.39 339.64,69.09 189.33,69.09\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"39.03\" y1=\"332.12\" x2=\"39.03\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.61\" y1=\"332.12\" x2=\"76.61\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"114.18\" y1=\"332.12\" x2=\"114.18\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.76\" y1=\"332.12\" x2=\"151.76\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.33\" y1=\"332.12\" x2=\"189.33\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.91\" y1=\"332.12\" x2=\"226.91\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"264.48\" y1=\"332.12\" x2=\"264.48\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"302.06\" y1=\"332.12\" x2=\"302.06\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"339.64\" y1=\"332.12\" x2=\"339.64\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"377.21\" y1=\"332.12\" x2=\"377.21\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"332.12\" x2=\"377.21\" y2=\"332.12\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"294.55\" x2=\"377.21\" y2=\"294.55\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"256.97\" x2=\"377.21\" y2=\"256.97\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"219.39\" x2=\"377.21\" y2=\"219.39\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"181.82\" x2=\"377.21\" y2=\"181.82\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"144.24\" x2=\"377.21\" y2=\"144.24\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"106.67\" x2=\"377.21\" y2=\"106.67\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"69.09\" x2=\"377.21\" y2=\"69.09\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.03\" y1=\"31.52\" x2=\"377.21\" y2=\"31.52\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"294.55\" x2=\"396\" y2=\"294.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"189.33\" y1=\"339.64\" x2=\"189.33\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,294.55 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M189.33,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"39.03\" y1=\"291.55\" x2=\"39.03\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"76.61\" y1=\"291.55\" x2=\"76.61\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"114.18\" y1=\"291.55\" x2=\"114.18\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"151.76\" y1=\"291.55\" x2=\"151.76\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"226.91\" y1=\"291.55\" x2=\"226.91\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"264.48\" y1=\"291.55\" x2=\"264.48\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"302.06\" y1=\"291.55\" x2=\"302.06\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"339.64\" y1=\"291.55\" x2=\"339.64\" y2=\"297.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186.33\" y1=\"256.97\" x2=\"192.33\" y2=\"256.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186.33\" y1=\"219.39\" x2=\"192.33\" y2=\"219.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186.33\" y1=\"181.82\" x2=\"192.33\" y2=\"181.82\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186.33\" y1=\"144.24\" x2=\"192.33\" y2=\"144.24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186.33\" y1=\"106.67\" x2=\"192.33\" y2=\"106.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186.33\" y1=\"69.09\" x2=\"192.33\" y2=\"69.09\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"189.33\" y1=\"294.55\" x2=\"114.18\" y2=\"219.39\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.33\" y1=\"294.55\" x2=\"339.64\" y2=\"69.09\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"151.76,256.97 264.48,181.82 189.33,181.82\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"114.18,219.39 339.64,69.09 189.33,69.09\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"312.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"197.33\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"173.33\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"35.03\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"72.61\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"110.18\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"147.76\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"222.91\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"260.48\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"298.06\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"335.64\" y=\"310.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"171.33\" y=\"260.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"171.33\" y=\"148.24\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"171.33\" y=\"110.67\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><circle cx=\"151.76\" cy=\"256.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.76\" y=\"271.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"264.48\" cy=\"181.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"272.48\" y=\"187.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"189.33\" cy=\"181.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"194.33\" y=\"197.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"114.18\" cy=\"219.39\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"50.18\" y=\"223.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">A'(-2, 2)</text><circle cx=\"339.64\" cy=\"69.09\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"323.64\" y=\"57.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">B'(4, 6)</text><circle cx=\"189.33\" cy=\"69.09\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"133.33\" y=\"63.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">C'(0, 6)</text></svg>",
          "caption": "以原点 $O$ 为位似中心，在 $x$ 轴上方放大为原来 $2$ 倍得到的 $\\triangle A'B'C'$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "所求位似图形 $\\triangle A'B'C'$，顶点坐标为原坐标乘 $2$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "过原点 $O$ 连接对应顶点的射线 $OA'$ 与 $OB'$"
            }
          ]
        }
      ],
      "pitfalls": [
        "没看清“在 $x$ 轴上方”，把坐标乘了 $-2$，会把三角形画到 $x$ 轴下方。",
        "第（2）问把面积之比的顺序写反成 $4:1$（或 $4$），或者忘了平方写成 $\\dfrac{1}{2}$。"
      ],
      "summary": "坐标系原点位似作图：先判同侧（乘 $k$）还是异侧（乘 $-k$），算准顶点坐标再描点连线，面积比等于相似比的平方。"
    },
    "21": {
      "answer": "河的宽度约为 $204\\text{ m}$",
      "knowledge": [
        {
          "name": "作高构造双直角三角形",
          "content": "在一般斜三角形中已知两角和夹边求高时，过顶点向已知边作垂线，把原三角形分成两个共用这条高的直角三角形，设高为 $x$，用正切表示底边两段再相加列方程。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ABC=65^\\circ$",
          "m": "在 $\\text{Rt}\\triangle ABD$ 中，用 $\\tan 65^\\circ$ 可以把 $BD$ 用河宽 $x$ 表示出来。",
          "at": [
            [
              2,
              "在 $\\text{Rt}\\triangle ABD$（图中蓝色区域）中，$\\angle ADB=90^\\circ$，$\\angle ABC=65^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle ACB=45^\\circ$",
          "m": "$\\text{Rt}\\triangle ACD$ 是等腰直角三角形，直接得到 $CD=AD=x$。",
          "at": [
            [
              2,
              "在 $\\text{Rt}\\triangle ACD$（图中橙色区域）中，$\\angle ADC=90^\\circ$，$\\angle ACB=45^\\circ$"
            ]
          ]
        },
        {
          "q": "$BC$ 的长为 $300\\text{m}$",
          "m": "由 $BD+CD=BC=300$ 列出关于 $x$ 的方程。",
          "at": [
            [
              3,
              "$\\because BD+CD=BC=300$"
            ]
          ]
        },
        {
          "q": "结果精确到 $1\\text{m}$",
          "m": "计算时多保留两位小数，最后四舍五入到整数。",
          "at": [
            [
              3,
              "精确到 $1\\text{ m}$"
            ]
          ]
        },
        {
          "q": "$\\tan 65^\\circ\\approx 2.14$",
          "m": "列方程时把 $\\tan 65^\\circ$ 换成 $2.14$。",
          "at": [
            [
              3,
              "代入 $\\tan 65^\\circ\\approx 2.14$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求河的宽度",
          "m": "过点 $A$ 作 $BC$ 的垂线段 $AD$，求 $AD$ 的长。"
        }
      ],
      "idea": "过点 $A$ 作 $AD\\perp BC$ 于点 $D$，设河宽 $AD=x\\text{ m}$，分别在 $\\text{Rt}\\triangle ACD$ 和 $\\text{Rt}\\triangle ABD$ 中用 $x$ 表示 $CD$ 和 $BD$，再由 $BD+CD=300$ 列方程求解。",
      "steps": [
        {
          "title": "作河宽垂线 $AD$，设未知数",
          "work": [
            "过点 $A$ 作 $AD\\perp BC$ 于点 $D$（图中红色虚线），则线段 $AD$ 的长就是河的宽度",
            "$\\because\\angle ABC=65^\\circ<90^\\circ$，$\\angle ACB=45^\\circ<90^\\circ$",
            "$\\therefore$ 垂足 $D$ 在线段 $BC$ 上",
            "设河的宽度 $AD=x\\text{ m}$"
          ],
          "why": "河宽是点 $A$ 到对岸直线 $BC$ 的垂线段长度；先确认两个底角都是锐角，垂足 $D$ 落在线段 $BC$ 上，才有 $BD+CD=BC$。"
        },
        {
          "title": "分别用 $x$ 表示 $CD$ 和 $BD$",
          "work": [
            "在 $\\text{Rt}\\triangle ACD$（图中橙色区域）中，$\\angle ADC=90^\\circ$，$\\angle ACB=45^\\circ$",
            "$\\therefore\\tan 45^\\circ=\\dfrac{AD}{CD}=1$（正切的定义）",
            "$\\therefore CD=AD=x$",
            "在 $\\text{Rt}\\triangle ABD$（图中蓝色区域）中，$\\angle ADB=90^\\circ$，$\\angle ABC=65^\\circ$",
            "$\\therefore\\tan 65^\\circ=\\dfrac{AD}{BD}$（正切的定义）",
            "$\\therefore BD=\\dfrac{AD}{\\tan 65^\\circ}=\\dfrac{x}{\\tan 65^\\circ}$"
          ],
          "why": "两个直角三角形共用公共高 $AD=x$，所求的两段 $CD$、$BD$ 都是已知角的邻边，所以都用正切。"
        },
        {
          "title": "列方程求解并作答",
          "work": [
            "$\\because BD+CD=BC=300$",
            "$\\therefore\\dfrac{x}{\\tan 65^\\circ}+x=300$",
            "代入 $\\tan 65^\\circ\\approx 2.14$，得 $\\dfrac{x}{2.14}+x=300$",
            "$x+2.14x=300\\times 2.14$（两边都乘 $2.14$ 去分母）",
            "$3.14x=642$（合并同类项）",
            "$x=\\dfrac{642}{3.14}\\approx 204.46$",
            "精确到 $1\\text{ m}$，得 $x\\approx 204$",
            "答：河的宽度约为 $204\\text{ m}$。"
          ],
          "why": "先去分母再做一次除法，比中途把 $\\dfrac{1}{2.14}$ 四舍五入误差更小。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$x\\approx 204$"
      ],
      "check": "把 $x=204.46$ 代回检验：$CD=204.46\\text{ m}$，$BD\\approx\\dfrac{204.46}{2.14}\\approx 95.54\\text{ m}$，$CD+BD=204.46+95.54=300.00\\text{ m}$，与 $BC=300\\text{ m}$ 一致。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 326.12\"><polygon points=\"152.5,68.62 68.15,249.15 152.5,249.15\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"152.5,68.62 333.02,249.15 152.5,249.15\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"37.24\" y1=\"68.62\" x2=\"368.34\" y2=\"68.62\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"37.24\" y1=\"249.15\" x2=\"368.34\" y2=\"249.15\" stroke=\"#9ca3af\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"152.5\" y1=\"68.62\" x2=\"68.15\" y2=\"249.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.15\" y1=\"249.15\" x2=\"333.02\" y2=\"249.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"333.02\" y1=\"249.15\" x2=\"152.5\" y2=\"68.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"152.5\" y1=\"68.62\" x2=\"152.5\" y2=\"249.15\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"152.5,239.15 162.5,239.15 162.5,249.15\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M77.46,229.22 A22,22 0 0,1 90.15,249.15\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M311.02,249.15 A22,22 0 0,1 317.47,233.59\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"90.15\" y=\"241.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">65°</text><text x=\"289.02\" y=\"241.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">45°</text><text x=\"158.5\" y=\"162.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">x</text><text x=\"164.59\" y=\"284.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">BC = 300 m</text><circle cx=\"152.5\" cy=\"68.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147.5\" y=\"58.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"68.15\" cy=\"249.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.15\" y=\"265.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"333.02\" cy=\"249.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.02\" y=\"265.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"152.5\" cy=\"249.15\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"147.5\" y=\"267.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
          "caption": "过点 $A$ 作 $AD\\perp BC$ 于点 $D$，将 $\\triangle ABC$ 分成两个直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "河的宽度 $AD$（设为 $x\\text{ m}$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle ABD$，由 $\\tan 65^\\circ$ 用 $x$ 表示 $BD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角三角形 $ACD$，$CD=AD=x$"
            }
          ]
        }
      ],
      "pitfalls": [
        "在 $\\text{Rt}\\triangle ABD$ 中把 $BD$ 错写成 $x\\cdot\\tan 65^\\circ$，导致算出 $x\\approx 95.5\\text{ m}$。$\\tan 65^\\circ$ 是对边 $AD$ 比邻边 $BD$，求邻边要用除法。",
        "最后忘记写单位或忘记按题目要求四舍五入精确到 $1\\text{ m}$。"
      ],
      "summary": "测河宽、测山高的双直角三角形题：作公共高设为 $x$，用正切表示两段底边，再由底边之和（或差）列方程。"
    },
    "22": {
      "answer": "（1）$BD=\\sqrt{2}CE$；（2）$\\angle BEC=45^\\circ$",
      "knowledge": [
        {
          "name": "等腰直角三角形的性质",
          "content": "等腰直角三角形的两个底角都是 $45^\\circ$，斜边等于直角边的 $\\sqrt{2}$ 倍。两个共顶点的等腰直角三角形常组成“手拉手”相似模型。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "两个三角形有两组对应边的比相等，且这两组边的夹角相等，则这两个三角形相似。证出相似后，既能得对应边比，也能得对应角相等。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形",
          "m": "两个三角形的底角都是 $45^\\circ$，斜边与直角边的比都是 $\\sqrt{2}$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形"
            ]
          ]
        },
        {
          "q": "$\\angle ACB=\\angle AED=90^\\circ$，$AC=BC$，$AE=DE$",
          "m": "说明两个直角顶点是 $C$ 和 $E$，公共顶角 $45^\\circ$ 在点 $A$，斜边是 $AB$ 和 $AD$。",
          "at": [
            [
              1,
              "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$，$AB=\\sqrt{2}AC$，$AD=\\sqrt{2}AE$"
            ]
          ]
        },
        {
          "q": "$B$、$D$、$E$ 三点共线",
          "m": "说明射线 $BD$ 与线段 $BE$ 在同一条直线上，所以 $\\angle ABD$ 就是 $\\angle ABF$，$\\angle FEC$ 就是 $\\angle BEC$。",
          "at": [
            [
              3,
              "且 $B$、$D$、$F$、$E$ 四点共线"
            ]
          ]
        },
        {
          "q": "线段 $BE$、$AC$ 交于点 $F$",
          "m": "点 $F$ 处形成对顶角 $\\angle AFB=\\angle EFC$，用来把第（1）问的等角导到 $\\angle BEC$。",
          "at": [
            [
              3,
              "$\\because$ 线段 $BE$、$AC$ 交于点 $F$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $BD$、$CE$ 之间的数量关系",
          "m": "把 $BD$、$CE$ 放进 $\\triangle ABD$ 与 $\\triangle ACE$ 中证相似。"
        },
        {
          "goal": true,
          "q": "求 $\\angle BEC$ 的度数",
          "m": "由相似得 $\\angle ABD=\\angle ACE$，结合交点 $F$ 的对顶角求 $\\angle BEC$。"
        }
      ],
      "idea": "第（1）问利用两个等腰直角三角形的边比 $\\sqrt{2}$ 和顶角 $45^\\circ$ 证手拉手相似 $\\triangle ABD\\sim\\triangle ACE$，得出 $BD=\\sqrt{2}CE$；第（2）问由相似得 $\\angle ABD=\\angle ACE$，在交点 $F$ 两侧用对顶角与三角形内角和推出 $\\angle BEC=\\angle BAC=45^\\circ$。",
      "steps": [
        {
          "title": "（1）找出两边成比例和夹角相等",
          "work": [
            "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形，$\\angle ACB=\\angle AED=90^\\circ$，$AC=BC$，$AE=DE$",
            "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$，$AB=\\sqrt{2}AC$，$AD=\\sqrt{2}AE$（等腰直角三角形底角为 $45^\\circ$，由勾股定理得斜边是直角边的 $\\sqrt{2}$ 倍）",
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$",
            "$\\because\\angle BAD=\\angle BAC-\\angle DAC$，$\\angle CAE=\\angle DAE-\\angle DAC$",
            "$\\therefore\\angle BAD=\\angle CAE$（等量代换，图中红色标出的两个角相等）"
          ],
          "why": "两条要比较的线段 $BD$、$CE$ 分别在 $\\triangle ABD$（图中橙色区域）和 $\\triangle ACE$（图中蓝色区域）里，先凑齐证 $\\triangle ABD$ 与 $\\triangle ACE$ 相似的两边比和夹角。"
        },
        {
          "title": "（1）证 $\\triangle ABD\\sim\\triangle ACE$ 并求数量关系",
          "work": [
            "在 $\\triangle ABD$ 和 $\\triangle ACE$ 中，$\\dfrac{AB}{AC}=\\dfrac{AD}{AE}$，$\\angle BAD=\\angle CAE$",
            "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\sqrt{2}$（相似三角形的对应边成比例）",
            "$\\therefore BD=\\sqrt{2}CE$"
          ],
          "why": "顶点 $A$ 对 $A$、$B$ 对 $C$、$D$ 对 $E$，所以 $BD$ 与 $CE$ 正好是对应边，比值等于相似比 $\\sqrt{2}$。"
        },
        {
          "title": "（2）利用交点 $F$ 的对顶角求 $\\angle BEC$",
          "work": [
            "$\\because\\triangle ABD\\sim\\triangle ACE$（第 2 步已证），且 $B$、$D$、$F$、$E$ 四点共线",
            "$\\therefore\\angle ABF=\\angle ECF$（相似三角形的对应角相等，即 $\\angle ABD=\\angle ACE$）",
            "$\\because$ 线段 $BE$、$AC$ 交于点 $F$",
            "$\\therefore\\angle AFB=\\angle EFC$（对顶角相等，即图中绿色标出的两个角）",
            "在 $\\triangle ABF$ 和 $\\triangle ECF$ 中，$\\angle BAF+\\angle ABF+\\angle AFB=180^\\circ$，$\\angle FEC+\\angle ECF+\\angle EFC=180^\\circ$（三角形内角和等于 $180^\\circ$）",
            "$\\therefore\\angle FEC=\\angle BAF=45^\\circ$（等量代换，点 $F$ 在 $AC$ 上故 $\\angle BAF=\\angle BAC=45^\\circ$）",
            "即 $\\angle BEC=45^\\circ$"
          ],
          "why": "点 $F$ 是 $BE$ 和 $AC$ 的交点，$\\triangle ABF$ 与 $\\triangle ECF$ 有对顶角和一对相似对应角，第三个角必然相等。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "即 $\\angle BEC=45^\\circ$"
      ],
      "check": "第（2）问换一条路验证：由 $B$、$D$、$E$ 共线得 $\\angle ADB=180^\\circ-\\angle ADE=180^\\circ-45^\\circ=135^\\circ$；由 $\\triangle ABD\\sim\\triangle ACE$ 得 $\\angle AEC=\\angle ADB=135^\\circ$；所以 $\\angle BEC=\\angle AEC-\\angle AED=135^\\circ-90^\\circ=45^\\circ$，完全一致。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 358.29\"><polygon points=\"289.96,68.33 68.33,289.96 194.46,250.57\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"289.96,68.33 289.96,289.96 333.33,207.2\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><path d=\"M289.96,68.33 L276.03,94.9 A30,30 0 0,1 268.75,89.54 Z\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M289.96,68.33 L300.09,100.78 A34,34 0 0,1 289.96,102.33 Z\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"289.96\" y1=\"68.33\" x2=\"68.33\" y2=\"289.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.33\" y1=\"289.96\" x2=\"289.96\" y2=\"289.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"289.96\" y1=\"289.96\" x2=\"289.96\" y2=\"68.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"289.96\" y1=\"68.33\" x2=\"194.46\" y2=\"250.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"289.96\" y1=\"68.33\" x2=\"333.33\" y2=\"207.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.33\" y1=\"289.96\" x2=\"333.33\" y2=\"207.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"289.96\" y1=\"289.96\" x2=\"333.33\" y2=\"207.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"289.96,279.96 279.96,279.96 279.96,289.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"330.35,197.65 320.8,200.64 323.78,210.18\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M276.03,94.9 A30,30 0 0,1 268.75,89.54\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M300.09,100.78 A34,34 0 0,1 289.96,102.33\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M274.69,225.51 A16,16 0 0,1 289.96,204.74\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M305.23,215.97 A16,16 0 0,1 289.96,236.74\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"289.96\" cy=\"68.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"285.96\" y=\"58.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"68.33\" cy=\"289.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.33\" y=\"303.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"289.96\" cy=\"289.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"293.96\" y=\"307.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"194.46\" cy=\"250.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.46\" y=\"270.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"333.33\" cy=\"207.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"341.33\" y=\"211.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"289.96\" cy=\"220.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"273.96\" y=\"238.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
          "caption": "手拉手相似 $\\triangle ABD\\sim\\triangle ACE$ 与交点 $F$ 处的对顶角",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ABD$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "与 $\\triangle ABD$ 相似的 $\\triangle ACE$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等的夹角 $\\angle BAD=\\angle CAE$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "对顶角 $\\angle AFB=\\angle EFC$（第 (2) 问导角用）"
            }
          ]
        }
      ],
      "pitfalls": [
        "把比例式写错成 $\\dfrac{AB}{AE}=\\dfrac{AD}{AC}$。$AB$ 是大三角形斜边，应对应大三角形直角边 $AC$（或对应小三角形斜边 $AD$），不能把大斜边对小直角边。",
        "第（1）问把相似比颠倒，错写成 $CE=\\sqrt{2}BD$。"
      ],
      "summary": "共顶点的两个等腰直角三角形：优先找“手拉手”相似，用斜边比直角边等于 $\\sqrt{2}$ 和顶角同减公共角证相似。"
    },
    "23": {
      "answer": "（1）$y=-0.2x^2+3.5$；（2）$2.25\\text{ m}$",
      "knowledge": [
        {
          "name": "顶点在 $y$ 轴上的抛物线表达式",
          "content": "顶点为 $(0,k)$ 的抛物线表达式可设为 $y=ax^2+k$（$a\\ne 0$），再代入抛物线上另一个已知点的坐标即可求出 $a$。"
        }
      ],
      "keys": [
        {
          "q": "距离篮圈中心 $B$ 水平距离 $4\\text{m}$",
          "m": "出手点 $C$ 到篮圈中心 $B$ 的总水平距离是 $4\\text{ m}$。",
          "at": [
            [
              1,
              "点 $B$ 到 $y$ 轴的水平距离为 $4-2.5=1.5$"
            ]
          ]
        },
        {
          "q": "水平距离为 $2.5\\text{m}$ 时，达到最大高度 $3.5\\text{m}$",
          "m": "说明最高点 $A$ 是 $(0,3.5)$，且出手点 $C$ 在 $y$ 轴左侧 $2.5\\text{ m}$ 处（横坐标为 $-2.5$）。",
          "at": [
            [
              1,
              "$\\therefore$ 抛物线的顶点 $A$ 的坐标为 $(0,3.5)$"
            ],
            [
              2,
              "$\\therefore$ 出手点 $C$ 的横坐标为 $x=-2.5$"
            ]
          ]
        },
        {
          "q": "篮圈中心距离地面高度为 $3.05\\text{m}$",
          "m": "点 $B$ 的纵坐标是 $3.05$，得到 $B(1.5,3.05)$。",
          "at": [
            [
              1,
              "$\\therefore$ 点 $B$ 的坐标为 $(1.5,3.05)$"
            ]
          ]
        },
        {
          "q": "$A$ 为抛物线与 $y$ 轴的交点",
          "m": "结合题图可知最高点 $A$ 落在 $y$ 轴上，抛物线顶点横坐标为 $0$，可直接设 $y=ax^2+k$。",
          "at": [
            [
              1,
              "最高点 $A$ 在 $y$ 轴上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求抛物线所对应的函数表达式",
          "m": "设顶点式 $y=ax^2+3.5$，代入点 $B$ 求 $a$。"
        },
        {
          "goal": true,
          "q": "球出手点离地面多高",
          "m": "把点 $C$ 的横坐标 $x=-2.5$ 代入表达式算出纵坐标。"
        }
      ],
      "idea": "先根据题图坐标系读出顶点 $A(0,3.5)$ 和篮圈中心 $B(1.5,3.05)$，代入顶点式求出 $a$；再把出手点 $C$ 的横坐标 $x=-2.5$ 代入表达式求高度。",
      "steps": [
        {
          "title": "（1）写出点 $A$、$B$ 的坐标并求表达式",
          "work": [
            "由题图知，最高点 $A$ 在 $y$ 轴上，且最大高度为 $3.5\\text{ m}$",
            "$\\therefore$ 抛物线的顶点 $A$ 的坐标为 $(0,3.5)$",
            "设抛物线的函数表达式为 $y=ax^2+3.5$（$a\\ne 0$）",
            "$\\because$ 出手点 $C$ 到篮圈中心 $B$ 的水平距离为 $4\\text{ m}$，到 $y$ 轴的水平距离为 $2.5\\text{ m}$",
            "$\\therefore$ 点 $B$ 到 $y$ 轴的水平距离为 $4-2.5=1.5$（$\\text{m}$），且点 $B$ 在 $y$ 轴右侧",
            "$\\because$ 篮圈中心 $B$ 离地面高 $3.05\\text{ m}$",
            "$\\therefore$ 点 $B$ 的坐标为 $(1.5,3.05)$",
            "把 $B(1.5,3.05)$ 代入 $y=ax^2+3.5$，得 $a\\times 1.5^2+3.5=3.05$",
            "$2.25a=3.05-3.5$（移项）",
            "$2.25a=-0.45$",
            "$a=-0.2$（两边都除以 $2.25$）",
            "$\\therefore$ 抛物线所对应的函数表达式为 $y=-0.2x^2+3.5$"
          ],
          "why": "顶点在 $y$ 轴上时，设 $y=ax^2+k$ 只有一个未知系数 $a$，用点 $B$ 就能求出来。"
        },
        {
          "title": "（2）求球出手点 $C$ 离地面的高度",
          "work": [
            "$\\because$ 出手点 $C$ 在 $y$ 轴左侧，到 $y$ 轴的水平距离为 $2.5\\text{ m}$",
            "$\\therefore$ 出手点 $C$ 的横坐标为 $x=-2.5$",
            "把 $x=-2.5$ 代入 $y=-0.2x^2+3.5$，得",
            "$y=-0.2\\times(-2.5)^2+3.5$",
            "$=-0.2\\times 6.25+3.5$",
            "$=-1.25+3.5=2.25$（$\\text{m}$）",
            "答：这次跳投时，球出手点离地面 $2.25\\text{ m}$ 高。"
          ],
          "why": "纵坐标 $y$ 表示球离地面的高度，代入手的横坐标就能算出出手高度。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=-1.25+3.5=2.25$"
      ],
      "check": "把 $B(1.5,3.05)$ 代回 $y=-0.2x^2+3.5$：$-0.2\\times 2.25+3.5=-0.45+3.5=3.05$；且出手高度 $2.25\\text{ m}$ 小于篮圈高度 $3.05\\text{ m}$ 和最高点 $3.5\\text{ m}$，合乎实际。",
      "pitfalls": [
        "把点 $B$ 的横坐标错当成 $4$（忘了减去 $2.5$），会把 $a$ 算错。",
        "第（2）问把 $(-2.5)^2$ 错算成 $-6.25$，会错算出 $4.75\\text{ m}$，比最高点 $3.5\\text{ m}$ 还高。"
      ],
      "summary": "抛物线运动应用题：先看清坐标原点和 $y$ 轴的位置，把每段水平距离换算成带正负号的横坐标，再设顶点式求解。"
    },
    "24": {
      "answer": "（1）$CD=4.8$；（2）$t=3$ 或 $t=\\dfrac{9}{5}$",
      "knowledge": [
        {
          "name": "直角三角形的等面积法",
          "content": "直角三角形的面积既等于两直角边乘积的一半，也等于斜边与斜边上高的乘积的一半，即 $AC\\cdot BC=AB\\cdot CD$。已知两直角边求斜边上的高时最快。"
        },
        {
          "name": "相似三角形的分类讨论",
          "content": "当题目写“$\\triangle CPQ$ 与 $\\triangle ABC$ 相似”（未用“$\\sim$”固定顶点顺序）时，必须按对应角分情况讨论，并检验所求参数是否在取值范围内。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB=90^\\circ$，$AC=8$，$BC=6$",
          "m": "由勾股定理得斜边 $AB=10$，再用面积法得高 $CD=4.8$。",
          "at": [
            [
              1,
              "$\\because\\angle ACB=90^\\circ$，$AC=8$，$BC=6$"
            ]
          ]
        },
        {
          "q": "$CD\\perp AB$ 于点 $D$",
          "m": "既给出斜边上的高 $CD$，又能由同角的余角相等推出 $\\angle PCQ=\\angle B$。",
          "at": [
            [
              1,
              "$\\because CD\\perp AB$"
            ],
            [
              2,
              "$\\because CD\\perp AB$，$\\angle ACB=90^\\circ$"
            ]
          ]
        },
        {
          "q": "速度都为每秒 $1$ 个单位长度，当点 $P$ 运动到 $C$ 时，两点都停止运动",
          "m": "可知 $DP=t$，$CQ=t$，$CP=4.8-t$，且构成三角形需满足 $0<t<4.8$。",
          "at": [
            [
              2,
              "$\\therefore DP=t$，$CQ=t$，$CP=CD-DP=4.8-t$（$0<t<4.8$）"
            ]
          ]
        },
        {
          "q": "$\\triangle CPQ$ 与 $\\triangle ABC$ 相似",
          "m": "没用符号固定顶点对应，且已有一个锐角 $\\angle PCQ=\\angle B$，所以直角可能是 $\\angle CPQ$ 或 $\\angle CQP$，分两种情况。",
          "at": [
            [
              3,
              "情形①：当 $\\angle CPQ=90^\\circ$ 时"
            ],
            [
              4,
              "情形②：当 $\\angle CQP=90^\\circ$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $t$ 的值",
          "m": "分别解出两种情况的 $t$，检验是否都在 $0<t<4.8$ 内。"
        }
      ],
      "idea": "第（1）问先用勾股定理求 $AB=10$，再用等面积法求 $CD=4.8$。第（2）问先证 $\\angle PCQ=\\angle B$，因为 $\\triangle ABC$ 是直角三角形，所以 $\\triangle CPQ$ 也必有一个直角，分 $\\angle CPQ=90^\\circ$ 和 $\\angle CQP=90^\\circ$ 两种情况列比例式求 $t$。",
      "steps": [
        {
          "title": "（1）求斜边 $AB$ 与斜边上的高 $CD$",
          "work": [
            "$\\because\\angle ACB=90^\\circ$，$AC=8$，$BC=6$",
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{8^2+6^2}=\\sqrt{100}=10$（勾股定理）",
            "$\\because CD\\perp AB$",
            "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}AC\\cdot BC=\\dfrac{1}{2}AB\\cdot CD$",
            "$\\therefore 8\\times 6=10\\cdot CD$（两边都乘 $2$ 并代入）",
            "$\\therefore CD=\\dfrac{48}{10}=4.8$"
          ],
          "why": "求直角三角形斜边上的高，直接用两种方式表示面积最省事。"
        },
        {
          "title": "（2）用 $t$ 表示线段长，确定固定锐角 $\\angle PCQ=\\angle B$",
          "work": [
            "由题意，点 $P$、$Q$ 速度都为每秒 $1$ 个单位长度，运动 $t$ 秒后",
            "$\\therefore DP=t$，$CQ=t$，$CP=CD-DP=4.8-t$（$0<t<4.8$）",
            "$\\because CD\\perp AB$，$\\angle ACB=90^\\circ$",
            "$\\therefore\\angle ACD+\\angle BCD=90^\\circ$，$\\angle B+\\angle BCD=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle ACD=\\angle B$（同角的余角相等），即 $\\angle PCQ=\\angle B$",
            "$\\because\\angle PCQ=\\angle B<90^\\circ$，且 $\\triangle ABC$ 是直角三角形",
            "$\\therefore$ 当 $\\triangle CPQ$ 与 $\\triangle ABC$ 相似时，$\\triangle CPQ$ 的直角只能是 $\\angle CPQ$ 或 $\\angle CQP$"
          ],
          "why": "$\\angle PCQ$ 已经固定等于 $\\angle B$（是锐角），剩下的两个角中必有一个是 $90^\\circ$，分这两种情况正好不重不漏。"
        },
        {
          "title": "（2）情形①：$\\angle CPQ=90^\\circ$",
          "work": [
            "情形①：当 $\\angle CPQ=90^\\circ$ 时（见图解 1，图中红色虚线 $PQ$）",
            "$\\because\\angle PCQ=\\angle B$（图中蓝色标出的角），$\\angle CPQ=\\angle ACB=90^\\circ$",
            "$\\therefore\\triangle CPQ\\sim\\triangle BCA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CP}{BC}=\\dfrac{CQ}{BA}$（相似三角形的对应边成比例）",
            "$\\dfrac{4.8-t}{6}=\\dfrac{t}{10}$（代入 $CP=4.8-t$，$CQ=t$，$BC=6$，$BA=10$）",
            "$10(4.8-t)=6t$（交叉相乘）",
            "$48-10t=6t$",
            "$16t=48$（移项、合并），解得 $t=3$",
            "检验：$0<3<4.8$，满足运动时间范围"
          ],
          "why": "直角在点 $P$ 时，斜边是 $CQ$，直角边 $CP$ 对应 $BC$，斜边 $CQ$ 对应 $BA$。"
        },
        {
          "title": "（2）情形②：$\\angle CQP=90^\\circ$",
          "work": [
            "情形②：当 $\\angle CQP=90^\\circ$ 时（见图解 2，图中蓝色虚线 $PQ$）",
            "$\\because\\angle PCQ=\\angle B$（图中红色标出的角），$\\angle CQP=\\angle ACB=90^\\circ$",
            "$\\therefore\\triangle CQP\\sim\\triangle BCA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CQ}{BC}=\\dfrac{CP}{BA}$（相似三角形的对应边成比例）",
            "$\\dfrac{t}{6}=\\dfrac{4.8-t}{10}$（代入 $CQ=t$，$CP=4.8-t$，$BC=6$，$BA=10$）",
            "$10t=6(4.8-t)$（交叉相乘）",
            "$10t=28.8-6t$",
            "$16t=28.8$（移项、合并），解得 $t=1.8=\\dfrac{9}{5}$",
            "检验：$0<\\dfrac{9}{5}<4.8$，满足运动时间范围",
            "综上，当 $\\triangle CPQ$ 与 $\\triangle ABC$ 相似时，$t=3$ 或 $t=\\dfrac{9}{5}$"
          ],
          "why": "直角在点 $Q$ 时，斜边换成了 $CP$，直角边 $CQ$ 对应 $BC$，斜边 $CP$ 对应 $BA$。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$t=3$ 或 $t=\\dfrac{9}{5}$"
      ],
      "check": "验算两解时的余弦值：$\\cos B=\\dfrac{BC}{AB}=\\dfrac{6}{10}=\\dfrac{3}{5}$。当 $t=3$ 时，$CP=1.8$，$CQ=3$，$\\dfrac{CP}{CQ}=\\dfrac{1.8}{3}=\\dfrac{3}{5}$；当 $t=1.8$ 时，$CQ=1.8$，$CP=3$，$\\dfrac{CQ}{CP}=\\dfrac{1.8}{3}=\\dfrac{3}{5}$，均正确。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 449.41\"><polygon points=\"63.79,389.79 123.98,344.66 63.79,264.41\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M63.79,389.79 L63.79,367.79 A22,22 0 0,1 81.39,376.59 Z\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M314.56,389.79 L292.56,389.79 A22,22 0 0,1 301.36,372.19 Z\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"63.79\" y1=\"55.44\" x2=\"314.56\" y2=\"389.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.56\" y1=\"389.79\" x2=\"63.79\" y2=\"389.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.79\" y1=\"389.79\" x2=\"63.79\" y2=\"55.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.79\" y1=\"389.79\" x2=\"224.29\" y2=\"269.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.98\" y1=\"344.66\" x2=\"63.79\" y2=\"264.41\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"63.79,379.79 73.79,379.79 73.79,389.79\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"216.29,275.43 210.29,267.43 218.29,261.43\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"116.78,350.06 111.38,342.86 118.58,337.46\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M63.79,367.79 A22,22 0 0,1 81.39,376.59\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M292.56,389.79 A22,22 0 0,1 301.36,372.19\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"63.79\" cy=\"55.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.79\" y=\"57.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"314.56\" cy=\"389.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"320.56\" y=\"395.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"63.79\" cy=\"389.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.79\" y=\"403.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"224.29\" cy=\"269.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"232.29\" y=\"265.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"123.98\" cy=\"344.66\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"129.98\" y=\"358.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"63.79\" cy=\"264.41\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"45.79\" y=\"268.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
          "caption": "情形①：当 $\\angle CPQ=90^\\circ$ 时，$\\triangle CPQ\\sim\\triangle BCA$（$t=3$）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂直于 $CD$ 的线段 $PQ$（$\\angle CPQ=90^\\circ$）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的锐角 $\\angle PCQ=\\angle B$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle CPQ$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 449.41\"><polygon points=\"63.79,389.79 164.1,314.56 63.79,314.56\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><path d=\"M63.79,389.79 L63.79,367.79 A22,22 0 0,1 81.39,376.59 Z\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M314.56,389.79 L292.56,389.79 A22,22 0 0,1 301.36,372.19 Z\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"63.79\" y1=\"55.44\" x2=\"314.56\" y2=\"389.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.56\" y1=\"389.79\" x2=\"63.79\" y2=\"389.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.79\" y1=\"389.79\" x2=\"63.79\" y2=\"55.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.79\" y1=\"389.79\" x2=\"224.29\" y2=\"269.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.1\" y1=\"314.56\" x2=\"63.79\" y2=\"314.56\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"63.79,379.79 73.79,379.79 73.79,389.79\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"216.29,275.43 210.29,267.43 218.29,261.43\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"63.79,323.56 72.79,323.56 72.79,314.56\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M63.79,367.79 A22,22 0 0,1 81.39,376.59\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M292.56,389.79 A22,22 0 0,1 301.36,372.19\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"63.79\" cy=\"55.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.79\" y=\"57.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"314.56\" cy=\"389.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"320.56\" y=\"395.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"63.79\" cy=\"389.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.79\" y=\"403.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"224.29\" cy=\"269.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"232.29\" y=\"265.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"164.1\" cy=\"314.56\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"172.1\" y=\"328.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"63.79\" cy=\"314.56\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"45.79\" y=\"318.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text></svg>",
          "caption": "情形②：当 $\\angle CQP=90^\\circ$ 时，$\\triangle CQP\\sim\\triangle BCA$（$t=\\dfrac{9}{5}$）",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂直于 $AC$ 的线段 $PQ$（$\\angle CQP=90^\\circ$）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等的锐角 $\\angle PCQ=\\angle B$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle CPQ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把 $CP$ 错写成 $t$。点 $P$ 是从点 $D$ 出发向点 $C$ 运动，$DP=t$，$CP=CD-DP=4.8-t$。",
        "只写了一种对应关系，漏掉第二种直角位置。见到中文“与……相似”一定要按对应顶点分情况讨论。"
      ],
      "summary": "动点相似分类讨论：先用 $t$ 写准每条动线段长度并定出 $t$ 的范围，找到固定的相等角后，按剩余对应关系逐类列方程并检验取舍。"
    },
    "25": {
      "answer": "（1）②③④；（2）相似，理由见步骤；（3）动点 $P$ 运动到 $BC$ 中点位置时，$\\triangle BPE\\sim\\triangle PFE$",
      "knowledge": [
        {
          "name": "“一线三等角”相似模型",
          "content": "一条直线上出现三个相等的角（如本题 $B$、$P$、$C$ 共线且 $\\angle B=\\angle EPF=\\angle C=45^\\circ$），利用三角形外角（或平角）导角，必有一对三角形相似。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "当两个三角形已经有一对角相等，只要证明夹这个角的两边对应成比例，就能证明它们相似。本题第（3）问通过把 $CP$ 换成 $BP$ 来搭桥。"
        }
      ],
      "keys": [
        {
          "q": "$AB=AC$，$\\angle BAC=90^\\circ$",
          "m": "$\\triangle ABC$ 是等腰直角三角形，两个底角 $\\angle B=\\angle C=45^\\circ$。",
          "at": [
            [
              1,
              "$\\because AB=AC$，$\\angle BAC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$45^\\circ$ 角的顶点落在点 $P$",
          "m": "$\\angle EPF=45^\\circ$，与 $\\angle B$、$\\angle C$ 组成“一线三等角”。",
          "at": [
            [
              1,
              "$\\because\\angle EPF=45^\\circ$"
            ],
            [
              2,
              "$\\because\\angle EPF=45^\\circ$"
            ],
            [
              3,
              "$\\because\\angle B=\\angle EPF=45^\\circ$"
            ]
          ]
        },
        {
          "q": "三角板的两边分别交 $BA$ 的延长线、边 $AC$ 于点 $E$、$F$",
          "m": "旋转后 $\\angle EPC$ 仍是 $\\triangle BPE$ 的外角且包含 $\\angle EPF$ 和 $\\angle CPF$，导角方法不变。",
          "at": [
            [
              2,
              "点 $E$ 在 $BA$ 延长线上，点 $F$ 在边 $AC$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "动点 $P$ 运动到什么位置时，$\\triangle BPE\\sim\\triangle PFE$",
          "m": "用第（2）问的比例式和 $\\triangle BPE\\sim\\triangle PFE$ 的比例式对比，找到 $BP$ 与 $CP$ 的关系。"
        }
      ],
      "idea": "第（1）（2）问都用 $\\angle B=\\angle C=\\angle EPF=45^\\circ$ 和外角 $\\angle EPC$ 导角证 $\\triangle BPE\\sim\\triangle CFP$；第（3）问连接 $EF$，把第（2）问的 $\\dfrac{BE}{PE}=\\dfrac{CP}{PF}$ 与目标相似需要的 $\\dfrac{BE}{PE}=\\dfrac{BP}{PF}$ 对照，发现关键在于 $BP=CP$，即点 $P$ 为 $BC$ 中点。",
      "steps": [
        {
          "title": "（1）逐个判断图 1 中的四个结论",
          "work": [
            "$\\because AB=AC$，$\\angle BAC=90^\\circ$",
            "$\\therefore\\angle B=\\angle C=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
            "在 $\\triangle BPE$ 中，外角 $\\angle EPC=\\angle B+\\angle BEP=45^\\circ+\\angle BEP$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\because\\angle EPF=45^\\circ$，$\\therefore\\angle EPC=\\angle EPF+\\angle CPF=45^\\circ+\\angle CPF$",
            "$\\therefore\\angle BEP=\\angle CPF$（③正确）",
            "又 $\\because\\angle B=\\angle C=45^\\circ$",
            "$\\therefore\\triangle BPE\\sim\\triangle CFP$（两角分别相等的两个三角形相似，②正确）",
            "$\\therefore\\dfrac{BE}{CP}=\\dfrac{PE}{FP}$（相似三角形的对应边成比例，④正确）",
            "$\\because$ 点 $P$ 是动点且三角板可旋转，$PE$ 与 $FP$ 不一定相等，$\\therefore\\triangle BPE$ 与 $\\triangle CFP$ 不一定全等（①错误）",
            "$\\therefore$ 正确的是②③④"
          ],
          "why": "先把四个结论串在“一线三等角”的推导链条里，就能顺次判断对错。"
        },
        {
          "title": "（2）证明图 2 中 $\\triangle BPE$ 与 $\\triangle CFP$ 仍相似",
          "work": [
            "相似，理由如下：",
            "由第 1 步知 $\\angle B=\\angle C=45^\\circ$",
            "点 $E$ 在 $BA$ 延长线上，点 $F$ 在边 $AC$ 上，在 $\\triangle BPE$ 中，外角 $\\angle EPC=\\angle B+\\angle BEP=45^\\circ+\\angle BEP$",
            "$\\because\\angle EPF=45^\\circ$，$\\therefore\\angle EPC=\\angle EPF+\\angle CPF=45^\\circ+\\angle CPF$",
            "$\\therefore\\angle BEP=\\angle CPF$（等量代换）",
            "又 $\\because\\angle B=\\angle C=45^\\circ$",
            "$\\therefore\\triangle BPE\\sim\\triangle CFP$（两角分别相等的两个三角形相似）"
          ],
          "why": "虽然点 $E$ 转到了 $BA$ 的延长线上，但点 $P$ 仍在 $BC$ 上，外角 $\\angle EPC$ 的拆分方式完全没变。"
        },
        {
          "title": "（3）求点 $P$ 的位置并证明",
          "work": [
            "连接 $EF$（图中红色虚线），动点 $P$ 运动到 $BC$ 中点位置时，$\\triangle BPE\\sim\\triangle PFE$，理由如下：",
            "由第 2 步已证 $\\triangle BPE\\sim\\triangle CFP$（图中蓝色区域与橙色区域）",
            "$\\therefore\\dfrac{BE}{CP}=\\dfrac{PE}{PF}$（相似三角形的对应边成比例）",
            "当点 $P$ 是 $BC$ 中点时，$BP=CP$（图中红色短线标记）",
            "$\\therefore\\dfrac{BE}{BP}=\\dfrac{PE}{PF}$（用 $BP$ 替换 $CP$），即 $\\dfrac{BE}{PE}=\\dfrac{BP}{PF}$（交换比例内项）",
            "$\\because\\angle B=\\angle EPF=45^\\circ$（图中绿色标出的角）",
            "$\\therefore\\triangle BPE\\sim\\triangle PFE$（两边成比例且夹角相等的两个三角形相似）",
            "反过来，若 $\\triangle BPE\\sim\\triangle PFE$，则 $\\dfrac{BP}{PF}=\\dfrac{BE}{PE}=\\dfrac{CP}{PF}$，得 $BP=CP$，因此只有 $BC$ 中点这一个位置"
          ],
          "why": "要证 $\\triangle BPE\\sim\\triangle PFE$，已知 $\\angle B=\\angle EPF=45^\\circ$，只需夹这两角的边成比例 $\\dfrac{BE}{PE}=\\dfrac{BP}{PF}$；对比第（2）问已有的 $\\dfrac{BE}{PE}=\\dfrac{CP}{PF}$，立刻看出必须 $BP=CP$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "动点 $P$ 运动到 $BC$ 中点位置时，$\\triangle BPE\\sim\\triangle PFE$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 323.13\"><polygon points=\"55,264.25 210,264.25 268.13,51.13\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"365,264.25 308.64,207.89 210,264.25\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><path d=\"M55,264.25 L70.56,248.69 A22,22 0 0,1 77,264.25 Z\" fill=\"#16a34a\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M365,264.25 L343,264.25 A22,22 0 0,1 349.44,248.69 Z\" fill=\"#16a34a\" fill-opacity=\"0.22\" stroke=\"none\"/><path d=\"M210,264.25 L216.84,239.17 A26,26 0 0,1 232.57,251.35 Z\" fill=\"#16a34a\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"55\" y1=\"264.25\" x2=\"268.13\" y2=\"51.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55\" y1=\"264.25\" x2=\"365\" y2=\"264.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"109.25\" x2=\"365\" y2=\"264.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"264.25\" x2=\"268.13\" y2=\"51.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"264.25\" x2=\"308.64\" y2=\"207.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.13\" y1=\"51.13\" x2=\"308.64\" y2=\"207.89\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"202.93,116.32 210,123.39 217.07,116.32\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M70.56,248.69 A22,22 0 0,1 77,264.25\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M343,264.25 A22,22 0 0,1 349.44,248.69\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M216.84,239.17 A26,26 0 0,1 232.57,251.35\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"132.5\" y1=\"258.25\" x2=\"132.5\" y2=\"270.25\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"287.5\" y1=\"258.25\" x2=\"287.5\" y2=\"270.25\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"210\" cy=\"109.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192\" y=\"103.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55\" cy=\"264.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39\" y=\"278.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"365\" cy=\"264.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371\" y=\"278.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"210\" cy=\"264.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205\" y=\"282.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"268.13\" cy=\"51.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"274.13\" y=\"47.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"308.64\" cy=\"207.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"316.64\" y=\"203.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
          "caption": "第（3）问：当点 $P$ 为 $BC$ 中点时，$BP=CP$，由 $\\triangle BPE\\sim\\triangle CFP$ 推出 $\\triangle BPE\\sim\\triangle PFE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "连接 $EF$ 构成 $\\triangle PFE$；红色短线标出 $BP=CP$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "三个 $45^\\circ$ 角：$\\angle B=\\angle C=\\angle EPF=45^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BPE$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "过渡相似三角形 $\\triangle CFP$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问错把 $\\angle BEP$ 与 $\\angle PEF$ 当成公共角，其实射线 $EB$ 与射线 $EF$ 不重合。",
        "写比例式时把 $\\triangle BPE\\sim\\triangle CFP$ 的对应顶点弄乱，写成 $\\dfrac{BE}{CF}=\\dfrac{PE}{FP}$。记住 $B$ 对 $C$、$P$ 对 $F$、$E$ 对 $P$，所以 $BE$ 对 $CP$。"
      ],
      "summary": "一线三等角旋转探究题：先用外角导角证两侧三角形相似；遇到中间三角形也相似时，对比两个相似比例式，常由等量代换推出动点是中点。"
    },
    "26": {
      "answer": "（1）①$y=-\\dfrac{1}{8}(x-2)^2+2$，$OC=6\\text{ m}$；②$B(2,0)$；（2）$\\dfrac{65}{32}$",
      "knowledge": [
        {
          "name": "二次函数的顶点式与平移",
          "content": "已知顶点 $(p,q)$ 时，设 $y=a(x-p)^2+q$，代入一点求 $a$。抛物线向左平移 $m$ 个单位长度，括号里的 $x$ 变成 $x+m$，图象上每个点的横坐标都减 $m$。"
        },
        {
          "name": "抛物线覆盖区域的临界不等式",
          "content": "要让两条抛物线之间的区域完全覆盖矩形，只需保证下边界落在矩形左端或左侧、上边界在矩形右端不低于矩形高度，联立不等式即可求参数最小值。"
        }
      ],
      "keys": [
        {
          "q": "下边缘抛物线是由上边缘抛物线向左平移得到",
          "m": "两条抛物线都经过喷水口 $H(0,h)$，找出上边缘上与 $H$ 等高的另一点，水平距离就是平移量。",
          "at": [
            [
              2,
              "$\\because$ 下边缘抛物线由上边缘抛物线向左平移得到，且经过喷水口 $H(0,1.5)$"
            ]
          ]
        },
        {
          "q": "最高点 $A$ 离喷水口的水平距离为 $2\\text{m}$，高出喷水口 $0.5\\text{m}$",
          "m": "顶点坐标始终是 $A(2,h+0.5)$，代入 $H(0,h)$ 可定出二次项系数恒为 $-\\dfrac{1}{8}$。",
          "at": [
            [
              1,
              "$\\therefore$ 上边缘抛物线的顶点为 $A(2,2)$"
            ],
            [
              3,
              "对任意喷水口高度 $h$，顶点为 $A(2,h+\\dfrac{1}{2})$"
            ]
          ]
        },
        {
          "q": "水平宽度 $DE=3\\text{m}$",
          "m": "绿化带左端横坐标为 $d$，右端横坐标为 $d+3$。",
          "at": [
            [
              3,
              "$DE=3$"
            ]
          ]
        },
        {
          "q": "$h=1.5$",
          "m": "第（1）问中喷水口 $H(0,1.5)$，顶点 $A(2,2)$。",
          "at": [
            [
              1,
              "当 $h=1.5$ 时，喷水口 $H(0,1.5)$"
            ]
          ]
        },
        {
          "q": "$EF=1\\text{m}$",
          "m": "第（2）问中绿化带右上角点 $F$ 的纵坐标是 $1$。",
          "at": [
            [
              3,
              "$EF=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "直接写出 $h$ 的最小值",
          "m": "列出点 $D$ 在下边缘上方或上面、点 $F$ 在上边缘下方或上面的不等式，消去 $d$ 求 $h$ 的最小值。"
        }
      ],
      "idea": "第（1）问①用顶点 $A(2,2)$ 和点 $H(0,1.5)$ 定出上边缘抛物线，令 $y=0$ 求 $OC$；②由对称轴 $x=2$ 找到点 $H$ 的对称点 $(4,1.5)$，可知向左平移了 $4\\text{ m}$，直接把点 $C$ 横坐标减 $4$ 得 $B$。第（2）问写出含 $h$ 的两条抛物线，列出覆盖矩形 $DEFG$ 的两个不等式，先消去 $h$ 求出 $d\\ge 2.5$，再回代算出 $h$ 的最小值。",
      "steps": [
        {
          "title": "（1）①求上边缘抛物线解析式与最大射程 $OC$",
          "work": [
            "当 $h=1.5$ 时，喷水口 $H(0,1.5)$",
            "$\\because$ 最高点 $A$ 离喷水口水平距离为 $2\\text{ m}$，高出喷水口 $0.5\\text{ m}$",
            "$\\therefore$ 上边缘抛物线的顶点为 $A(2,2)$（$1.5+0.5=2$）",
            "设上边缘抛物线的函数解析式为 $y=a(x-2)^2+2$（$a\\ne 0$）",
            "把 $H(0,1.5)$ 代入，得 $a(0-2)^2+2=1.5$",
            "$4a=-0.5$（移项），解得 $a=-\\dfrac{1}{8}$",
            "$\\therefore$ 上边缘抛物线的函数解析式为 $y=-\\dfrac{1}{8}(x-2)^2+2$",
            "令 $y=0$，得 $-\\dfrac{1}{8}(x-2)^2+2=0$",
            "$(x-2)^2=16$（移项并两边都乘 $8$）",
            "$x-2=4$ 或 $x-2=-4$，解得 $x_1=6$，$x_2=-2$",
            "$\\because$ 点 $C$ 在 $x$ 轴正半轴上，$\\therefore x_2=-2$ 舍去，点 $C(6,0)$，最大射程 $OC=6\\text{ m}$"
          ],
          "why": "已知最高点坐标就设顶点式，再代入喷水口 $H$ 求出系数 $a$；求落地点 $C$ 就是令高度 $y=0$。"
        },
        {
          "title": "（1）②求点 $B$ 的坐标",
          "work": [
            "$\\because$ 上边缘抛物线的对称轴是直线 $x=2$（图中红色虚线）",
            "$\\therefore$ 抛物线上点 $H(0,1.5)$ 关于直线 $x=2$ 的对称点是 $(4,1.5)$",
            "$\\because$ 下边缘抛物线由上边缘抛物线向左平移得到，且经过喷水口 $H(0,1.5)$",
            "$\\therefore$ 上边缘抛物线上的点 $(4,1.5)$ 向左平移到 $H(0,1.5)$，平移距离为 $4-0=4$（$\\text{m}$）",
            "$\\therefore$ 点 $C(6,0)$ 向左平移 $4$ 个单位长度得到点 $B$",
            "$\\therefore$ 点 $B$ 的坐标为 $(6-4,0)$，即 $B(2,0)$"
          ],
          "why": "两条抛物线都从喷水口 $H$ 射出，找到上边缘与 $H$ 等高的另一点，就能一眼看出向左平移了 $4\\text{ m}$。"
        },
        {
          "title": "（2）写出含 $h$ 的两条抛物线与覆盖条件",
          "work": [
            "对任意喷水口高度 $h$，顶点为 $A(2,h+\\dfrac{1}{2})$，代入 $H(0,h)$ 得 $4a+h+\\dfrac{1}{2}=h$，仍有 $a=-\\dfrac{1}{8}$",
            "$\\therefore$ 上边缘抛物线为 $y=-\\dfrac{1}{8}(x-2)^2+h+\\dfrac{1}{2}$",
            "上边缘对称轴仍为直线 $x=2$，点 $H(0,h)$ 的对称点仍为 $(4,h)$，故向左平移 $4$ 个单位长度得下边缘抛物线（图中蓝色虚线）：$y=-\\dfrac{1}{8}(x+2)^2+h+\\dfrac{1}{2}$",
            "$\\because OD=d$，$DE=3$，$EF=1$",
            "$\\therefore$ 点 $D(d,0)$，点 $F(d+3,1)$（矩形 $DEFG$ 为图中绿色区域）",
            "要浇灌到整个绿化带，需点 $B$ 在点 $D$ 左侧或与 $D$ 重合（即 $x=d$ 时下边缘纵坐标不大于 $0$），且点 $F$ 在上边缘下方或上面（即 $x=d+3$ 时上边缘纵坐标不小于 $1$）",
            "$\\therefore -\\dfrac{1}{8}(d+2)^2+h+\\dfrac{1}{2}\\le 0$ ①，且 $-\\dfrac{1}{8}(d+3-2)^2+h+\\dfrac{1}{2}\\ge 1$ ②"
          ],
          "why": "把“能浇灌整个绿化带”翻译成两条边界不等式：下边缘不能越过绿化带左端 $D$，上边缘不能低于绿化带右上角 $F$。"
        },
        {
          "title": "（2）联立不等式求 $h$ 的最小值",
          "work": [
            "由①移项得 $h+\\dfrac{1}{2}\\le\\dfrac{1}{8}(d+2)^2$",
            "由②移项得 $h+\\dfrac{1}{2}\\ge 1+\\dfrac{1}{8}(d+1)^2$",
            "$\\therefore 1+\\dfrac{1}{8}(d+1)^2\\le h+\\dfrac{1}{2}\\le\\dfrac{1}{8}(d+2)^2$",
            "$\\therefore 1+\\dfrac{1}{8}(d+1)^2\\le\\dfrac{1}{8}(d+2)^2$",
            "$8+(d+1)^2\\le (d+2)^2$（两边都乘 $8$）",
            "$8+d^2+2d+1\\le d^2+4d+4$（展开完全平方式）",
            "$9+2d\\le 4d+4$（两边消去 $d^2$）",
            "$2d\\ge 5$（移项、合并），解得 $d\\ge\\dfrac{5}{2}$",
            "把 $d\\ge\\dfrac{5}{2}$ 代入 $h+\\dfrac{1}{2}\\ge 1+\\dfrac{1}{8}(d+1)^2$，得 $d+1\\ge\\dfrac{7}{2}$",
            "$\\therefore h+\\dfrac{1}{2}\\ge 1+\\dfrac{1}{8}\\times\\left(\\dfrac{7}{2}\\right)^2=1+\\dfrac{49}{32}=\\dfrac{81}{32}$（$d+1\\ge\\dfrac{7}{2}>0$，平方后不等号方向不变）",
            "$\\therefore h\\ge\\dfrac{81}{32}-\\dfrac{1}{2}=\\dfrac{81}{32}-\\dfrac{16}{32}=\\dfrac{65}{32}$",
            "当 $d=\\dfrac{5}{2}$、$h=\\dfrac{65}{32}$ 时，点 $B$ 与 $D$ 重合且点 $F$ 恰好在上边缘上，故 $h$ 的最小值为 $\\dfrac{65}{32}$"
          ],
          "why": "把两个不等式串成一条链，先消去 $h$ 求出 $d$ 的最小值 $\\dfrac{5}{2}$，再代回去就立刻得到 $h$ 的最小值。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "故 $h$ 的最小值为 $\\dfrac{65}{32}$"
      ],
      "check": "把 $h=\\dfrac{65}{32}$，$d=2.5$ 代回检验：下边缘在 $x=2.5$ 处 $y=-\\dfrac{1}{8}\\times 4.5^2+\\dfrac{81}{32}=-\\dfrac{81}{32}+\\dfrac{81}{32}=0$（过 $D$）；上边缘在 $x=5.5$ 处 $y=-\\dfrac{1}{8}\\times 3.5^2+\\dfrac{81}{32}=-\\dfrac{49}{32}+\\dfrac{81}{32}=1$（过 $F$）；在 $x=2.5$ 处上边缘 $y=2.5>1$（在 $G$ 上方），完全满足覆盖要求。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 230.73\"><polygon points=\"196.98,182.36 343.16,182.36 343.16,133.64 196.98,133.64\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><line x1=\"24\" y1=\"182.36\" x2=\"426\" y2=\"182.36\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"75.16\" y1=\"206.73\" x2=\"75.16\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M426,182.36 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M75.16,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"75.16,83.39 77.14,82.41 79.12,81.45 81.1,80.51 83.08,79.59 85.06,78.69 87.04,77.81 89.02,76.95 91,76.11 92.98,75.29 94.96,74.49 96.94,73.72 98.92,72.96 100.9,72.22 102.88,71.5 104.86,70.8 106.84,70.12 108.82,69.47 110.8,68.83 112.77,68.21 114.75,67.61 116.73,67.03 118.71,66.48 120.69,65.94 122.67,65.42 124.65,64.92 126.63,64.45 128.61,63.99 130.59,63.55 132.57,63.14 134.55,62.74 136.53,62.36 138.51,62.01 140.49,61.67 142.47,61.35 144.45,61.06 146.43,60.78 148.41,60.53 150.39,60.29 152.37,60.07 154.35,59.88 156.33,59.7 158.3,59.55 160.28,59.41 162.26,59.3 164.24,59.2 166.22,59.13 168.2,59.07 170.18,59.04 172.16,59.02 174.14,59.03 176.12,59.05 178.1,59.1 180.08,59.17 182.06,59.25 184.04,59.36 186.02,59.48 188,59.63 189.98,59.8 191.96,59.98 193.94,60.19 195.92,60.42 197.9,60.66 199.88,60.93 201.85,61.22 203.83,61.52 205.81,61.85 207.79,62.2 209.77,62.56 211.75,62.95 213.73,63.36 215.71,63.79 217.69,64.23 219.67,64.7 221.65,65.19 223.63,65.7 225.61,66.23 227.59,66.77 229.57,67.34 231.55,67.93 233.53,68.54 235.51,69.17 237.49,69.82 239.47,70.49 241.45,71.18 243.42,71.88 245.4,72.61 247.38,73.36 249.36,74.13 251.34,74.92 253.32,75.73 255.3,76.56 257.28,77.41 259.26,78.28 261.24,79.17 263.22,80.08 265.2,81.01 267.18,81.96 269.16,82.93 271.14,83.92 273.12,84.93 275.1,85.96 277.08,87.01 279.06,88.09 281.04,89.18 283.02,90.29 285,91.42 286.97,92.57 288.95,93.74 290.93,94.93 292.91,96.15 294.89,97.38 296.87,98.63 298.85,99.9 300.83,101.19 302.81,102.51 304.79,103.84 306.77,105.19 308.75,106.56 310.73,107.96 312.71,109.37 314.69,110.8 316.67,112.25 318.65,113.73 320.63,115.22 322.61,116.73 324.59,118.27 326.57,119.82 328.55,121.39 330.52,122.99 332.5,124.6 334.48,126.24 336.46,127.89 338.44,129.56 340.42,131.26 342.4,132.97 344.38,134.71 346.36,136.46 348.34,138.24 350.32,140.03 352.3,141.84 354.28,143.68 356.26,145.53 358.24,147.41 360.22,149.31 362.2,151.22 364.18,153.16 366.16,155.11 368.14,157.09 370.12,159.08 372.1,161.1 374.07,163.13 376.05,165.19 378.03,167.27 380.01,169.36 381.99,171.48 383.97,173.62 385.95,175.77 387.93,177.95 389.91,180.15 391.89,182.36\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"75.16,83.39 75.93,83.77 76.69,84.15 77.45,84.54 78.21,84.93 78.97,85.33 79.73,85.72 80.49,86.12 81.25,86.53 82.02,86.93 82.78,87.34 83.54,87.75 84.3,88.17 85.06,88.59 85.82,89.01 86.58,89.43 87.35,89.86 88.11,90.29 88.87,90.72 89.63,91.16 90.39,91.59 91.15,92.04 91.91,92.48 92.67,92.93 93.44,93.38 94.2,93.83 94.96,94.29 95.72,94.75 96.48,95.21 97.24,95.68 98,96.15 98.77,96.62 99.53,97.09 100.29,97.57 101.05,98.05 101.81,98.53 102.57,99.02 103.33,99.51 104.1,100 104.86,100.49 105.62,100.99 106.38,101.49 107.14,102 107.9,102.51 108.66,103.02 109.42,103.53 110.19,104.04 110.95,104.56 111.71,105.09 112.47,105.61 113.23,106.14 113.99,106.67 114.75,107.2 115.52,107.74 116.28,108.28 117.04,108.82 117.8,109.37 118.56,109.92 119.32,110.47 120.08,111.02 120.85,111.58 121.61,112.14 122.37,112.7 123.13,113.27 123.89,113.84 124.65,114.41 125.41,114.99 126.17,115.57 126.94,116.15 127.7,116.73 128.46,117.32 129.22,117.91 129.98,118.5 130.74,119.1 131.5,119.7 132.27,120.3 133.03,120.91 133.79,121.52 134.55,122.13 135.31,122.74 136.07,123.36 136.83,123.98 137.6,124.6 138.36,125.23 139.12,125.86 139.88,126.49 140.64,127.12 141.4,127.76 142.16,128.4 142.92,129.05 143.69,129.69 144.45,130.34 145.21,131 145.97,131.65 146.73,132.31 147.49,132.97 148.25,133.64 149.02,134.3 149.78,134.97 150.54,135.65 151.3,136.32 152.06,137 152.82,137.69 153.58,138.37 154.35,139.06 155.11,139.75 155.87,140.45 156.63,141.14 157.39,141.84 158.15,142.55 158.91,143.25 159.67,143.96 160.44,144.68 161.2,145.39 161.96,146.11 162.72,146.83 163.48,147.56 164.24,148.28 165,149.01 165.77,149.75 166.53,150.48 167.29,151.22 168.05,151.96 168.81,152.71 169.57,153.46 170.33,154.21 171.1,154.96 171.86,155.72 172.62,156.48 173.38,157.24 174.14,158.01 174.9,158.77 175.66,159.55 176.42,160.32 177.19,161.1 177.95,161.88 178.71,162.66 179.47,163.45 180.23,164.24 180.99,165.03 181.75,165.83 182.52,166.63 183.28,167.43 184.04,168.23 184.8,169.04 185.56,169.85 186.32,170.66 187.08,171.48 187.85,172.3 188.61,173.12 189.37,173.95 190.13,174.78 190.89,175.61 191.65,176.44 192.41,177.28 193.17,178.12 193.94,178.96 194.7,179.81 195.46,180.66 196.22,181.51 196.98,182.36\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"172.62\" y1=\"182.36\" x2=\"172.62\" y2=\"59.02\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"75.16\" y1=\"83.39\" x2=\"270.07\" y2=\"83.39\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"422\" y=\"200.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"83.16\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"59.16\" y=\"198.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"75.16\" cy=\"83.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"19.16\" y=\"77.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H(0, h)</text><circle cx=\"172.62\" cy=\"59.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"168.62\" y=\"49.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"270.07\" cy=\"83.39\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"276.07\" y=\"77.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">(4, h)</text><circle cx=\"196.98\" cy=\"182.36\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"194.98\" y=\"200.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">B(D)</text><circle cx=\"343.16\" cy=\"182.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.16\" y=\"200.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"343.16\" cy=\"133.64\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"351.16\" y=\"127.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">F</text><circle cx=\"196.98\" cy=\"133.64\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"180.98\" y=\"129.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">G</text><circle cx=\"391.89\" cy=\"182.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"395.89\" y=\"200.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"164.62\" y=\"199.36\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"196\" y=\"99\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">左移 4</text><text x=\"234.07\" y=\"162\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">DE=3, EF=1</text></svg>",
          "caption": "第（2）问临界位置（$h=\\dfrac{65}{32}$，$d=2.5$）：点 $B$ 与点 $D$ 重合，上边缘恰好经过点 $F$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "下边缘抛物线（由上边缘向左平移 $4\\text{ m}$ 得到）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "上边缘对称轴 $x=2$ 与对称点 $(4,h)$ 到 $H(0,h)$ 的平移距离 $4\\text{ m}$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "绿化带横截面矩形 $DEFG$（宽 $3\\text{ m}$，高 $1\\text{ m}$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问②误以为向左平移了 $2\\text{ m}$（只看顶点横坐标 $2$，忘了点 $(0,1.5)$ 的对称点是 $(4,1.5)$），会错算出 $B(4,0)$。",
        "第（2）问把点 $F$ 的横坐标错写成 $d+2$ 或漏掉上边缘解析式里的 $(x-2)$，把 $(d+3-2)$ 算错成 $(d+3)$。"
      ],
      "summary": "双抛物线平移压轴题：先由对称点确定平移距离，再用上下边界不等式串联消元，求临界参数的最值。"
    }
  }
};
