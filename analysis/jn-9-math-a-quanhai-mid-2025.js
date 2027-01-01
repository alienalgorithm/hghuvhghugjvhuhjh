/* 2025 年 11 月济南泉海学校九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-quanhai-mid-2025"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "俯视图",
          "content": "从几何体的正上方往下看，看到的平面图形叫做俯视图。能直接看见的棱画成实线，被上方结构挡住、看不见的棱画成虚线。题目要求选或画从上面看到的图形时用。"
        }
      ],
      "keys": [
        {
          "q": "几何体",
          "m": "看题图中的立体图：下面宽的部分是长方体，上面伸出来的部分是上宽下窄的倒梯形柱体。",
          "at": [
            [
              1,
              "下面的宽长方体"
            ],
            [
              1,
              "上面倒梯形柱体"
            ]
          ]
        },
        {
          "goal": true,
          "q": "俯视图",
          "m": "俯视图是从正上方往下看，不是从正面或左面看。"
        }
      ],
      "idea": "先看几何体从正上方往下看的外框，再按从外到里的顺序判断内部四条竖线哪些看得见、哪些被挡住。",
      "steps": [
        {
          "title": "确定外轮廓和内部四条线的位置",
          "work": [
            "下面的宽长方体从正上方往下看，外轮廓是一个大长方形。",
            "上面倒梯形柱体的顶面较宽，这个顶面的左右两条棱在长方形内部靠外侧。",
            "上面倒梯形柱体与下面长方体相连的底部较窄，连接处的左右两条棱在长方形内部更靠里侧。"
          ],
          "why": "把这个组合几何体拆成上、下两层，从上往下投影，每条棱的左右顺序就不会乱。"
        },
        {
          "title": "判断实线与虚线",
          "work": [
            "上部顶面在最上方，没有东西挡住，所以靠外侧的两条竖线看得见，画成实线。",
            "下部连接处缩在顶面斜面的下方，从正上方往下看被顶面挡住，所以靠里侧的两条竖线看不见，画成虚线。",
            "因此俯视图内部从左到右的四条竖线依次是实线、虚线、虚线、实线，选 D。"
          ],
          "why": "选项 C 和选项 D 的外框与线条数都相同，区别只在实线和虚线的位置。"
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
          "reason": "选项 A 是从正面看到的图形（主视图），不是从正上方看到的俯视图。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "选项 B 是从左面看到的图形（左视图），不是俯视图。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把实线和虚线画反了：上面顶面更宽且看得见，外侧两条线应是实线；连接处更窄且被挡住，内侧两条线应是虚线。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "外框是大长方形，内部靠外侧两条实线是顶面的棱，靠内侧两条虚线是被遮挡的连接棱。"
        }
      ],
      "pitfalls": [
        "把实线和虚线的内外位置弄反，误以为被挡住的棱在更外侧，会错选 C。",
        "漏看“俯视图”三个字，顺着题图下方“正面”的箭头去看，会错选 A。"
      ],
      "summary": "选俯视图：先确定从正上方看到的外框，再按由宽到窄排好内部棱的位置，看得见画实线，被上方挡住画虚线。"
    },
    "2": {
      "answer": "D",
      "knowledge": [
        {
          "name": "设 $k$ 法求分式比值",
          "content": "已知 $\\dfrac{b}{a}=\\dfrac{m}{n}$ 时，可以设 $b=mk$、$a=nk$（$k\\ne 0$），再代入要求的齐次分式中约去 $k$。题目只给两个字母的比、要求含这两个字母的分式值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{b}{a}=\\frac{5}{13}$",
          "m": "分子 $b$ 占 $5$ 份，分母 $a$ 占 $13$ 份，可设 $b=5k$、$a=13k$（$k\\ne 0$）。",
          "at": [
            [
              1,
              "设 $b=5k$，$a=13k$（$k\\ne 0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a-b}{a+b}$ 的值",
          "m": "把 $a$ 和 $b$ 都换成含 $k$ 的式子，合并后约去 $k$。"
        }
      ],
      "idea": "由已知比例设 $b=5k$、$a=13k$，代入所求分式化简求值。",
      "steps": [
        {
          "title": "设参数 $k$ 并代入化简",
          "work": [
            "$\\because\\dfrac{b}{a}=\\dfrac{5}{13}$",
            "$\\therefore$ 设 $b=5k$，$a=13k$（$k\\ne 0$）",
            "$\\dfrac{a-b}{a+b}=\\dfrac{13k-5k}{13k+5k}$（分别代入 $a=13k$，$b=5k$）",
            "$=\\dfrac{8k}{18k}$（分子、分母分别合并同类项）",
            "$=\\dfrac{4}{9}$（分子、分母同时除以 $2k$）"
          ],
          "why": "不知道 $a$ 和 $b$ 的具体数值，用同一个字母 $k$ 表示后，分子和分母中的 $k$ 会自动约掉。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{4}{9}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $\\dfrac{a-b}{a+b}=\\dfrac{2}{3}$，交叉相乘得 $3a-3b=2a+2b$，即 $\\dfrac{b}{a}=\\dfrac{1}{5}$，与已知 $\\dfrac{5}{13}$ 不符；把 $\\dfrac{4}{9}$ 误开平方也会错得 $\\dfrac{2}{3}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$a=13k$ 大于 $b=5k$，分子 $a-b$ 小于分母 $a+b$，比值应小于 $1$；把结果 $\\dfrac{4}{9}$ 倒置后再误开平方才会得到 $\\dfrac{3}{2}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把分子和分母写反了，算成了 $\\dfrac{a+b}{a-b}=\\dfrac{18k}{8k}=\\dfrac{9}{4}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "代入 $a=13k$、$b=5k$ 算得 $\\dfrac{8k}{18k}=\\dfrac{4}{9}$。"
        }
      ],
      "check": "换一种办法验算：分子和分母同时除以 $a$，得 $\\dfrac{1-\\frac{b}{a}}{1+\\frac{b}{a}}=\\dfrac{1-\\frac{5}{13}}{1+\\frac{5}{13}}=\\dfrac{\\frac{8}{13}}{\\frac{18}{13}}=\\dfrac{8}{18}=\\dfrac{4}{9}$，结果相同。",
      "pitfalls": [
        "把 $\\dfrac{b}{a}=\\dfrac{5}{13}$ 看成 $a=5k$、$b=13k$，分子 $a-b$ 会算成负数 $-8k$。",
        "把所求分式的分子 $a-b$ 和分母 $a+b$ 位置写反，会错选 C。"
      ],
      "summary": "已知两数之比求齐次分式的值，直接设份数 $k$ 代入再约分，最不容易出错。"
    },
    "3": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似图形的性质",
          "content": "用放大镜观察平面图形得到的新图形与原图形相似。相似图形的对应角相等，对应边和周长都按相似比放大，面积按相似比的平方放大。判断放大或缩小后哪些量不变时用。"
        },
        {
          "name": "正多边形的内角",
          "content": "正 $n$ 边形的每个内角等于 $\\dfrac{(n-2)\\times 180^\\circ}{n}$，所有边长相等。计算正六边形里的角度时用。"
        }
      ],
      "keys": [
        {
          "q": "所有六边形都是正六边形",
          "m": "正六边形六条边都相等，每个内角都是 $120^\\circ$，由此可算出 $\\angle ECD$ 的度数。",
          "at": [
            [
              1,
              "正六边形 $ABCDEF$ 中，$CD=DE$"
            ]
          ]
        },
        {
          "q": "用放大镜观察",
          "m": "放大镜把图形按相似比 $k$（$k>1$）放大，线段、周长、面积都变大，只有角的大小不变。",
          "at": [
            [
              2,
              "用放大镜观察相当于把图形按大于 $1$ 的相似比放大"
            ]
          ]
        },
        {
          "goal": true,
          "q": "保持不变的是",
          "m": "在四个选项里找表示角度的选项，并核实这个角度的度数是否正确。"
        }
      ],
      "idea": "先验证正六边形中 $\\angle ECD$ 确实等于 $30^\\circ$，再根据相似图形的性质判断边长、周长、面积和角度哪个不变。",
      "steps": [
        {
          "title": "核实 $\\angle ECD$ 的度数",
          "work": [
            "正六边形 $ABCDEF$ 中，$CD=DE$，$\\angle CDE=\\dfrac{(6-2)\\times 180^\\circ}{6}=120^\\circ$（正多边形内角公式）",
            "$\\therefore$ 在等腰三角形 $CDE$ 中，$\\angle ECD=\\angle DEC$（等边对等角）",
            "$\\therefore\\angle ECD=\\dfrac{180^\\circ-120^\\circ}{2}=30^\\circ$（三角形内角和是 $180^\\circ$）"
          ],
          "why": "先确认选项 D 中的度数本身是对的，再判断放大后是否变化。"
        },
        {
          "title": "判断放大后各量的变化",
          "work": [
            "用放大镜观察相当于把图形按大于 $1$ 的相似比放大，得到的像与原图形相似",
            "放大后，边长 $AB$ 变长，周长按相似比变大，面积按相似比的平方变大",
            "相似图形的对应角相等，所以 $\\angle ECD=30^\\circ$ 保持不变，选 D"
          ],
          "why": "相似变换只改变图形的大小，不改变图形的形状，所以所有角都不变。"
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
          "reason": "放大镜会把对应线段按相似比拉长，所以 $AB$ 的长度会变大。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "相似图形的周长比等于相似比，放大后六边形 $ABCDEF$ 的周长会变大。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "相似图形的面积比等于相似比的平方，放大后六边形 $ABCDEF$ 的面积会变大。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "相似图形的对应角大小不变，且正六边形中 $\\angle ECD=30^\\circ$ 本身成立。"
        }
      ],
      "pitfalls": [
        "误以为放大镜也会把角“放大”，把角的大小和角两边的长度混为一谈。"
      ],
      "summary": "图形放大或缩小属于相似变换：边长、周长、面积都会变，只有角的大小保持不变。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "大量重复试验时，某事件出现的频率会稳定在该事件的概率附近。看到频率折线图，先读出右侧趋于稳定的数值，再与各试验的理论概率比较。"
        }
      ],
      "keys": [
        {
          "q": "“用频率估计概率”",
          "m": "折线在试验次数很多时稳定在哪个数值附近，这个事件的概率就大约是那个数。",
          "at": [
            [
              1,
              "频率在 $0.5$ 附近上下波动并逐渐稳定于 $0.5$"
            ]
          ]
        },
        {
          "q": "次数从 $100$ 增加到 $600$ 时，折线最后落在 $0.5$ 处",
          "src": "题图",
          "m": "要找的是概率为 $0.5$ 的试验。",
          "at": [
            [
              1,
              "从折线统计图看，当实验次数达到 $500$～$600$ 次时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "最有可能的是",
          "m": "分别算出各选项的概率，找等于 $0.5$ 的那一项。"
        }
      ],
      "idea": "先从折线统计图读出频率稳定在 $0.5$ 附近，再逐个算出四个试验的概率作对比。",
      "steps": [
        {
          "title": "从折线图读出概率估计值",
          "work": [
            "从折线统计图看，当实验次数达到 $500$～$600$ 次时，频率在 $0.5$ 附近上下波动并逐渐稳定于 $0.5$",
            "$\\therefore$ 该事件发生的概率约为 $0.5$（用频率估计概率）"
          ],
          "why": "用频率估计概率时，不能看前面次数少时的波动，要看最右侧次数最多时稳定在哪个值。"
        },
        {
          "title": "计算并对比各试验的概率",
          "work": [
            "掷一个质地均匀的正六面体骰子，向上的点数有 $1$，$2$，$3$，$4$，$5$，$6$ 共 $6$ 种等可能结果",
            "其中点数是偶数的有 $2$，$4$，$6$ 共 $3$ 种",
            "$\\therefore$ 点数是偶数的概率为 $\\dfrac{3}{6}=0.5$（等可能事件的概率公式），与折线图吻合，选 D"
          ],
          "why": "只有概率等于 $0.5$ 的试验，大量重复后频率才会稳定在 $0.5$ 附近。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "两人出拳共有 $3\\times 3=9$ 种等可能结果，小明获胜占 $3$ 种，概率为 $\\dfrac{3}{9}=\\dfrac{1}{3}\\approx 0.33$，不是 $0.5$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "去掉大小王后共有 $52$ 张牌，红桃有 $13$ 张，抽到红桃的概率为 $\\dfrac{13}{52}=0.25$，不是 $0.5$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "图钉形状不对称、质地不均匀，尖朝上的概率受图钉重心影响，无法确定为 $0.5$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "均匀骰子六个面中有 $3$ 个偶数，概率恰好为 $\\dfrac{3}{6}=0.5$。"
        }
      ],
      "pitfalls": [
        "误以为“石头、剪刀、布”里小明不是胜就是负，把小明获胜的概率错算成 $0.5$，漏掉了“平局”这一种情况，会错选 A。",
        "误以为图钉只有“尖朝上”和“尖朝下”两种结果，就当成等可能事件算出 $0.5$，会错选 C。"
      ],
      "summary": "由频率折线图选试验：先读最右侧稳定的频率值，再算出每个选项的概率（注意是否等可能、是否漏情况）去匹配。"
    },
    "5": {
      "answer": "C",
      "knowledge": [
        {
          "name": "正比例函数与反比例函数图象的象限",
          "content": "当 $k>0$ 时，直线 $y=kx$ 和双曲线 $y=\\dfrac{k}{x}$ 的图象都在第一、三象限；当 $k<0$ 时，直线 $y=kx$ 和双曲线 $y=\\dfrac{k}{x}$ 的图象都在第二、四象限。在同一坐标系中判断两函数图象时用。"
        }
      ],
      "keys": [
        {
          "q": "$k<0$",
          "m": "两个函数共用同一个负数 $k$，图象必须在相同的象限（第二、四象限）。",
          "at": [
            [
              1,
              "$\\because k<0$"
            ]
          ]
        },
        {
          "q": "$y=kx$ 与 $y=\\frac{k}{x}$",
          "m": "一个是过原点的直线，一个是双曲线，分别按 $k<0$ 判断各自经过的象限。",
          "at": [
            [
              1,
              "正比例函数 $y=kx$ 的图象经过第二、四象限"
            ],
            [
              1,
              "反比例函数 $y=\\dfrac{k}{x}$ 的图象位于第二、四象限"
            ]
          ]
        },
        {
          "goal": true,
          "q": "在同一坐标系中的图象是",
          "m": "找出直线和双曲线都在第二、四象限的那幅图。"
        }
      ],
      "idea": "由 $k<0$ 分别确定直线 $y=kx$ 和双曲线 $y=\\dfrac{k}{x}$ 所在的象限，再对照四个图形。",
      "steps": [
        {
          "title": "由 $k<0$ 判断两个图象所在的象限",
          "work": [
            "$\\because k<0$",
            "$\\therefore$ 正比例函数 $y=kx$ 的图象经过第二、四象限（从左往右下降）",
            "反比例函数 $y=\\dfrac{k}{x}$ 的图象位于第二、四象限",
            "两个图象都在第二、四象限的是图 C，选 C"
          ],
          "why": "两个函数中的字母 $k$ 是同一个数，只要看清 $k<0$ 对应的象限，就能一次性定出两幅图象的位置。"
        }
      ],
      "end": [
        1,
        "选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直线和双曲线都在第一、三象限，对应的是 $k>0$，与已知 $k<0$ 相反。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直线在第二、四象限（$k<0$），但双曲线在第一、三象限（$k>0$），同一个 $k$ 不能既小于 $0$ 又大于 $0$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "直线和双曲线都位于第二、四象限，都符合 $k<0$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "直线在第一、三象限（$k>0$），但双曲线在第二、四象限（$k<0$），$k$ 的符号互相矛盾。"
        }
      ],
      "pitfalls": [
        "把 $k<0$ 记成第一、三象限，会错选 A。"
      ],
      "summary": "判断 $y=kx$ 与 $y=\\dfrac{k}{x}$ 的同图位置：直线与双曲线所在的象限永远一致，$k>0$ 同在一、三象限，$k<0$ 同在二、四象限。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "勾股定理及其逆定理",
          "content": "直角三角形中，两直角边的平方和等于斜边的平方；反过来，若三角形两边的平方和等于第三边的平方，则第三边所对的角是直角。在网格中求线段长并判断直角时用。"
        },
        {
          "name": "锐角余弦的定义",
          "content": "在直角三角形中，锐角 $A$ 的邻边与斜边的比叫做 $\\angle A$ 的余弦，记作 $\\cos A=\\dfrac{\\text{邻边}}{\\text{斜边}}$。求网格中角的三角函数值时，要先把这个角放进直角三角形里。"
        }
      ],
      "keys": [
        {
          "q": "每个小正方形的边长为 $1$",
          "m": "把斜线段看成网格里小直角三角形的斜边，用横、竖格数就能用勾股定理算出边长。",
          "at": [
            [
              1,
              "$AB=\\sqrt{2^2+1^2}=\\sqrt{5}$"
            ]
          ]
        },
        {
          "q": "$A$、$B$、$C$ 是小正方形的顶点",
          "m": "连接 $BC$ 后，$\\triangle ABC$ 的三条边长都能通过网格算出来。",
          "at": [
            [
              1,
              "连接 $BC$（图中红色虚线）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\cos\\angle BAC$ 的值",
          "m": "先证明 $\\triangle ABC$ 是直角三角形，再用邻边除以斜边。"
        }
      ],
      "idea": "连接 $BC$ 构造 $\\triangle ABC$，用网格勾股定理算出三边长，再用勾股定理的逆定理证出直角，最后求余弦值。",
      "steps": [
        {
          "title": "连接 $BC$，算 $\\triangle ABC$ 的三边长",
          "work": [
            "连接 $BC$（图中红色虚线）",
            "由网格中每个小正方形的边长为 $1$，数出横、竖方向格数：",
            "$AB=\\sqrt{2^2+1^2}=\\sqrt{5}$（横跨 $2$ 格、竖跨 $1$ 格，勾股定理）",
            "$BC=\\sqrt{1^2+2^2}=\\sqrt{5}$（横跨 $1$ 格、竖跨 $2$ 格，勾股定理）",
            "$AC=\\sqrt{3^2+1^2}=\\sqrt{10}$（横跨 $3$ 格、竖跨 $1$ 格，勾股定理）"
          ],
          "why": "求 $\\cos\\angle BAC$ 需要把 $\\angle BAC$ 放进直角三角形里，而 $A$、$B$、$C$ 三点都在格点上，连出 $BC$ 就能直接算三边。"
        },
        {
          "title": "证明 $\\angle ABC=90^\\circ$，求 $\\cos\\angle BAC$",
          "work": [
            "$\\because AB^2+BC^2=(\\sqrt{5})^2+(\\sqrt{5})^2=5+5=10$",
            "$AC^2=(\\sqrt{10})^2=10$",
            "$\\therefore AB^2+BC^2=AC^2$（等量代换）",
            "$\\therefore\\angle ABC=90^\\circ$（勾股定理的逆定理）",
            "$\\therefore$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\cos\\angle BAC=\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$（锐角余弦的定义）"
          ],
          "why": "三边平方刚好满足 $5+5=10$，说明 $\\angle ABC$ 是直角，$AB$ 是 $\\angle BAC$ 的邻边，$AC$ 是斜边。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\cos\\angle BAC=\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\cos 60^\\circ=\\dfrac{1}{2}$，把 $\\angle BAC$ 错看成 $60^\\circ$ 才会算出 $\\dfrac{1}{2}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$1$ 是 $\\dfrac{BC}{AB}=\\dfrac{\\sqrt{5}}{\\sqrt{5}}=\\tan\\angle BAC$ 的值，把余弦错算成了正切。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\triangle ABC$ 是以 $\\angle B$ 为直角的等腰直角三角形，$\\angle BAC=45^\\circ$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，把 $\\angle BAC$ 错看成 $30^\\circ$ 才会算出 $\\dfrac{\\sqrt{3}}{2}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 291.58\"><polygon points=\"57.37,141.37 234.21,229.79 322.63,52.95\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"57.37,229.79 145.79,229.79 145.79,141.37 57.37,141.37\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"145.79,229.79 234.21,229.79 234.21,141.37 145.79,141.37\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"145.79,141.37 234.21,141.37 234.21,52.95 145.79,52.95\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"234.21,141.37 322.63,141.37 322.63,52.95 234.21,52.95\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.37\" y1=\"141.37\" x2=\"234.21\" y2=\"229.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.37\" y1=\"141.37\" x2=\"322.63\" y2=\"52.95\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"234.21\" y1=\"229.79\" x2=\"322.63\" y2=\"52.95\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"225.27,225.32 229.74,216.37 238.68,220.85\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M78.24,134.41 A22,22 0 0,1 77.05,151.21\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"148.03\" y1=\"181.11\" x2=\"143.55\" y2=\"190.05\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"273.95\" y1=\"139.13\" x2=\"282.89\" y2=\"143.6\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"57.37\" cy=\"141.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.37\" y=\"146.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"234.21\" cy=\"229.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"240.21\" y=\"243.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"322.63\" cy=\"52.95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"328.63\" y=\"50.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text></svg>",
          "caption": "连接 $BC$ 构造直角三角形 $ABC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $BC$，长 $\\sqrt{5}$，且 $\\angle ABC=90^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "要求的 $\\angle BAC$（$45^\\circ$）与等边 $AB=BC$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角三角形 $ABC$"
            }
          ]
        }
      ],
      "check": "换一种办法验算：由 $AB=BC=\\sqrt{5}$ 且 $\\angle ABC=90^\\circ$，可知 $\\triangle ABC$ 是等腰直角三角形，$\\angle BAC=45^\\circ$，查特殊角三角函数值 $\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，一致。",
      "pitfalls": [
        "没有证明直角就直接猜角度，容易凭视觉把 $\\angle BAC$ 误当成 $30^\\circ$ 或 $60^\\circ$。",
        "把 $\\cos\\angle BAC$ 错用成 $\\dfrac{\\text{对边}}{\\text{邻边}}=\\dfrac{BC}{AB}=1$，会错选 B。"
      ],
      "summary": "网格中求角的三角函数值：连接格点构造三角形，用勾股定理算三边，再用逆定理找直角，最后按定义求比值。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "反比例函数值的正负判断",
          "content": "对于 $y=\\dfrac{k}{x}$（$k\\ne 0$），当 $k<0$ 时，图象位于第二、四象限：自变量 $x<0$ 时函数值 $y>0$，自变量 $x>0$ 时函数值 $y<0$。比较分布在不同象限两点的纵坐标大小时，直接先判正负最快。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{-6}{x}$",
          "m": "比例系数 $k=-6<0$，所以 $x$ 和 $y$ 的正负号相反。",
          "at": [
            [
              1,
              "$\\because$ 反比例函数 $y=\\dfrac{-6}{x}$ 中 $k=-6<0$"
            ]
          ]
        },
        {
          "q": "$x_1<0<x_2$",
          "m": "$x_1$ 是负数，$x_2$ 是正数，两个点分别在两支不同的图象上，不能直接套用同一支的增减性。",
          "at": [
            [
              1,
              "$\\because x_1<0$"
            ],
            [
              1,
              "$\\because x_2>0$"
            ]
          ]
        }
      ],
      "idea": "由 $k=-6<0$ 和 $x_1<0<x_2$，分别判断 $y_1$ 和 $y_2$ 的正负号，直接比较大小。",
      "steps": [
        {
          "title": "分别判断 $y_1$ 和 $y_2$ 的正负",
          "work": [
            "$\\because$ 反比例函数 $y=\\dfrac{-6}{x}$ 中 $k=-6<0$",
            "$\\therefore$ 图象位于第二、四象限（$k<0$ 时反比例函数图象的性质）",
            "$\\because x_1<0$",
            "$\\therefore$ 点 $P_1(x_1,y_1)$ 在第二象限，$y_1=\\dfrac{-6}{x_1}>0$（负数除以负数得正数）",
            "$\\because x_2>0$",
            "$\\therefore$ 点 $P_2(x_2,y_2)$ 在第四象限，$y_2=\\dfrac{-6}{x_2}<0$（负数除以正数得负数）",
            "$\\therefore y_1>0>y_2$（正数大于 $0$，$0$ 大于负数）"
          ],
          "why": "两个点的横坐标一负一正，分属不同象限，只需确定纵坐标的正负就能立刻排大小。"
        }
      ],
      "end": [
        1,
        "$\\therefore y_1>0>y_2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$x_1<0$ 时 $y_1=\\dfrac{-6}{x_1}$ 是正数，不可能小于 $0$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $k=-6$ 的负号看漏了，错按 $k>0$（在一、三象限）来判正负，就会把 $y_1$、$y_2$ 符号写反。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$x_2>0$ 时 $y_2=\\dfrac{-6}{x_2}$ 是负数，不可能大于 $0$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$y_1>0$ 且 $y_2<0$，所以 $y_1>0>y_2$。"
        }
      ],
      "check": "取特殊值验算：令 $x_1=-1$，$x_2=1$，代入 $y=\\dfrac{-6}{x}$ 得 $y_1=6$，$y_2=-6$，满足 $6>0>-6$，即 $y_1>0>y_2$。",
      "pitfalls": [
        "背了“$k<0$ 时 $y$ 随 $x$ 的增大而增大”却忘了前提是“在每一象限内”，直接由 $x_1<x_2$ 错推出 $y_1<y_2$，会错选 B。"
      ],
      "summary": "反比例函数比较函数值大小：先看横坐标是不是在同号区，异号时直接定正负，正数一定大于负数。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "直角三角形中，两直角边的平方和等于斜边的平方，即 $a^2+b^2=c^2$。已知两直角边求斜边时用。"
        },
        {
          "name": "黄金分割",
          "content": "把线段 $AB$ 分成较长线段 $AE$ 和较短线段 $BE$，当 $\\dfrac{AE}{AB}=\\dfrac{BE}{AE}=\\dfrac{\\sqrt{5}-1}{2}$ 时，点 $E$ 叫做 $AB$ 的黄金分割点，较长线段 $AE=\\dfrac{\\sqrt{5}-1}{2}AB$。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ABC=90^\\circ$，$AB=2BC$",
          "m": "知道 $AB$ 就能算出另一条直角边 $BC$，再用勾股定理求斜边 $AC$。",
          "at": [
            [
              1,
              "$\\because AB=4$，$AB=2BC$"
            ]
          ]
        },
        {
          "q": "在 $AC$ 上截取 $CD=CB$，在 $AB$ 上截取 $AE=AD$",
          "m": "$AD$ 等于 $AC-CD$，而 $AE$ 就等于 $AD$。",
          "at": [
            [
              2,
              "$\\because CD=CB=2$"
            ],
            [
              2,
              "$\\therefore AE=AD=2\\sqrt{5}-2$"
            ]
          ]
        },
        {
          "q": "$AB=4$",
          "m": "把具体长度 $4$ 代入，算出 $BC$、$AC$ 和 $AE$。",
          "at": [
            [
              1,
              "$\\because AB=4$，$AB=2BC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AE$ 的长",
          "m": "按作图步骤算出 $AE$，注意求的是较长线段 $AE$ 不是 $BE$。"
        }
      ],
      "idea": "先由 $AB=4$ 和 $AB=2BC$ 求出 $BC$，再用勾股定理求出斜边 $AC$，最后按截取关系算出 $AD$ 和 $AE$。",
      "steps": [
        {
          "title": "求 $BC$ 和斜边 $AC$",
          "work": [
            "$\\because AB=4$，$AB=2BC$",
            "$\\therefore BC=\\dfrac{1}{2}AB=2$（代入 $AB=4$）",
            "$\\because\\angle ABC=90^\\circ$",
            "$\\therefore AC=\\sqrt{AB^2+BC^2}=\\sqrt{4^2+2^2}=\\sqrt{16+4}=\\sqrt{20}=2\\sqrt{5}$（勾股定理）"
          ],
          "why": "$AD$ 在斜边 $AC$ 上，必须先把 $AC$ 的长算出来。"
        },
        {
          "title": "按截取关系求 $AE$",
          "work": [
            "$\\because CD=CB=2$",
            "$\\therefore AD=AC-CD=2\\sqrt{5}-2$（点 $D$ 在线段 $AC$ 上）",
            "$\\because AE=AD$",
            "$\\therefore AE=AD=2\\sqrt{5}-2$（等量代换）"
          ],
          "why": "题目直接给出了两步截取的等量关系，顺着减法就能算出 $AE$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AE=AD=2\\sqrt{5}-2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\dfrac{\\sqrt{5}-1}{2}$ 是黄金分割比 $\\dfrac{AE}{AB}$，忘记乘线段全长 $AB=4$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{3-\\sqrt{5}}{2}=1-\\dfrac{\\sqrt{5}-1}{2}$ 是较短线段与全长的比 $\\dfrac{BE}{AB}$，既找错了线段，又没乘 $AB=4$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $AC=2\\sqrt{5}$ 和 $CD=2$ 得 $AE=AD=2\\sqrt{5}-2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$6-2\\sqrt{5}=4-(2\\sqrt{5}-2)$ 是较短线段 $BE$ 的长，题目要求的是较长线段 $AE$。"
        }
      ],
      "check": "用黄金分割公式验算：较长线段 $AE=\\dfrac{\\sqrt{5}-1}{2}\\times AB=\\dfrac{\\sqrt{5}-1}{2}\\times 4=2(\\sqrt{5}-1)=2\\sqrt{5}-2$，完全一致。",
      "pitfalls": [
        "直接背黄金分割比 $\\dfrac{\\sqrt{5}-1}{2}$ 当成长度，漏乘 $AB=4$，会错选 A。",
        "把较短线段 $BE=AB-AE=6-2\\sqrt{5}$ 当成 $AE$，会错选 D。"
      ],
      "summary": "黄金分割作图题既可以顺着勾股定理和截取关系直接算，也可以用“较长段 $=\\dfrac{\\sqrt{5}-1}{2}\\times$ 全长”互相核对。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。拼接图形中出现平行线和共线三点时，常用相似三角形列方程求线段长。"
        },
        {
          "name": "配方法或公式法解一元二次方程",
          "content": "解方程 $ax^2+bx+c=0$（$a\\ne 0$）时，若 $b^2-4ac\\ge 0$，则 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。几何应用题解出两根后，必须按线段长度范围检验并舍去不合题意的根。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $2$ 的正方形",
          "m": "图 1 中正方形的宽和高都是 $2$，③和④拼成的长方形长为 $2$，①和②拼成的长方形长也是 $2$。",
          "at": [
            [
              1,
              "图 1 正方形的边长为 $2$"
            ]
          ]
        },
        {
          "q": "点 $D$，$G$，$H$，$C$ 在同一直线上",
          "m": "$G$ 和 $H$ 都在斜边 $DC$ 上，所以 $\\triangle DFG$ 和 $\\triangle DBH$ 共用顶点 $D$ 的角 $\\angle FDG$。",
          "at": [
            [
              2,
              "$\\because$ 点 $D$，$G$，$H$，$C$ 在同一直线上，点 $D$，$F$，$B$ 在同一直线上"
            ]
          ]
        },
        {
          "q": "点 $D$，$F$，$B$ 在同一直线上",
          "m": "$DB$ 是一条直线段，长度等于 $DF+FB$。",
          "at": [
            [
              1,
              "$DB=DF+FB=2+(2-x)=4-x$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$FG$ 的长",
          "m": "设 $FG=x$（$0<x<2$），把 $\\triangle DFG$ 和 $\\triangle DBH$ 的四条直角边都用 $x$ 表示出来，列比例方程。"
        }
      ],
      "idea": "设 $FG=x$，对照图 1 与图 2 用 $x$ 表示出 $DF$、$FB$、$BH$ 和 $DB$，由 $GF\\parallel HB$ 证 $\\triangle DFG\\sim\\triangle DBH$，列方程解出 $x$ 并舍去大于 $2$ 的根。",
      "steps": [
        {
          "title": "对照图 1 和图 2，用 $x$ 表示各线段长",
          "work": [
            "设 $FG=x$（$0<x<2$）",
            "由图 1 正方形的边长为 $2$ 可知：上方的③和④是两个全等的直角三角形，合成长为 $2$、宽为 $x$ 的长方形，所以两条直角边分别是 $2$ 和 $x$",
            "下方的①和②合成长为 $2$、宽为 $2-x$ 的长方形",
            "在图 2 中，③的两条直角边是 $DF=2$、$FG=x$，④的两条直角边是 $AC=2$、$AH=x$",
            "①和②拼成矩形 $AEFB$，所以 $AB=EF=2$，$AE=FB=2-x$，$EF\\parallel AB$，$\\angle EFB=\\angle ABF=90^\\circ$",
            "$\\therefore BH=AB-AH=2-x$",
            "$DB=DF+FB=2+(2-x)=4-x$（点 $D$，$F$，$B$ 在同一直线上）"
          ],
          "why": "剪拼不改变每一块的形状和大小，先把每块在图 1 里的长和宽对应到图 2，就能把所有线段都换成含 $x$ 的式子。"
        },
        {
          "title": "证 $\\triangle DFG\\sim\\triangle DBH$ 并列方程",
          "work": [
            "$\\because$ 点 $D$，$G$，$H$，$C$ 在同一直线上，点 $D$，$F$，$B$ 在同一直线上，且 $GF\\parallel HB$",
            "$\\therefore\\angle DGF=\\angle DHB$（两直线平行，同位角相等）",
            "又 $\\angle FDG=\\angle BDH$（公共角）",
            "$\\therefore\\triangle DFG\\sim\\triangle DBH$（两角分别相等的两个三角形相似；图中红色区域为 $\\triangle DFG$，蓝色区域为 $\\triangle DBH$）",
            "$\\therefore\\dfrac{FG}{BH}=\\dfrac{DF}{DB}$（相似三角形的对应边成比例）",
            "$\\dfrac{x}{2-x}=\\dfrac{2}{4-x}$（代入 $FG=x$，$BH=2-x$，$DF=2$，$DB=4-x$）"
          ],
          "why": "$\\triangle DFG$ 和 $\\triangle DBH$ 构成标准的“A 字型”相似模型，四条边全都有含 $x$ 的表达式。"
        },
        {
          "title": "解方程并检验舍根",
          "work": [
            "$x(4-x)=2(2-x)$（方程两边同乘 $(2-x)(4-x)$）",
            "$4x-x^2=4-2x$（去括号）",
            "$0=x^2-4x+4-2x$（移项，把左边各项移到右边）",
            "$x^2-6x+4=0$（合并同类项）",
            "这里 $a=1$，$b=-6$，$c=4$，$b^2-4ac=(-6)^2-4\\times 1\\times 4=36-16=20$",
            "$x=\\dfrac{6\\pm\\sqrt{20}}{2}=\\dfrac{6\\pm 2\\sqrt{5}}{2}=3\\pm\\sqrt{5}$（求根公式）",
            "$\\because 0<x<2$，且 $2<\\sqrt{5}<3$，$\\therefore 3+\\sqrt{5}>5>2$（舍去），而 $0<3-\\sqrt{5}<1<2$（符合要求）",
            "$\\therefore x=3-\\sqrt{5}$，即 $FG=3-\\sqrt{5}$"
          ],
          "why": "$FG$ 是边长为 $2$ 的正方形内部剪出的一段，长度必须小于 $2$，必须检验舍去不合题意的根。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore x=3-\\sqrt{5}$，即 $FG=3-\\sqrt{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $FB$ 错当成 $2$，从而把 $DB$ 错算成 $4$，列成 $\\dfrac{x}{2-x}=\\dfrac{2}{4}$ 才会解出 $x=\\dfrac{2}{3}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若 $FG=\\dfrac{3}{4}$，则 $\\dfrac{FG}{BH}=\\dfrac{3/4}{5/4}=\\dfrac{3}{5}$，而 $\\dfrac{DF}{DB}=\\dfrac{2}{13/4}=\\dfrac{8}{13}$，两比不相等，不满足共线条件。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "方程 $x^2-6x+4=0$ 的两根中，只有 $3-\\sqrt{5}$ 满足 $0<x<2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$3+\\sqrt{5}$ 虽然也是方程 $x^2-6x+4=0$ 的根，但大于正方形边长 $2$，没有检验舍根才会误留这个根。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 538.26\"><polygon points=\"256.97,59.59 256.97,321.79 156.82,321.79\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"256.97,59.59 256.97,221.64 195.08,221.64\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"94.92\" y1=\"221.64\" x2=\"256.97\" y2=\"221.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.92\" y1=\"321.79\" x2=\"256.97\" y2=\"321.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.92\" y1=\"221.64\" x2=\"94.92\" y2=\"483.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"256.97\" y1=\"59.59\" x2=\"256.97\" y2=\"321.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.92\" y1=\"483.85\" x2=\"256.97\" y2=\"59.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"195.08\" y1=\"221.64\" x2=\"256.97\" y2=\"221.64\" stroke=\"#e11d48\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.82\" y1=\"321.79\" x2=\"256.97\" y2=\"321.79\" stroke=\"#2563eb\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"256.97,212.64 247.97,212.64 247.97,221.64\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"256.97,312.79 247.97,312.79 247.97,321.79\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"94.92\" cy=\"321.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"76.92\" y=\"326.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"256.97\" cy=\"321.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"263.97\" y=\"326.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"94.92\" cy=\"483.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"79.92\" y=\"496.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"256.97\" cy=\"59.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"262.97\" y=\"55.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"94.92\" cy=\"221.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"76.92\" y=\"225.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"256.97\" cy=\"221.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"264.97\" y=\"225.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"195.08\" cy=\"221.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.08\" y=\"213.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"156.82\" cy=\"321.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.82\" y=\"337.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"264.97\" y=\"144.62\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"264.97\" y=\"275.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">2−x</text><text x=\"223.03\" y=\"213.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">x</text><text x=\"196.9\" y=\"338.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">2−x</text></svg>",
          "caption": "图 2 中 $GF\\parallel HB$，构成相似三角形 $\\triangle DFG\\sim\\triangle DBH$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle DFG$，其中红粗线 $FG=x$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle DBH$，其中蓝粗线 $BH=2-x$，$DB=4-x$"
            }
          ]
        }
      ],
      "check": "代回比例式验算：当 $x=3-\\sqrt{5}$ 时，$2-x=\\sqrt{5}-1$，$4-x=1+\\sqrt{5}$。左边 $\\dfrac{3-\\sqrt{5}}{\\sqrt{5}-1}=\\dfrac{(3-\\sqrt{5})(\\sqrt{5}+1)}{5-1}=\\dfrac{2\\sqrt{5}-2}{4}=\\dfrac{\\sqrt{5}-1}{2}$；右边 $\\dfrac{2}{\\sqrt{5}+1}=\\dfrac{2(\\sqrt{5}-1)}{5-1}=\\dfrac{\\sqrt{5}-1}{2}$，两边相等。",
      "pitfalls": [
        "忘记 $FB$ 是正方形的高减去上方三角形的宽（$2-x$），把 $DB$ 错写成 $4$，会错选 A。",
        "解出 $x=3\\pm\\sqrt{5}$ 后不检查 $0<x<2$，容易错选 D。"
      ],
      "summary": "图形剪拼求线段长：先对照原图和拼图把同一块的边长用未知数表示，再找共线与平行构造相似三角形列方程，解后一定检验取值范围。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "菱形的面积与对角线性质",
          "content": "菱形的面积既等于“底 $\\times$ 高”，也等于“对角线乘积的一半”。菱形的四条边相等，两条对角线互相垂直且平分。已知边长和对角线乘积求高或坐标时用。"
        },
        {
          "name": "反比例函数与中点坐标公式",
          "content": "两点 $(x_1,y_1)$、$(x_2,y_2)$ 的中点坐标是 $\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)$。点 $(x,y)$ 在双曲线 $y=\\dfrac{k}{x}$ 上时，$k=xy$。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $OABC$，点 $A$ 的坐标为 $(5,0)$",
          "m": "菱形的四条边长都是 $5$，即 $OA=AB=BC=CO=5$，且 $BC\\parallel OA$。",
          "at": [
            [
              1,
              "$\\because$ 点 $A$ 的坐标为 $(5,0)$，四边形 $OABC$ 是菱形"
            ]
          ]
        },
        {
          "q": "$OB\\cdot AC=40$",
          "m": "菱形面积等于 $\\dfrac{1}{2}OB\\cdot AC=20$，再除以底 $OA=5$ 就能直接求出菱形的高。",
          "at": [
            [
              1,
              "$S_{\\text{菱形}OABC}=\\dfrac{1}{2}OB\\cdot AC=\\dfrac{1}{2}\\times 40=20$"
            ]
          ]
        },
        {
          "q": "经过 $AB$ 的中点 $F$",
          "m": "算出点 $A$ 和点 $B$ 的坐标后取中点得 $F$，代入 $k=xy$ 就能求出双曲线解析式。",
          "at": [
            [
              2,
              "$\\because$ 点 $F$ 是 $AB$ 的中点"
            ]
          ]
        },
        {
          "q": "交 $BC$ 于点 $E$",
          "m": "边 $BC$ 是水平线段，点 $E$ 的纵坐标与点 $B$、$C$ 相同，代入双曲线就能求点 $E$ 的横坐标。",
          "at": [
            [
              3,
              "$\\because$ 点 $E$ 在边 $BC$ 上，纵坐标为 $4$"
            ]
          ]
        },
        {
          "q": "点 $C$ 在第二象限",
          "src": "题图",
          "m": "由此确定点 $C$ 的横坐标是负数 $-3$，而不是正数 $3$。",
          "at": [
            [
              1,
              "$\\because$ 题图中点 $C$ 在第二象限"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确的结论有",
          "m": "依次检验①②③④四个结论，数出正确的个数。"
        }
      ],
      "idea": "先用菱形面积的两种算法求出菱形的高，由勾股定理定出 $C$、$B$ 的坐标；再求中点 $F$ 得双曲线验证①，求点 $E$ 验证②，用坐标或对角线分别验证③④。",
      "steps": [
        {
          "title": "作高求点 $C$ 和点 $B$ 的坐标",
          "work": [
            "过点 $C$ 作 $CH\\perp x$ 轴于点 $H$（图中红色虚线）",
            "$\\because$ 点 $A$ 的坐标为 $(5,0)$，四边形 $OABC$ 是菱形",
            "$\\therefore OA=AB=BC=OC=5$，$BC\\parallel OA$（菱形的四条边相等，对边平行）",
            "$S_{\\text{菱形}OABC}=\\dfrac{1}{2}OB\\cdot AC=\\dfrac{1}{2}\\times 40=20$（菱形面积等于对角线乘积的一半）",
            "又 $S_{\\text{菱形}OABC}=OA\\cdot CH=5CH$（菱形面积等于底乘高）",
            "$\\therefore 5CH=20$（等量代换），解得 $CH=4$",
            "在 $\\mathrm{Rt}\\triangle OHC$ 中，$OH=\\sqrt{OC^2-CH^2}=\\sqrt{5^2-4^2}=3$（勾股定理）",
            "$\\because$ 题图中点 $C$ 在第二象限",
            "$\\therefore C(-3,4)$",
            "$\\because BC\\parallel OA$ 且 $BC=5$，点 $B$ 在点 $C$ 的右侧",
            "$\\therefore$ 点 $B$ 的横坐标为 $-3+5=2$，纵坐标为 $4$，即 $B(2,4)$"
          ],
          "why": "四个结论全都要用到点 $B$、$C$ 的坐标，先把菱形的高算出来，整个图形就完全定住了。"
        },
        {
          "title": "求点 $F$ 坐标，验证结论①",
          "work": [
            "$\\because$ 点 $F$ 是 $AB$ 的中点，$A(5,0)$，$B(2,4)$",
            "$\\therefore F\\left(\\dfrac{5+2}{2},\\ \\dfrac{0+4}{2}\\right)$，即 $F\\left(\\dfrac{7}{2},2\\right)$（中点坐标公式）",
            "$\\because$ 双曲线 $y=\\dfrac{k}{x}\\ (x>0)$ 经过点 $F\\left(\\dfrac{7}{2},2\\right)$",
            "$\\therefore k=\\dfrac{7}{2}\\times 2=7$（把点 $F$ 的坐标代入 $k=xy$）",
            "$\\therefore$ 双曲线的解析式为 $y=\\dfrac{7}{x}\\ (x>0)$，结论①正确"
          ],
          "why": "双曲线只有一个待定系数 $k$，把中点 $F$ 的横、纵坐标相乘就得到 $k$。"
        },
        {
          "title": "求点 $E$ 坐标，验证结论②",
          "work": [
            "$\\because$ 点 $E$ 在边 $BC$ 上，纵坐标为 $4$，且点 $E$ 在双曲线 $y=\\dfrac{7}{x}$ 上",
            "$\\therefore 4=\\dfrac{7}{x}$，解得 $x=\\dfrac{7}{4}$，即 $E\\left(\\dfrac{7}{4},4\\right)$",
            "设直线 $OE$（图中蓝色虚线）的解析式为 $y=ax$（$a\\ne 0$）",
            "把 $E\\left(\\dfrac{7}{4},4\\right)$ 代入，得 $4=\\dfrac{7}{4}a$",
            "$a=4\\times\\dfrac{4}{7}=\\dfrac{16}{7}$（两边同乘 $\\dfrac{4}{7}$）",
            "$\\therefore$ 直线 $OE$ 的解析式为 $y=\\dfrac{16}{7}x$，结论②正确"
          ],
          "why": "$BC$ 是水平线段，纵坐标处处是 $4$，把 $y=4$ 代入双曲线就能定出点 $E$。"
        },
        {
          "title": "验证结论③和结论④",
          "work": [
            "在 $\\mathrm{Rt}\\triangle CHA$ 中（图中橙色区域），$CH=4$，$HA=HO+OA=3+5=8$",
            "$\\therefore\\tan\\angle CAO=\\tan\\angle CAH=\\dfrac{CH}{HA}=\\dfrac{4}{8}=\\dfrac{1}{2}$（锐角正切的定义，图中绿色角标为 $\\angle CAO$），结论③正确",
            "由勾股定理得 $AC=\\sqrt{CH^2+HA^2}=\\sqrt{4^2+8^2}=\\sqrt{80}=4\\sqrt{5}$",
            "点 $B$ 的坐标为 $(2,4)$，点 $B$ 到 $y$ 轴的距离为 $2$、到 $x$ 轴的距离为 $4$，由勾股定理得 $OB=\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$",
            "$\\therefore AC+OB=4\\sqrt{5}+2\\sqrt{5}=6\\sqrt{5}$，结论④正确",
            "所以①②③④全部正确，共有 $4$ 个，选 D"
          ],
          "why": "已经作出了垂线 $CH$，直接把 $\\angle CAO$ 和对角线 $AC$ 放进直角三角形 $CHA$ 里，一次就能同时算完③和④。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "共有 $4$ 个，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "四个结论全都成立，不止 $1$ 个。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "四个结论全都成立，不止 $2$ 个。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "检验④时容易把半对角线 $OD=\\sqrt{5}$、$AD=2\\sqrt{5}$ 当成整条对角线，错算成 $3\\sqrt{5}$ 而漏判④正确；其实四个结论都成立。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "①②③④逐项计算全部成立，共 $4$ 个。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 271.77\"><polygon points=\"65.38,72.62 65.38,217.23 354.62,217.23\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"217.23\" x2=\"398\" y2=\"217.23\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"173.85\" y1=\"249.77\" x2=\"173.85\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,217.23 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M173.85,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"173.85,217.23 354.62,217.23 246.15,72.62 65.38,72.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"173.85\" y1=\"217.23\" x2=\"246.15\" y2=\"72.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"354.62\" y1=\"217.23\" x2=\"65.38\" y2=\"72.62\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"221.57,25.51 222.63,29.66 223.68,33.64 224.74,37.46 225.8,41.12 226.86,44.63 227.91,48.01 228.97,51.25 230.03,54.38 231.09,57.38 232.14,60.28 233.2,63.08 234.26,65.78 235.32,68.38 236.37,70.9 237.43,73.33 238.49,75.69 239.55,77.97 240.6,80.17 241.66,82.31 242.72,84.38 243.78,86.39 244.83,88.34 245.89,90.23 246.95,92.07 248.01,93.85 249.06,95.59 250.12,97.27 251.18,98.92 252.24,100.51 253.29,102.06 254.35,103.58 255.41,105.05 256.47,106.49 257.52,107.89 258.58,109.25 259.64,110.58 260.7,111.88 261.75,113.15 262.81,114.39 263.87,115.59 264.93,116.77 265.98,117.93 267.04,119.05 268.1,120.15 269.16,121.23 270.21,122.29 271.27,123.32 272.33,124.32 273.39,125.31 274.44,126.28 275.5,127.22 276.56,128.15 277.62,129.06 278.67,129.95 279.73,130.82 280.79,131.67 281.85,132.51 282.9,133.33 283.96,134.14 285.02,134.93 286.08,135.7 287.13,136.47 288.19,137.21 289.25,137.95 290.31,138.67 291.36,139.37 292.42,140.07 293.48,140.75 294.54,141.42 295.59,142.08 296.65,142.73 297.71,143.36 298.77,143.99 299.82,144.6 300.88,145.21 301.94,145.8 303,146.39 304.05,146.96 305.11,147.53 306.17,148.08 307.23,148.63 308.28,149.17 309.34,149.7 310.4,150.23 311.46,150.74 312.51,151.25 313.57,151.75 314.63,152.24 315.69,152.72 316.74,153.2 317.8,153.67 318.86,154.14 319.92,154.59 320.97,155.04 322.03,155.49 323.09,155.92 324.15,156.35 325.2,156.78 326.26,157.2 327.32,157.61 328.38,158.02 329.43,158.42 330.49,158.82 331.55,159.21 332.61,159.6 333.66,159.98 334.72,160.36 335.78,160.73 336.84,161.09 337.89,161.46 338.95,161.81 340.01,162.17 341.07,162.51 342.12,162.86 343.18,163.2 344.24,163.53 345.3,163.86 346.35,164.19 347.41,164.51 348.47,164.83 349.53,165.15 350.58,165.46 351.64,165.77 352.7,166.07 353.76,166.37 354.81,166.67 355.87,166.96 356.93,167.26 357.99,167.54 359.04,167.83 360.1,168.11 361.16,168.38 362.22,168.66 363.27,168.93 364.33,169.2 365.39,169.46 366.45,169.72 367.5,169.98 368.56,170.24 369.62,170.49 370.68,170.75 371.73,170.99 372.79,171.24 373.85,171.48 374.91,171.72 375.96,171.96 377.02,172.2 378.08,172.43 379.14,172.66 380.19,172.89 381.25,173.12 382.31,173.34 383.37,173.56 384.42,173.78 385.48,174 386.54,174.21 387.6,174.43 388.65,174.64 389.71,174.84 390.77,175.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.38\" y1=\"72.62\" x2=\"65.38\" y2=\"217.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"173.85\" y1=\"217.23\" x2=\"249.77\" y2=\"43.69\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"235.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"181.85\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"159.85\" y=\"233.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"65.38,208.23 74.38,208.23 74.38,217.23\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M332.62,217.23 A22,22 0 0,1 334.94,207.39\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"354.62\" cy=\"217.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"350.62\" y=\"234.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"246.15\" cy=\"72.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"252.15\" y=\"68.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"65.38\" cy=\"72.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.38\" y=\"68.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"210\" cy=\"144.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"223\" y=\"143.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"237.12\" cy=\"72.62\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"216.12\" y=\"66.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text><circle cx=\"300.38\" cy=\"144.92\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"307.38\" y=\"140.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"65.38\" cy=\"217.23\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"51.38\" y=\"234.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "过点 $C$ 作 $CH\\perp x$ 轴，把坐标、正切与对角线长度串起来",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "高 $CH\\perp x$ 轴（$CH=4$），$F\\left(\\frac{7}{2},2\\right)$ 为 $AB$ 中点"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "直线 $OE$，经过 $E\\left(\\frac{7}{4},4\\right)$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle CHA$（$CH=4$，$HA=8$），用于求 $\\tan\\angle CAO$ 与 $AC$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "$\\angle CAO$"
            }
          ]
        }
      ],
      "check": "用 $OB\\cdot AC$ 复核第 4 步的两条对角线：$4\\sqrt{5}\\times 2\\sqrt{5}=8\\times 5=40$，与题干 $OB\\cdot AC=40$ 完全一致；且 $D(1,2)$ 到 $O$ 距离为 $\\sqrt{5}$、到 $A$ 距离为 $2\\sqrt{5}$，$\\tan\\angle CAO=\\dfrac{OD}{AD}=\\dfrac{\\sqrt{5}}{2\\sqrt{5}}=\\dfrac{1}{2}$。",
      "pitfalls": [
        "算菱形面积时漏掉 $\\dfrac{1}{2}$，直接用 $5CH=40$ 错算出高 $CH=8$，比边长 $5$ 还大，一定不对。",
        "把点 $C$ 的横坐标写成正数 $3$（漏看点 $C$ 在第二象限），会导致点 $B$、$F$、$E$ 的坐标全错。"
      ],
      "summary": "坐标系里的菱形结合反比例函数：先用面积公式求出高定顶点坐标，再依次求中点、求 $k$、求交点并利用直角三角形验证角和长度。"
    },
    "11": {
      "answer": "$60^\\circ$",
      "knowledge": [
        {
          "name": "特殊角的三角函数值",
          "content": "$\\sin 30^\\circ=\\dfrac{1}{2}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$。已知锐角的正弦值反求角的度数时直接对照使用。"
        }
      ],
      "keys": [
        {
          "q": "$\\sin\\alpha=\\frac{\\sqrt{3}}{2}$",
          "m": "对照特殊角正弦表，$60^\\circ$ 的正弦值恰好是 $\\dfrac{\\sqrt{3}}{2}$。",
          "at": [
            [
              1,
              "$\\because\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$"
            ]
          ]
        },
        {
          "q": "锐角",
          "m": "说明 $0^\\circ<\\alpha<90^\\circ$，满足条件的角唯一。",
          "at": [
            [
              1,
              "又 $\\because\\alpha$ 是锐角"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\alpha=$",
          "m": "写出角度并记得带上度符号 $^\\circ$。"
        }
      ],
      "idea": "对照特殊角的正弦值表，结合 $\\alpha$ 是锐角直接写出度数。",
      "steps": [
        {
          "title": "对照特殊角正弦值求 $\\alpha$",
          "work": [
            "$\\because\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$",
            "又 $\\because\\alpha$ 是锐角，且 $\\sin\\alpha=\\dfrac{\\sqrt{3}}{2}$",
            "$\\therefore\\alpha=60^\\circ$"
          ],
          "why": "在 $0^\\circ$～$90^\\circ$ 之间，锐角的正弦值与角度一一对应。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\alpha=60^\\circ$"
      ],
      "pitfalls": [
        "把 $\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$ 和 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$ 记混，会错填 $30^\\circ$。",
        "填空时漏写度符号 $^\\circ$，只写 $60$ 不规范。"
      ],
      "summary": "牢记 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的正弦值分别是 $\\dfrac{\\sqrt{1}}{2}$、$\\dfrac{\\sqrt{2}}{2}$、$\\dfrac{\\sqrt{3}}{2}$，分子根号内依次是 $1$、$2$、$3$。"
    },
    "12": {
      "answer": "5",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。即若 $AD\\parallel BE\\parallel CF$，则 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$，也有 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$。有三条平行线且已知三段求第四段时用。"
        }
      ],
      "keys": [
        {
          "q": "$AD\\parallel BE\\parallel CF$",
          "m": "三条平行线截两条直线，对应线段的比相等。",
          "at": [
            [
              1,
              "$\\because AD\\parallel BE\\parallel CF$"
            ]
          ]
        },
        {
          "q": "$AB=4$，$BC=6$，$DE=2$",
          "m": "左边两段 $AB=4$、$BC=6$ 都知道，可先求右边的 $EF$，或先求全长 $AC=10$。",
          "at": [
            [
              1,
              "$\\dfrac{4}{6}=\\dfrac{2}{EF}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DF$ 的长",
          "m": "注意题目问的是整条线段 $DF=DE+EF$，不是单独的 $EF$。"
        }
      ],
      "idea": "先用平行线分线段成比例定理求出 $EF$，再加上 $DE$ 得到 $DF$。",
      "steps": [
        {
          "title": "先求 $EF$",
          "work": [
            "$\\because AD\\parallel BE\\parallel CF$",
            "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（平行线分线段成比例定理）",
            "$\\dfrac{4}{6}=\\dfrac{2}{EF}$（代入 $AB=4$，$BC=6$，$DE=2$）",
            "$4EF=12$（交叉相乘）",
            "$EF=3$（两边同除以 $4$）"
          ],
          "why": "$AB$、$BC$ 与 $DE$、$EF$ 是两对上下对应的线段，先算 $EF$ 最直接。"
        },
        {
          "title": "相加求 $DF$",
          "work": [
            "$DF=DE+EF=2+3=5$"
          ],
          "why": "题图中点 $E$ 在线段 $DF$ 上，所以 $DF$ 等于 $DE$ 与 $EF$ 的和。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$DF=DE+EF=2+3=5$"
      ],
      "check": "用整体比验算：$AC=AB+BC=4+6=10$，由 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$ 得 $\\dfrac{4}{10}=\\dfrac{2}{DF}$，解得 $DF=5$，一致。",
      "pitfalls": [
        "算出 $EF=3$ 就直接填答案，没有看清题目问的是整段 $DF$，会错填 $3$。"
      ],
      "summary": "用平行线分线段成比例求长度时，先看清题目问的是局部段还是整段，求完局部段别忘了相加。"
    },
    "13": {
      "answer": "24",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于对应边之比。测高问题中，眼睛到遮挡物和建筑物的水平距离就是两个相似三角形的高。"
        }
      ],
      "keys": [
        {
          "q": "距离 $AF=120\\text{m}$",
          "m": "$AF$ 是大三角形 $ADE$ 中边 $DE$ 上的高，单位是米。",
          "at": [
            [
              2,
              "$\\dfrac{0.08}{DE}=\\dfrac{0.4}{120}$"
            ]
          ]
        },
        {
          "q": "距离 $AG$ 约为 $40\\text{cm}$，食指的长约 $8\\text{cm}$",
          "m": "$AG$ 是小三角形 $ABC$ 的高，$BC=8$ cm 是底边；注意这里的单位是厘米，和 $120$ 米不同，要先统一单位。",
          "at": [
            [
              2,
              "把单位统一为米：$AG=40\\text{ cm}=0.4\\text{ m}$，$BC=8\\text{ cm}=0.08\\text{ m}$"
            ]
          ]
        },
        {
          "q": "食指 $BC$ 和建筑物 $DE$ 都竖直，$AF$ 水平经过点 $G$",
          "src": "题图",
          "m": "$BC\\parallel DE$，且 $AG\\perp BC$、$AF\\perp DE$，由此得 $\\triangle ABC\\sim\\triangle ADE$。",
          "at": [
            [
              1,
              "$\\because$ 食指 $BC$ 与建筑物 $DE$ 都竖直，$\\therefore BC\\parallel DE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "该建筑物的高度约是",
          "m": "求 $DE$ 的长，注意横线后面已经带有单位 $\\text{m}$，只需填数字。"
        }
      ],
      "idea": "先由 $BC\\parallel DE$ 证明 $\\triangle ABC\\sim\\triangle ADE$，再把单位统一后用“对应高的比等于相似比”列方程求 $DE$。",
      "steps": [
        {
          "title": "证明 $\\triangle ABC\\sim\\triangle ADE$",
          "work": [
            "$\\because$ 食指 $BC$ 与建筑物 $DE$ 都竖直，$\\therefore BC\\parallel DE$",
            "$\\therefore\\angle ABC=\\angle ADE$，$\\angle ACB=\\angle AED$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ABC\\sim\\triangle ADE$（两角分别相等的两个三角形相似）"
          ],
          "why": "人眼 $A$ 到食指两端和到建筑物顶底的视线重合，两个三角形共用顶点 $A$ 且底边平行。"
        },
        {
          "title": "统一单位，用对应高的比求 $DE$",
          "work": [
            "把单位统一为米：$AG=40\\text{ cm}=0.4\\text{ m}$，$BC=8\\text{ cm}=0.08\\text{ m}$",
            "$\\because\\triangle ABC\\sim\\triangle ADE$，由题图知水平线 $AF$ 垂直于竖直的 $BC$ 和 $DE$，所以 $AG$ 与 $AF$ 分别是对应边 $BC$ 与 $DE$ 上的高",
            "$\\therefore\\dfrac{BC}{DE}=\\dfrac{AG}{AF}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{0.08}{DE}=\\dfrac{0.4}{120}$（代入 $BC=0.08$，$AG=0.4$，$AF=120$）",
            "$0.4DE=9.6$（交叉相乘）",
            "$DE=24$（m）（两边同除以 $0.4$）"
          ],
          "why": "把厘米全换成米，比例式里所有量都是同一单位，不容易算错小数点。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$DE=24$"
      ],
      "check": "换一种比例验算：同一三角形内“底除以高”相等，$\\dfrac{BC}{AG}=\\dfrac{8\\text{ cm}}{40\\text{ cm}}=\\dfrac{1}{5}$，所以 $DE=\\dfrac{1}{5}AF=\\dfrac{1}{5}\\times 120=24$（m），正确。",
      "pitfalls": [
        "没有统一单位就把 $40$ cm 和 $120$ m 混写，若算成 $\\dfrac{0.08}{DE}=\\dfrac{40}{120}$ 会把答案错算小 $100$ 倍成 $0.24$。",
        "把高和底边的对应顺序写反，列成 $\\dfrac{0.08}{0.4}=\\dfrac{120}{DE}$，会错算成 $600$。"
      ],
      "summary": "用相似测高：先确认两平行线段证相似，再统一单位，按“小底 $:$ 大底 $=$ 小高 $:$ 大高”列式。"
    },
    "14": {
      "answer": "-6",
      "knowledge": [
        {
          "name": "正比例函数与反比例函数交点的对称性",
          "content": "直线 $y=mx$ 与双曲线 $y=\\dfrac{k}{x}$ 的两个交点关于原点 $O$ 对称，所以原点 $O$ 是两交点连线的中点。涉及 $A$、$B$ 两点组成的三角形面积时常用中点 $O$ 把面积平分。"
        },
        {
          "name": "反比例函数比例系数 $k$ 的几何意义",
          "content": "过双曲线 $y=\\dfrac{k}{x}$ 上任意一点向 $x$ 轴（或 $y$ 轴）作垂线，该点、垂足与原点围成的直角三角形面积等于 $\\dfrac{1}{2}|k|$。求完 $|k|$ 后，一定要根据所在象限确定 $k$ 的正负号。"
        }
      ],
      "keys": [
        {
          "q": "函数 $y=mx\\ (m<0)$ 与反比例函数 $y=\\frac{k}{x}\\ (k\\ne 0)$ 交于 $A$、$B$ 两点",
          "m": "交点 $A$、$B$ 关于原点 $O$ 对称，所以 $OA=OB$；且 $m<0$ 说明交点在第二、四象限，故 $k<0$。",
          "at": [
            [
              1,
              "$\\because$ 正比例函数与反比例函数的图象都关于原点 $O$ 对称"
            ],
            [
              3,
              "$\\because$ 点 $A$ 在第二象限"
            ]
          ]
        },
        {
          "q": "点 $C$ 在 $x$ 轴上，且 $AC=AO$",
          "m": "$\\triangle AOC$ 是等腰三角形，过点 $A$ 向 $x$ 轴作垂线，垂足 $H$ 正好平分底边 $OC$。",
          "at": [
            [
              2,
              "$\\because AC=AO$，$AH\\perp OC$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle ABC}=12$",
          "m": "由 $OA=OB$ 先得 $S_{\\triangle AOC}=6$，再由 $CH=OH$ 得 $S_{\\triangle AOH}=3$，最后联系到 $\\dfrac{1}{2}|k|$。",
          "at": [
            [
              1,
              "$\\therefore S_{\\triangle AOC}=\\dfrac{1}{2}S_{\\triangle ABC}=\\dfrac{1}{2}\\times 12=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k=$",
          "m": "算出 $|k|$ 后，千万别漏掉负号。"
        }
      ],
      "idea": "先利用原点 $O$ 平分 $AB$ 求出 $S_{\\triangle AOC}$，再过点 $A$ 作 $AH\\perp x$ 轴，利用等腰三角形三线合一求出 $S_{\\triangle AOH}$，最后由 $k$ 的几何意义和象限定出 $k$。",
      "steps": [
        {
          "title": "利用对称性求 $S_{\\triangle AOC}$",
          "work": [
            "$\\because$ 正比例函数与反比例函数的图象都关于原点 $O$ 对称",
            "$\\therefore$ 交点 $A$ 与点 $B$ 关于原点 $O$ 对称，即 $OA=OB$（关于原点对称的两点到原点距离相等）",
            "$\\therefore S_{\\triangle AOC}=\\dfrac{1}{2}S_{\\triangle ABC}=\\dfrac{1}{2}\\times 12=6$（点 $O$ 是 $AB$ 的中点，$\\triangle AOC$ 与 $\\triangle BOC$ 等底同高，面积相等）"
          ],
          "why": "$\\triangle ABC$ 跨越了上下两个半平面，先利用中点 $O$ 切成一半，把注意力集中到第二象限的 $\\triangle AOC$。"
        },
        {
          "title": "作垂线 $AH\\perp x$ 轴，求 $S_{\\triangle AOH}$",
          "work": [
            "过点 $A$ 作 $AH\\perp x$ 轴于点 $H$（图中红色虚线）",
            "$\\because AC=AO$，$AH\\perp OC$",
            "$\\therefore CH=OH$（等腰三角形底边上的高也是底边上的中线）",
            "$\\therefore S_{\\triangle AOH}=\\dfrac{1}{2}S_{\\triangle AOC}=\\dfrac{1}{2}\\times 6=3$（等底同高的三角形面积相等）"
          ],
          "why": "反比例函数 $k$ 的几何意义对应的是直角三角形 $AOH$ 的面积，作 $AH\\perp x$ 轴正好把等腰三角形平分成两个面积相等的直角三角形。"
        },
        {
          "title": "用 $k$ 的几何意义求 $k$",
          "work": [
            "$\\because$ 点 $A$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，$AH\\perp x$ 轴",
            "$\\therefore S_{\\triangle AOH}=\\dfrac{1}{2}|k|$（反比例函数比例系数的几何意义）",
            "$\\therefore\\dfrac{1}{2}|k|=3$",
            "$|k|=6$（两边同乘 $2$）",
            "$\\because$ 点 $A$ 在第二象限（$m<0$）",
            "$\\therefore k<0$（第二象限内点的横坐标为负、纵坐标为正，$k=xy<0$）",
            "$\\therefore k=-6$"
          ],
          "why": "面积只能求出 $|k|$，最后一定要看图象所在象限来确定正负号。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore k=-6$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 359\"><polygon points=\"134,78 204,183 134,183\" fill=\"#e11d48\" fill-opacity=\"0.17\" stroke=\"none\"/><polygon points=\"134,78 64,183 134,183\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"22\" y1=\"183\" x2=\"358\" y2=\"183\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204\" y1=\"337\" x2=\"204\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,183 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M204,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"29,141 29.8,140.81 30.61,140.61 31.41,140.41 32.21,140.21 33.01,140.01 33.82,139.81 34.62,139.61 35.42,139.4 36.23,139.19 37.03,138.98 37.83,138.77 38.63,138.55 39.44,138.34 40.24,138.12 41.04,137.9 41.84,137.67 42.65,137.45 43.45,137.22 44.25,136.99 45.06,136.76 45.86,136.52 46.66,136.29 47.46,136.05 48.27,135.8 49.07,135.56 49.87,135.31 50.68,135.06 51.48,134.81 52.28,134.55 53.08,134.3 53.89,134.04 54.69,133.77 55.49,133.51 56.3,133.24 57.1,132.97 57.9,132.69 58.7,132.41 59.51,132.13 60.31,131.85 61.11,131.56 61.92,131.27 62.72,130.98 63.52,130.68 64.32,130.38 65.13,130.07 65.93,129.77 66.73,129.46 67.53,129.14 68.34,128.82 69.14,128.5 69.94,128.17 70.75,127.84 71.55,127.51 72.35,127.17 73.15,126.83 73.96,126.48 74.76,126.13 75.56,125.77 76.37,125.41 77.17,125.05 77.97,124.68 78.77,124.31 79.58,123.93 80.38,123.54 81.18,123.15 81.99,122.76 82.79,122.36 83.59,121.96 84.39,121.55 85.2,121.13 86,120.71 86.8,120.29 87.61,119.85 88.41,119.41 89.21,118.97 90.01,118.52 90.82,118.06 91.62,117.6 92.42,117.13 93.22,116.65 94.03,116.16 94.83,115.67 95.63,115.17 96.44,114.67 97.24,114.15 98.04,113.63 98.84,113.1 99.65,112.57 100.45,112.02 101.25,111.46 102.06,110.9 102.86,110.33 103.66,109.75 104.46,109.16 105.27,108.56 106.07,107.95 106.87,107.33 107.68,106.7 108.48,106.05 109.28,105.4 110.08,104.74 110.89,104.06 111.69,103.38 112.49,102.68 113.3,101.97 114.1,101.24 114.9,100.51 115.7,99.76 116.51,98.99 117.31,98.22 118.11,97.42 118.91,96.62 119.72,95.79 120.52,94.95 121.32,94.1 122.13,93.23 122.93,92.34 123.73,91.43 124.53,90.51 125.34,89.56 126.14,88.6 126.94,87.62 127.75,86.61 128.55,85.59 129.35,84.54 130.15,83.47 130.96,82.37 131.76,81.26 132.56,80.11 133.37,78.94 134.17,77.75 134.97,76.52 135.77,75.27 136.58,73.99 137.38,72.67 138.18,71.33 138.99,69.95 139.79,68.54 140.59,67.09 141.39,65.6 142.2,64.07 143,62.51 143.8,60.9 144.6,59.25 145.41,57.56 146.21,55.81 147.01,54.02 147.82,52.18 148.62,50.28 149.42,48.33 150.22,46.32 151.03,44.25 151.83,42.11 152.63,39.91 153.44,37.64 154.24,35.29 155.04,32.87 155.84,30.37 156.65,27.78 157.45,25.11\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"252.3,335.17 252.92,333.25 253.53,331.38 254.15,329.56 254.77,327.78 255.38,326.04 256,324.34 256.62,322.69 257.23,321.07 257.85,319.49 258.47,317.94 259.09,316.43 259.7,314.95 260.32,313.51 260.94,312.09 261.55,310.71 262.17,309.35 262.79,308.03 263.4,306.73 264.02,305.46 264.64,304.21 265.25,302.99 265.87,301.8 266.49,300.62 267.1,299.47 267.72,298.35 268.34,297.24 268.96,296.15 269.57,295.09 270.19,294.05 270.81,293.02 271.42,292.01 272.04,291.02 272.66,290.05 273.27,289.1 273.89,288.16 274.51,287.24 275.12,286.34 275.74,285.45 276.36,284.58 276.97,283.72 277.59,282.88 278.21,282.04 278.83,281.23 279.44,280.43 280.06,279.64 280.68,278.86 281.29,278.09 281.91,277.34 282.53,276.6 283.14,275.87 283.76,275.15 284.38,274.44 284.99,273.75 285.61,273.06 286.23,272.39 286.84,271.72 287.46,271.06 288.08,270.42 288.7,269.78 289.31,269.15 289.93,268.54 290.55,267.93 291.16,267.32 291.78,266.73 292.4,266.15 293.01,265.57 293.63,265 294.25,264.44 294.86,263.89 295.48,263.34 296.1,262.81 296.71,262.28 297.33,261.75 297.95,261.23 298.57,260.72 299.18,260.22 299.8,259.72 300.42,259.23 301.03,258.75 301.65,258.27 302.27,257.8 302.88,257.33 303.5,256.87 304.12,256.41 304.73,255.96 305.35,255.52 305.97,255.08 306.58,254.65 307.2,254.22 307.82,253.8 308.44,253.38 309.05,252.97 309.67,252.56 310.29,252.15 310.9,251.75 311.52,251.36 312.14,250.97 312.75,250.58 313.37,250.2 313.99,249.83 314.6,249.45 315.22,249.08 315.84,248.72 316.45,248.36 317.07,248 317.69,247.65 318.31,247.3 318.92,246.96 319.54,246.61 320.16,246.28 320.77,245.94 321.39,245.61 322.01,245.28 322.62,244.96 323.24,244.64 323.86,244.32 324.47,244.01 325.09,243.7 325.71,243.39 326.32,243.09 326.94,242.78 327.56,242.49 328.18,242.19 328.79,241.9 329.41,241.61 330.03,241.32 330.64,241.04 331.26,240.76 331.88,240.48 332.49,240.2 333.11,239.93 333.73,239.66 334.34,239.39 334.96,239.12 335.58,238.86 336.19,238.6 336.81,238.34 337.43,238.09 338.05,237.83 338.66,237.58 339.28,237.33 339.9,237.09 340.51,236.84 341.13,236.6 341.75,236.36 342.36,236.12 342.98,235.89 343.6,235.65 344.21,235.42 344.83,235.19 345.45,234.96 346.06,234.74 346.68,234.51 347.3,234.29 347.92,234.07 348.53,233.85 349.15,233.64 349.77,233.42 350.38,233.21 351,233\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"106\" y1=\"36\" x2=\"298.5\" y2=\"324.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"134\" y1=\"78\" x2=\"64\" y2=\"183\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"274\" y1=\"288\" x2=\"64\" y2=\"183\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"134\" y1=\"78\" x2=\"134\" y2=\"183\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"201\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"212\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"190\" y=\"199\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"134,174 143,174 143,183\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"99\" y1=\"178\" x2=\"99\" y2=\"188\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"169\" y1=\"178\" x2=\"169\" y2=\"188\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"134\" cy=\"78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147\" y=\"84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"274\" cy=\"288\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"287\" y=\"294\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"64\" cy=\"183\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49\" y=\"199\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"134\" cy=\"183\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"129\" y=\"200\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "作 $AH\\perp x$ 轴，$\\triangle AOH$ 的面积是 $\\triangle ABC$ 面积的 $\\dfrac{1}{4}$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AH\\perp x$ 轴"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle AOH$，面积等于 $\\dfrac{1}{2}|k|=3$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle ACH$，与 $\\triangle AOH$ 面积相等（$CH=OH$）"
            }
          ]
        }
      ],
      "check": "用坐标直接验算：设 $A(-a,b)$（$a>0,b>0$），则 $B(a,-b)$，由 $AC=AO$ 得 $C(-2a,0)$。$\\triangle ABC$ 被 $x$ 轴分成上下两个底均为 $OC=2a$、高均为 $b$ 的三角形，总面积为 $\\dfrac{1}{2}\\cdot 2a\\cdot b+\\dfrac{1}{2}\\cdot 2a\\cdot b=2ab=12$，得 $ab=6$，故 $k=(-a)\\cdot b=-6$。",
      "pitfalls": [
        "算出 $|k|=6$ 就直接填 $6$，忘记双曲线在第二、四象限必须取负号。",
        "把 $S_{\\triangle AOC}=6$ 直接当成 $\\dfrac{1}{2}|k|$，漏掉把等腰三角形平分这一步，会错填 $-12$。"
      ],
      "summary": "反比例函数与面积结合：通过中点和平分把已知面积一步步折算到直角三角形 $AOH$ 上，再用 $\\dfrac{1}{2}|k|$ 求解并按象限定符号。"
    },
    "15": {
      "answer": "$\\frac{\\sqrt{7}}{3}$",
      "knowledge": [
        {
          "name": "翻折（轴对称）的性质",
          "content": "图形沿直线翻折前后全等，对应边相等、对应角相等。解题时先标出翻折后不变的直角、边长和角度。"
        },
        {
          "name": "含 $30^\\circ$ 角的直角三角形与正切",
          "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，另一直角边是 $30^\\circ$ 角对边的 $\\sqrt{3}$ 倍。已知一个角的正切值时，可把这个角的对边与邻边按比例设为含同一个字母 $x$ 的式子。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ABC=\\angle BCD=90^\\circ$，$AB=3$，$BC=\\sqrt{3}$",
          "m": "在 $\\mathrm{Rt}\\triangle ABC$ 里可算出 $\\angle BAC=30^\\circ$、$\\angle ACB=60^\\circ$，从而由 $\\angle BCD=90^\\circ$ 推出 $\\angle ACD=30^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\angle ABC=90^\\circ$，$AB=3$，$BC=\\sqrt{3}$"
            ],
            [
              2,
              "$\\because\\angle BCD=90^\\circ$"
            ]
          ]
        },
        {
          "q": "把 $\\mathrm{Rt}\\triangle ABC$ 沿着 $AC$ 翻折得到 $\\mathrm{Rt}\\triangle AEC$",
          "m": "$CE=CB=\\sqrt{3}$，$\\angle AEC=90^\\circ$，$\\angle ACE=\\angle ACB=60^\\circ$，从而算出 $\\angle ECD=30^\\circ$。",
          "at": [
            [
              2,
              "由翻折的性质得 $CE=BC=\\sqrt{3}$，$\\angle AEC=\\angle ABC=90^\\circ$，$\\angle ACE=\\angle ACB=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\tan\\angle AED=\\frac{\\sqrt{3}}{2}$",
          "m": "过点 $D$ 作 $DM\\perp CE$，利用 $DM\\parallel AE$ 把 $\\angle AED$ 转化成直角三角形 $DME$ 里的内错角 $\\angle EDM$。",
          "at": [
            [
              3,
              "$\\therefore\\tan\\angle EDM=\\tan\\angle AED=\\dfrac{\\sqrt{3}}{2}$"
            ]
          ]
        },
        {
          "q": "（$AB>CD$）",
          "m": "说明 $CD<3$，用来排除垂足 $M$ 落在 $CE$ 延长线上时算出的 $CD=4$ 这一情况。",
          "at": [
            [
              4,
              "与已知 $AB>CD$（即 $CD<3$）矛盾，故垂足 $M$ 只能在线段 $CE$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $DE$ 的长度",
          "m": "在 $\\mathrm{Rt}\\triangle DME$ 中用勾股定理算出 $DE$。"
        }
      ],
      "idea": "先由 $AB=3$、$BC=\\sqrt{3}$ 和翻折性质求出 $CE=\\sqrt{3}$、$\\angle AEC=90^\\circ$ 与 $\\angle ECD=30^\\circ$；再过点 $D$ 作 $DM\\perp CE$，利用 $DM\\parallel AE$ 把 $\\tan\\angle AED$ 搬进 $\\mathrm{Rt}\\triangle DME$，设参数 $x$ 利用 $CM+EM=CE$ 求解。",
      "steps": [
        {
          "title": "在 $\\mathrm{Rt}\\triangle ABC$ 中求特殊角",
          "work": [
            "$\\because\\angle ABC=90^\\circ$，$AB=3$，$BC=\\sqrt{3}$",
            "$\\therefore\\tan\\angle BAC=\\dfrac{BC}{AB}=\\dfrac{\\sqrt{3}}{3}$（锐角正切的定义）",
            "$\\therefore\\angle BAC=30^\\circ$",
            "$\\therefore\\angle ACB=90^\\circ-30^\\circ=60^\\circ$（直角三角形的两个锐角互余）"
          ],
          "why": "两条直角边的比恰好是 $1:\\sqrt{3}$，立刻能认出这是含 $30^\\circ$ 角的特殊直角三角形。"
        },
        {
          "title": "利用翻折求 $CE$、$\\angle AEC$ 和 $\\angle ECD$",
          "work": [
            "由翻折的性质得 $CE=BC=\\sqrt{3}$，$\\angle AEC=\\angle ABC=90^\\circ$，$\\angle ACE=\\angle ACB=60^\\circ$",
            "$\\because\\angle BCD=90^\\circ$",
            "$\\therefore\\angle ACD=\\angle BCD-\\angle ACB=90^\\circ-60^\\circ=30^\\circ$",
            "$\\therefore\\angle ECD=\\angle ACE-\\angle ACD=60^\\circ-30^\\circ=30^\\circ$"
          ],
          "why": "翻折后出现了 $CE=\\sqrt{3}$、$\\angle AEC=90^\\circ$ 和 $\\angle ECD=30^\\circ$ 这三个好用的已知量。"
        },
        {
          "title": "过点 $D$ 作 $DM\\perp CE$，转化 $\\angle AED$",
          "work": [
            "过点 $D$ 作 $DM\\perp$ 直线 $CE$ 于点 $M$（图中红色虚线）",
            "$\\because\\angle AEC=90^\\circ$，$DM\\perp$ 直线 $CE$",
            "$\\therefore\\angle DMC=\\angle DME=90^\\circ$，$DM\\parallel AE$（垂直于同一条直线的两条直线平行）",
            "$\\therefore\\angle EDM=\\angle AED$（两直线平行，内错角相等；图中绿色角标）",
            "$\\therefore\\tan\\angle EDM=\\tan\\angle AED=\\dfrac{\\sqrt{3}}{2}$"
          ],
          "why": "$\\angle AED$ 不在直角三角形里，利用 $\\angle AEC=90^\\circ$ 作 $DM\\perp CE$，既能与 $AE$ 平行转化 $\\angle AED$，又能同时把 $30^\\circ$ 角 $\\angle ECD$ 放进直角三角形 $DMC$。"
        },
        {
          "title": "设参数 $x$ 求 $x$ 并算出 $DE$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle DME$ 中，$\\tan\\angle EDM=\\dfrac{EM}{DM}=\\dfrac{\\sqrt{3}}{2}$",
            "设 $EM=\\sqrt{3}x$，$DM=2x$（$x>0$）",
            "在 $\\mathrm{Rt}\\triangle DMC$ 中，$\\angle DMC=90^\\circ$，$\\angle ECD=30^\\circ$",
            "$\\therefore CD=2DM=4x$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
            "$CM=\\sqrt{CD^2-DM^2}=\\sqrt{(4x)^2-(2x)^2}=2\\sqrt{3}x$（勾股定理）",
            "$\\because\\angle ECD=30^\\circ$ 为锐角，垂足 $M$ 落在射线 $CE$ 上；若垂足 $M$ 落在 $CE$ 的延长线上，则 $CE=CM-EM=2\\sqrt{3}x-\\sqrt{3}x=\\sqrt{3}x=\\sqrt{3}$，得 $x=1$，此时 $CD=4x=4$，与已知 $AB>CD$（即 $CD<3$）矛盾，故垂足 $M$ 只能在线段 $CE$ 上",
            "$\\therefore CM+EM=CE$",
            "$2\\sqrt{3}x+\\sqrt{3}x=\\sqrt{3}$",
            "$3\\sqrt{3}x=\\sqrt{3}$（合并同类项）",
            "$x=\\dfrac{1}{3}$（两边同除以 $3\\sqrt{3}$）",
            "$\\therefore$ 在 $\\mathrm{Rt}\\triangle DME$ 中，$DE=\\sqrt{EM^2+DM^2}=\\sqrt{(\\sqrt{3}x)^2+(2x)^2}=\\sqrt{3x^2+4x^2}=\\sqrt{7}x=\\dfrac{\\sqrt{7}}{3}$（勾股定理）"
          ],
          "why": "$\\triangle DME$ 和 $\\triangle DMC$ 共用直角边 $DM$，把两条竖直段 $EM$ 和 $CM$ 都用 $x$ 表示出来，就能用总长 $CE=\\sqrt{3}$ 列出方程。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$DE=\\sqrt{EM^2+DM^2}=\\sqrt{(\\sqrt{3}x)^2+(2x)^2}=\\sqrt{3x^2+4x^2}=\\sqrt{7}x=\\dfrac{\\sqrt{7}}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 347.9\"><polygon points=\"210.13,136.44 239.07,86.31 195.66,61.24\" fill=\"#e11d48\" fill-opacity=\"0.17\" stroke=\"none\"/><polygon points=\"210.13,136.44 239.07,86.31 325.9,136.44\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polyline points=\"65.41,286.83 325.9,286.83 325.9,136.44 210.13,136.44 65.41,286.83\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.41\" y1=\"286.83\" x2=\"325.9\" y2=\"136.44\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.41\" y1=\"286.83\" x2=\"195.66\" y2=\"61.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"325.9\" y1=\"136.44\" x2=\"195.66\" y2=\"61.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210.13\" y1=\"136.44\" x2=\"195.66\" y2=\"61.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210.13\" y1=\"136.44\" x2=\"239.07\" y2=\"86.31\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"316.9,286.83 316.9,277.83 325.9,277.83\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"191.16,69.03 198.95,73.53 203.45,65.74\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"235.07,93.23 228.14,89.23 232.14,82.31\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M200.57,86.77 A26,26 0 0,1 182.66,83.76\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M206.54,117.78 A19,19 0 0,1 219.63,119.98\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"65.41\" cy=\"286.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.41\" y=\"292.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"325.9\" cy=\"286.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"332.9\" y=\"292.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"325.9\" cy=\"136.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"333.9\" y=\"140.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"210.13\" cy=\"136.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190.13\" y=\"140.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"195.66\" cy=\"61.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190.66\" y=\"52.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"239.07\" cy=\"86.31\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"244.07\" y=\"78.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "作 $DM\\perp CE$，利用 $DM\\parallel AE$ 将 $\\angle AED$ 转化到 $\\mathrm{Rt}\\triangle DME$ 中",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $DM\\perp CE$（且 $DM\\parallel AE$）"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle DME$，其中 $EM=\\sqrt{3}x$，$DM=2x$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle DMC$，含 $\\angle ECD=30^\\circ$，$CM=2\\sqrt{3}x$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的内错角 $\\angle AED=\\angle EDM$"
            }
          ]
        }
      ],
      "check": "换一种辅助线验算：此时 $CD=4x=\\dfrac{4}{3}$。延长 $CD$ 交 $AE$ 于点 $P$，在 $\\mathrm{Rt}\\triangle PEC$ 中 $\\angle ECP=30^\\circ$、$CE=\\sqrt{3}$，得 $EP=1$、$CP=2$，则 $PD=CP-CD=\\dfrac{2}{3}$。过 $D$ 作 $DH\\perp AE$ 于 $H$，因 $\\angle EPD=60^\\circ$，得 $PH=\\dfrac{1}{3}$、$DH=\\dfrac{\\sqrt{3}}{3}$、$EH=1-\\dfrac{1}{3}=\\dfrac{2}{3}$，于是 $\\tan\\angle AED=\\dfrac{DH}{EH}=\\dfrac{\\sqrt{3}}{2}$，且 $DE=\\sqrt{\\left(\\dfrac{2}{3}\\right)^2+\\left(\\dfrac{\\sqrt{3}}{3}\\right)^2}=\\dfrac{\\sqrt{7}}{3}$，完全一致。",
      "pitfalls": [
        "把 $\\tan\\angle EDM=\\dfrac{EM}{DM}$ 写成 $\\dfrac{DM}{EM}$，会设反 $DM=\\sqrt{3}x$、$EM=2x$，算错全题。",
        "求完 $x=\\dfrac{1}{3}$ 后忘了 $DE=\\sqrt{EM^2+DM^2}=\\sqrt{7}x$，误把 $DM=\\dfrac{2}{3}$ 当成 $DE$。"
      ],
      "summary": "把已知三角函数值的角用平行线转移到直角三角形里，再利用公共直角边把两个直角三角形的边长都用同一个参数表示，列方程即可。"
    },
    "16": {
      "answer": "$3+2\\sqrt{3}$",
      "knowledge": [
        {
          "name": "实数混合运算常用法则",
          "content": "负数的绝对值等于该数的相反数；非零数的 $-1$ 次幂等于该数的倒数，即 $a^{-1}=\\dfrac{1}{a}$；非零数的 $0$ 次幂等于 $1$，即 $a^0=1$；$\\tan 60^\\circ=\\sqrt{3}$；二次根式先化为最简形式再合并同类二次根式。"
        }
      ],
      "keys": [
        {
          "q": "$| -\\sqrt{3} |+\\left(\\frac{1}{2}\\right)^{-1}+(\\pi+1)^0-\\tan 60^\\circ+\\sqrt{12}$",
          "m": "式子由五项组成：负数绝对值取相反数，$-1$ 次幂取倒数，非零数的 $0$ 次幂等于 $1$，$\\tan 60^\\circ=\\sqrt{3}$，$\\sqrt{12}=2\\sqrt{3}$。",
          "at": [
            [
              1,
              "$|-\\sqrt{3}|=\\sqrt{3}$"
            ],
            [
              1,
              "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$"
            ],
            [
              1,
              "$(\\pi+1)^0=1$"
            ],
            [
              1,
              "$\\tan 60^\\circ=\\sqrt{3}$，$\\sqrt{12}=\\sqrt{4\\times 3}=2\\sqrt{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "计算",
          "m": "先逐项化简，再把常数项和含 $\\sqrt{3}$ 的项分别合并。"
        }
      ],
      "idea": "把算式中的五项分别化简成最简数，再合并常数项和含 $\\sqrt{3}$ 的同类二次根式。",
      "steps": [
        {
          "title": "逐项化简",
          "work": [
            "$|-\\sqrt{3}|=\\sqrt{3}$（负数的绝对值等于该数的相反数）",
            "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$（非零数的 $-1$ 次幂等于该数的倒数）",
            "$(\\pi+1)^0=1$（非零数的 $0$ 次幂等于 $1$）",
            "$\\tan 60^\\circ=\\sqrt{3}$，$\\sqrt{12}=\\sqrt{4\\times 3}=2\\sqrt{3}$",
            "原式 $=\\sqrt{3}+2+1-\\sqrt{3}+2\\sqrt{3}$"
          ],
          "why": "混合运算先分别处理绝对值、负整数指数幂、零指数幂、三角函数值和二次根式化简，不容易漏符号。"
        },
        {
          "title": "合并同类项",
          "work": [
            "$=(2+1)+(\\sqrt{3}-\\sqrt{3}+2\\sqrt{3})$（把常数项和含 $\\sqrt{3}$ 的项分别归类）",
            "$=3+2\\sqrt{3}$"
          ],
          "why": "$\\sqrt{3}$ 和 $-\\sqrt{3}$ 互为相反数，相加刚好抵消。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=3+2\\sqrt{3}$"
      ],
      "pitfalls": [
        "把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 错算成 $-\\dfrac{1}{2}$ 或 $-2$，负指数表示取倒数，不改变正负号。",
        "把 $(\\pi+1)^0$ 错算成 $0$，记住非零数的 $0$ 次幂等于 $1$。",
        "把 $\\tan 60^\\circ$ 错记成 $\\dfrac{\\sqrt{3}}{3}$（$\\dfrac{\\sqrt{3}}{3}$ 是 $\\tan 30^\\circ$）。"
      ],
      "summary": "实数混合计算分两步：第一步五种运算逐项化简并保留前面的加减号，第二步分别合并常数与同类二次根式。"
    },
    "17": {
      "answer": "$4$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。两个直角三角形共用一个锐角时，直接用这个判定定理。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。写比例式时一定要按相似记号里对应顶点的位置一一对齐。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle C=90^\\circ$",
          "m": "$\\triangle ABC$ 是直角三角形，已有直角 $\\angle C$。",
          "at": [
            [
              1,
              "$\\because\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$DE\\perp AB$ 于点 $E$",
          "m": "得到第二个直角 $\\angle AED=90^\\circ$，与 $\\angle C$ 相等。",
          "at": [
            [
              1,
              "$\\because DE\\perp AB$"
            ]
          ]
        },
        {
          "q": "$AB=10$，$BC=6$，$DE=2.4$",
          "m": "$AB$、$BC$ 是 $\\triangle ABC$ 的斜边和 $\\angle A$ 的对边，$AD$、$DE$ 是 $\\triangle ADE$ 的斜边和 $\\angle A$ 的对边。",
          "at": [
            [
              2,
              "$\\dfrac{AD}{10}=\\dfrac{2.4}{6}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $AD$ 的长",
          "m": "证相似后直接列出含 $AD$ 的比例式。"
        }
      ],
      "idea": "利用直角相等和公共角 $\\angle A$ 证明 $\\triangle ADE\\sim\\triangle ABC$，再用对应边成比例求出 $AD$。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\sim\\triangle ABC$",
          "work": [
            "$\\because DE\\perp AB$",
            "$\\therefore\\angle AED=90^\\circ$（垂直的定义）",
            "$\\because\\angle C=90^\\circ$",
            "$\\therefore\\angle AED=\\angle C$（等量代换）",
            "又 $\\because\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个直角三角形共用锐角 $\\angle A$，对应顶点是 $A$ 对 $A$、$D$ 对 $B$、$E$ 对 $C$。"
        },
        {
          "title": "用对应边成比例求 $AD$",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$（相似三角形的对应边成比例）",
            "$\\dfrac{AD}{10}=\\dfrac{2.4}{6}$（代入 $AB=10$，$DE=2.4$，$BC=6$）",
            "$6AD=24$（交叉相乘）",
            "$AD=4$（两边同除以 $6$）"
          ],
          "why": "在对应关系 $A\\leftrightarrow A$、$D\\leftrightarrow B$、$E\\leftrightarrow C$ 中，$AD$ 对应 $AB$，$DE$ 对应 $BC$，刚好三个已知、一个未知。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AD=4$"
      ],
      "check": "用正弦值验算：在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\sin A=\\dfrac{BC}{AB}=\\dfrac{6}{10}=0.6$；在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\sin A=\\dfrac{DE}{AD}=\\dfrac{2.4}{4}=0.6$，两个正弦值相等，正确。",
      "pitfalls": [
        "没有对齐直角顶点，把 $\\triangle ADE$ 的直角边 $DE$ 和 $\\triangle ABC$ 的斜边 $AB$ 错配成对应边。",
        "去绕远路先用勾股定理求 $AC=8$，反而容易把 $AD$ 和 $AE$ 弄混。"
      ],
      "summary": "直角三角形内部作斜边垂线，立刻用“公共角 + 直角”证相似，按对应顶点写比例式就能一步求出边长。"
    },
    "18": {
      "answer": "（1）位似中心 $P$ 的坐标为 $(-5,-1)$；（2）连接 $O(0,0)$、$A_2(-4,-2)$、$B_2(-2,-6)$ 得 $\\triangle OA_2B_2$（见图解）；（3）$10$",
      "knowledge": [
        {
          "name": "位似中心的确定方法",
          "content": "位似图形的每组对应点所在直线都经过位似中心。在网格中找位似中心时，连接任意两组对应点并延长，这两条直线的交点就是位似中心，再用第三组对应点连线检验。"
        },
        {
          "name": "以原点为位似中心的坐标与面积规律",
          "content": "以原点为位似中心、相似比为 $k$ 时，同侧图形对应点的横、纵坐标都乘 $k$，异侧都乘 $-k$；位似图形的面积比等于位似比的平方，即 $k^2$。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle O_1A_1B_1$ 与 $\\triangle OAB$ 是关于点 $P$ 为位似中心的位似图形",
          "m": "对应顶点是 $O_1$ 对 $O$、$A_1$ 对 $A$、$B_1$ 对 $B$，连接 $O_1O$、$A_1A$、$B_1B$ 并延长必交于点 $P$。",
          "at": [
            [
              1,
              "连接 $O_1O$、$A_1A$、$B_1B$ 并向左侧延长（图中蓝色虚线）"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，在第三象限",
          "m": "$\\triangle OAB$ 本身就在第三象限，新图形也在第三象限，说明在原点同侧，坐标乘正数 $+2$。",
          "at": [
            [
              2,
              "$\\because\\triangle OAB$ 和所求 $\\triangle OA_2B_2$ 都在第三象限（原点 $O$ 的同侧）"
            ]
          ]
        },
        {
          "q": "位似比为 $2:1$",
          "m": "新图形与原图形的相似比是 $2$，各顶点横、纵坐标都乘 $2$，面积是原来的 $2^2=4$ 倍。",
          "at": [
            [
              2,
              "把横、纵坐标都乘 $2$"
            ],
            [
              3,
              "$\\because\\triangle OA_2B_2$ 与 $\\triangle OAB$ 的位似比为 $2:1$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle OAB}$ 的面积为 $2.5$",
          "m": "把 $2.5$ 乘面积比 $4$ 就得到 $\\triangle OA_2B_2$ 的面积。",
          "at": [
            [
              3,
              "$\\therefore S_{\\triangle OA_2B_2}=4\\times 2.5=10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle OA_2B_2$ 的面积为",
          "m": "完成画图后用面积比公式算出结果。"
        }
      ],
      "idea": "第（1）问连接三组对应点并延长找到交点 $P$；第（2）问因在同侧把 $A$、$B$ 的坐标都乘 $2$ 描点连线；第（3）问用“面积比等于位似比的平方”计算。",
      "steps": [
        {
          "title": "（1）作对应点连线，找位似中心 $P$",
          "work": [
            "由题图方格读出各顶点坐标：$O(0,0)$，$A(-2,-1)$，$B(-1,-3)$；$O_1(5,1)$，$A_1(1,-1)$，$B_1(3,-5)$",
            "连接 $O_1O$、$A_1A$、$B_1B$ 并向左侧延长（图中蓝色虚线）",
            "观察网格：$A_1(1,-1)$ 与 $A(-2,-1)$ 在水平直线 $y=-1$ 上；从 $O_1(5,1)$ 到 $O(0,0)$ 向左 $5$ 格、向下 $1$ 格，再向左 $5$ 格、向下 $1$ 格到达点 $(-5,-1)$",
            "检验 $B_1(3,-5)$ 与 $B(-1,-3)$：向左 $4$ 格、向上 $2$ 格到 $B$，再向左 $4$ 格、向上 $2$ 格同样到达点 $(-5,-1)$",
            "$\\therefore$ 三条直线交于同一点 $P(-5,-1)$，在图中标出点 $P$ 即可"
          ],
          "why": "按格子的水平和竖直步数延伸连线，能精确锁定交点 $P$ 的格点位置，不靠目测。"
        },
        {
          "title": "（2）求对应点坐标并画 $\\triangle OA_2B_2$",
          "work": [
            "$\\because\\triangle OAB$ 和所求 $\\triangle OA_2B_2$ 都在第三象限（原点 $O$ 的同侧），且位似比为 $2:1$",
            "$\\therefore$ 以原点 $O$ 为位似中心，把横、纵坐标都乘 $2$（同侧位似变换的坐标规律）",
            "点 $O(0,0)$ 对应点 $O(0,0)$",
            "点 $A(-2,-1)$ 对应点 $A_2(-2\\times 2,\\ -1\\times 2)$，即 $A_2(-4,-2)$",
            "点 $B(-1,-3)$ 对应点 $B_2(-1\\times 2,\\ -3\\times 2)$，即 $B_2(-2,-6)$",
            "在方格纸中描出点 $A_2$、$B_2$，顺次连接 $O$、$A_2$、$B_2$，得到 $\\triangle OA_2B_2$（图中红色三角形）"
          ],
          "why": "题目限定了“在第三象限”，所以唯一确定是原点同侧的放大，坐标乘正数 $2$。"
        },
        {
          "title": "（3）求 $\\triangle OA_2B_2$ 的面积",
          "work": [
            "$\\because\\triangle OA_2B_2$ 与 $\\triangle OAB$ 的位似比为 $2:1$",
            "$\\therefore\\dfrac{S_{\\triangle OA_2B_2}}{S_{\\triangle OAB}}=2^2=4$（相似三角形面积的比等于相似比的平方）",
            "$\\because S_{\\triangle OAB}=2.5$",
            "$\\therefore S_{\\triangle OA_2B_2}=4\\times 2.5=10$（代入 $S_{\\triangle OAB}=2.5$）"
          ],
          "why": "位似图形一定是相似图形，直接用相似比的平方就能算面积。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore S_{\\triangle OA_2B_2}=4\\times 2.5=10$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 355.38\"><polygon points=\"210,118.94 92.5,177.69 151.25,295.19\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"33.75\" y1=\"324.56\" x2=\"33.75\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.13\" y1=\"324.56\" x2=\"63.13\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"92.5\" y1=\"324.56\" x2=\"92.5\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"121.88\" y1=\"324.56\" x2=\"121.88\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.25\" y1=\"324.56\" x2=\"151.25\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180.63\" y1=\"324.56\" x2=\"180.63\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"324.56\" x2=\"210\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"239.38\" y1=\"324.56\" x2=\"239.38\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.75\" y1=\"324.56\" x2=\"268.75\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.13\" y1=\"324.56\" x2=\"298.13\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"327.5\" y1=\"324.56\" x2=\"327.5\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"356.88\" y1=\"324.56\" x2=\"356.88\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"386.25\" y1=\"324.56\" x2=\"386.25\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"324.56\" x2=\"386.25\" y2=\"324.56\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"295.19\" x2=\"386.25\" y2=\"295.19\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"265.81\" x2=\"386.25\" y2=\"265.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"236.44\" x2=\"386.25\" y2=\"236.44\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"207.06\" x2=\"386.25\" y2=\"207.06\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"177.69\" x2=\"386.25\" y2=\"177.69\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"148.31\" x2=\"386.25\" y2=\"148.31\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"118.94\" x2=\"386.25\" y2=\"118.94\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"89.56\" x2=\"386.25\" y2=\"89.56\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"60.19\" x2=\"386.25\" y2=\"60.19\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"33.75\" y1=\"30.81\" x2=\"386.25\" y2=\"30.81\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"118.94\" x2=\"398\" y2=\"118.94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"333.38\" x2=\"210\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,118.94 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M210,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"356.88\" y1=\"89.56\" x2=\"63.13\" y2=\"148.31\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"239.38\" y1=\"148.31\" x2=\"63.13\" y2=\"148.31\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.13\" y1=\"265.81\" x2=\"63.13\" y2=\"148.31\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"210,118.94 151.25,148.31 180.63,207.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"356.88,89.56 239.38,148.31 298.13,265.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"210,118.94 92.5,177.69 151.25,295.19\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"136.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"218\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"210\" cy=\"118.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"215\" y=\"112.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"151.25\" cy=\"148.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142.5\" y=\"170.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"180.63\" cy=\"207.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192\" y=\"204.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"356.88\" cy=\"89.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"361.88\" y=\"85.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"239.38\" cy=\"148.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"218\" y=\"166.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"298.13\" cy=\"265.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.13\" y=\"273.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"63.13\" cy=\"148.31\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"47.13\" y=\"142.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"92.5\" cy=\"177.69\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"70.5\" y=\"191.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"151.25\" cy=\"295.19\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"125\" y=\"309.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "蓝色虚线交于位似中心 $P(-5,-1)$，红色三角形为第三象限的 $\\triangle OA_2B_2$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对应点连线 $O_1O$、$A_1A$、$B_1B$，交于位似中心 $P(-5,-1)$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "放大后的 $\\triangle OA_2B_2$，$A_2(-4,-2)$，$B_2(-2,-6)$"
            }
          ]
        }
      ],
      "check": "用外接长方形面积验算第（3）问：用 $x=-4$ 到 $0$、$y=-6$ 到 $0$ 的长方形（面积 $4\\times 6=24$）围住 $\\triangle OA_2B_2$，减去周围三个直角三角形的面积 $\\dfrac{1}{2}\\times 4\\times 2=4$、$\\dfrac{1}{2}\\times 2\\times 4=4$、$\\dfrac{1}{2}\\times 2\\times 6=6$，得 $24-4-4-6=10$，正确。",
      "pitfalls": [
        "第（2）问漏看“在第三象限”的限制，错把坐标乘 $-2$ 画到了第一象限。",
        "第（3）问把面积比当成位似比 $2:1$，算成 $2.5\\times 2=5$，漏了平方。"
      ],
      "summary": "方格纸位似题：找位似中心连对应点取交点；以原点为位似中心画图先判同侧（乘 $k$）还是异侧（乘 $-k$）；求面积记住乘 $k^2$。"
    },
    "19": {
      "answer": "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{1}{6}$",
      "knowledge": [
        {
          "name": "等可能事件的概率公式",
          "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么 $P(A)=\\dfrac{m}{n}$。转盘被等分且交线重转时，落在每个区域的可能性相等。"
        },
        {
          "name": "用列表法求两步试验的概率",
          "content": "试验分两步（如转动两个转盘）且每步结果有限时，用表格把所有搭配全部列出，再数出符合要求的结果数除以总结果数。"
        }
      ],
      "keys": [
        {
          "q": "分别被分成了 $4$ 等份与 $3$ 等份",
          "m": "甲盘有 $4$ 种等可能结果，乙盘有 $3$ 种等可能结果，合起来共 $4\\times 3=12$ 种等可能结果。",
          "at": [
            [
              1,
              "共有 $4$ 种等可能的结果"
            ],
            [
              2,
              "共有 $12$ 种等可能的结果"
            ]
          ]
        },
        {
          "q": "甲盘标有 $A$、$B$、$C$、$D$，乙盘标有 $P$、$Q$、$R$",
          "src": "题图",
          "m": "读出两盘的所有字母，才能正确列出表格。",
          "at": [
            [
              1,
              "甲盘被等分为 $A$、$B$、$C$、$D$ 四个区域"
            ],
            [
              2,
              "乙盘的 $3$ 个区域为 $P$、$Q$、$R$"
            ]
          ]
        },
        {
          "q": "甲盘指针落在 $C$ 区域且乙盘指针未落在 $Q$ 区域",
          "m": "注意“未落在 $Q$ 区域”意思是乙盘落在 $P$ 或 $R$，不能把 $(C,Q)$ 算进去。",
          "at": [
            [
              2,
              "满足甲盘落在 $C$ 区域且乙盘未落在 $Q$ 区域的结果有 $(C,P)$、$(C,R)$，共 $2$ 种"
            ]
          ]
        },
        {
          "goal": true,
          "q": "概率",
          "m": "结果必须约分成最简分数。"
        }
      ],
      "idea": "第（1）问用 $1$ 除以 $4$；第（2）问列出 $4\\times 3$ 表格，标出满足“甲是 $C$ 且乙不是 $Q$”的格子，再求比值。",
      "steps": [
        {
          "title": "（1）求甲盘指针落在 $A$ 区域的概率",
          "work": [
            "甲盘被等分为 $A$、$B$、$C$、$D$ 四个区域，共有 $4$ 种等可能的结果",
            "其中指针落在 $A$ 区域的结果有 $1$ 种",
            "$\\therefore P(\\text{甲盘落在 }A\\text{ 区域})=\\dfrac{1}{4}$"
          ],
          "why": "甲盘四等分且压线重转，四个区域被指到的机会完全相同。"
        },
        {
          "title": "（2）列表求两盘组合的概率",
          "work": [
            "甲盘的 $4$ 个区域为 $A$、$B$、$C$、$D$，乙盘的 $3$ 个区域为 $P$、$Q$、$R$，列表见下方图解",
            "由表格可知，共有 $12$ 种等可能的结果",
            "其中满足甲盘落在 $C$ 区域且乙盘未落在 $Q$ 区域的结果有 $(C,P)$、$(C,R)$，共 $2$ 种（图中红色底纹格子）",
            "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$（等可能事件的概率公式）"
          ],
          "why": "题目明确要求“用列表或画树状图的方法”，列表能把全部 $12$ 种结果排齐，一眼数清。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 408 218\"><rect x=\"108\" y=\"130\" width=\"96\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"300\" y=\"130\" width=\"96\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"204\" y1=\"12\" x2=\"204\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"300\" y1=\"12\" x2=\"300\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"396\" y1=\"12\" x2=\"396\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"396\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"54\" x2=\"396\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"92\" x2=\"396\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"130\" x2=\"396\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"168\" x2=\"396\" y2=\"168\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"206\" x2=\"396\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"102\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">乙盘</text><text x=\"20\" y=\"48\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">甲盘</text><text x=\"156\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">P</text><text x=\"252\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">Q</text><text x=\"348\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">R</text><text x=\"60\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"156\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, P)</text><text x=\"252\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, Q)</text><text x=\"348\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(A, R)</text><text x=\"60\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"156\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, P)</text><text x=\"252\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, Q)</text><text x=\"348\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(B, R)</text><text x=\"60\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"156\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(C, P)</text><text x=\"252\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(C, Q)</text><text x=\"348\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">(C, R)</text><text x=\"60\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"156\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, P)</text><text x=\"252\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, Q)</text><text x=\"348\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">(D, R)</text></svg>",
          "caption": "第（2）问的列表：甲盘 $4$ 种结果与乙盘 $3$ 种结果的所有搭配",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "甲盘落在 $C$ 且乙盘未落在 $Q$ 的 $2$ 种结果：$(C,P)$、$(C,R)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "没看清“未落在 $Q$ 区域”里的“未”字，错把 $(C,Q)$ 当成符合条件的结果，会错算成 $\\dfrac{1}{12}$。",
        "写出 $\\dfrac{2}{12}$ 后忘记约分，应化简成最简分数 $\\dfrac{1}{6}$。"
      ],
      "summary": "两步随机试验求概率：先列表或画树状图列出全部等可能结果，再逐字核对限制词（如“未”“至少”“不同”）数出符合的个数并约分。"
    },
    "20": {
      "answer": "（1）$y=\\dfrac{8}{x}$；（2）$2<x<8$；（3）$P(7,0)$ 或 $P(13,0)$",
      "knowledge": [
        {
          "name": "待定系数法求反比例函数表达式",
          "content": "若点 $(x_0,y_0)$ 是直线与双曲线 $y=\\dfrac{k}{x}$ 的交点，先用直线方程补全这个点的未知坐标，再算 $k=x_0y_0$。"
        },
        {
          "name": "用函数图象解不等式",
          "content": "比较两个函数 $y_1$ 与 $y_2$ 的大小时，不等式 $y_1>y_2$ 在图象上对应的是 $y_1$ 的图象位于 $y_2$ 的图象上方时自变量 $x$ 的取值范围，以两图象交点的横坐标为分界。"
        },
        {
          "name": "坐标系中有一边在坐标轴上的三角形面积",
          "content": "若三角形的一边 $DP$ 在 $x$ 轴上，则底边长 $DP=|x_P-x_D|$，高等于第三个顶点到 $x$ 轴的距离（即该顶点纵坐标的绝对值）。由 $DP=|x_P-x_D|$ 反求点 $P$ 坐标时，点 $P$ 在点 $D$ 左侧和右侧各有一解。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y=-\\frac{1}{2}x+5$",
          "m": "把点 $A(m,4)$ 的纵坐标代入就能求 $m$；令 $y=0$ 就能求出与 $x$ 轴交点 $D$ 的坐标。",
          "at": [
            [
              1,
              "把 $A(m,4)$ 代入直线 $y=-\\dfrac{1}{2}x+5$"
            ],
            [
              3,
              "在直线 $y=-\\dfrac{1}{2}x+5$ 中，令 $y=0$"
            ]
          ]
        },
        {
          "q": "点 $A(m,4)$ 和点 $B(8,n)$",
          "m": "两个交点的横坐标 $2$ 和 $8$ 就是第（2）问不等式解集的左右分界点。",
          "at": [
            [
              2,
              "两图象在第一象限的交点为 $A(2,4)$ 和 $B(8,1)$"
            ]
          ]
        },
        {
          "q": "当 $x>0$ 时",
          "m": "只在第一象限观察，不用考虑 $x<0$ 的部分。",
          "at": [
            [
              2,
              "观察图象，当 $x>0$ 时"
            ]
          ]
        },
        {
          "q": "点 $P$ 是 $x$ 轴上一动点，当 $\\triangle ADP$ 的面积是 $6$ 时",
          "m": "点 $P$ 可以在点 $D$ 的左边，也可以在点 $D$ 的右边，要列出带绝对值的方程求两个解。",
          "at": [
            [
              3,
              "$\\therefore|t-10|=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求出 $P$ 点的坐标",
          "m": "写出点 $P$ 的两个完整坐标。"
        }
      ],
      "idea": "第（1）问先用直线求出点 $A$ 的坐标再算 $k$；第（2）问以 $A$、$B$ 的横坐标为界看直线在双曲线上方的部分；第（3）问先求点 $D$ 坐标，以 $DP$ 为底、点 $A$ 的纵坐标为高列方程，分点 $P$ 在 $D$ 两侧写出两解。",
      "steps": [
        {
          "title": "（1）求点 $A$ 的坐标和反比例函数表达式",
          "work": [
            "把 $A(m,4)$ 代入直线 $y=-\\dfrac{1}{2}x+5$，得 $-\\dfrac{1}{2}m+5=4$",
            "$-\\dfrac{1}{2}m=-1$（移项、合并）",
            "$m=2$（两边同乘 $-2$），$\\therefore A(2,4)$",
            "把 $A(2,4)$ 代入 $y=\\dfrac{k}{x}$，得 $k=2\\times 4=8$",
            "$\\therefore$ 反比例函数的表达式为 $y=\\dfrac{8}{x}$"
          ],
          "why": "点 $A$ 同时在直线和双曲线上，先借已知的直线补齐点 $A$ 的横坐标，才能求 $k$。"
        },
        {
          "title": "（2）观察图象写不等式的解集",
          "work": [
            "把 $B(8,n)$ 代入 $y=\\dfrac{8}{x}$，得 $n=\\dfrac{8}{8}=1$，$\\therefore B(8,1)$",
            "两图象在第一象限的交点为 $A(2,4)$ 和 $B(8,1)$",
            "不等式 $-\\dfrac{1}{2}x+5>\\dfrac{k}{x}$ 表示直线的纵坐标大于双曲线的纵坐标，即直线在双曲线的上方",
            "观察图象，当 $x>0$ 时，直线位于双曲线上方对应的范围是 $2<x<8$",
            "$\\therefore$ 不等式的解集为 $2<x<8$"
          ],
          "why": "两个函数比大小，直接看哪条线在上面，分界点就是交点 $A$ 和 $B$ 的横坐标 $2$ 和 $8$。"
        },
        {
          "title": "（3）求点 $D$ 坐标，分类求点 $P$ 坐标",
          "work": [
            "在直线 $y=-\\dfrac{1}{2}x+5$ 中，令 $y=0$，得 $-\\dfrac{1}{2}x+5=0$",
            "由题图知点 $D$ 是直线与 $x$ 轴的交点，解得 $x=10$，$\\therefore D(10,0)$",
            "过点 $A$ 作 $AH\\perp x$ 轴于点 $H$（图中红色虚线），则 $AH=4$（点 $A(2,4)$ 到 $x$ 轴的距离）",
            "设点 $P$ 的坐标为 $(t,0)$，则 $DP=|t-10|$",
            "$\\because S_{\\triangle ADP}=\\dfrac{1}{2}\\cdot DP\\cdot AH=6$",
            "$\\therefore\\dfrac{1}{2}\\cdot DP\\cdot 4=6$",
            "$2DP=6$，解得 $DP=3$",
            "$\\therefore|t-10|=3$",
            "$t-10=-3$ 或 $t-10=3$（绝对值为 $3$ 的数是 $-3$ 或 $3$）",
            "$t=7$ 或 $t=13$",
            "$\\therefore$ 点 $P$ 的坐标为 $(7,0)$（图中蓝色点 $P_1$）或 $(13,0)$（图中绿色点 $P_2$）"
          ],
          "why": "$DP$ 在 $x$ 轴上，用 $DP$ 作底最方便；点 $P$ 是动点，没说在点 $D$ 的哪一侧，所以左右两边各有一个符合要求的点。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 点 $P$ 的坐标为 $(7,0)$（图中蓝色点 $P_1$）或 $(13,0)$（图中绿色点 $P_2$）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 295.72\"><polygon points=\"97.79,97.79 314.32,243.95 233.12,243.95\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"97.79,97.79 314.32,243.95 395.52,243.95\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"243.95\" x2=\"428\" y2=\"243.95\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"43.65\" y1=\"273.72\" x2=\"43.65\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M428,243.95 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M43.65,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"80.19,27.41 82.3,39.21 84.41,49.79 86.51,59.34 88.62,67.98 90.72,75.86 92.83,83.06 94.94,89.66 97.04,95.75 99.15,101.37 101.25,106.59 103.36,111.43 105.47,115.95 107.57,120.16 109.68,124.11 111.79,127.82 113.89,131.3 116,134.58 118.1,137.67 120.21,140.6 122.32,143.36 124.42,145.99 126.53,148.48 128.63,150.84 130.74,153.09 132.85,155.24 134.95,157.29 137.06,159.24 139.16,161.11 141.27,162.89 143.38,164.61 145.48,166.25 147.59,167.82 149.7,169.33 151.8,170.79 153.91,172.18 156.01,173.53 158.12,174.82 160.23,176.07 162.33,177.28 164.44,178.44 166.54,179.56 168.65,180.65 170.76,181.7 172.86,182.71 174.97,183.69 177.08,184.65 179.18,185.57 181.29,186.46 183.39,187.33 185.5,188.17 187.61,188.98 189.71,189.78 191.82,190.55 193.92,191.29 196.03,192.02 198.14,192.73 200.24,193.42 202.35,194.09 204.45,194.74 206.56,195.38 208.67,196 210.77,196.6 212.88,197.19 214.99,197.77 217.09,198.33 219.2,198.87 221.3,199.41 223.41,199.93 225.52,200.44 227.62,200.94 229.73,201.43 231.83,201.9 233.94,202.37 236.05,202.82 238.15,203.27 240.26,203.7 242.36,204.13 244.47,204.55 246.58,204.96 248.68,205.36 250.79,205.75 252.9,206.13 255,206.51 257.11,206.88 259.21,207.24 261.32,207.6 263.43,207.95 265.53,208.29 267.64,208.62 269.74,208.95 271.85,209.27 273.96,209.59 276.06,209.9 278.17,210.21 280.28,210.51 282.38,210.8 284.49,211.09 286.59,211.38 288.7,211.66 290.81,211.93 292.91,212.2 295.02,212.47 297.12,212.73 299.23,212.99 301.34,213.24 303.44,213.49 305.55,213.74 307.65,213.98 309.76,214.21 311.87,214.45 313.97,214.68 316.08,214.9 318.19,215.13 320.29,215.35 322.4,215.56 324.5,215.77 326.61,215.98 328.72,216.19 330.82,216.39 332.93,216.6 335.03,216.79 337.14,216.99 339.25,217.18 341.35,217.37 343.46,217.56 345.57,217.74 347.67,217.92 349.78,218.1 351.88,218.28 353.99,218.45 356.1,218.62 358.2,218.79 360.31,218.96 362.41,219.13 364.52,219.29 366.63,219.45 368.73,219.61 370.84,219.76 372.94,219.92 375.05,220.07 377.16,220.22 379.26,220.37 381.37,220.52 383.48,220.66 385.58,220.81 387.69,220.95 389.79,221.09 391.9,221.23 394.01,221.36 396.11,221.5 398.22,221.63 400.32,221.76 402.43,221.89 404.54,222.02 406.64,222.15 408.75,222.28 410.85,222.4 412.96,222.52 415.07,222.64 417.17,222.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"43.65\" y1=\"61.25\" x2=\"338.68\" y2=\"260.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.79\" y1=\"97.79\" x2=\"97.79\" y2=\"243.95\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.79\" y1=\"97.79\" x2=\"233.12\" y2=\"243.95\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.79\" y1=\"97.79\" x2=\"395.52\" y2=\"243.95\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"424\" y=\"261.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"51.65\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"29.65\" y=\"259.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"97.79,235.95 105.79,235.95 105.79,243.95\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"97.79\" cy=\"97.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"104.79\" y=\"91.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"260.19\" cy=\"207.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"253\" y=\"227.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"43.65\" cy=\"61.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"27.65\" y=\"66.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"314.32\" cy=\"243.95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.32\" y=\"260.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"97.79\" cy=\"243.95\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"92.79\" y=\"260.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"233.12\" cy=\"243.95\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"225.12\" y=\"260.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"395.52\" cy=\"243.95\" r=\"2.8\" fill=\"#16a34a\"/><text x=\"389.52\" y=\"260.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "点 $P$ 在点 $D(10,0)$ 左右两侧各有一个位置使 $S_{\\triangle ADP}=6$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "高 $AH\\perp x$ 轴，$AH=4$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "点 $P$ 在左侧时的 $\\triangle ADP_1$，$P_1(7,0)$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "点 $P$ 在右侧时的 $\\triangle ADP_2$，$P_2(13,0)$"
            }
          ]
        }
      ],
      "check": "验算第（2）问：在 $2<x<8$ 中取 $x=4$，直线得 $-2+5=3$，双曲线得 $\\dfrac{8}{4}=2$，$3>2$ 成立；取 $x=1$，直线得 $4.5$，双曲线得 $8$，$4.5<8$ 不成立。验算第（3）问：$P_1(7,0)$ 时 $DP_1=10-7=3$，面积 $\\dfrac{1}{2}\\times 3\\times 4=6$；$P_2(13,0)$ 时 $DP_2=13-10=3$，面积 $\\dfrac{1}{2}\\times 3\\times 4=6$，都正确。",
      "pitfalls": [
        "第（3）问忘了点 $P$ 可以落在点 $D$ 的左侧或右侧，漏写 $t=7$ 或 $t=13$ 中的一个解。",
        "第（2）问把严格大于号 $>$ 写成 $2\\le x\\le 8$，交点处两边相等，不满足大于。"
      ],
      "summary": "直线与双曲线综合题：交点定解析式、交点横坐标分不等式解集、动点在坐标轴上求面积时把距离写成绝对值防止漏解。"
    },
    "21": {
      "answer": "（1）$64$，$53$；（2）$40$ cm",
      "knowledge": [
        {
          "name": "平行线与垂线的性质",
          "content": "一条直线垂直于两条平行线中的一条，也垂直于另一条；三个角拼成平角时，这三个角的和等于 $180^\\circ$。理疗灯、吊臂等实物示意图求角度时用。"
        },
        {
          "name": "解直角三角形",
          "content": "在直角三角形中，$\\cos\\alpha=\\dfrac{\\text{邻边}}{\\text{斜边}}$，由此可以由斜边求直角边（邻边 $=$ 斜边 $\\times\\cos\\alpha$），也可以由直角边求斜边（斜边 $=\\dfrac{\\text{邻边}}{\\cos\\alpha}$）。作垂线把折线放进直角三角形和矩形中时用。"
        }
      ],
      "keys": [
        {
          "q": "$AC$ 垂直于 $AF$，$AF$ 与水平线 $l$ 平行",
          "m": "延长 $AC$ 交 $l$ 于点 $H$，则 $AH\\perp l$；延长 $ME$ 交 $l$ 于点 $N$，则四边形 $AMNH$ 是矩形，$AH=MN$。",
          "at": [
            [
              1,
              "$\\because AC\\perp AF$，$AF\\parallel l$"
            ],
            [
              2,
              "$\\therefore$ 四边形 $AMNH$ 是矩形"
            ]
          ]
        },
        {
          "q": "$AB$ 为 $12\\text{cm}$，$BC$ 为 $26\\text{cm}$，$DE$ 为 $30\\text{cm}$",
          "m": "$AC=AB+BC=38$ cm，$DE=30$ cm 是 $\\mathrm{Rt}\\triangle DNE$ 的斜边。",
          "at": [
            [
              2,
              "$\\therefore EN=DE\\cdot\\cos 37^\\circ=30\\times 0.80=24$"
            ],
            [
              3,
              "$AC=AB+BC=12+26=38$"
            ]
          ]
        },
        {
          "q": "$\\angle BCD=154^\\circ$，$\\angle CDE=63^\\circ$",
          "m": "由邻补角得 $\\angle HCD=26^\\circ$，进而求出 $\\angle 1$，再用平角求 $\\angle 2$。",
          "at": [
            [
              1,
              "$\\because\\angle BCD=154^\\circ$"
            ],
            [
              1,
              "$\\angle 2=180^\\circ-\\angle 1-\\angle CDE=180^\\circ-64^\\circ-63^\\circ=53^\\circ$"
            ]
          ]
        },
        {
          "q": "距离 $EM$ 为 $50\\text{cm}$",
          "m": "把 $EM=50$ cm 加上 $EN$ 就是矩形的高 $MN$，也就是 $AH$。",
          "at": [
            [
              2,
              "$\\therefore MN=EM+EN=50+24=74$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求此时伸缩杆 $CD$ 的长度",
          "m": "算出竖直直角边 $CH$ 后，在 $\\mathrm{Rt}\\triangle CDH$ 里用 $\\cos 26^\\circ$ 求出斜边 $CD$。"
        }
      ],
      "idea": "延长 $AC$、$ME$ 分别交水平线 $l$ 于点 $H$、$N$，构成矩形 $AMNH$ 和两个直角三角形 $\\triangle CDH$、$\\triangle EDN$；先在 $\\triangle CDH$ 和点 $D$ 处求出 $\\angle 1$、$\\angle 2$，再通过 $EN\\to MN\\to AH\\to CH$ 算出 $CD$。",
      "steps": [
        {
          "title": "（1）延长 $AC$ 交 $l$ 于点 $H$，求 $\\angle 1$ 和 $\\angle 2$",
          "work": [
            "延长 $AC$ 交水平线 $l$ 于点 $H$（图中红色虚线）",
            "$\\because AC\\perp AF$，$AF\\parallel l$",
            "$\\therefore AH\\perp l$，即 $\\angle CHD=90^\\circ$（垂直于两平行线之一必垂直于另一条）",
            "$\\because\\angle BCD=154^\\circ$，$A$、$B$、$C$、$H$ 在同一直线上",
            "$\\therefore\\angle HCD=180^\\circ-154^\\circ=26^\\circ$（平角是 $180^\\circ$）",
            "在 $\\mathrm{Rt}\\triangle CDH$ 中，$\\angle 1=90^\\circ-\\angle HCD=90^\\circ-26^\\circ=64^\\circ$（直角三角形的两个锐角互余）",
            "$\\because$ 点 $D$ 在直线 $l$ 上",
            "$\\therefore\\angle 1+\\angle CDE+\\angle 2=180^\\circ$（平角是 $180^\\circ$）",
            "$\\angle 2=180^\\circ-\\angle 1-\\angle CDE=180^\\circ-64^\\circ-63^\\circ=53^\\circ$"
          ],
          "why": "把竖直线 $AC$ 延长到水平线 $l$，立刻得到直角三角形 $CDH$，用已知的 $154^\\circ$ 就能算出 $\\angle 1$。"
        },
        {
          "title": "（2）延长 $ME$ 交 $l$ 于点 $N$，求 $EN$ 和 $MN$",
          "work": [
            "延长 $ME$ 交水平线 $l$ 于点 $N$（图中蓝色虚线）",
            "$\\because EM\\perp AF$，$AF\\parallel l$，$AH\\perp AF$",
            "$\\therefore MN\\perp l$，$\\angle HAM=\\angle AMN=\\angle MNH=90^\\circ$（垂直于两平行线之一必垂直于另一条）",
            "$\\therefore$ 四边形 $AMNH$ 是矩形（有三个角是直角的四边形是矩形），$AH=MN$（矩形的对边相等）",
            "在 $\\mathrm{Rt}\\triangle EDN$ 中，$\\angle END=90^\\circ$，$\\angle 2=53^\\circ$",
            "$\\therefore\\angle DEN=90^\\circ-53^\\circ=37^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\cos\\angle DEN=\\dfrac{EN}{DE}$，$DE=30$ cm",
            "$\\therefore EN=DE\\cdot\\cos 37^\\circ=30\\times 0.80=24$（cm）",
            "$\\therefore MN=EM+EN=50+24=74$（cm）"
          ],
          "why": "题目给的参考数据是 $37^\\circ$ 的三角函数，在 $\\mathrm{Rt}\\triangle EDN$ 里把 $\\angle 2=53^\\circ$ 换成余角 $37^\\circ$，就能直接用 $\\cos 37^\\circ=0.80$。"
        },
        {
          "title": "（2）求 $CH$，解 $\\mathrm{Rt}\\triangle CDH$ 得 $CD$",
          "work": [
            "$AH=MN=74$（cm）",
            "$AC=AB+BC=12+26=38$（cm）",
            "$\\therefore CH=AH-AC=74-38=36$（cm）",
            "在 $\\mathrm{Rt}\\triangle CDH$ 中，$\\angle CHD=90^\\circ$，$\\angle HCD=26^\\circ$",
            "$\\because\\cos\\angle HCD=\\dfrac{CH}{CD}$（锐角余弦的定义）",
            "$\\therefore CD=\\dfrac{CH}{\\cos 26^\\circ}=\\dfrac{36}{0.90}=40$（cm）",
            "答：此时伸缩杆 $CD$ 的长度为 $40$ cm"
          ],
          "why": "借助矩形把右边总高 $MN$ 传到左边 $AH$，减去 $AC$ 就得到 $\\mathrm{Rt}\\triangle CDH$ 的直角边 $CH$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore CD=\\dfrac{CH}{\\cos 26^\\circ}=\\dfrac{36}{0.90}=40$（cm）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 552.19\"><polygon points=\"76.06,281.5 171.21,86.88 76.06,86.88\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"268.52,216.63 171.21,86.88 268.52,86.88\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"38.22\" y1=\"86.88\" x2=\"346.38\" y2=\"86.88\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.06\" y1=\"486.94\" x2=\"76.06\" y2=\"281.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.06\" y1=\"486.94\" x2=\"346.38\" y2=\"486.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.06\" y1=\"281.5\" x2=\"171.21\" y2=\"86.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"171.21\" y1=\"86.88\" x2=\"268.52\" y2=\"216.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.52\" y1=\"216.63\" x2=\"268.52\" y2=\"486.94\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.06\" y1=\"281.5\" x2=\"76.06\" y2=\"86.88\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.52\" y1=\"216.63\" x2=\"268.52\" y2=\"86.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"76.06,477.94 85.06,477.94 85.06,486.94\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"268.52,477.94 277.52,477.94 277.52,486.94\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"76.06,95.88 85.06,95.88 85.06,86.88\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"268.52,95.88 259.52,95.88 259.52,86.88\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M163.75,102.15 A17,17 0 0,1 154.21,86.88\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M188.21,86.88 A17,17 0 0,1 181.41,100.47\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"76.06\" cy=\"486.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"61.06\" y=\"500.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"76.06\" cy=\"422.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"60.06\" y=\"427.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"76.06\" cy=\"281.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"60.06\" y=\"286.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"171.21\" cy=\"86.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"167.21\" y=\"77.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"268.52\" cy=\"216.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"276.52\" y=\"220.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"268.52\" cy=\"486.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"262.52\" y=\"503.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"342.38\" y=\"503.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"76.06\" cy=\"86.88\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"60.06\" y=\"80.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"268.52\" cy=\"86.88\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"273.52\" y=\"80.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><text x=\"350.38\" y=\"100.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">l</text><text x=\"137.43\" y=\"111.09\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><text x=\"196.92\" y=\"111.09\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text></svg>",
          "caption": "延长 $AC$、$ME$ 交水平线 $l$ 于 $H$、$N$，构造矩形 $AMNH$ 与两个直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $CH$，构成 $\\mathrm{Rt}\\triangle CDH$（红色区域），含 $\\angle HCD=26^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "延长线 $EN$，构成 $\\mathrm{Rt}\\triangle EDN$（蓝色区域），含 $\\angle DEN=37^\\circ$"
            }
          ]
        }
      ],
      "check": "反推点 $E$ 的高度验算：$AC=38$ cm，$CD$ 上升高度 $CH=40\\times\\cos 26^\\circ=36$ cm，所以点 $D$ 离 $AF$ 高 $38+36=74$ cm；$DE$ 下降高度 $EN=30\\times\\cos 37^\\circ=24$ cm，所以点 $E$ 离 $AF$ 高 $74-24=50$ cm，恰好等于 $EM=50$ cm，正确。",
      "pitfalls": [
        "在 $\\mathrm{Rt}\\triangle EDN$ 里误把 $\\sin 37^\\circ=0.60$ 当成求 $EN$ 用，算成 $30\\times 0.60=18$ cm。$EN$ 是 $37^\\circ$ 的邻边，应该用 $\\cos 37^\\circ$。",
        "算 $AC$ 时漏加底座 $AB=12$ cm，只用 $BC=26$ cm，会把 $CH$ 错算成 $48$ cm。"
      ],
      "summary": "折线型实际测高问题：把竖直线向上延长到同一水平线，围出矩形并把每段斜杆拆进直角三角形，用“左边总高 $=$ 右边总高”衔接求解。"
    },
    "22": {
      "answer": "（1）$3$；（2）当 $10\\le x\\le 30$ 时，$y=\\dfrac{3}{20}x+\\dfrac{3}{2}$；当 $x>30$ 时，$y=\\dfrac{180}{x}$；（3）本次消毒有效",
      "knowledge": [
        {
          "name": "待定系数法求一次函数与反比例函数解析式",
          "content": "线段过两点 $(x_1,y_1)$、$(x_2,y_2)$ 时，设 $y=kx+b$ 代入两点列方程组求解；双曲线过一点 $(x_0,y_0)$ 时，设 $y=\\dfrac{m}{x}$ 直接算 $m=x_0y_0$。写分段函数时每段都要标清自变量 $x$ 的取值范围。"
        },
        {
          "name": "由函数值求自变量范围",
          "content": "先看各段函数的增减性，分别令 $y$ 等于界限值求出两个临界时间，再用较大的时间减去较小的时间就是持续时长。"
        }
      ],
      "keys": [
        {
          "q": "点 $B(10,3)$，点 $C(30,6)$",
          "src": "题图",
          "m": "第 $10$ 分钟对应点 $B$ 的纵坐标 $3$；$BC$ 段由 $B$、$C$ 两点定一次函数，$CD$ 段由点 $C$ 定反比例函数。",
          "at": [
            [
              1,
              "点 $B$ 的坐标是 $(10,3)$"
            ],
            [
              2,
              "把 $B(10,3)$ 和 $C(30,6)$ 代入 $y=kx+b$"
            ],
            [
              2,
              "把 $C(30,6)$ 代入 $y=\\dfrac{m}{x}$"
            ]
          ]
        },
        {
          "q": "$CD$ 段是反比例函数图象的一部分",
          "m": "当 $x>30$ 时，设 $y=\\dfrac{m}{x}$ 求解析式。",
          "at": [
            [
              2,
              "当 $x>30$ 时，设 $CD$ 段的函数关系式为 $y=\\dfrac{m}{x}$"
            ]
          ]
        },
        {
          "q": "当 $x\\ge 10$ 时",
          "m": "只需要写 $10\\le x\\le 30$ 和 $x>30$ 两段，不需要求 $AB$ 段的表达式。",
          "at": [
            [
              2,
              "当 $10\\le x\\le 30$ 时"
            ]
          ]
        },
        {
          "q": "持续 $28$ 分钟达到 $4$ 效力及以上",
          "m": "分别在 $BC$ 段和 $CD$ 段令 $y=4$ 算出起止时间，作差后和 $28$ 比较。",
          "at": [
            [
              3,
              "令 $y=4$"
            ],
            [
              3,
              "$\\because\\dfrac{85}{3}>28$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "请问本次消毒是否有效",
          "m": "算出持续时间并比较大小后，明确写出结论。"
        }
      ],
      "idea": "第（1）问直接从图上读点 $B$ 的纵坐标；第（2）问分别对 $BC$ 段和 $CD$ 段用待定系数法求解析式；第（3）问在两段中分别令 $y=4$ 求出临界时刻，作差后与 $28$ 分钟比较。",
      "steps": [
        {
          "title": "（1）读图得第 $10$ 分钟的消毒效果",
          "work": [
            "从题图横轴 $x=10$ 处向上看，点 $B$ 的坐标是 $(10,3)$",
            "$\\therefore$ 第 $10$ 分钟时消毒效果为 $3$ 效力"
          ],
          "why": "横轴表示时间 $x$，纵轴表示消毒效果 $y$，直接读取 $x=10$ 对应的纵坐标。"
        },
        {
          "title": "（2）求 $x\\ge 10$ 时的分段函数关系式",
          "work": [
            "① 当 $10\\le x\\le 30$ 时，设 $BC$ 段的函数关系式为 $y=kx+b$（$k\\ne 0$）",
            "把 $B(10,3)$ 和 $C(30,6)$ 代入 $y=kx+b$，得 $10k+b=3$，$30k+b=6$",
            "用第二式减第一式，得 $20k=3$，解得 $k=\\dfrac{3}{20}$",
            "把 $k=\\dfrac{3}{20}$ 代入 $10k+b=3$，得 $\\dfrac{3}{2}+b=3$，解得 $b=\\dfrac{3}{2}$",
            "$\\therefore$ 当 $10\\le x\\le 30$ 时，$y=\\dfrac{3}{20}x+\\dfrac{3}{2}$",
            "② 当 $x>30$ 时，设 $CD$ 段的函数关系式为 $y=\\dfrac{m}{x}$（$m\\ne 0$）",
            "把 $C(30,6)$ 代入 $y=\\dfrac{m}{x}$，得 $m=30\\times 6=180$",
            "$\\therefore$ 当 $x>30$ 时，$y=\\dfrac{180}{x}$"
          ],
          "why": "$BC$ 是线段（一次函数），$CD$ 是双曲线的一部分（反比例函数），分段求并写明各自 $x$ 的范围。"
        },
        {
          "title": "（3）求 $y\\ge 4$ 的持续时间并判断",
          "work": [
            "作水平线 $y=4$（图中红色虚线），与 $BC$ 段和 $CD$ 段分别交于两点",
            "在 $AB$ 段（$0\\le x<10$），$y<3<4$，没有达到 $4$ 效力",
            "在 $BC$ 段（$10\\le x\\le 30$），令 $y=4$，得 $\\dfrac{3}{20}x+\\dfrac{3}{2}=4$",
            "$\\dfrac{3}{20}x=\\dfrac{5}{2}$（移项）",
            "$x=\\dfrac{5}{2}\\times\\dfrac{20}{3}=\\dfrac{50}{3}$（两边同乘 $\\dfrac{20}{3}$）",
            "在 $CD$ 段（$x>30$），令 $y=4$，得 $\\dfrac{180}{x}=4$",
            "解得 $x=45$",
            "$\\because BC$ 段 $y$ 随 $x$ 的增大而增大，$CD$ 段 $y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 消毒效果达到 $4$ 效力及以上的时间段为 $\\dfrac{50}{3}\\le x\\le 45$（图中蓝色虚线标出两个临界时刻，绿色区域为有效时段）",
            "持续时间为 $45-\\dfrac{50}{3}=\\dfrac{135-50}{3}=\\dfrac{85}{3}$（分钟）",
            "$\\because\\dfrac{85}{3}>28$（因为 $28=\\dfrac{84}{3}$）",
            "$\\therefore$ 本次消毒有效"
          ],
          "why": "先升后降的图象被水平线 $y=4$ 截出中间一段高于 $4$ 的区间，算出两个交点的横坐标相减即可。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 本次消毒有效"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 480.18\"><polygon points=\"148,199.06 220.94,89.65 224.22,96.08 227.51,102.27 230.79,108.23 234.07,113.96 237.35,119.49 240.64,124.82 243.92,129.96 247.2,134.92 250.48,139.72 253.76,144.35 257.05,148.84 260.33,153.18 263.61,157.38 266.89,161.45 270.18,165.39 273.46,169.22 276.74,172.93 280.02,176.53 283.31,180.03 286.59,183.43 289.87,186.73 293.15,189.94 296.44,193.06 299.72,196.1 303,199.06\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"417.88\" x2=\"396\" y2=\"417.88\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.82\" y1=\"456.18\" x2=\"56.82\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,417.88 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M56.82,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"56.82\" y1=\"417.88\" x2=\"111.53\" y2=\"253.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.53\" y1=\"253.76\" x2=\"220.94\" y2=\"89.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"220.94,89.65 221.83,91.42 222.72,93.16 223.61,94.9 224.5,96.61 225.39,98.3 226.28,99.98 227.16,101.64 228.05,103.28 228.94,104.9 229.83,106.51 230.72,108.1 231.61,109.68 232.5,111.24 233.39,112.78 234.28,114.31 235.16,115.83 236.05,117.32 236.94,118.81 237.83,120.28 238.72,121.73 239.61,123.17 240.5,124.6 241.39,126.01 242.28,127.41 243.17,128.79 244.05,130.17 244.94,131.53 245.83,132.87 246.72,134.21 247.61,135.53 248.5,136.84 249.39,138.14 250.28,139.42 251.17,140.7 252.06,141.96 252.94,143.21 253.83,144.45 254.72,145.68 255.61,146.89 256.5,148.1 257.39,149.3 258.28,150.48 259.17,151.66 260.06,152.82 260.94,153.97 261.83,155.12 262.72,156.25 263.61,157.38 264.5,158.49 265.39,159.6 266.28,160.7 267.17,161.78 268.06,162.86 268.95,163.93 269.83,164.99 270.72,166.04 271.61,167.08 272.5,168.12 273.39,169.14 274.28,170.16 275.17,171.17 276.06,172.17 276.95,173.16 277.84,174.14 278.72,175.12 279.61,176.09 280.5,177.05 281.39,178 282.28,178.95 283.17,179.89 284.06,180.82 284.95,181.74 285.84,182.66 286.72,183.57 287.61,184.47 288.5,185.37 289.39,186.25 290.28,187.14 291.17,188.01 292.06,188.88 292.95,189.74 293.84,190.6 294.73,191.45 295.61,192.29 296.5,193.13 297.39,193.96 298.28,194.78 299.17,195.6 300.06,196.41 300.95,197.22 301.84,198.02 302.73,198.82 303.62,199.6 304.5,200.39 305.39,201.17 306.28,201.94 307.17,202.7 308.06,203.47 308.95,204.22 309.84,204.97 310.73,205.72 311.62,206.46 312.51,207.19 313.39,207.92 314.28,208.65 315.17,209.37 316.06,210.08 316.95,210.79 317.84,211.5 318.73,212.2 319.62,212.9 320.51,213.59 321.39,214.27 322.28,214.95 323.17,215.63 324.06,216.3 324.95,216.97 325.84,217.64 326.73,218.3 327.62,218.95 328.51,219.6 329.4,220.25 330.28,220.89 331.17,221.53 332.06,222.16 332.95,222.79 333.84,223.42 334.73,224.04 335.62,224.66 336.51,225.27 337.4,225.89 338.29,226.49 339.17,227.09 340.06,227.69 340.95,228.29 341.84,228.88 342.73,229.47 343.62,230.05 344.51,230.63 345.4,231.21 346.29,231.78 347.17,232.35 348.06,232.92 348.95,233.48 349.84,234.04 350.73,234.6 351.62,235.15 352.51,235.7 353.4,236.24 354.29,236.79 355.18,237.33 356.06,237.86 356.95,238.4 357.84,238.93 358.73,239.45 359.62,239.98 360.51,240.5 361.4,241.02 362.29,241.53 363.18,242.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.53\" y1=\"417.88\" x2=\"111.53\" y2=\"253.76\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.82\" y1=\"253.76\" x2=\"111.53\" y2=\"253.76\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220.94\" y1=\"417.88\" x2=\"220.94\" y2=\"89.65\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.82\" y1=\"89.65\" x2=\"220.94\" y2=\"89.65\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56.82\" y1=\"199.06\" x2=\"363.18\" y2=\"199.06\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"148\" y1=\"199.06\" x2=\"148\" y2=\"417.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303\" y1=\"199.06\" x2=\"303\" y2=\"417.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.53\" y1=\"414.88\" x2=\"111.53\" y2=\"420.88\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"148\" y1=\"414.88\" x2=\"148\" y2=\"420.88\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"220.94\" y1=\"414.88\" x2=\"220.94\" y2=\"420.88\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"303\" y1=\"414.88\" x2=\"303\" y2=\"420.88\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"53.82\" y1=\"253.76\" x2=\"59.82\" y2=\"253.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"53.82\" y1=\"199.06\" x2=\"59.82\" y2=\"199.06\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"53.82\" y1=\"89.65\" x2=\"59.82\" y2=\"89.65\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"392\" y=\"435.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"64.82\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"107.53\" y=\"436.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><text x=\"216.94\" y=\"436.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">30</text><text x=\"299\" y=\"436.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">45</text><text x=\"38.82\" y=\"257.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"38.82\" y=\"203.06\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"38.82\" y=\"93.65\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"134\" y=\"436.5\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">50/3</text><circle cx=\"56.82\" cy=\"417.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.82\" y=\"432.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"111.53\" cy=\"253.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"96.53\" y=\"249.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"220.94\" cy=\"89.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"225.94\" y=\"84.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"356.24\" y=\"229.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"148\" cy=\"199.06\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"303\" cy=\"199.06\" r=\"3\" fill=\"#e11d48\"/><text x=\"337.29\" y=\"193.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">y=4</text></svg>",
          "caption": "水平线 $y=4$ 与图象交于 $x=\\dfrac{50}{3}$ 和 $x=45$ 两处",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "水平线 $y=4$（有效消毒下限）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "临界时刻 $x=\\dfrac{50}{3}$ 和 $x=45$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "消毒效果达到 $4$ 效力及以上的有效时段，时长 $\\dfrac{85}{3}$ 分钟"
            }
          ]
        }
      ],
      "check": "代回检验两个临界点：在 $BC$ 段代入 $x=\\dfrac{50}{3}$，得 $\\dfrac{3}{20}\\times\\dfrac{50}{3}+\\dfrac{3}{2}=\\dfrac{5}{2}+\\dfrac{3}{2}=4$；在 $CD$ 段代入 $x=45$，得 $\\dfrac{180}{45}=4$，都正确。",
      "pitfalls": [
        "第（2）问漏写两段函数各自对应的自变量取值范围 $10\\le x\\le 30$ 和 $x>30$。",
        "第（3）问把 $BC$ 段当成过原点的正比例函数 $y=\\dfrac{1}{5}x$，错算出 $x=20$，其实点 $B(10,3)$ 不在直线 $y=\\dfrac{1}{5}x$ 上。"
      ],
      "summary": "分段函数应用题：每段分别待定系数并写明 $x$ 的范围，求“持续达到某值以上”的时长就令 $y$ 等于该值求两段交点的横坐标之差。"
    },
    "23": {
      "answer": "（1）$\\sqrt{2}$；（2）$\\sqrt{2}<\\text{sad}A<2$；（3）$\\dfrac{\\sqrt{26}}{13}$",
      "knowledge": [
        {
          "name": "新定义读题与转化",
          "content": "遇到新定义（如顶角正对 $\\text{sad}A=\\dfrac{\\text{底边}}{\\text{腰}}$），必须先确认构成的是等腰三角形，且所求角是顶角；如果图里不是等腰三角形，就通过延长或截取构造以该角为顶角的等腰三角形。"
        },
        {
          "name": "三角形三边关系与勾股定理",
          "content": "三角形任意两边之和大于第三边；直角三角形中两直角边的平方和等于斜边的平方。在钝角等腰三角形中作一腰上的高，能用勾股定理严格证明底边大于腰长的 $\\sqrt{2}$ 倍。"
        }
      ],
      "keys": [
        {
          "q": "$\\text{sad}A=\\frac{\\text{底边}}{\\text{腰}}=\\frac{BC}{AB}$",
          "m": "求任何角的正对值，都要先构造以这个角为顶角的等腰三角形，再用底边除以腰长。",
          "at": [
            [
              1,
              "由正对定义得 $\\text{sad}90^\\circ=\\dfrac{BC}{AB}=\\dfrac{\\sqrt{2}a}{a}=\\sqrt{2}$"
            ],
            [
              3,
              "延长 $AC$ 至点 $M$，使 $AM=AB=13$"
            ]
          ]
        },
        {
          "q": "$90^\\circ<A<180^\\circ$",
          "m": "顶角是钝角，底边比顶角为 $90^\\circ$ 时更长（大于 $\\sqrt{2}$ 倍腰长），又受三角形三边关系限制必须小于两腰之和（$2$ 倍腰长）。",
          "at": [
            [
              2,
              "当 $90^\\circ<\\angle A<180^\\circ$ 时"
            ]
          ]
        },
        {
          "q": "$\\mathrm{Rt}\\triangle ABC$ 中，$AC=12$，$AB=13$",
          "m": "看图②知 $\\angle C=90^\\circ$，由勾股定理先算出 $BC=5$；延长 $AC$ 到 $M$ 使 $AM=AB=13$，只需延长 $1$ 个单位，计算最简单。",
          "at": [
            [
              3,
              "$\\because$ 图②中 $\\angle C=90^\\circ$，$AC=12$，$AB=13$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\text{sad}A$ 的值",
          "m": "算出构造出的等腰三角形的底边 $BM$，再除以腰长 $AB=13$。"
        }
      ],
      "idea": "第（1）问用等腰直角三角形三边关系；第（2）问结合钝角三角形勾股推导与三边关系夹出范围；第（3）问延长 $AC$ 至 $M$ 使 $AM=AB=13$，把 $\\angle A$ 放进等腰 $\\triangle ABM$ 中求底边 $BM$。",
      "steps": [
        {
          "title": "（1）求 $\\text{sad}90^\\circ$",
          "work": [
            "在等腰 $\\triangle ABC$ 中，设腰 $AB=AC=a$（$a>0$），顶角 $\\angle A=90^\\circ$",
            "$\\therefore BC=\\sqrt{AB^2+AC^2}=\\sqrt{a^2+a^2}=\\sqrt{2}a$（勾股定理）",
            "由正对定义得 $\\text{sad}90^\\circ=\\dfrac{BC}{AB}=\\dfrac{\\sqrt{2}a}{a}=\\sqrt{2}$"
          ],
          "why": "顶角是 $90^\\circ$ 的等腰三角形就是等腰直角三角形，斜边是直角边的 $\\sqrt{2}$ 倍。"
        },
        {
          "title": "（2）求 $90^\\circ<A<180^\\circ$ 时 $\\text{sad}A$ 的取值范围",
          "work": [
            "在等腰 $\\triangle ABC$ 中，设 $AB=AC=a$（$a>0$），当 $90^\\circ<\\angle A<180^\\circ$ 时",
            "因为 $\\angle A$ 是钝角，高落在边 $CA$ 的延长线上；过点 $B$ 作 $BD\\perp CA$ 的延长线于点 $D$（第一幅图中红色虚线），则 $AD>0$，$CD=AC+AD=a+AD$",
            "在 $\\mathrm{Rt}\\triangle BCD$ 中，$BC^2=BD^2+CD^2=BD^2+(a+AD)^2=BD^2+AD^2+a^2+2a\\cdot AD$（勾股定理）",
            "在 $\\mathrm{Rt}\\triangle ABD$ 中，$BD^2+AD^2=AB^2=a^2$（勾股定理）",
            "$\\therefore BC^2=2a^2+2a\\cdot AD>2a^2$（因为 $a>0$，$AD>0$），故 $BC>\\sqrt{2}a$",
            "又 $\\because BC<AB+AC=2a$（三角形两边之和大于第三边）",
            "$\\therefore\\sqrt{2}a<BC<2a$",
            "$\\therefore\\sqrt{2}<\\dfrac{BC}{a}<2$（不等式两边同除以正数 $a$），即 $\\sqrt{2}<\\text{sad}A<2$"
          ],
          "why": "作腰的延长线上的高，就能只用勾股定理严格说明钝角等腰三角形的底边一定大于 $\\sqrt{2}a$，再用三角形三边关系给出上界 $2a$。"
        },
        {
          "title": "（3）构造等腰三角形，求 $\\text{sad}A$",
          "work": [
            "$\\because$ 图②中 $\\angle C=90^\\circ$，$AC=12$，$AB=13$",
            "$\\therefore BC=\\sqrt{AB^2-AC^2}=\\sqrt{13^2-12^2}=\\sqrt{169-144}=5$（勾股定理）",
            "延长 $AC$ 至点 $M$，使 $AM=AB=13$，连接 $BM$（第二幅图中红色虚线）",
            "$\\therefore\\triangle ABM$ 是以 $\\angle A$ 为顶角的等腰三角形，腰长为 $AB=13$，底边为 $BM$",
            "$CM=AM-AC=13-12=1$",
            "$\\because\\angle ACB=90^\\circ$，$A$、$C$、$M$ 在同一直线上",
            "$\\therefore\\angle BCM=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\mathrm{Rt}\\triangle BCM$ 中，$BM=\\sqrt{BC^2+CM^2}=\\sqrt{5^2+1^2}=\\sqrt{26}$（勾股定理）",
            "$\\therefore\\text{sad}A=\\dfrac{BM}{AB}=\\dfrac{\\sqrt{26}}{13}$（顶角正对的定义）"
          ],
          "why": "图②不是等腰三角形，不能直接套定义；延长 $AC$ 使 $AM=AB$，多出的 $CM$ 刚好等于 $1$，直接借用原来的直角 $\\angle ACB$ 就能算出底边 $BM$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore\\text{sad}A=\\dfrac{BM}{AB}=\\dfrac{\\sqrt{26}}{13}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 274.72\"><polygon points=\"63.12,55.51 341.52,216.24 63.12,216.24\" fill=\"#f59e0b\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"63.12,55.51 155.92,216.24 63.12,216.24\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"155.92,216.24 63.12,55.51 341.52,216.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"155.92\" y1=\"216.24\" x2=\"63.12\" y2=\"216.24\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.12\" y1=\"55.51\" x2=\"63.12\" y2=\"216.24\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"63.12,206.24 73.12,206.24 73.12,216.24\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M145.92,198.92 A20,20 0 0,1 175.92,216.24\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"105.19\" y1=\"138.37\" x2=\"113.85\" y2=\"133.37\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"248.72\" y1=\"211.24\" x2=\"248.72\" y2=\"221.24\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"155.92\" cy=\"216.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150.92\" y=\"235.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"63.12\" cy=\"55.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"57.12\" y=\"46.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"341.52\" cy=\"216.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.52\" y=\"222.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"63.12\" cy=\"216.24\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"47.12\" y=\"232.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><text x=\"104.28\" y=\"109.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">a</text><text x=\"270.24\" y=\"235.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">a</text></svg>",
          "caption": "第（2）问：钝角等腰 $\\triangle ABC$ 中作高 $BD\\perp CA$ 的延长线，证 $BC>\\sqrt{2}a$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $AD$ 与高 $BD\\perp CA$ 延长线，红色区域为 $\\mathrm{Rt}\\triangle ABD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle BCD$，用于勾股定理推得 $BC^2>2a^2$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "钝角顶角 $\\angle A$ 与两腰 $AB=AC=a$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 216.96\"><polygon points=\"372.93,169.89 72.13,44.56 47.07,169.89\" fill=\"#f59e0b\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"72.13,44.56 72.13,169.89 47.07,169.89\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"372.93,169.89 72.13,44.56 72.13,169.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.13\" y1=\"169.89\" x2=\"47.07\" y2=\"169.89\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.13\" y1=\"44.56\" x2=\"47.07\" y2=\"169.89\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"72.13,159.89 82.13,159.89 82.13,169.89\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"372.93\" cy=\"169.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378.93\" y=\"174.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"72.13\" cy=\"44.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"67.13\" y=\"35.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"72.13\" cy=\"169.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"75.13\" y=\"186.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"47.07\" cy=\"169.89\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"27.07\" y=\"185.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><text x=\"216.53\" y=\"186.89\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">12</text><text x=\"78.13\" y=\"112.23\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"226.53\" y=\"99.23\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">13</text><text x=\"55.6\" y=\"186.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text></svg>",
          "caption": "第（3）问：延长 $AC$ 至点 $M$ 使 $AM=AB=13$，构造等腰 $\\triangle ABM$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $CM=1$ 与底边 $BM=\\sqrt{26}$"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle BCM$，用于勾股定理求 $BM$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "以 $\\angle A$ 为顶角的等腰三角形 $ABM$（$AM=AB=13$）"
            }
          ]
        }
      ],
      "check": "换一种构造验算第（3）问：在 $AB$ 上截取 $AN=AC=12$，过 $N$ 作 $NH\\perp AC$ 于 $H$，由 $\\triangle ANH\\sim\\triangle ABC$ 得 $NH=\\dfrac{12}{13}\\times 5=\\dfrac{60}{13}$，$AH=\\dfrac{12}{13}\\times 12=\\dfrac{144}{13}$，则 $CH=12-\\dfrac{144}{13}=\\dfrac{12}{13}$，于是 $CN=\\sqrt{\\left(\\dfrac{60}{13}\\right)^2+\\left(\\dfrac{12}{13}\\right)^2}=\\dfrac{12\\sqrt{26}}{13}$，故 $\\text{sad}A=\\dfrac{CN}{AC}=\\dfrac{\\sqrt{26}}{13}$，完全一致。",
      "pitfalls": [
        "第（3）问没构造等腰三角形，直接用 $\\dfrac{BC}{AB}=\\dfrac{5}{13}$ 或 $\\dfrac{BC}{AC}=\\dfrac{5}{12}$ 当成 $\\text{sad}A$，混淆了正对与正弦、正切的定义。",
        "第（2）问把上界错写成 $2$ 并带上等号（$\\le 2$），三角形中底边严格小于两腰之和，不能取等号。"
      ],
      "summary": "新定义几何题：严格按定义缺什么补什么，求非等腰三角形某角的正对值时，优先沿直角边延长截取等腰，计算最省力。"
    },
    "24": {
      "answer": "（1）① $4$；② $\\dfrac{77}{9}$；（2）$\\dfrac{27}{4}$",
      "knowledge": [
        {
          "name": "反比例函数比例系数 $k$ 的几何意义",
          "content": "过第一象限双曲线 $y=\\dfrac{k}{x}$（$k>0$，$x>0$）上任意一点向坐标轴作垂线，该点、垂足与原点围成的直角三角形面积为 $\\dfrac{k}{2}$。矩形两条边在坐标轴上时，$S_{\\triangle OAD}=S_{\\triangle OCE}=\\dfrac{k}{2}$。"
        },
        {
          "name": "一线三垂直相似模型",
          "content": "三个直角顶点在同一条直线上（如 $\\angle DMF=\\angle DFE=\\angle FCE=90^\\circ$）时，两侧的两个直角三角形因同角的余角相等而相似。矩形翻折后直角顶点落在对边上时必用此模型。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $OABC$ 的边 $OC$、$OA$ 分别在坐标轴上，且 $OA=3$，$OC=6$",
          "m": "点 $A(0,3)$、$C(6,0)$、$B(6,3)$；点 $D$ 的纵坐标是 $3$，点 $E$ 的横坐标是 $6$。",
          "at": [
            [
              1,
              "$\\because OA=3$，$OC=6$"
            ],
            [
              3,
              "$\\therefore$ 点 $D$ 的坐标为 $\\left(\\dfrac{k}{3},3\\right)$，点 $E$ 的坐标为 $\\left(6,\\dfrac{k}{6}\\right)$"
            ]
          ]
        },
        {
          "q": "当 $\\triangle OAD$ 的面积为 $2$ 时",
          "m": "由 $\\dfrac{1}{2}k=2$ 直接求出 $k=4$，并可得 $S_{\\triangle OCE}=2$。",
          "at": [
            [
              1,
              "$\\because S_{\\triangle OAD}=2$"
            ]
          ]
        },
        {
          "q": "将 $\\triangle DEB$ 沿 $DE$ 翻折，当点 $B$ 的对称点 $F$ 恰好落在边 $OC$ 上时",
          "m": "翻折后 $DF=DB$、$EF=EB$、$\\angle DFE=\\angle B=90^\\circ$；过 $D$ 作 $DM\\perp OC$ 就能构造一线三垂直相似。",
          "at": [
            [
              3,
              "由翻折的性质得 $DF=DB$，$EF=EB$，$\\angle DFE=\\angle B=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $k$ 的值",
          "m": "利用 $\\dfrac{BD}{BE}=2$ 求出相似比 $2:1$，先算出 $CF$，再在 $\\mathrm{Rt}\\triangle FCE$ 中用勾股定理求 $k$。"
        }
      ],
      "idea": "第（1）问用 $k$ 的几何意义求 $k=4$，再用矩形面积减去周围三个直角三角形求 $S_{\\triangle ODE}$；第（2）问用 $k$ 表示 $BD$ 和 $BE$，发现恒有 $BD=2BE$，再作 $DM\\perp OC$ 构造一线三垂直 $\\triangle DMF\\sim\\triangle FCE$ 求出 $CF=\\dfrac{3}{2}$，最后在 $\\mathrm{Rt}\\triangle FCE$ 中用勾股定理求 $k$。",
      "steps": [
        {
          "title": "（1）① 求 $k$ 的值",
          "work": [
            "$\\because OA=3$，$OC=6$，四边形 $OABC$ 是矩形，$\\therefore\\angle OAD=90^\\circ$",
            "$\\because$ 点 $D$ 在双曲线 $y=\\dfrac{k}{x}\\ (x>0)$ 上，$DA\\perp y$ 轴",
            "$\\therefore S_{\\triangle OAD}=\\dfrac{1}{2}k$（反比例函数比例系数的几何意义，点 $D$ 在第一象限故 $k>0$）",
            "$\\because S_{\\triangle OAD}=2$",
            "$\\therefore\\dfrac{1}{2}k=2$，解得 $k=4$"
          ],
          "why": "$\\triangle OAD$ 正好是反比例函数几何意义的标准直角三角形，直接等于 $\\dfrac{1}{2}k$。"
        },
        {
          "title": "（1）② 用割补法求 $\\triangle ODE$ 的面积",
          "work": [
            "当 $k=4$ 时，双曲线为 $y=\\dfrac{4}{x}$",
            "把 $y=3$ 代入 $y=\\dfrac{4}{x}$，得 $x=\\dfrac{4}{3}$，$\\therefore D\\left(\\dfrac{4}{3},3\\right)$，$AD=\\dfrac{4}{3}$",
            "把 $x=6$ 代入 $y=\\dfrac{4}{x}$，得 $y=\\dfrac{4}{6}=\\dfrac{2}{3}$，$\\therefore E\\left(6,\\dfrac{2}{3}\\right)$，$CE=\\dfrac{2}{3}$",
            "$\\therefore BD=AB-AD=6-\\dfrac{4}{3}=\\dfrac{14}{3}$，$BE=BC-CE=3-\\dfrac{2}{3}=\\dfrac{7}{3}$",
            "$S_{\\text{矩形}OABC}=OC\\cdot OA=6\\times 3=18$",
            "$S_{\\triangle OCE}=\\dfrac{1}{2}\\cdot OC\\cdot CE=\\dfrac{1}{2}\\times 6\\times\\dfrac{2}{3}=2$",
            "$S_{\\triangle BDE}=\\dfrac{1}{2}\\cdot BD\\cdot BE=\\dfrac{1}{2}\\times\\dfrac{14}{3}\\times\\dfrac{7}{3}=\\dfrac{49}{9}$",
            "$\\therefore S_{\\triangle ODE}=S_{\\text{矩形}OABC}-S_{\\triangle OAD}-S_{\\triangle OCE}-S_{\\triangle BDE}=18-2-2-\\dfrac{49}{9}=14-\\dfrac{49}{9}=\\dfrac{77}{9}$"
          ],
          "why": "$\\triangle ODE$ 三条边都是斜的，用整个矩形的面积减去角落里的三个直角三角形最简单。"
        },
        {
          "title": "（2）用 $k$ 表示边长，发现固定比值 $\\dfrac{DF}{EF}=2$",
          "work": [
            "$\\because$ 点 $D$ 在 $AB$ 上（纵坐标为 $3$），点 $E$ 在 $BC$ 上（横坐标为 $6$），且都在 $y=\\dfrac{k}{x}\\ (x>0)$ 上",
            "$\\therefore$ 点 $D$ 的坐标为 $\\left(\\dfrac{k}{3},3\\right)$，点 $E$ 的坐标为 $\\left(6,\\dfrac{k}{6}\\right)$",
            "$\\therefore AD=\\dfrac{k}{3}$，$BD=6-\\dfrac{k}{3}$；$CE=\\dfrac{k}{6}$，$BE=3-\\dfrac{k}{6}$",
            "观察 $BD$ 和 $BE$：$BD=6-\\dfrac{k}{3}=2\\left(3-\\dfrac{k}{6}\\right)=2BE$，即 $\\dfrac{BD}{BE}=2$",
            "由翻折的性质得 $DF=DB$，$EF=EB$，$\\angle DFE=\\angle B=90^\\circ$",
            "$\\therefore\\dfrac{DF}{EF}=\\dfrac{BD}{BE}=2$"
          ],
          "why": "无论 $k$ 取何值，$BD$ 永远是 $BE$ 的 $2$ 倍，这个固定的比值正是解开翻折题的钥匙。"
        },
        {
          "title": "（2）作 $DM\\perp OC$，用一线三垂直相似求 $CF$",
          "work": [
            "过点 $D$ 作 $DM\\perp OC$ 于点 $M$（图中红色虚线）",
            "$\\because$ 四边形 $OABC$ 是矩形，$\\therefore\\angle OAD=\\angle AOC=\\angle C=90^\\circ$（矩形的四个角都是直角）",
            "$\\because DM\\perp OC$，$\\therefore\\angle DMO=\\angle DMF=90^\\circ$（垂直的定义），从而四边形 $OADM$ 是矩形（有三个角是直角的四边形是矩形），$DM=OA=3$（矩形的对边相等）",
            "$\\because\\angle DFE=90^\\circ$（图中绿色直角标），点 $F$ 在线段 $OC$ 上",
            "$\\therefore\\angle DFM+\\angle EFC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\mathrm{Rt}\\triangle DMF$ 中，$\\angle DFM+\\angle FDM=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle FDM=\\angle EFC$（同角的余角相等）",
            "$\\therefore\\triangle DMF\\sim\\triangle FCE$（两角分别相等的两个三角形相似；图中红色区域为 $\\triangle DMF$，蓝色区域为 $\\triangle FCE$）",
            "$\\therefore\\dfrac{DM}{FC}=\\dfrac{DF}{FE}$（相似三角形的对应边成比例）",
            "$\\dfrac{3}{FC}=2$（代入 $DM=3$，$\\dfrac{DF}{FE}=2$）",
            "$FC=\\dfrac{3}{2}$"
          ],
          "why": "点 $F$ 在 $OC$ 上且 $\\angle DFE=90^\\circ$，一作 $DM\\perp OC$ 就形成一线三垂直，利用相似比 $2:1$ 直接算出定长 $FC=\\dfrac{3}{2}$。"
        },
        {
          "title": "（2）在 $\\mathrm{Rt}\\triangle FCE$ 中用勾股定理求 $k$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle FCE$ 中，$\\angle C=90^\\circ$，$FC=\\dfrac{3}{2}$，$CE=\\dfrac{k}{6}$，$FE=BE=3-\\dfrac{k}{6}$",
            "$\\therefore FC^2+CE^2=FE^2$（勾股定理）",
            "$\\left(\\dfrac{3}{2}\\right)^2+\\left(\\dfrac{k}{6}\\right)^2=\\left(3-\\dfrac{k}{6}\\right)^2$",
            "$\\dfrac{9}{4}+\\dfrac{k^2}{36}=9-k+\\dfrac{k^2}{36}$（展开右边的完全平方式）",
            "$\\dfrac{9}{4}=9-k$（两边同时减去 $\\dfrac{k^2}{36}$）",
            "$k=9-\\dfrac{9}{4}=\\dfrac{27}{4}$（移项、通分计算）"
          ],
          "why": "$\\mathrm{Rt}\\triangle FCE$ 的三条边中，一条是已知常数 $\\dfrac{3}{2}$，另两条都含 $\\dfrac{k}{6}$，平方后二次项正好抵消，一步算出 $k$。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "$k=9-\\dfrac{9}{4}=\\dfrac{27}{4}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 275.38\"><polygon points=\"164.21,75.03 164.21,219.64 272.67,219.64\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"272.67,219.64 344.97,219.64 344.97,165.41\" fill=\"#2563eb\" fill-opacity=\"0.17\" stroke=\"none\"/><line x1=\"22\" y1=\"219.64\" x2=\"398\" y2=\"219.64\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"55.74\" y1=\"253.38\" x2=\"55.74\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,219.64 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M55.74,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"55.74\" y1=\"219.64\" x2=\"55.74\" y2=\"75.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.74\" y1=\"219.64\" x2=\"344.97\" y2=\"219.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.74\" y1=\"75.03\" x2=\"164.21\" y2=\"75.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.97\" y1=\"219.64\" x2=\"344.97\" y2=\"165.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.21\" y1=\"75.03\" x2=\"344.97\" y2=\"75.03\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.97\" y1=\"165.41\" x2=\"344.97\" y2=\"75.03\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.21\" y1=\"75.03\" x2=\"344.97\" y2=\"165.41\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.21\" y1=\"75.03\" x2=\"272.67\" y2=\"219.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"344.97\" y1=\"165.41\" x2=\"272.67\" y2=\"219.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"140.1,33.71 141.65,37.07 143.21,40.3 144.76,43.43 146.31,46.45 147.86,49.37 149.41,52.19 150.96,54.92 152.52,57.56 154.07,60.11 155.62,62.59 157.17,65 158.72,67.33 160.27,69.59 161.82,71.78 163.38,73.91 164.93,75.98 166.48,78 168.03,79.95 169.58,81.86 171.13,83.71 172.69,85.51 174.24,87.27 175.79,88.98 177.34,90.65 178.89,92.27 180.44,93.86 182,95.4 183.55,96.91 185.1,98.38 186.65,99.82 188.2,101.23 189.75,102.6 191.31,103.94 192.86,105.25 194.41,106.53 195.96,107.78 197.51,109 199.06,110.2 200.62,111.37 202.17,112.52 203.72,113.64 205.27,114.74 206.82,115.82 208.37,116.87 209.92,117.91 211.48,118.92 213.03,119.92 214.58,120.89 216.13,121.85 217.68,122.78 219.23,123.7 220.79,124.6 222.34,125.49 223.89,126.36 225.44,127.21 226.99,128.05 228.54,128.87 230.1,129.68 231.65,130.47 233.2,131.25 234.75,132.02 236.3,132.77 237.85,133.51 239.41,134.24 240.96,134.95 242.51,135.66 244.06,136.35 245.61,137.03 247.16,137.7 248.71,138.36 250.27,139.01 251.82,139.64 253.37,140.27 254.92,140.89 256.47,141.5 258.02,142.1 259.58,142.69 261.13,143.27 262.68,143.84 264.23,144.41 265.78,144.96 267.33,145.51 268.89,146.05 270.44,146.58 271.99,147.11 273.54,147.62 275.09,148.13 276.64,148.64 278.2,149.13 279.75,149.62 281.3,150.1 282.85,150.58 284.4,151.04 285.95,151.51 287.5,151.96 289.06,152.41 290.61,152.86 292.16,153.3 293.71,153.73 295.26,154.15 296.81,154.58 298.37,154.99 299.92,155.4 301.47,155.81 303.02,156.21 304.57,156.6 306.12,157 307.68,157.38 309.23,157.76 310.78,158.14 312.33,158.51 313.88,158.88 315.43,159.24 316.99,159.6 318.54,159.95 320.09,160.3 321.64,160.65 323.19,160.99 324.74,161.33 326.29,161.67 327.85,162 329.4,162.32 330.95,162.65 332.5,162.97 334.05,163.28 335.6,163.59 337.16,163.9 338.71,164.21 340.26,164.51 341.81,164.81 343.36,165.11 344.91,165.4 346.47,165.69 348.02,165.97 349.57,166.26 351.12,166.54 352.67,166.82 354.22,167.09 355.78,167.36 357.33,167.63 358.88,167.9 360.43,168.16 361.98,168.42 363.53,168.68 365.08,168.94 366.64,169.19 368.19,169.44 369.74,169.69 371.29,169.93 372.84,170.18 374.39,170.42 375.95,170.66 377.5,170.89 379.05,171.13 380.6,171.36 382.15,171.59 383.7,171.81 385.26,172.04 386.81,172.26 388.36,172.48\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.21\" y1=\"75.03\" x2=\"164.21\" y2=\"219.64\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"237.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"63.74\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"41.74\" y=\"235.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"164.21,210.64 173.21,210.64 173.21,219.64\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"267.27,212.44 274.47,207.04 279.87,214.24\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"344.97,210.64 335.97,210.64 335.97,219.64\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"55.74\" cy=\"75.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.74\" y=\"80.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"344.97\" cy=\"75.03\" r=\"2.4\" fill=\"#9ca3af\"/><text x=\"350.97\" y=\"71.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#9ca3af\">B</text><circle cx=\"344.97\" cy=\"219.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.97\" y=\"236.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"164.21\" cy=\"75.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"168.21\" y=\"67.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"344.97\" cy=\"165.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"350.97\" y=\"159.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"272.67\" cy=\"219.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.67\" y=\"236.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"164.21\" cy=\"219.64\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"158.21\" y=\"236.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "第（2）问：过点 $D$ 作 $DM\\perp OC$，构成一线三垂直相似 $\\triangle DMF\\sim\\triangle FCE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $DM\\perp OC$（$DM=3$）"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle DMF$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle FCE$，与 $\\triangle DMF$ 相似且相似比为 $1:2$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "翻折得到的直角 $\\angle DFE=90^\\circ$"
            }
          ]
        }
      ],
      "check": "检验 $k=\\dfrac{27}{4}$ 时翻折是否完全吻合：$AD=OM=\\dfrac{k}{3}=\\dfrac{9}{4}$，$OF=OC-FC=6-\\dfrac{3}{2}=\\dfrac{9}{2}$，故 $MF=OF-OM=\\dfrac{9}{4}$。在 $\\mathrm{Rt}\\triangle DMF$ 中 $DF=\\sqrt{3^2+\\left(\\dfrac{9}{4}\\right)^2}=\\dfrac{15}{4}$，而 $DB=6-\\dfrac{9}{4}=\\dfrac{15}{4}$，$DF=DB$ 成立；且点 $F\\left(\\dfrac{9}{2},0\\right)$ 落在线段 $OC$ 上，正确。",
      "pitfalls": [
        "第（2）问没有发现 $BD=2BE$，直接硬算坐标会陷入复杂的高次方程。",
        "写 $\\triangle DMF\\sim\\triangle FCE$ 的比例式时把对应边写反，错写成 $\\dfrac{DM}{CE}=2$，会算错 $k$。"
      ],
      "summary": "矩形与反比例函数交于邻边时，$BD:BE$ 恒等于矩形的长宽比 $OC:OA$；结合翻折出现直角落在对边上，作垂线用一线三垂直相似即可迅速破题。"
    },
    "25": {
      "answer": "（1）$\\dfrac{8}{5}$；（2）$\\angle FOC=\\angle A$，理由见解答步骤；（3）$\\dfrac{31}{18}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "通过同角的余角相等、对顶角相等或平行线性质找到两组相等的角，即可判定两个三角形相似并把目标线段比转化为已知线段比。"
        },
        {
          "name": "平行四边形的面积等积法",
          "content": "平行四边形的面积等于任意一边乘以这条边上的高，即 $S=AB\\cdot DG=AD\\cdot CH$，由此得出两条高的比等于邻边的反比：$\\dfrac{DG}{CH}=\\dfrac{AD}{AB}$。要把斜线段之比转化为邻边之比时常用。"
        },
        {
          "name": "一线三等角相似模型（$120^\\circ$ 型）",
          "content": "同一条直线上连续出现三个 $120^\\circ$ 角（如 $\\angle BLC=\\angle BCD=\\angle CND=120^\\circ$）时，利用平角与三角形内角和都是 $180^\\circ$，可得两侧的两个三角形相似。"
        }
      ],
      "keys": [
        {
          "q": "在矩形 $ABCD$ 中",
          "m": "矩形四个角都是直角，所以 $\\angle A=\\angle CDE=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle A=\\angle CDE=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle FOC=90^\\circ$，且 $AD=8$，$CD=5$",
          "m": "利用 $\\angle DOE=\\angle FOC=90^\\circ$ 证 $\\triangle DAF\\sim\\triangle CDE$，再代入 $AD=8$、$CD=5$ 得 $\\dfrac{DF}{CE}=\\dfrac{8}{5}$。",
          "at": [
            [
              1,
              "$\\because\\angle FOC=90^\\circ$"
            ],
            [
              1,
              "$\\therefore\\dfrac{DF}{CE}=\\dfrac{AD}{CD}=\\dfrac{8}{5}$"
            ]
          ]
        },
        {
          "q": "在平行四边形 $ABCD$ 中",
          "m": "第（1）问里的 $90^\\circ$ 正是矩形的内角 $\\angle A$，类比到平行四边形，猜想 $\\angle FOC=\\angle A$，再作平行四边形的两条高用等积法证明。",
          "at": [
            [
              2,
              "当 $\\angle FOC=\\angle A$ 时，$\\dfrac{DF}{CE}=\\dfrac{AD}{AB}$ 成立"
            ]
          ]
        },
        {
          "q": "$AD=15\\frac{1}{2}$，$AB=7$，$\\angle A=\\angle BCD=120^\\circ$",
          "m": "$AD=\\dfrac{31}{2}$；有 $120^\\circ$ 角时，作平行线补成平行四边形 $AMND$，就会出现 $60^\\circ$ 角和 $120^\\circ$ 一线三等角。",
          "at": [
            [
              4,
              "过点 $C$ 作直线 $MN\\parallel AD$ 交 $AB$ 的延长线于点 $M$"
            ],
            [
              5,
              "$MN=AD=\\dfrac{31}{2}$"
            ]
          ]
        },
        {
          "q": "$\\frac{CD}{BC}=\\frac{3}{4}$",
          "m": "这是 $\\triangle CND$ 与 $\\triangle BLC$ 的相似比，用来把 $CN$ 和 $LC$ 都用未知数 $x$ 表示出来。",
          "at": [
            [
              5,
              "$\\because\\dfrac{CD}{BC}=\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "q": "$\\angle BOC=\\angle A$",
          "m": "与第（2）问的 $\\angle FOC=\\angle A$ 结构完全相同（点 $F$ 取在点 $B$ 处），说明可以用第（2）问的双高法把 $\\dfrac{BD}{CE}$ 变成 $\\dfrac{AD}{AM}$。",
          "at": [
            [
              6,
              "$\\because\\angle BOC=\\angle A=120^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\frac{BD}{CE}$ 的值",
          "m": "先求补出的平行四边形边长 $AM=9$，再用第（2）问的双高法算出 $\\dfrac{AD}{AM}$。"
        }
      ],
      "idea": "第（1）问直接证 $\\triangle DAF\\sim\\triangle CDE$；第（2）问猜想 $\\angle FOC=\\angle A$，先证 $\\angle AFD=\\angle CED$，再作平行四边形的两条高 $DG$、$CH$，用相似和等积法证得结论；第（3）问作平行线补出平行四边形 $AMND$，构造等边 $\\triangle BML$ 和 $120^\\circ$ 一线三等角相似求出 $AM=9$，再用第（2）问的双高法得 $\\dfrac{BD}{CE}=\\dfrac{AD}{AM}$。",
      "steps": [
        {
          "title": "（1）在矩形中证相似求 $\\dfrac{DF}{CE}$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle A=\\angle CDE=90^\\circ$（矩形的四个角都是直角）",
            "$\\because\\angle FOC=90^\\circ$",
            "$\\therefore\\angle DOE=\\angle FOC=90^\\circ$（对顶角相等）",
            "在 $\\mathrm{Rt}\\triangle DOE$ 中，$\\angle ODE+\\angle OED=90^\\circ$（直角三角形的两个锐角互余）",
            "在 $\\mathrm{Rt}\\triangle CDE$ 中，$\\angle DCE+\\angle OED=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle ODE=\\angle DCE$（同角的余角相等），即 $\\angle ADF=\\angle DCE$",
            "又 $\\because\\angle A=\\angle CDE=90^\\circ$",
            "$\\therefore\\triangle DAF\\sim\\triangle CDE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{CE}=\\dfrac{AD}{CD}=\\dfrac{8}{5}$（相似三角形的对应边成比例）"
          ],
          "why": "$DF$ 在 $\\mathrm{Rt}\\triangle DAF$ 里，$CE$ 在 $\\mathrm{Rt}\\triangle CDE$ 里，利用垂直转化出一对锐角相等，对应顶点 $D\\leftrightarrow C$、$A\\leftrightarrow D$、$F\\leftrightarrow E$ 刚好配齐。"
        },
        {
          "title": "（2）提出关系 $\\angle FOC=\\angle A$，先证 $\\angle AFD=\\angle CED$",
          "work": [
            "当 $\\angle FOC=\\angle A$ 时，$\\dfrac{DF}{CE}=\\dfrac{AD}{AB}$ 成立，理由如下：",
            "$\\because\\angle FOC=\\angle A$，$\\angle DOE=\\angle FOC$（对顶角相等）",
            "$\\therefore\\angle DOE=\\angle A$（等量代换）",
            "在 $\\triangle DAF$ 中，$\\angle AFD=180^\\circ-\\angle A-\\angle ADF$（三角形内角和是 $180^\\circ$）",
            "在 $\\triangle DOE$ 中，$\\angle OED=180^\\circ-\\angle DOE-\\angle ODE$（三角形内角和是 $180^\\circ$）",
            "$\\because\\angle A=\\angle DOE$，$\\angle ADF=\\angle ODE$（同一个角）",
            "$\\therefore\\angle AFD=\\angle OED$（等量代换），即 $\\angle AFD=\\angle CED$"
          ],
          "why": "在一般平行四边形里 $\\angle A$ 与 $\\angle CDE$ 不再相等，不能直接证 $\\triangle DAF\\sim\\triangle CDE$，先由 $\\angle DOE=\\angle A$ 推出 $\\angle AFD=\\angle CED$，为下一步构造直角三角形相似做准备。"
        },
        {
          "title": "（2）作两条高 $DG$、$CH$，用相似与等积法完成证明",
          "work": [
            "过点 $D$ 作 $DG\\perp$ 直线 $AB$ 于点 $G$（第一幅图中红色虚线），过点 $C$ 作 $CH\\perp$ 直线 $AD$ 于点 $H$（第一幅图中蓝色虚线）",
            "$\\therefore\\angle DGF=\\angle CHE=90^\\circ$（垂直的定义）",
            "在图 2 中 $\\angle A$ 为钝角，故 $\\angle AFD=\\angle CED<90^\\circ$，从而 $\\angle DFG=\\angle AFD=\\angle CED=\\angle CEH$（第一幅图中绿色角标）",
            "$\\therefore\\triangle DGF\\sim\\triangle CHE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{CE}=\\dfrac{DG}{CH}$（相似三角形的对应边成比例）",
            "（注：若 $\\angle AFD=90^\\circ$，则 $DF=DG$、$CE=CH$，仍有 $\\dfrac{DF}{CE}=\\dfrac{DG}{CH}$；若 $\\angle AFD>90^\\circ$，则补角 $\\angle DFG=180^\\circ-\\angle AFD=180^\\circ-\\angle CED=\\angle CEH$，同样得 $\\triangle DGF\\sim\\triangle CHE$，仍有 $\\dfrac{DF}{CE}=\\dfrac{DG}{CH}$）",
            "又 $\\because S_{\\text{平行四边形}ABCD}=AB\\cdot DG=AD\\cdot CH$（平行四边形的面积等于底乘高）",
            "$\\therefore\\dfrac{DG}{CH}=\\dfrac{AD}{AB}$（两边同除以 $AB\\cdot CH$）",
            "$\\therefore\\dfrac{DF}{CE}=\\dfrac{AD}{AB}$（等量代换）"
          ],
          "why": "看到平行四边形邻边的比 $\\dfrac{AD}{AB}$，立刻联想到平行四边形两条高的比 $\\dfrac{DG}{CH}$，刚好把 $DF$ 和 $CE$ 放进两个相似直角三角形里。"
        },
        {
          "title": "（3）补全平行四边形 $AMND$，构造等边三角形与一线三等角",
          "work": [
            "过点 $C$ 作直线 $MN\\parallel AD$ 交 $AB$ 的延长线于点 $M$，过点 $D$ 作 $DN\\parallel AB$ 交直线 $MC$ 于点 $N$（第二幅图中蓝色虚线）",
            "$\\therefore$ 四边形 $AMND$ 是平行四边形（两组对边分别平行的四边形是平行四边形）",
            "$\\therefore MN=AD=15+\\dfrac{1}{2}=\\dfrac{31}{2}$，$DN=AM$（平行四边形的对边相等）",
            "$\\because\\angle A=120^\\circ$，$AD\\parallel MN$，$AM\\parallel DN$",
            "$\\therefore\\angle M=180^\\circ-\\angle A=60^\\circ$（两直线平行，同旁内角互补），$\\angle DNC=\\angle A=120^\\circ$（平行四边形的对角相等）",
            "在射线 $MN$ 上取点 $L$，使 $ML=BM$，连接 $BL$（第二幅图中绿色虚线）",
            "$\\because ML=BM$ 且 $\\angle M=60^\\circ$",
            "$\\therefore\\triangle BML$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore BL=BM=ML$，$\\angle BLM=60^\\circ$（等边三角形的三条边相等、三个内角都是 $60^\\circ$）",
            "$\\therefore\\angle BLC=180^\\circ-60^\\circ=120^\\circ$（平角是 $180^\\circ$）"
          ],
          "why": "第（3）问不是平行四边形，但 $\\angle A=120^\\circ$ 提醒我们补成平行四边形 $AMND$，利用 $\\angle M=60^\\circ$ 构造等边三角形，就能在直线 $MN$ 上造出三个 $120^\\circ$ 角。"
        },
        {
          "title": "（3）证 $\\triangle CND\\sim\\triangle BLC$，列方程求 $AM$",
          "work": [
            "$\\because\\angle BCD=120^\\circ$，点 $L$、$C$、$N$ 在同一直线上",
            "$\\therefore\\angle BCL+\\angle DCN=180^\\circ-120^\\circ=60^\\circ$（平角是 $180^\\circ$）",
            "在 $\\triangle BLC$ 中，$\\angle BLC=120^\\circ$",
            "$\\therefore\\angle BCL+\\angle LBC=180^\\circ-120^\\circ=60^\\circ$（三角形内角和是 $180^\\circ$）",
            "$\\therefore\\angle DCN=\\angle LBC$（等量代换，两个角都等于 $60^\\circ-\\angle BCL$）",
            "又 $\\because\\angle DNC=\\angle BLC=120^\\circ$",
            "$\\therefore\\triangle CND\\sim\\triangle BLC$（两角分别相等的两个三角形相似；第二幅图中橙色区域为 $\\triangle CND$，绿色区域为 $\\triangle BLC$）",
            "$\\therefore\\dfrac{CN}{BL}=\\dfrac{ND}{LC}=\\dfrac{CD}{BC}$（相似三角形的对应边成比例）",
            "$\\because\\dfrac{CD}{BC}=\\dfrac{3}{4}$，设 $BM=x$（$x>0$），则 $BL=ML=x$，$AM=AB+BM=7+x$，$ND=AM=7+x$",
            "$\\therefore CN=\\dfrac{3}{4}BL=\\dfrac{3}{4}x$，$LC=\\dfrac{4}{3}ND=\\dfrac{4}{3}(7+x)$",
            "$\\because ML+LC+CN=MN$，且 $MN=AD=\\dfrac{31}{2}$",
            "$\\therefore x+\\dfrac{4}{3}(7+x)+\\dfrac{3}{4}x=\\dfrac{31}{2}$",
            "$12x+16(7+x)+9x=186$（方程两边同乘 $12$）",
            "$12x+112+16x+9x=186$（去括号）",
            "$37x=74$（移项、合并同类项）",
            "$x=2$（两边同除以 $37$）",
            "$\\therefore AM=7+2=9$"
          ],
          "why": "利用 $120^\\circ$ 一线三等角证出 $\\triangle CND\\sim\\triangle BLC$，把底边 $MN$ 上的三段 $ML$、$LC$、$CN$ 全用 $x$ 表示出来，就能用总长 $\\dfrac{31}{2}$ 算出 $x$ 和 $AM$。"
        },
        {
          "title": "（3）用第（2）问的双高法求 $\\dfrac{BD}{CE}$",
          "work": [
            "$\\because\\angle BOC=\\angle A=120^\\circ$，$\\angle DOE=\\angle BOC$（对顶角相等）",
            "$\\therefore\\angle DOE=\\angle A=120^\\circ$（等量代换）",
            "在 $\\triangle ABD$ 中，$\\angle ABD=180^\\circ-\\angle A-\\angle ADB$（三角形内角和是 $180^\\circ$）",
            "在 $\\triangle DOE$ 中，$\\angle OED=180^\\circ-\\angle DOE-\\angle ODE$（三角形内角和是 $180^\\circ$）",
            "$\\because\\angle A=\\angle DOE$，$\\angle ADB=\\angle ODE$（同一个角），$\\therefore\\angle ABD=\\angle OED=\\angle CED$",
            "过点 $D$ 作 $DG\\perp BA$ 的延长线于点 $G$，过点 $C$ 作 $CH\\perp AD$ 于点 $H$（第二幅图中红色虚线）",
            "$\\because\\angle A=120^\\circ$，$\\therefore\\angle ABD<60^\\circ<90^\\circ$，即 $\\angle DBG=\\angle ABD=\\angle CED=\\angle CEH$",
            "又 $\\because\\angle DGB=\\angle CHE=90^\\circ$",
            "$\\therefore\\triangle DGB\\sim\\triangle CHE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BD}{CE}=\\dfrac{DG}{CH}$（相似三角形的对应边成比例）",
            "$\\because$ 四边形 $AMND$ 是平行四边形，且点 $C$ 在边 $MN$ 上（$MN\\parallel AD$）",
            "$\\therefore DG$ 是平行四边形 $AMND$ 边 $AM$ 上的高，$CH$ 是平行四边形 $AMND$ 边 $AD$ 上的高",
            "$\\therefore S_{\\text{平行四边形}AMND}=AM\\cdot DG=AD\\cdot CH$（平行四边形的面积等于底乘高）",
            "$\\therefore\\dfrac{DG}{CH}=\\dfrac{AD}{AM}=\\dfrac{\\frac{31}{2}}{9}=\\dfrac{31}{18}$（两边同除以 $AM\\cdot CH$）",
            "$\\therefore\\dfrac{BD}{CE}=\\dfrac{31}{18}$（等量代换）"
          ],
          "why": "点 $C$ 落在 $MN$ 上，所以 $C$ 到 $AD$ 的距离 $CH$ 正好就是平行四边形 $AMND$ 的高，直接复用第（2）问的等积法就把 $\\dfrac{BD}{CE}$ 转化成 $\\dfrac{AD}{AM}$。"
        }
      ],
      "crux": 4,
      "end": [
        6,
        "$\\therefore\\dfrac{BD}{CE}=\\dfrac{31}{18}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 337.85\"><polygon points=\"372.72,151.55 175.66,46.77 91.35,205.33\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"298.55,291.04 298.55,151.55 186.3,151.55\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"119.95,151.55 45.78,291.04 298.55,291.04 372.72,151.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"372.72\" y1=\"151.55\" x2=\"91.35\" y2=\"205.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.55\" y1=\"291.04\" x2=\"186.3\" y2=\"151.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.95\" y1=\"151.55\" x2=\"175.66\" y2=\"46.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"372.72\" y1=\"151.55\" x2=\"175.66\" y2=\"46.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"298.55\" y1=\"291.04\" x2=\"298.55\" y2=\"151.55\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183.61,50.99 179.38,58.94 171.44,54.71\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"298.55,160.55 289.55,160.55 289.55,151.55\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M99.8,189.44 A18,18 0 0,1 109.03,201.95\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M204.3,151.55 A18,18 0 0,1 197.59,165.57\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"119.95\" cy=\"151.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"103.95\" y=\"147.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"45.78\" cy=\"291.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"29.78\" y=\"297.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"298.55\" cy=\"291.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.55\" y=\"303.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"372.72\" cy=\"151.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378.72\" y=\"147.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"186.3\" cy=\"151.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"183.3\" y=\"143.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"91.35\" cy=\"205.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"75.35\" y=\"209.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"211.16\" cy=\"182.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"197.16\" y=\"199.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"175.66\" cy=\"46.77\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"169.66\" y=\"38.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"298.55\" cy=\"151.55\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"294.55\" y=\"143.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
          "caption": "第（2）问：作平行四边形的两条高 $DG$、$CH$，证 $\\triangle DGF\\sim\\triangle CHE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $DG\\perp$ 直线 $AB$，红色区域为 $\\mathrm{Rt}\\triangle DGF$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "辅助线 $CH\\perp AD$，蓝色区域为 $\\mathrm{Rt}\\triangle CHE$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的角 $\\angle DFG=\\angle CEH$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 345.3\"><polygon points=\"65.04,264.11 82.26,293.94 288.87,293.94\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"288.87,293.94 314.7,293.94 392.17,159.74\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"65.04\" y1=\"264.11\" x2=\"47.83\" y2=\"293.94\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.83\" y1=\"293.94\" x2=\"314.7\" y2=\"293.94\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"392.17\" y1=\"159.74\" x2=\"314.7\" y2=\"293.94\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.04\" y1=\"264.11\" x2=\"82.26\" y2=\"293.94\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.3\" y1=\"159.74\" x2=\"192.02\" y2=\"44.18\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"392.17\" y1=\"159.74\" x2=\"192.02\" y2=\"44.18\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.87\" y1=\"293.94\" x2=\"288.87\" y2=\"159.74\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"125.3,159.74 65.04,264.11 288.87,293.94 392.17,159.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.04\" y1=\"264.11\" x2=\"392.17\" y2=\"159.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.87\" y1=\"293.94\" x2=\"141.42\" y2=\"159.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"199.82,48.68 195.32,56.48 187.52,51.98\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"288.87,168.74 279.87,168.74 279.87,159.74\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"125.3\" cy=\"159.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"109.3\" y=\"155.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.04\" cy=\"264.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.04\" y=\"268.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"288.87\" cy=\"293.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"282.87\" y=\"311.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"392.17\" cy=\"159.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"398.17\" y=\"163.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"141.42\" cy=\"159.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.42\" y=\"151.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"206.51\" cy=\"218.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"199.51\" y=\"237.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"47.83\" cy=\"293.94\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"27.83\" y=\"305.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text><circle cx=\"314.7\" cy=\"293.94\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"320.7\" y=\"303.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><circle cx=\"82.26\" cy=\"293.94\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"78.26\" y=\"311.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">L</text><circle cx=\"192.02\" cy=\"44.18\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"187.02\" y=\"36.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"288.87\" cy=\"159.74\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"284.87\" y=\"151.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（3）问：补平行四边形 $AMND$，造等边 $\\triangle BML$ 与 $120^\\circ$ 一线三等角相似",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "补全的平行四边形 $AMND$（$MN\\parallel AD$，$DN\\parallel AM$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "辅助线 $BL$（$\\triangle BML$ 为等边三角形），绿色区域为 $\\triangle BLC$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle CND$，与 $\\triangle BLC$ 相似（相似比 $3:4$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "双高 $DG\\perp BA$ 延长线、$CH\\perp AD$"
            }
          ]
        }
      ],
      "check": "验算第（3）问中的双高数值：在 $\\mathrm{Rt}\\triangle DAG$ 中 $\\angle DAG=60^\\circ$，$DG=AD\\cdot\\sin 60^\\circ=\\dfrac{31}{2}\\times\\dfrac{\\sqrt{3}}{2}=\\dfrac{31\\sqrt{3}}{4}$；$AD$ 与 $MN$ 之间的距离 $CH=AM\\cdot\\sin 60^\\circ=9\\times\\dfrac{\\sqrt{3}}{2}=\\dfrac{9\\sqrt{3}}{2}$；因此 $\\dfrac{DG}{CH}=\\dfrac{31\\sqrt{3}/4}{9\\sqrt{3}/2}=\\dfrac{31}{18}$，且 $ML+LC+CN=2+12+\\dfrac{3}{2}=\\dfrac{31}{2}=AD$，完全吻合。",
      "pitfalls": [
        "第（2）问把平行四边形的等积法比例写反，误写成 $\\dfrac{DG}{CH}=\\dfrac{AB}{AD}$，记住底越长、对应的高越短。",
        "第（3）问写 $\\triangle CND\\sim\\triangle BLC$ 时把对应顶点写错，导致把 $\\dfrac{ND}{LC}=\\dfrac{3}{4}$ 错写成 $\\dfrac{ND}{LC}=\\dfrac{4}{3}$。",
        "第（3）问算出 $x=2$ 后忘了加上 $AB=7$，误把 $AM$ 当成 $2$。"
      ],
      "summary": "压轴类比探究题：先从特殊图形提炼出可迁移的通法（如双高相似 + 面积等积），到一般四边形时通过作平行线补成平行四边形，并利用特殊角构造一线三等角相似求出补全后的边长。"
    }
  }
};
