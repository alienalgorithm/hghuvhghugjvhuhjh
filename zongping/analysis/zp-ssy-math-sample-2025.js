/* 2025年山东省实验中学推荐生自主招生数学样题 · 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-ssy-math-sample-2025"] = {
  "q": {
    "1": {
      "answer": "$1+2\\sqrt{2}$",
      "knowledge": [
        {
          "name": "基本不等式（均值不等式）",
          "content": "对任意正实数 $a,b$，有 $a+b\\ge 2\\sqrt{ab}$，当且仅当 $a=b$ 时等号成立。当两项乘积为定值（如互为倒数结构）时，用它可直接求最小值，但必须验证“一正、二定、三相等”。"
        },
        {
          "name": "常数代换裂项技巧",
          "content": "已知线性定值条件（如 $2m+n=2$），求分式和的最值时，把常数 $2$ 拆成与分母匹配的组合 $m+(m+n)$ 代入分子，就能裂出“常数 $+$ 互为倒数型的两项”。"
        }
      ],
      "keys": [
        {
          "q": "$m>0$，$n>0$",
          "m": "保证 $m$ 和 $m+n$ 都是正数，满足基本不等式的“一正”前提，最后也要检验取等时 $m,n$ 是否均为正。",
          "at": [
            [
              2,
              "$\\because m>0$，$n>0$"
            ],
            [
              3,
              "满足 $m>0$，$n>0$"
            ]
          ]
        },
        {
          "q": "$2m+n=2$",
          "m": "改写为 $m+(m+n)=2$，把第一项的分子 $2$ 替换掉，正好裂出与 $\\dfrac{2m}{m+n}$ 积为定值的 $\\dfrac{m+n}{m}$。",
          "at": [
            [
              1,
              "$2m+n=m+(m+n)=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{2}{m}+\\dfrac{2m}{m+n}$ 的最小值",
          "m": "把原式变形为“常数 $+$ 两正项（乘积为定值）”后用均值不等式，并验证等号可取。"
        }
      ],
      "idea": "观察第二项分母为 $m+n$、分子含 $m$，于是把已知条件 $2m+n=2$ 改写成 $m+(m+n)=2$ 代换第一项的分子 $2$，立刻裂出 $1+\\dfrac{m+n}{m}+\\dfrac{2m}{m+n}$，再用基本不等式一步求最小值并验证取等条件。",
      "steps": [
        {
          "title": "拆分条件并代换分子",
          "work": [
            "由已知得 $2m+n=m+(m+n)=2$",
            "将分子中的 $2$ 替换为 $m+(m+n)$：",
            "$\\dfrac{2}{m}+\\dfrac{2m}{m+n}=\\dfrac{m+(m+n)}{m}+\\dfrac{2m}{m+n}$",
            "$=1+\\dfrac{m+n}{m}+\\dfrac{2m}{m+n}$"
          ],
          "why": "第二项是 $\\dfrac{2m}{m+n}$，若能从第一项 $\\dfrac{2}{m}$ 里拆出 $\\dfrac{m+n}{m}$，两项相乘恰好消去所有字母。"
        },
        {
          "title": "应用基本不等式求下界",
          "work": [
            "$\\because m>0$，$n>0$，$\\therefore \\dfrac{m+n}{m}>0$，$\\dfrac{2m}{m+n}>0$",
            "由基本不等式得 $\\dfrac{m+n}{m}+\\dfrac{2m}{m+n}\\ge 2\\sqrt{\\dfrac{m+n}{m}\\cdot\\dfrac{2m}{m+n}}=2\\sqrt{2}$",
            "故 $\\dfrac{2}{m}+\\dfrac{2m}{m+n}\\ge 1+2\\sqrt{2}$"
          ],
          "why": "两项均为正数且乘积为常数 $2$，直接触发基本不等式 $a+b\\ge 2\\sqrt{ab}$。"
        },
        {
          "title": "检验等号成立条件",
          "work": [
            "当且仅当 $\\dfrac{m+n}{m}=\\dfrac{2m}{m+n}$，即 $(m+n)^2=2m^2$ 时取等号",
            "结合 $m+n>0$、$m>0$，得 $m+n=\\sqrt{2}m$",
            "与 $2m+n=2$ 联立：$(1+\\sqrt{2})m=2\\implies m=2\\sqrt{2}-2>0$",
            "$n=2-2m=6-4\\sqrt{2}>0$，满足 $m>0$，$n>0$",
            "因此原式的最小值为 $1+2\\sqrt{2}$"
          ],
          "why": "均值不等式必须检验“三相等”：若求出的 $m$ 或 $n$ 不在正数范围内，下界就取不到。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "最小值为 $1+2\\sqrt{2}$"
      ],
      "pitfalls": [
        "直接对 $\\dfrac{2}{m}+\\dfrac{2m}{m+n}$ 硬套均值不等式得到 $2\\sqrt{\\dfrac{4}{m+n}}$，分母仍含变量无法定值，必须先利用 $2m+n=2$ 凑出乘积为常数的结构。",
        "算出下界 $1+2\\sqrt{2}$ 后不做取等检验；若条件改为 $m\\ge 1$，则等号点 $m=2\\sqrt{2}-2\\approx 0.83$ 会越界。"
      ],
      "summary": "条件最值求分式和：先把常数拆成与分母同结构的和，裂出互为倒数的两项后用基本不等式，最后必检“一正二定三相等”。"
    },
    "2": {
      "answer": "$36^\\circ$",
      "knowledge": [
        {
          "name": "黄金三角形及其性质",
          "content": "顶角为 $36^\\circ$、底角为 $72^\\circ$ 的等腰三角形称为黄金三角形，它的底边与腰的比等于黄金分割比 $\\dfrac{\\sqrt{5}-1}{2}$；反之，若等腰三角形的底边 $b$ 与腰 $a$ 满足 $b^2+ab=a^2$（即 $\\dfrac{b}{a}=\\dfrac{\\sqrt{5}-1}{2}$），则其顶角必为 $36^\\circ$。"
        },
        {
          "name": "利用相似三角形倒角",
          "content": "在腰 $AC$ 上截取 $AE=BC$ 后，把 $a(a-b)=b^2$ 改写成比例式 $\\dfrac{BC}{AC}=\\dfrac{EC}{BC}$，再结合公共角 $\\angle C$ 即可用 SAS 证出小等腰三角形与大等腰三角形相似。"
        }
      ],
      "keys": [
        {
          "q": "在直线 $l$ 上依次排列的三点 $B,C,D$",
          "m": "点 $C$ 在线段 $BD$ 上，因此 $BD=BC+CD$，$CD+BD=BC+2CD$。",
          "at": [
            [
              1,
              "$BD=a+b$，$CD+BD=2a+b$"
            ]
          ]
        },
        {
          "q": "$AB=AC=CD$",
          "m": "设公共长度为 $a$，既能消元化简分式方程，又说明 $\\triangle ABC$ 是以 $A$ 为顶点的等腰三角形。",
          "at": [
            [
              1,
              "设 $AB=AC=CD=a>0$"
            ],
            [
              3,
              "$\\because AB=AC$"
            ]
          ]
        },
        {
          "q": "$\\dfrac{1}{CD}=\\dfrac{1}{BD}+\\dfrac{1}{CD+BD}$",
          "m": "代入 $a,b$ 去分母化简，立刻得到黄金比例关系 $b^2+ab-a^2=0$。",
          "at": [
            [
              1,
              "$\\dfrac{1}{a}=\\dfrac{1}{a+b}+\\dfrac{1}{2a+b}=\\dfrac{3a+2b}{(a+b)(2a+b)}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle BAC=$",
          "m": "由边长比例关系构造相似等腰三角形，设 $\\angle BAC=\\alpha$ 列内角和方程求解。"
        }
      ],
      "idea": "设 $AB=AC=CD=a$、$BC=b$，把分式条件去分母化出核心等式 $b^2+ab=a^2$（即 $a(a-b)=b^2$）；随后在 $AC$ 上截点 $E$ 使 $AE=b$，利用 SAS 证得 $\\triangle BCE\\sim\\triangle ACB$，再顺着等腰三角形底角相等推出 $5\\angle BAC=180^\\circ$。",
      "steps": [
        {
          "title": "设参化简分式条件",
          "work": [
            "设 $AB=AC=CD=a>0$，$BC=b>0$",
            "因 $B,C,D$ 在直线 $l$ 上依次排列，故 $BD=a+b$，$CD+BD=2a+b$",
            "代入已知等式：$\\dfrac{1}{a}=\\dfrac{1}{a+b}+\\dfrac{1}{2a+b}=\\dfrac{3a+2b}{(a+b)(2a+b)}$",
            "交叉相乘得 $(a+b)(2a+b)=a(3a+2b)$",
            "展开整理：$2a^2+3ab+b^2=3a^2+2ab\\implies b^2+ab-a^2=0$",
            "移项变形得 $b^2=a(a-b)$（且由 $b^2<a^2$ 知 $b<a$）"
          ],
          "why": "条件给出的是四条线段的倒数关系，全部用 $a,b$ 表示后能消成关于 $a,b$ 的齐次方程。"
        },
        {
          "title": "构造点 $E$ 证明 $\\triangle BCE\\sim\\triangle ACB$",
          "work": [
            "在边 $AC$ 上取一点 $E$，使 $AE=BC=b$，连接 $BE$",
            "则 $EC=AC-AE=a-b$",
            "由第 1 步 $b^2=a(a-b)$ 得 $BC^2=AC\\cdot EC$，即 $\\dfrac{BC}{AC}=\\dfrac{EC}{BC}$",
            "又 $\\angle BCE=\\angle ACB$（公共角）",
            "$\\therefore \\triangle BCE\\sim\\triangle ACB$（SAS）"
          ],
          "why": "看到乘积式 $BC^2=AC\\cdot(AC-BC)$，自然在长边 $AC$ 上截出 $AE=BC$，让 $a-b$ 变成真实线段 $EC$，从而触发母子型相似。"
        },
        {
          "title": "等腰三角形倒角求 $\\angle BAC$",
          "work": [
            "$\\because \\triangle BCE\\sim\\triangle ACB$ 且 $AB=AC$，$\\therefore BE=BC=b=AE$",
            "设 $\\angle BAC=\\alpha$",
            "在等腰 $\\triangle ABE$ 中，$AE=BE\\implies \\angle ABE=\\angle BAC=\\alpha$",
            "由外角定理得 $\\angle BEC=\\angle BAC+\\angle ABE=2\\alpha$",
            "在等腰 $\\triangle BCE$ 中，$BE=BC\\implies \\angle C=\\angle BEC=2\\alpha$",
            "$\\because AB=AC$，$\\therefore \\angle ABC=\\angle C=2\\alpha$",
            "在 $\\triangle ABC$ 中：$\\alpha+2\\alpha+2\\alpha=180^\\circ\\implies 5\\alpha=180^\\circ\\implies \\alpha=36^\\circ$",
            "故 $\\angle BAC=36^\\circ$"
          ],
          "why": "两条等腰边连成 $AE=BE=BC$ 的连锁等腰链，把 $\\triangle ABC$ 的三个内角全用 $\\alpha$ 表示出来。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\angle BAC=36^\\circ$"
      ],
      "pitfalls": [
        "误把 $BD$ 算成 $CD-BC$ 而忽略“在直线 $l$ 上依次排列的三点 $B,C,D$”，导致方程符号错乱。",
        "解出 $\\dfrac{BC}{AC}=\\dfrac{\\sqrt{5}-1}{2}$ 后不知如何转化成角度——务必熟记黄金三角形（$36^\\circ\\text{–}72^\\circ\\text{–}72^\\circ$）的截点相似证法。"
      ],
      "summary": "几何中遇到线段比满足 $b^2+ab=a^2$（黄金比），在腰上截出等于底边的线段构造母子相似，就能纯几何秒出 $36^\\circ$。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><line x1=\"24.0\" y1=\"200.2\" x2=\"374.3\" y2=\"200.2\" stroke=\"#9ca3af\" stroke-width=\"1.3\"/><text x=\"370.3\" y=\"191.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#6b7280\" text-anchor=\"middle\">l</text><polygon points=\"61.1,200.2 165.3,200.2 145.4,138.9\" fill=\"#dbeafe\" fill-opacity=\"0.6\" stroke=\"none\" stroke-width=\"1.8\"/><line x1=\"113.2\" y1=\"39.8\" x2=\"61.1\" y2=\"200.2\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"113.2\" y1=\"39.8\" x2=\"165.3\" y2=\"200.2\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"61.1\" y1=\"200.2\" x2=\"333.9\" y2=\"200.2\" stroke=\"#1f2937\" stroke-width=\"2.0\"/><line x1=\"61.1\" y1=\"200.2\" x2=\"145.4\" y2=\"138.9\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><line x1=\"92.7\" y1=\"119.2\" x2=\"83.2\" y2=\"116.1\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"91.1\" y1=\"123.9\" x2=\"81.6\" y2=\"120.8\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"247.1\" y1=\"195.2\" x2=\"247.1\" y2=\"205.2\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"252.1\" y1=\"195.2\" x2=\"252.1\" y2=\"205.2\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"113.2\" y1=\"195.2\" x2=\"113.2\" y2=\"205.2\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"100.3\" y1=\"165.5\" x2=\"106.2\" y2=\"173.6\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"134.0\" y1=\"87.8\" x2=\"124.5\" y2=\"90.9\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><path d=\"M105.8,62.7 A24,24 0 0,0 120.6,62.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.7\"/><path d=\"M67.3,181.1 A20,20 0 0,1 77.3,188.4\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M159.7,183.0 A18,18 0 0,0 147.3,200.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><circle cx=\"113.2\" cy=\"39.8\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"61.1\" cy=\"200.2\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"165.3\" cy=\"200.2\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"333.9\" cy=\"200.2\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"145.4\" cy=\"138.9\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"113.2\" y=\"29.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"57.1\" y=\"220.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"165.3\" y=\"220.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"337.9\" y=\"220.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"159.4\" y=\"140.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">E</text><text x=\"113.2\" y=\"81.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">α</text><text x=\"139.3\" y=\"188.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">2α</text><text x=\"249.6\" y=\"218.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">a</text><text x=\"113.2\" y=\"218.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">b</text><text x=\"71.1\" y=\"118.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\">a</text></svg>",
          "caption": "在腰 $AC$ 上取 $AE=BC=b$，连 $BE$ 得母子相似 $\\triangle BCE\\sim\\triangle ACB$，从而 $AE=BE=BC$，三个内角依次为 $\\alpha,2\\alpha,2\\alpha$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $BE$，与 $AE,BC$ 构成连锁等腰 $AE=BE=BC=b$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "已知等长线段 $AB=AC=CD=a$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "设顶角 $\\angle BAC=\\alpha$，推出 $5\\alpha=180^\\circ\\Rightarrow\\alpha=36^\\circ$"
            }
          ]
        }
      ]
    },
    "3": {
      "answer": "$402$",
      "knowledge": [
        {
          "name": "进制幂次分拆递推法",
          "content": "设 $f(n)$ 表示把非负整数 $n$ 写成 $k$ 的非负整数次幂之和（不计顺序、允许重复）的方法数，规定 $f(0)=1$。把所有表示法按“是否至少含有一个 $k^0=1$”一分为二：含 $1$ 的有 $f(n-1)$ 种，不含 $1$ 的把每项同除以 $k$ 得 $f(n/k)$ 种（仅 $k\\mid n$ 时存在）。"
        },
        {
          "name": "分组累加降维",
          "content": "对于 $3$ 的幂次分拆，当 $n$ 不是 $3$ 的倍数时没有“不含 $1$”的拆法，故 $f(3m)=f(3m+1)=f(3m+2)$；且每过 $3$ 步增加一次 $f(m)$，由此可把 $f(100)$ 一步降维到只算 $f(0)\\sim f(33)$。"
        }
      ],
      "keys": [
        {
          "q": "$3$ 的非负整数次幂的和",
          "m": "可用加数为 $3^0=1,3^1=3,3^2=9,3^3=27,3^4=81$，分类突破口在于是否用到 $3^0=1$。",
          "at": [
            [
              1,
              "按表示中是否至少含有一个 $3^0=1$ 分类"
            ]
          ]
        },
        {
          "q": "$100=3^4+3^2+3^2+3^0$",
          "m": "示例按幂次从大到小写出且重复使用了 $3^2$，说明本题是“无序、可重复”的整数分拆。",
          "at": [
            [
              1,
              "设 $f(n)$ 为将非负整数 $n$ 无序表示为 $3$ 的非负整数次幂之和的方法数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "不同的表示方法的总数",
          "m": "即求 $f(100)$ 的精确数值。"
        }
      ],
      "idea": "硬枚举五种幂次的组合容易漏数，改用递推法：设 $f(n)$ 为 $n$ 的表示方法数，按是否含 $1$ 推出 $f(3k+1)=f(3k+2)=f(3k)$ 及 $f(3k)=f(3k-3)+f(k)$，进而把 $f(100)$ 转化为前 $34$ 项之和，只需算出 $12$ 个数即可精准口算。",
      "steps": [
        {
          "title": "建立核心递推公式",
          "work": [
            "设 $f(n)$ 为将非负整数 $n$ 无序表示为 $3$ 的非负整数次幂之和的方法数，约定 $f(0)=1$",
            "对任意 $n\\ge 1$，按表示中是否至少含有一个 $3^0=1$ 分类：",
            "① 至少含一个 $1$：删去一个 $1$ 后与 $n-1$ 的表示一一对应，有 $f(n-1)$ 种；",
            "② 不含 $1$：所有加数均 $\\ge 3$ 且为 $3$ 的幂，故必有 $3\\mid n$，每项同除以 $3$ 后与 $\\dfrac{n}{3}$ 的表示一一对应，有 $f\\!\\left(\\dfrac{n}{3}\\right)$ 种",
            "因此，当 $3\\nmid n$ 时，$f(n)=f(n-1)$，即 $f(3k+2)=f(3k+1)=f(3k)$",
            "当 $n=3k$（$k\\ge 1$）时，$f(3k)=f(3k-1)+f(k)=f(3k-3)+f(k)$"
          ],
          "why": "所有加数里只有 $3^0=1$ 不能被 $3$ 整除，按“有没有 $1$”分类能把问题完整劈成两个互不重叠的子问题。"
        },
        {
          "title": "把 $f(100)$ 降维成小规模累加",
          "work": [
            "反复应用 $f(3k)-f(3k-3)=f(k)$ 并累加，得 $f(3k)=f(0)+f(1)+f(2)+\\cdots+f(k)$",
            "于是 $f(100)=f(99)=\\displaystyle\\sum_{i=0}^{33}f(i)$",
            "又因为每组三个连续数 $f(3m)=f(3m+1)=f(3m+2)$ 相等，所以",
            "$f(100)=3\\big[f(0)+f(3)+f(6)+\\cdots+f(30)\\big]+f(33)$"
          ],
          "why": "利用连续三项相等的性质合并同类项，把原本要算 $100$ 步的工作压缩到只算 $12$ 个数。"
        },
        {
          "title": "依次递推算出 $f(0)$ 至 $f(33)$",
          "work": [
            "$f(0)=f(1)=f(2)=1$",
            "$f(3)=f(0)+f(1)=1+1=2$（故 $f(3)=f(4)=f(5)=2$）",
            "$f(6)=f(3)+f(2)=2+1=3$（故 $f(6)=f(7)=f(8)=3$）",
            "$f(9)=f(6)+f(3)=3+2=5$（故 $f(9)=f(10)=f(11)=5$）",
            "$f(12)=f(9)+f(4)=5+2=7$，$f(15)=f(12)+f(5)=7+2=9$",
            "$f(18)=f(15)+f(6)=9+3=12$，$f(21)=f(18)+f(7)=12+3=15$",
            "$f(24)=f(21)+f(8)=15+3=18$，$f(27)=f(24)+f(9)=18+5=23$",
            "$f(30)=f(27)+f(10)=23+5=28$，$f(33)=f(30)+f(11)=28+5=33$"
          ],
          "why": "每一步只做一次简单加法 $f(3k)=f(3k-3)+f(k)$，出错率极低。"
        },
        {
          "title": "代入求和得出最终结果",
          "work": [
            "先求前 $11$ 个 $3$ 的倍数处函数值之和：",
            "$1+2+3+5+7+9+12+15+18+23+28=123$",
            "代入公式：$f(100)=3\\times 123+f(33)=369+33=402$",
            "故不同的表示方法的总数是 $402$"
          ],
          "why": "合并后验算：$f(100)$ 也可按是否用 $81$ 拆为不用 $81$ 与用 $1$ 个 $81$（余 $19$）两种来复核。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "总数是 $402$"
      ],
      "pitfalls": [
        "忘记约定 $f(0)=1$，导致在 $f(3)=f(2)+f(1)$ 处少算“恰好等于 $3^1$”这一种拆法。",
        "累加 $f(0)$ 到 $f(33)$ 时把 $f(33)$ 也乘了 $3$——注意 $0\\sim 32$ 才是完整的 $11$ 组（共 $33$ 项），$f(33)$ 只出现 $1$ 次。"
      ],
      "summary": "求 $N$ 拆成 $b$ 的幂次和的种数：按“含 $1$ / 不含 $1$”建立递推 $f(bk)=f(bk-b)+f(k)$，可把规模瞬间除以 $b$。"
    },
    "4": {
      "answer": "$2$",
      "knowledge": [
        {
          "name": "弦切角定理与切线长定理",
          "content": "① 切线与经过切点的弦所夹的角等于这条弦所对的圆周角，由此常直接得“切线–割线”型相似（如 $\\triangle KBA\\sim\\triangle KCB$）；② 从圆外一点引圆的两条切线，它们的切线长相等（$KP=KB$）。"
        },
        {
          "name": "托勒密定理（圆内接四边形）",
          "content": "圆内接四边形的两条对角线之积，等于两组对边乘积之和。若圆上四点依次为 $A,P,C,B$，则 $PB\\cdot AC=PA\\cdot BC+PC\\cdot AB$。"
        }
      ],
      "keys": [
        {
          "q": "$AB=AC$",
          "m": "等腰条件最后用来在托勒密等式 $PB\\cdot AC=2AB\\cdot PC$ 两边直接约去 $AB$ 与 $AC$。",
          "at": [
            [
              3,
              "又 $\\because AB=AC>0$"
            ]
          ]
        },
        {
          "q": "过 $B$ 作 $\\triangle ABC$ 的外接圆的切线，这条切线与边 $CA$ 的延长线交于 $K$",
          "m": "由弦切角定理得 $\\angle KBA=\\angle ACB$，配合公共角 $\\angle K$ 立得 $\\triangle KBA\\sim\\triangle KCB$。",
          "at": [
            [
              1,
              "$\\triangle KBA\\sim\\triangle KCB$"
            ]
          ]
        },
        {
          "q": "过 $K$ 作 $\\triangle ABC$ 的外接圆的另一条切线，切点为 $P$",
          "m": "一方面切线长相等 $KP=KB$；另一方面同理得 $\\triangle KPA\\sim\\triangle KCP$，且点 $P$ 落在不含 $B$ 的劣弧 $AC$ 上。",
          "at": [
            [
              1,
              "$\\triangle KPA\\sim\\triangle KCP$"
            ],
            [
              2,
              "由切线长定理得 $KP=KB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{PB}{PC}$ 的值",
          "m": "先证调和乘积关系 $PA\\cdot BC=PC\\cdot AB$，再用托勒密定理把 $PB$ 与 $PC$ 联系起来。"
        }
      ],
      "idea": "从同一圆外点 $K$ 引出两条切线 $KB,KP$ 和一条割线 $KAC$，先用两次弦切角相似配切线长相等 $KP=KB$ 导出调和四边形关系 $PA\\cdot BC=PC\\cdot AB$；再对圆内接四边形 $APCB$ 应用托勒密定理并代入 $AB=AC$，一步约出 $\\dfrac{PB}{PC}=2$。",
      "steps": [
        {
          "title": "两次弦切角相似建立比例",
          "work": [
            "连接 $PA,PB,PC$",
            "$\\because KB$ 切 $\\triangle ABC$ 的外接圆于点 $B$，$\\therefore \\angle KBA=\\angle KCB$（弦切角定理）",
            "又 $\\angle BKA=\\angle CKB$，故 $\\triangle KBA\\sim\\triangle KCB$（AA），得 $\\dfrac{AB}{BC}=\\dfrac{KB}{KC}$",
            "同理，$\\because KP$ 切外接圆于点 $P$，$\\therefore \\angle KPA=\\angle KCP$",
            "又 $\\angle PKA=\\angle CKP$，故 $\\triangle KPA\\sim\\triangle KCP$（AA），得 $\\dfrac{PA}{PC}=\\dfrac{KP}{KC}$"
          ],
          "why": "过圆外一点作切线与割线是“母子型切割相似”的典型结构，能把圆上弦之比转化为切线与割线之比。"
        },
        {
          "title": "利用切线长相等导出调和关系",
          "work": [
            "由切线长定理得 $KP=KB$",
            "因此 $\\dfrac{PA}{PC}=\\dfrac{KP}{KC}=\\dfrac{KB}{KC}=\\dfrac{AB}{BC}$",
            "交叉相乘得 $PA\\cdot BC=PC\\cdot AB$"
          ],
          "why": "$KP=KB$ 把两条独立相似产生的比例式通过公共分母 $KC$ 无缝接在一起，得到圆内接四边形 $APCB$ 两组对边之积相等（调和四边形）。"
        },
        {
          "title": "用托勒密定理求出 $\\dfrac{PB}{PC}$",
          "work": [
            "因点 $K$ 在边 $CA$ 的延长线上，割线 $KAC$ 将圆周分为两段弧，切点 $B,P$ 分居割线 $KC$ 两侧，故点 $P$ 位于不含 $B$ 的弧 $AC$ 上，圆内接四边形顶点依次为 $A,P,C,B$",
            "其两条对角线为 $PB$ 与 $AC$，由托勒密定理得：",
            "$PB\\cdot AC=PA\\cdot BC+PC\\cdot AB$",
            "将第 2 步的 $PA\\cdot BC=PC\\cdot AB$ 代入右边：",
            "$PB\\cdot AC=PC\\cdot AB+PC\\cdot AB=2\\cdot PC\\cdot AB$",
            "又 $\\because AB=AC>0$，两边同除以 $AC$ 得 $PB=2PC$",
            "因此 $\\dfrac{PB}{PC}=2$"
          ],
          "why": "托勒密定理正好把待求的对角线 $PB$ 与已知相等的两组对边之积联系到一起，消去所有未知边长。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\dfrac{PB}{PC}=2$"
      ],
      "pitfalls": [
        "弄错圆内接四边形的顶点顺序，把 $PC$ 当成对角线而列错托勒密等式——画准草图可一眼看出 $B,P$ 分居割线 $KAC$ 两侧，故对角线必是 $PB$ 与 $AC$。",
        "试图设 $\\angle BAC=\\theta$ 硬算三角函数，虽然也能消掉 $\\theta$，但运算量远大于“切割相似 $+$ 托勒密”的三步通法。"
      ],
      "summary": "遇“过圆外一点作两切线一割线”，圆上四点必成调和四边形（两组对边之积相等）；一旦结合托勒密定理，对角线乘积立即等于单组对边乘积的 $2$ 倍。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 400 290\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><circle cx=\"200.0\" cy=\"176.1\" r=\"89.9\" fill=\"none\" stroke=\"#6b7280\" stroke-width=\"1.5\"/><polygon points=\"200.0,86.3 245.2,98.5 287.9,157.5 112.1,157.5\" fill=\"#eff6ff\" fill-opacity=\"0.65\" stroke=\"none\" stroke-width=\"1.8\"/><line x1=\"200.0\" y1=\"86.3\" x2=\"112.1\" y2=\"157.5\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"200.0\" y1=\"86.3\" x2=\"287.9\" y2=\"157.5\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"112.1\" y1=\"157.5\" x2=\"287.9\" y2=\"157.5\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"200.0\" y1=\"86.3\" x2=\"137.9\" y2=\"36.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"137.9\" y1=\"36.0\" x2=\"112.1\" y2=\"157.5\" stroke=\"#2563eb\" stroke-width=\"1.9\"/><line x1=\"137.9\" y1=\"36.0\" x2=\"245.2\" y2=\"98.5\" stroke=\"#2563eb\" stroke-width=\"1.9\"/><line x1=\"245.2\" y1=\"98.5\" x2=\"200.0\" y2=\"86.3\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\"/><line x1=\"245.2\" y1=\"98.5\" x2=\"112.1\" y2=\"157.5\" stroke=\"#16a34a\" stroke-width=\"2.0\" stroke-dasharray=\"6 4\"/><line x1=\"245.2\" y1=\"98.5\" x2=\"287.9\" y2=\"157.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"158.9\" y1=\"125.4\" x2=\"153.2\" y2=\"118.4\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"246.8\" y1=\"118.4\" x2=\"241.1\" y2=\"125.4\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"129.9\" y1=\"95.2\" x2=\"121.1\" y2=\"93.3\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"128.9\" y1=\"100.1\" x2=\"120.1\" y2=\"98.2\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"191.7\" y1=\"62.1\" x2=\"187.1\" y2=\"69.9\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><line x1=\"196.0\" y1=\"64.6\" x2=\"191.5\" y2=\"72.4\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><circle cx=\"200.0\" cy=\"86.3\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"112.1\" cy=\"157.5\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"287.9\" cy=\"157.5\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"137.9\" cy=\"36.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"245.2\" cy=\"98.5\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"200.0\" cy=\"176.1\" r=\"2.2\" fill=\"#6b7280\"/><text x=\"200.0\" y=\"103.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"97.1\" y=\"163.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"301.9\" y=\"164.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"260.2\" y=\"91.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"131.9\" y=\"27.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">K</text><text x=\"200.0\" y=\"192.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#6b7280\" text-anchor=\"middle\">O</text></svg>",
          "caption": "过 $K$ 的两切线 $KB=KP$ 与割线 $KAC$ 构成调和四边形 $APCB$（对角线为 $PB$ 与 $AC$），托勒密定理立得 $PB\\cdot AC=2PC\\cdot AB$。",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "两条等长切线 $KB=KP$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "对角线 $PB$（所求比值分子）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "弦 $PA,PC$，满足 $PA\\cdot BC=PC\\cdot AB$"
            }
          ]
        }
      ]
    },
    "5": {
      "answer": "$1$",
      "knowledge": [
        {
          "name": "二次函数配方法求最值",
          "content": "把 $y=ax^2+bx+c$（$a\\ne 0$）配成顶点式 $y=a(x-h)^2+k_0$：当 $a>0$ 时，在 $x=h$ 处取最小值 $k_0$；当 $a<0$ 时，在 $x=h$ 处取最大值 $k_0$。"
        },
        {
          "name": "含参嵌套最值（先定内层、再定外层）",
          "content": "若函数最小值 $m$ 依赖参数 $k$，先把 $k$ 当常数对 $x$ 配方写出 $m(k)$ 及对应的 $x(k)$，再对 $m(k)$ 配方求极值点 $k_0$，最后务必把 $k_0$ 代回题目真正问的量（如 $x(k_0)$）。"
        }
      ],
      "keys": [
        {
          "q": "$y=x^2-2(2k-1)x+3k^2-2k+6$",
          "m": "关于 $x$ 开口向上（二次项系数为 $1>0$），配方可直接得顶点横坐标与最小值。",
          "at": [
            [
              1,
              "$y=[x-(2k-1)]^2-(2k-1)^2+3k^2-2k+6$"
            ]
          ]
        },
        {
          "q": "最小值为 $m$",
          "m": "记录两个结果：$m=-k^2+2k+5$，且取到该最小值时的自变量为 $x=2k-1$。",
          "at": [
            [
              1,
              "当 $x=2k-1$ 时，$y$ 取得最小值 $m=-k^2+2k+5$"
            ]
          ]
        },
        {
          "q": "当 $m$ 达到最大时",
          "m": "对关于 $k$ 开口向下的二次函数 $m=-k^2+2k+5$ 再次配方，求出取最大值时的 $k$。",
          "at": [
            [
              2,
              "$m=-(k-1)^2+6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$x=$",
          "m": "最终要填的是此时的 $x$ 值，而非 $m$ 的最大值 $6$！"
        }
      ],
      "idea": "做两次配方：先把 $k$ 看作常数，对 $x$ 配方得出最小值 $m=-k^2+2k+5$（在 $x=2k-1$ 处取得）；再把 $m$ 看作 $k$ 的二次函数配方，求出使 $m$ 达到最大值时的 $k=1$，最后代回 $x=2k-1$ 求得 $x$。",
      "steps": [
        {
          "title": "对 $x$ 配方，用 $k$ 表示 $m$ 和取最值时的 $x$",
          "work": [
            "$y=x^2-2(2k-1)x+3k^2-2k+6$",
            "$y=[x-(2k-1)]^2-(2k-1)^2+3k^2-2k+6$",
            "$=[x-(2k-1)]^2-(4k^2-4k+1)+3k^2-2k+6$",
            "$=[x-(2k-1)]^2-k^2+2k+5$",
            "当 $x=2k-1$ 时，$y$ 取得最小值 $m=-k^2+2k+5$"
          ],
          "why": "先把参数 $k$ 视为已知常数，利用二次函数顶点式就能同时锁定最小值 $m$ 与对应的横坐标 $x$。"
        },
        {
          "title": "对 $k$ 配方，求 $m$ 取最大值时的 $k$",
          "work": [
            "$m=-k^2+2k+5$",
            "$m=-(k-1)^2+6$",
            "$\\because -(k-1)^2\\le 0$，$\\therefore$ 当 $k=1$ 时，$m$ 达到最大值 $6$"
          ],
          "why": "$m$ 是关于 $k$ 的开口向下的二次函数，配方立即可见顶点在 $k=1$ 处。"
        },
        {
          "title": "代回求对应的 $x$ 值",
          "work": [
            "将 $k=1$ 代入 $x=2k-1$：",
            "$x=2\\times 1-1=1$",
            "故当 $m$ 达到最大时，此时 $x=1$"
          ],
          "why": "题目问的是 $m$ 达到最大时的 $x$，必须把 $k=1$ 代回第 1 步得到的顶点横坐标关系式。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "此时 $x=1$"
      ],
      "pitfalls": [
        "审题马虎把 $m$ 的最大值 $6$ 直接填进空格——题目问的是“当 $m$ 达到最大时 $x=$”，不是求 $m$。",
        "第一次配方展开 $-(2k-1)^2$ 时漏变号，误写成 $-4k^2-4k+1$ 导致后面 $k$ 与 $x$ 全错。"
      ],
      "summary": "“最小值的最大值”问题只需二次配方两连击：先对主元 $x$ 配方求出 $m(k)$ 与 $x(k)$，再对参数 $k$ 配方定出 $k$，最后看清题目究竟问 $m$、$k$ 还是 $x$。"
    },
    "6": {
      "answer": "$2\\sqrt{2}$",
      "knowledge": [
        {
          "name": "旋转位似（手拉手相似模型）",
          "content": "若两个等腰直角三角形共顶点 $G$ 且同向旋转（如 $\\triangle GO_1B$ 与 $\\triangle GO_2C$ 均满足 $GO_1/GB=GO_2/GC=\\dfrac{\\sqrt{2}}{2}$、$\\angle BGO_1=\\angle CGO_2=45^\\circ$ 且方向相同），则 $\\triangle GO_1O_2\\sim\\triangle GBC$，相似比为 $\\dfrac{\\sqrt{2}}{2}$，且对应线段（包括对应中线）之间也都满足“绕 $G$ 旋转 $45^\\circ$ 并缩放 $\\dfrac{\\sqrt{2}}{2}$ 倍”。"
        },
        {
          "name": "三角形重心的分比性质",
          "content": "三角形的重心 $G$ 到顶点的距离等于它到对边中点距离的 $2$ 倍：若 $A_1$ 为 $BC$ 中点，则 $AG=2GA_1$。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 的重心为 $G$",
          "m": "结合 $BC$ 中点 $A_1$，立得 $AG=2GA_1$，把所求转化为求 $GA_1$ 与 $A_1A_2$ 之比。",
          "at": [
            [
              4,
              "由重心性质得 $AG=2GA_1$"
            ]
          ]
        },
        {
          "q": "作两个正方形 $GBKL$ 和 $GCMN$（顶点字母均按逆时针排列）分别位于射线 $GB$ 和 $GC$ 的左侧",
          "m": "确定正方形中心 $O_1,O_2$ 的精确位置：均由 $B,C$ 绕 $G$ 同向逆时针旋转 $45^\\circ$ 并乘以 $\\dfrac{\\sqrt{2}}{2}$ 得到。",
          "at": [
            [
              1,
              "绕点 $G$ 逆时针旋转 $45^\\circ$ 并缩放 $\\dfrac{\\sqrt{2}}{2}$ 倍"
            ]
          ]
        },
        {
          "q": "边 $BC$ 中点为 $A_1$，正方形 $GBKL$ 的中心与正方形 $GCMN$ 的中心连线的中点为 $A_2$",
          "m": "$A_1$ 与 $A_2$ 是相似三角形 $\\triangle GBC$ 与 $\\triangle GO_1O_2$ 的对应中点，因而 $GA_2$ 也是由 $GA_1$ 旋转 $45^\\circ$ 并缩放 $\\dfrac{\\sqrt{2}}{2}$ 倍得到。",
          "at": [
            [
              2,
              "$A_1,A_2$ 分别是对应边 $BC,O_1O_2$ 的中点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{AG}{A_1A_2}$ 的值",
          "m": "算出 $A_1A_2$ 与 $GA_1$ 的比值后，再与 $AG=2GA_1$ 联立即可。"
        }
      ],
      "idea": "记两正方形中心为 $O_1,O_2$，抓住它们同向位于射线 $GB,GC$ 左侧，立即发现 $\\triangle GO_1O_2$ 是 $\\triangle GBC$ 绕 $G$ 逆时针旋转 $45^\\circ$ 并缩小为 $\\dfrac{\\sqrt{2}}{2}$ 倍的相似三角形；于是对应中点连线满足 $GA_2=\\dfrac{\\sqrt{2}}{2}GA_1$ 且 $\\angle A_1GA_2=45^\\circ$，推出 $\\triangle GA_2A_1$ 为等腰直角三角形，最后结合重心 $AG=2GA_1$ 一步得解。",
      "steps": [
        {
          "title": "刻画两正方形中心 $O_1,O_2$ 的几何变换",
          "work": [
            "设正方形 $GBKL$、$GCMN$ 的中心分别为 $O_1,O_2$",
            "因为两正方形顶点均按逆时针排列、位于射线 $GB,GC$ 左侧，故在等腰直角 $\\triangle GO_1B$ 与 $\\triangle GO_2C$ 中：",
            "$GO_1=\\dfrac{\\sqrt{2}}{2}GB$，$GO_2=\\dfrac{\\sqrt{2}}{2}GC$，且 $\\angle BGO_1=\\angle CGO_2=45^\\circ$（均从射线 $GB,GC$ 逆时针转出）",
            "即点 $O_1,O_2$ 分别由点 $B,C$ 绕点 $G$ 逆时针旋转 $45^\\circ$ 并缩放 $\\dfrac{\\sqrt{2}}{2}$ 倍得到"
          ],
          "why": "正方形对角线平分内角且等于边长的 $\\sqrt{2}$ 倍，中心正好把边绕顶点旋转 $45^\\circ$ 并乘以 $\\dfrac{\\sqrt{2}}{2}$。"
        },
        {
          "title": "由手拉手相似导出 $GA_2$ 与 $GA_1$ 的关系",
          "work": [
            "由 $\\angle BGO_1=\\angle CGO_2=45^\\circ$（同向），两边同减（或同加）公共角得 $\\angle BGC=\\angle O_1GO_2$",
            "又 $\\dfrac{GO_1}{GB}=\\dfrac{GO_2}{GC}=\\dfrac{\\sqrt{2}}{2}$，故 $\\triangle GO_1O_2\\sim\\triangle GBC$（SAS），相似比为 $\\dfrac{\\sqrt{2}}{2}$",
            "因 $A_1,A_2$ 分别是对应边 $BC,O_1O_2$ 的中点，由相似三角形对应中线之比等于相似比得：",
            "$\\triangle GO_1A_2\\sim\\triangle GBA_1\\implies GA_2=\\dfrac{\\sqrt{2}}{2}GA_1$，且 $\\angle BGA_1=\\angle O_1GA_2$",
            "由此得 $\\angle A_1GA_2=\\angle BGO_1=45^\\circ$"
          ],
          "why": "旋转位似是保中点变换，因此 $O_1O_2$ 的中点 $A_2$ 必然恰好是 $BC$ 中点 $A_1$ 经同一旋转缩放后的像。"
        },
        {
          "title": "判定 $\\triangle GA_2A_1$ 为等腰直角三角形",
          "work": [
            "在 $\\triangle GA_2A_1$ 中，$GA_2=\\dfrac{\\sqrt{2}}{2}GA_1$，$\\angle A_1GA_2=45^\\circ$",
            "由余弦定理（或过 $A_2$ 作 $GA_1$ 的垂线，垂足恰好平分 $GA_1$）：",
            "$A_1A_2^2=GA_1^2+GA_2^2-2GA_1\\cdot GA_2\\cos 45^\\circ=GA_1^2+\\dfrac{1}{2}GA_1^2-2GA_1\\cdot\\dfrac{\\sqrt{2}}{2}GA_1\\cdot\\dfrac{\\sqrt{2}}{2}=\\dfrac{1}{2}GA_1^2$",
            "$\\therefore A_1A_2=\\dfrac{\\sqrt{2}}{2}GA_1$（且 $A_1A_2^2+GA_2^2=GA_1^2$，即 $\\angle GA_2A_1=90^\\circ$）"
          ],
          "why": "已知两边夹角（比例 $1:\\frac{\\sqrt{2}}{2}$、夹角 $45^\\circ$），正是等腰直角三角形的标准特征，直接锁定第三边 $A_1A_2$。"
        },
        {
          "title": "结合重心性质求最终比值",
          "work": [
            "因为 $G$ 是 $\\triangle ABC$ 的重心，$A_1$ 是 $BC$ 中点，由重心性质得 $AG=2GA_1$",
            "$\\therefore \\dfrac{AG}{A_1A_2}=\\dfrac{2GA_1}{\\dfrac{\\sqrt{2}}{2}GA_1}=\\dfrac{4}{\\sqrt{2}}=2\\sqrt{2}$",
            "故 $\\dfrac{AG}{A_1A_2}=2\\sqrt{2}$"
          ],
          "why": "把分子 $AG$ 与分母 $A_1A_2$ 全部统一成 $GA_1$ 的倍数后，公共线段 $GA_1$ 消去，答案与 $\\triangle ABC$ 的形状无关。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\dfrac{AG}{A_1A_2}=2\\sqrt{2}$"
      ],
      "pitfalls": [
        "忽略“分别位于射线 $GB$ 和 $GC$ 的左侧”意味着两个正方形同向旋转（均逆时针），错把其中一个画到三角形外侧（反向旋转），导致结论不再是定值。",
        "算出 $GA_2=\\dfrac{\\sqrt{2}}{2}GA_1$ 后误把它当成 $A_1A_2$，忘了还要在 $\\triangle GA_2A_1$ 里求 $A_1A_2$（虽巧合相等，但必须证出 $\\angle GA_2A_1=90^\\circ$ 才严谨）。"
      ],
      "summary": "同顶点、同方向构造相似图形（正方形/等边三角形），立即识别“旋转位似”：中点的像仍是中点，瞬间把复杂多边形压扁成一个等腰直角三角形。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 420 320\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><polygon points=\"184.2,139.2 92.9,198.7 152.5,290.0 243.7,230.5\" fill=\"#fef2f2\" fill-opacity=\"0.55\" stroke=\"#f87171\" stroke-width=\"1.4\"/><polygon points=\"184.2,139.2 283.4,182.8 327.1,83.6 227.9,40.0\" fill=\"#eff6ff\" fill-opacity=\"0.55\" stroke=\"#60a5fa\" stroke-width=\"1.4\"/><polygon points=\"184.2,139.2 212.0,163.0 188.2,190.8\" fill=\"#dcfce7\" fill-opacity=\"0.85\" stroke=\"none\" stroke-width=\"1.8\"/><polygon points=\"176.3,36.0 92.9,198.7 283.4,182.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"176.3\" y1=\"36.0\" x2=\"188.2\" y2=\"190.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"184.2\" y1=\"139.2\" x2=\"92.9\" y2=\"198.7\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"184.2\" y1=\"139.2\" x2=\"283.4\" y2=\"182.8\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"184.2\" y1=\"139.2\" x2=\"168.3\" y2=\"214.6\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\"/><line x1=\"184.2\" y1=\"139.2\" x2=\"255.6\" y2=\"111.4\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\"/><line x1=\"168.3\" y1=\"214.6\" x2=\"255.6\" y2=\"111.4\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\"/><line x1=\"184.2\" y1=\"139.2\" x2=\"212.0\" y2=\"163.0\" stroke=\"#16a34a\" stroke-width=\"2.0\"/><line x1=\"188.2\" y1=\"190.8\" x2=\"212.0\" y2=\"163.0\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><polyline points=\"205.9,157.8 200.7,163.9 206.8,169.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M185.7,158.1 A19,19 0 0,0 198.6,151.6\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><circle cx=\"176.3\" cy=\"36.0\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"92.9\" cy=\"198.7\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"283.4\" cy=\"182.8\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"184.2\" cy=\"139.2\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"152.5\" cy=\"290.0\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"243.7\" cy=\"230.5\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"327.1\" cy=\"83.6\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"227.9\" cy=\"40.0\" r=\"2.5\" fill=\"#1f2937\"/><circle cx=\"168.3\" cy=\"214.6\" r=\"3.0\" fill=\"#e11d48\"/><circle cx=\"255.6\" cy=\"111.4\" r=\"3.0\" fill=\"#e11d48\"/><circle cx=\"188.2\" cy=\"190.8\" r=\"3.2\" fill=\"#16a34a\"/><circle cx=\"212.0\" cy=\"163.0\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"172.3\" y=\"26.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"78.9\" y=\"204.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"296.4\" y=\"194.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"170.2\" y=\"132.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text><text x=\"140.5\" y=\"303.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#991b1b\" text-anchor=\"middle\">K</text><text x=\"256.7\" y=\"242.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#991b1b\" text-anchor=\"middle\">L</text><text x=\"340.1\" y=\"79.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1d4ed8\" text-anchor=\"middle\">M</text><text x=\"227.9\" y=\"31.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1d4ed8\" text-anchor=\"middle\">N</text><text x=\"153.3\" y=\"224.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">O₁</text><text x=\"270.6\" y=\"105.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">O₂</text><text x=\"177.2\" y=\"208.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">A₁</text><text x=\"228.0\" y=\"169.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">A₂</text></svg>",
          "caption": "正方形中心 $O_1,O_2$ 由 $B,C$ 绕重心 $G$ 逆时针旋转 $45^\\circ$ 并缩放 $\\frac{\\sqrt{2}}{2}$ 倍得到，故中点 $A_2$ 也由 $A_1$ 经同一变换得到，$\\triangle GA_2A_1$ 为等腰直角三角形。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "旋转相似三角形 $\\triangle GO_1O_2\\sim\\triangle GBC$（相似比 $\\frac{\\sqrt{2}}{2}$）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "等腰直角 $\\triangle GA_2A_1$，得 $A_1A_2=\\frac{\\sqrt{2}}{2}GA_1$"
            }
          ]
        }
      ]
    },
    "7": {
      "answer": "$\\dfrac{41}{42}$",
      "knowledge": [
        {
          "name": "对称变量设序法",
          "content": "当不等式或目标式对 $x,y,z$ 完全对称时，不妨设 $1\\le x\\le y\\le z$，这样既不丢失任何解，又能利用 $\\dfrac{1}{x}\\ge\\dfrac{1}{y}\\ge\\dfrac{1}{z}$ 快速卡出最小变量的范围。"
        },
        {
          "name": "埃及分数贪心上界（西尔维斯特数列）",
          "content": "要让若干单位分数之和严格小于 $1$ 且尽可能接近 $1$，每一步尽量取不超过剩余差值的最大单位分数：$1-\\dfrac{1}{2}=\\dfrac{1}{2}$，再取 $\\dfrac{1}{3}$ 余 $\\dfrac{1}{6}$，严格小于 $\\dfrac{1}{6}$ 的最大单位分数是 $\\dfrac{1}{7}$，即得 $\\dfrac{1}{2}+\\dfrac{1}{3}+\\dfrac{1}{7}=\\dfrac{41}{42}$。"
        }
      ],
      "keys": [
        {
          "q": "正整数 $x,y,z$",
          "m": "既可不妨设 $1\\le x\\le y\\le z$，又保证严格不等式 $z>6$ 立得整数下界 $z\\ge 7$。",
          "at": [
            [
              1,
              "不妨设 $1\\le x\\le y\\le z$"
            ],
            [
              3,
              "$\\dfrac{1}{z}<\\dfrac{1}{2}-\\dfrac{1}{3}=\\dfrac{1}{6}\\implies z\\ge 7$"
            ]
          ]
        },
        {
          "q": "$\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}<1$",
          "m": "先排除 $x=1$，再用局部上界对 $x\\ge 4$、$x=3$、$x=2$ 逐层收紧。",
          "at": [
            [
              1,
              "若 $x=1$，则 $\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}>1$，矛盾"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}$ 的最大值",
          "m": "不仅要找到 $\\dfrac{41}{42}$ 这组解，还要严格证明所有其他合法正整数组合都不超过 $\\dfrac{41}{42}$。"
        }
      ],
      "idea": "由对称性设 $1\\le x\\le y\\le z$，先凭直觉找到候选值 $\\dfrac{1}{2}+\\dfrac{1}{3}+\\dfrac{1}{7}=\\dfrac{41}{42}$ 作为比较标杆；再按 $x\\ge 4$、$x=3$、$x=2$ 分类，用“余量卡最小整数分母”严密证明没有任何组合超过 $\\dfrac{41}{42}$。",
      "steps": [
        {
          "title": "设序定界并确立比较标杆",
          "work": [
            "由对称性，不妨设 $1\\le x\\le y\\le z$，记 $S=\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}$",
            "若 $x=1$，则 $\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}>1$，矛盾，故 $x\\ge 2$",
            "注意当 $(x,y,z)=(2,3,7)$ 时，$S=\\dfrac{1}{2}+\\dfrac{1}{3}+\\dfrac{1}{7}=\\dfrac{21+14+6}{42}=\\dfrac{41}{42}<1$",
            "下面证明对所有合法的 $(x,y,z)$，均有 $S\\le\\dfrac{41}{42}$"
          ],
          "why": "先亮出一个可行解 $\\dfrac{41}{42}$，后面所有分支只要证明上界小于 $\\dfrac{41}{42}$ 即可立刻剪枝。"
        },
        {
          "title": "排除 $x\\ge 4$ 与 $x=3$ 的情形",
          "work": [
            "情形① $x\\ge 4$：$S\\le\\dfrac{1}{4}+\\dfrac{1}{4}+\\dfrac{1}{4}=\\dfrac{3}{4}<\\dfrac{41}{42}$",
            "情形② $x=3$：此时 $\\dfrac{1}{y}+\\dfrac{1}{z}<\\dfrac{2}{3}$，且 $y\\ge 3$：",
            "　• 若 $y=3$，则 $\\dfrac{1}{z}<\\dfrac{1}{3}\\implies z\\ge 4$，故 $S\\le\\dfrac{1}{3}+\\dfrac{1}{3}+\\dfrac{1}{4}=\\dfrac{11}{12}=\\dfrac{38.5}{42}<\\dfrac{41}{42}$；",
            "　• 若 $y\\ge 4$，则 $S\\le\\dfrac{1}{3}+\\dfrac{1}{4}+\\dfrac{1}{4}=\\dfrac{5}{6}<\\dfrac{41}{42}$"
          ],
          "why": "当 $x\\ge 3$ 时整体上界偏小，特别要留意 $x=y=3,z=4$ 这一容易被忽略的组合。"
        },
        {
          "title": "穷举 $x=2$ 的全部子情形",
          "work": [
            "情形③ $x=2$：此时 $\\dfrac{1}{y}+\\dfrac{1}{z}<\\dfrac{1}{2}$，故 $y\\ge 3$（若 $y=2$ 则 $S>1$）：",
            "　• 当 $y=3$ 时，$\\dfrac{1}{z}<\\dfrac{1}{2}-\\dfrac{1}{3}=\\dfrac{1}{6}\\implies z\\ge 7$，故 $S\\le\\dfrac{1}{2}+\\dfrac{1}{3}+\\dfrac{1}{7}=\\dfrac{41}{42}$；",
            "　• 当 $y=4$ 时，$\\dfrac{1}{z}<\\dfrac{1}{2}-\\dfrac{1}{4}=\\dfrac{1}{4}\\implies z\\ge 5$，故 $S\\le\\dfrac{1}{2}+\\dfrac{1}{4}+\\dfrac{1}{5}=\\dfrac{19}{20}=\\dfrac{39.9}{42}<\\dfrac{41}{42}$；",
            "　• 当 $y=5$ 时，由 $z\\ge y=5$ 得 $S\\le\\dfrac{1}{2}+\\dfrac{1}{5}+\\dfrac{1}{5}=\\dfrac{9}{10}<\\dfrac{41}{42}$；",
            "　• 当 $y\\ge 6$ 时，$S\\le\\dfrac{1}{2}+\\dfrac{1}{6}+\\dfrac{1}{6}=\\dfrac{5}{6}<\\dfrac{41}{42}$",
            "综上所述，当 $(x,y,z)$ 为 $(2,3,7)$ 的任意排列时，$S$ 取得最大值为 $\\dfrac{41}{42}$"
          ],
          "why": "按 $y=3,4,5$ 和 $y\\ge 6$ 分类后覆盖了 $x=2$ 下的所有整数解，毫无遗漏。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "最大值为 $\\dfrac{41}{42}$"
      ],
      "pitfalls": [
        "漏检 $x=2,y=4,z=5$（得 $\\dfrac{19}{20}=0.95$）或 $x=3,y=3,z=4$（得 $\\dfrac{11}{12}\\approx 0.917$）就草率下结论，虽结果仍为 $\\dfrac{41}{42}\\approx 0.976$，但推理不严密。",
        "错把 $\\dfrac{1}{z}<\\dfrac{1}{6}$ 当成 $z\\ge 6$ 而填成 $1$，忽视了严格小于号“$<1$”。"
      ],
      "summary": "正整数倒数和求最值：先设序 $x\\le y\\le z$，再用贪心找基准值并逐层卡最小变量，彻底杜绝漏解。"
    },
    "8": {
      "answer": "$17$",
      "knowledge": [
        {
          "name": "一元二次方程整数根与韦达定理",
          "content": "首项系数为 $1$ 的整系数方程 $x^2+bx+c=0$ 若有一个整数根，由 $x_1+x_2=-b$ 为整数知另一个根也必为整数，且两根之积 $x_1x_2=c$，可直接从 $c$ 的因数分解入手。"
        },
        {
          "name": "质数的奇偶性筛法",
          "content": "除 $2$ 以外的所有质数都是奇数。因此形如 $t^4+1$（$t$ 为质数）的表达式中，只要 $t$ 为奇质数，$t^4+1$ 就是大于 $2$ 的偶数必为合数，只需检验 $t=2$。"
        }
      ],
      "keys": [
        {
          "q": "$s,t$ 都是质数",
          "m": "① $t^4$ 仅有 $1,t,t^2,t^3,t^4$ 五个正因数；② $s$ 为质数可排掉所有可分解因式及大于 $2$ 的偶数。",
          "at": [
            [
              2,
              "$\\because t$ 为质数，$t^4$ 的正因数仅有 $1,t,t^2,t^3,t^4$"
            ],
            [
              3,
              "$\\because s$ 是质数"
            ]
          ]
        },
        {
          "q": "方程 $x^2+sx+t^4=0$ 有整数解",
          "m": "结合韦达定理 $x_1+x_2=-s<0$ 与 $x_1x_2=t^4>0$，断定两根均为负整数。",
          "at": [
            [
              1,
              "$x_1+x_2=-s<0$，$x_1x_2=t^4>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "质数 $s=$",
          "m": "枚举 $t^4$ 的三类正因数分解，结合奇偶性唯一确定 $s$。"
        }
      ],
      "idea": "用韦达定理把方程的两负整数根取反为正整数 $u,v$，转化为 $uv=t^4$、$u+v=s$；由于 $t$ 为质数，$t^4$ 仅有三种两因子拆法，前两种必出合数，第三种 $s=t^4+1$ 由奇偶性唯一锁定 $t=2,s=17$。",
      "steps": [
        {
          "title": "用韦达定理转化为正整数因数分解",
          "work": [
            "设方程 $x^2+sx+t^4=0$ 的两根为 $x_1,x_2$",
            "因方程有一个整数解，且 $x_1+x_2=-s$ 为整数，故两根 $x_1,x_2$ 均为整数",
            "由韦达定理：$x_1+x_2=-s<0$，$x_1x_2=t^4>0$",
            "因此 $x_1,x_2$ 皆为负整数，令 $u=-x_1,v=-x_2$（不妨设 $1\\le u\\le v$），则 $u,v$ 为正整数且",
            "$uv=t^4$，$u+v=s$"
          ],
          "why": "首项系数为 $1$ 的方程遇“整数解”和“质数幂常数项”，韦达定理比求根公式判别式更直接。"
        },
        {
          "title": "枚举 $t^4$ 的全部因数分解并淘汰合数",
          "work": [
            "$\\because t$ 为质数，$t^4$ 的正因数仅有 $1,t,t^2,t^3,t^4$，故满足 $u\\le v$ 且 $uv=t^4$ 的 $(u,v)$ 仅有三种：",
            "① $(u,v)=(t^2,t^2)$：则 $s=2t^2$。由 $t\\ge 2$ 知 $2t^2\\ge 8$ 为合数，舍去；",
            "② $(u,v)=(t,t^3)$：则 $s=t+t^3=t(t^2+1)$。由 $t\\ge 2$ 且 $t^2+1\\ge 5$ 知 $s$ 为合数，舍去；",
            "③ $(u,v)=(1,t^4)$：则 $s=t^4+1$"
          ],
          "why": "利用质数幂因数极少的特性，一次性穷尽所有整数组合，迅速收窄到 $s=t^4+1$。"
        },
        {
          "title": "用奇偶性唯一确定 $t$ 与 $s$",
          "work": [
            "在 $s=t^4+1$ 中，若 $t$ 为奇质数，则 $t^4$ 为奇数，从而 $s=t^4+1$ 是大于 $2$ 的偶数，必为合数",
            "$\\because s$ 是质数，$\\therefore t$ 只能是唯一的偶质数 $2$",
            "代入得 $s=2^4+1=17$，检验 $17$ 确为质数（此时方程 $(x+1)(x+16)=0$ 有整数解 $-1,-16$）",
            "故质数 $s=17$"
          ],
          "why": "质数中的偶质数仅有 $2$，奇偶分析是处理形如 $p^n+1$ 质数问题的利器。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "质数 $s=17$"
      ],
      "pitfalls": [
        "错把 $s$ 写成 $t$ 的值 $2$——注意题干求的是质数 $s$，不是 $t$。",
        "漏考虑 $u=v=t^2$ 或忘记说明两根同为负整数就直接写成正整数分解，推理会出现漏洞。"
      ],
      "summary": "整系数二次方程结合质数条件求整数根：韦达定理转因数分解，再凭“除 $2$ 外质数全为奇数”秒定唯一解。"
    },
    "9": {
      "answer": "$\\sqrt{2}+1$",
      "knowledge": [
        {
          "name": "对称配对（倒序相加）思想",
          "content": "求和式 $\\sum_{n=1}^{99} f(n)$ 中下标从 $1$ 到 $99$，首尾相加恒为 $100=10^2$。把第 $n$ 项与第 $100-n$ 项配对，常能触发勾股结构 $x^2+y^2=100$。"
        },
        {
          "name": "二重根式配方化简",
          "content": "当 $x^2+y^2=a^2$（$x,y>0$）时，利用 $2xy=(x+y)^2-a^2$ 可得神级恒等式：$2(a+x)(a+y)=(x+y+a)^2$ 以及 $2(a-x)(a-y)=(x+y-a)^2$，从而把乘积根号彻底消去！"
        }
      ],
      "keys": [
        {
          "q": "$\\dfrac{\\sum_{n=1}^{99}\\sqrt{10+\\sqrt{n}}}{\\sum_{n=1}^{99}\\sqrt{10-\\sqrt{n}}}$",
          "m": "分子与分母下标均从 $1$ 到 $99$，恰可把 $n$ 与 $100-n$ 首尾配对，令 $x=\\sqrt{n},y=\\sqrt{100-n}$ 满足 $x^2+y^2=100$，从而同时消去分子、分母的二重根号。",
          "at": [
            [
              1,
              "$x^2+y^2=n+(100-n)=100$"
            ],
            [
              3,
              "$v_n^2=(\\sqrt{2}-1)(x+y+10\\sqrt{2})$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "的值",
          "m": "证明每一对配对项之比 $u_n/v_n$ 均恒等于常数 $\\sqrt{2}+1$，再整体求和得比值。"
        }
      ],
      "idea": "分别记分子、分母为 $A,B$，把 $n$ 与 $100-n$ 配成一对，令 $x=\\sqrt{n},y=\\sqrt{100-n}$（满足 $x^2+y^2=100$）；通过平方和 $2xy=(x+y)^2-100$ 把二重根号化为整式，惊奇地发现每一对之和的平方比都是 $\\dfrac{\\sqrt{2}+1}{\\sqrt{2}-1}=(\\sqrt{2}+1)^2$，最后全部相加即得 $A/B=\\sqrt{2}+1$。",
      "steps": [
        {
          "title": "设分子分母并构造首尾配对项",
          "work": [
            "设 $A=\\displaystyle\\sum_{n=1}^{99}\\sqrt{10+\\sqrt{n}}$，$B=\\displaystyle\\sum_{n=1}^{99}\\sqrt{10-\\sqrt{n}}$",
            "对任意 $n\\in\\{1,2,\\dots,99\\}$，令 $x=\\sqrt{n}>0$，$y=\\sqrt{100-n}>0$",
            "则 $x^2+y^2=n+(100-n)=100$，由此得 $2xy=(x+y)^2-100$",
            "又 $(x+y)^2=x^2+y^2+2xy=100+2xy>100$，故 $x+y>10$",
            "记配对和 $u_n=\\sqrt{10+x}+\\sqrt{10+y}>0$，$v_n=\\sqrt{10-x}+\\sqrt{10-y}>0$"
          ],
          "why": "单看一项 $\\sqrt{10+\\sqrt{n}}/\\sqrt{10-\\sqrt{n}}$ 随 $n$ 变化不是定值，但把 $n$ 与 $100-n$ 配对后 $x^2+y^2=10^2$ 恰好匹配被开方数里的常数 $10$。"
        },
        {
          "title": "利用 $x^2+y^2=100$ 配方脱去乘积根号",
          "work": [
            "计算 $2(10+x)(10+y)$：",
            "$2(10+x)(10+y)=200+20(x+y)+2xy$",
            "$=200+20(x+y)+(x+y)^2-100=(x+y+10)^2$",
            "开平方得 $\\sqrt{2(10+x)(10+y)}=x+y+10$，即 $2\\sqrt{(10+x)(10+y)}=\\sqrt{2}(x+y+10)$",
            "同理计算 $2(10-x)(10-y)$：",
            "$2(10-x)(10-y)=200-20(x+y)+2xy$",
            "$=200-20(x+y)+(x+y)^2-100=(x+y-10)^2$",
            "因 $x+y>10$，开平方得 $2\\sqrt{(10-x)(10-y)}=\\sqrt{2}(x+y-10)$"
          ],
          "why": "直接把 $u_n,v_n$ 平方后会出现交叉项 $2\\sqrt{(10\\pm x)(10\\pm y)}$，乘 $2$ 后用 $2xy=(x+y)^2-100$ 代换正好凑出完全平方！"
        },
        {
          "title": "因式分解 $u_n^2$ 与 $v_n^2$，证得 $u_n=(\\sqrt{2}+1)v_n$",
          "work": [
            "$u_n^2=(10+x)+(10+y)+2\\sqrt{(10+x)(10+y)}$",
            "$=(20+x+y)+\\sqrt{2}(x+y+10)=(\\sqrt{2}+1)(x+y)+(20+10\\sqrt{2})$",
            "$=(\\sqrt{2}+1)(x+y+10\\sqrt{2})$",
            "$v_n^2=(10-x)+(10-y)+2\\sqrt{(10-x)(10-y)}$",
            "$=(20-x-y)+\\sqrt{2}(x+y-10)=(\\sqrt{2}-1)(x+y)+(20-10\\sqrt{2})$",
            "$v_n^2=(\\sqrt{2}-1)(x+y+10\\sqrt{2})$",
            "两式相除（公因式 $x+y+10\\sqrt{2}>0$ 约去）：",
            "$\\dfrac{u_n^2}{v_n^2}=\\dfrac{\\sqrt{2}+1}{\\sqrt{2}-1}=(\\sqrt{2}+1)^2$",
            "因 $u_n>0,v_n>0$，开方得 $u_n=(\\sqrt{2}+1)v_n$"
          ],
          "why": "把 $20\\pm 10\\sqrt{2}$ 巧妙提取 $10\\sqrt{2}(\\sqrt{2}\\pm 1)$，与前面 $(\\sqrt{2}\\pm 1)(x+y)$ 合并后，含变量的整块因子奇迹般地完全一致！"
        },
        {
          "title": "对全部 $99$ 项倒序求和得结论",
          "work": [
            "将 $u_n=(\\sqrt{2}+1)v_n$ 对 $n=1,2,\\dots,99$ 全部相加：",
            "$\\displaystyle\\sum_{n=1}^{99}u_n=(\\sqrt{2}+1)\\displaystyle\\sum_{n=1}^{99}v_n$",
            "注意到 $\\displaystyle\\sum_{n=1}^{99}u_n=\\displaystyle\\sum_{n=1}^{99}\\sqrt{10+\\sqrt{n}}+\\displaystyle\\sum_{n=1}^{99}\\sqrt{10+\\sqrt{100-n}}=2A$",
            "同理 $\\displaystyle\\sum_{n=1}^{99}v_n=2B$",
            "故 $2A=(\\sqrt{2}+1)\\cdot 2B\\implies \\dfrac{A}{B}=\\sqrt{2}+1$",
            "所以原式的值为 $\\sqrt{2}+1$"
          ],
          "why": "对全部 $n=1\\sim 99$ 直接求和（包括中间项 $n=50$ 自动配自身），不用额外拆出 $n=50$ 讨论，简洁且严密。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "原式的值为 $\\sqrt{2}+1$"
      ],
      "pitfalls": [
        "开方 $\\sqrt{(x+y-10)^2}$ 时未证明 $x+y>10$ 就直接去绝对值——解答题必须写出 $(x+y)^2=100+2xy>100\\Rightarrow x+y>10$ 才不会扣步骤分。",
        "猜出答案 $\\sqrt{2}+1$（如仅代入 $n=50$ 试算得到 $\\sqrt{2}+1$）却写不出一般配对证明——特殊项 $n=50$ 只能用来猜值验算，不可代替通证。"
      ],
      "summary": "遇 $\\sum_{n=1}^{a^2-1}\\sqrt{a\\pm\\sqrt{n}}$ 型连加比值，先用中间项 $n=a^2/2$ 预判定值，再借 $n$ 与 $a^2-n$ 配对并利用 $2(a\\pm x)(a\\pm y)=(x+y\\pm a)^2$ 一步严格收官。"
    },
    "10": {
      "answer": "$y=-\\dfrac{1}{6}x^2+\\dfrac{5}{2}x-6$",
      "knowledge": [
        {
          "name": "抛物线交点式与顶点纵坐标公式",
          "content": "过 $A(x_1,0)$、$B(x_2,0)$ 的抛物线 $y=a(x-x_1)(x-x_2)$，其对称轴为 $x=\\dfrac{x_1+x_2}{2}$，半弦长 $AH=\\dfrac{|x_2-x_1|}{2}$，顶点纵坐标满足 $y_P=-a\\cdot AH^2$。"
        },
        {
          "name": "切线垂直半径与射影定理",
          "content": "若 $PA$ 与 $\\odot D$ 切于点 $A$，则 $DA\\perp PA$（$\\angle PAD=90^\\circ$）。当过直角顶点 $A$ 作斜边 $PD$ 的垂线 $AH$ 时，由射影定理（$\\triangle PHA\\sim\\triangle AHD$）有 $AH^2=PH\\cdot HD$。"
        }
      ],
      "keys": [
        {
          "q": "抛物线 $y=-\\dfrac{1}{6}x^2+bx+c$",
          "m": "二次项系数 $a=-\\dfrac{1}{6}$ 已知，故可用交点式把 $b,c$ 与顶点 $P$ 全部用 $x_1,x_2$ 表达。",
          "at": [
            [
              1,
              "$y=-\\dfrac{1}{6}(x-x_1)(x-x_2)=-\\dfrac{1}{6}x^2+\\dfrac{x_1+x_2}{6}x-\\dfrac{x_1x_2}{6}$"
            ]
          ]
        },
        {
          "q": "与 $x$ 轴的正半轴交于 $A(x_1,0)$、$B(x_2,0)$（$x_1<x_2$）两点",
          "m": "确定 $0<x_1<x_2$，故 $c=-\\dfrac{x_1x_2}{6}<0$，点 $C$ 必在 $y$ 轴负半轴上，方便直接取线段长度。",
          "at": [
            [
              1,
              "$c=-\\dfrac{x_1x_2}{6}<0$"
            ],
            [
              2,
              "$x_1>0$"
            ]
          ]
        },
        {
          "q": "$M\\left(0,-\\dfrac{3}{2}\\right)$，若 $AM\\parallel BC$",
          "m": "由 $\\triangle OAM\\sim\\triangle OBC$ 得 $\\dfrac{OM}{OA}=\\dfrac{OC}{OB}$，方程中 $x_2$ 自动消去，直接解出 $x_1=3$！",
          "at": [
            [
              2,
              "$\\dfrac{OM}{OA}=\\dfrac{OC}{OB}$"
            ]
          ]
        },
        {
          "q": "$PA$ 是 $\\triangle ABC$ 的外接圆的切线",
          "m": "设圆心 $D$ 在对称轴上，由 $DA\\perp PA$ 在 $\\mathrm{Rt}\\triangle PAD$ 中用射影定理 $AH^2=PH\\cdot HD$ 一步求出 $HD=6$，立得 $c=-6$。",
          "at": [
            [
              4,
              "$AH^2=PH\\cdot HD$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "抛物线的解析式",
          "m": "确定 $x_1,x_2$（或 $b,c$）后写出完整的二次函数解析式。"
        }
      ],
      "idea": "先用交点式写出 $c=-\\dfrac{x_1x_2}{6}$；利用 $AM\\parallel BC$ 构造相似三角形神奇消去 $x_2$ 一步锁定 $x_1=3$；再设 $\\triangle ABC$ 外接圆圆心 $D$ 在对称轴上，由 $DA^2=DC^2$ 算出 $y_D=\\dfrac{c-6}{2}$，最后借 $PA\\perp DA$ 与射影定理 $AH^2=PH\\cdot HD$ 直接求出 $c=-6$，回代即得 $x_2=12$ 与完整解析式。",
      "steps": [
        {
          "title": "用交点式表示点 $C$ 与顶点 $P$ 的坐标",
          "work": [
            "因抛物线过 $A(x_1,0)$、$B(x_2,0)$（$0<x_1<x_2$），故设交点式：",
            "$y=-\\dfrac{1}{6}(x-x_1)(x-x_2)=-\\dfrac{1}{6}x^2+\\dfrac{x_1+x_2}{6}x-\\dfrac{x_1x_2}{6}$",
            "对照系数得 $b=\\dfrac{x_1+x_2}{6}$，$c=-\\dfrac{x_1x_2}{6}<0$",
            "于是与 $y$ 轴交点为 $C(0,c)$（位于 $y$ 轴负半轴，故 $OC=-c=\\dfrac{x_1x_2}{6}$）",
            "设对称轴与 $x$ 轴交于 $H\\left(\\dfrac{x_1+x_2}{2},0\\right)$，则 $AH=\\dfrac{x_2-x_1}{2}$",
            "将 $x=\\dfrac{x_1+x_2}{2}$ 代入交点式得顶点 $P$ 的纵坐标 $y_P=\\dfrac{1}{6}\\left(\\dfrac{x_2-x_1}{2}\\right)^2=\\dfrac{1}{6}AH^2>0$"
          ],
          "why": "交点式不仅把 $b,c$ 与 $x_1,x_2$ 绑定，还给出极简关系 $PH=\\dfrac{1}{6}AH^2$，为后面的射影定理埋下伏笔。"
        },
        {
          "title": "利用 $AM\\parallel BC$ 求出 $x_1$",
          "work": [
            "点 $M\\left(0,-\\dfrac{3}{2}\\right)$ 与 $C(0,c)$ 均在 $y$ 轴负半轴上，$A(x_1,0)$、$B(x_2,0)$ 在 $x$ 轴正半轴上",
            "$\\because AM\\parallel BC$，$\\therefore \\triangle OAM\\sim\\triangle OBC$，故 $\\dfrac{OM}{OA}=\\dfrac{OC}{OB}$",
            "代入长度：$\\dfrac{\\frac{3}{2}}{x_1}=\\dfrac{\\frac{x_1x_2}{6}}{x_2}=\\dfrac{x_1}{6}$",
            "化简得 $x_1^2=9$；又 $x_1>0$，故 $x_1=3$"
          ],
          "why": "$OC/OB$ 中分子分母恰好同时含有 $x_2$，约分后只剩 $x_1$ 一个未知数，立刻解出 $x_1=3$。"
        },
        {
          "title": "用 $c$ 表示 $\\triangle ABC$ 外接圆圆心 $D$ 的纵坐标",
          "work": [
            "设 $\\triangle ABC$ 的外接圆圆心为 $D$",
            "因 $D$ 在弦 $AB$ 的垂直平分线（即抛物线对称轴）上，故设 $D\\left(\\dfrac{x_1+x_2}{2},y_D\\right)$",
            "由外接圆半径相等 $DA^2=DC^2$ 得：",
            "$\\left(\\dfrac{x_2-x_1}{2}\\right)^2+y_D^2=\\left(\\dfrac{x_1+x_2}{2}\\right)^2+(y_D-c)^2$",
            "展开化简：$-x_1x_2=-2cy_D+c^2$",
            "将 $x_1x_2=-6c$ 代入：$6c=-2cy_D+c^2$",
            "$\\because c<0$（即 $c\\ne 0$），两边同除以 $c$ 得 $y_D=\\dfrac{c-6}{2}$"
          ],
          "why": "外接圆圆心必在弦 $AB$ 的中垂线上，而中垂线恰好就是抛物线对称轴，这使圆心 $D$、顶点 $P$ 和中点 $H$ 三点共线！"
        },
        {
          "title": "利用切线性质与射影定理求出 $c,x_2,b$",
          "work": [
            "因为 $c<0$，所以 $y_D=\\dfrac{c-6}{2}<-3<0$，点 $D$ 在 $x$ 轴下方，$HD=-y_D=\\dfrac{6-c}{2}$",
            "$\\because PA$ 是 $\\triangle ABC$ 外接圆的切线，切点为 $A$，$\\therefore DA\\perp PA$，即 $\\angle PAD=90^\\circ$",
            "在 $\\mathrm{Rt}\\triangle PAD$ 中，$AH\\perp PD$，由射影定理得 $AH^2=PH\\cdot HD$",
            "将第 1 步的 $PH=\\dfrac{1}{6}AH^2$ 代入：$AH^2=\\dfrac{1}{6}AH^2\\cdot HD$",
            "因 $AH>0$，两边约去 $AH^2$ 得 $HD=6$",
            "于是 $\\dfrac{6-c}{2}=6\\implies c=-6$",
            "代回 $c=-\\dfrac{x_1x_2}{6}$ 与 $x_1=3$：$-6=-\\dfrac{3x_2}{6}\\implies x_2=12$（满足 $x_2>x_1$）",
            "故 $b=\\dfrac{x_1+x_2}{6}=\\dfrac{3+12}{6}=\\dfrac{5}{2}$",
            "因此抛物线的解析式为 $y=-\\dfrac{1}{6}x^2+\\dfrac{5}{2}x-6$"
          ],
          "why": "射影定理把 $AH^2$ 直接约掉，一步得出 $HD=6$ 与 $c=-6$，避免了繁琐的圆方程与斜率联立。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$y=-\\dfrac{1}{6}x^2+\\dfrac{5}{2}x-6$"
      ],
      "pitfalls": [
        "忽略点 $C$ 的纵坐标 $c$ 为负数，把 $OC$ 误写成 $c$ 而不是 $-c$，导致相似比例符号出错。",
        "把 $HD$ 直接写成 $y_D$ 而不是 $-y_D$，会错解出 $\\dfrac{c-6}{2}=6\\Rightarrow c=18>0$，与 $C$ 在 $y$ 轴负半轴矛盾。"
      ],
      "summary": "抛物线与外接圆综合题的核心桥梁是“对称轴 $=$ 弦 $AB$ 中垂线”，使顶点 $P$、垂足 $H$、圆心 $D$ 三点共线；配合 $PH=|a|AH^2$ 与射影定理 $AH^2=PH\\cdot HD$，总能秒出 $HD=1/|a|$！",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 420 355\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><line x1=\"62.4\" y1=\"105.9\" x2=\"356.0\" y2=\"105.9\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"97.9\" y1=\"331.8\" x2=\"97.9\" y2=\"26.8\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M361.0,105.9 l-8,-3.2 v6.4 z\" fill=\"#1f2937\"/><path d=\"M97.9,21.8 l-3.2,8 h6.4 z\" fill=\"#1f2937\"/><text x=\"362.0\" y=\"120.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">x</text><text x=\"85.9\" y=\"30.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">y</text><text x=\"85.9\" y=\"98.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><circle cx=\"218.9\" cy=\"202.7\" r=\"121.0\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><polyline points=\"85.0,236.7 88.2,227.9 91.4,219.3 94.6,210.9 97.9,202.7 101.1,194.7 104.3,187.0 107.5,179.5 110.8,172.2 114.0,165.1 117.2,158.2 120.5,151.5 123.7,145.0 126.9,138.8 130.1,132.8 133.4,127.0 136.6,121.4 139.8,116.0 143.0,110.8 146.3,105.9 149.5,101.2 152.7,96.6 156.0,92.3 159.2,88.3 162.4,84.4 165.6,80.7 168.9,77.3 172.1,74.1 175.3,71.0 178.5,68.3 181.8,65.7 185.0,63.3 188.2,61.2 191.4,59.2 194.7,57.5 197.9,56.0 201.1,54.7 204.4,53.6 207.6,52.8 210.8,52.1 214.0,51.7 217.3,51.5 220.5,51.5 223.7,51.7 226.9,52.1 230.2,52.8 233.4,53.6 236.6,54.7 239.8,56.0 243.1,57.5 246.3,59.2 249.5,61.2 252.8,63.3 256.0,65.7 259.2,68.3 262.4,71.0 265.7,74.1 268.9,77.3 272.1,80.7 275.3,84.4 278.6,88.3 281.8,92.3 285.0,96.6 288.2,101.2 291.5,105.9 294.7,110.8 297.9,116.0 301.2,121.4 304.4,127.0 307.6,132.8 310.8,138.8 314.1,145.0 317.3,151.5 320.5,158.2 323.7,165.1 327.0,172.2 330.2,179.5 333.4,187.0 336.7,194.7 339.9,202.7 343.1,210.9 346.3,219.3 349.6,227.9 352.8,236.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2.0\"/><line x1=\"218.9\" y1=\"34.9\" x2=\"218.9\" y2=\"243.0\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"4 4\"/><line x1=\"146.3\" y1=\"105.9\" x2=\"97.9\" y2=\"130.1\" stroke=\"#16a34a\" stroke-width=\"1.9\"/><line x1=\"291.5\" y1=\"105.9\" x2=\"97.9\" y2=\"202.7\" stroke=\"#16a34a\" stroke-width=\"1.9\"/><line x1=\"218.9\" y1=\"51.4\" x2=\"146.3\" y2=\"105.9\" stroke=\"#e11d48\" stroke-width=\"2.0\"/><line x1=\"218.9\" y1=\"202.7\" x2=\"146.3\" y2=\"105.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"218.9\" y1=\"202.7\" x2=\"97.9\" y2=\"202.7\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"4 4\"/><polyline points=\"153.5,100.5 158.9,107.7 151.7,113.1\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><polyline points=\"210.9,105.9 210.9,97.9 218.9,97.9\" fill=\"none\" stroke=\"#6b7280\" stroke-width=\"1.3\"/><circle cx=\"146.3\" cy=\"105.9\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"291.5\" cy=\"105.9\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"97.9\" cy=\"202.7\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"97.9\" cy=\"130.1\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"218.9\" cy=\"51.4\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"218.9\" cy=\"105.9\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"218.9\" cy=\"202.7\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"218.9\" cy=\"51.4\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"122.3\" y=\"94.9\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">A(3,0)</text><text x=\"318.5\" y=\"95.9\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">B(12,0)</text><text x=\"64.9\" y=\"206.7\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">C(0,−6)</text><text x=\"82.9\" y=\"137.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">M</text><text x=\"228.9\" y=\"43.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"229.9\" y=\"98.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#6b7280\" text-anchor=\"middle\">H</text><text x=\"254.9\" y=\"217.7\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\">D(7.5,−6)</text></svg>",
          "caption": "抛物线 $y=-\\frac{1}{6}x^2+\\frac{5}{2}x-6$ 与 $\\triangle ABC$ 的外接圆（圆心 $D(7.5,-6)$、半径 $7.5$，恰与 $y$ 轴切于 $C$）；$P,H,D$ 共线且 $\\angle PAD=90^\\circ$。",
          "legend": [
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "平行线 $AM\\parallel BC$，由 $\\triangle OAM\\sim\\triangle OBC$ 得 $x_1=3$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "切线 $PA\\perp$ 半径 $DA$，在 $\\mathrm{Rt}\\triangle PAD$ 中由射影定理得 $HD=6$"
            },
            {
              "color": "#60a5fa",
              "style": "dash",
              "label": "$\\triangle ABC$ 外接圆，圆心 $D$ 在对称轴上"
            }
          ]
        }
      ]
    },
    "11": {
      "answer": "$a=251$，$b=7$",
      "knowledge": [
        {
          "name": "质数整除引理（欧几里得引理）",
          "content": "若质数 $p$ 整除乘积 $MN$，则必有 $p\\mid M$ 或 $p\\mid N$。若 $p\\mid M^2$ 且 $\\gcd(p,c)=1$，由 $p\\mid cM^2$ 可直接推出 $p\\mid M$，从而引入整数参数 $M=pk$ 降次消元。"
        },
        {
          "name": "质数因数分解枚举与合数排查",
          "content": "若 $2a=X\\cdot Y$（$a$ 为质数，$X,Y$ 为正整数），则 $(X,Y)$ 只可能是 $(1,2a)$、$(2,a)$、$(a,2)$、$(2a,1)$；最后必须用不超过 $\\sqrt{n}$ 的全部质数逐一试除，严防把像 $493=17\\times 29$ 这样的合数误当成质数！"
        }
      ],
      "keys": [
        {
          "q": "$9(2a+b)^2=509(4a+511b)$",
          "m": "先确认 $509$ 是质数，导出 $509\\mid(2a+b)$；再把 $4a+511b$ 拆成 $2(2a+b)+509b$，就能两边同时约去 $509^2$！",
          "at": [
            [
              1,
              "$\\therefore 509\\mid(2a+b)$"
            ],
            [
              2,
              "$4a+511b=2(2a+b)+509b$"
            ]
          ]
        },
        {
          "q": "$a$ 为质数",
          "m": "把 $2a$ 化为两正整数之积 $k(511-9k)$ 后，因子之一必为 $1$ 或 $2$，且必须检验求出的 $a$ 确为质数。",
          "at": [
            [
              3,
              "因 $a$ 为质数，$2a$ 拆成两个正整数之积仅当其中一个因子为 $1$ 或 $2$"
            ]
          ]
        },
        {
          "q": "$b$ 为正整数",
          "m": "保证 $2a+b>0\\implies k\\ge 1$，并最终验证 $b=9k^2-2k>0$。",
          "at": [
            [
              1,
              "$k$ 为正整数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a,b$ 的值",
          "m": "排除所有无整数解及合数情况，给出唯一正整数解 $(a,b)$。"
        }
      ],
      "idea": "抓住系数 $509$ 是质数且与 $9$ 互质，立即设 $2a+b=509k$；再把右边 $4a+511b$ 凑成 $2(2a+b)+509b$，两边同时消去 $509^2$ 瞬间解出 $b=9k^2-2k$ 与 $2a=k(511-9k)$；最后凭 $a$ 为质数仅需核查 $4$ 种情形并剔除伪质数 $493=17\\times 29$。",
      "steps": [
        {
          "title": "验证 $509$ 为质数并引入换元 $2a+b=509k$",
          "work": [
            "因 $\\sqrt{509}<23$，用不超过 $22$ 的质数 $2,3,5,7,11,13,17,19$ 逐一试除 $509$ 均不能整除，故 $509$ 是质数",
            "在 $9(2a+b)^2=509(4a+511b)$ 中，右边被 $509$ 整除，且 $\\gcd(9,509)=1$",
            "$\\therefore 509\\mid(2a+b)$",
            "因为 $a,b$ 均为正整数，可设 $2a+b=509k$（$k$ 为正整数）"
          ],
          "why": "遇到大常数因子（如 $509$），第一步必定检验其质数性并利用整除性降维。"
        },
        {
          "title": "恒等变形消去 $509^2$，将 $a,b$ 全用 $k$ 表示",
          "work": [
            "将右边括号内凑出 $2a+b$：$4a+511b=2(2a+b)+509b$",
            "把 $2a+b=509k$ 代入原方程两边：",
            "$9\\cdot(509k)^2=509\\cdot(2\\cdot 509k+509b)=509^2(2k+b)$",
            "两边同除以 $509^2$ 得：$9k^2=2k+b\\implies b=9k^2-2k$",
            "再代回 $2a=509k-b$ 得：",
            "$2a=509k-(9k^2-2k)=511k-9k^2=k(511-9k)$"
          ],
          "why": "注意到 $511-2=509$ 绝非巧合！命题人正是用 $4a+511b=2(2a+b)+509b$ 来让你把巨大的 $509^2$ 整块约掉。"
        },
        {
          "title": "利用 $a$ 为质数分类讨论并严格验质",
          "work": [
            "由 $2a=k(511-9k)>0$ 知两正整数因子为 $k$ 与 $511-9k$",
            "因 $a$ 为质数，$2a$ 拆成两个正整数之积仅当其中一个因子为 $1$ 或 $2$，分四种情形检验：",
            "① $k=1$：$2a=1\\times(511-9)=502\\implies a=251$，此时 $b=9\\times 1^2-2\\times 1=7$；",
            "　检验 $251$：$\\sqrt{251}<16$，用 $2,3,5,7,11,13$ 试除均不整除，故 $a=251$ 是质数，符合题意！",
            "② $k=2$：$2a=2\\times(511-18)\\implies a=493$；而 $493=17\\times 29$ 为合数，舍去；",
            "③ $511-9k=1\\implies 9k=510$，因 $9\\nmid 510$，无整数解，舍去；",
            "④ $511-9k=2\\implies 9k=509$，因 $9\\nmid 509$，无整数解，舍去",
            "检验原方程：左边 $=9\\times(502+7)^2=9\\times 509^2$，右边 $=509\\times(1004+3577)=509\\times 4581=9\\times 509^2$，成立",
            "综上所述，$a=251$，$b=7$"
          ],
          "why": "仅凭 $2a=k(511-9k)$ 立刻把无限多个整数压缩到 $4$ 个候选值，彻底避免暴力试数。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$a=251$，$b=7$"
      ],
      "pitfalls": [
        "最大陷阱：在 $k=2$ 时算出 $a=493,b=32$，只试除了 $2,3,5,7,11,13$ 就误以为 $493$ 是质数！实际上 $\\sqrt{493}\\approx 22.2$，必须试除到 $17$ 和 $19$，立现 $493=17\\times 29$ 是合数。",
        "盲目展开原方程为关于 $a,b$ 的二次方程而没发现 $4a+511b=2(2a+b)+509b$，会陷入冗长计算。"
      ],
      "summary": "含大质数的丢番图方程：先用质数整除设参数，再用系数差凑出同一大质数整体约分，最后遇到质数条件务必试除到 $\\sqrt{n}$ 严防合数漏网。"
    },
    "12": {
      "answer": "$5$",
      "knowledge": [
        {
          "name": "轴对称的性质（等线段与等角）",
          "content": "点 $C$ 与点 $E$ 关于直线 $AD$ 对称，则直线 $AD$ 垂直平分线段 $CE$，因此 $AE=AC$、$DE=DC$，且 $\\angle EAD=\\angle CAD$。"
        },
        {
          "name": "母子型相似（共角共边乘积模型）",
          "content": "当两个三角形有公共角 $\\angle A$ 且另有一组角相等（如 $\\angle ABD=\\angle AFB$）时，必有 $\\triangle ABD\\sim\\triangle AFB$，从而立得共边平方等于两共线线段之积：$AB^2=AD\\cdot AF$。"
        }
      ],
      "keys": [
        {
          "q": "等腰 $\\triangle ABC$ 中，$AB=AC=\\sqrt{5}$",
          "m": "① 与对称性联立得 $AE=AB=AC=\\sqrt{5}$；② 给出底角 $\\angle ABC=90^\\circ-\\frac{1}{2}\\angle BAC$；③ 最终算出 $AB^2=5$。",
          "at": [
            [
              1,
              "$AE=AB=AC=\\sqrt{5}$"
            ],
            [
              4,
              "$AD\\cdot AF=AB^2=(\\sqrt{5})^2=5$"
            ]
          ]
        },
        {
          "q": "点 $C$ 关于直线 $AD$ 的对称点为点 $E$",
          "m": "连接 $AE$ 立得 $AE=AC$ 与 $\\angle EAD=\\angle CAD$，为构造等腰 $\\triangle AEB$ 倒角铺路。",
          "at": [
            [
              1,
              "由轴对称性质得 $AE=AC$，$\\angle EAD=\\angle CAD$"
            ]
          ]
        },
        {
          "q": "$EB$ 的延长线与 $AD$ 的延长线交于点 $F$",
          "m": "既确定 $A,D,F$ 共线（公共角 $\\angle BAD=\\angle FAB$），又确定 $E,B,F$ 共线（可在 $\\triangle AEF$ 中求 $\\angle AFB$）。",
          "at": [
            [
              2,
              "在 $\\triangle AEF$ 中"
            ],
            [
              3,
              "$\\angle BAD=\\angle FAB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AD\\cdot AF$ 的值",
          "m": "求共线两线段乘积 $AD\\cdot AF$，目标直指证明 $\\triangle ABD\\sim\\triangle AFB$ 得出 $AD\\cdot AF=AB^2$。"
        }
      ],
      "idea": "求共线乘积 $AD\\cdot AF$，优先瞄准母子相似 $\\triangle ABD\\sim\\triangle AFB$（已有公共角 $\\angle BAD=\\angle FAB$，只需证 $\\angle ABD=\\angle AFB$）。连接 $AE$，利用对称得 $AE=AC=AB$ 与 $\\angle EAD=\\angle CAD$，设角导角三行即可证出 $\\angle AFB=\\angle ABD$，从而 $AD\\cdot AF=AB^2=5$。",
      "steps": [
        {
          "title": "连接 $AE$，挖掘等长线段与等角",
          "work": [
            "连接 $AE$",
            "$\\because$ 点 $C$ 关于直线 $AD$ 的对称点为点 $E$，由轴对称性质得 $AE=AC$，$\\angle EAD=\\angle CAD$",
            "又已知 $AB=AC=\\sqrt{5}$，故 $AE=AB=AC=\\sqrt{5}$"
          ],
          "why": "对称点 $E$ 与原顶点 $A$ 尚未连线，连上 $AE$ 就出现共端点三等线段 $AE=AB=AC$（也可看作 $E,B,C$ 共圆于 $\\odot A$）。"
        },
        {
          "title": "设元倒角，证明 $\\angle AFB=\\angle ABD$",
          "work": [
            "设 $\\angle BAD=\\alpha$，$\\angle CAD=\\beta$，则 $\\angle EAD=\\beta$，且 $\\angle BAC=\\alpha+\\beta$",
            "因点 $F$ 在 $EB$ 延长线与 $AD$ 延长线的交点处（如图，$D$ 位于 $BC$ 中点左侧），射线 $AB$ 在 $\\angle EAD$ 内部，故 $\\angle EAB=\\angle EAD-\\angle BAD=\\beta-\\alpha$",
            "在等腰 $\\triangle AEB$ 中，$AE=AB\\implies \\angle AEB=\\dfrac{180^\\circ-\\angle EAB}{2}=90^\\circ-\\dfrac{\\beta-\\alpha}{2}$",
            "在 $\\triangle AEF$ 中，$\\angle EAF=\\beta$，$\\angle AEF=\\angle AEB=90^\\circ-\\dfrac{\\beta-\\alpha}{2}$，故",
            "$\\angle AFB=180^\\circ-\\angle EAF-\\angle AEF=180^\\circ-\\beta-\\left(90^\\circ-\\dfrac{\\beta-\\alpha}{2}\\right)=90^\\circ-\\dfrac{\\alpha+\\beta}{2}$",
            "另一方面，在等腰 $\\triangle ABC$ 中，$AB=AC\\implies \\angle ABD=\\angle ABC=\\dfrac{180^\\circ-\\angle BAC}{2}=90^\\circ-\\dfrac{\\alpha+\\beta}{2}$",
            "$\\therefore \\angle AFB=\\angle ABD$"
          ],
          "why": "用 $\\alpha,\\beta$ 表达各等腰三角形的顶角和底角，无需分情况画辅助圆，代数化简一步显露出两角完全相等。"
        },
        {
          "title": "证明母子型相似 $\\triangle ABD\\sim\\triangle AFB$",
          "work": [
            "在 $\\triangle ABD$ 和 $\\triangle AFB$ 中：",
            "$\\angle BAD=\\angle FAB$（公共角），$\\angle ABD=\\angle AFB$（第 2 步已证）",
            "$\\therefore \\triangle ABD\\sim\\triangle AFB$（AA）"
          ],
          "why": "有了公共角和一组对应角相等，母子相似水到渠成。"
        },
        {
          "title": "列比例式求出 $AD\\cdot AF$",
          "work": [
            "由 $\\triangle ABD\\sim\\triangle AFB$ 得对应边成比例：$\\dfrac{AD}{AB}=\\dfrac{AB}{AF}$",
            "交叉相乘得 $AD\\cdot AF=AB^2=(\\sqrt{5})^2=5$",
            "故 $AD\\cdot AF=5$"
          ],
          "why": "乘积恰好等于固定腰长的平方，与动点 $D$ 在 $BC$ 上的具体位置无关。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$AD\\cdot AF=5$"
      ],
      "pitfalls": [
        "忽略连辅助线 $AE$，一直在 $\\triangle BDF$ 和 $\\triangle CDE$ 中兜圈子，看不到共端点三等线段 $AE=AB=AC$。",
        "把 $AB=\\sqrt{5}$ 代入 $AB^2$ 时错算成 $\\sqrt{5}$ 或 $25$；注意“$D$ 为 $BC$ 边上异于中点的点”是因为若 $D$ 为中点，则 $E$ 与 $B$ 重合，无法确定直线 $EB$。"
      ],
      "summary": "遇“共线两线段乘积 $AD\\cdot AF$ 为定值”，立刻联想到母子相似 $\\triangle ABD\\sim\\triangle AFB\\Rightarrow AD\\cdot AF=AB^2$；而轴对称配合等腰三角形必产生共端点三等线段，连对称边 $AE$ 倒角即可破局。",
      "figures": [
        {
          "svg": "<svg viewBox=\"0 0 420 275\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"100%\" height=\"100%\" fill=\"#ffffff\" rx=\"8\"/><polygon points=\"232.2,36.0 118.1,144.3 195.6,144.3\" fill=\"#dbeafe\" fill-opacity=\"0.6\" stroke=\"none\" stroke-width=\"1.8\"/><line x1=\"232.2\" y1=\"36.0\" x2=\"75.8\" y2=\"53.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><polyline points=\"218.6,101.2 221.1,93.7 213.6,91.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><path d=\"M131.2,131.9 A18,18 0 0,1 136.1,144.3\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.7\"/><path d=\"M154.5,222.9 A20,20 0 0,1 169.3,222.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.7\"/><path d=\"M214.8,52.5 A24,24 0 0,0 224.5,58.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"178.6\" y1=\"93.8\" x2=\"171.7\" y2=\"86.5\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"292.6\" y1=\"86.5\" x2=\"285.7\" y2=\"93.8\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"154.5\" y1=\"49.5\" x2=\"153.4\" y2=\"39.5\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"232.2\" y1=\"36.0\" x2=\"118.1\" y2=\"144.3\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"232.2\" y1=\"36.0\" x2=\"346.2\" y2=\"144.3\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"118.1\" y1=\"144.3\" x2=\"346.2\" y2=\"144.3\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"232.2\" y1=\"36.0\" x2=\"162.9\" y2=\"241.0\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"75.8\" y1=\"53.0\" x2=\"346.2\" y2=\"144.3\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"75.8\" y1=\"53.0\" x2=\"162.9\" y2=\"241.0\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><circle cx=\"232.2\" cy=\"36.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"118.1\" cy=\"144.3\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"346.2\" cy=\"144.3\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"195.6\" cy=\"144.3\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"75.8\" cy=\"53.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"162.9\" cy=\"241.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"211.0\" cy=\"98.7\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"236.2\" y=\"26.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"103.1\" y=\"157.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"359.2\" y=\"156.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"206.6\" y=\"160.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"61.8\" y=\"57.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"160.9\" y=\"259.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"305.2\" y=\"83.2\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">√5</text><text x=\"234.9\" y=\"247.0\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">∠AFB = ∠ABD</text></svg>",
          "caption": "连接 $AE$ 得 $AE=AB=AC=\\sqrt{5}$，由等腰三角形导角证得 $\\angle AFB=\\angle ABD$，进而 $\\triangle ABD\\sim\\triangle AFB$ 得 $AD\\cdot AF=AB^2=5$。",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AE$，与 $AB,AC$ 构成三等长线段 $\\sqrt{5}$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "导角证得 $\\angle AFB=\\angle ABD$（图中绿色角弧）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "公共角 $\\angle BAD=\\angle FAB$，触发母子相似 $\\triangle ABD\\sim\\triangle AFB$"
            }
          ]
        }
      ]
    }
  }
};
