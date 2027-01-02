/* 2026年12月济南育秀中学九年级上学期数学月考真题卷 · 逐题精讲 */
(function () {
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yuxiu-dec-2026"] = { q: {
  "1": {
    "answer": "A",
    "knowledge": [
      {
        "name": "几何体的三视图与虚实线画法",
        "content": "左视图是从几何体左面正对向右观察得到的正投影平面图形。画三视图时，能直接看到的棱画实线，被几何体挡住看不到的内部棱必须画虚线，不能省略。"
      }
    ],
    "keys": [
      {
        "q": "左视图",
        "m": "观察方向是从左面向右看，面向观察者的是左侧完整的竖直长方形侧面，右侧的凹槽被挡在后面。",
        "at": [
          [
            1,
            "从左面向右正对观察"
          ],
          [
            2,
            "两条水平棱在左视图中都不可见"
          ]
        ]
      },
      {
        "goal": true,
        "q": "它的左视图是",
        "m": "先确定外轮廓的形状，再判断内部凹槽的棱应该画实线还是虚线。"
      }
    ],
    "idea": "先从左面观察确定几何体的外部轮廓是竖直长方形，再检查右侧凹槽的上下两条水平棱是否被左侧实面遮挡，被遮挡的棱必须用水平虚线画出。",
    "steps": [
      {
        "title": "确定从左面看到的外轮廓形状",
        "work": [
          "将视线置于几何体左侧，从左面向右正对观察该凹槽形几何体",
          "几何体左侧面是一个上下贯通、表面平整的竖直长方形，顶部与底部宽度相同",
          "$\\therefore$ 左视图的外轮廓是一个竖直长方形（三视图投影规律）"
        ],
        "why": "画三视图先定外轮廓，能立刻排除外形完全不对的干扰选项。"
      },
      {
        "title": "判断右侧凹槽内部棱的虚实线画法",
        "work": [
          "该几何体右侧中间向内凹进，形成上下两条前后贯通的水平棱",
          "从左面观察时，这两条水平棱被完整的左侧面完全遮挡，两条水平棱在左视图中都不可见",
          "$\\therefore$ 在竖直长方形内部应画出两条水平虚线，对应选项 A（不可见轮廓线画虚线原则）"
        ],
        "why": "左视图与右视图外轮廓完全相同，区别就在于内部棱是否被遮挡，必须严格区分实线与虚线。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "在竖直长方形内部应画出两条水平虚线"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "外轮廓是竖直长方形，且被左侧面遮挡的上下两条凹槽水平棱用两条水平虚线准确表示。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "图中内部两条水平线画成了实线，这是从右面向左看到的右视图，而非从左面看到的左视图。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "图中呈右侧凹进的凹槽轮廓，这是正对正面观察得到的主视图，把观察方向看成了正面。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "图中虽然画出了竖直长方形外轮廓，但遗漏了被遮挡的两条内部水平虚线，画法不完整。"
      }
    ],
    "pitfalls": [
      "把从左面看与从右面看混淆，误把被遮挡的内部凹槽棱画成实线而错选 B。",
      "只关注外轮廓而忘记检查几何体背面或内侧是否存在被挡住的棱，漏画虚线而错选 D。"
    ],
    "summary": "判断三视图先定外轮廓、再查遮挡棱：看得见的棱画实线，挡在后面的棱必画虚线。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "反比例函数图象上点的坐标特征",
        "content": "点 $(x, y)$ 在反比例函数 $y=\\dfrac{k}{x}\\,(k\\neq 0)$ 图象上的充要条件是该点横坐标与纵坐标的乘积等于常数 $k$，即 $xy=k$。"
      }
    ],
    "keys": [
      {
        "q": "$y=\\dfrac{6}{x}$",
        "m": "函数图象上任意一点的横、纵坐标之积都必须等于 $6$。",
        "at": [
          [
            1,
            "横、纵坐标的乘积必须满足 $xy=6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "一定在反比例函数 $y=\\dfrac{6}{x}$ 图象上的是",
        "m": "逐一计算四个选项中横、纵坐标的乘积，找出乘积等于 $6$ 的那一项。"
      }
    ],
    "idea": "把反比例函数解析式写成乘积形式 $xy=6$，依次算出四个选项中各点的横、纵坐标乘积，与 $6$ 核对即可。",
    "steps": [
      {
        "title": "把反比例函数解析式转化为坐标乘积条件",
        "work": [
          "$\\because$ 反比例函数为 $y=\\dfrac{6}{x}$",
          "$\\therefore$ 图象上任意一点 $(x, y)$ 的横、纵坐标的乘积必须满足 $xy=6$（反比例函数的定义）"
        ],
        "why": "检验点是否在反比例函数图象上，直接算 $xy$ 是否等于 $k$ 比代入分式计算更快、更不容易出错。"
      },
      {
        "title": "逐一计算四个选项点的横纵坐标之积",
        "work": [
          "对于 $(-2, 3)$：$(-2)\\times 3=-6\\neq 6$",
          "对于 $(-3, 2)$：$(-3)\\times 2=-6\\neq 6$",
          "对于 $(-2, -3)$：$(-2)\\times(-3)=6$",
          "对于 $(3, 3)$：$3\\times 3=9\\neq 6$",
          "$\\therefore$ 只有点 $(-2, -3)$ 满足 $xy=6$，在函数图象上（点在函数图象上的判定）"
        ],
        "why": "特别注意负负得正的符号规律，不能把 $(-2, -3)$ 误判成乘积为负。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "只有点 $(-2, -3)$ 满足 $xy=6$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "横纵坐标乘积 $(-2)\\times 3=-6$，与 $k=6$ 符号相反，该点在第二象限的 $y=-\\dfrac{6}{x}$ 图象上。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "横纵坐标乘积 $(-3)\\times 2=-6$，与 $k=6$ 符号相反，同样不在 $y=\\dfrac{6}{x}$ 的图象上。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "横纵坐标乘积 $(-2)\\times(-3)=6$，符合 $xy=6$，且 $k>0$ 时双曲线经过第一、第三象限。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "横纵坐标乘积 $3\\times 3=9\\neq 6$，把乘法误算成加法 $3+3=6$ 会错选这一项。"
      }
    ],
    "pitfalls": [
      "粗心把乘法当成加法，看到 $(3, 3)$ 就想成 $3+3=6$ 而误选 D。",
      "忘记“负负得正”或误以为 $k>0$ 时双曲线只在第一象限，漏掉第三象限的点 $(-2, -3)$。"
    ],
    "summary": "判断点在不在反比例函数 $y=\\dfrac{k}{x}$ 图象上，直接算横纵坐标乘积 $xy$ 是否等于 $k$。"
  },
  "3": {
    "answer": "D",
    "knowledge": [
      {
        "name": "锐角正切的定义与网格构图",
        "content": "在直角三角形中，锐角 $B$ 的正切等于 $\\angle B$ 的对边与邻边的比，即 $\\tan B=\\dfrac{\\angle B\\text{ 的对边}}{\\angle B\\text{ 的邻边}}$。当所求角不在直角三角形中时，可利用网格线作垂线构造格点直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "正方形网格的格点上",
        "m": "可以沿着网格线延长 $BC$ 并过点 $A$ 作垂线，直接数格数得到直角边长度。",
        "at": [
          [
            1,
            "沿着网格线延长 $BC$"
          ],
          [
            2,
            "由网格直接数得 $AD=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\tan B$ 的值为",
        "m": "把 $\\angle B$ 放入直角三角形 $\\triangle ABD$ 中，用对边 $AD$ 除以邻边 $BD$。"
      }
    ],
    "idea": "原三角形 $\\triangle ABC$ 不是直角三角形，沿着网格线延长 $BC$ 到点 $A$ 正下方的格点 $D$，构造出 $\\text{Rt}\\triangle ABD$（图中红虚线），直接数出对边 $AD$ 和邻边 $BD$ 的格数求正切。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 264 224\" role=\"img\" aria-label=\"第3题图解：延长BC并过A作垂线构造直角三角形ABD\"><rect width=\"264\" height=\"224\" fill=\"#ffffff\"/><line x1=\"30.0\" y1=\"202.0\" x2=\"30.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"202.0\" x2=\"198.0\" y2=\"202.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"58.0\" y1=\"202.0\" x2=\"58.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"174.0\" x2=\"198.0\" y2=\"174.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"86.0\" y1=\"202.0\" x2=\"86.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"146.0\" x2=\"198.0\" y2=\"146.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"114.0\" y1=\"202.0\" x2=\"114.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"118.0\" x2=\"198.0\" y2=\"118.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"142.0\" y1=\"202.0\" x2=\"142.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"90.0\" x2=\"198.0\" y2=\"90.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"170.0\" y1=\"202.0\" x2=\"170.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"62.0\" x2=\"198.0\" y2=\"62.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"198.0\" y1=\"202.0\" x2=\"198.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><line x1=\"30.0\" y1=\"34.0\" x2=\"198.0\" y2=\"34.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\" stroke-dasharray=\"3 3\"/><polygon points=\"198.0,62.0 58.0,174.0 198.0,174.0\" fill=\"#e11d48\" fill-opacity=\"0.12\"/><path d=\"M 198.0 62.0 L 58.0 174.0 L 170.0 174.0 Z\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"170.0\" y1=\"174.0\" x2=\"198.0\" y2=\"174.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><line x1=\"198.0\" y1=\"62.0\" x2=\"198.0\" y2=\"174.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><polyline points=\"189.0,174.0 189.0,165.0 198.0,165.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><circle cx=\"198.0\" cy=\"62.0\" r=\"2.7\" fill=\"#1f2937\"/><circle cx=\"58.0\" cy=\"174.0\" r=\"2.7\" fill=\"#1f2937\"/><circle cx=\"170.0\" cy=\"174.0\" r=\"2.7\" fill=\"#1f2937\"/><circle cx=\"198.0\" cy=\"174.0\" r=\"3.0\" fill=\"#e11d48\"/><text x=\"205.0\" y=\"66.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"42.0\" y=\"192.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"166.0\" y=\"192.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"204.0\" y=\"192.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><text x=\"128.0\" y=\"194.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"middle\">BD = 5</text><text x=\"208.0\" y=\"122.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#e11d48\">AD = 4</text></svg>",
        "caption": "延长 $BC$ 至点 $A$ 正下方的格点 $D$，连接红虚线 $AD$ 构造 $\\text{Rt}\\triangle ABD$，数格得 $AD=4$、$BD=5$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线：延长 $BC$ 并过 $A$ 作垂线 $AD$ 交于格点 $D$"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "红底区域：构造出的格点直角三角形 $\\text{Rt}\\triangle ABD$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "利用网格线构造包含 $\\angle B$ 的直角三角形",
        "work": [
          "因为 $\\triangle ABC$ 中 $\\angle ACB$ 为钝角，不是直角三角形，不能直接套用三角函数定义",
          "沿着网格线延长 $BC$，过点 $A$ 作 $AD\\perp BC$ 的延长线，垂足为格点 $D$（图中红色虚线）",
          "$\\therefore \\angle ADB=90^\\circ$，得到以 $\\angle B$ 为锐角的 $\\text{Rt}\\triangle ABD$（网格线互相垂直）"
        ],
        "why": "边 $BC$ 恰好落在水平网格线上，过 $A$ 沿竖直网格线向下画垂线必然交在格点 $D$ 上，最省力且零误差。"
      },
      {
        "title": "数出直角边长度并代入正切定义计算",
        "work": [
          "设每个小正方形网格的边长为 $1$，由网格直接数得 $AD=4$，$BD=BC+CD=4+1=5$",
          "在 $\\text{Rt}\\triangle ABD$ 中，$\\angle B$ 的对边是 $AD=4$，邻边是 $BD=5$",
          "$\\therefore \\tan B=\\dfrac{AD}{BD}=\\dfrac{4}{5}$（锐角正切的定义）"
        ],
        "why": "注意 $\\angle B$ 的邻边是从 $B$ 到垂足 $D$ 的整段 $BD=5$，而不是 $BC=4$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore \\tan B=\\dfrac{AD}{BD}=\\dfrac{4}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "误把 $BC=4$ 当成了邻边去算 $\\dfrac{AD}{BC}=\\dfrac{4}{4}=1$，忽略了垂足 $D$ 在 $BC$ 的延长线上还要多 $1$ 格。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "未沿网格构造直角三角形或算错了斜边与直角边的比值，得到无关的带根号数值。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把正切的对边与邻边写反了，误算成了邻边比对边 $\\dfrac{BD}{AD}=\\dfrac{5}{4}$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "在构造出的 $\\text{Rt}\\triangle ABD$ 中，对边 $AD=4$、邻边 $BD=5$，正切值为 $\\dfrac{4}{5}$。"
      }
    ],
    "pitfalls": [
      "数邻边格数时只数到顶点 $C$ 得到 $4$ 格，漏掉延长线上的 $CD=1$ 格而错选 A。",
      "混淆正切定义，把“对边比邻边”写成“邻边比对边”而错选 C。"
    ],
    "summary": "网格中求非直角三角形内角的三角函数值，优先沿网格线作垂线构造格点直角三角形。"
  },
  "4": {
    "answer": "C",
    "knowledge": [
      {
        "name": "圆周角定理",
        "content": "在同圆或等圆中，同弧或等弧所对的圆周角等于这条弧所对的圆心角的一半。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle BOC=80^\\circ$",
        "m": "$\\angle BOC$ 是劣弧 $\\overset{\\frown}{BC}$ 所对的圆心角，度数为 $80^\\circ$。",
        "at": [
          [
            1,
            "$\\angle BOC$ 是 $\\overset{\\frown}{BC}$ 所对的圆心角"
          ],
          [
            2,
            "代入 $\\angle BOC=80^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle BAC$ 的度数为",
        "m": "$\\angle BAC$ 是同一条劣弧 $\\overset{\\frown}{BC}$ 所对的圆周角，等于圆心角的一半。"
      }
    ],
    "idea": "先确认圆周角 $\\angle BAC$ 与圆心角 $\\angle BOC$ 对应同一条劣弧 $\\overset{\\frown}{BC}$，再直接套用圆周角定理除以 $2$。",
    "steps": [
      {
        "title": "识别同弧所对的圆心角与圆周角",
        "work": [
          "观察图形，点 $A$、$B$、$C$ 均在 $\\odot O$ 上，点 $O$ 是圆心",
          "$\\angle BOC$ 是 $\\overset{\\frown}{BC}$ 所对的圆心角，$\\angle BAC$ 是同一条弧 $\\overset{\\frown}{BC}$ 所对的圆周角",
          "$\\therefore \\angle BAC=\\dfrac{1}{2}\\angle BOC$（圆周角定理：同弧所对的圆周角等于圆心角的一半）"
        ],
        "why": "使用圆周角定理前必须确认两个角的顶点分别在圆心和圆上，且夹的是同一条弧。"
      },
      {
        "title": "代入已知度数算出 $\\angle BAC$",
        "work": [
          "代入 $\\angle BOC=80^\\circ$，得 $\\angle BAC=\\dfrac{1}{2}\\times 80^\\circ$",
          "$\\therefore \\angle BAC=40^\\circ$（有理数乘法计算）"
        ],
        "why": "直接计算即可得到圆周角度数。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore \\angle BAC=40^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "误认为同弧所对的圆周角与圆心角相等，直接照抄了圆心角 $80^\\circ$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "误用等腰三角形 $\\triangle OBC$ 的底角公式算出 $\\angle OBC=\\dfrac{180^\\circ-80^\\circ}{2}=50^\\circ$，张冠李戴。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由圆周角定理得 $\\angle BAC=\\dfrac{1}{2}\\angle BOC=\\dfrac{1}{2}\\times 80^\\circ=40^\\circ$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $80^\\circ$ 的一半算错，或者随意估计成 $30^\\circ$，与圆周角定理结论不符。"
      }
    ],
    "pitfalls": [
      "审题不细，把 $\\triangle OBC$ 的底角 $\\angle OBC=50^\\circ$ 当成所求的 $\\angle BAC$ 而错选 B。"
    ],
    "summary": "圆中看到圆心角与圆周角共对同一条弧，立刻用“圆周角等于圆心角的一半”。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "在大量重复试验中，随机事件发生的频率会逐渐稳定在某个常数附近，这个稳定值可以作为该事件发生概率的估计值。"
      }
    ],
    "keys": [
      {
        "q": "$4$ 个红球，$5$ 个白球和若干个黑球",
        "m": "设黑球有 $x$ 个，则袋中球的总数为 $4+5+x$，其中白球占 $5$ 个。",
        "at": [
          [
            1,
            "口袋中球的总数为 $4+5+x$"
          ]
        ]
      },
      {
        "q": "摸到白球的频率稳定在 $25\\%$ 附近",
        "m": "用频率估计概率，可知摸到白球的概率约为 $25\\%=\\dfrac{1}{4}$。",
        "at": [
          [
            1,
            "摸到白球的概率约为 $25\\%=\\dfrac{1}{4}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "口袋中黑球可能有",
        "m": "由白球个数除以总球数等于 $\\dfrac{1}{4}$ 列方程解出 $x$。"
      }
    ],
    "idea": "用白球频率的稳定值 $25\\%$ 估计摸到白球的概率，先算出袋中总球数，再减去红球和白球的个数得到黑球个数。",
    "steps": [
      {
        "title": "设未知数并由频率估计概率列方程",
        "work": [
          "设口袋中黑球有 $x$ 个，则口袋中球的总数为 $4+5+x$",
          "$\\because$ 大量重复试验中摸到白球的频率稳定在 $25\\%$ 附近",
          "$\\therefore$ 摸到白球的概率约为 $25\\%=\\dfrac{1}{4}$（用频率估计概率）",
          "$\\therefore \\dfrac{5}{4+5+x}=\\dfrac{1}{4}$（概率公式）"
        ],
        "why": "注意频率稳定值对应的是白球占“全部球”的比例，分母必须包含红球、白球和黑球三种球。"
      },
      {
        "title": "解分式方程并检验",
        "work": [
          "方程两边同乘 $4(9+x)$，得 $9+x=5\\times 4$",
          "计算右边得 $9+x=20$",
          "移项得 $x=20-9$",
          "$\\therefore x=11$（经检验 $9+11=20\\neq 0$，符合题意）"
        ],
        "why": "解完分式方程后检验分母不为 $0$ 且结果为正整数，确保符合实际意义。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore x=11$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "若黑球有 $10$ 个，总球数为 $19$ 个，白球概率为 $\\dfrac{5}{19}\\approx 26.3\\%$，解方程减法算错易选此项。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "总球数估计为 $5\\div 25\\%=20$ 个，减去 $4$ 个红球和 $5$ 个白球后黑球为 $11$ 个。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把红球个数误看成 $3$ 个或把 $20-9$ 误算成 $12$，验算 $\\dfrac{5}{4+5+12}=\\dfrac{5}{21}\\neq\\dfrac{1}{4}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "验算总球数 $4+5+13=22$ 个，白球概率 $\\dfrac{5}{22}\\approx 22.7\\%$，与 $25\\%$ 偏差较大。"
      }
    ],
    "pitfalls": [
      "算出总球数 $20$ 后只减去了白球数 $5$ 而忘记减红球数 $4$，或误把红球 $4$ 个当白球去列式 $\\dfrac{4}{9+x}=\\dfrac{1}{4}$。"
    ],
    "summary": "用频率估计概率求未知球数，先用“已知球数 $\\div$ 稳定频率”求出总球数，再减去其余颜色球数。"
  },
  "6": {
    "answer": "A",
    "knowledge": [
      {
        "name": "二次函数顶点式的性质与代入求值",
        "content": "二次函数 $y=a(x-h)^2+k$（$a>0$）开口向上，对称轴为直线 $x=h$，抛物线上的点离对称轴越远，纵坐标越大；当点的坐标具体给出时，也可直接代入解析式算出各纵坐标再比较。"
      }
    ],
    "keys": [
      {
        "q": "$(-3, y_1)$，$(0, y_2)$，$(1, y_3)$",
        "m": "三个点的横坐标都是具体整数，可以直接代入解析式精确算出纵坐标。",
        "at": [
          [
            1,
            "分别把 $x=-3$、$x=0$、$x=1$ 代入"
          ]
        ]
      },
      {
        "q": "$y=(x+2)^2$",
        "m": "把三个横坐标依次代入 $(x+2)^2$ 计算平方值即可。",
        "at": [
          [
            1,
            "$y=(x+2)^2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$y_1$，$y_2$，$y_3$ 的大小关系是",
        "m": "把算出的三个具体数值从大到小排列。"
      }
    ],
    "idea": "三个点的横坐标均为具体整数，直接分别代入 $y=(x+2)^2$ 求出 $y_1, y_2, y_3$ 的数值，再按从大到小排序即可。",
    "steps": [
      {
        "title": "分别代入横坐标求出 $y_1$、$y_2$、$y_3$",
        "work": [
          "分别把 $x=-3$、$x=0$、$x=1$ 代入 $y=(x+2)^2$：",
          "$y_1=(-3+2)^2=(-1)^2=1$",
          "$y_2=(0+2)^2=2^2=4$",
          "$y_3=(1+2)^2=3^2=9$"
        ],
        "why": "解析式已经不含未知参数，直接代入求值最稳妥，能彻底避免记错对称轴符号的失误。"
      },
      {
        "title": "比较三个数值的大小并排序",
        "work": [
          "$\\because 9>4>1$",
          "$\\therefore y_3>y_2>y_1$（有理数大小比较）"
        ],
        "why": "选项均为由大到小排列，排好后逐字对照下标即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore y_3>y_2>y_1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "由 $y_1=1$、$y_2=4$、$y_3=9$，按从大到小排列得 $y_3>y_2>y_1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "误把对称轴 $x=-2$ 当成了 $x=2$，算得 $(-3)$ 离 $2$ 最远而把 $y_1$ 排在了最大。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把开口方向看反或者把从小到大与从大到小弄反，顺序完全颠倒成了 $y_1>y_2>y_3$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "比较 $(-3)$ 与 $0$ 到对称轴的距离时算错，误以为 $y_1>y_2$ 而排成了 $y_3>y_1>y_2$。"
      }
    ],
    "check": "也可用对称性验证：抛物线开口向上，对称轴为直线 $x=-2$。三点到对称轴的距离分别为 $|-3-(-2)|=1$、$|0-(-2)|=2$、$|1-(-2)|=3$，因为 $3>2>1$ 且开口向上，离对称轴越远纵坐标越大，故 $y_3>y_2>y_1$。",
    "pitfalls": [
      "看到 $y=(x+2)^2$ 把对称轴误记成 $x=2$（正确应是 $x=-2$），导致用距离法判断大小时全部排错。"
    ],
    "summary": "比较不含参数的二次函数值大小，优先直接代入计算，再用“开口方向 + 到对称轴距离”复核。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "相似三角形的判定定理",
        "content": "判定两个三角形相似的常用方法有：① 两角分别相等（AA）；② 两边成比例且夹角相等（SAS）；③ 三边成比例（SSS）。注意“两边成比例且其中一边的对角相等（SSA）”不能判定两个三角形相似。"
      }
    ],
    "keys": [
      {
        "q": "点 $P$ 在 $\\triangle ABC$ 的边 $AC$ 上",
        "m": "点 $P$ 在线段 $AC$ 上，使 $\\triangle ABP$ 与 $\\triangle ACB$ 天然拥有公共角 $\\angle A$。",
        "at": [
          [
            1,
            "已有公共角 $\\angle A=\\angle A$"
          ]
        ]
      },
      {
        "q": "仍不能判定 $\\triangle ABP\\sim\\triangle ACB$",
        "m": "注意审题是选“不能判定”的错误条件，只需配出 AA 或 SAS 的都是可以判定的。",
        "at": [
          [
            2,
            "$\\angle A$ 不是这两组对应边的夹角"
          ]
        ]
      },
      {
        "goal": true,
        "q": "仍不能判定 $\\triangle ABP\\sim\\triangle ACB$ 的是",
        "m": "逐项对照公共角 $\\angle A$ 的位置，找出属于 SSA 的那一项。"
      }
    ],
    "idea": "先找两个三角形已经具备的公共角 $\\angle A$，再看每个选项补充的条件能否和 $\\angle A$ 组成“两角相等（AA）”或“两边成比例且夹角为 $\\angle A$（SAS）”，识别出属于 SSA 的无效条件。",
    "steps": [
      {
        "title": "找出已知条件并写出对应顶点关系",
        "work": [
          "在 $\\triangle ABP$ 和 $\\triangle ACB$ 中，对应顶点为 $A\\leftrightarrow A$、$B\\leftrightarrow C$、$P\\leftrightarrow B$",
          "$\\because$ 点 $P$ 在边 $AC$ 上，$\\therefore \\triangle ABP$ 与 $\\triangle ACB$ 已有公共角 $\\angle A=\\angle A$",
          "故只需再补充一组对应角相等（AA），或夹公共角 $\\angle A$ 的两边 $AB, AP$ 与 $AC, AB$ 对应成比例（SAS）即可判定相似"
        ],
        "why": "先明确夹公共角 $\\angle A$ 的两组边是谁，检验比例式选项时就不会被“SSA”迷惑。"
      },
      {
        "title": "逐项检验四个补充条件是否构成有效判定",
        "work": [
          "若添加 $\\angle 1=\\angle C$（即 $\\angle ABP=\\angle C$），结合 $\\angle A=\\angle A$，满足两角分别相等（AA），能判定 $\\triangle ABP\\sim\\triangle ACB$",
          "若添加 $\\angle 2=\\angle ABC$（即 $\\angle APB=\\angle ABC$），结合 $\\angle A=\\angle A$，满足两角分别相等（AA），能判定 $\\triangle ABP\\sim\\triangle ACB$",
          "若添加 $\\dfrac{AB}{AC}=\\dfrac{AP}{AB}$，其中 $AB, AP$ 夹 $\\angle A$，$AC, AB$ 也夹 $\\angle A$，满足两边成比例且夹角相等（SAS），能判定 $\\triangle ABP\\sim\\triangle ACB$",
          "若添加 $\\dfrac{AB}{AC}=\\dfrac{BP}{BC}$，其中 $BP$ 与 $BC$ 是公共角 $\\angle A$ 的对边，$\\angle A$ 不是这两组对应边的夹角，属于边边角（SSA）",
          "$\\therefore$ 添加 $\\dfrac{AB}{AC}=\\dfrac{BP}{BC}$ 仍不能判定 $\\triangle ABP\\sim\\triangle ACB$（相似三角形判定定理）"
        ],
        "why": "边边角（SSA）情况下，以 $B$ 为圆心、$BP$ 为半径画弧可能与 $AC$ 有两个交点，无法唯一确定三角形形状。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "添加 $\\dfrac{AB}{AC}=\\dfrac{BP}{BC}$ 仍不能判定 $\\triangle ABP\\sim\\triangle ACB$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "添加 $\\angle 1=\\angle C$ 后与公共角 $\\angle A$ 构成两角分别相等（AA），可以判定 $\\triangle ABP\\sim\\triangle ACB$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "条件 $\\dfrac{AB}{AC}=\\dfrac{BP}{BC}$ 中公共角 $\\angle A$ 不是所给两边的夹角（属于 SSA），无法判定两三角形相似。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "添加 $\\angle 2=\\angle ABC$ 后与公共角 $\\angle A$ 构成两角分别相等（AA），可以判定 $\\triangle ABP\\sim\\triangle ACB$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "条件 $\\dfrac{AB}{AC}=\\dfrac{AP}{AB}$ 恰好是夹公共角 $\\angle A$ 的两边对应成比例（SAS），可以判定两三角形相似。"
      }
    ],
    "pitfalls": [
      "看到比例式 $\\dfrac{AB}{AC}=\\dfrac{BP}{BC}$ 字母顺序能对上，就忘记核对相等的角 $\\angle A$ 是否夹在这两条边中间。",
      "审题漏看“仍不能判定”中的“不能”二字，把第一个能判定的选项 A 当成答案。"
    ],
    "summary": "含公共角的“母子型”相似判定，角条件找 AA，边条件必须核对公共角是不是两条比例边的夹角（SAS）。"
  },
  "8": {
    "answer": "B",
    "knowledge": [
      {
        "name": "二次函数图象与系数 $a,b,c$ 的关系",
        "content": "① 开口向上 $a>0$，开口向下 $a<0$；② 与 $y$ 轴交点为 $(0,c)$，在正半轴则 $c>0$；③ 对称轴 $x=-\\dfrac{b}{2a}$ 在 $y$ 轴右侧时 $a,b$ 异号（左同右异）；④ 与 $x$ 轴有两个不同交点则判别式 $\\Delta=b^2-4ac>0$；⑤ $a+b+c$ 即 $x=1$ 时的函数值。"
      }
    ],
    "keys": [
      {
        "q": "图象如图所示",
        "m": "从图中读出五条信息：开口向上、与 $y$ 轴交于正半轴、对称轴在 $y$ 轴右侧、与 $x$ 轴有两个交点、$x=1$ 时图象在 $x$ 轴上方。",
        "at": [
          [
            1,
            "抛物线开口向上"
          ],
          [
            2,
            "抛物线与 $x$ 轴有两个不同交点"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列说法正确的是",
        "m": "依次判断 $ac$、$b$、$b^2-4ac$、$a+b+c$ 的正负号，找出唯一正确的结论。"
      }
    ],
    "idea": "先由抛物线开口方向、与 $y$ 轴交点位置和对称轴位置定出 $a, b, c$ 各自的符号，再由 $x$ 轴交点个数和 $x=1$ 处的高度判断其余选项。",
    "steps": [
      {
        "title": "由图象确定系数 $a$、$b$、$c$ 的正负号",
        "work": [
          "$\\because$ 抛物线开口向上，$\\therefore a>0$（二次项系数决定开口方向）",
          "$\\because$ 抛物线与 $y$ 轴交于正半轴，$\\therefore c>0$（常数项为 $y$ 轴截距）",
          "$\\because$ 抛物线对称轴 $x=-\\dfrac{b}{2a}$ 位于 $y$ 轴右侧，$\\therefore -\\dfrac{b}{2a}>0$",
          "结合 $a>0$，两边同乘 $-2a$（负数，不等号反向），得 $b<0$"
        ],
        "why": "先把最基本的三个系数 $a, b, c$ 的符号定稳，就能直接检验选项 A 和选项 B。"
      },
      {
        "title": "检验判别式与特殊点 $x=1$ 处的函数值符号",
        "work": [
          "$\\because a>0$ 且 $c>0$，$\\therefore ac>0$，故选项 A 的 $ac<0$ 错误",
          "$\\because$ 抛物线与 $x$ 轴有两个不同交点，$\\therefore$ 判别式 $b^2-4ac>0$，故选项 C 错误",
          "$\\because$ 当 $x=1$ 时，图象上对应点位于 $x$ 轴上方，$\\therefore y=a\\times 1^2+b\\times 1+c=a+b+c>0$，故选项 D 错误",
          "$\\therefore$ 只有选项 B 的 $b<0$ 正确（二次函数图象与系数的关系）"
        ],
        "why": "看到 $a+b+c$ 立刻对应 $x=1$ 时的纵坐标，不要去硬算 $a,b,c$ 的具体值。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "只有选项 B 的 $b<0$ 正确"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "由开口向上得 $a>0$，由与 $y$ 轴正半轴相交得 $c>0$，两者同正故 $ac>0$ 而非 $ac<0$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "对称轴 $x=-\\dfrac{b}{2a}>0$ 且 $a>0$，由“左同右异”推出 $b<0$，判断完全正确。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "抛物线与 $x$ 轴有两个不同的交点，说明方程 $ax^2+bx+c=0$ 有两个不等实根，故 $b^2-4ac>0$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "在图上找到 $x=1$ 对应的点，它位于 $x$ 轴上方，说明纵坐标 $a+b+c>0$ 而非小于 $0$。"
      }
    ],
    "pitfalls": [
      "背错对称轴“左同右异”口诀，误以为对称轴在右侧就是 $b>0$。",
      "忘记 $b^2-4ac$ 对应的是与 $x$ 轴的交点个数，把顶点在 $x$ 轴下方误当成判别式小于 $0$。"
    ],
    "summary": "读二次函数图象记准五招：开口定 $a$、截距定 $c$、对称轴“左同右异”定 $b$、$x$ 轴交点定 $\\Delta$、代 $x=\\pm 1$ 定 $a\\pm b+c$。"
  },
  "9": {
    "answer": "C",
    "knowledge": [
      {
        "name": "网格相对坐标与反比例函数系数 $k$",
        "content": "在网格坐标系中，即使原点和 $y$ 轴被遮挡，只要知道一点坐标并数出另一点相对它的左右、上下平移格数，就能用同一字母表示两点坐标，再利用反比例函数上各点满足 $x_1 y_1 = x_2 y_2 = k$ 列出方程。"
      }
    ],
    "keys": [
      {
        "q": "边长为 $1$ 的正方形网格",
        "m": "每向左移动 $1$ 格横坐标减 $1$，每向下移动 $1$ 格纵坐标减 $1$。",
        "at": [
          [
            1,
            "点 $N$ 在点 $M$ 向左 $2$ 格、向下 $1$ 格处"
          ]
        ]
      },
      {
        "q": "设点 $M$ 的坐标为 $(m, -1)$",
        "m": "以点 $M(m, -1)$ 为基准，就能把点 $N$ 的坐标也用含 $m$ 的式子表示出来。",
        "at": [
          [
            1,
            "得 $N(m-2, -2)$"
          ]
        ]
      },
      {
        "q": "$y=\\dfrac{k}{x}\\,(k\\neq 0,\\,x>0)$",
        "m": "点 $M$ 与点 $N$ 都在同一支双曲线上，它们的横纵坐标乘积都等于 $k$。",
        "at": [
          [
            2,
            "可得 $m\\times(-1)=(m-2)\\times(-2)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $k=$",
        "m": "先解方程求出 $m$，再代入 $k=m\\times(-1)$ 算出 $k$。"
      }
    ],
    "idea": "数出网格中点 $N$ 相对于点 $M(m, -1)$ 的平移格数写出 $N(m-2, -2)$，再利用两点都在 $y=\\dfrac{k}{x}$ 上满足 $xy=k$ 列方程先求 $m$ 再求 $k$。",
    "steps": [
      {
        "title": "由网格相对位置用 $m$ 表示点 $N$ 的坐标",
        "work": [
          "观察网格图，从格点 $M$ 出发向左数 $2$ 格、向下数 $1$ 格恰好到达格点 $N$",
          "$\\because$ 网格边长为 $1$，且点 $N$ 在点 $M$ 向左 $2$ 格、向下 $1$ 格处",
          "$\\therefore$ 由 $M(m, -1)$ 得 $N(m-2, -2)$（平面直角坐标系中点的平移规律）"
        ],
        "why": "虽然 $y$ 轴被撕掉了，但两点之间的水平距离和竖直距离可以直接在完整网格里数出来。"
      },
      {
        "title": "利用 $xy=k$ 列方程解出 $m$ 和 $k$",
        "work": [
          "$\\because$ 点 $M(m, -1)$ 和点 $N(m-2, -2)$ 都在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
          "$\\therefore$ 两点横、纵坐标的乘积相等，可得 $m\\times(-1)=(m-2)\\times(-2)$（反比例函数坐标乘积为定值 $k$）",
          "去括号得 $-m=-2m+4$",
          "移项合并得 $m=4$",
          "把 $m=4$ 代入 $k=m\\times(-1)$，得 $k=4\\times(-1)=-4$"
        ],
        "why": "用同一常数 $k$ 搭建等量关系，先消掉未知的 $k$ 解出 $m$，再回代就能立刻算出 $k$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "得 $k=4\\times(-1)=-4$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "若 $k=-2$，则 $M(2, -1)$，$N(0, -2)$ 落在 $y$ 轴上，不满足反比例函数 $x>0$ 的条件。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把点 $N$ 相对 $M$ 的水平格数误数成 $1$ 格得 $N(m-1,-2)$，会错解出 $m=2$ 或计算失误选此项。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $M(4,-1)$ 和 $N(2,-2)$ 均满足 $xy=-4$，且 $x>0$，确认 $k=-4$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $k=-5$，则 $M(5,-1)$，$N(3,-2)$ 的乘积为 $-6\\neq -5$，两点不在同一双曲线上。"
      }
    ],
    "check": "把 $m=4$ 代回检验：$M(4, -1)$ 满足 $4\\times(-1)=-4$，$N(2, -2)$ 满足 $2\\times(-2)=-4$，两点横坐标都满足 $x>0$，纵坐标都在 $x$ 轴下方，与原图完全吻合。",
    "pitfalls": [
      "去括号时漏掉负号，把 $(m-2)\\times(-2)$ 误写成 $-2m-4$，解出 $m=-4$ 与 $x>0$ 矛盾。",
      "数格数时数错点 $M$ 到点 $N$ 的横向间隔（是 $2$ 格而不是 $1$ 格或 $3$ 格）。"
    ],
    "summary": "坐标系缺轴但给出网格与一点字母坐标时，用平移写出另一点坐标，再靠函数性质列方程求解。"
  },
  "10": {
    "answer": "B",
    "knowledge": [
      {
        "name": "抛物线上两点的对称性与函数值大小判定",
        "content": "抛物线 $y=ax^2+bx+c$（$a<0$）开口向下，对称轴为直线 $x=t$。对图象上任意两点 $A(x_1, y_1)$、$B(x_2, y_2)$（$x_1>x_2$），有 $y_1-y_2=a(x_1-x_2)(x_1+x_2-2t)$，因此 $y_1<y_2$ 等价于两点的中点在对称轴右侧，即 $\\dfrac{x_1+x_2}{2}>t$（严格大于，不能取等）。"
      }
    ],
    "keys": [
      {
        "q": "经过 $(-1, 1)$，$(m, 1)$ 两点，且 $m>-1$",
        "m": "纵坐标相同的两个不同点关于对称轴对称，立刻得出对称轴为直线 $x=\\dfrac{m-1}{2}$。",
        "at": [
          [
            1,
            "对称轴为直线 $x=\\dfrac{-1+m}{2}=\\dfrac{m-1}{2}$"
          ],
          [
            3,
            "结合题中已知 $m>-1$"
          ]
        ]
      },
      {
        "q": "$a<0$",
        "m": "抛物线开口向下，点离对称轴越远，纵坐标越小。",
        "at": [
          [
            2,
            "由 $a<0$ 且 $x_1-x_2>0$"
          ]
        ]
      },
      {
        "q": "当 $x_1+x_2\\ge -\\dfrac{1}{2}$ 且 $x_1>x_2$ 时，总有 $y_1<y_2$",
        "m": "两点的中点满足 $\\dfrac{x_1+x_2}{2}\\ge -\\dfrac{1}{4}$，要让 $y_1<y_2$ 严格恒成立，对称轴必须严格小于 $-\\dfrac{1}{4}$。",
        "at": [
          [
            2,
            "转化为中点范围 $\\dfrac{x_1+x_2}{2}\\ge -\\dfrac{1}{4}$"
          ],
          [
            3,
            "当 $x_1+x_2=-\\dfrac{1}{2}$ 时会有 $y_1=y_2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的取值范围是",
        "m": "解严格不等式 $\\dfrac{m-1}{2}<-\\dfrac{1}{4}$，再与 $m>-1$ 取交集。"
      }
    ],
    "idea": "先由纵坐标相等的两点算出对称轴 $x=\\dfrac{m-1}{2}$，再把“$a<0$ 且 $x_1>x_2$ 时 $y_1<y_2$”等价转化为“两点中点严格位于对称轴右侧”，最后重点验证边界值 $m=\\dfrac{1}{2}$ 能否取到。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 212\" role=\"img\" aria-label=\"第10题图解：开口向下的抛物线对称轴必须严格位于-1/4左侧\"><rect width=\"380\" height=\"212\" fill=\"#ffffff\"/><line x1=\"35.0\" y1=\"165.0\" x2=\"355.0\" y2=\"165.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"355.0,165.0 348.6,167.9 348.6,162.1\" fill=\"#1f2937\"/><line x1=\"210.0\" y1=\"198.0\" x2=\"210.0\" y2=\"18.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"210.0,18.0 212.9,24.4 207.1,24.4\" fill=\"#1f2937\"/><path d=\"M 92.2 207.7 L 95.9 199.3 L 99.6 191.1 L 103.4 183.4 L 107.1 175.9 L 110.8 168.8 L 114.5 162.1 L 118.2 155.7 L 122.0 149.7 L 125.7 144.0 L 129.4 138.6 L 133.1 133.6 L 136.8 128.9 L 140.6 124.6 L 144.3 120.6 L 148.0 117.0 L 151.7 113.7 L 155.4 110.8 L 159.2 108.2 L 162.9 105.9 L 166.6 104.0 L 170.3 102.5 L 174.0 101.3 L 177.8 100.4 L 181.5 99.9 L 185.2 99.7 L 188.9 99.9 L 192.6 100.4 L 196.4 101.3 L 200.1 102.5 L 203.8 104.0 L 207.5 105.9 L 211.2 108.2 L 215.0 110.8 L 218.7 113.7 L 222.4 117.0 L 226.1 120.6 L 229.8 124.6 L 233.6 128.9 L 237.3 133.6 L 241.0 138.6 L 244.7 144.0 L 248.4 149.7 L 252.2 155.7 L 255.9 162.1 L 259.6 168.8 L 263.3 175.9 L 267.0 183.4 L 270.8 191.1 L 274.5 199.3 L 278.2 207.7 L 281.9 216.5 L 285.6 225.7 L 289.4 235.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"185.2\" y1=\"28\" x2=\"185.2\" y2=\"192\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"194.5\" y1=\"28\" x2=\"194.5\" y2=\"192\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><line x1=\"148.0\" y1=\"117.0\" x2=\"222.4\" y2=\"117.0\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/><circle cx=\"148.0\" cy=\"117.0\" r=\"3.2\" fill=\"#16a34a\"/><circle cx=\"222.4\" cy=\"117.0\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"350.0\" y=\"181.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"218.0\" y=\"26.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"216.0\" y=\"181.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"94.0\" y=\"111.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#16a34a\">(-1, 1)</text><text x=\"229.4\" y=\"111.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#16a34a\">(m, 1)</text><text x=\"177.2\" y=\"42.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"end\">对称轴 x=(m-1)/2</text><text x=\"202.5\" y=\"56.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#2563eb\">中点下界 x=-1/4</text></svg>",
        "caption": "开口向下的抛物线对称轴（红虚线）必须严格位于中点下界 $x=-\\dfrac{1}{4}$（蓝虚线）的左侧",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线：抛物线对称轴 $x=\\dfrac{m-1}{2}$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝虚线：两点中点的下界 $x=-\\dfrac{1}{4}$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "绿虚线：等高点 $(-1,1)$ 与 $(m,1)$ 所在水平线"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "利用等高对称点求出抛物线的对称轴",
        "work": [
          "$\\because$ 抛物线经过 $(-1, 1)$ 与 $(m, 1)$ 两点，且 $m>-1$，说明这是纵坐标相等的两个不同点",
          "$\\therefore$ 抛物线的对称轴为直线 $x=\\dfrac{-1+m}{2}=\\dfrac{m-1}{2}$（抛物线的轴对称性）",
          "记 $t=\\dfrac{m-1}{2}$，则 $-\\dfrac{b}{2a}=t$，即 $b=-2at$"
        ],
        "why": "纵坐标相同的两个不同点关于对称轴对称，它们的横坐标平均值就是对称轴。"
      },
      {
        "title": "把“总有 $y_1<y_2$”转化为中点与对称轴的不等关系",
        "work": [
          "将 $A(x_1, y_1)$、$B(x_2, y_2)$ 代入抛物线作差：",
          "$y_1-y_2=(ax_1^2+bx_1+c)-(ax_2^2+bx_2+c)=a(x_1-x_2)(x_1+x_2)+b(x_1-x_2)$",
          "把 $b=-2at$ 代入并提公因式，得 $y_1-y_2=a(x_1-x_2)(x_1+x_2-2t)$",
          "由 $a<0$ 且 $x_1-x_2>0$，知 $a(x_1-x_2)<0$",
          "$\\therefore y_1<y_2$ 等价于 $x_1+x_2-2t>0$，即 $\\dfrac{x_1+x_2}{2}>t$（不等式两边同除负数不等号反向）",
          "条件 $x_1+x_2\\ge -\\dfrac{1}{2}$ 转化为中点范围 $\\dfrac{x_1+x_2}{2}\\ge -\\dfrac{1}{4}$"
        ],
        "why": "用作差因式分解把 $y_1<y_2$ 变成纯代数不等式，就能看得清清楚楚哪里是严格大于、哪里能取等。"
      },
      {
        "title": "解出 $m$ 的范围并严格检验边界等号",
        "work": [
          "要使所有满足 $\\dfrac{x_1+x_2}{2}\\ge -\\dfrac{1}{4}$ 的点对都满足 $\\dfrac{x_1+x_2}{2}>t$，必须要求 $t<-\\dfrac{1}{4}$",
          "检验等号：若 $t=-\\dfrac{1}{4}$，则当 $x_1+x_2=-\\dfrac{1}{2}$ 时会有 $y_1=y_2$（例如取 $x_1=0, x_2=-\\dfrac{1}{2}$），不满足 $y_1<y_2$，故不能取等",
          "代入 $t=\\dfrac{m-1}{2}<-\\dfrac{1}{4}$，两边同乘 $2$ 得 $m-1<-\\dfrac{1}{2}$，解得 $m<\\dfrac{1}{2}$",
          "结合题中已知 $m>-1$，$\\therefore -1<m<\\dfrac{1}{2}$（不等式组取交集）"
        ],
        "why": "本题最大的陷阱就是能否取等号，专门带入一个边界反例检验，就能百分之百避开选项 A。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore -1<m<\\dfrac{1}{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "误认为边界 $m=\\dfrac{1}{2}$ 可以取等，但当 $m=\\dfrac{1}{2}$ 时对称轴为 $-\\dfrac{1}{4}$，取 $x_1=0, x_2=-\\dfrac{1}{2}$ 得 $y_1=y_2$，与 $y_1<y_2$ 矛盾。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "对称轴 $\\dfrac{m-1}{2}$ 必须严格小于 $-\\dfrac{1}{4}$，解得 $m<\\dfrac{1}{2}$，结合 $m>-1$ 得 $-1<m<\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把开口向下（$a<0$）错当成开口向上（$a>0$），导致不等号方向完全写反，且错含等号。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把 $a<0$ 时的不等号方向搞反，误认为对称轴应在 $-\\dfrac{1}{4}$ 的右侧，得出 $m>\\dfrac{1}{2}$。"
      }
    ],
    "pitfalls": [
      "看到 $x_1+x_2\\ge -\\dfrac{1}{2}$ 带等号就想当然给结论也加上等号，错选 A（$-1<m\\le\\dfrac{1}{2}$）。记住：结论是严格不等式 $y_1<y_2$ 时，边界取等会让 $y_1=y_2$，必须剔除。",
      "忽略 $a<0$ 的符号条件，照搬开口向上时的结论把不等号方向写反。"
    ],
    "summary": "抛物线比较任意两点 $y_1, y_2$ 大小，牢记 $y_1-y_2=a(x_1-x_2)(x_1+x_2-2t)$，并务必代入边界值检验等号。"
  },
  "11": {
    "answer": "6（答案不唯一，大于 5 的任意实数均可）",
    "knowledge": [
      {
        "name": "点与圆的位置关系",
        "content": "设 $\\odot O$ 的半径为 $r$，点 $P$ 到圆心 $O$ 的距离为 $d$（即线段 $OP$ 的长）：点 $P$ 在圆外 $\\Leftrightarrow d>r$；点 $P$ 在圆上 $\\Leftrightarrow d=r$；点 $P$ 在圆内 $\\Leftrightarrow d<r$。"
      }
    ],
    "keys": [
      {
        "q": "$\\odot O$ 的半径为 $5$",
        "m": "给出半径 $r=5$。",
        "at": [
          [
            1,
            "已知 $\\odot O$ 的半径 $r=5$"
          ]
        ]
      },
      {
        "q": "点 $P$ 是 $\\odot O$ 外一点",
        "m": "点在圆外意味着点到圆心的距离严格大于半径。",
        "at": [
          [
            1,
            "点 $P$ 在 $\\odot O$ 外等价于 $OP>r$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$OP$ 的长度可以是",
        "m": "在大于 $5$ 的数中任选一个简洁的正数作答即可。"
      }
    ],
    "idea": "根据点在圆外等价于点到圆心的距离大于圆的半径，确定 $OP>5$，再任取一个大于 $5$ 的数（如 $6$）作答。",
    "steps": [
      {
        "title": "由点与圆的位置关系确定 $OP$ 的取值范围",
        "work": [
          "已知 $\\odot O$ 的半径 $r=5$",
          "$\\because$ 点 $P$ 在 $\\odot O$ 外等价于 $OP>r$（点与圆的位置关系判定）",
          "$\\therefore OP>5$"
        ],
        "why": "点在圆外时不能取等号，$OP=5$ 对应的是点在圆上。"
      },
      {
        "title": "写出一个满足条件的具体数值",
        "work": [
          "因为 $6>5$，满足点 $P$ 在 $\\odot O$ 外的条件",
          "$\\therefore OP$ 的长度可以是 $6$（答案不唯一，大于 $5$ 的任意实数均可）"
        ],
        "why": "开放性填空题选择最简单的整数（如 $6$）既规范又不易写错。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore OP$ 的长度可以是 $6$"
    ],
    "pitfalls": [
      "误把点在圆外当成 $OP\\ge 5$ 而填 $5$（$OP=5$ 时点 $P$ 在圆上而非圆外）。",
      "审题粗心把“圆外”看成“圆内”而填了小于 $5$ 的数。"
    ],
    "summary": "点与圆的位置关系直接拿 $OP$ 与半径 $r$ 比大小：圆外严格大于、圆上等于、圆内严格小于。"
  },
  "12": {
    "answer": "30",
    "knowledge": [
      {
        "name": "特殊锐角的三角函数值",
        "content": "熟记 $30^\\circ, 45^\\circ, 60^\\circ$ 的余弦值：$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle A$ 是锐角",
        "m": "锐角在 $0^\\circ$ 到 $90^\\circ$ 之间，每一个余弦值都唯一对应一个锐角。",
        "at": [
          [
            2,
            "结合 $\\angle A$ 是锐角"
          ]
        ]
      },
      {
        "q": "$\\cos A=\\dfrac{\\sqrt{3}}{2}$",
        "m": "对照特殊角余弦表找到余弦值等于 $\\dfrac{\\sqrt{3}}{2}$ 的特殊角。",
        "at": [
          [
            1,
            "$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $\\angle A=$",
        "m": "注意横线后面已经印了“度”字，横线上只填数字 $30$。"
      }
    ],
    "idea": "对照特殊角的余弦值表找出余弦等于 $\\dfrac{\\sqrt{3}}{2}$ 的锐角为 $30^\\circ$，再注意题干横线后自带“度”字，只填数值 $30$。",
    "steps": [
      {
        "title": "对照特殊角余弦值确定角度",
        "work": [
          "回忆特殊锐角的余弦值：$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$",
          "已知 $\\cos A=\\dfrac{\\sqrt{3}}{2}$"
        ],
        "why": "余弦值随锐角增大而减小，记住 $\\dfrac{\\sqrt{3}}{2}, \\dfrac{\\sqrt{2}}{2}, \\dfrac{1}{2}$ 依次对应 $30^\\circ, 45^\\circ, 60^\\circ$ 就不会和正弦搞混。"
      },
      {
        "title": "写出最终规范答案",
        "work": [
          "结合 $\\angle A$ 是锐角，得 $\\angle A=30^\\circ$（特殊角的三角函数值）",
          "因题干横线后已有单位“度”，故横线上应填 $30$"
        ],
        "why": "避免重复写单位写成“$30^\\circ$ 度”。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "故横线上应填 $30$"
    ],
    "pitfalls": [
      "把正弦和余弦记串了：$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$，而 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，错填成 $60$。",
      "横线后已有“度”字却仍填 $30^\\circ$，造成单位重复。"
    ],
    "summary": "记牢“正弦增、余弦减”规律，区分 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$ 与 $\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$，并留意填空横线后是否自带单位。"
  },
  "13": {
    "answer": "10",
    "knowledge": [
      {
        "name": "位似图形的性质",
        "content": "位似图形一定是相似图形。若两个多边形以点 $O$ 为位似中心，则位似比（即相似比）等于对应顶点到位似中心距离的比 $OA:OD$，且周长比等于相似比，面积比等于相似比的平方。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle ABC$ 与 $\\triangle DEF$ 位似，点 $O$ 为位似中心",
        "m": "说明 $\\triangle ABC\\sim\\triangle DEF$，且相似比等于对应顶点到中心 $O$ 的距离比 $OA:OD$。",
        "at": [
          [
            1,
            "$\\therefore \\triangle ABC\\sim\\triangle DEF$，且相似比为 $OA:OD$"
          ]
        ]
      },
      {
        "q": "$OA:OD=1:2$",
        "m": "给出两个三角形的相似比为 $1:2$，故周长比也为 $1:2$。",
        "at": [
          [
            1,
            "相似比 $k=\\dfrac{OA}{OD}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 的周长为 $5$",
        "m": "已知小三角形周长为 $5$，按 $1:2$ 的比值可算出大三角形周长。",
        "at": [
          [
            2,
            "代入 $\\triangle ABC$ 的周长为 $5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle DEF$ 的周长为",
        "m": "用相似图形周长比等于相似比求出结果。"
      }
    ],
    "idea": "先由位似中心 $O$ 和 $OA:OD=1:2$ 确定 $\\triangle ABC$ 与 $\\triangle DEF$ 的相似比为 $1:2$，再由相似三角形周长比等于相似比直接求出 $\\triangle DEF$ 的周长。",
    "steps": [
      {
        "title": "由位似中心与距离比确定相似比",
        "work": [
          "$\\because \\triangle ABC$ 与 $\\triangle DEF$ 位似，点 $O$ 为位似中心",
          "$\\therefore \\triangle ABC\\sim\\triangle DEF$，且相似比为 $OA:OD$（位似图形的定义与性质）",
          "已知 $OA:OD=1:2$，即相似比 $k=\\dfrac{OA}{OD}=\\dfrac{1}{2}$"
        ],
        "why": "题目给的是 $OA:OD$ 而不是 $OA:AD$，直接就是位似比，不需要再用 $OA+AD$ 凑 $OD$。"
      },
      {
        "title": "利用周长比等于相似比计算 $\\triangle DEF$ 的周长",
        "work": [
          "$\\therefore \\dfrac{C_{\\triangle ABC}}{C_{\\triangle DEF}}=\\dfrac{OA}{OD}=\\dfrac{1}{2}$（相似三角形的周长比等于相似比）",
          "代入 $\\triangle ABC$ 的周长为 $5$，得 $\\dfrac{5}{C_{\\triangle DEF}}=\\dfrac{1}{2}$",
          "解得 $C_{\\triangle DEF}=5\\times 2=10$"
        ],
        "why": "周长是一维长度，按相似比直接放大 $2$ 倍，不要误平方成 $4$ 倍。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "解得 $C_{\\triangle DEF}=5\\times 2=10$"
    ],
    "pitfalls": [
      "把“周长比等于相似比”和“面积比等于相似比的平方”记混，误乘 $2^2=4$ 算成 $20$。",
      "审题时把 $OA:OD=1:2$ 误看成 $OA:AD=1:2$，误把相似比当成 $1:3$ 算成 $15$。"
    ],
    "summary": "位似求周长先看清给出的是 $OA:OD$ 还是 $OA:AD$，确定相似比后再按“周长比 $=$ 相似比”计算。"
  },
  "14": {
    "answer": "$\\dfrac{9}{2}$",
    "knowledge": [
      {
        "name": "反比例函数图象上点的坐标设参法",
        "content": "当双曲线 $y=\\dfrac{k}{x}$ 上两个动点的横坐标存在倍数关系时，设其中一点横坐标为 $a$，用含 $a$ 和 $k$ 的式子表示所有相关点坐标，列面积方程时辅助参数 $a$ 会自动约去，从而直接求出 $k$。"
      },
      {
        "name": "平行线截三角形相似（A 字型）",
        "content": "过点 $B$ 作 $x$ 轴的垂线后，与 $AC\\perp x$ 轴平行，立刻构造出 $\\triangle OCD\\sim\\triangle OEB$，把斜线段比 $OD:OB$ 转化为水平坐标比 $OC:OE$。"
      }
    ],
    "keys": [
      {
        "q": "$y=\\dfrac{k}{x}\\,(k>0,\\,x>0)$",
        "m": "点 $A$、$B$ 都在第一象限的双曲线上，横纵坐标均为正，设 $A\\left(a, \\dfrac{k}{a}\\right)$。",
        "at": [
          [
            1,
            "设点 $A$ 的坐标为 $\\left(a, \\dfrac{k}{a}\\right)\\,(a>0)$"
          ]
        ]
      },
      {
        "q": "$\\dfrac{OD}{BD}=\\dfrac{1}{2}$",
        "m": "点 $D$ 在线段 $OB$ 上，故 $\\dfrac{OD}{OB}=\\dfrac{1}{1+2}=\\dfrac{1}{3}$，由此可得点 $B$ 的横坐标是点 $A$ 的 $3$ 倍。",
        "at": [
          [
            1,
            "$\\therefore \\dfrac{OD}{OB}=\\dfrac{OD}{OD+BD}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "q": "$S_{\\triangle ABD}=4$",
        "m": "把 $AD$ 看作铅垂底边、点 $B$ 到直线 $AC$ 的水平距离看作高，列出关于 $k$ 的方程即可消掉 $a$。",
        "at": [
          [
            3,
            "代入 $S_{\\triangle ABD}=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $k$ 的值为",
        "m": "解由面积公式列出的一元一次方程，直接求得 $k$。"
      }
    ],
    "idea": "过点 $B$ 作 $BE\\perp x$ 轴于点 $E$（图中蓝虚线），由 $\\triangle OCD\\sim\\triangle OEB$ 和 $OD:OB=1:3$ 把点 $A, B, D$ 的坐标全用 $a, k$ 表示，再用铅垂底 $AD$ 与水平高 $CE$ 算出 $S_{\\triangle ABD}=\\dfrac{8}{9}k$，从而求出 $k$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 224\" role=\"img\" aria-label=\"第14题图解：作BE垂直x轴构造相似三角形OCD与OEB\"><rect width=\"330\" height=\"224\" fill=\"#ffffff\"/><polygon points=\"110.0,41.0 234.0,143.0 110.0,177.0\" fill=\"#e11d48\" fill-opacity=\"0.15\"/><polygon points=\"48.0,194.0 110.0,194.0 110.0,177.0\" fill=\"#2563eb\" fill-opacity=\"0.16\"/><line x1=\"18.0\" y1=\"194.0\" x2=\"290.0\" y2=\"194.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"290.0,194.0 283.6,196.9 283.6,191.1\" fill=\"#1f2937\"/><line x1=\"48.0\" y1=\"214.0\" x2=\"48.0\" y2=\"18.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"48.0,18.0 50.9,24.4 45.1,24.4\" fill=\"#1f2937\"/><path d=\"M 98.8 7.4 L 102.6 20.1 L 106.3 31.2 L 110.0 41.0 L 113.7 49.7 L 117.4 57.4 L 121.2 64.3 L 124.9 70.6 L 128.6 76.3 L 132.3 81.5 L 136.0 86.3 L 139.8 90.6 L 143.5 94.6 L 147.2 98.4 L 150.9 101.8 L 154.6 105.0 L 158.4 108.0 L 162.1 110.8 L 165.8 113.5 L 169.5 115.9 L 173.2 118.3 L 177.0 120.4 L 180.7 122.5 L 184.4 124.5 L 188.1 126.3 L 191.8 128.1 L 195.6 129.7 L 199.3 131.3 L 203.0 132.8 L 206.7 134.2 L 210.4 135.6 L 214.2 136.9 L 217.9 138.2 L 221.6 139.4 L 225.3 140.5 L 229.0 141.6 L 232.8 142.7 L 236.5 143.7 L 240.2 144.6 L 243.9 145.6 L 247.6 146.5 L 251.4 147.4 L 255.1 148.2 L 258.8 149.0 L 262.5 149.8 L 266.2 150.5 L 270.0 151.3 L 273.7 152.0 L 277.4 152.6 L 281.1 153.3 L 284.8 153.9 L 288.6 154.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"110.0\" y1=\"41.0\" x2=\"110.0\" y2=\"194.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"110.0\" y1=\"41.0\" x2=\"234.0\" y2=\"143.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"48.0\" y1=\"194.0\" x2=\"234.0\" y2=\"143.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"234.0\" y1=\"143.0\" x2=\"234.0\" y2=\"194.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"110.0\" y1=\"177.0\" x2=\"234.0\" y2=\"177.0\" stroke=\"#e11d48\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><polyline points=\"110.0,186.0 102.0,186.0 102.0,194.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"234.0,186.0 226.0,186.0 226.0,194.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><circle cx=\"110.0\" cy=\"41.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"234.0\" cy=\"143.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"110.0\" cy=\"177.0\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"284.0\" y=\"210.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"32.0\" y=\"26.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"33.0\" y=\"210.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"116.0\" y=\"37.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#1f2937\">A(a, k/a)</text><text x=\"240.0\" y=\"137.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#1f2937\">B(3a, k/3a)</text><text x=\"105.0\" y=\"212.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><text x=\"229.0\" y=\"212.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">E</text><text x=\"92.0\" y=\"175.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">D</text><text x=\"172.0\" y=\"172.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\">高 = 2a</text></svg>",
        "caption": "过 $B$ 作蓝虚线 $BE\\perp x$ 轴构造 $\\triangle OCD\\sim\\triangle OEB$，得 $OE=3OC=3a$，再求红底 $\\triangle ABD$ 面积",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝虚线 $BE\\perp x$ 轴与蓝底 $\\triangle OCD\\sim\\triangle OEB$（相似比 $1:3$）"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "红底 $\\triangle ABD$：底为竖直线段 $AD$，高为水平距离 $2a$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "作垂线构造相似三角形，用 $a, k$ 表示点 $A$、$B$ 的坐标",
        "work": [
          "设点 $A$ 的坐标为 $\\left(a, \\dfrac{k}{a}\\right)\\,(a>0)$，因为 $AC\\perp x$ 轴于点 $C$，所以 $C(a, 0)$，$OC=a$",
          "过点 $B$ 作 $BE\\perp x$ 轴于点 $E$（图中蓝色虚线），则 $AC\\parallel BE$",
          "$\\therefore \\triangle OCD\\sim\\triangle OEB$（平行于三角形一边的直线截其他两边，所得三角形与原三角形相似）",
          "$\\because \\dfrac{OD}{BD}=\\dfrac{1}{2}$，$\\therefore \\dfrac{OD}{OB}=\\dfrac{OD}{OD+BD}=\\dfrac{1}{3}$",
          "$\\therefore \\dfrac{OC}{OE}=\\dfrac{CD}{BE}=\\dfrac{OD}{OB}=\\dfrac{1}{3}$（相似三角形对应边成比例）",
          "由 $OC=a$ 得 $OE=3a$，因点 $B$ 在 $y=\\dfrac{k}{x}$ 图象上，故 $B\\left(3a, \\dfrac{k}{3a}\\right)$，即 $BE=\\dfrac{k}{3a}$"
        ],
        "why": "看到线段比 $\\dfrac{OD}{BD}=\\dfrac{1}{2}$ 和垂线 $AC\\perp x$ 轴，补作 $BE\\perp x$ 轴就能立刻把斜线上的比转换成横坐标和纵坐标的比。"
      },
      {
        "title": "求出点 $D$ 的纵坐标及竖直底边 $AD$ 的长度",
        "work": [
          "由 $\\dfrac{CD}{BE}=\\dfrac{1}{3}$ 和 $BE=\\dfrac{k}{3a}$，得 $CD=\\dfrac{1}{3}\\times\\dfrac{k}{3a}=\\dfrac{k}{9a}$",
          "因为 $AC=\\dfrac{k}{a}$ 且点 $D$ 在线段 $AC$ 上，所以 $AD=AC-CD=\\dfrac{k}{a}-\\dfrac{k}{9a}=\\dfrac{8k}{9a}$"
        ],
        "why": "千万别把 $CD$ 错算成 $\\dfrac{1}{3}AC$；$CD$ 对应相似三角形里的 $BE$，是 $BE$ 的 $\\dfrac{1}{3}$，也就是 $\\dfrac{k}{9a}$。"
      },
      {
        "title": "用铅垂底乘水平高列面积方程求出 $k$",
        "work": [
          "$\\triangle ABD$ 以竖直线段 $AD$ 为底时，点 $B$ 到直线 $AC$ 的距离为水平线段 $CE=OE-OC=3a-a=2a$",
          "$\\therefore S_{\\triangle ABD}=\\dfrac{1}{2}\\cdot AD\\cdot CE=\\dfrac{1}{2}\\times\\dfrac{8k}{9a}\\times 2a=\\dfrac{8}{9}k$（三角形面积公式）",
          "代入 $S_{\\triangle ABD}=4$，得 $\\dfrac{8}{9}k=4$",
          "两边同乘 $\\dfrac{9}{8}$，解得 $k=\\dfrac{9}{2}$"
        ],
        "why": "设而不求的辅助字母 $a$ 在乘积 $\\dfrac{8k}{9a}\\times 2a$ 中正好约去，直接解出 $k$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "解得 $k=\\dfrac{9}{2}$"
    ],
    "check": "也可用面积割补法检验：$S_{\\triangle OAC}=S_{\\triangle OBE}=\\dfrac{k}{2}$，由相似比 $1:3$ 得 $S_{\\triangle OCD}=\\dfrac{1}{9}S_{\\triangle OBE}=\\dfrac{k}{18}$，故 $S_{\\triangle OAD}=S_{\\triangle OAC}-S_{\\triangle OCD}=\\dfrac{k}{2}-\\dfrac{k}{18}=\\dfrac{4}{9}k$。又 $\\triangle OAD$ 与 $\\triangle ABD$ 等高且底之比 $OD:BD=1:2$，故 $S_{\\triangle ABD}=2S_{\\triangle OAD}=\\dfrac{8}{9}k=4\\Rightarrow k=\\dfrac{9}{2}$，两种方法结果一致。",
    "pitfalls": [
      "把 $\\dfrac{OD}{BD}=\\dfrac{1}{2}$ 误当成 $\\dfrac{OD}{OB}=\\dfrac{1}{2}$，导致横坐标错算成 $2a$、最终算出 $k=\\dfrac{16}{3}$。",
      "求 $CD$ 时误以为 $CD=\\dfrac{1}{3}AC=\\dfrac{k}{3a}$，忘记 $CD$ 是 $BE$ 的 $\\dfrac{1}{3}$ 而非 $AC$ 的 $\\dfrac{1}{3}$。"
    ],
    "summary": "反比例函数遇线段比例求 $k$，作轴的垂线用相似定横坐标倍数，设参表示点坐标后列面积方程消参求 $k$。"
  },
  "15": {
    "answer": "$\\dfrac{12}{13}$",
    "knowledge": [
      {
        "name": "图形翻折（轴对称）的性质",
        "content": "翻折前后的图形全等，对应边相等、对应角相等。本题中点 $B$ 翻折到 $M$，故 $EM=BE$ 且 $\\angle EMN=\\angle B=90^\\circ$。"
      },
      {
        "name": "“一线三垂直”相似模型",
        "content": "当直线上三个点处各有一个直角（如 $\\angle A=\\angle EMP=\\angle D=90^\\circ$）时，利用同角的余角相等立刻证得两个直角三角形相似（$\\triangle EAM\\sim\\triangle MDP$）。"
      }
    ],
    "keys": [
      {
        "q": "将四边形 $BEFC$ 沿着 $EF$ 翻折，使点 $B$ 的对应点 $M$ 落在边 $AD$ 上",
        "m": "翻折给出两个核心条件：$EM=BE$，以及 $\\angle EMP=\\angle B=90^\\circ$。",
        "at": [
          [
            1,
            "由翻折性质得 $EM=BE=3a-y$"
          ],
          [
            2,
            "由翻折得 $\\angle EMP=\\angle B=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$CP=2DP$",
        "m": "设 $DP=a$，则 $CP=2a$，正方形边长立刻定为 $3a$，避免出现分数系数。",
        "at": [
          [
            1,
            "设 $DP=a\\,(a>0)$，则 $CP=2a$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\dfrac{AE}{BE}=$",
        "m": "先由勾股定理用 $x$ 表示 $AE$，再借 $\\triangle EAM\\sim\\triangle MDP$ 求出 $x$，最后计算比值。"
      }
    ],
    "idea": "设 $DP=a$ 使正方形边长为 $3a$，设 $AM=x$、$AE=y$，在红底 $\\text{Rt}\\triangle EAM$ 中用勾股定理把 $y$ 表示成 $(3a-x)(3a+x)$ 的因式形式，再利用“一线三垂直”证红底 $\\triangle EAM$ 与蓝底 $\\triangle MDP$ 相似，约掉 $3a-x$ 直接求出 $x$，进而算出 $\\dfrac{AE}{BE}$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 236\" role=\"img\" aria-label=\"第15题图解：一线三垂直构造红底△EAM与蓝底△MDP相似\"><rect width=\"310\" height=\"236\" fill=\"#ffffff\"/><polygon points=\"54.0,119.5 54.0,36.0 88.8,36.0\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><polygon points=\"88.8,36.0 228.0,36.0 228.0,94.0\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><path d=\"M 54.0 119.5 L 54.0 210.0 L 228.0 210.0 L 228.0 154.3\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M 54.0 119.5 L 54.0 36.0 L 228.0 36.0 L 228.0 154.3\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M 54.0 119.5 L 88.8 36.0 L 249.4 102.9 L 228.0 154.3 L 54.0 119.5\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"54.0\" y1=\"119.5\" x2=\"88.8\" y2=\"36.0\" stroke=\"#e11d48\" stroke-width=\"2.0\"/><line x1=\"88.8\" y1=\"36.0\" x2=\"228.0\" y2=\"94.0\" stroke=\"#2563eb\" stroke-width=\"2.0\"/><polyline points=\"54.0,44.5 62.5,44.5 62.5,36.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><polyline points=\"219.5,36.0 219.5,44.5 228.0,44.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><polyline points=\"85.5,43.8 93.4,47.1 96.6,39.3\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><circle cx=\"88.8\" cy=\"36.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"228.0\" cy=\"94.0\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"38.0\" y=\"32.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"38.0\" y=\"225.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"234.0\" y=\"225.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"234.0\" y=\"32.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"37.0\" y=\"124.5\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"236.0\" y=\"162.3\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"84.8\" y=\"26.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"236.0\" y=\"89.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"256.4\" y=\"106.9\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"238.0\" y=\"69.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#2563eb\">1份</text><text x=\"242.0\" y=\"156.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#64748b\">2份</text></svg>",
        "caption": "翻折后 $\\angle A=\\angle EMP=\\angle D=90^\\circ$ 构成“一线三垂直”，红底 $\\triangle EAM\\sim$ 蓝底 $\\triangle MDP$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "红底 $\\text{Rt}\\triangle EAM$（其中 $EM=BE=3a-y$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底 $\\text{Rt}\\triangle MDP$（其中 $DP=a$，$DM=3a-x$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "绿直角标记：翻折所得 $\\angle EMP=\\angle B=90^\\circ$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "设正方形边长为 $3a$，在 $\\text{Rt}\\triangle EAM$ 中用勾股定理表示 $AE$",
        "work": [
          "因为 $CP=2DP$，设 $DP=a\\,(a>0)$，则 $CP=2a$，正方形边长 $AB=AD=CD=3a$",
          "设 $AM=x\\,(0<x<3a)$，$AE=y$，则 $DM=3a-x$，$BE=3a-y$",
          "由翻折性质得 $EM=BE=3a-y$（轴对称图形对应边相等）",
          "在 $\\text{Rt}\\triangle EAM$ 中，$\\angle A=90^\\circ$，由勾股定理得 $AE^2+AM^2=EM^2$",
          "即 $y^2+x^2=(3a-y)^2=9a^2-6ay+y^2$",
          "消去 $y^2$ 得 $6ay=9a^2-x^2$，故 $y=\\dfrac{9a^2-x^2}{6a}=\\dfrac{(3a-x)(3a+x)}{6a}$"
        ],
        "why": "把分子 $9a^2-x^2$ 用平方差公式因式分解成 $(3a-x)(3a+x)$，正好含有 $DM=3a-x$，下一步套相似比时会神奇地直接约掉。"
      },
      {
        "title": "利用“一线三垂直”证明 $\\triangle EAM\\sim\\triangle MDP$ 并求 $x$",
        "work": [
          "在正方形 $ABCD$ 中，$\\angle A=\\angle D=90^\\circ$，由翻折得 $\\angle EMP=\\angle B=90^\\circ$",
          "$\\therefore \\angle AME+\\angle DMP=180^\\circ-90^\\circ=90^\\circ$（平角的定义）",
          "在 $\\text{Rt}\\triangle EAM$ 中，$\\angle AME+\\angle AEM=90^\\circ$（直角三角形两锐角互余）",
          "$\\therefore \\angle AEM=\\angle DMP$（同角的余角相等）",
          "$\\therefore \\triangle EAM\\sim\\triangle MDP$（两角分别相等的两个三角形相似）",
          "$\\therefore \\dfrac{AE}{MD}=\\dfrac{AM}{DP}$（相似三角形对应边成比例）",
          "代入 $AE=\\dfrac{(3a-x)(3a+x)}{6a}$、$MD=3a-x$、$AM=x$、$DP=a$：",
          "$\\dfrac{3a+x}{6a}=\\dfrac{x}{a}$（因 $M$ 不与 $D$ 重合，$3a-x\\neq 0$，分子分母同除以 $3a-x$）",
          "两边同乘 $6a$ 得 $3a+x=6x$，移项得 $5x=3a$，解得 $x=\\dfrac{3}{5}a$"
        ],
        "why": "约掉公因式 $3a-x$ 后，原本看似复杂的二次方程瞬间降成一次方程 $3a+x=6x$。"
      },
      {
        "title": "回代求出 $AE$、$BE$ 及最终比值",
        "work": [
          "把 $x=\\dfrac{3}{5}a$ 代入 $AE=\\dfrac{9a^2-x^2}{6a}$：",
          "$AE=\\dfrac{9a^2-\\frac{9}{25}a^2}{6a}=\\dfrac{\\frac{216}{25}a^2}{6a}=\\dfrac{36}{25}a$",
          "$BE=3a-AE=3a-\\dfrac{36}{25}a=\\dfrac{39}{25}a$",
          "$\\therefore \\dfrac{AE}{BE}=\\dfrac{\\frac{36}{25}a}{\\frac{39}{25}a}=\\dfrac{36}{39}=\\dfrac{12}{13}$（约分消去 $a$）"
        ],
        "why": "比值结果与正方形边长无关，分子分母同除以 $3a$ 化成最简分数即可。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore \\dfrac{AE}{BE}=\\dfrac{\\frac{36}{25}a}{\\frac{39}{25}a}=\\dfrac{36}{39}=\\dfrac{12}{13}$"
    ],
    "check": "由相似得 $\\text{Rt}\\triangle MDP$ 中 $MD=3a-\\dfrac{3}{5}a=\\dfrac{12}{5}a$，$DP=a=\\dfrac{5}{5}a$，两直角边之比为 $12:5$，斜边 $MP=\\dfrac{13}{5}a$（标准 $5\\text{-}12\\text{-}13$ 勾股数）。于是 $\\dfrac{AE}{BE}=\\dfrac{AE}{EM}=\\dfrac{MD}{MP}=\\dfrac{12}{13}$，验证无误。",
    "pitfalls": [
      "没有把 $9a^2-x^2$ 因式分解，死算分式导致二次项展开出错。",
      "写相似对应边时把对应顶点写错，误把 $AM$ 对成 $MD$、$AE$ 对成 $DP$。"
    ],
    "summary": "正方形翻折使顶点落到对边上，必出“勾股定理 + 一线三垂直相似”，把 $AE$ 写成平方差因式即可约掉 $MD$ 快速解出。"
  },
  "16": {
    "answer": "$-4$",
    "knowledge": [
      {
        "name": "实数混合运算法则",
        "content": "① 特殊角正弦：$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$；② 二次根式化简：$\\sqrt{12}=2\\sqrt{3}$；③ 负数的绝对值是它的相反数：$|-3|=3$；④ 负整数指数幂：$a^{-p}=\\dfrac{1}{a^p}\\,(a\\neq 0)$；⑤ 零指数幂：$a^0=1\\,(a\\neq 0)$。"
      }
    ],
    "keys": [
      {
        "q": "$4\\sin 60^\\circ - \\sqrt{12} - |-3| + \\left(-\\dfrac{1}{2}\\right)^{-1} + (\\pi - 3.14)^0$",
        "m": "共含五项运算，先逐项把三角函数、二次根式、绝对值、负指数幂和零指数幂分别化简，再合并计算。",
        "at": [
          [
            1,
            "$4\\sin 60^\\circ=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$"
          ],
          [
            2,
            "原式 $=2\\sqrt{3}-2\\sqrt{3}-3+(-2)+1$"
          ]
        ]
      },
      {
        "q": "$\\left(-\\dfrac{1}{2}\\right)^{-1}$",
        "src": "题干算式第四项",
        "m": "负一次幂等于取倒数，底数的负号保留，结果是 $-2$。",
        "at": [
          [
            1,
            "$\\left(-\\dfrac{1}{2}\\right)^{-1}=-2$"
          ]
        ]
      },
      {
        "q": "$(\\pi - 3.14)^0$",
        "src": "题干算式第五项",
        "m": "因为 $\\pi\\neq 3.14$，底数不为 $0$，其 $0$ 次幂等于 $1$。",
        "at": [
          [
            1,
            "$\\therefore (\\pi-3.14)^0=1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算：",
        "m": "先把五项分别化简准确，再合并同类项得出最终数值。"
      }
    ],
    "idea": "逐项把特殊角三角函数、二次根式、绝对值、负指数幂和零指数幂全部化简为最简形式，再合并二次根式和整数项。",
    "steps": [
      {
        "title": "分别化简算式中的每一项",
        "work": [
          "$4\\sin 60^\\circ=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$（特殊角的正弦值）",
          "$\\sqrt{12}=\\sqrt{4\\times 3}=2\\sqrt{3}$（二次根式的化简）",
          "$|-3|=3$（绝对值的性质）",
          "$\\left(-\\dfrac{1}{2}\\right)^{-1}=-2$（负整数指数幂法则）",
          "$\\because \\pi\\approx 3.14159\\neq 3.14$，$\\therefore (\\pi-3.14)^0=1$（零指数幂法则）"
        ],
        "why": "五项各自独立，先分项化简再写回原式，每项都能拿稳步骤分且不会漏符号。"
      },
      {
        "title": "代入原式并合并同类项得出结果",
        "work": [
          "原式 $=2\\sqrt{3}-2\\sqrt{3}-3+(-2)+1$",
          "$=(2\\sqrt{3}-2\\sqrt{3})+(-3-2+1)$",
          "$=0+(-4)=-4$（合并同类二次根式与有理数加减）"
        ],
        "why": "$2\\sqrt{3}$ 与 $-2\\sqrt{3}$ 恰好抵消，只剩整数加减运算。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=0+(-4)=-4$"
    ],
    "scoring": [
      "正确写出 $4\\sin 60^\\circ=2\\sqrt{3}$、$\\sqrt{12}=2\\sqrt{3}$、$|-3|=3$、$\\left(-\\dfrac{1}{2}\\right)^{-1}=-2$、$(\\pi-3.14)^0=1$ 每项各得 $1$ 分，共 $5$ 分；",
      "正确合并化简得出最终结果 $-4$，得 $2$ 分。"
    ],
    "pitfalls": [
      "把 $\\left(-\\dfrac{1}{2}\\right)^{-1}$ 误算成 $+2$ 或 $-\\dfrac{1}{2}$，忘记负指数幂只取倒数、不改变底数正负号。",
      "误以为 $\\pi-3.14=0$ 或把 $-|-3|$ 错变成 $+3$。"
    ],
    "summary": "实数混合运算坚持“先逐项化简、再代回合并”，特别盯紧绝对值前的减号和负指数幂的符号。"
  },
  "17": {
    "answer": "$AD=5$",
    "knowledge": [
      {
        "name": "相似三角形的判定（AA）与性质",
        "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例。直角三角形中若再共享一个锐角，必构成相似直角三角形。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$",
        "m": "$\\triangle ABC$ 是直角三角形，直角顶点为 $C$。",
        "at": [
          [
            1,
            "$\\therefore \\angle AED=\\angle C=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$DE\\perp AB$ 于点 $E$",
        "m": "得到 $\\angle AED=90^\\circ$，与 $\\angle C=90^\\circ$ 组成第一组相等角。",
        "at": [
          [
            1,
            "$\\because DE\\perp AB$，$\\therefore \\angle AED=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$AB=10$，$BC=6$，$DE=3$",
        "m": "$DE$ 与 $BC$ 是公共角 $\\angle A$ 的对边，$AD$ 与 $AB$ 分别是两个直角三角形的斜边，刚好配成比例式。",
        "at": [
          [
            2,
            "代入 $DE=3$，$BC=6$，$AB=10$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AD$ 的长",
        "m": "证得 $\\triangle ADE\\sim\\triangle ABC$ 后，直接列出对应边比例式解出 $AD$。"
      }
    ],
    "idea": "利用两个直角 $\\angle AED=\\angle C=90^\\circ$ 和公共角 $\\angle A$ 证明 $\\triangle ADE\\sim\\triangle ABC$，再由对应边成比例 $\\dfrac{DE}{BC}=\\dfrac{AD}{AB}$ 直接算出 $AD$。",
    "steps": [
      {
        "title": "利用两角相等证明 $\\triangle ADE\\sim\\triangle ABC$",
        "work": [
          "$\\because DE\\perp AB$，$\\therefore \\angle AED=90^\\circ$（垂直的定义）",
          "又 $\\because \\angle C=90^\\circ$，$\\therefore \\angle AED=\\angle C=90^\\circ$（等量代换）",
          "在 $\\triangle ADE$ 和 $\\triangle ABC$ 中，$\\angle AED=\\angle C$ 且 $\\angle A=\\angle A$（公共角）",
          "$\\therefore \\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "写相似符号时严格按对应角顺序对齐：$A\\leftrightarrow A$、$E\\leftrightarrow C$（直角对直角）、$D\\leftrightarrow B$，这样下一步列比例式绝不会写反。"
      },
      {
        "title": "由相似三角形对应边成比例求出 $AD$",
        "work": [
          "$\\therefore \\dfrac{DE}{BC}=\\dfrac{AD}{AB}$（相似三角形对应边成比例）",
          "代入 $DE=3$，$BC=6$，$AB=10$，得 $\\dfrac{3}{6}=\\dfrac{AD}{10}$",
          "化简左边得 $\\dfrac{1}{2}=\\dfrac{AD}{10}$",
          "$\\therefore AD=5$（解比例方程）"
        ],
        "why": "斜边 $AD$ 对应斜边 $AB$，对边 $DE$ 对应对边 $BC$，一步即求得结果，无需先算 $AC=8$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AD=5$"
    ],
    "scoring": [
      "由垂直与已知条件推出 $\\angle AED=\\angle C=90^\\circ$，得 $1$ 分；",
      "结合公共角 $\\angle A=\\angle A$ 证得 $\\triangle ADE\\sim\\triangle ABC$，得 $3$ 分；",
      "正确列出比例式 $\\dfrac{DE}{BC}=\\dfrac{AD}{AB}$ 并代入求得 $AD=5$，得 $3$ 分。"
    ],
    "check": "也可用正弦检验：在 $\\text{Rt}\\triangle ABC$ 中 $\\sin A=\\dfrac{BC}{AB}=\\dfrac{6}{10}=\\dfrac{3}{5}$；在 $\\text{Rt}\\triangle ADE$ 中 $\\sin A=\\dfrac{DE}{AD}=\\dfrac{3}{AD}$，故 $\\dfrac{3}{AD}=\\dfrac{3}{5}\\Rightarrow AD=5$，结果一致。",
    "pitfalls": [
      "找错对应边，把 $\\triangle ADE$ 的斜边 $AD$ 错对成 $\\triangle ABC$ 的直角边 $AC=8$，算成 $AD=4$。"
    ],
    "summary": "共锐角的两个直角三角形必相似，按“直角对直角、斜边对斜边”对齐顶点写比例式最稳妥。"
  },
  "18": {
    "answer": "（1）$y=\\dfrac{128}{x}\\,(x>0)$；（2）$80\\,\\text{m}$",
    "knowledge": [
      {
        "name": "待定系数法求反比例函数解析式",
        "content": "已知反比例函数图象经过一点 $(x_0, y_0)$，设 $y=\\dfrac{k}{x}\\,(k\\neq 0)$，代入得 $k=x_0 y_0$。实际问题中还必须注明自变量取值范围（如 $x>0$）。"
      }
    ],
    "keys": [
      {
        "q": "反比例函数",
        "m": "可设解析式为 $y=\\dfrac{k}{x}\\,(k\\neq 0,\\,x>0)$。",
        "at": [
          [
            1,
            "设这个反比例函数的表达式为 $y=\\dfrac{k}{x}\\,(k\\neq 0,\\,x>0)$"
          ]
        ]
      },
      {
        "q": "图象如图所示",
        "src": "题图",
        "m": "从图象上直接读出已知点 $P(4, 32)$ 的坐标用于求 $k$。",
        "at": [
          [
            1,
            "图象经过点 $P(4, 32)$"
          ]
        ]
      },
      {
        "q": "横截面面积为 $1.6\\,\\text{mm}^2$",
        "m": "题目给出 $x=1.6$，单位与函数定义中 $x$ 的单位 $\\text{mm}^2$ 一致，可直接代入求 $y$。",
        "at": [
          [
            2,
            "把 $x=1.6$ 代入 $y=\\dfrac{128}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "面条的总长度是多少",
        "m": "算出 $y$ 的数值并带上正确单位 $\\text{m}$ 作答。"
      }
    ],
    "idea": "第（1）问从图上读出点 $P(4, 32)$ 代入 $y=\\dfrac{k}{x}$ 求出 $k=128$，并注明 $x>0$；第（2）问直接把 $x=1.6$ 代入函数式求出总长度。",
    "steps": [
      {
        "title": "（1）待定系数法求反比例函数表达式",
        "work": [
          "设这个反比例函数的表达式为 $y=\\dfrac{k}{x}\\,(k\\neq 0,\\,x>0)$",
          "由题图可知，函数图象经过点 $P(4, 32)$",
          "将 $x=4$、$y=32$ 代入 $y=\\dfrac{k}{x}$，得 $32=\\dfrac{k}{4}$",
          "解得 $k=4\\times 32=128$",
          "$\\therefore$ 这个函数的表达式为 $y=\\dfrac{128}{x}\\,(x>0)$（待定系数法）"
        ],
        "why": "横截面面积必须为正数，写出 $x>0$ 才能拿全实际应用题的规范分。"
      },
      {
        "title": "（2）代入 $x=1.6$ 求出面条总长度",
        "work": [
          "把 $x=1.6$ 代入 $y=\\dfrac{128}{x}$，得 $y=\\dfrac{128}{1.6}$",
          "分子分母同乘 $10$ 化为整数除法：$y=\\dfrac{1280}{16}=80$",
          "$\\therefore$ 当面条横截面面积为 $1.6\\,\\text{mm}^2$ 时，面条的总长度是 $80\\,\\text{m}$"
        ],
        "why": "单位 $\\text{mm}^2$ 和 $\\text{m}$ 已包含在系数 $128$ 的换算关系中，直接代入数值 $1.6$ 即可，不必再手工换算单位。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "面条的总长度是 $80\\,\\text{m}$"
    ],
    "scoring": [
      "（1）正确设出反比例函数并代入 $P(4, 32)$ 解得 $k=128$，得 $3$ 分；写出完整解析式 $y=\\dfrac{128}{x}\\,(x>0)$（含自变量范围），得 $1$ 分；",
      "（2）正确代入 $x=1.6$ 算得 $y=80$ 并带单位作答，得 $3$ 分。"
    ],
    "pitfalls": [
      "第（1）问忘记写自变量取值范围 $x>0$ 导致被扣 $1$ 分。",
      "第（2）问误把 $\\text{mm}^2$ 手动换算成 $\\text{m}^2$，其实图象中 $x$ 的单位已经是 $\\text{mm}^2$、$y$ 的单位已经是 $\\text{m}$，直接代入数值 $1.6$ 即可。"
    ],
    "summary": "反比例函数实际应用题注意两点：表达式后补写 $x>0$，代入求值前核对题干单位与坐标轴单位是否一致。"
  },
  "19": {
    "answer": "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{7}{16}$",
    "knowledge": [
      {
        "name": "等可能事件的概率公式（古典概型）",
        "content": "如果一次试验共有 $n$ 种等可能的结果，其中事件 $E$ 包含 $m$ 种结果，那么事件 $E$ 发生的概率为 $P(E)=\\dfrac{m}{n}$。"
      },
      {
        "name": "两步随机试验的列表法（或树状图法）",
        "content": "两人各自独立从 $4$ 个主题中随机选一个（放回型选择），共有 $4\\times 4=16$ 种等可能结果，列表或画树状图能做到不重不漏。"
      }
    ],
    "keys": [
      {
        "q": "$4$ 个主题",
        "m": "单人随机选择共有 $4$ 种等可能结果；两人各自独立选择共有 $4\\times 4=16$ 种等可能结果。",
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
        "q": "每人随机选择其中一个主题",
        "m": "两人的选择互不影响，可以选到相同的主题（包含 $(C, C)$）。",
        "at": [
          [
            2,
            "两人的选择可以相同"
          ]
        ]
      },
      {
        "q": "至少一人选到 $C$",
        "m": "包含“小明选 $C$ 且小亮不选 $C$”“小明不选 $C$ 且小亮选 $C$”“两人都选 $C$”三类，不要漏掉 $(C, C)$，也不要把 $(C, C)$ 数两次。",
        "at": [
          [
            2,
            "至少一人选到 $C$ 的结果有 $(A,C)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求至少一人选到 $C$：信息支援部队的概率",
        "m": "先规范列出全部 $16$ 种结果，再数出符合条件的 $7$ 种结果并作比。"
      }
    ],
    "idea": "第（1）问直接用古典概型算出 $\\dfrac{1}{4}$；第（2）问用 $4\\times 4$ 列表法列出全部 $16$ 种等可能结果（图中浅红底标出符合条件的 $7$ 种），再用“符合条件数 $\\div$ 总结果数”得出概率。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 246\" role=\"img\" aria-label=\"第19题图解：4乘4列表法统计16种等可能结果与7种符合条件的结果\"><rect width=\"380\" height=\"246\" fill=\"#ffffff\"/><text x=\"206.0\" y=\"22.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">小明与小亮选择主题的所有 16 种等可能结果</text><text x=\"36.0\" y=\"118.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">小明</text><text x=\"206.0\" y=\"40.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"13\" fill=\"#475569\" text-anchor=\"middle\">小亮</text><rect x=\"82\" y=\"46\" width=\"248\" height=\"34\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"113.0\" y=\"68.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"175.0\" y=\"68.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"237.0\" y=\"68.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"299.0\" y=\"68.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><rect x=\"46\" y=\"80\" width=\"36\" height=\"34\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"102.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><rect x=\"82\" y=\"80\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"113.0\" y=\"102.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(A, A)</text><rect x=\"144\" y=\"80\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"175.0\" y=\"102.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(A, B)</text><rect x=\"206\" y=\"80\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"237.0\" y=\"102.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(A, C)</text><rect x=\"268\" y=\"80\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"299.0\" y=\"102.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(A, D)</text><rect x=\"46\" y=\"114\" width=\"36\" height=\"34\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"136.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><rect x=\"82\" y=\"114\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"113.0\" y=\"136.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(B, A)</text><rect x=\"144\" y=\"114\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"175.0\" y=\"136.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(B, B)</text><rect x=\"206\" y=\"114\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"237.0\" y=\"136.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(B, C)</text><rect x=\"268\" y=\"114\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"299.0\" y=\"136.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(B, D)</text><rect x=\"46\" y=\"148\" width=\"36\" height=\"34\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"170.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><rect x=\"82\" y=\"148\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"113.0\" y=\"170.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(C, A)</text><rect x=\"144\" y=\"148\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"175.0\" y=\"170.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(C, B)</text><rect x=\"206\" y=\"148\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"237.0\" y=\"170.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(C, C)</text><rect x=\"268\" y=\"148\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"299.0\" y=\"170.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(C, D)</text><rect x=\"46\" y=\"182\" width=\"36\" height=\"34\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"64.0\" y=\"204.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><rect x=\"82\" y=\"182\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"113.0\" y=\"204.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(D, A)</text><rect x=\"144\" y=\"182\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"175.0\" y=\"204.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(D, B)</text><rect x=\"206\" y=\"182\" width=\"62\" height=\"34\" fill=\"#ffe4e6\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"237.0\" y=\"204.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\" font-weight=\"bold\">(D, C)</text><rect x=\"268\" y=\"182\" width=\"62\" height=\"34\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"299.0\" y=\"204.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#334155\" text-anchor=\"middle\">(D, D)</text><text x=\"206.0\" y=\"236.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"13\" fill=\"#be123c\" text-anchor=\"middle\">浅红底标出至少一人选到 C 的 7 种结果，概率 P = 7/16</text></svg>",
        "caption": "$4\\times 4$ 列表法完整展示全部 $16$ 种等可能结果，浅红底标出至少一人选到 $C$ 的 $7$ 种结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "浅红底格子：至少一人选到主题 $C$ 的 $7$ 种结果"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）计算小华选到主题 $A$ 的概率",
        "work": [
          "从 $A, B, C, D$ 这 $4$ 个主题中随机选一个，共有 $4$ 种等可能的结果",
          "其中选到 $A$ 的结果只有 $1$ 种",
          "$\\therefore P(\\text{选到 }A)=\\dfrac{1}{4}$（等可能事件的概率公式）"
        ],
        "why": "单步试验结果数少且完全等可能，直接应用概率公式即可。"
      },
      {
        "title": "（2）用列表法写出全部结果并求至少一人选到 $C$ 的概率",
        "work": [
          "因为小明和小亮每人随机选一个主题，两人的选择可以相同，列表如上图所示",
          "由列表可知，共有 $16$ 种等可能的结果",
          "其中至少一人选到 $C$ 的结果有 $(A,C)$、$(B,C)$、$(C,C)$、$(D,C)$、$(C,A)$、$(C,B)$、$(C,D)$，共 $7$ 种",
          "$\\therefore P(\\text{至少一人选到 }C)=\\dfrac{7}{16}$（等可能事件的概率公式）"
        ],
        "why": "注意 $(C, C)$ 既在“小明选 $C$”那一行，又在“小亮选 $C$”那一列，只能计为 $1$ 种结果，所以是 $4+4-1=7$ 种而不是 $8$ 种。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P(\\text{至少一人选到 }C)=\\dfrac{7}{16}$"
    ],
    "scoring": [
      "（1）正确写出概率 $\\dfrac{1}{4}$，得 $2$ 分；",
      "（2）正确画出完整列表或树状图，得 $3$ 分；",
      "（2）明确写出“共有 $16$ 种等可能结果，其中符合条件的有 $7$ 种”，得 $2$ 分；正确算出概率 $\\dfrac{7}{16}$，得 $1$ 分。"
    ],
    "check": "用对立事件验算：两人都不选 $C$ 时，每人各有 $3$ 种选法，共 $3\\times 3=9$ 种结果，故 $P(\\text{至少一人选到 }C)=1-\\dfrac{9}{16}=\\dfrac{7}{16}$，结果一致。",
    "pitfalls": [
      "把 $(C, C)$ 重复数了两次，错数成 $8$ 种结果而算出 $\\dfrac{8}{16}=\\dfrac{1}{2}$。",
      "误把题目当成“不能重复选同一主题”的不放回试验，漏掉对角线上的 $(A,A),(B,B),(C,C),(D,D)$ 而把总结果数错算成 $12$ 种。",
      "解答题书写时漏写“等可能”三个字，容易在规范评分中被扣 $1$ 分。"
    ],
    "summary": "两步随机试验先分清“放回（可相同）”还是“不放回”，列表标出所有结果，数“至少一个”时切防交点 $(C, C)$ 重复计数。"
  },
  "20": {
    "answer": "（1）$S=-\\dfrac{1}{2}x^2+x\\,(0<x<2)$；（2）当 $x=1$ 时，$S$ 取得最大值 $\\dfrac{1}{2}$",
    "knowledge": [
      {
        "name": "二次函数建模与配方法求最值",
        "content": "把二次函数 $S=ax^2+bx+c\\,(a<0)$ 配方成顶点式 $S=a(x-h)^2+k$，若顶点横坐标 $h$ 落在自变量的取值范围内，则当 $x=h$ 时函数取得最大值 $k$。"
      }
    ],
    "keys": [
      {
        "q": "等腰 $\\text{Rt}\\triangle ABC$",
        "m": "结合题图可知 $\\angle A=90^\\circ$ 且 $AB=AC=2$，故 $\\triangle ADE$ 也是以 $\\angle A$ 为直角的直角三角形。",
        "at": [
          [
            1,
            "$\\angle A=90^\\circ$，$AC=AB=2$"
          ]
        ]
      },
      {
        "q": "$BD=AE$，已知 $AB=2$，设 $BD=x$",
        "m": "立刻得到 $AD=2-x$ 和 $AE=x$，且由点 $D, E$ 在边上确定自变量范围 $0<x<2$。",
        "at": [
          [
            1,
            "$\\therefore AD=AB-BD=2-x$，$AE=BD=x$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出 $S$ 的最大值及此时 $x$ 的值",
        "m": "把 $S$ 配方成顶点式，检查对称轴 $x=1$ 是否在 $0<x<2$ 内再写结论。"
      }
    ],
    "idea": "第（1）问用 $x$ 分别表示直角边 $AD=2-x$ 与 $AE=x$，代入直角三角形面积公式写出 $S$ 关于 $x$ 的二次函数并注明 $0<x<2$；第（2）问配方成顶点式即可读出最大值与对应的 $x$。",
    "steps": [
      {
        "title": "（1）建立面积 $S$ 关于 $x$ 的二次函数表达式",
        "work": [
          "$\\because \\triangle ABC$ 是等腰直角三角形，由图知 $\\angle A=90^\\circ$，$AC=AB=2$",
          "$\\because BD=x$，$BD=AE$，$\\therefore AD=AB-BD=2-x$，$AE=BD=x$",
          "在 $\\text{Rt}\\triangle ADE$ 中，面积 $S=\\dfrac{1}{2}\\cdot AD\\cdot AE=\\dfrac{1}{2}(2-x)x$（直角三角形面积公式）",
          "展开整理得 $S=-\\dfrac{1}{2}x^2+x$",
          "因为点 $D, E$ 分别在边 $AB, AC$ 上构成三角形，所以自变量取值范围为 $0<x<2$",
          "$\\therefore S=-\\dfrac{1}{2}x^2+x\\,(0<x<2)$"
        ],
        "why": "几何动点函数题必须写明自变量取值范围 $0<x<2$，既为第（2）问检验最值点做准备，也是评分要点。"
      },
      {
        "title": "（2）利用配方法求出 $S$ 的最大值及此时 $x$ 的值",
        "work": [
          "将 $S=-\\dfrac{1}{2}x^2+x$ 提取二次项系数 $-\\dfrac{1}{2}$：",
          "$S=-\\dfrac{1}{2}(x^2-2x)$",
          "在括号内加上并减去一次项系数一半的平方 $1$：",
          "$S=-\\dfrac{1}{2}(x^2-2x+1-1)=-\\dfrac{1}{2}(x-1)^2+\\dfrac{1}{2}$（配方法）",
          "$\\because a=-\\dfrac{1}{2}<0$，抛物线开口向下，且 $x=1$ 满足 $0<x<2$",
          "$\\therefore$ 当 $x=1$ 时，$S$ 取得最大值，最大值为 $\\dfrac{1}{2}$（二次函数的最值性质）"
        ],
        "why": "注意把括号里的 $-1$ 移到括号外时必须乘前面的系数 $-\\dfrac{1}{2}$，得到 $+\\dfrac{1}{2}$ 而不是 $-1$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "当 $x=1$ 时，$S$ 取得最大值，最大值为 $\\dfrac{1}{2}$"
    ],
    "scoring": [
      "（1）正确写出 $AD=2-x$、$AE=x$，得 $1$ 分；正确列出并化简 $S=-\\dfrac{1}{2}x^2+x$，得 $2$ 分；注明自变量范围 $0<x<2$，得 $1$ 分；",
      "（2）正确配方得 $S=-\\dfrac{1}{2}(x-1)^2+\\dfrac{1}{2}$（或用顶点公式），得 $2$ 分；正确写出 $x=1$ 及最大值 $\\dfrac{1}{2}$，得 $2$ 分。"
    ],
    "pitfalls": [
      "提取 $-\\dfrac{1}{2}$ 配方时，把 $-\\dfrac{1}{2}(x^2-2x+1-1)$ 错拆成 $-\\dfrac{1}{2}(x-1)^2-\\dfrac{1}{2}$ 或 $-\\dfrac{1}{2}(x-1)^2+1$。",
      "第（1）问漏写自变量取值范围 $0<x<2$，或者第（2）问只答最大值 $\\dfrac{1}{2}$ 忘了答此时 $x=1$。"
    ],
    "summary": "几何面积二次函数求最值：先写自变量范围，再提系数配方（把常数项乘系数移出括号），最后核对顶点横坐标在范围内。"
  },
  "21": {
    "answer": "（1）$\\angle BCD=40^\\circ$；（2）$\\odot O$ 的半径为 $\\dfrac{25}{6}$",
    "knowledge": [
      {
        "name": "直径所对的圆周角是直角",
        "content": "半圆（或直径）所对的圆周角是直角；常与直角三角形斜边上的高搭配推出相等的锐角。"
      },
      {
        "name": "垂径定理与“连半径用勾股”",
        "content": "垂直于弦的直径平分这条弦。圆中求半径时，最常用的方法是连接圆心与弦的端点构成直角三角形（半径、半弦、弦心距），设半径为 $r$ 列勾股方程。"
      }
    ],
    "keys": [
      {
        "q": "$AB$ 是 $\\odot O$ 的直径",
        "m": "直径所对圆周角 $\\angle ACB=90^\\circ$，且直径垂直于弦 $CD$ 时适用垂径定理。",
        "at": [
          [
            1,
            "$\\therefore \\angle ACB=90^\\circ$"
          ],
          [
            2,
            "$\\therefore CE=\\dfrac{1}{2}CD=4$"
          ]
        ]
      },
      {
        "q": "弦 $CD\\perp AB$，垂足为 $E$",
        "m": "既给出 $\\angle BEC=90^\\circ$（第（1）问倒角），又平分弦得 $CE=\\dfrac{1}{2}CD$（第（2）问算半弦）。",
        "at": [
          [
            1,
            "$\\therefore \\angle BEC=90^\\circ$"
          ],
          [
            2,
            "$\\because$ 直径 $AB\\perp$ 弦 $CD$"
          ]
        ]
      },
      {
        "q": "$\\angle BAC=40^\\circ$",
        "m": "在 $\\text{Rt}\\triangle ABC$ 和 $\\text{Rt}\\triangle BCE$ 中两次利用锐角互余，直接倒出 $\\angle BCD$。",
        "at": [
          [
            1,
            "代入 $\\angle BAC=40^\\circ$"
          ]
        ]
      },
      {
        "q": "$BC=5$，$CD=8$",
        "m": "半弦 $CE=4$ 与 $BC=5$ 构成 $3\\text{-}4\\text{-}5$ 直角三角形得 $BE=3$，再连半径 $OC$ 列勾股方程求 $r$。",
        "at": [
          [
            2,
            "得 $BE=\\sqrt{5^2-4^2}=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $\\odot O$ 的半径",
        "m": "连接 $OC$，用半径 $r$ 表示 $OE=r-3$，在 $\\text{Rt}\\triangle OCE$ 中解勾股方程。"
      }
    ],
    "idea": "第（1）问用“直径对直角”得 $\\angle ACB=90^\\circ$，再借 $CD\\perp AB$ 与同角余角相等直接得 $\\angle BCD=\\angle BAC=40^\\circ$；第（2）问用垂径定理算出 $CE=4$、勾股定理算出 $BE=3$，连接红虚线半径 $OC$，在蓝底 $\\text{Rt}\\triangle OCE$ 中设半径为 $r$ 列勾股方程求 $r$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 236\" role=\"img\" aria-label=\"第21题图解：连接半径OC，在蓝色直角三角形OCE中列勾股方程\"><rect width=\"290\" height=\"236\" fill=\"#ffffff\"/><polygon points=\"136.0,118.0 159.0,118.0 159.0,39.3\" fill=\"#2563eb\" fill-opacity=\"0.16\"/><circle cx=\"136.0\" cy=\"118.0\" r=\"82.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"54.0\" y1=\"118.0\" x2=\"218.0\" y2=\"118.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"159.0\" y1=\"39.3\" x2=\"159.0\" y2=\"196.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"54.0\" y1=\"118.0\" x2=\"159.0\" y2=\"39.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"218.0\" y1=\"118.0\" x2=\"159.0\" y2=\"39.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"136.0\" y1=\"118.0\" x2=\"159.0\" y2=\"39.3\" stroke=\"#e11d48\" stroke-width=\"2.0\" stroke-dasharray=\"6 4\"/><polyline points=\"168.0,118.0 168.0,109.0 159.0,109.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><polyline points=\"151.8,44.7 157.2,51.9 164.4,46.5\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><circle cx=\"136.0\" cy=\"118.0\" r=\"3.0\" fill=\"#1f2937\"/><text x=\"37.0\" y=\"124.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"225.0\" y=\"124.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"128.0\" y=\"137.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"164.0\" y=\"136.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"163.0\" y=\"32.3\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"163.0\" y=\"212.7\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"133.5\" y=\"80.6\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">r</text><text x=\"166.0\" y=\"82.6\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"14\" fill=\"#2563eb\">4</text><text x=\"188.5\" y=\"112.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><text x=\"196.5\" y=\"76.6\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"14\" fill=\"#1f2937\">5</text></svg>",
        "caption": "连接红虚线半径 $OC$，由垂径定理得 $CE=4$、$BE=3$，在蓝底 $\\text{Rt}\\triangle OCE$ 中列方程 $(r-3)^2+4^2=r^2$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线：连接半径 $OC=r$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底 $\\text{Rt}\\triangle OCE$（$OE=r-3$，$CE=4$，$OC=r$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "绿直角标记：直径所对圆周角 $\\angle ACB=90^\\circ$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）利用直径所对圆周角与余角性质求 $\\angle BCD$",
        "work": [
          "$\\because AB$ 是 $\\odot O$ 的直径，$\\therefore \\angle ACB=90^\\circ$（直径所对的圆周角是直角）",
          "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ABC=90^\\circ-\\angle BAC$，代入 $\\angle BAC=40^\\circ$，得 $\\angle ABC=50^\\circ$",
          "$\\because CD\\perp AB$，垂足为 $E$，$\\therefore \\angle BEC=90^\\circ$（垂直的定义）",
          "在 $\\text{Rt}\\triangle BCE$ 中，$\\angle BCD=90^\\circ-\\angle ABC=90^\\circ-50^\\circ=40^\\circ$（直角三角形两锐角互余）"
        ],
        "why": "直接用两个直角三角形倒角只需四行，不添辅助线就能干净利落地算出 $\\angle BCD$。"
      },
      {
        "title": "（2）用垂径定理与勾股定理求出 $CE$ 和 $BE$",
        "work": [
          "$\\because$ 直径 $AB\\perp$ 弦 $CD$，垂足为 $E$，且 $CD=8$",
          "$\\therefore CE=\\dfrac{1}{2}CD=4$（垂径定理：垂直于弦的直径平分弦）",
          "在 $\\text{Rt}\\triangle BCE$ 中，$\\angle BEC=90^\\circ$，$BC=5$，$CE=4$",
          "由勾股定理得 $BE=\\sqrt{5^2-4^2}=3$"
        ],
        "why": "求出 $BE=3$ 后，圆心 $O$ 到垂足 $E$ 的距离 $OE$ 就能用半径 $r$ 表示为 $r-3$。"
      },
      {
        "title": "（2）连接半径 $OC$，在 $\\text{Rt}\\triangle OCE$ 中列方程求半径",
        "work": [
          "连接 $OC$（图中红色虚线），设 $\\odot O$ 的半径为 $r$，则 $OC=OB=r$",
          "因为点 $E$ 在半径 $OB$ 上，所以 $OE=OB-BE=r-3$",
          "在 $\\text{Rt}\\triangle OCE$ 中，$\\angle OEC=90^\\circ$，由勾股定理得 $OE^2+CE^2=OC^2$",
          "代入得 $(r-3)^2+4^2=r^2$",
          "展开得 $r^2-6r+9+16=r^2$",
          "消去 $r^2$ 并移项得 $6r=25$",
          "$\\therefore r=\\dfrac{25}{6}$，即 $\\odot O$ 的半径为 $\\dfrac{25}{6}$"
        ],
        "why": "方程两边 $r^2$ 自动抵消变成一元一次方程，验证 $r=\\dfrac{25}{6}>3$，说明点 $E$ 确实在线段 $OB$ 上。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "即 $\\odot O$ 的半径为 $\\dfrac{25}{6}$"
    ],
    "scoring": [
      "（1）由直径得 $\\angle ACB=90^\\circ$，得 $1$ 分；推导出 $\\angle BCD=40^\\circ$，得 $3$ 分；",
      "（2）由垂径定理得 $CE=4$ 并由勾股定理得 $BE=3$，得 $2$ 分；",
      "（2）连接 $OC$ 列方程 $(r-3)^2+4^2=r^2$（或用相似 $\\triangle BCE\\sim\\triangle BAC$ 求直径），得 $2$ 分；解得半径 $\\dfrac{25}{6}$，得 $1$ 分。"
    ],
    "check": "也可用相似检验：由第（1）问得 $\\triangle BCE\\sim\\triangle BAC$，故 $\\dfrac{BE}{BC}=\\dfrac{BC}{AB}\\Rightarrow AB=\\dfrac{BC^2}{BE}=\\dfrac{25}{3}$，因此半径 $r=\\dfrac{1}{2}AB=\\dfrac{25}{6}$，结果完全一致。",
    "pitfalls": [
      "忘了用垂径定理把 $CD=8$ 除以 $2$，直接把 $CE$ 当成 $8$ 去算。",
      "用相似算出直径 $AB=\\dfrac{25}{3}$ 后忘记除以 $2$，把直径当成了半径。"
    ],
    "summary": "圆中出现“直径垂直于弦”，先用垂径定理取半弦，再连半径在弦心距直角三角形里列勾股方程。"
  },
  "22": {
    "answer": "（1）约 $0.68\\,\\text{m}$；（2）约 $6.78\\,\\text{m}$",
    "knowledge": [
      {
        "name": "解直角三角形的实际应用（公共高双直角三角形模型）",
        "content": "当两条斜坡起点不同、终点高度相同时，过顶部向地面作垂线，构造两个共享同一条直角边（高度）的直角三角形，分别用正弦、余弦、正切求出竖直高度和两段水平投影再相减。"
      }
    ],
    "keys": [
      {
        "q": "长度 $PA$ 为 $2\\,\\text{m}$，倾斜角为 $20^\\circ$",
        "m": "在 $\\text{Rt}\\triangle PAC$ 中已知斜边 $PA=2\\,\\text{m}$ 与锐角 $20^\\circ$，用正弦算高 $PC$，用余弦算水平投影 $AC$。",
        "at": [
          [
            1,
            "在 $\\text{Rt}\\triangle PAC$ 中，$\\sin 20^\\circ=\\dfrac{PC}{PA}$"
          ],
          [
            2,
            "$\\therefore AC=PA\\cdot\\cos 20^\\circ\\approx 2\\times 0.940$"
          ]
        ]
      },
      {
        "q": "调整后的无障碍通道的倾斜角为 $4.5^\\circ$",
        "m": "在 $\\text{Rt}\\triangle PBC$ 中已知对边 $PC$ 和锐角 $4.5^\\circ$，用正切 $\\tan 4.5^\\circ=\\dfrac{PC}{BC}$ 求整段水平长 $BC$。",
        "at": [
          [
            2,
            "在 $\\text{Rt}\\triangle PBC$ 中，$\\tan 4.5^\\circ=\\dfrac{PC}{BC}$"
          ]
        ]
      },
      {
        "q": "结果精确到 $0.01\\,\\text{m}$",
        "m": "最终答案保留两位小数，但中间步骤必须保留三位小数 $PC\\approx 0.684\\,\\text{m}$ 参与第（2）问计算，避免累积误差。",
        "at": [
          [
            1,
            "保留两位小数得 $PC\\approx 0.68\\,\\text{m}$"
          ],
          [
            2,
            "使用中间结果 $PC\\approx 0.684\\,\\text{m}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求调整后的无障碍通道在水平方向上延伸的距离 $AB$",
        "m": "用总水平长 $BC$ 减去原水平长 $AC$ 即得 $AB$。"
      }
    ],
    "idea": "过出入口 $P$ 作地面的垂线 $PC$（图中红虚线），第（1）问在蓝底 $\\text{Rt}\\triangle PAC$ 中用正弦算出高度 $PC$；第（2）问分别用 $\\cos 20^\\circ$ 算出 $AC$、用 $\\tan 4.5^\\circ$ 算出 $BC$，作差 $BC-AC$ 即得延伸距离 $AB$。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 436 178\" role=\"img\" aria-label=\"第22题图解：过P作地面垂线PC构造公共高直角三角形PAC与PBC\"><rect width=\"436\" height=\"178\" fill=\"#ffffff\"/><polygon points=\"324.0,56.0 224.0,144.0 324.0,144.0\" fill=\"#2563eb\" fill-opacity=\"0.13\"/><line x1=\"20\" y1=\"144\" x2=\"395\" y2=\"144\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"324.0\" y1=\"56.0\" x2=\"224.0\" y2=\"144.0\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"324.0\" y1=\"56.0\" x2=\"38.0\" y2=\"144.0\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"324.0\" y1=\"56.0\" x2=\"324.0\" y2=\"144.0\" stroke=\"#e11d48\" stroke-width=\"2.0\" stroke-dasharray=\"6 4\"/><polyline points=\"314.0,144.0 314.0,134.0 324.0,134.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><path d=\"M 243.5 126.8 A 26.0 26.0 0 0 1 250.0 144.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M 91.5 127.5 A 56.0 56.0 0 0 1 94.0 144.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><circle cx=\"324.0\" cy=\"56.0\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"324.0\" cy=\"144.0\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"331.0\" y=\"52.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"330.0\" y=\"162.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><text x=\"219.0\" y=\"162.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"33.0\" y=\"162.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"252.0\" y=\"94.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#2563eb\">2 m</text><text x=\"334.0\" y=\"104.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#e11d48\">h = PC ≈ 0.684 m</text><text x=\"255.0\" y=\"137.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#2563eb\">20°</text><text x=\"102.0\" y=\"138.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#16a34a\">4.5°</text><text x=\"131.0\" y=\"166.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">AB = BC - AC</text></svg>",
        "caption": "过 $P$ 作红虚线 $PC\\perp AB$ 延长线，构造共用高 $PC$ 的 $\\text{Rt}\\triangle PAC$ 与 $\\text{Rt}\\triangle PBC$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线：作垂线 $PC\\perp$ 水平地面，高度 $PC\\approx 0.684\\,\\text{m}$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底 $\\text{Rt}\\triangle PAC$（原通道 $PA=2\\,\\text{m}$，倾角 $20^\\circ$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "绿色：无障碍通道倾角 $4.5^\\circ$ 与水平延伸段 $AB=BC-AC$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）作垂线构造直角三角形，求出高度 $PC$",
        "work": [
          "过点 $P$ 作 $PC\\perp AB$ 的延长线，垂足为点 $C$（图中红色虚线）",
          "在 $\\text{Rt}\\triangle PAC$ 中，$\\sin 20^\\circ=\\dfrac{PC}{PA}$（锐角正弦的定义）",
          "$\\therefore PC=PA\\cdot\\sin 20^\\circ\\approx 2\\times 0.342$",
          "计算得 $PC\\approx 0.684\\,\\text{m}$，保留两位小数得 $PC\\approx 0.68\\,\\text{m}$",
          "$\\therefore$ 地铁出入口 $P$ 处距离水平地面的高度约为 $0.68\\,\\text{m}$"
        ],
        "why": "题目只画了出入口与坡面，先明写作辅助垂线 $PC\\perp$ 水平地面，后续才能在直角三角形中列三角函数式。"
      },
      {
        "title": "（2）分别求出原水平投影 $AC$ 与新水平投影 $BC$，作差求 $AB$",
        "work": [
          "在 $\\text{Rt}\\triangle PAC$ 中，$\\cos 20^\\circ=\\dfrac{AC}{PA}$（锐角余弦的定义）",
          "$\\therefore AC=PA\\cdot\\cos 20^\\circ\\approx 2\\times 0.940$",
          "计算得 $AC\\approx 1.880\\,\\text{m}$",
          "在 $\\text{Rt}\\triangle PBC$ 中，$\\tan 4.5^\\circ=\\dfrac{PC}{BC}$（锐角正切的定义）",
          "使用中间结果 $PC\\approx 0.684\\,\\text{m}$，得 $BC=\\dfrac{PC}{\\tan 4.5^\\circ}\\approx\\dfrac{0.684}{0.079}$",
          "计算得 $BC\\approx 8.658\\,\\text{m}$",
          "$\\therefore AB=BC-AC\\approx 8.658-1.880$",
          "计算得 $AB\\approx 6.778\\,\\text{m}$，保留两位小数得 $AB\\approx 6.78\\,\\text{m}$",
          "$\\therefore$ 调整后的无障碍通道在水平方向上延伸的距离 $AB$ 约为 $6.78\\,\\text{m}$"
        ],
        "why": "中间步骤保留三位小数（多留一位）直到最后一步再四舍五入，能防止提前舍入造成 $0.05\\,\\text{m}$ 的偏差。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "延伸的距离 $AB$ 约为 $6.78\\,\\text{m}$"
    ],
    "scoring": [
      "（1）正确作垂线 $PC$ 并列式 $PC=PA\\cdot\\sin 20^\\circ$，得 $2$ 分；算出并正确精确到 $0.01\\,\\text{m}$ 得 $0.68\\,\\text{m}$，得 $2$ 分；",
      "（2）正确求出 $AC\\approx 1.880\\,\\text{m}$，得 $2$ 分；正确列式求出 $BC\\approx 8.658\\,\\text{m}$，得 $2$ 分；作差并四舍五入得 $6.78\\,\\text{m}$，得 $2$ 分。"
    ],
    "pitfalls": [
      "忽略题目“结果精确到 $0.01\\,\\text{m}$”的要求，直接把 $0.684\\,\\text{m}$ 和 $6.778\\,\\text{m}$ 作为最终答案而被扣分。",
      "第（2）问直接拿已经四舍五入过的 $0.68$ 去算 $BC=\\dfrac{0.68}{0.079}\\approx 8.608$，导致 $AB$ 算成 $6.73\\,\\text{m}$ 产生舍入误差。"
    ],
    "summary": "解直角三角形实际应用题记住“中间多留一位小数、最终按要求四舍五入”，且分清水平距离是 $BC$ 还是 $AB=BC-AC$。"
  },
  "23": {
    "answer": "（1）反比例函数 $y=-\\dfrac{4}{x}\\,(x<0)$，一次函数 $y=x+5$；（2）$P\\left(\\dfrac{15}{4}, 0\\right)$ 或 $P\\left(-\\dfrac{15}{4}, 0\\right)$；（3）$Q\\left(-\\dfrac{20}{3}, \\dfrac{3}{5}\\right)$",
    "knowledge": [
      {
        "name": "割补法求坐标系中三角形面积",
        "content": "求不与坐标轴平行的三角形面积（如 $\\triangle AOB$），常把直线与两坐标轴围成的直角三角形 $\\triangle COD$ 减去外侧两个以坐标轴为底的小三角形 $\\triangle AOD$ 和 $\\triangle BOC$。"
      },
      {
        "name": "含定角 $45^\\circ$ 的相似三角形分类讨论",
        "content": "确定两个三角形中唯一相等的角（如 $\\angle ADE=\\angle BCO=45^\\circ$）后，按夹这个角的两组边“正对应”和“反对应”分两种情况列比例式求动点坐标，并务必检验所求点是否满足函数自变量范围（如 $x<0$）。"
      }
    ],
    "keys": [
      {
        "q": "$y=\\dfrac{k}{x}\\,(x<0)$",
        "m": "反比例函数只有第二象限（$x<0$）这一支，第（3）问解出的点 $Q$ 必须满足 $x<0$，否则必须舍去。",
        "at": [
          [
            1,
            "反比例函数解析式为 $y=-\\dfrac{4}{x}\\,(x<0)$"
          ],
          [
            4,
            "不满足 $x<0$，舍去"
          ]
        ]
      },
      {
        "q": "点 $A(-1, 4)$ 和点 $B(a, 1)$",
        "m": "先用 $A(-1,4)$ 定出 $k=-4$，再代入 $B(a,1)$ 定出 $a=-4$，进而用两点求一次函数解析式。",
        "at": [
          [
            1,
            "将 $A(-1, 4)$ 代入 $y=\\dfrac{k}{x}$"
          ]
        ]
      },
      {
        "q": "$P$ 是 $x$ 轴上一点，当 $\\triangle AOP$ 和 $\\triangle AOB$ 面积相等时",
        "m": "$\\triangle AOP$ 以 $OP$ 为底、点 $A$ 纵坐标 $4$ 为高，注意点 $P$ 可以在原点左侧或右侧，有两个解。",
        "at": [
          [
            2,
            "点 $P$ 在 $x$ 轴正半轴或负半轴上均可"
          ]
        ]
      },
      {
        "q": "当 $\\triangle ADE$ 与 $\\triangle BCO$ 相似时",
        "m": "先由 $OC=OD=5$ 得出 $\\angle BCO=\\angle ADO=45^\\circ$，先排除点 $E$ 在 $D$ 上方，再对 $E$ 在 $D$ 下方按 SAS 分两种边对应求解。",
        "at": [
          [
            3,
            "$\\angle ADE=\\angle BCO=45^\\circ$"
          ],
          [
            4,
            "情况 1：$\\triangle ADE\\sim\\triangle BCO$"
          ],
          [
            5,
            "情况 2：$\\triangle ADE\\sim\\triangle OCB$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $Q$ 的坐标",
        "m": "求出符合条件的点 $E$ 后写出直线 $AE$ 的解析式，再与 $y=-\\dfrac{4}{x}\\,(x<0)$ 联立求交点 $Q$。"
      }
    ],
    "idea": "第（1）问先由点 $A$ 求反比例函数，再求点 $B$ 与一次函数；第（2）问用割补法算出 $S_{\\triangle AOB}=\\dfrac{15}{2}$，由 $S_{\\triangle AOP}=2\\,OP$ 得出 $x$ 轴上左右两个点 $P$；第（3）问抓住 $\\triangle COD$ 是等腰直角三角形得 $\\angle BCO=\\angle ADO=45^\\circ$，证明点 $E$ 只能在 $D$ 下方，再分 $\\triangle ADE\\sim\\triangle BCO$ 与 $\\triangle ADE\\sim\\triangle OCB$ 两种对应求解并按 $x<0$ 筛选。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 394 246\" role=\"img\" aria-label=\"第23题(3)图解：红底△ADE与蓝底△OCB满足∠ADE=∠BCO=45°且两边成比例\"><rect width=\"394\" height=\"246\" fill=\"#ffffff\"/><polygon points=\"168.0,172.0 134.0,206.0 304.0,206.0\" fill=\"#2563eb\" fill-opacity=\"0.16\"/><polygon points=\"270.0,70.0 304.0,36.0 304.0,49.6\" fill=\"#e11d48\" fill-opacity=\"0.22\"/><line x1=\"26.0\" y1=\"206.0\" x2=\"368.0\" y2=\"206.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"368.0,206.0 361.6,208.9 361.6,203.1\" fill=\"#1f2937\"/><line x1=\"304.0\" y1=\"236.0\" x2=\"304.0\" y2=\"16.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"304.0,16.0 306.9,22.4 301.1,22.4\" fill=\"#1f2937\"/><path d=\"M 45.6 188.1 L 49.0 187.9 L 52.4 187.6 L 55.8 187.4 L 59.2 187.1 L 62.6 186.8 L 66.0 186.6 L 69.4 186.3 L 72.8 186.0 L 76.2 185.7 L 79.6 185.4 L 83.0 185.1 L 86.4 184.8 L 89.8 184.4 L 93.2 184.1 L 96.6 183.7 L 100.0 183.3 L 103.4 182.9 L 106.8 182.6 L 110.2 182.1 L 113.6 181.7 L 117.0 181.3 L 120.4 180.8 L 123.8 180.3 L 127.2 179.8 L 130.6 179.3 L 134.0 178.8 L 137.4 178.2 L 140.8 177.7 L 144.2 177.1 L 147.6 176.4 L 151.0 175.8 L 154.4 175.1 L 157.8 174.4 L 161.2 173.6 L 164.6 172.8 L 168.0 172.0 L 171.4 171.1 L 174.8 170.2 L 178.2 169.2 L 181.6 168.2 L 185.0 167.1 L 188.4 166.0 L 191.8 164.8 L 195.2 163.5 L 198.6 162.1 L 202.0 160.7 L 205.4 159.1 L 208.8 157.4 L 212.2 155.6 L 215.6 153.7 L 219.0 151.6 L 222.4 149.3 L 225.8 146.9 L 229.2 144.2 L 232.6 141.2 L 236.0 138.0 L 239.4 134.4 L 242.8 130.4 L 246.2 126.0 L 249.6 121.0 L 253.0 115.3 L 256.4 108.9 L 259.8 101.4 L 263.2 92.7 L 266.6 82.4 L 270.0 70.0 L 273.4 54.9 L 276.8 36.0 L 280.2 11.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"113.6\" y1=\"226.4\" x2=\"327.8\" y2=\"12.2\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"304.0\" y1=\"206.0\" x2=\"168.0\" y2=\"172.0\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"55.8\" y1=\"198.5\" x2=\"324.4\" y2=\"37.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"270.0\" y1=\"70.0\" x2=\"304.0\" y2=\"206.0\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><circle cx=\"270.0\" cy=\"70.0\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"168.0\" cy=\"172.0\" r=\"3.0\" fill=\"#2563eb\"/><circle cx=\"134.0\" cy=\"206.0\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"304.0\" cy=\"36.0\" r=\"3.0\" fill=\"#e11d48\"/><circle cx=\"304.0\" cy=\"49.6\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"77.3\" cy=\"185.6\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"362.0\" y=\"222.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"312.0\" y=\"24.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"310.0\" y=\"222.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"252.0\" y=\"62.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">A(-1,4)</text><text x=\"162.0\" y=\"162.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">B(-4,1)</text><text x=\"128.0\" y=\"223.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">C(-5,0)</text><text x=\"311.0\" y=\"31.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#1f2937\">D(0,5)</text><text x=\"311.0\" y=\"60.6\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#e11d48\">E(0, 23/5)</text><text x=\"71.3\" y=\"173.6\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#e11d48\" text-anchor=\"middle\">Q(-20/3, 3/5)</text></svg>",
        "caption": "蓝底 $\\triangle BCO$ 与红底 $\\triangle ADE$ 共享 $45^\\circ$ 角，当 $DE=\\dfrac{2}{5}$ 即 $E\\left(0,\\dfrac{23}{5}\\right)$ 时，红虚线 $AE$ 交双曲线于 $Q\\left(-\\dfrac{20}{3},\\dfrac{3}{5}\\right)$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底 $\\triangle BCO$（$BC=\\sqrt{2}$，$CO=5$，$\\angle BCO=45^\\circ$）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $AQ$ 与红底 $\\triangle ADE$（$E\\left(0,\\dfrac{23}{5}\\right)$，$Q\\left(-\\dfrac{20}{3},\\dfrac{3}{5}\\right)$）"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "绿虚线 $AO$（对应 $E=O$，与双曲线另一交点 $(1,-4)$ 不满足 $x<0$ 舍去）"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）求反比例函数与一次函数的解析式",
        "work": [
          "将 $A(-1, 4)$ 代入 $y=\\dfrac{k}{x}$，得 $k=(-1)\\times 4=-4$",
          "$\\therefore$ 反比例函数解析式为 $y=-\\dfrac{4}{x}\\,(x<0)$（待定系数法）",
          "将 $B(a, 1)$ 代入 $y=-\\dfrac{4}{x}$，得 $1=-\\dfrac{4}{a}$，解得 $a=-4$，故 $B(-4, 1)$",
          "将 $A(-1, 4)$、$B(-4, 1)$ 代入 $y=mx+b$，得 $\\begin{cases}-m+b=4\\\\-4m+b=1\\end{cases}$",
          "两式相减得 $3m=3$，解得 $m=1$，代回得 $b=5$",
          "$\\therefore$ 一次函数解析式为 $y=x+5$"
        ],
        "why": "先利用坐标完全已知的点 $A$ 确定反比例函数，才能回代算出点 $B$ 的横坐标 $a$。"
      },
      {
        "title": "（2）用割补法求 $S_{\\triangle AOB}$，再求点 $P$ 的坐标",
        "work": [
          "在直线 $y=x+5$ 中，令 $y=0$ 得 $x=-5$，故 $C(-5, 0)$；令 $x=0$ 得 $y=5$，故 $D(0, 5)$",
          "$\\therefore OC=5$，$OD=5$",
          "$S_{\\triangle COD}=\\dfrac{1}{2}\\cdot OC\\cdot OD=\\dfrac{1}{2}\\times 5\\times 5=\\dfrac{25}{2}$",
          "$S_{\\triangle AOD}=\\dfrac{1}{2}\\cdot OD\\cdot |x_A|=\\dfrac{1}{2}\\times 5\\times 1=\\dfrac{5}{2}$，$S_{\\triangle BOC}=\\dfrac{1}{2}\\cdot OC\\cdot y_B=\\dfrac{1}{2}\\times 5\\times 1=\\dfrac{5}{2}$",
          "$\\therefore S_{\\triangle AOB}=S_{\\triangle COD}-S_{\\triangle AOD}-S_{\\triangle BOC}=\\dfrac{25}{2}-\\dfrac{5}{2}-\\dfrac{5}{2}=\\dfrac{15}{2}$（割补法求面积）",
          "因为点 $P$ 在 $x$ 轴上，所以 $S_{\\triangle AOP}=\\dfrac{1}{2}\\cdot OP\\cdot y_A=\\dfrac{1}{2}\\cdot OP\\cdot 4=2\\,OP$",
          "由 $S_{\\triangle AOP}=S_{\\triangle AOB}$ 得 $2\\,OP=\\dfrac{15}{2}$，解得 $OP=\\dfrac{15}{4}$",
          "因为点 $P$ 在 $x$ 轴正半轴或负半轴上均可，$\\therefore P\\left(\\dfrac{15}{4}, 0\\right)$ 或 $P\\left(-\\dfrac{15}{4}, 0\\right)$"
        ],
        "why": "凡是求坐标轴上的动点使面积等于定值，线段长 $OP$ 一定对应正负两个坐标，不能漏掉负半轴或正半轴。"
      },
      {
        "title": "（3）分析 $\\triangle BCO$ 与 $\\triangle ADE$ 的角和边，锁定点 $E$ 的位置",
        "work": [
          "$\\because OC=OD=5$ 且 $\\angle COD=90^\\circ$，$\\therefore \\triangle COD$ 是等腰直角三角形，$\\angle OCD=\\angle ODC=45^\\circ$",
          "即 $\\angle BCO=45^\\circ$，$\\angle ADO=45^\\circ$",
          "由两点距离公式算出 $BC=\\sqrt{(-4+5)^2+(1-0)^2}=\\sqrt{2}$，$AD=\\sqrt{(-1-0)^2+(4-5)^2}=\\sqrt{2}$，$CO=5$",
          "在 $\\triangle BCO$ 中，$\\angle BCO=45^\\circ$，故 $\\angle CBO=180^\\circ-45^\\circ-\\angle BOC=135^\\circ-\\angle BOC<135^\\circ$",
          "若点 $E$ 在点 $D$ 上方，则 $\\angle ADE=180^\\circ-\\angle ADO=135^\\circ$，大于 $\\triangle BCO$ 的任意内角，两三角形不可能相似",
          "$\\therefore$ 点 $E$ 必在点 $D$ 下方，此时 $\\angle ADE=\\angle BCO=45^\\circ$",
          "又过 $B$ 作 $x$ 轴垂线知 $\\tan\\angle BOC=\\dfrac{1}{4}<1$，故 $\\angle BOC<45^\\circ$，且 $\\angle CBO>90^\\circ$，因此 $\\angle ADE$ 只能与 $\\angle BCO$ 对应"
        ],
        "why": "用“$135^\\circ-\\angle BOC<135^\\circ$”一行就严密排除了点 $E$ 在 $D$ 上方的所有可能，同时证明了 $45^\\circ$ 角是唯一对应角，避免盲目讨论六种情况。"
      },
      {
        "title": "（3）情况 1：$\\triangle ADE\\sim\\triangle BCO$（检验并按 $x<0$ 取舍）",
        "work": [
          "情况 1：$\\triangle ADE\\sim\\triangle BCO$，则夹 $45^\\circ$ 角的两边满足 $\\dfrac{AD}{BC}=\\dfrac{DE}{CO}$（相似三角形对应边成比例）",
          "代入 $AD=\\sqrt{2}$、$BC=\\sqrt{2}$、$CO=5$，得 $\\dfrac{\\sqrt{2}}{\\sqrt{2}}=\\dfrac{DE}{5}$，解得 $DE=5$",
          "因为点 $E$ 在点 $D(0, 5)$ 下方，故 $y_E=5-5=0$，即点 $E$ 与原点 $O(0, 0)$ 重合（图中绿色虚线）",
          "直线 $AE$ 过 $A(-1, 4)$ 与 $O(0, 0)$，解析式为 $y=-4x$",
          "联立 $\\begin{cases}y=-4x\\\\y=-\\dfrac{4}{x}\\end{cases}$，得 $-4x=-\\dfrac{4}{x}$，整理得 $x^2=1$",
          "解得 $x_1=-1$（与点 $A$ 重合，舍去）或 $x_2=1$（因反比例函数限定 $x<0$，不满足 $x<0$，舍去）"
        ],
        "why": "虽然代数上解出 $(1, -4)$，但题干明确写出 $y=\\dfrac{k}{x}\\,(x<0)$ 且题图只画了第二象限分支，必须严格按自变量范围舍去。"
      },
      {
        "title": "（3）情况 2：$\\triangle ADE\\sim\\triangle OCB$（求得唯一有效点 $Q$）",
        "work": [
          "情况 2：$\\triangle ADE\\sim\\triangle OCB$，则夹 $45^\\circ$ 角的两边满足 $\\dfrac{AD}{CO}=\\dfrac{DE}{BC}$（相似三角形对应边成比例）",
          "代入 $AD=\\sqrt{2}$、$CO=5$、$BC=\\sqrt{2}$，得 $\\dfrac{\\sqrt{2}}{5}=\\dfrac{DE}{\\sqrt{2}}$，解得 $DE=\\dfrac{2}{5}$",
          "因为点 $E$ 在点 $D(0, 5)$ 下方，故 $y_E=5-\\dfrac{2}{5}=\\dfrac{23}{5}$，即 $E\\left(0, \\dfrac{23}{5}\\right)$",
          "设直线 $AE$ 的解析式为 $y=k_1 x+\\dfrac{23}{5}$，代入 $A(-1, 4)$ 得 $-k_1+\\dfrac{23}{5}=4$，解得 $k_1=\\dfrac{3}{5}$",
          "$\\therefore$ 直线 $AE$（图中红色虚线）的解析式为 $y=\\dfrac{3}{5}x+\\dfrac{23}{5}$",
          "联立 $\\begin{cases}y=\\dfrac{3}{5}x+\\dfrac{23}{5}\\\\y=-\\dfrac{4}{x}\\end{cases}$，去分母整理得 $3x^2+23x+20=0$",
          "因式分解得 $(x+1)(3x+20)=0$，解得 $x_1=-1$（与点 $A$ 重合，舍去）或 $x_2=-\\dfrac{20}{3}$",
          "因为 $-\\dfrac{20}{3}<0$ 且不与 $A, B$ 重合，代入 $y=-\\dfrac{4}{x}$ 得 $y=\\dfrac{3}{5}$",
          "$\\therefore$ 点 $Q$ 的坐标为 $\\left(-\\dfrac{20}{3}, \\dfrac{3}{5}\\right)$"
        ],
        "why": "联立二次方程必有一个根是已知交点 $A$ 的横坐标 $x=-1$，利用这个已知根做因式分解 $(x+1)(3x+20)=0$ 又快又准。"
      }
    ],
    "crux": 3,
    "end": [
      5,
      "点 $Q$ 的坐标为 $\\left(-\\dfrac{20}{3}, \\dfrac{3}{5}\\right)$"
    ],
    "scoring": [
      "（1）求出 $y=-\\dfrac{4}{x}\\,(x<0)$ 得 $1$ 分，求出 $B(-4,1)$ 及一次函数 $y=x+5$ 得 $2$ 分，共 $3$ 分；",
      "（2）算出 $S_{\\triangle AOB}=\\dfrac{15}{2}$ 得 $2$ 分，求出 $P$ 的两个坐标 $\\left(\\dfrac{15}{4}, 0\\right)$ 和 $\\left(-\\dfrac{15}{4}, 0\\right)$ 得 $1$ 分，共 $3$ 分；",
      "（3）证出 $\\angle ADE=\\angle BCO=45^\\circ$ 并排除点 $E$ 在 $D$ 上方，得 $1$ 分；分两种相似对应讨论并按 $x<0$ 舍去 $x=1$，得 $1$ 分；正确求出直线 $AE$ 并联立解得 $Q\\left(-\\dfrac{20}{3}, \\dfrac{3}{5}\\right)$，得 $2$ 分，共 $4$ 分。"
    ],
    "check": "验算三边比：对于 $Q\\left(-\\dfrac{20}{3},\\dfrac{3}{5}\\right)$ 与 $E\\left(0,\\dfrac{23}{5}\\right)$，$AD=\\sqrt{2}$，$DE=\\dfrac{2}{5}$，$AE=\\sqrt{1^2+\\left(\\frac{3}{5}\\right)^2}=\\dfrac{\\sqrt{34}}{5}$；在 $\\triangle BCO$ 中 $CO=5$，$BC=\\sqrt{2}$，$BO=\\sqrt{17}$。三组比值 $\\dfrac{AD}{CO}=\\dfrac{DE}{BC}=\\dfrac{AE}{BO}=\\dfrac{\\sqrt{2}}{5}$ 完全相等，严格相似。",
    "pitfalls": [
      "没有检验点 $E$ 在点 $D$ 上方时 $\\angle ADE=135^\\circ$ 不可能与 $\\triangle BCO$ 任何内角相等，盲目把 $DE=\\dfrac{2}{5}$ 或 $DE=5$ 往上加导致算出错误答案。",
      "情况 1 解出 $(1, -4)$ 时忘记回头看题干条件 $x<0$，误把第四象限的点也保留下来。",
      "第（2）问漏掉 $x$ 轴负半轴上的点 $P\\left(-\\dfrac{15}{4}, 0\\right)$。"
    ],
    "summary": "反比例与一次函数压轴题遇相似：先抓坐标轴截距找特殊角（如 $45^\\circ$），排除不可能的方向后分正反两种对应求解，并盯紧自变量范围（$x<0$）取舍。"
  },
  "24": {
    "answer": "（1）$y=-x^2+2x+3$，顶点坐标为 $(1, 4)$；（2）$D(1, 4)$ 或 $D(2, 3)$；（3）存在两个不同的交点，这两个交点之间的距离为 $2$",
    "knowledge": [
      {
        "name": "铅垂辅助线构造“8字形”相似转化斜线段比",
        "content": "抛物线综合题中遇到斜线段比（如 $DE:BE=1:2$），分别过两个端点 $D$、$B$ 作 $y$ 轴的平行线与截线 $AC$ 相交，构造“8字形”相似三角形，把斜线段比转化为竖直铅垂线段之比。"
      },
      {
        "name": "抛物线平移对称性与等腰三角形构造",
        "content": "抛物线 $y=a(x-h)^2+k$ 平移时不改变二次项系数 $a$。当新顶点 $P(m, n)$ 恰好落在原抛物线上时，原顶点 $F$ 与新抛物线在原对称轴上的交点 $N$ 天然关于水平线 $y=n$ 对称，构成等腰三角形 $\\triangle PFN$。"
      }
    ],
    "keys": [
      {
        "q": "$y=-x^2+bx+c$",
        "m": "二次项系数已知为 $-1$，代入 $A(3,0)$、$C(0,3)$ 即可唯一确定 $b$ 和 $c$。",
        "at": [
          [
            1,
            "将 $A(3, 0)$、$C(0, 3)$ 代入 $y=-x^2+bx+c$"
          ]
        ]
      },
      {
        "q": "点 $D$ 为抛物线上第一象限内一点",
        "m": "限定点 $D$ 的横坐标 $t$ 满足 $0<t<3$，保证点 $D$ 在 $AC$ 上方，铅垂高 $DG=y_D-y_G$。",
        "at": [
          [
            2,
            "设点 $D$ 的坐标为 $(t, -t^2+2t+3)\\,(0<t<3)$"
          ]
        ]
      },
      {
        "q": "$DE:BE=1:2$",
        "m": "过 $B, D$ 分别作 $y$ 轴平行线交直线 $AC$ 于 $H, G$，由 $\\triangle DEG\\sim\\triangle BEH$ 转化为 $DG=\\dfrac{1}{2}BH$。",
        "at": [
          [
            2,
            "$\\therefore \\dfrac{DG}{BH}=\\dfrac{DE}{BE}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "新顶点为 $P(m, n)\\,(m>1)$，若 $P$ 又在原抛物线上",
        "m": "一方面得到 $n=-(m-1)^2+4$，另一方面新抛物线为 $y=-(x-m)^2+n$。",
        "at": [
          [
            3,
            "将 $P(m, n)$ 代入原抛物线得 $n=-(m-1)^2+4$"
          ],
          [
            4,
            "结合 $m>1$"
          ]
        ]
      },
      {
        "q": "$\\angle FPN=120^\\circ$",
        "m": "由 $PF=PN$ 及红虚线 $PQ\\perp FN$ 得 $\\angle FPQ=60^\\circ$，立刻用 $\\tan 60^\\circ=\\sqrt{3}$ 建立 $4-n$ 与 $m-1$ 的方程。",
        "at": [
          [
            4,
            "$\\therefore \\angle FPQ=\\dfrac{1}{2}\\angle FPN=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "探究新抛物线与 $x$ 轴是否存在两个不同的交点，若存在，求出这两个交点之间的距离",
        "m": "算出新抛物线顶点纵坐标 $n=1>0$ 即可判定存在两个交点，再解 $y=0$ 求出两交点横坐标之差。"
      }
    ],
    "idea": "第（1）问待定系数求解析式并配方得顶点；第（2）问过 $B, D$ 作 $y$ 轴平行线交直线 $AC$ 于 $H, G$，借“8字形”相似将 $DE:BE=1:2$ 化成铅垂高 $DG=2$，解方程得两个点 $D$；第（3）问代入 $x=1$ 算出 $y_N=2n-4$，发现 $F$ 与 $N$ 关于直线 $y=n$ 对称、$\\triangle PFN$ 等腰，再在含 $60^\\circ$ 角的 $\\text{Rt}\\triangle FPQ$ 中联立求得 $P(1+\\sqrt{3}, 1)$，最后求新抛物线截 $x$ 轴的线段长。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 244\" role=\"img\" aria-label=\"第24题(2)图解：过B、D作y轴平行线构造8字形相似△DEG与△BEH\"><rect width=\"340\" height=\"244\" fill=\"#ffffff\"/><polygon points=\"70.0,206.0 70.0,38.0 154.0,122.0\" fill=\"#2563eb\" fill-opacity=\"0.12\"/><polygon points=\"196.0,80.0 196.0,164.0 154.0,122.0\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"24.0\" y1=\"206.0\" x2=\"286.0\" y2=\"206.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"286.0,206.0 279.6,208.9 279.6,203.1\" fill=\"#1f2937\"/><line x1=\"112.0\" y1=\"232.0\" x2=\"112.0\" y2=\"18.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"112.0,18.0 114.9,24.4 109.1,24.4\" fill=\"#1f2937\"/><path d=\"M 51.1 290.1 L 53.6 277.9 L 56.1 266.0 L 58.7 254.4 L 61.2 243.1 L 63.7 232.1 L 66.2 221.5 L 68.7 211.1 L 71.3 201.0 L 73.8 191.2 L 76.3 181.7 L 78.8 172.6 L 81.3 163.7 L 83.9 155.1 L 86.4 146.9 L 88.9 138.9 L 91.4 131.2 L 93.9 123.9 L 96.5 116.8 L 99.0 110.1 L 101.5 103.6 L 104.0 97.5 L 106.5 91.6 L 109.1 86.1 L 111.6 80.8 L 114.1 75.9 L 116.6 71.3 L 119.1 66.9 L 121.7 62.9 L 124.2 59.2 L 126.7 55.7 L 129.2 52.6 L 131.7 49.8 L 134.3 47.3 L 136.8 45.1 L 139.3 43.1 L 141.8 41.5 L 144.3 40.2 L 146.9 39.2 L 149.4 38.5 L 151.9 38.1 L 154.4 38.0 L 156.9 38.2 L 159.5 38.7 L 162.0 39.5 L 164.5 40.6 L 167.0 42.0 L 169.5 43.7 L 172.1 45.8 L 174.6 48.1 L 177.1 50.7 L 179.6 53.6 L 182.1 56.9 L 184.7 60.4 L 187.2 64.2 L 189.7 68.3 L 192.2 72.8 L 194.7 77.5 L 197.3 82.6 L 199.8 87.9 L 202.3 93.5 L 204.8 99.5 L 207.3 105.7 L 209.9 112.3 L 212.4 119.1 L 214.9 126.3 L 217.4 133.8 L 219.9 141.5 L 222.5 149.6 L 225.0 158.0 L 227.5 166.6 L 230.0 175.6 L 232.5 184.9 L 235.1 194.4 L 237.6 204.3 L 240.1 214.5 L 242.6 225.0 L 245.1 235.8 L 247.7 246.9 L 250.2 258.3 L 252.7 269.9 L 255.2 281.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"70.0\" y1=\"38.0\" x2=\"238.0\" y2=\"206.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"70.0\" y1=\"206.0\" x2=\"196.0\" y2=\"80.0\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><line x1=\"70.0\" y1=\"206.0\" x2=\"70.0\" y2=\"38.0\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><line x1=\"196.0\" y1=\"80.0\" x2=\"196.0\" y2=\"164.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><circle cx=\"154.0\" cy=\"38.0\" r=\"3.4\" fill=\"#16a34a\"/><circle cx=\"196.0\" cy=\"80.0\" r=\"3.4\" fill=\"#e11d48\"/><circle cx=\"70.0\" cy=\"38.0\" r=\"3.0\" fill=\"#2563eb\"/><circle cx=\"196.0\" cy=\"164.0\" r=\"3.0\" fill=\"#e11d48\"/><circle cx=\"154.0\" cy=\"122.0\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"280.0\" y=\"222.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"96.0\" y=\"26.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"97.0\" y=\"222.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"244.0\" y=\"221.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#1f2937\">A(3,0)</text><text x=\"62.0\" y=\"223.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">B(-1,0)</text><text x=\"97.0\" y=\"83.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">C</text><text x=\"64.0\" y=\"31.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">H(-1,4)</text><text x=\"158.0\" y=\"30.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#16a34a\">D₁(1,4)</text><text x=\"203.0\" y=\"75.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#e11d48\">D₂(2,3)</text><text x=\"203.0\" y=\"169.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">G</text><text x=\"141.0\" y=\"134.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text></svg>",
        "caption": "第（2）问：过 $B, D$ 作 $y$ 轴平行线交直线 $AC$ 于 $H, G$，由红底 $\\triangle DEG\\sim$ 蓝底 $\\triangle BEH$ 得 $DG=\\dfrac{1}{2}BH=2$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝虚线 $BH\\parallel y$ 轴（$BH=4$）与蓝底 $\\triangle BEH$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $DG\\parallel y$ 轴（$DG=2$）与红底 $\\triangle DEG$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "绿点 $D_1(1,4)$ 与红点 $D_2(2,3)$ 均满足条件"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 276\" role=\"img\" aria-label=\"第24题(3)图解：等腰△PFN顶角120°被红虚线PQ平分，新抛物线截x轴长为2\"><rect width=\"380\" height=\"276\" fill=\"#ffffff\"/><polygon points=\"142.0,26.0 207.8,140.0 142.0,254.0\" fill=\"#e11d48\" fill-opacity=\"0.10\"/><line x1=\"24.0\" y1=\"178.0\" x2=\"356.0\" y2=\"178.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"356.0,178.0 349.6,180.9 349.6,175.1\" fill=\"#1f2937\"/><line x1=\"104.0\" y1=\"266.0\" x2=\"104.0\" y2=\"16.0\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"104.0,16.0 106.9,22.4 101.1,22.4\" fill=\"#1f2937\"/><line x1=\"142.0\" y1=\"20\" x2=\"142.0\" y2=\"264\" stroke=\"#64748b\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/><path d=\"M 50.8 244.9 L 53.1 234.1 L 55.4 223.5 L 57.6 213.3 L 59.9 203.3 L 62.2 193.6 L 64.5 184.1 L 66.8 175.0 L 69.0 166.1 L 71.3 157.5 L 73.6 149.1 L 75.9 141.0 L 78.2 133.3 L 80.4 125.7 L 82.7 118.5 L 85.0 111.5 L 87.3 104.8 L 89.6 98.4 L 91.8 92.2 L 94.1 86.3 L 96.4 80.7 L 98.7 75.4 L 101.0 70.3 L 103.2 65.5 L 105.5 61.0 L 107.8 56.8 L 110.1 52.8 L 112.4 49.1 L 114.6 45.7 L 116.9 42.6 L 119.2 39.7 L 121.5 37.1 L 123.8 34.8 L 126.0 32.7 L 128.3 30.9 L 130.6 29.4 L 132.9 28.2 L 135.2 27.2 L 137.4 26.5 L 139.7 26.1 L 142.0 26.0 L 144.3 26.1 L 146.6 26.5 L 148.8 27.2 L 151.1 28.2 L 153.4 29.4 L 155.7 30.9 L 158.0 32.7 L 160.2 34.8 L 162.5 37.1 L 164.8 39.7 L 167.1 42.6 L 169.4 45.7 L 171.6 49.1 L 173.9 52.8 L 176.2 56.8 L 178.5 61.0 L 180.8 65.5 L 183.0 70.3 L 185.3 75.4 L 187.6 80.7 L 189.9 86.3 L 192.2 92.2 L 194.4 98.4 L 196.7 104.8 L 199.0 111.5 L 201.3 118.5 L 203.6 125.7 L 205.8 133.3 L 208.1 141.0 L 210.4 149.1 L 212.7 157.5 L 215.0 166.1 L 217.2 175.0 L 219.5 184.1 L 221.8 193.6 L 224.1 203.3 L 226.4 213.3 L 228.6 223.5 L 230.9 234.1 L 233.2 244.9 L 235.5 256.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M 128.0 307.6 L 130.3 298.1 L 132.6 289.0 L 134.9 280.1 L 137.1 271.5 L 139.4 263.1 L 141.7 255.0 L 144.0 247.3 L 146.3 239.7 L 148.5 232.5 L 150.8 225.5 L 153.1 218.8 L 155.4 212.4 L 157.7 206.2 L 159.9 200.3 L 162.2 194.7 L 164.5 189.4 L 166.8 184.3 L 169.1 179.5 L 171.3 175.0 L 173.6 170.8 L 175.9 166.8 L 178.2 163.1 L 180.5 159.7 L 182.7 156.6 L 185.0 153.7 L 187.3 151.1 L 189.6 148.8 L 191.9 146.7 L 194.1 144.9 L 196.4 143.4 L 198.7 142.2 L 201.0 141.2 L 203.3 140.5 L 205.5 140.1 L 207.8 140.0 L 210.1 140.1 L 212.4 140.5 L 214.7 141.2 L 216.9 142.2 L 219.2 143.4 L 221.5 144.9 L 223.8 146.7 L 226.1 148.8 L 228.3 151.1 L 230.6 153.7 L 232.9 156.6 L 235.2 159.7 L 237.5 163.1 L 239.7 166.8 L 242.0 170.8 L 244.3 175.0 L 246.6 179.5 L 248.9 184.3 L 251.1 189.4 L 253.4 194.7 L 255.7 200.3 L 258.0 206.2 L 260.3 212.4 L 262.5 218.8 L 264.8 225.5 L 267.1 232.5 L 269.4 239.7 L 271.7 247.3 L 273.9 255.0 L 276.2 263.1 L 278.5 271.5 L 280.8 280.1 L 283.1 289.0 L 285.3 298.1 L 287.6 307.6 L 289.9 317.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/><line x1=\"142.0\" y1=\"26.0\" x2=\"207.8\" y2=\"140.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"207.8\" y1=\"140.0\" x2=\"142.0\" y2=\"254.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"142.0\" y1=\"140.0\" x2=\"207.8\" y2=\"140.0\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><polyline points=\"150.5,140.0 150.5,131.5 142.0,131.5\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><line x1=\"169.8\" y1=\"178.0\" x2=\"245.8\" y2=\"178.0\" stroke=\"#16a34a\" stroke-width=\"3.2\"/><circle cx=\"142.0\" cy=\"26.0\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"207.8\" cy=\"140.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"142.0\" cy=\"254.0\" r=\"3.0\" fill=\"#1f2937\"/><circle cx=\"142.0\" cy=\"140.0\" r=\"2.8\" fill=\"#e11d48\"/><circle cx=\"169.8\" cy=\"178.0\" r=\"3.4\" fill=\"#16a34a\"/><circle cx=\"245.8\" cy=\"178.0\" r=\"3.4\" fill=\"#16a34a\"/><text x=\"350.0\" y=\"194.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">x</text><text x=\"89.0\" y=\"24.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y</text><text x=\"89.0\" y=\"194.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"148.0\" y=\"20.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#1f2937\">F(1,4)</text><text x=\"214.8\" y=\"135.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\">P(1+√3, 1)</text><text x=\"92.0\" y=\"259.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#1f2937\">N(1,-2)</text><text x=\"124.0\" y=\"145.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">Q</text><text x=\"175.8\" y=\"134.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#e11d48\">60°</text><text x=\"207.8\" y=\"197.0\" font-family=\"SimSun, Microsoft YaHei, sans-serif\" font-size=\"12\" fill=\"#16a34a\" text-anchor=\"middle\">交点距 = 2</text></svg>",
        "caption": "第（3）问：红虚线 $PQ\\perp FN$ 平分等腰 $\\triangle PFN$ 顶角 $120^\\circ$，蓝线新抛物线截 $x$ 轴得绿段长为 $2$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "蓝曲线：平移后的新抛物线 $y=-(x-1-\\sqrt{3})^2+1$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红虚线 $PQ\\perp FN$（$\\angle FPQ=60^\\circ$）"
          },
          {
            "color": "#16a34a",
            "style": "solid",
            "label": "绿粗线段：新抛物线与 $x$ 轴两交点之间的距离为 $2$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）求抛物线解析式、顶点坐标及点 $B$ 与直线 $AC$ 解析式",
        "work": [
          "将 $A(3, 0)$、$C(0, 3)$ 代入 $y=-x^2+bx+c$，得 $\\begin{cases}-9+3b+c=0\\\\c=3\\end{cases}$",
          "解得 $b=2$，$c=3$，$\\therefore$ 抛物线解析式为 $y=-x^2+2x+3$",
          "配方得 $y=-(x-1)^2+4$，$\\therefore$ 顶点 $F$ 的坐标为 $(1, 4)$",
          "令 $y=0$ 得 $-x^2+2x+3=0$，解得 $x_1=3$，$x_2=-1$，故 $B(-1, 0)$",
          "设直线 $AC$ 的解析式为 $y=kx+3$，代入 $A(3, 0)$ 得 $3k+3=0$，解得 $k=-1$，故直线 $AC$ 为 $y=-x+3$"
        ],
        "why": "顺手算出点 $B(-1, 0)$ 和直线 $AC$ 的解析式，第（2）问马上要用。"
      },
      {
        "title": "（2）作铅垂线构造“8字形”相似，列方程求点 $D$ 坐标",
        "work": [
          "过点 $B(-1, 0)$ 作 $y$ 轴的平行线交直线 $AC$ 于点 $H$（图中蓝色虚线），把 $x=-1$ 代入 $y=-x+3$ 得 $y_H=4$，故 $H(-1, 4)$，$BH=4$",
          "设点 $D$ 的坐标为 $(t, -t^2+2t+3)\\,(0<t<3)$，过点 $D$ 作 $y$ 轴的平行线交直线 $AC$ 于点 $G(t, -t+3)$（图中红色虚线）",
          "因为点 $D$ 在第一象限抛物线上且在 $AC$ 上方，故 $DG=(-t^2+2t+3)-(-t+3)=-t^2+3t$",
          "$\\because DG\\parallel BH$，$\\therefore \\triangle DEG\\sim\\triangle BEH$（平行于三角形一边的直线截其他两边的延长线，所得三角形与原三角形相似）",
          "$\\therefore \\dfrac{DG}{BH}=\\dfrac{DE}{BE}=\\dfrac{1}{2}$（相似三角形对应边成比例）",
          "代入 $BH=4$ 得 $DG=\\dfrac{1}{2}\\times 4=2$，即 $-t^2+3t=2$",
          "整理得 $t^2-3t+2=0$，因式分解得 $(t-1)(t-2)=0$，解得 $t_1=1$，$t_2=2$",
          "均满足 $0<t<3$：当 $t=1$ 时 $y=4$；当 $t=2$ 时 $y=3$",
          "$\\therefore$ 点 $D$ 的坐标为 $(1, 4)$ 或 $(2, 3)$"
        ],
        "why": "作两条平行于 $y$ 轴的铅垂线，把斜线段比瞬间转化为竖直线段长度之比，避开了复杂的两点距离公式。"
      },
      {
        "title": "（3）求点 $N$ 坐标并证明 $\\triangle PFN$ 是等腰三角形",
        "work": [
          "平移不改变抛物线的开口大小和方向，故新抛物线解析式为 $y=-(x-m)^2+n$",
          "将 $P(m, n)$ 代入原抛物线得 $n=-(m-1)^2+4$，即 $(m-1)^2=4-n$",
          "把 $x=1$ 代入新抛物线得 $y_N=-(1-m)^2+n=-(m-1)^2+n$",
          "将 $(m-1)^2=4-n$ 代入上式，得 $y_N=-(4-n)+n=2n-4$，即 $N(1, 2n-4)$",
          "过点 $P(m, n)$ 作 $PQ\\perp$ 直线 $x=1$，垂足为 $Q(1, n)$（图中红色虚线）",
          "因为 $m>1$，所以 $4-n=(m-1)^2>0$，即 $y_F>n>y_N$",
          "计算竖直距离：$FQ=4-n$，$QN=n-(2n-4)=4-n$，$\\therefore FQ=QN$",
          "又 $PQ\\perp FN$，$\\therefore PQ$ 是线段 $FN$ 的垂直平分线，$\\therefore PF=PN$（线段垂直平分线上的点到两端点距离相等）"
        ],
        "why": "把 $(m-1)^2=4-n$ 整体代入 $y_N$，立刻揭示出 $FQ=QN=4-n$ 的完美对称结构，从而证明 $PF=PN$。"
      },
      {
        "title": "（3）由 $\\angle FPN=120^\\circ$ 解出 $P(m, n)$ 并求新抛物线与 $x$ 轴的交点距",
        "work": [
          "在等腰 $\\triangle PFN$ 中，$PF=PN$ 且 $PQ\\perp FN$，$\\therefore \\angle FPQ=\\dfrac{1}{2}\\angle FPN=60^\\circ$（等腰三角形三线合一）",
          "在 $\\text{Rt}\\triangle FPQ$ 中，$\\angle FQP=90^\\circ$，$PQ=m-1$，$FQ=4-n$",
          "$\\tan\\angle FPQ=\\dfrac{FQ}{PQ}=\\tan 60^\\circ=\\sqrt{3}$（锐角正切的定义）",
          "$\\therefore 4-n=\\sqrt{3}(m-1)$",
          "与 $4-n=(m-1)^2$ 联立得 $(m-1)^2=\\sqrt{3}(m-1)$",
          "结合 $m>1$（故 $m-1>0$），两边同除以 $m-1$ 得 $m-1=\\sqrt{3}$，解得 $m=1+\\sqrt{3}$",
          "代入 $n=4-(m-1)^2=4-3=1$，故新顶点为 $P(1+\\sqrt{3}, 1)$",
          "$\\therefore$ 新抛物线解析式为 $y=-(x-1-\\sqrt{3})^2+1$",
          "令 $y=0$，得 $(x-1-\\sqrt{3})^2=1$，开平方得 $x-1-\\sqrt{3}=\\pm 1$",
          "解得 $x_1=\\sqrt{3}$，$x_2=2+\\sqrt{3}$，两个交点不同",
          "这两个交点之间的距离为 $x_2-x_1=(2+\\sqrt{3})-\\sqrt{3}=2$",
          "$\\therefore$ 新抛物线与 $x$ 轴存在两个不同的交点，这两个交点之间的距离为 $2$"
        ],
        "why": "新抛物线开口向下且顶点纵坐标 $n=1>0$，必然与 $x$ 轴有两个交点；用顶点式直接开方求两根之差比展开求判别式快得多。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "这两个交点之间的距离为 $2$"
    ],
    "scoring": [
      "（1）正确求出抛物线解析式 $y=-x^2+2x+3$ 得 $2$ 分，正确求出顶点 $(1, 4)$ 得 $1$ 分，共 $3$ 分；",
      "（2）正确构造相似三角形（或用定比分点公式）列出方程 $-t^2+3t=2$ 得 $2$ 分，解出两个点 $D(1, 4)$ 和 $D(2, 3)$ 得 $2$ 分，共 $4$ 分；",
      "（3）求出 $N(1, 2n-4)$ 并证明 $PF=PN$ 得 $2$ 分；利用 $\\angle FPQ=60^\\circ$ 解得 $m=1+\\sqrt{3}$、$n=1$ 得 $2$ 分；判定存在两个交点并求出距离 $2$ 得 $1$ 分，共 $5$ 分。"
    ],
    "check": "检验（2）：对 $D(1,4)$ 和 $B(-1,0)$，按 $BE:ED=2:1$ 分点公式得 $E\\left(\\frac{-1+2\\times 1}{3},\\frac{0+2\\times 4}{3}\\right)=\\left(\\frac{1}{3},\\frac{8}{3}\\right)$，满足 $x+y=3$（在 $AC$ 上）；对 $D(2,3)$ 得 $E(1,2)$ 也满足 $x+y=3$。检验（3）：$F(1,4)$、$P(1+\\sqrt{3},1)$、$N(1,-2)$ 中 $PF=PN=\\sqrt{3+9}=2\\sqrt{3}$，$FN=6$，由余弦定理 $\\cos\\angle FPN=\\frac{12+12-36}{24}=-\\frac{1}{2}\\Rightarrow \\angle FPN=120^\\circ$，无懈可击。",
    "pitfalls": [
      "第（2）问解方程得到 $t=1$ 或 $t=2$ 时，误以为点 $D(1, 4)$ 是顶点就不算第一象限内的点而错误舍去（其实 $1>0, 4>0$ 严格在第一象限内）。",
      "第（3）问在 $\\text{Rt}\\triangle FPQ$ 中把 $\\tan 60^\\circ$ 错写成 $\\dfrac{PQ}{FQ}$ 导致算出 $m=1+\\dfrac{\\sqrt{3}}{3}$。"
    ],
    "summary": "抛物线遇斜线段比用铅垂“8字形”相似；遇顶点在原抛物线上的平移问题，牢记“原顶点与原对称轴交点关于新顶点水平线对称”。"
  },
  "25": {
    "answer": "（1）证明见逐题精讲；（2）① 证明见逐题精讲；② $OF=\\dfrac{6\\sqrt{5}}{5}$；（3）存在最小值，$OG$ 的最小值为 $\\dfrac{3\\sqrt{5}-3}{2}$",
    "knowledge": [
      {
        "name": "射影定理与母子型直角三角形相似",
        "content": "在 $\\text{Rt}\\triangle ABC$ 中（$\\angle ACB=90^\\circ$），斜边上的高 $CD\\perp AB$ 把原三角形分成两个与之相似的小直角三角形，由 $\\triangle CBD\\sim\\triangle ABC$ 直接得出 $BC^2=AB\\cdot BD$。"
      },
      {
        "name": "三角形中位线定理与“定弦定角”隐圆最值",
        "content": "三角形中位线平行于第三边且等于第三边的一半（可将中点动线段转化为端点动线段）。当动点 $F$ 满足 $\\angle BFC=90^\\circ$ 且 $BC$ 为定线段时，点 $F$ 的轨迹是以 $BC$ 为直径的圆弧，圆外定点 $D$ 到圆弧上动点 $F$ 的最短距离为“圆心距 $DH$ 减去半径 $r$”（一箭穿心模型）。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$，$CD\\perp AB$",
        "m": "得到 $\\angle BDC=\\angle ACB=90^\\circ$，与公共角 $\\angle B$ 一起证 $\\triangle CBD\\sim\\triangle ABC$。",
        "at": [
          [
            1,
            "$\\therefore \\angle BDC=\\angle ACB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "正方形 $ABCD$ 的边长为 $6$，点 $O$ 是对角线 $AC$、$BD$ 的交点",
        "m": "算出 $BO=3\\sqrt{2}$、$BD=6\\sqrt{2}$，关键发现 $BO\\cdot BD=36=BC^2$，正好和射影定理的 $BC^2=BF\\cdot BE$ 搭起桥梁。",
        "at": [
          [
            2,
            "得 $BO\\cdot BD=3\\sqrt{2}\\times 6\\sqrt{2}=36=BC^2$"
          ],
          [
            4,
            "因为 $O$ 是 $BD$ 的中点"
          ]
        ]
      },
      {
        "q": "过点 $C$ 作 $CF\\perp BE$，垂足为 $F$",
        "m": "在第（2）问中直接对 $\\text{Rt}\\triangle BCE$ 用射影定理得 $BC^2=BF\\cdot BE$；在第（3）问中推出 $\\angle BFC=90^\\circ$，锁定点 $F$ 在以 $BC$ 为直径的圆弧上。",
        "at": [
          [
            2,
            "由射影定理得 $BC^2=BF\\cdot BE$"
          ],
          [
            4,
            "由 $\\angle BFC=90^\\circ$ 可知，点 $F$ 在以 $BC$ 为直径的圆上"
          ]
        ]
      },
      {
        "q": "$BE=2\\sqrt{10}$",
        "m": "在 $\\text{Rt}\\triangle BCE$ 中用勾股定理算出 $CE=2$，从而 $DE=4$，再套第（2）① 的相似比算出 $OF$。",
        "at": [
          [
            3,
            "代入 $BE=2\\sqrt{10}$，$BC=6$"
          ]
        ]
      },
      {
        "q": "取 $BF$ 的中点 $G$",
        "m": "$O$ 是 $BD$ 中点、$G$ 是 $BF$ 中点，连接 $DF$ 立刻构造中位线 $OG=\\dfrac{1}{2}DF$，把求 $OG$ 最小值转化为求 $DF$ 最小值。",
        "at": [
          [
            4,
            "$OG$ 是 $\\triangle BDF$ 的中位线，$\\therefore OG=\\dfrac{1}{2}DF$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$OG$ 是否存在最小值，若存在，请直接写出最小值",
        "m": "确定点 $F$ 的圆弧轨迹后验证“一箭穿心”交点在有效弧 $OC$ 上，再由 $OG_{\\min}=\\dfrac{1}{2}(DH-r)$ 算出最小值。"
      }
    ],
    "idea": "第（1）问用 AA 证 $\\triangle CBD\\sim\\triangle ABC$ 得出射影定理；第（2）① 问在 $\\text{Rt}\\triangle BCE$ 中用射影定理得 $BC^2=BF\\cdot BE$，同时由正方形对角线得 $BC^2=BO\\cdot BD$，等量代换配公共角证 SAS 相似；② 问先算 $CE=2, DE=4$ 再由相似比求 $OF$；第（3）问连 $DF$ 用中位线得 $OG=\\dfrac{1}{2}DF$，再利用 $\\angle BFC=90^\\circ$ 确定 $F$ 在以 $BC$ 中点 $H$ 为圆心的蓝弧 $OC$ 上，连 $DH$（绿虚线）由“一箭穿心”得最小值。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 232\" role=\"img\" aria-label=\"第25题(2)图解：红底△BOF与蓝底△BED共角∠OBF且夹边成比例\"><rect width=\"300\" height=\"232\" fill=\"#ffffff\"/><polygon points=\"54.0,206.0 222.0,150.0 222.0,38.0\" fill=\"#2563eb\" fill-opacity=\"0.11\"/><polygon points=\"54.0,206.0 138.0,122.0 205.2,155.6\" fill=\"#e11d48\" fill-opacity=\"0.20\"/><path d=\"M 54.0 38.0 L 54.0 206.0 L 222.0 206.0 L 222.0 38.0 Z\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"54.0\" y1=\"38.0\" x2=\"222.0\" y2=\"206.0\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"54.0\" y1=\"206.0\" x2=\"222.0\" y2=\"38.0\" stroke=\"#2563eb\" stroke-width=\"1.7\"/><line x1=\"54.0\" y1=\"206.0\" x2=\"222.0\" y2=\"150.0\" stroke=\"#1f2937\" stroke-width=\"1.7\"/><line x1=\"222.0\" y1=\"206.0\" x2=\"205.2\" y2=\"155.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"138.0\" y1=\"122.0\" x2=\"205.2\" y2=\"155.6\" stroke=\"#e11d48\" stroke-width=\"2.0\"/><polyline points=\"197.1,158.3 199.8,166.4 207.9,163.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M 72.4 187.6 A 26.0 26.0 0 0 1 78.7 197.8\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"38.0\" y=\"35.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"38.0\" y=\"216.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"228.0\" y=\"216.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"228.0\" y=\"35.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"121.0\" y=\"127.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"229.0\" y=\"154.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"201.2\" y=\"145.6\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">F</text><text x=\"236.0\" y=\"98.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\">DE=4</text><text x=\"236.0\" y=\"182.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#64748b\">CE=2</text><text x=\"138.0\" y=\"224.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">BC = 6</text></svg>",
        "caption": "第（2）问：由射影定理与正方形性质得 $BO\\cdot BD=BC^2=BF\\cdot BE$，配公共绿角证红底 $\\triangle BOF\\sim$ 蓝底 $\\triangle BED$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "红底 $\\triangle BOF$（含所求线段 $OF$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "蓝底 $\\triangle BED$（$DE=4$，$BE=2\\sqrt{10}$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "绿弧：两相似三角形的公共夹角 $\\angle OBF=\\angle EBD$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 232\" role=\"img\" aria-label=\"第25题(3)图解：中位线OG=1/2 DF，点F在以BC中点H为圆心的蓝弧OC上，D、F、H共线时DF最小\"><rect width=\"300\" height=\"232\" fill=\"#ffffff\"/><path d=\"M 54.0 38.0 L 54.0 206.0 L 222.0 206.0 L 222.0 38.0 Z\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><line x1=\"54.0\" y1=\"38.0\" x2=\"222.0\" y2=\"206.0\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><line x1=\"54.0\" y1=\"206.0\" x2=\"222.0\" y2=\"38.0\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M 54.0 206.0 A 84.0 84.0 0 0 1 138.0 122.0\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><path d=\"M 138.0 122.0 A 84.0 84.0 0 0 1 222.0 206.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><line x1=\"54.0\" y1=\"206.0\" x2=\"222.0\" y2=\"102.2\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"222.0\" y1=\"206.0\" x2=\"175.6\" y2=\"130.9\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"222.0\" y1=\"38.0\" x2=\"138.0\" y2=\"206.0\" stroke=\"#16a34a\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\"/><line x1=\"222.0\" y1=\"38.0\" x2=\"175.6\" y2=\"130.9\" stroke=\"#e11d48\" stroke-width=\"2.3\"/><line x1=\"138.0\" y1=\"122.0\" x2=\"114.8\" y2=\"168.4\" stroke=\"#e11d48\" stroke-width=\"2.2\"/><circle cx=\"138.0\" cy=\"206.0\" r=\"3.2\" fill=\"#16a34a\"/><circle cx=\"175.6\" cy=\"130.9\" r=\"3.4\" fill=\"#e11d48\"/><circle cx=\"114.8\" cy=\"168.4\" r=\"3.2\" fill=\"#e11d48\"/><circle cx=\"138.0\" cy=\"122.0\" r=\"2.8\" fill=\"#1f2937\"/><text x=\"38.0\" y=\"35.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"38.0\" y=\"216.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"228.0\" y=\"216.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"228.0\" y=\"35.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"121.0\" y=\"126.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"229.0\" y=\"106.2\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">E</text><text x=\"133.0\" y=\"225.0\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><text x=\"183.6\" y=\"132.9\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">F</text><text x=\"100.8\" y=\"184.4\" font-family=\"Times New Roman, Georgia, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">G</text><text x=\"166.0\" y=\"223.0\" font-family=\"Times New Roman, Georgia, serif\" font-size=\"12\" fill=\"#2563eb\">r = 3</text></svg>",
        "caption": "第（3）问：连接红线 $DF$ 得中位线 $OG=\\dfrac{1}{2}DF$；点 $F$ 在以 $BC$ 中点 $H$ 为圆心的蓝弧 $OC$ 上，连绿虚线 $DH$ 与蓝弧交点处 $DF$ 最小",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "红实线：中位线 $OG$ 与第三边 $DF$（$OG=\\dfrac{1}{2}DF$）"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "蓝实弧：动点 $F$ 的有效轨迹（以 $H$ 为圆心、半径 $3$ 的四分之一圆弧 $OC$）"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "绿虚线 $DH$（长 $3\\sqrt{5}$）：与蓝弧交点使 $DF_{\\min}=3\\sqrt{5}-3$"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "（1）证明射影定理结论 ③ $BC^2=AB\\cdot BD$",
        "work": [
          "$\\because CD\\perp AB$，垂足为 $D$，$\\therefore \\angle BDC=90^\\circ$（垂直的定义）",
          "又 $\\because \\angle ACB=90^\\circ$，$\\therefore \\angle BDC=\\angle ACB=90^\\circ$（等量代换）",
          "在 $\\triangle CBD$ 和 $\\triangle ABC$ 中，$\\angle BDC=\\angle ACB$ 且 $\\angle B=\\angle B$（公共角）",
          "$\\therefore \\triangle CBD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore \\dfrac{BC}{AB}=\\dfrac{BD}{BC}$（相似三角形对应边成比例）",
          "交叉相乘得 $BC^2=AB\\cdot BD$（比例的基本性质）"
        ],
        "why": "观察要证的等积式 $BC^2=AB\\cdot BD$，把四条线段分别归入 $\\triangle CBD$ 和 $\\triangle ABC$，发现它们已有公共角和直角，立刻用 AA 证明。"
      },
      {
        "title": "（2）① 迁移射影定理，用 SAS 证明 $\\triangle BOF\\sim\\triangle BED$",
        "work": [
          "在正方形 $ABCD$ 中，$\\angle BCD=90^\\circ$，$BC=CD=6$，对角线 $BD=\\sqrt{2}\\,BC=6\\sqrt{2}$",
          "因为点 $O$ 是对角线 $AC, BD$ 的交点，所以 $BO=\\dfrac{1}{2}BD=3\\sqrt{2}$（正方形对角线互相平分）",
          "计算乘积得 $BO\\cdot BD=3\\sqrt{2}\\times 6\\sqrt{2}=36=BC^2$",
          "在 $\\text{Rt}\\triangle BCE$ 中，$\\angle BCE=90^\\circ$ 且 $CF\\perp BE$ 于点 $F$",
          "由射影定理得 $BC^2=BF\\cdot BE$（第（1）问射影定理结论）",
          "$\\therefore BO\\cdot BD=BF\\cdot BE$（等量代换）",
          "化成比例式得 $\\dfrac{BO}{BE}=\\dfrac{BF}{BD}$",
          "在 $\\triangle BOF$ 和 $\\triangle BED$ 中，$\\dfrac{BO}{BE}=\\dfrac{BF}{BD}$ 且 $\\angle OBF=\\angle EBD$（公共角）",
          "$\\therefore \\triangle BOF\\sim\\triangle BED$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "本题最精妙的桥梁是以 $BC^2=36$ 为中间量，把射影定理的 $BF\\cdot BE$ 与正方形对角线的 $BO\\cdot BD$ 挂起钩来。"
      },
      {
        "title": "（2）② 结合勾股定理与相似比计算 $OF$ 的长",
        "work": [
          "在 $\\text{Rt}\\triangle BCE$ 中，$\\angle BCE=90^\\circ$，代入 $BE=2\\sqrt{10}$，$BC=6$",
          "由勾股定理得 $CE=\\sqrt{BE^2-BC^2}=\\sqrt{(2\\sqrt{10})^2-6^2}=\\sqrt{40-36}=2$",
          "$\\therefore DE=CD-CE=6-2=4$",
          "$\\because \\triangle BOF\\sim\\triangle BED$（第（2）① 问结论）",
          "$\\therefore \\dfrac{OF}{DE}=\\dfrac{BO}{BE}$（相似三角形对应边成比例）",
          "代入 $DE=4$、$BO=3\\sqrt{2}$、$BE=2\\sqrt{10}$，得 $\\dfrac{OF}{4}=\\dfrac{3\\sqrt{2}}{2\\sqrt{10}}$",
          "$\\therefore OF=4\\times\\dfrac{3\\sqrt{2}}{2\\sqrt{10}}=\\dfrac{6}{\\sqrt{5}}=\\dfrac{6\\sqrt{5}}{5}$（分母有理化）"
        ],
        "why": "先算 $CE$ 再用边长 $6$ 减掉得 $DE=4$，直接套用刚刚证明的相似比例式就能算出 $OF$。"
      },
      {
        "title": "（3）中位线转化 + 隐圆“一箭穿心”求 $OG$ 的最小值",
        "work": [
          "存在最小值。连接 $DF$（图中红色实线）",
          "因为 $O$ 是 $BD$ 的中点，$G$ 是 $BF$ 的中点，所以 $OG$ 是 $\\triangle BDF$ 的中位线，$\\therefore OG=\\dfrac{1}{2}DF$（三角形中位线定理）",
          "因此求 $OG$ 的最小值等价于求 $DF$ 的最小值",
          "取 $BC$ 的中点 $H$，则 $BH=CH=3$。由 $\\angle BFC=90^\\circ$ 可知，点 $F$ 在以 $BC$ 为直径的圆上（圆心为 $H$，半径 $HF=3$）",
          "当点 $E$ 从 $C$ 沿边 $CD$ 运动到 $D$ 时，点 $F$ 沿圆弧从点 $C$ 连续运动到点 $O$（图中蓝色四分之一圆弧 $OC$）",
          "连接 $DH$（图中绿色虚线），在 $\\text{Rt}\\triangle DCH$ 中，$\\angle DCH=90^\\circ$，$CH=3$，$CD=6$",
          "由勾股定理得 $DH=\\sqrt{CH^2+CD^2}=\\sqrt{3^2+6^2}=\\sqrt{45}=3\\sqrt{5}$",
          "因为线段 $DH$ 位于 $\\angle OHC=90^\\circ$ 内部，所以线段 $DH$ 与蓝色圆弧 $OC$ 必有交点",
          "由三角形三边关系 $DF+HF\\ge DH$，当且仅当 $D, F, H$ 三点共线（点 $F$ 落在线段 $DH$ 与圆弧 $OC$ 的交点处）时，$DF$ 取最小值 $DF_{\\min}=DH-HF=3\\sqrt{5}-3$",
          "$\\therefore OG_{\\min}=\\dfrac{1}{2}DF_{\\min}=\\dfrac{3\\sqrt{5}-3}{2}$"
        ],
        "why": "看到两个中点 $O, G$ 立刻连第三边 $DF$ 造中位线；看到动点 $F$ 对定边 $BC$ 恒成直角 $90^\\circ$，立刻识别出以 $BC$ 为直径的隐圆轨迹。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$\\therefore OG_{\\min}=\\dfrac{1}{2}DF_{\\min}=\\dfrac{3\\sqrt{5}-3}{2}$"
    ],
    "scoring": [
      "（1）正确证明 $\\triangle CBD\\sim\\triangle ABC$ 并推导出 $BC^2=AB\\cdot BD$，得 $3$ 分；",
      "（2）① 写出 $BC^2=BF\\cdot BE$ 及 $BO\\cdot BD=BC^2$ 得 $2$ 分，证得 $\\triangle BOF\\sim\\triangle BED$ 得 $2$ 分；",
      "（2）② 算出 $CE=2, DE=4$ 得 $1$ 分，代入相似比并分母有理化求得 $OF=\\dfrac{6\\sqrt{5}}{5}$ 得 $2$ 分；",
      "（3）判断存在最小值并正确写出最小值 $\\dfrac{3\\sqrt{5}-3}{2}$，得 $2$ 分。"
    ],
    "check": "检验（3）取等点是否在线段 $CD$ 上：当 $D, F, H$ 共线时，可算得对应点 $E$ 满足 $CE=3(\\sqrt{5}-1)\\approx 3.71$，满足 $0<CE<6$，说明点 $E$ 确实落在线段 $CD$ 内部，最小值 $\\dfrac{3\\sqrt{5}-3}{2}$ 能够取到。",
    "pitfalls": [
      "第（2）① 问想用 AA 证相似却找不出第二组相等角，忽略了第（1）问刚铺垫的射影定理（通过 $BC^2$ 桥梁证 SAS 相似）。",
      "第（3）问算出 $DF_{\\min}=3\\sqrt{5}-3$ 后忘记乘中位线的 $\\dfrac{1}{2}$，直接写成了 $3\\sqrt{5}-3$。"
    ],
    "summary": "压轴题前后问紧密递进：第（1）问射影定理给第（2）问铺 $BC^2$ 桥梁证 SAS，第（3）问双中点连第三边造中位线，再靠“定弦对直角”隐圆一箭穿心求最值。"
  }
} };
})();
