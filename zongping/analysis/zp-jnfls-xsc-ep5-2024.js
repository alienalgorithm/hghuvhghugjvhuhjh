/* 济南外国语学校小升初数学真题精选（第5期）· 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-jnfls-xsc-ep5-2024"] = {
  "q": {
    "1": {
      "answer": "617",
      "knowledge": [
        {
          "name": "积不变规律",
          "content": "在乘法算式中，一个因数乘一个不为 $0$ 的数，另一个因数除以同一个数，积保持不变。例如 $617 \\times 0.32 = (617 \\div 100) \\times (0.32 \\times 100) = 6.17 \\times 32$。当算式中出现数字相同但小数点位置不同的数时，优先用它统一公因数。"
        },
        {
          "name": "乘法分配律的逆用（提取公因数）",
          "content": "$a \\times b + a \\times c + a \\times d = a \\times (b + c + d)$。当多个乘法项含有相同的因数，且其余因数相加能凑成整十、整百、整千数时，提取公因数可以大幅简化计算。"
        }
      ],
      "keys": [
        {
          "q": "$6.17 \\times 23 + 6.17 \\times 45 + 617 \\times 0.32$",
          "m": "前两项已经含有相同因数 $6.17$，第三项的 $617$ 与 $6.17$ 数字相同、小数点差两位，可用积不变规律统一成公因数 $6.17$ 后再提取公因数。",
          "at": [
            [
              1,
              "$617 \\times 0.32 = (617 \\div 100) \\times (0.32 \\times 100) = 6.17 \\times 32$"
            ],
            [
              2,
              "$6.17 \\times 23 + 6.17 \\times 45 + 6.17 \\times 32$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算：",
          "m": "先统一公因数，再提取公因数凑整算出最终数值。"
        }
      ],
      "idea": "先利用积不变规律把第三项 $617 \\times 0.32$ 改写成 $6.17 \\times 32$，使三项都含有公因数 $6.17$；再逆用乘法分配律提取 $6.17$，括号内 $23 + 45 + 32$ 恰好凑成 $100$，直接口算得出 $617$。",
      "steps": [
        {
          "title": "用积不变规律统一公因数",
          "work": [
            "观察原式的三项乘法：前两项都有因数 $6.17$，第三项中的 $617$ 与 $6.17$ 数字相同，只是小数点向右移了两位（扩大到原来的 $100$ 倍）。",
            "根据积不变规律，把 $617$ 除以 $100$，同时把 $0.32$ 乘 $100$，乘积不变：",
            "$617 \\times 0.32 = (617 \\div 100) \\times (0.32 \\times 100) = 6.17 \\times 32$。"
          ],
          "why": "看到 $6.17$ 和 $617$ 这对“数字相同、小数点位置不同”的数，马上想到用积不变规律把它们统一成同一个公因数 $6.17$。"
        },
        {
          "title": "逆用乘法分配律凑整计算",
          "work": [
            "将改写后的第三项代回原式，得原式为 $6.17 \\times 23 + 6.17 \\times 45 + 6.17 \\times 32$。",
            "提取三项共同的因数 $6.17$（乘法分配律逆用），得 $6.17 \\times (23 + 45 + 32)$。",
            "先计算括号里面的加法：$23 + 45 + 32 = 68 + 32 = 100$。",
            "再把小数点向右移动两位完成乘法：$6.17 \\times 100 = 617$。"
          ],
          "why": "提取公因数后，剩下的三个数 $23$、$45$、$32$ 之和恰好是整百数 $100$，避免了繁琐的小数竖式计算。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$6.17 \\times 100 = 617$"
      ],
      "check": "分项直接计算验算：$6.17 \\times 23 = 141.91$，$6.17 \\times 45 = 277.65$，$617 \\times 0.32 = 197.44$，三数相加 $141.91 + 277.65 + 197.44 = 419.56 + 197.44 = 617$，与简便算法结果完全一致。",
      "pitfalls": [
        "调整小数点时方向弄反：把 $617$ 除以 $100$ 变成 $6.17$ 后，忘记把另一个因数 $0.32$ 同时乘 $100$，错写成 $6.17 \\times 0.32$ 或 $6.17 \\times 3.2$，导致算错。",
        "计算 $23 + 45 + 32$ 时心算进位失误算成 $90$ 或 $110$；可以先算 $23 + 32 = 55$，再算 $55 + 45 = 100$，更稳妥。"
      ],
      "summary": "遇到小数加乘混合运算且各项含相似数字时，先用积不变规律统一小数点凑出公因数，再逆用乘法分配律凑整计算。"
    },
    "2": {
      "answer": "$\\frac{1}{12}$",
      "knowledge": [
        {
          "name": "乘法计数原理（搭配问题）",
          "content": "完成一件事需要分两步，第一步有 $m$ 种不同的选法，第二步有 $n$ 种不同的选法，则完成这件事一共有 $m \\times n$ 种不同的搭配方法。"
        },
        {
          "name": "等可能事件的概率（可能性）计算",
          "content": "当所有结果出现的机会均等时，某事件发生的可能性 $= \\dfrac{\\text{符合条件的结果数}}{\\text{全部等可能的结果总数}}$，结果通常写成最简分数。"
        }
      ],
      "keys": [
        {
          "q": "由一种面点与一种饮品组成",
          "m": "选早餐分“选面点”和“选饮品”两步完成，全部搭配种数用两步选法数相乘得到。",
          "at": [
            [
              1,
              "总搭配数 $= 3 \\times 4 = 12$（种）"
            ]
          ]
        },
        {
          "q": "面点有花卷、面包、油条",
          "m": "面点共有 $3$ 种等可能的选择，其中“面包”是 $1$ 种。",
          "at": [
            [
              1,
              "面点有 $3$ 种选择"
            ]
          ]
        },
        {
          "q": "饮品有稀饭、牛奶、果汁、豆浆",
          "m": "饮品共有 $4$ 种等可能的选择，其中“牛奶”是 $1$ 种。",
          "at": [
            [
              1,
              "饮品有 $4$ 种选择"
            ]
          ]
        },
        {
          "goal": true,
          "q": "面包搭配牛奶的可能性是",
          "m": "求出“面包搭配牛奶”这一种方案占全部等可能方案的几分之几。"
        }
      ],
      "idea": "先用乘法计数原理（或画树状图）求出 $3$ 种面点与 $4$ 种饮品一共能组成 $3 \\times 4 = 12$ 种等可能的早餐搭配，再找出“面包搭配牛奶”占其中的 $1$ 种，用 $1$ 除以 $12$ 即得可能性。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 440 268\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><text x=\"36\" y=\"20\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\">起点</text><text x=\"132\" y=\"20\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\">面点（3种）</text><text x=\"252\" y=\"20\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\">饮品（4种）</text><text x=\"366\" y=\"20\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\">搭配结果（共12种）</text><line x1=\"54\" y1=\"145\" x2=\"104\" y2=\"68.5\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><line x1=\"160\" y1=\"68.5\" x2=\"228\" y2=\"40\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"44\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">稀饭</text><text x=\"366\" y=\"44\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">花卷 + 稀饭</text><line x1=\"160\" y1=\"68.5\" x2=\"228\" y2=\"59\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"63\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">牛奶</text><text x=\"366\" y=\"63\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">花卷 + 牛奶</text><line x1=\"160\" y1=\"68.5\" x2=\"228\" y2=\"78\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"82\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">果汁</text><text x=\"366\" y=\"82\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">花卷 + 果汁</text><line x1=\"160\" y1=\"68.5\" x2=\"228\" y2=\"97\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"101\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">豆浆</text><text x=\"366\" y=\"101\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">花卷 + 豆浆</text><line x1=\"54\" y1=\"145\" x2=\"104\" y2=\"144.5\" stroke=\"#e11d48\" stroke-width=\"2.2\"/><line x1=\"160\" y1=\"144.5\" x2=\"228\" y2=\"116\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"120\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">稀饭</text><text x=\"366\" y=\"120\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">面包 + 稀饭</text><line x1=\"160\" y1=\"144.5\" x2=\"228\" y2=\"135\" stroke=\"#e11d48\" stroke-width=\"2.2\"/><rect x=\"228\" y=\"126.5\" width=\"48\" height=\"17\" rx=\"4\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"252\" y=\"139\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#be123c\">牛奶</text><line x1=\"276\" y1=\"135\" x2=\"310\" y2=\"135\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><rect x=\"310\" y=\"126\" width=\"116\" height=\"18\" rx=\"4\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"368\" y=\"139\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#be123c\">面包 + 牛奶 ✓</text><line x1=\"160\" y1=\"144.5\" x2=\"228\" y2=\"154\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"158\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">果汁</text><text x=\"366\" y=\"158\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">面包 + 果汁</text><line x1=\"160\" y1=\"144.5\" x2=\"228\" y2=\"173\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"177\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">豆浆</text><text x=\"366\" y=\"177\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">面包 + 豆浆</text><line x1=\"54\" y1=\"145\" x2=\"104\" y2=\"220.5\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><line x1=\"160\" y1=\"220.5\" x2=\"228\" y2=\"192\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"196\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">稀饭</text><text x=\"366\" y=\"196\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">油条 + 稀饭</text><line x1=\"160\" y1=\"220.5\" x2=\"228\" y2=\"211\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"215\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">牛奶</text><text x=\"366\" y=\"215\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">油条 + 牛奶</text><line x1=\"160\" y1=\"220.5\" x2=\"228\" y2=\"230\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">果汁</text><text x=\"366\" y=\"234\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">油条 + 果汁</text><line x1=\"160\" y1=\"220.5\" x2=\"228\" y2=\"249\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><text x=\"252\" y=\"253\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#334155\">豆浆</text><text x=\"366\" y=\"253\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" fill=\"#64748b\">油条 + 豆浆</text><rect x=\"16\" y=\"132\" width=\"40\" height=\"26\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.4\"/><text x=\"36\" y=\"149.5\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1e293b\">早餐</text><rect x=\"104\" y=\"56.5\" width=\"56\" height=\"24\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"132\" y=\"73.0\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1e293b\">花卷</text><rect x=\"104\" y=\"132.5\" width=\"56\" height=\"24\" rx=\"5\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><text x=\"132\" y=\"149.0\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#be123c\">面包</text><rect x=\"104\" y=\"208.5\" width=\"56\" height=\"24\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"132\" y=\"225.0\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1e293b\">油条</text></svg>",
          "caption": "面点与饮品搭配树状图：共 $3 \\times 4 = 12$ 种等可能搭配，其中“面包 + 牛奶”仅占 $1$ 种",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "目标搭配路径（面包 + 牛奶，共 $1$ 种）"
            },
            {
              "color": "#94a3b8",
              "style": "solid",
              "label": "其余等可能搭配路径（共 $11$ 种）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "用乘法原理与树状图求全部搭配总数",
          "work": [
            "准备一份早餐分为两步：第一步选面点，面点有 $3$ 种选择（花卷、面包、油条）；第二步选饮品，饮品有 $4$ 种选择（稀饭、牛奶、果汁、豆浆）。",
            "每选定 $1$ 种面点，都可以分别搭配 $4$ 种不同的饮品（如图解中的树状图所示）。",
            "由乘法计数原理，全部等可能的早餐搭配共有：总搭配数 $= 3 \\times 4 = 12$（种）。"
          ],
          "why": "求可能性必须先不重不漏地求出所有等可能结果的总数，分步选物用乘法最清晰。"
        },
        {
          "title": "计算“面包搭配牛奶”的可能性",
          "work": [
            "在这 $12$ 种等可能的搭配中，“面包搭配牛奶”只有其中特定的 $1$ 种（图中红色加粗分支）。",
            "由可能性公式 $\\text{可能性} = \\dfrac{\\text{符合条件的种数}}{\\text{全部搭配总数}}$，得面包搭配牛奶的可能性为 $\\dfrac{1}{12}$。"
          ],
          "why": "因为每种搭配被选中的机会均等，直接用目标搭配数 $1$ 除以总搭配数 $12$ 就得到所求结果。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "可能性为 $\\dfrac{1}{12}$"
      ],
      "check": "用分步可能性相乘验算：选到面包的可能性是 $\\dfrac{1}{3}$，选到牛奶的可能性是 $\\dfrac{1}{4}$，面点与饮品的选择互不影响，同时选中的可能性为 $\\dfrac{1}{3} \\times \\dfrac{1}{4} = \\dfrac{1}{12}$，结果一致。",
      "pitfalls": [
        "误把两步搭配用加法计算：把总搭配数错算成 $3 + 4 = 7$ 种，从而错填 $\\dfrac{1}{7}$。记住“分步完成用乘法，分类完成才用加法”。",
        "没有按“总种数”计数，直接把 $1$ 种面点加 $1$ 种饮品错写成 $\\dfrac{2}{7}$。"
      ],
      "summary": "遇到“两类物品各选一种”求可能性的问题，先用两类数量相乘算出全部等可能搭配总数，再用符合条件的搭配数除以总数。"
    },
    "3": {
      "answer": "$(27, 54, 2916)$",
      "knowledge": [
        {
          "name": "数组找规律（纵向看序号、横向看运算）",
          "content": "面对多组有序数组时，先把每组里相同位置的数竖着排在一起，找出每个位置与组号 $n$ 的关系；再横着观察同一组内相邻两个数之间的倍比或乘方关系，就能快速写出第 $n$ 组的通用规律。"
        },
        {
          "name": "两位数平方的简便计算",
          "content": "计算像 $54^2 = 54 \\times 54$ 这样的两位数平方时，可把其中一个因数拆成整十数与一位数的和（如 $54 \\times (50 + 4)$），用乘法分配律分段算出再相加，降低竖式进位出错率。"
        }
      ],
      "keys": [
        {
          "q": "成功打开了前三把锁",
          "m": "结合题图读取前三把锁的密码 $(1, 2, 4)$、$(2, 4, 16)$、$(3, 6, 36)$，从中提炼通用规律。",
          "at": [
            [
              1,
              "前三把锁的密码依次为 $(1, 2, 4)$、$(2, 4, 16)$、$(3, 6, 36)$"
            ]
          ]
        },
        {
          "q": "第 $27$ 把锁",
          "m": "把序号 $n = 27$ 代入总结出的三数规律，依次求出三个位置上的具体数值。",
          "at": [
            [
              2,
              "把 $n = 27$ 代入规律"
            ]
          ]
        },
        {
          "goal": true,
          "q": "打开第 $27$ 把锁的密码是",
          "m": "按题目图中的括号与逗号格式写出三个数组成的密码。"
        }
      ],
      "idea": "把前三把锁的密码按第 $1$、$2$、$3$ 个位置分别对齐观察，发现第 $1$ 个数就是锁的序号 $n$，第 $2$ 个数是第 $1$ 个数的 $2$ 倍，第 $3$ 个数是第 $2$ 个数的平方，最后代入 $n = 27$ 逐个算出即可。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 440 216\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><defs><marker id=\"q3-arr-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"q3-arr-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#e11d48\"/></marker></defs><text x=\"54\" y=\"22\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\">锁的序号</text><text x=\"146\" y=\"22\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\">第 1 个数</text><text x=\"252\" y=\"22\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#2563eb\">第 2 个数</text><text x=\"372\" y=\"22\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#e11d48\">第 3 个数</text><line x1=\"16\" y1=\"67\" x2=\"424\" y2=\"67\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1f2937\">第 1 把锁</text><text x=\"146\" y=\"57\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"600\" fill=\"#1f2937\">1</text><line x1=\"170\" y1=\"52\" x2=\"218\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-b)\"/><text x=\"194\" y=\"47\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#2563eb\">×2</text><text x=\"252\" y=\"57\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"600\" fill=\"#1d4ed8\">2</text><line x1=\"280\" y1=\"52\" x2=\"332\" y2=\"52\" stroke=\"#e11d48\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-r)\"/><text x=\"306\" y=\"47\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#e11d48\">平方</text><text x=\"372\" y=\"57\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"700\" fill=\"#be123c\">4</text><line x1=\"16\" y1=\"101\" x2=\"424\" y2=\"101\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"54\" y=\"90\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1f2937\">第 2 把锁</text><text x=\"146\" y=\"91\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"600\" fill=\"#1f2937\">2</text><line x1=\"170\" y1=\"86\" x2=\"218\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-b)\"/><text x=\"194\" y=\"81\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#2563eb\">×2</text><text x=\"252\" y=\"91\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"600\" fill=\"#1d4ed8\">4</text><line x1=\"280\" y1=\"86\" x2=\"332\" y2=\"86\" stroke=\"#e11d48\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-r)\"/><text x=\"306\" y=\"81\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#e11d48\">平方</text><text x=\"372\" y=\"91\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"700\" fill=\"#be123c\">16</text><line x1=\"16\" y1=\"135\" x2=\"424\" y2=\"135\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"54\" y=\"124\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1f2937\">第 3 把锁</text><text x=\"146\" y=\"125\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"600\" fill=\"#1f2937\">3</text><line x1=\"170\" y1=\"120\" x2=\"218\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-b)\"/><text x=\"194\" y=\"115\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#2563eb\">×2</text><text x=\"252\" y=\"125\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"600\" fill=\"#1d4ed8\">6</text><line x1=\"280\" y1=\"120\" x2=\"332\" y2=\"120\" stroke=\"#e11d48\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-r)\"/><text x=\"306\" y=\"115\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#e11d48\">平方</text><text x=\"372\" y=\"125\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"700\" fill=\"#be123c\">36</text><rect x=\"10\" y=\"141\" width=\"420\" height=\"28\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.2\" stroke-dasharray=\"5 3\"/><text x=\"54\" y=\"160\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"600\" fill=\"#1f2937\">第 n 把锁</text><text x=\"146\" y=\"161\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15.5\" font-weight=\"600\" fill=\"#1f2937\">n</text><line x1=\"170\" y1=\"156\" x2=\"218\" y2=\"156\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-b)\"/><text x=\"194\" y=\"151\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#2563eb\">×2</text><text x=\"252\" y=\"161\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15.5\" font-weight=\"600\" fill=\"#1d4ed8\">2n</text><line x1=\"280\" y1=\"156\" x2=\"332\" y2=\"156\" stroke=\"#e11d48\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-r)\"/><text x=\"306\" y=\"151\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#e11d48\">平方</text><text x=\"372\" y=\"161\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"15.5\" font-weight=\"700\" fill=\"#be123c\">(2n)²</text><rect x=\"10\" y=\"176\" width=\"420\" height=\"30\" rx=\"6\" fill=\"#fff1f2\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><text x=\"54\" y=\"196\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#be123c\">第 27 把锁</text><text x=\"146\" y=\"197\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"700\" fill=\"#be123c\">27</text><line x1=\"170\" y1=\"192\" x2=\"218\" y2=\"192\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-b)\"/><text x=\"194\" y=\"187\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"11.5\" font-weight=\"600\" fill=\"#2563eb\">×2</text><text x=\"252\" y=\"197\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"700\" fill=\"#1d4ed8\">54</text><line x1=\"280\" y1=\"192\" x2=\"332\" y2=\"192\" stroke=\"#e11d48\" stroke-width=\"1.6\" marker-end=\"url(#q3-arr-r)\"/><text x=\"306\" y=\"187\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"#e11d48\">平方</text><text x=\"372\" y=\"197\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\"  font-size=\"15.5\" font-weight=\"700\" fill=\"#be123c\">2916</text></svg>",
          "caption": "密码规律对照表：第 $n$ 把锁的三个数依次为 $n$、$2n$、$(2n)^2$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "第 $1$ 个数乘 $2$ 得到第 $2$ 个数"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第 $2$ 个数平方（自己乘自己）得到第 $3$ 个数"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "分位置对比前三把锁，总结密码规律",
          "work": [
            "从题图读出，前三把锁的密码依次为 $(1, 2, 4)$、$(2, 4, 16)$、$(3, 6, 36)$。",
            "看第 $1$ 个数：依次是 $1$、$2$、$3$，正好等于锁的序号，所以第 $n$ 把锁的第 $1$ 个数是 $n$。",
            "看第 $2$ 个数：依次是 $2$、$4$、$6$，对比第 $1$ 个数有 $2 = 1 \\times 2$、$4 = 2 \\times 2$、$6 = 3 \\times 2$，正好是第 $1$ 个数的 $2$ 倍，即 $2n$（图中蓝色箭头所示）。",
            "看第 $3$ 个数：依次是 $4$、$16$、$36$，对比第 $2$ 个数有 $4 = 2 \\times 2 = 2^2$、$16 = 4 \\times 4 = 4^2$、$36 = 6 \\times 6 = 6^2$，正好是第 $2$ 个数的平方，即 $(2n)^2$（图中红色箭头所示）。",
            "综上，第 $n$ 把锁的密码规律是 $(n,\\, 2n,\\, (2n)^2)$。"
          ],
          "why": "前三组密码的三个数呈层层递推关系，按位置逐列写出与序号的对应关系，规律一目了然。"
        },
        {
          "title": "代入序号 $n = 27$ 算出第 $27$ 把锁的密码",
          "work": [
            "把 $n = 27$ 代入规律 $(n,\\, 2n,\\, (2n)^2)$，逐一计算三个数：",
            "第 $1$ 个数 $= 27$。",
            "第 $2$ 个数 $= 27 \\times 2 = 54$。",
            "第 $3$ 个数 $= 54 \\times 54 = 54 \\times (50 + 4) = 2700 + 216 = 2916$。",
            "所以打开第 $27$ 把锁的密码是 $(27, 54, 2916)$。"
          ],
          "why": "计算 $54^2$ 时把 $54$ 拆成 $50 + 4$ 再用乘法分配律，既快又能减少进位错漏。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$(27, 54, 2916)$"
      ],
      "check": "换一种角度验证第 $3$ 个数：$4 = 4 \\times 1^2$，$16 = 4 \\times 2^2$，$36 = 4 \\times 3^2$，即第 $3$ 个数也等于 $4n^2$；当 $n = 27$ 时，$27^2 = 729$，$4 \\times 729 = 2916$，两种算法完全一致。",
      "pitfalls": [
        "误把第 $3$ 个数的规律当成“第 $2$ 个数乘 $2$”：因为第 $1$ 把锁里 $4$ 既等于 $2 \\times 2$ 又等于 $2^2$，只看第一把锁会误判，必须用第 $2$、$3$ 把锁（$4^2 = 16$、$6^2 = 36$）验证规律。",
        "把第 $3$ 个数错算成 $27^2 = 729$ 而忘记乘 $4$，或者算 $54 \\times 54$ 时进位出错。"
      ],
      "summary": "数组找规律先竖看每列与序号 $n$ 的关系，再横看同组相邻数之间的倍比或平方关系，且务必用全部已知组验证无误后再代入所求序号。"
    },
    "4": {
      "answer": "25",
      "knowledge": [
        {
          "name": "封闭路线植树问题规律",
          "content": "在圆形、正方形等首尾相连的封闭图形四周等距离摆物或植树时，每一盆花（或每一棵树）都可以一一对应它顺时针方向紧邻的那一段间隔，因此：间隔数 $=$ 棵数（盆数），总周长 $=$ 间距 $\\times$ 盆数。"
        },
        {
          "name": "圆的周长与半径的关系",
          "content": "设圆的半径为 $r$、直径为 $d$、周长为 $C$，则 $C = \\pi d = 2\\pi r$；已知周长反求半径时，$r = C \\div (2\\pi)$。"
        }
      ],
      "keys": [
        {
          "q": "圆形水池边",
          "m": "圆形是首尾相接的封闭图形，按封闭路线植树规律，间隔数正好等于花盆数，不加 $1$ 也不减 $1$。",
          "at": [
            [
              1,
              "圆形是封闭路线，间隔数等于花盆数"
            ]
          ]
        },
        {
          "q": "每隔 $3.14$ 分米摆一盆花，一共摆了 $50$ 盆花",
          "m": "共有 $50$ 个间隔，每段长 $3.14$ 分米，相乘即得圆的周长。",
          "at": [
            [
              1,
              "圆的周长 $C = 50 \\times 3.14$（分米）"
            ]
          ]
        },
        {
          "q": "$\\pi$ 取 $3.14$",
          "m": "周长算式中已经含有因数 $3.14$，代入 $C = 2\\pi r$ 后两边可直接同除以 $3.14$ 消去小数。",
          "at": [
            [
              2,
              "把 $\\pi = 3.14$ 代入圆的周长公式"
            ]
          ]
        },
        {
          "goal": true,
          "q": "圆形游泳池的半径是",
          "m": "由圆的周长反推出半径 $r$，注意最后要除以 $2$，不要停在直径。"
        }
      ],
      "idea": "先依据封闭图形“间隔数等于盆数”的规律，算出圆形水池的周长为 $50 \\times 3.14$ 分米；再代入圆周长公式 $C = 2\\pi r$，两边直接消去 $3.14$ 求出直径 $50$ 分米，最后除以 $2$ 得到半径 $25$ 分米。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 420 232\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><circle cx=\"132.0\" cy=\"118.0\" r=\"78.0\" fill=\"#dbeafe\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><path d=\"M 171.0 50.5 A 78.0 78.0 0 0 1 199.5 79.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\"/><circle cx=\"132.0\" cy=\"40.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"171.0\" cy=\"50.5\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"199.5\" cy=\"79.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"210.0\" cy=\"118.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"199.5\" cy=\"157.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"171.0\" cy=\"185.5\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"132.0\" cy=\"196.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"93.0\" cy=\"185.5\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"64.5\" cy=\"157.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"54.0\" cy=\"118.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"64.5\" cy=\"79.0\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><circle cx=\"93.0\" cy=\"50.5\" r=\"4.3\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.2\"/><line x1=\"132.0\" y1=\"118.0\" x2=\"210.0\" y2=\"118.0\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><circle cx=\"132.0\" cy=\"118.0\" r=\"2.8\" fill=\"#111827\"/><text x=\"117.0\" y=\"123.0\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"16\" fill=\"#111827\">O</text><text x=\"169.4\" y=\"110.0\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-style=\"italic\" font-size=\"16\" font-weight=\"600\" fill=\"#e11d48\">r = ?</text><line x1=\"189.3\" y1=\"60.7\" x2=\"204.1\" y2=\"45.9\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"204.1\" y1=\"45.9\" x2=\"232\" y2=\"45.9\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"238\" y=\"49.9\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1d4ed8\">每段间隔 3.14 分米</text><text x=\"132.0\" y=\"220\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" fill=\"#334155\">封闭圆形（共摆 50 盆花）</text><rect x=\"242\" y=\"70\" width=\"166\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/><text x=\"325\" y=\"94\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">封闭路线植树规律</text><line x1=\"256\" y1=\"104\" x2=\"394\" y2=\"104\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"325\" y=\"126\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" fill=\"#16a34a\" font-weight=\"600\">间隔数 = 盆数 = 50</text><text x=\"325\" y=\"150\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" fill=\"#1d4ed8\">周长 C = 50 × 3.14</text><text x=\"325\" y=\"176\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#be123c\">半径 r = C ÷ 2π = 25</text></svg>",
          "caption": "封闭圆形摆花示意图：每一盆花一一对应一段间隔，故 $50$ 盆花对应 $50$ 段间隔",
          "legend": [
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "沿池边等距摆放的花盆（共 $50$ 盆）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "相邻两盆花之间的弧长间隔（每段 $3.14$ 分米）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "所求圆形水池的半径 $r$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "用封闭路线植树规律求出圆的周长",
          "work": [
            "题中沿圆形水池（即所问的圆形游泳池）边缘摆花，圆形是封闭路线，间隔数等于花盆数，因此 $50$ 盆花把圆周分成了 $50$ 段等长的间隔（如图解所示）。",
            "每段间隔长 $3.14$ 分米，由此可得圆的周长 $C = 50 \\times 3.14$（分米）。",
            "这里暂不把 $50 \\times 3.14$ 乘开（乘开为 $157$ 分米），保留乘式便于下一步与 $\\pi = 3.14$ 直接约掉。"
          ],
          "why": "遇到间距恰好是 $3.14$ 或 $3.14$ 的倍数时，保留因数 $3.14$ 不先乘开，下一步除以 $\\pi$ 可以免去小数除法。"
        },
        {
          "title": "利用圆周长公式反求半径",
          "work": [
            "设这个圆形水池的半径为 $r$ 分米，把 $\\pi = 3.14$ 代入圆的周长公式 $C = 2\\pi r$，得：",
            "$2 \\times 3.14 \\times r = 50 \\times 3.14$。",
            "等式两边同时除以 $3.14$，得到直径 $2r = 50$（分米）。",
            "再两边同时除以 $2$，求得半径 $r = 50 \\div 2 = 25$（分米）。"
          ],
          "why": "圆周长除以 $\\pi$ 得到的是直径 $2r$，必须再除以 $2$ 才能得到题目要求的半径 $r$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$r = 50 \\div 2 = 25$"
      ],
      "check": "把半径 $r = 25$ 分米代回检验：圆周长 $C = 2 \\times 3.14 \\times 25 = 50 \\times 3.14 = 157$（分米），每隔 $3.14$ 分米摆一盆花，共摆 $157 \\div 3.14 = 50$（盆），与题目条件完全吻合。",
      "pitfalls": [
        "把封闭圆形当成两端都栽的直路，错把间隔数算成 $50 - 1 = 49$ 个，导致周长算错。",
        "算出 $50 \\times 3.14 \\div 3.14 = 50$ 后直接把直径 $50$ 填作答案，忘记题目问的是“半径”而不是“直径”。"
      ],
      "summary": "圆形周围等距摆物记住两件事：封闭图形“间隔数 $=$ 盆数”，且先保留 $3.14$ 约分求直径，最后别忘除以 $2$ 得半径。"
    },
    "5": {
      "answer": "589",
      "knowledge": [
        {
          "name": "质数与合数的定义",
          "content": "一个大于 $1$ 的自然数，如果除了 $1$ 和它本身以外没有其他因数，就叫做质数（如 $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$）；否则叫做合数（注意 $1$ 既不是质数也不是合数，判断大一点的奇数是否为质数时要注意检查能否被 $3$ 或 $7$ 整除，如 $27 = 3 \\times 9$、$33 = 3 \\times 11$、$39 = 3 \\times 13$ 都是合数）。"
        },
        {
          "name": "和定差小积大规律",
          "content": "当两个正数的和固定不变时，这两个数相差越小（越接近和的一半），它们的乘积就越大；相差越大，乘积越小。"
        }
      ],
      "keys": [
        {
          "q": "和是 $50$ 的两个质数",
          "m": "先把 $50$ 拆成两个质数相加，较小的质数不会超过 $50$ 的一半 $25$，只要检验 $25$ 以内的质数即可。",
          "at": [
            [
              1,
              "按较小的质数不超过 $25$ 从小到大逐一检验"
            ]
          ]
        },
        {
          "q": "乘积尽可能大",
          "m": "两数之和一定时，两数越接近（差越小）乘积越大，因此应在所有合法质数对中挑选最接近 $25$ 的一组。",
          "at": [
            [
              2,
              "两个数的和一定时，两个数越接近，它们的乘积越大"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这两个质数的乘积最大是",
          "m": "算出差最小的那一对质数的乘积。"
        }
      ],
      "idea": "先从不超过 $25$ 的质数里逐一配对，找出全部和为 $50$ 的质数对；再利用“和定差小积大”规律锁定最接近 $25$ 的质数对 $(19, 31)$，相乘得出最大乘积。",
      "steps": [
        {
          "title": "有序枚举所有和是 $50$ 的质数对",
          "work": [
            "因为两个质数的和是 $50$，其中较小的质数一定不超过 $50 \\div 2 = 25$，按较小的质数不超过 $25$ 从小到大逐一检验：",
            "$2 + 48 = 50$（$48$ 是合数，舍去）；$3 + 47 = 50$（$47$ 是质数，保留）；",
            "$5 + 45 = 50$（$45$ 是合数，舍去）；$7 + 43 = 50$（$43$ 是质数，保留）；",
            "$11 + 39 = 50$（$39 = 3 \\times 13$ 是合数，舍去）；$13 + 37 = 50$（$37$ 是质数，保留）；",
            "$17 + 33 = 50$（$33 = 3 \\times 11$ 是合数，舍去）；$19 + 31 = 50$（$31$ 是质数，保留）；",
            "$23 + 27 = 50$（$27 = 3 \\times 9$ 是合数，舍去）。",
            "因此，和是 $50$ 的质数对一共有 $4$ 组：$(3, 47)$、$(7, 43)$、$(13, 37)$、$(19, 31)$。"
          ],
          "why": "按顺序检验 $25$ 以内的全部 $9$ 个质数，既不会漏掉任何一对，也能防止把 $27$、$33$、$39$ 这类能被 $3$ 整除的奇数误当成质数。"
        },
        {
          "title": "利用“和定差小积大”求出最大乘积",
          "work": [
            "根据“和定差小积大”规律：两个数的和一定时，两个数越接近，它们的乘积越大。",
            "比较上述 $4$ 组质数对的两数之差：$47 - 3 = 44$，$43 - 7 = 36$，$37 - 13 = 24$，$31 - 19 = 12$。",
            "其中 $19$ 与 $31$ 的差最小（最接近 $25$），所以乘积最大的一组是 $19$ 和 $31$。",
            "计算乘积：$19 \\times 31 = (20 - 1) \\times 31 = 620 - 31 = 589$。",
            "所以这两个质数的乘积最大是 $589$。"
          ],
          "why": "从中间数 $25$ 向两边找第一对都是质数的数就是 $(19, 31)$，计算 $19 \\times 31$ 时拆成 $(20 - 1) \\times 31$ 口算更快更准。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "乘积最大是 $589$"
      ],
      "check": "把全部 $4$ 组质数对的乘积逐一算出核对：$3 \\times 47 = 141$，$7 \\times 43 = 301$，$13 \\times 37 = 481$，$19 \\times 31 = 589$，确有 $141 < 301 < 481 < 589$，最大乘积确实是 $589$。",
      "pitfalls": [
        "从 $25$ 往外找最接近的质数对时，看到 $23$ 是质数就直接配 $27$，误以为 $27$ 也是质数而错算 $23 \\times 27 = 621$（其实 $27 = 3 \\times 9$ 是合数）。",
        "漏看题目要求“两个质数”，直接按 $25 \\times 25 = 625$ 作答（$25 = 5 \\times 5$ 不是质数）。"
      ],
      "summary": "遇到“和定求两质数最大乘积”问题，从和的一半向两边依次配对，仔细核查两个数是否都是质数（特别注意排除能被 $3$ 或 $7$ 整除的合数），找到的第一对合法质数乘积即最大。"
    },
    "6": {
      "answer": "4.1",
      "knowledge": [
        {
          "name": "比例尺的定义与三个基本关系式",
          "content": "$\\text{比例尺} = \\dfrac{\\text{图上距离}}{\\text{实际距离}}$，由此推得：$\\text{实际距离} = \\text{图上距离} \\div \\text{比例尺}$，$\\text{图上距离} = \\text{实际距离} \\times \\text{比例尺}$。注意计算前图上距离与实际距离的单位必须统一。"
        },
        {
          "name": "实际距离不变时的比例缩放",
          "content": "同一段实际距离画在不同比例尺的地图上，比例尺的分母越大（地图缩得越厉害），图上画出的线段就越短；当比例尺缩小为原来的 $\\dfrac{1}{k}$ 时，图上距离也缩小为原来的 $\\dfrac{1}{k}$。"
        }
      ],
      "keys": [
        {
          "q": "比例尺是 $1:8000000$",
          "m": "第一幅地图上 $1$ 厘米代表实际距离 $8000000$ 厘米，把图上距离乘 $8000000$ 就得到实际距离。",
          "at": [
            [
              1,
              "图上 $1$ 厘米代表实际距离 $8000000$ 厘米"
            ]
          ]
        },
        {
          "q": "$A$、$B$ 两地之间的距离是 $8.2$ 厘米",
          "m": "已知第一幅地图上的图上距离为 $8.2$ 厘米，且 $A$、$B$ 两地的实际距离是不变量。",
          "at": [
            [
              1,
              "实际距离 $= 8.2 \\times 8000000$（厘米）"
            ]
          ]
        },
        {
          "q": "比例尺是 $1:16000000$",
          "m": "第二幅地图上 $1$ 厘米代表实际距离 $16000000$ 厘米，用实际距离除以 $16000000$ 即得新图上距离。",
          "at": [
            [
              2,
              "新图上距离 $= \\dfrac{8.2 \\times 8000000}{16000000}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "应该画 ______ 厘米",
          "m": "求出同一实际距离在第二幅地图上的图上长度（单位为厘米）。"
        }
      ],
      "idea": "抓住 $A$、$B$ 两地的实际距离不变这一核心，先由第一幅地图写出实际距离 $8.2 \\times 8000000$ 厘米（暂不乘开也不换算单位），再乘第二幅地图的比例尺 $\\dfrac{1}{16000000}$，先约分后计算得出 $4.1$ 厘米。",
      "steps": [
        {
          "title": "根据第一幅地图写出两地的实际距离",
          "work": [
            "第一幅地图的比例尺是 $1:8000000$，意思是图上 $1$ 厘米代表实际距离 $8000000$ 厘米。",
            "由 $\\text{实际距离} = \\text{图上距离} \\div \\text{比例尺}$，得 $A$、$B$ 两地的实际距离 $= 8.2 \\times 8000000$（厘米）。",
            "因为最终答案仍要求用“厘米”作单位，这里既不需要换算成千米，也暂不把 $8.2 \\times 8000000$ 乘开。"
          ],
          "why": "保持单位统一为厘米并保留乘式，可以省去“厘米→千米→厘米”来回换算时数错零个数的风险。"
        },
        {
          "title": "代入第二幅地图的比例尺约分求解",
          "work": [
            "两地的实际距离不变，由 $\\text{图上距离} = \\text{实际距离} \\times \\text{比例尺}$，在比例尺为 $1:16000000$ 的地图上，新图上距离 $= \\dfrac{8.2 \\times 8000000}{16000000}$（厘米）。",
            "先把大数约分，分子分母同时除以 $8000000$：$\\dfrac{8000000}{16000000} = \\dfrac{1}{2}$。",
            "再计算：$8.2 \\times \\dfrac{1}{2} = 4.1$（厘米）。",
            "因此，在第二幅地图上应该画 $4.1$ 厘米。"
          ],
          "why": "将 $8000000$ 和 $16000000$ 直接约分成 $\\dfrac{1}{2}$，计算瞬间简化为 $8.2 \\div 2$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "应该画 $4.1$ 厘米"
      ],
      "check": "用比例缩放直觉验算：第二幅地图比例尺 $1:16000000$ 的分母是第一幅 $1:8000000$ 的 $2$ 倍，说明新地图把实际距离缩得更小（缩小为原来的一半），因此图上距离应变为 $8.2$ 厘米的一半，即 $8.2 \\div 2 = 4.1$（厘米），结果完全一致。",
      "pitfalls": [
        "把比例尺分母变大误理解成地图放大，错把 $8.2$ 乘 $2$ 得到 $16.4$ 厘米；记住比例尺 $1:16000000 = \\dfrac{1}{16000000} < \\dfrac{1}{8000000}$，比例尺变小了，图上距离一定变短。",
        "把 $8000000$ 或 $16000000$ 后面的 $6$ 个零数错，导致小数点错移一位（如算成 $41$ 或 $0.41$）。"
      ],
      "summary": "同一段实际距离在两幅不同比例尺地图间换算时，保持厘米单位不急着乘开，列成分式先约分，或者直接用“图上距离与比例尺成正比”一步缩放。"
    },
    "7": {
      "answer": "48",
      "knowledge": [
        {
          "name": "长方体切割小正方体的“去尾取整”法则",
          "content": "把长方体切割成棱长为 $a$ 的小正方体且不能熔化重拼时，必须沿长、宽、高三个方向分别用除法算出能完整切出的段数（不够一段的余料直接舍去，即去尾取整），再把三个方向的完整段数相乘：总块数 $= \\lfloor \\text{长} \\div a \\rfloor \\times \\lfloor \\text{宽} \\div a \\rfloor \\times \\lfloor \\text{高} \\div a \\rfloor$。"
        }
      ],
      "keys": [
        {
          "q": "长 $12$ 分米、宽 $8$ 分米、高 $5$ 分米",
          "m": "木料只能切割不能熔化拼接，必须分别沿长、宽、高三个方向计算完整段数，不能直接拿总体积去除。",
          "at": [
            [
              1,
              "沿长、宽、高三个方向分别除以小正方体的棱长 $2$ 分米"
            ]
          ]
        },
        {
          "q": "棱长是 $2$ 分米的小正方体",
          "m": "长 $12$ 和宽 $8$ 都是 $2$ 的倍数，但高 $5$ 除以 $2$ 会余下 $1$ 分米边角料无法利用。",
          "at": [
            [
              1,
              "沿高方向：$5 \\div 2 = 2.5$（层），去尾取整只能切出完整的 $2$ 层"
            ]
          ]
        },
        {
          "goal": true,
          "q": "一共能削成 ______ 个小正方体",
          "m": "把长、宽、高三个方向能完整切出的段数相乘，得到实际可削出的总个数。"
        }
      ],
      "idea": "因为木料不能把边角料重新拼接，所以分别沿长 $12$ 分米、宽 $8$ 分米、高 $5$ 分米除以 $2$ 分米并去尾取整，得出每排 $6$ 个、共 $4$ 排、完整 $2$ 层（高余 $1$ 分米舍去），三数相乘即得 $48$ 个。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 440 278\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><polygon points=\"66.0,174.0 243.6,231.6 243.6,149.6 66.0,92.0\" fill=\"#dbeafe\" fill-opacity=\"0.65\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\"/><polygon points=\"243.6,231.6 319.6,180.4 319.6,98.4 243.6,149.6\" fill=\"#bfdbfe\" fill-opacity=\"0.75\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\"/><polygon points=\"66.0,92.0 243.6,149.6 243.6,129.1 66.0,71.5\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\"/><polygon points=\"243.6,149.6 319.6,98.4 319.6,77.9 243.6,129.1\" fill=\"#e11d48\" fill-opacity=\"0.25\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\"/><polygon points=\"66.0,71.5 243.6,129.1 319.6,77.9 142.0,20.3\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\"/><line x1=\"95.6\" y1=\"183.6\" x2=\"95.6\" y2=\"101.6\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"125.2\" y1=\"193.2\" x2=\"125.2\" y2=\"111.2\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"154.8\" y1=\"202.8\" x2=\"154.8\" y2=\"120.8\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"184.4\" y1=\"212.4\" x2=\"184.4\" y2=\"130.4\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"214.0\" y1=\"222.0\" x2=\"214.0\" y2=\"140.0\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"66.0\" y1=\"133.0\" x2=\"243.6\" y2=\"190.6\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"262.6\" y1=\"218.8\" x2=\"262.6\" y2=\"136.8\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"281.6\" y1=\"206.0\" x2=\"281.6\" y2=\"124.0\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"300.6\" y1=\"193.2\" x2=\"300.6\" y2=\"111.2\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"243.6\" y1=\"190.6\" x2=\"319.6\" y2=\"139.4\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"95.6\" y1=\"81.1\" x2=\"171.6\" y2=\"29.9\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"125.2\" y1=\"90.7\" x2=\"201.2\" y2=\"39.5\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"154.8\" y1=\"100.3\" x2=\"230.8\" y2=\"49.1\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"184.4\" y1=\"109.9\" x2=\"260.4\" y2=\"58.7\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"214.0\" y1=\"119.5\" x2=\"290.0\" y2=\"68.3\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"85.0\" y1=\"58.7\" x2=\"262.6\" y2=\"116.3\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"104.0\" y1=\"45.9\" x2=\"281.6\" y2=\"103.5\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"123.0\" y1=\"33.1\" x2=\"300.6\" y2=\"90.7\" stroke=\"#94a3b8\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"66.0\" y1=\"92.0\" x2=\"243.6\" y2=\"149.6\" stroke=\"#e11d48\" stroke-width=\"2.0\" stroke-dasharray=\"6 3\"/><line x1=\"243.6\" y1=\"149.6\" x2=\"319.6\" y2=\"98.4\" stroke=\"#e11d48\" stroke-width=\"2.0\" stroke-dasharray=\"6 3\"/><line x1=\"66.0\" y1=\"174.0\" x2=\"243.6\" y2=\"231.6\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"243.6\" y1=\"231.6\" x2=\"319.6\" y2=\"180.4\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"66.0\" y1=\"174.0\" x2=\"66.0\" y2=\"71.5\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"243.6\" y1=\"231.6\" x2=\"243.6\" y2=\"129.1\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"319.6\" y1=\"180.4\" x2=\"319.6\" y2=\"77.9\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"66.0\" y1=\"71.5\" x2=\"243.6\" y2=\"129.1\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"243.6\" y1=\"129.1\" x2=\"319.6\" y2=\"77.9\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"319.6\" y1=\"77.9\" x2=\"142.0\" y2=\"20.3\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"142.0\" y1=\"20.3\" x2=\"66.0\" y2=\"71.5\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><text x=\"140.8\" y=\"228.8\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1d4ed8\">长 12 分米（12 ÷ 2 = 6 个）</text><text x=\"335.6\" y=\"222.0\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1d4ed8\">宽 8 分米</text><text x=\"335.6\" y=\"238.0\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11.5\" fill=\"#2563eb\">（8 ÷ 2 = 4 排）</text><path d=\"M 61.0 174.0 L 56.0 174.0 L 56.0 92.0 L 61.0 92.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"51.0\" y=\"129.0\" text-anchor=\"end\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#1d4ed8\">2 层</text><text x=\"51.0\" y=\"145.0\" text-anchor=\"end\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#2563eb\">4 分米</text><line x1=\"323.6\" y1=\"88.1\" x2=\"343.6\" y2=\"78.1\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><text x=\"347.6\" y=\"76.1\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#be123c\">余 1 分米</text><text x=\"347.6\" y=\"92.1\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"11\" fill=\"#e11d48\">不够切 1 层</text><text x=\"80.8\" y=\"162.3\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#1e3a8a\">2×2</text><text x=\"220\" y=\"268\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">总块数 = 6 × 4 × 2 = 48（个），顶层余下的 1 分米不能拼成小正方体</text></svg>",
          "caption": "长方体木料切分示意图：完整切出 $6 \\times 4 \\times 2 = 48$ 个小正方体，顶部余下 $1$ 分米厚木板无法再切一层",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "按棱长 $2$ 分米划分的小正方体网格（每层 $6 \\times 4 = 24$ 个，共 $2$ 层）"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "顶部余下的 $1$ 分米厚边角料（不足 $2$ 分米，必须舍去）"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "沿长、宽、高三个方向分别去尾取整",
          "work": [
            "因为木料只能切割、不能把碎料拼接成新木块，所以要沿长、宽、高三个方向分别除以小正方体的棱长 $2$ 分米，只保留整数商：",
            "沿长方向：$12 \\div 2 = 6$（个），正好切完无余料；",
            "沿宽方向：$8 \\div 2 = 4$（排），正好切完无余料；",
            "沿高方向：$5 \\div 2 = 2.5$（层），去尾取整只能切出完整的 $2$ 层，余下 $5 - 2 \\times 2 = 1$（分米）；顶部剩下的 $1$ 分米厚木板（图中红色阴影区域）厚度小于 $2$ 分米，不能削成棱长 $2$ 分米的小正方体，必须舍去。"
          ],
          "why": "只要长、宽、高中有一条边不能被小正方体的棱长整除，就会产生无法拼合的边角料，因此绝不能直接用大体积除以小体积。"
        },
        {
          "title": "相乘求出小正方体的总个数",
          "work": [
            "每一层能削出的小正方体个数 $= 6 \\times 4 = 24$（个）。",
            "一共有完整的 $2$ 层，所以总个数 $= 24 \\times 2 = 48$（个）。",
            "因此，一共能削成 $48$ 个小正方体。"
          ],
          "why": "把“每排个数 × 排数 × 层数”依次相乘，层次清楚，不容易漏乘。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "一共能削成 $48$ 个小正方体"
      ],
      "check": "用体积守恒核对：削出的 $48$ 个小正方体总体积为 $48 \\times 2^3 = 48 \\times 8 = 384$（立方分米），舍去的顶部 $1$ 分米厚木板体积为 $12 \\times 8 \\times 1 = 96$（立方分米），两者相加 $384 + 96 = 480$（立方分米），正好等于原长方体木料的总体积 $12 \\times 8 \\times 5 = 480$（立方分米），完全吻合。",
      "pitfalls": [
        "最常见的错误是直接用“大体积 ÷ 小体积”：错算成 $(12 \\times 8 \\times 5) \\div (2 \\times 2 \\times 2) = 480 \\div 8 = 60$（个）。这相当于把顶层 $1$ 分米厚的扁木板捏碎重铸成了 $12$ 个正方体，不符合“木料切割”的实际要求。"
      ],
      "summary": "长方体切割小正方体（或盒子里装小正方体）问题，一律先沿长、宽、高分别除以小棱长并去尾取整，再把三个整数商相乘。"
    },
    "8": {
      "answer": "612",
      "knowledge": [
        {
          "name": "密码破译的“频次定位法”",
          "content": "当未知图形与已知数字一一对应时，先统计数字和图形各自出现的次数，把出现次数唯一（尤其是次数最多）的数字与对应次数的图形直接配对，作为打开突破口的第一把钥匙。"
        },
        {
          "name": "数位对应与连锁推理",
          "content": "每层楼从左到右的三个窗户分别代表三位数的百位、十位、个位。每确定一个数字对应的窗户，就能反推出这一层的完整三位数，从而顺藤摸瓜破译出该层其余两个窗户的数字。"
        }
      ],
      "keys": [
        {
          "q": "每个窗户表示一个数字",
          "m": "相同的玻璃黑白图案一定代表同一个数字，不同图案代表不同数字，可用出现次数定位。",
          "at": [
            [
              1,
              "相同的窗户图案代表相同的数字"
            ]
          ]
        },
        {
          "q": "每层楼的三个窗户从左到右表示一个三位数",
          "m": "每行左、中、右三个窗户依次对应百位、十位、个位。",
          "at": [
            [
              2,
              "百位（左窗）是 $2$"
            ]
          ]
        },
        {
          "q": "$612$、$275$、$791$、$362$",
          "m": "在这四个数里，只有数字 $2$ 出现了 $3$ 次（一次在百位、两次在个位），可以第一时间锁定对应图案。",
          "at": [
            [
              1,
              "统计 $612$、$275$、$791$、$362$ 中每个数字出现的次数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "推出第三层楼表示的三位数是",
          "m": "依次破译各层对应的三位数，确定第三层代表哪一个数。"
        }
      ],
      "idea": "先通过统计出现次数找到唯一出现 $3$ 次的数字 $2$ 与对应窗户，从而锁定百位为 $2$ 的第四层是 $275$；接着用第四层破译出的数字 $7$ 锁定第二层是 $791$ 并破译出数字 $1$；最后看第三层的十位是 $1$、个位是 $2$，唯一确定第三层是 $612$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 450 288\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"20\" y=\"25\" width=\"74\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"57\" y=\"45\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1f2937\">第四层</text><rect x=\"118\" y=\"18\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"18\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"40\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"40\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"18\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.5\"/><circle cx=\"165\" cy=\"20\" r=\"9.5\" fill=\"#e11d48\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"165\" y=\"24\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">2</text><rect x=\"192\" y=\"18\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"18\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"40\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"40\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"18\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"239\" cy=\"20\" r=\"9.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"239\" y=\"24\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">7</text><rect x=\"266\" y=\"18\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"18\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"40\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"40\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"18\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><circle cx=\"313\" cy=\"20\" r=\"9.5\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"313\" y=\"24\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">5</text><text x=\"334\" y=\"45\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#64748b\">→</text><rect x=\"352\" y=\"25\" width=\"78\" height=\"30\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"391\" y=\"45.5\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">275</text><rect x=\"10\" y=\"77\" width=\"430\" height=\"58\" rx=\"7\" fill=\"#fff1f2\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 3\"/><rect x=\"20\" y=\"91\" width=\"74\" height=\"30\" rx=\"4\" fill=\"#ffe4e6\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"57\" y=\"111\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#be123c\">第三层</text><rect x=\"118\" y=\"84\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"84\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"106\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"106\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"84\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><circle cx=\"165\" cy=\"86\" r=\"9.5\" fill=\"#d97706\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"165\" y=\"90\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">6</text><rect x=\"192\" y=\"84\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"84\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"106\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"106\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"84\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><circle cx=\"239\" cy=\"86\" r=\"9.5\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"239\" y=\"90\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">1</text><rect x=\"266\" y=\"84\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"84\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"106\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"106\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"84\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.5\"/><circle cx=\"313\" cy=\"86\" r=\"9.5\" fill=\"#e11d48\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"313\" y=\"90\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">2</text><text x=\"334\" y=\"111\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#64748b\">→</text><rect x=\"352\" y=\"89\" width=\"78\" height=\"34\" rx=\"6\" fill=\"#e11d48\"/><text x=\"391\" y=\"112\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"19\" font-weight=\"700\" fill=\"#ffffff\">612</text><rect x=\"20\" y=\"157\" width=\"74\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"57\" y=\"177\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1f2937\">第二层</text><rect x=\"118\" y=\"150\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"150\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"172\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"172\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"150\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"165\" cy=\"152\" r=\"9.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"165\" y=\"156\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">7</text><rect x=\"192\" y=\"150\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"150\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"172\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"172\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"150\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><circle cx=\"239\" cy=\"152\" r=\"9.5\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"239\" y=\"156\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">9</text><rect x=\"266\" y=\"150\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"150\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"172\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"172\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"150\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><circle cx=\"313\" cy=\"152\" r=\"9.5\" fill=\"#16a34a\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"313\" y=\"156\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">1</text><text x=\"334\" y=\"177\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#64748b\">→</text><rect x=\"352\" y=\"157\" width=\"78\" height=\"30\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"391\" y=\"177.5\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">791</text><rect x=\"20\" y=\"223\" width=\"74\" height=\"30\" rx=\"4\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.4\"/><text x=\"57\" y=\"243\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1f2937\">第一层</text><rect x=\"118\" y=\"216\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"216\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"238\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"140\" y=\"238\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"118\" y=\"216\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><circle cx=\"165\" cy=\"218\" r=\"9.5\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"165\" y=\"222\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">3</text><rect x=\"192\" y=\"216\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"216\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"238\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"214\" y=\"238\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"192\" y=\"216\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><circle cx=\"239\" cy=\"218\" r=\"9.5\" fill=\"#d97706\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"239\" y=\"222\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">6</text><rect x=\"266\" y=\"216\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"216\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"238\" width=\"22\" height=\"22\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"288\" y=\"238\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.0\"/><rect x=\"266\" y=\"216\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.5\"/><circle cx=\"313\" cy=\"218\" r=\"9.5\" fill=\"#e11d48\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"313\" y=\"222\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">2</text><text x=\"334\" y=\"243\" text-anchor=\"middle\" font-family=\"PingFang SC,Microsoft YaHei,SimHei,sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#64748b\">→</text><rect x=\"352\" y=\"223\" width=\"78\" height=\"30\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"391\" y=\"243.5\" text-anchor=\"middle\" font-family=\"Times New Roman,serif\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">362</text></svg>",
          "caption": "四层楼窗户密码破译图：彩色边框标出重复出现的窗户，右上角数字为破译结果",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "出现 $3$ 次的图案（右上、左下为灰）$\\to$ 数字 $2$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "第四层中窗与第二层左窗（下两格为灰）$\\to$ 数字 $7$"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "第二层右窗与第三层中窗（左上、右下为灰）$\\to$ 数字 $1$"
            },
            {
              "color": "#d97706",
              "style": "solid",
              "label": "第三层左窗与第一层中窗（除右下外三格为灰）$\\to$ 数字 $6$"
            }
          ]
        }
      ],
      "steps": [
        {
          "title": "用出现次数定位数字 $2$",
          "work": [
            "因为相同的窗户图案代表相同的数字，先统计 $612$、$275$、$791$、$362$ 中每个数字出现的次数：",
            "数字 $2$ 出现 $3$ 次（分别在 $275$ 的百位、$612$ 的个位、$362$ 的个位）；数字 $1$、$6$、$7$ 各出现 $2$ 次；数字 $3$、$5$、$9$ 各出现 $1$ 次。",
            "再统计题图 $12$ 个窗户中各种图案的出现次数，只有“右上与左下为灰、其余两格为白”这一种图案（图解中红色边框标出的窗户）出现了 $3$ 次，位置正好是第四层左窗（百位）、第三层右窗（个位）、第一层右窗（个位）。",
            "次数和数位位置完全一致，因此红色边框的窗户图案表示数字 $2$。"
          ],
          "why": "在四个三位数里只有数字 $2$ 出现了 $3$ 次，这个独一无二的频次特征能帮我们零猜测地迈出第一步。"
        },
        {
          "title": "顺藤摸瓜确定第四层（$275$）与第二层（$791$）",
          "work": [
            "第四层的百位（左窗）是 $2$，在 $612$、$275$、$791$、$362$ 中只有 $275$ 的百位是 $2$，因此第四层表示 $275$。",
            "由此立即破译出第四层另外两个窗户：中窗“下两格为灰”（图解中蓝色边框）表示数字 $7$，右窗“仅左上为灰”表示数字 $5$。",
            "观察第二层左窗（百位），它正好是蓝色边框的“下两格为灰”图案，所以第二层的百位是 $7$；四个数中百位是 $7$ 的只有 $791$，因此第二层表示 $791$。",
            "由此又破译出第二层另外两个窗户：中窗“上两格为灰”表示数字 $9$，右窗“左上与右下为灰”（图解中绿色边框）表示数字 $1$。"
          ],
          "why": "确定一层对应的三位数就能解锁该层的全部三个数字，再把新解锁的数字拿到其他层对比，就能一环扣一环地推下去。"
        },
        {
          "title": "根据十位与个位锁定第三层表示的三位数",
          "work": [
            "查看第三层的三个窗户：中窗（十位）是绿色边框图案，表示数字 $1$；右窗（个位）是红色边框图案，表示数字 $2$。",
            "剩下的两个三位数是 $612$ 和 $362$，其中十位为 $1$、个位为 $2$ 的只有 $612$。",
            "因此，第三层楼表示的三位数是 $612$。"
          ],
          "why": "已经知道第三层的十位是 $1$、个位是 $2$，直接对比剩下的两个候选数就能唯一锁定答案。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "第三层楼表示的三位数是 $612$"
      ],
      "check": "把最后剩下的第一层代回验证：由第三层为 $612$ 可知其左窗“除右下外三格为灰”（图解中橙色边框）表示数字 $6$；第一层的中窗正是该橙色边框图案（十位为 $6$），右窗是红色边框图案（个位为 $2$），左窗是“除左上外三格为灰”的新图案（百位为 $3$），合起来正好是剩下的 $362$，四层全部一一对应、毫无矛盾。",
      "pitfalls": [
        "误以为“从上到下”按题目里写数的顺序直接对应（错把第一到第四层依次当成 $612$、$275$、$791$、$362$），没有注意题干明说“并不知道哪个数字表示的是第三层”。",
        "把“左上与右下为灰”（数字 $1$）和“右上与左下为灰”（数字 $2$）这两种对角线涂色图案看混，导致数错出现次数。"
      ],
      "summary": "图形密码破译题不要盲目瞎猜，先统计数字与图案各自的出现次数，用频次唯一的图案打开突破口，再结合百位、十位、个位连锁推理并把最后一层代回验算。"
    }
  }
};
