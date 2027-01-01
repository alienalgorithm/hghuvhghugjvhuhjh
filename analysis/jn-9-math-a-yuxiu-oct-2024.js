/* 2024 年 10 月济南市市中区九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yuxiu-oct-2024"] = {
  q: {
  "1": {
    "answer": "B",
    "knowledge": [
      {
        "name": "成比例线段的定义与判定",
        "content": "四条线段按从小到大的顺序排好后，如果最短线段与最长线段长度的积，等于中间两条线段长度的积（也就是前两条的比等于后两条的比），那么这四条线段就是成比例线段。判断给出的四条线段能否成比例时用。"
      }
    ],
    "keys": [
      {
        "q": "四条线段",
        "m": "把每一项的四个数按从小到大排好，再算“最短 $\\times$ 最长”和“中间两个相乘”。",
        "at": [
          [
            1,
            "四条线段的长度已经按从小到大排好"
          ]
        ]
      },
      {
        "goal": true,
        "q": "能成为成比例线段",
        "m": "找出满足 $ad=bc$ 的那一项。"
      }
    ],
    "idea": "四个选项里的线段长度都已经从小到大排好，只要逐项比较 $a\\times d$ 和 $b\\times c$ 是否相等。",
    "steps": [
      {
        "title": "逐项比较 $a\\times d$ 与 $b\\times c$",
        "work": [
          "四个选项中，四条线段的长度已经按从小到大排好",
          "选项 A：$a\\times d=1\\times4=4$，$b\\times c=2\\times3=6$，$4\\ne6$，不成比例",
          "选项 B：$a\\times d=1\\times6=6$，$b\\times c=2\\times3=6$，$6=6$（即 $\\dfrac{1}{2}=\\dfrac{3}{6}$），成比例",
          "选项 C：$a\\times d=2\\times4=8$，$b\\times c=2\\times3=6$，$8\\ne6$，不成比例",
          "选项 D：$a\\times d=1\\times5=5$，$b\\times c=3\\times4=12$，$5\\ne12$，不成比例"
        ],
        "why": "比较两对数的乘积，比直接约分数更快，也不容易看错。"
      }
    ],
    "end": [
      1,
      "选项 B：$a\\times d=1\\times6=6$，$b\\times c=2\\times3=6$，$6=6$（即 $\\dfrac{1}{2}=\\dfrac{3}{6}$），成比例"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "最短与最长的积是 $1\\times4=4$，中间两数的积是 $2\\times3=6$，两个积不相等。把相邻数的差都相等（都是 $1$）错当成成比例，会错选 A。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$1\\times6=2\\times3=6$，满足 $\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$2\\times4=8$，而 $2\\times3=6$，两个积不相等，不能组成比例。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$1\\times5=5$，而 $3\\times4=12$，两个积不相等，不能组成比例。"
      }
    ],
    "pitfalls": [
      "把“后一个数减前一个数的差相等”（如 $1,2,3,4$）错当成“成比例”。成比例看的是比值相等，不是差相等。"
    ],
    "summary": "判断四条线段是否成比例：先从小到大排序，再看“首尾乘积”是否等于“中间两数乘积”。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "反比例函数的定义",
        "content": "形如 $y=\\dfrac{k}{x}$（$k$ 是常数，且 $k\\ne0$）的函数，叫做 $y$ 是 $x$ 的反比例函数。也可以写成 $xy=k$ 或 $y=kx^{-1}$。识别一个解析式是不是反比例函数时用。"
      }
    ],
    "keys": [
      {
        "q": "$y$ 是 $x$ 的反比例函数",
        "m": "必须能写成 $y=\\dfrac{k}{x}$（$k\\ne0$），分母上只能单独是 $x$，不能加减常数，也不能把 $x$ 放在分子上。",
        "at": [
          [
            1,
            "反比例函数的标准形式是 $y=\\dfrac{k}{x}$（$k$ 为常数，$k\\ne0$）"
          ]
        ]
      }
    ],
    "idea": "把四个选项逐个和标准形式 $y=\\dfrac{k}{x}$（$k\\ne0$）对照，看哪一个完全符合。",
    "steps": [
      {
        "title": "对照定义逐项判断",
        "work": [
          "反比例函数的标准形式是 $y=\\dfrac{k}{x}$（$k$ 为常数，$k\\ne0$）",
          "A：$y=2x$，形如 $y=kx$（$k=2$），是正比例函数",
          "B：$y=\\dfrac{x}{2}=\\dfrac{1}{2}x$，自变量 $x$ 在分子上、分母是常数 $2$，也是正比例函数",
          "C：$y=\\dfrac{2}{x}$，符合 $y=\\dfrac{k}{x}$ 的形式，其中 $k=2\\ne0$，是反比例函数",
          "D：$y=\\dfrac{2}{x-1}$，分母是 $x-1$ 而不是 $x$，不能写成 $y=\\dfrac{k}{x}$ 的形式，不是 $x$ 的反比例函数"
        ],
        "why": "判断函数类型只看解析式的形式，重点看自变量 $x$ 在分子还是分母、分母有没有多余的加减项。"
      }
    ],
    "end": [
      1,
      "C：$y=\\dfrac{2}{x}$，符合 $y=\\dfrac{k}{x}$ 的形式，其中 $k=2\\ne0$，是反比例函数"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$y=2x$ 是正比例函数，$y$ 与 $x$ 成正比，不成反比。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "看到分数线就错当成反比例函数。$y=\\dfrac{x}{2}$ 里 $x$ 在分子上，分母是常数 $2$，可以改写成 $y=\\dfrac{1}{2}x$，是正比例函数。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$y=\\dfrac{2}{x}$ 中 $k=2\\ne0$，完全符合 $y=\\dfrac{k}{x}$ 的定义。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "分母是 $x-1$，不是单独的 $x$。$y=\\dfrac{2}{x-1}$ 表示 $y$ 与 $x-1$ 成反比例，不是 $y$ 与 $x$ 成反比例。"
      }
    ],
    "pitfalls": [
      "看到分数线就把 $y=\\dfrac{x}{2}$ 错选成反比例函数，或者看到 $x$ 在分母就把 $y=\\dfrac{2}{x-1}$ 错选成反比例函数。"
    ],
    "summary": "认反比例函数：只认 $y=\\dfrac{k}{x}$（$k\\ne0$），分子是常数、分母只能是单独的 $x$。"
  },
  "3": {
    "answer": "D",
    "knowledge": [
      {
        "name": "相似多边形的定义",
        "content": "两个边数相同的多边形，必须同时满足“对应角分别相等”和“对应边成比例”两个条件，才一定相似。判断两个图形是不是一定相似时，两个条件缺一不可。"
      }
    ],
    "keys": [
      {
        "q": "一定",
        "m": "“一定”表示没有任何反例；只要能举出两个形状不一样的例子，这一项就不对。",
        "at": [
          [
            1,
            "举反例检查前三个图形"
          ]
        ]
      },
      {
        "goal": true,
        "q": "相似图形",
        "m": "同时满足对应角相等、对应边成比例的图形才相似。"
      }
    ],
    "idea": "对前三个图形分别举出形状不同的反例，再验证任意两个等边三角形都满足相似的两个条件。",
    "steps": [
      {
        "title": "用定义检查四种图形",
        "work": [
          "举反例检查前三个图形",
          "菱形：四条边都相等（对应边成比例），但内角可以不同（例如一个菱形内角是 $60^\\circ$、$120^\\circ$，另一个是内角为 $90^\\circ$ 的正方形），所以不一定相似",
          "矩形：四个角都是 $90^\\circ$（对应角相等），但长与宽的比可以不同（例如长 $2$ 宽 $1$ 的矩形与长 $3$ 宽 $1$ 的矩形），所以不一定相似",
          "等腰三角形：顶角可以不同（例如顶角 $90^\\circ$ 与顶角 $120^\\circ$ 的等腰三角形），对应角不相等，所以不一定相似",
          "等边三角形：三个内角都是 $60^\\circ$（对应角相等），三条边都相等（对应边的比都等于边长之比），所以任意两个等边三角形一定相似"
        ],
        "why": "判定多边形相似必须同时看“角”和“边”，只满足一个条件就会有反例。"
      }
    ],
    "end": [
      1,
      "等边三角形：三个内角都是 $60^\\circ$（对应角相等），三条边都相等（对应边的比都等于边长之比），所以任意两个等边三角形一定相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "两个菱形的对应边一定成比例，但内角不一定相等，例如锐角为 $60^\\circ$ 的菱形和正方形不相似。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "两个矩形的四个角都是 $90^\\circ$，但长与宽的比不一定相等，例如 $1\\times2$ 的矩形和 $1\\times3$ 的矩形不相似。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "两个等腰三角形的顶角不一定相等，例如顶角为 $90^\\circ$ 和顶角为 $120^\\circ$ 的等腰三角形不相似。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "任意两个等边三角形的三个角都是 $60^\\circ$，三边都相等，对应角相等且对应边成比例，一定相似。"
      }
    ],
    "pitfalls": [
      "只看“矩形四个角都是直角”或“菱形四条边都相等”就以为它们一定相似，忘了多边形相似需要角和边两个条件同时成立。"
    ],
    "summary": "判断两类图形是否一定相似：同时检查对应角是否都相等、对应边是否一定成比例，只要能举出一个反例就排除。"
  },
  "4": {
    "answer": "A",
    "knowledge": [
      {
        "name": "相似三角形的对应边、周长与面积性质",
        "content": "如果 $\\triangle OAB\\sim\\triangle OCD$ 且相似比为 $k$，那么对应顶点按顺序一一对应（$O$ 对 $O$，$A$ 对 $C$，$B$ 对 $D$），对应边的比和周长的比都等于 $k$，面积的比等于 $k^2$。求相似三角形的边比、周长比、面积比时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle OAB\\sim\\triangle OCD$",
        "m": "按字母顺序确定对应关系：$O$ 对 $O$，$A$ 对 $C$，$B$ 对 $D$，从而对应边是 $OA$ 对 $OC$、$OB$ 对 $OD$、$AB$ 对 $CD$。",
        "at": [
          [
            1,
            "$\\because\\triangle OAB\\sim\\triangle OCD$"
          ]
        ]
      },
      {
        "q": "$OA:OC=3:2$",
        "m": "$OA$ 和 $OC$ 正好是一组对应边，所以两个三角形的相似比是 $\\dfrac{3}{2}$。",
        "at": [
          [
            1,
            "$\\because OA:OC=3:2$"
          ]
        ]
      },
      {
        "q": "面积分别是 $S_1$ 与 $S_2$，周长分别是 $C_1$ 与 $C_2$",
        "m": "周长比等于相似比，面积比等于相似比的平方。",
        "at": [
          [
            2,
            "周长比直接等于相似比"
          ],
          [
            2,
            "$\\dfrac{S_1}{S_2}=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列说法正确的是",
        "m": "把求出的周长比、面积比和对应边比逐个对照选项。"
      }
    ],
    "idea": "先按相似符号的字母顺序写出三组对应边和相似比，再分别算出周长比和面积比。",
    "steps": [
      {
        "title": "确定对应边和相似比",
        "work": [
          "$\\because\\triangle OAB\\sim\\triangle OCD$",
          "$\\therefore$ 对应顶点是 $O$ 对 $O$、$A$ 对 $C$、$B$ 对 $D$（相似记号中对应顶点按顺序书写）",
          "$\\therefore\\dfrac{OA}{OC}=\\dfrac{OB}{OD}=\\dfrac{AB}{CD}$（相似三角形的对应边成比例）",
          "$\\because OA:OC=3:2$",
          "$\\therefore\\triangle OAB$ 与 $\\triangle OCD$ 的相似比为 $\\dfrac{3}{2}$（相似比等于对应边的比）"
        ],
        "why": "先写清楚哪两条边互相对应，就能一眼看出选项 C 和 D 是否配错了边。"
      },
      {
        "title": "求周长比和面积比",
        "work": [
          "$\\therefore\\dfrac{C_1}{C_2}=\\dfrac{3}{2}$（相似三角形周长的比等于相似比）",
          "$\\dfrac{S_1}{S_2}=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$（相似三角形面积的比等于相似比的平方）"
        ],
        "why": "周长比直接等于相似比，面积比要把相似比平方。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\dfrac{C_1}{C_2}=\\dfrac{3}{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "相似三角形周长的比等于相似比 $\\dfrac{3}{2}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "忘记把相似比平方。面积比等于相似比的平方，应为 $\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$，不是 $\\dfrac{3}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把对应边配错了。按顶点顺序，$OB$ 对应的边是 $OD$，和 $CD$ 对应的边是 $AB$，不是 $OB$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把对应边配错了。$OA$ 对应的边是 $OC$，不是 $OD$，所以 $\\dfrac{OA}{OD}$ 不一定等于 $\\dfrac{3}{2}$。"
      }
    ],
    "pitfalls": [
      "把相似三角形的面积比直接当成相似比，错选 B。",
      "不看相似记号里的字母顺序，凭视觉随便把两条边写进比例式，错选 C 或 D。"
    ],
    "summary": "遇相似三角形选性质：先按顶点顺序写出三组对应边，再牢记“周长比等于相似比，面积比等于相似比的平方”。"
  },
  "5": {
    "answer": "A",
    "knowledge": [
      {
        "name": "三边成比例的两个三角形相似",
        "content": "如果两个三角形的三条边按从小到大排列后，对应边的比都相等，那么这两个三角形相似。网格图中可以算出三角形各边长时，用这个方法最直接。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形两条直角边的平方和等于斜边的平方。在正方形网格中，斜线段的长都可以把它看成格点直角三角形的斜边来算。"
      }
    ],
    "keys": [
      {
        "q": "小正方形的边长均为 $1$",
        "m": "每个小方格的边长都是 $1$，可以用勾股定理算出每条斜边的准确长度。",
        "at": [
          [
            1,
            "$AC=\\sqrt{1^2+1^2}=\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 位于 $3\\times1$ 的网格中，$BC$ 占 $2$ 格，点 $A$ 在点 $C$ 右 $1$ 格、上 $1$ 格处",
        "src": "题图",
        "m": "由题图可读出 $\\triangle ABC$ 三边所在的直角三角形直角边长，从而求出三边长。",
        "at": [
          [
            1,
            "$BC=2$"
          ],
          [
            1,
            "$AB=\\sqrt{3^2+1^2}=\\sqrt{10}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "与 $\\triangle ABC$ 相似",
        "m": "把各选项阴影三角形的三边从小到大排好，看哪一个的三边与 $\\triangle ABC$ 的三边对应成比例。"
      }
    ],
    "idea": "先用勾股定理求出 $\\triangle ABC$ 的三条边并按从小到大排好，再算出四个选项阴影三角形的三边长，比较对应边的比是否相等。",
    "steps": [
      {
        "title": "求 $\\triangle ABC$ 的三边长并排序",
        "work": [
          "观察题图网格，直接数出水平边 $BC=2$",
          "边 $AC$ 是宽 $1$、高 $1$ 的小正方形的对角线，由勾股定理得 $AC=\\sqrt{1^2+1^2}=\\sqrt{2}$",
          "边 $AB$ 水平跨 $3$ 格、竖直跨 $1$ 格，由勾股定理得 $AB=\\sqrt{3^2+1^2}=\\sqrt{10}$",
          "将 $\\triangle ABC$ 的三边按从小到大排列：$\\sqrt{2}$，$2$，$\\sqrt{10}$",
          "把三个数都除以 $\\sqrt{2}$，得三边之比为 $1:\\sqrt{2}:\\sqrt{5}$"
        ],
        "why": "先化成最简连比 $1:\\sqrt{2}:\\sqrt{5}$，后面看选项时一眼就能比出来。"
      },
      {
        "title": "算选项 A 阴影三角形的三边长并比对",
        "work": [
          "选项 A 网格为 $2\\times1$，阴影三角形的水平底边长为 $1$",
          "右侧斜边水平跨 $1$ 格、竖直跨 $1$ 格，长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$",
          "左侧斜边水平跨 $2$ 格、竖直跨 $1$ 格，长为 $\\sqrt{2^2+1^2}=\\sqrt{5}$",
          "三边按从小到大排列为 $1$，$\\sqrt{2}$，$\\sqrt{5}$",
          "$\\because\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{\\sqrt{2}}{2}$",
          "$\\therefore$ 选项 A 中的阴影三角形与 $\\triangle ABC$ 相似（三边成比例的两个三角形相似）"
        ],
        "why": "网格图中的阴影三角形都能用勾股定理算出三边，三边对应成比例就能确认相似。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 选项 A 中的阴影三角形与 $\\triangle ABC$ 相似（三边成比例的两个三角形相似）"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "三边长为 $1$，$\\sqrt{2}$，$\\sqrt{5}$，与 $\\triangle ABC$ 的三边 $\\sqrt{2}$，$2$，$\\sqrt{10}$ 的比都是 $\\dfrac{\\sqrt{2}}{2}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "阴影三角形三边长为 $1$，$\\sqrt{1^2+2^2}=\\sqrt{5}$，$\\sqrt{2^2+2^2}=2\\sqrt{2}$。最短边比 $\\dfrac{1}{\\sqrt{2}}$ 不等于中间边比 $\\dfrac{\\sqrt{5}}{2}$，不成比例。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "阴影三角形三边长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$，$\\sqrt{2^2+1^2}=\\sqrt{5}$，$3$。最短边比 $\\dfrac{\\sqrt{2}}{\\sqrt{2}}=1$，而最长边比 $\\dfrac{3}{\\sqrt{10}}\\ne1$，不成比例。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "阴影三角形三边长为 $2$，$\\sqrt{1^2+2^2}=\\sqrt{5}$，$\\sqrt{3^2+2^2}=\\sqrt{13}$。最短边比 $\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$，而中间边比 $\\dfrac{\\sqrt{5}}{2}\\ne\\sqrt{2}$，不成比例。"
      }
    ],
    "check": "用“两边成比例且夹角相等”再验一遍：$\\triangle ABC$ 中 $\\angle ACB=90^\\circ+45^\\circ=135^\\circ$，夹边为 $\\sqrt{2}$ 和 $2$；选项 A 中钝角也是 $90^\\circ+45^\\circ=135^\\circ$，夹边为 $1$ 和 $\\sqrt{2}$，满足 $\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$，确实相似。",
    "pitfalls": [
      "不按“从小到大”排好三边就直接作比，容易把不对应的边拿去比。",
      "被网格图片拉伸后的外观误导，只凭眼睛猜而不用勾股定理算边长。"
    ],
    "summary": "网格中找相似三角形：用勾股定理算出各边长，按从小到大排序后比较三边的比是否相等。"
  },
  "6": {
    "answer": "B",
    "knowledge": [
      {
        "name": "由点的坐标求反比例函数的值",
        "content": "如果点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，直接把横坐标代入 $x$ 就能算出对应的纵坐标 $y$。给定具体数字横坐标、比较几个纵坐标大小时，直接代值最稳妥。"
      }
    ],
    "keys": [
      {
        "q": "点 $A(-1, y_1)$，$B(3, y_2)$，$C(5, y_3)$",
        "m": "三个点的横坐标都是具体数字 $-1$、$3$、$5$，直接代入解析式就能求出 $y_1$、$y_2$、$y_3$。",
        "at": [
          [
            1,
            "当 $x=-1$ 时，$y_1=\\dfrac{6}{-1}=-6$"
          ],
          [
            1,
            "当 $x=3$ 时，$y_2=\\dfrac{6}{3}=2$"
          ],
          [
            1,
            "当 $x=5$ 时，$y_3=\\dfrac{6}{5}=1.2$"
          ]
        ]
      },
      {
        "q": "$y=\\frac{6}{x}$",
        "m": "把三个横坐标依次代进 $y=\\dfrac{6}{x}$ 算出纵坐标。",
        "at": [
          [
            1,
            "把三点横坐标分别代入 $y=\\dfrac{6}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$y_1$，$y_2$，$y_3$ 的大小关系",
        "m": "把算出来的三个数按从小到大排好。"
      }
    ],
    "idea": "把三个点的横坐标直接代入 $y=\\dfrac{6}{x}$ 算出 $y_1$、$y_2$、$y_3$，再比较大小。",
    "steps": [
      {
        "title": "代入横坐标求出 $y_1$，$y_2$，$y_3$",
        "work": [
          "把三点横坐标分别代入 $y=\\dfrac{6}{x}$",
          "当 $x=-1$ 时，$y_1=\\dfrac{6}{-1}=-6$",
          "当 $x=3$ 时，$y_2=\\dfrac{6}{3}=2$",
          "当 $x=5$ 时，$y_3=\\dfrac{6}{5}=1.2$"
        ],
        "why": "三个横坐标和系数 $6$ 都是已知数，直接算出来不会受“跨象限”陷阱影响。"
      },
      {
        "title": "按从小到大排列",
        "work": [
          "$\\because -6 < 1.2 < 2$",
          "$\\therefore y_1 < y_3 < y_2$"
        ],
        "why": "负数一定小于正数，正数再按数值大小比较。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore y_1 < y_3 < y_2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把“在每个象限内 $y$ 随 $x$ 增大而减小”误用成了“整个图象上都是 $x$ 越大 $y$ 越小”，看到 $-1<3<5$ 就直接写成 $y_1>y_2>y_3$，忽略了点 $A$ 在第三象限（$y_1<0$）。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$y_1=-6$，$y_3=1.2$，$y_2=2$，满足 $y_1<y_3<y_2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "以为横坐标越大纵坐标就越大，把第一象限内“$y$ 随 $x$ 增大而减小”弄反，把 $y_2=2$ 和 $y_3=1.2$ 的顺序写反了。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把负数 $y_1=-6$ 排在了正数 $y_3=1.2$ 的右边，负数应小于一切正数。"
      }
    ],
    "pitfalls": [
      "看到 $k=6>0$ 就直接由 $-1<3<5$ 推出 $y_1>y_2>y_3$（错选 A）。反比例函数的增减性只能在“同一象限内”使用，跨象限要分正负讨论，有具体数时直接代入计算最安全。"
    ],
    "summary": "比较反比例函数上点的纵坐标大小：有具体数直接代入算；若用增减性，必须先按象限分正负，不能跨象限直接比。"
  },
  "7": {
    "answer": "A",
    "knowledge": [
      {
        "name": "反比例函数图象的位置与 $k$ 的符号",
        "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$），当 $k>0$ 时，双曲线位于第一、三象限；当 $k<0$ 时，双曲线位于第二、四象限。"
      },
      {
        "name": "一次函数 $y=kx+b$ 图象与系数符号的关系",
        "content": "对于直线 $y=kx+b$（$k\\ne0$），$k>0$ 时直线从左往右上升，$k<0$ 时从左往右下降；$b>0$ 时直线与 $y$ 轴交在正半轴，$b<0$ 时交在负半轴，$b=0$ 时过原点。判断两个含同一字母 $k$ 的函数图象是否匹配时用。"
      }
    ],
    "keys": [
      {
        "q": "$y=\\frac{k}{x}\\ (k\\ne 0)$",
        "m": "$k>0$ 时双曲线在第一、三象限，$k<0$ 时在第二、四象限；且 $k\\ne0$ 说明一次函数的常数项 $-k\\ne0$，直线一定不经过原点。",
        "at": [
          [
            1,
            "当 $k>0$ 时：双曲线 $y=\\dfrac{k}{x}$ 在第一、三象限"
          ],
          [
            1,
            "当 $k<0$ 时：双曲线 $y=\\dfrac{k}{x}$ 在第二、四象限"
          ]
        ]
      },
      {
        "q": "$y=kx-k$",
        "m": "一次项系数是 $k$，常数项是 $-k$，两者符号正好相反，且都不为 $0$。",
        "at": [
          [
            1,
            "直线 $y=kx-k$ 中 $k>0$、$-k<0$"
          ],
          [
            1,
            "直线 $y=kx-k$ 中 $k<0$、$-k>0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "在同一坐标系中的图象可能是",
        "m": "分 $k>0$ 和 $k<0$ 两种情况画出大致位置，看哪一幅图两个函数的 $k$ 符号一致。"
      }
    ],
    "idea": "分 $k>0$ 和 $k<0$ 两种情况，分别确定双曲线所在象限和直线经过的象限，再与四个选项逐一核对。",
    "steps": [
      {
        "title": "分 $k>0$ 和 $k<0$ 两种情况分析图象",
        "work": [
          "当 $k>0$ 时：双曲线 $y=\\dfrac{k}{x}$ 在第一、三象限；直线 $y=kx-k$ 中 $k>0$、$-k<0$，直线从左往右上升，与 $y$ 轴交在负半轴，经过第一、三、四象限",
          "当 $k<0$ 时：双曲线 $y=\\dfrac{k}{x}$ 在第二、四象限；直线 $y=kx-k$ 中 $k<0$、$-k>0$，直线从左往右下降，与 $y$ 轴交在正半轴，经过第一、二、四象限"
        ],
        "why": "$k$ 可以是正数也可以是负数，把两种情况都写出来，再拿去对照四个选项，就不会漏判。"
      },
      {
        "title": "对照四个选项选出符合的图象",
        "work": [
          "选项 A 中，双曲线在第一、三象限，直线从左往右上升且与 $y$ 轴交在负半轴（经过第一、三、四象限），与 $k>0$ 时的情况完全一致",
          "$\\therefore$ 选 A"
        ],
        "why": "只有选项 A 中双曲线和直线对应的 $k$ 符号没有矛盾。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 选 A"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "双曲线在第一、三象限说明 $k>0$，直线上升且与 $y$ 轴交在负半轴也说明 $k>0$、$-k<0$，两个函数的 $k$ 符号一致。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "双曲线在第二、四象限要求 $k<0$，此时 $-k>0$，直线应与 $y$ 轴交在正半轴；而图 B 中直线与 $y$ 轴交在负半轴（要求 $-k<0$ 即 $k>0$），前后矛盾。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "双曲线在第二、四象限要求 $k<0$，而图 C 中直线从左往右上升（要求 $k>0$），前后矛盾。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "图 D 中直线经过原点 $(0,0)$，说明常数项 $-k=0$ 即 $k=0$；但题目给出 $k\\ne0$，直线 $y=kx-k$ 不可能经过原点。"
      }
    ],
    "check": "用直线与 $x$ 轴的交点再验一遍：令 $y=kx-k=0$，得 $k(x-1)=0$，因为 $k\\ne0$，所以 $x=1$，直线一定经过点 $(1,0)$（在 $x$ 轴正半轴上）。四个选项里，图 B 交在 $x$ 轴负半轴、图 D 过原点，立刻排除 B、D；图 C 虽过 $x$ 轴正半轴但直线上升（$k>0$）与双曲线在第二、四象限（$k<0$）矛盾，只剩 A 正确。",
    "pitfalls": [
      "把 $y=kx-k$ 里的常数项看成 $+k$ 而不是 $-k$，会以为 $k<0$ 时直线交 $y$ 轴负半轴，错选 B。"
    ],
    "summary": "判断共用参数 $k$ 的两个函数图象：分 $k>0$ 和 $k<0$ 讨论，检查双曲线象限、直线升降方向、与 $y$ 轴交点位置三处是否全部一致。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一线三垂直全等模型",
        "content": "过正方形或等腰直角三角形的直角顶点有一条直线，从另外两个顶点向这条直线作垂线，得到的两个直角三角形全等（AAS）。已知正方形顶点到平行线的距离、求正方形边长或面积时用。"
      },
      {
        "name": "勾股定理与正方形面积",
        "content": "直角三角形中，斜边的平方等于两条直角边的平方和。正方形的面积等于边长的平方，因此求出边长的平方 $AB^2$ 就直接得到面积，不必开平方。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "$AB=DA$ 且 $\\angle BAD=90^\\circ$，这是证明两个直角三角形全等的关键条件。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ]
        ]
      },
      {
        "q": "四条平行线 $l_1$、$l_2$、$l_3$、$l_4$",
        "m": "平行线间的距离处处相等，过点 $B$、$D$ 向 $l_1$ 作垂线，垂线段长就是对应的平行线间距。",
        "at": [
          [
            1,
            "过点 $B$ 作 $BE\\perp l_1$ 于点 $E$，过点 $D$ 作 $DF\\perp l_1$ 于点 $F$（图中红色虚线）"
          ]
        ]
      },
      {
        "q": "$h_1=5$，$h_2=2$",
        "m": "点 $B$ 在 $l_2$ 上，到 $l_1$ 的距离是 $h_1=5$；点 $D$ 在 $l_3$ 上，到 $l_1$ 的距离是 $h_1+h_2=7$。",
        "at": [
          [
            1,
            "$\\therefore BE=h_1=5$，$DF=h_1+h_2=5+2=7$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正方形 $ABCD$ 的面积 $S$",
        "m": "面积 $S=AB^2$，在直角三角形 $AEB$ 中求出 $AE$ 和 $BE$ 的平方和即可。"
      }
    ],
    "idea": "过点 $B$ 和点 $D$ 分别向直线 $l_1$ 作垂线，构造“一线三垂直”证明 $\\triangle AEB\\cong\\triangle DFA$，把 $DF$ 转化成 $AE$，再用勾股定理求 $AB^2$。",
    "steps": [
      {
        "title": "作垂线，写出垂线段的长度",
        "work": [
          "过点 $B$ 作 $BE\\perp l_1$ 于点 $E$，过点 $D$ 作 $DF\\perp l_1$ 于点 $F$（图中红色虚线）",
          "$\\because$ 点 $A$ 在 $l_1$ 上，点 $B$ 在 $l_2$ 上，点 $D$ 在 $l_3$ 上，$l_1\\parallel l_2\\parallel l_3$",
          "$\\therefore BE=h_1=5$，$DF=h_1+h_2=5+2=7$（两条平行线间的距离处处相等）",
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AB=DA$，$\\angle BAD=90^\\circ$（正方形的四条边相等，四个角都是直角）"
        ],
        "why": "题目只给了平行线之间的竖直距离，向 $l_1$ 作垂线就能把 $h_1$ 和 $h_1+h_2$ 变成直角三角形的两条边。"
      },
      {
        "title": "证明 $\\triangle AEB\\cong\\triangle DFA$，求出 $AE$",
        "work": [
          "$\\because BE\\perp l_1$，$DF\\perp l_1$",
          "$\\therefore\\angle AEB=\\angle DFA=90^\\circ$（垂直的定义）",
          "$\\because$ 点 $E$、$A$、$F$ 在直线 $l_1$ 上，$\\angle BAD=90^\\circ$",
          "$\\therefore\\angle BAE+\\angle DAF=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "$\\because\\angle AEB=90^\\circ$",
          "$\\therefore\\angle BAE+\\angle ABE=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle ABE=\\angle DAF$（同角的余角相等，图中蓝色角）",
          "在 $\\triangle AEB$（图中橙色区域）和 $\\triangle DFA$（图中紫色区域）中，$\\angle AEB=\\angle DFA=90^\\circ$，$\\angle ABE=\\angle DAF$，$AB=DA$",
          "$\\therefore\\triangle AEB\\cong\\triangle DFA$（AAS）",
          "$\\therefore AE=DF=7$（全等三角形的对应边相等）"
        ],
        "why": "$\\triangle AEB$ 中只知道 $BE=5$，通过全等把另一侧的 $DF=7$ 转化到 $AE$ 上，直角三角形 $AEB$ 的两条直角边就全知道了。"
      },
      {
        "title": "用勾股定理求正方形面积",
        "work": [
          "在 $\\text{Rt}\\triangle AEB$ 中，$AE=7$，$BE=5$",
          "$\\therefore AB^2=AE^2+BE^2=7^2+5^2=49+25=74$（勾股定理）",
          "$\\therefore S=AB^2=74$（正方形的面积等于边长的平方）"
        ],
        "why": "正方形面积就是 $AB^2$，算出 $AB^2=74$ 就直接得到答案。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore S=AB^2=74$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把点 $D$ 到 $l_1$ 的距离 $DF$ 错算成 $h_1-h_2=5-2=3$，再算 $5^2+3^2=25+9=34$。从 $l_1$ 到 $l_3$ 要跨过 $h_1$ 和 $h_2$ 两段，应是相加得 $7$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "两条直角边分别是 $5$ 和 $7$，平方和是 $25+49=74$；只有把 $DF$ 误当成 $8$ 才会算出 $5^2+8^2=89$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "两条直角边为 $BE=5$ 和 $AE=7$，正方形面积 $S=AB^2=5^2+7^2=74$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$109$ 不是 $5^2+7^2$ 的值（例如把两条直角边误算成 $3$ 和 $10$ 才会得到 $3^2+10^2=109$）。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 326.48\"><polygon points=\"222.41,52.54 88.8,52.54 88.8,147.97\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"317.84,186.14 317.84,52.54 222.41,52.54\" fill=\"#7c3aed\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"41.09\" y1=\"52.54\" x2=\"375.1\" y2=\"52.54\" stroke=\"#1f2937\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.09\" y1=\"147.97\" x2=\"375.1\" y2=\"147.97\" stroke=\"#1f2937\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.09\" y1=\"186.14\" x2=\"375.1\" y2=\"186.14\" stroke=\"#1f2937\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.09\" y1=\"281.57\" x2=\"375.1\" y2=\"281.57\" stroke=\"#1f2937\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"222.41,52.54 88.8,147.97 184.23,281.57 317.84,186.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.8\" y1=\"147.97\" x2=\"88.8\" y2=\"52.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.84\" y1=\"186.14\" x2=\"317.84\" y2=\"52.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"23.91\" y=\"57.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"23.91\" y=\"152.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"23.91\" y=\"191.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l<tspan font-size=\"11\" dy=\"4\">3</tspan></text><text x=\"23.91\" y=\"286.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">l<tspan font-size=\"11\" dy=\"4\">4</tspan></text><polyline points=\"97.8,52.54 97.8,61.54 88.8,61.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"308.84,52.54 308.84,61.54 317.84,61.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"215.08,57.77 220.31,65.09 227.64,59.86\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M88.8,130.97 A17,17 0 0,1 102.64,138.09\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M239.41,52.54 A17,17 0 0,1 232.29,66.37\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"74.8\" y=\"105.3\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">5</text><text x=\"325.8\" y=\"124.3\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">7</text><circle cx=\"222.41\" cy=\"52.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"218.41\" y=\"44.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"88.8\" cy=\"147.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"71.8\" y=\"161.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"184.23\" cy=\"281.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.23\" y=\"298.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"317.84\" cy=\"186.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"325.84\" y=\"200.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"88.8\" cy=\"52.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"84.8\" y=\"44.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"317.84\" cy=\"52.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"313.84\" y=\"44.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text></svg>",
        "caption": "过点 $B$、$D$ 向 $l_1$ 作垂线，构造全等的 $\\triangle AEB$ 与 $\\triangle DFA$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "新添垂线 $BE\\perp l_1$、$DF\\perp l_1$，长分别为 $5$ 和 $7$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "相等的锐角 $\\angle ABE=\\angle DAF$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "直角三角形 $\\triangle AEB$"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "直角三角形 $\\triangle DFA$，与 $\\triangle AEB$ 全等"
          }
        ]
      }
    ],
    "pitfalls": [
      "把点 $D$ 到 $l_1$ 的距离错写成 $h_2=2$ 或 $h_1-h_2=3$，错算出 $5^2+2^2=29$ 或 $5^2+3^2=34$。",
      "全等判定写成 ASA 而不是 AAS：这里的相等边 $AB=DA$ 是斜边，不在两角 $\\angle AEB$ 与 $\\angle ABE$ 之间，所以是 AAS。"
    ],
    "summary": "正方形顶点落在平行线上求面积：过直角顶点外的两个顶点向同一条平行线作垂线，构造“一线三垂直”全等，再用勾股定理求边长的平方。"
  },
  "9": {
    "answer": "A",
    "knowledge": [
      {
        "name": "反比例函数中 $k$ 的几何意义",
        "content": "双曲线 $y=\\dfrac{k}{x}$（$k>0$）上任意一点的横、纵坐标之积都等于 $k$。当矩形的边在坐标轴上时，用矩形顶点坐标可以表示出交点坐标和各线段长度。"
      },
      {
        "name": "相似三角形的判定与面积比性质",
        "content": "两边成比例且夹角相等的两个三角形相似；两角分别相等的两个三角形相似；相似三角形面积的比等于相似比的平方。本题既用 SAS 证 $PE\\parallel AC$，又用面积比求线段比。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $OABC$ 的两边落在坐标轴上",
        "m": "可设 $B(a,b)$（$a>0$，$b>0$），则 $OA=BC=b$，$OC=AB=a$，$OA\\parallel BC$，$AB\\parallel OC$。",
        "at": [
          [
            1,
            "设 $B(a,b)$（$a>0$，$b>0$）"
          ]
        ]
      },
      {
        "q": "交 $AB$ 于点 $P$，交 $BC$ 于点 $E$",
        "m": "点 $P$ 纵坐标是 $b$，横坐标是 $\\dfrac{k}{b}$；点 $E$ 横坐标是 $a$，纵坐标是 $\\dfrac{k}{a}$。",
        "at": [
          [
            1,
            "$\\therefore P\\left(\\dfrac{k}{b},\\ b\\right)$，$E\\left(a,\\ \\dfrac{k}{a}\\right)$"
          ]
        ]
      },
      {
        "q": "若 $\\frac{AP}{BP}=\\frac{1}{3}$",
        "m": "说明 $AP$ 占 $AB$ 的 $\\dfrac{1}{4}$，可推出 $\\dfrac{DA}{AO}=\\dfrac{1}{4}$，注意分母是 $AO$ 而不是 $DO$。",
        "at": [
          [
            3,
            "$\\because\\dfrac{AP}{BP}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "q": "若 $S_{\\triangle CEF}=1$，$S_{\\triangle PBE}=4$",
        "m": "两直角三角形相似，面积比 $1:4$ 开平方得到对应边比 $1:2$，由此把 $k$ 用三角形面积表示出来。",
        "at": [
          [
            4,
            "$\\because S_{\\triangle CEF}=1$，$S_{\\triangle PBE}=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "其中正确的是",
        "m": "先证核心结论 $PE\\parallel AC$，再逐一验证①②③④四条。"
      }
    ],
    "idea": "先设 $B(a,b)$ 算出 $P$、$E$ 坐标，用相似证出核心关系 $PE\\parallel AC$；接着立刻得出两个平行四边形判断①②，再由比例和相似面积比分别检验③④。",
    "steps": [
      {
        "title": "设点 $B$ 坐标，证明 $PE\\parallel AC$",
        "work": [
          "设 $B(a,b)$（$a>0$，$b>0$），则 $A(0,b)$，$C(a,0)$，$OA=BC=b$，$OC=AB=a$",
          "$\\because$ 点 $P$ 在 $AB$ 上且在 $y=\\dfrac{k}{x}$ 上，点 $E$ 在 $BC$ 上且在 $y=\\dfrac{k}{x}$ 上",
          "$\\therefore P\\left(\\dfrac{k}{b},\\ b\\right)$，$E\\left(a,\\ \\dfrac{k}{a}\\right)$（把 $y=b$ 和 $x=a$ 分别代入 $y=\\dfrac{k}{x}$）",
          "$\\therefore AP=\\dfrac{k}{b}$，$CE=\\dfrac{k}{a}$",
          "$\\therefore BP=AB-AP=a-\\dfrac{k}{b}=\\dfrac{ab-k}{b}$，$BE=BC-CE=b-\\dfrac{k}{a}=\\dfrac{ab-k}{a}$",
          "$\\therefore\\dfrac{BP}{BA}=\\dfrac{\\frac{ab-k}{b}}{a}=\\dfrac{ab-k}{ab}$，$\\dfrac{BE}{BC}=\\dfrac{\\frac{ab-k}{a}}{b}=\\dfrac{ab-k}{ab}$",
          "$\\therefore\\dfrac{BP}{BA}=\\dfrac{BE}{BC}$",
          "$\\because\\angle PBE=\\angle ABC$（公共角）",
          "$\\therefore\\triangle PBE\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\angle BPE=\\angle BAC$（相似三角形的对应角相等，图中红色角）",
          "$\\therefore PE\\parallel AC$（同位角相等，两直线平行）"
        ],
        "why": "$PE\\parallel AC$ 是这道题的总钥匙，有了这条平行关系，①②③④ 都能顺理成章推出来。"
      },
      {
        "title": "判断结论②和结论①",
        "work": [
          "$\\because PE\\parallel AC$，点 $D$、$F$ 在直线 $PE$ 上",
          "$\\therefore DE\\parallel AC$，$PF\\parallel AC$",
          "$\\because$ 四边形 $OABC$ 是矩形，$D$ 在 $OA$ 延长线上，$F$ 在 $OC$ 延长线上",
          "$\\therefore AD\\parallel CE$，$AP\\parallel CF$（矩形的对边平行）",
          "$\\therefore$ 四边形 $ADEC$ 是平行四边形（两组对边分别平行的四边形是平行四边形），结论②正确",
          "$\\therefore$ 四边形 $ACFP$ 是平行四边形（图中橙色区域，两组对边分别平行）",
          "$\\therefore S_{\\text{四边形}ACFP}=AP\\cdot OA=\\dfrac{k}{b}\\cdot b=k$（平行四边形的面积等于底乘高，$OA\\perp OC$ 即高为 $OA$），结论①正确"
        ],
        "why": "利用 $PE\\parallel AC$ 搭配矩形的两组平行边，同时得到两个平行四边形。"
      },
      {
        "title": "判断结论③",
        "work": [
          "$\\because$ 四边形 $ADEC$ 是平行四边形",
          "$\\therefore DA=CE=\\dfrac{k}{a}$（平行四边形的对边相等，图中红色短刻度标出相等）",
          "$\\because\\dfrac{AP}{BP}=\\dfrac{1}{3}$",
          "$\\therefore\\dfrac{AP}{AB}=\\dfrac{AP}{AP+BP}=\\dfrac{1}{1+3}=\\dfrac{1}{4}$",
          "又 $\\dfrac{AP}{AB}=\\dfrac{k/b}{a}=\\dfrac{k}{ab}$，$\\dfrac{DA}{AO}=\\dfrac{k/a}{b}=\\dfrac{k}{ab}$",
          "$\\therefore\\dfrac{DA}{AO}=\\dfrac{AP}{AB}=\\dfrac{1}{4}$",
          "设 $DA=t$（$t>0$），则 $AO=4t$，$DO=DA+AO=t+4t=5t$",
          "$\\therefore\\dfrac{DA}{DO}=\\dfrac{t}{5t}=\\dfrac{1}{5}\\ne\\dfrac{1}{4}$，结论③错误"
        ],
        "why": "点 $D$ 在 $OA$ 的延长线上，$DO$ 是 $DA$ 和 $AO$ 的和，不是 $AO$，算比值时分母容易看错。"
      },
      {
        "title": "判断结论④",
        "work": [
          "$\\because$ 四边形 $OABC$ 是矩形，$F$ 在 $OC$ 延长线上",
          "$\\therefore\\angle ECF=\\angle EBP=90^\\circ$",
          "$\\because\\angle CEF=\\angle BEP$（对顶角相等）",
          "$\\therefore\\triangle CEF\\sim\\triangle BEP$（两角分别相等的两个三角形相似，图中绿色与蓝色三角形）",
          "$\\because S_{\\triangle CEF}=1$，$S_{\\triangle PBE}=4$",
          "$\\therefore\\left(\\dfrac{CE}{BE}\\right)^2=\\dfrac{S_{\\triangle CEF}}{S_{\\triangle BEP}}=\\dfrac{1}{4}$（相似三角形面积的比等于相似比的平方）",
          "$\\therefore\\dfrac{CE}{BE}=\\dfrac{1}{2}$，$\\dfrac{CF}{BP}=\\dfrac{1}{2}$（长度均大于 $0$）",
          "$\\because$ 四边形 $ACFP$ 是平行四边形",
          "$\\therefore AP=CF$（平行四边形的对边相等），即 $BP=2CF=2AP$，$BE=2CE$",
          "$\\because S_{\\triangle PBE}=\\dfrac{1}{2}\\cdot BP\\cdot BE=4$",
          "$\\therefore BP\\cdot BE=8$（两边都乘 $2$）",
          "把 $BP=2AP$、$BE=2CE$ 代入，得 $(2AP)\\cdot(2CE)=8$",
          "$4\\cdot AP\\cdot CE=8$",
          "$AP\\cdot CE=2$（两边都除以 $4$）",
          "$\\because BC=CE+BE=CE+2CE=3CE$，$OA=BC=3CE$",
          "$\\therefore k=AP\\cdot OA=AP\\cdot(3CE)=3(AP\\cdot CE)=3\\times2=6$，结论④正确",
          "因此，正确的结论是①②④"
        ],
        "why": "通过 $\\triangle CEF\\sim\\triangle BEP$ 算出 $BP=2AP$ 和 $BE=2CE$ 后，直接用 $AP\\cdot CE$ 就能算出 $k=AP\\cdot BC$，不需要解复杂的方程。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "因此，正确的结论是①②④"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "①②④ 均成立，③ 中 $\\dfrac{DA}{DO}=\\dfrac{1}{5}\\ne\\dfrac{1}{4}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "漏选了正确的结论④。利用 $\\triangle CEF\\sim\\triangle BEP$ 面积比为 $1:4$，可推出 $k=6$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏选了正确的结论①。平行四边形 $ACFP$ 的底是 $AP=\\dfrac{k}{b}$、高是 $OA=b$，面积正好等于 $k$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "漏选了②④，还错选了③。把 $\\dfrac{DA}{AO}=\\dfrac{1}{4}$ 错看成了 $\\dfrac{DA}{DO}=\\dfrac{1}{4}$，会误以为③对。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 306.83\"><polygon points=\"54.85,109.61 273.88,255.63 346.89,255.63 127.86,109.61\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"127.86,109.61 273.88,109.61 273.88,206.96\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"273.88,255.63 273.88,206.96 346.89,255.63\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"22\" y1=\"255.63\" x2=\"398\" y2=\"255.63\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"54.85\" y1=\"284.83\" x2=\"54.85\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,255.63 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M54.85,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"54.85\" y1=\"109.61\" x2=\"273.88\" y2=\"109.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"273.88\" y1=\"109.61\" x2=\"273.88\" y2=\"255.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.85\" y1=\"109.61\" x2=\"273.88\" y2=\"255.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.85\" y1=\"60.94\" x2=\"346.89\" y2=\"255.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"103.04,34.39 104.75,41.96 106.45,49.02 108.16,55.64 109.87,61.84 111.57,67.67 113.28,73.16 114.99,78.34 116.69,83.24 118.4,87.86 120.11,92.25 121.81,96.42 123.52,100.37 125.23,104.14 126.93,107.73 128.64,111.15 130.35,114.41 132.05,117.53 133.76,120.52 135.47,123.38 137.17,126.12 138.88,128.75 140.59,131.28 142.29,133.71 144,136.04 145.71,138.29 147.41,140.45 149.12,142.54 150.83,144.55 152.53,146.49 154.24,148.36 155.95,150.17 157.65,151.92 159.36,153.62 161.07,155.26 162.77,156.84 164.48,158.38 166.19,159.87 167.89,161.32 169.6,162.72 171.3,164.08 173.01,165.41 174.72,166.69 176.42,167.94 178.13,169.15 179.84,170.33 181.54,171.48 183.25,172.6 184.96,173.69 186.66,174.75 188.37,175.78 190.08,176.79 191.78,177.77 193.49,178.73 195.2,179.67 196.9,180.58 198.61,181.47 200.32,182.34 202.02,183.19 203.73,184.02 205.44,184.83 207.14,185.63 208.85,186.4 210.56,187.16 212.26,187.9 213.97,188.63 215.68,189.34 217.38,190.04 219.09,190.72 220.8,191.39 222.5,192.04 224.21,192.68 225.92,193.31 227.62,193.93 229.33,194.53 231.04,195.12 232.74,195.7 234.45,196.27 236.16,196.83 237.86,197.38 239.57,197.92 241.28,198.44 242.98,198.96 244.69,199.47 246.4,199.97 248.1,200.46 249.81,200.95 251.52,201.42 253.22,201.89 254.93,202.35 256.63,202.8 258.34,203.24 260.05,203.68 261.75,204.1 263.46,204.53 265.17,204.94 266.87,205.35 268.58,205.75 270.29,206.15 271.99,206.53 273.7,206.92 275.41,207.29 277.11,207.67 278.82,208.03 280.53,208.39 282.23,208.75 283.94,209.09 285.65,209.44 287.35,209.78 289.06,210.11 290.77,210.44 292.47,210.77 294.18,211.09 295.89,211.4 297.59,211.71 299.3,212.02 301.01,212.32 302.71,212.62 304.42,212.91 306.13,213.2 307.83,213.49 309.54,213.77 311.25,214.05 312.95,214.33 314.66,214.6 316.37,214.86 318.07,215.13 319.78,215.39 321.49,215.65 323.19,215.9 324.9,216.15 326.61,216.4 328.31,216.65 330.02,216.89 331.73,217.13 333.43,217.36 335.14,217.6 336.85,217.83 338.55,218.05 340.26,218.28 341.97,218.5 343.67,218.72 345.38,218.94 347.08,219.15 348.79,219.36 350.5,219.57 352.2,219.78 353.91,219.98 355.62,220.19 357.32,220.39 359.03,220.58 360.74,220.78 362.44,220.97 364.15,221.16 365.86,221.35 367.56,221.54 369.27,221.72 370.98,221.91 372.68,222.09 374.39,222.27 376.1,222.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"273.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"62.85\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"40.85\" y=\"271.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><path d=\"M143.86,109.61 A16,16 0 0,1 141.18,118.49\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M70.85,109.61 A16,16 0 0,1 68.17,118.49\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"49.85\" y1=\"85.28\" x2=\"59.85\" y2=\"85.28\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"268.88\" y1=\"231.29\" x2=\"278.88\" y2=\"231.29\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"265.88,109.61 265.88,117.61 273.88,117.61\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"273.88,247.63 281.88,247.63 281.88,255.63\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"54.85\" cy=\"109.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.85\" y=\"114.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"273.88\" cy=\"109.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"279.88\" y=\"103.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"273.88\" cy=\"255.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"269.88\" y=\"272.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"54.85\" cy=\"60.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.85\" y=\"65.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"127.86\" cy=\"109.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"131.86\" y=\"101.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"273.88\" cy=\"206.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"281.88\" y=\"202.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"346.89\" cy=\"255.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.89\" y=\"272.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "由 $\\triangle PBE\\sim\\triangle ABC$ 得 $PE\\parallel AC$，进而推出平行四边形 $ACFP$、$ADEC$ 与相似三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "同位角 $\\angle BPE=\\angle BAC$ 相等（得 $PE\\parallel AC$）及等长边 $DA=CE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "平行四边形 $ACFP$，面积为 $AP\\cdot OA=k$（结论①）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "直角三角形 $\\triangle PBE$（结论④）"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "直角三角形 $\\triangle CEF$，与 $\\triangle BEP$ 相似（结论④）"
          }
        ]
      }
    ],
    "pitfalls": [
      "判断结论③时，算出 $\\dfrac{DA}{AO}=\\dfrac{1}{4}$ 就以为结论③正确，忘了分母要求的是 $DO=DA+AO$。",
      "证明结论④写相似顺序时把 $\\triangle CEF\\sim\\triangle BEP$ 写成 $\\triangle CEF\\sim\\triangle PBE$，容易把对应边弄混（直角顶点 $C$ 对应直角顶点 $B$）。"
    ],
    "summary": "矩形与反比例函数交于两边 $P$、$E$ 时，必有 $PE\\parallel AC$，由此能同时得到两个平行四边形以及底边相等的关系。"
  },
  "10": {
    "answer": "D",
    "knowledge": [
      {
        "name": "勾股定理的逆定理",
        "content": "如果三角形两条较短边的平方和等于最长边的平方，那么这个三角形是直角三角形，最长边所对的角是 $90^\\circ$。题目只给三边长、没给角度时，先检查三边平方和。"
      },
      {
        "name": "用相似转化带系数的线段和",
        "content": "要求 $2BE+CF$ 这类带倍数的动点线段和的最小值时，可以构造一个与含 $BE$ 的三角形相似、相似比为 $2$ 的新三角形，把 $2BE$ 转化成从点 $F$ 出发的一条线段 $FG$，再用“两点之间线段最短”求最小值。"
      }
    ],
    "keys": [
      {
        "q": "$BC=1$，$AC=\\sqrt{3}$，$AB=2$",
        "m": "先算平方和：$1^2+(\\sqrt{3})^2=4=2^2$，说明 $\\angle ACB=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because BC=1$，$AC=\\sqrt{3}$，$AB=2$"
          ]
        ]
      },
      {
        "q": "$BF=2AE$",
        "m": "$BF$ 与 $AE$ 的比是 $2:1$，正好和要求最小值的 $2BE$ 中的倍数 $2$ 相同，提示我们把 $\\triangle ABE$ 放大 $2$ 倍。",
        "at": [
          [
            2,
            "$\\because BF=2AE$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$2BE+CF$ 的最小值",
        "m": "把 $2BE$ 变成与 $CF$ 首尾相连的线段 $FG$，当 $C$、$F$、$G$ 三点共线时和最小。"
      }
    ],
    "idea": "先用勾股定理的逆定理推出 $\\angle ACB=90^\\circ$，再过点 $B$ 作 $BG\\parallel AC$ 且取 $BG=4$，证明 $\\triangle ABE\\sim\\triangle BGF$ 把 $2BE$ 转化为 $FG$，最后用 $CF+FG\\ge CG$ 算出最小值。",
    "steps": [
      {
        "title": "先判断 $\\triangle ABC$ 是直角三角形",
        "work": [
          "$\\because BC=1$，$AC=\\sqrt{3}$，$AB=2$",
          "$\\therefore BC^2+AC^2=1^2+(\\sqrt{3})^2=1+3=4$",
          "又 $AB^2=2^2=4$",
          "$\\therefore BC^2+AC^2=AB^2$",
          "$\\therefore\\angle ACB=90^\\circ$（勾股定理的逆定理）"
        ],
        "why": "看到三边长是 $1$、$\\sqrt{3}$、$2$，先用勾股定理的逆定理把直角找出来。"
      },
      {
        "title": "构造相似三角形，把 $2BE$ 转化成 $FG$",
        "work": [
          "过点 $B$ 在线段 $AB$ 的另一侧（与点 $C$ 相对的一侧）作线段 $BG\\parallel AC$，使 $BG=2AB=4$（图中红色虚线），连接 $FG$（图中绿色虚线）",
          "$\\because BG\\parallel AC$",
          "$\\therefore\\angle GBF=\\angle BAE$（两直线平行，内错角相等，图中蓝色角）",
          "$\\because BF=2AE$，$BG=2AB$",
          "$\\therefore\\dfrac{AE}{BF}=\\dfrac{1}{2}$，$\\dfrac{AB}{BG}=\\dfrac{2}{4}=\\dfrac{1}{2}$",
          "$\\therefore\\dfrac{AE}{BF}=\\dfrac{AB}{BG}$",
          "$\\therefore\\triangle ABE\\sim\\triangle BGF$（两边成比例且夹角相等的两个三角形相似，图中橙色与紫色三角形）",
          "$\\therefore\\dfrac{BE}{GF}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
          "$\\therefore FG=2BE$（两边都乘 $2FG$ 并化简）"
        ],
        "why": "因为 $BF=2AE$ 且要转化 $2BE$，把 $\\triangle ABE$ 按 $1:2$ 放大的对应边放在 $BF$ 上，需要取 $BG=2AB=4$ 且夹角 $\\angle GBF=\\angle BAE$，作 $BG\\parallel AC$ 恰好同时得到相等的内错角和后面的直角。"
      },
      {
        "title": "用“两点之间线段最短”求最小值",
        "work": [
          "$\\because BG\\parallel AC$，$\\angle ACB=90^\\circ$",
          "$\\therefore\\angle CBG=180^\\circ-\\angle ACB=90^\\circ$（两直线平行，同旁内角互补）",
          "在 $\\text{Rt}\\triangle CBG$ 中，$BC=1$，$BG=4$",
          "$\\therefore CG=\\sqrt{BC^2+BG^2}=\\sqrt{1^2+4^2}=\\sqrt{1+16}=\\sqrt{17}$（勾股定理）",
          "$\\therefore 2BE+CF=FG+CF\\ge CG=\\sqrt{17}$（两点之间线段最短）",
          "当点 $C$、$F$、$G$ 三点共线（即点 $F$ 是线段 $CG$ 与线段 $AB$ 的交点，且点 $E$ 满足 $AE=\\dfrac{1}{2}BF$）时取等号",
          "$\\therefore 2BE+CF$ 的最小值为 $\\sqrt{17}$"
        ],
        "why": "点 $C$ 和点 $G$ 都是定点且分别在 $AB$ 的两侧，线段 $CG$ 必定与线段 $AB$ 相交于某一点 $F$，此时对应的 $AE=\\dfrac{1}{2}BF<\\dfrac{1}{2}AB=1<\\sqrt{3}=AC$，点 $E$、$F$ 都在边内部，所以等号确实能取到。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore 2BE+CF$ 的最小值为 $\\sqrt{17}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$2\\sqrt{3}=\\sqrt{12}$ 小于最小值 $\\sqrt{17}$。这是错把 $E$ 移到端点 $C$ 或按 $2AC$ 估算得到的结果，不满足 $BF=2AE$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $BG$ 错算成 $2AC=2\\sqrt{3}$，就会算出 $\\sqrt{1^2+(2\\sqrt{3})^2}=\\sqrt{13}$。与 $AB=2$ 对应的边是 $BG=2AB=4$，不是 $2AC$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "在 $\\text{Rt}\\triangle CBG$ 中误把加号写成减号，算成 $\\sqrt{4^2-1^2}=\\sqrt{15}$。$CG$ 是斜边，应为 $\\sqrt{4^2+1^2}=\\sqrt{17}$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "构造 $BG\\parallel AC$ 且 $BG=4$ 后，$2BE+CF=FG+CF\\ge CG=\\sqrt{1^2+4^2}=\\sqrt{17}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 287.07\"><polygon points=\"169.76,93.2 105.56,230.89 126.34,123.61\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"105.56,230.89 354.45,56.61 150.36,134.81\" fill=\"#7c3aed\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"169.76,93.2 105.56,230.89 61.99,168.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.56\" y1=\"230.89\" x2=\"126.34\" y2=\"123.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.56\" y1=\"230.89\" x2=\"354.45\" y2=\"56.61\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.99\" y1=\"168.67\" x2=\"150.36\" y2=\"134.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.36\" y1=\"134.81\" x2=\"354.45\" y2=\"56.61\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"69.36,163.5 74.52,170.88 67.15,176.04\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"100.4,223.52 107.77,218.36 112.93,225.73\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M160.88,112.24 A21,21 0 0,1 152.56,105.25\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M117.39,205.51 A28,28 0 0,1 128.5,214.83\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"68.8\" y=\"205.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">1</text><text x=\"234.0\" y=\"159.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">4</text><circle cx=\"169.76\" cy=\"93.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"165.76\" y=\"84.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"105.56\" cy=\"230.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"100.56\" y=\"248.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"61.99\" cy=\"168.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.99\" y=\"173.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"126.34\" cy=\"123.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"112.34\" y=\"116.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"150.36\" cy=\"134.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"155.36\" y=\"152.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"354.45\" cy=\"56.61\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"361.45\" y=\"60.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
        "caption": "作 $BG\\parallel AC$ 且 $BG=4$，当 $C$、$F$、$G$ 共线时 $2BE+CF=CF+FG=CG$ 最小",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $BG\\parallel AC$，长 $BG=2AB=4$，且 $\\angle CBG=90^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "线段 $FG=2BE$，与 $CF$ 共线时连成斜边 $CG$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "内错角 $\\angle BAE=\\angle GBF$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABE$"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "$\\triangle BGF$，与 $\\triangle ABE$ 相似（相似比 $2:1$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "写相似三角形时把对应顶点写错（应是 $\\triangle ABE\\sim\\triangle BGF$，不是 $\\triangle ABE\\sim\\triangle BFG$），导致把 $BG$ 错取成 $2AC=2\\sqrt{3}$，错选 B。",
      "把 $\\text{Rt}\\triangle CBG$ 中的斜边 $CG$ 误按直角边用减法算成 $\\sqrt{4^2-1^2}=\\sqrt{15}$，错选 C。"
    ],
    "summary": "遇到“两动点满足定比、求带系数线段和的最小值”，按定比构造平行线与相似三角形把两段接成折线，再用“两点之间线段最短”和勾股定理求值。"
  },
  "11": {
    "answer": "$\\dfrac{27}{4}$",
    "knowledge": [
      {
        "name": "平行线分线段成比例的基本事实",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。看到三条或以上平行线被两条直线截出四段线段、已知三段求第四段时直接列比例式。"
      }
    ],
    "keys": [
      {
        "q": "直线 $a\\parallel b\\parallel c$",
        "m": "三条平行线截两条直线，上段比下段等于另一条直线的上段比下段。",
        "at": [
          [
            1,
            "$\\because a\\parallel b\\parallel c$"
          ]
        ]
      },
      {
        "q": "左侧截得的两段自上而下是 $3$ 和 $x$，右侧对应两段是 $4$ 和 $9$",
        "src": "题图",
        "m": "$3$ 对应 $4$，$x$ 对应 $9$，左右两边的上下顺序要一致。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{3}{x}=\\dfrac{4}{9}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$x$ 的值",
        "m": "解比例方程求出 $x$。"
      }
    ],
    "idea": "由三条平行线分线段成比例直接列出 $\\dfrac{3}{x}=\\dfrac{4}{9}$，交叉相乘解出 $x$。",
    "steps": [
      {
        "title": "列比例式求 $x$",
        "work": [
          "$\\because a\\parallel b\\parallel c$",
          "$\\therefore\\dfrac{3}{x}=\\dfrac{4}{9}$（两条直线被一组平行线所截，所得的对应线段成比例）",
          "$4x=3\\times9$（交叉相乘）",
          "$4x=27$",
          "$x=\\dfrac{27}{4}$（两边都除以 $4$）"
        ],
        "why": "左侧上段 $3$、下段 $x$ 与右侧上段 $4$、下段 $9$ 是一一对应的线段。"
      }
    ],
    "end": [
      1,
      "$x=\\dfrac{27}{4}$"
    ],
    "check": "代入检验：左边 $\\dfrac{3}{27/4}=3\\times\\dfrac{4}{27}=\\dfrac{4}{9}$，等于右边 $\\dfrac{4}{9}$，正确。",
    "pitfalls": [
      "把右侧的上下顺序写反，列成 $\\dfrac{3}{x}=\\dfrac{9}{4}$，会错算出 $x=\\dfrac{4}{3}$。"
    ],
    "summary": "平行线截线段列比例式：上下对应一致（左上比左下等于右上比右下），再交叉相乘求未知数。"
  },
  "12": {
    "answer": "$m<-2$",
    "knowledge": [
      {
        "name": "反比例函数图象所在象限与系数 $k$ 的关系",
        "content": "反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）中，当 $k>0$ 时图象在第一、三象限；当 $k<0$ 时图象在第二、四象限。由象限求字母取值范围时，直接让分子的整体大于 $0$ 或小于 $0$。"
      }
    ],
    "keys": [
      {
        "q": "$y=\\frac{m+2}{x}$",
        "m": "这里的比例系数 $k$ 是整个分子 $m+2$。",
        "at": [
          [
            1,
            "$\\therefore m+2<0$"
          ]
        ]
      },
      {
        "q": "第二、四象限",
        "m": "双曲线在第二、四象限时，比例系数必须小于 $0$。",
        "at": [
          [
            1,
            "$\\because$ 反比例函数 $y=\\dfrac{m+2}{x}$ 的图象在第二、四象限"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的取值范围",
        "m": "解关于 $m$ 的一元一次不等式。"
      }
    ],
    "idea": "图象在第二、四象限说明比例系数 $m+2<0$，解不等式即得 $m<-2$。",
    "steps": [
      {
        "title": "列不等式求 $m$ 的范围",
        "work": [
          "$\\because$ 反比例函数 $y=\\dfrac{m+2}{x}$ 的图象在第二、四象限",
          "$\\therefore m+2<0$（反比例函数 $y=\\dfrac{k}{x}$ 图象在第二、四象限时，$k<0$）",
          "$\\therefore m<-2$（移项）"
        ],
        "why": "分子 $m+2$ 扮演了 $y=\\dfrac{k}{x}$ 中 $k$ 的角色，直接让 $m+2<0$ 即可。"
      }
    ],
    "end": [
      1,
      "$\\therefore m<-2$"
    ],
    "pitfalls": [
      "把第二、四象限记成 $k>0$，错解成 $m>-2$。",
      "写成 $m\\le-2$，忽略了 $m=-2$ 时分子为 $0$，不再是反比例函数。"
    ],
    "summary": "反比例函数图象在一、三象限则 $k>0$，在二、四象限则 $k<0$，注意不能取等号。"
  },
  "13": {
    "answer": "$m\\le 0$ 且 $m\\ne -1$",
    "knowledge": [
      {
        "name": "一元二次方程的定义",
        "content": "一元二次方程 $ax^2+bx+c=0$ 必须满足二次项系数 $a\\ne0$。只要题干里写了“一元二次方程”且二次项系数含字母，第一步就要写出 $a\\ne0$。"
      },
      {
        "name": "一元二次方程根的判别式",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne0$），$\\Delta=b^2-4ac$。有两个不相等的实数根时 $\\Delta>0$；有两个相等的实数根时 $\\Delta=0$；说“有两个实数根”包含相等与不相等两种情况，所以是 $\\Delta\\ge0$。"
      }
    ],
    "keys": [
      {
        "q": "一元二次方程",
        "m": "二次项系数 $m+1$ 不能等于 $0$，所以 $m\\ne-1$，这个条件最容易漏掉。",
        "at": [
          [
            1,
            "$\\because$ 方程是一元二次方程"
          ]
        ]
      },
      {
        "q": "$(m+1)x^2-2x+1=0$",
        "m": "各项系数是 $a=m+1$、$b=-2$、$c=1$，用于算判别式 $\\Delta=b^2-4ac$。",
        "at": [
          [
            2,
            "方程中 $a=m+1$，$b=-2$，$c=1$"
          ]
        ]
      },
      {
        "q": "有两个实数根",
        "m": "没有写“不相等”，所以包括两个相等的实数根，判别式要写 $\\Delta\\ge0$，不能只写 $\\Delta>0$。",
        "at": [
          [
            2,
            "$\\because$ 方程有两个实数根"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的取值范围",
        "m": "把 $m\\ne-1$ 和 $\\Delta\\ge0$ 两个条件合起来写。"
      }
    ],
    "idea": "先由“一元二次方程”写出二次项系数 $m+1\\ne0$，再由“有两个实数根”列 $\\Delta\\ge0$，把两个结果合并。",
    "steps": [
      {
        "title": "由一元二次方程的定义列条件",
        "work": [
          "$\\because$ 方程是一元二次方程",
          "$\\therefore m+1\\ne0$（二次项系数不能为 $0$）",
          "$\\therefore m\\ne-1$（移项）"
        ],
        "why": "如果 $m=-1$，方程退化成 $-2x+1=0$，是一元一次方程，只有一个实数根。"
      },
      {
        "title": "由判别式 $\\Delta\\ge0$ 求范围并合并",
        "work": [
          "方程中 $a=m+1$，$b=-2$，$c=1$",
          "$\\because$ 方程有两个实数根",
          "$\\therefore\\Delta=(-2)^2-4(m+1)\\times1\\ge0$（一元二次方程有两个实数根时，$\\Delta\\ge0$）",
          "$4-4m-4\\ge0$（去括号）",
          "$-4m\\ge0$（合并常数项）",
          "$m\\le0$（两边都除以 $-4$，不等号方向改变）",
          "综合 $m\\le0$ 与 $m\\ne-1$，得 $m\\le0$ 且 $m\\ne-1$"
        ],
        "why": "“有两个实数根”包含相等和不相等两种情况，所以用 $\\ge0$；$-1$ 在 $m\\le0$ 里面，必须明确排除。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "综合 $m\\le0$ 与 $m\\ne-1$，得 $m\\le0$ 且 $m\\ne-1$"
    ],
    "check": "取边界值和特殊值验：当 $m=0$ 时方程为 $x^2-2x+1=0$ 即 $(x-1)^2=0$，有两个相等实数根 $x_1=x_2=1$，成立；当 $m=-1$ 时方程为 $-2x+1=0$，只有一个根，必须排除；当 $m=-2$ 时方程为 $-x^2-2x+1=0$，$\\Delta=4+4=8>0$，有两个不等实数根，成立。",
    "pitfalls": [
      "忘记写二次项系数 $m+1\\ne0$，漏掉 $m\\ne-1$。",
      "把“有两个实数根”当成“有两个不相等的实数根”，漏掉等号错写成 $m<0$ 且 $m\\ne-1$。",
      "由 $-4m\\ge0$ 两边除以负数 $-4$ 时忘记改变不等号方向，错解成 $m\\ge0$。"
    ],
    "summary": "已知一元二次方程实数根的个数求字母范围：先查二次项系数不为 $0$，再看清“有两个实数根”用 $\\Delta\\ge0$，“有两个不相等的实数根”用 $\\Delta>0$。"
  },
  "14": {
    "answer": "$90-30\\sqrt{5}$",
    "knowledge": [
      {
        "name": "黄金分割与黄金比",
        "content": "如果点 $C$ 把线段 $AB$ 分成 $AC$ 和 $BC$ 两段，且满足 $\\dfrac{AC}{BC}=\\dfrac{BC}{AB}$（$BC$ 是较长段，$AC$ 是较短段），那么点 $C$ 是线段 $AB$ 的黄金分割点，较长段与全长的比 $\\dfrac{BC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$。已知全长求较长段或较短段时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{AC}{BC}=\\frac{BC}{AB}$",
        "m": "从比例式看出 $BC$ 是较长段（黄金段），满足 $BC=\\dfrac{\\sqrt{5}-1}{2}AB$。",
        "at": [
          [
            1,
            "$\\because\\dfrac{AC}{BC}=\\dfrac{BC}{AB}$"
          ]
        ]
      },
      {
        "q": "点 $C$ 在线段 $AB$ 上，且 $AC$ 是较短段、$BC$ 是较长段",
        "src": "题图",
        "m": "$AC+BC=AB$，求出较长段 $BC$ 后，用 $AB-BC$ 就能得到 $AC$。",
        "at": [
          [
            2,
            "$AC=AB-BC$"
          ]
        ]
      },
      {
        "q": "$AB=60\\text{cm}$",
        "m": "把 $AB=60$ 代入黄金比公式，先算出 $BC$。",
        "at": [
          [
            1,
            "$=\\dfrac{\\sqrt{5}-1}{2}\\times60$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AC$ 的长",
        "m": "注意问的是较短段 $AC$，不是较长段 $BC$。"
      }
    ],
    "idea": "先由黄金分割比例求出较长段 $BC$ 的长，再用 $AC=AB-BC$ 算出较短段 $AC$。",
    "steps": [
      {
        "title": "先求较长段 $BC$ 的长",
        "work": [
          "$\\because\\dfrac{AC}{BC}=\\dfrac{BC}{AB}$，且点 $C$ 在线段 $AB$ 上",
          "$\\therefore$ 点 $C$ 是线段 $AB$ 的黄金分割点，$BC$ 是较长段（黄金分割的定义）",
          "$\\therefore BC=\\dfrac{\\sqrt{5}-1}{2}AB$（黄金分割中，较长段与全长的比是 $\\dfrac{\\sqrt{5}-1}{2}$）",
          "$=\\dfrac{\\sqrt{5}-1}{2}\\times60$（代入 $AB=60$）",
          "$=30(\\sqrt{5}-1)=30\\sqrt{5}-30$（$\\text{cm}$）"
        ],
        "why": "黄金比公式直接给出的是比例中项 $BC$ 的长度。"
      },
      {
        "title": "再求较短段 $AC$ 的长",
        "work": [
          "$AC=AB-BC$",
          "$=60-(30\\sqrt{5}-30)$（代入 $AB=60$，$BC=30\\sqrt{5}-30$）",
          "$=60-30\\sqrt{5}+30$（去括号，括号前是负号，里面各项变号）",
          "$=90-30\\sqrt{5}$（$\\text{cm}$）"
        ],
        "why": "题目问的是 $AC$，而第 1 步求出的是 $BC$，还要用全长减 $BC$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=90-30\\sqrt{5}$"
    ],
    "check": "用方程直接验：设 $BC=x$，则 $AC=60-x$，由 $\\dfrac{60-x}{x}=\\dfrac{x}{60}$ 得 $x^2+60x-3600=0$，解正根得 $x=\\dfrac{-60+\\sqrt{3600+14400}}{2}=\\dfrac{-60+60\\sqrt{5}}{2}=30\\sqrt{5}-30$，于是 $AC=60-(30\\sqrt{5}-30)=90-30\\sqrt{5}$，结果一致。",
    "pitfalls": [
      "没看清题目问的是 $AC$ 还是 $BC$，把较长段 $30\\sqrt{5}-30$ 直接填进去。",
      "计算 $60-(30\\sqrt{5}-30)$ 去括号时漏变符号，错算成 $30-30\\sqrt{5}$。"
    ],
    "summary": "黄金分割求线段长：先看比例式谁是比例中项（较长段），较长段等于 $\\dfrac{\\sqrt{5}-1}{2}$ 乘全长，求较短段再拿全长去减。"
  },
  "15": {
    "answer": "$2$",
    "knowledge": [
      {
        "name": "等面积法（等腰三角形底边上任一点到两腰的距离之和）",
        "content": "把等腰三角形沿顶点和底边上一点的连线分成两个小三角形，两个小三角形面积之和等于原等腰三角形的面积。当底边上一点向两腰作垂线、要求两条垂线段之和时，用等面积法可以把它们的和转化为等腰三角形一腰上的高。"
      },
      {
        "name": "正方形对角线的性质与勾股定理",
        "content": "正方形的对角线平分一组对角，把直角分成两个 $45^\\circ$ 的角。在等腰直角三角形中，两条直角边相等，由勾股定理可以由斜边求出直角边。"
      }
    ],
    "keys": [
      {
        "q": "边长为 $2\\sqrt{2}$ 的正方形 $ABCD$",
        "m": "得出 $BC=2\\sqrt{2}$，且对角线 $BD$ 平分 $\\angle ABC$，所以 $\\angle EBC=45^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是边长为 $2\\sqrt{2}$ 的正方形"
          ]
        ]
      },
      {
        "q": "$BE=BC$",
        "m": "$\\triangle BEC$ 是等腰三角形，两条腰 $BE$ 和 $BC$ 相等，等面积法里可以把相同的底提出来约掉。",
        "at": [
          [
            2,
            "$\\because BE=BC$"
          ]
        ]
      },
      {
        "q": "$PQ\\perp BC$ 于点 $Q$，$PR\\perp BE$ 于点 $R$",
        "m": "$PQ$ 和 $PR$ 分别是 $\\triangle BPC$ 以 $BC$ 为底、$\\triangle BPE$ 以 $BE$ 为底的高。",
        "at": [
          [
            2,
            "$S_{\\triangle BPC}=\\dfrac{1}{2}\\cdot BC\\cdot PQ$，$S_{\\triangle BPE}=\\dfrac{1}{2}\\cdot BE\\cdot PR$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$PQ+PR$ 的值",
        "m": "点 $P$ 是动点而结果是定值，把 $PQ+PR$ 转化成定长的高 $EH$。"
      }
    ],
    "idea": "连接 $BP$，再过点 $E$ 作 $EH\\perp BC$ 于点 $H$。先在等腰直角三角形 $BEH$ 中算出高 $EH=2$，再用等面积法证明 $PQ+PR=EH$。",
    "steps": [
      {
        "title": "作高 $EH\\perp BC$，求 $EH$ 的长",
        "work": [
          "过点 $E$ 作 $EH\\perp BC$ 于点 $H$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是边长为 $2\\sqrt{2}$ 的正方形，$BD$ 是对角线",
          "$\\therefore BC=2\\sqrt{2}$，$\\angle EBC=45^\\circ$（正方形的对角线平分内角）",
          "$\\because EH\\perp BC$",
          "$\\therefore\\angle EHB=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle BEH=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle BEH=\\angle EBH$（点 $H$ 在边 $BC$ 上，$\\angle EBH=\\angle EBC=45^\\circ$）",
          "$\\therefore EH=BH$（等角对等边）",
          "在 $\\text{Rt}\\triangle BEH$ 中，$EH^2+BH^2=BE^2$（勾股定理）",
          "$\\because BE=BC=2\\sqrt{2}$，$BH=EH$",
          "$\\therefore 2EH^2=(2\\sqrt{2})^2=8$",
          "$EH^2=4$（两边都除以 $2$）",
          "$\\therefore EH=2$（$EH>0$）"
        ],
        "why": "点 $P$ 在 $CE$ 上任意移动，说明 $PQ+PR$ 是定值；等腰三角形底边上一点到两腰的距离和等于一腰上的高，所以先作一腰 $BC$ 上的高 $EH$ 并算出来。"
      },
      {
        "title": "连接 $BP$，用等面积法求 $PQ+PR$",
        "work": [
          "连接 $BP$（图中蓝色虚线），把 $\\triangle BEC$ 分成 $\\triangle BPC$（图中绿色区域）和 $\\triangle BPE$（图中橙色区域）",
          "$S_{\\triangle BPC}=\\dfrac{1}{2}\\cdot BC\\cdot PQ$，$S_{\\triangle BPE}=\\dfrac{1}{2}\\cdot BE\\cdot PR$（三角形面积等于底乘高的一半）",
          "$S_{\\triangle BEC}=\\dfrac{1}{2}\\cdot BC\\cdot EH$",
          "$\\because S_{\\triangle BEC}=S_{\\triangle BPC}+S_{\\triangle BPE}$",
          "$\\therefore\\dfrac{1}{2}\\cdot BC\\cdot EH=\\dfrac{1}{2}\\cdot BC\\cdot PQ+\\dfrac{1}{2}\\cdot BE\\cdot PR$",
          "$\\because BE=BC$",
          "$\\therefore\\dfrac{1}{2}\\cdot BC\\cdot EH=\\dfrac{1}{2}\\cdot BC\\cdot(PQ+PR)$（把 $BE$ 换成 $BC$，再提取公因式 $\\dfrac{1}{2}BC$）",
          "$\\therefore PQ+PR=EH=2$（两边都除以 $\\dfrac{1}{2}BC$）"
        ],
        "why": "点 $P$ 的位置不确定，无法分别算出 $PQ$ 和 $PR$，用面积相加就能把 $PQ+PR$ 整体算出来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore PQ+PR=EH=2$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 381.8\"><polygon points=\"62.55,314.74 281.61,228.23 242.79,134.51\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"62.55,314.74 281.61,228.23 317.45,314.74\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"62.55,59.85 62.55,314.74 317.45,314.74 317.45,59.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.55\" y1=\"314.74\" x2=\"317.45\" y2=\"59.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.45\" y1=\"314.74\" x2=\"242.79\" y2=\"134.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"281.61\" y1=\"228.23\" x2=\"281.61\" y2=\"314.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"281.61\" y1=\"228.23\" x2=\"215.34\" y2=\"161.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.79\" y1=\"134.51\" x2=\"242.79\" y2=\"314.74\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.55\" y1=\"314.74\" x2=\"281.61\" y2=\"228.23\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"281.61,306.74 273.61,306.74 273.61,314.74\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"221,167.61 215.34,173.27 209.68,167.61\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"242.79,306.74 234.79,306.74 234.79,314.74\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"62.55\" cy=\"59.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.55\" y=\"57.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.55\" cy=\"314.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.55\" y=\"328.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"317.45\" cy=\"314.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"323.45\" y=\"328.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"317.45\" cy=\"59.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"323.45\" y=\"57.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"242.79\" cy=\"134.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228.79\" y=\"127.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"281.61\" cy=\"228.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"288.61\" y=\"226.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"281.61\" cy=\"314.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"277.61\" y=\"331.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"215.34\" cy=\"161.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"199.34\" y=\"157.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">R</text><circle cx=\"242.79\" cy=\"314.74\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"237.79\" y=\"331.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "作 $EH\\perp BC$ 并连接 $BP$，用等面积法把 $PQ+PR$ 转化为高 $EH$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $EH\\perp BC$，在等腰直角 $\\triangle BEH$ 中算出 $EH=2$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "辅助线 $BP$，把 $\\triangle BEC$ 分成两个小三角形"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle BPE$，以 $BE$ 为底、$PR$ 为高"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle BPC$，以 $BC$ 为底、$PQ$ 为高"
          }
        ]
      }
    ],
    "check": "用特殊位置检验：因为对 $CE$ 上任意一点 $P$ 都成立，当点 $P$ 移到端点 $C$ 时，$PQ=0$，$PR$ 就是点 $C$ 到对角线 $BD$ 的距离，等于正方形对角线 $AC$ 的一半；正方形边长 $2\\sqrt{2}$，对角线 $AC=\\sqrt{(2\\sqrt{2})^2+(2\\sqrt{2})^2}=4$，一半正好是 $2$，结果正确。",
    "pitfalls": [
      "试图分别求出 $PQ$ 和 $PR$ 的长度，卡在“点 $P$ 位置不知道”上。",
      "算 $(2\\sqrt{2})^2$ 时错算成 $4$（忘了把外面的 $2$ 平方），导致错算出 $EH=\\sqrt{2}$。"
    ],
    "summary": "等腰三角形底边上任一点到两腰的距离之和，等于这个等腰三角形一腰上的高，连接顶点和这个点用等面积法即可证明。"
  },
  "16": {
    "answer": "$\\left(\\frac{14}{3},\\ \\frac{9}{7}\\right)$",
    "knowledge": [
      {
        "name": "正比例函数与反比例函数的交点",
        "content": "联立两个函数表达式解方程组，就能求出交点坐标；正比例函数与反比例函数的两个交点关于原点对称。"
      },
      {
        "name": "待定系数法与铅垂分割求三角形面积",
        "content": "已知直线上两点的坐标，设 $y=k_1x+b_1$ 代入可求直线与 $y$ 轴的交点。坐标系中，如果三角形跨过 $y$ 轴，把 $y$ 轴截得的线段作为公共底，左右两个顶点的横坐标绝对值分别是高，把三角形拆成左右两块相加求面积。"
      }
    ],
    "keys": [
      {
        "q": "直线 $y=\\frac{3}{2}x$ 与双曲线 $y=\\frac{6}{x}$ 相交于 $A$，$B$ 两点",
        "m": "联立两式能直接算出点 $A$ 和点 $B$ 的具体坐标。",
        "at": [
          [
            1,
            "联立 $\\dfrac{3}{2}x=\\dfrac{6}{x}$"
          ]
        ]
      },
      {
        "q": "$C$ 是第一象限内双曲线上一点，连接 $CA$ 并延长交 $y$ 轴于点 $P$",
        "m": "可设 $C\\left(a,\\ \\dfrac{6}{a}\\right)$，且因为延长 $CA$ 交 $y$ 轴，所以点 $C$ 在点 $A$ 右侧，即 $a>2$。",
        "at": [
          [
            2,
            "设 $C\\left(a,\\ \\dfrac{6}{a}\\right)$"
          ]
        ]
      },
      {
        "q": "$\\triangle PBC$ 的面积是 $20$",
        "m": "用 $a$ 表示出 $\\triangle PBC$ 的面积，令它等于 $20$ 就能列方程求 $a$。",
        "at": [
          [
            4,
            "$\\because S_{\\triangle PBC}=20$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $C$ 的坐标",
        "m": "求出 $a$ 后，还要算出纵坐标 $\\dfrac{6}{a}$，写成坐标形式。"
      }
    ],
    "idea": "先联立求出 $A(2,3)$、$B(-2,-3)$；设 $C\\left(a,\\ \\dfrac{6}{a}\\right)$，分别求出直线 $CA$、$CB$ 与 $y$ 轴的交点 $P$、$D$，发现 $PD=6$ 是定值，再用 $y$ 轴把 $\\triangle PBC$ 分成左右两块列方程求 $a$。",
    "steps": [
      {
        "title": "求点 $A$ 和点 $B$ 的坐标",
        "work": [
          "联立 $\\dfrac{3}{2}x=\\dfrac{6}{x}$",
          "$3x^2=12$（$x\\ne0$，两边都乘 $2x$）",
          "$x^2=4$（两边都除以 $3$）",
          "$x_1=2$，$x_2=-2$",
          "代入 $y=\\dfrac{3}{2}x$：当 $x=2$ 时 $y=3$；当 $x=-2$ 时 $y=-3$",
          "$\\because$ 题图中点 $A$ 在第一象限，点 $B$ 在第三象限",
          "$\\therefore A(2,3)$，$B(-2,-3)$"
        ],
        "why": "先把已知的两个定点 $A$、$B$ 的坐标算出来，后面才能表示直线 $CA$ 和 $CB$。"
      },
      {
        "title": "用 $a$ 表示点 $P$ 的坐标",
        "work": [
          "设 $C\\left(a,\\ \\dfrac{6}{a}\\right)$（$a>2$，因为点 $C$ 在第一象限且延长 $CA$ 交 $y$ 轴，点 $C$ 必在点 $A$ 右侧）",
          "设直线 $CA$ 的表达式为 $y=k_1x+b_1$（$k_1\\ne0$）",
          "把 $A(2,3)$ 和 $C\\left(a,\\ \\dfrac{6}{a}\\right)$ 代入，得 $2k_1+b_1=3$，$ak_1+b_1=\\dfrac{6}{a}$",
          "两式相减，得 $(a-2)k_1=\\dfrac{6}{a}-3=\\dfrac{6-3a}{a}=-\\dfrac{3(a-2)}{a}$",
          "$\\because a>2$，即 $a-2\\ne0$",
          "$\\therefore k_1=-\\dfrac{3}{a}$（两边都除以 $a-2$）",
          "把 $k_1=-\\dfrac{3}{a}$ 代入 $2k_1+b_1=3$，得 $b_1=3-2\\times\\left(-\\dfrac{3}{a}\\right)=3+\\dfrac{6}{a}$",
          "$\\therefore P\\left(0,\\ 3+\\dfrac{6}{a}\\right)$（令 $x=0$ 得 $y=b_1$）"
        ],
        "why": "要求 $\\triangle PBC$ 的面积，先用字母 $a$ 把点 $P$ 在 $y$ 轴上的位置表示出来。"
      },
      {
        "title": "设 $BC$ 交 $y$ 轴于点 $D$，求出 $PD$ 的长",
        "work": [
          "设直线 $BC$ 交 $y$ 轴于点 $D$，直线 $BC$ 的表达式为 $y=k_2x+b_2$（$k_2\\ne0$）",
          "把 $B(-2,-3)$ 和 $C\\left(a,\\ \\dfrac{6}{a}\\right)$ 代入，得 $-2k_2+b_2=-3$，$ak_2+b_2=\\dfrac{6}{a}$",
          "用第二式减第一式，得 $(a+2)k_2=\\dfrac{6}{a}+3=\\dfrac{6+3a}{a}=\\dfrac{3(a+2)}{a}$",
          "$\\because a>2$，即 $a+2\\ne0$",
          "$\\therefore k_2=\\dfrac{3}{a}$（两边都除以 $a+2$）",
          "把 $k_2=\\dfrac{3}{a}$ 代入 $-2k_2+b_2=-3$，得 $b_2=2\\times\\dfrac{3}{a}-3=\\dfrac{6}{a}-3$",
          "$\\therefore D\\left(0,\\ \\dfrac{6}{a}-3\\right)$",
          "$\\therefore PD=\\left(3+\\dfrac{6}{a}\\right)-\\left(\\dfrac{6}{a}-3\\right)=6$（图中红色加粗线段，用上面点的纵坐标减下面点的纵坐标）"
        ],
        "why": "点 $B$ 在 $y$ 轴左侧、点 $C$ 在 $y$ 轴右侧，线段 $BC$ 必与 $y$ 轴相交于点 $D$；算出 $PD$ 后发现 $\\dfrac{6}{a}$ 正好消掉，$PD$ 始终是 $6$。"
      },
      {
        "title": "分割面积列方程求 $a$，写出点 $C$ 坐标",
        "work": [
          "$y$ 轴把 $\\triangle PBC$ 分成 $\\triangle PBD$（图中橙色区域）和 $\\triangle PCD$（图中绿色区域）",
          "点 $B(-2,-3)$ 到 $y$ 轴的距离为 $|-2|=2$，点 $C\\left(a,\\ \\dfrac{6}{a}\\right)$ 到 $y$ 轴的距离为 $a$（图中蓝色虚线）",
          "$S_{\\triangle PBC}=S_{\\triangle PBD}+S_{\\triangle PCD}=\\dfrac{1}{2}\\cdot PD\\cdot 2+\\dfrac{1}{2}\\cdot PD\\cdot a$",
          "$=\\dfrac{1}{2}\\times6\\times(2+a)=3(2+a)$（代入 $PD=6$ 并提取公因式）",
          "$\\because S_{\\triangle PBC}=20$",
          "$\\therefore 3(2+a)=20$",
          "$6+3a=20$（去括号）",
          "$3a=14$（移项）",
          "$a=\\dfrac{14}{3}$（两边都除以 $3$，满足 $a>2$）",
          "当 $a=\\dfrac{14}{3}$ 时，$\\dfrac{6}{a}=6\\div\\dfrac{14}{3}=6\\times\\dfrac{3}{14}=\\dfrac{9}{7}$",
          "$\\therefore$ 点 $C$ 的坐标为 $\\left(\\dfrac{14}{3},\\ \\dfrac{9}{7}\\right)$"
        ],
        "why": "$\\triangle PBC$ 三条边都不在坐标轴上，沿着 $y$ 轴拆成左右两个共底 $PD$ 的三角形，面积式子最简单。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore$ 点 $C$ 的坐标为 $\\left(\\dfrac{14}{3},\\ \\dfrac{9}{7}\\right)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 398.72\"><polygon points=\"170.98,68.62 100.04,327.06 170.98,281.45\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"170.98,68.62 336.52,175.04 170.98,281.45\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"220.64\" x2=\"398\" y2=\"220.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"170.98\" y1=\"376.72\" x2=\"170.98\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,220.64 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M170.98,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"210.71,30.61 211.79,35.65 212.87,40.43 213.96,44.97 215.04,49.28 216.12,53.39 217.2,57.3 218.28,61.04 219.36,64.61 220.45,68.02 221.53,71.29 222.61,74.42 223.69,77.42 224.77,80.3 225.86,83.07 226.94,85.73 228.02,88.28 229.1,90.75 230.18,93.12 231.27,95.41 232.35,97.62 233.43,99.75 234.51,101.81 235.59,103.8 236.67,105.72 237.76,107.58 238.84,109.39 239.92,111.13 241,112.82 242.08,114.47 243.17,116.06 244.25,117.6 245.33,119.1 246.41,120.56 247.49,121.97 248.58,123.35 249.66,124.69 250.74,125.99 251.82,127.25 252.9,128.49 253.98,129.69 255.07,130.86 256.15,132 257.23,133.11 258.31,134.2 259.39,135.25 260.48,136.29 261.56,137.29 262.64,138.28 263.72,139.24 264.8,140.18 265.89,141.09 266.97,141.99 268.05,142.87 269.13,143.72 270.21,144.56 271.3,145.38 272.38,146.19 273.46,146.97 274.54,147.74 275.62,148.5 276.7,149.23 277.79,149.96 278.87,150.67 279.95,151.36 281.03,152.04 282.11,152.71 283.2,153.36 284.28,154.01 285.36,154.64 286.44,155.26 287.52,155.86 288.61,156.46 289.69,157.04 290.77,157.62 291.85,158.18 292.93,158.74 294.01,159.28 295.1,159.82 296.18,160.34 297.26,160.86 298.34,161.37 299.42,161.86 300.51,162.36 301.59,162.84 302.67,163.31 303.75,163.78 304.83,164.24 305.92,164.69 307,165.14 308.08,165.58 309.16,166.01 310.24,166.43 311.32,166.85 312.41,167.26 313.49,167.67 314.57,168.06 315.65,168.46 316.73,168.85 317.82,169.23 318.9,169.6 319.98,169.97 321.06,170.34 322.14,170.7 323.23,171.05 324.31,171.4 325.39,171.75 326.47,172.09 327.55,172.42 328.64,172.76 329.72,173.08 330.8,173.4 331.88,173.72 332.96,174.03 334.04,174.34 335.13,174.65 336.21,174.95 337.29,175.25 338.37,175.54 339.45,175.83 340.54,176.12 341.62,176.4 342.7,176.68 343.78,176.95 344.86,177.22 345.95,177.49 347.03,177.76 348.11,178.02 349.19,178.28 350.27,178.53 351.35,178.79 352.44,179.04 353.52,179.28 354.6,179.53 355.68,179.77 356.76,180.01 357.85,180.24 358.93,180.47 360.01,180.7 361.09,180.93 362.17,181.16 363.26,181.38 364.34,181.6 365.42,181.81 366.5,182.03 367.58,182.24 368.66,182.45 369.75,182.66 370.83,182.87 371.91,183.07 372.99,183.27 374.07,183.47 375.16,183.67 376.24,183.86 377.32,184.05 378.4,184.24 379.48,184.43 380.57,184.62 381.65,184.81 382.73,184.99 383.81,185.17\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"32.64,275.21 33.19,275.43 33.74,275.65 34.29,275.87 34.84,276.09 35.39,276.32 35.94,276.55 36.49,276.78 37.04,277.01 37.59,277.24 38.14,277.47 38.69,277.71 39.24,277.95 39.79,278.19 40.34,278.43 40.89,278.67 41.44,278.92 41.99,279.17 42.54,279.42 43.09,279.67 43.64,279.93 44.19,280.18 44.74,280.44 45.29,280.7 45.84,280.97 46.39,281.23 46.94,281.5 47.49,281.77 48.04,282.05 48.59,282.32 49.14,282.6 49.69,282.88 50.24,283.17 50.79,283.45 51.34,283.74 51.88,284.03 52.43,284.32 52.98,284.62 53.53,284.92 54.08,285.22 54.63,285.53 55.18,285.84 55.73,286.15 56.28,286.46 56.83,286.78 57.38,287.1 57.93,287.42 58.48,287.75 59.03,288.08 59.58,288.41 60.13,288.75 60.68,289.09 61.23,289.43 61.78,289.78 62.33,290.13 62.88,290.48 63.43,290.84 63.98,291.2 64.53,291.56 65.08,291.93 65.63,292.3 66.18,292.68 66.73,293.06 67.28,293.44 67.83,293.83 68.38,294.22 68.93,294.62 69.48,295.02 70.03,295.42 70.58,295.83 71.13,296.25 71.68,296.67 72.23,297.09 72.78,297.52 73.33,297.95 73.88,298.39 74.43,298.83 74.98,299.28 75.53,299.73 76.08,300.19 76.63,300.65 77.18,301.12 77.73,301.6 78.28,302.08 78.83,302.56 79.38,303.05 79.93,303.55 80.48,304.06 81.02,304.57 81.57,305.08 82.12,305.6 82.67,306.13 83.22,306.67 83.77,307.21 84.32,307.76 84.87,308.32 85.42,308.88 85.97,309.45 86.52,310.03 87.07,310.61 87.62,311.21 88.17,311.81 88.72,312.42 89.27,313.04 89.82,313.66 90.37,314.3 90.92,314.94 91.47,315.59 92.02,316.25 92.57,316.92 93.12,317.6 93.67,318.29 94.22,318.99 94.77,319.7 95.32,320.42 95.87,321.15 96.42,321.89 96.97,322.64 97.52,323.41 98.07,324.18 98.62,324.97 99.17,325.77 99.72,326.58 100.27,327.4 100.82,328.24 101.37,329.09 101.92,329.95 102.47,330.83 103.02,331.72 103.57,332.63 104.12,333.55 104.67,334.48 105.22,335.44 105.77,336.4 106.32,337.39 106.87,338.39 107.42,339.41 107.97,340.44 108.52,341.5 109.07,342.57 109.62,343.66 110.16,344.78 110.71,345.91 111.26,347.06 111.81,348.24 112.36,349.43 112.91,350.65 113.46,351.9 114.01,353.16 114.56,354.45 115.11,355.77 115.66,357.11 116.21,358.48 116.76,359.88 117.31,361.31 117.86,362.77 118.41,364.25 118.96,365.77 119.51,367.32 120.06,368.9 120.61,370.52\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"71.66\" y1=\"369.62\" x2=\"288.04\" y2=\"45.06\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.98\" y1=\"68.62\" x2=\"336.52\" y2=\"175.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.98\" y1=\"68.62\" x2=\"100.04\" y2=\"327.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100.04\" y1=\"327.06\" x2=\"336.52\" y2=\"175.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.98\" y1=\"68.62\" x2=\"170.98\" y2=\"281.45\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100.04\" y1=\"327.06\" x2=\"170.98\" y2=\"327.06\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"336.52\" y1=\"175.04\" x2=\"170.98\" y2=\"175.04\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"238.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"178.98\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"153.98\" y=\"214.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"163.98,327.06 163.98,320.06 170.98,320.06\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"177.98,175.04 177.98,168.04 170.98,168.04\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"131.5\" y=\"341.1\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text><text x=\"255.7\" y=\"169.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">a</text><circle cx=\"241.92\" cy=\"114.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.92\" y=\"116.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"100.04\" cy=\"327.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"82.04\" y=\"335.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"336.52\" cy=\"175.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.52\" y=\"171.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"170.98\" cy=\"68.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"153.98\" y=\"66.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"170.98\" cy=\"281.45\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"177.98\" y=\"296.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
        "caption": "用 $y$ 轴上的线段 $PD$ 把 $\\triangle PBC$ 拆成左、右两个三角形求面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "$y$ 轴上的公共底 $PD$，长度恒为 $6$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "点 $B$、$C$ 到 $y$ 轴的高，长分别为 $2$ 和 $a$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle PBD$，面积为 $\\dfrac{1}{2}\\cdot PD\\cdot 2$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle PCD$，面积为 $\\dfrac{1}{2}\\cdot PD\\cdot a$"
          }
        ]
      }
    ],
    "check": "用 $O$ 是 $AB$ 中点另算一遍面积：当 $C\\left(\\dfrac{14}{3},\\ \\dfrac{9}{7}\\right)$ 时，$P\\left(0,\\ 3+\\dfrac{9}{7}\\right)=\\left(0,\\ \\dfrac{30}{7}\\right)$。因为 $O$ 是 $AB$ 中点，点 $B$ 到直线 $PC$ 的距离是点 $O$ 到直线 $PC$ 距离的 $2$ 倍，所以 $S_{\\triangle PBC}=2S_{\\triangle POC}=2\\times\\dfrac{1}{2}\\cdot OP\\cdot x_C=\\dfrac{30}{7}\\times\\dfrac{14}{3}=20$，完全正确。",
    "pitfalls": [
      "算出点 $C$ 的横坐标 $a=\\dfrac{14}{3}$ 后，计算纵坐标 $\\dfrac{6}{14/3}$ 时算成 $\\dfrac{6\\times14}{3}=28$。除以一个分数要乘它的倒数。",
      "把点 $B(-2,-3)$ 到 $y$ 轴的距离直接写成 $-2$，导致把 $2+a$ 错写成 $a-2$。距离要取横坐标的绝对值。"
    ],
    "summary": "坐标系中斜三角形求面积或反求点坐标：沿坐标轴把三角形切成共底的两块，公共底用纵（或横）坐标之差表示，高用两顶点到轴的距离表示。"
  },
  "17": {
    "answer": "（1）$x_1=0$，$x_2=2$；（2）$x_1=\\dfrac{3+\\sqrt{17}}{4}$，$x_2=\\dfrac{3-\\sqrt{17}}{4}$",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "如果方程右边是 $0$，左边能分解成两个一次因式的积，就可以让每个因式分别等于 $0$ 求解。方程没有常数项时，先提取公因式 $x$ 最快。"
      },
      {
        "name": "公式法解一元二次方程",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne0$），先算判别式 $\\Delta=b^2-4ac$；当 $\\Delta\\ge0$ 时，根是 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。不容易因式分解的方程直接用公式法。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-2x=0$",
        "m": "没有常数项，左边两项都有公因式 $x$，用提公因式法因式分解最简单。",
        "at": [
          [
            1,
            "$x^2-2x=0$"
          ]
        ]
      },
      {
        "q": "$2x^2-3x-1=0$",
        "m": "二次项系数是 $2$，不易十字相乘，直接用求根公式，先标出 $a=2$、$b=-3$、$c=-1$。",
        "at": [
          [
            2,
            "方程 $2x^2-3x-1=0$ 中，$a=2$，$b=-3$，$c=-1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解下列方程",
        "m": "分别求出两个一元二次方程的全部实数根。"
      }
    ],
    "idea": "第（1）题缺少常数项，提取公因式 $x$ 求解；第（2）题用求根公式，先算判别式再代入公式。",
    "steps": [
      {
        "title": "（1）用因式分解法解 $x^2-2x=0$",
        "work": [
          "$x^2-2x=0$",
          "$x(x-2)=0$（提取公因式 $x$）",
          "$x=0$ 或 $x-2=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
          "$\\therefore x_1=0$，$x_2=2$"
        ],
        "why": "左边两项都含 $x$，直接提取公因式比用求根公式快得多，也不容易丢根。"
      },
      {
        "title": "（2）用公式法解 $2x^2-3x-1=0$",
        "work": [
          "方程 $2x^2-3x-1=0$ 中，$a=2$，$b=-3$，$c=-1$",
          "$\\Delta=b^2-4ac=(-3)^2-4\\times2\\times(-1)$",
          "$=9+8=17>0$（方程有两个不相等的实数根）",
          "$x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}=\\dfrac{-(-3)\\pm\\sqrt{17}}{2\\times2}$（代入求根公式）",
          "$=\\dfrac{3\\pm\\sqrt{17}}{4}$",
          "$\\therefore x_1=\\dfrac{3+\\sqrt{17}}{4}$，$x_2=\\dfrac{3-\\sqrt{17}}{4}$"
        ],
        "why": "$2x^2-3x-1$ 不能分解为整数系数的因式，直接用公式法最稳妥。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore x_1=\\dfrac{3+\\sqrt{17}}{4}$，$x_2=\\dfrac{3-\\sqrt{17}}{4}$"
    ],
    "check": "第（1）题把 $x=0$ 和 $x=2$ 代入原方程左边，得 $0-0=0$ 和 $4-4=0$；第（2）题用两根之和与两根之积验：$x_1+x_2=\\dfrac{6}{4}=\\dfrac{3}{2}=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{9-17}{16}=-\\dfrac{1}{2}=\\dfrac{c}{a}$，都正确。",
    "pitfalls": [
      "第（1）题两边同时除以 $x$ 得 $x=2$，会漏掉根 $x_1=0$。含有未知数的式子不能直接约掉。",
      "第（2）题计算 $\\Delta=(-3)^2-4\\times2\\times(-1)$ 时把 $c=-1$ 的负号漏掉，错算成 $9-8=1$。"
    ],
    "summary": "解一元二次方程先选方法：无常数项先提公因式，不易因式分解就直接算判别式用求根公式，注意系数要连同前面的正负号一起代入。"
  },
  "18": {
    "answer": "证明见解析（证得 $\\triangle ADF\\cong\\triangle BCE$，从而 $AF=BE$）",
    "knowledge": [
      {
        "name": "矩形的性质",
        "content": "矩形的对边相等，四个角都是直角（$90^\\circ$）。在矩形中证明线段或角相等时，常先由矩形得到相等的对边和直角。"
      },
      {
        "name": "全等三角形的判定（ASA）与性质",
        "content": "两角和它们的夹边分别相等的两个三角形全等（ASA）；全等三角形的对应边相等。要证两条线段相等，就把它们放进两个三角形里证全等。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "得到对边 $AD=BC$ 和两个直角 $\\angle D=\\angle C=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$\\angle DAF=\\angle CBE$",
        "m": "已经有一对角相等，再配上 $AD=BC$ 和 $\\angle D=\\angle C$，正好凑成 ASA。",
        "at": [
          [
            2,
            "$\\angle DAF=\\angle CBE$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AF=BE$",
        "m": "$AF$ 在 $\\triangle ADF$ 中，$BE$ 在 $\\triangle BCE$ 中，证这两个三角形全等即可。"
      }
    ],
    "idea": "连接 $AF$、$BE$，利用矩形的对边相等和四个直角，结合已知角相等，用 ASA 证明 $\\triangle ADF\\cong\\triangle BCE$，即可得到 $AF=BE$。",
    "steps": [
      {
        "title": "由矩形性质写出相等的边和角",
        "work": [
          "连接 $AF$（图中红色虚线）、$BE$（图中蓝色虚线）",
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore AD=BC$（图中绿色短刻度标出相等），$\\angle D=\\angle C=90^\\circ$（矩形的对边相等，四个角都是直角）"
        ],
        "why": "要证 $AF=BE$，先在它们所在的 $\\triangle ADF$ 和 $\\triangle BCE$ 中找出矩形自带的等边和等角。"
      },
      {
        "title": "证明 $\\triangle ADF\\cong\\triangle BCE$，得出 $AF=BE$",
        "work": [
          "在 $\\triangle ADF$（图中橙色区域）和 $\\triangle BCE$（图中紫色区域）中：",
          "$\\angle DAF=\\angle CBE$（已知，图中绿色角）",
          "$AD=BC$（第 1 步已证）",
          "$\\angle D=\\angle C$（第 1 步已证，均为 $90^\\circ$）",
          "$\\therefore\\triangle ADF\\cong\\triangle BCE$（ASA）",
          "$\\therefore AF=BE$（全等三角形的对应边相等）"
        ],
        "why": "相等的边 $AD=BC$ 正好夹在 $\\angle DAF$ 与 $\\angle D$（以及 $\\angle CBE$ 与 $\\angle C$）之间，满足角边角判定。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore AF=BE$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 240\"><polygon points=\"50,50 50,190 227.33,190\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"330,50 330,190 152.67,190\" fill=\"#7c3aed\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"50,50 330,50 330,190 50,190\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50\" y1=\"50\" x2=\"227.33\" y2=\"190\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"330\" y1=\"50\" x2=\"152.67\" y2=\"190\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50,181 59,181 59,190\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"330,181 321,181 321,190\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M64.91,61.77 A19,19 0 0,1 50,69\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M330,69 A19,19 0 0,1 315.09,61.77\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"55\" y1=\"120\" x2=\"45\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"335\" y1=\"120\" x2=\"325\" y2=\"120\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"50\" cy=\"50\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34\" y=\"48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"330\" cy=\"50\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336\" y=\"48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"330\" cy=\"190\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336\" y=\"204\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"50\" cy=\"190\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34\" y=\"204\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"152.67\" cy=\"190\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147.67\" y=\"207\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"227.33\" cy=\"190\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"223.33\" y=\"207\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "连接 $AF$、$BE$，证明 $\\triangle ADF\\cong\\triangle BCE$（ASA）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "线段 $AF$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "线段 $BE$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的边 $AD=BC$ 及已知相等的角 $\\angle DAF=\\angle CBE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ADF$"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "$\\triangle BCE$，与 $\\triangle ADF$ 全等"
          }
        ]
      }
    ],
    "pitfalls": [
      "把全等三角形的对应顶点写错，例如把 $\\triangle ADF\\cong\\triangle BCE$ 写成 $\\triangle ADF\\cong\\triangle BEC$（顶点 $D$ 对应的直角顶点是 $C$，不是 $E$）。",
      "因为两个三角形有重叠部分，误以为条件不够；其实只需按顺序把各自的边和角列出来即可。"
    ],
    "summary": "在矩形中证两条斜线段相等：把它们分别放进含矩形直角的两个直角三角形中，利用对边相等和直角证全等。"
  },
  "19": {
    "answer": "（1）证明见解析；（2）$AC=\\sqrt{6}$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角分别等于另一个三角形的两个角，那么这两个三角形相似。当两个三角形共用一个顶点、有公共角时，只要再找一对相等的角就够了。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "相似三角形对应边的比相等。列比例式时，按相似符号中对应顶点的顺序写，防止把对应边写反。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ABC=\\angle ACD$",
        "m": "已经给出一对相等的角，再找一对公共角就能证明相似。",
        "at": [
          [
            1,
            "$\\angle ABC=\\angle ACD$（已知）"
          ]
        ]
      },
      {
        "q": "点 $D$ 是 $\\triangle ABC$ 的边 $AB$ 上一点",
        "m": "$\\triangle ABC$ 和 $\\triangle ACD$ 共用顶点 $A$ 且边 $AD$ 在 $AB$ 上，所以 $\\angle A$ 是公共角。",
        "at": [
          [
            1,
            "$\\angle BAC=\\angle CAD$（公共角）"
          ]
        ]
      },
      {
        "q": "$AD=2$，$AB=3$",
        "m": "代入第（1）问相似得到的比例式，就能求出 $AC$。",
        "at": [
          [
            2,
            "$\\dfrac{3}{AC}=\\dfrac{AC}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AC$ 的长",
        "m": "先写出含 $AC$、$AB$、$AD$ 的比例式，再开算术平方根。"
      }
    ],
    "idea": "第（1）问用已知角相等加上公共角 $\\angle A$ 证相似；第（2）问按相似顶点的对应顺序写出比例式求 $AC$。",
    "steps": [
      {
        "title": "（1）找两对相等的角，证明 $\\triangle ABC\\sim\\triangle ACD$",
        "work": [
          "在 $\\triangle ABC$ 和 $\\triangle ACD$ 中：",
          "$\\angle ABC=\\angle ACD$（已知）",
          "$\\angle BAC=\\angle CAD$（公共角）",
          "$\\therefore\\triangle ABC\\sim\\triangle ACD$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\triangle ACD$ 套在 $\\triangle ABC$ 里面，共用 $\\angle A$，配上题目给的一对等角就能直接证相似。"
      },
      {
        "title": "（2）用对应边成比例求 $AC$",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle ACD$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AC}{AD}$（相似三角形的对应边成比例）",
          "$\\dfrac{3}{AC}=\\dfrac{AC}{2}$（代入 $AB=3$，$AD=2$）",
          "$AC^2=3\\times2=6$（交叉相乘）",
          "$\\because AC>0$",
          "$\\therefore AC=\\sqrt{6}$"
        ],
        "why": "按 $\\triangle ABC\\sim\\triangle ACD$ 的字母顺序，$A$ 对 $A$、$B$ 对 $C$、$C$ 对 $D$，所以 $AB$ 对应 $AC$，$AC$ 对应 $AD$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AC=\\sqrt{6}$"
    ],
    "check": "把 $AC=\\sqrt{6}$ 代回比例式：左边 $\\dfrac{AB}{AC}=\\dfrac{3}{\\sqrt{6}}=\\dfrac{\\sqrt{6}}{2}$，右边 $\\dfrac{AC}{AD}=\\dfrac{\\sqrt{6}}{2}$，两边相等，正确。",
    "pitfalls": [
      "不按顶点顺序，错把 $AB$ 和 $AD$ 当成对应边，导致无法求出 $AC$。",
      "由 $AC^2=6$ 忘记线段长度大于 $0$，错写成 $AC=\\pm\\sqrt{6}$。"
    ],
    "summary": "共角型相似（母子相似）：公共角加一对等角证相似，公共边的平方等于所在边上两段（短段与全长）的乘积。"
  },
  "20": {
    "answer": "（1）$k=8$；（2）$x<-4$ 或 $0<x<4$",
    "knowledge": [
      {
        "name": "交点坐标同时满足两个函数表达式",
        "content": "两条图象的交点既在直线上又在双曲线上。先用已知解析式的直线算出交点的纵坐标，再代入双曲线解析式就能求出 $k$。"
      },
      {
        "name": "用图象解函数值大小不等式",
        "content": "“一次函数的值小于反比例函数的值”在图象上就是“直线在双曲线的下方”。用交点的横坐标和 $y$ 轴（$x=0$）把 $x$ 轴分成几段，逐段看哪几段直线在下方。"
      }
    ],
    "keys": [
      {
        "q": "直线 $y=\\frac{1}{2}x$",
        "m": "直线的解析式完全已知，把点 $A$ 的横坐标代入就能算出纵坐标。",
        "at": [
          [
            1,
            "把 $x=4$ 代入 $y=\\dfrac{1}{2}x$"
          ]
        ]
      },
      {
        "q": "点 $A$ 的横坐标为 $4$",
        "m": "先求点 $A$ 坐标得 $k$，再由对称性立刻得到另一交点 $B$ 的横坐标是 $-4$。",
        "at": [
          [
            1,
            "$\\therefore A(4,2)$"
          ],
          [
            2,
            "$\\therefore B(-4,-2)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "一次函数的值小于反比例函数的值",
        "m": "找直线在双曲线下方时对应的 $x$ 的范围，注意不能跨越 $x=0$。"
      }
    ],
    "idea": "第（1）问先由直线求出点 $A$ 坐标，再代入双曲线得 $k$；第（2）问先写出关于原点对称的点 $B$ 坐标，再用 $x=-4$、$x=0$、$x=4$ 把横轴分段，看哪几段直线在双曲线下方。",
    "steps": [
      {
        "title": "（1）求点 $A$ 坐标与 $k$ 的值",
        "work": [
          "$\\because$ 点 $A$ 在直线 $y=\\dfrac{1}{2}x$ 上，且点 $A$ 的横坐标为 $4$",
          "把 $x=4$ 代入 $y=\\dfrac{1}{2}x$，得 $y=\\dfrac{1}{2}\\times4=2$",
          "$\\therefore A(4,2)$",
          "$\\because$ 点 $A(4,2)$ 在双曲线 $y=\\dfrac{k}{x}$ 上",
          "$\\therefore 2=\\dfrac{k}{4}$（把 $x=4$、$y=2$ 代入 $y=\\dfrac{k}{x}$）",
          "$\\therefore k=2\\times4=8$（两边都乘 $4$）"
        ],
        "why": "要求 $k$，必须先知道双曲线上一个点的完整坐标，点 $A$ 的纵坐标只能先从已知直线算出来。"
      },
      {
        "title": "（2）求点 $B$ 坐标，按三线分段读图",
        "work": [
          "$\\because$ 直线 $y=\\dfrac{1}{2}x$ 与双曲线 $y=\\dfrac{8}{x}$ 都关于原点 $O$ 中心对称",
          "$\\therefore$ 交点 $B$ 与点 $A(4,2)$ 关于原点对称",
          "$\\therefore B(-4,-2)$",
          "过点 $B$、$A$ 分别作垂直于 $x$ 轴的直线 $x=-4$、$x=4$（图中蓝色虚线），与 $y$ 轴（$x=0$）一起把横轴分成四段：",
          "当 $x<-4$ 时，直线在双曲线下方（图中左侧淡红色区域），一次函数的值小于反比例函数的值",
          "当 $-4<x<0$ 时，直线在双曲线上方，不满足",
          "当 $0<x<4$ 时，直线在双曲线下方（图中右侧淡红色区域），一次函数的值小于反比例函数的值",
          "当 $x>4$ 时，直线在双曲线上方，不满足",
          "$\\therefore$ 当 $x<-4$ 或 $0<x<4$ 时，一次函数的值小于反比例函数的值"
        ],
        "why": "反比例函数在 $x=0$ 处断开，必须用 $x=-4$、$x=0$、$x=4$ 三条竖线分成四段来逐段观察上下位置，才不会漏写 $0<x<4$ 里的 $x>0$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 当 $x<-4$ 或 $0<x<4$ 时，一次函数的值小于反比例函数的值"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 306.06\"><polygon points=\"27.7,278.36 96.06,278.36 96.06,27.7 27.7,27.7\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"210,278.36 323.94,278.36 323.94,27.7 210,27.7\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"22\" y1=\"153.03\" x2=\"398\" y2=\"153.03\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"284.06\" x2=\"210\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,153.03 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M210,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"96.06\" y1=\"275.52\" x2=\"96.06\" y2=\"30.55\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"323.94\" y1=\"275.52\" x2=\"323.94\" y2=\"30.55\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"261.84,27.82 262.66,29.76 263.47,31.64 264.29,33.46 265.1,35.23 265.92,36.95 266.73,38.62 267.55,40.24 268.37,41.82 269.18,43.35 270,44.84 270.81,46.29 271.63,47.7 272.44,49.08 273.26,50.42 274.07,51.72 274.89,53 275.7,54.24 276.52,55.45 277.33,56.63 278.15,57.78 278.97,58.91 279.78,60.01 280.6,61.08 281.41,62.13 282.23,63.16 283.04,64.16 283.86,65.14 284.67,66.1 285.49,67.04 286.3,67.96 287.12,68.86 287.93,69.74 288.75,70.6 289.57,71.45 290.38,72.28 291.2,73.09 292.01,73.88 292.83,74.66 293.64,75.42 294.46,76.17 295.27,76.91 296.09,77.63 296.9,78.34 297.72,79.03 298.53,79.71 299.35,80.38 300.17,81.04 300.98,81.68 301.8,82.32 302.61,82.94 303.43,83.55 304.24,84.15 305.06,84.74 305.87,85.33 306.69,85.9 307.5,86.46 308.32,87.01 309.13,87.55 309.95,88.09 310.77,88.61 311.58,89.13 312.4,89.64 313.21,90.14 314.03,90.63 314.84,91.12 315.66,91.6 316.47,92.07 317.29,92.53 318.1,92.99 318.92,93.43 319.73,93.88 320.55,94.31 321.37,94.74 322.18,95.17 323,95.58 323.81,96 324.63,96.4 325.44,96.8 326.26,97.2 327.07,97.59 327.89,97.97 328.7,98.35 329.52,98.72 330.33,99.09 331.15,99.45 331.97,99.81 332.78,100.16 333.6,100.51 334.41,100.86 335.23,101.2 336.04,101.53 336.86,101.86 337.67,102.19 338.49,102.51 339.3,102.83 340.12,103.14 340.93,103.46 341.75,103.76 342.56,104.06 343.38,104.36 344.2,104.66 345.01,104.95 345.83,105.24 346.64,105.53 347.46,105.81 348.27,106.09 349.09,106.36 349.9,106.63 350.72,106.9 351.53,107.17 352.35,107.43 353.16,107.69 353.98,107.95 354.8,108.2 355.61,108.45 356.43,108.7 357.24,108.95 358.06,109.19 358.87,109.43 359.69,109.67 360.5,109.9 361.32,110.13 362.13,110.36 362.95,110.59 363.76,110.82 364.58,111.04 365.4,111.26 366.21,111.48 367.03,111.69 367.84,111.91 368.66,112.12 369.47,112.33 370.29,112.53 371.1,112.74 371.92,112.94 372.73,113.14 373.55,113.34 374.36,113.54 375.18,113.73 376,113.93 376.81,114.12 377.63,114.31 378.44,114.49 379.26,114.68 380.07,114.86 380.89,115.05 381.7,115.23 382.52,115.4 383.33,115.58 384.15,115.76 384.96,115.93 385.78,116.1 386.6,116.27 387.41,116.44 388.23,116.61 389.04,116.78 389.86,116.94 390.67,117.1 391.49,117.26 392.3,117.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"27.7,188.64 28.51,188.8 29.33,188.96 30.14,189.12 30.96,189.28 31.77,189.45 32.59,189.62 33.4,189.79 34.22,189.96 35.04,190.13 35.85,190.3 36.67,190.48 37.48,190.66 38.3,190.83 39.11,191.01 39.93,191.2 40.74,191.38 41.56,191.57 42.37,191.75 43.19,191.94 44,192.13 44.82,192.33 45.64,192.52 46.45,192.72 47.27,192.92 48.08,193.12 48.9,193.32 49.71,193.53 50.53,193.73 51.34,193.94 52.16,194.15 52.97,194.37 53.79,194.58 54.6,194.8 55.42,195.02 56.24,195.24 57.05,195.47 57.87,195.7 58.68,195.93 59.5,196.16 60.31,196.39 61.13,196.63 61.94,196.87 62.76,197.11 63.57,197.36 64.39,197.61 65.2,197.86 66.02,198.11 66.84,198.37 67.65,198.63 68.47,198.89 69.28,199.16 70.1,199.43 70.91,199.7 71.73,199.97 72.54,200.25 73.36,200.53 74.17,200.82 74.99,201.11 75.8,201.4 76.62,201.7 77.44,202 78.25,202.3 79.07,202.61 79.88,202.92 80.7,203.23 81.51,203.55 82.33,203.87 83.14,204.2 83.96,204.53 84.77,204.87 85.59,205.2 86.4,205.55 87.22,205.9 88.03,206.25 88.85,206.61 89.67,206.97 90.48,207.34 91.3,207.71 92.11,208.09 92.93,208.48 93.74,208.86 94.56,209.26 95.37,209.66 96.19,210.06 97,210.48 97.82,210.89 98.63,211.32 99.45,211.75 100.27,212.18 101.08,212.63 101.9,213.08 102.71,213.53 103.53,214 104.34,214.47 105.16,214.94 105.97,215.43 106.79,215.92 107.6,216.42 108.42,216.93 109.23,217.45 110.05,217.97 110.87,218.51 111.68,219.05 112.5,219.6 113.31,220.16 114.13,220.74 114.94,221.32 115.76,221.91 116.57,222.51 117.39,223.12 118.2,223.74 119.02,224.38 119.83,225.02 120.65,225.68 121.47,226.35 122.28,227.03 123.1,227.72 123.91,228.43 124.73,229.15 125.54,229.89 126.36,230.64 127.17,231.4 127.99,232.18 128.8,232.97 129.62,233.78 130.43,234.61 131.25,235.46 132.07,236.32 132.88,237.2 133.7,238.1 134.51,239.02 135.33,239.96 136.14,240.92 136.96,241.9 137.77,242.9 138.59,243.93 139.4,244.98 140.22,246.05 141.03,247.15 141.85,248.28 142.67,249.43 143.48,250.61 144.3,251.82 145.11,253.06 145.93,254.34 146.74,255.64 147.56,256.98 148.37,258.36 149.19,259.77 150,261.22 150.82,262.71 151.63,264.24 152.45,265.82 153.27,267.44 154.08,269.11 154.9,270.83 155.71,272.6 156.53,274.42 157.34,276.3 158.16,278.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.7\" y1=\"244.18\" x2=\"392.3\" y2=\"61.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"171.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"218\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"193\" y=\"147.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"100.1\" y=\"147.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">−4</text><text x=\"328.9\" y=\"168.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">4</text><text x=\"61.9\" y=\"53.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">x &lt; −4</text><text x=\"267.0\" y=\"252.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">0 &lt; x &lt; 4</text><circle cx=\"323.94\" cy=\"96.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"329.94\" y=\"85.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"96.06\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"78\" y=\"231\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text></svg>",
        "caption": "用 $x=-4$、$x=0$、$x=4$ 分成四段，找出直线位于双曲线下方的区域",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "过两交点的分界线 $x=-4$ 与 $x=4$"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "直线在双曲线下方的范围：$x<-4$ 与 $0<x<4$"
          }
        ]
      }
    ],
    "check": "各段取一个数代入检验：$x=-8$ 时直线值 $-4<$ 双曲线值 $-1$（成立）；$x=-2$ 时 $-1>-4$（不成立）；$x=2$ 时 $1<4$（成立）；$x=8$ 时 $4>1$（不成立），结果无误。",
    "pitfalls": [
      "只看交点横坐标，忘记 $y$ 轴（$x=0$）是反比例函数的断口，把 $0<x<4$ 错写成 $x<4$。",
      "题目问的是“小于”，没有“小于或等于”，结果里不能带等号。"
    ],
    "summary": "看图比较一次函数与反比例函数大小：用两交点的竖直线和 $y$ 轴分成四段，记住“上方的大、下方的小”，逐段读出 $x$ 的范围。"
  },
  "21": {
    "answer": "（1）$y=\\dfrac{120}{x}\\ (0<x\\le 100)$；（2）花圃至少需要围栏 $38$ 米",
    "knowledge": [
      {
        "name": "实际问题中的反比例函数及自变量取值范围",
        "content": "当长方形面积 $S$ 固定时，一边长 $y$ 与另一边长 $x$ 满足 $y=\\dfrac{S}{x}$。写自变量取值范围时，既要满足长度大于 $0$，又要满足不超过墙可利用的最大长度。"
      },
      {
        "name": "分类讨论求最少材料",
        "content": "题目只说“长是宽的 $7.5$ 倍”，没说靠墙的一边是长还是宽，因此要分“靠墙边 $x$ 是长”和“靠墙边 $x$ 是宽”两种情况分别算围栏总长，再比较大小。"
      }
    ],
    "keys": [
      {
        "q": "可利用的最大长度为 $100\\text{m}$",
        "m": "与墙平行的一边长 $x$ 不能超过 $100$，且长度必须大于 $0$，所以 $0<x\\le100$。",
        "at": [
          [
            1,
            "$\\because$ 墙可利用的最大长度为 $100\\text{m}$"
          ]
        ]
      },
      {
        "q": "面积为 $120\\text{m}^2$",
        "m": "长方形面积等于相邻两边之积，即 $xy=120$。",
        "at": [
          [
            1,
            "$\\because$ 长方形花圃的面积为 $120\\text{m}^2$"
          ]
        ]
      },
      {
        "q": "长是宽的 $7.5$ 倍",
        "m": "没指明 $x$ 和 $y$ 谁是长、谁是宽，需要分 $x=7.5y$ 和 $y=7.5x$ 两种情况讨论。",
        "at": [
          [
            2,
            "情况一：靠墙一边 $x$ 是长，$y$ 是宽，即 $x=7.5y$"
          ],
          [
            2,
            "情况二：垂直于墙的一边 $y$ 是长，$x$ 是宽，即 $y=7.5x$"
          ]
        ]
      },
      {
        "q": "至少需要围栏多少米",
        "m": "围栏只围三面，总长是 $x+2y$；算出两种情况的围栏长后取较小的那个。",
        "at": [
          [
            2,
            "比较两种情况：$38<64$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $y$ 关于 $x$ 的函数表达式，并指出自变量的取值范围",
        "m": "写出 $y=\\dfrac{120}{x}$ 并附带 $0<x\\le100$。"
      }
    ],
    "idea": "第（1）问由面积 $xy=120$ 写出 $y=\\dfrac{120}{x}$，结合墙长上限写出 $0<x\\le100$；第（2）问分“靠墙边为长”和“靠墙边为宽”两种情况算出围栏长 $x+2y$，取最小值。",
    "steps": [
      {
        "title": "（1）求函数表达式和自变量取值范围",
        "work": [
          "$\\because$ 长方形花圃的面积为 $120\\text{m}^2$，相邻两边长分别为 $x\\text{m}$ 和 $y\\text{m}$",
          "$\\therefore xy=120$（长方形的面积等于相邻两边的乘积）",
          "$\\therefore y=\\dfrac{120}{x}$（两边都除以 $x$）",
          "$\\because$ 墙可利用的最大长度为 $100\\text{m}$，且边长必须大于 $0$",
          "$\\therefore$ 自变量 $x$ 的取值范围是 $0<x\\le100$"
        ],
        "why": "靠墙一边的长度既要大于 $0$ 又不能超过墙长 $100\\text{m}$，两部分一起组成自变量的范围。"
      },
      {
        "title": "（2）分两种情况求围栏总长并比较",
        "work": [
          "花圃一面靠墙，三面用围栏，围栏总长为 $(x+2y)\\text{m}$",
          "情况一：靠墙一边 $x$ 是长，$y$ 是宽，即 $x=7.5y$（图中左图红色围栏、绿色花圃区域）",
          "代入 $xy=120$，得 $7.5y\\cdot y=120$",
          "$y^2=16$（两边都除以 $7.5$）",
          "$\\because y>0$，$\\therefore y=4$，$x=7.5\\times4=30$",
          "$\\because 0<30\\le100$，满足墙长要求",
          "此时围栏总长为 $x+2y=30+2\\times4=38$（$\\text{m}$）",
          "情况二：垂直于墙的一边 $y$ 是长，$x$ 是宽，即 $y=7.5x$（图中右图蓝色围栏、橙色花圃区域）",
          "代入 $xy=120$，得 $x\\cdot7.5x=120$",
          "$x^2=16$（两边都除以 $7.5$）",
          "$\\because x>0$，$\\therefore x=4$，$y=7.5\\times4=30$",
          "$\\because 0<4\\le100$，也满足墙长要求",
          "此时围栏总长为 $x+2y=4+2\\times30=64$（$\\text{m}$）",
          "比较两种情况：$38<64$",
          "答：花圃至少需要围栏 $38$ 米"
        ],
        "why": "靠墙的边不用围栏，把较长的 $30\\text{m}$ 放在靠墙的位置，只需要围一条长和两条宽，最省围栏；但为了严密，两种摆放都要验证墙长并比较。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "答：花圃至少需要围栏 $38$ 米"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 287.4\"><polygon points=\"44.26,74.98 238.3,74.98 238.3,49.11 44.26,49.11\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"332.09,243.15 357.96,243.15 357.96,49.11 332.09,49.11\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"31.32\" y1=\"49.11\" x2=\"251.23\" y2=\"49.11\" stroke=\"#1f2937\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"37.79\" y1=\"49.11\" x2=\"45.87\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.34\" y1=\"49.11\" x2=\"60.43\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.89\" y1=\"49.11\" x2=\"74.98\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"81.45\" y1=\"49.11\" x2=\"89.53\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"96\" y1=\"49.11\" x2=\"104.09\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"110.55\" y1=\"49.11\" x2=\"118.64\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.11\" y1=\"49.11\" x2=\"133.19\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.66\" y1=\"49.11\" x2=\"147.74\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"154.21\" y1=\"49.11\" x2=\"162.3\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.77\" y1=\"49.11\" x2=\"176.85\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.32\" y1=\"49.11\" x2=\"191.4\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"197.87\" y1=\"49.11\" x2=\"205.96\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.43\" y1=\"49.11\" x2=\"220.51\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.98\" y1=\"49.11\" x2=\"235.06\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"241.53\" y1=\"49.11\" x2=\"249.62\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"44.26,49.11 44.26,74.98 238.3,74.98 238.3,49.11\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"315.91\" y1=\"49.11\" x2=\"374.13\" y2=\"49.11\" stroke=\"#1f2937\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"319.15\" y1=\"49.11\" x2=\"327.23\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"333.7\" y1=\"49.11\" x2=\"341.79\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"348.26\" y1=\"49.11\" x2=\"356.34\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"362.81\" y1=\"49.11\" x2=\"370.89\" y2=\"39.4\" stroke=\"#1f2937\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"332.09,49.11 332.09,243.15 357.96,243.15 357.96,49.11\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"141.3\" y=\"91.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">x = 30 m</text><text x=\"244.3\" y=\"66.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">y = 4 m</text><text x=\"141.3\" y=\"110.6\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">情况一：围栏长 38 m</text><text x=\"141.3\" y=\"31.3\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">墙</text><text x=\"345.0\" y=\"259.1\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">x = 4 m</text><text x=\"324.1\" y=\"150.1\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"end\">y = 30 m</text><text x=\"345.0\" y=\"31.3\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">墙</text><text x=\"319.1\" y=\"202.7\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"end\">情况二：围栏长 64 m</text></svg>",
        "caption": "长是宽的 $7.5$ 倍时的两种靠墙围法（均按 $30:4$ 实比例绘制）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "情况一围栏：$x=30\\text{m}$、$y=4\\text{m}$，围栏总长 $38\\text{m}$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "情况一花圃区域（更省围栏）"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "情况二围栏：$x=4\\text{m}$、$y=30\\text{m}$，围栏总长 $64\\text{m}$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "情况二花圃区域"
          }
        ]
      }
    ],
    "check": "验算面积与倍数：$30\\times4=120\\text{m}^2$，$30\\div4=7.5$，三边围栏 $30+4+4=38\\text{m}$，且 $30\\le100$，所有条件全部满足。",
    "pitfalls": [
      "第（1）问漏写“$0<$”只写 $x\\le100$，或者把“$\\le$”错写成“$<$”。",
      "第（2）问把围栏算成四条边 $2x+2y=68\\text{m}$，忘了靠墙的一面不需要围栏。"
    ],
    "summary": "靠墙围长方形问题：围栏只算三面（$x+2y$），墙长上限决定 $x$ 的最大值；没指明长和宽位置时分两种情况讨论。"
  },
  "22": {
    "answer": "（1）作图见图解，$A_1(-2,2)$，$B_1(-4,0)$，$C_1(0,1)$；（2）作图见图解，$A_2(4,-4)$，$B_2(8,0)$，$C_2(0,-2)$；（3）$(6,-2)$",
    "knowledge": [
      {
        "name": "平面直角坐标系中点的平移规律",
        "content": "图形向左平移 $a$ 个单位长度，图形上每个点的横坐标都减 $a$，纵坐标不变。画平移图形时，先把三个顶点的坐标算出来再描点连线。"
      },
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心，相似比为 $k$：新图形与原图形在原点同侧时，各点横、纵坐标都乘 $k$；在原点异侧时，都乘 $-k$。题目要求画在给定方格纸内时，要检查哪种情况不出格。"
      },
      {
        "name": "线段中点的坐标公式",
        "content": "若点 $A(x_1,y_1)$、$B(x_2,y_2)$，则线段 $AB$ 的中点坐标为 $\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)$。"
      }
    ],
    "keys": [
      {
        "q": "点 $B$ 的坐标为 $(1, 0)$",
        "m": "以 $B(1,0)$ 和原点 $O$ 为参照，在网格里数出 $A(3,2)$ 和 $C(5,1)$ 的坐标。",
        "at": [
          [
            1,
            "由题图网格读出 $A(3,2)$，$B(1,0)$，$C(5,1)$"
          ]
        ]
      },
      {
        "q": "向左平移 $5$ 个单位长度",
        "m": "把 $A$、$B$、$C$ 的横坐标都减 $5$，纵坐标不变，得到 $A_1$、$B_1$、$C_1$。",
        "at": [
          [
            1,
            "各点横坐标减 $5$，纵坐标不变"
          ]
        ]
      },
      {
        "q": "以点 $O$ 为位似中心，将 $\\triangle A_1B_1C_1$ 放大到两倍",
        "m": "各点横、纵坐标同时乘 $2$ 或同时乘 $-2$。",
        "at": [
          [
            2,
            "相似比为 $2$，位似中心为原点 $O$"
          ]
        ]
      },
      {
        "q": "在所给的方格纸中画出 $\\triangle A_2B_2C_2$",
        "m": "方格纸左侧只画到 $x=-4$，同侧乘 $2$ 会把 $B_1(-4,0)$ 变到 $(-8,0)$ 超出网格，所以只能画在原点异侧（坐标乘 $-2$）。",
        "at": [
          [
            2,
            "所给方格纸 $x$ 轴左侧只到 $x=-4$"
          ]
        ]
      },
      {
        "q": "点 $M$ 是 $AB$ 的中点",
        "m": "先算 $M$ 的坐标，再按（1）（2）两次变换的规则算出 $M_2$。",
        "at": [
          [
            3,
            "$\\because$ 点 $M$ 是 $AB$ 的中点"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$M$ 的对应点 $M_2$ 的坐标",
        "m": "按先横坐标减 $5$、再横纵坐标同乘 $-2$ 的顺序算出 $M_2$。"
      }
    ],
    "idea": "先从网格读出 $A$、$B$、$C$ 坐标；第（1）问横坐标减 $5$ 描点连线；第（2）问由方格纸边界确定取原点异侧（坐标乘 $-2$）描点连线；第（3）问对 $AB$ 中点 $M$ 依次做两次变换。",
    "steps": [
      {
        "title": "（1）求平移后顶点坐标并画 $\\triangle A_1B_1C_1$",
        "work": [
          "由题图网格读出 $A(3,2)$，$B(1,0)$，$C(5,1)$",
          "将 $\\triangle ABC$ 向左平移 $5$ 个单位长度，各点横坐标减 $5$，纵坐标不变：",
          "$A_1(3-5,\\ 2)$，即 $A_1(-2,2)$",
          "$B_1(1-5,\\ 0)$，即 $B_1(-4,0)$",
          "$C_1(5-5,\\ 1)$，即 $C_1(0,1)$",
          "在网格中描出 $A_1$、$B_1$、$C_1$，顺次连接得到 $\\triangle A_1B_1C_1$（图中蓝色三角形）"
        ],
        "why": "先算出三个新顶点的准确坐标再描点，比一格一格数不容易出错。"
      },
      {
        "title": "（2）确定位似方向，求坐标并画 $\\triangle A_2B_2C_2$",
        "work": [
          "相似比为 $2$，位似中心为原点 $O$，若画在同侧（坐标乘 $2$），点 $B_1(-4,0)$ 的对应点是 $(-8,0)$",
          "$\\because$ 所给方格纸 $x$ 轴左侧只到 $x=-4$，点 $(-8,0)$ 超出方格纸范围",
          "$\\therefore$ 只能在原点 $O$ 的异侧作位似图形，将 $\\triangle A_1B_1C_1$ 各顶点的横、纵坐标都乘 $-2$：",
          "$A_2((-2)\\times(-2),\\ 2\\times(-2))$，即 $A_2(4,-4)$",
          "$B_2((-4)\\times(-2),\\ 0\\times(-2))$，即 $B_2(8,0)$",
          "$C_2(0\\times(-2),\\ 1\\times(-2))$，即 $C_2(0,-2)$",
          "三个点均在方格纸内（横坐标范围 $-4$～$9$，纵坐标范围 $-5$～$4$），描点顺次连接得到 $\\triangle A_2B_2C_2$（图中红色三角形）"
        ],
        "why": "“在所给的方格纸中画出”限制了只能取不出格的异侧位似，画出对应点连线（图中绿色虚线）都经过原点 $O$，可直观检验。"
      },
      {
        "title": "（3）求点 $M_2$ 的坐标",
        "work": [
          "$\\because$ 点 $M$ 是 $AB$ 的中点，$A(3,2)$，$B(1,0)$",
          "$\\therefore M\\left(\\dfrac{3+1}{2},\\ \\dfrac{2+0}{2}\\right)$，即 $M(2,1)$（中点坐标公式）",
          "经过（1）向左平移 $5$ 个单位长度，横坐标减 $5$，得 $M_1(2-5,\\ 1)$，即 $M_1(-3,1)$",
          "经过（2）异侧位似变换，横、纵坐标都乘 $-2$，得 $M_2((-3)\\times(-2),\\ 1\\times(-2))$，即 $M_2(6,-2)$"
        ],
        "why": "图形上每个点经历的变换规律完全相同，对中点 $M$ 按同样两步计算即可。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "即 $M_2(6,-2)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 320.56\"><line x1=\"36.7\" y1=\"289.4\" x2=\"36.7\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"64.4\" y1=\"289.4\" x2=\"64.4\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"92.2\" y1=\"289.4\" x2=\"92.2\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"120.0\" y1=\"289.4\" x2=\"120.0\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"147.8\" y1=\"289.4\" x2=\"147.8\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"175.6\" y1=\"289.4\" x2=\"175.6\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"203.3\" y1=\"289.4\" x2=\"203.3\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"231.1\" y1=\"289.4\" x2=\"231.1\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"258.9\" y1=\"289.4\" x2=\"258.9\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"286.7\" y1=\"289.4\" x2=\"286.7\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"314.4\" y1=\"289.4\" x2=\"314.4\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"342.2\" y1=\"289.4\" x2=\"342.2\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"370.0\" y1=\"289.4\" x2=\"370.0\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"397.8\" y1=\"289.4\" x2=\"397.8\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"289.4\" x2=\"397.8\" y2=\"289.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"261.7\" x2=\"397.8\" y2=\"261.7\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"233.9\" x2=\"397.8\" y2=\"233.9\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"206.1\" x2=\"397.8\" y2=\"206.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"178.3\" x2=\"397.8\" y2=\"178.3\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"150.6\" x2=\"397.8\" y2=\"150.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"122.8\" x2=\"397.8\" y2=\"122.8\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"95.0\" x2=\"397.8\" y2=\"95.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"67.2\" x2=\"397.8\" y2=\"67.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"36.7\" y1=\"39.4\" x2=\"397.8\" y2=\"39.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><polygon points=\"92.22,95 36.67,150.56 147.78,122.78\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"258.89,261.67 370,150.56 147.78,206.11\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"20\" y1=\"150.56\" x2=\"420\" y2=\"150.56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"147.78\" y1=\"300.56\" x2=\"147.78\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M420,150.56 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M147.78,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"231.11,95 175.56,150.56 286.67,122.78\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"92.22,95 36.67,150.56 147.78,122.78\" stroke=\"#2563eb\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258.89,261.67 370,150.56 147.78,206.11\" stroke=\"#e11d48\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"92.22\" y1=\"95\" x2=\"258.89\" y2=\"261.67\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.44\" y1=\"122.78\" x2=\"314.44\" y2=\"206.11\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"416\" y=\"168.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"155.78\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"133.78\" y=\"166.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"231.11\" cy=\"95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"227.11\" y=\"87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"175.56\" cy=\"150.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.56\" y=\"144.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"286.67\" cy=\"122.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.67\" y=\"118.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"203.33\" cy=\"122.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"187.33\" y=\"117.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"92.22\" cy=\"95\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"84.22\" y=\"87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"36.67\" cy=\"150.56\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"28.67\" y=\"168.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"147.78\" cy=\"122.78\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"153.78\" y=\"114.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"64.44\" cy=\"122.78\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"38.44\" y=\"120.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"258.89\" cy=\"261.67\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"250.89\" y=\"279.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"370\" cy=\"150.56\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"374\" y=\"168.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"147.78\" cy=\"206.11\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"125.78\" y=\"212.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"314.44\" cy=\"206.11\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"321.44\" y=\"217.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "平移后的 $\\triangle A_1B_1C_1$、异侧位似后的 $\\triangle A_2B_2C_2$ 及中点 $M$ 的两次变换",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "第（1）问向左平移 $5$ 个单位得到的 $\\triangle A_1B_1C_1$ 及 $M_1$"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "第（2）问以 $O$ 为位似中心异侧放大 $2$ 倍得到的 $\\triangle A_2B_2C_2$ 及 $M_2$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "对应点连线 $A_1A_2$、$M_1M_2$，均经过位似中心 $O$"
          }
        ]
      }
    ],
    "check": "用 $A_2B_2$ 的中点直接验第（3）问：$A_2(4,-4)$、$B_2(8,0)$ 的中点为 $\\left(\\dfrac{4+8}{2},\\ \\dfrac{-4+0}{2}\\right)=(6,-2)$，与 $M_2(6,-2)$ 完全相同。",
    "pitfalls": [
      "第（2）问忽略“在所给的方格纸中”这一限制，去算同侧坐标 $(-4,4)$、$(-8,0)$、$(0,2)$，导致画不进网格且第（3）问错填 $(-6,2)$。",
      "第（3）问漏做第（1）步平移，直接把 $M(2,1)$ 乘 $-2$ 错填 $(-4,-2)$。"
    ],
    "summary": "网格作图先算顶点坐标再描点：左右平移只改横坐标；以原点为位似中心时，看网格范围确定同侧（乘 $k$）还是异侧（乘 $-k$）。"
  },
  "23": {
    "answer": "（1）该品牌头盔销售量的月增长率为 $20\\%$；（2）实际售价应定为 $50$ 元/个",
    "knowledge": [
      {
        "name": "平均增长率方程模型",
        "content": "如果起始量是 $a$，连续两次增长的增长率都是 $x$，最终量是 $b$，那么满足 $a(1+x)^2=b$。增长率通常大于 $0$，解出的负数根要舍去。"
      },
      {
        "name": "商品销售利润方程模型",
        "content": "总利润 $=$ 单个利润 $\\times$ 销售量；单个利润 $=$ 售价 $-$ 进价。当售价变动引起销量同步变动时，先分别用未知数表示出单个利润和销量，再相乘列一元二次方程。"
      }
    ],
    "keys": [
      {
        "q": "$4$ 月份销售 $150$ 个，$6$ 月份销售 $216$ 个",
        "m": "从 $4$ 月到 $6$ 月经过 $5$ 月、$6$ 月两次增长，所以指数是 $2$，列出 $150(1+x)^2=216$。",
        "at": [
          [
            1,
            "$150(1+x)^2=216$"
          ]
        ]
      },
      {
        "q": "进价为 $30$ 元/个",
        "m": "设实际售价为 $y$ 元/个，每个头盔的利润就是 $(y-30)$ 元。",
        "at": [
          [
            2,
            "每个头盔的利润为 $(y-30)$ 元"
          ]
        ]
      },
      {
        "q": "当售价为 $40$ 元/个时，月销售量为 $600$ 个，若在此基础上售价每上涨 $1$ 元/个，则月销售量将减少 $10$ 个",
        "m": "涨价 $(y-40)$ 元，销量减少 $10(y-40)$ 个，月销量为 $[600-10(y-40)]$ 个。",
        "at": [
          [
            2,
            "月销售量为 $600-10(y-40)=(1000-10y)$ 个"
          ]
        ]
      },
      {
        "q": "月销售利润达到 $10000$ 元",
        "m": "把单个利润乘月销量等于 $10000$ 列方程。",
        "at": [
          [
            2,
            "$(y-30)(1000-10y)=10000$"
          ]
        ]
      },
      {
        "q": "尽可能让顾客得到实惠",
        "m": "方程解出两个售价时，选较便宜的那个价格。",
        "at": [
          [
            3,
            "$\\because$ 要尽可能让顾客得到实惠"
          ]
        ]
      },
      {
        "goal": true,
        "q": "实际售价应定为多少元/个",
        "m": "舍去较高售价，写出最终的定价并作答。"
      }
    ],
    "idea": "第（1）问用两次增长模型列方程直接开平方；第（2）问设实际售价为 $y$ 元/个，写出单个利润与月销量相乘等于 $10000$，解方程后按“让顾客得到实惠”选较低售价。",
    "steps": [
      {
        "title": "（1）列增长率方程求解",
        "work": [
          "设该品牌头盔销售量的月增长率为 $x$",
          "$4$ 月到 $6$ 月经过两次增长，由题意得 $150(1+x)^2=216$",
          "$(1+x)^2=\\dfrac{216}{150}=1.44$（两边都除以 $150$）",
          "$1+x=1.2$ 或 $1+x=-1.2$（$1.44$ 的平方根是 $1.2$ 和 $-1.2$）",
          "$x_1=0.2=20\\%$，$x_2=-2.2$",
          "$\\because$ 销售量在增长，增长率不能小于 $0$",
          "$\\therefore x_2=-2.2$ 舍去，取 $x=20\\%$",
          "答：该品牌头盔销售量的月增长率为 $20\\%$"
        ],
        "why": "先除以 $150$ 变成 $(1+x)^2=1.44$，直接开平方比把括号展开快得多。"
      },
      {
        "title": "（2）设实际售价，列利润方程",
        "work": [
          "设该品牌头盔的实际售价应定为 $y$ 元/个",
          "每个头盔的利润为 $(y-30)$ 元（售价减进价）",
          "售价比 $40$ 元上涨了 $(y-40)$ 元，月销售量为 $600-10(y-40)=(1000-10y)$ 个",
          "由“月销售利润 $=$ 单个利润 $\\times$ 月销售量 $=10000$ 元”，得：",
          "$(y-30)(1000-10y)=10000$"
        ],
        "why": "把“涨价多少元”写成 $y-40$，就能一次性把月销售量用 $y$ 表达清楚。"
      },
      {
        "title": "（2）解方程并根据题意取舍",
        "work": [
          "$(y-30)(100-y)=1000$（两边都除以 $10$）",
          "$100y-y^2-3000+30y=1000$（展开左边）",
          "$-y^2+130y-4000=0$（移项、合并同类项）",
          "$y^2-130y+4000=0$（两边都乘 $-1$）",
          "$(y-50)(y-80)=0$（因式分解：$50\\times80=4000$，$50+80=130$）",
          "$y_1=50$，$y_2=80$",
          "$\\because$ 要尽可能让顾客得到实惠，售价应尽量低",
          "$\\therefore$ 舍去 $y_2=80$，取 $y=50$",
          "答：该品牌头盔的实际售价应定为 $50$ 元/个"
        ],
        "why": "先两边除以 $10$ 把数字缩小，再因式分解不容易算错；最后不能忘掉按“让顾客得到实惠”舍去 $80$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "答：该品牌头盔的实际售价应定为 $50$ 元/个"
    ],
    "check": "第（1）问：$5$ 月销售 $150\\times1.2=180$ 个，$6$ 月销售 $180\\times1.2=216$ 个，正确。第（2）问：售价 $50$ 元时，单件利润 $50-30=20$ 元，比 $40$ 元涨了 $10$ 元，销量减少 $10\\times10=100$ 个，销量为 $500$ 个，总利润 $20\\times500=10000$ 元，正确。",
    "pitfalls": [
      "第（1）问忘记从 $4$ 月到 $6$ 月是增长两次，错列成 $150(1+2x)=216$。",
      "第（2）问设涨价 $a$ 元算出 $a=10$ 后，忘记加回原来的售价 $40$ 元，错答成 $10$ 元/个。",
      "第（2）问解出 $50$ 和 $80$ 后没有按“让顾客得到实惠”舍去 $80$。"
    ],
    "summary": "应用题列一元二次方程：两次增长用 $a(1+x)^2=b$，利润问题用“单利 $\\times$ 销量 $=$ 总利”，解出两根后务必按题目限制条件取舍并作答。"
  },
  "24": {
    "answer": "（1）$11.3$；（2）旗杆高度为 $12\\text{m}$；（3）雕塑高度约为 $29\\text{m}$",
    "knowledge": [
      {
        "name": "利用相似三角形测高",
        "content": "同一时刻太阳光平行，物高与影长构成相似直角三角形；平面镜反射时入射角等于反射角，视线与地面夹角相等也构成相似直角三角形；标高线与雕塑都垂直于同一水平线，共锐角同样构成相似直角三角形。通过相似比可以把测不到的高度转化成能测到的水平距离。"
      }
    ],
    "keys": [
      {
        "q": "影长 $EF$ 恰好等于自己的身高 $DE$",
        "m": "同一时刻物高与影长成正比，小张的身高等于影长，说明旗杆的高度也等于旗杆的影长。",
        "at": [
          [
            1,
            "$\\because DE=EF$"
          ]
        ]
      },
      {
        "q": "$DE=1.5\\text{m}$，小李到镜面距离 $EC=2\\text{m}$，镜面到旗杆的距离 $CB=16\\text{m}$",
        "m": "利用镜面反射证出 $\\triangle DEC\\sim\\triangle ABC$ 后，代入这三个数就能求出 $AB$。",
        "at": [
          [
            2,
            "$\\dfrac{1.5}{AB}=\\dfrac{2}{16}$"
          ]
        ]
      },
      {
        "q": "与雕塑底部 $B$ 处于同一水平线的 $D$，$G$ 两点",
        "m": "$D'$、$G'$、$D$、$G$、$B$ 在同一条水平直线上，且 $AB$ 垂直于这条水平线，所以算出的 $AB$ 就是雕塑全高，不需要再加人身高。",
        "at": [
          [
            3,
            "$\\because$ 点 $D'$、$G'$、$D$、$G$、$B$ 在同一水平线上"
          ]
        ]
      },
      {
        "q": "$CG=1.8\\text{m}$，$DG=1.5\\text{m}$",
        "m": "在第一次测量的相似三角形 $\\triangle DGC\\sim\\triangle DBA$ 中，用 $AB$ 表示出 $DB$。",
        "at": [
          [
            3,
            "$\\dfrac{1.8}{AB}=\\dfrac{1.5}{DB}$"
          ]
        ]
      },
      {
        "q": "后移 $24\\text{m}$ 到 $D'$ 处，采用同样方法，测得 $C'G'=1.2\\text{m}$，$D'G'=2\\text{m}$",
        "m": "在第二次测量的相似三角形中用 $AB$ 表示出 $D'B$，再结合 $D'B-DB=D'D=24$ 列方程求 $AB$。",
        "at": [
          [
            4,
            "$\\dfrac{1.2}{AB}=\\dfrac{2}{D'B}$"
          ],
          [
            4,
            "$\\because D'B-DB=D'D=24$"
          ]
        ]
      },
      {
        "q": "结果精确到 $1\\text{m}$",
        "m": "算出小数后要按四舍五入保留到整数米。",
        "at": [
          [
            4,
            "$AB=24\\times\\dfrac{6}{5}=28.8\\approx 29$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求雕塑高度",
        "m": "用两次测量的水平距离差 $24\\text{m}$ 求出 $AB$ 并四舍五入。"
      }
    ],
    "idea": "三问全部用直角三角形相似测高：第（1）问用太阳光平行，第（2）问用镜面反射角等于入射角，第（3）问用两次相似分别把 $DB$ 和 $D'B$ 用雕塑高 $AB$ 表示，再用 $D'B-DB=24$ 求解。",
    "steps": [
      {
        "title": "（1）利用同一时刻物高与影长成比例求旗杆高",
        "work": [
          "在题图 1 中，$\\because$ 太阳光线平行，$\\therefore DF\\parallel AC$",
          "$\\therefore\\angle DFE=\\angle ACB$（两直线平行，同位角相等）",
          "$\\because$ 小张和旗杆都垂直于地面，$\\therefore\\angle DEF=\\angle ABC=90^\\circ$",
          "$\\therefore\\triangle DEF\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DE}{AB}=\\dfrac{EF}{BC}$（相似三角形的对应边成比例）",
          "$\\because DE=EF$，$BC=11.3\\text{m}$",
          "$\\therefore AB=BC=11.3$（$\\text{m}$）"
        ],
        "why": "太阳光近似看作平行光，人和影、旗杆和影构成两个相似直角三角形。"
      },
      {
        "title": "（2）利用镜面反射证相似求旗杆高",
        "work": [
          "在题图 2 中，$\\because$ 人和旗杆都垂直于水平地面",
          "$\\therefore\\angle DEC=\\angle ABC=90^\\circ$（垂直的定义）",
          "由光的反射规律（反射角等于入射角，等角的余角相等），得 $\\angle DCE=\\angle ACB$",
          "$\\therefore\\triangle DEC\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DE}{AB}=\\dfrac{EC}{BC}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.5}{AB}=\\dfrac{2}{16}$（代入 $DE=1.5$，$EC=2$，$BC=16$）",
          "$2AB=1.5\\times16=24$（交叉相乘）",
          "$AB=12$（$\\text{m}$）（两边都除以 $2$）",
          "答：旗杆高度为 $12\\text{m}$"
        ],
        "why": "镜子前后的入射光线、反射光线与地面夹角相等，加上两个直角，刚好构成相似三角形。"
      },
      {
        "title": "（3）用第一次测量把 $DB$ 表示成 $AB$ 的式子",
        "work": [
          "在题图 6 中，$\\because$ 点 $D'$、$G'$、$D$、$G$、$B$ 在同一水平线上，标高线 $CG$、$C'G'$ 和雕塑 $AB$ 都垂直于水平地面",
          "$\\therefore\\angle DGC=\\angle D'G'C'=\\angle DBA=90^\\circ$（垂直的定义）",
          "在 $\\triangle DGC$ 和 $\\triangle DBA$ 中，$\\angle DGC=\\angle DBA=90^\\circ$，$\\angle GDC=\\angle BDA$（公共角）",
          "$\\therefore\\triangle DGC\\sim\\triangle DBA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CG}{AB}=\\dfrac{DG}{DB}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.8}{AB}=\\dfrac{1.5}{DB}$（代入 $CG=1.8$，$DG=1.5$）",
          "$1.8DB=1.5AB$（交叉相乘）",
          "$DB=\\dfrac{1.5}{1.8}AB=\\dfrac{5}{6}AB$（两边都除以 $1.8$ 并约分）"
        ],
        "why": "观测点 $D$ 到雕塑底部的水平距离 $DB$ 没法直接量，先把它用要求的 $AB$ 表示出来。"
      },
      {
        "title": "（3）用第二次测量和后移距离 $24\\text{m}$ 求 $AB$",
        "work": [
          "在 $\\triangle D'G'C'$ 和 $\\triangle D'BA$ 中，$\\angle D'G'C'=\\angle D'BA=90^\\circ$，$\\angle G'D'C'=\\angle BD'A$（公共角）",
          "$\\therefore\\triangle D'G'C'\\sim\\triangle D'BA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{C'G'}{AB}=\\dfrac{D'G'}{D'B}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.2}{AB}=\\dfrac{2}{D'B}$（代入 $C'G'=1.2$，$D'G'=2$）",
          "$1.2D'B=2AB$（交叉相乘）",
          "$D'B=\\dfrac{2}{1.2}AB=\\dfrac{5}{3}AB$（两边都除以 $1.2$ 并约分）",
          "$\\because D'B-DB=D'D=24$",
          "$\\therefore\\dfrac{5}{3}AB-\\dfrac{5}{6}AB=24$",
          "$\\dfrac{5}{6}AB=24$（合并同类项：$\\dfrac{10}{6}-\\dfrac{5}{6}=\\dfrac{5}{6}$）",
          "$AB=24\\times\\dfrac{6}{5}=28.8\\approx 29$（$\\text{m}$）（两边都乘 $\\dfrac{6}{5}$，四舍五入精确到 $1\\text{m}$）",
          "答：雕塑高度约为 $29\\text{m}$"
        ],
        "why": "虽然 $DB$ 和 $D'B$ 都不知道，但 $D'B$ 与 $DB$ 的差 $D'D=24\\text{m}$ 是直接量出来的，两式相减就得到只含 $AB$ 的方程。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "答：雕塑高度约为 $29\\text{m}$"
    ],
    "check": "把 $AB=28.8\\text{m}$ 代回两次相似检验：第一次 $DB=\\dfrac{5}{6}\\times28.8=24\\text{m}$，第二次 $D'B=\\dfrac{5}{3}\\times28.8=48\\text{m}$，后移距离 $48-24=24\\text{m}$，与题干完全吻合。",
    "pitfalls": [
      "第（3）问计算 $DB$ 时分子分母写反，把 $\\dfrac{1.5}{1.8}AB$ 错写成 $\\dfrac{1.8}{1.5}AB$。",
      "第（3）问算出 $28.8$ 后没有看清“结果精确到 $1\\text{m}$”，直接写 $28.8\\text{m}$ 或去尾写成 $28\\text{m}$。"
    ],
    "summary": "无法直接测量底部距离的测高问题：在前后两个观测点分别列相似比例式，把两段水平距离都用所求高度表示，再利用两观测点之间的距离差列方程。"
  },
  "25": {
    "answer": "（1）$a=4$，$b=6$，$m=6$；（2）点 $C$ 的坐标为 $(-4,4)$ 或 $(4,-4)$，$k=-16$；（3）$k=-1$",
    "knowledge": [
      {
        "name": "平行四边形的对角线互相平分（中点公式）",
        "content": "平行四边形两条对角线的中点重合，即一组对顶点的横坐标之和等于另一组对顶点的横坐标之和，纵坐标之和也相等。已知三个顶点求第四个顶点构成平行四边形时，按哪一条线段作对角线分三种情况讨论。"
      },
      {
        "name": "等腰直角三角形与三角形相似的分类讨论",
        "content": "两个三角形若已有一对角相等，按剩下两对角的对应关系分类讨论；若一个三角形含钝角，则另一个三角形也必须含相等的钝角。"
      },
      {
        "name": "直线与双曲线交点个数与判别式的关系",
        "content": "联立一次函数与反比例函数解析式化为一元二次方程，有且只有一个交点（且交点横坐标不为 $0$）时，方程有两个相等的实数根，判别式 $\\Delta=0$。"
      }
    ],
    "keys": [
      {
        "q": "直线 $y=-x+m$ 与直线 $y=2x$ 相交于点 $A(2, a)$",
        "m": "点 $A$ 同时在两条直线上，先代入 $y=2x$ 得 $a$，再代入 $y=-x+m$ 得 $m$。",
        "at": [
          [
            1,
            "把 $A(2,a)$ 代入 $y=2x$"
          ],
          [
            1,
            "把 $A(2,4)$ 代入 $y=-x+m$"
          ]
        ]
      },
      {
        "q": "与 $x$ 轴交于点 $B(b, 0)$",
        "m": "在求出的直线 $y=-x+6$ 中令 $y=0$，就得到 $b$。",
        "at": [
          [
            1,
            "令 $y=0$，得 $-x+6=0$"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{k}{x}\\ (k<0)$",
        "m": "$k<0$ 说明双曲线只在第二、四象限，第（2）问里落在第一象限的平行四边形顶点必须舍去。",
        "at": [
          [
            2,
            "$\\because k<0$，点 $C$ 必须在第二或第四象限"
          ]
        ]
      },
      {
        "q": "过 $A$，$C$ 两点的直线与 $x$ 轴负半轴交于点 $D$，点 $E$ 与点 $D$ 关于 $y$ 轴对称",
        "m": "可设 $D(-t,0)$（$t>0$），则对称点 $E(t,0)$ 在 $x$ 轴正半轴上。",
        "at": [
          [
            3,
            "设 $D(-t,0)$（$t>0$），则点 $E$ 的坐标为 $(t,0)$"
          ]
        ]
      },
      {
        "q": "有且只有一点 $C$，使得 $\\triangle ABD$ 与 $\\triangle ABE$ 相似",
        "m": "先由相似唯一确定点 $D$ 和直线 $AD$，再由直线 $AD$ 与双曲线只有唯一交点 $C$ 推出一元二次方程的 $\\Delta=0$。",
        "at": [
          [
            4,
            "$\\because$ 直线 $AD$ 与双曲线 $y=\\dfrac{k}{x}$ 有且只有一个交点 $C$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $k$ 的值",
        "m": "第（2）问和第（3）问相互独立，分别求各自的 $k$ 值。"
      }
    ],
    "idea": "第（1）问依次代入求 $a$、$m$、$b$；第（2）问按平行四边形对角线分三种情况求点 $C$，结合 $k<0$ 取舍；第（3）问先分点 $E$ 在点 $B$ 右侧与左侧两种情况，证明只有 $D(-2,0)$ 能使 $\\triangle ABD$ 与 $\\triangle ABE$ 相似，再联立直线 $AD$ 与 $y=\\dfrac{k}{x}$，由交点唯一得 $\\Delta=0$ 求出 $k$。",
    "steps": [
      {
        "title": "（1）依次代入求 $a$，$m$，$b$",
        "work": [
          "把 $A(2,a)$ 代入 $y=2x$，得 $a=2\\times2=4$",
          "$\\therefore A(2,4)$",
          "把 $A(2,4)$ 代入 $y=-x+m$，得 $4=-2+m$",
          "$\\therefore m=6$（移项），直线 $AB$ 的表达式为 $y=-x+6$",
          "令 $y=0$，得 $-x+6=0$",
          "$\\therefore x=6$，即 $b=6$，$B(6,0)$"
        ],
        "why": "$y=2x$ 没有未知系数，先用它把点 $A$ 的纵坐标定下来，再一步步求出 $m$ 和 $b$。"
      },
      {
        "title": "（2）分三种对角线情况求点 $C$ 和 $k$",
        "work": [
          "已知 $O(0,0)$，$A(2,4)$，$B(6,0)$，按平行四边形两条对角线互相平分（对顶点坐标之和相等），分三种情况：",
          "情况一：以 $OA$、$BC$ 为对角线（图解 1 红色虚线围成的平行四边形 $OBAC_1$），则 $x_{C_1}+6=0+2$，$y_{C_1}+0=0+4$，解得 $C_1(-4,4)$",
          "情况二：以 $OB$、$AC$ 为对角线（图解 1 蓝色虚线围成的平行四边形 $OABC_2$），则 $x_{C_2}+2=0+6$，$y_{C_2}+4=0+0$，解得 $C_2(4,-4)$",
          "情况三：以 $AB$、$OC$ 为对角线（图解 1 灰色虚线围成的平行四边形 $OAC_3B$），则 $x_{C_3}+0=2+6$，$y_{C_3}+0=4+0$，解得 $C_3(8,4)$",
          "$\\because k<0$，点 $C$ 必须在第二或第四象限",
          "$\\therefore C_3(8,4)$ 在第一象限，舍去；$C_1(-4,4)$ 和 $C_2(4,-4)$ 均满足要求",
          "把 $(-4,4)$ 代入 $y=\\dfrac{k}{x}$，得 $k=(-4)\\times4=-16$（把 $(4,-4)$ 代入同样得 $k=4\\times(-4)=-16$）",
          "$\\therefore$ 点 $C$ 的坐标为 $(-4,4)$ 或 $(4,-4)$，$k=-16$（图解 1 绿色双曲线 $y=-\\dfrac{16}{x}$ 恰好同时经过 $C_1$ 和 $C_2$）"
        ],
        "why": "题目说“以 $O$，$A$，$B$，$C$ 为顶点的四边形”，没有固定字母顺序，必须按哪条线段作对角线讨论全部三种可能，再按 $k<0$ 筛选。"
      },
      {
        "title": "（3）讨论点 $E$ 的位置，由相似确定点 $D$ 坐标",
        "work": [
          "过点 $A(2,4)$ 作 $AH\\perp x$ 轴于点 $H(2,0)$，则 $AH=4$，$BH=6-2=4$",
          "$\\therefore\\triangle AHB$ 是等腰直角三角形，$\\angle ABH=45^\\circ$，$AB=\\sqrt{4^2+4^2}=4\\sqrt{2}$（勾股定理）",
          "设 $D(-t,0)$（$t>0$），则点 $E$ 的坐标为 $(t,0)$（点 $E$ 与点 $D$ 关于 $y$ 轴对称）",
          "因为点 $E$ 不能与点 $B(6,0)$ 重合（否则构不成三角形），分两种位置讨论：",
          "位置一：当 $t>6$ 时，点 $E$ 在点 $B$ 右侧，此时 $\\angle ABE=180^\\circ-45^\\circ=135^\\circ$",
          "在 $\\triangle ABD$ 中，$\\angle ABD=45^\\circ$，所以另两个内角的和 $\\angle BAD+\\angle ADB=180^\\circ-45^\\circ=135^\\circ$，即 $\\angle BAD<135^\\circ$ 且 $\\angle ADB<135^\\circ$",
          "$\\therefore\\triangle ABD$ 中没有等于 $135^\\circ$ 的角，不可能与 $\\triangle ABE$ 相似",
          "位置二：当 $0<t<6$ 时，点 $E$ 在线段 $OB$ 上（图解 2），此时 $\\angle ABD=\\angle ABE=45^\\circ$（公共角，图解 2 蓝色角）",
          "$\\because$ 两个三角形都已有 $45^\\circ$ 的角，要使 $\\triangle ABD$ 与 $\\triangle ABE$ 相似，剩下的两对角必须对应相等",
          "又 $\\angle AEB$ 是 $\\triangle ADE$ 的外角，$\\therefore\\angle AEB=\\angle ADB+\\angle DAE>\\angle ADB$（三角形的外角大于与它不相邻的任一内角），故 $\\angle ADB$ 不能等于 $\\angle AEB$",
          "$\\therefore$ 只能有 $\\angle ADB=\\angle BAE$ 且 $\\angle BAD=\\angle AEB$，即 $\\triangle ABD\\sim\\triangle EBA$（图解 2 橙色与紫色三角形）",
          "$\\therefore\\dfrac{AB}{EB}=\\dfrac{BD}{BA}$（相似三角形的对应边成比例），即 $AB^2=BD\\cdot BE$",
          "$\\because BD=6-(-t)=6+t$，$BE=6-t$，$AB^2=(4\\sqrt{2})^2=32$",
          "$\\therefore(6+t)(6-t)=32$",
          "$36-t^2=32$（平方差公式）",
          "$t^2=4$（移项）",
          "$\\because 0<t<6$，$\\therefore t=2$",
          "$\\therefore D(-2,0)$，$E(2,0)$（此时点 $E$ 正好与垂足 $H$ 重合，图解 2 蓝色虚线 $AE\\perp x$ 轴，故 $\\angle AEB=90^\\circ$，由相似得 $\\angle DAB=\\angle AEB=90^\\circ$，即图解 2 红色直角标号）"
        ],
        "why": "先借助 $\\angle ABH=45^\\circ$ 排除了 $t>6$ 时出现 $135^\\circ$ 钝角无法相似的情况，再利用公共角和外角不等关系，把相似锁死在唯一情形 $\\triangle ABD\\sim\\triangle EBA$ 上。"
      },
      {
        "title": "（3）求直线 $AD$ 表达式，由交点 $C$ 唯一求 $k$",
        "work": [
          "设直线 $AD$（图解 2 红色虚线）的表达式为 $y=px+q$（$p\\ne0$）",
          "把 $A(2,4)$ 和 $D(-2,0)$ 代入，得 $2p+q=4$，$-2p+q=0$",
          "两式相加得 $2q=4$，解得 $q=2$；代入第一式得 $2p+2=4$，解得 $p=1$",
          "$\\therefore$ 直线 $AD$ 的表达式为 $y=x+2$",
          "联立直线 $AD$ 与反比例函数 $y=\\dfrac{k}{x}$（$k<0$）：$x+2=\\dfrac{k}{x}$",
          "$x^2+2x-k=0$（两边都乘 $x$ 并移项）",
          "$\\because$ 直线 $AD$ 与双曲线 $y=\\dfrac{k}{x}$ 有且只有一个交点 $C$（且 $A(2,4)$、$D(-2,0)$ 均不在 $k<0$ 的双曲线上）",
          "$\\therefore$ 方程 $x^2+2x-k=0$ 有两个相等的实数根，$\\Delta=2^2-4\\times1\\times(-k)=0$",
          "$4+4k=0$",
          "$\\therefore k=-1$"
        ],
        "why": "点 $D$ 唯一确定后，直线 $AD$ 也就固定了；直线 $AD$ 上符合条件的点 $C$ 恰好只有一个，就转化为联立方程的判别式等于 $0$。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore k=-1$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 331.8\"><polygon points=\"175.19,179.83 314.44,179.83 221.6,86.99 82.35,86.99\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"175.19,179.83 221.6,86.99 314.44,179.83 268.02,272.67\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"22\" y1=\"179.83\" x2=\"398\" y2=\"179.83\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"175.19\" y1=\"309.8\" x2=\"175.19\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,179.83 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M175.19,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"119.48\" y1=\"291.23\" x2=\"247.14\" y2=\"35.93\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"165.9\" y1=\"31.28\" x2=\"379.43\" y2=\"244.81\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"31.28,119.93 31.84,119.7 32.39,119.47 32.94,119.23 33.49,119 34.04,118.76 34.59,118.52 35.14,118.28 35.69,118.04 36.25,117.79 36.8,117.54 37.35,117.3 37.9,117.04 38.45,116.79 39,116.54 39.55,116.28 40.1,116.02 40.65,115.76 41.21,115.49 41.76,115.23 42.31,114.96 42.86,114.69 43.41,114.42 43.96,114.14 44.51,113.87 45.06,113.59 45.62,113.31 46.17,113.02 46.72,112.73 47.27,112.45 47.82,112.15 48.37,111.86 48.92,111.56 49.47,111.26 50.03,110.96 50.58,110.66 51.13,110.35 51.68,110.04 52.23,109.73 52.78,109.41 53.33,109.09 53.88,108.77 54.44,108.45 54.99,108.12 55.54,107.79 56.09,107.46 56.64,107.12 57.19,106.78 57.74,106.44 58.29,106.09 58.85,105.74 59.4,105.39 59.95,105.03 60.5,104.67 61.05,104.31 61.6,103.94 62.15,103.57 62.7,103.2 63.26,102.82 63.81,102.44 64.36,102.06 64.91,101.67 65.46,101.27 66.01,100.88 66.56,100.48 67.11,100.07 67.67,99.66 68.22,99.25 68.77,98.83 69.32,98.41 69.87,97.99 70.42,97.55 70.97,97.12 71.52,96.68 72.08,96.24 72.63,95.79 73.18,95.33 73.73,94.87 74.28,94.41 74.83,93.94 75.38,93.46 75.93,92.99 76.49,92.5 77.04,92.01 77.59,91.51 78.14,91.01 78.69,90.5 79.24,89.99 79.79,89.47 80.34,88.95 80.9,88.42 81.45,87.88 82,87.33 82.55,86.78 83.1,86.23 83.65,85.66 84.2,85.09 84.75,84.52 85.3,83.93 85.86,83.34 86.41,82.74 86.96,82.13 87.51,81.52 88.06,80.9 88.61,80.27 89.16,79.63 89.71,78.98 90.27,78.33 90.82,77.67 91.37,76.99 91.92,76.31 92.47,75.62 93.02,74.92 93.57,74.22 94.12,73.5 94.68,72.77 95.23,72.03 95.78,71.28 96.33,70.52 96.88,69.75 97.43,68.97 97.98,68.18 98.53,67.38 99.09,66.57 99.64,65.74 100.19,64.9 100.74,64.05 101.29,63.19 101.84,62.31 102.39,61.42 102.94,60.52 103.5,59.6 104.05,58.67 104.6,57.72 105.15,56.76 105.7,55.78 106.25,54.79 106.8,53.78 107.35,52.76 107.91,51.72 108.46,50.66 109.01,49.58 109.56,48.49 110.11,47.38 110.66,46.25 111.21,45.09 111.76,43.92 112.32,42.73 112.87,41.52 113.42,40.28 113.97,39.03 114.52,37.75 115.07,36.45 115.62,35.12 116.17,33.77 116.73,32.39 117.28,30.99 117.83,29.56 118.38,28.1 118.93,26.61 119.48,25.09\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"242.49,307.88 243.41,306.17 244.32,304.5 245.24,302.87 246.15,301.29 247.06,299.74 247.98,298.24 248.89,296.77 249.8,295.34 250.72,293.94 251.63,292.57 252.55,291.24 253.46,289.94 254.37,288.67 255.29,287.43 256.2,286.21 257.12,285.03 258.03,283.87 258.94,282.73 259.86,281.62 260.77,280.53 261.69,279.47 262.6,278.43 263.51,277.41 264.43,276.41 265.34,275.43 266.25,274.47 267.17,273.53 268.08,272.61 269,271.7 269.91,270.82 270.82,269.95 271.74,269.1 272.65,268.26 273.57,267.44 274.48,266.63 275.39,265.84 276.31,265.06 277.22,264.3 278.14,263.55 279.05,262.81 279.96,262.09 280.88,261.38 281.79,260.68 282.7,259.99 283.62,259.32 284.53,258.65 285.45,258 286.36,257.35 287.27,256.72 288.19,256.1 289.1,255.49 290.02,254.89 290.93,254.29 291.84,253.71 292.76,253.14 293.67,252.57 294.59,252.01 295.5,251.47 296.41,250.93 297.33,250.39 298.24,249.87 299.15,249.35 300.07,248.84 300.98,248.34 301.9,247.85 302.81,247.36 303.72,246.88 304.64,246.41 305.55,245.94 306.47,245.48 307.38,245.03 308.29,244.58 309.21,244.14 310.12,243.7 311.04,243.27 311.95,242.85 312.86,242.43 313.78,242.02 314.69,241.61 315.6,241.21 316.52,240.81 317.43,240.42 318.35,240.03 319.26,239.65 320.17,239.27 321.09,238.9 322,238.53 322.92,238.17 323.83,237.81 324.74,237.46 325.66,237.11 326.57,236.76 327.49,236.42 328.4,236.08 329.31,235.75 330.23,235.42 331.14,235.09 332.05,234.77 332.97,234.45 333.88,234.14 334.8,233.83 335.71,233.52 336.62,233.22 337.54,232.92 338.45,232.62 339.37,232.33 340.28,232.03 341.19,231.75 342.11,231.46 343.02,231.18 343.94,230.9 344.85,230.63 345.76,230.36 346.68,230.09 347.59,229.82 348.5,229.56 349.42,229.3 350.33,229.04 351.25,228.78 352.16,228.53 353.07,228.28 353.99,228.03 354.9,227.79 355.82,227.54 356.73,227.3 357.64,227.07 358.56,226.83 359.47,226.6 360.39,226.37 361.3,226.14 362.21,225.91 363.13,225.69 364.04,225.47 364.95,225.25 365.87,225.03 366.78,224.81 367.7,224.6 368.61,224.39 369.52,224.18 370.44,223.97 371.35,223.77 372.27,223.56 373.18,223.36 374.09,223.16 375.01,222.96 375.92,222.76 376.84,222.57 377.75,222.38 378.66,222.19 379.58,222 380.49,221.81 381.4,221.62 382.32,221.44 383.23,221.26 384.15,221.07 385.06,220.9 385.97,220.72 386.89,220.54 387.8,220.37 388.72,220.19\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.19\" y1=\"179.83\" x2=\"82.35\" y2=\"86.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"82.35\" y1=\"86.99\" x2=\"221.6\" y2=\"86.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.19\" y1=\"179.83\" x2=\"268.02\" y2=\"272.67\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.02\" y1=\"272.67\" x2=\"314.44\" y2=\"179.83\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"221.6\" y1=\"86.99\" x2=\"360.86\" y2=\"86.99\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.44\" y1=\"179.83\" x2=\"360.86\" y2=\"86.99\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"197.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"183.19\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"153.19\" y=\"194.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"221.6\" cy=\"86.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236\" y=\"82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"314.44\" cy=\"179.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"328\" y=\"175\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"82.35\" cy=\"86.99\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"60.35\" y=\"80.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"268.02\" cy=\"272.67\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"274.02\" y=\"286.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"360.86\" cy=\"86.99\" r=\"2.4\" fill=\"#9ca3af\"/><text x=\"365.86\" y=\"80.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#9ca3af\">C<tspan font-size=\"11\" dy=\"4\">3</tspan></text><text x=\"342.3\" y=\"66.1\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#9ca3af\">舍去</text></svg>",
        "caption": "第（2）问：以 $O$、$A$、$B$、$C$ 为顶点的三种平行四边形（$C_3$ 在第一象限舍去）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况一：平行四边形 $OBAC_1$，$C_1(-4,4)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况二：平行四边形 $OABC_2$，$C_2(4,-4)$"
          },
          {
            "color": "#9ca3af",
            "style": "dash",
            "label": "情况三：$C_3(8,4)$ 在第一象限，不满足 $k<0$ 舍去"
          },
          {
            "color": "#16a34a",
            "style": "solid",
            "label": "反比例函数 $y=-\\dfrac{16}{x}$ 图象，同时经过 $C_1$ 和 $C_2$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 314.46\"><polygon points=\"213.3,68.18 345.23,200.11 81.37,200.11\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"213.3,68.18 345.23,200.11 213.3,200.11\" fill=\"#7c3aed\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"200.11\" x2=\"398\" y2=\"200.11\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"147.33\" y1=\"292.46\" x2=\"147.33\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,200.11 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M147.33,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"107.75\" y1=\"279.26\" x2=\"229.79\" y2=\"35.19\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"173.72\" y1=\"28.6\" x2=\"384.81\" y2=\"239.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"31.89,190.68 32.57,190.63 33.26,190.57 33.94,190.51 34.62,190.45 35.3,190.4 35.98,190.34 36.66,190.28 37.34,190.22 38.02,190.15 38.7,190.09 39.38,190.03 40.06,189.96 40.74,189.9 41.42,189.83 42.1,189.77 42.78,189.7 43.46,189.63 44.14,189.56 44.82,189.49 45.5,189.42 46.18,189.35 46.86,189.28 47.54,189.2 48.22,189.13 48.9,189.05 49.58,188.98 50.26,188.9 50.94,188.82 51.62,188.74 52.3,188.66 52.98,188.58 53.66,188.49 54.34,188.41 55.02,188.32 55.7,188.23 56.38,188.14 57.06,188.05 57.74,187.96 58.42,187.87 59.11,187.78 59.79,187.68 60.47,187.58 61.15,187.48 61.83,187.38 62.51,187.28 63.19,187.18 63.87,187.07 64.55,186.96 65.23,186.86 65.91,186.75 66.59,186.63 67.27,186.52 67.95,186.4 68.63,186.28 69.31,186.16 69.99,186.04 70.67,185.92 71.35,185.79 72.03,185.66 72.71,185.53 73.39,185.39 74.07,185.26 74.75,185.12 75.43,184.98 76.11,184.83 76.79,184.68 77.47,184.53 78.15,184.38 78.83,184.22 79.51,184.07 80.19,183.9 80.87,183.74 81.55,183.57 82.23,183.39 82.91,183.22 83.59,183.04 84.28,182.85 84.96,182.67 85.64,182.47 86.32,182.28 87,182.08 87.68,181.87 88.36,181.66 89.04,181.44 89.72,181.22 90.4,181 91.08,180.77 91.76,180.53 92.44,180.29 93.12,180.04 93.8,179.78 94.48,179.52 95.16,179.26 95.84,178.98 96.52,178.7 97.2,178.41 97.88,178.11 98.56,177.8 99.24,177.49 99.92,177.16 100.6,176.83 101.28,176.48 101.96,176.13 102.64,175.76 103.32,175.39 104,175 104.68,174.6 105.36,174.19 106.04,173.76 106.72,173.32 107.4,172.86 108.08,172.39 108.76,171.9 109.44,171.39 110.13,170.87 110.81,170.32 111.49,169.76 112.17,169.17 112.85,168.56 113.53,167.93 114.21,167.27 114.89,166.58 115.57,165.86 116.25,165.11 116.93,164.33 117.61,163.51 118.29,162.65 118.97,161.75 119.65,160.81 120.33,159.82 121.01,158.78 121.69,157.68 122.37,156.53 123.05,155.31 123.73,154.02 124.41,152.65 125.09,151.2 125.77,149.65 126.45,148.01 127.13,146.26 127.81,144.38 128.49,142.37 129.17,140.21 129.85,137.87 130.53,135.35 131.21,132.62 131.89,129.65 132.57,126.4 133.25,122.84 133.93,118.92 134.61,114.58 135.29,109.74 135.98,104.33 136.66,98.23 137.34,91.3 138.02,83.35 138.7,74.16 139.38,63.39 140.06,50.61 140.74,35.19\" stroke=\"#16a34a\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"159.54,289.25 160.94,280.03 162.35,272.53 163.76,266.33 165.17,261.1 166.58,256.64 167.98,252.78 169.39,249.42 170.8,246.46 172.21,243.84 173.62,241.5 175.02,239.39 176.43,237.49 177.84,235.76 179.25,234.19 180.66,232.75 182.06,231.43 183.47,230.21 184.88,229.08 186.29,228.03 187.7,227.06 189.1,226.15 190.51,225.3 191.92,224.5 193.33,223.76 194.74,223.05 196.14,222.39 197.55,221.77 198.96,221.18 200.37,220.62 201.78,220.09 203.18,219.58 204.59,219.1 206,218.65 207.41,218.21 208.81,217.8 210.22,217.4 211.63,217.02 213.04,216.66 214.45,216.31 215.85,215.98 217.26,215.66 218.67,215.35 220.08,215.06 221.49,214.78 222.89,214.5 224.3,214.24 225.71,213.98 227.12,213.74 228.53,213.5 229.93,213.28 231.34,213.05 232.75,212.84 234.16,212.63 235.57,212.43 236.97,212.24 238.38,212.05 239.79,211.87 241.2,211.69 242.61,211.52 244.01,211.36 245.42,211.2 246.83,211.04 248.24,210.89 249.64,210.74 251.05,210.59 252.46,210.45 253.87,210.32 255.28,210.18 256.68,210.05 258.09,209.93 259.5,209.8 260.91,209.68 262.32,209.57 263.72,209.45 265.13,209.34 266.54,209.23 267.95,209.12 269.36,209.02 270.76,208.92 272.17,208.82 273.58,208.72 274.99,208.63 276.4,208.53 277.8,208.44 279.21,208.35 280.62,208.27 282.03,208.18 283.44,208.1 284.84,208.02 286.25,207.94 287.66,207.86 289.07,207.78 290.48,207.71 291.88,207.63 293.29,207.56 294.7,207.49 296.11,207.42 297.51,207.35 298.92,207.28 300.33,207.22 301.74,207.15 303.15,207.09 304.55,207.02 305.96,206.96 307.37,206.9 308.78,206.84 310.19,206.79 311.59,206.73 313,206.67 314.41,206.62 315.82,206.56 317.23,206.51 318.63,206.46 320.04,206.4 321.45,206.35 322.86,206.3 324.27,206.25 325.67,206.21 327.08,206.16 328.49,206.11 329.9,206.06 331.31,206.02 332.71,205.97 334.12,205.93 335.53,205.89 336.94,205.84 338.35,205.8 339.75,205.76 341.16,205.72 342.57,205.68 343.98,205.64 345.38,205.6 346.79,205.56 348.2,205.52 349.61,205.48 351.02,205.45 352.42,205.41 353.83,205.37 355.24,205.34 356.65,205.3 358.06,205.27 359.46,205.23 360.87,205.2 362.28,205.17 363.69,205.13 365.1,205.1 366.5,205.07 367.91,205.04 369.32,205.01 370.73,204.97 372.14,204.94 373.54,204.91 374.95,204.88 376.36,204.86 377.77,204.83 379.18,204.8 380.58,204.77 381.99,204.74 383.4,204.71 384.81,204.69\" stroke=\"#16a34a\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.79\" y1=\"239.68\" x2=\"246.28\" y2=\"35.19\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.3\" y1=\"68.18\" x2=\"213.3\" y2=\"200.11\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"218.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"155.33\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"125.33\" y=\"216.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"213.3,191.11 222.3,191.11 222.3,200.11\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"206.93,74.54 213.3,80.9 219.66,74.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M327.23,200.11 A18,18 0 0,1 332.5,187.38\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"213.3\" cy=\"68.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"230\" y=\"72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"345.23\" cy=\"200.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.23\" y=\"192.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"81.37\" cy=\"200.11\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"86\" y=\"218\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"213.3\" cy=\"200.11\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"197\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text><circle cx=\"114.35\" cy=\"167.12\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"97.35\" y=\"161.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">C</text></svg>",
        "caption": "第（3）问：当 $D(-2,0)$、$E(2,0)$ 时 $\\triangle ABD\\sim\\triangle EBA$，直线 $AD$ 与 $y=-\\dfrac{1}{x}$ 只有一个交点 $C(-1,1)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "直线 $AD$：$y=x+2$，且 $\\angle DAB=90^\\circ$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "垂线 $AE\\perp x$ 轴（$E(2,0)$）及公共角 $\\angle B=45^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "solid",
            "label": "双曲线 $y=-\\dfrac{1}{x}$ 及唯一交点 $C(-1,1)$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABD$"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "$\\triangle EBA$，与 $\\triangle ABD$ 相似"
          }
        ]
      }
    ],
    "check": "验证第（3）问交点：当 $k=-1$ 时，$x^2+2x+1=0$，解得 $x=-1$，代入 $y=x+2$ 得 $y=1$，所以 $C(-1,1)$ 在第二象限，且满足 $y=-\\dfrac{1}{x}$，确实唯一；同时 $\\triangle ABD$ 三边为 $4\\sqrt{2}$、$4\\sqrt{2}$、$8$，$\\triangle EBA$ 三边为 $4$、$4$、$4\\sqrt{2}$，都是等腰直角三角形，确实相似。",
    "pitfalls": [
      "第（2）问把落在第一象限的 $C(8,4)$ 也写进答案，忘记题干给定了 $k<0$。",
      "第（3）问没有排除点 $E$ 在点 $B$ 右侧（$t>6$）的情形，或者没有说明 $\\angle AEB>\\angle ADB$ 就直接写 $AB^2=BD\\cdot BE$，会导致论证不完整。"
    ],
    "summary": "坐标系综合题：平行四边形按对角线分三类并用中点公式；相似存在性结合角度大小排除不可能位置；交点唯一则联立方程令 $\\Delta=0$。"
  },
  "26": {
    "answer": "（1）证明见解析；（2）$BE=\\dfrac{\\sqrt{13}-1}{3}$；（3）$FG=\\dfrac{24\\sqrt{5}}{11}$",
    "knowledge": [
      {
        "name": "母子相似模型（共角型相似）",
        "content": "在 $\\triangle ABC$ 中，点 $D$ 在边 $BC$ 上，只要满足 $\\angle BAD=\\angle C$，就有 $\\triangle ABD\\sim\\triangle CBA$，从而 $AB^2=BD\\cdot BC$。第（2）（3）问都在不断复用这个模型。"
      },
      {
        "name": "菱形的对角线性质与平行线相似",
        "content": "菱形的四条边相等、对边平行，且每条对角线平分一组对角。看到菱形里出现 $\\angle ABC=2\\angle EBF$ 这类二倍角条件时，连接对角线 $BD$ 就能把 $\\angle ABC$ 平分，和 $\\angle EBF$ 相等。"
      },
      {
        "name": "含 $60^\\circ$ 角的三角形作高与勾股定理",
        "content": "三角形中有 $60^\\circ$ 角和它的邻边时，向另一边作垂线，构造含 $30^\\circ$ 角的直角三角形，用“$30^\\circ$ 角所对直角边等于斜边的一半”和勾股定理求边长。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle BAD=\\angle C$",
        "m": "加上公共角 $\\angle B$，立刻证明 $\\triangle ABD\\sim\\triangle CBA$，得到模型结论 $AB^2=BD\\cdot BC$。",
        "at": [
          [
            1,
            "$\\angle BAD=\\angle C$（已知）"
          ]
        ]
      },
      {
        "q": "$\\angle BAC=60^\\circ$，点 $D$ 为边 $BC$ 的中点，$CA=CD=2$",
        "m": "一方面由 $BD=CD=2$ 得 $BC=4$，配 $\\angle BAC=60^\\circ$ 作高可求 $AB$；另一方面 $CA=CD$ 得等腰三角形 $\\angle CAD=\\angle CDA$。",
        "at": [
          [
            2,
            "$\\because$ 点 $D$ 是 $BC$ 的中点，$CD=2$"
          ],
          [
            3,
            "$\\because CA=CD$"
          ]
        ]
      },
      {
        "q": "$\\angle AED=\\angle CAD$",
        "m": "结合 $\\angle CAD=\\angle CDA$ 和外角性质，推出 $\\angle BDE=\\angle BAD$，从而套用第（1）问的母子相似模型。",
        "at": [
          [
            3,
            "$\\because\\angle AED=\\angle CAD$（已知）"
          ]
        ]
      },
      {
        "q": "菱形 $ABCD$ 中，$AB=5$",
        "m": "四边都是 $5$，$AD\\parallel BC$，且连接对角线 $BD$ 后有 $\\angle ABD=\\angle CBD=\\dfrac{1}{2}\\angle ABC$。",
        "at": [
          [
            4,
            "$\\because$ 四边形 $ABCD$ 是菱形，$AB=5$"
          ]
        ]
      },
      {
        "q": "$\\angle ABC=2\\angle EBF$",
        "m": "说明 $\\angle EBF=\\dfrac{1}{2}\\angle ABC=\\angle CBD$，都减去公共角 $\\angle DBF$ 就得到 $\\angle EBD=\\angle CBF=\\angle G$。",
        "at": [
          [
            4,
            "$\\because\\angle ABC=2\\angle EBF$"
          ]
        ]
      },
      {
        "q": "$BE=4$，$DG=6$",
        "m": "先由母子相似 $BE^2=ED\\cdot EG$ 求出 $ED=2$，得到 $AE=3$ 从而发现 $3$-$4$-$5$ 直角三角形，最后求出 $BG$ 与 $FG$。",
        "at": [
          [
            5,
            "$4^2=x(x+6)$"
          ],
          [
            6,
            "$\\therefore\\dfrac{FG}{FB}=\\dfrac{DG}{BC}=\\dfrac{6}{5}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $FG$ 的长",
        "m": "先算 $BG$，再用 $\\triangle DFG\\sim\\triangle CFB$ 按比例求出 $FG$。"
      }
    ],
    "idea": "第（1）问用两角相等证母子相似；第（2）问作高 $CH\\perp AB$ 求出 $AB=1+\\sqrt{13}$，再由等腰与外角倒出 $\\angle BDE=\\angle BAD$，套用第（1）问得 $BD^2=BE\\cdot BA$；第（3）问连接菱形对角线 $BD$ 倒出 $\\angle EBD=\\angle G$，套用第（1）问求出 $ED=2$，发现 $\\triangle ABE$ 是 $3$-$4$-$5$ 直角三角形，求出 $BG=4\\sqrt{5}$ 后再由 $DG\\parallel BC$ 相似求 $FG$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle ABD\\sim\\triangle CBA$，得出 $AB^2=BD\\cdot BC$",
        "work": [
          "在 $\\triangle ABD$ 和 $\\triangle CBA$ 中：",
          "$\\angle BAD=\\angle C$（已知）",
          "$\\angle ABD=\\angle CBA$（公共角）",
          "$\\therefore\\triangle ABD\\sim\\triangle CBA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AB}{CB}=\\dfrac{BD}{BA}$（相似三角形的对应边成比例）",
          "$\\therefore AB^2=BD\\cdot BC$（交叉相乘）"
        ],
        "why": "按等角顺序排好顶点：$A$ 对 $C$、$B$ 对 $B$、$D$ 对 $A$，写出比例式交叉相乘即可。"
      },
      {
        "title": "（2）作高 $CH\\perp AB$，求出 $AB$ 的长",
        "work": [
          "在图解 1 中，过点 $C$ 作 $CH\\perp AB$ 于点 $H$（图解 1 红色虚线）",
          "$\\because$ 点 $D$ 是 $BC$ 的中点，$CD=2$",
          "$\\therefore BD=CD=2$，$BC=2+2=4$",
          "$\\because BC=4>AC=2$，$\\therefore$ 在 $\\triangle ABC$ 中，$\\angle BAC>\\angle B$（大边对大角），即 $\\angle B<60^\\circ<90^\\circ$，且 $\\angle BAC=60^\\circ<90^\\circ$",
          "$\\therefore$ 垂足 $H$ 在线段 $AB$ 上",
          "在 $\\text{Rt}\\triangle AHC$ 中，$\\angle AHC=90^\\circ$，$\\angle HAC=60^\\circ$",
          "$\\therefore\\angle ACH=90^\\circ-60^\\circ=30^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore AH=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times2=1$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\therefore CH=\\sqrt{AC^2-AH^2}=\\sqrt{2^2-1^2}=\\sqrt{3}$（勾股定理）",
          "在 $\\text{Rt}\\triangle BHC$ 中，$BH=\\sqrt{BC^2-CH^2}=\\sqrt{4^2-(\\sqrt{3})^2}=\\sqrt{16-3}=\\sqrt{13}$（勾股定理）",
          "$\\therefore AB=AH+BH=1+\\sqrt{13}$"
        ],
        "why": "看到 $\\angle BAC=60^\\circ$ 和 $AC=2$，作高 $CH\\perp AB$ 可以同时利用 $30^\\circ$ 直角三角形和勾股定理把 $AB$ 算出来。"
      },
      {
        "title": "（2）倒角证 $\\angle BDE=\\angle BAD$，套用第（1）问求 $BE$",
        "work": [
          "$\\because CA=CD$",
          "$\\therefore\\angle CAD=\\angle CDA$（等边对等角）",
          "$\\because\\angle AED=\\angle CAD$（已知）",
          "$\\therefore\\angle AED=\\angle CDA$（等量代换，图解 1 绿色角）",
          "$\\because\\angle AED$ 是 $\\triangle BDE$ 的外角，$\\angle CDA$ 是 $\\triangle ABD$ 的外角",
          "$\\therefore\\angle AED=\\angle B+\\angle BDE$，$\\angle CDA=\\angle B+\\angle BAD$（三角形的外角等于与它不相邻的两个内角的和）",
          "$\\therefore\\angle BDE=\\angle BAD$（等式两边同时减去 $\\angle B$，图解 1 蓝色角）",
          "在 $\\triangle BAD$ 中，点 $E$ 在边 $AB$ 上，且 $\\angle BDE=\\angle BAD$（由 $\\triangle BDE\\sim\\triangle BAD$，图解 1 橙色三角形与 $\\triangle BAD$ 相似）",
          "$\\therefore BD^2=BE\\cdot BA$（直接应用第（1）问的结论）",
          "$2^2=BE\\cdot(1+\\sqrt{13})$（代入 $BD=2$，$BA=1+\\sqrt{13}$）",
          "$BE=\\dfrac{4}{\\sqrt{13}+1}=\\dfrac{4(\\sqrt{13}-1)}{(\\sqrt{13}+1)(\\sqrt{13}-1)}=\\dfrac{4(\\sqrt{13}-1)}{13-1}=\\dfrac{4(\\sqrt{13}-1)}{12}=\\dfrac{\\sqrt{13}-1}{3}$（分母有理化）"
        ],
        "why": "第（2）问叫“灵活运用”，就是要把已知等角倒成 $\\angle BDE=\\angle BAD$，从而套用第（1）问的 $BD^2=BE\\cdot BA$。"
      },
      {
        "title": "（3）连接对角线 $BD$，倒角证明 $\\angle EBD=\\angle G$",
        "work": [
          "在图解 2 中，连接菱形 $ABCD$ 的对角线 $BD$（图解 2 红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是菱形，$AB=5$",
          "$\\therefore AD=BC=AB=5$，$AD\\parallel BC$，$\\angle CBD=\\dfrac{1}{2}\\angle ABC$（菱形的四条边相等，对边平行，对角线平分对角）",
          "$\\because\\angle ABC=2\\angle EBF$，即 $\\angle EBF=\\dfrac{1}{2}\\angle ABC$",
          "$\\therefore\\angle EBF=\\angle CBD$",
          "$\\because$ 点 $E$ 在边 $AD$ 上，点 $F$ 在边 $CD$ 上，射线 $BD$ 在 $\\angle EBF$ 内部",
          "$\\therefore\\angle EBD+\\angle DBF=\\angle CBF+\\angle DBF$",
          "$\\therefore\\angle EBD=\\angle CBF$（两边都减去 $\\angle DBF$）",
          "$\\because AD\\parallel BC$，点 $G$ 在 $AD$ 延长线上",
          "$\\therefore AG\\parallel BC$",
          "$\\therefore\\angle G=\\angle CBF$（两直线平行，内错角相等）",
          "$\\therefore\\angle EBD=\\angle G$（等量代换，图解 2 蓝色角）"
        ],
        "why": "看到 $\\angle ABC=2\\angle EBF$，连接菱形的对角线 $BD$ 就能把 $2$ 倍关系变成等角，再由平行线把角传递到 $\\angle G$，又凑出了第（1）问的母子相似模型。"
      },
      {
        "title": "（3）套用母子相似求 $ED$，发现 $\\angle AEB=90^\\circ$ 并求 $BG$",
        "work": [
          "在 $\\triangle EBG$ 中，点 $D$ 在边 $EG$ 上，且 $\\angle EBD=\\angle G$（$\\triangle EBD\\sim\\triangle EGB$）",
          "$\\therefore BE^2=ED\\cdot EG$（应用第（1）问的结论）",
          "设 $ED=x$（$x>0$），则 $EG=ED+DG=x+6$",
          "$4^2=x(x+6)$（代入 $BE=4$，$EG=x+6$）",
          "$x^2+6x-16=0$（展开并移项）",
          "$(x+8)(x-2)=0$（因式分解）",
          "$x_1=2$，$x_2=-8$（$x>0$，舍去负根）",
          "$\\therefore ED=2$，$EG=2+6=8$",
          "$\\therefore AE=AD-ED=5-2=3$",
          "在 $\\triangle ABE$ 中，$AE^2+BE^2=3^2+4^2=9+16=25=5^2=AB^2$",
          "$\\therefore\\angle AEB=90^\\circ$（勾股定理的逆定理，图解 2 绿色直角标号）",
          "$\\therefore\\angle BEG=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "在 $\\text{Rt}\\triangle BEG$ 中，$BG=\\sqrt{BE^2+EG^2}=\\sqrt{4^2+8^2}=\\sqrt{16+64}=\\sqrt{80}=4\\sqrt{5}$（勾股定理）"
        ],
        "why": "算出 $ED=2$ 后顺手算出 $AE=3$，正好发现 $3$、$4$、$5$ 满足勾股定理的逆定理，立刻得到直角 $\\angle BEG=90^\\circ$ 算出斜边 $BG$。"
      },
      {
        "title": "（3）利用平行线相似求 $FG$",
        "work": [
          "$\\because DG\\parallel BC$",
          "$\\therefore\\angle G=\\angle CBF$，$\\angle FDG=\\angle FCB$（两直线平行，内错角相等）",
          "$\\therefore\\triangle DFG\\sim\\triangle CFB$（两角分别相等的两个三角形相似，图解 2 橙色与紫色三角形）",
          "$\\therefore\\dfrac{FG}{FB}=\\dfrac{DG}{BC}=\\dfrac{6}{5}$（相似三角形的对应边成比例，代入 $DG=6$，$BC=5$）",
          "$\\because FB=BG-FG=4\\sqrt{5}-FG$",
          "$\\therefore\\dfrac{FG}{4\\sqrt{5}-FG}=\\dfrac{6}{5}$",
          "$5FG=6(4\\sqrt{5}-FG)$（交叉相乘）",
          "$5FG=24\\sqrt{5}-6FG$（去括号）",
          "$11FG=24\\sqrt{5}$（移项、合并）",
          "$\\therefore FG=\\dfrac{24\\sqrt{5}}{11}$（两边都除以 $11$）"
        ],
        "why": "$FG$ 在线段 $BG$ 上，已经算出全长 $BG=4\\sqrt{5}$，用“8 字形”相似 $\\triangle DFG\\sim\\triangle CFB$ 知道 $FG:FB=6:5$，就能按比例分出 $FG$。"
      }
    ],
    "crux": 4,
    "end": [
      6,
      "$\\therefore FG=\\dfrac{24\\sqrt{5}}{11}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 228.52\"><polygon points=\"361.75,168.3 242.95,111.23 304.52,168.3\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"58.25,168.3 361.75,168.3 124.15,54.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.25\" y1=\"168.3\" x2=\"242.95\" y2=\"111.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.95\" y1=\"111.23\" x2=\"304.52\" y2=\"168.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.15\" y1=\"54.16\" x2=\"124.15\" y2=\"168.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"124.15,159.3 133.15,159.3 133.15,168.3\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M69.25,149.25 A22,22 0 0,1 79.26,161.8\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M227.66,115.95 A16,16 0 0,1 228.53,104.3\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M288.52,168.3 A16,16 0 0,1 292.78,157.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M86.91,159.44 A30,30 0 0,1 88.25,168.3\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M90.73,158.26 A34,34 0 0,1 92.25,168.3\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M259.18,119.02 A18,18 0 0,1 256.15,123.46\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M262.78,120.75 A22,22 0 0,1 259.08,126.18\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"58.25\" cy=\"168.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.25\" y=\"182.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"361.75\" cy=\"168.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"367.75\" y=\"182.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"124.15\" cy=\"54.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.15\" y=\"45.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"242.95\" cy=\"111.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.95\" y=\"103.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"304.52\" cy=\"168.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.52\" y=\"186.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"124.15\" cy=\"168.3\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"119.15\" y=\"186.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "第（2）问：作高 $CH\\perp AB$ 求 $AB$，再倒角得 $\\angle BDE=\\angle BAD$ 证 $\\triangle BDE\\sim\\triangle BAD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助高线 $CH\\perp AB$，算出 $AH=1$、$CH=\\sqrt{3}$、$BH=\\sqrt{13}$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角 $\\angle CAD=\\angle CDA=\\angle AED$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "由外角推得的等角 $\\angle BDE=\\angle BAD$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle BDE$，与 $\\triangle BAD$ 相似"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 232.57\"><polygon points=\"204.29,56.57 255.71,125.14 392.86,56.57\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"298.57,182.29 255.71,125.14 141.43,182.29\" fill=\"#7c3aed\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"47.14,56.57 141.43,182.29 298.57,182.29 204.29,56.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.43\" y1=\"182.29\" x2=\"141.43\" y2=\"56.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"204.29\" y1=\"56.57\" x2=\"392.86\" y2=\"56.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.43\" y1=\"182.29\" x2=\"392.86\" y2=\"56.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.43\" y1=\"182.29\" x2=\"204.29\" y2=\"56.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"132.43,56.57 132.43,65.57 141.43,65.57\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M141.43,160.29 A22,22 0 0,1 151.27,162.61\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M161.11,172.45 A22,22 0 0,1 163.43,182.29\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M373.18,66.41 A22,22 0 0,1 370.86,56.57\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"127.4\" y=\"123.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"294.6\" y=\"49.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><circle cx=\"47.14\" cy=\"56.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.14\" y=\"60.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"141.43\" cy=\"56.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"136.43\" y=\"47.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"204.29\" cy=\"56.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"200.29\" y=\"47.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"392.86\" cy=\"56.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"399.86\" y=\"60.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"141.43\" cy=\"182.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.43\" y=\"200.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"298.57\" cy=\"182.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.57\" y=\"198.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"255.71\" cy=\"125.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"269\" y=\"129\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "第（3）问：连接对角线 $BD$ 倒角证 $\\triangle EBD\\sim\\triangle EGB$，再由 $\\triangle DFG\\sim\\triangle CFB$ 求 $FG$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助对角线 $BD$，平分 $\\angle ABC$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "相等的角 $\\angle EBD=\\angle CBF=\\angle G$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "由 $AE=3$、$BE=4$、$AB=5$ 证得的直角 $\\angle AEB=90^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle DFG$"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "$\\triangle CFB$，与 $\\triangle DFG$ 相似（相似比 $6:5$）"
          }
        ]
      }
    ],
    "check": "检验第（3）问的关键比例：$FG=\\dfrac{24\\sqrt{5}}{11}$，$FB=4\\sqrt{5}-\\dfrac{24\\sqrt{5}}{11}=\\dfrac{20\\sqrt{5}}{11}$，比值 $\\dfrac{FG}{FB}=\\dfrac{24}{20}=\\dfrac{6}{5}=\\dfrac{DG}{BC}$，且 $ED\\cdot EG=2\\times8=16=4^2=BE^2$，全部成立。",
    "pitfalls": [
      "第（2）问分母有理化 $\\dfrac{4}{\\sqrt{13}+1}$ 时，误把 $(\\sqrt{13}+1)(\\sqrt{13}-1)$ 算成 $13-1=12$ 却忘了约去分子的 $4$，或者把分母错算成 $13+1=14$。",
      "第（3）问看到 $DG:BC=6:5$ 后，错把 $FG$ 当成 $\\dfrac{6}{5}BG$ 或 $\\dfrac{5}{11}BG$。$FG$ 占 $6$ 份、$FB$ 占 $5$ 份，全长 $BG$ 共 $11$ 份，所以 $FG=\\dfrac{6}{11}BG$。"
    ],
    "summary": "压轴题“观察发现、灵活运用、拓展延伸”三问层层递进，核心是前后沿用同一模型：本题三问全部围绕“共角母子相似 $a^2=b\\cdot c$”，第（2）问用等腰加外角倒角，第（3）问用菱形对角线加平行线倒角。"
  }
}
};
