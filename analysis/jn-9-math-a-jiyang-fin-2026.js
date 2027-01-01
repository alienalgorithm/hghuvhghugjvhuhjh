/* 2026 年 1 月济南市济阳区九年级（上）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-jiyang-fin-2026"] = { q: {
  "1": {
    "answer": "A",
    "knowledge": [
      {
        "name": "几何体的主视图",
        "content": "主视图是从几何体的正面正对着观察所看到的平面图形。看主视图时，先数从左到右一共有几列，再看每一列最高有几层（也就是能看到几个上下叠放的正方形）。题目让我们选或画从正面看到的图形时用。"
      }
    ],
    "keys": [
      {
        "q": "$5$ 个相同的小正方块",
        "m": "看题图中的立体图：底下一层放了 $4$ 个（前排左、中两个，后排中、右两个），后排中间上面还叠了 $1$ 个。",
        "at": [
          [
            1,
            "只有前排左边 $1$ 个小正方块"
          ],
          [
            1,
            "后排中间上下叠了 $2$ 个"
          ]
        ]
      },
      {
        "q": "箭头标明的“正面”方向",
        "src": "题图",
        "m": "按“正面”箭头指的方向平视过去，左边是左列，中间是中列，右边是右列。",
        "at": [
          [
            1,
            "从正面平视过去，从左到右共有 $3$ 列"
          ]
        ]
      },
      {
        "goal": true,
        "q": "主视图",
        "m": "根据从左到右每列的最高层数，选出对应的平面图形。"
      }
    ],
    "idea": "按“正面”方向把立体图形分成左、中、右三列，分别数出每一列最高有几层，再对照选项。",
    "steps": [
      {
        "title": "确定列数和每一列的最高层数",
        "work": [
          "从正面平视过去，从左到右共有 $3$ 列",
          "左列：只有前排左边 $1$ 个小正方块，最高 $1$ 层",
          "中列：前排中间有 $1$ 个，后排中间上下叠了 $2$ 个，被挡住的不影响总高度，最高 $2$ 层",
          "右列：只有后排右边 $1$ 个小正方块，最高 $1$ 层"
        ],
        "why": "从正面看只看左右位置和上下高度，前后的小正方块在同列里重合，看最高的那一摞就行。"
      },
      {
        "title": "画出轮廓并确定选项",
        "work": [
          "从左到右三列的层数依次是 $1$、$2$、$1$",
          "底层排成一行的 $3$ 个正方形，中间一列正方形的上方再叠放 $1$ 个正方形，对应选项 A"
        ],
        "why": "把每一列最高层数拼起来，就是主视图的形状。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "底层排成一行的 $3$ 个正方形，中间一列正方形的上方再叠放 $1$ 个正方形"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "从左到右有 $3$ 列，层数依次是 $1$、$2$、$1$，正是从正面看到的图形。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "B 图是从左面看到的图形（左视图）：后排在左最高 $2$ 层，前排在右最高 $1$ 层。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "C 图是从上面看到的图形（俯视图）：后排在中、右两列，前排在左、中两列。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "D 图是从右面看到的图形（右视图）：前排在左最高 $1$ 层，后排在右最高 $2$ 层。"
      }
    ],
    "pitfalls": [
      "把主视图和左视图、俯视图混淆，没有按题图中“正面”箭头指的方向去看，会错选 B 或 C。"
    ],
    "summary": "找主视图：正对“正面”箭头数清从左到右有几列，再逐列数最高层数。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "抛物线的平移规律",
        "content": "抛物线 $y=a(x-h)^2+k$ 向左平移 $m$ 个单位时，括号里的 $x$ 换成 $x+m$；向右平移 $m$ 个单位时，$x$ 换成 $x-m$。向上平移 $n$ 个单位时，式子末尾加 $n$；向下平移 $n$ 个单位时，式子末尾减 $n$。一句话记：左右平移改括号里面（左加右减），上下平移改括号外面（上加下减）。"
      }
    ],
    "keys": [
      {
        "q": "$y=3x^2$",
        "m": "平移不改变抛物线的开口大小和方向，平移后的二次项系数仍然是 $3$。",
        "at": [
          [
            1,
            "将 $y=3x^2$ 向左平移 $3$ 个单位"
          ]
        ]
      },
      {
        "q": "向左平移 $3$ 个单位",
        "m": "左右平移改自变量 $x$，向左平移把 $x$ 换成 $x+3$。",
        "at": [
          [
            1,
            "把 $x$ 换成 $x+3$，得到 $y=3(x+3)^2$"
          ]
        ]
      },
      {
        "q": "向下平移 $4$ 个单位",
        "m": "上下平移改式子末尾的常数项，向下平移在末尾减 $4$。",
        "at": [
          [
            2,
            "在式子末尾减 $4$，得到 $y=3(x+3)^2-4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "得到的解析式",
        "m": "按先左移再下移的顺序写出平移后的表达式。"
      }
    ],
    "idea": "分两步平移：先处理向左平移 $3$ 个单位，再处理向下平移 $4$ 个单位。",
    "steps": [
      {
        "title": "向左平移 $3$ 个单位",
        "work": [
          "将 $y=3x^2$ 向左平移 $3$ 个单位",
          "把 $x$ 换成 $x+3$，得到 $y=3(x+3)^2$（左右平移规律：左加右减）"
        ],
        "why": "左右平移只改变自变量 $x$，先完成横向平移不容易把符号写错。"
      },
      {
        "title": "再向下平移 $4$ 个单位",
        "work": [
          "将 $y=3(x+3)^2$ 向下平移 $4$ 个单位",
          "在式子末尾减 $4$，得到 $y=3(x+3)^2-4$（上下平移规律：上加下减）"
        ],
        "why": "向下平移时，抛物线上每个点的纵坐标都减少 $4$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$y=3(x+3)^2-4$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "括号里写成了 $x-3$，把“向左平移”错记成“左减”，$x-3$ 对应的是向右平移 $3$ 个单位。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "末尾写成了 $+4$，把“向下平移”错写成加 $4$，$+4$ 对应的是向上平移 $4$ 个单位。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "括号里 $x+3$ 表示向左平移 $3$ 个单位，末尾 $-4$ 表示向下平移 $4$ 个单位。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "左右和上下的方向都写反了，表示向右平移 $3$ 个单位、向上平移 $4$ 个单位。"
      }
    ],
    "check": "用顶点验一遍：原抛物线 $y=3x^2$ 的顶点是 $(0,0)$，向左平移 $3$ 个单位、再向下平移 $4$ 个单位后顶点变为 $(-3,-4)$。由顶点式 $y=3(x+3)^2-4$ 读出的顶点正好是 $(-3,-4)$，正确。",
    "pitfalls": [
      "把“左加右减”记成“左减右加”，写出 $y=3(x-3)^2-4$，会错选 A。拿顶点 $(0,0)$ 移到 $(-3,-4)$ 检验一下就能避免。"
    ],
    "summary": "抛物线平移：把 $x$ 改在平方里面（左加右减），把常数改在平方外面（上加下减），再用顶点核对。"
  },
  "3": {
    "answer": "D",
    "knowledge": [
      {
        "name": "一元二次方程根的判别式",
        "content": "一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）的根的判别式是 $\\Delta=b^2-4ac$。当 $\\Delta\\ge 0$ 时，方程有实数根（$\\Delta>0$ 有两个不相等的实数根，$\\Delta=0$ 有两个相等的实数根）；当 $\\Delta<0$ 时，方程没有实数根。使用前必须先把方程化成右边为 $0$ 的一般形式。"
      }
    ],
    "keys": [
      {
        "q": "$x^2+3x=-m$",
        "m": "右边不是 $0$，先移项化成一般形式 $x^2+3x+m=0$，再读出 $a$、$b$、$c$。",
        "at": [
          [
            1,
            "将方程 $x^2+3x=-m$ 移项，得 $x^2+3x+m=0$"
          ]
        ]
      },
      {
        "q": "有实数根",
        "m": "“有实数根”包含有两个相等实数根和两个不相等实数根两种情况，所以判别式 $\\Delta\\ge 0$（别漏掉等号）。",
        "at": [
          [
            2,
            "$\\because$ 方程有实数根"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的值可能是",
        "m": "先求出 $m$ 的取值范围，再在四个选项里找落在这个范围内的数。"
      }
    ],
    "idea": "先把方程化成一般形式，再由判别式 $\\Delta\\ge 0$ 列不等式求出 $m$ 的范围，最后对照选项。",
    "steps": [
      {
        "title": "把方程化成一般形式",
        "work": [
          "将方程 $x^2+3x=-m$ 移项，得 $x^2+3x+m=0$",
          "其中 $a=1$，$b=3$，$c=m$"
        ],
        "why": "判别式公式 $b^2-4ac$ 里的 $c$ 必须是右边化为 $0$ 之后的常数项。"
      },
      {
        "title": "用判别式求 $m$ 的取值范围",
        "work": [
          "$\\because$ 方程有实数根",
          "$\\therefore\\Delta=b^2-4ac\\ge 0$（一元二次方程有实数根的条件）",
          "$3^2-4\\times 1\\times m\\ge 0$（代入 $a=1$，$b=3$，$c=m$）",
          "$9-4m\\ge 0$",
          "$-4m\\ge -9$（移项）",
          "$m\\le\\dfrac{9}{4}=2.25$（两边都除以 $-4$，不等号方向改变）",
          "四个选项里只有 $2\\le 2.25$，选 D"
        ],
        "why": "求出 $m$ 的上限是 $2.25$，就能逐个检验四个选项。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$m\\le\\dfrac{9}{4}=2.25$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$5>2.25$，代入得 $\\Delta=9-20=-11<0$，方程没有实数根。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$4>2.25$，代入得 $\\Delta=9-16=-7<0$，方程没有实数根。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$3>2.25$，代入得 $\\Delta=9-12=-3<0$，方程没有实数根。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$2\\le 2.25$，此时方程为 $x^2+3x+2=0$，即 $(x+1)(x+2)=0$，有两个实数根 $x_1=-1$，$x_2=-2$。"
      }
    ],
    "pitfalls": [
      "不移项就直接把等号右边的 $-m$ 当成 $c$，写出 $9+4m\\ge 0$，会错算出 $m\\ge -2.25$，误以为四个选项都对。",
      "不等式 $-4m\\ge -9$ 两边除以 $-4$ 时忘记把“$\\ge$”改成“$\\le$”，也会算反范围。"
    ],
    "summary": "判断一元二次方程有无实数根：先移项把右边变成 $0$，再列出 $\\Delta=b^2-4ac\\ge 0$ 解不等式。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "圆的切线的性质",
        "content": "圆的切线垂直于经过切点的半径。题目出现圆的切线和切点时，把圆心和切点连起来，就能得到一个 $90^\\circ$ 的直角。"
      },
      {
        "name": "平行线的性质",
        "content": "两直线平行，内错角相等，同旁内角互补。题目说两条光线互相平行时，用平行线把已知角转移到要求的角旁边。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle DOB=23.5^\\circ$",
        "m": "和 $\\angle POD$ 相邻，两个角合起来正好是 $\\angle POB$。",
        "at": [
          [
            1,
            "$\\because\\angle POD=36.5^\\circ$，$\\angle DOB=23.5^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle POD=36.5^\\circ$",
        "m": "加上 $\\angle DOB=23.5^\\circ$ 凑成整角 $60^\\circ$。",
        "at": [
          [
            1,
            "$\\because\\angle POD=36.5^\\circ$，$\\angle DOB=23.5^\\circ$"
          ]
        ]
      },
      {
        "q": "太阳光线 $BM$ 所在直线经过地心 $O$",
        "m": "说明点 $O$、$B$、$M$ 在同一条直线上，直线 $OB$ 就是直线 $BM$。",
        "at": [
          [
            2,
            "$\\because PN\\parallel BM$，且点 $O$、$B$、$M$ 在同一条直线上"
          ]
        ]
      },
      {
        "q": "平行于 $BM$ 的光线 $PN$",
        "m": "有 $PN\\parallel OB$，就能通过同旁内角互补求出 $\\angle OPN$。",
        "at": [
          [
            2,
            "$\\because PN\\parallel BM$，且点 $O$、$B$、$M$ 在同一条直线上"
          ]
        ]
      },
      {
        "q": "$\\odot O$ 的切线 $PQ$",
        "m": "切线垂直于过切点 $P$ 的半径 $OP$，所以 $\\angle OPQ=90^\\circ$。",
        "at": [
          [
            3,
            "$\\because PQ$ 是 $\\odot O$ 的切线，点 $P$ 是切点"
          ]
        ]
      },
      {
        "goal": true,
        "q": "太阳高度角 $\\angle NPQ$",
        "m": "求出 $\\angle OPN$ 再减去直角 $\\angle OPQ$，就是 $\\angle NPQ$。"
      }
    ],
    "idea": "先把两个已知角加起来得到 $\\angle POB=60^\\circ$，再利用太阳光线平行求出 $\\angle OPN$，最后结合切线垂直半径减去 $90^\\circ$。",
    "steps": [
      {
        "title": "求 $\\angle POB$ 的度数",
        "work": [
          "$\\because\\angle POD=36.5^\\circ$，$\\angle DOB=23.5^\\circ$",
          "$\\therefore\\angle POB=\\angle POD+\\angle DOB=36.5^\\circ+23.5^\\circ=60^\\circ$"
        ],
        "why": "$36.5^\\circ$ 和 $23.5^\\circ$ 合在一起正好是 $60^\\circ$，而 $\\angle POB$ 夹在半径 $OP$ 和太阳光线 $OB$ 之间。"
      },
      {
        "title": "利用平行线求 $\\angle OPN$",
        "work": [
          "$\\because PN\\parallel BM$，且点 $O$、$B$、$M$ 在同一条直线上",
          "$\\therefore PN\\parallel OB$",
          "$\\therefore\\angle OPN+\\angle POB=180^\\circ$（两直线平行，同旁内角互补）",
          "$\\therefore\\angle OPN=180^\\circ-60^\\circ=120^\\circ$（代入 $\\angle POB=60^\\circ$）"
        ],
        "why": "光线 $PN$ 和光线 $OB$ 平行，它们被半径 $OP$ 所截，正好形成一对同旁内角。"
      },
      {
        "title": "利用切线性质求 $\\angle NPQ$",
        "work": [
          "$\\because PQ$ 是 $\\odot O$ 的切线，点 $P$ 是切点",
          "$\\therefore OP\\perp PQ$（圆的切线垂直于经过切点的半径）",
          "$\\therefore\\angle OPQ=90^\\circ$",
          "$\\therefore\\alpha=\\angle NPQ=\\angle OPN-\\angle OPQ=120^\\circ-90^\\circ=30^\\circ$"
        ],
        "why": "切线 $PQ$ 在 $\\angle OPN$ 的内部，用 $\\angle OPN$ 减去 $\\angle OPQ$ 就剩下要求的角 $\\alpha$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore\\alpha=\\angle NPQ=\\angle OPN-\\angle OPQ=120^\\circ-90^\\circ=30^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$36.5^\\circ$ 是当地纬度 $\\angle POD$ 的度数，直接当成了太阳高度角。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $36.5^\\circ+23.5^\\circ$ 错算成 $55^\\circ$，再用 $90^\\circ-55^\\circ$ 会错得 $35^\\circ$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$\\angle POB=60^\\circ$，由平行线和切线垂直半径得到 $\\alpha=120^\\circ-90^\\circ=30^\\circ$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$23.5^\\circ$ 是南回归线的纬度 $\\angle DOB$，不是点 $P$ 处的太阳高度角。"
      }
    ],
    "check": "换一种看法验一遍：在题图中切线 $PQ$ 与光线 $BM$ 交于点 $Q$，在直角三角形 $OPQ$ 中，$\\angle OPQ=90^\\circ$，$\\angle POQ=60^\\circ$，所以 $\\angle OQP=90^\\circ-60^\\circ=30^\\circ$。因为 $PN\\parallel OQ$，由内错角相等得 $\\angle NPQ=\\angle OQP=30^\\circ$，一致。",
    "pitfalls": [
      "忘记切线垂直于过切点的半径，直接把 $\\angle POB=60^\\circ$ 当成答案，或者误把 $\\angle POD$ 和 $\\angle DOB$ 相减。"
    ],
    "summary": "有圆的切线和平行的光线时，先标出切线与半径成的 $90^\\circ$ 角，再用平行线转移角度。"
  },
  "5": {
    "answer": "A",
    "knowledge": [
      {
        "name": "锐角的正切定义",
        "content": "在直角三角形中，一个锐角的正切（$\\tan$）等于这个角的对边与邻边的比。如果所求角所在的直角三角形边长不知道，就用平行线把这个角转移到一个边长已知的直角三角形里。"
      }
    ],
    "keys": [
      {
        "q": "$6$ 个全等的小正方形",
        "m": "每个小正方形的边长都相等，且竖直边与水平边互相垂直，边长可以设为同一个字母 $a$。",
        "at": [
          [
            1,
            "设每个小正方形的边长为 $a$（$a>0$）"
          ]
        ]
      },
      {
        "q": "边 $AC$ 与小正方形竖直边重合，边 $AB$ 经过顶点 $E$ 和 $F$",
        "src": "题图",
        "m": "小正方形的竖直边 $EG$ 平行于 $AC$，且 $E$、$G$、$F$ 围成一个两直角边分别是 $a$ 和 $2a$ 的直角三角形。",
        "at": [
          [
            1,
            "$\\because$ 小正方形的竖直边 $EG$ 与 $AC$ 平行"
          ],
          [
            2,
            "图中 $EG$ 是一条小正方形的边，$GF$ 是两条小正方形的边连在一起"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\tan A$ 的值",
        "m": "把 $\\angle A$ 换成相等的 $\\angle GEF$，在直角三角形 $EFG$ 中算对边比邻边。"
      }
    ],
    "idea": "题图没有给出 $\\triangle ABC$ 的边长，但是边 $AB$ 经过小正方形的顶点 $E$ 和 $F$。用平行线把 $\\angle A$ 移到小正方形构成的直角三角形 $EFG$ 里，就能直接算正切。",
    "steps": [
      {
        "title": "找与 $\\angle A$ 相等的角",
        "work": [
          "设每个小正方形的边长为 $a$（$a>0$）",
          "把点 $E$ 正下方、点 $F$ 正左方的小正方形公共顶点记作点 $G$（图中红色点 $G$）",
          "$\\because$ 小正方形的竖直边 $EG$ 与 $AC$ 平行",
          "$\\therefore\\angle GEF=\\angle A$（两直线平行，同位角相等）"
        ],
        "why": "$\\triangle ABC$ 的边长没给，而线段 $EF$ 在斜边 $AB$ 上，构造含 $EF$ 的直角三角形才能利用小正方形的边长。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle EFG$ 中求正切",
        "work": [
          "图中 $EG$ 是一条小正方形的边，$GF$ 是两条小正方形的边连在一起",
          "$\\therefore EG=a$（图中红色实线），$GF=2a$（图中蓝色实线），$\\angle EGF=90^\\circ$",
          "在 $\\mathrm{Rt}\\triangle EFG$ 中，$\\tan\\angle GEF=\\dfrac{GF}{EG}=\\dfrac{2a}{a}=2$（正切等于对边比邻边）",
          "$\\therefore\\tan A=\\tan\\angle GEF=2$"
        ],
        "why": "$\\angle GEF$ 的对边是水平线段 $GF$，邻边是竖直线段 $EG$，两段长度的比值约去 $a$ 就得到数字。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\tan A=\\tan\\angle GEF=2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$\\angle A=\\angle GEF$，对边 $GF=2a$，邻边 $EG=a$，所以 $\\tan A=2$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把对边和邻边写反，算成了 $\\dfrac{EG}{GF}=\\dfrac{1}{2}$，$\\dfrac{1}{2}$ 其实是 $\\tan B$ 的值。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "数错了横向的格数，把中间一排的 $3$ 个正方形宽度全部算成 $GF$ 的长，而 $GF$ 只占右边 $2$ 格。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "既数错了横向格数（当成 $3$ 格），又把对边和邻边写反了。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 260\"><polygon points=\"132,88 132,128 212,128\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"52,208 92,208 92,168 52,168\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"92,208 132,208 132,168 92,168\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"92,168 132,168 132,128 92,128\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"132,168 172,168 172,128 132,128\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"172,168 212,168 212,128 172,128\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"92,128 132,128 132,88 92,88\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52\" y1=\"48\" x2=\"52\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52\" y1=\"208\" x2=\"372\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52\" y1=\"48\" x2=\"372\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132\" y1=\"88\" x2=\"132\" y2=\"128\" stroke=\"#e11d48\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132\" y1=\"128\" x2=\"212\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"132,119 141,119 141,128\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M71.68,57.84 A22,22 0 0,1 52,70\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M148.1,96.05 A18,18 0 0,1 132,106\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"52\" cy=\"48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36\" y=\"44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"372\" cy=\"208\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378\" y=\"213\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"52\" cy=\"208\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36\" y=\"220\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"132\" cy=\"88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"136\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"212\" cy=\"128\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217\" y=\"120\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"132\" cy=\"128\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"116\" y=\"142\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"118\" y=\"112\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">a</text><text x=\"182\" y=\"144\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">2a</text></svg>",
        "caption": "标出公共顶点 $G$，在 $\\mathrm{Rt}\\triangle EFG$ 中用 $\\angle GEF$ 代替 $\\angle A$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "邻边 $EG=a$，与 $AC$ 平行"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "对边 $GF=2a$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的同位角 $\\angle A=\\angle GEF$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "直角三角形 $EFG$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $\\tan A$ 算成 $\\dfrac{1}{2}$，是把 $\\angle A$ 的对边和邻边弄反了。先指着 $\\angle GEF$ 看清对边是横着的 $GF$，邻边是竖着的 $EG$。"
    ],
    "summary": "网格或小正方形里求三角函数值：沿着斜线找两个格点，围出直角三角形，用平行线转移角再算边长之比。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "光的反射与三角形相似",
        "content": "光射到平面镜上发生反射时，反射角等于入射角，所以入射光线和反射光线与镜面所成的两个锐角也相等。当两侧都有与镜面垂直的线段时，可以由两角分别相等证明两个直角三角形相似，再用对应边成比例求高度或距离。"
      }
    ],
    "keys": [
      {
        "q": "距离墙（$OC$）$8$ 米的 $N$ 点处",
        "m": "$ON=8$ 米，是点 $N$ 到墙脚点 $O$ 的总距离。",
        "at": [
          [
            1,
            "$\\because ON=8$，$BN=2$"
          ]
        ]
      },
      {
        "q": "离 $N$ 点 $2$ 米的 $B$ 点处",
        "m": "题图中点 $B$ 在 $O$ 和 $N$ 之间，所以 $BN=2$ 米，$OB=ON-BN=6$ 米。",
        "at": [
          [
            1,
            "$\\because ON=8$，$BN=2$"
          ],
          [
            3,
            "$\\dfrac{OA}{1.5}=\\dfrac{6}{2}$"
          ]
        ]
      },
      {
        "q": "经过点 $B$ 处的平面镜反射",
        "m": "由光的反射规律，光线与水平地面所成的两个角相等，即 $\\angle ABO=\\angle MBN$。",
        "at": [
          [
            2,
            "$\\because$ 反射角等于入射角，$\\angle ABO$ 与 $\\angle MBN$ 分别是反射角和入射角的余角"
          ]
        ]
      },
      {
        "q": "发光点 $M$ 距离地面 $1.5$ 米",
        "m": "$MN=1.5$ 米且 $MN\\perp ON$。",
        "at": [
          [
            2,
            "$\\because$ 墙 $OC$ 和 $MN$ 都垂直于地面 $ON$"
          ],
          [
            3,
            "$\\dfrac{OA}{1.5}=\\dfrac{6}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $A$ 的坐标",
        "m": "点 $A$ 在 $y$ 轴正半轴上，横坐标是 $0$，纵坐标是 $OA$ 的长。"
      }
    ],
    "idea": "先用 $ON-BN$ 算出 $OB$，再证 $\\triangle AOB\\sim\\triangle MNB$，用对应边成比例算出 $OA$，最后按 $y$ 轴上的点写出点 $A$ 的坐标。",
    "steps": [
      {
        "title": "先求线段 $OB$ 的长",
        "work": [
          "$\\because ON=8$，$BN=2$，且点 $B$ 在线段 $ON$ 上",
          "$\\therefore OB=ON-BN=8-2=6$（米）"
        ],
        "why": "$\\triangle AOB$ 里需要用到直角边 $OB$，题目给的是 $ON$ 和 $BN$，相减就得到 $OB$。"
      },
      {
        "title": "证明 $\\triangle AOB$ 和 $\\triangle MNB$ 相似",
        "work": [
          "$\\because$ 墙 $OC$ 和 $MN$ 都垂直于地面 $ON$",
          "$\\therefore\\angle AOB=\\angle MNB=90^\\circ$（垂直的定义）",
          "$\\because$ 反射角等于入射角，$\\angle ABO$ 与 $\\angle MBN$ 分别是反射角和入射角的余角",
          "$\\therefore\\angle ABO=\\angle MBN$（等角的余角相等）",
          "$\\therefore\\triangle AOB\\sim\\triangle MNB$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个直角三角形里再有一对锐角相等，就能把已知边 $MN$、$NB$、$OB$ 和要求的边 $OA$ 联系起来。"
      },
      {
        "title": "列比例式求 $OA$ 并写点 $A$ 的坐标",
        "work": [
          "$\\because\\triangle AOB\\sim\\triangle MNB$",
          "$\\therefore\\dfrac{OA}{MN}=\\dfrac{OB}{NB}$（相似三角形的对应边成比例）",
          "$\\dfrac{OA}{1.5}=\\dfrac{6}{2}$（代入 $MN=1.5$，$OB=6$，$NB=2$）",
          "$\\dfrac{OA}{1.5}=3$",
          "$OA=3\\times 1.5=4.5$（米）",
          "$\\because$ 点 $A$ 在 $y$ 轴正半轴上",
          "$\\therefore$ 点 $A$ 的坐标为 $(0,4.5)$"
        ],
        "why": "点 $A$ 在 $y$ 轴上，写坐标时横坐标在前是 $0$，纵坐标在后是 $4.5$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 点 $A$ 的坐标为 $(0,4.5)$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把横坐标和纵坐标写反了，$(4.5,0)$ 在 $x$ 轴上，而点 $A$ 在 $y$ 轴上。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "只算出了相似比 $\\dfrac{OB}{NB}=3$，漏乘了 $MN=1.5$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "算出 $OA=4.5$，点 $A$ 在 $y$ 轴正半轴上，坐标是 $(0,4.5)$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "误把 $ON=8$ 当成 $OB$，算成 $1.5\\times\\dfrac{8}{2}=6$，忘记减去 $BN=2$。"
      }
    ],
    "pitfalls": [
      "直接拿 $8$ 除以 $2$ 再乘 $1.5$ 得 $6$，忘记 $8$ 米是人到墙的总距离 $ON$，不是镜子到墙的距离 $OB$，会错选 D。",
      "算出 $OA=4.5$ 后随手把 $4.5$ 写在前面选 $(4.5,0)$，错选 A。"
    ],
    "summary": "平面镜测高问题：先确认镜子到两侧的水平距离，证两个直角三角形相似列比例，最后看清点在 $x$ 轴还是 $y$ 轴。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "正六边形的性质",
        "content": "正六边形的中心到六个顶点的连线，把正六边形分成 $6$ 个全等的等边三角形，每条半径都等于边长，每个中心角都是 $60^\\circ$，边心距就是等边三角形的高（等于边长的 $\\dfrac{\\sqrt{3}}{2}$ 倍）。"
      },
      {
        "name": "扇形的面积公式",
        "content": "圆心角为 $n^\\circ$、半径为 $R$ 的扇形面积为 $S=\\dfrac{n\\pi R^2}{360}$。已知扇形圆心角和半径求面积时用。"
      },
      {
        "name": "割补法求重叠部分面积",
        "content": "当一个定角绕正多边形中心旋转时，通过证明被转出和转入的两个小三角形全等，可以把不规则的重叠部分拼成规则的几个中心三角形，面积不随旋转位置改变。"
      }
    ],
    "keys": [
      {
        "q": "正六边形 $ABCDEF$ 的中心 $O$",
        "m": "连接中心 $O$ 与各个顶点，分成 $6$ 个全等的等边三角形，每个中心角是 $60^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 正六边形 $ABCDEF$ 的中心是 $O$"
          ],
          [
            3,
            "$\\angle FOE=\\angle EOD=60^\\circ$"
          ]
        ]
      },
      {
        "q": "$AB=2$",
        "m": "等边三角形的边长是 $2$，可以算出边心距和每个等边三角形的面积。",
        "at": [
          [
            1,
            "边心距 $h=\\sqrt{2^2-1^2}=\\sqrt{3}$"
          ],
          [
            4,
            "$\\because S_{\\triangle OFE}=S_{\\triangle OED}=\\dfrac{1}{2}\\times 2\\times\\sqrt{3}=\\sqrt{3}$"
          ]
        ]
      },
      {
        "q": "$OP$ 等于正六边形 $ABCDEF$ 的边心距的 $2$ 倍",
        "m": "扇形半径 $OP=2\\sqrt{3}$，比正六边形的半径 $2$ 大，所以正六边形落在扇形圆弧的里面。",
        "at": [
          [
            2,
            "扇形半径 $R=OP=2\\sqrt{3}$"
          ]
        ]
      },
      {
        "q": "$\\angle POQ=120^\\circ$",
        "m": "一方面用来算扇形面积，另一方面因为 $120^\\circ=60^\\circ+60^\\circ=\\angle FOD$，可以证一对三角形全等。",
        "at": [
          [
            2,
            "$S_{\\text{扇形}POQ}=\\dfrac{120\\times\\pi\\times(2\\sqrt{3})^2}{360}=\\dfrac{1}{3}\\pi\\times 12=4\\pi$"
          ],
          [
            3,
            "$\\because\\angle POQ=120^\\circ$，$\\angle FOD=\\angle FOE+\\angle EOD=120^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "阴影部分的面积",
        "m": "用扇形 $POQ$ 的面积减去扇形与正六边形重叠部分的面积。"
      }
    ],
    "idea": "先求正六边形的边心距和扇形 $POQ$ 的面积；再连 $OF$、$OE$、$OD$，证明多出来的一块三角形和少掉的一块三角形全等，把重叠部分面积转化为两个等边三角形的面积，最后相减。",
    "steps": [
      {
        "title": "求正六边形的边心距",
        "work": [
          "$\\because$ 正六边形 $ABCDEF$ 的中心是 $O$，$AB=2$",
          "$\\therefore$ 每个中心三角形（如 $\\triangle OED$）都是边长为 $2$ 的等边三角形",
          "等边三角形的高把底边 $2$ 平分成两段长 $1$ 的线段（等腰三角形三线合一）",
          "$\\therefore$ 正六边形的边心距 $h=\\sqrt{2^2-1^2}=\\sqrt{3}$（勾股定理）"
        ],
        "why": "题目说扇形半径 $OP$ 是边心距的 $2$ 倍，必须先算出边心距。"
      },
      {
        "title": "求扇形 $POQ$ 的面积",
        "work": [
          "扇形半径 $R=OP=2\\sqrt{3}$",
          "$S_{\\text{扇形}POQ}=\\dfrac{120\\times\\pi\\times(2\\sqrt{3})^2}{360}=\\dfrac{1}{3}\\pi\\times 12=4\\pi$（扇形面积公式）"
        ],
        "why": "阴影部分等于扇形 $POQ$ 去掉里面与正六边形重叠的那一块，先算大扇形的面积。"
      },
      {
        "title": "证明 $\\triangle OFM\\cong\\triangle ODN$",
        "work": [
          "记 $OP$ 交 $FE$ 于点 $M$，$OQ$ 交 $CD$ 于点 $N$，连接 $OF$（图中红色虚线）、$OE$（图中绿色虚线）、$OD$（图中蓝色虚线）",
          "$\\because\\triangle OFE$、$\\triangle OED$、$\\triangle ODC$ 都是等边三角形",
          "$\\therefore OF=OD=2$，$\\angle OFM=\\angle ODN=60^\\circ$，$\\angle FOE=\\angle EOD=60^\\circ$（等边三角形的三条边相等，三个内角都是 $60^\\circ$）",
          "$\\because\\angle POQ=120^\\circ$，$\\angle FOD=\\angle FOE+\\angle EOD=120^\\circ$",
          "$\\therefore\\angle FOD=\\angle MON$",
          "$\\therefore\\angle FOD-\\angle MOD=\\angle MON-\\angle MOD$（都减去公共角 $\\angle MOD$）",
          "即 $\\angle FOM=\\angle DON$",
          "$\\therefore\\triangle OFM\\cong\\triangle ODN$（ASA）"
        ],
        "why": "重叠部分 $OMEDN$ 是不规则五边形，把 $\\triangle ODN$（蓝色填充）补到 $\\triangle OFM$（红色填充）的位置，就能凑成两个完整的等边三角形。"
      },
      {
        "title": "求重叠部分面积与阴影面积",
        "work": [
          "$\\because\\triangle OFM\\cong\\triangle ODN$",
          "$\\therefore S_{\\triangle OFM}=S_{\\triangle ODN}$（全等三角形的面积相等）",
          "$\\therefore S_{\\text{重叠}}=S_{\\triangle OME}+S_{\\triangle OED}+S_{\\triangle ODN}=S_{\\triangle OME}+S_{\\triangle OFM}+S_{\\triangle OED}=S_{\\triangle OFE}+S_{\\triangle OED}$",
          "$\\because S_{\\triangle OFE}=S_{\\triangle OED}=\\dfrac{1}{2}\\times 2\\times\\sqrt{3}=\\sqrt{3}$",
          "$\\therefore S_{\\text{重叠}}=\\sqrt{3}+\\sqrt{3}=2\\sqrt{3}$",
          "$\\therefore S_{\\text{阴影}}=S_{\\text{扇形}POQ}-S_{\\text{重叠}}=4\\pi-2\\sqrt{3}$"
        ],
        "why": "面积转化完成后，直接用扇形面积减去两个等边三角形的面积就是阴影面积。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore S_{\\text{阴影}}=S_{\\text{扇形}POQ}-S_{\\text{重叠}}=4\\pi-2\\sqrt{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把扇形半径误当成正六边形的半径 $2$，算成扇形面积 $\\dfrac{1}{3}\\pi\\times 2^2=\\dfrac{4}{3}\\pi$，漏看了“边心距的 $2$ 倍”。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "扇形面积是 $4\\pi$，重叠面积等于正六边形面积的 $\\dfrac{1}{3}$ 即 $2\\sqrt{3}$，差为 $4\\pi-2\\sqrt{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把重叠部分当成了只有 $1$ 个等边三角形（$\\sqrt{3}$），漏算了另一个等边三角形。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把边心距错算成 $2$，得到 $OP=4$，算出了错误的扇形面积 $\\dfrac{16}{3}\\pi$ 和错误的重叠面积。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 334.92\"><polygon points=\"67.15,216.06 71.85,223.16 76.91,230 82.32,236.56 88.07,242.84 94.14,248.8 100.52,254.44 107.18,259.74 114.11,264.68 121.28,269.25 128.69,273.44 136.3,277.24 144.11,280.63 152.08,283.61 160.2,286.17 168.44,288.3 176.77,290 185.19,291.26 193.66,292.07 202.16,292.44 210.67,292.37 219.17,291.85 227.62,290.89 236.02,289.48 244.32,287.64 252.52,285.37 260.59,282.67 268.51,279.55 276.26,276.02 283.8,272.09 291.14,267.77 298.23,263.07 305.07,258.01 311.64,252.6 317.91,246.85 323.88,240.78 329.52,234.41 334.82,227.75 339.76,220.82 344.33,213.64 348.52,206.23 276.8,168.1 251.92,211.2 158.08,211.2 136.03,173.02\" fill=\"#9ca3af\" fill-opacity=\"0.28\" stroke=\"none\"/><polygon points=\"205,129.92 111.15,129.92 136.03,173.02\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"205,129.92 251.92,211.2 276.8,168.1\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"158.08,48.65 251.92,48.65 298.85,129.92 251.92,211.2 158.08,211.2 111.15,129.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"129.92\" x2=\"67.15\" y2=\"216.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"129.92\" x2=\"348.52\" y2=\"206.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"67.15,216.06 71.85,223.16 76.91,230 82.32,236.56 88.07,242.84 94.14,248.8 100.52,254.44 107.18,259.74 114.11,264.68 121.28,269.25 128.69,273.44 136.3,277.24 144.11,280.63 152.08,283.61 160.2,286.17 168.44,288.3 176.77,290 185.19,291.26 193.66,292.07 202.16,292.44 210.67,292.37 219.17,291.85 227.62,290.89 236.02,289.48 244.32,287.64 252.52,285.37 260.59,282.67 268.51,279.55 276.26,276.02 283.8,272.09 291.14,267.77 298.23,263.07 305.07,258.01 311.64,252.6 317.91,246.85 323.88,240.78 329.52,234.41 334.82,227.75 339.76,220.82 344.33,213.64 348.52,206.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"129.92\" x2=\"111.15\" y2=\"129.92\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"129.92\" x2=\"251.92\" y2=\"211.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205\" y1=\"129.92\" x2=\"158.08\" y2=\"211.2\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M186.34,141.58 A22,22 0 0,1 183,129.92\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M224.42,140.25 A22,22 0 0,1 216,148.98\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"205\" cy=\"129.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"200\" y=\"119.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"158.08\" cy=\"48.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.08\" y=\"42.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"251.92\" cy=\"48.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.92\" y=\"42.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"298.85\" cy=\"129.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.85\" y=\"133.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"251.92\" cy=\"211.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254.92\" y=\"227.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"158.08\" cy=\"211.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.08\" y=\"227.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"111.15\" cy=\"129.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"93.15\" y=\"133.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"67.15\" cy=\"216.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.15\" y=\"224.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"348.52\" cy=\"206.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"356.52\" y=\"214.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"136.03\" cy=\"173.02\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"113.03\" y=\"178.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"276.8\" cy=\"168.1\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"285.8\" y=\"172.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text></svg>",
        "caption": "连接 $OF$、$OE$、$OD$，用 $\\triangle OFM\\cong\\triangle ODN$ 转化重叠面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle OFM$（红色虚线为 $OF$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ODN$（蓝色虚线为 $OD$），与 $\\triangle OFM$ 全等"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角 $\\angle FOM=\\angle DON$（绿色虚线为 $OE$）"
          },
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "要求面积的阴影部分"
          }
        ]
      }
    ],
    "check": "用特殊位置验一遍：把扇形旋转到 $OP$ 经过点 $F$、$OQ$ 经过点 $D$ 的位置，此时重叠部分正好是 $\\triangle OFE$ 和 $\\triangle OED$ 这两个等边三角形，面积是 $2\\sqrt{3}$，阴影面积是 $4\\pi-2\\sqrt{3}$，正确。",
    "pitfalls": [
      "把正六边形的边心距和半径混为一谈，误以为边心距等于边长 $2$，会错选 D。",
      "直接把扇形半径当成边心距 $\\sqrt{3}$ 而不是 $2\\sqrt{3}$，会漏掉平方后的 $4$ 倍。"
    ],
    "summary": "定角绕正多边形中心旋转求重叠面积：连中心到顶点的半径证一对三角形全等，把不规则重叠部分拼成整块中心三角形。"
  },
  "8": {
    "answer": "D",
    "knowledge": [
      {
        "name": "用列表法求不放回抽样的概率",
        "content": "从 $n$ 个不同物品中一次随机抽取 $2$ 个（相当于抽完第 $1$ 个不放回再抽第 $2$ 个），可以用表格列出所有等可能的结果，把表格对角线上“同一张抽两次”的格子划去。概率等于符合要求的结果数除以所有有效结果数。"
      }
    ],
    "keys": [
      {
        "q": "除正面的字样外，其余完全相同",
        "m": "每张书签被抽到的机会完全相等，可以用“符合的结果数除以总结果数”算概率。",
        "at": [
          [
            1,
            "共有 $12$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "从中随机抽取 $2$ 张",
        "m": "一次抽 $2$ 张属于不放回抽取，不能抽到同一张两次，表格的对角线要去掉。",
        "at": [
          [
            1,
            "不放回地抽取 $2$ 张，不能抽到同一张"
          ]
        ]
      },
      {
        "goal": true,
        "q": "抽到“中庸”、“大学”书签的概率",
        "m": "在表格里找出两张正好是“中庸”和“大学”的结果（不分先后），数出个数再除以总数。"
      }
    ],
    "idea": "用字母 $A$、$B$、$C$、$D$ 代表四张书签，画出不放回的 $4\\times 4$ 列表，数出总结果数和同时抽到 $C$、$D$ 的结果数。",
    "steps": [
      {
        "title": "列表数出所有等可能的结果",
        "work": [
          "按题图标记，用 $A$、$B$、$C$、$D$ 分别表示《论语》、《孟子》、《大学》、《中庸》",
          "不放回地抽取 $2$ 张，不能抽到同一张，列出所有等可能的结果（见下方图解，表格中灰色对角线划去）",
          "由表格可知，共有 $12$ 种等可能的结果"
        ],
        "why": "列表能把两张书签的所有组合摆清楚，避免漏算或重算。"
      },
      {
        "title": "找出符合要求的结果并求概率",
        "work": [
          "抽到“中庸”（$D$）和“大学”（$C$）的结果有 $(C,D)$、$(D,C)$，共 $2$ 种（表中红色阴影格子）",
          "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
        ],
        "why": "先抽到《大学》再抽到《中庸》，与先抽到《中庸》再抽到《大学》，拿在手里的都是这两张书签，两种都符合要求。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "没有列出全部 $12$ 种等可能结果，误将总结果数当成 $3$、分子取 $2$ 算成了 $\\dfrac{2}{3}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把符合要求的结果错数成了 $4$ 种，算成了 $\\dfrac{4}{12}=\\dfrac{1}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把“抽 $2$ 张”当成只抽 $1$ 张，或者用 $1\\div 4$ 算成 $\\dfrac{1}{4}$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "不放回抽 $2$ 张共 $12$ 种等可能结果，抽到 $C$ 和 $D$ 的有 $2$ 种，概率为 $\\dfrac{2}{12}=\\dfrac{1}{6}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"108\" y=\"56\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"94\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"260\" y=\"132\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"170\" width=\"76\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.16\"/><rect x=\"336\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"260\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"29\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第2张</text><text x=\"18\" y=\"49\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第1张</text><text x=\"146\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"60\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"146\" y=\"81\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"222\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"298\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"374\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"222\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"60\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"146\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"222\" y=\"119\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"298\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"374\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"298\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"60\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"146\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"222\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"298\" y=\"157\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"374\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, D)</text><text x=\"374\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"60\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"146\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"222\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"298\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, C)</text><text x=\"374\" y=\"195\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "不放回抽取 $2$ 张书签的列表：$A$ 论语，$B$ 孟子，$C$ 大学，$D$ 中庸",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "同时抽到“大学”（$C$）和“中庸”（$D$）的 $2$ 种结果"
          },
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "不放回，不能抽到同一张书签，对角线划去"
          }
        ]
      }
    ],
    "pitfalls": [
      "忘记是不放回抽取，把总结果数算成 $4\\times 4=16$，会错算出 $\\dfrac{2}{16}=\\dfrac{1}{8}$。",
      "把 $(C,D)$ 和 $(D,C)$ 只算成 $1$ 种，却用有顺序的总数 $12$ 作分母，会错算成 $\\dfrac{1}{12}$。分子和分母必须同按有序或同按无序来数。"
    ],
    "summary": "一次抽两张求概率：画表去掉对角线，分子和分母统一按有序来数，结果数相除并约分。"
  },
  "9": {
    "answer": "D",
    "knowledge": [
      {
        "name": "尺规作角平分线",
        "content": "以角的顶点为圆心画弧交两边于 $M$、$N$，再分别以 $M$、$N$ 为圆心、大于 $\\dfrac{1}{2}MN$ 的同长为半径画弧交于 $H$，作射线 $BH$，则射线 $BH$ 是这个角的平分线。"
      },
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "两个三角形相似且对应边的比是 $m:n$ 时，面积的比是 $m^2:n^2$。求两个相似三角形面积之比时用。"
      },
      {
        "name": "等高三角形面积的比等于底边的比",
        "content": "两个三角形共用一个顶点、底边在同一条直线上时，它们的高相等，面积的比就等于底边的比。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD$ 是矩形",
        "m": "矩形四个角都是 $90^\\circ$，对边平行且相等，即 $AB=CD$，$AD=BC$，$AD\\parallel BC$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ],
          [
            2,
            "$\\because AD\\parallel BC$"
          ]
        ]
      },
      {
        "q": "以点 $B$ 为圆心，任意长为半径作弧分别交 $AB$ 和 $BC$ 于点 $M$，$N$；分别以点 $M$，$N$ 为圆心、以大于 $\\frac{1}{2}MN$ 的长为半径作弧，两弧相交于点 $H$；作射线 $BH$",
        "m": "这是尺规作角平分线的标准步骤，说明射线 $BH$ 平分 $\\angle ABC$，即 $\\angle ABE=45^\\circ$。",
        "at": [
          [
            1,
            "由尺规作图步骤可知，射线 $BH$ 平分 $\\angle ABC$"
          ]
        ]
      },
      {
        "q": "$CD=4$，$DF=EF=1$",
        "m": "$AB=CD=4$，从而求出 $AE=4$、$DE=2$、$BC=AD=6$；且 $EF=1$ 等于 $DE$ 的一半。",
        "at": [
          [
            1,
            "$\\therefore AE=AB=CD=4$"
          ],
          [
            3,
            "$\\because DF=EF=1$，$\\therefore DE=DF+EF=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{S_{\\triangle DEG}}{S_{\\triangle BCG}}$ 的值",
        "m": "先由相似求 $S_{\\triangle GEF}$ 与 $S_{\\triangle BCG}$ 的比，再用等高把 $\\triangle GEF$ 换成 $\\triangle DEG$。"
      }
    ],
    "idea": "先认出尺规作图作的是 $\\angle ABC$ 的平分线，算出 $AE=4$、$BC=6$；再用 $EF\\parallel BC$ 得 $\\triangle GEF\\sim\\triangle GBC$ 求出面积比 $\\dfrac{1}{36}$；最后利用 $\\triangle DEG$ 与 $\\triangle GEF$ 同高、底边 $DE=2EF$ 得出结果。",
    "steps": [
      {
        "title": "由尺规作图和矩形性质求各边长",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle A=\\angle ABC=90^\\circ$，$AB=CD=4$，$AD=BC$，$AD\\parallel BC$（矩形的四个角都是直角，对边平行且相等）",
          "由尺规作图步骤可知，射线 $BH$ 平分 $\\angle ABC$",
          "$\\therefore\\angle ABE=\\dfrac{1}{2}\\angle ABC=45^\\circ$（图中绿色角）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle AEB=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle ABE=\\angle AEB$",
          "$\\therefore AE=AB=CD=4$（等角对等边）",
          "$\\therefore AD=AE+EF+DF=4+1+1=6$，$BC=AD=6$（图中蓝色实线）"
        ],
        "why": "要先知道 $BC$ 的长度，才能算出相似比。"
      },
      {
        "title": "证 $\\triangle GEF\\sim\\triangle GBC$ 并求面积比",
        "work": [
          "$\\because AD\\parallel BC$，点 $E$、$F$ 在边 $AD$ 上",
          "$\\therefore EF\\parallel BC$",
          "$\\therefore\\angle GEF=\\angle GBC$，$\\angle GFE=\\angle GCB$（两直线平行，同位角相等）",
          "$\\therefore\\triangle GEF\\sim\\triangle GBC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{S_{\\triangle GEF}}{S_{\\triangle GBC}}=\\left(\\dfrac{EF}{BC}\\right)^2=\\left(\\dfrac{1}{6}\\right)^2=\\dfrac{1}{36}$（相似三角形面积的比等于相似比的平方）"
        ],
        "why": "$\\triangle DEG$ 和 $\\triangle BCG$ 并不相似，但 $\\triangle GEF$（图中红色填充）和 $\\triangle GBC$（图中蓝色填充）相似，先把它们之间的面积比算出来。"
      },
      {
        "title": "用等高三角形转化求出 $\\dfrac{S_{\\triangle DEG}}{S_{\\triangle BCG}}$",
        "work": [
          "$\\because DF=EF=1$，$\\therefore DE=DF+EF=2$",
          "$\\triangle DEG$ 与 $\\triangle GEF$ 共用顶点 $G$，且底边 $DE$ 和 $EF$ 在同一条直线 $AD$ 上",
          "$\\therefore\\triangle DEG$ 与 $\\triangle GEF$ 的高相等",
          "$\\therefore\\dfrac{S_{\\triangle DEG}}{S_{\\triangle GEF}}=\\dfrac{DE}{EF}=\\dfrac{2}{1}=2$（等高三角形面积的比等于底边的比）",
          "$\\therefore S_{\\triangle DEG}=2S_{\\triangle GEF}$",
          "$\\therefore\\dfrac{S_{\\triangle DEG}}{S_{\\triangle BCG}}=\\dfrac{2S_{\\triangle GEF}}{S_{\\triangle GBC}}=2\\times\\dfrac{1}{36}=\\dfrac{1}{18}$"
        ],
        "why": "$\\triangle DEG$ 由 $\\triangle GEF$（红色填充）和 $\\triangle GFD$（橙色填充）两块等底等高的三角形拼成，面积正好是 $\\triangle GEF$ 的 $2$ 倍。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore\\dfrac{S_{\\triangle DEG}}{S_{\\triangle BCG}}=\\dfrac{2S_{\\triangle GEF}}{S_{\\triangle GBC}}=2\\times\\dfrac{1}{36}=\\dfrac{1}{18}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $BC$ 错当成 $AB=4$，用 $\\left(\\dfrac{1}{4}\\right)^2$ 得到 $\\dfrac{1}{16}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $BC$ 错当成 $4$，算成 $2\\times\\left(\\dfrac{1}{4}\\right)^2=\\dfrac{1}{8}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "算出 $\\dfrac{S_{\\triangle GEF}}{S_{\\triangle GBC}}=\\dfrac{1}{36}$ 后直接当成答案，忘记题目问的是 $\\triangle DEG$ 而不是 $\\triangle GEF$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\triangle GEF$ 面积是 $\\triangle BCG$ 的 $\\dfrac{1}{36}$，$\\triangle DEG$ 面积是 $\\triangle GEF$ 的 $2$ 倍，合起来是 $\\dfrac{1}{18}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 364.85\"><polygon points=\"297.73,62.11 57.09,302.75 357.89,302.75\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"297.73,62.11 257.63,102.21 307.76,102.21\" fill=\"#e11d48\" fill-opacity=\"0.24\" stroke=\"none\"/><polygon points=\"297.73,62.11 307.76,102.21 357.89,102.21\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"57.09,102.21 57.09,302.75 357.89,302.75 357.89,102.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.09\" y1=\"302.75\" x2=\"322.8\" y2=\"37.04\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"357.89\" y1=\"302.75\" x2=\"288.96\" y2=\"27.01\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"297.73\" y1=\"62.11\" x2=\"357.89\" y2=\"102.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"257.63\" y1=\"102.21\" x2=\"307.76\" y2=\"102.21\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.76\" y1=\"102.21\" x2=\"357.89\" y2=\"102.21\" stroke=\"#f59e0b\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.09\" y1=\"302.75\" x2=\"357.89\" y2=\"302.75\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M57.09,280.75 A22,22 0 0,1 72.65,287.19\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M75.48,284.36 A26,26 0 0,1 83.09,302.75\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><polyline points=\"57.09,111.21 66.09,111.21 66.09,102.21\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"57.09\" cy=\"102.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.09\" y=\"98.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.09\" cy=\"302.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.09\" y=\"316.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"357.89\" cy=\"302.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"363.89\" y=\"316.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"357.89\" cy=\"102.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"365.89\" y=\"106.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"257.63\" cy=\"102.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.63\" y=\"94.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"307.76\" cy=\"102.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"293.76\" y=\"120.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"297.73\" cy=\"62.11\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"281.73\" y=\"54.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"153.36\" y=\"95.21\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"272.68\" y=\"117.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"332.33\" y=\"117.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">1</text><text x=\"365.89\" y=\"207.48\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"203.49\" y=\"319.75\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">6</text></svg>",
        "caption": "$\\triangle GEF\\sim\\triangle GBC$，且 $\\triangle DEG$ 与 $\\triangle GEF$ 同高、底边比为 $2:1$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle GEF$，底边 $EF=1$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle GFD$，底边 $FD=1$，与 $\\triangle GEF$ 面积相等"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle GBC$，底边 $BC=6$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "角平分线分出的两个 $45^\\circ$ 角"
          }
        ]
      }
    ],
    "pitfalls": [
      "误以为 $\\triangle DEG\\sim\\triangle BCG$，直接算 $\\left(\\dfrac{DE}{BC}\\right)^2=\\left(\\dfrac{2}{6}\\right)^2=\\dfrac{1}{9}$。$GD$ 并不平行于 $BC$，相似的是 $\\triangle GEF$ 和 $\\triangle GBC$。",
      "算出 $\\dfrac{1}{36}$ 就停笔，错选 C。要再看一眼题目问的是 $\\triangle DEG$ 的面积。"
    ],
    "summary": "求不相似两个三角形的面积比：先找一个和它们分别相似或等高的“桥梁”三角形（本题是 $\\triangle GEF$），分两步传递比值。"
  },
  "10": {
    "answer": "B",
    "knowledge": [
      {
        "name": "二次函数图象与系数 $a$、$b$、$c$ 的关系",
        "content": "抛物线 $y=ax^2+bx+c$ 开口向上时 $a>0$，对称轴为直线 $x=-\\dfrac{b}{2a}$，与 $y$ 轴交点为 $(0,c)$。知道对称轴和一个与 $x$ 轴的交点时，可以用交点式把 $b$ 和 $c$ 都用 $a$ 表示出来。"
      },
      {
        "name": "抛物线的对称性",
        "content": "抛物线上关于对称轴 $x=h$ 对称的两个点，纵坐标相等，横坐标之和等于 $2h$（即横坐标的平均数等于 $h$）。"
      },
      {
        "name": "一元二次方程根与图象交点的关系",
        "content": "方程 $ax^2+(b-2)x+c=0$ 可以写成 $ax^2+bx+c=2x$，这个方程的两根就是抛物线 $y=ax^2+bx+c$ 与直线 $y=2x$ 两个交点的横坐标。用两端的极限位置和单调性可以确定根的取值范围。"
      }
    ],
    "keys": [
      {
        "q": "开口向上",
        "src": "题图",
        "m": "抛物线开口向上，说明 $a>0$。",
        "at": [
          [
            1,
            "$\\because$ 题图中抛物线开口向上，$\\therefore a>0$"
          ]
        ]
      },
      {
        "q": "对称轴为直线 $x=-2$",
        "m": "能推出 $b=4a$，还能确定点 $A(2,0)$ 的对称点 $C(-6,0)$，并用来判断结论④。",
        "at": [
          [
            1,
            "$\\because$ 对称轴为直线 $x=-2$"
          ],
          [
            4,
            "两个点横坐标的平均数为 $\\dfrac{(-1+m)+(-3-m)}{2}=\\dfrac{-4}{2}=-2$"
          ]
        ]
      },
      {
        "q": "$A(2,0)$",
        "m": "代入 $x=2$、$y=0$，结合 $b=4a$ 可以把 $c$ 用 $a$ 表示成 $c=-12a$。",
        "at": [
          [
            1,
            "把 $A(2,0)$ 代入 $y=ax^2+bx+c$"
          ]
        ]
      },
      {
        "q": "$-3<c<-2$",
        "m": "知道 $c$ 的范围，把 $c$ 换成 $-3b$ 或 $-12a$，就能立刻得到 $b$ 和 $a$ 的范围。",
        "at": [
          [
            2,
            "$\\because -3<c<-2$，$c=-3b$"
          ],
          [
            5,
            "$\\because -3<c<-2$，$c=-12a$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "以上结论正确的个数",
        "m": "把①到⑤五个结论逐个验证，数清正确的个数。"
      }
    ],
    "idea": "先用对称轴 $x=-2$ 和点 $A(2,0)$ 把 $b$、$c$ 都用 $a$ 表示出来，就能判断①②③；④用对称轴检验横坐标平均数；⑤把方程整理后用求根公式和根与系数的关系确定 $x_1$、$x_2$ 的范围。",
    "steps": [
      {
        "title": "用 $a$ 表示 $b$ 和 $c$，判断结论①",
        "work": [
          "$\\because$ 题图中抛物线开口向上，$\\therefore a>0$",
          "$\\because$ 对称轴为直线 $x=-2$",
          "$\\therefore -\\dfrac{b}{2a}=-2$（抛物线对称轴公式）",
          "$\\therefore b=4a>0$（两边都乘 $-2a$；因为 $a>0$，所以 $4a>0$）",
          "把 $A(2,0)$ 代入 $y=ax^2+bx+c$，得 $4a+2b+c=0$",
          "$4a+2\\times 4a+c=0$（代入 $b=4a$）",
          "$12a+c=0$，即 $c=-12a$",
          "$\\because -3<c<-2$，$\\therefore c<0$",
          "$\\because a>0$，$b>0$，$c<0$",
          "$\\therefore abc<0$（两个正数乘一个负数，积是负数），结论①正确"
        ],
        "why": "把 $b$ 和 $c$ 都变成 $a$ 的倍数，后面几个结论里就能只剩一个字母，非常好算。"
      },
      {
        "title": "判断结论②",
        "work": [
          "$\\because b=4a$，$c=-12a$",
          "$\\therefore c=-3b$（$-12a=-3\\times 4a=-3b$）",
          "$\\because -3<c<-2$，$c=-3b$",
          "$\\therefore -3<-3b<-2$",
          "$\\dfrac{2}{3}<b<1$（三边都除以 $-3$，不等号方向改变），结论②正确"
        ],
        "why": "已知 $c$ 的范围、要求 $b$ 的范围，直接找 $c$ 和 $b$ 的关系 $c=-3b$ 最快。"
      },
      {
        "title": "判断结论③",
        "work": [
          "$5a+c=5a+(-12a)=-7a$（代入 $c=-12a$）",
          "$\\because a>0$",
          "$\\therefore -7a<0$，即 $5a+c<0$",
          "$\\therefore$ 结论③错误"
        ],
        "why": "把 $c$ 换成 $-12a$，立刻看出 $5a+c$ 的正负。"
      },
      {
        "title": "判断结论④",
        "work": [
          "两个点横坐标的平均数为 $\\dfrac{(-1+m)+(-3-m)}{2}=\\dfrac{-4}{2}=-2$",
          "$\\because$ 抛物线的对称轴是直线 $x=-2$",
          "$\\therefore$ 点 $(-1+m,n)$ 与点 $(-3-m,n)$ 关于对称轴对称",
          "$\\therefore$ 当点 $(-1+m,n)$ 在抛物线上时，点 $(-3-m,n)$ 也在抛物线上，结论④正确"
        ],
        "why": "判断纵坐标相同的两个点是否都在抛物线上，只要算它们横坐标的平均数是不是等于对称轴。"
      },
      {
        "title": "判断结论⑤并数出正确个数",
        "work": [
          "$\\because -3<c<-2$，$c=-12a$",
          "$\\therefore -3<-12a<-2$",
          "$\\therefore\\dfrac{1}{6}<a<\\dfrac{1}{4}$（三边都除以 $-12$，不等号方向改变）",
          "把 $b=4a$、$c=-12a$ 代入方程 $ax^2+(b-2)x+c=0$，得 $ax^2+(4a-2)x-12a=0$",
          "$x^2+\\left(4-\\dfrac{2}{a}\\right)x-12=0$（两边都除以正数 $a$）",
          "令 $k=\\dfrac{2}{a}-4$，由 $\\dfrac{1}{6}<a<\\dfrac{1}{4}$ 得 $4<\\dfrac{1}{a}<6$，$8<\\dfrac{2}{a}<12$，所以 $4<k<8$",
          "方程变为 $x^2-kx-12=0$，判别式 $\\Delta=(-k)^2-4\\times 1\\times(-12)=k^2+48$，由求根公式得较大根 $x_2=\\dfrac{k+\\sqrt{k^2+48}}{2}$",
          "$\\because k>0$，$k$ 越大时 $k$ 和 $\\sqrt{k^2+48}$ 都越大",
          "当 $k=4$ 时，$\\dfrac{4+\\sqrt{16+48}}{2}=\\dfrac{4+8}{2}=6$；当 $k=8$ 时，$\\dfrac{8+\\sqrt{64+48}}{2}=\\dfrac{8+4\\sqrt{7}}{2}=4+2\\sqrt{7}$",
          "$\\therefore$ 当 $4<k<8$ 时，$6<x_2<4+2\\sqrt{7}$",
          "由根与系数的关系得 $x_1x_2=-12$，所以 $x_1=-\\dfrac{12}{x_2}$，即 $-x_1=\\dfrac{12}{x_2}$",
          "$\\because 6<x_2<4+2\\sqrt{7}$，$\\therefore\\dfrac{12}{4+2\\sqrt{7}}<\\dfrac{12}{x_2}<\\dfrac{12}{6}$",
          "分母有理化：$\\dfrac{12}{4+2\\sqrt{7}}=\\dfrac{12(2\\sqrt{7}-4)}{(2\\sqrt{7}+4)(2\\sqrt{7}-4)}=\\dfrac{12(2\\sqrt{7}-4)}{28-16}=2\\sqrt{7}-4$",
          "$\\therefore 2\\sqrt{7}-4<-x_1<2$，两边乘 $-1$ 得 $-2<x_1<4-2\\sqrt{7}$",
          "$\\therefore$ 结论⑤正确（也可看图解：黑色抛物线夹在蓝色与绿色两条边界抛物线之间，与红色虚线 $y=2x$ 的两个交点横坐标 $x_1$、$x_2$ 分别落在相应区间内）",
          "综上，①②④⑤正确，共 $4$ 个，选 B"
        ],
        "why": "直接解含字母 $a$ 的方程容易乱，先把方程两边除以 $a$ 并用 $k=\\dfrac{2}{a}-4$ 简化，先由求根公式定出 $x_2$ 的范围，再用 $x_1x_2=-12$ 定出 $x_1$ 的范围。"
      }
    ],
    "crux": 5,
    "end": [
      5,
      "综上，①②④⑤正确，共 $4$ 个，选 B"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把结论③也判成了正确，忘记 $c=-12a$，误以为 $5a+c$ 大于 $0$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "①②④⑤都正确，只有③错误，共 $4$ 个。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏判了结论⑤正确，或在判断②④时算错了不等号或对称轴。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "同时漏判了两个正确结论。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 335\"><line x1=\"22\" y1=\"237.96\" x2=\"426\" y2=\"237.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"180.09\" y1=\"285.6\" x2=\"180.09\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M426,237.96 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M180.09,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"136.17\" y1=\"283.57\" x2=\"136.17\" y2=\"37.23\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\"/><polyline points=\"28.59,217.66 30.58,219.89 32.57,222.07 34.56,224.22 36.55,226.33 38.54,228.39 40.53,230.41 42.52,232.39 44.51,234.33 46.5,236.23 48.49,238.08 50.47,239.9 52.46,241.67 54.45,243.4 56.44,245.09 58.43,246.73 60.42,248.34 62.41,249.9 64.4,251.43 66.39,252.91 68.38,254.35 70.37,255.74 72.36,257.1 74.35,258.41 76.34,259.69 78.33,260.92 80.32,262.11 82.31,263.25 84.3,264.36 86.29,265.42 88.28,266.45 90.27,267.43 92.26,268.37 94.25,269.27 96.24,270.12 98.23,270.94 100.22,271.71 102.21,272.44 104.2,273.13 106.19,273.78 108.18,274.39 110.17,274.95 112.16,275.47 114.15,275.95 116.14,276.39 118.13,276.79 120.12,277.15 122.11,277.47 124.1,277.74 126.09,277.97 128.08,278.16 130.07,278.31 132.06,278.42 134.05,278.48 136.04,278.51 138.03,278.49 140.02,278.43 142.01,278.33 144,278.18 145.99,278 147.98,277.77 149.97,277.51 151.96,277.2 153.94,276.84 155.93,276.45 157.92,276.02 159.91,275.54 161.9,275.02 163.89,274.47 165.88,273.86 167.87,273.22 169.86,272.54 171.85,271.81 173.84,271.05 175.83,270.24 177.82,269.39 179.81,268.49 181.8,267.56 183.79,266.58 185.78,265.57 187.77,264.51 189.76,263.41 191.75,262.27 193.74,261.08 195.73,259.86 197.72,258.59 199.71,257.28 201.7,255.93 203.69,254.54 205.68,253.11 207.67,251.63 209.66,250.12 211.65,248.56 213.64,246.96 215.63,245.32 217.62,243.63 219.61,241.91 221.6,240.14 223.59,238.33 225.58,236.48 227.57,234.59 229.56,232.66 231.55,230.69 233.54,228.67 235.53,226.61 237.52,224.51 239.51,222.37 241.5,220.19 243.49,217.97 245.48,215.7 247.47,213.39 249.46,211.04 251.45,208.65 253.44,206.22 255.43,203.75 257.42,201.23 259.4,198.67 261.39,196.07 263.38,193.43 265.37,190.75 267.36,188.03 269.35,185.26 271.34,182.45 273.33,179.61 275.32,176.72 277.31,173.78 279.3,170.81 281.29,167.79 283.28,164.74 285.27,161.64 287.26,158.5 289.25,155.32 291.24,152.09 293.23,148.83 295.22,145.52 297.21,142.17 299.2,138.78 301.19,135.35 303.18,131.88 305.17,128.36 307.16,124.81 309.15,121.21 311.14,117.57 313.13,113.89 315.12,110.17 317.11,106.4 319.1,102.6 321.09,98.75 323.08,94.86 325.07,90.93 327.06,86.95 329.05,82.94 331.04,78.88 333.03,74.79 335.02,70.65 337.01,66.47 339,62.24 340.99,57.98 342.98,53.67 344.97,49.33 346.96,44.94\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"28.59,224.42 30.89,226.14 33.2,227.82 35.5,229.47 37.81,231.08 40.11,232.65 42.42,234.18 44.73,235.68 47.03,237.14 49.34,238.56 51.64,239.94 53.95,241.29 56.25,242.6 58.56,243.88 60.86,245.11 63.17,246.31 65.47,247.47 67.78,248.59 70.08,249.68 72.39,250.73 74.7,251.74 77,252.72 79.31,253.65 81.61,254.56 83.92,255.42 86.22,256.24 88.53,257.03 90.83,257.78 93.14,258.5 95.44,259.17 97.75,259.81 100.06,260.42 102.36,260.98 104.67,261.51 106.97,262 109.28,262.45 111.58,262.87 113.89,263.25 116.19,263.59 118.5,263.89 120.8,264.16 123.11,264.39 125.42,264.58 127.72,264.74 130.03,264.86 132.33,264.94 134.64,264.98 136.94,264.99 139.25,264.96 141.55,264.89 143.86,264.78 146.16,264.64 148.47,264.46 150.78,264.24 153.08,263.99 155.39,263.69 157.69,263.37 160,263 162.3,262.6 164.61,262.16 166.91,261.68 169.22,261.16 171.52,260.61 173.83,260.02 176.13,259.39 178.44,258.73 180.75,258.03 183.05,257.29 185.36,256.51 187.66,255.7 189.97,254.85 192.27,253.96 194.58,253.03 196.88,252.07 199.19,251.07 201.49,250.03 203.8,248.96 206.11,247.85 208.41,246.7 210.72,245.51 213.02,244.29 215.33,243.03 217.63,241.73 219.94,240.4 222.24,239.03 224.55,237.62 226.85,236.17 229.16,234.69 231.47,233.16 233.77,231.61 236.08,230.01 238.38,228.38 240.69,226.71 242.99,225 245.3,223.25 247.6,221.47 249.91,219.65 252.21,217.8 254.52,215.9 256.83,213.97 259.13,212 261.44,210 263.74,207.96 266.05,205.87 268.35,203.76 270.66,201.6 272.96,199.41 275.27,197.18 277.57,194.92 279.88,192.61 282.18,190.27 284.49,187.89 286.8,185.48 289.1,183.03 291.41,180.54 293.71,178.01 296.02,175.44 298.32,172.84 300.63,170.2 302.93,167.53 305.24,164.81 307.54,162.06 309.85,159.27 312.16,156.45 314.46,153.59 316.77,150.69 319.07,147.75 321.38,144.78 323.68,141.77 325.99,138.72 328.29,135.63 330.6,132.51 332.9,129.35 335.21,126.15 337.52,122.91 339.82,119.64 342.13,116.33 344.43,112.99 346.74,109.6 349.04,106.18 351.35,102.72 353.65,99.23 355.96,95.69 358.26,92.12 360.57,88.52 362.88,84.87 365.18,81.19 367.49,77.47 369.79,73.71 372.1,69.92 374.4,66.09 376.71,62.22 379.01,58.31 381.32,54.37 383.62,50.39 385.93,46.37 388.23,42.32 390.54,38.23 392.85,34.1 395.15,29.93 397.46,25.73\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"28.59,221.04 30.71,223.02 32.84,224.97 34.97,226.88 37.1,228.74 39.22,230.57 41.35,232.36 43.48,234.1 45.6,235.81 47.73,237.48 49.86,239.11 51.98,240.7 54.11,242.24 56.24,243.75 58.37,245.22 60.49,246.65 62.62,248.05 64.75,249.4 66.87,250.71 69,251.98 71.13,253.21 73.25,254.4 75.38,255.56 77.51,256.67 79.64,257.74 81.76,258.78 83.89,259.77 86.02,260.73 88.14,261.64 90.27,262.52 92.4,263.35 94.53,264.15 96.65,264.9 98.78,265.62 100.91,266.3 103.03,266.94 105.16,267.53 107.29,268.09 109.41,268.61 111.54,269.09 113.67,269.53 115.8,269.93 117.92,270.29 120.05,270.61 122.18,270.89 124.3,271.13 126.43,271.33 128.56,271.49 130.68,271.61 132.81,271.7 134.94,271.74 137.07,271.74 139.19,271.71 141.32,271.63 143.45,271.52 145.57,271.36 147.7,271.16 149.83,270.93 151.96,270.66 154.08,270.34 156.21,269.99 158.34,269.6 160.46,269.16 162.59,268.69 164.72,268.18 166.84,267.63 168.97,267.03 171.1,266.4 173.23,265.73 175.35,265.02 177.48,264.27 179.61,263.48 181.73,262.65 183.86,261.78 185.99,260.88 188.11,259.93 190.24,258.94 192.37,257.91 194.5,256.85 196.62,255.74 198.75,254.59 200.88,253.41 203,252.18 205.13,250.92 207.26,249.61 209.39,248.27 211.51,246.88 213.64,245.46 215.77,243.99 217.89,242.49 220.02,240.95 222.15,239.37 224.27,237.74 226.4,236.08 228.53,234.38 230.66,232.64 232.78,230.86 234.91,229.04 237.04,227.18 239.16,225.28 241.29,223.34 243.42,221.36 245.54,219.34 247.67,217.28 249.8,215.19 251.93,213.05 254.05,210.87 256.18,208.66 258.31,206.4 260.43,204.1 262.56,201.77 264.69,199.39 266.82,196.98 268.94,194.52 271.07,192.03 273.2,189.5 275.32,186.92 277.45,184.31 279.58,181.66 281.7,178.96 283.83,176.23 285.96,173.46 288.09,170.65 290.21,167.8 292.34,164.91 294.47,161.98 296.59,159.01 298.72,156 300.85,152.95 302.97,149.86 305.1,146.73 307.23,143.56 309.36,140.36 311.48,137.11 313.61,133.82 315.74,130.49 317.86,127.13 319.99,123.72 322.12,120.28 324.25,116.79 326.37,113.27 328.5,109.7 330.63,106.1 332.75,102.45 334.88,98.77 337.01,95.05 339.13,91.29 341.26,87.48 343.39,83.64 345.52,79.76 347.64,75.84 349.77,71.88 351.9,67.88 354.02,63.84 356.15,59.76 358.28,55.64 360.4,51.48 362.53,47.28 364.66,43.04 366.79,38.76 368.91,34.45\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"120.8\" y1=\"292.7\" x2=\"399.65\" y2=\"35.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\"/><line x1=\"311.83\" y1=\"116.31\" x2=\"311.83\" y2=\"237.96\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\"/><line x1=\"339.36\" y1=\"90.88\" x2=\"339.36\" y2=\"237.96\" stroke=\"#e11d48\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\"/><line x1=\"384.1\" y1=\"49.57\" x2=\"384.1\" y2=\"237.96\" stroke=\"#16a34a\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\"/><line x1=\"136.17\" y1=\"278.51\" x2=\"136.17\" y2=\"296.75\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\"/><line x1=\"143.77\" y1=\"271.49\" x2=\"143.77\" y2=\"237.96\" stroke=\"#e11d48\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\"/><line x1=\"151.73\" y1=\"264.14\" x2=\"151.73\" y2=\"296.75\" stroke=\"#16a34a\" stroke-width=\"1.1\" stroke-dasharray=\"5 3\"/><text x=\"422\" y=\"255.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"188.09\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"164.09\" y=\"231.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"92.17\" y=\"43.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#9ca3af\">x = -2</text><text x=\"226.2\" y=\"130.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">y = 2x</text><circle cx=\"48.35\" cy=\"237.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.35\" y=\"254.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"224\" cy=\"237.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"230\" y=\"254.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"180.09\" cy=\"263.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.09\" y=\"275.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"136.17\" cy=\"278.51\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"311.83\" cy=\"116.31\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"151.73\" cy=\"264.14\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"384.1\" cy=\"49.57\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"143.77\" cy=\"271.49\" r=\"3.3\" fill=\"#e11d48\"/><circle cx=\"339.36\" cy=\"90.88\" r=\"3.3\" fill=\"#e11d48\"/><text x=\"307.83\" y=\"253.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">6</text><text x=\"333.36\" y=\"253.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">x<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"370.1\" y=\"253.96\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">4+2√7</text><text x=\"140.77\" y=\"228.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">x<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"124.17\" y=\"310.75\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-2</text><text x=\"148.73\" y=\"310.75\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">4-2√7</text></svg>",
        "caption": "结论⑤的几何意义：抛物线 $y=a(x+6)(x-2)$（$\\frac{1}{6}<a<\\frac{1}{4}$）与直线 $y=2x$ 的交点",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "直线 $y=2x$，与黑色抛物线的交点横坐标为 $x_1$、$x_2$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "边界抛物线 $c=-3$（$a=\\frac{1}{4}$），交点横坐标为 $-2$ 和 $6$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "边界抛物线 $c=-2$（$a=\\frac{1}{6}$），交点横坐标为 $4-2\\sqrt{7}$ 和 $4+2\\sqrt{7}$"
          }
        ]
      }
    ],
    "pitfalls": [
      "结论②由 $-3<-3b<-2$ 除以 $-3$ 时忘记改变不等号方向，写成 $1<b<\\dfrac{2}{3}$ 而误判②错误。",
      "结论⑤忘记把方程里的 $b-2$ 拆开写成 $ax^2+bx+c=2x$，不知如何利用 $a$ 的取值范围。"
    ],
    "summary": "二次函数多结论题：先用对称轴和已知点把 $b$、$c$ 全换成含 $a$ 的式子，再逐条代入或结合图象边界判断。"
  },
  "11": {
    "answer": "$x=-1$",
    "knowledge": [
      {
        "name": "抛物线顶点式的对称轴",
        "content": "抛物线 $y=a(x-h)^2+k$（$a\\ne 0$）的对称轴是直线 $x=h$，顶点是 $(h,k)$。判断 $h$ 时，直接令平方里面的式子等于 $0$，解出的 $x$ 就是对称轴的值。"
      }
    ],
    "keys": [
      {
        "q": "$y=(x+1)^2+2$",
        "m": "$y=(x+1)^2+2$ 是顶点式，括号里面是 $x+1$，令 $x+1=0$ 就得到对称轴。",
        "at": [
          [
            1,
            "令括号里的 $x+1=0$，得 $x=-1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "对称轴是直线",
        "m": "题干已经写了“直线”，横线上填 $x=-1$。"
      }
    ],
    "idea": "把 $y=(x+1)^2+2$ 对照顶点式 $y=a(x-h)^2+k$，或者直接令括号里的 $x+1=0$，读出对称轴。",
    "steps": [
      {
        "title": "由顶点式直接写出对称轴",
        "work": [
          "$y=(x+1)^2+2$ 可以写成 $y=[x-(-1)]^2+2$",
          "令括号里的 $x+1=0$，得 $x=-1$",
          "$\\therefore$ 抛物线的对称轴是直线 $x=-1$"
        ],
        "why": "当 $x=-1$ 时，$(x+1)^2$ 取得最小值 $0$，抛物线左右两侧到 $x=-1$ 距离相等的点函数值相等。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 抛物线的对称轴是直线 $x=-1$"
    ],
    "pitfalls": [
      "把对称轴错写成 $x=1$，忘记括号里的符号要取相反数。",
      "只写数字 $-1$ 而漏写“$x=$”，对称轴是一条直线，必须写方程 $x=-1$。"
    ],
    "summary": "看顶点式求对称轴：令平方括号里面的式子等于 $0$，解出 $x$ 即可。"
  },
  "12": {
    "answer": "$\\frac{1}{9\\pi}$",
    "knowledge": [
      {
        "name": "几何概型（用面积之比求概率）",
        "content": "向一个平面区域内随机投掷一点（点的大小忽略不计），点落入其中某个小区域的概率，等于小区域的面积除以整个大区域的面积。"
      }
    ],
    "keys": [
      {
        "q": "直径为 $6\\text{cm}$",
        "m": "直径是 $6\\text{cm}$，先除以 $2$ 得到半径 $r=3\\text{cm}$，再算圆的面积。",
        "at": [
          [
            1,
            "铜钱的半径 $r=6\\div 2=3$（$\\text{cm}$）"
          ]
        ]
      },
      {
        "q": "边长为 $1\\text{cm}$ 的正方形小孔",
        "m": "小孔的面积是 $1^2=1\\ \\text{cm}^2$。",
        "at": [
          [
            1,
            "正方形小孔的面积 $S_{\\text{孔}}=1^2=1$（$\\text{cm}^2$）"
          ]
        ]
      },
      {
        "q": "结果保留 $\\pi$",
        "m": "最终分母保留 $\\pi$，不要把 $\\pi$ 换成 $3.14$。",
        "at": [
          [
            2,
            "$\\therefore P=\\dfrac{S_{\\text{孔}}}{S_{\\text{圆}}}=\\dfrac{1}{9\\pi}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "油恰好落入孔中的概率",
        "m": "用正方形小孔的面积除以整个圆形铜钱的面积。"
      }
    ],
    "idea": "分别算出整个圆形铜钱的面积和中间正方形小孔的面积，再用小孔面积除以铜钱面积。",
    "steps": [
      {
        "title": "分别求铜钱的面积和小孔的面积",
        "work": [
          "铜钱的半径 $r=6\\div 2=3$（$\\text{cm}$）",
          "铜钱的总面积 $S_{\\text{圆}}=\\pi r^2=\\pi\\times 3^2=9\\pi$（$\\text{cm}^2$）",
          "正方形小孔的面积 $S_{\\text{孔}}=1^2=1$（$\\text{cm}^2$）"
        ],
        "why": "油滴随机落在整个圆面内，总区域是整个圆，有利区域是中间的正方形小孔。"
      },
      {
        "title": "用面积之比求概率",
        "work": [
          "$\\therefore P=\\dfrac{S_{\\text{孔}}}{S_{\\text{圆}}}=\\dfrac{1}{9\\pi}$"
        ],
        "why": "油滴大小忽略不计，落入小孔的概率就是小孔面积占圆面积的几分之几。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P=\\dfrac{S_{\\text{孔}}}{S_{\\text{圆}}}=\\dfrac{1}{9\\pi}$"
    ],
    "pitfalls": [
      "把直径 $6$ 直接当成半径代入 $\\pi r^2$，算成圆面积 $36\\pi$，会错填 $\\dfrac{1}{36\\pi}$。",
      "把分母错算成铜钱实体部分面积 $9\\pi-1$，随机向铜钱区域滴油时，小孔也在总圆面内，分母应是整个圆的面积 $9\\pi$。"
    ],
    "summary": "区域投点求概率：先分清题目给的是直径还是半径，再算目标区域面积除以总区域面积。"
  },
  "13": {
    "answer": "65",
    "knowledge": [
      {
        "name": "直径所对的圆周角是直角",
        "content": "圆的直径所对的圆周角等于 $90^\\circ$。题目给出某条线段是直径，且圆上另有第三点时，连接第三点与直径两端点所得的两条弦互相垂直。"
      },
      {
        "name": "同圆的半径相等与等腰三角形性质",
        "content": "同一个圆的半径都相等，两条半径和一条弦组成的三角形是等腰三角形，两个底角相等。"
      }
    ],
    "keys": [
      {
        "q": "$AB$ 是 $\\odot O$ 的直径",
        "m": "直径 $AB$ 所对的圆周角 $\\angle ACB=90^\\circ$，也就是 $BC\\perp AC$。",
        "at": [
          [
            1,
            "$\\because AB$ 是 $\\odot O$ 的直径"
          ]
        ]
      },
      {
        "q": "$OD\\perp AC$",
        "m": "$OD$ 和 $BC$ 都垂直于同一条直线 $AC$，所以 $OD\\parallel BC$。",
        "at": [
          [
            1,
            "$\\because OD\\perp AC$，$BC\\perp AC$"
          ]
        ]
      },
      {
        "q": "$\\angle B=50^\\circ$",
        "m": "由 $OD\\parallel BC$ 得到同位角 $\\angle AOD=\\angle B=50^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore\\angle AOD=\\angle B=50^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle D=$",
        "m": "在等腰三角形 $OAD$ 中，已知顶角 $\\angle AOD$，求出底角 $\\angle D$。"
      }
    ],
    "idea": "由直径 $AB$ 得 $BC\\perp AC$，结合 $OD\\perp AC$ 推出 $OD\\parallel BC$，于是 $\\angle AOD=\\angle B=50^\\circ$，最后在等腰三角形 $OAD$ 中求底角 $\\angle D$。",
    "steps": [
      {
        "title": "先证 $OD\\parallel BC$，求出 $\\angle AOD$",
        "work": [
          "$\\because AB$ 是 $\\odot O$ 的直径",
          "$\\therefore\\angle ACB=90^\\circ$（直径所对的圆周角是直角），即 $BC\\perp AC$",
          "$\\because OD\\perp AC$，$BC\\perp AC$",
          "$\\therefore OD\\parallel BC$（在同一平面内，垂直于同一条直线的两条直线互相平行）",
          "$\\therefore\\angle AOD=\\angle B=50^\\circ$（两直线平行，同位角相等）"
        ],
        "why": "$\\angle D$ 在 $\\triangle OAD$ 里，必须先把 $\\angle B$ 的度数传到 $\\triangle OAD$ 里。"
      },
      {
        "title": "在等腰 $\\triangle OAD$ 中求 $\\angle D$",
        "work": [
          "$\\because OA$、$OD$ 都是 $\\odot O$ 的半径",
          "$\\therefore OA=OD$",
          "$\\therefore\\angle OAD=\\angle D$（等边对等角）",
          "$\\because\\angle OAD+\\angle D+\\angle AOD=180^\\circ$（三角形内角和等于 $180^\\circ$）",
          "$\\therefore\\angle D=\\dfrac{180^\\circ-50^\\circ}{2}=65^\\circ$"
        ],
        "why": "$OA=OD$ 保证了 $\\triangle OAD$ 是等腰三角形，知道顶角 $50^\\circ$ 就能算出底角。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\angle D=\\dfrac{180^\\circ-50^\\circ}{2}=65^\\circ$"
    ],
    "check": "换一条路验：$\\angle B=50^\\circ$ 对的是 $\\overset{\\frown}{AC}$，所以圆心角 $\\angle AOC=2\\angle B=100^\\circ$；又 $OA=OC$ 且 $OD\\perp AC$，由等腰三角形三线合一（或由垂径定理得 $\\overset{\\frown}{AD}=\\overset{\\frown}{CD}$，等弧所对的圆心角相等），$OD$ 平分 $\\angle AOC$，得 $\\angle AOD=50^\\circ$，从而 $\\angle D=\\dfrac{180^\\circ-50^\\circ}{2}=65^\\circ$，正确。",
    "pitfalls": [
      "把 $\\angle AOD=50^\\circ$ 错当成底角，算成 $180^\\circ-2\\times 50^\\circ=80^\\circ$。$OA=OD$，所以夹在两条相等半径之间的 $\\angle AOD$ 是顶角。"
    ],
    "summary": "圆里出现直径和垂直于弦的半径：先用直径得直角，再证半径与另一直角边平行，把圆周角转成圆心角。"
  },
  "14": {
    "answer": "$(1,6)$",
    "knowledge": [
      {
        "name": "锐角正切与一次函数表达式",
        "content": "直角三角形中，锐角的正切等于对边与邻边的比。知道直线与两个坐标轴的交点后，可以用待定系数法求出一次函数表达式。"
      },
      {
        "name": "用垂线把斜线段的比例转成坐标",
        "content": "直线上两点之间有线段比时，过分点向坐标轴作垂线，构造与原直角三角形相似的小直角三角形，就能直接算出分点的横、纵坐标。"
      },
      {
        "name": "一次函数与反比例函数的交点",
        "content": "求直线与双曲线的交点，把两个函数表达式联立解方程，得到的两个 $x$ 值分别是两个交点的横坐标。"
      }
    ],
    "keys": [
      {
        "q": "点 $A(4,0)$",
        "m": "$OA=4$，在 $\\mathrm{Rt}\\triangle AOB$ 中是 $\\angle BAO$ 的邻边。",
        "at": [
          [
            1,
            "$\\because A(4,0)$，$\\therefore OA=4$"
          ]
        ]
      },
      {
        "q": "$\\tan\\angle BAO=2$",
        "m": "$\\dfrac{OB}{OA}=2$，能算出 $OB=8$，从而得到点 $B(0,8)$ 和直线 $AB$ 的表达式。",
        "at": [
          [
            1,
            "$\\because\\tan\\angle BAO=\\dfrac{OB}{OA}=2$"
          ]
        ]
      },
      {
        "q": "$BC=3AC$",
        "m": "题图中点 $C$ 在线段 $AB$ 上，所以 $AC:AB=1:4$，过点 $C$ 作 $x$ 轴的垂线就能用相似算出点 $C$ 的坐标。",
        "at": [
          [
            2,
            "$\\because BC=3AC$，点 $C$ 在线段 $AB$ 上"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{k}{x}(x>0)$",
        "m": "先代入点 $C$ 求出 $k$，再把直线和反比例函数联立求另一个交点 $D$。",
        "at": [
          [
            3,
            "把 $C(3,2)$ 代入 $y=\\dfrac{k}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $D$ 的坐标",
        "m": "联立方程求出两个根，除掉点 $C$ 的横坐标，剩下的就是点 $D$ 的横坐标，再算出纵坐标。"
      }
    ],
    "idea": "先由 $A(4,0)$ 和 $\\tan\\angle BAO=2$ 求出点 $B(0,8)$ 和直线 $AB$；再过点 $C$ 向 $x$ 轴作垂线，由 $BC=3AC$ 证相似算出 $C(3,2)$，定出 $k=6$；最后联立直线与双曲线求点 $D$。",
    "steps": [
      {
        "title": "求点 $B$ 坐标与一次函数表达式",
        "work": [
          "$\\because A(4,0)$，$\\therefore OA=4$",
          "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle AOB=90^\\circ$",
          "$\\because\\tan\\angle BAO=\\dfrac{OB}{OA}=2$",
          "$\\therefore OB=2OA=2\\times 4=8$",
          "$\\because$ 题图中点 $B$ 在 $y$ 轴正半轴上，$\\therefore B(0,8)$",
          "把 $A(4,0)$、$B(0,8)$ 代入 $y=ax+b$，得 $b=8$ 且 $4a+8=0$",
          "解得 $a=-2$，$b=8$",
          "$\\therefore$ 一次函数的表达式为 $y=-2x+8$"
        ],
        "why": "先定出直线 $AB$，后面求交点 $D$ 必须用到直线的表达式。"
      },
      {
        "title": "作垂线求点 $C$ 的坐标",
        "work": [
          "过点 $C$ 作 $CE\\perp x$ 轴于点 $E$（图中红色虚线）",
          "$\\because CE\\perp x$ 轴，$BO\\perp x$ 轴，$\\therefore CE\\parallel BO$（在同一平面内，垂直于同一条直线的两条直线互相平行）",
          "$\\therefore\\triangle ACE\\sim\\triangle ABO$（平行于三角形一边的直线截其他两边所得的三角形与原三角形相似）",
          "$\\because BC=3AC$，点 $C$ 在线段 $AB$ 上",
          "$\\therefore AB=AC+BC=4AC$，即 $\\dfrac{AC}{AB}=\\dfrac{1}{4}$",
          "$\\therefore\\dfrac{CE}{OB}=\\dfrac{AE}{OA}=\\dfrac{AC}{AB}=\\dfrac{1}{4}$（相似三角形的对应边成比例）",
          "$\\therefore CE=\\dfrac{1}{4}\\times 8=2$，$AE=\\dfrac{1}{4}\\times 4=1$",
          "$\\therefore OE=OA-AE=4-1=3$",
          "$\\therefore C(3,2)$"
        ],
        "why": "$BC=3AC$ 是斜线段上的比例，向 $x$ 轴作垂线能把斜线段的比直接转成横坐标和纵坐标的长度。"
      },
      {
        "title": "求 $k$ 并联立求点 $D$ 的坐标",
        "work": [
          "把 $C(3,2)$ 代入 $y=\\dfrac{k}{x}$，得 $k=3\\times 2=6$",
          "$\\therefore$ 反比例函数的表达式为 $y=\\dfrac{6}{x}$",
          "联立 $y=-2x+8$ 与 $y=\\dfrac{6}{x}$，得 $-2x+8=\\dfrac{6}{x}$",
          "$-2x^2+8x=6$（两边都乘正数 $x$）",
          "$2x^2-8x+6=0$（移项整理）",
          "$x^2-4x+3=0$（两边都除以 $2$）",
          "$(x-1)(x-3)=0$（因式分解）",
          "$x_1=1$，$x_2=3$",
          "$x=3$ 对应点 $C(3,2)$；当 $x=1$ 时，$y=\\dfrac{6}{1}=6$",
          "$\\therefore$ 点 $D$ 的坐标为 $(1,6)$"
        ],
        "why": "两个函数图象的交点同时满足两个表达式，解方程组就能把另一个交点求出来。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 点 $D$ 的坐标为 $(1,6)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 390\"><polygon points=\"260.36,332.47 213.09,265.41 213.09,332.47\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"24\" y1=\"332.47\" x2=\"336\" y2=\"332.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"71.27\" y1=\"366\" x2=\"71.27\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M336,332.47 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M71.27,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"103.42,36.62 104.81,48.92 106.21,60.24 107.6,70.69 109,80.37 110.39,89.36 111.79,97.73 113.18,105.54 114.57,112.85 115.97,119.7 117.36,126.14 118.76,132.2 120.15,137.91 121.55,143.31 122.94,148.41 124.34,153.25 125.73,157.84 127.13,162.2 128.52,166.35 129.91,170.3 131.31,174.06 132.7,177.66 134.1,181.1 135.49,184.38 136.89,187.53 138.28,190.55 139.68,193.44 141.07,196.22 142.47,198.89 143.86,201.45 145.25,203.92 146.65,206.3 148.04,208.59 149.44,210.8 150.83,212.94 152.23,215 153.62,216.98 155.02,218.91 156.41,220.77 157.81,222.57 159.2,224.31 160.59,226 161.99,227.64 163.38,229.22 164.78,230.76 166.17,232.26 167.57,233.71 168.96,235.12 170.36,236.49 171.75,237.82 173.15,239.12 174.54,240.38 175.93,241.6 177.33,242.8 178.72,243.96 180.12,245.1 181.51,246.2 182.91,247.28 184.3,248.33 185.7,249.36 187.09,250.36 188.49,251.33 189.88,252.29 191.27,253.22 192.67,254.13 194.06,255.02 195.46,255.89 196.85,256.74 198.25,257.57 199.64,258.39 201.04,259.18 202.43,259.96 203.83,260.72 205.22,261.47 206.61,262.2 208.01,262.92 209.4,263.62 210.8,264.31 212.19,264.98 213.59,265.65 214.98,266.29 216.38,266.93 217.77,267.55 219.17,268.17 220.56,268.77 221.95,269.36 223.35,269.94 224.74,270.5 226.14,271.06 227.53,271.61 228.93,272.15 230.32,272.68 231.72,273.2 233.11,273.71 234.51,274.21 235.9,274.7 237.29,275.19 238.69,275.67 240.08,276.13 241.48,276.6 242.87,277.05 244.27,277.5 245.66,277.94 247.06,278.37 248.45,278.79 249.85,279.21 251.24,279.63 252.63,280.03 254.03,280.43 255.42,280.83 256.82,281.22 258.21,281.6 259.61,281.97 261,282.35 262.4,282.71 263.79,283.07 265.19,283.43 266.58,283.78 267.97,284.12 269.37,284.46 270.76,284.8 272.16,285.13 273.55,285.46 274.95,285.78 276.34,286.1 277.74,286.41 279.13,286.72 280.53,287.02 281.92,287.32 283.31,287.62 284.71,287.91 286.1,288.2 287.5,288.49 288.89,288.77 290.29,289.05 291.68,289.32 293.08,289.59 294.47,289.86 295.87,290.13 297.26,290.39 298.65,290.65 300.05,290.9 301.44,291.15 302.84,291.4 304.23,291.65 305.63,291.89 307.02,292.13 308.42,292.37 309.81,292.6 311.21,292.83 312.6,293.06 313.99,293.29 315.39,293.51 316.78,293.73 318.18,293.95 319.57,294.17 320.97,294.38 322.36,294.59 323.76,294.8 325.15,295.01 326.55,295.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.36\" y1=\"37.41\" x2=\"279.27\" y2=\"359.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.27\" y1=\"332.47\" x2=\"213.09\" y2=\"265.41\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.27\" y1=\"332.47\" x2=\"118.55\" y2=\"131.29\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.09\" y1=\"265.41\" x2=\"213.09\" y2=\"332.47\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"332\" y=\"350.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"79.27\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"57.27\" y=\"348.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"213.09,323.47 204.09,323.47 204.09,332.47\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"260.36\" cy=\"332.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.36\" y=\"325.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"71.27\" cy=\"64.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"53.27\" y=\"68.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"213.09\" cy=\"265.41\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"221.09\" y=\"256.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"118.55\" cy=\"131.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"126.55\" y=\"126.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D</text><circle cx=\"213.09\" cy=\"332.47\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"207.09\" y=\"348.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"280.36\" y=\"325.47\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">(4, 0)</text><text x=\"235.09\" y=\"256.41\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">(3, 2)</text><text x=\"140.55\" y=\"126.29\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">(1, 6)</text></svg>",
        "caption": "过点 $C$ 作 $CE\\perp x$ 轴，用 $\\triangle ACE\\sim\\triangle ABO$ 求点 $C(3,2)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "新作的垂线 $CE$，求出 $C(3,2)$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ACE$，与 $\\triangle ABO$ 相似比为 $1:4$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "联立求出的点 $D(1,6)$"
          }
        ]
      }
    ],
    "check": "利用反比例函数与直线的对称性验一遍：点 $B(0,8)$ 到点 $D(1,6)$ 横坐标加 $1$、纵坐标减 $2$；点 $C(3,2)$ 到点 $A(4,0)$ 也是横坐标加 $1$、纵坐标减 $2$，满足 $BD=AC$，正确。",
    "pitfalls": [
      "看到 $BC=3AC$ 误以为 $AC:AB=1:3$，把点 $C$ 算成三等分点，实际上 $AB=AC+BC=4AC$，是四等分点。",
      "算出 $AE=1$ 就误把 $1$ 当成点 $C$ 的横坐标，忘记 $OE=OA-AE=4-1=3$。"
    ],
    "summary": "一次函数与反比例函数交点含线段比：过分点向坐标轴作垂线证相似求坐标，定出 $k$ 后再联立求另一交点。"
  },
  "15": {
    "answer": "$\\frac{\\sqrt{2}}{2}$",
    "knowledge": [
      {
        "name": "翻折（轴对称）的性质",
        "content": "翻折前后的两个图形全等，对应边相等、对应角相等。题目出现翻折时，先写出所有相等的边和角。"
      },
      {
        "name": "构造等腰三角形把二倍角转化为一倍角",
        "content": "已知一个直角三角形里含有 $2\\alpha$ 角、要求 $\\tan\\alpha$ 时，沿斜边所在直线或邻边延长线上截取等于斜边的线段，利用“等边对等角”和“三角形外角等于不相邻两内角之和”就能构造出角 $\\alpha$ 所在的直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "对边平行且相等：$AD\\parallel BC$，$AD=BC=5$，提供内错角相等。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            2,
            "$\\angle ADF=\\angle DEC$（两直线平行，内错角相等）"
          ]
        ]
      },
      {
        "q": "将 $\\triangle ABE$ 沿过点 $A$ 的直线 $AE$ 翻折得到 $\\triangle AFE$，$D$，$F$，$E$ 恰好三点共线",
        "m": "翻折得 $EF=BE=2$、$\\angle AEF=\\angle AEB$；再结合平行线内错角能证 $\\triangle ADE$ 是等腰三角形，得 $DE=AD=5$。",
        "at": [
          [
            1,
            "$\\because\\triangle AFE$ 由 $\\triangle ABE$ 沿 $AE$ 翻折得到"
          ]
        ]
      },
      {
        "q": "$AF$ 平分 $\\angle EAD$",
        "m": "得到 $\\angle DAF=\\angle FAE=\\dfrac{1}{2}\\angle EAD$，既能把 $\\angle EDC$ 转移成 $\\angle DAF$，又能造出与 $AF$ 平行的辅助线。",
        "at": [
          [
            3,
            "$\\because AF$ 平分 $\\angle EAD$"
          ]
        ]
      },
      {
        "q": "$AD=5$，$BE=2$",
        "m": "算出 $DE=5$、$DF=5-2=3$、$EC=5-2=3$，出现 $DF=EC$，正好证一对全等三角形。",
        "at": [
          [
            1,
            "$\\therefore DE=AD=5$（等角对等边），$DF=DE-EF=5-2=3$"
          ],
          [
            1,
            "$EC=BC-BE=5-2=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\tan\\angle EDC$ 的值",
        "m": "先把 $\\angle EDC$ 转移到可算边长的直角三角形中，再求对边与邻边的比。"
      }
    ],
    "idea": "先由翻折和平行证出 $DE=AD=5$，得出 $DF=EC=3$，进而证 $\\triangle ADF\\cong\\triangle DEC$ 把 $\\angle EDC$ 换成 $\\angle DAF$；再延长 $EA$ 到 $P$ 使 $AP=AD=5$，连 $DP$，一步同时得到 $AF\\parallel DP$（算出 $AE=\\dfrac{10}{3}$）和 $\\angle P=\\angle EDC$；最后在等腰 $\\triangle ADE$ 中作高 $DH\\perp AE$，在 $\\mathrm{Rt}\\triangle DHP$ 中直接求 $\\tan\\angle P$。",
    "steps": [
      {
        "title": "求 $DE$、$DF$、$EC$ 的长",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore AD\\parallel BC$，$BC=AD=5$（平行四边形的对边平行且相等）",
          "$\\therefore\\angle DAE=\\angle AEB$（两直线平行，内错角相等）",
          "$\\because\\triangle AFE$ 由 $\\triangle ABE$ 沿 $AE$ 翻折得到，且 $D$、$F$、$E$ 三点共线",
          "$\\therefore EF=BE=2$，$\\angle AED=\\angle AEF=\\angle AEB$（翻折前后对应边相等，对应角相等）",
          "$\\therefore\\angle DAE=\\angle AED$",
          "$\\therefore DE=AD=5$（等角对等边），$DF=DE-EF=5-2=3$",
          "$EC=BC-BE=5-2=3$"
        ],
        "why": "平行线加翻折常常产生等腰三角形，求出 $DE=5$ 后立刻发现 $DF$ 和 $EC$ 都是 $3$。"
      },
      {
        "title": "证 $\\triangle ADF\\cong\\triangle DEC$，转移 $\\angle EDC$",
        "work": [
          "在 $\\triangle ADF$ 和 $\\triangle DEC$ 中：",
          "$AD=DE=5$",
          "$\\angle ADF=\\angle DEC$（两直线平行，内错角相等）",
          "$DF=EC=3$",
          "$\\therefore\\triangle ADF\\cong\\triangle DEC$（SAS）",
          "$\\therefore\\angle EDC=\\angle DAF$（全等三角形的对应角相等）"
        ],
        "why": "$\\triangle DEC$ 里不知道高，先把 $\\angle EDC$ 换成相等的 $\\angle DAF$，而 $\\angle DAF$ 是 $\\angle EAD$ 的一半。"
      },
      {
        "title": "延长 $EA$ 到 $P$ 使 $AP=AD=5$，求 $AE$ 并转移角",
        "work": [
          "延长 $EA$ 到点 $P$，使 $AP=AD=5$，连接 $DP$（图中红色虚线）",
          "$\\because AP=AD$，$\\therefore\\angle P=\\angle ADP$（等边对等角）",
          "$\\because\\angle EAD=\\angle P+\\angle ADP=2\\angle ADP$（三角形的外角等于与它不相邻的两个内角的和）",
          "$\\because AF$ 平分 $\\angle EAD$，$\\therefore\\angle EAD=2\\angle DAF$",
          "$\\therefore\\angle DAF=\\angle ADP=\\angle P$",
          "$\\therefore\\angle EDC=\\angle P$，且 $AF\\parallel DP$（内错角相等，两直线平行）",
          "$\\therefore\\triangle EAF\\sim\\triangle EPD$（平行于三角形一边的直线截其他两边所得的三角形与原三角形相似）",
          "$\\therefore\\dfrac{EA}{EP}=\\dfrac{EF}{ED}$（相似三角形的对应边成比例）",
          "$\\dfrac{EA}{EA+5}=\\dfrac{2}{5}$（代入 $EP=EA+AP=EA+5$，$EF=2$，$ED=5$）",
          "$5EA=2(EA+5)$（交叉相乘）",
          "$5EA=2EA+10$（去括号）",
          "$3EA=10$（移项合并），$EA=\\dfrac{10}{3}$"
        ],
        "why": "延长 $EA$ 截取 $AP=AD$ 一举两得：既造出了等于 $\\angle EDC$ 的 $\\angle P$，又让 $DP$ 平行于角平分线 $AF$，用相似就把 $AE$ 算出来了。"
      },
      {
        "title": "作高 $DH\\perp AE$，在 $\\mathrm{Rt}\\triangle DHP$ 中求 $\\tan\\angle EDC$",
        "work": [
          "过点 $D$ 作 $DH\\perp AE$ 于点 $H$（图中蓝色虚线）",
          "$\\because DA=DE=5$，$DH\\perp AE$",
          "$\\therefore AH=\\dfrac{1}{2}AE=\\dfrac{1}{2}\\times\\dfrac{10}{3}=\\dfrac{5}{3}$（等腰三角形三线合一）",
          "在 $\\mathrm{Rt}\\triangle DAH$ 中，$DH=\\sqrt{AD^2-AH^2}=\\sqrt{5^2-\\left(\\dfrac{5}{3}\\right)^2}=\\sqrt{25-\\dfrac{25}{9}}=\\sqrt{\\dfrac{200}{9}}=\\dfrac{10\\sqrt{2}}{3}$（勾股定理）",
          "$PH=PA+AH=5+\\dfrac{5}{3}=\\dfrac{20}{3}$",
          "在 $\\mathrm{Rt}\\triangle DHP$ 中，$\\tan\\angle P=\\dfrac{DH}{PH}=\\dfrac{\\dfrac{10\\sqrt{2}}{3}}{\\dfrac{20}{3}}=\\dfrac{\\sqrt{2}}{2}$",
          "$\\therefore\\tan\\angle EDC=\\tan\\angle P=\\dfrac{\\sqrt{2}}{2}$"
        ],
        "why": "点 $P$、$A$、$H$ 在同一条直线上，$DH\\perp AE$ 让 $\\triangle DHP$ 成为直角三角形，对边 $DH$ 和邻边 $PH$ 都能直接算出来。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore\\tan\\angle EDC=\\tan\\angle P=\\dfrac{\\sqrt{2}}{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 427.05\"><polygon points=\"319.02,244.39 137.91,308.42 47.36,52.29\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"115.27,244.39 319.02,244.39 223.94,321.22\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"319.02,244.39 160.55,372.45 282.8,372.45\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"115.27,244.39 79.05,372.45 282.8,372.45 319.02,244.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"115.27\" y1=\"244.39\" x2=\"160.55\" y2=\"372.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"115.27\" y1=\"244.39\" x2=\"223.94\" y2=\"321.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"319.02\" y1=\"244.39\" x2=\"160.55\" y2=\"372.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"115.27\" y1=\"244.39\" x2=\"47.36\" y2=\"52.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"319.02\" y1=\"244.39\" x2=\"47.36\" y2=\"52.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"319.02\" y1=\"244.39\" x2=\"137.91\" y2=\"308.42\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"146.4,305.42 143.4,296.93 134.91,299.93\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M65.32,64.99 A22,22 0 0,1 54.69,73.03\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M135.27,244.39 A20,20 0 0,1 131.6,255.93\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M312.49,267.48 A24,24 0 0,1 300.36,259.47\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"115.27\" cy=\"244.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"97.27\" y=\"248.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"79.05\" cy=\"372.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"63.05\" y=\"384.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"282.8\" cy=\"372.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"288.8\" y=\"384.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"319.02\" cy=\"244.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"327.02\" y=\"248.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"160.55\" cy=\"372.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"154.55\" y=\"389.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"223.94\" cy=\"321.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"229.94\" y=\"338.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"47.36\" cy=\"52.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"31.36\" y=\"48.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"137.91\" cy=\"308.42\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"116.91\" y=\"316.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
        "caption": "延长 $EA$ 到 $P$ 使 $AP=AD$，连 $DP$，作 $DH\\perp AE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $AP$ 和 $DP$（$AP=AD=5$），且 $DP\\parallel AF$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "高 $DH\\perp AE$，围出 $\\mathrm{Rt}\\triangle DHP$（蓝色填充）"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "全等三角形 $\\triangle ADF\\cong\\triangle DEC$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "相等的角 $\\angle P=\\angle DAF=\\angle EDC$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没有发现 $DF=EC=3$，一直在 $\\triangle DEC$ 内部硬算高和边长，找不到突破口。",
      "把等腰三角形底边 $AE$ 算成 $\\dfrac{10}{3}$ 后，计算 $PH$ 时漏加 $AH=\\dfrac{5}{3}$ 或者错加上了整条 $AE$。"
    ],
    "summary": "翻折与角平分线结合求半角正切：先用翻折与平行找等腰三角形和全等转移角，再沿腰的反向延长线截等长线段构造平行线和半角直角三角形。"
  },
  "16": {
    "answer": "$3-2\\sqrt{2}$",
    "knowledge": [
      {
        "name": "实数混合运算常用法则",
        "content": "负整数指数幂：$a^{-1}=\\dfrac{1}{a}$（$a\\ne 0$）；零次幂：$a^0=1$（$a\\ne 0$）；绝对值：负数的绝对值是它的相反数；特殊角三角函数：$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$；二次根式化简：$\\sqrt{8}=2\\sqrt{2}$。"
      }
    ],
    "keys": [
      {
        "q": "$\\left(\\frac{1}{3}\\right)^{-1}+|1-\\sqrt{3}|-2\\sin 60^\\circ+(\\pi-2023)^0-\\sqrt{8}$",
        "m": "式子由五部分组成：负一次幂取倒数、负数去绝对值变号、代入 $\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$、非零数的 $0$ 次幂为 $1$、把 $\\sqrt{8}$ 化为 $2\\sqrt{2}$。",
        "at": [
          [
            1,
            "$\\left(\\dfrac{1}{3}\\right)^{-1}=3$"
          ],
          [
            1,
            "$|1-\\sqrt{3}|=\\sqrt{3}-1$"
          ],
          [
            1,
            "$2\\sin 60^\\circ=2\\times\\dfrac{\\sqrt{3}}{2}=\\sqrt{3}$"
          ],
          [
            1,
            "$(\\pi-2023)^0=1$"
          ],
          [
            1,
            "$\\sqrt{8}=\\sqrt{4\\times 2}=2\\sqrt{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算",
        "m": "先逐项算出来，再合并同类项和同类二次根式。"
      }
    ],
    "idea": "先把式子里的五项逐一化简，再把常数项合并、带 $\\sqrt{3}$ 的项合并，留下最简结果。",
    "steps": [
      {
        "title": "逐项化简每一部分",
        "work": [
          "$\\left(\\dfrac{1}{3}\\right)^{-1}=3$（负整数指数幂等于底数的倒数）",
          "$|1-\\sqrt{3}|=\\sqrt{3}-1$（因为 $1<\\sqrt{3}$，所以 $1-\\sqrt{3}<0$，负数的绝对值是它的相反数）",
          "$2\\sin 60^\\circ=2\\times\\dfrac{\\sqrt{3}}{2}=\\sqrt{3}$",
          "$(\\pi-2023)^0=1$（任何非零数的 $0$ 次幂等于 $1$）",
          "$\\sqrt{8}=\\sqrt{4\\times 2}=2\\sqrt{2}$"
        ],
        "why": "把五种不同运算拆开逐项算，每一步都不容易出错。"
      },
      {
        "title": "代入原式并合并同类项",
        "work": [
          "原式 $=3+(\\sqrt{3}-1)-\\sqrt{3}+1-2\\sqrt{2}$",
          "$=3+\\sqrt{3}-1-\\sqrt{3}+1-2\\sqrt{2}$（去括号）",
          "$=(3-1+1)+(\\sqrt{3}-\\sqrt{3})-2\\sqrt{2}$（分组结合）",
          "$=3-2\\sqrt{2}$"
        ],
        "why": "$\\sqrt{3}$ 和 $-\\sqrt{3}$ 刚好抵消，$-1$ 和 $+1$ 也抵消，最后只剩 $3-2\\sqrt{2}$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=3-2\\sqrt{2}$"
    ],
    "pitfalls": [
      "把 $|1-\\sqrt{3}|$ 直接去掉绝对值写成 $1-\\sqrt{3}$，忘记比较 $1$ 和 $\\sqrt{3}$ 的大小。",
      "把 $\\left(\\dfrac{1}{3}\\right)^{-1}$ 错算成 $-\\dfrac{1}{3}$ 或 $-3$（负指数表示取倒数，不变正负号），或把 $(\\pi-2023)^0$ 错算成 $0$。"
    ],
    "summary": "实数混合运算：先逐项算出幂、绝对值、特殊角三角函数和根式，再合并常数项和同类二次根式。"
  },
  "17": {
    "answer": "$6$",
    "knowledge": [
      {
        "name": "分式的混合运算",
        "content": "先算括号里的通分与加减，再把除法变成乘以除式的倒数，能因式分解的分子、分母先分解再约分。"
      },
      {
        "name": "整体代入求值",
        "content": "化简后的代数式里只出现 $x-y$ 这个整体时，不需要单独求出 $x$ 和 $y$，直接把已知条件变形出 $x-y$ 的值整体代入。"
      }
    ],
    "keys": [
      {
        "q": "$x-y-3=0$",
        "m": "移项得到 $x-y=3$，后面整体代入化简结果。",
        "at": [
          [
            2,
            "$\\because x-y-3=0$，$\\therefore x-y=3$"
          ]
        ]
      },
      {
        "q": "$\\left(x-\\frac{2xy-y^2}{x}\\right)\\div\\frac{x-y}{2x}$",
        "m": "先通分算括号里的减法，注意分数线自带括号，减号要分配给分子里的每一项。",
        "at": [
          [
            1,
            "原式 $=\\left(\\dfrac{x^2}{x}-\\dfrac{2xy-y^2}{x}\\right)\\cdot\\dfrac{2x}{x-y}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求代数式",
        "m": "先化简成最简整式，再代入 $x-y=3$ 计算。"
      }
    ],
    "idea": "先把括号里的 $x$ 写成 $\\dfrac{x^2}{x}$ 通分相减，把分子分解成 $(x-y)^2$，再把除法改成乘法约分，最后整体代入 $x-y=3$。",
    "steps": [
      {
        "title": "先化简分式",
        "work": [
          "原式 $=\\left(\\dfrac{x^2}{x}-\\dfrac{2xy-y^2}{x}\\right)\\cdot\\dfrac{2x}{x-y}$（括号内通分，除以一个分式等于乘它的倒数）",
          "$=\\dfrac{x^2-(2xy-y^2)}{x}\\cdot\\dfrac{2x}{x-y}$（同分母分式相减，分子整体加括号再相减）",
          "$=\\dfrac{x^2-2xy+y^2}{x}\\cdot\\dfrac{2x}{x-y}$（去括号，$-(-y^2)=+y^2$）",
          "$=\\dfrac{(x-y)^2}{x}\\cdot\\dfrac{2x}{x-y}$（完全平方公式因式分解）",
          "$=2(x-y)$（分子分母同时约去 $x$ 和 $x-y$）"
        ],
        "why": "先化简再代入，计算量最小，而且题目并没有单独给出 $x$ 和 $y$ 的值，只能通过化简凑出 $x-y$。"
      },
      {
        "title": "整体代入求值",
        "work": [
          "$\\because x-y-3=0$，$\\therefore x-y=3$（移项）",
          "$\\therefore$ 原式 $=2\\times 3=6$"
        ],
        "why": "化简后的结果正好是 $2(x-y)$，把 $x-y=3$ 直接代进去就出结果。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 原式 $=2\\times 3=6$"
    ],
    "check": "取一组满足 $x-y-3=0$ 的具体数验一遍：取 $x=4$、$y=1$，代入原式得 $\\left(4-\\dfrac{2\\times 4\\times 1-1^2}{4}\\right)\\div\\dfrac{4-1}{2\\times 4}=\\left(4-\\dfrac{7}{4}\\right)\\div\\dfrac{3}{8}=\\dfrac{9}{4}\\times\\dfrac{8}{3}=6$，正确。",
    "pitfalls": [
      "通分相减时忘记给分子 $2xy-y^2$ 加括号，错写成 $x^2-2xy-y^2$，导致后面无法用完全平方公式因式分解。"
    ],
    "summary": "分式化简求值：括号内通分时分子整体加括号防变号错，除改乘后先因式分解再约分，最后整体代入。"
  },
  "18": {
    "answer": "$DE=BF$（证明见步骤）",
    "knowledge": [
      {
        "name": "平行四边形的性质",
        "content": "平行四边形的对边平行且相等。题目给出平行四边形时，可以立刻得到两组对边相等以及平行线带来的内错角相等。"
      },
      {
        "name": "全等三角形的判定（ASA）与性质",
        "content": "两角和它们的夹边分别相等的两个三角形全等（ASA）；全等三角形的对应边相等。证明两条线段相等时，常用全等三角形过渡。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "提供 $AD\\parallel BC$（得出内错角相等）和 $AD=BC$（最后做减法用）。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            2,
            "$\\because AD=BC$，$AE=CF$"
          ]
        ]
      },
      {
        "q": "点 $O$ 为平行四边形 $ABCD$ 对角线 $AC$ 的中点",
        "m": "中点把 $AC$ 分成相等的两段，即 $OA=OC$。",
        "at": [
          [
            1,
            "$\\because$ 点 $O$ 是 $AC$ 的中点"
          ]
        ]
      },
      {
        "q": "过点 $O$ 的直线与 $AD$，$BC$ 分别相交于点 $E$，$F$",
        "m": "直线 $EF$ 与 $AC$ 交于点 $O$，形成一对对顶角 $\\angle AOE=\\angle COF$。",
        "at": [
          [
            1,
            "$\\angle AOE=\\angle COF$（对顶角相等）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$DE=BF$",
        "m": "先证 $AE=CF$，再用等长对边 $AD=BC$ 分别减去 $AE$ 和 $CF$。"
      }
    ],
    "idea": "先证 $\\triangle AOE\\cong\\triangle COF$（ASA）得出 $AE=CF$，再由平行四边形对边相等 $AD=BC$，两边相减即得 $DE=BF$。",
    "steps": [
      {
        "title": "证明 $\\triangle AOE\\cong\\triangle COF$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore AD\\parallel BC$，$AD=BC$（平行四边形的对边平行且相等）",
          "$\\therefore\\angle OAE=\\angle OCF$（两直线平行，内错角相等）",
          "$\\because$ 点 $O$ 是 $AC$ 的中点",
          "$\\therefore OA=OC$（线段中点的定义）",
          "在 $\\triangle AOE$ 和 $\\triangle COF$ 中：",
          "$\\angle OAE=\\angle OCF$",
          "$OA=OC$",
          "$\\angle AOE=\\angle COF$（对顶角相等）",
          "$\\therefore\\triangle AOE\\cong\\triangle COF$（ASA）",
          "$\\therefore AE=CF$（全等三角形的对应边相等）"
        ],
        "why": "$DE$ 和 $BF$ 所在的大三角形不易直接证全等，而 $AE$ 和 $CF$ 分别在 $\\triangle AOE$ 与 $\\triangle COF$ 中，条件齐全。"
      },
      {
        "title": "由等量相减得出 $DE=BF$",
        "work": [
          "$\\because AD=BC$，$AE=CF$",
          "$\\therefore AD-AE=BC-CF$（等量减等量，差相等）",
          "即 $DE=BF$"
        ],
        "why": "点 $E$ 在边 $AD$ 上，点 $F$ 在边 $BC$ 上，整条边减去相等的一段，剩下的两段一定相等。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "即 $DE=BF$"
    ],
    "pitfalls": [
      "写全等三角形对应顶点顺序时写错，如写成 $\\triangle AOE\\cong\\triangle FOC$，对应关系不对容易丢步骤分。"
    ],
    "summary": "平行四边形里过对角线中点画直线：利用“对边平行得内错角、中点得等边、相交得对顶角”用 ASA 证全等。"
  },
  "19": {
    "answer": "（1）$\\sqrt{5}$ 米（约 $2.24$ 米）；（2）约 $2.57$ 米",
    "knowledge": [
      {
        "name": "坡度的定义",
        "content": "斜坡的坡度 $i$ 是斜坡的铅直高度与水平宽度的比，即 $i=\\dfrac{h}{l}$。坡度为 $1:2$ 时，设铅直高度为 $x$，则水平宽度为 $2x$，再用勾股定理求未知数。"
      },
      {
        "name": "解直角三角形求高度与水平距离",
        "content": "把斜着的线段（斜坡、钓竿、鱼线）通过作铅垂线和水平线分解成直角三角形，利用 $\\sin$、$\\cos$、$\\tan$ 分别求出每段的竖直高度和水平投影长度。"
      }
    ],
    "keys": [
      {
        "q": "斜坡 $AB$ 的坡度为 $1:2$，$AB$ 长为 $5$ 米",
        "m": "作 $AE\\perp BD$ 的延长线于 $E$，设 $AE=x$、$BE=2x$，由勾股定理算出 $AE$ 和 $BE$。",
        "at": [
          [
            1,
            "$\\because$ 斜坡 $AB$ 的坡度为 $1:2$"
          ],
          [
            1,
            "$x^2+(2x)^2=5^2$"
          ]
        ]
      },
      {
        "q": "钓竿 $AC$ 与水平线的夹角是 $50^\\circ$，其长为 $6$ 米",
        "m": "在 $\\mathrm{Rt}\\triangle AGC$ 中用 $6\\cos 50^\\circ$ 和 $6\\sin 50^\\circ$ 算出水平长 $AG$ 和竖直高 $CG$。",
        "at": [
          [
            2,
            "在 $\\mathrm{Rt}\\triangle AGC$ 中，$\\angle CAG=50^\\circ$，$AC=6$"
          ]
        ]
      },
      {
        "q": "钓竿 $AC$ 与钓鱼线 $CD$ 的夹角是 $65^\\circ$",
        "m": "减去 $\\angle ACG=40^\\circ$ 得到 $\\angle FCD=25^\\circ$，进而得到 $\\angle CDF=65^\\circ$，正好用上题目给的 $\\tan 65^\\circ$。",
        "at": [
          [
            3,
            "$\\therefore\\angle FCD=\\angle ACD-\\angle ACG=65^\\circ-40^\\circ=25^\\circ$"
          ]
        ]
      },
      {
        "q": "结果精确到 $0.01$",
        "m": "中间计算至少保留三位小数，最后一步四舍五入保留两位小数。",
        "at": [
          [
            1,
            "$\\therefore AE=\\sqrt{5}\\approx 2.236\\approx 2.24$（米）"
          ],
          [
            4,
            "$BD\\approx 3.858+3.185-4.472=2.571\\approx 2.57$（米）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $A$ 到水平面 $BD$ 的距离",
        "m": "求垂线段 $AE$ 的长。"
      },
      {
        "goal": true,
        "q": "求浮漂 $D$ 与斜坡下端 $B$ 之间的距离",
        "m": "先算点 $E$ 到点 $D$ 的总水平距离 $EF+FD$，再减去 $EB$。"
      }
    ],
    "idea": "第（1）问过点 $A$ 作 $AE\\perp DB$ 延长线，用坡度 $1:2$ 和勾股定理求 $AE$ 和 $BE$。第（2）问过点 $C$ 作 $CF\\perp BD$，延长过 $A$ 的水平线交 $CF$ 于 $G$，依次在 $\\mathrm{Rt}\\triangle AGC$ 和 $\\mathrm{Rt}\\triangle CFD$ 里求出 $EF$ 和 $DF$，再用 $BD=EF+DF-BE$ 算出答案。",
    "steps": [
      {
        "title": "（1）作高 $AE$，利用坡度和勾股定理求 $AE$ 与 $BE$",
        "work": [
          "过点 $A$ 作 $AE\\perp DB$ 的延长线于点 $E$（图中红色虚线）",
          "$\\because$ 斜坡 $AB$ 的坡度为 $1:2$",
          "$\\therefore\\dfrac{AE}{BE}=\\dfrac{1}{2}$",
          "设 $AE=x$ 米（$x>0$），则 $BE=2x$ 米",
          "在 $\\mathrm{Rt}\\triangle AEB$ 中，$AE^2+BE^2=AB^2$（勾股定理）",
          "$x^2+(2x)^2=5^2$（代入 $AE=x$，$BE=2x$，$AB=5$）",
          "$5x^2=25$（合并同类项）",
          "$x^2=5$（两边都除以 $5$）",
          "$x=\\sqrt{5}$（$x>0$，取正数）",
          "$\\therefore AE=\\sqrt{5}\\approx 2.236\\approx 2.24$（米），$BE=2\\sqrt{5}\\approx 2\\times 2.236=4.472$（米）",
          "答：点 $A$ 到水平面 $BD$ 的距离为 $\\sqrt{5}$ 米（约 $2.24$ 米）"
        ],
        "why": "点到直线的距离就是垂线段的长度，顺便把水平宽度 $BE$ 也算出来留给第（2）问用。"
      },
      {
        "title": "（2）作垂线 $CF$ 和水平线 $AG$，求 $AG$ 和 $CF$",
        "work": [
          "过点 $C$ 作 $CF\\perp BD$ 所在直线于点 $F$（图中蓝色虚线），延长过点 $A$ 的水平线交 $CF$ 于点 $G$（图中绿色虚线）",
          "$\\because AE\\perp EF$，$CF\\perp EF$，$AG\\parallel EF$",
          "$\\therefore\\angle AEF=\\angle EFG=90^\\circ$（垂直的定义），$\\angle AGF=180^\\circ-\\angle EFG=90^\\circ$（两直线平行，同旁内角互补）",
          "$\\therefore$ 四边形 $AEFG$ 是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore EF=AG$，$GF=AE=\\sqrt{5}$（矩形的对边相等）",
          "在 $\\mathrm{Rt}\\triangle AGC$ 中，$\\angle CAG=50^\\circ$，$AC=6$",
          "$AG=AC\\cdot\\cos 50^\\circ\\approx 6\\times 0.643=3.858$（米），所以 $EF=AG\\approx 3.858$（米）",
          "$CG=AC\\cdot\\sin 50^\\circ\\approx 6\\times 0.766=4.596$（米）",
          "$\\therefore CF=CG+GF\\approx 4.596+2.236=6.832$（米）"
        ],
        "why": "把钓竿 $AC$ 分解为水平长 $AG$ 和竖直高 $CG$，再加上矩形的高 $GF=AE$，就得到竿尖 $C$ 到水面的总高度 $CF$。"
      },
      {
        "title": "（2）在 $\\mathrm{Rt}\\triangle CFD$ 中求 $DF$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle AGC$ 中，$\\angle ACG=90^\\circ-\\angle CAG=90^\\circ-50^\\circ=40^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle FCD=\\angle ACD-\\angle ACG=65^\\circ-40^\\circ=25^\\circ$",
          "在 $\\mathrm{Rt}\\triangle CFD$ 中，$\\angle CDF=90^\\circ-\\angle FCD=90^\\circ-25^\\circ=65^\\circ$（直角三角形的两个锐角互余）",
          "$\\because\\tan\\angle CDF=\\dfrac{CF}{DF}$",
          "$\\therefore DF=\\dfrac{CF}{\\tan 65^\\circ}\\approx\\dfrac{6.832}{2.145}\\approx 3.185$（米）"
        ],
        "why": "参考数据给的是 $65^\\circ$ 而不是 $25^\\circ$，求出 $\\angle CDF=65^\\circ$ 就能直接套用 $\\tan 65^\\circ$。"
      },
      {
        "title": "（2）计算 $BD$ 的长",
        "work": [
          "从点 $E$ 到点 $D$ 的总水平距离 $ED=EF+DF$",
          "$\\because$ 点 $E$、$F$、$B$、$D$ 都在水平面所在的直线上，点 $B$ 和点 $D$ 都在点 $E$ 的右侧（且 $EF\\approx 3.858<BE\\approx 4.472$，点 $F$ 落在 $E$、$B$ 之间）",
          "$\\therefore BD=ED-BE=EF+DF-BE$",
          "$BD\\approx 3.858+3.185-4.472=2.571\\approx 2.57$（米）",
          "答：浮漂 $D$ 与斜坡下端 $B$ 之间的距离约为 $2.57$ 米"
        ],
        "why": "以最左端的垂足 $E$ 为起点算总水平距离 $ED=EF+DF$，再减去 $BE$，就不会因为垂足 $F$ 落在点 $B$ 左边而算错。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$BD\\approx 3.858+3.185-4.472=2.571\\approx 2.57$（米）"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 399.11\"><polygon points=\"59.6,246.09 59.6,339.51 246.44,339.51\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"59.6,246.09 220.73,246.09 220.73,54.07\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"220.73,54.07 220.73,339.51 353.83,339.51\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"38.71\" y1=\"339.51\" x2=\"385.47\" y2=\"339.51\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.6\" y1=\"246.09\" x2=\"246.44\" y2=\"339.51\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.6\" y1=\"246.09\" x2=\"220.73\" y2=\"54.07\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220.73\" y1=\"54.07\" x2=\"353.83\" y2=\"339.51\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.6\" y1=\"246.09\" x2=\"59.6\" y2=\"339.51\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220.73\" y1=\"54.07\" x2=\"220.73\" y2=\"339.51\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.6\" y1=\"246.09\" x2=\"220.73\" y2=\"246.09\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"59.6,330.51 68.6,330.51 68.6,339.51\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"220.73,330.51 229.73,330.51 229.73,339.51\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"220.73,237.09 211.73,237.09 211.73,246.09\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M73.74,229.24 A22,22 0 0,1 81.6,246.09\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M231.71,77.64 A26,26 0 0,1 204.01,73.99\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"83.6\" y=\"240.09\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">50°</text><rect x=\"206.5\" y=\"83\" width=\"21\" height=\"14\" rx=\"2\" fill=\"#ffffff\" fill-opacity=\"0.9\"/><text x=\"217\" y=\"94\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#2563eb\">65°</text><circle cx=\"59.6\" cy=\"246.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.6\" y=\"250.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"246.44\" cy=\"339.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"242.44\" y=\"356.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"220.73\" cy=\"54.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"215.73\" y=\"44.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"353.83\" cy=\"339.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.83\" y=\"355.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"59.6\" cy=\"339.51\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"53.6\" y=\"356.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"220.73\" cy=\"339.51\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"206.73\" y=\"356.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"220.73\" cy=\"246.09\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"227.73\" y=\"250.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">G</text></svg>",
        "caption": "作铅垂线 $AE$、$CF$ 与水平线 $AG$，注意垂足 $F$ 在点 $B$ 的左侧",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "铅垂线 $AE\\perp BD$ 延长线，长 $\\sqrt{5}$ 米"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle AEB$，斜坡坡度为 $1:2$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "水平线 $AG$，围出绿色填充的 $\\mathrm{Rt}\\triangle AGC$ 与矩形 $AEFG$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "铅垂线 $CF\\perp BD$，围出蓝色填充的 $\\mathrm{Rt}\\triangle CFD$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把坡度 $1:2$ 错当成直角边与斜边的比，写出 $AE=\\dfrac{1}{2}AB=2.5$。坡度是竖直高度与水平宽度的比，不是与斜坡长的比。",
      "中间步骤过早四舍五入到两位小数，容易引起最终百分位误差；中间应至少保留三位小数。"
    ],
    "summary": "含坡度与仰角的实际测距题：向水平面作垂线并补出矩形，把所有斜线都分解为竖直高和水平宽，以同一最左垂足为基准作加减。"
  },
  "20": {
    "answer": "（1）$DF$ 是 $\\odot O$ 的切线（证明见步骤）；（2）$DE=\\dfrac{20}{3}$",
    "knowledge": [
      {
        "name": "圆的切线的判定",
        "content": "经过半径的外端并且垂直于这条半径的直线是圆的切线。已知直线与圆有公共点时，固定做法是“连半径，证垂直”。"
      },
      {
        "name": "直径所对的圆周角是直角",
        "content": "直径所对的圆周角等于 $90^\\circ$。已知圆的直径时，连接圆上一点与直径的另一端点，就能构造直角三角形。"
      },
      {
        "name": "平行线构造相似三角形",
        "content": "平行于三角形一边的直线和其他两边（或两边的延长线）相交，所构成的三角形与原三角形相似。"
      }
    ],
    "keys": [
      {
        "q": "$AB=AC$",
        "m": "等腰三角形两底角相等 $\\angle B=\\angle C$，并且第（2）问求出 $AC$ 就同时知道了直径 $AB$。",
        "at": [
          [
            1,
            "$\\because AB=AC$，$\\therefore\\angle B=\\angle C$"
          ],
          [
            3,
            "$\\therefore AB=AC=AF+CF=8+2=10$"
          ]
        ]
      },
      {
        "q": "以 $AB$ 为直径的圆交 $BC$ 于点 $E$",
        "m": "一方面点 $E$ 在圆上，连半径 $OE$ 得 $OB=OE$；另一方面连 $AE$ 得 $\\angle AEB=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because OB=OE$（同圆的半径相等）"
          ],
          [
            2,
            "$\\because AB$ 是 $\\odot O$ 的直径"
          ]
        ]
      },
      {
        "q": "$EF\\perp CA$ 于点 $F$",
        "m": "一方面结合 $OE\\parallel AC$ 证出 $OE\\perp DF$；另一方面得到直角三角形 $EFC$ 和 $AEF$。",
        "at": [
          [
            1,
            "$\\because EF\\perp CA$，$\\therefore\\angle AFE=90^\\circ$"
          ],
          [
            2,
            "在 $\\mathrm{Rt}\\triangle EFC$ 中，$\\angle EFC=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$CF=2$，$\\tan\\angle C=2$",
        "m": "在 $\\mathrm{Rt}\\triangle EFC$ 中算出 $EF=4$，再倒角得 $\\angle AEF=\\angle C$ 算出 $AF=8$。",
        "at": [
          [
            2,
            "$\\therefore EF=CF\\cdot\\tan\\angle C=2\\times 2=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$DF$ 是 $\\odot O$ 的切线",
        "m": "连接 $OE$，证明 $OE\\perp DF$。"
      },
      {
        "goal": true,
        "q": "求 $DE$ 的长",
        "m": "利用第（1）问已证的 $OE\\parallel AF$ 证 $\\triangle DOE\\sim\\triangle DAF$，列比例式求 $DE$。"
      }
    ],
    "idea": "第（1）问连半径 $OE$，由两个等腰三角形得出 $\\angle OEB=\\angle C$，证出 $OE\\parallel AC$，再结合 $EF\\perp AC$ 得 $OE\\perp DF$。第（2）问连 $AE$，利用直径所对圆周角是直角倒角得 $\\angle AEF=\\angle C$，依次算出 $EF=4$、$AF=8$、直径 $AB=10$、半径 $OE=5$，最后由 $\\triangle DOE\\sim\\triangle DAF$ 列方程求 $DE$。",
    "steps": [
      {
        "title": "（1）连半径 $OE$，证 $OE\\parallel AC$ 与 $OE\\perp DF$",
        "work": [
          "连接 $OE$（图中红色虚线）",
          "$\\because AB=AC$，$\\therefore\\angle B=\\angle C$（等边对等角）",
          "$\\because OB=OE$（同圆的半径相等），$\\therefore\\angle B=\\angle OEB$（等边对等角）",
          "$\\therefore\\angle OEB=\\angle C$（等量代换）",
          "$\\therefore OE\\parallel AC$（同位角相等，两直线平行）",
          "$\\because EF\\perp CA$，$\\therefore\\angle AFE=90^\\circ$（垂直的定义）",
          "$\\because OE\\parallel AC$",
          "$\\therefore\\angle OEF+\\angle AFE=180^\\circ$（两直线平行，同旁内角互补）",
          "$\\therefore\\angle OEF=180^\\circ-90^\\circ=90^\\circ$，即 $OE\\perp DF$",
          "$\\because OE$ 是 $\\odot O$ 的半径，且 $OE\\perp DF$ 于点 $E$",
          "$\\therefore DF$ 是 $\\odot O$ 的切线（切线的判定定理）"
        ],
        "why": "直线 $DF$ 与 $\\odot O$ 已经交于点 $E$，所以用“连半径、证垂直”的方法证明相切。"
      },
      {
        "title": "（2）连 $AE$，依次求 $EF$ 和 $AF$",
        "work": [
          "连接 $AE$（图中蓝色虚线）",
          "在 $\\mathrm{Rt}\\triangle EFC$ 中，$\\angle EFC=90^\\circ$，$CF=2$，$\\tan\\angle C=2$",
          "$\\because\\tan\\angle C=\\dfrac{EF}{CF}$",
          "$\\therefore EF=CF\\cdot\\tan\\angle C=2\\times 2=4$",
          "$\\because AB$ 是 $\\odot O$ 的直径",
          "$\\therefore\\angle AEB=90^\\circ$（直径所对的圆周角是直角）",
          "$\\therefore\\angle AEC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "$\\therefore\\angle AEF+\\angle FEC=90^\\circ$",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle EFC$ 中，$\\angle C+\\angle FEC=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle AEF=\\angle C$（同角的余角相等）",
          "在 $\\mathrm{Rt}\\triangle AEF$ 中，$\\tan\\angle AEF=\\dfrac{AF}{EF}=\\tan\\angle C=2$",
          "$\\therefore AF=2EF=2\\times 4=8$"
        ],
        "why": "由 $\\angle AEC=90^\\circ$ 把 $\\angle C$ 倒角变成 $\\angle AEF$，在两个直角三角形里连续用两次 $\\tan=2$，不用开根号就把 $AF$ 算出来了。"
      },
      {
        "title": "（2）求半径 $OE$，再用相似求 $DE$",
        "work": [
          "$\\because AB=AC$，$AF=8$，$CF=2$",
          "$\\therefore AB=AC=AF+CF=8+2=10$",
          "$\\therefore$ 半径 $OE=\\dfrac{1}{2}AB=5$",
          "$\\because OE\\parallel AF$（第（1）问已证 $OE\\parallel AC$）",
          "$\\therefore\\triangle DOE\\sim\\triangle DAF$（平行于三角形一边的直线截其他两边所得的三角形与原三角形相似）",
          "$\\therefore\\dfrac{OE}{AF}=\\dfrac{DE}{DF}$（相似三角形的对应边成比例）",
          "$\\dfrac{5}{8}=\\dfrac{DE}{DE+4}$（代入 $OE=5$，$AF=8$，$DF=DE+EF=DE+4$）",
          "$8DE=5(DE+4)$（交叉相乘）",
          "$8DE=5DE+20$（去括号）",
          "$3DE=20$（移项、合并同类项）",
          "$DE=\\dfrac{20}{3}$（两边都除以 $3$）"
        ],
        "why": "第（1）问证出的 $OE\\parallel AF$ 直接给出 A 字型相似，把要求的 $DE$ 和已知的 $OE$、$AF$、$EF$ 放进同一个比例式。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$DE=\\dfrac{20}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 377.75\"><polygon points=\"50.18,226.7 235.6,226.7 168.85,137.7\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"168.85,137.7 240.05,84.3 213.35,48.7\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><circle cx=\"235.6\" cy=\"226.7\" r=\"111.25\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\"/><line x1=\"50.18\" y1=\"226.7\" x2=\"346.85\" y2=\"226.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.35\" y1=\"226.7\" x2=\"213.35\" y2=\"48.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"346.85\" y1=\"226.7\" x2=\"213.35\" y2=\"48.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.18\" y1=\"226.7\" x2=\"240.05\" y2=\"84.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"235.6\" y1=\"226.7\" x2=\"168.85\" y2=\"137.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"346.85\" y1=\"226.7\" x2=\"168.85\" y2=\"137.7\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"232.85,89.7 238.25,96.9 245.45,91.5\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"174.25,144.9 167.05,150.3 161.65,143.1\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"176.9,141.72 180.92,133.68 172.87,129.65\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"235.6\" cy=\"226.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"229.6\" y=\"243.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"346.85\" cy=\"226.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"354.85\" y=\"231.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"124.35\" cy=\"226.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"109.35\" y=\"242.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"213.35\" cy=\"48.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"207.35\" y=\"39.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"50.18\" cy=\"226.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.18\" y=\"232.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"168.85\" cy=\"137.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"151.85\" y=\"131.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"240.05\" cy=\"84.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.05\" y=\"80.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "连半径 $OE$ 证切线与平行，连 $AE$ 倒角求 $AF$，再用 $\\triangle DOE\\sim\\triangle DAF$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "半径 $OE$，证 $OE\\perp DF$ 且 $OE\\parallel AF$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "弦 $AE$，由直径得 $\\angle AEB=90^\\circ$"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle DOE$，与 $\\triangle DAF$ 相似"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle EFC$，$CF=2$、$EF=4$"
          }
        ]
      }
    ],
    "check": "换勾股定理验一遍：在 $\\mathrm{Rt}\\triangle EFC$ 中 $CE=\\sqrt{2^2+4^2}=2\\sqrt{5}$；因为 $AE\\perp BC$ 且 $AB=AC$，所以 $BE=CE=2\\sqrt{5}$；在 $\\mathrm{Rt}\\triangle AEB$ 中 $AE=BE\\tan B=4\\sqrt{5}$，于是 $AB=\\sqrt{(2\\sqrt{5})^2+(4\\sqrt{5})^2}=\\sqrt{100}=10$，$OE=5$，$DF=DE+4=\\dfrac{32}{3}$，$\\dfrac{DE}{DF}=\\dfrac{20/3}{32/3}=\\dfrac{5}{8}=\\dfrac{OE}{AF}$，正确。",
    "pitfalls": [
      "第（1）问证完 $OE\\perp DF$ 后忘记说明“$OE$ 是 $\\odot O$ 的半径”，切线判定必须同时具备“经过半径外端”和“垂直于半径”两条。",
      "第（2）问把 $\\dfrac{OE}{AF}=\\dfrac{DE}{DF}$ 里的 $DF$ 错写成 $EF=4$，忘记 $DF=DE+EF$。"
    ],
    "summary": "等腰三角形与圆综合证切线：连半径用两个等腰导平行，再由平行得垂直；第二问借直径造直角，并沿用第一问的平行证相似。"
  },
  "21": {
    "answer": "（1）$20$ 人；（2）第二组频数为 $7$，第四组频数为 $4$（补全后的直方图见图解）；（3）$72$；（4）$85$；（5）$400$ 名",
    "knowledge": [
      {
        "name": "频数、百分比与总数的关系",
        "content": "总数 $=$ 某组频数 $\\div$ 该组所占百分比；某组频数 $=$ 总数 $\\times$ 该组百分比；扇形统计图中某组的圆心角 $=360^\\circ\\times$ 该组占比。"
      },
      {
        "name": "偶数个数据的中位数",
        "content": "把 $n$ 个数据从小到大排列，当 $n$ 是偶数时，中位数等于最中间两个数的平均数。已知中位数反求缺漏数据时，先确定这组数据共有几个，再判断未知数排在第几位。"
      },
      {
        "name": "用样本估计总体",
        "content": "总体中满足某条件的人数约等于总体总人数乘样本中满足该条件的比例。"
      }
    ],
    "keys": [
      {
        "q": "第一组频数为 $3$，扇形统计图中第一组占 $15\\%$",
        "src": "题图",
        "m": "同时知道第一组的频数和百分比，相除就能求出抽样总人数。",
        "at": [
          [
            1,
            "由题图知，第一组的频数是 $3$，所占百分比是 $15\\%$"
          ]
        ]
      },
      {
        "q": "第二组占 $35\\%$，第三组频数为 $6$",
        "src": "题图",
        "m": "总人数乘 $35\\%$ 得到第二组频数，再从总人数里减去前三组频数就是第四组频数。",
        "at": [
          [
            2,
            "第二组的频数为 $20\\times 35\\%=7$"
          ],
          [
            2,
            "第四组的频数为 $20-3-7-6=4$"
          ]
        ]
      },
      {
        "q": "若第四组数据的中位数是 $84$",
        "m": "第四组共有 $4$ 个数，已知 $82$、$83$、$88$，排序后第 $2$、$3$ 个数的平均数是 $84$。",
        "at": [
          [
            4,
            "设第四组中被盖住的数字为 $a$（$80\\le a<90$）"
          ]
        ]
      },
      {
        "q": "该校共有学生 $2000$ 人",
        "m": "用总人数 $2000$ 乘样本中“不少于 $80$ 分钟”（即第四组）的比例。",
        "at": [
          [
            5,
            "$2000\\times\\dfrac{4}{20}=400$（名）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求随机抽取的学生人数",
        "m": "由第一组的频数和占比求出总人数，总人数是后面所有小问的基础。"
      }
    ],
    "idea": "从两个统计图里都完整给出的第一组切入求出总人数 $20$，依次补齐第二组、第四组的频数，再算第四组的圆心角、反推被盖住的数据，最后按样本比例估算全校人数。",
    "steps": [
      {
        "title": "（1）求随机抽取的学生人数",
        "work": [
          "由题图知，第一组的频数是 $3$，所占百分比是 $15\\%$",
          "总人数 $=3\\div 15\\%=3\\div 0.15=20$（人）",
          "答：随机抽取的学生人数为 $20$ 人"
        ],
        "why": "只有第一组同时在直方图和扇形图里给出了具体数字，先拿第一组求总人数。"
      },
      {
        "title": "（2）求第二组、第四组的频数并补全直方图",
        "work": [
          "第二组的频数为 $20\\times 35\\%=7$（人）",
          "由题图知第三组的频数是 $6$ 人",
          "第四组的频数为 $20-3-7-6=4$（人）",
          "在频数分布直方图中，把第二组（$60\\le x<70$）的条形画到高度 $7$，把第四组（$80\\le x<90$）的条形画到高度 $4$（图中红色矩形）"
        ],
        "why": "先算出缺画的两组频数，才能准确画出条形的高度。"
      },
      {
        "title": "（3）求第四组的圆心角度数",
        "work": [
          "第四组的圆心角度数为 $360^\\circ\\times\\dfrac{4}{20}=72^\\circ$",
          "$\\therefore$ 横线上填 $72$"
        ],
        "why": "整个圆周是 $360^\\circ$，第四组占总人数的 $\\dfrac{4}{20}$，圆心角就占 $360^\\circ$ 的 $\\dfrac{4}{20}$。"
      },
      {
        "title": "（4）由中位数求第四组中被盖住的数字",
        "work": [
          "由第（2）问知第四组共有 $4$ 个数据，统计表中可见的 $3$ 个数是 $82$、$83$、$88$，说明被墨汁盖住的恰好是 $1$ 个数",
          "设第四组中被盖住的数字为 $a$（$80\\le a<90$）",
          "把 $4$ 个数从小到大排列，中位数是第 $2$ 个数与第 $3$ 个数的平均数",
          "若 $a\\le 83$，则第 $2$、$3$ 个数都不大于 $83$，平均数不大于 $83$，不可能等于 $84$",
          "若 $a\\ge 88$，则排列为 $82$、$83$、$88$、$a$，中位数为 $\\dfrac{83+88}{2}=85.5\\ne 84$",
          "$\\therefore 83<a<88$，四个数从小到大排列为 $82$、$83$、$a$、$88$",
          "$\\therefore\\dfrac{83+a}{2}=84$",
          "$83+a=168$（两边都乘 $2$）",
          "$a=168-83=85$（移项）",
          "$\\therefore$ 横线上填 $85$"
        ],
        "why": "先确认第四组正好有 $4$ 个数（缺 $1$ 个数），再判断未知数 $a$ 落在哪个排序位置，才不会列错中位数方程。"
      },
      {
        "title": "（5）估算全校每日运动时长不少于 $80$ 分钟的人数",
        "work": [
          "每日运动时长不少于 $80$ 分钟对应第四组（$80\\le x<90$），样本中占 $\\dfrac{4}{20}$",
          "$2000\\times\\dfrac{4}{20}=400$（名）",
          "答：估算该校约有 $400$ 名学生每日运动时长不少于 $80$ 分钟"
        ],
        "why": "抽样是随机的，用样本中第四组的比例乘全校总人数就能估计全校人数。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$2000\\times\\dfrac{4}{20}=400$（名）"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 260\"><line x1=\"52\" y1=\"194\" x2=\"372\" y2=\"194\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"198\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">1</text><line x1=\"52\" y1=\"170\" x2=\"372\" y2=\"170\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"174\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">2</text><line x1=\"52\" y1=\"146\" x2=\"372\" y2=\"146\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"150\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">3</text><line x1=\"52\" y1=\"122\" x2=\"372\" y2=\"122\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"126\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">4</text><line x1=\"52\" y1=\"98\" x2=\"372\" y2=\"98\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"102\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">5</text><line x1=\"52\" y1=\"74\" x2=\"372\" y2=\"74\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"78\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">6</text><line x1=\"52\" y1=\"50\" x2=\"372\" y2=\"50\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"4 4\"/><text x=\"42\" y=\"54\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">7</text><text x=\"42\" y=\"222\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">0</text><rect x=\"96\" y=\"146\" width=\"64\" height=\"72\" fill=\"#1f2937\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"128\" y=\"140\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">3</text><rect x=\"160\" y=\"50\" width=\"64\" height=\"168\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"192\" y=\"44\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#e11d48\">7</text><rect x=\"224\" y=\"74\" width=\"64\" height=\"144\" fill=\"#1f2937\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"256\" y=\"68\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">6</text><rect x=\"288\" y=\"122\" width=\"64\" height=\"96\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"320\" y=\"116\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#e11d48\">4</text><polyline points=\"52,218 66,218 71,212 77,224 82,218 384,218\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"52\" y1=\"218\" x2=\"52\" y2=\"28\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M384,218 l-8,-4 v8 z\" fill=\"#1f2937\"/><path d=\"M52,28 l-4,8 h8 z\" fill=\"#1f2937\"/><text x=\"96\" y=\"236\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">50</text><text x=\"160\" y=\"236\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">60</text><text x=\"224\" y=\"236\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">70</text><text x=\"288\" y=\"236\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">80</text><text x=\"352\" y=\"236\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">90</text><text x=\"58\" y=\"34\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">频数</text><text x=\"382\" y=\"252\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">时间/分钟</text></svg>",
        "caption": "第（2）问补全后的频数分布直方图",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "补画的第二组（频数 $7$）与第四组（频数 $4$）"
          },
          {
            "color": "#1f2937",
            "style": "fill",
            "label": "原图已给出的第一组（频数 $3$）与第三组（频数 $6$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（3）问横线后面已经印了“度”字，填写数字 $72$ 即可，不要重复写单位。",
      "第（4）问直接拿表里的三个数 $82$、$88$、$83$ 当成原本顺序，忘了先从小到大排列成 $82$、$83$、$88$，会错写成 $\\dfrac{88+a}{2}=84$ 算出 $80$。"
    ],
    "summary": "两图结合统计题：先找同时给出频数和百分比的那一组求总数，补全频数后再算圆心角、排好序算中位数、按比例估总体。"
  },
  "22": {
    "answer": "（1）$y=-2x+160$；（2）$40$ 元；（3）当销售单价为 $55$ 元时，每天获利最大，最大利润是 $1250$ 元",
    "knowledge": [
      {
        "name": "待定系数法求一次函数表达式",
        "content": "设一次函数为 $y=kx+b$（$k\\ne 0$），从图象上找出两个已知点的坐标代入，解二元一次方程组求出 $k$ 和 $b$。"
      },
      {
        "name": "利润问题的等量关系与二次函数最值",
        "content": "单件利润 $=$ 销售单价 $-$ 成本价；总利润 $=$ 单件利润 $\\times$ 销售量。把总利润写成 $W=a(x-h)^2+k$，当 $a<0$ 且 $x=h$ 符合实际意义时，$x=h$ 时利润最大，最大利润为 $k$。"
      }
    ],
    "keys": [
      {
        "q": "图象经过点 $(30,100)$ 和 $(50,60)$",
        "src": "题图",
        "m": "直线上有两个已知点，代入 $y=kx+b$ 就能求出一次函数表达式。",
        "at": [
          [
            1,
            "由题图知，一次函数图象经过点 $(30,100)$ 和 $(50,60)$"
          ]
        ]
      },
      {
        "q": "每件成本 $30$ 元",
        "m": "单件利润为 $(x-30)$ 元。",
        "at": [
          [
            2,
            "每件纪念品的利润为 $(x-30)$ 元"
          ]
        ]
      },
      {
        "q": "每日获利 $800$ 元",
        "m": "令单件利润乘销售量等于 $800$，列出关于 $x$ 的一元二次方程。",
        "at": [
          [
            2,
            "$(x-30)(-2x+160)=800$"
          ]
        ]
      },
      {
        "q": "尽可能让利于顾客",
        "m": "有两个售价都能获利 $800$ 元时，选较低的那个售价。",
        "at": [
          [
            2,
            "$\\because$ 要尽可能让利于顾客"
          ]
        ]
      },
      {
        "goal": true,
        "q": "当销售单价为多少元时，每天的获利最大，最大利润是多少",
        "m": "把每日利润 $W$ 配方成顶点式，由顶点读出最佳单价和最大利润。"
      }
    ],
    "idea": "第（1）问从图上读出两点坐标求一次函数。第（2）问按“单件利润 $\\times$ 销售量 $=800$”解方程，并按让利原则取较小售价。第（3）问把日利润 $W$ 配方成顶点式求最大值。",
    "steps": [
      {
        "title": "（1）用待定系数法求一次函数关系式",
        "work": [
          "设 $y$ 与 $x$ 的函数关系式为 $y=kx+b$（$k\\ne 0$）",
          "由题图知，一次函数图象经过点 $(30,100)$ 和 $(50,60)$",
          "将两点代入，得 $\\begin{cases}30k+b=100\\\\50k+b=60\\end{cases}$",
          "用第二个方程减去第一个方程，得 $20k=-40$",
          "$k=-2$（两边都除以 $20$）",
          "把 $k=-2$ 代入 $30k+b=100$，得 $-60+b=100$",
          "$b=160$（移项）",
          "$\\therefore y$ 与 $x$ 的函数关系式为 $y=-2x+160$"
        ],
        "why": "两个待定系数 $k$ 和 $b$ 需要图象上的两个点来确定。"
      },
      {
        "title": "（2）列方程求获利 $800$ 元时的销售单价",
        "work": [
          "每件纪念品的利润为 $(x-30)$ 元，每天的销售量为 $(-2x+160)$ 件",
          "根据“单件利润 $\\times$ 每天销售量 $=$ 每日获利”，列方程：",
          "$(x-30)(-2x+160)=800$",
          "$-2x^2+160x+60x-4800=800$（展开括号）",
          "$-2x^2+220x-5600=0$（移项、合并同类项）",
          "$x^2-110x+2800=0$（两边都除以 $-2$）",
          "$(x-40)(x-70)=0$（因式分解）",
          "$x_1=40$，$x_2=70$",
          "$\\because$ 要尽可能让利于顾客，即销售单价应更低",
          "$\\therefore x=70$ 舍去，取 $x=40$",
          "答：该纪念品的销售单价应定为 $40$ 元"
        ],
        "why": "解出两个正数根后，必须对照“尽可能让利于顾客”做取舍，价格越低顾客越实惠。"
      },
      {
        "title": "（3）配方求每天的最大利润",
        "work": [
          "设每天的获利为 $W$ 元",
          "$W=(x-30)(-2x+160)=-2x^2+220x-4800$",
          "$=-2(x^2-110x)-4800$（前两项提出 $-2$）",
          "$=-2(x^2-110x+3025)+2\\times 3025-4800$（$110$ 的一半是 $55$，$55^2=3025$；括号内加 $3025$ 相当于整体减 $6050$，所以外面要加 $6050$）",
          "$=-2(x-55)^2+1250$",
          "$\\because -2<0$，抛物线开口向下",
          "$\\therefore$ 当 $x=55$ 时，$W$ 有最大值，最大值为 $1250$",
          "此时销售量 $y=-2\\times 55+160=50>0$，且售价 $55>30$，符合实际",
          "答：当销售单价为 $55$ 元时，每天的获利最大，最大利润是 $1250$ 元"
        ],
        "why": "二次项系数是负数，把二次函数配方成顶点式就能直接读出最高点的横、纵坐标。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 当 $x=55$ 时，$W$ 有最大值，最大值为 $1250$"
    ],
    "check": "直接按买卖意思验：售价 $40$ 元时，每件赚 $40-30=10$ 元，卖 $-2\\times 40+160=80$ 件，赚 $10\\times 80=800$ 元；售价 $55$ 元时，每件赚 $55-30=25$ 元，卖 $-2\\times 55+160=50$ 件，赚 $25\\times 50=1250$ 元，正确。",
    "pitfalls": [
      "第（2）问解出 $40$ 和 $70$ 后两个都答，漏看“尽可能让利于顾客”。",
      "第（3）问配方提取 $-2$ 后，括号里加 $3025$ 却在括号外面只加 $3025$（忘了乘 $2$），会算错最大利润。"
    ],
    "summary": "销售利润综合题：先由图象两点定销量函数，再用单件利润乘销量列方程或配顶点式，注意根据“让利”等限制做取舍。"
  },
  "23": {
    "answer": "（1）$a=5$，$k=5$；（2）$C(2,4)$ 或 $C(4,2)$；（3）$H(-\\sqrt{13},\\sqrt{13})$",
    "knowledge": [
      {
        "name": "竖直线段作底求三角形面积",
        "content": "当三角形有一条边平行于 $y$ 轴（如 $CD\\parallel y$ 轴）时，用这条竖直线段作底，第三个顶点到这条竖直线的水平距离作高，面积公式最简单。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。看到直角三角形且有斜边中点（如 $EO=BO$）时，立刻连接直角顶点与斜边中点，既能得到相等线段，又能得到等腰三角形倒角。"
      }
    ],
    "keys": [
      {
        "q": "直线 $y=-x+6$ 与反比例函数 $y=\\frac{k}{x}(x>0)$ 的图象交于点 $A(1,a)$ 和点 $B$",
        "m": "把 $A(1,a)$ 先代入直线求 $a$，再代入双曲线求 $k$，联立还能算出点 $B$ 的坐标。",
        "at": [
          [
            1,
            "把 $A(1,a)$ 代入 $y=-x+6$"
          ],
          [
            2,
            "联立 $y=-x+6$ 与 $y=\\dfrac{5}{x}$"
          ]
        ]
      },
      {
        "q": "点 $C$ 为线段 $AB$ 上一点，过点 $C$ 作 $CD\\parallel y$ 轴",
        "m": "点 $C$ 和点 $D$ 横坐标相同，设成 $m$（$1\\le m\\le 5$），点 $C$ 在点 $D$ 上方，且点 $O$ 到 $CD$ 的距离就是 $m$。",
        "at": [
          [
            2,
            "设点 $C$ 的横坐标为 $m$（$1\\le m\\le 5$）"
          ]
        ]
      },
      {
        "q": "$\\triangle OCD$ 的面积为 $\\frac{3}{2}$",
        "m": "用 $CD$ 作底、$m$ 作高列出关于 $m$ 的方程，解出 $m$。",
        "at": [
          [
            2,
            "$S_{\\triangle OCD}=\\dfrac{1}{2}\\cdot CD\\cdot m=\\dfrac{3}{2}$"
          ]
        ]
      },
      {
        "q": "使 $EO=BO$",
        "m": "点 $O$ 是线段 $BE$ 的中点，配合 $\\angle BHE=90^\\circ$，立刻想到直角三角形斜边上的中线 $OH$。",
        "at": [
          [
            3,
            "$\\because EH\\perp BF$，$\\therefore\\angle BHE=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle OBA$ 的角平分线 $BF$",
        "m": "$\\angle ABH=\\angle OBH$，再结合斜边中线得出的 $\\angle OHB=\\angle OBH$，就能证出 $OH\\parallel AB$。",
        "at": [
          [
            3,
            "$\\because BF$ 平分 $\\angle OBA$，$\\therefore\\angle ABH=\\angle OBH$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $H$ 的坐标",
        "m": "先确定 $OH$ 的长度和方向（与 $AB$ 平行），再过点 $H$ 向 $x$ 轴作垂线算出横、纵坐标。"
      }
    ],
    "idea": "第（1）问依次代入点 $A$ 求 $a$、$k$。第（2）问先求点 $B(5,1)$ 定出 $m$ 的范围，设 $C(m,-m+6)$、$D\\left(m,\\dfrac{5}{m}\\right)$，用竖直底 $CD$ 乘水平高 $m$ 再除以 $2$ 列方程。第（3）问连接斜边中线 $OH$，由 $OH=OB$ 和角平分线证出 $OH\\parallel AB$，得到 $\\angle HOK=45^\\circ$，在等腰直角三角形 $HOK$ 里求出点 $H$ 的坐标。",
    "steps": [
      {
        "title": "（1）求 $a$ 和 $k$ 的值",
        "work": [
          "把 $A(1,a)$ 代入 $y=-x+6$，得 $a=-1+6=5$",
          "$\\therefore A(1,5)$",
          "把 $A(1,5)$ 代入 $y=\\dfrac{k}{x}$，得 $5=\\dfrac{k}{1}$，解得 $k=5$",
          "$\\therefore a=5$，$k=5$"
        ],
        "why": "直线的表达式已经完整给出，先代入直线求点 $A$ 的完整坐标，再代入反比例函数求 $k$。"
      },
      {
        "title": "（2）求点 $B$ 坐标并用面积方程求点 $C$",
        "work": [
          "联立 $y=-x+6$ 与 $y=\\dfrac{5}{x}$，得 $-x+6=\\dfrac{5}{x}$",
          "$x^2-6x+5=0$（两边都乘 $x$ 后移项整理）",
          "$(x-1)(x-5)=0$（因式分解），得 $x_1=1$，$x_2=5$",
          "当 $x=5$ 时，$y=\\dfrac{5}{5}=1$，$\\therefore B(5,1)$",
          "设点 $C$ 的横坐标为 $m$（$1\\le m\\le 5$），则 $C(m,-m+6)$",
          "$\\because CD\\parallel y$ 轴，点 $D$ 在 $y=\\dfrac{5}{x}$ 上，$\\therefore D\\left(m,\\dfrac{5}{m}\\right)$",
          "在线段 $AB$ 上，直线位于双曲线上方（$1<m<5$），$\\therefore CD=(-m+6)-\\dfrac{5}{m}$",
          "点 $O$ 到竖直线 $CD$ 的距离等于点 $C$ 的横坐标 $m$",
          "$S_{\\triangle OCD}=\\dfrac{1}{2}\\cdot CD\\cdot m=\\dfrac{3}{2}$",
          "$\\dfrac{1}{2}m\\left(-m+6-\\dfrac{5}{m}\\right)=\\dfrac{3}{2}$",
          "$-m^2+6m-5=3$（两边都乘 $2$，再展开括号）",
          "$m^2-6m+8=0$（移项整理）",
          "$(m-2)(m-4)=0$（因式分解），得 $m_1=2$，$m_2=4$",
          "$m=2$ 和 $m=4$ 都满足 $1<m<5$",
          "当 $m=2$ 时，$y=-2+6=4$，得 $C(2,4)$（第一幅图中红色点 $C_1$）",
          "当 $m=4$ 时，$y=-4+6=2$，得 $C(4,2)$（第一幅图中蓝色点 $C_2$）",
          "$\\therefore$ 点 $C$ 的坐标为 $(2,4)$ 或 $(4,2)$"
        ],
        "why": "$CD$ 平行于 $y$ 轴，所以 $\\triangle OCD$ 的面积用 $\\dfrac{1}{2}\\times CD\\times m$ 最省事，展开后分母 $m$ 刚好约掉，变成简单的一元二次方程。"
      },
      {
        "title": "（3）连接 $OH$，证 $OH=OB$ 且 $OH\\parallel AB$",
        "work": [
          "连接 $OH$（第二幅图中红色虚线）",
          "$\\because EH\\perp BF$，$\\therefore\\angle BHE=90^\\circ$（垂直的定义）",
          "$\\because EO=BO$，$\\therefore$ 点 $O$ 是 $\\mathrm{Rt}\\triangle BHE$ 斜边 $BE$ 的中点",
          "$\\therefore OH=OB=OE$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\because B(5,1)$，$\\therefore OB=\\sqrt{5^2+1^2}=\\sqrt{26}$（勾股定理），$\\therefore OH=\\sqrt{26}$",
          "$\\because OH=OB$，$\\therefore\\angle OHB=\\angle OBH$（等边对等角，图中绿色角）",
          "$\\because BF$ 平分 $\\angle OBA$，$\\therefore\\angle ABH=\\angle OBH$（角平分线的定义）",
          "$\\therefore\\angle OHB=\\angle ABH$（等量代换）",
          "$\\therefore OH\\parallel AB$（内错角相等，两直线平行）"
        ],
        "why": "看到直角三角形 $BHE$ 和斜边中点 $O$，连斜边中线 $OH$ 是最关键的一步，既定了 $OH$ 的长，又借角平分线证出了 $OH\\parallel AB$。"
      },
      {
        "title": "（3）过点 $H$ 作 $HK\\perp x$ 轴，求点 $H$ 的坐标",
        "work": [
          "设直线 $AB$（$y=-x+6$）与 $x$ 轴交于点 $P$，与 $y$ 轴交于点 $Q$",
          "令 $y=0$ 得 $x=6$，令 $x=0$ 得 $y=6$，$\\therefore P(6,0)$，$Q(0,6)$，$OP=OQ=6$",
          "$\\because\\angle POQ=90^\\circ$，$OP=OQ$，$\\therefore\\angle QPO=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
          "过点 $H$ 作 $HK\\perp x$ 轴于点 $K$（第二幅图中蓝色虚线）",
          "$\\because$ 射线 $BF$ 在直线 $BE$ 的上方，$EH\\perp BF$，且 $OH\\parallel AB$，由题图 2 知点 $H$ 在第二象限，点 $K$ 在 $x$ 轴负半轴上",
          "$\\because OH\\parallel PQ$（点 $A$、$B$ 在直线 $PQ$ 上）",
          "$\\therefore\\angle HOK=\\angle QPO=45^\\circ$（两直线平行，同位角相等）",
          "在 $\\mathrm{Rt}\\triangle HOK$ 中，$\\angle HKO=90^\\circ$，$\\angle HOK=45^\\circ$",
          "$\\therefore\\triangle HOK$ 是等腰直角三角形，$OK=HK$",
          "由勾股定理得 $OK^2+HK^2=OH^2$，即 $2OK^2=(\\sqrt{26})^2=26$",
          "$OK^2=13$，$OK=HK=\\sqrt{13}$（线段长为正数）",
          "$\\because$ 点 $H$ 在第二象限，横坐标为负、纵坐标为正",
          "$\\therefore$ 点 $H$ 的坐标为 $(-\\sqrt{13},\\sqrt{13})$"
        ],
        "why": "由 $OH\\parallel AB$ 得到 $OH$ 与 $x$ 轴负半轴夹角为 $45^\\circ$，作垂线 $HK$ 立刻围出等腰直角三角形，直接求出横、纵坐标的绝对值。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore$ 点 $H$ 的坐标为 $(-\\sqrt{13},\\sqrt{13})$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 390\"><polygon points=\"62.44,327.56 152.31,147.82 152.31,215.22\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"62.44,327.56 242.18,237.69 242.18,271.39\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"327.56\" x2=\"368\" y2=\"327.56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"62.44\" y1=\"368\" x2=\"62.44\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M368,327.56 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M62.44,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"97.49,39.51 99.07,51.93 100.65,63.31 102.23,73.8 103.8,83.48 105.38,92.45 106.96,100.79 108.54,108.55 110.12,115.8 111.7,122.59 113.27,128.95 114.85,134.93 116.43,140.56 118.01,145.87 119.59,150.89 121.17,155.64 122.74,160.14 124.32,164.41 125.9,168.47 127.48,172.33 129.06,176.01 130.64,179.51 132.21,182.86 133.79,186.06 135.37,189.13 136.95,192.06 138.53,194.87 140.11,197.57 141.68,200.16 143.26,202.64 144.84,205.04 146.42,207.34 148,209.56 149.58,211.69 151.15,213.76 152.73,215.74 154.31,217.67 155.89,219.52 157.47,221.32 159.05,223.05 160.62,224.73 162.2,226.36 163.78,227.94 165.36,229.46 166.94,230.94 168.52,232.38 170.09,233.78 171.67,235.13 173.25,236.45 174.83,237.73 176.41,238.97 177.99,240.18 179.56,241.36 181.14,242.51 182.72,243.62 184.3,244.71 185.88,245.77 187.46,246.8 189.03,247.81 190.61,248.79 192.19,249.75 193.77,250.68 195.35,251.6 196.93,252.49 198.5,253.36 200.08,254.21 201.66,255.04 203.24,255.85 204.82,256.65 206.4,257.43 207.98,258.19 209.55,258.93 211.13,259.66 212.71,260.37 214.29,261.07 215.87,261.76 217.45,262.43 219.02,263.08 220.6,263.73 222.18,264.36 223.76,264.97 225.34,265.58 226.92,266.18 228.49,266.76 230.07,267.33 231.65,267.89 233.23,268.45 234.81,268.99 236.39,269.52 237.96,270.04 239.54,270.55 241.12,271.06 242.7,271.55 244.28,272.04 245.86,272.51 247.43,272.98 249.01,273.45 250.59,273.9 252.17,274.35 253.75,274.79 255.33,275.22 256.9,275.64 258.48,276.06 260.06,276.47 261.64,276.88 263.22,277.27 264.8,277.67 266.37,278.05 267.95,278.43 269.53,278.81 271.11,279.18 272.69,279.54 274.27,279.9 275.84,280.25 277.42,280.6 279,280.94 280.58,281.28 282.16,281.61 283.74,281.94 285.31,282.26 286.89,282.58 288.47,282.89 290.05,283.2 291.63,283.51 293.21,283.81 294.78,284.11 296.36,284.4 297.94,284.69 299.52,284.97 301.1,285.26 302.68,285.53 304.25,285.81 305.83,286.08 307.41,286.35 308.99,286.61 310.57,286.87 312.15,287.13 313.72,287.38 315.3,287.63 316.88,287.88 318.46,288.12 320.04,288.37 321.62,288.6 323.19,288.84 324.77,289.07 326.35,289.3 327.93,289.53 329.51,289.76 331.09,289.98 332.66,290.2 334.24,290.41 335.82,290.63 337.4,290.84 338.98,291.05 340.56,291.26 342.13,291.46 343.71,291.66 345.29,291.87 346.87,292.06 348.45,292.26 350.03,292.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.45\" y1=\"48.96\" x2=\"341.04\" y2=\"336.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.44\" y1=\"327.56\" x2=\"152.31\" y2=\"147.82\" stroke=\"#e11d48\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.44\" y1=\"327.56\" x2=\"152.31\" y2=\"215.22\" stroke=\"#e11d48\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"152.31\" y1=\"147.82\" x2=\"152.31\" y2=\"215.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.44\" y1=\"327.56\" x2=\"242.18\" y2=\"237.69\" stroke=\"#2563eb\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.44\" y1=\"327.56\" x2=\"242.18\" y2=\"271.39\" stroke=\"#2563eb\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.18\" y1=\"237.69\" x2=\"242.18\" y2=\"271.39\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"364\" y=\"345.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"70.44\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"48.44\" y=\"343.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"107.38\" cy=\"102.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"114.38\" y=\"97.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"287.12\" cy=\"282.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.12\" y=\"273.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"152.31\" cy=\"147.82\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"158.31\" y=\"141.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"152.31\" cy=\"215.22\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"161.31\" y=\"229.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"242.18\" cy=\"237.69\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"249.18\" y=\"232.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"242.18\" cy=\"271.39\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"247.18\" y=\"286.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（2）问：满足 $S_{\\triangle OCD}=\\dfrac{3}{2}$ 的两个位置 $C_1(2,4)$ 与 $C_2(4,2)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle OC_1D_1$（$C_1(2,4)$，$D_1(2,2.5)$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle OC_2D_2$（$C_2(4,2)$，$D_2(4,1.25)$）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 296.6\"><polygon points=\"95.64,112.67 197.97,215 95.64,215\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"215\" x2=\"408\" y2=\"215\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"197.97\" y1=\"274.6\" x2=\"197.97\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,215 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M197.97,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"220.11,33.06 221.11,40.9 222.1,48.09 223.1,54.72 224.1,60.83 225.09,66.5 226.09,71.76 227.09,76.67 228.08,81.25 229.08,85.53 230.08,89.55 231.08,93.33 232.07,96.89 233.07,100.24 234.07,103.41 235.06,106.41 236.06,109.25 237.06,111.95 238.05,114.51 239.05,116.95 240.05,119.28 241.04,121.49 242.04,123.61 243.04,125.63 244.04,127.56 245.03,129.41 246.03,131.19 247.03,132.89 248.02,134.53 249.02,136.1 250.02,137.61 251.01,139.07 252.01,140.47 253.01,141.82 254,143.12 255,144.38 256,145.59 257,146.76 257.99,147.89 258.99,148.99 259.99,150.05 260.98,151.08 261.98,152.07 262.98,153.04 263.97,153.98 264.97,154.88 265.97,155.77 266.96,156.62 267.96,157.45 268.96,158.26 269.96,159.05 270.95,159.81 271.95,160.55 272.95,161.28 273.94,161.98 274.94,162.67 275.94,163.34 276.93,163.99 277.93,164.63 278.93,165.25 279.92,165.85 280.92,166.44 281.92,167.02 282.92,167.58 283.91,168.13 284.91,168.67 285.91,169.2 286.9,169.71 287.9,170.21 288.9,170.7 289.89,171.18 290.89,171.65 291.89,172.11 292.88,172.56 293.88,173 294.88,173.44 295.88,173.86 296.87,174.27 297.87,174.68 298.87,175.08 299.86,175.47 300.86,175.85 301.86,176.23 302.85,176.6 303.85,176.96 304.85,177.31 305.84,177.66 306.84,178 307.84,178.34 308.84,178.67 309.83,178.99 310.83,179.31 311.83,179.62 312.82,179.93 313.82,180.23 314.82,180.53 315.81,180.82 316.81,181.11 317.81,181.39 318.8,181.67 319.8,181.94 320.8,182.21 321.8,182.47 322.79,182.73 323.79,182.99 324.79,183.24 325.78,183.49 326.78,183.73 327.78,183.97 328.77,184.21 329.77,184.44 330.77,184.67 331.76,184.9 332.76,185.12 333.76,185.34 334.76,185.55 335.75,185.77 336.75,185.98 337.75,186.18 338.74,186.39 339.74,186.59 340.74,186.79 341.73,186.98 342.73,187.18 343.73,187.37 344.73,187.55 345.72,187.74 346.72,187.92 347.72,188.1 348.71,188.28 349.71,188.46 350.71,188.63 351.7,188.8 352.7,188.97 353.7,189.14 354.69,189.3 355.69,189.46 356.69,189.62 357.69,189.78 358.68,189.94 359.68,190.09 360.68,190.24 361.67,190.4 362.67,190.54 363.67,190.69 364.66,190.84 365.66,190.98 366.66,191.12 367.65,191.26 368.65,191.4 369.65,191.54 370.65,191.67 371.64,191.81 372.64,191.94 373.64,192.07 374.63,192.2 375.63,192.33 376.63,192.46 377.62,192.58 378.62,192.7 379.62,192.83\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.62\" y1=\"33.35\" x2=\"379.62\" y2=\"226.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.06\" y1=\"243.38\" x2=\"339.88\" y2=\"186.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"339.88\" y1=\"186.62\" x2=\"95.64\" y2=\"112.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.06\" y1=\"243.38\" x2=\"95.64\" y2=\"112.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.97\" y1=\"215\" x2=\"95.64\" y2=\"112.67\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.64\" y1=\"112.67\" x2=\"95.64\" y2=\"215\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"233\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"205.97\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"203.97\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"93.03,121.28 101.64,123.89 104.25,115.27\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"95.64,206 104.64,206 104.64,215\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M316.91,179.66 A24,24 0 0,1 322.91,169.65\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M312.43,192.11 A28,28 0 0,1 313.08,178.5\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M118.61,119.62 A24,24 0 0,1 112.61,129.64\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"226.35\" cy=\"73.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"233.35\" y=\"68.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"339.88\" cy=\"186.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"346.88\" y=\"180.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"56.06\" cy=\"243.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.06\" y=\"255.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"197.97\" cy=\"143.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"203.97\" y=\"137.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"95.64\" cy=\"112.67\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"77.64\" y=\"106.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"95.64\" cy=\"215\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"87.64\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">K</text><circle cx=\"368.26\" cy=\"215\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"358.26\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"197.97\" cy=\"44.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"176.97\" y=\"50.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text></svg>",
        "caption": "第（3）问：连斜边中线 $OH$ 证 $OH\\parallel AB$，作 $HK\\perp x$ 轴求点 $H$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "斜边中线 $OH$，$OH=OB=\\sqrt{26}$ 且 $OH\\parallel AB$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "垂线 $HK\\perp x$ 轴，围出等腰 $\\mathrm{Rt}\\triangle HOK$（蓝色填充）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角 $\\angle ABH=\\angle OBH=\\angle OHB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问没有求出点 $B(5,1)$ 就随便舍去一个根，其实 $m=2$ 和 $m=4$ 都在 $1$ 和 $5$ 之间，两个点都在线段 $AB$ 上。",
      "第（3）问忘记点 $H$ 在第二象限，横坐标漏写负号错写成 $(\\sqrt{13},\\sqrt{13})$。"
    ],
    "summary": "函数几何综合题：竖直线段作底直接算面积；出现直角和斜边中点时，先连斜边中线找等长和平行，再向坐标轴作垂线求坐标。"
  },
  "24": {
    "answer": "（1）$y=-x^2+2x+3$，$G(1,4)$；（2）$2$ 或 $\\dfrac{5-\\sqrt{17}}{2}$；（3）$G'(-2,7)$ 或 $G'(-5,10)$",
    "knowledge": [
      {
        "name": "抛物线上的对称点距离",
        "content": "过抛物线上一点 $P(t,y)$ 作 $x$ 轴的平行线交抛物线于另一点 $M$，则 $P$ 和 $M$ 关于对称轴 $x=h$ 对称，两点距离 $PM=2|t-h|$。因为点 $P$ 可能在对称轴左侧也可能在右侧，必须分类讨论去绝对值。"
      },
      {
        "name": "旋转 $90^\\circ$ 求坐标（一线三垂直）",
        "content": "线段绕端点旋转 $90^\\circ$ 求新端点坐标时，过旋转中心作平行于坐标轴的直线，分别从旋转前后的两个端点向这条直线作垂线，用 AAS 证两个直角三角形全等，再按方向加减坐标。"
      },
      {
        "name": "抛物线沿斜直线方向平移",
        "content": "沿一次函数 $y=-x+b$ 对应的直线（如 $y=-x+3$）方向平移时，向右平移 $m$ 个单位就同时向下平移 $m$ 个单位（$m$ 可正可负，向左上方平移对应 $m<0$），新顶点坐标用同一个参数 $m$ 表示即可。"
      }
    ],
    "keys": [
      {
        "q": "抛物线 $C_1: y=-x^2+bx+c$ 过点 $A(-1,0)$，$B(3,0)$ 两点",
        "m": "把两个点代入求 $b$、$c$，再配方写出顶点 $G$ 的坐标。",
        "at": [
          [
            1,
            "把 $A(-1,0)$、$B(3,0)$ 代入 $y=-x^2+bx+c$"
          ]
        ]
      },
      {
        "q": "点 $P$ 为第一象限内抛物线上一动点",
        "m": "点 $P$ 的横坐标 $t$ 满足 $0<t<3$；且对称轴 $x=1$ 就在 $(0,3)$ 里面，所以点 $P$ 可能在对称轴右边，也可能在对称轴左边。",
        "at": [
          [
            2,
            "设点 $P$ 的横坐标为 $t$（$0<t<3$ 且 $t\\ne 1$，因为 $t=1$ 时点 $P$ 与顶点 $G$ 重合，无法交出另一点 $M$）"
          ],
          [
            3,
            "① 当 $1<t<3$ 时"
          ],
          [
            3,
            "② 当 $0<t<1$ 时"
          ]
        ]
      },
      {
        "q": "当 $PM=PE$ 时",
        "m": "把 $PM=2|t-1|$ 和 $PE=-t^2+3t$ 分别用 $t$ 表示出来，分两种情况列方程。",
        "at": [
          [
            3,
            "由 $PM=PE$，得 $2|t-1|=-t^2+3t$"
          ]
        ]
      },
      {
        "q": "沿直线 $BC$ 的方向平移得到新抛物线 $C_2$",
        "m": "直线 $BC$ 是 $y=-x+3$，沿这条直线方向平移时，横坐标变化 $m$、纵坐标就变化 $-m$，形状（$a=-1$）不变。",
        "at": [
          [
            5,
            "直线 $BC$ 的表达式为 $y=-x+3$，每向右移动 $1$ 个单位就向下移动 $1$ 个单位"
          ]
        ]
      },
      {
        "q": "将线段 $AG$ 绕点 $G$ 顺时针旋转 $90^\\circ$ 得到线段 $GA'$",
        "m": "过点 $G$ 利用对称轴构造两个全等直角三角形，算出定点 $A'(-3,6)$。",
        "at": [
          [
            4,
            "$\\because$ 线段 $AG$ 绕点 $G$ 顺时针旋转 $90^\\circ$ 得到线段 $GA'$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $G'$ 的坐标",
        "m": "把 $A'(-3,6)$ 代入含参数 $m$ 的 $C_2$ 顶点式，求出 $m$ 后写出 $G'$ 的坐标。"
      }
    ],
    "idea": "第（1）问代入 $A$、$B$ 求表达式和顶点 $G$。第（2）问用 $t$ 表示 $PE$ 和 $PM=2|t-1|$，按 $t>1$ 和 $t<1$ 两种情况解方程并检验 $0<t<3$。第（3）问先用“一线三垂直”全等求出旋转后的 $A'(-3,6)$，再设新顶点 $G'(1+m,4-m)$，把 $A'$ 代入新抛物线解出 $m$。",
    "steps": [
      {
        "title": "（1）求抛物线表达式和顶点 $G$ 的坐标",
        "work": [
          "把 $A(-1,0)$、$B(3,0)$ 代入 $y=-x^2+bx+c$，得 $\\begin{cases}-1-b+c=0\\\\-9+3b+c=0\\end{cases}$",
          "用第二个方程减去第一个方程，得 $-8+4b=0$",
          "$4b=8$，$b=2$",
          "把 $b=2$ 代入 $-1-b+c=0$，得 $-1-2+c=0$，$c=3$",
          "$\\therefore$ 抛物线的表达式为 $y=-x^2+2x+3$",
          "$y=-(x^2-2x+1)+1+3=-(x-1)^2+4$（配方）",
          "$\\therefore$ 顶点 $G$ 的坐标为 $(1,4)$"
        ],
        "why": "先求出抛物线表达式和顶点，才能知道对称轴 $x=1$ 和点 $C(0,3)$。"
      },
      {
        "title": "（2）求直线 $BC$，并用 $t$ 表示 $PE$ 与 $PM$",
        "work": [
          "令 $x=0$，得 $y=3$，$\\therefore C(0,3)$",
          "设直线 $BC$ 的表达式为 $y=kx+3$，代入 $B(3,0)$ 得 $3k+3=0$，解得 $k=-1$",
          "$\\therefore$ 直线 $BC$ 的表达式为 $y=-x+3$",
          "设点 $P$ 的横坐标为 $t$（$0<t<3$ 且 $t\\ne 1$，因为 $t=1$ 时点 $P$ 与顶点 $G$ 重合，无法交出另一点 $M$）",
          "则 $P(t,-t^2+2t+3)$，$E(t,-t+3)$",
          "在第一象限内，抛物线在直线 $BC$ 的上方，所以 $PE=(-t^2+2t+3)-(-t+3)=-t^2+3t$",
          "$\\because PM\\parallel x$ 轴，$\\therefore$ 点 $P$ 与点 $M$ 关于对称轴直线 $x=1$ 对称",
          "$\\therefore$ 点 $M$ 的横坐标为 $2\\times 1-t=2-t$",
          "$\\therefore PM=|t-(2-t)|=|2t-2|=2|t-1|$"
        ],
        "why": "点 $P$ 在对称轴左右两边时，$t$ 和 $2-t$ 谁大谁小会互换，给 $PM$ 加上绝对值就不会漏掉另一种情况。"
      },
      {
        "title": "（2）分类讨论解 $PM=PE$",
        "work": [
          "由 $PM=PE$，得 $2|t-1|=-t^2+3t$",
          "① 当 $1<t<3$ 时（点 $P$ 在对称轴右侧，第一幅图中红色位置 $P_1$），$PM=2t-2$",
          "$2t-2=-t^2+3t$",
          "$t^2-t-2=0$（移项合并）",
          "$(t-2)(t+1)=0$（因式分解），得 $t_1=2$，$t_2=-1$",
          "$\\because 1<t<3$，$\\therefore t_2=-1$ 舍去，取 $t=2$",
          "② 当 $0<t<1$ 时（点 $P$ 在对称轴左侧，第一幅图中蓝色位置 $P_2$），$PM=2-2t$",
          "$2-2t=-t^2+3t$",
          "$t^2-5t+2=0$（移项合并）",
          "$t=\\dfrac{5\\pm\\sqrt{(-5)^2-4\\times 1\\times 2}}{2}=\\dfrac{5\\pm\\sqrt{17}}{2}$（求根公式）",
          "$\\because 4<\\sqrt{17}<5$，$\\therefore\\dfrac{5+\\sqrt{17}}{2}>4.5$（不在 $0<t<1$ 内，舍去），$0<\\dfrac{5-\\sqrt{17}}{2}<0.5$（符合条件）",
          "综上，点 $P$ 的横坐标为 $2$ 或 $\\dfrac{5-\\sqrt{17}}{2}$"
        ],
        "why": "第一象限跨过了对称轴 $x=1$，把 $0<t<3$ 拆成 $(0,1)$ 和 $(1,3)$ 两段，每种情况解完都必须对照该段范围检验取舍。"
      },
      {
        "title": "（3）用全等三角形求点 $A'$ 的坐标",
        "work": [
          "抛物线 $C_1$ 的对称轴直线 $x=1$ 交 $x$ 轴于点 $N(1,0)$，过点 $A'$ 作 $A'Q\\perp$ 直线 $x=1$ 于点 $Q$（第二幅图中红色虚线）",
          "$\\because A(-1,0)$，$G(1,4)$，$N(1,0)$",
          "$\\therefore AN=1-(-1)=2$，$GN=4$，$\\angle ANG=90^\\circ$",
          "$\\because$ 线段 $AG$ 绕点 $G$ 顺时针旋转 $90^\\circ$ 得到线段 $GA'$",
          "$\\therefore GA'=GA$，$\\angle AGA'=90^\\circ$（旋转的性质）",
          "$\\therefore\\angle A'GQ+\\angle AGN=180^\\circ-90^\\circ=90^\\circ$（点 $Q$、$G$、$N$ 在同一条直线 $x=1$ 上）",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle ANG$ 中，$\\angle GAN+\\angle AGN=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle A'GQ=\\angle GAN$（同角的余角相等）",
          "在 $\\triangle A'GQ$ 和 $\\triangle GAN$ 中：$\\angle A'QG=\\angle GNA=90^\\circ$，$\\angle A'GQ=\\angle GAN$，$GA'=GA$",
          "$\\therefore\\triangle A'GQ\\cong\\triangle GAN$（AAS）",
          "$\\therefore GQ=AN=2$，$A'Q=GN=4$（全等三角形的对应边相等）",
          "点 $A$ 在点 $G$ 的左下方，顺时针旋转 $90^\\circ$ 后点 $A'$ 落在点 $G$ 的左上方",
          "$\\therefore$ 点 $A'$ 的横坐标为 $1-4=-3$，纵坐标为 $4+2=6$，即 $A'(-3,6)$"
        ],
        "why": "利用对称轴直线 $x=1$ 构造“一线三垂直”全等，可以把斜着的 $90^\\circ$ 旋转变成清晰的水平、竖直线段长度。"
      },
      {
        "title": "（3）设新顶点 $G'$，代入 $A'(-3,6)$ 求解",
        "work": [
          "直线 $BC$ 的表达式为 $y=-x+3$，每向右移动 $1$ 个单位就向下移动 $1$ 个单位（每向左移动 $1$ 个单位就向上移动 $1$ 个单位）",
          "设抛物线 $C_1$ 沿直线 $BC$ 方向向右平移 $m$ 个单位、同时向下平移 $m$ 个单位得到 $C_2$（$m<0$ 表示向左上方平移）",
          "则新顶点 $G'$ 的坐标为 $(1+m,4-m)$",
          "平移不改变抛物线的二次项系数 $-1$，所以 $C_2$ 的表达式为 $y=-(x-1-m)^2+(4-m)$",
          "$\\because$ 点 $A'(-3,6)$ 在抛物线 $C_2$ 上",
          "$\\therefore 6=-(-3-1-m)^2+4-m$",
          "$6=-(m+4)^2+4-m$（$(-m-4)^2=(m+4)^2$）",
          "$6=-(m^2+8m+16)+4-m$（展开完全平方）",
          "$6=-m^2-9m-12$（去括号、合并同类项）",
          "$m^2+9m+18=0$（移项整理）",
          "$(m+3)(m+6)=0$（因式分解）",
          "$m_1=-3$，$m_2=-6$",
          "当 $m=-3$ 时，$G'(1-3,4-(-3))$，即 $G'(-2,7)$（第二幅图中蓝色顶点 $G_1'$）",
          "当 $m=-6$ 时，$G'(1-6,4-(-6))$，即 $G'(-5,10)$（第二幅图中绿色顶点 $G_2'$）",
          "$\\therefore$ 点 $G'$ 的坐标为 $(-2,7)$ 或 $(-5,10)$"
        ],
        "why": "沿斜直线平移听起来复杂，但分解成“横坐标 $+m$、纵坐标 $-m$”之后，新抛物线的顶点式里只有 $m$ 一个未知数，代入点 $A'$ 立刻解出。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore$ 点 $G'$ 的坐标为 $(-2,7)$ 或 $(-5,10)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 429.96\"><line x1=\"22\" y1=\"341.42\" x2=\"388\" y2=\"341.42\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"135.13\" y1=\"407.96\" x2=\"135.13\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,341.42 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M135.13,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"201.67\" y1=\"381.35\" x2=\"201.67\" y2=\"35.31\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"48.62,427.26 50.53,418.52 52.44,409.88 54.36,401.35 56.27,392.94 58.18,384.63 60.1,376.44 62.01,368.35 63.92,360.38 65.84,352.51 67.75,344.76 69.66,337.11 71.58,329.57 73.49,322.15 75.4,314.83 77.32,307.63 79.23,300.53 81.14,293.55 83.06,286.67 84.97,279.91 86.88,273.25 88.8,266.71 90.71,260.27 92.62,253.94 94.53,247.73 96.45,241.62 98.36,235.63 100.27,229.74 102.19,223.97 104.1,218.3 106.01,212.75 107.93,207.3 109.84,201.97 111.75,196.74 113.67,191.62 115.58,186.62 117.49,181.72 119.41,176.94 121.32,172.26 123.23,167.7 125.15,163.24 127.06,158.9 128.97,154.66 130.88,150.54 132.8,146.52 134.71,142.62 136.62,138.82 138.54,135.14 140.45,131.56 142.36,128.1 144.28,124.74 146.19,121.49 148.1,118.36 150.02,115.33 151.93,112.42 153.84,109.61 155.76,106.92 157.67,104.33 159.58,101.86 161.5,99.49 163.41,97.24 165.32,95.09 167.24,93.06 169.15,91.13 171.06,89.32 172.97,87.61 174.89,86.02 176.8,84.53 178.71,83.16 180.63,81.89 182.54,80.74 184.45,79.69 186.37,78.76 188.28,77.93 190.19,77.22 192.11,76.61 194.02,76.12 195.93,75.73 197.85,75.46 199.76,75.29 201.67,75.24 203.59,75.29 205.5,75.46 207.41,75.73 209.33,76.12 211.24,76.61 213.15,77.22 215.06,77.93 216.98,78.76 218.89,79.69 220.8,80.74 222.72,81.89 224.63,83.16 226.54,84.53 228.46,86.02 230.37,87.61 232.28,89.32 234.2,91.13 236.11,93.06 238.02,95.09 239.94,97.24 241.85,99.49 243.76,101.86 245.68,104.33 247.59,106.92 249.5,109.61 251.42,112.42 253.33,115.33 255.24,118.36 257.15,121.49 259.07,124.74 260.98,128.1 262.89,131.56 264.81,135.14 266.72,138.82 268.63,142.62 270.55,146.52 272.46,150.54 274.37,154.66 276.29,158.9 278.2,163.24 280.11,167.7 282.03,172.26 283.94,176.94 285.85,181.72 287.77,186.62 289.68,191.62 291.59,196.74 293.51,201.97 295.42,207.3 297.33,212.75 299.25,218.3 301.16,223.97 303.07,229.74 304.98,235.63 306.9,241.62 308.81,247.73 310.72,253.94 312.64,260.27 314.55,266.71 316.46,273.25 318.38,279.91 320.29,286.67 322.2,293.55 324.12,300.53 326.03,307.63 327.94,314.83 329.86,322.15 331.77,329.57 333.68,337.11 335.6,344.76 337.51,352.51 339.42,360.38 341.34,368.35 343.25,376.44 345.16,384.63 347.07,392.94 348.99,401.35 350.9,409.88 352.81,418.52 354.73,427.26\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.2\" y1=\"101.85\" x2=\"368.04\" y2=\"374.69\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.22\" y1=\"141.78\" x2=\"135.13\" y2=\"141.78\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.22\" y1=\"141.78\" x2=\"268.22\" y2=\"274.87\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.3\" y1=\"96.22\" x2=\"239.04\" y2=\"96.22\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.3\" y1=\"96.22\" x2=\"164.3\" y2=\"170.96\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"359.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"143.13\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"121.13\" y=\"357.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"206.67\" y=\"385.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#9ca3af\">x = 1</text><circle cx=\"68.58\" cy=\"341.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.58\" y=\"356.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"334.76\" cy=\"341.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.76\" y=\"335.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"135.13\" cy=\"141.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"115.13\" y=\"152.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"201.67\" cy=\"75.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"206.67\" y=\"67.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"268.22\" cy=\"141.78\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"275.22\" y=\"137.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"268.22\" cy=\"274.87\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"275.22\" y=\"278.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"164.3\" cy=\"96.22\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"140.3\" y=\"90.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"164.3\" cy=\"170.96\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"140.3\" y=\"184.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"239.04\" cy=\"96.22\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"246.04\" y=\"92.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（2）问：点 $P$ 在对称轴左右两侧的两种情况 $P_1$、$P_2$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况①：$P_1(2,3)$，$M_1$ 与 $C$ 重合，$P_1M_1=P_1E_1=2$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况②：$P_2$ 在对称轴左侧，$P_2M_2=P_2E_2$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 425.78\"><polygon points=\"293.34,239.71 230.24,365.91 293.34,365.91\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"293.34,239.71 167.14,176.6 293.34,176.6\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"365.91\" x2=\"388\" y2=\"365.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"261.79\" y1=\"403.78\" x2=\"261.79\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,365.91 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M261.79,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"219.2,413.95 220.13,409.62 221.05,405.35 221.98,401.13 222.91,396.96 223.83,392.85 224.76,388.79 225.69,384.79 226.61,380.84 227.54,376.95 228.47,373.11 229.39,369.33 230.32,365.6 231.25,361.92 232.17,358.3 233.1,354.74 234.03,351.22 234.95,347.77 235.88,344.36 236.81,341.01 237.73,337.72 238.66,334.48 239.59,331.29 240.52,328.16 241.44,325.09 242.37,322.06 243.3,319.1 244.22,316.18 245.15,313.33 246.08,310.52 247,307.77 247.93,305.08 248.86,302.43 249.78,299.85 250.71,297.32 251.64,294.84 252.56,292.42 253.49,290.05 254.42,287.73 255.34,285.47 256.27,283.27 257.2,281.12 258.13,279.02 259.05,276.98 259.98,274.99 260.91,273.06 261.83,271.18 262.76,269.36 263.69,267.59 264.61,265.87 265.54,264.21 266.47,262.6 267.39,261.05 268.32,259.55 269.25,258.11 270.17,256.72 271.1,255.39 272.03,254.11 272.95,252.88 273.88,251.71 274.81,250.6 275.74,249.54 276.66,248.53 277.59,247.58 278.52,246.68 279.44,245.83 280.37,245.04 281.3,244.31 282.22,243.63 283.15,243 284.08,242.43 285,241.91 285.93,241.45 286.86,241.04 287.78,240.69 288.71,240.39 289.64,240.14 290.56,239.95 291.49,239.82 292.42,239.73 293.34,239.71 294.27,239.73 295.2,239.82 296.13,239.95 297.05,240.14 297.98,240.39 298.91,240.69 299.83,241.04 300.76,241.45 301.69,241.91 302.61,242.43 303.54,243 304.47,243.63 305.39,244.31 306.32,245.04 307.25,245.83 308.17,246.68 309.1,247.58 310.03,248.53 310.95,249.54 311.88,250.6 312.81,251.71 313.74,252.88 314.66,254.11 315.59,255.39 316.52,256.72 317.44,258.11 318.37,259.55 319.3,261.05 320.22,262.6 321.15,264.21 322.08,265.87 323,267.59 323.93,269.36 324.86,271.18 325.78,273.06 326.71,274.99 327.64,276.98 328.56,279.02 329.49,281.12 330.42,283.27 331.34,285.47 332.27,287.73 333.2,290.05 334.13,292.42 335.05,294.84 335.98,297.32 336.91,299.85 337.83,302.43 338.76,305.08 339.69,307.77 340.61,310.52 341.54,313.33 342.47,316.18 343.39,319.1 344.32,322.06 345.25,325.09 346.17,328.16 347.1,331.29 348.03,334.48 348.95,337.72 349.88,341.01 350.81,344.36 351.74,347.77 352.66,351.22 353.59,354.74 354.52,358.3 355.44,361.92 356.37,365.6 357.3,369.33 358.22,373.11 359.15,376.95 360.08,380.84 361,384.79 361.93,388.79 362.86,392.85 363.78,396.96 364.71,401.13 365.64,405.35 366.56,409.62 367.49,413.95\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"223.93\" y1=\"233.4\" x2=\"375.38\" y2=\"384.84\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"110.34,392.42 111.45,386.27 112.55,380.2 113.66,374.21 114.76,368.3 115.87,362.46 116.97,356.7 118.08,351.02 119.18,345.42 120.28,339.89 121.39,334.44 122.49,329.07 123.6,323.77 124.7,318.56 125.81,313.41 126.91,308.35 128.01,303.37 129.12,298.46 130.22,293.63 131.33,288.87 132.43,284.19 133.54,279.6 134.64,275.07 135.74,270.63 136.85,266.26 137.95,261.97 139.06,257.76 140.16,253.62 141.27,249.56 142.37,245.58 143.47,241.68 144.58,237.85 145.68,234.1 146.79,230.43 147.89,226.84 149,223.32 150.1,219.88 151.2,216.52 152.31,213.23 153.41,210.02 154.52,206.89 155.62,203.84 156.73,200.86 157.83,197.96 158.93,195.14 160.04,192.4 161.14,189.73 162.25,187.14 163.35,184.63 164.46,182.2 165.56,179.84 166.66,177.56 167.77,175.35 168.87,173.23 169.98,171.18 171.08,169.21 172.19,167.31 173.29,165.5 174.39,163.76 175.5,162.1 176.6,160.51 177.71,159 178.81,157.57 179.92,156.22 181.02,154.95 182.12,153.75 183.23,152.63 184.33,151.58 185.44,150.62 186.54,149.73 187.65,148.92 188.75,148.18 189.86,147.53 190.96,146.95 192.06,146.44 193.17,146.02 194.27,145.67 195.38,145.4 196.48,145.21 197.59,145.09 198.69,145.05 199.79,145.09 200.9,145.21 202,145.4 203.11,145.67 204.21,146.02 205.32,146.44 206.42,146.95 207.52,147.53 208.63,148.18 209.73,148.92 210.84,149.73 211.94,150.62 213.05,151.58 214.15,152.63 215.25,153.75 216.36,154.95 217.46,156.22 218.57,157.57 219.67,159 220.78,160.51 221.88,162.1 222.98,163.76 224.09,165.5 225.19,167.31 226.3,169.21 227.4,171.18 228.51,173.23 229.61,175.35 230.71,177.56 231.82,179.84 232.92,182.2 234.03,184.63 235.13,187.14 236.24,189.73 237.34,192.4 238.44,195.14 239.55,197.96 240.65,200.86 241.76,203.84 242.86,206.89 243.97,210.02 245.07,213.23 246.17,216.52 247.28,219.88 248.38,223.32 249.49,226.84 250.59,230.43 251.7,234.1 252.8,237.85 253.91,241.68 255.01,245.58 256.11,249.56 257.22,253.62 258.32,257.76 259.43,261.97 260.53,266.26 261.64,270.63 262.74,275.07 263.84,279.6 264.95,284.19 266.05,288.87 267.16,293.63 268.26,298.46 269.37,303.37 270.47,308.35 271.57,313.41 272.68,318.56 273.78,323.77 274.89,329.07 275.99,334.44 277.1,339.89 278.2,345.42 279.3,351.02 280.41,356.7 281.51,362.46 282.62,368.3 283.72,374.21 284.83,380.2 285.93,386.27 287.03,392.42\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"28.31,232.13 29.41,226.87 30.52,221.69 31.62,216.58 32.73,211.55 33.83,206.6 34.94,201.72 36.04,196.92 37.14,192.2 38.25,187.56 39.35,182.99 40.46,178.5 41.56,174.09 42.67,169.76 43.77,165.5 44.87,161.32 45.98,157.22 47.08,153.19 48.19,149.24 49.29,145.37 50.4,141.58 51.5,137.87 52.61,134.23 53.71,130.66 54.81,127.18 55.92,123.77 57.02,120.44 58.13,117.19 59.23,114.02 60.34,110.92 61.44,107.9 62.54,104.96 63.65,102.09 64.75,99.3 65.86,96.59 66.96,93.96 68.07,91.4 69.17,88.92 70.27,86.52 71.38,84.2 72.48,81.95 73.59,79.78 74.69,77.69 75.8,75.67 76.9,73.73 78,71.87 79.11,70.09 80.21,68.38 81.32,66.75 82.42,65.2 83.53,63.73 84.63,62.33 85.73,61.01 86.84,59.77 87.94,58.6 89.05,57.52 90.15,56.5 91.26,55.57 92.36,54.72 93.46,53.94 94.57,53.24 95.67,52.61 96.78,52.07 97.88,51.6 98.99,51.2 100.09,50.89 101.19,50.65 102.3,50.49 103.4,50.41 104.51,50.4 105.61,50.48 106.72,50.62 107.82,50.85 108.92,51.15 110.03,51.54 111.13,51.99 112.24,52.53 113.34,53.14 114.45,53.83 115.55,54.6 116.66,55.44 117.76,56.37 118.86,57.37 119.97,58.44 121.07,59.6 122.18,60.83 123.28,62.14 124.39,63.52 125.49,64.99 126.59,66.53 127.7,68.14 128.8,69.84 129.91,71.61 131.01,73.46 132.12,75.39 133.22,77.39 134.32,79.47 135.43,81.63 136.53,83.87 137.64,86.18 138.74,88.57 139.85,91.04 140.95,93.59 142.05,96.21 143.16,98.91 144.26,101.69 145.37,104.54 146.47,107.47 147.58,110.48 148.68,113.57 149.78,116.73 150.89,119.98 151.99,123.29 153.1,126.69 154.2,130.16 155.31,133.71 156.41,137.34 157.51,141.05 158.62,144.83 159.72,148.69 160.83,152.62 161.93,156.64 163.04,160.73 164.14,164.9 165.24,169.14 166.35,173.47 167.45,177.87 168.56,182.35 169.66,186.9 170.77,191.53 171.87,196.24 172.97,201.03 174.08,205.9 175.18,210.84 176.29,215.86 177.39,220.95 178.5,226.13 179.6,231.38 180.71,236.71 181.81,242.11 182.91,247.59 184.02,253.16 185.12,258.79 186.23,264.51 187.33,270.3 188.44,276.17 189.54,282.12 190.64,288.14 191.75,294.24 192.85,300.42 193.96,306.68 195.06,313.01 196.17,319.42 197.27,325.91 198.37,332.47 199.48,339.11 200.58,345.83 201.69,352.63 202.79,359.51 203.9,366.46 205,373.49\" stroke=\"#16a34a\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"293.34\" y1=\"239.71\" x2=\"104.03\" y2=\"50.4\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"230.24\" y1=\"365.91\" x2=\"293.34\" y2=\"239.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"293.34\" y1=\"239.71\" x2=\"167.14\" y2=\"176.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"293.34\" y1=\"365.91\" x2=\"293.34\" y2=\"176.6\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"167.14\" y1=\"176.6\" x2=\"293.34\" y2=\"176.6\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"383.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"269.79\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"247.79\" y=\"381.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"289.32,247.76 281.27,243.73 285.29,235.68\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"285.34,176.6 285.34,184.6 293.34,184.6\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"285.34,365.91 285.34,357.91 293.34,357.91\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"230.24\" cy=\"365.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"214.24\" y=\"381.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"356.45\" cy=\"365.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"366.45\" y=\"359.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"261.79\" cy=\"271.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"241.79\" y=\"282.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"293.34\" cy=\"239.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.34\" y=\"243.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"293.34\" cy=\"365.91\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"298.34\" y=\"381.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><circle cx=\"293.34\" cy=\"176.6\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"301.34\" y=\"178.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><circle cx=\"167.14\" cy=\"176.6\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"146.14\" y=\"184.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><circle cx=\"198.69\" cy=\"145.05\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"204.69\" y=\"139.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">'</tspan></text><circle cx=\"104.03\" cy=\"50.4\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"110.03\" y=\"45.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">G<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">'</tspan></text></svg>",
        "caption": "第（3）问：旋转求 $A'(-3,6)$ 与两条平移抛物线 $C_2$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "“一线三垂直”辅助线、红色填充 $\\mathrm{Rt}\\triangle A'GQ$ 与旋转后的 $GA'$（$A'(-3,6)$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle GAN$，与 $\\mathrm{Rt}\\triangle A'GQ$ 全等"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "向左上方平移 $3$ 格的抛物线，顶点 $G_1'(-2,7)$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "向左上方平移 $6$ 格的抛物线，顶点 $G_2'(-5,10)$"
          }
        ]
      }
    ],
    "check": "验算第（3）问两个新抛物线是否都过 $A'(-3,6)$：顶点 $(-2,7)$ 时 $y=-(x+2)^2+7$，代入 $x=-3$ 得 $-(-1)^2+7=6$；顶点 $(-5,10)$ 时 $y=-(x+5)^2+10$，代入 $x=-3$ 得 $-(2)^2+10=6$，都正确。",
    "pitfalls": [
      "第（2）问看题图 1 里点 $P$ 画在对称轴右侧，只算 $PM=2t-2$，漏掉点 $P$ 在对称轴左侧的答案 $\\dfrac{5-\\sqrt{17}}{2}$。",
      "第（3）问把“顺时针旋转 $90^\\circ$”转成了逆时针，会把点 $A'$ 错算成 $(5,2)$。"
    ],
    "summary": "抛物线动点与变换综合：求水平对称线段长必加绝对值分类讨论；求 $90^\\circ$ 旋转点用一线三垂直全等；沿斜线平移把横纵变化量绑定为同一个参数。"
  },
  "25": {
    "answer": "（1）$AC=2DE$；（2）$BC=2\\sqrt{31}$；（3）$\\triangle ABC$ 的面积为 $\\sqrt{3}$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似（手拉手相似）",
        "content": "当两个形状相同（相似）的三角形共用一个顶点（如都以 $B$ 为顶点、夹角都是 $60^\\circ$）时，连接对应顶点得到的一对新三角形也相似，且相似比等于原三角形对应边的比。"
      },
      {
        "name": "含 $30^\\circ$ 角的直角三角形三边比",
        "content": "在一个角为 $30^\\circ$、另一个角为 $60^\\circ$ 的直角三角形中，短直角边（$30^\\circ$ 对边）∶长直角边（$60^\\circ$ 对边）∶斜边 $=1:\\sqrt{3}:2$。"
      },
      {
        "name": "三角形三边关系求动点距离最大值",
        "content": "若定点 $A$、$M$ 的距离固定，动点 $D$ 到定点 $M$ 的距离也固定，则 $AD\\le AM+MD$；当点 $A$、$M$、$D$ 三点共线且点 $M$ 在 $A$、$D$ 之间时，$AD$ 取得最大值 $AM+MD$。"
      }
    ],
    "keys": [
      {
        "q": "线段 $AC$ 绕点 $A$ 在直线 $AB$ 上方旋转",
        "m": "点 $C$ 始终在直线 $AB$ 的上方（$\\angle CBA>0^\\circ$），第（2）问用来确定点 $D$ 必在点 $E$ 的上方。",
        "at": [
          [
            3,
            "$\\because$ 点 $C$ 在直线 $AB$ 的上方，$\\angle CBA>0^\\circ$"
          ]
        ]
      },
      {
        "q": "将线段 $BC$ 绕点 $B$ 逆时针旋转 $60^\\circ$，得到线段 $BF$",
        "m": "$\\angle CBF=60^\\circ$，点 $D$ 在射线 $BF$ 上，所以 $\\angle CBD=60^\\circ$，贯穿全部三问。",
        "at": [
          [
            1,
            "$\\because$ 线段 $BC$ 绕点 $B$ 逆时针旋转 $60^\\circ$ 得到 $BF$"
          ],
          [
            4,
            "在 $\\mathrm{Rt}\\triangle BCD$ 中，$\\angle BCD=90^\\circ$，$\\angle CBD=60^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle BDC=90^\\circ$，以 $AB$ 为边在 $AB$ 上方作 $\\mathrm{Rt}\\triangle BAE$，且 $\\angle AEB=90^\\circ$，$\\angle EBA=60^\\circ$",
        "m": "$\\mathrm{Rt}\\triangle BDC$ 和 $\\mathrm{Rt}\\triangle BAE$ 都是含 $60^\\circ$ 角的直角三角形，斜边都是直角边 $BD$、$BE$ 的 $2$ 倍，能凑手拉手相似。",
        "at": [
          [
            1,
            "在 $\\mathrm{Rt}\\triangle BDC$ 中，$\\angle BDC=90^\\circ$，$\\angle CBD=60^\\circ$"
          ],
          [
            1,
            "在 $\\mathrm{Rt}\\triangle BAE$ 中，$\\angle AEB=90^\\circ$，$\\angle EBA=60^\\circ$"
          ]
        ]
      },
      {
        "q": "$DE\\perp AB$，$AB=8$，$AC=2\\sqrt{3}$",
        "m": "延长 $DE$ 交 $AB$ 于 $H$，把 $BD$ 放进直角三角形 $BHD$ 里用勾股定理求出来，再乘 $2$ 得 $BC$。",
        "at": [
          [
            2,
            "$\\therefore DE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 2\\sqrt{3}=\\sqrt{3}$"
          ],
          [
            3,
            "延长 $DE$ 交 $AB$ 于点 $H$"
          ]
        ]
      },
      {
        "q": "$\\angle BCD=90^\\circ$，$AB=4$，$AC=\\sqrt{3}$",
        "m": "模仿第（1）问，在 $AB$ 上方构造一个与 $\\mathrm{Rt}\\triangle BCD$ 同形的固定直角三角形 $BAM$，使 $DM=2AC=2\\sqrt{3}$ 为定值。",
        "at": [
          [
            4,
            "以 $AB$ 为直角边在 $AB$ 上方作 $\\mathrm{Rt}\\triangle BAM$，使 $\\angle BAM=90^\\circ$，$\\angle ABM=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "当 $AD$ 的值最大时，求此时 $\\triangle ABC$ 的面积",
        "m": "先由 $A$、$M$、$D$ 三点共线定出最大位置，算出 $S_{\\triangle BDM}$，再用相似比的平方求 $S_{\\triangle ABC}$。"
      }
    ],
    "idea": "第（1）问由两个含 $60^\\circ$ 角的直角三角形证手拉手相似 $\\triangle DBE\\sim\\triangle CBA$，得 $AC=2DE$。第（2）问延长 $DE$ 交 $AB$ 于 $H$，在 $\\mathrm{Rt}\\triangle BHE$ 中求出 $BH$、$EH$，由点 $C$ 在 $AB$ 上方说明点 $D$ 在点 $E$ 上方，进而求出 $BD$ 和 $BC=2BD$。第（3）问照搬第（1）问思路，构造固定的 $\\mathrm{Rt}\\triangle BAM$ 证 $\\triangle BDM\\sim\\triangle BCA$，把动点 $D$ 限制在以 $M$ 为圆心、$2\\sqrt{3}$ 为半径的圆上，当 $A$、$M$、$D$ 共线时 $AD$ 最大，算出 $S_{\\triangle BDM}$ 再除以 $4$ 得 $S_{\\triangle ABC}$。",
    "steps": [
      {
        "title": "（1）证 $\\triangle DBE\\sim\\triangle CBA$，得出 $AC=2DE$",
        "work": [
          "$\\because$ 线段 $BC$ 绕点 $B$ 逆时针旋转 $60^\\circ$ 得到 $BF$，点 $D$ 在射线 $BF$ 上",
          "$\\therefore\\angle CBD=60^\\circ$",
          "在 $\\mathrm{Rt}\\triangle BDC$ 中，$\\angle BDC=90^\\circ$，$\\angle CBD=60^\\circ$",
          "$\\therefore\\angle BCD=90^\\circ-60^\\circ=30^\\circ$，$\\therefore\\dfrac{BD}{BC}=\\dfrac{1}{2}$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "在 $\\mathrm{Rt}\\triangle BAE$ 中，$\\angle AEB=90^\\circ$，$\\angle EBA=60^\\circ$",
          "$\\therefore\\angle BAE=90^\\circ-60^\\circ=30^\\circ$，$\\therefore\\dfrac{BE}{BA}=\\dfrac{1}{2}$",
          "$\\therefore\\dfrac{BD}{BC}=\\dfrac{BE}{BA}=\\dfrac{1}{2}$",
          "$\\because\\angle CBD=\\angle EBA=60^\\circ$",
          "$\\therefore\\angle CBD-\\angle CBE=\\angle EBA-\\angle CBE$（当射线 $BC$ 在 $\\angle EBA$ 内部时都减去 $\\angle CBE$；若射线 $BC$ 在 $\\angle EBA$ 外侧则都加上 $\\angle CBE$，两角同样相等）",
          "即 $\\angle DBE=\\angle CBA$",
          "$\\therefore\\triangle DBE\\sim\\triangle CBA$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{DE}{AC}=\\dfrac{BD}{BC}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
          "$\\therefore AC=2DE$"
        ],
        "why": "两个直角三角形共顶点 $B$、夹角都是 $60^\\circ$、直角边与斜边比都是 $1:2$，标准的手拉手相似模型。"
      },
      {
        "title": "（2）先求 $DE$ 和 $BE$",
        "work": [
          "由第（1）问得 $AC=2DE$",
          "$\\therefore DE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times 2\\sqrt{3}=\\sqrt{3}$",
          "在 $\\mathrm{Rt}\\triangle BAE$ 中，$\\angle AEB=90^\\circ$，$\\angle EBA=60^\\circ$，$AB=8$",
          "$\\therefore BE=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 8=4$"
        ],
        "why": "先利用第（1）问的结论和固定 $\\mathrm{Rt}\\triangle BAE$ 把 $DE$ 和 $BE$ 都算出来。"
      },
      {
        "title": "（2）延长 $DE$ 交 $AB$ 于 $H$，求 $BD$ 与 $BC$",
        "work": [
          "延长 $DE$ 交 $AB$ 于点 $H$（第一幅图中红色虚线），则 $\\angle BHE=90^\\circ$",
          "在 $\\mathrm{Rt}\\triangle BHE$ 中，$\\angle EBH=60^\\circ$，$BE=4$",
          "$\\therefore\\angle BEH=30^\\circ$，$BH=\\dfrac{1}{2}BE=2$，$EH=\\sqrt{BE^2-BH^2}=\\sqrt{4^2-2^2}=2\\sqrt{3}$（勾股定理）",
          "$\\because$ 点 $C$ 在直线 $AB$ 的上方，$\\angle CBA>0^\\circ$",
          "在 $\\mathrm{Rt}\\triangle BHD$ 中 $\\angle DBA<90^\\circ$，又 $\\angle DBA=\\angle CBD+\\angle CBA=60^\\circ+\\angle CBA>60^\\circ=\\angle EBA$",
          "$\\therefore$ 射线 $BD$ 在射线 $BE$ 的上方，垂线上点 $D$ 必在点 $E$ 的上方",
          "$\\therefore DH=EH+DE=2\\sqrt{3}+\\sqrt{3}=3\\sqrt{3}$",
          "在 $\\mathrm{Rt}\\triangle BHD$ 中，$BD=\\sqrt{BH^2+DH^2}=\\sqrt{2^2+(3\\sqrt{3})^2}=\\sqrt{4+27}=\\sqrt{31}$（勾股定理）",
          "由第（1）问 $\\dfrac{BD}{BC}=\\dfrac{1}{2}$，$\\therefore BC=2BD=2\\sqrt{31}$"
        ],
        "why": "把 $DE$ 延长到 $AB$ 垂足 $H$，点 $D$、$E$、$H$ 共线，就能直接在 $\\mathrm{Rt}\\triangle BHD$ 里算斜边 $BD$，再翻倍得 $BC$。"
      },
      {
        "title": "（3）构造固定 $\\mathrm{Rt}\\triangle BAM$，证 $\\triangle BDM\\sim\\triangle BCA$ 得定长 $DM$",
        "work": [
          "以 $AB$ 为直角边在 $AB$ 上方作 $\\mathrm{Rt}\\triangle BAM$，使 $\\angle BAM=90^\\circ$，$\\angle ABM=60^\\circ$（第二幅图中红色虚线）",
          "在 $\\mathrm{Rt}\\triangle BAM$ 中，$\\angle AMB=30^\\circ$，$AB=4$",
          "$\\therefore BM=2AB=8$，$AM=\\sqrt{BM^2-AB^2}=\\sqrt{8^2-4^2}=4\\sqrt{3}$（勾股定理），$\\dfrac{BM}{BA}=2$",
          "在 $\\mathrm{Rt}\\triangle BCD$ 中，$\\angle BCD=90^\\circ$，$\\angle CBD=60^\\circ$",
          "$\\therefore\\angle BDC=30^\\circ$，$BD=2BC$，即 $\\dfrac{BD}{BC}=2$",
          "$\\therefore\\dfrac{BD}{BC}=\\dfrac{BM}{BA}=2$",
          "$\\because\\angle CBD=\\angle ABM=60^\\circ$",
          "$\\therefore\\angle CBD-\\angle CBM=\\angle ABM-\\angle CBM$（当射线 $BC$ 在 $\\angle ABM$ 内部时都减去 $\\angle CBM$；若在外侧则都加上 $\\angle CBM$），即 $\\angle DBM=\\angle CBA$",
          "$\\therefore\\triangle BDM\\sim\\triangle BCA$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{DM}{AC}=\\dfrac{BD}{BC}=2$（相似三角形的对应边成比例）",
          "$\\therefore DM=2AC=2\\sqrt{3}$"
        ],
        "why": "第（3）问把直角从点 $D$ 换到了点 $C$，所以照着 $\\mathrm{Rt}\\triangle BCD$ 的形状（直角在底边端点、$60^\\circ$ 在 $B$）在固定边 $AB$ 上造一个同形的固定 $\\mathrm{Rt}\\triangle BAM$，就能把动点 $D$ 绑在定点 $M$ 的定距圆上。"
      },
      {
        "title": "（3）确定 $AD$ 最大的位置，求 $\\triangle ABC$ 的面积",
        "work": [
          "$\\because$ 点 $A$、$M$ 都是定点，$AM=4\\sqrt{3}$，$DM=2\\sqrt{3}$ 是定值",
          "$\\therefore$ 点 $D$ 在以点 $M$ 为圆心、$2\\sqrt{3}$ 为半径的圆上运动（第二幅图中绿色虚线圆）",
          "由三角形两边之和大于第三边可知，$AD\\le AM+DM=4\\sqrt{3}+2\\sqrt{3}=6\\sqrt{3}$",
          "当且仅当点 $A$、$M$、$D$ 三点共线且点 $M$ 在线段 $AD$ 上时，$AD$ 取得最大值 $6\\sqrt{3}$（此时点 $D$ 在 $AM$ 的延长线上，见第二幅图）",
          "此时直线 $MD$ 就是直线 $AM$，因为 $\\angle BAM=90^\\circ$，所以 $BA\\perp MD$",
          "$\\therefore$ 在 $\\triangle BDM$ 中，底边 $MD=2\\sqrt{3}$，这条底边上的高就是 $BA=4$",
          "$\\therefore S_{\\triangle BDM}=\\dfrac{1}{2}\\cdot MD\\cdot BA=\\dfrac{1}{2}\\times 2\\sqrt{3}\\times 4=4\\sqrt{3}$",
          "$\\because\\triangle BCA\\sim\\triangle BDM$，相似比为 $\\dfrac{BC}{BD}=\\dfrac{1}{2}$",
          "$\\therefore\\dfrac{S_{\\triangle ABC}}{S_{\\triangle BDM}}=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$（相似三角形面积的比等于相似比的平方）",
          "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{4}\\times 4\\sqrt{3}=\\sqrt{3}$"
        ],
        "why": "$A$、$M$、$D$ 共线时 $MD$ 恰好竖直垂直于 $AB$，求 $S_{\\triangle BDM}$ 根本不用另作高，再用相似比平方一步算出 $S_{\\triangle ABC}$。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{4}\\times 4\\sqrt{3}=\\sqrt{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 288.27\"><polygon points=\"109.45,82.43 49.14,239.13 109.45,134.66\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"380.86,186.89 49.14,239.13 290.39,239.13\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"49.14\" y1=\"239.13\" x2=\"290.39\" y2=\"239.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.39\" y1=\"239.13\" x2=\"380.86\" y2=\"186.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.14\" y1=\"239.13\" x2=\"380.86\" y2=\"186.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.14\" y1=\"239.13\" x2=\"126.34\" y2=\"38.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"380.86\" y1=\"186.89\" x2=\"109.45\" y2=\"82.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.14\" y1=\"239.13\" x2=\"109.45\" y2=\"134.66\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.39\" y1=\"239.13\" x2=\"109.45\" y2=\"134.66\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.45\" y1=\"82.43\" x2=\"109.45\" y2=\"134.66\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.45\" y1=\"134.66\" x2=\"109.45\" y2=\"239.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"109.45,230.13 118.45,230.13 118.45,239.13\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"104.95,142.45 112.75,146.95 117.25,139.16\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"106.22,90.83 114.62,94.06 117.85,85.66\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"49.14\" cy=\"239.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.14\" y=\"249.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"290.39\" cy=\"239.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.39\" y=\"257.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"380.86\" cy=\"186.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"387.86\" y=\"190.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"109.45\" cy=\"82.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"88.45\" y=\"82.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"109.45\" cy=\"134.66\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"117.45\" y=\"128.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"109.45\" cy=\"239.13\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"103.45\" y=\"257.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"110.34\" y=\"42.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "第（2）问：延长 $DE$ 交 $AB$ 于 $H$，在 $\\mathrm{Rt}\\triangle BHD$ 中求 $BD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $EH$（$DE$ 的延长线，垂直于 $AB$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle DBE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle CBA$，与 $\\triangle DBE$ 相似比为 $2:1$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 513.3\"><polygon points=\"197.54,455.47 54.24,455.47 251.27,424.45\" fill=\"#2563eb\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"197.54,207.28 54.24,455.47 197.54,83.18\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><circle cx=\"197.54\" cy=\"207.28\" r=\"124.1\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\"/><line x1=\"54.24\" y1=\"455.47\" x2=\"197.54\" y2=\"455.47\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.54\" y1=\"455.47\" x2=\"251.27\" y2=\"424.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.24\" y1=\"455.47\" x2=\"251.27\" y2=\"424.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.24\" y1=\"455.47\" x2=\"211.87\" y2=\"45.95\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.27\" y1=\"424.45\" x2=\"197.54\" y2=\"83.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.54\" y1=\"455.47\" x2=\"197.54\" y2=\"207.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.24\" y1=\"455.47\" x2=\"197.54\" y2=\"207.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.54\" y1=\"207.28\" x2=\"197.54\" y2=\"83.18\" stroke=\"#16a34a\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188.54,455.47 188.54,446.47 197.54,446.47\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"243.37,425.69 242.13,417.79 250.03,416.55\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"54.24\" cy=\"455.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.24\" y=\"465.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"197.54\" cy=\"455.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"193.54\" y=\"473.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"251.27\" cy=\"424.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"259.27\" y=\"429.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"197.54\" cy=\"207.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"205.54\" y=\"212.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"197.54\" cy=\"83.18\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"174.54\" y=\"80.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">D</text><text x=\"193.87\" y=\"49.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "第（3）问：构造固定 $\\mathrm{Rt}\\triangle BAM$，当 $A$、$M$、$D$ 共线时 $AD$ 最大",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "构造的固定 $\\mathrm{Rt}\\triangle BAM$（$AM=4\\sqrt{3}$，$BM=8$）"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "点 $D$ 的运动轨迹圆（圆心 $M$，绿色实线为半径 $MD=2\\sqrt{3}$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle MBD$，面积为 $4\\sqrt{3}$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ABC$，面积为 $\\triangle MBD$ 的 $\\dfrac{1}{4}$"
          }
        ]
      }
    ],
    "check": "换一种办法验第（3）问面积：当 $A$、$M$、$D$ 共线且 $M$ 在中间时，$\\angle BMD=180^\\circ-\\angle AMB=180^\\circ-30^\\circ=150^\\circ$；由 $\\triangle BDM\\sim\\triangle BCA$ 得 $\\angle BAC=\\angle BMD=150^\\circ$，$\\angle BAC$ 的邻补角为 $30^\\circ$，所以点 $C$ 到直线 $AB$ 的距离为 $AC\\sin 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，因此 $S_{\\triangle ABC}=\\dfrac{1}{2}\\times 4\\times\\dfrac{\\sqrt{3}}{2}=\\sqrt{3}$，正确。",
    "pitfalls": [
      "第（2）问误以为 $D$ 可以落在 $E$ 下方算出第二个答案 $BC=2\\sqrt{7}$，漏看了题目中“线段 $AC$ 在直线 $AB$ 上方旋转”保证了 $D$ 只能在 $E$ 上方。",
      "第（3）问求出 $S_{\\triangle BDM}=4\\sqrt{3}$ 后，误以为面积比等于相似比直接除以 $2$ 得 $2\\sqrt{3}$，忘记面积比是相似比的平方 $\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$。"
    ],
    "summary": "旋转定角压轴题：照着动三角形的形状在固定边上构造同形定三角形证手拉手相似，把动点转化到定圆上，用三点共线求最值并用相似比平方算面积。"
  }
} };
