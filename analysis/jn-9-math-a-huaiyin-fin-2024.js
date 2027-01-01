/* 2024 年 1 月济南市槐荫区九年级（上）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-huaiyin-fin-2024"] = { q: {
  "1": {
    "answer": "B",
    "knowledge": [
      {
        "name": "成比例线段",
        "content": "四条线段 $a$，$b$，$c$，$d$ 按顺序成比例，就是前两条线段的比等于后两条线段的比，写作 $\\dfrac{a}{b}=\\dfrac{c}{d}$。题目说四条线段是成比例线段、已知其中三条求第四条时用。"
      }
    ],
    "keys": [
      {
        "q": "$a$，$b$，$c$，$d$ 是成比例线段",
        "m": "按给出的顺序写比例式，得 $\\dfrac{a}{b}=\\dfrac{c}{d}$。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{a}{b}=\\dfrac{c}{d}$（成比例线段的定义）"
          ]
        ]
      },
      {
        "q": "$b=3\\text{cm}$，$c=6\\text{cm}$，$d=9\\text{cm}$",
        "m": "把这三个数代入比例式，就能求出 $a$。",
        "at": [
          [
            1,
            "$\\dfrac{a}{3}=\\dfrac{6}{9}$（代入 $b=3$，$c=6$，$d=9$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "线段 $a$ 的长度",
        "m": "解出 $a$ 并带单位 $\\text{cm}$。"
      }
    ],
    "idea": "按线段给出的顺序写出比例式，代入已知的三条线段长度求出 $a$。",
    "steps": [
      {
        "title": "列比例式求 $a$",
        "work": [
          "$\\because$ 四条线段 $a$，$b$，$c$，$d$ 是成比例线段",
          "$\\therefore\\dfrac{a}{b}=\\dfrac{c}{d}$（成比例线段的定义）",
          "$\\dfrac{a}{3}=\\dfrac{6}{9}$（代入 $b=3$，$c=6$，$d=9$）",
          "$\\dfrac{a}{3}=\\dfrac{2}{3}$（把 $\\dfrac{6}{9}$ 约分）",
          "$a=2$（两边都乘 $3$）",
          "$\\therefore$ 线段 $a$ 的长度为 $2\\text{cm}$"
        ],
        "why": "四条线段按顺序成比例，直接对应 $\\dfrac{a}{b}=\\dfrac{c}{d}$，代入已知数就能算出 $a$。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 线段 $a$ 的长度为 $2\\text{cm}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $a$ 算成 $1\\text{cm}$ 时，$\\dfrac{a}{b}=\\dfrac{1}{3}$，而 $\\dfrac{c}{d}=\\dfrac{6}{9}=\\dfrac{2}{3}$，两个比不相等。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$a=2\\text{cm}$ 时，$\\dfrac{2}{3}=\\dfrac{6}{9}$，四条线段按顺序成比例。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若错把 $b=3$ 代成 $6$，算成 $6\\times 6\\div 9=4$ 会得到 $4\\text{cm}$，此时 $\\dfrac{4}{3}\\ne\\dfrac{6}{9}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$a=8\\text{cm}$ 时 $\\dfrac{8}{3}$ 远大于 $\\dfrac{6}{9}$，两个比不相等。"
      }
    ],
    "check": "交叉相乘验一遍：$ad=2\\times 9=18$，$bc=3\\times 6=18$，外项之积等于内项之积，正确。",
    "pitfalls": [
      "不按题目给出的顺序写比例式，写成 $\\dfrac{a}{c}=\\dfrac{d}{b}$ 会算错结果。成比例线段必须按字母先后顺序排列。"
    ],
    "summary": "已知四条线段 $a$，$b$，$c$，$d$ 成比例，先写出 $\\dfrac{a}{b}=\\dfrac{c}{d}$，再代入已知数求解。"
  },
  "2": {
    "answer": "D",
    "knowledge": [
      {
        "name": "圆周角定理",
        "content": "在同圆或等圆中，同弧或等弧所对的圆周角等于这条弧所对圆心角的一半；反过来，同弧所对的圆心角等于圆周角的 $2$ 倍。圆里同时出现圆周角和圆心角，且圆周角与圆心角对着同一条弧时用。"
      }
    ],
    "keys": [
      {
        "q": "点 $B$，$C$，$D$ 在 $\\odot O$ 上",
        "m": "点 $O$ 是圆心，点 $B$，$C$，$D$ 在圆上，所以 $\\angle BCD$ 是圆周角，$\\angle BOD$ 是圆心角。",
        "at": [
          [
            1,
            "$\\angle BCD$ 是 $\\overset{\\frown}{BD}$ 所对的圆周角，$\\angle BOD$ 是 $\\overset{\\frown}{BD}$ 所对的圆心角"
          ]
        ]
      },
      {
        "q": "$\\angle BCD=30^\\circ$",
        "m": "知道了圆周角的度数，乘 $2$ 就是同弧所对圆心角的度数。",
        "at": [
          [
            1,
            "$\\because\\angle BCD=30^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle BOD$ 的度数",
        "m": "求 $\\overset{\\frown}{BD}$ 所对的圆心角 $\\angle BOD$。"
      }
    ],
    "idea": "先看清 $\\angle BCD$ 和 $\\angle BOD$ 对着同一条弧 $\\overset{\\frown}{BD}$，再用“同弧所对的圆心角等于圆周角的 $2$ 倍”直接计算。",
    "steps": [
      {
        "title": "用圆周角定理求 $\\angle BOD$",
        "work": [
          "在 $\\odot O$ 中，$\\angle BCD$ 是 $\\overset{\\frown}{BD}$ 所对的圆周角，$\\angle BOD$ 是 $\\overset{\\frown}{BD}$ 所对的圆心角",
          "$\\because\\angle BCD=30^\\circ$",
          "$\\therefore\\angle BOD=2\\angle BCD=2\\times 30^\\circ=60^\\circ$（同弧所对的圆心角等于圆周角的 $2$ 倍）"
        ],
        "why": "$\\angle BCD$ 的顶点 $C$ 在圆上，$\\angle BOD$ 的顶点 $O$ 在圆心，两条边都经过点 $B$ 和点 $D$，正好对着同一条劣弧 $\\overset{\\frown}{BD}$。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\angle BOD=2\\angle BCD=2\\times 30^\\circ=60^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把圆周角的 $2$ 倍算错了，$2\\times 30^\\circ$ 是 $60^\\circ$，不是 $75^\\circ$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "圆心角是圆周角的 $2$ 倍，由 $30^\\circ$ 乘 $2$ 得不到 $70^\\circ$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "圆心角是圆周角的 $2$ 倍，由 $30^\\circ$ 乘 $2$ 得不到 $65^\\circ$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\angle BOD$ 与 $\\angle BCD$ 都对 $\\overset{\\frown}{BD}$，$\\angle BOD=2\\times 30^\\circ=60^\\circ$。"
      }
    ],
    "pitfalls": [
      "把圆心角和圆周角的倍数关系记反，错用 $30^\\circ\\div 2$ 得到 $15^\\circ$。圆心角顶点在圆心，开口更大，是圆周角的 $2$ 倍。"
    ],
    "summary": "圆里求角先找两个角对着哪条弧，同弧所对的圆心角是圆周角的 $2$ 倍。"
  },
  "3": {
    "answer": "C",
    "knowledge": [
      {
        "name": "相似三角形周长的比等于相似比",
        "content": "两个三角形相似时，两个三角形的周长之比等于对应边之比（相似比）。用“$\\sim$”写相似时，对应顶点写在相同位置。已知一对对应边和一个三角形的周长、求另一个三角形的周长时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle ABC\\sim\\triangle DEF$",
        "m": "顶点 $A$ 对 $D$、$B$ 对 $E$，所以 $AB$ 与 $DE$ 是对应边，周长的比等于 $\\dfrac{AB}{DE}$。",
        "at": [
          [
            1,
            "$\\because\\triangle ABC\\sim\\triangle DEF$"
          ]
        ]
      },
      {
        "q": "$AB=3$，$DE=6$",
        "m": "相似比是 $\\dfrac{AB}{DE}=\\dfrac{3}{6}=\\dfrac{1}{2}$，$\\triangle DEF$ 的每条边都是 $\\triangle ABC$ 对应边的 $2$ 倍。",
        "at": [
          [
            1,
            "$\\dfrac{AB}{DE}=\\dfrac{3}{6}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 的周长为 $20$",
        "m": "代入周长比例式就能算出 $\\triangle DEF$ 的周长。",
        "at": [
          [
            2,
            "$\\dfrac{20}{C_{\\triangle DEF}}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle DEF$ 的周长",
        "m": "用周长比等于相似比列式求解。"
      }
    ],
    "idea": "先用对应边 $AB$ 和 $DE$ 求出相似比，再根据周长比等于相似比求出 $\\triangle DEF$ 的周长。",
    "steps": [
      {
        "title": "求相似比",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle DEF$，$AB=3$，$DE=6$",
          "$\\therefore$ 相似比为 $\\dfrac{AB}{DE}=\\dfrac{3}{6}=\\dfrac{1}{2}$（相似三角形对应边的比等于相似比）"
        ],
        "why": "$A$ 和 $D$、$B$ 和 $E$ 分别排在第一、二位，$AB$ 和 $DE$ 正好是一组对应边。"
      },
      {
        "title": "求 $\\triangle DEF$ 的周长",
        "work": [
          "设 $\\triangle DEF$ 的周长为 $C_{\\triangle DEF}$",
          "$\\because\\triangle ABC\\sim\\triangle DEF$",
          "$\\therefore\\dfrac{C_{\\triangle ABC}}{C_{\\triangle DEF}}=\\dfrac{AB}{DE}$（相似三角形周长的比等于相似比）",
          "$\\dfrac{20}{C_{\\triangle DEF}}=\\dfrac{1}{2}$（代入 $C_{\\triangle ABC}=20$，相似比 $\\dfrac{1}{2}$）",
          "$C_{\\triangle DEF}=20\\times 2=40$（交叉相乘）"
        ],
        "why": "题目问的是周长，周长的比直接等于相似比，不需要平方。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$C_{\\triangle DEF}=20\\times 2=40$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "既把相似比用反，又错把周长比当成相似比的平方，算成 $20\\div 4=5$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把相似比用反了，算成 $20\\times\\dfrac{1}{2}=10$。$DE=6$ 大于 $AB=3$，$\\triangle DEF$ 的周长应该比 $20$ 大。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$DE$ 是 $AB$ 的 $2$ 倍，所以 $\\triangle DEF$ 的周长是 $20\\times 2=40$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把周长的比误当成面积的比（相似比的平方），算成 $20\\times 2^2=80$。"
      }
    ],
    "pitfalls": [
      "把周长比和面积比记混，用 $20\\times 2^2=80$ 会错选 D。周长比等于相似比，面积比才等于相似比的平方。"
    ],
    "summary": "相似三角形求周长：先按对应顶点顺序算相似比，再用周长比等于相似比列式。"
  },
  "4": {
    "answer": "B",
    "knowledge": [
      {
        "name": "单循环与双循环比赛场数公式",
        "content": "有 $x$ 支队伍参赛时，每支队伍要和其余 $(x-1)$ 支队伍比赛。双循环制每两队赛两场，总场数是 $x(x-1)$；单循环制每两队只赛一场，总场数是 $\\dfrac{1}{2}x(x-1)$。根据比赛总场数列方程时用。"
      }
    ],
    "keys": [
      {
        "q": "双循环制（每两队之间都进行两场比赛）",
        "m": "每支队伍都要和其余队伍打主客两场，不需要除以 $2$。",
        "at": [
          [
            1,
            "每两队之间赛两场，所以总场数为 $x(x-1)$ 场"
          ]
        ]
      },
      {
        "q": "比赛总场数为 $380$ 场",
        "m": "把总场数的式子令成 $380$，就是要求的方程。",
        "at": [
          [
            1,
            "$x(x-1)=380$"
          ]
        ]
      },
      {
        "q": "设参赛队伍有 $x$ 支",
        "m": "每支队伍不能和自己比赛，所以要和其余 $(x-1)$ 支队伍各赛两场。",
        "at": [
          [
            1,
            "每支队伍要和其余 $(x-1)$ 支队伍比赛"
          ]
        ]
      },
      {
        "goal": true,
        "q": "可列方程为",
        "m": "写出关于 $x$ 的方程，不需要解出 $x$。"
      }
    ],
    "idea": "先算每支队伍作为主队要打几场，再乘队伍总数 $x$，令总场数等于 $380$。",
    "steps": [
      {
        "title": "根据双循环赛制列方程",
        "work": [
          "共有 $x$ 支参赛队伍，每支队伍要和其余 $(x-1)$ 支队伍比赛",
          "如果每支队伍按顺序和其余 $(x-1)$ 支队伍各赛一场，共算得 $x(x-1)$ 场，这时甲对乙和乙对甲各算了一次，正好是每两队之间赛两场",
          "每两队之间赛两场，所以总场数为 $x(x-1)$ 场",
          "根据比赛总场数为 $380$ 场，可列方程为 $x(x-1)=380$"
        ],
        "why": "双循环里甲和乙要赛两场，正好对应“甲作为第一队碰乙”和“乙作为第一队碰甲”各一场，不用再除以 $2$，也不用再乘 $2$。"
      }
    ],
    "end": [
      1,
      "根据比赛总场数为 $380$ 场，可列方程为 $x(x-1)=380$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$\\dfrac{1}{2}x(x-1)=380$ 是单循环制（每两队只赛一场）的方程，不是双循环制。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "双循环制下每两队赛两场，总场数正好是 $x(x-1)$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$x(x-1)$ 已经把每两队算了两场，再乘 $2$ 变成每两队赛四场了。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$x^2$ 把每支队伍和自己比赛的情况也算进去了，应该减 $1$。"
      }
    ],
    "check": "代入小数字验一遍：假设有 $3$ 支队伍甲、乙、丙，双循环赛有甲乙、乙甲、甲丙、丙甲、乙丙、丙乙共 $6$ 场，而 $3\\times(3-1)=6$，公式正确。",
    "pitfalls": [
      "看到“每两队之间都进行两场比赛”，在 $x(x-1)$ 前面又多乘一个 $2$，会错选 C。记住单循环是 $\\dfrac{1}{2}x(x-1)$，双循环乘 $2$ 刚好消去 $\\dfrac{1}{2}$ 得到 $x(x-1)$。"
    ],
    "summary": "比赛场数问题：单循环用 $\\dfrac{1}{2}x(x-1)$，双循环用 $x(x-1)$，不确定时用 $3$ 支队伍试算最稳妥。"
  },
  "5": {
    "answer": "D",
    "knowledge": [
      {
        "name": "锐角三角函数（正弦与余弦）",
        "content": "在直角三角形中，一个锐角的正弦等于这个角的对边除以斜边，余弦等于这个角的邻边除以斜边。特别地，$\\sin 60^\\circ=\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$。已知直角三角形的斜边和一个锐角，求直角边时用。"
      },
      {
        "name": "平行线的性质",
        "content": "两直线平行，内错角相等。题目里有水面和水平面两条水平线时，想到水面与水平面互相平行。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$",
        "m": "矩形的四个角都是直角，所以 $\\angle ABC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$AB=18\\text{cm}$",
        "m": "$AB$ 是直角三角形 $ABF$ 的斜边。",
        "at": [
          [
            2,
            "$\\therefore BF=AB\\cdot\\sin 60^\\circ$"
          ]
        ]
      },
      {
        "q": "水杯底面 $BC$ 与水平面的夹角为 $30^\\circ$",
        "m": "结合 $\\angle ABC=90^\\circ$，可以求出 $AB$ 与水平面的夹角是 $60^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 底面 $BC$ 与水平面的夹角为 $30^\\circ$"
          ]
        ]
      },
      {
        "q": "水面 $AE$ 水平，$BF\\perp AE$ 于点 $F$",
        "src": "题图",
        "m": "$AE$ 与水平面平行，且 $\\angle AFB=90^\\circ$，$\\triangle ABF$ 是直角三角形。",
        "at": [
          [
            1,
            "$\\because$ 水面 $AE$ 与水平面平行"
          ],
          [
            2,
            "在 $\\mathrm{Rt}\\triangle ABF$ 中，$\\angle AFB=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "杯中水的最大深度 $BF$ 长",
        "m": "在 $\\mathrm{Rt}\\triangle ABF$ 中用三角函数求 $BF$。"
      }
    ],
    "idea": "先用平角和矩形直角算出 $AB$ 与水平面的夹角，再利用水面与水平面平行得到 $\\angle BAF=60^\\circ$，最后在 $\\mathrm{Rt}\\triangle ABF$ 中求 $BF$。",
    "steps": [
      {
        "title": "求 $\\angle BAF$ 的度数",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle ABC=90^\\circ$（矩形的四个角都是直角）",
          "$\\because$ 底面 $BC$ 与水平面的夹角为 $30^\\circ$，点 $B$ 在水平面上",
          "$\\therefore$ 边 $AB$ 与水平面左侧的夹角为 $180^\\circ-90^\\circ-30^\\circ=60^\\circ$（平角是 $180^\\circ$）",
          "$\\because$ 水面 $AE$ 与水平面平行",
          "$\\therefore\\angle BAF=60^\\circ$（两直线平行，内错角相等）"
        ],
        "why": "题图里 $30^\\circ$ 在水杯底部的水平线上，而要求的 $BF$ 在 $\\triangle ABF$ 里，要先把角度转到 $\\triangle ABF$ 内部。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle ABF$ 中求 $BF$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABF$ 中，$\\angle AFB=90^\\circ$，$\\angle BAF=60^\\circ$，$AB=18\\text{cm}$",
          "$\\because\\sin\\angle BAF=\\dfrac{BF}{AB}$（锐角正弦等于对边比斜边）",
          "$\\therefore BF=AB\\cdot\\sin 60^\\circ$（两边都乘 $AB$，并代入 $\\angle BAF=60^\\circ$）",
          "$BF=18\\times\\dfrac{\\sqrt{3}}{2}=9\\sqrt{3}$（$\\text{cm}$）"
        ],
        "why": "直角三角形 $ABF$ 中，斜边 $AB$ 已知，要求的是 $60^\\circ$ 角的对边 $BF$，正好用正弦。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$BF=18\\times\\dfrac{\\sqrt{3}}{2}=9\\sqrt{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$9$ 是 $AF$ 的长（$18\\times\\cos 60^\\circ=9$），错把 $30^\\circ$ 当成 $\\angle BAF$ 也会算成 $18\\times\\sin 30^\\circ=9$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $\\sin 60^\\circ$ 记错或估算错误才会得到 $15$，精确值是 $9\\sqrt{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $\\sin 60^\\circ$ 误用成 $\\dfrac{\\sqrt{3}}{3}$（即 $\\tan 30^\\circ$），算成 $18\\times\\dfrac{\\sqrt{3}}{3}=6\\sqrt{3}$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\angle BAF=60^\\circ$，$BF=AB\\cdot\\sin 60^\\circ=9\\sqrt{3}$。"
      }
    ],
    "check": "换一种转角方法验：过点 $B$ 的深度线段 $BF$ 垂直于水平面，所以 $\\angle FBC=90^\\circ-30^\\circ=60^\\circ$，进而 $\\angle ABF=90^\\circ-60^\\circ=30^\\circ$，那么 $AF=\\dfrac{1}{2}AB=9$，由勾股定理得 $BF=\\sqrt{18^2-9^2}=\\sqrt{243}=9\\sqrt{3}$，结果一致。",
    "pitfalls": [
      "不看角度位置，直接拿 $30^\\circ$ 当 $\\angle BAF$，算出 $18\\times\\sin 30^\\circ=9$ 会错选 A。"
    ],
    "summary": "水杯倾斜问题：水面永远与水平面平行，利用平角和平行线把已知角转进包含水深的直角三角形里，再用三角函数求解。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "菱形的对角线性质",
        "content": "菱形的对角线互相垂直且平分，把菱形分成四个全等的直角三角形。已知两条对角线长，求边长时用。"
      },
      {
        "name": "菱形的两种面积算法（等面积法）",
        "content": "菱形的面积既等于“两条对角线乘积的一半”，又等于“底乘高”。已知两条对角线长求菱形的高时，把两种面积写相等就能算出高。"
      }
    ],
    "keys": [
      {
        "q": "菱形中国结",
        "m": "菱形的对角线互相垂直平分，且面积既可以用对角线算，也可以用底乘高算。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ],
          [
            2,
            "$S_{\\text{菱形}ABCD}=\\dfrac{1}{2}\\times AC\\times BD$"
          ]
        ]
      },
      {
        "q": "$BD=12\\text{cm}$，$AC=16\\text{cm}$",
        "m": "对角线的一半分别是 $6\\text{cm}$ 和 $8\\text{cm}$，用勾股定理能算出边长 $AB$。",
        "at": [
          [
            1,
            "$OA=\\dfrac{1}{2}AC=8$，$OB=\\dfrac{1}{2}BD=6$"
          ],
          [
            2,
            "$\\therefore\\dfrac{1}{2}\\times 16\\times 12=10\\times EF$"
          ]
        ]
      },
      {
        "q": "直线 $EF\\perp AB$ 交两对边于点 $E$，$F$",
        "m": "菱形对边 $AB\\parallel CD$，垂直于两条平行对边的线段 $EF$ 就是菱形的高。",
        "at": [
          [
            2,
            "$\\because AB\\parallel CD$，$EF\\perp AB$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$EF$ 的长",
        "m": "用等面积法求出高 $EF$。"
      }
    ],
    "idea": "先用对角线的一半和勾股定理求出菱形的边长 $AB$，再用菱形的两种面积公式相等求出高 $EF$。",
    "steps": [
      {
        "title": "求菱形的边长 $AB$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形，对角线 $AC$ 与 $BD$ 相交于点 $O$",
          "$\\therefore AC\\perp BD$，$OA=\\dfrac{1}{2}AC=8$，$OB=\\dfrac{1}{2}BD=6$（菱形的对角线互相垂直且平分）",
          "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle AOB=90^\\circ$",
          "$\\therefore AB=\\sqrt{OA^2+OB^2}=\\sqrt{8^2+6^2}=\\sqrt{100}=10$（$\\text{cm}$）（勾股定理）"
        ],
        "why": "要用“底乘高”算菱形的面积，先要知道底边 $AB$ 的长度。"
      },
      {
        "title": "用等面积法求 $EF$",
        "work": [
          "$\\because AB\\parallel CD$，$EF\\perp AB$",
          "$\\therefore EF$ 是菱形 $ABCD$ 的边 $AB$ 上的高（平行线间垂线段的长就是高）",
          "$S_{\\text{菱形}ABCD}=\\dfrac{1}{2}\\times AC\\times BD$，同时 $S_{\\text{菱形}ABCD}=AB\\times EF$",
          "$\\therefore\\dfrac{1}{2}\\times 16\\times 12=10\\times EF$（代入 $AC=16$，$BD=12$，$AB=10$）",
          "$96=10EF$",
          "$EF=\\dfrac{96}{10}=\\dfrac{48}{5}$（$\\text{cm}$）（两边都除以 $10$ 并约分）"
        ],
        "why": "同一个菱形用两种方法算出的面积一定相等，列等式就能一步求出高 $EF$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$EF=\\dfrac{96}{10}=\\dfrac{48}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$8\\text{cm}$ 是对角线 $AC$ 的一半 $OA$，不是两对边之间的高 $EF$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$10\\text{cm}$ 是菱形的边长 $AB$，求出边长后忘记继续求高会错选 B。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "菱形面积是 $96\\text{cm}^2$，边长是 $10\\text{cm}$，高 $EF=\\dfrac{96}{10}=\\dfrac{48}{5}\\text{cm}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "用对角线算面积时漏乘 $\\dfrac{1}{2}$，把面积算成 $16\\times 12=192$，再除以 $10$ 会得到 $\\dfrac{96}{5}\\text{cm}$。"
      }
    ],
    "check": "题图中 $EF$ 经过对角线交点 $O$，在 $\\mathrm{Rt}\\triangle AOB$ 中，斜边上的高 $OE=\\dfrac{OA\\times OB}{AB}=\\dfrac{8\\times 6}{10}=\\dfrac{24}{5}\\text{cm}$；由菱形的中心对称性得 $OF=OE$，所以 $EF=2OE=\\dfrac{48}{5}\\text{cm}$，结果一致。",
    "pitfalls": [
      "用对角线算菱形面积时漏掉 $\\dfrac{1}{2}$，算出面积 $192$，会错选 D。"
    ],
    "summary": "已知菱形的两条对角线求高：先用勾股定理求边长，再用“底乘高等于对角线积的一半”求高。"
  },
  "7": {
    "answer": "A",
    "knowledge": [
      {
        "name": "抛物线的对称性",
        "content": "抛物线上纵坐标相等的两个点关于对称轴对称，对称轴正好在这两个点横坐标的正中间，即 $t=\\dfrac{t_1+t_2}{2}$。抛物线开口向下时，在对称轴处取得最大值。"
      }
    ],
    "keys": [
      {
        "q": "$h=-t^2+bt$",
        "m": "二次项系数 $-1<0$，抛物线开口向下，在对称轴处高度最大；当 $t=0$ 时，$h=0$。",
        "at": [
          [
            1,
            "当 $t=0$ 时，$h=-0^2+b\\times 0=0$"
          ],
          [
            2,
            "$\\because$ 二次项系数 $-1<0$"
          ]
        ]
      },
      {
        "q": "足球被踢出 $9\\text{s}$ 时落地",
        "m": "落地就是高度 $h=0$，说明 $t=9$ 时 $h=0$。",
        "at": [
          [
            1,
            "当 $t=9$ 时，足球落地，高度 $h=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "到达距离地面最大高度时的时间 $t$",
        "m": "求抛物线对称轴对应的 $t$ 值。"
      }
    ],
    "idea": "足球在 $t=0$ 和 $t=9$ 时高度都是 $0$，利用抛物线的对称性直接取这两个时间的中点。",
    "steps": [
      {
        "title": "找出高度为 $0$ 的两个时刻",
        "work": [
          "在 $h=-t^2+bt$ 中，当 $t=0$ 时，$h=-0^2+b\\times 0=0$",
          "当 $t=9$ 时，足球落地，高度 $h=0$"
        ],
        "why": "高度相同的两个点关于抛物线的对称轴对称，找到这两个时刻就能直接定对称轴。"
      },
      {
        "title": "用对称性求到达最大高度的时间",
        "work": [
          "$\\because t=0$ 与 $t=9$ 时的高度 $h$ 相等，都是 $0$",
          "$\\therefore$ 抛物线的对称轴是直线 $t=\\dfrac{0+9}{2}=4.5$（抛物线的对称性）",
          "$\\because$ 二次项系数 $-1<0$，抛物线开口向下",
          "$\\therefore$ 当 $t=4.5\\text{s}$ 时，足球到达距离地面的最大高度"
        ],
        "why": "开口向下的抛物线在顶点处最高，顶点的横坐标就是对称轴。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 当 $t=4.5\\text{s}$ 时，足球到达距离地面的最大高度"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "从踢出（$0\\text{s}$）到落地（$9\\text{s}$）正好对称，中间时刻 $4.5\\text{s}$ 最高。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$3.5$ 不是 $0$ 和 $9$ 的平均数，此时足球还在上升。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$4$ 是把 $9\\div 2$ 错算或取整得到的，准确值是 $4.5$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$3$ 是 $9\\div 3$ 得到的，到达最高点的时间应是总时间的一半，不是三分之一。"
      }
    ],
    "check": "代入求 $b$ 验一遍：把 $t=9$，$h=0$ 代入 $h=-t^2+bt$ 得 $-81+9b=0$，解得 $b=9$；由对称轴公式 $t=-\\dfrac{b}{2a}=-\\dfrac{9}{2\\times(-1)}=4.5$（$\\text{s}$），结果相同。",
    "pitfalls": [
      "看到表达式里含有未知数 $b$ 就以为算不出来。实际上 $t=9$ 时 $h=0$ 既可以直接求 $b=9$，也可以直接用对称性取 $0$ 和 $9$ 的中点。"
    ],
    "summary": "物体沿抛物线从地面起落，到达最高点的时间就是起跳时刻和落地时刻的平均值。"
  },
  "8": {
    "answer": "D",
    "knowledge": [
      {
        "name": "平行线的性质",
        "content": "两直线平行，同位角相等，内错角相等。遇到图形中折角、拐点或几组平行线交错时，过交点作一条与已知边平行的辅助线，就能把远处的角一步步移到一起。"
      }
    ],
    "keys": [
      {
        "q": "在矩形 $ABCD$ 中",
        "m": "矩形的对边平行，所以 $AD\\parallel BC$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$IJ\\parallel KL$",
        "m": "可以把 $\\angle 1$ 沿着平行线转移到 $\\angle 3$ 的上半部分。",
        "at": [
          [
            2,
            "$\\because KL\\parallel IJ$"
          ]
        ]
      },
      {
        "q": "$EF\\parallel GH$",
        "m": "可以把 $\\angle 2$ 沿着平行线转移到 $\\angle 3$ 的下半部分。",
        "at": [
          [
            3,
            "$\\because EF\\parallel GH$"
          ]
        ]
      },
      {
        "q": "$\\angle 1=\\angle 2=30^\\circ$",
        "m": "转移后的两个角都是 $30^\\circ$，合起来就是 $\\angle 3$。",
        "at": [
          [
            2,
            "$\\therefore\\angle ITP=\\angle 1=30^\\circ$"
          ],
          [
            3,
            "$\\therefore\\angle HUP=\\angle 2=30^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle 3$ 的度数",
        "m": "把拆开的两部分度数相加。"
      }
    ],
    "idea": "记 $KL$ 与 $EF$ 的交点为 $P$，过点 $P$ 作水平线 $MN\\parallel AD$，把 $\\angle 3$ 分成上下两部分，分别利用平行线把 $\\angle 1$ 和 $\\angle 2$ 移过来再相加。",
    "steps": [
      {
        "title": "过交点作平行线",
        "work": [
          "设线段 $KL$ 与 $EF$ 相交于点 $P$，过点 $P$ 作 $MN\\parallel AD$（图中红色虚线），交 $AB$ 于点 $M$，交 $CD$ 于点 $N$，交 $IJ$ 于点 $T$，交 $GH$ 于点 $U$",
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore AD\\parallel BC$（矩形的对边平行）",
          "$\\therefore MN\\parallel AD\\parallel BC$（平行于同一条直线的两条直线平行）"
        ],
        "why": "$\\angle 1$ 贴着顶边 $AD$，$\\angle 2$ 贴着底边 $BC$，$\\angle 3$ 夹在中间，过点 $P$ 作一条和 $AD$、$BC$ 都平行的线，就能搭起转角的桥梁。"
      },
      {
        "title": "把 $\\angle 1$ 转移到 $\\angle KPM$",
        "work": [
          "$\\because AD\\parallel MN$",
          "$\\therefore\\angle ITP=\\angle 1=30^\\circ$（两直线平行，内错角相等）",
          "$\\because KL\\parallel IJ$",
          "$\\therefore\\angle KPM=\\angle ITP=30^\\circ$（两直线平行，同位角相等）"
        ],
        "why": "$MN$ 同时与 $IJ$ 和 $KL$ 相交，先用内错角把 $\\angle 1$ 移到点 $T$，再用同位角移到点 $P$。"
      },
      {
        "title": "把 $\\angle 2$ 转移到 $\\angle FPM$，再求 $\\angle 3$",
        "work": [
          "$\\because BC\\parallel MN$",
          "$\\therefore\\angle HUP=\\angle 2=30^\\circ$（两直线平行，内错角相等）",
          "$\\because EF\\parallel GH$",
          "$\\therefore\\angle FPM=\\angle HUP=30^\\circ$（两直线平行，同位角相等）",
          "$\\therefore\\angle 3=\\angle KPM+\\angle FPM=30^\\circ+30^\\circ=60^\\circ$（射线 $PM$ 把 $\\angle 3$ 分成 $\\angle KPM$ 和 $\\angle FPM$ 两部分）"
        ],
        "why": "用同样的平行线转角办法，把贴着底边 $BC$ 的 $\\angle 2$ 移到 $\\angle 3$ 的下半部分，两半相加就得出 $\\angle 3$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore\\angle 3=\\angle KPM+\\angle FPM=30^\\circ+30^\\circ=60^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$30^\\circ$ 只是 $\\angle 3$ 被 $PM$ 分开后的其中一半，忘记加上另一半。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $\\angle 3$ 凭感觉当成 $45^\\circ$，没有用平行线转移角度。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "没有依据，两半都是 $30^\\circ$，合起来是 $60^\\circ$ 不是 $50^\\circ$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\angle 3$ 的上下两半分别等于 $\\angle 1$ 和 $\\angle 2$，共 $30^\\circ+30^\\circ=60^\\circ$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 311.84\"><polygon points=\"57.45,57.45 57.45,254.39 372.55,254.39 372.55,57.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"116.53\" y1=\"57.45\" x2=\"372.55\" y2=\"205.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.45\" y1=\"104.71\" x2=\"316.69\" y2=\"254.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303.05\" y1=\"57.45\" x2=\"57.45\" y2=\"199.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"372.55\" y1=\"127.04\" x2=\"151.98\" y2=\"254.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.45\" y1=\"151.98\" x2=\"372.55\" y2=\"151.98\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M138.53,57.45 A22,22 0 0,1 135.58,68.45\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M260.26,151.98 A20,20 0 0,1 262.94,141.98\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M117.31,151.98 A22,22 0 0,1 120.26,140.98\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M171.03,243.39 A22,22 0 0,1 173.98,254.39\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M312.04,161.98 A20,20 0 0,1 309.36,151.98\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M120.26,162.98 A22,22 0 0,1 117.31,151.98\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"41.45\" y=\"53.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"41.45\" y=\"268.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"378.55\" y=\"268.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"378.55\" y=\"53.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"112.53\" y=\"49.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><text x=\"299.05\" y=\"49.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"41.45\" y=\"109.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">K</text><text x=\"41.45\" y=\"204.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"145.98\" y=\"271.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"312.69\" y=\"271.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">L</text><text x=\"379.55\" y=\"132.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"379.55\" y=\"210.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">J</text><circle cx=\"57.45\" cy=\"151.98\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"39.45\" y=\"156.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"139.31\" cy=\"151.98\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"144.31\" y=\"141.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"280.26\" cy=\"151.98\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"286.26\" y=\"143.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">T</text><circle cx=\"329.36\" cy=\"151.98\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"336.36\" y=\"166.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">U</text><circle cx=\"372.55\" cy=\"151.98\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"379.55\" y=\"156.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><text x=\"150.01\" y=\"73.75\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"185.46\" y=\"248.09\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2</text><text x=\"86.08\" y=\"146.31\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#2563eb\">30°</text><text x=\"86.08\" y=\"167.64\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#16a34a\">30°</text></svg>",
        "caption": "过 $KL$ 与 $EF$ 的交点 $P$ 作 $MN\\parallel AD$，将 $\\angle 1$ 与 $\\angle 2$ 转移到 $\\angle 3$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $P$ 所作的辅助平行线 $MN$（$MN\\parallel AD\\parallel BC$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "相等的蓝色角：$\\angle 1=\\angle ITP=\\angle KPM=30^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的绿色角：$\\angle 2=\\angle HUP=\\angle FPM=30^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "误以为 $\\angle 3$ 直接等于 $\\angle 1$，没有把上下两部分相加，会错选 A。"
    ],
    "summary": "平行线间出现拐角求度数，过拐点作已知平行线的平行线，把角拆成两部分再分别转移。"
  },
  "9": {
    "answer": "B",
    "knowledge": [
      {
        "name": "切线的性质",
        "content": "圆的切线垂直于经过切点的半径。看到题目说直线是圆的切线，马上得出切线与对应半径的夹角是 $90^\\circ$。"
      },
      {
        "name": "弧长公式",
        "content": "半径为 $R$、圆心角为 $n^\\circ$ 的弧长是 $l=\\dfrac{n\\pi R}{180}$。求圆弧长度时，先求出圆心角 $n^\\circ$ 和半径 $R$，再代入公式。"
      }
    ],
    "keys": [
      {
        "q": "过点 $A$，$B$ 的两条切线相交于点 $C$",
        "m": "切线垂直于过切点的半径，所以 $\\angle OAC=90^\\circ$，$\\angle OBC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because CA$，$CB$ 是圆曲线的切线，$OA$，$OB$ 是半径"
          ]
        ]
      },
      {
        "q": "转角 $\\alpha$ 为 $60^\\circ$",
        "m": "看题图，$\\alpha$ 是 $\\angle ACB$ 的邻补角，由此可先求 $\\angle ACB$，再求圆心角 $\\angle AOB$。",
        "at": [
          [
            1,
            "$\\because\\alpha=60^\\circ$，且 $\\alpha$ 与 $\\angle ACB$ 组成平角"
          ]
        ]
      },
      {
        "q": "半径 $OA=1.5\\text{km}$",
        "m": "代入弧长公式里的 $R=1.5$。",
        "at": [
          [
            2,
            "$l=\\dfrac{n\\pi R}{180}=\\dfrac{60\\pi\\times 1.5}{180}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "这段圆曲线 $\\widehat{AB}$ 的长",
        "m": "用弧长公式算出 $\\overset{\\frown}{AB}$ 的长度。"
      }
    ],
    "idea": "先利用两条切线得到两个直角，结合转角 $\\alpha=60^\\circ$ 求出四边形 $OACB$ 中的圆心角 $\\angle AOB$，再代入弧长公式。",
    "steps": [
      {
        "title": "求圆心角 $\\angle AOB$",
        "work": [
          "$\\because CA$，$CB$ 是圆曲线的切线，$OA$，$OB$ 是半径",
          "$\\therefore\\angle OAC=90^\\circ$，$\\angle OBC=90^\\circ$（圆的切线垂直于经过切点的半径）",
          "$\\because\\alpha=60^\\circ$，且 $\\alpha$ 与 $\\angle ACB$ 组成平角",
          "$\\therefore\\angle ACB=180^\\circ-60^\\circ=120^\\circ$（平角是 $180^\\circ$）",
          "在四边形 $OACB$ 中，$\\angle AOB=360^\\circ-\\angle OAC-\\angle OBC-\\angle ACB$（四边形内角和是 $360^\\circ$）",
          "$\\angle AOB=360^\\circ-90^\\circ-90^\\circ-120^\\circ=60^\\circ$"
        ],
        "why": "套弧长公式必须知道圆心角 $\\angle AOB$，而切线给出两个 $90^\\circ$ 角，正好在四边形 $OACB$ 里把 $\\angle AOB$ 算出来。"
      },
      {
        "title": "代入弧长公式求 $\\overset{\\frown}{AB}$ 的长",
        "work": [
          "半径 $R=OA=1.5\\text{km}$，圆心角 $n=60$",
          "$l=\\dfrac{n\\pi R}{180}=\\dfrac{60\\pi\\times 1.5}{180}$（弧长公式）",
          "$l=\\dfrac{90\\pi}{180}=\\dfrac{\\pi}{2}$（$\\text{km}$）（分子、分母同除以 $90$）"
        ],
        "why": "圆心角和半径都已经求出，直接代入弧长公式即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$l=\\dfrac{90\\pi}{180}=\\dfrac{\\pi}{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把弧长公式的分母错记成 $360$（混用了扇形面积公式的分母），算成 $\\dfrac{60\\pi\\times 1.5}{360}=\\dfrac{\\pi}{4}\\text{km}$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "圆心角为 $60^\\circ$，半径为 $1.5\\text{km}$，弧长是 $\\dfrac{60\\pi\\times 1.5}{180}=\\dfrac{\\pi}{2}\\text{km}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把半径 $1.5$ 错用成 $1.5^2=2.25$（混用了扇形面积公式），算成 $\\dfrac{60\\pi\\times 2.25}{180}=\\dfrac{3\\pi}{4}\\text{km}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "直接套了扇形面积公式 $\\dfrac{60\\pi\\times 1.5^2}{360}=\\dfrac{3\\pi}{8}$，求成了扇形面积而不是弧长。"
      }
    ],
    "pitfalls": [
      "把弧长公式 $l=\\dfrac{n\\pi R}{180}$ 和扇形面积公式 $S=\\dfrac{n\\pi R^2}{360}$ 记混，会错选 A、C 或 D。"
    ],
    "summary": "求圆弧长先用切线性质和四边形内角和求出圆心角，再套弧长公式 $l=\\dfrac{n\\pi R}{180}$。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "用方程转化图象交点问题",
        "content": "点 $(x,y)$ 同时满足两个函数关系时，把两个式子的 $y$ 写相等，就能把点的存在问题变成方程在指定范围内有解的问题。"
      },
      {
        "name": "二次函数在给定范围内的最值",
        "content": "求二次函数 $w=a(x-h)^2+k$ 在范围 $m<x<n$ 内的取值范围，先看对称轴 $x=h$ 在不在这个范围内：如果在，最值在顶点处取得，另一个边界看离对称轴更远的端点；注意不含等号的范围两端点本身取不到。"
      }
    ],
    "keys": [
      {
        "q": "纵坐标是横坐标的 $3$ 倍，则称这个点为“三倍点”",
        "m": "“三倍点”满足 $y=3x$。",
        "at": [
          [
            1,
            "设这个“三倍点”的坐标为 $(x,3x)$"
          ]
        ]
      },
      {
        "q": "$y=-x^2-x+c$",
        "m": "把 $y=3x$ 代入抛物线表达式，分离出 $c$ 关于 $x$ 的二次函数。",
        "at": [
          [
            1,
            "$\\therefore 3x=-x^2-x+c$"
          ]
        ]
      },
      {
        "q": "在 $-3<x<1$ 的范围内",
        "m": "$-3<x<1$ 不含等号，$x=-3$ 和 $x=1$ 两个端点都取不到，但中间的 $x=-2$ 可以取到。",
        "at": [
          [
            2,
            "$-3<x<1$"
          ],
          [
            2,
            "端点 $x=1$ 取不到"
          ]
        ]
      },
      {
        "q": "至少存在一个“三倍点”",
        "m": "只要 $c$ 落在函数 $w=x^2+4x$ 在 $-3<x<1$ 内的取值范围内，就一定存在对应的 $x$。",
        "at": [
          [
            1,
            "问题转化为：当 $-3<x<1$ 时，求 $c=x^2+4x$ 的取值范围"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$c$ 的取值范围",
        "m": "写出含等号还是不含等号的不等式。"
      }
    ],
    "idea": "把“三倍点” $y=3x$ 代入抛物线，分离出 $c=x^2+4x$，再配方画出函数 $w=x^2+4x$ 在 $-3<x<1$ 内的图象，读出最低点和最高边界。",
    "steps": [
      {
        "title": "把条件转化成 $c$ 关于 $x$ 的函数",
        "work": [
          "设这个“三倍点”的坐标为 $(x,3x)$",
          "$\\because$ 点 $(x,3x)$ 在二次函数 $y=-x^2-x+c$ 的图象上",
          "$\\therefore 3x=-x^2-x+c$",
          "$c=x^2+4x$（把 $-x^2-x$ 移到左边并合并同类项）",
          "问题转化为：当 $-3<x<1$ 时，求 $c=x^2+4x$ 的取值范围"
        ],
        "why": "把常数 $c$ 单独留在一边，就不用反复画移动的抛物线，只需看固定函数 $w=x^2+4x$ 在 $-3<x<1$ 内能取到哪些值。"
      },
      {
        "title": "配方，结合图象求 $-3<x<1$ 内的取值范围",
        "work": [
          "令 $w=x^2+4x$",
          "$w=x^2+4x+4-4=(x+2)^2-4$（配方）",
          "$\\because$ 二次项系数 $1>0$，抛物线 $w=(x+2)^2-4$ 开口向上，对称轴是直线 $x=-2$，顶点是 $(-2,-4)$",
          "$\\because$ 顶点横坐标 $-2$ 在 $-3<x<1$ 范围内（图中蓝色实心点）",
          "$\\therefore$ 当 $x=-2$ 时，$w$ 取得最小值 $-4$，可以取到等号",
          "再算两个端点处的值：当 $x=-3$ 时，$w=(-3)^2+4\\times(-3)=-3$；当 $x=1$ 时，$w=1^2+4\\times 1=5$",
          "$\\because$ 端点 $x=1$ 离对称轴 $x=-2$ 更远，且端点 $x=1$ 取不到（图中绿色空心圆）",
          "$\\therefore$ 图中红色曲线上纵坐标的范围是 $-4\\le w<5$",
          "$\\therefore c$ 的取值范围是 $-4\\le c<5$"
        ],
        "why": "开口向上的抛物线，离对称轴越远函数值越大；$-2$ 在 $-3<x<1$ 范围内能取到最小值，而上限 $5$ 在端点 $x=1$ 处取不到。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore c$ 的取值范围是 $-4\\le c<5$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "最小值在顶点 $x=-2$ 处取到 $-4$，上限在端点 $x=1$ 处为 $5$ 且取不到，即 $-4\\le c<5$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把右边界错用成了 $x=-3$ 处的值 $-3$，没有比较两个端点 $-3$ 和 $1$ 谁对应的函数值更大。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把联立方程算成了 $-x^2-x+c=0$ 而不是 $3x$，配方得到顶点纵坐标 $-\\dfrac{1}{4}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "同样漏掉了 $y=3x$ 里的 $3x$（把顶点纵坐标算成 $-\\dfrac{1}{4}$），且误把右端点 $x=1$ 直接当成了 $c$ 的上限。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 516.21\"><line x1=\"24\" y1=\"287.9\" x2=\"356\" y2=\"287.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"236.82\" y1=\"492.21\" x2=\"236.82\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M356,287.9 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M236.82,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"24,75.08 24.53,78.26 25.06,81.43 25.6,84.59 26.13,87.74 26.66,90.87 27.19,93.99 27.72,97.1 28.26,100.19 28.79,103.27 29.32,106.33 29.85,109.39 30.38,112.43 30.92,115.45 31.45,118.47 31.98,121.47 32.51,124.45 33.04,127.42 33.58,130.38 34.11,133.33 34.64,136.26 35.17,139.18 35.71,142.09 36.24,144.98 36.77,147.86 37.3,150.73 37.83,153.58 38.37,156.42 38.9,159.25 39.43,162.06 39.96,164.86 40.49,167.65 41.03,170.42 41.56,173.18 42.09,175.93 42.62,178.66 43.15,181.38 43.69,184.09 44.22,186.78 44.75,189.46 45.28,192.13 45.81,194.78 46.35,197.42 46.88,200.05 47.41,202.66 47.94,205.26 48.47,207.85 49.01,210.42 49.54,212.98 50.07,215.53 50.6,218.07 51.13,220.59 51.67,223.09 52.2,225.59 52.73,228.07 53.26,230.54 53.79,232.99 54.33,235.43 54.86,237.86 55.39,240.27 55.92,242.67 56.46,245.06 56.99,247.43 57.52,249.8 58.05,252.14 58.58,254.48 59.12,256.8 59.65,259.11 60.18,261.4 60.71,263.68 61.24,265.95 61.78,268.2 62.31,270.45 62.84,272.67 63.37,274.89 63.9,277.09 64.44,279.28 64.97,281.45 65.5,283.61 66.03,285.76 66.56,287.9 67.1,290.02 67.63,292.13 68.16,294.22 68.69,296.3 69.22,298.37 69.76,300.43 70.29,302.47 70.82,304.5 71.35,306.51 71.88,308.51 72.42,310.5 72.95,312.48 73.48,314.44 74.01,316.39 74.54,318.32 75.08,320.25 75.61,322.15 76.14,324.05 76.67,325.93 77.21,327.8 77.74,329.66 78.27,331.5 78.8,333.33 79.33,335.14 79.87,336.95 80.4,338.73 80.93,340.51 81.46,342.27 81.99,344.02 82.53,345.76 83.06,347.48 83.59,349.19 84.12,350.89 84.65,352.57 85.19,354.24 85.72,355.89 86.25,357.54 86.78,359.17 87.31,360.78 87.85,362.38 88.38,363.97 88.91,365.55 89.44,367.11 89.97,368.66 90.51,370.2 91.04,371.72 91.57,373.23 92.1,374.73 92.63,376.21 93.17,377.68 93.7,379.14 94.23,380.58 94.76,382.01 95.29,383.43 95.83,384.83 96.36,386.22 96.89,387.6 97.42,388.96 97.96,390.31 98.49,391.65 99.02,392.97 99.55,394.28 100.08,395.58 100.62,396.86 101.15,398.13 101.68,399.39 102.21,400.63 102.74,401.86 103.28,403.08 103.81,404.28 104.34,405.47 104.87,406.65 105.4,407.82 105.94,408.97 106.47,410.1 107,411.23 107.53,412.34 108.06,413.43 108.6,414.52 109.13,415.59\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"279.38,75.08 279.48,74.52 279.57,73.96 279.66,73.4 279.76,72.84 279.85,72.28 279.94,71.72 280.04,71.16 280.13,70.59 280.22,70.03 280.32,69.47 280.41,68.91 280.5,68.34 280.6,67.78 280.69,67.22 280.78,66.65 280.87,66.09 280.97,65.52 281.06,64.96 281.15,64.39 281.25,63.82 281.34,63.26 281.43,62.69 281.53,62.12 281.62,61.55 281.71,60.98 281.81,60.41 281.9,59.84 281.99,59.27 282.08,58.7 282.18,58.13 282.27,57.56 282.36,56.99 282.46,56.42 282.55,55.85 282.64,55.27 282.74,54.7 282.83,54.13 282.92,53.55 283.02,52.98 283.11,52.4 283.2,51.83 283.3,51.25 283.39,50.68 283.48,50.1 283.57,49.53 283.67,48.95 283.76,48.37 283.85,47.79 283.95,47.21 284.04,46.64 284.13,46.06 284.23,45.48 284.32,44.9 284.41,44.32 284.51,43.73 284.6,43.15 284.69,42.57 284.78,41.99 284.88,41.41 284.97,40.82 285.06,40.24 285.16,39.66 285.25,39.07 285.34,38.49 285.44,37.9 285.53,37.32 285.62,36.73 285.72,36.15 285.81,35.56 285.9,34.97 286,34.39 286.09,33.8 286.18,33.21 286.27,32.62 286.37,32.03 286.46,31.44\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"109.13,415.59 110.19,417.69 111.26,419.74 112.32,421.73 113.38,423.68 114.45,425.57 115.51,427.4 116.58,429.18 117.64,430.91 118.71,432.59 119.77,434.21 120.83,435.78 121.9,437.3 122.96,438.76 124.03,440.17 125.09,441.53 126.15,442.83 127.22,444.08 128.28,445.28 129.35,446.42 130.41,447.51 131.47,448.55 132.54,449.53 133.6,450.47 134.67,451.34 135.73,452.17 136.79,452.94 137.86,453.66 138.92,454.32 139.99,454.93 141.05,455.49 142.12,456 143.18,456.45 144.24,456.85 145.31,457.2 146.37,457.49 147.44,457.73 148.5,457.91 149.56,458.05 150.63,458.13 151.69,458.15 152.76,458.13 153.82,458.05 154.88,457.91 155.95,457.73 157.01,457.49 158.08,457.2 159.14,456.85 160.21,456.45 161.27,456 162.33,455.49 163.4,454.93 164.46,454.32 165.53,453.66 166.59,452.94 167.65,452.17 168.72,451.34 169.78,450.47 170.85,449.53 171.91,448.55 172.97,447.51 174.04,446.42 175.1,445.28 176.17,444.08 177.23,442.83 178.29,441.53 179.36,440.17 180.42,438.76 181.49,437.3 182.55,435.78 183.62,434.21 184.68,432.59 185.74,430.91 186.81,429.18 187.87,427.4 188.94,425.57 190,423.68 191.06,421.73 192.13,419.74 193.19,417.69 194.26,415.59 195.32,413.43 196.38,411.23 197.45,408.97 198.51,406.65 199.58,404.28 200.64,401.86 201.71,399.39 202.77,396.86 203.83,394.28 204.9,391.65 205.96,388.96 207.03,386.22 208.09,383.43 209.15,380.58 210.22,377.68 211.28,374.73 212.35,371.72 213.41,368.66 214.47,365.55 215.54,362.38 216.6,359.17 217.67,355.89 218.73,352.57 219.79,349.19 220.86,345.76 221.92,342.27 222.99,338.73 224.05,335.14 225.12,331.5 226.18,327.8 227.24,324.05 228.31,320.25 229.37,316.39 230.44,312.48 231.5,308.51 232.56,304.5 233.63,300.43 234.69,296.3 235.76,292.13 236.82,287.9 237.88,283.61 238.95,279.28 240.01,274.89 241.08,270.45 242.14,265.95 243.21,261.4 244.27,256.8 245.33,252.14 246.4,247.43 247.46,242.67 248.53,237.86 249.59,232.99 250.65,228.07 251.72,223.09 252.78,218.07 253.85,212.98 254.91,207.85 255.97,202.66 257.04,197.42 258.1,192.13 259.17,186.78 260.23,181.38 261.29,175.93 262.36,170.42 263.42,164.86 264.49,159.25 265.55,153.58 266.62,147.86 267.68,142.09 268.74,136.26 269.81,130.38 270.87,124.45 271.94,118.47 273,112.43 274.06,106.33 275.13,100.19 276.19,93.99 277.26,87.74 278.32,81.43 279.38,75.08\" stroke=\"#e11d48\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.03\" y1=\"458.15\" x2=\"330.46\" y2=\"458.15\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.03\" y1=\"75.08\" x2=\"330.46\" y2=\"75.08\" stroke=\"#16a34a\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.13\" y1=\"287.9\" x2=\"109.13\" y2=\"415.59\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.69\" y1=\"287.9\" x2=\"151.69\" y2=\"458.15\" stroke=\"#2563eb\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.38\" y1=\"287.9\" x2=\"279.38\" y2=\"75.08\" stroke=\"#16a34a\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.13\" y1=\"284.9\" x2=\"109.13\" y2=\"290.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"151.69\" y1=\"284.9\" x2=\"151.69\" y2=\"290.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"279.38\" y1=\"284.9\" x2=\"279.38\" y2=\"290.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"233.82\" y1=\"458.15\" x2=\"239.82\" y2=\"458.15\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"233.82\" y1=\"75.08\" x2=\"239.82\" y2=\"75.08\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><text x=\"352\" y=\"305.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"244.82\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">w</text><text x=\"242.82\" y=\"303.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"101.13\" y=\"279.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"143.69\" y=\"279.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"275.38\" y=\"303.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"218.82\" y=\"472.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-4</text><text x=\"222.82\" y=\"69.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">5</text><circle cx=\"151.69\" cy=\"458.15\" r=\"3.4\" fill=\"#2563eb\"/><text x=\"159.69\" y=\"474.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(-2, -4)</text><circle cx=\"109.13\" cy=\"415.59\" r=\"3.6\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"46.13\" y=\"429.59\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(-3, -3)</text><circle cx=\"279.38\" cy=\"75.08\" r=\"3.6\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"287.38\" y=\"69.08\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">(1, 5)</text><text x=\"279.13\" y=\"452.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">w = -4</text><text x=\"49.54\" y=\"68.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">w = 5</text></svg>",
        "caption": "函数 $w=x^2+4x$ 在 $-3<x<1$ 内的图象与取值范围",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "$-3<x<1$ 对应的抛物线部分，两端点为空心圆（取不到）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "最小值所在水平线 $w=-4$，在顶点 $(-2,-4)$ 处取到"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "上边界水平线 $w=5$，在空心端点 $(1,5)$ 处取不到"
          }
        ]
      }
    ],
    "check": "挑两个边界附近的数验一遍：$c=-4$ 时，$-x^2-x-4=3x$ 得 $(x+2)^2=0$，$x=-2$ 在 $-3<x<1$ 内，符合；$c=5$ 时，$-x^2-x+5=3x$ 得 $(x+5)(x-1)=0$，$x=-5$ 或 $x=1$，都不在 $-3<x<1$ 内，所以 $c=5$ 取不到。",
    "pitfalls": [
      "只把两个端点 $-3$ 和 $1$ 代入算成 $-3<c<5$，忘了检查对称轴 $x=-2$ 在区间内、真正的最小值是 $-4$。",
      "把 $c=-4$ 写成不带等号，或把 $c<5$ 写成带等号。顶点在 $-3<x<1$ 范围内能取到，不含等号的端点取不到。"
    ],
    "summary": "抛物线在指定区间内存在满足条件的点，把参数分离成关于 $x$ 的二次函数，画简图看顶点和两端点，特别盯紧端点能不能取到等号。"
  },
  "11": {
    "answer": "$a>-4$",
    "knowledge": [
      {
        "name": "一元二次方程根的判别式",
        "content": "一元二次方程 $Ax^2+Bx+C=0$（$A\\ne 0$）的判别式是 $\\Delta=B^2-4AC$。当 $\\Delta>0$ 时，方程有两个不相等的实数根；当 $\\Delta=0$ 时，有两个相等的实数根；当 $\\Delta<0$ 时，没有实数根。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-4x-a=0$",
        "m": "读出系数：二次项系数是 $1$，一次项系数是 $-4$，常数项是 $-a$（带负号）。",
        "at": [
          [
            1,
            "方程 $x^2-4x-a=0$ 中，二次项系数为 $1$，一次项系数为 $-4$，常数项为 $-a$"
          ]
        ]
      },
      {
        "q": "有两个不相等的实数根",
        "m": "必须满足判别式 $\\Delta>0$（不能带等号）。",
        "at": [
          [
            1,
            "$\\because$ 方程有两个不相等的实数根"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$a$ 的取值范围",
        "m": "解关于 $a$ 的不等式。"
      }
    ],
    "idea": "读出方程的三个系数，根据“有两个不相等的实数根”列不等式 $\\Delta>0$ 并求解。",
    "steps": [
      {
        "title": "列判别式不等式并求解",
        "work": [
          "方程 $x^2-4x-a=0$ 中，二次项系数为 $1$，一次项系数为 $-4$，常数项为 $-a$",
          "$\\because$ 方程有两个不相等的实数根",
          "$\\therefore\\Delta=(-4)^2-4\\times 1\\times(-a)>0$（一元二次方程有两个不相等的实数根，判别式大于 $0$）",
          "$16+4a>0$（$(-4)^2=16$，$-4\\times(-a)=+4a$）",
          "$4a>-16$（移项）",
          "$a>-4$（两边都除以 $4$）"
        ],
        "why": "判断实数根的个数，第一步就是算判别式 $\\Delta=B^2-4AC$。"
      }
    ],
    "end": [
      1,
      "$a>-4$"
    ],
    "check": "取 $a=0$（满足 $a>-4$），方程为 $x^2-4x=0$，根是 $0$ 和 $4$，确实有两个不相等的实数根；取 $a=-4$，方程为 $(x-2)^2=0$，两个根相等，所以不能取等号。",
    "pitfalls": [
      "把常数项 $-a$ 漏掉负号当成 $a$，列成 $16-4a>0$ 会错填 $a<4$。",
      "把“有两个不相等的实数根”错列成 $\\Delta\\ge 0$，多写了等号。"
    ],
    "summary": "由实数根个数求字母范围，先把常数项的符号看清，再按“不等写 $>$，相等写 $=$，有实根写 $\\ge$”列判别式。"
  },
  "12": {
    "answer": "$\\dfrac{3}{2}$",
    "knowledge": [
      {
        "name": "反比例函数系数 $k$ 的几何意义",
        "content": "点 $P(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 图象上，过点 $P$ 向 $x$ 轴作垂线，垂足为 $A$，则直角三角形 $PAO$ 的面积等于 $\\dfrac{1}{2}|k|$。不管点 $P$ 在图象的哪个位置，这个面积都是定值。"
      }
    ],
    "keys": [
      {
        "q": "$P$ 是反比例函数 $y=\\frac{3}{x}$ 图象上一点",
        "m": "点 $P(x,y)$ 满足 $xy=3$，且看题图点 $P$ 在第一象限，$x>0$，$y>0$。",
        "at": [
          [
            1,
            "$\\because$ 点 $P(x,y)$ 在反比例函数 $y=\\dfrac{3}{x}$ 的图象上，且在第一象限"
          ]
        ]
      },
      {
        "q": "$PA\\perp x$ 轴于点 $A$",
        "m": "$\\triangle PAO$ 是直角三角形，两条直角边分别是 $OA=x$ 和 $PA=y$。",
        "at": [
          [
            1,
            "$\\because PA\\perp x$ 轴于点 $A$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$S_{\\triangle PAO}=$",
        "m": "用 $\\dfrac{1}{2}\\times OA\\times PA$ 或 $\\dfrac{1}{2}|k|$ 直接求出面积。"
      }
    ],
    "idea": "设出点 $P$ 的坐标，用横、纵坐标表示直角三角形的两条直角边，再利用 $xy=3$ 算出面积。",
    "steps": [
      {
        "title": "用坐标表示直角边求面积",
        "work": [
          "$\\because$ 点 $P(x,y)$ 在反比例函数 $y=\\dfrac{3}{x}$ 的图象上，且在第一象限",
          "$\\therefore x>0$，$y>0$，且 $xy=3$（反比例函数的定义）",
          "$\\because PA\\perp x$ 轴于点 $A$",
          "$\\therefore\\angle PAO=90^\\circ$，$OA=x$，$PA=y$（点 $P$ 在第一象限，横、纵坐标均为正）",
          "$\\therefore S_{\\triangle PAO}=\\dfrac{1}{2}\\times OA\\times PA=\\dfrac{1}{2}xy=\\dfrac{1}{2}\\times 3=\\dfrac{3}{2}$（直角三角形面积等于两直角边乘积的一半）"
        ],
        "why": "两条直角边正好是点 $P$ 的横坐标和纵坐标，横坐标与纵坐标的乘积就是反比例系数 $3$。"
      }
    ],
    "end": [
      1,
      "$\\therefore S_{\\triangle PAO}=\\dfrac{1}{2}\\times OA\\times PA=\\dfrac{1}{2}xy=\\dfrac{1}{2}\\times 3=\\dfrac{3}{2}$"
    ],
    "check": "在曲线上任取一点 $P(1,3)$，这时 $OA=1$，$PA=3$，面积为 $\\dfrac{1}{2}\\times 1\\times 3=\\dfrac{3}{2}$，正确。",
    "pitfalls": [
      "忘记三角形面积公式里的 $\\dfrac{1}{2}$，直接填成 $3$。长方形面积才是 $|k|$，三角形面积是 $\\dfrac{1}{2}|k|$。"
    ],
    "summary": "反比例函数图象上一点向坐标轴作垂线，连原点围成的直角三角形面积永远等于 $\\dfrac{1}{2}|k|$。"
  },
  "13": {
    "answer": "$6\\sqrt{3}$",
    "knowledge": [
      {
        "name": "圆内接正六边形的性质",
        "content": "把圆心和圆内接正六边形的六个顶点连起来，会把正六边形分成 $6$ 个全等的等边三角形，每个等边三角形的边长都等于圆的半径。求正六边形的边长或面积时用。"
      },
      {
        "name": "等边三角形的高与面积",
        "content": "边长为 $a$ 的等边三角形，作底边上的高会把底边平分，用勾股定理可算出高为 $\\dfrac{\\sqrt{3}}{2}a$，面积为 $\\dfrac{\\sqrt{3}}{4}a^2$。"
      }
    ],
    "keys": [
      {
        "q": "直径为 $4\\text{cm}$ 的圆形纸片",
        "m": "直径是 $4\\text{cm}$，所以半径 $R=4\\div 2=2\\text{cm}$。",
        "at": [
          [
            1,
            "圆形纸片的半径 $R=4\\div 2=2$（$\\text{cm}$）"
          ]
        ]
      },
      {
        "q": "剪一个最大正六边形纸片",
        "m": "最大的正六边形就是这个圆的内接正六边形，正六边形的边长等于圆的半径。",
        "at": [
          [
            1,
            "圆内接正六边形的中心角 $\\angle AOB=360^\\circ\\div 6=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "这个正六边形纸片的面积",
        "m": "先求一个等边三角形的面积，再乘 $6$。"
      }
    ],
    "idea": "连接圆心 $O$ 和正六边形一条边的两个端点 $A$，$B$，得到边长为 $2\\text{cm}$ 的等边三角形 $OAB$，作高求出 $\\triangle OAB$ 的面积后再乘 $6$。",
    "steps": [
      {
        "title": "说明 $\\triangle OAB$ 是边长为 $2\\text{cm}$ 的等边三角形",
        "work": [
          "圆形纸片的半径 $R=4\\div 2=2$（$\\text{cm}$）",
          "设圆心为 $O$，正六边形的一条边为 $AB$，连接 $OA$，$OB$（图中红色虚线）",
          "圆内接正六边形的中心角 $\\angle AOB=360^\\circ\\div 6=60^\\circ$",
          "$\\because OA=OB=2\\text{cm}$（同圆的半径相等）",
          "$\\therefore\\triangle OAB$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
          "$\\therefore AB=OA=2\\text{cm}$（等边三角形的三条边相等）"
        ],
        "why": "正六边形被从中心出发的 $6$ 条半径分成 $6$ 个完全一样的三角形，算出一个就能推出全部。"
      },
      {
        "title": "作高求 $\\triangle OAB$ 的面积，再乘 $6$",
        "work": [
          "过点 $O$ 作 $OH\\perp AB$ 于点 $H$（图中蓝色虚线）",
          "$\\because\\triangle OAB$ 是等边三角形，$OH\\perp AB$",
          "$\\therefore AH=BH=\\dfrac{1}{2}AB=1$（$\\text{cm}$）（等腰三角形三线合一）",
          "在 $\\mathrm{Rt}\\triangle OBH$ 中，$\\angle OHB=90^\\circ$",
          "$OH=\\sqrt{OB^2-BH^2}=\\sqrt{2^2-1^2}=\\sqrt{3}$（$\\text{cm}$）（勾股定理）",
          "$S_{\\triangle OAB}=\\dfrac{1}{2}\\times AB\\times OH=\\dfrac{1}{2}\\times 2\\times\\sqrt{3}=\\sqrt{3}$（$\\text{cm}^2$）",
          "$\\therefore S_{\\text{正六边形}}=6\\times S_{\\triangle OAB}=6\\sqrt{3}$（$\\text{cm}^2$）"
        ],
        "why": "要求等边三角形的面积，先作底边上的高把直角三角形造出来，用勾股定理算出高。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore S_{\\text{正六边形}}=6\\times S_{\\triangle OAB}=6\\sqrt{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><polygon points=\"180,180 121.48,281.36 238.52,281.36\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><circle cx=\"180\" cy=\"180\" r=\"117.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><polygon points=\"297.04,180 238.52,78.64 121.48,78.64 62.96,180 121.48,281.36 238.52,281.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"180\" x2=\"121.48\" y2=\"281.36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"180\" x2=\"238.52\" y2=\"281.36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"180\" y1=\"180\" x2=\"180\" y2=\"281.36\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"180,272.36 171,272.36 171,281.36\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M190,197.32 A20,20 0 0,1 170,197.32\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"180\" cy=\"180\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174\" y=\"170\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"121.48\" cy=\"281.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"105.48\" y=\"295.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"238.52\" cy=\"281.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"244.52\" y=\"295.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"180\" cy=\"281.36\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"185\" y=\"276\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><text x=\"134.74\" y=\"232.68\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">2</text></svg>",
        "caption": "连接半径 $OA$，$OB$ 并作高 $OH\\perp AB$，将正六边形分成 $6$ 个等边三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "半径 $OA$，$OB$（长均为 $2\\text{cm}$），$\\angle AOB=60^\\circ$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "$\\triangle OAB$ 的高 $OH$（长 $\\sqrt{3}\\text{cm}$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "其中一个等边三角形 $OAB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把直径 $4\\text{cm}$ 直接当成半径去算，会算出面积 $24\\sqrt{3}\\text{cm}^2$，扩大了 $4$ 倍。"
    ],
    "summary": "圆内接正六边形的面积，等于 $6$ 个边长等于圆半径的等边三角形面积之和。"
  },
  "14": {
    "answer": "3",
    "knowledge": [
      {
        "name": "直角三角形斜边上的中线",
        "content": "直角三角形斜边上的中线等于斜边的一半。看到直角三角形里有斜边的中点，马上把中点和直角顶点连起来。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知直角三角形的斜边和一条直角边，求另一条直角边时用。"
      }
    ],
    "keys": [
      {
        "q": "在矩形 $ABCD$ 中，点 $E$ 为 $BA$ 延长线上一点",
        "m": "$\\angle EBC=90^\\circ$ 且 $\\angle BAG=90^\\circ$，所以 $\\triangle EBC$ 和 $\\triangle ABG$ 都是直角三角形。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形，点 $E$ 在 $BA$ 的延长线上"
          ],
          [
            2,
            "$\\because\\angle BAG=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$F$ 为 $CE$ 的中点",
        "m": "$BF$ 是 $\\mathrm{Rt}\\triangle EBC$ 斜边 $CE$ 上的中线，所以 $BF=\\dfrac{1}{2}CE$。",
        "at": [
          [
            1,
            "$\\because F$ 是斜边 $CE$ 的中点"
          ]
        ]
      },
      {
        "q": "以 $B$ 为圆心，$BF$ 长为半径的圆弧过 $AD$ 与 $CE$ 的交点 $G$",
        "m": "同一段圆弧上的点到圆心的距离相等，所以 $BG=BF$。",
        "at": [
          [
            1,
            "$\\because$ 以 $B$ 为圆心、$BF$ 长为半径的圆弧经过点 $G$"
          ]
        ]
      },
      {
        "q": "$AB=4$，$CE=10$",
        "m": "由 $CE=10$ 算出 $BG=5$，再和 $AB=4$ 一起用勾股定理求 $AG$。",
        "at": [
          [
            1,
            "$\\therefore BF=\\dfrac{1}{2}CE=\\dfrac{1}{2}\\times 10=5$"
          ],
          [
            2,
            "$\\therefore AG=\\sqrt{BG^2-AB^2}=\\sqrt{5^2-4^2}=\\sqrt{9}=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AG=$",
        "m": "在 $\\mathrm{Rt}\\triangle ABG$ 中求出直角边 $AG$。"
      }
    ],
    "idea": "先在 $\\mathrm{Rt}\\triangle EBC$ 中用斜边中线性质算出 $BF=5$，由圆弧半径相等得 $BG=5$，最后在 $\\mathrm{Rt}\\triangle ABG$ 中用勾股定理求 $AG$。",
    "steps": [
      {
        "title": "求 $BF$ 和 $BG$ 的长",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，点 $E$ 在 $BA$ 的延长线上",
          "$\\therefore\\angle EBC=90^\\circ$，$\\angle BAG=\\angle BAD=90^\\circ$（矩形的四个角都是直角，点 $G$ 在 $AD$ 上）",
          "在 $\\mathrm{Rt}\\triangle EBC$ 中，$\\because F$ 是斜边 $CE$ 的中点，$CE=10$",
          "$\\therefore BF=\\dfrac{1}{2}CE=\\dfrac{1}{2}\\times 10=5$（直角三角形斜边上的中线等于斜边的一半）",
          "$\\because$ 以 $B$ 为圆心、$BF$ 长为半径的圆弧经过点 $G$",
          "$\\therefore BG=BF=5$（同圆的半径相等）"
        ],
        "why": "题目给了斜边 $CE$ 的中点 $F$，又以 $BF$ 为半径画弧过点 $G$，这两句话联手把 $CE$ 的长度传给了 $BG$。"
      },
      {
        "title": "在 $\\mathrm{Rt}\\triangle ABG$ 中求 $AG$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABG$ 中，$\\because\\angle BAG=90^\\circ$，$AB=4$，$BG=5$",
          "$\\therefore AG=\\sqrt{BG^2-AB^2}=\\sqrt{5^2-4^2}=\\sqrt{9}=3$（勾股定理）"
        ],
        "why": "直角三角形 $ABG$ 里已知斜边 $BG=5$ 和直角边 $AB=4$，直接用勾股定理就能求 $AG$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AG=\\sqrt{BG^2-AB^2}=\\sqrt{5^2-4^2}=\\sqrt{9}=3$"
    ],
    "pitfalls": [
      "没看出 $\\triangle EBC$ 是直角三角形，想不到 $BF=\\dfrac{1}{2}CE$，卡在不知道 $BG$ 怎么算。"
    ],
    "summary": "题目出现直角三角形加斜边中点，立刻想到斜边中线等于斜边的一半；圆弧经过两点，说明这两点到圆心的距离相等。"
  },
  "15": {
    "answer": "10",
    "knowledge": [
      {
        "name": "垂径定理",
        "content": "垂直于弦的直径平分这条弦。求圆中弦长、弦心距或半径时，过圆心作弦的垂线，再连半径，把问题放到直角三角形里用勾股定理。"
      }
    ],
    "keys": [
      {
        "q": "矩形纸条",
        "m": "纸条的上下两条边互相平行，所以两条弦 $AB\\parallel CD$，纸条的宽 $MN$ 同时垂直于 $AB$ 和 $CD$。",
        "at": [
          [
            1,
            "$\\because$ 纸条是矩形，$AB\\parallel CD$，$MN\\perp CD$"
          ]
        ]
      },
      {
        "q": "该纸条宽 $MN$ 为 $7\\text{cm}$",
        "m": "看题图圆心 $O$ 在 $M$ 和 $N$ 之间，所以 $OM+ON=7\\text{cm}$。",
        "at": [
          [
            2,
            "设 $OM=x$（$\\text{cm}$），则 $ON=7-x$（$\\text{cm}$）"
          ]
        ]
      },
      {
        "q": "$AB=6\\text{cm}$，$CD=8\\text{cm}$",
        "m": "由垂径定理得半弦长 $BN=3\\text{cm}$，$CM=4\\text{cm}$。",
        "at": [
          [
            1,
            "$\\therefore CM=\\dfrac{1}{2}CD=4$（$\\text{cm}$），$BN=\\dfrac{1}{2}AB=3$（$\\text{cm}$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "纸杯的直径",
        "m": "算出半径 $r$ 后，别忘了乘 $2$ 得到直径。"
      }
    ],
    "idea": "过圆心 $O$ 作纸条的宽 $MN$ 并连接半径 $OC$，$OB$，在两个直角三角形中用同一个半径的平方列方程求出 $OM$，再算半径和直径。",
    "steps": [
      {
        "title": "作垂线并连半径，求两条半弦长",
        "work": [
          "过圆心 $O$ 作 $MN\\perp CD$ 于点 $M$，交 $AB$ 于点 $N$（图中蓝色虚线），连接 $OC$，$OB$（图中红色虚线）",
          "$\\because$ 纸条是矩形，$AB\\parallel CD$，$MN\\perp CD$",
          "$\\therefore MN\\perp AB$（垂直于两条平行线中的一条，也垂直于另一条），且 $MN=7\\text{cm}$",
          "$\\therefore CM=\\dfrac{1}{2}CD=4$（$\\text{cm}$），$BN=\\dfrac{1}{2}AB=3$（$\\text{cm}$）（垂径定理）"
        ],
        "why": "要求圆的半径，就要用垂径定理把弦折半，再连半径造出两个直角三角形。"
      },
      {
        "title": "用半径相等列方程求 $OM$",
        "work": [
          "设纸杯杯口的半径为 $r\\text{cm}$，设 $OM=x$（$\\text{cm}$），则 $ON=7-x$（$\\text{cm}$）",
          "在 $\\mathrm{Rt}\\triangle OMC$ 中，$OC^2=OM^2+CM^2$，即 $r^2=x^2+4^2$（勾股定理）",
          "在 $\\mathrm{Rt}\\triangle ONB$ 中，$OB^2=ON^2+BN^2$，即 $r^2=(7-x)^2+3^2$（勾股定理）",
          "$\\therefore x^2+4^2=(7-x)^2+3^2$（都等于 $r^2$）",
          "$x^2+16=49-14x+x^2+9$（展开完全平方）",
          "$16=58-14x$（两边同时减去 $x^2$，右边合并）",
          "$14x=42$（移项、合并）",
          "$x=3$（两边都除以 $14$）"
        ],
        "why": "两个直角三角形的斜边都是半径 $r$，用 $r^2$ 作为桥梁，就能消掉 $r$ 先算出 $x$。"
      },
      {
        "title": "求半径和直径",
        "work": [
          "把 $x=3$ 代入 $r^2=x^2+4^2$，得 $r^2=3^2+4^2=25$",
          "$\\therefore r=5$（$\\text{cm}$）（半径为正数）",
          "$\\therefore$ 纸杯的直径为 $2r=2\\times 5=10$（$\\text{cm}$）"
        ],
        "why": "题目问的是直径，算出半径 $5\\text{cm}$ 后必须乘 $2$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 纸杯的直径为 $2r=2\\times 5=10$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 346.89\"><polygon points=\"210,173.44 210,95.11 105.56,95.11\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"210,173.44 210,277.89 131.67,277.89\" fill=\"#7c3aed\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"37.67,95.11 382.33,95.11 382.33,277.89 37.67,277.89\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"210\" cy=\"173.44\" r=\"130.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"210\" y1=\"95.11\" x2=\"210\" y2=\"277.89\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"173.44\" x2=\"105.56\" y2=\"95.11\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"173.44\" x2=\"131.67\" y2=\"277.89\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"201,95.11 201,104.11 210,104.11\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"201,277.89 201,268.89 210,268.89\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"210\" cy=\"173.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217\" y=\"178.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"105.56\" cy=\"95.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"91.56\" y=\"87.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"314.44\" cy=\"95.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.44\" y=\"87.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"131.67\" cy=\"277.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"117.67\" y=\"294.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"288.33\" cy=\"277.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"293.33\" y=\"294.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"210\" cy=\"95.11\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"215\" y=\"87.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text><circle cx=\"210\" cy=\"277.89\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"215\" y=\"294.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><text x=\"153.78\" y=\"89.11\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"166.83\" y=\"293.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"216\" y=\"139.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">x</text><text x=\"216\" y=\"230.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">7 - x</text><text x=\"143.78\" y=\"144.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">r</text><text x=\"154.83\" y=\"223.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">r</text></svg>",
        "caption": "过圆心 $O$ 作宽 $MN$ 垂直于两弦，并连接半径 $OC$，$OB$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "两条半径 $OC$，$OB$（长度均为 $r$）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "纸条宽 $MN=7\\text{cm}$，垂直平分弦 $CD$ 和 $AB$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle OMC$，用来表示 $r^2=x^2+4^2$"
          },
          {
            "color": "#7c3aed",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle ONB$，用来表示 $r^2=(7-x)^2+3^2$"
          }
        ]
      }
    ],
    "check": "顺便检查圆心会不会在两弦同侧：若在同侧，则 $ON-OM=7$；因为 $ON>OM\\ge 0$，所以 $(ON-OM)^2\\le ON^2-OM^2=(r^2-3^2)-(r^2-4^2)=7<49=7^2$，即 $ON-OM\\le\\sqrt{7}<7$，不可能在同侧，所以答案唯一是 $10\\text{cm}$。",
    "pitfalls": [
      "求出半径 $r=5$ 后直接填 $5$，漏看题目问的是“直径”。",
      "列勾股定理时忘了把弦长 $6$ 和 $8$ 除以 $2$，直接用 $6^2$ 和 $8^2$ 会算错。"
    ],
    "summary": "圆中两条平行弦已知弦长和间距求半径，过圆心作垂线、连半径，用两个直角三角形中 $r^2$ 相等列方程。"
  },
  "16": {
    "answer": "①②",
    "knowledge": [
      {
        "name": "抛物线的交点式",
        "content": "如果抛物线与 $x$ 轴交于 $(x_1,0)$ 和 $(x_2,0)$，抛物线的表达式可以设成 $y=a(x-x_1)(x-x_2)$，再代入第三个已知点就能求出 $a$。"
      },
      {
        "name": "图形内部整点的统计方法",
        "content": "统计封闭区域内（不含边界）的整点，按横坐标 $x$ 逐列列出满足“下边界 $<$ $y$ $<$ 上边界”的整数 $y$，不重不漏。"
      }
    ],
    "keys": [
      {
        "q": "$AB$ 为半圆的直径，且 $AB=4$，半圆圆心 $M$ 的坐标为 $(1, 0)$",
        "m": "半圆的半径是 $2$，左右端点是 $A(-1,0)$ 和 $B(3,0)$，最高点是 $(1,2)$。",
        "at": [
          [
            1,
            "半圆的半径 $r=\\dfrac{1}{2}AB=2$，端点是 $A(-1,0)$ 和 $B(3,0)$"
          ]
        ]
      },
      {
        "q": "点 $D$ 的坐标为 $(0, -3)$",
        "m": "抛物线经过 $A(-1,0)$，$B(3,0)$，$D(0,-3)$，可以唯一确定抛物线的表达式。",
        "at": [
          [
            1,
            "把 $D(0,-3)$ 代入，得 $-3=a(0+1)(0-3)$"
          ]
        ]
      },
      {
        "q": "不含边界",
        "m": "统计整点时，正好落在半圆弧或抛物线上的点都不能算。",
        "at": [
          [
            3,
            "不含边界，所以 $x$ 只能取 $-1$ 和 $3$ 之间的整数 $0$，$1$，$2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "其中正确的是",
        "m": "把五个结论逐条判断，只填正确的序号。"
      }
    ],
    "idea": "先由直径和圆心写出点 $A$，$B$ 的坐标与抛物线的表达式，再结合图形逐条检验五个结论。",
    "steps": [
      {
        "title": "求点 $A$，$B$ 的坐标和抛物线表达式，判断结论①",
        "work": [
          "$\\because$ 半圆的圆心是 $M(1,0)$，直径 $AB=4$，且 $A$，$B$ 在 $x$ 轴上",
          "$\\therefore$ 半圆的半径 $r=\\dfrac{1}{2}AB=2$，端点是 $A(-1,0)$ 和 $B(3,0)$（从圆心 $M(1,0)$ 向左、右各移 $2$ 个单位）",
          "设下半部分抛物线的表达式为 $y=a(x+1)(x-3)$（交点式）",
          "把 $D(0,-3)$ 代入，得 $-3=a(0+1)(0-3)$",
          "$-3=-3a$，$a=1$",
          "$\\therefore$ 抛物线的表达式为 $y=(x+1)(x-3)=x^2-2x-3=(x-1)^2-4$，顶点为 $V(1,-4)$",
          "$\\because$ 半圆的圆心 $M(1,0)$ 和抛物线的对称轴都在直线 $x=1$（图中蓝色虚线）上",
          "$\\therefore$ 图形 $G$ 关于直线 $x=1$ 对称，结论①正确"
        ],
        "why": "先把上半圆和下半抛物线的准确位置和式子算出来，后面四个结论都要靠半圆和抛物线来判断。"
      },
      {
        "title": "求 $OC$ 和 $CD$，判断结论②",
        "work": [
          "连接 $MC$（图中红色虚线），则 $MC$ 是半圆的半径，$MC=2$",
          "$\\because M(1,0)$，点 $C$ 在 $y$ 轴正半轴上",
          "$\\therefore OM=1$，$\\angle MOC=90^\\circ$（坐标轴互相垂直）",
          "在 $\\mathrm{Rt}\\triangle MOC$ 中，$OC=\\sqrt{MC^2-OM^2}=\\sqrt{2^2-1^2}=\\sqrt{3}$（勾股定理）",
          "$\\because D(0,-3)$，$\\therefore OD=3$",
          "$\\therefore CD=OC+OD=3+\\sqrt{3}$，结论②正确"
        ],
        "why": "点 $C$ 在半圆上，连半径 $MC$ 就能放进直角三角形 $MOC$ 里用勾股定理求 $OC$。"
      },
      {
        "title": "按列数严格内部的整点，判断结论③",
        "work": [
          "不含边界，所以 $x$ 只能取 $-1$ 和 $3$ 之间的整数 $0$，$1$，$2$",
          "当 $x=0$ 时，下边界在点 $D(0,-3)$ 处是 $-3$，上边界在点 $C(0,\\sqrt{3})$ 处是 $\\sqrt{3}$（$1<\\sqrt{3}<2$），严格在里面的整数 $y$ 是 $-2$，$-1$，$0$，$1$，共 $4$ 个",
          "当 $x=1$ 时，下边界在顶点 $V(1,-4)$ 处是 $-4$，上边界在半圆最高点 $(1,2)$ 处是 $2$，严格在里面的整数 $y$ 是 $-3$，$-2$，$-1$，$0$，$1$，共 $5$ 个",
          "当 $x=2$ 时，由关于直线 $x=1$ 对称可知，上下边界与 $x=0$ 时相同，严格在里面的整数 $y$ 也是 $-2$，$-1$，$0$，$1$，共 $4$ 个",
          "总计有 $4+5+4=13$ 个整点（图中绿色圆点），不是 $12$ 个，结论③错误"
        ],
        "why": "一列一列地查每个整数 $x$ 对应的上下边界，比凭眼数格子更不容易漏点。"
      },
      {
        "title": "看最高点、最低点与内接三角形，判断结论④和⑤",
        "work": [
          "图形 $G$ 的最低点是顶点 $V(1,-4)$，最高点是 $(1,2)$",
          "当 $a=-4$ 时，直线 $y=-4$ 只经过顶点 $V(1,-4)$，只有 $1$ 个公共点；当 $a=2$ 时，直线 $y=2$ 只经过最高点 $(1,2)$，也只有 $1$ 个公共点",
          "$\\therefore$ 直线 $y=a$ 与图形 $G$ 有两个公共点的条件是 $-4<a<2$，结论④错误",
          "上半圆的面积为 $\\dfrac{1}{2}\\pi r^2=\\dfrac{1}{2}\\pi\\times 2^2=2\\pi$",
          "连接 $AV$，$BV$，在下半部分抛物线围成的区域里，完全包含 $\\triangle ABV$（图中橙色区域）",
          "$S_{\\triangle ABV}=\\dfrac{1}{2}\\times AB\\times 4=\\dfrac{1}{2}\\times 4\\times 4=8$（底 $AB=4$，高是点 $V$ 到 $x$ 轴的距离 $4$）",
          "$\\because$ 下半部分区域除了 $\\triangle ABV$ 外，在边 $AV$，$BV$ 外侧还有两块弓形区域",
          "$\\therefore$ 下半部分的面积大于 $8$，图形 $G$ 的总面积大于 $2\\pi+8$，结论⑤错误",
          "综上，正确的结论是①②"
        ],
        "why": "不会算曲边图形的精确面积时，在里面画一个底和高都好算的三角形 $\\triangle ABV$，面积一比就立刻见分晓。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "综上，正确的结论是①②"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 431.45\"><polygon points=\"86.18,169.09 293.45,169.09 189.82,376.36\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"#f59e0b\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><line x1=\"34.36\" y1=\"391.91\" x2=\"34.36\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"86.18\" y1=\"391.91\" x2=\"86.18\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"138\" y1=\"391.91\" x2=\"138\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.82\" y1=\"391.91\" x2=\"189.82\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"241.64\" y1=\"391.91\" x2=\"241.64\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"293.45\" y1=\"391.91\" x2=\"293.45\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"345.27\" y1=\"391.91\" x2=\"345.27\" y2=\"39.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"376.36\" x2=\"350.45\" y2=\"376.36\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"324.55\" x2=\"350.45\" y2=\"324.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"272.73\" x2=\"350.45\" y2=\"272.73\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"220.91\" x2=\"350.45\" y2=\"220.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"169.09\" x2=\"350.45\" y2=\"169.09\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"117.27\" x2=\"350.45\" y2=\"117.27\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.36\" y1=\"65.45\" x2=\"350.45\" y2=\"65.45\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"169.09\" x2=\"366\" y2=\"169.09\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"138\" y1=\"407.45\" x2=\"138\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,169.09 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M138,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"293.45,169.09 293.31,163.67 292.89,158.26 292.18,152.88 291.19,147.54 289.92,142.27 288.38,137.07 286.57,131.95 284.49,126.94 282.16,122.04 279.57,117.27 276.73,112.65 273.66,108.17 270.36,103.87 266.84,99.74 263.1,95.81 259.16,92.07 255.04,88.55 250.73,85.25 246.26,82.17 241.64,79.34 236.87,76.75 231.97,74.41 226.96,72.34 221.84,70.53 216.64,68.99 211.37,67.72 206.03,66.73 200.65,66.02 195.24,65.6 189.82,65.45 184.39,65.6 178.99,66.02 173.61,66.73 168.27,67.72 163,68.99 157.79,70.53 152.68,72.34 147.67,74.41 142.77,76.75 138,79.34 133.37,82.17 128.9,85.25 124.6,88.55 120.47,92.07 116.54,95.81 112.8,99.74 109.28,103.87 105.97,108.17 102.9,112.65 100.07,117.27 97.48,122.04 95.14,126.94 93.07,131.95 91.25,137.07 89.71,142.27 88.45,147.54 87.46,152.88 86.75,158.26 86.32,163.67 86.18,169.09\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"86.18,169.09 87.48,174.24 88.77,179.32 90.07,184.34 91.36,189.3 92.66,194.19 93.95,199.02 95.25,203.78 96.55,208.47 97.84,213.1 99.14,217.67 100.43,222.17 101.73,226.61 103.02,230.98 104.32,235.29 105.61,239.53 106.91,243.71 108.2,247.82 109.5,251.87 110.8,255.85 112.09,259.77 113.39,263.63 114.68,267.42 115.98,271.14 117.27,274.8 118.57,278.39 119.86,281.92 121.16,285.39 122.45,288.79 123.75,292.13 125.05,295.4 126.34,298.6 127.64,301.75 128.93,304.82 130.23,307.83 131.52,310.78 132.82,313.66 134.11,316.48 135.41,319.23 136.7,321.92 138,324.55 139.3,327.1 140.59,329.6 141.89,332.03 143.18,334.39 144.48,336.69 145.77,338.92 147.07,341.09 148.36,343.2 149.66,345.24 150.95,347.22 152.25,349.13 153.55,350.97 154.84,352.75 156.14,354.47 157.43,356.12 158.73,357.71 160.02,359.23 161.32,360.69 162.61,362.08 163.91,363.41 165.2,364.67 166.5,365.87 167.8,367 169.09,368.07 170.39,369.08 171.68,370.02 172.98,370.89 174.27,371.7 175.57,372.44 176.86,373.12 178.16,373.74 179.45,374.29 180.75,374.78 182.05,375.2 183.34,375.55 184.64,375.85 185.93,376.07 187.23,376.23 188.52,376.33 189.82,376.36 191.11,376.33 192.41,376.23 193.7,376.07 195,375.85 196.3,375.55 197.59,375.2 198.89,374.78 200.18,374.29 201.48,373.74 202.77,373.12 204.07,372.44 205.36,371.7 206.66,370.89 207.95,370.02 209.25,369.08 210.55,368.07 211.84,367 213.14,365.87 214.43,364.67 215.73,363.41 217.02,362.08 218.32,360.69 219.61,359.23 220.91,357.71 222.2,356.12 223.5,354.47 224.8,352.75 226.09,350.97 227.39,349.13 228.68,347.22 229.98,345.24 231.27,343.2 232.57,341.09 233.86,338.92 235.16,336.69 236.45,334.39 237.75,332.03 239.05,329.6 240.34,327.1 241.64,324.55 242.93,321.92 244.23,319.23 245.52,316.48 246.82,313.66 248.11,310.78 249.41,307.83 250.7,304.82 252,301.75 253.3,298.6 254.59,295.4 255.89,292.13 257.18,288.79 258.48,285.39 259.77,281.92 261.07,278.39 262.36,274.8 263.66,271.14 264.95,267.42 266.25,263.63 267.55,259.77 268.84,255.85 270.14,251.87 271.43,247.82 272.73,243.71 274.02,239.53 275.32,235.29 276.61,230.98 277.91,226.61 279.2,222.17 280.5,217.67 281.8,213.1 283.09,208.47 284.39,203.78 285.68,199.02 286.98,194.19 288.27,189.3 289.57,184.34 290.86,179.32 292.16,174.24 293.45,169.09\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.82\" y1=\"397.09\" x2=\"189.82\" y2=\"39.55\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.82\" y1=\"169.09\" x2=\"138\" y2=\"79.34\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"187.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"146\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"123\" y=\"183.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"195.82\" y=\"49.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">x = 1</text><circle cx=\"138\" cy=\"272.73\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"138\" cy=\"220.91\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"138\" cy=\"169.09\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"138\" cy=\"117.27\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"189.82\" cy=\"324.55\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"189.82\" cy=\"272.73\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"189.82\" cy=\"220.91\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"189.82\" cy=\"169.09\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"189.82\" cy=\"117.27\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"241.64\" cy=\"272.73\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"241.64\" cy=\"220.91\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"241.64\" cy=\"169.09\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"241.64\" cy=\"117.27\" r=\"3.1\" fill=\"#16a34a\"/><circle cx=\"86.18\" cy=\"169.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"69.18\" y=\"184.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"293.45\" cy=\"169.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.45\" y=\"184.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"195.82\" y=\"186.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"138\" cy=\"79.34\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"121\" y=\"77.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"138\" cy=\"324.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"120\" y=\"329.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"189.82\" cy=\"376.36\" r=\"2.4\" fill=\"#f59e0b\"/><text x=\"200\" y=\"392\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#f59e0b\">V</text><text x=\"168.91\" y=\"122.22\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">2</text></svg>",
        "caption": "图形 $G$ 的对称轴、半径 $MC$、$13$ 个内部整点及内接 $\\triangle ABV$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对称轴，直线 $x=1$（结论①）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "半圆半径 $MC=2$，用于求 $OC=\\sqrt{3}$（结论②）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "图形 $G$ 内部（不含边界）的 $13$ 个整点（结论③）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "完全位于下半部分内的 $\\triangle ABV$，面积为 $8$（结论⑤）"
          }
        ]
      }
    ],
    "pitfalls": [
      "数整点时漏掉 $x$ 轴上的 $(0,0)$、$(1,0)$、$(2,0)$，或者把 $(1,-3)$ 误当成边界点少算一个，就会把③错判为正确。",
      "检验④时漏看了两个端点 $a=-4$ 和 $a=2$，没注意到端点处只有 $1$ 个交点。"
    ],
    "summary": "组合图形综合判断：先算出表达式和关键点，数整点按 $x$ 逐列列举，比较曲边面积就在图形里找一个好算面积的三角形做对照。"
  },
  "17": {
    "answer": "$2$",
    "knowledge": [
      {
        "name": "特殊角的三角函数值",
        "content": "$\\tan 45^\\circ=1$，$\\sin 30^\\circ=\\dfrac{1}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$。计算含 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的三角函数式时直接代入。"
      }
    ],
    "keys": [
      {
        "q": "$\\tan 45^\\circ+2\\sin 30^\\circ-\\cos^2 45^\\circ+\\cos 60^\\circ$",
        "m": "先分别把四个特殊角的三角函数值代入，注意 $\\cos^2 45^\\circ$ 表示 $(\\cos 45^\\circ)^2$。",
        "at": [
          [
            1,
            "原式 $=1+2\\times\\dfrac{1}{2}-\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2+\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算",
        "m": "按先乘方、再乘除、最后加减的顺序算出结果。"
      }
    ],
    "idea": "把四个特殊角的三角函数值分别代入，再按运算顺序化简。",
    "steps": [
      {
        "title": "代入特殊角三角函数值并计算",
        "work": [
          "原式 $=1+2\\times\\dfrac{1}{2}-\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2+\\dfrac{1}{2}$（代入 $\\tan 45^\\circ=1$，$\\sin 30^\\circ=\\dfrac{1}{2}$，$\\cos 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，$\\cos 60^\\circ=\\dfrac{1}{2}$）",
          "$=1+1-\\dfrac{1}{2}+\\dfrac{1}{2}$（计算 $2\\times\\dfrac{1}{2}=1$，$\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2=\\dfrac{2}{4}=\\dfrac{1}{2}$）",
          "$=2$（$-\\dfrac{1}{2}$ 与 $+\\dfrac{1}{2}$ 抵消，$1+1=2$）"
        ],
        "why": "四项都是常见特殊角，先各自换成分数，再按先算乘方和乘法、后算加减的顺序算，不容易出错。"
      }
    ],
    "end": [
      1,
      "$=2$"
    ],
    "pitfalls": [
      "算 $\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2$ 时只把分子平方、忘了把分母平方，错算成 $\\dfrac{2}{2}=1$。",
      "把 $\\cos 60^\\circ$ 记成 $\\dfrac{\\sqrt{3}}{2}$。$\\cos 60^\\circ=\\sin 30^\\circ=\\dfrac{1}{2}$。"
    ],
    "summary": "特殊角三角函数计算：先准确代入每个函数值，再先算乘方和乘法，最后加减。"
  },
  "18": {
    "answer": "$10\\sqrt{3}$",
    "knowledge": [
      {
        "name": "锐角余弦的定义",
        "content": "在直角三角形中，一个锐角的余弦等于这个角的邻边除以斜边，即 $\\cos A=\\dfrac{\\text{邻边}}{\\text{斜边}}$，其中 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$。已知斜边和一个锐角，求这个角的邻边时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$",
        "m": "$\\triangle ABC$ 是直角三角形，斜边是 $AB$。",
        "at": [
          [
            1,
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle A=30^\\circ$",
        "m": "$AC$ 是 $\\angle A$ 的邻边，可用 $\\cos A=\\dfrac{AC}{AB}$。",
        "at": [
          [
            1,
            "$\\because\\cos A=\\dfrac{AC}{AB}$"
          ]
        ]
      },
      {
        "q": "$AB=20$",
        "m": "斜边 $AB=20$，代入即可求出 $AC$。",
        "at": [
          [
            1,
            "$\\therefore AC=AB\\cdot\\cos 30^\\circ=20\\times\\dfrac{\\sqrt{3}}{2}=10\\sqrt{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求边 $AC$ 的长度",
        "m": "写出化简后的二次根式。"
      }
    ],
    "idea": "$AC$ 是 $30^\\circ$ 角的邻边，$AB$ 是斜边，直接用 $\\cos 30^\\circ$ 求解。",
    "steps": [
      {
        "title": "在 $\\mathrm{Rt}\\triangle ABC$ 中用余弦求 $AC$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A=30^\\circ$，$AB=20$",
          "$\\because\\cos A=\\dfrac{AC}{AB}$（锐角余弦等于邻边比斜边）",
          "$\\therefore AC=AB\\cdot\\cos 30^\\circ=20\\times\\dfrac{\\sqrt{3}}{2}=10\\sqrt{3}$"
        ],
        "why": "已知斜边 $AB$ 和锐角 $\\angle A$，要求的是 $\\angle A$ 的邻边 $AC$，余弦正好把邻边和斜边连在一起。"
      }
    ],
    "end": [
      1,
      "$\\therefore AC=AB\\cdot\\cos 30^\\circ=20\\times\\dfrac{\\sqrt{3}}{2}=10\\sqrt{3}$"
    ],
    "check": "用 $30^\\circ$ 直角三角形性质验一遍：$30^\\circ$ 角所对的直角边 $BC=\\dfrac{1}{2}AB=10$，由勾股定理得 $AC=\\sqrt{AB^2-BC^2}=\\sqrt{20^2-10^2}=\\sqrt{300}=10\\sqrt{3}$，结果一致。",
    "pitfalls": [
      "把 $\\cos 30^\\circ$ 和 $\\sin 30^\\circ$ 用混，算成 $20\\times\\dfrac{1}{2}=10$。$10$ 是 $\\angle A$ 的对边 $BC$，不是邻边 $AC$。"
    ],
    "summary": "解直角三角形：先认清已知边和所求边相对于已知锐角是对边、邻边还是斜边，再选正弦、余弦或正切。"
  },
  "19": {
    "answer": "$9$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角分别等于另一个三角形的两个角，那么这两个三角形相似。图中出现“子母型”共顶点三角形且已知一对角相等时，先找公共角证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。写比例式时必须按对应顶点的顺序一一对齐。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACD=\\angle B$",
        "m": "已经有一对角相等，再找公共角 $\\angle A$ 就能证 $\\triangle ACD\\sim\\triangle ABC$。",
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
        "m": "$\\angle A$ 提供了第二对相等的角，与 $\\angle ACD=\\angle B$ 一起就能证明相似。",
        "at": [
          [
            1,
            "$\\angle A=\\angle A$（公共角）"
          ]
        ]
      },
      {
        "q": "$AC=6$，$AD=4$",
        "m": "代入对应边比例式 $\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$ 就能求出 $AB$。",
        "at": [
          [
            2,
            "$\\dfrac{6}{AB}=\\dfrac{4}{6}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AB$ 的长度",
        "m": "由比例式交叉相乘解出 $AB$。"
      }
    ],
    "idea": "用已知的 $\\angle ACD=\\angle B$ 和公共角 $\\angle A$ 证明 $\\triangle ACD\\sim\\triangle ABC$，再按对应顶点顺序列比例式求 $AB$。",
    "steps": [
      {
        "title": "证明 $\\triangle ACD\\sim\\triangle ABC$",
        "work": [
          "在 $\\triangle ACD$ 和 $\\triangle ABC$ 中",
          "$\\because\\angle ACD=\\angle B$（已知）",
          "$\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "$\\triangle ACD$ 和 $\\triangle ABC$ 共用顶点 $A$，加上题目给的一对等角，刚好凑齐两对相等的角。"
      },
      {
        "title": "由对应边成比例求 $AB$",
        "work": [
          "$\\because\\triangle ACD\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{AC}{AB}=\\dfrac{AD}{AC}$（相似三角形的对应边成比例）",
          "$\\dfrac{6}{AB}=\\dfrac{4}{6}$（代入 $AC=6$，$AD=4$）",
          "$4AB=36$（交叉相乘）",
          "$AB=9$（两边都除以 $4$）"
        ],
        "why": "在 $\\triangle ACD\\sim\\triangle ABC$ 中，顶点 $A$ 对 $A$、$C$ 对 $B$、$D$ 对 $C$，所以 $AC$ 对 $AB$，$AD$ 对 $AC$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$AB=9$"
    ],
    "pitfalls": [
      "不按对应顶点顺序写比例式，错把 $AD$ 和 $AB$ 对应、写成 $\\dfrac{AD}{AB}=\\dfrac{AC}{AC}$，解不出来或算错。"
    ],
    "summary": "一个大三角形里套着一个小三角形且共用一个角，先用两角相等证相似，写比例式时对照字母顺序找对应边。"
  },
  "20": {
    "answer": "（1）作图见图解，其中 $A_1(2, 1)$、$C_1(-2, -1)$；（2）$\\dfrac{15}{2}$",
    "knowledge": [
      {
        "name": "位似图形的作法",
        "content": "以点 $B$ 为位似中心，把图形按 $2:1$ 放大且在点 $B$ 的同侧时，从点 $B$ 出发经过每个顶点作射线，使新顶点到点 $B$ 的水平距离和竖直距离都变成原来的 $2$ 倍。"
      },
      {
        "name": "位似图形的面积比",
        "content": "位似图形一定是相似图形，相似比为 $k$ 时，面积比等于 $k^2$。求两个位似三角形所夹四边形的面积，先求小三角形面积，再用面积比求大三角形面积，用大三角形面积减去小三角形面积。"
      }
    ],
    "keys": [
      {
        "q": "$A(-1, 2)$，$B(-4, 3)$，$C(-3, 1)$",
        "m": "可以算出 $A$，$C$ 相对位似中心 $B$ 的横、纵坐标差，也能用长方形割补法算出 $\\triangle ABC$ 的面积。",
        "at": [
          [
            1,
            "从 $B(-4,3)$ 到 $A(-1,2)$"
          ],
          [
            2,
            "围住 $\\triangle ABC$ 的长方形 $BDEF$"
          ]
        ]
      },
      {
        "q": "以点 $B$ 为位似中心，在点 $B$ 的下方",
        "m": "原三角形的点 $A$ 和点 $C$ 本来就在点 $B$ 的下方，所以新三角形与原三角形在点 $B$ 的同一侧。",
        "at": [
          [
            1,
            "点 $A$ 和点 $C$ 都在点 $B$ 的下方，新图形也在点 $B$ 的下方，所以 $\\triangle A_1BC_1$ 与 $\\triangle ABC$ 在点 $B$ 的同侧"
          ]
        ]
      },
      {
        "q": "位似比为 $2:1$",
        "m": "对应点到点 $B$ 的横、纵距离都扩大为原来的 $2$ 倍，且面积扩大为原来的 $2^2=4$ 倍。",
        "at": [
          [
            1,
            "横、纵方向的变化量都乘 $2$"
          ],
          [
            3,
            "$\\therefore S_{\\triangle A_1BC_1}=2^2\\times S_{\\triangle ABC}=4\\times\\dfrac{5}{2}=10$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求四边形 $CC_1A_1A$ 的面积",
        "m": "用大三角形 $A_1BC_1$ 的面积减去小三角形 $ABC$ 的面积。"
      }
    ],
    "idea": "第（1）问因为位似中心不是原点，用“从点 $B$ 出发，横、纵步数各乘 $2$”确定 $A_1$ 和 $C_1$ 再连线；第（2）问先用长方形割补算出 $S_{\\triangle ABC}$，再由位似比 $2:1$ 得面积比 $4:1$，相减即得四边形面积。",
    "steps": [
      {
        "title": "（1）求 $A_1$，$C_1$ 的坐标并画 $\\triangle A_1BC_1$",
        "work": [
          "点 $A$ 和点 $C$ 都在点 $B$ 的下方，新图形也在点 $B$ 的下方，所以 $\\triangle A_1BC_1$ 与 $\\triangle ABC$ 在点 $B$ 的同侧，从点 $B$ 出发横、纵方向的变化量都乘 $2$",
          "从 $B(-4,3)$ 到 $A(-1,2)$：横坐标增加 $(-1)-(-4)=3$，纵坐标减少 $3-2=1$",
          "把变化量乘 $2$ 得 $A_1$：横坐标为 $-4+3\\times 2=2$，纵坐标为 $3-1\\times 2=1$，即 $A_1(2,1)$",
          "从 $B(-4,3)$ 到 $C(-3,1)$：横坐标增加 $(-3)-(-4)=1$，纵坐标减少 $3-1=2$",
          "把变化量乘 $2$ 得 $C_1$：横坐标为 $-4+1\\times 2=-2$，纵坐标为 $3-2\\times 2=-1$，即 $C_1(-2,-1)$",
          "在坐标系中描出 $A_1(2,1)$ 和 $C_1(-2,-1)$，顺次连接 $B$，$A_1$，$C_1$，得到 $\\triangle A_1BC_1$（图中红色三角形）"
        ],
        "why": "位似中心是点 $B(-4,3)$ 不是原点 $O$，不能把坐标直接乘 $2$，必须先把每个点相对点 $B$ 走了几格算出来，再把格数乘 $2$。"
      },
      {
        "title": "（2）用割补法求 $\\triangle ABC$ 的面积",
        "work": [
          "取格点 $D(-4,1)$，$E(-1,1)$，$F(-1,3)$，围住 $\\triangle ABC$ 的长方形 $BDEF$（图中绿色虚线）长为 $BF=3$，宽为 $BD=2$",
          "$S_{\\text{长方形}BDEF}=3\\times 2=6$",
          "$S_{\\triangle BDC}=\\dfrac{1}{2}\\times BD\\times DC=\\dfrac{1}{2}\\times 2\\times 1=1$（$BD=2$，$DC=1$）",
          "$S_{\\triangle CEA}=\\dfrac{1}{2}\\times CE\\times EA=\\dfrac{1}{2}\\times 2\\times 1=1$（$CE=2$，$EA=1$）",
          "$S_{\\triangle BFA}=\\dfrac{1}{2}\\times BF\\times FA=\\dfrac{1}{2}\\times 3\\times 1=\\dfrac{3}{2}$（$BF=3$，$FA=1$）",
          "$\\therefore S_{\\triangle ABC}=6-1-1-\\dfrac{3}{2}=\\dfrac{5}{2}$"
        ],
        "why": "$\\triangle ABC$ 三条边都是斜的，用最小的长方形把 $\\triangle ABC$ 框起来，减去角上的三个直角三角形最省力。"
      },
      {
        "title": "（2）用面积比求四边形 $CC_1A_1A$ 的面积",
        "work": [
          "$\\because\\triangle A_1BC_1$ 与 $\\triangle ABC$ 位似，位似比为 $2:1$",
          "$\\therefore\\triangle A_1BC_1\\sim\\triangle ABC$，相似比为 $2:1$（位似图形一定是相似图形）",
          "$\\therefore S_{\\triangle A_1BC_1}=2^2\\times S_{\\triangle ABC}=4\\times\\dfrac{5}{2}=10$（相似三角形面积的比等于相似比的平方）",
          "$\\therefore S_{\\text{四边形}CC_1A_1A}=S_{\\triangle A_1BC_1}-S_{\\triangle ABC}=10-\\dfrac{5}{2}=\\dfrac{15}{2}$"
        ],
        "why": "四边形 $CC_1A_1A$（图中红色填充区域）正好是大三角形 $A_1BC_1$ 挖掉小三角形 $ABC$ 剩下的部分，用相似面积比不用重新框大长方形。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore S_{\\text{四边形}CC_1A_1A}=S_{\\triangle A_1BC_1}-S_{\\triangle ABC}=10-\\dfrac{5}{2}=\\dfrac{15}{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 327.73\"><polygon points=\"114.5,163.86 155.64,246.14 320.18,163.86 196.77,122.73\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"32.23\" y1=\"295.5\" x2=\"32.23\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.36\" y1=\"295.5\" x2=\"73.36\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"114.5\" y1=\"295.5\" x2=\"114.5\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"155.64\" y1=\"295.5\" x2=\"155.64\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.77\" y1=\"295.5\" x2=\"196.77\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"237.91\" y1=\"295.5\" x2=\"237.91\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.05\" y1=\"295.5\" x2=\"279.05\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"320.18\" y1=\"295.5\" x2=\"320.18\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"361.32\" y1=\"295.5\" x2=\"361.32\" y2=\"32.23\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"287.27\" x2=\"373.66\" y2=\"287.27\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"246.14\" x2=\"373.66\" y2=\"246.14\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"205\" x2=\"373.66\" y2=\"205\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"163.86\" x2=\"373.66\" y2=\"163.86\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"122.73\" x2=\"373.66\" y2=\"122.73\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"81.59\" x2=\"373.66\" y2=\"81.59\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.23\" y1=\"40.45\" x2=\"373.66\" y2=\"40.45\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"205\" x2=\"386\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"237.91\" y1=\"303.73\" x2=\"237.91\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,205 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M237.91,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"73.36,81.59 73.36,163.86 196.77,163.86 196.77,81.59\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"196.77,122.73 73.36,81.59 114.5,163.86\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"320.18,163.86 73.36,81.59 155.64,246.14\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.36\" y1=\"202\" x2=\"73.36\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"155.64\" y1=\"202\" x2=\"155.64\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"320.18\" y1=\"202\" x2=\"320.18\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"234.91\" y1=\"246.14\" x2=\"240.91\" y2=\"246.14\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"234.91\" y1=\"163.86\" x2=\"240.91\" y2=\"163.86\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"234.91\" y1=\"81.59\" x2=\"240.91\" y2=\"81.59\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"382\" y=\"223\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"245.91\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"243\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"69.36\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"151.64\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"316.18\" y=\"221\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"216\" y=\"250.14\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"219.91\" y=\"167.86\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"219.91\" y=\"85.59\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><circle cx=\"73.36\" cy=\"81.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"57.36\" y=\"77.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"196.77\" cy=\"122.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"203.77\" y=\"118.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"114.5\" cy=\"163.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"98.5\" y=\"177.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"320.18\" cy=\"163.86\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"326.18\" y=\"159.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"155.64\" cy=\"246.14\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"133.64\" y=\"261.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"73.36\" cy=\"163.86\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"57.36\" y=\"177.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">D</text><circle cx=\"196.77\" cy=\"163.86\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"201.77\" y=\"177.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">E</text><circle cx=\"196.77\" cy=\"81.59\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"201.77\" y=\"75.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">F</text></svg>",
        "caption": "以点 $B$ 为位似中心作 $\\triangle A_1BC_1$，并用长方形 $BDEF$ 求 $\\triangle ABC$ 的面积",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "放大后的 $\\triangle A_1BC_1$（顶点 $A_1(2,1)$，$C_1(-2,-1)$）"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "要求面积的四边形 $CC_1A_1A$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "围住 $\\triangle ABC$ 的长方形 $BDEF$，用来求 $S_{\\triangle ABC}$"
          }
        ]
      }
    ],
    "check": "用长方形直接验算 $S_{\\triangle A_1BC_1}$：围住 $B(-4,3)$，$A_1(2,1)$，$C_1(-2,-1)$ 的长方形长 $6$、宽 $4$，面积 $24$，减去周围三个直角三角形 $\\dfrac{1}{2}\\times 2\\times 4=4$、$\\dfrac{1}{2}\\times 4\\times 2=4$、$\\dfrac{1}{2}\\times 6\\times 2=6$，得 $24-4-4-6=10$，与 $4\\times\\dfrac{5}{2}=10$ 一致。",
    "pitfalls": [
      "没看清位似中心是点 $B$ 而不是原点 $O$，把点 $A$ 和点 $C$ 的坐标直接乘 $2$，会画出错误位置。",
      "求 $S_{\\triangle A_1BC_1}$ 时只把 $S_{\\triangle ABC}$ 乘 $2$，忘记面积比是位似比的平方（乘 $4$）。"
    ],
    "summary": "以非原点为位似中心画图，先数每个顶点相对位似中心的横、纵格数再乘位似比；求两层三角形所夹四边形的面积，先求小三角形面积，再乘 $(k^2-1)$。"
  },
  "21": {
    "answer": "（1）点 $A$ 位于最低点时与地面的垂直距离为 $2$ 尺；（2）最低点 $B'$ 与地面的垂直距离约为 $0.28$ 尺",
    "knowledge": [
      {
        "name": "解直角三角形求高度",
        "content": "要求倾斜杆端点离地面的垂直高度，过端点向竖直支柱作垂线，构造直角三角形。先算出端点比支点低多少，再用支柱总高减去这段高度差。"
      }
    ],
    "keys": [
      {
        "q": "支柱 $OM$ 高 $4$ 尺且垂直于水平地面",
        "m": "端点离地面的距离等于 $OM=4$ 尺减去端点到支点 $O$ 的竖直高度差。",
        "at": [
          [
            2,
            "点 $A$ 与地面的垂直距离为 $CM=OM-OC=4-2=2$"
          ],
          [
            3,
            "$\\therefore DM=OM-OD\\approx 4-3.72=0.28$"
          ]
        ]
      },
      {
        "q": "碓杆 $AB$ 长 $16$ 尺，$OB=3OA$",
        "m": "合起来 $OA+3OA=16$，能分别算出 $OA=4$ 尺和 $OB=12$ 尺。",
        "at": [
          [
            1,
            "$\\because AB=16$，$OB=3OA$"
          ]
        ]
      },
      {
        "q": "$\\angle AOM=60^\\circ$",
        "m": "在 $\\mathrm{Rt}\\triangle AOC$ 中，用 $\\cos 60^\\circ$ 算出 $OC$。",
        "at": [
          [
            2,
            "$\\therefore OC=OA\\cdot\\cos\\angle AOM=4\\times\\cos 60^\\circ=4\\times\\dfrac{1}{2}=2$"
          ]
        ]
      },
      {
        "q": "$\\angle A'OM=108.2^\\circ$",
        "m": "因为 $A'OB'$ 是直线，可以推出 $\\angle B'OM=71.8^\\circ$，进而在 $\\mathrm{Rt}\\triangle B'OD$ 中得到 $\\angle OB'D=18.2^\\circ$，刚好对上参考数据。",
        "at": [
          [
            3,
            "$\\because\\angle A'OM=108.2^\\circ$，且 $A'$，$O$，$B'$ 三点共线"
          ]
        ]
      },
      {
        "q": "$\\sin 18.2^\\circ\\approx 0.31$",
        "m": "提醒我们在直角三角形里把 $108.2^\\circ$ 转化成 $18.2^\\circ$ 再用正弦计算。",
        "at": [
          [
            3,
            "$\\therefore OD=OB'\\cdot\\sin\\angle OB'D\\approx 12\\times 0.31=3.72$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $A$ 位于最低点时与地面的垂直距离",
        "m": "先在 $\\mathrm{Rt}\\triangle AOC$ 中求 $OC$，再用 $OM-OC$ 得 $CM$。"
      },
      {
        "goal": true,
        "q": "求 $B'$ 与地面的垂直距离",
        "m": "先求 $OD$，再用 $OM-OD$ 得到 $DM$。"
      }
    ],
    "idea": "先由总长和比例求出 $OA=4$ 尺、$OB=12$ 尺；两问都分别过点 $A$ 和点 $B'$ 向支柱 $OM$ 作垂线，在直角三角形中求出 $OC$ 和 $OD$，再用支柱高 $4$ 尺分别减去 $OC$ 和 $OD$。",
    "steps": [
      {
        "title": "先求 $OA$ 和 $OB$ 的长",
        "work": [
          "$\\because AB=16$，$OB=3OA$，且点 $O$ 在线段 $AB$ 上",
          "$\\therefore OA+OB=OA+3OA=4OA=16$",
          "$\\therefore OA=4$（尺），$OB=3\\times 4=12$（尺）",
          "旋转过程中杆长不变，$\\therefore OB'=OB=12$（尺）"
        ],
        "why": "两问都要用到杆的两段长度 $OA$ 和 $OB'$，先把 $OA$ 和 $OB'$ 算出来。"
      },
      {
        "title": "（1）作 $AC\\perp OM$，求点 $A$ 与地面的垂直距离",
        "work": [
          "过点 $A$ 作 $AC\\perp OM$ 于点 $C$（图中红色虚线）",
          "$\\because OM$ 垂直于水平地面，$AC\\perp OM$",
          "$\\therefore$ 点 $A$ 与地面的垂直距离等于线段 $CM$ 的长",
          "在 $\\mathrm{Rt}\\triangle AOC$ 中，$\\angle ACO=90^\\circ$，$OA=4$，$\\angle AOM=60^\\circ$",
          "$\\because\\cos\\angle AOM=\\dfrac{OC}{OA}$（锐角余弦等于邻边比斜边）",
          "$\\therefore OC=OA\\cdot\\cos\\angle AOM=4\\times\\cos 60^\\circ=4\\times\\dfrac{1}{2}=2$（尺）",
          "$\\therefore$ 点 $A$ 与地面的垂直距离为 $CM=OM-OC=4-2=2$（尺）",
          "答：点 $A$ 位于最低点时与地面的垂直距离为 $2$ 尺。"
        ],
        "why": "向竖直支柱 $OM$ 作垂线，垂足 $C$ 与点 $A$ 一样高，$CM$ 就是点 $A$ 离地面的高度。"
      },
      {
        "title": "（2）作 $B'D\\perp OM$，求点 $B'$ 与地面的垂直距离",
        "work": [
          "过点 $B'$ 作 $B'D\\perp OM$ 于点 $D$（图中蓝色虚线），则点 $B'$ 与地面的垂直距离等于线段 $DM$ 的长",
          "$\\because\\angle A'OM=108.2^\\circ$，且 $A'$，$O$，$B'$ 三点共线",
          "$\\therefore\\angle B'OM=180^\\circ-108.2^\\circ=71.8^\\circ$（平角是 $180^\\circ$）",
          "在 $\\mathrm{Rt}\\triangle B'OD$ 中，$\\angle ODB'=90^\\circ$",
          "$\\therefore\\angle OB'D=90^\\circ-\\angle B'OM=90^\\circ-71.8^\\circ=18.2^\\circ$（直角三角形的两个锐角互余）",
          "$\\because\\sin\\angle OB'D=\\dfrac{OD}{OB'}$（锐角正弦等于对边比斜边）",
          "$\\therefore OD=OB'\\cdot\\sin\\angle OB'D\\approx 12\\times 0.31=3.72$（尺）",
          "$\\therefore DM=OM-OD\\approx 4-3.72=0.28$（尺）",
          "答：最低点 $B'$ 与地面的垂直距离约为 $0.28$ 尺。"
        ],
        "why": "参考数据给的是 $18.2^\\circ$，先由平角得 $\\angle B'OM=71.8^\\circ$，再在直角三角形中用互余正好得到 $18.2^\\circ$，而 $OD$ 正是 $18.2^\\circ$ 的对边。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore DM=OM-OD\\approx 4-3.72=0.28$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 317.1\"><polygon points=\"131.24,176.76 131.24,222.28 52.4,222.28\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"131.24,176.76 131.24,262.06 390.68,262.06\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"31.1\" y1=\"267.79\" x2=\"408.9\" y2=\"267.79\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"118.72\" y1=\"267.79\" x2=\"131.24\" y2=\"176.76\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"143.76\" y1=\"267.79\" x2=\"131.24\" y2=\"176.76\" stroke=\"#9ca3af\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"131.24\" y1=\"176.76\" x2=\"131.24\" y2=\"267.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.4\" y1=\"222.28\" x2=\"367.76\" y2=\"40.21\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.76\" y1=\"148.33\" x2=\"390.68\" y2=\"262.06\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.4\" y1=\"222.28\" x2=\"131.24\" y2=\"222.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"390.68\" y1=\"262.06\" x2=\"131.24\" y2=\"262.06\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"123.24,222.28 123.24,214.28 131.24,214.28\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"131.24,254.06 139.24,254.06 139.24,262.06\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M131.24,194.76 A18,18 0 0,1 115.65,185.76\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M356.68,262.06 A34,34 0 0,1 358.38,251.44\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"131.24\" cy=\"176.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"124\" y=\"164\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"131.24\" cy=\"267.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"125.24\" y=\"284.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"52.4\" cy=\"222.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.4\" y=\"236.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"367.76\" cy=\"40.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"373.76\" y=\"36.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"44.76\" cy=\"148.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"26.76\" y=\"144.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A'</text><circle cx=\"390.68\" cy=\"262.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"396.68\" y=\"256.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B'</text><circle cx=\"131.24\" cy=\"222.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"144\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"131.24\" cy=\"262.06\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"101\" y=\"260\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D</text><text x=\"104.76\" y=\"210.34\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">60°</text><text x=\"295.1\" y=\"250.45\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">18.2°</text></svg>",
        "caption": "分别过点 $A$ 和点 $B'$ 向支柱 $OM$ 作垂线，构造 $\\mathrm{Rt}\\triangle AOC$ 和 $\\mathrm{Rt}\\triangle B'OD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "第（1）问辅助线 $AC\\perp OM$，$\\angle AOM=60^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle AOC$，用来求 $OC=2$ 尺"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "第（2）问辅助线 $B'D\\perp OM$，$\\angle OB'D=18.2^\\circ$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle B'OD$，用来求 $OD\\approx 3.72$ 尺"
          }
        ]
      }
    ],
    "pitfalls": [
      "算出 $OC=2$ 或 $OD\\approx 3.72$ 就停笔当成答案。$OC$ 和 $OD$ 是点到支点 $O$ 的竖直落差，还要用支柱总高 $OM=4$ 尺去减。",
      "误把 $OB'$ 当成 $AB=16$ 尺，忘了 $OB$ 只是整根杆的 $\\dfrac{3}{4}$，长度是 $12$ 尺。"
    ],
    "summary": "杠杆或秋千测高问题：过端点向竖直支柱作垂线，算出落差，再用支柱高度减去落差；出现非特殊角时，把角度往参考数据的度数上转化。"
  },
  "22": {
    "answer": "（1）前三季度生产量的平均增长率为 $20\\%$；（2）应该再增加 $4$ 条生产线",
    "knowledge": [
      {
        "name": "平均增长率公式",
        "content": "初始量为 $a$，经过连续两次相同增长率 $x$ 后的量是 $a(1+x)^2$。题目说“第一季度到第三季度”经过了两次增长（第一到第二、第二到第三），指数是 $2$。"
      },
      {
        "name": "一元二次方程解应用题的检验",
        "content": "解出方程的两个根后，必须结合实际意义取舍：增长率不能小于 $-1$；题目要求“节省投入成本”且“生产线越多投入成本越大”时，要舍去较大的根。"
      }
    ],
    "keys": [
      {
        "q": "第一季度生产 $200$ 万个，第三季度生产 $288$ 万个",
        "m": "从第一季度到第三季度增长了 $2$ 次，列方程 $200(1+x)^2=288$。",
        "at": [
          [
            1,
            "$200(1+x)^2=288$"
          ]
        ]
      },
      {
        "q": "$1$ 条生产线最大产能是 $600$ 万个/季度，若每增加 $1$ 条生产线，每条生产线的最大产能将减少 $20$ 万个/季度",
        "m": "再增加 $m$ 条后，总共有 $(1+m)$ 条生产线，每条的产能变成 $(600-20m)$ 万个/季度。",
        "at": [
          [
            2,
            "总共有 $(1+m)$ 条生产线，每条生产线的最大产能为 $(600-20m)$ 万个/季度"
          ]
        ]
      },
      {
        "q": "保证每季度生产内存芯片 $2600$ 万个",
        "m": "用“生产线总条数 $\\times$ 每条最大产能 $=2600$”列方程。",
        "at": [
          [
            2,
            "$(1+m)(600-20m)=2600$"
          ]
        ]
      },
      {
        "q": "节省投入成本的条件下（生产线越多，投入成本越大）",
        "m": "解出两个正整数根后，取增加条数更少的根。",
        "at": [
          [
            2,
            "$\\because$ 要节省投入成本，生产线越少投入成本越小"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求前三季度生产量的平均增长率",
        "m": "用连续两次增长的公式列方程求解。"
      },
      {
        "goal": true,
        "q": "应该再增加几条生产线",
        "m": "注意问的是“再增加几条”，即 $m$，不是总条数 $m+1$。"
      }
    ],
    "idea": "第（1）问用连续两次增长的公式列方程并用直接开平方法解；第（2）问设再增加 $m$ 条，用“总条数 $\\times$ 每条产能 $=$ 总产量”列方程，解出后按节省成本取较小值。",
    "steps": [
      {
        "title": "（1）列增长率方程并求解",
        "work": [
          "设前三季度生产量的平均增长率为 $x$",
          "由第一季度生产 $200$ 万个、第三季度生产 $288$ 万个，列方程：$200(1+x)^2=288$",
          "$(1+x)^2=1.44$（两边都除以 $200$）",
          "$1+x=1.2$ 或 $1+x=-1.2$（$1.44$ 的平方根是 $1.2$ 和 $-1.2$）",
          "$x_1=0.2=20\\%$，$x_2=-2.2$",
          "$\\because$ 增长率不能小于 $-100\\%$（且本题产量从第一季度到第三季度不断增长，$x>0$），$\\therefore x_2=-2.2$ 不合题意，舍去",
          "答：前三季度生产量的平均增长率为 $20\\%$。"
        ],
        "why": "从第一季度到第二季度增长一次，到第三季度共增长两次，所以括号外面的指数是 $2$。"
      },
      {
        "title": "（2）列产能方程并按节省成本取舍",
        "work": [
          "设应该再增加 $m$ 条生产线",
          "则总共有 $(1+m)$ 条生产线，每条生产线的最大产能为 $(600-20m)$ 万个/季度",
          "根据“总条数 $\\times$ 每条最大产能 $=$ 每季度总产量”，列方程：$(1+m)(600-20m)=2600$",
          "$600-20m+600m-20m^2=2600$（去括号）",
          "$-20m^2+580m-2000=0$（移项、合并同类项）",
          "$m^2-29m+100=0$（两边都除以 $-20$）",
          "$(m-4)(m-25)=0$（因式分解：$-4+(-25)=-29$，$(-4)\\times(-25)=100$）",
          "$m_1=4$，$m_2=25$",
          "$\\because$ 要节省投入成本，生产线越少投入成本越小",
          "$\\therefore m=25$ 舍去，取 $m=4$",
          "答：应该再增加 $4$ 条生产线。"
        ],
        "why": "原来已经有 $1$ 条生产线，再增加 $m$ 条后总数是 $(1+m)$ 条，不要漏掉原有的那 $1$ 条。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore m=25$ 舍去，取 $m=4$"
    ],
    "check": "代入原题验一遍：第（1）问 $200\\times 1.2=240$（第二季度），$240\\times 1.2=288$（第三季度），正确；第（2）问再增加 $4$ 条后共 $5$ 条，每条产能 $600-20\\times 4=520$ 万个，$5\\times 520=2600$ 万个，正确。",
    "pitfalls": [
      "第（2）问忘记原来已有 $1$ 条生产线，把总条数写成 $m$ 而不是 $(1+m)$，会列成 $m(600-20m)=2600$ 算错。",
      "解出 $m_1=4$ 和 $m_2=25$ 后两个都保留，漏看了“节省投入成本”的条件。"
    ],
    "summary": "增长率问题看清增长了几次；增减产能应用题找准“总数量”和“单个量”，列方程化简后务必根据限制条件检验取舍。"
  },
  "23": {
    "answer": "（1）证明见解析；（2）$\\odot O$ 的半径为 $\\dfrac{7}{4}$",
    "knowledge": [
      {
        "name": "切线的判定定理",
        "content": "经过半径的外端并且垂直于这条半径的直线是圆的切线。题目已经知道直线过圆上一点 $D$，证切线的固定做法是“连半径 $OD$，证 $OD\\perp CD$”。"
      },
      {
        "name": "直径所对的圆周角是直角",
        "content": "直径所对的圆周角等于 $90^\\circ$。圆里看到直径 $AB$ 和圆上一点 $D$，马上得到 $\\angle ADB=90^\\circ$。"
      },
      {
        "name": "同弧所对的圆周角相等",
        "content": "同圆中，同一条弧所对的两个圆周角相等。题目给出 $\\tan E$ 但 $\\angle E$ 不在直角三角形里时，把 $\\angle E$ 换成同弧所对、且在直角三角形里的 $\\angle A$。"
      }
    ],
    "keys": [
      {
        "q": "$AB$ 为 $\\odot O$ 的直径",
        "m": "直径所对的圆周角是直角，所以 $\\angle ADB=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because AB$ 为 $\\odot O$ 的直径"
          ]
        ]
      },
      {
        "q": "$\\angle BDC=\\angle A$",
        "m": "既用来在第（1）问里等量代换证 $\\angle ODC=90^\\circ$，又用来在第（2）问里证 $\\triangle CBD\\sim\\triangle CDA$。",
        "at": [
          [
            1,
            "$\\because\\angle BDC=\\angle A$"
          ],
          [
            3,
            "$\\because\\angle BDC=\\angle A$（已知）"
          ]
        ]
      },
      {
        "q": "$\\tan E=\\frac{3}{4}$",
        "m": "$\\angle E$ 与 $\\angle A$ 对着同一条弧 $\\overset{\\frown}{BD}$，所以 $\\tan A=\\tan E=\\dfrac{3}{4}$，从而在 $\\mathrm{Rt}\\triangle ADB$ 里得到 $\\dfrac{BD}{AD}=\\dfrac{3}{4}$。",
        "at": [
          [
            2,
            "$\\therefore\\tan A=\\tan E=\\dfrac{3}{4}$"
          ]
        ]
      },
      {
        "q": "$AC=8$",
        "m": "结合相似比 $\\dfrac{3}{4}$，依次算出 $CD$、$CB$，再由 $AB=AC-CB$ 求出直径和半径。",
        "at": [
          [
            3,
            "$\\therefore\\dfrac{CD}{8}=\\dfrac{3}{4}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$CD$ 是 $\\odot O$ 的切线",
        "m": "连接 $OD$，证明 $\\angle ODC=90^\\circ$。"
      },
      {
        "goal": true,
        "q": "求 $\\odot O$ 的半径",
        "m": "求出直径 $AB$ 后除以 $2$。"
      }
    ],
    "idea": "第（1）问连半径 $OD$，由直径得 $\\angle ADB=90^\\circ$，把 $\\angle ADO$ 换成 $\\angle A$ 再换成 $\\angle BDC$，拼出 $\\angle ODC=90^\\circ$。第（2）问先把 $\\angle E$ 转成 $\\angle A$ 得到 $BD:AD=3:4$，再证 $\\triangle CBD\\sim\\triangle CDA$ 依次算出 $CD$、$CB$、直径 $AB$ 和半径。",
    "steps": [
      {
        "title": "（1）连半径 $OD$，证明 $\\angle ODC=90^\\circ$",
        "work": [
          "连接 $OD$（图中红色虚线）",
          "$\\because AB$ 为 $\\odot O$ 的直径",
          "$\\therefore\\angle ADB=90^\\circ$（直径所对的圆周角是直角）",
          "即 $\\angle ADO+\\angle BDO=90^\\circ$",
          "$\\because OA=OD$（同圆的半径相等）",
          "$\\therefore\\angle ADO=\\angle A$（等边对等角）",
          "$\\because\\angle BDC=\\angle A$（已知）",
          "$\\therefore\\angle BDC=\\angle ADO$（等量代换）",
          "$\\therefore\\angle ODC=\\angle BDO+\\angle BDC=\\angle BDO+\\angle ADO=90^\\circ$",
          "$\\therefore OD\\perp CD$（垂直的定义）",
          "$\\because$ 点 $D$ 在 $\\odot O$ 上，$OD$ 是 $\\odot O$ 的半径",
          "$\\therefore CD$ 是 $\\odot O$ 的切线（经过半径的外端并且垂直于这条半径的直线是圆的切线）"
        ],
        "why": "直线 $CD$ 与圆已经有公共点 $D$，“连半径、证垂直”是最直接的切线证明路线。"
      },
      {
        "title": "（2）转移 $\\angle E$，求 $\\dfrac{BD}{AD}$",
        "work": [
          "$\\because\\angle A$ 和 $\\angle E$ 都是 $\\overset{\\frown}{BD}$ 所对的圆周角",
          "$\\therefore\\angle A=\\angle E$（同弧所对的圆周角相等）",
          "$\\therefore\\tan A=\\tan E=\\dfrac{3}{4}$（等角的正切值相等）",
          "在 $\\mathrm{Rt}\\triangle ADB$ 中，$\\angle ADB=90^\\circ$",
          "$\\therefore\\dfrac{BD}{AD}=\\tan A=\\dfrac{3}{4}$（锐角正切等于对边比邻边）"
        ],
        "why": "$\\angle E$ 不在直角三角形里，无法直接写对边比邻边，先转成同弧所对的 $\\angle A$，立刻能放进 $\\mathrm{Rt}\\triangle ADB$ 中。"
      },
      {
        "title": "（2）证 $\\triangle CBD\\sim\\triangle CDA$，求半径",
        "work": [
          "在 $\\triangle CBD$ 和 $\\triangle CDA$ 中",
          "$\\because\\angle BDC=\\angle A$（已知）",
          "$\\angle C=\\angle C$（公共角）",
          "$\\therefore\\triangle CBD\\sim\\triangle CDA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CB}{CD}=\\dfrac{CD}{CA}=\\dfrac{BD}{AD}=\\dfrac{3}{4}$（相似三角形的对应边成比例）",
          "$\\because AC=8$",
          "$\\therefore\\dfrac{CD}{8}=\\dfrac{3}{4}$，解得 $CD=6$",
          "把 $CD=6$ 代入 $\\dfrac{CB}{CD}=\\dfrac{3}{4}$，得 $\\dfrac{CB}{6}=\\dfrac{3}{4}$，解得 $CB=\\dfrac{9}{2}$",
          "$\\therefore$ 直径 $AB=AC-CB=8-\\dfrac{9}{2}=\\dfrac{7}{2}$",
          "$\\therefore\\odot O$ 的半径 $r=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times\\dfrac{7}{2}=\\dfrac{7}{4}$"
        ],
        "why": "已知 $AC=8$，又刚求出 $BD:AD=3:4$，而 $BD$ 和 $AD$ 正好是相似三角形 $\\triangle CBD$ 和 $\\triangle CDA$ 的对应边，比例一连就能把 $CD$ 和 $CB$ 全算出来。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore\\odot O$ 的半径 $r=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times\\dfrac{7}{2}=\\dfrac{7}{4}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 246.21\"><polygon points=\"312.68,118.89 292.04,189.67 49.38,118.89\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><circle cx=\"312.68\" cy=\"118.89\" r=\"73.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"49.38\" y1=\"118.89\" x2=\"386.4\" y2=\"118.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.38\" y1=\"118.89\" x2=\"292.04\" y2=\"189.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"386.4\" y1=\"118.89\" x2=\"292.04\" y2=\"189.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"238.96\" y1=\"118.89\" x2=\"292.04\" y2=\"189.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"270.39\" y1=\"58.5\" x2=\"238.96\" y2=\"118.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"270.39\" y1=\"58.5\" x2=\"292.04\" y2=\"189.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"312.68\" y1=\"118.89\" x2=\"292.04\" y2=\"189.67\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"294.56,181.03 285.92,178.51 283.4,187.15\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"298.44,184.87 293.64,178.47 287.24,183.27\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M273.33,76.26 A18,18 0 0,1 262.08,74.47\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M368.8,132.09 A22,22 0 0,1 364.4,118.89\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M266.12,182.11 A27,27 0 0,1 275.84,168.07\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"312.68\" cy=\"118.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"307.68\" y=\"110.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"386.4\" cy=\"118.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"393.4\" y=\"123.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"238.96\" cy=\"118.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.96\" y=\"111.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"49.38\" cy=\"118.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.38\" y=\"112.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"292.04\" cy=\"189.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.04\" y=\"207.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"270.39\" cy=\"58.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"255.39\" y=\"52.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
        "caption": "连接半径 $OD$ 证切线，并标记相等的角 $\\angle E=\\angle A=\\angle BDC$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助半径 $OD$，与切线 $CD$ 垂直（$\\angle ODC=90^\\circ$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "三个相等的角：$\\angle E=\\angle A=\\angle BDC$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle ODC$，可用于检验 $OD^2+CD^2=OC^2$"
          }
        ]
      }
    ],
    "check": "在 $\\mathrm{Rt}\\triangle ODC$（图中橙色区域）里用勾股定理验一遍：$OD=\\dfrac{7}{4}$，$CD=6$，$OC=AC-OA=8-\\dfrac{7}{4}=\\dfrac{25}{4}$；算得 $OD^2+CD^2=\\left(\\dfrac{7}{4}\\right)^2+6^2=\\dfrac{49}{16}+\\dfrac{576}{16}=\\dfrac{625}{16}=\\left(\\dfrac{25}{4}\\right)^2=OC^2$，完全吻合。",
    "pitfalls": [
      "证完 $OD\\perp CD$ 忘记写“点 $D$ 在 $\\odot O$ 上（或 $OD$ 是半径）”，证明步骤不完整容易扣分。",
      "求出直径 $AB=\\dfrac{7}{2}$ 后误当成半径，忘了再除以 $2$。"
    ],
    "summary": "圆切线综合题：有切点连半径证垂直；非直角三角形里的三角函数，用同弧所对圆周角转进直径构成的直角三角形，再结合“切线+割线”的母子相似算边长。"
  },
  "24": {
    "answer": "（1）$a=2$，$b=1.5$；（2）①图象见图解，②不断减小；（3）$x\\ge 2$ 或 $x=0$",
    "knowledge": [
      {
        "name": "描点法画函数图象",
        "content": "先列出若干组对应的 $(x,y)$，在坐标系中把点一一描出来，再用光滑的曲线顺次连接；注意自变量的取值范围（如 $x\\ge 0$ 时从 $x=0$ 处画起）。"
      },
      {
        "name": "用函数图象解不等式",
        "content": "解 $y_1\\ge y_2$，就是找两个函数图象中，$y_1$ 的图象在 $y_2$ 的图象上方或者与 $y_2$ 的图象重合（交点处）所对应的 $x$ 的取值范围。切记检查边界点和交点。"
      }
    ],
    "keys": [
      {
        "q": "固定电压为 $12\\text{V}$",
        "m": "公式里的 $U=12$。",
        "at": [
          [
            1,
            "$U=12$"
          ]
        ]
      },
      {
        "q": "灯丝的阻值 $R_L=2\\,\\Omega$",
        "m": "公式里的 $R_L=2$，所以 $I=\\dfrac{12}{R+2}$。",
        "at": [
          [
            1,
            "$R_L=2$"
          ]
        ]
      },
      {
        "q": "当 $x\\ge 0$ 时",
        "m": "解不等式只看 $x\\ge 0$ 这一侧，千万别漏掉正好相交的端点 $x=0$。",
        "at": [
          [
            3,
            "$\\because x\\ge 0$，且在 $x=0$ 处两图象相交"
          ]
        ]
      },
      {
        "q": "$\\frac{12}{x+2}\\ge -\\frac{3}{2}x+6$",
        "m": "在同一坐标系里画出直线 $y=-\\dfrac{3}{2}x+6$，找出曲线在直线上面或重合时的 $x$。",
        "at": [
          [
            3,
            "在同一坐标系中画出一次函数 $y=-\\dfrac{3}{2}x+6$ 的图象"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解集为",
        "m": "把所有满足条件的 $x$（包括孤立交点 $x=0$）都写完整。"
      }
    ],
    "idea": "第（1）问代入电压和灯丝电阻得 $I=\\dfrac{12}{R+2}$ 算出 $a$ 和 $b$；第（2）问按表格描点连光滑曲线并观察增减性；第（3）问在同图中画出直线 $y=-\\dfrac{3}{2}x+6$，找两个交点 $(0,6)$ 和 $(2,3)$，看曲线不低于直线的区域。",
    "steps": [
      {
        "title": "（1）求 $a$ 和 $b$",
        "work": [
          "把 $U=12$，$R_L=2$ 代入 $I=\\dfrac{U}{R+R_L}$，得 $I=\\dfrac{12}{R+2}$",
          "当 $I=3$ 时，$3=\\dfrac{12}{a+2}$",
          "$3(a+2)=12$（两边都乘 $a+2$）",
          "$a+2=4$（两边都除以 $3$），$a=2$",
          "当 $R=6$ 时，$b=\\dfrac{12}{6+2}=\\dfrac{12}{8}=1.5$"
        ],
        "why": "先确定具体的函数表达式，表格里的空值直接代入就能算出来。"
      },
      {
        "title": "（2）画函数图象并说明变化趋势",
        "work": [
          "① 在表格数据外补算端点：当 $x=0$ 时，$y=\\dfrac{12}{0+2}=6$",
          "在坐标系中依次描出 $(0,6)$，$(1,4)$，$(2,3)$，$(3,2.4)$，$(4,2)$，$(6,1.5)$，用光滑曲线顺次连接，即得函数 $y=\\dfrac{12}{x+2}(x\\ge 0)$ 的图象（图中蓝色与绿色相连的曲线）",
          "② 观察图象，随着自变量 $x$ 的不断增大，曲线从左向右持续下降，所以函数值 $y$ 的变化趋势是不断减小"
        ],
        "why": "题目给出了 $x\\ge 0$，画图要从 $x=0$ 对应的点 $(0,6)$ 画起，不能漏掉 $0\\le x<1$ 这一段。"
      },
      {
        "title": "（3）画直线找交点，读出不等式解集",
        "work": [
          "在同一坐标系中画出一次函数 $y=-\\dfrac{3}{2}x+6$ 的图象（图中红色虚线）：令 $x=0$ 得 $y=6$，令 $y=0$ 得 $x=4$，连接 $(0,6)$ 和 $(4,0)$（$x>4$ 时直线进入第四象限，$y<0$，而曲线仍在 $x$ 轴上方）",
          "从图象上看出，直线与曲线 $y=\\dfrac{12}{x+2}$ 有两个交点，分别是 $(0,6)$ 和 $(2,3)$（图中红色圆点）",
          "检验交点：当 $x=0$ 时，$-\\dfrac{3}{2}\\times 0+6=6=\\dfrac{12}{0+2}$；当 $x=2$ 时，$-\\dfrac{3}{2}\\times 2+6=3=\\dfrac{12}{2+2}$，两个交点准确无误",
          "观察图象位置：当 $0<x<2$ 时，蓝色曲线在红色直线的下方；当 $x=0$ 时，两点重合；当 $x\\ge 2$ 时，绿色曲线在红色直线的上方或重合",
          "$\\because x\\ge 0$，且在 $x=0$ 处两图象相交、不等式含等号",
          "$\\therefore$ 不等式 $\\dfrac{12}{x+2}\\ge -\\dfrac{3}{2}x+6$ 的解集为 $x\\ge 2$ 或 $x=0$"
        ],
        "why": "不等式带有等号“$\\ge$”，不仅曲线在直线上方的区域符合，两个交点 $x=0$ 和 $x=2$ 也都符合。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore$ 不等式 $\\dfrac{12}{x+2}\\ge -\\dfrac{3}{2}x+6$ 的解集为 $x\\ge 2$ 或 $x=0$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 376.93\"><line x1=\"59.24\" y1=\"317.68\" x2=\"59.24\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"98.4\" y1=\"317.68\" x2=\"98.4\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"137.56\" y1=\"317.68\" x2=\"137.56\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"176.72\" y1=\"317.68\" x2=\"176.72\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215.87\" y1=\"317.68\" x2=\"215.87\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"255.03\" y1=\"317.68\" x2=\"255.03\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"294.19\" y1=\"317.68\" x2=\"294.19\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"333.35\" y1=\"317.68\" x2=\"333.35\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"372.51\" y1=\"317.68\" x2=\"372.51\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"317.68\" x2=\"372.51\" y2=\"317.68\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"278.53\" x2=\"372.51\" y2=\"278.53\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"239.37\" x2=\"372.51\" y2=\"239.37\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"200.21\" x2=\"372.51\" y2=\"200.21\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"161.05\" x2=\"372.51\" y2=\"161.05\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"121.89\" x2=\"372.51\" y2=\"121.89\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"82.74\" x2=\"372.51\" y2=\"82.74\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"43.58\" x2=\"372.51\" y2=\"43.58\" stroke=\"#e5e7eb\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"317.68\" x2=\"396\" y2=\"317.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"59.24\" y1=\"352.93\" x2=\"59.24\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,317.68 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M59.24,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"98.4\" y1=\"314.68\" x2=\"98.4\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"137.56\" y1=\"314.68\" x2=\"137.56\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"176.72\" y1=\"314.68\" x2=\"176.72\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"215.87\" y1=\"314.68\" x2=\"215.87\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"255.03\" y1=\"314.68\" x2=\"255.03\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"294.19\" y1=\"314.68\" x2=\"294.19\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"333.35\" y1=\"314.68\" x2=\"333.35\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"372.51\" y1=\"314.68\" x2=\"372.51\" y2=\"320.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"278.53\" x2=\"62.24\" y2=\"278.53\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"239.37\" x2=\"62.24\" y2=\"239.37\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"200.21\" x2=\"62.24\" y2=\"200.21\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"161.05\" x2=\"62.24\" y2=\"161.05\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"121.89\" x2=\"62.24\" y2=\"121.89\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"82.74\" x2=\"62.24\" y2=\"82.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"56.24\" y1=\"43.58\" x2=\"62.24\" y2=\"43.58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"59.24,82.74 59.73,84.2 60.22,85.64 60.71,87.06 61.2,88.47 61.69,89.86 62.18,91.23 62.67,92.58 63.16,93.92 63.65,95.25 64.14,96.56 64.63,97.85 65.12,99.13 65.61,100.39 66.09,101.64 66.58,102.88 67.07,104.1 67.56,105.3 68.05,106.5 68.54,107.68 69.03,108.84 69.52,110 70.01,111.14 70.5,112.27 70.99,113.38 71.48,114.49 71.97,115.58 72.46,116.66 72.95,117.73 73.44,118.79 73.93,119.83 74.42,120.87 74.91,121.89 75.39,122.91 75.88,123.91 76.37,124.91 76.86,125.89 77.35,126.86 77.84,127.83 78.33,128.78 78.82,129.73 79.31,130.66 79.8,131.59 80.29,132.5 80.78,133.41 81.27,134.31 81.76,135.2 82.25,136.08 82.74,136.96 83.23,137.82 83.72,138.68 84.21,139.53 84.69,140.37 85.18,141.2 85.67,142.02 86.16,142.84 86.65,143.65 87.14,144.45 87.63,145.25 88.12,146.03 88.61,146.81 89.1,147.59 89.59,148.35 90.08,149.11 90.57,149.86 91.06,150.61 91.55,151.35 92.04,152.08 92.53,152.81 93.02,153.53 93.51,154.24 93.99,154.95 94.48,155.65 94.97,156.35 95.46,157.04 95.95,157.72 96.44,158.4 96.93,159.07 97.42,159.74 97.91,160.4 98.4,161.05 98.89,161.7 99.38,162.35 99.87,162.99 100.36,163.62 100.85,164.25 101.34,164.87 101.83,165.49 102.32,166.11 102.81,166.71 103.29,167.32 103.78,167.92 104.27,168.51 104.76,169.1 105.25,169.69 105.74,170.27 106.23,170.84 106.72,171.41 107.21,171.98 107.7,172.54 108.19,173.1 108.68,173.66 109.17,174.2 109.66,174.75 110.15,175.29 110.64,175.83 111.13,176.36 111.62,176.89 112.11,177.42 112.59,177.94 113.08,178.46 113.57,178.97 114.06,179.48 114.55,179.99 115.04,180.49 115.53,180.99 116.02,181.48 116.51,181.97 117,182.46 117.49,182.95 117.98,183.43 118.47,183.91 118.96,184.38 119.45,184.85 119.94,185.32 120.43,185.78 120.92,186.25 121.41,186.7 121.89,187.16 122.38,187.61 122.87,188.06 123.36,188.5 123.85,188.95 124.34,189.39 124.83,189.82 125.32,190.26 125.81,190.69 126.3,191.11 126.79,191.54 127.28,191.96 127.77,192.38 128.26,192.8 128.75,193.21 129.24,193.62 129.73,194.03 130.22,194.43 130.71,194.84 131.19,195.24 131.68,195.63 132.17,196.03 132.66,196.42 133.15,196.81 133.64,197.2 134.13,197.58 134.62,197.97 135.11,198.35 135.6,198.72 136.09,199.1 136.58,199.47 137.07,199.84 137.56,200.21\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"137.56,200.21 139.03,201.3 140.49,202.37 141.96,203.42 143.43,204.46 144.9,205.47 146.37,206.47 147.84,207.44 149.31,208.41 150.77,209.35 152.24,210.28 153.71,211.19 155.18,212.09 156.65,212.97 158.12,213.84 159.58,214.69 161.05,215.53 162.52,216.36 163.99,217.17 165.46,217.97 166.93,218.76 168.39,219.53 169.86,220.3 171.33,221.05 172.8,221.79 174.27,222.52 175.74,223.23 177.21,223.94 178.67,224.64 180.14,225.32 181.61,226 183.08,226.66 184.55,227.32 186.02,227.97 187.48,228.6 188.95,229.23 190.42,229.85 191.89,230.46 193.36,231.07 194.83,231.66 196.29,232.25 197.76,232.83 199.23,233.4 200.7,233.96 202.17,234.52 203.64,235.07 205.11,235.61 206.57,236.14 208.04,236.67 209.51,237.19 210.98,237.7 212.45,238.21 213.92,238.71 215.38,239.2 216.85,239.69 218.32,240.18 219.79,240.65 221.26,241.12 222.73,241.59 224.19,242.05 225.66,242.5 227.13,242.95 228.6,243.39 230.07,243.83 231.54,244.26 233.01,244.69 234.47,245.11 235.94,245.53 237.41,245.94 238.88,246.35 240.35,246.76 241.82,247.16 243.28,247.55 244.75,247.94 246.22,248.33 247.69,248.71 249.16,249.09 250.63,249.46 252.09,249.83 253.56,250.19 255.03,250.56 256.5,250.91 257.97,251.27 259.44,251.62 260.91,251.96 262.37,252.31 263.84,252.65 265.31,252.98 266.78,253.32 268.25,253.64 269.72,253.97 271.18,254.29 272.65,254.61 274.12,254.93 275.59,255.24 277.06,255.55 278.53,255.86 279.99,256.16 281.46,256.46 282.93,256.76 284.4,257.05 285.87,257.34 287.34,257.63 288.81,257.92 290.27,258.2 291.74,258.48 293.21,258.76 294.68,259.04 296.15,259.31 297.62,259.58 299.08,259.85 300.55,260.12 302.02,260.38 303.49,260.64 304.96,260.9 306.43,261.16 307.89,261.41 309.36,261.66 310.83,261.91 312.3,262.16 313.77,262.4 315.24,262.65 316.71,262.89 318.17,263.12 319.64,263.36 321.11,263.6 322.58,263.83 324.05,264.06 325.52,264.29 326.98,264.51 328.45,264.74 329.92,264.96 331.39,265.18 332.86,265.4 334.33,265.62 335.79,265.83 337.26,266.05 338.73,266.26 340.2,266.47 341.67,266.68 343.14,266.88 344.61,267.09 346.07,267.29 347.54,267.5 349.01,267.7 350.48,267.89 351.95,268.09 353.42,268.29 354.88,268.48 356.35,268.67 357.82,268.86 359.29,269.05 360.76,269.24 362.23,269.43 363.69,269.61 365.16,269.8 366.63,269.98 368.1,270.16 369.57,270.34 371.04,270.52 372.51,270.69\" stroke=\"#16a34a\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.24\" y1=\"82.74\" x2=\"215.87\" y2=\"317.68\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"335.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"67.24\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"44.24\" y=\"332.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O</text><text x=\"94.4\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"133.56\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"172.72\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"211.87\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"251.03\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"290.19\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"329.35\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">7</text><text x=\"368.51\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"41.24\" y=\"282.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"41.24\" y=\"243.37\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"41.24\" y=\"204.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"41.24\" y=\"165.05\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"41.24\" y=\"125.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"41.24\" y=\"86.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"41.24\" y=\"47.58\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">7</text><circle cx=\"98.4\" cy=\"161.05\" r=\"2.8\" fill=\"#2563eb\"/><circle cx=\"176.72\" cy=\"223.71\" r=\"2.8\" fill=\"#16a34a\"/><circle cx=\"215.87\" cy=\"239.37\" r=\"2.8\" fill=\"#16a34a\"/><circle cx=\"294.19\" cy=\"258.95\" r=\"2.8\" fill=\"#16a34a\"/><circle cx=\"59.24\" cy=\"82.74\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"137.56\" cy=\"200.21\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"67.24\" y=\"78.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(0, 6)</text><text x=\"146.56\" y=\"195.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(2, 3)</text><text x=\"266.78\" y=\"227.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">y = 12/(x+2)</text><text x=\"212\" y=\"296\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\">y = -3x/2 + 6</text></svg>",
        "caption": "曲线 $y=\\dfrac{12}{x+2}(x\\ge 0)$ 与直线 $y=-\\dfrac{3}{2}x+6$ 的图象及交点",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "函数 $y=\\dfrac{12}{x+2}$ 在 $0\\le x<2$ 段的图象（位于直线下方）"
          },
          {
            "color": "#16a34a",
            "style": "solid",
            "label": "函数 $y=\\dfrac{12}{x+2}$ 在 $x\\ge 2$ 段的图象（不低于直线）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "直线 $y=-\\dfrac{3}{2}x+6$，与曲线交于 $(0,6)$ 和 $(2,3)$"
          }
        ]
      }
    ],
    "check": "用代数法验一遍：因为 $x\\ge 0$，所以 $2(x+2)>0$，不等式两边同乘 $2(x+2)$ 得 $24\\ge(-3x+12)(x+2)=-3x^2+6x+24$，整理得 $3x(x-2)\\ge 0$，结合 $x\\ge 0$ 得 $x=0$ 或 $x\\ge 2$，完全一致。",
    "pitfalls": [
      "第（3）问只写 $x\\ge 2$，漏掉了端点处的孤立解 $x=0$。因为题目给的范围是 $x\\ge 0$ 且不等式含等号，在 $x=0$ 处两边都等于 $6$，必须写上“或 $x=0$”。",
      "画 $y=\\dfrac{12}{x+2}(x\\ge 0)$ 的图象时只从表格第一点 $(1,4)$ 画起，忘了画到 $(0,6)$，从而看不出交点 $(0,6)$。"
    ],
    "summary": "看图象解含等号的不等式，先把边界点和交点全部标出，再逐段比高低，特别检查单独的相交端点有没有漏写。"
  },
  "25": {
    "answer": "（1）$y=x^2-2x+3$；（2）向上平移的最大距离为 $6$，向下平移的最大距离为 $\\dfrac{1}{4}$；（3）$\\triangle ABP$ 面积最大值为 $\\dfrac{27}{8}$，此时 $P\\left(\\dfrac{1}{4}, -\\dfrac{1}{2}\\right)$",
    "knowledge": [
      {
        "name": "二次函数的顶点式",
        "content": "已知抛物线顶点坐标为 $(h,k)$，设表达式为 $y=a(x-h)^2+k$，再代入另一个已知点求出 $a$。"
      },
      {
        "name": "直线与抛物线相切（判别式为 $0$）",
        "content": "直线与抛物线有且只有一个公共点时，联立两个表达式得到的一元二次方程判别式 $\\Delta=0$。线段平移求临界距离时，还要检验切点的横坐标是不是落在线段范围内。"
      },
      {
        "name": "水平割补法求三角形面积",
        "content": "已知直线与开口向右的抛物线交于 $A$，$B$ 两点，动点 $P$ 在直线左侧的抛物线上时，过点 $P$ 作水平线交直线 $AB$ 于点 $Q$，则 $S_{\\triangle ABP}=\\dfrac{1}{2}\\times PQ\\times|y_A-y_B|$，把面积写成关于点 $P$ 纵坐标的二次函数求最大值。"
      }
    ],
    "keys": [
      {
        "q": "与 $y$ 轴交点为 $C(0, 3)$，其顶点为 $D(1, 2)$",
        "m": "由顶点设顶点式，代入 $C(0,3)$ 即可求出表达式；两点也能定出直线 $CD$。",
        "at": [
          [
            1,
            "设二次函数的表达式为 $y=a(x-1)^2+2$"
          ],
          [
            2,
            "由 $C(0,3)$ 和 $D(1,2)$ 求直线 $CD$"
          ]
        ]
      },
      {
        "q": "将线段 $CM$ 上下移动，若线段 $CM$ 与二次函数的图象有交点",
        "m": "注意移动的是线段（横坐标限制在 $0\\le x\\le 3$）不是无限长直线：向上移到右端点 $M'$ 落在抛物线上为止，向下移到与抛物线相切为止。",
        "at": [
          [
            2,
            "线段 $CM$ 上点的横坐标范围是 $0\\le x\\le 3$"
          ],
          [
            3,
            "向下平移 $n$ 个单位长度"
          ],
          [
            3,
            "向上平移至右端点 $M_1$ 落在抛物线上"
          ]
        ]
      },
      {
        "q": "使其顶点与原点重合，然后将其图象绕 $O$ 点顺时针旋转 $90^\\circ$",
        "m": "先平移成 $y=x^2$，顺时针旋转 $90^\\circ$ 后点 $(u,v)$ 变成 $(v,-u)$，得到抛物线 $G$ 的关系式 $x=y^2$。",
        "at": [
          [
            4,
            "平移后抛物线为 $y=x^2$"
          ],
          [
            4,
            "$x=y^2$"
          ]
        ]
      },
      {
        "q": "直线 $y=-x+2$ 与 $G$ 交于 $A$，$B$ 两点，$P$ 为 $G$ 上位于直线 $AB$ 左侧一点",
        "m": "联立求出 $A(1,1)$ 和 $B(4,-2)$，再过 $P$ 作水平线交 $AB$ 于 $Q$ 表示面积。",
        "at": [
          [
            5,
            "联立 $x=y^2$ 与 $y=-x+2$"
          ],
          [
            6,
            "过点 $P$ 作 $PQ\\parallel x$ 轴交直线 $AB$ 于点 $Q$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $CM$ 向上和向下平移的最大距离",
        "m": "分别求出向上和向下两个方向的临界距离。"
      },
      {
        "goal": true,
        "q": "求 $\\triangle ABP$ 面积最大值，及此时点 $P$ 的坐标",
        "m": "面积最大值和点 $P$ 的坐标都要写出来。"
      }
    ],
    "idea": "第（1）问用顶点式求解。第（2）问先求 $M(3,0)$，再结合图看清线段 $CM$ 向下移的临界位置是相切（$\\Delta=0$），向上移的临界位置是右端点 $M$ 移到抛物线上。第（3）问由旋转得出 $G$ 满足 $x=y^2$，求出交点 $A$，$B$ 后，过点 $P$ 作水平线用“水平宽乘铅垂高的一半”把面积配方求最大值。",
    "steps": [
      {
        "title": "（1）用顶点式求二次函数表达式",
        "work": [
          "$\\because$ 二次函数图象的顶点为 $D(1,2)$",
          "设二次函数的表达式为 $y=a(x-1)^2+2$",
          "把 $C(0,3)$ 代入，得 $3=a(0-1)^2+2$",
          "$3=a+2$，$a=1$",
          "$\\therefore y=(x-1)^2+2=x^2-2x+3$"
        ],
        "why": "题目直接给出了顶点坐标，设顶点式只需要求一个未知数 $a$。"
      },
      {
        "title": "（2）求直线 $CD$ 的表达式与点 $M$ 的坐标",
        "work": [
          "设直线 $CD$ 的表达式为 $y=kx+b$",
          "由 $C(0,3)$ 和 $D(1,2)$ 求直线 $CD$：把 $x=0$，$y=3$ 代入得 $b=3$",
          "把 $x=1$，$y=2$ 代入 $y=kx+3$，得 $k+3=2$，解得 $k=-1$",
          "$\\therefore$ 直线 $CD$ 的表达式为 $y=-x+3$",
          "令 $y=0$，得 $-x+3=0$，$x=3$，$\\therefore M(3,0)$",
          "线段 $CM$ 上点的横坐标范围是 $0\\le x\\le 3$"
        ],
        "why": "要先弄清线段 $CM$ 在哪里、横坐标从几到几，才能判断平移后哪里最后脱离抛物线。"
      },
      {
        "title": "（2）分别求向上和向下平移的最大距离",
        "work": [
          "设线段 $CM$ 向下平移 $n$ 个单位长度（$n>0$），得到线段 $C_2M_2$（第一幅图中蓝色虚线），所在直线为 $y=-x+3-n$",
          "联立 $y=x^2-2x+3$ 与 $y=-x+3-n$，得 $x^2-2x+3=-x+3-n$",
          "$x^2-x+n=0$（移项、合并同类项）",
          "当直线与抛物线相切时，$\\Delta=(-1)^2-4\\times 1\\times n=0$",
          "$1-4n=0$，解得 $n=\\dfrac{1}{4}$",
          "此时方程为 $x^2-x+\\dfrac{1}{4}=0$，即 $\\left(x-\\dfrac{1}{2}\\right)^2=0$，切点 $T$ 的横坐标 $x=\\dfrac{1}{2}$ 在 $0\\le x\\le 3$ 内，所以向下平移的最大距离为 $\\dfrac{1}{4}$",
          "再看向上平移：对比两个端点，左端点 $C(0,3)$ 本来就在抛物线上，右端点 $M(3,0)$ 在抛物线下方，线段向上平移时右端点 $M$ 向上移动到 $M_1$（第一幅图中红色虚线）",
          "向上平移至右端点 $M_1$ 落在抛物线上时，把 $x=3$ 代入 $y=x^2-2x+3$，得 $y=3^2-2\\times 3+3=6$，即 $M_1(3,6)$",
          "此时向上平移的距离为 $6-0=6$（左端点 $C_1(0,9)$ 已在抛物线上方，再往上移整个线段在 $0\\le x\\le 3$ 内都位于抛物线上方，不再有交点）",
          "$\\therefore$ 线段 $CM$ 向上平移的最大距离为 $6$，向下平移的最大距离为 $\\dfrac{1}{4}$"
        ],
        "why": "抛物线在 $0\\le x\\le 3$ 上向下凸，所以往下移最后离开的是切点 $T$；往上移时左端在 $y=3$、右端在 $y=6$，右端点 $M$ 更高，最后离开的是右端点 $M_1(3,6)$。"
      },
      {
        "title": "（3）求抛物线 $G$ 的关系式",
        "work": [
          "将 $y=(x-1)^2+2$ 平移使顶点与原点重合，平移后抛物线为 $y=x^2$",
          "设抛物线 $y=x^2$ 上任意一点为 $E(u,v)$（满足 $v=u^2$），将点 $E$ 绕原点 $O$ 顺时针旋转 $90^\\circ$ 得到抛物线 $G$ 上的点 $E'(x,y)$",
          "绕原点顺时针旋转 $90^\\circ$ 时，第一象限的点 $(u,v)$ 转到第四象限，由全等直角三角形可知横坐标变为 $v$、纵坐标变为 $-u$，即 $x=v$，$y=-u$（第二象限的点同样满足 $x=v$，$y=-u$）",
          "把 $v=x$，$u=-y$ 代入 $v=u^2$，得 $x=(-y)^2=y^2$",
          "$\\therefore$ 抛物线 $G$ 上任意一点 $(x,y)$ 满足关系式 $x=y^2$"
        ],
        "why": "把开口向上的 $y=x^2$ 顺时针转 $90^\\circ$ 变成开口向右，横纵坐标互换且有一个变号，写清坐标对应关系就能得到 $x=y^2$。"
      },
      {
        "title": "（3）求交点 $A$，$B$ 的坐标",
        "work": [
          "联立 $x=y^2$ 与 $y=-x+2$，把 $x=y^2$ 代入 $y=-x+2$，得 $y=-y^2+2$",
          "$y^2+y-2=0$（移项）",
          "$(y+2)(y-1)=0$（因式分解）",
          "$y_1=1$，$y_2=-2$",
          "当 $y=1$ 时，$x=1^2=1$；当 $y=-2$ 时，$x=(-2)^2=4$",
          "结合题图 2，点 $A$ 在第一象限，点 $B$ 在第四象限，$\\therefore A(1,1)$，$B(4,-2)$"
        ],
        "why": "用 $x=y^2$ 消去 $x$，解一元二次方程直接算出 $A$，$B$ 两点的纵坐标和横坐标。"
      },
      {
        "title": "（3）作水平线段 $PQ$，配方求 $\\triangle ABP$ 的最大面积",
        "work": [
          "设点 $P$ 的纵坐标为 $m$，因为点 $P$ 在抛物线 $G$（$x=y^2$）上且位于直线 $AB$ 左侧，所以 $P(m^2,m)$，且 $-2<m<1$",
          "过点 $P$ 作 $PQ\\parallel x$ 轴交直线 $AB$ 于点 $Q$（第二幅图中红色虚线）",
          "把 $y=m$ 代入直线 $AB$ 的表达式 $y=-x+2$，得 $x=2-m$，$\\therefore Q(2-m,m)$",
          "$\\because$ 点 $P$ 在直线 $AB$ 的左侧，$\\therefore PQ=(2-m)-m^2=-m^2-m+2$",
          "$S_{\\triangle ABP}=S_{\\triangle APQ}+S_{\\triangle BPQ}=\\dfrac{1}{2}\\times PQ\\times(y_A-y_Q)+\\dfrac{1}{2}\\times PQ\\times(y_Q-y_B)$",
          "$=\\dfrac{1}{2}\\times PQ\\times(y_A-y_B)$",
          "$=\\dfrac{1}{2}(-m^2-m+2)\\times[1-(-2)]$",
          "$=\\dfrac{3}{2}(-m^2-m+2)=-\\dfrac{3}{2}(m^2+m)+3$（拆开常数项）",
          "$=-\\dfrac{3}{2}\\left(m^2+m+\\dfrac{1}{4}-\\dfrac{1}{4}\\right)+3$（括号内配成完全平方）",
          "$=-\\dfrac{3}{2}\\left(m+\\dfrac{1}{2}\\right)^2+\\dfrac{3}{8}+3=-\\dfrac{3}{2}\\left(m+\\dfrac{1}{2}\\right)^2+\\dfrac{27}{8}$",
          "$\\because-\\dfrac{3}{2}<0$，且 $-\\dfrac{1}{2}$ 在 $-2<m<1$ 范围内",
          "$\\therefore$ 当 $m=-\\dfrac{1}{2}$ 时，$S_{\\triangle ABP}$ 取得最大值 $\\dfrac{27}{8}$",
          "此时 $x_P=m^2=\\left(-\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$，$\\therefore P\\left(\\dfrac{1}{4},-\\dfrac{1}{2}\\right)$"
        ],
        "why": "抛物线 $G$ 开口向右，横坐标是纵坐标的二次函数，所以把点 $P$ 的纵坐标设为 $m$、作水平线段 $PQ$ 分割三角形，比作铅垂线（要开根号）简便得多。"
      }
    ],
    "crux": 6,
    "end": [
      6,
      "$\\therefore$ 当 $m=-\\dfrac{1}{2}$ 时，$S_{\\triangle ABP}$ 取得最大值 $\\dfrac{27}{8}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 515.84\"><line x1=\"22\" y1=\"442.37\" x2=\"348\" y2=\"442.37\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"142.11\" y1=\"493.84\" x2=\"142.11\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M348,442.37 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M142.11,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"69.18,43.88 70.62,51.57 72.05,59.17 73.49,66.68 74.92,74.09 76.36,81.4 77.79,88.62 79.22,95.74 80.66,102.77 82.09,109.7 83.53,116.53 84.96,123.27 86.4,129.91 87.83,136.46 89.26,142.91 90.7,149.26 92.13,155.52 93.57,161.68 95,167.75 96.44,173.72 97.87,179.6 99.3,185.38 100.74,191.06 102.17,196.65 103.61,202.14 105.04,207.53 106.48,212.83 107.91,218.03 109.34,223.14 110.78,228.15 112.21,233.07 113.65,237.89 115.08,242.61 116.52,247.24 117.95,251.77 119.38,256.21 120.82,260.55 122.25,264.79 123.69,268.94 125.12,272.99 126.56,276.95 127.99,280.81 129.42,284.57 130.86,288.24 132.29,291.82 133.73,295.29 135.16,298.67 136.6,301.96 138.03,305.15 139.46,308.24 140.9,311.24 142.33,314.14 143.77,316.94 145.2,319.65 146.64,322.27 148.07,324.78 149.5,327.21 150.94,329.53 152.37,331.76 153.81,333.9 155.24,335.93 156.68,337.88 158.11,339.72 159.54,341.47 160.98,343.13 162.41,344.69 163.85,346.15 165.28,347.51 166.72,348.79 168.15,349.96 169.58,351.04 171.02,352.02 172.45,352.91 173.89,353.7 175.32,354.4 176.76,354.99 178.19,355.5 179.62,355.91 181.06,356.22 182.49,356.43 183.93,356.55 185.36,356.58 186.8,356.5 188.23,356.34 189.66,356.07 191.1,355.71 192.53,355.26 193.97,354.7 195.4,354.06 196.84,353.31 198.27,352.47 199.7,351.54 201.14,350.51 202.57,349.38 204.01,348.16 205.44,346.84 206.88,345.42 208.31,343.91 209.74,342.3 211.18,340.6 212.61,338.8 214.05,336.91 215.48,334.92 216.92,332.83 218.35,330.65 219.78,328.37 221.22,326 222.65,323.53 224.09,320.96 225.52,318.3 226.96,315.54 228.39,312.69 229.83,309.74 231.26,306.69 232.69,303.55 234.13,300.31 235.56,296.98 237,293.55 238.43,290.02 239.87,286.4 241.3,282.69 242.73,278.87 244.17,274.96 245.6,270.96 247.04,266.86 248.47,262.66 249.91,258.37 251.34,253.98 252.77,249.5 254.21,244.92 255.64,240.24 257.08,235.47 258.51,230.6 259.95,225.64 261.38,220.58 262.81,215.42 264.25,210.17 265.68,204.82 267.12,199.38 268.55,193.84 269.99,188.2 271.42,182.47 272.85,176.64 274.29,170.72 275.72,164.7 277.16,158.59 278.59,152.38 280.03,146.07 281.46,139.67 282.89,133.17 284.33,126.57 285.76,119.88 287.2,113.1 288.63,106.21 290.07,99.23 291.5,92.16 292.93,84.99 294.37,77.72 295.8,70.36 297.24,62.9 298.67,55.35\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.11\" y1=\"313.68\" x2=\"270.79\" y2=\"442.37\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.11\" y1=\"56.32\" x2=\"270.79\" y2=\"185\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.11\" y1=\"324.41\" x2=\"270.79\" y2=\"453.09\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"270.79\" y1=\"442.37\" x2=\"270.79\" y2=\"185\" stroke=\"#e11d48\" stroke-width=\"1.1\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"344\" y=\"460.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"150.11\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"128.11\" y=\"458.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"142.11\" cy=\"313.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"124\" y=\"311\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"142.11\" cy=\"324.41\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"116\" y=\"337\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"185\" cy=\"356.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"189\" y=\"347.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"270.79\" cy=\"442.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"277.79\" y=\"437.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"142.11\" cy=\"56.32\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"118.11\" y=\"61.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"270.79\" cy=\"185\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"277.79\" y=\"189\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"163.55\" cy=\"345.86\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"146.55\" y=\"361.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">T</text><circle cx=\"270.79\" cy=\"453.09\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"277.79\" y=\"468.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"276.79\" y=\"309.11\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">+6</text></svg>",
        "caption": "第（2）问：线段 $CM$ 向上移至右端点 $M_1(3,6)$，向下移至切点 $T\\left(\\dfrac{1}{2},\\dfrac{9}{4}\\right)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "向上平移最大距离 $6$ 后的位置 $C_1M_1$（端点 $M_1$ 落在抛物线上）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "向下平移最大距离 $\\dfrac{1}{4}$ 后的位置 $C_2M_2$（在点 $T$ 处与抛物线相切）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 339.02\"><polygon points=\"131.91,97.2 305.45,270.74 88.52,183.97\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"155.05\" x2=\"398\" y2=\"155.05\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"74.06\" y1=\"317.02\" x2=\"74.06\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,155.05 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M74.06,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"393.52,290.98 385.83,289.34 378.24,287.69 370.74,286.05 363.34,284.4 356.03,282.76 348.81,281.11 341.69,279.47 334.66,277.82 327.72,276.18 320.88,274.53 314.13,272.89 307.48,271.24 300.91,269.6 294.44,267.95 288.07,266.31 281.79,264.66 275.6,263.02 269.51,261.37 263.51,259.73 257.6,258.08 251.79,256.44 246.07,254.79 240.44,253.15 234.91,251.5 229.47,249.86 224.12,248.21 218.87,246.57 213.71,244.92 208.65,243.28 203.67,241.63 198.8,239.99 194.01,238.34 189.32,236.7 184.72,235.05 180.22,233.41 175.81,231.76 171.49,230.12 167.27,228.47 163.14,226.83 159.1,225.18 155.16,223.54 151.31,221.89 147.56,220.25 143.9,218.6 140.33,216.96 136.85,215.31 133.47,213.67 130.19,212.02 126.99,210.38 123.89,208.73 120.88,207.09 117.97,205.44 115.15,203.8 112.43,202.15 109.79,200.51 107.25,198.86 104.81,197.22 102.46,195.57 100.2,193.93 98.03,192.28 95.96,190.64 93.99,188.99 92.1,187.35 90.31,185.7 88.61,184.06 87.01,182.41 85.5,180.77 84.08,179.12 82.76,177.48 81.53,175.83 80.4,174.19 79.35,172.54 78.41,170.9 77.55,169.25 76.79,167.61 76.12,165.96 75.55,164.32 75.07,162.67 74.68,161.03 74.39,159.38 74.19,157.74 74.08,156.09 74.07,154.45 74.15,152.8 74.32,151.16 74.59,149.51 74.95,147.87 75.41,146.22 75.96,144.58 76.6,142.93 77.33,141.29 78.16,139.64 79.08,138 80.1,136.35 81.21,134.71 82.41,133.06 83.71,131.42 85.1,129.77 86.59,128.13 88.16,126.48 89.84,124.84 91.6,123.19 93.46,121.55 95.41,119.9 97.46,118.26 99.59,116.61 101.83,114.97 104.15,113.32 106.57,111.68 109.09,110.03 111.69,108.39 114.39,106.74 117.19,105.1 120.07,103.45 123.06,101.81 126.13,100.16 129.3,98.52 132.56,96.87 135.92,95.23 139.36,93.58 142.91,91.94 146.54,90.29 150.27,88.65 154.1,87 158.01,85.36 162.02,83.71 166.13,82.07 170.32,80.42 174.61,78.78 179,77.13 183.48,75.49 188.05,73.84 192.71,72.2 197.47,70.55 202.32,68.91 207.27,67.26 212.31,65.62 217.44,63.97 222.67,62.33 227.99,60.68 233.4,59.04 238.91,57.39 244.51,55.75 250.2,54.1 255.99,52.46 261.87,50.81 267.85,49.17 273.92,47.52 280.08,45.88 286.33,44.23 292.68,42.59 299.13,40.94 305.66,39.3 312.29,37.65 319.02,36.01 325.83,34.36 332.74,32.72 339.75,31.07 346.85,29.43 354.04,27.78\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.49\" y1=\"27.78\" x2=\"345.94\" y2=\"311.23\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.52\" y1=\"183.97\" x2=\"131.91\" y2=\"97.2\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.52\" y1=\"183.97\" x2=\"305.45\" y2=\"270.74\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.52\" y1=\"183.97\" x2=\"218.68\" y2=\"183.97\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"173.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"82.06\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"60.06\" y=\"171.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"131.91\" cy=\"97.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"129\" y=\"82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"305.45\" cy=\"270.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"315.45\" y=\"268.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"88.52\" cy=\"183.97\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"55\" y=\"196\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"218.68\" cy=\"183.97\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"226.68\" y=\"179.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"311.23\" y=\"30.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">G</text></svg>",
        "caption": "第（3）问：过点 $P$ 作水平线段 $PQ$ 将 $\\triangle ABP$ 分成上下两个三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "水平线段 $PQ$，长度是 $-m^2-m+2$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "取得最大面积 $\\dfrac{27}{8}$ 时的 $\\triangle ABP$"
          }
        ]
      }
    ],
    "check": "第（2）问可用代数范围法验：移位 $t$ 后满足 $x^2-2x+3=-x+3+t$，即 $t=x^2-x=\\left(x-\\dfrac{1}{2}\\right)^2-\\dfrac{1}{4}$（$0\\le x\\le 3$），最小值 $-\\dfrac{1}{4}$（向下 $\\dfrac{1}{4}$），最大值在 $x=3$ 处为 $6$（向上 $6$），完全一致。",
    "pitfalls": [
      "第（2）问只算左端点 $C$ 向上移的情况，或者以为向下移的临界位置是经过顶点 $D(1,2)$（其实 $D$ 本就在原线段 $CM$ 上，还能继续向下移 $\\dfrac{1}{4}$ 到相切）。",
      "第（3）问误设 $P(x,\\sqrt{x})$，忘了点 $P$ 的纵坐标可以为负数（本题最优的 $P$ 就在第四象限，纵坐标 $-\\dfrac{1}{2}<0$）。设 $P(m^2,m)$ 能覆盖上下两支。"
    ],
    "summary": "线段平移与抛物线有交点，抓住“相切”和“端点”两个临界状态；开口向右的抛物线求面积最值，设纵坐标为参数并作水平线段分割三角形。"
  },
  "26": {
    "answer": "（1）$\\dfrac{\\sqrt{3}}{2}$，$\\dfrac{\\sqrt{3}}{2}$；（2）$BE=6\\sqrt{3}$；（3）$4\\sqrt{7}$",
    "knowledge": [
      {
        "name": "“一线三垂直”与共顶点旋转相似",
        "content": "有公共直角顶点的两个直角三角形，通过“同角的余角相等”可证得一组锐角相等，从而由两角相等判定相似。矩形里出现绕顶点旋转 $90^\\circ$ 的两条射线时优先使用。"
      },
      {
        "name": "旋转缩放构造手拉手相似",
        "content": "求形如 $PC+k\\cdot PA$（$k\\ne 1$）的最值时，常把系数 $k$ 对应的线段通过共顶点旋转并按比例 $k$ 缩放，转化成另一条线段 $CM=k\\cdot PA$，再用两点之间线段最短分析 $PC+CM\\ge PM$。"
      }
    ],
    "keys": [
      {
        "q": "在矩形 $ABCD$ 中，$AB=3$，$AD=2\\sqrt{3}$",
        "m": "$BC=AD=2\\sqrt{3}$，$CD=AB=3$，四个角都是直角，且 $\\dfrac{AB}{AD}=\\dfrac{\\sqrt{3}}{2}$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=3$，$AD=2\\sqrt{3}$"
          ],
          [
            2,
            "$\\because\\dfrac{AB}{AD}=\\dfrac{\\sqrt{3}}{2}$"
          ]
        ]
      },
      {
        "q": "将射线 $AE$ 绕点 $A$ 逆时针旋转 $90^\\circ$，交 $CD$ 延长线于点 $G$",
        "m": "$\\angle EAG=90^\\circ$，结合 $\\angle BAD=90^\\circ$ 推出 $\\angle BAE=\\angle DAG$，从而 $\\triangle ABE\\sim\\triangle ADG$。",
        "at": [
          [
            1,
            "$\\because$ 射线 $AE$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得到射线 $AG$"
          ]
        ]
      },
      {
        "q": "以线段 $AE$，$AG$ 为邻边作矩形 $AEFG$",
        "m": "$\\angle AEF=90^\\circ$ 且 $EF=AG$，所以 $\\dfrac{AE}{EF}=\\dfrac{AE}{AG}=\\dfrac{\\sqrt{3}}{2}$。",
        "at": [
          [
            2,
            "$\\because$ 四边形 $AEFG$ 是矩形"
          ],
          [
            4,
            "$\\therefore EF=AG=4$"
          ]
        ]
      },
      {
        "q": "当点 $F$、$B$、$D$ 共线时",
        "m": "$\\angle FBM=\\angle DBC$，$\\tan\\angle FBM=\\tan\\angle DBC$，由此列出关于 $BE$ 的方程。",
        "at": [
          [
            3,
            "$\\because$ 点 $F$，$B$，$D$ 共线"
          ]
        ]
      },
      {
        "q": "当 $EA=2EC$ 时，在平面内有一动点 $P$，满足 $PE=2EF$",
        "m": "先由勾股定理算出 $EC=\\sqrt{3}$、$EA=2\\sqrt{3}$、$\\angle AEC=120^\\circ$，进而算出 $EF=4$、$PE=8$。",
        "at": [
          [
            4,
            "$\\because EA=2EC$"
          ],
          [
            4,
            "$PE=2EF=2\\times 4=8$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求线段 $BE$ 的长",
        "m": "作垂线 $FM\\perp BE$ 的延长线，用相似表示 $EM$ 和 $FM$ 后列方程。"
      },
      {
        "goal": true,
        "q": "$PC+\\frac{1}{2}PA$ 的最小值",
        "m": "利用 $\\dfrac{EC}{EA}=\\dfrac{1}{2}$ 与 $\\angle AEC=120^\\circ$ 构造相似转化 $\\dfrac{1}{2}PA$。"
      }
    ],
    "idea": "第（1）问用正切定义和 $\\triangle ABE\\sim\\triangle ADG$ 直接求值。第（2）问过点 $F$ 作 $FM\\perp BE$ 的延长线，由“一线三垂直”证 $\\triangle EMF\\sim\\triangle ABE$，把 $EM$ 和 $FM$ 用 $BE$ 表示，再由 $F$，$B$，$D$ 共线列正切方程求 $BE$。第（3）问先求 $E$ 为 $BC$ 中点、$\\angle AEC=120^\\circ$、$PE=8$，再把 $EP$ 绕 $E$ 顺时针旋转 $120^\\circ$ 并缩为一半得到 $EM=4$，证 $\\triangle AEP\\sim\\triangle CEM$ 将 $\\dfrac{1}{2}PA$ 转化为 $CM$。",
    "steps": [
      {
        "title": "（1）求 $\\tan\\angle ACB$ 和 $\\dfrac{BE}{DG}$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$AB=3$，$AD=2\\sqrt{3}$",
          "$\\therefore BC=AD=2\\sqrt{3}$，$\\angle B=\\angle BAD=\\angle ADC=90^\\circ$（矩形的对边相等，四个角都是直角）",
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\tan\\angle ACB=\\dfrac{AB}{BC}=\\dfrac{3}{2\\sqrt{3}}=\\dfrac{\\sqrt{3}}{2}$（分子、分母同乘 $\\sqrt{3}$ 并约分）",
          "$\\because$ 射线 $AE$ 绕点 $A$ 逆时针旋转 $90^\\circ$ 得到射线 $AG$",
          "$\\therefore\\angle EAG=90^\\circ$（旋转角是 $90^\\circ$）",
          "$\\therefore\\angle BAE+\\angle EAD=90^\\circ$，$\\angle DAG+\\angle EAD=90^\\circ$",
          "$\\therefore\\angle BAE=\\angle DAG$（同角的余角相等）",
          "$\\because$ 点 $G$ 在 $CD$ 的延长线上，$\\therefore\\angle ADG=180^\\circ-\\angle ADC=90^\\circ=\\angle B$（平角是 $180^\\circ$）",
          "$\\therefore\\triangle ABE\\sim\\triangle ADG$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{BE}{DG}=\\dfrac{AB}{AD}=\\dfrac{3}{2\\sqrt{3}}=\\dfrac{\\sqrt{3}}{2}$（相似三角形的对应边成比例）"
        ],
        "why": "两个直角 $\\angle BAD$ 和 $\\angle EAG$ 重叠在 $\\angle EAD$ 上，用同角的余角相等立刻证出 $\\triangle ABE\\sim\\triangle ADG$。"
      },
      {
        "title": "（2）作 $FM\\perp BE$ 的延长线，证 $\\triangle EMF\\sim\\triangle ABE$",
        "work": [
          "过点 $F$ 作 $FM\\perp BE$ 的延长线于点 $M$（第一幅图中红色虚线）",
          "当 $E$ 在 $BC$ 的延长线上时，射线 $AE$ 仍在 $\\angle BAD$ 内部，与第（1）问完全相同可得 $\\triangle ABE\\sim\\triangle ADG$",
          "$\\because\\dfrac{AB}{AD}=\\dfrac{\\sqrt{3}}{2}$，$\\therefore\\dfrac{AE}{AG}=\\dfrac{AB}{AD}=\\dfrac{\\sqrt{3}}{2}$（相似三角形的对应边成比例）",
          "$\\because$ 四边形 $AEFG$ 是矩形，$\\therefore EF=AG$，$\\angle AEF=90^\\circ$（矩形的对边相等，四个角都是直角）",
          "$\\therefore\\dfrac{AE}{EF}=\\dfrac{\\sqrt{3}}{2}$，即 $\\dfrac{EF}{AE}=\\dfrac{2}{\\sqrt{3}}=\\dfrac{2\\sqrt{3}}{3}$（等量代换并分母有理化）",
          "$\\because\\angle AEF=90^\\circ$，点 $M$ 在 $BE$ 的延长线上",
          "$\\therefore\\angle AEB+\\angle FEM=90^\\circ$（平角是 $180^\\circ$）",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle AEB+\\angle BAE=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle FEM=\\angle BAE$（同角的余角相等）",
          "又 $\\angle EMF=\\angle B=90^\\circ$，$\\therefore\\triangle EMF\\sim\\triangle ABE$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{EM}{AB}=\\dfrac{FM}{BE}=\\dfrac{EF}{AE}=\\dfrac{2\\sqrt{3}}{3}$（相似三角形的对应边成比例）",
          "$\\therefore EM=\\dfrac{2\\sqrt{3}}{3}\\times 3=2\\sqrt{3}$（代入 $AB=3$），$FM=\\dfrac{2\\sqrt{3}}{3}BE$"
        ],
        "why": "点 $F$ 在矩形 $AEFG$ 的顶点上且 $\\angle AEF=90^\\circ$，向直线 $BE$ 作垂线就构成“一线三垂直”，正好把 $EM$ 和 $FM$ 用 $BE$ 表示出来。"
      },
      {
        "title": "（2）利用 $F$，$B$，$D$ 共线列方程求 $BE$",
        "work": [
          "设 $BE=x$（$x>2\\sqrt{3}$），由第 2 步得 $EM=2\\sqrt{3}$，$FM=\\dfrac{2\\sqrt{3}}{3}x$",
          "$\\therefore BM=BE+EM=x+2\\sqrt{3}$",
          "$\\because$ 点 $F$，$B$，$D$ 共线，点 $C$，$E$，$M$ 都在射线 $BC$ 上",
          "$\\therefore\\angle FBM=\\angle DBC$（射线 $BF$ 与 $BD$ 重合，射线 $BM$ 与 $BC$ 重合）",
          "在 $\\mathrm{Rt}\\triangle BCD$ 中，$\\tan\\angle DBC=\\dfrac{CD}{BC}=\\dfrac{3}{2\\sqrt{3}}=\\dfrac{\\sqrt{3}}{2}$",
          "在 $\\mathrm{Rt}\\triangle BMF$ 中，$\\tan\\angle FBM=\\dfrac{FM}{BM}=\\dfrac{\\dfrac{2\\sqrt{3}}{3}x}{x+2\\sqrt{3}}$",
          "$\\therefore\\dfrac{\\dfrac{2\\sqrt{3}}{3}x}{x+2\\sqrt{3}}=\\dfrac{\\sqrt{3}}{2}$",
          "$\\dfrac{4\\sqrt{3}}{3}x=\\sqrt{3}(x+2\\sqrt{3})$（交叉相乘）",
          "$\\dfrac{4}{3}x=x+2\\sqrt{3}$（两边都除以 $\\sqrt{3}$）",
          "$\\dfrac{1}{3}x=2\\sqrt{3}$（移项、合并同类项）",
          "$x=6\\sqrt{3}$（两边都乘 $3$）",
          "$\\therefore BE=6\\sqrt{3}$"
        ],
        "why": "三点共线说明 $BF$ 和 $BD$ 是同一条射线，用同一个角在两个直角三角形中的正切值相等，就能列出一元一次方程。"
      },
      {
        "title": "（3）求 $EC$，$EA$，$\\angle AEC$ 和 $PE$",
        "work": [
          "设 $EC=a$（$0<a<2\\sqrt{3}$），$\\because EA=2EC$，$\\therefore EA=2a$，$BE=BC-EC=2\\sqrt{3}-a$",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$AB^2+BE^2=EA^2$（勾股定理）",
          "$3^2+(2\\sqrt{3}-a)^2=(2a)^2$",
          "$9+12-4\\sqrt{3}a+a^2=4a^2$（展开平方）",
          "$3a^2+4\\sqrt{3}a-21=0$（移项、合并同类项）",
          "$(a-\\sqrt{3})(3a+7\\sqrt{3})=0$（因式分解）",
          "$a_1=\\sqrt{3}$，$a_2=-\\dfrac{7\\sqrt{3}}{3}$（舍去，$a>0$）",
          "$\\therefore EC=\\sqrt{3}$，$BE=2\\sqrt{3}-\\sqrt{3}=\\sqrt{3}$，$EA=2\\sqrt{3}$",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\tan\\angle AEB=\\dfrac{AB}{BE}=\\dfrac{3}{\\sqrt{3}}=\\sqrt{3}$，$\\therefore\\angle AEB=60^\\circ$",
          "$\\therefore\\angle AEC=180^\\circ-60^\\circ=120^\\circ$（平角是 $180^\\circ$）",
          "由第（1）问 $\\triangle ABE\\sim\\triangle ADG$ 得 $\\dfrac{AE}{AG}=\\dfrac{\\sqrt{3}}{2}$，$\\therefore AG=\\dfrac{2}{\\sqrt{3}}\\times 2\\sqrt{3}=4$",
          "$\\therefore EF=AG=4$，$PE=2EF=2\\times 4=8$"
        ],
        "why": "动点 $P$ 的条件依赖 $EF$，而 $E$ 的位置由 $EA=2EC$ 唯一决定，所以先算出所有固定线段和角度。"
      },
      {
        "title": "（3）构造旋转相似，将 $\\dfrac{1}{2}PA$ 转化为 $CM$",
        "work": [
          "将线段 $EP$ 绕点 $E$ 顺时针旋转 $120^\\circ$ 并把线段长度缩小为原来的一半，得到线段 $EM$（第二幅图中红色虚线），连接 $CM$（红色虚线）和 $PM$（蓝色虚线）",
          "则 $EM=\\dfrac{1}{2}EP=\\dfrac{1}{2}\\times 8=4$，$\\angle PEM=120^\\circ$",
          "$\\because\\dfrac{EC}{EA}=\\dfrac{\\sqrt{3}}{2\\sqrt{3}}=\\dfrac{1}{2}$，$\\dfrac{EM}{EP}=\\dfrac{1}{2}$",
          "$\\therefore\\dfrac{EC}{EA}=\\dfrac{EM}{EP}$",
          "$\\because$ 把射线 $EA$ 与射线 $EP$ 同时绕点 $E$ 顺时针旋转 $120^\\circ$ 分别得到射线 $EC$ 与射线 $EM$",
          "$\\therefore\\angle AEP=\\angle CEM$（旋转不改变两条射线的夹角）",
          "$\\therefore\\triangle AEP\\sim\\triangle CEM$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\dfrac{CM}{PA}=\\dfrac{EM}{EP}=\\dfrac{1}{2}$，即 $CM=\\dfrac{1}{2}PA$（相似三角形的对应边成比例；若 $A$，$E$，$P$ 共线，则 $C$，$E$，$M$ 也共线，同样有 $CM=\\dfrac{1}{2}PA$）",
          "$\\therefore PC+\\dfrac{1}{2}PA=PC+CM\\ge PM$（两点之间线段最短）"
        ],
        "why": "注意到 $EC:EA=1:2$ 恰好与所求式子里的系数 $\\dfrac{1}{2}$ 相同，且 $\\angle AEC=120^\\circ$，按同样的比例和角度把 $EP$ 转过去，就能造出手拉手相似把 $\\dfrac{1}{2}PA$ 换成 $CM$。"
      },
      {
        "title": "（3）作垂线求定长 $PM$",
        "work": [
          "过点 $M$ 作 $MH\\perp PE$ 的延长线于点 $H$（第二幅图中绿色虚线）",
          "$\\because\\angle PEM=120^\\circ$，$\\therefore\\angle MEH=180^\\circ-120^\\circ=60^\\circ$（平角是 $180^\\circ$）",
          "在 $\\mathrm{Rt}\\triangle MEH$ 中，$\\angle MHE=90^\\circ$，$EM=4$，$\\angle MEH=60^\\circ$",
          "$\\therefore EH=EM\\cdot\\cos 60^\\circ=4\\times\\dfrac{1}{2}=2$，$MH=EM\\cdot\\sin 60^\\circ=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$（锐角三角函数的定义）",
          "$\\therefore PH=PE+EH=8+2=10$",
          "在 $\\mathrm{Rt}\\triangle PMH$ 中，$PM=\\sqrt{PH^2+MH^2}=\\sqrt{10^2+(2\\sqrt{3})^2}=\\sqrt{100+12}=\\sqrt{112}=4\\sqrt{7}$（勾股定理）",
          "$\\therefore$ 由 $PC+\\dfrac{1}{2}PA=PC+CM\\ge PM$，得所求最小值为 $4\\sqrt{7}$"
        ],
        "why": "在含 $120^\\circ$ 角的 $\\triangle PEM$ 中，向钝角一边的延长线作高，出现 $60^\\circ$ 直角三角形，用勾股定理就能算出定长 $PM=4\\sqrt{7}$（关于等号实际能否取到的严格说明，见上方“题目说明”）。"
      }
    ],
    "crux": 5,
    "end": [
      6,
      "$\\therefore$ 由 $PC+\\dfrac{1}{2}PA=PC+CM\\ge PM$，得所求最小值为 $4\\sqrt{7}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 392.84\"><polygon points=\"118.09,53.33 55.42,53.33 55.42,270.42\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"55.42,270.42 55.42,342.78 306.09,342.78\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"118.09,53.33 55.42,53.33 55.42,125.69 118.09,125.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.42\" y1=\"125.69\" x2=\"55.42\" y2=\"270.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"118.09\" y1=\"125.69\" x2=\"368.76\" y2=\"125.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"118.09,53.33 55.42,270.42 306.09,342.78 368.76,125.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.42\" y1=\"53.33\" x2=\"306.09\" y2=\"342.78\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.42\" y1=\"270.42\" x2=\"55.42\" y2=\"342.78\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"306.09\" y1=\"342.78\" x2=\"55.42\" y2=\"342.78\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"55.42,332.78 65.42,332.78 65.42,342.78\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"57.92,261.77 66.57,264.27 64.07,272.91\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"118.09\" cy=\"53.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"123.09\" y=\"46.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.42\" cy=\"53.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.42\" y=\"47.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"55.42\" cy=\"125.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.42\" y=\"130.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"118.09\" cy=\"125.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"125.09\" y=\"117.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"55.42\" cy=\"270.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.42\" y=\"275.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"368.76\" cy=\"125.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.76\" y=\"130.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"306.09\" cy=\"342.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"312.09\" y=\"356.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"55.42\" cy=\"342.78\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"35.42\" y=\"356.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
        "caption": "第（2）问：过点 $F$ 作 $FM\\perp BE$ 的延长线，由一线三垂直证 $\\triangle EMF\\sim\\triangle ABE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $FM\\perp BM$ 及延长段 $EM$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle ABE$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle EMF$，与 $\\triangle ABE$ 相似"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 305.76\"><polygon points=\"122.68,123.75 57.03,137.71 81.2,251.42\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"223.36,65.63 122.68,65.63 122.68,181.88 223.36,181.88\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223.36,65.63 122.68,123.75 189.8,240.01 290.47,181.88\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"223.36\" y1=\"181.88\" x2=\"290.47\" y2=\"181.88\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.29\" y1=\"67.93\" x2=\"223.36\" y2=\"65.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.29\" y1=\"67.93\" x2=\"122.68\" y2=\"123.75\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.29\" y1=\"67.93\" x2=\"122.68\" y2=\"181.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"122.68\" y1=\"123.75\" x2=\"81.2\" y2=\"251.42\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"122.68\" y1=\"181.88\" x2=\"81.2\" y2=\"251.42\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"385.29\" y1=\"67.93\" x2=\"81.2\" y2=\"251.42\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"122.68\" y1=\"123.75\" x2=\"57.03\" y2=\"137.71\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"81.2\" y1=\"251.42\" x2=\"57.03\" y2=\"137.71\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"65.83,135.84 67.7,144.64 58.9,146.51\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M117.73,138.97 A16,16 0 0,1 107.03,127.08\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"223.36\" cy=\"65.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226.36\" y=\"57.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"122.68\" cy=\"65.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.68\" y=\"61.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"122.68\" cy=\"181.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"124\" y=\"198\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"223.36\" cy=\"181.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226\" y=\"197\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"122.68\" cy=\"123.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.68\" y=\"118.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"189.8\" cy=\"240.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184.8\" y=\"257.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"290.47\" cy=\"181.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296.47\" y=\"191.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"385.29\" cy=\"67.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"391.29\" y=\"71.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"81.2\" cy=\"251.42\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"65.2\" y=\"265.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"57.03\" cy=\"137.71\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"40.03\" y=\"141.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><text x=\"73.81\" y=\"167.52\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#16a34a\">60°</text></svg>",
        "caption": "第（3）问：将 $EP$ 顺时针旋转 $120^\\circ$ 并缩为一半得 $EM=4$，作高 $MH$ 求 $PM=4\\sqrt{7}$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "旋转缩放得到的 $EM=4$ 与转化线段 $CM=\\dfrac{1}{2}PA$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "定长线段 $PM=4\\sqrt{7}$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "延长 $PE$ 至 $H$ 并作 $MH\\perp PH$，用来求 $PM$"
          }
        ]
      }
    ],
    "stemIssue": "第（3）问通过手拉手相似得到 $PC+\\dfrac{1}{2}PA=PC+CM\\ge PM=4\\sqrt{7}$，但等号成立要求点 $C$ 落在线段 $PM$ 上。在 $\\triangle PEM$ 中，面积为 $\\dfrac{1}{2}\\times PE\\times MH=\\dfrac{1}{2}\\times 8\\times 2\\sqrt{3}=8\\sqrt{3}$，所以点 $E$ 到线段 $PM$ 的距离（$PM$ 边上的高）为 $\\dfrac{2\\times 8\\sqrt{3}}{4\\sqrt{7}}=\\dfrac{4\\sqrt{21}}{7}$。因为 $\\left(\\dfrac{4\\sqrt{21}}{7}\\right)^2=\\dfrac{48}{7}>3=(\\sqrt{3})^2=EC^2$，即点 $E$ 到线段 $PM$ 的最小距离大于 $EC$，所以无论点 $P$ 运动到哪里，线段 $PM$ 都无法经过点 $C$，等号实际取不到，$PC+\\dfrac{1}{2}PA$ 的真实最小值严格大于 $4\\sqrt{7}$。",
    "pitfalls": [
      "第（2）问把相似三角形的对应边写反，把 $EM$ 与 $BE$ 对应、把 $FM$ 与 $AB$ 对应，会列错方程。",
      "第（3）问旋转构造时忘记把 $EP$ 同时缩小为一半，直接旋转成 $EM=8$，导致无法与 $EC:EA=1:2$ 构成相似。"
    ],
    "summary": "矩形内绕顶点旋转 $90^\\circ$ 先证两直角三角形相似；遇到点在延长线上共线问题，过动矩形顶点向已知边作垂线构造“一线三垂直”；带系数的线段和最值用同比例旋转缩放转化成折线求长。"
  }
} };
