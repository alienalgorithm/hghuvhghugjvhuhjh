/* 2025 年 9 月山东师大附中第二中学九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shanshief-sep-2025"] = { q: {
  "1": {
    "answer": "C",
    "knowledge": [
      {
        "name": "成比例线段与比例的基本性质",
        "content": "四条线段的长度按从小到大排成 $a$，$b$，$c$，$d$，如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（也就是最小与最大的积 $ad$ 等于中间两个的积 $bc$），这四条线段就是成比例线段。判断四条线段能不能成比例时用。"
      }
    ],
    "keys": [
      {
        "q": "四组长度的线段",
        "m": "把每一组的四个数按从小到大排好，检验“最小乘最大”是否等于“中间两个相乘”。",
        "at": [
          [
            1,
            "先把每一组的四个数按从小到大排列"
          ]
        ]
      },
      {
        "goal": true,
        "q": "是成比例线段的是",
        "m": "找出两个乘积相等的那一组。"
      }
    ],
    "idea": "把每组四个长度按从小到大排列，分别算出最小与最大的乘积、中间两个的乘积，看哪一组相等。",
    "steps": [
      {
        "title": "逐组排序并比较乘积",
        "work": [
          "先把每一组的四个数按从小到大排列，比较首尾之积与中间两数之积",
          "A 组：$4$，$5$，$6$，$7$，$4\\times7=28$，$5\\times6=30$，$28\\ne30$，不成比例",
          "B 组：$3$，$4$，$5$，$8$，$3\\times8=24$，$4\\times5=20$，$24\\ne20$，不成比例",
          "C 组：$3$，$5$，$9$，$15$，$3\\times15=45$，$5\\times9=45$，$45=45$，成比例（即 $\\dfrac{3}{5}=\\dfrac{9}{15}$）",
          "D 组：$1$，$3$，$4$，$8$，$1\\times8=8$，$3\\times4=12$，$8\\ne12$，不成比例"
        ],
        "why": "按从小到大排好后再乘，就不会漏掉把线段换个顺序能成比例的情况。"
      }
    ],
    "end": [
      1,
      "$3\\times15=45$，$5\\times9=45$，$45=45$，成比例"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "排好序是 $4$，$5$，$6$，$7$，首尾乘积 $4\\times7=28$ 不等于中间乘积 $5\\times6=30$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "排好序是 $3$，$4$，$5$，$8$，首尾乘积 $3\\times8=24$ 不等于中间乘积 $4\\times5=20$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "排好序是 $3$，$5$，$9$，$15$，$3\\times15=5\\times9=45$，满足 $\\dfrac{3}{5}=\\dfrac{9}{15}$（按原顺序 $\\dfrac{5}{15}=\\dfrac{3}{9}=\\dfrac{1}{3}$ 也成立）。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "排好序是 $1$，$3$，$4$，$8$，首尾乘积 $1\\times8=8$ 不等于中间乘积 $3\\times4=12$。"
      }
    ],
    "pitfalls": [
      "不排序就直接按原顺序乘，遇到打乱顺序的成比例线段（例如 $5$，$15$，$3$，$9$ 换排成 $5$，$3$，$15$，$9$）会漏判。"
    ],
    "summary": "判断四条线段是否成比例：先统一单位、从小到大排序，再看首尾两数之积是否等于中间两数之积。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "平行线分线段成比例的基本事实",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。题中 $a\\parallel b\\parallel c$，直线 $m$ 与 $n$ 被这三条平行线截出对应线段 $AB$ 与 $DE$、$BC$ 与 $EF$，所以 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$。"
      }
    ],
    "keys": [
      {
        "q": "$a\\parallel b\\parallel c$",
        "m": "有三条平行线截两条直线，就能列出对应线段的比例式。",
        "at": [
          [
            1,
            "$\\because a\\parallel b\\parallel c$"
          ]
        ]
      },
      {
        "q": "$AB=6$",
        "m": "$AB$ 是直线 $m$ 在平行线 $a$、$b$ 之间的线段，对应 $DE$。",
        "at": [
          [
            1,
            "$AB=6$"
          ]
        ]
      },
      {
        "q": "$BC=4$",
        "m": "$BC$ 是直线 $m$ 在平行线 $b$、$c$ 之间的线段，对应 $EF$。",
        "at": [
          [
            1,
            "$BC=4$"
          ]
        ]
      },
      {
        "q": "$EF=3$",
        "m": "$EF$ 是直线 $n$ 在平行线 $b$、$c$ 之间的线段，和 $BC$ 对应。",
        "at": [
          [
            1,
            "$EF=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "线段 $DE$ 的长",
        "m": "把已知的三条线段代入比例式，解出 $DE$。"
      }
    ],
    "idea": "直接用平行线分线段成比例写出 $AB$、$BC$ 与 $DE$、$EF$ 的比例式，代入三个已知数求出 $DE$。",
    "steps": [
      {
        "title": "列比例式求 $DE$",
        "work": [
          "$\\because a\\parallel b\\parallel c$",
          "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
          "$\\dfrac{6}{4}=\\dfrac{DE}{3}$（代入 $AB=6$，$BC=4$，$EF=3$）",
          "$4DE=18$（交叉相乘）",
          "$DE=\\dfrac{18}{4}=4.5$（两边都除以 $4$）"
        ],
        "why": "点 $A$ 与 $D$ 都在直线 $a$ 上，点 $B$ 与 $E$ 都在直线 $b$ 上，点 $C$ 与 $F$ 都在直线 $c$ 上，所以 $AB$ 对应 $DE$，$BC$ 对应 $EF$，直线 $m$ 和 $n$ 相交不影响对应关系。"
      }
    ],
    "end": [
      1,
      "$DE=\\dfrac{18}{4}=4.5$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$1.5$ 是比值 $\\dfrac{AB}{BC}=\\dfrac{6}{4}=1.5$，忘记再乘 $EF=3$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "代入 $\\dfrac{DE}{3}=\\dfrac{6}{4}$ 解得 $DE=4.5$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$7.5$ 是整条线段 $DF=DE+EF=4.5+3=7.5$ 的长，题目只求 $DE$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $DE=10.5$，则 $\\dfrac{DE}{EF}=\\dfrac{10.5}{3}=3.5$，与 $\\dfrac{AB}{BC}=1.5$ 不相等。"
      }
    ],
    "check": "检验比值：$\\dfrac{AB}{BC}=\\dfrac{6}{4}=1.5$，$\\dfrac{DE}{EF}=\\dfrac{4.5}{3}=1.5$，两边相等，正确。",
    "pitfalls": [
      "把 $DF=DE+EF=7.5$ 当成 $DE$ 错选 C，或者看到两截线交叉就搞反 $DE$ 与 $EF$ 的对应位置。"
    ],
    "summary": "三条平行线截两条直线：按平行线的上下顺序配对线段，列比例式求解。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "相似三角形的判定定理",
        "content": "常用的两种判定：① 两角分别相等的两个三角形相似；② 两边成比例且夹角相等的两个三角形相似。两个三角形已经有公共角时，再补一对等角，或补夹这个公共角的两边成比例即可。"
      }
    ],
    "keys": [
      {
        "q": "无法保证",
        "m": "本题要选出不能推出两个三角形相似的那一项，不是选能推出的。",
        "at": [
          [
            2,
            "无法与等腰直角 $\\triangle ABC$ 相似"
          ]
        ]
      },
      {
        "q": "$\\angle A$ 同时是 $\\triangle ADE$ 和 $\\triangle ABC$ 的内角",
        "src": "题图",
        "m": "两个三角形已经有一对公共角 $\\angle A=\\angle A$，只要再补一对等角或夹 $\\angle A$ 的两边成比例即可相似。",
        "at": [
          [
            1,
            "$\\angle A=\\angle A$（公共角）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle ADE$ 与 $\\triangle ABC$ 相似",
        "m": "逐项检查加上该条件后，能不能满足相似的判定定理。"
      }
    ],
    "idea": "先抓住题图中隐藏的公共角 $\\angle A$，再逐项看每个条件加上 $\\angle A=\\angle A$ 后能不能用相似判定定理。",
    "steps": [
      {
        "title": "检查能保证相似的条件",
        "work": [
          "在 $\\triangle ADE$ 和 $\\triangle ABC$ 中，$\\angle A=\\angle A$（公共角）",
          "若补充 A 项 $\\angle ADE=\\angle C$，则 $\\triangle ADE\\sim\\triangle ACB$（两角分别相等的两个三角形相似）",
          "若补充 C 项 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$，且夹角 $\\angle A=\\angle A$，则 $\\triangle ADE\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）",
          "若补充 D 项 $\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$，且夹角 $\\angle A=\\angle A$，则 $\\triangle ADE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "两个三角形相似时，对应顶点不必按 $D$ 对 $B$、$E$ 对 $C$，也可以是 $D$ 对 $C$、$E$ 对 $B$，所以 A 项和 D 项都能推出相似。"
      },
      {
        "title": "分析 B 项为什么不行",
        "work": [
          "条件 $\\angle B=\\angle C$ 只说明 $\\triangle ABC$ 是等腰三角形（$AB=AC$），没有限制点 $D$ 和点 $E$ 的位置",
          "例如取 $\\angle A=90^\\circ$、$AB=AC=5$，在 $AB$ 上取 $AD=2$，在 $AC$ 上取 $AE=3$，此时 $\\mathrm{Rt}\\triangle ADE$ 的两条直角边 $AD\\ne AE$，无法与等腰直角 $\\triangle ABC$ 相似",
          "$\\therefore$ 条件 $\\angle B=\\angle C$ 无法保证 $\\triangle ADE$ 与 $\\triangle ABC$ 相似"
        ],
        "why": "想否定一个几何条件，只要举出一个满足条件但结论不成立的具体例子就行。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 条件 $\\angle B=\\angle C$ 无法保证 $\\triangle ADE$ 与 $\\triangle ABC$ 相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "加上公共角 $\\angle A$，由两角分别相等可得 $\\triangle ADE\\sim\\triangle ACB$，能保证相似。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$\\angle B=\\angle C$ 只说明 $AB=AC$，没有给出 $\\triangle ADE$ 的角或边的比例，例如 $\\angle A=90^\\circ$、$AB=AC=5$、$AD=2$、$AE=3$ 时两三角形不相似。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$AD$、$AE$ 与 $AB$、$AC$ 的夹角都是公共角 $\\angle A$，由两边成比例且夹角相等可得 $\\triangle ADE\\sim\\triangle ABC$，能保证相似。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$AD$、$AE$ 与 $AC$、$AB$ 的夹角都是公共角 $\\angle A$，由两边成比例且夹角相等可得 $\\triangle ADE\\sim\\triangle ACB$，能保证相似。"
      }
    ],
    "pitfalls": [
      "忘记两个三角形可以反过来对应（$D$ 对应 $C$、$E$ 对应 $B$），误以为 D 项的 $\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$ 写反了而错选 D。"
    ],
    "summary": "有公共角的两个三角形判相似：既要查顺着对应，也要查交叉对应，只给大三角形自身条件的选项不能确定小三角形的形状。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "大量重复试验时，某个事件发生的频率会稳定在它的概率附近。给出多次试验的频率表时，先看次数很大时频率稳定在哪个小数附近，再与各选项的概率比较。"
      }
    ],
    "keys": [
      {
        "q": "用频率估计概率",
        "m": "试验次数足够大时，稳定的频率值就接近这个事件的概率。",
        "at": [
          [
            1,
            "用频率估计这个事件的概率约是"
          ]
        ]
      },
      {
        "q": "实验次数到 $2000$ 次时，频率稳定在 $0.166$～$0.167$",
        "src": "题中表格",
        "m": "把 $0.167$ 和常见分数对比，$\\dfrac{1}{6}\\approx0.167$。",
        "at": [
          [
            1,
            "表中的频率稳定在 $0.167$ 附近"
          ]
        ]
      },
      {
        "goal": true,
        "q": "符合这一结果的实验最有可能的是",
        "m": "算出四个选项各自的概率，找最接近 $0.167$ 的一项。"
      }
    ],
    "idea": "先由表格看出稳定后的频率约为 $0.167$，再分别算出四个选项的概率并化成小数比较。",
    "steps": [
      {
        "title": "由频率估计概率",
        "work": [
          "随着实验次数从 $100$ 增加到 $2000$，表中的频率稳定在 $0.167$ 附近",
          "用频率估计这个事件的概率约是 $0.167$（即 $\\dfrac{1}{6}\\approx0.167$）"
        ],
        "why": "实验次数越多，频率越接近真实概率，所以要看表格右侧次数较大的数据。"
      },
      {
        "title": "分别算四个选项的概率",
        "work": [
          "A 项：去掉大小王剩 $52$ 张牌，红桃有 $13$ 张，$P=\\dfrac{13}{52}=\\dfrac{1}{4}=0.25$",
          "B 项：共有石头、剪刀、布 $3$ 种等可能结果，出剪刀的 $P=\\dfrac{1}{3}\\approx0.333$",
          "C 项：正六面体骰子有 $1$～$6$ 共 $6$ 种等可能结果，点数是 $5$ 的 $P=\\dfrac{1}{6}\\approx0.167$",
          "D 项：硬币有正、反 $2$ 种等可能结果，反面的 $P=\\dfrac{1}{2}=0.5$",
          "$\\therefore$ 与 $0.167$ 最接近的是 C 项"
        ],
        "why": "把分数都化成小数，才能直接和表里的 $0.167$ 对照。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 与 $0.167$ 最接近的是 C 项"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "红桃占四种花色中的一种，概率是 $\\dfrac{1}{4}=0.25$，离 $0.167$ 较远。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "出“剪刀”的概率是 $\\dfrac{1}{3}\\approx0.333$，大约是 $0.167$ 的 $2$ 倍。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "正六面体骰子掷出点数 $5$ 的概率是 $\\dfrac{1}{6}\\approx0.167$，与表格稳定的频率吻合。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "抛硬币出现反面的概率是 $\\dfrac{1}{2}=0.5$，不是 $0.167$。"
      }
    ],
    "pitfalls": [
      "忘记扑克牌去掉大小王后共有 $4$ 种花色，或者记混 $\\dfrac{1}{6}\\approx0.167$ 与 $\\dfrac{1}{3}\\approx0.333$。"
    ],
    "summary": "频率表配试验：先读出大次数下稳定的频率，再把各选项的概率化成小数找最接近的。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "用列表法求概率",
        "content": "试验分两步、每步各种结果出现的可能性相同时，可以用表格列出所有等可能的结果。事件的概率等于满足条件的结果数除以总结果数。"
      }
    ],
    "keys": [
      {
        "q": "小明和小颖",
        "m": "两人各自独立选择，小明选过的项目小颖也可以选。",
        "at": [
          [
            1,
            "小明有 $4$ 种选择，小颖也有 $4$ 种选择"
          ]
        ]
      },
      {
        "q": "随机",
        "m": "每种选择出现的机会相同，才能用结果数相除求概率。",
        "at": [
          [
            1,
            "共有 $16$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "选择一个志愿服务项目",
        "m": "一共有 $4$ 个可选项目，每人只选 $1$ 个。",
        "at": [
          [
            1,
            "用 $A$，$B$，$C$，$D$ 分别表示这 $4$ 个志愿服务项目"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两人都选择同一个志愿服务项目的概率",
        "m": "在表格里数出两个字母相同的结果有几种。"
      }
    ],
    "idea": "给四个项目编号 $A$、$B$、$C$、$D$，用 $4\\times4$ 表格列出两人所有的选法，再数出两人选到同一项目的结果数。",
    "steps": [
      {
        "title": "列表并计算概率",
        "work": [
          "用 $A$，$B$，$C$，$D$ 分别表示这 $4$ 个志愿服务项目",
          "小明有 $4$ 种选择，小颖也有 $4$ 种选择，列表见下方图解",
          "由表格可知，共有 $16$ 种等可能的结果",
          "两人都选择同一个志愿服务项目的结果有 $(A,A)$，$(B,B)$，$(C,C)$，$(D,D)$，共 $4$ 种（图中红色填充格）",
          "$\\therefore P=\\dfrac{4}{16}=\\dfrac{1}{4}$"
        ],
        "why": "每个人各自有 $4$ 种选法，列表可以把 $4\\times4=16$ 种组合一个不漏地排出来。"
      }
    ],
    "end": [
      1,
      "$\\therefore P=\\dfrac{4}{16}=\\dfrac{1}{4}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $4$ 个项目当作 $2$ 个项目算，得到 $\\dfrac{2}{4}=\\dfrac{1}{2}$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "全部 $16$ 种等可能结果中有 $4$ 种相同，概率为 $\\dfrac{4}{16}=\\dfrac{1}{4}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "只数出 $2$ 种相同结果就会错算出 $\\dfrac{2}{16}=\\dfrac{1}{8}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把“同一个项目”误当成“都选某一个指定项目”，分子错写成 $1$，算成 $\\dfrac{1}{16}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 428 220\"><rect x=\"112\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"188\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"264\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"340\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"12\" x2=\"112\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"188\" y1=\"12\" x2=\"188\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"264\" y1=\"12\" x2=\"264\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"340\" y1=\"12\" x2=\"340\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"416\" y1=\"12\" x2=\"416\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"416\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"416\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"416\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"416\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"416\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"416\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"112\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"106\" y=\"29\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">小颖</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">小明</text><text x=\"150\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"62\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"226\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"62\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"302\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"62\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"378\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"62\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"150\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"226\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"302\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"378\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"150\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"226\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"302\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"378\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"150\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"226\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"302\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text><text x=\"378\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"150\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"226\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"302\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"378\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, D)</text></svg>",
        "caption": "小明与小颖选择志愿服务项目的全部 $16$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两人都选择同一个项目的 $4$ 种结果"
          }
        ]
      }
    ],
    "pitfalls": [
      "把“选同一个项目”误解为“选同一个指定项目”，漏掉其余 $3$ 个项目，会错选 D。"
    ],
    "summary": "两人各自从 $n$ 个项目里随机选 $1$ 个：总结果数是 $n^2$，选到同一项目的有 $n$ 种，概率为 $\\dfrac{1}{n}$。"
  },
  "6": {
    "answer": "A",
    "knowledge": [
      {
        "name": "不放回抽取的列表法",
        "content": "从 $n$ 种不同物品中随机选 $2$ 种，不能重复选同一种。用列表法列出全部结果时，要把对角线上两次相同的格划掉，共有 $n(n-1)$ 种等可能结果。"
      }
    ],
    "keys": [
      {
        "q": "四种树苗",
        "m": "共有 $4$ 种不同的树苗，可以记作 $A$、$B$、$C$、$D$。",
        "at": [
          [
            1,
            "用 $A$，$B$，$C$，$D$ 分别表示油松、柳树、榆树、柏树四种树苗"
          ]
        ]
      },
      {
        "q": "随机选取两种",
        "m": "选的是“两种”不同树苗，相当于不放回地选两次，表格对角线上的相同组合不能算。",
        "at": [
          [
            1,
            "两次不能选同一种树苗，划掉表格对角线上的 $4$ 格"
          ]
        ]
      },
      {
        "goal": true,
        "q": "恰好选中“柳树苗”和“榆树苗”的概率",
        "m": "在表格里找出由 $B$ 和 $C$ 组成的结果有几种，再除以总结果数。"
      }
    ],
    "idea": "用字母代替四种树苗，列出不放回选两种的全部 $12$ 种有序结果，找出包含柳树苗和榆树苗的结果数。",
    "steps": [
      {
        "title": "列表并计算概率",
        "work": [
          "用 $A$，$B$，$C$，$D$ 分别表示油松、柳树、榆树、柏树四种树苗",
          "随机选取两种树苗，两次不能选同一种树苗，划掉表格对角线上的 $4$ 格（图中灰色“—”）",
          "由下方图解的表格可知，共有 $4\\times3=12$ 种等可能的结果",
          "恰好选中柳树苗 $B$ 和榆树苗 $C$ 的结果有 $(B,C)$ 和 $(C,B)$，共 $2$ 种（图中红色填充格）",
          "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
        ],
        "why": "先选柳树再选榆树，与先选榆树再选柳树，最终种的都是这两种树苗，所以在有序列表里占 $2$ 格。"
      }
    ],
    "end": [
      1,
      "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "共有 $12$ 种等可能结果，其中 $(B,C)$ 和 $(C,B)$ 占 $2$ 种，概率为 $\\dfrac{2}{12}=\\dfrac{1}{6}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把总结果数误当成 $4$（或错算成 $\\dfrac{4}{16}=\\dfrac{1}{4}$），没有按不放回选两种列表。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把不计顺序的 $6$ 种组合当成分母，分子却按有序数了 $2$ 种，错算成 $\\dfrac{2}{6}=\\dfrac{1}{3}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "误以为从 $4$ 种里选 $2$ 种的概率就是 $\\dfrac{2}{4}=\\dfrac{1}{2}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 428 220\"><rect x=\"264\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"188\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"12\" x2=\"112\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"188\" y1=\"12\" x2=\"188\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"264\" y1=\"12\" x2=\"264\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"340\" y1=\"12\" x2=\"340\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"416\" y1=\"12\" x2=\"416\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"416\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"416\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"416\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"416\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"416\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"416\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"112\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"106\" y=\"29\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二种</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一种</text><text x=\"150\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"62\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"226\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"62\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"302\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"62\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"378\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"62\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"150\" y=\"80\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"226\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"302\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"378\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"150\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"226\" y=\"118\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"302\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, C)</text><text x=\"378\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"150\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"226\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, B)</text><text x=\"302\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"378\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"150\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"226\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"302\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"378\" y=\"194\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "不放回选取两种树苗的全部 $12$ 种等可能结果（$A$ 油松，$B$ 柳树，$C$ 榆树，$D$ 柏树）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好选中“柳树苗”和“榆树苗”的 $2$ 种结果"
          },
          {
            "color": "#9ca3af",
            "style": "mark",
            "label": "对角线“—”表示同一种树苗不能重复选取"
          }
        ]
      }
    ],
    "pitfalls": [
      "忘记划掉表格对角线，把分母错写成 $16$；或者分母算了无序的 $6$ 种、分子却数了有序的 $2$ 种，错选 C。"
    ],
    "summary": "从 $n$ 种物品中不放回选 $2$ 种：用列表法划掉对角线后有 $n(n-1)$ 种等可能结果，某指定的两种占 $2$ 种。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变换",
        "content": "以原点 $O$ 为位似中心，如果新图形与原图形的相似比是 $k$，且两个图形在原点的同侧，那么原图形上点 $(x,y)$ 的对应点坐标是 $(kx,ky)$；如果在原点的异侧，对应点坐标是 $(-kx,-ky)$。"
      }
    ],
    "keys": [
      {
        "q": "位似中心是原点 $O$",
        "m": "位似中心是原点，对应点的横、纵坐标可以直接同时乘一个数。",
        "at": [
          [
            1,
            "横坐标和纵坐标都乘 $2$"
          ]
        ]
      },
      {
        "q": "$BC:B'C'=1:2$",
        "m": "$B'C'$ 是 $BC$ 的 $2$ 倍，所以从 $\\triangle ABC$ 变到 $\\triangle A'B'C'$ 是放大为原来的 $2$ 倍。",
        "at": [
          [
            1,
            "$\\because BC:B'C'=1:2$"
          ]
        ]
      },
      {
        "q": "$B(2,0)$",
        "m": "把点 $B$ 的横坐标 $2$、纵坐标 $0$ 分别乘放大倍数，就得到点 $B'$ 的坐标。",
        "at": [
          [
            1,
            "点 $B(2,0)$ 的对应点 $B'$ 的坐标为"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 与 $\\triangle A'B'C'$ 都在第一象限和 $x$ 轴正半轴上",
        "src": "题图",
        "m": "两个三角形在原点 $O$ 的同一侧，所以乘的是正数 $2$，不是 $-2$。",
        "at": [
          [
            1,
            "在原点 $O$ 的同侧"
          ]
        ]
      },
      {
        "goal": true,
        "q": "对应点 $B'$ 的坐标",
        "m": "写出乘完以后的坐标。"
      }
    ],
    "idea": "先看题图确认两个三角形在原点同侧，再由 $BC:B'C'=1:2$ 知道放大倍数是 $2$，把点 $B$ 的坐标乘 $2$。",
    "steps": [
      {
        "title": "将点 $B$ 的坐标乘 $2$",
        "work": [
          "$\\because BC:B'C'=1:2$，且 $\\triangle ABC$ 与 $\\triangle A'B'C'$ 以原点 $O$ 为位似中心、在原点 $O$ 的同侧",
          "$\\therefore$ 从 $\\triangle ABC$ 到 $\\triangle A'B'C'$，各对应点的横坐标和纵坐标都乘 $2$",
          "$\\therefore$ 点 $B(2,0)$ 的对应点 $B'$ 的坐标为 $(2\\times2,\\ 0\\times2)$，即 $(4,0)$"
        ],
        "why": "点 $B$ 与点 $B'$ 都在 $x$ 轴正半轴上，到原点的距离 $OB'$ 是 $OB$ 的 $2$ 倍，所以横坐标从 $2$ 变成 $4$。"
      }
    ],
    "end": [
      1,
      "即 $(4,0)$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "横坐标是 $3$，把放大 $2$ 倍误算成了加 $1$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "原点同侧且相似比为 $2$，横、纵坐标都乘 $2$ 得到 $(4,0)$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "误把 $BB'$ 当成 $2OB=4$，再加 $OB=2$ 得到 $OB'=6$，错选 $(6,0)$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把相似比平方成了 $2^2=4$，用 $2\\times4=8$ 错算出 $(8,0)$。"
      }
    ],
    "pitfalls": [
      "把 $OB:BB'=1:2$ 和 $OB:OB'=1:2$ 混淆。相似比 $1:2$ 指的是 $OB:OB'=1:2$，所以 $OB'=2OB=4$，不是 $6$。"
    ],
    "summary": "原点位似求坐标：先看原图到新图是放大还是缩小、在原点同侧还是异侧，再把横、纵坐标同乘对应倍数。"
  },
  "8": {
    "answer": "B",
    "knowledge": [
      {
        "name": "黄金分割",
        "content": "点 $P$ 把线段 $AB$ 分成较长一段 $AP$ 和较短一段 $PB$，如果 $\\dfrac{AP}{AB}=\\dfrac{PB}{AP}$，点 $P$ 就叫做线段 $AB$ 的黄金分割点，这时较长一段等于整条线段的 $\\dfrac{\\sqrt{5}-1}{2}$ 倍。每条线段上有两个黄金分割点，左右对称。"
      }
    ],
    "keys": [
      {
        "q": "四条与边平行的线的交点都是黄金分割点",
        "m": "左线、右线把水平边分成两个黄金分割点，右线到左边的距离是较长段，左线到左边的距离是较短段。",
        "at": [
          [
            1,
            "较长一段的长为"
          ],
          [
            2,
            "左线到左边、右线到右边都是较短段"
          ]
        ]
      },
      {
        "q": "边长为 $8\\text{cm}$",
        "m": "大正方形的边长是 $8\\text{cm}$，用 $8$ 乘 $\\dfrac{\\sqrt{5}-1}{2}$ 就得到较长一段的长度。",
        "at": [
          [
            1,
            "大正方形一条边长 $8\\text{cm}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "四个黄金分割点组成的正方形的边长",
        "m": "就是左线与右线之间的距离，等于总长减去左右两边的两段较短段。"
      }
    ],
    "idea": "先把边长 $8\\text{cm}$ 的较长黄金段和较短黄金段分别算出来，再用总边长 $8\\text{cm}$ 减去左右两边各一段较短段，剩下的就是中间小正方形的边长。",
    "steps": [
      {
        "title": "求黄金分割的较长段和较短段",
        "work": [
          "大正方形一条边长 $8\\text{cm}$，黄金分割的较长一段的长为 $8\\times\\dfrac{\\sqrt{5}-1}{2}=4(\\sqrt{5}-1)=4\\sqrt{5}-4$（$\\text{cm}$）",
          "较短一段的长为 $8-(4\\sqrt{5}-4)=8-4\\sqrt{5}+4=12-4\\sqrt{5}$（$\\text{cm}$）"
        ],
        "why": "一条线段有两个黄金分割点，左线离左边较近（距离是较短段），右线离右边较近（距离也是较短段）。"
      },
      {
        "title": "求中间小正方形的边长",
        "work": [
          "在水平方向上，左线到左边、右线到右边都是较短段，各长 $(12-4\\sqrt{5})\\text{cm}$",
          "中间小正方形的边长为 $8-2(12-4\\sqrt{5})$",
          "$=8-24+8\\sqrt{5}$（去括号，注意负负得正）",
          "$=8\\sqrt{5}-16$（$\\text{cm}$）"
        ],
        "why": "整条边 $8\\text{cm}$ 被左线和右线分成三段：左边较短段、中间小正方形的边、右边较短段。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=8\\sqrt{5}-16$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$(4\\sqrt{5}-4)\\text{cm}$ 是黄金分割的较长段（左边缘到右线的距离），不是中间小正方形的边长。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "整边 $8\\text{cm}$ 减去左右两段较短段 $2(12-4\\sqrt{5})\\text{cm}$，正好得 $(8\\sqrt{5}-16)\\text{cm}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$(12-4\\sqrt{5})\\text{cm}$ 是黄金分割的较短段（左边缘到左线的距离），不是中间一段。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$(24-8\\sqrt{5})\\text{cm}$ 是左右两段较短段的和 $2(12-4\\sqrt{5})$，忘记用 $8$ 去减这两段的和。"
      }
    ],
    "check": "用另一条路验：两段较长段相加会重叠中间小正方形的边，所以中间边长等于 $2(4\\sqrt{5}-4)-8=8\\sqrt{5}-8-8=8\\sqrt{5}-16$，结果相同，正确。",
    "pitfalls": [
      "算出较长段 $4\\sqrt{5}-4$ 或较短段 $12-4\\sqrt{5}$ 就直接选答案，没有再求两个黄金分割点之间的距离。"
    ],
    "summary": "一条长为 $a$ 的线段上两个黄金分割点之间的距离，等于两倍较长段减 $a$，也等于 $a$ 减两倍较短段。"
  },
  "9": {
    "answer": "A",
    "knowledge": [
      {
        "name": "尺规作一个角等于已知角",
        "content": "用相同半径画弧、再用圆规量取开口长度画弧，构造出三边分别相等的两个全等三角形（SSS），从而得到两个相等的角。"
      },
      {
        "name": "相似三角形的判定与性质",
        "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例。遇到共角型相似（有一个公共角、另有一对等角）时，常得到公共边平方等于两线段之积。"
      }
    ],
    "keys": [
      {
        "q": "$AC=\\sqrt{10}$",
        "m": "$AC$ 在两个相似三角形里都出现，代入比例式就能算出 $AB$。",
        "at": [
          [
            3,
            "代入 $AC=\\sqrt{10}$"
          ]
        ]
      },
      {
        "q": "以点 $C$ 为圆心，以 $BD$ 长为半径画弧",
        "m": "保证了 $CF=CG=BD=BE$，这是证全等的两组等边。",
        "at": [
          [
            1,
            "$BD=BE=CF=CG$"
          ]
        ]
      },
      {
        "q": "以点 $F$ 为圆心，以 $DE$ 的长为半径画弧",
        "m": "保证了 $FG=DE$，凑齐三边相等（SSS），就能得到 $\\angle ACH=\\angle B$。",
        "at": [
          [
            1,
            "$DE=FG$"
          ]
        ]
      },
      {
        "q": "点 $H$ 恰好为 $AB$ 的中点",
        "m": "可以把 $AH$ 写成 $\\dfrac{1}{2}AB$，比例式里就只剩一个未知数 $AB$。",
        "at": [
          [
            3,
            "$\\because$ 点 $H$ 为 $AB$ 的中点"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AB$ 的长",
        "m": "由相似比例式列关于 $AB$ 的方程并求解。"
      }
    ],
    "idea": "先认出尺规作图是在作 $\\angle ACH=\\angle B$，再利用公共角 $\\angle A$ 证明 $\\triangle ACH\\sim\\triangle ABC$，最后把 $AH=\\dfrac{1}{2}AB$ 和 $AC=\\sqrt{10}$ 代入比例式。",
    "steps": [
      {
        "title": "由尺规作图得 $\\angle ACH=\\angle B$",
        "work": [
          "由作图步骤①②得 $BD=BE=CF=CG$，由作图步骤③得 $DE=FG$",
          "$\\therefore\\triangle BDE\\cong\\triangle CFG$（SSS）",
          "$\\therefore\\angle DBE=\\angle FCG$（全等三角形的对应角相等），即 $\\angle B=\\angle ACH$"
        ],
        "why": "步骤①②③正是教材中“作一个角等于已知角”的标准画法。"
      },
      {
        "title": "证明 $\\triangle ACH\\sim\\triangle ABC$",
        "work": [
          "在 $\\triangle ACH$ 和 $\\triangle ABC$ 中",
          "$\\because\\angle ACH=\\angle B$（第 1 步已证），$\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ACH\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "要求的 $AB$ 和已知的 $AC$ 分别在 $\\triangle ABC$ 与 $\\triangle ACH$ 中，且两三角形有公共角 $\\angle A$。"
      },
      {
        "title": "列比例式求 $AB$",
        "work": [
          "$\\because\\triangle ACH\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{AC}{AB}=\\dfrac{AH}{AC}$（相似三角形的对应边成比例）",
          "$\\therefore AC^2=AH\\cdot AB$（交叉相乘）",
          "$\\because$ 点 $H$ 为 $AB$ 的中点",
          "$\\therefore AH=\\dfrac{1}{2}AB$",
          "$\\therefore(\\sqrt{10})^2=\\dfrac{1}{2}AB^2$（代入 $AC=\\sqrt{10}$，$AH=\\dfrac{1}{2}AB$）",
          "$10=\\dfrac{1}{2}AB^2$",
          "$AB^2=20$（两边都乘 $2$）",
          "$AB=\\sqrt{20}=2\\sqrt{5}$（$AB>0$，取算术平方根并化简）"
        ],
        "why": "点 $C$ 对应点 $B$、点 $H$ 对应点 $C$，所以 $\\triangle ACH$ 的 $AC$ 对应 $\\triangle ABC$ 的 $AB$，$AH$ 对应 $AC$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$AB=\\sqrt{20}=2\\sqrt{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "由 $AC^2=AH\\cdot AB=\\dfrac{1}{2}AB^2$ 和 $AC=\\sqrt{10}$ 解得 $AB=2\\sqrt{5}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若 $AB=2\\sqrt{3}$，则 $\\dfrac{1}{2}AB^2=6\\ne10$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$\\sqrt{5}$ 是 $AH=\\dfrac{1}{2}AB$ 的长，忘记把 $AH$ 乘 $2$ 得到 $AB$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $AB=\\dfrac{4}{3}\\sqrt{10}$，则 $\\dfrac{1}{2}AB^2=\\dfrac{80}{9}\\ne10$。"
      }
    ],
    "check": "把 $AB=2\\sqrt{5}$ 代回检验：$AH=\\sqrt{5}$，$AH\\cdot AB=\\sqrt{5}\\times2\\sqrt{5}=10=AC^2$，正确。",
    "pitfalls": [
      "求出 $AH=\\sqrt{5}$ 就当成 $AB$ 错选 C，或者解 $AB^2=20$ 时开方忘记把 $\\sqrt{20}$ 化成 $2\\sqrt{5}$。"
    ],
    "summary": "看到以两个顶点画等半径弧并量弦长画弧的尺规作图，立刻认出是在作等角，再结合公共角证共角型相似。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "全等三角形与相似三角形的综合运用",
        "content": "直角三角形中出现互相垂直的线段，常用“同角的余角相等”找等角证全等；遇到平行线截对顶三角形，用 AA 证相似，从而把线段的比转化成高或面积的比。"
      },
      {
        "name": "等高三角形的面积比",
        "content": "两个三角形高相等时，面积的比等于底边的比。中线把三角形分成面积相等的两部分。"
      }
    ],
    "keys": [
      {
        "q": "$AB=BC$",
        "m": "$\\triangle ABC$ 是等腰直角三角形，$\\angle BAC=45^\\circ$，$AC=\\sqrt{2}AB$，且 $BC$ 可换成 $AB$。",
        "at": [
          [
            1,
            "$\\because AB=BC$"
          ],
          [
            2,
            "$\\therefore\\angle BAC=45^\\circ$"
          ],
          [
            4,
            "$AC=\\sqrt{2}AB$"
          ]
        ]
      },
      {
        "q": "$\\angle ABC=90^\\circ$",
        "m": "$BC\\perp AB$，与过点 $A$ 垂直于 $AB$ 的直线平行，所以 $AG\\parallel BC$。",
        "at": [
          [
            1,
            "$BC\\perp AB$（$\\angle ABC=90^\\circ$）"
          ],
          [
            2,
            "$\\because\\angle ABC=90^\\circ$"
          ]
        ]
      },
      {
        "q": "点 $D$ 是 $AB$ 的中点",
        "m": "$AD=BD=\\dfrac{1}{2}AB$，也是求 $\\triangle BDF$ 面积时的一半关系来源。",
        "at": [
          [
            2,
            "$\\because$ 点 $D$ 是 $AB$ 的中点"
          ],
          [
            5,
            "$\\because$ 点 $D$ 是 $AB$ 的中点"
          ]
        ]
      },
      {
        "q": "$BG\\perp CD$",
        "m": "直角 $\\angle BEC=90^\\circ$ 能用“同角的余角相等”推出 $\\angle ABG=\\angle BCD$，用于证 $\\triangle ABG\\cong\\triangle BCD$。",
        "at": [
          [
            2,
            "$\\because BG\\perp CD$"
          ]
        ]
      },
      {
        "q": "过点 $A$ 且垂直于 $AB$ 的直线相交于点 $G$",
        "m": "得到 $\\angle BAG=90^\\circ$，从而 $AG\\parallel BC$，且 $\\angle GAF=90^\\circ-45^\\circ=45^\\circ$。",
        "at": [
          [
            1,
            "$\\because AG\\perp AB$"
          ],
          [
            2,
            "$\\angle GAF=90^\\circ-45^\\circ=45^\\circ=\\angle DAF$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确结论的个数",
        "m": "把五个结论逐一判断对错，最后数正确的个数。"
      }
    ],
    "idea": "先用 $AG\\parallel BC$ 证 $\\triangle AFG\\sim\\triangle CFB$ 判断①；再证 $\\triangle ABG\\cong\\triangle BCD$ 得 $AG=BD=AD$，进而证 $\\triangle AFG\\cong\\triangle AFD$ 判断②；用相似比算出 $FG$、$FE$ 和 $AF$ 判断③④；最后用等高三角形的面积比判断⑤。",
    "steps": [
      {
        "title": "判断结论①：证 $\\triangle AFG\\sim\\triangle CFB$",
        "work": [
          "$\\because AG\\perp AB$，$BC\\perp AB$（$\\angle ABC=90^\\circ$）",
          "$\\therefore AG\\parallel BC$（同一平面内，垂直于同一条直线的两条直线平行）",
          "$\\therefore\\angle GAF=\\angle BCF$，$\\angle AGF=\\angle CBF$（两直线平行，内错角相等）",
          "$\\therefore\\triangle AFG\\sim\\triangle CFB$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AG}{BC}=\\dfrac{FG}{FB}$（相似三角形的对应边成比例）",
          "$\\because AB=BC$",
          "$\\therefore\\dfrac{AG}{AB}=\\dfrac{FG}{FB}$，结论①正确"
        ],
        "why": "$AG$ 和 $BC$ 都垂直于 $AB$，平行线马上带来一对八字形相似三角形。"
      },
      {
        "title": "判断结论②：连证两对全等",
        "work": [
          "$\\because BG\\perp CD$，$\\therefore\\angle BEC=90^\\circ$，$\\angle EBC+\\angle BCD=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\because\\angle ABC=90^\\circ$，$\\therefore\\angle EBC+\\angle ABG=90^\\circ$",
          "$\\therefore\\angle ABG=\\angle BCD$（同角的余角相等）",
          "在 $\\triangle ABG$ 和 $\\triangle BCD$ 中，$\\angle BAG=\\angle CBD=90^\\circ$，$AB=BC$，$\\angle ABG=\\angle BCD$",
          "$\\therefore\\triangle ABG\\cong\\triangle BCD$（ASA）",
          "$\\therefore AG=BD$，$\\angle AGB=\\angle CDB$（全等三角形的对应边相等，对应角相等）",
          "$\\because$ 点 $D$ 是 $AB$ 的中点，$\\therefore AD=BD=\\dfrac{1}{2}AB$，$\\therefore AG=AD$",
          "$\\because\\triangle ABC$ 是等腰直角三角形，$\\therefore\\angle BAC=45^\\circ$，$\\angle GAF=90^\\circ-45^\\circ=45^\\circ=\\angle DAF$",
          "在 $\\triangle AFG$（图中红色填充）和 $\\triangle AFD$（图中蓝色填充）中，$AG=AD$，$\\angle GAF=\\angle DAF$，$AF=AF$",
          "$\\therefore\\triangle AFG\\cong\\triangle AFD$（SAS）",
          "$\\therefore\\angle ADF=\\angle AGF=\\angle AGB=\\angle CDB$（图中橙色角弧），结论②正确"
        ],
        "why": "要证 $\\angle ADF=\\angle CDB$，先通过 $\\triangle ABG\\cong\\triangle BCD$ 把 $\\angle CDB$ 转成 $\\angle AGB$，再通过 $\\triangle AFG\\cong\\triangle AFD$ 把 $\\angle AGB$ 转成 $\\angle ADF$。"
      },
      {
        "title": "判断结论③：比较 $FG$ 与 $FE$ 的长",
        "work": [
          "由第 2 步得 $\\triangle AFG\\cong\\triangle AFD$，$\\therefore FG=FD$（全等三角形的对应边相等）",
          "$\\because BG\\perp CD$ 于点 $E$，$\\therefore\\angle FED=90^\\circ$",
          "在 $\\mathrm{Rt}\\triangle FED$ 中，$FD$ 是斜边，$FE$ 是直角边",
          "$\\therefore FD>FE$（直角三角形的斜边大于直角边）",
          "$\\therefore FG>FE$，点 $F$ 不是 $GE$ 的中点，结论③错误"
        ],
        "why": "利用刚刚证出的 $FG=FD$，立刻就能在直角三角形 $FED$ 里直接比较斜边 $FD$ 和直角边 $FE$ 的大小，完全不用复杂计算。"
      },
      {
        "title": "判断结论④：求 $AF$ 与 $AB$ 的关系",
        "work": [
          "由第 2 步得 $AG=BD=\\dfrac{1}{2}AB=\\dfrac{1}{2}BC$，$\\therefore\\dfrac{AG}{BC}=\\dfrac{1}{2}$",
          "由第 1 步 $\\triangle AFG\\sim\\triangle CFB$ 得 $\\dfrac{AF}{CF}=\\dfrac{AG}{BC}=\\dfrac{1}{2}$",
          "$\\therefore CF=2AF$，$AC=AF+CF=3AF$，$\\therefore AF=\\dfrac{1}{3}AC$",
          "在等腰直角 $\\triangle ABC$ 中，$AC=\\sqrt{2}AB$（勾股定理）",
          "$\\therefore AF=\\dfrac{1}{3}\\times\\sqrt{2}AB=\\dfrac{\\sqrt{2}}{3}AB$，结论④正确"
        ],
        "why": "知道 $AG:BC=1:2$，就由相似直接知道点 $F$ 把对角线 $AC$ 分成了 $1:2$。"
      },
      {
        "title": "判断结论⑤：求 $S_{\\triangle BDF}$ 与 $S_{\\triangle ABC}$ 的关系",
        "work": [
          "$\\because AF=\\dfrac{1}{3}AC$，$\\triangle ABF$ 与 $\\triangle ABC$ 共用顶点 $B$ 到 $AC$ 的高",
          "$\\therefore S_{\\triangle ABF}=\\dfrac{1}{3}S_{\\triangle ABC}$（等高三角形的面积比等于底边比）",
          "$\\because$ 点 $D$ 是 $AB$ 的中点，$\\triangle BDF$（图中绿色填充）与 $\\triangle ABF$ 共用顶点 $F$ 到 $AB$ 的高",
          "$\\therefore S_{\\triangle BDF}=\\dfrac{1}{2}S_{\\triangle ABF}=\\dfrac{1}{2}\\times\\dfrac{1}{3}S_{\\triangle ABC}=\\dfrac{1}{6}S_{\\triangle ABC}$",
          "$\\therefore S_{\\triangle ABC}=6S_{\\triangle BDF}\\ne5S_{\\triangle BDF}$，结论⑤错误",
          "综上，正确的结论是①②④，共 $3$ 个"
        ],
        "why": "先由 $AF:AC=1:3$ 把 $\\triangle ABC$ 缩到 $\\triangle ABF$，再由中点 $D$ 把 $\\triangle ABF$ 分成一半，就能一步算出面积倍数。"
      }
    ],
    "crux": 2,
    "end": [
      5,
      "正确的结论是①②④，共 $3$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "结论①②④正确，③⑤错误，共 $3$ 个正确结论。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "多把③或⑤判成了正确，实际上 $FG=FD>FE$ 且 $S_{\\triangle ABC}=6S_{\\triangle BDF}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把错误的③和⑤也算成了正确。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "漏判了①②④中的某一个正确结论。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 393.41\"><polygon points=\"68.15,325.26 156.05,237.36 68.15,193.41\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"68.15,325.26 156.05,237.36 200,325.26\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"331.85,325.26 200,325.26 156.05,237.36\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"68.15\" y1=\"325.26\" x2=\"331.85\" y2=\"325.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.85\" y1=\"325.26\" x2=\"331.85\" y2=\"61.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.85\" y1=\"61.56\" x2=\"68.15\" y2=\"325.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.85\" y1=\"61.56\" x2=\"200\" y2=\"325.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.85\" y1=\"325.26\" x2=\"68.15\" y2=\"193.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.15\" y1=\"325.26\" x2=\"68.15\" y2=\"193.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"325.26\" x2=\"156.05\" y2=\"237.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"321.85,325.26 321.85,315.26 331.85,315.26\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"78.15,325.26 78.15,315.26 68.15,315.26\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"221.9,281.46 212.95,276.99 217.43,268.05\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M83.35,201.01 A17,17 0 0,1 68.15,210.41\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M183,325.26 A17,17 0 0,1 192.4,310.05\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M207.6,310.05 A17,17 0 0,1 217,325.26\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"68.15\" cy=\"325.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.15\" y=\"339.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"331.85\" cy=\"325.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"337.85\" y=\"339.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"331.85\" cy=\"61.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"337.85\" y=\"55.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"200\" cy=\"325.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"195\" y=\"343.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"68.15\" cy=\"193.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.15\" y=\"197.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"156.05\" cy=\"237.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150.05\" y=\"226.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"226.37\" cy=\"272.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"237\" y=\"274\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
        "caption": "全等三角形 $\\triangle AFG\\cong\\triangle AFD$ 与等角、面积关系示意",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle AFG$，与 $\\triangle AFD$ 全等、与 $\\triangle CFB$ 相似"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle AFD$，与 $\\triangle AFG$ 全等（SAS）"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle BDF$，面积等于 $\\triangle ABC$ 面积的 $\\dfrac{1}{6}$"
          },
          {
            "color": "#f59e0b",
            "style": "mark",
            "label": "相等的三个角：$\\angle AGF=\\angle ADF=\\angle CDB$"
          }
        ]
      }
    ],
    "check": "取 $AB=BC=2$ 算具体长度验证结论③：$BG=\\sqrt{2^2+1^2}=\\sqrt{5}$，由 $FG:FB=1:2$ 得 $FG=\\dfrac{\\sqrt{5}}{3}=\\dfrac{5\\sqrt{5}}{15}$；此时 $BD=1$，$CD=\\sqrt{1^2+2^2}=\\sqrt{5}$，由面积法得 $BE=\\dfrac{BD\\cdot BC}{CD}=\\dfrac{2}{\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{5}$，故 $GE=\\sqrt{5}-\\dfrac{2\\sqrt{5}}{5}=\\dfrac{3\\sqrt{5}}{5}=\\dfrac{9\\sqrt{5}}{15}$，$FE=GE-FG=\\dfrac{4\\sqrt{5}}{15}<\\dfrac{5\\sqrt{5}}{15}=FG$，确实不是中点。",
    "pitfalls": [
      "凭肉眼看图把点 $F$ 当成 $GE$ 的中点，会误把③判对而错选 B。",
      "求 $S_{\\triangle BDF}$ 时把 $AF:CF=1:2$ 错当成 $AF:AC=1:2$，会误算比例。"
    ],
    "summary": "等腰直角三角形中出现互相垂直的线段：先找同角的余角证全等，再用平行线证相似，把边的比一步步传到角和面积上。"
  },
  "11": {
    "answer": "$\\frac{3}{5}$",
    "knowledge": [
      {
        "name": "设 $k$ 法求分式的值",
        "content": "已知两个量的比 $\\dfrac{x}{y}=\\dfrac{m}{n}$ 时，可以设 $x=mk$，$y=nk$（$k\\ne0$），代入要求的分式里约去 $k$ 就能算出结果。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{x}{y}=\\frac{5}{2}$",
        "m": "把 $x$ 设为 $5k$、$y$ 设为 $2k$（$k\\ne0$），代入后 $k$ 可以约掉。",
        "at": [
          [
            1,
            "设 $x=5k$，$y=2k$（$k\\ne0$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{x-y}{x}=$",
        "m": "把 $x$ 和 $y$ 都换成含 $k$ 的式子化简。"
      }
    ],
    "idea": "设 $x=5k$，$y=2k$（$k\\ne0$），直接代入 $\\dfrac{x-y}{x}$ 约分。",
    "steps": [
      {
        "title": "设 $k$ 代入化简",
        "work": [
          "$\\because\\dfrac{x}{y}=\\dfrac{5}{2}$",
          "设 $x=5k$，$y=2k$（$k\\ne0$）",
          "$\\therefore\\dfrac{x-y}{x}=\\dfrac{5k-2k}{5k}=\\dfrac{3k}{5k}=\\dfrac{3}{5}$"
        ],
        "why": "只知道 $x$ 与 $y$ 的比，不知道各自的值，用同一个 $k$ 表示后分子分母可以约去 $k$。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\dfrac{x-y}{x}=\\dfrac{5k-2k}{5k}=\\dfrac{3k}{5k}=\\dfrac{3}{5}$"
    ],
    "check": "拆成两项检验：$\\dfrac{x-y}{x}=1-\\dfrac{y}{x}=1-\\dfrac{2}{5}=\\dfrac{3}{5}$，结果一致。",
    "pitfalls": [
      "把 $\\dfrac{y}{x}$ 错代成 $\\dfrac{5}{2}$，或者把分母 $x$ 看成分母 $y$ 错算成 $\\dfrac{3}{2}$。"
    ],
    "summary": "已知比值求分式的值：设 $k$ 代入约分最不容易看错分子和分母。"
  },
  "12": {
    "answer": "$\\frac{1}{9}$",
    "knowledge": [
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "平行于三角形一边的直线截其他两边，所得三角形与原三角形相似。两个相似三角形的面积比等于对应边之比（相似比）的平方。"
      }
    ],
    "keys": [
      {
        "q": "$DE\\parallel BC$",
        "m": "平行于底边 $BC$，直接得到 $\\triangle ADE\\sim\\triangle ABC$。",
        "at": [
          [
            1,
            "$\\because DE\\parallel BC$"
          ]
        ]
      },
      {
        "q": "$\\frac{DE}{BC}=\\frac{1}{3}$",
        "m": "$DE$ 与 $BC$ 是对应边，所以相似比是 $\\dfrac{1}{3}$，面积比要平方。",
        "at": [
          [
            1,
            "代入 $\\dfrac{DE}{BC}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=$",
        "m": "求出两个相似三角形的面积比。"
      }
    ],
    "idea": "由 $DE\\parallel BC$ 得 $\\triangle ADE\\sim\\triangle ABC$，把相似比 $\\dfrac{1}{3}$ 平方就得到面积比。",
    "steps": [
      {
        "title": "证相似并求面积比",
        "work": [
          "$\\because DE\\parallel BC$",
          "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
          "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{DE}{BC}\\right)^2$（相似三角形面积的比等于相似比的平方）",
          "$=\\left(\\dfrac{1}{3}\\right)^2$（代入 $\\dfrac{DE}{BC}=\\dfrac{1}{3}$）",
          "$=\\dfrac{1}{9}$"
        ],
        "why": "题目已知对应边的比，要求面积的比，平方一次即可。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{1}{9}$"
    ],
    "pitfalls": [
      "忘记平方直接填 $\\dfrac{1}{3}$，或者漏看分母是 $S_{\\triangle ABC}$ 而不是梯形 $BCED$ 的面积。"
    ],
    "summary": "相似三角形中，周长比等于相似比，面积比等于相似比的平方。"
  },
  "13": {
    "answer": "$\\frac{3\\sqrt{5}}{2}$",
    "knowledge": [
      {
        "name": "一线三垂直模型（相似三角形）",
        "content": "一条直线上有三个直角顶点（本题是 $\\angle B=\\angle AEF=\\angle C=90^\\circ$），利用“平角减去 $90^\\circ$”和“直角三角形两锐角互余”可证出一对锐角相等，从而得到两个直角三角形相似。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知两条直角边求斜边时用。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "四个角都是 $90^\\circ$，对边相等，所以 $\\angle B=\\angle C=90^\\circ$，$BC=AD=4$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$AE\\perp EF$",
        "m": "$\\angle AEF=90^\\circ$，和 $\\angle B=\\angle C=90^\\circ$ 凑成“一线三垂直”，可以证 $\\triangle ABE\\sim\\triangle ECF$。",
        "at": [
          [
            2,
            "$\\because AE\\perp EF$"
          ]
        ]
      },
      {
        "q": "$AB=2$",
        "m": "$AB$ 是 $\\triangle ABE$ 的一条直角边。",
        "at": [
          [
            1,
            "$AB=2$"
          ]
        ]
      },
      {
        "q": "$AD=4$",
        "m": "由矩形对边相等得 $BC=AD=4$，减去 $BE$ 就能得到 $EC$。",
        "at": [
          [
            1,
            "$BC=AD=4$"
          ]
        ]
      },
      {
        "q": "$BE=1$",
        "m": "既用来求 $EC=BC-BE$，又用来在 $\\mathrm{Rt}\\triangle ABE$ 里求斜边 $AE$。",
        "at": [
          [
            1,
            "代入 $BE=1$"
          ],
          [
            1,
            "，$BE=1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$EF$ 的长",
        "m": "$EF$ 是 $\\triangle ECF$ 的斜边，和 $AE$ 对应，由相似比例式求出。"
      }
    ],
    "idea": "先算出 $EC$ 和斜边 $AE$，再用“一线三垂直”证 $\\triangle ABE\\sim\\triangle ECF$，最后由对应边成比例求出 $EF$。",
    "steps": [
      {
        "title": "求 $EC$ 和 $AE$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle B=\\angle C=90^\\circ$，$BC=AD=4$（矩形的四个角都是直角，对边相等）",
          "$\\therefore EC=BC-BE=4-1=3$（代入 $BE=1$）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$AE=\\sqrt{AB^2+BE^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理，代入 $AB=2$，$BE=1$）"
        ],
        "why": "$\\triangle ABE$ 的两条直角边都知道，先算出斜边 $AE$，后面就能直接对应到斜边 $EF$。"
      },
      {
        "title": "证 $\\triangle ABE\\sim\\triangle ECF$ 并求 $EF$",
        "work": [
          "$\\because AE\\perp EF$，$\\therefore\\angle AEF=90^\\circ$",
          "$\\therefore\\angle AEB+\\angle FEC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle AEB+\\angle BAE=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle BAE=\\angle FEC$（同角的余角相等）",
          "$\\because\\angle B=\\angle C=90^\\circ$",
          "$\\therefore\\triangle ABE\\sim\\triangle ECF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{EF}{AE}=\\dfrac{EC}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{EF}{\\sqrt{5}}=\\dfrac{3}{2}$（代入 $AE=\\sqrt{5}$，$EC=3$，$AB=2$）",
          "$EF=\\dfrac{3\\sqrt{5}}{2}$（两边都乘 $\\sqrt{5}$）"
        ],
        "why": "在 $\\triangle ABE\\sim\\triangle ECF$ 中，点 $A$ 对点 $E$、点 $B$ 对点 $C$、点 $E$ 对点 $F$，所以 $AB$ 对应 $EC$、斜边 $AE$ 对应斜边 $EF$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$EF=\\dfrac{3\\sqrt{5}}{2}$"
    ],
    "check": "先算 $FC$ 再用勾股定理验：由 $\\dfrac{FC}{BE}=\\dfrac{EC}{AB}=\\dfrac{3}{2}$ 得 $FC=\\dfrac{3}{2}$（小于 $CD=2$，点 $F$ 确实在边 $DC$ 上），$EF=\\sqrt{EC^2+FC^2}=\\sqrt{3^2+\\left(\\dfrac{3}{2}\\right)^2}=\\sqrt{\\dfrac{45}{4}}=\\dfrac{3\\sqrt{5}}{2}$，正确。",
    "pitfalls": [
      "把 $BE$ 与 $EC$ 错当成对应边，列成 $\\dfrac{EF}{AE}=\\dfrac{EC}{BE}=3$，会错算成 $3\\sqrt{5}$。要注意 $AB$ 对 $EC$、$BE$ 对 $CF$。"
    ],
    "summary": "矩形里出现一条边上的三个直角：用同角的余角相等证一线三垂直相似，按对应顶点写比例式。"
  },
  "14": {
    "answer": "$51.7$",
    "knowledge": [
      {
        "name": "用相似三角形测量高度",
        "content": "构造水平线把待测物体分成“视线以上”和“眼睛高度”两段：视线以上部分用直角三角形相似列比例式求出，最后加上眼睛离地面的高度。"
      }
    ],
    "keys": [
      {
        "q": "两条边呈直角的曲尺（即图中的 $ABC$）",
        "m": "结合题图，曲尺的两条边是 $AB$ 和 $BC$，夹角 $\\angle ABC=90^\\circ$。",
        "at": [
          [
            2,
            "$\\because\\angle ABC=90^\\circ$"
          ]
        ]
      },
      {
        "q": "使 $AC$ 保持水平",
        "m": "延长水平线 $AC$ 交 $DE$ 于点 $G$，就能得到矩形 $AFEG$，把 $EF$ 和 $AF$ 搬到 $AG$ 和 $GE$ 上。",
        "at": [
          [
            1,
            "延长水平线 $AC$ 交 $DE$ 于点 $G$"
          ]
        ]
      },
      {
        "q": "点 $A$、$B$、$D$ 在同一直线上",
        "m": "$\\triangle ABC$ 和 $\\triangle AGD$ 共用顶点 $A$，有公共角 $\\angle BAC=\\angle GAD$。",
        "at": [
          [
            2,
            "$\\because$ 点 $A$，$B$，$D$ 在同一直线上，点 $A$，$C$，$G$ 在同一直线上"
          ]
        ]
      },
      {
        "q": "$\\angle AFE=\\angle DEF=90^\\circ$",
        "m": "说明 $AF\\perp FE$、$DE\\perp FE$，与水平线 $AG$ 围成矩形 $AFEG$。",
        "at": [
          [
            1,
            "$\\because\\angle AFE=\\angle DEF=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$AB=0.15\\text{m}$，$BC=0.2\\text{m}$",
        "m": "$AB$ 和 $BC$ 是曲尺的两条直角边，代入比例式就能求出 $GD$。",
        "at": [
          [
            2,
            "代入 $AB=0.15$，$BC=0.2$"
          ]
        ]
      },
      {
        "q": "$AF=1.7\\text{m}$，$EF=37.5\\text{m}$",
        "m": "$AG=EF=37.5\\text{m}$ 用来列比例式，$GE=AF=1.7\\text{m}$ 最后要加到 $GD$ 上。",
        "at": [
          [
            1,
            "$\\therefore AG=EF=37.5$（$\\text{m}$），$GE=AF=1.7$（$\\text{m}$）"
          ],
          [
            2,
            "$AG=37.5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "超然楼的高度",
        "m": "把 $GD$ 和 $GE$ 相加，算出 $DE$。"
      }
    ],
    "idea": "延长水平线 $AC$ 交 $DE$ 于点 $G$，先由矩形 $AFEG$ 得出 $AG$ 和 $GE$，再证 $\\triangle ABC\\sim\\triangle AGD$ 求出 $GD$，最后加上 $GE$。",
    "steps": [
      {
        "title": "作水平线交 $DE$ 于点 $G$，求 $AG$ 和 $GE$",
        "work": [
          "延长水平线 $AC$ 交 $DE$ 于点 $G$（图中红色虚线）",
          "$\\because AC$ 是水平线，$FE$ 是水平地面，$\\therefore AG\\parallel FE$",
          "$\\because\\angle AFE=\\angle DEF=90^\\circ$",
          "$\\therefore\\angle AGE=180^\\circ-\\angle DEF=90^\\circ$（两直线平行，同旁内角互补），$\\angle AGD=180^\\circ-90^\\circ=90^\\circ$（邻补角互补）",
          "$\\therefore$ 四边形 $AFEG$ 是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore AG=EF=37.5$（$\\text{m}$），$GE=AF=1.7$（$\\text{m}$）（矩形的对边相等）"
        ],
        "why": "先通过矩形把地面距离 $EF$ 搬到视线水平线 $AG$ 上，并确定眼睛以下的楼高 $GE$。"
      },
      {
        "title": "证 $\\triangle ABC\\sim\\triangle AGD$，求 $GD$ 和 $DE$",
        "work": [
          "$\\because\\angle ABC=90^\\circ$（曲尺的两边 $AB$ 与 $BC$ 互相垂直，图中蓝色直角），$\\angle AGD=90^\\circ$（图中红色直角）",
          "$\\therefore\\angle ABC=\\angle AGD$",
          "$\\because$ 点 $A$，$B$，$D$ 在同一直线上，点 $A$，$C$，$G$ 在同一直线上",
          "$\\therefore\\angle BAC=\\angle GAD$（公共角，图中橙色角弧）",
          "$\\therefore\\triangle ABC\\sim\\triangle AGD$（两角分别相等的两个三角形相似，图中蓝色填充为 $\\triangle ABC$）",
          "$\\therefore\\dfrac{AB}{AG}=\\dfrac{BC}{GD}$（相似三角形的对应边成比例）",
          "$\\dfrac{0.15}{37.5}=\\dfrac{0.2}{GD}$（代入 $AB=0.15$，$BC=0.2$，$AG=37.5$）",
          "$0.15GD=37.5\\times0.2=7.5$（交叉相乘）",
          "$GD=\\dfrac{7.5}{0.15}=50$（$\\text{m}$）",
          "$\\therefore DE=GD+GE=50+1.7=51.7$（$\\text{m}$）"
        ],
        "why": "注意直角顶点的对应：$\\triangle ABC$ 的直角在点 $B$，$\\triangle AGD$ 的直角在点 $G$，所以 $B$ 对应 $G$、$C$ 对应 $D$，$AB$ 对应 $AG$、$BC$ 对应 $GD$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore DE=GD+GE=50+1.7=51.7$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 405.39\"><polygon points=\"102.91,305.18 133.01,265.05 186.52,305.18\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"102.91\" y1=\"353.73\" x2=\"297.09\" y2=\"353.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"102.91\" y1=\"353.73\" x2=\"102.91\" y2=\"305.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"297.09\" y1=\"353.73\" x2=\"297.09\" y2=\"46.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"102.91\" y1=\"305.18\" x2=\"297.09\" y2=\"46.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"133.01\" y1=\"265.05\" x2=\"186.52\" y2=\"305.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"102.91\" y1=\"305.18\" x2=\"186.52\" y2=\"305.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.52\" y1=\"305.18\" x2=\"297.09\" y2=\"305.18\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"102.91,345.73 110.91,345.73 110.91,353.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"297.09,345.73 289.09,345.73 289.09,353.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"128.21,271.45 134.61,276.25 139.41,269.85\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"297.09,296.18 288.09,296.18 288.09,305.18\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M114.91,289.18 A20,20 0 0,1 122.91,305.18\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"102.91\" cy=\"353.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"97.91\" y=\"371.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"297.09\" cy=\"353.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.09\" y=\"371.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"102.91\" cy=\"305.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.91\" y=\"310.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"133.01\" cy=\"265.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"117.01\" y=\"261.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"186.52\" cy=\"305.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.52\" y=\"323.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"297.09\" cy=\"46.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.09\" y=\"51.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"297.09\" cy=\"305.18\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"305.09\" y=\"310.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
        "caption": "延长水平线 $AC$ 交 $DE$ 于点 $G$，构造矩形 $AFEG$ 与相似三角形 $\\triangle ABC\\sim\\triangle AGD$（示意图）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "延长水平线 $AC$ 交 $DE$ 于点 $G$，得 $\\angle AGD=90^\\circ$ 与矩形 $AFEG$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "曲尺 $\\mathrm{Rt}\\triangle ABC$（$\\angle ABC=90^\\circ$），与 $\\mathrm{Rt}\\triangle AGD$ 相似"
          },
          {
            "color": "#f59e0b",
            "style": "mark",
            "label": "公共角 $\\angle BAC=\\angle GAD$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没看清题图，误把直角当成在点 $C$，会把对应边写错；或者算出 $GD=50$ 就直接填，漏加眼睛高度 $AF=1.7$。"
    ],
    "summary": "用曲尺测高：先看清直角顶点在哪个字母，按对应顶点列相似比例式，最后别忘加上观测点离地面的高度。"
  },
  "15": {
    "answer": "$3\\sqrt{2}$",
    "knowledge": [
      {
        "name": "相似三角形把动线段转化到定直线",
        "content": "动点决定一条动线段的长度时，常通过作平行线或延长线构造“八字形”和“A 字形”相似，把动线段转化成“定点到定直线的线段”的定倍数，再用“垂线段最短”求最小值。"
      },
      {
        "name": "垂线段最短",
        "content": "连接直线外一点与直线上各点的所有线段中，垂线段最短。求定点到动点的最小距离时用，最后还要验证垂足对应的动点有没有超出规定线段。"
      }
    ],
    "keys": [
      {
        "q": "平行四边形 $ABCD$",
        "m": "$AD\\parallel BC$，$BC=AD=6$，$CD=AB=4$，$AB\\parallel CD$。",
        "at": [
          [
            2,
            "$\\because$ 四边形 $ABCD$ 是平行四边形"
          ],
          [
            3,
            "$AB\\parallel CD$"
          ]
        ]
      },
      {
        "q": "$AB=4$，$AD=6$，$\\angle A=45^\\circ$",
        "m": "用来求点 $C$ 到直线 $AD$ 的垂线段长，并验证点 $E$ 是否仍在线段 $AD$ 上。",
        "at": [
          [
            2,
            "$BC=AD=6$"
          ],
          [
            3,
            "$\\therefore CD=AB=4$"
          ],
          [
            3,
            "$\\therefore\\angle CDH=\\angle A=45^\\circ$"
          ],
          [
            3,
            "$AD=6$"
          ]
        ]
      },
      {
        "q": "点 $E$ 为边 $AD$ 上的一个动点",
        "m": "求完最小值后，必须确认取得最小值时点 $E$ 确实落在线段 $AD$ 上。",
        "at": [
          [
            3,
            "此时点 $E$ 确实在线段 $AD$ 上"
          ]
        ]
      },
      {
        "q": "$CF=\\frac{1}{2}CE$",
        "m": "点 $C$ 在线段 $EF$ 上，$EF=EC+CF=\\dfrac{3}{2}EC$，得到 $\\dfrac{EC}{EF}=\\dfrac{2}{3}$。",
        "at": [
          [
            1,
            "$\\because CF=\\dfrac{1}{2}CE$"
          ]
        ]
      },
      {
        "q": "平行四边形 $BEFG$",
        "m": "对边平行且相等，得到 $EF\\parallel BG$ 且 $EF=BG$，从而 $\\dfrac{EC}{BG}=\\dfrac{2}{3}$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $BEFG$ 是平行四边形"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$CG$ 的最小值",
        "m": "把动线段 $CG$ 转化成定点 $C$ 到直线 $AD$ 上动点 $M$ 的距离 $CM$ 的定倍数。"
      }
    ],
    "idea": "连接 $EG$ 交 $BC$ 于点 $O$，延长 $GC$ 交直线 $AD$ 于点 $M$。先证 $\\triangle EOC\\sim\\triangle GOB$ 得到 $\\dfrac{EO}{GO}=\\dfrac{2}{3}$，再由 $AD\\parallel BC$ 得出 $CG=\\dfrac{3}{2}CM$，把求 $CG$ 最小值转化成求定点 $C$ 到定直线 $AD$ 的最短距离。",
    "steps": [
      {
        "title": "作辅助线，证 $\\triangle EOC\\sim\\triangle GOB$",
        "work": [
          "连接 $EG$（图中红色虚线）交 $BC$ 于点 $O$，延长 $GC$ 交直线 $AD$ 于点 $M$（图中蓝色虚线）",
          "$\\because$ 四边形 $BEFG$ 是平行四边形",
          "$\\therefore EF\\parallel BG$，$EF=BG$（平行四边形的对边平行且相等）",
          "$\\because CF=\\dfrac{1}{2}CE$，且点 $C$ 在线段 $EF$ 上",
          "$\\therefore EF=EC+CF=EC+\\dfrac{1}{2}EC=\\dfrac{3}{2}EC$，$\\therefore\\dfrac{EC}{EF}=\\dfrac{2}{3}$",
          "$\\therefore\\dfrac{EC}{BG}=\\dfrac{2}{3}$（等量代换）",
          "$\\because EC\\parallel BG$（点 $C$ 在 $EF$ 上，$EF\\parallel BG$）",
          "$\\therefore\\angle OEC=\\angle OGB$，$\\angle OCE=\\angle OBG$（两直线平行，内错角相等）",
          "$\\therefore\\triangle EOC\\sim\\triangle GOB$（两角分别相等的两个三角形相似，图中两处红色填充）",
          "$\\therefore\\dfrac{EO}{GO}=\\dfrac{CO}{BO}=\\dfrac{EC}{BG}=\\dfrac{2}{3}$（相似三角形的对应边成比例）"
        ],
        "why": "$EF$ 与 $BG$ 平行，而且知道 $EC$ 与 $EF$ 的比，连接 $EG$ 就能立刻构成八字形相似，把比例传到对角线 $EG$ 上。"
      },
      {
        "title": "证 $\\triangle GOC\\sim\\triangle GEM$，把 $CG$ 换成 $CM$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore AD\\parallel BC$，$BC=AD=6$",
          "$\\because$ 点 $O$ 在 $BC$ 上，点 $E$、$M$ 在直线 $AD$ 上，$\\therefore OC\\parallel EM$",
          "$\\therefore\\angle GOC=\\angle GEM$，$\\angle GCO=\\angle GME$（两直线平行，同位角相等）",
          "$\\therefore\\triangle GOC\\sim\\triangle GEM$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CG}{MG}=\\dfrac{GO}{GE}=\\dfrac{3}{2+3}=\\dfrac{3}{5}$（相似三角形的对应边成比例；由 $\\dfrac{EO}{GO}=\\dfrac{2}{3}$ 得 $\\dfrac{GO}{GE}=\\dfrac{3}{5}$）",
          "$\\therefore\\dfrac{CM}{CG}=\\dfrac{MG-CG}{CG}=\\dfrac{5-3}{3}=\\dfrac{2}{3}$，$\\therefore CG=\\dfrac{3}{2}CM$"
        ],
        "why": "平行四边形 $ABCD$ 的对边 $AD\\parallel BC$ 还没用上，延长 $GC$ 交直线 $AD$ 于点 $M$，就能借 $OC\\parallel EM$ 把动线段 $CG$ 换成定点 $C$ 到定直线 $AD$ 的线段 $CM$。"
      },
      {
        "title": "用垂线段最短求 $CM$ 的最小值，并验证点 $E$ 在边 $AD$ 上",
        "work": [
          "过点 $C$ 作 $CH\\perp AD$，交 $AD$ 的延长线于点 $H$（图中绿色虚线）",
          "$\\because$ 点 $C$ 是定点，点 $M$ 在直线 $AD$ 上，$\\therefore CM\\ge CH$（垂线段最短），当点 $M$ 与点 $H$ 重合时 $CM$ 最小",
          "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore CD=AB=4$，$AB\\parallel CD$",
          "$\\therefore\\angle CDH=\\angle A=45^\\circ$（两直线平行，同位角相等）",
          "在 $\\mathrm{Rt}\\triangle CHD$（图中绿色填充）中，$\\angle CHD=90^\\circ$，$\\angle CDH=45^\\circ$",
          "$\\therefore\\angle HCD=90^\\circ-45^\\circ=45^\\circ=\\angle CDH$，$\\therefore CH=DH$（等角对等边）",
          "由勾股定理 $CH^2+DH^2=CD^2$，得 $2CH^2=4^2=16$，$CH^2=8$，$CH=2\\sqrt{2}$（$CH>0$）",
          "验证点 $E$ 的位置：由 $\\dfrac{CO}{BO}=\\dfrac{2}{3}$ 和 $BC=6$ 得 $CO=\\dfrac{2}{5}\\times6=\\dfrac{12}{5}$；由 $\\triangle GOC\\sim\\triangle GEM$ 得 $\\dfrac{CO}{EM}=\\dfrac{GO}{GE}=\\dfrac{3}{5}$，故 $EM=\\dfrac{5}{3}CO=4$",
          "当点 $M$ 与点 $H$ 重合时，$DH=2\\sqrt{2}=\\sqrt{8}<\\sqrt{16}=4$，此时 $DE=EM-DH=4-2\\sqrt{2}>0$ 且 $AE=AD-DE=6-(4-2\\sqrt{2})=2+2\\sqrt{2}<2+4=6$（$AD=6$），说明此时点 $E$ 确实在线段 $AD$ 上",
          "$\\therefore CG$ 的最小值为 $\\dfrac{3}{2}\\times2\\sqrt{2}=3\\sqrt{2}$"
        ],
        "why": "点 $C$ 固定、直线 $AD$ 固定，最短距离就是垂线段 $CH$；算出 $EM=4$ 后可以确认垂足位置对应的点 $E$ 没跑出边 $AD$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore CG$ 的最小值为 $\\dfrac{3}{2}\\times2\\sqrt{2}=3\\sqrt{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 254.46\"><polygon points=\"103.23,148.46 219.88,142.58 266.87,95.59\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"394.84,133.77 219.88,142.58 149.38,213.08\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"266.87,95.59 211.49,40.2 156.1,95.59\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"38.62\" y1=\"213.08\" x2=\"149.38\" y2=\"213.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.38\" y1=\"213.08\" x2=\"266.87\" y2=\"95.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"266.87\" y1=\"95.59\" x2=\"156.1\" y2=\"95.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.1\" y1=\"95.59\" x2=\"38.62\" y2=\"213.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.23\" y1=\"148.46\" x2=\"149.38\" y2=\"213.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.23\" y1=\"148.46\" x2=\"348.69\" y2=\"69.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"348.69\" y1=\"69.15\" x2=\"394.84\" y2=\"133.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.38\" y1=\"213.08\" x2=\"394.84\" y2=\"133.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"266.87\" y1=\"95.59\" x2=\"394.84\" y2=\"133.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.23\" y1=\"148.46\" x2=\"394.84\" y2=\"133.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.1\" y1=\"95.59\" x2=\"211.49\" y2=\"40.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"266.87\" y1=\"95.59\" x2=\"181.56\" y2=\"70.13\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"266.87\" y1=\"95.59\" x2=\"211.49\" y2=\"40.2\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"205.12,46.57 211.49,52.93 217.85,46.57\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"38.62\" cy=\"213.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"23.62\" y=\"227.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"149.38\" cy=\"213.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"145.38\" y=\"231.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"266.87\" cy=\"95.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"268\" y=\"83.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"156.1\" cy=\"95.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"139.1\" y=\"93.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"103.23\" cy=\"148.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"86.23\" y=\"145.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"348.69\" cy=\"69.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"354.69\" y=\"63.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"394.84\" cy=\"133.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"402.84\" y=\"139.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"219.88\" cy=\"142.58\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"223.88\" y=\"158.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">O</text><circle cx=\"181.56\" cy=\"70.13\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"163.56\" y=\"67.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text><circle cx=\"211.49\" cy=\"40.2\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"205.49\" y=\"30.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text></svg>",
        "caption": "连接 $EG$ 交 $BC$ 于点 $O$，延长 $GC$ 交直线 $AD$ 于点 $M$，作 $CH\\perp AD$ 于点 $H$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "连接 $EG$ 交 $BC$ 于点 $O$，构成相似三角形 $\\triangle EOC\\sim\\triangle GOB$（红色填充）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "延长 $GC$ 交直线 $AD$ 于点 $M$，得 $CG=\\dfrac{3}{2}CM$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "过点 $C$ 作 $CH\\perp AD$ 于点 $H$，在等腰直角 $\\triangle CHD$（绿色填充）中求最短距离"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $CF=\\dfrac{1}{2}CE$ 错看成 $\\dfrac{EC}{EF}=\\dfrac{1}{2}$，会把比例算错成 $CG=2CM$。",
      "把 $CM$ 与 $CG$ 的比颠倒成 $CG=\\dfrac{2}{3}CM$，会错算出 $\\dfrac{4\\sqrt{2}}{3}$。"
    ],
    "summary": "平行四边形动点求最值：看到线段定比和平行四边形，连对角线构八字形相似，再借平行对边把动线段转化成定点到定直线的垂线段。"
  },
  "16": {
    "answer": "$AB=9$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "两个三角形如果有两对角分别相等，那么这两个三角形相似；相似三角形的对应边成比例。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACD=\\angle B$",
        "m": "已经给出一对相等的角，再找一对相等的角就能证相似。",
        "at": [
          [
            1,
            "$\\because\\angle ACD=\\angle B$（已知）"
          ]
        ]
      },
      {
        "q": "$\\angle A$ 是 $\\triangle ACD$ 和 $\\triangle ABC$ 的公共角",
        "src": "题图",
        "m": "公共角 $\\angle A$ 提供第二对相等的角，满足两角分别相等。",
        "at": [
          [
            1,
            "$\\angle A=\\angle A$（公共角）"
          ]
        ]
      },
      {
        "q": "$AC=6$",
        "m": "$AC$ 同时在两个三角形里，代入比例式后会出现 $AC^2$。",
        "at": [
          [
            2,
            "代入 $AC=6$"
          ]
        ]
      },
      {
        "q": "$AD=4$",
        "m": "$AD$ 是 $\\triangle ACD$ 中与 $AC$ 对应的边。",
        "at": [
          [
            2,
            "$AD=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AB$ 的长",
        "m": "由相似三角形对应边成比例列方程求出 $AB$。"
      }
    ],
    "idea": "用已知等角和公共角 $\\angle A$ 证明 $\\triangle ACD\\sim\\triangle ABC$，再按对应顶点的顺序写比例式求出 $AB$。",
    "steps": [
      {
        "title": "证明 $\\triangle ACD\\sim\\triangle ABC$",
        "work": [
          "在 $\\triangle ACD$ 和 $\\triangle ABC$ 中",
          "$\\because\\angle ACD=\\angle B$（已知），$\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\triangle ACD$ 与 $\\triangle ABC$ 共用顶点 $A$，马上想到用公共角凑齐两对等角。"
      },
      {
        "title": "列比例式求 $AB$",
        "work": [
          "$\\because\\triangle ACD\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AC}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{4}{6}=\\dfrac{6}{AB}$（代入 $AC=6$，$AD=4$）",
          "$4AB=36$（交叉相乘）",
          "$AB=9$（两边都除以 $4$）"
        ],
        "why": "点 $A$ 对点 $A$、点 $C$ 对点 $B$、点 $D$ 对点 $C$，所以 $AD$ 对应 $AC$，$AC$ 对应 $AB$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$AB=9$"
    ],
    "check": "检验比值：$\\dfrac{AD}{AC}=\\dfrac{4}{6}=\\dfrac{2}{3}$，$\\dfrac{AC}{AB}=\\dfrac{6}{9}=\\dfrac{2}{3}$，两比相等，正确。",
    "pitfalls": [
      "写对应边时把 $AD$ 和 $AB$ 错配成一对，列成 $\\dfrac{AD}{AB}=\\dfrac{AC}{BC}$ 就无法算出 $AB$。"
    ],
    "summary": "共角型相似中，先按相等角的顶点排好对应顺序，再写出公共边的平方等于两对应边之积。"
  },
  "17": {
    "answer": "（1）$\\triangle ABC\\sim\\triangle ACD$；（2）$AD=\\dfrac{25}{8}$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "直角三角形斜边上作高，分出的小直角三角形和原直角三角形共用一个锐角，又都有一个 $90^\\circ$ 角，所以一定相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "写出两个相似三角形的对应顶点顺序后，前两个、后两个、首尾两个字母组成的边分别对应成比例。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$",
        "m": "$\\triangle ABC$ 是直角三角形，点 $C$ 是直角顶点。",
        "at": [
          [
            1,
            "$\\because\\angle ACB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$CD\\perp AB$ 于点 $D$",
        "m": "得到 $\\angle ADC=90^\\circ$，与 $\\angle ACB$ 相等。",
        "at": [
          [
            1,
            "$\\because CD\\perp AB$"
          ]
        ]
      },
      {
        "q": "$AB=8$，$AC=5$",
        "m": "第（2）问把 $AB=8$、$AC=5$ 代入比例式，就能求出 $AD$。",
        "at": [
          [
            2,
            "代入 $AB=8$，$AC=5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\triangle ABC\\sim\\triangle ACD$",
        "m": "找出一对直角相等和一对公共角。"
      },
      {
        "goal": true,
        "q": "求 $AD$ 的长度",
        "m": "用第（1）问的相似写比例式求 $AD$。"
      }
    ],
    "idea": "第（1）问用直角相等和公共角 $\\angle A$ 证相似；第（2）问按第（1）问的字母顺序写比例式代入求解。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle ABC\\sim\\triangle ACD$",
        "work": [
          "$\\because CD\\perp AB$，$\\therefore\\angle ADC=90^\\circ$（垂直的定义）",
          "$\\because\\angle ACB=90^\\circ$，$\\therefore\\angle ACB=\\angle ADC$",
          "在 $\\triangle ABC$ 和 $\\triangle ACD$ 中，$\\angle ACB=\\angle ADC$，$\\angle BAC=\\angle CAD$（公共角）",
          "$\\therefore\\triangle ABC\\sim\\triangle ACD$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个直角三角形共用了锐角 $\\angle A$，直角又相等，直接满足两角分别相等。"
      },
      {
        "title": "（2）列比例式求 $AD$",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle ACD$（第（1）问已证）",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AC}{AD}$（相似三角形的对应边成比例）",
          "$\\dfrac{8}{5}=\\dfrac{5}{AD}$（代入 $AB=8$，$AC=5$）",
          "$8AD=25$（交叉相乘）",
          "$AD=\\dfrac{25}{8}$（两边都除以 $8$）"
        ],
        "why": "在 $\\triangle ABC\\sim\\triangle ACD$ 中，首尾字母 $AC$ 对 $AD$，前两个字母 $AB$ 对 $AC$，恰好只含已知的 $AB$、$AC$ 和要求的 $AD$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$AD=\\dfrac{25}{8}$"
    ],
    "check": "用面积与勾股定理检验：$BC=\\sqrt{8^2-5^2}=\\sqrt{39}$，$CD=\\dfrac{AC\\cdot BC}{AB}=\\dfrac{5\\sqrt{39}}{8}$，$AD=\\sqrt{AC^2-CD^2}=\\sqrt{25-\\dfrac{975}{64}}=\\sqrt{\\dfrac{625}{64}}=\\dfrac{25}{8}$，正确。",
    "pitfalls": [
      "写比例式时把 $AB$ 错配给 $AD$，列成 $\\dfrac{AB}{AD}=\\dfrac{AC}{CD}$，既写反了对应边又引入未知数 $CD$。"
    ],
    "summary": "直角三角形斜边作高：先用公共角加直角证相似，再按对应顶点顺序写出比例式求线段长。"
  },
  "18": {
    "answer": "（1）$\\triangle CAE\\sim\\triangle EBD$；（2）$ED=6$",
    "knowledge": [
      {
        "name": "一线三等角模型",
        "content": "点 $E$ 在线段 $AB$ 上，且 $\\angle A=\\angle CED=\\angle B$ 时，利用平角 $180^\\circ$ 与三角形内角和 $180^\\circ$（或三角形外角性质），能推出 $\\angle ACE=\\angle DEB$，从而证得两侧两个三角形相似。"
      },
      {
        "name": "角平分线的性质与相似传递",
        "content": "角平分线把一个角分成两个相等的角。把等角传递到中间的 $\\triangle CED$ 中，常能再证出一对相似三角形求线段长。"
      }
    ],
    "keys": [
      {
        "q": "$E$ 为 $AB$ 上一点",
        "m": "$A$、$E$、$B$ 共线，$\\angle AEB$ 是平角 $180^\\circ$（或 $\\angle CEB$ 是 $\\triangle CAE$ 的外角），用来把 $\\angle CED$ 和 $\\angle A$ 联系起来。",
        "at": [
          [
            1,
            "$\\because$ 点 $E$ 在线段 $AB$ 上"
          ]
        ]
      },
      {
        "q": "$\\angle A=\\angle CED=\\angle B$",
        "m": "第（1）问用 $\\angle A=\\angle CED$ 推 $\\angle ACE=\\angle DEB$，再配 $\\angle A=\\angle B$；第（2）问还用 $\\angle CED=\\angle B$ 证 $\\triangle CED\\sim\\triangle EBD$。",
        "at": [
          [
            1,
            "$\\because\\angle A=\\angle CED$"
          ],
          [
            2,
            "$\\angle CED=\\angle B$（已知）"
          ]
        ]
      },
      {
        "q": "$CE$ 平分 $\\angle ACD$",
        "m": "得到 $\\angle DCE=\\angle ACE$，结合第（1）问的 $\\angle ACE=\\angle DEB$，就能得到 $\\angle DCE=\\angle DEB$。",
        "at": [
          [
            2,
            "$\\because CE$ 平分 $\\angle ACD$"
          ]
        ]
      },
      {
        "q": "$CD=9$，$BD=4$",
        "m": "代入 $\\triangle CED\\sim\\triangle EBD$ 的比例式，就能算出 $ED$。",
        "at": [
          [
            2,
            "代入 $CD=9$，$BD=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\triangle CAE\\sim\\triangle EBD$",
        "m": "除已知的 $\\angle A=\\angle B$ 外，再证出一对等角 $\\angle ACE=\\angle DEB$。"
      },
      {
        "goal": true,
        "q": "求 $ED$ 的长",
        "m": "证明 $\\triangle CED\\sim\\triangle EBD$，列比例式求 $ED$。"
      }
    ],
    "idea": "第（1）问由三角形内角和与平角（或外角性质）证 $\\angle ACE=\\angle DEB$，结合 $\\angle A=\\angle B$ 证相似；第（2）问用角平分线把等角传到 $\\angle DCE$，证 $\\triangle CED\\sim\\triangle EBD$，再用 $ED^2=CD\\cdot BD$ 求解。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle CAE\\sim\\triangle EBD$",
        "work": [
          "$\\because$ 点 $E$ 在线段 $AB$ 上",
          "$\\therefore\\angle AEC+\\angle CED+\\angle DEB=180^\\circ$（平角是 $180^\\circ$）",
          "在 $\\triangle CAE$ 中，$\\angle AEC+\\angle A+\\angle ACE=180^\\circ$（三角形内角和等于 $180^\\circ$）",
          "$\\because\\angle A=\\angle CED$（已知）",
          "$\\therefore\\angle ACE=\\angle DEB$（等式的性质，两个和为 $180^\\circ$ 的式子同时去掉 $\\angle AEC$ 和相等的角）",
          "在 $\\triangle CAE$ 和 $\\triangle EBD$ 中，$\\angle A=\\angle B$（已知），$\\angle ACE=\\angle DEB$",
          "$\\therefore\\triangle CAE\\sim\\triangle EBD$（两角分别相等的两个三角形相似）"
        ],
        "why": "点 $E$ 处的平角和 $\\triangle CAE$ 的内角和都是 $180^\\circ$，又共用 $\\angle AEC$ 且 $\\angle CED=\\angle A$，剩下的两个角必然相等。"
      },
      {
        "title": "（2）证 $\\triangle CED\\sim\\triangle EBD$ 并求 $ED$",
        "work": [
          "$\\because CE$ 平分 $\\angle ACD$",
          "$\\therefore\\angle DCE=\\angle ACE$（角平分线的定义）",
          "$\\because\\angle ACE=\\angle DEB$（第（1）问已证）",
          "$\\therefore\\angle DCE=\\angle DEB$（等量代换）",
          "在 $\\triangle CED$ 和 $\\triangle EBD$ 中，$\\angle DCE=\\angle DEB$，$\\angle CED=\\angle B$（已知）",
          "$\\therefore\\triangle CED\\sim\\triangle EBD$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CD}{ED}=\\dfrac{ED}{BD}$（相似三角形的对应边成比例）",
          "$\\therefore ED^2=CD\\cdot BD=9\\times4=36$（交叉相乘，代入 $CD=9$，$BD=4$）",
          "$\\therefore ED=6$（$ED>0$，取算术平方根）"
        ],
        "why": "已知 $CD=9$、$BD=4$ 分别在 $\\triangle CED$ 和 $\\triangle EBD$ 中，所以转向证明这两个三角形相似。注意对应顶点：$C$ 对 $E$、$E$ 对 $B$、$D$ 对 $D$，因此 $CD$ 对 $ED$、$ED$ 对 $BD$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore ED=6$"
    ],
    "pitfalls": [
      "第（2）问还一直盯着第（1）问的 $\\triangle CAE\\sim\\triangle EBD$，找不到 $CD$ 所在的三角形，忘记用角平分线把等角传进中间的 $\\triangle CED$。",
      "写 $\\triangle CED\\sim\\triangle EBD$ 的对应边时弄反顺序，把 $CD$ 错配给 $BD$。"
    ],
    "summary": "一线三等角遇到角平分线：不仅两侧三角形相似，中间的三角形也和两侧三角形相似，看已知边在哪两个三角形里就用哪一对。"
  },
  "19": {
    "answer": "（1）$\\triangle A_1B_1C_1$ 见图解，$A_1(1,3)$，$B_1(3,1)$，$C_1(5,1)$；（2）$(1,3)$",
    "knowledge": [
      {
        "name": "以原点为位似中心的作图与坐标变化",
        "content": "以原点 $O$ 为位似中心，在同侧把图形按相似比 $k$ 缩放时，每个顶点的横、纵坐标都乘 $k$。先算出新顶点的坐标，再在坐标系里描点、顺次连线。"
      }
    ],
    "keys": [
      {
        "q": "以原点 $O$ 为位似中心",
        "m": "对应点连线都经过原点 $O$，各顶点横、纵坐标直接乘同一个数。",
        "at": [
          [
            1,
            "横坐标和纵坐标都乘 $\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "$\\frac{A_1B_1}{AB}=\\frac{1}{2}$",
        "m": "新三角形的边长是原三角形的一半，缩放倍数是 $\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "相似比 $\\dfrac{A_1B_1}{AB}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "在第一象限内",
        "m": "两个三角形都在原点 $O$ 的同侧，乘的是正数 $\\dfrac{1}{2}$，不是 $-\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "在第一象限内（与 $\\triangle ABC$ 在原点 $O$ 的同侧）"
          ]
        ]
      },
      {
        "q": "题图网格中 $\\triangle ABC$ 的顶点是 $A(2,6)$，$B(6,2)$，$C(10,2)$",
        "src": "题图",
        "m": "把这三个顶点的横、纵坐标都乘 $\\dfrac{1}{2}$，就能准确描出 $A_1$、$B_1$、$C_1$。",
        "at": [
          [
            1,
            "由 $A(2,6)$ 得"
          ],
          [
            1,
            "由 $B(6,2)$ 得"
          ],
          [
            1,
            "由 $C(10,2)$ 得"
          ]
        ]
      },
      {
        "goal": true,
        "q": "画出 $\\triangle A_1B_1C_1$",
        "m": "算出三个新顶点的坐标后描点并顺次连接。"
      },
      {
        "goal": true,
        "q": "求点 $A_1$ 的坐标",
        "m": "写出第（1）问求出的点 $A_1$ 的坐标。"
      }
    ],
    "idea": "先核对题图网格中三个顶点的坐标，在原点同侧按相似比 $\\dfrac{1}{2}$ 把每个顶点的横、纵坐标都乘 $\\dfrac{1}{2}$，描出 $A_1$、$B_1$、$C_1$ 后顺次连线即可。",
    "steps": [
      {
        "title": "（1）算出对应顶点坐标并画图",
        "work": [
          "$\\because$ 位似中心是原点 $O$，相似比 $\\dfrac{A_1B_1}{AB}=\\dfrac{1}{2}$，且 $\\triangle A_1B_1C_1$ 在第一象限内（与 $\\triangle ABC$ 在原点 $O$ 的同侧）",
          "$\\therefore$ 各对应顶点的横坐标和纵坐标都乘 $\\dfrac{1}{2}$",
          "由 $A(2,6)$ 得 $A_1\\left(2\\times\\dfrac{1}{2},\\ 6\\times\\dfrac{1}{2}\\right)$，即 $A_1(1,3)$",
          "由 $B(6,2)$ 得 $B_1\\left(6\\times\\dfrac{1}{2},\\ 2\\times\\dfrac{1}{2}\\right)$，即 $B_1(3,1)$",
          "由 $C(10,2)$ 得 $C_1\\left(10\\times\\dfrac{1}{2},\\ 2\\times\\dfrac{1}{2}\\right)$，即 $C_1(5,1)$",
          "在网格中连接 $OA$、$OB$、$OC$（图中蓝色虚线），描出各自的中点 $A_1$、$B_1$、$C_1$，顺次连接得到红色实线 $\\triangle A_1B_1C_1$"
        ],
        "why": "先算坐标再描点，比直接目测找中点更不容易画偏；也可以用连接 $OA$、$OB$、$OC$ 取中点互相验证。"
      },
      {
        "title": "（2）写出点 $A_1$ 的坐标",
        "work": [
          "由第（1）问的计算可知，点 $A_1$ 的坐标为 $(1,3)$"
        ],
        "why": "第（1）问已经把 $A(2,6)$ 的横、纵坐标都乘了 $\\dfrac{1}{2}$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "点 $A_1$ 的坐标为 $(1,3)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 322.05\"><line x1=\"74.3\" y1=\"277.2\" x2=\"74.3\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"107.1\" y1=\"277.2\" x2=\"107.1\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"139.8\" y1=\"277.2\" x2=\"139.8\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"172.5\" y1=\"277.2\" x2=\"172.5\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"205.2\" y1=\"277.2\" x2=\"205.2\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"237.9\" y1=\"277.2\" x2=\"237.9\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"270.6\" y1=\"277.2\" x2=\"270.6\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"303.3\" y1=\"277.2\" x2=\"303.3\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"336.0\" y1=\"277.2\" x2=\"336.0\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"368.7\" y1=\"277.2\" x2=\"368.7\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"244.4\" x2=\"368.7\" y2=\"244.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"211.7\" x2=\"368.7\" y2=\"211.7\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"179.0\" x2=\"368.7\" y2=\"179.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"146.3\" x2=\"368.7\" y2=\"146.3\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"113.6\" x2=\"368.7\" y2=\"113.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"80.9\" x2=\"368.7\" y2=\"80.9\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"41.6\" y1=\"48.2\" x2=\"368.7\" y2=\"48.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><polygon points=\"74.34,179.02 139.76,244.44 205.19,244.44\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"277.15\" x2=\"408\" y2=\"277.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.63\" y1=\"300.05\" x2=\"41.63\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,277.15 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M41.63,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"74.34\" y1=\"274.15\" x2=\"74.34\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"107.05\" y1=\"274.15\" x2=\"107.05\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"139.76\" y1=\"274.15\" x2=\"139.76\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"172.47\" y1=\"274.15\" x2=\"172.47\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"205.19\" y1=\"274.15\" x2=\"205.19\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"237.9\" y1=\"274.15\" x2=\"237.9\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"270.61\" y1=\"274.15\" x2=\"270.61\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"303.32\" y1=\"274.15\" x2=\"303.32\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336.03\" y1=\"274.15\" x2=\"336.03\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"368.75\" y1=\"274.15\" x2=\"368.75\" y2=\"280.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"244.44\" x2=\"44.63\" y2=\"244.44\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"211.73\" x2=\"44.63\" y2=\"211.73\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"179.02\" x2=\"44.63\" y2=\"179.02\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"146.31\" x2=\"44.63\" y2=\"146.31\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"113.59\" x2=\"44.63\" y2=\"113.59\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"80.88\" x2=\"44.63\" y2=\"80.88\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"38.63\" y1=\"48.17\" x2=\"44.63\" y2=\"48.17\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"41.63\" y1=\"277.15\" x2=\"107.05\" y2=\"80.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.63\" y1=\"277.15\" x2=\"237.9\" y2=\"211.73\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.63\" y1=\"277.15\" x2=\"368.75\" y2=\"211.73\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"107.05,80.88 237.9,211.73 368.75,211.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"74.34,179.02 139.76,244.44 205.19,244.44\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"295.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"49.63\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"27.63\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"70.34\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"103.05\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"135.76\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"168.47\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"201.19\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"233.9\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"266.61\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">7</text><text x=\"299.32\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"332.03\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">9</text><text x=\"364.75\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><text x=\"23.63\" y=\"248.44\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"23.63\" y=\"215.73\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"23.63\" y=\"183.02\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"23.63\" y=\"150.31\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"23.63\" y=\"117.59\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"23.63\" y=\"84.88\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"23.63\" y=\"52.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">7</text><circle cx=\"107.05\" cy=\"80.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"92.05\" y=\"76.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"237.9\" cy=\"211.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"237.9\" y=\"227.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"368.75\" cy=\"211.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.75\" y=\"215.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"74.34\" cy=\"179.02\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"50.5\" y=\"175\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"139.76\" cy=\"244.44\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"109.5\" y=\"241\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"205.19\" cy=\"244.44\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"208.19\" y=\"261.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text></svg>",
        "caption": "以原点 $O$ 为位似中心、在第一象限内缩小为原来 $\\dfrac{1}{2}$ 的 $\\triangle A_1B_1C_1$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "所求位似图形 $\\triangle A_1B_1C_1$，顶点为 $A_1(1,3)$，$B_1(3,1)$，$C_1(5,1)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "连接原点 $O$ 与原顶点的线段 $OA$、$OB$、$OC$，新顶点分别是这三条线段的中点"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $\\dfrac{A_1B_1}{AB}=\\dfrac{1}{2}$ 理解反，把原坐标乘了 $2$ 变成放大图形。",
      "没有标出顶点字母 $A_1$、$B_1$、$C_1$，作图题容易被扣步骤分。"
    ],
    "summary": "在网格里以原点为位似中心画图：先看清比例是放大还是缩小、同侧还是异侧，把每个顶点坐标同乘对应系数后描点连线。",
    "stemIssue": "原卷题干文字印作 $C(10,0)$，而原卷坐标系网格图中点 $C$ 的位置实际是 $(10,2)$（对应缩小一半后的点 $C_1(5,1)$）。本精讲按题图中的 $C(10,2)$ 作图；若按题干文字 $C(10,0)$ 作图，则 $C_1$ 为 $(5,0)$，第（2）问答案 $A_1(1,3)$ 不受影响。"
  },
  "20": {
    "answer": "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{1}{4}$",
    "knowledge": [
      {
        "name": "等可能事件的概率公式",
        "content": "一次试验有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么事件 $A$ 发生的概率 $P(A)=\\dfrac{m}{n}$。"
      },
      {
        "name": "列表法求两步试验的概率",
        "content": "两个人各自独立抽签，可以抽到同一个实验。用表格把两人的所有抽签组合列全，再数出符合要求的结果数除以总结果数。"
      }
    ],
    "keys": [
      {
        "q": "$A$，$B$，$C$，$D$ 四个实验",
        "m": "每人抽签都有 $4$ 种结果。",
        "at": [
          [
            1,
            "（$A$，$B$，$C$，$D$）"
          ],
          [
            2,
            "小明有 $4$ 种结果，小敏也有 $4$ 种结果"
          ]
        ]
      },
      {
        "q": "每位学生只参加其中一个实验的考试",
        "m": "每个人只抽 $1$ 个实验，两人各自抽签，可以抽到同一个实验。",
        "at": [
          [
            2,
            "每人各自抽签，可以抽到同一个实验"
          ]
        ]
      },
      {
        "q": "由学生自己抽签决定",
        "m": "每个实验被抽到的可能性相同，满足等可能条件。",
        "at": [
          [
            1,
            "共有 $4$ 种等可能的结果"
          ],
          [
            2,
            "共有 $16$ 种等可能的结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "小明抽到实验 $D$ 的概率",
        "m": "从 $4$ 种等可能结果里数出抽到 $D$ 的结果数。"
      },
      {
        "goal": true,
        "q": "小明和小敏抽到同一个实验的概率",
        "m": "列出 $4\\times4$ 表格，数出两人字母相同的结果数。"
      }
    ],
    "idea": "第（1）问直接用 $1$ 除以 $4$；第（2）问列出 $4\\times4$ 表格，找出 $16$ 种结果里两人抽到同一个实验的 $4$ 种结果。",
    "steps": [
      {
        "title": "（1）求小明抽到实验 $D$ 的概率",
        "work": [
          "小明抽签共有 $4$ 种等可能的结果（$A$，$B$，$C$，$D$），其中抽到实验 $D$ 的结果只有 $1$ 种",
          "$\\therefore P(\\text{小明抽到实验 }D)=\\dfrac{1}{4}$"
        ],
        "why": "只有一个步骤、四种结果机会均等，直接套概率公式。"
      },
      {
        "title": "（2）列表求两人抽到同一个实验的概率",
        "work": [
          "每人各自抽签，可以抽到同一个实验：小明有 $4$ 种结果，小敏也有 $4$ 种结果，列表见下方图解",
          "由表格可知，共有 $16$ 种等可能的结果",
          "其中小明和小敏抽到同一个实验的结果有 $(A,A)$，$(B,B)$，$(C,C)$，$(D,D)$，共 $4$ 种（图中红色填充格）",
          "$\\therefore P(\\text{两人抽到同一个实验})=\\dfrac{4}{16}=\\dfrac{1}{4}$"
        ],
        "why": "解答题要求用列表或树状图展示全部结果，列表时注意不要把对角线划掉。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P(\\text{两人抽到同一个实验})=\\dfrac{4}{16}=\\dfrac{1}{4}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 428 220\"><rect x=\"112\" y=\"56\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"188\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"264\" y=\"132\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"340\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"12\" x2=\"112\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"188\" y1=\"12\" x2=\"188\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"264\" y1=\"12\" x2=\"264\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"340\" y1=\"12\" x2=\"340\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"416\" y1=\"12\" x2=\"416\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"416\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"416\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"416\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"416\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"416\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"416\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"112\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"106\" y=\"29\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">小敏</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">小明</text><text x=\"150\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"62\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"226\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"62\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"302\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"62\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"378\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"62\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"150\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"226\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"302\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"378\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"150\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"226\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"302\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"378\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"150\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"226\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"302\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text><text x=\"378\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"150\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"226\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"302\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"378\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, D)</text></svg>",
        "caption": "小明与小敏抽签结果的全部 $16$ 种等可能情况",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "小明和小敏抽到同一个实验的 $4$ 种结果"
          }
        ]
      }
    ],
    "pitfalls": [
      "解答题漏写“共有 $16$ 种等可能的结果”这句话，容易被扣规范分。",
      "误把每人抽签当成不放回抽取，划掉对角线会算出错误结果 $0$。"
    ],
    "summary": "两步独立抽签求概率：先确认能否重复，再完整画表或树状图，写出“共有多少种等可能结果”与“满足条件的有多少种”。"
  },
  "21": {
    "answer": "$BD=30$",
    "knowledge": [
      {
        "name": "直角三角形斜边上的高分出的相似三角形",
        "content": "在直角三角形中作斜边上的高，高把原直角三角形分成的两个小直角三角形彼此相似，高的平方等于斜边被分成的两条线段的乘积。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "四个角都是直角，所以 $\\angle BAD=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "直角尺",
        "m": "结合题图 2，直角尺的两条内边分别经过点 $A$ 和点 $B$，内直角顶点在点 $E$，所以 $\\angle AEB=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 直角尺的内直角顶点是点 $E$"
          ]
        ]
      },
      {
        "q": "点 $E$ 落在 $BD$ 上",
        "m": "点 $E$ 在线段 $BD$ 上，所以 $\\angle AED=180^\\circ-90^\\circ=90^\\circ$，且 $BD=BE+DE$。",
        "at": [
          [
            1,
            "点 $E$ 在线段 $BD$ 上"
          ],
          [
            2,
            "由点 $E$ 在线段 $BD$ 上"
          ]
        ]
      },
      {
        "q": "$BE=2AE=24$",
        "m": "一次给出了两条线段的长：$BE=24$，$AE=24\\div2=12$。",
        "at": [
          [
            2,
            "$\\because BE=2AE=24$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $BD$ 的长",
        "m": "先求 $DE$，再和 $BE$ 相加就得到 $BD$。"
      }
    ],
    "idea": "从题图 2 抽象出 $\\mathrm{Rt}\\triangle ABD$ 和斜边上的高 $AE$，证明 $\\triangle DAE\\sim\\triangle ABE$，用比例式求出 $DE$，再加上 $BE$ 得到 $BD$。",
    "steps": [
      {
        "title": "证明 $\\triangle DAE\\sim\\triangle ABE$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle BAD=90^\\circ$（矩形的四个角都是直角）",
          "$\\therefore\\angle BAE+\\angle DAE=90^\\circ$",
          "$\\because$ 直角尺的内直角顶点是点 $E$，点 $E$ 在线段 $BD$ 上",
          "$\\therefore\\angle AEB=90^\\circ$，$\\angle AED=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle BAE+\\angle ABE=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle DAE=\\angle ABE$（同角的余角相等）",
          "在 $\\triangle DAE$ 和 $\\triangle ABE$ 中，$\\angle AED=\\angle BEA=90^\\circ$，$\\angle DAE=\\angle ABE$",
          "$\\therefore\\triangle DAE\\sim\\triangle ABE$（两角分别相等的两个三角形相似）"
        ],
        "why": "矩形的角 $\\angle BAD=90^\\circ$ 与直角尺的 $\\angle AEB=90^\\circ$ 凑成了典型的“直角三角形斜边作高”模型。"
      },
      {
        "title": "求 $DE$ 和 $BD$",
        "work": [
          "$\\because BE=2AE=24$，$\\therefore BE=24$，$AE=12$",
          "$\\because\\triangle DAE\\sim\\triangle ABE$",
          "$\\therefore\\dfrac{DE}{AE}=\\dfrac{AE}{BE}$（相似三角形的对应边成比例）",
          "$\\dfrac{DE}{12}=\\dfrac{12}{24}$（代入 $AE=12$，$BE=24$）",
          "$24DE=144$（交叉相乘）",
          "$DE=6$（两边都除以 $24$）",
          "由点 $E$ 在线段 $BD$ 上，得 $BD=BE+DE$",
          "$\\therefore BD=24+6=30$"
        ],
        "why": "在 $\\triangle DAE\\sim\\triangle ABE$ 中，$D$ 对 $A$、$A$ 对 $B$、$E$ 对 $E$，所以 $DE$ 对 $AE$、$AE$ 对 $BE$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore BD=24+6=30$"
    ],
    "check": "用勾股定理验一遍：$AB=\\sqrt{AE^2+BE^2}=\\sqrt{12^2+24^2}=\\sqrt{720}$，$AD=\\sqrt{AE^2+DE^2}=\\sqrt{12^2+6^2}=\\sqrt{180}$，$BD=\\sqrt{AB^2+AD^2}=\\sqrt{720+180}=\\sqrt{900}=30$，正确。",
    "pitfalls": [
      "把 $BE=2AE=24$ 错看成 $AE=24$、$BE=48$，结果会翻倍成 $60$。",
      "求出 $DE=6$ 就忘记加 $BE=24$。"
    ],
    "summary": "实际工具题先去掉工具外形、画清纯几何关系：矩形里出现过顶点垂直于对角线的线段，直接证两个小直角三角形相似。"
  },
  "22": {
    "answer": "（1）$200$，$20$，$135$；（2）$380$ 人；（3）$\\dfrac{2}{3}$",
    "knowledge": [
      {
        "name": "频数、总数与扇形圆心角的关系",
        "content": "总人数等于某组的频数除以该组所占的百分比；某组扇形的圆心角等于 $360^\\circ$ 乘该组频数占总人数的比例。"
      },
      {
        "name": "用样本估计总体",
        "content": "用样本中某类人数占抽样总人数的比例，乘全校总人数，就可以估计全校这类人数。"
      },
      {
        "name": "不放回抽取的列表法",
        "content": "从 $4$ 名同学中随机选 $2$ 名，同一人不能被选两次，列表划掉对角线后共 $12$ 种等可能结果。"
      }
    ],
    "keys": [
      {
        "q": "统计表中 $B$ 频数 $75$，$C$ 频数 $69$，$D$ 频数 $36$",
        "src": "题中统计表",
        "m": "$D$ 等级既有频数又有百分比，用 $D$ 等级的频数除以所占百分比先求出抽样总人数。",
        "at": [
          [
            1,
            "由 $D$ 等级频数为 $36$"
          ],
          [
            1,
            "$n=200-75-69-36=20$"
          ]
        ]
      },
      {
        "q": "扇形统计图中 $D$ 等级占 $18\\%$",
        "src": "题图",
        "m": "用 $36\\div18\\%$ 求出总人数。",
        "at": [
          [
            1,
            "占总人数的 $18\\%$"
          ]
        ]
      },
      {
        "q": "共有 $800$ 人参加比赛",
        "m": "第（2）问用 $800$ 乘样本里 $B$ 等级及以上所占的比例。",
        "at": [
          [
            2,
            "$800\\times\\dfrac{20+75}{200}=800\\times\\dfrac{95}{200}=380$"
          ]
        ]
      },
      {
        "q": "两名男生和两名女生",
        "m": "第（3）问共 $4$ 名同学，记作男 $1$、男 $2$、女 $1$、女 $2$。",
        "at": [
          [
            3,
            "记两名男生为男 $1$、男 $2$，两名女生为女 $1$、女 $2$"
          ]
        ]
      },
      {
        "q": "随机挑选两名同学",
        "m": "挑的是两名不同同学，相当于不放回，列表时要划掉对角线。",
        "at": [
          [
            3,
            "同一名同学不能被选两次"
          ]
        ]
      },
      {
        "goal": true,
        "q": "达到 $B$ 等级及以上的有多少人",
        "m": "注意“$B$ 等级及以上”包括 $A$ 等级和 $B$ 等级，不要漏掉 $A$ 等级。"
      },
      {
        "goal": true,
        "q": "恰好选中“一男一女”的概率",
        "m": "在列表的 $12$ 种结果里数出一男一女的结果数。"
      }
    ],
    "idea": "第（1）问先由 $D$ 等级的频数和百分比求总人数，再减出 $n$、算出 $B$ 等级的圆心角；第（2）问把 $A$、$B$ 两组频数合起来估计全校人数；第（3）问用不放回列表法求概率。",
    "steps": [
      {
        "title": "（1）求抽样总人数、$n$ 和圆心角",
        "work": [
          "由 $D$ 等级频数为 $36$，占总人数的 $18\\%$，得随机抽取的学生人数为 $36\\div18\\%=36\\div0.18=200$（人）",
          "$n=200-75-69-36=20$",
          "$B$ 等级对应扇形的圆心角为 $360^\\circ\\times\\dfrac{75}{200}=360^\\circ\\times\\dfrac{3}{8}=135^\\circ$"
        ],
        "why": "表格和扇形图里，只有 $D$ 等级同时给出了具体人数和百分比，$D$ 等级是整道统计题的突破口。"
      },
      {
        "title": "（2）估计达到 $B$ 等级及以上的人数",
        "work": [
          "样本中成绩达到 $B$ 等级及以上（包括 $A$ 等级和 $B$ 等级）的人数为 $20+75=95$（人）",
          "估计该校达到 $B$ 等级及以上的人数为 $800\\times\\dfrac{20+75}{200}=800\\times\\dfrac{95}{200}=380$（人）",
          "答：估计该校成绩达到 $B$ 等级及以上的有 $380$ 人"
        ],
        "why": "“$B$ 等级及以上”指的是成绩不低于 $B$，包括更优秀的 $A$ 等级和 $B$ 等级本身。"
      },
      {
        "title": "（3）列表求恰好选中“一男一女”的概率",
        "work": [
          "记两名男生为男 $1$、男 $2$，两名女生为女 $1$、女 $2$",
          "随机挑选两名同学，同一名同学不能被选两次，列表见下方图解（划掉对角线上的灰色“—”）",
          "由表格可知，共有 $12$ 种等可能的结果",
          "其中恰好选中“一男一女”的结果有 $8$ 种（图中红色填充格）",
          "$\\therefore P(\\text{恰好选中一男一女})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
        ],
        "why": "四个人编号后再列表，就不会漏掉（先男后女）和（先女后男）两种顺序。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore P(\\text{恰好选中一男一女})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 452 220\"><rect x=\"276\" y=\"56\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"358\" y=\"56\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"276\" y=\"94\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"358\" y=\"94\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"112\" y=\"132\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"194\" y=\"132\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"112\" y=\"170\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"194\" y=\"170\" width=\"82\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"112\" y1=\"12\" x2=\"112\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"194\" y1=\"12\" x2=\"194\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"12\" x2=\"276\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"358\" y1=\"12\" x2=\"358\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"440\" y1=\"12\" x2=\"440\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"440\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"440\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"440\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"440\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"440\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"440\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"112\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"106\" y=\"29\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"18\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第一次</text><text x=\"153\" y=\"40\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><text x=\"62\" y=\"80\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><text x=\"235\" y=\"40\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text><text x=\"62\" y=\"118\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">男<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text><text x=\"317\" y=\"40\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><text x=\"62\" y=\"156\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><text x=\"399\" y=\"40\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text><text x=\"62\" y=\"194\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">女<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text><text x=\"153\" y=\"80\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"235\" y=\"80\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(男<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">, 男</tspan><tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"317\" y=\"80\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">, 女</tspan><tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"399\" y=\"80\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">, 女</tspan><tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"153\" y=\"118\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(男<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">, 男</tspan><tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"235\" y=\"118\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"317\" y=\"118\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">, 女</tspan><tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"399\" y=\"118\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(男<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">, 女</tspan><tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"153\" y=\"156\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">, 男</tspan><tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"235\" y=\"156\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">, 男</tspan><tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"317\" y=\"156\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"399\" y=\"156\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(女<tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">, 女</tspan><tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"153\" y=\"194\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">, 男</tspan><tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"235\" y=\"194\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(女<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">, 男</tspan><tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"317\" y=\"194\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(女<tspan font-size=\"10\" dy=\"4\">2</tspan><tspan dy=\"-4\">, 女</tspan><tspan font-size=\"10\" dy=\"4\">1</tspan><tspan dy=\"-4\">)</tspan></text><text x=\"399\" y=\"194\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "第（3）问不放回任选两人的全部 $12$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好选中“一男一女”的 $8$ 种结果"
          },
          {
            "color": "#9ca3af",
            "style": "mark",
            "label": "对角线“—”表示同一人不能重复入选"
          }
        ]
      }
    ],
    "check": "检验第（1）问：各组频数之和 $20+75+69+36=200$，$D$ 组占比 $\\dfrac{36}{200}=18\\%$，一致。检验第（3）问：“两男”有 $2$ 种、“两女”有 $2$ 种，共 $4$ 种，其余 $12-4=8$ 种是一男一女，概率 $\\dfrac{8}{12}=\\dfrac{2}{3}$，正确。",
    "pitfalls": [
      "第（2）问把“$B$ 等级及以上”只算成 $B$ 等级，漏加 $A$ 等级的 $20$ 人，会错算出 $300$ 人。",
      "第（3）问忘记划掉对角线，算成分母 $16$，会错得出 $\\dfrac{8}{16}=\\dfrac{1}{2}$。"
    ],
    "summary": "统计图表结合概率题：统计部分先找“频数与百分比同时已知”的那一组求总数；概率部分先判是否放回，再列表计数。"
  },
  "23": {
    "answer": "$18$ 米",
    "knowledge": [
      {
        "name": "镜面反射与相似三角形测高",
        "content": "光经水平平面镜反射时，反射角等于入射角，所以入射光线、反射光线与水平地面的夹角也相等。加上人与物体都垂直于地面，立刻得到两个相似的直角三角形。"
      },
      {
        "name": "等腰直角三角形的性质",
        "content": "直角三角形中如果有一个锐角是 $45^\\circ$，那么另一个锐角也是 $45^\\circ$，两条直角边相等。遇到 $135^\\circ$ 角时，作垂线拆出 $90^\\circ$ 和 $45^\\circ$ 就能用。"
      }
    ],
    "keys": [
      {
        "q": "$EF$、$CD$、$AB$ 均垂直于 $FB$",
        "m": "得到三个直角 $\\angle EFG=\\angle CDB=\\angle ABG=90^\\circ$，既用于证相似，也用于构造矩形。",
        "at": [
          [
            1,
            "$\\because CD\\perp FB$，$AB\\perp FB$"
          ],
          [
            2,
            "$\\because EF\\perp FB$，$AB\\perp FB$"
          ]
        ]
      },
      {
        "q": "$\\angle ACD=135^\\circ$",
        "m": "过点 $C$ 作水平垂线 $CH\\perp AB$，把 $135^\\circ$ 拆成 $90^\\circ+45^\\circ$，就能得到等腰直角 $\\triangle ACH$。",
        "at": [
          [
            1,
            "$\\because\\angle ACD=135^\\circ$"
          ]
        ]
      },
      {
        "q": "水平放置了一个小平面镜",
        "m": "平面镜反射使两条光线与地面的夹角相等，即 $\\angle EGF=\\angle AGB$。",
        "at": [
          [
            2,
            "$\\angle EGF=\\angle AGB$"
          ]
        ]
      },
      {
        "q": "$DG=5$ 米",
        "m": "$GB=GD+DB=5+DB$，把 $DB$ 换进 $GB$ 里就能列出关于树高的方程。",
        "at": [
          [
            2,
            "$\\because GB=GD+DB=5+(x-0.5)=x+4.5$"
          ]
        ]
      },
      {
        "q": "$FG=2$ 米，小明眼睛与地面的距离 $EF=1.6$ 米",
        "m": "$EF$ 和 $FG$ 是 $\\triangle EFG$ 的两条直角边，代入相似比例式。",
        "at": [
          [
            2,
            "代入 $EF=1.6$"
          ],
          [
            2,
            "$FG=2$"
          ]
        ]
      },
      {
        "q": "$CD=0.5$ 米",
        "m": "由矩形 $CDBH$ 得 $BH=CD=0.5$ 米，所以 $AH=AB-0.5$。",
        "at": [
          [
            1,
            "$\\therefore BH=CD=0.5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "古树的高度 $AB$ 为多少米",
        "m": "设 $AB=x$ 米，把 $DB$ 和 $GB$ 都用 $x$ 表示，代入比例式解方程。"
      }
    ],
    "idea": "过点 $C$ 作 $CH\\perp AB$ 于点 $H$，把 $135^\\circ$ 拆出 $45^\\circ$，得出 $DB=CH=AH=AB-0.5$；再由镜面反射证 $\\triangle EFG\\sim\\triangle ABG$，列方程求出 $AB$。",
    "steps": [
      {
        "title": "作辅助线 $CH\\perp AB$，用 $AB$ 表示 $DB$",
        "work": [
          "设这棵古树的高度 $AB=x$ 米",
          "过点 $C$ 作 $CH\\perp AB$ 于点 $H$（图中红色虚线）",
          "$\\because CD\\perp FB$，$AB\\perp FB$，$CH\\perp AB$",
          "$\\therefore\\angle CDB=\\angle ABD=\\angle CHB=90^\\circ$（垂直的定义）",
          "$\\therefore$ 四边形 $CDBH$ 是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore BH=CD=0.5$（米），$CH=DB$，$\\angle DCH=90^\\circ$（矩形的对边相等，四个角都是直角）",
          "$\\because\\angle ACD=135^\\circ$",
          "$\\therefore\\angle ACH=\\angle ACD-\\angle DCH=135^\\circ-90^\\circ=45^\\circ$",
          "在 $\\mathrm{Rt}\\triangle ACH$（图中橙色填充）中，$\\angle AHC=90^\\circ$，$\\angle ACH=45^\\circ$",
          "$\\therefore\\angle CAH=90^\\circ-45^\\circ=45^\\circ=\\angle ACH$（直角三角形的两个锐角互余）",
          "$\\therefore CH=AH$（等角对等边）",
          "$\\because AH=AB-BH=x-0.5$，$\\therefore DB=CH=x-0.5$（米）"
        ],
        "why": "无法到达树底 $B$，所以 $DB$ 测不到；利用 $135^\\circ$ 作水平线 $CH$ 构造出 $45^\\circ$ 等腰直角三角形，就能把未知的 $DB$ 用 $x$ 表示出来。"
      },
      {
        "title": "证 $\\triangle EFG\\sim\\triangle ABG$，列方程求 $AB$",
        "work": [
          "$\\because EF\\perp FB$，$AB\\perp FB$，$\\therefore\\angle EFG=\\angle ABG=90^\\circ$（垂直的定义）",
          "在 $\\triangle EFG$（图中蓝色填充）和 $\\triangle ABG$ 中，$\\angle EFG=\\angle ABG=90^\\circ$，$\\angle EGF=\\angle AGB$（反射角等于入射角，等角的余角相等，图中蓝色角弧）",
          "$\\therefore\\triangle EFG\\sim\\triangle ABG$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{EF}{AB}=\\dfrac{FG}{BG}$（相似三角形的对应边成比例）",
          "$\\because GB=GD+DB=5+(x-0.5)=x+4.5$（米）",
          "$\\therefore\\dfrac{1.6}{x}=\\dfrac{2}{x+4.5}$（代入 $EF=1.6$，$AB=x$，$FG=2$，$BG=x+4.5$）",
          "$2x=1.6(x+4.5)$（交叉相乘）",
          "$2x=1.6x+7.2$（去括号）",
          "$0.4x=7.2$（移项、合并同类项）",
          "$x=18$（两边都除以 $0.4$）",
          "答：这棵古树的高度 $AB$ 为 $18$ 米"
        ],
        "why": "把 $DB$ 换成 $x-0.5$ 后，$BG$ 和 $AB$ 都只含同一个未知数 $x$，代入相似比例式就得到一元一次方程。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$x=18$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 349.05\"><polygon points=\"385.82,47.19 140.94,292.06 385.82,292.06\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"42.99,276.67 42.99,299.06 70.98,299.06\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"31.8\" y1=\"299.06\" x2=\"404.01\" y2=\"299.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.99\" y1=\"276.67\" x2=\"42.99\" y2=\"299.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.99\" y1=\"276.67\" x2=\"70.98\" y2=\"299.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70.98\" y1=\"299.06\" x2=\"385.82\" y2=\"47.19\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.94\" y1=\"292.06\" x2=\"140.94\" y2=\"299.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.94\" y1=\"292.06\" x2=\"385.82\" y2=\"47.19\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.82\" y1=\"47.19\" x2=\"385.82\" y2=\"299.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.94\" y1=\"292.06\" x2=\"385.82\" y2=\"292.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"42.99,292.06 49.99,292.06 49.99,299.06\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"385.82,293.56 380.32,293.56 380.32,299.06\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"385.82,284.06 377.82,284.06 377.82,292.06\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M54.98,299.06 A16,16 0 0,1 58.48,289.06\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M88.15,285.32 A22,22 0 0,1 92.98,299.06\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M157.91,275.09 A24,24 0 0,1 164.94,292.06\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"42.99\" cy=\"299.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.99\" y=\"316.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"70.98\" cy=\"299.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"65.98\" y=\"316.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"140.94\" cy=\"299.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.94\" y=\"316.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"385.82\" cy=\"299.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"380.82\" y=\"316.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"42.99\" cy=\"276.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.99\" y=\"268.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"140.94\" cy=\"292.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"124.94\" y=\"287.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"385.82\" cy=\"47.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"381.82\" y=\"38.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"385.82\" cy=\"292.06\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"393.82\" y=\"290.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"182.92\" y=\"280.87\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">45°</text></svg>",
        "caption": "过点 $C$ 作 $CH\\perp AB$ 于点 $H$，把 $\\angle ACD=135^\\circ$ 分成 $90^\\circ$ 与 $45^\\circ$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $CH\\perp AB$，构造矩形 $CDBH$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等腰直角 $\\triangle ACH$（$\\angle ACH=45^\\circ$），得 $DB=CH=AH$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle EFG$ 与反射等角 $\\angle EGF=\\angle AGB$，得 $\\triangle EFG\\sim\\triangle ABG$"
          }
        ]
      }
    ],
    "check": "把 $AB=18$ 米代回检验：$AH=18-0.5=17.5$ 米，$DB=17.5$ 米，$BG=5+17.5=22.5$ 米；$\\dfrac{EF}{FG}=\\dfrac{1.6}{2}=0.8$，$\\dfrac{AB}{BG}=\\dfrac{18}{22.5}=0.8$，两比相等，正确。",
    "pitfalls": [
      "忘记减去测量器的高度 $CD=0.5$ 米，误把 $DB$ 当成 $AB=x$，会解错成 $x=20$。",
      "把 $DG=5$ 米当成 $BG$ 的全部长度，漏加 $DB$。"
    ],
    "summary": "无法到达底部的测高题：遇 $135^\\circ$ 作水平垂线拆出 $45^\\circ$ 等腰直角三角形，把测不到的底边距离用树高表示出来，再代入相似比例式解方程。"
  },
  "24": {
    "answer": "（1）$t=4$；（2）$t=\\dfrac{24}{7}$ 或 $t=2$",
    "knowledge": [
      {
        "name": "动点问题中线段长度与时间的表示",
        "content": "路程等于速度乘时间。动点向终点运动时，剩下来的线段长等于原边长减去走过的路程；同时运动且一点到终点即停，时间上限取各点到达终点时间的较小值。"
      },
      {
        "name": "相似三角形的分类讨论",
        "content": "两个直角三角形已经有一对直角相等，若要求其中一个锐角等于给定锐角 $\\angle A$，因为直角三角形有两个锐角，必须按“哪个锐角等于 $\\angle A$”分两种情况分别列比例式。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$，$AC=12\\text{cm}$，$BC=8\\text{cm}$",
        "m": "可算出 $S_{\\triangle ABC}=48\\text{cm}^2$，也是写 $CQ$ 和列相似比例式的边长依据。",
        "at": [
          [
            1,
            "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times12\\times8=48$"
          ],
          [
            2,
            "$CQ=8-t$"
          ]
        ]
      },
      {
        "q": "点 $P$ 的速度是 $2\\text{cm/s}$",
        "m": "点 $P$ 从 $C$ 向 $A$ 走，所以 $CP=2t$，走完 $12\\text{cm}$ 需要 $6$ 秒。",
        "at": [
          [
            1,
            "$CP=2t$"
          ]
        ]
      },
      {
        "q": "点 $Q$ 的速度是 $1\\text{cm/s}$",
        "m": "点 $Q$ 从 $B$ 向 $C$ 走，所以 $BQ=t$，剩余 $CQ=8-t$，走完 $8\\text{cm}$ 需要 $8$ 秒。",
        "at": [
          [
            1,
            "$BQ=t$，$CQ=8-t$"
          ]
        ]
      },
      {
        "q": "当有一点到达终点时，点 $P$，$Q$ 就停止运动",
        "m": "点 $P$ 用 $6$ 秒先到终点，所以 $t$ 的取值范围是 $0<t\\le6$（第（1）问需构成四边形 $APQB$，故 $0<t<6$），解出 $t$ 后必须检验。",
        "at": [
          [
            1,
            "运动时间 $t$ 满足 $0<t\\le6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "四边形 $APQB$ 的面积是 $\\triangle CPQ$ 面积的 $2$ 倍",
        "m": "把四边形面积和 $\\triangle CPQ$ 面积合起来正好是 $\\triangle ABC$ 的面积，所以 $S_{\\triangle CPQ}=\\dfrac{1}{3}S_{\\triangle ABC}$。"
      },
      {
        "goal": true,
        "q": "$\\triangle CPQ$ 中有一个内角与 $\\angle A$ 相等",
        "m": "$\\angle C=90^\\circ$ 不等于锐角 $\\angle A$，因此分 $\\angle CPQ=\\angle A$ 和 $\\angle CQP=\\angle A$ 两种情况讨论。"
      }
    ],
    "idea": "先用 $t$ 表示 $CP$、$CQ$ 并定出 $0<t\\le6$。第（1）问把“四边形面积是 $\\triangle CPQ$ 的 $2$ 倍”转化成 $S_{\\triangle CPQ}=\\dfrac{1}{3}S_{\\triangle ABC}$ 列方程；第（2）问按 $\\angle CPQ=\\angle A$ 和 $\\angle CQP=\\angle A$ 分两种情况证相似求 $t$。",
    "steps": [
      {
        "title": "（1）表示边长与时间范围，列面积方程求 $t$",
        "work": [
          "点 $P$ 走到点 $A$ 用时 $12\\div2=6$ 秒，点 $Q$ 走到点 $C$ 用时 $8\\div1=8$ 秒，先到即停，故运动时间 $t$ 满足 $0<t\\le6$",
          "运动 $t$ 秒时，$CP=2t$（$\\text{cm}$），$BQ=t$，$CQ=8-t$（$\\text{cm}$）",
          "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times12\\times8=48$（$\\text{cm}^2$）",
          "$\\because S_{\\text{四边形}APQB}+S_{\\triangle CPQ}=S_{\\triangle ABC}$，且 $S_{\\text{四边形}APQB}=2S_{\\triangle CPQ}$",
          "$\\therefore 2S_{\\triangle CPQ}+S_{\\triangle CPQ}=48$，$3S_{\\triangle CPQ}=48$，$S_{\\triangle CPQ}=16$（$\\text{cm}^2$）",
          "$\\because\\angle C=90^\\circ$，$\\therefore S_{\\triangle CPQ}=\\dfrac{1}{2}\\cdot CP\\cdot CQ=\\dfrac{1}{2}\\times2t(8-t)=t(8-t)$",
          "$\\therefore t(8-t)=16$",
          "$8t-t^2=16$（去括号）",
          "$t^2-8t+16=0$（移项）",
          "$(t-4)^2=0$（完全平方公式）",
          "$t_1=t_2=4$",
          "$\\because 0<4<6$，在运动时间范围内，$\\therefore$ 当 $t=4$ 时，四边形 $APQB$ 的面积是 $\\triangle CPQ$ 面积的 $2$ 倍"
        ],
        "why": "直接求不规则四边形 $APQB$ 的面积很麻烦，用“整体减去 $\\triangle CPQ$”把四边形 $APQB$ 的面积转化成 $\\triangle CPQ$ 的面积，算式最简洁。"
      },
      {
        "title": "（2）分类讨论求 $t$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A$ 是锐角，所以在 $\\mathrm{Rt}\\triangle CPQ$ 中与 $\\angle A$ 相等的角只能是 $\\angle CPQ$ 或 $\\angle CQP$（$CP=2t$，$CQ=8-t$）",
          "情况①（第一幅图）：当 $\\angle CPQ=\\angle A$（图中蓝色角弧）时",
          "$\\because\\angle C=\\angle C=90^\\circ$，$\\angle CPQ=\\angle A$，$\\therefore\\triangle CPQ\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CP}{CA}=\\dfrac{CQ}{CB}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{12}=\\dfrac{8-t}{8}$",
          "$16t=12(8-t)$（交叉相乘）",
          "$16t=96-12t$（去括号）",
          "$28t=96$（移项、合并同类项）",
          "$t=\\dfrac{96}{28}=\\dfrac{24}{7}$（约分；$0<\\dfrac{24}{7}\\le6$，保留）",
          "情况②（第二幅图）：当 $\\angle CQP=\\angle A$（图中红色角弧）时",
          "$\\because\\angle C=\\angle C=90^\\circ$，$\\angle CQP=\\angle A$，$\\therefore\\triangle CQP\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CQ}{CA}=\\dfrac{CP}{CB}$（相似三角形的对应边成比例）",
          "$\\dfrac{8-t}{12}=\\dfrac{2t}{8}$",
          "$8(8-t)=24t$（交叉相乘）",
          "$64-8t=24t$（去括号）",
          "$32t=64$（移项、合并同类项）",
          "$t=2$（$0<2\\le6$，保留）",
          "综上，当 $t=\\dfrac{24}{7}$ 或 $t=2$ 时，$\\triangle CPQ$ 中有一个内角与 $\\angle A$ 相等"
        ],
        "why": "两幅图清晰展示了两种不同对应顺序：第一种 $P$ 对 $A$、$Q$ 对 $B$（此时 $PQ\\parallel AB$）；第二种 $Q$ 对 $A$、$P$ 对 $B$（对应边互换）。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "综上，当 $t=\\dfrac{24}{7}$ 或 $t=2$ 时，$\\triangle CPQ$ 中有一个内角与 $\\angle A$ 相等"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 235.19\"><polygon points=\"261.19,44.93 135.81,128.52 316.92,128.52\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"41.78,191.21 358.71,191.21 261.19,44.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"135.81\" y1=\"128.52\" x2=\"316.92\" y2=\"128.52\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"252.87,50.48 258.42,58.8 266.74,53.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M60.08,179.01 A22,22 0 0,1 63.78,191.21\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M152.45,117.43 A20,20 0 0,1 155.81,128.52\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"41.78\" cy=\"191.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"26.78\" y=\"205.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"358.71\" cy=\"191.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"364.71\" y=\"205.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"261.19\" cy=\"44.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.19\" y=\"35.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"135.81\" cy=\"128.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"119.81\" y=\"123.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"316.92\" cy=\"128.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"324.92\" y=\"125.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
        "caption": "第（2）问情况①：$\\angle CPQ=\\angle A$（$t=\\dfrac{24}{7}$），此时 $\\triangle CPQ\\sim\\triangle CAB$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "动线段 $PQ$ 与红色填充的 $\\triangle CPQ$（$CP=\\dfrac{48}{7}$，$CQ=\\dfrac{32}{7}$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "相等的角：$\\angle CPQ=\\angle A$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 235.19\"><polygon points=\"261.19,44.93 188.05,93.69 334.33,154.64\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"41.78,191.21 358.71,191.21 261.19,44.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"188.05\" y1=\"93.69\" x2=\"334.33\" y2=\"154.64\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"252.87,50.48 258.42,58.8 266.74,53.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M60.08,179.01 A22,22 0 0,1 63.78,191.21\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M315.87,146.95 A20,20 0 0,1 323.24,138\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"41.78\" cy=\"191.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"26.78\" y=\"205.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"358.71\" cy=\"191.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"364.71\" y=\"205.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"261.19\" cy=\"44.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.19\" y=\"35.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"188.05\" cy=\"93.69\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"172.05\" y=\"88.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"334.33\" cy=\"154.64\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"342.33\" y=\"151.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text></svg>",
        "caption": "第（2）问情况②：$\\angle CQP=\\angle A$（$t=2$），此时 $\\triangle CQP\\sim\\triangle CAB$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "动线段 $PQ$ 与蓝色填充的 $\\triangle CPQ$（$CP=4$，$CQ=6$）"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "相等的角：$\\angle CQP=\\angle A$"
          }
        ]
      }
    ],
    "check": "第（1）问代回：$t=4$ 时 $CP=8$，$CQ=4$，$S_{\\triangle CPQ}=\\dfrac{1}{2}\\times8\\times4=16$，$S_{\\text{四边形}APQB}=48-16=32=2\\times16$，正确。第（2）问代回：$t=\\dfrac{24}{7}$ 时 $\\dfrac{CP}{CQ}=\\dfrac{48/7}{32/7}=\\dfrac{3}{2}=\\dfrac{CA}{CB}$；$t=2$ 时 $\\dfrac{CQ}{CP}=\\dfrac{6}{4}=\\dfrac{3}{2}=\\dfrac{CA}{CB}$，均正确。",
    "pitfalls": [
      "把点 $Q$ 走过的路程 $BQ=t$ 直接当成 $CQ$，会漏掉用 $8-t$ 表示 $CQ$。",
      "第（2）问只想到 $PQ\\parallel AB$ 的第一种情况，漏掉 $\\angle CQP=\\angle A$ 的第二种情况，少一个答案 $t=2$。"
    ],
    "summary": "直角三角形双动点题：先定 $t$ 的范围并用 $t$ 表示从直角顶点出发的两条边；要求“有一个内角相等”时，把两个锐角分别拿去配对，分类列比例式。"
  },
  "25": {
    "answer": "（1）① $\\sqrt{2}$；② 不变，$\\dfrac{BE}{AD}=\\sqrt{2}$；（2）$BE=2\\sqrt{2}-2$",
    "knowledge": [
      {
        "name": "等腰直角三角形手拉手相似模型",
        "content": "两个等腰直角三角形共用一个 $45^\\circ$ 顶点时，两个直角边与斜边的比都是 $1:\\sqrt{2}$，且夹角可以通过 $45^\\circ$ 加上或减去同一个角证出相等，由此得到一对相似比为 $\\sqrt{2}$ 的相似三角形（SAS）。"
      },
      {
        "name": "正方形的对称性与全等",
        "content": "正方形的对角线把正方形分成两个等腰直角三角形，对角线平分一组 $90^\\circ$ 内角（各为 $45^\\circ$），对角线上任意一点到相邻两个顶点的距离相等。"
      }
    ],
    "keys": [
      {
        "q": "$AB=AC$，$DE=DC$，$\\angle BAC=\\angle EDC=90^\\circ$",
        "m": "$\\triangle ABC$ 和 $\\triangle DEC$ 都是等腰直角三角形，有 $BC=\\sqrt{2}AC$，$EC=\\sqrt{2}DC$，$\\angle ACB=\\angle DCE=45^\\circ$。",
        "at": [
          [
            1,
            "$\\because AB=AC$，$\\angle BAC=90^\\circ$"
          ],
          [
            2,
            "$\\therefore\\dfrac{BC}{AC}=\\dfrac{EC}{DC}=\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "$CE$ 与 $AC$ 重合",
        "m": "结合题图 1，点 $E$ 与点 $A$ 重合，所以 $BE=AB=AC$，$AD=DE$。",
        "at": [
          [
            1,
            "$\\because CE$ 与 $AC$ 重合，点 $E$ 与点 $A$ 重合"
          ]
        ]
      },
      {
        "q": "$\\triangle DEC$ 绕点 $C$ 逆时针旋转一定角度",
        "m": "旋转不改变图形的边长与角度，边的比仍是 $\\sqrt{2}$，只需重新证夹角 $\\angle BCE=\\angle ACD$。",
        "at": [
          [
            2,
            "旋转后 $\\angle ACB=\\angle DCE=45^\\circ$ 不变"
          ]
        ]
      },
      {
        "q": "正方形 $ABCD$ 的边长为 $2$",
        "m": "连接 $AC$ 后 $\\triangle ADC$ 是等腰直角三角形，对角线 $BD=2\\sqrt{2}$，且 $AB=AD=CD=2$。",
        "at": [
          [
            3,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ],
          [
            5,
            "$BD=\\sqrt{2}AB=2\\sqrt{2}$"
          ]
        ]
      },
      {
        "q": "以 $CE$ 为斜边在正方形 $ABCD$ 内部作等腰直角 $\\triangle CFE$",
        "m": "与 $\\triangle ADC$ 共用 $45^\\circ$ 顶点 $C$，正好套用第（1）问的手拉手模型，且点 $F$ 在正方形内部保证了射线 $DF$ 与对角线 $DB$ 重合。",
        "at": [
          [
            3,
            "$\\because\\triangle CFE$ 是等腰直角三角形，$\\angle CFE=90^\\circ$"
          ],
          [
            4,
            "且点 $F$ 在正方形 $ABCD$ 内部"
          ]
        ]
      },
      {
        "q": "$\\angle AFE=\\angle ABF$",
        "m": "加上公共角 $\\angle EAF=\\angle FAB$，马上证出 $\\triangle AEF\\sim\\triangle AFB$，从而求出 $FB=AB=2$。",
        "at": [
          [
            4,
            "$\\angle AFE=\\angle ABF$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{BE}{AD}$ 的值是否改变",
        "m": "判断旋转后比值是否仍为 $\\sqrt{2}$，并用相似三角形证明。"
      },
      {
        "goal": true,
        "q": "求 $BE$ 的长",
        "m": "先求 $BF=2$，得出 $DF=BD-BF$，再用相似比 $AE=\\sqrt{2}DF$ 求出 $AE$，最后用 $AB-AE$ 得 $BE$。"
      }
    ],
    "idea": "第（1）问用两个等腰直角三角形共用顶点 $C$ 证出 $\\triangle BCE\\sim\\triangle ACD$，相似比恒为 $\\sqrt{2}$。第（2）问连接 $AC$ 和 $DF$，直接套用第（1）问模型证 $\\triangle ACE\\sim\\triangle DCF$，既得到点 $F$ 在对角线 $BD$ 上（从而 $AF=CF=EF$），又得到 $AE=\\sqrt{2}DF$；再证 $\\triangle AEF\\sim\\triangle AFB$ 算出 $BF=AB=2$，顺势求出 $DF$、$AE$ 和 $BE$。",
    "steps": [
      {
        "title": "（1）① 求重合时的 $\\dfrac{BE}{AD}$",
        "work": [
          "$\\because AB=AC$，$\\angle BAC=90^\\circ$，$DE=DC$，$\\angle EDC=90^\\circ$",
          "$\\therefore$ 在等腰直角 $\\triangle DEC$ 中，$CE=\\sqrt{DE^2+DC^2}=\\sqrt{2}DE$（勾股定理）",
          "$\\because CE$ 与 $AC$ 重合，点 $E$ 与点 $A$ 重合",
          "$\\therefore BE=AB=AC=CE$，$AD=DE$",
          "$\\therefore\\dfrac{BE}{AD}=\\dfrac{CE}{DE}=\\sqrt{2}$"
        ],
        "why": "重合时 $BE$ 就是 $AC$（也是 $CE$），$AD$ 就是等腰直角 $\\triangle DEC$ 的直角边 $DE$，斜边与直角边的比是 $\\sqrt{2}$。"
      },
      {
        "title": "（1）② 旋转后证 $\\triangle BCE\\sim\\triangle ACD$",
        "work": [
          "不变，比值仍为 $\\sqrt{2}$",
          "在等腰直角 $\\triangle ABC$ 中，$BC=\\sqrt{2}AC$，$\\angle ACB=45^\\circ$；在等腰直角 $\\triangle DEC$ 中，$EC=\\sqrt{2}DC$，$\\angle DCE=45^\\circ$",
          "$\\therefore\\dfrac{BC}{AC}=\\dfrac{EC}{DC}=\\sqrt{2}$",
          "旋转后 $\\angle ACB=\\angle DCE=45^\\circ$ 不变，结合第一幅图：$\\angle ACD=\\angle ACB-\\angle BCD=45^\\circ-\\angle BCD$，$\\angle BCE=\\angle DCE-\\angle BCD=45^\\circ-\\angle BCD$",
          "$\\therefore\\angle BCE=\\angle ACD$（图中绿色角弧）",
          "$\\therefore\\triangle BCE\\sim\\triangle ACD$（两边成比例且夹角相等的两个三角形相似，图中红色填充与蓝色填充）",
          "$\\therefore\\dfrac{BE}{AD}=\\dfrac{BC}{AC}=\\sqrt{2}$（相似三角形的对应边成比例）"
        ],
        "why": "只要找到分别含 $BE$ 和 $AD$、且共用旋转中心 $C$ 的两个三角形，就能套用“两边成比例且夹角相等”证相似。"
      },
      {
        "title": "（2）连 $AC$、$DF$，套用第（1）问模型证 $\\triangle ACE\\sim\\triangle DCF$",
        "work": [
          "连接 $AC$（第二幅图中红色虚线）和 $DF$（第二幅图中蓝色虚线）",
          "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore AD=CD=AB=2$，$\\angle ADC=90^\\circ$，$\\angle DCA=\\angle CAB=\\angle CDB=45^\\circ$，$CA=\\sqrt{2}CD$（正方形对角线平分内角且等于边长的 $\\sqrt{2}$ 倍）",
          "$\\because$ 点 $E$ 在边 $AB$ 上，$\\therefore\\angle CAE=\\angle CAB=45^\\circ$",
          "$\\because\\triangle CFE$ 是等腰直角三角形，$\\angle CFE=90^\\circ$，$\\therefore EF=CF$，$\\angle ECF=45^\\circ$，$CE=\\sqrt{2}CF$",
          "$\\therefore\\dfrac{CA}{CD}=\\dfrac{CE}{CF}=\\sqrt{2}$",
          "$\\because\\angle ACE=\\angle ECF-\\angle FCA=45^\\circ-\\angle FCA$，$\\angle DCF=\\angle DCA-\\angle FCA=45^\\circ-\\angle FCA$",
          "$\\therefore\\angle ACE=\\angle DCF$",
          "$\\therefore\\triangle ACE\\sim\\triangle DCF$（两边成比例且夹角相等的两个三角形相似，第二幅图中红色填充与蓝色填充）",
          "$\\therefore\\angle CDF=\\angle CAE=45^\\circ$，$\\dfrac{AE}{DF}=\\dfrac{CA}{CD}=\\sqrt{2}$（相似三角形的对应角相等，对应边成比例）",
          "$\\therefore AE=\\sqrt{2}DF$"
        ],
        "why": "第（1）问已经提示了“两个等腰直角三角形共用顶点 $C$”的思路，连接正方形的对角线 $AC$ 后，$\\triangle ADC$ 和 $\\triangle EFC$ 正好是第（1）问的模型。"
      },
      {
        "title": "（2）证点 $F$ 在对角线 $BD$ 上，并推得 $AF=EF$、$FB=2$",
        "work": [
          "$\\because\\angle CDF=45^\\circ=\\angle CDB$，且点 $F$ 在正方形 $ABCD$ 内部",
          "$\\therefore$ 射线 $DF$ 与对角线 $DB$ 重合，即点 $F$ 在对角线 $BD$ 上，$\\angle ADF=90^\\circ-45^\\circ=45^\\circ=\\angle CDF$",
          "在 $\\triangle ADF$ 和 $\\triangle CDF$ 中，$AD=CD$，$\\angle ADF=\\angle CDF$，$DF=DF$",
          "$\\therefore\\triangle ADF\\cong\\triangle CDF$（SAS）",
          "$\\therefore AF=CF$（全等三角形的对应边相等）",
          "$\\because CF=EF$，$\\therefore AF=EF$（等量代换）",
          "在 $\\triangle AEF$ 和 $\\triangle AFB$ 中，$\\angle AFE=\\angle ABF$（已知，图中绿色角弧），$\\angle EAF=\\angle FAB$（公共角）",
          "$\\therefore\\triangle AEF\\sim\\triangle AFB$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AF}{AB}=\\dfrac{EF}{FB}$（相似三角形的对应边成比例）",
          "$\\because AF=EF$，$\\therefore FB=AB=2$"
        ],
        "why": "先借 $\\angle CDF=45^\\circ$ 说明点 $F$ 就在正方形对角线 $BD$ 上，马上得到 $AF=CF=EF$；再把 $AF=EF$ 代入 $\\triangle AEF\\sim\\triangle AFB$ 的比例式，直接就得出 $FB=AB=2$，不用解一元二次方程。"
      },
      {
        "title": "（2）求 $DF$、$AE$ 和 $BE$",
        "work": [
          "在正方形 $ABCD$ 中，$BD=\\sqrt{2}AB=2\\sqrt{2}$（勾股定理）",
          "$\\because$ 点 $F$ 在线段 $BD$ 上，$FB=2$",
          "$\\therefore DF=BD-FB=2\\sqrt{2}-2$",
          "由第 3 步得 $AE=\\sqrt{2}DF=\\sqrt{2}(2\\sqrt{2}-2)=4-2\\sqrt{2}$",
          "$\\therefore BE=AB-AE=2-(4-2\\sqrt{2})=2-4+2\\sqrt{2}=2\\sqrt{2}-2$"
        ],
        "why": "有了 $FB=2$ 和对角线 $BD=2\\sqrt{2}$，减一下得 $DF$，乘 $\\sqrt{2}$ 得 $AE$，再用 $AB$ 减 $AE$ 就得到 $BE$。"
      }
    ],
    "crux": 3,
    "end": [
      5,
      "$\\therefore BE=AB-AE=2-(4-2\\sqrt{2})=2-4+2\\sqrt{2}=2\\sqrt{2}-2$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 301.11\"><polygon points=\"68.15,186.81 331.85,186.81 177.66,242.94\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"200,54.96 331.85,186.81 226.69,137.78\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"200\" y1=\"54.96\" x2=\"68.15\" y2=\"186.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"54.96\" x2=\"331.85\" y2=\"186.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.15\" y1=\"186.81\" x2=\"331.85\" y2=\"186.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.85\" y1=\"186.81\" x2=\"226.69\" y2=\"137.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"226.69\" y1=\"137.78\" x2=\"177.66\" y2=\"242.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.85\" y1=\"186.81\" x2=\"177.66\" y2=\"242.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"54.96\" x2=\"226.69\" y2=\"137.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"68.15\" y1=\"186.81\" x2=\"177.66\" y2=\"242.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"193.64,61.33 200,67.69 206.36,61.33\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"233.94,141.16 230.56,148.41 223.31,145.03\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M305.54,196.39 A28,28 0 0,1 303.85,186.81\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M304.66,174.14 A30,30 0 0,1 310.64,165.6\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"200\" cy=\"54.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"196\" y=\"45.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"68.15\" cy=\"186.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.15\" y=\"192.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"331.85\" cy=\"186.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.85\" y=\"192.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"226.69\" cy=\"137.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"207.69\" y=\"135.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"177.66\" cy=\"242.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"171.66\" y=\"260.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
        "caption": "第（1）问②：旋转后 $\\triangle BCE$ 与 $\\triangle ACD$ 仍相似，相似比为 $\\sqrt{2}$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle BCE$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ACD$，与 $\\triangle BCE$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的夹角：$\\angle BCE=\\angle ACD$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><polygon points=\"65.56,65.56 314.44,314.44 65.56,211.35\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"314.44,65.56 314.44,314.44 241.55,138.45\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"65.56,65.56 65.56,314.44 314.44,314.44 314.44,65.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.44\" y1=\"314.44\" x2=\"65.56\" y2=\"211.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.44\" y1=\"314.44\" x2=\"241.55\" y2=\"138.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.56\" y1=\"211.35\" x2=\"241.55\" y2=\"138.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.56\" y1=\"65.56\" x2=\"241.55\" y2=\"138.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.56\" y1=\"314.44\" x2=\"241.55\" y2=\"138.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.56\" y1=\"65.56\" x2=\"314.44\" y2=\"314.44\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.44\" y1=\"65.56\" x2=\"241.55\" y2=\"138.45\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"233.23,141.9 236.68,150.21 244.99,146.77\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M221.22,146.87 A22,22 0 0,1 221.22,130.03\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M65.56,292.44 A22,22 0 0,1 81.11,298.89\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"65.56\" cy=\"65.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.56\" y=\"61.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.56\" cy=\"314.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.56\" y=\"328.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"314.44\" cy=\"314.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.44\" y=\"328.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"314.44\" cy=\"65.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.44\" y=\"61.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"65.56\" cy=\"211.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.56\" y=\"216.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"241.55\" cy=\"138.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"253.5\" y=\"144.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "第（2）问：连接 $AC$ 和 $DF$，由 $\\triangle ACE\\sim\\triangle DCF$ 证得点 $F$ 在对角线 $BD$ 上",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "对角线 $AC$ 与红色填充的 $\\triangle ACE$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "辅助线 $DF$（与 $BF$ 共线构成对角线 $BD$）与蓝色填充的 $\\triangle DCF$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角：$\\angle AFE=\\angle ABF$"
          }
        ]
      }
    ],
    "check": "用勾股定理验一遍：当 $BE=2\\sqrt{2}-2$、$AE=4-2\\sqrt{2}$ 时，一方面 $CE^2=BE^2+BC^2=(2\\sqrt{2}-2)^2+2^2=(12-8\\sqrt{2})+4=16-8\\sqrt{2}$；另一方面由 $\\triangle AEF\\sim\\triangle AFB$ 得 $AF^2=AE\\cdot AB=2(4-2\\sqrt{2})=8-4\\sqrt{2}$，又 $CE^2=2EF^2=2AF^2=16-8\\sqrt{2}$，两边完全相等，正确。",
    "pitfalls": [
      "第（2）问不注意借用第（1）问的手拉手模型，去设未知数硬算角度，容易卡住。",
      "在 $\\triangle ACE\\sim\\triangle DCF$ 中写反比例，把 $AE=\\sqrt{2}DF$ 错写成 $DF=\\sqrt{2}AE$。"
    ],
    "summary": "压轴题前后两问往往用同一个几何模型：第（1）问建立“两个等腰直角三角形共用 $45^\\circ$ 顶点得相似比 $\\sqrt{2}$”后，第（2）问在正方形里连对角线就能直接套用。"
  }
} };
