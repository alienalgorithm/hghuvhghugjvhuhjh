/* 2025 年 11 月济南实验初级中学九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shiyan-mid-2025"] = {
  "q": {
    "1": {
      "answer": "C",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方，即 $a^2+b^2=c^2$。已知两条直角边求斜边时用。"
        },
        {
          "name": "锐角的正弦",
          "content": "在直角三角形中，锐角 $B$ 的正弦 $\\sin B$ 等于 $\\angle B$ 的对边与斜边的比，即 $\\sin B=\\dfrac{\\angle B\\text{的对边}}{\\text{斜边}}$。求某个锐角的正弦值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle A=90^\\circ$",
          "m": "$\\angle A$ 是直角，所以斜边是 $BC$，$AB$ 和 $AC$ 是两条直角边。",
          "at": [
            [
              1,
              "$\\because\\angle A=90^\\circ$"
            ],
            [
              2,
              "斜边是 $BC=5$"
            ]
          ]
        },
        {
          "q": "$AB=3$，$AC=4$",
          "m": "知道两条直角边的长，用勾股定理就能求出斜边 $BC$。",
          "at": [
            [
              1,
              "$AB=3$，$AC=4$"
            ],
            [
              2,
              "$\\angle B$ 的对边是 $AC=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\sin B$ 的值",
          "m": "用 $\\angle B$ 的对边 $AC$ 除以斜边 $BC$。"
        }
      ],
      "idea": "先用勾股定理求出斜边 $BC$ 的长，再按正弦的定义用 $\\angle B$ 的对边 $AC$ 除以斜边 $BC$。",
      "steps": [
        {
          "title": "用勾股定理求斜边 $BC$",
          "work": [
            "$\\because\\angle A=90^\\circ$，$AB=3$，$AC=4$",
            "$\\therefore BC=\\sqrt{AB^2+AC^2}=\\sqrt{3^2+4^2}=\\sqrt{9+16}=\\sqrt{25}=5$（勾股定理）"
          ],
          "why": "求正弦值要用到斜边 $BC$，先把斜边算出来。"
        },
        {
          "title": "按定义求 $\\sin B$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle B$ 的对边是 $AC=4$，斜边是 $BC=5$",
            "$\\therefore\\sin B=\\dfrac{AC}{BC}=\\dfrac{4}{5}$（锐角正弦的定义）"
          ],
          "why": "认准 $\\angle B$ 的对边是 $AC$，斜边是 $BC$，直接代入比值。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore\\sin B=\\dfrac{AC}{BC}=\\dfrac{4}{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\dfrac{3}{5}$ 是 $\\dfrac{AB}{BC}$，也就是 $\\cos B$（或 $\\sin C$），把 $\\angle B$ 的邻边 $AB$ 当成了对边。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{3}{4}$ 是 $\\dfrac{AB}{AC}$，也就是 $\\tan C$，没有用到斜边 $BC$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\angle B$ 的对边是 $AC=4$，斜边是 $BC=5$，所以 $\\sin B=\\dfrac{4}{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\dfrac{4}{3}$ 是 $\\dfrac{AC}{AB}$，也就是 $\\tan B$，把正弦算成了正切。"
        }
      ],
      "pitfalls": [
        "习惯以为 $\\angle C=90^\\circ$，不看题干里的 $\\angle A=90^\\circ$，就会找错斜边。",
        "把 $\\sin B$ 记成邻边比斜边，会错选 A。"
      ],
      "summary": "求直角三角形中锐角的三角函数值：先找直角定斜边，再用勾股定理补齐边长，最后按对边、邻边、斜边的定义写比值。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数的图象与性质",
          "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）：当 $k>0$ 时，图象在第一、三象限，在每个象限内 $y$ 随 $x$ 的增大而减小；当 $k<0$ 时，图象在第二、四象限，在每个象限内 $y$ 随 $x$ 的增大而增大。判断图象所在象限或增减性时用。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{-7}{x}$",
          "m": "比例系数 $k=-7<0$，决定图象所在的象限和每个象限内的增减变化。",
          "at": [
            [
              1,
              "在反比例函数 $y=\\dfrac{-7}{x}$ 中，$k=-7<0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列选项正确的是",
          "m": "逐项检查象限位置和增减性，注意增减性必须加上“在每个象限内”。"
        }
      ],
      "idea": "先读出比例系数 $k=-7$ 的正负，确定图象所在的象限，再检查增减性是否漏掉前提条件。",
      "steps": [
        {
          "title": "由 $k$ 的符号判断图象位置和性质",
          "work": [
            "在反比例函数 $y=\\dfrac{-7}{x}$ 中，$k=-7<0$",
            "$\\therefore$ 函数图象位于第二、四象限（$k<0$ 时反比例函数图象在第二、四象限）",
            "在每个象限内，$y$ 随 $x$ 的增大而增大"
          ],
          "why": "反比例函数的象限和增减性都由比例系数 $k$ 的正负决定。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 函数图象位于第二、四象限"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$k>0$ 时图象才在第一、三象限，这里 $k=-7<0$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "既漏掉了“在每个象限内”，增减方向也说反了。例如第二象限里 $x=-7$ 时 $y=1$，$x=-1$ 时 $y=7$，$y$ 随 $x$ 的增大而增大。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "因为 $k=-7<0$，所以图象在第二、四象限。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏掉了“在每个象限内”。跨象限时不一定成立，例如 $x=-1$ 时 $y=7$，$x=1$ 时 $y=-7$，$x$ 变大了，$y$ 反而变小了。"
        }
      ],
      "pitfalls": [
        "忘记“在每个象限内”这个前提，看到 $k<0$ 就直接认为“$y$ 随 $x$ 的增大而增大”，会错选 D。"
      ],
      "summary": "判断反比例函数的性质：先看 $k$ 的正负定象限，说增减性时一定要检查有没有“在每个象限内”。"
    },
    "3": {
      "answer": "B",
      "knowledge": [
        {
          "name": "平行线分线段成比例",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。三条平行线截出四条线段，已知三条求第四条时用。"
        }
      ],
      "keys": [
        {
          "q": "$l_1\\parallel l_2\\parallel l_3$",
          "m": "三条直线互相平行，左边两段与右边两段对应成比例。",
          "at": [
            [
              1,
              "$\\because l_1\\parallel l_2\\parallel l_3$"
            ]
          ]
        },
        {
          "q": "$AB=2$，$DE=3$，$BC=4$",
          "m": "四条对应线段里已经知道三条，代入比例式就能求 $EF$。",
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
          "m": "列比例式解出 $EF$。"
        }
      ],
      "idea": "由三条平行线写出对应线段的比相等，代入已知长度求出 $EF$。",
      "steps": [
        {
          "title": "列比例式求 $EF$",
          "work": [
            "$\\because l_1\\parallel l_2\\parallel l_3$",
            "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{2}{4}=\\dfrac{3}{EF}$（代入 $AB=2$，$BC=4$，$DE=3$）",
            "$2EF=12$（交叉相乘）",
            "$EF=6$（两边都除以 $2$）"
          ],
          "why": "左边上段 $AB$ 对应右边上段 $DE$，左边下段 $BC$ 对应右边下段 $EF$，按“上比下等于上比下”最不容易写错。"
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
          "reason": "把下段 $BC=4$ 直接当成了 $EF$，此时 $\\dfrac{DE}{EF}=\\dfrac{3}{4}$，不等于 $\\dfrac{AB}{BC}=\\dfrac{1}{2}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "代入 $EF=6$ 时，$\\dfrac{DE}{EF}=\\dfrac{3}{6}=\\dfrac{1}{2}$，与 $\\dfrac{AB}{BC}=\\dfrac{2}{4}=\\dfrac{1}{2}$ 相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "代入 $EF=8$ 时，$\\dfrac{DE}{EF}=\\dfrac{3}{8}$，不等于 $\\dfrac{1}{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "代入 $EF=10$ 时，$\\dfrac{DE}{EF}=\\dfrac{3}{10}$，不等于 $\\dfrac{1}{2}$。"
        }
      ],
      "check": "$BC=4$ 是 $AB=2$ 的 $2$ 倍，所以对应的 $EF$ 也是 $DE=3$ 的 $2$ 倍，$3\\times2=6$，正确。",
      "pitfalls": [
        "把平行线分线段成比例当成“差相等”，错算成 $EF=DE+(BC-AB)=3+(4-2)=5$。对应线段是比相等，不是差相等。"
      ],
      "summary": "三条平行线截线段：按“上比下等于上比下”写比例式，再代入计算。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "函数图象上点的坐标特征",
          "content": "点在函数图象上，把点的横坐标代入函数表达式，算出来的就是纵坐标。已知反比例函数表达式和具体横坐标，直接代入求值比大小最稳妥。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(-3, y_1)$，$B(1, y_2)$，$C(3, y_3)$",
          "m": "三个点的横坐标分别是具体数字 $-3$、$1$、$3$，可以直接代入算出 $y_1$、$y_2$、$y_3$。",
          "at": [
            [
              1,
              "把 $x=-3$ 代入"
            ],
            [
              1,
              "把 $x=1$ 代入"
            ],
            [
              1,
              "把 $x=3$ 代入"
            ]
          ]
        },
        {
          "q": "$y=-\\frac{9}{x}$",
          "m": "表达式里分子前面有负号，代入负数时负负得正。",
          "at": [
            [
              1,
              "把 $x=-3$ 代入 $y=-\\dfrac{9}{x}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1, y_2, y_3$ 的大小关系",
          "m": "算出三个数后，按从小到大排列。"
        }
      ],
      "idea": "三个点的横坐标都是具体数字，直接代入表达式算出 $y_1$、$y_2$、$y_3$，再比较大小。",
      "steps": [
        {
          "title": "分别算出 $y_1$、$y_2$、$y_3$",
          "work": [
            "把 $x=-3$ 代入 $y=-\\dfrac{9}{x}$，得 $y_1=-\\dfrac{9}{-3}=3$",
            "把 $x=1$ 代入 $y=-\\dfrac{9}{x}$，得 $y_2=-\\dfrac{9}{1}=-9$",
            "把 $x=3$ 代入 $y=-\\dfrac{9}{x}$，得 $y_3=-\\dfrac{9}{3}=-3$"
          ],
          "why": "横坐标是具体数，直接算出纵坐标比画草图判断更准，不容易跨象限出错。"
        },
        {
          "title": "从小到大比较",
          "work": [
            "$\\because -9<-3<3$",
            "$\\therefore y_2<y_3<y_1$"
          ],
          "why": "两个负数比较大小时，绝对值越大的反而越小。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore y_2<y_3<y_1$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直接按横坐标 $-3<1<3$ 认为 $y$ 随 $x$ 增大而增大，忘了点 $A$ 在第二象限（$y_1=3>0$），点 $B$、$C$ 在第四象限（$y_2<0$，$y_3<0$）。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $-9$ 和 $-3$ 的大小比反了。$-9$ 比 $-3$ 小，所以 $y_2<y_3$，不是 $y_3<y_2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了表达式里的负号，按 $y=\\dfrac{9}{x}$ 算出 $y_1=-3$、$y_2=9$、$y_3=3$，才会排成 $y_1<y_3<y_2$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$-9<-3<3$，正好对应 $y_2<y_3<y_1$。"
        }
      ],
      "check": "用象限和增减性再验一遍：$k=-9<0$，点 $A$ 在第二象限，所以 $y_1>0$；点 $B$、$C$ 都在第四象限，所以 $y_2<0$，$y_3<0$，且在第四象限内 $y$ 随 $x$ 的增大而增大，由 $1<3$ 得 $y_2<y_3<0<y_1$，正确。",
      "pitfalls": [
        "不看象限，看到 $k<0$ 就把跨象限的三个点直接按“$x$ 越大 $y$ 越大”排顺序，会错选 A。",
        "比较负数 $-9$ 和 $-3$ 时只看数字 $9>3$，把顺序写反，会错选 B。"
      ],
      "summary": "比较反比例函数上几个点的纵坐标：横坐标是具体数字时，直接代入算出来再比大小最保险。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "相似三角形周长的比等于相似比",
          "content": "两个相似三角形的对应边（如各自的最长边）之比就是相似比，它们的周长之比也等于这个相似比。已知对应边和周长关系求周长时用。"
        }
      ],
      "keys": [
        {
          "q": "最长边分别是 $10\\text{cm}$ 和 $6\\text{cm}$",
          "m": "两个相似三角形的最长边是对应边，相似比是 $10:6=5:3$，周长比也是 $5:3$。",
          "at": [
            [
              1,
              "两个相似三角形的相似比为 $10:6=5:3$"
            ]
          ]
        },
        {
          "q": "周长之和为 $48\\text{cm}$",
          "m": "把两个周长按 $5:3$ 设成 $5x$ 和 $3x$，相加等于 $48$。",
          "at": [
            [
              2,
              "$5x+3x=48$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "较小三角形的周长",
          "m": "注意问的是较小的那一个，对应的是 $3x$，不是 $5x$。"
        }
      ],
      "idea": "先由最长边求出周长比，设未知数按周长之和列方程，最后算出较小三角形的周长。",
      "steps": [
        {
          "title": "由最长边求周长比",
          "work": [
            "两个相似三角形的最长边是对应边",
            "$\\therefore$ 两个相似三角形的相似比为 $10:6=5:3$",
            "$\\therefore$ 较大三角形与较小三角形的周长比为 $5:3$（相似三角形周长的比等于相似比）"
          ],
          "why": "两个相似三角形中，最长边一定和最长边对应，这两条最长边的比就是相似比。"
        },
        {
          "title": "列方程求较小三角形的周长",
          "work": [
            "设较大三角形的周长为 $5x\\text{cm}$，较小三角形的周长为 $3x\\text{cm}$",
            "$5x+3x=48$（两个三角形的周长之和为 $48\\text{cm}$）",
            "$8x=48$（合并同类项）",
            "$x=6$（两边都除以 $8$）",
            "$\\therefore$ 较小三角形的周长为 $3x=3\\times6=18\\text{cm}$"
          ],
          "why": "按比设未知数，把“周长之和为 $48\\text{cm}$”变成一元一次方程。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 较小三角形的周长为 $3x=3\\times6=18\\text{cm}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若较小周长是 $14\\text{cm}$，较大周长是 $48-14=34\\text{cm}$，周长比 $14:34=7:17$，不等于 $3:5$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "较小周长为 $18\\text{cm}$，较大周长为 $30\\text{cm}$，和为 $48\\text{cm}$，且 $18:30=3:5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$30\\text{cm}$ 是较大三角形的周长（$5\\times6=30$），没有看清题目问的是“较小三角形”。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$34\\text{cm}$ 已经超过周长之和 $48\\text{cm}$ 的一半（$24\\text{cm}$），不可能是较小三角形的周长。"
        }
      ],
      "pitfalls": [
        "求出 $x=6$ 后顺手算了 $5x=30$，没注意题目问的是较小三角形，会错选 C。"
      ],
      "summary": "已知相似三角形的对应边和周长之和：先化简相似比，再按比设未知数相加列方程。"
    },
    "6": {
      "answer": "A",
      "knowledge": [
        {
          "name": "用列表法求概率",
          "content": "一次试验分两步，每一步所有结果出现的可能性相同时，用表格列出全部等可能结果，概率等于符合条件的结果数除以总结果数。两人各自随机选择时用。"
        }
      ],
      "keys": [
        {
          "q": "$A, B, C, D$ 四种营养套餐",
          "m": "每人都有 $4$ 种选法，而且小明选完不影响小亮的选择。",
          "at": [
            [
              1,
              "小明有 $4$ 种选法，小亮也有 $4$ 种选法"
            ]
          ]
        },
        {
          "q": "随机选择其中一种",
          "m": "每种结果出现的可能性相同，才能用结果数相除求概率。",
          "at": [
            [
              1,
              "共有 $16$ 种等可能的结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "恰好选到同一种营养套餐的概率",
          "m": "在表格里数出两人字母相同的结果数，再除以总结果数。"
        }
      ],
      "idea": "列表写出小明和小亮的所有选择组合，数出两人选到同一种套餐的结果数，再除以总结果数。",
      "steps": [
        {
          "title": "列表数出总结果数和符合条件的结果数",
          "work": [
            "小明有 $4$ 种选法，小亮也有 $4$ 种选法，把全部结果列在图解的表格里",
            "由表格可知，共有 $16$ 种等可能的结果",
            "两人恰好选到同一种套餐的结果有 $(A,A)$、$(B,B)$、$(C,C)$、$(D,D)$，共 $4$ 种（图中红色格子）",
            "$\\therefore P=\\dfrac{4}{16}=\\dfrac{1}{4}$"
          ],
          "why": "两个人可以选到同一种套餐，相当于“放回”抽样，表格里主对角线上的 $4$ 种结果都要保留。"
        }
      ],
      "end": [
        1,
        "$\\therefore P=\\dfrac{4}{16}=\\dfrac{1}{4}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "共有 $16$ 种等可能结果，选到同一种的有 $4$ 种，概率为 $\\dfrac{4}{16}=\\dfrac{1}{4}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把总结果数误当成了不重复的 $12$ 种，算成 $\\dfrac{4}{12}=\\dfrac{1}{3}$。两人可以选同一种，总结果数是 $16$ 种。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把“$2$ 个人选 $4$ 种套餐”错算成 $\\dfrac{2}{4}=\\dfrac{1}{2}$，没有列出全部组合。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "总结果数 $16$ 中符合条件的只有 $4$ 种，占比不是 $\\dfrac{2}{3}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"108\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"260\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"102\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">小亮</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">小明</text><text x=\"146\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"222\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"298\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"374\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"60\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"146\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"222\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"298\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"374\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"60\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"146\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"222\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"298\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"374\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"60\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"146\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"222\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"298\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text><text x=\"374\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"60\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"146\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"222\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"298\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"374\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, D)</text></svg>",
          "caption": "小明和小亮选择营养套餐的所有 $16$ 种等可能结果",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "两人选到同一种套餐的 $4$ 种结果"
            }
          ]
        }
      ],
      "pitfalls": [
        "把“两人分别选”误当成“不放回抽两张”，算出总结果数 $12$，会错选 B。"
      ],
      "summary": "两人各自独立从 $n$ 种里选一种，总结果数是 $n^2$ 种，选到同一种的概率是 $\\dfrac{n}{n^2}=\\dfrac{1}{n}$。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。已经找到一对对应角相等时，只要再找一对对应角相等就能判定相似。"
        },
        {
          "name": "平行线的性质",
          "content": "两直线平行，同位角相等。遇到平行线和延长线交出的三角形，先标出相等的同位角。"
        }
      ],
      "keys": [
        {
          "q": "$AE\\parallel BC$",
          "m": "点 $C$ 在线段 $BN$ 上，所以 $AE\\parallel BN$，可以推出两组同位角相等：$\\angle MEA=\\angle N$ 和 $\\angle MAE=\\angle B$。",
          "at": [
            [
              1,
              "$\\because AE\\parallel BC$，点 $C$ 在线段 $BN$ 上"
            ]
          ]
        },
        {
          "q": "延长 $BA, BC$，分别交直线 $DE$ 于点 $M, N$",
          "m": "说明 $M,A,B$ 共线、$B,C,N$ 共线、$M,E,D,N$ 共线，因此五边形的内角 $\\angle 1,\\angle 2,\\angle 3,\\angle 4$ 分别与外面的角互为邻补角。",
          "at": [
            [
              1,
              "$\\because$ 点 $M,A,B$ 共线，点 $B,C,N$ 共线，点 $M,E,D,N$ 共线"
            ]
          ]
        },
        {
          "q": "仍无法判定",
          "m": "三个选项能推出相似，只有一项不能推出相似，题目要找的是不能判定的那一项。",
          "at": [
            [
              2,
              "无法判定 $\\triangle MAE\\sim\\triangle DCN$"
            ]
          ]
        },
        {
          "q": "题图中的 $\\angle 1,\\angle 2,\\angle 3,\\angle 4$",
          "src": "题图",
          "m": "分别是五边形 $ABCDE$ 的四个内角 $\\angle BAE,\\angle AED,\\angle CDE,\\angle BCD$，各与相邻外角互为邻补角。",
          "at": [
            [
              1,
              "由题图可知，$\\angle 1,\\angle 2,\\angle 3,\\angle 4$ 分别是五边形的内角 $\\angle BAE,\\angle AED,\\angle CDE,\\angle BCD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle MAE\\sim\\triangle DCN$",
          "m": "按顶点顺序对应：$M$ 对 $D$，$A$ 对 $C$，$E$ 对 $N$。已有 $\\angle MEA=\\angle N$，只需再得 $\\angle MAE=\\angle DCN$ 或 $\\angle M=\\angle CDN$。"
        }
      ],
      "idea": "先由 $AE\\parallel BC$ 找到 $\\triangle MAE$ 和 $\\triangle DCN$ 中已经相等的一对角 $\\angle MEA=\\angle N$，再把四个选项逐一转化成这两个三角形的内角，看哪一项不能补出第二对相等的对应角。",
      "steps": [
        {
          "title": "先找出已经相等的角",
          "work": [
            "$\\because$ 点 $M,A,B$ 共线，点 $B,C,N$ 共线，点 $M,E,D,N$ 共线",
            "由题图可知，$\\angle 1,\\angle 2,\\angle 3,\\angle 4$ 分别是五边形的内角 $\\angle BAE,\\angle AED,\\angle CDE,\\angle BCD$",
            "$\\because AE\\parallel BC$，点 $C$ 在线段 $BN$ 上",
            "$\\therefore AE\\parallel BN$",
            "$\\therefore\\angle MEA=\\angle N$，$\\angle MAE=\\angle B$（两直线平行，同位角相等）",
            "在 $\\triangle MAE$ 和 $\\triangle DCN$ 中，已经有一对对应角 $\\angle MEA=\\angle N$"
          ],
          "why": "先用已知条件把能推出的等角都找出来，再看离判定 $\\triangle MAE\\sim\\triangle DCN$ 还缺什么条件。"
        },
        {
          "title": "逐项检验四个条件",
          "work": [
            "对于 A：$\\because\\angle B+\\angle 4=180^\\circ$，又 $\\angle DCN+\\angle 4=180^\\circ$（邻补角的定义），$\\therefore\\angle DCN=\\angle B$（同角的补角相等），$\\therefore\\angle MAE=\\angle DCN$（等量代换），结合 $\\angle MEA=\\angle N$，得 $\\triangle MAE\\sim\\triangle DCN$（两角分别相等的两个三角形相似）",
            "对于 B：$\\because CD\\parallel AB$，点 $A$ 在 $MB$ 上，$\\therefore CD\\parallel MB$，$\\therefore\\angle M=\\angle CDN$（两直线平行，同位角相等），结合 $\\angle MEA=\\angle N$，得 $\\triangle MAE\\sim\\triangle DCN$（两角分别相等的两个三角形相似）",
            "对于 C：$\\because\\angle MAE+\\angle 1=180^\\circ$，$\\angle DCN+\\angle 4=180^\\circ$（邻补角的定义），又 $\\angle 1=\\angle 4$，$\\therefore\\angle MAE=\\angle DCN$（等角的补角相等），结合 $\\angle MEA=\\angle N$，得 $\\triangle MAE\\sim\\triangle DCN$（两角分别相等的两个三角形相似）",
            "对于 D：$\\because\\angle MEA+\\angle 2=180^\\circ$，$\\angle CDN+\\angle 3=180^\\circ$（邻补角的定义），又 $\\angle 2=\\angle 3$，$\\therefore\\angle MEA=\\angle CDN$（等角的补角相等）；结合 $\\angle MEA=\\angle N$，只能推出 $\\angle CDN=\\angle N$，只知道 $\\triangle DCN$ 是等腰三角形，无法确定 $\\angle M$ 和 $\\angle MAE$ 的大小，无法判定 $\\triangle MAE\\sim\\triangle DCN$"
          ],
          "why": "要证 $\\triangle MAE\\sim\\triangle DCN$，还需要 $\\angle MAE=\\angle DCN$ 或 $\\angle M=\\angle CDN$。把邻补角关系代进去，就能看出哪一项给错了位置。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "无法判定 $\\triangle MAE\\sim\\triangle DCN$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $\\angle B+\\angle 4=180^\\circ$ 和 $\\angle DCN+\\angle 4=180^\\circ$ 可得 $\\angle DCN=\\angle B=\\angle MAE$，加上 $\\angle MEA=\\angle N$，能判定相似。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $CD\\parallel AB$ 可得同位角 $\\angle M=\\angle CDN$，加上 $\\angle MEA=\\angle N$，能判定相似。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\angle 1=\\angle 4$ 及邻补角关系可得 $\\angle MAE=\\angle DCN$，加上 $\\angle MEA=\\angle N$，能判定相似。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "由 $\\angle 2=\\angle 3$ 只能得 $\\angle CDN=\\angle MEA=\\angle N$。例如取 $\\angle N=50^\\circ$、$\\angle B=60^\\circ$，则 $\\triangle MAE$ 三个角为 $70^\\circ,60^\\circ,50^\\circ$，而 $\\triangle DCN$ 三个角为 $50^\\circ,80^\\circ,50^\\circ$，两个三角形不相似。"
        }
      ],
      "pitfalls": [
        "没有按对应顶点核对，把 $\\angle MEA=\\angle CDN$ 误以为得到了第二对对应角相等。其实 $\\angle MEA$ 已经和 $\\angle N$ 对应，让 $\\angle MEA$ 再等于 $\\angle CDN$ 只是把 $\\triangle DCN$ 变成了等腰三角形，没有限制 $\\angle M$。"
      ],
      "summary": "判断能否证相似：先标出已知相等的一对对应角，再看添加的条件能否推出另一对对应角相等；不确定的选项可以代入具体角度举反例。"
    },
    "8": {
      "answer": "D",
      "knowledge": [
        {
          "name": "解直角三角形测高（双仰角模型）",
          "content": "当目标正下方无法到达、不能直接测量水平距离时，在同一直线的两个可到达观测点分别测仰角 $\\alpha$、$\\beta$，并量出两个观测点之间的距离 $d$。设垂直高度为 $h$，在两个直角三角形中用正切表示两条水平边，作差等于 $d$，即可列方程求出 $h$。"
        }
      ],
      "keys": [
        {
          "q": "仅用测角仪和皮尺",
          "m": "测角仪用来测仰角，皮尺只能在能走到的水平地面上量距离。",
          "at": [
            [
              1,
              "点 $A$、$B$ 在水平地面上，皮尺可以直接量出 $AB$ 的长"
            ]
          ]
        },
        {
          "q": "点 $A, B$ 是水平地面上两点",
          "m": "$AB$ 可以直接测量，而点 $H$ 在水面正上方，皮尺够不到 $CH$。",
          "at": [
            [
              1,
              "点 $H$ 在水面正上方，皮尺无法直接量出 $CH$ 的长"
            ]
          ]
        },
        {
          "q": "水平地面离水面的高度为 $2$ 米，测角仪支架高度为 $1.5$ 米",
          "m": "说明 $HF=2+1.5=3.5$ 米已经知道，只差求出 $EH$ 的长。",
          "at": [
            [
              1,
              "$HF=2+1.5=3.5$ 米"
            ]
          ]
        },
        {
          "goal": true,
          "q": "还需测量的数据",
          "m": "数据既要能实地量出来，又要足够把 $EH$ 算出来。"
        }
      ],
      "idea": "$HF$ 已经知道，只要能求出 $EH$ 就行。排除无法实地测量的 $CH$，再用双仰角和 $AB$ 检查是否足够解出 $EH$。",
      "steps": [
        {
          "title": "确定需要求的线段和可测数据",
          "work": [
            "已知水平地面离水面 $2$ 米，测角仪支架高 $1.5$ 米，所以 $HF=2+1.5=3.5$ 米",
            "要算拱顶离水面的高度 $EF=EH+HF$，只需要求出 $EH$ 的长",
            "点 $H$ 在水面正上方，皮尺无法直接量出 $CH$ 的长，因此不能选需要测量 $CH$ 的方案",
            "点 $A$、$B$ 在水平地面上，皮尺可以直接量出 $AB$ 的长；点 $C$、$D$ 分别在点 $A$、$B$ 正上方且支架等高，所以四边形 $ABDC$ 是矩形，得 $CD=AB$"
          ],
          "why": "实际测量题要先看哪条线段能用工具量到，水面正上方的悬空线段 $CH$ 无法用皮尺直接测量。"
        },
        {
          "title": "验证测出 $AB$、$\\angle ECH$、$\\angle EDH$ 就能求出 $EH$",
          "work": [
            "设 $EH=x$ 米",
            "在 $\\mathrm{Rt}\\triangle ECH$ 中，$\\tan\\angle ECH=\\dfrac{EH}{CH}$，得 $CH=\\dfrac{x}{\\tan\\angle ECH}$",
            "在 $\\mathrm{Rt}\\triangle EDH$ 中，$\\tan\\angle EDH=\\dfrac{EH}{DH}$，得 $DH=\\dfrac{x}{\\tan\\angle EDH}$",
            "由 $DH-CH=CD=AB$，得 $\\dfrac{x}{\\tan\\angle EDH}-\\dfrac{x}{\\tan\\angle ECH}=AB$",
            "这个方程中只有 $x$ 一个未知数，可以解出 $EH$，从而求得 $EF=EH+3.5$"
          ],
          "why": "列出方程检查未知数个数，确认这三个数据刚好够解出 $EH$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "从而求得 $EF=EH+3.5$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "点 $H$ 在水面上方，$CH$ 无法直接测量；而且只知道 $CH$ 和 $\\angle EDH$ 时，$CD$ 未知，也算不出 $EH$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只知道 $AB$（即 $CD$）和 $\\angle ECH$，没有 $\\angle EDH$，无法把 $CD$ 和 $EH$ 联系起来，算不出 $EH$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "点 $H$ 在水面正上方，皮尺无法直接测量 $CH$ 的长（而且若真知道 $CH$ 和 $\\angle ECH$，$\\angle EDH$ 也是多余的）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$AB$ 在水平地面上可用皮尺量出，$\\angle ECH$ 和 $\\angle EDH$ 可用测角仪测出，三个数据正好能列方程求出 $EH$。"
        }
      ],
      "pitfalls": [
        "只从纯几何角度看，忽略了实际场景中点 $H$ 在水面上方、$CH$ 量不到，会错选 C。"
      ],
      "summary": "实际测量不可到达物体的高度：在水平地面取两点量间距，并在两点各测一个仰角，用正切列差值方程。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "直角三角形斜边上的中线",
          "content": "直角三角形斜边上的中线等于斜边的一半。两个直角三角形共用同一条斜边时，把斜边中点与两个直角顶点连起来，能得到四条相等的线段。"
        },
        {
          "name": "等腰三角形“三线合一”",
          "content": "等腰三角形底边上的中线、底边上的高、顶角的平分线互相重合。看到等腰三角形和底边中点，立刻想到垂直。"
        },
        {
          "name": "含 $30^\\circ$ 角的直角三角形",
          "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。有直角和 $30^\\circ$ 角求边长时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ABC=\\angle ADC=90^\\circ$",
          "m": "$\\triangle ABC$ 和 $\\triangle ADC$ 都是以 $AC$ 为斜边的直角三角形，连斜边中线 $BM$、$DM$ 可得 $MA=MB=MC=MD$。",
          "at": [
            [
              1,
              "$\\because\\angle ABC=\\angle ADC=90^\\circ$，$M$ 是 $AC$ 的中点"
            ]
          ]
        },
        {
          "q": "$M$、$N$ 分别为 $AC$、$BD$ 的中点",
          "m": "$M$ 是公共斜边中点，用来构造等腰 $\\triangle BDM$；$N$ 是底边 $BD$ 的中点，用三线合一得 $MN\\perp BD$。",
          "at": [
            [
              1,
              "$\\because BM=DM$，$N$ 是 $BD$ 的中点"
            ]
          ]
        },
        {
          "q": "$\\angle ACD=15^\\circ$，$AC=8$",
          "m": "由 $AC=8$ 得 $MA=MB=MC=MD=4$；由 $\\angle ACD=15^\\circ$ 推出外角 $\\angle OMD=30^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore MA=MB=MC=MD=\\dfrac{1}{2}AC=4$"
            ],
            [
              2,
              "$\\because MC=MD$，$\\angle ACD=15^\\circ$"
            ]
          ]
        },
        {
          "q": "$OD=OM$",
          "m": "得到 $\\angle ODM=\\angle OMD=30^\\circ$，从而在 $\\mathrm{Rt}\\triangle MND$ 中出现 $30^\\circ$ 角，还能推导出全图所有角度。",
          "at": [
            [
              2,
              "$\\because OD=OM$"
            ]
          ]
        },
        {
          "q": "错误的是",
          "m": "四个结论中三个正确、一个错误，选出错误的那个结论。",
          "at": [
            [
              3,
              "$AB=4\\sqrt{2}\\ne4\\sqrt{3}$"
            ]
          ]
        }
      ],
      "idea": "连接 $BM$、$DM$，由斜边中线得 $MA=MB=MC=MD=4$，先由三线合一判 A，再推 $30^\\circ$ 角算 $MN$ 判 B，接着求 $\\angle AMB=90^\\circ$ 算 $AB$ 判 C，最后算出各个角的度数判 D。",
      "steps": [
        {
          "title": "连接 $BM$、$DM$，判断结论 A",
          "work": [
            "连接 $BM$、$DM$（图中红色虚线）",
            "$\\because\\angle ABC=\\angle ADC=90^\\circ$，$M$ 是 $AC$ 的中点",
            "$\\therefore MA=MB=MC=MD=\\dfrac{1}{2}AC=4$（直角三角形斜边上的中线等于斜边的一半）",
            "$\\because BM=DM$，$N$ 是 $BD$ 的中点",
            "$\\therefore MN\\perp BD$（等腰三角形底边上的中线也是底边上的高）",
            "结论 A 正确"
          ],
          "why": "两个直角三角形共用斜边 $AC$，又给了 $AC$ 的中点 $M$，连 $BM$、$DM$ 是最直接的辅助线。"
        },
        {
          "title": "求角度和 $MN$，判断结论 B",
          "work": [
            "$\\because MC=MD$，$\\angle ACD=15^\\circ$",
            "$\\therefore\\angle MDC=\\angle ACD=15^\\circ$（等边对等角）",
            "$\\therefore\\angle AMD=\\angle MDC+\\angle ACD=15^\\circ+15^\\circ=30^\\circ$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "由题图可知点 $O$ 在线段 $AM$ 上（因 $OD=OM$，底角必为锐角，故点 $O$ 不可能落在线段 $MC$ 上），所以 $\\angle OMD=\\angle AMD=30^\\circ$",
            "$\\because OD=OM$",
            "$\\therefore\\angle ODM=\\angle OMD=30^\\circ$（等边对等角），即 $\\angle NDM=30^\\circ$",
            "在 $\\mathrm{Rt}\\triangle MND$（图中橙色区域）中，$\\angle MND=90^\\circ$，$\\angle NDM=30^\\circ$，$MD=4$",
            "$\\therefore MN=\\dfrac{1}{2}MD=\\dfrac{1}{2}\\times4=2$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
            "结论 B 正确"
          ],
          "why": "先用等腰三角形和外角算出 $\\angle OMD=30^\\circ$，再利用 $OD=OM$ 把 $30^\\circ$ 传到 $\\mathrm{Rt}\\triangle MND$ 里求 $MN$。"
        },
        {
          "title": "求 $\\angle AMB$ 和 $AB$，判断结论 C",
          "work": [
            "$\\because BM=DM$，$\\angle BDM=30^\\circ$",
            "$\\therefore\\angle MBD=\\angle BDM=30^\\circ$（等边对等角）",
            "$\\therefore\\angle BMD=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（三角形内角和定理）",
            "$\\therefore\\angle AMB=\\angle BMD-\\angle AMD=120^\\circ-30^\\circ=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle ABM$（图中蓝色区域）中，$\\angle AMB=90^\\circ$，$MA=MB=4$",
            "$\\therefore AB=\\sqrt{MA^2+MB^2}=\\sqrt{4^2+4^2}=\\sqrt{32}=4\\sqrt{2}$（勾股定理）",
            "$AB=4\\sqrt{2}\\ne4\\sqrt{3}$，结论 C 错误"
          ],
          "why": "知道 $\\angle BMD=120^\\circ$ 和 $\\angle AMD=30^\\circ$，相减就发现 $\\angle AMB=90^\\circ$，$\\triangle ABM$ 是等腰直角三角形。"
        },
        {
          "title": "核对角度，判断结论 D",
          "work": [
            "在等腰直角三角形 $ABM$ 中，$\\angle BAM=\\angle ABM=45^\\circ$",
            "$\\therefore\\angle ABD=\\angle ABM-\\angle MBD=45^\\circ-30^\\circ=15^\\circ$",
            "在 $\\triangle AMD$ 中，$MA=MD$，$\\angle AMD=30^\\circ$",
            "$\\therefore\\angle MAD=\\angle MDA=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（等边对等角，三角形内角和定理）",
            "$\\therefore\\angle ADB=\\angle MDA-\\angle ODM=75^\\circ-30^\\circ=45^\\circ$",
            "在 $\\triangle COD$ 中，$\\angle OCD=\\angle ACD=15^\\circ$，$\\angle ODC=\\angle ODM+\\angle MDC=30^\\circ+15^\\circ=45^\\circ$",
            "$\\because\\angle ABD=\\angle OCD=15^\\circ$，$\\angle ADB=\\angle ODC=45^\\circ$",
            "$\\therefore\\triangle BAD\\sim\\triangle COD$（两角分别相等的两个三角形相似）",
            "结论 D 正确"
          ],
          "why": "把 $\\triangle BAD$ 和 $\\triangle COD$ 的内角都算出来，就能直接按两角相等验证相似，并且核对顶点顺序。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$AB=4\\sqrt{2}\\ne4\\sqrt{3}$，结论 C 错误"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "连 $BM$、$DM$ 得 $BM=DM=4$，$N$ 是底边 $BD$ 中点，由等腰三角形三线合一得 $MN\\perp BD$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "在 $\\mathrm{Rt}\\triangle MND$ 中 $\\angle NDM=30^\\circ$、$MD=4$，故 $MN=\\dfrac{1}{2}MD=2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\triangle ABM$ 是直角边为 $4$ 的等腰直角三角形，$AB=4\\sqrt{2}$，不是 $4\\sqrt{3}$（$4\\sqrt{3}$ 是误把 $\\angle AMB$ 当成了 $120^\\circ$ 算出来的）。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "可算出 $\\angle ABD=\\angle OCD=15^\\circ$ 且 $\\angle ADB=\\angle ODC=45^\\circ$，对应顶点顺序一致，$\\triangle BAD\\sim\\triangle COD$ 成立。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 407.62\"><polygon points=\"193.61,223.21 104.69,199.39 145.96,45.38\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"63.42,93.03 63.42,353.4 193.61,223.21\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"63.42,93.03 63.42,353.4 323.79,353.4 145.96,45.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.42\" y1=\"93.03\" x2=\"323.79\" y2=\"353.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.42\" y1=\"353.4\" x2=\"145.96\" y2=\"45.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"193.61\" y1=\"223.21\" x2=\"104.69\" y2=\"199.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.42\" y1=\"353.4\" x2=\"193.61\" y2=\"223.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.96\" y1=\"45.38\" x2=\"193.61\" y2=\"223.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"63.42,344.4 72.42,344.4 72.42,353.4\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"138.16,49.88 142.66,57.67 150.46,53.17\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"113.39,201.72 115.71,193.02 107.02,190.69\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"187.25,216.85 180.88,223.21 187.25,229.58\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M305.41,335.01 A26,26 0 0,1 310.79,330.88\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M176.64,206.24 A24,24 0 0,1 187.4,200.03\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M151.65,66.63 A22,22 0 0,1 140.26,66.63\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"63.42\" cy=\"93.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.42\" y=\"97.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"63.42\" cy=\"353.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.42\" y=\"367.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"323.79\" cy=\"353.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"330.79\" y=\"367.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"145.96\" cy=\"45.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"141.96\" y=\"36.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"118.45\" cy=\"148.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"100.45\" y=\"158.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"193.61\" cy=\"223.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"201.61\" y=\"225.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"104.69\" cy=\"199.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"86.69\" y=\"203.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"311.79\" y=\"321.4\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">15°</text><text x=\"164.84\" y=\"177.39\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#e11d48\">30°</text></svg>",
          "caption": "连接斜边中线 $BM$、$DM$ 后得到等腰三角形和特殊直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $BM$、$DM$，与 $MA$、$MC$ 都等于 $4$；红弧标出 $30^\\circ$ 角"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle MND$（求 $MN$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等腰直角 $\\triangle ABM$（求 $AB$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "已知角 $\\angle ACD=15^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "算出 $\\angle BMD=120^\\circ$ 后误把 $120^\\circ$ 当成 $\\angle AMB$，算成 $AB=4\\sqrt{3}$，就会以为 C 正确。"
      ],
      "summary": "共斜边的两个直角三角形：连接斜边中点与两个直角顶点，把直角条件变成四条相等的线段和多个等腰三角形。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数上点的坐标积为定值",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，就有 $xy=k$。同一支双曲线上两个点的横、纵坐标乘积相等。"
        },
        {
          "name": "相似三角形与全等三角形转化坐标",
          "content": "过双曲线上的点向坐标轴作垂线，构造平行线和直角三角形，可以把线段的比例关系（如 $AB=3BC$、$AD=DE$）转化成横、纵坐标的比例关系。"
        }
      ],
      "keys": [
        {
          "q": "点 $A$、$B$ 在双曲线 $y_1=\\frac{k_1}{x}(x>0)$ 上",
          "m": "点 $A$ 和点 $B$ 的横、纵坐标乘积都等于 $k_1$。",
          "at": [
            [
              1,
              "设点 $A(t,y_A)$（$t>0$），由 $x_A y_A=x_B y_B=k_1$"
            ]
          ]
        },
        {
          "q": "$AB=3BC$",
          "m": "说明 $AC=AB+BC=4BC$，向 $x$ 轴作垂线后可得 $y_A=4y_B$，进而用 $t$ 表示 $x_B$ 和 $OC$。",
          "at": [
            [
              1,
              "$\\because AB=3BC$，点 $B$ 在线段 $AC$ 上"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle AOC}=20$",
          "m": "$OC$ 用 $t$ 表示、高 $AM=y_A$，面积公式里会出现 $t\\cdot y_A=k_1$，直接求出 $k_1$。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle AOC}=\\dfrac{1}{2}\\cdot OC\\cdot AM=20$"
            ]
          ]
        },
        {
          "q": "$AD=DE$",
          "m": "点 $D$ 是 $AE$ 的中点，过 $A$、$E$ 向 $y$ 轴作垂线得全等三角形，就能由点 $A$ 算出点 $E$ 的坐标。",
          "at": [
            [
              3,
              "$\\because AD=DE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k_2$ 的值",
          "m": "点 $E$ 在双曲线 $y_2=\\dfrac{k_2}{x}$ 上，算出 $k_2=x_E\\cdot y_E$。"
        }
      ],
      "idea": "过点 $A$、$B$ 向 $x$ 轴作垂线，用 $AB=3BC$ 找出 $OC$ 与 $x_A$ 的倍数关系，由 $S_{\\triangle AOC}=20$ 求出 $k_1$；再过点 $A$、$E$ 向 $y$ 轴作垂线，用全等三角形表示点 $E$ 的坐标，相乘得 $k_2$。",
      "steps": [
        {
          "title": "向 $x$ 轴作垂线，用 $t$ 表示 $x_B$ 和 $OC$",
          "work": [
            "过点 $A$ 作 $AM\\perp x$ 轴于点 $M$，过点 $B$ 作 $BN\\perp x$ 轴于点 $N$（图中红色虚线）",
            "$\\because AM\\perp x$ 轴，$BN\\perp x$ 轴，$\\therefore BN\\parallel AM$，$\\angle BNC=\\angle AMC=90^\\circ$",
            "又 $\\angle BCN=\\angle ACM$（公共角），$\\therefore\\triangle BNC\\sim\\triangle AMC$（两角分别相等的两个三角形相似）",
            "$\\because AB=3BC$，点 $B$ 在线段 $AC$ 上，$\\therefore AC=AB+BC=4BC$，$\\dfrac{AC}{BC}=4$",
            "$\\therefore\\dfrac{AM}{BN}=\\dfrac{MC}{NC}=\\dfrac{AC}{BC}=4$（相似三角形的对应边成比例）",
            "设点 $A(t,y_A)$（$t>0$），由 $x_A y_A=x_B y_B=k_1$ 及 $y_A=4y_B$（即 $t\\cdot 4y_B=x_B\\cdot y_B$），得 $x_B=4t$",
            "$\\therefore MN=x_B-x_A=4t-t=3t$",
            "由 $MC=4NC$ 且 $MC-NC=MN=3t$，得 $3NC=3t$，$\\therefore NC=t$",
            "$\\therefore OC=OM+MN+NC=t+3t+t=5t$，$MC=MN+NC=4t$"
          ],
          "why": "不知道 $A$、$B$ 的具体坐标，设 $x_A=t$，利用相似和 $x_A y_A=x_B y_B$ 把 $x_B$ 和 $OC$ 都表示成 $t$ 的倍数。"
        },
        {
          "title": "用 $S_{\\triangle AOC}=20$ 求 $k_1$",
          "work": [
            "$\\because S_{\\triangle AOC}=\\dfrac{1}{2}\\cdot OC\\cdot AM=20$",
            "$\\therefore\\dfrac{1}{2}\\cdot 5t\\cdot y_A=20$（代入 $OC=5t$，$AM=y_A$）",
            "$\\dfrac{5}{2}k_1=20$（点 $A$ 在 $y_1=\\dfrac{k_1}{x}$ 上，$t\\cdot y_A=k_1$）",
            "$k_1=8$（两边都乘 $\\dfrac{2}{5}$）"
          ],
          "why": "面积式子里的 $t\\cdot y_A$ 刚好等于 $k_1$，不需要分别求出 $t$ 和 $y_A$。"
        },
        {
          "title": "向 $y$ 轴作垂线，求点 $E$ 坐标和 $k_2$",
          "work": [
            "过点 $A$ 作 $AP\\perp y$ 轴于点 $P$，过点 $E$ 作 $EQ\\perp y$ 轴于点 $Q$（图中蓝色虚线）",
            "$\\because AM\\parallel OD$，$\\therefore\\angle CMA=\\angle COD=90^\\circ$，$\\angle MCA=\\angle OCD$（公共角），$\\therefore\\triangle CMA\\sim\\triangle COD$",
            "$\\therefore\\dfrac{AM}{OD}=\\dfrac{MC}{OC}=\\dfrac{4t}{5t}=\\dfrac{4}{5}$（相似三角形的对应边成比例），得 $OD=\\dfrac{5}{4}y_A$",
            "$\\therefore PD=OD-OP=\\dfrac{5}{4}y_A-y_A=\\dfrac{1}{4}y_A$（$OP=AM=y_A$）",
            "在 $\\triangle EQD$ 和 $\\triangle APD$（图中蓝色阴影区域）中，$\\angle EQD=\\angle APD=90^\\circ$，$\\angle EDQ=\\angle ADP$（对顶角相等），$\\because AD=DE$",
            "$\\therefore\\triangle EQD\\cong\\triangle APD$（AAS）",
            "$\\therefore EQ=AP=t$，$DQ=PD=\\dfrac{1}{4}y_A$（全等三角形的对应边相等）",
            "$\\therefore OQ=OD+DQ=\\dfrac{5}{4}y_A+\\dfrac{1}{4}y_A=\\dfrac{3}{2}y_A$",
            "$\\because$ 点 $E$ 在第二象限，$\\therefore E\\left(-t,\\ \\dfrac{3}{2}y_A\\right)$",
            "$\\therefore k_2=x_E\\cdot y_E=(-t)\\cdot\\dfrac{3}{2}y_A=-\\dfrac{3}{2}k_1=-\\dfrac{3}{2}\\times8=-12$"
          ],
          "why": "用 $y$ 轴上的垂线构造一对全等三角形，把点 $E$ 的横、纵坐标都换成 $t$ 和 $y_A$，乘积里再次出现 $k_1$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore k_2=x_E\\cdot y_E=(-t)\\cdot\\dfrac{3}{2}y_A=-\\dfrac{3}{2}k_1=-\\dfrac{3}{2}\\times8=-12$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若把 $S_{\\triangle AOC}=\\dfrac{1}{2}\\cdot OC\\cdot y_A$ 中的 $OC$ 误算成 $6t$，会得 $k_1=\\dfrac{20}{3}$，进而算出错误的结果 $-10$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$k_2=-\\dfrac{3}{2}k_1=-\\dfrac{3}{2}\\times8=-12$，不是 $-11$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "算出 $k_1=8$ 且 $k_2=-\\dfrac{3}{2}k_1=-12$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$k_2=-\\dfrac{3}{2}k_1=-12$，不是 $-13$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 328.69\"><polygon points=\"97.2,73.03 140.17,73.03 140.17,106.6\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"183.14,140.17 140.17,140.17 140.17,106.6\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"274.46\" x2=\"398\" y2=\"274.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"140.17\" y1=\"306.69\" x2=\"140.17\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,274.46 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M140.17,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"163.81,30.3 165.2,43.92 166.6,56.11 168,67.07 169.39,76.98 170.79,85.99 172.19,94.21 173.58,101.74 174.98,108.67 176.37,115.07 177.77,120.99 179.17,126.48 180.56,131.6 181.96,136.37 183.36,140.84 184.75,145.03 186.15,148.96 187.55,152.66 188.94,156.14 190.34,159.44 191.74,162.55 193.13,165.5 194.53,168.3 195.93,170.96 197.32,173.49 198.72,175.9 200.12,178.19 201.51,180.39 202.91,182.48 204.31,184.48 205.7,186.4 207.1,188.24 208.5,190 209.89,191.69 211.29,193.32 212.69,194.88 214.08,196.38 215.48,197.83 216.88,199.23 218.27,200.57 219.67,201.87 221.07,203.12 222.46,204.33 223.86,205.5 225.25,206.64 226.65,207.73 228.05,208.79 229.44,209.82 230.84,210.81 232.24,211.78 233.63,212.72 235.03,213.63 236.43,214.51 237.82,215.37 239.22,216.2 240.62,217.01 242.01,217.8 243.41,218.56 244.81,219.31 246.2,220.04 247.6,220.74 249,221.43 250.39,222.1 251.79,222.76 253.19,223.4 254.58,224.02 255.98,224.63 257.38,225.22 258.77,225.8 260.17,226.37 261.57,226.92 262.96,227.46 264.36,227.99 265.76,228.51 267.15,229.01 268.55,229.51 269.95,229.99 271.34,230.47 272.74,230.93 274.13,231.38 275.53,231.83 276.93,232.26 278.32,232.69 279.72,233.11 281.12,233.52 282.51,233.92 283.91,234.31 285.31,234.7 286.7,235.08 288.1,235.45 289.5,235.81 290.89,236.17 292.29,236.52 293.69,236.87 295.08,237.21 296.48,237.54 297.88,237.87 299.27,238.19 300.67,238.5 302.07,238.81 303.46,239.12 304.86,239.42 306.26,239.71 307.65,240 309.05,240.29 310.45,240.57 311.84,240.84 313.24,241.11 314.64,241.38 316.03,241.64 317.43,241.9 318.83,242.16 320.22,242.41 321.62,242.65 323.01,242.9 324.41,243.14 325.81,243.37 327.2,243.6 328.6,243.83 330,244.06 331.39,244.28 332.79,244.5 334.19,244.72 335.58,244.93 336.98,245.14 338.38,245.34 339.77,245.55 341.17,245.75 342.57,245.95 343.96,246.14 345.36,246.33 346.76,246.52 348.15,246.71 349.55,246.9 350.95,247.08 352.34,247.26 353.74,247.44 355.14,247.61 356.53,247.79 357.93,247.96 359.33,248.13 360.72,248.29 362.12,248.46 363.52,248.62 364.91,248.78 366.31,248.94 367.71,249.1 369.1,249.25 370.5,249.4 371.89,249.55 373.29,249.7 374.69,249.85 376.08,250 377.48,250.14 378.88,250.28 380.27,250.42 381.67,250.56 383.07,250.7 384.46,250.84 385.86,250.97 387.26,251.1\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"27.37,197.72 27.85,197.39 28.34,197.06 28.82,196.72 29.31,196.38 29.79,196.04 30.27,195.7 30.76,195.35 31.24,195 31.72,194.64 32.21,194.29 32.69,193.93 33.17,193.56 33.66,193.19 34.14,192.82 34.62,192.45 35.11,192.07 35.59,191.69 36.07,191.31 36.56,190.92 37.04,190.53 37.52,190.13 38.01,189.73 38.49,189.33 38.97,188.92 39.46,188.51 39.94,188.1 40.42,187.68 40.91,187.26 41.39,186.83 41.87,186.4 42.36,185.97 42.84,185.53 43.32,185.08 43.81,184.63 44.29,184.18 44.77,183.72 45.26,183.26 45.74,182.79 46.23,182.32 46.71,181.85 47.19,181.36 47.68,180.88 48.16,180.39 48.64,179.89 49.13,179.39 49.61,178.88 50.09,178.37 50.58,177.85 51.06,177.32 51.54,176.79 52.03,176.26 52.51,175.72 52.99,175.17 53.48,174.62 53.96,174.06 54.44,173.49 54.93,172.92 55.41,172.34 55.89,171.75 56.38,171.16 56.86,170.56 57.34,169.95 57.83,169.34 58.31,168.72 58.79,168.09 59.28,167.46 59.76,166.81 60.24,166.16 60.73,165.5 61.21,164.84 61.69,164.16 62.18,163.48 62.66,162.79 63.15,162.08 63.63,161.37 64.11,160.66 64.6,159.93 65.08,159.19 65.56,158.44 66.05,157.69 66.53,156.92 67.01,156.14 67.5,155.36 67.98,154.56 68.46,153.75 68.95,152.93 69.43,152.1 69.91,151.26 70.4,150.41 70.88,149.54 71.36,148.66 71.85,147.77 72.33,146.87 72.81,145.95 73.3,145.03 73.78,144.08 74.26,143.13 74.75,142.16 75.23,141.17 75.71,140.17 76.2,139.16 76.68,138.13 77.16,137.08 77.65,136.02 78.13,134.94 78.61,133.84 79.1,132.73 79.58,131.6 80.07,130.45 80.55,129.28 81.03,128.1 81.52,126.89 82,125.66 82.48,124.42 82.97,123.15 83.45,121.86 83.93,120.55 84.42,119.21 84.9,117.86 85.38,116.47 85.87,115.07 86.35,113.64 86.83,112.18 87.32,110.69 87.8,109.18 88.28,107.64 88.77,106.07 89.25,104.48 89.73,102.85 90.22,101.19 90.7,99.49 91.18,97.77 91.67,96 92.15,94.21 92.63,92.37 93.12,90.5 93.6,88.59 94.08,86.64 94.57,84.65 95.05,82.62 95.53,80.54 96.02,78.42 96.5,76.25 96.99,74.03 97.47,71.76 97.95,69.44 98.44,67.07 98.92,64.64 99.4,62.15 99.89,59.6 100.37,56.99 100.85,54.32 101.34,51.58 101.82,48.77 102.3,45.89 102.79,42.93 103.27,39.9 103.75,36.78 104.24,33.59 104.72,30.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.42\" y1=\"52.89\" x2=\"380.81\" y2=\"294.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.17\" y1=\"274.46\" x2=\"183.14\" y2=\"140.17\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.17\" y1=\"274.46\" x2=\"312.06\" y2=\"240.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.14\" y1=\"140.17\" x2=\"183.14\" y2=\"274.46\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.06\" y1=\"240.89\" x2=\"312.06\" y2=\"274.46\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.14\" y1=\"140.17\" x2=\"140.17\" y2=\"140.17\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.2\" y1=\"73.03\" x2=\"140.17\" y2=\"73.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"292.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"148.17\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"126.17\" y=\"290.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"183.14,267.46 190.14,267.46 190.14,274.46\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"312.06,267.46 319.06,267.46 319.06,274.46\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"147.17,140.17 147.17,133.17 140.17,133.17\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"133.17,73.03 133.17,80.03 140.17,80.03\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"183.14\" cy=\"140.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190.14\" y=\"135.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"312.06\" cy=\"240.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.06\" y=\"233.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"355.03\" cy=\"274.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.03\" y=\"267.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"140.17\" cy=\"106.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"146.17\" y=\"100.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"97.2\" cy=\"73.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"77.2\" y=\"87.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"183.14\" cy=\"274.46\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"177.14\" y=\"291.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"312.06\" cy=\"274.46\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"307.06\" y=\"291.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><circle cx=\"140.17\" cy=\"140.17\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"124.17\" y=\"145.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"140.17\" cy=\"73.03\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"146.17\" y=\"77.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text></svg>",
          "caption": "过点 $A$、$B$、$E$ 向坐标轴作垂线，构造相似与全等三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $AM$、$BN$，构造 $\\triangle BNC\\sim\\triangle AMC$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $AP$、$EQ$ 及蓝色阴影区域（全等的 $\\triangle EQD\\cong\\triangle APD$）"
            }
          ]
        }
      ],
      "check": "取具体数值验算：令 $t=1$，则 $A(1,8)$、$B(4,2)$，直线 $AB$ 为 $y=-2x+10$，得 $C(5,0)$、$D(0,10)$。检验 $AB:BC=(4-1):(5-4)=3:1$，$S_{\\triangle AOC}=\\dfrac{1}{2}\\times5\\times8=20$；由 $D$ 为 $AE$ 中点得 $E(-1,12)$，故 $k_2=(-1)\\times12=-12$，正确。",
      "pitfalls": [
        "看到 $AB=3BC$，把 $AC$ 误算成 $3BC$，会漏加 $BC$ 这一段，导致后面的比例全错。",
        "忘记点 $E$ 在第二象限（$x_E<0,y_E>0$），算 $k_2$ 时漏掉负号。"
      ],
      "summary": "反比例函数结合线段比例：向坐标轴作垂线，把线段比转化成坐标比，设一个参数表示各点坐标，用面积求出 $k_1$ 再推 $k_2$。"
    },
    "11": {
      "answer": "$4$",
      "knowledge": [
        {
          "name": "分式的拆项变形",
          "content": "同分母分式可以拆开：$\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{a}{b}+1$。已知 $\\dfrac{a}{b}$ 的值，求 $\\dfrac{a+b}{b}$ 时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=3$",
          "m": "把式子里的 $\\dfrac{a}{b}$ 整体换成 $3$，不需要求 $a$ 和 $b$ 各自的值。",
          "at": [
            [
              1,
              "$=3+1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a+b}{b}$ 的值",
          "m": "拆开分子，让式子里出现 $\\dfrac{a}{b}$。"
        }
      ],
      "idea": "把 $\\dfrac{a+b}{b}$ 拆成 $\\dfrac{a}{b}+1$，再代入 $\\dfrac{a}{b}=3$。",
      "steps": [
        {
          "title": "拆项并代入",
          "work": [
            "$\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}$（分母相同，把分子拆成两项）",
            "$=\\dfrac{a}{b}+1$（$\\dfrac{b}{b}=1$）",
            "$=3+1$（代入 $\\dfrac{a}{b}=3$）",
            "$=4$"
          ],
          "why": "题目只给了 $\\dfrac{a}{b}$ 的值，把所求分式拆成含 $\\dfrac{a}{b}$ 的形式就能直接代入。"
        }
      ],
      "end": [
        1,
        "$=4$"
      ],
      "check": "取 $a=3$、$b=1$，满足 $\\dfrac{a}{b}=3$，代入得 $\\dfrac{3+1}{1}=4$，正确。",
      "pitfalls": [
        "拆项时把 $\\dfrac{b}{b}$ 错当成 $0$ 或 $b$，会错填 $3$。非零数除以本身等于 $1$。"
      ],
      "summary": "已知两个字母的比值求分式的值：把分子拆开凑出已知的比，或直接写成 $a=3b$ 代入消去 $b$。"
    },
    "12": {
      "answer": "$12$",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "大量重复试验后，事件发生的频率稳定在某个数附近，可以把这个频率当作概率的估计值。摸到白球的概率等于白球个数除以袋中球的总个数。"
        }
      ],
      "keys": [
        {
          "q": "$8$ 个白球和若干个红球",
          "m": "设红球有 $x$ 个，袋中球的总个数是 $8+x$，做分母。",
          "at": [
            [
              1,
              "设袋中约有红球 $x$ 个，则袋中球的总数为 $(8+x)$ 个"
            ]
          ]
        },
        {
          "q": "通过大量重复摸球试验后发现，摸到白球的频率是 $0.4$",
          "m": "试验次数很多，可以把频率 $0.4$ 当作摸到白球的概率。",
          "at": [
            [
              1,
              "摸到白球的概率约是 $0.4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "袋中约有红球",
          "m": "注意问的是红球个数，不是球的总个数。"
        }
      ],
      "idea": "把白球频率 $0.4$ 当作概率，列出“白球个数除以总个数等于 $0.4$”的方程，解出红球个数。",
      "steps": [
        {
          "title": "列方程求红球个数",
          "work": [
            "由大量重复试验可知，摸到白球的概率约是 $0.4$",
            "设袋中约有红球 $x$ 个，则袋中球的总数为 $(8+x)$ 个",
            "$\\dfrac{8}{8+x}=0.4$（白球个数除以总个数等于摸到白球的概率）",
            "$8=0.4(8+x)$（两边都乘 $8+x$）",
            "$8+x=20$（两边都除以 $0.4$）",
            "$x=12$（移项，两边都减 $8$）"
          ],
          "why": "每个球被摸到的机会相同，白球占比约等于 $0.4$。"
        }
      ],
      "end": [
        1,
        "$x=12$"
      ],
      "check": "袋中有 $8$ 个白球、$12$ 个红球时，共有 $20$ 个球，摸到白球的概率是 $\\dfrac{8}{20}=0.4$，符合题意。",
      "pitfalls": [
        "算出总球数 $8\\div0.4=20$ 后直接填 $20$，忘了减去 $8$ 个白球。"
      ],
      "summary": "已知一种球的个数和稳定频率求另一种球：先用个数除以频率算出总球数，再减去已知球的个数。"
    },
    "13": {
      "answer": "$1.8$",
      "knowledge": [
        {
          "name": "锐角正弦的实际应用",
          "content": "在直角三角形中，锐角的对边等于斜边乘这个角的正弦，即对边 $=\\text{斜边}\\times\\sin\\alpha$。已知斜边和底角求竖直高度时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB$、$AC$ 的长都为 $2\\text{m}$",
          "m": "斜边 $AC=2\\text{m}$。",
          "at": [
            [
              1,
              "$AC=2$"
            ]
          ]
        },
        {
          "q": "$\\alpha=65^\\circ$",
          "m": "题图中底角 $\\angle ACB=\\alpha=65^\\circ$，顶端高度是 $\\angle ACB$ 的对边，应选用 $\\sin 65^\\circ$。",
          "at": [
            [
              1,
              "$\\angle ACD=65^\\circ$"
            ]
          ]
        },
        {
          "q": "结果精确到 $0.1\\text{m}$",
          "m": "算出两位小数后，要按四舍五入保留一位小数。",
          "at": [
            [
              1,
              "$\\approx1.8$（$\\text{m}$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "人字梯顶端离地面的高度",
          "m": "过点 $A$ 作地面的垂线 $AD$，求 $AD$ 的长。"
        }
      ],
      "idea": "过顶端 $A$ 向地面 $BC$ 作垂线 $AD$，在直角三角形 $ADC$ 中用斜边 $AC$ 乘 $\\sin 65^\\circ$ 求出高度，再按要求取近似数。",
      "steps": [
        {
          "title": "作高，用正弦求高度",
          "work": [
            "过点 $A$ 作 $AD\\perp BC$ 于点 $D$，则 $AD$ 的长就是人字梯顶端离地面的高度",
            "在 $\\mathrm{Rt}\\triangle ADC$ 中，$\\angle ADC=90^\\circ$，$AC=2$，$\\angle ACD=65^\\circ$",
            "$\\because\\sin\\angle ACD=\\dfrac{AD}{AC}$（锐角正弦的定义）",
            "$\\therefore AD=AC\\cdot\\sin 65^\\circ$",
            "$\\approx2\\times0.91$（代入 $AC=2$，$\\sin 65^\\circ\\approx0.91$）",
            "$=1.82$",
            "$\\approx1.8$（$\\text{m}$）（四舍五入精确到 $0.1\\text{m}$）"
          ],
          "why": "求的是 $\\angle ACD$ 的对边 $AD$，已知的是斜边 $AC$，对边和斜边的关系用正弦。"
        }
      ],
      "end": [
        1,
        "$\\approx1.8$（$\\text{m}$）"
      ],
      "pitfalls": [
        "没有按“精确到 $0.1\\text{m}$”四舍五入，直接填 $1.82$。",
        "把 $\\sin 65^\\circ$ 选成 $\\cos 65^\\circ$，算成 $2\\times0.42=0.84$，算出的 $0.84\\text{m}$ 是底边的一半 $CD$，不是高度 $AD$。"
      ],
      "summary": "已知斜边和底角求竖直高度：作高造直角三角形，用斜边乘底角的正弦，最后看清精确度要求。"
    },
    "14": {
      "answer": "$\\dfrac{\\sqrt{2}}{2}$",
      "knowledge": [
        {
          "name": "反比例函数系数 $k$ 的几何意义",
          "content": "过反比例函数 $y=\\dfrac{k}{x}$ 图象上任意一点向坐标轴作垂线，该点、垂足与原点围成的直角三角形面积等于 $\\dfrac{1}{2}|k|$。已知双曲线表达式求面积或相似比时用。"
        },
        {
          "name": "一线三垂直相似模型",
          "content": "一条直线上有三个直角顶点，或两个直角三角形的斜边互相垂直且共顶点时，利用同角的余角相等可以证明这两个直角三角形相似。遇到 $AO\\perp BO$ 时立刻向坐标轴作垂线。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似，面积的比等于对应边之比的平方。反过来，面积比开平方就得到对应边的比。"
        }
      ],
      "keys": [
        {
          "q": "点 $A$ 在反比例函数 $y=\\frac{4}{x}$ 的图象上",
          "m": "向 $x$ 轴作垂线 $AM$，得 $S_{\\triangle AMO}=\\dfrac{1}{2}\\times4=2$。",
          "at": [
            [
              2,
              "$\\therefore S_{\\triangle AMO}=\\dfrac{1}{2}\\times4=2$"
            ]
          ]
        },
        {
          "q": "点 $B$ 在反比例函数 $y=-\\frac{2}{x}$ 的图象上",
          "m": "向 $x$ 轴作垂线 $BN$，得 $S_{\\triangle ONB}=\\dfrac{1}{2}\\times|-2|=1$。",
          "at": [
            [
              2,
              "$S_{\\triangle ONB}=\\dfrac{1}{2}\\times|-2|=1$"
            ]
          ]
        },
        {
          "q": "$AO\\perp BO$",
          "m": "$\\angle AOB=90^\\circ$，一方面得到 $\\tan\\angle BAO=\\dfrac{OB}{OA}$，另一方面作垂线后构成一线三垂直相似。",
          "at": [
            [
              1,
              "$\\because AO\\perp BO$"
            ],
            [
              2,
              "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle AOB=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\tan\\angle BAO=$",
          "m": "转化为求 $\\dfrac{OB}{OA}$ 的值。"
        }
      ],
      "idea": "过点 $A$、$B$ 分别向 $x$ 轴作垂线构造相似直角三角形，用反比例函数 $k$ 的几何意义算出两个三角形的面积，面积比开平方就得到 $\\dfrac{OB}{OA}$，也就是 $\\tan\\angle BAO$。",
      "steps": [
        {
          "title": "向 $x$ 轴作垂线，证明 $\\triangle AMO\\sim\\triangle ONB$",
          "work": [
            "过点 $A$ 作 $AM\\perp x$ 轴于点 $M$（图中红色虚线），过点 $B$ 作 $BN\\perp x$ 轴于点 $N$（图中蓝色虚线）",
            "$\\therefore\\angle AMO=\\angle ONB=90^\\circ$（垂直的定义）",
            "$\\because AO\\perp BO$，$\\therefore\\angle AOB=90^\\circ$",
            "$\\therefore\\angle AOM+\\angle BON=90^\\circ$（题图中点 $A$ 在第三象限，点 $B$ 在第二象限，射线 $OM$、$ON$ 均为 $x$ 轴负半轴）",
            "在 $\\mathrm{Rt}\\triangle AMO$ 中，$\\angle AOM+\\angle OAM=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle OAM=\\angle BON$（同角的余角相等，图中绿色角弧）",
            "$\\therefore\\triangle AMO\\sim\\triangle ONB$（两角分别相等的两个三角形相似）"
          ],
          "why": "看到 $AO\\perp BO$ 且 $A$、$B$ 在反比例函数上，向坐标轴作垂线既能用 $k$ 的几何意义，又能用余角证相似。"
        },
        {
          "title": "由面积比求 $\\dfrac{OB}{OA}$，得 $\\tan\\angle BAO$",
          "work": [
            "$\\because$ 点 $A$ 在 $y=\\dfrac{4}{x}$ 上，点 $B$ 在 $y=-\\dfrac{2}{x}$ 上",
            "$\\therefore S_{\\triangle AMO}=\\dfrac{1}{2}\\times4=2$（图中橙色区域），$S_{\\triangle ONB}=\\dfrac{1}{2}\\times|-2|=1$（图中蓝色区域）（反比例函数系数 $k$ 的几何意义）",
            "$\\because\\triangle AMO\\sim\\triangle ONB$，且 $AO$ 与 $OB$ 是对应斜边",
            "$\\therefore\\left(\\dfrac{OB}{OA}\\right)^2=\\dfrac{S_{\\triangle ONB}}{S_{\\triangle AMO}}=\\dfrac{1}{2}$（相似三角形面积的比等于相似比的平方）",
            "$\\therefore\\dfrac{OB}{OA}=\\sqrt{\\dfrac{1}{2}}=\\dfrac{\\sqrt{2}}{2}$（边长为正数，取算术平方根并分母有理化）",
            "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle AOB=90^\\circ$",
            "$\\therefore\\tan\\angle BAO=\\dfrac{OB}{OA}=\\dfrac{\\sqrt{2}}{2}$（锐角正切的定义）"
          ],
          "why": "$\\tan\\angle BAO$ 正好等于两条斜边的比 $\\dfrac{OB}{OA}$，而相似三角形面积的比等于相似比的平方。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\tan\\angle BAO=\\dfrac{OB}{OA}=\\dfrac{\\sqrt{2}}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 462.53\"><polygon points=\"129.8,325.91 129.8,234.21 281.37,234.21\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"216.53,127.03 216.53,234.21 281.37,234.21\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"234.21\" x2=\"358\" y2=\"234.21\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"281.37\" y1=\"440.53\" x2=\"281.37\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,234.21 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M281.37,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"33.79,206.14 35.12,205.99 36.46,205.83 37.79,205.68 39.12,205.52 40.46,205.36 41.79,205.2 43.13,205.04 44.46,204.88 45.79,204.71 47.13,204.54 48.46,204.37 49.79,204.2 51.13,204.03 52.46,203.85 53.79,203.67 55.13,203.49 56.46,203.31 57.8,203.13 59.13,202.94 60.46,202.75 61.8,202.56 63.13,202.37 64.46,202.17 65.8,201.97 67.13,201.77 68.47,201.57 69.8,201.36 71.13,201.15 72.47,200.94 73.8,200.73 75.13,200.51 76.47,200.29 77.8,200.07 79.13,199.85 80.47,199.62 81.8,199.39 83.14,199.15 84.47,198.92 85.8,198.67 87.14,198.43 88.47,198.18 89.8,197.93 91.14,197.68 92.47,197.42 93.81,197.16 95.14,196.89 96.47,196.62 97.81,196.35 99.14,196.07 100.47,195.79 101.81,195.51 103.14,195.22 104.47,194.92 105.81,194.63 107.14,194.32 108.48,194.01 109.81,193.7 111.14,193.38 112.48,193.06 113.81,192.73 115.14,192.4 116.48,192.06 117.81,191.72 119.15,191.37 120.48,191.02 121.81,190.65 123.15,190.29 124.48,189.91 125.81,189.53 127.15,189.15 128.48,188.75 129.81,188.35 131.15,187.95 132.48,187.53 133.82,187.11 135.15,186.68 136.48,186.24 137.82,185.8 139.15,185.34 140.48,184.88 141.82,184.41 143.15,183.93 144.49,183.44 145.82,182.94 147.15,182.43 148.49,181.91 149.82,181.38 151.15,180.84 152.49,180.29 153.82,179.72 155.15,179.15 156.49,178.56 157.82,177.96 159.16,177.35 160.49,176.72 161.82,176.08 163.16,175.42 164.49,174.75 165.82,174.06 167.16,173.36 168.49,172.64 169.83,171.91 171.16,171.15 172.49,170.38 173.83,169.59 175.16,168.78 176.49,167.94 177.83,167.09 179.16,166.22 180.49,165.32 181.83,164.39 183.16,163.45 184.5,162.47 185.83,161.47 187.16,160.44 188.5,159.38 189.83,158.29 191.16,157.17 192.5,156.01 193.83,154.82 195.17,153.59 196.5,152.32 197.83,151.02 199.17,149.67 200.5,148.27 201.83,146.83 203.17,145.34 204.5,143.8 205.83,142.2 207.17,140.55 208.5,138.84 209.84,137.06 211.17,135.21 212.5,133.29 213.84,131.3 215.17,129.23 216.5,127.07 217.84,124.82 219.17,122.48 220.51,120.03 221.84,117.47 223.17,114.79 224.51,111.99 225.84,109.06 227.17,105.98 228.51,102.74 229.84,99.34 231.17,95.76 232.51,91.98 233.84,87.98 235.18,83.76 236.51,79.29 237.84,74.54 239.18,69.5 240.51,64.12 241.84,58.38 243.18,52.24 244.51,45.65 245.85,38.58 247.18,30.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"33.79,290.35 34.9,290.6 36.01,290.86 37.13,291.12 38.24,291.38 39.35,291.64 40.47,291.91 41.58,292.17 42.69,292.44 43.8,292.72 44.92,292.99 46.03,293.27 47.14,293.55 48.25,293.83 49.37,294.12 50.48,294.41 51.59,294.7 52.7,294.99 53.82,295.29 54.93,295.59 56.04,295.9 57.15,296.2 58.27,296.51 59.38,296.82 60.49,297.14 61.61,297.46 62.72,297.78 63.83,298.1 64.94,298.43 66.06,298.76 67.17,299.1 68.28,299.44 69.39,299.78 70.51,300.13 71.62,300.48 72.73,300.83 73.84,301.19 74.96,301.55 76.07,301.91 77.18,302.28 78.29,302.65 79.41,303.03 80.52,303.41 81.63,303.8 82.75,304.19 83.86,304.58 84.97,304.98 86.08,305.38 87.2,305.79 88.31,306.2 89.42,306.62 90.53,307.04 91.65,307.47 92.76,307.9 93.87,308.34 94.98,308.78 96.1,309.23 97.21,309.68 98.32,310.14 99.43,310.61 100.55,311.08 101.66,311.55 102.77,312.04 103.89,312.52 105,313.02 106.11,313.52 107.22,314.02 108.34,314.54 109.45,315.06 110.56,315.58 111.67,316.12 112.79,316.66 113.9,317.21 115.01,317.76 116.12,318.32 117.24,318.89 118.35,319.47 119.46,320.06 120.57,320.65 121.69,321.25 122.8,321.86 123.91,322.48 125.03,323.11 126.14,323.75 127.25,324.4 128.36,325.05 129.48,325.72 130.59,326.39 131.7,327.08 132.81,327.77 133.93,328.48 135.04,329.2 136.15,329.92 137.26,330.66 138.38,331.41 139.49,332.18 140.6,332.95 141.71,333.74 142.83,334.54 143.94,335.35 145.05,336.17 146.17,337.01 147.28,337.87 148.39,338.73 149.5,339.61 150.62,340.51 151.73,341.42 152.84,342.35 153.95,343.3 155.07,344.26 156.18,345.24 157.29,346.23 158.4,347.24 159.52,348.28 160.63,349.33 161.74,350.4 162.85,351.49 163.97,352.6 165.08,353.73 166.19,354.89 167.31,356.07 168.42,357.27 169.53,358.49 170.64,359.74 171.76,361.01 172.87,362.31 173.98,363.64 175.09,365 176.21,366.38 177.32,367.79 178.43,369.24 179.54,370.71 180.66,372.22 181.77,373.76 182.88,375.34 183.99,376.95 185.11,378.6 186.22,380.29 187.33,382.02 188.45,383.79 189.56,385.6 190.67,387.46 191.78,389.36 192.9,391.31 194.01,393.31 195.12,395.37 196.23,397.47 197.35,399.63 198.46,401.85 199.57,404.13 200.68,406.48 201.8,408.89 202.91,411.36 204.02,413.91 205.13,416.53 206.25,419.23 207.36,422.02 208.47,424.88 209.59,427.84 210.7,430.89 211.81,434.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"129.8,325.91 281.37,234.21 216.53,127.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.8\" y1=\"325.91\" x2=\"129.8\" y2=\"234.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"216.53\" y1=\"127.03\" x2=\"216.53\" y2=\"234.21\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"252.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"289.37\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"287.37\" y=\"251.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"273.67,238.87 269.01,231.17 276.71,226.51\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"129.8,242.21 137.8,242.21 137.8,234.21\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"216.53,226.21 224.53,226.21 224.53,234.21\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M129.8,303.91 A22,22 0 0,1 148.62,314.52\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M255.37,234.21 A26,26 0 0,1 267.91,211.96\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"129.8\" cy=\"325.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"112.8\" y=\"337.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"216.53\" cy=\"127.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"225.53\" y=\"133.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"129.8\" cy=\"234.21\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"122.8\" y=\"225.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"216.53\" cy=\"234.21\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"212.53\" y=\"251.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><text x=\"51.47\" y=\"166.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y = −2/x</text><text x=\"51.47\" y=\"384.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y = 4/x</text></svg>",
          "caption": "过点 $A$、$B$ 向 $x$ 轴作垂线，构造相似直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $AM$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle AMO$（面积为 $2$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $BN$ 及蓝色阴影 $\\mathrm{Rt}\\triangle ONB$（面积为 $1$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的对应角 $\\angle OAM=\\angle BON$"
            }
          ]
        }
      ],
      "check": "取特值验算：令 $B(-1,2)$（在 $y=-\\dfrac{2}{x}$ 上），则 $OB=\\sqrt{1^2+2^2}=\\sqrt{5}$；取第三象限点 $A(-2\\sqrt{2},-\\sqrt{2})$，验证 $(-2\\sqrt{2})(-\\sqrt{2})=4$ 且 $AO\\perp BO$（由 $OM=2\\sqrt{2}$、$AM=\\sqrt{2}$ 与 $BN=2$、$ON=1$ 满足 $\\dfrac{OM}{BN}=\\dfrac{AM}{ON}=\\sqrt{2}$ 可证），算得 $OA=\\sqrt{8+2}=\\sqrt{10}$，所以 $\\tan\\angle BAO=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{\\sqrt{2}}{2}$，正确。",
      "pitfalls": [
        "忘记把面积比 $\\dfrac{1}{2}$ 开平方，错填 $\\dfrac{1}{2}$。",
        "把分子分母写反，用 $\\dfrac{S_{\\triangle AMO}}{S_{\\triangle ONB}}=2$ 开平方错填 $\\sqrt{2}$。$\\tan\\angle BAO=\\dfrac{OB}{OA}$，分子是 $OB$ 对应的 $\\triangle ONB$。"
      ],
      "summary": "双曲线上两点满足 $AO\\perp BO$：向同一条坐标轴作垂线证相似，用 $|k|$ 的比开平方直接得到 $\\dfrac{OB}{OA}$。"
    },
    "15": {
      "answer": "①④",
      "knowledge": [
        {
          "name": "直角三角形斜边上的中线",
          "content": "直角三角形斜边上的中线等于斜边的一半。正方形中给出斜边中点 $H$ 时，可得 $CH=EH=BH$，从而得到等腰三角形。"
        },
        {
          "name": "同底等高的三角形面积相等",
          "content": "两条平行线之间的距离处处相等，底边在其中一条平行线上、第三个顶点在另一条平行线上的三角形，面积都相等。遇到平行线求三角形面积时用来转移顶点。"
        },
        {
          "name": "正方形中的十字架垂直模型",
          "content": "在正方形 $ABCD$ 中，取 $CD$、$AD$ 的中点 $E$、$F$，由 $\\triangle ADE\\cong\\triangle BAF$（SAS）得 $\\angle DAE=\\angle ABF$，进而推出 $AE\\perp BF$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边相等、四个角都是 $90^\\circ$，且对边平行。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$E$，$F$ 分别为 $CD$，$AD$ 的中点",
          "m": "得 $DE=CE=AF=DF=\\dfrac{1}{2}AD$，可证 $\\triangle ADE\\cong\\triangle BCE$、$\\triangle ABF\\cong\\triangle DMF$、$\\triangle ADE\\cong\\triangle BAF$。",
          "at": [
            [
              1,
              "$\\because E$ 是 $CD$ 的中点"
            ],
            [
              2,
              "$\\because F$ 是 $AD$ 的中点"
            ]
          ]
        },
        {
          "q": "$H$ 为 $BE$ 的中点",
          "m": "在 $\\mathrm{Rt}\\triangle BCE$ 中，$CH$ 是斜边中线，得 $CH=EH$；同时 $S_{\\triangle CEH}=\\dfrac{1}{2}S_{\\triangle BCE}$。",
          "at": [
            [
              1,
              "在 $\\mathrm{Rt}\\triangle BCE$ 中，$\\angle BCE=90^\\circ$，$H$ 是斜边 $BE$ 的中点"
            ],
            [
              3,
              "$\\because H$ 是 $BE$ 的中点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确的是",
          "m": "对①②③④逐条推理验证，只填正确结论的序号。"
        }
      ],
      "idea": "先利用中点和全等证 $CH\\parallel AE$ 判①；再证 $\\triangle ABF\\cong\\triangle DMF$ 求出 $MD=2DF$ 判②；借助①的平行线把 $\\triangle CGH$ 的面积转化成 $\\triangle CEH$ 判③；最后证 $AE\\perp BF$ 和 $\\triangle AGF\\sim\\triangle MDF$ 判④。",
      "steps": [
        {
          "title": "判断结论①：$CH\\parallel AE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore AD=BC$，$\\angle ADE=\\angle BCE=90^\\circ$",
            "$\\because E$ 是 $CD$ 的中点，$\\therefore DE=CE$",
            "在 $\\triangle ADE$ 和 $\\triangle BCE$ 中，$AD=BC$，$\\angle ADE=\\angle BCE$，$DE=CE$",
            "$\\therefore\\triangle ADE\\cong\\triangle BCE$（SAS），$\\therefore\\angle DEA=\\angle CEB$（全等三角形的对应角相等）",
            "在 $\\mathrm{Rt}\\triangle BCE$ 中，$\\angle BCE=90^\\circ$，$H$ 是斜边 $BE$ 的中点",
            "$\\therefore CH=EH$（直角三角形斜边上的中线等于斜边的一半，图中绿色短刻度）",
            "$\\therefore\\angle ECH=\\angle CEH$（等边对等角）",
            "$\\because$ 点 $H$ 在 $BE$ 上，$\\angle CEH=\\angle CEB$，$\\therefore\\angle ECH=\\angle DEA$",
            "$\\therefore CH\\parallel AE$（同位角相等，两直线平行，图中两条蓝色实线）",
            "结论①正确"
          ],
          "why": "要证两条线段平行，找同位角 $\\angle ECH$ 和 $\\angle DEA$，利用直角三角形斜边中线就能把 $\\angle ECH$ 转成 $\\angle CEB$。"
        },
        {
          "title": "判断结论②：$\\angle M=30^\\circ$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore AB=AD=CD$，$\\angle BAF=\\angle ADC=90^\\circ$；又点 $M$ 在 $CD$ 的延长线上，$\\therefore\\angle MDF=180^\\circ-\\angle ADC=90^\\circ$",
            "$\\because F$ 是 $AD$ 的中点，$\\therefore AF=DF=\\dfrac{1}{2}AD$",
            "在 $\\triangle ABF$ 和 $\\triangle DMF$ 中，$\\angle BAF=\\angle MDF=90^\\circ$，$AF=DF$，$\\angle AFB=\\angle DFM$（对顶角相等）",
            "$\\therefore\\triangle ABF\\cong\\triangle DMF$（ASA），$\\therefore MD=AB=AD=CD$（全等三角形的对应边相等）",
            "在 $\\mathrm{Rt}\\triangle MDF$ 中，$\\angle MDF=90^\\circ$，$\\tan\\angle M=\\dfrac{DF}{MD}=\\dfrac{\\frac{1}{2}AD}{AD}=\\dfrac{1}{2}$",
            "$\\because\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}\\ne\\dfrac{1}{2}$，$\\therefore\\angle M\\ne 30^\\circ$",
            "结论②错误"
          ],
          "why": "$DF$ 是直角边 $MD$ 的一半，不是斜边 $MF$ 的一半，所以正切是 $\\dfrac{1}{2}$，不是 $30^\\circ$。"
        },
        {
          "title": "判断结论③：$S_{\\triangle CGH}=\\dfrac{3}{20}S_{\\text{正方形}ABCD}$",
          "work": [
            "$\\because CH\\parallel AE$（第 1 步已证），点 $G$ 和点 $E$ 都在直线 $AE$ 上",
            "$\\therefore S_{\\triangle CGH}=S_{\\triangle CEH}$（同底 $CH$ 等高的两个三角形面积相等，图中红色区域与绿色区域面积相等）",
            "$\\because H$ 是 $BE$ 的中点，$\\therefore S_{\\triangle CEH}=\\dfrac{1}{2}S_{\\triangle BCE}$（等底同高）",
            "设正方形边长为 $a$，则 $CE=\\dfrac{1}{2}a$，$BC=a$",
            "$S_{\\triangle BCE}=\\dfrac{1}{2}\\cdot CE\\cdot BC=\\dfrac{1}{2}\\cdot\\dfrac{1}{2}a\\cdot a=\\dfrac{1}{4}a^2=\\dfrac{1}{4}S_{\\text{正方形}ABCD}$",
            "$\\therefore S_{\\triangle CGH}=\\dfrac{1}{2}\\times\\dfrac{1}{4}S_{\\text{正方形}ABCD}=\\dfrac{1}{8}S_{\\text{正方形}ABCD}\\ne\\dfrac{3}{20}S_{\\text{正方形}ABCD}$",
            "结论③错误"
          ],
          "why": "利用第 1 步证出的 $CH\\parallel AE$，把 $\\triangle CGH$ 的顶点 $G$ 挪到点 $E$，面积立刻就能算出来。"
        },
        {
          "title": "判断结论④：$AG\\cdot MF=CD\\cdot AF$",
          "work": [
            "在 $\\triangle ADE$ 和 $\\triangle BAF$ 中，$AD=BA$，$\\angle ADE=\\angle BAF=90^\\circ$，$DE=AF=\\dfrac{1}{2}AD$",
            "$\\therefore\\triangle ADE\\cong\\triangle BAF$（SAS），$\\therefore\\angle DAE=\\angle ABF$（全等三角形的对应角相等）",
            "$\\because\\angle BAF=90^\\circ$，$\\therefore\\angle ABF+\\angle AFB=90^\\circ$",
            "$\\therefore\\angle DAE+\\angle AFB=90^\\circ$，即 $\\angle GAF+\\angle AFG=90^\\circ$",
            "$\\therefore\\angle AGF=180^\\circ-90^\\circ=90^\\circ$（三角形内角和定理，图中红色直角符号）",
            "在 $\\triangle AGF$（图中橙色区域）和 $\\triangle MDF$ 中，$\\angle AGF=\\angle MDF=90^\\circ$，$\\angle AFG=\\angle MFD$（对顶角相等）",
            "$\\therefore\\triangle AGF\\sim\\triangle MDF$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AG}{MD}=\\dfrac{AF}{MF}$（相似三角形的对应边成比例）",
            "$\\therefore AG\\cdot MF=MD\\cdot AF$（交叉相乘）",
            "$\\because MD=CD$（第 2 步已证），$\\therefore AG\\cdot MF=CD\\cdot AF$",
            "结论④正确",
            "因此，正确的序号是①④"
          ],
          "why": "把乘积等式 $AG\\cdot MF=CD\\cdot AF$ 写成比例 $\\dfrac{AG}{CD}=\\dfrac{AF}{MF}$，再用 $CD=MD$ 换成 $\\dfrac{AG}{MD}=\\dfrac{AF}{MF}$，就能看出要证 $\\triangle AGF\\sim\\triangle MDF$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "正确的序号是①④"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 272.45\"><polygon points=\"368.61,61.39 242.57,155.92 329.22,140.16\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"368.61,61.39 289.84,61.39 329.22,140.16\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"211.06,218.94 242.57,155.92 211.06,140.16\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"211.06,218.94 368.61,218.94 368.61,61.39 211.06,61.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.51\" y1=\"61.39\" x2=\"211.06\" y2=\"61.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.51\" y1=\"61.39\" x2=\"368.61\" y2=\"218.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"211.06\" y1=\"218.94\" x2=\"289.84\" y2=\"61.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"368.61\" y1=\"218.94\" x2=\"289.84\" y2=\"61.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.57\" y1=\"155.92\" x2=\"329.22\" y2=\"140.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"368.61\" y1=\"61.39\" x2=\"329.22\" y2=\"140.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"368.61\" y1=\"61.39\" x2=\"242.57\" y2=\"155.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"211.06\" y1=\"218.94\" x2=\"289.84\" y2=\"61.39\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"368.61\" y1=\"61.39\" x2=\"329.22\" y2=\"140.16\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"238.99,163.07 231.84,159.5 235.42,152.34\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"314\" y1=\"98.54\" x2=\"305.06\" y2=\"103.01\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"353.39\" y1=\"103.01\" x2=\"344.45\" y2=\"98.54\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"211.06\" cy=\"218.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"196.06\" y=\"232.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"368.61\" cy=\"218.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.61\" y=\"232.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"368.61\" cy=\"61.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.61\" y=\"56.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"211.06\" cy=\"61.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"206.06\" y=\"52.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"289.84\" cy=\"61.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"285.84\" y=\"52.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"211.06\" cy=\"140.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"196.06\" y=\"156.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"53.51\" cy=\"61.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.51\" y=\"56.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"242.57\" cy=\"155.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"227.5\" y=\"145.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"329.22\" cy=\"140.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"337.22\" y=\"146.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
          "caption": "利用平行线 $CH\\parallel AE$ 转移面积，以及 $\\triangle AGF\\sim\\triangle MDF$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "平行线段 $AE$ 和 $CH$（结论①）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle CEH$（面积为正方形的 $\\dfrac{1}{8}$）及绿色短刻度 $CH=EH$"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle CGH$（与绿色 $\\triangle CEH$ 同底等高、面积相等）及直角 $\\angle AGF=90^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle AGF$（与 $\\mathrm{Rt}\\triangle MDF$ 相似，结论④）"
            }
          ]
        }
      ],
      "pitfalls": [
        "在 $\\mathrm{Rt}\\triangle MDF$ 中看到 $DF=\\dfrac{1}{2}MD$，把直角边之比误当成直角边与斜边之比，误以为 $\\angle M=30^\\circ$，从而多选②。"
      ],
      "summary": "正方形中点综合题：先证出基本全等和十字架垂直 $AE\\perp BF$，再借助平行线做面积转化，把乘积等式改写成比例式找相似三角形。"
    },
    "16": {
      "answer": "$8-\\sqrt{2}$",
      "knowledge": [
        {
          "name": "零指数幂与负整数指数幂",
          "content": "任何不等于 $0$ 的数的 $0$ 次幂都等于 $1$，即 $a^0=1$（$a\\ne0$）；$a^{-p}=\\dfrac{1}{a^p}$（$a\\ne0$）。实数混合运算化简每一项时用。"
        },
        {
          "name": "特殊角的三角函数值与二次根式化简",
          "content": "$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$；化简 $\\sqrt{8}=\\sqrt{4\\times2}=2\\sqrt{2}$，再合并同类二次根式。"
        }
      ],
      "keys": [
        {
          "q": "$\\left(\\pi-3\\right)^0+\\left(\\frac{1}{2}\\right)^{-1}+|-5|+2\\sin 45^\\circ-\\sqrt{8}$",
          "m": "把零指数幂、负整数指数幂、绝对值、特殊角三角函数值、二次根式这五项分别化简，再合并同类项。",
          "at": [
            [
              1,
              "$(\\pi-3)^0=1$"
            ],
            [
              1,
              "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$"
            ],
            [
              1,
              "$|-5|=5$"
            ],
            [
              1,
              "$2\\sin 45^\\circ=2\\times\\dfrac{\\sqrt{2}}{2}=\\sqrt{2}$"
            ],
            [
              1,
              "$\\sqrt{8}=\\sqrt{4\\times2}=2\\sqrt{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算",
          "m": "逐项化简并算出最终最简结果。"
        }
      ],
      "idea": "先把算式里的五项分别化简成最简形式，再把有理数和同类二次根式分别合并。",
      "steps": [
        {
          "title": "逐项化简",
          "work": [
            "$(\\pi-3)^0=1$（$\\pi-3\\ne0$，非零数的 $0$ 次幂等于 $1$）",
            "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$（一个非零数的 $-1$ 次幂等于它的倒数）",
            "$|-5|=5$（负数的绝对值是它的相反数）",
            "$2\\sin 45^\\circ=2\\times\\dfrac{\\sqrt{2}}{2}=\\sqrt{2}$（$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$）",
            "$\\sqrt{8}=\\sqrt{4\\times2}=2\\sqrt{2}$"
          ],
          "why": "每一项运算法则不同，先分别算清楚再代入原式，不容易出符号错误。"
        },
        {
          "title": "代入原式合并",
          "work": [
            "原式 $=1+2+5+\\sqrt{2}-2\\sqrt{2}$",
            "$=8-\\sqrt{2}$（$1+2+5=8$，$\\sqrt{2}-2\\sqrt{2}=-\\sqrt{2}$）"
          ],
          "why": "有理数与有理数相加，同类二次根式合并系数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=8-\\sqrt{2}$"
      ],
      "pitfalls": [
        "把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 错算成 $-\\dfrac{1}{2}$ 或 $-2$。负指数幂是取倒数，不改变正负号。",
        "把 $\\sin 45^\\circ$ 错记成 $\\dfrac{1}{2}$，导致无法与 $-2\\sqrt{2}$ 合并。"
      ],
      "summary": "实数混合计算：先分别算出零次幂、负指数幂、绝对值、特殊角三角函数值和二次根式，再合并同类项。"
    },
    "17": {
      "answer": "$\\triangle ABE\\sim\\triangle ECF$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组对应边成比例，并且这两组边的夹角相等，那么这两个三角形相似。已知直角三角形两条直角边的具体长度时优先用。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边相等，四个角都是直角，所以 $AB=BC$ 且 $\\angle B=\\angle C=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$BE=3$，$EC=6$，$CF=2$",
          "m": "点 $E$ 在边 $BC$ 上，所以 $BC=BE+EC=9$，也就是 $AB=9$；两个三角形的两条直角边全都知道了。",
          "at": [
            [
              1,
              "$\\therefore BC=BE+EC=3+6=9$"
            ],
            [
              2,
              "$\\dfrac{AB}{EC}=\\dfrac{9}{6}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABE\\sim\\triangle ECF$",
          "m": "按顶点顺序对应：$AB$ 对 $EC$，$BE$ 对 $CF$，夹角 $\\angle B$ 对 $\\angle C$。"
        }
      ],
      "idea": "先由正方形求出 $AB=9$ 和 $\\angle B=\\angle C=90^\\circ$，再按对应边验证 $\\dfrac{AB}{EC}=\\dfrac{BE}{CF}$，用“两边成比例且夹角相等”证相似。",
      "steps": [
        {
          "title": "由正方形求出 $AB$ 和直角",
          "work": [
            "$\\because$ 点 $E$ 在边 $BC$ 上，$BE=3$，$EC=6$",
            "$\\therefore BC=BE+EC=3+6=9$",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AB=BC=9$，$\\angle B=\\angle C=90^\\circ$（正方形的四条边相等，四个角都是直角）"
          ],
          "why": "要先补全 $\\triangle ABE$ 的直角边 $AB$，并说明两个直角相等。"
        },
        {
          "title": "验证对应边成比例并证相似",
          "work": [
            "$\\dfrac{AB}{EC}=\\dfrac{9}{6}=\\dfrac{3}{2}$，$\\dfrac{BE}{CF}=\\dfrac{3}{2}$",
            "$\\therefore\\dfrac{AB}{EC}=\\dfrac{BE}{CF}$",
            "又 $\\because\\angle B=\\angle C=90^\\circ$",
            "$\\therefore\\triangle ABE\\sim\\triangle ECF$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "按 $\\triangle ABE$ 和 $\\triangle ECF$ 的字母顺序，前两位 $AB$ 对 $EC$，后两位 $BE$ 对 $CF$，夹角正是 $\\angle B$ 和 $\\angle C$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore\\triangle ABE\\sim\\triangle ECF$"
      ],
      "pitfalls": [
        "没有把 $BE$ 和 $EC$ 相加，误把 $AB$ 当成 $6$，导致边比算不相等。",
        "写比例时没有按对应边写，或者忘了写夹角 $\\angle B=\\angle C$，证明步骤就不完整。"
      ],
      "summary": "证两个直角三角形相似，已知四条直角边的长度时：先算出边比验证相等，再补充直角相等，用 SAS 相似判定。"
    },
    "18": {
      "answer": "（1）作图见图解，$A_1(-4,1)$，$B_1(-2,3)$，$C_1(-1,2)$；（2）作图见图解，$A_2(-8,-2)$，$B_2(-4,-6)$，$C_2(-2,-4)$，点 $B_2$ 的坐标为 $(-4,-6)$",
      "knowledge": [
        {
          "name": "关于 $y$ 轴对称的点的坐标规律",
          "content": "点 $(x,y)$ 关于 $y$ 轴对称的点是 $(-x,y)$，即横坐标互为相反数，纵坐标不变。在坐标系中画轴对称图形时用。"
        },
        {
          "name": "以原点为位似中心的坐标变化",
          "content": "以原点为位似中心，相似比为 $k$ 时：新图形与原图形在原点同侧，横、纵坐标都乘 $k$；在原点异侧，横、纵坐标都乘 $-k$。画位似图形、求对应点坐标时用。"
        }
      ],
      "keys": [
        {
          "q": "$A(4,1)$，$B(2,3)$，$C(1,2)$",
          "m": "三个顶点都在第一象限，分别按对称和位似规律算出新坐标再描点。",
          "at": [
            [
              1,
              "由 $A(4,1)$ 得 $A_1(-4,1)$"
            ],
            [
              2,
              "由 $A(4,1)$ 得 $A_2(4\\times(-2),\\ 1\\times(-2))$，即 $A_2(-8,-2)$"
            ]
          ]
        },
        {
          "q": "关于 $y$ 轴对称",
          "m": "横坐标变相反数，纵坐标不变。",
          "at": [
            [
              1,
              "关于 $y$ 轴对称时，横坐标变为相反数，纵坐标不变"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，在第三象限内",
          "m": "$\\triangle ABC$ 在第一象限，新图形在第三象限，位于原点异侧，坐标要乘负数。",
          "at": [
            [
              2,
              "新图形在第三象限，与第一象限的 $\\triangle ABC$ 在原点 $O$ 的异侧"
            ]
          ]
        },
        {
          "q": "相似比为 $2:1$",
          "m": "$\\triangle A_2B_2C_2$ 与 $\\triangle ABC$ 的相似比为 $2:1$，是放大为原来的 $2$ 倍，横、纵坐标都乘 $-2$。",
          "at": [
            [
              2,
              "横坐标和纵坐标都乘 $-2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出点 $B_2$ 的坐标",
          "m": "画完图后别漏写点 $B_2$ 的坐标。"
        }
      ],
      "idea": "第（1）问把三个顶点横坐标变号、纵坐标不变，描点连线；第（2）问因为新图形在第三象限且放大为 $2$ 倍，把三个顶点坐标都乘 $-2$，描点连线并写出 $B_2$ 的坐标。",
      "steps": [
        {
          "title": "（1）求对称点坐标并画 $\\triangle A_1B_1C_1$",
          "work": [
            "关于 $y$ 轴对称时，横坐标变为相反数，纵坐标不变",
            "由 $A(4,1)$ 得 $A_1(-4,1)$",
            "由 $B(2,3)$ 得 $B_1(-2,3)$",
            "由 $C(1,2)$ 得 $C_1(-1,2)$",
            "在坐标系中依次描出点 $A_1$、$B_1$、$C_1$，顺次连接，得到 $\\triangle A_1B_1C_1$（图中蓝色三角形）"
          ],
          "why": "先算出三个对应顶点的准确坐标再在网格里描点，画出的图形既快又准。"
        },
        {
          "title": "（2）求位似对应点坐标，画 $\\triangle A_2B_2C_2$ 并写 $B_2$",
          "work": [
            "$\\because$ 位似中心是原点 $O$，相似比为 $2:1$，且新图形在第三象限，与第一象限的 $\\triangle ABC$ 在原点 $O$ 的异侧",
            "$\\therefore$ 横坐标和纵坐标都乘 $-2$",
            "由 $A(4,1)$ 得 $A_2(4\\times(-2),\\ 1\\times(-2))$，即 $A_2(-8,-2)$",
            "由 $B(2,3)$ 得 $B_2(2\\times(-2),\\ 3\\times(-2))$，即 $B_2(-4,-6)$",
            "由 $C(1,2)$ 得 $C_2(1\\times(-2),\\ 2\\times(-2))$，即 $C_2(-2,-4)$",
            "在坐标系中描出点 $A_2$、$B_2$、$C_2$，顺次连接，得到 $\\triangle A_2B_2C_2$（图中红色三角形）",
            "点 $B_2$ 的坐标为 $(-4,-6)$"
          ],
          "why": "对应点与原点的连线（图中绿色虚线）都经过原点 $O$，且到原点距离是原来的 $2$ 倍、方向相反，所以坐标乘 $-2$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "点 $B_2$ 的坐标为 $(-4,-6)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 366.67\"><polygon points=\"146,140.67 199.33,87.33 226,114\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"39.33,220.67 146,327.33 199.33,274\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"39.33\" y1=\"327.33\" x2=\"39.33\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"327.33\" x2=\"66\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"92.67\" y1=\"327.33\" x2=\"92.67\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.33\" y1=\"327.33\" x2=\"119.33\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"146\" y1=\"327.33\" x2=\"146\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"172.67\" y1=\"327.33\" x2=\"172.67\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"199.33\" y1=\"327.33\" x2=\"199.33\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226\" y1=\"327.33\" x2=\"226\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.67\" y1=\"327.33\" x2=\"252.67\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.33\" y1=\"327.33\" x2=\"279.33\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306\" y1=\"327.33\" x2=\"306\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"332.67\" y1=\"327.33\" x2=\"332.67\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"359.33\" y1=\"327.33\" x2=\"359.33\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"386\" y1=\"327.33\" x2=\"386\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"327.33\" x2=\"386\" y2=\"327.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"300.67\" x2=\"386\" y2=\"300.67\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"274\" x2=\"386\" y2=\"274\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"247.33\" x2=\"386\" y2=\"247.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"220.67\" x2=\"386\" y2=\"220.67\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"194\" x2=\"386\" y2=\"194\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"167.33\" x2=\"386\" y2=\"167.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"140.67\" x2=\"386\" y2=\"140.67\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"114\" x2=\"386\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"87.33\" x2=\"386\" y2=\"87.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"60.67\" x2=\"386\" y2=\"60.67\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"39.33\" y1=\"34\" x2=\"386\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"18\" y1=\"167.33\" x2=\"402\" y2=\"167.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"252.67\" y1=\"348.67\" x2=\"252.67\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M402,167.33 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M252.67,18 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"39.33\" y1=\"164.33\" x2=\"39.33\" y2=\"170.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"92.67\" y1=\"164.33\" x2=\"92.67\" y2=\"170.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"164.33\" x2=\"146\" y2=\"170.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"306\" y1=\"164.33\" x2=\"306\" y2=\"170.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"359.33\" y1=\"164.33\" x2=\"359.33\" y2=\"170.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"199.33\" y1=\"164.33\" x2=\"199.33\" y2=\"170.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"249.67\" y1=\"114\" x2=\"255.67\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"249.67\" y1=\"60.67\" x2=\"255.67\" y2=\"60.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"249.67\" y1=\"327.33\" x2=\"255.67\" y2=\"327.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"249.67\" y1=\"274.00\" x2=\"255.67\" y2=\"274.00\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"249.67\" y1=\"220.67\" x2=\"255.67\" y2=\"220.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"359.33\" y1=\"140.67\" x2=\"39.33\" y2=\"220.67\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306\" y1=\"87.33\" x2=\"146\" y2=\"327.33\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.33\" y1=\"114\" x2=\"199.33\" y2=\"274\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"359.33,140.67 306,87.33 279.33,114\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"146,140.67 199.33,87.33 226,114\" stroke=\"#2563eb\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"39.33,220.67 146,327.33 199.33,274\" stroke=\"#e11d48\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"398\" y=\"185.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"260.67\" y=\"24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"35.33\" y=\"183.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-8</text><text x=\"88.67\" y=\"183.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text><text x=\"142\" y=\"183.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"302\" y=\"183.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"355.33\" y=\"183.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"192.33\" y=\"160.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"234.67\" y=\"118\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"234.67\" y=\"64.67\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"259.67\" y=\"331.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text><text x=\"259.67\" y=\"278.00\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"259.67\" y=\"224.67\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"258.67\" y=\"183.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"359.33\" cy=\"140.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"365.33\" y=\"144.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"306\" cy=\"87.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311\" y=\"80.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"279.33\" cy=\"114\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"268.33\" y=\"106\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"146\" cy=\"140.67\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"124\" y=\"144.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"199.33\" cy=\"87.33\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"181.33\" y=\"79.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"226\" cy=\"114\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"214\" y=\"131\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"39.33\" cy=\"220.67\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"33.33\" y=\"211.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"146\" cy=\"327.33\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"153\" y=\"332.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"199.33\" cy=\"274\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"206.33\" y=\"278\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "对称后的 $\\triangle A_1B_1C_1$ 和第三象限内位似放大后的 $\\triangle A_2B_2C_2$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "第（1）问关于 $y$ 轴对称得到的 $\\triangle A_1B_1C_1$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第（2）问在第三象限位似放大得到的 $\\triangle A_2B_2C_2$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "对应顶点连线，均经过位似中心原点 $O$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问把关于 $y$ 轴对称记成“纵坐标变号”，会错画到第四象限。",
        "第（2）问漏看“在第三象限内”，把坐标乘 $2$，会把位似图形错画在第一象限。"
      ],
      "summary": "网格坐标系作图：关于 $y$ 轴对称变横坐标符号；以原点为位似中心，同侧乘 $k$、异侧乘 $-k$，先算坐标再描点连线。"
    },
    "19": {
      "answer": "（1）$2$；（2）$6$",
      "knowledge": [
        {
          "name": "平行线构造相似三角形",
          "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。图形中出现平行四边形的对边平行时用。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似，对应边的比是 $m:n$ 时，面积的比是 $m^2:n^2$。由一个小三角形的面积求大三角形或另一个小三角形面积时用。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $BFED$ 是平行四边形",
          "m": "平行四边形对边平行且相等，得到 $DE\\parallel BC$、$EF\\parallel AB$、$BF=DE$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $BFED$ 是平行四边形"
            ],
            [
              2,
              "$\\because$ 四边形 $BFED$ 是平行四边形，$\\therefore EF\\parallel AB$，$BF=DE$"
            ]
          ]
        },
        {
          "q": "$\\frac{DE}{BC}=\\frac{1}{4}$",
          "m": "$\\triangle ADE$ 与 $\\triangle ABC$ 的相似比是 $\\dfrac{1}{4}$；又由 $BF=DE$ 得 $\\dfrac{FC}{BC}=\\dfrac{3}{4}$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AD}{AB}=\\dfrac{DE}{BC}=\\dfrac{1}{4}$"
            ],
            [
              2,
              "$\\therefore\\dfrac{FC}{BC}=1-\\dfrac{DE}{BC}=1-\\dfrac{1}{4}=\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "q": "$AB=8$",
          "m": "代入比例式直接算出 $AD$。",
          "at": [
            [
              1,
              "$\\dfrac{AD}{8}=\\dfrac{1}{4}$"
            ]
          ]
        },
        {
          "q": "$\\triangle ADE$ 的面积为 $1$",
          "m": "先由面积比算出 $\\triangle ABC$ 的面积，再算 $\\triangle EFC$ 的面积，相减得平行四边形面积。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle ADE}=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求平行四边形 $BFED$ 的面积",
          "m": "用整个 $\\triangle ABC$ 的面积减去上方 $\\triangle ADE$ 和右下 $\\triangle EFC$ 的面积。"
        }
      ],
      "idea": "第（1）问由 $DE\\parallel BC$ 证 $\\triangle ADE\\sim\\triangle ABC$，列比例式求 $AD$。第（2）问分别求出 $\\triangle ABC$ 和 $\\triangle EFC$ 的面积，再用总面积减去两个小三角形的面积。",
      "steps": [
        {
          "title": "（1）证 $\\triangle ADE\\sim\\triangle ABC$，求 $AD$",
          "work": [
            "$\\because$ 四边形 $BFED$ 是平行四边形",
            "$\\therefore DE\\parallel BF$（平行四边形的对边平行），即 $DE\\parallel BC$",
            "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{DE}{BC}=\\dfrac{1}{4}$（相似三角形的对应边成比例）",
            "$\\dfrac{AD}{8}=\\dfrac{1}{4}$（代入 $AB=8$）",
            "$AD=2$（两边都乘 $8$）"
          ],
          "why": "平行四边形的一组对边平行正好给出 $DE\\parallel BC$，立刻得到相似三角形。"
        },
        {
          "title": "（2）分别求 $S_{\\triangle ABC}$ 和 $S_{\\triangle EFC}$，再作差",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ABC$，相似比 $\\dfrac{DE}{BC}=\\dfrac{1}{4}$",
            "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{1}{4}\\right)^2=\\dfrac{1}{16}$（相似三角形面积的比等于相似比的平方）",
            "$\\because S_{\\triangle ADE}=1$，$\\therefore S_{\\triangle ABC}=16$",
            "$\\because$ 四边形 $BFED$ 是平行四边形，$\\therefore EF\\parallel AB$，$BF=DE$（平行四边形的对边平行且相等）",
            "$\\therefore FC=BC-BF=BC-DE$",
            "$\\therefore\\dfrac{FC}{BC}=1-\\dfrac{DE}{BC}=1-\\dfrac{1}{4}=\\dfrac{3}{4}$",
            "$\\because EF\\parallel AB$，$\\therefore\\angle FEC=\\angle A$，$\\angle EFC=\\angle B$（两直线平行，同位角相等）",
            "$\\therefore\\triangle EFC\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{S_{\\triangle EFC}}{S_{\\triangle ABC}}=\\left(\\dfrac{FC}{BC}\\right)^2=\\left(\\dfrac{3}{4}\\right)^2=\\dfrac{9}{16}$（相似三角形面积的比等于相似比的平方）",
            "$\\therefore S_{\\triangle EFC}=16\\times\\dfrac{9}{16}=9$",
            "$\\therefore S_{\\text{平行四边形}BFED}=S_{\\triangle ABC}-S_{\\triangle ADE}-S_{\\triangle EFC}=16-1-9=6$"
          ],
          "why": "平行四边形的底和高都不知道，但整个大三角形被分成了两个相似小三角形和一个平行四边形，用总面积减两个小三角形最简单。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore S_{\\text{平行四边形}BFED}=S_{\\triangle ABC}-S_{\\triangle ADE}-S_{\\triangle EFC}=16-1-9=6$"
      ],
      "check": "用底和高验一遍：设 $\\triangle ADE$ 的底 $DE=1$、高 $h_1=2$（面积为 $1$），则大三角形底 $BC=4$、总高 $H=8$，平行四边形的底 $DE=1$、高 $h_2=H-h_1=8-2=6$，所以平行四边形面积 $=1\\times6=6$，正确。",
      "pitfalls": [
        "第（2）问忘了把相似比平方，错把 $S_{\\triangle ABC}$ 算成 $1\\times4=4$。",
        "把 $\\dfrac{FC}{BC}$ 错当成 $\\dfrac{1}{4}$。$BF=DE=\\dfrac{1}{4}BC$，所以剩下的 $FC$ 占 $\\dfrac{3}{4}BC$。"
      ],
      "summary": "三角形内嵌平行四边形求面积：两个小三角形都与大三角形相似，用相似比的平方算出大三角形和另一个小三角形的面积，再相减。"
    },
    "20": {
      "answer": "（1）$56\\text{ m}$；（2）$400\\text{ m}$",
      "knowledge": [
        {
          "name": "坡角与锐角三角函数",
          "content": "坡面与水平面的夹角叫做坡角。作铅垂线构成直角三角形后，上升的垂直高度等于坡面长度乘坡角的正弦，即 $h=l\\cdot\\sin\\alpha$。"
        },
        {
          "name": "矩形的对边相等",
          "content": "有三个角是直角的四边形是矩形，矩形的对边相等。分段登山时，作水平线和铅垂线构造矩形，把第一段上升的高度平移到总高度 $CD$ 上。"
        }
      ],
      "keys": [
        {
          "q": "先步行 $200\\text{m}$ 到达 $B$ 处",
          "m": "斜坡 $AB=200\\text{m}$，是 $\\mathrm{Rt}\\triangle ABE$ 的斜边。",
          "at": [
            [
              1,
              "$AB=200$"
            ]
          ]
        },
        {
          "q": "坡角 $\\alpha=16^\\circ$",
          "m": "在 $\\mathrm{Rt}\\triangle ABE$ 中 $\\angle BAE=16^\\circ$，求对边 $BE$ 用 $\\sin 16^\\circ$。",
          "at": [
            [
              1,
              "$\\angle BAE=16^\\circ$"
            ]
          ]
        },
        {
          "q": "夹角 $\\beta=37^\\circ$",
          "m": "作水平线 $BF\\perp CD$ 后，$\\angle CBF=37^\\circ$，已知对边 $CF$ 求斜边 $BC$ 用 $\\sin 37^\\circ$。",
          "at": [
            [
              2,
              "$\\angle CBF=37^\\circ$"
            ]
          ]
        },
        {
          "q": "山的高度 $CD=296\\text{m}$",
          "m": "减去第一段上升的高度 $DF=BE$，剩下 $CF$ 就是缆车上升的垂直高度。",
          "at": [
            [
              2,
              "$\\therefore CF=CD-DF=296-56=240$"
            ]
          ]
        },
        {
          "q": "结果取整数",
          "m": "两问的结果都要注意按要求取整数。",
          "at": [
            [
              1,
              "答：小明一家步行上升的垂直高度约为 $56\\text{m}$"
            ],
            [
              2,
              "答：缆车的行驶路线 $BC$ 的长约为 $400\\text{m}$"
            ]
          ]
        }
      ],
      "idea": "过点 $B$ 分别向 $AD$ 和 $CD$ 作垂线 $BE$、$BF$，把折线拆成两个直角三角形和一个矩形。先在 $\\mathrm{Rt}\\triangle ABE$ 里求 $BE$，再用 $CD-BE$ 得 $CF$，最后在 $\\mathrm{Rt}\\triangle BCF$ 里求 $BC$。",
      "steps": [
        {
          "title": "（1）作垂线 $BE$，求步行上升的垂直高度",
          "work": [
            "过点 $B$ 作 $BE\\perp AD$ 于点 $E$（图中红色虚线）",
            "在 $\\mathrm{Rt}\\triangle ABE$（图中橙色区域）中，$\\angle AEB=90^\\circ$，$AB=200$，$\\angle BAE=16^\\circ$",
            "$\\because\\sin\\angle BAE=\\dfrac{BE}{AB}$（锐角正弦的定义）",
            "$\\therefore BE=AB\\cdot\\sin 16^\\circ\\approx200\\times0.28=56$（$\\text{m}$）",
            "答：小明一家步行上升的垂直高度约为 $56\\text{m}$"
          ],
          "why": "步行上升的垂直高度就是点 $B$ 到水平地面 $AD$ 的垂线段 $BE$，在 $\\mathrm{Rt}\\triangle ABE$ 里用斜边乘正弦即可。"
        },
        {
          "title": "（2）作垂线 $BF$，求 $CF$ 和缆车路线 $BC$",
          "work": [
            "过点 $B$ 作 $BF\\perp CD$ 于点 $F$（图中蓝色虚线）",
            "$\\because BE\\perp AD$，$CD\\perp AD$，$BF\\perp CD$",
            "$\\therefore\\angle BED=\\angle EDF=\\angle BFD=90^\\circ$（垂直的定义）",
            "$\\therefore$ 四边形 $BEDF$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore DF=BE=56$（$\\text{m}$）（矩形的对边相等）",
            "$\\therefore CF=CD-DF=296-56=240$（$\\text{m}$）",
            "$\\because$ 四边形 $BEDF$ 是矩形，$\\therefore BF\\parallel ED$（矩形的对边平行），即 $BF$ 是水平线，$\\therefore\\angle CBF=37^\\circ$",
            "在 $\\mathrm{Rt}\\triangle BCF$（图中蓝色区域）中，$\\angle BFC=90^\\circ$，$CF=240$，$\\angle CBF=37^\\circ$",
            "$\\because\\sin\\angle CBF=\\dfrac{CF}{BC}$（锐角正弦的定义）",
            "$\\therefore BC=\\dfrac{CF}{\\sin 37^\\circ}\\approx\\dfrac{240}{0.60}=400$（$\\text{m}$）",
            "答：缆车的行驶路线 $BC$ 的长约为 $400\\text{m}$"
          ],
          "why": "用矩形把第（1）问求出的 $BE$ 移到山高 $CD$ 上，求出缆车段的高度差 $CF$，再除以 $\\sin 37^\\circ$ 得到斜边 $BC$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore BC=\\dfrac{CF}{\\sin 37^\\circ}\\approx\\dfrac{240}{0.60}=400$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 280.52\"><polygon points=\"46.26,228.19 162.7,228.19 162.7,194.23\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"162.7,194.23 356.76,194.23 356.76,48.68\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polyline points=\"46.26,228.19 162.7,194.23 356.76,48.68 356.76,228.19 46.26,228.19\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"162.7\" y1=\"194.23\" x2=\"162.7\" y2=\"228.19\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"162.7\" y1=\"194.23\" x2=\"356.76\" y2=\"194.23\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"347.76,228.19 347.76,219.19 356.76,219.19\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"154.7,228.19 154.7,220.19 162.7,220.19\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"348.76,194.23 348.76,186.23 356.76,186.23\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M75.06,219.79 A30,30 0 0,1 76.26,228.19\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M183.5,178.63 A26,26 0 0,1 188.7,194.23\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"85.68\" y=\"223.34\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">16°</text><text x=\"197.87\" y=\"184.53\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">37°</text><text x=\"74.48\" y=\"202.21\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">200 m</text><text x=\"363.76\" y=\"142.44\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">296 m</text><circle cx=\"46.26\" cy=\"228.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.26\" y=\"242.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"162.7\" cy=\"194.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150.7\" y=\"185.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"356.76\" cy=\"48.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"362.76\" y=\"44.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"356.76\" cy=\"228.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"362.76\" y=\"242.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"162.7\" cy=\"228.19\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"157.7\" y=\"244.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"356.76\" cy=\"194.23\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"363.76\" y=\"198.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text></svg>",
          "caption": "过点 $B$ 作垂线 $BE$、$BF$，构造两个直角三角形和矩形 $BEDF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $BE$（步行上升的垂直高度）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle ABE$（用于求 $BE$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "水平垂线 $BF$ 及蓝色阴影 $\\mathrm{Rt}\\triangle BCF$（用于求缆车长度 $BC$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问直接用山总高 $296$ 除以 $\\sin 37^\\circ$，忘了先减去步行已经上升的 $56\\text{m}$。",
        "把 $\\sin 37^\\circ=\\dfrac{CF}{BC}$ 变形错写成 $BC=CF\\cdot\\sin 37^\\circ$。求斜边时要用对边除以正弦。"
      ],
      "summary": "折线坡道测高问题：在拐点处分别作水平线和铅垂线，把图形分成两个直角三角形和一个矩形，逐段求解。",
      "stemIssue": "题干参考数据中 $\\cos 37^\\circ$ 印为 $0.830$，实际 $\\cos 37^\\circ\\approx0.80$；本题两问只用到 $\\sin 16^\\circ$ 和 $\\sin 37^\\circ$，不影响解题和结果。"
    },
    "21": {
      "answer": "（1）$m=-12$，直线的表达式为 $y=x+8$；（2）$-6<x<-2$；（3）$16$",
      "knowledge": [
        {
          "name": "待定系数法求一次函数和反比例函数表达式",
          "content": "点在函数图象上，把点的坐标代入表达式就成立。反比例函数 $y=\\dfrac{m}{x}$ 只需要代入一个点求出 $m$；一次函数 $y=kx+b$ 需要代入两个点列方程组求 $k$ 和 $b$。"
        },
        {
          "name": "用函数图象解不等式",
          "content": "不等式 $kx+b>\\dfrac{m}{x}$ 的解集，就是图象中直线位于双曲线上方那一段对应的自变量 $x$ 的取值范围。以交点的横坐标为分界点。"
        },
        {
          "name": "割补法求坐标系中的三角形面积",
          "content": "三角形的三条边都不在坐标轴上时，利用直线与坐标轴的交点把三角形拆成两个共底边（在坐标轴上）的三角形作差或作和。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{m}{x}(x<0)$",
          "m": "双曲线只画了 $x<0$ 这一支，第（2）问写解集时也只在 $x<0$ 的范围内看。",
          "at": [
            [
              1,
              "把点 $A(-2,6)$ 代入 $y=\\dfrac{m}{x}$"
            ],
            [
              2,
              "在 $x<0$ 的范围内"
            ]
          ]
        },
        {
          "q": "$A(-2,6)$，$B(-6,a)$",
          "m": "点 $A$ 横纵坐标都知道，先用点 $A$ 求 $m$，再反过来求点 $B$ 的纵坐标 $a$。",
          "at": [
            [
              1,
              "把点 $A(-2,6)$ 代入 $y=\\dfrac{m}{x}$"
            ],
            [
              1,
              "把点 $B(-6,a)$ 代入 $y=-\\dfrac{12}{x}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不等式 $kx+b>\\frac{m}{x}$ 的解集",
          "m": "找直线在双曲线上方时 $x$ 的范围。"
        },
        {
          "goal": true,
          "q": "$\\triangle ABO$ 的面积",
          "m": "求出直线与 $x$ 轴的交点 $D$，用 $S_{\\triangle AOD}-S_{\\triangle BOD}$ 计算。"
        }
      ],
      "idea": "第（1）问先代入点 $A$ 求 $m$，再求点 $B$ 坐标，用 $A$、$B$ 两点求直线表达式。第（2）问以两交点横坐标 $-6$ 和 $-2$ 为界读图。第（3）问求直线与 $x$ 轴的交点 $D$，作差求面积。",
      "steps": [
        {
          "title": "（1）求 $m$、点 $B$ 坐标和直线表达式",
          "work": [
            "把点 $A(-2,6)$ 代入 $y=\\dfrac{m}{x}$，得 $6=\\dfrac{m}{-2}$",
            "$\\therefore m=-12$（两边都乘 $-2$），双曲线为 $y=-\\dfrac{12}{x}$（$x<0$）",
            "把点 $B(-6,a)$ 代入 $y=-\\dfrac{12}{x}$，得 $a=-\\dfrac{12}{-6}=2$",
            "$\\therefore B(-6,2)$",
            "把 $A(-2,6)$ 和 $B(-6,2)$ 代入 $y=kx+b$，得 $-2k+b=6$ 且 $-6k+b=2$",
            "两式相减，得 $(-2k+b)-(-6k+b)=6-2$，即 $4k=4$",
            "$k=1$（两边都除以 $4$）",
            "把 $k=1$ 代入 $-2k+b=6$，得 $-2+b=6$，$b=8$",
            "$\\therefore$ 直线的表达式为 $y=x+8$"
          ],
          "why": "点 $A$ 坐标完整，先用点 $A$ 确定反比例函数，就能把点 $B$ 补完整，再用两点定直线。"
        },
        {
          "title": "（2）看图象写不等式的解集",
          "work": [
            "在 $x<0$ 的范围内，直线 $y=x+8$ 与双曲线 $y=-\\dfrac{12}{x}$ 交于点 $B(-6,2)$ 和点 $A(-2,6)$",
            "过点 $A$、$B$ 向 $x$ 轴作垂线（图中红色虚线），把 $x<0$ 分成三段",
            "在 $-6<x<-2$（图中蓝色加粗段）内，直线位于双曲线的上方，即 $kx+b>\\dfrac{m}{x}$",
            "$\\therefore$ 不等式 $kx+b>\\dfrac{m}{x}$ 的解集为 $-6<x<-2$"
          ],
          "why": "谁的函数值大，谁的图象就在上方。两交点的横坐标 $-6$ 和 $-2$ 就是分界线。"
        },
        {
          "title": "（3）利用直线与 $x$ 轴的交点求 $S_{\\triangle ABO}$",
          "work": [
            "设直线 $y=x+8$ 与 $x$ 轴交于点 $D$（图中绿色点）",
            "令 $y=0$，得 $x+8=0$，$x=-8$，$\\therefore D(-8,0)$，$OD=8$",
            "$S_{\\triangle AOD}=\\dfrac{1}{2}\\times OD\\times y_A=\\dfrac{1}{2}\\times8\\times6=24$（以 $OD$ 为底，点 $A$ 到 $x$ 轴的距离 $6$ 为高）",
            "$S_{\\triangle BOD}=\\dfrac{1}{2}\\times OD\\times y_B=\\dfrac{1}{2}\\times8\\times2=8$（以 $OD$ 为底，点 $B$ 到 $x$ 轴的距离 $2$ 为高）",
            "$\\therefore S_{\\triangle ABO}=S_{\\triangle AOD}-S_{\\triangle BOD}=24-8=16$"
          ],
          "why": "$\\triangle ABO$（图中橙色区域）三条边都不在坐标轴上，把 $OD$ 当作公共底边，两个三角形的高直接就是点 $A$ 和点 $B$ 的纵坐标。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore S_{\\triangle ABO}=S_{\\triangle AOD}-S_{\\triangle BOD}=24-8=16$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 371\"><polygon points=\"274,121 154,241 334,301\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"22\" y1=\"301\" x2=\"388\" y2=\"301\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"334\" y1=\"349\" x2=\"334\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,301 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M334,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"58,261.87 59.47,261.66 60.94,261.45 62.42,261.23 63.89,261.02 65.36,260.8 66.83,260.58 68.3,260.35 69.78,260.13 71.25,259.9 72.72,259.67 74.19,259.43 75.66,259.19 77.13,258.95 78.61,258.71 80.08,258.47 81.55,258.22 83.02,257.97 84.49,257.71 85.97,257.46 87.44,257.2 88.91,256.93 90.38,256.67 91.85,256.4 93.33,256.13 94.8,255.85 96.27,255.57 97.74,255.29 99.21,255 100.68,254.71 102.16,254.42 103.63,254.12 105.1,253.82 106.57,253.51 108.04,253.2 109.52,252.89 110.99,252.57 112.46,252.25 113.93,251.92 115.4,251.59 116.88,251.26 118.35,250.92 119.82,250.58 121.29,250.23 122.76,249.87 124.23,249.51 125.71,249.15 127.18,248.78 128.65,248.41 130.12,248.03 131.59,247.64 133.07,247.25 134.54,246.85 136.01,246.45 137.48,246.04 138.95,245.63 140.43,245.21 141.9,244.78 143.37,244.35 144.84,243.91 146.31,243.46 147.78,243 149.26,242.54 150.73,242.07 152.2,241.59 153.67,241.11 155.14,240.62 156.62,240.12 158.09,239.61 159.56,239.09 161.03,238.56 162.5,238.03 163.97,237.48 165.45,236.93 166.92,236.36 168.39,235.79 169.86,235.2 171.33,234.61 172.81,234 174.28,233.38 175.75,232.75 177.22,232.11 178.69,231.46 180.17,230.79 181.64,230.12 183.11,229.42 184.58,228.72 186.05,228 187.53,227.27 189,226.52 190.47,225.76 191.94,224.98 193.41,224.18 194.88,223.37 196.36,222.54 197.83,221.69 199.3,220.82 200.77,219.94 202.24,219.03 203.72,218.1 205.19,217.16 206.66,216.19 208.13,215.2 209.6,214.18 211.08,213.14 212.55,212.08 214.02,210.99 215.49,209.87 216.96,208.72 218.43,207.55 219.91,206.34 221.38,205.1 222.85,203.83 224.32,202.53 225.79,201.19 227.27,199.81 228.74,198.4 230.21,196.94 231.68,195.45 233.15,193.91 234.63,192.32 236.1,190.69 237.57,189 239.04,187.27 240.51,185.48 241.98,183.63 243.46,181.72 244.93,179.75 246.4,177.71 247.87,175.61 249.34,173.43 250.82,171.17 252.29,168.83 253.76,166.4 255.23,163.89 256.7,161.28 258.17,158.57 259.65,155.75 261.12,152.81 262.59,149.76 264.06,146.58 265.53,143.26 267.01,139.79 268.48,136.17 269.95,132.38 271.42,128.42 272.89,124.26 274.37,119.9 275.84,115.31 277.31,110.49 278.78,105.41 280.25,100.06 281.73,94.4 283.2,88.41 284.67,82.07 286.14,75.34 287.61,68.18 289.08,60.55 290.56,52.4 292.03,43.68 293.5,34.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.2\" y1=\"329.8\" x2=\"358\" y2=\"37\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"334\" y1=\"301\" x2=\"274\" y2=\"121\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"334\" y1=\"301\" x2=\"154\" y2=\"241\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"274\" y1=\"121\" x2=\"274\" y2=\"301\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154\" y1=\"241\" x2=\"154\" y2=\"301\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154\" y1=\"301\" x2=\"274\" y2=\"301\" stroke=\"#2563eb\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154\" y1=\"298\" x2=\"154\" y2=\"304\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"274\" y1=\"298\" x2=\"274\" y2=\"304\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><text x=\"384\" y=\"319\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"342\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"320\" y=\"317\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"274\" cy=\"121\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"218\" y=\"111\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">A(-2, 6)</text><circle cx=\"154\" cy=\"241\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"110\" y=\"229\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">B(-6, 2)</text><circle cx=\"94\" cy=\"301\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"42\" y=\"291\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">D(-8, 0)</text><text x=\"150\" y=\"317\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">−6</text><text x=\"270\" y=\"317\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">−2</text></svg>",
          "caption": "直线与双曲线的交点分界及用 $OD$ 作底求 $\\triangle ABO$ 的面积",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "过 $A$、$B$ 向 $x$ 轴所作垂线（既作不等式分界，又作三角形的高）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "第（2）问不等式的解集范围 $-6<x<-2$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "第（3）问要求面积的 $\\triangle ABO$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "直线与 $x$ 轴的交点 $D(-8,0)$"
            }
          ]
        }
      ],
      "check": "换用直线与 $y$ 轴的交点 $C(0,8)$ 验算：$OC=8$，$S_{\\triangle ABO}=S_{\\triangle BOC}-S_{\\triangle AOC}=\\dfrac{1}{2}\\times8\\times6-\\dfrac{1}{2}\\times8\\times2=24-8=16$，结果相同。",
      "pitfalls": [
        "第（2）问把分界点写成纵坐标 $2<x<6$。解集写的是自变量 $x$ 的范围，要看交点的横坐标 $-6$ 和 $-2$。",
        "第（3）问误把 $S_{\\triangle ABO}$ 算成 $S_{\\triangle AOD}+S_{\\triangle BOD}=32$。点 $A$ 和点 $B$ 在 $x$ 轴同侧，点 $B$ 在线段 $AD$ 上，应该相减。"
      ],
      "summary": "一次函数与反比例函数综合题：先求交点定表达式，看交点横坐标写不等式解集，借坐标轴交点作差求三角形面积。"
    },
    "22": {
      "answer": "（1）$a=2$，$b=1.5$；（2）① 作图见图解；② 不断减小；（3）$x\\ge2$ 或 $x=0$",
      "knowledge": [
        {
          "name": "描点法画函数图象",
          "content": "按列表、描点、连线三个步骤画图，连线时要用平滑的曲线顺次连接各点，并注意自变量的取值范围（如 $x\\ge0$ 要从 $x=0$ 的端点画起）。"
        },
        {
          "name": "用两个函数的图象解不等式",
          "content": "不等式 $\\dfrac{12}{x+2}\\ge-\\dfrac{3}{2}x+6$ 的解集，就是 $y=\\dfrac{12}{x+2}$ 的图象在直线 $y=-\\dfrac{3}{2}x+6$ 上方或与直线重合时，自变量 $x$ 的取值范围。带等号的不等式千万不能漏掉孤立的交点。"
        }
      ],
      "keys": [
        {
          "q": "固定电压为 $12\\text{V}$",
          "m": "公式里的 $U=12$。",
          "at": [
            [
              1,
              "由 $U=12$，$R_L=2$，得 $I=\\dfrac{12}{R+2}$"
            ]
          ]
        },
        {
          "q": "灯丝的阻值 $R_L=2\\Omega$",
          "m": "公式里的 $R_L=2$，所以 $I=\\dfrac{12}{R+2}$。",
          "at": [
            [
              1,
              "由 $U=12$，$R_L=2$，得 $I=\\dfrac{12}{R+2}$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{12}{x+2}(x\\ge 0)$",
          "m": "自变量从 $x=0$ 开始，端点是 $(0,6)$，画图时左端到 $(0,6)$ 停止。",
          "at": [
            [
              2,
              "当 $x=0$ 时，$y=\\dfrac{12}{0+2}=6$"
            ]
          ]
        },
        {
          "q": "当 $x\\ge 0$ 时，$\\frac{12}{x+2}\\ge -\\frac{3}{2}x+6$",
          "m": "不等号带等号，而且前提是 $x\\ge0$；两个图象在 $x=0$ 处正好相交，所以 $x=0$ 也满足不等式。",
          "at": [
            [
              3,
              "两图象在 $x\\ge0$ 时的两个交点为 $(0,6)$ 和 $(2,3)$"
            ]
          ]
        }
      ],
      "idea": "第（1）问代入公式算出 $a$、$b$；第（2）问补上端点 $(0,6)$ 后描点连成平滑曲线并读出单调趋势；第（3）问在同一坐标系画出直线 $y=-\\dfrac{3}{2}x+6$，找出两个交点 $(0,6)$ 和 $(2,3)$，写出曲线不在直线下方对应的 $x$ 范围。",
      "steps": [
        {
          "title": "（1）代入公式求 $a$ 和 $b$",
          "work": [
            "由 $U=12$，$R_L=2$，得 $I=\\dfrac{12}{R+2}$",
            "当 $R=a$ 时，$I=3$，代入得 $\\dfrac{12}{a+2}=3$",
            "$3(a+2)=12$（两边都乘 $a+2$）",
            "$a+2=4$（两边都除以 $3$），得 $a=2$",
            "当 $R=6$ 时，$b=\\dfrac{12}{6+2}=\\dfrac{12}{8}=1.5$"
          ],
          "why": "先由物理背景写出具体的式子 $I=\\dfrac{12}{R+2}$，再分别把表格里的数据代进去。"
        },
        {
          "title": "（2）画函数图象并写出变化趋势",
          "work": [
            "① 当 $x=0$ 时，$y=\\dfrac{12}{0+2}=6$，得端点 $(0,6)$",
            "在坐标系中依次描出 $(0,6)$、$(1,4)$、$(2,3)$、$(3,2.4)$、$(4,2)$、$(6,1.5)$ 等点，用平滑曲线顺次连接（图中曲线 $y=\\dfrac{12}{x+2}$）",
            "② 观察表格和图象，在 $x\\ge0$ 时，随着自变量 $x$ 的不断增大，函数值 $y$ 不断减小"
          ],
          "why": "表格没有给 $x=0$，但函数规定 $x\\ge0$，画图时要补出左端点 $(0,6)$，右边向右下方无限靠近 $x$ 轴但不相交。"
        },
        {
          "title": "（3）画直线求交点，写出不等式解集",
          "work": [
            "在同一坐标系中画出一次函数 $y=-\\dfrac{3}{2}x+6$ 的图象（图中红色虚线，经过点 $(0,6)$ 和 $(4,0)$）",
            "联立求交点：$\\dfrac{12}{x+2}=-\\dfrac{3}{2}x+6$",
            "$24=(-3x+12)(x+2)$（两边都乘 $2(x+2)$）",
            "$24=-3x^2+6x+24$（展开右边并合并）",
            "$3x^2-6x=0$（移项）",
            "$3x(x-2)=0$（提公因式）",
            "解得 $x_1=0$，$x_2=2$",
            "$\\therefore$ 两图象在 $x\\ge0$ 时的两个交点为 $(0,6)$ 和 $(2,3)$（图中红色圆点）",
            "看图象：当 $x=0$ 时两图象重合于 $(0,6)$，等号成立；当 $0<x<2$ 时曲线在直线下方，不成立；当 $x\\ge2$ 时曲线（图中绿色实线部分）在直线（图中红色虚线）上方或重合，成立",
            "$\\therefore$ 不等式的解集为 $x\\ge2$ 或 $x=0$"
          ],
          "why": "先精确求出交点横坐标，再看哪几段曲线高于或等于直线，特别检查端点 $x=0$ 处等号是否成立。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 不等式的解集为 $x\\ge2$ 或 $x=0$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 378.7\"><line x1=\"44.78\" y1=\"329.78\" x2=\"44.78\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"86.09\" y1=\"329.78\" x2=\"86.09\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"127.39\" y1=\"329.78\" x2=\"127.39\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.7\" y1=\"329.78\" x2=\"168.7\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"329.78\" x2=\"210\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.3\" y1=\"329.78\" x2=\"251.3\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"292.61\" y1=\"329.78\" x2=\"292.61\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"333.91\" y1=\"329.78\" x2=\"333.91\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"375.22\" y1=\"329.78\" x2=\"375.22\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"329.78\" x2=\"375.22\" y2=\"329.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"288.48\" x2=\"375.22\" y2=\"288.48\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"247.17\" x2=\"375.22\" y2=\"247.17\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"205.87\" x2=\"375.22\" y2=\"205.87\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"164.57\" x2=\"375.22\" y2=\"164.57\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"123.26\" x2=\"375.22\" y2=\"123.26\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"81.96\" x2=\"375.22\" y2=\"81.96\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"40.65\" x2=\"375.22\" y2=\"40.65\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"20\" y1=\"329.78\" x2=\"400\" y2=\"329.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"44.78\" y1=\"358.7\" x2=\"44.78\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M400,329.78 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M44.78,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"86.09\" y1=\"326.78\" x2=\"86.09\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"127.39\" y1=\"326.78\" x2=\"127.39\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"168.7\" y1=\"326.78\" x2=\"168.7\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"326.78\" x2=\"210\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"251.3\" y1=\"326.78\" x2=\"251.3\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"292.61\" y1=\"326.78\" x2=\"292.61\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"333.91\" y1=\"326.78\" x2=\"333.91\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"375.22\" y1=\"326.78\" x2=\"375.22\" y2=\"332.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"288.48\" x2=\"47.78\" y2=\"288.48\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"247.17\" x2=\"47.78\" y2=\"247.17\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"205.87\" x2=\"47.78\" y2=\"205.87\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"164.57\" x2=\"47.78\" y2=\"164.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"123.26\" x2=\"47.78\" y2=\"123.26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"81.96\" x2=\"47.78\" y2=\"81.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.78\" y1=\"40.65\" x2=\"47.78\" y2=\"40.65\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"44.78,81.96 45.3,83.5 45.82,85.02 46.33,86.52 46.85,88 47.36,89.47 47.88,90.91 48.4,92.34 48.91,93.76 49.43,95.15 49.95,96.53 50.46,97.9 50.98,99.25 51.49,100.58 52.01,101.9 52.53,103.2 53.04,104.49 53.56,105.76 54.08,107.02 54.59,108.26 55.11,109.49 55.63,110.71 56.14,111.91 56.66,113.1 57.17,114.28 57.69,115.45 58.21,116.6 58.72,117.74 59.24,118.87 59.76,119.98 60.27,121.09 60.79,122.18 61.3,123.26 61.82,124.33 62.34,125.39 62.85,126.44 63.37,127.48 63.89,128.5 64.4,129.52 64.92,130.53 65.43,131.52 65.95,132.51 66.47,133.48 66.98,134.45 67.5,135.41 68.02,136.36 68.53,137.3 69.05,138.23 69.57,139.15 70.08,140.06 70.6,140.96 71.11,141.86 71.63,142.74 72.15,143.62 72.66,144.49 73.18,145.35 73.7,146.21 74.21,147.05 74.73,147.89 75.24,148.72 75.76,149.55 76.28,150.36 76.79,151.17 77.31,151.97 77.83,152.76 78.34,153.55 78.86,154.33 79.38,155.1 79.89,155.87 80.41,156.63 80.92,157.38 81.44,158.13 81.96,158.87 82.47,159.6 82.99,160.33 83.51,161.05 84.02,161.76 84.54,162.47 85.05,163.18 85.57,163.87 86.09,164.57 86.6,165.25 87.12,165.93 87.64,166.6 88.15,167.27 88.67,167.94 89.18,168.59 89.7,169.25 90.22,169.89 90.73,170.54 91.25,171.17 91.77,171.81 92.28,172.43 92.8,173.05 93.32,173.67 93.83,174.28 94.35,174.89 94.86,175.49 95.38,176.09 95.9,176.69 96.41,177.27 96.93,177.86 97.45,178.44 97.96,179.01 98.48,179.58 98.99,180.15 99.51,180.71 100.03,181.27 100.54,181.83 101.06,182.38 101.58,182.92 102.09,183.46 102.61,184 103.13,184.54 103.64,185.07 104.16,185.59 104.67,186.12 105.19,186.63 105.71,187.15 106.22,187.66 106.74,188.17 107.26,188.67 107.77,189.17 108.29,189.67 108.8,190.16 109.32,190.65 109.84,191.14 110.35,191.62 110.87,192.1 111.39,192.58 111.9,193.05 112.42,193.52 112.93,193.99 113.45,194.45 113.97,194.91 114.48,195.37 115,195.82 115.52,196.27 116.03,196.72 116.55,197.17 117.07,197.61 117.58,198.05 118.1,198.48 118.61,198.92 119.13,199.35 119.65,199.78 120.16,200.2 120.68,200.62 121.2,201.04 121.71,201.46 122.23,201.87 122.74,202.28 123.26,202.69 123.78,203.1 124.29,203.5 124.81,203.9 125.33,204.3 125.84,204.7 126.36,205.09 126.88,205.48 127.39,205.87\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"127.39,205.87 128.94,207.02 130.49,208.15 132.04,209.26 133.59,210.35 135.14,211.42 136.68,212.47 138.23,213.5 139.78,214.51 141.33,215.51 142.88,216.49 144.43,217.45 145.98,218.4 147.53,219.33 149.08,220.25 150.63,221.15 152.17,222.03 153.72,222.9 155.27,223.76 156.82,224.6 158.37,225.43 159.92,226.25 161.47,227.06 163.02,227.85 164.57,228.63 166.11,229.4 167.66,230.15 169.21,230.9 170.76,231.63 172.31,232.36 173.86,233.07 175.41,233.77 176.96,234.46 178.51,235.15 180.05,235.82 181.6,236.48 183.15,237.14 184.7,237.78 186.25,238.42 187.8,239.05 189.35,239.66 190.9,240.27 192.45,240.88 193.99,241.47 195.54,242.06 197.09,242.63 198.64,243.21 200.19,243.77 201.74,244.33 203.29,244.87 204.84,245.42 206.39,245.95 207.93,246.48 209.48,247 211.03,247.52 212.58,248.03 214.13,248.53 215.68,249.02 217.23,249.52 218.78,250 220.33,250.48 221.88,250.95 223.42,251.42 224.97,251.88 226.52,252.34 228.07,252.79 229.62,253.23 231.17,253.67 232.72,254.11 234.27,254.54 235.82,254.97 237.36,255.39 238.91,255.8 240.46,256.22 242.01,256.62 243.56,257.03 245.11,257.42 246.66,257.82 248.21,258.21 249.76,258.59 251.3,258.98 252.85,259.35 254.4,259.73 255.95,260.1 257.5,260.46 259.05,260.82 260.6,261.18 262.15,261.53 263.7,261.89 265.24,262.23 266.79,262.58 268.34,262.92 269.89,263.25 271.44,263.59 272.99,263.92 274.54,264.24 276.09,264.57 277.64,264.89 279.18,265.2 280.73,265.52 282.28,265.83 283.83,266.14 285.38,266.44 286.93,266.74 288.48,267.04 290.03,267.34 291.58,267.63 293.13,267.92 294.67,268.21 296.22,268.5 297.77,268.78 299.32,269.06 300.87,269.34 302.42,269.61 303.97,269.89 305.52,270.16 307.07,270.42 308.61,270.69 310.16,270.95 311.71,271.21 313.26,271.47 314.81,271.73 316.36,271.98 317.91,272.23 319.46,272.48 321.01,272.73 322.55,272.97 324.1,273.22 325.65,273.46 327.2,273.7 328.75,273.93 330.3,274.17 331.85,274.4 333.4,274.63 334.95,274.86 336.49,275.09 338.04,275.32 339.59,275.54 341.14,275.76 342.69,275.98 344.24,276.2 345.79,276.41 347.34,276.63 348.89,276.84 350.43,277.05 351.98,277.26 353.53,277.47 355.08,277.68 356.63,277.88 358.18,278.08 359.73,278.29 361.28,278.49 362.83,278.68 364.38,278.88 365.92,279.08 367.47,279.27 369.02,279.46 370.57,279.65 372.12,279.84 373.67,280.03 375.22,280.22\" stroke=\"#16a34a\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.78\" y1=\"81.96\" x2=\"210\" y2=\"329.78\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"396\" y=\"347.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"52.78\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"30.78\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"82.09\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"123.39\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"164.7\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"206\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"247.3\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"288.61\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"329.91\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">7</text><text x=\"371.22\" y=\"345.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"26.78\" y=\"292.48\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"26.78\" y=\"251.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"26.78\" y=\"209.87\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"26.78\" y=\"168.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"26.78\" y=\"127.26\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"26.78\" y=\"85.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"26.78\" y=\"44.65\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">7</text><circle cx=\"86.09\" cy=\"164.57\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"168.7\" cy=\"230.65\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"210\" cy=\"247.17\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"292.61\" cy=\"267.83\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"44.78\" cy=\"81.96\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"51.78\" y=\"76.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(0, 6)</text><circle cx=\"127.39\" cy=\"205.87\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"134.39\" y=\"199.87\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(2, 3)</text><text x=\"251.3\" y=\"243.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">y = 12/(x+2)</text><text x=\"199.67\" y=\"290.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\">y = −(3/2)x + 6</text></svg>",
          "caption": "函数 $y=\\dfrac{12}{x+2}(x\\ge0)$ 与直线 $y=-\\dfrac{3}{2}x+6$ 的图象及交点",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $y=-\\dfrac{3}{2}x+6$ 及两个交点 $(0,6)$、$(2,3)$"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "曲线在直线上方的部分（对应 $x\\ge2$，再加上孤立交点 $x=0$）"
            }
          ]
        }
      ],
      "check": "代点检验第（3）问：$x=0$ 时左边 $=6$、右边 $=6$，相等成立；$x=1$ 时左边 $=4$、右边 $=4.5$，$4<4.5$ 不成立；$x=2$ 时两边都是 $3$，相等成立；$x=4$ 时左边 $=2$、右边 $=0$，$2>0$ 成立，解集完全正确。",
      "pitfalls": [
        "第（3）问只写 $x\\ge2$，漏掉了孤立交点 $x=0$。因为不等号是 $\\ge$，两图象相交的点 $x=0$ 也使等号成立。",
        "第（2）问画图时把各个点用折线直连，没有画成平滑曲线，或者漏画了 $x=0$ 到 $x=1$ 这一段。"
      ],
      "summary": "函数探究与不等式拓展：画图象用平滑曲线且补齐端点；解带等号的不等式时，除看上方区间外，还要把所有交点单独检查一遍。"
    },
    "23": {
      "answer": "（1）$100$，$m=0.20$（或 $0.2$），$n=44$；（2）$72$；（3）$\\dfrac{1}{3}$",
      "knowledge": [
        {
          "name": "频数、频率与样本容量的关系",
          "content": "$\\text{频率}=\\dfrac{\\text{频数}}{\\text{总数}}$，反过来 $\\text{总数}=\\dfrac{\\text{频数}}{\\text{频率}}$，$\\text{频数}=\\text{总数}\\times\\text{频率}$。统计表缺项补全时用。"
        },
        {
          "name": "扇形统计图的圆心角",
          "content": "某一组对应扇形的圆心角等于 $360^\\circ$ 乘这一组的频率（百分比）。求扇形圆心角时用。"
        },
        {
          "name": "不放回抽样的列表法求概率",
          "content": "从 $4$ 名学生中随机抽取 $2$ 名，同一个人不能被抽两次，列表时要划掉主对角线上的 $4$ 个格子，总结果数是 $4\\times3=12$ 种。"
        }
      ],
      "keys": [
        {
          "q": "$B$ | $30$ | $0.30$",
          "m": "$B$ 等的频数和频率都知道，用 $30\\div0.30$ 就能算出抽样总人数。",
          "at": [
            [
              1,
              "抽样总人数为 $30\\div0.30=100$"
            ]
          ]
        },
        {
          "q": "$A$ | $20$ | $m$",
          "m": "知道总人数 $100$ 后，用 $20\\div100$ 算出 $m$，再乘 $360^\\circ$ 得第（2）问圆心角。",
          "at": [
            [
              1,
              "$m=20\\div100=0.20$"
            ],
            [
              2,
              "$360^\\circ\\times0.20=72^\\circ$"
            ]
          ]
        },
        {
          "q": "各有 $2$ 名学生的参赛成绩是“$A$ 等”",
          "m": "把一班 $2$ 人记作 $A_1,A_2$，二班 $2$ 人记作 $B_1,B_2$，方便列表区分。",
          "at": [
            [
              3,
              "记八年级一班的 $2$ 名学生为 $A_1$、$A_2$，二班的 $2$ 名学生为 $B_1$、$B_2$"
            ]
          ]
        },
        {
          "q": "从这 $4$ 名学生中随机抽取 $2$ 名学生",
          "m": "一次抽 $2$ 名不同学生，属于不放回抽样，不能自己和自己配对。",
          "at": [
            [
              3,
              "共 $12$ 种等可能的结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "选出的 $2$ 名学生恰好来自同一个班级的概率",
          "m": "在表格中数出两人都在一班或都在二班的结果数，再除以 $12$。"
        }
      ],
      "idea": "第（1）问用 $B$ 等的频数和频率先求总人数，再算 $m$ 和 $n$；第（2）问用 $360^\\circ$ 乘 $m$；第（3）问列表（去掉同一个人配对），数出同班结果除以总结果数。",
      "steps": [
        {
          "title": "（1）求抽样总人数、$m$ 和 $n$",
          "work": [
            "$\\because B$ 等频数为 $30$，频率为 $0.30$",
            "$\\therefore$ 抽样总人数为 $30\\div0.30=100$（名）（总数等于频数除以频率）",
            "$m=20\\div100=0.20$（频率等于频数除以总数）",
            "$n=100\\times0.44=44$（频数等于总数乘频率）"
          ],
          "why": "先找频数和频率都已知的 $B$ 等算出总人数，剩下的 $m$ 和 $n$ 都能直接算出来。"
        },
        {
          "title": "（2）求“$A$ 等”扇形的圆心角",
          "work": [
            "$360^\\circ\\times0.20=72^\\circ$",
            "$\\therefore$ “$A$ 等”所对应的扇形的圆心角为 $72$ 度"
          ],
          "why": "整个圆是 $360^\\circ$，$A$ 等占总体的 $0.20$，圆心角就占 $360^\\circ$ 的 $0.20$。"
        },
        {
          "title": "（3）列表求来自同一班级的概率",
          "work": [
            "记八年级一班的 $2$ 名学生为 $A_1$、$A_2$，二班的 $2$ 名学生为 $B_1$、$B_2$",
            "从 $4$ 人中随机抽取 $2$ 人（不放回），把全部结果列在图解的表格里",
            "由表格可知，共 $12$ 种等可能的结果",
            "其中选出的 $2$ 名学生恰好来自同一个班级的结果有 $(A_1,A_2)$、$(A_2,A_1)$、$(B_1,B_2)$、$(B_2,B_1)$，共 $4$ 种（图中红色格子）",
            "$\\therefore P=\\dfrac{4}{12}=\\dfrac{1}{3}$"
          ],
          "why": "同一个人不能被同时选两次，列表把主对角线划去，剩下的 $12$ 种结果一清二楚。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore P=\\dfrac{4}{12}=\\dfrac{1}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"108\" y=\"56\" width=\"76\" height=\"38\" fill=\"#f3f4f6\"/><rect x=\"184\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"108\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"94\" width=\"76\" height=\"38\" fill=\"#f3f4f6\"/><rect x=\"260\" y=\"132\" width=\"76\" height=\"38\" fill=\"#f3f4f6\"/><rect x=\"336\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"260\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"170\" width=\"76\" height=\"38\" fill=\"#f3f4f6\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"102\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二名</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一名</text><text x=\"146\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"222\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"298\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"374\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"60\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"146\" y=\"81\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"222\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"298\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"374\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"60\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"146\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"222\" y=\"119\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"298\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"374\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"60\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"146\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"222\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"298\" y=\"157\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"374\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>, B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"60\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"146\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, A<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"222\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, A<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"298\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>, B<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"374\" y=\"195\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
          "caption": "第（3）问不放回抽取 $2$ 名学生的列表（$A_1,A_2$ 为一班，$B_1,B_2$ 为二班）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "选出的 $2$ 名学生来自同一个班级的 $4$ 种结果"
            }
          ]
        }
      ],
      "check": "核对第（1）问各组之和：频数 $20+30+44+6=100$，频率 $0.20+0.30+0.44+0.06=1$，且 $D$ 等 $6\\div0.06=100$，全部吻合。",
      "pitfalls": [
        "第（3）问忘记划掉主对角线，把总结果数错算成 $16$，会错得 $\\dfrac{4}{16}=\\dfrac{1}{4}$。",
        "第（2）问填空横线后面已经有“度”字，填数字 $72$ 即可。"
      ],
      "summary": "统计图表与概率综合：先找“频数和频率都已知”的一组求总数；抽 $2$ 个人是不放回抽样，列表一定要去掉主对角线。"
    },
    "24": {
      "answer": "（1）$k=2$；（2）$y=\\dfrac{1}{2}x+\\dfrac{3}{2}$；（3）$E(-2,-1)$ 或 $E\\left(\\dfrac{2}{3},3\\right)$",
      "knowledge": [
        {
          "name": "反比例函数图象的中心对称性",
          "content": "双曲线 $y=\\dfrac{k}{x}$ 和过原点的直线 $AO$ 都关于原点中心对称，因此它们的两个交点 $A$、$C$ 的横、纵坐标互为相反数。已知第一象限交点求第三象限交点时用。"
        },
        {
          "name": "坐标系中的一线三垂直相似",
          "content": "坐标系里出现 $\\angle ACD=90^\\circ$ 时，过直角顶点 $C$ 作平行于 $x$ 轴（或 $y$ 轴）的直线，再过另外两点向这条直线作垂线，就能得到一对相似直角三角形，用对应边成比例列方程求点坐标。"
        },
        {
          "name": "带绝对值的面积方程分类讨论",
          "content": "求坐标系中动点坐标时，线段长和距离要加绝对值；遇到 $|\\text{式子}|=c$（$c>0$）要分正负两种情况求解，防止漏解。"
        }
      ],
      "keys": [
        {
          "q": "交点为 $A(a,2)$，与 $x$ 轴的交点为 $B(3,0)$",
          "m": "先代入点 $B$ 求出直线中的 $b$，再代入点 $A$ 求出 $a$，最后代入双曲线求 $k$。",
          "at": [
            [
              1,
              "把点 $B(3,0)$ 代入 $y=-x+b$"
            ],
            [
              1,
              "把点 $A(a,2)$ 代入 $y=-x+3$"
            ]
          ]
        },
        {
          "q": "直线 $AO$ 与反比例函数的图象在第三象限交于点 $C$",
          "m": "由关于原点对称，由 $A(1,2)$ 直接得 $C(-1,-2)$。",
          "at": [
            [
              2,
              "由对称性得点 $C(-1,-2)$"
            ]
          ]
        },
        {
          "q": "$\\angle ACD=90^\\circ$",
          "m": "过直角顶点 $C$ 作平行于 $x$ 轴的直线构造一线三垂直相似 $\\triangle DNC\\sim\\triangle CMO$，列出关于点 $D$ 横坐标的方程。",
          "at": [
            [
              2,
              "$\\because\\angle ACD=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$P$ 为 $x$ 轴上一点，直线 $AP$ 交反比例函数的图象于点 $E$（异于 $A$）",
          "m": "设 $E\\left(m,\\dfrac{2}{m}\\right)$（$m\\ne0$ 且 $m\\ne1$），用 $A$、$E$ 两点写出直线 $AE$，令 $y=0$ 就能用 $m$ 表示点 $P$ 的坐标。",
          "at": [
            [
              4,
              "设点 $E\\left(m,\\dfrac{2}{m}\\right)$（$m\\ne0$ 且 $m\\ne1$）"
            ]
          ]
        },
        {
          "q": "$\\triangle BEP$ 的面积为 $2$",
          "m": "$B$、$P$ 都在 $x$ 轴上，底为 $BP=|x_P-3|$，高为 $|y_E|$，列绝对值方程分两种情况求解。",
          "at": [
            [
              5,
              "$\\because S_{\\triangle BEP}=\\dfrac{1}{2}\\cdot BP\\cdot|y_E|=2$"
            ]
          ]
        }
      ],
      "idea": "第（1）问依次代入点 $B$、点 $A$ 求出 $b$、$a$、$k$。第（2）问先由对称得 $C(-1,-2)$，再过点 $C$ 作水平线构造一线三垂直相似求出点 $D$，最后用待定系数法求直线 $AD$。第（3）问设点 $E$ 的坐标，求出直线 $AE$ 与 $x$ 轴交点 $P$，用 $BP$ 作底、$|y_E|$ 作高列绝对值方程分类求解。",
      "steps": [
        {
          "title": "（1）依次代入求 $b$、$a$ 和 $k$",
          "work": [
            "把点 $B(3,0)$ 代入 $y=-x+b$，得 $-3+b=0$，$\\therefore b=3$",
            "$\\therefore$ 直线表达式为 $y=-x+3$",
            "把点 $A(a,2)$ 代入 $y=-x+3$，得 $-a+3=2$，$\\therefore a=1$，即 $A(1,2)$",
            "把点 $A(1,2)$ 代入 $y=\\dfrac{k}{x}$，得 $2=\\dfrac{k}{1}$，$\\therefore k=2$"
          ],
          "why": "点 $B$ 两个坐标都知道，先定直线，再定交点 $A$，最后定反比例函数。"
        },
        {
          "title": "（2）用一线三垂直相似求点 $D$ 坐标",
          "work": [
            "$\\because$ 直线 $AO$ 与双曲线 $y=\\dfrac{2}{x}$ 都关于原点 $O$ 中心对称，$A(1,2)$",
            "$\\therefore$ 由对称性得点 $C(-1,-2)$",
            "过点 $C(-1,-2)$ 作平行于 $x$ 轴的直线 $l$（即直线 $y=-2$，第一幅图中红色虚线）",
            "过点 $O(0,0)$ 作 $OM\\perp l$ 于点 $M(0,-2)$（图中红色虚线），则 $CM=1$，$OM=2$",
            "设点 $D\\left(t,\\dfrac{2}{t}\\right)$（$t\\ne0$ 且 $t\\ne-1$），过点 $D$ 作 $DN\\perp l$ 于点 $N(t,-2)$（图中红色虚线）",
            "$\\because\\angle ACD=90^\\circ$，且点 $O$ 在线段 $AC$ 上，$\\therefore\\angle OCD=90^\\circ$",
            "$\\therefore\\angle OCM+\\angle DCN=90^\\circ$（点 $D$ 在直线 $l$ 上方且位于点 $C$ 左侧时，由平角 $180^\\circ-\\angle OCD$ 得；点 $D$ 在直线 $l$ 下方且位于点 $C$ 右侧时，射线 $CN$ 与 $CM$ 重合，由 $\\angle OCM+\\angle DCN=\\angle OCD$ 得；点 $D$ 若在第一象限，则点 $O$ 和点 $D$ 都在点 $C$ 的右上方，射线 $CO$ 与 $CD$ 同在水平向右与竖直向上两射线夹成的直角内，必有 $\\angle OCD<90^\\circ$，不合题意）",
            "在 $\\mathrm{Rt}\\triangle CMO$ 中，$\\angle OCM+\\angle COM=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle DCN=\\angle COM$（同角的余角相等），又 $\\angle DNC=\\angle CMO=90^\\circ$",
            "$\\therefore\\triangle DNC\\sim\\triangle CMO$（两角分别相等的两个三角形相似，图中蓝色区域与橙色区域）",
            "$\\therefore\\dfrac{DN}{CM}=\\dfrac{CN}{OM}$（相似三角形的对应边成比例）",
            "分两种位置讨论：射线 $CD$ 向左上方时（$t<-1$，$-2<\\dfrac{2}{t}<0$），$CN=-1-t$，$DN=\\dfrac{2}{t}-(-2)=\\dfrac{2}{t}+2$",
            "代入比例式得 $\\dfrac{\\frac{2}{t}+2}{1}=\\dfrac{-1-t}{2}$",
            "$\\dfrac{4}{t}+4=-1-t$（两边都乘 $2$）",
            "$4+4t=-t-t^2$（两边都乘 $t$）",
            "$t^2+5t+4=0$（移项、合并）",
            "$(t+1)(t+4)=0$（因式分解），解得 $t_1=-1$（与点 $C$ 重合，舍去），$t_2=-4$",
            "若射线 $CD$ 向右下方（$y<-2<0$ 且在双曲线 $y=\\dfrac{2}{x}$ 上，需 $-1<t<0$），则 $CN=t+1$，$DN=-2-\\dfrac{2}{t}$，代入比例式同样化为 $t^2+5t+4=0$，两根均不满足 $-1<t<0$，故无解",
            "$\\therefore t=-4$，$\\dfrac{2}{t}=-\\dfrac{1}{2}$，即 $D\\left(-4,-\\dfrac{1}{2}\\right)$"
          ],
          "why": "见到坐标系里的直角 $\\angle OCD=90^\\circ$，过直角顶点作水平线构造一线三垂直相似，就能用对应边成比例列出方程。"
        },
        {
          "title": "（2）求直线 $AD$ 的函数表达式",
          "work": [
            "设直线 $AD$ 的函数表达式为 $y=px+q$",
            "把 $A(1,2)$ 和 $D\\left(-4,-\\dfrac{1}{2}\\right)$ 代入，得 $p+q=2$ 且 $-4p+q=-\\dfrac{1}{2}$",
            "两式相减，得 $5p=\\dfrac{5}{2}$，$\\therefore p=\\dfrac{1}{2}$",
            "把 $p=\\dfrac{1}{2}$ 代入 $p+q=2$，得 $q=\\dfrac{3}{2}$",
            "$\\therefore$ 直线 $AD$ 的函数表达式为 $y=\\dfrac{1}{2}x+\\dfrac{3}{2}$（第一幅图中蓝色实线）"
          ],
          "why": "两个点坐标都已经求出，直接用待定系数法求直线。"
        },
        {
          "title": "（3）用点 $E$ 的横坐标表示点 $P$ 的坐标",
          "work": [
            "设点 $E\\left(m,\\dfrac{2}{m}\\right)$（$m\\ne0$ 且 $m\\ne1$）",
            "设直线 $AE$ 的函数表达式为 $y=k_0 x+b_0$",
            "把 $A(1,2)$ 和 $E\\left(m,\\dfrac{2}{m}\\right)$ 代入，得 $k_0+b_0=2$ 且 $m k_0+b_0=\\dfrac{2}{m}$",
            "两式相减，得 $(1-m)k_0=2-\\dfrac{2}{m}=\\dfrac{2(m-1)}{m}=-\\dfrac{2(1-m)}{m}$",
            "$\\because m\\ne1$，两边都除以 $1-m$，得 $k_0=-\\dfrac{2}{m}$",
            "把 $k_0=-\\dfrac{2}{m}$ 代入 $k_0+b_0=2$，得 $b_0=2+\\dfrac{2}{m}=\\dfrac{2(m+1)}{m}$",
            "$\\therefore$ 直线 $AE$ 的表达式为 $y=-\\dfrac{2}{m}x+\\dfrac{2(m+1)}{m}$",
            "令 $y=0$，得 $-\\dfrac{2}{m}x+\\dfrac{2(m+1)}{m}=0$，两边都乘 $-\\dfrac{m}{2}$，得 $x=m+1$",
            "$\\therefore$ 直线 $AE$ 与 $x$ 轴的交点为 $P(m+1,0)$"
          ],
          "why": "点 $P$ 在 $x$ 轴上且在直线 $AE$ 上，先用 $m$ 表示出直线 $AE$，令 $y=0$ 就把点 $P$ 也用同一个字母 $m$ 表示出来。"
        },
        {
          "title": "（3）由 $S_{\\triangle BEP}=2$ 列绝对值方程求点 $E$",
          "work": [
            "$\\because B(3,0)$ 和 $P(m+1,0)$ 都在 $x$ 轴上，$\\therefore BP=|(m+1)-3|=|m-2|$",
            "点 $E\\left(m,\\dfrac{2}{m}\\right)$ 到 $x$ 轴的距离为 $|y_E|=\\left|\\dfrac{2}{m}\\right|$",
            "$\\because S_{\\triangle BEP}=\\dfrac{1}{2}\\cdot BP\\cdot|y_E|=2$",
            "$\\therefore\\dfrac{1}{2}\\cdot|m-2|\\cdot\\left|\\dfrac{2}{m}\\right|=2$",
            "化简得 $\\left|\\dfrac{m-2}{m}\\right|=2$",
            "情况 1：$\\dfrac{m-2}{m}=2$，两边都乘 $m$ 得 $m-2=2m$，解得 $m=-2$，此时 $y_E=\\dfrac{2}{-2}=-1$，得 $E(-2,-1)$（第二幅图中红色点 $E_1$）",
            "情况 2：$\\dfrac{m-2}{m}=-2$，两边都乘 $m$ 得 $m-2=-2m$，$3m=2$，解得 $m=\\dfrac{2}{3}$，此时 $y_E=\\dfrac{2}{\\frac{2}{3}}=3$，得 $E\\left(\\dfrac{2}{3},3\\right)$（第二幅图中蓝色点 $E_2$）",
            "经检验，$m=-2$ 和 $m=\\dfrac{2}{3}$ 均满足 $m\\ne0$ 且 $m\\ne1$",
            "$\\therefore$ 点 $E$ 的坐标为 $(-2,-1)$ 或 $\\left(\\dfrac{2}{3},3\\right)$"
          ],
          "why": "不知道点 $P$ 在点 $B$ 的左边还是右边，也不知道点 $E$ 在第一象限还是第三象限，带上绝对值再分正负两种情况，就能把两个解都找齐。"
        }
      ],
      "crux": 2,
      "end": [
        5,
        "$\\therefore$ 点 $E$ 的坐标为 $(-2,-1)$ 或 $\\left(\\dfrac{2}{3},3\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 306.84\"><polygon points=\"208.84,237.58 249.89,237.58 249.89,155.47\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"85.68,176 85.68,237.58 208.84,237.58\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"20\" y1=\"155.47\" x2=\"410\" y2=\"155.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"249.89\" y1=\"286.84\" x2=\"249.89\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M410,155.47 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M249.89,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"275.35,23.05 276.14,27.03 276.93,30.79 277.72,34.33 278.51,37.68 279.3,40.84 280.09,43.84 280.88,46.69 281.67,49.39 282.46,51.97 283.25,54.42 284.04,56.76 284.83,58.99 285.62,61.13 286.41,63.17 287.2,65.12 287.99,67 288.78,68.8 289.57,70.52 290.36,72.18 291.15,73.78 291.94,75.31 292.73,76.79 293.52,78.22 294.31,79.59 295.1,80.92 295.89,82.2 296.68,83.44 297.47,84.63 298.26,85.79 299.06,86.91 299.85,87.99 300.64,89.05 301.43,90.06 302.22,91.05 303.01,92.01 303.8,92.94 304.59,93.84 305.38,94.72 306.17,95.58 306.96,96.41 307.75,97.21 308.54,98 309.33,98.76 310.12,99.51 310.91,100.23 311.7,100.94 312.49,101.63 313.28,102.3 314.07,102.95 314.86,103.59 315.65,104.21 316.44,104.82 317.23,105.42 318.02,106 318.81,106.57 319.6,107.12 320.39,107.66 321.18,108.19 321.97,108.71 322.76,109.22 323.55,109.71 324.34,110.2 325.13,110.67 325.92,111.14 326.71,111.6 327.5,112.04 328.3,112.48 329.09,112.91 329.88,113.33 330.67,113.74 331.46,114.15 332.25,114.54 333.04,114.93 333.83,115.31 334.62,115.69 335.41,116.06 336.2,116.42 336.99,116.77 337.78,117.12 338.57,117.46 339.36,117.8 340.15,118.13 340.94,118.45 341.73,118.77 342.52,119.08 343.31,119.39 344.1,119.69 344.89,119.99 345.68,120.28 346.47,120.57 347.26,120.86 348.05,121.13 348.84,121.41 349.63,121.68 350.42,121.94 351.21,122.21 352,122.46 352.79,122.72 353.58,122.97 354.37,123.21 355.16,123.45 355.95,123.69 356.74,123.93 357.53,124.16 358.33,124.39 359.12,124.61 359.91,124.83 360.7,125.05 361.49,125.27 362.28,125.48 363.07,125.69 363.86,125.9 364.65,126.1 365.44,126.3 366.23,126.5 367.02,126.7 367.81,126.89 368.6,127.08 369.39,127.27 370.18,127.45 370.97,127.63 371.76,127.81 372.55,127.99 373.34,128.17 374.13,128.34 374.92,128.51 375.71,128.68 376.5,128.85 377.29,129.02 378.08,129.18 378.87,129.34 379.66,129.5 380.45,129.66 381.24,129.81 382.03,129.97 382.82,130.12 383.61,130.27 384.4,130.41 385.19,130.56 385.98,130.71 386.77,130.85 387.56,130.99 388.36,131.13 389.15,131.27 389.94,131.4 390.73,131.54 391.52,131.67 392.31,131.81 393.1,131.94 393.89,132.07 394.68,132.19 395.47,132.32 396.26,132.44 397.05,132.57 397.84,132.69 398.63,132.81 399.42,132.93 400.21,133.05 401,133.17 401.79,133.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"36.42,171.26 37.59,171.35 38.76,171.44 39.92,171.53 41.09,171.62 42.26,171.71 43.43,171.8 44.59,171.89 45.76,171.99 46.93,172.08 48.1,172.18 49.26,172.27 50.43,172.37 51.6,172.47 52.77,172.57 53.93,172.67 55.1,172.78 56.27,172.88 57.43,172.99 58.6,173.09 59.77,173.2 60.94,173.31 62.1,173.42 63.27,173.53 64.44,173.65 65.61,173.76 66.77,173.88 67.94,174 69.11,174.12 70.28,174.24 71.44,174.36 72.61,174.49 73.78,174.61 74.95,174.74 76.11,174.87 77.28,175 78.45,175.13 79.62,175.27 80.78,175.41 81.95,175.54 83.12,175.68 84.29,175.83 85.45,175.97 86.62,176.12 87.79,176.27 88.96,176.42 90.12,176.57 91.29,176.73 92.46,176.88 93.63,177.04 94.79,177.21 95.96,177.37 97.13,177.54 98.3,177.71 99.46,177.88 100.63,178.06 101.8,178.23 102.96,178.41 104.13,178.6 105.3,178.78 106.47,178.97 107.63,179.17 108.8,179.36 109.97,179.56 111.14,179.77 112.3,179.97 113.47,180.18 114.64,180.39 115.81,180.61 116.97,180.83 118.14,181.06 119.31,181.29 120.48,181.52 121.64,181.76 122.81,182 123.98,182.24 125.15,182.49 126.31,182.75 127.48,183.01 128.65,183.27 129.82,183.54 130.98,183.82 132.15,184.1 133.32,184.39 134.49,184.68 135.65,184.98 136.82,185.28 137.99,185.59 139.16,185.91 140.32,186.24 141.49,186.57 142.66,186.91 143.82,187.25 144.99,187.6 146.16,187.97 147.33,188.34 148.49,188.71 149.66,189.1 150.83,189.5 152,189.9 153.16,190.32 154.33,190.75 155.5,191.18 156.67,191.63 157.83,192.09 159,192.56 160.17,193.04 161.34,193.53 162.5,194.04 163.67,194.57 164.84,195.1 166.01,195.65 167.17,196.22 168.34,196.8 169.51,197.4 170.68,198.02 171.84,198.66 173.01,199.31 174.18,199.99 175.35,200.69 176.51,201.41 177.68,202.15 178.85,202.92 180.02,203.71 181.18,204.53 182.35,205.38 183.52,206.25 184.69,207.16 185.85,208.11 187.02,209.08 188.19,210.1 189.35,211.15 190.52,212.24 191.69,213.38 192.86,214.57 194.02,215.8 195.19,217.09 196.36,218.43 197.53,219.84 198.69,221.31 199.86,222.84 201.03,224.45 202.2,226.14 203.36,227.91 204.53,229.78 205.7,231.74 206.87,233.81 208.03,235.99 209.2,238.3 210.37,240.75 211.54,243.35 212.7,246.1 213.87,249.04 215.04,252.17 216.21,255.53 217.37,259.12 218.54,262.98 219.71,267.13 220.88,271.63 222.04,276.49 223.21,281.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"258.11\" y1=\"40.53\" x2=\"393.58\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.95\" y1=\"73.37\" x2=\"208.84\" y2=\"237.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.84\" y1=\"237.58\" x2=\"85.68\" y2=\"176\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.16\" y1=\"186.26\" x2=\"315.58\" y2=\"61.05\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.84\" y1=\"237.58\" x2=\"299.16\" y2=\"237.58\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.89\" y1=\"155.47\" x2=\"249.89\" y2=\"237.58\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85.68\" y1=\"176\" x2=\"85.68\" y2=\"237.58\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"406\" y=\"173.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"257.89\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"254.89\" y=\"170.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"212.42,230.42 205.26,226.85 201.69,234\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"242.89,237.58 242.89,230.58 249.89,230.58\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"85.68,230.58 92.68,230.58 92.68,237.58\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"290.95\" cy=\"73.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.95\" y=\"78.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">A(1, 2)</text><circle cx=\"373.05\" cy=\"155.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"329.05\" y=\"172.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">B(3, 0)</text><circle cx=\"208.84\" cy=\"237.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"148.84\" y=\"254.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">C(-1, -2)</text><circle cx=\"85.68\" cy=\"176\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.68\" y=\"150\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">D(-4, -1/2)</text><circle cx=\"249.89\" cy=\"237.58\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"255.89\" y=\"251.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"85.68\" cy=\"237.58\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"70.68\" y=\"251.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>",
          "caption": "第（2）问：过点 $C$ 作水平线 $y=-2$，构造一线三垂直相似 $\\triangle DNC\\sim\\triangle CMO$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $y=-2$、$OM$、$DN$ 及垂线段 $CD$（一线三垂直）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle CMO$（与蓝色 $\\mathrm{Rt}\\triangle DNC$ 相似）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "求得的直线 $AD$：$y=\\dfrac{1}{2}x+\\dfrac{3}{2}$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 359.2\"><polygon points=\"344.27,222.67 90.93,273.33 141.6,222.67\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"344.27,222.67 226.04,70.67 276.71,222.67\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"20\" y1=\"222.67\" x2=\"400\" y2=\"222.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"192.27\" y1=\"339.2\" x2=\"192.27\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M400,222.67 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M192.27,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"218.61,27.79 219.65,35.19 220.69,42.04 221.73,48.4 222.77,54.34 223.81,59.88 224.85,65.07 225.88,69.94 226.92,74.52 227.96,78.83 229,82.9 230.04,86.74 231.08,90.38 232.12,93.83 233.15,97.1 234.19,100.21 235.23,103.17 236.27,105.99 237.31,108.68 238.35,111.25 239.39,113.71 240.43,116.06 241.46,118.31 242.5,120.46 243.54,122.53 244.58,124.52 245.62,126.43 246.66,128.27 247.7,130.04 248.73,131.74 249.77,133.39 250.81,134.97 251.85,136.5 252.89,137.98 253.93,139.4 254.97,140.78 256.01,142.12 257.04,143.41 258.08,144.66 259.12,145.87 260.16,147.04 261.2,148.18 262.24,149.29 263.28,150.36 264.31,151.41 265.35,152.42 266.39,153.4 267.43,154.36 268.47,155.29 269.51,156.2 270.55,157.08 271.59,157.94 272.62,158.77 273.66,159.59 274.7,160.38 275.74,161.16 276.78,161.92 277.82,162.65 278.86,163.37 279.89,164.08 280.93,164.76 281.97,165.43 283.01,166.09 284.05,166.73 285.09,167.35 286.13,167.97 287.17,168.56 288.2,169.15 289.24,169.72 290.28,170.28 291.32,170.83 292.36,171.37 293.4,171.9 294.44,172.41 295.47,172.92 296.51,173.42 297.55,173.9 298.59,174.38 299.63,174.85 300.67,175.3 301.71,175.75 302.75,176.19 303.78,176.63 304.82,177.05 305.86,177.47 306.9,177.88 307.94,178.28 308.98,178.68 310.02,179.06 311.05,179.44 312.09,179.82 313.13,180.19 314.17,180.55 315.21,180.91 316.25,181.26 317.29,181.6 318.33,181.94 319.36,182.27 320.4,182.6 321.44,182.92 322.48,183.24 323.52,183.55 324.56,183.86 325.6,184.16 326.63,184.46 327.67,184.75 328.71,185.04 329.75,185.32 330.79,185.6 331.83,185.88 332.87,186.15 333.91,186.42 334.94,186.68 335.98,186.94 337.02,187.2 338.06,187.45 339.1,187.7 340.14,187.95 341.18,188.19 342.21,188.43 343.25,188.66 344.29,188.89 345.33,189.12 346.37,189.35 347.41,189.57 348.45,189.79 349.49,190.01 350.52,190.22 351.56,190.44 352.6,190.64 353.64,190.85 354.68,191.05 355.72,191.26 356.76,191.45 357.79,191.65 358.83,191.84 359.87,192.03 360.91,192.22 361.95,192.41 362.99,192.59 364.03,192.77 365.07,192.95 366.1,193.13 367.14,193.31 368.18,193.48 369.22,193.65 370.26,193.82 371.3,193.99 372.34,194.15 373.37,194.32 374.41,194.48 375.45,194.64 376.49,194.8 377.53,194.95 378.57,195.11 379.61,195.26 380.65,195.41 381.68,195.56 382.72,195.71 383.76,195.86 384.8,196\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"30.13,254.33 30.86,254.47 31.58,254.62 32.3,254.76 33.02,254.91 33.74,255.05 34.47,255.2 35.19,255.35 35.91,255.5 36.63,255.66 37.35,255.81 38.08,255.96 38.8,256.12 39.52,256.28 40.24,256.44 40.96,256.6 41.69,256.76 42.41,256.93 43.13,257.09 43.85,257.26 44.57,257.43 45.3,257.6 46.02,257.77 46.74,257.95 47.46,258.12 48.18,258.3 48.91,258.48 49.63,258.66 50.35,258.84 51.07,259.03 51.79,259.22 52.52,259.4 53.24,259.6 53.96,259.79 54.68,259.98 55.4,260.18 56.13,260.38 56.85,260.58 57.57,260.78 58.29,260.99 59.01,261.2 59.74,261.41 60.46,261.62 61.18,261.83 61.9,262.05 62.62,262.27 63.35,262.49 64.07,262.72 64.79,262.94 65.51,263.17 66.23,263.4 66.96,263.64 67.68,263.88 68.4,264.12 69.12,264.36 69.84,264.6 70.57,264.85 71.29,265.11 72.01,265.36 72.73,265.62 73.45,265.88 74.18,266.14 74.9,266.41 75.62,266.68 76.34,266.96 77.06,267.23 77.79,267.51 78.51,267.8 79.23,268.09 79.95,268.38 80.67,268.67 81.4,268.97 82.12,269.28 82.84,269.59 83.56,269.9 84.28,270.21 85.01,270.53 85.73,270.86 86.45,271.19 87.17,271.52 87.89,271.86 88.62,272.2 89.34,272.55 90.06,272.9 90.78,273.26 91.5,273.62 92.23,273.99 92.95,274.36 93.67,274.74 94.39,275.12 95.11,275.51 95.84,275.91 96.56,276.31 97.28,276.72 98,277.13 98.72,277.55 99.45,277.98 100.17,278.41 100.89,278.85 101.61,279.3 102.33,279.76 103.06,280.22 103.78,280.69 104.5,281.16 105.22,281.65 105.94,282.14 106.67,282.64 107.39,283.16 108.11,283.67 108.83,284.2 109.55,284.74 110.28,285.29 111,285.84 111.72,286.41 112.44,286.98 113.16,287.57 113.89,288.17 114.61,288.78 115.33,289.4 116.05,290.03 116.77,290.68 117.5,291.33 118.22,292 118.94,292.68 119.66,293.38 120.38,294.09 121.11,294.82 121.83,295.56 122.55,296.31 123.27,297.08 123.99,297.87 124.72,298.67 125.44,299.49 126.16,300.33 126.88,301.19 127.6,302.07 128.33,302.96 129.05,303.88 129.77,304.82 130.49,305.78 131.21,306.76 131.94,307.77 132.66,308.8 133.38,309.85 134.1,310.94 134.82,312.05 135.55,313.18 136.27,314.35 136.99,315.55 137.71,316.78 138.43,318.04 139.16,319.34 139.88,320.67 140.6,322.04 141.32,323.45 142.04,324.89 142.77,326.39 143.49,327.92 144.21,329.5 144.93,331.13 145.65,332.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"75.73\" y1=\"288.53\" x2=\"265.73\" y2=\"98.53\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.27\" y1=\"222.67\" x2=\"90.93\" y2=\"273.33\" stroke=\"#e11d48\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.6\" y1=\"222.67\" x2=\"344.27\" y2=\"222.67\" stroke=\"#e11d48\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"218.95\" y1=\"49.39\" x2=\"282.79\" y2=\"240.91\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.27\" y1=\"222.67\" x2=\"226.04\" y2=\"70.67\" stroke=\"#2563eb\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.71\" y1=\"222.67\" x2=\"344.27\" y2=\"222.67\" stroke=\"#2563eb\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"396\" y=\"240.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"200.27\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"178.27\" y=\"238.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"242.93\" cy=\"121.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"195.93\" y=\"117.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#1f2937\">A(1, 2)</text><circle cx=\"344.27\" cy=\"222.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.27\" y=\"238.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#1f2937\">B(3, 0)</text><circle cx=\"90.93\" cy=\"273.33\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"64.93\" y=\"303.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#e11d48\">E<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">(-2, -1)</tspan></text><circle cx=\"141.6\" cy=\"222.67\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"125.6\" y=\"214.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">P<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><circle cx=\"226.04\" cy=\"70.67\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"234.04\" y=\"66.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#2563eb\">E<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">(2/3, 3)</tspan></text><circle cx=\"276.71\" cy=\"222.67\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"254.71\" y=\"214.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">P<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text></svg>",
          "caption": "第（3）问：满足 $S_{\\triangle BEP}=2$ 的两种位置情况",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "情况 1：$E_1(-2,-1)$，$P_1(-1,0)$，$\\triangle BE_1P_1$ 的面积为 $2$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "情况 2：$E_2\\left(\\dfrac{2}{3},3\\right)$，$P_2\\left(\\dfrac{5}{3},0\\right)$，$\\triangle BE_2P_2$ 的面积为 $2$"
            }
          ]
        }
      ],
      "check": "用勾股定理验第（2）问：$A(1,2)$、$C(-1,-2)$、$D\\left(-4,-\\dfrac{1}{2}\\right)$，算得 $AC^2=2^2+4^2=20$，$CD^2=3^2+\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{45}{4}$，$AD^2=5^2+\\left(\\dfrac{5}{2}\\right)^2=\\dfrac{125}{4}$，$AC^2+CD^2=\\dfrac{80+45}{4}=\\dfrac{125}{4}=AD^2$，$\\angle ACD=90^\\circ$ 成立。验第（3）问：情况 1 中 $P_1(-1,0)$，$BP_1=4$，$|y_{E_1}|=1$，面积 $=\\dfrac{1}{2}\\times4\\times1=2$；情况 2 中 $P_2\\left(\\dfrac{5}{3},0\\right)$，$BP_2=\\dfrac{4}{3}$，$|y_{E_2}|=3$，面积 $=\\dfrac{1}{2}\\times\\dfrac{4}{3}\\times3=2$，均正确。",
      "pitfalls": [
        "第（3）问求 $BP$ 和 $|y_E|$ 时漏写绝对值，只解 $\\dfrac{m-2}{m}=2$ 或只看第一象限，会漏掉另一个点 $E$。",
        "第（2）问把 $t=-1$ 没有舍去。$t=-1$ 是点 $C$ 自己，不是点 $D$。"
      ],
      "summary": "反比例函数综合题：遇直角用一线三垂直相似求坐标；遇动点面积设参数，表示出底和高后带绝对值分类讨论。"
    },
    "25": {
      "answer": "（1）$30$，$\\sqrt{3}$；（2）$\\dfrac{\\sqrt{30}}{2}$；（3）① 证明见步骤；② $\\dfrac{3}{2}$",
      "knowledge": [
        {
          "name": "矩形中的十字架相似模型",
          "content": "矩形中两条互相垂直的线段分别连接两对对边时，过端点作对边的垂线，利用同角的余角相等可证两个直角三角形相似，两条垂直线段的比等于矩形的邻边之比。"
        },
        {
          "name": "线段垂直平分线的性质与等边三角形",
          "content": "线段垂直平分线上的点到线段两个端点的距离相等。若再有一个 $60^\\circ$ 角，就构成等边三角形（如 $\\triangle AMG$）。"
        },
        {
          "name": "手拉手相似与垂线段最短",
          "content": "两个共顶点且顶角相等的相似三角形（如含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle ABC$ 和 $\\mathrm{Rt}\\triangle AMQ$）会衍生出另一对相似三角形（$\\triangle ABM\\sim\\triangle ACQ$），从而确定动点 $Q$ 在定射线上运动，再用“垂线段最短”求最小值。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$ 中，$AB=3$，$BC=3\\sqrt{3}$",
          "m": "宽与长的比是 $1:\\sqrt{3}$，所以对角线夹角 $\\angle ACB=30^\\circ$，且垂直线段 $EH$ 与 $AM$ 的比是 $\\sqrt{3}$。",
          "at": [
            [
              1,
              "$\\tan\\angle ACB=\\dfrac{AB}{BC}=\\dfrac{3}{3\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$"
            ],
            [
              1,
              "$\\therefore\\dfrac{EH}{AM}=\\dfrac{EK}{AB}=\\dfrac{3\\sqrt{3}}{3}=\\sqrt{3}$"
            ]
          ]
        },
        {
          "q": "$\\angle MAN=60^\\circ$",
          "m": "与 $AM$ 的垂直平分线结合，可得 $\\triangle AMG$ 是等边三角形，$FG=\\dfrac{\\sqrt{3}}{2}AM=\\dfrac{1}{2}EH$。",
          "at": [
            [
              2,
              "在 $\\mathrm{Rt}\\triangle AFG$ 中，$\\angle AFG=90^\\circ$，$\\angle FAG=\\angle MAN=60^\\circ$"
            ],
            [
              4,
              "又 $\\angle MAG=60^\\circ$，$\\therefore\\triangle AMG$ 是等边三角形"
            ]
          ]
        },
        {
          "q": "线段 $AM$ 的垂直平分线",
          "m": "得到三个条件：$EH\\perp AM$、$AF=MF=\\dfrac{1}{2}AM$、$GA=GM$。",
          "at": [
            [
              1,
              "$\\because EH$ 是 $AM$ 的垂直平分线，$\\therefore EH\\perp AM$"
            ],
            [
              2,
              "$\\because F$ 是 $AM$ 的中点，$\\therefore AF=\\dfrac{1}{2}AM=\\dfrac{\\sqrt{10}}{2}$"
            ],
            [
              3,
              "$AF=MF$"
            ]
          ]
        },
        {
          "q": "当 $BM=1$ 时",
          "m": "在 $\\mathrm{Rt}\\triangle ABM$ 中直接用勾股定理求出 $AM=\\sqrt{10}$，再求 $EH$ 和 $FG$。",
          "at": [
            [
              2,
              "在 $\\mathrm{Rt}\\triangle ABM$ 中，$\\angle B=90^\\circ$，$AB=3$，$BM=1$"
            ]
          ]
        },
        {
          "q": "过点 $P$ 作直线 $EH$ 的垂线，分别交直线 $EH$、$AN$ 于点 $T$、$Q$",
          "m": "$PQ\\perp EH$ 且 $AM\\perp EH$，推出 $PQ\\parallel AM$，结合 $MG=PG$ 证全等得矩形 $AMQP$。",
          "at": [
            [
              4,
              "$\\because AM\\perp EH$，$PQ\\perp EH$，$\\therefore PQ\\parallel AM$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $DQ$ 的最小值",
          "m": "先确定动点 $Q$ 的运动轨迹是一条固定射线，再用点 $D$ 到这条射线的垂线段求最小值。"
        }
      ],
      "idea": "第（1）问用正切求 $\\angle ACB$，作 $EK\\perp CD$ 证 $\\triangle EKH\\sim\\triangle ABM$ 得 $\\dfrac{EH}{AM}=\\sqrt{3}$。第（2）问算出 $EH=\\sqrt{30}$ 和 $FG=\\dfrac{\\sqrt{30}}{2}$，相减得 $EF+GH$。第（3）①问过 $M$ 作 $ML\\parallel AB$ 交 $EH$ 于 $L$，两次全等证 $MG=PG$；②问证四边形 $AMQP$ 是矩形，再用 $\\triangle ABM\\sim\\triangle ACQ$ 推出 $\\angle DCQ=30^\\circ$，最后由垂线段最短得 $DQ$ 的最小值。",
      "steps": [
        {
          "title": "（1）求 $\\angle ACB$ 和 $\\dfrac{EH}{AM}$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle B=90^\\circ$，$AB\\parallel CD$，$AD=BC=3\\sqrt{3}$",
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\tan\\angle ACB=\\dfrac{AB}{BC}=\\dfrac{3}{3\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$",
            "$\\therefore\\angle ACB=30^\\circ$",
            "过点 $E$ 作 $EK\\perp CD$ 于点 $K$（第一幅图中红色虚线），由矩形性质得 $EK\\perp AB$ 且 $EK=BC=3\\sqrt{3}$",
            "$\\because EH$ 是 $AM$ 的垂直平分线，$\\therefore EH\\perp AM$，$\\angle AFE=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle AFE$ 中，$\\angle BAM+\\angle AEF=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\angle AEK=90^\\circ$，$\\therefore\\angle AEF+\\angle HEK=90^\\circ$",
            "$\\therefore\\angle HEK=\\angle BAM$（同角的余角相等）",
            "在 $\\triangle EKH$ 和 $\\triangle ABM$ 中，$\\angle EKH=\\angle ABM=90^\\circ$，$\\angle HEK=\\angle BAM$",
            "$\\therefore\\triangle EKH\\sim\\triangle ABM$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{EH}{AM}=\\dfrac{EK}{AB}=\\dfrac{3\\sqrt{3}}{3}=\\sqrt{3}$（相似三角形的对应边成比例）"
          ],
          "why": "求垂直线段 $EH$ 与 $AM$ 的比，过端点 $E$ 作 $EK\\perp CD$ 把 $EH$ 放进直角三角形，就能与 $\\mathrm{Rt}\\triangle ABM$ 证相似。"
        },
        {
          "title": "（2）当 $BM=1$ 时，求 $EF+GH$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle ABM$ 中，$\\angle B=90^\\circ$，$AB=3$，$BM=1$",
            "$\\therefore AM=\\sqrt{AB^2+BM^2}=\\sqrt{3^2+1^2}=\\sqrt{10}$（勾股定理）",
            "由第（1）问得 $EH=\\sqrt{3}AM=\\sqrt{3}\\times\\sqrt{10}=\\sqrt{30}$",
            "$\\because F$ 是 $AM$ 的中点，$\\therefore AF=\\dfrac{1}{2}AM=\\dfrac{\\sqrt{10}}{2}$",
            "在 $\\mathrm{Rt}\\triangle AFG$ 中，$\\angle AFG=90^\\circ$，$\\angle FAG=\\angle MAN=60^\\circ$",
            "$\\therefore FG=AF\\cdot\\tan 60^\\circ=\\dfrac{\\sqrt{10}}{2}\\times\\sqrt{3}=\\dfrac{\\sqrt{30}}{2}$",
            "线段 $EH$ 上四点依次为 $E$、$F$、$G$、$H$",
            "$\\therefore EF+GH=EH-FG=\\sqrt{30}-\\dfrac{\\sqrt{30}}{2}=\\dfrac{\\sqrt{30}}{2}$"
          ],
          "why": "$EF$ 和 $GH$ 分别算比较麻烦，放在整条线段 $EH$ 里看，$EF+GH$ 就是 $EH-FG$。"
        },
        {
          "title": "（3）① 作平行线 $ML$，证明 $MG=PG$",
          "work": [
            "过点 $M$ 作 $ML\\parallel AB$ 交 $EH$ 于点 $L$（第一幅图中蓝色虚线）",
            "$\\because AB\\parallel CD$，$\\therefore ML\\parallel AB\\parallel CD$",
            "$\\therefore\\angle AEF=\\angle MLF$（两直线平行，内错角相等）",
            "在 $\\triangle AFE$ 和 $\\triangle MFL$ 中，$\\angle AEF=\\angle MLF$，$\\angle AFE=\\angle MFL=90^\\circ$，$AF=MF$",
            "$\\therefore\\triangle AFE\\cong\\triangle MFL$（AAS），$\\therefore EF=FL$（全等三角形的对应边相等）",
            "对边 $BC$ 上的动点 $M$，由第（1）（2）问同样有 $EH=\\sqrt{3}AM$，$FG=\\dfrac{\\sqrt{3}}{2}AM=\\dfrac{1}{2}EH$",
            "$\\therefore EF+GH=EH-FG=FG$，从而 $GH=FG-EF$",
            "又 $LG=FG-FL=FG-EF$（因为 $FL=EF$），$\\therefore LG=HG$",
            "$\\because ML\\parallel CD$（即 $ML\\parallel HP$），$\\therefore\\angle MLG=\\angle PHG$（两直线平行，内错角相等）",
            "在 $\\triangle MLG$ 和 $\\triangle PHG$（第一幅图中两个蓝色阴影三角形）中，$\\angle MLG=\\angle PHG$，$LG=HG$，$\\angle MGL=\\angle PGH$（对顶角相等）",
            "$\\therefore\\triangle MLG\\cong\\triangle PHG$（ASA）",
            "$\\therefore MG=PG$（全等三角形的对应边相等）"
          ],
          "why": "要证被 $G$ 分成的两段 $MG$、$PG$ 相等，又知道 $AB\\parallel CD$，过点 $M$ 作平行线 $ML\\parallel AB$ 就构出了八字形全等 $\\triangle MLG\\cong\\triangle PHG$，关键是先用第（2）问的 $EF+GH=FG$ 推出 $LG=HG$。"
        },
        {
          "title": "（3）② 找动点 $Q$ 的固定轨迹，求 $DQ$ 的最小值",
          "work": [
            "$\\because AM\\perp EH$，$PQ\\perp EH$，$\\therefore PQ\\parallel AM$（同一平面内，垂直于同一条直线的两条直线平行）",
            "$\\therefore\\angle AMG=\\angle QPG$（两直线平行，内错角相等）",
            "在 $\\triangle AGM$ 和 $\\triangle QGP$ 中，$\\angle AMG=\\angle QPG$，$MG=PG$（第（3）①问已证），$\\angle AGM=\\angle QGP$（对顶角相等）",
            "$\\therefore\\triangle AGM\\cong\\triangle QGP$（ASA），$\\therefore AG=QG$（全等三角形的对应边相等）",
            "连接 $MQ$（第二幅图中蓝色虚线），$\\because EH$ 是 $AM$ 的垂直平分线，$\\therefore GA=GM$",
            "又 $\\angle MAG=60^\\circ$，$\\therefore\\triangle AMG$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore GA=GM=GP=GQ$，四边形 $AMQP$ 的对角线互相平分且相等，$\\therefore$ 四边形 $AMQP$ 是矩形",
            "于是 $\\angle AMQ=90^\\circ$，且 $AQ=2AG=2AM$，即 $\\dfrac{AM}{AQ}=\\dfrac{1}{2}$",
            "连接 $AC$（第二幅图中蓝色虚线）和 $CQ$（图中绿色虚线）",
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=30^\\circ$，$\\therefore\\angle BAC=60^\\circ$，且 $\\dfrac{AB}{AC}=\\dfrac{1}{2}$（含 $30^\\circ$ 角的直角三角形性质）",
            "$\\because\\angle BAC=\\angle MAQ=60^\\circ$，$\\therefore\\angle BAC-\\angle MAC=\\angle MAQ-\\angle MAC$，即 $\\angle BAM=\\angle CAQ$",
            "在 $\\triangle ABM$（第二幅图中橙色区域）和 $\\triangle ACQ$（图中蓝色区域）中，$\\dfrac{AB}{AC}=\\dfrac{AM}{AQ}=\\dfrac{1}{2}$，$\\angle BAM=\\angle CAQ$",
            "$\\therefore\\triangle ABM\\sim\\triangle ACQ$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\angle ACQ=\\angle ABM=90^\\circ$（相似三角形的对应角相等）",
            "$\\because\\angle BCD=90^\\circ$，$\\angle ACB=30^\\circ$，$\\therefore\\angle ACD=90^\\circ-30^\\circ=60^\\circ$",
            "$\\therefore\\angle DCQ=\\angle ACQ-\\angle ACD=90^\\circ-60^\\circ=30^\\circ$",
            "$\\therefore$ 无论点 $M$ 在边 $BC$ 上怎么移动，点 $Q$ 始终在满足 $\\angle DCQ=30^\\circ$ 的固定射线 $CQ$（图中绿色虚线）上运动",
            "过点 $D$ 作 $DQ'\\perp CQ$ 于点 $Q'$（图中红色虚线），由“垂线段最短”知 $DQ$ 的最小值为 $DQ'$",
            "在 $\\mathrm{Rt}\\triangle CDQ'$ 中，$\\angle DQ'C=90^\\circ$，$\\angle DCQ'=30^\\circ$，$CD=AB=3$",
            "$\\therefore DQ'=\\dfrac{1}{2}CD=\\dfrac{3}{2}$（此时在 $\\mathrm{Rt}\\triangle CDQ'$ 中 $CQ'=CD\\cdot\\cos 30^\\circ=\\dfrac{3\\sqrt{3}}{2}$，由 $\\triangle ABM\\sim\\triangle ACQ$ 得 $\\dfrac{BM}{CQ'}=\\dfrac{AB}{AC}=\\dfrac{1}{2}$，即 $BM=\\dfrac{3\\sqrt{3}}{4}<3\\sqrt{3}$，点 $M$ 在边 $BC$ 上，最小值可以取到）",
            "$\\therefore$ 线段 $DQ$ 的最小值为 $\\dfrac{3}{2}$"
          ],
          "why": "要求动点 $Q$ 到定点 $D$ 的最短距离，核心是找到点 $Q$ 的轨迹。由矩形 $AMQP$ 看出 $\\triangle AMQ$ 和 $\\triangle ABC$ 都是含 $30^\\circ$ 角的直角三角形，用手拉手相似得到 $\\angle ACQ=90^\\circ$，就能确定射线 $CQ$ 的方向。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore$ 线段 $DQ$ 的最小值为 $\\dfrac{3}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 395.94\"><polygon points=\"123.7,347.13 123.7,246.89 238.8,200.85\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"353.91,54.57 353.91,154.81 238.8,200.85\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"54.57,174.3 123.7,347.13 238.8,200.85\" fill=\"#f59e0b\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"54.57,174.3 54.57,347.13 353.91,347.13 353.91,174.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"174.3\" x2=\"123.7\" y2=\"347.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"174.3\" x2=\"353.91\" y2=\"217.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"274.54\" x2=\"353.91\" y2=\"154.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.7\" y1=\"347.13\" x2=\"353.91\" y2=\"54.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"353.91\" y1=\"174.3\" x2=\"353.91\" y2=\"54.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.57\" y1=\"274.54\" x2=\"353.91\" y2=\"274.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.7\" y1=\"347.13\" x2=\"123.7\" y2=\"246.89\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"86.53,254.22 80.03,256.82 82.63,263.32\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"346.91,274.54 346.91,267.54 353.91,267.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"54.57\" cy=\"174.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.57\" y=\"170.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.57\" cy=\"347.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.57\" y=\"361.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"353.91\" cy=\"347.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.91\" y=\"361.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"353.91\" cy=\"174.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.91\" y=\"180.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"123.7\" cy=\"347.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.7\" y=\"364.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"54.57\" cy=\"274.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.57\" y=\"279.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"89.13\" cy=\"260.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.13\" y=\"251.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"123.7\" cy=\"246.89\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"129.7\" y=\"261.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">L</text><circle cx=\"238.8\" cy=\"200.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"242.8\" y=\"215.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"353.91\" cy=\"154.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.91\" y=\"151.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"353.91\" cy=\"217.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.91\" y=\"231.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"353.91\" cy=\"274.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"360.91\" y=\"279.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"353.91\" cy=\"54.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.91\" y=\"50.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text></svg>",
          "caption": "第（1）（2）（3）①问：辅助线 $EK\\perp CD$ 与 $ML\\parallel AB$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（1）问辅助线 $EK\\perp CD$，构造 $\\triangle EKH\\sim\\triangle ABM$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "第（3）①问辅助线 $ML\\parallel AB$，蓝色阴影为全等的 $\\triangle MLG\\cong\\triangle PHG$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等边三角形 $\\triangle AMG$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 381.8\"><polygon points=\"46.29,208.43 46.29,339.89 142.7,339.89\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"46.29,208.43 273.99,339.89 370.39,172.91\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"46.29,208.43 46.29,339.89 273.99,339.89 273.99,208.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.29\" y1=\"208.43\" x2=\"142.7\" y2=\"339.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.29\" y1=\"208.43\" x2=\"370.39\" y2=\"172.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.29\" y1=\"309.51\" x2=\"322.19\" y2=\"107.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.7\" y1=\"339.89\" x2=\"273.99\" y2=\"41.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.99\" y1=\"208.43\" x2=\"273.99\" y2=\"41.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.99\" y1=\"41.45\" x2=\"370.39\" y2=\"172.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.99\" y1=\"208.43\" x2=\"370.39\" y2=\"172.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.29\" y1=\"208.43\" x2=\"273.99\" y2=\"339.89\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.7\" y1=\"339.89\" x2=\"370.39\" y2=\"172.91\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.99\" y1=\"339.89\" x2=\"381.96\" y2=\"152.87\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.99\" y1=\"208.43\" x2=\"330.91\" y2=\"241.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"90.35,268.51 84.71,272.65 88.85,278.3\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"318.05,101.53 312.41,105.67 316.55,111.32\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"324.85,237.79 321.35,243.85 327.41,247.35\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"267.06,335.89 271.06,328.96 277.99,332.96\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M273.99,315.89 A24,24 0 0,1 285.99,319.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"277.49\" y=\"293.88\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">30°</text><circle cx=\"46.29\" cy=\"208.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.29\" y=\"204.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"46.29\" cy=\"339.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.29\" y=\"353.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"273.99\" cy=\"339.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.99\" y=\"356.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"273.99\" cy=\"208.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.99\" y=\"202.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"142.7\" cy=\"339.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"137.7\" y=\"356.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"46.29\" cy=\"309.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.29\" y=\"314.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"94.49\" cy=\"274.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"78.49\" y=\"266.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"208.34\" cy=\"190.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"191.34\" y=\"184.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"273.99\" cy=\"142.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"280.99\" y=\"156.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"273.99\" cy=\"41.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"258.99\" y=\"37.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"322.19\" cy=\"107.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"328.19\" y=\"103.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">T</text><circle cx=\"370.39\" cy=\"172.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"377.39\" y=\"168.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"330.91\" cy=\"241.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"336.91\" y=\"251.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q'</text></svg>",
          "caption": "第（3）②问：手拉手相似 $\\triangle ABM\\sim\\triangle ACQ$ 确定定射线 $CQ$ 与垂线段 $DQ'$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ABM$（与蓝色阴影 $\\triangle ACQ$ 手拉手相似）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "连线 $MQ$、$AC$ 及蓝色阴影 $\\triangle ACQ$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "动点 $Q$ 的固定轨迹射线 $CQ$（$\\angle DCQ=30^\\circ$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线段 $DQ'\\perp CQ$，最短长度为 $\\dfrac{3}{2}$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问把 $FG$ 错算成 $\\dfrac{1}{2}AM$，没有看清 $\\triangle AFG$ 中 $\\angle FAG=60^\\circ$，$FG=\\sqrt{3}AF=\\dfrac{\\sqrt{3}}{2}AM$。",
        "第（3）②问误以为点 $M$ 运动到端点 $B$ 或 $C$ 时 $DQ$ 最小，其实点 $Q$ 在定射线上运动，最小值在垂足 $Q'$ 处取到，对应 $M$ 在边 $BC$ 的内部。"
      ],
      "summary": "压轴几何题往往环环相扣：前面求出的比例和特殊角（$30^\\circ$、$\\sqrt{3}$）就是后面证全等和找动点轨迹的钥匙。"
    }
  }
};
