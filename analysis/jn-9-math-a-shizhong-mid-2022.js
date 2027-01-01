/* 2022 年 11 月济南市市中区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shizhong-mid-2022"] = {
  q: {
  "1": {
    "answer": "C",
    "knowledge": [
      {
        "name": "俯视图",
        "content": "从几何体的正上方往下看得到的平面图形叫俯视图。看得见的轮廓线画成实线，被挡住、看不见的轮廓线画成虚线。题目要求判断从上面看到的图形时用。"
      }
    ],
    "keys": [
      {
        "q": "一个球体和一个圆柱组成",
        "m": "把组合体拆成上面的球体和下面的圆柱，分别想它们从正上方看到的形状。",
        "at": [
          [
            1,
            "下面的圆柱"
          ],
          [
            1,
            "上面的球体"
          ]
        ]
      },
      {
        "q": "球体居中放在圆柱顶面正上方，球体直径比圆柱底面直径小",
        "src": "题图",
        "m": "两个圆的圆心重合，且球体对应的圆在圆柱对应的圆的里面。",
        "at": [
          [
            2,
            "两个圆心重合的圆"
          ]
        ]
      },
      {
        "goal": true,
        "q": "俯视图",
        "m": "从几何体的正上方往下看，不能按箭头指的“主视方向”从正面看。"
      }
    ],
    "idea": "分别看下面的圆柱和上面的球体从正上方看到的形状，再合在一起看位置关系和虚实线。",
    "steps": [
      {
        "title": "分别看两部分从上面看到的形状",
        "work": [
          "下面的圆柱，从正上方往下看是一个较大的圆。",
          "上面的球体，从正上方往下看是一个较小的圆。"
        ],
        "why": "组合体由两个简单几何体组成，分开看不容易漏掉轮廓线。"
      },
      {
        "title": "合在一起看位置与实虚线",
        "work": [
          "球体居中放在圆柱顶面上面，没有被挡住，所以球体的轮廓线看得见，画成实线。",
          "合起来是两个圆心重合的圆（外面的大圆表示圆柱，里面的小圆表示球体），都是实线，选 C。"
        ],
        "why": "只有先确定两个圆谁大谁小、是否被遮挡，才能区分选项 C 和选项 D。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "选 C"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "下面画成了带凹槽的形状，而原几何体下面是平顶圆柱，不论从哪个方向看都不是这个图形。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "下面长方形表示圆柱、上面圆表示球体，这是从正面或左面看到的图形，不是从正上方看到的。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "外面的大圆是圆柱的俯视图，里面的小圆是球体的俯视图，两圆同心且均为实线。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "只画了一个圆，漏掉了放在圆柱顶面上的球体。"
      }
    ],
    "pitfalls": [
      "顺着题图里的“主视方向”箭头去观察，会把主视图当成俯视图，错选 B。",
      "只看最外圈轮廓，忘记画里面球体的轮廓圆，会错选 D。"
    ],
    "summary": "判断组合体的俯视图：从正上方拆开看各部分轮廓，再合起来核对大小、圆心位置和实虚线。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "大量重复同一个试验时，某事件发生的频率会稳定在某个常数附近，可以把这个常数作为该事件概率的估计值。摸球时，摸出白球的概率等于白球个数除以球的总个数。已知总个数和稳定频率、估计个数时用。"
      }
    ],
    "keys": [
      {
        "q": "共 $30$ 个",
        "m": "盒子里红球和白球的总个数是 $30$，用来乘摸出白球的概率。",
        "at": [
          [
            1,
            "$\\dfrac{x}{30}=0.4$"
          ]
        ]
      },
      {
        "q": "大量的实验",
        "m": "试验次数足够多，稳定的频率才能当作概率的估计值。",
        "at": [
          [
            1,
            "摸出白球的概率约为 $0.4$"
          ]
        ]
      },
      {
        "q": "频率稳定在 $0.4$",
        "m": "说明白球大约占全部 $30$ 个球的 $0.4$。",
        "at": [
          [
            1,
            "$x=30\\times0.4=12$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "白球的个数",
        "m": "设白球有 $x$ 个，列出关于 $x$ 的方程求解。"
      }
    ],
    "idea": "把大量试验稳定的频率当作摸出白球的概率，再用总个数乘这个概率求出白球个数。",
    "steps": [
      {
        "title": "列方程估计白球个数",
        "work": [
          "由大量重复试验中摸出白球的频率稳定在 $0.4$，估计摸出白球的概率约为 $0.4$",
          "设盒子中约有 $x$ 个白球",
          "$\\dfrac{x}{30}=0.4$（白球个数除以总个数等于摸出白球的概率）",
          "$x=30\\times0.4=12$（两边都乘 $30$）",
          "因此盒子中白球的个数可能是 $12$"
        ],
        "why": "放回摇匀后每个球被摸到的可能性相同，白球占比约等于稳定频率。"
      }
    ],
    "end": [
      1,
      "可能是 $12$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把小数 $0.4$ 直接看成 $4$。若白球只有 $4$ 个，摸出白球的概率是 $\\dfrac{4}{30}=\\dfrac{2}{15}\\approx0.13$，不是 $0.4$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若白球有 $8$ 个，摸出白球的概率是 $\\dfrac{8}{30}=\\dfrac{4}{15}\\approx0.27$，不是 $0.4$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$12$ 个白球在 $30$ 个球中正好占 $\\dfrac{12}{30}=0.4$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若白球有 $16$ 个，摸出白球的概率是 $\\dfrac{16}{30}=\\dfrac{8}{15}\\approx0.53$，不是 $0.4$。"
      }
    ],
    "pitfalls": [
      "误用总数除以频率，算成 $30\\div0.4=75$，比球的总数 $30$ 还多，明显不合理。求部分个数要用总数乘概率。"
    ],
    "summary": "已知总数和大量试验的稳定频率，用总数乘稳定频率即可估计对应物体的个数。"
  },
  "3": {
    "answer": "D",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。题目给出三条平行线截两条直线，且已知其中三条线段或线段比、求另一条线段长时用。"
      }
    ],
    "keys": [
      {
        "q": "$l_1\\parallel l_2\\parallel l_3$",
        "m": "三条直线互相平行，满足平行线分线段成比例定理的条件。",
        "at": [
          [
            1,
            "$\\because l_1\\parallel l_2\\parallel l_3$"
          ]
        ]
      },
      {
        "q": "$\\frac{AB}{BC}=\\frac{2}{3}$",
        "m": "左侧两条截线段的比是 $2:3$，右侧对应的 $DE$ 与 $EF$ 的比也是 $2:3$。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{DE}{EF}=\\dfrac{AB}{BC}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "q": "$EF=6$",
        "m": "把 $EF=6$ 代入比例式，就能先求出 $DE$。",
        "at": [
          [
            1,
            "$\\dfrac{DE}{6}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "q": "点 $E$ 在线段 $DF$ 上，$l_1,l_2,l_3$ 从上到下依次截得 $A,B,C$ 和 $D,E,F$",
        "src": "题图",
        "m": "$AB$ 对应 $DE$，$BC$ 对应 $EF$，且 $DF$ 等于 $DE$ 加 $EF$。",
        "at": [
          [
            2,
            "$\\because$ 点 $E$ 在线段 $DF$ 上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$DF$ 的长",
        "m": "题目求的是整条线段 $DF$，求出 $DE$ 后还要加上 $EF$。"
      }
    ],
    "idea": "先用平行线分线段成比例求出 $DE$ 的长，再把 $DE$ 和 $EF$ 相加得到 $DF$。",
    "steps": [
      {
        "title": "由平行线分线段成比例求 $DE$",
        "work": [
          "$\\because l_1\\parallel l_2\\parallel l_3$",
          "$\\therefore\\dfrac{DE}{EF}=\\dfrac{AB}{BC}=\\dfrac{2}{3}$（平行线分线段成比例定理）",
          "$\\dfrac{DE}{6}=\\dfrac{2}{3}$（代入 $EF=6$）",
          "$DE=6\\times\\dfrac{2}{3}=4$（两边都乘 $6$）"
        ],
        "why": "$AB$ 与 $DE$ 夹在 $l_1$、$l_2$ 之间，$BC$ 与 $EF$ 夹在 $l_2$、$l_3$ 之间，它们是对应线段。"
      },
      {
        "title": "把两段相加求 $DF$",
        "work": [
          "$\\because$ 点 $E$ 在线段 $DF$ 上",
          "$\\therefore DF=DE+EF=4+6=10$"
        ],
        "why": "题目问的是 $DF$ 的长，不是 $DE$ 的长。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore DF=DE+EF=4+6=10$"
    ],
    "check": "直接用整段与下段的比来验：由 $\\dfrac{AB}{BC}=\\dfrac{2}{3}$ 得 $\\dfrac{AC}{BC}=\\dfrac{2+3}{3}=\\dfrac{5}{3}$，所以 $\\dfrac{DF}{EF}=\\dfrac{5}{3}$，代入 $EF=6$ 得 $DF=6\\times\\dfrac{5}{3}=10$，结果一致。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $6$ 误除以 $2$ 得到 $3$，没有按比例式 $\\dfrac{DE}{6}=\\dfrac{2}{3}$ 求解。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$4$ 是线段 $DE$ 的长，求出 $DE$ 后忘记加上 $EF=6$ 来求 $DF$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把比的前项和后项直接相加 $2+3=5$，把份数当成了实际长度。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "先算出 $DE=4$，再加上 $EF=6$，得 $DF=10$。"
      }
    ],
    "pitfalls": [
      "求出 $DE=4$ 后直接当作最终结果，漏看题目问的是 $DF$，会错选 B。"
    ],
    "summary": "平行线分线段成比例：先对齐夹在同一对平行线之间的对应线段列比例式，最后看清题目要求的是哪一段。"
  },
  "4": {
    "answer": "D",
    "knowledge": [
      {
        "name": "勾股定理",
        "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知两条直角边，求斜边长时用。"
      },
      {
        "name": "锐角的余弦",
        "content": "在直角三角形中，一个锐角的余弦等于这个锐角的邻边与斜边的比，即 $\\cos A=\\dfrac{\\angle A\\text{的邻边}}{\\text{斜边}}$。求 $\\cos A$ 时必须先找准 $\\angle A$ 的邻边和斜边。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$",
        "m": "直角顶点是 $C$，所以斜边是 $AB$，两条直角边是 $AC$ 和 $BC$。",
        "at": [
          [
            1,
            "$\\because\\angle ACB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$AC=3$，$BC=4$",
        "m": "$AC$ 是 $\\angle A$ 的邻边，$BC$ 是 $\\angle A$ 的对边，先用勾股定理算出斜边 $AB$。",
        "at": [
          [
            1,
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{3^2+4^2}=\\sqrt{9+16}=5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\cos A$ 的值",
        "m": "用 $\\angle A$ 的邻边 $AC$ 除以斜边 $AB$。"
      }
    ],
    "idea": "先用勾股定理算出斜边 $AB$，再用 $\\angle A$ 的邻边 $AC$ 比斜边 $AB$ 得到 $\\cos A$。",
    "steps": [
      {
        "title": "用勾股定理求斜边 $AB$",
        "work": [
          "$\\because\\angle ACB=90^\\circ$，$AC=3$，$BC=4$",
          "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{3^2+4^2}=\\sqrt{9+16}=5$（勾股定理）"
        ],
        "why": "求 $\\cos A$ 需要用到斜边 $AB$，题目只给了两条直角边，先算出斜边。"
      },
      {
        "title": "按定义求 $\\cos A$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle A$ 的邻边是 $AC=3$，斜边是 $AB=5$",
          "$\\therefore\\cos A=\\dfrac{AC}{AB}=\\dfrac{3}{5}$（锐角余弦的定义）"
        ],
        "why": "余弦是邻边比斜边，对准 $\\angle A$ 找 $\\angle A$ 的邻边 $AC$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore\\cos A=\\dfrac{AC}{AB}=\\dfrac{3}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$\\dfrac{4}{5}$ 是 $\\dfrac{BC}{AB}$，这是 $\\sin A$（对边比斜边），把余弦和正弦弄混了。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$\\dfrac{3}{4}$ 是 $\\dfrac{AC}{BC}$，这是 $\\angle A$ 的邻边比对边（即 $\\tan B$），分母用成了直角边而不是斜边。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$\\dfrac{4}{3}$ 是 $\\dfrac{BC}{AC}$，这是 $\\tan A$（对边比邻边），把余弦和正切弄混了。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\angle A$ 的邻边是 $AC=3$，斜边是 $AB=5$，余弦值等于 $\\dfrac{3}{5}$。"
      }
    ],
    "pitfalls": [
      "把 $\\cos A$ 记成“对边比斜边”，用 $BC$ 除以 $AB$ 会错选 A。"
    ],
    "summary": "求锐角三角函数：先确认直角顶点找出斜边，再分清所求角的对边与邻边，按“正弦对斜、余弦邻斜、正切对邻”代入。"
  },
  "5": {
    "answer": "A",
    "knowledge": [
      {
        "name": "三角形内角和定理",
        "content": "三角形三个内角的和等于 $180^\\circ$。已知三角形的两个角，求第三个角时用。"
      },
      {
        "name": "相似三角形的对应角相等",
        "content": "两个三角形相似时，对应角相等。用“$\\sim$”表示相似时，对应顶点写在相同的位置上。按字母顺序找对应角，不要只凭图形左右位置猜测。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle ABC\\sim\\triangle ADE$",
        "m": "第三个字母 $C$ 对应第三个字母 $E$，所以 $\\angle E$ 等于 $\\angle ACB$，不等于 $\\angle ABC$。",
        "at": [
          [
            2,
            "$\\because\\triangle ABC\\sim\\triangle ADE$"
          ]
        ]
      },
      {
        "q": "$\\angle A=60^\\circ$，$\\angle ABC=45^\\circ$",
        "m": "已知 $\\triangle ABC$ 的两个内角，可以算出第三个内角 $\\angle ACB$。",
        "at": [
          [
            1,
            "$\\therefore\\angle ACB=180^\\circ-\\angle A-\\angle ABC=180^\\circ-60^\\circ-45^\\circ=75^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle E=$",
        "m": "先求与 $\\angle E$ 对应的 $\\angle ACB$。"
      }
    ],
    "idea": "先在 $\\triangle ABC$ 中用三角形内角和求出 $\\angle ACB$，再按相似的字母顺序得出 $\\angle E=\\angle ACB$。",
    "steps": [
      {
        "title": "在 $\\triangle ABC$ 中求 $\\angle ACB$",
        "work": [
          "在 $\\triangle ABC$ 中，$\\angle A=60^\\circ$，$\\angle ABC=45^\\circ$",
          "$\\therefore\\angle ACB=180^\\circ-\\angle A-\\angle ABC=180^\\circ-60^\\circ-45^\\circ=75^\\circ$（三角形内角和定理）"
        ],
        "why": "两个已知角都在 $\\triangle ABC$ 中，先把 $\\triangle ABC$ 剩下的角算出来。"
      },
      {
        "title": "由相似对应顶点求 $\\angle E$",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle ADE$",
          "$\\therefore\\angle E=\\angle ACB=75^\\circ$（相似三角形的对应角相等）"
        ],
        "why": "在 $\\triangle ABC\\sim\\triangle ADE$ 中，点 $C$ 与点 $E$ 都排在第三位，是对应顶点。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore\\angle E=\\angle ACB=75^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "点 $E$ 与点 $C$ 对应，$\\angle E=\\angle ACB=180^\\circ-60^\\circ-45^\\circ=75^\\circ$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $180^\\circ-60^\\circ-45^\\circ=120^\\circ-45^\\circ$ 错退位算成了 $65^\\circ$，正确差值是 $75^\\circ$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$60^\\circ$ 是 $\\angle A$ 的度数，不是 $\\angle E$ 的度数。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "只看题图里 $B$、$E$ 同在右侧边上，把 $\\angle E$ 错当成与 $\\angle ABC$ 对应。按 $\\triangle ABC\\sim\\triangle ADE$，与 $\\angle ABC$ 对应的是 $\\angle D$。"
      }
    ],
    "pitfalls": [
      "不按相似记号的字母顺序找对应角，看到题图中点 $B$ 和点 $E$ 在同一条边上就误以为 $\\angle E=\\angle ABC=45^\\circ$，会错选 D。"
    ],
    "summary": "遇到用“$\\sim$”写出的相似三角形，一律按字母排列顺序一一对应找等角，不要凭肉眼看同侧位置。"
  },
  "6": {
    "answer": "D",
    "knowledge": [
      {
        "name": "反比例函数的解析式与图象性质",
        "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$），有 $k=xy$。当 $k>0$ 时，双曲线在第一、三象限，在每个象限内 $y$ 随 $x$ 增大而减小；当 $k<0$ 时，双曲线在第二、四象限，在每个象限内 $y$ 随 $x$ 增大而增大。判断反比例函数图象与增减性时用。"
      }
    ],
    "keys": [
      {
        "q": "双曲线 $y=\\frac{k}{x}$",
        "m": "求出比例系数 $k$ 的正负号，就能判断象限和增减性。",
        "at": [
          [
            2,
            "$\\because k=-2<0$"
          ]
        ]
      },
      {
        "q": "经过点 $(1, -2)$",
        "m": "把 $x=1$、$y=-2$ 代入 $y=\\dfrac{k}{x}$，就能确定比例系数 $k$ 的值。",
        "at": [
          [
            1,
            "$k=1\\times(-2)=-2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下面说法错误的是",
        "m": "本题要选说法不对的那一项，先在题旁标注“选错”，再逐项核对。"
      }
    ],
    "idea": "先把点 $(1,-2)$ 代入求出 $k$，得到解析式 $y=-\\dfrac{2}{x}$，再逐条检验四项说法的正误。",
    "steps": [
      {
        "title": "求反比例函数的解析式",
        "work": [
          "$\\because$ 双曲线 $y=\\dfrac{k}{x}$ 经过点 $(1,-2)$",
          "$\\therefore -2=\\dfrac{k}{1}$（把 $x=1$，$y=-2$ 代入解析式）",
          "$k=1\\times(-2)=-2$",
          "$\\therefore$ 双曲线的解析式为 $y=-\\dfrac{2}{x}$"
        ],
        "why": "四个选项都要用到解析式和 $k$ 的正负号，先算出 $k$。"
      },
      {
        "title": "检验解析式、象限与增减性",
        "work": [
          "把 $x=-1$ 代入 $y=-\\dfrac{2}{x}$，得 $y=-\\dfrac{2}{-1}=2$，所以点 $(-1,2)$ 在双曲线上",
          "$\\because k=-2<0$",
          "$\\therefore$ 双曲线在第二、四象限，且在每个象限内 $y$ 随 $x$ 的增大而增大（反比例函数的图象与性质）",
          "因此当 $x<0$ 时（第二象限内），$y$ 随 $x$ 增大而增大，D 说法错误"
        ],
        "why": "$k<0$ 时的增减性与 $k>0$ 相反，记住“$k<0$ 在二、四象限，各象限内上升（随 $x$ 增大而增大）”。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "D 说法错误"
    ],
    "check": "在 $x<0$ 这一支上取两个具体数检验：当 $x=-2$ 时，$y=-\\dfrac{2}{-2}=1$；当 $x=-1$ 时，$y=-\\dfrac{2}{-1}=2$。$x$ 从 $-2$ 增大到 $-1$，$y$ 从 $1$ 增大到 $2$，确实是随 $x$ 增大而增大，所以 D 错了。",
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "把 $(1,-2)$ 代入得 $k=-2$，解析式确实为 $y=-\\dfrac{2}{x}$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "把 $x=-1$ 代入 $y=-\\dfrac{2}{x}$ 得 $y=2$，点 $(-1,2)$ 确实在双曲线上。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "比例系数 $k=-2<0$，双曲线的两支确实位于第二、四象限。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $k<0$ 和 $k>0$ 的增减性记反了。当 $k=-2<0$ 且 $x<0$ 时，$y$ 随 $x$ 增大而增大，不是减小。"
      }
    ],
    "pitfalls": [
      "看到 $k=-2$ 带有负号，误以为“负号就表示减小”，其实 $k<0$ 时在每个象限内 $y$ 随 $x$ 增大而增大。"
    ],
    "summary": "判断反比例函数的增减性时，记不住规律就直接在对应象限里代两个 $x$ 值算一算大小变化，最不容易错。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "勾股定理及其逆定理",
        "content": "直角三角形两直角边的平方和等于斜边的平方；反过来，若三角形三边满足 $a^2+b^2=c^2$，则边 $c$ 所对的角是直角。在网格中求边长和证明垂直时用。"
      },
      {
        "name": "锐角的正切",
        "content": "在直角三角形中，一个锐角的正切等于这个锐角的对边与邻边的比，即 $\\tan A=\\dfrac{\\angle A\\text{的对边}}{\\angle A\\text{的邻边}}$。把待求锐角放进直角三角形后再求比值。"
      }
    ],
    "keys": [
      {
        "q": "每个小正方形的边长为 $1$",
        "m": "利用小正方形的格线，可以用勾股定理算出任意两个格点之间的距离。",
        "at": [
          [
            1,
            "$BD=\\sqrt{1^2+1^2}=\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "点 $A$，$B$，$C$ 均在格点上",
        "m": "线段 $AC$ 恰好穿过小正方形的对角线，可以在 $AC$ 上找到格点 $D$ 构造直角三角形。",
        "at": [
          [
            1,
            "在网格中取线段 $AC$ 上位于点 $B$ 左上方的格点 $D$"
          ]
        ]
      },
      {
        "q": "从点 $A$ 到点 $C$ 沿右上方经过 $3$ 个小正方形的对角线，点 $B$ 在点 $A$ 右 $3$ 格、上 $1$ 格处",
        "src": "题图",
        "m": "点 $D$ 在点 $A$ 右 $2$ 格、上 $2$ 格处，也是点 $B$ 左 $1$ 格、上 $1$ 格处。",
        "at": [
          [
            1,
            "$AD=\\sqrt{2^2+2^2}=2\\sqrt{2}$"
          ],
          [
            1,
            "$AB=\\sqrt{3^2+1^2}=\\sqrt{10}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\tan A$ 的值",
        "m": "先构造含 $\\angle A$ 的直角三角形，再用对边除以邻边。"
      }
    ],
    "idea": "题中 $\\triangle ABC$ 不是直角三角形，在边 $AC$ 上找格点 $D$ 连接 $BD$，先用勾股定理的逆定理证明 $\\angle ADB=90^\\circ$，再在 $\\mathrm{Rt}\\triangle ABD$ 中求 $\\tan A$。",
    "steps": [
      {
        "title": "构造格点三角形 $\\triangle ABD$ 并算三边长",
        "work": [
          "在网格中取线段 $AC$ 上位于点 $B$ 左上方的格点 $D$，连接 $BD$（图中红色虚线）",
          "在网格小直角三角形中，由勾股定理得：",
          "$BD=\\sqrt{1^2+1^2}=\\sqrt{2}$（$D$ 在 $B$ 左 $1$ 格、上 $1$ 格）",
          "$AD=\\sqrt{2^2+2^2}=2\\sqrt{2}$（$D$ 在 $A$ 右 $2$ 格、上 $2$ 格）",
          "$AB=\\sqrt{3^2+1^2}=\\sqrt{10}$（$B$ 在 $A$ 右 $3$ 格、上 $1$ 格）"
        ],
        "why": "$\\triangle ABC$ 本身没有直角，无法直接套用正切定义，要在边 $AC$ 上找格点作垂线。"
      },
      {
        "title": "证明 $\\angle ADB=90^\\circ$ 并求 $\\tan A$",
        "work": [
          "$BD^2+AD^2=(\\sqrt{2})^2+(2\\sqrt{2})^2=2+8=10$",
          "$AB^2=(\\sqrt{10})^2=10$",
          "$\\therefore BD^2+AD^2=AB^2$",
          "$\\therefore\\angle ADB=90^\\circ$（勾股定理的逆定理）",
          "在 $\\mathrm{Rt}\\triangle ABD$（图中橙色区域）中，$\\tan A=\\dfrac{BD}{AD}=\\dfrac{\\sqrt{2}}{2\\sqrt{2}}=\\dfrac{1}{2}$"
        ],
        "why": "先用三边平方关系严格确认 $\\angle ADB=90^\\circ$，再用 $\\angle A$ 的对边 $BD$ 比邻边 $AD$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\tan A=\\dfrac{BD}{AD}=\\dfrac{\\sqrt{2}}{2\\sqrt{2}}=\\dfrac{1}{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$\\dfrac{\\sqrt{5}}{5}$ 等于 $\\dfrac{\\sqrt{2}}{\\sqrt{10}}=\\dfrac{BD}{AB}$，这是 $\\sin A$ 的值，不是 $\\tan A$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "在 $\\mathrm{Rt}\\triangle ABD$ 中，$\\angle A$ 的对边 $BD=\\sqrt{2}$，邻边 $AD=2\\sqrt{2}$，比值为 $\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$2$ 等于 $\\dfrac{AD}{BD}$，把 $\\angle A$ 的对边和邻边写反了。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{\\sqrt{10}}{5}$ 等于 $\\dfrac{2}{\\sqrt{10}}=\\dfrac{BC}{AB}$，误把不是直角的 $\\triangle ABC$ 当成直角三角形直接相除了。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><polygon points=\"100,280 280,220 220,160\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"40\" y1=\"340\" x2=\"340\" y2=\"340\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"340\" x2=\"40\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"280\" x2=\"340\" y2=\"280\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100\" y1=\"340\" x2=\"100\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"220\" x2=\"340\" y2=\"220\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160\" y1=\"340\" x2=\"160\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"160\" x2=\"340\" y2=\"160\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220\" y1=\"340\" x2=\"220\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"100\" x2=\"340\" y2=\"100\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"280\" y1=\"340\" x2=\"280\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"40\" x2=\"340\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"340\" y1=\"340\" x2=\"340\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"100,280 280,220 280,100\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"280\" y1=\"220\" x2=\"220\" y2=\"160\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"212.93,167.07 220,174.14 227.07,167.07\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"100\" cy=\"280\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"84\" y=\"294\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"280\" cy=\"220\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"288\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"280\" cy=\"100\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"288\" y=\"96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"220\" cy=\"160\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"204\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
        "caption": "取格点 $D$ 连接 $BD$，构造直角三角形 $ABD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "连接格点 $B$、$D$ 得高 $BD$，$BD\\perp AC$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "构造的 $\\mathrm{Rt}\\triangle ABD$，用于求 $\\tan A$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没有检查 $\\triangle ABC$ 是否为直角三角形，直接拿 $BC$ 和 $AB$ 相除，会错选 D。",
      "求 $\\tan A$ 时把邻边 $AD$ 写在分子、对边 $BD$ 写在分母，会错选 C。"
    ],
    "summary": "网格中求非直角三角形里锐角的三角函数值，先在格点上连线构造直角三角形，并用勾股定理逆定理确认直角。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "反比例函数的特征",
        "content": "反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）中自变量 $x$ 不能取 $0$，双曲线不与坐标轴相交，且图象上任意一点横、纵坐标的乘积都等于同一个非零常数 $k$。判断图象是不是反比例函数时用。"
      },
      {
        "name": "半衰期的规律",
        "content": "每经过 $1$ 个半衰期，放射性物质所剩的质量就变成原来的 $\\dfrac{1}{2}$。经过 $n$ 个半衰期，所剩质量变成原来的 $\\left(\\dfrac{1}{2}\\right)^n$。根据质量变化求所需时间时用。"
      }
    ],
    "keys": [
      {
        "q": "质量减为原来的一半所用的时间是一个不变的量，我们把这个时间称为放射性物质的半衰期",
        "m": "只要看质量从 $m_0$ 降到 $\\dfrac{1}{2}m_0$ 用了多少年，就知道半衰期。",
        "at": [
          [
            1,
            "质量从 $m_0$ 减为原来的一半 $\\dfrac{1}{2}m_0$ 用了 $1620$ 年"
          ]
        ]
      },
      {
        "q": "图象经过 $(0,m_0)$、$(1620,\\dfrac{1}{2}m_0)$、$(3240,\\dfrac{1}{4}m_0)$、$(4860,\\dfrac{1}{8}m_0)$",
        "src": "题图",
        "m": "从这四个点可以直接读出半衰期，也能验证图象不是反比例函数。",
        "at": [
          [
            1,
            "时间为 $0$ 年时质量是 $m_0$"
          ],
          [
            2,
            "曲线与纵轴相交于点 $(0,m_0)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列说法正确的是",
        "m": "先确定半衰期，再把四个选项逐项计算核对。"
      }
    ],
    "idea": "先从图象上读出镭的半衰期是 $1620$ 年，再用“每过 $1620$ 年质量减半”和反比例函数的特征逐项检验四个选项。",
    "steps": [
      {
        "title": "从图象读出半衰期，判断 C",
        "work": [
          "看题图：时间为 $0$ 年时质量是 $m_0$，时间为 $1620$ 年时质量是 $\\dfrac{1}{2}m_0$",
          "时间再增加 $1620$ 年到 $3240$ 年时，质量减半为 $\\dfrac{1}{4}m_0$；再增加 $1620$ 年到 $4860$ 年时，质量减半为 $\\dfrac{1}{8}m_0$",
          "$\\therefore$ 质量从 $m_0$ 减为原来的一半 $\\dfrac{1}{2}m_0$ 用了 $1620$ 年，镭的半衰期是 $1620$ 年",
          "所以 C 正确"
        ],
        "why": "半衰期就是质量减为原来一半的时间，对照横轴与纵轴的虚线就能直接读出。"
      },
      {
        "title": "逐一验证 A、B、D",
        "work": [
          "检验 A：曲线与纵轴相交于点 $(0,m_0)$，而反比例函数图象不能与坐标轴相交；且 $1620\\times\\dfrac{1}{2}m_0=810m_0$，$4860\\times\\dfrac{1}{8}m_0=607.5m_0$，横纵坐标之积不相等，所以不是反比例函数图象，A 错误",
          "检验 B：$\\dfrac{1}{8}m_0\\to\\dfrac{1}{16}m_0\\to\\dfrac{1}{32}m_0$，一共减半 $2$ 次，需 $2\\times1620=3240$（年），不是 $6480$ 年，B 错误",
          "检验 D：$64\\text{mg}\\to32\\text{mg}\\to16\\text{mg}\\to8\\text{mg}\\to4\\text{mg}$，一共减半 $4$ 次，需 $4\\times1620=6480$（年），不是 $8100$ 年，D 错误"
        ],
        "why": "把每次减半都写出来数次数，就不会把次数数多或算错。"
      }
    ],
    "crux": 2,
    "end": [
      1,
      "所以 C 正确"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "图象经过纵轴上的点 $(0,m_0)$，且 $(1620,\\dfrac{1}{2}m_0)$ 与 $(4860,\\dfrac{1}{8}m_0)$ 横纵坐标的乘积分别为 $810m_0$ 和 $607.5m_0$，不相等，不是反比例函数。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "由 $\\dfrac{1}{8}m_0$ 缩减到 $\\dfrac{1}{32}m_0$ 只需减半 $2$ 次，用时 $2\\times1620=3240$ 年。误把 $32\\div8=4$ 当成 $4$ 个半衰期才会算出 $4\\times1620=6480$ 年。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "每经过 $1620$ 年，镭的剩余质量恰好变为原来的一半，半衰期就是 $1620$ 年。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$64\\text{mg}$ 减半 $4$ 次就到 $4\\text{mg}$，用时 $4\\times1620=6480$ 年。把 $64,32,16,8,4$ 这 $5$ 个数错当成 $5$ 个半衰期才会算出 $5\\times1620=8100$ 年。"
      }
    ],
    "pitfalls": [
      "看到曲线从左上往右下弯曲，就凭感觉当成反比例函数，忽略了这条曲线与纵轴相交这一关键区别。",
      "计算缩减次数时，直接拿两个数的比值（如 $32\\div8=4$）乘半衰期，忘记了每次减半是除以 $2$，要数“减半了几次”。"
    ],
    "summary": "做半衰期问题时，写出每一次除以 $2$ 的质量链条，数清一共经历了几个箭头（几次减半），再乘一个半衰期的时间。"
  },
  "9": {
    "answer": "B",
    "knowledge": [
      {
        "name": "等腰直角三角形的性质",
        "content": "等腰直角三角形的两个锐角都是 $45^\\circ$，斜边长是直角边长的 $\\sqrt{2}$ 倍；反过来，斜边上的高等于斜边的一半。正方形内斜置 $45^\\circ$ 的图形求边长时用。"
      },
      {
        "name": "正方形的对角线",
        "content": "边长为 $a$ 的正方形，对角线长为 $\\sqrt{2}a$，且对角线平分每个直角（与边成 $45^\\circ$ 角）。"
      }
    ],
    "keys": [
      {
        "q": "正方形纸板边长为 $10$ 分米",
        "m": "大正方形的对角线长就是 $10\\sqrt{2}$ 分米。",
        "at": [
          [
            3,
            "$AC=\\sqrt{10^2+10^2}=10\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "正方体展开图由 $6$ 个全等小正方形斜放在大正方形内，主排有 $4$ 个小正方形，右侧和下侧各接 $1$ 个小正方形，顶点紧贴大正方形四边",
        "src": "题图",
        "m": "右侧相邻两个小正方形与大正方形右边围出等腰直角三角形，说明展开图与大正方形边成 $45^\\circ$ 角。",
        "at": [
          [
            1,
            "右侧相邻两个小正方形的边与边 $CD$ 围成的三角形（图中蓝色区域）两条直角边都等于 $x$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "礼品盒的边长",
        "m": "设每个小正方形的边长为 $x$ 分米，用 $x$ 表示大正方形的对角线 $AC$，列方程求 $x$。"
      }
    ],
    "idea": "给大正方形标字母 $ABCD$ 并连对角线 $AC$。先说明小正方形各边与大正方形边成 $45^\\circ$ 角，再把对角线 $AC$ 拆成首尾两个等腰直角三角形的高和中间 $4$ 个小正方形的边长，列方程求解。",
    "steps": [
      {
        "title": "说明展开图与大正方形边成 $45^\\circ$ 角",
        "work": [
          "设正方体礼品盒的棱长（即每个小正方形的边长）为 $x$ 分米，大正方形记为 $ABCD$",
          "右侧相邻两个小正方形的边与边 $CD$ 围成的三角形（图中蓝色区域）两条直角边都等于 $x$，该顶点处相邻三个小正方形各占 $90^\\circ$，所以剩余夹角为 $360^\\circ-3\\times90^\\circ=90^\\circ$",
          "$\\therefore$ 蓝色三角形是等腰直角三角形，两个锐角都是 $45^\\circ$",
          "由此可知展开图中所有小正方形的边与大正方形的四条边都成 $45^\\circ$ 角"
        ],
        "why": "先说明斜放的角度一定是 $45^\\circ$，后面的等腰直角三角形才有依据。"
      },
      {
        "title": "沿对角线 $AC$ 用 $x$ 表示长度",
        "work": [
          "连接大正方形的对角线 $AC$（图中红色虚线），交左上角小正方形的边 $EF$ 于点 $M$，交右下角小正方形的边 $GH$ 于点 $N$",
          "$\\because$ 大正方形中 $\\angle A=90^\\circ$，且边 $EF$ 与 $AD$ 成 $45^\\circ$ 角",
          "$\\therefore\\triangle AEF$（图中左上角橙色区域）是等腰直角三角形，斜边 $EF=x$",
          "又 $\\because$ 正方形对角线 $AC$ 平分 $\\angle A$，即 $\\angle FAM=45^\\circ$",
          "$\\therefore AM\\perp EF$，且 $AM=\\dfrac{1}{2}EF=\\dfrac{1}{2}x$（等腰直角三角形斜边上的高等于斜边的一半）",
          "在正方形 $ABCD$ 右下角，$\\angle C=90^\\circ$，边 $GH$ 与 $BC$ 成 $45^\\circ$ 角，且 $AC$ 平分 $\\angle C$，所以右下角橙色区域 $\\triangle CGH$ 也是斜边为 $x$ 的等腰直角三角形，得 $CN\\perp GH$ 且 $CN=\\dfrac{1}{2}x$",
          "线段 $MN$ 垂直穿过中间排成一列的 $4$ 个小正方形，长度为 $4x$",
          "$\\therefore AC=AM+MN+CN=\\dfrac{1}{2}x+4x+\\dfrac{1}{2}x=5x$"
        ],
        "why": "沿对角线 $AC$ 看过去，正好垂直穿过这排 $4$ 个小正方形，首尾各多出半个边长，总长就是 $5x$。"
      },
      {
        "title": "列方程求出 $x$",
        "work": [
          "在正方形 $ABCD$ 中，边长为 $10$ 分米，由勾股定理得：",
          "$AC=\\sqrt{10^2+10^2}=10\\sqrt{2}$（分米）",
          "$\\therefore 5x=10\\sqrt{2}$",
          "$x=2\\sqrt{2}$（分米）（两边都除以 $5$）"
        ],
        "why": "用两种办法表示出同一条对角线 $AC$ 的长，就能列出方程求 $x$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$x=2\\sqrt{2}$"
    ],
    "check": "用大正方形的宽（边长 $10$）反过来验：每个小正方形沿水平方向的投影宽为 $\\dfrac{\\sqrt{2}}{2}x$，从最左端 $E$ 到最右端 $H$ 一共跨过 $5$ 条边，总宽度为 $5\\times\\dfrac{\\sqrt{2}}{2}\\times2\\sqrt{2}=5\\times2=10$ 分米，与边长 $10$ 分米完全相符。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把大正方形的边长 $10$ 直接除以 $5$ 得到 $2$，忘了 $5x$ 对应的是对角线长 $10\\sqrt{2}$，不是边长 $10$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "由对角线关系 $5x=10\\sqrt{2}$ 解得 $x=2\\sqrt{2}$ 分米。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把边长 $10$ 直接除以中间一排的 $4$ 个小正方形得到 $2.5$，既没有斜着算对角线，又漏算了首尾两个直角三角形。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若边长为 $3$ 分米，则需要大正方形对角线长 $5\\times3=15$ 分米，而 $10\\sqrt{2}\\approx14.14<15$，纸板不够裁。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 406.03\"><polygon points=\"49.15,55.19 49.15,115.53 109.49,55.19\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"350.85,356.88 290.51,356.88 350.85,296.54\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"350.85,175.86 290.51,236.2 350.85,296.54\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"49.15,55.19 49.15,356.88 350.85,356.88 350.85,55.19\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"49.15,115.53 109.49,175.86 169.83,115.53 109.49,55.19\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109.49,175.86 169.83,236.2 230.17,175.86 169.83,115.53\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"169.83,236.2 230.17,296.54 290.51,236.2 230.17,175.86\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"230.17,296.54 290.51,356.88 350.85,296.54 290.51,236.2\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"230.17,175.86 290.51,236.2 350.85,175.86 290.51,115.53\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109.49,296.54 169.83,356.88 230.17,296.54 169.83,236.2\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.15\" y1=\"55.19\" x2=\"350.85\" y2=\"356.88\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"73.67,79.7 79.32,74.04 84.98,79.7\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"326.33,332.37 331.99,326.71 326.33,321.06\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"296.17,230.55 301.82,236.2 296.17,241.86\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"49.15\" cy=\"55.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.15\" y=\"53.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"49.15\" cy=\"356.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.15\" y=\"370.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"350.85\" cy=\"356.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"356.85\" y=\"370.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"350.85\" cy=\"55.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"356.85\" y=\"53.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"49.15\" cy=\"115.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.15\" y=\"120.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"109.49\" cy=\"55.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"105.49\" y=\"47.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"290.51\" cy=\"356.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"284.51\" y=\"372.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"350.85\" cy=\"296.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.85\" y=\"301.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"79.32\" cy=\"85.36\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"92\" y=\"88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"320.68\" cy=\"326.71\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"293\" y=\"336\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><text x=\"194\" y=\"47.19\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">10</text></svg>",
        "caption": "连接大正方形对角线 $AC$，拆成首尾两段高与中间 $4$ 个小正方形的边",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "大正方形对角线 $AC$，长 $10\\sqrt{2}$ 且等于 $5x$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "首尾两个等腰直角三角形，高 $AM=CN=\\dfrac{1}{2}x$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "右侧等腰直角三角形，说明斜放角为 $45^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $5x$ 错等于边长 $10$，算出 $x=2$ 而错选 A；画上对角线 $AC$ 就能看出 $5x$ 是对角线的长，不是边长。",
      "漏掉左上角和右下角两个小三角形的高 $AM$ 和 $CN$，误以为对角线只等于 $4x$。"
    ],
    "summary": "正方形内斜置 $45^\\circ$ 的网格图形求边长：优先沿大正方形的对角线把长度分段相加，再与大正方形对角线长 $\\sqrt{2}$ 倍边长建立方程。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "正方形的对角线性质",
        "content": "正方形的两条对角线互相垂直平分且相等，每一条对角线都把正方形的直角分成两个 $45^\\circ$ 角。当正方形的对角线在坐标轴上时，利用这一性质可以快速写出各顶点坐标。"
      },
      {
        "name": "线段中点坐标公式",
        "content": "平面直角坐标系中，两点 $E(x_1,y_1)$ 与 $F(x_2,y_2)$ 连线的中点坐标为 $\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)$。求边中点在反比例函数上的坐标时用。"
      },
      {
        "name": "反比例函数上点的坐标特征",
        "content": "点 $(x,y)$ 在双曲线 $y=\\dfrac{k}{x}$ 上，则 $xy=k$。代入中点坐标就能列出关于边长参数的方程。"
      }
    ],
    "keys": [
      {
        "q": "顶点 $D$、$F$ 在 $x$ 轴上",
        "m": "正方形 $DEFG$ 的对角线 $DF$ 在 $x$ 轴上，所以 $\\angle EDF=45^\\circ$，且对角线 $EG\\perp DF$。",
        "at": [
          [
            1,
            "$\\therefore\\angle EDF=45^\\circ$"
          ],
          [
            2,
            "连接正方形 $DEFG$ 的对角线 $EG$（图中红色虚线）交 $DF$ 于点 $H$"
          ]
        ]
      },
      {
        "q": "点 $C$ 在 $DE$ 边上",
        "m": "射线 $DC$ 就是射线 $DE$，因此 $\\angle CDP=\\angle EDF=45^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 点 $C$ 在 $DE$ 边上"
          ]
        ]
      },
      {
        "q": "$S_{\\text{正方形}ABCD}=2$",
        "m": "正方形 $ABCD$ 的边长 $AD=CD=\\sqrt{2}$，由此算出点 $A$、$D$、$C$ 的坐标。",
        "at": [
          [
            1,
            "$\\because S_{\\text{正方形}ABCD}=2$"
          ]
        ]
      },
      {
        "q": "经过点 $B$、$C$ 和边 $EF$ 的中点 $M$",
        "m": "先由点 $C$ 求出 $k$，再把中点 $M$ 的坐标代入 $xy=k$ 列方程。",
        "at": [
          [
            1,
            "$\\therefore k=2\\times1=2$"
          ],
          [
            3,
            "$\\because$ 点 $M$ 在双曲线 $y=\\dfrac{2}{x}$ 上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正方形 $DEFG$ 的面积",
        "m": "求出对角线一半的长 $m$，再用面积等于 $2m^2$ 算出面积。"
      }
    ],
    "idea": "先利用正方形 $DEFG$ 的对角线在 $x$ 轴上得出 $45^\\circ$ 角，求出点 $D$、$C$ 的坐标和 $k=2$；再设对角线 $DF=2m$，用 $m$ 表示中点 $M$ 的坐标，代入 $xy=2$ 求出 $m$ 进而得面积。",
    "steps": [
      {
        "title": "求点 $D$、$C$ 的坐标与 $k$ 的值",
        "work": [
          "$\\because$ 四边形 $DEFG$ 是正方形，对角线 $DF$ 在 $x$ 轴上",
          "$\\therefore\\angle EDF=45^\\circ$（正方形对角线平分直角）",
          "$\\because$ 点 $C$ 在 $DE$ 边上，且四边形 $ABCD$ 是正方形，$\\angle ADC=90^\\circ$",
          "$\\therefore\\angle ADO=180^\\circ-\\angle ADC-\\angle EDF=180^\\circ-90^\\circ-45^\\circ=45^\\circ$（平角是 $180^\\circ$）",
          "$\\because S_{\\text{正方形}ABCD}=2$",
          "$\\therefore AD=CD=\\sqrt{2}$（正方形面积等于边长的平方）",
          "在 $\\mathrm{Rt}\\triangle AOD$（图中左侧橙色区域）中，$\\angle AOD=90^\\circ$，$\\angle ADO=45^\\circ$",
          "$\\therefore OA=OD=AD\\cdot\\cos45^\\circ=\\sqrt{2}\\times\\dfrac{\\sqrt{2}}{2}=1$（等腰直角三角形两直角边相等及锐角余弦的定义），即 $D(1,0)$",
          "过点 $C$ 作 $CP\\perp x$ 轴于点 $P$（图中蓝色虚线），在 $\\mathrm{Rt}\\triangle DPC$（图中右侧橙色区域）中，$\\angle CDP=45^\\circ$，$CD=\\sqrt{2}$",
          "$\\therefore DP=CP=CD\\cdot\\cos45^\\circ=\\sqrt{2}\\times\\dfrac{\\sqrt{2}}{2}=1$（锐角余弦的定义）",
          "$\\therefore OP=OD+DP=1+1=2$，即点 $C$ 的坐标为 $(2,1)$",
          "$\\because$ 双曲线 $y=\\dfrac{k}{x}$ 经过点 $C(2,1)$",
          "$\\therefore k=2\\times1=2$，双曲线的解析式为 $y=\\dfrac{2}{x}$"
        ],
        "why": "只有先求出反比例函数的 $k$ 和点 $D$ 的横坐标，后面才能用未知数表示点 $M$ 并列方程。"
      },
      {
        "title": "用参数 $m$ 表示点 $E$、$F$ 与中点 $M$ 的坐标",
        "work": [
          "连接正方形 $DEFG$ 的对角线 $EG$（图中红色虚线）交 $DF$ 于点 $H$",
          "由正方形对角线互相垂直平分且相等，得 $EH\\perp DF$，$DH=HF=EH$",
          "设 $DH=m$（$m>0$），则 $HF=m$，$EH=m$，$DF=2m$",
          "$\\because D(1,0)$ 且点 $H$、$F$ 在 $x$ 轴正方向上",
          "$\\therefore H(1+m,\\ 0)$，$E(1+m,\\ m)$，$F(1+2m,\\ 0)$",
          "$\\because$ 点 $M$ 是边 $EF$ 的中点",
          "$\\therefore x_M=\\dfrac{(1+m)+(1+2m)}{2}=1+\\dfrac{3}{2}m$，$y_M=\\dfrac{m+0}{2}=\\dfrac{1}{2}m$（中点坐标公式）"
        ],
        "why": "设对角线的一半为 $m$，点 $E$、$F$ 的坐标都不带根号，算中点 $M$ 最省事。"
      },
      {
        "title": "代入双曲线求 $m$，再算正方形 $DEFG$ 的面积",
        "work": [
          "$\\because$ 点 $M$ 在双曲线 $y=\\dfrac{2}{x}$ 上",
          "$\\therefore\\left(1+\\dfrac{3}{2}m\\right)\\cdot\\dfrac{1}{2}m=2$",
          "$(2+3m)m=8$（两边都乘 $4$）",
          "$3m^2+2m-8=0$（展开并移项）",
          "$(3m-4)(m+2)=0$（因式分解）",
          "解得 $m_1=\\dfrac{4}{3}$，$m_2=-2$",
          "$\\because m>0$，$\\therefore m=\\dfrac{4}{3}$",
          "正方形 $DEFG$ 的面积等于两条对角线乘积的一半：",
          "$S_{\\text{正方形}DEFG}=\\dfrac{1}{2}\\cdot DF\\cdot EG=\\dfrac{1}{2}\\cdot 2m\\cdot 2m=2m^2=2\\times\\left(\\dfrac{4}{3}\\right)^2=\\dfrac{32}{9}$"
        ],
        "why": "把 $m$ 代回 $2m^2$ 直接得到面积，不用再绕路算边长 $DE$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$S_{\\text{正方形}DEFG}=\\dfrac{1}{2}\\cdot DF\\cdot EG=\\dfrac{1}{2}\\cdot 2m\\cdot 2m=2m^2=2\\times\\left(\\dfrac{4}{3}\\right)^2=\\dfrac{32}{9}$"
    ],
    "check": "核对点 $B$ 和点 $M$ 是否都在 $y=\\dfrac{2}{x}$ 上：点 $B$ 是点 $A(0,1)$ 向右移 $1$、向上移 $1$ 得到的，即 $B(1,2)$，满足 $1\\times2=2$；当 $m=\\dfrac{4}{3}$ 时，$E\\left(\\dfrac{7}{3},\\dfrac{4}{3}\\right)$，$F\\left(\\dfrac{11}{3},0\\right)$，中点 $M\\left(3,\\dfrac{2}{3}\\right)$，满足 $3\\times\\dfrac{2}{3}=2$，且点 $C(2,1)$ 确实在 $D(1,0)$ 与 $E\\left(\\dfrac{7}{3},\\dfrac{4}{3}\\right)$ 之间，全部吻合。",
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "由 $m=\\dfrac{4}{3}$ 得面积为 $2m^2=\\dfrac{32}{9}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若正方形 $DEFG$ 的面积为 $\\dfrac{10}{3}$，则由 $2m^2=\\dfrac{10}{3}$ 得 $m^2=\\dfrac{5}{3}$、$m=\\dfrac{\\sqrt{15}}{3}$，代入方程左边 $3m^2+2m-8=5+\\dfrac{2\\sqrt{15}}{3}-8=\\dfrac{2\\sqrt{15}}{3}-3\\ne0$，此时点 $M$ 不在双曲线上。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若面积为 $4$，则边长 $DE=2$、$m=\\sqrt{2}$，此时点 $M$ 横纵坐标之积为 $\\left(1+\\dfrac{3\\sqrt{2}}{2}\\right)\\cdot\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{2}}{2}+\\dfrac{3}{2}\\approx2.21\\ne2$，不在双曲线上。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若面积为 $\\dfrac{15}{4}$，则 $m^2=\\dfrac{15}{8}$，代回 $3m^2+2m-8$ 不等于 $0$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 412.63\"><polygon points=\"66.24,257.92 66.24,184.2 139.96,257.92\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"139.96,257.92 213.69,257.92 213.69,184.2\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"257.92\" x2=\"398\" y2=\"257.92\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"66.24\" y1=\"390.63\" x2=\"66.24\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,257.92 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M66.24,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"114.16,31.07 115.82,38.66 117.47,45.76 119.13,52.41 120.79,58.66 122.45,64.54 124.11,70.09 125.77,75.32 127.43,80.27 129.09,84.96 130.75,89.41 132.4,93.63 134.06,97.65 135.72,101.47 137.38,105.12 139.04,108.6 140.7,111.93 142.36,115.11 144.02,118.16 145.67,121.08 147.33,123.88 148.99,126.56 150.65,129.14 152.31,131.63 153.97,134.01 155.63,136.31 157.29,138.53 158.95,140.66 160.6,142.73 162.26,144.72 163.92,146.64 165.58,148.5 167.24,150.29 168.9,152.03 170.56,153.72 172.22,155.35 173.87,156.93 175.53,158.46 177.19,159.95 178.85,161.39 180.51,162.79 182.17,164.15 183.83,165.48 185.49,166.76 187.15,168.01 188.8,169.23 190.46,170.41 192.12,171.57 193.78,172.69 195.44,173.78 197.1,174.85 198.76,175.89 200.42,176.9 202.07,177.89 203.73,178.86 205.39,179.8 207.05,180.72 208.71,181.62 210.37,182.5 212.03,183.36 213.69,184.2 215.35,185.02 217,185.82 218.66,186.6 220.32,187.37 221.98,188.12 223.64,188.86 225.3,189.58 226.96,190.28 228.62,190.97 230.27,191.65 231.93,192.31 233.59,192.97 235.25,193.6 236.91,194.23 238.57,194.84 240.23,195.44 241.89,196.03 243.55,196.61 245.2,197.18 246.86,197.74 248.52,198.29 250.18,198.82 251.84,199.35 253.5,199.87 255.16,200.38 256.82,200.88 258.47,201.37 260.13,201.86 261.79,202.33 263.45,202.8 265.11,203.26 266.77,203.71 268.43,204.16 270.09,204.59 271.75,205.02 273.4,205.45 275.06,205.86 276.72,206.27 278.38,206.68 280.04,207.08 281.7,207.47 283.36,207.85 285.02,208.23 286.67,208.61 288.33,208.98 289.99,209.34 291.65,209.7 293.31,210.05 294.97,210.4 296.63,210.74 298.29,211.07 299.95,211.41 301.6,211.73 303.26,212.06 304.92,212.38 306.58,212.69 308.24,213 309.9,213.31 311.56,213.61 313.22,213.91 314.87,214.2 316.53,214.49 318.19,214.78 319.85,215.06 321.51,215.34 323.17,215.61 324.83,215.88 326.49,216.15 328.15,216.42 329.8,216.68 331.46,216.93 333.12,217.19 334.78,217.44 336.44,217.69 338.1,217.93 339.76,218.18 341.42,218.42 343.07,218.65 344.73,218.89 346.39,219.12 348.05,219.35 349.71,219.57 351.37,219.8 353.03,220.02 354.69,220.23 356.35,220.45 358,220.66 359.66,220.87 361.32,221.08 362.98,221.29 364.64,221.49 366.3,221.69 367.96,221.89 369.62,222.09 371.27,222.28 372.93,222.48 374.59,222.67 376.25,222.86 377.91,223.04 379.57,223.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"66.24,184.2 139.96,110.47 213.69,184.2 139.96,257.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"139.96,257.92 238.26,159.62 336.56,257.92 238.26,356.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.69\" y1=\"184.2\" x2=\"213.69\" y2=\"257.92\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.26\" y1=\"159.62\" x2=\"238.26\" y2=\"356.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"275.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"74.24\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"52.24\" y=\"273.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"213.69,249.92 205.69,249.92 205.69,257.92\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"238.26,249.92 246.26,249.92 246.26,257.92\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"66.24\" cy=\"184.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.24\" y=\"188.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"139.96\" cy=\"110.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"145.96\" y=\"104.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"213.69\" cy=\"184.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"209.69\" y=\"174.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"139.96\" cy=\"257.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"127.96\" y=\"273.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"238.26\" cy=\"159.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.26\" y=\"153.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"336.56\" cy=\"257.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"342.56\" y=\"272.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"238.26\" cy=\"356.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"244.26\" y=\"366.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"213.69\" cy=\"257.92\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"207.69\" y=\"273.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"238.26\" cy=\"257.92\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"243.26\" y=\"272.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"287.41\" cy=\"208.77\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"293.41\" y=\"202.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
        "caption": "作 $CP\\perp x$ 轴求点 $C$ 坐标，连对角线 $EG$ 表示中点 $M$ 的坐标",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "过点 $C$ 作 $CP\\perp x$ 轴于 $P$，求得 $C(2,1)$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "对角线 $EG$ 交 $DF$ 于 $H$，$DH=HF=EH=m$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等腰直角三角形 $AOD$ 与 $DPC$，直角边均为 $1$"
          }
        ]
      }
    ],
    "pitfalls": [
      "算出 $m=\\dfrac{4}{3}$ 后误把 $m^2=\\dfrac{16}{9}$ 当成正方形面积，忘记正方形面积是 $2m^2$（因为边长 $DE=\\sqrt{2}m$）。",
      "求点 $M$ 坐标时漏掉点 $D$ 的横坐标 $1$，把 $E$ 错写成 $(m,m)$、$F$ 错写成 $(2m,0)$。"
    ],
    "summary": "正方形与反比例函数综合题：利用对角线在坐标轴上的 $45^\\circ$ 角，设对角线一半为参数 $m$ 表示关键点坐标，再代入 $xy=k$ 列一元二次方程。"
  },
  "11": {
    "answer": "30",
    "knowledge": [
      {
        "name": "特殊角的锐角三角函数值",
        "content": "$\\sin30^\\circ=\\dfrac{1}{2}$，$\\sin45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\sin60^\\circ=\\dfrac{\\sqrt{3}}{2}$。已知锐角的正弦值反求角度时直接对照记忆。"
      }
    ],
    "keys": [
      {
        "q": "$\\alpha$ 为锐角",
        "m": "$\\alpha$ 在 $0^\\circ$ 到 $90^\\circ$ 之间，对应的正弦值与角度一一对应。",
        "at": [
          [
            1,
            "$\\because\\alpha$ 为锐角"
          ]
        ]
      },
      {
        "q": "$\\sin\\alpha=\\frac{1}{2}$",
        "m": "记住特殊角三角函数值：$\\sin30^\\circ=\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "$\\sin\\alpha=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\alpha=$________$^\\circ$",
        "m": "横线后面已经印了符号“$^\\circ$”，横线上只需填数字 $30$。"
      }
    ],
    "idea": "直接根据特殊角的正弦值 $\\sin30^\\circ=\\dfrac{1}{2}$ 写出 $\\alpha$。",
    "steps": [
      {
        "title": "对照特殊角正弦值写出角度",
        "work": [
          "$\\because\\alpha$ 为锐角",
          "又 $\\sin\\alpha=\\dfrac{1}{2}$，且 $\\sin30^\\circ=\\dfrac{1}{2}$",
          "$\\therefore\\alpha=30^\\circ$",
          "横线后已有度号，故填 $30$"
        ],
        "why": "在锐角范围内，正弦值为 $\\dfrac{1}{2}$ 的角只有 $30^\\circ$。"
      }
    ],
    "end": [
      1,
      "故填 $30$"
    ],
    "pitfalls": [
      "把 $\\sin30^\\circ=\\dfrac{1}{2}$ 和 $\\cos60^\\circ=\\dfrac{1}{2}$ 记混，错填 $60$。",
      "没有注意横线后面已经有“$^\\circ$”，多写一次度号。"
    ],
    "summary": "熟记 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的正弦、余弦、正切值，填角度时留意题干横线后是否已带度号。"
  },
  "12": {
    "answer": "$\\dfrac{5}{7}$",
    "knowledge": [
      {
        "name": "设 $k$ 法求比例式的值",
        "content": "遇到连等比 $\\dfrac{x}{a}=\\dfrac{y}{b}=\\dfrac{z}{c}$ 时，设它们的比值都等于 $k$（$k\\ne0$），得到 $x=ak$、$y=bk$、$z=ck$，代入所求分式后约去 $k$ 即可求值。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{x}{2}=\\frac{y}{3}=\\frac{z}{4}$",
        "m": "三个比相等，设它们都等于同一个非零数 $k$，把 $x$、$y$、$z$ 都用 $k$ 表示。",
        "at": [
          [
            1,
            "设 $\\dfrac{x}{2}=\\dfrac{y}{3}=\\dfrac{z}{4}=k$（$k\\ne0$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{x+y}{y+z}$ 的值",
        "m": "把用 $k$ 表示的 $x$、$y$、$z$ 代入，合并同类项后约去 $k$。"
      }
    ],
    "idea": "用设 $k$ 法把 $x$、$y$、$z$ 分别写成 $2k$、$3k$、$4k$，再代入所求分式约去 $k$。",
    "steps": [
      {
        "title": "设比值为 $k$，表示 $x$、$y$、$z$",
        "work": [
          "设 $\\dfrac{x}{2}=\\dfrac{y}{3}=\\dfrac{z}{4}=k$（$k\\ne0$）",
          "$\\therefore x=2k$，$y=3k$，$z=4k$"
        ],
        "why": "题目有三个未知数，设成同一个 $k$ 的倍数后，分子和分母就能合并并约分。"
      },
      {
        "title": "代入分式并约去 $k$",
        "work": [
          "$\\dfrac{x+y}{y+z}=\\dfrac{2k+3k}{3k+4k}$（代入 $x=2k$，$y=3k$，$z=4k$）",
          "$=\\dfrac{5k}{7k}$（分子、分母分别合并同类项）",
          "$=\\dfrac{5}{7}$（分子、分母同时约去 $k$）"
        ],
        "why": "$k\\ne0$ 时可以直接约去 $k$，得到具体的数值。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=\\dfrac{5}{7}$"
    ],
    "check": "取一组特值 $x=2$、$y=3$、$z=4$，满足 $\\dfrac{2}{2}=\\dfrac{3}{3}=\\dfrac{4}{4}=1$，代入得 $\\dfrac{2+3}{3+4}=\\dfrac{5}{7}$，结果正确。",
    "pitfalls": [
      "不注意分子分母的字母，把 $\\dfrac{x+y}{y+z}$ 错算成 $\\dfrac{2+3}{2+4}=\\dfrac{5}{6}$。"
    ],
    "summary": "连等比求分式的值：一律设比值为 $k$，把各字母换成 $k$ 的倍数，代入合并后约去 $k$。"
  },
  "13": {
    "answer": "$\\dfrac{1}{2}$",
    "knowledge": [
      {
        "name": "等可能事件的概率公式",
        "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么事件 $A$ 发生的概率为 $P(A)=\\dfrac{m}{n}$。"
      }
    ],
    "keys": [
      {
        "q": "当染色体为 $XX$ 时，是女性",
        "m": "女孩对应的染色体组合是 $XX$，数出遗传图谱底部的 $XX$ 个数。",
        "at": [
          [
            1,
            "其中染色体为 $XX$（女孩）的有 $2$ 种"
          ]
        ]
      },
      {
        "q": "图谱底部给出子代染色体组合依次为 $XX$、$XY$、$XX$、$XY$",
        "src": "题图",
        "m": "一共有 $4$ 种等可能结果，其中 $XX$ 占 $2$ 种。",
        "at": [
          [
            1,
            "子代性染色体共有 $XX$、$XY$、$XX$、$XY$ 这 $4$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "是女孩的概率",
        "m": "用 $XX$ 的结果数除以总结果数 $4$，并约成最简分数。"
      }
    ],
    "idea": "从遗传图谱数出全部等可能的结果数和代表女孩的 $XX$ 结果数，相除即可。",
    "steps": [
      {
        "title": "由遗传图谱计算概率",
        "work": [
          "由性染色体遗传图谱可知，子代性染色体共有 $XX$、$XY$、$XX$、$XY$ 这 $4$ 种等可能的结果",
          "其中染色体为 $XX$（女孩）的有 $2$ 种",
          "$\\therefore P(\\text{生女孩})=\\dfrac{2}{4}=\\dfrac{1}{2}$"
        ],
        "why": "每条连线代表一种等可能组合，直接数出总个数和符合条件的个数相除。"
      }
    ],
    "end": [
      1,
      "$\\therefore P(\\text{生女孩})=\\dfrac{2}{4}=\\dfrac{1}{2}$"
    ],
    "pitfalls": [
      "把 $\\dfrac{2}{4}$ 没有约成最简分数 $\\dfrac{1}{2}$。"
    ],
    "summary": "用遗传图谱或树状图求概率：先数清所有等可能结果总数，再数清符合要求的结果数，相除后约分。"
  },
  "14": {
    "answer": "$10\\sqrt{5}$",
    "knowledge": [
      {
        "name": "坡度的定义",
        "content": "斜坡的坡度 $i$ 等于斜坡的铅直高度与水平宽度的比，即 $i=\\dfrac{\\text{铅直高度}}{\\text{水平宽度}}$。已知坡度和其中一个量，求另一个量时用。"
      },
      {
        "name": "勾股定理",
        "content": "斜坡的铅直高度、水平宽度和斜坡长度构成直角三角形的三条边，其中斜坡长度是斜边。"
      }
    ],
    "keys": [
      {
        "q": "坡度 $i=1:2$",
        "m": "铅直高度与水平宽度的比是 $1:2$，不是高度与斜坡长的比。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{10}{\\text{水平宽度}}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "离地面 $10$ 米高",
        "m": "铅直高度是 $10$ 米，由此先算出水平宽度。",
        "at": [
          [
            1,
            "铅直高度为 $10$ 米"
          ]
        ]
      },
      {
        "goal": true,
        "q": "物体所经过的路程",
        "m": "物体沿传送带斜坡移动，求的是直角三角形的斜边长。"
      }
    ],
    "idea": "先用坡度 $i=1:2$ 和铅直高度 $10$ 米求出水平宽度，再用勾股定理求出斜坡的长度。",
    "steps": [
      {
        "title": "由坡度求水平宽度",
        "work": [
          "$\\because$ 坡度 $i=\\dfrac{\\text{铅直高度}}{\\text{水平宽度}}=\\dfrac{1}{2}$，且铅直高度为 $10$ 米",
          "$\\therefore\\dfrac{10}{\\text{水平宽度}}=\\dfrac{1}{2}$",
          "水平宽度 $=10\\times2=20$（米）"
        ],
        "why": "坡度给的是两条直角边的比，先算出另一条直角边（水平宽度）。"
      },
      {
        "title": "用勾股定理求物体经过的斜坡路程",
        "work": [
          "斜坡长度 $=\\sqrt{10^2+20^2}$（勾股定理）",
          "$=\\sqrt{100+400}=\\sqrt{500}$",
          "$=10\\sqrt{5}$（米）（$\\sqrt{500}=\\sqrt{100\\times5}=10\\sqrt{5}$）"
        ],
        "why": "传送带沿着斜坡运行，路程就是斜边长，结果要化成最简二次根式。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=10\\sqrt{5}$"
    ],
    "pitfalls": [
      "把坡度 $i=1:2$ 错当成“铅直高度与斜坡长度的比”，直接用 $10\\times2=20$ 米当答案。",
      "把 $\\sqrt{500}$ 没有化简成最简二次根式 $10\\sqrt{5}$。"
    ],
    "summary": "坡度题牢记“坡度 = 竖直高 ÷ 水平宽”，先算两条直角边，再用勾股定理求斜坡长。"
  },
  "15": {
    "answer": "15",
    "knowledge": [
      {
        "name": "反比例函数比例系数 $k$ 的几何意义",
        "content": "过反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）图象上任意一点作坐标轴的垂线，这点、垂足与原点围成的直角三角形面积恒等于 $\\dfrac{1}{2}|k|$。求反比例函数图象围出的图形面积时用。"
      }
    ],
    "keys": [
      {
        "q": "过点 $P(4, 6)$ 分别作 $PC\\perp x$ 轴于点 $C$，$PD\\perp y$ 轴于点 $D$",
        "m": "四边形 $OCPD$ 是长 $4$、宽 $6$ 的矩形，面积为 $24$。",
        "at": [
          [
            1,
            "$S_{\\text{矩形}OCPD}=OC\\times OD=4\\times6=24$"
          ]
        ]
      },
      {
        "q": "交反比例函数 $y=\\frac{9}{x}(x>0)$ 的图象于点 $A$、$B$",
        "m": "$k=9$，所以 $\\triangle OAC$ 和 $\\triangle OBD$ 的面积都等于 $\\dfrac{1}{2}\\times9=\\dfrac{9}{2}$。",
        "at": [
          [
            2,
            "$\\therefore S_{\\triangle OAC}=\\dfrac{1}{2}\\times9=\\dfrac{9}{2}$"
          ],
          [
            2,
            "$\\therefore S_{\\triangle OBD}=\\dfrac{1}{2}\\times9=\\dfrac{9}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "四边形 $BOAP$ 的面积",
        "m": "用矩形 $OCPD$ 的面积减去两个空白直角三角形的面积。"
      }
    ],
    "idea": "四边形 $BOAP$ 不规则，用外面的矩形 $OCPD$ 面积减去空白的 $\\triangle OAC$ 和 $\\triangle OBD$ 的面积即可。",
    "steps": [
      {
        "title": "求矩形 $OCPD$ 的面积",
        "work": [
          "$\\because P(4,6)$，$PC\\perp x$ 轴于点 $C$，$PD\\perp y$ 轴于点 $D$，且 $x$ 轴 $\\perp y$ 轴",
          "$\\therefore$ 四边形 $OCPD$ 是矩形（有三个角是直角的四边形是矩形），$OC=4$，$OD=6$",
          "$S_{\\text{矩形}OCPD}=OC\\times OD=4\\times6=24$"
        ],
        "why": "先算出整个大矩形的面积，后面再减掉两块空白。"
      },
      {
        "title": "用 $k$ 的几何意义求两块空白面积并作差",
        "work": [
          "$\\because$ 点 $A$ 在 $y=\\dfrac{9}{x}$ 上且 $AC\\perp x$ 轴",
          "$\\therefore S_{\\triangle OAC}=\\dfrac{1}{2}\\times9=\\dfrac{9}{2}$（反比例函数比例系数 $k$ 的几何意义）",
          "$\\because$ 点 $B$ 在 $y=\\dfrac{9}{x}$ 上且 $BD\\perp y$ 轴",
          "$\\therefore S_{\\triangle OBD}=\\dfrac{1}{2}\\times9=\\dfrac{9}{2}$（反比例函数比例系数 $k$ 的几何意义）",
          "$\\therefore S_{\\text{四边形}BOAP}=S_{\\text{矩形}OCPD}-S_{\\triangle OAC}-S_{\\triangle OBD}=24-\\dfrac{9}{2}-\\dfrac{9}{2}=15$"
        ],
        "why": "两块空白直角三角形的面积都直接由 $k=9$ 得出，不需要分别去算点 $A$、$B$ 的坐标。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore S_{\\text{四边形}BOAP}=S_{\\text{矩形}OCPD}-S_{\\triangle OAC}-S_{\\triangle OBD}=24-\\dfrac{9}{2}-\\dfrac{9}{2}=15$"
    ],
    "check": "算具体坐标验证：点 $A$ 横坐标为 $4$，纵坐标为 $\\dfrac{9}{4}$，得 $S_{\\triangle OAC}=\\dfrac{1}{2}\\times4\\times\\dfrac{9}{4}=\\dfrac{9}{2}$；点 $B$ 纵坐标为 $6$，横坐标为 $\\dfrac{9}{6}=\\dfrac{3}{2}$，得 $S_{\\triangle OBD}=\\dfrac{1}{2}\\times6\\times\\dfrac{3}{2}=\\dfrac{9}{2}$；$24-\\dfrac{9}{2}-\\dfrac{9}{2}=15$，正确。",
    "pitfalls": [
      "把直角三角形的面积错记成 $|k|=9$（忘记乘 $\\dfrac{1}{2}$），会错算成 $24-9-9=6$。"
    ],
    "summary": "反比例函数里求不规则图形面积：用外围矩形面积减去空白直角三角形面积，每个直角三角形面积都是 $\\dfrac{1}{2}|k|$。"
  },
  "16": {
    "answer": "$2\\sqrt{7}$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形的两组对应边成比例，且这两组边的夹角相等，那么这两个三角形相似。当动点在定圆上运动、求带系数的线段和最小值（母子相似转化）时用。"
      },
      {
        "name": "两点之间线段最短",
        "content": "连接两点的所有路径中，线段最短。把带系数的线段转化成普通线段后，当动点落在这条线段与圆的交点上时取得最小值。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=\\angle CDE=90^\\circ$，$\\angle ABC=30^\\circ$，$AC=3$",
        "m": "在 $\\mathrm{Rt}\\triangle ABC$ 中可以算出直角边 $BC=3\\sqrt{3}$。",
        "at": [
          [
            1,
            "$BC=\\dfrac{AC}{\\tan30^\\circ}=\\dfrac{3}{\\frac{\\sqrt{3}}{3}}=3\\sqrt{3}$"
          ]
        ]
      },
      {
        "q": "$CD=DE=\\sqrt{3}$，$\\triangle DCE$ 可以绕点 $C$ 自由转动",
        "m": "点 $D$ 到定点 $C$ 的距离始终是 $\\sqrt{3}$，即点 $D$ 在以 $C$ 为圆心、$\\sqrt{3}$ 为半径的圆上运动。",
        "at": [
          [
            1,
            "点 $D$ 在以 $C$ 为圆心、$CD=\\sqrt{3}$ 为半径的圆（图中蓝色虚线）上运动"
          ]
        ]
      },
      {
        "q": "$BD+\\frac{\\sqrt{3}}{3}AD$",
        "m": "系数 $\\dfrac{\\sqrt{3}}{3}$ 恰好等于 $\\dfrac{CD}{AC}=\\dfrac{\\sqrt{3}}{3}$，提醒我们在 $CA$ 上取定点 $M$ 构造母子相似把 $\\dfrac{\\sqrt{3}}{3}AD$ 转化成 $MD$。",
        "at": [
          [
            2,
            "在 $CA$ 上取点 $M$，使 $CM=1$"
          ],
          [
            3,
            "$\\therefore BD+\\dfrac{\\sqrt{3}}{3}AD=BD+MD\\ge BM$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "最小值",
        "m": "把 $BD+\\dfrac{\\sqrt{3}}{3}AD$ 转化成 $BD+MD$ 后，求定线段 $BM$ 的长并确认最小值能够取到。"
      }
    ],
    "idea": "发现 $\\dfrac{CD}{CA}=\\dfrac{\\sqrt{3}}{3}$ 正好等于 $AD$ 前面的系数，于是在 $CA$ 上取点 $M$ 使 $CM=1$，构造 $\\triangle CMD\\sim\\triangle CDA$ 将 $\\dfrac{\\sqrt{3}}{3}AD$ 转化为 $MD$，再用两点之间线段最短求出最小值 $BM$。",
    "steps": [
      {
        "title": "求 $BC$ 的长并明确点 $D$ 的轨迹",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$\\angle ABC=30^\\circ$，$AC=3$",
          "$BC=\\dfrac{AC}{\\tan30^\\circ}=\\dfrac{3}{\\frac{\\sqrt{3}}{3}}=3\\sqrt{3}$（锐角正切的定义）",
          "$\\because CD=\\sqrt{3}$ 为定长，$\\triangle DCE$ 绕定点 $C$ 自由转动",
          "$\\therefore$ 点 $D$ 在以 $C$ 为圆心、$CD=\\sqrt{3}$ 为半径的圆（图中蓝色虚线）上运动"
        ],
        "why": "先把已知图形的边长算全，并看清动点 $D$ 是在一个定圆上运动。"
      },
      {
        "title": "在 $CA$ 上取定点 $M$，证明 $MD=\\dfrac{\\sqrt{3}}{3}AD$",
        "work": [
          "注意到 $\\dfrac{CD}{CA}=\\dfrac{\\sqrt{3}}{3}$，正好是 $AD$ 前面的系数",
          "在 $CA$ 上取点 $M$，使 $CM=1$，连接 $MD$（图中绿色虚线）",
          "则 $\\dfrac{CM}{CD}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$，且 $\\dfrac{CD}{CA}=\\dfrac{\\sqrt{3}}{3}$",
          "$\\therefore\\dfrac{CM}{CD}=\\dfrac{CD}{CA}$",
          "当点 $D$ 不在直线 $AC$ 上时，又 $\\because\\angle MCD=\\angle DCA$（公共角）",
          "$\\therefore\\triangle CMD\\sim\\triangle CDA$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{MD}{AD}=\\dfrac{CM}{CD}=\\dfrac{\\sqrt{3}}{3}$（相似三角形的对应边成比例），即 $MD=\\dfrac{\\sqrt{3}}{3}AD$",
          "（当点 $D$ 落在直线 $AC$ 上时，$MD=\\sqrt{3}-1$、$AD=3-\\sqrt{3}$ 或 $MD=\\sqrt{3}+1$、$AD=3+\\sqrt{3}$，仍满足 $MD=\\dfrac{\\sqrt{3}}{3}AD$）"
        ],
        "why": "通过让 $\\dfrac{CM}{CD}=\\dfrac{CD}{CA}=\\dfrac{\\sqrt{3}}{3}$，借公共角 $\\angle C$ 造出一对母子相似三角形，把带系数的 $\\dfrac{\\sqrt{3}}{3}AD$ 变成不带系数的 $MD$。"
      },
      {
        "title": "用两点之间线段最短求最小值 $BM$",
        "work": [
          "连接 $BM$（图中红色虚线）",
          "$\\therefore BD+\\dfrac{\\sqrt{3}}{3}AD=BD+MD\\ge BM$（两点之间线段最短）",
          "$\\because CM=1<\\sqrt{3}$，$CB=3\\sqrt{3}>\\sqrt{3}$，点 $M$ 在圆内、点 $B$ 在圆外",
          "$\\therefore$ 线段 $BM$ 必与圆相交于一点 $D_0$，当点 $D$ 运动到 $D_0$ 时，$B$、$D$、$M$ 三点共线，等号成立",
          "在 $\\mathrm{Rt}\\triangle BCM$（图中橙色区域）中，$\\angle BCM=90^\\circ$，$CM=1$，$BC=3\\sqrt{3}$",
          "$BM=\\sqrt{CM^2+BC^2}=\\sqrt{1^2+(3\\sqrt{3})^2}=\\sqrt{1+27}=\\sqrt{28}=2\\sqrt{7}$（勾股定理）",
          "$\\therefore BD+\\dfrac{\\sqrt{3}}{3}AD$ 的最小值为 $2\\sqrt{7}$"
        ],
        "why": "把 $B$、$D$、$M$ 拉成一条线段就得到最短距离，且点 $M$ 在圆内、点 $B$ 在圆外保证了这个交点 $D_0$ 一定存在。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "最小值为 $2\\sqrt{7}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 306\"><polygon points=\"124.5,191 371.32,191 124.5,143.5\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><circle cx=\"124.5\" cy=\"191\" r=\"82.27\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\"/><polygon points=\"124.5,48.5 371.32,191 124.5,191\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"124.5,191 163.12,118.36 90.48,79.73\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.5\" y1=\"48.5\" x2=\"163.12\" y2=\"118.36\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"371.32\" y1=\"191\" x2=\"163.12\" y2=\"118.36\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.5\" y1=\"143.5\" x2=\"163.12\" y2=\"118.36\" stroke=\"#16a34a\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"371.32\" y1=\"191\" x2=\"124.5\" y2=\"143.5\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"124.5,182 133.5,182 133.5,191\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"159.37,125.42 152.31,121.67 156.06,114.6\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"124.5\" cy=\"191\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"108.5\" y=\"205\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"124.5\" cy=\"48.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"108.5\" y=\"46.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"371.32\" cy=\"191\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"377.32\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"163.12\" cy=\"118.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"170.12\" y=\"114.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"90.48\" cy=\"79.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"74.48\" y=\"75.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"124.5\" cy=\"143.5\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"108\" y=\"126\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"199.87\" cy=\"158\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"183\" y=\"174\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">0</tspan></text></svg>",
        "caption": "取 $CM=1$ 构造 $\\triangle CMD\\sim\\triangle CDA$，连接 $BM$ 交圆于 $D_0$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "动点 $D$ 的运动轨迹：以 $C$ 为圆心、$\\sqrt{3}$ 为半径的圆"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "辅助线 $MD$，由相似得 $MD=\\dfrac{\\sqrt{3}}{3}AD$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "定线段 $BM$，当 $D$ 落在交点 $D_0$ 处时取最小值"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle BCM$，由勾股定理得 $BM=2\\sqrt{7}$"
          }
        ]
      }
    ],
    "pitfalls": [
      "找不到系数 $\\dfrac{\\sqrt{3}}{3}$ 和半径 $CD=\\sqrt{3}$、$CA=3$ 之间的联系，盲目直接给点 $D$ 找对称点，导致转化不出直线距离。",
      "算 $BM=\\sqrt{1^2+(3\\sqrt{3})^2}$ 时把 $(3\\sqrt{3})^2$ 错算成 $9$，得到 $\\sqrt{10}$。正确是 $9\\times3=27$。"
    ],
    "summary": "动点 $P$ 在以定点 $O$ 为圆心、$r$ 为半径的圆上运动，求 $PB+k\\cdot PA$（其中 $k=\\dfrac{r}{OA}<1$）的最小值：在线段 $OA$ 上取点 $M$ 使 $OM=k\\cdot r$，证 $\\triangle OMP\\sim\\triangle OPA$ 把 $k\\cdot PA$ 换成 $PM$，再用两点之间线段最短求定长 $BM$。"
  },
  "17": {
    "answer": "$4$",
    "knowledge": [
      {
        "name": "零指数幂、绝对值、算术平方根与特殊角正切",
        "content": "任何非零数的 $0$ 次幂都等于 $1$；负数的绝对值是它的相反数；$\\sqrt{9}=3$；$\\tan45^\\circ=1$。实数混合运算时先分别化简每一项，再算加减。"
      }
    ],
    "keys": [
      {
        "q": "$(-2022)^0-2\\tan 45^\\circ+|-2|+\\sqrt{9}$",
        "m": "式子由零次幂、特殊角正切、绝对值和算术平方根四项组成，先分别算出每一项的值，再代入做加减。",
        "at": [
          [
            1,
            "原式 $=1-2\\times1+2+3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算",
        "m": "先逐项算值，再按从左到右顺序做加减。"
      }
    ],
    "idea": "先分别求出零指数幂、特殊角正切、绝对值和算术平方根的值，再代入原式做加减。",
    "steps": [
      {
        "title": "先算各项，再做加减",
        "work": [
          "$(-2022)^0=1$（非零数的 $0$ 次幂等于 $1$）",
          "$\\tan45^\\circ=1$，$|-2|=2$，$\\sqrt{9}=3$",
          "原式 $=1-2\\times1+2+3$（把各项结果代入）",
          "$=1-2+2+3$（先算乘法）",
          "$=4$（从左到右加减）"
        ],
        "why": "先算乘方、开方、绝对值和三角函数，再算乘法，最后算加减，每行只动一步不容易出错。"
      }
    ],
    "end": [
      1,
      "$=4$"
    ],
    "pitfalls": [
      "把 $(-2022)^0$ 错算成 $0$ 或 $-1$；只要底数不为 $0$，零次幂一律是 $1$。",
      "把 $|-2|$ 错写成 $-2$，或者把 $\\sqrt{9}$ 错算成 $\\pm3$。"
    ],
    "summary": "实数混合计算：逐项化简零次幂、三角函数、绝对值和算术平方根，再按运算顺序计算。"
  },
  "18": {
    "answer": "$EC=4$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。有两个直角又有一对对顶角时，直接证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。按相似记号的顶点顺序写出比例式，再代入已知边长求解。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\perp BC$，$EC\\perp BC$",
        "m": "两条垂线给出两个直角 $\\angle ABD=\\angle ECD=90^\\circ$，这是第一对相等的角。",
        "at": [
          [
            1,
            "$\\because AB\\perp BC$，$EC\\perp BC$"
          ]
        ]
      },
      {
        "q": "$AE$ 交 $BC$ 于点 $D$",
        "m": "两直线相交于点 $D$，得到对顶角 $\\angle ADB=\\angle EDC$，这是第二对相等的角。",
        "at": [
          [
            1,
            "$\\because\\angle ADB=\\angle EDC$（对顶角相等）"
          ]
        ]
      },
      {
        "q": "$AB=12$，$BD=15$，$DC=5$",
        "m": "三条已知边正好组成比例式，代入就能求出 $EC$。",
        "at": [
          [
            2,
            "$\\dfrac{12}{EC}=\\dfrac{15}{5}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $EC$ 的长",
        "m": "先证 $\\triangle ABD\\sim\\triangle ECD$，再列比例式求 $EC$。"
      }
    ],
    "idea": "用垂直得到的直角加上对顶角证明 $\\triangle ABD\\sim\\triangle ECD$，再由对应边成比例求出 $EC$。",
    "steps": [
      {
        "title": "证明 $\\triangle ABD\\sim\\triangle ECD$",
        "work": [
          "$\\because AB\\perp BC$，$EC\\perp BC$",
          "$\\therefore\\angle ABD=\\angle ECD=90^\\circ$（垂直的定义）",
          "又 $\\because\\angle ADB=\\angle EDC$（对顶角相等）",
          "$\\therefore\\triangle ABD\\sim\\triangle ECD$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个直角三角形在点 $D$ 处顶点相对，直角加对顶角刚好凑齐两对等角。"
      },
      {
        "title": "列比例式求 $EC$",
        "work": [
          "$\\because\\triangle ABD\\sim\\triangle ECD$",
          "$\\therefore\\dfrac{AB}{EC}=\\dfrac{BD}{CD}$（相似三角形的对应边成比例）",
          "$\\dfrac{12}{EC}=\\dfrac{15}{5}$（代入 $AB=12$，$BD=15$，$CD=5$）",
          "$\\dfrac{12}{EC}=3$（把 $\\dfrac{15}{5}$ 化简为 $3$）",
          "$EC=4$（两边同乘 $EC$ 再除以 $3$）"
        ],
        "why": "点 $A$ 对 $E$、点 $B$ 对 $C$、点 $D$ 对 $D$，所以 $AB$ 对应 $EC$，$BD$ 对应 $CD$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$EC=4$"
    ],
    "check": "检验两组对应边的比：$\\dfrac{AB}{EC}=\\dfrac{12}{4}=3$，$\\dfrac{BD}{CD}=\\dfrac{15}{5}=3$，比值相等，正确。",
    "pitfalls": [
      "把对应边顺序写反，列成 $\\dfrac{12}{EC}=\\dfrac{5}{15}$，会错算成 $EC=36$。大三角形的边 $AB$、$BD$ 要同在分子，小三角形的边 $EC$、$CD$ 要同在分母。"
    ],
    "summary": "对顶的两个直角三角形（8 字型相似）：先用直角和对顶角证相似，再按对应顶点顺序写比例式求边长。"
  },
  "19": {
    "answer": "（1）作图见图解，$A_1(-6,2)$，$B_1(-4,-2)$；（2）$2:1$；（3）$10$",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变换",
        "content": "以原点 $O$ 为位似中心，将图形按位似比 $k:1$ 放大。新图形与原图形在原点同侧时，各点横、纵坐标都乘 $k$；在原点异侧时，都乘 $-k$。"
      },
      {
        "name": "相似图形的周长比与面积比",
        "content": "位似图形一定是相似图形。周长比等于位似比（相似比），面积比等于位似比的平方。"
      }
    ],
    "keys": [
      {
        "q": "$A$，$B$ 两点的坐标分别为 $(3, -1)$，$(2, 1)$",
        "m": "$A$、$B$ 都在 $y$ 轴右侧，由这两个点的坐标乘 $-2$ 算出 $A_1$、$B_1$ 的坐标。",
        "at": [
          [
            1,
            "由 $A(3,-1)$ 得 $A_1(3\\times(-2),\\ (-1)\\times(-2))$"
          ],
          [
            1,
            "由 $B(2,1)$ 得 $B_1(2\\times(-2),\\ 1\\times(-2))$"
          ]
        ]
      },
      {
        "q": "以点 $O$ 为位似中心，在 $y$ 轴左侧",
        "m": "原图形在 $y$ 轴右侧，新图形在 $y$ 轴左侧，说明两个三角形在位似中心 $O$ 的异侧，坐标要乘负数。",
        "at": [
          [
            1,
            "两个三角形在位似中心 $O$ 的异侧，横坐标和纵坐标都乘 $-2$"
          ]
        ]
      },
      {
        "q": "位似比为 $2:1$",
        "m": "$\\triangle OA_1B_1$ 的边长是 $\\triangle OAB$ 的 $2$ 倍，周长比也等于 $2:1$。",
        "at": [
          [
            2,
            "由位似比为 $2:1$，得 $\\triangle OA_1B_1$ 与 $\\triangle OAB$ 的周长比是 $2:1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle OA_1B_1$ 的面积",
        "m": "用长方形把 $\\triangle OA_1B_1$ 围起来，再用长方形面积减去周围三个直角三角形的面积。"
      }
    ],
    "idea": "第（1）问先判异侧再把坐标乘 $-2$ 描点连线；第（2）问直接用周长比等于位似比；第（3）问用长方形割补法算出 $\\triangle OA_1B_1$ 的面积。",
    "steps": [
      {
        "title": "（1）算对应点坐标并画图",
        "work": [
          "$\\because \\triangle OAB$ 在 $y$ 轴右侧，要在 $y$ 轴左侧画位似比为 $2:1$ 的位似图形",
          "$\\therefore$ 两个三角形在位似中心 $O$ 的异侧，横坐标和纵坐标都乘 $-2$",
          "点 $O(0,0)$ 仍在原点 $O(0,0)$",
          "由 $A(3,-1)$ 得 $A_1(3\\times(-2),\\ (-1)\\times(-2))$，即 $A_1(-6,2)$",
          "由 $B(2,1)$ 得 $B_1(2\\times(-2),\\ 1\\times(-2))$，即 $B_1(-4,-2)$",
          "在坐标系中描出 $A_1(-6,2)$、$B_1(-4,-2)$，顺次连接 $O$、$A_1$、$B_1$，图中红色三角形 $\\triangle OA_1B_1$ 即为所求"
        ],
        "why": "在 $y$ 轴左侧意味着新点与原点连线反向延长（图中蓝色虚线），所以坐标乘 $-2$ 而不是 $2$。"
      },
      {
        "title": "（2）写出周长比",
        "work": [
          "位似图形是相似图形，周长比等于位似比",
          "由位似比为 $2:1$，得 $\\triangle OA_1B_1$ 与 $\\triangle OAB$ 的周长比是 $2:1$"
        ],
        "why": "注意顺序：题目问的是 $\\triangle OA_1B_1$ 与 $\\triangle OAB$ 的周长比，大在前、小在后。"
      },
      {
        "title": "（3）用长方形割补法求 $\\triangle OA_1B_1$ 的面积",
        "work": [
          "取点 $Q(0,2)$、$R(0,-2)$、$S(-6,-2)$，长方形 $A_1QRS$（图中绿色虚线与 $y$ 轴围成）恰好围住 $\\triangle OA_1B_1$",
          "长方形 $A_1QRS$ 的长为 $6$、宽为 $2-(-2)=4$，面积为 $6\\times4=24$",
          "$S_{\\triangle A_1QO}=\\dfrac{1}{2}\\times6\\times2=6$（$A_1Q=6$，$QO=2$）",
          "$S_{\\triangle ORB_1}=\\dfrac{1}{2}\\times4\\times2=4$（$B_1R=4$，$OR=2$）",
          "$S_{\\triangle A_1SB_1}=\\dfrac{1}{2}\\times2\\times4=4$（$SB_1=-4-(-6)=2$，$A_1S=4$）",
          "$\\therefore S_{\\triangle OA_1B_1}=24-6-4-4=10$"
        ],
        "why": "$\\triangle OA_1B_1$ 三条边都是斜的，围出长方形后周围三块全是直角三角形，底和高都能直接从网格数出来。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore S_{\\triangle OA_1B_1}=24-6-4-4=10$"
    ],
    "check": "用相似三角形面积比验证：用长 $3$、宽 $2$ 的长方形围住 $\\triangle OAB$，得 $S_{\\triangle OAB}=3\\times2-\\dfrac{1}{2}\\times3\\times1-\\dfrac{1}{2}\\times2\\times1-\\dfrac{1}{2}\\times1\\times2=6-1.5-1-1=2.5$；位似比是 $2:1$，面积比是 $2^2:1=4:1$，所以 $S_{\\triangle OA_1B_1}=2.5\\times4=10$，结果一致。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 266.32\"><polygon points=\"265.16,133.16 56.74,63.68 126.21,202.63\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"56.74\" y1=\"237.37\" x2=\"56.74\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"91.47\" y1=\"237.37\" x2=\"91.47\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"126.21\" y1=\"237.37\" x2=\"126.21\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.95\" y1=\"237.37\" x2=\"160.95\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"195.68\" y1=\"237.37\" x2=\"195.68\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"230.42\" y1=\"237.37\" x2=\"230.42\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"265.16\" y1=\"237.37\" x2=\"265.16\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.89\" y1=\"237.37\" x2=\"299.89\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"334.63\" y1=\"237.37\" x2=\"334.63\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.37\" y1=\"237.37\" x2=\"369.37\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"404.11\" y1=\"237.37\" x2=\"404.11\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"237.37\" x2=\"404.11\" y2=\"237.37\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"202.63\" x2=\"404.11\" y2=\"202.63\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"167.89\" x2=\"404.11\" y2=\"167.89\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"133.16\" x2=\"404.11\" y2=\"133.16\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"98.42\" x2=\"404.11\" y2=\"98.42\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"63.68\" x2=\"404.11\" y2=\"63.68\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"28.95\" x2=\"404.11\" y2=\"28.95\" stroke=\"#e2e8f0\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"133.16\" x2=\"418\" y2=\"133.16\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"265.16\" y1=\"244.32\" x2=\"265.16\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M418,133.16 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M265.16,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"126.21\" y1=\"130.16\" x2=\"126.21\" y2=\"136.16\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"195.68\" y1=\"130.16\" x2=\"195.68\" y2=\"136.16\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"334.63\" y1=\"130.16\" x2=\"334.63\" y2=\"136.16\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"369.37\" y1=\"130.16\" x2=\"369.37\" y2=\"136.16\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"262.16\" y1=\"98.42\" x2=\"268.16\" y2=\"98.42\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56.74\" y1=\"63.68\" x2=\"265.16\" y2=\"63.68\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"63.68\" x2=\"56.74\" y2=\"202.63\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"202.63\" x2=\"265.16\" y2=\"202.63\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.74\" y1=\"63.68\" x2=\"369.37\" y2=\"167.89\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"126.21\" y1=\"202.63\" x2=\"334.63\" y2=\"98.42\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"265.16,133.16 369.37,167.89 334.63,98.42\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"265.16,133.16 56.74,63.68 126.21,202.63\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"151.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"273.16\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"270\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"122.21\" y=\"149.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#64748b\">-4</text><text x=\"191.68\" y=\"149.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#64748b\">-2</text><text x=\"330.63\" y=\"149.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#64748b\">2</text><text x=\"365.37\" y=\"149.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#64748b\">3</text><text x=\"247.16\" y=\"102.42\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#64748b\">1</text><circle cx=\"369.37\" cy=\"167.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.37\" y=\"179.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"334.63\" cy=\"98.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"340.63\" y=\"92.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"56.74\" cy=\"63.68\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"42.74\" y=\"52.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan>(-6, 2)</text><circle cx=\"126.21\" cy=\"202.63\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"102.21\" y=\"219.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan>(-4, -2)</text><circle cx=\"265.16\" cy=\"63.68\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"271.16\" y=\"58.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">Q(0, 2)</text><circle cx=\"265.16\" cy=\"202.63\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"271.16\" y=\"216.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">R(0, -2)</text><circle cx=\"56.74\" cy=\"202.63\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"40.74\" y=\"214.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">S</text></svg>",
        "caption": "在 $y$ 轴左侧画出 $\\triangle OA_1B_1$，并用长方形 $A_1QRS$ 围住求面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "所求位似图形 $\\triangle OA_1B_1$（$A_1(-6,2)$，$B_1(-4,-2)$）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对应点连线 $AA_1$ 与 $BB_1$，均过位似中心 $O$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "围住 $\\triangle OA_1B_1$ 的长方形辅助边，第（3）问求面积用"
          }
        ]
      }
    ],
    "pitfalls": [
      "忽略“在 $y$ 轴左侧”，把坐标直接乘 $2$，会画到 $y$ 轴右侧导致第（1）问全错。",
      "算出 $S_{\\triangle OAB}=2.5$ 后直接乘 $2$ 得 $5$，忘记面积比是位似比的平方（$4$ 倍）。"
    ],
    "summary": "以原点为位似中心作图：先看同侧乘正、异侧乘负求出新顶点，再连线；算斜三角形面积首选长方形割补法。"
  },
  "20": {
    "answer": "（1）$m=1$，$n=2$，$k=6$；（2）$8$；（3）$0<x<1$ 或 $x>3$",
    "knowledge": [
      {
        "name": "函数图象的交点坐标",
        "content": "两个函数图象的交点同时满足两个函数的解析式。把已知交点坐标代入已知解析式即可求出未知坐标，再代入另一个函数求出待定系数。"
      },
      {
        "name": "用图象解函数不等式",
        "content": "不等式 $-2x+8<\\dfrac{k}{x}$ 的解集，就是一次函数图象在反比例函数图象下方时自变量 $x$ 的取值范围。按交点横坐标把 $x$ 的范围分成几段逐段观察。"
      }
    ],
    "keys": [
      {
        "q": "一次函数 $y=-2x+8$",
        "m": "一次函数解析式完全已知，把点 $A$、$B$ 代入就能算出 $m$ 和 $n$，还能算出直线与坐标轴的交点。",
        "at": [
          [
            1,
            "把 $A(m,6)$ 代入 $y=-2x+8$"
          ],
          [
            2,
            "求直线 $y=-2x+8$ 与坐标轴的交点"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{k}{x}(x>0)$",
        "m": "注意括号里限定了 $x>0$（只看第一象限），第（3）问写不等式解集时左侧必须写 $0<x<1$，不能漏掉 $x>0$。",
        "at": [
          [
            1,
            "把 $A(1,6)$ 代入 $y=\\dfrac{k}{x}$"
          ],
          [
            3,
            "在第一象限（$x>0$）内"
          ]
        ]
      },
      {
        "q": "交于 $A(m, 6)$，$B(3, n)$ 两点",
        "m": "两个交点的横坐标 $1$ 和 $3$ 把第一象限的 $x$ 分成三段，是第（3）问的分界点。",
        "at": [
          [
            3,
            "以两个交点的横坐标 $x=1$ 和 $x=3$（图中蓝色虚线）为界"
          ]
        ]
      },
      {
        "goal": true,
        "q": "不等式 $-2x+8<\\frac{k}{x}$ 的解集",
        "m": "找出直线位于双曲线下方对应的 $x$ 的范围。"
      }
    ],
    "idea": "第（1）问先代入一次函数求 $m$、$n$，再求 $k$；第（2）问求出直线与两坐标轴的交点，用大直角三角形面积减去两个小三角形面积；第（3）问以 $x=1$ 和 $x=3$ 为界在第一象限读出直线在双曲线下方的范围。",
    "steps": [
      {
        "title": "（1）代入解析式求 $m$、$n$、$k$",
        "work": [
          "把 $A(m,6)$ 代入 $y=-2x+8$，得 $6=-2m+8$",
          "$2m=8-6=2$（移项、合并），解得 $m=1$，所以 $A(1,6)$",
          "把 $B(3,n)$ 代入 $y=-2x+8$，得 $n=-2\\times3+8=2$，所以 $B(3,2)$",
          "把 $A(1,6)$ 代入 $y=\\dfrac{k}{x}$，得 $6=\\dfrac{k}{1}$，解得 $k=6$"
        ],
        "why": "两个交点都在一次函数上，先借一次函数补全坐标，再用任意一个交点算出 $k$。"
      },
      {
        "title": "（2）求 $\\triangle OAB$ 的面积",
        "work": [
          "求直线 $y=-2x+8$ 与坐标轴的交点：",
          "令 $x=0$，得 $y=8$，设直线与 $y$ 轴交于点 $C(0,8)$，则 $OC=8$",
          "令 $y=0$，得 $-2x+8=0$，解得 $x=4$，设直线与 $x$ 轴交于点 $D(4,0)$，则 $OD=4$",
          "$S_{\\triangle OCD}=\\dfrac{1}{2}\\times OD\\times OC=\\dfrac{1}{2}\\times4\\times8=16$",
          "$S_{\\triangle OAC}=\\dfrac{1}{2}\\times OC\\times x_A=\\dfrac{1}{2}\\times8\\times1=4$（以 $OC$ 为底，点 $A$ 到 $y$ 轴的距离 $1$ 为高）",
          "$S_{\\triangle OBD}=\\dfrac{1}{2}\\times OD\\times y_B=\\dfrac{1}{2}\\times4\\times2=4$（以 $OD$ 为底，点 $B$ 到 $x$ 轴的距离 $2$ 为高）",
          "$\\therefore S_{\\triangle OAB}=S_{\\triangle OCD}-S_{\\triangle OAC}-S_{\\triangle OBD}=16-4-4=8$（图中橙色区域）"
        ],
        "why": "$\\triangle OAB$ 的三条边都不在坐标轴上，把大直角三角形 $\\triangle OCD$ 挖掉上下两块直角边在坐标轴上的三角形最简便。"
      },
      {
        "title": "（3）看图象写不等式解集",
        "work": [
          "不等式 $-2x+8<\\dfrac{k}{x}$ 表示一次函数图象在反比例函数图象的下方",
          "在第一象限（$x>0$）内，以两个交点的横坐标 $x=1$ 和 $x=3$（图中蓝色虚线）为界分成三段：",
          "当 $0<x<1$ 时，双曲线（图中红色加粗曲线）在直线上方，满足 $-2x+8<\\dfrac{k}{x}$",
          "当 $1<x<3$ 时，直线在双曲线上方，不满足",
          "当 $x>3$ 时，双曲线（图中红色加粗曲线）在直线上方，满足 $-2x+8<\\dfrac{k}{x}$",
          "$\\therefore$ 不等式 $-2x+8<\\dfrac{k}{x}$ 的解集为 $0<x<1$ 或 $x>3$"
        ],
        "why": "交点是上下位置互换的分界线，把第一象限按 $x=1$、$x=3$ 切开，逐段对比谁高谁低就不会漏区间。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "解集为 $0<x<1$ 或 $x>3$"
    ],
    "check": "用点 $B(3,2)$ 验 $k$：$3\\times2=6$，与点 $A$ 算出的 $k=6$ 一致；取 $x=\\dfrac{1}{2}$ 验第（3）问：$-2\\times\\dfrac{1}{2}+8=7<\\dfrac{6}{\\frac{1}{2}}=12$ 成立；取 $x=2$：$-2\\times2+8=4>\\dfrac{6}{2}=3$ 不成立；取 $x=4$：$-2\\times4+8=0<\\dfrac{6}{4}=1.5$ 成立，全部正确。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 341.04\"><polygon points=\"101.57,287.22 154.61,121.72 260.7,232.05\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"22\" y1=\"287.22\" x2=\"388\" y2=\"287.22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"101.57\" y1=\"319.04\" x2=\"101.57\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,287.22 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M101.57,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"137.63,43.84 137.74,44.56 137.85,45.26 137.95,45.97 138.06,46.67 138.17,47.37 138.27,48.06 138.38,48.75 138.48,49.44 138.59,50.12 138.7,50.8 138.8,51.47 138.91,52.14 139.01,52.8 139.12,53.47 139.23,54.12 139.33,54.78 139.44,55.43 139.54,56.08 139.65,56.72 139.76,57.36 139.86,58 139.97,58.63 140.07,59.26 140.18,59.89 140.29,60.51 140.39,61.13 140.5,61.75 140.61,62.36 140.71,62.97 140.82,63.57 140.92,64.18 141.03,64.78 141.14,65.37 141.24,65.97 141.35,66.56 141.45,67.14 141.56,67.73 141.67,68.31 141.77,68.89 141.88,69.46 141.98,70.03 142.09,70.6 142.2,71.17 142.3,71.73 142.41,72.29 142.51,72.84 142.62,73.4 142.73,73.95 142.83,74.5 142.94,75.04 143.05,75.59 143.15,76.13 143.26,76.66 143.36,77.2 143.47,77.73 143.58,78.26 143.68,78.78 143.79,79.31 143.89,79.83 144,80.35 144.11,80.86 144.21,81.38 144.32,81.89 144.42,82.4 144.53,82.9 144.64,83.41 144.74,83.91 144.85,84.4 144.95,84.9 145.06,85.39 145.17,85.88 145.27,86.37 145.38,86.86 145.49,87.34 145.59,87.83 145.7,88.3 145.8,88.78 145.91,89.26 146.02,89.73 146.12,90.2 146.23,90.67 146.33,91.13 146.44,91.6 146.55,92.06 146.65,92.52 146.76,92.97 146.86,93.43 146.97,93.88 147.08,94.33 147.18,94.78 147.29,95.23 147.39,95.67 147.5,96.11 147.61,96.55 147.71,96.99 147.82,97.43 147.93,97.86 148.03,98.3 148.14,98.73 148.24,99.15 148.35,99.58 148.46,100.01 148.56,100.43 148.67,100.85 148.77,101.27 148.88,101.68 148.99,102.1 149.09,102.51 149.2,102.92 149.3,103.33 149.41,103.74 149.52,104.15 149.62,104.55 149.73,104.95 149.83,105.35 149.94,105.75 150.05,106.15 150.15,106.55 150.26,106.94 150.37,107.33 150.47,107.72 150.58,108.11 150.68,108.5 150.79,108.88 150.9,109.27 151,109.65 151.11,110.03 151.21,110.41 151.32,110.78 151.43,111.16 151.53,111.53 151.64,111.9 151.74,112.27 151.85,112.64 151.96,113.01 152.06,113.38 152.17,113.74 152.27,114.1 152.38,114.47 152.49,114.83 152.59,115.18 152.7,115.54 152.81,115.9 152.91,116.25 153.02,116.6 153.12,116.95 153.23,117.3 153.34,117.65 153.44,118 153.55,118.34 153.65,118.69 153.76,119.03 153.87,119.37 153.97,119.71 154.08,120.05 154.18,120.39 154.29,120.72 154.4,121.06 154.5,121.39 154.61,121.72\" stroke=\"#e11d48\" stroke-width=\"2.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"154.61,121.72 155.27,123.76 155.93,125.76 156.6,127.7 157.26,129.6 157.92,131.46 158.59,133.27 159.25,135.04 159.91,136.77 160.58,138.46 161.24,140.11 161.9,141.73 162.57,143.31 163.23,144.86 163.89,146.37 164.55,147.85 165.22,149.3 165.88,150.73 166.54,152.12 167.21,153.48 167.87,154.82 168.53,156.13 169.2,157.42 169.86,158.68 170.52,159.91 171.18,161.13 171.85,162.32 172.51,163.48 173.17,164.63 173.84,165.75 174.5,166.86 175.16,167.94 175.83,169.01 176.49,170.05 177.15,171.08 177.82,172.09 178.48,173.08 179.14,174.06 179.8,175.02 180.47,175.96 181.13,176.89 181.79,177.8 182.46,178.7 183.12,179.58 183.78,180.45 184.45,181.3 185.11,182.14 185.77,182.97 186.43,183.78 187.1,184.58 187.76,185.37 188.42,186.15 189.09,186.92 189.75,187.67 190.41,188.41 191.08,189.15 191.74,189.87 192.4,190.58 193.07,191.28 193.73,191.97 194.39,192.65 195.05,193.32 195.72,193.98 196.38,194.63 197.04,195.28 197.71,195.91 198.37,196.53 199.03,197.15 199.7,197.76 200.36,198.36 201.02,198.95 201.68,199.54 202.35,200.11 203.01,200.68 203.67,201.25 204.34,201.8 205,202.35 205.66,202.89 206.33,203.42 206.99,203.95 207.65,204.47 208.32,204.98 208.98,205.49 209.64,205.99 210.3,206.49 210.97,206.98 211.63,207.46 212.29,207.94 212.96,208.41 213.62,208.88 214.28,209.34 214.95,209.79 215.61,210.24 216.27,210.69 216.93,211.13 217.6,211.56 218.26,211.99 218.92,212.42 219.59,212.84 220.25,213.25 220.91,213.66 221.58,214.07 222.24,214.47 222.9,214.87 223.57,215.26 224.23,215.65 224.89,216.04 225.55,216.42 226.22,216.79 226.88,217.17 227.54,217.54 228.21,217.9 228.87,218.26 229.53,218.62 230.2,218.97 230.86,219.32 231.52,219.67 232.18,220.01 232.85,220.35 233.51,220.69 234.17,221.02 234.84,221.35 235.5,221.67 236.16,222 236.83,222.32 237.49,222.63 238.15,222.95 238.82,223.26 239.48,223.57 240.14,223.87 240.8,224.17 241.47,224.47 242.13,224.77 242.79,225.06 243.46,225.35 244.12,225.64 244.78,225.92 245.45,226.21 246.11,226.49 246.77,226.76 247.43,227.04 248.1,227.31 248.76,227.58 249.42,227.85 250.09,228.11 250.75,228.37 251.41,228.63 252.08,228.89 252.74,229.15 253.4,229.4 254.07,229.65 254.73,229.9 255.39,230.15 256.05,230.39 256.72,230.64 257.38,230.88 258.04,231.12 258.71,231.35 259.37,231.59 260.03,231.82 260.7,232.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"260.7,232.05 261.36,232.28 262.02,232.51 262.68,232.73 263.35,232.96 264.01,233.18 264.67,233.4 265.34,233.62 266,233.83 266.66,234.05 267.33,234.26 267.99,234.47 268.65,234.68 269.32,234.89 269.98,235.09 270.64,235.3 271.3,235.5 271.97,235.7 272.63,235.9 273.29,236.1 273.96,236.3 274.62,236.49 275.28,236.68 275.95,236.88 276.61,237.07 277.27,237.26 277.93,237.44 278.6,237.63 279.26,237.82 279.92,238 280.59,238.18 281.25,238.36 281.91,238.54 282.58,238.72 283.24,238.9 283.9,239.07 284.57,239.25 285.23,239.42 285.89,239.59 286.55,239.76 287.22,239.93 287.88,240.1 288.54,240.27 289.21,240.43 289.87,240.6 290.53,240.76 291.2,240.92 291.86,241.09 292.52,241.25 293.18,241.41 293.85,241.56 294.51,241.72 295.17,241.88 295.84,242.03 296.5,242.18 297.16,242.34 297.83,242.49 298.49,242.64 299.15,242.79 299.82,242.94 300.48,243.09 301.14,243.23 301.8,243.38 302.47,243.52 303.13,243.67 303.79,243.81 304.46,243.95 305.12,244.09 305.78,244.23 306.45,244.37 307.11,244.51 307.77,244.65 308.43,244.78 309.1,244.92 309.76,245.05 310.42,245.19 311.09,245.32 311.75,245.45 312.41,245.58 313.08,245.71 313.74,245.84 314.4,245.97 315.07,246.1 315.73,246.23 316.39,246.35 317.05,246.48 317.72,246.6 318.38,246.73 319.04,246.85 319.71,246.98 320.37,247.1 321.03,247.22 321.7,247.34 322.36,247.46 323.02,247.58 323.68,247.7 324.35,247.81 325.01,247.93 325.67,248.05 326.34,248.16 327,248.28 327.66,248.39 328.33,248.5 328.99,248.62 329.65,248.73 330.32,248.84 330.98,248.95 331.64,249.06 332.3,249.17 332.97,249.28 333.63,249.39 334.29,249.5 334.96,249.6 335.62,249.71 336.28,249.82 336.95,249.92 337.61,250.03 338.27,250.13 338.93,250.24 339.6,250.34 340.26,250.44 340.92,250.54 341.59,250.64 342.25,250.74 342.91,250.84 343.58,250.94 344.24,251.04 344.9,251.14 345.57,251.24 346.23,251.34 346.89,251.43 347.55,251.53 348.22,251.63 348.88,251.72 349.54,251.82 350.21,251.91 350.87,252.01 351.53,252.1 352.2,252.19 352.86,252.28 353.52,252.38 354.18,252.47 354.85,252.56 355.51,252.65 356.17,252.74 356.84,252.83 357.5,252.92 358.16,253.01 358.83,253.09 359.49,253.18 360.15,253.27 360.82,253.36 361.48,253.44 362.14,253.53 362.8,253.61 363.47,253.7 364.13,253.78 364.79,253.87 365.46,253.95 366.12,254.04 366.78,254.12\" stroke=\"#e11d48\" stroke-width=\"2.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85.65\" y1=\"50.01\" x2=\"332.3\" y2=\"306.53\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"101.57\" y1=\"287.22\" x2=\"154.61\" y2=\"121.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"101.57\" y1=\"287.22\" x2=\"260.7\" y2=\"232.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.61\" y1=\"121.72\" x2=\"154.61\" y2=\"287.22\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.7\" y1=\"232.05\" x2=\"260.7\" y2=\"287.22\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.61\" y1=\"284.22\" x2=\"154.61\" y2=\"290.22\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"260.7\" y1=\"284.22\" x2=\"260.7\" y2=\"290.22\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"313.74\" y1=\"284.22\" x2=\"313.74\" y2=\"290.22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"384\" y=\"305.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"109.57\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"87.57\" y=\"303.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"150.61\" y=\"303.22\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"256.7\" y=\"303.22\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text><text x=\"305\" y=\"303.22\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><circle cx=\"154.61\" cy=\"121.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.61\" y=\"117.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A(1, 6)</text><circle cx=\"260.7\" cy=\"232.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.7\" y=\"226.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(3, 2)</text><circle cx=\"101.57\" cy=\"66.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48\" y=\"72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C(0, 8)</text><circle cx=\"313.74\" cy=\"287.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.74\" y=\"281.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">D</text></svg>",
        "caption": "用 $\\triangle OCD$ 减两块小三角形求面积，以 $x=1$、$x=3$ 分段看上下位置",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "第（2）问所求面积的 $\\triangle OAB$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "分界线 $x=1$ 与 $x=3$，把第一象限分成三段"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "满足 $-2x+8<\\dfrac{6}{x}$ 的双曲线段（$0<x<1$ 或 $x>3$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（3）问把 $0<x<1$ 错写成 $x<1$，忽略了题目限定 $x>0$（$x=0$ 时 $\\dfrac{k}{x}$ 无意义，$x<0$ 时题干图象未画且 $\\dfrac{6}{x}<0<-2x+8$）。",
      "第（2）问算 $S_{\\triangle OAC}$ 时误用点 $A$ 的纵坐标 $6$ 当高，点 $A$ 到 $y$ 轴的距离是横坐标 $1$。"
    ],
    "summary": "一次函数与反比例函数综合题：求交点坐标先代入已知解析式；求原点与两交点围成的三角形面积常用截距大三角形减去两个小三角形；解函数不等式按交点横坐标分段看高低并注意 $x>0$。"
  },
  "21": {
    "answer": "（1）$\\dfrac{7}{30}$，$\\dfrac{1}{4}$；（2）$\\dfrac{1}{6}$",
    "knowledge": [
      {
        "name": "频率与概率的区别",
        "content": "频率是某次试验中事件出现的次数除以试验总次数，随试验结果变化；概率是事件发生的可能性大小，由试验本身的对称性决定，与前面已经抽过的结果无关。"
      },
      {
        "name": "用列表法求不放回抽取的概率",
        "content": "从 $n$ 个不同物品中一次任意抽取 $2$ 个（相当于不放回地依次抽 $2$ 个），列表时要把主对角线（同一个物品抽两次）划掉，再用符合条件的结果数除以剩余总结果数。"
      }
    ],
    "keys": [
      {
        "q": "抽取了 $60$ 次",
        "m": "试验总次数是 $60$，用来算第（1）问第一空的频率。",
        "at": [
          [
            1,
            "摸取到“高山滑雪”的频率为 $\\dfrac{14}{60}=\\dfrac{7}{30}$"
          ]
        ]
      },
      {
        "q": "高山滑雪",
        "m": "统计表里“高山滑雪”出现 $14$ 次；第（2）问里用字母 $B$ 表示“高山滑雪”。",
        "at": [
          [
            1,
            "统计表中“高山滑雪”出现了 $14$ 次"
          ],
          [
            2,
            "用 $A$、$B$、$C$、$D$ 分别表示越野滑雪、高山滑雪、冬季两项、自由滑雪"
          ]
        ]
      },
      {
        "q": "下一次抽取邮票",
        "m": "每次抽取前都放回混匀，$4$ 枚邮票被抽到的机会完全相同，概率固定是 $\\dfrac{1}{4}$，不是频率 $\\dfrac{7}{30}$。",
        "at": [
          [
            1,
            "下一次抽到“高山滑雪”的概率是 $\\dfrac{1}{4}$"
          ]
        ]
      },
      {
        "q": "任意抽取 $2$ 枚",
        "m": "同时抽 $2$ 枚等价于不放回抽两次，同一枚邮票不能出现两次，所以共有 $12$ 种结果而不是 $16$ 种。",
        "at": [
          [
            2,
            "共有 $12$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "恰好抽到“高山滑雪”和“自由滑雪”的概率",
        "m": "在表格里找出由 $B$ 和 $D$ 组成的结果，除以总结果数 $12$。"
      }
    ],
    "idea": "第（1）问先算 $14\\div60$ 得频率，再由 $4$ 枚邮票等可能得出概率 $\\dfrac{1}{4}$；第（2）问给 $4$ 枚邮票编字母，列出不放回抽取的 $4\\times4$ 表格，数出总数 $12$ 和符合条件的 $2$ 种相除。",
    "steps": [
      {
        "title": "（1）分别求频率和概率",
        "work": [
          "统计表中“高山滑雪”出现了 $14$ 次，试验总次数为 $60$ 次",
          "$\\therefore$ 摸取到“高山滑雪”的频率为 $\\dfrac{14}{60}=\\dfrac{7}{30}$",
          "$\\because$ 每次抽取前放回混匀，共有 $4$ 枚外观背面相同的邮票，每枚被抽到的可能性相同",
          "$\\therefore$ 下一次抽到“高山滑雪”的概率是 $\\dfrac{1}{4}$"
        ],
        "why": "频率只看表格里的试验数据，而理论概率看共有几枚等可能的邮票，频率与概率不能混为一谈。"
      },
      {
        "title": "（2）列表求抽取 $2$ 枚的概率",
        "work": [
          "用 $A$、$B$、$C$、$D$ 分别表示越野滑雪、高山滑雪、冬季两项、自由滑雪",
          "任意抽取 $2$ 枚即不放回地依次抽 $2$ 枚，列表见图解（灰色对角线表示同一枚不能重复抽，划去）",
          "由表格可知，共有 $12$ 种等可能的结果",
          "其中恰好抽到“高山滑雪”（$B$）和“自由滑雪”（$D$）的结果有 $(B,D)$ 和 $(D,B)$（图中红色格子），共 $2$ 种",
          "$\\therefore P(\\text{恰好抽到高山滑雪和自由滑雪})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
        ],
        "why": "列表中按顺序记为 $(B,D)$ 和 $(D,B)$，所有 $12$ 个格子才是等可能的，不能漏掉顺序相反的那一种。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P(\\text{恰好抽到高山滑雪和自由滑雪})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"108\" y=\"56\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"94\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"260\" y=\"132\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"336\" y=\"170\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第2枚</text><text x=\"17\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第1枚</text><text x=\"146\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"60\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"222\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"60\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"298\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"60\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"374\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"60\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"146\" y=\"81\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#6b7280\">—</text><text x=\"222\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"298\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"374\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"146\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"222\" y=\"119\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#6b7280\">—</text><text x=\"298\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"374\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, D)</text><text x=\"146\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"222\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"298\" y=\"157\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#6b7280\">—</text><text x=\"374\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"146\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"222\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, B)</text><text x=\"298\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"374\" y=\"195\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#6b7280\">—</text></svg>",
        "caption": "第（2）问不放回抽取 $2$ 枚邮票的列表（$A$ 越野滑雪，$B$ 高山滑雪，$C$ 冬季两项，$D$ 自由滑雪）",
        "legend": [
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "主对角线（不放回抽取，同一枚不能抽两次）"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好抽到 $B$ 和 $D$ 的 $2$ 种结果：$(B,D)$ 与 $(D,B)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（1）问第二空受第一空干扰，把下一次抽到的概率也错填成频率 $\\dfrac{7}{30}$。",
      "第（2）问没有划掉对角线，把总结果数算成 $16$，错算成 $\\dfrac{2}{16}=\\dfrac{1}{8}$；或者漏算 $(D,B)$，错算成 $\\dfrac{1}{12}$。"
    ],
    "summary": "做概率题先分清“频率（试验数据）”和“概率（理论可能）”，再分清“放回（留对角线）”和“不放回（划对角线）”。"
  },
  "22": {
    "answer": "（1）斜坡 $BD$ 的长为 $30\\text{m}$；（2）这台风力发电机 $AB$ 的高度约为 $19.6\\text{m}$",
    "knowledge": [
      {
        "name": "三角形的外角性质与等角对等边",
        "content": "三角形的一个外角等于与它不相邻的两个内角的和。如果算出三角形有两个角相等，那么这两个角所对的边也相等。"
      },
      {
        "name": "解直角三角形求高度",
        "content": "在直角三角形中，利用锐角的正弦、余弦、正切可以把斜边和两条直角边联系起来。遇到共底的两个直角三角形，先求出公共的水平边，再求两条竖直边作差。"
      }
    ],
    "keys": [
      {
        "q": "在 $C$ 处测得发电机底端 $B$ 的仰角为 $15^\\circ$",
        "m": "即 $\\angle BCD=15^\\circ$，与坡角 $30^\\circ$ 相减正好得 $\\angle CBD=15^\\circ$。",
        "at": [
          [
            1,
            "$\\because\\angle BDE=30^\\circ$，$\\angle BCD=15^\\circ$"
          ]
        ]
      },
      {
        "q": "沿水平地面前进 $30\\text{m}$ 到达 $D$ 处",
        "m": "即 $CD=30\\text{m}$，由等腰三角形立刻得到 $BD=CD=30\\text{m}$。",
        "at": [
          [
            1,
            "$\\therefore BD=CD=30\\text{m}$"
          ]
        ]
      },
      {
        "q": "测得发电机顶端 $A$ 的仰角为 $53^\\circ$",
        "m": "在 $\\mathrm{Rt}\\triangle ADE$ 中 $\\angle ADE=53^\\circ$，用 $\\tan53^\\circ$ 可由 $DE$ 算出 $AE$。",
        "at": [
          [
            2,
            "$\\therefore AE=DE\\cdot\\tan53^\\circ\\approx15\\sqrt{3}\\times\\dfrac{4}{3}=20\\sqrt{3}\\text{m}$"
          ]
        ]
      },
      {
        "q": "山坡的坡角 $\\angle BDE=30^\\circ$",
        "m": "既用来在第（1）问算外角，又用来在第（2）问解 $\\mathrm{Rt}\\triangle BDE$。",
        "at": [
          [
            2,
            "在 $\\mathrm{Rt}\\triangle BDE$ 中，$\\angle BED=90^\\circ$，$\\angle BDE=30^\\circ$"
          ]
        ]
      },
      {
        "q": "精确到 $0.1\\text{m}$",
        "m": "最后一步再代入近似数 $\\sqrt{3}\\approx1.732$ 计算，结果四舍五入保留一位小数。",
        "at": [
          [
            3,
            "（结果精确到 $0.1\\text{m}$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "风力发电机 $AB$ 的高度",
        "m": "$AB$ 在竖直线 $AE$ 上，等于 $AE$ 减去 $BE$。"
      }
    ],
    "idea": "第（1）问用 $\\triangle BCD$ 的外角求出 $\\angle CBD=15^\\circ$，由等角对等边得 $BD=CD$；第（2）问先在 $\\mathrm{Rt}\\triangle BDE$ 中求 $BE$ 和 $DE$，再在 $\\mathrm{Rt}\\triangle ADE$ 中求 $AE$，最后用 $AE-BE$ 得 $AB$。",
    "steps": [
      {
        "title": "（1）用外角性质证明 $BD=CD$",
        "work": [
          "$\\because\\angle BDE$ 是 $\\triangle BCD$ 的外角",
          "$\\therefore\\angle BDE=\\angle BCD+\\angle CBD$（三角形的一个外角等于与它不相邻的两个内角的和）",
          "$\\because\\angle BDE=30^\\circ$，$\\angle BCD=15^\\circ$",
          "$\\therefore\\angle CBD=\\angle BDE-\\angle BCD=30^\\circ-15^\\circ=15^\\circ$",
          "$\\therefore\\angle CBD=\\angle BCD$",
          "$\\therefore BD=CD=30\\text{m}$（等角对等边）",
          "答：斜坡 $BD$ 的长为 $30\\text{m}$"
        ],
        "why": "看到 $30^\\circ$ 正好是 $15^\\circ$ 的 $2$ 倍，马上想到外角减内角会出等腰三角形。"
      },
      {
        "title": "（2）解 $\\mathrm{Rt}\\triangle BDE$ 和 $\\mathrm{Rt}\\triangle ADE$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle BDE$ 中，$\\angle BED=90^\\circ$，$\\angle BDE=30^\\circ$，$BD=30\\text{m}$",
          "$BE=BD\\cdot\\sin30^\\circ=30\\times\\dfrac{1}{2}=15\\text{m}$（直角三角形中 $30^\\circ$ 角所对直角边等于斜边的一半）",
          "$DE=BD\\cdot\\cos30^\\circ=30\\times\\dfrac{\\sqrt{3}}{2}=15\\sqrt{3}\\text{m}$（锐角余弦的定义）",
          "在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\angle AED=90^\\circ$，$\\angle ADE=53^\\circ$",
          "$\\because\\tan\\angle ADE=\\dfrac{AE}{DE}$",
          "$\\therefore AE=DE\\cdot\\tan53^\\circ\\approx15\\sqrt{3}\\times\\dfrac{4}{3}=20\\sqrt{3}\\text{m}$"
        ],
        "why": "$\\mathrm{Rt}\\triangle BDE$ 和 $\\mathrm{Rt}\\triangle ADE$ 共用同一条直角边 $DE$，先留着根号 $\\sqrt{3}$ 计算，$15$ 与分母 $3$ 约分非常干净，且不会提前产生舍入误差。"
      },
      {
        "title": "（2）相减并取近似值求 $AB$",
        "work": [
          "$AB=AE-BE$",
          "$\\approx20\\sqrt{3}-15$",
          "$\\approx20\\times1.732-15$（代入 $\\sqrt{3}\\approx1.732$）",
          "$=34.64-15$",
          "$=19.64$",
          "$\\approx19.6\\text{m}$（结果精确到 $0.1\\text{m}$）",
          "答：这台风力发电机 $AB$ 的高度约为 $19.6\\text{m}$"
        ],
        "why": "发电机的底端在山坡上的点 $B$，不是在地面 $E$ 处，必须从 $AE$ 中减去山坡高度 $BE$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\approx19.6\\text{m}$"
    ],
    "pitfalls": [
      "算出 $AE\\approx34.6\\text{m}$ 就当成发电机的高度，漏减了山坡垂直高度 $BE=15\\text{m}$。",
      "过早把 $\\sqrt{3}$ 四舍五入成 $1.7$ 再乘 $\\dfrac{4}{3}$，容易导致末尾 $0.1$ 位出现误差，应留到最后一步再代入 $\\sqrt{3}\\approx1.732$。"
    ],
    "summary": "仰角测高题：看到一个角是另一个角的 $2$ 倍先用外角找等腰三角形；遇到共底边的两个直角三角形，先保留根号算出公共水平边，最后一步再代入近似数。"
  },
  "23": {
    "answer": "（1）$y=\\dfrac{960}{x}$；（2）$y=\\dfrac{12}{5}x+24$；（3）能，理由见解析",
    "knowledge": [
      {
        "name": "待定系数法求反比例函数与一次函数解析式",
        "content": "求反比例函数 $y=\\dfrac{k}{x}$ 只需代入图象上 $1$ 个点的坐标；求一次函数 $y=ax+b$ 需代入图象上 $2$ 个点的坐标列方程组求解。"
      },
      {
        "name": "分段函数的增减性与不等式应用",
        "content": "先在上升段和下降段分别令 $y$ 等于临界值，求出起止时间点，再把中间保持不变的平稳段合在一起计算持续总时长。"
      }
    ],
    "keys": [
      {
        "q": "当 $20\\le x\\le 40$ 时，图象是双曲线的一部分",
        "m": "这一段满足 $y=\\dfrac{k}{x}$，并且 $x=40$ 处的点 $D$ 也在这条双曲线上。",
        "at": [
          [
            1,
            "当 $20\\le x\\le40$ 时，设 $y=\\dfrac{k}{x}$"
          ],
          [
            2,
            "把 $x=40$ 代入 $y=\\dfrac{960}{x}$"
          ]
        ]
      },
      {
        "q": "点 $B(10,48)$、$C(20,48)$，且点 $A$ 与点 $D$ 之间有水平虚线相连",
        "src": "题图",
        "m": "由点 $C(20,48)$ 求双曲线；水平虚线说明点 $A$ 和点 $D$ 的纵坐标相等。",
        "at": [
          [
            1,
            "把点 $C(20,48)$ 代入"
          ],
          [
            2,
            "由题图中连接点 $A$ 与点 $D$ 的水平虚线可知，点 $A$ 与点 $D$ 的纵坐标相等"
          ]
        ]
      },
      {
        "q": "需要 $21$ 分钟",
        "m": "算出注意力指标数不低于 $36$ 的连续总时长，再和 $21$ 分钟比大小。",
        "at": [
          [
            3,
            "$\\because\\dfrac{65}{3}>21$"
          ]
        ]
      },
      {
        "q": "都不低于 $36$",
        "m": "“不低于 $36$”就是 $y\\ge36$，包括等于 $36$。",
        "at": [
          [
            3,
            "求注意力指标数 $y\\ge36$ 的时间范围"
          ]
        ]
      },
      {
        "goal": true,
        "q": "能否经过适当的安排",
        "m": "先算出 $y\\ge36$ 持续了多少分钟，再判断是否达到 $21$ 分钟并给出明确回答。"
      }
    ],
    "idea": "第（1）问用点 $C(20,48)$ 求双曲线；第（2）问先代入 $x=40$ 算出点 $D$ 纵坐标，借水平虚线得到点 $A(0,24)$，再用 $A$、$B$ 求一次函数；第（3）问画直线 $y=36$ 求出左右两个交点的时间并作差，与 $21$ 分钟比较。",
    "steps": [
      {
        "title": "（1）求 $20\\le x\\le40$ 时的函数关系式",
        "work": [
          "当 $20\\le x\\le40$ 时，设 $y=\\dfrac{k}{x}$（$k\\ne0$）",
          "把点 $C(20,48)$ 代入，得 $48=\\dfrac{k}{20}$",
          "$k=20\\times48=960$（两边都乘 $20$）",
          "$\\therefore$ 函数关系式为 $y=\\dfrac{960}{x}$"
        ],
        "why": "点 $C$ 是水平线段 $BC$ 与双曲线段的衔接点，坐标 $(20,48)$ 可以直接从图上读出。"
      },
      {
        "title": "（2）先找点 $A$ 的坐标，再求 $0\\le x<10$ 时的解析式",
        "work": [
          "把 $x=40$ 代入 $y=\\dfrac{960}{x}$，得 $y=\\dfrac{960}{40}=24$，所以 $D(40,24)$",
          "由题图中连接点 $A$ 与点 $D$ 的水平虚线可知，点 $A$ 与点 $D$ 的纵坐标相等",
          "$\\therefore$ 点 $A$ 的坐标为 $(0,24)$",
          "当 $0\\le x<10$ 时，设一次函数解析式为 $y=ax+b$（$a\\ne0$）",
          "把 $A(0,24)$、$B(10,48)$ 代入，得：",
          "$\\begin{cases} b=24 \\\\ 10a+b=48 \\end{cases}$",
          "把 $b=24$ 代入 $10a+b=48$，得 $10a+24=48$",
          "$10a=24$（移项），$a=\\dfrac{24}{10}=\\dfrac{12}{5}$",
          "$\\therefore$ 当 $0\\le x<10$ 时，函数解析式为 $y=\\dfrac{12}{5}x+24$"
        ],
        "why": "求线段 $AB$ 的解析式需要两个点，点 $B(10,48)$ 已知，点 $A$ 的纵坐标藏在与点 $D$ 相连的水平虚线里。"
      },
      {
        "title": "（3）求 $y\\ge36$ 的持续时间并与 $21$ 分钟比较",
        "work": [
          "在图象中画水平直线 $y=36$（图中红色虚线），分别交线段 $AB$ 于点 $E$、交双曲线 $CD$ 于点 $F$，求注意力指标数 $y\\ge36$ 的时间范围：",
          "① 当 $0\\le x<10$ 时，令 $\\dfrac{12}{5}x+24=36$",
          "$\\dfrac{12}{5}x=12$（移项），解得 $x=5$；因 $y$ 随 $x$ 增大而增大，故 $5\\le x<10$ 时 $y\\ge36$",
          "② 当 $10\\le x<20$ 时，$y=48\\ge36$，整段均满足",
          "③ 当 $20\\le x\\le40$ 时，令 $\\dfrac{960}{x}=36$",
          "$36x=960$（两边都乘 $x$），解得 $x=\\dfrac{960}{36}=\\dfrac{80}{3}$；因 $y$ 随 $x$ 增大而减小，故 $20\\le x\\le\\dfrac{80}{3}$ 时 $y\\ge36$",
          "合并三段（图中绿色阴影与蓝色虚线之间）：当 $5\\le x\\le\\dfrac{80}{3}$ 时，注意力指标数都不低于 $36$",
          "这段持续时间为 $\\dfrac{80}{3}-5=\\dfrac{80-15}{3}=\\dfrac{65}{3}$（分钟）",
          "$\\because\\dfrac{65}{3}>21$（$21=\\dfrac{63}{3}$）",
          "$\\therefore$ 张老师能经过适当安排（例如从上课第 $5$ 分钟讲到第 $26$ 分钟），使学生听讲时注意力指标数都不低于 $36$"
        ],
        "why": "把三个时间段合起来看成一条连续时段，用结束时刻减去开始时刻就得到可用总时长。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 张老师能经过适当安排"
    ],
    "check": "检验两个临界点：$x=5$ 时 $\\dfrac{12}{5}\\times5+24=12+24=36$；$x=\\dfrac{80}{3}$ 时 $\\dfrac{960}{\\frac{80}{3}}=960\\times\\dfrac{3}{80}=36$；$26-5=21$ 分钟，且 $26<\\dfrac{80}{3}=26\\dfrac{2}{3}$，从第 $5$ 分钟讲到第 $26$ 分钟全程注意力都不低于 $36$，正确。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 316.68\"><polygon points=\"99.91,262.81 99.91,109.82 135.32,58.83 206.15,58.83 207.03,60.1 207.92,61.35 208.8,62.58 209.69,63.8 210.57,65.01 211.46,66.2 212.34,67.38 213.23,68.54 214.11,69.69 215,70.83 215.89,71.95 216.77,73.06 217.66,74.16 218.54,75.24 219.43,76.31 220.31,77.37 221.2,78.42 222.08,79.46 222.97,80.48 223.85,81.49 224.74,82.5 225.62,83.49 226.51,84.47 227.39,85.44 228.28,86.39 229.17,87.34 230.05,88.28 230.94,89.21 231.82,90.13 232.71,91.04 233.59,91.94 234.48,92.83 235.36,93.71 236.25,94.58 237.13,95.44 238.02,96.29 238.9,97.14 239.79,97.98 240.67,98.8 241.56,99.62 242.44,100.44 243.33,101.24 244.22,102.04 245.1,102.82 245.99,103.61 246.87,104.38 247.76,105.14 248.64,105.9 249.53,106.65 250.41,107.4 251.3,108.13 252.18,108.86 253.07,109.58 253.36,109.82 253.36,262.81\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"262.81\" x2=\"408\" y2=\"262.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"64.5\" y1=\"294.68\" x2=\"64.5\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,262.81 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M64.5,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"64.5\" y1=\"58.83\" x2=\"135.32\" y2=\"58.83\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.32\" y1=\"58.83\" x2=\"135.32\" y2=\"262.81\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"206.15\" y1=\"58.83\" x2=\"206.15\" y2=\"262.81\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.5\" y1=\"160.82\" x2=\"347.8\" y2=\"160.82\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.8\" y1=\"160.82\" x2=\"347.8\" y2=\"262.81\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.5\" y1=\"160.82\" x2=\"135.32\" y2=\"58.83\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.32\" y1=\"58.83\" x2=\"206.15\" y2=\"58.83\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"206.15,58.83 207.03,60.1 207.92,61.35 208.8,62.58 209.69,63.8 210.57,65.01 211.46,66.2 212.34,67.38 213.23,68.54 214.11,69.69 215,70.83 215.89,71.95 216.77,73.06 217.66,74.16 218.54,75.24 219.43,76.31 220.31,77.37 221.2,78.42 222.08,79.46 222.97,80.48 223.85,81.49 224.74,82.5 225.62,83.49 226.51,84.47 227.39,85.44 228.28,86.39 229.17,87.34 230.05,88.28 230.94,89.21 231.82,90.13 232.71,91.04 233.59,91.94 234.48,92.83 235.36,93.71 236.25,94.58 237.13,95.44 238.02,96.29 238.9,97.14 239.79,97.98 240.67,98.8 241.56,99.62 242.44,100.44 243.33,101.24 244.22,102.04 245.1,102.82 245.99,103.61 246.87,104.38 247.76,105.14 248.64,105.9 249.53,106.65 250.41,107.4 251.3,108.13 252.18,108.86 253.07,109.58 253.95,110.3 254.84,111.01 255.72,111.71 256.61,112.41 257.5,113.1 258.38,113.78 259.27,114.46 260.15,115.13 261.04,115.8 261.92,116.46 262.81,117.11 263.69,117.76 264.58,118.4 265.46,119.03 266.35,119.66 267.23,120.29 268.12,120.91 269,121.52 269.89,122.13 270.78,122.74 271.66,123.34 272.55,123.93 273.43,124.52 274.32,125.1 275.2,125.68 276.09,126.25 276.97,126.82 277.86,127.39 278.74,127.95 279.63,128.5 280.51,129.05 281.4,129.6 282.28,130.14 283.17,130.68 284.06,131.21 284.94,131.74 285.83,132.26 286.71,132.78 287.6,133.3 288.48,133.81 289.37,134.32 290.25,134.82 291.14,135.32 292.02,135.82 292.91,136.31 293.79,136.8 294.68,137.28 295.56,137.76 296.45,138.24 297.33,138.71 298.22,139.18 299.11,139.65 299.99,140.11 300.88,140.57 301.76,141.03 302.65,141.48 303.53,141.93 304.42,142.38 305.3,142.82 306.19,143.26 307.07,143.7 307.96,144.13 308.84,144.56 309.73,144.99 310.61,145.41 311.5,145.83 312.39,146.25 313.27,146.66 314.16,147.08 315.04,147.48 315.93,147.89 316.81,148.29 317.7,148.69 318.58,149.09 319.47,149.49 320.35,149.88 321.24,150.27 322.12,150.65 323.01,151.04 323.89,151.42 324.78,151.8 325.67,152.18 326.55,152.55 327.44,152.92 328.32,153.29 329.21,153.66 330.09,154.02 330.98,154.38 331.86,154.74 332.75,155.1 333.63,155.45 334.52,155.8 335.4,156.15 336.29,156.5 337.17,156.84 338.06,157.19 338.94,157.53 339.83,157.87 340.72,158.2 341.6,158.54 342.49,158.87 343.37,159.2 344.26,159.53 345.14,159.85 346.03,160.18 346.91,160.5 347.8,160.82\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.5\" y1=\"109.82\" x2=\"369.05\" y2=\"109.82\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.91\" y1=\"109.82\" x2=\"99.91\" y2=\"262.81\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"253.36\" y1=\"109.82\" x2=\"253.36\" y2=\"262.81\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.91\" y1=\"259.81\" x2=\"99.91\" y2=\"265.81\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"135.32\" y1=\"259.81\" x2=\"135.32\" y2=\"265.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"206.15\" y1=\"259.81\" x2=\"206.15\" y2=\"265.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"253.36\" y1=\"259.81\" x2=\"253.36\" y2=\"265.81\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"347.8\" y1=\"259.81\" x2=\"347.8\" y2=\"265.81\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61.5\" y1=\"160.82\" x2=\"67.5\" y2=\"160.82\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61.5\" y1=\"109.82\" x2=\"67.5\" y2=\"109.82\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"61.5\" y1=\"58.83\" x2=\"67.5\" y2=\"58.83\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"72.5\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"50.5\" y=\"278.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"376.13\" y=\"280.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"385.34\" y=\"280.81\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">(分)</text><text x=\"95.91\" y=\"278.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">5</text><text x=\"131.32\" y=\"278.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><text x=\"202.15\" y=\"278.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">20</text><text x=\"240.36\" y=\"278.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">80/3</text><text x=\"343.8\" y=\"278.81\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">40</text><text x=\"46.5\" y=\"164.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">24</text><text x=\"46.5\" y=\"113.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">36</text><text x=\"46.5\" y=\"62.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">48</text><circle cx=\"64.5\" cy=\"160.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.5\" y=\"148.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"135.32\" cy=\"58.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"131.32\" y=\"50.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"206.15\" cy=\"58.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"210.15\" y=\"50.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"347.8\" cy=\"160.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"353.8\" y=\"156.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"99.91\" cy=\"109.82\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"83.91\" y=\"103.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"253.36\" cy=\"109.82\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"259.36\" y=\"103.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"313.47\" y=\"102.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">y = 36</text></svg>",
        "caption": "画直线 $y=36$ 确定注意力不低于 $36$ 的起止时刻 $x=5$ 与 $x=\\dfrac{80}{3}$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "临界线 $y=36$，与图象交于 $E(5,36)$ 和 $F\\left(\\dfrac{80}{3},36\\right)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "起止时刻 $x=5$ 与 $x=\\dfrac{80}{3}$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "满足 $y\\ge36$ 的连续时段，时长 $\\dfrac{65}{3}$ 分钟（超过 $21$ 分钟）"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问没注意题图中连接点 $A$ 与点 $D$ 的水平虚线，不知道如何求点 $A$ 的纵坐标。",
      "第（3）问算完 $\\dfrac{80}{3}$ 后直接跟 $21$ 比较，忘了减去前面还没升到 $36$ 的 $5$ 分钟。"
    ],
    "summary": "分段函数应用题：先从图象中读出衔接点和水平/竖直对齐的虚线关系求各段解析式，再把临界值代入上升段和下降段求持续时长。"
  },
  "24": {
    "answer": "（1）$\\dfrac{16}{5}$；（2）$t=\\dfrac{30}{11}$ 或 $t=\\dfrac{50}{13}$",
    "knowledge": [
      {
        "name": "相似三角形的判定与性质",
        "content": "两个三角形有公共角且都是直角三角形时一定相似。注意“与……相似”没有固定顶点顺序，必须分两种对应关系讨论。"
      },
      {
        "name": "动点问题的取值范围",
        "content": "双动点同时运动且“一点停止另一点也停止”时，总运动时间由先到达终点的那个动点决定，解出的时间必须在有效范围内。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$，$BC=8$，$AC=6$",
        "m": "由勾股定理得斜边 $AB=10$，且 $\\sin A=\\dfrac{BC}{AB}=\\dfrac{4}{5}$。",
        "at": [
          [
            1,
            "$AB=\\sqrt{AC^2+BC^2}=\\sqrt{6^2+8^2}=10$"
          ]
        ]
      },
      {
        "q": "动点 $Q$ 从 $B$ 点开始在线段 $BA$ 上以每秒 $2$ 个单位长度的速度向点 $A$ 移动",
        "m": "$BQ=2t$，注意要求的三角形边是 $AQ=AB-BQ=10-2t$，且点 $Q$ 到达 $A$ 只需 $5$ 秒。",
        "at": [
          [
            1,
            "$BQ=2t$，$AQ=AB-BQ=10-2t$"
          ]
        ]
      },
      {
        "q": "点 $P$ 从 $A$ 点开始在线段 $AC$ 上以每秒 $1$ 个单位长度的速度向点 $C$ 移动",
        "m": "$AP=t$，点 $P$ 走完 $AC$ 需 $6$ 秒。",
        "at": [
          [
            1,
            "$AP=t$"
          ]
        ]
      },
      {
        "q": "当一点停止运动，另一点也随之停止运动",
        "m": "点 $Q$ 走完用 $5$ 秒，比点 $P$ 的 $6$ 秒早，所以运动时间满足 $0\\le t\\le5$；构成三角形时 $0<t<5$。",
        "at": [
          [
            1,
            "所以构成 $\\triangle APQ$ 时 $0<t<5$"
          ]
        ]
      },
      {
        "q": "$\\triangle APQ$ 与 $\\triangle ABC$ 相似",
        "m": "用文字“与……相似”表示对应顶点未定，两个三角形有公共角 $\\angle A$，直角可能在点 $P$ 也可能在点 $Q$，必须分两种情况讨论。",
        "at": [
          [
            3,
            "分直角在点 $P$ 和直角在点 $Q$ 两种情况讨论"
          ]
        ]
      },
      {
        "goal": true,
        "q": "当 $t$ 为何值",
        "m": "分别按两种对应关系列比例式求 $t$，并检验是否都在 $0<t<5$ 内。"
      }
    ],
    "idea": "先用勾股定理求 $AB=10$ 并确定 $0<t<5$；第（1）问作 $QH\\perp AC$，用相似或 $\\sin A$ 求出高 $QH$ 再算面积；第（2）问按公共角 $\\angle A$，分 $\\angle APQ=90^\\circ$ 和 $\\angle AQP=90^\\circ$ 两种情况列比例式求 $t$。",
    "steps": [
      {
        "title": "先求 $AB$、表示动线段并定 $t$ 的范围",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$BC=8$，$AC=6$",
          "$AB=\\sqrt{AC^2+BC^2}=\\sqrt{6^2+8^2}=10$（勾股定理）",
          "点 $Q$ 走完 $BA$ 需 $\\dfrac{10}{2}=5$ 秒，点 $P$ 走完 $AC$ 需 $\\dfrac{6}{1}=6$ 秒",
          "$\\because$ 一点停止时另一点也停止，所以构成 $\\triangle APQ$ 时 $0<t<5$",
          "此时 $AP=t$，$BQ=2t$，$AQ=AB-BQ=10-2t$"
        ],
        "why": "先定下 $t$ 的有效范围，后面解出的答案才能检验是否合乎运动条件；特别注意 $Q$ 是从 $B$ 出发，所以 $AQ$ 是 $10-2t$ 而不是 $2t$。"
      },
      {
        "title": "（1）作高 $QH$ 求 $t=1$ 时 $\\triangle APQ$ 的面积",
        "work": [
          "当 $t=1$ 时，$AP=1$，$AQ=10-2\\times1=8$",
          "过点 $Q$ 作 $QH\\perp AC$ 于点 $H$（图 1 中红色虚线）",
          "$\\because\\angle AHQ=\\angle C=90^\\circ$，$\\angle QAH=\\angle BAC$（公共角）",
          "$\\therefore\\triangle AHQ\\sim\\triangle ACB$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{QH}{BC}=\\dfrac{AQ}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{QH}{8}=\\dfrac{8}{10}$（代入 $BC=8$，$AQ=8$，$AB=10$）",
          "$QH=\\dfrac{64}{10}=\\dfrac{32}{5}$",
          "$\\therefore S_{\\triangle APQ}=\\dfrac{1}{2}\\times AP\\times QH=\\dfrac{1}{2}\\times1\\times\\dfrac{32}{5}=\\dfrac{16}{5}$（图 1 中橙色区域）"
        ],
        "why": "选 $AP$ 作底，$AP$ 边上的高就是过点 $Q$ 向直线 $AC$ 作的垂线段 $QH$。"
      },
      {
        "title": "（2）分两种情况求相似时的 $t$",
        "work": [
          "$\\triangle APQ$ 与 $\\triangle ABC$ 有公共角 $\\angle A$（$\\angle A$ 是锐角，不可能是直角），分直角在点 $P$ 和直角在点 $Q$ 两种情况讨论：",
          "① 当 $\\angle APQ=90^\\circ$ 时（图 2 中红色虚线 $P_1Q_1$），$\\triangle APQ\\sim\\triangle ACB$",
          "$\\therefore\\dfrac{AP}{AC}=\\dfrac{AQ}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{t}{6}=\\dfrac{10-2t}{10}$（代入 $AP=t$，$AC=6$，$AQ=10-2t$，$AB=10$）",
          "$10t=6(10-2t)$（交叉相乘）",
          "$10t=60-12t$（去括号）",
          "$22t=60$（移项、合并），解得 $t=\\dfrac{30}{11}$",
          "检验：$0<\\dfrac{30}{11}<5$，满足条件",
          "② 当 $\\angle AQP=90^\\circ$ 时（图 2 中蓝色虚线 $P_2Q_2$），$\\triangle APQ\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{t}{10}=\\dfrac{10-2t}{6}$（代入 $AP=t$，$AB=10$，$AQ=10-2t$，$AC=6$）",
          "$6t=10(10-2t)$（交叉相乘）",
          "$6t=100-20t$（去括号）",
          "$26t=100$（移项、合并），解得 $t=\\dfrac{50}{13}$",
          "检验：$0<\\dfrac{50}{13}<5$，满足条件",
          "综上，当 $t=\\dfrac{30}{11}$ 或 $t=\\dfrac{50}{13}$ 时，$\\triangle APQ$ 与 $\\triangle ABC$ 相似"
        ],
        "why": "两个直角三角形共用锐角 $\\angle A$，只要另一个直角分别落在 $P$ 或 $Q$，就得到全部两种相似位置。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "当 $t=\\dfrac{30}{11}$ 或 $t=\\dfrac{50}{13}$ 时"
    ],
    "check": "代入两个 $t$ 值验证对应边比：① $t=\\dfrac{30}{11}$ 时，$AP=\\dfrac{30}{11}$，$AQ=10-\\dfrac{60}{11}=\\dfrac{50}{11}$，有 $\\dfrac{AP}{AQ}=\\dfrac{3}{5}=\\dfrac{AC}{AB}$；② $t=\\dfrac{50}{13}$ 时，$AP=\\dfrac{50}{13}$，$AQ=10-\\dfrac{100}{13}=\\dfrac{30}{13}$，有 $\\dfrac{AQ}{AP}=\\dfrac{3}{5}=\\dfrac{AC}{AB}$，两种情形均准确。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 421.66\"><polygon points=\"291.76,361.12 253.22,361.12 106.78,114.49\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"291.76,361.12 60.54,52.83 60.54,361.12\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"253.22\" y1=\"361.12\" x2=\"106.78\" y2=\"114.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"106.78\" y1=\"114.49\" x2=\"106.78\" y2=\"361.12\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.54,351.12 70.54,351.12 70.54,361.12\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"106.78,351.12 116.78,351.12 116.78,361.12\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"60.54\" cy=\"361.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.54\" y=\"373.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"60.54\" cy=\"52.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.54\" y=\"50.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"291.76\" cy=\"361.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"297.76\" y=\"373.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"253.22\" cy=\"361.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"249.22\" y=\"378.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"106.78\" cy=\"114.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"113.78\" y=\"109.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"106.78\" cy=\"361.12\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"101.78\" y=\"378.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "图 1：第（1）问 $t=1$ 时作高 $QH\\perp AC$ 求 $\\triangle APQ$ 的面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "作 $QH\\perp AC$ 于点 $H$，求得高 $QH=\\dfrac{32}{5}$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "第（1）问所求面积的 $\\triangle APQ$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 421.66\"><polygon points=\"291.76,361.12 186.66,361.12 186.66,220.99\" fill=\"#e11d48\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"291.76,361.12 143.54,361.12 238.4,289.98\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"291.76,361.12 60.54,52.83 60.54,361.12\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.66\" y1=\"361.12\" x2=\"186.66\" y2=\"220.99\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"143.54\" y1=\"361.12\" x2=\"238.4\" y2=\"289.98\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"186.66,351.12 196.66,351.12 196.66,361.12\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"230.4,295.98 236.4,303.98 244.4,297.98\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"60.54,351.12 70.54,351.12 70.54,361.12\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"60.54\" cy=\"361.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.54\" y=\"373.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"60.54\" cy=\"52.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.54\" y=\"50.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"291.76\" cy=\"361.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"297.76\" y=\"373.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"186.66\" cy=\"361.12\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"180.66\" y=\"378.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"186.66\" cy=\"220.99\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"194.66\" y=\"215.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"143.54\" cy=\"361.12\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"133.54\" y=\"378.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"238.4\" cy=\"289.98\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"246.4\" y=\"285.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "图 2：第（2）问 $\\triangle APQ$ 与 $\\triangle ABC$ 相似的两种位置",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况① $\\angle AP_1Q_1=90^\\circ$（$\\triangle AP_1Q_1\\sim\\triangle ACB$），$t=\\dfrac{30}{11}$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况② $\\angle AQ_2P_2=90^\\circ$（$\\triangle AP_2Q_2\\sim\\triangle ABC$），$t=\\dfrac{50}{13}$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $AQ$ 错写成 $2t$，忘记动点 $Q$ 是从点 $B$ 出发向点 $A$ 移动的，正确表达式是 $AQ=10-2t$。",
      "第（2）问漏掉分类讨论，只算了 $PQ\\parallel BC$（即 $\\angle APQ=90^\\circ$）这一种，丢掉了 $\\angle AQP=90^\\circ$ 的情况。"
    ],
    "summary": "动点相似问题：先写准每条动线段关于 $t$ 的表达式与 $t$ 的范围；看到“与……相似”且有公共角，必须分两组对应边比例讨论，最后检验 $t$ 的范围。"
  },
  "25": {
    "answer": "（1）$10$，$-48$；（2）① $Q\\left(10,-\\dfrac{24}{5}\\right)$；② $E$ 的坐标为 $\\left(-\\dfrac{8}{5},30\\right)$ 或 $\\left(\\dfrac{8}{3},-18\\right)$ 或 $(8,-6)$",
    "knowledge": [
      {
        "name": "菱形的对称性",
        "content": "菱形的对角线互相垂直平分，且菱形关于每条对角线轴对称。当一条对角线在 $y$ 轴上时，另外两个顶点关于 $y$ 轴对称。"
      },
      {
        "name": "旋转 $90^\\circ$ 构造全等直角三角形",
        "content": "把垂线段和动点组成的直角三角形整体绕旋转中心旋转 $90^\\circ$，竖直垂线段转成水平线段，垂直关系保持不变，从而直接定出旋转后动点所在的直线。"
      },
      {
        "name": "平行四边形对角线互相平分与中点坐标",
        "content": "平行四边形两条对角线的中点重合，因此一组对角顶点的纵坐标之和等于另一组对角顶点的纵坐标之和。四点顺序未定时，按谁与已知点作对角线分三种情况讨论。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $OABC$ 的点 $B$ 在 $y$ 轴上，点 $C$ 坐标为 $(8, 6)$",
        "m": "由 $OC=\\sqrt{8^2+6^2}=10$ 得菱形边长；对角线 $OB$ 在 $y$ 轴上，所以点 $A$ 与点 $C$ 关于 $y$ 轴对称，得 $A(-8,6)$、$B(0,12)$。",
        "at": [
          [
            1,
            "$\\therefore OC=\\sqrt{8^2+6^2}=\\sqrt{64+36}=10$"
          ],
          [
            1,
            "$\\therefore A(-8,6)$，$B(0,12)$"
          ]
        ]
      },
      {
        "q": "双曲线 $y=\\frac{k}{x}$ 的图象经过点 $A$",
        "m": "代入 $A(-8,6)$ 求出 $k=-48$，后面求点 $Q$ 和点 $E$ 都要代回 $y=-\\dfrac{48}{x}$。",
        "at": [
          [
            1,
            "$\\therefore k=(-8)\\times6=-48$"
          ]
        ]
      },
      {
        "q": "点 $B$ 关于点 $O$ 的对称点为 $D$ 点，过 $D$ 作直线 $l$ 垂直于 $y$ 轴",
        "m": "$B(0,12)$ 的对称点是 $D(0,-12)$，直线 $l$ 就是水平直线 $y=-12$，动点 $P$ 的纵坐标恒为 $-12$。",
        "at": [
          [
            2,
            "$\\therefore D(0,-12)$，直线 $l$ 上所有点的纵坐标都是 $-12$"
          ]
        ]
      },
      {
        "q": "将点 $P$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得点 $Q$",
        "m": "把过 $A$ 向直线 $l$ 作的垂线段 $AT$ 一起绕 $A$ 逆时针转 $90^\\circ$ 到 $AG$，可直接证明点 $Q$ 一定在竖直线 $x=10$ 上。",
        "at": [
          [
            2,
            "把 $\\mathrm{Rt}\\triangle ATP$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得 $\\mathrm{Rt}\\triangle AGQ$"
          ]
        ]
      },
      {
        "q": "$P$、$E$、$A$、$B$ 四点构成平行四边形",
        "m": "四个顶点顺序未固定，按 $AB$、$AP$、$AE$ 分别作为对角线分成三种情况，用对角顶点纵坐标之和相等求 $y_E$。",
        "at": [
          [
            3,
            "按 $AB$、$AP$、$AE$ 分别作平行四边形的一条对角线，分三种情况讨论"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $E$ 的坐标",
        "m": "三种情况分别算出 $y_E$，再代入 $y=-\\dfrac{48}{x}$ 求出对应的 $x_E$。"
      }
    ],
    "idea": "第（1）问用菱形对称性得边长 $10$、$A(-8,6)$、$B(0,12)$ 和 $k=-48$；第（2）①问过 $A$ 作 $AT\\perp l$，将 $\\mathrm{Rt}\\triangle ATP$ 整体逆时针转 $90^\\circ$ 定出 $x_Q=10$，再代入双曲线求 $y_Q$；第（2）②问利用 $y_P=-12$ 固定，按三条不同对角线用纵坐标之和相等求出三个 $y_E$，再代入双曲线求 $x_E$。",
    "steps": [
      {
        "title": "（1）求菱形边长、点 $A$ 和 $B$ 的坐标及 $k$",
        "work": [
          "$\\because$ 点 $C$ 的坐标为 $(8,6)$，$O(0,0)$",
          "$\\therefore OC=\\sqrt{8^2+6^2}=\\sqrt{64+36}=10$（勾股定理），即菱形 $OABC$ 的边长为 $10$",
          "$\\because$ 菱形 $OABC$ 的对角线 $OB$ 在 $y$ 轴上，且菱形对角线互相垂直平分",
          "$\\therefore$ 点 $A$ 与点 $C(8,6)$ 关于 $y$ 轴对称，对角线交点为 $(0,6)$",
          "$\\therefore A(-8,6)$，$B(0,12)$（$OB=2\\times6=12$）",
          "$\\because$ 双曲线 $y=\\dfrac{k}{x}$ 经过点 $A(-8,6)$",
          "$\\therefore k=(-8)\\times6=-48$，双曲线的解析式为 $y=-\\dfrac{48}{x}$"
        ],
        "why": "先求出 $A$、$B$ 的坐标和双曲线解析式，这是后面两小问共同的基础。"
      },
      {
        "title": "（2）① 旋转直角三角形求点 $Q$ 的坐标",
        "work": [
          "$\\because$ 点 $D$ 与 $B(0,12)$ 关于原点 $O$ 对称，且 $l\\perp y$ 轴",
          "$\\therefore D(0,-12)$，直线 $l$ 上所有点的纵坐标都是 $-12$",
          "过点 $A(-8,6)$ 作 $AT\\perp l$ 于点 $T$（图 1 中红色虚线），则 $T(-8,-12)$，$AT=6-(-12)=18$",
          "将点 $T$ 绕点 $A(-8,6)$ 逆时针旋转 $90^\\circ$ 得点 $G$：竖直向下的线段 $AT$ 逆时针旋转 $90^\\circ$ 后变成水平向右的线段 $AG$（图 1 中蓝色虚线），$AG=AT=18$",
          "$\\therefore$ 点 $G$ 的坐标为 $(-8+18,\\ 6)$，即 $G(10,6)$",
          "若点 $P$ 与 $T$ 重合，则点 $Q$ 与 $G(10,6)$ 重合，但 $10\\times6=60\\ne-48$，不在双曲线上，故 $P$ 与 $T$ 不重合",
          "把 $\\mathrm{Rt}\\triangle ATP$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得 $\\mathrm{Rt}\\triangle AGQ$（图 1 中橙色阴影与蓝色阴影全等）",
          "$\\therefore\\angle AGQ=\\angle ATP=90^\\circ$（旋转前后的图形全等，对应角相等）",
          "$\\because AG$ 平行于 $x$ 轴，$QG\\perp AG$",
          "$\\therefore QG\\perp x$ 轴，点 $Q$ 的横坐标与点 $G$ 相同，即 $x_Q=10$",
          "$\\because$ 点 $Q$ 在双曲线 $y=-\\dfrac{48}{x}$ 上",
          "$\\therefore y_Q=-\\dfrac{48}{10}=-\\dfrac{24}{5}$",
          "$\\therefore$ 点 $Q$ 的坐标为 $Q\\left(10,-\\dfrac{24}{5}\\right)$"
        ],
        "why": "把动点 $P$ 和垂足 $T$ 一起绕点 $A$ 旋转，无论点 $P$ 在点 $T$ 的左边还是右边，点 $Q$ 都落在垂直于 $x$ 轴的直线 $x=10$ 上，无需分类讨论。"
      },
      {
        "title": "（2）② 分类讨论求点 $E$ 的坐标",
        "work": [
          "已知 $A(-8,6)$，$B(0,12)$，点 $P$ 在直线 $l$ 上故 $y_P=-12$，点 $E$ 在双曲线 $y=-\\dfrac{48}{x}$ 上",
          "平行四边形的两条对角线互相平分，所以两条对角线中点的纵坐标相等，即两组对角顶点的纵坐标之和相等",
          "按 $AB$、$AP$、$AE$ 分别作平行四边形的一条对角线，分三种情况讨论（图 2）：",
          "① 当 $AB$ 为对角线、$PE$ 为另一条对角线时（图 2 中红色虚线）：",
          "$y_A+y_B=y_P+y_E$，即 $6+12=-12+y_E$，解得 $y_E=30$",
          "代入 $y=-\\dfrac{48}{x}$，得 $x_E=-\\dfrac{48}{30}=-\\dfrac{8}{5}$，此时 $E_1\\left(-\\dfrac{8}{5},30\\right)$",
          "② 当 $AP$ 为对角线、$BE$ 为另一条对角线时（图 2 中蓝色虚线）：",
          "$y_A+y_P=y_B+y_E$，即 $6+(-12)=12+y_E$，解得 $y_E=-18$",
          "代入 $y=-\\dfrac{48}{x}$，得 $x_E=-\\dfrac{48}{-18}=\\dfrac{8}{3}$，此时 $E_2\\left(\\dfrac{8}{3},-18\\right)$",
          "③ 当 $AE$ 为对角线、$BP$ 为另一条对角线时（图 2 中绿色虚线）：",
          "$y_A+y_E=y_B+y_P$，即 $6+y_E=12+(-12)$，解得 $y_E=-6$",
          "代入 $y=-\\dfrac{48}{x}$，得 $x_E=-\\dfrac{48}{-6}=8$，此时 $E_3(8,-6)$",
          "（经检验，三种情况对应的点 $P$ 依次为 $\\left(-\\dfrac{32}{5},-12\\right)$、$\\left(\\dfrac{32}{3},-12\\right)$、$(0,-12)$，均不在直线 $AB$ 上，四点不共线，都能构成平行四边形）",
          "综上，点 $E$ 的坐标为 $\\left(-\\dfrac{8}{5},30\\right)$ 或 $\\left(\\dfrac{8}{3},-18\\right)$ 或 $(8,-6)$"
        ],
        "why": "$A$、$B$、$P$ 三个点的纵坐标全都确定，抓住“对角顶点纵坐标之和相等”一步就能求出 $y_E$，再由双曲线直接算出 $x_E$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "点 $E$ 的坐标为 $\\left(-\\dfrac{8}{5},30\\right)$ 或 $\\left(\\dfrac{8}{3},-18\\right)$ 或 $(8,-6)$"
    ],
    "check": "反算第（2）①问点 $P$ 的坐标检验：由 $GQ=6-\\left(-\\dfrac{24}{5}\\right)=\\dfrac{54}{5}$ 得 $PT=\\dfrac{54}{5}$，$P\\left(-\\dfrac{94}{5},-12\\right)$。此时 $AP^2=\\left(\\dfrac{54}{5}\\right)^2+18^2=\\dfrac{11016}{25}$，$AQ^2=18^2+\\left(\\dfrac{54}{5}\\right)^2=\\dfrac{11016}{25}$，$PQ^2=\\left(\\dfrac{144}{5}\\right)^2+\\left(\\dfrac{36}{5}\\right)^2=\\dfrac{22032}{25}=AP^2+AQ^2$，满足 $AP=AQ$ 且 $\\angle PAQ=90^\\circ$，完全正确。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 368.88\"><polygon points=\"166.75,116.36 166.75,309.36 50.95,309.36\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"166.75,116.36 359.75,116.36 359.75,232.16\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"180.69\" x2=\"408\" y2=\"180.69\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"252.53\" y1=\"346.88\" x2=\"252.53\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,180.69 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M252.53,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"32.72,155.58 33.87,155.45 35.01,155.32 36.16,155.18 37.31,155.05 38.45,154.91 39.6,154.77 40.74,154.63 41.89,154.49 43.04,154.35 44.18,154.2 45.33,154.06 46.47,153.91 47.62,153.76 48.77,153.61 49.91,153.45 51.06,153.3 52.2,153.14 53.35,152.98 54.5,152.82 55.64,152.66 56.79,152.5 57.93,152.33 59.08,152.16 60.22,151.99 61.37,151.82 62.52,151.65 63.66,151.47 64.81,151.29 65.95,151.11 67.1,150.93 68.25,150.74 69.39,150.56 70.54,150.37 71.68,150.17 72.83,149.98 73.98,149.78 75.12,149.58 76.27,149.38 77.41,149.18 78.56,148.97 79.71,148.76 80.85,148.54 82,148.33 83.14,148.11 84.29,147.89 85.44,147.66 86.58,147.43 87.73,147.2 88.87,146.97 90.02,146.73 91.17,146.49 92.31,146.25 93.46,146 94.6,145.75 95.75,145.49 96.89,145.23 98.04,144.97 99.19,144.7 100.33,144.43 101.48,144.16 102.62,143.88 103.77,143.59 104.92,143.3 106.06,143.01 107.21,142.71 108.35,142.41 109.5,142.11 110.65,141.79 111.79,141.48 112.94,141.16 114.08,140.83 115.23,140.5 116.38,140.16 117.52,139.81 118.67,139.46 119.81,139.11 120.96,138.75 122.11,138.38 123.25,138 124.4,137.62 125.54,137.23 126.69,136.84 127.84,136.43 128.98,136.02 130.13,135.6 131.27,135.18 132.42,134.74 133.56,134.3 134.71,133.85 135.86,133.39 137,132.92 138.15,132.44 139.29,131.95 140.44,131.46 141.59,130.95 142.73,130.43 143.88,129.9 145.02,129.36 146.17,128.8 147.32,128.24 148.46,127.66 149.61,127.07 150.75,126.47 151.9,125.85 153.05,125.22 154.19,124.57 155.34,123.91 156.48,123.23 157.63,122.54 158.78,121.83 159.92,121.1 161.07,120.35 162.21,119.59 163.36,118.8 164.51,118 165.65,117.17 166.8,116.32 167.94,115.45 169.09,114.55 170.23,113.63 171.38,112.68 172.53,111.71 173.67,110.71 174.82,109.68 175.96,108.61 177.11,107.52 178.26,106.39 179.4,105.22 180.55,104.02 181.69,102.78 182.84,101.5 183.99,100.18 185.13,98.81 186.28,97.39 187.42,95.93 188.57,94.41 189.72,92.83 190.86,91.2 192.01,89.51 193.15,87.75 194.3,85.92 195.45,84.02 196.59,82.03 197.74,79.97 198.88,77.82 200.03,75.57 201.18,73.23 202.32,70.78 203.47,68.21 204.61,65.52 205.76,62.7 206.9,59.73 208.05,56.62 209.2,53.34 210.34,49.88 211.49,46.22 212.63,42.36 213.78,38.27 214.93,33.93 216.07,29.32\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"288.98,332.06 289.68,329.22 290.38,326.49 291.07,323.85 291.77,321.31 292.47,318.85 293.16,316.48 293.86,314.2 294.56,311.98 295.26,309.84 295.95,307.77 296.65,305.76 297.35,303.81 298.04,301.93 298.74,300.1 299.44,298.33 300.13,296.6 300.83,294.93 301.53,293.31 302.23,291.73 302.92,290.19 303.62,288.7 304.32,287.25 305.01,285.83 305.71,284.45 306.41,283.11 307.1,281.8 307.8,280.53 308.5,279.28 309.19,278.07 309.89,276.89 310.59,275.73 311.29,274.61 311.98,273.51 312.68,272.43 313.38,271.38 314.07,270.35 314.77,269.35 315.47,268.37 316.16,267.41 316.86,266.47 317.56,265.55 318.25,264.65 318.95,263.77 319.65,262.9 320.35,262.06 321.04,261.23 321.74,260.42 322.44,259.63 323.13,258.85 323.83,258.08 324.53,257.33 325.22,256.6 325.92,255.88 326.62,255.17 327.32,254.48 328.01,253.79 328.71,253.13 329.41,252.47 330.1,251.82 330.8,251.19 331.5,250.57 332.19,249.96 332.89,249.36 333.59,248.77 334.28,248.19 334.98,247.62 335.68,247.05 336.38,246.5 337.07,245.96 337.77,245.43 338.47,244.9 339.16,244.39 339.86,243.88 340.56,243.38 341.25,242.88 341.95,242.4 342.65,241.92 343.34,241.45 344.04,240.99 344.74,240.53 345.44,240.08 346.13,239.64 346.83,239.21 347.53,238.78 348.22,238.35 348.92,237.94 349.62,237.53 350.31,237.12 351.01,236.72 351.71,236.33 352.41,235.94 353.1,235.56 353.8,235.18 354.5,234.81 355.19,234.44 355.89,234.08 356.59,233.72 357.28,233.37 357.98,233.02 358.68,232.68 359.37,232.34 360.07,232 360.77,231.67 361.47,231.35 362.16,231.02 362.86,230.71 363.56,230.39 364.25,230.08 364.95,229.77 365.65,229.47 366.34,229.17 367.04,228.88 367.74,228.59 368.44,228.3 369.13,228.01 369.83,227.73 370.53,227.46 371.22,227.18 371.92,226.91 372.62,226.64 373.31,226.38 374.01,226.11 374.71,225.85 375.4,225.6 376.1,225.35 376.8,225.09 377.5,224.85 378.19,224.6 378.89,224.36 379.59,224.12 380.28,223.88 380.98,223.65 381.68,223.42 382.37,223.19 383.07,222.96 383.77,222.74 384.46,222.51 385.16,222.29 385.86,222.08 386.56,221.86 387.25,221.65 387.95,221.44 388.65,221.23 389.34,221.02 390.04,220.82 390.74,220.62 391.43,220.42 392.13,220.22 392.83,220.02 393.52,219.83 394.22,219.63 394.92,219.44 395.62,219.26 396.31,219.07 397.01,218.88 397.71,218.7 398.4,218.52 399.1,218.34 399.8,218.16 400.49,217.98\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"252.53,180.69 166.75,116.36 252.53,52.02 338.31,116.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.72\" y1=\"309.36\" x2=\"397.28\" y2=\"309.36\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"166.75\" y1=\"116.36\" x2=\"50.95\" y2=\"309.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"166.75\" y1=\"116.36\" x2=\"359.75\" y2=\"232.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"166.75\" y1=\"116.36\" x2=\"166.75\" y2=\"309.36\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"166.75\" y1=\"116.36\" x2=\"359.75\" y2=\"116.36\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"359.75\" y1=\"116.36\" x2=\"359.75\" y2=\"232.16\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"198.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"260.53\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"238.53\" y=\"196.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"162.12,124.07 169.84,128.7 174.47,120.99\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"166.75,300.36 157.75,300.36 157.75,309.36\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"350.75,116.36 350.75,125.36 359.75,125.36\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"166.75\" cy=\"116.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150.75\" y=\"110.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"252.53\" cy=\"52.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"258.53\" y=\"50.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"338.31\" cy=\"116.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"341.31\" y=\"108.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"252.53\" cy=\"309.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.53\" y=\"324.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"50.95\" cy=\"309.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.95\" y=\"325.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"359.75\" cy=\"232.16\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"365.75\" y=\"238.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text><circle cx=\"166.75\" cy=\"309.36\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"171.75\" y=\"324.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">T</text><circle cx=\"359.75\" cy=\"116.36\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"365.75\" y=\"110.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><text x=\"388.56\" y=\"303.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l</text></svg>",
        "caption": "图 1：第（2）①问把 $\\mathrm{Rt}\\triangle ATP$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得 $\\mathrm{Rt}\\triangle AGQ$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $A$ 作 $AT\\perp l$ 于 $T(-8,-12)$，$AT=18$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "旋转后 $AG=18$ 水平向右，$QG\\perp AG$，故 $x_Q=10$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "旋转前的 $\\mathrm{Rt}\\triangle ATP$，与蓝色 $\\mathrm{Rt}\\triangle AGQ$ 全等"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 433.43\"><line x1=\"22\" y1=\"257\" x2=\"398\" y2=\"257\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"203.29\" y1=\"411.43\" x2=\"203.29\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,257 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M203.29,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"31.4,230.81 32.35,230.67 33.3,230.52 34.25,230.37 35.2,230.22 36.15,230.07 37.1,229.92 38.05,229.76 39,229.6 39.95,229.44 40.9,229.28 41.85,229.12 42.8,228.95 43.75,228.79 44.7,228.62 45.65,228.45 46.6,228.27 47.55,228.1 48.5,227.92 49.45,227.74 50.4,227.56 51.35,227.38 52.3,227.19 53.25,227 54.2,226.81 55.15,226.62 56.1,226.42 57.05,226.22 58,226.02 58.95,225.82 59.9,225.61 60.85,225.4 61.8,225.19 62.75,224.97 63.7,224.75 64.65,224.53 65.6,224.31 66.55,224.08 67.5,223.85 68.45,223.62 69.4,223.38 70.35,223.14 71.3,222.9 72.25,222.65 73.2,222.4 74.15,222.14 75.1,221.89 76.05,221.62 77,221.36 77.95,221.09 78.9,220.81 79.85,220.54 80.8,220.25 81.75,219.96 82.7,219.67 83.65,219.38 84.6,219.08 85.55,218.77 86.5,218.46 87.45,218.14 88.4,217.82 89.35,217.49 90.3,217.16 91.25,216.82 92.2,216.48 93.15,216.13 94.1,215.78 95.05,215.41 96,215.05 96.95,214.67 97.9,214.29 98.86,213.9 99.81,213.5 100.76,213.1 101.71,212.69 102.66,212.27 103.61,211.85 104.56,211.41 105.51,210.97 106.46,210.52 107.41,210.06 108.36,209.59 109.31,209.11 110.26,208.62 111.21,208.12 112.16,207.61 113.11,207.09 114.06,206.56 115.01,206.01 115.96,205.46 116.91,204.89 117.86,204.31 118.81,203.72 119.76,203.12 120.71,202.5 121.66,201.86 122.61,201.21 123.56,200.55 124.51,199.87 125.46,199.17 126.41,198.45 127.36,197.72 128.31,196.97 129.26,196.2 130.21,195.41 131.16,194.6 132.11,193.76 133.06,192.91 134.01,192.03 134.96,191.13 135.91,190.2 136.86,189.24 137.81,188.26 138.76,187.25 139.71,186.21 140.66,185.13 141.61,184.02 142.56,182.88 143.51,181.7 144.46,180.49 145.41,179.23 146.36,177.93 147.31,176.59 148.26,175.2 149.21,173.77 150.16,172.28 151.11,170.74 152.06,169.14 153.01,167.48 153.96,165.75 154.91,163.96 155.86,162.1 156.81,160.16 157.76,158.13 158.71,156.03 159.66,153.83 160.61,151.53 161.56,149.13 162.51,146.62 163.46,143.98 164.41,141.22 165.36,138.32 166.31,135.27 167.26,132.06 168.21,128.68 169.16,125.11 170.11,121.33 171.06,117.33 172.01,113.09 172.96,108.58 173.91,103.78 174.86,98.65 175.81,93.18 176.76,87.31 177.71,81.01 178.66,74.22 179.61,66.88 180.56,58.93 181.51,50.29 182.46,40.86 183.41,30.53\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"234.84,399.63 235.8,395.41 236.76,391.44 237.73,387.69 238.69,384.14 239.65,380.78 240.61,377.59 241.57,374.57 242.53,371.69 243.49,368.95 244.45,366.33 245.41,363.84 246.37,361.46 247.34,359.18 248.3,357 249.26,354.91 250.22,352.9 251.18,350.98 252.14,349.13 253.1,347.35 254.06,345.64 255.02,344 255.98,342.41 256.95,340.88 257.91,339.4 258.87,337.98 259.83,336.6 260.79,335.27 261.75,333.99 262.71,332.74 263.67,331.54 264.63,330.37 265.59,329.24 266.56,328.14 267.52,327.07 268.48,326.04 269.44,325.04 270.4,324.06 271.36,323.12 272.32,322.2 273.28,321.3 274.24,320.43 275.2,319.58 276.17,318.76 277.13,317.96 278.09,317.17 279.05,316.41 280.01,315.66 280.97,314.94 281.93,314.23 282.89,313.54 283.85,312.87 284.81,312.21 285.77,311.56 286.74,310.94 287.7,310.32 288.66,309.72 289.62,309.13 290.58,308.56 291.54,308 292.5,307.45 293.46,306.91 294.42,306.39 295.38,305.87 296.35,305.37 297.31,304.87 298.27,304.39 299.23,303.91 300.19,303.45 301.15,302.99 302.11,302.54 303.07,302.11 304.03,301.68 304.99,301.25 305.96,300.84 306.92,300.43 307.88,300.03 308.84,299.64 309.8,299.26 310.76,298.88 311.72,298.51 312.68,298.14 313.64,297.79 314.6,297.43 315.57,297.09 316.53,296.75 317.49,296.41 318.45,296.08 319.41,295.76 320.37,295.44 321.33,295.13 322.29,294.82 323.25,294.52 324.21,294.22 325.18,293.93 326.14,293.64 327.1,293.35 328.06,293.07 329.02,292.8 329.98,292.53 330.94,292.26 331.9,292 332.86,291.74 333.82,291.48 334.79,291.23 335.75,290.98 336.71,290.73 337.67,290.49 338.63,290.26 339.59,290.02 340.55,289.79 341.51,289.56 342.47,289.34 343.43,289.12 344.39,288.9 345.36,288.68 346.32,288.47 347.28,288.26 348.24,288.05 349.2,287.85 350.16,287.64 351.12,287.45 352.08,287.25 353.04,287.05 354,286.86 354.97,286.67 355.93,286.49 356.89,286.3 357.85,286.12 358.81,285.94 359.77,285.76 360.73,285.59 361.69,285.41 362.65,285.24 363.61,285.07 364.58,284.91 365.54,284.74 366.5,284.58 367.46,284.42 368.42,284.26 369.38,284.1 370.34,283.94 371.3,283.79 372.26,283.64 373.22,283.49 374.19,283.34 375.15,283.19 376.11,283.04 377.07,282.9 378.03,282.76 378.99,282.62 379.95,282.48 380.91,282.34 381.87,282.2 382.83,282.07 383.8,281.93 384.76,281.8 385.72,281.67 386.68,281.54 387.64,281.41 388.6,281.29\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"31.4\" y1=\"340.79\" x2=\"384.57\" y2=\"340.79\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.86\" y1=\"215.1\" x2=\"203.29\" y2=\"173.21\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95.86,215.1 181.8,47.51 203.29,173.21 117.34,340.79\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"203.29,173.21 346.52,340.79 239.1,382.69 95.86,215.1\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"203.29,173.21 310.71,298.9 203.29,340.79 95.86,215.1\" stroke=\"#16a34a\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"275\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"211.29\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"189.29\" y=\"273\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"95.86\" cy=\"215.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"79.86\" y=\"211.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"203.29\" cy=\"173.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"209.29\" y=\"169.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"181.8\" cy=\"47.51\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"153\" y=\"50\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"117.34\" cy=\"340.79\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"103.34\" y=\"356.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"239.1\" cy=\"382.69\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"248\" y=\"396\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"346.52\" cy=\"340.79\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"351.52\" y=\"355.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"310.71\" cy=\"298.9\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"315.71\" y=\"286.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">E<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"203.29\" cy=\"340.79\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"156\" y=\"357\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">P<tspan font-size=\"11\" dy=\"4\">3</tspan>(D)</text><text x=\"377.86\" y=\"334.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l</text></svg>",
        "caption": "图 2：第（2）②问按三种对角线构成的平行四边形与三个点 $E$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况① $AB$ 为对角线，得 $E_1\\left(-\\dfrac{8}{5},30\\right)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况② $AP$ 为对角线，得 $E_2\\left(\\dfrac{8}{3},-18\\right)$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "情况③ $AE$ 为对角线，得 $E_3(8,-6)$（此时 $P_3$ 与 $D$ 重合）"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（1）问把点 $B$ 的纵坐标错当成 $6$，忘记 $C(8,6)$ 的纵坐标 $6$ 只是对角线 $OB$ 的一半，$B$ 的坐标应是 $(0,12)$。",
      "第（2）②问只按字母顺序写平行四边形 $PEAB$，漏掉另外两种对角线分法。"
    ],
    "summary": "坐标系中旋转 $90^\\circ$ 动点问题，把点到定直线的垂线段一起旋转 $90^\\circ$ 可直接定出轨迹直线；四点构成平行四边形按三条不同对角线分三类，用对角顶点坐标和相等求解最快。"
  },
  "26": {
    "answer": "（1）$1$，$90^\\circ$；（2）$\\dfrac{CF}{AE}=\\dfrac{\\sqrt{3}}{3}$，$\\angle ACF=90^\\circ$；（3）$CF$ 的长为 $\\sqrt{3}-1$ 或 $\\sqrt{3}+1$",
    "knowledge": [
      {
        "name": "旋转型全等与旋转型相似（手拉手模型）",
        "content": "两个有公共顶点的直角三角形，若顶角都是 $90^\\circ$ 且两条直角边的比相等，把公共顶角同时加上或减去重叠角后，可证另外两顶点分别连成的两个三角形全等或相似。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。当两个直角三角形共用同一条斜边时，斜边中点到两个直角顶点的距离相等。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "得 $BA=BC$、$\\angle ABC=90^\\circ$、$\\angle BAC=\\angle ACB=45^\\circ$，第（1）问用来证 $\\triangle ABE\\cong\\triangle CBF$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ]
        ]
      },
      {
        "q": "矩形 $ABCD$ 和 $\\mathrm{Rt}\\triangle BEF$ 中，$\\angle EBF=90^\\circ$，$\\angle ACB=\\angle EFB=60^\\circ$",
        "m": "两个直角三角形都是含 $30^\\circ$、$60^\\circ$ 的直角三角形，短直角边与长直角边的比都是 $\\dfrac{\\sqrt{3}}{3}$，第（2）问用来证 $\\triangle CBF\\sim\\triangle ABE$。",
        "at": [
          [
            2,
            "$\\therefore\\dfrac{CB}{AB}=\\tan30^\\circ=\\dfrac{\\sqrt{3}}{3}$"
          ],
          [
            2,
            "$\\dfrac{BF}{BE}=\\tan30^\\circ=\\dfrac{\\sqrt{3}}{3}$"
          ]
        ]
      },
      {
        "q": "直线 $AC$ 上一动点",
        "m": "点 $E$ 不限于线段 $AC$，还可以在 $AC$ 的延长线上，所以距垂足 $H$ 为 $\\sqrt{3}$ 的位置有两个。",
        "at": [
          [
            5,
            "点 $E$ 在直线 $AC$ 上且 $HE=\\sqrt{3}$，分两个位置"
          ]
        ]
      },
      {
        "q": "线段 $EF$ 的中点 $M$",
        "m": "$EF$ 同时是 $\\mathrm{Rt}\\triangle EBF$ 和 $\\mathrm{Rt}\\triangle ECF$ 的斜边，因此恒有 $BM=CM=\\dfrac{1}{2}EF$。",
        "at": [
          [
            3,
            "$\\therefore BM=\\dfrac{1}{2}EF$，$CM=\\dfrac{1}{2}EF$"
          ]
        ]
      },
      {
        "q": "$AB=2\\sqrt{3}$，则当 $\\triangle CBM$ 是直角三角形时",
        "m": "先由 $AB=2\\sqrt{3}$ 得 $BC=2$；再由 $BM=CM$ 推出直角只能是 $\\angle BMC=90^\\circ$，从而定出 $EF$ 和 $BE$ 的长。",
        "at": [
          [
            4,
            "$\\because BM=CM$，$\\triangle CBM$ 是等腰三角形，两个底角 $\\angle MBC=\\angle MCB$ 必为锐角"
          ]
        ]
      },
      {
        "goal": true,
        "q": "线段 $CF$ 的长",
        "m": "先求两种位置下 $AE$ 的长，再乘第（2）问的比值 $\\dfrac{\\sqrt{3}}{3}$ 得 $CF$。"
      }
    ],
    "idea": "第（1）问用正方形和旋转证 $\\triangle ABE\\cong\\triangle CBF$；第（2）问把全等类比升级为 $\\triangle CBF\\sim\\triangle ABE$；第（3）问由两个直角三角形共用斜边 $EF$ 得出 $BM=CM$，确定 $\\triangle CBM$ 必是以 $M$ 为直角顶点的等腰直角三角形，倒推出 $BE=\\sqrt{6}$，再作 $BH\\perp AC$ 用勾股定理算出两个 $AE$ 进而求 $CF$。",
    "steps": [
      {
        "title": "（1）证 $\\triangle ABE\\cong\\triangle CBF$，求比值与角度",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore BA=BC$，$\\angle ABC=90^\\circ$，$\\angle BAC=\\angle ACB=45^\\circ$（正方形四边相等、四角都是直角、对角线平分直角）",
          "$\\because BE$ 绕点 $B$ 顺时针旋转 $90^\\circ$ 到 $BF$",
          "$\\therefore BE=BF$，$\\angle EBF=90^\\circ$（旋转的性质）",
          "$\\therefore\\angle ABC-\\angle EBC=\\angle EBF-\\angle EBC$，即 $\\angle ABE=\\angle CBF$",
          "在 $\\triangle ABE$ 和 $\\triangle CBF$ 中，$BA=BC$，$\\angle ABE=\\angle CBF$，$BE=BF$",
          "$\\therefore\\triangle ABE\\cong\\triangle CBF$（SAS）",
          "$\\therefore CF=AE$，$\\angle BCF=\\angle BAE=45^\\circ$（全等三角形对应边相等，对应角相等）",
          "$\\therefore\\dfrac{CF}{AE}=1$，$\\angle ACF=\\angle ACB+\\angle BCF=45^\\circ+45^\\circ=90^\\circ$"
        ],
        "why": "正方形的直角与旋转 $90^\\circ$ 共用重叠角 $\\angle EBC$，相减得到相等夹角，构成手拉手全等。"
      },
      {
        "title": "（2）类比证 $\\triangle CBF\\sim\\triangle ABE$，求比值与角度",
        "work": [
          "在矩形 $ABCD$ 中，$\\angle ABC=90^\\circ$，$\\angle ACB=60^\\circ$",
          "$\\therefore\\angle BAC=90^\\circ-60^\\circ=30^\\circ$（直角三角形两锐角互余）",
          "$\\therefore\\dfrac{CB}{AB}=\\tan30^\\circ=\\dfrac{\\sqrt{3}}{3}$（锐角正切的定义）",
          "在 $\\mathrm{Rt}\\triangle BEF$ 中，$\\angle EBF=90^\\circ$，$\\angle EFB=60^\\circ$",
          "$\\therefore\\angle BEF=90^\\circ-60^\\circ=30^\\circ$，$\\dfrac{BF}{BE}=\\tan30^\\circ=\\dfrac{\\sqrt{3}}{3}$",
          "$\\therefore\\dfrac{CB}{AB}=\\dfrac{BF}{BE}=\\dfrac{\\sqrt{3}}{3}$",
          "又 $\\because\\angle ABC=\\angle EBF=90^\\circ$",
          "$\\therefore\\angle ABC-\\angle EBC=\\angle EBF-\\angle EBC$，即 $\\angle ABE=\\angle CBF$（图 1 中红色角弧）",
          "$\\therefore\\triangle CBF\\sim\\triangle ABE$（两边成比例且夹角相等的两个三角形相似，图 1 中蓝色与橙色三角形）",
          "$\\therefore\\dfrac{CF}{AE}=\\dfrac{CB}{AB}=\\dfrac{\\sqrt{3}}{3}$（相似三角形的对应边成比例）",
          "$\\angle BCF=\\angle BAE=30^\\circ$（相似三角形的对应角相等，图 1 中绿色双角弧）",
          "$\\therefore\\angle ACF=\\angle ACB+\\angle BCF=60^\\circ+30^\\circ=90^\\circ$"
        ],
        "why": "沿用第（1）问的思路，把相等边换成成比例的边，全等就自然升级为相似。"
      },
      {
        "title": "（3）证结论仍成立并得 $BM=CM$",
        "work": [
          "当点 $E$ 在直线 $AC$ 上运动时（若点 $E$ 与 $A$ 重合，则点 $F$ 与 $C$ 重合，$BM=CM=BC=2$，$\\triangle CBM$ 为等边三角形；若点 $E$ 与 $C$ 重合，则 $BM=CM=\\dfrac{2\\sqrt{3}}{3}$，$\\angle BMC=120^\\circ$，均不是直角三角形，故点 $E$ 不与 $A$、$C$ 重合）：",
          "① 若点 $E$ 在线段 $AC$ 上，由第（2）问已证 $\\dfrac{CF}{AE}=\\dfrac{\\sqrt{3}}{3}$ 且 $\\angle ECF=\\angle ACF=90^\\circ$",
          "② 若点 $E$ 在线段 $AC$ 的延长线上（图 2 中 $E_2$），则 $\\angle ABE=\\angle ABC+\\angle CBE=90^\\circ+\\angle CBE$，$\\angle CBF=\\angle EBF+\\angle CBE=90^\\circ+\\angle CBE$，仍有 $\\angle ABE=\\angle CBF$ 且 $\\dfrac{CB}{AB}=\\dfrac{BF}{BE}=\\dfrac{\\sqrt{3}}{3}$，故 $\\triangle CBF\\sim\\triangle ABE$ 仍成立，得 $\\dfrac{CF}{AE}=\\dfrac{\\sqrt{3}}{3}$，$\\angle BCF=\\angle BAE=30^\\circ$",
          "此时 $\\angle BCE=180^\\circ-\\angle ACB=120^\\circ$，故 $\\angle ECF=\\angle BCE-\\angle BCF=120^\\circ-30^\\circ=90^\\circ$",
          "（若点 $E$ 在线段 $CA$ 的延长线上，由 $\\angle ABE=\\angle CBF=90^\\circ-\\angle FBA$ 仍得 $\\triangle CBF\\sim\\triangle ABE$，此时 $\\angle BCF=\\angle BAE=150^\\circ$，故 $\\angle ECF=\\angle BCF-\\angle ACB=150^\\circ-60^\\circ=90^\\circ$）",
          "$\\because\\angle EBF=90^\\circ$，$\\angle ECF=90^\\circ$，且点 $M$ 是 $EF$ 的中点",
          "$\\therefore BM=\\dfrac{1}{2}EF$，$CM=\\dfrac{1}{2}EF$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\therefore BM=CM$"
        ],
        "why": "$\\mathrm{Rt}\\triangle EBF$ 和 $\\mathrm{Rt}\\triangle ECF$ 共用同一条斜边 $EF$，取中点 $M$ 立刻锁死 $BM=CM$，这是整道题的破题点。"
      },
      {
        "title": "（3）由直角 $\\triangle CBM$ 倒推 $EF$ 和 $BE$ 的长",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$AB=2\\sqrt{3}$，$\\angle BAC=30^\\circ$",
          "$\\therefore BC=AB\\cdot\\tan30^\\circ=2\\sqrt{3}\\times\\dfrac{\\sqrt{3}}{3}=2$，$AC=2BC=4$（锐角正切的定义与直角三角形中 $30^\\circ$ 角所对直角边等于斜边的一半）",
          "$\\because BM=CM$，$\\triangle CBM$ 是等腰三角形，两个底角 $\\angle MBC=\\angle MCB$ 必为锐角",
          "$\\therefore$ 当 $\\triangle CBM$ 是直角三角形时，直角只能是 $\\angle BMC=90^\\circ$",
          "在等腰直角三角形 $CBM$ 中，$BM^2+CM^2=BC^2$（勾股定理）",
          "$2BM^2=2^2=4$，解得 $BM=\\sqrt{2}$（$BM>0$）",
          "$\\therefore EF=2BM=2\\sqrt{2}$",
          "在 $\\mathrm{Rt}\\triangle BEF$ 中，$\\angle EBF=90^\\circ$，$\\angle EFB=60^\\circ$",
          "$\\therefore BE=EF\\cdot\\sin60^\\circ=2\\sqrt{2}\\times\\dfrac{\\sqrt{3}}{2}=\\sqrt{6}$（锐角正弦的定义）"
        ],
        "why": "先定下直角顶点只能是 $M$，就不用盲目分三个直角顶点讨论；顺着 $BC\\to BM\\to EF\\to BE$ 一步步倒推。"
      },
      {
        "title": "（3）作高 $BH\\perp AC$，求两种位置下 $CF$ 的长",
        "work": [
          "过点 $B$ 作 $BH\\perp AC$ 于点 $H$（图 2 中绿色虚线）",
          "在 $\\mathrm{Rt}\\triangle ABH$ 中，$\\angle AHB=90^\\circ$，$\\angle BAH=30^\\circ$，$AB=2\\sqrt{3}$",
          "$BH=AB\\cdot\\sin30^\\circ=2\\sqrt{3}\\times\\dfrac{1}{2}=\\sqrt{3}$，$AH=AB\\cdot\\cos30^\\circ=2\\sqrt{3}\\times\\dfrac{\\sqrt{3}}{2}=3$",
          "在 $\\mathrm{Rt}\\triangle BHE$ 中，$\\angle BHE=90^\\circ$，$BH=\\sqrt{3}$，$BE=\\sqrt{6}$",
          "$HE=\\sqrt{BE^2-BH^2}=\\sqrt{(\\sqrt{6})^2-(\\sqrt{3})^2}=\\sqrt{6-3}=\\sqrt{3}$（勾股定理）",
          "$\\because$ 点 $E$ 在直线 $AC$ 上且 $HE=\\sqrt{3}$，分两个位置（图 2）：",
          "① 点 $E_1$ 在点 $H$ 左侧（$\\because 3-\\sqrt{3}>0$，点 $E_1$ 在线段 $AC$ 上，图 2 中红色虚线）：",
          "$AE_1=AH-HE_1=3-\\sqrt{3}$",
          "$\\therefore CF_1=\\dfrac{\\sqrt{3}}{3}AE_1=\\dfrac{\\sqrt{3}}{3}(3-\\sqrt{3})=\\sqrt{3}-1$",
          "② 点 $E_2$ 在点 $H$ 右侧（$\\because 3+\\sqrt{3}>4=AC$，点 $E_2$ 在线段 $AC$ 的延长线上，图 2 中蓝色虚线）：",
          "$AE_2=AH+HE_2=3+\\sqrt{3}$",
          "$\\therefore CF_2=\\dfrac{\\sqrt{3}}{3}AE_2=\\dfrac{\\sqrt{3}}{3}(3+\\sqrt{3})=\\sqrt{3}+1$",
          "综上，线段 $CF$ 的长为 $\\sqrt{3}-1$ 或 $\\sqrt{3}+1$"
        ],
        "why": "定长 $BE=\\sqrt{6}$ 从定点 $B$ 到直线 $AC$ 可以左右各画一条斜线段，落在垂足 $H$ 的两侧，刚好给出两个解。"
      }
    ],
    "crux": 3,
    "end": [
      5,
      "线段 $CF$ 的长为 $\\sqrt{3}-1$ 或 $\\sqrt{3}+1$"
    ],
    "check": "换路从 $\\triangle BCF$ 直接算 $CF$ 验证：在 $\\mathrm{Rt}\\triangle BEF$ 中 $BF=\\dfrac{1}{2}EF=\\sqrt{2}$，又 $BC=2$，$\\angle BCF=30^\\circ$。过 $B$ 作直线 $CF$ 的垂线，垂足为 $K$，得 $BK=1$、$CK=\\sqrt{3}$；在 $\\mathrm{Rt}\\triangle BKF$ 中 $KF=\\sqrt{(\\sqrt{2})^2-1^2}=1$，点 $F$ 在 $K$ 的两侧时 $CF=CK\\pm KF=\\sqrt{3}\\pm1$，与所求两解完全一致。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 269.6\"><polygon points=\"59.6,210 320.1,210 154.03,155.48\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"320.1,59.6 320.1,210 351.58,114.12\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"59.6,210 320.1,210 320.1,59.6 59.6,59.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.6\" y1=\"210\" x2=\"320.1\" y2=\"59.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"320.1,210 154.03,155.48 351.58,114.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"320.1\" y1=\"59.6\" x2=\"351.58\" y2=\"114.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M298.1,210 A22,22 0 0,1 299.2,203.14\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M320.1,188 A22,22 0 0,1 326.96,189.1\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M80.38,198 A24,24 0 0,1 83.6,210\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M83.85,196 A28,28 0 0,1 87.6,210\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M332.1,80.38 A24,24 0 0,1 320.1,83.6\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M334.1,83.85 A28,28 0 0,1 320.1,87.6\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><polyline points=\"312.31,64.1 316.81,71.89 324.6,67.39\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"59.6\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.6\" y=\"223\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"320.1\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"325.1\" y=\"224\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"320.1\" cy=\"59.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"316.1\" y=\"49.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"59.6\" cy=\"59.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.6\" y=\"54.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"154.03\" cy=\"155.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"140.03\" y=\"149.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"351.58\" cy=\"114.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"358.58\" y=\"118.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "图 1：第（2）问旋转型相似 $\\triangle CBF\\sim\\triangle ABE$ 与等角关系",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABE$，与蓝色 $\\triangle CBF$ 相似（相似比 $\\sqrt{3}:1$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle CBF$，得 $\\dfrac{CF}{AE}=\\dfrac{\\sqrt{3}}{3}$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "相等夹角 $\\angle ABE=\\angle CBF$ 与直角 $\\angle ACF=90^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应角 $\\angle BAE=\\angle BCF=30^\\circ$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 288.98\"><polygon points=\"288.07,79.05 288.07,213.29 220.95,146.17\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"288.07,79.05 288.07,213.29 355.18,146.17\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"55.56,213.29 288.07,213.29 288.07,79.05 55.56,79.05\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.56\" y1=\"213.29\" x2=\"330.62\" y2=\"54.48\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"213.29\" x2=\"229.94\" y2=\"112.61\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.26\" y1=\"170.74\" x2=\"312.63\" y2=\"121.6\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"79.05\" x2=\"312.63\" y2=\"121.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"213.29\" x2=\"220.95\" y2=\"146.17\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"79.05\" x2=\"220.95\" y2=\"146.17\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"330.62\" y1=\"54.48\" x2=\"379.75\" y2=\"237.86\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"79.05\" x2=\"379.75\" y2=\"237.86\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"213.29\" x2=\"355.18\" y2=\"146.17\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.07\" y1=\"79.05\" x2=\"355.18\" y2=\"146.17\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"223.01,116.61 227.01,123.54 233.94,119.54\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"226.6,151.83 232.26,146.17 226.6,140.51\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"349.53,151.83 343.87,146.17 349.53,140.51\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"55.56\" cy=\"213.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.56\" y=\"226.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"288.07\" cy=\"213.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"282.07\" y=\"230.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"288.07\" cy=\"79.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"275.07\" y=\"71.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"55.56\" cy=\"79.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.56\" y=\"75.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"229.94\" cy=\"112.61\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"213.94\" y=\"104.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><circle cx=\"129.26\" cy=\"170.74\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"113.26\" y=\"164.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"312.63\" cy=\"121.6\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"295\" y=\"143\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"220.95\" cy=\"146.17\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"202\" y=\"169\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"330.62\" cy=\"54.48\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"336.62\" y=\"50.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"379.75\" cy=\"237.86\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"385.75\" y=\"243.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">F<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"355.18\" cy=\"146.17\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"362.18\" y=\"150.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "图 2：第（3）问作高 $BH\\perp AC$，定出动点 $E$ 的两个位置 $E_1$、$E_2$",
        "legend": [
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "作 $BH\\perp AC$ 于 $H$，得 $BH=\\sqrt{3}$，$AH=3$，$HE_1=HE_2=\\sqrt{3}$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "位置① $E_1$ 在线段 $AC$ 上，$\\mathrm{Rt}\\triangle CBM_1$ 中 $\\angle BM_1C=90^\\circ$，$CF_1=\\sqrt{3}-1$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "位置② $E_2$ 在 $AC$ 延长线上，$\\mathrm{Rt}\\triangle CBM_2$ 中 $\\angle BM_2C=90^\\circ$，$CF_2=\\sqrt{3}+1$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问把相似比写反，将 $\\dfrac{CF}{AE}$ 错算成 $\\sqrt{3}$。要核对短边对短边：$CB$ 与 $BF$ 都是 $30^\\circ$ 角的对边，比 $AB$、$BE$ 短，所以 $CF<AE$。",
      "第（3）问忘记点 $E$ 改成了“直线 $AC$ 上一动点”，漏掉点 $E_2$ 在线段 $AC$ 延长线上的情况，只写出 $\\sqrt{3}-1$。"
    ],
    "summary": "压轴几何类比探究题：前后问方法一脉相承，从旋转全等升级到旋转相似；遇到两个共斜边的直角三角形及斜边中点，立刻用斜边中线性质得出等腰三角形。"
  }
}
};
