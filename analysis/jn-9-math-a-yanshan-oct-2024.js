/* 2024 年 10 月济南市历下区燕山中学九年级（上）10 月月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yanshan-oct-2024"] = { q: {
  "1": {
    "answer": "A",
    "knowledge": [
      {
        "name": "成比例线段的定义",
        "content": "把四条线段的长度按从小到大排成 $a$、$b$、$c$、$d$，如果最短与最长的乘积等于中间两条的乘积，即 $ad=bc$（也就是 $\\dfrac{a}{b}=\\dfrac{c}{d}$），这四条线段就成比例。判断四条线段是否成比例时用。"
      }
    ],
    "keys": [
      {
        "q": "四条线段成比例",
        "m": "把每组四个数从小到大排列，检验“最小数乘最大数”是否等于“中间两个数的积”。",
        "at": [
          [
            1,
            "检验每组中“最小数 $\\times$ 最大数”是否等于“中间两数之积”"
          ]
        ]
      }
    ],
    "idea": "逐组把四个数从小到大排好，算“最小数乘最大数”和“中间两数之积”，相等的就是成比例线段。",
    "steps": [
      {
        "title": "逐组计算并比较乘积",
        "work": [
          "四条线段都已按从小到大排列，检验每组中“最小数 $\\times$ 最大数”是否等于“中间两数之积”",
          "A 组：$2\\times6=12$，$3\\times4=12$，$2\\times6=3\\times4$，成比例",
          "B 组：$2\\times5=10$，$3\\times4=12$，$10\\ne12$，不成比例",
          "C 组：$1\\times4=4$，$2\\times3=6$，$4\\ne6$，不成比例",
          "D 组：$3\\times9=27$，$4\\times6=24$，$27\\ne24$，不成比例"
        ],
        "why": "直接比较两对乘积，比先写分数再约分更快，也不容易漏掉调换顺序的情况。"
      }
    ],
    "end": [
      1,
      "A 组：$2\\times6=12$，$3\\times4=12$，$2\\times6=3\\times4$，成比例"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$2:3=4:6$，两内项之积与两外项之积都是 $12$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$2\\times5=10$，$3\\times4=12$，乘积不相等。相邻两个数都差 $1$，但差相等不等于比相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$1\\times4=4$，$2\\times3=6$，乘积不相等。同样是把“相邻两数差相等”误当成了“成比例”。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$3\\times9=27$，$4\\times6=24$，乘积不相等。把 $3$、$6$、$9$ 都是 $3$ 的倍数误以为四条线段成比例。"
      }
    ],
    "pitfalls": [
      "把相邻两数差相等（如 $1,2,3,4$ 或 $2,3,4,5$）误当成“成比例”，会错选 B 或 C。",
      "判断前没有先按从小到大排序，直接拿前两个数相乘和后两个数相乘比较，容易漏判。"
    ],
    "summary": "判断四条线段是否成比例：先从小到大排好，再算最小乘最大、中间两数相乘，积相等就成比例。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "比例的基本性质",
        "content": "当 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b\\ne0$，$d\\ne0$）时，交叉相乘得到 $ad=bc$；反过来，由 $ad=bc$（$a,b,c,d$ 都不为 $0$）也能化成对应的比例式。判断比例变形是否正确时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{2}=\\frac{b}{3}\\ (a\\ne 0, b\\ne 0)$",
        "m": "把等式交叉相乘得到 $3a=2b$，再拿这个等式去核对四个选项。",
        "at": [
          [
            1,
            "$\\because\\dfrac{a}{2}=\\dfrac{b}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "变形错误的是",
        "m": "题目要找变形错的那一项，不是找对的那一项。"
      }
    ],
    "idea": "先把已知的比例式交叉相乘化成等积式，再把四个选项也交叉相乘，看哪一项和已知等积式不一样。",
    "steps": [
      {
        "title": "先化成等积式",
        "work": [
          "$\\because\\dfrac{a}{2}=\\dfrac{b}{3}$",
          "$\\therefore 3a=2b$（比例的基本性质：两边同时乘 $6$，即交叉相乘）"
        ],
        "why": "把比例式都化成“几倍 $a$ 等于几倍 $b$”，一眼就能比出对错。"
      },
      {
        "title": "逐项交叉相乘比对",
        "work": [
          "A 项：$\\dfrac{a}{b}=\\dfrac{2}{3}$ 交叉相乘得 $3a=2b$，与已知一致",
          "B 项：$2a=3b$，$a$、$b$ 的系数写反了，与 $3a=2b$ 不一致，变形错误",
          "C 项：$\\dfrac{b}{a}=\\dfrac{3}{2}$ 交叉相乘得 $2b=3a$，与已知一致",
          "D 项：$3a=2b$，与已知一致"
        ],
        "why": "只要 $a\\ne0$ 且 $b\\ne0$，一个比例式变形前后，交叉相乘的结果必须完全相同。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "B 项：$2a=3b$，$a$、$b$ 的系数写反了，与 $3a=2b$ 不一致，变形错误"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "把 $3a=2b$ 两边同时除以 $3b$，得 $\\dfrac{a}{b}=\\dfrac{2}{3}$，变形正确。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把分子和自己的分母直接相乘，把 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 错写成了 $2a=3b$，正确结果应是 $3a=2b$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "把 $3a=2b$ 两边同时除以 $2a$，得 $\\dfrac{b}{a}=\\dfrac{3}{2}$，变形正确。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "把 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 交叉相乘直接得到 $3a=2b$，变形正确。"
      }
    ],
    "check": "取 $a=2$，$b=3$，满足 $\\dfrac{2}{2}=\\dfrac{3}{3}=1$。代入 B 项得左边 $2\\times2=4$，右边 $3\\times3=9$，$4\\ne9$，B 项错误；其余三项两边都相等。",
    "pitfalls": [
      "没有看清“错误的是”，看到 A 正确就直接选了 A。",
      "去分母时把分子与各自的分母相乘，把 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 错化成 $2a=3b$。"
    ],
    "summary": "判断比例变形的对错：把已知式和每个选项都交叉相乘，化成等积式后直接比对。"
  },
  "3": {
    "answer": "A",
    "knowledge": [
      {
        "name": "平行线分线段成比例的基本事实",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。即使两条截线在平行线之间相交，只要按同一组平行线的上下顺序找对应线段，比例仍然成立。看到三条平行线求线段长时用。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\parallel CD\\parallel EF$",
        "m": "三条直线互相平行，截线 $AF$ 和 $BE$ 上对应线段的比相等。",
        "at": [
          [
            1,
            "$\\because AB\\parallel CD\\parallel EF$"
          ]
        ]
      },
      {
        "q": "$AD:DF=3:1$",
        "m": "截线 $AF$ 上段与下段的比是 $3:1$，那么截线 $BE$ 上段 $BC$ 与下段 $CE$ 的比也是 $3:1$。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{BC}{CE}=\\dfrac{AD}{DF}=\\dfrac{3}{1}$"
          ]
        ]
      },
      {
        "q": "$BE=12$",
        "m": "$BC$ 与 $CE$ 合起来是整条线段 $BE$，一共 $3+1=4$ 份。",
        "at": [
          [
            2,
            "$\\because BC+CE=BE=12$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$CE$ 的长",
        "m": "$CE$ 占 $BE$ 的 $1$ 份，先求出每份的长。"
      }
    ],
    "idea": "由三条平行线得到 $BC:CE=AD:DF=3:1$，再把总长 $BE=12$ 按 $3:1$ 分成 $4$ 份求出 $CE$。",
    "steps": [
      {
        "title": "由平行线得到 $BC$ 与 $CE$ 的比",
        "work": [
          "$\\because AB\\parallel CD\\parallel EF$",
          "$\\therefore\\dfrac{BC}{CE}=\\dfrac{AD}{DF}=\\dfrac{3}{1}$（两条直线被一组平行线所截，所得的对应线段成比例）"
        ],
        "why": "题图中 $A$、$D$、$F$ 在一条直线上，$B$、$C$、$E$ 在另一条直线上，平行线把两条直线都分成上下两段，上下两段的比对应相等。"
      },
      {
        "title": "按份数求 $CE$",
        "work": [
          "设 $CE=k$（$k>0$），则 $BC=3k$",
          "$\\because BC+CE=BE=12$",
          "$\\therefore 3k+k=12$",
          "$4k=12$（合并同类项）",
          "$k=3$（两边都除以 $4$）",
          "$\\therefore CE=3$"
        ],
        "why": "知道两段的比和两段的和，设每份为 $k$ 列方程最不容易把份数弄错。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore CE=3$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$CE=3$ 时，$BC=12-3=9$，$BC:CE=9:3=3:1$，与 $AD:DF$ 相等。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把总长 $12$ 直接除以 $3$ 得到 $4$，漏加了 $CE$ 自己占的 $1$ 份，总份数应是 $3+1=4$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若 $CE=5$，则 $BC=12-5=7$，$BC:CE=7:5$，不等于 $3:1$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $BE=12$ 直接除以 $2$ 得到 $6$，把点 $C$ 误当成了 $BE$ 的中点。"
      }
    ],
    "pitfalls": [
      "把 $BC:CE=3:1$ 误算成 $CE=12\\div3=4$，忘记 $BE$ 一共是 $3+1=4$ 份，会错选 B。",
      "看到两条直线相交就找不到对应线段。只需沿着三条平行线从上到下看：$A$ 到 $D$ 对 $B$ 到 $C$，$D$ 到 $F$ 对 $C$ 到 $E$。"
    ],
    "summary": "三条平行线截两条直线，先按上下顺序写出对应线段的比，再结合总长设份数求线段长。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "用列表法求概率",
        "content": "试验分两步且每次摸到每个棋子的可能性相同时，要把同色棋子编号区分开，再用表格列出所有等可能的结果。概率等于满足条件的结果数除以总结果数。"
      }
    ],
    "keys": [
      {
        "q": "$2$ 个黑色棋子和 $1$ 个白色棋子",
        "m": "两个黑子要分别记成黑$_1$、黑$_2$，这样每次摸棋子都有 $3$ 种等可能结果。",
        "at": [
          [
            1,
            "记两个黑色棋子为黑$_1$、黑$_2$，白色棋子为白"
          ]
        ]
      },
      {
        "q": "记下颜色后放回",
        "m": "放回后再摸，第二次仍有 $3$ 种结果，可以两次摸到同一个棋子。",
        "at": [
          [
            1,
            "第一次摸有 $3$ 种结果，放回后第二次摸也有 $3$ 种结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两次摸到相同颜色的棋子的概率",
        "m": "相同颜色包含“两次都黑”和“两次都白”两种情况。"
      }
    ],
    "idea": "把两个黑子编号区分开，列出 $3\\times3$ 的表格，数出所有结果数和两次同色的结果数再相除。",
    "steps": [
      {
        "title": "列表列出所有等可能的结果",
        "work": [
          "记两个黑色棋子为黑$_1$、黑$_2$，白色棋子为白",
          "第一次摸有 $3$ 种结果，放回后第二次摸也有 $3$ 种结果，列表见图解",
          "由表格可知，共有 $3\\times3=9$ 种等可能的结果"
        ],
        "why": "两个黑子虽然颜色一样，但被摸到的机会各占一份，编号后表格里的 $9$ 个格子才都是等可能的。"
      },
      {
        "title": "数出两次同色的结果，求概率",
        "work": [
          "两次都是黑棋的结果有（黑$_1$，黑$_1$）、（黑$_1$，黑$_2$）、（黑$_2$，黑$_1$）、（黑$_2$，黑$_2$），共 $4$ 种（图中红色底色前 $4$ 格）",
          "两次都是白棋的结果有（白，白），共 $1$ 种（图中红色底色右下格）",
          "两次摸到相同颜色的结果共有 $4+1=5$ 种",
          "$\\therefore P=\\dfrac{5}{9}$"
        ],
        "why": "“相同颜色”既包括都是黑色，也包括都是白色，两类结果都要数进去。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore P=\\dfrac{5}{9}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只数了两次都是黑棋的 $4$ 种结果，漏掉了两次都是白棋的（白，白）这 $1$ 种结果。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "没有区分两个黑子，误以为只有黑、白 $2$ 种等可能结果，按 $\\dfrac{2}{4}=\\dfrac{1}{2}$ 算错。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "放回摸两次共有 $9$ 种等可能结果，其中 $4$ 种同黑、$1$ 种同白，共 $5$ 种，概率为 $\\dfrac{5}{9}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{2}{3}$ 是摸一次就摸到黑棋的概率，或误把（黑黑、黑白、白白）当成 $3$ 种等可能结果算成 $\\dfrac{2}{3}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 408 188\"><rect x=\"108\" y=\"56\" width=\"96\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"204\" y=\"56\" width=\"96\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"108\" y=\"96\" width=\"96\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"204\" y=\"96\" width=\"96\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"300\" y=\"136\" width=\"96\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204\" y1=\"12\" x2=\"204\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"300\" y1=\"12\" x2=\"300\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"396\" y1=\"12\" x2=\"396\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"396\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"396\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"96\" x2=\"396\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"136\" x2=\"396\" y2=\"136\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"176\" x2=\"396\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"102\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"18\" y=\"49\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一次</text><text x=\"156\" y=\"40\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"10\" dy=\"3\">1</tspan></text><text x=\"252\" y=\"40\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"10\" dy=\"3\">2</tspan></text><text x=\"348\" y=\"40\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">白</text><text x=\"60\" y=\"81\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"10\" dy=\"3\">1</tspan></text><text x=\"156\" y=\"81\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">, 黑</tspan><tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"252\" y=\"81\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">, 黑</tspan><tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"348\" y=\"81\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(黑<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">, 白)</tspan></text><text x=\"60\" y=\"121\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"10\" dy=\"3\">2</tspan></text><text x=\"156\" y=\"121\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">, 黑</tspan><tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"252\" y=\"121\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">, 黑</tspan><tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"348\" y=\"121\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(黑<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">, 白)</tspan></text><text x=\"60\" y=\"161\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">白</text><text x=\"156\" y=\"161\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(白, 黑<tspan font-size=\"10\" dy=\"3\">1</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"252\" y=\"161\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(白, 黑<tspan font-size=\"10\" dy=\"3\">2</tspan><tspan dy=\"-3\">)</tspan></text><text x=\"348\" y=\"161\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(白, 白)</text></svg>",
        "caption": "放回摸两次棋子的 $3\\times3$ 列表（共 $9$ 种等可能结果）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两次摸到相同颜色的 $5$ 种结果（$4$ 种同黑 + $1$ 种同白）"
          }
        ]
      }
    ],
    "pitfalls": [
      "忘记把 $2$ 个黑子编号，直接用“黑、白”画 $2\\times2$ 的表，会错选 B。",
      "只算了两次都摸到黑棋的 $4$ 种，漏掉两次都摸到白棋的 $1$ 种，会错选 A。"
    ],
    "summary": "求摸球或摸棋子的概率：先把同色个体编号区分，看清是否放回，再列表数出满足条件的结果数。"
  },
  "5": {
    "answer": "C",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。测高问题中，人和树都垂直于地面，加上公共角，就能证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。写比例式时，要注意底边分别是“人影长”和“整条树影长”。"
      }
    ],
    "keys": [
      {
        "q": "身高为 $1.6\\text{m}$",
        "m": "学生的身高 $CD=1.6\\text{m}$，是小直角三角形的竖直边。",
        "at": [
          [
            2,
            "$\\dfrac{1.6}{BE}=\\dfrac{0.8}{4}$"
          ]
        ]
      },
      {
        "q": "影子顶端正好与树的影子顶端重合",
        "m": "点 $A$、学生头顶 $D$、树顶 $E$ 在同一条直线上，小三角形与大三角形共用 $\\angle A$。",
        "at": [
          [
            1,
            "$\\because\\angle A=\\angle A$（公共角）"
          ]
        ]
      },
      {
        "q": "$BC=3.2\\text{m}$，$CA=0.8\\text{m}$",
        "m": "整条树影 $AB=BC+CA=3.2+0.8=4\\text{m}$，不是 $3.2\\text{m}$。",
        "at": [
          [
            2,
            "$AB=BC+CA=3.2+0.8=4$（m）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "树的高度",
        "m": "求大直角三角形的竖直边 $BE$ 的长。"
      }
    ],
    "idea": "把学生头顶记作 $D$、树顶记作 $E$，先证 $\\triangle ACD\\sim\\triangle ABE$，再代入整条树影长 $AB=4\\text{m}$ 求树高 $BE$。",
    "steps": [
      {
        "title": "证明 $\\triangle ACD\\sim\\triangle ABE$",
        "work": [
          "设学生头顶为点 $D$，大树顶端为点 $E$，则学生身高 $CD=1.6\\text{m}$，树高为 $BE$",
          "$\\because$ 学生和大树都垂直于地面 $AB$",
          "$\\therefore\\angle ACD=\\angle ABE=90^\\circ$（垂直的定义）",
          "$\\because\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ACD\\sim\\triangle ABE$（两角分别相等的两个三角形相似）"
        ],
        "why": "人影和树影的顶端重合于点 $A$，正好构成共用顶角 $A$ 的两个直角三角形。"
      },
      {
        "title": "先算总影长 $AB$，再列比例式求 $BE$",
        "work": [
          "$AB=BC+CA=3.2+0.8=4$（m）",
          "$\\because\\triangle ACD\\sim\\triangle ABE$",
          "$\\therefore\\dfrac{CD}{BE}=\\dfrac{CA}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.6}{BE}=\\dfrac{0.8}{4}$（代入 $CD=1.6$，$CA=0.8$，$AB=4$）",
          "$\\dfrac{1.6}{BE}=\\dfrac{1}{5}$（将 $\\dfrac{0.8}{4}$ 化简）",
          "$BE=1.6\\times5=8$（m）"
        ],
        "why": "$\\triangle ABE$ 的底边是整条线段 $AB$，必须把 $BC$ 和 $CA$ 加起来，不能直接代 $BC$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$BE=1.6\\times5=8$（m）"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "用 $BC\\div CA=4$ 后多减了 $1$，按 $1.6\\times3=4.8\\text{m}$ 算错。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $BC=3.2\\text{m}$ 直接当成树影总长 $AB$，列出 $\\dfrac{1.6}{BE}=\\dfrac{0.8}{3.2}$，就会错算出 $6.4\\text{m}$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "树影总长 $AB=3.2+0.8=4\\text{m}$，是人影长 $0.8\\text{m}$ 的 $5$ 倍，树高是 $1.6\\times5=8\\text{m}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若树高为 $10\\text{m}$，则树高与身高的比是 $10:1.6=6.25$，不等于影长比 $4:0.8=5$。"
      }
    ],
    "pitfalls": [
      "把人到树的距离 $BC=3.2\\text{m}$ 直接当成整条树影 $AB$ 代入比例式，漏加 $CA=0.8\\text{m}$，会错选 B。"
    ],
    "summary": "影子顶端重合测高：先由公共角和直角证相似，再把两段影长相加得到大三角形的底边，列比例式求解。"
  },
  "6": {
    "answer": "B",
    "knowledge": [
      {
        "name": "三边成比例的两个三角形相似",
        "content": "如果一个三角形的三条边与另一个三角形的三条边对应成比例，那么这两个三角形相似。在方格纸中判断三角形是否相似，常先用勾股定理算出三边长，再从小到大排好求比。"
      }
    ],
    "keys": [
      {
        "q": "小正方形边长均为 $1$",
        "m": "每一条斜边都可以放进网格直角三角形里，用勾股定理算出精确边长。",
        "at": [
          [
            1,
            "$AB=\\sqrt{1^2+1^2}=\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "与 $\\triangle ABC$ 相似",
        "m": "把 $\\triangle ABC$ 和每个选项阴影三角形的三边都从小到大排列，看三组对应边的比是否完全相等。",
        "at": [
          [
            2,
            "$\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{\\sqrt{2}}{2}$"
          ]
        ]
      }
    ],
    "idea": "用勾股定理分别算出 $\\triangle ABC$ 与四个选项阴影三角形的三条边长，按从小到大排列后比较三边之比。",
    "steps": [
      {
        "title": "求 $\\triangle ABC$ 的三边长",
        "work": [
          "在题图网格中，边 $AB$ 跨 $1$ 格宽、$1$ 格高，$AB=\\sqrt{1^2+1^2}=\\sqrt{2}$（勾股定理）",
          "边 $BC$ 在底边网格线上，跨 $2$ 格，$BC=2$",
          "边 $AC$ 跨 $3$ 格宽、$1$ 格高，$AC=\\sqrt{3^2+1^2}=\\sqrt{10}$（勾股定理）",
          "$\\triangle ABC$ 的三边从小到大为 $\\sqrt{2}$、$2$、$\\sqrt{10}$"
        ],
        "why": "网格里的三角形没有直接标出角度，用勾股定理算三边长是最准确的方法。"
      },
      {
        "title": "算出各选项阴影三角形的三边长并求比",
        "work": [
          "选项 A 阴影三角形的三边为 $\\sqrt{1^2+1^2}=\\sqrt{2}$，$\\sqrt{2^2+1^2}=\\sqrt{5}$，$3$，与 $\\triangle ABC$ 的边比 $\\dfrac{\\sqrt{2}}{\\sqrt{2}}=1\\ne\\dfrac{\\sqrt{5}}{2}$，不相似",
          "选项 B 阴影三角形的三边为 $1$，$\\sqrt{1^2+1^2}=\\sqrt{2}$，$\\sqrt{2^2+1^2}=\\sqrt{5}$",
          "验证 B 与 $\\triangle ABC$ 的三边比：$\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{\\sqrt{2}}{2}$",
          "$\\therefore$ 选项 B 中的阴影三角形与 $\\triangle ABC$ 相似（三边成比例的两个三角形相似）",
          "选项 C 阴影三角形的三边为 $1$，$\\sqrt{1^2+2^2}=\\sqrt{5}$，$\\sqrt{2^2+2^2}=2\\sqrt{2}$，边比 $\\dfrac{1}{\\sqrt{2}}\\ne\\dfrac{\\sqrt{5}}{2}$，不相似",
          "选项 D 阴影三角形的三边为 $2$，$\\sqrt{1^2+2^2}=\\sqrt{5}$，$\\sqrt{3^2+2^2}=\\sqrt{13}$，边比 $\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}\\ne\\dfrac{\\sqrt{5}}{2}$，不相似"
        ],
        "why": "只有三组对应边的比全部相等，两个三角形才相似，缺一组都不行。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 选项 B 中的阴影三角形与 $\\triangle ABC$ 相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "三边长为 $\\sqrt{2}$、$\\sqrt{5}$、$3$，与 $\\sqrt{2}$、$2$、$\\sqrt{10}$ 的比依次为 $1$、$\\dfrac{\\sqrt{5}}{2}$、$\\dfrac{3}{\\sqrt{10}}$，不相等。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "三边长为 $1$、$\\sqrt{2}$、$\\sqrt{5}$，每一条边都是 $\\triangle ABC$ 对应边的 $\\dfrac{\\sqrt{2}}{2}$ 倍。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "三边长为 $1$、$\\sqrt{5}$、$2\\sqrt{2}$，第二条边与第三条边的比不是 $\\sqrt{2}:\\sqrt{5}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "三边长为 $2$、$\\sqrt{5}$、$\\sqrt{13}$，最短边与最长边的比是 $\\dfrac{2}{\\sqrt{13}}$，不等于 $\\dfrac{\\sqrt{2}}{\\sqrt{10}}=\\dfrac{1}{\\sqrt{5}}$。"
      }
    ],
    "check": "也可以用角检验：$\\triangle ABC$ 中 $\\angle ABC=180^\\circ-45^\\circ=135^\\circ$，夹这个 $135^\\circ$ 角的两边之比是 $\\sqrt{2}:2=1:\\sqrt{2}$。选项 B 阴影三角形的钝角也是 $180^\\circ-45^\\circ=135^\\circ$，夹这个角的两边长分别是 $1$ 和 $\\sqrt{2}$，比也是 $1:\\sqrt{2}$，由两边成比例且夹角相等，同样得出相似。",
    "pitfalls": [
      "单凭肉眼看形状像不像就选，容易把形状接近钝角三角形的 C 或 D 错选为答案。",
      "求三边比时没有先按从小到大排好顺序，会把不同位置的边拿去相除。"
    ],
    "summary": "网格中找相似三角形：用勾股定理算出三边长，按从小到大排列后验证三组对应边的比是否相等。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "两个三角形相似，对应边的比是 $m:n$ 时，面积的比是 $m^2:n^2$；反过来，知道面积的比，开平方就得到对应边的比。"
      },
      {
        "name": "平行四边形的对边平行且相等",
        "content": "在平行四边形 $ABCD$ 中，$DC\\parallel AB$ 且 $DC=AB$。平行用来证三角形相似，相等用来把 $AB$ 换成 $DC$。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "对边 $DC\\parallel AB$ 可以证相似，且 $DC=AB$ 可以把 $DE:AB$ 换成 $DE:DC$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            3,
            "$\\because DC=AB$"
          ]
        ]
      },
      {
        "q": "$S_{\\triangle DEF}:S_{\\triangle ABF}=4:25$",
        "m": "面积的比是 $4:25$，开平方得到对应边的比 $DE:BA=2:5$。",
        "at": [
          [
            2,
            "$\\because S_{\\triangle DEF}:S_{\\triangle ABF}=4:25$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$DE:EC=$",
        "m": "题目问的是 $DE$ 比 $EC$，不是 $DE$ 比 $DC$，求出 $DE:DC$ 后还要把 $EC$ 算出来。"
      }
    ],
    "idea": "先由平行证 $\\triangle DEF\\sim\\triangle BAF$，用面积比开平方得 $DE:BA=2:5$，再由 $DC=AB$ 算出 $DE:EC$。",
    "steps": [
      {
        "title": "证明 $\\triangle DEF\\sim\\triangle BAF$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形",
          "$\\therefore DC\\parallel AB$，$DC=AB$（平行四边形的对边平行且相等）",
          "$\\because$ 点 $E$ 在 $CD$ 上，$\\therefore DE\\parallel AB$",
          "$\\therefore\\angle EDF=\\angle ABF$，$\\angle DEF=\\angle BAF$（两直线平行，内错角相等）",
          "$\\therefore\\triangle DEF\\sim\\triangle BAF$（两角分别相等的两个三角形相似）"
        ],
        "why": "$DE$ 和 $AB$ 平行，相交线 $AE$ 与 $BD$ 形成的对顶三角形一定相似；注意对应顶点是 $D$ 对 $B$、$E$ 对 $A$、$F$ 对 $F$。"
      },
      {
        "title": "由面积比求 $DE:BA$",
        "work": [
          "$\\because\\triangle DEF\\sim\\triangle BAF$",
          "$\\therefore\\dfrac{S_{\\triangle DEF}}{S_{\\triangle BAF}}=\\left(\\dfrac{DE}{BA}\\right)^2$（相似三角形面积的比等于相似比的平方）",
          "$\\because S_{\\triangle DEF}:S_{\\triangle ABF}=4:25$",
          "$\\therefore\\left(\\dfrac{DE}{BA}\\right)^2=\\dfrac{4}{25}$",
          "$\\therefore\\dfrac{DE}{AB}=\\dfrac{2}{5}$（边长为正数，取算术平方根）"
        ],
        "why": "两个三角形的面积比已知，开平方就能直接得到它们的对应边 $DE$ 与 $AB$ 的比。"
      },
      {
        "title": "换算为 $DE:EC$",
        "work": [
          "$\\because DC=AB$",
          "$\\therefore\\dfrac{DE}{DC}=\\dfrac{2}{5}$",
          "设 $DE=2k$（$k>0$），则 $DC=5k$",
          "$\\therefore EC=DC-DE=5k-2k=3k$",
          "$\\therefore DE:EC=2k:3k=2:3$"
        ],
        "why": "点 $E$ 在线段 $CD$ 上，$DC$ 由 $DE$ 和 $EC$ 两段拼成，用总份数减 $DE$ 的份数就是 $EC$ 的份数。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore DE:EC=2k:3k=2:3$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$2:5$ 是 $DE:AB$（也就是 $DE:DC$）的比，算出相似比后忘记再求 $EC=DC-DE$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$DE$ 占 $2$ 份，$DC$ 占 $5$ 份，所以 $EC$ 占 $3$ 份，$DE:EC=2:3$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$3:5$ 是 $EC:DC$ 的比，题目要求的是 $DE:EC$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把前项和后项写反了，$3:2$ 是 $EC:DE$，不是 $DE:EC$。"
      }
    ],
    "pitfalls": [
      "开平方算出 $2:5$ 就直接选 A，漏掉最后一步把 $DE:DC$ 换成 $DE:EC$。",
      "把比的前后顺序写反，把 $DE:EC$ 写成 $EC:DE=3:2$，会错选 D。"
    ],
    "summary": "平行四边形里由面积比求边比：先证相似，把面积比开平方得边比，再用对边相等算出剩余线段。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心作位似图形，如果原图形与位似图形的相似比为 $1:2$，且两个图形在原点的两侧，那么原图形上的点 $(x,y)$ 对应位似图形上的点 $(-2x,-2y)$；反过来，原图形上点的坐标等于位似图形对应点坐标乘 $-\\dfrac{1}{2}$。"
      }
    ],
    "keys": [
      {
        "q": "$A$，$B$ 两点在 $x$ 轴的上方",
        "m": "点 $B$ 的纵坐标是正数，可以用来检查结果的符号。",
        "at": [
          [
            1,
            "点 $B$ 在 $x$ 轴上方，$\\triangle A'OB'$ 在 $x$ 轴下方，两三角形在原点 $O$ 的异侧"
          ]
        ]
      },
      {
        "q": "以点 $O$ 为位似中心，在 $x$ 轴的下方按 $1:2$ 的相似比",
        "m": "位似中心是原点、位于异侧，且 $\\triangle A'OB'$ 的边长是 $\\triangle AOB$ 的 $2$ 倍，所以由 $B'$ 求 $B$ 时横、纵坐标都乘 $-\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "由 $B'$ 求 $B$，横坐标和纵坐标都要乘 $-\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "$B'$ 的坐标是 $(4, -2)$",
        "m": "把 $4$ 和 $-2$ 分别乘 $-\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "$x_B=4\\times\\left(-\\dfrac{1}{2}\\right)=-2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $B$ 的坐标",
        "m": "算出点 $B$ 的横、纵坐标并核对所在象限。"
      }
    ],
    "idea": "看清两个三角形在原点两侧、$\\triangle AOB$ 是较小的一个，把 $B'$ 的横、纵坐标都乘 $-\\dfrac{1}{2}$ 即可得到点 $B$ 的坐标。",
    "steps": [
      {
        "title": "确定缩放倍数和符号，计算点 $B$ 的坐标",
        "work": [
          "点 $B$ 在 $x$ 轴上方，$\\triangle A'OB'$ 在 $x$ 轴下方，两三角形在原点 $O$ 的异侧",
          "题图中 $\\triangle AOB$ 与 $\\triangle A'OB'$ 的相似比为 $1:2$，$\\triangle AOB$ 的边长是 $\\triangle A'OB'$ 的 $\\dfrac{1}{2}$",
          "$\\therefore$ 由 $B'$ 求 $B$，横坐标和纵坐标都要乘 $-\\dfrac{1}{2}$（以原点为位似中心且异侧的坐标变化规律）",
          "$x_B=4\\times\\left(-\\dfrac{1}{2}\\right)=-2$",
          "$y_B=(-2)\\times\\left(-\\dfrac{1}{2}\\right)=1$",
          "$\\therefore$ 点 $B$ 的坐标是 $(-2,1)$"
        ],
        "why": "在原点两侧时，对应点的连线穿过原点，横、纵坐标的正负号都会相反；再看题图确认点 $B$ 在第二象限，横坐标为负、纵坐标为正。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 点 $B$ 的坐标是 $(-2,1)$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只把纵坐标变了号，忘记把横坐标 $4$ 也变号，$(2,1)$ 在第一象限，与题图中点 $B$ 在第二象限不符。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "乘了 $+\\dfrac{1}{2}$ 而没有变号，这是两图形在原点同侧时的算式，$(2,-1)$ 在 $x$ 轴下方。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "横、纵坐标都乘 $-\\dfrac{1}{2}$ 得 $(-2,1)$，且在第二象限（$x$ 轴上方），与题图一致。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "只把横坐标变了号，忘记把纵坐标 $-2$ 变号，$(-2,-1)$ 在 $x$ 轴下方，与题干“在 $x$ 轴上方”矛盾。"
      }
    ],
    "check": "反推验证：把 $B(-2,1)$ 的横、纵坐标都乘 $-2$，得 $((-2)\\times(-2),\\ 1\\times(-2))=(4,-2)$，正好是点 $B'$ 的坐标。",
    "pitfalls": [
      "忘记“异侧要变号”，把坐标直接除以 $2$ 得到 $(2,-1)$，会错选 B。",
      "只改变横坐标或只改变纵坐标的符号，会错选 A 或 D。记住：以原点为位似中心且异侧时，横、纵坐标要同时变号。"
    ],
    "summary": "以原点为位似中心求坐标：先看大变小还是小变大定倍数，再看同侧还是异侧定正负号，最后看题图查象限。"
  },
  "9": {
    "answer": "C",
    "knowledge": [
      {
        "name": "尺规作角平分线",
        "content": "以角的顶点为圆心画弧交两边于两点，再以这两点为圆心、以大于两点距离一半的长为半径画弧交于一点，过顶点和这个交点的射线就是这个角的平分线。识别尺规作图痕迹时用。"
      },
      {
        "name": "顶角为 $36^\\circ$ 的等腰三角形（黄金三角形）",
        "content": "在等腰三角形 $ABC$ 中，$AB=AC$，$\\angle A=36^\\circ$，作底角 $\\angle ACB$ 的平分线交 $AB$ 于点 $E$，则 $\\triangle CBE\\sim\\triangle ABC$，且 $BC=CE=AE$，点 $E$ 是线段 $AB$ 的黄金分割点（$AE>BE$），有 $\\dfrac{AE}{AB}=\\dfrac{\\sqrt{5}-1}{2}$。"
      }
    ],
    "keys": [
      {
        "q": "$AB=AC$，$\\angle BAC=36^\\circ$",
        "m": "两个底角 $\\angle ABC=\\angle ACB=72^\\circ$。",
        "at": [
          [
            1,
            "$\\because AB=AC$，$\\angle BAC=36^\\circ$"
          ]
        ]
      },
      {
        "q": "以点 $C$ 为圆心，以 $BC$ 为半径作弧交 $AC$ 于点 $D$，再分别以 $B$，$D$ 为圆心，以大于 $\\frac{1}{2}BD$ 的长为半径作弧，两弧相交于点 $P$，作射线 $CP$ 交 $AB$ 于点 $E$",
        "m": "这是作 $\\angle ACB$ 的角平分线的标准尺规作图，说明 $CE$ 平分 $\\angle ACB$。",
        "at": [
          [
            1,
            "由尺规作图可知，$CP$ 是 $\\angle ACB$ 的平分线"
          ]
        ]
      },
      {
        "goal": true,
        "q": "以下结论不正确的是",
        "m": "题目要选错误的结论，必须逐项验证 A、B、C、D。"
      }
    ],
    "idea": "先认出 $CP$ 是 $\\angle ACB$ 的平分线，算出所有角的度数判断 A、B；再证 $\\triangle CBE\\sim\\triangle ABC$，算出黄金分割线段比判断 C、D。",
    "steps": [
      {
        "title": "算角判断 A，找等腰三角形判断 B",
        "work": [
          "$\\because AB=AC$，$\\angle BAC=36^\\circ$",
          "$\\therefore\\angle B=\\angle ACB=\\dfrac{180^\\circ-36^\\circ}{2}=72^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
          "由尺规作图可知，$CP$ 是 $\\angle ACB$ 的平分线",
          "$\\therefore\\angle BCE=\\angle ACE=\\dfrac{1}{2}\\angle ACB=\\dfrac{1}{2}\\times72^\\circ=36^\\circ$（角平分线的定义），结论 A 正确",
          "在 $\\triangle AEC$ 中，$\\angle A=\\angle ACE=36^\\circ$，$\\therefore AE=CE$（等角对等边）",
          "在 $\\triangle BEC$ 中，$\\angle BEC=180^\\circ-\\angle B-\\angle BCE=180^\\circ-72^\\circ-36^\\circ=72^\\circ$（三角形内角和定理）",
          "$\\therefore\\angle BEC=\\angle B$，$\\therefore BC=CE$（等角对等边）",
          "$\\therefore BC=AE$（等量代换），结论 B 正确"
        ],
        "why": "认出尺规作图是角平分线后，把图形里每个角的度数算出来，等腰三角形就自己露出来了。"
      },
      {
        "title": "证相似求 $\\dfrac{AE}{AC}$，判断 C",
        "work": [
          "在 $\\triangle CBE$ 和 $\\triangle ABC$ 中，$\\angle BCE=\\angle A=36^\\circ$，$\\angle B=\\angle B$（公共角）",
          "$\\therefore\\triangle CBE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{BE}{BC}=\\dfrac{CB}{AB}$（相似三角形的对应边成比例）",
          "$\\therefore BC^2=BE\\cdot AB$",
          "设 $AB=AC=a$（$a>0$），$AE=x$，由第 1 步知 $BC=AE=x$，$BE=AB-AE=a-x$",
          "$\\therefore x^2=(a-x)a$，整理得 $x^2+ax-a^2=0$",
          "由求根公式得 $x=\\dfrac{-a+\\sqrt{a^2+4a^2}}{2}=\\dfrac{\\sqrt{5}-1}{2}a$（$x>0$，舍去负根）",
          "$\\therefore\\dfrac{AE}{AC}=\\dfrac{\\sqrt{5}-1}{2}$，$BE=a-\\dfrac{\\sqrt{5}-1}{2}a=\\dfrac{3-\\sqrt{5}}{2}a$",
          "$\\therefore\\dfrac{BE}{AC}=\\dfrac{3-\\sqrt{5}}{2}\\ne\\dfrac{\\sqrt{5}-1}{2}$，结论 C 错误"
        ],
        "why": "把 $BC=AE$ 代进相似比例式，就能得到关于 $AE$ 的一元二次方程，算清哪一段是较长段、哪一段是较短段。"
      },
      {
        "title": "用同高三角形的面积比判断 D",
        "work": [
          "$\\triangle AEC$ 与 $\\triangle BEC$ 共用从点 $C$ 到边 $AB$ 的同一条高",
          "$\\therefore\\dfrac{S_{\\triangle AEC}}{S_{\\triangle BEC}}=\\dfrac{AE}{BE}$（等高的两个三角形，面积的比等于底边的比）",
          "由第 2 步知 $AE^2=BC^2=BE\\cdot AB$，$\\therefore\\dfrac{AE}{BE}=\\dfrac{AB}{AE}=\\dfrac{2}{\\sqrt{5}-1}$",
          "$\\dfrac{2}{\\sqrt{5}-1}=\\dfrac{2(\\sqrt{5}+1)}{(\\sqrt{5}-1)(\\sqrt{5}+1)}=\\dfrac{2(\\sqrt{5}+1)}{5-1}=\\dfrac{\\sqrt{5}+1}{2}$（分母有理化）",
          "$\\therefore\\dfrac{S_{\\triangle AEC}}{S_{\\triangle BEC}}=\\dfrac{\\sqrt{5}+1}{2}$，结论 D 正确"
        ],
        "why": "不用把 $AE$ 和 $BE$ 两个带根号的式子直接相除，用 $AE^2=BE\\cdot AB$ 换成 $\\dfrac{AB}{AE}$ 再有理化，算起来更省事。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore\\dfrac{BE}{AC}=\\dfrac{3-\\sqrt{5}}{2}\\ne\\dfrac{\\sqrt{5}-1}{2}$，结论 C 错误"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$CP$ 平分 $72^\\circ$ 的底角 $\\angle ACB$，所以 $\\angle BCE=36^\\circ$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$\\triangle AEC$ 和 $\\triangle BEC$ 都是等腰三角形，得 $AE=CE=BC$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把黄金分割的较长段和较短段弄反了。$\\dfrac{\\sqrt{5}-1}{2}$ 是 $\\dfrac{AE}{AC}$，而较短段 $BE$ 与 $AC$ 的比是 $\\dfrac{3-\\sqrt{5}}{2}$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "两三角形同高，面积比等于底边比 $\\dfrac{AE}{BE}=\\dfrac{AB}{AE}=\\dfrac{\\sqrt{5}+1}{2}$。"
      }
    ],
    "pitfalls": [
      "没有分清黄金分割点 $E$ 把 $AB$ 分成的两段谁长谁短。$AE>BE$，较长段与全长的比才是 $\\dfrac{\\sqrt{5}-1}{2}$，较短段 $BE$ 与全长的比是 $1-\\dfrac{\\sqrt{5}-1}{2}=\\dfrac{3-\\sqrt{5}}{2}$。",
      "忘记题目问的是“不正确的是”，看到 A 正确就误选 A。"
    ],
    "summary": "$36^\\circ$ 顶角等腰三角形作底角平分线，会得到两个等腰三角形和一个黄金分割点，注意区分较长段和较短段。"
  },
  "10": {
    "answer": "D",
    "knowledge": [
      {
        "name": "旋转型（手拉手）相似三角形",
        "content": "两个三角形有公共顶点且相似，即 $\\triangle ABC\\sim\\triangle ADE$ 时，把对应边重新配对得 $\\dfrac{AB}{AC}=\\dfrac{AD}{AE}$，再由同角减公共角得 $\\angle BAD=\\angle CAE$，就能证明 $\\triangle ABD\\sim\\triangle ACE$。"
      },
      {
        "name": "直角三角形斜边上的中线性质",
        "content": "直角三角形斜边上的中线等于斜边的一半。一旦证出 $\\angle DBE=90^\\circ$，且 $F$ 是 $DE$ 的中点，马上得到 $BF=DF=EF=\\dfrac{1}{2}DE$。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle ABC\\sim\\triangle ADE$，$\\angle BAC=\\angle DAE=90^\\circ$",
        "m": "两个直角三角形共顶点 $A$ 且相似，这是手拉手相似的信号，能推出 $\\triangle ABD\\sim\\triangle ACE$。",
        "at": [
          [
            1,
            "$\\because\\triangle ABC\\sim\\triangle ADE$"
          ]
        ]
      },
      {
        "q": "$AB=4$，$AC=3$",
        "m": "在 $\\mathrm{Rt}\\triangle ABC$ 中用勾股定理得 $BC=5$，从而知道 $\\triangle ADE$ 三边的比也是 $4:3:5$。",
        "at": [
          [
            4,
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$BC=\\sqrt{AB^2+AC^2}=\\sqrt{4^2+3^2}=5$"
          ]
        ]
      },
      {
        "q": "$F$ 是 $DE$ 的中点",
        "m": "只要证出 $\\angle DBE=90^\\circ$，$BF$ 就是斜边 $DE$ 上的中线，有 $BF=DF=EF=\\dfrac{1}{2}DE$。",
        "at": [
          [
            3,
            "$\\because\\angle DBE=90^\\circ$，$F$ 是斜边 $DE$ 的中点"
          ]
        ]
      },
      {
        "q": "点 $E$ 是射线 $CB$ 上的动点",
        "m": "结论必须对动点 $E$ 的一般位置都成立，若随 $E$ 移动而破坏，就不正确。",
        "at": [
          [
            5,
            "当点 $O$ 在线段 $DF$ 上时"
          ]
        ]
      },
      {
        "goal": true,
        "q": "其中正确的是",
        "m": "逐条判断①②③④的对错，再组合选出正确项。"
      }
    ],
    "idea": "先用手拉手相似证 $\\triangle ABD\\sim\\triangle ACE$，由此同时打通②（证 $\\triangle BOD\\sim\\triangle EOA$）和 $\\angle DBE=90^\\circ$；再由斜边中线性质判断③④，最后用角度关系否定①。",
    "steps": [
      {
        "title": "先证手拉手相似：$\\triangle ABD\\sim\\triangle ACE$",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle ADE$",
          "$\\therefore\\dfrac{AB}{AD}=\\dfrac{AC}{AE}$，即 $\\dfrac{AB}{AC}=\\dfrac{AD}{AE}$（相似三角形的对应边成比例）",
          "$\\because\\angle BAC=\\angle DAE=90^\\circ$",
          "$\\therefore\\angle DAE-\\angle BAE=\\angle BAC-\\angle BAE$，即 $\\angle BAD=\\angle CAE$",
          "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似，图中橙色与蓝色两个三角形）",
          "$\\therefore\\angle ABD=\\angle ACE$（相似三角形的对应角相等，图中绿色单弧角）"
        ],
        "why": "两个直角三角形共顶点 $A$ 且相似，先把 $\\triangle ABD$ 和 $\\triangle ACE$ 的相似证出来，就能把角从点 $C$ 搬到点 $B$。"
      },
      {
        "title": "判断②：证明 $\\triangle BOD\\sim\\triangle EOA$",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle ADE$",
          "$\\therefore\\angle AED=\\angle ACB$（相似三角形的对应角相等）",
          "$\\because$ 第 1 步已证 $\\angle ABD=\\angle ACE=\\angle ACB$",
          "$\\therefore\\angle OBD=\\angle AEO$（等量代换，图中绿色单弧角）",
          "又 $\\angle BOD=\\angle EOA$（对顶角相等）",
          "$\\therefore\\triangle BOD\\sim\\triangle EOA$（两角分别相等的两个三角形相似），结论②正确"
        ],
        "why": "$\\angle ABD$ 和 $\\angle AED$ 都等于 $\\angle ACB$，借 $\\angle ACB$ 当桥梁，就找到了一对相等的角。"
      },
      {
        "title": "证出 $\\angle DBE=90^\\circ$，判断③",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ABC+\\angle ACB=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\because\\angle ABD=\\angle ACB$（第 1 步已证）",
          "$\\therefore\\angle DBE=\\angle ABD+\\angle ABC=\\angle ACB+\\angle ABC=90^\\circ$（图中红色直角符号）",
          "$\\because\\angle DBE=90^\\circ$，$F$ 是斜边 $DE$ 的中点",
          "$\\therefore BF=DF=EF=\\dfrac{1}{2}DE$（直角三角形斜边上的中线等于斜边的一半，图中红色短刻度）",
          "$\\because BF=DF$，$\\therefore\\angle FDB=\\angle FBD$（等边对等角）",
          "$\\therefore\\angle FDB+\\angle FBE=\\angle FBD+\\angle FBE=\\angle DBE=90^\\circ$，结论③正确"
        ],
        "why": "看到“$F$ 是 $DE$ 的中点”和“$90^\\circ$”，立刻去验证 $\\angle DBE$ 是不是直角；一旦是直角，斜边中线就会给出等腰三角形。"
      },
      {
        "title": "用相似比算 $BF$，判断④",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$BC=\\sqrt{AB^2+AC^2}=\\sqrt{4^2+3^2}=5$（勾股定理）",
          "$\\because\\triangle ABC\\sim\\triangle ADE$",
          "$\\therefore\\dfrac{DE}{AE}=\\dfrac{BC}{AC}=\\dfrac{5}{3}$（相似三角形的对应边成比例）",
          "$\\therefore DE=\\dfrac{5}{3}AE$",
          "$\\therefore BF=\\dfrac{1}{2}DE=\\dfrac{1}{2}\\times\\dfrac{5}{3}AE=\\dfrac{5}{6}AE$（第 3 步已证 $BF=\\dfrac{1}{2}DE$），结论④正确"
        ],
        "why": "要求 $BF$ 与 $AE$ 的关系，先把 $BF$ 换成 $\\dfrac{1}{2}DE$，再用 $\\triangle ADE$ 里的边比把 $DE$ 换成 $AE$。"
      },
      {
        "title": "用角度关系判断①",
        "work": [
          "由第 2 步 $\\triangle BOD\\sim\\triangle EOA$ 得 $\\dfrac{OD}{OA}=\\dfrac{OB}{OE}$，即 $\\dfrac{OA}{OE}=\\dfrac{OD}{OB}$",
          "又 $\\angle AOD=\\angle EOB$（对顶角相等）",
          "$\\therefore\\triangle AOD\\sim\\triangle EOB$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\angle OAD=\\angle OEB$（相似三角形的对应角相等）",
          "当点 $O$ 在线段 $DF$ 上时，$\\angle OFB$ 是 $\\triangle FBE$ 的外角",
          "$\\because BF=EF$，$\\therefore\\angle FBE=\\angle FEB=\\angle OEB$（等边对等角）",
          "$\\therefore\\angle OFB=\\angle FBE+\\angle FEB=2\\angle OEB=2\\angle OAD$（三角形的外角等于与它不相邻的两个内角的和）",
          "在 $\\triangle AOD$ 中，$\\angle OAD>0^\\circ$，$\\therefore\\angle OFB=2\\angle OAD\\ne\\angle OAD$，对应角不相等，故 $\\triangle AOD\\sim\\triangle FOB$ 不成立，结论①错误",
          "综上，正确的结论是②③④"
        ],
        "why": "由②直接顺推得到的是 $\\triangle AOD\\sim\\triangle EOB$，而不是 $\\triangle FOB$；在题图位置里，对应角 $\\angle OFB$ 正好是 $\\angle OAD$ 的 $2$ 倍，不可能相等。"
      }
    ],
    "crux": 1,
    "end": [
      5,
      "综上，正确的结论是②③④"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把①误判为正确，又漏掉了正确的④。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把①误判为正确，又漏掉了正确的②。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏掉了正确的④，忘记把 $BF=\\dfrac{1}{2}DE$ 与 $DE=\\dfrac{5}{3}AE$ 结合起来。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "②③④全部成立，①不成立。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 268.14\"><polygon points=\"263.56,56.37 56.37,211.76 56.37,168.6\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"263.56,56.37 380.1,211.76 347.73,211.76\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"263.56\" y1=\"56.37\" x2=\"56.37\" y2=\"211.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.56\" y1=\"56.37\" x2=\"380.1\" y2=\"211.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.37\" y1=\"211.76\" x2=\"380.1\" y2=\"211.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.56\" y1=\"56.37\" x2=\"56.37\" y2=\"168.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.56\" y1=\"56.37\" x2=\"347.73\" y2=\"211.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.37\" y1=\"168.6\" x2=\"347.73\" y2=\"211.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.37\" y1=\"211.76\" x2=\"56.37\" y2=\"168.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.37\" y1=\"211.76\" x2=\"202.05\" y2=\"190.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"256.36,61.77 261.76,68.97 268.96,63.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"56.37,201.76 66.37,201.76 66.37,211.76\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M56.37,184.76 A27,27 0 0,1 77.97,195.56\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M362.1,211.76 A18,18 0 0,1 369.3,197.36\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M327.94,208.83 A20,20 0 0,1 338.2,194.18\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"129.94\" y1=\"174.44\" x2=\"128.48\" y2=\"184.34\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"275.62\" y1=\"196.03\" x2=\"274.16\" y2=\"205.92\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"128.48\" y1=\"196.03\" x2=\"129.94\" y2=\"205.92\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"263.56\" cy=\"56.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"259.56\" y=\"46.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"56.37\" cy=\"211.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.37\" y=\"225.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"380.1\" cy=\"211.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"386.1\" y=\"225.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"56.37\" cy=\"168.6\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.37\" y=\"172.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"347.73\" cy=\"211.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.73\" y=\"228.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"104.43\" cy=\"175.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"90.43\" y=\"166.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"202.05\" cy=\"190.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"206.05\" y=\"181.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "手拉手相似 $\\triangle ABD\\sim\\triangle ACE$ 与推出的直角 $\\angle DBE=90^\\circ$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABD$，与蓝色 $\\triangle ACE$ 相似"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ACE$，与橙色 $\\triangle ABD$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "三组相等的角：$\\angle ABD=\\angle ACE=\\angle AED$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "推出的直角 $\\angle DBE=90^\\circ$ 及斜边中线 $BF=DF=EF$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $\\triangle AOD\\sim\\triangle EOB$ 看成 $\\triangle AOD\\sim\\triangle FOB$，没有注意中点 $F$ 与端点 $E$ 不是同一个点，会错选 A 或 B。",
      "算出 $DE=\\dfrac{5}{3}AE$ 后忘记再乘 $\\dfrac{1}{2}$，或者把 $\\dfrac{DE}{AE}$ 错写成 $\\dfrac{5}{4}$，会误以为④错误而错选 C。"
    ],
    "summary": "共顶点相似三角形压轴题：先证手拉手相似转移角度，若出现中点就检查直角并用斜边中线性质。"
  },
  "11": {
    "answer": "$\\dfrac{2}{3}$",
    "knowledge": [
      {
        "name": "等比性质",
        "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}=k$，且分母之和 $b+d\\ne0$，那么 $\\dfrac{a+c}{b+d}=k$。已知连等分数求分子分母分别相加后的比值时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{b}=\\frac{c}{d}=\\frac{2}{3}$",
        "m": "可以把分子 $a$ 和 $c$ 都用分母表示出来：$a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$。",
        "at": [
          [
            1,
            "$\\therefore a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$"
          ]
        ]
      },
      {
        "q": "$b+d\\ne 0$",
        "m": "保证了 $b+d$ 可以作分母，也能在分子分母里约去。",
        "at": [
          [
            1,
            "$\\because b+d\\ne0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a+c}{b+d}=$",
        "m": "代入 $a$ 和 $c$，提取公因式后约分。"
      }
    ],
    "idea": "用分母 $b$、$d$ 分别表示 $a$、$c$，代入后提取公因式 $\\dfrac{2}{3}$，再约去 $b+d$。",
    "steps": [
      {
        "title": "代入、提公因式并约分",
        "work": [
          "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{2}{3}$",
          "$\\therefore a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$（两边分别乘 $b$ 和乘 $d$）",
          "$\\because b+d\\ne0$",
          "$\\therefore\\dfrac{a+c}{b+d}=\\dfrac{\\dfrac{2}{3}b+\\dfrac{2}{3}d}{b+d}=\\dfrac{\\dfrac{2}{3}(b+d)}{b+d}=\\dfrac{2}{3}$（提取公因式后分子分母同除以 $b+d$）"
        ],
        "why": "直接套等比性质容易记混，写成 $a=\\dfrac{2}{3}b$、$c=\\dfrac{2}{3}d$ 代入一步就能看明白。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\dfrac{a+c}{b+d}=\\dfrac{\\dfrac{2}{3}b+\\dfrac{2}{3}d}{b+d}=\\dfrac{\\dfrac{2}{3}(b+d)}{b+d}=\\dfrac{2}{3}$"
    ],
    "check": "取 $a=2$，$b=3$，$c=4$，$d=6$，满足 $\\dfrac{2}{3}=\\dfrac{4}{6}=\\dfrac{2}{3}$，代入得 $\\dfrac{2+4}{3+6}=\\dfrac{6}{9}=\\dfrac{2}{3}$，正确。",
    "pitfalls": [
      "把两个分数直接相加得到 $\\dfrac{2}{3}+\\dfrac{2}{3}=\\dfrac{4}{3}$。分子相加、分母相加不是两个分数相加，比值不变。"
    ],
    "summary": "已知几个比相等且分母之和不为 $0$，分子之和与分母之和的比仍等于原来的比值。"
  },
  "12": {
    "answer": "24",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "大量重复试验时，某个事件发生的频率会稳定在它的概率附近；所有可能事件的概率之和等于 $1$。已知总数和部分颜色的稳定频率，求剩余颜色的球数时用。"
      }
    ],
    "keys": [
      {
        "q": "红球、黑球、白球共 $60$ 个",
        "m": "只有这三种颜色的球，三种球概率之和是 $1$，总球数是 $60$。",
        "at": [
          [
            1,
            "摸到白球的概率约为 $1-0.15-0.45=0.4$"
          ],
          [
            2,
            "总球数为 $60$ 个"
          ]
        ]
      },
      {
        "q": "摸到红球、黑球的频率分别稳定在 $0.15$ 和 $0.45$",
        "m": "用 $1$ 减去红球和黑球的稳定频率，就是白球的概率估计值。",
        "at": [
          [
            1,
            "摸到红球的概率约为 $0.15$，摸到黑球的概率约为 $0.45$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计布袋中白球的个数",
        "m": "用总球数 $60$ 乘摸到白球的概率。"
      }
    ],
    "idea": "先用 $1$ 减去红球和黑球的稳定频率求出白球的概率，再乘总球数 $60$。",
    "steps": [
      {
        "title": "估计摸到白球的概率",
        "work": [
          "通过多次试验，摸到红球的概率约为 $0.15$，摸到黑球的概率约为 $0.45$",
          "布袋中只有红、黑、白三种球，所以摸到白球的概率约为 $1-0.15-0.45=0.4$"
        ],
        "why": "袋中只有这三种球，摸到红球、黑球、白球的概率加起来等于 $1$。"
      },
      {
        "title": "计算白球的个数",
        "work": [
          "总球数为 $60$ 个，摸到白球的概率约为 $0.4$",
          "估计布袋中白球的个数约是 $60\\times0.4=24$（个）"
        ],
        "why": "白球个数约等于总个数乘摸到白球的概率。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$60\\times0.4=24$"
    ],
    "check": "分别算出三种球的个数：红球约 $60\\times0.15=9$ 个，黑球约 $60\\times0.45=27$ 个，剩下的白球约 $60-9-27=24$ 个，结果一致。",
    "pitfalls": [
      "把红球和黑球的频率相加得 $0.6$，直接用 $60\\times0.6=36$ 当成白球个数，算成了红球与黑球的总数。"
    ],
    "summary": "已知总数和其他颜色的稳定频率求某色球数：先用 $1$ 减去已知频率得该色概率，再乘总球数。"
  },
  "13": {
    "answer": "$5\\sqrt{5}-5$",
    "knowledge": [
      {
        "name": "黄金分割",
        "content": "点 $C$ 把线段 $AB$ 分成较长线段和较短线段，如果较长线段与全长的比等于较短线段与较长线段的比，那么点 $C$ 叫做线段 $AB$ 的黄金分割点，这个比叫做黄金比，等于 $\\dfrac{\\sqrt{5}-1}{2}$。也就是说，较长线段 $=\\dfrac{\\sqrt{5}-1}{2}\\times$ 全长。"
      }
    ],
    "keys": [
      {
        "q": "线段 $AB$ 的黄金分割点（$AC<CB$）",
        "m": "$AC<CB$ 说明 $BC$ 是较长的那一段，所以 $BC=\\dfrac{\\sqrt{5}-1}{2}AB$。",
        "at": [
          [
            1,
            "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC<CB$"
          ]
        ]
      },
      {
        "q": "$AB=10\\text{cm}$",
        "m": "全长 $AB=10$，代入公式计算。",
        "at": [
          [
            1,
            "$BC=\\dfrac{\\sqrt{5}-1}{2}\\times10$"
          ]
        ]
      },
      {
        "q": "结果保留根号",
        "m": "不能把 $\\sqrt{5}$ 换成小数 $2.236$ 或把黄金比换成 $0.618$。",
        "at": [
          [
            1,
            "保留根号，不把 $\\sqrt{5}$ 换成小数"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$BC=$",
        "m": "算出较长段 $BC$ 的精确表达式。"
      }
    ],
    "idea": "由 $AC<CB$ 确定 $BC$ 是较长线段，直接用“较长线段等于全长乘黄金比 $\\dfrac{\\sqrt{5}-1}{2}$”计算。",
    "steps": [
      {
        "title": "套用黄金分割公式求 $BC$",
        "work": [
          "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC<CB$",
          "$\\therefore BC$ 是较长线段，$BC=\\dfrac{\\sqrt{5}-1}{2}AB$（黄金分割的定义）",
          "$BC=\\dfrac{\\sqrt{5}-1}{2}\\times10$（代入 $AB=10$）",
          "$=5(\\sqrt{5}-1)$（$10$ 与分母 $2$ 约分得 $5$）",
          "$=5\\sqrt{5}-5$（cm）（去括号）"
        ],
        "why": "先看括号里的 $AC<CB$，确认要求的是较长段，才直接乘 $\\dfrac{\\sqrt{5}-1}{2}$；题目要求保留根号，不把 $\\sqrt{5}$ 换成小数。"
      }
    ],
    "end": [
      1,
      "$=5\\sqrt{5}-5$"
    ],
    "pitfalls": [
      "没看“结果保留根号”，写成近似值 $6.18$。",
      "把较长段当成较短段，错算成 $10-(5\\sqrt{5}-5)=15-5\\sqrt{5}$。"
    ],
    "summary": "黄金分割求线段长：先分清要求的是较长段还是较短段，较长段等于全长乘 $\\dfrac{\\sqrt{5}-1}{2}$，较短段用全长减较长段。"
  },
  "14": {
    "answer": "$7.7\\text{m}$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。用直角三角形模具测高时，两个直角相等加上公共角，就能证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "写比例式时要把两个直角三角形的对应直角边对齐，切记不要把斜边和直角边弄混。"
      }
    ],
    "keys": [
      {
        "q": "让斜边 $DF$ 保持水平，并且边 $DE$ 与点 $B$ 在同一条直线上",
        "m": "$DF$ 是斜边说明 $\\angle DEF=90^\\circ$；$D$、$E$、$B$ 共线且 $D$、$F$、$C$ 水平共线，所以 $\\triangle DEF$ 与 $\\triangle DCB$ 共用 $\\angle D$。",
        "at": [
          [
            1,
            "$\\because DF$ 是 $\\mathrm{Rt}\\triangle DEF$ 的斜边"
          ],
          [
            1,
            "$\\therefore\\angle EDF=\\angle CDB$（公共角，图中绿色单弧角）"
          ]
        ]
      },
      {
        "q": "$DE=0.4\\text{m}$，$EF=0.3\\text{m}$",
        "m": "$DE$ 和 $EF$ 是 $\\triangle DEF$ 的两条直角边，与大三角形的两条直角边 $DC$ 和 $CB$ 对应。",
        "at": [
          [
            2,
            "$DE=0.4$"
          ],
          [
            2,
            "$EF=0.3$"
          ]
        ]
      },
      {
        "q": "$AC=1.7\\text{m}$，$CD=8\\text{m}$",
        "m": "$CD=8\\text{m}$ 用来算 $BC$；算出 $BC$ 后还要加上 $AC=1.7\\text{m}$ 才是树高 $AB$。",
        "at": [
          [
            2,
            "$DC=8$"
          ],
          [
            3,
            "$AC=1.7$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "树高 $AB$",
        "m": "$AB$ 分为上面的 $BC$ 和下面的 $AC$ 两段，且填空后没有印单位，答案要写上单位 $\\text{m}$。"
      }
    ],
    "idea": "先由斜边 $DF$ 确定 $\\angle DEF=90^\\circ$，证 $\\triangle DEF\\sim\\triangle DCB$ 算出 $BC$，再加上 $AC=1.7\\text{m}$ 得到树高 $AB$。",
    "steps": [
      {
        "title": "证明 $\\triangle DEF\\sim\\triangle DCB$",
        "work": [
          "$\\because DF$ 是 $\\mathrm{Rt}\\triangle DEF$ 的斜边",
          "$\\therefore\\angle DEF=90^\\circ$（斜边所对的角是直角，图中红色直角符号）",
          "$\\because$ 树 $AB$ 垂直于地面，$DC$ 保持水平",
          "$\\therefore\\angle DCB=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle DEF=\\angle DCB$",
          "又 $\\because$ 点 $E$ 在线段 $DB$ 上，点 $F$ 在线段 $DC$ 上",
          "$\\therefore\\angle EDF=\\angle CDB$（公共角，图中绿色单弧角）",
          "$\\therefore\\triangle DEF\\sim\\triangle DCB$（两角分别相等的两个三角形相似，图中橙色与蓝色两个三角形）"
        ],
        "why": "两个三角形都是直角三角形，又共用 $\\angle D$，注意顶点对应顺序：$D$ 对 $D$，直角顶点 $E$ 对 $C$，$F$ 对 $B$。"
      },
      {
        "title": "列比例式求 $BC$",
        "work": [
          "$\\because\\triangle DEF\\sim\\triangle DCB$",
          "$\\therefore\\dfrac{DE}{DC}=\\dfrac{EF}{CB}$（相似三角形的对应边成比例）",
          "$\\dfrac{0.4}{8}=\\dfrac{0.3}{BC}$（代入 $DE=0.4$，$DC=8$，$EF=0.3$）",
          "$0.4\\times BC=8\\times0.3$（交叉相乘）",
          "$0.4\\times BC=2.4$",
          "$BC=6$（m）（两边都除以 $0.4$）"
        ],
        "why": "$DE$ 和 $DC$ 都是 $\\angle D$ 的邻边直角边，$EF$ 和 $BC$ 都是 $\\angle D$ 的对边直角边，千万不要把斜边 $DF$ 当成 $DC$ 的对应边。"
      },
      {
        "title": "加上 $AC$ 求树高 $AB$",
        "work": [
          "$\\because BC=6$（m），$AC=1.7$（m）",
          "$\\therefore AB=BC+AC=6+1.7=7.7$（m）"
        ],
        "why": "$BC$ 只是水平线 $DC$ 以上那一段树高，还要把离地面的高度 $AC=1.7\\text{m}$ 加上。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore AB=BC+AC=6+1.7=7.7$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 384.14\"><polygon points=\"46.16,267.8 341.67,267.8 341.67,46.16\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"46.16,267.8 105.27,223.47 138.51,267.8\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"31.39\" y1=\"330.59\" x2=\"363.84\" y2=\"330.59\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.16\" y1=\"330.59\" x2=\"46.16\" y2=\"267.8\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.16\" y1=\"267.8\" x2=\"341.67\" y2=\"46.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.16\" y1=\"267.8\" x2=\"341.67\" y2=\"267.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"341.67\" y1=\"330.59\" x2=\"341.67\" y2=\"46.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.27\" y1=\"223.47\" x2=\"138.51\" y2=\"267.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"98.87,228.27 103.67,234.67 110.07,229.87\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"331.67,267.8 331.67,257.8 341.67,257.8\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M63.76,254.6 A22,22 0 0,1 68.16,267.8\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"46.16\" cy=\"267.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.16\" y=\"272.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"105.27\" cy=\"223.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"95.27\" y=\"214.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"138.51\" cy=\"267.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.51\" y=\"284.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"341.67\" cy=\"267.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.67\" y=\"272.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"341.67\" cy=\"46.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.67\" y=\"50.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"341.67\" cy=\"330.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336.67\" y=\"348.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"349.67\" y=\"303.19\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1.7m</text><text x=\"223.94\" y=\"285.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">CD = 8m</text><text x=\"129.58\" y=\"247.63\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">0.3m</text><text x=\"51.71\" y=\"237.63\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">0.4m</text></svg>",
        "caption": "模具 $\\triangle DEF$ 与大树构成的 $\\triangle DCB$ 几何示意图（为看清直角，模具按比例放大绘制）",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "直角三角形模具 $\\triangle DEF$（$\\angle DEF=90^\\circ$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "与模具相似的 $\\triangle DCB$（$\\angle DCB=90^\\circ$）"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "模具直角边 $EF=0.3\\text{m}$、直角边尺寸及直角 $\\angle DEF$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "公共角 $\\angle EDF=\\angle CDB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没有看清“斜边 $DF$”，把 $DF$ 当成直角边去和 $DC$ 对应，列成 $\\dfrac{0.5}{8}=\\dfrac{0.3}{BC}$，会算错成 $BC=4.8\\text{m}$。",
      "算出 $BC=6\\text{m}$ 就直接当成树高，忘记加上 $AC=1.7\\text{m}$，或者填空时忘记带单位 $\\text{m}$。"
    ],
    "summary": "直角模具测高：先找准模具的直角顶点，按对应顶点写相似和比例式，最后别忘加上眼睛离地面的高度。"
  },
  "15": {
    "answer": "2",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "两个三角形如果有公共角，再有一组角相等，就能直接判定相似。从公共角出发找包含它的两个三角形，是最快的找相似方法。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "证出相似后，按对应顶点的顺序写出比例式，代入三条已知边长就能算出第四条边长。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle CAB=\\angle CBD$",
        "m": "$\\angle CBD$ 就是 $\\angle CBE$，这给出了一对相等的角。",
        "at": [
          [
            1,
            "$\\because\\angle CAB=\\angle CBD$"
          ]
        ]
      },
      {
        "q": "$\\angle C$ 同时在 $\\triangle BCE$ 和 $\\triangle ACB$ 里",
        "src": "题图",
        "m": "$\\angle BCE=\\angle ACB$ 是公共角，凑齐两对等角就能证相似。",
        "at": [
          [
            1,
            "$\\angle BCE=\\angle ACB$（公共角）"
          ]
        ]
      },
      {
        "q": "$AB=4$，$AC=6$，$BC=5$",
        "m": "这三条边都在 $\\triangle BCE\\sim\\triangle ACB$ 的比例式里，代入就能算出 $BE$。",
        "at": [
          [
            2,
            "$\\dfrac{BE}{4}=\\dfrac{5}{6}$"
          ]
        ]
      },
      {
        "q": "$BD=\\frac{16}{3}$",
        "m": "点 $E$ 在线段 $BD$ 上，算出 $BE$ 后用 $BD-BE$ 就得到 $DE$。",
        "at": [
          [
            3,
            "$\\because BD=\\dfrac{16}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$DE$ 的长",
        "m": "先求 $BE$，再用 $BD$ 减 $BE$。"
      }
    ],
    "idea": "由已知等角和公共角 $\\angle C$ 证 $\\triangle BCE\\sim\\triangle ACB$，先求出 $BE$，再用 $DE=BD-BE$ 算出 $DE$。",
    "steps": [
      {
        "title": "证明 $\\triangle BCE\\sim\\triangle ACB$",
        "work": [
          "$\\because\\angle CAB=\\angle CBD$，且点 $E$ 在线段 $BD$ 上",
          "$\\therefore\\angle CBE=\\angle CAB$",
          "在 $\\triangle BCE$ 和 $\\triangle ACB$ 中，$\\angle CBE=\\angle CAB$，$\\angle BCE=\\angle ACB$（公共角）",
          "$\\therefore\\triangle BCE\\sim\\triangle ACB$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\angle CAB$ 在 $\\triangle ACB$ 里，$\\angle CBE$ 在 $\\triangle BCE$ 里，两个三角形正好共用 $\\angle C$。"
      },
      {
        "title": "列比例式求 $BE$",
        "work": [
          "$\\because\\triangle BCE\\sim\\triangle ACB$",
          "$\\therefore\\dfrac{BE}{AB}=\\dfrac{BC}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{BE}{4}=\\dfrac{5}{6}$（代入 $AB=4$，$BC=5$，$AC=6$）",
          "$6BE=20$（交叉相乘）",
          "$BE=\\dfrac{10}{3}$（两边都除以 $6$ 并约分）"
        ],
        "why": "顶点对应是 $B$ 对 $A$、$C$ 对 $C$、$E$ 对 $B$，所以第 1、3 个字母 $BE$ 对 $AB$，第 1、2 个字母 $BC$ 对 $AC$。"
      },
      {
        "title": "求 $DE$",
        "work": [
          "$\\because BD=\\dfrac{16}{3}$，$BE=\\dfrac{10}{3}$",
          "$\\therefore DE=BD-BE=\\dfrac{16}{3}-\\dfrac{10}{3}=2$"
        ],
        "why": "点 $E$ 在对角线 $BD$ 上，$BD$ 等于 $BE$ 加上 $DE$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore DE=BD-BE=\\dfrac{16}{3}-\\dfrac{10}{3}=2$"
    ],
    "pitfalls": [
      "写比例式时没有按对应顶点对齐，误把 $BE$ 和 $AC$ 配成对应边，写成 $\\dfrac{BE}{AC}=\\dfrac{BC}{AB}$，会错算出 $BE=\\dfrac{15}{2}$。",
      "算出 $BE=\\dfrac{10}{3}$ 就当成答案填进去，忘记还要用 $BD-BE$ 求 $DE$。"
    ],
    "summary": "已知一对等角求线段长：寻找共用同一个顶角的两个三角形证相似，按对应顶点列比例式求解。"
  },
  "16": {
    "answer": "$2\\sqrt{3}$",
    "knowledge": [
      {
        "name": "一线三垂直（K 字形）全等模型",
        "content": "一条直线上有三个直角顶点，若斜边或一组对应直角边相等，则这两个直角三角形全等。在矩形中看到垂直的线段交到邻边上，先想到这个模型。"
      },
      {
        "name": "正方形的判定",
        "content": "有一组邻边相等的矩形是正方形。证出矩形 $AEFG$ 中 $AE=EF$ 后，它就是正方形，从而 $AG=AE$。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "两个直角三角形中，如果有一对锐角相等，它们就相似，列比例式能把要求的边写成平方形式。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$ 中，$DE$ 平分 $\\angle ADC$",
        "m": "$\\angle CDE=45^\\circ$，得等腰直角三角形 $DCE$，于是 $AB=CD=CE=3$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形，$DE$ 平分 $\\angle ADC$"
          ]
        ]
      },
      {
        "q": "$EF\\perp AE$",
        "m": "在边 $BC$ 上形成三个直角（$\\angle B=\\angle AEF=\\angle C=90^\\circ$），配合 $AB=CE$ 证出 $\\triangle ABE\\cong\\triangle ECF$。",
        "at": [
          [
            2,
            "$\\because EF\\perp AE$"
          ]
        ]
      },
      {
        "q": "作矩形 $AEFG$",
        "m": "结合 $AE=EF$ 可知矩形 $AEFG$ 是正方形，所以 $AG=AE$、$\\angle G=\\angle GAE=90^\\circ$。",
        "at": [
          [
            2,
            "$\\because$ 四边形 $AEFG$ 是矩形，且 $AE=EF$"
          ]
        ]
      },
      {
        "q": "$CE=3$，$AH=4$",
        "m": "$AB=CE=3$，$AH=4$，代入相似比例式得 $AE^2=3\\times4=12$。",
        "at": [
          [
            1,
            "$\\therefore CD=CE=3$"
          ],
          [
            3,
            "$AH=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AE=$",
        "m": "用 $AG=AE$ 把比例式化成关于 $AE^2$ 的等式，再开算术平方根。"
      }
    ],
    "idea": "先用角平分线得 $AB=CD=CE=3$，再用一线三垂直证 $\\triangle ABE\\cong\\triangle ECF$ 得正方形 $AEFG$（$AG=AE$），最后证 $\\triangle AGH\\sim\\triangle ABE$ 求出 $AE$。",
    "steps": [
      {
        "title": "由角平分线求 $AB$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$DE$ 平分 $\\angle ADC$",
          "$\\therefore\\angle B=\\angle C=\\angle ADC=\\angle DAB=90^\\circ$，$AB=CD$（矩形的四个角都是直角，对边相等）",
          "$\\therefore\\angle CDE=\\dfrac{1}{2}\\angle ADC=45^\\circ$（角平分线的定义）",
          "在 $\\mathrm{Rt}\\triangle DCE$ 中，$\\angle DEC=90^\\circ-45^\\circ=45^\\circ=\\angle CDE$（直角三角形的两个锐角互余）",
          "$\\therefore CD=CE=3$（等角对等边），$\\therefore AB=CD=3$"
        ],
        "why": "矩形里出现 $90^\\circ$ 角的平分线，一定会切出等腰直角三角形，先算出 $AB=3$ 为后面证全等铺路。"
      },
      {
        "title": "证 $\\triangle ABE\\cong\\triangle ECF$，得出 $AG=AE$",
        "work": [
          "$\\because EF\\perp AE$，$\\therefore\\angle AEF=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle AEB+\\angle FEC=180^\\circ-90^\\circ=90^\\circ$（平角的定义）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle BAE+\\angle AEB=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle BAE=\\angle FEC$（同角的余角相等）",
          "在 $\\triangle ABE$ 和 $\\triangle ECF$ 中，$\\angle BAE=\\angle FEC$，$AB=EC=3$，$\\angle B=\\angle C=90^\\circ$",
          "$\\therefore\\triangle ABE\\cong\\triangle ECF$（ASA）",
          "$\\therefore AE=EF$（全等三角形的对应边相等）",
          "$\\because$ 四边形 $AEFG$ 是矩形，且 $AE=EF$",
          "$\\therefore$ 四边形 $AEFG$ 是正方形（有一组邻边相等的矩形是正方形）",
          "$\\therefore AG=AE$，$\\angle G=\\angle GAE=90^\\circ$（正方形的四条边都相等，四个角都是直角）"
        ],
        "why": "三个直角排在边 $BC$ 上，正好是一线三垂直；由于 $AB=EC$，两三角形不仅相似，还全等，顺势把矩形 $AEFG$ 升级成正方形。"
      },
      {
        "title": "证 $\\triangle AGH\\sim\\triangle ABE$，求 $AE$",
        "work": [
          "$\\because\\angle GAE=\\angle DAB=90^\\circ$",
          "$\\therefore\\angle GAH+\\angle DAE=90^\\circ$，$\\angle BAE+\\angle DAE=90^\\circ$",
          "$\\therefore\\angle GAH=\\angle BAE$（同角的余角相等）",
          "又 $\\because\\angle G=\\angle B=90^\\circ$",
          "$\\therefore\\triangle AGH\\sim\\triangle ABE$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AG}{AB}=\\dfrac{AH}{AE}$（相似三角形的对应边成比例）",
          "$\\because AG=AE$，$AB=3$，$AH=4$",
          "$\\therefore\\dfrac{AE}{3}=\\dfrac{4}{AE}$",
          "$AE^2=12$（交叉相乘）",
          "$\\therefore AE=\\sqrt{12}=2\\sqrt{3}$（$AE>0$，取算术平方根并化简）"
        ],
        "why": "已知 $AH=4$ 在 $\\triangle AGH$ 的斜边上，$AB=3$ 在 $\\triangle ABE$ 的直角边上，证这两个直角三角形相似并代入 $AG=AE$，就把 $AE$ 单独解出来了。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore AE=\\sqrt{12}=2\\sqrt{3}$"
    ],
    "check": "反算各边验证是否落在边内：$AE=2\\sqrt{3}$ 时，在 $\\mathrm{Rt}\\triangle ABE$ 中 $BE=\\sqrt{(2\\sqrt{3})^2-3^2}=\\sqrt{3}$，因为 $\\sqrt{3}>1$，所以 $AD=BC=\\sqrt{3}+3>4=AH$；在 $\\mathrm{Rt}\\triangle AGH$ 中 $GH=\\sqrt{4^2-(2\\sqrt{3})^2}=2<2\\sqrt{3}=GF$，点 $H$ 确实在线段 $AD$ 和 $FG$ 上，完全自洽。",
    "pitfalls": [
      "没有发现 $AB=EC=3$，只证出 $\\triangle ABE\\sim\\triangle ECF$ 而没证出全等，就推不出 $AG=AE$。",
      "结果写成 $\\sqrt{12}$ 而没有化简成最简二次根式 $2\\sqrt{3}$。"
    ],
    "summary": "矩形里见角平分线先找等腰直角三角形，见垂直先用一线三垂直证全等或相似，再用比例式建立边长方程。"
  },
  "17": {
    "answer": "$AC=10$",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理的推论",
        "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例。即在 $\\triangle ABC$ 中，当 $DE\\parallel BC$ 时，有 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 或 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$。"
      }
    ],
    "keys": [
      {
        "q": "$DE\\parallel BC$",
        "m": "平行于底边 $BC$，可以直接写出对应线段成比例 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$。",
        "at": [
          [
            1,
            "$\\because DE\\parallel BC$"
          ]
        ]
      },
      {
        "q": "$AD=2$，$DB=3$",
        "m": "把两段相加就能得到整条边 $AB=2+3=5$。",
        "at": [
          [
            1,
            "$\\because AD=2$，$DB=3$"
          ]
        ]
      },
      {
        "q": "$AE=4$",
        "m": "代入比例式就能直接求出 $AC$。",
        "at": [
          [
            1,
            "$\\dfrac{2}{5}=\\dfrac{4}{AC}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AC$ 的长",
        "m": "注意要求的是整条边 $AC$，不是下面那一段 $EC$。"
      }
    ],
    "idea": "先算出总边长 $AB=AD+DB=5$，再由 $DE\\parallel BC$ 列出 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 直接求出 $AC$。",
    "steps": [
      {
        "title": "先算 $AB$，再列比例式求 $AC$",
        "work": [
          "$\\because AD=2$，$DB=3$",
          "$\\therefore AB=AD+DB=2+3=5$",
          "$\\because DE\\parallel BC$",
          "$\\therefore\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
          "$\\dfrac{2}{5}=\\dfrac{4}{AC}$（代入 $AD=2$，$AB=5$，$AE=4$）",
          "$2AC=20$（交叉相乘）",
          "$AC=10$（两边都除以 $2$）"
        ],
        "why": "题目问的是整条边 $AC$，直接用“上比全等于上比全”一次就能算出 $AC$，省去再加 $AE$ 的步骤。"
      }
    ],
    "end": [
      1,
      "$AC=10$"
    ],
    "check": "换“上比下等于上比下”检验：由 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$ 得 $\\dfrac{2}{3}=\\dfrac{4}{EC}$，解得 $EC=6$，于是 $AC=AE+EC=4+6=10$，结果一致。",
    "pitfalls": [
      "把 $\\dfrac{AD}{DB}=\\dfrac{AE}{AC}$ 当成比例式，把 $DB=3$ 当成全长 $AB$，会错算出 $AC=6$。"
    ],
    "summary": "三角形里有一条平行于底边的线段，列比例式时两边必须对应一致：要么都是“上比全”，要么都是“上比下”。"
  },
  "18": {
    "answer": "（1）作图见图解，$A_1(4, 2)$，$B_1(2, -4)$；（2）作图见图解，$A_2(0, 2)$，$B_2(-1, -1)$；（3）能，位似中心 $M$ 的坐标为 $(-4, 2)$",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心，在同侧按相似比 $k:1$ 放大图形时，每个点的横、纵坐标都乘 $k$。作位似图形时，先算对应顶点坐标，再描点连线。"
      },
      {
        "name": "坐标系中的图形平移",
        "content": "图形向左平移 $a$ 个单位，每个点的横坐标减 $a$；向上平移 $b$ 个单位，每个点的纵坐标加 $b$。"
      },
      {
        "name": "找位似中心的方法",
        "content": "两个位似图形的对应顶点所在直线一定相交于同一点，这个交点就是位似中心。连接至少两组对应顶点并延长，看交点坐标即可确定位似中心。"
      }
    ],
    "keys": [
      {
        "q": "$O(0, 0)$、$A(2, 1)$、$B(1, -2)$",
        "m": "后面放大和平移都要在这三个原顶点坐标的基础上计算。",
        "at": [
          [
            1,
            "由 $A(2,1)$ 得 $A_1(2\\times2,\\ 1\\times2)$"
          ],
          [
            2,
            "由 $O(0,0)$ 得 $O_2(0-2,\\ 0+1)$"
          ]
        ]
      },
      {
        "q": "在 $y$ 轴的右侧画出 $\\triangle OAB$ 的一个位似 $\\triangle OA_1B_1$，使它与 $\\triangle OAB$ 的相似比为 $2:1$",
        "m": "$\\triangle OAB$ 在 $y$ 轴右侧，新图形也在 $y$ 轴右侧，说明同侧放大 $2$ 倍，坐标都乘 $2$。",
        "at": [
          [
            1,
            "两三角形在原点 $O$ 的同侧，把横、纵坐标都乘 $2$"
          ]
        ]
      },
      {
        "q": "向左平移 $2$ 个单位，再向上平移 $1$ 个单位",
        "m": "每个点的横坐标减 $2$、纵坐标加 $1$。",
        "at": [
          [
            2,
            "横坐标都减 $2$，纵坐标都加 $1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "判断 $\\triangle OA_1B_1$ 与 $\\triangle O_2A_2B_2$，能否是关于某一点 $M$ 为位似中心的位似图形",
        "m": "把两组对应顶点连线延长找交点，再验证第三组对应顶点连线也过这个点。"
      }
    ],
    "idea": "第（1）问把坐标乘 $2$ 描点连线；第（2）问横坐标减 $2$、纵坐标加 $1$ 描点连线；第（3）问画三组对应顶点的连线，找出共同交点 $M$。",
    "steps": [
      {
        "title": "（1）算坐标并画位似 $\\triangle OA_1B_1$",
        "work": [
          "$\\because$ 位似中心是原点 $O$，相似比为 $2:1$，且都在 $y$ 轴右侧",
          "$\\therefore$ 两三角形在原点 $O$ 的同侧，把横、纵坐标都乘 $2$",
          "点 $O(0,0)$ 的对应点仍是 $O(0,0)$",
          "由 $A(2,1)$ 得 $A_1(2\\times2,\\ 1\\times2)$，即 $A_1(4,2)$",
          "由 $B(1,-2)$ 得 $B_1(1\\times2,\\ (-2)\\times2)$，即 $B_1(2,-4)$",
          "在坐标系中描出点 $O$、$A_1$、$B_1$ 并顺次连接，得到 $\\triangle OA_1B_1$（图中红色三角形）"
        ],
        "why": "先看“在 $y$ 轴右侧”，确定和原三角形在原点同侧，乘的是正数 $2$ 不是 $-2$。"
      },
      {
        "title": "（2）算坐标并画平移后的 $\\triangle O_2A_2B_2$",
        "work": [
          "向左平移 $2$ 个单位、向上平移 $1$ 个单位，横坐标都减 $2$，纵坐标都加 $1$",
          "由 $O(0,0)$ 得 $O_2(0-2,\\ 0+1)$，即 $O_2(-2,1)$",
          "由 $A(2,1)$ 得 $A_2(2-2,\\ 1+1)$，即 $A_2(0,2)$",
          "由 $B(1,-2)$ 得 $B_2(1-2,\\ -2+1)$，即 $B_2(-1,-1)$",
          "在坐标系中描出点 $O_2$、$A_2$、$B_2$ 并顺次连接，得到 $\\triangle O_2A_2B_2$（图中蓝色三角形）"
        ],
        "why": "平移规律是“左减右加改横坐标，上加下减改纵坐标”。"
      },
      {
        "title": "（3）找对应顶点连线的交点，确定位似中心 $M$",
        "work": [
          "能。$\\triangle OA_1B_1$ 与 $\\triangle O_2A_2B_2$ 的对应边互相平行，且相似比为 $2:1$",
          "分别连接对应顶点 $A_1$ 与 $A_2$、$O$ 与 $O_2$、$B_1$ 与 $B_2$ 并向左上延长（图中绿色虚线）",
          "直线 $A_1A_2$ 经过 $A_1(4,2)$ 和 $A_2(0,2)$，是水平直线 $y=2$",
          "点 $O(0,0)$ 到点 $O_2(-2,1)$ 是向左 $2$ 格、向上 $1$ 格，再按同样步幅向左 $2$ 格、向上 $1$ 格到达点 $(-4,2)$",
          "检查点 $B_1(2,-4)$ 到点 $B_2(-1,-1)$：向左 $3$ 格、向上 $3$ 格，再向左 $3$ 格、向上 $3$ 格也正好到达点 $(-4,2)$",
          "$\\therefore$ 三条对应顶点连线交于同一点 $M(-4,2)$，即位似中心 $M$ 的坐标为 $(-4,2)$"
        ],
        "why": "位似图形的对应顶点连线必过同一个位似中心；因为相似比是 $2:1$，$O_2$、$A_2$、$B_2$ 恰好分别是 $MO$、$MA_1$、$MB_1$ 的中点，用网格步数就能精准定位并验算。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "即位似中心 $M$ 的坐标为 $(-4,2)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 355.77\"><line x1=\"29.4\" y1=\"29.4\" x2=\"29.4\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"66.5\" y1=\"29.4\" x2=\"66.5\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"103.7\" y1=\"29.4\" x2=\"103.7\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"140.8\" y1=\"29.4\" x2=\"140.8\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"177.9\" y1=\"29.4\" x2=\"177.9\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"252.1\" y1=\"29.4\" x2=\"252.1\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"289.2\" y1=\"29.4\" x2=\"289.2\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"326.3\" y1=\"29.4\" x2=\"326.3\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"363.5\" y1=\"29.4\" x2=\"363.5\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"400.6\" y1=\"29.4\" x2=\"400.6\" y2=\"326.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"304.1\" x2=\"400.6\" y2=\"304.1\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"267.0\" x2=\"400.6\" y2=\"267.0\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"229.8\" x2=\"400.6\" y2=\"229.8\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"192.7\" x2=\"400.6\" y2=\"192.7\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"118.5\" x2=\"400.6\" y2=\"118.5\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"81.4\" x2=\"400.6\" y2=\"81.4\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><line x1=\"29.4\" y1=\"44.3\" x2=\"400.6\" y2=\"44.3\" stroke=\"#e5e7eb\" stroke-width=\"0.9\"/><polygon points=\"215,155.62 363.46,81.38 289.23,304.08\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"140.77,118.5 215,81.38 177.88,192.73\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"155.62\" x2=\"408\" y2=\"155.62\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"215\" y1=\"333.77\" x2=\"215\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,155.62 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M215,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"66.54\" y1=\"152.62\" x2=\"66.54\" y2=\"158.62\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"140.77\" y1=\"152.62\" x2=\"140.77\" y2=\"158.62\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"289.23\" y1=\"152.62\" x2=\"289.23\" y2=\"158.62\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"363.46\" y1=\"152.62\" x2=\"363.46\" y2=\"158.62\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"212\" y1=\"304.08\" x2=\"218\" y2=\"304.08\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"212\" y1=\"229.85\" x2=\"218\" y2=\"229.85\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"212\" y1=\"81.38\" x2=\"218\" y2=\"81.38\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"66.54\" y1=\"81.38\" x2=\"363.46\" y2=\"81.38\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.54\" y1=\"81.38\" x2=\"215\" y2=\"155.62\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.54\" y1=\"81.38\" x2=\"289.23\" y2=\"304.08\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"215,155.62 289.23,118.5 252.12,229.85\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"215,155.62 363.46,81.38 289.23,304.08\" stroke=\"#e11d48\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"140.77,118.5 215,81.38 177.88,192.73\" stroke=\"#2563eb\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"173.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"223\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"62.54\" y=\"171.62\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">-4</text><text x=\"122\" y=\"170\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">-2</text><text x=\"285.23\" y=\"171.62\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">2</text><text x=\"359.46\" y=\"171.62\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">4</text><text x=\"197\" y=\"308.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">-4</text><text x=\"197\" y=\"233.85\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">-2</text><text x=\"201\" y=\"74.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#9ca3af\">2</text><circle cx=\"215\" cy=\"155.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"200\" y=\"170.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"289.23\" cy=\"118.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"295.23\" y=\"132.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"252.12\" cy=\"229.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.12\" y=\"235.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"363.46\" cy=\"81.38\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"368.46\" y=\"75.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"289.23\" cy=\"304.08\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"295.23\" y=\"310.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"140.77\" cy=\"118.5\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"133\" y=\"103\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">O<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"215\" cy=\"81.38\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"221\" y=\"74.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"177.88\" cy=\"192.73\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"154.88\" y=\"204.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"66.54\" cy=\"81.38\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"52.54\" y=\"72.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text></svg>",
        "caption": "$\\triangle OAB$ 经位似放大、平移后的图形及位似中心 $M(-4,2)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "第（1）问所作的位似三角形 $\\triangle OA_1B_1$"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "第（2）问所作的平移三角形 $\\triangle O_2A_2B_2$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "对应顶点连线 $A_1A_2$、$OO_2$、$B_1B_2$，相交于位似中心 $M(-4,2)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问把“向上平移 $1$ 个单位”错算成纵坐标减 $1$，会把 $B_2$ 错算成 $(-1,-3)$。",
      "第（3）问只画两条连线没有验证第三条，或者把 $O$ 错当成位似中心。"
    ],
    "summary": "坐标系作图先算点坐标再描点；找两个图形的位似中心，连接三组对应顶点并延长，看三条连线是否交于同一点。"
  },
  "19": {
    "answer": "（1）$120$；（2）$120$；（3）$\\dfrac{3}{5}$",
    "knowledge": [
      {
        "name": "条形统计图与扇形统计图的结合",
        "content": "找一个在两幅图里同时知道“人数”和“百分比”的等级，用“该等级人数 $\\div$ 该等级所占百分比”就能算出样本总人数 $m$。"
      },
      {
        "name": "用样本估计总体",
        "content": "总体中某等级的估计人数 $=$ 总体总人数 $\\times$ 样本中该等级所占的比例。"
      },
      {
        "name": "不放回抽样的列表法求概率",
        "content": "从 $n$ 个人里随机选 $2$ 个人，不能重复选同一个人，列表时要把表格主对角线（同一个人被选两次）划掉，剩下的 $n(n-1)$ 格才是等可能结果。"
      }
    ],
    "keys": [
      {
        "q": "条形图中“较差”有 $18$ 人，扇形图中“较差”占 $15\\%$",
        "src": "题图",
        "m": "“较差”是唯一同时知道人数和百分比的等级，用 $18\\div15\\%$ 算出总人数 $m$。",
        "at": [
          [
            1,
            "“较差”等级有 $18$ 人"
          ],
          [
            1,
            "“较差”等级占 $15\\%$"
          ]
        ]
      },
      {
        "q": "条形图中“优秀”有 $24$ 人",
        "src": "题图",
        "m": "样本中“优秀”占 $\\dfrac{24}{120}$，再乘全年级 $600$ 人即可估计。",
        "at": [
          [
            2,
            "“优秀”等级有 $24$ 人"
          ]
        ]
      },
      {
        "q": "共有 $600$ 名学生",
        "m": "$600$ 是总体总人数，乘样本中“优秀”的比例得到估计人数。",
        "at": [
          [
            2,
            "$600\\times\\dfrac{24}{120}=120$"
          ]
        ]
      },
      {
        "q": "有三名女生和两名男生。现从这五名同学中随机挑选两名同学",
        "m": "选出的是两名不同同学，属于不放回抽样，共 $5\\times4=20$ 种等可能结果。",
        "at": [
          [
            3,
            "共有 $20$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "选中的两名同学恰好是一男一女的概率",
        "m": "在表格里数出“一男一女”的格子数，除以 $20$。"
      }
    ],
    "idea": "第（1）问用“较差”的人数除以“较差”所占的百分比求 $m$；第（2）问用样本中“优秀”的比例乘 $600$；第（3）问给 $5$ 人编字母列 $5\\times5$ 的表（划掉对角线）求概率。",
    "steps": [
      {
        "title": "（1）求抽取的总人数 $m$",
        "work": [
          "由条形图知“较差”等级有 $18$ 人，由扇形图知“较差”等级占 $15\\%$",
          "$m=18\\div15\\%=18\\div0.15=120$"
        ],
        "why": "只有“较差”等级在两幅图里数据都完整，先从它入手算出总人数。"
      },
      {
        "title": "（2）估计全年级“优秀”的学生人数",
        "work": [
          "由条形图知样本中“优秀”等级有 $24$ 人，占样本的比例为 $\\dfrac{24}{120}=\\dfrac{1}{5}$",
          "$600\\times\\dfrac{24}{120}=120$（人）"
        ],
        "why": "用样本中“优秀”所占的比例来估计全年级 $600$ 人中“优秀”的比例。"
      },
      {
        "title": "（3）列表求恰好是一男一女的概率",
        "work": [
          "用 $A$、$B$、$C$ 分别表示三名女生，用 $D$、$E$ 分别表示两名男生",
          "随机挑选两名不同同学，列表见图解（划掉同一人出现两次的 $5$ 个对角线格子）",
          "由表格可知，共有 $20$ 种等可能的结果",
          "其中恰好是一男一女的结果有 $(A,D)$、$(A,E)$、$(B,D)$、$(B,E)$、$(C,D)$、$(C,E)$、$(D,A)$、$(D,B)$、$(D,C)$、$(E,A)$、$(E,B)$、$(E,C)$，共 $12$ 种（图中红色底色格子）",
          "$\\therefore P(\\text{恰好一男一女})=\\dfrac{12}{20}=\\dfrac{3}{5}$"
        ],
        "why": "挑选两名同学不能重复选同一个人，所以要划掉对角线；列表能把“先女后男”和“先男后女”全部清楚地列出来。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore P(\\text{恰好一男一女})=\\dfrac{12}{20}=\\dfrac{3}{5}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 426 228\"><rect x=\"76\" y=\"48\" width=\"68\" height=\"34\" fill=\"#f3f4f6\"/><line x1=\"90\" y1=\"74\" x2=\"130\" y2=\"56\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><rect x=\"280\" y=\"48\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"348\" y=\"48\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"144\" y=\"82\" width=\"68\" height=\"34\" fill=\"#f3f4f6\"/><line x1=\"158\" y1=\"108\" x2=\"198\" y2=\"90\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><rect x=\"280\" y=\"82\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"348\" y=\"82\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"212\" y=\"116\" width=\"68\" height=\"34\" fill=\"#f3f4f6\"/><line x1=\"226\" y1=\"142\" x2=\"266\" y2=\"124\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><rect x=\"280\" y=\"116\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"348\" y=\"116\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"76\" y=\"150\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"144\" y=\"150\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"212\" y=\"150\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"280\" y=\"150\" width=\"68\" height=\"34\" fill=\"#f3f4f6\"/><line x1=\"294\" y1=\"176\" x2=\"334\" y2=\"158\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><rect x=\"76\" y=\"184\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"144\" y=\"184\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"212\" y=\"184\" width=\"68\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"348\" y=\"184\" width=\"68\" height=\"34\" fill=\"#f3f4f6\"/><line x1=\"362\" y1=\"210\" x2=\"402\" y2=\"192\" stroke=\"#9ca3af\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"76\" y1=\"10\" x2=\"76\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"144\" y1=\"10\" x2=\"144\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"212\" y1=\"10\" x2=\"212\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"280\" y1=\"10\" x2=\"280\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"348\" y1=\"10\" x2=\"348\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"416\" y1=\"10\" x2=\"416\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"10\" x2=\"416\" y2=\"10\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"48\" x2=\"416\" y2=\"48\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"82\" x2=\"416\" y2=\"82\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"116\" x2=\"416\" y2=\"116\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"150\" x2=\"416\" y2=\"150\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"184\" x2=\"416\" y2=\"184\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"218\" x2=\"416\" y2=\"218\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"10\" y1=\"10\" x2=\"76\" y2=\"48\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"72\" y=\"24\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\">第2人</text><text x=\"14\" y=\"42\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#1f2937\">第1人</text><text x=\"110\" y=\"34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">A</text><text x=\"178\" y=\"34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">B</text><text x=\"246\" y=\"34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">C</text><text x=\"314\" y=\"34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#16a34a\">D</text><text x=\"382\" y=\"34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#16a34a\">E</text><text x=\"43\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">A</text><text x=\"178\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"246\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"314\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(A, D)</text><text x=\"382\" y=\"70\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(A, E)</text><text x=\"43\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">B</text><text x=\"110\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"246\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"314\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(B, D)</text><text x=\"382\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(B, E)</text><text x=\"43\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">C</text><text x=\"110\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"178\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"314\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(C, D)</text><text x=\"382\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(C, E)</text><text x=\"43\" y=\"172\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#16a34a\">D</text><text x=\"110\" y=\"172\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(D, A)</text><text x=\"178\" y=\"172\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(D, B)</text><text x=\"246\" y=\"172\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(D, C)</text><text x=\"382\" y=\"172\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(D, E)</text><text x=\"43\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#16a34a\">E</text><text x=\"110\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(E, A)</text><text x=\"178\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(E, B)</text><text x=\"246\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(E, C)</text><text x=\"314\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(E, D)</text></svg>",
        "caption": "第（3）问不放回挑两人的 $5\\times5$ 列表（$A,B,C$ 为女生，$D,E$ 为男生）",
        "legend": [
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "表头蓝色字母 $A$、$B$、$C$ 表示三名女生"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "表头绿色字母 $D$、$E$ 表示两名男生"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好一男一女的 $12$ 种结果（总计 $20$ 种等可能结果）"
          }
        ]
      }
    ],
    "check": "核对第（1）问：样本总人数 $120$ 时，“良好”人数为 $120\\times40\\%=48$ 人，四档人数之和 $24+48+30+18=120$，完全吻合。",
    "pitfalls": [
      "第（3）问忘记“不能选同一个人”，把总结果数错算成 $5\\times5=25$，得到错误概率 $\\dfrac{12}{25}$。",
      "第（3）问漏数“先选男生、后选女生”的 $6$ 种结果，只算了 $6$ 种，会错算出 $\\dfrac{6}{20}=\\dfrac{3}{10}$。"
    ],
    "summary": "双统计图先找同时有数和百分比的项算总数；不放回抽两人列表时划掉对角线，再用符合格数除以总格数。"
  },
  "20": {
    "answer": "城楼的高度为 $5.9$ 米",
    "knowledge": [
      {
        "name": "作水平辅助线构造相似三角形",
        "content": "当人眼、障碍物顶端和目标顶端在一条斜直线上时，过人眼作一条水平线，就能把斜线和竖直线围成两个共用锐角的直角三角形，从而用相似求高度差。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个相似直角三角形的竖直边之比等于水平边之比。注意求出的是人眼水平线以上的高度，最后还要加上人眼离地面的高度，再减去人物身高。"
      }
    ],
    "keys": [
      {
        "q": "他自己的眼睛、凉亭顶端、小亮头顶三点恰好在一条直线上",
        "m": "点 $A$、$C$、$E$ 共线，过点 $A$ 作水平辅助线就能得到相似三角形 $\\triangle ACG\\sim\\triangle AEH$。",
        "at": [
          [
            2,
            "点 $A$、$C$、$E$ 在同一条直线上"
          ]
        ]
      },
      {
        "q": "$AB$ 为 $1.6$ 米，凉亭顶端离地面的距离 $CD$ 为 $1.9$ 米",
        "m": "凉亭顶端比小明眼睛高出 $CG=1.9-1.6=0.3$ 米。",
        "at": [
          [
            1,
            "$\\therefore CG=CD-GD=1.9-1.6=0.3$"
          ]
        ]
      },
      {
        "q": "$BD$ 为 $2$ 米，凉亭离城楼底部的距离 $DF$ 为 $38$ 米",
        "m": "水平距离 $AG=2$ 米，$AH=2+38=40$ 米。",
        "at": [
          [
            1,
            "$AG=BD=2$（米），$AH=BF=BD+DF=2+38=40$（米）"
          ]
        ]
      },
      {
        "q": "小亮身高为 $1.7$ 米",
        "m": "求出的是小亮头顶到地面的总高度 $EF$，最后一定要减去小亮身高 $1.7$ 米才是城楼高度。",
        "at": [
          [
            3,
            "$7.6-1.7=5.9$（米）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求城楼的高度",
        "m": "先求 $EH$，再加 $HF=1.6$ 米得 $EF$，最后减 $1.7$ 米。"
      }
    ],
    "idea": "过点 $A$ 作水平辅助线 $AH\\perp EF$ 交 $CD$ 于点 $G$，证 $\\triangle ACG\\sim\\triangle AEH$ 求出 $EH$，加上 $1.6$ 米得 $EF$，再减去小亮身高 $1.7$ 米。",
    "steps": [
      {
        "title": "作水平辅助线，算各段已知长度",
        "work": [
          "过点 $A$ 作 $AH\\perp EF$ 于点 $H$，交 $CD$ 于点 $G$（图中红色虚线）",
          "$\\because AB\\perp BF$，$EF\\perp BF$，$AH\\perp EF$，$\\therefore\\angle ABF=\\angle BFE=\\angle AHF=90^\\circ$",
          "$\\therefore$ 四边形 $ABFH$ 是矩形（有三个角是直角的四边形是矩形），$\\therefore\\angle BAH=90^\\circ$",
          "又 $\\because CD\\perp BF$，$\\therefore\\angle BDG=90^\\circ$，于是四边形 $ABDG$ 中 $\\angle BAG=\\angle ABD=\\angle BDG=90^\\circ$",
          "$\\therefore$ 四边形 $ABDG$ 也是矩形（有三个角是直角的四边形是矩形），$\\therefore\\angle AGD=90^\\circ$，从而 $\\angle AGC=180^\\circ-90^\\circ=90^\\circ$",
          "$\\therefore GD=HF=AB=1.6$（米），$AG=BD=2$（米），$AH=BF=BD+DF=2+38=40$（米）（矩形的对边相等）",
          "$\\therefore CG=CD-GD=1.9-1.6=0.3$（米），且 $\\angle AGC=\\angle AHE=90^\\circ$"
        ],
        "why": "$AB$、$CD$、$EF$ 底部都在地面上，过眼睛 $A$ 画一条水平线把下面 $1.6$ 米高的矩形切掉，上面就只剩两个直角三角形了。"
      },
      {
        "title": "证 $\\triangle ACG\\sim\\triangle AEH$，求 $EH$",
        "work": [
          "$\\because$ 点 $A$、$C$、$E$ 在同一条直线上，点 $A$、$G$、$H$ 在同一条直线上",
          "$\\therefore\\angle CAG=\\angle EAH$（公共角）",
          "又 $\\because\\angle AGC=\\angle AHE=90^\\circ$",
          "$\\therefore\\triangle ACG\\sim\\triangle AEH$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CG}{EH}=\\dfrac{AG}{AH}$（相似三角形的对应边成比例）",
          "$\\dfrac{0.3}{EH}=\\dfrac{2}{40}$（代入 $CG=0.3$，$AG=2$，$AH=40$）",
          "$\\dfrac{0.3}{EH}=\\dfrac{1}{20}$（将 $\\dfrac{2}{40}$ 约分）",
          "$EH=0.3\\times20=6$（米）"
        ],
        "why": "$\\triangle ACG$ 与 $\\triangle AEH$ 共用 $\\angle A$ 且都是直角三角形，用相似比就能由水平距离的倍数算出高度差 $EH$。"
      },
      {
        "title": "算小亮头顶总高 $EF$，再减身高求城楼高度",
        "work": [
          "$EF=EH+HF=6+1.6=7.6$（米）",
          "城楼的高度为 $7.6-1.7=5.9$（米）（图中绿色加粗线段）",
          "答：城楼的高度为 $5.9$ 米。"
        ],
        "why": "$EF$ 是小亮头顶离地面的高度，城楼高度还要扣掉站在城楼上的小亮身高 $1.7$ 米。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "城楼的高度为 $5.9$ 米"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 209.07\"><polygon points=\"47.39,113.42 352.13,37.24 352.13,113.42\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"47.39,113.42 123.58,94.37 123.58,113.42\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"47.39\" y1=\"164.21\" x2=\"352.13\" y2=\"164.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.39\" y1=\"113.42\" x2=\"47.39\" y2=\"164.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.58\" y1=\"94.37\" x2=\"123.58\" y2=\"164.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"352.13\" y1=\"37.24\" x2=\"352.13\" y2=\"164.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.39\" y1=\"113.42\" x2=\"352.13\" y2=\"37.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.39\" y1=\"113.42\" x2=\"352.13\" y2=\"113.42\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"352.13\" y1=\"67.71\" x2=\"352.13\" y2=\"164.21\" stroke=\"#16a34a\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"115.58,113.42 115.58,105.42 123.58,105.42\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"343.13,113.42 343.13,104.42 352.13,104.42\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"47.39,156.21 55.39,156.21 55.39,164.21\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"47.39\" cy=\"113.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.39\" y=\"118.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.39\" cy=\"164.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.39\" y=\"178.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"123.58\" cy=\"94.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"115.58\" y=\"85.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"123.58\" cy=\"164.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"118.58\" y=\"181.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"352.13\" cy=\"37.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.13\" y=\"39.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"352.13\" cy=\"164.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.13\" y=\"178.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"123.58\" cy=\"113.42\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"129.58\" y=\"130.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"352.13\" cy=\"113.42\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"359.13\" y=\"118.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"352.13\" cy=\"67.71\" r=\"2.8\" fill=\"#16a34a\"/><text x=\"75.49\" y=\"182.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2m</text><text x=\"223.86\" y=\"182.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">38m</text><text x=\"13.39\" y=\"143.82\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">1.6m</text><text x=\"360.13\" y=\"56.47\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">1.7m</text><text x=\"360.13\" y=\"94.57\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">城楼</text></svg>",
        "caption": "过人眼 $A$ 作水平辅助线 $AH$ 构造相似三角形示意图",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $A$ 作的水平辅助线 $AH\\perp EF$，交 $CD$ 于点 $G$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "小直角三角形 $\\triangle ACG$（$AG=2\\text{m}$，$CG=0.3\\text{m}$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "大直角三角形 $\\triangle AEH$（$AH=40\\text{m}$）"
          },
          {
            "color": "#16a34a",
            "style": "solid",
            "label": "要求高度的城楼部分（总高 $EF$ 减去小亮身高 $1.7\\text{m}$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $DF=38$ 米直接当成 $AH$ 代入，忘记加上 $BD=2$ 米，会错算出 $EH=5.7$ 米。",
      "算出 $EF=7.6$ 米就作答，忘记减去小亮身高 $1.7$ 米；或者忘记加小明眼睛高度 $1.6$ 米。"
    ],
    "summary": "三点共线测高题：过最低的观察点作水平线，切出共角相似直角三角形求高度差，最后核对要加、要减的人高。"
  },
  "21": {
    "answer": "矩形 $EFPQ$ 的面积为 $\\dfrac{3200}{169}$",
    "knowledge": [
      {
        "name": "相似三角形对应高的比等于相似比",
        "content": "两个三角形相似时，对应边上的高之比等于对应边之比。三角形内接矩形问题里，用上方小三角形的高与大三角形的高列比例方程最方便。"
      }
    ],
    "keys": [
      {
        "q": "$BC=10$，高 $AD=8$",
        "m": "大三角形的底边是 $10$、高是 $8$，用来和上方小三角形 $\\triangle AEF$ 列比例式。",
        "at": [
          [
            2,
            "$\\dfrac{8-x}{8}=\\dfrac{2x}{10}$"
          ]
        ]
      },
      {
        "q": "矩形 $EFPQ$ 的一边 $QP$ 在 $BC$ 边上",
        "m": "矩形的对边平行且邻边垂直，所以 $EF\\parallel BC$，且 $HD=EQ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $EFPQ$ 是矩形"
          ]
        ]
      },
      {
        "q": "$EF=2EQ$",
        "m": "设 $EQ=x$，就能把 $EF$ 表示成 $2x$，把小三角形的高 $AH$ 表示成 $8-x$。",
        "at": [
          [
            2,
            "设 $EQ=x$（$x>0$），则 $EF=2EQ=2x$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求矩形 $EFPQ$ 的面积",
        "m": "求出 $x$ 后，再算 $EF\\cdot EQ=2x^2$。"
      }
    ],
    "idea": "先由矩形对边平行证 $\\triangle AEF\\sim\\triangle ABC$ 并说明 $AH\\perp EF$、$HD=EQ$；设 $EQ=x$，用“对应高的比等于对应边的比”列方程求出 $x$，再算面积。",
    "steps": [
      {
        "title": "证 $\\triangle AEF\\sim\\triangle ABC$，并说明 $AH$ 是高、$HD=EQ$",
        "work": [
          "$\\because$ 四边形 $EFPQ$ 是矩形",
          "$\\therefore EF\\parallel QP$，$\\angle EQP=90^\\circ$（矩形的对边平行，四个角都是直角）",
          "$\\because$ 点 $Q$、$P$ 在 $BC$ 上，$\\therefore EF\\parallel BC$",
          "$\\therefore\\angle AEF=\\angle B$，$\\angle AFE=\\angle C$（两直线平行，同位角相等）",
          "$\\therefore\\triangle AEF\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\because AD$ 是 $\\triangle ABC$ 的高，$\\therefore AD\\perp BC$，即 $\\angle QDH=\\angle HDP=90^\\circ$",
          "$\\because EF\\parallel BC$，$\\therefore\\angle EHD=\\angle HDP=90^\\circ$（两直线平行，内错角相等），即 $AH\\perp EF$",
          "$\\therefore$ 四边形 $EQDH$ 是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore HD=EQ$（矩形的对边相等）"
        ],
        "why": "要把相似三角形对应高的比用起来，必须先说明 $AH$ 确实是 $\\triangle AEF$ 的高，并且下面的 $HD$ 等于矩形的宽 $EQ$。"
      },
      {
        "title": "设未知数，用对应高的比求 $x$",
        "work": [
          "设 $EQ=x$（$x>0$），则 $EF=2EQ=2x$，$HD=EQ=x$",
          "$\\therefore AH=AD-HD=8-x$",
          "$\\because\\triangle AEF\\sim\\triangle ABC$，$AH$ 与 $AD$ 分别是对应边 $EF$ 与 $BC$ 上的高",
          "$\\therefore\\dfrac{AH}{AD}=\\dfrac{EF}{BC}$（相似三角形对应高的比等于相似比）",
          "$\\dfrac{8-x}{8}=\\dfrac{2x}{10}$（代入 $AH=8-x$，$AD=8$，$EF=2x$，$BC=10$）",
          "$\\dfrac{8-x}{8}=\\dfrac{x}{5}$（右边分子分母同除以 $2$）",
          "$5(8-x)=8x$（交叉相乘）",
          "$40-5x=8x$（去括号）",
          "$13x=40$（移项、合并）",
          "$x=\\dfrac{40}{13}$（两边都除以 $13$）"
        ],
        "why": "把矩形的宽设成 $x$，小三角形的底 $EF$ 和高 $AH$ 就都能用同一个字母 $x$ 表示出来。"
      },
      {
        "title": "计算矩形 $EFPQ$ 的面积",
        "work": [
          "$EQ=x=\\dfrac{40}{13}$，$EF=2x=\\dfrac{80}{13}$",
          "$S_{\\text{矩形}EFPQ}=EF\\cdot EQ=\\dfrac{80}{13}\\times\\dfrac{40}{13}=\\dfrac{3200}{169}$"
        ],
        "why": "矩形面积等于长乘宽，代入求出的 $EF$ 和 $EQ$ 相乘即可。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$S_{\\text{矩形}EFPQ}=EF\\cdot EQ=\\dfrac{80}{13}\\times\\dfrac{40}{13}=\\dfrac{3200}{169}$"
    ],
    "check": "检验比例式：当 $x=\\dfrac{40}{13}$ 时，$AH=8-\\dfrac{40}{13}=\\dfrac{64}{13}$，$\\dfrac{AH}{AD}=\\dfrac{64/13}{8}=\\dfrac{8}{13}$；同时 $EF=\\dfrac{80}{13}$，$\\dfrac{EF}{BC}=\\dfrac{80/13}{10}=\\dfrac{8}{13}$，两边完全相等。",
    "pitfalls": [
      "把比例式左边错写成 $\\dfrac{x}{8}=\\dfrac{2x}{10}$，把底下的宽 $HD=x$ 当成了上方小三角形的高 $AH=8-x$。",
      "算出 $x=\\dfrac{40}{13}$ 后误把面积算成 $x^2=\\dfrac{1600}{169}$，忘记长 $EF$ 是 $2x$。"
    ],
    "summary": "三角形内接矩形问题：设矩形的宽为 $x$，用大三角形的高减去 $x$ 表示上方小三角形的高，再由对应高的比等于底边比列方程。"
  },
  "22": {
    "answer": "当 $t=\\dfrac{10}{7}$ 或 $t=\\dfrac{25}{13}$ 时，以 $A$、$P$、$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形有一对角相等（如公共角），且夹这个角的两边对应成比例，那么这两个三角形相似。当题目只说“以 $A$、$P$、$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似”而没有用“$\\sim$”固定对应顺序时，必须按对应边分两种情况讨论。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$，$AC=4\\text{cm}$，$BC=3\\text{cm}$",
        "m": "用勾股定理先算出斜边 $AB=5\\text{cm}$。",
        "at": [
          [
            1,
            "在 $\\mathrm{Rt}\\triangle ACB$ 中，$AB=\\sqrt{AC^2+BC^2}=\\sqrt{4^2+3^2}=5$"
          ]
        ]
      },
      {
        "q": "点 $P$ 由 $B$ 出发沿 $BA$ 方向向点 $A$ 匀速运动，速度为 $1\\text{cm/s}$",
        "m": "$BP=t$，所以 $AP$ 不是 $t$，而是 $5-t$。",
        "at": [
          [
            1,
            "$BP=t$，$\\therefore AP=AB-BP=5-t$"
          ]
        ]
      },
      {
        "q": "点 $Q$ 由 $A$ 出发沿 $AC$ 方向向点 $C$ 匀速运动，速度为 $2\\text{cm/s}$",
        "m": "$AQ=2t$，从点 $A$ 出发直接用速度乘时间。",
        "at": [
          [
            1,
            "$AQ=2t$"
          ]
        ]
      },
      {
        "q": "$t\\ (\\text{s})\\ (0<t<2)$",
        "m": "求出 $t$ 以后必须检查是否在 $0$ 到 $2$ 之间。",
        "at": [
          [
            2,
            "满足 $0<\\dfrac{10}{7}<2$"
          ],
          [
            3,
            "满足 $0<\\dfrac{25}{13}<2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "以 $A$、$P$、$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似",
        "m": "没有用“$\\sim$”写死对应顶点，共用 $\\angle A$ 时，夹 $\\angle A$ 的两边有两种对应方式，要分两类讨论。"
      }
    ],
    "idea": "先算出 $AB=5$ 并用 $t$ 表示 $AP=5-t$、$AQ=2t$；因为共用锐角 $\\angle A$，按 $\\triangle APQ\\sim\\triangle ABC$ 和 $\\triangle AQP\\sim\\triangle ABC$ 分两种情况分别列方程求解并检验范围。",
    "steps": [
      {
        "title": "求 $AB$，并用 $t$ 表示 $AP$ 和 $AQ$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ACB$ 中，$AB=\\sqrt{AC^2+BC^2}=\\sqrt{4^2+3^2}=5$（cm）（勾股定理）",
          "运动 $t$ s 后，$BP=t$，$\\therefore AP=AB-BP=5-t$（cm）",
          "$AQ=2t$（cm）",
          "在 $\\triangle APQ$ 与 $\\triangle ABC$ 中，$\\angle PAQ=\\angle BAC$（公共角）",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle ACB$ 中，$BC=3<4=AC$，$\\therefore\\angle A<45^\\circ<\\angle B<\\angle C=90^\\circ$（在同一个三角形中，大边对大角，且 $\\angle A+\\angle B=90^\\circ$）",
          "$\\therefore$ 相似时顶点 $A$ 只能与顶点 $A$ 对应，分以下两种情况讨论"
        ],
        "why": "点 $P$ 从 $B$ 出发走向 $A$，所以 $AP$ 要用 $AB$ 减 $BP$；先说清为什么顶点 $A$ 只能对 $A$，分类就不重不漏。"
      },
      {
        "title": "情况一：当 $\\triangle APQ\\sim\\triangle ABC$ 时（即 $\\angle AQP=\\angle C=90^\\circ$，见图解 1）",
        "work": [
          "$\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{5-t}{5}=\\dfrac{2t}{4}$（代入 $AP=5-t$，$AB=5$，$AQ=2t$，$AC=4$）",
          "$\\dfrac{5-t}{5}=\\dfrac{t}{2}$（右边约分）",
          "$2(5-t)=5t$（交叉相乘）",
          "$10-2t=5t$（去括号）",
          "$7t=10$（移项、合并）",
          "$t=\\dfrac{10}{7}$（两边都除以 $7$）",
          "检验：满足 $0<\\dfrac{10}{7}<2$，符合取值范围，保留"
        ],
        "why": "此时点 $P$ 对点 $B$、点 $Q$ 对点 $C$，$PQ$ 垂直于 $AC$（图解 1 中的红色虚线）。"
      },
      {
        "title": "情况二：当 $\\triangle AQP\\sim\\triangle ABC$ 时（即 $\\angle APQ=\\angle C=90^\\circ$，见图解 2）",
        "work": [
          "$\\dfrac{AQ}{AB}=\\dfrac{AP}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{5}=\\dfrac{5-t}{4}$（代入 $AQ=2t$，$AB=5$，$AP=5-t$，$AC=4$）",
          "$4\\times2t=5(5-t)$（交叉相乘）",
          "$8t=25-5t$（去括号）",
          "$13t=25$（移项、合并）",
          "$t=\\dfrac{25}{13}$（两边都除以 $13$）",
          "检验：满足 $0<\\dfrac{25}{13}<2$，符合取值范围，保留",
          "综上，当 $t=\\dfrac{10}{7}$ 或 $t=\\dfrac{25}{13}$ 时，以 $A$、$P$、$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
        ],
        "why": "此时点 $Q$ 对点 $B$、点 $P$ 对点 $C$，$PQ$ 垂直于 $AB$（图解 2 中的红色虚线）。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "综上，当 $t=\\dfrac{10}{7}$ 或 $t=\\dfrac{25}{13}$ 时，以 $A$、$P$、$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 321.85\"><polygon points=\"54.31,254.62 238.92,254.62 238.92,116.15\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"54.31,254.62 312.77,254.62 312.77,60.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.92\" y1=\"116.15\" x2=\"238.92\" y2=\"254.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"302.77,254.62 302.77,244.62 312.77,244.62\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"228.92,254.62 228.92,244.62 238.92,244.62\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M71.91,241.42 A22,22 0 0,1 76.31,254.62\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"54.31\" cy=\"254.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.31\" y=\"266.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"312.77\" cy=\"254.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.77\" y=\"266.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.77\" cy=\"60.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.77\" y=\"56.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"238.92\" cy=\"116.15\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"224.92\" y=\"108.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"238.92\" cy=\"254.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"233.92\" y=\"271.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"138.77\" y=\"272.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">2t</text><text x=\"112.31\" y=\"173.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">5-t</text></svg>",
        "caption": "情况一：$\\triangle APQ\\sim\\triangle ABC$（$t=\\dfrac{10}{7}$，$\\angle AQP=90^\\circ$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "此时 $PQ\\perp AC$，直角在点 $Q$ 处"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "相似三角形 $\\triangle APQ$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "公共角 $\\angle A$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 321.68\"><polygon points=\"53.92,254.8 303.15,254.8 213.43,135.17\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"53.92,254.8 313.12,254.8 313.12,60.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"213.43\" y1=\"135.17\" x2=\"303.15\" y2=\"254.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"307.62,254.8 307.62,249.3 313.12,249.3\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"206.23,140.57 211.63,147.77 218.83,142.37\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M71.52,241.6 A22,22 0 0,1 75.92,254.8\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"53.92\" cy=\"254.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.92\" y=\"266.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"313.12\" cy=\"254.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"322.12\" y=\"266.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"313.12\" cy=\"60.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.12\" y=\"56.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"213.43\" cy=\"135.17\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"199.43\" y=\"126.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"303.15\" cy=\"254.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"291.15\" y=\"272.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"170.54\" y=\"272.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">2t</text><text x=\"99.67\" y=\"186.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">5-t</text></svg>",
        "caption": "情况二：$\\triangle AQP\\sim\\triangle ABC$（$t=\\dfrac{25}{13}$，$\\angle APQ=90^\\circ$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "此时 $PQ\\perp AB$，直角在点 $P$ 处"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "相似三角形 $\\triangle AQP$（公共角 $\\angle A$ 为蓝色弧）"
          }
        ]
      }
    ],
    "pitfalls": [
      "把“以 $A$、$P$、$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似”只按 $\\triangle APQ\\sim\\triangle ABC$ 算一种情况，漏掉第二种情况 $t=\\dfrac{25}{13}$。",
      "没有看清点 $P$ 是从 $B$ 出发走向 $A$，把 $AP$ 错写成 $t$。"
    ],
    "summary": "动点相似题没有用“$\\sim$”固定对应顺序时，抓住公共角，把夹公共角的两条边分“正对应”和“反对应”两类列方程，并检验 $t$ 的取值范围。"
  },
  "23": {
    "answer": "（1）$BD=CE$，$EA^2=EB^2+EC^2$；（2）$EA^2=2EB^2+EC^2$",
    "knowledge": [
      {
        "name": "共底顶点的手拉手全等与相似",
        "content": "两个顶角相等的等腰三角形共用一个底顶点 $A$ 时，底边与腰的比相等，且两个等腰三角形的底角相等，减去公共角后就能证出 $\\triangle ABD\\cong\\triangle ACE$（当 $\\alpha=60^\\circ$）或 $\\triangle ABD\\sim\\triangle ACE$（当 $\\alpha=90^\\circ$）。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形两直角边的平方和等于斜边的平方。把已知的角之和 $90^\\circ$ 转移到同一个顶点构成直角三角形，再用勾股定理建立三条线段的平方关系。"
      }
    ],
    "keys": [
      {
        "q": "$BA=BC$，$DA=DE$，且 $\\angle ABC=\\angle ADE=\\alpha$",
        "m": "$\\triangle ABC$ 和 $\\triangle ADE$ 是两个顶角相等的等腰三角形，共底顶点 $A$，用来证 $\\triangle ABD$ 与 $\\triangle ACE$ 全等或相似。",
        "at": [
          [
            1,
            "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=60^\\circ$"
          ],
          [
            3,
            "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle ACE+\\angle ABE=90^\\circ$",
        "m": "只要证出 $\\angle ABD=\\angle ACE$，代换进去立刻得到 $\\angle DBE=90^\\circ$。",
        "at": [
          [
            2,
            "$\\because\\angle ACE+\\angle ABE=90^\\circ$"
          ],
          [
            4,
            "$\\because\\angle ACE+\\angle ABE=90^\\circ$"
          ]
        ]
      },
      {
        "q": "当 $\\alpha=60^\\circ$ 时",
        "m": "两个等腰三角形变成等边三角形，腰等于底边，手拉手得到全等。",
        "at": [
          [
            1,
            "$\\therefore\\triangle ABC$ 和 $\\triangle ADE$ 都是等边三角形"
          ]
        ]
      },
      {
        "q": "当 $\\alpha=90^\\circ$ 时",
        "m": "两个等腰三角形变成等腰直角三角形，斜边是腰的 $\\sqrt{2}$ 倍，手拉手得到相似比为 $\\dfrac{\\sqrt{2}}{2}$ 的相似三角形。",
        "at": [
          [
            3,
            "$\\therefore\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形"
          ]
        ]
      },
      {
        "goal": true,
        "q": "写出线段 $EA$，$EB$，$EC$ 的数量关系",
        "m": "把 $\\mathrm{Rt}\\triangle DBE$ 的勾股定理里的 $DE$ 和 $BD$ 分别换成 $EA$ 和 $EC$。"
      }
    ],
    "idea": "第（1）问两三角形都是等边三角形，证 $\\triangle ABD\\cong\\triangle ACE$ 推出 $BD=CE$ 和 $\\angle DBE=90^\\circ$，再用勾股定理；第（2）问照同样思路，把全等换成相似比 $\\dfrac{\\sqrt{2}}{2}$ 的 $\\triangle ABD\\sim\\triangle ACE$，代入勾股定理即可。",
    "steps": [
      {
        "title": "（1）证 $\\triangle ABD\\cong\\triangle ACE$，得 $BD=CE$",
        "work": [
          "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=60^\\circ$",
          "$\\therefore\\triangle ABC$ 和 $\\triangle ADE$ 都是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
          "$\\therefore AB=AC$，$AD=AE=DE$，$\\angle BAC=\\angle DAE=60^\\circ$（等边三角形的三条边相等，三个角都是 $60^\\circ$）",
          "$\\therefore\\angle DAE-\\angle BAE=\\angle BAC-\\angle BAE$，即 $\\angle BAD=\\angle CAE$",
          "在 $\\triangle ABD$ 和 $\\triangle ACE$ 中，$AB=AC$，$\\angle BAD=\\angle CAE$，$AD=AE$",
          "$\\therefore\\triangle ABD\\cong\\triangle ACE$（SAS）",
          "$\\therefore BD=CE$，$\\angle ABD=\\angle ACE$（全等三角形的对应边相等，对应角相等）"
        ],
        "why": "$\\alpha=60^\\circ$ 时两个三角形都是等边三角形，以公共顶点 $A$ 为中心正好凑出 SAS 全等。"
      },
      {
        "title": "（1）证 $\\angle DBE=90^\\circ$，用勾股定理求 $EA$、$EB$、$EC$ 的关系",
        "work": [
          "$\\because\\angle ACE+\\angle ABE=90^\\circ$，且第 1 步已证 $\\angle ABD=\\angle ACE$",
          "$\\therefore\\angle ABD+\\angle ABE=90^\\circ$，即 $\\angle DBE=90^\\circ$（等量代换）",
          "在 $\\mathrm{Rt}\\triangle DBE$ 中，$DE^2=EB^2+BD^2$（勾股定理）",
          "$\\because DE=EA$，$BD=CE$",
          "$\\therefore EA^2=EB^2+EC^2$"
        ],
        "why": "题目给的 $\\angle ACE+\\angle ABE=90^\\circ$ 里两个角分在两处，用 $\\angle ABD=\\angle ACE$ 把 $\\angle ACE$ 换成 $\\angle ABD$，就和 $\\angle ABE$ 在点 $B$ 处拼成了一个直角。"
      },
      {
        "title": "（2）证手拉手相似：$\\triangle ABD\\sim\\triangle ACE$",
        "work": [
          "$\\because BA=BC$，$DA=DE$，$\\angle ABC=\\angle ADE=90^\\circ$",
          "$\\therefore\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形",
          "由勾股定理得 $AC=\\sqrt{BA^2+BC^2}=\\sqrt{2}AB$，$EA=\\sqrt{DA^2+DE^2}=\\sqrt{2}AD=\\sqrt{2}DE$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$",
          "$\\because\\angle BAC=\\angle DAE=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
          "$\\therefore\\angle DAE-\\angle BAE=\\angle BAC-\\angle BAE$，即 $\\angle BAD=\\angle CAE$",
          "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似，图中橙色与蓝色三角形）",
          "$\\therefore\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\dfrac{\\sqrt{2}}{2}$，$\\angle ABD=\\angle ACE$（相似三角形的对应边成比例，对应角相等，图中绿色单弧角）",
          "$\\therefore CE=\\sqrt{2}BD$（由 $\\dfrac{BD}{CE}=\\dfrac{1}{\\sqrt{2}}$ 交叉相乘）"
        ],
        "why": "第（2）问结构与第（1）问完全相同，只是 $AB$ 和 $AC$ 不再相等而是差了 $\\sqrt{2}$ 倍，于是全等自然升级为相似。"
      },
      {
        "title": "（2）证 $\\angle DBE=90^\\circ$，推导 $EA^2=2EB^2+EC^2$",
        "work": [
          "$\\because\\angle ACE+\\angle ABE=90^\\circ$，且第 3 步已证 $\\angle ABD=\\angle ACE$",
          "$\\therefore\\angle DBE=\\angle ABD+\\angle ABE=90^\\circ$（等量代换，图中红色直角符号）",
          "在 $\\mathrm{Rt}\\triangle DBE$ 中，$DE^2=EB^2+BD^2$（勾股定理）",
          "两边同时乘 $2$，得 $2DE^2=2EB^2+2BD^2$",
          "$\\because EA=\\sqrt{2}DE$，$\\therefore EA^2=2DE^2$",
          "$\\because CE=\\sqrt{2}BD$，$\\therefore EC^2=2BD^2$",
          "$\\therefore EA^2=2EB^2+EC^2$（等量代换）"
        ],
        "why": "把勾股定理两边同时乘 $2$，就能直接把 $2DE^2$ 换成 $EA^2$、把 $2BD^2$ 换成 $EC^2$，避免出现分数。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore EA^2=2EB^2+EC^2$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 257.93\"><polygon points=\"47.93,210 210,47.93 107.1,79.39\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"47.93,210 372.07,210 237.71,138.56\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"47.93\" y1=\"210\" x2=\"210\" y2=\"47.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"47.93\" x2=\"372.07\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.93\" y1=\"210\" x2=\"372.07\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.93\" y1=\"210\" x2=\"107.1\" y2=\"79.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"107.1\" y1=\"79.39\" x2=\"237.71\" y2=\"138.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.93\" y1=\"210\" x2=\"237.71\" y2=\"138.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"47.93\" x2=\"107.1\" y2=\"79.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"47.93\" x2=\"237.71\" y2=\"138.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"372.07\" y1=\"210\" x2=\"237.71\" y2=\"138.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"103.38,87.59 111.58,91.3 115.3,83.1\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"201.39,50.56 204.02,59.17 212.63,56.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M190.91,67.02 A27,27 0 0,1 184.18,55.83\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M348.07,210 A24,24 0 0,1 350.88,198.73\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"47.93\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.93\" y=\"222\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"210\" cy=\"47.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"206\" y=\"37.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"372.07\" cy=\"210\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378.07\" y=\"222\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"107.1\" cy=\"79.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"91.1\" y=\"75.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"237.71\" cy=\"138.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"234.71\" y=\"155.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
        "caption": "第（2）问 $\\alpha=90^\\circ$ 时的手拉手相似 $\\triangle ABD\\sim\\triangle ACE$ 与直角 $\\angle DBE$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABD$，与蓝色 $\\triangle ACE$ 相似（相似比 $\\dfrac{\\sqrt{2}}{2}$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ACE$，与橙色 $\\triangle ABD$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应角相等：$\\angle ABD=\\angle ACE$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "由 $\\angle ACE+\\angle ABE=90^\\circ$ 推出的直角 $\\angle DBE=90^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问在 $DE^2=EB^2+BD^2$ 中代入 $DE=\\dfrac{\\sqrt{2}}{2}EA$ 和 $BD=\\dfrac{\\sqrt{2}}{2}EC$ 后，两边乘 $2$ 时漏乘 $EB^2$，会错写成 $EA^2=EB^2+EC^2$。",
      "把 $\\triangle ABC$ 的顶点 $B$ 误当成手拉手的公共顶点。本题公共顶点是底角顶点 $A$，成对三角形是 $\\triangle ABD$ 和 $\\triangle ACE$。"
    ],
    "summary": "从 $60^\\circ$ 类比到 $90^\\circ$ 的手拉手题：把第（1）问的全等换成相似，把相等的边换成带 $\\sqrt{2}$ 倍的边，再代入同一个直角三角形的勾股定理。"
  },
  "24": {
    "answer": "（1）① $\\angle ACD$；② $\\dfrac{AC}{AD}$；（2）$\\triangle AEB$ 是直角三角形",
    "knowledge": [
      {
        "name": "母子型（双垂直）相似模型",
        "content": "在 $\\mathrm{Rt}\\triangle ABC$（$\\angle ACB=90^\\circ$）中，作斜边上的高 $CD\\perp AB$，可得 $\\triangle ABC\\sim\\triangle ACD$，从而有 $AC^2=AD\\cdot AB$。看到直角三角形斜边作高时用。"
      },
      {
        "name": "等积式转化成比例式证相似",
        "content": "当两条相似关系给出同一个线段的平方，即 $AC^2=AD\\cdot AB$ 且 $AC^2=AF\\cdot AE$ 时，先等量代换得 $AD\\cdot AB=AF\\cdot AE$，再改写成比例式 $\\dfrac{AD}{AE}=\\dfrac{AF}{AB}$，配合公共角就能证出新的相似三角形。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$，$CD\\perp AB$",
        "m": "得到 $\\angle A+\\angle B=90^\\circ$ 和 $\\angle A+\\angle ACD=90^\\circ$，从而填出①，并在第（2）问提供 $AC^2=AD\\cdot AB$ 和 $\\angle ADF=90^\\circ$。",
        "at": [
          [
            1,
            "$\\angle A+\\angle B=90^\\circ$ 且 $\\angle A+\\angle ACD=90^\\circ$"
          ],
          [
            3,
            "$\\because CD\\perp AB$"
          ]
        ]
      },
      {
        "q": "$AC^2=AD\\cdot AB$",
        "m": "第（1）问已得出的重要等积式，第（2）问要把 $AC^2$ 当成桥梁和 $AF\\cdot AE$ 接上。",
        "at": [
          [
            3,
            "由第（1）问知 $AC^2=AD\\cdot AB$"
          ]
        ]
      },
      {
        "q": "$\\angle ACE=\\angle AFC$",
        "m": "配合公共角 $\\angle FAC=\\angle CAE$，可以证出 $\\triangle AFC\\sim\\triangle ACE$，从而再得到一个含 $AC^2$ 的等积式。",
        "at": [
          [
            2,
            "$\\angle AFC=\\angle ACE$（已知）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "判断 $\\triangle AEB$ 的形状",
        "m": "先猜想并证明 $\\angle AEB=90^\\circ$，即可说明 $\\triangle AEB$ 是直角三角形。"
      }
    ],
    "idea": "第（1）问由同角的余角相等和相似对应边成比例直接填空；第（2）问先证 $\\triangle AFC\\sim\\triangle ACE$ 得 $AC^2=AF\\cdot AE$，结合第（1）问的 $AC^2=AD\\cdot AB$ 推出 $\\triangle ADF\\sim\\triangle AEB$，从而得出 $\\angle AEB=90^\\circ$。",
    "steps": [
      {
        "title": "（1）补全两处填空",
        "work": [
          "由左栏：$\\angle A+\\angle B=90^\\circ$ 且 $\\angle A+\\angle ACD=90^\\circ$",
          "$\\therefore\\angle B=\\angle ACD$（同角的余角相等），故①填 $\\angle ACD$",
          "由右栏：$\\triangle ABC\\sim\\triangle ACD$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AC}{AD}$（相似三角形的对应边成比例），故②填 $\\dfrac{AC}{AD}$"
        ],
        "why": "在 $\\triangle ABC\\sim\\triangle ACD$ 中，$A$ 对 $A$、$B$ 对 $C$、$C$ 对 $D$，所以 $AB$ 对 $AC$、$AC$ 对 $AD$。"
      },
      {
        "title": "（2）证 $\\triangle AFC\\sim\\triangle ACE$，得到 $AC^2=AF\\cdot AE$",
        "work": [
          "$\\triangle AEB$ 是直角三角形，理由如下：",
          "在 $\\triangle AFC$ 和 $\\triangle ACE$ 中，$\\angle AFC=\\angle ACE$（已知），$\\angle FAC=\\angle CAE$（公共角）",
          "$\\therefore\\triangle AFC\\sim\\triangle ACE$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AF}{AC}=\\dfrac{AC}{AE}$（相似三角形的对应边成比例）",
          "$\\therefore AC^2=AF\\cdot AE$（交叉相乘）"
        ],
        "why": "第（1）问刚推出了 $AC^2=AD\\cdot AB$，看到题干给的 $\\angle ACE=\\angle AFC$ 正好又是含公共边 $AC$ 的母子型相似，立刻也写成 $AC^2$ 的等积式。"
      },
      {
        "title": "（2）借 $AC^2$ 过渡，证 $\\triangle ADF\\sim\\triangle AEB$ 并得 $\\angle AEB=90^\\circ$",
        "work": [
          "由第（1）问知 $AC^2=AD\\cdot AB$，由第 2 步知 $AC^2=AF\\cdot AE$",
          "$\\therefore AD\\cdot AB=AF\\cdot AE$（等量代换）",
          "$\\therefore\\dfrac{AD}{AE}=\\dfrac{AF}{AB}$（两边同时除以 $AE\\cdot AB$）",
          "又 $\\because\\angle DAF=\\angle EAB$（公共角）",
          "$\\therefore\\triangle ADF\\sim\\triangle AEB$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\angle AEB=\\angle ADF$（相似三角形的对应角相等）",
          "$\\because CD\\perp AB$，点 $F$ 在线段 $CD$ 上，$\\therefore\\angle ADF=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle AEB=90^\\circ$，$\\therefore\\triangle AEB$ 是直角三角形"
        ],
        "why": "把两条 $AC^2$ 等积式连起来，写成比例式 $\\dfrac{AD}{AE}=\\dfrac{AF}{AB}$，正好是夹着公共角 $\\angle DAB$ 的两组边，一下就把 $90^\\circ$ 从 $\\angle ADF$ 搬到了 $\\angle AEB$。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore\\angle AEB=90^\\circ$，$\\therefore\\triangle AEB$ 是直角三角形"
    ],
    "pitfalls": [
      "第（1）问②把比例式倒着写成 $\\dfrac{AD}{AC}$，交叉相乘得不到 $AC^2=AD\\cdot AB$。",
      "第（2）问证出 $AD\\cdot AB=AF\\cdot AE$ 后不会改写比例式，注意把 $\\triangle ADF$ 的两条边 $AD$、$AF$ 都放分子，把 $\\triangle AEB$ 的两条边 $AE$、$AB$ 都放分母，就能一眼看出 $\\triangle ADF\\sim\\triangle AEB$。"
    ],
    "summary": "连续两问的相似探究题：后一问常常要用前一问的等积式当中间桥梁，把 $a^2=bc$ 和 $a^2=de$ 接成 $bc=de$，再化成比例式证第二次相似。"
  },
  "25": {
    "answer": "【问题情境】$ED=\\sqrt{3}AG$（或 $AG=\\dfrac{\\sqrt{3}}{3}ED$）；【变式探究】$BG=6\\sqrt{3}-4$；【拓展应用】$\\dfrac{EG}{EF}=\\dfrac{3}{8}$",
    "knowledge": [
      {
        "name": "含 $30^\\circ$ 角的直角三角形三边比",
        "content": "直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。结合勾股定理可知，较长直角边是较短直角边的 $\\sqrt{3}$ 倍，三边之比为 $1:\\sqrt{3}:2$。"
      },
      {
        "name": "一线三垂直相似模型",
        "content": "当一条直线上有三个直角顶点时，同角的余角相等会自动给出一对相等的锐角，从而两个直角三角形相似。缺少第三个直角时，作垂线就能把第三个直角补出来。"
      },
      {
        "name": "作垂线转化边比（一般平行四边形中）",
        "content": "当矩形变成平行四边形、直角变成一般角 $\\angle FEG=\\angle BAD$ 时，由平角与三角形内角和仍可得 $\\angle AGE=\\angle FED$；分别作垂线构造两组相似直角三角形，用平行线间的距离相等把比值传过去。"
      }
    ],
    "keys": [
      {
        "q": "三角板 $EFG$（$\\angle GFE=30^\\circ$）",
        "m": "$\\angle GEF=90^\\circ$，$\\angle GFE=30^\\circ$，由 $30^\\circ$ 角直角三角形性质得 $EF=\\sqrt{3}EG$。",
        "at": [
          [
            1,
            "$\\because$ 三角板 $EFG$ 中 $\\angle GEF=90^\\circ$，$\\angle GFE=30^\\circ$"
          ]
        ]
      },
      {
        "q": "若 $GA=4$，$AE=6$",
        "m": "在【变式探究】中作垂线 $FM\\perp AD$，由相似把 $AE=6$ 放大 $\\sqrt{3}$ 倍得 $AB=FM=6\\sqrt{3}$，再减 $GA=4$。",
        "at": [
          [
            2,
            "代入 $AE=6$，得 $FM=\\sqrt{3}\\times6=6\\sqrt{3}$"
          ],
          [
            2,
            "$\\therefore BG=AB-GA=6\\sqrt{3}-4$"
          ]
        ]
      },
      {
        "q": "$\\frac{AB}{AD}=\\frac{4}{5}$，$\\frac{AE}{AD}=\\frac{3}{10}$",
        "m": "设 $AD=10k$，立刻得到 $AB=8k$、$AE=3k$，算出 $\\dfrac{AE}{AB}=\\dfrac{3}{8}$。",
        "at": [
          [
            4,
            "设 $AD=10k$（$k>0$），由 $\\dfrac{AB}{AD}=\\dfrac{4}{5}$ 得 $AB=8k$，由 $\\dfrac{AE}{AD}=\\dfrac{3}{10}$ 得 $AE=3k$"
          ]
        ]
      },
      {
        "q": "$\\angle FEG=\\angle BAD$",
        "m": "把图 3 中 $\\triangle AGE$ 的内角和与平角 $\\angle AED$ 对照，立刻得到 $\\angle AGE=\\angle FED$。",
        "at": [
          [
            3,
            "$\\because\\angle FEG=\\angle BAD$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出 $\\frac{EG}{EF}$ 的值",
        "m": "通过作垂线把 $\\dfrac{EG}{EF}$ 转化成 $\\dfrac{EN}{FM}$，再转化成 $\\dfrac{EN}{BH}=\\dfrac{AE}{AB}$。"
      }
    ],
    "idea": "【问题情境】直接用边 $AD$ 上的一线三垂直证 $\\triangle AGE\\sim\\triangle DEF$；【变式探究】过 $F$ 作 $FM\\perp AD$ 补成一线三垂直证 $\\triangle AGE\\sim\\triangle MEF$ 求 $AB$；【拓展应用】分别作 $EN\\perp AB$、$BH\\perp AD$、$FM\\perp AD$，利用两组直角三角形相似和 $FM=BH$ 把 $\\dfrac{EG}{EF}$ 转化为 $\\dfrac{AE}{AB}$。",
    "steps": [
      {
        "title": "【问题情境】求 $ED$ 与 $AG$ 的数量关系",
        "work": [
          "$\\because$ 三角板 $EFG$ 中 $\\angle GEF=90^\\circ$，$\\angle GFE=30^\\circ$",
          "$\\therefore FG=2EG$（直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\therefore EF=\\sqrt{FG^2-EG^2}=\\sqrt{(2EG)^2-EG^2}=\\sqrt{3}EG$（勾股定理），即 $\\dfrac{EG}{EF}=\\dfrac{1}{\\sqrt{3}}$",
          "在矩形 $ABCD$ 中，$\\angle A=\\angle D=90^\\circ$",
          "$\\because\\angle AEG+\\angle DEF=180^\\circ-\\angle GEF=90^\\circ$，$\\angle AEG+\\angle AGE=90^\\circ$",
          "$\\therefore\\angle AGE=\\angle DEF$（同角的余角相等）",
          "$\\therefore\\triangle AGE\\sim\\triangle DEF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AG}{ED}=\\dfrac{EG}{EF}=\\dfrac{1}{\\sqrt{3}}$（相似三角形的对应边成比例）",
          "$\\therefore ED=\\sqrt{3}AG$"
        ],
        "why": "点 $E$ 在边 $AD$ 上，两个直角角顶 $A$、$D$ 加上三角板直角顶 $E$，正好是标准的一线三垂直模型。"
      },
      {
        "title": "【变式探究】作 $FM\\perp AD$，证 $\\triangle AGE\\sim\\triangle MEF$ 求 $BG$",
        "work": [
          "过点 $F$ 作 $FM\\perp AD$ 于点 $M$（图解 1 中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle A=\\angle B=90^\\circ$，$BC\\parallel AD$",
          "$\\because FM\\perp AD$，$\\therefore\\angle FMA=\\angle FME=90^\\circ$（垂直的定义）",
          "$\\therefore$ 四边形 $ABFM$ 是矩形（有三个角是直角的四边形是矩形），$\\therefore AB=FM$（矩形的对边相等）",
          "$\\because\\angle AEG+\\angle FEM=180^\\circ-\\angle GEF=90^\\circ$，$\\angle AEG+\\angle AGE=90^\\circ$",
          "$\\therefore\\angle AGE=\\angle FEM$（同角的余角相等）",
          "又 $\\because\\angle A=\\angle FME=90^\\circ$",
          "$\\therefore\\triangle AGE\\sim\\triangle MEF$（两角分别相等的两个三角形相似，图解 1 中橙色与蓝色三角形）",
          "$\\therefore\\dfrac{AE}{MF}=\\dfrac{EG}{EF}=\\dfrac{1}{\\sqrt{3}}$（相似三角形的对应边成比例）",
          "代入 $AE=6$，得 $FM=\\sqrt{3}\\times6=6\\sqrt{3}$",
          "$\\therefore AB=FM=6\\sqrt{3}$",
          "$\\therefore BG=AB-GA=6\\sqrt{3}-4$"
        ],
        "why": "点 $F$ 移到了顶边 $BC$ 上，不再和边 $CD$ 构成直角三角形；过 $F$ 向 $AD$ 作垂线，就把一线三垂直补回来了，同时垂线段 $FM$ 正好等于矩形的宽 $AB$。"
      },
      {
        "title": "【拓展应用】作三条垂线，先证两组直角三角形相似",
        "work": [
          "分别过点 $E$ 作 $EN\\perp AB$ 于点 $N$，过点 $F$ 作 $FM\\perp AD$ 于点 $M$（图解 2 中两条红色虚线），过点 $B$ 作 $BH\\perp AD$ 于点 $H$（图解 2 中蓝色虚线）",
          "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore BC\\parallel AD$（平行四边形的对边平行）",
          "$\\because BH\\perp AD$，$FM\\perp AD$，$\\therefore\\angle BHM=\\angle FMH=90^\\circ$，$\\angle HBF=180^\\circ-\\angle BHM=90^\\circ$（两直线平行，同旁内角互补）",
          "$\\therefore$ 四边形 $BHMF$ 是矩形（有三个角是直角的四边形是矩形），$\\therefore FM=BH$（矩形的对边相等）",
          "在 $\\triangle ENA$ 和 $\\triangle BHA$ 中，$\\angle ENA=\\angle BHA=90^\\circ$，$\\angle EAN=\\angle BAH$（公共角）",
          "$\\therefore\\triangle ENA\\sim\\triangle BHA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{EN}{BH}=\\dfrac{AE}{AB}$（相似三角形的对应边成比例），$\\therefore\\dfrac{EN}{FM}=\\dfrac{AE}{AB}$（由 $FM=BH$ 代换）",
          "在 $\\triangle AGE$ 中，$\\angle BAD+\\angle AEG+\\angle AGE=180^\\circ$（三角形内角和定理）；在直线 $AD$ 上，$\\angle FEG+\\angle AEG+\\angle FED=180^\\circ$（平角的定义）",
          "$\\because\\angle FEG=\\angle BAD$，$\\therefore\\angle AGE=\\angle FED$（等量代换，图解 2 中绿色单弧角），即 $\\angle NGE=\\angle FEM$",
          "在 $\\triangle ENG$ 和 $\\triangle FME$ 中，$\\angle ENG=\\angle FME=90^\\circ$，$\\angle NGE=\\angle FEM$",
          "$\\therefore\\triangle ENG\\sim\\triangle FME$（两角分别相等的两个三角形相似，图解 2 中两个橙色三角形）",
          "$\\therefore\\dfrac{EG}{EF}=\\dfrac{EN}{FM}$（相似三角形的对应边成比例）"
        ],
        "why": "矩形变成平行四边形后 $\\angle A$ 不再是直角，不能直接证 $\\triangle AGE$ 与 $\\triangle MEF$ 相似；作三条垂线把直角重新造出来，用 $\\triangle ENG\\sim\\triangle FME$ 把 $\\dfrac{EG}{EF}$ 换成垂线比 $\\dfrac{EN}{FM}$，再用 $\\triangle ENA\\sim\\triangle BHA$ 把垂线比换成已知边比 $\\dfrac{AE}{AB}$。"
      },
      {
        "title": "【拓展应用】设份数计算 $\\dfrac{EG}{EF}$",
        "work": [
          "由第 3 步知 $\\dfrac{EG}{EF}=\\dfrac{EN}{FM}=\\dfrac{AE}{AB}$",
          "设 $AD=10k$（$k>0$），由 $\\dfrac{AB}{AD}=\\dfrac{4}{5}$ 得 $AB=8k$，由 $\\dfrac{AE}{AD}=\\dfrac{3}{10}$ 得 $AE=3k$",
          "$\\therefore\\dfrac{EG}{EF}=\\dfrac{AE}{AB}=\\dfrac{3k}{8k}=\\dfrac{3}{8}$"
        ],
        "why": "把分母 $5$ 和 $10$ 统一成 $AD=10k$，避免分数除以分数算错。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore\\dfrac{EG}{EF}=\\dfrac{AE}{AB}=\\dfrac{3k}{8k}=\\dfrac{3}{8}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 321.04\"><polygon points=\"47.99,273.05 47.99,186.43 177.93,273.05\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"327.97,273.05 327.97,47.99 177.93,273.05\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"47.99,273.05 47.99,47.99 362.01,47.99 362.01,273.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"177.93,273.05 327.97,47.99 47.99,186.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"327.97\" y1=\"47.99\" x2=\"327.97\" y2=\"273.05\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"47.99,264.05 56.99,264.05 56.99,273.05\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"170.44,268.06 175.43,260.57 182.92,265.56\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"318.97,273.05 318.97,264.05 327.97,264.05\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M64.63,197.52 A20,20 0 0,1 47.99,206.43\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M189.02,256.41 A20,20 0 0,1 197.93,273.05\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"47.99\" cy=\"273.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.99\" y=\"285.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.99\" cy=\"47.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.99\" y=\"43.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"362.01\" cy=\"47.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"368.01\" y=\"43.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"362.01\" cy=\"273.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"368.01\" y=\"285.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"47.99\" cy=\"186.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.99\" y=\"191.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"177.93\" cy=\"273.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"172.93\" y=\"290.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"327.97\" cy=\"47.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"322.97\" y=\"37.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"327.97\" cy=\"273.05\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"321.97\" y=\"290.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><text x=\"33.99\" y=\"234.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"108.96\" y=\"290.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text></svg>",
        "caption": "【变式探究】过点 $F$ 作 $FM\\perp AD$ 补成一线三垂直",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "作辅助线 $FM\\perp AD$，得 $FM=AB$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AGE$，与蓝色 $\\triangle MEF$ 相似"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle MEF$，与橙色 $\\triangle AGE$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的锐角 $\\angle AGE=\\angle FEM$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 262.12\"><polygon points=\"117.28,215.69 62.31,183.95 86.74,141.64\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"247.57,46.43 247.57,215.69 117.28,215.69\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"43.99,215.69 141.71,46.43 386.01,46.43 288.29,215.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"117.28,215.69 247.57,46.43 86.74,141.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.28\" y1=\"215.69\" x2=\"62.31\" y2=\"183.95\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"247.57\" y1=\"46.43\" x2=\"247.57\" y2=\"215.69\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.71\" y1=\"46.43\" x2=\"141.71\" y2=\"215.69\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"68.37,187.45 71.87,181.39 65.81,177.89\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"239.57,215.69 239.57,207.69 247.57,207.69\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"133.71,215.69 133.71,207.69 141.71,207.69\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M93.22,157.35 A17,17 0 0,1 78.24,156.36\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M126.43,203.8 A15,15 0 0,1 132.28,215.69\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"43.99\" cy=\"215.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"28.99\" y=\"227.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"141.71\" cy=\"46.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"129.71\" y=\"38.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"386.01\" cy=\"46.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"392.01\" y=\"42.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"288.29\" cy=\"215.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"294.29\" y=\"227.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"86.74\" cy=\"141.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"70.74\" y=\"139.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"117.28\" cy=\"215.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.28\" y=\"232.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"247.57\" cy=\"46.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"242.57\" y=\"37.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"62.31\" cy=\"183.95\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"46.31\" y=\"185.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><circle cx=\"141.71\" cy=\"215.69\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"140.71\" y=\"232.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><circle cx=\"247.57\" cy=\"215.69\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"242.57\" y=\"232.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
        "caption": "【拓展应用】作垂线 $EN\\perp AB$、$BH\\perp AD$、$FM\\perp AD$ 转化边比",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "作垂线 $EN\\perp AB$ 和 $FM\\perp AD$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "作高 $BH\\perp AD$，得 $BH=FM$ 且 $\\triangle ENA\\sim\\triangle BHA$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "相似的直角三角形 $\\triangle ENG$ 与 $\\triangle FME$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "由 $\\angle FEG=\\angle BAD$ 推出的等角 $\\angle NGE=\\angle FEM$"
          }
        ]
      }
    ],
    "pitfalls": [
      "【变式探究】里把 $\\triangle AGE\\sim\\triangle MEF$ 的对应边写反，错写成 $\\dfrac{AG}{MF}=\\dfrac{1}{\\sqrt{3}}$，就会错算出 $AB=4\\sqrt{3}$、$BG=4\\sqrt{3}-4$。",
      "【拓展应用】里把 $\\dfrac{EG}{EF}$ 错当成 $\\dfrac{AB}{AE}=\\dfrac{8}{3}$，没有核对哪个三角形的边在分子、哪个在分母。"
    ],
    "summary": "从矩形一线三垂直推广到平行四边形一线三等角：当原图缺少直角时，作垂线构造直角三角形，借平行线间的高相等把线段比一步步转到已知边上。"
  }
} };
