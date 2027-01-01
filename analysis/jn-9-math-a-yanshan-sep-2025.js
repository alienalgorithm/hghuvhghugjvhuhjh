/* 2025 年 9 月济南燕山中学九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yanshan-sep-2025"] = {
  q: {
  "1": {
    "answer": "A",
    "knowledge": [
      {
        "name": "分式的拆项化简",
        "content": "分子是两个数的差且分母相同，可以拆成两个分式的差，即 $\\dfrac{a-b}{b}=\\dfrac{a}{b}-\\dfrac{b}{b}=\\dfrac{a}{b}-1$。已知 $\\dfrac{a}{b}$ 的值、求含有 $a$ 和 $b$ 的比值时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{b}=\\frac{7}{5}$",
        "m": "把 $\\dfrac{a}{b}$ 看作一个整体换成 $\\dfrac{7}{5}$，不需要求出 $a$ 和 $b$ 各自的值。",
        "at": [
          [
            1,
            "代入 $\\dfrac{a}{b}=\\dfrac{7}{5}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a-b}{b}$ 的值",
        "m": "把分子拆开，让式子里出现 $\\dfrac{a}{b}$。"
      }
    ],
    "idea": "把 $\\dfrac{a-b}{b}$ 拆成 $\\dfrac{a}{b}-\\dfrac{b}{b}$，再代入 $\\dfrac{a}{b}=\\dfrac{7}{5}$ 计算。",
    "steps": [
      {
        "title": "拆项并代入求值",
        "work": [
          "$\\dfrac{a-b}{b}=\\dfrac{a}{b}-\\dfrac{b}{b}$（同分母分式相减的逆用，把分子拆开）",
          "$=\\dfrac{a}{b}-1$（$b\\neq 0$，所以 $\\dfrac{b}{b}=1$）",
          "$=\\dfrac{7}{5}-1$（代入 $\\dfrac{a}{b}=\\dfrac{7}{5}$）",
          "$=\\dfrac{2}{5}$"
        ],
        "why": "已知的是 $\\dfrac{a}{b}$，把所求式子化成只含 $\\dfrac{a}{b}$ 的形式就能直接代入。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{2}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$\\dfrac{7}{5}-1=\\dfrac{2}{5}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把分子和分母写颠倒了，算成了 $\\dfrac{b}{a-b}=\\dfrac{5}{7-5}=\\dfrac{5}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把分母 $b$ 看成了 $a$，算成了 $\\dfrac{a-b}{a}=\\dfrac{7-5}{7}=\\dfrac{2}{7}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "算成了 $\\dfrac{a}{a-b}=\\dfrac{7}{7-5}=\\dfrac{7}{2}$，分子和分母都用错了。"
      }
    ],
    "check": "取满足 $\\dfrac{a}{b}=\\dfrac{7}{5}$ 的一组数 $a=7$，$b=5$，代入得 $\\dfrac{7-5}{5}=\\dfrac{2}{5}$，结果一致。",
    "pitfalls": [
      "把 $\\dfrac{b}{b}$ 错算成 $0$，会得到 $\\dfrac{7}{5}$；注意任何非零数除以自己都等于 $1$。"
    ],
    "summary": "已知两数之比求分式的值：要么拆项凑出已知比，要么设 $a=7k$、$b=5k$（$k\\neq 0$）代入约去 $k$。"
  },
  "2": {
    "answer": "A",
    "knowledge": [
      {
        "name": "相似多边形的判定",
        "content": "边数相同的两个多边形，如果各角分别相等、各边成比例，那么这两个多边形相似。判断“一定相似”时，两个条件必须同时一定成立，缺一不可。"
      }
    ],
    "keys": [
      {
        "q": "一定相似",
        "m": "不能只看个别例子，只要能举出一个不相似的反例，那一组就不一定相似。",
        "at": [
          [
            1,
            "这两个条件必须同时成立"
          ]
        ]
      }
    ],
    "idea": "对照相似多边形的两个条件“对应角相等”和“对应边成比例”，逐一检查四种图形是否两个条件都一定满足。",
    "steps": [
      {
        "title": "核对两个判定条件",
        "work": [
          "判定边数相同的两个多边形相似，需要“对应角相等”和“对应边成比例”，这两个条件必须同时成立",
          "任意两个正五边形的每个内角都是 $\\dfrac{(5-2)\\times180^\\circ}{5}=108^\\circ$，所以对应角都相等",
          "每个正五边形的五条边长度都相等，设两个正五边形的边长分别为 $m$ 和 $n$，则五组对应边的比都是 $\\dfrac{m}{n}$，对应边成比例",
          "$\\therefore$ 任意两个正五边形一定相似（对应角相等、对应边成比例的两个多边形相似）"
        ],
        "why": "正多边形既有所有内角都相等的性质，又有所有边长都相等的性质，两个相似条件天然同时满足。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 任意两个正五边形一定相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "任意两个正五边形各内角都是 $108^\\circ$，且各边长之比都相等，一定相似。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "任意两个平行四边形的对应角不一定相等，对应边也不一定成比例；例如边长为 $2$ 和 $4$、内角为 $90^\\circ$ 的平行四边形（矩形）与边长全为 $2$、内角为 $60^\\circ$ 和 $120^\\circ$ 的平行四边形（菱形）就不相似。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "任意两个菱形四边相等，对应边成比例，但对应角不一定相等；例如内角为 $90^\\circ$ 的菱形（即正方形）与内角为 $60^\\circ$ 和 $120^\\circ$ 的菱形不相似。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "任意两个矩形四个角都是 $90^\\circ$，对应角相等，但对应边不一定成比例；例如长 $2$、宽 $1$ 的矩形与长 $3$、宽 $1$ 的矩形，宽与长的比分别为 $1:2$ 和 $1:3$，不相似。"
      }
    ],
    "pitfalls": [
      "只看一个条件就下结论：看到矩形角都是 $90^\\circ$ 就以为相似，或看到菱形四边相等就以为相似，漏掉了另一个条件。"
    ],
    "summary": "判断多边形是否一定相似：同时检查对应角和对应边，任意两个边数相同的正多边形一定相似。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "用列表法求等可能事件的概率",
        "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么事件 $A$ 发生的概率 $P(A)=\\dfrac{m}{n}$。从袋中同时任取两个物体（相当于不放回地依次取两个）时，把相同颜色的物体编号区分开再列表，才能保证每种结果等可能。"
      }
    ],
    "keys": [
      {
        "q": "两个红色，两个蓝色",
        "m": "把两个红珠记作红$_1$、红$_2$，两个蓝珠记作蓝$_1$、蓝$_2$，编号后每个珠子被摸到的机会才相同。",
        "at": [
          [
            1,
            "将两个红色珠子分别记为红$_1$、红$_2$，两个蓝色珠子分别记为蓝$_1$、蓝$_2$"
          ]
        ]
      },
      {
        "q": "同时从此袋中任取两个珠子",
        "m": "不能重复取同一个珠子，列表时表格对角线位置要划掉，共 $4\\times 3=12$ 种等可能结果。",
        "at": [
          [
            1,
            "共有 $12$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "摸到都是同色珠子的就获胜",
        "m": "找出表格里两珠颜色相同（都是红或都是蓝）的结果数，算出摸到同色珠子的概率。",
        "at": [
          [
            2,
            "其中摸到两个同色珠子的结果有 $4$ 种"
          ]
        ]
      },
      {
        "goal": true,
        "q": "男生表演节目的概率",
        "m": "算出对应事件的结果数除以总结果数 $12$。"
      }
    ],
    "idea": "把四个珠子分别编号，用列表法列出不放回取两个珠子的全部 $12$ 种等可能结果，数出两珠同色的结果数，再用公式求概率。",
    "steps": [
      {
        "title": "编号并列表，找出所有等可能结果",
        "work": [
          "将两个红色珠子分别记为红$_1$、红$_2$，两个蓝色珠子分别记为蓝$_1$、蓝$_2$",
          "同时任取两个珠子相当于不放回地依次摸出两个珠子，画表格列出所有结果（见图解表格）",
          "去掉不能重复摸到同一珠子的 $4$ 个对角线位置，共有 $12$ 种等可能的结果"
        ],
        "why": "同色珠子外观虽然一样，但实际上是不同的个体，编号后才能保证表格里每一个格子的可能性完全相等。"
      },
      {
        "title": "数出同色结果，计算概率",
        "work": [
          "由表格（红色底纹格）看出，其中摸到两个同色珠子的结果有 $4$ 种：（红$_1$，红$_2$）、（红$_2$，红$_1$）、（蓝$_1$，蓝$_2$）、（蓝$_2$，蓝$_1$）",
          "$\\therefore P(\\text{摸到两个同色珠子})=\\dfrac{4}{12}=\\dfrac{1}{3}$（等可能事件的概率公式）",
          "按题目说明（女生摸到两个同色珠子获胜、输方男生表演节目），男生表演节目的概率为 $\\dfrac{1}{3}$"
        ],
        "why": "摸到同色珠子有 $4$ 种情况，总共有 $12$ 种等可能情况，相除化简即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "男生表演节目的概率为 $\\dfrac{1}{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把结果错看成“红红、蓝蓝、红蓝、蓝红” $4$ 种机会均等的结果（或把同色与异色当成各占一半），没有按编号列出全部 $12$ 种等可能结果，才会算出 $\\dfrac{2}{4}=\\dfrac{1}{2}$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$12$ 种等可能结果中，两珠同色的有 $4$ 种，概率为 $\\dfrac{4}{12}=\\dfrac{1}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "按放回列表算成共有 $4\\times 4=16$ 种结果，又只数了 $4$ 种同色结果，算成 $\\dfrac{4}{16}=\\dfrac{1}{4}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "只数了都是红珠的 $2$ 种（漏掉都是蓝珠的 $2$ 种），算成 $\\dfrac{2}{12}=\\dfrac{1}{6}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230\"><rect x=\"16\" y=\"14\" width=\"388\" height=\"44\" fill=\"#f3f4f6\" stroke=\"none\"/><rect x=\"16\" y=\"58\" width=\"86\" height=\"158\" fill=\"#f3f4f6\" stroke=\"none\"/><rect x=\"177.5\" y=\"58.0\" width=\"75.5\" height=\"39.5\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"253.0\" y=\"58.0\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"328.5\" y=\"58.0\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"102.0\" y=\"97.5\" width=\"75.5\" height=\"39.5\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"253.0\" y=\"97.5\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"328.5\" y=\"97.5\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"102.0\" y=\"137.0\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"177.5\" y=\"137.0\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"328.5\" y=\"137.0\" width=\"75.5\" height=\"39.5\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"102.0\" y=\"176.5\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"177.5\" y=\"176.5\" width=\"75.5\" height=\"39.5\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><rect x=\"253.0\" y=\"176.5\" width=\"75.5\" height=\"39.5\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"16\" y=\"14\" width=\"388\" height=\"202\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"16\" y1=\"14\" x2=\"102\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"102.0\" y1=\"14\" x2=\"102.0\" y2=\"216\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"177.5\" y1=\"14\" x2=\"177.5\" y2=\"216\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"253.0\" y1=\"14\" x2=\"253.0\" y2=\"216\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"328.5\" y1=\"14\" x2=\"328.5\" y2=\"216\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"58.0\" x2=\"404\" y2=\"58.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"16\" y1=\"97.5\" x2=\"404\" y2=\"97.5\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"137.0\" x2=\"404\" y2=\"137.0\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"176.5\" x2=\"404\" y2=\"176.5\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"74.5\" y=\"31.6\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"middle\">第2珠</text><text x=\"41.8\" y=\"51.0\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"middle\">第1珠</text><text x=\"139.8\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">红<tspan font-size=\"10\" dy=\"3\">1</tspan></text><text x=\"59.0\" y=\"82.8\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">红<tspan font-size=\"10\" dy=\"3\">1</tspan></text><text x=\"215.3\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">红<tspan font-size=\"10\" dy=\"3\">2</tspan></text><text x=\"59.0\" y=\"122.3\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">红<tspan font-size=\"10\" dy=\"3\">2</tspan></text><text x=\"290.8\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">蓝<tspan font-size=\"10\" dy=\"3\">1</tspan></text><text x=\"59.0\" y=\"161.8\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">蓝<tspan font-size=\"10\" dy=\"3\">1</tspan></text><text x=\"366.3\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">蓝<tspan font-size=\"10\" dy=\"3\">2</tspan></text><text x=\"59.0\" y=\"201.3\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">蓝<tspan font-size=\"10\" dy=\"3\">2</tspan></text><text x=\"139.8\" y=\"82.8\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text><text x=\"215.3\" y=\"82.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(红<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">,</tspan>红<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"290.8\" y=\"82.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(红<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">,</tspan>蓝<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"366.3\" y=\"82.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(红<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">,</tspan>蓝<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"139.8\" y=\"122.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(红<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">,</tspan>红<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"215.3\" y=\"122.3\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text><text x=\"290.8\" y=\"122.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(红<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">,</tspan>蓝<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"366.3\" y=\"122.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(红<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">,</tspan>蓝<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"139.8\" y=\"161.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(蓝<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">,</tspan>红<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"215.3\" y=\"161.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(蓝<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">,</tspan>红<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"290.8\" y=\"161.8\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text><text x=\"366.3\" y=\"161.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(蓝<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">,</tspan>蓝<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"139.8\" y=\"201.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(蓝<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">,</tspan>红<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"215.3\" y=\"201.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(蓝<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">,</tspan>红<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"290.8\" y=\"201.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(蓝<tspan font-size=\"9\" dy=\"3\">2</tspan><tspan dy=\"-3\">,</tspan>蓝<tspan font-size=\"9\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"366.3\" y=\"201.3\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text></svg>",
        "caption": "不放回取两个珠子的全部 $12$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两珠同色的结果，共 $4$ 种"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "两珠异色的结果，共 $8$ 种"
          }
        ]
      }
    ],
    "pitfalls": [
      "不给同色珠子编号，直接把所有结果当成“红红、蓝蓝、红蓝” $3$ 种等可能情况，会误以为同色概率是 $\\dfrac{2}{3}$；实际上“红蓝”出现的机会比“红红”大。"
    ],
    "summary": "同时摸两个球求概率：给每个球编号，画不放回的表格（划去对角线），用符合条件的格数除以总格数。",
    "stemIssue": "题干只写了“输方表演节目”“摸到都是同色珠子的就获胜”，没有写明哪一方摸球或摸到同色珠子时哪一方获胜。同时摸出两个珠子，同色的概率是 $\\dfrac{1}{3}$，不同色的概率是 $\\dfrac{2}{3}$；四个选项里没有 $\\dfrac{2}{3}$，本题按“摸到同色珠子则女生获胜、男生表演节目”理解，选 B（$\\dfrac{1}{3}$）。"
  },
  "4": {
    "answer": "A",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理的推论",
        "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例。在三角形里看到平行线、又知道一组线段比时，用这个推论把已知的比转移到另一条边上。"
      }
    ],
    "keys": [
      {
        "q": "$AD:DB=3:5$",
        "m": "把 $AD$ 看作 $3$ 份、$DB$ 看作 $5$ 份，整条边 $AB$ 就是 $3+5=8$ 份，所以 $DB:AB=5:8$。",
        "at": [
          [
            1,
            "$\\because AD:DB=3:5$"
          ]
        ]
      },
      {
        "q": "$DE\\parallel BC$",
        "m": "可以把边 $AB$ 上的线段比 $DB:AB$ 转移到边 $AC$ 上，得到 $EC:AC$。",
        "at": [
          [
            1,
            "$\\because DE\\parallel BC$"
          ]
        ]
      },
      {
        "q": "$EF\\parallel AB$",
        "m": "可以把边 $AC$ 上的线段比 $CE:CA$ 转移到边 $BC$ 上，得到 $CF:CB$。",
        "at": [
          [
            2,
            "$\\because EF\\parallel AB$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$CF:CB$",
        "m": "以边 $AC$ 为桥梁，先转到 $CE:CA$，再转到 $CF:CB$。"
      }
    ],
    "idea": "先把 $AD:DB=3:5$ 化成 $DB:AB=5:8$，再用 $DE\\parallel BC$ 把这个比转到边 $AC$ 上得到 $EC:AC$，最后用 $EF\\parallel AB$ 转到边 $BC$ 上得到 $CF:CB$。",
    "steps": [
      {
        "title": "由 $DE\\parallel BC$ 求 $EC:AC$",
        "work": [
          "$\\because AD:DB=3:5$",
          "$\\therefore$ 设 $AD=3k$，$DB=5k$（$k>0$），则 $AB=AD+DB=3k+5k=8k$",
          "$\\therefore\\dfrac{DB}{AB}=\\dfrac{5k}{8k}=\\dfrac{5}{8}$",
          "$\\because DE\\parallel BC$",
          "$\\therefore\\dfrac{EC}{AC}=\\dfrac{DB}{AB}=\\dfrac{5}{8}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）"
        ],
        "why": "要求的 $CF:CB$ 是下段比整条边，所以先把已知的两段比 $AD:DB$ 转化成下段比整条边 $DB:AB$。"
      },
      {
        "title": "由 $EF\\parallel AB$ 求 $CF:CB$",
        "work": [
          "$\\because EF\\parallel AB$",
          "$\\therefore\\dfrac{CF}{CB}=\\dfrac{CE}{CA}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
          "$\\because\\dfrac{CE}{CA}=\\dfrac{EC}{AC}=\\dfrac{5}{8}$",
          "$\\therefore CF:CB=5:8$"
        ],
        "why": "线段 $EC$ 和 $CE$ 是同一条线段，$AC$ 和 $CA$ 是同一条线段，直接把上一步算出的比搬到边 $BC$ 上。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore CF:CB=5:8$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$CF:CB=CE:CA=DB:AB=5:(3+5)=5:8$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $AD:AB=3:8$ 当成了 $CF:CB$；$3:8$ 实际是 $BF:CB$，不是 $CF:CB$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "直接照抄了 $AD:DB=3:5$，没有把分母换成整条边 $CB$；$3:5$ 是 $BF:CF$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "误用 $5-3=2$ 得到 $2:5$，没有把 $3$ 份和 $5$ 份相加求整条边 $AB$ 的份数。"
      }
    ],
    "check": "因 $DE\\parallel BC$ 且 $EF\\parallel AB$，四边形 $BDEF$ 是平行四边形，得 $BF=DE$。由 $\\triangle ADE\\sim\\triangle ABC$ 得 $\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{3}{8}$，故 $BF=\\dfrac{3}{8}CB$，$CF=CB-\\dfrac{3}{8}CB=\\dfrac{5}{8}CB$，即 $CF:CB=5:8$。",
    "pitfalls": [
      "忘记 $CF$ 对应的是下段 $DB$（$5$ 份）而不是上段 $AD$（$3$ 份），容易错选 B（$3:8$）。"
    ],
    "summary": "三角形内有两条平行线连环传比时，先把两段之比化成某一段与整条边之比，再沿公共边依次传递。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "相似三角形的判定定理",
        "content": "常用的判定方法有：① 两角分别相等的两个三角形相似；② 两边成比例且夹角相等的两个三角形相似（注意相等的角必须是这两组比例边的夹角，不是夹角就不能判定相似）。"
      }
    ],
    "keys": [
      {
        "q": "不能判定",
        "m": "本题要选出无法证明相似的那一项，不是选能证明相似的。",
        "at": [
          [
            "idea",
            "找出唯一不能用判定定理推出相似的条件"
          ]
        ]
      },
      {
        "q": "$\\triangle ACD\\sim\\triangle ABC$",
        "m": "按字母顺序，对应顶点是 $A$ 对 $A$、$C$ 对 $B$、$D$ 对 $C$；两个三角形已经有公共角 $\\angle A=\\angle A$。",
        "at": [
          [
            1,
            "$\\triangle ACD$ 与 $\\triangle ABC$ 有公共角 $\\angle A=\\angle A$"
          ]
        ]
      }
    ],
    "idea": "先利用两个三角形的公共角 $\\angle A=\\angle A$，逐一检查四个选项给出的条件是否满足“两角分别相等”或“两边成比例且夹角相等”，找出唯一不能用判定定理推出相似的条件。",
    "steps": [
      {
        "title": "先找隐含的公共角，再核对各选项",
        "work": [
          "在题图中，$\\triangle ACD$ 与 $\\triangle ABC$ 有公共角 $\\angle A=\\angle A$",
          "若补充 $\\angle ADC=\\angle ACB$（选项 A），则 $\\angle A=\\angle A$ 且 $\\angle ADC=\\angle ACB$，可证 $\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "若补充 $\\angle ACD=\\angle B$（选项 D），则 $\\angle A=\\angle A$ 且 $\\angle ACD=\\angle B$，可证 $\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "若补充 $AC^2=AD\\cdot AB$（选项 C），变形得 $\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$，而 $\\angle A$ 正是边 $AC$、$AD$ 的夹角，也是边 $AB$、$AC$ 的夹角，可证 $\\triangle ACD\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）",
          "若补充 $\\dfrac{AB}{BC}=\\dfrac{AC}{CD}$（选项 B），变形得 $\\dfrac{AB}{AC}=\\dfrac{BC}{CD}$，边 $AB$、$BC$ 的夹角是 $\\angle B$，边 $AC$、$CD$ 的夹角是 $\\angle ACD$，公共角 $\\angle A$ 不是这两组边的夹角，不能判定 $\\triangle ACD\\sim\\triangle ABC$"
        ],
        "why": "两个三角形已经有一对角 $\\angle A$ 相等，只要再有一对对应角相等，或者夹 $\\angle A$ 的两边对应成比例，就能判定相似。"
      }
    ],
    "end": [
      1,
      "不能判定 $\\triangle ACD\\sim\\triangle ABC$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "加上公共角 $\\angle A=\\angle A$，满足两角分别相等，能判定 $\\triangle ACD\\sim\\triangle ABC$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$\\dfrac{AB}{BC}=\\dfrac{AC}{CD}$ 中四条边所夹的角是 $\\angle B$ 和 $\\angle ACD$，公共角 $\\angle A$ 不是这两组对应边的夹角；例如取 $AC=5$、$AB=6$、$\\angle A=60^\\circ$ 时，边 $AB$ 上存在两个不同的点 $D$ 都满足 $CD=\\dfrac{AC\\cdot BC}{AB}$，其中一个点 $D$ 使 $\\triangle ACD$ 与 $\\triangle ABC$ 并不相似，所以不能判定相似。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $AC^2=AD\\cdot AB$ 可得 $\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$，且夹角为公共角 $\\angle A$，满足两边成比例且夹角相等，能判定相似。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "加上公共角 $\\angle A=\\angle A$，满足两角分别相等，能判定 $\\triangle ACD\\sim\\triangle ABC$。"
      }
    ],
    "pitfalls": [
      "看到选项 B 里出现了对应边成比例就直接以为能证相似，忘了检查已知的相等角 $\\angle A$ 是不是这两组比例边的夹角。",
      "没看清题干里的“不能判定”，把能证相似的选项误选成答案。"
    ],
    "summary": "共角型三角形判定相似：先标出公共角，再看所给条件是不是另一对对应角相等，或夹住公共角的两边成比例。"
  },
  "6": {
    "answer": "B",
    "knowledge": [
      {
        "name": "三边成比例的两个三角形相似",
        "content": "如果两个三角形的三组对应边的比相等，那么这两个三角形相似。网格中的三角形常把各边看作小直角三角形的斜边，先用勾股定理算出三边长，再按从小到大的顺序求对应边的比。"
      }
    ],
    "keys": [
      {
        "q": "小正方形边长均为 $1$",
        "m": "每条格点线段的长度都能直接数格数或用勾股定理算出来。",
        "at": [
          [
            1,
            "由勾股定理，将斜边看作网格直角三角形的斜边"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 三个顶点在格点上，水平与竖直格距分别为 $(1,1)$、$(2,0)$、$(3,1)$",
        "src": "题图",
        "m": "先算出 $\\triangle ABC$ 的三条边长，并按从小到大排好。",
        "at": [
          [
            1,
            "$AB=\\sqrt{1^2+1^2}=\\sqrt{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "与 $\\triangle ABC$ 相似",
        "m": "逐个算出四个阴影三角形的三边长，看哪一个与 $\\triangle ABC$ 的三边比值完全相同。"
      }
    ],
    "idea": "用勾股定理算出 $\\triangle ABC$ 的三边长并从小到大排列，再分别算出各选项阴影三角形的三边长，找三组对应边比值都相等的那一个。",
    "steps": [
      {
        "title": "计算 $\\triangle ABC$ 的三边长",
        "work": [
          "在题图 $3\\times 2$ 网格中，由勾股定理，将斜边看作网格直角三角形的斜边：",
          "$AB=\\sqrt{1^2+1^2}=\\sqrt{2}$（横向 $1$ 格、纵向 $1$ 格）",
          "$BC=2$（沿底边水平占 $2$ 格）",
          "$AC=\\sqrt{3^2+1^2}=\\sqrt{10}$（横向 $3$ 格、纵向 $1$ 格）",
          "$\\triangle ABC$ 的三边从小到大排列为 $\\sqrt{2}$，$2$，$\\sqrt{10}$"
        ],
        "why": "不知道哪个角对应哪个角时，把三边都算出来并从小到大排好，最短边对最短边、最长边对最长边，绝不会配错对。"
      },
      {
        "title": "计算各选项阴影三角形的三边长并比对",
        "work": [
          "选项 B 中阴影三角形的三条边长分别为：",
          "底边长为 $1$，左斜边长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$，右斜边长为 $\\sqrt{2^2+1^2}=\\sqrt{5}$",
          "将选项 B 的三边从小到大排列为 $1$，$\\sqrt{2}$，$\\sqrt{5}$",
          "计算对应边的比：$\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$，$\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{2}}{2}$，$\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$",
          "$\\therefore$ 选项 B 中的阴影三角形与 $\\triangle ABC$ 的三边对应成比例，两三角形相似（三边成比例的两个三角形相似）"
        ],
        "why": "三组对应边的比全部等于 $\\dfrac{\\sqrt{2}}{2}$，即可确定相似。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "两三角形相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "阴影三角形三边长为 $\\sqrt{2}$、$\\sqrt{5}$、$3$，与 $\\triangle ABC$ 对应边之比依次为 $\\dfrac{\\sqrt{2}}{\\sqrt{2}}=1$、$\\dfrac{\\sqrt{5}}{2}$、$\\dfrac{3}{\\sqrt{10}}$，比值不相等，不相似。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "阴影三角形三边长为 $1$、$\\sqrt{2}$、$\\sqrt{5}$，与 $\\triangle ABC$ 的三边 $\\sqrt{2}$、$2$、$\\sqrt{10}$ 的比都是 $\\dfrac{\\sqrt{2}}{2}$，相似。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "阴影三角形三边长为 $1$、$\\sqrt{5}$、$2\\sqrt{2}$，与 $\\triangle ABC$ 对应边之比依次为 $\\dfrac{1}{\\sqrt{2}}$、$\\dfrac{\\sqrt{5}}{2}$、$\\dfrac{2\\sqrt{2}}{\\sqrt{10}}$，比值不相等，不相似。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "阴影三角形三边长为 $2$、$\\sqrt{5}$、$\\sqrt{13}$，与 $\\triangle ABC$ 对应边之比依次为 $\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$、$\\dfrac{\\sqrt{5}}{2}$、$\\dfrac{\\sqrt{13}}{\\sqrt{10}}$，比值不相等，不相似。"
      }
    ],
    "check": "用角再验一遍：$\\triangle ABC$ 中 $\\angle ABC=180^\\circ-45^\\circ=135^\\circ$，夹这个钝角的两边之比为 $\\sqrt{2}:2=1:\\sqrt{2}$；选项 B 中钝角也是 $135^\\circ$，夹这个钝角的两边长为 $1$ 和 $\\sqrt{2}$，比值同样是 $1:\\sqrt{2}$，由两边成比例且夹角相等也能判定相似。",
    "pitfalls": [
      "只凭眼睛觉得图形“长得像”就选 C 或 D，没有用勾股定理把每条斜边算出来比对。"
    ],
    "summary": "网格中找相似三角形：用勾股定理求出三边长，按从小到大排序后逐一检查三组对应边的比是否相等。"
  },
  "7": {
    "answer": "C",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。两条线段相交形成的“8 字形”图形里，自带一对相等的对顶角，再有一对角相等就能证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "写比例式前，一定要把对应顶点对齐写成 $\\triangle ABE\\sim\\triangle CDE$，再按对应字母的位置写出对应边的比。"
      }
    ],
    "keys": [
      {
        "q": "线段 $AD$，$BC$ 交于点 $E$",
        "m": "交点 $E$ 处形成一对相等的对顶角：$\\angle AEB=\\angle CED$。",
        "at": [
          [
            1,
            "$\\angle AEB=\\angle CED$（对顶角相等）"
          ]
        ]
      },
      {
        "q": "$\\angle A=\\angle C$",
        "m": "点 $A$ 与点 $C$ 是对应顶点，加上对顶角就能判定两个三角形相似。",
        "at": [
          [
            1,
            "$\\because\\angle A=\\angle C$"
          ]
        ]
      },
      {
        "q": "$AE=2$，$BE=3$，$DE=5$",
        "m": "已知三条线段的长度，代入相似三角形的比例式就能求出 $CE$。",
        "at": [
          [
            2,
            "代入 $AE=2$，$BE=3$，$DE=5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$CE$ 的长",
        "m": "在比例式中找到包含 $CE$ 的那一组对应边，解方程即可。"
      }
    ],
    "idea": "先由已知角相等和对顶角相等证明 $\\triangle ABE\\sim\\triangle CDE$，再按对应顶点写出比例式求 $CE$。",
    "steps": [
      {
        "title": "证明 $\\triangle ABE\\sim\\triangle CDE$",
        "work": [
          "在 $\\triangle ABE$ 和 $\\triangle CDE$ 中",
          "$\\because\\angle A=\\angle C$（已知）",
          "$\\angle AEB=\\angle CED$（对顶角相等）",
          "$\\therefore\\triangle ABE\\sim\\triangle CDE$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个三角形有对顶角相等，又已知 $\\angle A=\\angle C$，直接满足两角分别相等。注意顶点对应顺序：$A$ 对 $C$、$B$ 对 $D$、$E$ 对 $E$。"
      },
      {
        "title": "列比例式求 $CE$",
        "work": [
          "$\\because\\triangle ABE\\sim\\triangle CDE$",
          "$\\therefore\\dfrac{AE}{CE}=\\dfrac{BE}{DE}$（相似三角形的对应边成比例）",
          "$\\dfrac{2}{CE}=\\dfrac{3}{5}$（代入 $AE=2$，$BE=3$，$DE=5$）",
          "$3CE=10$（交叉相乘）",
          "$CE=\\dfrac{10}{3}$（两边都除以 $3$）"
        ],
        "why": "$A$ 对 $C$、$E$ 对 $E$，所以 $AE$ 对应 $CE$；$B$ 对 $D$、$E$ 对 $E$，所以 $BE$ 对应 $DE$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$CE=\\dfrac{10}{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把对应边配错了，写成 $\\dfrac{CE}{AE}=\\dfrac{BE}{DE}$，代入后算成 $CE=\\dfrac{2\\times 3}{5}=\\dfrac{6}{5}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "直接用 $\\dfrac{DE}{AE}=\\dfrac{5}{2}$，没有使用 $BE=3$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $\\triangle ABE\\sim\\triangle CDE$ 得 $\\dfrac{2}{CE}=\\dfrac{3}{5}$，解得 $CE=\\dfrac{10}{3}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把顶点顺序错写成 $\\triangle ABE\\sim\\triangle DCE$，列成 $\\dfrac{AE}{DE}=\\dfrac{BE}{CE}$，算成 $CE=\\dfrac{3\\times 5}{2}=\\dfrac{15}{2}$。"
      }
    ],
    "pitfalls": [
      "不按对应角排顶点顺序，误以为同一条线段 $AD$ 上的 $AE$ 和 $DE$ 对应，把比例式写错而错选 D。"
    ],
    "summary": "“8 字形”相似求边长：先按相等的角把对应顶点一一对齐，再按字母位置写对应边的比例式。"
  },
  "8": {
    "answer": "A",
    "knowledge": [
      {
        "name": "黄金分割比",
        "content": "如果点 $C$ 把线段 $AB$ 分成两段，使较长段与全长的比等于较短段与较长段的比，这个比值约等于 $0.618$。已知全长和比值约 $0.618$ 求较长段时，用全长乘 $0.618$。"
      }
    ],
    "keys": [
      {
        "q": "腰部以下 $a$ 与全身 $b$ 的高度比值接近 $0.618$",
        "m": "把这句话写成数学式子就是 $\\dfrac{a}{b}\\approx 0.618$。",
        "at": [
          [
            1,
            "$\\dfrac{a}{b}\\approx 0.618$"
          ]
        ]
      },
      {
        "q": "$b$ 为 $2$ 米",
        "m": "把 $b=2$ 代入比值式子，求出 $a$。",
        "at": [
          [
            1,
            "代入 $b=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$a$ 约为",
        "m": "算出小数后按选项精确到百分位（小数点后两位）。"
      }
    ],
    "idea": "由比值关系写出 $\\dfrac{a}{b}\\approx 0.618$，代入 $b=2$ 算出 $a$ 并四舍五入。",
    "steps": [
      {
        "title": "代入计算并取近似值",
        "work": [
          "由题意得 $\\dfrac{a}{b}\\approx 0.618$",
          "$a\\approx 0.618b$（两边都乘 $b$）",
          "$a\\approx 0.618\\times 2=1.236\\approx 1.24$（米）（代入 $b=2$，四舍五入精确到百分位）"
        ],
        "why": "已知 $a$ 与 $b$ 的比值和 $b$ 的具体数值，直接相乘就能求出 $a$。"
      }
    ],
    "end": [
      1,
      "$a\\approx 0.618\\times 2=1.236\\approx 1.24$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$0.618\\times 2=1.236$，四舍五入约为 $1.24$ 米。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把比值当成了差，算成了 $2-0.618=1.382\\approx 1.38$ 米。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "结果偏大，$1.42\\div 2=0.71$，与黄金分割比 $0.618$ 差距较大。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $2-0.382=1.618\\approx 1.62$ 或 $\\dfrac{1}{0.618}\\approx 1.62$ 误当成了 $a$；实际 $1.62\\div 2=0.81$，与黄金分割比 $0.618$ 差距较大。"
      }
    ],
    "pitfalls": [
      "把“比值接近 $0.618$”错理解成“差是 $0.618$”，用 $2-0.618$ 计算而错选 B。"
    ],
    "summary": "黄金分割应用题：分清哪段是较长段、哪段是全长，按“较长段 $\\approx 0.618\\times$ 全长”列式计算。"
  },
  "9": {
    "answer": "C",
    "knowledge": [
      {
        "name": "平行线构成的“A 字形”相似",
        "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。两个共边三角形都有同一条平行线截得的线段时，借助公共边上的线段比作为中间桥梁，就能把两个比联系起来。"
      }
    ],
    "keys": [
      {
        "q": "$DE\\parallel BC$",
        "m": "在 $\\triangle ABM$ 中有 $DN\\parallel BM$，在 $\\triangle AMC$ 中有 $NE\\parallel MC$，分别能推出一对相似三角形。",
        "at": [
          [
            1,
            "$\\because DE\\parallel BC$，$N$ 在 $DE$ 上，$M$ 在 $BC$ 上"
          ]
        ]
      },
      {
        "q": "连结 $AM$ 交 $DE$ 于点 $N$",
        "m": "线段 $AM$ 是 $\\triangle ABM$ 和 $\\triangle AMC$ 的公共边，比值 $\\dfrac{AN}{AM}$ 可以作为两边的共同桥梁。",
        "at": [
          [
            2,
            "$\\because\\dfrac{DN}{BM}=\\dfrac{AN}{AM}$ 且 $\\dfrac{NE}{MC}=\\dfrac{AN}{AM}$"
          ]
        ]
      }
    ],
    "idea": "利用 $DE\\parallel BC$，在左边的 $\\triangle ABM$ 和右边的 $\\triangle AMC$ 中分别证相似，都得到与公共线段比 $\\dfrac{AN}{AM}$ 相等的比例式，再用等量代换消去中间比。",
    "steps": [
      {
        "title": "在左右两个三角形中分别证相似",
        "work": [
          "$\\because DE\\parallel BC$，$N$ 在 $DE$ 上，$M$ 在 $BC$ 上",
          "$\\therefore DN\\parallel BM$，$NE\\parallel MC$",
          "在 $\\triangle ADN$ 和 $\\triangle ABM$ 中，$\\angle ADN=\\angle B$，$\\angle AND=\\angle AMB$（两直线平行，同位角相等）",
          "$\\therefore\\triangle ADN\\sim\\triangle ABM$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DN}{BM}=\\dfrac{AN}{AM}$（相似三角形的对应边成比例）",
          "在 $\\triangle ANE$ 和 $\\triangle AMC$ 中，$\\angle AEN=\\angle C$，$\\angle ANE=\\angle AMC$（两直线平行，同位角相等）",
          "$\\therefore\\triangle ANE\\sim\\triangle AMC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{NE}{MC}=\\dfrac{AN}{AM}$（相似三角形的对应边成比例）"
        ],
        "why": "线段 $AM$ 把大三角形分成了左右两个小“A 字形”相似图形，两边都能写出等于 $\\dfrac{AN}{AM}$ 的比例式。"
      },
      {
        "title": "等量代换得出结论",
        "work": [
          "$\\because\\dfrac{DN}{BM}=\\dfrac{AN}{AM}$ 且 $\\dfrac{NE}{MC}=\\dfrac{AN}{AM}$",
          "$\\therefore$ 等量代换得 $\\dfrac{DN}{BM}=\\dfrac{NE}{MC}$"
        ],
        "why": "两个比都等于同一个比 $\\dfrac{AN}{AM}$，所以这两个比必然相等。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\dfrac{DN}{BM}=\\dfrac{NE}{MC}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "由平行只能得到 $\\dfrac{AD}{AB}=\\dfrac{AN}{AM}=\\dfrac{AE}{AC}$，不能推出 $AN^2=AD\\cdot AE$；例如取 $AM\\perp BC$，$AM=24$、$BM=10$、$MC=32$ 且 $D$ 为 $AB$ 中点，则 $AD=13$、$AN=12$、$AE=20$，左式 $\\dfrac{13}{12}\\neq$ 右式 $\\dfrac{12}{20}=\\dfrac{3}{5}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "由平行只能得到 $\\dfrac{BD}{AB}=\\dfrac{MN}{AM}=\\dfrac{CE}{AC}$，不能推出 $MN^2=BD\\cdot CE$；沿用 A 项的例子，$BD=13$、$MN=12$、$CE=20$，左式 $\\dfrac{13}{12}\\neq$ 右式 $\\dfrac{3}{5}$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$\\dfrac{DN}{BM}$ 和 $\\dfrac{NE}{MC}$ 都等于 $\\dfrac{AN}{AM}$，因此相等。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把右边的分母写反了，$DN$ 对应的底边是 $BM$ 而不是 $MC$；沿用 A 项的例子，$BM=10$、$MC=32$、$DN=5$、$NE=16$，左式 $\\dfrac{5}{32}\\neq$ 右式 $\\dfrac{16}{10}=\\dfrac{8}{5}$。"
      }
    ],
    "pitfalls": [
      "没分清对应关系，把左边小段 $DN$ 配给右边底边 $MC$，错选 D。"
    ],
    "summary": "平行线截共边三角形：遇到中间比 $\\dfrac{AN}{AM}$ 同时出现在左右两个“A 字形”中时，用中间比搭桥进行等量代换。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "旋转型相似（手拉手相似模型）",
        "content": "两个相似矩形（或三角形）共用一个顶点旋转时，连接两对对应顶点得到的两个三角形满足“两边成比例且夹角相等”，因而相似；旋转角为 $90^\\circ$ 时，对应边所在直线互相垂直。"
      },
      {
        "name": "对角线互相垂直的四边形边长平方关系",
        "content": "若线段 $BE\\perp DG$ 于点 $O$，在四个直角三角形中分别用勾股定理，可得两组对边的平方和相等：$DE^2+BG^2=BD^2+EG^2$。"
      },
      {
        "name": "含 $30^\\circ$ 角的直角三角形性质",
        "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。遇到 $60^\\circ$ 或 $30^\\circ$ 角求三角形的高时，作垂线构造直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "$AD=12$，$AB=9$，$AG=8$，$AE=6$",
        "m": "算出两矩形邻边之比：$\\dfrac{AD}{AB}=\\dfrac{12}{9}=\\dfrac{4}{3}$，$\\dfrac{AG}{AE}=\\dfrac{8}{6}=\\dfrac{4}{3}$，两组边成比例。",
        "at": [
          [
            1,
            "$\\because\\dfrac{AD}{AB}=\\dfrac{12}{9}=\\dfrac{4}{3}$，$\\dfrac{AG}{AE}=\\dfrac{8}{6}=\\dfrac{4}{3}$"
          ],
          [
            4,
            "$BD^2=AB^2+AD^2=9^2+12^2=225$"
          ]
        ]
      },
      {
        "q": "矩形 $ABCD$ 和矩形 $AEFG$",
        "m": "两个角 $\\angle DAB=\\angle GAE=90^\\circ$，旋转后始终有 $\\angle DAG=\\angle BAE$，且各直角三角形能用勾股定理。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 和四边形 $AEFG$ 都是矩形"
          ]
        ]
      },
      {
        "q": "当 $\\angle BAG=60^\\circ$ 时",
        "m": "过点 $G$ 向直线 $AB$ 和直线 $AD$ 作垂线，在含 $30^\\circ$ 角的直角三角形中可求出两个三角形的高。",
        "at": [
          [
            3,
            "$\\because\\angle MAG=\\angle BAG=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确的结论的个数",
        "m": "把①②③④逐个推演并核对数字，最后数出正确的个数。"
      }
    ],
    "idea": "先证 $\\triangle ADG\\sim\\triangle ABE$，由相似比判断①、由对应角相等导角判断②；再对结论③作垂线求高算面积；最后用 $BE\\perp DG$ 和勾股定理算出 $DE^2+BG^2$ 判断④。",
    "steps": [
      {
        "title": "证 $\\triangle ADG\\sim\\triangle ABE$，判断结论①",
        "work": [
          "$\\because$ 四边形 $ABCD$ 和四边形 $AEFG$ 都是矩形",
          "$\\therefore\\angle DAB=\\angle GAE=90^\\circ$（矩形的四个角都是直角）",
          "当点 $G$ 在 $\\angle DAB$ 外侧（第一幅图所示位置）时，$\\angle DAG=\\angle DAB+\\angle BAG=90^\\circ+\\angle BAG$，$\\angle BAE=\\angle GAE+\\angle BAG=90^\\circ+\\angle BAG$（若旋转到其他位置，两角同为 $90^\\circ-\\angle BAG$、$\\angle BAG-90^\\circ$ 或 $270^\\circ-\\angle BAG$，同样有 $\\angle DAG=\\angle BAE$）",
          "$\\therefore\\angle DAG=\\angle BAE$",
          "$\\because\\dfrac{AD}{AB}=\\dfrac{12}{9}=\\dfrac{4}{3}$，$\\dfrac{AG}{AE}=\\dfrac{8}{6}=\\dfrac{4}{3}$",
          "$\\therefore\\dfrac{AD}{AB}=\\dfrac{AG}{AE}$",
          "$\\therefore\\triangle ADG\\sim\\triangle ABE$（两边成比例且夹角相等的两个三角形相似，第一幅图中蓝色与橙色填充三角形）",
          "$\\therefore\\dfrac{DG}{BE}=\\dfrac{AD}{AB}=\\dfrac{4}{3}$（相似三角形的对应边成比例）",
          "$\\therefore 3DG=4BE$（交叉相乘），而不是 $3BE=DG$，故结论①错误"
        ],
        "why": "两个矩形有公共顶点 $A$，且邻边之比都是 $4:3$，把以 $A$ 为顶点的两个三角形 $\\triangle ADG$ 和 $\\triangle ABE$ 拎出来证相似，就能同时搞定 $DG$ 与 $BE$ 的长度关系和夹角关系。"
      },
      {
        "title": "用对应角相等导角，判断结论②",
        "work": [
          "设 $DG$ 与 $AB$ 相交于点 $H$（第一幅图中蓝色点 $H$），$DG$ 与 $BE$ 相交于点 $O$",
          "$\\because\\triangle ADG\\sim\\triangle ABE$（第 1 步已证）",
          "$\\therefore\\angle ADG=\\angle ABE$（相似三角形的对应角相等，第一幅图中蓝色角弧）",
          "即 $\\angle ADH=\\angle OBH$",
          "在 $\\triangle ADH$ 和 $\\triangle OBH$ 中，$\\angle AHD=\\angle OHB$（对顶角相等）",
          "$\\therefore\\angle BOH=180^\\circ-\\angle OBH-\\angle OHB=180^\\circ-\\angle ADH-\\angle AHD=\\angle DAH=90^\\circ$（三角形内角和为 $180^\\circ$）",
          "$\\therefore BE\\perp DG$（第一幅图中点 $O$ 处红色直角符号），故结论②正确"
        ],
        "why": "要证两条直线垂直，利用“8 字形”三角形 $\\triangle ADH$ 和 $\\triangle OBH$，把直角 $\\angle DAB=90^\\circ$ 转移到交点 $O$ 处。"
      },
      {
        "title": "作垂线求两个三角形的高，判断结论③",
        "work": [
          "当 $\\angle BAG=60^\\circ$ 时，过点 $G$ 分别作 $GM\\perp AB$ 于点 $M$、$GN\\perp$ 直线 $AD$ 于点 $N$（第二幅图中红色虚线）",
          "点 $M$ 在边 $AB$ 上、点 $N$ 在 $DA$ 的延长线上，$\\because\\angle DAB=90^\\circ$，$\\therefore\\angle MAN=180^\\circ-\\angle DAB=90^\\circ$（平角是 $180^\\circ$）",
          "$\\because\\angle MAN=\\angle AMG=\\angle ANG=90^\\circ$",
          "$\\therefore$ 四边形 $AMGN$ 是矩形（有三个角是直角的四边形是矩形），$GN=AM$（矩形的对边相等）",
          "在 $\\mathrm{Rt}\\triangle AMG$ 中，$\\because\\angle MAG=\\angle BAG=60^\\circ$，$\\angle AMG=90^\\circ$",
          "$\\therefore\\angle AGM=90^\\circ-60^\\circ=30^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore AM=\\dfrac{1}{2}AG=\\dfrac{1}{2}\\times 8=4$（在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\therefore GM=\\sqrt{AG^2-AM^2}=\\sqrt{8^2-4^2}=\\sqrt{48}=4\\sqrt{3}$（勾股定理）",
          "$\\therefore GN=AM=4$（无论点 $G$ 在直线 $AB$ 右侧还是左侧，点 $G$ 到直线 $AB$ 的距离都是 $4\\sqrt{3}$，到直线 $AD$ 的距离都是 $4$）",
          "$\\therefore S_{\\triangle ABG}=\\dfrac{1}{2}\\times AB\\times GM=\\dfrac{1}{2}\\times 9\\times 4\\sqrt{3}=18\\sqrt{3}$",
          "$S_{\\triangle ADG}=\\dfrac{1}{2}\\times AD\\times GN=\\dfrac{1}{2}\\times 12\\times 4=24$",
          "$\\therefore 4S_{\\triangle ABG}=4\\times 18\\sqrt{3}=72\\sqrt{3}$，$3\\sqrt{3}S_{\\triangle ADG}=3\\sqrt{3}\\times 24=72\\sqrt{3}$",
          "$\\therefore 4S_{\\triangle ABG}=3\\sqrt{3}S_{\\triangle ADG}$，故结论③正确"
        ],
        "why": "求两个三角形的面积，底边 $AB=9$ 和 $AD=12$ 已经知道，过点 $G$ 作两条垂线，用含 $30^\\circ$ 角的直角三角形就能直接求出两条高。"
      },
      {
        "title": "用 $BE\\perp DG$ 与勾股定理求 $DE^2+BG^2$，判断结论④",
        "work": [
          "连接 $DE$、$BG$（第一幅图中红色虚线）和 $BD$、$EG$（第一幅图中绿色虚线）",
          "$\\because BE\\perp DG$ 于点 $O$（第 2 步已证）",
          "$\\therefore$ 在 $\\mathrm{Rt}\\triangle ODE$、$\\mathrm{Rt}\\triangle OBG$、$\\mathrm{Rt}\\triangle OBD$、$\\mathrm{Rt}\\triangle OEG$ 中，由勾股定理得 $DE^2=OD^2+OE^2$，$BG^2=OB^2+OG^2$，$BD^2=OB^2+OD^2$，$EG^2=OE^2+OG^2$",
          "$\\therefore DE^2+BG^2=(OD^2+OE^2)+(OB^2+OG^2)=(OB^2+OD^2)+(OE^2+OG^2)=BD^2+EG^2$",
          "在矩形 $ABCD$ 中，$BD^2=AB^2+AD^2=9^2+12^2=225$（勾股定理）",
          "在矩形 $AEFG$ 中，$EG^2=AE^2+AG^2=6^2+8^2=100$（勾股定理）",
          "$\\therefore DE^2+BG^2=225+100=325\\neq 315$，故结论④错误",
          "综上，正确的结论只有②③，共 $2$ 个"
        ],
        "why": "$DE$ 和 $BG$ 的长会随着旋转而变化，但因为 $BE\\perp DG$，$DE^2+BG^2$ 总等于两个固定矩形对角线的平方和 $BD^2+EG^2$。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "正确的结论只有②③，共 $2$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "②③正确，①应为 $4BE=3DG$，④应为 $DE^2+BG^2=325$，共 $2$ 个正确。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把①或④误判为正确；例如算④时把 $225+100=325$ 粗心看成 $315$，就会多算一个。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把①和④都误判为正确了，实际①的比例系数错了、④的数值少了 $10$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "题目一共只给出了 $4$ 个结论，正确的结论个数不可能超过 $4$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 298.34\"><polygon points=\"247.37,202.29 54.2,202.29 307.82,88.59\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"247.37,202.29 247.37,57.41 332.65,247.64\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"247.37,202.29 247.37,57.41 54.2,57.41 54.2,202.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"247.37,202.29 332.65,247.64 393.1,133.93 307.82,88.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.2\" y1=\"202.29\" x2=\"307.82\" y2=\"88.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"247.37\" y1=\"57.41\" x2=\"332.65\" y2=\"247.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.2\" y1=\"202.29\" x2=\"332.65\" y2=\"247.64\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"247.37\" y1=\"57.41\" x2=\"307.82\" y2=\"88.59\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"247.37\" y1=\"57.41\" x2=\"54.2\" y2=\"202.29\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"332.65\" y1=\"247.64\" x2=\"307.82\" y2=\"88.59\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"260.91,109.62 257.23,101.41 265.44,97.73\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M74.27,193.29 A22,22 0 0,1 76.2,202.29\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M255.55,75.66 A20,20 0 0,1 247.37,77.41\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"247.37\" cy=\"202.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.37\" y=\"218.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"247.37\" cy=\"57.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.37\" y=\"47.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"54.2\" cy=\"57.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.2\" y=\"51.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"54.2\" cy=\"202.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.2\" y=\"214.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"332.65\" cy=\"247.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"338.65\" y=\"261.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"393.1\" cy=\"133.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"400.1\" y=\"137.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"307.82\" cy=\"88.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311.82\" y=\"78.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"269.12\" cy=\"105.94\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"280.12\" y=\"111.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">O</text><circle cx=\"247.37\" cy=\"115.69\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"227.37\" y=\"109.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
        "caption": "结论①②④：$\\triangle ADG\\sim\\triangle ABE$ 且 $BE\\perp DG$，连辅助线求 $DE^2+BG^2$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ADG$ 及等角标记 $\\angle ADG=\\angle ABE$、交点 $H$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABE$，与 $\\triangle ADG$ 相似"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $DE$、$BG$ 及点 $O$ 处直角符号"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "矩形对角线 $BD$、$EG$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 258.82\"><polygon points=\"253.6,203.25 253.6,52.21 369.87,136.12\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"253.6,203.25 52.21,203.25 369.87,136.12\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"253.6,203.25 253.6,52.21 52.21,52.21 52.21,203.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"253.6\" y1=\"203.25\" x2=\"369.87\" y2=\"136.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"253.6\" y1=\"52.21\" x2=\"369.87\" y2=\"136.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.21\" y1=\"203.25\" x2=\"369.87\" y2=\"136.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"253.6\" y1=\"203.25\" x2=\"369.87\" y2=\"203.25\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.87\" y1=\"136.12\" x2=\"253.6\" y2=\"136.12\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.87\" y1=\"136.12\" x2=\"369.87\" y2=\"203.25\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"253.6,145.12 262.6,145.12 262.6,136.12\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"360.87,203.25 360.87,194.25 369.87,194.25\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M253.6,181.25 A22,22 0 0,1 272.65,192.25\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"273.74\" y=\"177.24\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">60°</text><circle cx=\"253.6\" cy=\"203.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.6\" y=\"220.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"253.6\" cy=\"52.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"249.6\" y=\"42.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"52.21\" cy=\"52.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.21\" y=\"46.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"52.21\" cy=\"203.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.21\" y=\"217.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"369.87\" cy=\"136.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"377.87\" y=\"140.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"253.6\" cy=\"136.12\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"231.6\" y=\"141.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"369.87\" cy=\"203.25\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"374.87\" y=\"219.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>",
        "caption": "结论③：当 $\\angle BAG=60^\\circ$ 时作高 $GM\\perp AB$、$GN\\perp$ 直线 $AD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "垂线 $GM$、$GN$ 及 $DA$ 的延长线 $AN$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ABG$ 及 $\\angle BAG=60^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ADG$"
          }
        ]
      }
    ],
    "check": "取特殊旋转位置检验①④：将矩形 $AEFG$ 旋转到边 $AG$ 落在边 $AB$ 上、边 $AE$ 落在 $DA$ 的延长线上。此时 $DG=\\sqrt{AD^2+AG^2}=\\sqrt{12^2+8^2}=4\\sqrt{13}$，$BE=\\sqrt{AB^2+AE^2}=\\sqrt{9^2+6^2}=3\\sqrt{13}$，满足 $3DG=4BE$（①错）；同时 $DE=DA+AE=12+6=18$，$BG=AB-AG=9-8=1$，$DE^2+BG^2=18^2+1^2=325$（④错），与一般结论一致。",
    "pitfalls": [
      "算结论④时，只记住对角线垂直有定值，但把 $225+100=325$ 错算或误看成 $315$，导致错选 B。",
      "算结论①时，把相似比 $\\dfrac{4}{3}$ 写错成 $3$ 或把 $3DG=4BE$ 看成 $3BE=DG$。"
    ],
    "summary": "共顶点相似矩形旋转问题：先证手拉手相似得线段比与垂直，再借助垂直把动线段平方和转化为定对角线平方和。"
  },
  "11": {
    "answer": "$\\frac{1}{3}$",
    "knowledge": [
      {
        "name": "相似三角形周长的比等于相似比",
        "content": "两个三角形相似时，它们的周长之比等于对应边的比（相似比）。看到分子和分母分别是两个三角形的三边之和时，直接转化为求相似比。"
      }
    ],
    "keys": [
      {
        "q": "$DE\\parallel BC$",
        "m": "平行于三角形一边的直线截其他两边，构成的 $\\triangle ADE$ 与 $\\triangle ABC$ 相似。",
        "at": [
          [
            1,
            "$\\because DE\\parallel BC$"
          ]
        ]
      },
      {
        "q": "$\\frac{AD}{AB}=\\frac{1}{3}$",
        "m": "$AD$ 与 $AB$ 是一组对应边，所以 $\\triangle ADE$ 与 $\\triangle ABC$ 的相似比就是 $\\dfrac{1}{3}$。",
        "at": [
          [
            2,
            "$\\because\\dfrac{AD}{AB}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{AD+DE+AE}{AB+BC+AC}=$",
        "m": "分子是 $\\triangle ADE$ 的周长，分母是 $\\triangle ABC$ 的周长，求的就是两个三角形的周长之比。"
      }
    ],
    "idea": "先由 $DE\\parallel BC$ 证明 $\\triangle ADE\\sim\\triangle ABC$，再利用相似三角形周长的比等于相似比直接得出结果。",
    "steps": [
      {
        "title": "证明 $\\triangle ADE\\sim\\triangle ABC$",
        "work": [
          "$\\because DE\\parallel BC$",
          "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
          "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "先确认两个三角形相似，才能用相似三角形的周长比性质。"
      },
      {
        "title": "用周长比等于相似比求值",
        "work": [
          "$\\because\\triangle ADE\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{AD+DE+AE}{AB+BC+AC}=\\dfrac{AD}{AB}$（相似三角形周长的比等于相似比）",
          "$\\because\\dfrac{AD}{AB}=\\dfrac{1}{3}$",
          "$\\therefore\\dfrac{AD+DE+AE}{AB+BC+AC}=\\dfrac{1}{3}$"
        ],
        "why": "$AD+DE+AE$ 是 $\\triangle ADE$ 的周长，$AB+BC+AC$ 是 $\\triangle ABC$ 的周长。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore\\dfrac{AD+DE+AE}{AB+BC+AC}=\\dfrac{1}{3}$"
    ],
    "pitfalls": [
      "把周长比当成面积比，误把相似比平方填成 $\\dfrac{1}{9}$；周长比等于相似比，面积比才等于相似比的平方。"
    ],
    "summary": "看到两个三角形三边之和的比，就是求周长比，先证相似，再直接等于相似比。"
  },
  "12": {
    "answer": "公平",
    "knowledge": [
      {
        "name": "判断游戏是否公平",
        "content": "用列表法或画树状图法分别求出双方获胜的概率；如果双方获胜的概率相等，游戏公平，否则不公平。"
      }
    ],
    "keys": [
      {
        "q": "同时掷两枚完全相同硬币",
        "m": "把两枚硬币区分成第 1 枚和第 2 枚，每枚都有“正”“反”两种结果，共有 $2\\times 2=4$ 种等可能结果。",
        "at": [
          [
            1,
            "共有 $4$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "两枚硬币朝上的面不同，则甲班优先选择场地；否则乙班优先选择场地",
        "m": "分别数出“朝上面不同”和“朝上面相同”的结果数，算出甲、乙两班优先的概率。",
        "at": [
          [
            2,
            "朝上的面不同的有 $2$ 种"
          ],
          [
            2,
            "朝上的面相同的有 $2$ 种"
          ]
        ]
      },
      {
        "goal": true,
        "q": "对两个班级",
        "m": "比较两个概率是否相等，相等就填“公平”。"
      }
    ],
    "idea": "列表写出同时掷两枚硬币的全部 $4$ 种等可能结果，分别算出甲班和乙班优先选择场地的概率并比较。",
    "steps": [
      {
        "title": "列表列出所有等可能结果",
        "work": [
          "把两枚硬币分别记为第 1 枚和第 2 枚，列表（见图解表格）可得全部结果为：",
          "（正，正）、（正，反）、（反，正）、（反，反），共有 $4$ 种等可能的结果"
        ],
        "why": "两枚硬币虽然完全相同，但各自独立落地，必须把（正，反）和（反，正）算作两种不同的等可能结果。"
      },
      {
        "title": "分别计算两班优先的概率并比较",
        "work": [
          "由表格看出，朝上的面不同的有 $2$ 种（红色底纹格：（正，反）、（反，正）），朝上的面相同的有 $2$ 种（蓝色底纹格：（正，正）、（反，反））",
          "$\\therefore P(\\text{甲班优先})=\\dfrac{2}{4}=\\dfrac{1}{2}$，$P(\\text{乙班优先})=\\dfrac{2}{4}=\\dfrac{1}{2}$（等可能事件的概率公式）",
          "$\\because P(\\text{甲班优先})=P(\\text{乙班优先})$",
          "$\\therefore$ 这种选择场地的方法对两个班级公平"
        ],
        "why": "只有两班优先的概率完全相等，规则才公平。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 这种选择场地的方法对两个班级公平"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 170\"><rect x=\"16\" y=\"14\" width=\"328\" height=\"44\" fill=\"#f3f4f6\" stroke=\"none\"/><rect x=\"16\" y=\"58\" width=\"86\" height=\"98\" fill=\"#f3f4f6\" stroke=\"none\"/><rect x=\"102.0\" y=\"58.0\" width=\"121.0\" height=\"49.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><rect x=\"223.0\" y=\"58.0\" width=\"121.0\" height=\"49.0\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"102.0\" y=\"107.0\" width=\"121.0\" height=\"49.0\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"223.0\" y=\"107.0\" width=\"121.0\" height=\"49.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><rect x=\"16\" y=\"14\" width=\"328\" height=\"142\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"16\" y1=\"14\" x2=\"102\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"102.0\" y1=\"14\" x2=\"102.0\" y2=\"156\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"223.0\" y1=\"14\" x2=\"223.0\" y2=\"156\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"58.0\" x2=\"344\" y2=\"58.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"16\" y1=\"107.0\" x2=\"344\" y2=\"107.0\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"74.5\" y=\"31.6\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"middle\">第2枚</text><text x=\"41.8\" y=\"51.0\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"middle\">第1枚</text><text x=\"162.5\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">正</text><text x=\"59.0\" y=\"87.5\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">正</text><text x=\"283.5\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">反</text><text x=\"59.0\" y=\"136.5\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">反</text><text x=\"162.5\" y=\"87.5\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#2563eb\" text-anchor=\"middle\">(正，正)</text><text x=\"283.5\" y=\"87.5\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(正，反)</text><text x=\"162.5\" y=\"136.5\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(反，正)</text><text x=\"283.5\" y=\"136.5\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#2563eb\" text-anchor=\"middle\">(反，反)</text></svg>",
        "caption": "同时掷两枚硬币的全部 $4$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "朝上面不同（甲班优先），共 $2$ 种"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "朝上面相同（乙班优先），共 $2$ 种"
          }
        ]
      }
    ],
    "pitfalls": [
      "把两枚硬币的结果错数成“两正、两反、一正一反” $3$ 种等可能结果，会误以为甲班概率是 $\\dfrac{1}{3}$、乙班是 $\\dfrac{2}{3}$ 而错填“不公平”。"
    ],
    "summary": "同时掷两枚硬币共 $4$ 种等可能结果，其中“一正一反”占 $2$ 种，判断游戏公平必须先列出等可能结果再算概率。"
  },
  "13": {
    "answer": "8",
    "knowledge": [
      {
        "name": "“一线三垂直”相似模型",
        "content": "同一条直线上依次有三个直角（本题中 $\\angle B=\\angle ADE=\\angle ECD=90^\\circ$）时，借助平角与互余角可以推出两个直角三角形的锐角相等，从而由“两角分别相等”证得两个直角三角形相似。"
      },
      {
        "name": "勾股定理",
        "content": "在直角三角形中，两条直角边的平方和等于斜边的平方。不需要先开方求边长，直接把直角边的平方代入就能算斜边的平方。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle B=90^\\circ$",
        "m": "$\\triangle ABD$ 是直角三角形，两个锐角 $\\angle BAD$ 与 $\\angle ADB$ 互余。",
        "at": [
          [
            1,
            "$\\because\\angle B=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$CE\\perp BC$ 于点 $C$",
        "m": "得到 $\\angle ECD=90^\\circ$，与 $\\angle B$ 相等。",
        "at": [
          [
            1,
            "$\\because CE\\perp BC$"
          ]
        ]
      },
      {
        "q": "$\\angle ADE=90^\\circ$",
        "m": "一方面让 $\\angle ADB$ 与 $\\angle CDE$ 互余，从而推出 $\\angle BAD=\\angle CDE$；另一方面让 $\\triangle ADE$ 成为直角三角形，最后能用勾股定理求 $AE$。",
        "at": [
          [
            1,
            "$\\because\\angle ADE=90^\\circ$"
          ],
          [
            3,
            "$\\because\\angle ADE=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$AD$ 是 $\\triangle ABC$ 的中线",
        "m": "点 $D$ 是 $BC$ 的中点，所以 $BD=DC$，代入比例式就能直接求出 $BD^2$。",
        "at": [
          [
            2,
            "$\\because AD$ 是 $\\triangle ABC$ 的中线"
          ]
        ]
      },
      {
        "q": "$AB=3$",
        "m": "已知直角边 $AB=3$，代入比例式和勾股定理。",
        "at": [
          [
            2,
            "$AB=3$"
          ],
          [
            3,
            "$AD^2=AB^2+BD^2=3^2+15=9+15=24$"
          ]
        ]
      },
      {
        "q": "$CE=5$",
        "m": "已知直角边 $CE=5$，代入比例式和勾股定理。",
        "at": [
          [
            2,
            "$CE=5$"
          ],
          [
            3,
            "$DE^2=DC^2+CE^2=15+5^2=15+25=40$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AE$ 的长",
        "m": "在 $\\mathrm{Rt}\\triangle ADE$ 中求出 $AD^2$ 和 $DE^2$，相加后开方即得 $AE$。"
      }
    ],
    "idea": "利用直线上三个直角证明 $\\triangle ABD\\sim\\triangle DCE$，结合 $BD=DC$ 求出 $BD^2=15$，再用勾股定理依次求出 $AD^2$、$DE^2$ 和 $AE$。",
    "steps": [
      {
        "title": "利用“一线三垂直”证明 $\\triangle ABD\\sim\\triangle DCE$",
        "work": [
          "$\\because CE\\perp BC$",
          "$\\therefore\\angle DCE=90^\\circ$（垂直的定义）",
          "$\\because\\angle B=90^\\circ$",
          "$\\therefore\\angle B=\\angle DCE=90^\\circ$，且 $\\angle BAD+\\angle ADB=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\because\\angle ADE=90^\\circ$，点 $B$、$D$、$C$ 在同一直线上",
          "$\\therefore\\angle ADB+\\angle CDE=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "$\\therefore\\angle BAD=\\angle CDE$（同角的余角相等）",
          "$\\therefore\\triangle ABD\\sim\\triangle DCE$（两角分别相等的两个三角形相似）"
        ],
        "why": "在直线 $BC$ 上有 $\\angle B$、$\\angle ADE$、$\\angle DCE$ 三个直角，这就是典型的“一线三垂直”模型，能马上证出左右两个直角三角形相似。"
      },
      {
        "title": "由相似和中线性质求出 $BD^2$",
        "work": [
          "$\\because\\triangle ABD\\sim\\triangle DCE$",
          "$\\therefore\\dfrac{AB}{DC}=\\dfrac{BD}{CE}$（相似三角形的对应边成比例）",
          "$\\because AD$ 是 $\\triangle ABC$ 的中线",
          "$\\therefore BD=DC$（三角形中线的定义）",
          "$\\therefore\\dfrac{3}{BD}=\\dfrac{BD}{5}$（代入 $AB=3$，$CE=5$，并把 $DC$ 换成 $BD$）",
          "$\\therefore BD^2=3\\times 5=15$（交叉相乘）"
        ],
        "why": "要求 $AE$ 只需知道 $AD^2$ 和 $DE^2$，所以求出 $BD^2=DC^2=15$ 就够了，不需要带着根号 $\\sqrt{15}$ 去算。"
      },
      {
        "title": "连续用勾股定理求 $AE$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABD$ 中，$AD^2=AB^2+BD^2=3^2+15=9+15=24$（勾股定理）",
          "在 $\\mathrm{Rt}\\triangle DCE$ 中，$DE^2=DC^2+CE^2=15+5^2=15+25=40$（勾股定理）",
          "在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\because\\angle ADE=90^\\circ$",
          "$\\therefore AE^2=AD^2+DE^2=24+40=64$（勾股定理）",
          "$\\because AE>0$",
          "$\\therefore AE=8$"
        ],
        "why": "把 $AD^2=24$ 和 $DE^2=40$ 直接相加得 $64$，正好是 $8$ 的平方。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore AE=8$"
    ],
    "check": "换一种几何方法验算：延长 $AD$ 交 $EC$ 的延长线于点 $F$。因 $\\angle B=\\angle DCF=90^\\circ$、$BD=CD$、$\\angle ADB=\\angle FDC$，得 $\\triangle ABD\\cong\\triangle FCD$（ASA），所以 $CF=AB=3$ 且 $AD=DF$。又因 $\\angle ADE=90^\\circ$，$DE$ 垂直平分 $AF$，因此 $AE=EF=CE+CF=5+3=8$，结果完全一致。",
    "pitfalls": [
      "把相似对应关系写反，列成 $\\dfrac{AB}{CE}=\\dfrac{BD}{DC}=1$，这与 $AB=3\\neq CE=5$ 矛盾；$\\angle BAD=\\angle CDE$，所以 $AB$ 对应的是 $DC$，不是 $CE$。"
    ],
    "summary": "同一直线上出现三个直角时，用“同角的余角相等”证两侧直角三角形相似，再结合勾股定理直接用平方值计算。"
  },
  "14": {
    "answer": "$\\frac{\\sqrt{3}}{3}$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形的两组边对应成比例，并且这两组边的夹角相等，那么这两个三角形相似。当题干给出共角三角形中三条共线或共顶点线段的数量关系时，常把它们用同一个字母表示出来，检查夹角两边的比值是否相等。"
      }
    ],
    "keys": [
      {
        "q": "$BC=\\sqrt{3}AB=3BD$",
        "m": "把三条线段都用 $BD$ 表示：设 $BD=k$，则 $BC=3k$、$AB=\\sqrt{3}k$，马上能算出 $\\dfrac{BD}{BA}$ 和 $\\dfrac{BA}{BC}$。",
        "at": [
          [
            1,
            "设 $BD=k$（$k>0$）"
          ]
        ]
      },
      {
        "q": "$D$ 为 $BC$ 上一点",
        "m": "$\\triangle BDA$ 和 $\\triangle BAC$ 共用同一个角 $\\angle B$。",
        "at": [
          [
            2,
            "又 $\\because\\angle B=\\angle B$（公共角）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AD:AC$ 的值",
        "m": "$AD$ 和 $AC$ 正是 $\\triangle BDA$ 和 $\\triangle BAC$ 的对应边，求出相似比就得到答案。"
      }
    ],
    "idea": "用同一个字母 $k$ 表示 $BD$、$AB$、$BC$，发现 $\\dfrac{BD}{BA}=\\dfrac{BA}{BC}=\\dfrac{\\sqrt{3}}{3}$，再结合公共角 $\\angle B$ 证明 $\\triangle BDA\\sim\\triangle BAC$，从而得出 $AD:AC$。",
    "steps": [
      {
        "title": "用参数 $k$ 表示三条线段，求夹角两边的比",
        "work": [
          "由 $BC=\\sqrt{3}AB=3BD$，设 $BD=k$（$k>0$）",
          "则 $BC=3k$，$\\sqrt{3}AB=3k$",
          "$\\therefore AB=\\dfrac{3k}{\\sqrt{3}}=\\sqrt{3}k$（分子、分母都乘 $\\sqrt{3}$ 化简）",
          "$\\therefore\\dfrac{BD}{BA}=\\dfrac{k}{\\sqrt{3}k}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$",
          "$\\dfrac{BA}{BC}=\\dfrac{\\sqrt{3}k}{3k}=\\dfrac{\\sqrt{3}}{3}$",
          "$\\therefore\\dfrac{BD}{BA}=\\dfrac{BA}{BC}$"
        ],
        "why": "连等式里三个量混在一起不容易看清比例，设最短的 $BD=k$ 后，三条边长一目了然。"
      },
      {
        "title": "证明 $\\triangle BDA\\sim\\triangle BAC$，求 $AD:AC$",
        "work": [
          "在 $\\triangle BDA$ 和 $\\triangle BAC$ 中，$\\because\\dfrac{BD}{BA}=\\dfrac{BA}{BC}$",
          "又 $\\because\\angle B=\\angle B$（公共角）",
          "$\\therefore\\triangle BDA\\sim\\triangle BAC$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{AD}{AC}=\\dfrac{BA}{BC}=\\dfrac{\\sqrt{3}}{3}$（相似三角形的对应边成比例）",
          "$\\therefore AD:AC$ 的值为 $\\dfrac{\\sqrt{3}}{3}$"
        ],
        "why": "顶点对应顺序是 $B$ 对 $B$、$D$ 对 $A$、$A$ 对 $C$，所以 $AD$ 恰好对应 $AC$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AD:AC$ 的值为 $\\dfrac{\\sqrt{3}}{3}$"
    ],
    "pitfalls": [
      "把 $AD:AC$ 错当成 $BD:BC=1:3$；$BD$ 对应的不是 $BC$，而是 $BA$，相似比是 $\\dfrac{BD}{BA}=\\dfrac{\\sqrt{3}}{3}$。",
      "计算 $\\dfrac{1}{\\sqrt{3}}$ 后忘记分母有理化，写最简结果应化成 $\\dfrac{\\sqrt{3}}{3}$。"
    ],
    "summary": "看到一条公共边夹在另外两条边之间的连等式（如 $AB^2=BD\\cdot BC$），就想到“母子相似”模型，用公共角加两边成比例证相似。"
  },
  "15": {
    "answer": "$(1,4)$ 或 $(3,4)$",
    "knowledge": [
      {
        "name": "相似直角三角形的分类构造",
        "content": "两个直角三角形相似时，直角顶点的位置和已知线段所充当的角色（较短直角边、较长直角边或斜边）都可能不同，必须按已知线段对应的角色逐一分类讨论，不能漏解，也要把不符合范围或全等的情况舍去。"
      }
    ],
    "keys": [
      {
        "q": "$4\\times 4$ 的正方形方格",
        "m": "格点 $P$ 的横、纵坐标都必须是 $0$～$4$ 之间的整数。",
        "at": [
          [
            2,
            "点 $P_1(1,4)$ 和点 $P_2(3,4)$ 都在 $4\\times 4$ 网格内"
          ]
        ]
      },
      {
        "q": "$A(1,0)$、$B(3,0)$、$C(1,1)$",
        "src": "题图",
        "m": "$\\triangle ABC$ 是以 $\\angle CAB=90^\\circ$ 为直角的直角三角形，两条直角边 $AC=1$、$AB=2$，斜边 $BC=\\sqrt{5}$。",
        "at": [
          [
            1,
            "由题图读出 $A(1,0)$，$B(3,0)$，$C(1,1)$"
          ]
        ]
      },
      {
        "q": "相似（全等除外）",
        "m": "不能与 $\\triangle ABC$ 全等，所以相似比不能等于 $1$，且题干没用“$\\sim$”固定顶点顺序，必须分情况讨论。",
        "at": [
          [
            2,
            "① 若 $AB$ 对应较长直角边 $AB$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "格点 $P$ 的坐标",
        "m": "把所有符合条件的格点坐标全部写出来。"
      }
    ],
    "idea": "先从网格读出 $\\triangle ABC$ 是两条直角边为 $1$ 和 $2$ 的直角三角形；再把定线段 $AB=2$ 分别当作新三角形的较长直角边、较短直角边和斜边，分三种情况在 $4\\times 4$ 网格内找出全部格点 $P$。",
    "steps": [
      {
        "title": "确定 $\\triangle ABC$ 的形状与三边长",
        "work": [
          "由题图读出 $A(1,0)$，$B(3,0)$，$C(1,1)$",
          "$\\because$ 点 $A$ 与点 $B$ 在 $x$ 轴上，点 $C$ 在点 $A$ 正上方",
          "$\\therefore\\angle CAB=90^\\circ$，$AC=1$，$AB=3-1=2$",
          "$BC=\\sqrt{AC^2+AB^2}=\\sqrt{1^2+2^2}=\\sqrt{5}$（勾股定理）",
          "$\\therefore\\triangle ABC$ 是两条直角边之比为 $1:2$ 的直角三角形（图中橙色填充三角形）"
        ],
        "why": "任何与 $\\triangle ABC$ 相似的三角形都必须是两条直角边之比为 $1:2$ 的直角三角形。"
      },
      {
        "title": "按定线段 $AB=2$ 的角色分三种情况找格点 $P$",
        "work": [
          "① 若 $AB$ 对应较长直角边 $AB$，则相似比为 $\\dfrac{2}{2}=1$，此时所得三角形与 $\\triangle ABC$ 全等，不符合“全等除外”，舍去",
          "② 若 $AB$ 对应较短直角边 $AC$（长 $1$），则相似比为 $\\dfrac{2}{1}=2$，直角在点 $A$ 或点 $B$ 处，另一条较长直角边长为 $2\\times 2=4$",
          "当 $\\angle BAP=90^\\circ$ 且 $AP=4$ 时，从 $A(1,0)$ 向上数 $4$ 格得 $P_1(1,4)$（图中红色虚线构成的 $\\triangle P_1AB$，满足 $\\triangle BAP_1\\sim\\triangle CAB$）",
          "当 $\\angle ABP=90^\\circ$ 且 $BP=4$ 时，从 $B(3,0)$ 向上数 $4$ 格得 $P_2(3,4)$（图中蓝色虚线构成的 $\\triangle P_2AB$，满足 $\\triangle ABP_2\\sim\\triangle CAB$）",
          "点 $P_1(1,4)$ 和点 $P_2(3,4)$ 都在 $4\\times 4$ 网格内，符合条件",
          "③ 若 $AB$ 对应斜边 $BC$（长 $\\sqrt{5}$），则 $\\angle APB=90^\\circ$，点 $P$ 到 $AB$ 中点 $(2,0)$ 的距离必须等于 $\\dfrac{1}{2}AB=1$（直角三角形斜边上的中线等于斜边的一半）；网格内距 $(2,0)$ 为 $1$ 且不在 $x$ 轴上的格点只有 $(2,1)$，但点 $(2,1)$ 使 $PA=PB=\\sqrt{2}$，直角边之比为 $1:1\\neq 1:2$，不相似，舍去",
          "综上，格点 $P$ 的坐标是 $(1,4)$ 或 $(3,4)$"
        ],
        "why": "$AB=2$ 是唯一固定的边，按 $AB$ 充当较长直角边、较短直角边还是斜边分成三类，能保证不重不漏。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "综上，格点 $P$ 的坐标是 $(1,4)$ 或 $(3,4)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><polygon points=\"124,316 244,316 124,256\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"124,316 244,316 124,76\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"124,316 244,316 244,76\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"124\" y1=\"316\" x2=\"124\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"256\" x2=\"304\" y2=\"256\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"184\" y1=\"316\" x2=\"184\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"196\" x2=\"304\" y2=\"196\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244\" y1=\"316\" x2=\"244\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"136\" x2=\"304\" y2=\"136\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"304\" y1=\"316\" x2=\"304\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64\" y1=\"76\" x2=\"304\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"316\" x2=\"358\" y2=\"316\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"64\" y1=\"358\" x2=\"64\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,316 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M64,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"124\" y1=\"313\" x2=\"124\" y2=\"319\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61\" y1=\"256\" x2=\"67\" y2=\"256\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"313\" x2=\"184\" y2=\"319\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61\" y1=\"196\" x2=\"67\" y2=\"196\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"244\" y1=\"313\" x2=\"244\" y2=\"319\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61\" y1=\"136\" x2=\"67\" y2=\"136\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"304\" y1=\"313\" x2=\"304\" y2=\"319\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"61\" y1=\"76\" x2=\"67\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polygon points=\"124,316 244,316 124,256\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124\" y1=\"316\" x2=\"124\" y2=\"76\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244\" y1=\"316\" x2=\"124\" y2=\"76\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244\" y1=\"316\" x2=\"244\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124\" y1=\"316\" x2=\"244\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"334\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"72\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"50\" y=\"332\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"120\" y=\"332\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"46\" y=\"260\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"180\" y=\"332\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"46\" y=\"200\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"240\" y=\"332\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"46\" y=\"140\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"300\" y=\"332\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"46\" y=\"80\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><polyline points=\"132,316 132,308 124,308\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"236,316 236,308 244,308\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"124\" cy=\"316\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"109\" y=\"310\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"244\" cy=\"316\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"251\" y=\"310\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"124\" cy=\"256\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"108\" y=\"251\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"124\" cy=\"76\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"100\" y=\"72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"244\" cy=\"76\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"252\" y=\"72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "$4\\times 4$ 网格中满足相似（非全等）条件的两个格点 $P_1(1,4)$ 和 $P_2(3,4)$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "原三角形 $\\triangle ABC$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "直角在 $A$ 处的 $\\triangle P_1AB$，$P_1(1,4)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "直角在 $B$ 处的 $\\triangle P_2AB$，$P_2(3,4)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "只想到直角在点 $A$ 处的 $P_1(1,4)$，漏掉对称位置的 $P_2(3,4)$。",
      "忘记“全等除外”的条件，把 $(3,1)$ 也写进答案。"
    ],
    "summary": "网格中找格点构相似三角形：先定原三角形形状，再按固定线段对应的三种角色（短边、长边、斜边）逐一讨论，并验证是否在网格内且不全等。"
  },
  "16": {
    "answer": "$\\frac{6}{5}$",
    "knowledge": [
      {
        "name": "同一平面内垂直于同一直线的两直线平行",
        "content": "若两条直线都垂直于第三条直线，则这两条直线互相平行。图中出现三条垂线都垂直于同一底边 $CB$ 时，立刻得到三条线段互相平行，进而引出“8 字形”和“A 字形”相似。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$",
        "m": "$AC\\perp CB$，与后面两条垂线平行。",
        "at": [
          [
            1,
            "$\\because\\angle ACB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$BD\\perp CB$",
        "m": "推出 $BD\\parallel AC$，和 $AB$、$CD$ 围出“8 字形”相似 $\\triangle AMC\\sim\\triangle BMD$。",
        "at": [
          [
            1,
            "$BD\\perp CB$"
          ]
        ]
      },
      {
        "q": "$MN\\perp CB$",
        "m": "推出 $MN\\parallel AC$，在 $\\triangle ABC$ 中构成“A 字形”相似 $\\triangle BMN\\sim\\triangle BAC$。",
        "at": [
          [
            1,
            "$MN\\perp CB$"
          ]
        ]
      },
      {
        "q": "$BD=3$",
        "m": "与 $AC=2$ 一起确定 $AM:BM=2:3$。",
        "at": [
          [
            2,
            "$BD=3$"
          ]
        ]
      },
      {
        "q": "$AC=2$",
        "m": "既用来求相似比 $2:3$，又用来在第二步算出 $MN$。",
        "at": [
          [
            2,
            "$AC=2$"
          ],
          [
            3,
            "代入 $AC=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$MN$ 的长",
        "m": "先求 $BM:BA$，再用 $\\triangle BMN\\sim\\triangle BAC$ 求出 $MN$。"
      }
    ],
    "idea": "先由三条线段都垂直于 $CB$ 得 $AC\\parallel MN\\parallel BD$；再用 $AC\\parallel BD$ 求出 $AM:BM=2:3$，进而得到 $BM:BA=3:5$；最后用 $MN\\parallel AC$ 求出 $MN$。",
    "steps": [
      {
        "title": "由垂直关系得出三条线段互相平行",
        "work": [
          "$\\because\\angle ACB=90^\\circ$，$\\therefore AC\\perp CB$（垂直的定义）",
          "已知 $MN\\perp CB$，$BD\\perp CB$",
          "$\\therefore AC\\parallel MN\\parallel BD$（在同一平面内，垂直于同一条直线的两条直线互相平行）"
        ],
        "why": "题目没有直接说平行，但给了三个直角都在底边 $CB$ 上，转化成平行线后就能用相似。"
      },
      {
        "title": "由“8 字形”相似求 $BM:BA$",
        "work": [
          "$\\because AC\\parallel BD$",
          "$\\therefore\\angle MAC=\\angle MBD$，$\\angle MCA=\\angle MDB$（两直线平行，内错角相等）",
          "$\\therefore\\triangle AMC\\sim\\triangle BMD$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AM}{BM}=\\dfrac{AC}{BD}=\\dfrac{2}{3}$（相似三角形的对应边成比例，代入 $AC=2$，$BD=3$）",
          "设 $AM=2k$，$BM=3k$（$k>0$），则 $BA=AM+BM=2k+3k=5k$",
          "$\\therefore\\dfrac{BM}{BA}=\\dfrac{3k}{5k}=\\dfrac{3}{5}$"
        ],
        "why": "$M$ 在线段 $AB$ 上，先用 $AC$ 和 $BD$ 求出点 $M$ 分 $AB$ 的比，就能把已知比传到 $\\triangle ABC$ 里。"
      },
      {
        "title": "由“A 字形”相似求 $MN$",
        "work": [
          "$\\because MN\\parallel AC$",
          "$\\therefore\\angle BMN=\\angle BAC$，$\\angle BNM=\\angle BCA$（两直线平行，同位角相等）",
          "$\\therefore\\triangle BMN\\sim\\triangle BAC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{MN}{AC}=\\dfrac{BM}{BA}=\\dfrac{3}{5}$（相似三角形的对应边成比例）",
          "$\\dfrac{MN}{2}=\\dfrac{3}{5}$（代入 $AC=2$）",
          "$MN=\\dfrac{6}{5}$（两边都乘 $2$）"
        ],
        "why": "此时 $\\triangle BMN$ 与 $\\triangle BAC$ 的相似比 $\\dfrac{BM}{BA}=\\dfrac{3}{5}$ 已经知道，代入 $AC=2$ 一步即可算出 $MN$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$MN=\\dfrac{6}{5}$"
    ],
    "check": "用倒数关系验算：由 $MN\\parallel AC$ 得 $\\dfrac{MN}{AC}=\\dfrac{BN}{BC}$，由 $MN\\parallel BD$ 得 $\\dfrac{MN}{BD}=\\dfrac{CN}{BC}$，两式相加得 $\\dfrac{MN}{2}+\\dfrac{MN}{3}=\\dfrac{BN+CN}{BC}=1$，即 $\\dfrac{5}{6}MN=1$，同样解得 $MN=\\dfrac{6}{5}$。",
    "pitfalls": [
      "把 $AM:BM=2:3$ 直接当成 $MN:AC=2:3$，忘记 $MN:AC$ 等于 $BM:BA=3:5$，而不是 $AM:BM$。"
    ],
    "summary": "三平行线夹交叉线段（梯形对角线交点模型）：先由“8 字形”求出对角线两段之比，再用“A 字形”求中间平行线段，也可直接用 $\\dfrac{1}{MN}=\\dfrac{1}{AC}+\\dfrac{1}{BD}$ 检验。"
  },
  "17": {
    "answer": "$2$ 或 $\\frac{16}{3}$ 或 $3$",
    "knowledge": [
      {
        "name": "过三角形边上一点作直线截出相似三角形的分类讨论",
        "content": "过边 $BC$ 上一点 $D$ 作直线交另一边于点 $P$，点 $P$ 可能在边 $AC$ 上（与 $\\triangle ABC$ 共角 $\\angle C$），也可能在边 $AB$ 上（与 $\\triangle ABC$ 共角 $\\angle B$）；每种共角位置又按平行截法（同位角相等）和反平行截法（斜截使另两角互换对应）分为两种对应方式，共 $4$ 种可能，且必须检验交点 $P$ 是否落在线段上（不能超出顶点）。"
      }
    ],
    "keys": [
      {
        "q": "$AB=6$，$AC=8$，$BC=12$",
        "m": "三边长全不相等，说明三个内角各不相等；交点 $P$ 必须满足 $0<CP\\le 8$（在 $AC$ 上）或 $0<BP\\le 6$（在 $AB$ 上）。",
        "at": [
          [
            1,
            "$\\because AB=6$，$AC=8$，$BC=12$"
          ],
          [
            2,
            "$CP_1=\\dfrac{8}{3}<8$"
          ],
          [
            3,
            "$BP=16>6$"
          ]
        ]
      },
      {
        "q": "$D$ 是 $BC$ 边上一点，$CD=4$",
        "m": "由此立刻算出 $BD=12-4=8$，分出来的三角形不是以 $CD=4$ 为边就是以 $BD=8$ 为边。",
        "at": [
          [
            1,
            "$\\therefore BD=BC-CD=12-4=8$"
          ]
        ]
      },
      {
        "q": "与 $\\triangle ABC$ 另一边的交点为点 $P$",
        "m": "“另一边”可以是 $AC$，也可以是 $AB$，而且交点 $P$ 必须在线段上，超出线段要舍去。",
        "at": [
          [
            2,
            "当点 $P$ 在边 $AC$ 上时"
          ],
          [
            3,
            "当点 $P$ 在边 $AB$ 上时"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$DP$ 的长",
        "m": "把所有合法情况算出的 $DP$ 全部列出。"
      }
    ],
    "idea": "先算出 $BD=8$，再分“点 $P$ 在边 $AC$ 上”和“点 $P$ 在边 $AB$ 上”两大类，每类按两种顶点对应顺序分别算出交点位置和 $DP$，舍去超出边长的那种情况。",
    "steps": [
      {
        "title": "先算 $BD$，确定分类框架",
        "work": [
          "$\\because BC=12$，$CD=4$，点 $D$ 在边 $BC$ 上",
          "$\\therefore BD=BC-CD=12-4=8$",
          "$\\because AB=6$，$AC=8$，$BC=12$，三边各不相等，$\\therefore\\angle A$、$\\angle B$、$\\angle C$ 互不相等（在同一个三角形中，边不相等则所对的角也不相等）",
          "直线 $l$ 过点 $D$ 交另一边于点 $P$，点 $P$ 可以在边 $AC$ 上（所分三角形为 $\\triangle CDP$，与 $\\triangle ABC$ 共角 $\\angle C$），也可以在边 $AB$ 上（所分三角形为 $\\triangle BDP$，与 $\\triangle ABC$ 共角 $\\angle B$）"
        ],
        "why": "先定清楚点 $P$ 在哪条边上，再看共角三角形的两种对应方式，就不会漏掉任何一条直线。"
      },
      {
        "title": "当点 $P$ 在边 $AC$ 上时，分两种对应求 $DP$",
        "work": [
          "当点 $P$ 在边 $AC$ 上时，$\\triangle CDP$ 与 $\\triangle ABC$ 有公共角 $\\angle C$，因为三内角互不相等，$\\angle C$ 只能对应 $\\angle C$",
          "① 当 $\\triangle CDP_1\\sim\\triangle CBA$ 时（此时 $DP_1\\parallel AB$，图中红色虚线）：",
          "$\\dfrac{CP_1}{CA}=\\dfrac{DP_1}{BA}=\\dfrac{CD}{CB}$（相似三角形的对应边成比例）",
          "代入 $CA=8$，$BA=6$，$CD=4$，$CB=12$，得 $\\dfrac{CP_1}{8}=\\dfrac{DP_1}{6}=\\dfrac{4}{12}=\\dfrac{1}{3}$",
          "解得 $CP_1=\\dfrac{8}{3}<8$（点 $P_1$ 在边 $AC$ 上，符合条件），$DP_1=6\\times\\dfrac{1}{3}=2$",
          "② 当 $\\triangle CDP_2\\sim\\triangle CAB$ 时（此时 $\\angle CDP_2=\\angle A$，图中蓝色虚线）：",
          "$\\dfrac{CP_2}{CB}=\\dfrac{DP_2}{AB}=\\dfrac{CD}{CA}$（相似三角形的对应边成比例）",
          "代入 $CB=12$，$AB=6$，$CD=4$，$CA=8$，得 $\\dfrac{CP_2}{12}=\\dfrac{DP_2}{6}=\\dfrac{4}{8}=\\dfrac{1}{2}$",
          "解得 $CP_2=6<8$（点 $P_2$ 在边 $AC$ 上，符合条件），$DP_2=6\\times\\dfrac{1}{2}=3$"
        ],
        "why": "每算出一种对应，不仅要算 $DP$，还必须算 $CP$ 并检查是否小于或等于 $AC=8$，确保交点真的落在边 $AC$ 上。"
      },
      {
        "title": "当点 $P$ 在边 $AB$ 上时，分两种对应求 $DP$",
        "work": [
          "当点 $P$ 在边 $AB$ 上时，$\\triangle BDP$ 与 $\\triangle ABC$ 有公共角 $\\angle B$，$\\angle B$ 只能对应 $\\angle B$",
          "③ 当 $\\triangle BDP_3\\sim\\triangle BCA$ 时（此时 $DP_3\\parallel AC$，图中绿色虚线）：",
          "$\\dfrac{BP_3}{BA}=\\dfrac{DP_3}{CA}=\\dfrac{BD}{BC}$（相似三角形的对应边成比例）",
          "代入 $BA=6$，$CA=8$，$BD=8$，$BC=12$，得 $\\dfrac{BP_3}{6}=\\dfrac{DP_3}{8}=\\dfrac{8}{12}=\\dfrac{2}{3}$",
          "解得 $BP_3=4<6$（点 $P_3$ 在边 $AB$ 上，符合条件），$DP_3=8\\times\\dfrac{2}{3}=\\dfrac{16}{3}$",
          "④ 当 $\\triangle BDP\\sim\\triangle BAC$ 时（此时 $\\angle BDP=\\angle A$）：",
          "$\\dfrac{BP}{BC}=\\dfrac{BD}{BA}$（相似三角形的对应边成比例）",
          "代入 $BC=12$，$BD=8$，$BA=6$，得 $\\dfrac{BP}{12}=\\dfrac{8}{6}=\\dfrac{4}{3}$，解得 $BP=16>6$",
          "因为 $BP=16$ 大于边长 $AB=6$，点 $P$ 不在边 $AB$ 上，所以这种情况舍去",
          "综上，$DP$ 的长为 $2$ 或 $\\dfrac{16}{3}$ 或 $3$"
        ],
        "why": "第④种情况虽然能列出比例式，但算出的 $BP=16$ 远远超过 $AB=6$，交点落在 $BA$ 的延长线上，不符合“与另一边的交点”，必须舍去。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "综上，$DP$ 的长为 $2$ 或 $\\dfrac{16}{3}$ 或 $3$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 218.42\"><polygon points=\"391.22,161.01 276.12,161.01 322.48,126.91\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"45.9,161.01 276.12,161.01 138.63,92.8\" fill=\"#16a34a\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"184.99,58.7 45.9,161.01 391.22,161.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.12\" y1=\"161.01\" x2=\"322.48\" y2=\"126.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.12\" y1=\"161.01\" x2=\"236.55\" y2=\"84.28\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"276.12\" y1=\"161.01\" x2=\"138.63\" y2=\"92.8\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"184.99\" cy=\"58.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.99\" y=\"47.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"45.9\" cy=\"161.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"29.9\" y=\"171.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"391.22\" cy=\"161.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"398.22\" y=\"171.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"276.12\" cy=\"161.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271.12\" y=\"179.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"322.48\" cy=\"126.91\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"329.48\" y=\"118.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"236.55\" cy=\"84.28\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"242.55\" y=\"75.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"138.63\" cy=\"92.8\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"114.63\" y=\"86.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P<tspan font-size=\"11\" dy=\"4\">3</tspan></text></svg>",
        "caption": "过点 $D$ 截出与 $\\triangle ABC$ 相似的三角形的三条合法线段",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况①：$DP_1\\parallel AB$，$DP_1=2$（$\\triangle CDP_1$ 淡红填充）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况②：$\\angle CDP_2=\\angle A$，$DP_2=3$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "情况③：$DP_3\\parallel AC$，$DP_3=\\dfrac{16}{3}$（$\\triangle BDP_3$ 淡绿填充）"
          }
        ]
      }
    ],
    "pitfalls": [
      "只画了平行于 $AB$ 和平行于 $AC$ 的两条线，漏掉了反平行（斜截）的 $DP_2=3$。",
      "第④种情况没检验 $BP=16>6$，把不存在的 $DP=\\dfrac{32}{3}$ 也填进了答案。"
    ],
    "summary": "过三角形边上一点截相似三角形：共角两边各有“平行”和“反平行”两种截法，共四种可能，算完务必检验交点是否落在线段上。"
  },
  "18": {
    "answer": "（1）$40$ 人；（2）$54^\\circ$，$C$ 级人数为 $14$ 人（补全条形图见图解 1）；（3）$3600$ 人；（4）$\\dfrac{1}{6}$",
    "knowledge": [
      {
        "name": "条形图与扇形图的综合读图",
        "content": "用“某一项的具体人数 $\\div$ 该项所占百分比”求样本总人数；某一项在扇形图中的圆心角度数 $=360^\\circ\\times$ 该项占总体的百分比。"
      },
      {
        "name": "用样本估计总体",
        "content": "总体中某类人数 $\\approx$ 总体总人数 $\\times$ 样本中该类人数所占的比例。"
      },
      {
        "name": "用列表法求不放回抽样的概率",
        "content": "从 $4$ 人中随机选 $2$ 人，属于不放回抽样，列表时划掉同一人重复出现的对角线，共有 $4\\times 3=12$ 种等可能结果。"
      }
    ],
    "keys": [
      {
        "q": "$B$ 级在条形图中为 $12$ 人，在扇形图中占 $30\\%$",
        "src": "题图",
        "m": "$B$ 级同时给出了具体人数和百分比，是求样本总人数的突破口。",
        "at": [
          [
            1,
            "由条形统计图得 $B$ 级有 $12$ 人，由扇形统计图得 $B$ 级占 $30\\%$"
          ]
        ]
      },
      {
        "q": "$A$ 级 $6$ 人、$D$ 级 $8$ 人，$C$ 级占 $35\\%$",
        "src": "题图",
        "m": "用 $A$ 级人数求 $\\angle\\alpha$，用总人数减其余三级求 $C$ 级人数，用 $D$ 级人数估计不及格人数。",
        "at": [
          [
            2,
            "$A$ 级有 $6$ 人"
          ],
          [
            2,
            "$C$ 级人数为 $40-6-12-8=14$"
          ],
          [
            3,
            "样本中 $D$ 级（不及格）有 $8$ 人"
          ]
        ]
      },
      {
        "q": "城区九年级学生有 $18000$ 人",
        "m": "用样本中不及格的比例乘 $18000$，估计全城区不及格人数。",
        "at": [
          [
            3,
            "$18000\\times\\dfrac{8}{40}=3600$"
          ]
        ]
      },
      {
        "q": "从 $4$ 位同学（分别记为甲、乙、丙、丁）中随机选择两位同学",
        "m": "不能重复选同一个人，列表共有 $12$ 种等可能结果，其中选中甲乙包含（甲，乙）和（乙，甲）两种顺序。",
        "at": [
          [
            4,
            "共有 $12$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出选中甲乙的概率",
        "m": "用选中甲乙的结果数除以总结果数 $12$。"
      }
    ],
    "idea": "第（1）问用 $B$ 级人数除以所占百分比得总人数；第（2）问用 $A$ 级比例乘 $360^\\circ$ 得 $\\angle\\alpha$，再求 $C$ 级人数并补图；第（3）问用样本 $D$ 级比例乘 $18000$；第（4）问列出 $4$ 选 $2$ 的全部 $12$ 种等可能结果求概率。",
    "steps": [
      {
        "title": "（1）求抽样测试的学生总人数",
        "work": [
          "由条形统计图得 $B$ 级有 $12$ 人，由扇形统计图得 $B$ 级占 $30\\%$",
          "本次抽样测试的学生总人数为 $12\\div 30\\%=40$（人）（总人数等于部分人数除以该部分所占百分比）"
        ],
        "why": "四个等级里只有 $B$ 级同时知道人数和百分比，所以必须从 $B$ 级入手求总数。"
      },
      {
        "title": "（2）求 $\\angle\\alpha$ 的度数与 $C$ 级人数，补全条形图",
        "work": [
          "由条形统计图得 $A$ 级有 $6$ 人",
          "$\\angle\\alpha=360^\\circ\\times\\dfrac{6}{40}=54^\\circ$（扇形圆心角等于 $360^\\circ$ 乘该部分所占比例）",
          "$C$ 级人数为 $40-6-12-8=14$（人）（也可由 $40\\times 35\\%=14$ 人验得）",
          "在条形统计图 $C$ 级位置画高为 $14$ 的长方形并标出数据 $14$（见第一幅图解中红色虚线框柱形）"
        ],
        "why": "用两种算法（总人数减其余三级、总人数乘 $35\\%$）算出 $C$ 级人数都是 $14$ 人，顺手完成自检。"
      },
      {
        "title": "（3）估计城区九年级不及格人数",
        "work": [
          "样本中 $D$ 级（不及格）有 $8$ 人，占样本的比例为 $\\dfrac{8}{40}$",
          "估计城区九年级不及格的人数为 $18000\\times\\dfrac{8}{40}=3600$（人）（用样本比例估计总体）"
        ],
        "why": "题干写明“$D$ 级：不及格”，直接用样本中 $D$ 级占比乘总体总人数 $18000$。"
      },
      {
        "title": "（4）列表求选中甲乙的概率",
        "work": [
          "用列表法列出从甲、乙、丙、丁中随机选择两位同学的全部结果（见第二幅图解表格）",
          "划掉同一人重复选择的 $4$ 个对角线位置，共有 $12$ 种等可能的结果",
          "其中选中甲和乙两位同学的结果有 $2$ 种（表格中红色底纹格：（甲，乙）、（乙，甲））",
          "$\\therefore P(\\text{选中甲乙})=\\dfrac{2}{12}=\\dfrac{1}{6}$（等可能事件的概率公式）"
        ],
        "why": "题目要求用列表或画树状图，同时选两人相当于不放回依次选两人，列出表格后一眼就能数清总格数和命中格数。"
      }
    ],
    "crux": 1,
    "end": [
      4,
      "$\\therefore P(\\text{选中甲乙})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 240\"><line x1=\"52\" y1=\"178.3\" x2=\"360\" y2=\"178.3\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"178.3\" x2=\"57\" y2=\"178.3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"182.3\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">2</text><line x1=\"52\" y1=\"156.5\" x2=\"360\" y2=\"156.5\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"156.5\" x2=\"57\" y2=\"156.5\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"160.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">4</text><line x1=\"52\" y1=\"134.8\" x2=\"360\" y2=\"134.8\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"134.8\" x2=\"57\" y2=\"134.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"138.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">6</text><line x1=\"52\" y1=\"113.0\" x2=\"360\" y2=\"113.0\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"113.0\" x2=\"57\" y2=\"113.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"117.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">8</text><line x1=\"52\" y1=\"91.3\" x2=\"360\" y2=\"91.3\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"91.3\" x2=\"57\" y2=\"91.3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"95.3\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">10</text><line x1=\"52\" y1=\"69.5\" x2=\"360\" y2=\"69.5\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"69.5\" x2=\"57\" y2=\"69.5\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"73.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">12</text><line x1=\"52\" y1=\"47.8\" x2=\"360\" y2=\"47.8\" stroke=\"#e5e7eb\" stroke-width=\"1\"/><line x1=\"52\" y1=\"47.8\" x2=\"57\" y2=\"47.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"44\" y=\"51.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">14</text><text x=\"44\" y=\"204.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">0</text><line x1=\"52\" y1=\"200\" x2=\"384\" y2=\"200\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"200\" x2=\"52\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M384,200 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M52,16 l-4,8 l8,0 z\" fill=\"#1f2937\"/><text x=\"62\" y=\"22\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">人数</text><text x=\"384\" y=\"220\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">等级</text><rect x=\"76\" y=\"134.8\" width=\"36\" height=\"65.3\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"94\" y=\"128.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">6</text><text x=\"94\" y=\"218\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">A级</text><rect x=\"144\" y=\"69.5\" width=\"36\" height=\"130.5\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"162\" y=\"63.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">12</text><text x=\"162\" y=\"218\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">B级</text><rect x=\"212\" y=\"47.8\" width=\"36\" height=\"152.3\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"230\" y=\"41.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">14</text><text x=\"230\" y=\"218\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">C级</text><rect x=\"280\" y=\"113.0\" width=\"36\" height=\"87.0\" fill=\"#9ca3af\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"298\" y=\"107.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">8</text><text x=\"298\" y=\"218\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">D级</text></svg>",
        "caption": "第（2）问：补全后的体育测试各等级学生人数条形统计图",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "补画的 $C$ 级人数柱形（$14$ 人）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 226\"><rect x=\"16\" y=\"14\" width=\"378\" height=\"44\" fill=\"#f3f4f6\" stroke=\"none\"/><rect x=\"16\" y=\"58\" width=\"86\" height=\"154\" fill=\"#f3f4f6\" stroke=\"none\"/><rect x=\"175.0\" y=\"58.0\" width=\"73.0\" height=\"38.5\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><rect x=\"102.0\" y=\"96.5\" width=\"73.0\" height=\"38.5\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><rect x=\"16\" y=\"14\" width=\"378\" height=\"198\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"16\" y1=\"14\" x2=\"102\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"102.0\" y1=\"14\" x2=\"102.0\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"175.0\" y1=\"14\" x2=\"175.0\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"248.0\" y1=\"14\" x2=\"248.0\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"321.0\" y1=\"14\" x2=\"321.0\" y2=\"212\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"58.0\" x2=\"394\" y2=\"58.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"16\" y1=\"96.5\" x2=\"394\" y2=\"96.5\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"135.0\" x2=\"394\" y2=\"135.0\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"16\" y1=\"173.5\" x2=\"394\" y2=\"173.5\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"74.5\" y=\"31.6\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"middle\">第2位</text><text x=\"41.8\" y=\"51.0\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\" text-anchor=\"middle\">第1位</text><text x=\"138.5\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">甲</text><text x=\"59.0\" y=\"82.3\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">甲</text><text x=\"211.5\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">乙</text><text x=\"59.0\" y=\"120.8\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">乙</text><text x=\"284.5\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丙</text><text x=\"59.0\" y=\"159.3\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丙</text><text x=\"357.5\" y=\"42.6\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丁</text><text x=\"59.0\" y=\"197.8\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丁</text><text x=\"138.5\" y=\"82.3\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text><text x=\"211.5\" y=\"82.3\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(甲，乙)</text><text x=\"284.5\" y=\"82.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(甲，丙)</text><text x=\"357.5\" y=\"82.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(甲，丁)</text><text x=\"138.5\" y=\"120.8\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#e11d48\" text-anchor=\"middle\">(乙，甲)</text><text x=\"211.5\" y=\"120.8\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text><text x=\"284.5\" y=\"120.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(乙，丙)</text><text x=\"357.5\" y=\"120.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(乙，丁)</text><text x=\"138.5\" y=\"159.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(丙，甲)</text><text x=\"211.5\" y=\"159.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(丙，乙)</text><text x=\"284.5\" y=\"159.3\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text><text x=\"357.5\" y=\"159.3\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(丙，丁)</text><text x=\"138.5\" y=\"197.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(丁，甲)</text><text x=\"211.5\" y=\"197.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(丁，乙)</text><text x=\"284.5\" y=\"197.8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"400\" fill=\"#1f2937\" text-anchor=\"middle\">(丁，丙)</text><text x=\"357.5\" y=\"197.8\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#9ca3af\" text-anchor=\"middle\">—</text></svg>",
        "caption": "第（4）问：从甲、乙、丙、丁中随机选两人的全部 $12$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "选中甲和乙两位同学的结果，共 $2$ 种"
          }
        ]
      }
    ],
    "check": "核对四个等级的百分比之和：$A$ 级 $\\dfrac{6}{40}=15\\%$，$B$ 级 $30\\%$，$C$ 级 $35\\%$，$D$ 级 $\\dfrac{8}{40}=20\\%$，$15\\%+30\\%+35\\%+20\\%=100\\%$，数据完全吻合。",
    "pitfalls": [
      "第（2）问只算出了 $C$ 级人数 $14$，忘记在答卷的条形统计图上补画柱形并标出数字 $14$。",
      "第（4）问把列表按放回写成 $16$ 种结果，误算成 $\\dfrac{2}{16}=\\dfrac{1}{8}$；注意不能两次选到同一位同学。"
    ],
    "summary": "统计与概率综合题：先找同时有具体数和百分比的那一组算样本总量，再逐问套比例公式；不放回选两人列表时务必划去对角线。"
  },
  "19": {
    "answer": "（1）证明见解析；（2）$EC=\\dfrac{1}{2}$",
    "knowledge": [
      {
        "name": "矩形的性质",
        "content": "矩形的四个角都是直角，对边相等。在矩形中出现垂直线段时，常利用直角和“同角的余角相等”找出相等的锐角，从而证得直角三角形相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "已证 $\\triangle CDE\\sim\\triangle DAF$ 后，按对应顶点顺序写出 $\\dfrac{EC}{DF}=\\dfrac{CD}{DA}$，再代入已知线段求未知线段。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "提供两个直角 $\\angle C=\\angle ADF=90^\\circ$，以及对边相等 $CD=AB=3$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ],
          [
            2,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$AH\\perp DE$",
        "m": "得到 $\\angle AHD=90^\\circ$，在 $\\mathrm{Rt}\\triangle AHD$ 中有 $\\angle DAF+\\angle ADE=90^\\circ$，与 $\\angle CDE+\\angle ADE=90^\\circ$ 凑出同角的余角相等。",
        "at": [
          [
            1,
            "$\\because AH\\perp DE$"
          ]
        ]
      },
      {
        "q": "$AB=3$，$AD=6$",
        "m": "由 $AB=3$ 得到 $CD=3$，$AD=6$ 直接代入比例式。",
        "at": [
          [
            2,
            "代入 $AB=3$"
          ],
          [
            2,
            "代入 $DF=1$，$CD=3$，$DA=6$"
          ]
        ]
      },
      {
        "q": "$FC=2$",
        "m": "点 $F$ 在边 $CD$ 上，用 $DF=CD-FC=3-2=1$ 算出 $DF$。",
        "at": [
          [
            2,
            "$\\because FC=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\triangle CDE\\sim\\triangle DAF$",
        "m": "已有直角 $\\angle C=\\angle ADF=90^\\circ$，再证明一对锐角 $\\angle CDE=\\angle DAF$ 即可。"
      },
      {
        "goal": true,
        "q": "求 $EC$ 的长",
        "m": "直接利用第（1）问证出的相似关系列比例式求解。"
      }
    ],
    "idea": "第（1）问由矩形得 $\\angle C=\\angle ADF=90^\\circ$，再借公共余角 $\\angle ADE$ 推出 $\\angle CDE=\\angle DAF$，由两角分别相等证相似；第（2）问先算出 $DF=1$，代入相似比例式即得 $EC$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle CDE\\sim\\triangle DAF$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle C=\\angle ADC=90^\\circ$（矩形的四个角都是直角），即 $\\angle C=\\angle ADF=90^\\circ$",
          "$\\therefore\\angle CDE+\\angle ADE=90^\\circ$",
          "$\\because AH\\perp DE$",
          "$\\therefore\\angle AHD=90^\\circ$（垂直的定义）",
          "在 $\\mathrm{Rt}\\triangle AHD$ 中，$\\angle DAH+\\angle ADE=90^\\circ$（直角三角形的两个锐角互余），因为点 $H$ 在线段 $AF$ 上，所以 $\\angle DAF+\\angle ADE=90^\\circ$",
          "$\\therefore\\angle CDE=\\angle DAF$（同角的余角相等）",
          "在 $\\triangle CDE$ 和 $\\triangle DAF$ 中，$\\angle C=\\angle ADF=90^\\circ$，$\\angle CDE=\\angle DAF$",
          "$\\therefore\\triangle CDE\\sim\\triangle DAF$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个直角三角形已经有一对直角相等，看到 $AH\\perp DE$ 和直角 $\\angle ADC$ 共用同一个角 $\\angle ADE$，马上用“同角的余角相等”导出一对相等的锐角。"
      },
      {
        "title": "（2）利用相似三角形对应边成比例求 $EC$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore CD=AB=3$（矩形的对边相等，代入 $AB=3$）",
          "$\\because FC=2$，点 $F$ 在边 $CD$ 上",
          "$\\therefore DF=CD-FC=3-2=1$",
          "$\\because\\triangle CDE\\sim\\triangle DAF$（第（1）问已证）",
          "$\\therefore\\dfrac{EC}{DF}=\\dfrac{CD}{DA}$（相似三角形的对应边成比例）",
          "$\\dfrac{EC}{1}=\\dfrac{3}{6}$（代入 $DF=1$，$CD=3$，$DA=6$）",
          "$\\therefore EC=\\dfrac{1}{2}$"
        ],
        "why": "按 $\\triangle CDE\\sim\\triangle DAF$ 的对应字母顺序，$C$ 对 $D$、$D$ 对 $A$、$E$ 对 $F$，所以 $CE$（即 $EC$）对应 $DF$，$CD$ 对应 $DA$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore EC=\\dfrac{1}{2}$"
    ],
    "pitfalls": [
      "第（2）问错把 $FC=2$ 直接代成 $DF$，忘记先用 $CD-FC=3-2=1$ 求 $DF$。",
      "写比例式时把对应边配错，列成 $\\dfrac{EC}{DA}=\\dfrac{CD}{DF}$ 会错算成 $EC=18$。"
    ],
    "summary": "矩形内两条互相垂直的线段（十字架模型）：用同角的余角相等证直角三角形相似，再按对应顶点列比例式求边长。"
  },
  "20": {
    "answer": "（1）$4$ 秒；（2）$\\dfrac{16}{7}$ 秒或 $\\dfrac{40}{13}$ 秒",
    "knowledge": [
      {
        "name": "动点问题的时间范围与线段表示",
        "content": "用速度乘时间表示动点走过的路程，再结合出发点位置写出三角形各边长；同时根据各点到达终点的时间确定时间的取值范围，解出的答案必须在这个范围内才有效。"
      },
      {
        "name": "直角三角形相似的分类讨论",
        "content": "题干写“$\\triangle MCN$ 与 $\\triangle ABC$ 相似”而没有用“$\\sim$”号时，顶点对应关系不固定。两个直角三角形的直角必然对应直角，两条直角边有两种对应方式，必须分两种情况列方程求解。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$，$AC=10\\text{cm}$，$BC=8\\text{cm}$",
        "m": "$\\triangle ABC$ 和 $\\triangle MCN$ 都是以点 $C$ 为直角的直角三角形，可先算出到达终点时间和 $S_{\\triangle ABC}=40\\text{ cm}^2$。",
        "at": [
          [
            1,
            "点 $M$ 到达点 $A$ 用时 $10\\div 2=5$（秒），点 $N$ 到达点 $C$ 用时 $8\\div 1=8$（秒）"
          ],
          [
            2,
            "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AC\\times BC=\\dfrac{1}{2}\\times 10\\times 8=40$"
          ],
          [
            3,
            "$\\because\\angle C=\\angle C=90^\\circ$"
          ]
        ]
      },
      {
        "q": "点 $M$ 从点 $C$ 出发，以 $2\\text{cm/s}$ 的速度沿 $CA$ 向点 $A$ 匀速运动",
        "m": "运动 $t$ 秒后 $CM=2t\\text{ cm}$，点 $M$ 到达终点 $A$ 需要 $10\\div 2=5$ 秒。",
        "at": [
          [
            1,
            "$CM=2t\\text{ cm}$"
          ]
        ]
      },
      {
        "q": "点 $N$ 从点 $B$ 出发，以 $1\\text{cm/s}$ 的速度沿 $BC$ 向点 $C$ 匀速运动",
        "m": "点 $N$ 是从点 $B$ 出发而不是从点 $C$ 出发，所以 $BN=t\\text{ cm}$，剩余段 $CN=(8-t)\\text{ cm}$，到达 $C$ 需要 $8$ 秒。",
        "at": [
          [
            1,
            "$BN=t\\text{ cm}$，$CN=BC-BN=(8-t)\\text{ cm}$"
          ]
        ]
      },
      {
        "q": "当一个点到达终点时，另一点也随即停止运动",
        "m": "点 $M$ 用 $5$ 秒先到终点，所以时间范围是 $0<t\\le 5$，求出的解必须检验是否在这个范围内。",
        "at": [
          [
            1,
            "运动时间 $t$ 的取值范围是 $0<t\\le 5$"
          ]
        ]
      },
      {
        "q": "面积等于 $\\triangle ABC$ 面积的 $\\frac{2}{5}$",
        "m": "列方程 $S_{\\triangle MCN}=\\dfrac{2}{5}\\times 40=16$，化为一元二次方程求解。",
        "at": [
          [
            2,
            "$\\therefore\\dfrac{1}{2}\\times 2t\\times(8-t)=16$"
          ]
        ]
      },
      {
        "q": "$\\triangle MCN$ 与 $\\triangle ABC$ 相似",
        "m": "汉字“与……相似”没有固定对应顺序，直角 $\\angle C$ 对应 $\\angle C$，两条直角边要分两种情况讨论。",
        "at": [
          [
            3,
            "① 当 $\\triangle MCN\\sim\\triangle ACB$ 时"
          ],
          [
            3,
            "② 当 $\\triangle MCN\\sim\\triangle BCA$ 时"
          ]
        ]
      },
      {
        "goal": true,
        "q": "经过几秒后",
        "m": "求出第（1）问满足面积关系的时间 $t$（需在 $0<t\\le 5$ 内）。"
      },
      {
        "goal": true,
        "q": "经过几秒，",
        "m": "求出第（2）问使两个三角形相似的全部时间 $t$（需在 $0<t\\le 5$ 内）。"
      }
    ],
    "idea": "先设运动时间为 $t$ 秒，确定 $0<t\\le 5$ 并用 $t$ 表示 $CM$ 和 $CN$。第（1）问根据面积关系列一元二次方程；第（2）问按两种直角边对应关系分别列比例方程并检验范围。",
    "steps": [
      {
        "title": "设运动时间 $t$，用 $t$ 表示两条直角边并定范围",
        "work": [
          "设经过 $t$ 秒（$t>0$），则 $CM=2t\\text{ cm}$，$BN=t\\text{ cm}$，$CN=BC-BN=(8-t)\\text{ cm}$",
          "点 $M$ 到达点 $A$ 用时 $10\\div 2=5$（秒），点 $N$ 到达点 $C$ 用时 $8\\div 1=8$（秒）",
          "$\\because$ 一个点到达终点时另一点随即停止，且要构成 $\\triangle MCN$",
          "$\\therefore$ 运动时间 $t$ 的取值范围是 $0<t\\le 5$"
        ],
        "why": "先定清楚时间范围和两条直角边的表达式，第（1）问和第（2）问都能直接拿来用。"
      },
      {
        "title": "（1）列面积方程求时间 $t$",
        "work": [
          "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AC\\times BC=\\dfrac{1}{2}\\times 10\\times 8=40$（$\\text{cm}^2$）",
          "$\\triangle ABC$ 面积的 $\\dfrac{2}{5}$ 为 $40\\times\\dfrac{2}{5}=16$（$\\text{cm}^2$）",
          "$\\because S_{\\triangle MCN}=\\dfrac{1}{2}\\times CM\\times CN$",
          "$\\therefore\\dfrac{1}{2}\\times 2t\\times(8-t)=16$",
          "$t(8-t)=16$（化简左边）",
          "$8t-t^2=16$（去括号）",
          "$t^2-8t+16=0$（移项整理）",
          "$(t-4)^2=0$（因式分解）",
          "$t_1=t_2=4$",
          "$\\because 0<4\\le 5$，符合取值范围",
          "答：经过 $4$ 秒后，$\\triangle MCN$ 的面积等于 $\\triangle ABC$ 面积的 $\\dfrac{2}{5}$"
        ],
        "why": "$\\triangle MCN$ 是直角三角形，面积就是两条直角边 $CM$ 与 $CN$ 乘积的一半。"
      },
      {
        "title": "（2）分两种对应关系求相似时的时间 $t$",
        "work": [
          "$\\because\\angle C=\\angle C=90^\\circ$，两个直角三角形的直角顶点 $C$ 必然对应顶点 $C$",
          "① 当 $\\triangle MCN\\sim\\triangle ACB$ 时（此时 $MN\\parallel AB$，见第一幅图解中红色虚线）：",
          "$\\dfrac{CM}{CA}=\\dfrac{CN}{CB}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{10}=\\dfrac{8-t}{8}$（代入 $CM=2t$，$CA=10$，$CN=8-t$，$CB=8$）",
          "$\\dfrac{t}{5}=\\dfrac{8-t}{8}$（左边约分）",
          "$8t=5(8-t)$（交叉相乘）",
          "$8t=40-5t$（去括号）",
          "$13t=40$（移项、合并）",
          "$t=\\dfrac{40}{13}$（两边都除以 $13$）",
          "$\\because 0<\\dfrac{40}{13}\\le 5$，符合取值范围",
          "② 当 $\\triangle MCN\\sim\\triangle BCA$ 时（见第二幅图解中蓝色虚线）：",
          "$\\dfrac{CM}{CB}=\\dfrac{CN}{CA}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{8}=\\dfrac{8-t}{10}$（代入 $CM=2t$，$CB=8$，$CN=8-t$，$CA=10$）",
          "$\\dfrac{t}{4}=\\dfrac{8-t}{10}$（左边约分）",
          "$10t=4(8-t)$（交叉相乘）",
          "$10t=32-4t$（去括号）",
          "$14t=32$（移项、合并）",
          "$t=\\dfrac{16}{7}$（两边都除以 $14$ 并约分）",
          "$\\because 0<\\dfrac{16}{7}\\le 5$，符合取值范围",
          "答：经过 $\\dfrac{16}{7}$ 秒或 $\\dfrac{40}{13}$ 秒，$\\triangle MCN$ 与 $\\triangle ABC$ 相似"
        ],
        "why": "题目用汉字“与……相似”而没有写“$\\sim$”，所以 $CM$ 可以对应 $CA$，也可以对应 $CB$，两种情况都要算。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "答：经过 $\\dfrac{16}{7}$ 秒或 $\\dfrac{40}{13}$ 秒，$\\triangle MCN$ 与 $\\triangle ABC$ 相似"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 402.3\"><polygon points=\"287.54,166.2 287.54,337.7 150.34,337.7\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"287.54,59.02 64.59,337.7 287.54,337.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.54\" y1=\"166.2\" x2=\"150.34\" y2=\"337.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"277.54,337.7 277.54,327.7 287.54,327.7\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M287.54,81.02 A22,22 0 0,1 273.8,76.2\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M287.54,188.2 A22,22 0 0,1 273.8,183.38\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"287.54\" cy=\"59.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"295.54\" y=\"63.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"64.59\" cy=\"337.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.59\" y=\"349.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"287.54\" cy=\"337.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"295.54\" y=\"349.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"287.54\" cy=\"166.2\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"295.54\" y=\"170.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"150.34\" cy=\"337.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"146.34\" y=\"355.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><text x=\"295.54\" y=\"255.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">2t</text><text x=\"208.98\" y=\"355.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">8−t</text></svg>",
        "caption": "第（2）问情况①：$\\triangle MCN\\sim\\triangle ACB$（$t=\\dfrac{40}{13}$，此时 $MN\\parallel AB$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "动线段 $MN$ 及填充区域 $\\triangle MCN$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "对应相等的角 $\\angle CMN=\\angle A$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 402.3\"><polygon points=\"287.54,210.3 287.54,337.7 128.29,337.7\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"287.54,59.02 64.59,337.7 287.54,337.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.54\" y1=\"210.3\" x2=\"128.29\" y2=\"337.7\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"277.54,337.7 277.54,327.7 287.54,327.7\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M78.33,320.53 A22,22 0 0,1 86.59,337.7\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M287.54,232.3 A22,22 0 0,1 270.36,224.05\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"287.54\" cy=\"59.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"295.54\" y=\"63.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"64.59\" cy=\"337.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.59\" y=\"349.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"287.54\" cy=\"337.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"295.54\" y=\"349.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"287.54\" cy=\"210.3\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"295.54\" y=\"214.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text><circle cx=\"128.29\" cy=\"337.7\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"124.29\" y=\"355.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><text x=\"295.54\" y=\"278.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">2t</text><text x=\"197.84\" y=\"355.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">8−t</text></svg>",
        "caption": "第（2）问情况②：$\\triangle MCN\\sim\\triangle BCA$（$t=\\dfrac{16}{7}$）",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "动线段 $MN$ 及填充区域 $\\triangle MCN$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应相等的角 $\\angle CMN=\\angle B$"
          }
        ]
      }
    ],
    "check": "代入验算第（2）问两个解：当 $t=\\dfrac{40}{13}$ 时，$CM=\\dfrac{80}{13}$、$CN=\\dfrac{64}{13}$，$\\dfrac{CM}{CN}=\\dfrac{80}{64}=\\dfrac{5}{4}=\\dfrac{CA}{CB}$；当 $t=\\dfrac{16}{7}$ 时，$CM=\\dfrac{32}{7}$、$CN=\\dfrac{40}{7}$，$\\dfrac{CN}{CM}=\\dfrac{40}{32}=\\dfrac{5}{4}=\\dfrac{CA}{CB}$。两条直角边之比都与 $\\triangle ABC$ 一致。",
    "pitfalls": [
      "把点 $N$ 的路程 $t$ 直接当成 $CN$，忘记点 $N$ 是从点 $B$ 向点 $C$ 运动，正确写法是 $CN=8-t$。",
      "第（2）问只算了 $MN\\parallel AB$ 的情况（$t=\\dfrac{40}{13}$），漏掉了另一种对应关系 $t=\\dfrac{16}{7}$。"
    ],
    "summary": "直角三角形动点相似题：先盯准每个动点的出发点和终点范围，再用“两直角边分两种对应”列比例方程，最后逐一检验范围。"
  }
}
};
