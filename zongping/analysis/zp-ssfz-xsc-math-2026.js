/* 2026年山师附中项目班小升初选拔初赛数学真题（星航计划）· 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-ssfz-xsc-math-2026"] = {
  "q": {
    "1": {
      "answer": "6",
      "knowledge": [
        {
          "name": "分数的整体提取公因数约分法",
          "content": "遇到分子、分母都是若干项之和的复杂分数计算题时，切忌盲目硬算大数，而应先横向对比分子与分母对应各项的倍数关系。如果分子每一项恰好都是分母对应项的 $k$ 倍，那么把分子整体提取公因数 $k$ 后，括号里的部分与分母完全相同，直接整体约分即可得到 $k$。"
        },
        {
          "name": "拆数凑同因数（找公倍数技巧）",
          "content": "比较 $25 \\times 5832$ 与 $36 \\times 675$ 的倍数关系时，不必把它们乘出来，而是把大数拆成小因数相乘：因为 $675 = 25 \\times 27$，而 $5832 = 27 \\times 216 = 27 \\times 36 \\times 6$，这样立刻看出 $25 \\times 5832 = 6 \\times (36 \\times 675)$。"
        }
      ],
      "keys": [
        {
          "q": "$\\dfrac{36 \\times 6078 + 25 \\times 5832 + 1}{36 \\times 675 + 6 \\times 6078 + \\dfrac{1}{6}} =$",
          "m": "分子与分母各有 $3$ 项，逐项对照可知 $36 \\times 6078$ 是 $6 \\times 6078$ 的 $6$ 倍、$1$ 是 $\\dfrac{1}{6}$ 的 $6$ 倍，只需再验证中间项 $25 \\times 5832$ 也是 $36 \\times 675$ 的 $6$ 倍。",
          "at": [
            [
              1,
              "$36 \\times 6078 = 6 \\times (6 \\times 6078)$"
            ],
            [
              2,
              "$25 \\times 5832 = 25 \\times 27 \\times 36 \\times 6 = 6 \\times (36 \\times 675)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算：",
          "m": "通过整体提取公因数 $6$ 并约分，直接求得原式的值。"
        }
      ],
      "idea": "先观察分子与分母中结构相似的项：$36 \\times 6078$ 是 $6 \\times 6078$ 的 $6$ 倍，$1$ 是 $\\dfrac{1}{6}$ 的 $6$ 倍；于是顺势验证中间项 $25 \\times 5832$ 恰好也是 $36 \\times 675$ 的 $6$ 倍。将分子整体提取公因数 $6$，与分母完全抵消即得结果 $6$。",
      "steps": [
        {
          "title": "对比分子、分母中结构对应的两对项，锁定目标倍数 $6$",
          "work": [
            "观察分子和分母中含相同大数 $6078$ 的项：$36 \\times 6078 = 6 \\times (6 \\times 6078)$。",
            "观察分子和分母末尾的常数项：$1 = 6 \\times \\dfrac{1}{6}$。",
            "这两组项的比值都是 $6$，因此猜想分子中剩下的 $25 \\times 5832$ 也是分母中 $36 \\times 675$ 的 $6$ 倍。"
          ],
          "why": "竞赛繁分数化简题通常暗藏整体倍数关系，先从带有相同大数或简单常数的项入手，能一眼锁定公因数 $6$。"
        },
        {
          "title": "分解验证中间项的 $6$ 倍关系",
          "work": [
            "把分母中的 $675$ 拆出因数 $25$：$675 = 25 \\times 27$，所以 $36 \\times 675 = 36 \\times 25 \\times 27$。",
            "再将分子中的 $5832$ 依次除以 $27$ 和 $36$：$5832 \\div 27 = 216$，$216 \\div 36 = 6$，即 $5832 = 27 \\times 36 \\times 6$。",
            "因此 $25 \\times 5832 = 25 \\times 27 \\times 36 \\times 6 = 6 \\times (36 \\times 675)$，验证成立！"
          ],
          "why": "用因数拆分代替四位数硬乘，既快又不容易算错，而且能清楚看出 $6$ 倍关系的来历。"
        },
        {
          "title": "分子整体提取公因数 $6$ 并约分",
          "work": [
            "把以上三组变形代回原式分子，并调整加法顺序使其与分母对齐：",
            "$\\text{原式} = \\dfrac{6 \\times (36 \\times 675) + 6 \\times (6 \\times 6078) + 6 \\times \\dfrac{1}{6}}{36 \\times 675 + 6 \\times 6078 + \\dfrac{1}{6}}$",
            "$= \\dfrac{6 \\times \\left(36 \\times 675 + 6 \\times 6078 + \\dfrac{1}{6}\\right)}{36 \\times 675 + 6 \\times 6078 + \\dfrac{1}{6}} = 6$。",
            "因此原式的计算结果为 $6$。"
          ],
          "why": "运用乘法分配律提取公共倍数 $6$ 后，分子括号内的式子与分母一字不差且不为 $0$，整体约分直接得 $6$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "计算结果为 $6$"
      ],
      "check": "直接计算分子与分母数值检验：分子 $= 218808 + 145800 + 1 = 364609$；分母 $= 24300 + 36468 + \\dfrac{1}{6} = 60768 + \\dfrac{1}{6} = \\dfrac{364609}{6}$，两者相除正好等于 $6$。",
      "pitfalls": [
        "看到大数直接硬算四位数乘法，不仅浪费时间，极易在进位或通分 $+\\dfrac{1}{6}$ 时算错。",
        "提取公因数 $6$ 时漏掉末尾的常数项 $1$（忘记 $1 = 6 \\times \\dfrac{1}{6}$），导致错以为无法整体约分。"
      ],
      "summary": "繁分数计算题先“横看对应项倍数”，利用拆因数验证公共倍数后用乘法分配律整体约分，就能把复杂算式化繁为简。"
    },
    "2": {
      "answer": "5",
      "knowledge": [
        {
          "name": "平面刚体旋转的循环序不变性",
          "content": "一个多边形在平面内无论顺时针还是逆时针旋转多少度（只要不翻折到背面），它上面各顶点按顺时针排列的先后顺序永远不会改变。因此两个同心正七边形无论各自怎样转动，只要某一个对齐位置确定了，其余所有顶点的对应关系也就随之唯一确定。"
        },
        {
          "name": "同向计数法（环形偏移）",
          "content": "沿同一个方向（例如顺时针）从已知对应点出发，外圈走过几条边，内圈就同时走过几条边，直接数出对应的数字即可，完全不需要知道两个七边形各自的转速。"
        }
      ],
      "keys": [
        {
          "q": "外侧七边形顺时针旋转，内侧七边形逆时针旋转",
          "m": "二者均在平面内刚性旋转（未翻面），因此外圈 $A \\to B \\to C \\to D \\to E \\to F \\to G$ 和内圈 $1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 6 \\to 7$ 的顺时针顺序始终保持不变。",
          "at": [
            [
              1,
              "顺时针排列顺序永远不会改变"
            ]
          ]
        },
        {
          "q": "当 $C$ 对应数字 $2$ 时",
          "m": "给出了旋转后的基准对应位置，只需从 $C$（对应 $2$）出发沿顺时针数到 $F$ 即可。",
          "at": [
            [
              2,
              "从 $C$ 出发沿顺时针数到 $F$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$F$ 对应数字",
          "m": "求对齐状态下与外侧顶点 $F$ 重合对应（同半径方向）的内侧数字。"
        }
      ],
      "idea": "不管内外七边形转得有多快、方向是否相反，平面旋转绝不会把图形翻过来，所以外圈字母 $A, B, C, D, E, F, G$ 与内圈数字 $1, 2, 3, 4, 5, 6, 7$ 各自的顺时针顺序永远不变。只要知道此刻 $C$ 对着 $2$，沿着顺时针方向从 $C$ 一步步数到 $F$（走 $3$ 格），内圈也从 $2$ 沿顺时针走 $3$ 格，立刻得到 $5$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 382 262\" width=\"382\" height=\"262\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><defs><marker id=\"ssfz26_sq2_arr\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#2563eb\"/></marker></defs><polygon points=\"188.0,50.0 253.7,81.6 269.9,152.7 224.4,209.7 151.6,209.7 106.1,152.7 122.3,81.6\" fill=\"#f8fafc\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"188.0,76.0 233.3,97.8 244.5,146.9 213.2,186.3 162.8,186.3 131.5,146.9 142.7,97.8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"269.9\" y1=\"152.7\" x2=\"244.5\" y2=\"146.9\" stroke=\"#059669\" stroke-width=\"2.4\"/><line x1=\"224.4\" y1=\"209.7\" x2=\"213.2\" y2=\"186.3\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><line x1=\"151.6\" y1=\"209.7\" x2=\"162.8\" y2=\"186.3\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><line x1=\"106.1\" y1=\"152.7\" x2=\"131.5\" y2=\"146.9\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><circle cx=\"188.0\" cy=\"50.0\" r=\"3.4\" fill=\"#1f2937\"/><circle cx=\"188.0\" cy=\"76.0\" r=\"3.0\" fill=\"#1f2937\"/><text x=\"188.0\" y=\"35.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"normal\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"188.0\" y=\"99.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"normal\" font-size=\"15\" fill=\"#1f2937\">7</text><circle cx=\"253.7\" cy=\"81.6\" r=\"3.4\" fill=\"#1f2937\"/><circle cx=\"233.3\" cy=\"97.8\" r=\"3.0\" fill=\"#1f2937\"/><text x=\"269.3\" y=\"74.2\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"normal\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"219.3\" y=\"114.1\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"normal\" font-size=\"15\" fill=\"#1f2937\">1</text><circle cx=\"269.9\" cy=\"152.7\" r=\"3.4\" fill=\"#059669\"/><circle cx=\"244.5\" cy=\"146.9\" r=\"3.0\" fill=\"#059669\"/><text x=\"289.4\" y=\"162.1\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"bold\" font-size=\"16\" fill=\"#059669\">C</text><text x=\"227.0\" y=\"147.9\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"bold\" font-size=\"15\" fill=\"#059669\">2</text><circle cx=\"224.4\" cy=\"209.7\" r=\"3.4\" fill=\"#1f2937\"/><circle cx=\"213.2\" cy=\"186.3\" r=\"3.0\" fill=\"#1f2937\"/><text x=\"233.1\" y=\"232.7\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"normal\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"205.4\" y=\"175.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"normal\" font-size=\"15\" fill=\"#1f2937\">3</text><circle cx=\"151.6\" cy=\"209.7\" r=\"3.4\" fill=\"#1f2937\"/><circle cx=\"162.8\" cy=\"186.3\" r=\"3.0\" fill=\"#1f2937\"/><text x=\"142.9\" y=\"232.7\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"normal\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"170.6\" y=\"175.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"normal\" font-size=\"15\" fill=\"#1f2937\">4</text><circle cx=\"106.1\" cy=\"152.7\" r=\"3.4\" fill=\"#e11d48\"/><circle cx=\"131.5\" cy=\"146.9\" r=\"3.0\" fill=\"#e11d48\"/><text x=\"86.6\" y=\"162.1\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"bold\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"149.0\" y=\"147.9\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"bold\" font-size=\"15\" fill=\"#e11d48\">5</text><circle cx=\"122.3\" cy=\"81.6\" r=\"3.4\" fill=\"#1f2937\"/><circle cx=\"142.7\" cy=\"97.8\" r=\"3.0\" fill=\"#1f2937\"/><text x=\"106.7\" y=\"74.2\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-weight=\"normal\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"156.7\" y=\"114.1\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-weight=\"normal\" font-size=\"15\" fill=\"#1f2937\">6</text><text x=\"188\" y=\"138\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">顺时针顺序不变</text><text x=\"304\" y=\"114\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#059669\">C→2 (已知)</text><text x=\"10\" y=\"182\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">F→5 (所求)</text></svg>",
          "caption": "当外圈 $C$ 与内圈 $2$ 对齐时，沿顺时针依次对应 $C \\to 2$、$D \\to 3$、$E \\to 4$、$F \\to 5$。",
          "legend": [
            {
              "color": "#059669",
              "style": "solid",
              "label": "已知基准对齐：$C$ 对应 $2$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "顺时针数 $3$ 格得目标：$F$ 对应 $5$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "内侧七边形（顺时针 $1 \\sim 7$ 序不变）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "确认内外七边形的顺时针循环顺序",
          "work": [
            "观察原图可知：外侧七边形的顶点按顺时针依次为 $A \\to B \\to C \\to D \\to E \\to F \\to G \\to A$。",
            "内侧七边形的数字按顺时针依次为 $1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 6 \\to 7 \\to 1$。",
            "由于两个七边形只是在平面内旋转（没有翻面），它们各自的顺时针排列顺序永远不会改变。"
          ],
          "why": "题目故意给出“外侧顺时针转、内侧逆时针转”作为干扰背景，其实只要两圈没翻面，任意时刻的对应关系都由单一对齐点完全锁死。"
        },
        {
          "title": "从 $C \\to 2$ 沿顺时针同步数格求 $F$ 对应的数字",
          "work": [
            "已知此时 $C$ 对应数字 $2$，从 $C$ 出发沿顺时针数到 $F$：",
            "顺时针走 $1$ 格：$D$ 对应 $2 + 1 = 3$；",
            "顺时针走 $2$ 格：$E$ 对应 $3 + 1 = 4$；",
            "顺时针走 $3$ 格：$F$ 对应 $4 + 1 = 5$。",
            "因此当 $C$ 对应数字 $2$ 时，$F$ 对应数字 $5$。"
          ],
          "why": "外圈和内圈都是正七边形，每顺时针前进 $1$ 个顶点，对应编号同步加 $1$（超过 $7$ 则循环回到 $1$），一步步数既稳又准。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$F$ 对应数字 $5$"
      ],
      "check": "也可用偏移量检验：原图中每个字母对应的初始数字为 $A(1), B(2), C(3), D(4), E(5), F(6), G(7)$。现在 $C$ 由 $3$ 变为 $2$，说明每个字母对应的数字相对初始值都减少了 $1$（$1$ 减 $1$ 回到 $7$），因此 $F$ 原来对应 $6$，现在对应 $6 - 1 = 5$，结果完全一致。",
      "pitfalls": [
        "被“外侧顺时针转、内侧逆时针转”迷惑，误以为外圈顺时针数 $3$ 格时内圈要倒着逆时针数 $3$ 格，从而错算成 $2 - 3 \\equiv 6$。",
        "没有看清原图中内侧数字 $1, 2, 3, 4, 5, 6, 7$ 本身就是顺时针排列的，把数序看反。"
      ],
      "summary": "平面旋转绝不改变图形自身的顺时针排列顺序，遇到双环旋转对应题，只需以已知对齐点为起点同向同步数格（或算统一偏移量）即可迅速定出答案。"
    },
    "3": {
      "answer": "8",
      "knowledge": [
        {
          "name": "由三视图还原立体图形（俯视图标高度法）",
          "content": "已知一个由小正方体搭成的立体图形的前视图（主视图）、左视图和俯视图（上视图）时，最稳妥的方法是在俯视图的每个方格里标出该位置叠放的小正方体层数：\n- 俯视图决定底面哪些格子有方块、哪些格子是空的；\n- 前视图决定每一列（从左到右）的最大层数；\n- 左视图决定每一排（从后到前：左视图的左边对应后排，右边对应前排）的最大层数。"
        },
        {
          "name": "左视图的前后对应方向",
          "content": "站在立体图形的左侧向右看时，立体图形的“后面”在观察者的左手边，“前面”在观察者的右手边。因此左视图从左到右各列，依次对应俯视图从上到下（从后到前）各排的高度上限。"
        }
      ],
      "keys": [
        {
          "q": "摆出下图的立体图形",
          "m": "观察题图给出的前、左、上三视图：俯视图共 $2$ 排 $3$ 列且前排中间为空；前视图 $3$ 列高分别为 $1, 2, 3$；左视图后排高 $3$、前排高 $1$。",
          "at": [
            [
              1,
              "俯视图确定底面分布"
            ],
            [
              2,
              "左视图确定前后两排的最高层数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "需要 ______ 个小正方体",
          "m": "将俯视图每个有方块的格子上的层数唯一确定后相加求和。"
        }
      ],
      "idea": "在俯视图（$2$ 排 $3$ 列、前排中格为空）上直接标数字表示每摞的高度：先看左视图知道前排最高只有 $1$ 层，立即锁死前排左右两格都是 $1$；再看前视图知道三列最高分别是 $1, 2, 3$，于是后排三格只能唯一分别是 $1, 2, 3$，把所有格子里的数加起来就得到总块数 $8$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 368 192\" width=\"368\" height=\"192\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><text x=\"99\" y=\"28\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e293b\">俯视图标高度法</text><text x=\"99\" y=\"48\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#2563eb\">后排最高 3 层</text><text x=\"99\" y=\"160\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#059669\">前排最高 1 层</text><rect x=\"36\" y=\"58\" width=\"42\" height=\"42\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"57.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><rect x=\"78\" y=\"58\" width=\"42\" height=\"42\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"99.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><rect x=\"120\" y=\"58\" width=\"42\" height=\"42\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"141.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1d4ed8\">3</text><rect x=\"36\" y=\"100\" width=\"42\" height=\"42\" fill=\"#d1fae5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"57.0\" y=\"127.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#047857\">1</text><rect x=\"78\" y=\"100\" width=\"42\" height=\"42\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><text x=\"99.0\" y=\"127.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#94a3b8\">空</text><rect x=\"120\" y=\"100\" width=\"42\" height=\"42\" fill=\"#d1fae5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"141.0\" y=\"127.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#047857\">1</text><text x=\"57.0\" y=\"176\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#64748b\">列高1</text><text x=\"99.0\" y=\"176\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#64748b\">列高2</text><text x=\"141.0\" y=\"176\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" fill=\"#64748b\">列高3</text><text x=\"275\" y=\"28\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e293b\">唯一立体还原（共 8 块）</text><polygon points=\"282.0,148.0 268.0,134.0 268.0,100.0 282.0,114.0\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,114.0 316.0,114.0 302.0,100.0 268.0,100.0\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,148.0 316.0,148.0 316.0,114.0 282.0,114.0\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,114.0 268.0,100.0 268.0,66.0 282.0,80.0\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,80.0 316.0,80.0 302.0,66.0 268.0,66.0\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,114.0 316.0,114.0 316.0,80.0 282.0,80.0\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,80.0 268.0,66.0 268.0,32.0 282.0,46.0\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,46.0 316.0,46.0 302.0,32.0 268.0,32.0\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"282.0,80.0 316.0,80.0 316.0,46.0 282.0,46.0\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"248.0,148.0 234.0,134.0 234.0,100.0 248.0,114.0\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"248.0,114.0 282.0,114.0 268.0,100.0 234.0,100.0\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"248.0,148.0 282.0,148.0 282.0,114.0 248.0,114.0\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"248.0,114.0 234.0,100.0 234.0,66.0 248.0,80.0\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"248.0,80.0 282.0,80.0 268.0,66.0 234.0,66.0\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"248.0,114.0 282.0,114.0 282.0,80.0 248.0,80.0\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"214.0,148.0 200.0,134.0 200.0,100.0 214.0,114.0\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"214.0,114.0 248.0,114.0 234.0,100.0 200.0,100.0\" fill=\"#eff6ff\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"214.0,148.0 248.0,148.0 248.0,114.0 214.0,114.0\" fill=\"#dbeafe\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"296.0,162.0 282.0,148.0 282.0,114.0 296.0,128.0\" fill=\"#a7f3d0\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"296.0,128.0 330.0,128.0 316.0,114.0 282.0,114.0\" fill=\"#ecfdf5\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"296.0,162.0 330.0,162.0 330.0,128.0 296.0,128.0\" fill=\"#d1fae5\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"228.0,162.0 214.0,148.0 214.0,114.0 228.0,128.0\" fill=\"#a7f3d0\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"228.0,128.0 262.0,128.0 248.0,114.0 214.0,114.0\" fill=\"#ecfdf5\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"228.0,162.0 262.0,162.0 262.0,128.0 228.0,128.0\" fill=\"#d1fae5\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
          "caption": "左图为在俯视图上标注各位置层数，右图为唯一对应的立体搭法，共 $1 + 2 + 3 + 1 + 1 = 8$ 个小正方体。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "后排三摞：高度依次为 $1, 2, 3$（共 $6$ 块）"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "前排两摞：高度均为 $1$，中间为空（共 $2$ 块）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "由俯视图（上）确定底面布局",
          "work": [
            "观察俯视图确定底面分布：底面共分后排（上行）和前排（下行）两排，左、中、右三列。",
            "后排的左、中、右 $3$ 个位置都有小正方体（层数均至少为 $1$）。",
            "前排只有左、右 $2$ 个位置有小正方体（层数均至少为 $1$），前排中间为空（层数为 $0$）。"
          ],
          "why": "俯视图相当于底座的“地基图”，所有高度标注都必须填在有小方格的位置上，空位处永远是 $0$。"
        },
        {
          "title": "由左视图（左）锁死前排所有格子的层数",
          "work": [
            "由左视图确定前后两排的最高层数：左视图左侧一列高 $3$，对应立体图形的后排最高为 $3$ 层；左视图右侧一列高 $1$，对应前排最高为 $1$ 层。",
            "因为前排左、右两格都有方块（至少 $1$ 层），又不能超过前排最高限制 $1$ 层，所以前排三格的层数唯一确定为：$1, 0, 1$。"
          ],
          "why": "只要某一排（或某一列）的最高限制恰好等于 $1$，那么这一排里每一个有方块的格子就只能全是 $1$，能立刻打开突破口。"
        },
        {
          "title": "由前视图（前）确定后排层数并求总块数",
          "work": [
            "观察前视图，左、中、右三列的最高层数依次为 $1, 2, 3$。",
            "第 $1$ 列（左列）：最高 $1$ 层，前排已是 $1$，后排有方块且不能超过 $1$，故后排左格为 $1$；",
            "第 $2$ 列（中列）：最高 $2$ 层，前排为 $0$，故后排中格必须为 $2$；",
            "第 $3$ 列（右列）：最高 $3$ 层，前排为 $1$，故后排右格必须为 $3$。",
            "检查后排最大值为 $\\max(1, 2, 3) = 3$，完全符合左视图要求！",
            "将所有位置的小正方体相加：$(1 + 2 + 3) + (1 + 0 + 1) = 8$（个）。"
          ],
          "why": "把三视图逐一核对，发现本题不存在多解，每一个格子的高度都被唯一锁定，总数为 $8$ 个。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$(1 + 2 + 3) + (1 + 0 + 1) = 8$（个）"
      ],
      "check": "从三个方向反验还原出的高度表（后排 $1, 2, 3$；前排 $1, 0, 1$）：从前看每列最高为 $1, 2, 3$；从左看后排最高 $3$、前排最高 $1$；从上看后排 $3$ 格、前排左右 $2$ 格，与原三视图完全吻合。",
      "pitfalls": [
        "把左视图的左右方向搞反，误以为“前排最高 $3$ 层、后排最高 $1$ 层”；实际上如果那样，中列前排是空的、后排至多 $1$ 层，就凑不出前视图中列高 $2$ 的要求，直接矛盾。",
        "看到左视图最高 $3$ 就随便把后排三格都标成 $3$，忘记结合前视图每一列各自的高度限制。"
      ],
      "summary": "三视图算方块数牢记“俯视画地基，左视限各排，前视限各列”；优先处理高度上限为 $1$ 的排或列，往往能把全图唯一锁死。"
    },
    "4": {
      "answer": "3",
      "knowledge": [
        {
          "name": "分解质因数与因数配对",
          "content": "把一个正整数写成若干个质数连乘的形式叫做分解质因数。若要把 $N$ 拆成 $a \\times b = N$，只需把 $N$ 的所有质因数全部分配给 $a$ 和 $b$ 两个数。"
        },
        {
          "name": "无序因数对的去重计数",
          "content": "当题目规定 $a \\times b$ 和 $b \\times a$ 算同一组时，只需强制规定 $a \\le b$，按从小到大的顺序列举 $a$ 的所有可能取值，就能做到不重不漏（注意当 $N$ 是完全平方数时，$a = b$ 这一组自身也算 $1$ 对）。"
        }
      ],
      "keys": [
        {
          "q": "$a \\times b = 2025$",
          "m": "先把 $2025$ 分解质因数，看清它含有多少个质因数 $5$ 和 $3$。",
          "at": [
            [
              1,
              "$2025 = 3^{4} \\times 5^{2}$"
            ]
          ]
        },
        {
          "q": "其中 $a \\times b$ 和 $b \\times a$ 算一组",
          "m": "说明只需按 $a \\le b$ 有序列举，避免前后交换重复计数。",
          "at": [
            [
              3,
              "按 $x \\le y$ 逐一列举"
            ]
          ]
        },
        {
          "q": "全部能被 $5$ 整除",
          "m": "$a$ 和 $b$ 各自至少含有一个质因数 $5$，而 $2025$ 恰好只有两个质因数 $5$，故 $a, b$ 各分得恰好一个 $5$。",
          "at": [
            [
              2,
              "设 $a = 5x$，$b = 5y$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "有 ______ 对",
          "m": "统计满足条件的无序自然数对 $(a, b)$ 的总个数。"
        }
      ],
      "idea": "先把 $2025$ 分解质因数得到 $3^{4} \\times 5^{2}$。要求 $a$ 和 $b$ 都能被 $5$ 整除，意味着两个数至少各拿一个质因数 $5$，而 $2025$ 一共只有两个 $5$，所以 $a$ 和 $b$ 必然各自拿走恰好一个 $5$。剩下的 $81 = 3^{4}$ 分配给 $x, y$（$x \\le y$），列举 $81$ 的无序因数对即可立刻得出 $3$ 对。",
      "steps": [
        {
          "title": "对 $2025$ 分解质因数",
          "work": [
            "利用末尾是 $25$ 可被 $25$ 整除的特点分解：",
            "$2025 = 25 \\times 81 = 5^{2} \\times 3^{4}$，即 $2025 = 3^{4} \\times 5^{2}$。"
          ],
          "why": "分解质因数后，$2025$ 的所有“积木零件”一目了然：共有 $4$ 个 $3$ 和 $2$ 个 $5$。"
        },
        {
          "title": "根据“全部能被 $5$ 整除”先分配质因数 $5$",
          "work": [
            "因为 $a$ 和 $b$ 都能被 $5$ 整除，所以 $a$ 至少含 $1$ 个质因数 $5$，$b$ 也至少含 $1$ 个质因数 $5$。",
            "设 $a = 5x$，$b = 5y$（其中 $x, y$ 都是正整数），代入 $a \\times b = 2025$ 得：",
            "$5x \\times 5y = 2025 \\implies 25xy = 2025 \\implies xy = 81$。"
          ],
          "why": "先把必须满足的整除条件提取出来，原问题瞬间化简成更小的“把 $81$ 拆成两数相乘”的问题。"
        },
        {
          "title": "有序枚举 $xy = 81$ 的所有无序自然数对",
          "work": [
            "为防止 $a \\times b$ 与 $b \\times a$ 重复计数，按 $x \\le y$ 逐一列举 $81$ 的因数对：",
            "① $x = 1, y = 81 \\implies a = 5 \\times 1 = 5,\\ b = 5 \\times 81 = 405$（验证：$5 \\times 405 = 2025$）；",
            "② $x = 3, y = 27 \\implies a = 5 \\times 3 = 15,\\ b = 5 \\times 27 = 135$（验证：$15 \\times 135 = 2025$）；",
            "③ $x = 9, y = 9 \\implies a = 5 \\times 9 = 45,\\ b = 5 \\times 9 = 45$（验证：$45 \\times 45 = 2025$）。",
            "此外 $81 = 3^{4}$ 的所有正因数只有 $1, 3, 9, 27, 81$ 共 $5$ 个，无其他拆法，因此共有 $3$ 对。"
          ],
          "why": "当 $x = y = 9$ 时，两个数都是 $45$，题干未要求两个自然数互不相同，因此 $(45, 45)$ 是合法的一对。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "因此共有 $3$ 对"
      ],
      "check": "$2025$ 共有 $(4 + 1)(2 + 1) = 15$ 个正因数，可组成 $(15 + 1) \\div 2 = 8$ 对无序乘积：$(1, 2025)$、$(3, 675)$、$(5, 405)$、$(9, 225)$、$(15, 135)$、$(25, 81)$、$(27, 75)$、$(45, 45)$。逐一筛选两数均被 $5$ 整除的，恰为 $(5, 405)$、$(15, 135)$、$(45, 45)$ 这 $3$ 对。",
      "pitfalls": [
        "误把 $(45, 45)$ 漏掉，以为拆成的两个自然数必须不相等，从而错填 $2$。",
        "忘记题目说明“$a \\times b$ 和 $b \\times a$ 算一组”，把 $(5, 405)$ 与 $(405, 5)$、$(15, 135)$ 与 $(135, 15)$ 重复数，错填 $5$。"
      ],
      "summary": "涉及“两数乘积为定值且都含某因数 $p$”的计数题，先提取 $a = px, b = py$ 化成 $xy = N \\div p^{2}$，再用 $x \\le y$ 有序枚举即可不重不漏。"
    },
    "5": {
      "answer": "10",
      "knowledge": [
        {
          "name": "几何图形的分类有序计数法",
          "content": "数复杂图形中的三角形个数时，最忌东数一个西数一个，正确做法是按三角形所包含的基本块数（由小到大）分类来数：先数单块组成的三角形，再数两块、三块……拼成的三角形，最后相加。"
        },
        {
          "name": "直线组合检验法（任意三线成一角）",
          "content": "标准五角星恰好由 $5$ 条直的线段一笔连成，并且这 $5$ 条线段中任意两条都不平行、任意三条都不交于同一点，且任意两条线段都在图内相交。因此，任意选出 $3$ 条线段都能围成且仅围成 $1$ 个三角形，总数为组合数 $\\binom{5}{3} = \\dfrac{5 \\times 4 \\times 3}{3 \\times 2 \\times 1} = 10$。"
        }
      ],
      "keys": [
        {
          "q": "下图中",
          "m": "观察题图：标准五角星内部由 $5$ 个小尖角三角形和中间 $1$ 个正五边形共 $6$ 个基本区域组成，边界由 $5$ 条长线段构成。",
          "at": [
            [
              1,
              "标准五角星由 $5$ 个外部尖角和中间 $1$ 个正五边形组成"
            ]
          ]
        },
        {
          "goal": true,
          "q": "一共有 ______ 个三角形",
          "m": "按构成区域块数分类统计所有大小的三角形总数。"
        }
      ],
      "idea": "把五角星分成外围的 $5$ 个小尖角和中间的 $1$ 个正五边形，按“由几块基本区域拼成”分类数：单块构成的三角形就是 $5$ 个小尖角；两块拼不成三角形；三块（两个不相邻的尖角加中间五边形）恰好拼成 $5$ 个大三角形；四块及以上都拼不成三角形，所以共有 $5 + 5 = 10$ 个。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 390 218\" width=\"390\" height=\"218\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><text x=\"100\" y=\"24\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">第 1 类：5 个单块小角三角形</text><polygon points=\"100.0,42.0 116.2,91.8 83.8,91.8\" fill=\"#dbeafe\" stroke=\"none\"/><polygon points=\"168.5,91.8 126.2,122.5 116.2,91.8\" fill=\"#dbeafe\" stroke=\"none\"/><polygon points=\"142.3,172.2 100.0,141.5 126.2,122.5\" fill=\"#dbeafe\" stroke=\"none\"/><polygon points=\"57.7,172.2 73.8,122.5 100.0,141.5\" fill=\"#dbeafe\" stroke=\"none\"/><polygon points=\"31.5,91.8 83.8,91.8 73.8,122.5\" fill=\"#dbeafe\" stroke=\"none\"/><line x1=\"100.0\" y1=\"42.0\" x2=\"142.3\" y2=\"172.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"168.5\" y1=\"91.8\" x2=\"57.7\" y2=\"172.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"142.3\" y1=\"172.2\" x2=\"31.5\" y2=\"91.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"57.7\" y1=\"172.2\" x2=\"100.0\" y2=\"42.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"31.5\" y1=\"91.8\" x2=\"168.5\" y2=\"91.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"100.0\" y=\"69.9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><text x=\"145.8\" y=\"103.1\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><text x=\"128.3\" y=\"156.9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">3</text><text x=\"71.7\" y=\"156.9\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">4</text><text x=\"54.2\" y=\"103.1\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">5</text><text x=\"290\" y=\"24\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">第 2 类：5 个三块大三角形（示 1 例）</text><polygon points=\"290.0,42.0 332.3,172.2 263.8,122.5\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><line x1=\"290.0\" y1=\"42.0\" x2=\"332.3\" y2=\"172.2\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"358.5\" y1=\"91.8\" x2=\"247.7\" y2=\"172.2\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"332.3\" y1=\"172.2\" x2=\"221.5\" y2=\"91.8\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"247.7\" y1=\"172.2\" x2=\"290.0\" y2=\"42.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"221.5\" y1=\"91.8\" x2=\"358.5\" y2=\"91.8\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><polygon points=\"290.0,42.0 332.3,172.2 263.8,122.5\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"195\" y=\"206\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">合计：5 + 5 = 10 个三角形（恰好对应 5 条直线任选 3 条）</text></svg>",
          "caption": "左图标出 $5$ 个单块尖角小三角形；右图红框标出 $1$ 个由两尖角与中间五边形合成的大三角形，旋转 $5$ 次共得 $5$ 个。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "第 1 类：$5$ 个单块小尖角三角形"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第 2 类：$5$ 个三块大三角形（示其中 $1$ 个）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "第 1 类：数出单个基本区域构成的三角形",
          "work": [
            "标准五角星由 $5$ 个外部尖角和中间 $1$ 个正五边形组成。",
            "这 $6$ 块基本区域中，中间那块是五边形（不是三角形），外围的 $5$ 个尖角全都是三角形。",
            "因此由 $1$ 块基本区域组成的三角形有 $5$ 个。"
          ],
          "why": "先从最小的单个区域入手，可以迅速、零遗漏地清点完所有“尖角小三角形”。"
        },
        {
          "title": "第 2 类：数出多块区域拼合而成的三角形",
          "work": [
            "由 $2$ 块基本区域拼合：任意 $1$ 个尖角与中间五边形相邻拼成的是四边形（凸或凹），不能构成三角形，故有 $0$ 个。",
            "由 $3$ 块基本区域拼合：取中间正五边形以及任意两个“由同一条长线段连着”的尖角（如右图红框所示，上方尖角 + 中间五边形 + 右下尖角），它们三条外边界恰好分别落在五角星的 $3$ 条直边上，拼成 $1$ 个大三角形！",
            "因为五角星共有 $5$ 条长线段，每条长线段都可以作为这样的大三角形的一条完整长底边（对着另外两个不相邻的尖角所夹的内交点），所以旋转一周共有 $5$ 个这样的大三角形。",
            "由 $4$ 块、$5$ 块或 $6$ 块区域拼合时，外轮廓至少有 $4$ 条边或出现内凹角，均不能组成三角形。"
          ],
          "why": "用“大三角形以五角星的 $5$ 条长线段为底边”来定位，每条长线段唯一对应 $1$ 个大三角形，保证不会漏数或重复数。"
        },
        {
          "title": "分类求和并用“三线成一角”检验",
          "work": [
            "将两类结果相加，图中一共有 $5 + 5 = 10$ 个三角形。"
          ],
          "why": "五角星的 $5$ 条直线两两相交且无三线共点，任意选 $3$ 条线必围成 $1$ 个三角形，组合数 $\\dfrac{5 \\times 4 \\times 3}{3 \\times 2 \\times 1} = 10$，与分类计数严丝合缝。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "图中一共有 $5 + 5 = 10$ 个三角形"
      ],
      "check": "将五角星的 $5$ 个外顶点顺时针记为 $A, B, C, D, E$，$5$ 条长线段分别为 $AC, BD, CE, DA, EB$。从这 $5$ 条线段中任选 $3$ 条共有 $10$ 种选法，每一组两两都在图内相交，恰好围出 $5$ 个尖角小三角形和 $5$ 个三块大三角形，共计 $10$ 个。",
      "pitfalls": [
        "只看到外围的 $5$ 个小尖角，漏掉了包含中间正五边形的 $5$ 个大三角形，误填 $5$。",
        "数大三角形时没有按底边定位，容易绕圈数重或漏掉，误填 $8$ 或 $12$。"
      ],
      "summary": "五角星中共有 $10$ 个三角形（$5$ 小 $+ 5$ 大），记住“按块分类”和“$5$ 线选 $3$ 线得 $10$”两种方法，数复杂图形就能又快又稳。"
    },
    "6": {
      "answer": "153",
      "knowledge": [
        {
          "name": "连加号 $\\sum$ 与连乘号 $\\prod$ 的读法",
          "content": "- $\\displaystyle\\sum_{i=m}^{n} f(i)$ 表示让下标 $i$ 从下限 $m$ 开始，每次加 $1$ 一直取到上限 $n$，把对应的每一项全部加起来。\n- $\\displaystyle\\prod_{j=m}^{n} g(j)$ 表示让下标 $j$ 从下限 $m$ 开始，每次加 $1$ 一直取到上限 $n$，把对应的每一项全部乘起来。\n当两个符号嵌套出现时，遵循“由内向外”的运算顺序，先算括号里的连乘，再算外面的连加。"
        },
        {
          "name": "阶乘 $n!$ 的递推计算",
          "content": "连乘 $\\displaystyle\\prod_{j=1}^{i} j = 1 \\times 2 \\times 3 \\times \\cdots \\times i$ 在数学中简记为 $i$ 的阶乘 $i!$。利用递推关系 $i! = (i - 1)! \\times i$，只需在前一项结果上再乘 $i$，就能迅速算出 $1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120$。"
        }
      ],
      "keys": [
        {
          "q": "$\\displaystyle\\sum_{i=m}^{n} i = m + (m + 1) + \\cdots + n$",
          "m": "定义了连加符号：下标从下方的起始值递增到上方的终止值，各项求和。",
          "at": [
            [
              3,
              "把括号里对应的 $5$ 个结果相加"
            ]
          ]
        },
        {
          "q": "$\\displaystyle\\prod_{j=m}^{n} j = m \\times (m + 1) \\times \\cdots \\times n$",
          "m": "定义了连乘符号：内层 $\\displaystyle\\prod_{j=1}^{i} j$ 就是从 $1$ 连续乘到 $i$。",
          "at": [
            [
              1,
              "内层 $\\displaystyle\\prod_{j=1}^{i} j$ 表示从 $1$ 连续乘到 $i$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算 $\\displaystyle\\sum_{i=1}^{5} \\left(\\prod_{j=1}^{i} j\\right) =$",
          "m": "先分别求 $i = 1, 2, 3, 4, 5$ 时内层连乘的值，再把这 $5$ 个值相加。"
        }
      ],
      "idea": "这是一道“现学现用”的新符号计算题，按“先括号内、再括号外”的顺序剥开即可：括号内的 $\\displaystyle\\prod_{j=1}^{i} j$ 表示 $1 \\times 2 \\times \\cdots \\times i$，依次让 $i$ 取 $1, 2, 3, 4, 5$ 算出 $1, 2, 6, 24, 120$，最后把这 $5$ 个数相加即得 $153$。",
      "steps": [
        {
          "title": "由内向外翻译嵌套符号的含义",
          "work": [
            "先看括号里面：内层 $\\displaystyle\\prod_{j=1}^{i} j$ 表示从 $1$ 连续乘到 $i$，即 $1 \\times 2 \\times \\cdots \\times i$。",
            "再看括号外面：外层 $\\displaystyle\\sum_{i=1}^{5}$ 表示让 $i$ 依次取 $1, 2, 3, 4, 5$，把这 $5$ 次内层连乘的结果全部相加。"
          ],
          "why": "面对陌生数学符号不要慌，严格照着题目给的定义把下限、上限和通项逐一代入，就能翻译成小学熟悉的加减乘除算式。"
        },
        {
          "title": "逐一算出 $i = 1, 2, 3, 4, 5$ 对应的连乘值",
          "work": [
            "当 $i = 1$ 时：$\\displaystyle\\prod_{j=1}^{1} j = 1$；",
            "当 $i = 2$ 时：$\\displaystyle\\prod_{j=1}^{2} j = 1 \\times 2 = 2$；",
            "当 $i = 3$ 时：$\\displaystyle\\prod_{j=1}^{3} j = 1 \\times 2 \\times 3 = 6$；",
            "当 $i = 4$ 时：$\\displaystyle\\prod_{j=1}^{4} j = 6 \\times 4 = 24$；",
            "当 $i = 5$ 时：$\\displaystyle\\prod_{j=1}^{5} j = 24 \\times 5 = 120$。"
          ],
          "why": "后一项恰好等于前一项乘以新的 $i$，递推相乘可以避免重复计算并减少出错。"
        },
        {
          "title": "求和得到最终结果",
          "work": [
            "把括号里对应的 $5$ 个结果相加：",
            "$\\displaystyle\\sum_{i=1}^{5} \\left(\\prod_{j=1}^{i} j\\right) = 1 + 2 + 6 + 24 + 120 = 153$。",
            "因此最终计算结果为 $153$。"
          ],
          "why": "先凑整计算 $6 + 24 = 30$，$30 + 120 = 150$，再加上 $1 + 2 = 3$，立刻准确得到 $153$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "最终计算结果为 $153$"
      ],
      "check": "逐步累加检验：$1 + 2 = 3$，$3 + 6 = 9$，$9 + 24 = 33$，$33 + 120 = 153$，准确无误。",
      "pitfalls": [
        "误把内层 $\\prod_{j=1}^{i} j$ 当成只有 $1 \\times i$（漏乘了中间的数），从而错算成 $1 + 2 + 3 + 4 + 5 = 15$。",
        "算 $4! = 24$ 或 $5! = 120$ 时漏算 $i = 1$ 的那一项 $1$，错填成 $152$。"
      ],
      "summary": "新定义符号题的核心是“照定义翻译、由内向外拆层”；遇到 $\\prod_{j=1}^{i} j$ 即为阶乘 $i!$，熟记 $1!\\sim 5!$ 分别是 $1, 2, 6, 24, 120$ 可大幅提速。"
    },
    "7": {
      "answer": "2",
      "knowledge": [
        {
          "name": "补集转化（把“三个 $1$”看成“唯一一个 $0$”）",
          "content": "在 $4 \\times 4$ 方格中只填 $0$ 或 $1$，要使一行（共 $4$ 格）的和等于 $3$，这 $4$ 格里必然恰好是 $3$ 个 $1$ 和 $1$ 个 $0$。与其追踪 $12$ 个 $1$，不如只盯住数量少得多的 $4$ 个 $0$：每行、每列、两条对角线上都有且仅有 $1$ 个 $0$！"
        },
        {
          "name": "排除法与局部整体求和",
          "content": "当某一行或某一列中除两个格子外其余格子都已确定为 $1$ 时，这一行（或列）唯一的 $0$ 就必然落在这两个格子之一里——即便暂时分不清具体是哪一格，这两格里也一定恰好是“一个 $0$ 和一个 $1$”，它们的和直接锁定为 $1$。"
        }
      ],
      "keys": [
        {
          "q": "填入 $0$ 或 $1$",
          "m": "每个格子的取值只能是 $0$ 或 $1$，没有其他数。",
          "at": [
            [
              1,
              "每行、每列以及两条对角线都恰好有 $1$ 个 $0$ 和 $3$ 个 $1$"
            ]
          ]
        },
        {
          "q": "使横行、竖列以及每条对角线的和都等于 $3$",
          "m": "说明每行、每列及两条主、副对角线上各有且仅有 $1$ 个 $0$，其余 $3$ 格全填 $1$。",
          "at": [
            [
              2,
              "副对角线、第 $2$ 行、第 $3$ 列其余位置全填 $1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "标有 $?$ 格子中所填的数的和是",
          "m": "分别确定第 $3$ 行两个 $?$ 格之和与第 $2$ 列两个 $?$ 格之和，再相加。"
        }
      ],
      "idea": "把“每行、每列、每条对角线和为 $3$”立刻翻译成“每条线上恰有 $1$ 个 $0$、其余全为 $1$”。图中已知第 $2$ 行第 $3$ 列是 $0$，它恰好位于副对角线上，因此第 $2$ 行、第 $3$ 列、副对角线上所有其他格子都必须填 $1$。这时你会惊喜地发现：第 $3$ 行只剩两个 $?$ 格还能放 $0$，第 $2$ 列也只剩两个 $?$ 格还能放 $0$，而且这四个 $?$ 格互不重合，所以它们当中必有 $2$ 个 $0$ 和 $2$ 个 $1$，总和恒为 $2$！",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 374 210\" width=\"374\" height=\"210\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><text x=\"94\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">填法一：主对角线 0 在左上</text><rect x=\"26\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"43.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"60\" y=\"38\" width=\"34\" height=\"34\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"62\" y=\"40\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"77.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1e293b\">1</text><rect x=\"94\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"111.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"128\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"145.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"26\" y=\"72\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"43.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"60\" y=\"72\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"77.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"94\" y=\"72\" width=\"34\" height=\"34\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"111.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"128\" y=\"72\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"145.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"26\" y=\"106\" width=\"34\" height=\"34\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"28\" y=\"108\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"43.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1e293b\">1</text><rect x=\"60\" y=\"106\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"77.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"94\" y=\"106\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"111.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"128\" y=\"106\" width=\"34\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"130\" y=\"108\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"145.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"26\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"43.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"60\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"62\" y=\"142\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"77.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"94\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"111.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"128\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"145.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><text x=\"94\" y=\"196\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">? 格之和 = 1+1+0+0 = 2</text><text x=\"278\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">填法二：主对角线 0 在右下</text><rect x=\"210\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"227.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"244\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"246\" y=\"40\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"261.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"278\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"295.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"312\" y=\"38\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"329.0\" y=\"61.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"210\" y=\"72\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"227.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"244\" y=\"72\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"261.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"278\" y=\"72\" width=\"34\" height=\"34\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"295.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"312\" y=\"72\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"329.0\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"210\" y=\"106\" width=\"34\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"212\" y=\"108\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"227.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><rect x=\"244\" y=\"106\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"261.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"278\" y=\"106\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"295.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"312\" y=\"106\" width=\"34\" height=\"34\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"314\" y=\"108\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"329.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1e293b\">1</text><rect x=\"210\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"227.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"244\" y=\"140\" width=\"34\" height=\"34\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.3\"/><rect x=\"246\" y=\"142\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><text x=\"261.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#1e293b\">1</text><rect x=\"278\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"295.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"normal\" fill=\"#1e293b\">1</text><rect x=\"312\" y=\"140\" width=\"34\" height=\"34\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.3\"/><text x=\"329.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#e11d48\">0</text><text x=\"278\" y=\"196\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">? 格之和 = 1+1+0+0 = 2</text></svg>",
          "caption": "满足题意的填法共有两种（如左右两图），红框标出的 $4$ 个 $?$ 格在两种填法中均恰好包含 $2$ 个 $0$ 和 $2$ 个 $1$，和恒为 $2$。",
          "legend": [
            {
              "color": "#d97706",
              "style": "solid",
              "label": "黄色格：题目给出的 $0$（第 $2$ 行第 $3$ 列）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "红虚框：题目中的 $4$ 个 $?$ 格"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "转化为“找唯一的 $0$”问题",
          "work": [
            "方格为 $4 \\times 4$，每行、每列、每条对角线均由 $4$ 个格子组成，且只能填 $0$ 或 $1$。",
            "要使 $4$ 个数的和等于 $3$，只能是 $1 + 1 + 1 + 0 = 3$，即每行、每列以及两条对角线都恰好有 $1$ 个 $0$ 和 $3$ 个 $1$。"
          ],
          "why": "全图 $16$ 个格里共有 $12$ 个 $1$、却只有 $4$ 个 $0$，抓数量少的 $0$ 来定位效率高得多。"
        },
        {
          "title": "由已知 $0$ 的位置，一次性排除 $9$ 个格必须填 $1$",
          "work": [
            "用 $(r, c)$ 表示第 $r$ 行第 $c$ 列的格子。图中给出的 $0$ 在 $(2, 3)$，它同时位于第 $2$ 行、第 $3$ 列以及从右上到左下的副对角线上。",
            "由于每条线上只能有 $1$ 个 $0$，所以副对角线、第 $2$ 行、第 $3$ 列其余位置全填 $1$：",
            "- 第 $2$ 行其余格：$(2, 1) = (2, 2) = (2, 4) = 1$；",
            "- 第 $3$ 列其余格：$(1, 3) = (3, 3) = (4, 3) = 1$；",
            "- 副对角线其余格：$(1, 4) = (3, 2) = (4, 1) = 1$。"
          ],
          "why": "一个落在对角线上的 $0$ 同时管住了一行、一列和一条对角线，一下就锁死了 $9$ 个格子必为 $1$。"
        },
        {
          "title": "分组锁定 $4$ 个 $?$ 格中的 $0$ 的个数并求和",
          "work": [
            "观察图中的 $4$ 个 $?$ 格，分别位于 $(1, 2)$、$(4, 2)$（都在第 $2$ 列）以及 $(3, 1)$、$(3, 4)$（都在第 $3$ 行）。",
            "先看第 $3$ 行：$(3, 2) = 1$ 且 $(3, 3) = 1$，所以第 $3$ 行唯一的 $0$ 一定落在 $(3, 1)$ 或 $(3, 4)$ 中，这两个 $?$ 格里必是 $1$ 个 $0$ 和 $1$ 个 $1$，两格之和为 $0 + 1 = 1$。",
            "再看第 $2$ 列：$(2, 2) = 1$ 且 $(3, 2) = 1$，所以第 $2$ 列唯一的 $0$ 一定落在 $(1, 2)$ 或 $(4, 2)$ 中，这两个 $?$ 格里也必是 $1$ 个 $0$ 和 $1$ 个 $1$，两格之和为 $0 + 1 = 1$。",
            "以上两组 $?$ 格完全没有公共格子，因此 $4$ 个 $?$ 格中所填的数的总和为 $1 + 1 = 2$。"
          ],
          "why": "无需纠结每个 $?$ 格到底是 $0$ 还是 $1$，把 $4$ 个 $?$ 格按第 $3$ 行和第 $2$ 列配成两组，整体求和直接得出唯一答案 $2$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "总和为 $1 + 1 = 2$"
      ],
      "check": "补全主对角线（$(2,2) = (3,3) = 1$，故主对角线的 $0$ 只能在 $(1,1)$ 或 $(4,4)$）：① 若 $(1,1) = 0$，唯一解中 $4$ 个 $?$ 格依次为 $(1,2)=1, (3,1)=1, (3,4)=0, (4,2)=0$，和为 $2$；② 若 $(4,4) = 0$，唯一解中 $4$ 个 $?$ 格依次为 $(1,2)=0, (3,1)=0, (3,4)=1, (4,2)=1$，和仍为 $2$。",
      "pitfalls": [
        "漏看已知的 $0$ 恰好位于副对角线上，没有把 $(3, 2) = 1$ 推出来，导致卡在半路。",
        "试图强行唯一确定每个 $?$ 格的数字，发现有两种填法后误以为题目少条件；其实本题只问“和”，整体求和才是定值。"
      ],
      "summary": "$01$ 填数题遇到“和为 $n - 1$”立刻转化成“每行每列每条对角线恰有 $1$ 个 $0$”，善用对角线排除并整体配对求和，往往无需唯一确定每一格就能直达答案。"
    },
    "8": {
      "answer": "1",
      "knowledge": [
        {
          "name": "拼搭立体图形的分层涂色面数计算",
          "content": "一个小正方体原本有 $6$ 个面，如果把它拼在立体图形里且**将立体图形的整个表面（包含底面）涂色**，那么某个小正方体的涂色面数等于：$6 - \\text{与它面面贴合的相邻小正方体个数}$。按从底层到顶层（第 $1$ 层、第 $2$ 层、第 $3$ 层）画出俯视分布图逐块清点，既不遗漏又好检查。"
        },
        {
          "name": "双指标核验法（总块数与总表面积）",
          "content": "清点完 $a, b, c, d$ 后，可以用两个硬指标校验是否数错：\n1. $a + b + c + d$ 必须等于立体图形的小正方体总个数；\n2. $2a + 3b + 4c + 5d$ 必须等于整个立体图形的总表面积（可用前、后、左、右、上、下六个方向投影面积之和迅速算出）。"
        }
      ],
      "keys": [
        {
          "q": "将其表面涂成红色",
          "m": "注意题干说的是把整个立体图形的表面涂色（并未说放在桌面上底面不涂），因此底层的下底面同样涂成红色；从题干只列 $2, 3, 4, 5$ 面涂色（无 $1$ 面涂色）也可印证这一点。",
          "at": [
            [
              2,
              "底面同样涂色"
            ]
          ]
        },
        {
          "q": "$2$ 面涂色的小正方体有 $a$ 个，$3$ 面涂色的有 $b$ 个，$4$ 面涂色的有 $c$ 个，$5$ 面涂色的有 $d$ 个",
          "m": "按“底层、第二层、第三层”逐块数出每块的涂色面数，分类统计 $a, b, c, d$。",
          "at": [
            [
              3,
              "$a = 5$，$b = 6$，$c = 4$，$d = 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $a - b + c - d =$",
          "m": "将求得的 $a, b, c, d$ 代入加减式算出结果。"
        }
      ],
      "idea": "先看清立体图形的结构：底层是完整的 $4$ 列 $\\times 3$ 排共 $12$ 块，第二层有 $4$ 块，第三层有 $1$ 块，总计 $17$ 块。再分三层画出平面网格，利用“涂色面数 $= 6 -$ 相邻块数”（含底面涂色）逐块标出每个小正方体的涂色面数，统计得 $a = 5, b = 6, c = 4, d = 2$，代入算得 $a - b + c - d = 1$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 412 184\" width=\"412\" height=\"184\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><text x=\"72\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第一层（底，12块）</text><rect x=\"16\" y=\"38\" width=\"28\" height=\"28\" fill=\"#ffedd5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"30.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#c2410c\">4</text><rect x=\"44\" y=\"38\" width=\"28\" height=\"28\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"58.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">3</text><rect x=\"72\" y=\"38\" width=\"28\" height=\"28\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"86.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><rect x=\"100\" y=\"38\" width=\"28\" height=\"28\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"114.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">3</text><rect x=\"16\" y=\"66\" width=\"28\" height=\"28\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"30.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">3</text><rect x=\"44\" y=\"66\" width=\"28\" height=\"28\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"58.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><rect x=\"72\" y=\"66\" width=\"28\" height=\"28\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"86.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><rect x=\"100\" y=\"66\" width=\"28\" height=\"28\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"114.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><rect x=\"16\" y=\"94\" width=\"28\" height=\"28\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"30.0\" y=\"113.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">3</text><rect x=\"44\" y=\"94\" width=\"28\" height=\"28\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"58.0\" y=\"113.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">3</text><rect x=\"72\" y=\"94\" width=\"28\" height=\"28\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"86.0\" y=\"113.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">3</text><rect x=\"100\" y=\"94\" width=\"28\" height=\"28\" fill=\"#ffedd5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"114.0\" y=\"113.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#c2410c\">4</text><text x=\"206\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第二层（中，4块）</text><rect x=\"150\" y=\"38\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"178\" y=\"38\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"206\" y=\"38\" width=\"28\" height=\"28\" fill=\"#ffedd5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"220.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#c2410c\">4</text><rect x=\"234\" y=\"38\" width=\"28\" height=\"28\" fill=\"#dbeafe\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"248.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><rect x=\"150\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"178\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"206\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"234\" y=\"66\" width=\"28\" height=\"28\" fill=\"#ffedd5\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"248.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#c2410c\">4</text><rect x=\"150\" y=\"94\" width=\"28\" height=\"28\" fill=\"#ffe4e6\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"164.0\" y=\"113.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#be123c\">5</text><rect x=\"178\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"206\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"234\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"340\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第三层（顶，1块）</text><rect x=\"284\" y=\"38\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"312\" y=\"38\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"340\" y=\"38\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"368\" y=\"38\" width=\"28\" height=\"28\" fill=\"#ffe4e6\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"382.0\" y=\"57.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#be123c\">5</text><rect x=\"284\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"312\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"340\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"368\" y=\"66\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"284\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"312\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"340\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><rect x=\"368\" y=\"94\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"206\" y=\"146\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#475569\">（上行=后排，下行=前排；数字表示该小正方体涂红的面数）</text><text x=\"206\" y=\"168\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">汇总：2面 a=5，3面 b=6，4面 c=4，5面 d=2 → a−b+c−d = 1</text></svg>",
          "caption": "将立体图形拆成三层俯视图，每格内数字即为该小正方体露在外面（涂红）的面数，合计 $17$ 块全部落在 $2 \\sim 5$ 面涂色中。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "蓝色：$2$ 面涂色（$a = 5$ 个）"
            },
            {
              "color": "#059669",
              "style": "solid",
              "label": "绿色：$3$ 面涂色（$b = 6$ 个）"
            },
            {
              "color": "#ea580c",
              "style": "solid",
              "label": "橙色：$4$ 面涂色（$c = 4$ 个）"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "红色：$5$ 面涂色（$d = 2$ 个）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "分层还原立体图形的准确结构",
          "work": [
            "观察立体图：底座从左到右宽 $4$ 格（第 $1 \\sim 4$ 列），从前到后深 $3$ 格（前排、中排、后排），底座完整铺满，共 $4 \\times 3 = 12$ 块。",
            "第二层共有 $4$ 块：左前角 $1$ 块，后排第 $3$ 列 $1$ 块，右列中排 $1$ 块，以及被挡在最高块下面的右后角 $1$ 块（高块不能悬空，下方必有支撑）。",
            "第三层（顶层）共有 $1$ 块：位于右后角（第 $4$ 列后排）。",
            "因此立体图形一共由 $12 + 4 + 1 = 17$ 个小正方体拼成。"
          ],
          "why": "先把看不见的内部支撑块（右后角第二层）清点出来，后续数相邻贴合面时才不会出错。"
        },
        {
          "title": "逐层清点每个小正方体的涂色面数",
          "work": [
            "因为整个立体图形的表面涂红（底面同样涂色），按“涂色面数 $= 6 -$ 贴合面数”逐层计算：",
            "① 第三层（$1$ 块）：右后角仅底面贴合第二层，露 $6 - 1 = 5$ 面（$5$ 面：$1$ 个）。",
            "② 第二层（$4$ 块）：",
            "- 左前角：仅底面贴合底层，露 $5$ 面；",
            "- 后排第 $3$ 列：底面、右面贴合，露 $4$ 面；",
            "- 中排第 $4$ 列：底面、后面贴合，露 $4$ 面；",
            "- 右后角：上、下、左、前共 $4$ 面贴合，露 $2$ 面。",
            "③ 第一层（$12$ 块）：若上方什么都没压，单层 $4 \\times 3$ 底座的 $4$ 个角块各露 $4$ 面、$6$ 个边块各露 $3$ 面、$2$ 个中心块各露 $2$ 面。现在上方有 $4$ 块压在“左前角、右后角、后排第 $3$ 列边块、中排第 $4$ 列边块”上，这 $4$ 块各自少露 $1$ 个顶面：",
            "- 没被压的 $2$ 个角块（左后、右前）：仍露 $4$ 面（共 $2$ 个）；",
            "- 被压的 $2$ 个角块（左前、右后）：由 $4$ 面减为 $3$ 面（共 $2$ 个）；",
            "- 没被压的 $4$ 个边块：仍露 $3$ 面（共 $4$ 个）；",
            "- 被压的 $2$ 个边块（后排第 $3$ 列、中排第 $4$ 列）：由 $3$ 面减为 $2$ 面（共 $2$ 个）；",
            "- 中间 $2$ 个中心块均未被压：仍露 $2$ 面（共 $2$ 个）。"
          ],
          "why": "第一层先按完整的单层平板算，再给被第二层压住的 $4$ 个位置各减 $1$ 面，比逐一数六个方向快得多且条理极清。"
        },
        {
          "title": "汇总 $a, b, c, d$ 并计算代数式的值",
          "work": [
            "将三层清点结果按涂色面数合并：",
            "- $2$ 面涂色：$a = 0 + 1 + (2 + 2) = 5$（个）；",
            "- $3$ 面涂色：$b = 0 + 0 + (2 + 4) = 6$（个）；",
            "- $4$ 面涂色：$c = 0 + 2 + 2 = 4$（个）；",
            "- $5$ 面涂色：$d = 1 + 1 + 0 = 2$（个）。",
            "即 $a = 5$，$b = 6$，$c = 4$，$d = 2$，代入目标算式：",
            "$a - b + c - d = 5 - 6 + 4 - 2 = 1$。"
          ],
          "why": "汇总后立即顺手检验总数 $5 + 6 + 4 + 2 = 17$，所有 $17$ 块不多不少全都在内。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$a - b + c - d = 5 - 6 + 4 - 2 = 1$"
      ],
      "check": "用总表面积双重验证：前后投影各为 $2 + 1 + 2 + 3 = 8$（共 $16$），左右投影各为 $2 + 2 + 3 = 7$（共 $14$），上下投影各为 $12$（共 $24$），且各列各排均无凹陷遮挡，故总涂色面数 $= 16 + 14 + 24 = 54$。核对 $2a + 3b + 4c + 5d = 2 \\times 5 + 3 \\times 6 + 4 \\times 4 + 5 \\times 2 = 10 + 18 + 16 + 10 = 54$，严丝合缝！",
      "pitfalls": [
        "漏数藏在顶层方块正下方的第二层右后角方块（只数出看得见的 $16$ 块），导致第二层相邻面也全算错。",
        "误以为底面不涂色——如果底面不涂色，底座中心和被压边块会出现 $4$ 个“只涂 $1$ 面”的方块，而题干根本没有设 $1$ 面涂色的字母，这也反证了“将其表面涂成红色”是指全部外表面含底面均涂色。"
      ],
      "summary": "立体拼搭涂色题牢记“分层画俯视图、算 $6 -$ 贴合面、双验总块数和总表面积”，任凭立体再复杂也能百分百算对。"
    },
    "9": {
      "answer": "24",
      "knowledge": [
        {
          "name": "剪绳子（植树问题两端不种）",
          "content": "把一根完整的绳子平均分成 $n$ 段，需要在绳子中间做 $n - 1$ 个等分标记（不包括左右两个端点）；反过来，如果在一根绳子中间一共剪了 $k$ 刀（且每刀位置互不重合），绳子会被分成 $k + 1$ 段。"
        },
        {
          "name": "容斥原理与最大公因数找重合点",
          "content": "把同一根绳子分别 $a$ 等分和 $b$ 等分，两种等分标记中重合的个数等于 $\\gcd(a, b) - 1$（相当于把绳子 $\\gcd(a, b)$ 等分的内部标记）。因此不同标记总数 $= (a - 1) + (b - 1) - (\\gcd(a, b) - 1)$，剪开后的总段数 $= a + b - \\gcd(a, b)$。"
        }
      ],
      "keys": [
        {
          "q": "平均分成 $12$ 段",
          "m": "小张在绳子中间做了 $12 - 1 = 11$ 个标记（位于全长的 $\\dfrac{1}{12}, \\dfrac{2}{12}, \\cdots, \\dfrac{11}{12}$ 处）。",
          "at": [
            [
              1,
              "小张做了 $12 - 1 = 11$ 个标记"
            ]
          ]
        },
        {
          "q": "平均分成 $16$ 段",
          "m": "小李在绳子中间做了 $16 - 1 = 15$ 个标记（位于全长的 $\\dfrac{1}{16}, \\dfrac{2}{16}, \\cdots, \\dfrac{15}{16}$ 处）。",
          "at": [
            [
              1,
              "小李做了 $16 - 1 = 15$ 个标记"
            ]
          ]
        },
        {
          "goal": true,
          "q": "一共会得到 ______ 段绳子",
          "m": "扣除重合标记算出实际剪断的刀数，再加 $1$ 得到最终段数。"
        }
      ],
      "idea": "把绳子长度设为 $12$ 和 $16$ 的最小公倍数 $48$（方便用整数看刻度）：小张每隔 $4$ 格标一次（$11$ 个标记），小李每隔 $3$ 格标一次（$15$ 个标记），两人重合的标记刚好每隔 $\\operatorname{lcm}(4, 3) = 12$ 格出现一次（即刻度 $12, 24, 36$，共 $3$ 处）。去掉重合后共有 $11 + 15 - 3 = 23$ 处标记，剪 $23$ 刀就得到 $24$ 段绳子。",
      "steps": [
        {
          "title": "设总长算各自标记数，化分数为整数刻度",
          "work": [
            "因为 $\\operatorname{lcm}(12, 16) = 48$，不妨把这根绳子的总长设为 $48$ 厘米。",
            "小张平均分成 $12$ 段，每段长 $48 \\div 12 = 4$ 厘米，小张做了 $12 - 1 = 11$ 个标记（在 $4, 8, 12, \\cdots, 44$ 厘米处）。",
            "小李平均分成 $16$ 段，每段长 $48 \\div 16 = 3$ 厘米，小李做了 $16 - 1 = 15$ 个标记（在 $3, 6, 9, \\cdots, 45$ 厘米处）。"
          ],
          "why": "设绳长为最小公倍数 $48$ 厘米后，所有等分点全部变成整数刻度，重合点就是公倍数刻度，零基础也能一眼看懂。"
        },
        {
          "title": "找出重合的标记个数",
          "work": [
            "既在 $4$ 的倍数刻度、又在 $3$ 的倍数刻度上的点，就是 $\\operatorname{lcm}(4, 3) = 12$ 的倍数刻度。",
            "在 $0$ 与 $48$ 之间（不含两端点），$12$ 的倍数有 $12, 24, 36$，共 $48 \\div 12 - 1 = 3$ 个重合标记。",
            "（等价地，$\\gcd(12, 16) = 4$，对应把绳子 $4$ 等分时的 $4 - 1 = 3$ 个内部分点。）"
          ],
          "why": "重合的标记只需剪 $1$ 刀，不能算两次，因此必须先精准扣除这 $3$ 个重合点。"
        },
        {
          "title": "用容斥原理算剪断次数并求最终段数",
          "work": [
            "绳子上互不重合的标记总数（即一共剪的刀数）为：$11 + 15 - 3 = 23$（处）。",
            "每剪 $1$ 刀绳子增加 $1$ 段，因此剪断后一共会得到 $23 + 1 = 24$ 段绳子。"
          ],
          "why": "最后千万别忘记“段数 $=$ 剪的刀数 $+ 1$”，也可以直接核对公式 $12 + 16 - \\gcd(12, 16) = 28 - 4 = 24$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "一共会得到 $23 + 1 = 24$ 段绳子"
      ],
      "check": "把刻度 $0 \\sim 48$ 间全部不重复的标记从小到大排出：$3, 4, 6, 8, 9, 12, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 33, 36, 39, 40, 42, 44, 45$，数一数正好 $23$ 个点，把绳子切成了 $24$ 段。",
      "pitfalls": [
        "算出 $23$ 个标记后直接填 $23$，忘了“剪 $k$ 刀得 $k + 1$ 段”。",
        "算重合标记时把两端点 $0$ 和 $48$ 也算进去（误算成 $4$ 个或 $5$ 个重合点），导致段数少算。"
      ],
      "summary": "同一根绳子分别 $a$ 等分和 $b$ 等分再沿标记剪开，设总长为 $\\operatorname{lcm}(a, b)$ 最直观，最终总段数恒为 $a + b - \\gcd(a, b)$。"
    },
    "10": {
      "answer": "16",
      "knowledge": [
        {
          "name": "同心正方形的四重旋转对称性",
          "content": "正方形绕自身中心每旋转 $90^{\\circ}$ 就会与自身完全重合。当两个正方形拥有共同中心 $O$ 时，无论内部小正方形倾斜了多少度，把连接对应顶点的辅助线补全后，两个正方形之间的环形区域都会被完美平分成 $4$ 块形状、大小完全相同的图形。"
        },
        {
          "name": "割补等分求不规则阴影面积",
          "content": "当阴影部分是个不规则凹四边形且内部正方形的旋转角度未知时，说明阴影面积一定与旋转角度无关！此时切忌去硬求底和高，而应通过对称旋转把阴影补全为规则图形（大正方形减去小正方形的环形区域），再除以对称份数 $4$。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $10$ 厘米",
          "m": "外侧大正方形面积为 $10 \\times 10 = 100$ 平方厘米。",
          "at": [
            [
              2,
              "大正方形 $ABCD$ 的面积为 $10^{2} = 100$"
            ]
          ]
        },
        {
          "q": "有着共同中心的正方形，边长为 $6$ 厘米",
          "m": "内侧小正方形面积为 $6 \\times 6 = 36$ 平方厘米，且两正方形绕公共中心 $O$ 具有 $90^{\\circ}$ 旋转对称性。",
          "at": [
            [
              1,
              "绕公共中心 $O$ 逆时针旋转 $90^{\\circ}$"
            ],
            [
              2,
              "小正方形 $EFGH$ 的面积为 $6^{2} = 36$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "阴影部分面积是",
          "m": "由四块全等图形拼成环形区域，将面积差除以 $4$ 即可求得。"
        }
      ],
      "idea": "题干根本没有告诉我们里面小正方形歪了多少度，这正暗示了阴影面积与倾斜角度无关！只要补画线段 $CG$ 和 $DH$，把阴影四边形 $BAEF$ 绕两正方形的公共中心 $O$ 连续逆时针旋转 $90^{\\circ}$ 三次，恰好不重不漏地拼满大、小正方形之间的全部空隙。因此阴影面积恰好是大、小正方形面积差的 $\\dfrac{1}{4}$，即 $(10^{2} - 6^{2}) \\div 4 = 16$ 平方厘米。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 340 248\" width=\"340\" height=\"248\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><polygon points=\"88.0,38.0 252.0,38.0 153.2,52.5 102.5,136.8\" fill=\"#fecdd3\" stroke=\"none\"/><polygon points=\"88.0,202.0 88.0,38.0 102.5,136.8 186.8,187.5\" fill=\"#bfdbfe\" stroke=\"none\"/><polygon points=\"252.0,202.0 88.0,202.0 186.8,187.5 237.5,103.2\" fill=\"#bbf7d0\" stroke=\"none\"/><polygon points=\"252.0,38.0 252.0,202.0 237.5,103.2 153.2,52.5\" fill=\"#fde68a\" stroke=\"none\"/><rect x=\"88.0\" y=\"38.0\" width=\"164\" height=\"164\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><polygon points=\"153.2,52.5 102.5,136.8 186.8,187.5 237.5,103.2\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"252.0\" y1=\"38.0\" x2=\"153.2\" y2=\"52.5\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"88.0\" y1=\"38.0\" x2=\"102.5\" y2=\"136.8\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"88.0\" y1=\"202.0\" x2=\"186.8\" y2=\"187.5\" stroke=\"#e11d48\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><line x1=\"252.0\" y1=\"202.0\" x2=\"237.5\" y2=\"103.2\" stroke=\"#e11d48\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><circle cx=\"170\" cy=\"120\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"176\" y=\"125\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">O</text><text x=\"136\" y=\"62\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#be123c\">①</text><text x=\"104\" y=\"160\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">②</text><text x=\"204\" y=\"184\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">③</text><text x=\"236\" y=\"88\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#b45309\">④</text><text x=\"72.0\" y=\"34.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"258.0\" y=\"34.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"72.0\" y=\"217.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">C</text><text x=\"258.0\" y=\"217.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">D</text><text x=\"157.2\" y=\"67.5\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">E</text><text x=\"87.5\" y=\"144.8\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">F</text><text x=\"182.8\" y=\"204.5\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">G</text><text x=\"243.5\" y=\"107.2\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#111827\">H</text><text x=\"170\" y=\"234\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">绕 O 旋转 90° 四块全等：阴影 = (10² − 6²) ÷ 4 = 16</text></svg>",
          "caption": "补画红色虚线 $CG, DH$ 后，大、小正方形之间的夹层被分成①②③④四块完全相同的图形，阴影①占其中的 $\\dfrac{1}{4}$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CG$ 与 $DH$（与 $AE, BF$ 旋转对称）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "两个正方形的共同中心 $O$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "补画辅助线，利用 $90^{\\circ}$ 旋转对称四等分环形区域",
          "work": [
            "设两个正方形的共同中心为点 $O$，连接 $CG$ 和 $DH$（如上图红色虚线所示）。",
            "观察顶点顺序：大正方形按逆时针依次是 $A \\to B \\to C \\to D \\to A$，小正方形按逆时针依次是 $E \\to F \\to G \\to H \\to E$。",
            "将整个图形绕公共中心 $O$ 逆时针旋转 $90^{\\circ}$ 时，点 $A$ 转到 $B$、$B$ 转到 $C$、$E$ 转到 $F$、$F$ 转到 $G$，因此线段 $AE$ 转到 $BF$，阴影四边形 $BAEF$（区域①）恰好与四边形 $CBFG$（区域②）完全重合。",
            "继续每次逆时针旋转 $90^{\\circ}$，区域②转到区域③（$DCGH$），区域③转到区域④（$ADHE$），区域④再转回区域①。",
            "可见区域①②③④形状与大小完全相同，它们互不重叠地拼满了大正方形减去小正方形所剩的全部区域。"
          ],
          "why": "严格验证了旋转后点与边的对应关系，说明无论小正方形转什么角度，四块的面积都绝对相等，没有任何误差。"
        },
        {
          "title": "计算大小正方形面积差并除以 $4$",
          "work": [
            "大正方形 $ABCD$ 的面积为 $10^{2} = 100$（平方厘米）。",
            "小正方形 $EFGH$ 的面积为 $6^{2} = 36$（平方厘米）。",
            "两正方形之间的总面积（四块面积之和）为 $100 - 36 = 64$（平方厘米）。",
            "因此阴影部分面积为 $64 \\div 4 = 16$（平方厘米）。"
          ],
          "why": "把未知角度的难题瞬间化归为 $(10^{2} - 6^{2}) \\div 4$ 的一步口算，体现了对称割补的巨大威力。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "阴影部分面积为 $64 \\div 4 = 16$（平方厘米）"
      ],
      "check": "特殊位置法快捷验算：既然面积与小正方形旋转角度无关，不妨把小正方形摆正（各边与大正方形平行），此时 $BAEF$ 是一个上底 $6$、下底 $10$、高为 $\\dfrac{10 - 6}{2} = 2$ 的等腰梯形（连对角线方向 $AE, BF$ 恰好把边框分成 $4$ 个全等梯形），面积 $= \\dfrac{(6 + 10) \\times 2}{2} = 16$ 平方厘米，完全一致！",
      "pitfalls": [
        "误把阴影 $BAEF$ 当成一个普通三角形，漏看 $E$ 到 $F$ 是一条边导致算错形状。",
        "看到小正方形是歪的就觉得少条件，其实“不给角度”恰恰是能用对称性或特殊位置法解题的黄金信号。"
      ],
      "summary": "同心正多边形阴影面积题，遇到“未给旋转角”先想对称旋转平分环形区域（或用摆正的特殊位置法验证），一举化难为易。"
    },
    "11": {
      "answer": "6",
      "knowledge": [
        {
          "name": "正六边形的等边三角形与 $30^{\\circ}\\text{-}60^{\\circ}\\text{-}90^{\\circ}$ 直角三角形剖分",
          "content": "连接正六边形中心 $O$ 与 $6$ 个顶点 $V_1 \\sim V_6$，可把正六边形分成 $6$ 个边长等于正六边形边长（$100$ 米）的等边三角形；再连接 $O$ 与 $6$ 条边的中点 $M_1 \\sim M_6$，每个等边三角形又被平分成 $2$ 个斜边长 $100$ 米的 $30^{\\circ}\\text{-}60^{\\circ}\\text{-}90^{\\circ}$ 直角三角形，全图共 $12$ 个这样的直角三角形。"
        },
        {
          "name": "直角三角形斜边中点性质（圆覆盖构造关键）",
          "content": "直角三角形斜边上的中点到三个顶点的距离完全相等，都等于斜边长的一半！因此以斜边中点为圆心、斜边一半（$50$ 米）为半径画圆，恰好把整个直角三角形完整覆盖——并且共享同一条斜边 $OV_i$ 的两个直角三角形会被同一个圆一网打尽！"
        },
        {
          "name": "极值问题两步走：构造方案 + 证明不能更少",
          "content": "求“最少需要几个”必须完成两件事：一是给出 $6$ 个监控切实可行的摆放方案并证明无死角；二是证明 $5$ 个监控绝对无法覆盖（本题通过计算单个圆最多覆盖正六边形多少周长，证明 $5$ 个圆连广场外边界都包不住）。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $100$ 米的正六边形广场",
          "m": "广场周长为 $6 \\times 100 = 600$ 米，中心 $O$ 到每个顶点的距离恰好也是 $100$ 米。",
          "at": [
            [
              1,
              "广场周长为 $6 \\times 100 = 600$ 米"
            ],
            [
              2,
              "中心 $O$ 到每个顶点 $V_i$ 的距离恰好都是 $100$ 米"
            ]
          ]
        },
        {
          "q": "半径为 $50$ 米的圆形区域",
          "m": "圆的直径为 $100$ 米，恰好等于斜边 $OV_i$ 的长度，这正是把监控放在 $OV_i$ 中点的关键线索。",
          "at": [
            [
              1,
              "直径为 $100$ 米"
            ],
            [
              3,
              "半径为 $50$ 米的圆"
            ]
          ]
        },
        {
          "goal": true,
          "q": "最少放置 ______ 个监控能将整个广场全部覆盖",
          "m": "既要证明 $5$ 个监控覆盖不了全广场，又要构造出 $6$ 个监控无死角全覆盖的摆放方案。"
        }
      ],
      "idea": "很多人直觉会猜“中间放 $1$ 个、周围放 $6$ 个共 $7$ 个”，其实只需 $6$ 个就够了！把正六边形分成 $12$ 个以 $OV_i$（长 $100$ 米）为斜边的直角三角形，把 $6$ 个监控分别放在 $OV_1, \\cdots, OV_6$ 的中点 $N_1, \\cdots, N_6$ 上（全部位于广场内部），由“直角三角形斜边中点到三顶点等距为 $50$ 米”，每个圆恰好盖住相邻的两个直角三角形，$6$ 个圆合起来无缝覆盖整个广场！同时可严格证明每个圆最多覆盖不到 $120$ 米边界，因此 $5$ 个圆连 $600$ 米的周长都盖不住，最少只能是 $6$ 个。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 432 270\" width=\"432\" height=\"270\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><circle cx=\"262.0\" cy=\"134.0\" r=\"46.0\" fill=\"#93c5fd\" fill-opacity=\"0.28\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><circle cx=\"239.0\" cy=\"173.8\" r=\"46.0\" fill=\"#86efac\" fill-opacity=\"0.28\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><circle cx=\"193.0\" cy=\"173.8\" r=\"46.0\" fill=\"#fcd34d\" fill-opacity=\"0.28\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><circle cx=\"170.0\" cy=\"134.0\" r=\"46.0\" fill=\"#fda4af\" fill-opacity=\"0.28\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><circle cx=\"193.0\" cy=\"94.2\" r=\"46.0\" fill=\"#c4b5fd\" fill-opacity=\"0.28\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><circle cx=\"239.0\" cy=\"94.2\" r=\"46.0\" fill=\"#67e8f9\" fill-opacity=\"0.28\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><polygon points=\"216.0,134.0 285.0,94.2 308.0,134.0 285.0,173.8\" fill=\"#fecdd3\" fill-opacity=\"0.45\" stroke=\"#e11d48\" stroke-width=\"2\"/><circle cx=\"262.0\" cy=\"134.0\" r=\"46.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.2\"/><polygon points=\"308.0,134.0 262.0,213.7 170.0,213.7 124.0,134.0 170.0,54.3 262.0,54.3\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><line x1=\"216\" y1=\"134\" x2=\"308.0\" y2=\"134.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216\" y1=\"134\" x2=\"285.0\" y2=\"173.8\" stroke=\"#94a3b8\" stroke-width=\"1\"/><line x1=\"216\" y1=\"134\" x2=\"262.0\" y2=\"213.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216\" y1=\"134\" x2=\"216.0\" y2=\"213.7\" stroke=\"#94a3b8\" stroke-width=\"1\"/><line x1=\"216\" y1=\"134\" x2=\"170.0\" y2=\"213.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216\" y1=\"134\" x2=\"147.0\" y2=\"173.8\" stroke=\"#94a3b8\" stroke-width=\"1\"/><line x1=\"216\" y1=\"134\" x2=\"124.0\" y2=\"134.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216\" y1=\"134\" x2=\"147.0\" y2=\"94.2\" stroke=\"#94a3b8\" stroke-width=\"1\"/><line x1=\"216\" y1=\"134\" x2=\"170.0\" y2=\"54.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216\" y1=\"134\" x2=\"216.0\" y2=\"54.3\" stroke=\"#94a3b8\" stroke-width=\"1\"/><line x1=\"216\" y1=\"134\" x2=\"262.0\" y2=\"54.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216\" y1=\"134\" x2=\"285.0\" y2=\"94.2\" stroke=\"#94a3b8\" stroke-width=\"1\"/><circle cx=\"262.0\" cy=\"134.0\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"239.0\" cy=\"173.8\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"193.0\" cy=\"173.8\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"170.0\" cy=\"134.0\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"193.0\" cy=\"94.2\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"239.0\" cy=\"94.2\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"216\" cy=\"134\" r=\"3.2\" fill=\"#111827\"/><text x=\"202\" y=\"139\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#111827\">O</text><text x=\"314.0\" y=\"139.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\" fill=\"#111827\">V₁</text><text x=\"256.0\" y=\"127.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">N₁</text><text x=\"289.0\" y=\"88.2\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#be123c\">M₆</text><text x=\"289.0\" y=\"188.8\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"13\" fill=\"#be123c\">M₁</text><text x=\"216\" y=\"256\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">6 个圆心放于 OVᵢ 中点 Nᵢ，每圆恰好包住 2 个 30°–60°–90° 直角三角形</text></svg>",
          "caption": "把 $6$ 个监控放在 $OV_1 \\sim OV_6$ 的中点 $N_1 \\sim N_6$（都在广场内部），以 $N_1$ 为圆心、半径 $50$ 米的红圆正好包住四边形 $OM_6V_1M_1$（由两个 $30^{\\circ}\\text{-}60^{\\circ}\\text{-}90^{\\circ}$ 直角三角形拼成），$6$ 个圆完全覆盖整个正六边形。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "示范监控 $N_1$（半径 $50$ 米）及其负责区域 $OM_6V_1M_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "其余 $5$ 个对称放置的监控覆盖范围（$N_2 \\sim N_6$）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "第一步：证明 $5$ 个监控一定不够（算周长覆盖上限）",
          "work": [
            "正六边形广场周长为 $6 \\times 100 = 600$ 米。先看单个直径为 $100$ 米的圆最多能盖住广场外边界多长。",
            "因为正六边形任意两条不相邻边上的内部点之间距离都严格大于 $100$ 米，所以单个圆最多只能盖住相邻两条边（例如在顶点 $V_1$ 相交的两边）上的两段，设它在两条边上距离 $V_1$ 最远的点 $P, Q$ 距 $V_1$ 分别为 $x$ 米和 $y$ 米，则该圆盖住的边界总长不超过 $x + y$。",
            "由于 $P, Q$ 都在圆内，线段长 $PQ \\le 100$。在 $\\triangle PV_1Q$ 中，$\\angle PV_1Q = 120^{\\circ}$，延长 $QV_1$ 并作高 $PH$，则 $\\angle PV_1H = 60^{\\circ}$，得 $V_1H = \\dfrac{1}{2}x$、$PH^{2} = \\dfrac{3}{4}x^{2}$。",
            "由勾股定理：$PQ^{2} = \\dfrac{3}{4}x^{2} + \\left(y + \\dfrac{1}{2}x\\right)^{2} = x^{2} + xy + y^{2} \\le 100^{2} = 10000$。",
            "利用配方恒等式 $4(x^{2} + xy + y^{2}) = 3(x + y)^{2} + (x - y)^{2} \\ge 3(x + y)^{2}$，得 $3(x + y)^{2} \\le 40000$，即 $(x + y)^{2} \\le \\dfrac{40000}{3} < 14400 = 120^{2}$，所以 $x + y < 120$ 米！",
            "既然每个监控能覆盖的广场边界严格小于 $120$ 米，那么 $5$ 个监控最多覆盖严格小于 $5 \\times 120 = 600$ 米的边界，绝不可能覆盖整个广场。"
          ],
          "why": "单靠比较总面积（$5 \\times 2500\\pi \\approx 39270 > 15000\\sqrt{3} \\approx 25981$）无法否定 $5$ 个监控，但用“单圆最多覆盖不足 $120$ 米周长”一击必杀，严密证明至少需要 $6$ 个。"
        },
        {
          "title": "第二步：构造 $6$ 个监控的无死角覆盖方案",
          "work": [
            "设正六边形中心为 $O$，$6$ 个顶点依次为 $V_1, V_2, V_3, V_4, V_5, V_6$，$6$ 条边的中点依次为 $M_1, M_2, M_3, M_4, M_5, M_6$（$M_i$ 在 $V_iV_{i+1}$ 上）。",
            "由于正六边形由 $6$ 个边长为 $100$ 米的等边三角形拼成，中心 $O$ 到每个顶点 $V_i$ 的距离恰好都是 $100$ 米。",
            "分别取 $6$ 条线段 $OV_1, OV_2, \\cdots, OV_6$ 的中点 $N_1, N_2, \\cdots, N_6$，在这 $6$ 个点各放置 $1$ 个监控（每个点距中心 $50$ 米，完全位于广场内部）。"
          ],
          "why": "把圆心从边中点或中心挪到“半半径点 $N_i$”，让每个圆同时向内够到中心 $O$、向外够到顶点 $V_i$，一举省掉中心那第 $7$ 个监控！"
        },
        {
          "title": "第三步：严格证明这 $6$ 个圆完整覆盖整个广场",
          "work": [
            "以 $N_1$ 为例考察四边形 $OM_6V_1M_1$（由 $\\triangle OM_6V_1$ 与 $\\triangle OM_1V_1$ 拼成）：",
            "在等边 $\\triangle OV_1V_2$ 中，$M_1$ 是底边 $V_1V_2$ 的中点，由三线合一知 $OM_1 \\perp V_1V_2$，所以 $\\triangle OM_1V_1$ 是以 $OV_1$ 为斜边的直角三角形。",
            "因为 $N_1$ 是斜边 $OV_1$ 的中点，直角三角形斜边中线等于斜边一半，所以 $N_1O = N_1V_1 = N_1M_1 = \\dfrac{100}{2} = 50$ 米；在 $\\text{Rt}\\triangle OM_6V_1$ 中斜边同样是 $OV_1$，因此也有 $N_1M_6 = 50$ 米。",
            "四边形 $OM_6V_1M_1$ 的四个顶点全部落在以 $N_1$ 为圆心、半径为 $50$ 米的圆上，由于圆是凸图形，该圆完全覆盖整个四边形 $OM_6V_1M_1$。",
            "将 $6$ 个完全相同的四边形 $OM_{i-1}V_iM_i$（$i = 1, 2, \\cdots, 6$）拼在一起恰好就是整个正六边形广场！因此最少放置 $6$ 个监控就能全部覆盖。"
          ],
          "why": "每个监控同时包住中心 $O$、一个顶点 $V_i$ 和两侧边中点 $M_{i-1}, M_i$，四个顶点全在半径 $50$ 米的圆周上，零缝隙覆盖整个广场。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "最少放置 $6$ 个监控就能全部覆盖"
      ],
      "check": "建立直角坐标系验算 $N_1(50, 0)$ 到 $O(0, 0)$、$V_1(100, 0)$、$M_1(75, 25\\sqrt{3})$、$M_6(75, -25\\sqrt{3})$ 的距离：$N_1M_1 = \\sqrt{(75 - 50)^{2} + (25\\sqrt{3})^{2}} = \\sqrt{625 + 1875} = \\sqrt{2500} = 50$ 米，四顶点精确共圆！且 $5$ 个圆最大可覆盖周长 $= 5 \\times \\dfrac{200}{\\sqrt{3}} \\approx 577.35 < 600$ 米，答案 $6$ 严丝合缝。",
      "pitfalls": [
        "最容易掉进“$1 + 6 = 7$”的思维定势：先在中心放 $1$ 个圆盖住边长 $50$ 米的小正六边形，再在 $6$ 条边中点各放 $1$ 个圆盖住外圈，忘记可以把圆心移到 $OV_i$ 中点，让周围 $6$ 个圆直接在中心 $O$ 汇合从而省下中心那 $1$ 个监控。",
        "盲目只算面积比 $\\dfrac{15000\\sqrt{3}}{2500\\pi} \\approx 3.31$ 就误填 $4$ 或 $5$，忽略了圆形覆盖多边形必然产生重叠与边界拐角约束。"
      ],
      "summary": "正六边形（边长 $2r$）用半径 $r$ 的圆覆盖，最少只需 $6$ 个圆——圆心放在中心到各顶点的中点上，利用直角三角形外接圆把广场分成 $6$ 个风筝形恰好无死角包满。"
    },
    "12": {
      "answer": "210",
      "knowledge": [
        {
          "name": "列方程解和倍变化问题",
          "content": "题目给出两种不同的假设情境（注意两种假设相互独立，都是相对“原来的数量”而言，并非连续发生！）时，设原来的两个未知量为 $x, y$，把两个情境分别写成等式，联立消元即可轻松求解。"
        },
        {
          "name": "区分“飞走（总数减少）”与“内部转移（总数不变）”",
          "content": "“岸上的鸭子飞走一只”是指岸上减 $1$、湖里不变；“湖里的一只鸭子飞到岸上”是指湖里减 $1$、岸上加 $1$。审清每一次变化中谁增谁减，是列对等式的核心。"
        }
      ],
      "keys": [
        {
          "q": "如果岸上的鸭子飞走一只，那么湖里的鸭子就是岸上鸭子的 $10$ 倍",
          "m": "湖里数量不变仍为 $x$，岸上变为 $y - 1$，列出第一个等式 $x = 10(y - 1)$。",
          "at": [
            [
              1,
              "$x = 10(y - 1)$"
            ]
          ]
        },
        {
          "q": "如果湖里的一只鸭子飞到岸上，那么湖里的鸭子就是岸上鸭子的 $9$ 倍",
          "m": "湖里变为 $x - 1$，岸上变为 $y + 1$，列出第二个等式 $x - 1 = 9(y + 1)$。",
          "at": [
            [
              1,
              "$x - 1 = 9(y + 1)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "原来湖里和岸上共有 ______ 只鸭子",
          "m": "求出 $x$ 和 $y$ 后不要忘记相加求总数 $x + y$。"
        }
      ],
      "idea": "设原来湖里有 $x$ 只、岸上有 $y$ 只。两次假设各自独立：第一次岸上少 $1$ 只得 $x = 10(y - 1)$；第二次湖里少 $1$ 只、岸上多 $1$ 只得 $x - 1 = 9(y + 1)$。把两式都写成用 $y$ 表示 $x$ 的形式联立相等，一步解出 $y = 20$、$x = 190$，总计 $210$ 只。",
      "steps": [
        {
          "title": "设未知数并分别列出两个等式",
          "work": [
            "设原来湖里有 $x$ 只鸭子，岸上有 $y$ 只鸭子。",
            "根据第一个假设（岸上飞走 $1$ 只，湖里不变）：$x = 10(y - 1)$，展开得 $x = 10y - 10$。",
            "根据第二个假设（湖里飞 $1$ 只到岸上）：$x - 1 = 9(y + 1)$，展开整理得 $x = 9y + 10$。"
          ],
          "why": "把两个方程都整理成“$x =$ 关于 $y$ 的式子”，接下来直接让两个右端相等就能瞬间消掉 $x$。"
        },
        {
          "title": "消元求解 $y$ 与 $x$",
          "work": [
            "由 $10y - 10 = 9y + 10$，两边同时减去 $9y$ 并加上 $10$：",
            "$10y - 9y = 10 + 10 \\implies y = 20$。",
            "将 $y = 20$ 代回 $x = 10(y - 1)$，得 $x = 10 \\times (20 - 1) = 190$。"
          ],
          "why": "先求出较小的数 $y = 20$，再代回简单倍数式算出 $x = 190$，计算极简。"
        },
        {
          "title": "求原来湖里和岸上的鸭子总数",
          "work": [
            "原来湖里和岸上共有鸭子 $x + y = 190 + 20 = 210$（只）。"
          ],
          "why": "题干问的是“原来湖里和岸上共有多少只”，把求得的 $x$ 与 $y$ 相加作答。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$x + y = 190 + 20 = 210$（只）"
      ],
      "check": "带回原题检验两个假设：① 若岸上飞走 $1$ 只，岸上剩 $19$ 只、湖里 $190$ 只，$190 \\div 19 = 10$ 倍，符合；② 若湖里飞 $1$ 只到岸上，岸上变 $21$ 只、湖里剩 $189$ 只，$189 \\div 21 = 9$ 倍，符合！",
      "pitfalls": [
        "误把第二个“如果”理解成在第一个“飞走一只”之后接着发生，错列出 $x - 1 = 9y$。",
        "解出湖里 $190$ 只或岸上 $20$ 只后直接填了其中一个数，忘了求两者之和 $210$。"
      ],
      "summary": "遇到两个“如果……那么……”的并列条件应用题，注意两种假设均从原状态出发，设元写成同一变量的两种表达式即可一步解出。"
    },
    "13": {
      "answer": "16",
      "knowledge": [
        {
          "name": "组合数 $C_n^k$（无序选物公式）",
          "content": "从 $n$ 个不同的物品中一次性任选 $k$ 个（不考虑先后顺序），不同的选法共有组合数 $\\binom{n}{k} = \\dfrac{n \\times (n - 1) \\times \\cdots \\times (n - k + 1)}{k \\times (k - 1) \\times \\cdots \\times 1}$ 种。例如从 $4$ 道题中选 $2$ 道有 $\\dfrac{4 \\times 3}{2 \\times 1} = 6$ 种，选 $3$ 道有 $\\dfrac{4 \\times 3 \\times 2}{3 \\times 2 \\times 1} = 4$ 种。"
        },
        {
          "name": "分类加法原理与分步乘法原理",
          "content": "完成一件事如果有几类互不重叠的方案，总方法数把各类相加（分类加法）；如果某一类方案需要分两步同时完成（例如既要从会做的题里抽，又要从不会做的题里抽），则把每一步的方法数相乘（分步乘法）。"
        }
      ],
      "keys": [
        {
          "q": "从 $6$ 道备选题中一次性抽取了 $3$ 道题作答",
          "m": "“一次性抽取”说明不考虑抽题顺序，属于组合计数问题。",
          "at": [
            [
              1,
              "一次性抽取不计顺序"
            ]
          ]
        },
        {
          "q": "至少正确完成其中 $2$ 道题则可以进入面试",
          "m": "抽 $3$ 道题且至少做对 $2$ 道，恰好分为“抽中 $2$ 道会做 + $1$ 道不会做”和“抽中 $3$ 道全会做”两类。",
          "at": [
            [
              1,
              "分为以下两类互不重叠的情况"
            ]
          ]
        },
        {
          "q": "能正确完成 $6$ 道备选题中的 $4$ 道题，另外 $2$ 道题不能正确完成",
          "m": "题库被分成“$4$ 道会做的题”和“$2$ 道不会做的题”两组。",
          "at": [
            [
              2,
              "从 $4$ 道会做的题中选 $2$ 道"
            ]
          ]
        },
        {
          "goal": true,
          "q": "有 ______ 种抽取题目的情况能让小星进入面试",
          "m": "把两类合格抽法数相加即得总数。"
        }
      ],
      "idea": "把 $6$ 道题分成“会做的 $4$ 道”和“不会做的 $2$ 道”。要抽 $3$ 道且至少对 $2$ 道，只有两种可能：恰好抽到 $2$ 道会做配 $1$ 道不会做（$6 \\times 2 = 12$ 种），或者 $3$ 道全抽到会做的（$4$ 种），合起来共有 $12 + 4 = 16$ 种情况。",
      "steps": [
        {
          "title": "明确“至少正确完成 $2$ 道”的两种合格类别",
          "work": [
            "因为是一次性抽取不计顺序，且共抽 $3$ 道题，所以“至少正确完成 $2$ 道”分为以下两类互不重叠的情况：",
            "- 第 $1$ 类：抽到 $2$ 道会做的题和 $1$ 道不会做的题；",
            "- 第 $2$ 类：抽到 $3$ 道全都会做的题（$0$ 道不会做的题）。"
          ],
          "why": "看到“至少”先把它拆解成具体的几种确定个数，避免遗漏“全做对”这一类。"
        },
        {
          "title": "用组合数分别算出两类的抽取种数",
          "work": [
            "第 $1$ 类：先从 $4$ 道会做的题中选 $2$ 道，有 $\\dfrac{4 \\times 3}{2 \\times 1} = 6$ 种选法；再从 $2$ 道不会做的题中选 $1$ 道，有 $2$ 种选法。由分步乘法原理，共有 $6 \\times 2 = 12$ 种。",
            "第 $2$ 类：从 $4$ 道会做的题中选 $3$ 道（等价于留下 $1$ 道不选），共有 $4$ 种选法。"
          ],
          "why": "把“选 $3$ 道”看成“从 $4$ 道中挑 $1$ 道留下”，口算就能立刻得出 $4$ 种。"
        },
        {
          "title": "按分类加法原理求和",
          "work": [
            "将两类互不重叠的合格情况相加：$12 + 4 = 16$（种）。",
            "因此共有 $16$ 种抽取题目的情况能让小星进入面试。"
          ],
          "why": "两类情况一个含 $1$ 道错题、一个含 $0$ 道错题，绝无重复，直接相加即为答案。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "共有 $16$ 种抽取题目的情况"
      ],
      "check": "用反面排除法验算：从 $6$ 道题中任抽 $3$ 道的总情况数为 $\\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$ 种。无法进入面试的情况只能是“$1$ 道会做 + $2$ 道不会做”（因为不会做的总共只有 $2$ 道，不可能抽到 $3$ 道不会做），共有 $4 \\times 1 = 4$ 种。故能进入面试的有 $20 - 4 = 16$ 种，完全一致！",
      "pitfalls": [
        "误把抽题当成有顺序的排列，算成 $4 \\times 3 \\times 2$ 等错误大数。",
        "只算了“恰好对 $2$ 道”的 $12$ 种，漏掉了“$3$ 道全对”的 $4$ 种。"
      ],
      "summary": "遇到“至少 $k$ 个”的抽样组合题，既可以正向分类相加，也可以用“总情况数 $-$ 反面不合格情况数”互相验算，双保险确保零失误。"
    },
    "14": {
      "answer": "18",
      "knowledge": [
        {
          "name": "数阵图的整体求和法（重叠抵消技巧）",
          "content": "求数阵图中某一行（或某几个格子）的数字之和时，不必急着一个一个猜每个格填几！先算出所有 $9$ 个格子的总和（$1 + 2 + \\cdots + 9 = 45$），再观察哪些线段之和拼起来恰好覆盖了“全图 $+$ 目标阴影行”，两相一减就能直接算出阴影行之和。"
        },
        {
          "name": "连续自然数求和",
          "content": "数字 $1$ 到 $9$ 各用一次，它们的总和是定值：$1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = \\dfrac{(1 + 9) \\times 9}{2} = 45$。"
        }
      ],
      "keys": [
        {
          "q": "数字 $1$ 至 $9$ 填入图中的方格里，每个方格填一个数字",
          "m": "全部 $9$ 个方格里的数字总和一定是 $1 + 2 + \\cdots + 9 = 45$。",
          "at": [
            [
              1,
              "九个数字的总和为 $45$"
            ]
          ]
        },
        {
          "q": "任意两个相邻方格里的数字之和等于连接两个方格的线上所显示的数字",
          "m": "上排竖线 $11, 11, 11$ 的和等于“上行 + 阴影行”；下排竖线 $8, 12, 10$ 的和等于“阴影行 + 下行”。",
          "at": [
            [
              2,
              "上行之和 $+$ 阴影行之和 $= 11 + 11 + 11 = 33$"
            ],
            [
              2,
              "阴影行之和 $+$ 下行之和 $= 8 + 12 + 10 = 30$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "阴影行里填写的数字之和是",
          "m": "将上下两组竖线之和相加再减去全图总和 $45$，即可直接求出阴影行之和。"
        }
      ],
      "idea": "完全不用猜每个格子填几！盯住图中的 $6$ 条竖线：上面 $3$ 条竖线上的数相加，恰好等于“上行 $+$ 阴影行 $= 11 + 11 + 11 = 33$”；下面 $3$ 条竖线上的数相加，恰好等于“阴影行 $+$ 下行 $= 8 + 12 + 10 = 30$”。把这两个和加在一起，全图三行都被加了一次、唯独阴影行被多加了一次，因此减去全图总和 $45$ 就直接得到阴影行之和 $33 + 30 - 45 = 18$！",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 392 246\" width=\"392\" height=\"246\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><line x1=\"79.0\" y1=\"42.0\" x2=\"153.0\" y2=\"42.0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"116.0\" y=\"35.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"14\" fill=\"#64748b\">13</text><line x1=\"183.0\" y1=\"42.0\" x2=\"257.0\" y2=\"42.0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"220.0\" y=\"35.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"14\" fill=\"#64748b\">9</text><line x1=\"79.0\" y1=\"118.0\" x2=\"153.0\" y2=\"118.0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"116.0\" y=\"111.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"14\" fill=\"#64748b\">9</text><line x1=\"183.0\" y1=\"118.0\" x2=\"257.0\" y2=\"118.0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"220.0\" y=\"111.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"14\" fill=\"#64748b\">13</text><line x1=\"79.0\" y1=\"194.0\" x2=\"153.0\" y2=\"194.0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"116.0\" y=\"187.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"14\" fill=\"#64748b\">11</text><line x1=\"183.0\" y1=\"194.0\" x2=\"257.0\" y2=\"194.0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"220.0\" y=\"187.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"14\" fill=\"#64748b\">9</text><line x1=\"64.0\" y1=\"57.0\" x2=\"64.0\" y2=\"103.0\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><text x=\"52.0\" y=\"85.0\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"15\" font-weight=\"bold\" fill=\"#2563eb\">11</text><line x1=\"168.0\" y1=\"57.0\" x2=\"168.0\" y2=\"103.0\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><text x=\"156.0\" y=\"85.0\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"15\" font-weight=\"bold\" fill=\"#2563eb\">11</text><line x1=\"272.0\" y1=\"57.0\" x2=\"272.0\" y2=\"103.0\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><text x=\"260.0\" y=\"85.0\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"15\" font-weight=\"bold\" fill=\"#2563eb\">11</text><line x1=\"64.0\" y1=\"133.0\" x2=\"64.0\" y2=\"179.0\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><text x=\"52.0\" y=\"161.0\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"15\" font-weight=\"bold\" fill=\"#e11d48\">8</text><line x1=\"168.0\" y1=\"133.0\" x2=\"168.0\" y2=\"179.0\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><text x=\"156.0\" y=\"161.0\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"15\" font-weight=\"bold\" fill=\"#e11d48\">12</text><line x1=\"272.0\" y1=\"133.0\" x2=\"272.0\" y2=\"179.0\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><text x=\"260.0\" y=\"161.0\" text-anchor=\"end\" font-family=\"Times New Roman,serif\" font-size=\"15\" font-weight=\"bold\" fill=\"#e11d48\">10</text><rect x=\"49.0\" y=\"27.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"64.0\" y=\"48.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#111827\">6</text><rect x=\"153.0\" y=\"27.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168.0\" y=\"48.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#111827\">7</text><rect x=\"257.0\" y=\"27.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"272.0\" y=\"48.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#111827\">2</text><rect x=\"49.0\" y=\"103.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"64.0\" y=\"124.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#b45309\">5</text><rect x=\"153.0\" y=\"103.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"168.0\" y=\"124.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#b45309\">4</text><rect x=\"257.0\" y=\"103.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"272.0\" y=\"124.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#b45309\">9</text><rect x=\"49.0\" y=\"179.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"64.0\" y=\"200.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#111827\">3</text><rect x=\"153.0\" y=\"179.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"168.0\" y=\"200.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#111827\">8</text><rect x=\"257.0\" y=\"179.0\" width=\"30\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"272.0\" y=\"200.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"bold\" fill=\"#111827\">1</text><text x=\"316\" y=\"84\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">上+中=33</text><text x=\"316\" y=\"160\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">中+下=30</text><text x=\"196\" y=\"232\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#b45309\">阴影行之和 = 33 + 30 − 45 = 18（5 + 4 + 9 = 18）</text></svg>",
          "caption": "蓝色竖线和给出“上行 $+$ 中行 $= 33$”，红色竖线和给出“中行 $+$ 下行 $= 30$”；方格内同时给出唯一的完整填法 $[6, 7, 2 / 5, 4, 9 / 3, 8, 1]$ 供验算。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "上排 $3$ 条竖线：$11 + 11 + 11 = 33$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "下排 $3$ 条竖线：$8 + 12 + 10 = 30$"
            },
            {
              "color": "#d97706",
              "style": "solid",
              "label": "阴影行（被蓝、红两组竖线各覆盖 $1$ 次）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "计算全图 $9$ 个数字的总和",
          "work": [
            "设图中的上行、阴影行（中行）、下行各自 $3$ 个数字之和分别为 $S_{\\text{上}}$、$S_{\\text{中}}$、$S_{\\text{下}}$。",
            "因为 $1$ 至 $9$ 每个数字恰好填入一个方格，所以九个数字的总和为 $45$：",
            "$S_{\\text{上}} + S_{\\text{中}} + S_{\\text{下}} = 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45$。"
          ],
          "why": "先把全图的总和作为“底牌”算出来，后面只要拼出含“$S_{\\text{上}} + 2S_{\\text{中}} + S_{\\text{下}}$”的式子就能一减出答案。"
        },
        {
          "title": "利用 $6$ 条竖线列出上下两组的行和关系",
          "work": [
            "将连接上行与阴影行的 $3$ 条竖线上的数相加，每个上行格和阴影行格恰好各算 $1$ 次：",
            "上行之和 $+$ 阴影行之和 $= 11 + 11 + 11 = 33$，即 $S_{\\text{上}} + S_{\\text{中}} = 33$。",
            "将连接阴影行与下行的 $3$ 条竖线上的数相加，每个阴影行格和下行格恰好各算 $1$ 次：",
            "阴影行之和 $+$ 下行之和 $= 8 + 12 + 10 = 30$，即 $S_{\\text{中}} + S_{\\text{下}} = 30$。"
          ],
          "why": "只用 $6$ 条竖线就完整涵盖了所有三行，且恰好让目标“阴影行”重复出现 $2$ 次，完全不需要横线就能锁定目标！"
        },
        {
          "title": "两式相加减去总和 $45$，直出阴影行之和",
          "work": [
            "把上述两个等式相加：$(S_{\\text{上}} + S_{\\text{中}}) + (S_{\\text{中}} + S_{\\text{下}}) = 33 + 30 = 63$。",
            "整理左端得 $(S_{\\text{上}} + S_{\\text{中}} + S_{\\text{下}}) + S_{\\text{中}} = 63$。",
            "代入 $S_{\\text{上}} + S_{\\text{中}} + S_{\\text{下}} = 45$，解得 $S_{\\text{中}} = 63 - 45 = 18$。",
            "因此她在阴影行里填写的数字之和是 $18$。"
          ],
          "why": "整体抵消一步得出 $18$，无需繁琐试数。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "阴影行里填写的数字之和是 $18$"
      ],
      "check": "由 $S_{\\text{中}} = 18$ 和阴影行两条横线 $9, 13$ 可反推出完整填法：设阴影行从左到右为 $a, b, c$，则 $a + b = 9, b + c = 13$，立刻得 $c = 18 - 9 = 9$、$a = 18 - 13 = 5$、$b = 9 - 5 = 4$；再由竖线得上行为 $(6, 7, 2)$、下行为 $(3, 8, 1)$。核对全部 $9$ 个数恰为 $1 \\sim 9$ 各一次，且上行横线 $6+7=13, 7+2=9$、下行横线 $3+8=11, 8+1=9$ 全部完美成立！",
      "pitfalls": [
        "一上来就在 $9$ 个方格里盲目试填 $1 \\sim 9$，耗时极长且容易出错。",
        "错把全部 $12$ 条横、竖线数字全加起来，导致角格算 $2$ 次、边格算 $3$ 次、中心格算 $4$ 次，反而把算式搞乱。"
      ],
      "summary": "数阵图求某一行或某一列的数字和，先算全图数字总和，再挑选恰好覆盖“全图 $+$ 目标行”的若干线段求和相减，往往三行就能迅速解出。"
    },
    "15": {
      "answer": "520",
      "knowledge": [
        {
          "name": "网格最短路径的标数法（加法原理）",
          "content": "沿着规定箭头方向在网格上行走（不折返）时，到达任何一个路口的不同走法数，等于**所有能一步直接走到这个路口的上一个路口的走法数之和**。起点标 $1$，沿着箭头方向逐个路口把上游数字相加，就能稳妥算出终点的总走法数；若某条路段被障碍阻断，则该路段传递过来的数字记为 $0$。"
        },
        {
          "name": "分步乘法原理（过唯一天桥分段计算）",
          "content": "因为中间被公路隔开、只有一座天桥可通，从“小志”到“小宇”的每一条合法路线都必经天桥，可以拆成相互独立的两步：第一步在左侧网格走到天桥入口，第二步过天桥后在右侧网格走到小宇处。总走法数等于两步走法数的乘积。"
        }
      ],
      "keys": [
        {
          "q": "只有一座天桥可以通过",
          "m": "所有路径必须经过天桥，故由乘法原理：总走法数 $=$ 左侧走法数 $\\times$ 右侧走法数。",
          "at": [
            [
              3,
              "根据分步乘法原理"
            ]
          ]
        },
        {
          "q": "按箭头的方向前行，不允许折返",
          "m": "左侧 $3 \\times 3$ 网格只能向右或向下走；右侧倾斜 $3 \\times 4$ 网格只能向右上或右下走，且湖泊仅阻断中间一条向右上方向的内部路段。",
          "at": [
            [
              1,
              "左侧为 $3 \\times 3$ 网格"
            ],
            [
              2,
              "蓝色湖泊恰好阻断了 $(1, 2) \\to (2, 2)$ 这一条路段"
            ]
          ]
        },
        {
          "goal": true,
          "q": "共有 ______ 种不同的走法",
          "m": "分别用标数法求出左侧 $20$ 种和右侧 $26$ 种，相乘得 $520$ 种。"
        }
      ],
      "idea": "把路线在天桥处一分为二，用乘法原理分别统计左右两块网格的走法。左侧是无障碍的 $3 \\times 3$ 网格，从左上角走到右下角标数得 $20$ 种；右侧是一个倾斜的 $3 \\times 4$ 网格，仔细观察可见湖泊只截断了中间从 $(1, 2)$ 通向 $(2, 2)$ 的一条边（端点 $(1, 2)$ 和 $(2, 2)$ 以及旁边标有箭头的路都畅通无阻），逐点标数算出右侧有 $26$ 种，相乘即得 $20 \\times 26 = 520$ 种！",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 470 260\" width=\"470\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><text x=\"93\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">左侧 3×3 标数（20 种）</text><line x1=\"36\" y1=\"48\" x2=\"150\" y2=\"48\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"48\" x2=\"36\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"86\" x2=\"150\" y2=\"86\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"74\" y1=\"48\" x2=\"74\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"124\" x2=\"150\" y2=\"124\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"112\" y1=\"48\" x2=\"112\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"162\" x2=\"150\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"162\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"36\" cy=\"48\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"36\" y=\"52\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"74\" cy=\"48\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"74\" y=\"52\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"112\" cy=\"48\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"112\" y=\"52\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"150\" cy=\"48\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"150\" y=\"52\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"36\" cy=\"86\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"36\" y=\"90\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"74\" cy=\"86\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"74\" y=\"90\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">2</text><circle cx=\"112\" cy=\"86\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"112\" y=\"90\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">3</text><circle cx=\"150\" cy=\"86\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"150\" y=\"90\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">4</text><circle cx=\"36\" cy=\"124\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"36\" y=\"128\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"74\" cy=\"124\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"74\" y=\"128\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">3</text><circle cx=\"112\" cy=\"124\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"112\" y=\"128\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">6</text><circle cx=\"150\" cy=\"124\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"150\" y=\"128\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">10</text><circle cx=\"36\" cy=\"162\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"36\" y=\"166\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">1</text><circle cx=\"74\" cy=\"162\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"74\" y=\"166\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">4</text><circle cx=\"112\" cy=\"162\" r=\"11\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"112\" y=\"166\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#1d4ed8\">10</text><circle cx=\"150\" cy=\"162\" r=\"11\" fill=\"#2563eb\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"150\" y=\"166\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">20</text><line x1=\"162\" y1=\"162\" x2=\"210\" y2=\"112\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"186\" y=\"156\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#15803d\">天桥 ×1</text><text x=\"336\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">右侧 3×4 标数（26 种，断 1 条边）</text><line x1=\"224.0\" y1=\"108.0\" x2=\"326.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"250.0\" y1=\"135.0\" x2=\"352.0\" y2=\"63.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"276.0\" y1=\"162.0\" x2=\"378.0\" y2=\"90.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"302.0\" y1=\"189.0\" x2=\"404.0\" y2=\"117.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"328.0\" y1=\"216.0\" x2=\"430.0\" y2=\"144.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"224.0\" y1=\"108.0\" x2=\"328.0\" y2=\"216.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"258.0\" y1=\"84.0\" x2=\"362.0\" y2=\"192.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"292.0\" y1=\"60.0\" x2=\"396.0\" y2=\"168.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"326.0\" y1=\"36.0\" x2=\"430.0\" y2=\"144.0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"310.0\" y1=\"138.0\" x2=\"344.0\" y2=\"114.0\" stroke=\"#e11d48\" stroke-width=\"3.2\" stroke-dasharray=\"4,3\"/><line x1=\"320.0\" y1=\"119.0\" x2=\"334.0\" y2=\"133.0\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><line x1=\"320.0\" y1=\"133.0\" x2=\"334.0\" y2=\"119.0\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><circle cx=\"224.0\" cy=\"108.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"224.0\" y=\"112.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"258.0\" cy=\"84.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"258.0\" y=\"88.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"292.0\" cy=\"60.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"292.0\" y=\"64.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"326.0\" cy=\"36.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"326.0\" y=\"40.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"250.0\" cy=\"135.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"250.0\" y=\"139.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"284.0\" cy=\"111.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"284.0\" y=\"115.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">2</text><circle cx=\"318.0\" cy=\"87.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"318.0\" y=\"91.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">3</text><circle cx=\"352.0\" cy=\"63.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"352.0\" y=\"67.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">4</text><circle cx=\"276.0\" cy=\"162.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"276.0\" y=\"166.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"310.0\" cy=\"138.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"310.0\" y=\"142.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">3</text><circle cx=\"344.0\" cy=\"114.0\" r=\"11\" fill=\"#fef3c7\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"344.0\" y=\"118.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">3</text><circle cx=\"378.0\" cy=\"90.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"378.0\" y=\"94.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">7</text><circle cx=\"302.0\" cy=\"189.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"302.0\" y=\"193.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"336.0\" cy=\"165.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"336.0\" y=\"169.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">4</text><circle cx=\"370.0\" cy=\"141.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"370.0\" y=\"145.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">7</text><circle cx=\"404.0\" cy=\"117.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"404.0\" y=\"121.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">14</text><circle cx=\"328.0\" cy=\"216.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"328.0\" y=\"220.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1</text><circle cx=\"362.0\" cy=\"192.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"362.0\" y=\"196.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">5</text><circle cx=\"396.0\" cy=\"168.0\" r=\"11\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"396.0\" y=\"172.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">12</text><circle cx=\"430.0\" cy=\"144.0\" r=\"11\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"430.0\" y=\"148.0\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">26</text><text x=\"235\" y=\"246\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">乘法原理：总走法 = 20 × 26 = 520 种（红叉边不通，故 (2,2) 只承接上方 3）</text></svg>",
          "caption": "左右两侧网格完整标数图：左侧 $3 \\times 3$ 得 $20$ 种；右侧 $3 \\times 4$ 红叉边 $(1, 2) \\to (2, 2)$ 不通，故节点 $(2, 2)$ 只承接上方的 $3$，最终到小宇处得 $26$ 种。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "左侧网格各路口标数（到天桥入口共 $20$ 种）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "被湖泊阻断的唯一路段 $(1, 2) \\to (2, 2)$（记为 $0$）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "唯一天桥（连接左右两步相乘）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "计算左侧 $3 \\times 3$ 网格到天桥入口的走法数",
          "work": [
            "左侧为 $3 \\times 3$ 网格（横向 $3$ 格、纵向 $3$ 格），按箭头只能向右或向下走，没有任何障碍。",
            "从左上角起点（标 $1$）逐行向右、向下标数：",
            "- 第 $1$ 行（最上边）：$1, 1, 1, 1$；",
            "- 第 $2$ 行：$1, 2, 3, 4$；",
            "- 第 $3$ 行：$1, 3, 6, 10$；",
            "- 第 $4$ 行（最下边）：$1, 4, 10, 20$。",
            "（也可用组合数计算：共走 $6$ 步，其中选 $3$ 步向右，有 $\\binom{6}{3} = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$ 种。）",
            "因此从“小志”走到天桥入口共有 $20$ 种走法。"
          ],
          "why": "左侧是标准无障碍网格，标数法与组合数 $\\binom{6}{3} = 20$ 双重确认，万无一失。"
        },
        {
          "title": "看清右侧 $3 \\times 4$ 网格的断边并用标数法计算",
          "work": [
            "以天桥出口为原点 $(0, 0)$，沿右上方（`↗`）为 $x$ 轴（共 $3$ 格，$x = 0, 1, 2, 3$），沿右下方（`↘`）为 $y$ 轴（共 $4$ 格，$y = 0, 1, 2, 3, 4$），“小宇”在 $(3, 4)$。",
            "仔细观察题图：每个路口 $(1, 2)$ 和 $(2, 2)$ 都在湖泊外侧（图上还特意在 $(1, 2) \\to (1, 3)$ 和 $(2, 2) \\to (2, 3)$ 旁画了蓝色通行箭头），蓝色湖泊恰好阻断了 $(1, 2) \\to (2, 2)$ 这一条路段。",
            "按 $y = 0, 1, 2, 3, 4$ 逐层标出各路口 $(x, y)$ 的走法数（从左到右对应 $x = 0, 1, 2, 3$）：",
            "- $y = 0$：$1, 1, 1, 1$；",
            "- $y = 1$：$1, 2, 3, 4$；",
            "- $y = 2$：$(0,2) = 1$，$(1,2) = 1 + 2 = 3$；由于 $(1,2) \\to (2,2)$ 被湖截断，$(2,2)$ 只能从 $(2,1)$ 走来，故 $(2,2) = 3$；再得 $(3,2) = 3 + 4 = 7$；",
            "- $y = 3$：$(0,3) = 1$，$(1,3) = 1 + 3 = 4$，$(2,3) = 4 + 3 = 7$，$(3,3) = 7 + 7 = 14$；",
            "- $y = 4$：$(0,4) = 1$，$(1,4) = 1 + 4 = 5$，$(2,4) = 5 + 7 = 12$，$(3,4) = 12 + 14 = 26$。",
            "因此从天桥出口走到“小宇”共有 $26$ 种走法。"
          ],
          "why": "在有障碍的网格里，标数法是最不容易出错的利器：只要记住“断边不加数”，其余所有路口都严格按“两上游相加”推进即可。"
        },
        {
          "title": "用分步乘法原理算总走法数",
          "work": [
            "根据分步乘法原理，从“小志”经天桥到“小宇”的总走法数为：",
            "$20 \\times 26 = 520$（种）。"
          ],
          "why": "左右两段路径的选择互不干扰，将两段结果相乘即得全路径总数 $520$ 种。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$20 \\times 26 = 520$（种）"
      ],
      "check": "用“总走法 $-$ 经过断边的走法”交叉验算右侧网格：无障碍 $3 \\times 4$ 网格共有 $\\binom{7}{3} = 35$ 种走法；必经断边 $(1,2) \\to (2,2)$ 的走法分为 $(0,0) \\to (1,2)$（$\\binom{3}{1} = 3$ 种）和 $(2,2) \\to (3,4)$（$\\binom{3}{1} = 3$ 种），共 $3 \\times 3 = 9$ 种。因此右侧合法走法 $= 35 - 9 = 26$ 种，总计 $20 \\times 26 = 520$ 种，完全一致！",
      "pitfalls": [
        "没有看清右侧倾斜网格的尺寸（$3 \\times 4$，不是 $3 \\times 3$），数错格数。",
        "误把路口 $(1, 2)$ 或 $(2, 2)$ 当作被湖泊淹没而把整个路口标成 $0$；图上蓝箭头清晰指明两个路口外侧路段均通行，湖泊仅截断了它们之间的连边。",
        "最后把左侧和右侧的走法数误写成相加 $20 + 26 = 46$，而忘记连续过桥必须用乘法原理。"
      ],
      "summary": "带天桥、带障碍的网格路径题：先按必经节点分段（乘法原理），再看清障碍挡住的是“点”还是“边”，用标数法配反面减法双重核验即可百发百中。"
    },
    "16": {
      "answer": "126",
      "knowledge": [
        {
          "name": "位值原理（数的拼接表达）",
          "content": "把一个两位数 $a$ 直接放在一个三位数 $b$ 的左边拼成五位数时，$a$ 整体向左移动了 $3$ 位（相当于扩大 $1000$ 倍），所以拼成的五位数可以精确地写成 $1000a + b$。"
        },
        {
          "name": "因式分解法解二元不定方程",
          "content": "遇到形如 $9ab - 1000a - b = 0$ 的方程（含有 $ab$ 乘积项和 $a, b$ 一次项），两边同乘 $ab$ 的系数 $9$ 后，就能配凑成两个一次因式相乘等于常数的形式：$(9a - 1)(9b - 1000) = 1000$，从而转化为有限个因数的筛选问题！"
        }
      ],
      "keys": [
        {
          "q": "一个两位数乘一个三位数",
          "m": "设两位数为 $a$（$10 \\le a \\le 99$），三位数为 $b$（$100 \\le b \\le 999$），从而锁定 $9a - 1$ 的范围。",
          "at": [
            [
              1,
              "$10 \\le a \\le 99$"
            ],
            [
              3,
              "$89 \\le 9a - 1 \\le 890$"
            ]
          ]
        },
        {
          "q": "把两位数直接放在三位数的左边，构成了一个五位数，这个五位数刚好是正确乘积的 $9$ 倍",
          "m": "由位值原理，拼成的五位数是 $1000a + b$，立即列出核心方程 $1000a + b = 9ab$。",
          "at": [
            [
              1,
              "$1000a + b = 9ab$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这个两位数和这个三位数的和是",
          "m": "求出唯一的 $(a, b)$ 后计算 $a + b$。"
        }
      ],
      "idea": "用位值原理把“两位数 $a$ 放在三位数 $b$ 左边”翻译成 $1000a + b = 9ab$。把方程两边同乘 $9$ 并配凑成 $(9a - 1)(9b - 1000) = 1000$，然后只需在 $1000$ 的因数里找一个介于 $89$ 与 $890$ 之间且除以 $9$ 余 $8$（即加 $1$ 后能被 $9$ 整除）的数——一试便知只有 $125$ 唯一合格，立刻算出 $a = 14, b = 112$，和为 $126$。",
      "steps": [
        {
          "title": "用位值原理列出不定方程",
          "work": [
            "设这个两位数为 $a$（$10 \\le a \\le 99$），三位数为 $b$（$100 \\le b \\le 999$）。",
            "把 $a$ 直接写在 $b$ 的左边构成的五位数等于 $1000a + b$。",
            "根据题意“五位数刚好是正确乘积的 $9$ 倍”，列方程：$1000a + b = 9ab$。"
          ],
          "why": "因为 $b$ 占了百位、十位、个位共 $3$ 位，所以 $a$ 放在左边等于乘了 $1000$，切勿误写成 $100a + b$。"
        },
        {
          "title": "移项并配凑成两因式之积",
          "work": [
            "将方程移项得 $9ab - 1000a - b = 0$。",
            "为方便提取公因式且避免分数，方程两边同乘 $9$：$81ab - 9000a - 9b = 0$。",
            "两边同时加上 $1000$，把左边分组分解：",
            "$9a(9b - 1000) - (9b - 1000) = 1000 \\implies (9a - 1)(9b - 1000) = 1000$。"
          ],
          "why": "展开 $(9a - 1)(9b - 1000) = 81ab - 9000a - 9b + 1000$，恰好与原式吻合，这样就把未知数全部锁进了 $1000$ 的一对因数里。"
        },
        {
          "title": "用范围与余数特征筛选出唯一解并求和",
          "work": [
            "由 $10 \\le a \\le 99$，得 $89 \\le 9a - 1 \\le 890$，同时 $9a - 1$ 必须是 $1000$ 的因数，并且 $(9a - 1) + 1 = 9a$ 能被 $9$ 整除。",
            "列出 $1000 = 2^{3} \\times 5^{3}$ 在 $89 \\sim 890$ 之间的全部因数，逐个加 $1$ 检查能否被 $9$ 整除：",
            "- $100 + 1 = 101$（不能被 $9$ 整除）；",
            "- $125 + 1 = 126 = 9 \\times 14$（能被 $9$ 整除，合格！）；",
            "- $200 + 1 = 201$（不能被 $9$ 整除）；",
            "- $250 + 1 = 251$（不能被 $9$ 整除）；",
            "- $500 + 1 = 501$（不能被 $9$ 整除）。",
            "因此唯一解为 $9a - 1 = 125 \\implies a = 14$；对应的另一因数为 $9b - 1000 = 1000 \\div 125 = 8 \\implies 9b = 1008 \\implies b = 112$（确为三位数，合题意）。",
            "故这个两位数和这个三位数的和为 $a + b = 14 + 112 = 126$。"
          ],
          "why": "$1000$ 在指定区间内只有 $5$ 个因数，逐一加 $1$ 看各位数字之和是不是 $9$ 的倍数，十秒钟就能锁定唯一解。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$a + b = 14 + 112 = 126$"
      ],
      "check": "直接代入原题验算：两位数 $14$ 放在三位数 $112$ 左边构成五位数 $14112$；正确乘积 $14 \\times 112 = 1568$；检验 $1568 \\times 9 = 14112$，分毫不差！和为 $14 + 112 = 126$。",
      "pitfalls": [
        "也可以从 $1000a + b = 9ab$ 变形出 $b = \\dfrac{1000a}{9a - 1}$ 估算：$a \\ge 10$ 时 $b > 111$，但若直接蒙数容易漏掉唯一性验证；用因式分解 $(9a - 1)(9b - 1000) = 1000$ 既省力又严谨。",
        "容易把“放在三位数左边”误写成 $100a + b$（错当成放两位数左边），导致方程直接无解。"
      ],
      "summary": "数字拼接题先用位值原理列式，遇到 $kab = ma + nb$ 型不定方程，两边同乘 $k$ 配成 $(ka - n)(kb - m) = mn$，再靠因数与整除性一举锁死答案。"
    },
    "17": {
      "answer": "90",
      "knowledge": [
        {
          "name": "逐行分类计数法（以重叠列数为分类标准）",
          "content": "在 $4 \\times 4$ 棋盘中要求每行、每列都恰好放 $2$ 枚棋子时，第 $1$ 行有 $\\binom{4}{2} = 6$ 种放法且彼此完全对称（只需选定一种代表来算，最后乘 $6$ 即可）。接着按第 $2$ 行与第 $1$ 行“重合了 $2$ 列、$0$ 列还是 $1$ 列”分成三种互不重叠的情形，剩下的第 $3, 4$ 行就会被列总数限制死，轻松数清。"
        },
        {
          "name": "对称乘法简化",
          "content": "由于 $4$ 列地位完全平等，不管第 $1$ 行选了哪 $2$ 列，接下来放置第 $2, 3, 4$ 行的合法方法数都完全一样。这种“先固定代表、最后乘以对称种数”的技巧能把讨论规模直接缩小为原来的 $\\dfrac{1}{6}$。"
        }
      ],
      "keys": [
        {
          "q": "在 $4 \\times 4$ 的方格表中放棋子，每个方格内至多放一枚棋子",
          "m": "每行放 $2$ 枚棋子就是从 $4$ 列里选出 $2$ 个不同的列，共有 $\\binom{4}{2} = 6$ 种选法。",
          "at": [
            [
              1,
              "第 $1$ 行有 $\\binom{4}{2} = \\dfrac{4 \\times 3}{2 \\times 1} = 6$ 种放法"
            ]
          ]
        },
        {
          "q": "若每行都放置了两枚棋子，则恰好每列都有两枚棋子",
          "m": "放完前两行后，每列还缺几枚棋子就决定了后两行的全部可能放法。",
          "at": [
            [
              2,
              "按第 $2$ 行与第 $1$ 行重合的列数分三种情况讨论"
            ]
          ]
        },
        {
          "goal": true,
          "q": "情况有 ______ 种",
          "m": "把三种情况的后三行放法相加，再乘以第 $1$ 行的 $6$ 种选法。"
        }
      ],
      "idea": "第 $1$ 行先任选 $2$ 列放棋子，有 $\\binom{4}{2} = 6$ 种选法；不妨先固定第 $1$ 行放在第 $1, 2$ 列，再按第 $2$ 行与第 $1$ 行重合了 $2$ 列、$0$ 列、$1$ 列分三类讨论，分别算出后三行的合法放法为 $1$ 种、$6$ 种、$8$ 种，最后乘以第 $1$ 行的 $6$ 种，总计 $6 \\times (1 + 6 + 8) = 90$ 种。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 412 196\" width=\"412\" height=\"196\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><text x=\"68\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">情况一：第2行重合2列</text><rect x=\"20\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"44\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"68\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"92\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"20\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"44\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"68\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"92\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"20\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"44\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"68\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"92\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"20\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"44\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"68\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"92\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><circle cx=\"32.0\" cy=\"50.0\" r=\"6.5\" fill=\"#2563eb\"/><circle cx=\"56.0\" cy=\"50.0\" r=\"6.5\" fill=\"#2563eb\"/><circle cx=\"32.0\" cy=\"74.0\" r=\"6.5\" fill=\"#059669\"/><circle cx=\"56.0\" cy=\"74.0\" r=\"6.5\" fill=\"#059669\"/><circle cx=\"80.0\" cy=\"98.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"104.0\" cy=\"98.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"80.0\" cy=\"122.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"104.0\" cy=\"122.0\" r=\"6.5\" fill=\"#e11d48\"/><text x=\"68\" y=\"156\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">1×1 = 1 种</text><text x=\"206\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">情况二：第2行重合0列</text><rect x=\"158\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"182\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"206\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"230\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"158\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"182\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"206\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"230\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"158\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"182\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"206\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"230\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"158\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"182\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"206\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"230\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><circle cx=\"170.0\" cy=\"50.0\" r=\"6.5\" fill=\"#2563eb\"/><circle cx=\"194.0\" cy=\"50.0\" r=\"6.5\" fill=\"#2563eb\"/><circle cx=\"218.0\" cy=\"74.0\" r=\"6.5\" fill=\"#059669\"/><circle cx=\"242.0\" cy=\"74.0\" r=\"6.5\" fill=\"#059669\"/><circle cx=\"170.0\" cy=\"98.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"218.0\" cy=\"98.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"194.0\" cy=\"122.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"242.0\" cy=\"122.0\" r=\"6.5\" fill=\"#e11d48\"/><text x=\"206\" y=\"156\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">1×6 = 6 种</text><text x=\"344\" y=\"22\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">情况三：第2行重合1列</text><rect x=\"296\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"320\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"344\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"368\" y=\"38\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"296\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"320\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"344\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"368\" y=\"62\" width=\"24\" height=\"24\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"296\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"320\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"344\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"368\" y=\"86\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"296\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"320\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"344\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><rect x=\"368\" y=\"110\" width=\"24\" height=\"24\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/><circle cx=\"308.0\" cy=\"50.0\" r=\"6.5\" fill=\"#2563eb\"/><circle cx=\"332.0\" cy=\"50.0\" r=\"6.5\" fill=\"#2563eb\"/><circle cx=\"308.0\" cy=\"74.0\" r=\"6.5\" fill=\"#059669\"/><circle cx=\"356.0\" cy=\"74.0\" r=\"6.5\" fill=\"#059669\"/><circle cx=\"332.0\" cy=\"98.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"380.0\" cy=\"98.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"356.0\" cy=\"122.0\" r=\"6.5\" fill=\"#e11d48\"/><circle cx=\"380.0\" cy=\"122.0\" r=\"6.5\" fill=\"#e11d48\"/><text x=\"344\" y=\"156\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">4×2 = 8 种</text><text x=\"206\" y=\"182\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第 1 行有 C(4,2)=6 种选法，总计 6 × (1 + 6 + 8) = 90 种</text></svg>",
          "caption": "固定第 $1$ 行（蓝点）在第 $1, 2$ 列后，按第 $2$ 行（绿点）与第 $1$ 行的重合列数分成三种情形，红色圆点示其中一种合法补全。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "第 $1$ 行棋子（代表放法：第 $1, 2$ 列）"
            },
            {
              "color": "#059669",
              "style": "mark",
              "label": "第 $2$ 行棋子（按与第 $1$ 行重合列数分类）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "第 $3, 4$ 行补全棋子（使每列凑满 $2$ 枚）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "确定第 $1$ 行的选法数并固定代表位置",
          "work": [
            "第 $1$ 行要从 $4$ 个方格里选 $2$ 个放棋子，因此第 $1$ 行有 $\\binom{4}{2} = \\dfrac{4 \\times 3}{2 \\times 1} = 6$ 种放法。",
            "由于 $4$ 列对称，每种放法对应的后三行合法种数完全相同。不妨先设第 $1$ 行放在第 $1, 2$ 列。"
          ],
          "why": "利用列的对称性把 $6$ 种起手合并成 $1$ 种代表，大大简化分类过程。"
        },
        {
          "title": "按第 $2$ 行与第 $1$ 行的重合列数分三类计算后三行放法",
          "work": [
            "按第 $2$ 行与第 $1$ 行重合的列数分三种情况讨论：",
            "① 重合 $2$ 列（第 $2$ 行也放在第 $1, 2$ 列）：第 $2$ 行有 $1$ 种放法。此时第 $1, 2$ 列都已放满 $2$ 枚，第 $3, 4$ 列还都是 $0$ 枚，故第 $3, 4$ 行都只能放在第 $3, 4$ 列（$1$ 种）。本类共有 $1 \\times 1 = 1$ 种。",
            "② 重合 $0$ 列（第 $2$ 行放在第 $3, 4$ 列）：第 $2$ 行有 $1$ 种放法。此时每列恰好都有 $1$ 枚，即每列还各差 $1$ 枚！第 $3$ 行可任选 $2$ 列（$\\binom{4}{2} = 6$ 种），第 $4$ 行唯一被迫选剩下的 $2$ 列（$1$ 种）。本类共有 $1 \\times 6 = 6$ 种。",
            "③ 重合 $1$ 列（第 $2$ 行从第 $1, 2$ 列选 $1$ 列，再从第 $3, 4$ 列选 $1$ 列）：第 $2$ 行有 $2 \\times 2 = 4$ 种放法。以第 $2$ 行放在第 $1, 3$ 列为例：此时各列已有棋子数为 $(2, 1, 1, 0)$，说明第 $1$ 列已满不能再放，第 $4$ 列为 $0$ 故第 $3, 4$ 行都必须放第 $4$ 列；剩下第 $2, 3$ 列各缺 $1$ 枚，分配给第 $3$ 行和第 $4$ 行有 $2$ 种方法（第 $3$ 行选第 $2$ 列、第 $4$ 行选第 $3$ 列，或反过来）。本类共有 $4 \\times 2 = 8$ 种。"
          ],
          "why": "第 $2$ 行与第 $1$ 行的重合数只可能是 $2, 0, 1$ 三种，不重不漏；每种情形下后两行的剩余列需求都非常清晰，一眼就能算准。"
        },
        {
          "title": "利用乘法原理合并全部情况",
          "work": [
            "固定第 $1$ 行后，后三行共有 $1 + 6 + 8 = 15$ 种合法放法。",
            "再乘以第 $1$ 行的 $6$ 种选法，满足条件的总情况数为：$6 \\times 15 = 90$（种）。"
          ],
          "why": "第 $1$ 行的每一种放法都对称地对应 $15$ 种完整摆法，相乘即得总数 $90$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "总情况数为：$6 \\times 15 = 90$（种）"
      ],
      "check": "也可把每行放 $2$ 枚棋子看成在 $4$ 个顶点（$4$ 列）之间画 $4$ 条无向边组成度数为 $2$ 的图（允许重边）：只有两种结构——① 两个二元重边环（如 $(1,2)$ 出现两次、$(3,4)$ 出现两次）：列配对方式 $3$ 种，行分配方式 $\\binom{4}{2} = 6$ 种，共 $3 \\times 6 = 18$ 种；② 一个 $4$-圈（如 $(1,2),(2,3),(3,4),(4,1)$）：$4$ 个顶点可组成 $\\dfrac{3!}{2} = 3$ 种不同的 $4$-圈，每个圈的 $4$ 条边分配给 $4$ 行有 $4! = 24$ 种，共 $3 \\times 24 = 72$ 种。总计 $18 + 72 = 90$ 种，完全吻合！",
      "pitfalls": [
        "在“重合 $1$ 列”这一类中，忘记第 $2$ 行本身就有 $2 \\times 2 = 4$ 种选法，漏乘 $4$ 而少算很多种。",
        "在“重合 $0$ 列”这一类中，以为第 $3, 4$ 行只有 $2$ 种放法，忘了第 $3$ 行可以从 $4$ 列里任意选 $2$ 列（共 $6$ 种），第 $4$ 行只需互补配对即可。"
      ],
      "summary": "棋盘定行定列计数题，先利用对称性固定第 $1$ 行，再按第 $2$ 行与第 $1$ 行的重合格数分类，即可把看似庞大的棋盘拆解为三步轻松口算。"
    },
    "18": {
      "answer": "2684",
      "knowledge": [
        {
          "name": "数字 $1 \\sim 9$ 的约数个数与质数分类",
          "content": "帽子上的数字互不相同且不为 $0$，即取自 $\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$。逐个列出它们的正约数个数：\n- $1$ 个约数：$1$；\n- $2$ 个约数（质数）：$2, 3, 5, 7$（其中**只有两个约数的奇数**恰好只有 $3, 5, 7$ 三个！）；\n- $3$ 个约数（质数的平方）：$4, 9$；\n- $4$ 个约数（最多！）：$6$（约数 $1, 2, 3, 6$）和 $8$（约数 $1, 2, 4, 8$）。"
        },
        {
          "name": "“我能确定自己不是最多的”的严格推理含义",
          "content": "在 $1 \\sim 9$ 中，约数个数最多的是 $4$ 个，且只有 $6$ 和 $8$ 两个数字达到 $4$ 个约数。$A$ 看不见自己帽子上的数，却敢断定“我帽子上数的约数个数**一定不是最多**的”，这意味着 $A$ 绝不能连“并列最多”的可能都留着——他必须把所有 $4$ 约数数字（$6$ 和 $8$）全都看到了，才能 $100\\%$ 确定自己帽子上的数至多只有 $3$ 个约数！"
        }
      ],
      "keys": [
        {
          "q": "互不相同且不为 $0$ 的数字",
          "m": "四个数互不相同且均选自 $1, 2, 3, 4, 5, 6, 7, 8, 9$，最高约数个数为 $4$（仅 $6$ 和 $8$）。",
          "at": [
            [
              1,
              "达到最多 $4$ 个约数的只有 $6$ 和 $8$"
            ]
          ]
        },
        {
          "q": "我知道我帽子上数的约数个数一定不是最多的",
          "m": "若 $A$ 说真话，由于 $A$ 看不见自己，他必须同时看到 $6$ 和 $8$ 都在 $B, C, D$ 头上，才能确定自己至多 $3$ 个约数。",
          "at": [
            [
              1,
              "$A$ 必须同时看到 $6$ 和 $8$"
            ],
            [
              3,
              "$B, C, D$ 中同时包含 $6$ 和 $8$"
            ]
          ]
        },
        {
          "q": "我看到的三个数的乘积是完全平方数，且这三个数的和是偶数",
          "m": "若 $B$ 说真话，则 $A \\times C \\times D$ 是完全平方数且 $A + C + D$ 为偶数。",
          "at": [
            [
              4,
              "$A \\times C \\times D$ 为完全平方数且 $A + C + D$ 为偶数"
            ]
          ]
        },
        {
          "q": "我所看到的数都是只有两个约数的奇数",
          "m": "$1 \\sim 9$ 中只有两个约数的奇数仅有 $3, 5, 7$ 三个；故若 $C$ 说真话，必有 $\\{A, B, D\\} = \\{3, 5, 7\\}$！",
          "at": [
            [
              2,
              "如果 $C$ 说真话，那么 $A, B, D$ 三人头上的数只能是 $3, 5, 7$ 的某种排列"
            ]
          ]
        },
        {
          "q": "我看到 $C$ 帽子上的数刚好是 $A$、$B$ 帽子上数的和",
          "m": "若 $D$ 说真话，则 $C = A + B \\le 9$。",
          "at": [
            [
              3,
              "$C = A + B$"
            ]
          ]
        },
        {
          "q": "四个人中只有一个人说了假话，其余三个人说的都是真话",
          "m": "只要假设 $C$ 说真话立即导致至少两人说假话，就能锁定唯一说假话的人必是 $C$！",
          "at": [
            [
              2,
              "说假话的那个人只能是 $C$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$A$、$B$、$C$、$D$ 帽子上的数字依次排列所构成的四位数是",
          "m": "按 $A, B, C, D$ 顺序写出最终四位数。"
        }
      ],
      "idea": "信息量最大、限制最死的是 $C$ 的话：“只有两个约数的奇数”在 $1 \\sim 9$ 中仅有 $3, 5, 7$ 三个！先假设 $C$ 说真话，立得 $\\{A, B, D\\} = \\{3, 5, 7\\}$，此时 $B, C, D$ 里最多只有一个数可能为 $6$ 或 $8$（即 $C$ 自己），$A$ 不可能同时看到 $6$ 和 $8$（$A$ 假），同时 $B$ 看到的两个奇质数乘 $C$ 也凑不出奇偶与平方双条件（或与 $D$ 矛盾），至少两人说假话！因此唯一的假话必是 $C$ 说的，$A, B, D$ 全说真话。由此利用“$B, C, D$ 含 $6$ 和 $8$”搭配 $C = A + B$ 与 $B$ 的平方和偶数条件，逐一排查即得唯一解 $2684$。",
      "steps": [
        {
          "title": "翻译 $1 \\sim 9$ 的约数个数特征与 $A, C$ 的隐含条件",
          "work": [
            "列出 $1 \\sim 9$ 的约数个数：$1$（$1$个），$2, 3, 5, 7$（$2$个），$4, 9$（$3$个），$6, 8$（$4$个）。",
            "达到最多 $4$ 个约数的只有 $6$ 和 $8$ 这两个数字。若 $A$ 说真话，由于 $A$ 看不见自己，只有当 $A$ 必须同时看到 $6$ 和 $8$（都在 $B, C, D$ 头上）时，他才能确保自己帽子上一定不是 $6$ 或 $8$，从而肯定自己的约数个数（$\\le 3$）严格不是最多的。",
            "另一方面，$1 \\sim 9$ 中“只有两个约数的奇数”仅有 $3, 5, 7$ 这 $3$ 个数。"
          ],
          "why": "把抽象的“约数个数”立刻翻译成具体数字名单 $\\{6, 8\\}$ 和 $\\{3, 5, 7\\}$，推理顿时有了抓手。"
        },
        {
          "title": "假设 $C$ 说真话推出矛盾，锁定唯一说假话的是 $C$",
          "work": [
            "如果 $C$ 说真话，那么 $A, B, D$ 三人头上的数只能是 $3, 5, 7$ 的某种排列（均不是 $6$ 或 $8$）。",
            "此时 $B, C, D$ 三人当中最多只有 $C$ 一个数可能是 $6$ 或 $8$，$A$ 绝不可能同时看到 $6$ 和 $8$，所以 $A$ 无法确定自己不是最多的——即 $A$ 说了假话！",
            "因为只有 $1$ 人说假话，所以此时 $B$ 和 $D$ 必须都说真话：由 $D$ 得 $C = A + B$，在 $3, 5, 7$ 中只有 $3 + 5 = 8 \\le 9$，故 $\\{A, B\\} = \\{3, 5\\}, C = 8, D = 7$。",
            "但检验 $B$ 看到的三个数 $\\{A, C, D\\} = \\{3, 8, 7\\}$ 或 $\\{5, 8, 7\\}$：乘积为 $168$ 或 $280$，都不是完全平方数，$B$ 也说了假话，与“只有 $1$ 人说假话”矛盾！",
            "由此证明假设不成立，说假话的那个人只能是 $C$，而 $A, B, D$ 三人说的全都是真话。"
          ],
          "why": "抓住限制最强的 $C$ 进行反证，一下子把谁说假话彻底锁死，省去了四轮盲目假设。"
        },
        {
          "title": "结合 $A$ 与 $D$ 的真话，枚举 $(6, 8)$ 在 $B, C, D$ 中的可能位置",
          "work": [
            "由 $A$ 说真话知 $B, C, D$ 中同时包含 $6$ 和 $8$；由 $D$ 说真话知 $C = A + B$（且 $A, B, C, D$ 互不相同，$1 \\le A, B, C, D \\le 9$）。分 $3$ 类讨论 $6$ 和 $8$ 落在 $B, C, D$ 中哪两人头上：",
            "① 若 $6, 8$ 在 $B, C$ 头上：因为 $C = A + B > B$，只能是 $B = 6, C = 8$，立刻解得 $A = 8 - 6 = 2$。",
            "② 若 $6, 8$ 在 $C, D$ 头上：则 $B$ 看到的 $C, D$ 恰为 $6$ 和 $8$，其乘积 $6 \\times 8 = 48 = 4^{2} \\times 3$。",
            "③ 若 $6, 8$ 在 $B, D$ 头上：若 $B = 6, D = 8$，则 $C = A + 6 \\in \\{7, 9\\}$（因 $C \\ne 8$），对应 $(A, C, D) = (1, 7, 8)$ 或 $(3, 9, 8)$；若 $B = 8, D = 6$，则 $C = A + 8 = 9$，对应 $(A, C, D) = (1, 9, 6)$。"
          ],
          "why": "把 $6$ 和 $8$ 在 $B, C, D$ 三人里的分配方式全部穷举，一共就只有这几组极少的候选。"
        },
        {
          "title": "用 $B$ 的真话筛选出唯一四位数",
          "work": [
            "逐一用 $B$ 的条件（$A \\times C \\times D$ 为完全平方数且 $A + C + D$ 为偶数）检验以上三类：",
            "- 检验第③类：$1 \\times 7 \\times 8 = 56$、$3 \\times 9 \\times 8 = 216$、$1 \\times 9 \\times 6 = 54$，均不是完全平方数，全淘汰。",
            "- 检验第②类：$A \\times 48 = 16 \\times 3A$ 要成为完全平方数，在 $1 \\sim 9$ 中只能 $A = 3$；但此时 $A + C + D = 3 + 6 + 8 = 17$ 是奇数，不满足“和是偶数”，淘汰！",
            "- 检验第①类：$A = 2, B = 6, C = 8$，此时 $A \\times C \\times D = 16D$ 是完全平方数，故 $D$ 本身必须是完全平方数（$1, 4, 9$ 之一）；又要求 $A + C + D = 10 + D$ 是偶数，故 $D$ 必须为偶数，唯一锁定 $D = 4$！",
            "因此 $(A, B, C, D) = (2, 6, 8, 4)$，依次排列所构成的四位数是 $2684$。"
          ],
          "why": "完全平方数和奇偶性双条件同时过滤，所有干扰分支全部干净排除，唯一留下 $2684$。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "构成的四位数是 $2684$"
      ],
      "check": "把 $(A, B, C, D) = (2, 6, 8, 4)$ 代回四人的话全面复核：\n- $A$ 看到 $6, 8, 4$（已包含全部 $4$ 约数数字 $6$ 和 $8$），必知自己约数个数 $\\le 3$ 一定不是最多（真话 ✓）；\n- $B$ 看到 $2, 8, 4$：乘积 $2 \\times 8 \\times 4 = 64 = 8^{2}$ 是完全平方数，和 $2 + 8 + 4 = 14$ 是偶数（真话 ✓）；\n- $C$ 看到 $2, 6, 4$：全是偶数，都不是奇质数（假话 ✓）；\n- $D$ 看到 $A = 2, B = 6, C = 8$，满足 $2 + 6 = 8$（真话 ✓）。\n恰好 $3$ 真 $1$ 假，且四个数字互不相同非零，严丝合缝！",
      "pitfalls": [
        "误把 $A$ 的话弱化理解成“只要看到 $6$ 或 $8$ 中的一个就行”，那样就会冒出 $1894, 3587, 5387$ 等多个解，导致无法填出唯一四位数；其实如果只看到 $8$ 没看到 $6$，$A$ 自己可能是 $6$（同样 $4$ 个约数，并列最多），就绝不敢说“一定不是最多的”。",
        "检验第②类 $A = 3, \\{C, D\\} = \\{6, 8\\}$ 时只检查了乘积 $3 \\times 6 \\times 8 = 144 = 12^{2}$ 是平方数，忘记检验 $3 + 6 + 8 = 17$ 不是偶数。"
      ],
      "summary": "数论逻辑推理题先从限制条件最窄的发言（本题是 $C$ 的“奇质数仅有 $3, 5, 7$”）切入反证锁定说假话的人，再用完全平方数与奇偶性逐层筛出唯一解。"
    },
    "19": {
      "answer": "2025",
      "knowledge": [
        {
          "name": "操作不变量思想",
          "content": "当题目让你反复执行上千次合并操作、求最后剩下的唯一结果（且并未规定每次必须挑哪两个数来擦）时，意味着无论按什么顺序挑数，最终结果都是同一个定值！破解这类题的法宝，就是寻找一个在每次操作前后**永远保持不变的量（不变量）**。"
        },
        {
          "name": "十字配凑恒等式 $(x + y + xy) + 1 = (x + 1)(y + 1)$",
          "content": "遇到表达式 $x + y + xy$，只要给它补上一个 $+1$，立刻可以分组提取公因式：$x + y + xy + 1 = x(1 + y) + (1 + y) = (x + 1)(y + 1)$！这个小技巧把复杂的“既加又乘”瞬间变成了纯粹的“乘法”。"
        },
        {
          "name": "连乘裂项约分（首尾相消）",
          "content": "计算形如 $\\dfrac{2}{1} \\times \\dfrac{3}{2} \\times \\dfrac{4}{3} \\times \\cdots \\times \\dfrac{2026}{2025}$ 的分数连乘时，前一个分数的分子正好和后一个分数的分母相同，一路斜着约分消去，最后只剩下最后一个分子和第一个分母。"
        }
      ],
      "keys": [
        {
          "q": "$1$，$\\dfrac{1}{2}$，$\\dfrac{1}{3}$，$\\cdots$，$\\dfrac{1}{2025}$",
          "m": "注意每个数加上 $1$ 后依次变成 $\\dfrac{2}{1}, \\dfrac{3}{2}, \\dfrac{4}{3}, \\cdots, \\dfrac{2026}{2025}$，分子分母正好首尾相接！",
          "at": [
            [
              3,
              "将初始的 $2025$ 个数各自加 $1$"
            ]
          ]
        },
        {
          "q": "每次擦掉其中的两个数 $x$，$y$，再写下一个新的数 $x + y + xy$",
          "m": "新数加 $1$ 等于 $(x + 1)(y + 1)$，说明把黑板上每个数都加 $1$ 后的连乘积始终不变。",
          "at": [
            [
              2,
              "$z + 1 = (x + 1)(y + 1)$"
            ]
          ]
        },
        {
          "q": "经过 $2024$ 次操作后，黑板上只剩下 $1$ 个数",
          "m": "每次操作总个数减少 $1$，$2025$ 个数操作 $2024$ 次后恰剩 $1$ 个数 $S$，它满足 $S + 1$ 等于初始不变量。",
          "at": [
            [
              4,
              "$S + 1 = 2026$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求这个数",
          "m": "从不变量 $2026$ 中减去 $1$，求出最终剩下的数 $2025$。"
        }
      ],
      "idea": "先用前两三个数做个小试验就能发现规律：合并 $1$ 和 $\\dfrac{1}{2}$ 得 $2$，再合并 $\\dfrac{1}{3}$ 得 $3$，仿佛合并到 $\\dfrac{1}{n}$ 结果就是 $n$！背后的本质是因为 $(x + y + xy) + 1 = (x + 1)(y + 1)$：如果给黑板上的每个数都偷偷加 $1$，每次擦掉两数换新数就相当于把对应的两个“加 $1$ 后的数”直接相乘，因此全体数各自加 $1$ 后的**连乘积**永远不变！初始连乘积首尾约分得 $2026$，故最后剩下的数加 $1$ 也等于 $2026$，这个数就是 $2025$。",
      "steps": [
        {
          "title": "小数据试算找规律（零基础启发）",
          "work": [
            "若黑板上只有 $1$ 和 $\\dfrac{1}{2}$ 这 $2$ 个数，操作 $1$ 次后得到：$1 + \\dfrac{1}{2} + 1 \\times \\dfrac{1}{2} = 2$。",
            "若再与 $\\dfrac{1}{3}$ 合并，得到：$2 + \\dfrac{1}{3} + 2 \\times \\dfrac{1}{3} = 3$。",
            "由此直观猜想：对 $1, \\dfrac{1}{2}, \\cdots, \\dfrac{1}{2025}$ 操作 $2024$ 次后，最后剩下的数应为 $2025$。下面寻找不变量给出严格证明。"
          ],
          "why": "解答题不能只靠猜规律，但先拿前 $2 \\sim 3$ 个数试算一下，能立刻看清最终答案的方向，检验后续推导。"
        },
        {
          "title": "给新数加 $1$ 分解因式，构造乘积不变量",
          "work": [
            "考察每次操作写下的新数 $z = x + y + xy$，给它的两边同时加上 $1$：",
            "$(x + y + xy) + 1 = x(1 + y) + (1 + y) = (x + 1)(y + 1)$。",
            "这一恒等式表明：把黑板上的任意两个数 $x, y$ 替换成新数 $z$ 后，它们对应“加 $1$ 后的乘积”保持完全不变，即 $z + 1 = (x + 1)(y + 1)$。",
            "因此，无论每次任选哪两个数进行操作，黑板上所有数各自加 $1$ 之后的**连乘积**在每次操作前后都是一个不变量！"
          ],
          "why": "之所以要证明对任意选取顺序都成立，是因为题干说“每次擦掉其中的两个数”，用不变量法才能一劳永逸地涵盖所有可能的擦数顺序。"
        },
        {
          "title": "计算初始状态的连乘不变量（首尾约分）",
          "work": [
            "将初始的 $2025$ 个数各自加 $1$，再全部相乘，记该乘积为 $P$：",
            "$P = (1 + 1) \\times \\left(\\dfrac{1}{2} + 1\\right) \\times \\left(\\dfrac{1}{3} + 1\\right) \\times \\cdots \\times \\left(\\dfrac{1}{2025} + 1\\right)$",
            "$= \\dfrac{2}{1} \\times \\dfrac{3}{2} \\times \\dfrac{4}{3} \\times \\cdots \\times \\dfrac{2025}{2024} \\times \\dfrac{2026}{2025}$。",
            "相邻两项的分子与分母依次斜向约分（$2$ 与 $2$ 约、$3$ 与 $3$ 约……直到 $2025$ 与 $2025$ 约），最后只剩下第一个分母 $1$ 和最后一个分子 $2026$：",
            "$P = \\dfrac{2026}{1} = 2026$。"
          ],
          "why": "每一个 $\\dfrac{1}{k} + 1 = \\dfrac{k + 1}{k}$，恰好形成完美的连环消去结构，所有中间项瞬间清空。"
        },
        {
          "title": "由不变量求出最后剩下的唯一数",
          "work": [
            "每次操作黑板上的数减少 $1$ 个，经过 $2024$ 次操作后，黑板上恰好只剩下 $2025 - 2024 = 1$ 个数，设为 $S$。",
            "由连乘不变量守恒，此时“所有数加 $1$ 的连乘积”就只有 $S + 1$ 这一项，故 $S + 1 = 2026$。",
            "解得 $S = 2026 - 1 = 2025$。",
            "答：经过 $2024$ 次操作后，黑板上最后剩下的数是 $2025$。"
          ],
          "why": "最后一步千万记得要把前面借来的“$+1$”减回去，得到 $2025$。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$S = 2026 - 1 = 2025$"
      ],
      "check": "换一种打乱的合并顺序试算 $n = 4$（$1, \\dfrac{1}{2}, \\dfrac{1}{3}, \\dfrac{1}{4}$）：先合 $\\dfrac{1}{2}$ 和 $\\dfrac{1}{4}$ 得 $\\dfrac{7}{8}$，先合 $1$ 和 $\\dfrac{1}{3}$ 得 $\\dfrac{5}{3}$，再把 $\\dfrac{7}{8}$ 和 $\\dfrac{5}{3}$ 合并得 $\\dfrac{7}{8} + \\dfrac{5}{3} + \\dfrac{35}{24} = \\dfrac{21 + 40 + 35}{24} = \\dfrac{96}{24} = 4$，确实与顺序无关且恒为 $n$！",
      "scoring": [
        "关键变形与不变量构建（4 分）：正确写出 $(x + y + xy) + 1 = (x + 1)(y + 1)$ 得 2 分；明确指出“每次操作后黑板上所有数加 $1$ 的连乘积保持不变”（与擦数顺序无关）得 2 分。",
        "连乘约分计算（4 分）：正确列出初始连乘积 $\\dfrac{2}{1} \\times \\dfrac{3}{2} \\times \\cdots \\times \\dfrac{2026}{2025}$ 得 2 分；准确约分算出不变量 $2026$ 得 2 分。",
        "反推终值作答（2 分）：列出 $S + 1 = 2026$ 并正确解得最终剩下的数为 $2025$ 得 2 分。"
      ],
      "pitfalls": [
        "算出连乘积 $2026$ 后忘记减 $1$，直接答成 $2026$。",
        "解答题中只按“从左到右依次合并”算出 $1 \\to 2 \\to 3 \\to \\cdots \\to 2025$，没有证明“任意改变擦数顺序结果不变”——在严格阅卷中，未证明顺序无关性（未构造不变量）通常会扣去 $3 \\sim 4$ 分。"
      ],
      "summary": "黑板擦数题的核心套路是“构造不变量”：看到 $x + y + xy$ 立刻加 $1$ 变成 $(x + 1)(y + 1)$，把混合运算转化为乘法守恒，再靠分数连乘约分一步到位。"
    },
    "20": {
      "answer": "14",
      "knowledge": [
        {
          "name": "数列与网格路径的一一对应转化（标数法）",
          "content": "把由 $m$ 个 $0$ 和 $m$ 个 $1$ 组成的数列翻译成方格网上的走路过程：遇到 $0$ 就向右走 $1$ 格，遇到 $1$ 就向上走 $1$ 格，从左下角起点 $(0, 0)$ 走到右上角终点 $(m, m)$。那么“对任意前 $k$ 项，$0$ 的个数不少于 $1$ 的个数”就等价于：**行走过程中，每一步所在点的横坐标永远大于或等于纵坐标**（绝不越过对角线 $y = x$ 进入左上方禁区）！"
        },
        {
          "name": "卡特兰数（Catalan Number）",
          "content": "上面这种“$m$ 个 $0$、$m$ 个 $1$ 且任意前缀里 $0$ 都不少于 $1$”的数列个数，正是组合数学中最著名的**卡特兰数** $C_m$（同样的模型还出现在括号合法匹配、买票找零、进栈出栈顺序等经典问题中）。前几项依次为：$C_1 = 1, C_2 = 2, C_3 = 5, C_4 = 14, C_5 = 42$，通用公式为 $C_m = \\dfrac{1}{m + 1}\\binom{2m}{m} = \\binom{2m}{m} - \\binom{2m}{m - 1}$。"
        }
      ],
      "keys": [
        {
          "q": "$\\{a_n\\}$ 共有 $2m$ 项，其中 $m$ 项为 $0$，$m$ 项为 $1$",
          "m": "当 $m = 4$ 时，数列共 $8$ 项，含 $4$ 个 $0$ 和 $4$ 个 $1$，对应 $4 \\times 4$ 网格上向右走 $4$ 步、向上走 $4$ 步。",
          "at": [
            [
              1,
              "当 $m = 4$ 时，共有 $4$ 个 $0$ 和 $4$ 个 $1$"
            ]
          ]
        },
        {
          "q": "对任意 $k \\le 2m$，$a_1, a_2, \\cdots, a_k$ 中 $0$ 的个数不少于 $1$ 的个数",
          "m": "翻译到网格上就是每一步的“向右总步数 $x \\ge$ 向上总步数 $y$”，路径始终停留在对角线 $y = x$ 及其右下方区域。",
          "at": [
            [
              1,
              "任意时刻都满足 $x \\ge y$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不同的“规范 $01$ 数列”共有多少个？请给出上述结果的依据",
          "m": "不仅要算出 $14$ 个，还要用网格标数法（或完备分类枚举）给出清晰严密的推理依据。"
        }
      ],
      "idea": "把抽象的“规范 $01$ 数列”翻译成小朋友都看得懂的网格走路问题：把“写一个 $0$”看成向右走 $1$ 格，把“写一个 $1$”看成向上走 $1$ 格。共有 $4$ 个 $0$ 和 $4$ 个 $1$，就是要从 $(0, 0)$ 走到 $(4, 4)$；而“前 $k$ 项中 $0$ 不少于 $1$”就是全程绝不能越过对角线 $y = x$。在允许行走的下半三角网格里用标数法一步步累加，立刻清晰标出终点为 $14$，同时还可按前缀有序穷举出全部 $14$ 个数列作为双重依据！",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 384 260\" width=\"384\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><defs><marker id=\"ssfz26_sq20_arr\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#475569\"/></marker></defs><polygon points=\"54,210 54,34 230,34\" fill=\"#fff1f2\" stroke=\"none\"/><line x1=\"54\" y1=\"210\" x2=\"98\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"98\" y1=\"210\" x2=\"142\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"98\" y1=\"210\" x2=\"98\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"142\" y1=\"210\" x2=\"186\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"142\" y1=\"210\" x2=\"142\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"210\" x2=\"230\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"210\" x2=\"186\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"230\" y1=\"210\" x2=\"230\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"98\" y1=\"166\" x2=\"142\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"142\" y1=\"166\" x2=\"186\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"142\" y1=\"166\" x2=\"142\" y2=\"122\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"166\" x2=\"230\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"166\" x2=\"186\" y2=\"122\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"230\" y1=\"166\" x2=\"230\" y2=\"122\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"142\" y1=\"122\" x2=\"186\" y2=\"122\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"122\" x2=\"230\" y2=\"122\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"122\" x2=\"186\" y2=\"78\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"230\" y1=\"122\" x2=\"230\" y2=\"78\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"78\" x2=\"230\" y2=\"78\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"230\" y1=\"78\" x2=\"230\" y2=\"34\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"54\" y1=\"210\" x2=\"230\" y2=\"34\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/><text x=\"108\" y=\"90\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#e11d48\">禁区（1 比 0 多）</text><line x1=\"54\" y1=\"234\" x2=\"248\" y2=\"234\" stroke=\"#475569\" stroke-width=\"1.4\" marker-end=\"url(#ssfz26_sq20_arr)\"/><text x=\"142\" y=\"252\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">填 0：向右走 1 格（共 4 步）</text><line x1=\"28\" y1=\"210\" x2=\"28\" y2=\"22\" stroke=\"#475569\" stroke-width=\"1.4\" marker-end=\"url(#ssfz26_sq20_arr)\"/><text x=\"18\" y=\"122\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\" transform=\"rotate(-90 18 122)\">填 1：向上走 1 格</text><circle cx=\"54\" cy=\"210\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"54\" y=\"214.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">1</text><circle cx=\"98\" cy=\"210\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"98\" y=\"214.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">1</text><circle cx=\"142\" cy=\"210\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"142\" y=\"214.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">1</text><circle cx=\"186\" cy=\"210\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"186\" y=\"214.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">1</text><circle cx=\"230\" cy=\"210\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"230\" y=\"214.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">1</text><circle cx=\"98\" cy=\"166\" r=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"98\" y=\"170.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">1</text><circle cx=\"142\" cy=\"166\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"142\" y=\"170.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">2</text><circle cx=\"186\" cy=\"166\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"186\" y=\"170.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">3</text><circle cx=\"230\" cy=\"166\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"230\" y=\"170.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">4</text><circle cx=\"142\" cy=\"122\" r=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"142\" y=\"126.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">2</text><circle cx=\"186\" cy=\"122\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"186\" y=\"126.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">5</text><circle cx=\"230\" cy=\"122\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"230\" y=\"126.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">9</text><circle cx=\"186\" cy=\"78\" r=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"186\" y=\"82.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">5</text><circle cx=\"230\" cy=\"78\" r=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"230\" y=\"82.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">14</text><circle cx=\"230\" cy=\"34\" r=\"12\" fill=\"#e11d48\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"230\" y=\"38.5\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#ffffff\">14</text><text x=\"278\" y=\"64\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">终点 (4,4) = 14</text><text x=\"278\" y=\"88\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#334155\">对角线标数：</text><text x=\"278\" y=\"108\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#1d4ed8\">C₁ = 1</text><text x=\"278\" y=\"128\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#1d4ed8\">C₂ = 2</text><text x=\"278\" y=\"148\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#1d4ed8\">C₃ = 5</text><text x=\"278\" y=\"168\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">C₄ = 14</text></svg>",
          "caption": "将“规范 $01$ 数列”转化为 $4 \\times 4$ 网格上不越过红色对角线 $y = x$ 的最短路径，用标数法逐点累加直达终点 $(4, 4) = 14$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "红虚对角线 $y = x$（左上方粉红区为禁区）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "合法网格各路口标数（左 $+$ 下）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "终点 $(4, 4)$ 对应总走法数 $14$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "建立“规范 $01$ 数列”与网格路径的一一对应",
          "work": [
            "当 $m = 4$ 时，共有 $4$ 个 $0$ 和 $4$ 个 $1$，总计 $8$ 项。",
            "在平面 $4 \\times 4$ 网格上，从左下角 $(0, 0)$ 出发，规定数列中每出现一个 $0$ 就向右走 $1$ 格（横坐标 $x$ 加 $1$），每出现一个 $1$ 就向上走 $1$ 格（纵坐标 $y$ 加 $1$）。",
            "走完 $8$ 项后必恰好到达右上角 $(4, 4)$。走过前 $k$ 项到达点 $(x, y)$ 时，$x$ 就是前 $k$ 项中 $0$ 的个数，$y$ 就是前 $k$ 项中 $1$ 的个数。",
            "因此，“对任意 $k \\le 8$，$0$ 的个数不少于 $1$ 的个数”完全等价于：路径上任意时刻都满足 $x \\ge y$（即只能在对角线 $y = x$ 及右下方行走，不能进入左上方 $y > x$ 的区域）。",
            "每一个“规范 $01$ 数列”都唯一对应一条这样的合法路径，反之亦然，故只需数清合法路径条数。"
          ],
          "why": "建立严格的一一对应后，抽象的数列计数问题立刻变成了直观、可视觉验证的网格标数问题，这是竞赛解答题最受青睐的满分论证方式。"
        },
        {
          "title": "用标数法在合法半网格上逐层算出终点走法数",
          "work": [
            "记 $f(x, y)$ 为从 $(0, 0)$ 沿合法网格走到 $(x, y)$（$0 \\le y \\le x \\le 4$）的路径数。对每个合法格点，它只能从左邻点 $(x - 1, y)$（若满足 $x - 1 \\ge y$）或下邻点 $(x, y - 1)$（若 $y \\ge 1$）走来，因此按行（从 $y = 0$ 到 $y = 4$）逐层标数：",
            "- 第 $0$ 层（$y = 0$）：$f(0,0) = 1,\\ f(1,0) = 1,\\ f(2,0) = 1,\\ f(3,0) = 1,\\ f(4,0) = 1$；",
            "- 第 $1$ 层（$y = 1$）：$f(1,1) = f(1,0) = 1$（左边 $(0,1)$ 在禁区不算），$f(2,1) = 1 + 1 = 2$，$f(3,1) = 2 + 1 = 3$，$f(4,1) = 3 + 1 = 4$；",
            "- 第 $2$ 层（$y = 2$）：$f(2,2) = f(2,1) = 2$，$f(3,2) = 2 + 3 = 5$，$f(4,2) = 5 + 4 = 9$；",
            "- 第 $3$ 层（$y = 3$）：$f(3,3) = f(3,2) = 5$，$f(4,3) = 5 + 9 = 14$；",
            "- 第 $4$ 层（$y = 4$）：$f(4,4) = f(4,3) = 14$。",
            "由此得出：当 $m = 4$ 时，不同的“规范 $01$ 数列”共有 $14$ 个。"
          ],
          "why": "对角线上的点 $(k, k)$ 的左侧点 $(k - 1, k)$ 位于禁区，所以对角线上的数直接等于它正下方的数，逐行加到 $(4, 4)$ 稳妥得出 $14$。"
        },
        {
          "title": "按字典序分类列举全部 $14$ 个数列（完备验证依据）",
          "work": [
            "因为首项必为 $0$、末项必为 $1$，还可按开头前几位分类把全部 $14$ 个合法数列不重不漏地列出核对：",
            "- 以 $0000$ 开头（$1$ 个）：$00001111$；",
            "- 以 $0001$ 开头（$3$ 个）：$00010111$、$00011011$、$00011101$；",
            "- 以 $001$ 开头（$5$ 个）：$00100111$、$00101011$、$00101101$、$00110011$、$00110101$；",
            "- 以 $01$ 开头（$5$ 个，首两项 $01$ 已平衡，余下 $6$ 项恰为 $m = 3$ 的规范 $01$ 数列）：$01000111$、$01001011$、$01001101$、$01010011$、$01010101$。",
            "四类互不重叠且穷尽所有可能，合计 $1 + 3 + 5 + 5 = 14$ 个，与标数法结果完全一致！"
          ],
          "why": "小学高年级或小升初同学如果既给出网格标数法（或递推依据），又顺手按字典序穷举全部 $14$ 个核验，论述就会无懈可击。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "不同的“规范 $01$ 数列”共有 $14$ 个"
      ],
      "check": "用卡特兰数通项公式验证：$C_m = \\dfrac{1}{m + 1}\\binom{2m}{m}$，代入 $m = 4$ 得 $C_4 = \\dfrac{1}{5} \\times \\dfrac{8 \\times 7 \\times 6 \\times 5}{4 \\times 3 \\times 2 \\times 1} = \\dfrac{70}{5} = 14$；也可用递推式 $C_4 = C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0 = 1\\times 5 + 1\\times 2 + 2\\times 1 + 5\\times 1 = 14$ 验证，丝毫不差！",
      "scoring": [
        "正确转化或合理分类（4 分）：建立规范 $01$ 数列与不越过对角线的 $4 \\times 4$ 网格路径的一一对应（或按首段首次平衡点建立递推 / 按字典序完整分大类）得 4 分。",
        "严密推理与计算过程（4 分）：清晰画出标数过程并无误算到 $f(4, 4) = 14$（或不重不漏列出全部 $14$ 个合法数列并说明完备性）得 4 分。",
        "最终结论明确（2 分）：准确得出共有 $14$ 个不同的“规范 $01$ 数列”得 2 分。"
      ],
      "pitfalls": [
        "把“规范 $01$ 数列”误解成只要开头是 $0$、结尾是 $1$ 就行，直接算成中间 $6$ 位任选 $3$ 个 $0$ 的 $\\binom{6}{3} = 20$ 种——这样会混进像 $01100011$（前 $3$ 项里 $1$ 比 $0$ 多）等 $6$ 个非法数列。",
        "解答题要求“给出上述结果的依据”，若只写一个孤零零的答案 $14$（或只背一句“由卡特兰数公式得 $14$”而不解释来历），拿不到过程分。"
      ],
      "summary": "遇到“任意前 $k$ 项中 A 不少于 B”的计数题，马上联想**不越对角线的网格标数法（卡特兰数模型）**，既直观好画，又能轻松写出满分解答依据。"
    }
  }
};
