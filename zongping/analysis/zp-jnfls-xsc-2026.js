/* 2026年7月济南外国语学校小升初真题（数学·物理常识·语文）· 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-jnfls-xsc-2026"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "商数列（逐项作比）找规律",
          "content": "当数列中同时出现整数与分数，且后一项除以相邻前一项的结果呈现简单规律（如等差数列 $\\dfrac{1}{2}, 1, \\dfrac{3}{2}, 2, \\dfrac{5}{2}, \\cdots$）时，优先计算相邻两项的商 $\\dfrac{a_{n+1}}{a_{n}}$，再按公差推出下一个比值。"
        }
      ],
      "keys": [
        {
          "q": "$2, 1, 1, \\dfrac{3}{2}, 3, \\dfrac{15}{2}, (\\quad)$",
          "m": "数列先降后升且含分母为 2 的分数，逐项相除可以快速显露出隐藏的乘法倍数。",
          "at": [
            [
              1,
              "$\\dfrac{1}{2}, 1, \\dfrac{3}{2}, 2, \\dfrac{5}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "选出括号内应填入的数",
          "m": "将第 6 项 $\\dfrac{15}{2}$ 乘以下一个递增比值即可得到答案。"
        }
      ],
      "idea": "把相邻两项逐一作商，观察商数列构成公差为 0.5 的等差数列，再把最后一项乘以下一个商值求出括号里的数。",
      "steps": [
        {
          "title": "计算相邻两项的商，寻找倍数规律",
          "work": [
            "依次用后一项除以前一项：$1 \\div 2 = \\dfrac{1}{2}$，$1 \\div 1 = 1$，$\\dfrac{3}{2} \\div 1 = \\dfrac{3}{2}$，$3 \\div \\dfrac{3}{2} = 2$，$\\dfrac{15}{2} \\div 3 = \\dfrac{5}{2}$",
            "得到的商依次为 $\\dfrac{1}{2}, 1, \\dfrac{3}{2}, 2, \\dfrac{5}{2}$，相邻两个商每次增加 $\\dfrac{1}{2}$"
          ],
          "why": "遇到整数与分数交替出现的数列，作差往往杂乱，作商能把乘除结构直接暴露出来。"
        },
        {
          "title": "推出下一个比值并求出第 7 项",
          "work": [
            "按照每次增加 $\\dfrac{1}{2}$ 的规律，下一个商为 $\\dfrac{5}{2} + \\dfrac{1}{2} = 3$",
            "因此括号内应填入 $\\dfrac{15}{2} \\times 3 = \\dfrac{45}{2}$，选 D"
          ],
          "why": "用第 6 项乘第 6 个比值即可唯一确定第 7 项。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\dfrac{15}{2} \\times 3 = \\dfrac{45}{2}$，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$9 = \\dfrac{18}{2}$，与 $\\dfrac{15}{2} \\times 3 = \\dfrac{45}{2}$ 不符。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$15 = \\dfrac{15}{2} \\times 2$，误把比值当成了 $2$ 而未递增至 $3$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\dfrac{35}{2}$ 既不符合作商等差规律，也不符合作差规律。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "商依次为 $\\dfrac{1}{2}, 1, \\dfrac{3}{2}, 2, \\dfrac{5}{2}, 3$，故第 7 项为 $\\dfrac{15}{2} \\times 3 = \\dfrac{45}{2}$。"
        }
      ],
      "pitfalls": [
        "看到前几项 $2, 1, 1$ 只尝试作差（$-1, 0, \\dfrac{1}{2}, \\dfrac{3}{2}, \\dfrac{9}{2}$），虽然也能看出后几项差成 3 倍，但前面 $-1, 0$ 不统一，不如作商简洁精确。"
      ],
      "summary": "整数与分数混排的数列找规律，第一步先试“后项除以前项”，若商成等差或等比数列即可直接推算。"
    },
    "2": {
      "answer": "1640",
      "knowledge": [
        {
          "name": "倍增微调递推与相邻项和规律",
          "content": "当数列增长很快、后项大约是前项的 $3$ 倍时，可检验 $a_{n+1} = 3a_{n} \\pm c$ 的微调形式，也可计算相邻两项之和 $a_{n} + a_{n+1}$，观察是否构成 $3^{n}$ 这类纯等比数列。"
        }
      ],
      "keys": [
        {
          "q": "$1, 2, 7, 20, 61, 182, 547,$",
          "m": "后项大致是前项的 3 倍，计算每一项与前项 3 倍的差，或计算相邻两项之和。",
          "at": [
            [
              1,
              "$3 \\times 1 - 1 = 2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "找规律填数",
          "m": "沿用交替减 1、加 1 的 3 倍递推关系求出第 8 项。"
        }
      ],
      "idea": "对比每项与前项的 3 倍，发现恰好遵循“乘 3 减 1”与“乘 3 加 1”交替进行的规律（也等价于相邻两项之和依次为 3 的幂次），直接推算第 8 项。",
      "steps": [
        {
          "title": "检验每项与前项 3 倍的关系",
          "work": [
            "逐项验证：$3 \\times 1 - 1 = 2$，$3 \\times 2 + 1 = 7$，$3 \\times 7 - 1 = 20$，$3 \\times 20 + 1 = 61$，$3 \\times 61 - 1 = 182$，$3 \\times 182 + 1 = 547$",
            "规律为“$\\times 3 - 1$”与“$\\times 3 + 1$”交替出现（奇偶步交替）"
          ],
          "why": "数字成约 3 倍迅速膨胀时，先拿前项乘 3 去逼近后项，残差会立刻呈现清晰模式。"
        },
        {
          "title": "代入第 7 项计算第 8 项并用另一规律复核",
          "work": [
            "第 6 步为 $3 \\times 182 + 1 = 547$（加 $1$），所以下一步轮到减 $1$：$3 \\times 547 - 1 = 1641 - 1 = 1640$",
            "复核（相邻项求和法）：$1+2=3^{1}$，$2+7=3^{2}$，$7+20=3^{3}$，$20+61=3^{4}$，$61+182=3^{5}$，$182+547=3^{6}=729$，下一组和应为 $3^{7}=2187$，故第 8 项为 $2187 - 547 = 1640$"
          ],
          "why": "两种独立规律均推出 1640，交叉验算确保零失误。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$2187 - 547 = 1640$"
      ],
      "pitfalls": [
        "容易记混最后一步轮到“减 1”还是“加 1”，把前一步 $182 \\to 547$ 的符号看清楚（$546 + 1$ 是加 1），下一步必为减 1。"
      ],
      "summary": "增长迅速的数列先看近似倍数再看余数；若正负余数交替出现，可用“相邻两项之和构成等比数列”交叉验证。"
    },
    "3": {
      "answer": "第 4 幅图涂黑位置（行，列）依次为：(1, 4)、(2, 1)、(3, 2)、(4, 3)。",
      "knowledge": [
        {
          "name": "方格图形的逐行循环平移",
          "content": "在 $4 \\times 4$ 网格中给每个黑格标出坐标（第几行、第几列），若每进入下一幅图，同一行的黑格列号都加 1（超过第 4 列时从第 1 列重新开始），这种变换称为向右循环平移 1 格。"
        }
      ],
      "keys": [
        {
          "q": "第四幅图怎么画？",
          "m": "先用（行，列）坐标记录前三幅图里 4 个黑格的位置，找出行列号的步进规律。",
          "at": [
            [
              1,
              "图 1：(1, 1)、(2, 2)、(3, 3)、(4, 4)"
            ]
          ]
        },
        {
          "src": "题图",
          "q": "前三幅 4×4 方格中的黑格分布",
          "m": "每幅图每行、每列恰好各有 1 个黑格，便于逐行追踪列号变化。"
        }
      ],
      "idea": "给 4×4 网格按从上到下为第 1～4 行、从左到右为第 1～4 列编号，写出前三幅图各行黑格所在列号，发现每行黑格每次都向右循环移动 1 格，据此直接确定第四幅图的 4 个黑格。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 558 166\" width=\"558\" height=\"166\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><defs><marker id=\"zpjn26_q3_arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto\"><path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"#e11d48\"/></marker></defs><rect x=\"20\" y=\"26\" width=\"104\" height=\"104\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><rect x=\"20\" y=\"26\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"33.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">1</text><rect x=\"46\" y=\"52\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"59.0\" y=\"69.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">2</text><rect x=\"72\" y=\"78\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"85.0\" y=\"95.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">3</text><rect x=\"98\" y=\"104\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"111.0\" y=\"121.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">4</text><line x1=\"46\" y1=\"26\" x2=\"46\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"20\" y1=\"52\" x2=\"124\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"72\" y1=\"26\" x2=\"72\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"20\" y1=\"78\" x2=\"124\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"98\" y1=\"26\" x2=\"98\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"20\" y1=\"104\" x2=\"124\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><text x=\"72.0\" y=\"152\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, SimSun, sans-serif\" font-size=\"13\" font-weight=\"normal\" fill=\"#1f2937\">图 1</text><line x1=\"129\" y1=\"78.0\" x2=\"152\" y2=\"78.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpjn26_q3_arr)\"/><text x=\"140.5\" y=\"71.0\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#e11d48\">右移1格</text><rect x=\"158\" y=\"26\" width=\"104\" height=\"104\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><rect x=\"184\" y=\"26\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"197.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">2</text><rect x=\"210\" y=\"52\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"223.0\" y=\"69.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">3</text><rect x=\"236\" y=\"78\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"249.0\" y=\"95.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">4</text><rect x=\"158\" y=\"104\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"171.0\" y=\"121.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">1</text><line x1=\"184\" y1=\"26\" x2=\"184\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"158\" y1=\"52\" x2=\"262\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"210\" y1=\"26\" x2=\"210\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"158\" y1=\"78\" x2=\"262\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"236\" y1=\"26\" x2=\"236\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"158\" y1=\"104\" x2=\"262\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><text x=\"210.0\" y=\"152\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, SimSun, sans-serif\" font-size=\"13\" font-weight=\"normal\" fill=\"#1f2937\">图 2</text><line x1=\"267\" y1=\"78.0\" x2=\"290\" y2=\"78.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpjn26_q3_arr)\"/><text x=\"278.5\" y=\"71.0\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#e11d48\">右移1格</text><rect x=\"296\" y=\"26\" width=\"104\" height=\"104\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><rect x=\"348\" y=\"26\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"361.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">3</text><rect x=\"374\" y=\"52\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"387.0\" y=\"69.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">4</text><rect x=\"296\" y=\"78\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"309.0\" y=\"95.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">1</text><rect x=\"322\" y=\"104\" width=\"26\" height=\"26\" fill=\"#1e293b\"/><text x=\"335.0\" y=\"121.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">2</text><line x1=\"322\" y1=\"26\" x2=\"322\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"296\" y1=\"52\" x2=\"400\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"348\" y1=\"26\" x2=\"348\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"296\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"374\" y1=\"26\" x2=\"374\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"296\" y1=\"104\" x2=\"400\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><text x=\"348.0\" y=\"152\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, SimSun, sans-serif\" font-size=\"13\" font-weight=\"normal\" fill=\"#1f2937\">图 3</text><line x1=\"405\" y1=\"78.0\" x2=\"428\" y2=\"78.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" marker-end=\"url(#zpjn26_q3_arr)\"/><text x=\"416.5\" y=\"71.0\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#e11d48\">右移1格</text><rect x=\"434\" y=\"26\" width=\"104\" height=\"104\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"2.2\"/><rect x=\"512\" y=\"26\" width=\"26\" height=\"26\" fill=\"#0f766e\"/><text x=\"525.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">4</text><rect x=\"434\" y=\"52\" width=\"26\" height=\"26\" fill=\"#0f766e\"/><text x=\"447.0\" y=\"69.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">1</text><rect x=\"460\" y=\"78\" width=\"26\" height=\"26\" fill=\"#0f766e\"/><text x=\"473.0\" y=\"95.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">2</text><rect x=\"486\" y=\"104\" width=\"26\" height=\"26\" fill=\"#0f766e\"/><text x=\"499.0\" y=\"121.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">3</text><line x1=\"460\" y1=\"26\" x2=\"460\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"434\" y1=\"52\" x2=\"538\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"486\" y1=\"26\" x2=\"486\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"434\" y1=\"78\" x2=\"538\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"512\" y1=\"26\" x2=\"512\" y2=\"130\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"434\" y1=\"104\" x2=\"538\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><text x=\"486.0\" y=\"152\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, SimSun, sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f766e\">图 4（答案）</text></svg>",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "每幅图整体向右循环平移 1 列"
            },
            {
              "color": "#0f766e",
              "style": "solid",
              "label": "图 4 最终涂黑的 4 个方格"
            }
          ],
          "caption": "黑格内数字表示所在列号：从左到右每步列号加 1（满 4 回到 1），得到图 4 的涂黑格。"
        }
      ],
      "steps": [
        {
          "title": "用（行，列）坐标记录前三幅图黑格位置",
          "work": [
            "图 1：(1, 1)、(2, 2)、(3, 3)、(4, 4)（每行黑格列号依次为 1, 2, 3, 4）",
            "图 2：(1, 2)、(2, 3)、(3, 4)、(4, 1)（每行黑格列号依次为 2, 3, 4, 1）",
            "图 3：(1, 3)、(2, 4)、(3, 1)、(4, 2)（每行黑格列号依次为 3, 4, 1, 2）"
          ],
          "why": "把抽象图案转成数字坐标后，平移方向与步长一目了然。"
        },
        {
          "title": "按循环右移 1 格规律画出第四幅图",
          "work": [
            "观察各行列号变化：第 1 行 $1 \\to 2 \\to 3 \\to 4$；第 2 行 $2 \\to 3 \\to 4 \\to 1$；第 3 行 $3 \\to 4 \\to 1 \\to 2$；第 4 行 $4 \\to 1 \\to 2 \\to 3$",
            "也可从列视角验证：每列黑格向上循环平移 1 格，结果完全一致",
            "因此第四幅图应涂黑的方格坐标为：(1, 4)、(2, 1)、(3, 2)、(4, 3)"
          ],
          "why": "行列双视角得出完全相同的 4 个位置，确保画图无误。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "(1, 4)、(2, 1)、(3, 2)、(4, 3)"
      ],
      "pitfalls": [
        "容易把“循环右移”误看成“旋转 90°”：如果旋转 90°，图 1 主对角线转一次会变成副对角线，与图 2 不符，因此只能是循环平移。"
      ],
      "summary": "方格涂色找规律题，先标坐标再比变化：常见规律包括整体循环平移、行列轮换与顺逆时针旋转，用坐标验证最稳妥。"
    },
    "4": {
      "answer": "24",
      "knowledge": [
        {
          "name": "二元一次不定方程与最值贪心思想",
          "content": "在总钱数固定为 $4x + 5y = 98$（$x, y$ 为非负整数）的前提下，要让购买总张数 $x + y$ 尽可能多，应当尽量多买单价更便宜的邮票（即尽量少买贵的 $5$ 元邮票，让 $y$ 取满足整除条件的最小非负整数）。"
        }
      ],
      "keys": [
        {
          "q": "A 邮票每张 $4$ 元，B 邮票每张 $5$ 元，一共花费了 $98$ 元",
          "m": "设 A 邮票买 $x$ 张、B 邮票买 $y$ 张，列不定方程 $4x + 5y = 98$。",
          "at": [
            [
              1,
              "$4x + 5y = 98$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "最多可以购买多少张邮票",
          "m": "总价一定时，单价越低买得越多，所以从 $y$ 最小开始试值即可快速锁定最大值。"
        }
      ],
      "idea": "总金额固定为 98 元，想买到最多张邮票就要尽量多买便宜的 4 元邮票、少买贵的 5 元邮票；从 B 邮票张数 0 开始递增试算，找到第一个使剩余金额能被 4 整除的解即可。",
      "steps": [
        {
          "title": "建立不定方程并确定贪心方向",
          "work": [
            "设购买 A 邮票 $x$ 张、B 邮票 $y$ 张（$x, y$ 为非负整数），则 $4x + 5y = 98$",
            "将总张数变形为 $x + y = \\dfrac{98 - y}{4}$：因为分子随 $y$ 增大而减小，所以 $y$ 越小，总张数 $x + y$ 越大"
          ],
          "why": "代数表达式把“尽量少买贵邮票”的直觉变成了严格的数学依据。"
        },
        {
          "title": "从小到大枚举 B 邮票张数 $y$ 求最大总张数",
          "work": [
            "当 $y = 0$ 时，$98 - 0 = 98$，不能被 $4$ 整除；当 $y = 1$ 时，$98 - 5 = 93$，不能被 $4$ 整除",
            "当 $y = 2$ 时，$98 - 10 = 88$，能被 $4$ 整除，得 $x = 88 \\div 4 = 22$",
            "此时总张数最多为 $x + y = 22 + 2 = 24$ 张（验证：$22 \\times 4 + 2 \\times 5 = 88 + 10 = 98$ 元）"
          ],
          "why": "按 $y = 0, 1, 2$ 顺序找到的第一个整数解必然对应最大的 $x + y$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x + y = 22 + 2 = 24$ 张"
      ],
      "pitfalls": [
        "误用 $98 \\div 4 = 24 \\cdots 2$ 直接答 24 张却没有验证剩余 2 元能否凑出 5 元邮票——本题恰好退掉 2 张 4 元变成 10 元可换 2 张 5 元（总张数 $24 - 2 + 2 = 24$ 张），但换个数如 99 元时直接取商就会出错，必须列方程验证。"
      ],
      "summary": "固定总价求最多件数：让较贵物品数量取满足整除条件的最小非负整数，最后一定代回总价验算。"
    },
    "5": {
      "answer": "C",
      "knowledge": [
        {
          "name": "骰子相对面规律与沿棱翻滚状态追踪",
          "content": "标准骰子相对两面点数之和为 7（1 对 6，2 对 5，3 对 4）。翻动骰子时，只要记牢当前的（顶面、前面、右面）三个相邻面，就能唯一确定全部六个面：向前翻时“后面变顶面、顶面变前面、右面不变”；向右翻时“左面变顶面、顶面变右面、前面不变”。"
        }
      ],
      "keys": [
        {
          "q": "相对面上分别标有 $1$ 点和 $6$ 点，$2$ 点和 $5$ 点，$3$ 点和 $4$ 点",
          "m": "结合题图读出初始六面：顶=2、底=5、前=3、后=4、右=1、左=6。",
          "at": [
            [
              1,
              "顶=2、底=5、前=3、后=4、右=1、左=6"
            ]
          ]
        },
        {
          "q": "翻动四次后回到初始位置",
          "m": "在 2×2 棋盘上，4 步回到左上起点只有两类路径：往返抵消（终态仍为顶 2），或沿 4 格绕行一圈（逆时针“前→右→后→左”或顺时针“右→前→左→后”）。",
          "at": [
            [
              2,
              "路线一（前→右→后→左）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "此时骰子朝上的点数可能是下列数中的",
          "m": "分别算出两条绕圈路径的最终顶面点数，与选项 A、B、C、D 对比。"
        }
      ],
      "idea": "先由题图确定骰子在 2×2 棋盘后左格的初始六面点数，再分情况模拟 4 步回到起点的两条绕圈路径（逆时针与顺时针）及往返路径，求出所有可能的终态顶面点数。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 442 214\" width=\"442\" height=\"214\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><defs><marker id=\"zpjn26_q5_g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto\"><path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"#0f766e\"/></marker><marker id=\"zpjn26_q5_b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto\"><path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"#2563eb\"/></marker></defs><text x=\"105\" y=\"22\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f766e\">路线一：前→右→后→左（终态顶=4 ✓）</text><rect x=\"23\" y=\"34\" width=\"82\" height=\"82\" fill=\"#ecfdf5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"105\" y=\"34\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"23\" y=\"116\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"105\" y=\"116\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"64.0\" y=\"56\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">起点：顶2</text><text x=\"64.0\" y=\"77\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">前3 右1</text><text x=\"64.0\" y=\"99\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f766e\">第4步回：顶4</text><text x=\"64.0\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第1步（前）</text><text x=\"64.0\" y=\"159\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">顶4 前2 右1</text><text x=\"146.0\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第2步（右）</text><text x=\"146.0\" y=\"159\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">顶6 前2 右4</text><text x=\"146.0\" y=\"56\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第3步（后）</text><text x=\"146.0\" y=\"77\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">顶2 前1 右4</text><line x1=\"41\" y1=\"106\" x2=\"41\" y2=\"128\" stroke=\"#0f766e\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_g)\"/><line x1=\"95\" y1=\"180\" x2=\"117\" y2=\"180\" stroke=\"#0f766e\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_g)\"/><line x1=\"169\" y1=\"128\" x2=\"169\" y2=\"106\" stroke=\"#0f766e\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_g)\"/><line x1=\"117\" y1=\"52\" x2=\"95\" y2=\"52\" stroke=\"#0f766e\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_g)\"/><text x=\"329\" y=\"22\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">路线二：右→前→左→后（终态顶=6）</text><rect x=\"247\" y=\"34\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"329\" y=\"34\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"247\" y=\"116\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"329\" y=\"116\" width=\"82\" height=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"288.0\" y=\"56\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">起点：顶2</text><text x=\"288.0\" y=\"77\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">前3 右1</text><text x=\"288.0\" y=\"99\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">第4步回：顶6</text><text x=\"370.0\" y=\"56\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第1步（右）</text><text x=\"370.0\" y=\"77\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">顶6 前3 右2</text><text x=\"370.0\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第2步（前）</text><text x=\"370.0\" y=\"159\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">顶4 前6 右2</text><text x=\"288.0\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">第3步（左）</text><text x=\"288.0\" y=\"159\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">顶2 前6 右3</text><line x1=\"319\" y1=\"52\" x2=\"341\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_b)\"/><line x1=\"393\" y1=\"106\" x2=\"393\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_b)\"/><line x1=\"341\" y1=\"180\" x2=\"319\" y2=\"180\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_b)\"/><line x1=\"265\" y1=\"128\" x2=\"265\" y2=\"106\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#zpjn26_q5_b)\"/></svg>",
          "legend": [
            {
              "color": "#0f766e",
              "style": "solid",
              "label": "路线一（前→右→后→左）：4 步后顶面为 4"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "路线二（右→前→左→后）：4 步后顶面为 6"
            }
          ],
          "caption": "2×2 棋盘俯视翻滚追踪图：每格标出当前（顶、前、右）三面点数。"
        }
      ],
      "steps": [
        {
          "title": "读图确定初始位置与六个面的点数",
          "work": [
            "观察题图，骰子位于 2×2 棋盘的后左格（前方和右方各有空方格），可见三面为顶=2、前=3、右=1",
            "由相对面和为 7，得到完整初始状态：顶=2、底=5、前=3、后=4、右=1、左=6"
          ],
          "why": "翻滚过程中只需要盯紧（顶、前、右），其余三面随时用 7 减对应面即可得到。"
        },
        {
          "title": "分类模拟 4 次翻滚回到起点的所有路径",
          "work": [
            "往返抵消类（如右→左→右→左、前→后→右→左等）：每次翻出后立刻原路翻回，终态保持不变，顶面仍为 2",
            "路线一（前→右→后→左）：①向前翻，后(4)变顶，得（顶4、前2、右1）；②向右翻，左(6)变顶，得（顶6、前2、右4）；③向后翻，前(2)变顶，得（顶2、前1、右4）；④向左翻，右(4)变顶，得（顶4、前1、右5），最终朝上点数为 4",
            "路线二（右→前→左→后）：①向右翻，左(6)变顶，得（顶6、前3、右2）；②向前翻，后(4)变顶，得（顶4、前6、右2）；③向左翻，右(2)变顶，得（顶2、前6、右3）；④向后翻，前(6)变顶，得（顶6、前5、右3），最终朝上点数为 6"
          ],
          "why": "在 2×2 棋盘上从角落出发走 4 步回原点，全部合法走法只能归入往返抵消、顺时针绕圈、逆时针绕圈三类。"
        },
        {
          "title": "对照选项得出唯一匹配答案",
          "work": [
            "综上，翻动四次回到起点时，朝上的点数只能是 2、4 或 6",
            "对照四个选项（1、3、4、5），只有 4 符合条件，选 C"
          ],
          "why": "逐一排除 1、3、5，唯一可行解为 C。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "只有 4 符合条件，选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "1 点不在可能结果 {2, 4, 6} 中，无法在 4 步内回到起点时朝上。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "3 点不在可能结果 {2, 4, 6} 中（若误把骰子放在前左格才会误得 3）。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "沿“前→右→后→左”翻滚 4 次回到起点时，朝上的点数恰好为 4。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "5 点是初始顶面 2 的对面，沿 2×2 棋盘绕行 4 步无法让底面 5 翻到顶面。"
        }
      ],
      "pitfalls": [
        "没有先看清骰子站在后左格（前方和右方有格子），误以为能向后或向左翻出棋盘。",
        "只算了“右→前→左→后”得到 6 发现选项里没有，却忘了还有反方向绕圈“前→右→后→左”会得到 4。"
      ],
      "summary": "立体骰子翻滚题用三元组（顶、前、右）记录状态，每翻一步只交换其中两对相对面，另一对保持不变，条理最清晰。"
    },
    "6": {
      "answer": "D",
      "knowledge": [
        {
          "name": "正方形与圆（扇形）的等积转化",
          "content": "设正方形边长为 $a$，则正方形面积为 $a^{2}$。判断阴影部分面积是否相等，只需比较空白部分面积是否相等：半径为 $\\dfrac{a}{2}$ 的 1 个整圆面积为 $\\pi\\left(\\dfrac{a}{2}\\right)^{2} = \\dfrac{1}{4}\\pi a^{2}$，恰好等于半径为 $a$ 的 $\\dfrac{1}{4}$ 个大圆面积 $\\dfrac{1}{4}\\pi a^{2}$！"
        }
      ],
      "keys": [
        {
          "q": "各正方形边长相等",
          "m": "设公共边长为 $a$，阴影面积 $= a^{2} - S_{\\text{白}}$，只需统一比较每个图的空白面积。",
          "at": [
            [
              1,
              "设每个正方形的边长均为 $a$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "哪一个与图一阴影部分面积不相等",
          "m": "逐一算出图一及 A、B、C 的空白面积，注意不要被选项 C 看似不同的大弧线迷惑。"
        }
      ],
      "idea": "设各正方形边长为 a，用“阴影面积 = 正方形面积 − 空白面积”分别计算图一以及 A、B、C 的空白面积，发现四幅图的空白面积竟然完全相同，从而识破选项 C 的视觉陷阱，选 D。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 444 158\" width=\"444\" height=\"158\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"22\" y=\"18\" width=\"76\" height=\"76\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><circle cx=\"60.0\" cy=\"56.0\" r=\"38.0\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.4\"/><line x1=\"60.0\" y1=\"56.0\" x2=\"98\" y2=\"56.0\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><text x=\"78.0\" y=\"52.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#dc2626\">a/2</text><rect x=\"22\" y=\"18\" width=\"76\" height=\"76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><text x=\"60.0\" y=\"113\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#1f2937\">图一</text><text x=\"60.0\" y=\"130\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#b45309\">白 = π(a/2)²</text><text x=\"60.0\" y=\"146\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f766e\">= ¼πa²</text><rect x=\"130\" y=\"18\" width=\"76\" height=\"76\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><path d=\"M 130,18 L 168.0,18 A 38.0,38.0 0 0 1 130,56.0 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.3\"/><path d=\"M 206,18 L 206,56.0 A 38.0,38.0 0 0 1 168.0,18 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.3\"/><path d=\"M 206,94 L 168.0,94 A 38.0,38.0 0 0 1 206,56.0 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.3\"/><path d=\"M 130,94 L 130,56.0 A 38.0,38.0 0 0 1 168.0,94 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.3\"/><rect x=\"130\" y=\"18\" width=\"76\" height=\"76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><text x=\"168.0\" y=\"113\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#1f2937\">A</text><text x=\"168.0\" y=\"130\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#b45309\">4个小¼圆</text><text x=\"168.0\" y=\"146\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f766e\">= ¼πa²</text><rect x=\"238\" y=\"18\" width=\"76\" height=\"76\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><path d=\"M 238,18 L 314,18 A 38.0,38.0 0 0 1 238,18 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.3\"/><path d=\"M 238,94 A 38.0,38.0 0 0 1 314,94 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.3\"/><rect x=\"238\" y=\"18\" width=\"76\" height=\"76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><text x=\"276.0\" y=\"113\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#1f2937\">B</text><text x=\"276.0\" y=\"130\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#b45309\">2个小半圆</text><text x=\"276.0\" y=\"146\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f766e\">= ¼πa²</text><rect x=\"346\" y=\"18\" width=\"76\" height=\"76\" fill=\"#bfdbfe\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><path d=\"M 422,18 L 422,94 A 76,76 0 0 1 346,18 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.4\"/><line x1=\"422\" y1=\"18\" x2=\"368.3\" y2=\"71.7\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><text x=\"400\" y=\"44\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#dc2626\">a</text><rect x=\"346\" y=\"18\" width=\"76\" height=\"76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><text x=\"384.0\" y=\"113\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#1f2937\">C</text><text x=\"384.0\" y=\"130\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#b45309\">1个大¼圆(R=a)</text><text x=\"384.0\" y=\"146\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f766e\">= ¼πa²</text></svg>",
          "legend": [
            {
              "color": "#b45309",
              "style": "solid",
              "label": "黄色区域：各图空白圆/扇形，面积全为 ¼πa²"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "蓝色区域：阴影部分，面积全为 a² − ¼πa²"
            }
          ],
          "caption": "四幅图的空白部分分别拼合或直接套公式，面积全部等于 ¼πa²，因此阴影面积全都相等。"
        }
      ],
      "steps": [
        {
          "title": "求图一及 A、B 的阴影面积",
          "work": [
            "设每个正方形的边长均为 $a$，正方形面积为 $a^{2}$",
            "图一：空白为直径 $a$（半径 $\\dfrac{a}{2}$）的整圆，$S_{\\text{白}} = \\pi\\left(\\dfrac{a}{2}\\right)^{2} = \\dfrac{1}{4}\\pi a^{2}$，故 $S_{\\text{阴}} = a^{2} - \\dfrac{1}{4}\\pi a^{2}$",
            "图 A：空白为四个半径为 $\\dfrac{a}{2}$ 的 $\\dfrac{1}{4}$ 圆，合起来恰好是 1 个半径 $\\dfrac{a}{2}$ 的整圆，$S_{\\text{白}} = 4 \\times \\dfrac{1}{4}\\pi\\left(\\dfrac{a}{2}\\right)^{2} = \\dfrac{1}{4}\\pi a^{2}$，与图一相等",
            "图 B：空白为上下两个半径为 $\\dfrac{a}{2}$ 的半圆，合起来恰好是 1 个半径 $\\dfrac{a}{2}$ 的整圆，$S_{\\text{白}} = 2 \\times \\dfrac{1}{2}\\pi\\left(\\dfrac{a}{2}\\right)^{2} = \\dfrac{1}{4}\\pi a^{2}$，与图一相等"
          ],
          "why": "A 和 B 通过图形平移拼接就能直接拼出与图一完全一样的空白圆。"
        },
        {
          "title": "严格计算图 C 的阴影面积并判断选项",
          "work": [
            "图 C：空白是以右上角顶点为圆心、以正方形边长 $a$ 为半径的 $\\dfrac{1}{4}$ 圆",
            "其空白面积为 $S_{\\text{白}} = \\dfrac{1}{4}\\pi a^{2}$，因此阴影面积为 $S_{\\text{阴}} = a^{2} - \\dfrac{1}{4}\\pi a^{2}$，同样与图一完全相等！",
            "可见图 A、图 B、图 C 的阴影面积都与图一相等，没有不相等的图形，故本题选 D（以上都不对）"
          ],
          "why": "半径扩大为原来的 2 倍，整圆面积扩大为原来的 4 倍，取它的四分之一面积恰好还原，这是本题最隐蔽的思维陷阱。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "故本题选 D（以上都不对）"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "4 个半径 $\\dfrac{a}{2}$ 的 $\\dfrac{1}{4}$ 圆拼成一个整圆，阴影面积与图一相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "2 个半径 $\\dfrac{a}{2}$ 的半圆拼成一个整圆，阴影面积与图一相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "1 个半径 $a$ 的 $\\dfrac{1}{4}$ 圆面积为 $\\dfrac{1}{4}\\pi a^{2} = \\pi\\left(\\dfrac{a}{2}\\right)^{2}$，阴影面积也与图一相等！"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "图 A、B、C 的阴影面积全部等于图一，因此“以上都不对”正确。"
        }
      ],
      "pitfalls": [
        "最常见错误是单凭直觉觉得 A、B 都能拼成小整圆，而 C 是单条大弧线“看着不一样”就直接误选 C！务必动笔写出公式 $\\dfrac{1}{4}\\pi a^{2}$ 与 $\\pi(\\dfrac{a}{2})^{2}$ 对比。"
      ],
      "summary": "涉及圆与扇形面积比较时，牢记“半径翻倍、面积翻四倍”，遇到“以上都不对”选项更要逐项写公式核实，切忌凭眼感猜测。"
    },
    "7": {
      "answer": "$\\dfrac{1}{9}$",
      "knowledge": [
        {
          "name": "分步乘法计数与古典概型",
          "content": "完成一件事情需要两个独立步骤，第一步有 $m$ 种等可能选法，第二步有 $n$ 种等可能选法，则总共有 $m \\times n$ 种等可能结果。某一种特定搭配出现的概率为 $\\dfrac{1}{m \\times n}$。"
        }
      ],
      "keys": [
        {
          "q": "三件上衣：蓝色短袖、白色 T 恤、红色长袖；另有三件下装：蓝色短裤、绿色长裤、灰色裙子",
          "m": "上衣 3 种、下装 3 种，按乘法原理共有 $3 \\times 3 = 9$ 种等可能搭配。",
          "at": [
            [
              1,
              "$3 \\times 3 = 9$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正好穿白色 T 恤和蓝色短裤的概率是多少",
          "m": "目标搭配只是全部 9 种等可能结果中的唯一 1 种。"
        }
      ],
      "idea": "用分步乘法算出上衣与下装的全部等可能搭配总数，再用符合要求的搭配数 1 除以总数即可。",
      "steps": [
        {
          "title": "计算全部等可能穿搭种数",
          "work": [
            "从 $3$ 件上衣中选 $1$ 件有 $3$ 种选法，从 $3$ 件下装中选 $1$ 件有 $3$ 种选法",
            "根据分步乘法计数原理，共有 $3 \\times 3 = 9$ 种等可能的穿搭组合"
          ],
          "why": "上衣与下装的选取相互独立，每件上衣都可以搭配 3 件下装。"
        },
        {
          "title": "求目标搭配的概率",
          "work": [
            "“白色 T 恤 + 蓝色短裤”是这 9 种等可能组合中的 1 种",
            "因此所求概率为 $P = \\dfrac{1}{9}$（也可用独立事件相乘：$\\dfrac{1}{3} \\times \\dfrac{1}{3} = \\dfrac{1}{9}$）"
          ],
          "why": "古典概率公式为“满足条件的结果数 ÷ 总的等可能结果数”。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$P = \\dfrac{1}{9}$"
      ],
      "pitfalls": [
        "误把“上衣 3 件 + 下装 3 件”算成加法 $3 + 3 = 6$ 种组合，从而错得 $\\dfrac{1}{6}$。"
      ],
      "summary": "搭配类概率题牢记“分步相乘算总数”：件数相乘得总方案数，再取对应比值。"
    },
    "8": {
      "answer": "A",
      "knowledge": [
        {
          "name": "基准量（单位“1”）变化的百分数计算",
          "content": "商品先涨价 $p$ 再降价 $p$，两次变化的基数不同：降价是在涨价后更高的价格基础上扣除 $p$，所以降下去的绝对金额一定大于涨上去的金额，最终价格为原价的 $(1 + p)(1 - p) = 1 - p^{2} < 1$。"
        }
      ],
      "keys": [
        {
          "q": "先涨价 $15\\%$，再降价 $15\\%$",
          "m": "设原价为 $1$（或 $100$ 元），连乘 $(1 + 15\\%)(1 - 15\\%)$ 得到最终售价。",
          "at": [
            [
              1,
              "$1 \\times (1 + 15\\%) \\times (1 - 15\\%) = 1.15 \\times 0.85 = 0.9775$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "此时的售价与原价相比",
          "m": "将最终售价与原价 1 比较大小即可。"
        }
      ],
      "idea": "把原价设为单位“1”，连续乘以涨价和降价后的倍率，算出最终售价并与原价对比。",
      "steps": [
        {
          "title": "设原价为 1，计算最终售价",
          "work": [
            "设原价为单位“1”，先涨价 $15\\%$ 后价格为 $1 \\times (1 + 15\\%) = 1.15$",
            "再降价 $15\\%$ 后售价为 $1 \\times (1 + 15\\%) \\times (1 - 15\\%) = 1.15 \\times 0.85 = 0.9775$"
          ],
          "why": "第二次降价 $15\\%$ 的对象是涨价后的 $1.15$，而非原来的 $1$。"
        },
        {
          "title": "与原价比较得出结论",
          "work": [
            "因为 $0.9775 < 1$（比原价低了 $2.25\\%$），所以此时的售价比原价低，选 A"
          ],
          "why": "无论具体百分数是多少（只要大于 0），先涨后降相同幅度结果恒低于原价。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "比原价低，选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$1.15 \\times 0.85 = 0.9775 < 1$，比原价低 $2.25\\%$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "涨价基数小、降价基数大，结果不可能比原价高。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "忽略了两次百分比对应的基准价不同，误把 $+15\\%$ 与 $-15\\%$ 直接抵消。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "A 项准确描述了售价与原价的大小关系。"
        }
      ],
      "pitfalls": [
        "受日常直觉误导，认为“涨 15% 再降 15% 正好抵消”，忽略了第二次降价的基数变大了。"
      ],
      "summary": "同一商品先涨后降（或先降后涨）相同百分比 $p$，最终价格恒为原价的 $1 - p^{2}$，一定比原价低。"
    },
    "9": {
      "answer": "A",
      "knowledge": [
        {
          "name": "单场淘汰赛场次原理",
          "content": "单场淘汰赛中，每进行 1 场比赛就恰好淘汰 1 名选手。要从 $n$ 名选手中决出唯一的 1 名冠军，必须淘汰 $n - 1$ 名选手，因此全程一共需要进行 $n - 1$ 场比赛。"
        }
      ],
      "keys": [
        {
          "q": "$8$ 个人进行单场淘汰赛",
          "m": "每打 1 场淘汰 1 人，要剩 1 名冠军就必须淘汰 7 人。",
          "at": [
            [
              1,
              "淘汰 $8 - 1 = 7$ 人"
            ]
          ]
        },
        {
          "goal": true,
          "q": "全程一共需要进行（　　）场比赛",
          "m": "可用逐轮累加法与淘汰人数法双法验证。"
        }
      ],
      "idea": "用“逐轮相加”与“每场淘汰 1 人”两种思路分别统计总场次，迅速锁定答案。",
      "steps": [
        {
          "title": "用淘汰人数思想直接求解",
          "work": [
            "单场淘汰赛每赛 1 场恰淘汰 1 名选手，从 8 人中决出 1 名第一名需要淘汰 $8 - 1 = 7$ 人",
            "因此全程一共需要 $7$ 场比赛"
          ],
          "why": "抓住“1 场比赛 = 淘汰 1 人”的一一对应关系，推广到任意人数 $n$ 都是 $n - 1$ 场。"
        },
        {
          "title": "按轮次累加复核",
          "work": [
            "第 1 轮（8 进 4）：$8 \\div 2 = 4$ 场；第 2 轮（4 进 2）：$4 \\div 2 = 2$ 场；第 3 轮（决赛）：$2 \\div 2 = 1$ 场",
            "总场次为 $4 + 2 + 1 = 7$ 场，选 A"
          ],
          "why": "两种方法都得到 7 场，验证无误。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$4 + 2 + 1 = 7$ 场，选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$4 + 2 + 1 = 7$ 场，且恰淘汰 $8 - 1 = 7$ 人。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把参赛总人数 $8$ 直接当成了比赛场数；单淘汰赛每打 $1$ 场只淘汰 $1$ 人，留 $1$ 位冠军仅需淘汰 $7$ 人，只需 $7$ 场而非 $8$ 场。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "多算了不存在的加赛或季军赛场次；题干明确指出每轮由胜者继续两两对决直至决出第一名，共 $4+2+1=7$ 场，不到 $9$ 场。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "混淆了单场淘汰赛与循环赛的计数方法。"
        }
      ],
      "pitfalls": [
        "若题目人数不是 2 的幂（如 11 人有轮空），逐轮算容易漏算轮空，直接用“淘汰人数 = $n - 1$”永远不会错。"
      ],
      "summary": "单场淘汰赛（无三四名附加赛）求总场次，直接用“总人数 − 1”秒出结果。"
    },
    "10": {
      "answer": "2",
      "knowledge": [
        {
          "name": "正方体切割与截面面积增量",
          "content": "把棱长为 $2a$ 的大正方体按长、宽、高各切 1 刀，可切成 $2 \\times 2 \\times 2 = 8$ 个棱长为 $a$ 的小正方体。每切 1 刀会新增 2 个与大正方体底面完全相同的正方形截面，共切 3 刀即新增 6 个大面，恰好等于原大正方体的表面积。"
        }
      ],
      "keys": [
        {
          "q": "把一个大正方体切成 $8$ 个完全相同的小正方体",
          "m": "8 个相同小正方体排成 $2 \\times 2 \\times 2$，小正方体棱长是大正方体的一半。",
          "at": [
            [
              1,
              "小正方体的棱长为 $1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "所有小正方体的表面积总和是原来大正方体表面积的几倍",
          "m": "设值算出切割前后的表面积直接作比，也可用切 3 刀增 6 面验证。"
        }
      ],
      "idea": "用设数法：设每个小正方体棱长为 1、大正方体棱长为 2，分别算出总表面积作商；再用“切 3 刀增加 6 个大正方形面”做几何直观验证。",
      "steps": [
        {
          "title": "设数计算切割前后的表面积",
          "work": [
            "因为 $8 = 2 \\times 2 \\times 2$，设每个小正方体的棱长为 $1$，则原大正方体的棱长为 $2$",
            "原来大正方体的表面积为 $S_{\\text{大}} = 6 \\times 2^{2} = 24$",
            "$8$ 个小正方体的表面积总和为 $S_{\\text{总}} = 8 \\times (6 \\times 1^{2}) = 48$"
          ],
          "why": "表面积倍数与棱长具体数值无关，设小棱长为 1 计算最省力。"
        },
        {
          "title": "求倍数并从切面角度验证",
          "work": [
            "表面积倍数为 $\\dfrac{S_{\\text{总}}}{S_{\\text{大}}} = \\dfrac{48}{24} = 2$ 倍",
            "几何验证：横、纵、竖各切 1 刀共切 3 刀，每切 1 刀多出 2 个大正方形面，共增加 6 个大面，正好等于原大正方体原有的 6 个面，因此总表面积变为原来的 2 倍"
          ],
          "why": "截面法在推广到切成 $n^{3}$ 个小正方体时可直接看出总表面积变为原来的 $n$ 倍。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "2 倍"
      ],
      "pitfalls": [
        "容易把“体积切成 8 份”错当成“表面积也是 8 倍”，或只算单个小正方体与大正方体的面积比（$\\dfrac{1}{4}$）而忘记乘以 8。"
      ],
      "summary": "大正方体均匀切成 $n^{3}$ 个小正方体，小正方体总表面积恰好是原来的 $n$ 倍（本题 $n = 2$，故为 2 倍）。"
    },
    "11": {
      "answer": "$5$ 秒/米",
      "knowledge": [
        {
          "name": "新定义平均快慢量（慢度）与单位统一",
          "content": "题目定义的新“速度”（物理学中也称慢度、配速）为 $\\dfrac{\\text{总时间}}{\\text{总路程}}$，单位为秒/米（$\\text{s/m}$）。求全程平均值时，绝对不能把两段的“秒/米”直接取算术平均，而必须先分别求出两段的时间（统一换算为秒），再用总时间除以总路程。"
        }
      ],
      "keys": [
        {
          "q": "用时间除以路程，表示走 $1$ 米路程需要的时间，单位为秒/米",
          "m": "明确公式为 $\\text{平均慢度} = \\dfrac{t_{\\text{总}}}{s_{\\text{总}}}$，且时间单位必须统一换算成秒。",
          "at": [
            [
              3,
              "全程平均速度（秒/米）"
            ]
          ]
        },
        {
          "q": "攀登一座 $300$ 米高的山，前 $\\dfrac{2}{3}$ 的路程用时 $15$ 分钟，剩余 $\\dfrac{1}{3}$ 的路程行进速度为 $6$ 秒/米",
          "m": "前段用时 $15 \\times 60 = 900$ 秒；后段路程 $100$ 米，用时 $100 \\times 6 = 600$ 秒。",
          "at": [
            [
              1,
              "$t_{1} = 15\\text{ 分钟} = 15 \\times 60 = 900$ 秒"
            ],
            [
              2,
              "$t_{2} = 100 \\times 6 = 600$ 秒"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求全程平均速度（秒/米）",
          "m": "用总时间（秒）除以总路程 300 米即可。"
        }
      ],
      "idea": "紧扣题目新定义“总时间 ÷ 总路程”，先将前段 15 分钟换算为秒，再由后段路程和 6 秒/米算出后段耗时，最后将两段耗时相加后除以总路程 300 米。",
      "steps": [
        {
          "title": "求前 $\\dfrac{2}{3}$ 路程所用的时间（换算为秒）",
          "work": [
            "前 $\\dfrac{2}{3}$ 路程长度为 $300 \\times \\dfrac{2}{3} = 200$ 米",
            "所用时间为 $t_{1} = 15\\text{ 分钟} = 15 \\times 60 = 900$ 秒"
          ],
          "why": "目标单位是秒/米，必须先将分钟统一换算成秒。"
        },
        {
          "title": "求剩余 $\\dfrac{1}{3}$ 路程所用的时间",
          "work": [
            "剩余 $\\dfrac{1}{3}$ 路程长度为 $300 \\times \\dfrac{1}{3} = 100$ 米",
            "每走 $1$ 米需要 $6$ 秒，故后段用时 $t_{2} = 100 \\times 6 = 600$ 秒"
          ],
          "why": "“6 秒/米”表示每米耗时 6 秒，总耗时等于路程乘以每米耗时。"
        },
        {
          "title": "套用新定义求全程平均速度（秒/米）",
          "work": [
            "全程总时间 $t_{\\text{总}} = t_{1} + t_{2} = 900 + 600 = 1500$ 秒",
            "全程平均速度（秒/米）为 $\\dfrac{t_{\\text{总}}}{s_{\\text{总}}} = \\dfrac{1500}{300} = 5$ 秒/米"
          ],
          "why": "严格按照定义“总时间 ÷ 总路程”计算全程平均值。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\dfrac{t_{\\text{总}}}{s_{\\text{总}}} = \\dfrac{1500}{300} = 5$ 秒/米"
      ],
      "pitfalls": [
        "忘记把 15 分钟换算成 900 秒，直接用 $15 + 600$ 计算。",
        "先算出前段为 $900 \\div 200 = 4.5$ 秒/米，再误把两段简单平均 $(4.5 + 6) \\div 2 = 5.25$ 秒/米——因为两段路程长度不相等（200 米与 100 米），必须按路程加权（即总时间除以总路程）。"
      ],
      "summary": "遇到新定义物理量，第一步先看单位与定义式（秒/米 = 总秒数 ÷ 总米数），再统一单位分步求总量。"
    },
    "12": {
      "answer": "4042",
      "knowledge": [
        {
          "name": "质数的奇偶性（唯一偶质数 2）",
          "content": "除 2 以外，所有质数都是奇数。三个正整数相加之和为偶数（92），则这三个数中要么全是偶数，要么“一偶两奇”。在质数范围内不可能全是偶数（若三个都是 2，和为 6 ≠ 92），因此其中必有一个质数是 2。"
        },
        {
          "name": "和定差小积大",
          "content": "当两个正数的和 $B + C$ 固定时，两数越接近（$|B - C|$ 越小），它们的乘积 $B \\times C$ 越大。利用平方差公式 $BC = \\left(\\dfrac{B+C}{2}\\right)^{2} - \\left(\\dfrac{B-C}{2}\\right)^{2}$ 可以直接验证这一点。"
        }
      ],
      "keys": [
        {
          "q": "$A$、$B$、$C$ 均为质数，且 $A + B + C = 92$",
          "m": "三个质数之和为偶数 92，说明其中必有 1 个偶质数，即必有 1 个数等于 2。",
          "at": [
            [
              1,
              "必有一个质数是偶数，即等于 2"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $A \\times B \\times C$ 的最大值",
          "m": "确定一个数为 2 后，其余两个质数之和为 90，寻找最接近 45 的一对质数。"
        }
      ],
      "idea": "先用奇偶分析锁定三个质数中必含唯一偶质数 2，转化为“两个质数之和为 90 求乘积最大”，再按“和定差小积大”从中间数 45 向两侧寻找最近的一对质数。",
      "steps": [
        {
          "title": "利用奇偶性锁定一个质数为 2",
          "work": [
            "若 $A$、$B$、$C$ 全为奇数，则三个奇数之和必为奇数，不可能等于偶数 $92$",
            "因此三个质数中必有一个质数是偶数，即等于 2；不妨设 $A = 2$，则剩余两质数满足 $B + C = 92 - 2 = 90$"
          ],
          "why": "质数问题遇到奇数/偶数和，第一步几乎都靠“2 是唯一偶质数”破冰。"
        },
        {
          "title": "按“和定差小积大”找出最接近的质数对",
          "work": [
            "因为 $B + C = 90$，两数的平均数为 $45$；从 $45$ 向两侧对称试探：$45$ 是合数，$44$ 和 $46$ 是偶数（合数）",
            "下一对为 $43$ 和 $47$：检查 $43$（不能被 $2, 3, 5$ 整除）和 $47$（不能被 $2, 3, 5$ 整除）均为质数，且 $43 + 47 = 90$"
          ],
          "why": "43 与 47 距离 45 仅差 2，是所有和为 90 的质数对中差值最小的一对。"
        },
        {
          "title": "计算最大乘积",
          "work": [
            "$A \\times B \\times C$ 的最大值为 $2 \\times 43 \\times 47 = 2 \\times 2021 = 4042$"
          ],
          "why": "将 $43 \\times 47 = (45 - 2)(45 + 2) = 2025 - 4 = 2021$ 巧算，不易出错。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$2 \\times 43 \\times 47 = 2 \\times 2021 = 4042$"
      ],
      "pitfalls": [
        "没有想到先固定 $A = 2$，盲目枚举三个质数容易漏解或算错。",
        "忘记核验 $45$ 不是质数（$45 = 5 \\times 9$），误用 $2 \\times 45 \\times 45$。"
      ],
      "summary": "多个质数和为偶数（奇数个质数相加）或奇数（偶数个质数相加）时，优先用奇偶性揪出唯一的偶质数 2，再用“和定差小积大”秒求最值。"
    },
    "13": {
      "answer": "7 点 $\\dfrac{240}{11}$ 分（即 7 点 $21\\dfrac{9}{11}$ 分）或 7 点 $\\dfrac{600}{11}$ 分（即 7 点 $54\\dfrac{6}{11}$ 分）",
      "knowledge": [
        {
          "name": "钟面角度追及公式",
          "content": "分针每分钟转 $360^{\\circ} \\div 60 = 6^{\\circ}$，时针每分钟转 $30^{\\circ} \\div 60 = 0.5^{\\circ}$，分针每分钟比时针多转 $6^{\\circ} - 0.5^{\\circ} = 5.5^{\\circ} = \\dfrac{11}{2}^{\\circ}$。7 点整时，时针在 12 点顺时针方向 $7 \\times 30^{\\circ} = 210^{\\circ}$ 处，分针在 $0^{\\circ}$ 处。"
        }
      ],
      "keys": [
        {
          "q": "现在是 $7$ 点",
          "m": "7 点整时，时针领先分针 $7 \\times 30^{\\circ} = 210^{\\circ}$。",
          "at": [
            [
              1,
              "时针领先分针 $210^{\\circ}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "时针和分针恰好形成直角",
          "m": "从 7 点到 8 点之间，分针会先在时针后方成 90°（追上 120°），再超过时针后在前方成 90°（追上 300°），共有两个解！"
        }
      ],
      "idea": "把钟面问题转化为分针追时针的角度追及问题：7 点整时针领先 210°，分针每分钟追近 5.5°，分“追及前成直角”与“反超后成直角”两种情况列方程求出两个精确时刻。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 194\" width=\"390\" height=\"194\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><circle cx=\"100\" cy=\"82\" r=\"64\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/><line x1=\"100.0\" y1=\"24.0\" x2=\"100.0\" y2=\"18.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"100.0\" y=\"37.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">12</text><line x1=\"129.0\" y1=\"31.8\" x2=\"132.0\" y2=\"26.6\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"124.5\" y=\"43.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">1</text><line x1=\"150.2\" y1=\"53.0\" x2=\"155.4\" y2=\"50.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"142.4\" y=\"61.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">2</text><line x1=\"158.0\" y1=\"82.0\" x2=\"164.0\" y2=\"82.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"149.0\" y=\"86.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">3</text><line x1=\"150.2\" y1=\"111.0\" x2=\"155.4\" y2=\"114.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"142.4\" y=\"110.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">4</text><line x1=\"129.0\" y1=\"132.2\" x2=\"132.0\" y2=\"137.4\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"124.5\" y=\"128.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">5</text><line x1=\"100.0\" y1=\"140.0\" x2=\"100.0\" y2=\"146.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"100.0\" y=\"135.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">6</text><line x1=\"71.0\" y1=\"132.2\" x2=\"68.0\" y2=\"137.4\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"75.5\" y=\"128.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">7</text><line x1=\"49.8\" y1=\"111.0\" x2=\"44.6\" y2=\"114.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"57.6\" y=\"110.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">8</text><line x1=\"42.0\" y1=\"82.0\" x2=\"36.0\" y2=\"82.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"51.0\" y=\"86.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">9</text><line x1=\"49.8\" y1=\"53.0\" x2=\"44.6\" y2=\"50.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"57.6\" y=\"61.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">10</text><line x1=\"71.0\" y1=\"31.8\" x2=\"68.0\" y2=\"26.6\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"75.5\" y=\"43.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">11</text><polyline points=\"92.8,90.3 101.1,97.5 108.3,89.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"100\" y1=\"82\" x2=\"78.2\" y2=\"107.2\" stroke=\"#2563eb\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"82\" x2=\"136.8\" y2=\"113.9\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"82\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"100\" y=\"166\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#1f2937\">第 1 次成直角（分针在后）</text><text x=\"100\" y=\"183\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#0f766e\">7 点 240/11 分（21又9/11 分）</text><circle cx=\"290\" cy=\"82\" r=\"64\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/><line x1=\"290.0\" y1=\"24.0\" x2=\"290.0\" y2=\"18.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"290.0\" y=\"37.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">12</text><line x1=\"319.0\" y1=\"31.8\" x2=\"322.0\" y2=\"26.6\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"314.5\" y=\"43.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">1</text><line x1=\"340.2\" y1=\"53.0\" x2=\"345.4\" y2=\"50.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"332.4\" y=\"61.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">2</text><line x1=\"348.0\" y1=\"82.0\" x2=\"354.0\" y2=\"82.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"339.0\" y=\"86.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">3</text><line x1=\"340.2\" y1=\"111.0\" x2=\"345.4\" y2=\"114.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"332.4\" y=\"110.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">4</text><line x1=\"319.0\" y1=\"132.2\" x2=\"322.0\" y2=\"137.4\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"314.5\" y=\"128.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">5</text><line x1=\"290.0\" y1=\"140.0\" x2=\"290.0\" y2=\"146.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"290.0\" y=\"135.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">6</text><line x1=\"261.0\" y1=\"132.2\" x2=\"258.0\" y2=\"137.4\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"265.5\" y=\"128.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">7</text><line x1=\"239.8\" y1=\"111.0\" x2=\"234.6\" y2=\"114.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"247.6\" y=\"110.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">8</text><line x1=\"232.0\" y1=\"82.0\" x2=\"226.0\" y2=\"82.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"241.0\" y=\"86.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">9</text><line x1=\"239.8\" y1=\"53.0\" x2=\"234.6\" y2=\"50.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"247.6\" y=\"61.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"31.8\" x2=\"258.0\" y2=\"26.6\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><text x=\"265.5\" y=\"43.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#334155\">11</text><polyline points=\"280.7,87.9 274.8,78.7 284.1,72.7\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"290\" y1=\"82\" x2=\"262.0\" y2=\"100.0\" stroke=\"#2563eb\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"82\" x2=\"263.7\" y2=\"41.1\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"290\" cy=\"82\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"290\" y=\"166\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#1f2937\">第 2 次成直角（分针在前）</text><text x=\"290\" y=\"183\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#0f766e\">7 点 600/11 分（54又6/11 分）</text></svg>",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "蓝色短针：时针（0.5°/分）"
            },
            {
              "color": "#dc2626",
              "style": "solid",
              "label": "红色长针：分针（6°/分），与时针夹角 90°"
            }
          ],
          "caption": "7 点至 8 点之间时针与分针共有两次成 90° 直角：一次在分针落后时针 90° 时，一次在分针超前时针 90° 时。"
        }
      ],
      "steps": [
        {
          "title": "确定初始角度与速度差",
          "work": [
            "7 点整时，时针指向 7，分针指向 12，时针领先分针 $210^{\\circ}$",
            "设经过 $x$ 分钟（$0 < x < 60$）两针成直角，此时时针位于 $(210 + 0.5x)^{\\circ}$，分针位于 $6x^{\\circ}$，分针每分钟比时针多走 $6 - 0.5 = 5.5 = \\dfrac{11}{2}$ 度"
          ],
          "why": "以 12 点刻度为 0° 基准线，统一用顺时针角度表达两针位置，不易遗漏情况。"
        },
        {
          "title": "分类求解两次成直角的精确时刻",
          "work": [
            "情况一（分针在时针后面，夹角 $90^{\\circ}$）：$(210 + 0.5x) - 6x = 90$，即 $5.5x = 120$，解得 $x = \\dfrac{120}{5.5} = \\dfrac{240}{11} = 21\\dfrac{9}{11}$ 分",
            "情况二（分针超过时针，领先 $90^{\\circ}$）：$6x - (210 + 0.5x) = 90$，即 $5.5x = 300$，解得 $x = \\dfrac{300}{5.5} = \\dfrac{600}{11} = 54\\dfrac{6}{11}$ 分",
            "两个解均满足 $0 < x < 60$，故在 7 点 $\\dfrac{240}{11}$ 分（$21\\dfrac{9}{11}$ 分）和 7 点 $\\dfrac{600}{11}$ 分（$54\\dfrac{6}{11}$ 分）时两针恰好成直角"
          ],
          "why": "夹角为 90° 对应绝对值方程 $|(210 + 0.5x) - 6x| = 90$，拆开绝对值必须保留正负两种情形。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "7 点 $\\dfrac{240}{11}$ 分（$21\\dfrac{9}{11}$ 分）和 7 点 $\\dfrac{600}{11}$ 分（$54\\dfrac{6}{11}$ 分）"
      ],
      "pitfalls": [
        "最容易只写出第一次直角 $21\\dfrac{9}{11}$ 分而漏掉第二次直角 $54\\dfrac{6}{11}$ 分！7 点这一小时内时针与分针成直角必有两次。",
        "忘记时针也在匀速转动，误认为分针指到 4（20 分）或 10（50 分）就成直角。"
      ],
      "summary": "钟面夹角题记住速度差 $\\dfrac{11}{2}^{\\circ}/\\text{分}$，列出 $|\\text{时针角} - \\text{分针角}| = 90^{\\circ}$，拆绝对值检查 $0 < x < 60$ 就能一个解都不漏。"
    },
    "14": {
      "answer": "戊",
      "knowledge": [
        {
          "name": "矛盾法解真假话推理",
          "content": "若两个人的陈述互为否定（即“P”与“非 P”），则这两句话必然一真一假。如果题目限定“五人中只有一人说真话”，那么唯一的一句真话必落在这对矛盾者之间，其余所有人的话必然全部为假，由此可直接反推出事实真相。"
        }
      ],
      "keys": [
        {
          "q": "乙说丙是第一名，丙说丁是第一名，丁说乙说的不对",
          "m": "乙说“丙是第一名”，丁说“乙说的不对”（即“丙不是第一名”），乙和丁互为矛盾命题，必有一真一假。",
          "at": [
            [
              1,
              "乙和丁的话互为矛盾"
            ]
          ]
        },
        {
          "q": "五个人里面只有一个人说的是真话，其余四人都是假话",
          "m": "唯一真话在乙、丁之中，所以甲、丙、戊说的全部是假话！",
          "at": [
            [
              2,
              "甲、丙、戊三人说的全部是假话"
            ]
          ]
        },
        {
          "q": "戊说我不是第一名",
          "m": "戊说的是假话，取反即得“戊是第一名”。",
          "at": [
            [
              2,
              "戊是第一名"
            ]
          ]
        }
      ],
      "idea": "先找出互为矛盾的乙与丁，锁定唯一真话必在乙、丁之间，于是立刻推出其余三人全说假话，直接把戊的假话取反得出结论，最后代回全部五人逐句验证。",
      "steps": [
        {
          "title": "锁定互为矛盾的两人",
          "work": [
            "乙说“丙是第一名”，丁说“乙说的不对”（等价于“丙不是第一名”）",
            "乙和丁的话互为矛盾，二者必然一真一假"
          ],
          "why": "任何针对同一事实的“是”与“不是”不可能同时真，也不可能同时假。"
        },
        {
          "title": "由其余人全假推出第一名",
          "work": [
            "因为五人中只有一人说真话，而这句真话必定在乙和丁之间，所以甲、丙、戊三人说的全部是假话",
            "由“戊说我不是第一名”为假话，反推可得：戊是第一名"
          ],
          "why": "一旦确定其余人全假，直接看自我否定的“戊”就能一步出答案。"
        },
        {
          "title": "代回五人逐句验算",
          "work": [
            "若戊是第一名：甲说乙第一（假）、乙说丙第一（假）、丙说丁第一（假）、丁说乙不对（真）、戊说我不是第一（假）",
            "恰只有丁 1 人说真话，其余 4 人全为假话，完全符合题意，故第一名是戊"
          ],
          "why": "逻辑推理题最后一步一定要回代验证，确认没有隐含矛盾。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "第一名是戊"
      ],
      "pitfalls": [
        "容易盲目逐个假设谁是第一名导致耗时长且易判断错“丁说乙说的不对”的真假；先找矛盾对可以一步直达核心。"
      ],
      "summary": "“只有一真”或“只有一假”的逻辑推理题，黄金第一步永远是找互为否定的矛盾双方，再从矛盾之外的人突破。"
    },
    "15": {
      "answer": "617",
      "knowledge": [
        {
          "name": "周期数列与余数定位",
          "content": "对有限状态集合重复施加确定性操作，结果序列必然进入循环。只需依次写出前几次操作结果找到最短循环周期 $T$，再用总次数除以 $T$ 取余数，即可确定高次操作的结果。"
        }
      ],
      "keys": [
        {
          "q": "将该数字乘 $2$，若结果小于 $9$ 则直接作为新三位数对应数位数字，若结果大于等于 $9$，则把乘积的十位、个位数字相加",
          "m": "三位数的百、十、个位相互独立且互不进位，每位只需查表：$1\\to2, 2\\to4, 3\\to6, 4\\to8, 5\\to1, 6\\to3, 7\\to5, 8\\to7$。",
          "at": [
            [
              1,
              "$6 \\to 12 \\to 3$"
            ]
          ]
        },
        {
          "q": "起始三位数为 $641$，求经过第 $2026$ 次操作后得到的三位数",
          "m": "从 641 开始逐次写出操作结果，找到周期 6 后计算 $2026 \\div 6$ 的余数。",
          "at": [
            [
              2,
              "周期为 6"
            ]
          ]
        }
      ],
      "idea": "因为各位数字独立变换、互不进位，先按规则算出从 641 出发每次操作得到的三位数，找出循环周期 6，再用 2026 除以 6 的余数精准定位第 2026 次结果。",
      "steps": [
        {
          "title": "逐次操作写出结果序列",
          "work": [
            "单数位规则（注意任何数字乘 $2$ 均为偶数，大于等于 $9$ 即两位数 $10 \\sim 18$）：$1\\to2$，$2\\to4$，$3\\to6$，$4\\to8$，$5\\to10\\to1$，$6\\to12\\to3$，$7\\to14\\to5$，$8\\to16\\to7$",
            "从起始数 $641$ 开始依次操作：",
            "第 1 次：$6 \\to 12 \\to 3$，$4 \\to 8$，$1 \\to 2$，得 $382$",
            "第 2 次：$3 \\to 6$，$8 \\to 16 \\to 7$，$2 \\to 4$，得 $674$",
            "第 3 次：$6 \\to 3$，$7 \\to 5$，$4 \\to 8$，得 $358$",
            "第 4 次：$3 \\to 6$，$5 \\to 1$，$8 \\to 7$，得 $617$",
            "第 5 次：$6 \\to 3$，$1 \\to 2$，$7 \\to 5$，得 $325$",
            "第 6 次：$3 \\to 6$，$2 \\to 4$，$5 \\to 1$，得 $641$（回到起始数！）"
          ],
          "why": "百位、十位、个位分别遵循 2 周期（6↔3）和 6 周期（4→8→7→5→2→1→4），整体最小公倍周期就是 6。"
        },
        {
          "title": "用 2026 除以周期求余数",
          "work": [
            "每 6 次操作回到 641，故结果序列的周期为 6：$382, 674, 358, 617, 325, 641$ 不断重复",
            "计算 $2026 \\div 6 = 337 \\cdots\\cdots 4$，余数为 $4$",
            "因此第 $2026$ 次操作后得到的结果与第 $4$ 次相同，为 $617$"
          ],
          "why": "注意起始数 641 是“第 0 次”，第 1 次才是 382，余数为 4 恰好对应第 4 次结果 617。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "为 $617$"
      ],
      "pitfalls": [
        "最容易犯“差一位”错误：把起始数 641 当作“第 1 项”去数，误将余数 4 对应成第 3 次操作结果 358！记住“第 k 次操作”从 1 开始编号，余数 r 直接对应第 r 次操作结果（余 0 对应第 6 次）。"
      ],
      "summary": "高次重复操作题先动手算前几项找周期，再用操作次数除以周期取余数，并务必核对“起始数是第 0 次还是第 1 次”。"
    },
    "16": {
      "answer": "第 6 幅图中：竖直红线段在右下方靠底边的三角形内（从右下对角线中点竖直向下连至底边）；水平红线段在右上方靠右边的三角形内（从右上对角线中点水平向右连至右边）。",
      "knowledge": [
        {
          "name": "复杂图形规律的“分元素独立追踪”",
          "content": "正方形由横竖中线和两条对角线分成 8 个全等的等腰直角三角形扇区。当图中有多个局部元素同时变化时，按特征（本题为“竖直红线段”与“水平红线段”）拆分后，各自独立追踪所在扇区的移动方向与步长。"
        }
      ],
      "keys": [
        {
          "q": "观察前五幅图中红线段的位置变化规律",
          "m": "每幅图里都有恰好 1 条竖直红线段和 1 条水平红线段，各自一端连在对角线中点，另一端垂直连向该扇区的水平边或竖直边。",
          "at": [
            [
              1,
              "1 条竖直红线段和 1 条水平红线段"
            ]
          ]
        },
        {
          "goal": true,
          "q": "第六幅图怎么画",
          "m": "把 8 个三角形扇区顺时针编号 1～8，分别追踪竖线段顺时针、横线段逆时针各走 1 格到第 6 幅图的位置。"
        }
      ],
      "idea": "将米字格的 8 个小三角形按钟面顺时针编号为 1～8 区，拆开观察竖直红线段和水平红线段：竖直红线段每次顺时针移 1 区，水平红线段每次逆时针移 1 区，据此精确画出第 6 幅图。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 254\" width=\"352\" height=\"254\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"24\" y=\"24\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"24\" y1=\"64.0\" x2=\"104\" y2=\"64.0\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"64.0\" y1=\"24\" x2=\"64.0\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"24\" y1=\"24\" x2=\"104\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"104\" y1=\"24\" x2=\"24\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"44.0\" y1=\"44.0\" x2=\"44.0\" y2=\"64.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"44.0\" x2=\"24\" y2=\"44.0\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"64.0\" y=\"123\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#1f2937\">图 1（竖7 横7）</text><rect x=\"136\" y=\"24\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"136\" y1=\"64.0\" x2=\"216\" y2=\"64.0\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"176.0\" y1=\"24\" x2=\"176.0\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"136\" y1=\"24\" x2=\"216\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"216\" y1=\"24\" x2=\"136\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"156.0\" y1=\"44.0\" x2=\"156.0\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"156.0\" y1=\"84.0\" x2=\"136\" y2=\"84.0\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"176.0\" y=\"123\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#1f2937\">图 2（竖8 横6）</text><rect x=\"248\" y=\"24\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"248\" y1=\"64.0\" x2=\"328\" y2=\"64.0\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"288.0\" y1=\"24\" x2=\"288.0\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"248\" y1=\"24\" x2=\"328\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"328\" y1=\"24\" x2=\"248\" y2=\"104\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"308.0\" y1=\"44.0\" x2=\"308.0\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"268.0\" y1=\"84.0\" x2=\"288.0\" y2=\"84.0\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"288.0\" y=\"123\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#1f2937\">图 3（竖1 横5）</text><rect x=\"24\" y=\"142\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"24\" y1=\"182.0\" x2=\"104\" y2=\"182.0\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"64.0\" y1=\"142\" x2=\"64.0\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"24\" y1=\"142\" x2=\"104\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"104\" y1=\"142\" x2=\"24\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"84.0\" y1=\"162.0\" x2=\"84.0\" y2=\"182.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"84.0\" y1=\"202.0\" x2=\"64.0\" y2=\"202.0\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"64.0\" y=\"241\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#1f2937\">图 4（竖2 横4）</text><rect x=\"136\" y=\"142\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"136\" y1=\"182.0\" x2=\"216\" y2=\"182.0\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"176.0\" y1=\"142\" x2=\"176.0\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"136\" y1=\"142\" x2=\"216\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"216\" y1=\"142\" x2=\"136\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"196.0\" y1=\"202.0\" x2=\"196.0\" y2=\"182.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"196.0\" y1=\"202.0\" x2=\"216.0\" y2=\"202.0\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"176.0\" y=\"241\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#1f2937\">图 5（竖3 横3）</text><rect x=\"248\" y=\"142\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.6\"/><line x1=\"248\" y1=\"182.0\" x2=\"328\" y2=\"182.0\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"288.0\" y1=\"142\" x2=\"288.0\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"248\" y1=\"142\" x2=\"328\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"328\" y1=\"142\" x2=\"248\" y2=\"222\" stroke=\"#475569\" stroke-width=\"1.1\"/><line x1=\"308.0\" y1=\"202.0\" x2=\"308.0\" y2=\"222.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"308.0\" y1=\"162.0\" x2=\"328.0\" y2=\"162.0\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"288.0\" y=\"241\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f766e\">图 6（竖4 横2 · 答案）</text></svg>",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "蓝色标注：原图竖直红线段（每次顺时针移 1 区：7→8→1→2→3→4）"
            },
            {
              "color": "#dc2626",
              "style": "solid",
              "label": "红色标注：原图水平红线段（每次逆时针移 1 区：7→6→5→4→3→2）"
            }
          ],
          "caption": "从 12 点钟方向起顺时针给 8 个小三角形编号 1～8，双轨分色追踪，第 6 幅图一目了然（原图两条线段均为红色）。"
        }
      ],
      "steps": [
        {
          "title": "给米字格 8 个区域编号并拆分两条红线段",
          "work": [
            "从正上方竖直中线右侧开始，按顺时针依次将 8 个小直角三角形记为 1～8 区（其中 1、2 在右上，3、4 在右下，5、6 在左下，7、8 在左上）",
            "观察前五幅图，每幅图都恰好包含 1 条竖直红线段和 1 条水平红线段，且都从所在扇区的对角线中点出发，垂直连到该扇区的水平边或竖直边"
          ],
          "why": "如果不把“竖线段”和“横线段”分开看，图 1 和图 5 里它们恰好在同一个扇区相交成直角，很容易被误认为整体翻折。"
        },
        {
          "title": "分别追踪两条线段的前 5 步轨迹并推算第 6 幅图",
          "work": [
            "竖直红线段所在区域：图 1 在 7 区 → 图 2 在 8 区 → 图 3 在 1 区 → 图 4 在 2 区 → 图 5 在 3 区，每幅图顺时针前进 1 区，故图 6 必在 4 区（右下靠底边三角形，从右下对角线中点竖直向下连至底边）",
            "水平红线段所在区域：图 1 在 7 区 → 图 2 在 6 区 → 图 3 在 5 区 → 图 4 在 4 区 → 图 5 在 3 区，每幅图逆时针前进 1 区，故图 6 必在 2 区（右上靠右边三角形，从右上对角线中点水平向右连至右边）",
            "对称检验：图 5（两线在 3 区重逢）是图 1（两线在 7 区重逢）中心对称 180° 的图形，故图 6 也恰好是图 2 中心对称 180° 的图形，完全吻合！"
          ],
          "why": "双轨独立步进与 180° 中心对称双重印证，彻底消除任何歧义。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "图 6 必在 4 区（右下靠底边三角形，从右下对角线中点竖直向下连至底边）"
      ],
      "pitfalls": [
        "未将“竖线”与“横线”拆开，把图 5 误看成新的起点而画反方向。",
        "确定了扇区（4 区与 2 区）后，画错了线段方向：记住 4 区的线段是竖直连向底边，2 区的线段是水平连向右边。"
      ],
      "summary": "多笔画图形规律题的万能破题法：先按方向/形状拆分元素，给棋盘区域编号，再各自单独追踪位移方向和步长。"
    },
    "17": {
      "answer": "82",
      "knowledge": [
        {
          "name": "图形递推等差数列通项",
          "content": "当图形每往后推 1 步都在末端增加相同结构时，白色圆片数量构成公差为 $d$ 的等差数列：$a_{n} = a_{1} + (n - 1)d$。本题首项 $a_{1} = 4$，公差 $d = 2$，故通项公式为 $a_{n} = 2n + 2$。"
        }
      ],
      "keys": [
        {
          "q": "第 $1$ 个图有 $4$ 个白色圆片，第 $2$ 个图有 $6$ 个白色圆片",
          "m": "每增加 1 个黑圆片，白色圆片净增加 2 个（相当于把端头 1 个白圆片换成 1 个黑圆片再挂 3 个白圆片，$-1 + 3 = +2$）。",
          "at": [
            [
              1,
              "每往后增加 1 个图，白色圆片增加 $2$ 个"
            ]
          ]
        },
        {
          "goal": true,
          "q": "第 $40$ 个图里有几个白色圆片",
          "m": "将 $n = 40$ 代入通项公式 $2n + 2$ 计算。"
        }
      ],
      "idea": "对比第 1 个图和第 2 个图的结构变化，发现每个黑圆片上下（两侧）各连 2 个白圆片、整条链两端再各多 1 个封口白圆片，归纳出通项公式 2n + 2，代入 n = 40 求出结果。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 118\" width=\"448\" height=\"118\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><line x1=\"28\" y1=\"52\" x2=\"96\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"28\" cy=\"52\" r=\"8\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><line x1=\"62\" y1=\"26\" x2=\"62\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"62\" cy=\"52\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"62\" cy=\"26\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"62\" cy=\"78\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"96\" cy=\"52\" r=\"8\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><text x=\"62.0\" y=\"104\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">图 1：2×1 + 2 = 4 白</text><line x1=\"138\" y1=\"52\" x2=\"240\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"138\" cy=\"52\" r=\"8\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><line x1=\"172\" y1=\"26\" x2=\"172\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"172\" cy=\"52\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"172\" cy=\"26\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"172\" cy=\"78\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><line x1=\"206\" y1=\"26\" x2=\"206\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"206\" cy=\"52\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"206\" cy=\"26\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"206\" cy=\"78\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"240\" cy=\"52\" r=\"8\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><text x=\"189.0\" y=\"104\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">图 2：2×2 + 2 = 6 白</text><line x1=\"282\" y1=\"52\" x2=\"418\" y2=\"52\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"282\" cy=\"52\" r=\"8\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><line x1=\"316\" y1=\"26\" x2=\"316\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"316\" cy=\"52\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"316\" cy=\"26\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"316\" cy=\"78\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><line x1=\"350\" y1=\"26\" x2=\"350\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"350\" cy=\"52\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"350\" cy=\"26\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"350\" cy=\"78\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><line x1=\"384\" y1=\"26\" x2=\"384\" y2=\"78\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"384\" cy=\"52\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"384\" cy=\"26\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"384\" cy=\"78\" r=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.6\"/><circle cx=\"418\" cy=\"52\" r=\"8\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"1.8\"/><text x=\"350.0\" y=\"104\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1f2937\">图 3：2×3 + 2 = 8 白</text></svg>",
          "legend": [
            {
              "color": "#d97706",
              "style": "solid",
              "label": "黄色白片：每个黑圆片对应上下 2 个（共 2n 个）"
            },
            {
              "color": "#0f766e",
              "style": "solid",
              "label": "绿框白片：整条链左右两端固定各 1 个（共 +2 个）"
            }
          ],
          "caption": "把链条拉直看结构：第 n 个图有 n 个黑圆片，每个黑圆片配 2 个白圆片，两端再加 2 个，恒为 2n + 2 个。"
        }
      ],
      "steps": [
        {
          "title": "找出相邻两图的递增规律与通项公式",
          "work": [
            "第 1 个图有 $1$ 个黑圆片、$4 = 2 \\times 1 + 2$ 个白色圆片；第 2 个图有 $2$ 个黑圆片、$6 = 2 \\times 2 + 2$ 个白色圆片",
            "每往后增加 1 个图，白色圆片增加 $2$ 个（每加 1 个黑圆片，顶替掉原来端点的 1 个白圆片，同时挂上 3 个新白圆片，净增 $3 - 1 = 2$ 个）",
            "由此得出第 $n$ 个图的白色圆片数为 $4 + 2(n - 1) = 2n + 2$"
          ],
          "why": "既可以从首项和公差推 $4 + 2(n-1)$，也可以从“每个黑点配 2 白 + 两端 2 白”直接写出 $2n + 2$。"
        },
        {
          "title": "代入 $n = 40$ 求出白色圆片个数",
          "work": [
            "当 $n = 40$ 时，白色圆片数量为 $2 \\times 40 + 2 = 82$ 个"
          ],
          "why": "代入通项公式一步得出精确值。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$2 \\times 40 + 2 = 82$ 个"
      ],
      "pitfalls": [
        "错写成 $4 + 2 \\times 40 = 84$，忘记了从第 1 个图到第 40 个图只增加了 $40 - 1 = 39$ 次（而非 40 次）。"
      ],
      "summary": "图形递增找规律题，先用首项 $a_{1}$ 与步进增量 $d$ 写出通项 $a_{1} + (n-1)d$，再用 $n = 1, 2$ 代回验证公式无误后再代大数。"
    },
    "18": {
      "answer": "D",
      "knowledge": [
        {
          "name": "物理与数学中的“化曲为直”测量法",
          "content": "测量不规则曲线（如蚊香、地图铁路线、圆柱周长）的长度时，常用无弹性细棉线紧贴曲线轮廓重合摆放，做好起止标记后再拉直，用刻度尺量出棉线长度，这种方法称为“化曲为直”法，具有无损、快捷、精度高的优点。"
        }
      ],
      "keys": [
        {
          "q": "测量一盘螺旋形蚊香的大致长度",
          "m": "螺旋线半径连续变化且蚊香质脆易碎，最合适的方案应兼具无损、快捷与准确。",
          "at": [
            [
              1,
              "化曲为直"
            ]
          ]
        },
        {
          "goal": true,
          "q": "以下哪种方法最合适",
          "m": "从误差大小、操作可行性与是否损毁物品三个维度逐项对比 A、B、C、D。"
        }
      ],
      "idea": "对比四种测量方案在准确性、操作耗时和是否破坏蚊香方面的优劣，选出科学合理的“化曲为直”法。",
      "steps": [
        {
          "title": "分析曲线长度的理想测量方法",
          "work": [
            "蚊香呈阿基米德螺线状，质地较脆；用细棉绳紧贴蚊香边缘贴合摆放，再拉直用直尺测量棉绳长度，运用了“化曲为直”的思想",
            "这种方法既不会损坏蚊香，又无需长时间等待，测量结果直观且误差较小"
          ],
          "why": "“化曲为直”是小学高段及初中物理测量曲线长度的标准方法。"
        },
        {
          "title": "逐一排除其余三个方案",
          "work": [
            "A 把螺旋线误当成若干独立同心圆，各圈半径不断变化，近似计算繁琐且误差大；B 需耗费数小时烧完一整盘蚊香，不仅浪费且燃烧速度受风速湿度影响；C 把蚊香掰断成许多小段会彻底毁坏蚊香，每段仍是弯曲的且累计读数误差大",
            "综合比较，D 方案最合适，选 D"
          ],
          "why": "排除高损毁、高耗时和高误差的方案后，D 是唯一最优解。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "D 方案最合适，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "螺旋形蚊香并不是一个个闭合圆，半径随角度持续变化，难以准确量出“每一个圆的半径”。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "虽然思路有创意，但燃烧整盘蚊香需数小时、浪费材料，且截断处的端面与风速变化会引入较大误差，不如棉绳法简便无损。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "将蚊香掰碎既破坏物品，每一小段又依然弯曲，多段拼接会产生显著累积误差。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "利用棉绳贴合再拉直测量，属于经典的“化曲为直”无损测长法，最简便准确。"
        }
      ],
      "pitfalls": [
        "容易被 B 项看似“有物理公式（路程 = 速度 × 时间）”迷惑——注意题干问的是“最合适”，B 既耗时数小时又要烧毁一整盘蚊香，远不如 D 简单直接。"
      ],
      "summary": "测量曲线长度首选“化曲为直”棉绳法；评价实验方案时要综合考量准确性、简便性与无损性。"
    },
    "19": {
      "answer": "（1）C；（2）① B、C（$a_{2,1} = 3$）；② A、B、D（$a_{3,2} = a_{2,3} = 10$）；③ A、C（$a_{2,1} \\cdot a_{3,2} = 30$）；④ A、B、D",
      "knowledge": [
        {
          "name": "格点最短路径标数法与组合数",
          "content": "从 $A_{0,0}$ 只允许向右或向上走到 $A_{i,j}$，每一步要么 $i$ 加 1、要么 $j$ 加 1，因此步数总和恒为 $i + j$。到达 $A_{i,j}$ 的最后一步只能来自左侧 $A_{i-1,j}$ 或下方 $A_{i,j-1}$，由此得到核心递推关系 $a_{i,j} = a_{i-1,j} + a_{i,j-1}$，且 $a_{i,j} = a_{j,i} = \\binom{i+j}{i}$。"
        },
        {
          "name": "平移不变性、乘法原理与范德蒙德恒等式",
          "content": "①平移不变性：从 $A_{p,q}$ 到 $A_{r,s}$ 只需看横纵差值 $(r-p, s-q)$，路径数等于 $a_{r-p, s-q}$；②分段乘法原理：经过必经点 $M$ 的路径数等于“起点到 $M$ 的路径数 × $M$ 到终点的路径数”；③按中间斜线 $i + j = 2n$ 分类计数，结合对称性 $a_{k, 2n-k} = a_{2n-k, k}$，可直接证得 $a_{2n,2n} = \\sum_{k=0}^{2n}(a_{k, 2n-k})^{2}$。"
        }
      ],
      "keys": [
        {
          "q": "$A_{i,j}$ 中 $i$ 是横坐标，$j$ 是纵坐标，$i + j$ 是指数标",
          "m": "向右走一步 $i+1$、$j$ 不变；向上走一步 $j+1$、$i$ 不变；无论哪种移动，$i+j$ 都恰好增加 1。",
          "at": [
            [
              1,
              "$i + j$ 一定增加 $1$"
            ]
          ]
        },
        {
          "q": "将 $A_{0,0}$ 到 $A_{0,1}$ 所通过的线路条数记作 $a_{0,1} = 1$，$A_{0,0}$ 到 $A_{1,0}$ 所通过的线路条数记作 $a_{1,0} = 1$",
          "m": "按标数法逐格相加（左格 + 下格），可推出 $a_{i,j} = a_{i-1,j} + a_{i,j-1}$ 及 $a_{i,j} = a_{j,i}$。",
          "at": [
            [
              2,
              "$a_{2,1} = a_{1,1} + a_{2,0} = 2 + 1 = 3$"
            ],
            [
              3,
              "$a_{2,3} = a_{3,2} = 10$"
            ]
          ]
        },
        {
          "q": "$a_{2n,2n} = (a_{0,2n})^{2} + (a_{1,2n-1})^{2} + \\cdots + (a_{2n,0})^{2}$",
          "m": "从 $A_{0,0}$ 到 $A_{2n,2n}$ 共走 $4n$ 步，第 $2n$ 步必落在斜对角线 $i + j = 2n$ 的某个格点 $A_{k, 2n-k}$ 上，利用分段乘法与对称性即可证明。",
          "at": [
            [
              5,
              "必经过对角线 $i + j = 2n$"
            ]
          ]
        }
      ],
      "idea": "本题以方格最短路径为主线层层递进：第（1）问抓住每步横纵坐标二选一变化导致和值必变；第（2）问综合运用标数递推、子网格平移、左右上下对称性、分步乘法原理以及“按中间斜线分类”的组合证明思想，逐一攻克①②③④四小题。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 472 244\" width=\"472\" height=\"244\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><rect x=\"46\" y=\"162\" width=\"88\" height=\"44\" fill=\"#ccfbf1\" fill-opacity=\"0.65\"/><rect x=\"134\" y=\"30\" width=\"88\" height=\"132\" fill=\"#fef3c7\" fill-opacity=\"0.7\"/><line x1=\"46\" y1=\"30\" x2=\"46\" y2=\"206\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"46\" y1=\"30\" x2=\"222\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"90\" y1=\"30\" x2=\"90\" y2=\"206\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"46\" y1=\"74\" x2=\"222\" y2=\"74\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"134\" y1=\"30\" x2=\"134\" y2=\"206\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"46\" y1=\"118\" x2=\"222\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"178\" y1=\"30\" x2=\"178\" y2=\"206\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"46\" y1=\"162\" x2=\"222\" y2=\"162\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"222\" y1=\"30\" x2=\"222\" y2=\"206\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"46\" y1=\"206\" x2=\"222\" y2=\"206\" stroke=\"#64748b\" stroke-width=\"1.3\"/><line x1=\"38\" y1=\"22\" x2=\"230\" y2=\"214\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"5,3\"/><text x=\"244\" y=\"198\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#e11d48\">对角线 i+j=4</text><circle cx=\"46\" cy=\"206\" r=\"12\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"46\" y=\"210\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"46\" cy=\"162\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"46\" y=\"166\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"46\" cy=\"118\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"46\" y=\"122\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"46\" cy=\"74\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"46\" y=\"78\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"46\" cy=\"30\" r=\"12\" fill=\"#fee2e2\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"46\" y=\"34\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#be123c\">1</text><circle cx=\"90\" cy=\"206\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"90\" y=\"210\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"90\" cy=\"162\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"90\" y=\"166\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">2</text><circle cx=\"90\" cy=\"118\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"90\" y=\"122\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">3</text><circle cx=\"90\" cy=\"74\" r=\"12\" fill=\"#fee2e2\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"90\" y=\"78\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#be123c\">4</text><circle cx=\"90\" cy=\"30\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"90\" y=\"34\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">5</text><circle cx=\"134\" cy=\"206\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"134\" y=\"210\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"134\" cy=\"162\" r=\"12\" fill=\"#0f766e\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"134\" y=\"166\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">3</text><circle cx=\"134\" cy=\"118\" r=\"12\" fill=\"#fee2e2\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"134\" y=\"122\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#be123c\">6</text><circle cx=\"134\" cy=\"74\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"134\" y=\"78\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">10</text><circle cx=\"134\" cy=\"30\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"134\" y=\"34\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">15</text><circle cx=\"178\" cy=\"206\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"178\" y=\"210\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">1</text><circle cx=\"178\" cy=\"162\" r=\"12\" fill=\"#fee2e2\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"178\" y=\"166\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#be123c\">4</text><circle cx=\"178\" cy=\"118\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"178\" y=\"122\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">10</text><circle cx=\"178\" cy=\"74\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"178\" y=\"78\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">20</text><circle cx=\"178\" cy=\"30\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"178\" y=\"34\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">35</text><circle cx=\"222\" cy=\"206\" r=\"12\" fill=\"#fee2e2\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"222\" y=\"210\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#be123c\">1</text><circle cx=\"222\" cy=\"162\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"222\" y=\"166\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">5</text><circle cx=\"222\" cy=\"118\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"222\" y=\"122\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">15</text><circle cx=\"222\" cy=\"74\" r=\"10\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"222\" y=\"78\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1f2937\">35</text><circle cx=\"222\" cy=\"30\" r=\"12\" fill=\"#e11d48\" stroke=\"#334155\" stroke-width=\"1.2\"/><text x=\"222\" y=\"34\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#ffffff\">70</text><text x=\"46\" y=\"232\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">i=0</text><text x=\"90\" y=\"232\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">i=1</text><text x=\"134\" y=\"232\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">i=2</text><text x=\"178\" y=\"232\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">i=3</text><text x=\"222\" y=\"232\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">i=4</text><text x=\"22\" y=\"210\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">j=0</text><text x=\"22\" y=\"166\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">j=1</text><text x=\"22\" y=\"122\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">j=2</text><text x=\"22\" y=\"78\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">j=3</text><text x=\"22\" y=\"34\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#475569\">j=4</text><text x=\"250\" y=\"52\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f766e\">① A(0,0)→A(2,1)：3 条</text><text x=\"250\" y=\"76\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#b45309\">② A(2,1)→A(4,4)：a(2,3)=10 条</text><text x=\"250\" y=\"100\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">③ 经 A(2,1) 共 3×10 = 30 条</text><text x=\"250\" y=\"130\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" fill=\"#be123c\">④ 范德蒙德直观验证(n=2)：</text><text x=\"250\" y=\"150\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#be123c\">1²+4²+6²+4²+1² = 70 = a(4,4)</text></svg>",
          "legend": [
            {
              "color": "#0f766e",
              "style": "solid",
              "label": "青色子网格：A(0,0)→A(2,1)，标数得 3 条"
            },
            {
              "color": "#d97706",
              "style": "solid",
              "label": "黄色子网格：A(2,1)→A(4,4)，等价于 2×3 网格，共 10 条"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "红色虚线：斜线 i+j=4，演示 1²+4²+6²+4²+1²=70=a(4,4)"
            }
          ],
          "caption": "4×4 格点标数法全图：每个格点数字等于左格与下格之和，同时直观验证范德蒙德平方和恒等式。"
        }
      ],
      "steps": [
        {
          "title": "第（1）问：分析单步移动对坐标的影响",
          "work": [
            "沿格线每移动一步，若向右走 1 格，则 $i$ 增加 $1$ 而 $j$ 不变（故 B 不一定变）；若向上走 1 格，则 $j$ 增加 $1$ 而 $i$ 不变（故 A 不一定变）",
            "但无论向右还是向上走一步，指数标 $i + j$ 一定增加 $1$（即便允许向左或向下走，$i + j$ 也会变化 $\\pm 1$），因此 $i + j$ 一定会发生变化，第（1）问选 C"
          ],
          "why": "每次仅改变横纵坐标中的一个，所以两坐标之和每次必改变 1。"
        },
        {
          "title": "第（2）问①：求 $A_{0,0}$ 到 $A_{2,1}$ 的线路条数",
          "work": [
            "按符号定义，$A_{0,0}$ 到 $A_{2,1}$ 的线路条数直接记作 $a_{2,1}$（故 B 正确）",
            "用标数法：边界 $a_{2,0} = 1$，而 $a_{1,1} = 2$，于是 $a_{2,1} = a_{1,1} + a_{2,0} = 2 + 1 = 3$（也可理解为 3 步中选 1 步向上，共 3 种走法：右右上、右上右、上右右，共 3 条，故 C 正确）",
            "因此①的不定项答案为 B、C"
          ],
          "why": "注意原卷数学压轴为不定项选择，符号表达 $a_{2,1}$ 与具体数值 $3$ 等价，均需选中。"
        },
        {
          "title": "第（2）问②：平移转化求 $A_{2,1}$ 到 $A_{4,4}$ 的线路条数",
          "work": [
            "从 $A_{2,1}$ 走到 $A_{4,4}$，需要向右走 $4 - 2 = 2$ 格、向上走 $4 - 1 = 3$ 格，把 $A_{2,1}$ 平移视作新原点，线路条数即为 $a_{2,3}$（B 正确）",
            "因为横竖互换不影响最短路径总数，具有对称性 $a_{2,3} = a_{3,2}$（A 正确）",
            "标数或组合计算：$a_{2,3} = \\binom{2+3}{2} = \\dfrac{5 \\times 4}{2 \\times 1} = 10$（D 正确），即 $a_{2,3} = a_{3,2} = 10$",
            "因此②的不定项答案为 A、B、D"
          ],
          "why": "子网格路径数只取决于向右步数与向上步数，平移不变且横纵对称。"
        },
        {
          "title": "第（2）问③：分段乘法原理求经过 $A_{2,1}$ 的路径数",
          "work": [
            "从 $A_{0,0}$ 经过 $A_{2,1}$ 到 $A_{4,4}$ 分两步完成：第一步 $A_{0,0} \\to A_{2,1}$ 有 $a_{2,1} = 3$ 条，第二步 $A_{2,1} \\to A_{4,4}$ 有 $a_{2,3} = a_{3,2} = 10$ 条",
            "由分步乘法计数原理，总线路条数为 $a_{2,1} \\cdot a_{3,2} = 3 \\times 10 = 30$ 条（A、C 均正确）",
            "因此③的不定项答案为 A、C"
          ],
          "why": "前半段每条路线都可与后半段任意一条路线自由衔接，故用乘法而非加法。"
        },
        {
          "title": "第（2）问④：逐项判别递推公式、数值与平方和恒等式",
          "work": [
            "判 A、B：到达 $A_{n,n}$ 的最后一步只能来自左邻点 $A_{n-1,n}$ 或下邻点 $A_{n,n-1}$，两类路径互不重叠且穷尽所有可能，故 $a_{n,n} = a_{n-1,n} + a_{n,n-1}$ 成立（A 正确），取 $n = 4$ 即得 $a_{4,4} = a_{3,4} + a_{4,3}$（B 正确）",
            "判 C：$a_{10,10} = \\binom{20}{10} = \\dfrac{20 \\times 19 \\times 18 \\times 17 \\times 16 \\times 15 \\times 14 \\times 13 \\times 12 \\times 11}{10 \\times 9 \\times 8 \\times 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1} = 184756 \\ne 184760$（看尾数也可快速判错：约分后为 $19 \\times 17 \\times 13 \\times 11 \\times 4 = 184756$，个位为 $6$ 而非 $0$！故 C 错误）",
            "判 D：从 $A_{0,0}$ 到 $A_{2n,2n}$ 每条路径总步数为 $4n$，走到第 $2n$ 步时，必经过对角线 $i + j = 2n$ 上的唯一格点 $A_{k, 2n-k}$（$k = 0, 1, \\cdots, 2n$）。前半段 $A_{0,0} \\to A_{k, 2n-k}$ 有 $a_{k, 2n-k}$ 条；后半段 $A_{k, 2n-k} \\to A_{2n,2n}$ 需向右 $2n - k$ 格、向上 $k$ 格，有 $a_{2n-k, k}$ 条。由对称性 $a_{2n-k, k} = a_{k, 2n-k}$，故经过点 $A_{k, 2n-k}$ 的路径恰有 $(a_{k, 2n-k})^{2}$ 条。对所有 $k$ 求和即得 $a_{2n,2n} = (a_{0,2n})^{2} + (a_{1,2n-1})^{2} + \\cdots + (a_{2n,0})^{2}$（D 正确！）",
            "综上，④的正确选项为 A、B、D"
          ],
          "why": "按中间斜线分类计数的“算两次”方法，不用任何高阶代数就能严密证明范德蒙德恒等式；判 C 时用尾数法 $19 \\times 17 \\times 13 \\times 11 \\times 4$ 末尾是 6，几秒就能排除 184760。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "④的正确选项为 A、B、D"
      ],
      "pitfalls": [
        "未注意济外数学压轴常考不定项选择，在①②③中只选了具体数值（如 3、10、30）而漏选等价的符号表达（$a_{2,1}$、$a_{3,2}$、$a_{2,3}$、$a_{2,1} \\cdot a_{3,2}$）。",
        "判 C 时怕算大数而乱猜，其实约去因子后只剩 $19 \\times 17 \\times 13 \\times 11 \\times 4$，不含因数 5，乘积末位绝不可能是 0，立刻识破 184760 为错项。"
      ],
      "summary": "格点路径四大工具：标数递推（左加下）、平移缩减（算横纵差）、乘法分段（过定点相乘）和斜线分类（证平方和恒等式）。"
    },
    "20": {
      "answer": "A",
      "knowledge": [
        {
          "name": "生活常识与校园周边实践活动匹配",
          "content": "济南外国语学校新校区紧邻华山历史文化湿地公园（华山湖片区）。解题时抓住题干核心兴趣词“长跑”，直接匹配属于长距离耐力跑步的体育活动。"
        }
      ],
      "keys": [
        {
          "q": "济小外喜欢长跑，他参加哪个活动合适",
          "m": "迷你马拉松属于典型的长跑耐力项目，与“喜欢长跑”直接对应。",
          "at": [
            [
              1,
              "长跑运动项目"
            ]
          ]
        }
      ],
      "idea": "提取题干中人物的兴趣偏好“喜欢长跑”，与选项活动性质一一匹配即可选出答案。",
      "steps": [
        {
          "title": "提取关键词并匹配对应活动",
          "work": [
            "题干明确说明济小外“喜欢长跑”，迷你马拉松（通常为 5 公里左右的环湖/环山长跑）属于典型的长跑运动项目",
            "与文化历史相关的活动侧重人文参观或知识竞赛，与长跑特长无关，因此参加迷你马拉松最合适，选 A"
          ],
          "why": "信息匹配类常识题紧扣题干唯一限定条件“长跑”即可快速锁定。"
        }
      ],
      "crux": 1,
      "end": [
        1,
        "选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "迷你马拉松是典型的长跑活动，最契合“喜欢长跑”的爱好。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "文化历史活动偏人文研学，与长跑运动需求不符。"
        }
      ],
      "pitfalls": [
        "切忌过度联想，此类以校园周边实景（华山湖）命名的暖场常识题直接紧扣关键词作答即可。"
      ],
      "summary": "情境常识题抓住核心需求词（如“长跑”）直接匹配对应活动类别。"
    },
    "21": {
      "answer": "B",
      "stemIssue": "按题面给出的数据（标准 $10^{\\circ}\\text{C} \\to 16^{\\circ}\\text{C}$，标准 $40^{\\circ}\\text{C} \\to 48^{\\circ}\\text{C}$，小语示数 $78^{\\circ}\\text{C}$）做精确线性换算，得到标准温度为 $10 + (78 - 16) \\times \\dfrac{30}{32} = 68.125^{\\circ}\\text{C}$，四舍五入最接近 B（$68^{\\circ}\\text{C}$）。若原考场末项示数为 $80^{\\circ}\\text{C}$，则 $10 + (80-16)\\times\\dfrac{30}{32} = 70^{\\circ}\\text{C}$ 恰为整数；按当前题面数据应选 B。",
      "knowledge": [
        {
          "name": "均匀刻度温度计的线性比例换算",
          "content": "只要温度计玻璃管内径均匀、液柱热胀冷缩均匀，不准确温度计的示数 $t$ 与标准真实温度 $T$ 之间就满足严格的一次线性比例关系：$\\dfrac{T - T_{1}}{T_{2} - T_{1}} = \\dfrac{t - t_{1}}{t_{2} - t_{1}}$，即每变化 1 格自制示数所对应的真实温度 $\\dfrac{T_{2} - T_{1}}{t_{2} - t_{1}}$ 是恒定不变的。"
        }
      ],
      "keys": [
        {
          "q": "标准温度计 $10^{\\circ}\\text{C}$ 时，小语温度计显示 $16^{\\circ}\\text{C}$；标准温度计 $40^{\\circ}\\text{C}$ 时，小语温度计显示 $48^{\\circ}\\text{C}$",
          "m": "真实温度升高 $40 - 10 = 30^{\\circ}\\text{C}$ 时，自制温度计升高 $48 - 16 = 32$ 格，每 1 格代表真实温度 $\\dfrac{30}{32} = \\dfrac{15}{16}^{\\circ}\\text{C}$。",
          "at": [
            [
              1,
              "$\\dfrac{30}{32} = \\dfrac{15}{16}^{\\circ}\\text{C}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "问小语温度计 $78^{\\circ}\\text{C}$ 时，标准温度计显示",
          "m": "计算 $78^{\\circ}\\text{C}$ 比 $16^{\\circ}\\text{C}$ 高出 62 格，乘以每格真实温度再加上基准 $10^{\\circ}\\text{C}$。"
        }
      ],
      "idea": "利用液柱均匀膨胀对应的线性比例关系，先求自制温度计每 1 格对应的实际摄氏度，再从基准点（标准 10℃ 对应自制 16℃）向上线性推算自制 78℃ 对应的标准温度。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 180\" width=\"424\" height=\"180\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><line x1=\"54\" y1=\"52\" x2=\"386\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"54\" y1=\"118\" x2=\"386\" y2=\"118\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"12\" y=\"56\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">标准</text><text x=\"12\" y=\"122\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#d97706\">小语</text><line x1=\"95.5\" y1=\"52\" x2=\"95.5\" y2=\"118\" stroke=\"#1e293b\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"95.5\" cy=\"52\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"95.5\" cy=\"118\" r=\"4\" fill=\"#1e293b\"/><text x=\"95.5\" y=\"40\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">10℃</text><text x=\"95.5\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">16℃</text><line x1=\"220.0\" y1=\"52\" x2=\"220.0\" y2=\"118\" stroke=\"#1e293b\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"220.0\" cy=\"52\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"220.0\" cy=\"118\" r=\"4\" fill=\"#1e293b\"/><text x=\"220.0\" y=\"40\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">40℃</text><text x=\"220.0\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">48℃</text><line x1=\"336.7\" y1=\"52\" x2=\"336.7\" y2=\"118\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><circle cx=\"336.7\" cy=\"52\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"336.7\" cy=\"118\" r=\"4\" fill=\"#dc2626\"/><text x=\"336.7\" y=\"40\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">68.125℃</text><text x=\"336.7\" y=\"138\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">78℃</text><text x=\"157.8\" y=\"70\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#2563eb\">ΔT = 30℃</text><text x=\"157.8\" y=\"110\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#d97706\">Δt = 32 格</text><text x=\"278.4\" y=\"110\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#dc2626\">+30 格 (共+62格)</text><text x=\"210\" y=\"164\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#0f766e\">线性比例：T = 10 + 62 × (30 / 32) = 68.125℃ ≈ 68℃（选 B）</text></svg>",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "上尺：标准温度计真实温度 T"
            },
            {
              "color": "#d97706",
              "style": "solid",
              "label": "下尺：小语自制温度计示数 t"
            }
          ],
          "caption": "双刻度尺线性对照：标准升高 30℃ 对应自制升高 32 格，按同比例换算自制 78℃ 对应标准 68.125℃。"
        }
      ],
      "steps": [
        {
          "title": "求自制温度计每 1 格代表的真实温度",
          "work": [
            "标准温度从 $10^{\\circ}\\text{C}$ 升至 $40^{\\circ}\\text{C}$，真实温差为 $\\Delta T = 40 - 10 = 30^{\\circ}\\text{C}$",
            "同期小语温度计从 $16^{\\circ}\\text{C}$ 升至 $48^{\\circ}\\text{C}$，示数变化了 $\\Delta t = 48 - 16 = 32$ 格",
            "因此小语温度计每 $1$ 格对应的实际温度为 $\\dfrac{30}{32} = \\dfrac{15}{16}^{\\circ}\\text{C}$"
          ],
          "why": "刻度均匀意味着分度值恒定，先求“1 格值多少真实温度”是最通用的物理校准法。"
        },
        {
          "title": "由基准点线性换算并选出最接近选项",
          "work": [
            "当小语温度计显示 $78^{\\circ}\\text{C}$ 时，相对基准示数 $16^{\\circ}\\text{C}$ 升高了 $78 - 16 = 62$ 格",
            "对应的标准温度为 $T = 10 + 62 \\times \\dfrac{15}{16} = 10 + \\dfrac{930}{16} = 10 + 58.125 = 68.125^{\\circ}\\text{C}$",
            "$68.125^{\\circ}\\text{C}$ 保留整数最接近 $68^{\\circ}\\text{C}$，故本题选 B"
          ],
          "why": "必须从对应的真实基准温度 10℃ 起算（千万不要从 0℃ 起算），并严格按精确计算结果取最接近选项。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "最接近 $68^{\\circ}\\text{C}$，故本题选 B"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "与精确值 $68.125^{\\circ}\\text{C}$ 相差 $2.125^{\\circ}\\text{C}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "线性比例精确解为 $68.125^{\\circ}\\text{C}$，与 $68^{\\circ}\\text{C}$ 仅差 $0.125^{\\circ}\\text{C}$，最为接近。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "只有当小语温度计示数为 $80^{\\circ}\\text{C}$ 时标准温度才恰好为 $70^{\\circ}\\text{C}$，题面为 $78^{\\circ}\\text{C}$ 时不等于 $70$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "这是误认为“小语总比标准多 $6^{\\circ}\\text{C}$”（即直接 $78 - 6 = 72$）而忽略刻度间距不准得到的错解。"
        }
      ],
      "pitfalls": [
        "误以为自制温度计只是整体平移了 $6^{\\circ}\\text{C}$（看见 $10 \\to 16$ 就直接用 $78 - 6 = 72$ 错选 D），没有检查 $40 \\to 48$ 已变成多 $8^{\\circ}\\text{C}$，说明刻度本身偏密！",
        "忘记加上基准真实温度 $10^{\\circ}\\text{C}$，只算出了温升 $58.125^{\\circ}\\text{C}$。"
      ],
      "summary": "不准温度计换算万能式：$T = T_{1} + (t - t_{1}) \\times \\dfrac{T_{2} - T_{1}}{t_{2} - t_{1}}$，切忌用简单加减固定差值代替比例换算。"
    },
    "22": {
      "answer": "A",
      "knowledge": [
        {
          "name": "杠杆平衡条件与力矩省力原理",
          "content": "由杠杆平衡条件 $F_{1}l_{1} = F_{2}l_{2}$ 可知，在重物重力 $F_{2} = G$ 不变的情况下，重物重心离身体支点越近，阻力臂 $l_{2}$ 越小，产生的向后拉扯身体的力矩 $G \\cdot l_{2}$ 就越小，人体肩背肌肉维持平衡所需的拉力 $F_{1}$ 越小，背起来就越省力。"
        }
      ],
      "keys": [
        {
          "q": "书包有三层，分别是内层、中层和外层",
          "m": "按背负时人体朝向，贴近背部的“内层”对应书包的“前部”，远离背部的“外层”对应书包的“后部”。",
          "at": [
            [
              1,
              "贴近背部的内层（即书包前部）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "把水杯放到哪一层背负最省力",
          "m": "比较水杯放在三层时到人体脊柱支点的水平阻力臂大小。"
        }
      ],
      "idea": "先理清书包“内层 = 贴背前部、外层 = 远背后部”的方位对应，再以人体腰背脊柱为支点建立杠杆模型，比较阻力臂长短得出最省力位置。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 476 192\" width=\"476\" height=\"192\" style=\"background:#ffffff;border-radius:8px;max-width:100%;height:auto\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/><defs><marker id=\"zpjn26_q22_r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto\"><path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"#dc2626\"/></marker><marker id=\"zpjn26_q22_g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5.5\" markerHeight=\"5.5\" orient=\"auto\"><path d=\"M 0 1.2 L 9 5 L 0 8.8 z\" fill=\"#0f766e\"/></marker></defs><circle cx=\"88\" cy=\"36\" r=\"16\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.8\"/><rect x=\"70\" y=\"56\" width=\"38\" height=\"96\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"1.8\"/><text x=\"89\" y=\"106\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#334155\">背部</text><text x=\"89\" y=\"122\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10.5\" fill=\"#475569\">支点轴</text><line x1=\"108\" y1=\"54\" x2=\"108\" y2=\"178\" stroke=\"#1e293b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><circle cx=\"108\" cy=\"70\" r=\"3.5\" fill=\"#1e293b\"/><rect x=\"112\" y=\"64\" width=\"32\" height=\"78\" fill=\"#ccfbf1\" stroke=\"#0f766e\" stroke-width=\"1.6\"/><rect x=\"144\" y=\"64\" width=\"32\" height=\"78\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"1.4\"/><rect x=\"176\" y=\"64\" width=\"32\" height=\"78\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><text x=\"128\" y=\"82\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f766e\">内层</text><text x=\"128\" y=\"96\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#0f766e\">(前部)</text><text x=\"160\" y=\"82\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" fill=\"#475569\">中层</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#475569\">(中部)</text><text x=\"192\" y=\"82\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">外层</text><text x=\"192\" y=\"96\" text-anchor=\"middle\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"10\" fill=\"#dc2626\">(后部)</text><rect x=\"121\" y=\"106\" width=\"14\" height=\"28\" rx=\"2\" fill=\"#0f766e\"/><line x1=\"128\" y1=\"134\" x2=\"128\" y2=\"164\" stroke=\"#0f766e\" stroke-width=\"1.8\" marker-end=\"url(#zpjn26_q22_g)\"/><text x=\"128\" y=\"176\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#0f766e\">G</text><rect x=\"185\" y=\"106\" width=\"14\" height=\"28\" rx=\"2\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><line x1=\"192\" y1=\"134\" x2=\"192\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.8\" marker-end=\"url(#zpjn26_q22_r)\"/><text x=\"192\" y=\"176\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#dc2626\">G</text><line x1=\"108\" y1=\"154\" x2=\"128\" y2=\"154\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"118\" y=\"150\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"10.5\" fill=\"#0f766e\">l₁</text><line x1=\"108\" y1=\"168\" x2=\"192\" y2=\"168\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><text x=\"155\" y=\"164\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"10.5\" fill=\"#dc2626\">l₂（力臂大得多）</text><text x=\"234\" y=\"80\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#0f766e\">内层（前部）最贴近背部：</text><text x=\"234\" y=\"104\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#1e293b\">阻力臂 l₁ 最小 → 后仰力矩 G·l₁ 最小</text><text x=\"234\" y=\"128\" font-family=\"Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#1e293b\">肩背平衡所需拉力最小 → 背负最省力</text></svg>",
          "legend": [
            {
              "color": "#0f766e",
              "style": "solid",
              "label": "水杯放内层（前部）：阻力臂 l₁ 最小，最省力"
            },
            {
              "color": "#dc2626",
              "style": "dash",
              "label": "水杯放外层（后部）：阻力臂 l₂ 最大，最费力"
            }
          ],
          "caption": "背书包侧面杠杆受力示意图：重物越贴近背部，向后拉扯人体的力矩越小。"
        }
      ],
      "steps": [
        {
          "title": "明确书包内、中、外层与前、中、后部的对应关系",
          "work": [
            "双肩背负书包时，面向前方：书包紧贴后背的一侧为贴近背部的内层（即书包前部），中间隔层为中部，最远离身体的一侧为外层（即书包后部）"
          ],
          "why": "选项表述从“内/中/外层”切换为“前/中/后部”，先准确对应方位才能避免选反。"
        },
        {
          "title": "用杠杆力矩平衡比较省力程度",
          "work": [
            "水杯较重，其重力 $G$ 产生使身体向后倾倒的阻力矩 $M = G \\cdot l$",
            "把水杯放在贴近背部的内层（前部）时，水杯重心离人体脊柱支点的水平距离（阻力臂 $l$）最小，阻力矩 $G \\cdot l$ 最小",
            "因此肩背部肌肉只需施加最小的平衡力，身体也不易被迫前倾驼背，背负最省力，选 A"
          ],
          "why": "这与日常整理书包“重书贴背放、轻物放外层”的科学原则完全一致。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "背负最省力，选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "前部即紧贴背部的内层，阻力臂最短、后仰力矩最小，背负最省力。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "中部阻力臂大于贴背前部，不如内层省力。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "后部即最远离背部的外层，阻力臂最大，最容易把人往后拉扯，最费力。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "前部（贴背内层）已精准对应水杯重心最靠近脊柱支点、阻力臂最短的最省力位置，故 A 项正确，无需选“以上都不是”。"
        }
      ],
      "pitfalls": [
        "生活里常把书包朝外有拉链的那一面习惯叫“正面/前面”，容易把“前部”和“后部”搞反！按人行走的方向，书包贴着背的一侧在前面（前部/内层），背离人体的外侧在后面（后部/外层）。"
      ],
      "summary": "重物越靠近支点，阻力臂越短越省力；整理书包时大而重的书本和水杯都应放在紧贴背部的内层（前部）。"
    },
    "23": {
      "answer": "ABD",
      "knowledge": [
        {
          "name": "万有引力的核心物理作用",
          "content": "①地球对地表物体的万有引力是重力产生的主要原因，失去万有引力则物体完全失重；②万有引力为月球绕地球公转提供所需的向心力；③地球引力束缚住周围气体分子，使地球得以保有大气层；④水往低处流依靠的是重力（万有引力），没有引力则水会四散漂浮而不会流向地势低处。"
        }
      ],
      "keys": [
        {
          "q": "如果地球没有万有引力，将会发生",
          "m": "逐一检验每个现象是否依赖地球引力提供重力、向心力或气体束缚力。",
          "at": [
            [
              1,
              "物体不再受到地球重力"
            ]
          ]
        }
      ],
      "idea": "依据“重力源于地球引力、月球绕地公转靠引力提供向心力、大气层靠引力束缚、水往低处流靠重力驱动”四条原理，逐项判断真伪。",
      "steps": [
        {
          "title": "逐项分析无地球万有引力后的物理后果",
          "work": [
            "分析 A：失去地球万有引力后，地表物体不再受到地球重力（处于完全失重状态），人只需施加极小的力就能使火车向上加速离开地面，因此可以轻松“举起”火车（A 正确）",
            "分析 B：月球之所以沿轨道绕地球旋转，是因为地球对月球的万有引力提供了向心力；没有引力，月球将因惯性沿切线方向飞离地球（B 正确）",
            "分析 C：黄河水自西向东流向东海，是因为地势西高东低，水在重力作用下向低处流动；失去万有引力后河水不再受向下重力，将飘浮散逸到空中，不会再流向东海（C 错误）",
            "分析 D：地球大气层依靠地球引力才被牢牢吸附在地表附近；没有万有引力，空气分子会不断向宇宙空间热运动逃逸，地球将失去大气层（D 正确）"
          ],
          "why": "紧扣万有引力的四大日常与天文表现，可以清晰区分哪些现象会消失、哪些会发生。"
        },
        {
          "title": "汇总正确选项",
          "work": [
            "综上，如果地球没有万有引力，A、B、D 均会发生，C 不会发生，故本题选 ABD"
          ],
          "why": "本题为多项选择题，三个正确现象缺一不可。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "故本题选 ABD"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "无重力后火车不再压向地面，极小的力即可使其抬起离开地面。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "月球失去向心力后将按牛顿第一定律沿切线飞离，不再绕地公转。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "水往低处流完全依赖重力，没有万有引力黄河水不会流向东海。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "气体分子失去地球引力束缚后会迅速逃逸到太空中，大气层不复存在。"
        }
      ],
      "pitfalls": [
        "受“火车质量还是很大，惯性也很大”干扰而误以为 A 不对：注意“举起”对抗的是重力，失重时虽不能瞬间高速抛飞火车，但确实只需极小的推力就能很轻松地让火车缓缓离地升起。",
        "粗心把多选题当成单选题，只选了 B 或 D 导致漏选。"
      ],
      "summary": "判断“没有重力/万有引力会怎样”：一切依赖下坠、压紧、束缚和公转的现象（水流、大气、月球公转、物体的沉重感）都将消失。"
    },
    "24": {
      "answer": "依次呈：绿色、黑色、黑色、黑色、黑色、绿色（仅白色和绿色衣服呈绿色，其余黄色、红色、蓝色、黑色衣服均呈黑色）。",
      "knowledge": [
        {
          "name": "不透明物体的颜色规律",
          "content": "①不透明物体的颜色由它反射的色光决定：绿色物体只反射绿光，吸收其他色光；红色、蓝色物体只分别反射红光、蓝光；②白色物体能反射所有色光，因此照什么单色光就呈什么颜色；③黑色物体吸收所有色光，在任何光下都呈黑色。④按初中物理纯单色光模型，纯黄色物体只反射黄光，吸收绿光，故在纯绿光下呈黑色。"
        }
      ],
      "keys": [
        {
          "q": "白色、黄色、红色、蓝色、黑色、绿色），照射绿光",
          "m": "逐一检查每种颜色的不透明布料能否反射绿光：能反射绿光就显绿色，不能反射绿光（全吸收）就显黑色。",
          "at": [
            [
              1,
              "白色衣服反射所有色光"
            ]
          ]
        },
        {
          "goal": true,
          "q": "从观众视角看衣服分别是什么颜色",
          "m": "按题目所列 6 种颜色顺序一一写出对应呈现颜色。"
        }
      ],
      "idea": "按照中学物理“不透明物体只反射与其自身颜色相同的单色光、白色全反射、黑色全吸收”的核心规律，依次判断六种颜色的衣服在纯绿光照射下是否有光反射进观众眼睛。",
      "steps": [
        {
          "title": "逐一判断六种颜色衣服对绿光的反射情况",
          "work": [
            "白色衣服：白色衣服反射所有色光，绿光照上去被反射进人眼 → 呈绿色",
            "绿色衣服：绿色衣服专门反射绿光 → 呈绿色",
            "红色衣服：只反射红光、吸收绿光，无光反射进人眼 → 呈黑色",
            "蓝色衣服：只反射蓝光、吸收绿光，无光反射进人眼 → 呈黑色",
            "黑色衣服：吸收所有色光，无光反射进人眼 → 呈黑色",
            "黄色衣服：在中学物理单色光考点中，纯黄色不透明物体只反射黄光、吸收绿光 → 呈黑色"
          ],
          "why": "没有反射光进入观众眼睛时，人眼感知到的颜色就是黑色。"
        },
        {
          "title": "按题干顺序整理规范答案并补充光学拓展",
          "work": [
            "按题干“白、黄、红、蓝、黑、绿”的顺序，观众看到的衣服颜色依次为：绿色、黑色、黑色、黑色、黑色、绿色",
            "拓展说明：若现实生活中的黄色染料是通过“同时反射红光和绿光（光的三原色红 + 绿 = 黄）”显黄的宽谱颜料，在绿光下会反射绿光呈暗绿色；但在小升初及初中物理光学标准考查中，默认单色反射模型，黄色在纯绿光下按黑色作答"
          ],
          "why": "既给出考试标准答案，又点明现实光谱与理想模型的差异，建立严谨科学观。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "绿色、黑色、黑色、黑色、黑色、绿色"
      ],
      "pitfalls": [
        "最容易把美术颜料混色（“黄 + 蓝 = 绿”）与光学反射混淆，误以为绿光照在蓝衣服或黄衣服上会“混出”别的颜色！牢记：单色绿光照射下，任何不透明物体只可能呈现“绿色”或“黑色”，绝不可能变出红、黄、蓝等其他颜色。"
      ],
      "summary": "单色光照射不透明物体口诀：“白随光色，同色显本色，黑与异色全变黑。”"
    },
    "25": {
      "answer": "可怜身上衣正单，心忧炭贱愿天寒。",
      "knowledge": [
        {
          "name": "白居易《卖炭翁》人物心理描写",
          "content": "《卖炭翁》是唐代诗人白居易《新乐府》组诗名篇，通过卖炭老人辛勤烧炭却被宫使低价强夺的悲惨遭遇，深刻揭露了中唐“宫市”的掠夺本质。“可怜身上衣正单，心忧炭贱愿天寒”是千古传诵的反常矛盾心理描写名句。"
        }
      ],
      "keys": [
        {
          "q": "体现卖炭翁矛盾心理的句子",
          "m": "抓住“矛盾”二字：穿得极单薄本应盼暖，却为生计反盼天寒。",
          "at": [
            [
              1,
              "穿得单薄破衣"
            ]
          ]
        }
      ],
      "idea": "回顾白居易《卖炭翁》全文，精准定位把衣着单薄的生理寒冷与忧虑炭价的生存渴望并置对比的心理名句。",
      "steps": [
        {
          "title": "精准默写并赏析矛盾心理",
          "work": [
            "原诗名句为：可怜身上衣正单，心忧炭贱愿天寒",
            "矛盾内核解析：老人穿得单薄破衣，按照人之常情理应盼望天气暖和；然而为了卖炭换取糊口衣食，他害怕天暖炭价下跌，竟违背身体本能地盼望天气更加寒冷",
            "这种极度反常的矛盾心理，把底层劳动者在饥寒交迫中挣扎求生的悲苦推向极致"
          ],
          "why": "默写时务必注意字形准确：“怜”“忧”“贱”“愿”均不可写错别字。"
        }
      ],
      "crux": 1,
      "end": [
        1,
        "可怜身上衣正单，心忧炭贱愿天寒"
      ],
      "pitfalls": [
        "误写成肖像描写句“满面尘灰烟火色，两鬓苍苍十指黑”——那一句写的是外貌沧桑，而非“矛盾心理”。",
        "易错字提醒：“心忧炭贱愿天寒”中的“贱”易误写为“钱”或“浅”，“愿”易误写为“怨”。"
      ],
      "summary": "默写理解性诗句要紧扣题眼（本题为“矛盾心理”），做到诗意对应准确、字形零失误。"
    },
    "26": {
      "answer": "C",
      "knowledge": [
        {
          "name": "中外儿童文学经典人物形象对比",
          "content": "①《长袜子皮皮》（瑞典·阿斯特丽德·林格伦）：皮皮天真率真、奇思妙想不断、爱打破刻板规矩，同时极其善良、慷慨、富有正义感；②《窗边的小豆豆》（日本·黑柳彻子）：小豆豆同样天真活泼、充满无穷好奇心、不适应刻板常规却心灵纯真善良；③《小兵张嘎》中的嘎子机智勇敢、带点倔强顽皮，核心底色是抗日战火中的爱国成长；④《鲁滨逊漂流记》中的鲁滨逊是理性务实、坚毅果敢的成年航海冒险者。"
        }
      ],
      "keys": [
        {
          "q": "跟《长袜子皮皮》主人公皮皮一样性格的人物",
          "m": "抓住皮皮“童真自由、天马行空、不拘常规、纯真善良”的核心特质，在三个人物中筛选最契合者。",
          "at": [
            [
              1,
              "天真烂漫、好奇心强、不拘传统束缚又纯真善良"
            ]
          ]
        }
      ],
      "idea": "先提炼皮皮的核心性格标签，再逐一对照嘎子、鲁滨逊与小豆豆的人物底色和成长语境，找出精神气质最相通的一位。",
      "steps": [
        {
          "title": "提炼皮皮与备选人物的核心性格特质",
          "work": [
            "《长袜子皮皮》中的皮皮：充满童真想象力、率性自由、敢于打破成人世界的呆板常规，内心纯真善良、乐于助人",
            "《窗边的小豆豆》中的小豆豆：天真烂漫、好奇心强、不拘传统束缚又纯真善良，在尊重儿童天性的巴学园中快乐成长，与皮皮的“童真自由、率真善良”高度一致"
          ],
          "why": "两部作品都是世界儿童文学中歌颂“尊重孩子天性与自由童心”的代表作。"
        },
        {
          "title": "对比排除 A、B 两项",
          "work": [
            "嘎子（A）的核心底色是抗日战争背景下的机智勇敢与家国担当；鲁滨逊（B）是理性沉稳、善于规划与改造环境的成年人，二者与皮皮奇思妙想、自由童真的气质差距较大",
            "因此性格最相似的人物是《窗边的小豆豆》里的小豆豆，选 C"
          ],
          "why": "区分“童真不拘常规的孩童形象”与“战火少年/成人求生者”即可准确作答。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "嘎子突出的是抗战少年的机智勇敢与爱国情怀，与皮皮奇幻率真的童趣性格不同。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "鲁滨逊属于沉稳理性、吃苦耐劳的成年冒险实干家，与皮皮天马行空的孩童性格差异很大。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "小豆豆与皮皮一样天真活泼、充满好奇心、不拘刻板规矩且内心纯真善良，最为相似。"
        }
      ],
      "pitfalls": [
        "仅因为皮皮和嘎子都“调皮”就误选 A：皮皮的“不守规矩”源于纯真童心与自由想象，更贴近小豆豆在课堂上看宣传艺人、打开关上桌盖的童真行为，而非嘎子的抗战机敏。"
      ],
      "summary": "名著人物对比题既要看表面行为（是否活泼顽皮），更要抓住人物所处的作品主题与核心性格底色。"
    },
    "27": {
      "answer": "示例：①白居易《观刈麦》“足蒸暑土气，背灼炎天光”；②李绅《悯农（其二）》“锄禾日当午，汗滴禾下土”；③梅尧臣《陶者》“陶尽门前土，屋上无片瓦”；④张俞《蚕妇》“遍身罗绮者，不是养蚕人”。",
      "stemIssue": "原诗出自唐代白居易《卖炭翁》，原句顺序为“满面尘灰烟火色，两鬓苍苍十指黑”；原考场题为结合选项辨析同类意境诗句，整理版保留了开放积累问答形式，掌握以下高匹配经典名句即可轻松应对同类选择或简答。",
      "knowledge": [
        {
          "name": "悯农咏劳诗的意象与情感共性",
          "content": "“满面尘灰烟火色，两鬓苍苍十指黑”通过外貌特写（满脸烟灰、两鬓斑白、十指乌黑），生动刻画了卖炭老人常年繁重劳作留下的沧桑印记，表达诗人对底层劳动者艰辛生活的深切同情。同类意境诗句多以白描细节刻画劳动者的艰苦劳作与贫苦处境。"
        }
      ],
      "keys": [
        {
          "q": "“满面尘灰烟火色，两鬓苍苍十指黑”意境相似的诗句",
          "m": "紧扣“底层劳动者外貌/劳作艰辛 + 深切同情”两大核心意境维度进行诗句联想与匹配。",
          "at": [
            [
              1,
              "底层劳动者常年劳作的艰辛与苍老"
            ]
          ]
        }
      ],
      "idea": "先拆解原句的画面与情感核心（白描劳作印记、表现劳动艰辛、饱含同情），再从小学至初中必背悯农咏劳诗篇中精选意境高度契合的代表名句并说明对应点。",
      "steps": [
        {
          "title": "把握原句核心意境",
          "work": [
            "“满面尘灰烟火色，两鬓苍苍十指黑”出自白居易《卖炭翁》，抓住“尘灰”“烟火色”“苍苍”“十指黑”等视觉细节，凝练呈现了底层劳动者常年劳作的艰辛与苍老，蕴含诗人深厚的悲悯同情"
          ],
          "why": "找“意境相似”的诗句，关键是画面基调（艰苦劳作）与情感倾向（同情劳动人民）双重吻合。"
        },
        {
          "title": "举出意境高度相似的经典诗句并说明理由",
          "work": [
            "①白居易《观刈麦》：“足蒸暑土气，背灼炎天光”（同为白居易讽谕诗，从脚底暑气与烈日炙背的细节刻画农人收麦的极度辛劳）",
            "②李绅《悯农（其二）》：“锄禾日当午，汗滴禾下土”（白描烈日下农夫挥汗劳作的画面，歌颂辛勤并寄寓同情）",
            "③梅尧臣《陶者》：“陶尽门前土，屋上无片瓦。十指不沾泥，鳞鳞居大厦”（以“十指”对比烧瓦工的辛劳与贫寒，与《卖炭翁》的“十指黑”意象和批判精神高度共鸣）",
            "④张俞《蚕妇》：“昨日入城市，归来泪满巾。遍身罗绮者，不是养蚕人”（同样反映辛勤劳动者自身贫困、成果反被他人享用的社会现实）"
          ],
          "why": "四组诗句均为小升初及初中语文高频考点，既可直接写背，也能在选择题中快速识别匹配项。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "白居易《观刈麦》：“足蒸暑土气，背灼炎天光”"
      ],
      "pitfalls": [
        "误选仅写田园闲适风光（如“采菊东篱下”“绿树村边合”）的诗句——田园隐逸诗抒发的是恬淡闲适，与《卖炭翁》沉重悲悯的劳动艰辛意境截然不同。"
      ],
      "summary": "古诗意境匹配先定“画面 + 情感”双坐标：《卖炭翁》属“劳动艰辛 + 社会同情”，精准对接《观刈麦》《悯农》《陶者》《蚕妇》等悯农咏劳名篇。"
    },
    "28": {
      "answer": "A",
      "knowledge": [
        {
          "name": "形式逻辑：矛盾关系与反对关系",
          "content": "①矛盾关系（非黑即白）：两个判断既不能同时为真，也不能同时为假，没有第三种中间情况（如“开着”与“关着”、“生”与“死”、“及格”与“不及格”）；②反对关系：两个判断不能同时为真，但可以同时为假，存在第三种可能（如“最喜欢绿色”与“最喜欢红色”、“全班都及格”与“全班都不及格”）。"
        }
      ],
      "keys": [
        {
          "q": "矛盾关系非黑即白，反对关系不可同时真，但可以同时假",
          "m": "检验一个选项是不是反对关系，只需连问两句：①能同时为真吗？（必须不能）②能同时为假吗？（必须能找到第三种情况！）",
          "at": [
            [
              1,
              "不可同时真，但可以同时假"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列选项哪个是正确的",
          "m": "分别用“能否找到第三种状态”检验选项 A 和选项 B。"
        }
      ],
      "idea": "紧扣题干给出的定义，用“是否允许第三种可能（即能否同时为假）”作为试金石，分别检验选项 A 和 B。",
      "steps": [
        {
          "title": "检验选项 A 是否属于反对关系",
          "work": [
            "“小美最喜欢绿色”与“小美最喜欢红色”：“最喜欢”具有唯一性，两者不可能同时为真",
            "但是两者可以同时为假——例如小美最喜欢蓝色、黄色或紫色，此时两句话都是假的",
            "满足“不可同时真，但可以同时假”，因此属于反对关系，A 项判断正确"
          ],
          "why": "颜色有无数种，绿色和红色之外存在大量第三选项，所以不是非黑即白。"
        },
        {
          "title": "检验选项 B 并指出其概念混淆",
          "work": [
            "对同一盏电灯的亮灭状态而言，“电灯开着”与“电灯关着”既不可能同时为真，也不可能同时为假（非开即关，不存在第三种状态）",
            "因此“电灯开着”与“电灯关着”属于矛盾关系（非黑即白），而不是反对关系，B 项错误",
            "综上，本题选 A"
          ],
          "why": "把非此即彼的矛盾关系错贴上“反对关系”标签，是逻辑辨析题最经典的设错方式。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "本题选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "“最喜欢绿”和“最喜欢红”不能同真，但可同假（如最喜欢蓝），确属反对关系。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "同一盏电灯“开着”与“关着”非此即彼、不可同假，属于矛盾关系而非反对关系。"
        }
      ],
      "pitfalls": [
        "日常口语里常把一切对着干的词都叫“反义/反对”，做逻辑题时必须严格按题干定义区分：有中间地带/第三种可能才是反对关系，非黑即白是矛盾关系。"
      ],
      "summary": "速判矛盾关系与反对关系：想一想有没有“第三种情况”——没有就是矛盾关系，有就是反对关系。"
    },
    "29": {
      "answer": "①情节结构：将全书推向高潮，照应前文墓地谋杀案线索，引出发现逃犯印江·乔、锁洞使其殒命及重返山洞寻获宝藏的结局；②人物塑造：凸显汤姆在生死绝境中沉着机智、勇敢细心与勇于担当的蜕变成长；③人物关系：深化汤姆与贝基的情谊，赢得撒切尔法官和镇上大人的尊重认可；④主题深化：歌颂勇气、善良与互助精神，完成善恶有报的道德收束。",
      "knowledge": [
        {
          "name": "名著核心情节的作用分析四维模型",
          "content": "分析长篇小说中某一关键情节对整部书的作用，可按四个标准维度分层作答：①情节结构（推向高潮、设置悬念、照应伏笔、引出结局）；②人物塑造（展现性格闪光点或推动人物成长蜕变）；③人物关系（情感升华、化解偏见）；④主题思想（深化主旨与价值导向）。"
        }
      ],
      "keys": [
        {
          "q": "汤姆和贝基在山洞历险对于整部书的作用",
          "m": "从情节结构、人物成长、人物关系与全书主题四个维度全面分层阐述，确保踩中所有采分点。",
          "at": [
            [
              1,
              "情节结构上"
            ],
            [
              2,
              "人物塑造上"
            ],
            [
              3,
              "人物关系与社会评价上"
            ],
            [
              4,
              "主题深化上"
            ]
          ]
        }
      ],
      "idea": "结合《汤姆·索亚历险记》中汤姆与贝基在麦克道格尔山洞迷路、偶遇印江·乔、用风筝线探路脱险并最终寻宝的完整脉络，从情节、人物、关系、主题四个维度分点作答。",
      "steps": [
        {
          "title": "维度一：情节结构作用（高潮、照应与收束）",
          "work": [
            "情节结构上：山洞迷路与偶遇凶手印江·乔把全书的悬念和紧张气氛推向最高潮",
            "它直接照应前文墓地谋杀案与鬼屋藏宝的伏笔，又自然引出后文撒切尔法官封锁山洞、印江·乔饿死洞中以及汤姆带哈克重返山洞挖出巨额宝藏的圆满结局，是串联全书多条线索的关键枢纽"
          ],
          "why": "紧扣“前后勾连 + 全书高潮”作答，能精准命中阅读题结构分。"
        },
        {
          "title": "维度二：人物塑造作用（形象蜕变与成长）",
          "work": [
            "人物塑造上：在缺粮断烛的绝境中，平日调皮贪玩的汤姆把最后一块蛋糕留给贝基，不断鼓励安慰绝望的贝基，并用风筝线拴在岩石上仔细探路最终找到出口",
            "这一历险立体展现了汤姆的沉着、机智、细心、勇敢与牺牲担当，标志着他从爱恶作剧的顽童成长为有责任感的小小男子汉"
          ],
          "why": "答人物作用时务必点出“把蛋糕留给贝基、风筝线探路”等原著具体细节，避免空泛贴标签。"
        },
        {
          "title": "维度三：人物关系与评价转变",
          "work": [
            "人物关系与社会评价上：患难与共深化了汤姆与贝基之间纯真深厚的友谊",
            "同时也彻底扭转了撒切尔法官、波莉姨妈及镇上大人长期以来把汤姆视作“淘气惹祸精”的刻板偏见，让他赢得全镇的敬佩与赞誉"
          ],
          "why": "体现主角与周围成人世界的和解，是成长小说的重要标志。"
        },
        {
          "title": "维度四：主题思想升华",
          "work": [
            "主题深化上：借这场惊心动魄的历险，热情歌颂了少年的勇气、智慧、纯真善良与互助精神",
            "同时让作恶多端的印江·乔困死黑暗山洞、勇敢正直的汤姆收获荣誉与财富，实现了善恶分明的道德收束"
          ],
          "why": "把具体冒险上升到整部书的成长主题与善恶观，使答案完整丰满。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "善恶分明的道德收束"
      ],
      "pitfalls": [
        "只答“表现了汤姆的勇敢机智”这一句话，漏掉了“照应印江·乔线索与寻宝结局”的结构作用，以及“推动汤姆成长蜕变、改变大人看法”的深层作用，导致简答题失分过半。"
      ],
      "summary": "名著情节作用题牢记“情节—人物—关系—主题”四维模板，再填入 1～2 个原著核心细节（风筝线探路、让蛋糕、遇印江·乔、寻宝），即可稳拿高分。"
    }
  }
};
