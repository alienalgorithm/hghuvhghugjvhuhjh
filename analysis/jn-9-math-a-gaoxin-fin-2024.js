/* 2024 年 1 月济南市高新区九年级（上）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-gaoxin-fin-2024"] = { q: {
  "1": {
    "answer": "D",
    "knowledge": [
      {
        "name": "左视图与虚实线",
        "content": "从物体的左面正对着向右看，看到的平面图形叫左视图。看得见的棱画成实线，被物体本身挡住、看不见的棱画成虚线。题目要求选或画左视图时用。"
      }
    ],
    "keys": [
      {
        "q": "几何体",
        "m": "看题图：整个几何体是一个正方体形状的块，顶部挖掉了一道从前面通到后面的凹槽。",
        "at": [
          [
            1,
            "整个几何体的左侧面是一个完整的正方形"
          ],
          [
            2,
            "顶部凹槽最下面的那条棱从前面一直通到后面"
          ]
        ]
      },
      {
        "goal": true,
        "q": "左视图",
        "m": "要从左面往右看，不是从正面箭头方向看，也不是从上面看。"
      }
    ],
    "idea": "先确定从左面看到的外轮廓是什么形状，再看凹槽底部的棱能不能直接看见，决定画实线还是虚线。",
    "steps": [
      {
        "title": "确定外轮廓",
        "work": [
          "从左面往右看，整个几何体的左侧面是一个完整的正方形，没有缺口。",
          "所以左视图的外框是一个完整的正方形。"
        ],
        "why": "先看最外面的边框，可以立刻排除顶部带缺口的图形。"
      },
      {
        "title": "判断凹槽底棱是实线还是虚线",
        "work": [
          "顶部凹槽最下面的那条棱从前面一直通到后面，在左视图里是一条水平线段。",
          "从左面看过去，左侧面把凹槽底部的这条棱完全挡住了，眼睛看不见。",
          "看不见的棱要画成虚线，所以左视图是正方形里面有一条水平虚线，选 D。"
        ],
        "why": "选项 A 和选项 D 的外框相同，区别就在里面的横线画实线还是虚线。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "选 D"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "里面的横线画成了实线。凹槽底部的棱被左侧面挡住了，从左面看不见，不能画实线。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "里面的线是竖直的，B 图是从正上方往下看到的俯视图，不是左视图。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "C 图是顺着题图箭头从正面看到的主视图，不是从左面看到的左视图。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "外框是左侧面的正方形，里面的水平虚线是被挡住的凹槽底棱。"
      }
    ],
    "pitfalls": [
      "忘记“看不见的棱画虚线”，看到凹槽有一条横棱就直接画实线，会错选 A。",
      "没有看清“左视图”，顺着题图里的“正面”箭头去看，会错选 C。"
    ],
    "summary": "选左视图：先站到物体左侧看外框，再找被挡住的棱，看得见画实线，被挡住画虚线。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "锐角的正切",
        "content": "在直角三角形中，一个锐角的正切等于这个角的对边长度除以这个角的邻边长度，记作 $\\tan B=\\dfrac{\\angle B\\text{的对边}}{\\angle B\\text{的邻边}}$。已知直角三角形两条直角边、求正切值时用。"
      }
    ],
    "keys": [
      {
        "q": "边长为 $1$ 的小正方形",
        "m": "沿着网格线数出有几个小格，对应的线段长度就是几。",
        "at": [
          [
            1,
            "$BC=3$，$AC=4$"
          ]
        ]
      },
      {
        "q": "$\\angle C=90^\\circ$，$BC$ 占 $3$ 格，$AC$ 占 $4$ 格",
        "src": "题图",
        "m": "$\\triangle ABC$ 是直角三角形，两条直角边 $BC$ 和 $AC$ 的长都可以直接数出来。",
        "at": [
          [
            1,
            "由题图中的直角标志和网格数格得，$\\angle C=90^\\circ$，$BC=3$，$AC=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\tan B$ 的值",
        "m": "分清 $\\angle B$ 的对边是 $AC$，邻边是 $BC$，再相除。"
      }
    ],
    "idea": "先在网格里数出直角边 $AC$ 和 $BC$ 的长，再按正切的定义把对边除以邻边。",
    "steps": [
      {
        "title": "数出直角边，计算 $\\tan B$",
        "work": [
          "由题图中的直角标志和网格数格得，$\\angle C=90^\\circ$，$BC=3$，$AC=4$",
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle B$ 的对边是 $AC$，$\\angle B$ 的邻边是 $BC$",
          "$\\therefore\\tan B=\\dfrac{AC}{BC}=\\dfrac{4}{3}$（锐角的正切等于对边比邻边）"
        ],
        "why": "$\\triangle ABC$ 的两条直角边正好都在网格线上，直接数格就能代入正切公式。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\tan B=\\dfrac{AC}{BC}=\\dfrac{4}{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把对边和邻边写反了，用邻边 $BC$ 除以对边 $AC$ 算成 $\\dfrac{3}{4}$，$\\dfrac{3}{4}$ 其实是 $\\tan A$ 的值。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$\\angle B$ 的对边 $AC=4$，邻边 $BC=3$，比值正好是 $\\dfrac{4}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "由勾股定理得斜边 $AB=\\sqrt{3^2+4^2}=5$，$\\dfrac{3}{5}$ 是 $\\angle B$ 的邻边比斜边，即 $\\cos B$ 的值，不是 $\\tan B$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{4}{5}$ 是 $\\angle B$ 的对边比斜边，即 $\\sin B$ 的值，不是 $\\tan B$。"
      }
    ],
    "pitfalls": [
      "把 $\\tan B$ 错记成邻边比对边，会错选 A。",
      "把正切 $\\tan B$ 与正弦 $\\sin B$ 弄混，用对边除以斜边 $5$，会错选 D。"
    ],
    "summary": "网格里求锐角正切：先找直角，数出这个角的对边和邻边，再用对边除以邻边。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "大量重复进行同一试验时，某个事件发生的频率会逐渐稳定在一个常数附近，可以把这个常数当作这个事件概率的估计值。给出多次试验的折线统计图、要求估计概率时用。"
      }
    ],
    "keys": [
      {
        "q": "统计图",
        "m": "看横轴和纵轴：横轴是移植树苗的数量，纵轴是成活的频率。",
        "at": [
          [
            1,
            "当数量达到 $10$ 千棵、$12$ 千棵、$14$ 千棵时，折线都在纵轴 $0.90$ 附近小幅波动"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计这种树苗移植成活的概率",
        "m": "找折线在右端趋于稳定的那个纵坐标数值，不是找最高点或最低点。"
      }
    ],
    "idea": "从左往右看折线统计图，看移植数量很大时，折线稳定在哪一条水平虚线附近。",
    "steps": [
      {
        "title": "读取折线稳定后的频率",
        "work": [
          "观察折线统计图，前期移植数量较少时，频率在 $0.80$ 到 $0.95$ 之间起伏较大。",
          "当数量达到 $10$ 千棵、$12$ 千棵、$14$ 千棵时，折线都在纵轴 $0.90$ 附近小幅波动。",
          "用大量重复试验稳定后的频率估计概率，这种树苗移植成活的概率约为 $0.90$。"
        ],
        "why": "试验次数越多，频率越接近真实概率，所以要看图形最右端趋于平稳的位置。"
      }
    ],
    "end": [
      1,
      "这种树苗移植成活的概率约为 $0.90$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$0.95$ 只是移植 $2$ 千棵时的频率，此时试验次数最少，不能用来估计概率。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "移植数量增大到 $10$ 千棵以上后，成活频率稳定在 $0.90$ 附近。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$0.85$ 是移植 $8$ 千棵时向下波动到的点，之后频率又回到 $0.90$ 附近。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$0.80$ 是移植 $4$ 千棵时的最低点，不是稳定后的数值。"
      }
    ],
    "pitfalls": [
      "只看第一个点（$0.95$）或最低点（$0.80$），没有看折线右端稳定后的趋势，会错选 A 或 D。"
    ],
    "summary": "看折线图估计概率：不看开头，也不看最高最低点，看最右边折线平稳贴近的那个数。"
  },
  "4": {
    "answer": "D",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心，新图形与原图形的相似比为 $k$ 时，若两个图形在原点同侧，对应点坐标乘 $k$；若两个图形在原点异侧，对应点坐标乘 $-k$。坐标系里求位似图形顶点坐标时用。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $OABC$ 与正方形 $ODEF$ 位似，点 $O$ 为位似中心",
        "m": "对应顶点按字母顺序排：$O$ 对 $O$，$A$ 对 $D$，$B$ 对 $E$，$C$ 对 $F$，所以点 $E$ 的对应点是点 $B$。",
        "at": [
          [
            2,
            "点 $E$ 与点 $B$ 是对应点"
          ]
        ]
      },
      {
        "q": "相似比为 $1:2$",
        "m": "正方形 $ODEF$ 的边长是正方形 $OABC$ 边长的 $2$ 倍。",
        "at": [
          [
            2,
            "正方形 $OABC$ 与正方形 $ODEF$ 的相似比为 $1:2$"
          ]
        ]
      },
      {
        "q": "点 $A$ 的坐标为 $(0, 2)$",
        "m": "正方形 $OABC$ 的边长 $OA=2$，由 $OA=2$ 可以写出点 $B$ 的坐标。",
        "at": [
          [
            1,
            "$\\because$ 点 $A$ 的坐标为 $(0,2)$"
          ]
        ]
      },
      {
        "q": "正方形 $OABC$ 在第一象限，正方形 $ODEF$ 在第三象限",
        "src": "题图",
        "m": "两个正方形在原点 $O$ 的异侧，横、纵坐标都要变号，点 $E$ 的横、纵坐标都是负数。",
        "at": [
          [
            1,
            "由题图知正方形 $OABC$ 在第一象限"
          ],
          [
            2,
            "由题图知正方形 $ODEF$ 在第三象限，与正方形 $OABC$ 在原点 $O$ 的异侧"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $E$ 的坐标",
        "m": "先求对应点 $B$ 的坐标，再乘 $-2$。"
      }
    ],
    "idea": "先根据点 $A$ 和正方形性质求出点 $B$ 的坐标，再看两个正方形在原点异侧且放大 $2$ 倍，把点 $B$ 的坐标乘 $-2$。",
    "steps": [
      {
        "title": "求对应点 $B$ 的坐标",
        "work": [
          "$\\because$ 点 $A$ 的坐标为 $(0,2)$",
          "$\\therefore OA=2$（点 $A$ 在 $y$ 轴正半轴上）",
          "由题图知正方形 $OABC$ 在第一象限，$AB=BC=OA=2$",
          "$\\therefore$ 点 $B$ 的坐标为 $(2,2)$（点 $B$ 在第一象限，到 $y$ 轴、$x$ 轴的距离均为 $2$）"
        ],
        "why": "字母顺序 $OABC$ 对应 $ODEF$，要求点 $E$，先找出与点 $E$ 对应的点 $B$。"
      },
      {
        "title": "由位似变化求点 $E$ 的坐标",
        "work": [
          "点 $E$ 与点 $B$ 是对应点",
          "由题图知正方形 $ODEF$ 在第三象限，与正方形 $OABC$ 在原点 $O$ 的异侧",
          "正方形 $OABC$ 与正方形 $ODEF$ 的相似比为 $1:2$，即正方形 $ODEF$ 的边长是正方形 $OABC$ 的 $2$ 倍，所以把点 $B$ 的横、纵坐标都乘 $-2$",
          "$\\therefore$ 点 $E$ 的坐标为 $(2\\times(-2),\\ 2\\times(-2))$，即 $(-4,-4)$（以原点为位似中心且在原点异侧，对应点坐标乘负的放大倍数）"
        ],
        "why": "两个图形在原点异侧，放大为原来的 $2$ 倍，横、纵坐标都要乘 $-2$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "即 $(-4,-4)$"
    ],
    "check": "正方形 $ODEF$ 边长是 $OA$ 的 $2$ 倍，即 $OD=OF=4$。点 $E$ 在第三象限，到 $y$ 轴和 $x$ 轴的距离都是 $4$，坐标正是 $(-4,-4)$。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "忘记乘放大倍数 $2$，只把点 $B(2,2)$ 变了号。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$(2,2)$ 是第一象限里点 $B$ 的坐标，既没有放大也没有变号。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$(-4,4)$ 在第二象限，而题图中的点 $E$ 在第三象限，纵坐标也应是负数。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "点 $E$ 在第三象限且正方形 $ODEF$ 边长为 $4$，坐标是 $(-4,-4)$。"
      }
    ],
    "pitfalls": [
      "忘记看两个图形在原点的同侧还是异侧，把坐标乘正 $2$ 得 $(4,4)$，或者只改横坐标符号错选 C。"
    ],
    "summary": "以原点为位似中心求坐标：先按字母顺序找对应点，再看同侧乘正倍数、异侧乘负倍数。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "反比例函数图象上点的坐标特征",
        "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$）的图象上，当且仅当横坐标与纵坐标的乘积等于 $k$，即 $xy=k$。判断哪个点在双曲线上时用。"
      }
    ],
    "keys": [
      {
        "q": "反比例函数 $y=\\frac{6}{x}$",
        "m": "这里比例系数 $k=6$，图象上每个点的横、纵坐标相乘都等于 $6$。",
        "at": [
          [
            1,
            "横坐标与纵坐标的乘积必须等于 $6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "一定在反比例函数 $y=\\frac{6}{x}$ 图象上的",
        "m": "把四个选项的横、纵坐标分别相乘，找乘积等于 $6$ 的那一项。"
      }
    ],
    "idea": "把四个点的横、纵坐标相乘，乘积等于 $6$ 的点就在图象上。",
    "steps": [
      {
        "title": "逐一计算横、纵坐标的乘积",
        "work": [
          "点在 $y=\\dfrac{6}{x}$ 的图象上，横坐标与纵坐标的乘积必须等于 $6$",
          "A：$(-2)\\times3=-6\\ne6$",
          "B：$(-2)\\times(-3)=6$",
          "C：$(-3)\\times2=-6\\ne6$",
          "D：$3\\times3=9\\ne6$",
          "只有点 $(-2,-3)$ 满足条件，选 B"
        ],
        "why": "反比例函数 $y=\\dfrac{6}{x}$ 两边乘 $x$ 就是 $xy=6$，算乘积比做除法更快，也不容易算错符号。"
      }
    ],
    "end": [
      1,
      "选 B"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "一负一正相乘得 $-6$，在 $y=-\\dfrac{6}{x}$ 的图象上，不在 $y=\\dfrac{6}{x}$ 的图象上。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "负负得正，$(-2)\\times(-3)=6$，符合 $xy=6$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "一负一正相乘得 $-6$，乘积符号不对。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把横、纵坐标错加起来当成 $3+3=6$，实际乘积是 $3\\times3=9$。"
      }
    ],
    "pitfalls": [
      "把反比例函数的乘积关系当成加法，误以为 $3+3=6$ 而错选 D。",
      "忘记“负负得正”，看到 B 项有两个负号就以为乘积是负数，不敢选 B。"
    ],
    "summary": "判断点在不在 $y=\\dfrac{k}{x}$ 图象上：直接把点的横坐标乘纵坐标，看结果是不是等于 $k$。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "圆周角定理",
        "content": "在同圆或等圆中，一条弧所对的圆周角等于这条弧所对的圆心角的一半；反过来，同弧所对的圆心角等于圆周角的 $2$ 倍。已知圆周角求同弧所对的圆心角时用。"
      }
    ],
    "keys": [
      {
        "q": "点 $A$、$B$、$C$ 在 $\\odot O$ 上",
        "m": "$\\angle ACB$ 的顶点在圆上，是圆周角；$\\angle AOB$ 的顶点在圆心，是圆心角。",
        "at": [
          [
            1,
            "$\\angle ACB$ 是 $\\overset{\\frown}{AB}$ 所对的圆周角，$\\angle AOB$ 是 $\\overset{\\frown}{AB}$ 所对的圆心角"
          ]
        ]
      },
      {
        "q": "$\\angle ACB=30^\\circ$",
        "m": "圆周角是 $30^\\circ$，乘 $2$ 就得到同弧所对的圆心角。",
        "at": [
          [
            1,
            "$\\therefore\\angle AOB=2\\angle ACB=2\\times30^\\circ=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle AOB$ 的度数",
        "m": "先确认两个角对的是同一条弧，再乘 $2$。"
      }
    ],
    "idea": "看图确认 $\\angle ACB$ 和 $\\angle AOB$ 对的都是弧 $\\overset{\\frown}{AB}$，直接用圆周角定理乘 $2$。",
    "steps": [
      {
        "title": "用圆周角定理求 $\\angle AOB$",
        "work": [
          "由题图知，$\\angle ACB$ 是 $\\overset{\\frown}{AB}$ 所对的圆周角，$\\angle AOB$ 是 $\\overset{\\frown}{AB}$ 所对的圆心角",
          "$\\therefore\\angle AOB=2\\angle ACB=2\\times30^\\circ=60^\\circ$（同弧所对的圆心角等于圆周角的 $2$ 倍）"
        ],
        "why": "两个角的两条边都经过点 $A$ 和点 $B$，对的是同一段劣弧 $\\overset{\\frown}{AB}$。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\angle AOB=2\\angle ACB=2\\times30^\\circ=60^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把圆心角和圆周角当成相等了，圆心角是圆周角的 $2$ 倍。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$30^\\circ$ 的 $2$ 倍是 $60^\\circ$，不是 $40^\\circ$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "同弧所对的圆心角等于圆周角的 $2$ 倍，$2\\times30^\\circ=60^\\circ$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$2\\times30^\\circ=60^\\circ$，不是 $65^\\circ$。"
      }
    ],
    "pitfalls": [
      "把圆心角和圆周角的关系记反，错把圆心角算成圆周角的一半 $15^\\circ$ 或相等 $30^\\circ$。"
    ],
    "summary": "看到圆里的圆心角和圆周角，先看是不是对同一条弧：圆心角在里面大一倍，圆周角在圆边小一半。"
  },
  "7": {
    "answer": "C",
    "knowledge": [
      {
        "name": "抛物线的顶点式",
        "content": "抛物线 $y=a(x-h)^2+k$（$a\\ne0$）的顶点坐标是 $(h,k)$。横坐标 $h$ 是让括号里等于 $0$ 的 $x$ 值，纵坐标 $k$ 直接带符号照抄。由顶点式读顶点坐标时用。"
      }
    ],
    "keys": [
      {
        "q": "$y=(x-3)^2+4$",
        "m": "$y=(x-3)^2+4$ 已经是顶点式，$x-3=0$ 得横坐标 $3$，括号外面的 $+4$ 就是纵坐标 $4$。",
        "at": [
          [
            1,
            "把 $y=(x-3)^2+4$ 与 $y=a(x-h)^2+k$ 对照"
          ]
        ]
      },
      {
        "goal": true,
        "q": "顶点坐标",
        "m": "注意横坐标的符号与括号里相反，纵坐标的符号与括号外相同。"
      }
    ],
    "idea": "直接与顶点式 $y=a(x-h)^2+k$ 对照，读出 $h$ 和 $k$。",
    "steps": [
      {
        "title": "对照顶点式读出顶点坐标",
        "work": [
          "把 $y=(x-3)^2+4$ 与 $y=a(x-h)^2+k$ 对照",
          "得 $h=3$，$k=4$",
          "$\\therefore$ 抛物线的顶点坐标是 $(3,4)$（顶点式 $y=a(x-h)^2+k$ 的顶点坐标为 $(h,k)$）"
        ],
        "why": "当 $x=3$ 时，$(x-3)^2=0$ 最小，此时 $y=4$，所以最低点也就是顶点是 $(3,4)$。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 抛物线的顶点坐标是 $(3,4)$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把括号里的 $-3$ 直接照抄成了横坐标，横坐标应让 $x-3=0$，是 $3$ 不是 $-3$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "横坐标和纵坐标的符号都弄反了。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "对照 $y=a(x-h)^2+k$ 得 $h=3$，$k=4$，顶点是 $(3,4)$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "纵坐标把括号外面的 $+4$ 错改成了 $-4$，纵坐标不用变号。"
      }
    ],
    "check": "把 $x=3$ 代入原式得 $y=(3-3)^2+4=4$，而代入其他任何 $x$ 值都有 $(x-3)^2>0$、$y>4$，所以 $(3,4)$ 确实是顶点。",
    "pitfalls": [
      "把 $(x-3)^2$ 里的减号带进横坐标，错写成 $(-3,4)$，会错选 A。"
    ],
    "summary": "由顶点式 $y=a(x-h)^2+k$ 读顶点：括号里反着读（令括号为 $0$），括号外顺着读。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "反比例函数图象上 $xy$ 值的大小比较",
        "content": "在第一象限内，反比例函数 $y=\\dfrac{k}{x}$（$k>0$）图象上所有点的横、纵坐标之积都等于 $k$；图象上方的点满足 $xy>k$，图象下方的点满足 $xy<k$。把实际量转化为坐标乘积并比较大小时用。"
      }
    ],
    "keys": [
      {
        "q": "优秀率（该校优秀人数与该校参加竞赛人数的比值）$y$ 与该校参加竞赛人数 $x$",
        "m": "由 $y=\\dfrac{\\text{优秀人数}}{x}$ 两边乘 $x$，得 优秀人数 $=xy$，比较优秀人数就是比较 $xy$ 的大小。",
        "at": [
          [
            1,
            "由 $y=\\dfrac{\\text{优秀人数}}{x}$ 得，各校优秀人数 $=xy$"
          ]
        ]
      },
      {
        "q": "描述乙、丁两所学校情况的点恰好在同一个反比例函数的图象上",
        "m": "乙、丁两点的横、纵坐标之积相等，都等于这条双曲线的比例系数 $k$。",
        "at": [
          [
            2,
            "$\\because$ 乙、丁两点都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上"
          ]
        ]
      },
      {
        "q": "甲点在虚线双曲线下方，丙点在虚线双曲线上方",
        "src": "题图",
        "m": "在同一横坐标处，上方点的纵坐标更大，所以乘积 $xy$ 更大；下方点的纵坐标更小，乘积 $xy$ 更小。",
        "at": [
          [
            2,
            "由题图知，甲点在虚线下方"
          ],
          [
            2,
            "丙点在虚线上方"
          ]
        ]
      },
      {
        "goal": true,
        "q": "成绩优秀人数最多的",
        "m": "找出 $xy$ 最大的那所学校。"
      }
    ],
    "idea": "先把“优秀人数”写成 $xy$，再用乙、丁所在的反比例函数曲线作标尺，比较四点 $xy$ 的大小。",
    "steps": [
      {
        "title": "把优秀人数写成 $x$ 与 $y$ 的乘积",
        "work": [
          "由 $y=\\dfrac{\\text{优秀人数}}{x}$ 得，各校优秀人数 $=xy$"
        ],
        "why": "题干问优秀人数，图中给的是 $x$ 和 $y$，必须先把要求的量和坐标联系起来。"
      },
      {
        "title": "利用虚线双曲线比较四校的 $xy$",
        "work": [
          "设经过乙、丁两点的反比例函数为 $y=\\dfrac{k}{x}$（$k>0$）",
          "$\\because$ 乙、丁两点都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
          "$\\therefore$ 乙、丁两校的优秀人数都等于 $k$（反比例函数图象上点的横、纵坐标之积等于 $k$）",
          "由题图知，甲点在虚线下方，在相同参加人数 $x$ 下，甲点的纵坐标小于双曲线上对应点的纵坐标 $\\dfrac{k}{x}$，所以甲校的 $xy<k$",
          "丙点在虚线上方，在相同参加人数 $x$ 下，丙点的纵坐标大于双曲线上对应点的纵坐标 $\\dfrac{k}{x}$，所以丙校的 $xy>k$",
          "$\\therefore$ 四校优秀人数从大到小为：丙 $>$ 乙 $=$ 丁 $>$ 甲，成绩优秀人数最多的是丙"
        ],
        "why": "曲线上的点 $xy$ 全相等，只要看哪一点跑到曲线上方，这一点的 $xy$ 就最大。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "成绩优秀人数最多的是丙"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "甲点虽然位置靠上、优秀率最高，但参加人数很少，且点在虚线双曲线下方，乘积 $xy<k$，优秀人数反而最少。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "乙点在虚线双曲线上，优秀人数等于 $k$，和丁校一样，不如在曲线上方的丙校多。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "丙点在虚线双曲线的上方，满足 $xy>k$，优秀人数最多。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "丁点虽然参加人数最多，但优秀率低，点在虚线双曲线上，优秀人数只等于 $k$。"
      }
    ],
    "pitfalls": [
      "把优秀率高当成优秀人数多，只看纵坐标最高而错选 A。",
      "把参加人数多当成优秀人数多，只看横坐标最大而错选 D。"
    ],
    "summary": "实际问题结合反比例函数图象：先看要求的量是不是 $xy$，再把双曲线当标尺，上方点 $xy$ 大，下方点 $xy$ 小。"
  },
  "9": {
    "answer": "D",
    "knowledge": [
      {
        "name": "旋转型全等（两角及其夹边分别相等，ASA）",
        "content": "两个三角形有两角及其夹边对应相等，这两个三角形全等。正方形中遇到过一个顶点的两条互相垂直的线段，常延长邻边构造全等直角三角形。"
      },
      {
        "name": "平行线构成的相似三角形",
        "content": "平行于三角形一边的直线截其他两边或两边的延长线，所得的三角形与原三角形相似（A 字型或 X 字型），对应边成比例。正方形对边平行时常用来转化线段比。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形两条直角边的平方和等于斜边的平方。已知正方形边长和 $CG$ 求斜边 $DG$ 时用。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "四条边相等，四个角都是 $90^\\circ$，对边平行，对角线 $AC=\\sqrt{2}CD$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ],
          [
            3,
            "$\\because$ 四边形 $ABCD$ 是正方形，$AC$ 是对角线"
          ]
        ]
      },
      {
        "q": "$\\frac{GC}{BG}=\\frac{1}{2}$",
        "m": "$BC$ 被分成 $1$ 份和 $2$ 份，共 $3$ 份，所以 $GC=\\dfrac{1}{3}BC=\\dfrac{1}{3}CD$。",
        "at": [
          [
            2,
            "$\\because\\dfrac{GC}{BG}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "$DE\\perp DG$",
        "m": "$\\angle EDG=90^\\circ$，与正方形的 $\\angle ADC=90^\\circ$ 合起来，能推出 $\\angle ADH=\\angle CDG$。",
        "at": [
          [
            1,
            "$\\because DE\\perp DG$"
          ]
        ]
      },
      {
        "q": "$AE=3$",
        "m": "$AE=3$ 是全题唯一给出的具体长度，先通过相似把 $AE$ 和 $AC$ 联系起来，就能求出正方形边长。",
        "at": [
          [
            2,
            "代入 $AE=3$，得 $\\dfrac{3}{3+AC}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$DF$ 的长",
        "m": "$DF$ 在线段 $DG$ 上，先求 $DG$ 的长，再求 $DF$ 占 $DG$ 的几分之几。"
      }
    ],
    "idea": "延长 $BA$ 交 $DE$ 于点 $H$，把直角三角形 $CDG$ 通过全等搬到 $\\triangle ADH$；再用平行线相似由 $AE=3$ 算出对角线 $AC$ 和边长 $CD$，最后算 $DG$ 并按比例分出 $DF$。",
    "steps": [
      {
        "title": "延长 $BA$ 交 $DE$ 于点 $H$，证 $\\triangle ADH\\cong\\triangle CDG$",
        "work": [
          "延长 $BA$ 交 $DE$ 于点 $H$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AD=CD$，$\\angle BAD=\\angle ADC=\\angle C=90^\\circ$（正方形的四条边相等，四个角都是直角）",
          "$\\therefore\\angle HAD=180^\\circ-\\angle BAD=90^\\circ$（平角是 $180^\\circ$），故 $\\angle HAD=\\angle C$",
          "$\\because DE\\perp DG$",
          "$\\therefore\\angle EDG=90^\\circ$（垂线的定义），即 $\\angle ADH+\\angle ADG=90^\\circ$",
          "又 $\\because\\angle CDG+\\angle ADG=\\angle ADC=90^\\circ$",
          "$\\therefore\\angle ADH=\\angle CDG$（同角的余角相等，图中绿色弧）",
          "在 $\\triangle ADH$（图中蓝色区域）和 $\\triangle CDG$（图中橙色区域）中，$\\angle HAD=\\angle C$，$AD=CD$，$\\angle ADH=\\angle CDG$",
          "$\\therefore\\triangle ADH\\cong\\triangle CDG$（ASA）",
          "$\\therefore AH=CG$（全等三角形的对应边相等）"
        ],
        "why": "$\\angle EDG=90^\\circ$ 和 $\\angle ADC=90^\\circ$ 共用顶点 $D$，延长 $BA$ 就能把 $\\triangle CDG$ 绕点 $D$ 转 $90^\\circ$ 变成全等的 $\\triangle ADH$。"
      },
      {
        "title": "用相似求出对角线 $AC$ 的长",
        "work": [
          "$\\because\\dfrac{GC}{BG}=\\dfrac{1}{2}$",
          "$\\therefore BG=2GC$，$BC=BG+GC=3GC$",
          "$\\because BC=CD$，$AH=GC$",
          "$\\therefore\\dfrac{AH}{CD}=\\dfrac{GC}{3GC}=\\dfrac{1}{3}$",
          "$\\because AB\\parallel CD$，点 $H$ 在 $BA$ 的延长线上",
          "$\\therefore AH\\parallel CD$",
          "$\\therefore\\angle EAH=\\angle ECD$，$\\angle EHA=\\angle EDC$（两直线平行，同位角相等）",
          "$\\therefore\\triangle EAH\\sim\\triangle ECD$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AE}{EC}=\\dfrac{AH}{CD}=\\dfrac{1}{3}$（相似三角形的对应边成比例）",
          "又 $EC=AE+AC$，代入 $AE=3$，得 $\\dfrac{3}{3+AC}=\\dfrac{1}{3}$",
          "$3+AC=9$（交叉相乘）",
          "$AC=6$（移项）"
        ],
        "why": "做出点 $H$ 后，$AH$ 与 $CD$ 平行，点 $E$、$A$、$C$ 共线，正好出现 A 字型相似，把已知的 $AE=3$ 和未知的 $AC$ 连了起来。"
      },
      {
        "title": "求正方形边长 $CD$ 和线段 $DG$ 的长",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形，$AC$ 是对角线",
          "$\\therefore AD=CD$，$\\angle ADC=90^\\circ$",
          "由勾股定理得 $CD^2+AD^2=AC^2$，即 $2CD^2=6^2=36$",
          "$CD^2=18$（两边都除以 $2$）",
          "$CD=\\sqrt{18}=3\\sqrt{2}$（边长为正数）",
          "$\\therefore AD=3\\sqrt{2}$，$CG=\\dfrac{1}{3}CD=\\sqrt{2}$",
          "在 $\\mathrm{Rt}\\triangle DCG$ 中，$\\angle C=90^\\circ$",
          "$\\therefore DG=\\sqrt{CD^2+CG^2}=\\sqrt{(3\\sqrt{2})^2+(\\sqrt{2})^2}=\\sqrt{18+2}=\\sqrt{20}=2\\sqrt{5}$（勾股定理）"
        ],
        "why": "求出正方形边长后，$\\mathrm{Rt}\\triangle DCG$ 的两条直角边都知道了，马上能算出 $DG$。"
      },
      {
        "title": "用 X 字型相似把 $DG$ 按比例分成 $DF$ 和 $FG$",
        "work": [
          "$\\because AD\\parallel BC$，点 $G$ 在 $BC$ 上",
          "$\\therefore AD\\parallel CG$",
          "$\\therefore\\angle FAD=\\angle FCG$，$\\angle FDA=\\angle FGC$（两直线平行，内错角相等）",
          "$\\therefore\\triangle AFD\\sim\\triangle CFG$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DF}{FG}=\\dfrac{AD}{CG}=\\dfrac{3\\sqrt{2}}{\\sqrt{2}}=3$（相似三角形的对应边成比例）",
          "$\\therefore DF$ 占 $DG$ 的 $\\dfrac{3}{3+1}=\\dfrac{3}{4}$",
          "$\\therefore DF=\\dfrac{3}{4}DG=\\dfrac{3}{4}\\times2\\sqrt{5}=\\dfrac{3\\sqrt{5}}{2}$"
        ],
        "why": "$F$ 是对角线 $AC$ 和 $DG$ 的交点，$AD\\parallel CG$ 直接给出 $DF$ 与 $FG$ 的比。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "$\\therefore DF=\\dfrac{3}{4}DG=\\dfrac{3}{4}\\times2\\sqrt{5}=\\dfrac{3\\sqrt{5}}{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 395.54\"><polygon points=\"150.92,149.02 340.21,149.02 150.92,85.92\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"340.21,338.31 340.21,149.02 277.11,338.31\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"150.92,149.02 150.92,338.31 340.21,338.31 340.21,149.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.28\" y1=\"54.38\" x2=\"340.21\" y2=\"338.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"340.21\" y1=\"149.02\" x2=\"277.11\" y2=\"338.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"340.21\" y1=\"149.02\" x2=\"56.28\" y2=\"54.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.92\" y1=\"149.02\" x2=\"150.92\" y2=\"85.92\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"150.92,140.02 159.92,140.02 159.92,149.02\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"340.21,329.31 331.21,329.31 331.21,338.31\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"331.67,146.17 328.83,154.71 337.36,157.56\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M312.21,149.02 A28,28 0 0,1 313.65,140.17\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M340.21,177.02 A28,28 0 0,1 331.36,175.58\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"150.92\" cy=\"149.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.92\" y=\"154.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"150.92\" cy=\"338.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.92\" y=\"352.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"340.21\" cy=\"338.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"346.21\" y=\"352.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"340.21\" cy=\"149.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.21\" y=\"151.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"56.28\" cy=\"54.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.28\" y=\"50.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"277.11\" cy=\"338.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271.11\" y=\"355.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"292.89\" cy=\"290.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"276.89\" y=\"300.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"150.92\" cy=\"85.92\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"155.92\" y=\"77.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "延长 $BA$ 交 $DE$ 于点 $H$，构造全等三角形 $ADH$ 与 $CDG$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "延长 $BA$ 交 $DE$ 于点 $H$ 得到的辅助线 $AH$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ADH$，与 $\\triangle CDG$ 全等"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle CDG$，与 $\\triangle ADH$ 全等"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角：$\\angle ADH=\\angle CDG$"
          }
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "正确结果 $DF=\\dfrac{3\\sqrt{5}}{2}$ 含有 $\\sqrt{5}$，与 $2\\sqrt{2}$ 不符。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $DF:FG=3:1$ 错算成 $2:1$（误用了 $BG:GC=2:1$），用 $\\dfrac{2}{3}\\times2\\sqrt{5}$ 就会算出 $\\dfrac{4\\sqrt{5}}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "由 $AC=6$ 错以为 $DF=\\dfrac{3}{4}AC=\\dfrac{9}{2}$，混淆了 $AC$ 和 $DG$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$DG=2\\sqrt{5}$ 且 $DF=\\dfrac{3}{4}DG$，算得 $DF=\\dfrac{3\\sqrt{5}}{2}$。"
      }
    ],
    "pitfalls": [
      "把 $\\dfrac{GC}{BG}=\\dfrac{1}{2}$ 当成 $\\dfrac{GC}{BC}=\\dfrac{1}{2}$，错以为 $G$ 是 $BC$ 中点，后面比例全错。",
      "把 $DF:FG$ 错写成 $BG:GC=2:1$。$AD$ 等于整条边 $BC$，是 $GC$ 的 $3$ 倍，所以 $DF:FG=3:1$。"
    ],
    "summary": "正方形内有共顶点的直角时，延长邻边构造全等三角形转化线段，再利用正方形对边平行找相似求长。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "二次函数图象与系数 $a$、$b$、$c$ 的关系",
        "content": "抛物线 $y=ax^2+bx+c$（$a\\ne0$）：$a$ 决定开口方向（开口向下 $a<0$）；对称轴为直线 $x=-\\dfrac{b}{2a}$；与 $y$ 轴交点 $(0,c)$ 决定 $c$ 的符号；与 $x$ 轴有两个交点时判别式 $b^2-4ac>0$。看图判断系数式子正负时用。"
      },
      {
        "name": "利用特殊点和对称性判断代数式正负",
        "content": "当 $x=2$ 时 $y=4a+2b+c$，当 $x=-1$ 时 $y=a-b+c$；关于对称轴对称的两个点纵坐标相等。题目出现 $4a+2b+c$、$3a+c$ 等式子时，代入特殊 $x$ 值并结合 $b=-2a$ 消元。"
      }
    ],
    "keys": [
      {
        "q": "对称轴是直线 $x=1$",
        "m": "由 $-\\dfrac{b}{2a}=1$ 可以立刻得到 $b=-2a$，还能用对称性找 $x=2$ 的对称点 $x=0$。",
        "at": [
          [
            2,
            "$\\because$ 对称轴是直线 $x=1$"
          ],
          [
            3,
            "$\\because x=0$ 和 $x=2$ 关于直线 $x=1$ 对称"
          ]
        ]
      },
      {
        "q": "抛物线开口向下，与 $x$ 轴有两个交点，与 $y$ 轴交在正半轴，在 $x=-1$ 处图象在 $x$ 轴下方",
        "src": "题图",
        "m": "依次读出：$a<0$，$b^2-4ac>0$，$c>0$，且当 $x=-1$ 时 $y<0$。",
        "at": [
          [
            1,
            "由题图知，抛物线与 $x$ 轴有两个不同的交点"
          ],
          [
            2,
            "$\\because$ 抛物线开口向下"
          ],
          [
            2,
            "$\\because$ 抛物线与 $y$ 轴的交点 $(0,c)$ 在 $x$ 轴上方"
          ],
          [
            4,
            "由题图知，$-1$ 在左侧交点的左边，当 $x=-1$ 时抛物线在 $x$ 轴下方"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确结论的个数",
        "m": "五个结论要逐个判断对错，再数正确的有几个。"
      }
    ],
    "idea": "先从图里读出交点个数、$a$、$b$、$c$ 的符号以及 $b=-2a$，判断①②③；再用对称性看 $x=2$ 判断④，用 $x=-1$ 代入并消去 $b$ 判断⑤。",
    "steps": [
      {
        "title": "看与 $x$ 轴的交点个数，判断结论①",
        "work": [
          "由题图知，抛物线与 $x$ 轴有两个不同的交点（图中蓝色点）",
          "$\\therefore$ 方程 $ax^2+bx+c=0$ 有两个不相等的实数根（抛物线与 $x$ 轴交点的横坐标就是方程的根）",
          "$\\therefore b^2-4ac>0$（一元二次方程根的判别式大于 $0$）",
          "$\\therefore b^2>4ac$（移项）",
          "结论①正确"
        ],
        "why": "看到 $b^2>4ac$，就想到判别式 $b^2-4ac$，直接数抛物线和 $x$ 轴有几个交点。"
      },
      {
        "title": "定出 $a$、$b$、$c$ 的符号与关系，判断结论②和③",
        "work": [
          "$\\because$ 抛物线开口向下",
          "$\\therefore a<0$（开口向下的抛物线二次项系数小于 $0$）",
          "$\\because$ 对称轴是直线 $x=1$",
          "$\\therefore -\\dfrac{b}{2a}=1$（抛物线的对称轴公式）",
          "$\\therefore b=-2a$（两边都乘 $-2a$）",
          "$\\therefore 2a+b=0$（移项），结论③正确",
          "$\\because a<0$，$\\therefore b=-2a>0$（负数乘 $-2$ 是正数）",
          "$\\because$ 抛物线与 $y$ 轴的交点 $(0,c)$ 在 $x$ 轴上方",
          "$\\therefore c>0$（与 $y$ 轴交在正半轴时常数项大于 $0$）",
          "$\\therefore abc<0$（一个负数乘两个正数，积是负数）",
          "结论②错误"
        ],
        "why": "对称轴直线 $x=1$ 同时给出 $b$ 的符号和 $2a+b=0$ 这个等式。"
      },
      {
        "title": "利用对称性求 $x=2$ 时的函数值，判断结论④",
        "work": [
          "当 $x=2$ 时，$y=a\\times2^2+b\\times2+c=4a+2b+c$",
          "当 $x=0$ 时，$y=c$",
          "$\\because x=0$ 和 $x=2$ 关于直线 $x=1$ 对称（图中绿色虚线）",
          "$\\therefore 4a+2b+c=c$（抛物线上关于对称轴对称的两个点纵坐标相等）",
          "$\\because c>0$",
          "$\\therefore 4a+2b+c>0$（等量代换）",
          "结论④正确"
        ],
        "why": "$4a+2b+c$ 正好是 $x=2$ 时的纵坐标，而 $x=2$ 与 $x=0$ 对称，不用估位置就能直接看出和 $c$ 相等。"
      },
      {
        "title": "代入 $x=-1$ 并消去 $b$，判断结论⑤",
        "work": [
          "当 $x=-1$ 时，$y=a\\times(-1)^2+b\\times(-1)+c=a-b+c$",
          "由第 2 步知 $b=-2a$，代入得 $a-b+c=a-(-2a)+c=3a+c$",
          "由题图知，$-1$ 在左侧交点的左边，当 $x=-1$ 时抛物线在 $x$ 轴下方（图中红色虚线）",
          "$\\therefore$ 当 $x=-1$ 时，$y<0$",
          "$\\therefore 3a+c<0$（等量代换）",
          "结论⑤正确",
          "综上，①③④⑤正确，共 $4$ 个"
        ],
        "why": "结论⑤只有 $a$ 和 $c$、没有 $b$，把 $b=-2a$ 代进 $x=-1$ 的式子 $a-b+c$，恰好凑出 $3a+c$。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "综上，①③④⑤正确，共 $4$ 个"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 362.17\"><line x1=\"26\" y1=\"231.03\" x2=\"394\" y2=\"231.03\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"173.2\" y1=\"336.17\" x2=\"173.2\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,231.03 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M173.2,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"97.63,385.66 99.27,377.7 100.91,369.85 102.56,362.1 104.2,354.45 105.84,346.9 107.49,339.46 109.13,332.12 110.77,324.88 112.41,317.74 114.06,310.71 115.7,303.78 117.34,296.95 118.99,290.22 120.63,283.6 122.27,277.08 123.91,270.66 125.56,264.35 127.2,258.14 128.84,252.03 130.49,246.02 132.13,240.12 133.77,234.31 135.41,228.62 137.06,223.02 138.7,217.53 140.34,212.14 141.99,206.85 143.63,201.66 145.27,196.58 146.91,191.6 148.56,186.72 150.2,181.95 151.84,177.28 153.49,172.71 155.13,168.24 156.77,163.88 158.41,159.62 160.06,155.46 161.7,151.4 163.34,147.45 164.99,143.6 166.63,139.85 168.27,136.2 169.91,132.66 171.56,129.22 173.2,125.89 174.84,122.65 176.49,119.52 178.13,116.49 179.77,113.56 181.41,110.74 183.06,108.02 184.7,105.4 186.34,102.89 187.99,100.47 189.63,98.16 191.27,95.95 192.91,93.85 194.56,91.85 196.2,89.95 197.84,88.15 199.49,86.46 201.13,84.87 202.77,83.38 204.41,81.99 206.06,80.71 207.7,79.53 209.34,78.45 210.99,77.47 212.63,76.6 214.27,75.83 215.91,75.16 217.56,74.6 219.2,74.14 220.84,73.78 222.49,73.52 224.13,73.37 225.77,73.31 227.41,73.37 229.06,73.52 230.7,73.78 232.34,74.14 233.99,74.6 235.63,75.16 237.27,75.83 238.91,76.6 240.56,77.47 242.2,78.45 243.84,79.53 245.49,80.71 247.13,81.99 248.77,83.38 250.41,84.87 252.06,86.46 253.7,88.15 255.34,89.95 256.99,91.85 258.63,93.85 260.27,95.95 261.91,98.16 263.56,100.47 265.2,102.89 266.84,105.4 268.49,108.02 270.13,110.74 271.77,113.56 273.41,116.49 275.06,119.52 276.7,122.65 278.34,125.89 279.99,129.22 281.63,132.66 283.27,136.2 284.91,139.85 286.56,143.6 288.2,147.45 289.84,151.4 291.49,155.46 293.13,159.62 294.77,163.88 296.41,168.24 298.06,172.71 299.7,177.28 301.34,181.95 302.99,186.72 304.63,191.6 306.27,196.58 307.91,201.66 309.56,206.85 311.2,212.14 312.84,217.53 314.49,223.02 316.13,228.62 317.77,234.31 319.41,240.12 321.06,246.02 322.7,252.03 324.34,258.14 325.99,264.35 327.63,270.66 329.27,277.08 330.91,283.6 332.56,290.22 334.2,296.95 335.84,303.78 337.49,310.71 339.13,317.74 340.77,324.88 342.41,332.12 344.06,339.46 345.7,346.9 347.34,354.45 348.99,362.1 350.63,369.85 352.27,377.7 353.91,385.66\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"225.77\" y1=\"315.14\" x2=\"225.77\" y2=\"41.77\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"225.77\" y1=\"228.03\" x2=\"225.77\" y2=\"234.03\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"173.2\" y1=\"125.89\" x2=\"278.34\" y2=\"125.89\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.34\" y1=\"231.03\" x2=\"278.34\" y2=\"125.89\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.34\" y1=\"228.03\" x2=\"278.34\" y2=\"234.03\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><line x1=\"120.63\" y1=\"231.03\" x2=\"120.63\" y2=\"283.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"120.63\" y1=\"228.03\" x2=\"120.63\" y2=\"234.03\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"390\" y=\"249.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"181.2\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"159.2\" y=\"247.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"231.77\" y=\"51.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">x = 1</text><text x=\"231.77\" y=\"247.03\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><circle cx=\"173.2\" cy=\"125.89\" r=\"3\" fill=\"#16a34a\"/><text x=\"159.2\" y=\"122.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">c</text><circle cx=\"278.34\" cy=\"125.89\" r=\"3\" fill=\"#16a34a\"/><text x=\"284.34\" y=\"121.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">(2, c)</text><text x=\"283.34\" y=\"247.03\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2</text><circle cx=\"120.63\" cy=\"283.6\" r=\"3\" fill=\"#e11d48\"/><text x=\"48.63\" y=\"289.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">(-1, 3a+c)</text><text x=\"102.63\" y=\"246.03\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><circle cx=\"134.72\" cy=\"231.03\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"316.83\" cy=\"231.03\" r=\"3.2\" fill=\"#2563eb\"/></svg>",
        "caption": "用交点个数、对称点 $(2,c)$ 和 $x=-1$ 处的纵坐标判断五个结论",
        "legend": [
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "抛物线与 $x$ 轴的两个交点（结论①）"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "$x=0$ 与 $x=2$ 关于直线 $x=1$ 对称，纵坐标都是 $c>0$（结论④）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "$x=-1$ 时点 $(-1,3a+c)$ 在 $x$ 轴下方，纵坐标小于 $0$（结论⑤）"
          }
        ]
      }
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "①③④⑤都正确，只有②错误，共有 $4$ 个正确结论。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "漏判了⑤（没有把 $b=-2a$ 代入 $a-b+c$）或错判了④，少算了 $1$ 个。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "只判断出了最直接的①和③，漏掉了④和⑤。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把多个正确结论都判错了，实际有 $4$ 个正确。"
      }
    ],
    "check": "取一条完全符合题图特征的具体抛物线 $y=-x^2+2x+2$（$a=-1$，$b=2$，$c=2$，开口向下、对称轴 $x=1$、$y(0)=2>1$、$y(-1)=-1<0$）：① $b^2=4>4ac=-8$ 成立；② $abc=-4<0$ 不成立；③ $2a+b=-2+2=0$ 成立；④ $4a+2b+c=2>0$ 成立；⑤ $3a+c=-1<0$ 成立。共 $4$ 个正确。",
    "pitfalls": [
      "看到 $3a+c$ 不知道代哪个 $x$ 值，漏掉把 $b=-2a$ 代入 $a-b+c$ 消元这一步，会错选 B。",
      "把对称轴公式 $-\\dfrac{b}{2a}=1$ 里的负号漏掉，得出 $b=2a<0$，会把②③⑤全判错。"
    ],
    "summary": "二次函数图象结论题：看到只有 $a$、$c$ 的式子，就先代 $x=\\pm1$ 再用对称轴给出的 $b$ 与 $a$ 的关系消去 $b$。"
  },
  "11": {
    "answer": "$30^\\circ$",
    "knowledge": [
      {
        "name": "特殊角的三角函数值",
        "content": "$\\sin 30^\\circ=\\dfrac{1}{2}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$。已知锐角的正弦值求角的度数时直接对照使用。"
      }
    ],
    "keys": [
      {
        "q": "锐角 $\\alpha$",
        "m": "说明 $0^\\circ<\\alpha<90^\\circ$，对应唯一的特殊角。",
        "at": [
          [
            1,
            "$\\because\\alpha$ 是锐角"
          ]
        ]
      },
      {
        "q": "$\\sin\\alpha=\\frac{1}{2}$",
        "m": "回忆 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的正弦值，正弦等于 $\\dfrac{1}{2}$ 的锐角是 $30^\\circ$。",
        "at": [
          [
            1,
            "$\\sin 30^\\circ=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle\\alpha$ 的度数",
        "m": "记住要带上度数的符号 $^\\circ$。"
      }
    ],
    "idea": "直接对照特殊角的正弦值表得出度数。",
    "steps": [
      {
        "title": "对照特殊角正弦值",
        "work": [
          "$\\because\\alpha$ 是锐角，$\\sin\\alpha=\\dfrac{1}{2}$，且 $\\sin 30^\\circ=\\dfrac{1}{2}$",
          "$\\therefore\\angle\\alpha=30^\\circ$"
        ],
        "why": "$\\dfrac{1}{2}$ 是最常用的特殊角正弦值，直接对应 $30^\\circ$。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\angle\\alpha=30^\\circ$"
    ],
    "pitfalls": [
      "把 $\\sin 30^\\circ=\\dfrac{1}{2}$ 和 $\\cos 60^\\circ=\\dfrac{1}{2}$ 记混，错填成 $60^\\circ$。",
      "忘记写度数单位符号 $^\\circ$。"
    ],
    "summary": "记牢特殊角正弦：$\\sin 30^\\circ=\\dfrac{1}{2}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$，随角度增大而增大。"
  },
  "12": {
    "answer": "$\\frac{2}{9}$",
    "knowledge": [
      {
        "name": "用列表法求两步等可能事件的概率",
        "content": "试验分两步且每步各种结果出现的可能性相同时，用表格列出所有等可能结果，概率等于符合条件的结果数除以总结果数。注意区分“放回”与“不放回”。"
      }
    ],
    "keys": [
      {
        "q": "红、黄、蓝 $3$ 球",
        "m": "第一次摸球有 $3$ 种等可能的结果。",
        "at": [
          [
            1,
            "第一次摸球有红、黄、蓝 $3$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "放回，再摸一次",
        "m": "摸出的球放回袋子了，第二次仍然有 $3$ 种结果，可以摸到同一种颜色的球。",
        "at": [
          [
            1,
            "放回后再摸一次，第二次仍有 $3$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "摸到一黄一蓝的概率",
        "m": "不限定顺序，（黄，蓝）和（蓝，黄）都算符合要求。"
      }
    ],
    "idea": "列表写出有放回摸两次的全部 $9$ 种结果，再数出“一黄一蓝”的种数并相除。",
    "steps": [
      {
        "title": "列表列出所有结果，计算概率",
        "work": [
          "第一次摸球有红、黄、蓝 $3$ 种等可能的结果，放回后再摸一次，第二次仍有 $3$ 种等可能的结果，列表见下方图解",
          "由表格可知，共有 $3\\times3=9$ 种等可能的结果",
          "其中摸到一黄一蓝的结果有（黄，蓝）和（蓝，黄），共 $2$ 种（图中红色底纹格子）",
          "$\\therefore P=\\dfrac{2}{9}$（等可能事件的概率等于符合条件的结果数除以总结果数）"
        ],
        "why": "列表能清楚看到（黄，蓝）和（蓝，黄）是两种不同的有序结果，不会漏数。"
      }
    ],
    "end": [
      1,
      "$\\therefore P=\\dfrac{2}{9}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 182\"><rect x=\"288\" y=\"94\" width=\"90\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"198\" y=\"132\" width=\"90\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"198\" y1=\"12\" x2=\"198\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"288\" y1=\"12\" x2=\"288\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"378\" y1=\"12\" x2=\"378\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"378\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"378\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"378\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"378\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"378\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一次</text><text x=\"153\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">红</text><text x=\"243\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">黄</text><text x=\"333\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">蓝</text><text x=\"60\" y=\"81\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">红</text><text x=\"153\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(红, 红)</text><text x=\"243\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(红, 黄)</text><text x=\"333\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(红, 蓝)</text><text x=\"60\" y=\"119\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">黄</text><text x=\"153\" y=\"119\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(黄, 红)</text><text x=\"243\" y=\"119\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(黄, 黄)</text><text x=\"333\" y=\"119\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(黄, 蓝)</text><text x=\"60\" y=\"157\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">蓝</text><text x=\"153\" y=\"157\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(蓝, 红)</text><text x=\"243\" y=\"157\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(蓝, 黄)</text><text x=\"333\" y=\"157\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(蓝, 蓝)</text></svg>",
        "caption": "有放回摸两次球的 $3\\times3$ 结果列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "符合“一黄一蓝”的 $2$ 种结果：（黄，蓝）和（蓝，黄）"
          }
        ]
      }
    ],
    "pitfalls": [
      "漏看“放回”，把相同颜色的 $3$ 种结果去掉，算成 $\\dfrac{2}{6}=\\dfrac{1}{3}$。",
      "把（黄，蓝）和（蓝，黄）错当成同一种结果，只数 $1$ 种而错填 $\\dfrac{1}{9}$。"
    ],
    "summary": "两步摸球求概率：先看清放回还是不放回，再列表把所有有序结果列全，不重不漏地数。"
  },
  "13": {
    "answer": "4",
    "knowledge": [
      {
        "name": "反比例函数比例系数 $k$ 的几何意义",
        "content": "过反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）图象上任意一点向坐标轴作垂线，所取的点、垂足与原点构成的直角三角形的面积等于 $\\dfrac{1}{2}|k|$。已知这个直角三角形的面积求 $k$ 时，还要由图象所在象限确定 $k$ 的正负。"
      }
    ],
    "keys": [
      {
        "q": "$A$ 是反比例函数 $y=\\frac{k}{x}$ 的图象上一点，$AB\\perp y$ 轴于点 $B$",
        "m": "$\\triangle ABO$ 的面积等于 $\\dfrac{1}{2}|k|$。",
        "at": [
          [
            1,
            "$\\therefore S_{\\triangle ABO}=\\dfrac{1}{2}|k|$"
          ]
        ]
      },
      {
        "q": "$\\triangle ABO$ 的面积为 $2$",
        "m": "列出 $\\dfrac{1}{2}|k|=2$，先求出 $|k|$。",
        "at": [
          [
            1,
            "$\\dfrac{1}{2}|k|=2$"
          ]
        ]
      },
      {
        "q": "双曲线在第一、三象限（点 $A$ 在第三象限）",
        "src": "题图",
        "m": "反比例函数图象在第一、三象限时，比例系数 $k>0$。",
        "at": [
          [
            2,
            "由题图知，反比例函数图象在第一、三象限"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$k$ 的值",
        "m": "求出 $|k|$ 后，一定要根据象限确定正负号。"
      }
    ],
    "idea": "先用面积公式求出 $|k|$，再看图象在第一、三象限确定 $k$ 是正数。",
    "steps": [
      {
        "title": "由三角形面积求 $|k|$",
        "work": [
          "$\\because$ 点 $A$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，$AB\\perp y$ 轴于点 $B$",
          "$\\therefore S_{\\triangle ABO}=\\dfrac{1}{2}|k|$（反比例函数比例系数 $k$ 的几何意义）",
          "$\\dfrac{1}{2}|k|=2$（代入 $S_{\\triangle ABO}=2$）",
          "$|k|=4$（两边都乘 $2$）"
        ],
        "why": "设点 $A(x,y)$，则 $AB=|x|$，$OB=|y|$，面积是 $\\dfrac{1}{2}|x|\\cdot|y|=\\dfrac{1}{2}|xy|=\\dfrac{1}{2}|k|$。"
      },
      {
        "title": "由图象所在象限确定 $k$ 的符号",
        "work": [
          "由题图知，反比例函数图象在第一、三象限",
          "$\\therefore k>0$（反比例函数图象在第一、三象限时比例系数大于 $0$）",
          "$\\therefore k=4$（结合 $|k|=4$ 且 $k>0$）"
        ],
        "why": "绝对值等于 $4$ 的数有 $4$ 和 $-4$ 两个，必须结合图象所在的象限决定取哪一个。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore k=4$"
    ],
    "check": "取第三象限的点 $A(-2,-2)$，满足 $y=\\dfrac{4}{x}$，垂足 $B(0,-2)$，则 $AB=2$，$OB=2$，$S_{\\triangle ABO}=\\dfrac{1}{2}\\times2\\times2=2$，完全符合。",
    "pitfalls": [
      "看见点 $A$ 在第三象限、坐标都是负数，就错以为 $k<0$ 而填 $-4$。第三象限里横、纵坐标同为负，相乘 $k=xy$ 反而是正数。",
      "把面积公式 $\\dfrac{1}{2}|k|$ 里的 $\\dfrac{1}{2}$ 漏掉，错填 $2$。"
    ],
    "summary": "已知反比例函数上一点与坐标轴围成的三角形面积求 $k$：先用面积乘 $2$ 得 $|k|$，再看象限定符号（一三象限为正，二四象限为负）。"
  },
  "14": {
    "answer": "$4-\\pi$",
    "knowledge": [
      {
        "name": "扇形面积公式",
        "content": "圆心角为 $n^\\circ$、半径为 $r$ 的扇形面积为 $S_{\\text{扇形}}=\\dfrac{n\\pi r^2}{360}$。求不规则弯曲图形的面积时，常拆成三角形与扇形的差。"
      },
      {
        "name": "正方形对角线的性质",
        "content": "正方形的对角线平分一组对角，把 $90^\\circ$ 的内角平分成两个 $45^\\circ$ 角，且把正方形分成两个全等的等腰直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$ 的边长为 $2$",
        "m": "两个扇形的半径都是 $2$，整个正方形面积是 $2\\times2=4$。",
        "at": [
          [
            1,
            "$\\because$ 正方形 $ABCD$ 的边长为 $2$"
          ],
          [
            2,
            "两扇形的半径均为 $r=AB=2$"
          ]
        ]
      },
      {
        "q": "连接 $BD$",
        "m": "对角线 $BD$ 把正方形分成两个面积相等的三角形，且 $\\angle ABD=\\angle CDB=45^\\circ$。",
        "at": [
          [
            1,
            "$BD$ 是正方形的对角线"
          ]
        ]
      },
      {
        "q": "分别以 $B$、$D$ 为圆心，以 $AB$ 长为半径画弧，交 $BD$ 于 $E$、$F$ 两点",
        "m": "弧 $AE$ 属于圆心为 $B$ 的扇形 $BAE$，弧 $CF$ 属于圆心为 $D$ 的扇形 $DCF$，两扇形圆心角都是 $45^\\circ$。",
        "at": [
          [
            2,
            "扇形 $BAE$（图中蓝色区域）与扇形 $DCF$（图中绿色区域）的圆心角都是 $45^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "图中阴影部分的面积",
        "m": "两块阴影分别等于各自所在的直角三角形面积减去对应的 $45^\\circ$ 扇形面积。"
      }
    ],
    "idea": "沿对角线 $BD$ 分开看：上面阴影是 $\\triangle ABD$ 减去扇形 $BAE$，下面阴影是 $\\triangle CBD$ 减去扇形 $DCF$，合起来就是正方形面积减去两个 $45^\\circ$ 扇形面积。",
    "steps": [
      {
        "title": "求两个三角形的面积和扇形的圆心角",
        "work": [
          "$\\because$ 正方形 $ABCD$ 的边长为 $2$，$BD$ 是正方形的对角线",
          "$\\therefore\\angle A=\\angle C=90^\\circ$，$\\angle ABD=\\angle CDB=45^\\circ$（正方形的四个角都是直角，对角线平分一组对角）",
          "$S_{\\triangle ABD}=\\dfrac{1}{2}\\times2\\times2=2$，$S_{\\triangle CBD}=\\dfrac{1}{2}\\times2\\times2=2$"
        ],
        "why": "对角线 $BD$ 正好把两块阴影分开，也直接给出两个扇形的圆心角 $45^\\circ$。"
      },
      {
        "title": "求两个扇形面积，用差算出阴影面积",
        "work": [
          "两扇形的半径均为 $r=AB=2$，扇形 $BAE$（图中蓝色区域）与扇形 $DCF$（图中绿色区域）的圆心角都是 $45^\\circ$",
          "$\\therefore S_{\\text{扇形}BAE}=S_{\\text{扇形}DCF}=\\dfrac{45\\pi\\times2^2}{360}=\\dfrac{\\pi}{2}$（扇形面积公式）",
          "上面阴影（图中红色区域）面积 $=S_{\\triangle ABD}-S_{\\text{扇形}BAE}=2-\\dfrac{\\pi}{2}$",
          "下面阴影（图中红色区域）面积 $=S_{\\triangle CBD}-S_{\\text{扇形}DCF}=2-\\dfrac{\\pi}{2}$",
          "$\\therefore S_{\\text{阴影}}=\\left(2-\\dfrac{\\pi}{2}\\right)+\\left(2-\\dfrac{\\pi}{2}\\right)=4-\\pi$"
        ],
        "why": "每一块阴影都是规则的直角三角形挖掉一个规则的 $45^\\circ$ 扇形，直接相减就能算出来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore S_{\\text{阴影}}=\\left(2-\\dfrac{\\pi}{2}\\right)+\\left(2-\\dfrac{\\pi}{2}\\right)=4-\\pi$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><polygon points=\"70,290 225.56,134.44 222.48,131.41 219.34,128.45 216.14,125.55 212.88,122.71 209.57,119.94 206.2,117.23 202.78,114.59 199.31,112.02 195.79,109.51 192.23,107.08 188.61,104.71 184.95,102.42 181.24,100.2 177.5,98.05 173.71,95.98 169.88,93.98 166.01,92.06 162.11,90.21 158.16,88.44 154.19,86.75 150.18,85.13 146.15,83.6 142.08,82.14 137.98,80.77 133.86,79.47 129.72,78.26 125.55,77.13 121.36,76.08 117.15,75.11 112.92,74.23 108.68,73.43 104.42,72.71 100.14,72.07 95.86,71.52 91.56,71.06 87.26,70.68 82.95,70.38 78.64,70.17 74.32,70.04 70,70\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"290,70 134.44,225.56 137.52,228.59 140.66,231.55 143.86,234.45 147.12,237.29 150.43,240.06 153.8,242.77 157.22,245.41 160.69,247.98 164.21,250.49 167.77,252.92 171.39,255.29 175.05,257.58 178.76,259.8 182.5,261.95 186.29,264.02 190.12,266.02 193.99,267.94 197.89,269.79 201.84,271.56 205.81,273.25 209.82,274.87 213.85,276.4 217.92,277.86 222.02,279.23 226.14,280.53 230.28,281.74 234.45,282.87 238.64,283.92 242.85,284.89 247.08,285.77 251.32,286.57 255.58,287.29 259.86,287.93 264.14,288.48 268.44,288.94 272.74,289.32 277.05,289.62 281.36,289.83 285.68,289.96 290,290\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"70,70 290,70 225.56,134.44 221.44,130.42 217.21,126.51 212.88,122.71 208.45,119.03 203.93,115.46 199.31,112.02 194.61,108.69 189.82,105.49 184.95,102.42 180,99.47 174.97,96.66 169.88,93.98 164.71,91.43 159.48,89.02 154.19,86.75 148.84,84.61 143.44,82.62 137.98,80.77 132.48,79.06 126.94,77.5 121.36,76.08 115.74,74.81 110.09,73.68 104.42,72.71 98.72,71.88 93,71.21 87.26,70.68 81.51,70.3 75.76,70.08 70,70\" fill=\"#e11d48\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"290,290 70,290 134.44,225.56 138.56,229.58 142.79,233.49 147.12,237.29 151.55,240.97 156.07,244.54 160.69,247.98 165.39,251.31 170.18,254.51 175.05,257.58 180,260.53 185.03,263.34 190.12,266.02 195.29,268.57 200.52,270.98 205.81,273.25 211.16,275.39 216.56,277.38 222.02,279.23 227.52,280.94 233.06,282.5 238.64,283.92 244.26,285.19 249.91,286.32 255.58,287.29 261.28,288.12 267,288.79 272.74,289.32 278.49,289.7 284.24,289.92 290,290\" fill=\"#e11d48\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"70,70 70,290 290,290 290,70\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70\" y1=\"290\" x2=\"290\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"290,290 289.7,278.49 288.79,267 287.29,255.58 285.19,244.26 282.5,233.06 279.23,222.02 275.39,211.16 270.98,200.52 266.02,190.12 260.53,180 254.51,170.18 247.98,160.69 240.97,151.55 233.49,142.79 225.56,134.44\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"225.56,134.44 217.21,126.51 208.45,119.03 199.31,112.02 189.82,105.49 180,99.47 169.88,93.98 159.48,89.02 148.84,84.61 137.98,80.77 126.94,77.5 115.74,74.81 104.42,72.71 93,71.21 81.51,70.3 70,70\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"134.44,225.56 142.79,233.49 151.55,240.97 160.69,247.98 170.18,254.51 180,260.53 190.12,266.02 200.52,270.98 211.16,275.39 222.02,279.23 233.06,282.5 244.26,285.19 255.58,287.29 267,288.79 278.49,289.7 290,290\" stroke=\"#16a34a\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M70,268 A22,22 0 0,1 85.56,274.44\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M290,92 A22,22 0 0,1 274.44,85.56\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"83.2\" y=\"240.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">45°</text><text x=\"254.8\" y=\"127.2\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">45°</text><circle cx=\"70\" cy=\"70\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"54\" y=\"66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"70\" cy=\"290\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"54\" y=\"304\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"290\" cy=\"290\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296\" y=\"304\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"290\" cy=\"70\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296\" y=\"66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"225.56\" cy=\"134.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"220.56\" y=\"122.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"134.44\" cy=\"225.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.44\" y=\"219.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "阴影部分（红色区域）等于两个直角三角形分别减去两个 $45^\\circ$ 扇形",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "以 $B$ 为圆心、圆心角 $45^\\circ$ 的扇形 $BAE$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "以 $D$ 为圆心、圆心角 $45^\\circ$ 的扇形 $DCF$"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "所求的两块阴影部分"
          }
        ]
      }
    ],
    "pitfalls": [
      "把两个扇形的圆心角误当成 $90^\\circ$，算出每个扇形面积为 $\\pi$，结果错写成 $4-2\\pi$。",
      "只算了上面一块阴影 $2-\\dfrac{\\pi}{2}$，忘记加上下面那一块。"
    ],
    "summary": "求弯曲阴影面积：先找清弧的圆心、半径和圆心角，把阴影写成规则三角形面积减去扇形面积。"
  },
  "15": {
    "answer": "10",
    "knowledge": [
      {
        "name": "抛物线实际问题中的落地点",
        "content": "用 $y$ 表示物体离地面的高度、$x$ 表示水平距离时，物体落地时高度 $y=0$。令函数表达式等于 $0$ 解一元二次方程，再舍去不符合实际的负数根。"
      }
    ],
    "keys": [
      {
        "q": "铅球与地面的高度 $y$（$\\text{m}$）和运动员出手点的水平距离 $x$（$\\text{m}$）",
        "m": "铅球落到地面上时，高度 $y=0$，这时的正数 $x$ 就是要求的水平距离。",
        "at": [
          [
            1,
            "铅球落地时高度 $y=0$"
          ]
        ]
      },
      {
        "q": "$y=-\\frac{1}{10}x^2+\\frac{4}{5}x+2$",
        "m": "令这个式子等于 $0$，先两边乘 $-10$ 去掉分数和负号再解方程。",
        "at": [
          [
            1,
            "令 $-\\dfrac{1}{10}x^2+\\dfrac{4}{5}x+2=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "铅球的落地点与运动员出手点的水平距离",
        "m": "解出两个 $x$ 后，水平距离必须大于 $0$，要舍去负数解。"
      }
    ],
    "idea": "令高度 $y=0$，去分母化成整系数一元二次方程，因式分解求出正数根。",
    "steps": [
      {
        "title": "令 $y=0$ 解方程求水平距离",
        "work": [
          "铅球落地时高度 $y=0$",
          "令 $-\\dfrac{1}{10}x^2+\\dfrac{4}{5}x+2=0$",
          "$x^2-8x-20=0$（两边都乘 $-10$，去掉分母并把二次项系数化为正数）",
          "$(x-10)(x+2)=0$（因式分解）",
          "$x_1=10$，$x_2=-2$",
          "$\\because$ 落地点在 $x$ 轴正半轴上，$x>0$",
          "$\\therefore x_2=-2$ 舍去，铅球的落地点与运动员出手点的水平距离是 $10$ m"
        ],
        "why": "落地时 $y=0$，方程含分母 $10$ 和 $5$，乘 $-10$ 后变成简单的整式方程，一眼就能十字相乘。"
      }
    ],
    "end": [
      1,
      "水平距离是 $10$ m"
    ],
    "check": "把 $x=10$ 代回原式：$-\\dfrac{1}{10}\\times10^2+\\dfrac{4}{5}\\times10+2=-10+8+2=0$，高度正好为 $0$，正确。",
    "pitfalls": [
      "去分母两边乘 $-10$ 时，漏把 $+\\dfrac{4}{5}x$ 或 $+2$ 变号，列成 $x^2+8x+20=0$ 或 $x^2-8x+20=0$。",
      "直接拿对称轴横坐标 $x=4$ 乘 $2$ 得 $8$。出手点在 $(0,2)$ 而不是地面原点 $(0,0)$，所以不能用对称轴乘 $2$。"
    ],
    "summary": "抛物线落地问题：令 $y=0$，先乘公分母化整再解方程，最后根据实际意义舍去负数根。"
  },
  "16": {
    "answer": "$\\sqrt{2}$",
    "knowledge": [
      {
        "name": "翻折（轴对称）的性质",
        "content": "翻折前后的两个图形全等，对应边相等，对应角相等。多次翻折把几个直角聚到同一点时，可以拼出 $180^\\circ$ 平角，从而证明三点共线。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "两个三角形有两个角分别相等，则这两个三角形相似，对应边成比例。两个直角三角形共用一个锐角时，直接判定相似。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形两条直角边的平方和等于斜边的平方。已知斜边和一条直角边求另一条直角边时用。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "四个角都是 $90^\\circ$，且对边相等 $CD=AB=4$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "翻折后点 $A$，点 $D$，点 $C$ 都落在点 $H$ 上",
        "m": "三个直角 $\\angle A$、$\\angle D$、$\\angle C$ 全折到了点 $H$ 处，由这三个 $90^\\circ$ 角得到 $B$、$H$、$F$ 共线，$E$、$H$、$G$ 共线，且 $FD=FH=FC$。",
        "at": [
          [
            1,
            "$\\because$ 分别沿 $BE$，$EF$，$FG$ 翻折，点 $A$，$D$，$C$ 都落在点 $H$ 上"
          ],
          [
            2,
            "$\\therefore\\angle BHF=\\angle BHE+\\angle EHF=90^\\circ+90^\\circ=180^\\circ$"
          ]
        ]
      },
      {
        "q": "$AB=4$",
        "m": "由 $AB=4$ 和翻折性质可得 $BH=4$ 和 $FC=FD=FH=2$，进而求出 $BF=6$。",
        "at": [
          [
            3,
            "$\\because CD=AB=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $GH=$",
        "m": "把 $GH$ 放进 $\\mathrm{Rt}\\triangle BHG$，与 $\\mathrm{Rt}\\triangle BCF$ 证相似来求。"
      }
    ],
    "idea": "先由三次翻折把三个直角聚在点 $H$，推出 $B$、$H$、$F$ 共线且 $\\angle BHG=90^\\circ$；再算出 $BF=6$ 和 $BC=4\\sqrt{2}$，最后用 $\\triangle BHG\\sim\\triangle BCF$ 求出 $GH$。",
    "steps": [
      {
        "title": "写出翻折后相等的边和角",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle A=\\angle D=\\angle C=90^\\circ$，$CD=AB=4$（矩形的四个角都是直角，对边相等）",
          "$\\because$ 分别沿 $BE$，$EF$，$FG$ 翻折，点 $A$，$D$，$C$ 都落在点 $H$ 上",
          "$\\therefore BH=BA=4$，$FH=FD$，$FH=FC$（翻折前后对应边相等）",
          "$\\angle BHE=\\angle A=90^\\circ$，$\\angle EHF=\\angle D=90^\\circ$，$\\angle FHG=\\angle C=90^\\circ$（翻折前后对应角相等）"
        ],
        "why": "三次翻折都落到同一个点 $H$，先把折到点 $H$ 的相等边和直角全部列出来。"
      },
      {
        "title": "证明 $B$、$H$、$F$ 三点共线和 $\\angle BHG=90^\\circ$",
        "work": [
          "$\\because\\angle BHE=90^\\circ$，$\\angle EHF=90^\\circ$",
          "$\\therefore\\angle BHF=\\angle BHE+\\angle EHF=90^\\circ+90^\\circ=180^\\circ$",
          "$\\therefore$ 点 $B$，$H$，$F$ 在同一条直线上（平角是 $180^\\circ$，图中红色虚线）",
          "同样地，$\\angle EHG=\\angle EHF+\\angle FHG=90^\\circ+90^\\circ=180^\\circ$，点 $E$，$H$，$G$ 也在同一条直线上（图中蓝色虚线）",
          "又 $\\because\\angle BHE+\\angle EHF+\\angle FHG+\\angle BHG=360^\\circ$（周角是 $360^\\circ$）",
          "$\\therefore\\angle BHG=360^\\circ-90^\\circ-90^\\circ-90^\\circ=90^\\circ$"
        ],
        "why": "只有先说明 $B$、$H$、$F$ 共线，才能把 $BH$ 和 $FH$ 直接相加得到线段 $BF$，并且让 $\\angle HBG$ 与 $\\angle CBF$ 是同一个角。"
      },
      {
        "title": "求出 $CF$、$BF$ 和 $BC$ 的长",
        "work": [
          "$\\because CD=AB=4$，$FD=FH=FC$，且点 $F$ 在边 $CD$ 上，$FD+FC=CD$",
          "$\\therefore FD=FC=FH=\\dfrac{1}{2}CD=2$",
          "$\\because$ 点 $B$，$H$，$F$ 共线，且 $BH=4$，$FH=2$",
          "$\\therefore BF=BH+FH=4+2=6$",
          "在 $\\mathrm{Rt}\\triangle BCF$ 中，$\\angle C=90^\\circ$",
          "$\\therefore BC=\\sqrt{BF^2-CF^2}=\\sqrt{6^2-2^2}=\\sqrt{32}=4\\sqrt{2}$（勾股定理）"
        ],
        "why": "$\\mathrm{Rt}\\triangle BCF$ 的斜边 $BF$ 和直角边 $CF$ 都求出来了，马上用勾股定理算出 $BC$。"
      },
      {
        "title": "证 $\\triangle BHG\\sim\\triangle BCF$，求 $GH$",
        "work": [
          "在 $\\triangle BHG$（图中绿色区域）和 $\\triangle BCF$（图中橙色区域）中",
          "$\\because\\angle BHG=\\angle C=90^\\circ$",
          "$\\angle HBG=\\angle CBF$（公共角，因点 $H$ 在 $BF$ 上、点 $G$ 在 $BC$ 上）",
          "$\\therefore\\triangle BHG\\sim\\triangle BCF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{GH}{CF}=\\dfrac{BH}{BC}$（相似三角形的对应边成比例）",
          "$\\dfrac{GH}{2}=\\dfrac{4}{4\\sqrt{2}}$（代入 $CF=2$，$BH=4$，$BC=4\\sqrt{2}$）",
          "$\\dfrac{GH}{2}=\\dfrac{1}{\\sqrt{2}}$（约分）",
          "$GH=\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$（两边都乘 $2$，再化简分母）"
        ],
        "why": "$\\triangle BHG$ 和 $\\triangle BCF$ 都是直角三角形且共用 $\\angle B$，用相似比一步就能算出 $GH$。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$GH=\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 331.89\"><polygon points=\"62.28,269.61 257.75,200.5 282.18,269.61\" fill=\"#16a34a\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"62.28,269.61 355.48,269.61 355.48,165.94\" fill=\"#f59e0b\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"62.28\" y1=\"269.61\" x2=\"62.28\" y2=\"62.28\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.28\" y1=\"62.28\" x2=\"208.88\" y2=\"62.28\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.88\" y1=\"62.28\" x2=\"355.48\" y2=\"62.28\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"355.48\" y1=\"62.28\" x2=\"355.48\" y2=\"165.94\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"355.48\" y1=\"165.94\" x2=\"355.48\" y2=\"269.61\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"355.48\" y1=\"269.61\" x2=\"282.18\" y2=\"269.61\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"62.28,269.61 208.88,62.28 355.48,165.94 282.18,269.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.28\" y1=\"269.61\" x2=\"355.48\" y2=\"165.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.88\" y1=\"62.28\" x2=\"282.18\" y2=\"269.61\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"249.26,203.5 246.26,195.01 254.75,192.01\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"254.75,192.01 263.23,189.01 266.23,197.5\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"266.23,197.5 269.23,205.98 260.75,208.98\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"249.26,203.5 252.26,211.98 260.75,208.98\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"355.48,260.61 346.48,260.61 346.48,269.61\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"62.28\" cy=\"62.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.28\" y=\"58.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.28\" cy=\"269.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.28\" y=\"283.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"355.48\" cy=\"269.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"361.48\" y=\"283.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"355.48\" cy=\"62.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"361.48\" y=\"58.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"208.88\" cy=\"62.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"204.88\" y=\"54.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"355.48\" cy=\"165.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"363.48\" y=\"169.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"282.18\" cy=\"269.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"277.18\" y=\"286.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"257.75\" cy=\"200.5\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"270.75\" y=\"215.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "三个直角聚在点 $H$ 处，得 $B$、$H$、$F$ 共线与 $E$、$H$、$G$ 共线",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "共线线段 $BF$，经过点 $H$，$BF=4+2=6$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "共线线段 $EG$，与 $BF$ 在点 $H$ 处互相垂直"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle BHG$，与 $\\mathrm{Rt}\\triangle BCF$ 相似"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle BCF$，与 $\\mathrm{Rt}\\triangle BHG$ 相似"
          }
        ]
      }
    ],
    "check": "用勾股定理再验一遍：由翻折得 $GC=GH=\\sqrt{2}$，所以 $BG=BC-GC=4\\sqrt{2}-\\sqrt{2}=3\\sqrt{2}$。在 $\\mathrm{Rt}\\triangle BHG$ 中，$BH^2+GH^2=4^2+(\\sqrt{2})^2=16+2=18$，而 $BG^2=(3\\sqrt{2})^2=18$，两边相等，正确。",
    "pitfalls": [
      "写相似比例式时把对应边弄反，写成 $\\dfrac{GH}{CF}=\\dfrac{BH}{BF}$，错算成 $GH=\\dfrac{4}{3}$。$BH$ 是直角边，对应的不是斜边 $BF$，而是直角边 $BC$。",
      "算出 $GH=\\dfrac{2}{\\sqrt{2}}$ 后没有化简分母里的根号，要化简成 $\\sqrt{2}$。"
    ],
    "summary": "多次翻折题：先把相等的边和直角标在落点上，利用平角找三点共线，再靠勾股定理和共角直角三角形相似求边长。"
  },
  "17": {
    "answer": "$\\sqrt{2}$",
    "knowledge": [
      {
        "name": "二次根式化简与特殊角三角函数",
        "content": "$\\sqrt{8}=\\sqrt{4\\times2}=2\\sqrt{2}$；$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$。实数混合运算中先各自化简再合并同类二次根式。"
      },
      {
        "name": "零次幂与 $-1$ 的乘方",
        "content": "任何不等于 $0$ 的数的 $0$ 次幂都等于 $1$，即 $a^0=1$（$a\\ne0$）；$-1$ 的奇数次幂等于 $-1$，偶数次幂等于 $1$。"
      }
    ],
    "keys": [
      {
        "q": "$\\sqrt{8}+(\\tan 60^\\circ-2023)^0+(-1)^{2023}-2\\sin 45^\\circ$",
        "m": "式子由四部分组成：$\\sqrt{8}$ 化为 $2\\sqrt{2}$，非零数的 $0$ 次幂等于 $1$，$-1$ 的奇数次幂等于 $-1$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$。",
        "at": [
          [
            1,
            "$\\sqrt{8}=2\\sqrt{2}$"
          ],
          [
            1,
            "$(\\tan 60^\\circ-2023)^0=1$"
          ],
          [
            1,
            "$(-1)^{2023}=-1$"
          ],
          [
            1,
            "$2\\sin 45^\\circ=2\\times\\dfrac{\\sqrt{2}}{2}=\\sqrt{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算",
        "m": "先逐项化简，再按加减顺序合并。"
      }
    ],
    "idea": "先把算式里的四项分别化简，再把常数项相抵、同类二次根式合并。",
    "steps": [
      {
        "title": "逐项化简四个部分",
        "work": [
          "$\\sqrt{8}=2\\sqrt{2}$（$8=4\\times2$，$\\sqrt{4}=2$）",
          "$(\\tan 60^\\circ-2023)^0=1$（底数 $\\sqrt{3}-2023\\ne0$，非零数的 $0$ 次幂等于 $1$）",
          "$(-1)^{2023}=-1$（$-1$ 的奇数次幂等于 $-1$）",
          "$2\\sin 45^\\circ=2\\times\\dfrac{\\sqrt{2}}{2}=\\sqrt{2}$（代入 $\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$）"
        ],
        "why": "四项互不影响，逐个化简最不容易看漏符号。"
      },
      {
        "title": "代回原式合并",
        "work": [
          "原式 $=2\\sqrt{2}+1+(-1)-\\sqrt{2}$",
          "$=2\\sqrt{2}-\\sqrt{2}$（$1+(-1)=0$）",
          "$=\\sqrt{2}$（合并同类二次根式）"
        ],
        "why": "常数项 $1$ 和 $-1$ 正好抵消，剩下的两项都是 $\\sqrt{2}$ 的倍数，系数相减即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=\\sqrt{2}$"
    ],
    "pitfalls": [
      "把 $(\\tan 60^\\circ-2023)^0$ 错算成 $0$。非零数的 $0$ 次幂等于 $1$，不是 $0$。",
      "把 $\\sin 45^\\circ$ 错记成 $\\dfrac{1}{2}$，导致 $2\\sin 45^\\circ$ 算成 $1$。"
    ],
    "summary": "实数混合计算：先分别算出二次根式、零次幂、乘方和三角函数值，再统一加减合并。"
  },
  "18": {
    "answer": "（1）$y=(x-2)^2-1$；（2）图象见图解，开口向上，顶点为 $(2,-1)$，经过点 $(0,3)$、$(1,0)$、$(3,0)$、$(4,3)$",
    "knowledge": [
      {
        "name": "配方法化一般式为顶点式",
        "content": "二次项系数为 $1$ 时，把 $y=x^2+bx+c$ 配方：加上一次项系数一半的平方，再减去同一个数，化成 $y=(x-h)^2+k$。求顶点、对称轴和画图时用。"
      },
      {
        "name": "五点法画抛物线",
        "content": "以顶点的横坐标为中心，左右对称取两对整数 $x$ 值，共列表算出 $5$ 个点，在坐标系中描点后用平滑曲线顺次连接。作二次函数图象时用。"
      }
    ],
    "keys": [
      {
        "q": "$y=x^2-4x+3$",
        "m": "一次项系数是 $-4$，一半是 $-2$，平方是 $4$，所以加 $4$ 再减 $4$ 就能配方。",
        "at": [
          [
            1,
            "$y=x^2-4x+4-4+3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "化为 $y=a(x-h)^2+k$ 的形式",
        "m": "配方后整理括号外面的常数项。"
      },
      {
        "goal": true,
        "q": "画出它的图象",
        "m": "先以对称轴 $x=2$ 为中心列出 $5$ 个对称点，再描点连成平滑曲线。"
      }
    ],
    "idea": "第（1）问用配方法化成顶点式；第（2）问以顶点 $(2,-1)$ 为中心左右各取两个点，描点后用平滑曲线连起来。",
    "steps": [
      {
        "title": "（1）用配方法化成顶点式",
        "work": [
          "$y=x^2-4x+3$",
          "$y=x^2-4x+4-4+3$（一次项系数 $-4$ 的一半的平方是 $4$，加 $4$ 再减 $4$，式子值不变）",
          "$y=(x-2)^2-1$（前三项写成完全平方式，$-4+3=-1$）"
        ],
        "why": "化成顶点式后，马上能读出顶点 $(2,-1)$ 和对称轴直线 $x=2$，方便第（2）问选点画图。"
      },
      {
        "title": "（2）列表取五个对称点并画图",
        "work": [
          "由 $y=(x-2)^2-1$ 知，抛物线开口向上，对称轴是直线 $x=2$（图中蓝色虚线），顶点是 $(2,-1)$",
          "以 $x=2$ 为中心，左右对称取 $x=0$，$1$，$2$，$3$，$4$，分别代入 $y=(x-2)^2-1$：",
          "当 $x=0$ 时，$y=(0-2)^2-1=3$，得点 $(0,3)$",
          "当 $x=1$ 时，$y=(1-2)^2-1=0$，得点 $(1,0)$",
          "当 $x=2$ 时，$y=(2-2)^2-1=-1$，得顶点 $(2,-1)$",
          "当 $x=3$ 时，$y=(3-2)^2-1=0$，得点 $(3,0)$",
          "当 $x=4$ 时，$y=(4-2)^2-1=3$，得点 $(4,3)$",
          "在平面直角坐标系中描出这 $5$ 个点，用平滑曲线顺次连接，并向两端适当延伸，得到抛物线图象（图中红色实线）"
        ],
        "why": "绕着对称轴左右对称取点，算出一边的值就能马上知道另一边的值，画出的抛物线左右对称、准确。"
      }
    ],
    "crux": 2,
    "end": [
      1,
      "$y=(x-2)^2-1$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 414.14\"><line x1=\"50.14\" y1=\"388.14\" x2=\"50.14\" y2=\"40.49\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"146.71\" y1=\"388.14\" x2=\"146.71\" y2=\"40.49\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"195\" y1=\"388.14\" x2=\"195\" y2=\"40.49\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"243.29\" y1=\"388.14\" x2=\"243.29\" y2=\"40.49\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.57\" y1=\"388.14\" x2=\"291.57\" y2=\"40.49\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"339.86\" y1=\"388.14\" x2=\"339.86\" y2=\"40.49\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"388.14\" x2=\"349.51\" y2=\"388.14\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"339.86\" x2=\"349.51\" y2=\"339.86\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"243.29\" x2=\"349.51\" y2=\"243.29\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"195\" x2=\"349.51\" y2=\"195\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"146.71\" x2=\"349.51\" y2=\"146.71\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"98.43\" x2=\"349.51\" y2=\"98.43\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.66\" y1=\"50.14\" x2=\"349.51\" y2=\"50.14\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"26\" y1=\"291.57\" x2=\"364\" y2=\"291.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"98.43\" y1=\"388.14\" x2=\"98.43\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M364,291.57 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M98.43,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"50.14\" y1=\"288.57\" x2=\"50.14\" y2=\"294.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"146.71\" y1=\"288.57\" x2=\"146.71\" y2=\"294.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"195\" y1=\"288.57\" x2=\"195\" y2=\"294.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"243.29\" y1=\"288.57\" x2=\"243.29\" y2=\"294.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"291.57\" y1=\"288.57\" x2=\"291.57\" y2=\"294.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"339.86\" y1=\"288.57\" x2=\"339.86\" y2=\"294.57\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.43\" y1=\"339.86\" x2=\"101.43\" y2=\"339.86\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.43\" y1=\"243.29\" x2=\"101.43\" y2=\"243.29\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.43\" y1=\"195\" x2=\"101.43\" y2=\"195\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.43\" y1=\"146.71\" x2=\"101.43\" y2=\"146.71\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.43\" y1=\"98.43\" x2=\"101.43\" y2=\"98.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"95.43\" y1=\"50.14\" x2=\"101.43\" y2=\"50.14\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"195\" y1=\"378.49\" x2=\"195\" y2=\"50.14\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"76.7,50.02 78.18,57.22 79.66,64.33 81.14,71.35 82.61,78.28 84.09,85.12 85.57,91.87 87.05,98.52 88.53,105.09 90.01,111.57 91.49,117.95 92.97,124.25 94.44,130.45 95.92,136.57 97.4,142.59 98.88,148.52 100.36,154.36 101.84,160.11 103.32,165.77 104.8,171.35 106.28,176.82 107.75,182.21 109.23,187.51 110.71,192.72 112.19,197.84 113.67,202.86 115.15,207.8 116.63,212.65 118.11,217.4 119.58,222.07 121.06,226.64 122.54,231.12 124.02,235.52 125.5,239.82 126.98,244.03 128.46,248.15 129.94,252.18 131.41,256.12 132.89,259.97 134.37,263.73 135.85,267.4 137.33,270.98 138.81,274.46 140.29,277.86 141.76,281.17 143.24,284.38 144.72,287.51 146.2,290.54 147.68,293.48 149.16,296.34 150.64,299.1 152.12,301.77 153.59,304.35 155.07,306.84 156.55,309.24 158.03,311.55 159.51,313.77 160.99,315.9 162.47,317.94 163.95,319.89 165.43,321.74 166.9,323.51 168.38,325.18 169.86,326.77 171.34,328.26 172.82,329.67 174.3,330.98 175.78,332.2 177.26,333.34 178.73,334.38 180.21,335.33 181.69,336.19 183.17,336.96 184.65,337.64 186.13,338.23 187.61,338.72 189.09,339.13 190.56,339.45 192.04,339.68 193.52,339.81 195,339.86 196.48,339.81 197.96,339.68 199.44,339.45 200.91,339.13 202.39,338.72 203.87,338.23 205.35,337.64 206.83,336.96 208.31,336.19 209.79,335.33 211.27,334.38 212.74,333.34 214.22,332.2 215.7,330.98 217.18,329.67 218.66,328.26 220.14,326.77 221.62,325.18 223.1,323.51 224.58,321.74 226.05,319.89 227.53,317.94 229.01,315.9 230.49,313.77 231.97,311.55 233.45,309.24 234.93,306.84 236.41,304.35 237.88,301.77 239.36,299.1 240.84,296.34 242.32,293.48 243.8,290.54 245.28,287.51 246.76,284.38 248.24,281.17 249.71,277.86 251.19,274.46 252.67,270.98 254.15,267.4 255.63,263.73 257.11,259.97 258.59,256.12 260.06,252.18 261.54,248.15 263.02,244.03 264.5,239.82 265.98,235.52 267.46,231.12 268.94,226.64 270.42,222.07 271.89,217.4 273.37,212.65 274.85,207.8 276.33,202.86 277.81,197.84 279.29,192.72 280.77,187.51 282.25,182.21 283.72,176.82 285.2,171.35 286.68,165.77 288.16,160.11 289.64,154.36 291.12,148.52 292.6,142.59 294.08,136.57 295.56,130.45 297.03,124.25 298.51,117.95 299.99,111.57 301.47,105.09 302.95,98.52 304.43,91.87 305.91,85.12 307.39,78.28 308.86,71.35 310.34,64.33 311.82,57.22 313.3,50.02\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"360\" y=\"309.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"106.43\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"84.43\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"43.14\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"134.71\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"200\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"248.29\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"287.57\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"335.86\" y=\"307.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"79.43\" y=\"343.86\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"83.43\" y=\"247.29\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"83.43\" y=\"199\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"83.43\" y=\"150.71\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"105.43\" y=\"102.43\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"105.43\" y=\"54.14\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"201\" y=\"64.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">x = 2</text><circle cx=\"98.43\" cy=\"146.71\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"106.43\" y=\"142.71\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(0, 3)</text><circle cx=\"146.71\" cy=\"291.57\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"102.71\" y=\"283.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(1, 0)</text><circle cx=\"195\" cy=\"339.86\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"203\" y=\"351.86\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(2, -1)</text><circle cx=\"243.29\" cy=\"291.57\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"253.29\" y=\"283.57\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(3, 0)</text><circle cx=\"291.57\" cy=\"146.71\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"299.57\" y=\"144.71\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(4, 3)</text></svg>",
        "caption": "二次函数 $y=x^2-4x+3=(x-2)^2-1$ 的图象与五个关键点",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "抛物线 $y=(x-2)^2-1$ 及五个描点"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对称轴，直线 $x=2$"
          }
        ]
      }
    ],
    "check": "把 $(x-2)^2-1$ 展开：$x^2-4x+4-1=x^2-4x+3$，与原式一致；再把 $x=1$ 和 $x=3$ 代入原式，结果都是 $0$，交点正确。",
    "pitfalls": [
      "配方加了 $4$ 以后忘记减 $4$，直接抄原来的 $+3$，错写成 $y=(x-2)^2+3$。",
      "画图时用直尺把五个点连成折线，或者画到 $(0,3)$ 和 $(4,3)$ 就戛然而止没有稍微向上延伸，容易被扣分。"
    ],
    "summary": "画抛物线三步走：先配方找顶点和对称轴，再以顶点为中心左右各取两个整数点列表，最后描点用平滑曲线连接。"
  },
  "19": {
    "answer": "（1）$\\triangle ABP\\sim\\triangle PCM$；（2）$CM=\\dfrac{12}{5}$",
    "knowledge": [
      {
        "name": "等腰三角形的性质（等边对等角）",
        "content": "在一个三角形中，相等的边所对的角相等。题目给出 $AB=AC$ 时，立刻得出 $\\angle B=\\angle C$。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "两个三角形有两对角分别相等，这两个三角形相似。一条直线上出现三个相等的角（一线三等角）时，常借助平角或三角形外角证另一对角相等。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。按相似记号里顶点的对应顺序写比例式，再代入数求边长。"
      }
    ],
    "keys": [
      {
        "q": "$AB=AC=5$",
        "m": "既是等腰三角形（推出 $\\angle B=\\angle C$），又给出了边长 $AB=5$ 供第（2）问代入。",
        "at": [
          [
            1,
            "$\\because AB=AC$"
          ],
          [
            3,
            "代入 $AB=5$，$BP=2$，$PC=6$"
          ]
        ]
      },
      {
        "q": "$BC=8$",
        "m": "第（2）问知道 $BP=2$ 后，用 $BC-BP$ 就能求出 $PC$。",
        "at": [
          [
            3,
            "$\\because BC=8$，$BP=2$"
          ]
        ]
      },
      {
        "q": "$\\angle APM=\\angle B$",
        "m": "这条线段 $BC$ 上已经有 $\\angle B=\\angle C=\\angle APM$，结合三角形外角能推出 $\\angle BAP=\\angle CPM$。",
        "at": [
          [
            2,
            "$\\because\\angle APM=\\angle B$"
          ]
        ]
      },
      {
        "q": "$BP=2$",
        "m": "既能算出 $PC=6$，又能直接代入比例式求 $CM$。",
        "at": [
          [
            3,
            "$\\because BC=8$，$BP=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\triangle ABP\\sim\\triangle PCM$",
        "m": "找出两对分别相等的角。"
      },
      {
        "goal": true,
        "q": "求 $CM$ 的值",
        "m": "用第（1）问的相似写比例式。"
      }
    ],
    "idea": "第（1）问先由 $AB=AC$ 得 $\\angle B=\\angle C$，再把外角 $\\angle APC$ 用两种方式拆开，消去相等的 $\\angle B$ 和 $\\angle APM$ 得到第二对等角；第（2）问按相似顶点顺序写比例式代入求解。",
    "steps": [
      {
        "title": "（1）由等腰三角形得第一对相等的角",
        "work": [
          "$\\because AB=AC$",
          "$\\therefore\\angle B=\\angle C$（等边对等角）"
        ],
        "why": "要证 $\\triangle ABP$ 与 $\\triangle PCM$ 相似，先拿最直接的一对底角相等。"
      },
      {
        "title": "（1）利用外角证第二对角相等，得出相似",
        "work": [
          "在 $\\triangle ABP$ 中，$\\angle APC=\\angle B+\\angle BAP$（三角形的一个外角等于与它不相邻的两个内角的和）",
          "又 $\\because\\angle APC=\\angle APM+\\angle CPM$（角的和差）",
          "$\\therefore\\angle B+\\angle BAP=\\angle APM+\\angle CPM$",
          "$\\because\\angle APM=\\angle B$（已知）",
          "$\\therefore\\angle BAP=\\angle CPM$（等式两边减去相等的角）",
          "在 $\\triangle ABP$ 和 $\\triangle PCM$ 中，$\\angle B=\\angle C$，$\\angle BAP=\\angle CPM$",
          "$\\therefore\\triangle ABP\\sim\\triangle PCM$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\angle APC$ 既是 $\\triangle ABP$ 的外角，又被射线 $PM$ 分成 $\\angle APM$ 和 $\\angle CPM$，把这两种写法连成等式，就能把已知的 $\\angle APM=\\angle B$ 抵消掉。"
      },
      {
        "title": "（2）用相似比求 $CM$",
        "work": [
          "$\\because BC=8$，$BP=2$",
          "$\\therefore PC=BC-BP=8-2=6$",
          "$\\because\\triangle ABP\\sim\\triangle PCM$（第（1）问的结论）",
          "$\\therefore\\dfrac{AB}{PC}=\\dfrac{BP}{CM}$（相似三角形的对应边成比例）",
          "代入 $AB=5$，$BP=2$，$PC=6$，得 $\\dfrac{5}{6}=\\dfrac{2}{CM}$",
          "$5CM=12$（交叉相乘）",
          "$CM=\\dfrac{12}{5}$（两边都除以 $5$）"
        ],
        "why": "按 $\\triangle ABP\\sim\\triangle PCM$ 的字母顺序，前两个字母 $AB$ 对 $PC$，后两个字母 $BP$ 对 $CM$，三条边都已知，刚好求第四条边 $CM$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$CM=\\dfrac{12}{5}$"
    ],
    "pitfalls": [
      "写比例式时不看顶点对应顺序，把 $BP$ 和 $PC$ 当成对应边写成 $\\dfrac{AB}{CM}=\\dfrac{BP}{PC}$，会错算成 $CM=15$。"
    ],
    "summary": "一条线段上有三个相等的角时，用三角形外角（或平角）推出另一对角相等证相似，再按对应顶点顺序写比例式。"
  },
  "20": {
    "answer": "轮船能在台风到来前赶到避风港 $B$ 处",
    "knowledge": [
      {
        "name": "方位角与平行线的内错角",
        "content": "正南、正北方向线互相平行。船沿正北方向航行时，航线与灯塔处的南北方向线平行，由此可用内错角相等把灯塔处的方位角转到三角形内角里。"
      },
      {
        "name": "解直角三角形",
        "content": "在直角三角形中，已知斜边和锐角时，对边 $=$ 斜边 $\\times$ 正弦，邻边 $=$ 斜边 $\\times$ 余弦；有一个角是 $45^\\circ$ 的直角三角形两条直角边相等。遇到非直角三角形求边长时，作高拆成两个直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "南偏东 $30^\\circ$ 方向，距离灯塔 $100$ 海里的 $A$ 处",
        "m": "$PA=100$ 海里，由平行线内错角相等可得 $\\angle A=30^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore\\angle A=30^\\circ$（两直线平行，内错角相等）"
          ],
          [
            2,
            "代入 $PA=100$，$\\angle A=30^\\circ$"
          ]
        ]
      },
      {
        "q": "台风将在 $7$ 小时后袭来",
        "m": "把轮船到达 $B$ 处需要的时间与 $7$ 小时比较（或比较 $7$ 小时能走的路程 $140$ 海里与 $AB$）。",
        "at": [
          [
            4,
            "与台风到达时间 $7$ 小时比较"
          ]
        ]
      },
      {
        "q": "沿正北方向航行",
        "m": "航线 $AB$ 与灯塔 $P$ 处的南北线平行，这一平行关系是转化 $30^\\circ$ 和 $45^\\circ$ 两个方位角的依据。",
        "at": [
          [
            1,
            "$\\because$ 航线 $AB$ 沿正北方向，与经过点 $P$ 的南北方向线平行"
          ]
        ]
      },
      {
        "q": "北偏东 $45^\\circ$ 方向上的避风港 $B$ 处",
        "m": "由内错角相等得 $\\angle B=45^\\circ$，从而 $\\mathrm{Rt}\\triangle PBC$ 是等腰直角三角形，$BC=PC$。",
        "at": [
          [
            1,
            "$\\angle B=45^\\circ$（两直线平行，内错角相等）"
          ],
          [
            3,
            "在 $\\mathrm{Rt}\\triangle PBC$（图中绿色区域）中，$\\angle PCB=90^\\circ$，$\\angle B=45^\\circ$"
          ]
        ]
      },
      {
        "q": "航速是每小时 $20$ 海里",
        "m": "用航程 $AB$ 除以速度 $20$，算出到达所需的小时数。",
        "at": [
          [
            4,
            "轮船所需时间为 $\\dfrac{136.6}{20}=6.83$（小时）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "问轮船能否在台风到来前赶到避风港 $B$ 处",
        "m": "先算 $AB$ 的长，再算出时间与 $7$ 小时比较，最后写出明确的“答”。"
      }
    ],
    "idea": "过灯塔 $P$ 向航线 $AB$ 作垂线 $PC$，把 $\\triangle PAB$ 分成两个直角三角形。先在含 $30^\\circ$ 的 $\\mathrm{Rt}\\triangle PAC$ 中求出 $PC$ 和 $AC$，再在 $\\mathrm{Rt}\\triangle PBC$ 中得 $BC=PC$，最后算出总航程和所需时间并与 $7$ 小时比较。",
    "steps": [
      {
        "title": "作高 $PC\\perp AB$，转化两个方位角",
        "work": [
          "过点 $P$ 作 $PC\\perp AB$ 于点 $C$（图中红色虚线）",
          "$\\because$ 航线 $AB$ 沿正北方向，与经过点 $P$ 的南北方向线平行",
          "$\\therefore\\angle A=30^\\circ$（两直线平行，内错角相等），$\\angle B=45^\\circ$（两直线平行，内错角相等）"
        ],
        "why": "$\\triangle PAB$ 不是直角三角形，作 $PC\\perp AB$ 就能同时把 $30^\\circ$ 和 $45^\\circ$ 两个特殊角放进两个直角三角形里。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle PAC$ 中求 $PC$ 和 $AC$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle PAC$（图中蓝色区域）中，$\\angle PCA=90^\\circ$",
          "$\\because\\sin A=\\dfrac{PC}{PA}$，$\\cos A=\\dfrac{AC}{PA}$",
          "代入 $PA=100$，$\\angle A=30^\\circ$：",
          "$PC=PA\\cdot\\sin 30^\\circ=100\\times\\dfrac{1}{2}=50$（海里）",
          "$AC=PA\\cdot\\cos 30^\\circ=100\\times\\dfrac{\\sqrt{3}}{2}=50\\sqrt{3}$（海里）"
        ],
        "why": "直角三角形 $PAC$ 里已知斜边 $PA=100$ 和锐角 $30^\\circ$，正好算出公共边 $PC$ 和下半段航程 $AC$。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle PBC$ 中求 $BC$，再求总航程 $AB$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle PBC$（图中绿色区域）中，$\\angle PCB=90^\\circ$，$\\angle B=45^\\circ$",
          "$\\therefore\\angle BPC=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore BC=PC=50$（海里）（等角对等边）",
          "$\\therefore AB=AC+BC=50\\sqrt{3}+50$（海里）"
        ],
        "why": "刚求出的 $PC=50$ 是两个直角三角形的公共边，借 $PC$ 就能直接得到等腰直角三角形的另一条直角边 $BC$。"
      },
      {
        "title": "代入近似值算时间并比较",
        "work": [
          "代入 $\\sqrt{3}\\approx1.732$，得 $AB\\approx50\\times1.732+50=86.6+50=136.6$（海里）",
          "轮船所需时间为 $\\dfrac{136.6}{20}=6.83$（小时）",
          "与台风到达时间 $7$ 小时比较，$6.83<7$",
          "答：轮船能在台风到来前赶到避风港 $B$ 处。"
        ],
        "why": "算出具体所需时间并与 $7$ 小时比较，最后写出完整的答句。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "答：轮船能在台风到来前赶到避风港 $B$ 处。"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 575.6\"><polygon points=\"95.3,241.6 249.3,241.6 249.3,87.6\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"95.3,241.6 249.3,241.6 249.3,508.34\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"95.3\" y1=\"434.1\" x2=\"95.3\" y2=\"56.8\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.3\" y1=\"241.6\" x2=\"249.3\" y2=\"508.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.3\" y1=\"241.6\" x2=\"249.3\" y2=\"87.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.3\" y1=\"508.34\" x2=\"249.3\" y2=\"87.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95.3\" y1=\"241.6\" x2=\"249.3\" y2=\"241.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M95.3,56.8 l-4,8 l8,0 z\" fill=\"#1f2937\"/><text x=\"102.3\" y=\"64.8\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">北</text><polyline points=\"239.3,241.6 239.3,231.6 249.3,231.6\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M95.3,219.6 A22,22 0 0,1 110.86,226.04\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M249.3,109.6 A22,22 0 0,1 233.74,103.16\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"103\" y=\"186.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">45°</text><text x=\"196.94\" y=\"160.75\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">45°</text><path d=\"M108.3,264.12 A26,26 0 0,1 95.3,267.6\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M236.3,485.82 A26,26 0 0,1 249.3,482.34\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"101.46\" y=\"314.75\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">30°</text><text x=\"200.02\" y=\"407.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">30°</text><circle cx=\"95.3\" cy=\"241.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"79.3\" y=\"246.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"249.3\" cy=\"508.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"256.3\" y=\"516.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"249.3\" cy=\"87.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"256.3\" y=\"85.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"249.3\" cy=\"241.6\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"257.3\" y=\"246.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text></svg>",
        "caption": "过点 $P$ 作 $PC\\perp AB$，把 $\\triangle PAB$ 拆成含 $30^\\circ$ 和 $45^\\circ$ 的两个直角三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $P$ 作的垂线 $PC\\perp AB$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle PAC$，含 $30^\\circ$ 角，求出 $PC=50$、$AC=50\\sqrt{3}$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle PBC$，含 $45^\\circ$ 角，得 $BC=PC=50$"
          }
        ]
      }
    ],
    "check": "也可以比较路程：$7$ 小时轮船最多可航行 $20\\times7=140$（海里），而 $AB\\approx136.6<140$，同样说明能提前赶到。",
    "pitfalls": [
      "误把 $\\mathrm{Rt}\\triangle PBC$ 的斜边 $PB=50\\sqrt{2}\\approx70.7$ 海里当成直角边 $BC$，算出总航程 $AB\\approx86.6+70.7=157.3$ 海里、所需时间 $7.865>7$ 小时，就会得出相反的错误结论。",
      "误用参考数据里的 $\\sqrt{2}\\approx1.414$。本题只用到 $\\sqrt{3}$，题目多给 $\\sqrt{2}$ 是干扰信息，不必用到。"
    ],
    "summary": "航海方位角问题：过灯塔向航线作垂线拆出两个直角三角形，先用内错角标清锐角，再借公共垂线段逐段求长。"
  },
  "21": {
    "answer": "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{1}{6}$",
    "knowledge": [
      {
        "name": "等可能事件的概率公式",
        "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $E$ 包含 $m$ 种结果，那么事件 $E$ 发生的概率为 $P(E)=\\dfrac{m}{n}$。单步试验直接数数相除即可。"
      },
      {
        "name": "不放回两步试验的列表法",
        "content": "从 $4$ 个不同对象中任选 $2$ 个，同一个对象不能重复抽两次，所以 $4\\times4$ 表格主对角线上的 $4$ 格要划去，共有 $12$ 种等可能结果。"
      }
    ],
    "keys": [
      {
        "q": "“$A$．测量物体运动的速度，$B$．测量小灯泡的电功率，$C$．粗盐中难溶性杂质的去除，$D$．溶液酸碱性的检验”四个实验",
        "m": "先分清学科：$A$、$B$ 是物理实验，$C$、$D$ 是化学实验，共 $4$ 个实验。",
        "at": [
          [
            1,
            "共有 $A$，$B$，$C$，$D$ 这 $4$ 种等可能的结果"
          ],
          [
            2,
            "$A$，$B$ 是物理实验，$C$，$D$ 是化学实验"
          ]
        ]
      },
      {
        "q": "小明抽到每个实验的可能性相同",
        "m": "每种结果等可能，可以用“符合条件的结果数除以总结果数”求概率。",
        "at": [
          [
            1,
            "共有 $A$，$B$，$C$，$D$ 这 $4$ 种等可能的结果"
          ],
          [
            2,
            "共有 $12$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "从中任意抽取两个实验",
        "m": "一次抽两个不同的实验，相当于不放回地依次抽两个，同一实验不能抽两次。",
        "at": [
          [
            2,
            "同一个实验不能重复抽取，表格对角线上划去"
          ]
        ]
      },
      {
        "goal": true,
        "q": "小明抽到实验 $D$ 的概率",
        "m": "第（1）问是从 $4$ 个里抽 $1$ 个。"
      },
      {
        "goal": true,
        "q": "小明抽到的两个实验均为化学实验的概率",
        "m": "第（2）问在表格里数两个字母都是 $C$ 或 $D$ 的格子。"
      }
    ],
    "idea": "第（1）问 $4$ 个里抽 $1$ 个直接得 $\\dfrac{1}{4}$；第（2）问先分清 $C$、$D$ 是化学实验，再列不放回的 $4\\times4$ 表格，数出符合条件的格数除以总数 $12$。",
    "steps": [
      {
        "title": "（1）求抽到一个实验是 $D$ 的概率",
        "work": [
          "共有 $A$，$B$，$C$，$D$ 这 $4$ 种等可能的结果，其中抽到实验 $D$ 的结果只有 $1$ 种",
          "$\\therefore P(\\text{抽到实验}D)=\\dfrac{1}{4}$"
        ],
        "why": "只抽一个实验，一共 $4$ 种可能，实验 $D$ 占 $1$ 种。"
      },
      {
        "title": "（2）列表求两个均为化学实验的概率",
        "work": [
          "$A$，$B$ 是物理实验，$C$，$D$ 是化学实验",
          "任意抽取两个实验，同一个实验不能重复抽取，表格对角线上划去，列表见下方图解",
          "由表格可知，共有 $12$ 种等可能的结果",
          "其中抽到的两个实验均为化学实验的结果有 $(C,D)$ 和 $(D,C)$，共 $2$ 种（图中红色底纹格子）",
          "$\\therefore P(\\text{两个均为化学实验})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
        ],
        "why": "题目要求用列表或画树状图，列表把 $12$ 种不放回的组合全部摆出来，能一眼数清两个都是化学实验的结果。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P(\\text{两个均为化学实验})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"336\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"260\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第 2 个</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第 1 个</text><text x=\"146\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"222\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"298\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"374\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"60\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"146\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"222\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"298\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"374\" y=\"81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"60\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"146\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"222\" y=\"119\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"298\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"374\" y=\"119\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"60\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"146\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"222\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"298\" y=\"157\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"374\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, D)</text><text x=\"60\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"146\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"222\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"298\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, C)</text><text x=\"374\" y=\"195\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "不放回抽取两个实验的列表（$A$、$B$ 为物理，$C$、$D$ 为化学）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两个均为化学实验的 $2$ 种结果：$(C,D)$ 和 $(D,C)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没有把对角线 $(A,A)$、$(B,B)$、$(C,C)$、$(D,D)$ 划掉，把总结果数当成 $16$，错算成 $\\dfrac{4}{16}=\\dfrac{1}{4}$。",
      "没分清四个实验哪个是物理、哪个是化学（速度和小灯泡电功率是物理，粗盐提纯和溶液酸碱性是化学）。"
    ],
    "summary": "“任取两个”即不放回试验：列表时划去主对角线，再用符合的结果数除以总结果数，最后约分。"
  },
  "22": {
    "answer": "（1）$\\angle A=\\angle C$；（2）$\\odot O$ 的半径为 $5$",
    "knowledge": [
      {
        "name": "切线的性质",
        "content": "圆的切线垂直于过切点的半径。题目出现圆的切线和切点时，首先连接圆心和切点得到直角。"
      },
      {
        "name": "直径所对的圆周角是直角",
        "content": "直径所对的圆周角等于 $90^\\circ$。已知直径、又要在圆上找直角构造相似或勾股定理时，连接圆上一点与直径的另一端点。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两角分别相等的两个三角形相似，对应边成比例。直角三角形斜边上的高把大直角三角形分出的小直角三角形与原三角形相似。"
      }
    ],
    "keys": [
      {
        "q": "以 $\\triangle ABC$ 的边 $AB$ 为直径作 $\\odot O$，交 $AC$ 于点 $P$",
        "m": "第（1）问得 $OA=OP$；第（2）问连接 $PB$ 可得 $\\angle APB=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because OA=OP$（同圆的半径相等）"
          ],
          [
            2,
            "$\\because AB$ 是 $\\odot O$ 的直径"
          ]
        ]
      },
      {
        "q": "$PD$ 是 $\\odot O$ 的切线",
        "m": "切点是 $P$，连接半径 $OP$ 就有 $OP\\perp PD$。",
        "at": [
          [
            1,
            "$\\because PD$ 是 $\\odot O$ 的切线"
          ]
        ]
      },
      {
        "q": "$PD\\perp BC$",
        "m": "结合 $OP\\perp PD$，两条线都垂直于 $PD$，立即推出 $OP\\parallel BC$，并且第（2）问得到 $\\mathrm{Rt}\\triangle PDB$。",
        "at": [
          [
            1,
            "$\\because PD\\perp BC$"
          ],
          [
            2,
            "在 $\\mathrm{Rt}\\triangle PDB$（图中绿色区域）中，$\\angle PDB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$PD=2BD=4$",
        "m": "意思是 $PD=4$ 且 $2BD=4$，即 $BD=2$，两条直角边都知道，马上算出 $PB$。",
        "at": [
          [
            2,
            "$\\because PD=2BD=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\angle A=\\angle C$",
        "m": "用 $OP\\parallel BC$ 和等腰 $\\triangle OAP$ 搭桥。"
      },
      {
        "goal": true,
        "q": "求 $\\odot O$ 的半径",
        "m": "先由第（1）问得 $AB=BC$，求出 $BC$ 再除以 $2$。"
      }
    ],
    "idea": "第（1）问连半径 $OP$，用两条垂线证 $OP\\parallel BC$，再借 $\\angle OPA$ 搭桥证 $\\angle A=\\angle C$；第（2）问连 $PB$ 得到直角 $\\angle BPC$，先由勾股定理求 $PB$，再证 $\\triangle BDP\\sim\\triangle BPC$ 求出 $BC=AB$，除以 $2$ 得半径。",
    "steps": [
      {
        "title": "（1）连接 $OP$，证明 $\\angle A=\\angle C$",
        "work": [
          "连接 $OP$（图中红色虚线）",
          "$\\because PD$ 是 $\\odot O$ 的切线",
          "$\\therefore OP\\perp PD$（圆的切线垂直于过切点的半径）",
          "$\\because PD\\perp BC$",
          "$\\therefore OP\\parallel BC$（同一平面内，垂直于同一条直线的两条直线互相平行）",
          "$\\therefore\\angle OPA=\\angle C$（两直线平行，同位角相等）",
          "$\\because OA=OP$（同圆的半径相等）",
          "$\\therefore\\angle A=\\angle OPA$（等边对等角）",
          "$\\therefore\\angle A=\\angle C$（等量代换，图中橙色弧）"
        ],
        "why": "看见切线 $PD$ 就连过切点的半径 $OP$，马上和已知的 $PD\\perp BC$ 凑出一对平行线，把 $\\angle C$ 移到 $\\triangle OAP$ 里。"
      },
      {
        "title": "（2）连接 $PB$，求 $PB$ 并证 $\\triangle BDP\\sim\\triangle BPC$",
        "work": [
          "连接 $PB$（图中蓝色虚线）",
          "$\\because PD=2BD=4$",
          "$\\therefore PD=4$，$BD=2$",
          "在 $\\mathrm{Rt}\\triangle PDB$（图中绿色区域）中，$\\angle PDB=90^\\circ$",
          "$\\therefore PB=\\sqrt{PD^2+BD^2}=\\sqrt{4^2+2^2}=\\sqrt{20}=2\\sqrt{5}$（勾股定理）",
          "$\\because AB$ 是 $\\odot O$ 的直径",
          "$\\therefore\\angle APB=90^\\circ$（直径所对的圆周角是直角）",
          "$\\therefore\\angle BPC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "在 $\\triangle BDP$ 和 $\\triangle BPC$ 中，$\\angle BDP=\\angle BPC=90^\\circ$，$\\angle DBP=\\angle PBC$（公共角）",
          "$\\therefore\\triangle BDP\\sim\\triangle BPC$（两角分别相等的两个三角形相似）"
        ],
        "why": "要利用直径 $AB$ 就连 $PB$ 造直角 $\\angle BPC$，这样 $\\triangle BDP$ 和 $\\triangle BPC$ 都是直角三角形且共用 $\\angle PBC$，就能证相似。"
      },
      {
        "title": "（2）用相似比求 $BC$，得出 $\\odot O$ 的半径",
        "work": [
          "$\\because\\triangle BDP\\sim\\triangle BPC$",
          "$\\therefore\\dfrac{BP}{BC}=\\dfrac{BD}{BP}$（相似三角形的对应边成比例）",
          "代入 $BP=2\\sqrt{5}$，$BD=2$，得 $\\dfrac{2\\sqrt{5}}{BC}=\\dfrac{2}{2\\sqrt{5}}$",
          "$2BC=(2\\sqrt{5})^2=20$（交叉相乘）",
          "$BC=10$（两边都除以 $2$）",
          "$\\because\\angle A=\\angle C$（第（1）问的结论）",
          "$\\therefore AB=BC=10$（等角对等边）",
          "$\\therefore\\odot O$ 的半径为 $\\dfrac{AB}{2}=\\dfrac{10}{2}=5$"
        ],
        "why": "第（1）问证出 $\\angle A=\\angle C$ 就是为了第（2）问把直径 $AB$ 换成 $BC$ 来算。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore\\odot O$ 的半径为 $\\dfrac{AB}{2}=\\dfrac{10}{2}=5$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 351.26\"><polygon points=\"250.43,210 274.7,177.65 210,129.13\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><circle cx=\"149.35\" cy=\"210\" r=\"101.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"48.26\" y1=\"210\" x2=\"250.43\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.26\" y1=\"210\" x2=\"371.74\" y2=\"48.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"250.43\" y1=\"210\" x2=\"371.74\" y2=\"48.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"129.13\" x2=\"274.7\" y2=\"177.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.35\" y1=\"210\" x2=\"210\" y2=\"129.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"129.13\" x2=\"250.43\" y2=\"210\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"204.6,136.33 211.8,141.73 217.2,134.53\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"267.5,172.25 262.1,179.45 269.3,184.85\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"218.05,125.11 222.07,133.16 214.02,137.18\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M67.94,200.16 A22,22 0 0,1 70.26,210\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M198.6,144.33 A19,19 0 0,1 193.01,137.63\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M358.54,65.86 A22,22 0 0,1 352.06,58.1\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"149.35\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.35\" y=\"227\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"48.26\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.26\" y=\"215\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"250.43\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"256.43\" y=\"224\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"129.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"199\" y=\"120.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"371.74\" cy=\"48.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"377.74\" y=\"46.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"274.7\" cy=\"177.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"282.7\" y=\"185.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text></svg>",
        "caption": "连接半径 $OP$ 证平行，连接 $PB$ 构造相似直角三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "第（1）问辅助线：半径 $OP$，$OP\\perp PD$ 得 $OP\\parallel BC$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "第（2）问辅助线：$PB$，得 $\\angle APB=\\angle BPC=90^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle BDP$，与 $\\mathrm{Rt}\\triangle BPC$ 相似"
          },
          {
            "color": "#f59e0b",
            "style": "mark",
            "label": "相等的角：$\\angle A=\\angle OPA=\\angle C$"
          }
        ]
      }
    ],
    "check": "换一种办法验半径：过圆心 $O$ 作 $OH\\perp CB$ 延长线于点 $H$，则四边形 $OPDH$ 有三个直角，是矩形，所以 $OH=PD=4$，$DH=OP=r$，$BH=DH-BD=r-2$。在 $\\mathrm{Rt}\\triangle OHB$ 中，$r^2=4^2+(r-2)^2$，展开得 $r^2=16+r^2-4r+4$，$4r=20$，$r=5$，完全一致。",
    "pitfalls": [
      "把 $PD=2BD=4$ 错看成 $BD=4$、$PD=8$，算出的半径会扩大一倍变成 $10$。",
      "算出直径 $AB=10$ 后直接当成最终答案，忘记除以 $2$ 求半径。"
    ],
    "summary": "圆中有切线连半径得垂直，有直径连圆周点得直角；前一问证出的等角或等边，常在后一问用来转化边长。"
  },
  "23": {
    "answer": "（1）$3$，$(4,1.4)$；（2）点 $M$ 到地面的距离为 $2.25$ 米",
    "knowledge": [
      {
        "name": "抛物线的对称性与对称轴",
        "content": "抛物线上纵坐标相等的两个点关于对称轴对称，对称轴横坐标等于这两个点横坐标的平均数，即 $x=\\dfrac{x_1+x_2}{2}$。已知对称轴又知道一次项系数时，可由 $-\\dfrac{b}{2a}=h$ 反求 $a$。"
      },
      {
        "name": "用顶点式求二次函数表达式",
        "content": "已知抛物线顶点为 $(h,k)$ 时，直接设表达式为 $y=a'(x-h)^2+k$，再代入抛物线上另一个已知点的坐标求出 $a'$。题目给出最低点或最高点位置时用。"
      }
    ],
    "keys": [
      {
        "q": "抛物线 $y=ax^2-\\frac{4}{5}x+3$",
        "m": "墙 $AB$ 在 $y$ 轴上（$x=0$），代入 $x=0$ 立刻得到墙高 $3$ 米。",
        "at": [
          [
            1,
            "把 $x=0$ 代入 $y=ax^2-\\dfrac{4}{5}x+3$，得 $y=3$"
          ]
        ]
      },
      {
        "q": "墙 $AB$ 与 $CD$ 等高，且 $AB$、$CD$ 之间的水平距离 $BD$ 为 $8$ 米",
        "m": "点 $A(0,3)$ 和点 $C(8,3)$ 纵坐标相等，所以对称轴是直线 $x=4$。",
        "at": [
          [
            1,
            "$\\because$ 墙 $AB$ 与 $CD$ 等高，水平距离 $BD=8$ 米"
          ]
        ]
      },
      {
        "q": "点 $M$ 到墙 $AB$ 距离为 $3$ 米",
        "m": "说明点 $M$ 的横坐标是 $x=3$，把 $x=3$ 代入抛物线 $F_1$ 的表达式就求出点 $M$ 到地面的距离。",
        "at": [
          [
            3,
            "把 $x=3$ 代入 $y=\\dfrac{1}{4}(x-2)^2+2$"
          ]
        ]
      },
      {
        "q": "抛物线 $F_1$ 的最低点距墙 $AB$ 的距离为 $2$ 米，离地面 $2$ 米",
        "m": "抛物线 $F_1$（墙 $AB$ 到点 $M$ 这一段）的顶点坐标是 $(2,2)$，且仍从点 $A(0,3)$ 出发。",
        "at": [
          [
            2,
            "由题意知，抛物线 $F_1$ 的顶点坐标为 $(2,2)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两墙 $AB$、$CD$ 的高度",
        "m": "求点 $A$ 的纵坐标。"
      },
      {
        "goal": true,
        "q": "抛物线的顶点坐标",
        "m": "先求 $a$，再把对称轴 $x=4$ 代入求顶点纵坐标。"
      },
      {
        "goal": true,
        "q": "求点 $M$ 到地面的距离",
        "m": "求出抛物线 $F_1$ 的表达式后，代入 $x=3$ 求纵坐标。"
      }
    ],
    "idea": "第（1）问令 $x=0$ 得墙高 $3$ 米，由两墙等高距 $8$ 米得对称轴 $x=4$，再求出 $a$ 和顶点纵坐标；第（2）问用顶点 $(2,2)$ 设出 $F_1$ 的顶点式，代入左墙端点 $A(0,3)$ 求出系数，再代 $x=3$ 求点 $M$ 的高度。",
    "steps": [
      {
        "title": "（1）求两墙高度、系数 $a$ 和顶点坐标",
        "work": [
          "在图 2 的坐标系中，点 $A$ 在 $y$ 轴上，横坐标为 $0$",
          "把 $x=0$ 代入 $y=ax^2-\\dfrac{4}{5}x+3$，得 $y=3$",
          "$\\therefore$ 两墙 $AB$、$CD$ 的高度是 $3$ 米，点 $A(0,3)$",
          "$\\because$ 墙 $AB$ 与 $CD$ 等高，水平距离 $BD=8$ 米",
          "$\\therefore$ 点 $C$ 的坐标为 $(8,3)$，点 $A$ 与点 $C$ 纵坐标相等（第一幅图中绿色虚线）",
          "$\\therefore$ 抛物线的对称轴为直线 $x=\\dfrac{0+8}{2}=4$（第一幅图中蓝色虚线）",
          "$\\therefore -\\dfrac{-\\dfrac{4}{5}}{2a}=4$（抛物线的对称轴公式）",
          "$\\dfrac{4}{5}=8a$（两边都乘 $2a$）",
          "$a=\\dfrac{1}{10}$（两边都除以 $8$）",
          "$\\therefore$ 抛物线的表达式为 $y=\\dfrac{1}{10}x^2-\\dfrac{4}{5}x+3$",
          "把 $x=4$ 代入，得 $y=\\dfrac{1}{10}\\times4^2-\\dfrac{4}{5}\\times4+3=1.6-3.2+3=1.4$",
          "$\\therefore$ 抛物线的顶点坐标为 $(4,1.4)$（第一幅图中红色点）"
        ],
        "why": "两墙一样高，说明点 $A$ 和点 $C$ 是对称点，立刻确定对称轴是 $x=4$，从而把未知系数 $a$ 求出来。"
      },
      {
        "title": "（2）用顶点式求抛物线 $F_1$ 的表达式",
        "work": [
          "由题意知，抛物线 $F_1$ 的顶点坐标为 $(2,2)$（第二幅图中蓝色虚线交点）",
          "设抛物线 $F_1$ 的表达式为 $y=a'(x-2)^2+2$（$a'\\ne0$）",
          "$\\because$ 抛物线 $F_1$（第二幅图中红色实线）的左端点仍在墙顶 $A(0,3)$ 处",
          "把点 $A(0,3)$ 代入，得 $3=a'(0-2)^2+2$",
          "$3=4a'+2$（$(0-2)^2=4$）",
          "$4a'=1$（移项）",
          "$a'=\\dfrac{1}{4}$（两边都除以 $4$）",
          "$\\therefore$ 抛物线 $F_1$ 的表达式为 $y=\\dfrac{1}{4}(x-2)^2+2$"
        ],
        "why": "吊起彩带后，左半段彩带形成一条新的抛物线 $F_1$，不能再沿用第（1）问的系数 $a=\\dfrac{1}{10}$，必须用顶点 $(2,2)$ 和左墙端点 $A(0,3)$ 重新求。"
      },
      {
        "title": "（2）代入 $x=3$ 求点 $M$ 到地面的距离",
        "work": [
          "$\\because$ 点 $M$ 到墙 $AB$ 的距离为 $3$ 米，且点 $M$ 在抛物线 $F_1$ 上",
          "$\\therefore$ 点 $M$ 的横坐标为 $x=3$（第二幅图中绿色虚线）",
          "把 $x=3$ 代入 $y=\\dfrac{1}{4}(x-2)^2+2$，得 $y=\\dfrac{1}{4}\\times(3-2)^2+2=\\dfrac{1}{4}+2=2.25$（米）",
          "答：点 $M$ 到地面的距离为 $2.25$ 米。"
        ],
        "why": "在坐标系里，点到墙 $AB$（即 $y$ 轴）的距离是横坐标 $x$，到地面（即 $x$ 轴）的距离是纵坐标 $y$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "答：点 $M$ 到地面的距离为 $2.25$ 米。"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 239.09\"><line x1=\"60.4\" y1=\"190.2\" x2=\"400.2\" y2=\"190.2\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"60.4\" y1=\"190.2\" x2=\"60.4\" y2=\"29.8\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M400.2,190.2 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M60.4,29.8 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"60.36\" y1=\"190.18\" x2=\"60.36\" y2=\"75.64\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.82\" y1=\"190.18\" x2=\"365.82\" y2=\"75.64\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.36,75.64 62.27,77.15 64.18,78.65 66.09,80.13 68,81.59 69.91,83.03 71.82,84.46 73.73,85.86 75.64,87.24 77.55,88.61 79.45,89.95 81.36,91.28 83.27,92.59 85.18,93.88 87.09,95.15 89,96.4 90.91,97.63 92.82,98.84 94.73,100.03 96.64,101.21 98.55,102.36 100.45,103.5 102.36,104.62 104.27,105.71 106.18,106.79 108.09,107.85 110,108.89 111.91,109.91 113.82,110.92 115.73,111.9 117.64,112.86 119.55,113.81 121.45,114.73 123.36,115.64 125.27,116.53 127.18,117.4 129.09,118.25 131,119.08 132.91,119.89 134.82,120.68 136.73,121.45 138.64,122.21 140.55,122.94 142.45,123.66 144.36,124.36 146.27,125.03 148.18,125.69 150.09,126.33 152,126.95 153.91,127.55 155.82,128.14 157.73,128.7 159.64,129.24 161.55,129.77 163.45,130.27 165.36,130.76 167.27,131.23 169.18,131.68 171.09,132.11 173,132.52 174.91,132.91 176.82,133.28 178.73,133.63 180.64,133.97 182.55,134.28 184.45,134.58 186.36,134.86 188.27,135.11 190.18,135.35 192.09,135.57 194,135.77 195.91,135.95 197.82,136.12 199.73,136.26 201.64,136.38 203.55,136.49 205.45,136.57 207.36,136.64 209.27,136.69 211.18,136.72 213.09,136.73 215,136.72 216.91,136.69 218.82,136.64 220.73,136.57 222.64,136.49 224.55,136.38 226.45,136.26 228.36,136.12 230.27,135.95 232.18,135.77 234.09,135.57 236,135.35 237.91,135.11 239.82,134.86 241.73,134.58 243.64,134.28 245.55,133.97 247.45,133.63 249.36,133.28 251.27,132.91 253.18,132.52 255.09,132.11 257,131.68 258.91,131.23 260.82,130.76 262.73,130.27 264.64,129.77 266.55,129.24 268.45,128.7 270.36,128.14 272.27,127.55 274.18,126.95 276.09,126.33 278,125.69 279.91,125.03 281.82,124.36 283.73,123.66 285.64,122.94 287.55,122.21 289.45,121.45 291.36,120.68 293.27,119.89 295.18,119.08 297.09,118.25 299,117.4 300.91,116.53 302.82,115.64 304.73,114.73 306.64,113.81 308.55,112.86 310.45,111.9 312.36,110.92 314.27,109.91 316.18,108.89 318.09,107.85 320,106.79 321.91,105.71 323.82,104.62 325.73,103.5 327.64,102.36 329.55,101.21 331.45,100.03 333.36,98.84 335.27,97.63 337.18,96.4 339.09,95.15 341,93.88 342.91,92.59 344.82,91.28 346.73,89.95 348.64,88.61 350.55,87.24 352.45,85.86 354.36,84.46 356.27,83.03 358.18,81.59 360.09,80.13 362,78.65 363.91,77.15 365.82,75.64\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.09\" y1=\"190.18\" x2=\"213.09\" y2=\"45.09\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.36\" y1=\"75.64\" x2=\"365.82\" y2=\"75.64\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"396.18\" y=\"208.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"68.36\" y=\"35.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"44.36\" y=\"208.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(O)</text><text x=\"219.09\" y=\"50.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">x = 4</text><circle cx=\"60.36\" cy=\"75.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"66.36\" y=\"67.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">A(0, 3)</text><circle cx=\"365.82\" cy=\"75.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.82\" y=\"67.64\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">C(8, 3)</text><circle cx=\"365.82\" cy=\"190.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.82\" y=\"208.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"213.09\" cy=\"136.73\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"220.09\" y=\"150.73\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(4, 1.4)</text></svg>",
        "caption": "第（1）问：由等高两点 $A(0,3)$、$C(8,3)$ 确定对称轴 $x=4$ 与顶点 $(4,1.4)$",
        "legend": [
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "等高连线 $AC$，两端点纵坐标都是 $3$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对称轴，直线 $x=4$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "抛物线最低点（顶点）$(4,1.4)$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 246.73\"><line x1=\"60.4\" y1=\"197.8\" x2=\"400.2\" y2=\"197.8\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"60.4\" y1=\"197.8\" x2=\"60.4\" y2=\"29.8\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M400.2,197.8 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M60.4,29.8 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"60.36\" y1=\"197.82\" x2=\"60.36\" y2=\"83.27\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.82\" y1=\"197.82\" x2=\"365.82\" y2=\"83.27\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.36,83.27 61.08,83.99 61.8,84.69 62.51,85.39 63.23,86.08 63.94,86.77 64.66,87.45 65.38,88.12 66.09,88.79 66.81,89.44 67.52,90.1 68.24,90.74 68.95,91.38 69.67,92.01 70.39,92.64 71.1,93.26 71.82,93.87 72.53,94.47 73.25,95.07 73.97,95.66 74.68,96.25 75.4,96.83 76.11,97.4 76.83,97.96 77.55,98.52 78.26,99.07 78.98,99.62 79.69,100.16 80.41,100.69 81.13,101.21 81.84,101.73 82.56,102.24 83.27,102.75 83.99,103.24 84.7,103.73 85.42,104.22 86.14,104.7 86.85,105.17 87.57,105.63 88.28,106.09 89,106.54 89.72,106.98 90.43,107.42 91.15,107.85 91.86,108.28 92.58,108.69 93.3,109.1 94.01,109.51 94.73,109.9 95.44,110.29 96.16,110.68 96.88,111.06 97.59,111.43 98.31,111.79 99.02,112.15 99.74,112.5 100.45,112.84 101.17,113.18 101.89,113.51 102.6,113.83 103.32,114.15 104.03,114.46 104.75,114.76 105.47,115.06 106.18,115.35 106.9,115.63 107.61,115.9 108.33,116.17 109.05,116.44 109.76,116.69 110.48,116.94 111.19,117.19 111.91,117.42 112.62,117.65 113.34,117.87 114.06,118.09 114.77,118.3 115.49,118.5 116.2,118.7 116.92,118.89 117.64,119.07 118.35,119.24 119.07,119.41 119.78,119.57 120.5,119.73 121.22,119.88 121.93,120.02 122.65,120.16 123.36,120.29 124.08,120.41 124.8,120.52 125.51,120.63 126.23,120.73 126.94,120.83 127.66,120.92 128.38,121 129.09,121.07 129.81,121.14 130.52,121.2 131.24,121.26 131.95,121.31 132.67,121.35 133.39,121.38 134.1,121.41 134.82,121.43 135.53,121.45 136.25,121.45 136.97,121.45 137.68,121.45 138.4,121.44 139.11,121.42 139.83,121.39 140.55,121.36 141.26,121.32 141.98,121.27 142.69,121.22 143.41,121.16 144.13,121.1 144.84,121.02 145.56,120.94 146.27,120.86 146.99,120.77 147.7,120.67 148.42,120.56 149.14,120.45 149.85,120.33 150.57,120.2 151.28,120.07 152,119.93 152.72,119.78 153.43,119.63 154.15,119.47 154.86,119.3 155.58,119.13 156.3,118.95 157.01,118.76 157.73,118.57 158.44,118.37 159.16,118.16 159.88,117.95 160.59,117.73 161.31,117.5 162.02,117.26 162.74,117.02 163.45,116.78 164.17,116.52 164.89,116.26 165.6,116 166.32,115.72 167.03,115.44 167.75,115.15 168.47,114.86 169.18,114.56 169.9,114.25 170.61,113.94 171.33,113.61 172.05,113.29 172.76,112.95 173.48,112.61 174.19,112.26 174.91,111.91\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"174.91,111.91 176.1,112.47 177.3,113.02 178.49,113.57 179.68,114.1 180.88,114.63 182.07,115.14 183.26,115.65 184.45,116.14 185.65,116.63 186.84,117.11 188.03,117.58 189.23,118.04 190.42,118.49 191.61,118.93 192.81,119.36 194,119.78 195.19,120.2 196.39,120.6 197.58,120.99 198.77,121.38 199.97,121.76 201.16,122.12 202.35,122.48 203.55,122.83 204.74,123.17 205.93,123.49 207.13,123.81 208.32,124.12 209.51,124.43 210.7,124.72 211.9,125 213.09,125.27 214.28,125.54 215.48,125.79 216.67,126.04 217.86,126.27 219.06,126.5 220.25,126.72 221.44,126.92 222.64,127.12 223.83,127.31 225.02,127.49 226.22,127.66 227.41,127.82 228.6,127.98 229.8,128.12 230.99,128.25 232.18,128.38 233.38,128.49 234.57,128.59 235.76,128.69 236.95,128.78 238.15,128.86 239.34,128.92 240.53,128.98 241.73,129.03 242.92,129.07 244.11,129.1 245.31,129.12 246.5,129.14 247.69,129.14 248.89,129.13 250.08,129.12 251.27,129.09 252.47,129.06 253.66,129.01 254.85,128.96 256.05,128.9 257.24,128.83 258.43,128.74 259.63,128.65 260.82,128.55 262.01,128.44 263.2,128.33 264.4,128.2 265.59,128.06 266.78,127.92 267.98,127.76 269.17,127.59 270.36,127.42 271.56,127.24 272.75,127.04 273.94,126.84 275.14,126.63 276.33,126.41 277.52,126.18 278.72,125.94 279.91,125.69 281.1,125.43 282.3,125.16 283.49,124.89 284.68,124.6 285.88,124.31 287.07,124 288.26,123.69 289.45,123.36 290.65,123.03 291.84,122.69 293.03,122.34 294.23,121.98 295.42,121.61 296.61,121.23 297.81,120.84 299,120.44 300.19,120.03 301.39,119.62 302.58,119.19 303.77,118.75 304.97,118.31 306.16,117.86 307.35,117.39 308.55,116.92 309.74,116.44 310.93,115.95 312.13,115.45 313.32,114.94 314.51,114.42 315.7,113.89 316.9,113.35 318.09,112.8 319.28,112.25 320.48,111.68 321.67,111.11 322.86,110.52 324.06,109.93 325.25,109.33 326.44,108.71 327.64,108.09 328.83,107.46 330.02,106.82 331.22,106.17 332.41,105.51 333.6,104.84 334.8,104.16 335.99,103.48 337.18,102.78 338.38,102.08 339.57,101.36 340.76,100.64 341.95,99.9 343.15,99.16 344.34,98.41 345.53,97.65 346.73,96.88 347.92,96.09 349.11,95.31 350.31,94.51 351.5,93.7 352.69,92.88 353.89,92.05 355.08,91.22 356.27,90.37 357.47,89.52 358.66,88.65 359.85,87.78 361.05,86.9 362.24,86 363.43,85.1 364.63,84.19 365.82,83.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"174.91\" y1=\"111.91\" x2=\"174.91\" y2=\"45.09\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"155.82\" y1=\"45.09\" x2=\"194\" y2=\"45.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"136.73\" y1=\"197.82\" x2=\"136.73\" y2=\"121.45\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.36\" y1=\"121.45\" x2=\"136.73\" y2=\"121.45\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"174.91\" y1=\"197.82\" x2=\"174.91\" y2=\"111.91\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"136.73\" y1=\"194.82\" x2=\"136.73\" y2=\"200.82\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"174.91\" y1=\"194.82\" x2=\"174.91\" y2=\"200.82\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><line x1=\"57.36\" y1=\"121.45\" x2=\"63.36\" y2=\"121.45\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><text x=\"396.18\" y=\"215.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"68.36\" y=\"35.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"44.36\" y=\"215.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(O)</text><circle cx=\"60.36\" cy=\"83.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"66.36\" y=\"75.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">A(0, 3)</text><circle cx=\"365.82\" cy=\"83.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.82\" y=\"79.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"365.82\" cy=\"197.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.82\" y=\"215.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"136.73\" cy=\"121.45\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"92.73\" y=\"137.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(2, 2)</text><circle cx=\"174.91\" cy=\"111.91\" r=\"3.4\" fill=\"#16a34a\"/><text x=\"181.91\" y=\"103.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">M(3, 2.25)</text><text x=\"98.55\" y=\"99.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"274.18\" y=\"147.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">F<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"132.73\" y=\"213.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text><text x=\"170.91\" y=\"213.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">3</text><text x=\"42.36\" y=\"125.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text></svg>",
        "caption": "第（2）问：左段抛物线 $F_1$ 过点 $A(0,3)$、顶点 $(2,2)$ 与吊点 $M(3,2.25)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "左段彩带形成的抛物线 $F_1$：$y=\\dfrac{1}{4}(x-2)^2+2$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "抛物线 $F_1$ 的最低点 $(2,2)$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "吊点 $M$ 横坐标 $x=3$，纵坐标 $2.25$"
          }
        ]
      }
    ],
    "check": "第（1）问也可以直接把点 $C(8,3)$ 代入 $y=ax^2-\\dfrac{4}{5}x+3$：$64a-\\dfrac{32}{5}+3=3$，得 $64a=\\dfrac{32}{5}$，$a=\\dfrac{1}{10}$，结果一致。",
    "pitfalls": [
      "第（2）问误把第（1）问的 $a=\\dfrac{1}{10}$ 直接套到抛物线 $F_1$ 上，写成 $y=\\dfrac{1}{10}(x-2)^2+2$。彩带被吊起后开口宽窄改变了，系数必须重新求。",
      "把“距墙 $AB$ 的距离”和“离地面的距离”对应的横、纵坐标写反。"
    ],
    "summary": "抛物线实际建模题：先明确 $x$、$y$ 各自代表哪个距离，再用对称性或顶点式求出新表达式，最后代入已知坐标。"
  },
  "24": {
    "answer": "（1）$y=-\\dfrac{6}{x}$；（2）$\\dfrac{5}{2}$；（3）存在，点 $P$ 的坐标为 $(-3,0)$、$\\left(-\\dfrac{13}{3},0\\right)$、$(0,2)$ 或 $\\left(0,\\dfrac{13}{2}\\right)$",
    "knowledge": [
      {
        "name": "待定系数法求反比例函数与一次函数解析式",
        "content": "点在函数图象上，把点的坐标代入解析式等式成立。求 $y=\\dfrac{m}{x}$ 只需代入 $1$ 个点；求 $y=kx+b$ 需要代入 $2$ 个点列方程组。"
      },
      {
        "name": "坐标系里用分割法求三角形面积",
        "content": "三角形的三边都不在坐标轴上，但有一条边穿过坐标轴时，以坐标轴把三角形分成两个共底的小三角形，用交点到原点的距离作底，两个顶点的纵坐标（或横坐标）绝对值分别作高。"
      },
      {
        "name": "勾股定理的逆定理与直角顶点分类讨论",
        "content": "题目说 $\\triangle AOP$ 是直角三角形、但没指明哪个角是直角时，要按 $\\angle AOP=90^\\circ$、$\\angle APO=90^\\circ$、$\\angle OAP=90^\\circ$ 分类讨论；结合勾股定理列方程求未知坐标。"
      }
    ],
    "keys": [
      {
        "q": "$A(-3, 2)$，$B(n, -3)$ 是一次函数 $y=kx+b$ 的图象与反比例函数 $y=\\frac{m}{x}$ 的图象的两个交点",
        "m": "点 $A$ 和点 $B$ 同时在两条图象上：先用点 $A$ 求 $m$，再求 $n$ 得完整点 $B$，最后求直线 $AB$。",
        "at": [
          [
            1,
            "$\\because$ 点 $A(-3,2)$ 在反比例函数 $y=\\dfrac{m}{x}$ 的图象上"
          ],
          [
            2,
            "$\\because$ 点 $B(n,-3)$ 在反比例函数 $y=-\\dfrac{6}{x}$ 的图象上"
          ]
        ]
      },
      {
        "q": "在坐标轴上",
        "m": "坐标轴包含 $x$ 轴和 $y$ 轴两条轴，不能只找 $x$ 轴上的点，必须把两条轴都讨论全。",
        "at": [
          [
            4,
            "情况一：点 $P$ 在 $x$ 轴上"
          ],
          [
            5,
            "情况二：点 $P$ 在 $y$ 轴上"
          ]
        ]
      },
      {
        "q": "$\\triangle AOP$ 是直角三角形",
        "m": "没有说哪个角是直角，要分直角顶点是 $O$、$P$ 还是 $A$ 三种可能逐一排查。",
        "at": [
          [
            4,
            "先判断 $\\angle AOP$ 能不能是 $90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求反比例函数的解析式",
        "m": "求出 $m$ 并写出完整的函数解析式。"
      },
      {
        "goal": true,
        "q": "求 $\\triangle AOB$ 的面积",
        "m": "先求直线 $AB$ 与 $x$ 轴的交点 $C$，再把 $\\triangle AOB$ 拆成 $\\triangle AOC$ 和 $\\triangle BOC$。"
      },
      {
        "goal": true,
        "q": "直接写出点 $P$ 的坐标",
        "m": "$x$ 轴上有 $2$ 个点，$y$ 轴上有 $2$ 个点，一共 $4$ 个答案，一个都不能漏。"
      }
    ],
    "idea": "第（1）问代入点 $A$ 求 $m$；第（2）问先求点 $B$ 和直线 $AB$，找出直线与 $x$ 轴的交点 $C$，把 $\\triangle AOB$ 分成上下两个三角形求面积；第（3）问分点 $P$ 在 $x$ 轴、$y$ 轴两类，再按直角顶点在 $P$ 或 $A$ 用勾股定理算出 $4$ 个点。",
    "steps": [
      {
        "title": "（1）代入点 $A$ 求反比例函数解析式",
        "work": [
          "$\\because$ 点 $A(-3,2)$ 在反比例函数 $y=\\dfrac{m}{x}$ 的图象上",
          "$\\therefore 2=\\dfrac{m}{-3}$",
          "$m=-3\\times2=-6$（两边都乘 $-3$）",
          "$\\therefore$ 反比例函数的解析式为 $y=-\\dfrac{6}{x}$"
        ],
        "why": "解析式里只有 $m$ 一个未知数，代入已知交点 $A(-3,2)$ 立刻求出。"
      },
      {
        "title": "（2）求点 $B$ 的坐标和直线 $AB$ 的解析式",
        "work": [
          "$\\because$ 点 $B(n,-3)$ 在反比例函数 $y=-\\dfrac{6}{x}$ 的图象上",
          "$\\therefore -3=-\\dfrac{6}{n}$",
          "$n=2$（两边都乘 $n$，再除以 $-3$）",
          "$\\therefore$ 点 $B$ 的坐标为 $(2,-3)$",
          "把 $A(-3,2)$，$B(2,-3)$ 代入 $y=kx+b$，得方程组：",
          "$-3k+b=2$ ①，$2k+b=-3$ ②",
          "② 减 ① 得 $5k=-5$，解得 $k=-1$",
          "把 $k=-1$ 代入 ② 得 $-2+b=-3$，解得 $b=-1$",
          "$\\therefore$ 一次函数的解析式为 $y=-x-1$"
        ],
        "why": "要把 $\\triangle AOB$ 沿 $x$ 轴分割，必须先知道直线 $AB$ 的解析式，才能算出直线 $AB$ 和 $x$ 轴的交点。"
      },
      {
        "title": "（2）用分割法求 $\\triangle AOB$ 的面积",
        "work": [
          "设直线 $AB$ 与 $x$ 轴交于点 $C$（第一幅图中红色点）",
          "在 $y=-x-1$ 中令 $y=0$，得 $-x-1=0$，解得 $x=-1$",
          "$\\therefore C(-1,0)$，$OC=|-1|=1$",
          "$x$ 轴把 $\\triangle AOB$ 分成 $\\triangle AOC$（第一幅图中红色区域）和 $\\triangle BOC$（第一幅图中蓝色区域）",
          "点 $A(-3,2)$ 到 $x$ 轴的距离是 $|2|=2$，点 $B(2,-3)$ 到 $x$ 轴的距离是 $|-3|=3$（第一幅图中绿色虚线）",
          "$S_{\\triangle AOC}=\\dfrac{1}{2}\\times OC\\times2=\\dfrac{1}{2}\\times1\\times2=1$",
          "$S_{\\triangle BOC}=\\dfrac{1}{2}\\times OC\\times3=\\dfrac{1}{2}\\times1\\times3=\\dfrac{3}{2}$",
          "$\\therefore S_{\\triangle AOB}=S_{\\triangle AOC}+S_{\\triangle BOC}=1+\\dfrac{3}{2}=\\dfrac{5}{2}$"
        ],
        "why": "$OC$ 在 $x$ 轴上，同时作为 $\\triangle AOC$ 和 $\\triangle BOC$ 的底，两个三角形的高直接就是 $A$、$B$ 纵坐标的绝对值。"
      },
      {
        "title": "（3）讨论点 $P$ 在 $x$ 轴上的情形",
        "work": [
          "先判断 $\\angle AOP$ 能不能是 $90^\\circ$：点 $A(-3,2)$ 在第二象限，射线 $OA$ 不与坐标轴重合，而 $OP$ 在坐标轴上，所以 $\\angle AOP$ 不可能等于 $90^\\circ$",
          "由点 $A(-3,2)$ 到 $y$ 轴的距离为 $3$、到 $x$ 轴的距离为 $2$，用勾股定理先算定长 $OA^2=3^2+2^2=9+4=13$",
          "情况一：点 $P$ 在 $x$ 轴上，设 $P(x,0)$（$x\\ne0$）",
          "① 当 $\\angle APO=90^\\circ$ 时，$AP\\perp x$ 轴（第二幅图中红色虚线 $AP_1$），点 $P$ 与点 $A$ 横坐标相同，得 $P_1(-3,0)$",
          "② 当 $\\angle OAP=90^\\circ$ 时（第二幅图中蓝色虚线 $AP_2$），由勾股定理得 $OA^2+AP^2=OP^2$",
          "$AP^2=(x+3)^2+(0-2)^2=x^2+6x+13$（由勾股定理，水平距离的平方为 $(x+3)^2$，竖直距离的平方为 $2^2$），$OP^2=x^2$",
          "$13+(x^2+6x+13)=x^2$",
          "$6x+26=0$（两边消去 $x^2$，合并常数项）",
          "$x=-\\dfrac{13}{3}$（移项、除以 $6$），得 $P_2\\left(-\\dfrac{13}{3},0\\right)$"
        ],
        "why": "用勾股定理列 $OA^2+AP^2=OP^2$ 时，$x^2$ 自动抵消，直接变成一元一次方程，计算非常简单。"
      },
      {
        "title": "（3）讨论点 $P$ 在 $y$ 轴上的情形并汇总",
        "work": [
          "情况二：点 $P$ 在 $y$ 轴上，设 $P(0,y)$（$y\\ne0$）",
          "① 当 $\\angle APO=90^\\circ$ 时，$AP\\perp y$ 轴（第二幅图中红色虚线 $AP_3$），点 $P$ 与点 $A$ 纵坐标相同，得 $P_3(0,2)$",
          "② 当 $\\angle OAP=90^\\circ$ 时（第二幅图中蓝色虚线 $AP_4$），由勾股定理得 $OA^2+AP^2=OP^2$",
          "$AP^2=(0+3)^2+(y-2)^2=y^2-4y+13$（由勾股定理，水平距离的平方为 $3^2$，竖直距离的平方为 $(y-2)^2$），$OP^2=y^2$",
          "$13+(y^2-4y+13)=y^2$",
          "$-4y+26=0$（两边消去 $y^2$，合并常数项）",
          "$y=\\dfrac{13}{2}$（移项、除以 $-4$），得 $P_4\\left(0,\\dfrac{13}{2}\\right)$",
          "综上，存在点 $P$，坐标为 $(-3,0)$、$\\left(-\\dfrac{13}{3},0\\right)$、$(0,2)$ 或 $\\left(0,\\dfrac{13}{2}\\right)$"
        ],
        "why": "点 $P$ 在 $y$ 轴上与在 $x$ 轴上的讨论方法完全相同，两条坐标轴各产生 $2$ 个点，合起来就是全部 $4$ 个解。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "坐标为 $(-3,0)$、$\\left(-\\dfrac{13}{3},0\\right)$、$(0,2)$ 或 $\\left(0,\\dfrac{13}{2}\\right)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 395 370.25\"><polygon points=\"209.88,185.12 103.79,114.4 174.52,185.12\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"209.88,185.12 280.6,291.21 174.52,185.12\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"26\" y1=\"185.12\" x2=\"369\" y2=\"185.12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"209.88\" y1=\"344.25\" x2=\"209.88\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M369,185.12 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M209.88,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"40.14,140.92 40.91,140.72 41.67,140.52 42.43,140.32 43.19,140.11 43.96,139.91 44.72,139.7 45.48,139.49 46.24,139.27 47.01,139.06 47.77,138.84 48.53,138.62 49.29,138.4 50.06,138.18 50.82,137.96 51.58,137.73 52.34,137.5 53.11,137.27 53.87,137.03 54.63,136.8 55.39,136.56 56.16,136.32 56.92,136.08 57.68,135.83 58.44,135.58 59.21,135.33 59.97,135.08 60.73,134.82 61.49,134.56 62.26,134.3 63.02,134.04 63.78,133.77 64.54,133.5 65.31,133.23 66.07,132.95 66.83,132.68 67.59,132.4 68.36,132.11 69.12,131.82 69.88,131.53 70.64,131.24 71.41,130.94 72.17,130.64 72.93,130.34 73.69,130.03 74.46,129.72 75.22,129.41 75.98,129.09 76.74,128.77 77.51,128.45 78.27,128.12 79.03,127.79 79.79,127.45 80.56,127.11 81.32,126.77 82.08,126.42 82.84,126.07 83.6,125.71 84.37,125.35 85.13,124.98 85.89,124.61 86.65,124.24 87.42,123.86 88.18,123.48 88.94,123.09 89.7,122.69 90.47,122.29 91.23,121.89 91.99,121.48 92.75,121.07 93.52,120.65 94.28,120.22 95.04,119.79 95.8,119.36 96.57,118.91 97.33,118.46 98.09,118.01 98.85,117.55 99.62,117.08 100.38,116.61 101.14,116.13 101.9,115.64 102.67,115.15 103.43,114.64 104.19,114.14 104.95,113.62 105.72,113.1 106.48,112.57 107.24,112.03 108,111.48 108.77,110.92 109.53,110.36 110.29,109.79 111.05,109.21 111.82,108.62 112.58,108.02 113.34,107.41 114.1,106.79 114.87,106.16 115.63,105.52 116.39,104.87 117.15,104.21 117.92,103.54 118.68,102.86 119.44,102.17 120.2,101.46 120.97,100.74 121.73,100.01 122.49,99.27 123.25,98.51 124.02,97.75 124.78,96.96 125.54,96.17 126.3,95.35 127.07,94.53 127.83,93.69 128.59,92.83 129.35,91.95 130.12,91.06 130.88,90.16 131.64,89.23 132.4,88.29 133.17,87.32 133.93,86.34 134.69,85.34 135.45,84.32 136.22,83.27 136.98,82.21 137.74,81.12 138.5,80.01 139.27,78.88 140.03,77.72 140.79,76.53 141.55,75.32 142.32,74.08 143.08,72.81 143.84,71.51 144.6,70.19 145.36,68.83 146.13,67.44 146.89,66.01 147.65,64.55 148.41,63.06 149.18,61.52 149.94,59.95 150.7,58.34 151.46,56.68 152.23,54.99 152.99,53.24 153.75,51.45 154.51,49.61 155.28,47.72 156.04,45.77 156.8,43.77 157.56,41.71 158.33,39.59 159.09,37.4 159.85,35.15 160.61,32.83 161.38,30.44 162.14,27.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"257.61,342.28 258.27,340.17 258.92,338.1 259.57,336.1 260.22,334.14 260.87,332.24 261.53,330.38 262.18,328.57 262.83,326.8 263.48,325.08 264.13,323.4 264.79,321.76 265.44,320.15 266.09,318.59 266.74,317.06 267.39,315.56 268.04,314.1 268.7,312.67 269.35,311.27 270,309.9 270.65,308.57 271.3,307.26 271.96,305.97 272.61,304.72 273.26,303.49 273.91,302.28 274.56,301.1 275.22,299.94 275.87,298.81 276.52,297.7 277.17,296.61 277.82,295.54 278.48,294.49 279.13,293.46 279.78,292.45 280.43,291.46 281.08,290.48 281.74,289.53 282.39,288.59 283.04,287.67 283.69,286.76 284.34,285.87 285,285 285.65,284.14 286.3,283.29 286.95,282.46 287.6,281.64 288.26,280.84 288.91,280.05 289.56,279.28 290.21,278.51 290.86,277.76 291.52,277.02 292.17,276.29 292.82,275.58 293.47,274.87 294.12,274.18 294.78,273.49 295.43,272.82 296.08,272.15 296.73,271.5 297.38,270.86 298.04,270.22 298.69,269.6 299.34,268.98 299.99,268.38 300.64,267.78 301.3,267.19 301.95,266.61 302.6,266.04 303.25,265.47 303.9,264.91 304.55,264.36 305.21,263.82 305.86,263.29 306.51,262.76 307.16,262.24 307.81,261.73 308.47,261.22 309.12,260.72 309.77,260.23 310.42,259.74 311.07,259.26 311.73,258.78 312.38,258.32 313.03,257.85 313.68,257.4 314.33,256.95 314.99,256.5 315.64,256.06 316.29,255.63 316.94,255.2 317.59,254.77 318.25,254.35 318.9,253.94 319.55,253.53 320.2,253.13 320.85,252.73 321.51,252.33 322.16,251.94 322.81,251.56 323.46,251.17 324.11,250.8 324.77,250.42 325.42,250.06 326.07,249.69 326.72,249.33 327.37,248.97 328.03,248.62 328.68,248.27 329.33,247.93 329.98,247.59 330.63,247.25 331.29,246.92 331.94,246.59 332.59,246.26 333.24,245.94 333.89,245.62 334.55,245.3 335.2,244.99 335.85,244.68 336.5,244.37 337.15,244.07 337.81,243.77 338.46,243.47 339.11,243.18 339.76,242.89 340.41,242.6 341.06,242.31 341.72,242.03 342.37,241.75 343.02,241.47 343.67,241.2 344.32,240.92 344.98,240.66 345.63,240.39 346.28,240.12 346.93,239.86 347.58,239.6 348.24,239.35 348.89,239.09 349.54,238.84 350.19,238.59 350.84,238.34 351.5,238.1 352.15,237.86 352.8,237.62 353.45,237.38 354.1,237.14 354.76,236.91 355.41,236.67 356.06,236.44 356.71,236.22 357.36,235.99 358.02,235.77 358.67,235.55 359.32,235.33 359.97,235.11 360.62,234.89 361.28,234.68 361.93,234.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.36\" y1=\"71.97\" x2=\"323.03\" y2=\"333.64\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"209.88\" y1=\"185.12\" x2=\"103.79\" y2=\"114.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"209.88\" y1=\"185.12\" x2=\"280.6\" y2=\"291.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.79\" y1=\"114.4\" x2=\"103.79\" y2=\"185.12\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"280.6\" y1=\"291.21\" x2=\"280.6\" y2=\"185.12\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"365\" y=\"203.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"217.88\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"215.88\" y=\"179.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"103.79,177.12 111.79,177.12 111.79,185.12\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"280.6,193.12 272.6,193.12 272.6,185.12\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"103.79\" cy=\"114.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.79\" y=\"106.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">A(-3, 2)</text><circle cx=\"280.6\" cy=\"291.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"287.6\" y=\"295.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">B(2, -3)</text><circle cx=\"174.52\" cy=\"185.12\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"159.52\" y=\"202.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><text x=\"89.79\" y=\"153.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2</text><text x=\"286.6\" y=\"242.16\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">3</text></svg>",
        "caption": "第（2）问：以 $x$ 轴截距 $OC$ 为公共底，把 $\\triangle AOB$ 分成 $\\triangle AOC$ 和 $\\triangle BOC$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle AOC$，底 $OC=1$，高为 $2$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle BOC$，底 $OC=1$，高为 $3$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "点 $A$、$B$ 到 $x$ 轴的高，长度分别是 $2$ 和 $3$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 443.37\"><line x1=\"26\" y1=\"364\" x2=\"364\" y2=\"364\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"275.05\" y1=\"417.37\" x2=\"275.05\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M364,364 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M275.05,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"275.05\" y1=\"364\" x2=\"141.63\" y2=\"275.05\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.63\" y1=\"275.05\" x2=\"141.63\" y2=\"364\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.63\" y1=\"275.05\" x2=\"275.05\" y2=\"275.05\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"82.33\" y1=\"364\" x2=\"275.05\" y2=\"74.92\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"360\" y=\"382\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"283.05\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"261.05\" y=\"380\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"141.63,355 150.63,355 150.63,364\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"266.05,275.05 266.05,284.05 275.05,284.05\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"149.95,280.6 155.5,272.28 147.18,266.73\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"141.63\" cy=\"275.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.63\" y=\"267.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">A(-3, 2)</text><circle cx=\"141.63\" cy=\"364\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"135.63\" y=\"381\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"82.33\" cy=\"364\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"72.33\" y=\"381\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"275.05\" cy=\"275.05\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"282.05\" y=\"280.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"275.05\" cy=\"74.92\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"282.05\" y=\"78.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">4</tspan></text></svg>",
        "caption": "第（3）问：坐标轴上使 $\\triangle AOP$ 为直角三角形的四个点 $P_1$、$P_2$、$P_3$、$P_4$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "$\\angle APO=90^\\circ$ 时的垂线，得 $P_1(-3,0)$ 和 $P_3(0,2)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "$\\angle OAP=90^\\circ$ 时过点 $A$ 垂直于 $OA$ 的直线，交坐标轴于 $P_2\\left(-\\dfrac{13}{3},0\\right)$ 和 $P_4\\left(0,\\dfrac{13}{2}\\right)$"
          }
        ]
      }
    ],
    "check": "检验 $P_2\\left(-\\dfrac{13}{3},0\\right)$：在 $\\triangle P_1AO$ 和 $\\triangle AP_2O$ 中，$\\angle AP_1O=\\angle OAP_2=90^\\circ$，共用 $\\angle AOP_1$，所以 $\\triangle P_1AO\\sim\\triangle AP_2O$，得 $\\dfrac{OP_1}{OA}=\\dfrac{OA}{OP_2}$，即 $OP_2=\\dfrac{OA^2}{OP_1}=\\dfrac{13}{3}$，且在负半轴，正是 $\\left(-\\dfrac{13}{3},0\\right)$，正确。",
    "pitfalls": [
      "第（3）问看到“坐标轴”只算了 $x$ 轴上的两个点，漏掉 $y$ 轴上的 $(0,2)$ 和 $\\left(0,\\dfrac{13}{2}\\right)$。",
      "第（3）问把 $P_2$ 的横坐标符号漏写负号，错写成 $\\left(\\dfrac{13}{3},0\\right)$。从图上看，过 $A(-3,2)$ 垂直于 $OA$ 的直线交在 $x$ 轴负半轴和 $y$ 轴正半轴。"
    ],
    "summary": "反比例与一次函数综合：求面积用坐标轴截距分割；坐标轴上找直角三角形，先分 $x$ 轴和 $y$ 轴，再按直角顶点分类并用勾股定理列方程。"
  },
  "25": {
    "answer": "（1）$y=-x^2+4x-3$；（2）$E\\left(\\dfrac{3}{2},\\dfrac{3}{4}\\right)$；（3）存在，点 $N$ 的坐标为 $(0,0)$ 或 $\\left(\\dfrac{7}{3},0\\right)$",
    "knowledge": [
      {
        "name": "铅垂法求抛物线上三角形的最大面积",
        "content": "动点 $E$ 在抛物线上、底边 $BC$ 斜放时，过 $E$ 作垂直于 $x$ 轴的线段交直线 $BC$ 于 $F$，则 $S_{\\triangle CBE}=\\dfrac{1}{2}\\times EF\\times(\\text{水平宽 }x_B-x_C)$。把 $EF$ 表示成横坐标 $m$ 的二次函数，配方即可求最值。"
      },
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "两个三角形有一对角相等，且夹这对角的两组边成比例，这两个三角形相似。当没有用“$\\sim$”固定对应顺序、只说“与 $\\triangle ABC$ 相似”时，夹等角的两边有两种对应方式，必须分类讨论。"
      }
    ],
    "keys": [
      {
        "q": "经过 $B$，$C$ 两点的抛物线 $y=-x^2+bx+c$",
        "m": "把 $B(3,0)$ 和 $C(0,-3)$ 代入就能求出 $b$ 和 $c$。",
        "at": [
          [
            1,
            "$\\because$ 抛物线 $y=-x^2+bx+c$ 经过 $B(3,0)$，$C(0,-3)$"
          ]
        ]
      },
      {
        "q": "当 $0<x<3$ 时，在抛物线上存在点 $E$",
        "m": "限定了点 $E$ 的横坐标 $m$ 满足 $0<m<3$，此时抛物线在直线 $BC$ 上方，铅垂线段 $EF=y_E-y_F$。",
        "at": [
          [
            2,
            "设点 $E$ 的横坐标为 $m$（$0<m<3$）"
          ]
        ]
      },
      {
        "q": "直线 $y=x-3$ 与 $x$ 轴，$y$ 轴分别交于点 $B(3, 0)$，$C(0, -3)$",
        "m": "第（2）问用来表示点 $F$ 的纵坐标 $m-3$；第（3）问由 $OB=OC=3$ 推出 $\\angle ABC=45^\\circ$。",
        "at": [
          [
            2,
            "交直线 $BC$ 于点 $F(m,m-3)$"
          ],
          [
            3,
            "$\\because OB=OC=3$，$\\angle BOC=90^\\circ$"
          ]
        ]
      },
      {
        "q": "点 $N$ 在 $x$ 轴上，是否存在以 $B$，$P$，$N$ 为顶点的三角形与 $\\triangle ABC$ 相似",
        "m": "点 $N$ 可能在点 $B$ 左侧或右侧，且顶点对应顺序未定，要结合角度排除右侧，再对左侧分两种对应讨论。",
        "at": [
          [
            4,
            "设点 $N$ 的坐标为 $(n,0)$（$n\\ne3$）"
          ],
          [
            5,
            "分两种对应关系讨论"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求该抛物线的解析式",
        "m": "求出 $b$、$c$ 后写出完整解析式。"
      },
      {
        "goal": true,
        "q": "求点 $E$ 的坐标",
        "m": "算出面积最大时的 $m$，再代入抛物线求纵坐标。"
      },
      {
        "goal": true,
        "q": "求出点 $N$ 的坐标",
        "m": "算出两种相似对应的 $BN$ 长，再由 $B(3,0)$ 向左减得到 $N$ 的坐标。"
      }
    ],
    "idea": "第（1）问代入 $B$、$C$ 求解析式；第（2）问过点 $E$ 作竖直线段 $EF$ 交 $BC$ 于 $F$，用铅垂法把面积写成关于 $m$ 的二次函数再配方；第（3）问先求 $A$、$P$ 坐标并发现 $\\angle ABC=\\angle PBH=45^\\circ$，先排除点 $N$ 在 $B$ 右侧的可能，再对左侧按夹 $45^\\circ$ 角的两边分两种比例求解。",
    "steps": [
      {
        "title": "（1）待定系数法求抛物线解析式",
        "work": [
          "$\\because$ 抛物线 $y=-x^2+bx+c$ 经过 $B(3,0)$，$C(0,-3)$",
          "把 $C(0,-3)$ 代入，得 $c=-3$",
          "把 $B(3,0)$ 和 $c=-3$ 代入，得 $-3^2+3b-3=0$",
          "$-9+3b-3=0$",
          "$3b=12$（移项、合并）",
          "$b=4$（两边都除以 $3$）",
          "$\\therefore$ 该抛物线的解析式为 $y=-x^2+4x-3$"
        ],
        "why": "先代入横坐标为 $0$ 的点 $C(0,-3)$，直接得出 $c=-3$，再代点 $B$ 一步算出 $b$。"
      },
      {
        "title": "（2）用铅垂法表示 $\\triangle CBE$ 的面积并求最值",
        "work": [
          "设点 $E$ 的横坐标为 $m$（$0<m<3$），则点 $E$ 的坐标为 $(m,-m^2+4m-3)$",
          "过点 $E$ 作垂直于 $x$ 轴的直线，交直线 $BC$ 于点 $F(m,m-3)$（第一幅图中红色虚线）",
          "在 $0<m<3$ 范围内，抛物线在直线 $BC$ 上方，用上面点的纵坐标减下面点的纵坐标：",
          "$EF=(-m^2+4m-3)-(m-3)=-m^2+3m$",
          "线段 $EF$ 把 $\\triangle CBE$（第一幅图中绿色区域）分成左右两个小三角形 $\\triangle CEF$ 和 $\\triangle BEF$，两个小三角形以 $EF$ 为公共底，高的和正好等于点 $C$ 到点 $B$ 的水平距离 $OB=3$",
          "$\\therefore S_{\\triangle CBE}=\\dfrac{1}{2}\\times EF\\times OB=\\dfrac{1}{2}\\times(-m^2+3m)\\times3=-\\dfrac{3}{2}m^2+\\dfrac{9}{2}m$",
          "配方得 $S_{\\triangle CBE}=-\\dfrac{3}{2}\\left(m^2-3m+\\dfrac{9}{4}\\right)+\\dfrac{27}{8}=-\\dfrac{3}{2}\\left(m-\\dfrac{3}{2}\\right)^2+\\dfrac{27}{8}$（括号内加 $\\dfrac{9}{4}$ 相当于整体减 $\\dfrac{27}{8}$，所以在括号外加 $\\dfrac{27}{8}$）",
          "$\\because -\\dfrac{3}{2}<0$，且 $0<\\dfrac{3}{2}<3$",
          "$\\therefore$ 当 $m=\\dfrac{3}{2}$ 时，$S_{\\triangle CBE}$ 有最大值 $\\dfrac{27}{8}$",
          "把 $m=\\dfrac{3}{2}$ 代入 $y=-x^2+4x-3$，得 $y=-\\left(\\dfrac{3}{2}\\right)^2+4\\times\\dfrac{3}{2}-3=-\\dfrac{9}{4}+6-3=\\dfrac{3}{4}$",
          "$\\therefore$ 点 $E$ 的坐标为 $\\left(\\dfrac{3}{2},\\dfrac{3}{4}\\right)$"
        ],
        "why": "$\\triangle CBE$ 的底边 $BC$ 是斜的，直接求高很麻烦；竖着切一刀 $EF$，水平宽度 $OB=3$ 是定值，面积就变成关于 $m$ 的二次函数。"
      },
      {
        "title": "（3）求出 $A$、$P$ 坐标以及相关边长和 $45^\\circ$ 角",
        "work": [
          "令 $-x^2+4x-3=0$，两边乘 $-1$ 得 $x^2-4x+3=0$",
          "$(x-1)(x-3)=0$（因式分解），解得 $x_1=1$，$x_2=3$",
          "$\\therefore A(1,0)$，$AB=3-1=2$",
          "把 $y=-x^2+4x-3$ 配方，得 $y=-(x^2-4x)-3=-(x-2)^2+4-3=-(x-2)^2+1$，$\\therefore$ 顶点 $P(2,1)$",
          "过点 $P$ 作 $PH\\perp x$ 轴于点 $H(2,0)$（第二幅图中绿色虚线），则 $PH=1$，$HB=3-2=1$",
          "$\\because\\angle PHB=90^\\circ$，$PH=HB=1$",
          "$\\therefore\\triangle PHB$ 是等腰直角三角形，$\\angle PBH=45^\\circ$（第二幅图中绿色弧），$PB=\\sqrt{1^2+1^2}=\\sqrt{2}$（勾股定理）",
          "$\\because OB=OC=3$，$\\angle BOC=90^\\circ$",
          "$\\therefore\\triangle OBC$ 是等腰直角三角形，$\\angle ABC=45^\\circ$（第二幅图中绿色弧），$BC=\\sqrt{3^2+3^2}=3\\sqrt{2}$（勾股定理）"
        ],
        "why": "判断三角形相似，先算出固定三角形 $ABC$ 和定线段 $PB$ 的边长与特殊角，发现两边都藏着 $45^\\circ$ 角，破题口就出现了。"
      },
      {
        "title": "（3）确定点 $N$ 只能在点 $B$ 的左侧",
        "work": [
          "设点 $N$ 的坐标为 $(n,0)$（$n\\ne3$）",
          "在 $\\triangle ABC$（第二幅图中橙色区域）中，$\\angle ABC=45^\\circ$",
          "$\\therefore\\angle BAC+\\angle ACB=180^\\circ-45^\\circ=135^\\circ$（三角形内角和是 $180^\\circ$）",
          "$\\therefore\\triangle ABC$ 的三个内角都严格小于 $135^\\circ$",
          "若点 $N$ 在点 $B$ 的右侧（$n>3$），则 $\\angle PBN=180^\\circ-\\angle PBH=180^\\circ-45^\\circ=135^\\circ$，比 $\\triangle ABC$ 的每一个角都大，此时 $\\triangle BPN$ 不可能与 $\\triangle ABC$ 相似",
          "$\\therefore$ 点 $N$ 只能在点 $B$ 的左侧（$n<3$），此时 $BN=3-n$，且 $\\angle PBN=\\angle PBH=45^\\circ=\\angle ABC$"
        ],
        "why": "先用角度大小严格排除点 $N$ 在 $B$ 右侧的情况，避免盲目代入算错。"
      },
      {
        "title": "（3）分两种对应关系求出点 $N$ 的坐标",
        "work": [
          "在 $\\mathrm{Rt}\\triangle AOC$ 中，$OA=1$，$OC=3$，由勾股定理得 $AC=\\sqrt{1^2+3^2}=\\sqrt{10}$。因为 $\\triangle ABC$ 的三边 $AB=2$、$AC=\\sqrt{10}$、$BC=3\\sqrt{2}$ 互不相等，所以三个内角也互不相等（若有两个角相等，则对边相等），故 $\\triangle ABC$ 中只有 $\\angle ABC=45^\\circ$，因此 $\\angle PBN$ 必须与 $\\angle ABC$ 对应",
          "分两种对应关系讨论（两边成比例且夹角相等）：",
          "① 当 $\\triangle BPN\\sim\\triangle BAC$ 时（第二幅图中红色虚线及红色区域），$\\dfrac{BP}{BA}=\\dfrac{BN}{BC}$",
          "代入 $BP=\\sqrt{2}$，$BA=2$，$BC=3\\sqrt{2}$，得 $\\dfrac{\\sqrt{2}}{2}=\\dfrac{BN}{3\\sqrt{2}}$",
          "$2BN=\\sqrt{2}\\times3\\sqrt{2}=6$（交叉相乘）",
          "$BN=3$（两边都除以 $2$）",
          "点 $N$ 在 $B(3,0)$ 左侧，$n=3-3=0$，得 $N_1(0,0)$",
          "② 当 $\\triangle BPN\\sim\\triangle BCA$ 时（第二幅图中蓝色虚线及蓝色区域），$\\dfrac{BP}{BC}=\\dfrac{BN}{BA}$",
          "代入 $BP=\\sqrt{2}$，$BC=3\\sqrt{2}$，$BA=2$，得 $\\dfrac{\\sqrt{2}}{3\\sqrt{2}}=\\dfrac{BN}{2}$",
          "$\\dfrac{1}{3}=\\dfrac{BN}{2}$（左边约分）",
          "$BN=\\dfrac{2}{3}$（两边都乘 $2$）",
          "点 $N$ 在 $B(3,0)$ 左侧，$n=3-\\dfrac{2}{3}=\\dfrac{7}{3}$，得 $N_2\\left(\\dfrac{7}{3},0\\right)$",
          "综上，存在点 $N$，坐标为 $(0,0)$ 或 $\\left(\\dfrac{7}{3},0\\right)$"
        ],
        "why": "题目只说“以 $B$，$P$，$N$ 为顶点的三角形与 $\\triangle ABC$ 相似”，没有固定 $P$ 对应 $A$ 还是对应 $C$，所以夹 $45^\\circ$ 角的两边有两种配对方式。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "坐标为 $(0,0)$ 或 $\\left(\\dfrac{7}{3},0\\right)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 416\"><polygon points=\"84.5,344.5 279.5,149.5 182,100.75\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"26\" y1=\"149.5\" x2=\"364\" y2=\"149.5\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"84.5\" y1=\"390\" x2=\"84.5\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M364,149.5 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M84.5,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"68.25,413.56 70.04,405.57 71.83,397.67 73.61,389.87 75.4,382.17 77.19,374.57 78.97,367.07 80.76,359.66 82.55,352.36 84.34,345.15 86.13,338.04 87.91,331.03 89.7,324.12 91.49,317.3 93.28,310.58 95.06,303.97 96.85,297.45 98.64,291.02 100.42,284.7 102.21,278.48 104,272.35 105.79,266.32 107.58,260.39 109.36,254.56 111.15,248.83 112.94,243.19 114.73,237.65 116.51,232.22 118.3,226.88 120.09,221.63 121.88,216.49 123.66,211.45 125.45,206.5 127.24,201.65 129.03,196.9 130.81,192.25 132.6,187.69 134.39,183.24 136.18,178.88 137.96,174.62 139.75,170.46 141.54,166.4 143.33,162.44 145.11,158.57 146.9,154.8 148.69,151.14 150.48,147.56 152.26,144.09 154.05,140.72 155.84,137.44 157.63,134.27 159.41,131.19 161.2,128.21 162.99,125.32 164.78,122.54 166.56,119.85 168.35,117.27 170.14,114.78 171.93,112.39 173.71,110.09 175.5,107.9 177.29,105.8 179.07,103.81 180.86,101.91 182.65,100.11 184.44,98.4 186.23,96.8 188.01,95.29 189.8,93.89 191.59,92.58 193.38,91.37 195.16,90.25 196.95,89.24 198.74,88.32 200.53,87.5 202.31,86.79 204.1,86.16 205.89,85.64 207.68,85.22 209.46,84.89 211.25,84.66 213.04,84.53 214.82,84.5 216.61,84.57 218.4,84.73 220.19,85 221.97,85.36 223.76,85.82 225.55,86.38 227.34,87.04 229.13,87.79 230.91,88.64 232.7,89.6 234.49,90.65 236.28,91.79 238.06,93.04 239.85,94.39 241.64,95.83 243.43,97.37 245.21,99.01 247,100.75 248.79,102.59 250.58,104.52 252.36,106.55 254.15,108.69 255.94,110.92 257.73,113.24 259.51,115.67 261.3,118.2 263.09,120.82 264.88,123.54 266.66,126.36 268.45,129.28 270.24,132.29 272.02,135.41 273.81,138.62 275.6,141.93 277.39,145.34 279.18,148.85 280.96,152.46 282.75,156.16 284.54,159.97 286.33,163.87 288.11,167.87 289.9,171.96 291.69,176.16 293.48,180.45 295.26,184.85 297.05,189.34 298.84,193.93 300.63,198.62 302.41,203.4 304.2,208.29 305.99,213.27 307.77,218.35 309.56,223.53 311.35,228.81 313.14,234.18 314.93,239.66 316.71,245.23 318.5,250.9 320.29,256.67 322.08,262.54 323.86,268.5 325.65,274.57 327.44,280.73 329.23,286.99 331.01,293.35 332.8,299.81 334.59,306.36 336.38,313.02 338.16,319.77 339.95,326.62 341.74,333.57 343.53,340.61 345.31,347.76 347.1,355 348.89,362.35 350.68,369.79 352.46,377.33 354.25,384.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.5\" y1=\"370.5\" x2=\"331.5\" y2=\"97.5\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.5\" y1=\"344.5\" x2=\"182\" y2=\"100.75\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.5\" y1=\"149.5\" x2=\"182\" y2=\"100.75\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182\" y1=\"100.75\" x2=\"182\" y2=\"247\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"360\" y=\"167.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"92.5\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"70.5\" y=\"165.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"182,141.5 190,141.5 190,149.5\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"149.5\" cy=\"149.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"133.5\" y=\"143.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"279.5\" cy=\"149.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"284.5\" y=\"165.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"84.5\" cy=\"344.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"64.5\" y=\"348.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"214.5\" cy=\"84.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.5\" y=\"78.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"182\" cy=\"100.75\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"168\" y=\"93.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"182\" cy=\"247\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"189\" y=\"258\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text></svg>",
        "caption": "第（2）问：作竖直线段 $EF$ 交 $BC$ 于 $F$，用铅垂法求 $\\triangle CBE$ 最大面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $E$ 作垂直于 $x$ 轴的线段 $EF$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle CBE$，水平宽为 $OB=3$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 423.14\"><polygon points=\"151.92,151.92 284.47,151.92 85.65,350.75\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"284.47,151.92 218.2,85.65 85.65,151.92\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"284.47,151.92 218.2,85.65 240.29,151.92\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"26\" y1=\"151.92\" x2=\"364\" y2=\"151.92\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"85.65\" y1=\"397.14\" x2=\"85.65\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M364,151.92 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M85.65,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"69.08,421.16 70.9,413.01 72.72,404.96 74.55,397.01 76.37,389.16 78.19,381.41 80.01,373.76 81.84,366.21 83.66,358.76 85.48,351.41 87.3,344.16 89.13,337.01 90.95,329.96 92.77,323.01 94.59,316.16 96.42,309.42 98.24,302.77 100.06,296.22 101.88,289.77 103.71,283.43 105.53,277.18 107.35,271.03 109.17,264.99 111,259.04 112.82,253.2 114.64,247.45 116.46,241.8 118.29,236.26 120.11,230.81 121.93,225.47 123.75,220.23 125.58,215.08 127.4,210.04 129.22,205.09 131.05,200.25 132.87,195.51 134.69,190.86 136.51,186.32 138.34,181.88 140.16,177.54 141.98,173.3 143.8,169.15 145.63,165.11 147.45,161.17 149.27,157.33 151.09,153.59 152.92,149.95 154.74,146.41 156.56,142.97 158.38,139.63 160.21,136.39 162.03,133.25 163.85,130.21 165.67,127.27 167.5,124.43 169.32,121.69 171.14,119.06 172.96,116.52 174.79,114.08 176.61,111.74 178.43,109.51 180.25,107.37 182.08,105.33 183.9,103.4 185.72,101.56 187.54,99.82 189.37,98.19 191.19,96.65 193.01,95.22 194.83,93.88 196.66,92.65 198.48,91.51 200.3,90.48 202.12,89.54 203.95,88.71 205.77,87.98 207.59,87.34 209.41,86.81 211.24,86.38 213.06,86.05 214.88,85.81 216.7,85.68 218.53,85.65 220.35,85.72 222.17,85.89 224,86.15 225.82,86.52 227.64,86.99 229.46,87.56 231.29,88.23 233.11,89 234.93,89.87 236.75,90.84 238.58,91.91 240.4,93.08 242.22,94.36 244.04,95.73 245.87,97.2 247.69,98.77 249.51,100.44 251.33,102.22 253.16,104.09 254.98,106.06 256.8,108.13 258.62,110.31 260.45,112.58 262.27,114.96 264.09,117.43 265.91,120 267.74,122.68 269.56,125.45 271.38,128.33 273.2,131.3 275.03,134.38 276.85,137.55 278.67,140.83 280.49,144.21 282.32,147.68 284.14,151.26 285.96,154.94 287.78,158.71 289.61,162.59 291.43,166.57 293.25,170.65 295.07,174.83 296.9,179.1 298.72,183.48 300.54,187.96 302.36,192.54 304.19,197.22 306.01,202 307.83,206.88 309.65,211.86 311.48,216.94 313.3,222.12 315.12,227.4 316.95,232.78 318.77,238.26 320.59,243.85 322.41,249.53 324.24,255.31 326.06,261.19 327.88,267.17 329.7,273.26 331.53,279.44 333.35,285.72 335.17,292.11 336.99,298.59 338.82,305.17 340.64,311.86 342.46,318.64 344.28,325.53 346.11,332.51 347.93,339.6 349.75,346.78 351.57,354.07 353.4,361.46 355.22,368.94 357.04,376.53 358.86,384.21 360.69,392\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"151.92,151.92 284.47,151.92 85.65,350.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"218.2\" y1=\"85.65\" x2=\"284.47\" y2=\"151.92\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"218.2\" y1=\"85.65\" x2=\"218.2\" y2=\"151.92\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"218.2\" y1=\"85.65\" x2=\"85.65\" y2=\"151.92\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"218.2\" y1=\"85.65\" x2=\"240.29\" y2=\"151.92\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"360\" y=\"169.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"93.65\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"71.65\" y=\"167.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"218.2,143.92 226.2,143.92 226.2,151.92\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M262.47,151.92 A22,22 0 0,1 268.91,136.37\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M268.91,167.48 A22,22 0 0,1 262.47,151.92\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"151.92\" cy=\"151.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.92\" y=\"145.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"284.47\" cy=\"151.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"290.47\" y=\"166.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"85.65\" cy=\"350.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"65.65\" y=\"354.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"218.2\" cy=\"85.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.2\" y=\"78.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"218.2\" cy=\"151.92\" r=\"2.8\" fill=\"#16a34a\"/><text x=\"206.2\" y=\"167.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><circle cx=\"85.65\" cy=\"151.92\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"60.65\" y=\"145.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"240.29\" cy=\"151.92\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"237.29\" y=\"167.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（3）问：$\\angle PBN=\\angle ABC=45^\\circ$，点 $N$ 在点 $B$ 左侧的两个位置 $N_1$、$N_2$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "原三角形 $\\triangle ABC$，$\\angle ABC=45^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "垂线 $PH$ 及相等的 $45^\\circ$ 角 $\\angle PBH=\\angle ABC$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "第一种相似 $\\triangle BPN_1\\sim\\triangle BAC$，$N_1(0,0)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "第二种相似 $\\triangle BPN_2\\sim\\triangle BCA$，$N_2\\left(\\dfrac{7}{3},0\\right)$"
          }
        ]
      }
    ],
    "check": "检验 $N_1(0,0)$ 与 $N_2\\left(\\dfrac{7}{3},0\\right)$ 的三边比：$\\triangle ABC$ 三边从小到大是 $2$、$\\sqrt{10}$、$3\\sqrt{2}$。$N_1(0,0)$ 时 $\\triangle BPN_1$ 三边为 $BP=\\sqrt{2}$、$PN_1=\\sqrt{5}$、$BN_1=3$，每条边都是 $\\triangle ABC$ 对应边的 $\\dfrac{\\sqrt{2}}{2}$ 倍；$N_2\\left(\\dfrac{7}{3},0\\right)$ 时三边为 $BN_2=\\dfrac{2}{3}$、$PN_2=\\dfrac{\\sqrt{10}}{3}$、$BP=\\sqrt{2}$，每条边都是 $\\triangle ABC$ 对应边的 $\\dfrac{1}{3}$ 倍，全部正确。",
    "pitfalls": [
      "第（3）问只写了一种对应关系，漏掉另一种，只求出 $(0,0)$ 或只求出 $\\left(\\dfrac{7}{3},0\\right)$。",
      "第（3）问求出 $BN=\\dfrac{2}{3}$ 后直接把 $\\dfrac{2}{3}$ 当成点 $N$ 的横坐标。点 $N$ 在 $B(3,0)$ 的左边，横坐标是 $3-\\dfrac{2}{3}=\\dfrac{7}{3}$。"
    ],
    "summary": "抛物线综合题：斜边三角形最值用铅垂高乘水平宽；未定顺序的三角形相似先找相等角，再按夹等角的两边分两种比例讨论。"
  },
  "26": {
    "answer": "（1）$2$，$60^\\circ$；（2）（1）中结论仍然成立；（3）① $3\\sqrt{3}$；② $\\sqrt{15}+\\sqrt{3}$ 或 $\\sqrt{15}-\\sqrt{3}$",
    "knowledge": [
      {
        "name": "含 $30^\\circ$ 角的直角三角形三边关系",
        "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，另一条直角边是斜边一半的 $\\sqrt{3}$ 倍，三边之比为 $1:\\sqrt{3}:2$。本题 $\\triangle ABC$ 和 $\\triangle A_1B_1C$ 都是这种三角形。"
      },
      {
        "name": "旋转手拉手相似模型",
        "content": "两个相似三角形共用一个顶点并绕这个公共顶点旋转，连接两组对应顶点得到的两个新三角形也相似（两边成比例且夹角相等），且对应连线的比等于原三角形的边比，所夹锐角等于旋转中心的顶角。"
      },
      {
        "name": "圆外一点到圆上点的最远距离与切线垂直",
        "content": "定长线段绕定点旋转时，动点轨迹是以定点为圆心的圆；点到直线的最大距离等于圆心到直线的距离加半径。当动点满足直角条件共线时，在圆的两侧往往各有一个解。"
      }
    ],
    "keys": [
      {
        "q": "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle BAC=90^\\circ$，$\\angle ACB=60^\\circ$，$AC=2$",
        "m": "立刻算出 $\\angle B=30^\\circ$，斜边 $BC=4$，另一直角边 $AB=2\\sqrt{3}$，且 $\\dfrac{BC}{AC}=2$。",
        "at": [
          [
            1,
            "$\\because\\angle BAC=90^\\circ$，$\\angle ACB=60^\\circ$，$AC=2$"
          ]
        ]
      },
      {
        "q": "点 $A_1$，$B_1$ 为边 $AC$，$BC$ 的中点",
        "m": "初始时 $CA_1=AA_1=1$，$CB_1=BB_1=2$，$A_1B_1=\\sqrt{3}$，$\\angle CA_1B_1=90^\\circ$，且旋转中 $CA_1$、$CB_1$、$A_1B_1$ 长度和 $\\angle CA_1B_1=90^\\circ$ 都不变。",
        "at": [
          [
            1,
            "$\\because$ 点 $A_1$，$B_1$ 分别是 $AC$，$BC$ 的中点"
          ],
          [
            4,
            "旋转过程中 $CA_1=1$ 不变"
          ],
          [
            5,
            "旋转不改变 $\\triangle A_1B_1C$ 的形状和大小，$\\angle CA_1B_1=90^\\circ$，$CA_1=1$，$A_1B_1=\\sqrt{3}$"
          ]
        ]
      },
      {
        "q": "将 $\\triangle A_1B_1C$ 绕点 $C$ 逆时针旋转 $\\alpha$（$0^\\circ\\le\\alpha\\le 360^\\circ$）",
        "m": "第（2）问得 $\\angle ACA_1=\\angle BCB_1=\\alpha$；第（3）问说明 $\\triangle A_1B_1C$ 可以转整整一圈，所有符合条件的位置都要找出来。",
        "at": [
          [
            2,
            "由旋转的性质得 $\\angle ACA_1=\\angle BCB_1=\\alpha$"
          ],
          [
            4,
            "点 $A_1$ 在以点 $C$ 为圆心、半径 $CA_1=1$ 的圆上运动"
          ]
        ]
      },
      {
        "q": "$A_1$，$B_1$，$B$ 三点共线",
        "m": "因为 $\\angle CA_1B_1=90^\\circ$，三点共线意味着 $\\angle CA_1B=90^\\circ$，且没说三点排列顺序，点 $B_1$ 可能在线段 $BA_1$ 上，也可能在 $BA_1$ 延长线上。",
        "at": [
          [
            5,
            "当 $A_1$，$B_1$，$B$ 三点共线时，点 $B$ 在直线 $A_1B_1$ 上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{BB_1}{AA_1}=$",
        "m": "第（1）（2）问都要证明这个比值等于 $2$。"
      },
      {
        "goal": true,
        "q": "直接写出 $S_{\\triangle ABA_1}$ 的最大值",
        "m": "底边 $AB$ 固定，只要求点 $A_1$ 到直线 $AB$ 的最大距离。"
      },
      {
        "goal": true,
        "q": "直接写出线段 $BB_1$ 的长",
        "m": "先用勾股定理求 $BA_1$，再分两种共线顺序加或减 $A_1B_1$。"
      }
    ],
    "idea": "第（1）问直接由中点求边长和夹角；第（2）问证 $\\triangle CBB_1\\sim\\triangle CAA_1$（手拉手相似），得边比和等角，再延长 $AA_1$、$BB_1$ 交于点 $D$，由三角形内角和算出夹角 $60^\\circ$；第（3）问①利用点 $A_1$ 的圆轨迹求到直线 $AB$ 的最大距离，②利用 $\\angle CA_1B=90^\\circ$ 算 $BA_1=\\sqrt{15}$，再分点 $B_1$ 在 $BA_1$ 上或延长线上两种情况。",
    "steps": [
      {
        "title": "（1）求初始位置下的边长比和夹角",
        "work": [
          "$\\because\\angle BAC=90^\\circ$，$\\angle ACB=60^\\circ$，$AC=2$",
          "$\\therefore\\angle B=90^\\circ-60^\\circ=30^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore BC=2AC=4$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$AB=\\sqrt{BC^2-AC^2}=\\sqrt{4^2-2^2}=2\\sqrt{3}$（勾股定理）",
          "$\\because$ 点 $A_1$，$B_1$ 分别是 $AC$，$BC$ 的中点",
          "$\\therefore AA_1=CA_1=\\dfrac{1}{2}AC=1$，$BB_1=CB_1=\\dfrac{1}{2}BC=2$",
          "$\\therefore\\dfrac{BB_1}{AA_1}=\\dfrac{2}{1}=2$",
          "此时 $BB_1$ 在直线 $BC$ 上，$AA_1$ 在直线 $AC$ 上，两条直线交于点 $C$，所成较小夹角为 $\\angle ACB=60^\\circ$"
        ],
        "why": "先算出 $\\triangle ABC$ 的所有边角和两个中点线段长，这些数值在后面两问都会反复用到。"
      },
      {
        "title": "（2）证 $\\triangle CBB_1\\sim\\triangle CAA_1$，得边比仍为 $2$",
        "work": [
          "结论仍然成立",
          "由旋转的性质得 $\\angle ACA_1=\\angle BCB_1=\\alpha$，且 $CA_1=1$，$CB_1=2$",
          "$\\because\\dfrac{CB}{CA}=\\dfrac{4}{2}=2$，$\\dfrac{CB_1}{CA_1}=\\dfrac{2}{1}=2$",
          "$\\therefore\\dfrac{CB}{CA}=\\dfrac{CB_1}{CA_1}=2$",
          "在 $\\triangle CBB_1$（第一幅图中橙色区域）和 $\\triangle CAA_1$（第一幅图中蓝色区域）中",
          "$\\dfrac{CB}{CA}=\\dfrac{CB_1}{CA_1}$，且 $\\angle BCB_1=\\angle ACA_1$",
          "$\\therefore\\triangle CBB_1\\sim\\triangle CAA_1$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{BB_1}{AA_1}=\\dfrac{CB}{CA}=2$，$\\angle CBB_1=\\angle CAA_1$（相似三角形的对应边成比例，对应角相等）"
        ],
        "why": "旋转不改变 $CB_1:CA_1$ 的比值，而且两条边转过同样的角度 $\\alpha$，正好凑出两边成比例且夹角相等。"
      },
      {
        "title": "（2）延长 $AA_1$ 与 $BB_1$ 相交，证明夹角仍为 $60^\\circ$",
        "work": [
          "分别延长 $AA_1$ 和 $BB_1$ 相交于点 $D$（第一幅图中红色虚线）",
          "在 $\\triangle ABD$ 中，$\\angle ABD=\\angle ABC+\\angle CBB_1$，$\\angle BAD=\\angle BAC-\\angle CAA_1$",
          "$\\because\\angle CBB_1=\\angle CAA_1$（第 2 步已证，第一幅图中绿色弧）",
          "$\\therefore\\angle ABD+\\angle BAD=(\\angle ABC+\\angle CBB_1)+(\\angle BAC-\\angle CAA_1)=\\angle ABC+\\angle BAC$",
          "代入 $\\angle ABC=30^\\circ$，$\\angle BAC=90^\\circ$，得 $\\angle ABD+\\angle BAD=30^\\circ+90^\\circ=120^\\circ$",
          "$\\therefore\\angle ADB=180^\\circ-120^\\circ=60^\\circ$（三角形内角和是 $180^\\circ$，第一幅图中红色弧）",
          "$\\therefore BB_1$ 与 $AA_1$ 所在直线相交所成的较小夹角仍为 $60^\\circ$（$60^\\circ<90^\\circ$，即为较小夹角）"
        ],
        "why": "把 $\\angle CBB_1$ 和 $\\angle CAA_1$ 放进大三角形 $ABD$ 的内角和里，一加一减正好互相抵消，直接算出交角 $\\angle ADB=60^\\circ$。"
      },
      {
        "title": "（3）① 求 $S_{\\triangle ABA_1}$ 的最大值",
        "work": [
          "在 $\\triangle ABA_1$ 中，底边 $AB=2\\sqrt{3}$ 是固定不变的，所以当点 $A_1$ 到直线 $AB$ 的距离最大时，$S_{\\triangle ABA_1}$ 最大",
          "旋转过程中 $CA_1=1$ 不变，点 $A_1$ 在以点 $C$ 为圆心、半径 $CA_1=1$ 的圆上运动（第二幅图中蓝色虚线圆）",
          "$\\because\\angle BAC=90^\\circ$，$\\therefore CA\\perp AB$，圆心 $C$ 到直线 $AB$ 的距离为 $CA=2$",
          "当点 $A_1$ 运动到线段 $AC$ 的延长线上（即旋转 $\\alpha=180^\\circ$，第二幅图中红色虚线延长处）时，点 $A_1$ 到直线 $AB$ 的距离最大",
          "最大距离 $h_{\\text{最大}}=CA+CA_1=2+1=3$",
          "$\\therefore S_{\\triangle ABA_1}$ 的最大值为 $\\dfrac{1}{2}\\times AB\\times h_{\\text{最大}}=\\dfrac{1}{2}\\times2\\sqrt{3}\\times3=3\\sqrt{3}$"
        ],
        "why": "定底边求三角形面积最大值，只要盯住动点 $A_1$ 的轨迹圆，过圆心作底边垂线并延长交圆，就找到最高点。"
      },
      {
        "title": "（3）② 分两种位置求三点共线时的 $BB_1$",
        "work": [
          "在初始图 1 中，$A_1$、$B_1$ 分别是 $AC$、$BC$ 的中点，所以 $A_1B_1\\parallel AB$ 且 $A_1B_1=\\dfrac{1}{2}AB=\\sqrt{3}$（三角形的中位线平行于第三边，并且等于第三边的一半），$\\angle CA_1B_1=\\angle CAB=90^\\circ$（两直线平行，同位角相等）",
          "旋转不改变 $\\triangle A_1B_1C$ 的形状和大小，$\\angle CA_1B_1=90^\\circ$，$CA_1=1$，$A_1B_1=\\sqrt{3}$",
          "当 $A_1$，$B_1$，$B$ 三点共线时，点 $B$ 在直线 $A_1B_1$ 上，$\\therefore\\angle CA_1B=90^\\circ$",
          "在 $\\mathrm{Rt}\\triangle CA_1B$ 中，$BC=4$，$CA_1=1$",
          "$\\therefore BA_1=\\sqrt{BC^2-CA_1^2}=\\sqrt{4^2-1^2}=\\sqrt{15}$（勾股定理）",
          "因为 $\\triangle A_1B_1C$ 绕点 $C$ 旋转一周，过点 $B$ 与圆心为 $C$、半径为 $1$ 的圆相切的切线有两条，对应两种共线位置：",
          "① 当点 $A_1$ 在直线 $BC$ 上方时（第三幅图中红色位置 $\\triangle A_1B_1C$），点 $B_1$ 在线段 $BA_1$ 上，$BB_1=BA_1-A_1B_1=\\sqrt{15}-\\sqrt{3}$",
          "② 当点 $A_1$ 在直线 $BC$ 下方时（为方便区分，第三幅图中蓝色位置记为 $\\triangle A_2B_2C$），点 $A_2$ 在线段 $BB_2$ 上，$BB_2=BA_2+A_2B_2=\\sqrt{15}+\\sqrt{3}$",
          "综上，线段 $BB_1$ 的长为 $\\sqrt{15}+\\sqrt{3}$ 或 $\\sqrt{15}-\\sqrt{3}$"
        ],
        "why": "保持 $\\angle CA_1B_1=90^\\circ$ 旋转一整圈，直线 $A_1B_1$ 始终和半径为 $1$ 的圆相切；过圆外一点 $B$ 可以向这个圆画两条切线，所以一定有两个不同位置的解。"
      }
    ],
    "crux": 2,
    "end": [
      5,
      "线段 $BB_1$ 的长为 $\\sqrt{15}+\\sqrt{3}$ 或 $\\sqrt{15}-\\sqrt{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 376.23\"><polygon points=\"336.72,181.36 269.17,64.36 275.5,152.81\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"336.72,181.36 66.53,181.36 226.05,258.85\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"269.17,64.36 66.53,181.36 336.72,181.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"275.5,152.81 226.05,258.85 336.72,181.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269.17\" y1=\"64.36\" x2=\"275.5\" y2=\"152.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.53\" y1=\"181.36\" x2=\"226.05\" y2=\"258.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"275.5\" y1=\"152.81\" x2=\"285.14\" y2=\"287.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.05\" y1=\"258.85\" x2=\"285.14\" y2=\"287.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M280.17,83.42 A22,22 0 0,1 270.74,86.31\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M92.53,181.36 A26,26 0 0,1 89.92,192.72\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M268.95,279.68 A18,18 0 0,1 283.85,269.59\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><polyline points=\"261.38,68.86 265.88,76.66 273.67,72.16\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"269.17\" cy=\"64.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.17\" y=\"56.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"66.53\" cy=\"181.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.53\" y=\"186.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"336.72\" cy=\"181.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.72\" y=\"186.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"275.5\" cy=\"152.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"251.5\" y=\"154.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"226.05\" cy=\"258.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"212.05\" y=\"274.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"285.14\" cy=\"287.54\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"291.14\" y=\"299.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
        "caption": "第（2）问：手拉手相似 $\\triangle CBB_1\\sim\\triangle CAA_1$ 及延长线交点 $D$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle CBB_1$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle CAA_1$，与 $\\triangle CBB_1$ 相似"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "延长 $AA_1$ 与 $BB_1$ 相交于点 $D$，得 $\\angle ADB=60^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角：$\\angle CBB_1=\\angle CAA_1$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 275.02\"><polygon points=\"237.28,59.33 61.21,160.98 325.31,211.81\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"237.28,59.33 61.21,160.98 295.97,160.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"295.97\" cy=\"160.98\" r=\"58.69\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\"/><line x1=\"295.97\" y1=\"160.98\" x2=\"325.31\" y2=\"211.81\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.21\" y1=\"160.98\" x2=\"325.31\" y2=\"211.81\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"229.48,63.83 233.98,71.63 241.78,67.13\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"237.28\" cy=\"59.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"233.28\" y=\"51.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"61.21\" cy=\"160.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.21\" y=\"165.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"295.97\" cy=\"160.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"301.97\" y=\"155.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"325.31\" cy=\"211.81\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"332.31\" y=\"223.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>",
        "caption": "第（3）问①：点 $A_1$ 在 $\\odot C$ 上运动，在 $AC$ 延长线上时面积最大",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "点 $A_1$ 的运动轨迹：以 $C$ 为圆心、半径为 $1$ 的圆"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "面积最大的 $\\triangle ABA_1$，高 $AA_1=2+1=3$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 291.76\"><polygon points=\"282.48,154.24 268.55,100.26 175.04,124.4\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"282.48,154.24 268.55,208.23 362.05,232.37\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"226.73,57.67 59.45,154.24 282.48,154.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"282.48\" cy=\"154.24\" r=\"55.76\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\"/><line x1=\"59.45\" y1=\"154.24\" x2=\"268.55\" y2=\"100.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.48\" y1=\"154.24\" x2=\"268.55\" y2=\"100.26\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.48\" y1=\"154.24\" x2=\"175.04\" y2=\"124.4\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.45\" y1=\"154.24\" x2=\"362.05\" y2=\"232.37\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.48\" y1=\"154.24\" x2=\"268.55\" y2=\"208.23\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.48\" y1=\"154.24\" x2=\"362.05\" y2=\"232.37\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"270.55,108 262.8,110 260.8,102.26\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"270.55,200.48 278.29,202.48 276.29,210.23\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"226.73\" cy=\"57.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"220.73\" y=\"49.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"59.45\" cy=\"154.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.45\" y=\"159.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"282.48\" cy=\"154.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"290.48\" y=\"159.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"268.55\" cy=\"100.26\" r=\"3\" fill=\"#e11d48\"/><text x=\"275.55\" y=\"92.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"175.04\" cy=\"124.4\" r=\"3\" fill=\"#e11d48\"/><text x=\"163.04\" y=\"114.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"268.55\" cy=\"208.23\" r=\"3\" fill=\"#2563eb\"/><text x=\"254.55\" y=\"228.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"362.05\" cy=\"232.37\" r=\"3\" fill=\"#2563eb\"/><text x=\"368.05\" y=\"238.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（3）问②：$A_1$、$B_1$、$B$ 三点共线时的两种切线位置",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "位置①（$\\triangle A_1B_1C$）：点 $B_1$ 在线段 $BA_1$ 上，$BB_1=\\sqrt{15}-\\sqrt{3}$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "位置②（$\\triangle A_2B_2C$）：点 $A_2$ 在线段 $BB_2$ 上，$BB_2=\\sqrt{15}+\\sqrt{3}$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（3）问②只想到 $B_1$ 在线段 $BA_1$ 上而漏掉 $A_1$ 在线段 $BB_1$ 上的位置，少写一个答案。",
      "第（3）问①误以为点 $A_1$ 在初始位置或旋转 $90^\\circ$ 时最高，忘记 $CA$ 本身就垂直于 $AB$，延长 $AC$ 才最远。"
    ],
    "summary": "旋转压轴题：先用共用顶点的比例边和相等旋转角证手拉手相似；遇旋转最值或共线问题，画出动点的圆轨迹，切线位置往往左右各有一解。"
  }
} };
