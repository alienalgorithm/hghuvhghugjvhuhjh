/* 2026年山东省实验中学九年级综合评价强基自主招生数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-sdshiyan-qiangji-2026"] = {
  "q": {
    "1": {
      "answer": "$\\dfrac{1}{2}$",
      "knowledge": [
        {
          "name": "绝对值的性质与零点分段法",
          "content": "当 $a\\ge 0$ 时 $|a|=a$，当 $a<0$ 时 $|a|=-a$。式子里有多个绝对值时，先令每个绝对值里面的式子等于 $0$，找出分界点，把自变量 $x$ 分成几段分别去掉绝对值符号。"
        },
        {
          "name": "一次函数的增减性",
          "content": "对于一次函数 $y=kx+b$（$k\\ne 0$），当 $k>0$ 时，$y$ 随 $x$ 的增大而增大；当 $k<0$ 时，$y$ 随 $x$ 的增大而减小。判断每一段上函数值的变化趋势并找最小值时用。"
        }
      ],
      "keys": [
        {
          "q": "$f(x)=|x-1|+|2x-3|$",
          "m": "$f(x)$ 表示自变量为 $x$ 时的函数值（相当于 $y$）；式子里有两个绝对值，先找让 $x-1=0$ 和 $2x-3=0$ 的分界点。",
          "at": [
            [
              1,
              "令 $x-1=0$，得 $x=1$；令 $2x-3=0$，得 $x=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "最小值",
          "m": "把三段上的函数值变化都写出来，找出整个函数取到的最小数值。"
        }
      ],
      "idea": "先求出两个绝对值的分界点 $x=1$ 和 $x=\\dfrac{3}{2}$，分三段去掉绝对值符号，再分别用一次函数的增减性比较各段的大小。",
      "steps": [
        {
          "title": "找出去掉绝对值的两个分界点",
          "work": [
            "令 $x-1=0$，得 $x=1$；令 $2x-3=0$，得 $x=\\dfrac{3}{2}$",
            "用 $x=1$（图中蓝色虚线对应的横坐标）和 $x=\\dfrac{3}{2}$（图中红色虚线对应的横坐标）把 $x$ 分成 $x<1$、$1\\le x\\le\\dfrac{3}{2}$、$x>\\dfrac{3}{2}$ 三段"
          ],
          "why": "绝对值里面的式子是正还是负，正好在等于 $0$ 的地方发生改变。"
        },
        {
          "title": "分三段去掉绝对值，并判断每一段的增减性",
          "work": [
            "① 当 $x<1$ 时，$x-1<0$，$2x-3<0$",
            "$f(x)=-(x-1)-(2x-3)=-x+1-2x+3=-3x+4$（负数的绝对值等于相反数）",
            "$\\because -3<0$，$\\therefore$ 当 $x<1$ 时，$f(x)$ 随 $x$ 的增大而减小（一次函数 $y=kx+b$ 中 $k<0$ 时 $y$ 随 $x$ 增大而减小）",
            "$\\therefore$ 当 $x<1$ 时，$f(x)>-3\\times 1+4=1$（$f(x)$ 随 $x$ 增大而减小，故 $x<1$ 时的值大于 $x=1$ 时的值）",
            "② 当 $1\\le x\\le\\dfrac{3}{2}$ 时，$x-1\\ge 0$，$2x-3\\le 0$",
            "$f(x)=(x-1)-(2x-3)=x-1-2x+3=-x+2$（非负数的绝对值是本身，非正数的绝对值是相反数）",
            "$\\because -1<0$，$\\therefore$ 在 $1\\le x\\le\\dfrac{3}{2}$ 内，$f(x)$ 随 $x$ 的增大而减小",
            "$\\therefore$ 在 $1\\le x\\le\\dfrac{3}{2}$ 内，当 $x=\\dfrac{3}{2}$ 时 $f(x)$ 取得最小值，$f\\left(\\dfrac{3}{2}\\right)=-\\dfrac{3}{2}+2=\\dfrac{1}{2}$；当 $x=1$ 时 $f(1)=-1+2=1$",
            "③ 当 $x>\\dfrac{3}{2}$ 时，$x-1>0$，$2x-3>0$",
            "$f(x)=(x-1)+(2x-3)=3x-4$（正数的绝对值等于本身）",
            "$\\because 3>0$，$\\therefore$ 当 $x>\\dfrac{3}{2}$ 时，$f(x)$ 随 $x$ 的增大而增大（一次函数 $y=kx+b$ 中 $k>0$ 时 $y$ 随 $x$ 增大而增大）",
            "$\\therefore$ 当 $x>\\dfrac{3}{2}$ 时，$f(x)>3\\times\\dfrac{3}{2}-4=\\dfrac{1}{2}$（$f(x)$ 随 $x$ 增大而增大，故 $x>\\dfrac{3}{2}$ 时的值大于 $x=\\dfrac{3}{2}$ 时的值）"
          ],
          "why": "在每一段内，两个绝对值里的正负号都固定了，就能化成一次函数看大小。"
        },
        {
          "title": "比较三段结果，写出最小值",
          "work": [
            "综合三段可知：当 $x<1$ 时 $f(x)>1$；当 $1\\le x\\le\\dfrac{3}{2}$ 时 $\\dfrac{1}{2}\\le f(x)\\le 1$；当 $x>\\dfrac{3}{2}$ 时 $f(x)>\\dfrac{1}{2}$",
            "图象在红色点 $\\left(\\dfrac{3}{2},\\dfrac{1}{2}\\right)$ 处达到最低位置",
            "$\\therefore$ 函数 $f(x)$ 的最小值为 $\\dfrac{1}{2}$（当 $x=\\dfrac{3}{2}$ 时取得）"
          ],
          "why": "三段合起来覆盖了所有实数 $x$，其中最小的数就是整个函数的最小值。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 函数 $f(x)$ 的最小值为 $\\dfrac{1}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 396.26\"><line x1=\"26\" y1=\"328.71\" x2=\"394\" y2=\"328.71\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"73.48\" y1=\"370.26\" x2=\"73.48\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,328.71 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M73.48,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"192.19\" y1=\"328.71\" x2=\"192.19\" y2=\"210\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.55\" y1=\"328.71\" x2=\"251.55\" y2=\"269.35\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.48\" y1=\"210\" x2=\"192.19\" y2=\"210\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.48\" y1=\"269.35\" x2=\"251.55\" y2=\"269.35\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"138.77\" y1=\"49.74\" x2=\"192.19\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.19\" y1=\"210\" x2=\"251.55\" y2=\"269.35\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.55\" y1=\"269.35\" x2=\"325.15\" y2=\"48.55\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.19\" y1=\"325.71\" x2=\"192.19\" y2=\"331.71\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"251.55\" y1=\"325.71\" x2=\"251.55\" y2=\"331.71\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"70.48\" y1=\"210\" x2=\"76.48\" y2=\"210\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"70.48\" y1=\"269.35\" x2=\"76.48\" y2=\"269.35\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"390\" y=\"346.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"81.48\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"59.48\" y=\"344.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"188.19\" y=\"344.71\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"243.55\" y=\"346.71\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3/2</text><text x=\"55.48\" y=\"214\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"47.48\" y=\"274.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1/2</text><circle cx=\"192.19\" cy=\"210\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"200.19\" y=\"202\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(1, 1)</text><circle cx=\"251.55\" cy=\"269.35\" r=\"3.5\" fill=\"#e11d48\"/><text x=\"259.55\" y=\"283.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(3/2, 1/2)</text><text x=\"79.42\" y=\"112.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y = −3x + 4</text><text x=\"320.03\" y=\"112.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">y = 3x − 4</text></svg>",
          "caption": "分段函数 $y=|x-1|+|2x-3|$ 的图象与两个转折点",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "分界线 $x=1$ 及转折点 $(1,1)$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "分界线 $x=\\dfrac{3}{2}$ 及最低点 $\\left(\\dfrac{3}{2},\\dfrac{1}{2}\\right)$，对应最小值 $\\dfrac{1}{2}$"
            }
          ]
        }
      ],
      "check": "用数轴上的距离再验一遍：$|x-1|+|2x-3|=|x-1|+2\\left|x-\\dfrac{3}{2}\\right|=|x-1|+\\left|x-\\dfrac{3}{2}\\right|+\\left|x-\\dfrac{3}{2}\\right|$。数轴上点 $x$ 到 $1$ 和到 $\\dfrac{3}{2}$ 的距离之和至少是 $\\dfrac{3}{2}-1=\\dfrac{1}{2}$（当 $1\\le x\\le\\dfrac{3}{2}$ 时取等号），而第三个绝对值 $\\left|x-\\dfrac{3}{2}\\right|\\ge 0$（当 $x=\\dfrac{3}{2}$ 时取 $0$）。两处都在 $x=\\dfrac{3}{2}$ 时同时取最小，所以最小值是 $\\dfrac{1}{2}+0=\\dfrac{1}{2}$，正确。",
      "pitfalls": [
        "把 $|x-1|+|2x-3|$ 当成 $|x-1|+|x-3|$ 来套“中间段取定值”，忽略了 $2x$ 的系数 $2$，会漏看 $1\\le x\\le\\dfrac{3}{2}$ 这一段仍然在下降。",
        "求出 $x=1$ 时 $f(1)=1$ 就以为是最小值，没有分别计算两个分界点处的函数值再比较。"
      ],
      "summary": "求多个绝对值相加的函数的最小值：先令每个绝对值里面的式子等于 $0$ 找分界点，分段去绝对值，再看每一段的增减性，最小值一定出现在某个分界点处。"
    },
    "2": {
      "answer": "3",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理的推论",
          "content": "平行于三角形一边的直线截其他两边（或两边的延长线），所得的对应线段成比例。例如在 $\\triangle CBD$ 中，若 $EH\\parallel BD$（点 $E$ 在 $BC$ 上，点 $H$ 在 $DC$ 上），则 $\\dfrac{DH}{HC}=\\dfrac{BE}{EC}$。三角形里已知两组分点、求交点所分线段的比时，常过分点作平行线。"
        }
      ],
      "keys": [
        {
          "q": "$D$ 是 $AC$ 的中点",
          "m": "$AD=DC$，知道 $DC$ 是几份，就能立刻知道 $AD$ 也是几份。",
          "at": [
            [
              2,
              "$\\because D$ 是 $AC$ 的中点"
            ]
          ]
        },
        {
          "q": "$E$ 是 $BC$ 上靠近 $B$ 的三等分点",
          "m": "把 $BC$ 平均分成 $3$ 份，$BE$ 占 $1$ 份，$EC$ 占 $2$ 份，所以 $\\dfrac{BE}{EC}=\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "$\\because E$ 是 $BC$ 上靠近 $B$ 的三等分点"
            ]
          ]
        },
        {
          "q": "$BD$ 与 $AE$ 交于点 $F$",
          "m": "点 $F$ 同时在 $BD$ 和 $AE$ 上，所以 $DF$ 和 $BD$ 在同一条直线上，作 $EH\\parallel BD$ 后也有 $DF\\parallel EH$。",
          "at": [
            [
              3,
              "$\\because$ 点 $F$ 在线段 $BD$ 上，且 $EH\\parallel BD$"
            ]
          ]
        },
        {
          "q": "$AF=\\lambda FE$",
          "m": "求 $\\lambda$ 就是求线段 $AF$ 与线段 $FE$ 的比值 $\\dfrac{AF}{FE}$。",
          "at": [
            [
              3,
              "$\\dfrac{AF}{FE}=\\dfrac{3t}{t}=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $\\lambda=$",
          "m": "算出 $\\dfrac{AF}{FE}$ 的数值。"
        }
      ],
      "idea": "过点 $E$ 作 $EH\\parallel BD$ 交 $AC$ 于点 $H$，先把 $BE:EC$ 的比转化到 $AC$ 上得到 $AD:DH$，再在 $\\triangle AHE$ 中由 $DF\\parallel EH$ 直接求出 $AF:FE$。",
      "steps": [
        {
          "title": "过点 $E$ 作平行线，把底边的比转化到 $AC$ 上",
          "work": [
            "过点 $E$ 作 $EH\\parallel BD$（图中红色虚线），交边 $AC$ 于点 $H$",
            "$\\because E$ 是 $BC$ 上靠近 $B$ 的三等分点",
            "$\\therefore\\dfrac{BE}{EC}=\\dfrac{1}{2}$（三等分点靠近 $B$，说明 $BE$ 占 $1$ 份、$EC$ 占 $2$ 份）",
            "$\\because$ 在 $\\triangle CBD$ 中，$EH\\parallel BD$",
            "$\\therefore\\dfrac{DH}{HC}=\\dfrac{BE}{EC}=\\dfrac{1}{2}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）"
          ],
          "why": "已知的比例在边 $BC$ 和边 $AC$ 上，要求的比在线段 $AE$ 上，作 $EH\\parallel BD$ 能把 $BC$ 上的比搬到 $AC$ 上。"
        },
        {
          "title": "用同一个字母 $t$ 表示 $DH$、$HC$ 和 $AD$",
          "work": [
            "设 $DH=t$（$t>0$），由 $\\dfrac{DH}{HC}=\\dfrac{1}{2}$ 得 $HC=2t$",
            "$\\therefore DC=DH+HC=t+2t=3t$",
            "$\\because D$ 是 $AC$ 的中点",
            "$\\therefore AD=DC=3t$（中点把线段分成相等的两段）"
          ],
          "why": "把 $AD$ 和 $DH$ 都用 $t$ 表示出来（图中绿色标注），就能直接看出 $AD$ 与 $DH$ 的比。"
        },
        {
          "title": "在 $\\triangle AHE$ 中求 $\\dfrac{AF}{FE}$ 和 $\\lambda$",
          "work": [
            "$\\because$ 点 $F$ 在线段 $BD$ 上，且 $EH\\parallel BD$",
            "$\\therefore DF\\parallel EH$",
            "$\\therefore$ 在 $\\triangle AHE$（图中蓝色阴影三角形）中，$\\dfrac{AF}{FE}=\\dfrac{AD}{DH}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
            "$\\dfrac{AF}{FE}=\\dfrac{3t}{t}=3$（代入 $AD=3t$，$DH=t$）",
            "$\\therefore AF=3FE$，即 $\\lambda=3$"
          ],
          "why": "在 $\\triangle AHE$ 中，$DF\\parallel EH$ 直接把已知的 $AD:DH$ 传给了要求的 $AF:FE$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore AF=3FE$，即 $\\lambda=3$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 357.19\"><polygon points=\"242.81,52.54 306.23,217.44 147.68,299.89\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"242.81,52.54 52.54,299.89 337.95,299.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.81\" y1=\"52.54\" x2=\"147.68\" y2=\"299.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.54\" y1=\"299.89\" x2=\"290.38\" y2=\"176.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"147.68\" y1=\"299.89\" x2=\"306.23\" y2=\"217.44\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"242.81\" cy=\"52.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"238.81\" y=\"42.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"52.54\" cy=\"299.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.54\" y=\"313.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"337.95\" cy=\"299.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"343.95\" y=\"313.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"290.38\" cy=\"176.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.38\" y=\"174.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"147.68\" cy=\"299.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142.68\" y=\"317.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"171.46\" cy=\"238.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"176.46\" y=\"254.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"306.23\" cy=\"217.44\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"315.23\" y=\"221.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"276.59\" y=\"112.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">3t</text><text x=\"308.31\" y=\"198.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">t</text><text x=\"332.09\" y=\"262.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\">2t</text></svg>",
          "caption": "过点 $E$ 作 $EH\\parallel BD$ 交 $AC$ 于点 $H$，在 $\\triangle AHE$ 中求 $AF:FE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EH$（$EH\\parallel BD$），把 $BE:EC$ 转化到 $AC$ 上"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AHE$，其中 $DF\\parallel EH$，用于求 $AF:FE$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "边 $AC$ 上三段长度的份数：$AD=3t$，$DH=t$，$HC=2t$"
            }
          ]
        }
      ],
      "check": "用面积法再验一遍：连接 $CF$，设 $S_{\\triangle BEF}=S$。因为 $BE:EC=1:2$，且 $\\triangle BEF$ 与 $\\triangle CEF$ 等高，所以 $S_{\\triangle CEF}=2S$，从而 $S_{\\triangle CBF}=S+2S=3S$。又因为 $D$ 是 $AC$ 中点，等底等高得 $S_{\\triangle ABD}=S_{\\triangle CBD}$ 且 $S_{\\triangle AFD}=S_{\\triangle CFD}$，两式相减得 $S_{\\triangle ABF}=S_{\\triangle CBF}=3S$。最后因为 $\\triangle ABF$ 与 $\\triangle EBF$ 等高，所以 $\\dfrac{AF}{FE}=\\dfrac{S_{\\triangle ABF}}{S_{\\triangle EBF}}=\\dfrac{3S}{S}=3$，正确。",
      "pitfalls": [
        "没看清“靠近 $B$ 的三等分点”，把 $BE:EC$ 错写成 $2:1$，会算成 $DH:HC=2:1$、$AD=3t$、$DH=2t$，从而错填 $\\dfrac{3}{2}$。",
        "写出 $DH:HC=1:2$ 后误把 $DC$ 当成 $2t$ 而不是 $t+2t=3t$，会导致 $AD$ 算错。"
      ],
      "summary": "三角形内两条线段相交求分比：过一个分点作另一条线段的平行线，连续用两次平行线分线段成比例，就能把已知比传到要求的线段上。"
    },
    "3": {
      "answer": "-2",
      "knowledge": [
        {
          "name": "整体代换与降次法",
          "content": "当字母的值含有二次根式时，先把根号单独留在等号一边，再两边平方消去根号，得到一个二次等式（如 $a^2+a=1$）。利用这个二次等式把高次幂逐次化成低次幂，能大幅简化分式求值。"
        }
      ],
      "keys": [
        {
          "q": "$a=\\frac{\\sqrt{5}-1}{2}$",
          "m": "直接代入 $5$ 次方太麻烦，先移项平方消去根号，把 $a$ 满足的二次等式 $a^2+a=1$ 找出来。",
          "at": [
            [
              1,
              "$\\because a=\\dfrac{\\sqrt{5}-1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a^5+a^4-2a^3-a^2-a+2}{a^3-a}=$",
          "m": "用 $a^2+a=1$ 分别把分子和分母降次化简，再约分求值。"
        }
      ],
      "idea": "先由 $a=\\dfrac{\\sqrt{5}-1}{2}$ 消去根号得到 $a^2+a=1$，再用 $a^2+a=1$ 把分子、分母里的高次项逐次降次，最后约去公因式 $a^2$。",
      "steps": [
        {
          "title": "由已知条件消去根号，得到二次等式",
          "work": [
            "$\\because a=\\dfrac{\\sqrt{5}-1}{2}$",
            "$\\therefore 2a=\\sqrt{5}-1$（两边都乘 $2$）",
            "$2a+1=\\sqrt{5}$（移项，把根号单独留在右边）",
            "$(2a+1)^2=(\\sqrt{5})^2$（两边平方）",
            "$4a^2+4a+1=5$（展开完全平方式）",
            "$4a^2+4a=4$（两边都减 $1$）",
            "$a^2+a=1$（两边都除以 $4$）",
            "由 $a^2+a=1$ 移项可得 $a^2=1-a$ 且 $a^2-1=-a$"
          ],
          "why": "只有先消去根号，得到整式等式 $a^2+a=1$，才能把分子里的 $a^5$、$a^4$、$a^3$ 一步步降成低次。"
        },
        {
          "title": "把分子和分母分别用 $a^2+a=1$ 降次化简",
          "work": [
            "先化简分子 $a^5+a^4-2a^3-a^2-a+2$：",
            "$a^5+a^4-2a^3-a^2-a+2=a^3(a^2+a)-2a^3-(a^2+a)+2$（把 $a^5+a^4$ 提取 $a^3$，把 $-a^2-a$ 添括号）",
            "$=a^3\\times 1-2a^3-1+2$（代入 $a^2+a=1$）",
            "$=-a^3+1$（合并同类项）",
            "再对 $-a^3$ 降次：因为 $a^2=1-a$，所以 $a^3=a\\cdot a^2=a(1-a)=a-a^2$",
            "$\\therefore$ 分子 $=-a^3+1=-(a-a^2)+1=a^2-a+1$",
            "$=(1-a)-a+1=2-2a=2(1-a)=2a^2$（代入 $a^2=1-a$，最后再用 $1-a=a^2$）",
            "再化简分母 $a^3-a$：",
            "$a^3-a=a(a^2-1)$（提取公因式 $a$）",
            "$=a\\cdot(-a)=-a^2$（代入第 1 步得到的 $a^2-1=-a$）"
          ],
          "why": "分子里恰好有 $a^5+a^4$ 和 $-a^2-a$ 两对相邻幂次，提公因式就能直接出现 $a^2+a$；分母提 $a$ 后正好出现 $a^2-1$。"
        },
        {
          "title": "代入化简后的分子和分母，约分求值",
          "work": [
            "$\\because a=\\dfrac{\\sqrt{5}-1}{2}\\ne 0$，$\\therefore a^2\\ne 0$",
            "$\\therefore\\dfrac{a^5+a^4-2a^3-a^2-a+2}{a^3-a}=\\dfrac{2a^2}{-a^2}=-2$（分子、分母同时约去 $a^2$）"
          ],
          "why": "分子和分母都化成了只含 $a^2$ 的单项式，直接约分就能消去全部字母。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore\\dfrac{a^5+a^4-2a^3-a^2-a+2}{a^3-a}=\\dfrac{2a^2}{-a^2}=-2$"
      ],
      "check": "换一种降次顺序验分子：$-a^3+1=(1-a)(1+a+a^2)$（立方差公式），把 $1-a=a^2$ 和 $a^2+a=1$ 代入，得 $a^2\\cdot(1+1)=2a^2$；分母 $a^3-a=-a^2$，相除得 $\\dfrac{2a^2}{-a^2}=-2$，结果一致。",
      "pitfalls": [
        "在 $2a=\\sqrt{5}-1$ 时不移项就直接平方，算成 $4a^2=6-2\\sqrt{5}$，根号没有消掉，后面无法降次。",
        "化简分子时把 $-a^2-a$ 添括号错写成 $-(a^2-a)$，漏掉括号前面负号引起变号。"
      ],
      "summary": "已知含根号的数求高次分式的值：先移项平方消去根号，得到二次等式，再用这个二次等式把分子和分母逐次降次，最后约分。"
    },
    "4": {
      "answer": "$5$ 或 $-7$",
      "knowledge": [
        {
          "name": "待定系数法分解二元二次多项式",
          "content": "若二元二次多项式能分解成两个一次因式的乘积，先分解这个多项式的二次项部分（只含 $x^2$、$xy$、$y^2$ 的项），再给两个因式各加上待定的常数项，展开后比较对应项的系数列方程组求解。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+xy-2y^2-2x+my-3=(ax+by+c)(dx+ey+f)$",
          "m": "右边展开后的每一项系数，都必须和左边对应项的系数相等；可以先单独分解前三项 $x^2+xy-2y^2$。",
          "at": [
            [
              1,
              "先分解二次项部分：$x^2+xy-2y^2=(x+2y)(x-y)$"
            ],
            [
              2,
              "比较等号两边 $x$ 项、$y$ 项和常数项的系数"
            ]
          ]
        },
        {
          "q": "均为整数",
          "m": "$a$、$b$、$c$、$d$、$e$、$f$ 都是整数，所以 $ad=1$ 只能取同为 $1$ 或同为 $-1$，常数项 $cf=-3$ 也只能拆成整数乘积。",
          "at": [
            [
              1,
              "$\\because a$，$d$ 均为整数，且 $ad=1$"
            ],
            [
              3,
              "$\\because c$，$f$ 均为整数，且 $c+f=-2$，$cf=-3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m=$",
          "m": "把所有符合条件的常数项配对都算出来，别漏解。"
        }
      ],
      "idea": "先把二次项 $x^2+xy-2y^2$ 分解成 $(x+2y)(x-y)$，再设原多项式等于 $(x+2y+c)(x-y+f)$，展开比较系数求出整数 $c$ 和 $f$ 的全部可能，再分别算出 $m$。",
      "steps": [
        {
          "title": "分解二次项部分，确定两个一次因式的 $x$、$y$ 系数",
          "work": [
            "等号右边展开后，$x^2$ 的系数是 $ad$，而等号左边 $x^2$ 的系数是 $1$",
            "$\\because a$，$d$ 均为整数，且 $ad=1$",
            "$\\therefore a=d=1$ 或 $a=d=-1$",
            "若 $a=d=-1$，把两个括号里同时提出一个负号：$(-x+by+c)(-x+ey+f)=(x-by-c)(x-ey-f)$，仍可写成 $x$ 的系数都是 $1$ 的两个整数一次因式的乘积，且不改变 $m$ 的值",
            "所以不妨设 $a=d=1$，原多项式写作 $(x+by+c)(x+ey+f)$（$b$，$c$，$e$，$f$ 为整数）",
            "先分解二次项部分：$x^2+xy-2y^2=(x+2y)(x-y)$（十字相乘法：$2+(-1)=1$，$2\\times(-1)=-2$）；比较 $xy$ 与 $y^2$ 项系数得 $b+e=1$、$be=-2$，所以整数 $b$、$e$ 必为 $2$ 和 $-1$",
            "两个因式交换顺序不改变乘积，所以不妨设 $b=2$、$e=-1$，即原多项式为 $(x+2y+c)(x-y+f)$（$c$，$f$ 为整数）"
          ],
          "why": "常数项 $c$、$f$ 不影响 $x^2$、$xy$、$y^2$ 的系数，所以先把二次项部分固定下来，未知数就只剩下 $c$ 和 $f$ 两个。"
        },
        {
          "title": "展开右边，比较同类项系数列方程组",
          "work": [
            "$(x+2y+c)(x-y+f)$",
            "$=x^2-xy+fx+2xy-2y^2+2fy+cx-cy+cf$（多项式乘多项式，逐项相乘）",
            "$=x^2+xy-2y^2+(c+f)x+(2f-c)y+cf$（合并同类项）",
            "比较等号两边 $x$ 项、$y$ 项和常数项的系数，得：",
            "$c+f=-2$，$cf=-3$，$m=2f-c$"
          ],
          "why": "两个多项式恒等，对应项的系数就一定分别相等。"
        },
        {
          "title": "求出全部整数解 $(c,f)$，分情况计算 $m$",
          "work": [
            "$\\because c$，$f$ 均为整数，且 $c+f=-2$，$cf=-3$",
            "把 $-3$ 拆成两个整数的积，只有 $(-3)\\times 1$ 和 $3\\times(-1)$ 两种组合",
            "其中 $(-3)+1=-2$ 满足 $c+f=-2$，而 $3+(-1)=2\\ne -2$ 不满足",
            "$\\therefore c$ 和 $f$ 必为一个是 $-3$、另一个是 $1$，由于 $c$ 在 $(x+2y+c)$ 中、$f$ 在 $(x-y+f)$ 中，$c$ 和 $f$ 所在的括号不同，要分两种情况：",
            "① 当 $c=-3$，$f=1$ 时，$m=2f-c=2\\times 1-(-3)=2+3=5$",
            "② 当 $c=1$，$f=-3$ 时，$m=2f-c=2\\times(-3)-1=-6-1=-7$",
            "$\\therefore m=5$ 或 $m=-7$"
          ],
          "why": "两个括号里 $y$ 的系数分别是 $2$ 和 $-1$，不对称，所以 $c$ 和 $f$ 互换位置会算出两个不同的 $m$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore m=5$ 或 $m=-7$"
      ],
      "check": "把两个结果代回乘积展开验证：当 $m=5$ 时，$(x+2y-3)(x-y+1)=x^2+xy-2y^2-2x+5y-3$；当 $m=-7$ 时，$(x+2y+1)(x-y-3)=x^2+xy-2y^2-2x-7y-3$。两式的各项系数都与原多项式完全一致，正确。",
      "pitfalls": [
        "算出两个常数分别是 $-3$ 和 $1$ 后，只代入一种顺序，漏掉 $c$ 和 $f$ 交换位置后的第二个答案。",
        "展开 $(x+2y+c)(x-y+f)$ 时漏掉 $-y$ 前面的负号，把 $y$ 项系数错算成 $2f+c$（而不是 $2f-c$），会错算出 $m=-1$ 或 $m=-5$。"
      ],
      "summary": "二元二次多项式因式分解求参数：先分解二次项定出前两个系数，再设常数项展开比较系数；如果两个一次因式不对称，交换常数项位置时必须分类讨论，防漏解。"
    },
    "5": {
      "answer": "$\\dfrac{\\sqrt{5}-1}{4}$",
      "knowledge": [
        {
          "name": "正多边形的内角和公式",
          "content": "正 $n$ 边形的每个内角都等于 $\\dfrac{(n-2)\\times 180^\\circ}{n}$，所有边都相等。正五边形每个内角是 $\\dfrac{(5-2)\\times 180^\\circ}{5}=108^\\circ$。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例。在含 $36^\\circ$、$72^\\circ$、$72^\\circ$ 的等腰三角形中，作底角平分线就能分出一个与原三角形相似的小等腰三角形，从而列方程求出底与腰的比。"
        },
        {
          "name": "锐角余弦的定义与等腰三角形三线合一",
          "content": "在直角三角形中，锐角的余弦等于邻边与斜边的比。等腰三角形底边上的高也是底边上的中线，可以把底角放进直角三角形里求余弦。"
        }
      ],
      "keys": [
        {
          "q": "正五边形",
          "m": "五条边都相等，五个内角都是 $108^\\circ$，从而能算出 $\\triangle ABC$ 和 $\\triangle ACD$ 的每一个角。",
          "at": [
            [
              1,
              "$\\because$ 五边形 $ABCDE$ 是正五边形"
            ]
          ]
        },
        {
          "q": "顶点按逆时针依次为 $A$，$B$，$C$，$D$，$E$，已连出对角线 $AC$",
          "src": "题图",
          "m": "$\\angle ACD$ 与 $\\angle BCA$ 合起来正好是正五边形的内角 $\\angle BCD$。",
          "at": [
            [
              1,
              "$\\therefore\\angle ACD=\\angle BCD-\\angle BCA=108^\\circ-36^\\circ=72^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\cos\\angle ACD=$",
          "m": "先算出 $\\angle ACD=72^\\circ$，再构造直角三角形求出邻边与斜边的比。"
        }
      ],
      "idea": "先利用正五边形的性质求出 $\\angle ACD=72^\\circ$ 并连接 $AD$ 得到等腰 $\\triangle ACD$，再作 $\\angle ADC$ 的平分线 $DF$ 用相似求出 $AC$ 与 $CD$ 的比，最后作底边 $CD$ 上的高 $AH$ 在直角三角形中求 $\\cos\\angle ACD$。",
      "steps": [
        {
          "title": "连接 $AD$，求出 $\\triangle ACD$ 的三个角并说明 $AC=AD$",
          "work": [
            "连接对角线 $AD$（图中红色虚线）",
            "$\\because$ 五边形 $ABCDE$ 是正五边形",
            "$\\therefore$ 五边形各边相等，每个内角为 $\\dfrac{(5-2)\\times 180^\\circ}{5}=108^\\circ$（正多边形内角公式）",
            "在 $\\triangle ABC$ 中，$\\because AB=BC$，$\\angle B=108^\\circ$",
            "$\\therefore\\angle BAC=\\angle BCA=\\dfrac{180^\\circ-108^\\circ}{2}=36^\\circ$（等边对等角，三角形内角和为 $180^\\circ$）",
            "$\\therefore\\angle ACD=\\angle BCD-\\angle BCA=108^\\circ-36^\\circ=72^\\circ$",
            "在 $\\triangle ABC$ 与 $\\triangle AED$ 中，$AB=AE$，$\\angle B=\\angle E=108^\\circ$，$BC=ED$",
            "$\\therefore\\triangle ABC\\cong\\triangle AED$（SAS）",
            "$\\therefore AC=AD$，$\\angle ADE=\\angle BCA=36^\\circ$（全等三角形对应边相等，对应角相等）",
            "$\\therefore\\angle ADC=\\angle CDE-\\angle ADE=108^\\circ-36^\\circ=72^\\circ$",
            "$\\therefore\\angle CAD=180^\\circ-72^\\circ-72^\\circ=36^\\circ$（三角形内角和为 $180^\\circ$）"
          ],
          "why": "连接 $AD$ 后，要求的 $\\angle ACD$ 落在等腰 $\\triangle ACD$ 里，等腰 $\\triangle ACD$ 的三个角是 $36^\\circ$、$72^\\circ$、$72^\\circ$，正好是特殊的角度组合。"
        },
        {
          "title": "作 $\\angle ADC$ 的平分线 $DF$，用相似求出 $AC$ 的长",
          "work": [
            "由于锐角余弦是边长的比值，与正五边形的大小无关，不妨设正五边形的边长 $CD=1$，设对角线 $AC=x$（$x>0$），则 $AD=AC=x$",
            "作 $\\angle ADC$ 的平分线 $DF$（图中红色虚线），交 $AC$ 于点 $F$",
            "$\\therefore\\angle ADF=\\angle CDF=\\dfrac{1}{2}\\angle ADC=36^\\circ$（角平分线的定义，图中绿色角弧）",
            "在 $\\triangle AFD$ 中，$\\because\\angle FAD=36^\\circ=\\angle ADF$",
            "$\\therefore AF=DF$（等角对等边）",
            "在 $\\triangle CDF$（图中橙色阴影三角形）中，$\\angle CFD=180^\\circ-\\angle ACD-\\angle CDF=180^\\circ-72^\\circ-36^\\circ=72^\\circ$（三角形内角和为 $180^\\circ$）",
            "$\\because\\angle CFD=72^\\circ=\\angle ACD$",
            "$\\therefore DF=CD=1$（等角对等边），从而 $AF=DF=1$",
            "$\\therefore CF=AC-AF=x-1$",
            "在 $\\triangle CDF$ 与 $\\triangle CAD$ 中，$\\angle DCF=\\angle ACD=72^\\circ$（公共角），$\\angle CDF=\\angle CAD=36^\\circ$",
            "$\\therefore\\triangle CDF\\sim\\triangle CAD$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CF}{CD}=\\dfrac{CD}{CA}$（相似三角形的对应边成比例）",
            "$\\dfrac{x-1}{1}=\\dfrac{1}{x}$（代入 $CF=x-1$，$CD=1$，$CA=x$）",
            "$x(x-1)=1$（去分母，两边都乘 $x$）",
            "$x^2-x-1=0$（展开并移项）",
            "$x=\\dfrac{1\\pm\\sqrt{(-1)^2-4\\times 1\\times(-1)}}{2\\times 1}=\\dfrac{1\\pm\\sqrt{5}}{2}$（一元二次方程求根公式）",
            "$\\because x>0$，$\\dfrac{1-\\sqrt{5}}{2}<0$ 舍去，$\\therefore x=\\dfrac{1+\\sqrt{5}}{2}$，即 $AC=\\dfrac{1+\\sqrt{5}}{2}$"
          ],
          "why": "$72^\\circ$ 正好是 $36^\\circ$ 的 $2$ 倍，平分底角 $\\angle ADC$ 就能分出 $36^\\circ$ 角，构造出和 $\\triangle CAD$ 相似的 $\\triangle CDF$，从而用方程求出 $AC$。"
        },
        {
          "title": "作底边 $CD$ 上的高 $AH$，求 $\\cos\\angle ACD$",
          "work": [
            "过点 $A$ 作 $AH\\perp CD$ 于点 $H$（图中蓝色虚线）",
            "$\\because AC=AD$，$AH\\perp CD$",
            "$\\therefore CH=\\dfrac{1}{2}CD=\\dfrac{1}{2}$（等腰三角形三线合一）",
            "在 $\\mathrm{Rt}\\triangle ACH$ 中，$\\angle AHC=90^\\circ$",
            "$\\cos\\angle ACD=\\dfrac{CH}{AC}$（锐角余弦等于邻边比斜边）",
            "$=\\dfrac{\\dfrac{1}{2}}{\\dfrac{1+\\sqrt{5}}{2}}$（代入 $CH=\\dfrac{1}{2}$，$AC=\\dfrac{1+\\sqrt{5}}{2}$）",
            "$=\\dfrac{1}{\\sqrt{5}+1}$（分子、分母同乘 $2$）",
            "$=\\dfrac{\\sqrt{5}-1}{(\\sqrt{5}+1)(\\sqrt{5}-1)}$（分子、分母同乘 $\\sqrt{5}-1$ 进行分母有理化）",
            "$=\\dfrac{\\sqrt{5}-1}{5-1}=\\dfrac{\\sqrt{5}-1}{4}$"
          ],
          "why": "求锐角的余弦需要把 $\\angle ACD$ 放进直角三角形里，作等腰 $\\triangle ACD$ 底边上的高 $AH$，既出现直角又能用三线合一直接得到 $CH=\\dfrac{1}{2}$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$=\\dfrac{\\sqrt{5}-1}{5-1}=\\dfrac{\\sqrt{5}-1}{4}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 359.45\"><polygon points=\"110.95,294.06 269.05,294.06 141.15,201.13\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"190,50.77 62.1,143.7 110.95,294.06 269.05,294.06 317.9,143.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"50.77\" x2=\"110.95\" y2=\"294.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"50.77\" x2=\"269.05\" y2=\"294.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269.05\" y1=\"294.06\" x2=\"141.15\" y2=\"201.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"50.77\" x2=\"190\" y2=\"294.06\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"190,285.06 181,285.06 181,294.06\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M251.25,281.13 A22,22 0 0,1 262.25,273.13\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M242.05,294.06 A27,27 0 0,1 247.2,278.19\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"190\" cy=\"50.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185\" y=\"40.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.1\" cy=\"143.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.1\" y=\"147.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"110.95\" cy=\"294.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"94.95\" y=\"308.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"269.05\" cy=\"294.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"276.05\" y=\"308.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"317.9\" cy=\"143.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"324.9\" y=\"147.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"141.15\" cy=\"201.13\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"123.15\" y=\"203.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"190\" cy=\"294.06\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"185\" y=\"313.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
          "caption": "连接 $AD$，作 $\\angle ADC$ 的平分线 $DF$ 与底边 $CD$ 上的高 $AH$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AD$ 与 $\\angle ADC$ 的平分线 $DF$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle CDF$，与 $\\triangle CAD$ 相似，用于求 $AC$ 的长"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "$\\angle ADF=\\angle CDF=36^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "底边 $CD$ 上的高 $AH$，构成 $\\mathrm{Rt}\\triangle ACH$ 求 $\\cos\\angle ACD$"
            }
          ]
        }
      ],
      "check": "用数值大小检验合理性：$\\angle ACD=72^\\circ$ 大于 $60^\\circ$ 且小于 $90^\\circ$，而 $\\cos 60^\\circ=0.5$、$\\cos 90^\\circ=0$，所以 $\\cos 72^\\circ$ 应在 $0$ 与 $0.5$ 之间且偏向中间。由 $\\sqrt{5}\\approx 2.236$，算出 $\\dfrac{\\sqrt{5}-1}{4}\\approx\\dfrac{1.236}{4}=0.309$，正好在 $0$～$0.5$ 之间；再把 $x=\\dfrac{1+\\sqrt{5}}{2}$ 代回 $x^2-x-1$：$x^2=\\dfrac{6+2\\sqrt{5}}{4}=\\dfrac{3+\\sqrt{5}}{2}$，$x^2-x-1=\\dfrac{3+\\sqrt{5}-1-\\sqrt{5}-2}{2}=0$，正确。",
      "pitfalls": [
        "写 $\\triangle CDF\\sim\\triangle CAD$ 的对应边时弄错顶点顺序，把 $CF$ 与 $CA$ 对应、$CD$ 与 $AD$ 对应，错写成 $\\dfrac{CF}{CA}=\\dfrac{CD}{AD}$，会误算出 $x=2$、$\\cos\\angle ACD=\\dfrac{1}{4}$。",
        "算出 $AC=\\dfrac{1+\\sqrt{5}}{2}$ 后忘记 $CH$ 是 $CD$ 的一半，误用 $\\dfrac{CD}{AC}=\\dfrac{\\sqrt{5}-1}{2}$ 当成 $\\cos\\angle ACD$，少除以了 $2$。"
      ],
      "summary": "遇到正五边形或 $36^\\circ$、$72^\\circ$ 的等腰三角形求边长或三角函数：作底角平分线构造相似三角形列方程求出腰与底的比，再作高在直角三角形中求值。"
    },
    "6": {
      "answer": "$\\dfrac{17}{35}$",
      "knowledge": [
        {
          "name": "网格最短路径的逐格标数法",
          "content": "从左下角走到右上角，只允许向右或向上走时，每条路径都是最短路径。到达网格中任意一个格点的最短路径条数，等于到达这个格点左边相邻格点的条数加上到达这个格点下面相邻格点的条数。"
        },
        {
          "name": "等可能事件的概率与反面相减",
          "content": "当所有结果出现的可能性相同时，概率等于符合要求的结果数除以总结果数。求“不经过某点”的路径数时，常用“总路径数减去经过该点的路径数”。"
        }
      ],
      "keys": [
        {
          "q": "沿网格线的最短路径",
          "m": "从左下角的 $A$ 到右上角的 $B$，最短路径只能向右走或向上走，不能走回头路。",
          "at": [
            [
              1,
              "每次只能向右走或向上走"
            ]
          ]
        },
        {
          "q": "概率均等",
          "m": "每条最短路径被选到的机会一样，所以可以直接用“不经过点 $M$ 的路径条数除以总路径条数”算概率。",
          "at": [
            [
              3,
              "$\\because$ 所有最短路径概率均等"
            ]
          ]
        },
        {
          "q": "网格宽 $4$ 格、高 $3$ 格，点 $A$ 在左下角，点 $B$ 在右上角，点 $M$ 在点 $A$ 向右 $2$ 格、向上 $2$ 格处",
          "src": "题图",
          "m": "从 $A$ 到 $B$ 要向右 $4$ 格、向上 $3$ 格；从 $A$ 到 $M$ 是 $2\\times 2$ 网格，从 $M$ 到 $B$ 是 $2\\times 1$ 网格。",
          "at": [
            [
              1,
              "从左下角点 $A$ 到右上角点 $B$，需要向右走 $4$ 格、向上走 $3$ 格"
            ],
            [
              2,
              "点 $M$ 在点 $A$ 向右 $2$ 格、向上 $2$ 格处"
            ]
          ]
        },
        {
          "q": "不经过点 $M$",
          "m": "注意题目问的是“不经过”，不是“经过”，需要用总路径条数减去经过点 $M$ 的路径条数。",
          "at": [
            [
              3,
              "不经过点 $M$ 的最短路径条数为 $35-18=17$ 条"
            ]
          ]
        },
        {
          "goal": true,
          "q": "的概率",
          "m": "用不经过点 $M$ 的条数除以总条数，化成最简分数。"
        }
      ],
      "idea": "先用逐格标数法算出从 $A$ 到 $B$ 的最短路径总数，再分“$A$ 到 $M$”和“$M$ 到 $B$”两步算出经过点 $M$ 的路径条数，相减得到不经过点 $M$ 的条数，最后除以总数。",
      "steps": [
        {
          "title": "用逐格标数法求从 $A$ 到 $B$ 的最短路径总数",
          "work": [
            "从左下角点 $A$ 到右上角点 $B$，需要向右走 $4$ 格、向上走 $3$ 格，每次只能向右走或向上走",
            "起点 $A$ 标 $1$，最底边和最左边上其余每个格点都只有 $1$ 条最短路径到达；网格内部每个格点的路径数等于紧邻左侧格点与紧邻下方格点的路径数之和（图中红色数字）：",
            "第 $1$ 行（最底行，从左到右）：$1$，$1$，$1$，$1$，$1$",
            "第 $2$ 行（从左到右）：$1$，$1+1=2$，$2+1=3$，$3+1=4$，$4+1=5$",
            "第 $3$ 行（从左到右）：$1$，$1+2=3$，$3+3=6$，$6+4=10$，$10+5=15$",
            "第 $4$ 行（最顶行，从左到右）：$1$，$1+3=4$，$4+6=10$，$10+10=20$，$20+15=35$",
            "$\\therefore$ 从 $A$ 到 $B$ 的最短路径共有 $35$ 条"
          ],
          "why": "到达任意一个格点的最后一步，要么从左边过来，要么从下面上来，所以把两处的条数相加就能不重不漏地数清全部路径。"
        },
        {
          "title": "求经过点 $M$ 的最短路径条数",
          "work": [
            "点 $M$ 在点 $A$ 向右 $2$ 格、向上 $2$ 格处，经过点 $M$ 从 $A$ 到 $B$ 分成两段：先从 $A$ 到 $M$（图中蓝色阴影区域），再从 $M$ 到 $B$（图中橙色阴影区域）",
            "由第 1 步的标数图直接读出：从 $A$ 到 $M$（第 $3$ 行第 $3$ 个格点）的最短路径有 $6$ 条",
            "从 $M$ 到 $B$ 需要向右走 $2$ 格、向上走 $1$ 格，一共走 $3$ 步，其中“向上”的那 $1$ 步可以放在第 $1$ 步、第 $2$ 步或第 $3$ 步，共 $3$ 条最短路径（分别是：上右右、右上右、右右上）",
            "每条从 $A$ 到 $M$ 的路径都可以搭配任意一条从 $M$ 到 $B$ 的路径",
            "$\\therefore$ 经过点 $M$ 的最短路径条数为 $6\\times 3=18$ 条"
          ],
          "why": "把经过点 $M$ 的路径在 $M$ 处一分为二，两段各自都很小，相乘就能得到经过点 $M$ 的全部条数。"
        },
        {
          "title": "用总数减去经过点 $M$ 的条数，计算概率",
          "work": [
            "不经过点 $M$ 的最短路径条数为 $35-18=17$ 条",
            "$\\because$ 所有最短路径概率均等",
            "$\\therefore$ 不经过点 $M$ 的概率 $P=\\dfrac{17}{35}$"
          ],
          "why": "所有最短路径分成“经过点 $M$”和“不经过点 $M$”两类，用总数减掉经过的条数最不容易出错。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 不经过点 $M$ 的概率 $P=\\dfrac{17}{35}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 340.46\"><polygon points=\"61.77,278.69 206.38,278.69 206.38,134.08 61.77,134.08\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"206.38,134.08 351,134.08 351,61.77 206.38,61.77\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"61.77\" y1=\"278.69\" x2=\"61.77\" y2=\"61.77\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"134.08\" y1=\"278.69\" x2=\"134.08\" y2=\"61.77\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"206.38\" y1=\"278.69\" x2=\"206.38\" y2=\"61.77\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"278.69\" y1=\"278.69\" x2=\"278.69\" y2=\"61.77\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"351\" y1=\"278.69\" x2=\"351\" y2=\"61.77\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.77\" y1=\"278.69\" x2=\"351\" y2=\"278.69\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.77\" y1=\"206.38\" x2=\"351\" y2=\"206.38\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.77\" y1=\"134.08\" x2=\"351\" y2=\"134.08\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.77\" y1=\"61.77\" x2=\"351\" y2=\"61.77\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"61.77\" cy=\"278.69\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"43.77\" y=\"292.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"67.77\" y=\"272.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"66.77\" y=\"200.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"66.77\" y=\"128.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"66.77\" y=\"55.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"139.08\" y=\"272.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"139.08\" y=\"200.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text><text x=\"139.08\" y=\"128.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><text x=\"139.08\" y=\"55.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"211.38\" y=\"272.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"211.38\" y=\"200.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><circle cx=\"206.38\" cy=\"134.08\" r=\"3.5\" fill=\"#1f2937\"/><text x=\"212.38\" y=\"150.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"212.38\" y=\"128.08\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">6</text><text x=\"211.38\" y=\"55.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">10</text><text x=\"283.69\" y=\"272.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"283.69\" y=\"200.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"283.69\" y=\"128.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">10</text><text x=\"283.69\" y=\"55.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">20</text><text x=\"356\" y=\"272.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"356\" y=\"200.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">5</text><text x=\"356\" y=\"128.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">15</text><circle cx=\"351\" cy=\"61.77\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"359\" y=\"75.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"357\" y=\"55.77\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">35</text></svg>",
          "caption": "用逐格标数法求总路径数，并用分块区域看经过点 $M$ 的路径",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "从 $A$ 到每个格点的最短路径条数（到 $M$ 为 $6$，到 $B$ 为 $35$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$A$ 到 $M$ 的 $2\\times 2$ 区域，共 $6$ 条最短路径"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$M$ 到 $B$ 的 $2\\times 1$ 区域，共 $3$ 条最短路径"
            }
          ]
        }
      ],
      "check": "把点 $M$ 的路径数直接标成 $0$，重算一遍不经过点 $M$ 的标数表：第 $1$ 行 $1,1,1,1,1$；第 $2$ 行 $1,2,3,4,5$；第 $3$ 行 $1,3,0,0+4=4,4+5=9$；第 $4$ 行 $1,4,4+0=4,4+4=8,8+9=17$。直接标数也得到 $17$ 条，概率为 $\\dfrac{17}{35}$，正确。",
      "pitfalls": [
        "把经过点 $M$ 的两段路径数错加成 $6+3=9$，而不是相乘 $6\\times 3=18$。",
        "没看清“不经过点 $M$”，直接把经过点 $M$ 的概率 $\\dfrac{18}{35}$ 当成最终答案。"
      ],
      "summary": "网格最短路径求概率：用逐格标数法算清总条数，再用“总条数减经过某点的条数”（或直接把该点标成 $0$ 重标）求出不经过的条数，再除以总条数。"
    },
    "7": {
      "answer": "2",
      "knowledge": [
        {
          "name": "圆的切线的性质与切线长定理",
          "content": "圆的切线垂直于经过切点的半径。从圆外一点引圆的两条切线，它们的切线长相等，圆心和这一点的连线平分两条切线的夹角。遇到“切圆于点”就立刻连接圆心和切点构造直角。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似，相似三角形的对应边成比例。两个直角三角形共用一个锐角时，立刻相似。"
        }
      ],
      "keys": [
        {
          "q": "$O_1A$、$O_1B$ 分别切 $\\odot O_2$ 于点 $A$、$B$",
          "m": "连接 $O_2A$ 得 $\\angle O_1AO_2=90^\\circ$，且由切线长定理知 $O_1O_2$ 平分 $\\angle AO_1B$。",
          "at": [
            [
              2,
              "$\\because O_1A$ 切 $\\odot O_2$ 于点 $A$"
            ],
            [
              3,
              "$\\because O_1A$，$O_1B$ 分别切 $\\odot O_2$ 于点 $A$，$B$"
            ]
          ]
        },
        {
          "q": "交 $\\odot O_1$ 于点 $M$、$N$",
          "m": "点 $M$、$N$ 都在 $\\odot O_1$ 上，所以 $O_1M=O_1N=R$，$\\triangle O_1MN$ 是等腰三角形。",
          "at": [
            [
              3,
              "$\\because$ 点 $M$，$N$ 在 $\\odot O_1$ 上，$\\therefore O_1M=O_1N=R=5$"
            ]
          ]
        },
        {
          "q": "$O_2C$、$O_2D$ 分别切 $\\odot O_1$ 于点 $C$、$D$",
          "m": "连接 $O_1D$ 得 $\\angle O_1DO_2=90^\\circ$，且 $O_1O_2$ 平分 $\\angle CO_2D$。",
          "at": [
            [
              1,
              "$\\because O_2C$，$O_2D$ 分别切 $\\odot O_1$ 于点 $C$，$D$"
            ]
          ]
        },
        {
          "q": "$O_1O_2=10$",
          "m": "圆心距 $10$ 同时是 $\\mathrm{Rt}\\triangle O_1DO_2$ 和 $\\mathrm{Rt}\\triangle O_1AO_2$ 的斜边。",
          "at": [
            [
              1,
              "$\\therefore R=O_1D=\\dfrac{1}{2}O_1O_2=\\dfrac{1}{2}\\times 10=5$"
            ],
            [
              4,
              "$\\dfrac{MH}{2}=\\dfrac{5}{10}$"
            ]
          ]
        },
        {
          "q": "$r=2$",
          "m": "$\\odot O_2$ 的半径 $O_2A=2$，是 $\\mathrm{Rt}\\triangle O_1AO_2$ 的一条直角边。",
          "at": [
            [
              2,
              "$O_2A=r=2$"
            ]
          ]
        },
        {
          "q": "$\\angle CO_2D=60^\\circ$",
          "m": "平分后得 $\\angle O_1O_2D=30^\\circ$，在直角三角形里就能立刻求出 $R=O_1D$。",
          "at": [
            [
              1,
              "$\\therefore\\angle O_1O_2D=\\dfrac{1}{2}\\angle CO_2D=\\dfrac{1}{2}\\times 60^\\circ=30^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$MN=$",
          "m": "连接 $MN$ 交 $O_1O_2$ 于点 $H$，先用相似求出 $MH$，再乘 $2$ 得 $MN$。"
        }
      ],
      "idea": "连接 $O_1D$ 利用 $30^\\circ$ 直角三角形先求出大圆半径 $R=5$；再连接 $O_2A$ 和 $MN$，证明 $\\mathrm{Rt}\\triangle O_1HM\\sim\\mathrm{Rt}\\triangle O_1AO_2$，用对应边成比例求出 $MH$，最后由 $MN=2MH$ 得解。",
      "steps": [
        {
          "title": "连接 $O_1D$，求出 $\\odot O_1$ 的半径 $R$",
          "work": [
            "连接 $O_1D$（图中红色虚线）",
            "$\\because O_2C$，$O_2D$ 分别切 $\\odot O_1$ 于点 $C$，$D$",
            "$\\therefore O_1D\\perp O_2D$，即 $\\angle O_1DO_2=90^\\circ$（圆的切线垂直于经过切点的半径）",
            "$\\therefore\\angle O_1O_2D=\\dfrac{1}{2}\\angle CO_2D=\\dfrac{1}{2}\\times 60^\\circ=30^\\circ$（切线长定理：圆心和圆外一点的连线平分两条切线的夹角，图中红色角弧）",
            "在 $\\mathrm{Rt}\\triangle O_1DO_2$ 中，$\\angle O_1DO_2=90^\\circ$，$\\angle O_1O_2D=30^\\circ$，$O_1O_2=10$",
            "$\\therefore R=O_1D=\\dfrac{1}{2}O_1O_2=\\dfrac{1}{2}\\times 10=5$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）"
          ],
          "why": "看见切线就连接圆心和切点，马上出现含 $30^\\circ$ 角的直角三角形，大圆半径 $R$ 就出来了。"
        },
        {
          "title": "连接 $O_2A$，标出 $\\mathrm{Rt}\\triangle O_1AO_2$ 的直角和边长",
          "work": [
            "连接 $O_2A$（图中蓝色虚线）",
            "$\\because O_1A$ 切 $\\odot O_2$ 于点 $A$",
            "$\\therefore O_2A\\perp O_1A$，即 $\\angle O_1AO_2=90^\\circ$（圆的切线垂直于经过切点的半径）",
            "在 $\\mathrm{Rt}\\triangle O_1AO_2$ 中，$O_2A=r=2$，$O_1O_2=10$"
          ],
          "why": "点 $M$ 在线段 $O_1A$ 上，把 $O_1A$ 放进 $\\mathrm{Rt}\\triangle O_1AO_2$ 里，后面就能用来和含 $MN$ 一半的直角三角形证相似。"
        },
        {
          "title": "连接 $MN$，证明 $O_1O_2$ 垂直平分 $MN$",
          "work": [
            "连接 $MN$（图中绿色虚线），设 $MN$ 与 $O_1O_2$ 交于点 $H$",
            "$\\because O_1A$，$O_1B$ 分别切 $\\odot O_2$ 于点 $A$，$B$",
            "$\\therefore O_1O_2$ 平分 $\\angle AO_1B$，即 $\\angle MO_1H=\\angle NO_1H$（切线长定理）",
            "$\\because$ 点 $M$，$N$ 在 $\\odot O_1$ 上，$\\therefore O_1M=O_1N=R=5$（同圆的半径相等）",
            "$\\therefore$ 在等腰 $\\triangle O_1MN$ 中，$O_1H\\perp MN$ 且 $MH=NH=\\dfrac{1}{2}MN$（等腰三角形三线合一）"
          ],
          "why": "$O_1O_2$ 垂直平分 $MN$ 后，要求的 $MN$ 就变成了直角三角形 $\\triangle O_1HM$ 中直角边 $MH$ 的 $2$ 倍。"
        },
        {
          "title": "证明 $\\triangle O_1HM\\sim\\triangle O_1AO_2$，求出 $MH$ 和 $MN$",
          "work": [
            "在 $\\triangle O_1HM$（图中绿色阴影三角形）和 $\\triangle O_1AO_2$ 中：",
            "$\\angle O_1HM=\\angle O_1AO_2=90^\\circ$（第 2、3 步已证）",
            "$\\angle MO_1H=\\angle AO_1O_2$（公共角，因为点 $M$ 在 $O_1A$ 上、点 $H$ 在 $O_1O_2$ 上）",
            "$\\therefore\\triangle O_1HM\\sim\\triangle O_1AO_2$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{MH}{AO_2}=\\dfrac{O_1M}{O_1O_2}$（相似三角形的对应边成比例）",
            "$\\dfrac{MH}{2}=\\dfrac{5}{10}$（代入 $AO_2=2$，$O_1M=5$，$O_1O_2=10$）",
            "$MH=2\\times\\dfrac{5}{10}=1$（两边都乘 $2$）",
            "$\\therefore MN=2MH=2\\times 1=2$"
          ],
          "why": "点 $O_1$ 对应 $O_1$，直角顶点 $H$ 对应 $A$，斜边端点 $M$ 对应 $O_2$，写出对应边之比就能直接算出 $MH$。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore MN=2MH=2\\times 1=2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 299.96\"><polygon points=\"145.57,149.98 253.66,149.98 253.66,127.91\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><circle cx=\"145.57\" cy=\"149.98\" r=\"110.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"366.22\" cy=\"149.98\" r=\"44.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"145.57\" y1=\"149.98\" x2=\"366.22\" y2=\"149.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"366.22\" y1=\"149.98\" x2=\"200.73\" y2=\"54.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"366.22\" y1=\"149.98\" x2=\"200.73\" y2=\"245.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.57\" y1=\"149.98\" x2=\"357.39\" y2=\"106.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.57\" y1=\"149.98\" x2=\"357.39\" y2=\"193.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145.57\" y1=\"149.98\" x2=\"200.73\" y2=\"54.43\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"366.22\" y1=\"149.98\" x2=\"357.39\" y2=\"106.74\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"253.66\" y1=\"127.91\" x2=\"253.66\" y2=\"172.04\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"196.23,62.23 204.02,66.73 208.52,58.93\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"349.55,108.34 351.15,116.18 358.99,114.58\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"246.66,149.98 246.66,142.98 253.66,142.98\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M340.22,149.98 A26,26 0 0,1 343.7,136.98\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"145.57\" cy=\"149.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.57\" y=\"154.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"366.22\" cy=\"149.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.22\" y=\"154.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"200.73\" cy=\"54.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"203.73\" y=\"44.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"200.73\" cy=\"245.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"203.73\" y=\"263.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"357.39\" cy=\"106.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.39\" y=\"96.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"357.39\" cy=\"193.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.39\" y=\"211.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"253.66\" cy=\"127.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.66\" y=\"117.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"253.66\" cy=\"172.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.66\" y=\"192.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"253.66\" cy=\"149.98\" r=\"2.2\" fill=\"#16a34a\"/><text x=\"259.66\" y=\"163.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text></svg>",
          "caption": "连接 $O_1D$、$O_2A$、$MN$，利用切线构造直角三角形和相似三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $O_1D$（垂直于 $O_2D$）及 $\\angle O_1O_2D=30^\\circ$，用于求 $R=5$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "辅助线 $O_2A$（垂直于 $O_1A$），长 $r=2$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "辅助线 $MN$（交 $O_1O_2$ 于 $H$）及 $\\mathrm{Rt}\\triangle O_1HM$，与 $\\mathrm{Rt}\\triangle O_1AO_2$ 相似"
            }
          ]
        }
      ],
      "check": "用锐角正弦再算一遍：在 $\\mathrm{Rt}\\triangle O_1AO_2$ 中，$\\sin\\angle AO_1O_2=\\dfrac{O_2A}{O_1O_2}=\\dfrac{2}{10}=\\dfrac{1}{5}$。在 $\\mathrm{Rt}\\triangle O_1HM$ 中，$MH=O_1M\\cdot\\sin\\angle MO_1H=5\\times\\dfrac{1}{5}=1$，所以 $MN=2MH=2$，正确。",
      "pitfalls": [
        "算出 $MH=1$ 后直接当成最终答案，忘记 $MN$ 是 $MH$ 的 $2$ 倍。",
        "写相似比例时把对应顶点顺序弄乱，误把 $O_1M$ 当成直角边去和 $O_1A$ 对应。$O_1M$ 是 $\\mathrm{Rt}\\triangle O_1HM$ 的斜边，对应的应是 $\\mathrm{Rt}\\triangle O_1AO_2$ 的斜边 $O_1O_2$。"
      ],
      "summary": "圆与切线综合求弦长：见切线连圆心和切点构造直角，用切线长定理找角平分线和垂直平分，再在共角直角三角形里用相似或三角函数求边。"
    },
    "8": {
      "answer": "59",
      "knowledge": [
        {
          "name": "一元二次方程根与系数的关系",
          "content": "如果一元二次方程 $x^2+px+q=0$ 有两个实数根 $x_1$，$x_2$，那么 $x_1+x_2=-p$，$x_1x_2=q$。已知方程只有整数根、要求参数时，常用根与系数的关系消去参数，化为整数因式分解问题。"
        },
        {
          "name": "凑因式法解整数不定方程",
          "content": "形如 $x_1x_2-kx_1-kx_2=0$ 的方程，两边同时加上 $k^2$ 就能分解成 $(x_1-k)(x_2-k)=k^2$，再利用整数因数分解逐一列出所有整数解。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-ax+4a=0$",
          "m": "由根与系数的关系立刻得到两根之和等于 $a$、两根之积等于 $4a$，两个式子都只含参数 $a$，正好可以消去 $a$。",
          "at": [
            [
              1,
              "$x_1+x_2=a$，$x_1x_2=4a$"
            ]
          ]
        },
        {
          "q": "只有整数根",
          "m": "方程有实数根，而且两个根 $x_1$、$x_2$ 都是整数，所以 $x_1-4$ 和 $x_2-4$ 也都是整数。",
          "at": [
            [
              1,
              "设方程的两个整数根为 $x_1$，$x_2$（允许重根，不妨设 $x_1\\le x_2$）"
            ],
            [
              3,
              "$\\because x_1-4$ 和 $x_2-4$ 都是整数"
            ]
          ]
        },
        {
          "q": "所有正实数 $a$",
          "m": "$a>0$ 是关键限制条件，既能推出两个根都是正整数，也能用来筛掉 $a\\le 0$ 的解。",
          "at": [
            [
              2,
              "$\\because a>0$，$\\therefore x_1+x_2=a>0$，$x_1x_2=4a>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "的和",
          "m": "把所有满足条件的正数 $a$ 都求出来，再加在一起。"
        }
      ],
      "idea": "设方程的两个整数根为 $x_1$、$x_2$，用根与系数的关系写出 $x_1+x_2=a$ 和 $x_1x_2=4a$，消去 $a$ 并凑成 $(x_1-4)(x_2-4)=16$，结合 $a>0$ 列出全部整数解，再把对应的 $a$ 相加。",
      "steps": [
        {
          "title": "用根与系数的关系消去 $a$，并凑成乘积形式",
          "work": [
            "设方程的两个整数根为 $x_1$，$x_2$（允许重根，不妨设 $x_1\\le x_2$）",
            "由一元二次方程根与系数的关系，得 $x_1+x_2=a$，$x_1x_2=4a$",
            "把 $a=x_1+x_2$ 代入 $x_1x_2=4a$，得 $x_1x_2=4(x_1+x_2)$",
            "$x_1x_2-4x_1-4x_2=0$（展开并移项）",
            "$x_1x_2-4x_1-4x_2+16=16$（两边都加 $16$，为了凑出公因式）",
            "$x_1(x_2-4)-4(x_2-4)=16$（前两项提 $x_1$，后两项提 $-4$）",
            "$(x_1-4)(x_2-4)=16$（提取公因式 $x_2-4$）"
          ],
          "why": "直接解含参数 $a$ 的方程看不出 $a$ 应该取哪些数；消去 $a$ 变成两个整数相乘等于 $16$，就能把所有可能一个个列出来。"
        },
        {
          "title": "利用 $a>0$ 确定 $x_1-4$ 和 $x_2-4$ 都是正整数",
          "work": [
            "$\\because a>0$，$\\therefore x_1+x_2=a>0$，$x_1x_2=4a>0$",
            "两数之积大于 $0$ 说明 $x_1$ 与 $x_2$ 同号，两数之和大于 $0$ 说明 $x_1$ 与 $x_2$ 都是正数",
            "$\\because x_1$，$x_2$ 都是正整数，$\\therefore x_1\\ge 1$，$x_2\\ge 1$",
            "$\\therefore x_1-4\\ge -3$，$x_2-4\\ge -3$",
            "$\\because (x_1-4)(x_2-4)=16>0$，$\\therefore x_1-4$ 与 $x_2-4$ 同号（要么都是正整数，要么都是负整数）",
            "如果 $x_1-4$ 与 $x_2-4$ 同为负数，那么 $-3\\le x_1-4\\le -1$ 且 $-3\\le x_2-4\\le -1$，乘积 $(x_1-4)(x_2-4)\\le(-3)\\times(-3)=9<16$，不可能等于 $16$",
            "$\\therefore x_1-4$ 和 $x_2-4$ 必定都是正整数"
          ],
          "why": "$16$ 也能拆成两个负整数的积，先用 $a>0$ 排除同负的情况，就能确保既不漏解也不多解。"
        },
        {
          "title": "把 $16$ 分解为两个正整数的积，求出所有 $a$ 并求和",
          "work": [
            "$\\because x_1-4$ 和 $x_2-4$ 都是整数，且 $0<x_1-4\\le x_2-4$，$(x_1-4)(x_2-4)=16$",
            "把 $16$ 写成两个正整数的乘积，共有 $3$ 种情况：",
            "① $x_1-4=1$，$x_2-4=16$，解得 $x_1=5$，$x_2=20$，此时 $a=x_1+x_2=5+20=25$",
            "② $x_1-4=2$，$x_2-4=8$，解得 $x_1=6$，$x_2=12$，此时 $a=x_1+x_2=6+12=18$",
            "③ $x_1-4=4$，$x_2-4=4$，解得 $x_1=8$，$x_2=8$，此时 $a=x_1+x_2=8+8=16$",
            "检验判别式：$a=25$、$18$、$16$ 对应的方程分别是 $(x-5)(x-20)=0$、$(x-6)(x-12)=0$、$(x-8)^2=0$，判别式均非负、均只有整数根且 $a>0$",
            "$\\therefore$ 所有满足条件的正实数 $a$ 的和为 $25+18+16=59$"
          ],
          "why": "题目允许两个整数根相等（重根也是整数根），所以 $4\\times 4$ 这一组必须算进去。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore$ 所有满足条件的正实数 $a$ 的和为 $25+18+16=59$"
      ],
      "check": "用判别式再验一遍：方程有整数根，则 $a=x_1+x_2$ 必为整数，且判别式 $\\Delta=a^2-16a$ 必须是完全平方数 $k^2$（$k\\ge 0$ 为整数）。配方得 $(a-8)^2-k^2=64$，即 $(a-8+k)(a-8-k)=64$。由 $a>0$ 且 $\\Delta=a(a-16)\\ge 0$ 得 $a\\ge 16$，且两括号之和为偶数 $2(a-8)$、乘积为偶数 $64$，故两个括号都是正偶数且 $a-8+k\\ge a-8-k$：$64=32\\times 2$ 得 $a-8=17$ 即 $a=25$；$64=16\\times 4$ 得 $a-8=10$ 即 $a=18$；$64=8\\times 8$ 得 $a-8=8$ 即 $a=16$。三数相加 $25+18+16=59$，正确。",
      "pitfalls": [
        "误以为“只有整数根”要求两个根不相等，漏掉重根 $x_1=x_2=8$ 对应的 $a=16$，会错填 $43$。",
        "没有用“正实数 $a$”检验，把负因数分解得到的 $a=-9$、$a=-2$ 也加了进去，会错填 $48$。"
      ],
      "summary": "含参一元二次方程的整数根问题：用根与系数的关系消去参数，凑出两个一次因式的乘积等于常数，再按因数分解分类讨论，别漏重根并核对参数范围。"
    },
    "9": {
      "answer": "4050",
      "knowledge": [
        {
          "name": "奇函数与偶函数的定义",
          "content": "函数定义域为 $\\mathbf{R}$ 表示自变量 $x$ 可以取任意实数。若函数 $g(x)$ 是奇函数，则对任意实数 $x$ 都有 $g(-x)=-g(x)$；若函数 $h(x)$ 是偶函数，则对任意实数 $x$ 都有 $h(-x)=h(x)$。"
        },
        {
          "name": "周期函数与分组求和",
          "content": "如果存在正数 $T$，使得对任意实数 $x$ 都有 $f(x+T)=f(x)$，那么函数值每隔 $T$ 个单位就重复一次。求很多项的和时，先算出一个周期内的和，再用总项数除以周期看有几个完整周期、余几项。"
        }
      ],
      "keys": [
        {
          "q": "定义域为 $\\mathbf{R}$",
          "m": "表示自变量 $x$ 可以取任意实数，所以后面的变量替换和代入 $x=0$、$1$、$2$ 都成立。",
          "at": [
            [
              1,
              "因为 $f(x)$ 的定义域为 $\\mathbf{R}$，$x$ 可以取任意实数"
            ]
          ]
        },
        {
          "q": "$f(x+2)-2$ 是奇函数",
          "m": "把式子里的 $x$ 换成 $-x$ 后，整个式子变成原来的相反数，得到 $f(2-x)+f(2+x)=4$。",
          "at": [
            [
              1,
              "$\\because g(x)=f(x+2)-2$ 是奇函数"
            ]
          ]
        },
        {
          "q": "$f(x+1)$ 是偶函数",
          "m": "把式子里的 $x$ 换成 $-x$ 后，函数值不变，得到 $f(1-x)=f(1+x)$，进一步可化为 $f(2-x)=f(x)$。",
          "at": [
            [
              1,
              "$\\because h(x)=f(x+1)$ 是偶函数"
            ]
          ]
        },
        {
          "q": "$f(1)=0$",
          "m": "已知 $x=1$ 时的函数值为 $0$，代入 $f(x)+f(x+2)=4$ 即可算出 $f(3)$，再结合 $f(2)$ 和 $f(4)$ 凑齐一个周期的和。",
          "at": [
            [
              3,
              "$\\because f(1)=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$f(1)+f(2)+\\cdots+f(2026)$ 的值",
          "m": "先找出周期和一个周期的和，再把 $2026$ 项按周期分组相加。"
        }
      ],
      "idea": "先把奇函数、偶函数条件分别翻译成含 $f$ 的等式，联立推导出 $f(x)+f(x+2)=4$ 与周期 $f(x+4)=f(x)$；再算出 $f(1)$、$f(2)$、$f(3)$、$f(4)$ 及一个周期的和，最后把 $2026$ 项分组求和。",
      "steps": [
        {
          "title": "把奇函数和偶函数条件翻译成关于 $f$ 的等式",
          "work": [
            "记 $g(x)=f(x+2)-2$，$h(x)=f(x+1)$，因为 $f(x)$ 的定义域为 $\\mathbf{R}$，$x$ 可以取任意实数",
            "$\\because g(x)=f(x+2)-2$ 是奇函数",
            "$\\therefore g(-x)=-g(x)$（奇函数的定义：把自变量 $x$ 换成 $-x$，函数值变为相反数）",
            "$f(-x+2)-2=-[f(x+2)-2]$（代入 $g(x)$ 的表达式）",
            "$f(2-x)-2=-f(2+x)+2$（去括号）",
            "$f(2-x)+f(2+x)=4$（移项，记为①式）",
            "$\\because h(x)=f(x+1)$ 是偶函数",
            "$\\therefore h(-x)=h(x)$（偶函数的定义：把自变量 $x$ 换成 $-x$，函数值不变）",
            "$f(-x+1)=f(x+1)$，即 $f(1-x)=f(1+x)$（记为②式）"
          ],
          "why": "题目说的是“$f(x+2)-2$ 是奇函数”“$f(x+1)$ 是偶函数”，不是 $f(x)$ 本身是奇函数或偶函数，设出 $g(x)$ 和 $h(x)$ 替换 $x$ 为 $-x$ 才不会弄错符号。"
        },
        {
          "title": "联立①式和②式，推出 $f(x)+f(x+2)=4$ 和周期 $4$",
          "work": [
            "把②式 $f(1-x)=f(1+x)$ 中的自变量改记为 $t$，得 $f(1-t)=f(1+t)$，再令 $t=x-1$（$x$ 为任意实数）",
            "左边括号里 $1-(x-1)=2-x$，右边括号里 $1+(x-1)=x$",
            "$\\therefore f(2-x)=f(x)$（记为③式）",
            "把③式中的 $f(2-x)$ 换成 $f(x)$，代入①式 $f(2-x)+f(2+x)=4$",
            "得 $f(x)+f(x+2)=4$（记为④式）",
            "在④式中把 $x$ 换成 $x+2$，得 $f(x+2)+f(x+4)=4$（记为⑤式）",
            "由④式得 $f(x)=4-f(x+2)$，由⑤式得 $f(x+4)=4-f(x+2)$",
            "$\\therefore f(x+4)=f(x)$（等量代换），即自变量 $x$ 每增加 $4$，函数值 $f(x)$ 就重复一次（周期为 $4$）"
          ],
          "why": "①式里有 $f(2-x)$，把②式变形出 $f(2-x)=f(x)$ 就能消去 $2-x$，直接得到相邻隔 $2$ 项的和恒等于 $4$，再隔 $2$ 项就回到原值。"
        },
        {
          "title": "算出前 $4$ 项的值及一个周期的和",
          "work": [
            "在①式 $f(2-x)+f(2+x)=4$ 中令 $x=0$，得 $f(2)+f(2)=4$",
            "$\\therefore f(2)=2$（两边都除以 $2$）",
            "$\\because f(1)=0$，在④式 $f(x)+f(x+2)=4$ 中令 $x=1$，得 $f(1)+f(3)=4$",
            "$\\therefore f(3)=4-f(1)=4-0=4$",
            "在④式中令 $x=2$，得 $f(2)+f(4)=4$",
            "$\\therefore f(4)=4-f(2)=4-2=2$",
            "$\\therefore$ 一个周期 $4$ 项的和为 $f(1)+f(2)+f(3)+f(4)=0+2+4+2=8$"
          ],
          "why": "每连续 $4$ 项都按 $0$、$2$、$4$、$2$ 循环，求出这 $4$ 项就能算清任意多项的和。"
        },
        {
          "title": "把 $2026$ 项按周期 $4$ 分组求和",
          "work": [
            "$2026=4\\times 506+2$（$2026$ 除以 $4$，商 $506$ 余 $2$）",
            "所以 $f(1)+f(2)+\\cdots+f(2026)$ 包含 $506$ 个完整的 $4$ 项周期，最后还剩下 $f(2025)$ 和 $f(2026)$ 两项",
            "$\\because f(x+4)=f(x)$",
            "$\\therefore f(2025)=f(4\\times 506+1)=f(1)=0$，$f(2026)=f(4\\times 506+2)=f(2)=2$（反复用 $f(x+4)=f(x)$ 每次把括号里的数减 $4$）",
            "$\\therefore f(1)+f(2)+\\cdots+f(2026)=506\\times 8+f(1)+f(2)=4048+0+2=4050$"
          ],
          "why": "有规律地循环相加时，用总项数除以周期数，完整周期直接相乘，再把余下的几项单独补上。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\therefore f(1)+f(2)+\\cdots+f(2026)=506\\times 8+f(1)+f(2)=4048+0+2=4050$"
      ],
      "check": "换一种配对方式验证前 $2024$ 项：由 $f(x)+f(x+2)=4$，把 $1$～$2024$ 每 $4$ 项分成两组，例如 $f(1)+f(3)=4$、$f(2)+f(4)=4$，每组 $2$ 项和为 $4$，共有 $2024\\div 2=1012$ 组，和为 $1012\\times 4=4048$；再加上 $f(2025)+f(2026)=f(1)+f(2)=0+2=2$，总和为 $4048+2=4050$，与周期求和完全一致。",
      "pitfalls": [
        "把“$f(x+2)-2$ 是奇函数”错写成 $f(-x-2)-2=-[f(x+2)-2]$。奇函数只把自变量 $x$ 变成 $-x$，括号里的 $+2$ 不变号。",
        "算出 $2026=4\\times 506+2$ 后，忘记把余下的 $f(1)+f(2)=2$ 加上，误填 $4048$；或者误把 $f(2)$ 当成 $0$。"
      ],
      "summary": "已知平移后的奇偶性求函数多步求和：先按定义只把 $x$ 换成 $-x$ 写出两个关系式，通过变量替换联立推出周期，再算清一个周期的和与余项。"
    },
    "10": {
      "answer": "（1）对 $a\\ge 0$，$b\\ge 0$，$c\\ge 0$，有 $a^3+b^3+c^3\\ge 3abc$，当且仅当 $a=b=c$ 时取等号；（2）① $AB=\\dfrac{1}{\\cos\\alpha}+\\dfrac{8}{\\sin\\alpha}$；② $5\\sqrt{5}$",
      "knowledge": [
        {
          "name": "立方和公式与作差配方法",
          "content": "立方和公式 $u^3+v^3=(u+v)(u^2-uv+v^2)$；完全立方公式 $(a+b)^3=a^3+3a^2b+3ab^2+b^3$。证明不等式 $A\\ge B$ 时，常作差 $A-B$，通过因式分解和配方写成非负数的积与平方和，再判断取等条件。"
        },
        {
          "name": "锐角三角函数及同角关系",
          "content": "在直角三角形中，锐角 $\\alpha$ 满足 $\\sin\\alpha=\\dfrac{\\text{对边}}{\\text{斜边}}$，$\\cos\\alpha=\\dfrac{\\text{邻边}}{\\text{斜边}}$，$\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}$；由勾股定理两边除以斜边平方，可得 $\\sin^2\\alpha+\\cos^2\\alpha=1$。"
        },
        {
          "name": "三元基本不等式（由第（1）问推出）",
          "content": "在 $a^3+b^3+c^3\\ge 3abc$（$a,b,c\\ge 0$）中令 $a=\\sqrt[3]{x}$、$b=\\sqrt[3]{y}$、$c=\\sqrt[3]{z}$（$x,y,z\\ge 0$），可得 $x+y+z\\ge 3\\sqrt[3]{xyz}$，当且仅当 $x=y=z$ 时取等号。拆项使三项乘积为常数且三项同时相等时用来求最小值。"
        }
      ],
      "keys": [
        {
          "q": "由平方非负",
          "m": "提示我们第（1）问通过作差和配方，把 $a^3+b^3+c^3-3abc$ 变成含有平方和的形式来证明非负。",
          "at": [
            [
              1,
              "$=\\dfrac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2]$"
            ]
          ]
        },
        {
          "q": "$a\\ge 0$，$b\\ge 0$，$c\\ge 0$",
          "m": "保证 $a+b+c\\ge 0$，并且当 $a+b+c=0$ 时必有 $a=b=c=0$，这样取等号的条件才能统一成 $a=b=c$。",
          "at": [
            [
              2,
              "$\\because a\\ge 0$，$b\\ge 0$，$c\\ge 0$"
            ]
          ]
        },
        {
          "q": "过点 $M(1,8)$",
          "m": "点 $M$ 到 $y$ 轴的水平距离是 $1$，到 $x$ 轴的竖直距离是 $8$，作两条垂线就能构造两个直角三角形。",
          "at": [
            [
              3,
              "$\\because$ 点 $M$ 的坐标为 $(1,8)$"
            ]
          ]
        },
        {
          "q": "交 $x$ 轴的正半轴于点 $A$，交 $y$ 轴的正半轴于点 $B$",
          "m": "点 $M(1,8)$ 在第一象限，所以点 $M$ 在线段 $AB$ 上（$AB=AM+BM$），且 $\\angle MAO=\\alpha$ 是锐角（$0^\\circ<\\alpha<90^\\circ$）。",
          "at": [
            [
              3,
              "$\\because$ 点 $A$ 在 $x$ 轴正半轴上，点 $B$ 在 $y$ 轴正半轴上，点 $M(1,8)$ 在第一象限"
            ]
          ]
        },
        {
          "q": "$\\angle MAO=\\alpha$",
          "m": "借助平行线的同位角，可以把 $\\alpha$ 同时放进 $\\mathrm{Rt}\\triangle MCA$ 和 $\\mathrm{Rt}\\triangle BDM$ 两个直角三角形里。",
          "at": [
            [
              3,
              "$\\therefore\\angle BMD=\\angle MAO=\\alpha$（两直线平行，同位角相等，图中绿色角弧）"
            ]
          ]
        },
        {
          "q": "可利用第一问结论",
          "m": "把 $AB^2$ 化成只含 $t=\\tan\\alpha$ 的式子后，按第（1）问推出的 $x+y+z\\ge 3\\sqrt[3]{xyz}$ 拆项消去 $t$。",
          "at": [
            [
              5,
              "利用第（1）问结论，对任意 $x\\ge 0$，$y\\ge 0$，$z\\ge 0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a^3+b^3+c^3\\ge 3abc$",
          "m": "既要证出大于等于，也要严格说明当且仅当 $a=b=c$ 时取等号。"
        },
        {
          "goal": true,
          "q": "用 $\\alpha$ 表示 $AB$ 的长度",
          "m": "分别用 $\\alpha$ 表示 $AM$ 和 $BM$，再相加。"
        },
        {
          "goal": true,
          "q": "$AB$ 长度的最小值",
          "m": "求出 $AB$ 的最小数值，并验证取等条件对应的锐角 $\\alpha$ 确实存在。"
        }
      ],
      "idea": "第（1）问作差 $a^3+b^3+c^3-3abc$，用立方和公式因式分解再配方成平方和。第（2）问①过 $M$ 向两坐标轴作垂线，在两个直角三角形中分别表示 $AM$ 和 $BM$ 再相加；②把 $AB^2$ 借助 $\\sin^2\\alpha+\\cos^2\\alpha=1$ 化成关于 $t=\\tan\\alpha$ 的式子，再用第（1）问的三元基本不等式拆项求最小值。",
      "steps": [
        {
          "title": "（1）作差因式分解，配成平方和形式",
          "work": [
            "先对 $a^3+b^3+c^3-3abc$ 进行因式分解：",
            "由 $(a+b)^3=a^3+3a^2b+3ab^2+b^3$，得 $a^3+b^3=(a+b)^3-3ab(a+b)$",
            "$\\therefore a^3+b^3+c^3-3abc=(a+b)^3+c^3-3ab(a+b)-3abc$",
            "$=[(a+b)^3+c^3]-3ab(a+b+c)$（后两项提取公因式 $-3ab$）",
            "$=(a+b+c)[(a+b)^2-(a+b)c+c^2]-3ab(a+b+c)$（对前两项用立方和公式 $u^3+v^3=(u+v)(u^2-uv+v^2)$）",
            "$=(a+b+c)(a^2+2ab+b^2-ac-bc+c^2-3ab)$（提取公因式 $a+b+c$ 并展开）",
            "$=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$（合并同类项）",
            "$=\\dfrac{1}{2}(a+b+c)(2a^2+2b^2+2c^2-2ab-2bc-2ca)$（括号内乘 $2$，括号外乘 $\\dfrac{1}{2}$）",
            "$=\\dfrac{1}{2}(a+b+c)[(a^2-2ab+b^2)+(b^2-2bc+c^2)+(c^2-2ca+a^2)]$（把 $2a^2$、$2b^2$、$2c^2$ 各拆成两份）",
            "$=\\dfrac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2]$（三个完全平方式）"
          ],
          "why": "仿照题干中“由平方非负”的思路，只要把差式化成 $(a+b+c)$ 与三个完全平方之和的乘积，符号就一目了然。"
        },
        {
          "title": "（1）判断非负性，并说明什么时候取等号",
          "work": [
            "$\\because a\\ge 0$，$b\\ge 0$，$c\\ge 0$",
            "$\\therefore a+b+c\\ge 0$",
            "又因为 $(a-b)^2\\ge 0$，$(b-c)^2\\ge 0$，$(c-a)^2\\ge 0$（任意实数的平方非负）",
            "$\\therefore(a-b)^2+(b-c)^2+(c-a)^2\\ge 0$",
            "$\\therefore\\dfrac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2]\\ge 0$（两个非负数的乘积非负）",
            "$\\therefore a^3+b^3+c^3-3abc\\ge 0$，即 $a^3+b^3+c^3\\ge 3abc$",
            "讨论等号成立的条件：乘积等于 $0$ 当且仅当 $a+b+c=0$ 或 $(a-b)^2+(b-c)^2+(c-a)^2=0$",
            "若 $a+b+c=0$，由 $a\\ge 0$，$b\\ge 0$，$c\\ge 0$ 得 $a=b=c=0$，满足 $a=b=c$",
            "若 $(a-b)^2+(b-c)^2+(c-a)^2=0$，由三个平方都非负得 $a-b=0$，$b-c=0$，$c-a=0$，即 $a=b=c$",
            "反过来，当 $a=b=c$ 时，左边 $a^3+b^3+c^3=3a^3$，右边 $3abc=3a^3$，等号成立",
            "$\\therefore$ 当且仅当 $a=b=c$ 时取等号，证毕"
          ],
          "why": "两个因式相乘为 $0$ 有两种可能，把 $a+b+c=0$ 这种可能也交代清楚，证明才完全严密。"
        },
        {
          "title": "（2）① 过点 $M$ 作两条垂线，用 $\\alpha$ 表示 $AB$",
          "work": [
            "过点 $M$ 作 $MC\\perp x$ 轴于点 $C$（图中红色虚线），作 $MD\\perp y$ 轴于点 $D$（图中蓝色虚线）",
            "$\\because$ 点 $M$ 的坐标为 $(1,8)$",
            "$\\therefore MC=8$，$MD=1$（第一象限内的点到 $x$ 轴的距离等于纵坐标，到 $y$ 轴的距离等于横坐标）",
            "$\\because$ 点 $A$ 在 $x$ 轴正半轴上，点 $B$ 在 $y$ 轴正半轴上，点 $M(1,8)$ 在第一象限",
            "$\\therefore$ 点 $M$ 在线段 $AB$ 上，$AB=AM+BM$，且 $\\angle MAO=\\alpha$ 满足 $0^\\circ<\\alpha<90^\\circ$",
            "$\\because MD\\perp y$ 轴，$OA$ 在 $x$ 轴上且 $x$ 轴 $\\perp y$ 轴",
            "$\\therefore MD\\parallel OA$（垂直于同一条直线的两条直线互相平行）",
            "$\\therefore\\angle BMD=\\angle MAO=\\alpha$（两直线平行，同位角相等，图中绿色角弧）",
            "在 $\\mathrm{Rt}\\triangle MCA$（图中红色阴影三角形）中，$\\angle MCA=90^\\circ$，$\\angle MAC=\\alpha$，$MC=8$",
            "$\\because\\sin\\alpha=\\dfrac{MC}{AM}=\\dfrac{8}{AM}$，$\\therefore AM=\\dfrac{8}{\\sin\\alpha}$",
            "在 $\\mathrm{Rt}\\triangle BDM$（图中蓝色阴影三角形）中，$\\angle BDM=90^\\circ$，$\\angle BMD=\\alpha$，$MD=1$",
            "$\\because\\cos\\alpha=\\dfrac{MD}{BM}=\\dfrac{1}{BM}$，$\\therefore BM=\\dfrac{1}{\\cos\\alpha}$",
            "$\\therefore AB=BM+AM=\\dfrac{1}{\\cos\\alpha}+\\dfrac{8}{\\sin\\alpha}$"
          ],
          "why": "点 $M(1,8)$ 把 $AB$ 分成 $BM$ 和 $AM$ 两段，作垂线后 $MD=1$ 是 $\\alpha$ 的邻边、$MC=8$ 是 $\\alpha$ 的对边，正好分别用余弦和正弦表示出两段斜边。"
        },
        {
          "title": "（2）② 把 $AB^2$ 化成关于 $t=\\tan\\alpha$ 的式子",
          "work": [
            "由①得 $AB=\\dfrac{1}{\\cos\\alpha}+\\dfrac{8}{\\sin\\alpha}$，两边平方得：",
            "$AB^2=\\left(\\dfrac{1}{\\cos\\alpha}+\\dfrac{8}{\\sin\\alpha}\\right)^2=\\dfrac{1}{\\cos^2\\alpha}+\\dfrac{16}{\\sin\\alpha\\cos\\alpha}+\\dfrac{64}{\\sin^2\\alpha}$（完全平方公式）",
            "设 $t=\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}$，因为 $0^\\circ<\\alpha<90^\\circ$，所以 $t>0$",
            "把上面三项分子中的 $1$ 都换成 $\\sin^2\\alpha+\\cos^2\\alpha$（同角三角函数关系 $\\sin^2\\alpha+\\cos^2\\alpha=1$）：",
            "$\\dfrac{1}{\\cos^2\\alpha}=\\dfrac{\\sin^2\\alpha+\\cos^2\\alpha}{\\cos^2\\alpha}=\\dfrac{\\sin^2\\alpha}{\\cos^2\\alpha}+1=\\tan^2\\alpha+1=t^2+1$",
            "$\\dfrac{16}{\\sin\\alpha\\cos\\alpha}=\\dfrac{16(\\sin^2\\alpha+\\cos^2\\alpha)}{\\sin\\alpha\\cos\\alpha}=16\\dfrac{\\sin\\alpha}{\\cos\\alpha}+16\\dfrac{\\cos\\alpha}{\\sin\\alpha}=16t+\\dfrac{16}{t}$",
            "$\\dfrac{64}{\\sin^2\\alpha}=\\dfrac{64(\\sin^2\\alpha+\\cos^2\\alpha)}{\\sin^2\\alpha}=64+64\\dfrac{\\cos^2\\alpha}{\\sin^2\\alpha}=64+\\dfrac{64}{t^2}$",
            "三项相加，得 $AB^2=(t^2+1)+\\left(16t+\\dfrac{16}{t}\\right)+\\left(64+\\dfrac{64}{t^2}\\right)=65+\\left(t^2+\\dfrac{16}{t}\\right)+\\left(\\dfrac{64}{t^2}+16t\\right)$"
          ],
          "why": "$\\sin\\alpha$ 和 $\\cos\\alpha$ 两个量混在一起不好直接用不等式；平方后用 $\\sin^2\\alpha+\\cos^2\\alpha=1$ 就能全部统一成单个正数 $t=\\tan\\alpha$。"
        },
        {
          "title": "（2）② 运用第（1）问结论拆项求最小值",
          "work": [
            "利用第（1）问结论，对任意 $x\\ge 0$，$y\\ge 0$，$z\\ge 0$，令 $a=\\sqrt[3]{x}$，$b=\\sqrt[3]{y}$，$c=\\sqrt[3]{z}$ 代入 $a^3+b^3+c^3\\ge 3abc$，得 $x+y+z\\ge 3\\sqrt[3]{xyz}$，当且仅当 $x=y=z$ 时取等号",
            "对第一组 $t^2+\\dfrac{16}{t}$：为了让乘积消去 $t^2$，把 $\\dfrac{16}{t}$ 均分成 $\\dfrac{8}{t}+\\dfrac{8}{t}$",
            "$t^2+\\dfrac{8}{t}+\\dfrac{8}{t}\\ge 3\\sqrt[3]{t^2\\cdot\\dfrac{8}{t}\\cdot\\dfrac{8}{t}}=3\\sqrt[3]{64}=3\\times 4=12$（三元基本不等式），当且仅当 $t^2=\\dfrac{8}{t}$ 即 $t^3=8$、$t=2$ 时取等号",
            "对第二组 $\\dfrac{64}{t^2}+16t$：为了让乘积消去 $\\dfrac{1}{t^2}$，把 $16t$ 均分成 $8t+8t$",
            "$\\dfrac{64}{t^2}+8t+8t\\ge 3\\sqrt[3]{\\dfrac{64}{t^2}\\cdot 8t\\cdot 8t}=3\\sqrt[3]{4^3\\times 2^3\\times 2^3}=3\\times 16=48$（三元基本不等式），当且仅当 $\\dfrac{64}{t^2}=8t$ 即 $t^3=8$、$t=2$ 时取等号",
            "两组都在 $t=2$ 时同时取到等号",
            "$\\therefore AB^2=65+\\left(t^2+\\dfrac{8}{t}+\\dfrac{8}{t}\\right)+\\left(\\dfrac{64}{t^2}+8t+8t\\right)\\ge 65+12+48=125$",
            "$\\because AB>0$，$\\therefore AB\\ge\\sqrt{125}=5\\sqrt{5}$",
            "当 $t=\\tan\\alpha=2$ 时，存在锐角 $\\alpha$（$0^\\circ<\\alpha<90^\\circ$）使等号成立，所以 $AB$ 长度的最小值为 $5\\sqrt{5}$"
          ],
          "why": "$t^2$ 需要配两个 $\\dfrac{1}{t}$ 才能把 $t$ 消干净，$\\dfrac{64}{t^2}$ 需要配两个 $t$ 才能把 $t$ 消干净，而且两组取等号的条件恰好都是 $t=2$，正好能同时取最小。"
        }
      ],
      "crux": 5,
      "end": [
        5,
        "所以 $AB$ 长度的最小值为 $5\\sqrt{5}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 478.5\"><polygon points=\"68.68,68.68 68.68,126.14 104.59,126.14\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"104.59,126.14 104.59,413.41 284.14,413.41\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"22\" y1=\"413.41\" x2=\"338\" y2=\"413.41\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"68.68\" y1=\"456.5\" x2=\"68.68\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M338,413.41 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M68.68,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"49.29\" y1=\"37.66\" x2=\"303.53\" y2=\"444.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"104.59\" y1=\"126.14\" x2=\"104.59\" y2=\"413.41\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"104.59\" y1=\"126.14\" x2=\"68.68\" y2=\"126.14\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"334\" y=\"431.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"76.68\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"54.68\" y=\"429.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"104.59,404.41 113.59,404.41 113.59,413.41\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"68.68,118.14 76.68,118.14 76.68,126.14\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M262.14,413.41 A22,22 0 0,1 272.48,394.75\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M90.59,126.14 A14,14 0 0,1 97.17,114.26\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"246.43\" y=\"403.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\">α</text><text x=\"80.17\" y=\"114.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">α</text><circle cx=\"284.14\" cy=\"413.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"292.14\" y=\"407.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"68.68\" cy=\"68.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.68\" y=\"73.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"104.59\" cy=\"126.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"113.59\" y=\"122.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">M(1, 8)</text><circle cx=\"104.59\" cy=\"413.41\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"99.59\" y=\"431.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"68.68\" cy=\"126.14\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"49.68\" y=\"131.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D</text><text x=\"82.64\" y=\"141.14\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"90.59\" y=\"274.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">8</text></svg>",
          "caption": "过点 $M(1,8)$ 作 $MC\\perp x$ 轴、$MD\\perp y$ 轴，把 $AB$ 拆成两个直角三角形的斜边",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $MC\\perp x$ 轴（长 $8$）及 $\\mathrm{Rt}\\triangle MCA$，用于求 $AM=\\dfrac{8}{\\sin\\alpha}$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "辅助线 $MD\\perp y$ 轴（长 $1$）及 $\\mathrm{Rt}\\triangle BDM$，用于求 $BM=\\dfrac{1}{\\cos\\alpha}$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "同位角 $\\angle BMD=\\angle MAO=\\alpha$"
            }
          ]
        }
      ],
      "check": "验证取等号时的具体点坐标：当 $\\tan\\alpha=2$ 时，在 $\\mathrm{Rt}\\triangle BDM$ 中 $BD=MD\\cdot\\tan\\alpha=1\\times 2=2$，所以 $OB=8+2=10$，即 $B(0,10)$；在 $\\mathrm{Rt}\\triangle MCA$ 中 $CA=\\dfrac{MC}{\\tan\\alpha}=\\dfrac{8}{2}=4$，所以 $OA=1+4=5$，即 $A(5,0)$。直线 $AB$ 表达式为 $y=-2x+10$，把 $x=1$ 代入得 $y=8$，确实经过 $M(1,8)$；此时由勾股定理得 $AB=\\sqrt{OA^2+OB^2}=\\sqrt{5^2+10^2}=\\sqrt{125}=5\\sqrt{5}$，与第（2）②问算出的最小值一致。",
      "pitfalls": [
        "第（1）问证明取等号条件时，只讨论了平方和为 $0$，忘记说明 $a+b+c=0$ 也会推出 $a=b=c=0$，逻辑不够完整。",
        "第（2）①问把 $\\sin\\alpha$ 和 $\\cos\\alpha$ 对应的边弄反，误写成 $BM=\\dfrac{1}{\\sin\\alpha}$、$AM=\\dfrac{8}{\\cos\\alpha}$；看清 $MD=1$ 是 $\\angle BMD$ 的邻边，$MC=8$ 是 $\\angle MAC$ 的对边。",
        "第（2）②问没有拆成三项而是直接对两项用基本不等式，会导致两组取等号时的 $t$ 值不同，无法同时取等。"
      ],
      "summary": "含三项的不等式证明常作差配成平方和；求过定点的直线在两坐标轴间截得线段 $AB$ 的最小值，可先作垂线用角表示 $AB$，平方化成 $\\tan\\alpha$ 的式子再用三元基本不等式拆项。"
    }
  }
};
