/* 2024年10月济南市市中区实验初级中学九年级上学期月考数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shiyan-oct-2024"] = {
  "q": {
    "1": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数图象上点的坐标特征",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}\\ (k\\ne 0)$ 的图象上时，横坐标与纵坐标的积等于 $k$，即 $k=xy$。已知图象上一个点的坐标，求 $k$ 时用。"
        }
      ],
      "keys": [
        {
          "q": "点 $(-3, 2)$",
          "m": "点在图象上，横坐标 $-3$ 代入 $x$，纵坐标 $2$ 代入 $y$，等式成立。",
          "at": [
            [
              1,
              "把 $x=-3$，$y=2$ 代入 $y=\\dfrac{k}{x}$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{k}{x}\\ (k\\ne 0)$",
          "m": "反比例函数里 $k=xy$，把横坐标和纵坐标相乘就能算出 $k$。",
          "at": [
            [
              1,
              "两边都乘 $-3$，得 $k=(-3)\\times 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "算出常数 $k$，注意保留负号。"
        }
      ],
      "idea": "把点 $(-3,2)$ 的横、纵坐标直接代入 $y=\\dfrac{k}{x}$，算出 $k$。",
      "steps": [
        {
          "title": "代入点的坐标求 $k$",
          "work": [
            "$\\because$ 点 $(-3,2)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
            "把 $x=-3$，$y=2$ 代入 $y=\\dfrac{k}{x}$，得 $2=\\dfrac{k}{-3}$",
            "两边都乘 $-3$，得 $k=(-3)\\times 2$",
            "$k=-6$"
          ],
          "why": "点在函数图象上，点的坐标就一定满足函数解析式。"
        }
      ],
      "end": [
        1,
        "$k=-6$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直接把横坐标 $-3$ 当成了 $k$，没有把横坐标和纵坐标相乘。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把横坐标 $-3$ 去掉了负号变成 $3$，也没有乘纵坐标 $2$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$(-3)\\times 2=-6$，横、纵坐标的积正好是 $-6$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "算成了 $3\\times 2=6$，漏掉了 $-3$ 前面的负号。"
        }
      ],
      "pitfalls": [
        "相乘时漏掉负号，把 $(-3)\\times 2$ 算成 $6$，会错选 D。"
      ],
      "summary": "已知反比例函数图象上一点求 $k$：直接把该点的横坐标与纵坐标相乘。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平行线的传递性",
          "content": "如果两条直线都与第三条直线平行，那么这两条直线也互相平行。题中给出两组平行且共用一条边时用。"
        },
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。有三条平行线夹着两条边，已知其中三条线段或一组比，求另一条线段时用。"
        }
      ],
      "keys": [
        {
          "q": "$AD\\parallel BC$",
          "m": "和 $EF\\parallel AD$ 合起来，能推出三条直线互相平行。",
          "at": [
            [
              1,
              "$\\because AD\\parallel BC$，$EF\\parallel AD$"
            ]
          ]
        },
        {
          "q": "$EF\\parallel AD$",
          "m": "平行于同一条直线的两条直线平行，可得 $AD\\parallel EF\\parallel BC$。",
          "at": [
            [
              1,
              "$\\therefore AD\\parallel EF\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AE:BE=1:2$",
          "m": "左边边 $AB$ 上两段的比是 $1:2$，右边边 $CD$ 上对应两段的比也是 $1:2$。",
          "at": [
            [
              2,
              "$\\therefore\\dfrac{DF}{FC}=\\dfrac{AE}{BE}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$DF=3$",
          "m": "$DF$ 对应比例里的前项 $AE$，代入就能求出 $FC$。",
          "at": [
            [
              2,
              "$\\dfrac{3}{FC}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$FC$ 的长",
          "m": "用比例式交叉相乘算出 $FC$。"
        }
      ],
      "idea": "先由两组平行得到三条直线互相平行，再用平行线分线段成比例定理列比例式求 $FC$。",
      "steps": [
        {
          "title": "说明三条直线互相平行",
          "work": [
            "$\\because AD\\parallel BC$，$EF\\parallel AD$",
            "$\\therefore AD\\parallel EF\\parallel BC$（平行于同一条直线的两条直线平行）"
          ],
          "why": "平行线分线段成比例定理需要三条平行线共同截两条线段，先把三条线平行说清楚。"
        },
        {
          "title": "列比例式求 $FC$",
          "work": [
            "$\\because AD\\parallel EF\\parallel BC$",
            "$\\therefore\\dfrac{DF}{FC}=\\dfrac{AE}{BE}=\\dfrac{1}{2}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{3}{FC}=\\dfrac{1}{2}$（代入 $DF=3$）",
            "$FC=3\\times 2=6$（交叉相乘）"
          ],
          "why": "$AE$ 和 $DF$ 都在平行线 $AD$ 与 $EF$ 之间，$BE$ 和 $FC$ 都在平行线 $EF$ 与 $BC$ 之间，它们是对应线段。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$FC=3\\times 2=6$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$DF:FC=3:6=1:2$，与 $AE:BE=1:2$ 相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $FC$ 直接当成与 $DF$ 相等的 $3$，没有用 $AE:BE=1:2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把比的后项 $2$ 当成了加上的长度，错算成 $3+2=5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "算出 $FC=6$ 后又加上 $DF=3$，得到的是整条边 $DC=9$，不是 $FC$。"
        }
      ],
      "pitfalls": [
        "把比例式写反，写成 $\\dfrac{FC}{DF}=\\dfrac{1}{2}$，会错算出 $FC=1.5$；或者把 $DC=9$ 误当成 $FC$，错选 D。"
      ],
      "summary": "三条平行线截两条边：先找准夹在同一对平行线间的对应线段，再按相同顺序写比例式。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数的图象与增减性",
          "content": "反比例函数 $y=\\dfrac{k}{x}$ 在 $k<0$ 时，图象位于第二、四象限，且在每一个象限内，$y$ 随 $x$ 的增大而增大。比较反比例函数图象上几个点的纵坐标大小时，必须先分象限看正负，再在同一象限内比较。"
        }
      ],
      "keys": [
        {
          "q": "$A(-2, y_1)$，$B(-1, y_2)$",
          "m": "点 $A$ 和点 $B$ 的横坐标都是负数，都在第二象限，纵坐标都大于 $0$。",
          "at": [
            [
              1,
              "点 $A(-2,y_1)$ 和点 $B(-1,y_2)$ 的横坐标都是负数"
            ],
            [
              2,
              "$\\because -2<-1<0$"
            ]
          ]
        },
        {
          "q": "$C(3, y_3)$",
          "m": "点 $C$ 的横坐标是正数，在第四象限，纵坐标 $y_3$ 小于 $0$。",
          "at": [
            [
              1,
              "点 $C(3,y_3)$ 的横坐标是正数"
            ]
          ]
        },
        {
          "q": "$y=\\frac{k}{x}\\ (k<0)$",
          "m": "易看漏条件：$k<0$ 决定图象在第二、四象限，且在每个象限内 $y$ 随 $x$ 的增大而增大。",
          "at": [
            [
              1,
              "$\\because k<0$"
            ],
            [
              2,
              "在第二象限内 $y$ 随 $x$ 的增大而增大"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1$，$y_2$，$y_3$ 的大小关系",
          "m": "先分正负，再在第二象限内比较 $y_1$ 和 $y_2$。"
        }
      ],
      "idea": "先由 $k<0$ 定出三个点所在的象限和纵坐标的正负，再在第二象限内用增减性比较 $y_1$ 与 $y_2$。",
      "steps": [
        {
          "title": "判断三个点所在的象限及纵坐标的正负",
          "work": [
            "$\\because k<0$",
            "$\\therefore$ 反比例函数 $y=\\dfrac{k}{x}$ 的图象在第二、四象限",
            "点 $A(-2,y_1)$ 和点 $B(-1,y_2)$ 的横坐标都是负数，所以点 $A$、点 $B$ 都在第二象限，从而 $y_1>0$，$y_2>0$",
            "点 $C(3,y_3)$ 的横坐标是正数，所以点 $C$ 在第四象限，从而 $y_3<0$"
          ],
          "why": "跨象限的点不能直接用增减性比较，先看象限分出正数和负数最稳妥。"
        },
        {
          "title": "比较第二象限内 $y_1$ 与 $y_2$ 的大小",
          "work": [
            "$\\because k<0$，在第二象限内 $y$ 随 $x$ 的增大而增大",
            "$\\because -2<-1<0$",
            "$\\therefore 0<y_1<y_2$",
            "结合 $y_3<0$，得 $y_3<y_1<y_2$"
          ],
          "why": "点 $A$ 和点 $B$ 在同一个象限内，可以用增减性直接比较大小。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "结合 $y_3<0$，得 $y_3<y_1<y_2$"
      ],
      "check": "取满足 $k<0$ 的具体数 $k=-6$ 验算：$y_1=\\dfrac{-6}{-2}=3$，$y_2=\\dfrac{-6}{-1}=6$，$y_3=\\dfrac{-6}{3}=-2$。因为 $-2<3<6$，所以 $y_3<y_1<y_2$，正确。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "忽略了“在每个象限内”的前提，按 $-2<-1<3$ 直接推出 $y_1<y_2<y_3$，没发现 $y_3$ 在第四象限是负数。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "既把第二象限内的增减性判反了，又把负数 $y_3$ 当成了最大的数。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$y_3$ 为负数，$y_1$ 与 $y_2$ 为正数且 $y_1<y_2$，所以 $y_3<y_1<y_2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "判断出了 $y_3<0$，但在第二象限内用反了增减性，误以为 $y$ 随 $x$ 增大而减小，才得出 $y_2<y_1$。"
        }
      ],
      "pitfalls": [
        "忘记“在每一个象限内”这个限制，拿横坐标 $-2<-1<3$ 直接比较纵坐标，会错选 A。"
      ],
      "summary": "反比例函数比大小：先按象限分清正负，再在同一象限内用增减性，或者取一个满足条件的 $k$ 值直接算。"
    },
    "4": {
      "answer": "B",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。三角形内有平行于底边的线段时，常用同位角相等证明相似。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似，对应边的比（相似比）是 $m:n$ 时，面积的比是 $m^2:n^2$。已知对应边长求面积比时用。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "平行线能得到两对相等的同位角，从而证明 $\\triangle ADE\\sim\\triangle ABC$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$DE=2$，$BC=5$",
          "m": "$DE$ 和 $BC$ 是对应边，两个三角形的相似比是 $2:5$。",
          "at": [
            [
              2,
              "把 $DE=2$，$BC=5$ 代入"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$S_{\\triangle ADE}:S_{\\triangle ABC}$",
          "m": "把相似比平方就是面积比。"
        }
      ],
      "idea": "先由 $DE\\parallel BC$ 证明 $\\triangle ADE\\sim\\triangle ABC$，再把相似比 $\\dfrac{DE}{BC}$ 平方得到面积比。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\sim\\triangle ABC$",
          "work": [
            "$\\because DE\\parallel BC$",
            "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "要先说明两个三角形相似，才能使用相似三角形的面积比性质。"
        },
        {
          "title": "由相似比求面积比",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{DE}{BC}\\right)^2$（相似三角形面积的比等于相似比的平方）",
            "把 $DE=2$，$BC=5$ 代入，得 $\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{2}{5}\\right)^2=\\dfrac{4}{25}$"
          ],
          "why": "$DE$ 和 $BC$ 分别是两个相似三角形的第二、三个字母组成的对应边。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "得 $\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{2}{5}\\right)^2=\\dfrac{4}{25}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "分母算对了 $5^2=25$，但把分子误算成了 $5-2=3$，而不是 $2^2=4$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "相似比 $\\dfrac{2}{5}$ 平方后得 $\\dfrac{4}{25}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "忘记把相似比平方，直接把对应边的比 $\\dfrac{2}{5}$ 当成了面积比。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "错用 $\\dfrac{BC-DE}{BC}=\\dfrac{5-2}{5}=\\dfrac{3}{5}$，既没有写对应边的比，也没有平方。"
        }
      ],
      "pitfalls": [
        "忘记平方，把相似比 $\\dfrac{2}{5}$ 直接当成面积比，会错选 C。"
      ],
      "summary": "已知平行线截三角形求面积比：先证相似，再用对应边的比平方。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "反比例函数的实际应用",
          "content": "当两个变量的乘积是一个不为 $0$ 的常数 $k$（即 $xy=k$）时，$y$ 是 $x$ 的反比例函数，写成 $y=\\dfrac{k}{x}$。杠杆平衡问题中，动力与动力臂的乘积等于阻力与阻力臂的乘积。"
        }
      ],
      "keys": [
        {
          "q": "阻力 $\\times$ 阻力臂 $=$ 动力 $\\times$ 动力臂",
          "m": "这是列等式的直接依据，把四个量分别代入。",
          "at": [
            [
              1,
              "动力 $\\times$ 动力臂 $=$ 阻力 $\\times$ 阻力臂"
            ]
          ]
        },
        {
          "q": "$1200\\text{N}$ 和 $0.5\\text{m}$",
          "m": "阻力是 $1200$，阻力臂是 $0.5$，相乘得到积 $600$。",
          "at": [
            [
              1,
              "$F\\cdot l=1200\\times 0.5$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "函数解析式",
          "m": "把动力 $F$ 单独留在等号左边，用含动力臂 $l$ 的式子表示。"
        }
      ],
      "idea": "把已知的阻力、阻力臂以及字母 $F$、$l$ 代入杠杆原理等式，再整理成 $F$ 关于 $l$ 的形式。",
      "steps": [
        {
          "title": "代入杠杆原理整理出解析式",
          "work": [
            "由杠杆原理：动力 $\\times$ 动力臂 $=$ 阻力 $\\times$ 阻力臂",
            "代入阻力 $1200\\text{N}$、阻力臂 $0.5\\text{m}$、动力 $F$、动力臂 $l$，得 $F\\cdot l=1200\\times 0.5$",
            "$F\\cdot l=600$（$1200\\times 0.5=600$）",
            "$F=\\dfrac{600}{l}$（两边都除以 $l$，$l>0$）"
          ],
          "why": "题目要求动力 $F$ 关于动力臂 $l$ 的函数解析式，就要把 $F$ 单独放在等号左边。"
        }
      ],
      "end": [
        1,
        "$F=\\dfrac{600}{l}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏掉了乘阻力臂 $0.5$，直接把阻力 $1200$ 写成了分子。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$1200\\times 0.5=600$，由 $Fl=600$ 得 $F=\\dfrac{600}{l}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $1200\\times 0.5$ 算成了 $500$，正确乘积是 $600$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏掉了乘阻力 $1200$，直接把阻力臂 $0.5$ 写成了分子。"
        }
      ],
      "pitfalls": [
        "把 $1200\\times 0.5$ 心算错成 $500$，或者忘记乘 $0.5$，会错选 C 或 A。"
      ],
      "summary": "杠杆问题写解析式：先算阻力与阻力臂的积，再除以动力臂就得到动力。"
    },
    "6": {
      "answer": "D",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果一个三角形的两个角与另一个三角形的两个角分别相等，那么这两个三角形相似。两个三角形已有公共角时，只要再找一对对应角相等即可。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组对应边成比例，并且这两组边的夹角相等，那么这两个三角形相似。注意相等的角必须是这两组比例边的夹角，不能是其中一边的对角。"
        }
      ],
      "keys": [
        {
          "q": "点 $P$ 在 $\\triangle ABC$ 的边 $AC$ 上",
          "m": "射线 $AP$ 与射线 $AC$ 重合，所以 $\\angle A$ 是 $\\triangle ABP$ 和 $\\triangle ACB$ 的公共角。",
          "at": [
            [
              1,
              "$\\therefore\\angle BAP=\\angle CAB$（公共角）"
            ]
          ]
        },
        {
          "q": "$\\triangle ABP\\sim\\triangle ACB$",
          "m": "按字母顺序对顶点：点 $A$ 对点 $A$，点 $B$ 对点 $C$，点 $P$ 对点 $B$。",
          "at": [
            [
              1,
              "对应顶点顺序为 $A\\leftrightarrow A$，$B\\leftrightarrow C$，$P\\leftrightarrow B$"
            ]
          ]
        },
        {
          "q": "不正确的是",
          "m": "易看漏词：本题要选不能判定相似的那一项。",
          "at": [
            [
              "D",
              "不能判定相似"
            ]
          ]
        }
      ],
      "idea": "先根据公共角 $\\angle A$ 和字母对应顺序，写出判定相似所需的角或夹边比例，再逐项比对。",
      "steps": [
        {
          "title": "确定已有公共角和对应关系",
          "work": [
            "要使 $\\triangle ABP\\sim\\triangle ACB$，对应顶点顺序为 $A\\leftrightarrow A$，$B\\leftrightarrow C$，$P\\leftrightarrow B$",
            "$\\because$ 点 $P$ 在边 $AC$ 上，$\\therefore\\angle BAP=\\angle CAB$（公共角）",
            "已有公共角 $\\angle A$，若再加一对对应角相等（$\\angle ABP=\\angle C$ 或 $\\angle APB=\\angle ABC$），由“两角分别相等的两个三角形相似”即可判定",
            "若用两边成比例，夹公共角 $\\angle A$ 的两组对应边是 $AP$ 与 $AB$、$AB$ 与 $AC$，需满足 $\\dfrac{AP}{AB}=\\dfrac{AB}{AC}$"
          ],
          "why": "两个三角形共用 $\\angle A$，把能配合 $\\angle A$ 判定相似的所有条件列出来，就能一眼辨别哪一项不对。"
        },
        {
          "title": "排查 D 项的比例边与夹角",
          "work": [
            "将 D 项 $\\dfrac{AB}{BP}=\\dfrac{AC}{CB}$ 变形，得 $\\dfrac{AB}{AC}=\\dfrac{BP}{CB}$",
            "$AB$ 与 $BP$ 的夹角是 $\\angle ABP$，$AC$ 与 $CB$ 的夹角是 $\\angle C$，都不是已知的公共角 $\\angle A$",
            "两边成比例且其中一边的对角相等，不能判定 $\\triangle ABP\\sim\\triangle ACB$"
          ],
          "why": "用“两边成比例且夹角相等”时，相等的角必须是成比例的两条边的夹角。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "不能判定 $\\triangle ABP\\sim\\triangle ACB$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$\\angle ABP=\\angle C$ 加上公共角 $\\angle A=\\angle A$，满足两角分别相等，可以判定相似。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\angle APB=\\angle ABC$ 加上公共角 $\\angle A=\\angle A$，满足两角分别相等，可以判定相似。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\dfrac{AP}{AB}=\\dfrac{AB}{AC}$ 的夹角正是公共角 $\\angle A$，满足两边成比例且夹角相等，可以判定相似。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "由 $\\dfrac{AB}{BP}=\\dfrac{AC}{CB}$ 得 $\\dfrac{AB}{AC}=\\dfrac{BP}{CB}$，公共角 $\\angle A$ 不是这两组对应边的夹角，不能判定相似。"
        }
      ],
      "pitfalls": [
        "看到 D 项里 $AB$、$AC$、$BP$、$CB$ 确实是对应边就以为能判定相似，忽略了已知的公共角 $\\angle A$ 不是这两组边的夹角。"
      ],
      "summary": "已知一对角相等、再添两边成比例判定相似时，必须核对这个角是不是这两组边的夹角。"
    },
    "7": {
      "answer": "B",
      "knowledge": [
        {
          "name": "反比例函数系数 $k$ 的几何意义",
          "content": "过反比例函数 $y=\\dfrac{k}{x}\\ (k\\ne 0)$ 图象上任意一点分别向 $x$ 轴、$y$ 轴作垂线，与两坐标轴围成的矩形面积等于 $|k|$；连接该点与原点，与一条坐标轴围成的直角三角形面积等于 $\\dfrac{1}{2}|k|$。已知反比例函数与图形面积关系求 $k$ 时用。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $OABC$",
          "m": "$AB\\perp y$ 轴、$BC\\perp x$ 轴，且图形在第一象限，面积可用 $k$ 的几何意义表示。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $OABC$ 是矩形且在第一象限"
            ]
          ]
        },
        {
          "q": "$y_1=\\frac{k_1}{x}\\ (k_1\\ne 0, x>0)$ 的图象交于点 $M, N$",
          "m": "点 $M$、$N$ 在第一象限，所以 $k_1>0$，且 $S_{\\triangle OAM}=S_{\\triangle OCN}=\\dfrac{1}{2}k_1$。",
          "at": [
            [
              1,
              "$S_{\\triangle OAM}=\\dfrac{1}{2}k_1$，$S_{\\triangle OCN}=\\dfrac{1}{2}k_1$"
            ]
          ]
        },
        {
          "q": "$y_2=\\frac{k_2}{x}\\ (k_2\\ne 0, x>0)$ 的图象交于点 $B$",
          "m": "点 $B$ 在第一象限，所以 $k_2>0$，且矩形 $OABC$ 的面积等于 $k_2$。",
          "at": [
            [
              1,
              "$S_{\\text{矩形}OABC}=k_2$"
            ]
          ]
        },
        {
          "q": "四边形 $OMBN$ 的面积为 $3$",
          "m": "四边形 $OMBN$ 的面积等于矩形 $OABC$ 的面积减去两个直角三角形的面积。",
          "at": [
            [
              2,
              "$S_{\\text{四边形}OMBN}=S_{\\text{矩形}OABC}-S_{\\triangle OAM}-S_{\\triangle OCN}$"
            ],
            [
              2,
              "$\\therefore k_2-k_1=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k_1 - k_2 =$",
          "m": "易看漏顺序：算出来的是 $k_2-k_1$，要变成相反数才是 $k_1-k_2$。"
        }
      ],
      "idea": "用 $k$ 的几何意义分别写出矩形 $OABC$、$\\triangle OAM$、$\\triangle OCN$ 的面积，相减得到 $k_2-k_1=3$，最后添负号得 $k_1-k_2$。",
      "steps": [
        {
          "title": "用 $k_1$、$k_2$ 表示矩形和两个三角形的面积",
          "work": [
            "$\\because$ 四边形 $OABC$ 是矩形且在第一象限，点 $B$ 在 $y_2=\\dfrac{k_2}{x}$ 的图象上",
            "$\\therefore k_2>0$，$S_{\\text{矩形}OABC}=k_2$（反比例函数系数 $k$ 的几何意义）",
            "$\\because$ 点 $M$ 在边 $AB$ 上、点 $N$ 在边 $BC$ 上，且点 $M$、$N$ 都在 $y_1=\\dfrac{k_1}{x}$ 第一象限的图象上",
            "$\\therefore k_1>0$，$S_{\\triangle OAM}=\\dfrac{1}{2}k_1$，$S_{\\triangle OCN}=\\dfrac{1}{2}k_1$（反比例函数系数 $k$ 的几何意义）"
          ],
          "why": "四边形 $OMBN$ 不是规则图形，但它是矩形 $OABC$ 挖去两个直角三角形剩下的，三块面积都能直接用 $k_1$ 和 $k_2$ 表示。"
        },
        {
          "title": "由面积差求 $k_1-k_2$",
          "work": [
            "$S_{\\text{四边形}OMBN}=S_{\\text{矩形}OABC}-S_{\\triangle OAM}-S_{\\triangle OCN}$",
            "$=k_2-\\dfrac{1}{2}k_1-\\dfrac{1}{2}k_1$",
            "$=k_2-k_1$（合并同类项）",
            "$\\because S_{\\text{四边形}OMBN}=3$，$\\therefore k_2-k_1=3$",
            "$\\therefore k_1-k_2=-(k_2-k_1)=-3$"
          ],
          "why": "题目问的是 $k_1-k_2$ 而不是 $k_2-k_1$，最后一步必须注意减数与被减数的顺序。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore k_1-k_2=-(k_2-k_1)=-3$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "算出了 $k_2-k_1=3$，但没看清题目问的是 $k_1-k_2$，漏掉了变号。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由 $k_2-k_1=3$ 取相反数得 $k_1-k_2=-3$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "既把 $k_2-k_1=3$ 错除以 $2$ 得 $\\dfrac{3}{2}$，又忘记取相反数。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "注意到了结果为负数，但误以为四边形 $OMBN$ 的面积是 $2(k_2-k_1)$，才算出 $-\\dfrac{3}{2}$。"
        }
      ],
      "pitfalls": [
        "算出 $k_2-k_1=3$ 后顺手选 A，没有核对所求式子是 $k_1-k_2$。双曲线 $y_2$ 在 $y_1$ 的外侧，所以 $k_2>k_1$，$k_1-k_2$ 一定是负数。"
      ],
      "summary": "两条双曲线与矩形围出的不规则面积：用大矩形减去周围直角三角形，求出差值后再核对字母相减的顺序。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "旋转的性质与等腰三角形",
          "content": "线段绕一个端点旋转后，长度不变，旋转前后的两条线段构成等腰三角形，顶角等于旋转角。动点旋转求轨迹时，常先连接动点与定点找定角。"
        },
        {
          "name": "垂线段最短",
          "content": "连接直线外一点与直线上各点的所有线段中，垂线段最短。当动点在一条定射线或定直线上运动、求到某定点的最短距离时用。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个直角三角形若还有一个锐角相等，则这两个三角形相似。证明 $AH^2=AC\\cdot AE$ 这类乘积式时，常先转化为比例式找相似三角形。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle B=\\angle C=\\alpha\\ (0^\\circ < \\alpha < 45^\\circ)$",
          "m": "由等角对等边得 $AB=AC$，并且 $0^\\circ<2\\alpha<90^\\circ$，旋转后点 $E$ 在线段 $BC$ 上方。",
          "at": [
            [
              3,
              "$\\because\\angle B=\\angle C$"
            ]
          ]
        },
        {
          "q": "$AH\\perp BC$",
          "m": "得到 $\\angle AHC=90^\\circ$，与 $\\angle AEH=90^\\circ$ 配合可证明两个直角三角形相似。",
          "at": [
            [
              3,
              "$\\because AH\\perp BC$"
            ]
          ]
        },
        {
          "q": "将线段 $DH$ 绕点 $D$ 顺时针旋转 $2\\alpha$ 得到线段 $DE$",
          "m": "旋转不改变线段长度，故 $DE=DH$ 且 $\\angle HDE=2\\alpha$，说明 $\\triangle HDE$ 是顶角为 $2\\alpha$ 的等腰三角形。",
          "at": [
            [
              1,
              "$\\because$ 线段 $DH$ 绕点 $D$ 顺时针旋转 $2\\alpha$ 得到线段 $DE$"
            ]
          ]
        },
        {
          "q": "当点 $E$ 落在边 $AC$ 上时",
          "m": "在 $\\triangle HEC$ 中已知 $\\angle C=\\alpha$ 和 $\\angle CHE=90^\\circ-\\alpha$，可以算出 $\\angle HEC=90^\\circ$。",
          "at": [
            [
              2,
              "当点 $E$ 落在边 $AC$ 上时，在 $\\triangle HEC$ 中"
            ]
          ]
        },
        {
          "q": "当 $AE$ 的长最小时",
          "m": "点 $E$ 在定射线 $HE$ 上运动，由垂线段最短可知，$AE\\perp HE$ 时 $AE$ 最短。",
          "at": [
            [
              3,
              "当 $AE\\perp HE$ 时，$AE$ 的长最小"
            ]
          ]
        },
        {
          "goal": true,
          "q": "对两位同学作出评判",
          "m": "逐一验证小明和小丽的结论是否成立。"
        }
      ],
      "idea": "先连接 $HE$，由旋转得到等腰 $\\triangle HDE$，发现 $\\angle CHE=90^\\circ-\\alpha$ 是定角，即点 $E$ 始终在一条定射线上运动。再依次用三角形内角和验证小明、用垂线段最短和相似三角形验证小丽。",
      "steps": [
        {
          "title": "发现点 $E$ 运动的定射线",
          "work": [
            "连接 $HE$（图中蓝色虚线）",
            "$\\because$ 线段 $DH$ 绕点 $D$ 顺时针旋转 $2\\alpha$ 得到线段 $DE$",
            "$\\therefore DE=DH$，$\\angle HDE=2\\alpha$（旋转的性质）",
            "$\\therefore\\angle DHE=\\angle DEH=\\dfrac{180^\\circ-2\\alpha}{2}=90^\\circ-\\alpha$（等边对等角，三角形内角和是 $180^\\circ$）",
            "因为 $\\alpha$ 是定值，所以无论点 $D$ 在线段 $HC$ 上哪里（像图中绿色虚线 $D_1E_1$ 所示的任意位置），$\\angle CHE$ 始终等于 $90^\\circ-\\alpha$，即点 $E$ 始终在以点 $H$ 为端点的定射线 $HE$（图中蓝色虚线）上运动"
          ],
          "why": "点 $D$ 和点 $E$ 都在动，先求出 $\\angle DHE$ 的度数，发现点 $E$ 的运动路径其实是一条固定射线，后面两句话就都通了。"
        },
        {
          "title": "验证小明的发现",
          "work": [
            "当点 $E$ 落在边 $AC$ 上时，在 $\\triangle HEC$ 中（此时 $DE$ 为图中红色虚线）",
            "$\\angle HEC=180^\\circ-\\angle CHE-\\angle C=180^\\circ-(90^\\circ-\\alpha)-\\alpha=90^\\circ$（三角形内角和是 $180^\\circ$）",
            "$\\therefore\\angle DEC=\\angle HEC-\\angle DEH=90^\\circ-(90^\\circ-\\alpha)=\\alpha$",
            "$\\because\\angle C=\\alpha$，$\\therefore\\angle DEC=\\angle C$",
            "$\\therefore DE=DC$（等角对等边）",
            "又由第 1 步知 $DE=DH$，$\\therefore DH=DC$（等量代换），即点 $D$ 为 $HC$ 的中点",
            "$\\therefore$ 小明正确"
          ],
          "why": "在 $\\triangle HEC$ 中算出 $\\angle HEC=90^\\circ$ 后，就能算出 $\\angle DEC=\\alpha=\\angle C$，从而通过 $DE$ 把 $DH$ 和 $DC$ 相等联系起来。"
        },
        {
          "title": "验证小丽的发现",
          "work": [
            "由第 1 步知，点 $E$ 始终在定射线 $HE$ 上运动，由垂线段最短可知，当 $AE\\perp HE$ 时，$AE$ 的长最小",
            "由第 2 步知，当点 $D$ 为 $HC$ 中点时，点 $E$ 落在边 $AC$ 上，且 $\\angle HEC=90^\\circ$",
            "$\\therefore\\angle AEH=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$），即此时恰好有 $AE\\perp HE$，点 $E$ 可以取到这个垂足位置",
            "$\\because AH\\perp BC$，$\\therefore\\angle AHC=90^\\circ=\\angle AEH$",
            "在 $\\triangle AHE$（图中橙色区域）和 $\\triangle ACH$ 中，$\\angle AEH=\\angle AHC=90^\\circ$，$\\angle EAH=\\angle CAH$（公共角）",
            "$\\therefore\\triangle AHE\\sim\\triangle ACH$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AH}{AC}=\\dfrac{AE}{AH}$（相似三角形的对应边成比例），即 $AH^2=AC\\cdot AE$",
            "$\\because\\angle B=\\angle C$，$\\therefore AB=AC$（等角对等边）",
            "$\\therefore AH^2=AB\\cdot AE$，小丽也正确"
          ],
          "why": "把要验证的乘积式 $AH^2=AB\\cdot AE$ 先用 $AB=AC$ 换成 $AH^2=AC\\cdot AE$，再改写成比例式 $\\dfrac{AH}{AC}=\\dfrac{AE}{AH}$，正好对应 $\\triangle AHE$ 与 $\\triangle ACH$ 相似。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore AH^2=AB\\cdot AE$，小丽也正确"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 208.84\"><polygon points=\"213.56,51.31 213.56,158.99 261.96,81.55\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"213.56,51.31 41.23,158.99 385.89,158.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.56\" y1=\"51.31\" x2=\"213.56\" y2=\"158.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.56\" y1=\"158.99\" x2=\"302.28\" y2=\"17.01\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.73\" y1=\"158.99\" x2=\"261.96\" y2=\"81.55\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"351.43\" y1=\"158.99\" x2=\"290.99\" y2=\"35.08\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"213.56,149.99 222.56,149.99 222.56,158.99\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"257.19,89.18 249.56,84.41 254.32,76.78\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"256.65\" y1=\"153.99\" x2=\"256.65\" y2=\"163.99\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"276.35\" y1=\"122.46\" x2=\"285.34\" y2=\"118.08\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"342.81\" y1=\"153.99\" x2=\"342.81\" y2=\"163.99\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M365.89,158.99 A20,20 0 0,1 368.93,148.39\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M280.73,158.99 A19,19 0 0,1 291.4,141.92\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"213.56\" cy=\"51.31\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"213.56\" y=\"42.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"41.23\" cy=\"158.99\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"29.23\" y=\"172.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"385.89\" cy=\"158.99\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"396.89\" y=\"172.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"213.56\" cy=\"158.99\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"213.56\" y=\"176.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><circle cx=\"299.73\" cy=\"158.99\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"299.73\" y=\"176.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">D</text><circle cx=\"261.96\" cy=\"81.55\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"271.96\" y=\"73.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"351.43\" cy=\"158.99\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"351.43\" y=\"176.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"290.99\" cy=\"35.08\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"298.99\" y=\"31.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"274.45\" y=\"142.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">2α</text><text x=\"359.47\" y=\"154.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#f59e0b\" text-anchor=\"middle\">α</text></svg>",
          "caption": "点 $E$ 始终在定射线 $HE$ 上运动；当 $D$ 为 $HC$ 中点时，点 $E$ 落在 $AC$ 上且 $HE\\perp AC$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "点 $E$ 运动的定射线 $HE$，满足 $\\angle CHE=90^\\circ-\\alpha$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "点 $E$ 落在 $AC$ 上时的 $DE$，红色短刻度表示 $DH=DE=DC$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "动点在一般位置 $D_1$ 时的线段 $D_1E_1$，点 $E_1$ 仍在射线 $HE$ 上"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "与 $\\triangle ACH$ 相似的 $\\triangle AHE$"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "小丽也正确。没有发现点 $E$ 在定射线 $HE$ 上运动，导致误以为 $AE$ 最小时不能得到 $AE\\perp HE$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "小明也正确。当点 $E$ 在 $AC$ 上时，$\\angle HEC=90^\\circ$ 且 $\\angle DEC=\\angle C=\\alpha$，必有 $DH=DE=DC$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "小明和小丽的结论经推理全部成立。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "两位同学的结论都正确，并非都错误。"
        }
      ],
      "pitfalls": [
        "没作辅助线连接 $HE$，看不出点 $E$ 在定射线上运动，就找不到 $AE$ 最小的时刻；或者求出 $AH^2=AC\\cdot AE$ 后忘记用 $\\angle B=\\angle C$ 把 $AC$ 换成 $AB$。"
      ],
      "summary": "动点旋转问题：连接动点与已知定点构成等腰三角形，若夹角是定角，则动点沿定射线运动，求最短距离直接用垂线段最短。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "等腰直角三角形斜边上的高与中线",
          "content": "等腰直角三角形斜边上的高也是斜边上的中线，长度等于斜边的一半。已知斜边平行于坐标轴时，作斜边上的高能直接写出直角顶点的坐标。"
        },
        {
          "name": "反比例函数图象上点的坐标积相等",
          "content": "反比例函数 $y=\\dfrac{k}{x}$ 图象上任意两点 $(x_1,y_1)$ 和 $(x_2,y_2)$，满足 $x_1y_1=x_2y_2=k$。双曲线经过两个含参数的点时，用坐标乘积相等列方程。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{3}{8}x\\ (x\\ge 0)$",
          "m": "设点 $A$ 的横坐标为 $a$（$a>0$），纵坐标就能写成 $\\dfrac{3}{8}a$。",
          "at": [
            [
              1,
              "设点 $A$ 的坐标为 $\\left(a,\\dfrac{3}{8}a\\right)$"
            ]
          ]
        },
        {
          "q": "以 $AB$ 为斜边作等腰直角三角形 $ABC$",
          "m": "作 $CD\\perp AB$ 于点 $D$，则点 $D$ 是 $AB$ 的中点，且 $CD=AD=BD$，由此能表示点 $C$ 的坐标。",
          "at": [
            [
              1,
              "过点 $C$ 作 $CD\\perp AB$ 于点 $D$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{k}{x}\\ (x>0)$ 的图象过点 $B, C$",
          "m": "点 $B$ 和点 $C$ 的横、纵坐标之积都等于 $k$，可以列出等式。",
          "at": [
            [
              3,
              "$\\because$ 点 $B$ 和点 $C$ 都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上"
            ]
          ]
        },
        {
          "q": "$\\triangle OAB$ 的面积为 $8$",
          "m": "以 $AB$ 为底、$a$ 为高，能直接得到 $am=8$。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle OAB}=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ABC$ 的面积",
          "m": "$\\triangle ABC$ 的面积恰好等于 $m^2$，整体求出 $m^2$ 即可。"
        }
      ],
      "idea": "设点 $A$ 的横坐标为 $a$、$AB=2m$，作 $CD\\perp AB$ 表示出点 $B$ 和点 $C$ 的坐标。先用 $\\triangle OAB$ 的面积得 $am=8$，再用点 $B$、$C$ 的横纵坐标乘积相等求出 $m^2$。",
      "steps": [
        {
          "title": "设参数，表示点 $A$、$B$、$C$ 的坐标",
          "work": [
            "设点 $A$ 的坐标为 $\\left(a,\\dfrac{3}{8}a\\right)$（$a>0$），设 $AB=2m$（$m>0$）",
            "$\\because AB\\perp x$ 轴且点 $B$ 在点 $A$ 上方，$\\therefore$ 点 $B$ 的坐标为 $\\left(a,\\dfrac{3}{8}a+2m\\right)$",
            "过点 $C$ 作 $CD\\perp AB$ 于点 $D$（图中红色虚线）",
            "$\\because\\triangle ABC$ 是以 $AB$ 为斜边的等腰直角三角形，$CD\\perp AB$",
            "$\\therefore AD=BD=CD=\\dfrac{1}{2}AB=m$（等腰直角三角形斜边上的高平分斜边且等于斜边的一半），故点 $D$ 的坐标为 $\\left(a,\\dfrac{3}{8}a+m\\right)$",
            "$\\because CD\\perp AB$ 且 $AB\\perp x$ 轴，$\\therefore CD\\parallel x$ 轴；又点 $C$ 在 $AB$ 的右侧，$\\therefore$ 点 $C$ 的横坐标为 $a+m$，纵坐标与点 $D$ 相同，为 $\\dfrac{3}{8}a+m$",
            "即点 $C$ 的坐标为 $\\left(a+m,\\dfrac{3}{8}a+m\\right)$"
          ],
          "why": "设 $AB=2m$ 而不是 $m$，这样一半长度就是整数倍的 $m$，表示点 $C$ 的坐标时不用写分数。"
        },
        {
          "title": "由 $\\triangle OAB$ 的面积求 $am$",
          "work": [
            "在 $\\triangle OAB$（图中蓝色区域）中，$AB\\perp x$ 轴，底边 $AB=2m$，点 $O$ 到直线 $AB$ 的距离（即高）为 $a$",
            "$\\therefore S_{\\triangle OAB}=\\dfrac{1}{2}\\times AB\\times a=\\dfrac{1}{2}\\times 2m\\times a=am$",
            "$\\because S_{\\triangle OAB}=8$，$\\therefore am=8$"
          ],
          "why": "$AB$ 垂直于 $x$ 轴，原点 $O$ 到直线 $AB$ 的水平距离就是点 $A$ 的横坐标 $a$。"
        },
        {
          "title": "用点 $B$、$C$ 在双曲线上列方程求 $m^2$ 和面积",
          "work": [
            "$\\because$ 点 $B$ 和点 $C$ 都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
            "$\\therefore a\\left(\\dfrac{3}{8}a+2m\\right)=(a+m)\\left(\\dfrac{3}{8}a+m\\right)$（反比例函数图象上各点的横、纵坐标之积相等）",
            "$\\dfrac{3}{8}a^2+2am=\\dfrac{3}{8}a^2+am+\\dfrac{3}{8}am+m^2$（去括号展开）",
            "$2am-am-\\dfrac{3}{8}am=m^2$（两边减去 $\\dfrac{3}{8}a^2$ 并移项）",
            "$\\dfrac{5}{8}am=m^2$（合并同类项）",
            "把 $am=8$ 代入，得 $m^2=\\dfrac{5}{8}\\times 8=5$",
            "在 $\\triangle ABC$（图中橙色区域）中，$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AB\\times CD=\\dfrac{1}{2}\\times 2m\\times m=m^2=5$"
          ],
          "why": "展开后 $\\dfrac{3}{8}a^2$ 正好两边抵消，剩下的项只含 $am$ 和 $m^2$，代入 $am=8$ 就能直接得到 $\\triangle ABC$ 的面积 $m^2$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AB\\times CD=\\dfrac{1}{2}\\times 2m\\times m=m^2=5$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 361.74\"><polygon points=\"183.84,263.45 183.84,92.34 269.4,177.9\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"46.96,314.78 183.84,263.45 183.84,92.34\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"24\" y1=\"314.78\" x2=\"376\" y2=\"314.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"46.96\" y1=\"337.74\" x2=\"46.96\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,314.78 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M46.96,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"46.96\" y1=\"314.78\" x2=\"360.7\" y2=\"197.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"152.17,25.39 153.33,28.54 154.49,31.63 155.65,34.64 156.81,37.6 157.97,40.49 159.12,43.32 160.28,46.1 161.44,48.82 162.6,51.48 163.76,54.09 164.92,56.65 166.08,59.16 167.23,61.63 168.39,64.04 169.55,66.41 170.71,68.74 171.87,71.02 173.03,73.26 174.18,75.46 175.34,77.62 176.5,79.74 177.66,81.82 178.82,83.87 179.98,85.88 181.14,87.85 182.29,89.8 183.45,91.71 184.61,93.58 185.77,95.43 186.93,97.24 188.09,99.03 189.24,100.79 190.4,102.52 191.56,104.22 192.72,105.89 193.88,107.54 195.04,109.16 196.2,110.75 197.35,112.33 198.51,113.87 199.67,115.4 200.83,116.9 201.99,118.38 203.15,119.83 204.3,121.27 205.46,122.68 206.62,124.08 207.78,125.45 208.94,126.8 210.1,128.14 211.26,129.46 212.41,130.75 213.57,132.03 214.73,133.29 215.89,134.54 217.05,135.77 218.21,136.98 219.36,138.17 220.52,139.35 221.68,140.51 222.84,141.66 224,142.79 225.16,143.91 226.31,145.02 227.47,146.11 228.63,147.18 229.79,148.24 230.95,149.29 232.11,150.33 233.27,151.35 234.42,152.36 235.58,153.36 236.74,154.34 237.9,155.32 239.06,156.28 240.22,157.23 241.37,158.17 242.53,159.09 243.69,160.01 244.85,160.92 246.01,161.81 247.17,162.7 248.33,163.57 249.48,164.44 250.64,165.29 251.8,166.14 252.96,166.97 254.12,167.8 255.28,168.62 256.43,169.43 257.59,170.23 258.75,171.02 259.91,171.8 261.07,172.57 262.23,173.34 263.39,174.09 264.54,174.84 265.7,175.58 266.86,176.32 268.02,177.04 269.18,177.76 270.34,178.47 271.49,179.18 272.65,179.87 273.81,180.56 274.97,181.24 276.13,181.92 277.29,182.59 278.45,183.25 279.6,183.9 280.76,184.55 281.92,185.19 283.08,185.83 284.24,186.46 285.4,187.08 286.55,187.7 287.71,188.31 288.87,188.92 290.03,189.52 291.19,190.11 292.35,190.7 293.51,191.28 294.66,191.86 295.82,192.43 296.98,193 298.14,193.56 299.3,194.12 300.46,194.67 301.61,195.21 302.77,195.76 303.93,196.29 305.09,196.82 306.25,197.35 307.41,197.87 308.57,198.39 309.72,198.9 310.88,199.41 312.04,199.92 313.2,200.42 314.36,200.91 315.52,201.4 316.67,201.89 317.83,202.37 318.99,202.85 320.15,203.33 321.31,203.8 322.47,204.26 323.63,204.73 324.78,205.19 325.94,205.64 327.1,206.09 328.26,206.54 329.42,206.98 330.58,207.42 331.73,207.86 332.89,208.29 334.05,208.72 335.21,209.15 336.37,209.57 337.53,209.99 338.69,210.41 339.84,210.82 341,211.23 342.16,211.64 343.32,212.04 344.48,212.44 345.64,212.84 346.79,213.23 347.95,213.62 349.11,214.01 350.27,214.39 351.43,214.78 352.59,215.16 353.74,215.53 354.9,215.91 356.06,216.28 357.22,216.64 358.38,217.01 359.54,217.37 360.7,217.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.84\" y1=\"314.78\" x2=\"183.84\" y2=\"50.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.96\" y1=\"314.78\" x2=\"183.84\" y2=\"92.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.84\" y1=\"263.45\" x2=\"269.4\" y2=\"177.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.84\" y1=\"92.34\" x2=\"269.4\" y2=\"177.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269.4\" y1=\"177.9\" x2=\"183.84\" y2=\"177.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"332.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"54.96\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"32.96\" y=\"330.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"192.84,177.9 192.84,168.9 183.84,168.9\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"263.03,184.26 256.67,177.9 263.03,171.53\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"175.84,314.78 175.84,306.78 183.84,306.78\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"178.84\" y1=\"220.67\" x2=\"188.84\" y2=\"220.67\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"188.84\" y1=\"135.12\" x2=\"178.84\" y2=\"135.12\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"226.62\" y1=\"182.9\" x2=\"226.62\" y2=\"172.9\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"183.84\" cy=\"263.45\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"189.84\" y=\"278.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"183.84\" cy=\"92.34\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"190.84\" y=\"86.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"269.4\" cy=\"177.9\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"276.4\" y=\"173.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"183.84\" cy=\"177.9\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"166.84\" y=\"182.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><text x=\"226.78\" y=\"169.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">m</text><text x=\"165.93\" y=\"138.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">m</text><text x=\"165.93\" y=\"225.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">m</text><text x=\"333.91\" y=\"231.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">y = 3/8 x</text><text x=\"326.26\" y=\"180.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">y = k/x</text></svg>",
          "caption": "过点 $C$ 作 $CD\\perp AB$ 于点 $D$，得 $AD=BD=CD=m$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CD\\perp AB$，红色短刻度表示 $AD=BD=CD=m$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle OAB$，面积为 $am=8$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角 $\\triangle ABC$，面积为 $m^2=5$"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\dfrac{3}{8}\\times 8=3$ 直接当成了结果，没有从 $2am$ 里减去 $\\dfrac{11}{8}am$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误以为 $\\triangle ABC$ 的面积是 $\\triangle OAB$ 面积的一半，用 $8\\div 2$ 错算出 $4$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $m^2=\\dfrac{5}{8}am=\\dfrac{5}{8}\\times 8=5$，得 $S_{\\triangle ABC}=5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "移项合并时算错了系数，把 $\\dfrac{5}{8}$ 算成 $\\dfrac{3}{4}$ 才会得到 $\\dfrac{3}{4}\\times 8=6$。"
        }
      ],
      "pitfalls": [
        "把点 $C$ 的纵坐标写成 $\\dfrac{3}{8}a+2m$，没有取 $AB$ 中点的纵坐标 $\\dfrac{3}{8}a+m$；或者最后算 $\\triangle ABC$ 面积时漏乘 $\\dfrac{1}{2}$，错算成 $2m^2=10$。"
      ],
      "summary": "反比例函数综合面积题：设出关键坐标和线段长，把所有已知条件写成关于参数的方程，整体代入消元。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "遇到乘积定值 $AB\\cdot AD=3$ 和公共顶点 $A$ 时，常构造含定边 $OA=1$ 与 $AE=3$ 的三角形，把乘积关系改写成比例式证明相似，从而得到定角 $90^\\circ$。"
        },
        {
          "name": "直角三角形斜边上的中线等于斜边的一半",
          "content": "直角三角形中，斜边上的中线长度等于斜边长度的一半。当斜边是定线段时，直角顶点到斜边中点的距离是定值。"
        },
        {
          "name": "三角形的三边关系",
          "content": "对于平面内三点 $O$、$M$、$D$，有 $OD\\le OM+MD$，当点 $D$ 在线段 $OM$ 的延长线上时取等号。已知动点到定点的距离为定长、求动点到另一点最大距离时用。"
        }
      ],
      "keys": [
        {
          "q": "$A(1, 0)$",
          "m": "点 $A$ 是定点，$OA=1$。",
          "at": [
            [
              1,
              "$\\because OA=1$，$AE=3$"
            ],
            [
              3,
              "在 $\\mathrm{Rt}\\triangle OAM$ 中，$OA=1$"
            ]
          ]
        },
        {
          "q": "$B$ 是 $y$ 轴上的一动点",
          "m": "$\\angle AOB=90^\\circ$，通过相似可以把这个直角传到点 $D$ 处。",
          "at": [
            [
              1,
              "$\\therefore\\angle ADE=\\angle AOB=90^\\circ$"
            ]
          ]
        },
        {
          "q": "矩形 $ABCD$",
          "m": "$\\angle BAD=90^\\circ$，与所作垂线构成同角的余角相等。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle BAD=90^\\circ$"
            ]
          ]
        },
        {
          "q": "矩形的面积始终是 $3$",
          "m": "$AB\\cdot AD=3$，构造 $AE=3$ 后正好有 $OA\\cdot AE=AB\\cdot AD$。",
          "at": [
            [
              1,
              "$AB\\cdot AD=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $OD$ 的最大值",
          "m": "找到定点 $M$ 使 $MD$ 为定长，再算 $OM+MD$。"
        }
      ],
      "idea": "过点 $A$ 作 $AE\\perp x$ 轴且取 $AE=3$，连接 $DE$，利用 $OA\\cdot AE=AB\\cdot AD$ 证明 $\\triangle OAB\\sim\\triangle DAE$ 得 $\\angle ADE=90^\\circ$。取 $AE$ 的中点 $M$，则 $MD$ 恒等于 $\\dfrac{3}{2}$，最后用 $OD\\le OM+MD$ 求最大值。",
      "steps": [
        {
          "title": "构造定点 $E$，证明 $\\angle ADE=90^\\circ$",
          "work": [
            "过点 $A(1,0)$ 作 $AE\\perp x$ 轴，在 $x$ 轴上方取点 $E(1,3)$（图中红色虚线 $AE$），连接 $DE$",
            "$\\because AE\\perp x$ 轴，$\\therefore\\angle OAE=90^\\circ$，即 $\\angle OAB+\\angle BAE=90^\\circ$",
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle BAD=90^\\circ$，即 $\\angle DAE+\\angle BAE=90^\\circ$",
            "$\\therefore\\angle OAB=\\angle DAE$（同角的余角相等）",
            "$\\because OA=1$，$AE=3$，矩形 $ABCD$ 的面积为 $3$，即 $AB\\cdot AD=3$",
            "$\\therefore OA\\cdot AE=1\\times 3=3=AB\\cdot AD$",
            "$\\therefore\\dfrac{OA}{DA}=\\dfrac{AB}{AE}$（把乘积式改写成比例式）",
            "在 $\\triangle OAB$（图中橙色区域）和 $\\triangle DAE$（图中蓝色区域）中，$\\dfrac{OA}{DA}=\\dfrac{AB}{AE}$ 且 $\\angle OAB=\\angle DAE$",
            "$\\therefore\\triangle OAB\\sim\\triangle DAE$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\angle ADE=\\angle AOB=90^\\circ$（相似三角形的对应角相等）",
            "$\\because$ 矩形 $ABCD$ 中 $\\angle ADC=90^\\circ$，$\\therefore$ 点 $D$、$C$、$E$ 在同一直线上（图中红色虚线 $CE$ 即为 $DC$ 的延长线）",
            "（当点 $B$ 运动到原点时，点 $D$ 与点 $E$ 重合；点 $B$ 在 $y$ 轴负半轴时，同方向构造的点 $D$ 仍有 $\\angle ADE=90^\\circ$；若矩形画在 $x$ 轴下方，取 $E'(1,-3)$ 结论相同）"
          ],
          "why": "已知 $AB\\cdot AD=3$ 且 $OA=1$，把 $3$ 拆成 $1\\times 3$，就想到构造一条长 $3$ 的定线段 $AE$ 来配成比例式，把 $\\angle AOB=90^\\circ$ 传给 $\\angle ADE$。"
        },
        {
          "title": "取 $AE$ 的中点 $M$，求出定长 $MD$",
          "work": [
            "取 $AE$ 的中点 $M$，连接 $MD$（图中绿色虚线）",
            "$\\because A(1,0)$，$E(1,3)$，$\\therefore M\\left(1,\\dfrac{3}{2}\\right)$，$AM=\\dfrac{1}{2}AE=\\dfrac{3}{2}$",
            "在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\angle ADE=90^\\circ$，点 $M$ 是斜边 $AE$ 的中点",
            "$\\therefore MD=\\dfrac{1}{2}AE=\\dfrac{3}{2}$（直角三角形斜边上的中线等于斜边的一半）",
            "点 $D$ 到定点 $M$ 的距离始终为 $\\dfrac{3}{2}$，即点 $D$ 在以点 $M$ 为圆心、$\\dfrac{3}{2}$ 为半径的圆（图中蓝色虚线）上运动"
          ],
          "why": "$AE$ 是定线段，$\\angle ADE$ 始终是 $90^\\circ$，直角三角形斜边上的中线能立刻给出点 $D$ 到定点 $M$ 的定长距离。"
        },
        {
          "title": "求 $OM$ 及 $OD$ 的最大值",
          "work": [
            "连接 $OM$（图中绿色虚线）",
            "在 $\\mathrm{Rt}\\triangle OAM$ 中，$OA=1$，$AM=\\dfrac{3}{2}$，$\\angle OAM=90^\\circ$",
            "$\\therefore OM=\\sqrt{OA^2+AM^2}=\\sqrt{1^2+\\left(\\dfrac{3}{2}\\right)^2}=\\sqrt{1+\\dfrac{9}{4}}=\\sqrt{\\dfrac{13}{4}}=\\dfrac{\\sqrt{13}}{2}$（勾股定理）",
            "由三角形三边关系可知 $OD\\le OM+MD$",
            "当点 $D$ 运动到射线 $OM$ 与蓝色虚线圆的交点 $D_0$ 处时，$O$、$M$、$D_0$ 三点共线，$OD$ 取到最大值",
            "$OD$ 的最大值为 $OM+MD=\\dfrac{\\sqrt{13}}{2}+\\dfrac{3}{2}=\\dfrac{3+\\sqrt{13}}{2}$"
          ],
          "why": "定点 $O$ 到圆上动点 $D$ 的最大距离，等于圆心距 $OM$ 加上半径 $MD$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$OD$ 的最大值为 $OM+MD=\\dfrac{\\sqrt{13}}{2}+\\dfrac{3}{2}=\\dfrac{3+\\sqrt{13}}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 374.09\"><polygon points=\"95.58,310.33 175.12,310.33 95.58,183.07\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"282.35,243.3 175.12,310.33 175.12,71.72\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"24\" y1=\"310.33\" x2=\"366\" y2=\"310.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.58\" y1=\"350.09\" x2=\"95.58\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,310.33 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M95.58,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><circle cx=\"175.12\" cy=\"191.02\" r=\"119.3\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\"/><polygon points=\"175.12,310.33 95.58,183.07 202.82,116.05 282.35,243.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.58\" y1=\"310.33\" x2=\"282.35\" y2=\"243.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.12\" y1=\"310.33\" x2=\"175.12\" y2=\"71.72\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"202.82\" y1=\"116.05\" x2=\"175.12\" y2=\"71.72\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.58\" y1=\"310.33\" x2=\"241.29\" y2=\"91.76\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.12\" y1=\"191.02\" x2=\"282.35\" y2=\"243.3\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"328.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"103.58\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"81.58\" y=\"326.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"275.57,247.54 271.33,240.76 278.11,236.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"167.12,310.33 167.12,302.33 175.12,302.33\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"175.12\" cy=\"310.33\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"177.12\" y=\"328.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"95.58\" cy=\"183.07\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"81.58\" y=\"188.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"202.82\" cy=\"116.05\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"214.82\" y=\"112.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"282.35\" cy=\"243.3\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"293.35\" y=\"248.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"175.12\" cy=\"71.72\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"173.12\" y=\"61.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">E</text><circle cx=\"175.12\" cy=\"191.02\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"158.12\" y=\"195.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">M</text><circle cx=\"241.29\" cy=\"91.76\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"249.29\" y=\"85.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">D<tspan font-size=\"11\" dy=\"4\">0</tspan></text></svg>",
          "caption": "构造 $AE=3$ 证得 $\\angle ADE=90^\\circ$，点 $D$ 在以 $AE$ 为直径的圆上运动",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AE=3$ 及延长线 $CE$（$D$、$C$、$E$ 共线，$\\angle ADE=90^\\circ$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "点 $D$ 运动的圆，圆心为 $M\\left(1,\\dfrac{3}{2}\\right)$，半径为 $\\dfrac{3}{2}$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "线段 $MD$ 与射线 $OM$ 延长至最大值点 $D_0$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle OAB$，与蓝色区域 $\\triangle DAE$ 相似"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把圆心到原点的距离或半径算错了，正确半径是 $\\dfrac{3}{2}$、$OM=\\dfrac{\\sqrt{13}}{2}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "在算 $OM$ 时把 $1^2+\\left(\\dfrac{3}{2}\\right)^2$ 算错了，正确结果是 $\\dfrac{\\sqrt{13}}{2}$ 不是 $\\dfrac{\\sqrt{7}}{2}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$OM=\\dfrac{\\sqrt{13}}{2}$，半径 $MD=\\dfrac{3}{2}$，相加得 $\\dfrac{3+\\sqrt{13}}{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把半径 $MD$ 错算成了 $1$（即 $\\dfrac{2}{2}$），且勾股定理算错 $OM$，才得到 $\\dfrac{2+\\sqrt{21}}{2}$。"
        }
      ],
      "pitfalls": [
        "以为点 $B$ 离原点越近 $OD$ 越大，直接取点 $B$ 接近原点得 $OE=\\sqrt{1^2+3^2}=\\sqrt{10}\\approx 3.16$，而真正的最大值 $\\dfrac{3+\\sqrt{13}}{2}\\approx 3.30$ 比 $\\sqrt{10}$ 更大。"
      ],
      "summary": "乘积定值加直角的动点最值题：构造定线段把乘积改写成比例，证相似得定直角，再用斜边中线找定圆，最大距离等于圆心距加半径。"
    },
    "11": {
      "answer": "四",
      "knowledge": [
        {
          "name": "反比例函数图象的位置与系数的关系",
          "content": "反比例函数 $y=\\dfrac{m}{x}$ 的图象在第一、三象限时，$m>0$；在第二、四象限时，$m<0$。由图象所在象限求参数范围时用。"
        },
        {
          "name": "平面直角坐标系中各象限点的符号特征",
          "content": "横坐标为正、纵坐标为负的点在第四象限。判断点的位置时先看横、纵坐标的正负。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{k-1}{x}$ 的图象在第一、三象限",
          "m": "图象在第一、三象限说明分子 $k-1>0$，由此可定出 $k$ 的符号。",
          "at": [
            [
              1,
              "$\\because$ 反比例函数 $y=\\dfrac{k-1}{x}$ 的图象在第一、三象限"
            ]
          ]
        },
        {
          "q": "点 $(k, -3)$",
          "m": "纵坐标 $-3<0$ 已经确定，只要判断横坐标 $k$ 的正负。",
          "at": [
            [
              2,
              "点 $(k,-3)$ 的横坐标 $k>0$，纵坐标 $-3<0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "第________象限",
          "m": "横正纵负对应第四象限。"
        }
      ],
      "idea": "由反比例函数图象在第一、三象限求出 $k>1$，再根据横正纵负确定点 $(k,-3)$ 所在的象限。",
      "steps": [
        {
          "title": "由象限求 $k$ 的范围",
          "work": [
            "$\\because$ 反比例函数 $y=\\dfrac{k-1}{x}$ 的图象在第一、三象限",
            "$\\therefore k-1>0$（反比例函数图象在第一、三象限时，比例系数大于 $0$）",
            "$\\therefore k>1$（移项），从而 $k>0$"
          ],
          "why": "只有先确定 $k$ 是正数还是负数，才能判断点 $(k,-3)$ 在哪一象限。"
        },
        {
          "title": "判断点 $(k,-3)$ 的象限",
          "work": [
            "点 $(k,-3)$ 的横坐标 $k>0$，纵坐标 $-3<0$",
            "$\\therefore$ 点 $(k,-3)$ 在第四象限"
          ],
          "why": "第四象限内点的横坐标为正、纵坐标为负。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 点 $(k,-3)$ 在第四象限"
      ],
      "pitfalls": [
        "把第二象限（横负纵正）和第四象限（横正纵负）记混，会错填“二”。"
      ],
      "summary": "先由反比例函数图象所在象限判断分子的符号，求出字母正负后，再看点的横、纵坐标符号定象限。"
    },
    "12": {
      "answer": "$\\sqrt{5}-1$",
      "knowledge": [
        {
          "name": "黄金分割",
          "content": "点 $E$ 把线段 $AB$ 分成两段 $BE$ 和 $AE$，若较长线段 $BE$ 满足 $BE^2=AE\\cdot AB$，则点 $E$ 是线段 $AB$ 的黄金分割点，且 $BE=\\dfrac{\\sqrt{5}-1}{2}AB$。已知整条线段长求较长段时用。"
        }
      ],
      "keys": [
        {
          "q": "$BE^2=AE\\cdot AB$",
          "m": "说明 $BE$ 是黄金分割中的较长线段，满足 $BE=\\dfrac{\\sqrt{5}-1}{2}AB$。",
          "at": [
            [
              1,
              "$\\because BE^2=AE\\cdot AB$"
            ]
          ]
        },
        {
          "q": "$AB$ 为 $2$ 米",
          "m": "代入 $AB=2$ 直接计算 $BE$。",
          "at": [
            [
              1,
              "$BE=\\dfrac{\\sqrt{5}-1}{2}\\times 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $BE$ 的长",
          "m": "填空后已有“米”，结果填 $\\sqrt{5}-1$。"
        }
      ],
      "idea": "由 $BE^2=AE\\cdot AB$ 确认 $BE$ 是较长线段，直接用黄金比 $\\dfrac{\\sqrt{5}-1}{2}$ 乘 $AB$。",
      "steps": [
        {
          "title": "用黄金比求 $BE$",
          "work": [
            "$\\because BE^2=AE\\cdot AB$，$\\therefore$ 点 $E$ 是 $AB$ 的黄金分割点且 $BE$ 是较长线段",
            "$\\therefore BE=\\dfrac{\\sqrt{5}-1}{2}AB$（黄金分割的定义）",
            "把 $AB=2$ 代入，得 $BE=\\dfrac{\\sqrt{5}-1}{2}\\times 2$",
            "$BE=\\sqrt{5}-1$（米）"
          ],
          "why": "题目已明确写出 $BE^2=AE\\cdot AB$，直接说明 $BE$ 占整条线段的 $\\dfrac{\\sqrt{5}-1}{2}$。"
        }
      ],
      "end": [
        1,
        "$BE=\\sqrt{5}-1$"
      ],
      "check": "用方程验算：设 $BE=x$（$x>0$），则 $AE=2-x$，代入 $BE^2=AE\\cdot AB$ 得 $x^2=2(2-x)$，即 $x^2+2x-4=0$，配方得 $(x+1)^2=5$，解得 $x=\\sqrt{5}-1$（负根 $-\\sqrt{5}-1$ 舍去），结果一致。",
      "pitfalls": [
        "把黄金比记成 $\\dfrac{\\sqrt{5}+1}{2}$，算成 $\\sqrt{5}+1$（比总长 $2$ 米还长，一定不对）；或者求成了较短线段 $AE=3-\\sqrt{5}$。"
      ],
      "summary": "黄金分割求线段长：先看关系式里谁在平方位置，谁就是较长线段，等于全长乘 $\\dfrac{\\sqrt{5}-1}{2}$。"
    },
    "13": {
      "answer": "$-1\\le x<0$ 或 $x\\ge 2$",
      "knowledge": [
        {
          "name": "利用函数图象解不等式",
          "content": "求 $y_1\\le y_2$ 的解集，就是找直线 $y_1$ 的图象在双曲线 $y_2$ 下方（以及两图象相交）部分对应的 $x$ 的取值范围。因为双曲线被 $y$ 轴（$x=0$）分成两支，必须按交点横坐标和 $x=0$ 分区域观察。"
        }
      ],
      "keys": [
        {
          "q": "交于点 $A(-1, m)$，$B(2, -1)$",
          "m": "两交点的横坐标 $-1$ 和 $2$ 是分界点，把左右两支分别切开。",
          "at": [
            [
              1,
              "交点 $A$ 的横坐标是 $-1$，交点 $B$ 的横坐标是 $2$"
            ]
          ]
        },
        {
          "q": "$y_1\\le y_2$",
          "m": "含等号，交点横坐标 $-1$ 和 $2$ 要带上等号，找直线在双曲线下方或重合的部分。",
          "at": [
            [
              2,
              "直线在双曲线下方或重合"
            ]
          ]
        },
        {
          "q": "双曲线 $y_2=\\frac{k}{x}\\ (k\\ne 0)$",
          "m": "易漏点：分母 $x$ 不能等于 $0$，所以 $y$ 轴左侧的范围必须写 $x<0$，不能写 $x\\le 0$。",
          "at": [
            [
              2,
              "$\\because$ 分母 $x\\ne 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x$ 的取值范围",
          "m": "把 $y$ 轴左侧和右侧满足条件的两段用“或”连起来。"
        }
      ],
      "idea": "以交点横坐标 $x=-1$、$x=2$ 和 $y$ 轴（$x=0$）为界，分左右两支看哪几段直线在双曲线下方。",
      "steps": [
        {
          "title": "确定分界线",
          "work": [
            "交点 $A$ 的横坐标是 $-1$，交点 $B$ 的横坐标是 $2$",
            "过点 $A$、$B$ 分别作垂直于 $x$ 轴的直线 $x=-1$ 和 $x=2$（图中红色虚线）",
            "这两条竖线与 $y$ 轴（$x=0$）把坐标系分成四块：$x<-1$、$-1\\le x<0$、$0<x<2$、$x\\ge 2$"
          ],
          "why": "两个函数图象只在交点处和 $x=0$ 处交换上下位置，画好这三条分界线就不容易漏段。"
        },
        {
          "title": "在四块区域里找 $y_1\\le y_2$ 的部分",
          "work": [
            "$y_1\\le y_2$ 表示直线在双曲线下方或重合（图中绿色区域内，蓝色加粗的双曲线在直线之上）",
            "在 $y$ 轴左侧（$x<0$）：当 $-1\\le x<0$ 时，直线在双曲线下方或重合；$\\because$ 分母 $x\\ne 0$，所以 $0$ 处不能取等号",
            "在 $y$ 轴右侧（$x>0$）：当 $x\\ge 2$ 时，直线在双曲线下方或重合",
            "$\\therefore$ 满足 $y_1\\le y_2$ 的 $x$ 的取值范围是 $-1\\le x<0$ 或 $x\\ge 2$"
          ],
          "why": "反比例函数在 $x=0$ 处没有意义，因此两段范围不能合并，必须在 $0$ 处断开。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$-1\\le x<0$ 或 $x\\ge 2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 360.89\"><polygon points=\"149.16,329.07 188.27,329.07 188.27,31.82 149.16,31.82\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"266.49,329.07 364.27,329.07 364.27,31.82 266.49,31.82\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"24\" y1=\"188.27\" x2=\"376\" y2=\"188.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"188.27\" y1=\"336.89\" x2=\"188.27\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M376,188.27 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M188.27,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"27.91,169.19 28.8,169.08 29.69,168.97 30.58,168.87 31.47,168.76 32.36,168.64 33.25,168.53 34.14,168.42 35.03,168.3 35.92,168.19 36.81,168.07 37.7,167.95 38.59,167.83 39.48,167.7 40.37,167.58 41.26,167.46 42.15,167.33 43.04,167.2 43.93,167.07 44.82,166.94 45.71,166.81 46.6,166.67 47.49,166.54 48.38,166.4 49.27,166.26 50.16,166.12 51.05,165.97 51.94,165.83 52.82,165.68 53.71,165.53 54.6,165.38 55.49,165.22 56.38,165.07 57.27,164.91 58.16,164.75 59.05,164.59 59.94,164.43 60.83,164.26 61.72,164.09 62.61,163.92 63.5,163.75 64.39,163.57 65.28,163.39 66.17,163.21 67.06,163.03 67.95,162.84 68.84,162.65 69.73,162.46 70.62,162.26 71.51,162.06 72.4,161.86 73.29,161.66 74.18,161.45 75.07,161.24 75.96,161.03 76.85,160.81 77.74,160.59 78.63,160.36 79.52,160.13 80.41,159.9 81.3,159.67 82.19,159.43 83.08,159.18 83.97,158.93 84.86,158.68 85.75,158.43 86.64,158.16 87.53,157.9 88.42,157.63 89.31,157.35 90.2,157.07 91.09,156.79 91.98,156.49 92.86,156.2 93.75,155.9 94.64,155.59 95.53,155.28 96.42,154.96 97.31,154.63 98.2,154.3 99.09,153.96 99.98,153.61 100.87,153.26 101.76,152.9 102.65,152.53 103.54,152.16 104.43,151.77 105.32,151.38 106.21,150.98 107.1,150.57 107.99,150.16 108.88,149.73 109.77,149.29 110.66,148.85 111.55,148.39 112.44,147.92 113.33,147.44 114.22,146.95 115.11,146.45 116,145.93 116.89,145.41 117.78,144.86 118.67,144.31 119.56,143.74 120.45,143.16 121.34,142.56 122.23,141.94 123.12,141.31 124.01,140.66 124.9,139.99 125.79,139.3 126.68,138.59 127.57,137.87 128.46,137.12 129.35,136.34 130.24,135.55 131.13,134.73 132.02,133.88 132.9,133.01 133.79,132.1 134.68,131.17 135.57,130.21 136.46,129.21 137.35,128.18 138.24,127.11 139.13,126 140.02,124.85 140.91,123.66 141.8,122.42 142.69,121.14 143.58,119.8 144.47,118.41 145.36,116.96 146.25,115.45 147.14,113.88 148.03,112.23 148.92,110.51 149.81,108.71 150.7,106.83 151.59,104.85 152.48,102.78 153.37,100.6 154.26,98.3 155.15,95.89 156.04,93.34 156.93,90.64 157.82,87.79 158.71,84.76 159.6,81.55 160.49,78.13 161.38,74.49 162.27,70.6 163.16,66.43 164.05,61.95 164.94,57.13 165.83,51.93 166.72,46.3 167.61,40.19 168.5,33.52 169.39,26.23 170.28,18.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"208.6,338.69 209.6,331.66 210.6,325.26 211.6,319.4 212.59,314.03 213.59,309.07 214.59,304.5 215.59,300.25 216.58,296.31 217.58,292.63 218.58,289.2 219.58,285.98 220.57,282.97 221.57,280.13 222.57,277.46 223.56,274.94 224.56,272.56 225.56,270.3 226.56,268.17 227.55,266.14 228.55,264.21 229.55,262.38 230.55,260.63 231.54,258.96 232.54,257.37 233.54,255.85 234.54,254.39 235.53,252.99 236.53,251.66 237.53,250.37 238.52,249.14 239.52,247.96 240.52,246.82 241.52,245.72 242.51,244.66 243.51,243.65 244.51,242.66 245.51,241.72 246.5,240.8 247.5,239.92 248.5,239.06 249.5,238.23 250.49,237.43 251.49,236.66 252.49,235.91 253.48,235.18 254.48,234.47 255.48,233.78 256.48,233.12 257.47,232.47 258.47,231.84 259.47,231.23 260.47,230.64 261.46,230.06 262.46,229.5 263.46,228.95 264.46,228.42 265.45,227.9 266.45,227.4 267.45,226.9 268.44,226.42 269.44,225.96 270.44,225.5 271.44,225.05 272.43,224.62 273.43,224.19 274.43,223.77 275.43,223.37 276.42,222.97 277.42,222.58 278.42,222.2 279.42,221.83 280.41,221.47 281.41,221.11 282.41,220.76 283.4,220.42 284.4,220.09 285.4,219.76 286.4,219.44 287.39,219.13 288.39,218.82 289.39,218.52 290.39,218.23 291.38,217.94 292.38,217.65 293.38,217.37 294.38,217.1 295.37,216.83 296.37,216.57 297.37,216.31 298.36,216.05 299.36,215.8 300.36,215.56 301.36,215.32 302.35,215.08 303.35,214.85 304.35,214.62 305.35,214.4 306.34,214.18 307.34,213.96 308.34,213.75 309.34,213.54 310.33,213.33 311.33,213.13 312.33,212.93 313.32,212.73 314.32,212.54 315.32,212.35 316.32,212.16 317.31,211.97 318.31,211.79 319.31,211.61 320.31,211.44 321.3,211.26 322.3,211.09 323.3,210.92 324.3,210.76 325.29,210.59 326.29,210.43 327.29,210.27 328.28,210.12 329.28,209.96 330.28,209.81 331.28,209.66 332.27,209.51 333.27,209.37 334.27,209.22 335.27,209.08 336.26,208.94 337.26,208.8 338.26,208.66 339.26,208.53 340.25,208.4 341.25,208.26 342.25,208.14 343.24,208.01 344.24,207.88 345.24,207.76 346.24,207.63 347.23,207.51 348.23,207.39 349.23,207.27 350.23,207.16 351.22,207.04 352.22,206.93 353.22,206.81 354.22,206.7 355.21,206.59 356.21,206.48 357.21,206.38 358.2,206.27 359.2,206.16 360.2,206.06 361.2,205.96 362.19,205.86 363.19,205.76 364.19,205.66 365.19,205.56 366.18,205.46 367.18,205.37 368.18,205.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.02\" y1=\"27.91\" x2=\"368.18\" y2=\"329.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"149.16,110.04 149.42,109.51 149.68,108.97 149.95,108.43 150.21,107.87 150.48,107.31 150.74,106.74 151,106.17 151.27,105.58 151.53,104.99 151.8,104.38 152.06,103.77 152.32,103.15 152.59,102.52 152.85,101.88 153.12,101.23 153.38,100.57 153.64,99.9 153.91,99.23 154.17,98.54 154.44,97.84 154.7,97.13 154.96,96.4 155.23,95.67 155.49,94.92 155.76,94.16 156.02,93.39 156.28,92.61 156.55,91.82 156.81,91.01 157.08,90.18 157.34,89.35 157.6,88.49 157.87,87.63 158.13,86.75 158.4,85.85 158.66,84.93 158.92,84.01 159.19,83.06 159.45,82.09 159.72,81.11 159.98,80.11 160.24,79.09 160.51,78.06 160.77,77 161.04,75.92 161.3,74.82 161.56,73.7 161.83,72.55 162.09,71.39 162.36,70.2 162.62,68.98 162.88,67.74 163.15,66.47 163.41,65.18 163.68,63.86 163.94,62.51 164.2,61.13 164.47,59.72 164.73,58.28 165,56.8 165.26,55.29 165.52,53.75 165.79,52.17 166.05,50.55 166.32,48.9 166.58,47.2 166.84,45.46 167.11,43.68 167.37,41.85 167.64,39.98 167.9,38.06 168.16,36.08 168.43,34.06 168.69,31.98 168.96,29.84 169.22,27.65 169.48,25.39 169.75,23.07 170.01,20.68 170.28,18.22\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"266.49,227.38 267.76,226.75 269.03,226.15 270.3,225.56 271.57,224.99 272.84,224.44 274.12,223.9 275.39,223.38 276.66,222.88 277.93,222.39 279.2,221.91 280.47,221.45 281.74,221 283.01,220.56 284.28,220.13 285.56,219.71 286.83,219.31 288.1,218.91 289.37,218.53 290.64,218.15 291.91,217.78 293.18,217.43 294.45,217.08 295.72,216.74 297,216.4 298.27,216.08 299.54,215.76 300.81,215.45 302.08,215.15 303.35,214.85 304.62,214.56 305.89,214.28 307.16,214 308.44,213.73 309.71,213.46 310.98,213.2 312.25,212.94 313.52,212.69 314.79,212.45 316.06,212.21 317.33,211.97 318.6,211.74 319.88,211.51 321.15,211.29 322.42,211.07 323.69,210.86 324.96,210.65 326.23,210.44 327.5,210.24 328.77,210.04 330.04,209.85 331.32,209.65 332.59,209.47 333.86,209.28 335.13,209.1 336.4,208.92 337.67,208.74 338.94,208.57 340.21,208.4 341.48,208.23 342.76,208.07 344.03,207.91 345.3,207.75 346.57,207.59 347.84,207.44 349.11,207.29 350.38,207.14 351.65,206.99 352.92,206.85 354.2,206.7 355.47,206.56 356.74,206.43 358.01,206.29 359.28,206.16 360.55,206.02 361.82,205.89 363.09,205.77 364.36,205.64 365.64,205.52 366.91,205.39 368.18,205.27\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.16\" y1=\"329.07\" x2=\"149.16\" y2=\"31.82\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"266.49\" y1=\"329.07\" x2=\"266.49\" y2=\"31.82\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"372\" y=\"206.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"196.27\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"174.27\" y=\"204.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"149.16\" cy=\"110.04\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"76\" y=\"107\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A(-1, m)</text><circle cx=\"266.49\" cy=\"227.38\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"282.49\" y=\"243.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(2, -1)</text><text x=\"133.16\" y=\"204.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><text x=\"272.49\" y=\"204.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"26\" y=\"68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"> = ax + b</tspan></text><text x=\"30\" y=\"145\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\"> = k/x</tspan></text></svg>",
          "caption": "用直线 $x=-1$、$x=2$ 与 $y$ 轴分区，找直线在双曲线下方的范围",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "过两交点的分界线 $x=-1$ 与 $x=2$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "双曲线高于或重合于直线的两段（$y_1\\le y_2$）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "满足 $y_1\\le y_2$ 的区域：$-1\\le x<0$ 或 $x\\ge 2$"
            }
          ]
        }
      ],
      "check": "先算出解析式验证：把 $B(2,-1)$ 代入 $y_2=\\dfrac{k}{x}$ 得 $k=-2$，把 $A(-1,m)$ 代入得 $m=2$，直线为 $y_1=-x+1$。取 $x=-0.5$ 时 $y_1=1.5<y_2=4$，取 $x=4$ 时 $y_1=-3<y_2=-0.5$，均满足 $y_1\\le y_2$；取 $x=1$ 时 $y_1=0>y_2=-2$，不满足。完全正确。",
      "pitfalls": [
        "把 $-1\\le x<0$ 错写成 $-1\\le x\\le 0$，忘记双曲线中 $x\\ne 0$。",
        "忽略 $y$ 轴右侧，只写 $-1\\le x<0$ 而漏掉 $x\\ge 2$。"
      ],
      "summary": "直线与双曲线比大小：用交点竖线和 $y$ 轴分四段，逐段看谁在上谁在下，注意 $x\\ne 0$ 不带等号。"
    },
    "14": {
      "answer": "$(6-2a, -2b)$",
      "knowledge": [
        {
          "name": "位似图形的性质",
          "content": "位似图形的对应点连线经过位似中心，对应点到位似中心的距离之比等于相似比。位似中心不在原点时，不能直接把坐标乘相似比，要借助坐标差或垂线构造相似三角形。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "向 $x$ 轴作垂线构造直角三角形，利用对应边成比例算出未知点到位似中心的水平距离和竖直距离，再结合象限符号写出坐标。"
        }
      ],
      "keys": [
        {
          "q": "相似比为 $1:2$",
          "m": "$\\triangle ABC$ 在前、$\\triangle AB'C'$ 在后，所以 $AC:AC'=1:2$，即 $AC'=2AC$。",
          "at": [
            [
              1,
              "$\\dfrac{AC}{AC'}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "点 $A$ 是位似中心",
          "m": "位似中心是点 $A(2,0)$ 不是原点，对应点 $C$、$A$、$C'$ 在同一直线上。",
          "at": [
            [
              1,
              "$\\because$ 点 $A$ 是位似中心"
            ]
          ]
        },
        {
          "q": "点 $A(2, 0)$，点 $C(a, b)$",
          "m": "点 $C$ 到点 $A$ 的水平距离是 $a-2$，竖直距离是 $b$。",
          "at": [
            [
              2,
              "$AD=a-2$，$CD=b$"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 与 $\\triangle AB'C'$ 在点 $A$ 的两侧，且点 $C$ 在第一象限、点 $C'$ 在第三象限",
          "src": "题图",
          "m": "点 $C'$ 在点 $A$ 的左下方，横坐标用 $2$ 减水平距离，纵坐标为负。",
          "at": [
            [
              2,
              "点 $D'$ 在点 $A(2,0)$ 的左侧"
            ],
            [
              2,
              "点 $C'$ 在 $x$ 轴下方"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $C'$ 的坐标",
          "m": "先求 $AD'$ 和 $C'D'$ 的长，再结合位置写坐标。"
        }
      ],
      "idea": "分别过点 $C$、$C'$ 向 $x$ 轴作垂线，构造相似的直角三角形 $\\triangle ACD$ 和 $\\triangle AC'D'$，把水平距离和竖直距离放大 $2$ 倍，再根据点 $C'$ 在点 $A$ 左下方写出坐标。",
      "steps": [
        {
          "title": "作垂线，证明 $\\triangle ACD\\sim\\triangle AC'D'$",
          "work": [
            "过点 $C$ 作 $CD\\perp x$ 轴于点 $D$，过点 $C'$ 作 $C'D'\\perp x$ 轴于点 $D'$（图中红色虚线）",
            "$\\therefore\\angle CDA=\\angle C'D'A=90^\\circ$（垂直的定义）",
            "$\\because$ 点 $A$ 是位似中心，相似比为 $1:2$",
            "$\\therefore$ 点 $C$、$A$、$C'$ 在同一条直线上，且 $\\dfrac{AC}{AC'}=\\dfrac{1}{2}$（位似图形的性质）",
            "$\\because\\angle CAD=\\angle C'AD'$（对顶角相等）",
            "$\\therefore\\triangle ACD\\sim\\triangle AC'D'$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AD}{AD'}=\\dfrac{CD}{C'D'}=\\dfrac{AC}{AC'}=\\dfrac{1}{2}$（相似三角形的对应边成比例）"
          ],
          "why": "位似中心不是原点，不能直接把 $(a,b)$ 乘 $-2$；向 $x$ 轴作垂线后，坐标就变成了直角三角形的两条直角边。"
        },
        {
          "title": "求 $AD'$、$C'D'$，写出点 $C'$ 的坐标",
          "work": [
            "由题图知点 $C(a,b)$ 在第一象限且在点 $A(2,0)$ 的右侧，所以 $AD=a-2$，$CD=b$",
            "由 $\\dfrac{AD}{AD'}=\\dfrac{1}{2}$ 得 $AD'=2AD=2(a-2)=2a-4$",
            "由 $\\dfrac{CD}{C'D'}=\\dfrac{1}{2}$ 得 $C'D'=2CD=2b$",
            "$\\because$ 点 $D'$ 在点 $A(2,0)$ 的左侧，$\\therefore$ 点 $C'$ 的横坐标为 $2-AD'=2-(2a-4)=2-2a+4=6-2a$",
            "$\\because$ 点 $C'$ 在 $x$ 轴下方，$\\therefore$ 点 $C'$ 的纵坐标为 $-C'D'=-2b$",
            "$\\therefore$ 点 $C'$ 的坐标为 $(6-2a,-2b)$"
          ],
          "why": "先算出点 $C'$ 到点 $A$ 的水平距离 $AD'$，再从点 $A$ 的横坐标 $2$ 往左减，就不会算错符号。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 点 $C'$ 的坐标为 $(6-2a,-2b)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 260\"><polygon points=\"248,112 304,64 304,112\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"248,112 136,208 136,112\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"24\" y1=\"112\" x2=\"396\" y2=\"112\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"168\" y1=\"236\" x2=\"168\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,112 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M168,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"248,112 345.14,112 304,64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"248,112 53.71,112 136,208\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"304\" y1=\"64\" x2=\"304\" y2=\"112\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"136\" y1=\"208\" x2=\"136\" y2=\"112\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"130\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"176\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"154\" y=\"128\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"297.93,69.21 303.13,75.28 309.21,70.07\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"296,112 296,104 304,104\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"144,112 144,120 136,120\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"248\" cy=\"112\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"246\" y=\"130\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"345.14\" cy=\"112\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"349.14\" y=\"130\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"304\" cy=\"64\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"308\" y=\"56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"53.71\" cy=\"112\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"47.71\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B'</text><circle cx=\"136\" cy=\"208\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"142\" y=\"222\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C'</text><circle cx=\"304\" cy=\"112\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"304\" y=\"130\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">D</text><circle cx=\"136\" cy=\"112\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"130\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">D'</text></svg>",
          "caption": "过点 $C$、$C'$ 作 $x$ 轴的垂线，利用 $\\triangle ACD\\sim\\triangle AC'D'$ 求点 $C'$ 的坐标",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CD\\perp x$ 轴与 $C'D'\\perp x$ 轴"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ACD$，直角边长分别为 $a-2$ 和 $b$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AC'D'$，与 $\\triangle ACD$ 相似，相似比为 $2:1$"
            }
          ]
        }
      ],
      "check": "取具体点 $C(4,1)$ 验算：点 $C$ 在 $A(2,0)$ 右方 $2$ 格、上方 $1$ 格；反向放大 $2$ 倍应在 $A(2,0)$ 左方 $4$ 格、下方 $2$ 格，即第三象限的点 $(-2,-2)$。代入 $(6-2a,-2b)$ 得 $(6-8,-2)=(-2,-2)$，完全一致。",
      "pitfalls": [
        "把位似中心误当成原点，直接把 $(a,b)$ 乘 $-2$ 错填 $(-2a,-2b)$。",
        "算横坐标时用 $2-2a-4$ 忘记去括号变号，会错填 $(-2a-2,-2b)$。"
      ],
      "summary": "位似中心不在原点求坐标：先算原坐标到中心点的水平和竖直差，按同侧或异侧放缩后，再加回或减去中心点坐标。"
    },
    "15": {
      "answer": "$\\dfrac{\\sqrt{3}-1}{2}$",
      "knowledge": [
        {
          "name": "等边三角形与翻折的性质",
          "content": "等边三角形的三条边相等，三个内角都是 $60^\\circ$；翻折前后的两个图形全等，对应边相等、对应角相等。"
        },
        {
          "name": "特殊直角三角形的三边关系",
          "content": "含 $45^\\circ$ 角的直角三角形两直角边相等；含 $30^\\circ$ 角的直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，较长直角边等于较短直角边的 $\\sqrt{3}$ 倍。遇到 $45^\\circ$ 和 $60^\\circ$ 同时出现时，作高拆成这两个特殊直角三角形。"
        }
      ],
      "keys": [
        {
          "q": "等边三角形 $OAB$",
          "m": "$OA=OB$ 且 $\\angle AOB=60^\\circ$，结合点 $A$、$B$ 在双曲线上可证出 $\\angle BOD=15^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\triangle OAB$ 是等边三角形"
            ],
            [
              1,
              "$\\angle AOB=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{k}{x}\\ (k<0, x<0)$ 的图象交于 $A, B$ 两点",
          "m": "两点都在第二象限，横、纵坐标的绝对值乘积相等。",
          "at": [
            [
              1,
              "设 $A(-m,n)$，$B(-p,q)$"
            ]
          ]
        },
        {
          "q": "沿直线 $OB$ 翻折，得到 $\\triangle OCB$",
          "m": "翻折后 $\\triangle OCB$ 仍是等边三角形，$OC=BC$，$\\angle BOC=\\angle OCB=60^\\circ$。",
          "at": [
            [
              2,
              "$\\because\\triangle OCB$ 由等边三角形 $OAB$ 沿直线 $OB$ 翻折得到"
            ]
          ]
        },
        {
          "q": "线段 $CB$ 交 $y$ 轴于点 $D$",
          "m": "$\\angle COD=\\angle BOC-\\angle BOD=60^\\circ-15^\\circ=45^\\circ$，为作高拆三角形埋下伏笔。",
          "at": [
            [
              2,
              "$\\therefore\\angle COD=\\angle BOC-\\angle BOD=60^\\circ-15^\\circ=45^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{BD}{DC}$ 的值",
          "m": "设较短直角边为 $a$，分别表示出 $DC$、$BC$ 与 $BD$，再作比。"
        }
      ],
      "idea": "先利用 $OA=OB$ 及双曲线上两点坐标乘积相等证出全等，求出 $\\angle BOD=15^\\circ$，从而得 $\\angle COD=45^\\circ$。再过点 $D$ 作 $DH\\perp OC$，把 $\\triangle OCD$ 拆成含 $45^\\circ$ 和含 $60^\\circ$ 的两个直角三角形，用一个字母表示各段长后作比。",
      "steps": [
        {
          "title": "求出 $\\angle BOD=15^\\circ$",
          "work": [
            "过点 $A$ 作 $AE\\perp x$ 轴于点 $E$，过点 $B$ 作 $BF\\perp y$ 轴于点 $F$（图中蓝色虚线）",
            "设 $A(-m,n)$，$B(-p,q)$（点 $A$、$B$ 在第二象限，且由题图知点 $A$ 在点 $B$ 左下方，故 $m>p>0$，$q>n>0$）",
            "$\\because$ 点 $A$、$B$ 都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，$\\therefore -mn=-pq=k$，即 $mn=pq$",
            "$\\because\\triangle OAB$ 是等边三角形，$\\therefore OA=OB$，$\\angle AOB=60^\\circ$",
            "由勾股定理得 $OA^2=m^2+n^2$，$OB^2=p^2+q^2$，$\\therefore m^2+n^2=p^2+q^2$",
            "$\\therefore(m+n)^2=m^2+n^2+2mn=p^2+q^2+2pq=(p+q)^2$，因 $m+n>0$、$p+q>0$，得 $m+n=p+q$",
            "再计算差的平方：$(m-n)^2=m^2+n^2-2mn=p^2+q^2-2pq=(p-q)^2$",
            "$\\because m>p$ 且 $q>n$，$\\therefore m-n>p-q$，即 $m-n\\ne p-q$，故 $m-n=-(p-q)=q-p$",
            "把 $m+n=p+q$ 与 $m-n=q-p$ 两式相加，得 $2m=2q$，即 $m=q$，代入得 $n=p$",
            "$\\therefore OE=m=q=OF$，$AE=n=p=BF$，又 $\\angle AEO=\\angle BFO=90^\\circ$",
            "$\\therefore\\triangle AEO\\cong\\triangle BFO$（SAS），$\\therefore\\angle AOE=\\angle BOF$（全等三角形的对应角相等）",
            "$\\because\\angle EOF=90^\\circ$，$\\angle AOB=60^\\circ$，$\\therefore\\angle AOE+\\angle BOF=90^\\circ-60^\\circ=30^\\circ$",
            "$\\therefore\\angle BOD=\\angle BOF=15^\\circ$（点 $D$、$F$ 都在 $y$ 轴正半轴上）"
          ],
          "why": "点 $A$、$B$ 都在双曲线上且到原点距离相等，用完全平方公式推出横纵坐标互换，再证全等就能严谨算出 $\\angle BOD=15^\\circ$。"
        },
        {
          "title": "求出 $\\angle COD=45^\\circ$，作高 $DH\\perp OC$",
          "work": [
            "$\\because\\triangle OCB$ 由等边三角形 $OAB$ 沿直线 $OB$ 翻折得到",
            "$\\therefore\\triangle OCB$ 是等边三角形，$OC=BC$，$\\angle BOC=\\angle OCB=60^\\circ$（翻折前后图形全等）",
            "$\\therefore\\angle COD=\\angle BOC-\\angle BOD=60^\\circ-15^\\circ=45^\\circ$",
            "过点 $D$ 作 $DH\\perp OC$ 于点 $H$（图中红色虚线）",
            "在 $\\mathrm{Rt}\\triangle ODH$（图中橙色区域）中，$\\angle OHD=90^\\circ$，$\\angle HOD=45^\\circ$，$\\therefore\\angle ODH=45^\\circ$，$OH=DH$（等角对等边）",
            "在 $\\mathrm{Rt}\\triangle CDH$（图中绿色区域）中，$\\angle CHD=90^\\circ$，$\\angle HCD=60^\\circ$，$\\therefore\\angle CDH=30^\\circ$（直角三角形的两个锐角互余）"
          ],
          "why": "$\\triangle OCD$ 中同时出现了 $45^\\circ$ 和 $60^\\circ$ 两个特殊角，作边 $OC$ 上的高 $DH$ 就把它们分别放进两个特殊直角三角形里。"
        },
        {
          "title": "设 $CH=a$，求出 $\\dfrac{BD}{DC}$",
          "work": [
            "设 $CH=a$（$a>0$）",
            "在 $\\mathrm{Rt}\\triangle CDH$ 中，$\\angle CDH=30^\\circ$，$\\therefore DC=2CH=2a$（$30^\\circ$ 角所对的直角边等于斜边的一半）",
            "$DH=\\sqrt{DC^2-CH^2}=\\sqrt{(2a)^2-a^2}=\\sqrt{3}a$（勾股定理）",
            "在 $\\mathrm{Rt}\\triangle ODH$ 中，$OH=DH=\\sqrt{3}a$",
            "$\\therefore OC=OH+CH=\\sqrt{3}a+a=(\\sqrt{3}+1)a$",
            "$\\because BC=OC$，$\\therefore BC=(\\sqrt{3}+1)a$",
            "$\\therefore BD=BC-DC=(\\sqrt{3}+1)a-2a=(\\sqrt{3}-1)a$",
            "$\\therefore\\dfrac{BD}{DC}=\\dfrac{(\\sqrt{3}-1)a}{2a}=\\dfrac{\\sqrt{3}-1}{2}$"
          ],
          "why": "设最短的直角边 $CH=a$，后面算出的 $DC$、$DH$、$OH$ 都不带分母，化简最轻松。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore\\dfrac{BD}{DC}=\\dfrac{(\\sqrt{3}-1)a}{2a}=\\dfrac{\\sqrt{3}-1}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 297.17\"><polygon points=\"234.57,248.6 234.57,84.99 316.37,166.8\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"363.61,119.56 234.57,84.99 316.37,166.8\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"24\" y1=\"248.6\" x2=\"396\" y2=\"248.6\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"234.57\" y1=\"273.17\" x2=\"234.57\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,248.6 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M234.57,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"38.04,206.24 39.01,206.03 39.99,205.82 40.96,205.6 41.93,205.38 42.91,205.16 43.88,204.94 44.85,204.72 45.83,204.49 46.8,204.26 47.78,204.03 48.75,203.8 49.72,203.56 50.7,203.32 51.67,203.08 52.65,202.84 53.62,202.59 54.59,202.34 55.57,202.09 56.54,201.84 57.52,201.58 58.49,201.32 59.46,201.06 60.44,200.79 61.41,200.52 62.38,200.25 63.36,199.97 64.33,199.7 65.31,199.41 66.28,199.13 67.25,198.84 68.23,198.55 69.2,198.26 70.18,197.96 71.15,197.66 72.12,197.35 73.1,197.04 74.07,196.73 75.04,196.41 76.02,196.09 76.99,195.77 77.97,195.44 78.94,195.11 79.91,194.77 80.89,194.43 81.86,194.08 82.84,193.73 83.81,193.38 84.78,193.02 85.76,192.65 86.73,192.29 87.71,191.91 88.68,191.53 89.65,191.15 90.63,190.76 91.6,190.37 92.57,189.97 93.55,189.56 94.52,189.15 95.5,188.74 96.47,188.31 97.44,187.89 98.42,187.45 99.39,187.01 100.37,186.56 101.34,186.11 102.31,185.65 103.29,185.18 104.26,184.71 105.23,184.23 106.21,183.74 107.18,183.24 108.16,182.74 109.13,182.23 110.1,181.71 111.08,181.18 112.05,180.65 113.03,180.1 114,179.55 114.97,178.99 115.95,178.42 116.92,177.83 117.89,177.24 118.87,176.64 119.84,176.03 120.82,175.41 121.79,174.78 122.76,174.14 123.74,173.48 124.71,172.82 125.69,172.14 126.66,171.45 127.63,170.74 128.61,170.03 129.58,169.3 130.56,168.56 131.53,167.8 132.5,167.03 133.48,166.24 134.45,165.44 135.42,164.63 136.4,163.79 137.37,162.94 138.35,162.08 139.32,161.19 140.29,160.29 141.27,159.37 142.24,158.43 143.22,157.46 144.19,156.48 145.16,155.48 146.14,154.45 147.11,153.4 148.08,152.33 149.06,151.24 150.03,150.11 151.01,148.97 151.98,147.79 152.95,146.59 153.93,145.36 154.9,144.09 155.88,142.8 156.85,141.47 157.82,140.12 158.8,138.72 159.77,137.29 160.75,135.82 161.72,134.31 162.69,132.77 163.67,131.17 164.64,129.54 165.61,127.86 166.59,126.13 167.56,124.35 168.54,122.51 169.51,120.63 170.48,118.68 171.46,116.68 172.43,114.61 173.41,112.48 174.38,110.27 175.35,108 176.33,105.65 177.3,103.22 178.27,100.7 179.25,98.1 180.22,95.4 181.2,92.6 182.17,89.7 183.14,86.69 184.12,83.57 185.09,80.32 186.07,76.94 187.04,73.42 188.01,69.76 188.99,65.94 189.96,61.95 190.94,57.78 191.91,53.43 192.88,48.87 193.86,44.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"234.57,248.6 58.29,201.37 187.33,72.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"234.57,248.6 363.61,119.56 187.33,72.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.29\" y1=\"201.37\" x2=\"58.29\" y2=\"248.6\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"187.33\" y1=\"72.33\" x2=\"234.57\" y2=\"72.33\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"234.57\" y1=\"84.99\" x2=\"316.37\" y2=\"166.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"266.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"242.57\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"220.57\" y=\"264.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"66.29,248.6 66.29,240.6 58.29,240.6\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"234.57,64.33 226.57,64.33 226.57,72.33\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"310.01,173.16 303.65,166.8 310.01,160.43\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M234.57,226.6 A22,22 0 0,1 250.12,233.05\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M350.88,132.29 A18,18 0 0,1 346.22,114.9\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"58.29\" cy=\"201.37\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"42.29\" y=\"198.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"187.33\" cy=\"72.33\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"176.33\" y=\"64.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"363.61\" cy=\"119.56\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"374.61\" y=\"123.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"234.57\" cy=\"84.99\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"217.57\" y=\"97.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"58.29\" cy=\"248.6\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"58.29\" y=\"266.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">E</text><circle cx=\"234.57\" cy=\"72.33\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"245.57\" y=\"69.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"316.37\" cy=\"166.8\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"326.37\" y=\"180.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"250.36\" y=\"201.23\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#f59e0b\">45°</text><text x=\"326.51\" y=\"132.09\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">60°</text></svg>",
          "caption": "作 $AE\\perp x$ 轴、$BF\\perp y$ 轴求 $\\angle BOD=15^\\circ$，再作 $DH\\perp OC$ 拆出两个特殊直角三角形",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $AE$ 与 $BF$，用于证明 $\\triangle AEO\\cong\\triangle BFO$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "高 $DH\\perp OC$，将 $\\triangle OCD$ 拆成两个特殊直角三角形"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角 $\\triangle ODH$（$\\angle HOD=45^\\circ$）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "含 $60^\\circ$ 角的直角 $\\triangle CDH$（$\\angle HCD=60^\\circ$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "没看出 $\\angle BOD=15^\\circ$，把 $y$ 轴误当成 $\\angle BOC$ 的角平分线（以为 $\\angle COD=30^\\circ$），会算出错误比值 $1$。",
        "算出 $BC=(\\sqrt{3}+1)a$ 后直接用 $BC$ 去比 $DC$，忘记减 $DC$ 求 $BD$。"
      ],
      "summary": "双曲线上与原点构成等腰三角形的两点必对称，可求与坐标轴的夹角；遇到 $45^\\circ$ 和 $60^\\circ$ 同处一个三角形时，作夹边上的高拆成两个特殊直角三角形。"
    },
    "16": {
      "answer": "$a=-2$，$b=5$；补全表格：当 $x=1$ 时 $2x+b=7$；当 $x=-3.5$ 时 $\\dfrac{k}{x}=-2$；当 $x=a=-2$ 时 $\\dfrac{k}{x}=-3.5$（或 $-\\dfrac{7}{2}$）",
      "knowledge": [
        {
          "name": "用表格数据列方程组求函数参数",
          "content": "表格中每一列给出了同一自变量 $x$ 对应的函数值，把两列对应的 $(x,y)$ 分别代入一次函数表达式，列出二元一次方程组就能求出未知字母。"
        },
        {
          "name": "由一组对应值求反比例函数表达式",
          "content": "把表格中反比例函数已知的一组 $(x,y)$ 代入 $y=\\dfrac{k}{x}$，算出 $k=xy$，再代入其余的 $x$ 值求出对应的函数值。"
        }
      ],
      "keys": [
        {
          "q": "$y=2x+b$",
          "m": "把表格前两列的对应关系代入这个一次函数，就能列方程组求 $a$ 和 $b$。",
          "at": [
            [
              1,
              "把 $x=-3.5$，$y=a$ 代入 $y=2x+b$"
            ]
          ]
        },
        {
          "q": "当 $x=-3.5$ 时 $2x+b=a$，当 $x=a$ 时 $2x+b=1$",
          "src": "题干表格",
          "m": "列出两个关于 $a$、$b$ 的方程，两式相减就能消去 $b$。",
          "at": [
            [
              1,
              "$2\\times(-3.5)+b=a$"
            ],
            [
              1,
              "$2a+b=1$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{k}{x}$",
          "m": "反比例函数只有一个未知数 $k$，代入已知的一列就能确定。",
          "at": [
            [
              2,
              "把 $x=1$，$y=7$ 代入 $y=\\dfrac{k}{x}$"
            ]
          ]
        },
        {
          "q": "当 $x=1$ 时 $\\dfrac{k}{x}=7$",
          "src": "题干表格",
          "m": "直接算出 $k=7$，进而补全第三行剩下的两个空。",
          "at": [
            [
              2,
              "$k=1\\times 7=7$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $a, b$ 的值，并补全表格",
          "m": "算出 $a$、$b$ 后，还要把表格中的三个空格全部填出。"
        }
      ],
      "idea": "先用一次函数前两列的数据列方程组求出 $a$、$b$，再求一次函数在 $x=1$ 时的值；接着由反比例函数第三列数据求出 $k$，补全第三行剩下两个空。",
      "steps": [
        {
          "title": "列方程组求 $a$、$b$，并补全第二行空格",
          "work": [
            "把 $x=-3.5$，$y=a$ 代入 $y=2x+b$，得 $2\\times(-3.5)+b=a$，即 $-7+b=a$  ①",
            "把 $x=a$，$y=1$ 代入 $y=2x+b$，得 $2a+b=1$  ②",
            "②$-$①，得 $2a+7=1-a$（消去 $b$）",
            "$2a+a=1-7$（移项）",
            "$3a=-6$（合并同类项）",
            "$a=-2$（两边都除以 $3$）",
            "把 $a=-2$ 代入①，得 $-7+b=-2$",
            "$b=-2+7=5$（移项）",
            "$\\therefore$ 一次函数表达式为 $y=2x+5$",
            "当 $x=1$ 时，$2x+b=2\\times 1+5=7$"
          ],
          "why": "表格第二行有两组 $(x,y)$，虽然都含有 $a$，但未知数只有 $a$ 和 $b$ 两个，正好列二元一次方程组求解。"
        },
        {
          "title": "求 $k$，并补全第三行两个空格",
          "work": [
            "把 $x=1$，$y=7$ 代入 $y=\\dfrac{k}{x}$，得 $7=\\dfrac{k}{1}$",
            "$k=1\\times 7=7$",
            "$\\therefore$ 反比例函数表达式为 $y=\\dfrac{7}{x}$",
            "当 $x=-3.5$ 时，$\\dfrac{k}{x}=\\dfrac{7}{-3.5}=-2$",
            "当 $x=a=-2$ 时，$\\dfrac{k}{x}=\\dfrac{7}{-2}=-3.5$（或 $-\\dfrac{7}{2}$）",
            "综上，$a=-2$，$b=5$；第二行 $x=1$ 对应 $7$，第三行 $x=-3.5$ 对应 $-2$，$x=-2$ 对应 $-3.5$"
          ],
          "why": "第三行只有 $x=1$ 这一列给出了函数值 $7$，先由这一列求出 $k$，再把前两列的 $x$ 值分别代入。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "综上，$a=-2$，$b=5$；第二行 $x=1$ 对应 $7$，第三行 $x=-3.5$ 对应 $-2$，$x=-2$ 对应 $-3.5$"
      ],
      "check": "把 $a=-2$、$b=5$ 代回原表格第二行：$x=-3.5$ 时 $2\\times(-3.5)+5=-2=a$；$x=-2$ 时 $2\\times(-2)+5=1$，全部吻合。",
      "pitfalls": [
        "②$-$① 时忘记把左边的 $-7$ 变成 $+7$，算成 $2a-7=1-a$ 会解错 $a$。",
        "算出 $a$、$b$ 后忘记补全表格里的三个空格。"
      ],
      "summary": "表格型函数题：找已知两对数据的行先列方程组定参数，再用已知一对数据的行求另一函数的系数，最后逐空代入计算。"
    },
    "17": {
      "answer": "（1）$\\triangle ABC\\sim\\triangle AEB$；（2）$AE=9$",
      "knowledge": [
        {
          "name": "菱形的对角线性质",
          "content": "菱形的每一条对角线平分一组对角。在菱形里看到对角线和一侧的角时，马上联想到对角线另一侧的角和它相等。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例。先按相等的角排好对应顶点，再按相同位置写比例式。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 为菱形",
          "m": "菱形的对角线 $AC$ 平分 $\\angle BCD$，可得 $\\angle ACB=\\angle ACD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 为菱形"
            ]
          ]
        },
        {
          "q": "点 $E$ 在 $AC$ 的延长线上",
          "m": "$A$、$C$、$E$ 三点共线，所以 $\\angle BAC$ 与 $\\angle EAB$ 是公共角。",
          "at": [
            [
              1,
              "$\\angle BAC=\\angle EAB$（公共角）"
            ]
          ]
        },
        {
          "q": "$\\angle ACD=\\angle ABE$",
          "m": "通过 $\\angle ACB=\\angle ACD$ 过渡，得到 $\\angle ACB=\\angle ABE$。",
          "at": [
            [
              1,
              "$\\because\\angle ACD=\\angle ABE$（已知）"
            ]
          ]
        },
        {
          "q": "$AB=6$，$AC=4$",
          "m": "代入第（1）问相似得到的比例式，直接求出 $AE$。",
          "at": [
            [
              2,
              "$\\dfrac{6}{AE}=\\dfrac{4}{6}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABC\\sim\\triangle AEB$",
          "m": "找到两对分别相等的角。"
        },
        {
          "goal": true,
          "q": "求 $AE$ 的长",
          "m": "按相似顶点顺序写出比例式，注意不要写反。"
        }
      ],
      "idea": "第（1）问由菱形对角线平分对角得 $\\angle ACB=\\angle ACD$，等量代换得 $\\angle ACB=\\angle ABE$，再配公共角 $\\angle BAC=\\angle EAB$ 证相似。第（2）问直接用相似写比例式求 $AE$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ABC\\sim\\triangle AEB$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 为菱形",
            "$\\therefore\\angle ACB=\\angle ACD$（菱形的每一条对角线平分一组对角）",
            "$\\because\\angle ACD=\\angle ABE$（已知）",
            "$\\therefore\\angle ACB=\\angle ABE$（等量代换）",
            "在 $\\triangle ABC$ 和 $\\triangle AEB$ 中，$\\angle ACB=\\angle ABE$，$\\angle BAC=\\angle EAB$（公共角）",
            "$\\therefore\\triangle ABC\\sim\\triangle AEB$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个三角形共用顶点 $A$ 的公共角 $\\angle BAC$，只需要再把已知的 $\\angle ACD=\\angle ABE$ 转化成 $\\triangle ABC$ 里的角 $\\angle ACB$。"
        },
        {
          "title": "（2）利用相似三角形对应边成比例求 $AE$",
          "work": [
            "$\\because\\triangle ABC\\sim\\triangle AEB$（第（1）问已证）",
            "$\\therefore\\dfrac{AB}{AE}=\\dfrac{AC}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{6}{AE}=\\dfrac{4}{6}$（代入 $AB=6$，$AC=4$）",
            "$4AE=36$（交叉相乘）",
            "$AE=9$（两边都除以 $4$）"
          ],
          "why": "由 $\\triangle ABC\\sim\\triangle AEB$ 知，前两位 $AB$ 对应前两位 $AE$，一三位 $AC$ 对应一三位 $AB$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AE=9$"
      ],
      "pitfalls": [
        "第（1）问误用平行线内错角得出 $\\angle BAC=\\angle ACD=\\angle ABE$，那不是对应角，无法证相似。应该用菱形对角线平分对角得 $\\angle ACB=\\angle ACD$。",
        "第（2）问把对应边配错，列成 $\\dfrac{AE}{AC}=\\dfrac{AC}{AB}$（代入得 $\\dfrac{AE}{4}=\\dfrac{4}{6}$），会错算成 $AE=\\dfrac{8}{3}$。"
      ],
      "summary": "菱形里出现对角线和等角条件，优先用“对角线平分对角”转移等角，再配公共角证母子型相似。"
    },
    "18": {
      "answer": "（1）一次函数表达式为 $y=x-1$，反比例函数表达式为 $y=\\dfrac{2}{x}$；（2）$S_{\\triangle OAB}=\\dfrac{3}{2}$",
      "knowledge": [
        {
          "name": "待定系数法求函数表达式",
          "content": "求反比例函数 $y=\\dfrac{m}{x}$ 只需代入一个已知点；求一次函数 $y=kx+b$ 需要代入两个已知点，解二元一次方程组。"
        },
        {
          "name": "割补法求坐标系中三角形的面积",
          "content": "三角形的三条边都不在坐标轴上时，常找出某条边所在直线与坐标轴的交点，把大三角形分成两个以坐标轴上线段为公共底的三角形来算面积。"
        }
      ],
      "keys": [
        {
          "q": "点 $A(-1, n)$、$B(2, 1)$",
          "m": "点 $B$ 坐标完整，先代入反比例函数求 $m$，再代入点 $A$ 求 $n$，最后用两点求一次函数。",
          "at": [
            [
              1,
              "把 $B(2,1)$ 代入 $y=\\dfrac{m}{x}$"
            ],
            [
              2,
              "把 $A(-1,-2)$ 和 $B(2,1)$ 代入 $y=kx+b$"
            ]
          ]
        },
        {
          "q": "一次函数 $y=kx+b$",
          "m": "求出表达式后，令 $y=0$ 找到直线与 $x$ 轴的交点 $C$，把 $\\triangle OAB$ 分成上下两个三角形。",
          "at": [
            [
              3,
              "设直线 $AB$ 与 $x$ 轴交于点 $C$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求一次函数、反比例函数的表达式",
          "m": "依次算出 $m$、$n$、$k$、$b$ 并写出两个解析式。"
        },
        {
          "goal": true,
          "q": "求 $\\triangle OAB$ 的面积",
          "m": "以 $OC$ 为公共底，分别乘点 $B$、点 $A$ 到 $x$ 轴的距离。"
        }
      ],
      "idea": "第（1）问先用已知点 $B(2,1)$ 定反比例函数，再求点 $A$ 的纵坐标 $n$，最后用 $A$、$B$ 两点定一次函数。第（2）问求直线 $AB$ 与 $x$ 轴交点 $C$，把 $\\triangle OAB$ 拆成 $\\triangle OCB$ 和 $\\triangle OCA$ 求面积之和。",
      "steps": [
        {
          "title": "（1）求反比例函数表达式和点 $A$ 的坐标",
          "work": [
            "$\\because$ 反比例函数 $y=\\dfrac{m}{x}$ 的图象经过点 $B(2,1)$",
            "把 $B(2,1)$ 代入 $y=\\dfrac{m}{x}$，得 $1=\\dfrac{m}{2}$",
            "$m=2$（两边都乘 $2$）",
            "$\\therefore$ 反比例函数的表达式为 $y=\\dfrac{2}{x}$",
            "$\\because$ 点 $A(-1,n)$ 在反比例函数 $y=\\dfrac{2}{x}$ 的图象上",
            "$\\therefore n=\\dfrac{2}{-1}=-2$，即点 $A$ 的坐标为 $(-1,-2)$"
          ],
          "why": "点 $B$ 的两个坐标都知道，先求反比例函数只需要这一个点。"
        },
        {
          "title": "（1）求一次函数表达式",
          "work": [
            "把 $A(-1,-2)$ 和 $B(2,1)$ 代入 $y=kx+b$，得 $-k+b=-2$  ①，$2k+b=1$  ②",
            "②$-$①，得 $3k=3$（消去 $b$）",
            "$k=1$（两边都除以 $3$）",
            "把 $k=1$ 代入①，得 $-1+b=-2$",
            "$b=-2+1=-1$（移项）",
            "$\\therefore$ 一次函数的表达式为 $y=x-1$"
          ],
          "why": "现在点 $A$ 和点 $B$ 的坐标都已知，代入一次函数就能求出 $k$ 和 $b$。"
        },
        {
          "title": "（2）分割求 $\\triangle OAB$ 的面积",
          "work": [
            "设直线 $AB$ 与 $x$ 轴交于点 $C$，令 $y=0$，得 $x-1=0$，解得 $x=1$",
            "$\\therefore C(1,0)$，$OC=1$（图中红色加粗线段）",
            "过点 $A$ 作 $AE\\perp x$ 轴于点 $E$，过点 $B$ 作 $BF\\perp x$ 轴于点 $F$（图中绿色虚线）",
            "$\\because A(-1,-2)$，$B(2,1)$，$\\therefore AE=|-2|=2$，$BF=1$",
            "$S_{\\triangle OCB}=\\dfrac{1}{2}\\times OC\\times BF=\\dfrac{1}{2}\\times 1\\times 1=\\dfrac{1}{2}$（图中橙色区域）",
            "$S_{\\triangle OCA}=\\dfrac{1}{2}\\times OC\\times AE=\\dfrac{1}{2}\\times 1\\times 2=1$（图中蓝色区域）",
            "$\\therefore S_{\\triangle OAB}=S_{\\triangle OCB}+S_{\\triangle OCA}=\\dfrac{1}{2}+1=\\dfrac{3}{2}$"
          ],
          "why": "$\\triangle OAB$ 的三边都是斜线，用 $x$ 轴上的线段 $OC$ 当公共底，两个小三角形的高就是点 $A$、点 $B$ 纵坐标的绝对值。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore S_{\\triangle OAB}=S_{\\triangle OCB}+S_{\\triangle OCA}=\\dfrac{1}{2}+1=\\dfrac{3}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 354\"><polygon points=\"177,177 222,177 267,132\" fill=\"#f59e0b\" fill-opacity=\"0.17\" stroke=\"none\"/><polygon points=\"177,177 222,177 132,267\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"24\" y1=\"177\" x2=\"366\" y2=\"177\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"177\" y1=\"330\" x2=\"177\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,177 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M177,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"28.5,204.27 29.51,204.46 30.52,204.65 31.54,204.84 32.55,205.04 33.56,205.24 34.57,205.44 35.59,205.64 36.6,205.85 37.61,206.06 38.63,206.27 39.64,206.48 40.65,206.7 41.66,206.93 42.67,207.15 43.69,207.38 44.7,207.61 45.71,207.85 46.72,208.09 47.74,208.33 48.75,208.58 49.76,208.83 50.78,209.09 51.79,209.35 52.8,209.61 53.81,209.88 54.83,210.15 55.84,210.43 56.85,210.71 57.86,210.99 58.87,211.29 59.89,211.58 60.9,211.88 61.91,212.19 62.93,212.5 63.94,212.82 64.95,213.14 65.96,213.47 66.97,213.81 67.99,214.15 69,214.5 70.01,214.85 71.03,215.22 72.04,215.59 73.05,215.96 74.06,216.34 75.08,216.74 76.09,217.13 77.1,217.54 78.11,217.96 79.13,218.38 80.14,218.81 81.15,219.25 82.16,219.7 83.17,220.17 84.19,220.64 85.2,221.12 86.21,221.61 87.22,222.11 88.24,222.63 89.25,223.15 90.26,223.69 91.27,224.24 92.29,224.81 93.3,225.39 94.31,225.98 95.33,226.59 96.34,227.21 97.35,227.85 98.36,228.5 99.37,229.17 100.39,229.86 101.4,230.57 102.41,231.3 103.42,232.05 104.44,232.81 105.45,233.6 106.46,234.42 107.47,235.25 108.49,236.11 109.5,237 110.51,237.91 111.52,238.86 112.54,239.83 113.55,240.83 114.56,241.86 115.58,242.93 116.59,244.04 117.6,245.18 118.61,246.36 119.63,247.59 120.64,248.86 121.65,250.17 122.66,251.53 123.67,252.95 124.69,254.42 125.7,255.95 126.71,257.54 127.72,259.19 128.74,260.92 129.75,262.71 130.76,264.59 131.78,266.55 132.79,268.6 133.8,270.75 134.81,273 135.82,275.36 136.84,277.84 137.85,280.45 138.86,283.19 139.88,286.09 140.89,289.15 141.9,292.38 142.91,295.81 143.92,299.45 144.94,303.32 145.95,307.43 146.96,311.83 147.97,316.53 148.99,321.58 150,327\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"204,27 205.31,33.95 206.63,40.29 207.94,46.09 209.25,51.42 210.56,56.33 211.88,60.87 213.19,65.08 214.5,69 215.81,72.65 217.12,76.07 218.44,79.26 219.75,82.26 221.06,85.09 222.38,87.74 223.69,90.25 225,92.63 226.31,94.87 227.63,97 228.94,99.02 230.25,100.94 231.56,102.77 232.88,104.52 234.19,106.18 235.5,107.77 236.81,109.29 238.12,110.74 239.44,112.14 240.75,113.47 242.06,114.75 243.38,115.98 244.69,117.17 246,118.3 247.31,119.4 248.62,120.46 249.94,121.47 251.25,122.45 252.56,123.4 253.87,124.32 255.19,125.2 256.5,126.06 257.81,126.88 259.13,127.68 260.44,128.46 261.75,129.21 263.06,129.94 264.38,130.65 265.69,131.33 267,132 268.31,132.65 269.63,133.28 270.94,133.89 272.25,134.48 273.56,135.06 274.88,135.62 276.19,136.17 277.5,136.7 278.81,137.22 280.13,137.73 281.44,138.22 282.75,138.7 284.06,139.17 285.38,139.63 286.69,140.08 288,140.51 289.31,140.94 290.63,141.36 291.94,141.76 293.25,142.16 294.56,142.55 295.88,142.93 297.19,143.3 298.5,143.67 299.81,144.02 301.13,144.37 302.44,144.71 303.75,145.05 305.06,145.37 306.38,145.7 307.69,146.01 309,146.32 310.31,146.62 311.62,146.92 312.94,147.21 314.25,147.49 315.56,147.77 316.88,148.05 318.19,148.31 319.5,148.58 320.81,148.84 322.13,149.09 323.44,149.34 324.75,149.59 326.06,149.83 327.38,150.07 328.69,150.3 330,150.53 331.31,150.75 332.62,150.98 333.94,151.19 335.25,151.41 336.56,151.62 337.88,151.83 339.19,152.03 340.5,152.23 341.81,152.43 343.13,152.62 344.44,152.81 345.75,153 347.06,153.19 348.38,153.37 349.69,153.55 351,153.72 352.31,153.9 353.62,154.07 354.94,154.24 356.25,154.41 357.56,154.57 358.88,154.73 360.19,154.89 361.5,155.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"78\" y1=\"321\" x2=\"357\" y2=\"42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"177\" y1=\"177\" x2=\"132\" y2=\"267\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"177\" y1=\"177\" x2=\"267\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"177\" y1=\"177\" x2=\"222\" y2=\"177\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132\" y1=\"267\" x2=\"132\" y2=\"177\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"267\" y1=\"132\" x2=\"267\" y2=\"177\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"185\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"161\" y=\"171\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><polyline points=\"140,177 140,185 132,185\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"259,177 259,169 267,169\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"132\" cy=\"267\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"60\" y=\"283\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">A(-1, -2)</text><circle cx=\"267\" cy=\"132\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"276\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">B(2, 1)</text><circle cx=\"222\" cy=\"177\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"234\" y=\"196\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">C(1, 0)</text><circle cx=\"132\" cy=\"177\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"122\" y=\"169\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">E</text><circle cx=\"267\" cy=\"177\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"274\" y=\"170\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">F</text></svg>",
          "caption": "以 $OC$ 为公共底，把 $\\triangle OAB$ 分成 $\\triangle OCB$ 和 $\\triangle OCA$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "公共底 $OC=1$，点 $C(1,0)$ 为直线与 $x$ 轴的交点"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "高 $AE=2$ 与 $BF=1$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle OCB$，面积为 $\\dfrac{1}{2}$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle OCA$，面积为 $1$"
            }
          ]
        }
      ],
      "check": "换用直线与 $y$ 轴的交点 $D(0,-1)$ 验算：$OD=1$，$S_{\\triangle OAB}=S_{\\triangle ODA}+S_{\\triangle ODB}=\\dfrac{1}{2}\\times 1\\times|-1|+\\dfrac{1}{2}\\times 1\\times 2=\\dfrac{1}{2}+1=\\dfrac{3}{2}$，结果一致。",
      "pitfalls": [
        "求 $\\triangle OCA$ 的面积时忘记给点 $A$ 的纵坐标 $-2$ 加绝对值，算成 $\\dfrac{1}{2}-1=-\\dfrac{1}{2}$。线段长度和面积一定是正数。"
      ],
      "summary": "一次函数与反比例函数交点面积题：先求交点与解析式，再求直线与一条坐标轴的交点，把三角形一分为二求面积和。"
    },
    "19": {
      "answer": "（1）$\\triangle BPQ$ 是等边三角形；（2）$t=\\dfrac{6}{5}$（或 $1.2$）",
      "knowledge": [
        {
          "name": "等边三角形的判定",
          "content": "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形；三个角都是 $60^\\circ$ 的三角形是等边三角形。判断三角形是等边三角形时用。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "已知两个三角形已有一对对应角相等（如都是 $90^\\circ$），要使按给定顶点顺序的两个三角形相似，只需让夹这对等角的两边对应成比例。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $6\\text{cm}$ 的等边三角形",
          "m": "$AB=BC=AC=6\\text{cm}$，$\\angle A=\\angle B=\\angle C=60^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是边长为 $6\\text{cm}$ 的等边三角形"
            ]
          ]
        },
        {
          "q": "点 $P$ 运动的速度是 $1\\text{cm/s}$，点 $Q$ 运动的速度是 $2\\text{cm/s}$",
          "m": "运动 $t\\text{s}$ 时，$AP=t$，$BP=6-t$，$BQ=2t$，$CQ=6-2t$。",
          "at": [
            [
              1,
              "当 $t=2$ 时，$AP=1\\times 2=2\\text{cm}$"
            ],
            [
              2,
              "运动时间为 $t\\text{s}$ 时，$AP=t$，$BQ=2t$"
            ]
          ]
        },
        {
          "q": "当点 $Q$ 到达点 $C$ 时，$P, Q$ 两点都停止运动",
          "m": "易漏条件：点 $Q$ 走完 $6\\text{cm}$ 需 $3\\text{s}$，形成三角形时 $0<t<3$，解出 $t$ 后要检验。",
          "at": [
            [
              4,
              "检验 $0<\\dfrac{6}{5}<3$"
            ]
          ]
        },
        {
          "q": "$QR\\parallel BA$",
          "m": "推出 $\\triangle CQR$ 是等边三角形（$QR=CR=6-2t$），还能得内错角 $\\angle PRQ=\\angle APR$。",
          "at": [
            [
              2,
              "$\\because QR\\parallel BA$"
            ],
            [
              4,
              "$\\because QR\\parallel BA$，$\\therefore\\angle PRQ=\\angle APR=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\triangle APR\\sim\\triangle PRQ$",
          "m": "相似符号固定了顶点顺序：$A\\leftrightarrow P$，$P\\leftrightarrow R$，$R\\leftrightarrow Q$，所以需 $\\dfrac{AP}{PR}=\\dfrac{PR}{RQ}$。",
          "at": [
            [
              4,
              "要使 $\\triangle APR\\sim\\triangle PRQ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "判断 $\\triangle BPQ$ 的形状",
          "m": "先算 $BP$ 和 $BQ$，再结合 $\\angle B=60^\\circ$ 判定。"
        },
        {
          "goal": true,
          "q": "当 $t$ 为何值时",
          "m": "列关于 $t$ 的方程求解并检验范围。"
        }
      ],
      "idea": "第（1）问代入 $t=2$ 算出 $BP=BQ=4\\text{cm}$，配 $\\angle B=60^\\circ$ 得等边三角形。第（2）问先由 $QR\\parallel BA$ 推出 $AR=2t=2AP$，取 $AR$ 中点 $M$ 证明 $\\angle APR=90^\\circ$ 并算出 $PR=\\sqrt{3}t$，再由内错角得 $\\angle PRQ=90^\\circ$，最后按对应直角边成比例解 $t$。",
      "steps": [
        {
          "title": "（1）计算边长，判断 $\\triangle BPQ$ 的形状",
          "work": [
            "$\\because\\triangle ABC$ 是边长为 $6\\text{cm}$ 的等边三角形",
            "$\\therefore AB=BC=AC=6\\text{cm}$，$\\angle A=\\angle B=\\angle C=60^\\circ$",
            "当 $t=2$ 时，$AP=1\\times 2=2\\text{cm}$，$BQ=2\\times 2=4\\text{cm}$",
            "$\\therefore BP=AB-AP=6-2=4\\text{cm}$",
            "$\\therefore BP=BQ$",
            "$\\because BP=BQ$ 且 $\\angle B=60^\\circ$",
            "$\\therefore\\triangle BPQ$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）"
          ],
          "why": "已知 $\\angle B=60^\\circ$，算完 $BP$ 和 $BQ$ 发现正好相等，就能直接判定是等边三角形。"
        },
        {
          "title": "（2）用 $t$ 表示 $AP$、$RQ$、$AR$",
          "work": [
            "运动时间为 $t\\text{s}$ 时，$AP=t$，$BQ=2t$，点 $Q$ 到达点 $C$ 需 $6\\div 2=3\\text{s}$，形成三角形时 $0<t<3$",
            "$\\therefore CQ=BC-BQ=6-2t$",
            "$\\because QR\\parallel BA$",
            "$\\therefore\\angle CQR=\\angle B=60^\\circ$，$\\angle CRQ=\\angle A=60^\\circ$（两直线平行，同位角相等）",
            "又 $\\angle C=60^\\circ$，$\\therefore\\triangle CQR$ 是等边三角形（三个角都是 $60^\\circ$ 的三角形是等边三角形）",
            "$\\therefore RQ=CR=CQ=6-2t$",
            "$\\therefore AR=AC-CR=6-(6-2t)=2t$"
          ],
          "why": "动点问题先把涉及的所有线段都用同一个字母 $t$ 表示出来，就能发现 $AR=2t$ 正好是 $AP=t$ 的 $2$ 倍。"
        },
        {
          "title": "（2）取 $AR$ 的中点 $M$，证明 $\\angle APR=90^\\circ$ 并求 $PR$",
          "work": [
            "取 $AR$ 的中点 $M$，连接 $PM$（图中红色虚线）",
            "$\\because AR=2t$，$\\therefore AM=MR=t=AP$",
            "$\\because AP=AM$ 且 $\\angle A=60^\\circ$，$\\therefore\\triangle APM$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore PM=AM=t$，$\\angle APM=\\angle AMP=60^\\circ$",
            "$\\because PM=MR=t$，$\\therefore\\angle MPR=\\angle MRP$（等边对等角）",
            "$\\because\\angle AMP=\\angle MPR+\\angle MRP$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\therefore 2\\angle MPR=60^\\circ$，$\\angle MPR=30^\\circ$",
            "$\\therefore\\angle APR=\\angle APM+\\angle MPR=60^\\circ+30^\\circ=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle APR$（图中橙色区域）中，$PR=\\sqrt{AR^2-AP^2}=\\sqrt{(2t)^2-t^2}=\\sqrt{3}t$（勾股定理）"
          ],
          "why": "看到 $AR=2AP$ 和 $\\angle A=60^\\circ$，取 $AR$ 的中点 $M$ 能拆出一个等边三角形和一个等腰三角形，从而严密证出直角并求出 $PR$。"
        },
        {
          "title": "（2）利用相似列方程求 $t$",
          "work": [
            "$\\because QR\\parallel BA$，$\\therefore\\angle PRQ=\\angle APR=90^\\circ$（两直线平行，内错角相等）",
            "要使 $\\triangle APR\\sim\\triangle PRQ$（图中橙色区域与蓝色区域），已有对应直角 $\\angle APR=\\angle PRQ=90^\\circ$",
            "按顶点对应顺序 $A\\leftrightarrow P$，$P\\leftrightarrow R$，$R\\leftrightarrow Q$，夹直角的两组对应边须满足 $\\dfrac{AP}{PR}=\\dfrac{PR}{RQ}$",
            "代入 $AP=t$，$PR=\\sqrt{3}t$，$RQ=6-2t$，得 $\\dfrac{t}{\\sqrt{3}t}=\\dfrac{\\sqrt{3}t}{6-2t}$",
            "$(\\sqrt{3}t)^2=t(6-2t)$（交叉相乘）",
            "$3t^2=6t-2t^2$",
            "$5t^2=6t$（移项、合并同类项）",
            "$\\because t>0$，两边都除以 $t$，得 $5t=6$",
            "$t=\\dfrac{6}{5}$（两边都除以 $5$）",
            "检验 $0<\\dfrac{6}{5}<3$，满足运动时间范围，故当 $t=\\dfrac{6}{5}$ 时，$\\triangle APR\\sim\\triangle PRQ$"
          ],
          "why": "两个直角三角形相似且对应顶点顺序已由符号“$\\sim$”固定，只要让对应直角边成比例，方程就列出来了。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "故当 $t=\\dfrac{6}{5}$ 时，$\\triangle APR\\sim\\triangle PRQ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 353.03\"><polygon points=\"56.35,292.05 84.08,244.02 167.27,292.05\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"84.08,244.02 167.27,292.05 250.46,147.97\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"56.35,292.05 195,51.91 333.65,292.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.08\" y1=\"244.02\" x2=\"250.46\" y2=\"147.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.08\" y1=\"244.02\" x2=\"167.27\" y2=\"292.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"250.46\" y1=\"147.97\" x2=\"167.27\" y2=\"292.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.08\" y1=\"244.02\" x2=\"111.81\" y2=\"292.05\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.89\" y1=\"265.54\" x2=\"74.55\" y2=\"270.54\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"84.08\" y1=\"287.05\" x2=\"84.08\" y2=\"297.05\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"102.28\" y1=\"265.54\" x2=\"93.62\" y2=\"270.54\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"139.54\" y1=\"287.05\" x2=\"139.54\" y2=\"297.05\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"79.58,251.82 87.38,256.32 91.88,248.52\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"159.48,287.55 163.98,279.76 171.77,284.26\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"56.35\" cy=\"292.05\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"43.35\" y=\"306.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"195\" cy=\"51.91\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"195\" y=\"42.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"333.65\" cy=\"292.05\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"346.65\" y=\"306.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"84.08\" cy=\"244.02\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"69.08\" y=\"242.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">P</text><circle cx=\"250.46\" cy=\"147.97\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"262.46\" y=\"145.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"167.27\" cy=\"292.05\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"167.27\" y=\"313.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">R</text><circle cx=\"111.81\" cy=\"292.05\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"111.81\" y=\"313.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">M</text></svg>",
          "caption": "第（2）问：取 $AR$ 中点 $M$ 证得 $\\angle APR=\\angle PRQ=90^\\circ$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $PM$，红色短刻度表示 $AP=AM=PM=MR=t$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle APR$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle PRQ$，与 $\\triangle APR$ 相似"
            }
          ]
        }
      ],
      "check": "把 $t=\\dfrac{6}{5}$ 代回三边：$AP=\\dfrac{6}{5}$，$PR=\\dfrac{6\\sqrt{3}}{5}$，$RQ=6-\\dfrac{12}{5}=\\dfrac{18}{5}$。算比值 $\\dfrac{AP}{PR}=\\dfrac{1}{\\sqrt{3}}$，$\\dfrac{PR}{RQ}=\\dfrac{6\\sqrt{3}}{18}=\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{\\sqrt{3}}$，两比相等且夹角都是 $90^\\circ$，正确。",
      "pitfalls": [
        "没注意题干用了“$\\sim$”符号已经固定对应顶点顺序，多算出了 $\\dfrac{AP}{RQ}=\\dfrac{PR}{PR}$ 即 $t=2$（$t=2$ 时是 $\\triangle APR\\sim\\triangle QRP$，对应顺序不符）。",
        "没有证明 $\\angle APR=90^\\circ$ 就直接写 $PR=\\sqrt{3}t$，在解答题里会扣步骤分。"
      ],
      "summary": "等边三角形里的动点相似题：用 $t$ 表示各边长，遇到 $60^\\circ$ 角且邻边是 $2$ 倍关系时，取长边中点证直角，再按对应顶点顺序写比例式。"
    },
    "20": {
      "answer": "（1）$h=\\dfrac{20}{\\rho}\\ (\\rho>0)$；（2）$\\rho=0.8\\text{g/cm}^3$",
      "knowledge": [
        {
          "name": "反比例函数的实际应用",
          "content": "若量 $h$ 是量 $\\rho$ 的反比例函数，则设 $h=\\dfrac{k}{\\rho}\\ (k\\ne 0)$，代入一组已知数据求出 $k$，并按实际意义注明自变量大于 $0$。再代入新的数值就能求另一个量。"
        }
      ],
      "keys": [
        {
          "q": "反比例函数",
          "m": "设 $h=\\dfrac{k}{\\rho}\\ (k\\ne 0)$，注意液体密度 $\\rho>0$。",
          "at": [
            [
              1,
              "设 $h=\\dfrac{k}{\\rho}\\ (k\\ne 0)$"
            ]
          ]
        },
        {
          "q": "密度为 $1\\text{g/cm}^3$ 的水中时，$h=20\\text{cm}$",
          "m": "把 $\\rho=1$、$h=20$ 代入，求出常数 $k$。",
          "at": [
            [
              1,
              "把 $\\rho=1$，$h=20$ 代入"
            ]
          ]
        },
        {
          "q": "$h=25\\text{cm}$",
          "m": "把 $h=25$ 代入第（1）问求出的函数解析式，解出 $\\rho$。",
          "at": [
            [
              2,
              "把 $h=25$ 代入 $h=\\dfrac{20}{\\rho}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $h$ 关于 $\\rho$ 的函数解析式",
          "m": "写出解析式，并注明自变量范围 $\\rho>0$。"
        },
        {
          "goal": true,
          "q": "求该液体的密度 $\\rho$",
          "m": "算出 $\\rho$ 的值，写上单位 $\\text{g/cm}^3$。"
        }
      ],
      "idea": "先设反比例函数关系式，代入水的数据求系数 $k$；再把 $h=25$ 代入解析式求 $\\rho$。",
      "steps": [
        {
          "title": "（1）待定系数法求解析式",
          "work": [
            "设 $h=\\dfrac{k}{\\rho}\\ (k\\ne 0)$",
            "把 $\\rho=1$，$h=20$ 代入，得 $20=\\dfrac{k}{1}$",
            "$k=20$",
            "$\\because$ 液体的密度是正数，$\\therefore \\rho>0$",
            "$\\therefore h$ 关于 $\\rho$ 的函数解析式为 $h=\\dfrac{20}{\\rho}\\ (\\rho>0)$"
          ],
          "why": "题目直接说明 $h$ 是 $\\rho$ 的反比例函数，一组数据就足够确定系数 $k$。"
        },
        {
          "title": "（2）代入 $h=25$ 求 $\\rho$",
          "work": [
            "把 $h=25$ 代入 $h=\\dfrac{20}{\\rho}$，得 $25=\\dfrac{20}{\\rho}$",
            "$25\\rho=20$（两边都乘 $\\rho$）",
            "$\\rho=\\dfrac{20}{25}=0.8$（两边都除以 $25$）",
            "答：该液体的密度 $\\rho$ 为 $0.8\\text{g/cm}^3$"
          ],
          "why": "求得的 $h$ 与 $\\rho$ 关系对不同液体都成立，直接代入即可。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "答：该液体的密度 $\\rho$ 为 $0.8\\text{g/cm}^3$"
      ],
      "check": "把 $\\rho=0.8$ 代入 $h=\\dfrac{20}{0.8}=25\\text{cm}$，与题干条件一致；且液体密度变小，密度计浸入更深，符合物理常识。",
      "pitfalls": [
        "第（1）问忘记写自变量取值范围 $\\rho>0$，在解答题中容易扣分。",
        "第（2）问代入 $h=25$ 后解方程算反，错算成 $\\rho=\\dfrac{25}{20}=1.25\\text{g/cm}^3$，忘记用 $20$ 除以 $25$。"
      ],
      "summary": "实际问题中的反比例函数：设式、代入求 $k$、补写自变量大于 $0$，再按问代值求解并写答句。"
    },
    "21": {
      "answer": "（1）$\\dfrac{576}{25}$（或 $23.04$）；（2）$AP:CP=2$（即 $2:1$）；（3）$BE=\\dfrac{18}{5}$ 或 $BE=\\dfrac{108}{37}$",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于相似比。在三角形内部作内接正方形时，常由顶边平行底边证相似，再用高的比列方程求正方形边长。"
        },
        {
          "name": "平行线构成的“8”字型相似",
          "content": "两条平行线被两条相交线段所截，交点两侧的两个三角形相似（内错角相等）。已知平行四边形一组对边上的线段求对角线被分成的比时用。"
        },
        {
          "name": "直角三角形相似的分类讨论",
          "content": "两个直角三角形相似但未用“$\\sim$”固定顶点顺序时，直角一定对应直角，其余两条直角边有两种对应方式，必须分两种情况讨论并检验范围。"
        }
      ],
      "keys": [
        {
          "q": "面积为 $96$，$AB=10$，$BC=12$，$\\angle B$ 为锐角",
          "m": "作高 $AM\\perp BC$，能依次求出高 $AM=8$、$BM=6$、$MC=6$。",
          "at": [
            [
              1,
              "$\\because S_{\\square ABCD}=BC\\cdot AM=96$"
            ],
            [
              1,
              "$\\therefore BM=\\sqrt{AB^2-AM^2}=\\sqrt{10^2-8^2}=6$"
            ]
          ]
        },
        {
          "q": "正方形 $EFGH$",
          "m": "四条边相等、四个角都是 $90^\\circ$，且 $FG\\parallel BC$，$GH\\perp BC$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $EFGH$ 是正方形"
            ],
            [
              3,
              "$\\therefore FD=FG=EF=8$"
            ]
          ]
        },
        {
          "q": "点 $G$ 在对角线 $AC$ 上",
          "m": "正方形的上边 $FG$ 两端在 $AB$、$AC$ 上且平行于 $BC$，得到 $\\triangle AFG\\sim\\triangle ABC$。",
          "at": [
            [
              2,
              "$\\therefore\\triangle AFG\\sim\\triangle ABC$"
            ]
          ]
        },
        {
          "q": "点 $G$ 与点 $D$ 重合",
          "m": "此时点 $F$ 落在边 $AD$ 上，正方形边长等于高 $8$，可以算出 $AF$ 和 $EC$。",
          "at": [
            [
              3,
              "当点 $G$ 与点 $D$ 重合时"
            ]
          ]
        },
        {
          "q": "点 $F$ 在边 $AB$ 上，且 $\\triangle GCH$ 与 $\\triangle BEF$ 相似",
          "m": "易漏点：点 $F$ 在边 $AB$ 上决定 $0<BE\\le 6$；没固定对应顶点顺序，且点 $H$ 可在 $BC$ 上或延长线上，必须分类讨论并检验。",
          "at": [
            [
              4,
              "设 $BE=3t$（$t>0$），由点 $F$ 在边 $AB$ 上知 $0<BE\\le BM=6$"
            ],
            [
              5,
              "分两种对应方式"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $BE$ 的长",
          "m": "算出所有情况的 $t$，舍去超出 $0<t\\le 2$ 的解。"
        }
      ],
      "idea": "先过点 $A$ 作高 $AM\\perp BC$ 算出 $AM=8$、$BM=MC=6$。第（1）问用 $\\triangle AFG\\sim\\triangle ABC$ 的高之比求正方形边长；第（2）问明确点 $F$ 在 $AD$ 上，由 $\\triangle AFP\\sim\\triangle CEP$ 求比值；第（3）问设 $BE=3t$，把所有边用 $t$ 表示后对两个直角三角形相似的对应方式和点 $H$ 位置分类讨论并检验。",
      "steps": [
        {
          "title": "先求平行四边形 $BC$ 边上的高 $AM$ 与 $BM$",
          "work": [
            "过点 $A$ 作 $AM\\perp BC$ 于点 $M$（第一幅图中红色虚线）",
            "$\\because S_{\\square ABCD}=BC\\cdot AM=96$，$BC=12$",
            "$\\therefore AM=\\dfrac{96}{12}=8$",
            "$\\because\\angle B$ 为锐角，$\\therefore$ 垂足 $M$ 在线段 $BC$ 上",
            "在 $\\mathrm{Rt}\\triangle ABM$ 中，$AB=10$，$AM=8$，$\\therefore BM=\\sqrt{AB^2-AM^2}=\\sqrt{10^2-8^2}=6$（勾股定理）",
            "$\\therefore MC=BC-BM=12-6=6$"
          ],
          "why": "题目给了面积和底边 $BC$，先作出高 $AM$，三问后面都要用到 $AM=8$ 和 $BM=6$。"
        },
        {
          "title": "（1）求正方形 $EFGH$ 的面积",
          "work": [
            "设正方形 $EFGH$ 的边长为 $s$（$s>0$），$AM$ 交 $FG$ 于点 $K$",
            "$\\because$ 四边形 $EFGH$ 是正方形，$\\therefore FG=EF=s$，$FG\\parallel BC$，$EF\\perp BC$",
            "$\\because AM\\perp BC$，$FG\\parallel BC$，$\\therefore AK\\perp FG$，$KM=EF=s$（平行线间的距离处处相等），$AK=AM-KM=8-s$",
            "$\\because FG\\parallel BC$，$\\therefore\\angle AFG=\\angle B$，$\\angle AGF=\\angle ACB$（两直线平行，同位角相等）",
            "$\\therefore\\triangle AFG\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{FG}{BC}=\\dfrac{AK}{AM}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{s}{12}=\\dfrac{8-s}{8}$（代入 $BC=12$，$AK=8-s$，$AM=8$）",
            "$8s=12(8-s)$（交叉相乘）",
            "$8s=96-12s$（去括号）",
            "$20s=96$（移项、合并同类项）",
            "$s=\\dfrac{96}{20}=\\dfrac{24}{5}$（两边都除以 $20$）",
            "$\\therefore S_{\\text{正方形}EFGH}=s^2=\\left(\\dfrac{24}{5}\\right)^2=\\dfrac{576}{25}$（或 $23.04$）"
          ],
          "why": "点 $G$ 在 $AC$ 上、点 $F$ 在 $AB$ 上、$FG\\parallel BC$，这是典型的三角形内接正方形模型，用对应高的比列方程一步就出边长。"
        },
        {
          "title": "（2）当点 $G$ 与点 $D$ 重合时，求 $AP:CP$",
          "work": [
            "当点 $G$ 与点 $D$ 重合时（见第二幅图，蓝色边构成正方形 $EFDH$，其中蓝色虚线为新添的边），$\\because FG\\parallel BC$ 且 $AD\\parallel BC$，$\\therefore$ 点 $F$ 在边 $AD$ 上",
            "$\\because EF\\perp BC$ 且 $AD\\parallel BC$，$\\therefore EF=AM=8$",
            "$\\because$ 四边形 $EFGH$ 是正方形，$G$ 与 $D$ 重合，$\\therefore FD=FG=EF=8$",
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore AD=BC=12$（平行四边形的对边相等）",
            "$\\therefore AF=AD-FD=12-8=4$",
            "$\\because AM\\perp BC$，$EF\\perp BC$，$AF\\parallel ME$，$\\therefore$ 四边形 $AMFE$ 是矩形，$ME=AF=4$（矩形的对边相等）",
            "$\\therefore EC=MC-ME=6-4=2$（第 1 步已求得 $MC=6$）",
            "$\\because AF\\parallel EC$，$\\therefore\\angle FAP=\\angle ECP$，$\\angle AFP=\\angle CEP$（两直线平行，内错角相等）",
            "$\\therefore\\triangle AFP\\sim\\triangle CEP$（两角分别相等的两个三角形相似，图中橙色与绿色区域）",
            "$\\therefore\\dfrac{AP}{CP}=\\dfrac{AF}{EC}=\\dfrac{4}{2}=2$（相似三角形的对应边成比例）"
          ],
          "why": "点 $G$ 与 $D$ 重合后点 $F$ 已经移到边 $AD$ 上，不再在边 $AB$ 上；画出新图后，一眼看到 $AF\\parallel EC$ 构成的“8”字型相似。"
        },
        {
          "title": "（3）用参数 $t$ 表示 $\\triangle BEF$ 和 $\\triangle GCH$ 的直角边",
          "work": [
            "$\\because EF\\perp BC$，$AM\\perp BC$，$\\therefore\\angle BEF=\\angle BMA=90^\\circ$，又 $\\angle B=\\angle B$（公共角）",
            "$\\therefore\\triangle BEF\\sim\\triangle BMA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BE}{EF}=\\dfrac{BM}{AM}=\\dfrac{6}{8}=\\dfrac{3}{4}$（相似三角形的对应边成比例）",
            "设 $BE=3t$（$t>0$），由点 $F$ 在边 $AB$ 上知 $0<BE\\le BM=6$，故 $0<t\\le 2$",
            "则 $EF=4t$，由正方形性质得 $EH=GH=EF=4t$，$\\angle GHE=90^\\circ$",
            "$\\therefore BH=BE+EH=3t+4t=7t$",
            "点 $H$ 在线段 $BC$ 上时（$7t<12$），$CH=12-7t$；点 $H$ 在 $BC$ 的延长线上时（$7t>12$），$CH=7t-12$（$7t=12$ 时点 $H$ 与点 $C$ 重合，构不成三角形，舍去）",
            "综合两种位置，均有 $CH=|12-7t|$，且 $\\angle GHC=\\angle BEF=90^\\circ$"
          ],
          "why": "把 $BE$ 设为 $3t$、$EF$ 设为 $4t$ 可以避免分数运算；同时必须检查点 $H$ 有没有可能越过点 $C$。"
        },
        {
          "title": "（3）分两种相似对应方式列方程求 $BE$",
          "work": [
            "$\\triangle GCH$ 和 $\\triangle BEF$ 都是直角三角形，分两种对应方式：",
            "① 当 $\\triangle GCH\\sim\\triangle FBE$ 时，$\\dfrac{CH}{BE}=\\dfrac{GH}{FE}$（相似三角形的对应边成比例）",
            "代入 $GH=FE=4t$，得 $CH=BE$，即 $|12-7t|=3t$",
            "若 $12-7t=3t$，得 $10t=12$，$t=\\dfrac{6}{5}$；检验 $0<\\dfrac{6}{5}\\le 2$，成立，此时 $BE=3t=\\dfrac{18}{5}$",
            "若 $7t-12=3t$，得 $4t=12$，$t=3$；因 $3>2$（点 $F$ 超出边 $AB$），舍去",
            "② 当 $\\triangle GCH\\sim\\triangle BFE$ 时，$\\dfrac{CH}{FE}=\\dfrac{GH}{BE}$（相似三角形的对应边成比例）",
            "代入 $GH=FE=4t$，$BE=3t$，得 $\\dfrac{|12-7t|}{4t}=\\dfrac{4t}{3t}=\\dfrac{4}{3}$",
            "$3|12-7t|=16t$（交叉相乘）",
            "若 $3(12-7t)=16t$，得 $36-21t=16t$，$37t=36$，$t=\\dfrac{36}{37}$；检验 $0<\\dfrac{36}{37}\\le 2$，成立，此时 $BE=3t=\\dfrac{108}{37}$",
            "若 $3(7t-12)=16t$，得 $21t-36=16t$，$5t=36$，$t=\\dfrac{36}{5}$；因 $\\dfrac{36}{5}>2$，舍去",
            "综上，$BE=\\dfrac{18}{5}$ 或 $BE=\\dfrac{108}{37}$"
          ],
          "why": "题目用汉字写“相似”而没用“$\\sim$”，两个直角三角形的直角边对应关系有两种可能，必须都算完并用 $0<t\\le 2$ 逐个筛选。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "综上，$BE=\\dfrac{18}{5}$ 或 $BE=\\dfrac{108}{37}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 245.76\"><polygon points=\"110.04,196.24 110.04,108.2 198.08,108.2 198.08,196.24\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"44.01,196.24 110.04,196.24 110.04,108.2\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"154.06,49.51 44.01,196.24 264.11,196.24 374.16,49.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.06\" y1=\"49.51\" x2=\"264.11\" y2=\"196.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"110.04,196.24 110.04,108.2 198.08,108.2 198.08,196.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.06\" y1=\"49.51\" x2=\"154.06\" y2=\"196.24\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"154.06,188.24 162.06,188.24 162.06,196.24\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"154.06,100.2 162.06,100.2 162.06,108.2\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"110.04,188.24 118.04,188.24 118.04,196.24\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"154.06\" cy=\"49.51\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"150.06\" y=\"40.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"44.01\" cy=\"196.24\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"32.01\" y=\"210.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"264.11\" cy=\"196.24\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"275.11\" y=\"210.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"374.16\" cy=\"49.51\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"384.16\" y=\"43.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"110.04\" cy=\"196.24\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"110.04\" y=\"214.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><circle cx=\"110.04\" cy=\"108.2\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"97.04\" y=\"105.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><circle cx=\"198.08\" cy=\"108.2\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"208.08\" y=\"104.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"198.08\" cy=\"196.24\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"198.08\" y=\"214.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><circle cx=\"154.06\" cy=\"196.24\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"154.06\" y=\"214.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">M</text><circle cx=\"154.06\" cy=\"108.2\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"164\" y=\"101\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">K</text></svg>",
          "caption": "第（1）问：过点 $A$ 作高 $AM\\perp BC$，利用 $\\triangle AFG\\sim\\triangle ABC$ 求边长",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "平行四边形的高 $AM=8$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "正方形 $EFGH$，边长为 $\\dfrac{24}{5}$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle BEF$，与 $\\mathrm{Rt}\\triangle BMA$ 相似"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 244.65\"><polygon points=\"152.15,50.92 224.46,50.92 224.46,147.33\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"260.62,195.54 224.46,195.54 224.46,147.33\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"152.15,50.92 43.69,195.54 260.62,195.54 369.08,50.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"152.15\" y1=\"50.92\" x2=\"260.62\" y2=\"195.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.46\" y1=\"195.54\" x2=\"224.46\" y2=\"50.92\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.08\" y1=\"50.92\" x2=\"369.08\" y2=\"195.54\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.46\" y1=\"195.54\" x2=\"369.08\" y2=\"195.54\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.46\" y1=\"50.92\" x2=\"369.08\" y2=\"50.92\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"152.15\" y1=\"50.92\" x2=\"152.15\" y2=\"195.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"152.15,187.54 160.15,187.54 160.15,195.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"224.46,187.54 232.46,187.54 232.46,195.54\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"152.15\" cy=\"50.92\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"148.15\" y=\"41.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"43.69\" cy=\"195.54\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"31.69\" y=\"209.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"260.62\" cy=\"195.54\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"264.62\" y=\"213.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"369.08\" cy=\"50.92\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"387.08\" y=\"42.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">D(G)</text><circle cx=\"224.46\" cy=\"50.92\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"224.46\" y=\"41.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">F</text><circle cx=\"224.46\" cy=\"195.54\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"221.46\" y=\"213.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">E</text><circle cx=\"369.08\" cy=\"195.54\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"373.08\" y=\"213.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">H</text><circle cx=\"152.15\" cy=\"195.54\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"152.15\" y=\"213.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">M</text><circle cx=\"224.46\" cy=\"147.33\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"211.46\" y=\"151.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">P</text></svg>",
          "caption": "第（2）问：点 $G$ 与点 $D$ 重合时，点 $F$ 在边 $AD$ 上，$\\triangle AFP\\sim\\triangle CEP$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "平行四边形的高 $AM=8$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "点 $G$ 与点 $D$ 重合时的正方形 $EFDH$，边长为 $8$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle AFP$（$AF=4$）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle CEP$（$EC=2$），与 $\\triangle AFP$ 相似"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问仍看着第（1）问的图以为点 $F$ 在边 $AB$ 上，找不到点 $G$ 与点 $D$ 重合的位置。",
        "第（3）问只算一种相似对应，漏掉 $BE=\\dfrac{108}{37}$；或算出 $t=3$ 没有检验 $BE\\le 6$ 而错误保留 $BE=9$。"
      ],
      "summary": "平行四边形内动正方形综合题：先作高算出基本直角三角形边长；几何位置变化时重画草图；未固定对应顺序的相似必须分类讨论并检验动点范围。"
    },
    "22": {
      "answer": "理解应用：$1$，$1$，$(1,1)$；灵活应用：图象见图解，当 $-2\\le x<2$ 时，$y\\ge -1$；实际应用：当 $x=12$ 时，是他第二次复习的“最佳时机点”",
      "knowledge": [
        {
          "name": "反比例函数图象的平移规律",
          "content": "函数 $y=\\dfrac{k}{x-m}+n\\ (k\\ne 0)$ 的图象是由 $y=\\dfrac{k}{x}$ 的图象左右平移 $|m|$ 个单位（$m>0$ 向右，$m<0$ 向左）、再上下平移 $|n|$ 个单位（$n>0$ 向上，$n<0$ 向下）得到的，其对称中心为 $(m,n)$。"
        },
        {
          "name": "借助平移后的函数图象解不等式",
          "content": "求 $y\\ge c$ 时，画出水平直线 $y=c$ 并求出交点，观察图象在直线 $y=c$ 上方及交点处对应的 $x$ 范围，特别注意分母不为 $0$ 的断开位置。"
        }
      ],
      "keys": [
        {
          "q": "向右平移 $m$ 个单位，再向上平移 $n$ 个单位得到，其对称中心坐标为 $(m, n)$",
          "m": "照此规律对照式子里的 $m$ 和 $n$：括号内减向右、加向左；末尾加向上、减向下。",
          "at": [
            [
              1,
              "对照 $y=\\dfrac{k}{x-m}+n$"
            ],
            [
              2,
              "函数 $y=\\dfrac{-4}{x-2}-2$ 可写成 $y=\\dfrac{-4}{x-2}+(-2)$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{3}{x-1}+1$",
          "m": "直接读出 $m=1$，$n=1$。",
          "at": [
            [
              1,
              "在 $y=\\dfrac{3}{x-1}+1$ 中"
            ]
          ]
        },
        {
          "q": "$y=\\frac{-4}{x-2}-2$",
          "m": "由 $y=\\dfrac{-4}{x}$ 向右平移 $2$ 个单位、向下平移 $2$ 个单位得到，对称中心是 $(2,-2)$。",
          "at": [
            [
              2,
              "向右平移 $2$ 个单位，再向下平移 $2$ 个单位"
            ]
          ]
        },
        {
          "q": "$y\\ge -1$",
          "m": "画出水平线 $y=-1$，求交点横坐标 $-2$，注意 $x\\ne 2$ 且右支全在 $y=-2$ 下方。",
          "at": [
            [
              3,
              "令 $y=-1$"
            ]
          ]
        },
        {
          "q": "记忆存留量为 $\\frac{1}{2}$ 时是复习的“最佳时机点”",
          "m": "分别令 $y_1=\\dfrac{1}{2}$ 和 $y_2=\\dfrac{1}{2}$ 求出第一次和第二次复习的时间。",
          "at": [
            [
              4,
              "令 $y_1=\\dfrac{1}{2}$"
            ],
            [
              5,
              "令 $y_2=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "复习后的记忆存留量是复习前的 $2$ 倍",
          "m": "第一次复习前为 $\\dfrac{1}{2}$，复习后立刻变为 $2\\times\\dfrac{1}{2}=1$，得到 $y_2$ 经过点 $(4,1)$。",
          "at": [
            [
              4,
              "复习后的记忆存留量为 $2\\times\\dfrac{1}{2}=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "第二次复习的“最佳时机点”",
          "m": "先求 $a$，再求 $y_2=\\dfrac{1}{2}$ 对应的 $x$。"
        }
      ],
      "idea": "理解应用直接套用题干给出的平移规律；灵活应用将原双曲线上的关键整点向右移 $2$、向下移 $2$ 描点连线，再画直线 $y=-1$ 读出范围；实际应用按时间顺序先算第一次复习的 $x$，再算出复习后的存留量求 $a$，最后令 $y_2=\\dfrac{1}{2}$ 解出第二次时间。",
      "steps": [
        {
          "title": "理解应用：对照模板读出平移方向与对称中心",
          "work": [
            "对照 $y=\\dfrac{k}{x-m}+n$，在 $y=\\dfrac{3}{x-1}+1$ 中，$m=1$，$n=1$",
            "$\\therefore$ 函数 $y=\\dfrac{3}{x-1}+1$ 的图象可由 $y=\\dfrac{3}{x}$ 的图象向右平移 $1$ 个单位，再向上平移 $1$ 个单位得到",
            "该函数图象的对称中心坐标为 $(1,1)$"
          ],
          "why": "题干“知识迁移”已经给出了完整模板，只需把对应的 $m$ 和 $n$ 找准。"
        },
        {
          "title": "灵活应用：平移描点画 $y=\\dfrac{-4}{x-2}-2$ 的图象",
          "work": [
            "函数 $y=\\dfrac{-4}{x-2}-2$ 可写成 $y=\\dfrac{-4}{x-2}+(-2)$",
            "$\\therefore$ 函数 $y=\\dfrac{-4}{x-2}-2$ 的图象是由 $y=\\dfrac{-4}{x}$ 的图象向右平移 $2$ 个单位，再向下平移 $2$ 个单位得到，对称中心为 $(2,-2)$",
            "先画出经过对称中心的两条辅助线 $x=2$ 和 $y=-2$（图中蓝色虚线）",
            "把 $y=\\dfrac{-4}{x}$ 图象上的整点 $(-4,1)$、$(-2,2)$、$(-1,4)$、$(1,-4)$、$(2,-2)$、$(4,-1)$ 的横坐标都加 $2$、纵坐标都减 $2$",
            "得到新图象上的点：左支 $(-2,-1)$、$(0,0)$、$(1,2)$；右支 $(3,-6)$、$(4,-4)$、$(6,-3)$",
            "用平滑曲线分别连接左支各点和右支各点，即得函数 $y=\\dfrac{-4}{x-2}-2$ 的图象（图中红色实线）"
          ],
          "why": "把原图象上的整点统一平移后再描点连线，画出的双曲线既精准又快。"
        },
        {
          "title": "灵活应用：根据图象求 $y\\ge -1$ 时 $x$ 的范围",
          "work": [
            "在坐标系中画出直线 $y=-1$（图中绿色虚线）",
            "令 $y=-1$，得 $\\dfrac{-4}{x-2}-2=-1$",
            "$\\dfrac{-4}{x-2}=1$（移项）",
            "$x-2=-4$（两边都乘 $x-2$），解得 $x=-2$",
            "$\\therefore$ 直线 $y=-1$ 与左支交于点 $(-2,-1)$",
            "观察图象（图中绿色区域）：右支（$x>2$）全部在直线 $y=-2$ 下方，均满足 $y<-2<-1$；左支（$x<2$）中，图象在直线 $y=-1$ 上方及交点处的部分满足 $-2\\le x<2$",
            "$\\therefore$ 当 $-2\\le x<2$ 时，$y\\ge -1$"
          ],
          "why": "分母 $x-2$ 不能等于 $0$，所以左支在 $x=2$ 处断开，右边必须是严格小于号 $x<2$。"
        },
        {
          "title": "实际应用：求第一次复习的时间和参数 $a$",
          "work": [
            "第一次复习在“最佳时机点”进行，令 $y_1=\\dfrac{1}{2}$，得 $\\dfrac{4}{t+4}=\\dfrac{1}{2}$",
            "$t+4=8$（交叉相乘）",
            "$t=4$（移项，满足 $t\\ge 4$）",
            "复习前的记忆存留量为 $\\dfrac{1}{2}$，复习后的记忆存留量为 $2\\times\\dfrac{1}{2}=1$",
            "$\\therefore$ 复习后的函数 $y_2=\\dfrac{8}{x-a}$ 的图象经过点 $(4,1)$",
            "把 $x=4$，$y_2=1$ 代入 $y_2=\\dfrac{8}{x-a}$，得 $1=\\dfrac{8}{4-a}$",
            "$4-a=8$（两边都乘 $4-a$），解得 $a=-4$",
            "$\\therefore y_2=\\dfrac{8}{x+4}\\ (x\\ge 4)$"
          ],
          "why": "“复习时间忽略不计”说明复习前后 $x$ 的值都是 $4$，只有纵坐标翻倍变成了 $1$，这就给出了求 $a$ 的关键点 $(4,1)$。"
        },
        {
          "title": "实际应用：求第二次复习的“最佳时机点”",
          "work": [
            "令 $y_2=\\dfrac{1}{2}$，得 $\\dfrac{8}{x+4}=\\dfrac{1}{2}$",
            "$x+4=16$（交叉相乘）",
            "$x=12$（移项）",
            "答：当 $x=12$ 时，是他第二次复习的“最佳时机点”"
          ],
          "why": "求出完整的 $y_2$ 解析式后，再令记忆存留量等于 $\\dfrac{1}{2}$ 就得到第二次复习的时间。"
        }
      ],
      "crux": 4,
      "end": [
        5,
        "答：当 $x=12$ 时，是他第二次复习的“最佳时机点”"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 354.83\"><line x1=\"34.53\" y1=\"327.81\" x2=\"34.53\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"59.6\" y1=\"327.81\" x2=\"59.6\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"84.67\" y1=\"327.81\" x2=\"84.67\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"109.73\" y1=\"327.81\" x2=\"109.73\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"134.8\" y1=\"327.81\" x2=\"134.8\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"159.87\" y1=\"327.81\" x2=\"159.87\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"184.93\" y1=\"327.81\" x2=\"184.93\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"210\" y1=\"327.81\" x2=\"210\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"235.07\" y1=\"327.81\" x2=\"235.07\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"260.13\" y1=\"327.81\" x2=\"260.13\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"285.2\" y1=\"327.81\" x2=\"285.2\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"310.27\" y1=\"327.81\" x2=\"310.27\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"335.33\" y1=\"327.81\" x2=\"335.33\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"360.4\" y1=\"327.81\" x2=\"360.4\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"385.47\" y1=\"327.81\" x2=\"385.47\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"327.81\" x2=\"385.47\" y2=\"327.81\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"302.75\" x2=\"385.47\" y2=\"302.75\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"277.68\" x2=\"385.47\" y2=\"277.68\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"252.61\" x2=\"385.47\" y2=\"252.61\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"227.55\" x2=\"385.47\" y2=\"227.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"202.48\" x2=\"385.47\" y2=\"202.48\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"177.41\" x2=\"385.47\" y2=\"177.41\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"152.35\" x2=\"385.47\" y2=\"152.35\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"127.28\" x2=\"385.47\" y2=\"127.28\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"102.21\" x2=\"385.47\" y2=\"102.21\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"77.15\" x2=\"385.47\" y2=\"77.15\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"52.08\" x2=\"385.47\" y2=\"52.08\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><line x1=\"34.53\" y1=\"27.01\" x2=\"385.47\" y2=\"27.01\" stroke=\"#e5e7eb\" stroke-width=\"0.8\"/><polygon points=\"134.8,177.41 235.07,177.41 235.07,27.01 134.8,27.01\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"22\" y1=\"152.35\" x2=\"398\" y2=\"152.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184.93\" y1=\"332.83\" x2=\"184.93\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,152.35 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M184.93,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"84.67\" y1=\"149.35\" x2=\"84.67\" y2=\"155.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"134.8\" y1=\"149.35\" x2=\"134.8\" y2=\"155.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"235.07\" y1=\"149.35\" x2=\"235.07\" y2=\"155.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"285.2\" y1=\"149.35\" x2=\"285.2\" y2=\"155.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"335.33\" y1=\"149.35\" x2=\"335.33\" y2=\"155.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.93\" y1=\"302.75\" x2=\"187.93\" y2=\"302.75\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.93\" y1=\"252.61\" x2=\"187.93\" y2=\"252.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.93\" y1=\"102.21\" x2=\"187.93\" y2=\"102.21\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.93\" y1=\"52.08\" x2=\"187.93\" y2=\"52.08\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.93\" y1=\"202.48\" x2=\"187.93\" y2=\"202.48\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"29.52,136.17 30.65,136.06 31.78,135.94 32.9,135.81 34.03,135.69 35.16,135.57 36.29,135.44 37.42,135.31 38.54,135.18 39.67,135.04 40.8,134.91 41.93,134.77 43.06,134.63 44.18,134.49 45.31,134.35 46.44,134.2 47.57,134.05 48.7,133.9 49.82,133.74 50.95,133.59 52.08,133.43 53.21,133.27 54.34,133.1 55.46,132.93 56.59,132.76 57.72,132.59 58.85,132.41 59.98,132.23 61.1,132.05 62.23,131.86 63.36,131.67 64.49,131.48 65.62,131.28 66.74,131.08 67.87,130.88 69,130.67 70.13,130.45 71.26,130.24 72.38,130.02 73.51,129.79 74.64,129.56 75.77,129.32 76.9,129.08 78.02,128.84 79.15,128.59 80.28,128.33 81.41,128.07 82.54,127.8 83.66,127.53 84.79,127.25 85.92,126.96 87.05,126.67 88.18,126.37 89.3,126.06 90.43,125.75 91.56,125.43 92.69,125.1 93.82,124.76 94.94,124.42 96.07,124.06 97.2,123.7 98.33,123.33 99.46,122.94 100.58,122.55 101.71,122.15 102.84,121.73 103.97,121.3 105.1,120.87 106.22,120.41 107.35,119.95 108.48,119.47 109.61,118.98 110.74,118.47 111.86,117.95 112.99,117.41 114.12,116.85 115.25,116.28 116.38,115.69 117.5,115.07 118.63,114.44 119.76,113.78 120.89,113.1 122.02,112.4 123.14,111.67 124.27,110.91 125.4,110.13 126.53,109.31 127.66,108.47 128.78,107.58 129.91,106.67 131.04,105.71 132.17,104.71 133.3,103.67 134.42,102.59 135.55,101.45 136.68,100.26 137.81,99.01 138.94,97.71 140.06,96.33 141.19,94.89 142.32,93.37 143.45,91.76 144.58,90.07 145.7,88.28 146.83,86.38 147.96,84.37 149.09,82.23 150.22,79.95 151.34,77.52 152.47,74.92 153.6,72.13 154.73,69.14 155.86,65.91 156.98,62.42 158.11,58.64 159.24,54.53 160.37,50.03 161.5,45.11 162.62,39.69 163.75,33.69 164.88,27.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"199.22,328.25 200.82,310.6 202.41,296.17 204,284.15 205.6,273.98 207.19,265.27 208.78,257.72 210.38,251.12 211.97,245.3 213.57,240.13 215.16,235.5 216.75,231.33 218.35,227.57 219.94,224.14 221.53,221.01 223.13,218.15 224.72,215.51 226.32,213.08 227.91,210.83 229.5,208.74 231.1,206.79 232.69,204.97 234.29,203.27 235.88,201.68 237.47,200.18 239.07,198.78 240.66,197.45 242.25,196.19 243.85,195.01 245.44,193.88 247.04,192.82 248.63,191.8 250.22,190.84 251.82,189.92 253.41,189.05 255.01,188.21 256.6,187.42 258.19,186.65 259.79,185.92 261.38,185.22 262.97,184.55 264.57,183.91 266.16,183.29 267.76,182.69 269.35,182.12 270.94,181.57 272.54,181.04 274.13,180.52 275.72,180.03 277.32,179.55 278.91,179.09 280.51,178.64 282.1,178.21 283.69,177.8 285.29,177.39 286.88,177 288.48,176.62 290.07,176.25 291.66,175.9 293.26,175.55 294.85,175.21 296.44,174.89 298.04,174.57 299.63,174.26 301.23,173.96 302.82,173.67 304.41,173.38 306.01,173.11 307.6,172.84 309.2,172.57 310.79,172.32 312.38,172.07 313.98,171.82 315.57,171.59 317.16,171.35 318.76,171.13 320.35,170.91 321.95,170.69 323.54,170.48 325.13,170.27 326.73,170.07 328.32,169.88 329.91,169.68 331.51,169.49 333.1,169.31 334.7,169.13 336.29,168.95 337.88,168.78 339.48,168.61 341.07,168.44 342.67,168.28 344.26,168.12 345.85,167.97 347.45,167.81 349.04,167.66 350.63,167.51 352.23,167.37 353.82,167.23 355.42,167.09 357.01,166.95 358.6,166.82 360.2,166.69 361.79,166.56 363.39,166.43 364.98,166.31 366.57,166.18 368.17,166.06 369.76,165.95 371.35,165.83 372.95,165.71 374.54,165.6 376.14,165.49 377.73,165.38 379.32,165.28 380.92,165.17 382.51,165.07 384.1,164.97 385.7,164.87 387.29,164.77 388.89,164.67 390.48,164.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"235.07\" y1=\"327.81\" x2=\"235.07\" y2=\"27.01\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"29.52\" y1=\"202.48\" x2=\"390.48\" y2=\"202.48\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"29.52\" y1=\"177.41\" x2=\"390.48\" y2=\"177.41\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"29.52,190.25 30.89,190.17 32.25,190.09 33.62,190 34.98,189.92 36.35,189.83 37.72,189.74 39.08,189.66 40.45,189.57 41.82,189.47 43.18,189.38 44.55,189.29 45.91,189.19 47.28,189.1 48.65,189 50.01,188.9 51.38,188.8 52.74,188.69 54.11,188.59 55.48,188.49 56.84,188.38 58.21,188.27 59.57,188.16 60.94,188.05 62.31,187.93 63.67,187.82 65.04,187.7 66.41,187.58 67.77,187.46 69.14,187.33 70.5,187.21 71.87,187.08 73.24,186.95 74.6,186.82 75.97,186.68 77.33,186.55 78.7,186.41 80.07,186.26 81.43,186.12 82.8,185.97 84.17,185.82 85.53,185.67 86.9,185.52 88.26,185.36 89.63,185.2 91,185.03 92.36,184.87 93.73,184.7 95.09,184.52 96.46,184.35 97.83,184.17 99.19,183.98 100.56,183.79 101.93,183.6 103.29,183.41 104.66,183.21 106.02,183 107.39,182.79 108.76,182.58 110.12,182.36 111.49,182.14 112.85,181.91 114.22,181.68 115.59,181.44 116.95,181.2 118.32,180.95 119.68,180.7 121.05,180.44 122.42,180.17 123.78,179.89 125.15,179.61 126.52,179.33 127.88,179.03 129.25,178.73 130.61,178.42 131.98,178.1 133.35,177.77 134.71,177.44 136.08,177.09 137.44,176.73 138.81,176.37 140.18,175.99 141.54,175.61 142.91,175.21 144.28,174.8 145.64,174.37 147.01,173.94 148.37,173.49 149.74,173.02 151.11,172.55 152.47,172.05 153.84,171.54 155.2,171.01 156.57,170.46 157.94,169.89 159.3,169.31 160.67,168.7 162.03,168.07 163.4,167.41 164.77,166.73 166.13,166.02 167.5,165.28 168.87,164.51 170.23,163.71 171.6,162.88 172.96,162.01 174.33,161.1 175.7,160.15 177.06,159.15 178.43,158.1 179.79,157.01 181.16,155.86 182.53,154.64 183.89,153.37 185.26,152.02 186.63,150.6 187.99,149.09 189.36,147.49 190.72,145.8 192.09,144 193.46,142.08 194.82,140.03 196.19,137.83 197.55,135.48 198.92,132.95 200.29,130.22 201.65,127.26 203.02,124.05 204.39,120.56 205.75,116.75 207.12,112.55 208.48,107.93 209.85,102.81 211.22,97.1 212.58,90.7 213.95,83.47 215.31,75.24 216.68,65.78 218.05,54.81 219.41,41.92 220.78,26.57\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"255.12,327.81 256.09,322.05 257.05,316.79 258.02,311.98 258.99,307.55 259.95,303.47 260.92,299.69 261.89,296.19 262.85,292.93 263.82,289.89 264.79,287.04 265.76,284.38 266.72,281.88 267.69,279.52 268.66,277.31 269.62,275.21 270.59,273.23 271.56,271.36 272.52,269.58 273.49,267.89 274.46,266.29 275.42,264.76 276.39,263.3 277.36,261.91 278.32,260.58 279.29,259.31 280.26,258.1 281.23,256.93 282.19,255.81 283.16,254.74 284.13,253.71 285.09,252.72 286.06,251.77 287.03,250.85 287.99,249.97 288.96,249.12 289.93,248.29 290.89,247.5 291.86,246.73 292.83,245.99 293.79,245.28 294.76,244.58 295.73,243.91 296.69,243.26 297.66,242.63 298.63,242.02 299.6,241.43 300.56,240.85 301.53,240.3 302.5,239.75 303.46,239.23 304.43,238.71 305.4,238.22 306.36,237.73 307.33,237.26 308.3,236.8 309.26,236.35 310.23,235.92 311.2,235.49 312.16,235.08 313.13,234.68 314.1,234.28 315.07,233.9 316.03,233.52 317,233.16 317.97,232.8 318.93,232.45 319.9,232.11 320.87,231.77 321.83,231.45 322.8,231.13 323.77,230.82 324.73,230.51 325.7,230.21 326.67,229.92 327.63,229.63 328.6,229.35 329.57,229.08 330.53,228.81 331.5,228.54 332.47,228.28 333.44,228.03 334.4,227.78 335.37,227.54 336.34,227.3 337.3,227.06 338.27,226.83 339.24,226.61 340.2,226.39 341.17,226.17 342.14,225.95 343.1,225.74 344.07,225.54 345.04,225.33 346,225.14 346.97,224.94 347.94,224.75 348.91,224.56 349.87,224.37 350.84,224.19 351.81,224.01 352.77,223.83 353.74,223.66 354.71,223.49 355.67,223.32 356.64,223.15 357.61,222.99 358.57,222.83 359.54,222.67 360.51,222.52 361.47,222.36 362.44,222.21 363.41,222.06 364.37,221.92 365.34,221.77 366.31,221.63 367.28,221.49 368.24,221.35 369.21,221.22 370.18,221.08 371.14,220.95 372.11,220.82 373.08,220.69 374.04,220.56 375.01,220.44 375.98,220.32 376.94,220.19 377.91,220.08 378.88,219.96 379.84,219.84 380.81,219.72 381.78,219.61 382.75,219.5 383.71,219.39 384.68,219.28 385.65,219.17 386.61,219.06 387.58,218.96 388.55,218.86 389.51,218.75 390.48,218.65\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"170.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"192.93\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"170.93\" y=\"168.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"80.67\" y=\"168.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"130.8\" y=\"168.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"239.5\" y=\"168.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"281.2\" y=\"168.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"331.33\" y=\"168.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"166.93\" y=\"306.75\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text><text x=\"166.93\" y=\"256.61\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"166.93\" y=\"106.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"166.93\" y=\"56.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><circle cx=\"134.8\" cy=\"177.41\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"184.93\" cy=\"152.35\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"210\" cy=\"102.21\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"260.13\" cy=\"302.75\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"285.2\" cy=\"252.61\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"335.33\" cy=\"227.55\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"235.07\" cy=\"202.48\" r=\"3\" fill=\"#2563eb\"/><text x=\"82.8\" y=\"199\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">(-2, -1)</text><text x=\"241.07\" y=\"42.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">x = 2</text><text x=\"37.04\" y=\"217.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">y = -2</text><text x=\"37.04\" y=\"171.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">y = -1</text><text x=\"332.83\" y=\"282.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\">y = -4/(x-2) - 2</text></svg>",
          "caption": "将 $y=\\dfrac{-4}{x}$ 向右平移 $2$ 个单位、再向下平移 $2$ 个单位得到 $y=\\dfrac{-4}{x-2}-2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "平移后的函数图象 $y=\\dfrac{-4}{x-2}-2$ 及关键整点"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "经过对称中心 $(2,-2)$ 的直线 $x=2$ 和 $y=-2$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "直线 $y=-1$，绿色区域对应 $y\\ge -1$ 的范围 $-2\\le x<2$"
            }
          ]
        }
      ],
      "check": "把 $x=12$ 代入 $y_2=\\dfrac{8}{12+4}=\\dfrac{8}{16}=\\dfrac{1}{2}$，正好是最佳时机点。",
      "pitfalls": [
        "灵活应用只写出 $x\\ge -2$，忘记图象在 $x=2$ 处断开且 $x>2$ 时函数值全小于 $-2$，正确答案必须是 $-2\\le x<2$。",
        "实际应用求 $a$ 时把 $4-a=8$ 错解成 $a=4$，导致 $y_2=\\dfrac{8}{x-4}$。"
      ],
      "summary": "函数平移迁移题：牢记“左加右减改括号内、上加下减改括号外”；画平移后的双曲线先定对称中心，再移整点；看图写范围切记避开使分母为 $0$ 的值。"
    },
    "23": {
      "answer": "（1）$11.3$；（2）旗杆高度为 $12\\text{m}$；（3）雕塑高度约为 $29\\text{m}$",
      "knowledge": [
        {
          "name": "相似三角形在测量高度中的应用",
          "content": "利用太阳影子（光线平行）、平面镜反射（反射角等于入射角）或水平标高线构造两个直角三角形相似，用对应边的比等于相似比列方程求出不易直接测量的物体高度。"
        },
        {
          "name": "借两次观测消去未知水平距离",
          "content": "当观测点到物体底部的距离无法直接测量时，沿直线后移一段已知距离再测一次，分别用物体高度表示两次水平距离，两式相减就能消去未知距离。"
        }
      ],
      "keys": [
        {
          "q": "影长 $EF$ 恰好等于自己的身高 $DE$",
          "m": "同一时刻物高与影长成正比，由 $DE=EF$ 直接推出旗杆高度 $AB=BC$。",
          "at": [
            [
              1,
              "$\\because EF=DE$"
            ]
          ]
        },
        {
          "q": "前面水平放置镜面 $C$",
          "m": "光的反射中反射角等于入射角，由等角的余角相等得 $\\angle DCE=\\angle ACB$。",
          "at": [
            [
              2,
              "$\\because\\angle DCE=\\angle ACB$（反射角等于入射角，等角的余角相等）"
            ]
          ]
        },
        {
          "q": "确定与雕塑底部 $B$ 处于同一水平线的 $D, G$ 两点",
          "m": "点 $D$、$G$、$B$ 在同一水平线上，所以求出的 $AB$ 就是雕塑总高度，不用再加人高。",
          "at": [
            [
              3,
              "$\\because$ 点 $D$、$G$、$B$ 在同一水平线上"
            ]
          ]
        },
        {
          "q": "将观测点 $D$ 后移 $24\\text{m}$ 到 $D'$ 处",
          "m": "$D'B-DB=DD'=24\\text{m}$，分别用 $AB$ 表示 $DB$ 和 $D'B$ 后相减列方程。",
          "at": [
            [
              5,
              "$\\therefore D'B-DB=DD'=24$"
            ]
          ]
        },
        {
          "q": "结果精确到 $1\\text{m}$",
          "m": "易看漏词：算出精确值 $28.8\\text{m}$ 后，要四舍五入取整为 $29\\text{m}$。",
          "at": [
            [
              5,
              "精确到 $1\\text{m}$，约得 $29\\text{m}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求雕塑高度",
          "m": "通过两次相似列方程算出 $AB$ 并四舍五入。"
        }
      ],
      "idea": "第（1）（2）问分别用平行太阳光和镜面反射证一对相似直角三角形直接算旗杆高；第（3）问在两次观测位置各证一次相似，把 $DB$ 和 $D'B$ 都用雕塑高度 $AB$ 表示，利用 $D'B-DB=24$ 列出关于 $AB$ 的方程。",
      "steps": [
        {
          "title": "（1）利用影子求旗杆高度",
          "work": [
            "$\\because$ 太阳光线互相平行，$\\therefore\\angle DFE=\\angle ACB$（两直线平行，同位角相等）",
            "$\\because DE\\perp EF$，$AB\\perp BC$，$\\therefore\\angle DEF=\\angle ABC=90^\\circ$",
            "$\\therefore\\triangle DEF\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DE}{AB}=\\dfrac{EF}{BC}$（相似三角形的对应边成比例）",
            "$\\because EF=DE$，$\\therefore AB=BC=11.3\\text{m}$"
          ],
          "why": "同一时刻太阳光线平行，人高与影长之比等于旗杆高与影长之比。"
        },
        {
          "title": "（2）利用镜子反射求旗杆高度",
          "work": [
            "$\\because DE\\perp EC$，$AB\\perp BC$，$\\therefore\\angle DEC=\\angle ABC=90^\\circ$（垂直的定义）",
            "$\\because\\angle DCE=\\angle ACB$（反射角等于入射角，等角的余角相等）",
            "$\\therefore\\triangle DEC\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DE}{AB}=\\dfrac{EC}{BC}$（相似三角形的对应边成比例）",
            "代入 $DE=1.5$，$EC=2$，$BC=16$，得 $\\dfrac{1.5}{AB}=\\dfrac{2}{16}$",
            "$2AB=1.5\\times 16=24$（交叉相乘）",
            "$AB=12$（$\\text{m}$）（两边都除以 $2$）",
            "答：旗杆高度为 $12\\text{m}$"
          ],
          "why": "人、镜面和旗杆形成两个直角三角形，镜面反射提供了一对相等的锐角。"
        },
        {
          "title": "（3）第一次观测：用 $AB$ 表示 $DB$",
          "work": [
            "$\\because$ 点 $D$、$G$、$B$ 在同一水平线上，标高线 $CG\\perp DB$，雕塑 $AB\\perp DB$",
            "$\\therefore\\angle CGD=\\angle ABD=90^\\circ$（垂直的定义）",
            "又 $\\angle CDG=\\angle ADB$（公共角）",
            "$\\therefore\\triangle CDG\\sim\\triangle ADB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CG}{AB}=\\dfrac{DG}{DB}$（相似三角形的对应边成比例）",
            "代入 $CG=1.8$，$DG=1.5$，得 $\\dfrac{1.8}{AB}=\\dfrac{1.5}{DB}$",
            "$1.8DB=1.5AB$（交叉相乘）",
            "$DB=\\dfrac{1.5}{1.8}AB=\\dfrac{5}{6}AB$（两边都除以 $1.8$ 并约分）"
          ],
          "why": "$DB$ 的长度没法直接量，先把它用要求的雕塑高度 $AB$ 表示出来。"
        },
        {
          "title": "（3）第二次观测：用 $AB$ 表示 $D'B$",
          "work": [
            "后移到点 $D'$ 处，按同样的方法，点 $D'$、$G'$、$B$ 在同一水平线上，$C'G'\\perp D'B$，$AB\\perp D'B$，故 $\\angle C'G'D'=\\angle ABD'=90^\\circ$",
            "又 $\\angle C'D'G'=\\angle AD'B$（公共角）",
            "$\\therefore\\triangle C'D'G'\\sim\\triangle AD'B$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{C'G'}{AB}=\\dfrac{D'G'}{D'B}$（相似三角形的对应边成比例）",
            "代入 $C'G'=1.2$，$D'G'=2$，得 $\\dfrac{1.2}{AB}=\\dfrac{2}{D'B}$",
            "$1.2D'B=2AB$（交叉相乘）",
            "$D'B=\\dfrac{2}{1.2}AB=\\dfrac{5}{3}AB$（两边都除以 $1.2$ 并约分）"
          ],
          "why": "第二次观测同样把未知距离 $D'B$ 用 $AB$ 表示出来，两次的距离差正好是已知的 $24\\text{m}$。"
        },
        {
          "title": "（3）作差列方程求出雕塑高度 $AB$",
          "work": [
            "$\\because$ 观测点 $D$ 后移 $24\\text{m}$ 到 $D'$ 处，$\\therefore D'B-DB=DD'=24$",
            "把 $D'B=\\dfrac{5}{3}AB$，$DB=\\dfrac{5}{6}AB$ 代入，得 $\\dfrac{5}{3}AB-\\dfrac{5}{6}AB=24$",
            "$\\dfrac{5}{6}AB=24$（通分合并：$\\dfrac{10}{6}-\\dfrac{5}{6}=\\dfrac{5}{6}$）",
            "$AB=24\\times\\dfrac{6}{5}=28.8$（$\\text{m}$）（两边都乘 $\\dfrac{6}{5}$）",
            "精确到 $1\\text{m}$，约得 $29\\text{m}$",
            "答：雕塑高度约为 $29\\text{m}$"
          ],
          "why": "用 $D'B-DB=24$ 消去未知距离后，就只剩 $AB$ 一个未知数。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "答：雕塑高度约为 $29\\text{m}$"
      ],
      "check": "把 $AB=28.8$ 代回验证：$DB=\\dfrac{5}{6}\\times 28.8=24\\text{m}$，$D'B=\\dfrac{5}{3}\\times 28.8=48\\text{m}$，后移距离 $48-24=24\\text{m}$，与题干完全一致。",
      "pitfalls": [
        "第（3）问算出 $28.8\\text{m}$ 后没有按要求精确到 $1\\text{m}$ 写约 $29\\text{m}$。",
        "第（3）问没有看清题干中“与雕塑底部 $B$ 处于同一水平线”，误以为还要加上观测者的身高。"
      ],
      "summary": "无法直测底部距离的测高题：在前后两个位置分别证相似，把两次水平距离都用物体高度表示，作差等于移动距离即可解出高度。"
    },
    "24": {
      "answer": "（1）$\\angle OCD=45^\\circ$；（2）$M\\left(2,\\dfrac{3}{2}\\right)$；（3）不能，重叠部分面积的最大值为 $4<4.1$",
      "knowledge": [
        {
          "name": "等腰直角三角形的判定与性质",
          "content": "两条直角边相等的直角三角形是等腰直角三角形，它的两个锐角都是 $45^\\circ$。已知直线与两坐标轴截得的线段相等时，直线与坐标轴的夹角是 $45^\\circ$。"
        },
        {
          "name": "完全平方公式在反比例函数中的应用",
          "content": "已知 $x^2+y^2$ 和 $xy$ 时，可用 $(x+y)^2=x^2+y^2+2xy$ 与 $(x-y)^2=x^2+y^2-2xy$ 求出 $x+y$ 和 $x-y$；反过来，求 $x^2+y^2$ 的最小值时，可配成 $x^2+y^2=(x-y)^2+2xy$，利用 $(x-y)^2\\ge 0$ 求最值。"
        }
      ],
      "keys": [
        {
          "q": "点 $P(m, 1)$ 和 $Q(1, m)$",
          "m": "把这两个点代入一次函数，可以求出直线 $PQ$ 的表达式。",
          "at": [
            [
              1,
              "把 $P(m,1)$ 和 $Q(1,m)$ 代入 $y=kx+b$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{m}{x}\\ (m$ 为常数，$m>1, x>0)$",
          "m": "反比例函数图象在第一象限，且 $m>1$ 保证 $m-1\\ne 0$，解方程时两边可以放心除以 $m-1$。",
          "at": [
            [
              1,
              "$\\because m>1$，$\\therefore m-1\\ne 0$"
            ]
          ]
        },
        {
          "q": "$\\triangle OPM\\sim\\triangle OCP$",
          "m": "顶点顺序已固定，得 $OM=\\dfrac{OP^2}{OC}$ 且 $PM=\\dfrac{OP\\cdot CP}{OC}$，既用来求坐标又用来检验舍去不合条件的点。",
          "at": [
            [
              2,
              "$\\because\\triangle OPM\\sim\\triangle OCP$"
            ]
          ]
        },
        {
          "q": "$1 < x < 3$",
          "m": "检验算出的点 $M$ 横坐标在 $1$ 和 $3$ 之间。",
          "at": [
            [
              3,
              "横坐标 $2$ 满足 $1<2<3$"
            ]
          ]
        },
        {
          "q": "当 $m=5$ 时，矩形 $OAMB$ 与 $\\triangle OPQ$ 的重叠部分的面积能否等于 $4.1$",
          "m": "按点 $M$ 的横坐标分 $0<x\\le 1$、$x\\ge 5$、$1<x<5$ 三种情况求最大值，再与 $4.1$ 比较。",
          "at": [
            [
              4,
              "当 $m=5$ 时"
            ],
            [
              6,
              "最大值为 $4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\angle OCD$ 的度数",
          "m": "先求 $OC$ 和 $OD$ 的长，再判断 $\\triangle OCD$ 的形状。"
        }
      ],
      "idea": "第（1）问用 $P$、$Q$ 两点求直线 $PQ$ 与两坐标轴的交点，得 $OC=OD$ 推出 $45^\\circ$；第（2）问由相似算出 $OM^2$ 与 $PM^2$，结合 $xy=3$ 用完全平方公式求出候选点再验证 $PM^2$ 确定点 $M$；第（3）问按点 $M$ 横坐标分三段分别表示重叠面积，对中间段用 $x^2+y^2=(x-y)^2+2xy$ 配方求最大值 $4$，与 $4.1$ 比较。",
      "steps": [
        {
          "title": "（1）求直线 $PQ$ 的表达式及 $\\angle OCD$ 的度数",
          "work": [
            "设直线 $PQ$ 的表达式为 $y=kx+b\\ (k\\ne 0)$",
            "把 $P(m,1)$ 和 $Q(1,m)$ 代入 $y=kx+b$，得 $mk+b=1$  ①，$k+b=m$  ②",
            "①$-$②，得 $(m-1)k=1-m=-(m-1)$",
            "$\\because m>1$，$\\therefore m-1\\ne 0$，两边都除以 $m-1$，得 $k=-1$",
            "把 $k=-1$ 代入②，得 $-1+b=m$，$b=m+1$",
            "$\\therefore$ 直线 $PQ$ 的表达式为 $y=-x+m+1$",
            "令 $y=0$，得 $x=m+1$，$\\therefore C(m+1,0)$，$OC=m+1$",
            "令 $x=0$，得 $y=m+1$，$\\therefore D(0,m+1)$，$OD=m+1$",
            "在 $\\mathrm{Rt}\\triangle OCD$ 中，$\\angle COD=90^\\circ$，$OC=OD=m+1$",
            "$\\therefore\\triangle OCD$ 是等腰直角三角形，$\\angle OCD=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）"
          ],
          "why": "点 $P$ 和点 $Q$ 的横纵坐标正好互换，求出截距发现 $OC=OD$，自然得到等腰直角三角形。"
        },
        {
          "title": "（2）由相似求出 $OM^2$ 和 $PM^2$",
          "work": [
            "当 $m=3$ 时，反比例函数为 $y=\\dfrac{3}{x}$，点 $P(3,1)$，$C(4,0)$（见第一幅图）",
            "由勾股定理得 $OC=4$，$OP=\\sqrt{3^2+1^2}=\\sqrt{10}$，$CP=\\sqrt{(4-3)^2+(0-1)^2}=\\sqrt{2}$",
            "$\\because\\triangle OPM\\sim\\triangle OCP$（第一幅图中橙色区域与蓝色区域）",
            "$\\therefore\\dfrac{OM}{OP}=\\dfrac{OP}{OC}=\\dfrac{PM}{CP}$（相似三角形的对应边成比例）",
            "$\\therefore OM=\\dfrac{OP^2}{OC}=\\dfrac{10}{4}=\\dfrac{5}{2}$，从而 $OM^2=\\dfrac{25}{4}$",
            "$PM=\\dfrac{OP\\cdot CP}{OC}=\\dfrac{\\sqrt{10}\\times\\sqrt{2}}{4}=\\dfrac{\\sqrt{20}}{4}=\\dfrac{\\sqrt{5}}{2}$，从而 $PM^2=\\dfrac{5}{4}$"
          ],
          "why": "先算出 $\\triangle OPM$ 中 $OM^2$ 和 $PM^2$ 的准确值，既能解出点 $M$ 的坐标，也能防止多出伪解。"
        },
        {
          "title": "（2）用完全平方公式求点 $M$ 的坐标并检验",
          "work": [
            "设 $M(x,y)$，由点 $M$ 在 $y=\\dfrac{3}{x}$ 上得 $xy=3$，由 $OM^2=\\dfrac{25}{4}$ 得 $x^2+y^2=\\dfrac{25}{4}$",
            "$(x+y)^2=x^2+y^2+2xy=\\dfrac{25}{4}+6=\\dfrac{49}{4}$，因 $x>0$、$y>0$，得 $x+y=\\dfrac{7}{2}$",
            "$(x-y)^2=x^2+y^2-2xy=\\dfrac{25}{4}-6=\\dfrac{1}{4}$，得 $x-y=\\dfrac{1}{2}$ 或 $x-y=-\\dfrac{1}{2}$",
            "① 当 $x-y=\\dfrac{1}{2}$ 且 $x+y=\\dfrac{7}{2}$ 时，解得 $x=2$，$y=\\dfrac{3}{2}$，横坐标 $2$ 满足 $1<2<3$",
            "此时检验 $PM^2=(3-2)^2+\\left(1-\\dfrac{3}{2}\\right)^2=1+\\dfrac{1}{4}=\\dfrac{5}{4}$，三边对应成比例，满足 $\\triangle OPM\\sim\\triangle OCP$",
            "② 当 $x-y=-\\dfrac{1}{2}$ 且 $x+y=\\dfrac{7}{2}$ 时，解得 $x=\\dfrac{3}{2}$，$y=2$，此时 $PM^2=\\left(3-\\dfrac{3}{2}\\right)^2+(1-2)^2=\\dfrac{13}{4}\\ne\\dfrac{5}{4}$，不相似，舍去",
            "$\\therefore$ 点 $M$ 的坐标为 $\\left(2,\\dfrac{3}{2}\\right)$"
          ],
          "why": "只用 $OM^2=\\dfrac{25}{4}$ 和 $xy=3$ 会解出关于直线 $y=x$ 对称的两个点，必须再用 $PM^2=\\dfrac{5}{4}$ 筛选出真正满足相似的那一个。"
        },
        {
          "title": "（3）求直线 $OP$、$OQ$、$PQ$，讨论 $0<x\\le 1$ 和 $x\\ge 5$ 两种情况",
          "work": [
            "当 $m=5$ 时，反比例函数为 $y=\\dfrac{5}{x}\\ (x>0)$，$P(5,1)$，$Q(1,5)$，直线 $PQ$ 为 $y=-x+6$",
            "直线 $OP$ 过 $(0,0)$ 和 $(5,1)$，表达式为 $y=\\dfrac{1}{5}x$；直线 $OQ$ 过 $(0,0)$ 和 $(1,5)$，表达式为 $y=5x$",
            "矩形 $OAMB$ 的顶点为 $O(0,0)$、$A(x,0)$、$M(x,y)$、$B(0,y)$，其中 $xy=5$",
            "① 当 $0<x\\le 1$ 时，$y=\\dfrac{5}{x}\\ge 5$，边 $MA$ 交 $OQ$ 于点 $(x,5x)$、交 $OP$ 于点 $\\left(x,\\dfrac{1}{5}x\\right)$，都在边 $MA$ 上",
            "重叠部分是一个三角形，底边长为 $5x-\\dfrac{1}{5}x=\\dfrac{24}{5}x$，高为 $OA=x$",
            "$\\therefore S=\\dfrac{1}{2}\\times\\dfrac{24}{5}x\\times x=\\dfrac{12}{5}x^2$",
            "$\\because 0<x\\le 1$，$\\therefore S\\le\\dfrac{12}{5}\\times 1^2=2.4<4.1$",
            "② 当 $x\\ge 5$ 时，$0<y=\\dfrac{5}{x}\\le 1$，边 $MB$ 交 $OP$ 于点 $(5y,y)$、交 $OQ$ 于点 $\\left(\\dfrac{1}{5}y,y\\right)$，都在边 $MB$ 上",
            "重叠部分是一个三角形，底边长为 $5y-\\dfrac{1}{5}y=\\dfrac{24}{5}y$，高为 $OB=y$",
            "$\\therefore S=\\dfrac{1}{2}\\times\\dfrac{24}{5}y\\times y=\\dfrac{12}{5}y^2\\le\\dfrac{12}{5}\\times 1^2=2.4<4.1$"
          ],
          "why": "点 $M$ 在第一象限整条双曲线上都能动，不能只看 $P$、$Q$ 之间，要把 $P$ 右侧和 $Q$ 左侧也完整算清楚。"
        },
        {
          "title": "（3）讨论 $1<x<5$ 时重叠部分的面积",
          "work": [
            "③ 当 $1<x<5$ 时，$1<y=\\dfrac{5}{x}<5$（见第二幅图）",
            "先比较点 $M$ 与直线 $PQ$ 的上下位置：$(-x+6)-\\dfrac{5}{x}=\\dfrac{-x^2+6x-5}{x}=\\dfrac{-(x-1)(x-5)}{x}$",
            "$\\because 1<x<5$，$\\therefore x-1>0$，$x-5<0$，$x>0$，$\\therefore -(x-1)(x-5)>0$，即 $-x+6>\\dfrac{5}{x}$",
            "$\\therefore$ 点 $M$ 在线段 $PQ$ 的下方；又 $\\dfrac{1}{5}x<1<y<5<5x$，说明点 $M$ 在射线 $OP$ 上方、射线 $OQ$ 下方，即点 $M$ 在 $\\triangle OPQ$ 的内部",
            "边 $MB$ 交 $OQ$（$y=5x$）于点 $G\\left(\\dfrac{y}{5},y\\right)$，边 $MA$ 交 $OP$（$y=\\dfrac{1}{5}x$）于点 $H\\left(x,\\dfrac{x}{5}\\right)$",
            "重叠部分是四边形 $OGMH$（第二幅图中橙色区域），等于矩形 $OAMB$ 减去两个蓝色直角三角形 $\\triangle OBG$ 和 $\\triangle OAH$",
            "$S_{\\text{矩形}OAMB}=xy=5$",
            "$S_{\\triangle OBG}=\\dfrac{1}{2}\\times OB\\times BG=\\dfrac{1}{2}\\times y\\times\\dfrac{y}{5}=\\dfrac{y^2}{10}$",
            "$S_{\\triangle OAH}=\\dfrac{1}{2}\\times OA\\times AH=\\dfrac{1}{2}\\times x\\times\\dfrac{x}{5}=\\dfrac{x^2}{10}$",
            "$\\therefore S=5-\\dfrac{x^2}{10}-\\dfrac{y^2}{10}=5-\\dfrac{1}{10}(x^2+y^2)$"
          ],
          "why": "先证明点 $M$ 落在 $\\triangle OPQ$ 内部，就能放心用矩形面积减去两个直角三角形的面积来表示重叠面积。"
        },
        {
          "title": "（3）配方求最大值并与 $4.1$ 比较",
          "work": [
            "$\\because x^2+y^2=(x-y)^2+2xy$，且 $xy=5$",
            "$\\therefore x^2+y^2=(x-y)^2+10$",
            "代入重叠面积式，得 $S=5-\\dfrac{1}{10}\\left[(x-y)^2+10\\right]=5-1-\\dfrac{1}{10}(x-y)^2=4-\\dfrac{1}{10}(x-y)^2$",
            "$\\because(x-y)^2\\ge 0$，$\\therefore -\\dfrac{1}{10}(x-y)^2\\le 0$，$\\therefore S\\le 4$",
            "当 $x=y=\\sqrt{5}$（满足 $1<\\sqrt{5}<5$）时，$S$ 取得最大值 $4$",
            "综合三种情况，重叠部分面积的最大值为 $4$，因为 $4<4.1$，所以重叠部分的面积不能等于 $4.1$"
          ],
          "why": "把 $x^2+y^2$ 配成 $(x-y)^2+2xy$ 后，$2xy$ 是定值 $10$，利用平方的非负性立刻看出最大面积是 $4$。"
        }
      ],
      "crux": 6,
      "end": [
        6,
        "所以重叠部分的面积不能等于 $4.1$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 349.42\"><polygon points=\"87.76,296.44 261.66,238.47 203.69,209.49\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"87.76,296.44 319.63,296.44 261.66,238.47\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"24\" y1=\"296.44\" x2=\"366\" y2=\"296.44\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"87.76\" y1=\"325.42\" x2=\"87.76\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,296.44 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M87.76,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"129.5,54.92 131,63.29 132.5,71.11 134,78.41 135.5,85.26 137,91.69 138.49,97.75 139.99,103.45 141.49,108.83 142.99,113.93 144.49,118.75 145.99,123.33 147.49,127.67 148.99,131.81 150.49,135.74 151.99,139.49 153.49,143.07 154.99,146.49 156.49,149.77 157.99,152.9 159.49,155.9 160.99,158.78 162.48,161.54 163.98,164.19 165.48,166.74 166.98,169.2 168.48,171.56 169.98,173.84 171.48,176.03 172.98,178.15 174.48,180.2 175.98,182.17 177.48,184.08 178.98,185.93 180.48,187.72 181.98,189.45 183.48,191.12 184.98,192.75 186.48,194.32 187.97,195.85 189.47,197.33 190.97,198.77 192.47,200.17 193.97,201.53 195.47,202.85 196.97,204.14 198.47,205.39 199.97,206.6 201.47,207.79 202.97,208.94 204.47,210.07 205.97,211.16 207.47,212.23 208.97,213.27 210.47,214.29 211.96,215.28 213.46,216.25 214.96,217.19 216.46,218.12 217.96,219.02 219.46,219.9 220.96,220.76 222.46,221.6 223.96,222.43 225.46,223.23 226.96,224.02 228.46,224.8 229.96,225.55 231.46,226.29 232.96,227.01 234.46,227.72 235.95,228.42 237.45,229.1 238.95,229.77 240.45,230.42 241.95,231.07 243.45,231.69 244.95,232.31 246.45,232.92 247.95,233.51 249.45,234.1 250.95,234.67 252.45,235.23 253.95,235.78 255.45,236.33 256.95,236.86 258.45,237.38 259.95,237.9 261.44,238.4 262.94,238.9 264.44,239.39 265.94,239.87 267.44,240.34 268.94,240.8 270.44,241.26 271.94,241.71 273.44,242.15 274.94,242.59 276.44,243.01 277.94,243.44 279.44,243.85 280.94,244.26 282.44,244.66 283.94,245.06 285.43,245.45 286.93,245.83 288.43,246.21 289.93,246.58 291.43,246.95 292.93,247.31 294.43,247.67 295.93,248.02 297.43,248.36 298.93,248.7 300.43,249.04 301.93,249.37 303.43,249.7 304.93,250.02 306.43,250.34 307.93,250.66 309.43,250.97 310.92,251.27 312.42,251.57 313.92,251.87 315.42,252.16 316.92,252.45 318.42,252.74 319.92,253.02 321.42,253.3 322.92,253.57 324.42,253.85 325.92,254.11 327.42,254.38 328.92,254.64 330.42,254.9 331.92,255.15 333.42,255.41 334.91,255.66 336.41,255.9 337.91,256.14 339.41,256.38 340.91,256.62 342.41,256.86 343.91,257.09 345.41,257.32 346.91,257.54 348.41,257.77 349.91,257.99 351.41,258.21 352.91,258.42 354.41,258.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"87.76\" y1=\"64.58\" x2=\"319.63\" y2=\"296.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"87.76\" y1=\"296.44\" x2=\"261.66\" y2=\"238.47\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"87.76\" y1=\"296.44\" x2=\"145.73\" y2=\"122.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"87.76\" y1=\"296.44\" x2=\"203.69\" y2=\"209.49\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"261.66\" y1=\"238.47\" x2=\"203.69\" y2=\"209.49\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"314.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"95.76\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"73.76\" y=\"312.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><path d=\"M301.63,296.44 A18,18 0 0,1 306.9,283.71\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M244.58,244.17 A18,18 0 0,1 245.56,230.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"261.66\" cy=\"238.47\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"269.66\" y=\"234.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">P(3, 1)</text><circle cx=\"145.73\" cy=\"122.54\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"153.73\" y=\"117.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">Q(1, 3)</text><circle cx=\"319.63\" cy=\"296.44\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"311.63\" y=\"314.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">C(4, 0)</text><circle cx=\"87.76\" cy=\"64.58\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"39.76\" y=\"68.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">D(0, 4)</text><circle cx=\"203.69\" cy=\"209.49\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"135.69\" y=\"199.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">M(2, 3/2)</text></svg>",
          "caption": "第（2）问：$m=3$ 时，$\\triangle OPM\\sim\\triangle OCP$，点 $M\\left(2,\\dfrac{3}{2}\\right)$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "线段 $OM$ 与 $PM$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle OPM$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle OCP$，与 $\\triangle OPM$ 相似"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的对应角 $\\angle OPM=\\angle OCP=45^\\circ$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 380.63\"><polygon points=\"52.11,328.52 75.53,211.4 145.81,211.4 145.81,309.78\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"52.11,328.52 52.11,211.4 75.53,211.4\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"52.11,328.52 145.81,328.52 145.81,309.78\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"328.52\" x2=\"366\" y2=\"328.52\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"52.11\" y1=\"356.63\" x2=\"52.11\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,328.52 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M52.11,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"91.93,52.94 93.56,63.74 95.18,73.73 96.81,83 98.43,91.61 100.06,99.64 101.68,107.14 103.31,114.17 104.93,120.76 106.56,126.96 108.18,132.81 109.81,138.32 111.43,143.53 113.06,148.46 114.68,153.14 116.31,157.58 117.93,161.8 119.56,165.81 121.18,169.64 122.81,173.29 124.43,176.78 126.06,180.12 127.68,183.31 129.31,186.36 130.93,189.3 132.56,192.11 134.18,194.81 135.81,197.4 137.43,199.9 139.06,202.31 140.68,204.62 142.31,206.85 143.93,209.01 145.56,211.09 147.18,213.09 148.81,215.03 150.43,216.91 152.06,218.72 153.68,220.48 155.31,222.18 156.93,223.83 158.56,225.43 160.19,226.98 161.81,228.48 163.44,229.94 165.06,231.36 166.69,232.74 168.31,234.08 169.94,235.38 171.56,236.65 173.19,237.88 174.81,239.08 176.44,240.25 178.06,241.39 179.69,242.5 181.31,243.58 182.94,244.64 184.56,245.67 186.19,246.67 187.81,247.65 189.44,248.61 191.06,249.54 192.69,250.45 194.31,251.35 195.94,252.22 197.56,253.07 199.19,253.9 200.81,254.72 202.44,255.52 204.06,256.3 205.69,257.06 207.31,257.81 208.94,258.54 210.56,259.26 212.19,259.96 213.81,260.65 215.44,261.33 217.06,261.99 218.69,262.64 220.31,263.28 221.94,263.9 223.56,264.51 225.19,265.11 226.81,265.7 228.44,266.28 230.06,266.85 231.69,267.41 233.31,267.96 234.94,268.5 236.56,269.02 238.19,269.54 239.81,270.05 241.44,270.56 243.06,271.05 244.69,271.53 246.31,272.01 247.94,272.48 249.56,272.94 251.19,273.4 252.81,273.84 254.44,274.28 256.07,274.71 257.69,275.14 259.32,275.56 260.94,275.97 262.57,276.38 264.19,276.77 265.82,277.17 267.44,277.56 269.07,277.94 270.69,278.31 272.32,278.68 273.94,279.05 275.57,279.41 277.19,279.76 278.82,280.11 280.44,280.46 282.07,280.8 283.69,281.13 285.32,281.46 286.94,281.79 288.57,282.11 290.19,282.43 291.82,282.74 293.44,283.05 295.07,283.35 296.69,283.65 298.32,283.95 299.94,284.24 301.57,284.53 303.19,284.81 304.82,285.09 306.44,285.37 308.07,285.65 309.69,285.92 311.32,286.18 312.94,286.45 314.57,286.71 316.19,286.96 317.82,287.22 319.44,287.47 321.07,287.72 322.69,287.96 324.32,288.2 325.94,288.44 327.57,288.68 329.19,288.91 330.82,289.15 332.44,289.37 334.07,289.6 335.69,289.82 337.32,290.04 338.94,290.26 340.57,290.48 342.19,290.69 343.82,290.9 345.44,291.11 347.07,291.31 348.7,291.52 350.32,291.72 351.95,291.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.11\" y1=\"47.42\" x2=\"333.21\" y2=\"328.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.11\" y1=\"328.52\" x2=\"286.36\" y2=\"281.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.11\" y1=\"328.52\" x2=\"98.96\" y2=\"94.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.81\" y1=\"211.4\" x2=\"145.81\" y2=\"328.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.81\" y1=\"211.4\" x2=\"52.11\" y2=\"211.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"346.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"60.11\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"38.11\" y=\"344.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"137.81,328.52 137.81,320.52 145.81,320.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"52.11,219.4 60.11,219.4 60.11,211.4\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"286.36\" cy=\"281.67\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"293.36\" y=\"276.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">P(5, 1)</text><circle cx=\"98.96\" cy=\"94.27\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"106.96\" y=\"89.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">Q(1, 5)</text><circle cx=\"333.21\" cy=\"328.52\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"333.21\" y=\"346.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"52.11\" cy=\"47.42\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"38.11\" y=\"52.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><circle cx=\"145.81\" cy=\"211.4\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"153.81\" y=\"206.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"145.81\" cy=\"328.52\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"145.81\" y=\"346.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">A</text><circle cx=\"52.11\" cy=\"211.4\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"37.11\" y=\"216.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">B</text><circle cx=\"75.53\" cy=\"211.4\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"83.53\" y=\"203.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><circle cx=\"145.81\" cy=\"309.78\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"154.81\" y=\"322.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
          "caption": "第（3）问：$m=5$、$1<x<5$ 时，重叠部分四边形 $OGMH$ 的面积等于矩形减去两个直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "矩形 $OAMB$ 的边 $MA$ 与 $MB$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "重叠部分四边形 $OGMH$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "矩形在 $\\triangle OPQ$ 外部的两个直角三角形 $\\triangle OBG$ 和 $\\triangle OAH$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问解出 $M\\left(2,\\dfrac{3}{2}\\right)$ 和 $M'\\left(\\dfrac{3}{2},2\\right)$ 后没有检验 $PM$ 的长，错把两个点都写成了答案。",
        "第（3）问只讨论了 $1<x<5$ 的情形，忽略了点 $M$ 在 $0<x\\le 1$ 和 $x\\ge 5$ 时的分类说明，导致论证不严密。"
      ],
      "summary": "反比例函数压轴综合题：先从对称点发掘 $45^\\circ$ 等几何特征；动点面积问题按分界点分区表示面积，遇到 $x^2+y^2$ 与定积 $xy$ 就配成 $(x-y)^2+2xy$ 求最值。"
    },
    "25": {
      "answer": "（1）$AC^2=AD\\cdot AB$（证明见步骤）；（2）$AD=\\dfrac{9}{2}$（或 $4.5$）；（3）菱形 $ABCD$ 的边长为 $3\\sqrt{2}-1$",
      "knowledge": [
        {
          "name": "母子型相似三角形模型",
          "content": "共一个顶点且有一条公共边的两个三角形，若再有一对非公共角相等，则两三角形相似，公共边的平方等于它所在直线上两条线段的乘积（如 $AC^2=AD\\cdot AB$）。"
        },
        {
          "name": "等腰三角形三线合一与平方差公式",
          "content": "等腰三角形底边上的高平分底边；底边上任意一点分底边所得两段的积，等于半底平方减去该点到垂足距离的平方，再结合勾股定理等于腰的平方减该点到顶角顶点距离的平方。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACD=\\angle B$",
          "m": "加上公共角 $\\angle A$，可证 $\\triangle ACD\\sim\\triangle ABC$，这是三问共同的核心模型。",
          "at": [
            [
              1,
              "$\\because\\angle ACD=\\angle B$（已知）"
            ]
          ]
        },
        {
          "q": "在 $\\square ABCD$ 中",
          "m": "平行四边形对角相等（$\\angle A=\\angle C$）、对边相等（$AD=BC$），可把条件转到 $\\triangle BCF$ 中。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "$\\angle BFE=\\angle A$",
          "m": "等量代换得 $\\angle BFE=\\angle C$，再配公共角 $\\angle B$，套用第（1）问模型。",
          "at": [
            [
              2,
              "$\\because\\angle BFE=\\angle A$（已知）"
            ]
          ]
        },
        {
          "q": "$EF\\parallel AC$，$AC=2EF$",
          "m": "双向延长 $EF$ 交 $DA$、$DC$ 延长线于 $M$、$N$，构造平行四边形 $ACNE$，推出 $FN=FE$。",
          "at": [
            [
              3,
              "$\\because MN\\parallel AC$"
            ],
            [
              3,
              "$\\because AC=2EF$"
            ]
          ]
        },
        {
          "q": "$\\angle EDF=\\frac{1}{2}\\angle BAD$",
          "m": "菱形对角线 $AC$ 平分 $\\angle BAD$，故 $\\angle EDF=\\angle DAC=\\angle DMF$，套用第（1）问模型得 $DF^2=FE\\cdot MF$。",
          "at": [
            [
              4,
              "$\\because\\angle EDF=\\dfrac{1}{2}\\angle BAD$（已知）"
            ]
          ]
        },
        {
          "q": "$AE=1$，$DF=3$",
          "m": "由等腰三角形得 $AM=AE=1$，最后由 $DM^2=2DF^2$ 算出 $DM=3\\sqrt{2}$，减 $1$ 即得边长。",
          "at": [
            [
              3,
              "$\\therefore AM=AE=1$"
            ],
            [
              5,
              "代入 $DF=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "菱形 $ABCD$ 的边长",
          "m": "求出 $DM$ 后减去 $AM=1$ 即得菱形边长 $AD$。"
        }
      ],
      "idea": "第（1）问建立母子型相似模型 $AC^2=AD\\cdot AB$；第（2）问用平行四边形对角相等把 $\\angle A$ 换成 $\\angle C$ 直接套用模型；第（3）问双向延长 $EF$ 交 $DA$、$DC$ 的延长线于 $M$、$N$，构造等腰 $\\triangle DMN$ 和平行四边形 $ACNE$，得到 $FN=FE$ 和 $AM=AE=1$，再套用母子相似得 $DF^2=MF\\cdot FN$，最后作高 $DH\\perp MN$ 结合平方差公式与勾股定理推出 $DM^2=2DF^2$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ACD\\sim\\triangle ABC$，得出乘积式",
          "work": [
            "在 $\\triangle ACD$ 和 $\\triangle ABC$ 中",
            "$\\because\\angle ACD=\\angle B$（已知），$\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$（相似三角形的对应边成比例）",
            "$\\therefore AC^2=AD\\cdot AB$（交叉相乘）"
          ],
          "why": "要证乘积式 $AC^2=AD\\cdot AB$，先写成比例式 $\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$，就能看出需要证明 $\\triangle ACD\\sim\\triangle ABC$。"
        },
        {
          "title": "（2）转移等角，套用模型求 $AD$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore\\angle A=\\angle C$，$AD=BC$（平行四边形的对角相等，对边相等）",
            "$\\because\\angle BFE=\\angle A$（已知），$\\therefore\\angle BFE=\\angle C$（等量代换）",
            "在 $\\triangle BFE$ 和 $\\triangle BCF$ 中，$\\angle BFE=\\angle C$，$\\angle FBE=\\angle CBF$（公共角）",
            "$\\therefore\\triangle BFE\\sim\\triangle BCF$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BF}{BC}=\\dfrac{BE}{BF}$（相似三角形的对应边成比例），即 $BF^2=BE\\cdot BC$",
            "代入 $BF=3$，$BE=2$，得 $3^2=2\\cdot BC$",
            "$2BC=9$，$BC=\\dfrac{9}{2}$（两边都除以 $2$）",
            "$\\therefore AD=BC=\\dfrac{9}{2}$（或 $4.5$）"
          ],
          "why": "$\\angle A$ 不在含 $BF$、$BE$ 的三角形里，用平行四边形对角相等换成 $\\angle C$，就变成了第（1）问的母子型相似。"
        },
        {
          "title": "（3）双向延长 $EF$ 构造等腰 $\\triangle DMN$ 和平行四边形 $ACNE$",
          "work": [
            "延长 $FE$ 交 $DA$ 的延长线于点 $M$，延长 $EF$ 交 $DC$ 的延长线于点 $N$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AD=CD$，$AB\\parallel CD$，$\\angle BAC=\\angle DAC=\\angle DCA=\\dfrac{1}{2}\\angle BAD$（菱形的四条边相等，对边平行，对角线平分一组对角，等边对等角）",
            "$\\because MN\\parallel AC$（已知 $EF\\parallel AC$）",
            "$\\therefore\\angle AME=\\angle DAC$，$\\angle DNM=\\angle DCA$（两直线平行，同位角相等），$\\angle AEM=\\angle BAC$（两直线平行，内错角相等）",
            "$\\therefore\\angle AME=\\angle AEM$，$\\therefore AM=AE=1$（等角对等边）",
            "同时 $\\angle DMN=\\angle DNM$，$\\therefore DM=DN$（等角对等边）",
            "$\\because EN\\parallel AC$ 且 $AE\\parallel CN$（由 $AB\\parallel CD$ 得），$\\therefore$ 四边形 $ACNE$ 是平行四边形（两组对边分别平行的四边形是平行四边形）",
            "$\\therefore EN=AC$（平行四边形的对边相等）",
            "$\\because AC=2EF$，$\\therefore EN=2EF$，从而 $FN=EN-EF=EF$（图中红色双短刻度）"
          ],
          "why": "看见 $EF\\parallel AC$ 和 $AC=2EF$，把 $EF$ 延长到与菱形两边相交，一下子同时得到等腰 $\\triangle DMN$、$AM=AE=1$ 以及中点关系 $FN=EF$。"
        },
        {
          "title": "（3）套用第（1）问模型证相似，得 $DF^2=MF\\cdot FN$",
          "work": [
            "$\\because\\angle EDF=\\dfrac{1}{2}\\angle BAD$（已知），$\\angle DMF=\\angle DAC=\\dfrac{1}{2}\\angle BAD$（第 3 步已证）",
            "$\\therefore\\angle EDF=\\angle DMF$（图中蓝色角标）",
            "在 $\\triangle DFE$（图中橙色区域）和 $\\triangle MFD$ 中，$\\angle FDE=\\angle FMD$，$\\angle DFE=\\angle MFD$（公共角）",
            "$\\therefore\\triangle DFE\\sim\\triangle MFD$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{MF}=\\dfrac{FE}{FD}$（相似三角形的对应边成比例），即 $DF^2=FE\\cdot MF$",
            "由第 3 步知 $FE=FN$，$\\therefore DF^2=MF\\cdot FN$"
          ],
          "why": "把 $\\angle EDF=\\dfrac{1}{2}\\angle BAD$ 和 $\\angle DMF$ 对应起来，正是第（1）问的母子型相似，再把 $FE$ 换成 $FN$，就让 $MF$ 和 $FN$ 成为等腰三角形底边被点 $F$ 分成的两段。"
        },
        {
          "title": "（3）作高 $DH\\perp MN$，用勾股定理求 $DM$ 及菱形边长",
          "work": [
            "过点 $D$ 作 $DH\\perp MN$ 于点 $H$（图中绿色虚线）",
            "$\\because DM=DN$，$DH\\perp MN$，$\\therefore MH=NH$（等腰三角形三线合一）",
            "$\\because MF=ME+EF=ME+FN>FN$，$\\therefore$ 点 $F$ 在线段 $HN$ 上，从而 $MF=MH+FH$，$FN=NH-FH=MH-FH$",
            "$\\therefore MF\\cdot FN=(MH+FH)(MH-FH)=MH^2-FH^2$（平方差公式）",
            "在 $\\mathrm{Rt}\\triangle DMH$ 中，$MH^2=DM^2-DH^2$；在 $\\mathrm{Rt}\\triangle DFH$ 中，$FH^2=DF^2-DH^2$（勾股定理）",
            "$\\therefore MH^2-FH^2=(DM^2-DH^2)-(DF^2-DH^2)=DM^2-DF^2$",
            "结合第 4 步结论 $DF^2=MF\\cdot FN=MH^2-FH^2$，得 $DF^2=DM^2-DF^2$",
            "$\\therefore DM^2=2DF^2$（移项）",
            "代入 $DF=3$，得 $DM^2=2\\times 3^2=18$",
            "$\\therefore DM=\\sqrt{18}=3\\sqrt{2}$（$DM>0$）",
            "$\\therefore$ 菱形 $ABCD$ 的边长 $AD=DM-AM=3\\sqrt{2}-1$"
          ],
          "why": "在等腰三角形里看到底边两段的乘积 $MF\\cdot FN$，作底边上的高配合平方差公式和勾股定理，就能把 $MF\\cdot FN$ 直接转化成 $DM^2-DF^2$。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "$\\therefore$ 菱形 $ABCD$ 的边长 $AD=DM-AM=3\\sqrt{2}-1$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 330.89\"><polygon points=\"215,49.41 252.95,201.23 129.88,201.23\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"215,49.41 53.98,201.23 129.88,201.23\" fill=\"#2563eb\" fill-opacity=\"0.11\" stroke=\"none\"/><polygon points=\"91.93,165.45 215,281.48 338.07,165.45 215,49.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"91.93\" y1=\"165.45\" x2=\"338.07\" y2=\"165.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.88\" y1=\"201.23\" x2=\"252.95\" y2=\"201.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"49.41\" x2=\"129.88\" y2=\"201.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"49.41\" x2=\"252.95\" y2=\"201.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"91.93\" y1=\"165.45\" x2=\"53.98\" y2=\"201.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.98\" y1=\"201.23\" x2=\"129.88\" y2=\"201.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"338.07\" y1=\"165.45\" x2=\"376.02\" y2=\"201.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.95\" y1=\"201.23\" x2=\"376.02\" y2=\"201.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"49.41\" x2=\"215\" y2=\"201.23\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"215,193.23 223,193.23 223,201.23\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M220.34,70.76 A22,22 0 0,1 204.24,68.6\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M69.98,186.14 A22,22 0 0,1 75.98,201.23\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"189.42\" y1=\"196.23\" x2=\"189.42\" y2=\"206.23\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"193.42\" y1=\"196.23\" x2=\"193.42\" y2=\"206.23\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"312.49\" y1=\"196.23\" x2=\"312.49\" y2=\"206.23\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"316.49\" y1=\"196.23\" x2=\"316.49\" y2=\"206.23\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"91.93\" cy=\"165.45\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"76.93\" y=\"161.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><circle cx=\"215\" cy=\"281.48\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"215\" y=\"299.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><circle cx=\"338.07\" cy=\"165.45\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"353.07\" y=\"161.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><circle cx=\"215\" cy=\"49.41\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"215\" y=\"40.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><circle cx=\"129.88\" cy=\"201.23\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"116.88\" y=\"217.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><circle cx=\"252.95\" cy=\"201.23\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"262.95\" y=\"217.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><circle cx=\"53.98\" cy=\"201.23\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"38.98\" y=\"207.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">M</text><circle cx=\"376.02\" cy=\"201.23\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"391.02\" y=\"207.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">N</text><circle cx=\"215\" cy=\"201.23\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"215\" y=\"219.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">H</text></svg>",
          "caption": "第（3）问：双向延长 $EF$ 交 $DA$、$DC$ 的延长线于 $M$、$N$，并作高 $DH\\perp MN$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $AM$、$EM$、$CN$、$FN$，双短刻度表示 $EF=FN$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "等腰 $\\triangle DMN$ 底边上的高 $DH\\perp MN$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle DFE$，与由橙色和蓝色拼成的 $\\triangle MFD$ 相似"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的角 $\\angle EDF=\\angle DMF=\\dfrac{1}{2}\\angle BAD$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问求出 $DM=3\\sqrt{2}$ 后忘记减去 $AM=1$，把 $DM$ 直接当成了菱形边长。",
        "证明 $\\triangle DFE\\sim\\triangle MFD$ 时把对应顶点顺序写反，误把 $DE^2$ 当成 $FE\\cdot MF$。"
      ],
      "summary": "母子型相似压轴题：前两问的结论就是第三问的工具；见到与对角线平行且长为一半的线段，延长交两边构造平行四边形和等腰三角形，再结合高线与平方差公式求解。"
    }
  }
};
