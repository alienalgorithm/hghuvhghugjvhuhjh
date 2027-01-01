/* 2026年10月济南实验初级中学九年级上学期月考数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shiyan-oct-2026"] = {
  q: {
  "1": {
    "answer": "D",
    "knowledge": [
      {
        "name": "成比例线段的定义",
        "content": "四条线段 $a$、$b$、$c$、$d$ 成比例，是指按顺序满足 $\\dfrac{a}{b}=\\dfrac{c}{d}$（即 $ad=bc$）。已知其中三条线段的长，求第四条线段的长时用。"
      }
    ],
    "keys": [
      {
        "q": "线段 $a$、$b$、$c$、$d$ 是成比例线段",
        "m": "四条线段按给出的顺序成比例，可以写出比例式 $\\dfrac{a}{b}=\\dfrac{c}{d}$。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{a}{b}=\\dfrac{c}{d}$"
          ]
        ]
      },
      {
        "q": "$a = 1\\text{cm}$，$b = 3\\text{cm}$，$c = 2\\text{cm}$",
        "m": "三条线段单位都是 $\\text{cm}$，不用换算，直接代入比例式。",
        "at": [
          [
            1,
            "$\\dfrac{1}{3}=\\dfrac{2}{d}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $d =$",
        "m": "由比例式交叉相乘求出 $d$，单位与已知线段相同。"
      }
    ],
    "idea": "按成比例线段的顺序写出比例式，代入已知的三条线段长度求出 $d$。",
    "steps": [
      {
        "title": "列比例式并求解",
        "work": [
          "$\\because$ 线段 $a$、$b$、$c$、$d$ 是成比例线段",
          "$\\therefore\\dfrac{a}{b}=\\dfrac{c}{d}$（成比例线段的顺序对应）",
          "$\\dfrac{1}{3}=\\dfrac{2}{d}$（代入 $a=1\\text{cm}$，$b=3\\text{cm}$，$c=2\\text{cm}$）",
          "$1\\times d=3\\times 2$（比例的基本性质：交叉相乘相等）",
          "$d=6$（单位为 $\\text{cm}$）"
        ],
        "why": "成比例线段有先后顺序，$a$ 比 $b$ 等于 $c$ 比 $d$，不能随意调换位置。"
      }
    ],
    "end": [
      1,
      "$d=6$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "若 $d=0.5\\text{cm}$，则 $\\dfrac{c}{d}=\\dfrac{2}{0.5}=4$，与 $\\dfrac{a}{b}=\\dfrac{1}{3}$ 不相等。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若 $d=2\\text{cm}$，则 $\\dfrac{c}{d}=\\dfrac{2}{2}=1$，与 $\\dfrac{a}{b}=\\dfrac{1}{3}$ 不相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若 $d=3\\text{cm}$，则 $\\dfrac{c}{d}=\\dfrac{2}{3}$，与 $\\dfrac{a}{b}=\\dfrac{1}{3}$ 不相等。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "代入 $d=6\\text{cm}$ 得 $\\dfrac{c}{d}=\\dfrac{2}{6}=\\dfrac{1}{3}$，与 $\\dfrac{a}{b}=\\dfrac{1}{3}$ 相等。"
      }
    ],
    "pitfalls": [
      "把四个字母的顺序打乱写成 $\\dfrac{a}{c}=\\dfrac{d}{b}$，会错算成 $d=\\dfrac{3}{2}\\text{cm}$。"
    ],
    "summary": "遇成比例线段 $a$、$b$、$c$、$d$，按顺序直接写 $\\dfrac{a}{b}=\\dfrac{c}{d}$，代入数据交叉相乘即可。"
  },
  "2": {
    "answer": "D",
    "knowledge": [
      {
        "name": "相似多边形的性质",
        "content": "两个多边形相似时，对应角相等、对应边成比例。用“$\\sim$”表示相似时，对应顶点按相同顺序排列。已知一个多边形的角，求另一个多边形的角时用。"
      },
      {
        "name": "四边形的内角和",
        "content": "任意四边形四个内角的和等于 $360^\\circ$。已知四边形中三个内角的度数，求第四个内角时用。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD \\sim$ 四边形 $A'B'C'D'$",
        "m": "第四个字母 $D$ 对应第四个字母 $D'$，所以 $\\angle D=\\angle D'$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$"
          ]
        ]
      },
      {
        "q": "$AB \\perp BC$",
        "m": "两条边互相垂直，说明 $\\angle B=90^\\circ$。",
        "at": [
          [
            2,
            "$\\because AB\\perp BC$"
          ]
        ]
      },
      {
        "q": "$\\angle A = 80^{\\circ}$，$\\angle D' = 55^{\\circ}$",
        "m": "由 $\\angle D'$ 得到 $\\angle D$，再与 $\\angle A$、$\\angle B$ 一起用四边形内角和求 $\\angle C$。",
        "at": [
          [
            1,
            "$\\angle D'=55^\\circ$"
          ],
          [
            2,
            "$\\angle A=80^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle C$ 的度数",
        "m": "把四边形 $ABCD$ 的其余三个角都找出来，再用 $360^\\circ$ 去减。"
      }
    ],
    "idea": "先由相似多边形对应角相等求 $\\angle D$，再由垂直得 $\\angle B=90^\\circ$，最后用四边形内角和求 $\\angle C$。",
    "steps": [
      {
        "title": "由相似多边形求 $\\angle D$",
        "work": [
          "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$，$\\angle D'=55^\\circ$",
          "$\\therefore\\angle D=\\angle D'=55^\\circ$（相似多边形的对应角相等）"
        ],
        "why": "$\\angle C$ 在四边形 $ABCD$ 里，先借助相似把 $\\angle D'$ 转化为四边形 $ABCD$ 的内角 $\\angle D$。"
      },
      {
        "title": "用四边形内角和求 $\\angle C$",
        "work": [
          "$\\because AB\\perp BC$",
          "$\\therefore\\angle B=90^\\circ$（垂直的定义）",
          "$\\because\\angle A+\\angle B+\\angle C+\\angle D=360^\\circ$（四边形的内角和等于 $360^\\circ$）",
          "$\\therefore\\angle C=360^\\circ-\\angle A-\\angle B-\\angle D$",
          "$=360^\\circ-80^\\circ-90^\\circ-55^\\circ$（代入 $\\angle A=80^\\circ$，$\\angle B=90^\\circ$，$\\angle D=55^\\circ$）",
          "$=135^\\circ$"
        ],
        "why": "四边形 $ABCD$ 已有三个内角的度数，用 $360^\\circ$ 减去这三个角的度数就能得到第四个角 $\\angle C$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=135^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $80^\\circ+90^\\circ+55^\\circ=225^\\circ$ 错算成 $245^\\circ$，再用 $360^\\circ$ 去减才会得到 $115^\\circ$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若 $\\angle C=120^\\circ$，四个内角的和为 $80^\\circ+90^\\circ+120^\\circ+55^\\circ=345^\\circ\\ne 360^\\circ$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若 $\\angle C=125^\\circ$，四个内角的和为 $80^\\circ+90^\\circ+125^\\circ+55^\\circ=350^\\circ\\ne 360^\\circ$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$80^\\circ+90^\\circ+135^\\circ+55^\\circ=360^\\circ$，满足四边形内角和与对应角相等。"
      }
    ],
    "pitfalls": [
      "漏看条件 $AB\\perp BC$，找不到 $\\angle B=90^\\circ$，就会觉得缺少条件。"
    ],
    "summary": "相似多边形求角度：先按顶点顺序找对应角，再结合多边形内角和公式计算。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心、位似比为 $k$ 时，若两个图形在原点同侧，对应点的横、纵坐标都乘 $k$；若在原点异侧，都乘 $-k$。已知一组对应点求另一组对应点坐标时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle ABC$ 与 $\\triangle DEF$ 是位似图形，位似中心是原点 $O$",
        "m": "对应顶点按字母顺序配对：$A$ 对 $D$，$B$ 对 $E$，$C$ 对 $F$；且原点是位似中心，坐标成倍数关系。",
        "at": [
          [
            1,
            "点 $A$ 与点 $D$ 是对应点"
          ],
          [
            2,
            "点 $B$ 与点 $E$ 是对应点"
          ]
        ]
      },
      {
        "q": "$A(12, 8)$，$D(6, 4)$",
        "m": "两点都在第一象限，位于原点同侧，横、纵坐标的比都是 $2$，得出位似比。",
        "at": [
          [
            1,
            "$\\because A(12,8)$ 与 $D(6,4)$ 都在第一象限"
          ]
        ]
      },
      {
        "q": "$E(2, 3)$",
        "m": "把点 $E$ 的横、纵坐标都乘相同的倍数 $2$，即得点 $B$ 坐标。",
        "at": [
          [
            2,
            "由 $E(2,3)$ 得 $B(2\\times 2,\\ 3\\times 2)$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $B$ 的坐标",
        "m": "求出放大后的横坐标和纵坐标。"
      }
    ],
    "idea": "先用对应点 $A$ 和 $D$ 的坐标确定两图形在原点同侧及缩放倍数，再把点 $E$ 的坐标按同样倍数变换得到点 $B$。",
    "steps": [
      {
        "title": "由对应点 $A$、$D$ 确定位置关系与缩放倍数",
        "work": [
          "由位似图形的对应顺序可知，点 $A$ 与点 $D$ 是对应点",
          "$\\because A(12,8)$ 与 $D(6,4)$ 都在第一象限，即 $\\triangle ABC$ 与 $\\triangle DEF$ 在原点 $O$ 的同侧",
          "$\\dfrac{12}{6}=2$，$\\dfrac{8}{4}=2$",
          "$\\therefore$ 由 $\\triangle DEF$ 变换到 $\\triangle ABC$ 时，各点的横、纵坐标都乘 $2$（以原点为位似中心且在同侧的位似图形，对应点坐标的比等于位似比）"
        ],
        "why": "先确认是同侧（乘正数）还是异侧（乘负数），再算具体倍数，防止符号出错。"
      },
      {
        "title": "求点 $B$ 的坐标",
        "work": [
          "点 $B$ 与点 $E$ 是对应点",
          "由 $E(2,3)$ 得 $B(2\\times 2,\\ 3\\times 2)$，即 $B(4,6)$"
        ],
        "why": "图形上每一对对应点都遵循相同的坐标变换规律。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "即 $B(4,6)$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "横坐标 $2\\times 2=4$ 正确，但纵坐标应为 $3\\times 2=6$，不是 $4$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "点 $E(2,3)$ 的横、纵坐标都乘 $2$，得 $(4,6)$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "纵坐标 $3\\times 2=6$ 正确，但横坐标应为 $2\\times 2=4$，不是 $5$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "横坐标应为 $4$、纵坐标应为 $6$，两个坐标均不满足乘 $2$ 的关系。"
      }
    ],
    "pitfalls": [
      "把缩小倍数 $\\dfrac{1}{2}$ 用反，把点 $E$ 的坐标除以 $2$，错算成 $(1,1.5)$。应先看清 $A(12,8)$ 比 $D(6,4)$ 大，所以点 $B$ 比点 $E$ 大。"
    ],
    "summary": "原点为位似中心求点坐标：先用已知对应点定同异侧和倍数，再对目标点横、纵坐标同时乘这个倍数。"
  },
  "4": {
    "answer": "A",
    "knowledge": [
      {
        "name": "抛物线的平移规律",
        "content": "抛物线 $y=a(x-h)^2+k$ 左右平移只改括号里面的 $x$（向左加、向右减），上下平移只改括号外面的常数（向上加、向下减），二次项系数 $a$ 不变。求平移后的解析式时用。"
      }
    ],
    "keys": [
      {
        "q": "$y = (x - 2)^{2} + 3$",
        "m": "原抛物线已经是顶点式，可以直接在括号内外做加减。",
        "at": [
          [
            1,
            "原抛物线 $y=(x-2)^2+3$"
          ]
        ]
      },
      {
        "q": "向下平移 $2$ 个单位",
        "m": "上下平移改括号外面，向下平移就在末尾减 $2$。",
        "at": [
          [
            1,
            "$y=(x-2)^2+3-2$"
          ]
        ]
      },
      {
        "q": "向右平移 $2$ 个单位",
        "m": "左右平移改括号里面，向右平移就把 $x$ 换成 $x-2$。",
        "at": [
          [
            2,
            "$y=(x-2-2)^2+1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "所得到的抛物线解析式",
        "m": "合并括号内外的常数，写出最终解析式。"
      }
    ],
    "idea": "分两步平移：先向下平移改括号外面的常数，再向右平移改括号里面的 $x$。",
    "steps": [
      {
        "title": "先向下平移 $2$ 个单位",
        "work": [
          "原抛物线 $y=(x-2)^2+3$ 向下平移 $2$ 个单位，在末尾减 $2$",
          "$y=(x-2)^2+3-2$",
          "$y=(x-2)^2+1$"
        ],
        "why": "向下平移时图象上每个点的横坐标不变、纵坐标减 $2$。"
      },
      {
        "title": "再向右平移 $2$ 个单位",
        "work": [
          "把 $y=(x-2)^2+1$ 中的 $x$ 换成 $x-2$",
          "$y=(x-2-2)^2+1$",
          "$y=(x-4)^2+1$"
        ],
        "why": "向右平移时顶点横坐标增大 $2$，在顶点式 $y=a(x-h)^2+k$ 中表现为 $h$ 增大 $2$，也就是括号里再减 $2$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$y=(x-4)^2+1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "括号里减 $2$ 得 $x-4$，括号外减 $2$ 得 $+1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "括号里从 $x-2$ 变成 $x+3$ 是向左平移 $5$ 个单位，括号外从 $+3$ 变成 $-1$ 是向下平移 $4$ 个单位。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "括号里变成 $x-3$ 只向右平移了 $1$ 个单位，括号外变成 $+2$ 只向下平移了 $1$ 个单位。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "括号里变成 $x-3$ 只向右平移了 $1$ 个单位，括号外变成 $-1$ 是向下平移了 $4$ 个单位。"
      }
    ],
    "check": "用顶点检验：原抛物线顶点为 $(2,3)$，向下平移 $2$ 个单位到 $(2,1)$，再向右平移 $2$ 个单位到 $(4,1)$。抛物线 $y=(x-4)^2+1$ 的顶点正是 $(4,1)$，正确。",
    "pitfalls": [
      "把“向右平移 $2$ 个单位”错写成括号里加 $2$，会误得 $y=x^2+1$。遇到左右平移，用顶点坐标验证最不容易出错。"
    ],
    "summary": "抛物线平移记“左加右减改括号内，上加下减改括号外”，并用顶点平移复核。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "函数图象上点的坐标特征",
        "content": "点在函数图象上，把点的横坐标代入函数解析式就能直接算出对应的纵坐标。已知具体函数解析式和几个点的横坐标、比较纵坐标大小时用。"
      }
    ],
    "keys": [
      {
        "q": "$(-1, y_{1})$，$(4, y_{2})$，$(-3, y_{3})$",
        "m": "三个点的横坐标分别是 $-1$、$4$、$-3$，可以直接代入计算。",
        "at": [
          [
            1,
            "当 $x=-1$ 时"
          ],
          [
            1,
            "当 $x=4$ 时"
          ],
          [
            1,
            "当 $x=-3$ 时"
          ]
        ]
      },
      {
        "q": "函数 $y = x^{2} + 1$",
        "m": "解析式已知且很简单，代入横坐标就能算出三个纵坐标的具体数值。",
        "at": [
          [
            1,
            "代入 $y=x^2+1$"
          ]
        ]
      }
    ],
    "idea": "把三个点的横坐标依次代入 $y=x^2+1$，算出 $y_1$、$y_2$、$y_3$ 的值，再按从小到大排列。",
    "steps": [
      {
        "title": "分别代入求 $y_1$、$y_2$、$y_3$",
        "work": [
          "将三个点的横坐标分别代入 $y=x^2+1$",
          "当 $x=-1$ 时，$y_1=(-1)^2+1=1+1=2$",
          "当 $x=4$ 时，$y_2=4^2+1=16+1=17$",
          "当 $x=-3$ 时，$y_3=(-3)^2+1=9+1=10$"
        ],
        "why": "解析式不含未知字母，直接算出数值比较最直观，不容易出错。"
      },
      {
        "title": "比较大小",
        "work": [
          "$\\because 2<10<17$",
          "$\\therefore y_1<y_3<y_2$"
        ],
        "why": "题目选项都是用“$<$”从小到大排列，按算出的数从小到大对应写出字母。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore y_1<y_3<y_2$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $y_2=17$ 和 $y_3=10$ 排反了，实际 $10<17$，即 $y_3<y_2$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$y_1=2$，$y_3=10$，$y_2=17$，满足 $y_1<y_3<y_2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "顺序正好排反了，把最大的 $y_2=17$ 排在了最前面。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$y_2=17$ 大于 $y_1=2$，不可能排在 $y_1$ 前面。"
      }
    ],
    "check": "用抛物线性质检验：$y=x^2+1$ 开口向上、对称轴是 $y$ 轴（直线 $x=0$），点离 $y$ 轴越近纵坐标越小。三点到 $y$ 轴的距离分别是 $|-1|=1$、$|-3|=3$、$|4|=4$，因为 $1<3<4$，所以 $y_1<y_3<y_2$，一致。",
    "pitfalls": [
      "算 $(-1)^2$ 和 $(-3)^2$ 时漏加括号算成 $-1$ 和 $-9$，会错算出 $y_3=-8<y_1=0<y_2=17$。负数的平方结果是正数。"
    ],
    "summary": "已知具体解析式比较函数值大小，可以直接代入算值，也可以按到对称轴的距离结合开口方向判断。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "相似三角形的判定（AA 与 SAS）",
        "content": "判定两个三角形相似常用的两个定理：①两角分别相等的两个三角形相似；②两边成比例且夹角相等的两个三角形相似。注意：两边成比例且其中一边的对角相等，不能判定相似。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ADC = \\angle BAC$",
        "m": "两个三角形已经有一组角相等（顶点 $D$ 对应顶点 $A$），再补一组角相等或夹这组角的两边成比例即可判定相似。",
        "at": [
          [
            1,
            "$\\angle ADC=\\angle BAC$"
          ],
          [
            "A",
            "已知 $\\angle ADC=\\angle BAC$"
          ],
          [
            "B",
            "已知 $\\angle ADC=\\angle BAC$"
          ],
          [
            "C",
            "已知等角 $\\angle ADC$ 和 $\\angle BAC$"
          ],
          [
            "D",
            "已知 $\\angle ADC=\\angle BAC$"
          ]
        ]
      },
      {
        "q": "不能判定",
        "m": "本题是选错题：找出补充后无法证明相似的那一个选项。",
        "at": [
          [
            2,
            "不能判定两个三角形相似"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle ADC$ 和 $\\triangle BAC$ 相似",
        "m": "逐项检查补充的条件能否用 AA 或 SAS 推出相似。"
      }
    ],
    "idea": "先找出夹已知等角 $\\angle ADC$ 和 $\\angle BAC$ 的各两条边，再逐项对照 AA 和 SAS 判定定理，找出不满足定理的一项。",
    "steps": [
      {
        "title": "确定已知等角的对应顶点和夹边",
        "work": [
          "已知 $\\angle ADC=\\angle BAC$",
          "在 $\\triangle ADC$ 中，夹 $\\angle ADC$ 的两边是 $AD$ 和 $DC$，对边是 $AC$",
          "在 $\\triangle BAC$ 中，夹 $\\angle BAC$ 的两边是 $AB$ 和 $AC$，对边是 $BC$"
        ],
        "why": "先分清哪两条边是“夹边”、哪条边是“对边”，才不会把 SSA 误当成 SAS。"
      },
      {
        "title": "逐项检验判定定理",
        "work": [
          "选项 A：$CA$ 平分 $\\angle BCD$，得 $\\angle ACD=\\angle BCA$，两角分别相等，能判定 $\\triangle ADC\\sim\\triangle BAC$",
          "选项 B：$\\angle DAC=\\angle ABC$，两角分别相等，能判定 $\\triangle ADC\\sim\\triangle BAC$",
          "选项 D：$\\dfrac{AD}{AB}=\\dfrac{DC}{AC}$，正好是夹 $\\angle ADC$ 与 $\\angle BAC$ 的两边成比例且夹角相等，能判定 $\\triangle ADC\\sim\\triangle BAC$",
          "选项 C：$AC^2=BC\\cdot CD$ 变形为 $\\dfrac{CD}{AC}=\\dfrac{AC}{BC}$，其中 $AC$ 是 $\\angle ADC$ 的对边、$BC$ 是 $\\angle BAC$ 的对边，等角不是这两组边的夹角，不能判定两个三角形相似"
        ],
        "why": "四个选项只有 C 给的是边与对角，不是夹角，属于不能判定相似的“边边角”情形。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "选项 C"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$CA$ 平分 $\\angle BCD$ 得 $\\angle ACD=\\angle BCA$，结合已知 $\\angle ADC=\\angle BAC$，由两角分别相等可以判定 $\\triangle ADC\\sim\\triangle BAC$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$\\angle DAC=\\angle ABC$ 与已知 $\\angle ADC=\\angle BAC$ 组成两组相等的角，由两角分别相等可以判定 $\\triangle ADC\\sim\\triangle BAC$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $AC^2=BC\\cdot CD$ 改写为 $\\dfrac{CD}{AC}=\\dfrac{AC}{BC}$，已知等角 $\\angle ADC$ 和 $\\angle BAC$ 分别是边 $AC$ 和边 $BC$ 的对角，不是两组比例边的夹角，不能判定相似。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\dfrac{AD}{AB}=\\dfrac{DC}{AC}$ 的四条边正好是已知 $\\angle ADC=\\angle BAC$ 的夹边，由两边成比例且夹角相等可以判定 $\\triangle ADC\\sim\\triangle BAC$。"
      }
    ],
    "pitfalls": [
      "看到乘积式 $AC^2=BC\\cdot CD$ 就以为一定能证相似，没有检查已知角是不是这两组边的夹角，会误以为 C 能判定。"
    ],
    "summary": "已知一组角相等补条件证相似：补另一组角相等（AA），或补夹这组角的两边成比例（SAS），边与对角不行。"
  },
  "7": {
    "answer": "C",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。图形中出现多条互相平行的线段时，先找出两组“A”字形相似三角形。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，三组对应边的比相等。把两段在同一条底边上的比相加等于 $1$，可以消去未知底边长度。"
      }
    ],
    "keys": [
      {
        "q": "$AB \\perp A'B$，$A'B' \\perp A'B$",
        "m": "两条线段都垂直于同一条直线 $A'B$，再加上 $PQ\\perp A'B$，得到三条互相平行的线段 $AB\\parallel PQ\\parallel A'B'$。",
        "at": [
          [
            1,
            "$\\because AB\\perp A'B$，$A'B'\\perp A'B$"
          ]
        ]
      },
      {
        "q": "$P$ 到 $A'B$ 的距离 $PQ = 6\\text{cm}$",
        "m": "点到直线的距离就是垂线段的长，说明 $PQ\\perp A'B$ 且 $PQ=6\\text{cm}$。",
        "at": [
          [
            1,
            "$PQ\\perp A'B$"
          ],
          [
            3,
            "$PQ=6$"
          ]
        ]
      },
      {
        "q": "$AB = 10\\text{cm}$",
        "m": "代入比例和等式即可求出 $A'B'$。",
        "at": [
          [
            3,
            "代入 $AB=10$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$A'B'$ 长",
        "m": "列关于 $A'B'$ 的方程并求解。"
      }
    ],
    "idea": "由垂直推出三条线段平行，分别得到两组相似三角形，把两条对应底边比相加消去未知的 $A'B$，列方程求 $A'B'$。",
    "steps": [
      {
        "title": "由垂直推出平行，找出两组相似三角形",
        "work": [
          "$\\because AB\\perp A'B$，$A'B'\\perp A'B$，且 $PQ$ 是点 $P$ 到 $A'B$ 的距离，即 $PQ\\perp A'B$",
          "$\\therefore AB\\parallel PQ\\parallel A'B'$（在同一平面内，垂直于同一条直线的两条直线互相平行）",
          "在 $\\triangle A'BA$ 中，$\\because PQ\\parallel AB$",
          "$\\therefore\\angle A'PQ=\\angle A'AB$，$\\angle A'QP=\\angle A'BA$（两直线平行，同位角相等）",
          "$\\therefore\\triangle A'QP\\sim\\triangle A'BA$（两角分别相等的两个三角形相似）",
          "在 $\\triangle BA'B'$ 中，$\\because PQ\\parallel A'B'$",
          "$\\therefore\\angle BPQ=\\angle BB'A'$，$\\angle BQP=\\angle BA'B'$（两直线平行，同位角相等）",
          "$\\therefore\\triangle BQP\\sim\\triangle BA'B'$（两角分别相等的两个三角形相似）"
        ],
        "why": "题目没有给水平距离 $BQ$ 和 $A'Q$ 的长度，只能分别在左右两个大三角形里建立包含 $PQ$ 的相似关系。"
      },
      {
        "title": "把两个比例式相加消去未知水平段",
        "work": [
          "由 $\\triangle A'QP\\sim\\triangle A'BA$ 得 $\\dfrac{PQ}{AB}=\\dfrac{A'Q}{A'B}$（相似三角形的对应边成比例）",
          "由 $\\triangle BQP\\sim\\triangle BA'B'$ 得 $\\dfrac{PQ}{A'B'}=\\dfrac{BQ}{A'B}$（相似三角形的对应边成比例）",
          "两式相加，得 $\\dfrac{PQ}{AB}+\\dfrac{PQ}{A'B'}=\\dfrac{A'Q+BQ}{A'B}$",
          "$\\because$ 点 $Q$ 在线段 $A'B$ 上，$A'Q+BQ=A'B$",
          "$\\therefore\\dfrac{PQ}{AB}+\\dfrac{PQ}{A'B'}=\\dfrac{A'B}{A'B}=1$"
        ],
        "why": "$A'Q$ 和 $BQ$ 都不知道，但两段合起来恰好是整条线段 $A'B$，相加就能消掉未知数。"
      },
      {
        "title": "代入数值求 $A'B'$",
        "work": [
          "代入 $AB=10$、$PQ=6$，得 $\\dfrac{6}{10}+\\dfrac{6}{A'B'}=1$",
          "$\\dfrac{3}{5}+\\dfrac{6}{A'B'}=1$（把 $\\dfrac{6}{10}$ 约分）",
          "$\\dfrac{6}{A'B'}=1-\\dfrac{3}{5}=\\dfrac{2}{5}$（移项）",
          "$2A'B'=30$（交叉相乘）",
          "$A'B'=15$（单位为 $\\text{cm}$）"
        ],
        "why": "等式里只剩 $A'B'$ 一个未知量，移项、交叉相乘即可解出。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$A'B'=15$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $PQ=6\\text{cm}$ 错当成 $A'B'$ 的一半会误算 $12\\text{cm}$；代入检验得 $\\dfrac{6}{10}+\\dfrac{6}{12}=\\dfrac{11}{10}\\ne 1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若 $A'B'=13.5\\text{cm}$，则 $\\dfrac{6}{10}+\\dfrac{6}{13.5}=\\dfrac{3}{5}+\\dfrac{4}{9}=\\dfrac{47}{45}\\ne 1$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "代入 $A'B'=15\\text{cm}$ 得 $\\dfrac{6}{10}+\\dfrac{6}{15}=\\dfrac{3}{5}+\\dfrac{2}{5}=1$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $A'B'=18\\text{cm}$，则 $\\dfrac{6}{10}+\\dfrac{6}{18}=\\dfrac{3}{5}+\\dfrac{1}{3}=\\dfrac{14}{15}\\ne 1$。"
      }
    ],
    "pitfalls": [
      "看到 $AB=10$、$PQ=6$，误以为小孔 $P$ 在水平中点，按 $2PQ=12$ 错选 A。实际 $BQ$ 与 $A'Q$ 不相等。"
    ],
    "summary": "三条平行线段夹在两条相交线间（“双 A 字”模型），利用 $\\dfrac{PQ}{AB}+\\dfrac{PQ}{A'B'}=1$ 可以不求水平段直接算高。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "二次函数顶点式的图象性质",
        "content": "抛物线 $y=a(x-h)^2+k$：$a>0$ 开口向上，$a<0$ 开口向下；对称轴是直线 $x=h$，顶点是 $(h,k)$；当 $a<0$ 时，在对称轴右侧（$x>h$）$y$ 随 $x$ 增大而减小。求与 $y$ 轴交点时，令 $x=0$ 代入计算。"
      }
    ],
    "keys": [
      {
        "q": "$y = -2(x - 1)^{2} + 3$",
        "m": "这里 $a=-2<0$、$h=1$、$k=3$，由此直接判断开口方向、对称轴和增减性。",
        "at": [
          [
            1,
            "$a=-2<0$"
          ],
          [
            1,
            "$h=1$"
          ],
          [
            2,
            "令 $x=0$，代入 $y=-2(x-1)^2+3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "说法正确",
        "m": "逐项核对四个选项，选出唯一正确的一条。"
      }
    ],
    "idea": "从顶点式直接读出开口方向、对称轴和增减性，再令 $x=0$ 算出与 $y$ 轴的交点，逐项判断。",
    "steps": [
      {
        "title": "读出开口方向、对称轴和增减性",
        "work": [
          "在 $y=-2(x-1)^2+3$ 中，$a=-2<0$，所以抛物线开口向下",
          "$h=1$，所以对称轴是直线 $x=1$",
          "因为开口向下，所以在对称轴右侧（即 $x>1$ 时），$y$ 随 $x$ 的增大而减小"
        ],
        "why": "顶点式里的 $a$ 决定开口方向和增减性，$h$ 决定对称轴位置。"
      },
      {
        "title": "求抛物线与 $y$ 轴的交点",
        "work": [
          "令 $x=0$，代入 $y=-2(x-1)^2+3$",
          "$y=-2\\times(0-1)^2+3=-2\\times 1+3=1$",
          "$\\therefore$ 抛物线与 $y$ 轴交于点 $(0,1)$"
        ],
        "why": "求图象与 $y$ 轴的交点，必须把 $x=0$ 代入解析式计算，不能直接抄顶点式后面的 $+3$。"
      }
    ],
    "crux": 2,
    "end": [
      1,
      "对称轴是直线 $x=1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "二次项系数 $a=-2<0$，抛物线开口向下，不是向上。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把顶点式末尾的 $+3$ 错当成一般式的常数项 $c$ 就会误判与 $y$ 轴交于 $(0,3)$；实际当 $x=0$ 时 $y=1$，交点是 $(0,1)$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由顶点式 $y=-2(x-1)^2+3$ 可知对称轴正是直线 $x=1$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "开口向下时，在对称轴右侧（$x>1$）$y$ 随 $x$ 增大而减小，不是增大。"
      }
    ],
    "pitfalls": [
      "把顶点式 $y=a(x-h)^2+k$ 中的 $k=3$ 误认为抛物线与 $y$ 轴交点的纵坐标，会错选 B。只有一般式 $y=ax^2+bx+c$ 中的 $c$ 才是与 $y$ 轴交点的纵坐标。"
    ],
    "summary": "顶点式看性质：$a$ 定开口和增减，$h$ 定对称轴，求与 $y$ 轴交点一定令 $x=0$ 代入算。"
  },
  "9": {
    "answer": "A",
    "knowledge": [
      {
        "name": "三边成比例的两个三角形相似",
        "content": "如果两个三角形的三组对应边的比相等，那么这两个三角形相似。网格题求边长时，先把斜边看成直角三角形的斜边用勾股定理算出三边长，再按从小到大的顺序分别求比。"
      }
    ],
    "keys": [
      {
        "q": "$1 \\times 5$ 的正方形网格",
        "m": "每个小正方形的边长看作 $1$，斜线边都可以借助小方格的直角边用勾股定理算出精确长度。",
        "at": [
          [
            1,
            "设每个小正方形的边长为 $1$"
          ]
        ]
      },
      {
        "q": "两个涂色的三角形",
        "m": "分别算出同一网格内左、右两个涂色三角形的三条边长并排序比较。",
        "at": [
          [
            1,
            "图 A 中"
          ],
          [
            2,
            "图 B 中"
          ],
          [
            2,
            "图 C 中"
          ],
          [
            2,
            "图 D 中"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两个三角形相似",
        "m": "找出三边从小到大对应成比例的那一幅图。"
      }
    ],
    "idea": "把每个小方格边长设为 $1$，用勾股定理算出每幅图中两个涂色三角形的三边长，按由小到大排好后检查三组比是否相等。",
    "steps": [
      {
        "title": "计算图 A 中两个三角形的三边长并求比",
        "work": [
          "设每个小正方形的边长为 $1$",
          "图 A 中，左侧涂色三角形的底边长为 $1$，两条斜边长分别为 $\\sqrt{1^2+1^2}=\\sqrt{2}$、$\\sqrt{2^2+1^2}=\\sqrt{5}$，三边从小到大为 $1$、$\\sqrt{2}$、$\\sqrt{5}$",
          "图 A 中，右侧涂色三角形的底边长为 $2$，两条斜边长分别为 $\\sqrt{1^2+1^2}=\\sqrt{2}$、$\\sqrt{3^2+1^2}=\\sqrt{10}$，三边从小到大为 $\\sqrt{2}$、$2$、$\\sqrt{10}$",
          "$\\because\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}$",
          "$\\therefore$ 图 A 中的两个三角形相似（三边成比例的两个三角形相似）"
        ],
        "why": "两个三角形相似时，最短边对最短边、最长边对最长边，按大小排序后再求比就不会配错边。"
      },
      {
        "title": "验证图 B、C、D 不相似",
        "work": [
          "图 B 中，左侧三边为 $\\sqrt{2}$、$\\sqrt{2}$、$2$（等腰三角形），右侧三边为 $\\sqrt{2}$、$\\sqrt{5}$、$3$（三边互不相等），不相似",
          "图 C 中，左侧三边为 $1$、$\\sqrt{2}$、$\\sqrt{5}$，右侧三边为 $\\sqrt{2}$、$\\sqrt{5}$、$3$，因为 $\\dfrac{1}{\\sqrt{2}}\\ne\\dfrac{\\sqrt{5}}{3}$，不相似",
          "图 D 中，左、右都是直角三角形，两条直角边分别是 $1$、$2$ 和 $1$、$3$，因为 $\\dfrac{1}{1}\\ne\\dfrac{2}{3}$，不相似"
        ],
        "why": "把其余三幅图也逐一验证，确保没有看错格点。"
      }
    ],
    "crux": 1,
    "end": [
      1,
      "图 A 中的两个三角形相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "三边长分别为 $1$、$\\sqrt{2}$、$\\sqrt{5}$ 与 $\\sqrt{2}$、$2$、$\\sqrt{10}$，对应边的比都是 $1:\\sqrt{2}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "左侧是三边为 $\\sqrt{2}$、$\\sqrt{2}$、$2$ 的等腰直角三角形，右侧三边为 $\\sqrt{2}$、$\\sqrt{5}$、$3$，不是等腰三角形，不相似。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "左侧三边为 $1$、$\\sqrt{2}$、$\\sqrt{5}$，右侧三边为 $\\sqrt{2}$、$\\sqrt{5}$、$3$，最短边比 $\\dfrac{1}{\\sqrt{2}}$ 不等于最长边比 $\\dfrac{\\sqrt{5}}{3}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "左侧直角边为 $1$ 和 $2$，右侧直角边为 $1$ 和 $3$，对应直角边的比不相等，不相似。"
      }
    ],
    "pitfalls": [
      "只凭眼睛感觉图形“长得像”而不算边长，容易把图 A 中旋转翻转后的两个相似三角形漏掉。"
    ],
    "summary": "网格里判相似：设格长为 $1$，勾股定理算三边，从小到大排好再比三组对应边。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "尺规作弧转移线段长度",
        "content": "以某点为圆心、定长为半径作弧，圆心到弧上任意一点的距离都等于这个半径。看到尺规作弧，立刻把相等的线段写出来。"
      },
      {
        "name": "延长构造“8”字形全等与相似",
        "content": "矩形中有对边平行且出现一边中点时，延长过中点的线段与对边的延长线相交，常能构造全等三角形把线段平移出来，再构成“8”字形相似求线段比。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $ABCD$ 中，$AB = 2BC$",
        "m": "求比值时可以设 $BC=1$（或 $BC=a$），则 $AB=CD=2$，$\\angle B=\\angle BCD=90^\\circ$ 且 $DC\\parallel AB$。",
        "at": [
          [
            1,
            "设 $BC=1$，则 $AB=CD=2$"
          ],
          [
            3,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "点 $M$ 为 $BC$ 的中点",
        "m": "$CM=BM$，延长 $DM$ 与 $AB$ 的延长线交于点 $H$，能得到 $\\triangle DCM\\cong\\triangle HBM$。",
        "at": [
          [
            3,
            "$\\because$ 点 $M$ 为 $BC$ 的中点"
          ]
        ]
      },
      {
        "q": "以点 $C$ 为圆心，$CB$ 长为半径作弧交 $AC$ 于点 $E$",
        "m": "同圆的半径相等，得 $CE=CB=1$。",
        "at": [
          [
            2,
            "$CE=CB=1$"
          ]
        ]
      },
      {
        "q": "以点 $A$ 为圆心，$AE$ 长为半径作弧交 $AB$ 于点 $F$",
        "m": "同圆的半径相等，得 $AF=AE$，从而能算出 $BF$ 的长。",
        "at": [
          [
            2,
            "$AF=AE=\\sqrt{5}-1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$CG : GF$ 的值",
        "m": "把 $CG:GF$ 转化为“8”字形相似三角形的对应边之比 $CD:FH$。"
      }
    ],
    "idea": "先设 $BC=1$，用勾股定理和作弧的等长关系求出 $BF$；再延长 $DM$ 与 $AB$ 的延长线交于点 $H$，先证 $\\triangle DCM\\cong\\triangle HBM$ 得 $BH=CD$，最后由 $\\triangle DCG\\sim\\triangle HFG$ 求出 $CG:GF$。",
    "steps": [
      {
        "title": "设边长，用勾股定理求对角线 $AC$",
        "work": [
          "设 $BC=1$，则 $AB=CD=2$（题目只求比值，设 $BC=1$ 不影响结果）",
          "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle B=90^\\circ$",
          "$AC=\\sqrt{AB^2+BC^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理）"
        ],
        "why": "题目没有给出具体长度，只给了 $AB=2BC$，设短边 $BC=1$ 可以让后面的根式计算最简洁。"
      },
      {
        "title": "根据两次作弧求 $AF$ 和 $BF$",
        "work": [
          "由以点 $C$ 为圆心、$CB$ 为半径作弧，得 $CE=CB=1$",
          "$\\therefore AE=AC-CE=\\sqrt{5}-1$",
          "由以点 $A$ 为圆心、$AE$ 为半径作弧，得 $AF=AE=\\sqrt{5}-1$",
          "$\\therefore BF=AB-AF=2-(\\sqrt{5}-1)=3-\\sqrt{5}$"
        ],
        "why": "先算出点 $F$ 把 $AB$ 分成的两段长度，后面构造相似时要用到 $BF$。"
      },
      {
        "title": "延长 $DM$ 交 $AB$ 的延长线于点 $H$，证全等求 $FH$",
        "work": [
          "延长 $DM$ 交 $AB$ 的延长线于点 $H$（图中红色虚线 $MH$、$BH$）",
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore DC\\parallel AB$，$\\angle DCM=\\angle CBM=90^\\circ$（矩形对边平行，四个角都是直角）",
          "$\\therefore\\angle HBM=180^\\circ-\\angle CBM=90^\\circ=\\angle DCM$（邻补角互补）",
          "$\\because$ 点 $M$ 为 $BC$ 的中点，所以 $CM=BM$（图中蓝色刻度）",
          "又 $\\angle DMC=\\angle HMB$（对顶角相等）",
          "$\\therefore\\triangle DCM\\cong\\triangle HBM$（ASA）",
          "$\\therefore BH=CD=2$（全等三角形的对应边相等）",
          "$\\therefore FH=FB+BH=(3-\\sqrt{5})+2=5-\\sqrt{5}$"
        ],
        "why": "$M$ 是 $BC$ 中点且 $DC\\parallel AB$，延长 $DM$ 到 $AB$ 的延长线上就能构造全等三角形，把 $CD$ 和 $BF$ 连成同一直线上的 $FH$。"
      },
      {
        "title": "由“8”字形相似求 $CG:GF$",
        "work": [
          "$\\because DC\\parallel FH$（点 $F$、$B$、$H$ 在直线 $AB$ 上）",
          "$\\therefore\\angle CDG=\\angle FHG$，$\\angle DCG=\\angle HFG$（两直线平行，内错角相等）",
          "$\\therefore\\triangle DCG\\sim\\triangle HFG$（两角分别相等的两个三角形相似，图中橙色三角形）",
          "$\\therefore\\dfrac{CG}{GF}=\\dfrac{CD}{FH}$（相似三角形的对应边成比例）",
          "$\\dfrac{CG}{GF}=\\dfrac{2}{5-\\sqrt{5}}$（代入 $CD=2$，$FH=5-\\sqrt{5}$）",
          "$=\\dfrac{2(5+\\sqrt{5})}{(5-\\sqrt{5})(5+\\sqrt{5})}$（分子、分母同乘 $5+\\sqrt{5}$ 进行分母有理化）",
          "$=\\dfrac{2(5+\\sqrt{5})}{25-5}=\\dfrac{2(5+\\sqrt{5})}{20}=\\dfrac{5+\\sqrt{5}}{10}$"
        ],
        "why": "要求的 $CG$ 和 $GF$ 在同一直线 $CF$ 上，借助平行线 $DC\\parallel FH$ 构成的相似三角形，把 $CG:GF$ 转成已知长度之比 $CD:FH$。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$=\\dfrac{2(5+\\sqrt{5})}{25-5}=\\dfrac{2(5+\\sqrt{5})}{20}=\\dfrac{5+\\sqrt{5}}{10}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "分母有理化 $\\dfrac{2}{5-\\sqrt{5}}$ 得 $\\dfrac{5+\\sqrt{5}}{10}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把点 $F$ 错当成 $AB$ 的中点（误以为 $BF=1$、$FH=3$），会把 $\\dfrac{CD}{FH}$ 错算成 $\\dfrac{2}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏减 $FH=5-\\sqrt{5}$ 中的 $\\sqrt{5}$，把分母错当成 $5$ 会得到 $\\dfrac{2}{5}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{\\sqrt{5}-1}{2}$ 是 $\\dfrac{AF}{AB}$ 的比值（黄金比），不是题目要求的 $CG:GF$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 198.19\"><polygon points=\"51.49,54.02 220,54.02 192.98,89.39\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"388.51,138.27 155.63,138.27 192.98,89.39\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"51.49,138.27 220,138.27 220,54.02 51.49,54.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.49\" y1=\"138.27\" x2=\"220\" y2=\"54.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.49\" y1=\"54.02\" x2=\"220\" y2=\"96.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220\" y1=\"54.02\" x2=\"155.63\" y2=\"138.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"220,138.27 215.56,138.16 211.13,137.8 206.73,137.22 202.36,136.41 198.05,135.36 193.79,134.09 189.61,132.6 185.51,130.89 181.5,128.96 177.61,126.83 173.83,124.5 170.18,121.97 166.67,119.25 163.31,116.34 160.1,113.27 157.06,110.03 154.2,106.64 151.52,103.1 149.02,99.42 146.73,95.62 144.64,91.7\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"155.63,138.27 155.46,132.24 154.94,126.23 154.06,120.26 152.85,114.34 151.29,108.51 149.4,102.78 147.18,97.17 144.64,91.7\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220\" y1=\"96.14\" x2=\"388.51\" y2=\"138.27\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220\" y1=\"138.27\" x2=\"388.51\" y2=\"138.27\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"211,54.02 211,63.02 220,63.02\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"220,129.27 229,129.27 229,138.27\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"225\" y1=\"75.08\" x2=\"215\" y2=\"75.08\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"215\" y1=\"117.21\" x2=\"225\" y2=\"117.21\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"51.49\" cy=\"138.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.49\" y=\"152.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"220\" cy=\"138.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"216\" y=\"156.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"220\" cy=\"54.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"225\" y=\"48.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"51.49\" cy=\"54.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.49\" y=\"50.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"220\" cy=\"96.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226\" y=\"89.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"144.64\" cy=\"91.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"127.64\" y=\"92.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"155.63\" cy=\"138.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"149.63\" y=\"156.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"192.98\" cy=\"89.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.98\" y=\"105.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"388.51\" cy=\"138.27\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"394.51\" y=\"150.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "延长 $DM$ 与 $AB$ 的延长线交于点 $H$，构造全等 $\\triangle DCM\\cong\\triangle HBM$ 与相似 $\\triangle DCG\\sim\\triangle HFG$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助延长线 $MH$、$BH$ 交于点 $H$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "中点等长边 $CM=BM$ 与直角标记（$\\triangle DCM\\cong\\triangle HBM$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "“8”字形相似三角形 $\\triangle DCG$ 与 $\\triangle HFG$"
          },
          {
            "color": "#9ca3af",
            "style": "dash",
            "label": "题目尺规作弧痕迹（$CE=CB$，$AF=AE$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "看到尺规作图作出黄金分割点 $F$，不求 $CG:GF$ 就直接选了黄金比 $\\dfrac{\\sqrt{5}-1}{2}$（错选 D）。",
      "算 $BF=2-(\\sqrt{5}-1)$ 时去括号忘变号，错算成 $1-\\sqrt{5}$。"
    ],
    "summary": "矩形里遇边上中点求对角线段比：延长过中点的线段交对边延长线，先全等平移边长，再用“8”字形相似求比。"
  },
  "11": {
    "answer": "$\\dfrac{4}{5}$",
    "knowledge": [
      {
        "name": "分式的拆分与代入求值",
        "content": "$\\dfrac{3x-y}{y}=\\dfrac{3x}{y}-\\dfrac{y}{y}=3\\cdot\\dfrac{x}{y}-1$。已知 $\\dfrac{x}{y}$ 的值，求同次分式的值时，可以拆成含 $\\dfrac{x}{y}$ 的式子直接代入，也可以用设 $k$ 法。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{x}{y} = \\frac{3}{5}$",
        "m": "把要求的式子变形出 $\\dfrac{x}{y}$，整体换成 $\\dfrac{3}{5}$。",
        "at": [
          [
            1,
            "代入 $\\dfrac{x}{y}=\\dfrac{3}{5}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{3x - y}{y} =$",
        "m": "把分子拆成两项分别除以分母 $y$。"
      }
    ],
    "idea": "把 $\\dfrac{3x-y}{y}$ 拆成 $3\\cdot\\dfrac{x}{y}-1$，再代入 $\\dfrac{x}{y}=\\dfrac{3}{5}$ 计算。",
    "steps": [
      {
        "title": "拆分分式并代入计算",
        "work": [
          "$\\dfrac{3x-y}{y}=\\dfrac{3x}{y}-\\dfrac{y}{y}$（同分母分式相减的逆用）",
          "$=3\\cdot\\dfrac{x}{y}-1$（约去分子、分母的 $y$）",
          "$=3\\times\\dfrac{3}{5}-1$（代入 $\\dfrac{x}{y}=\\dfrac{3}{5}$）",
          "$=\\dfrac{9}{5}-\\dfrac{5}{5}=\\dfrac{4}{5}$"
        ],
        "why": "已知条件给的是 $\\dfrac{x}{y}$，把待求分式拆开就会直接出现 $\\dfrac{x}{y}$。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{9}{5}-\\dfrac{5}{5}=\\dfrac{4}{5}$"
    ],
    "check": "用设 $k$ 法检验：设 $x=3k$，$y=5k$（$k\\ne 0$），则 $\\dfrac{3x-y}{y}=\\dfrac{9k-5k}{5k}=\\dfrac{4k}{5k}=\\dfrac{4}{5}$，结果一致。",
    "pitfalls": [
      "把 $\\dfrac{y}{y}$ 错当成 $0$，会错算出 $\\dfrac{9}{5}$。一个非零数除以它本身等于 $1$。"
    ],
    "summary": "已知 $\\dfrac{x}{y}$ 求含 $x$、$y$ 的齐次分式值：分子拆分直接代入，或设 $x=3k$、$y=5k$ 消去 $k$。"
  },
  "12": {
    "answer": "$-2$",
    "knowledge": [
      {
        "name": "配方法求二次函数的最值",
        "content": "将 $y=x^2+bx+c$ 配方为 $y=(x-h)^2+k$：因为 $(x-h)^2\\ge 0$，所以当 $x=h$ 时，$y$ 取得最小值 $k$。求一般式二次函数的最大或最小值时用。"
      }
    ],
    "keys": [
      {
        "q": "$y = x^{2} - 4x + 2$",
        "m": "二次项系数是 $1>0$，抛物线开口向上，函数有最小值；一次项系数 $-4$ 的一半是 $-2$，配 $+4-4$。",
        "at": [
          [
            1,
            "$y=x^2-4x+4-4+2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "最小值",
        "m": "配方化成顶点式后，读出末尾的常数。"
      }
    ],
    "idea": "用配方法把解析式化成顶点式，因为二次项系数大于 $0$，常数项就是最小值。",
    "steps": [
      {
        "title": "配方化为顶点式",
        "work": [
          "$y=x^2-4x+4-4+2$（加上一次项系数一半的平方 $4$，再减去 $4$）",
          "$y=(x-2)^2-2$（前三项写成完全平方式，后两项合并）",
          "$\\because (x-2)^2\\ge 0$",
          "$\\therefore (x-2)^2-2\\ge -2$",
          "$\\therefore$ 当 $x=2$ 时，$y$ 取得最小值 $-2$"
        ],
        "why": "一般式看不出最小值，化成平方加常数的顶点式就能直接看出最小值。"
      }
    ],
    "end": [
      1,
      "取得最小值 $-2$"
    ],
    "check": "用公式法检验：对称轴为 $x=-\\dfrac{-4}{2\\times 1}=2$，代入原式得 $y=2^2-4\\times 2+2=4-8+2=-2$，正确。",
    "pitfalls": [
      "配方时加了 $4$ 忘记减 $4$，把解析式错写成 $y=(x-2)^2+2$，会错填 $2$。"
    ],
    "summary": "求 $y=ax^2+bx+c$ 的最值：先配方成顶点式，看开口方向确定是最大还是最小值，读出顶点纵坐标。"
  },
  "13": {
    "answer": "$\\dfrac{1}{5}$",
    "knowledge": [
      {
        "name": "直角三角形斜边高分出的相似三角形",
        "content": "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$CD\\perp AB$ 于点 $D$，则 $\\triangle ACD\\sim\\triangle ABC$（也是 $\\triangle ACD\\sim\\triangle CBD$）。看到直角三角形加斜边上的高，立刻想到这组相似。"
      },
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "两个三角形相似时，它们的面积之比等于对应边之比的平方。已知两个相似三角形的一组对应边比，求面积比时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB = 90^{\\circ}$，$CD$ 是边 $AB$ 上的高",
        "m": "$\\angle ADC=\\angle ACB=90^\\circ$，加上公共角 $\\angle A$，能证明 $\\triangle ACD\\sim\\triangle ABC$。",
        "at": [
          [
            1,
            "$\\because\\angle ACB=90^\\circ$，$CD$ 是边 $AB$ 上的高"
          ]
        ]
      },
      {
        "q": "$\\frac{AD}{CD} = \\frac{1}{2}$",
        "m": "设 $AD=k$、$CD=2k$，用勾股定理就能求出 $\\text{Rt}\\triangle ACD$ 的斜边 $AC$。",
        "at": [
          [
            2,
            "设 $AD=k$（$k>0$），则 $CD=2k$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{S_{\\triangle ACD}}{S_{\\triangle ABC}}$ 的值",
        "m": "找到 $\\triangle ACD$ 与 $\\triangle ABC$ 的相似比并平方。"
      }
    ],
    "idea": "先证 $\\triangle ACD\\sim\\triangle ABC$，再设 $AD=k$、$CD=2k$ 用勾股定理算出 $AC$，最后把相似比 $AD:AC$ 平方得到面积比。",
    "steps": [
      {
        "title": "证明 $\\triangle ACD\\sim\\triangle ABC$",
        "work": [
          "$\\because\\angle ACB=90^\\circ$，$CD$ 是边 $AB$ 上的高",
          "$\\therefore\\angle ADC=\\angle ACB=90^\\circ$（高的定义）",
          "又 $\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ACD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "题目要求的是 $\\triangle ACD$ 与 $\\triangle ABC$ 的面积比，先证明这两个三角形相似。"
      },
      {
        "title": "求相似比并算出面积比",
        "work": [
          "由 $\\dfrac{AD}{CD}=\\dfrac{1}{2}$，设 $AD=k$（$k>0$），则 $CD=2k$",
          "在 $\\text{Rt}\\triangle ACD$ 中，$\\angle ADC=90^\\circ$",
          "$AC=\\sqrt{AD^2+CD^2}=\\sqrt{k^2+(2k)^2}=\\sqrt{5}k$（勾股定理）",
          "$\\because\\triangle ACD\\sim\\triangle ABC$，点 $D$ 对应点 $C$，点 $A$ 对应点 $A$",
          "$\\therefore$ 边 $AD$ 的对应边是 $AC$",
          "$\\therefore\\dfrac{S_{\\triangle ACD}}{S_{\\triangle ABC}}=\\left(\\dfrac{AD}{AC}\\right)^2=\\left(\\dfrac{k}{\\sqrt{5}k}\\right)^2$（相似三角形面积的比等于相似比的平方）",
          "$=\\dfrac{1}{5}$"
        ],
        "why": "知道了 $\\triangle ACD$ 的两条直角边之比，就能用勾股定理算出 $AC$，而 $AD$ 与 $AC$ 正好是两个相似三角形的一组对应边。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=\\dfrac{1}{5}$"
    ],
    "check": "换一条路检验：由 $\\angle A+\\angle ACD=90^\\circ$ 与 $\\angle BCD+\\angle ACD=90^\\circ$ 得 $\\angle A=\\angle BCD$，故 $\\triangle ACD\\sim\\triangle CBD$，得 $\\dfrac{AD}{CD}=\\dfrac{CD}{BD}$，即 $BD=\\dfrac{(2k)^2}{k}=4k$，从而 $AB=AD+BD=5k$。$\\triangle ACD$ 与 $\\triangle ABC$ 同高 $CD$，面积比等于底边比 $\\dfrac{AD}{AB}=\\dfrac{k}{5k}=\\dfrac{1}{5}$，结果一致。",
    "pitfalls": [
      "把相似比 $\\dfrac{AD}{AC}$ 误写成 $\\dfrac{AD}{CD}=\\dfrac{1}{2}$，会错算出面积比 $\\dfrac{1}{4}$。$CD$ 在 $\\triangle ACD$ 中对应的边是 $\\triangle ABC$ 的 $BC$，不是 $AC$。"
    ],
    "summary": "直角三角形斜边作高：先写清对应顶点证相似，再把已知边比转成对应边比并平方求面积比。"
  },
  "14": {
    "answer": "$2$",
    "knowledge": [
      {
        "name": "抛物线 $y=x^2$ 的对称性",
        "content": "抛物线 $y=x^2$ 的顶点是原点 $(0,0)$，对称轴是 $y$ 轴；平行于 $x$ 轴的直线与抛物线相交的两个点关于 $y$ 轴对称，它们到顶点的距离相等。"
      },
      {
        "name": "等腰直角三角形斜边上的中线与高",
        "content": "等腰直角三角形底边上的高也是底边上的中线，长度等于斜边的一半。把直角三角形转化为线段相等列方程时用。"
      }
    ],
    "keys": [
      {
        "q": "平行于 $x$ 轴的直线与该抛物线交于点 $A$，$B$",
        "m": "点 $A$、$B$ 关于对称轴 $y$ 轴对称，所以 $MA=MB$，且 $AB$ 垂直于 $y$ 轴。",
        "at": [
          [
            1,
            "点 $A$ 与点 $B$ 关于 $y$ 轴对称"
          ],
          [
            2,
            "交 $y$ 轴于点 $H$"
          ]
        ]
      },
      {
        "q": "$\\triangle AMB$ 为直角三角形",
        "m": "加上 $MA=MB$，推出 $\\triangle AMB$ 是以 $AB$ 为斜边的等腰直角三角形。",
        "at": [
          [
            1,
            "$\\therefore\\angle AMB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "抛物线 $y = x^{2}$",
        "m": "顶点 $M$ 是原点 $(0,0)$，设点 $B(m, m^2)$（$m>0$），就能把 $MH$ 和 $BH$ 都用 $m$ 表示。",
        "at": [
          [
            2,
            "设点 $B$ 的坐标为 $(m, m^2)$（$m>0$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "斜边 $AB$ 的长",
        "m": "求出 $m$ 后，再算 $AB=2m$。"
      }
    ],
    "idea": "先由对称性得出 $MA=MB$，推出 $\\triangle AMB$ 是等腰直角三角形；再设点 $B(m,m^2)$，由斜边上的高 $MH$ 等于斜边的一半 $BH$ 列方程求 $m$，进而求 $AB$。",
    "steps": [
      {
        "title": "判断 $\\triangle AMB$ 的形状",
        "work": [
          "抛物线 $y=x^2$ 的顶点 $M$ 在原点 $O(0,0)$，对称轴是 $y$ 轴",
          "$\\because$ 直线 $AB$ 平行于 $x$ 轴，且交抛物线于点 $A$、$B$",
          "$\\therefore$ 点 $A$ 与点 $B$ 关于 $y$ 轴对称，故 $MA=MB$（对称轴上的点到一对对称点的距离相等）",
          "$\\because\\triangle AMB$ 是直角三角形且 $MA=MB$",
          "$\\therefore\\angle AMB=90^\\circ$（若底角为 $90^\\circ$，两底角和已达 $180^\\circ$，不可能；图中蓝色直角标记），$\\triangle AMB$ 是等腰直角三角形（图中橙色三角形）"
        ],
        "why": "只有确定哪个角是直角，才能知道斜边是 $AB$，并利用等腰直角三角形的边长关系。"
      },
      {
        "title": "设点 $B$ 坐标，列方程求 $AB$",
        "work": [
          "设直线 $AB$ 交 $y$ 轴于点 $H$（图中红色虚线 $MH$）",
          "由点 $A$ 在点 $B$ 左侧，设点 $B$ 的坐标为 $(m, m^2)$（$m>0$），则点 $H$ 为 $(0, m^2)$",
          "$\\therefore BH=m$，$MH=m^2$，且 $MH\\perp AB$",
          "$\\because\\triangle AMB$ 是等腰直角三角形，$\\angle AMB=90^\\circ$，$MH\\perp AB$",
          "$\\therefore MH=BH$（等腰直角三角形斜边上的高等于斜边的一半）",
          "$\\therefore m^2=m$",
          "$m^2-m=0$（移项）",
          "$m(m-1)=0$（提公因式）",
          "解得 $m=0$（舍去，因为 $m>0$）或 $m=1$",
          "$\\therefore AB=2BH=2m=2\\times 1=2$"
        ],
        "why": "在等腰直角三角形里，高 $MH$ 等于半底 $BH$，正好把纵坐标 $m^2$ 和横坐标 $m$ 联系成一个方程。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore AB=2BH=2m=2\\times 1=2$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 264.21\"><polygon points=\"102.62,122.28 181.24,200.9 259.86,122.28\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"24\" y1=\"200.9\" x2=\"366\" y2=\"200.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"181.24\" y1=\"240.21\" x2=\"181.24\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,200.9 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M181.24,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"63.31,24 64.78,28.39 66.26,32.73 67.73,37.02 69.21,41.25 70.68,45.42 72.16,49.54 73.63,53.6 75.1,57.61 76.58,61.56 78.05,65.46 79.53,69.3 81,73.09 82.47,76.82 83.95,80.5 85.42,84.12 86.9,87.68 88.37,91.19 89.84,94.65 91.32,98.05 92.79,101.39 94.27,104.68 95.74,107.92 97.22,111.09 98.69,114.22 100.16,117.29 101.64,120.3 103.11,123.26 104.59,126.16 106.06,129 107.53,131.8 109.01,134.53 110.48,137.21 111.96,139.84 113.43,142.41 114.91,144.93 116.38,147.39 117.85,149.79 119.33,152.14 120.8,154.43 122.28,156.67 123.75,158.86 125.22,160.98 126.7,163.06 128.17,165.08 129.65,167.04 131.12,168.94 132.59,170.8 134.07,172.59 135.54,174.33 137.02,176.02 138.49,177.65 139.97,179.23 141.44,180.75 142.91,182.21 144.39,183.62 145.86,184.98 147.34,186.27 148.81,187.52 150.28,188.71 151.76,189.84 153.23,190.92 154.71,191.94 156.18,192.91 157.66,193.82 159.13,194.68 160.6,195.48 162.08,196.23 163.55,196.92 165.03,197.55 166.5,198.13 167.97,198.66 169.45,199.13 170.92,199.54 172.4,199.9 173.87,200.21 175.34,200.45 176.82,200.65 178.29,200.79 179.77,200.87 181.24,200.9 182.72,200.87 184.19,200.79 185.66,200.65 187.14,200.45 188.61,200.21 190.09,199.9 191.56,199.54 193.03,199.13 194.51,198.66 195.98,198.13 197.46,197.55 198.93,196.92 200.41,196.23 201.88,195.48 203.35,194.68 204.83,193.82 206.3,192.91 207.78,191.94 209.25,190.92 210.72,189.84 212.2,188.71 213.67,187.52 215.15,186.27 216.62,184.98 218.09,183.62 219.57,182.21 221.04,180.75 222.52,179.23 223.99,177.65 225.47,176.02 226.94,174.33 228.41,172.59 229.89,170.8 231.36,168.94 232.84,167.04 234.31,165.08 235.78,163.06 237.26,160.98 238.73,158.86 240.21,156.67 241.68,154.43 243.16,152.14 244.63,149.79 246.1,147.39 247.58,144.93 249.05,142.41 250.53,139.84 252,137.21 253.47,134.53 254.95,131.8 256.42,129 257.9,126.16 259.37,123.26 260.84,120.3 262.32,117.29 263.79,114.22 265.27,111.09 266.74,107.92 268.22,104.68 269.69,101.39 271.16,98.05 272.64,94.65 274.11,91.19 275.59,87.68 277.06,84.12 278.53,80.5 280.01,76.82 281.48,73.09 282.96,69.3 284.43,65.46 285.91,61.56 287.38,57.61 288.85,53.6 290.33,49.54 291.8,45.42 293.28,41.25 294.75,37.02 296.22,32.73 297.7,28.39 299.17,24\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"102.62\" y1=\"122.28\" x2=\"259.86\" y2=\"122.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"181.24\" y1=\"200.9\" x2=\"102.62\" y2=\"122.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"181.24\" y1=\"200.9\" x2=\"259.86\" y2=\"122.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"181.24\" y1=\"200.9\" x2=\"181.24\" y2=\"122.28\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"218.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"189.24\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><polyline points=\"174.17,193.83 181.24,186.75 188.31,193.83\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"181.24,131.28 190.24,131.28 190.24,122.28\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"176.24\" y1=\"161.59\" x2=\"186.24\" y2=\"161.59\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"220.55\" y1=\"117.28\" x2=\"220.55\" y2=\"127.28\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"181.24\" cy=\"200.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"143.24\" y=\"217.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">O(M)</text><circle cx=\"102.62\" cy=\"122.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"83.62\" y=\"126.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"259.86\" cy=\"122.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"267.86\" y=\"126.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"181.24\" cy=\"122.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"163.24\" y=\"116.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"304.6\" y=\"44.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y = x²</text><text x=\"216.55\" y=\"112.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">m</text><text x=\"189.24\" y=\"165.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">m²</text></svg>",
        "caption": "等腰直角三角形 $\\triangle AMB$ 中，斜边上的高 $MH$ 等于半底 $BH$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等腰直角三角形 $\\triangle AMB$（抛物线的“完美三角形”）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "斜边上的高 $MH$ 与等长标记 $MH=BH$（$m^2=m$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "直角 $\\angle AMB=90^\\circ$"
          }
        ]
      }
    ],
    "check": "把 $m=1$ 代回坐标验证：$A(-1,1)$，$B(1,1)$，$M(0,0)$，则 $MA^2=(-1)^2+1^2=2$，$MB^2=1^2+1^2=2$，$AB^2=2^2=4$，满足 $MA^2+MB^2=AB^2$，确为直角三角形且 $AB=2$。",
    "pitfalls": [
      "求出 $m=1$ 就直接填 $1$。$m$ 只是斜边的一半 $BH$，整条斜边 $AB=2m=2$。"
    ],
    "summary": "抛物线上的等腰直角三角形问题：由对称性确定顶点处是直角，设右端点坐标，用“高等于半底”列方程。"
  },
  "15": {
    "answer": "$\\dfrac{50}{7}$",
    "knowledge": [
      {
        "name": "折叠的性质与菱形的性质",
        "content": "折叠前后图形全等，对应边相等、对应角相等。菱形的四条边都相等，对边平行，对角相等。折叠与菱形结合时，先把相等的边和角全部标出来。"
      },
      {
        "name": "作垂线构造相似直角三角形与等腰直角三角形",
        "content": "已知一个 $45^\\circ$ 角和一个已知三边比例的锐角共底边时，过顶点向底边作高，可以把底边拆成两段，用同一个参数表示两段长度之和列方程。"
      }
    ],
    "keys": [
      {
        "q": "菱形纸片 $ABCD$",
        "m": "四条边相等 $AB=BC=CD=AD$，对边平行 $AD\\parallel BC$，对角相等 $\\angle B=\\angle D$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ],
          [
            2,
            "$\\because AD\\parallel BC$"
          ],
          [
            3,
            "$\\angle B=\\angle D$"
          ]
        ]
      },
      {
        "q": "将纸片沿 $CE$ 折叠，点 $B$ 落在 $B'$ 处",
        "m": "折叠得 $BC=CB'$，$\\angle BCE=\\angle B'CE$。",
        "at": [
          [
            1,
            "由折叠得 $BC=CB'=10\\text{cm}$"
          ],
          [
            2,
            "由折叠得 $\\angle BCE=\\angle B'CE$"
          ]
        ]
      },
      {
        "q": "$CB' \\perp AD$，垂足为 $F$",
        "m": "垂直带来两个直角：$\\angle CFD=90^\\circ$（算 $DF$）和 $\\angle BCB'=90^\\circ$（推 $\\angle BCE=45^\\circ$）。",
        "at": [
          [
            1,
            "$\\because CB'\\perp AD$"
          ],
          [
            2,
            "$\\angle AFC=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$CF = 8\\text{cm}$，$FB' = 2\\text{cm}$",
        "m": "两段相加得 $CB'=10\\text{cm}$，也就是菱形的边长。",
        "at": [
          [
            1,
            "$CB'=CF+FB'=8+2=10\\text{cm}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$BE =$",
        "m": "过点 $E$ 作 $EP\\perp BC$，把 $BC$ 拆成 $BP+PC$，列方程求 $BE$。"
      }
    ],
    "idea": "先由 $CF+FB'$ 求出菱形边长 $10\\text{cm}$ 和 $DF=6\\text{cm}$；再由平行与垂直证出 $\\angle BCB'=90^\\circ$，得 $\\angle BCE=45^\\circ$；最后过点 $E$ 作 $EP\\perp BC$，把 $\\triangle EBC$ 分成含 $45^\\circ$ 的等腰直角三角形和与 $\\triangle CFD$ 相似的直角三角形，列方程求 $BE$。",
    "steps": [
      {
        "title": "求菱形边长与 $DF$ 的长",
        "work": [
          "$CB'=CF+FB'=8+2=10\\text{cm}$",
          "由折叠得 $BC=CB'=10\\text{cm}$（折叠前后对应边相等）",
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore CD=BC=10\\text{cm}$，$AD\\parallel BC$，$\\angle B=\\angle D$（菱形四边相等、对边平行、对角相等）",
          "$\\because CB'\\perp AD$，垂足为 $F$",
          "$\\therefore\\angle AFC=\\angle CFD=90^\\circ$（垂直的定义）",
          "在 $\\text{Rt}\\triangle CFD$ 中，$DF=\\sqrt{CD^2-CF^2}=\\sqrt{10^2-8^2}=\\sqrt{36}=6\\text{cm}$（勾股定理）"
        ],
        "why": "先把能直接算出的边长都算出来，$\\text{Rt}\\triangle CFD$ 的三边恰好是 $6$、$8$、$10$，比例是 $3:4:5$。"
      },
      {
        "title": "证明 $\\angle BCE=45^\\circ$",
        "work": [
          "$\\because AD\\parallel BC$，$\\angle AFC=90^\\circ$",
          "$\\therefore\\angle BCB'=180^\\circ-\\angle AFC=90^\\circ$（两直线平行，同旁内角互补）",
          "由折叠得 $\\angle BCE=\\angle B'CE$（折叠前后对应角相等）",
          "$\\therefore\\angle BCE=\\dfrac{1}{2}\\angle BCB'=\\dfrac{1}{2}\\times 90^\\circ=45^\\circ$（图中绿色角）"
        ],
        "why": "$AD\\parallel BC$ 且 $CB'\\perp AD$，立刻得出 $CB'\\perp BC$，而折痕 $CE$ 正好平分这个直角。"
      },
      {
        "title": "过点 $E$ 作 $EP\\perp BC$，用相似与等腰直角三角形求 $BE$",
        "work": [
          "过点 $E$ 作 $EP\\perp BC$，垂足为 $P$（图中红色虚线）",
          "$\\therefore\\angle EPB=\\angle EPC=90^\\circ$（垂直的定义）",
          "在 $\\triangle EPB$ 与 $\\triangle CFD$ 中，$\\angle EPB=\\angle CFD=90^\\circ$，$\\angle B=\\angle D$",
          "$\\therefore\\triangle EPB\\sim\\triangle CFD$（两角分别相等的两个三角形相似，图中蓝色三角形）",
          "$\\therefore\\dfrac{PB}{FD}=\\dfrac{EP}{CF}=\\dfrac{EB}{CD}$，即 $\\dfrac{PB}{6}=\\dfrac{EP}{8}=\\dfrac{EB}{10}$（相似三角形的对应边成比例）",
          "设 $PB=3m$（$m>0$），则 $EP=4m$，$BE=5m$",
          "在 $\\text{Rt}\\triangle EPC$ 中（图中橙色三角形），$\\because\\angle EPC=90^\\circ$，$\\angle BCE=45^\\circ$",
          "$\\therefore\\angle PEC=90^\\circ-45^\\circ=45^\\circ=\\angle BCE$（直角三角形的两个锐角互余）",
          "$\\therefore PC=EP=4m$（等角对等边）",
          "$\\because\\angle B=\\angle D<90^\\circ$，$\\angle BCE=45^\\circ<90^\\circ$，垂足 $P$ 在线段 $BC$ 上，故 $BP+PC=BC=10$",
          "$\\therefore 3m+4m=10$",
          "$7m=10$（合并同类项）",
          "$m=\\dfrac{10}{7}$（两边都除以 $7$）",
          "$\\therefore BE=5m=5\\times\\dfrac{10}{7}=\\dfrac{50}{7}$（单位为 $\\text{cm}$）"
        ],
        "why": "在 $\\triangle EBC$ 中，已知底边 $BC=10$、右底角 $45^\\circ$，左底角 $\\angle B$ 与 $\\angle D$ 相等，作高 $EP$ 就能把左右两个特殊直角三角形拆出来直接算。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore BE=5m=5\\times\\dfrac{10}{7}=\\dfrac{50}{7}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 313.78\"><polygon points=\"139.99,139.99 139.99,258.58 51.05,258.58\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"258.58,258.58 258.58,92.56 383.1,92.56\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"139.99,139.99 139.99,258.58 258.58,258.58\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><path d=\"M258.58,258.58 L236.58,258.58 A22,22 0 0,1 243.02,243.02 Z\" fill=\"#16a34a\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"175.57\" y1=\"92.56\" x2=\"139.99\" y2=\"139.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.57\" y1=\"92.56\" x2=\"383.1\" y2=\"92.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"383.1\" y1=\"92.56\" x2=\"258.58\" y2=\"258.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.99\" y1=\"139.99\" x2=\"258.58\" y2=\"258.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"258.58\" y1=\"258.58\" x2=\"258.58\" y2=\"51.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.99\" y1=\"139.99\" x2=\"258.58\" y2=\"51.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.99\" y1=\"139.99\" x2=\"51.05\" y2=\"258.58\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.05\" y1=\"258.58\" x2=\"258.58\" y2=\"258.58\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.99\" y1=\"139.99\" x2=\"139.99\" y2=\"258.58\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"258.58,101.56 267.58,101.56 267.58,92.56\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"139.99,249.58 130.99,249.58 130.99,258.58\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"248.58,258.58 248.58,248.58 258.58,248.58\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M236.58,258.58 A22,22 0 0,1 243.02,243.02\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"204.92\" y=\"243.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">45°</text><circle cx=\"175.57\" cy=\"92.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"159.57\" y=\"88.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"51.05\" cy=\"258.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.05\" y=\"264.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"258.58\" cy=\"258.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"263.58\" y=\"272.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"383.1\" cy=\"92.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"389.1\" y=\"88.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"139.99\" cy=\"139.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"122.99\" y=\"137.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"258.58\" cy=\"92.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.58\" y=\"107.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"258.58\" cy=\"51.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"264.58\" y=\"49.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B'</text><circle cx=\"139.99\" cy=\"258.58\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"135.99\" y=\"275.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text></svg>",
        "caption": "过点 $E$ 作 $EP\\perp BC$，把 $\\triangle EBC$ 拆成相似直角三角形 $\\triangle EPB$ 和等腰直角三角形 $\\triangle EPC$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助垂线 $EP\\perp BC$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "相似直角三角形 $\\triangle EPB\\sim\\triangle CFD$（边比 $3:4:5$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等腰直角三角形 $\\triangle EPC$（$PC=EP$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "折痕平分直角所得的 $\\angle BCE=45^\\circ$"
          }
        ]
      }
    ],
    "check": "检验 $EB'$ 是否等于 $BE$：过点 $E$ 向 $CB'$ 作垂线，垂足记作 $N$，则四边形 $EPCN$ 是矩形，所以 $EN=PC=\\dfrac{40}{7}$、$CN=EP=\\dfrac{40}{7}$，从而 $B'N=CB'-CN=10-\\dfrac{40}{7}=\\dfrac{30}{7}$。在 $\\text{Rt}\\triangle ENB'$ 中，$EB'=\\sqrt{EN^2+B'N^2}=\\sqrt{\\left(\\dfrac{40}{7}\\right)^2+\\left(\\dfrac{30}{7}\\right)^2}=\\dfrac{50}{7}=BE$，正确。",
    "pitfalls": [
      "没发现 $CB'\\perp BC$ 推出 $\\angle BCE=45^\\circ$，就会卡在找不到 $BE$ 所在三角形的角度。",
      "求出 $m=\\dfrac{10}{7}$ 后错把 $m$ 当成 $BE$，忘记 $BE=5m$。"
    ],
    "summary": "菱形折叠遇对边垂直：先由平行加垂直找折痕平分的直角得 $45^\\circ$，再作高把三角形拆成相似与等腰直角三角形求解。"
  },
  "16": {
    "answer": "$5$",
    "knowledge": [
      {
        "name": "设 $k$ 法处理连比",
        "content": "当已知 $a:b:c=2:3:4$ 时，设 $a=2k$、$b=3k$、$c=4k$（$k\\ne 0$），可以把三个未知数统一用一个字母 $k$ 表示。遇到连比和一个等式求代数式的值时用。"
      }
    ],
    "keys": [
      {
        "q": "$a : b : c = 2 : 3 : 4$",
        "m": "用设 $k$ 法把 $a$、$b$、$c$ 分别写成 $2k$、$3k$、$4k$。",
        "at": [
          [
            1,
            "设 $a=2k$，$b=3k$，$c=4k$（$k\\ne 0$）"
          ]
        ]
      },
      {
        "q": "$a + 3b - 2c = 15$",
        "m": "把含 $k$ 的式子代入这个等式，解出 $k$。",
        "at": [
          [
            2,
            "$2k+3\\times 3k-2\\times 4k=15$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $a + b - c$ 的值",
        "m": "把 $a$、$b$、$c$ 换成含 $k$ 的式子化简，再代入 $k$ 的值。"
      }
    ],
    "idea": "设 $a=2k$、$b=3k$、$c=4k$，代入已知等式求出 $k$，再代入 $a+b-c$ 算出结果。",
    "steps": [
      {
        "title": "设参数 $k$ 表示 $a$、$b$、$c$",
        "work": [
          "由 $a:b:c=2:3:4$，设 $a=2k$，$b=3k$，$c=4k$（$k\\ne 0$）"
        ],
        "why": "三个字母不知道具体数值，但它们成固定比例，设 $k$ 后就只剩一个未知数。"
      },
      {
        "title": "代入已知等式求 $k$",
        "work": [
          "把 $a=2k$，$b=3k$，$c=4k$ 代入 $a+3b-2c=15$",
          "$2k+3\\times 3k-2\\times 4k=15$",
          "$2k+9k-8k=15$（计算乘法）",
          "$3k=15$（合并同类项）",
          "$k=5$（两边都除以 $3$）"
        ],
        "why": "利用题目给的等式算出 $k$ 的具体值。"
      },
      {
        "title": "求 $a+b-c$ 的值",
        "work": [
          "$a+b-c=2k+3k-4k$",
          "$=k$（合并同类项）",
          "$=5$（代入 $k=5$）"
        ],
        "why": "先用 $k$ 合并同类项，比分别算出 $a=10$、$b=15$、$c=20$ 再加减更简便。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$=5$"
    ],
    "check": "当 $k=5$ 时，$a=10$，$b=15$，$c=20$。代入验证：$a+3b-2c=10+45-40=15$，满足已知条件；$a+b-c=10+15-20=5$，正确。",
    "pitfalls": [
      "代入 $3b$ 和 $2c$ 时忘记把系数 $3$ 和 $2$ 乘进去，错写成 $2k+3k-4k=15$。"
    ],
    "summary": "遇到连比问题先设 $k$，把每个字母用 $k$ 表示后代入方程求 $k$，再求目标式。"
  },
  "17": {
    "answer": "$AC = 24$",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。即当 $l_1\\parallel l_2\\parallel l_3$ 时，有 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$ 或 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$。看到三条平行线截两条直线时用。"
      }
    ],
    "keys": [
      {
        "q": "$l_{1} \\parallel l_{2} \\parallel l_{3}$",
        "m": "三条平行线截两条直线，对应线段成比例。",
        "at": [
          [
            1,
            "$\\because l_1\\parallel l_2\\parallel l_3$"
          ]
        ]
      },
      {
        "q": "$AB = 6$，$DE = 5$，$EF = 15$",
        "m": "先用 $DE+EF$ 算出整段 $DF=20$，再列比例式直接求整段 $AC$。",
        "at": [
          [
            1,
            "$DF=DE+EF=5+15=20$"
          ],
          [
            2,
            "$\\dfrac{6}{AC}=\\dfrac{5}{20}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AC$ 的长",
        "m": "求的是上段加下段的整条线段 $AC$，不要只求出 $BC$ 就停。"
      }
    ],
    "idea": "先算出右边整条线段 $DF$ 的长，再用平行线分线段成比例列 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$ 直接求出 $AC$。",
    "steps": [
      {
        "title": "先算 $DF$ 的长，再列比例式",
        "work": [
          "$DF=DE+EF=5+15=20$",
          "$\\because l_1\\parallel l_2\\parallel l_3$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$（两条直线被一组平行线所截，所得的对应线段成比例）"
        ],
        "why": "题目要求整段 $AC$，直接用“上段比全段”可以一步求出 $AC$，不容易在求出 $BC$ 后忘加 $AB$。"
      },
      {
        "title": "代入数据求 $AC$",
        "work": [
          "$\\dfrac{6}{AC}=\\dfrac{5}{20}$（代入 $AB=6$，$DE=5$，$DF=20$）",
          "$\\dfrac{6}{AC}=\\dfrac{1}{4}$（把 $\\dfrac{5}{20}$ 约分）",
          "$AC=6\\times 4=24$（交叉相乘）"
        ],
        "why": "先约分再交叉相乘，数字更小，不易算错。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$AC=6\\times 4=24$"
    ],
    "check": "用“上段比下段”检验：由 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$ 得 $\\dfrac{6}{BC}=\\dfrac{5}{15}=\\dfrac{1}{3}$，解得 $BC=18$，则 $AC=AB+BC=6+18=24$，正确。",
    "pitfalls": [
      "用 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$ 算出 $BC=18$ 后直接把 $18$ 当成答案，忘了题目问的是 $AC=AB+BC$。"
    ],
    "summary": "平行线分线段成比例：写比例式要上下对应一致（上比下等于上比下，或上比全等于上比全）。"
  },
  "18": {
    "answer": "$\\triangle ADE\\sim\\triangle ABC$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形的两组对应边成比例，并且这两组边的夹角相等，那么这两个三角形相似（SAS）。已知两边上的中点或分点比例且有公共角时用。"
      }
    ],
    "keys": [
      {
        "q": "$D$、$E$ 分别为边 $AB$、$AC$ 的中点",
        "m": "中点把线段平分，得到 $AD=\\dfrac{1}{2}AB$、$AE=\\dfrac{1}{2}AC$，即两组对应边的比都是 $\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "$\\because D$、$E$ 分别为边 $AB$、$AC$ 的中点"
          ]
        ]
      },
      {
        "q": "$\\angle A$ 是 $\\triangle ADE$ 和 $\\triangle ABC$ 的公共角",
        "src": "题图",
        "m": "公共角正好是 $AD$、$AE$ 与 $AB$、$AC$ 的夹角。",
        "at": [
          [
            2,
            "$\\angle A=\\angle A$（公共角）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "证明：$\\triangle ADE \\sim \\triangle ABC$",
        "m": "凑齐两组对应边成比例和它们的夹角相等即可。"
      }
    ],
    "idea": "由中点定义得出 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}=\\dfrac{1}{2}$，再结合公共角 $\\angle A$，用“两边成比例且夹角相等”证明相似。",
    "steps": [
      {
        "title": "由中点求两组对应边的比",
        "work": [
          "$\\because D$、$E$ 分别为边 $AB$、$AC$ 的中点",
          "$\\therefore AD=\\dfrac{1}{2}AB$，$AE=\\dfrac{1}{2}AC$（线段中点的定义）",
          "$\\therefore\\dfrac{AD}{AB}=\\dfrac{1}{2}$，$\\dfrac{AE}{AC}=\\dfrac{1}{2}$",
          "$\\therefore\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$"
        ],
        "why": "题目只给了中点条件，先把中点条件写成边之比的形式，为证明相似做准备。"
      },
      {
        "title": "结合公共角证明相似",
        "work": [
          "在 $\\triangle ADE$ 与 $\\triangle ABC$ 中",
          "$\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$",
          "$\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "$\\angle A$ 正是成比例的两组边的夹角，满足 SAS 相似判定定理。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\triangle ADE\\sim\\triangle ABC$"
    ],
    "pitfalls": [
      "证明时漏写公共角 $\\angle A=\\angle A$，只有两组边成比例是不能判定两个三角形相似的。"
    ],
    "summary": "三角形两边上取中点，可用“两边成比例且夹角相等”证相似，也可用中位线平行于底边再由“两角分别相等”证相似。"
  },
  "19": {
    "answer": "（1）$\\triangle ADE\\sim\\triangle ACB$；（2）$BD = 20$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。出现互补角条件时，常结合邻补角推出一组相等的角，再找公共角证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "写相似三角形的边比时，严格按相似记号中顶点的排列顺序配对对应边，防止写反。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle BDE + \\angle C = 180^{\\circ}$",
        "m": "而 $\\angle BDE$ 和 $\\angle ADE$ 互为邻补角，和也是 $180^\\circ$，由此得到 $\\angle ADE=\\angle C$。",
        "at": [
          [
            1,
            "$\\because\\angle BDE+\\angle C=180^\\circ$"
          ]
        ]
      },
      {
        "q": "$D$、$E$ 分别是 $AB$，$AC$ 上的点",
        "m": "点 $D$ 在线段 $AB$ 上保证 $\\angle BDE+\\angle ADE=180^\\circ$，且 $BD=AB-AD$；点 $E$ 在线段 $AC$ 上保证 $AC=AE+EC$。",
        "at": [
          [
            1,
            "$\\because$ 点 $D$ 在边 $AB$ 上"
          ],
          [
            2,
            "点 $E$ 在边 $AC$ 上"
          ]
        ]
      },
      {
        "q": "$AE = 8$，$AD = EC = 4$",
        "m": "先算出 $AC=12$，再代入相似比例式求 $AB$，最后减 $AD$ 得 $BD$。",
        "at": [
          [
            2,
            "$\\dfrac{4}{12}=\\dfrac{8}{AB}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $BD$ 的长",
        "m": "第（1）问证出 $\\triangle ADE\\sim\\triangle ACB$ 后，第（2）问按顶点顺序写比例式先求 $AB$ 再求 $BD$。"
      }
    ],
    "idea": "第（1）问由邻补角和已知互补推出 $\\angle ADE=\\angle C$，加公共角 $\\angle A$ 证相似。第（2）问由第（1）问的相似按顶点顺序写比例式求 $AB$，再减去 $AD$ 得 $BD$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle ADE\\sim\\triangle ACB$",
        "work": [
          "$\\because$ 点 $D$ 在边 $AB$ 上",
          "$\\therefore\\angle BDE+\\angle ADE=180^\\circ$（邻补角互补）",
          "$\\because\\angle BDE+\\angle C=180^\\circ$（已知）",
          "$\\therefore\\angle ADE=\\angle C$（同角的补角相等）",
          "在 $\\triangle ADE$ 与 $\\triangle ACB$ 中，$\\angle ADE=\\angle C$，$\\angle A=\\angle A$（公共角）",
          "$\\therefore\\triangle ADE\\sim\\triangle ACB$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个三角形共用 $\\angle A$，只缺一对相等的角；题目给的互补条件正好通过邻补角转化成 $\\angle ADE=\\angle C$。"
      },
      {
        "title": "（2）用相似比例式求 $AB$，再求 $BD$",
        "work": [
          "$\\because AE=8$，$EC=4$，点 $E$ 在边 $AC$ 上",
          "$\\therefore AC=AE+EC=8+4=12$",
          "$\\because\\triangle ADE\\sim\\triangle ACB$",
          "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{4}{12}=\\dfrac{8}{AB}$（代入 $AD=4$，$AC=12$，$AE=8$）",
          "$\\dfrac{1}{3}=\\dfrac{8}{AB}$（把 $\\dfrac{4}{12}$ 约分）",
          "$AB=3\\times 8=24$（交叉相乘）",
          "$\\therefore BD=AB-AD=24-4=20$"
        ],
        "why": "注意顶点顺序是 $D$ 对应 $C$、$E$ 对应 $B$，所以 $AD$ 对应 $AC$、$AE$ 对应 $AB$，这是反“A”字形相似。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore BD=AB-AD=24-4=20$"
    ],
    "pitfalls": [
      "写比例式时受普通平行线“A”字形影响，误写成 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$，错算出 $AB=6$、$BD=2$。一定要按 $\\triangle ADE\\sim\\triangle ACB$ 的字母顺序写对应边。"
    ],
    "summary": "反“A”字形相似：先用同角补角或已知等角配公共角证相似，写比例式必须对照字母顺序，不能按左右位置硬套。"
  },
  "20": {
    "answer": "（1）$(2, -1)$；（2）表中两空依次填 $-1$、$3$，描点连线成开口向上的抛物线（见图解）；（3）增大；（4）$-1\\le y<3$",
    "knowledge": [
      {
        "name": "二次函数顶点式的图象与性质",
        "content": "抛物线 $y=a(x-h)^2+k$ 的顶点是 $(h,k)$，对称轴是直线 $x=h$。$a>0$ 时开口向上，在对称轴右侧（$x>h$）$y$ 随 $x$ 增大而增大，在对称轴左侧（$x<h$）$y$ 随 $x$ 增大而减小。"
      },
      {
        "name": "在自变量限定范围内求 $y$ 的取值范围",
        "content": "求限定范围内 $y$ 的取值范围时，必须先看对称轴在不在这个范围内：若在范围内，最值在顶点处取得，再比较两个端点的函数值，同时注意端点能否取等号。"
      }
    ],
    "keys": [
      {
        "q": "二次函数 $y = (x - 2)^{2} - 1$",
        "m": "顶点式中 $a=1>0$、$h=2$、$k=-1$，直接确定顶点、对称轴和开口方向。",
        "at": [
          [
            1,
            "$y=(x-2)^2-1$"
          ],
          [
            2,
            "代入 $y=(x-2)^2-1$"
          ]
        ]
      },
      {
        "q": "当 $x > 2$ 时",
        "m": "$x=2$ 是对称轴，$x>2$ 在对称轴右侧，开口向上时图象上升。",
        "at": [
          [
            3,
            "当 $x>2$ 时，$y$ 随 $x$ 的增大而增大"
          ]
        ]
      },
      {
        "q": "当 $1 < x < 4$ 时",
        "m": "范围包含对称轴 $x=2$，最小值在顶点处取到（可取等号）；两个端点 $1$ 和 $4$ 都取不到（用严格小于号）。",
        "at": [
          [
            4,
            "在 $1<x<4$ 内包含顶点横坐标 $x=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$y$ 的取值范围",
        "m": "结合图解红色曲线的最低点和最高趋势写出不等式。"
      }
    ],
    "idea": "先由顶点式直接读出顶点；再代入补全表格并描出五点画出抛物线；最后结合图象的开口方向和对称轴，读出增减性与 $1<x<4$ 对应的 $y$ 范围。",
    "steps": [
      {
        "title": "（1）读出顶点坐标",
        "work": [
          "在顶点式 $y=(x-2)^2-1$ 中，$h=2$，$k=-1$",
          "$\\therefore$ 二次函数的顶点坐标是 $(2,-1)$"
        ],
        "why": "顶点式 $y=a(x-h)^2+k$ 的顶点就是 $(h,k)$。"
      },
      {
        "title": "（2）填表并画图象",
        "work": [
          "把 $x=2$ 代入 $y=(x-2)^2-1$，得 $y=(2-2)^2-1=-1$",
          "把 $x=4$ 代入 $y=(x-2)^2-1$，得 $y=(4-2)^2-1=4-1=3$",
          "表中两个空格依次填 $-1$、$3$",
          "在直角坐标系中描出 $(0,3)$、$(1,0)$、$(2,-1)$、$(3,0)$、$(4,3)$ 五个点，用平滑曲线顺次连接成开口向上的抛物线（图中黑色曲线，对称轴为蓝色虚线 $x=2$）"
        ],
        "why": "选顶点和左右对称的两对点共五个点，最能准确画出抛物线的对称形状。"
      },
      {
        "title": "（3）判断 $x>2$ 时的增减性",
        "work": [
          "$\\because a=1>0$，抛物线开口向上，对称轴是直线 $x=2$",
          "$\\therefore$ 在对称轴右侧，图象从左往右上升，即当 $x>2$ 时，$y$ 随 $x$ 的增大而增大"
        ],
        "why": "从图象上直接看直线 $x=2$ 右边的分支是往上走的，所以选“增大”。"
      },
      {
        "title": "（4）求当 $1<x<4$ 时 $y$ 的取值范围",
        "work": [
          "在 $1<x<4$ 内包含顶点横坐标 $x=2$（图中红色实线一段）",
          "$\\because$ 抛物线开口向上",
          "$\\therefore$ 当 $x=2$ 时，$y$ 取得最小值 $-1$（图中红色实心点，可以取到）",
          "看两个端点：当 $x=1$ 时 $y=0$，当 $x=4$ 时 $y=3$（图中两个红色空心圆）",
          "因为 $1<x<4$ 不包含 $x=4$，所以 $y$ 无限接近 $3$ 但取不到 $3$，即 $y<3$",
          "$\\therefore$ 当 $1<x<4$ 时，$y$ 的取值范围是 $-1\\le y<3$"
        ],
        "why": "抛物线在 $1<x<4$ 内先降后升，不能只把两端点的 $y$ 值 $0$ 和 $3$ 当作范围，必须把最低的顶点 $-1$ 包含进去。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "$-1\\le y<3$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 425.64\"><line x1=\"40.91\" y1=\"390.36\" x2=\"40.91\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.27\" y1=\"390.36\" x2=\"97.27\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.64\" y1=\"390.36\" x2=\"153.64\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"390.36\" x2=\"210\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"266.36\" y1=\"390.36\" x2=\"266.36\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"322.73\" y1=\"390.36\" x2=\"322.73\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.09\" y1=\"390.36\" x2=\"379.09\" y2=\"40.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.27\" y1=\"345.27\" x2=\"384.73\" y2=\"345.27\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.27\" y1=\"288.91\" x2=\"384.73\" y2=\"288.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.27\" y1=\"232.55\" x2=\"384.73\" y2=\"232.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.27\" y1=\"176.18\" x2=\"384.73\" y2=\"176.18\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.27\" y1=\"119.82\" x2=\"384.73\" y2=\"119.82\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35.27\" y1=\"63.45\" x2=\"384.73\" y2=\"63.45\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"288.91\" x2=\"396\" y2=\"288.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"97.27\" y1=\"401.64\" x2=\"97.27\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,288.91 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M97.27,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"40.91\" y1=\"285.91\" x2=\"40.91\" y2=\"291.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"322.73\" y1=\"285.91\" x2=\"322.73\" y2=\"291.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"379.09\" y1=\"285.91\" x2=\"379.09\" y2=\"291.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"153.64\" y1=\"285.91\" x2=\"153.64\" y2=\"291.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"285.91\" x2=\"210\" y2=\"291.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"266.36\" y1=\"285.91\" x2=\"266.36\" y2=\"291.91\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"94.27\" y1=\"345.27\" x2=\"100.27\" y2=\"345.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"94.27\" y1=\"232.55\" x2=\"100.27\" y2=\"232.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"94.27\" y1=\"176.18\" x2=\"100.27\" y2=\"176.18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"94.27\" y1=\"119.82\" x2=\"100.27\" y2=\"119.82\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"94.27\" y1=\"63.45\" x2=\"100.27\" y2=\"63.45\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polyline points=\"87.13,77.41 88.66,84.06 90.2,90.64 91.74,97.12 93.27,103.53 94.81,109.85 96.34,116.08 97.88,122.24 99.41,128.3 100.95,134.29 102.49,140.19 104.02,146.01 105.56,151.74 107.09,157.39 108.63,162.96 110.17,168.44 111.7,173.84 113.24,179.16 114.77,184.39 116.31,189.54 117.85,194.6 119.38,199.58 120.92,204.48 122.45,209.29 123.99,214.02 125.53,218.67 127.06,223.23 128.6,227.71 130.13,232.1 131.67,236.41 133.2,240.64 134.74,244.78 136.28,248.84 137.81,252.82 139.35,256.71 140.88,260.52 142.42,264.24 143.96,267.89 145.49,271.44 147.03,274.92 148.56,278.31 150.1,281.61 151.64,284.84 153.17,287.98 154.71,291.03 156.24,294 157.78,296.89 159.31,299.69 160.85,302.41 162.39,305.05 163.92,307.6 165.46,310.07 166.99,312.46 168.53,314.76 170.07,316.98 171.6,319.11 173.14,321.17 174.67,323.13 176.21,325.02 177.75,326.82 179.28,328.53 180.82,330.16 182.35,331.71 183.89,333.18 185.43,334.56 186.96,335.86 188.5,337.07 190.03,338.2 191.57,339.25 193.1,340.21 194.64,341.09 196.18,341.88 197.71,342.59 199.25,343.22 200.78,343.77 202.32,344.23 203.86,344.6 205.39,344.9 206.93,345.11 208.46,345.23 210,345.27 211.54,345.23 213.07,345.11 214.61,344.9 216.14,344.6 217.68,344.23 219.22,343.77 220.75,343.22 222.29,342.59 223.82,341.88 225.36,341.09 226.89,340.21 228.43,339.25 229.97,338.2 231.5,337.07 233.04,335.86 234.57,334.56 236.11,333.18 237.65,331.71 239.18,330.16 240.72,328.53 242.25,326.82 243.79,325.02 245.33,323.13 246.86,321.17 248.4,319.11 249.93,316.98 251.47,314.76 253.01,312.46 254.54,310.07 256.08,307.6 257.61,305.05 259.15,302.41 260.68,299.69 262.22,296.89 263.76,294 265.29,291.03 266.83,287.98 268.36,284.84 269.9,281.61 271.44,278.31 272.97,274.92 274.51,271.44 276.04,267.89 277.58,264.24 279.12,260.52 280.65,256.71 282.19,252.82 283.72,248.84 285.26,244.78 286.8,240.64 288.33,236.41 289.87,232.1 291.4,227.71 292.94,223.23 294.47,218.67 296.01,214.02 297.55,209.29 299.08,204.48 300.62,199.58 302.15,194.6 303.69,189.54 305.23,184.39 306.76,179.16 308.3,173.84 309.83,168.44 311.37,162.96 312.91,157.39 314.44,151.74 315.98,146.01 317.51,140.19 319.05,134.29 320.59,128.3 322.12,122.24 323.66,116.08 325.19,109.85 326.73,103.53 328.26,97.12 329.8,90.64 331.34,84.06 332.87,77.41\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"384.73\" x2=\"210\" y2=\"52.18\" stroke=\"#2563eb\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"153.64,288.91 154.69,291 155.75,293.06 156.81,295.07 157.86,297.05 158.92,298.98 159.98,300.88 161.03,302.73 162.09,304.55 163.15,306.33 164.2,308.06 165.26,309.76 166.32,311.42 167.38,313.04 168.43,314.62 169.49,316.16 170.55,317.65 171.6,319.11 172.66,320.53 173.72,321.91 174.77,323.26 175.83,324.56 176.89,325.82 177.94,327.04 179,328.22 180.06,329.37 181.11,330.47 182.17,331.53 183.23,332.56 184.28,333.54 185.34,334.48 186.4,335.39 187.45,336.25 188.51,337.08 189.57,337.87 190.63,338.61 191.68,339.32 192.74,339.99 193.8,340.61 194.85,341.2 195.91,341.75 196.97,342.26 198.02,342.73 199.08,343.16 200.14,343.55 201.19,343.9 202.25,344.21 203.31,344.48 204.36,344.71 205.42,344.9 206.48,345.05 207.53,345.16 208.59,345.24 209.65,345.27 210.7,345.26 211.76,345.22 212.82,345.13 213.88,345.01 214.93,344.84 215.99,344.64 217.05,344.39 218.1,344.11 219.16,343.78 220.22,343.42 221.27,343.02 222.33,342.58 223.39,342.09 224.44,341.57 225.5,341.01 226.56,340.41 227.61,339.77 228.67,339.09 229.73,338.37 230.78,337.61 231.84,336.81 232.9,335.97 233.95,335.09 235.01,334.17 236.07,333.22 237.13,332.22 238.18,331.18 239.24,330.11 240.3,328.99 241.35,327.83 242.41,326.64 243.47,325.4 244.52,324.13 245.58,322.81 246.64,321.46 247.69,320.07 248.75,318.63 249.81,317.16 250.86,315.65 251.92,314.09 252.98,312.5 254.03,310.87 255.09,309.2 256.15,307.49 257.2,305.74 258.26,303.95 259.32,302.12 260.38,300.25 261.43,298.34 262.49,296.39 263.55,294.4 264.6,292.38 265.66,290.31 266.72,288.2 267.77,286.06 268.83,283.87 269.89,281.64 270.94,279.38 272,277.07 273.06,274.73 274.11,272.34 275.17,269.92 276.23,267.46 277.28,264.95 278.34,262.41 279.4,259.83 280.45,257.2 281.51,254.54 282.57,251.84 283.63,249.1 284.68,246.32 285.74,243.5 286.8,240.64 287.85,237.74 288.91,234.8 289.97,231.82 291.02,228.8 292.08,225.74 293.14,222.65 294.19,219.51 295.25,216.33 296.31,213.12 297.36,209.86 298.42,206.56 299.48,203.23 300.53,199.85 301.59,196.44 302.65,192.98 303.7,189.49 304.76,185.96 305.82,182.38 306.88,178.77 307.93,175.12 308.99,171.42 310.05,167.69 311.1,163.92 312.16,160.11 313.22,156.26 314.27,152.37 315.33,148.44 316.39,144.47 317.44,140.46 318.5,136.41 319.56,132.32 320.61,128.19 321.67,124.03 322.73,119.82\" stroke=\"#e11d48\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.27\" y1=\"345.27\" x2=\"210\" y2=\"345.27\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.27\" y1=\"119.82\" x2=\"322.73\" y2=\"119.82\" stroke=\"#e11d48\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"306.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"105.27\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"83.27\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"36.91\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"318.73\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"375.09\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"141.64\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"199\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"271.36\" y=\"304.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"79.27\" y=\"349.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"79.27\" y=\"236.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"79.27\" y=\"180.18\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"79.27\" y=\"123.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"79.27\" y=\"67.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"216\" y=\"67.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">x = 2</text><circle cx=\"97.27\" cy=\"119.82\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"105.27\" y=\"110.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(0, 3)</text><circle cx=\"266.36\" cy=\"288.91\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"276.36\" y=\"279.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(3, 0)</text><circle cx=\"210\" cy=\"345.27\" r=\"4\" fill=\"#e11d48\"/><text x=\"218\" y=\"360.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(2, −1)</text><circle cx=\"153.64\" cy=\"288.91\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"2\"/><circle cx=\"322.73\" cy=\"119.82\" r=\"4.2\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"2\"/><text x=\"109.64\" y=\"279.91\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(1, 0)</text><text x=\"331.73\" y=\"123.82\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(4, 3)</text></svg>",
        "caption": "抛物线 $y=(x-2)^2-1$ 的图象与 $1<x<4$ 对应的红色部分",
        "legend": [
          {
            "color": "#1f2937",
            "style": "solid",
            "label": "抛物线 $y=(x-2)^2-1$ 及描出的关键点"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对称轴直线 $x=2$"
          },
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "$1<x<4$ 对应的一段图象及纵坐标范围虚线（顶点实心点可取，两端空心圆取不到）"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（4）问直接把端点 $x=1$ 和 $x=4$ 的值当成边界，错写成 $0<y<3$，漏掉了位于范围内部的最低点 $(2,-1)$。",
      "把最小值处写成了 $-1<y<3$，漏掉等号。$x=2$ 在 $1<x<4$ 里面，所以 $y=-1$ 可以取到。"
    ],
    "summary": "画抛物线用五点法（顶点加左右对称点）；限定范围求 $y$ 的范围，一定要先看对称轴在不在范围内，再查端点能否取等。"
  },
  "21": {
    "answer": "（1）$(-1, -5)$；（2）取 $AB$ 中点 $B_2(-3,-3)$、$AC$ 中点 $C_2(-2,-1)$，连接成 $\\triangle AB_2C_2$（见图解）；（3）$(-1, 1)$；$3\\sqrt{2}+2\\sqrt{5}$",
    "knowledge": [
      {
        "name": "由已知点反推坐标原点",
        "content": "若已知点 $A(-5,-1)$，则原点 $O$ 在点 $A$ 向右 $5$ 格、向上 $1$ 格的位置。建坐标系读其他点坐标时，先准确标出原点和两轴。"
      },
      {
        "name": "位似中心与位似作图",
        "content": "位似图形的每组对应顶点的连线都经过位似中心；以某个顶点为位似中心作位似比为 $1:2$ 的图形，只需把从该顶点出发的两条边分别缩小到原来的一半。"
      }
    ],
    "keys": [
      {
        "q": "点 $A$ 的坐标为 $(-5, -1)$，点 $C_{1}$ 的坐标为 $(-2, 2)$",
        "m": "两个点可以双重验证原点 $O$ 的位置：点 $A$ 右移 $5$ 格上移 $1$ 格，正好也是点 $C_1$ 右移 $2$ 格下移 $2$ 格的位置。",
        "at": [
          [
            1,
            "由 $A(-5,-1)$ 知原点 $O$ 在点 $A$ 向右 $5$ 格、向上 $1$ 格处"
          ]
        ]
      },
      {
        "q": "以点 $A$ 为位似中心，在网格图中作 $\\triangle AB_{2}C_{2}$",
        "m": "点 $A$ 不动，且画出的图形必须在网格范围内（点 $A$ 左侧只剩 $1$ 格，异侧放不下，所以画在同侧）。",
        "at": [
          [
            2,
            "点 $A$ 左侧网格只剩 $1$ 格，异侧超出网格"
          ]
        ]
      },
      {
        "q": "位似比是 $1 : 2$",
        "m": "新三角形的边是原三角形对应边的 $\\dfrac{1}{2}$，所以 $B_2$、$C_2$ 分别是 $AB$、$AC$ 的中点。",
        "at": [
          [
            2,
            "边长缩小为 $\\triangle ABC$ 的 $\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "位似中心 $P$",
        "m": "连接 $AA_1$、$BB_1$、$CC_1$，三条直线的交点就是位似中心 $P$。",
        "at": [
          [
            3,
            "连接 $AA_1$、$BB_1$、$CC_1$（图中蓝色虚线）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "四边形 $A_{1}B_{1}C_{1}P$ 的周长",
        "m": "用勾股定理分别算出四条斜边的长度再相加。"
      }
    ],
    "idea": "先由 $A$、$C_1$ 确定原点并读出所有顶点坐标；再在同侧取 $AB$、$AC$ 中点作 $\\triangle AB_2C_2$；最后连接对应顶点找出交点 $P$，用勾股定理算四边形四边长求和。",
    "steps": [
      {
        "title": "（1）建立坐标系并写出点 $B$ 坐标",
        "work": [
          "由 $A(-5,-1)$ 知原点 $O$ 在点 $A$ 向右 $5$ 格、向上 $1$ 格处",
          "用 $C_1(-2,2)$ 检验：原点 $O$ 向左 $2$ 格、向上 $2$ 格正是点 $C_1$，位置一致",
          "由此读出格点坐标：$B(-1,-5)$，$C(1,-1)$，$A_1(1,2)$，$B_1(-1,4)$",
          "$\\therefore$ 点 $B$ 的坐标为 $(-1,-5)$"
        ],
        "why": "先用两个已知点交叉核对原点位置，再读出所有点坐标，后面两问都会用到。"
      },
      {
        "title": "（2）以点 $A$ 为位似中心作 $\\triangle AB_2C_2$",
        "work": [
          "以点 $A(-5,-1)$ 为位似中心，位似比为 $1:2$，边长缩小为 $\\triangle ABC$ 的 $\\dfrac{1}{2}$",
          "因为点 $A$ 左侧网格只剩 $1$ 格，异侧超出网格，所以画在点 $A$ 的同侧",
          "取 $AB$ 的中点 $B_2$：横坐标 $\\dfrac{-5+(-1)}{2}=-3$，纵坐标 $\\dfrac{-1+(-5)}{2}=-3$，得 $B_2(-3,-3)$",
          "取 $AC$ 的中点 $C_2$：横坐标 $\\dfrac{-5+1}{2}=-2$，纵坐标 $\\dfrac{-1+(-1)}{2}=-1$，得 $C_2(-2,-1)$",
          "顺次连接 $A$、$B_2$、$C_2$，即得所求 $\\triangle AB_2C_2$（图中红色三角形）"
        ],
        "why": "同侧缩小到一半时，对应点恰好是原三角形两条边的中点，在网格上可以精确落到格点上。"
      },
      {
        "title": "（3）找位似中心 $P$ 并求四边形 $A_1B_1C_1P$ 的周长",
        "work": [
          "连接 $AA_1$、$BB_1$、$CC_1$（图中蓝色虚线），三条线段相交于格点 $P(-1,1)$",
          "$\\therefore$ 位似中心 $P$ 的坐标为 $(-1,1)$",
          "分别用勾股定理计算四边形 $A_1B_1C_1P$（图中绿色填充区域）的四条边长：",
          "由 $A_1(1,2)$、$B_1(-1,4)$，水平差 $2$、竖直差 $2$，得 $A_1B_1=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$",
          "由 $B_1(-1,4)$、$C_1(-2,2)$，水平差 $1$、竖直差 $2$，得 $B_1C_1=\\sqrt{1^2+2^2}=\\sqrt{5}$",
          "由 $C_1(-2,2)$、$P(-1,1)$，水平差 $1$、竖直差 $1$，得 $C_1P=\\sqrt{1^2+1^2}=\\sqrt{2}$",
          "由 $P(-1,1)$、$A_1(1,2)$，水平差 $2$、竖直差 $1$，得 $PA_1=\\sqrt{2^2+1^2}=\\sqrt{5}$",
          "$\\therefore$ 四边形 $A_1B_1C_1P$ 的周长为 $A_1B_1+B_1C_1+C_1P+PA_1=2\\sqrt{2}+\\sqrt{5}+\\sqrt{2}+\\sqrt{5}=3\\sqrt{2}+2\\sqrt{5}$"
        ],
        "why": "对应顶点的连线必定交于位似中心；网格斜线段的长度统一看作小直角三角形的斜边用勾股定理来算。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore$ 四边形 $A_1B_1C_1P$ 的周长为 $A_1B_1+B_1C_1+C_1P+PA_1=2\\sqrt{2}+\\sqrt{5}+\\sqrt{2}+\\sqrt{5}=3\\sqrt{2}+2\\sqrt{5}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 506.76\"><polygon points=\"329.1,156.62 244.97,72.48 202.9,156.62 244.97,198.69\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><polygon points=\"76.69,282.83 160.83,366.97 202.9,282.83\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"34.62\" y1=\"472.14\" x2=\"34.62\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76.69\" y1=\"472.14\" x2=\"76.69\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"118.76\" y1=\"472.14\" x2=\"118.76\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.83\" y1=\"472.14\" x2=\"160.83\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"202.9\" y1=\"472.14\" x2=\"202.9\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244.97\" y1=\"472.14\" x2=\"244.97\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.03\" y1=\"472.14\" x2=\"287.03\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"329.1\" y1=\"472.14\" x2=\"329.1\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"371.17\" y1=\"472.14\" x2=\"371.17\" y2=\"38.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"451.1\" x2=\"371.17\" y2=\"451.1\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"409.03\" x2=\"371.17\" y2=\"409.03\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"366.97\" x2=\"371.17\" y2=\"366.97\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"324.9\" x2=\"371.17\" y2=\"324.9\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"282.83\" x2=\"371.17\" y2=\"282.83\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"240.76\" x2=\"371.17\" y2=\"240.76\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"198.69\" x2=\"371.17\" y2=\"198.69\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"156.62\" x2=\"371.17\" y2=\"156.62\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"114.55\" x2=\"371.17\" y2=\"114.55\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"34.62\" y1=\"72.48\" x2=\"371.17\" y2=\"72.48\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"240.76\" x2=\"388\" y2=\"240.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"287.03\" y1=\"484.76\" x2=\"287.03\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,240.76 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M287.03,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"76.69\" y1=\"237.76\" x2=\"76.69\" y2=\"243.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"118.76\" y1=\"237.76\" x2=\"118.76\" y2=\"243.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"160.83\" y1=\"237.76\" x2=\"160.83\" y2=\"243.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"202.9\" y1=\"237.76\" x2=\"202.9\" y2=\"243.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"329.1\" y1=\"237.76\" x2=\"329.1\" y2=\"243.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"244.97\" y1=\"237.76\" x2=\"244.97\" y2=\"243.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"451.1\" x2=\"290.03\" y2=\"451.1\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"409.03\" x2=\"290.03\" y2=\"409.03\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"366.97\" x2=\"290.03\" y2=\"366.97\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"324.9\" x2=\"290.03\" y2=\"324.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"198.69\" x2=\"290.03\" y2=\"198.69\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"114.55\" x2=\"290.03\" y2=\"114.55\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"72.48\" x2=\"290.03\" y2=\"72.48\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"282.83\" x2=\"290.03\" y2=\"282.83\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"284.03\" y1=\"156.62\" x2=\"290.03\" y2=\"156.62\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"76.69\" y1=\"282.83\" x2=\"329.1\" y2=\"156.62\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244.97\" y1=\"451.1\" x2=\"244.97\" y2=\"72.48\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"329.1\" y1=\"282.83\" x2=\"202.9\" y2=\"156.62\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"76.69,282.83 244.97,451.1 329.1,282.83\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"329.1,156.62 244.97,72.48 202.9,156.62\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"76.69,282.83 160.83,366.97 202.9,282.83\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"258.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"295.03\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"273.03\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"72.69\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-5</text><text x=\"114.76\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"156.83\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"198.9\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"325.1\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"229.97\" y=\"256.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"269.03\" y=\"455.1\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-5</text><text x=\"269.03\" y=\"413.03\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"269.03\" y=\"370.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-3</text><text x=\"269.03\" y=\"328.9\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"269.03\" y=\"202.69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"269.03\" y=\"118.55\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"269.03\" y=\"76.48\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"269.03\" y=\"296.83\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-1</text><text x=\"272.03\" y=\"150.62\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><circle cx=\"76.69\" cy=\"282.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"60.69\" y=\"278.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"244.97\" cy=\"451.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"251.97\" y=\"459.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"329.1\" cy=\"282.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336.1\" y=\"286.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"329.1\" cy=\"156.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"335.1\" y=\"153.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"244.97\" cy=\"72.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"224.97\" y=\"68.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"202.9\" cy=\"156.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"180.9\" y=\"152.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"160.83\" cy=\"366.97\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"138.83\" y=\"380.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"202.9\" cy=\"282.83\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"196.9\" y=\"272.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"244.97\" cy=\"198.69\" r=\"3.4\" fill=\"#2563eb\"/><text x=\"223.97\" y=\"198.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text></svg>",
        "caption": "建立坐标系后作 $\\triangle AB_2C_2$、找位似中心 $P(-1,1)$ 并标出四边形 $A_1B_1C_1P$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "第（2）问所作的 $\\triangle AB_2C_2$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对应顶点连线 $AA_1$、$BB_1$、$CC_1$ 及位似中心 $P(-1,1)$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "第（3）问所求周长的四边形 $A_1B_1C_1P$"
          }
        ]
      }
    ],
    "check": "检验 $P(-1,1)$ 是否确为位似中心：点 $P$ 到 $A_1(1,2)$ 向右 $2$ 格、向上 $1$ 格，到 $A(-5,-1)$ 向左 $4$ 格、向下 $2$ 格；到 $B_1(-1,4)$ 向上 $3$ 格，到 $B(-1,-5)$ 向下 $6$ 格；到 $C_1(-2,2)$ 向左 $1$ 格、向上 $1$ 格，到 $C(1,-1)$ 向右 $2$ 格、向下 $2$ 格，三组对应点均在点 $P$ 两侧且距离比均为 $1:2$，正确。",
    "pitfalls": [
      "找位似中心时把 $A$ 错连到 $C_1$（而不是对应的 $A_1$），会找错交点。",
      "算周长时把 $2\\sqrt{2}+\\sqrt{2}$ 与 $\\sqrt{5}+\\sqrt{5}$ 合并错误，结果一定要把同类二次根式合并成 $3\\sqrt{2}+2\\sqrt{5}$。"
    ],
    "summary": "网格位似题：先定原点读坐标，作图注意是否受网格边界限制，找位似中心连对应顶点求交点。"
  },
  "22": {
    "answer": "（1）$3\\sqrt{5}+3$；（2）① $\\sqrt{5}$；② 矩形 $MNDE$ 和矩形 $BCDE$",
    "knowledge": [
      {
        "name": "黄金分割与黄金矩形的定义",
        "content": "线段上的黄金分割点满足较短段与较长段的比等于 $\\dfrac{\\sqrt{5}-1}{2}$；矩形的宽（较短边）与长（较长边）的比等于 $\\dfrac{\\sqrt{5}-1}{2}$ 时，称为黄金矩形。"
      },
      {
        "name": "分母有理化",
        "content": "分母出现 $\\sqrt{5}-1$ 或 $\\sqrt{5}+1$ 时，利用平方差公式 $(\\sqrt{5}-1)(\\sqrt{5}+1)=5-1=4$，分子、分母同乘另一项即可去掉分母中的根号。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{CB}{AC} = \\frac{\\sqrt{5} - 1}{2} \\approx 0.618$",
        "m": "已知较短段 $CB=6$，代入这个比值并用分母有理化就能求出较长段 $AC$。",
        "at": [
          [
            1,
            "$\\dfrac{6}{AC}=\\dfrac{\\sqrt{5}-1}{2}$"
          ]
        ]
      },
      {
        "q": "宽为 $2$ 的矩形纸片",
        "m": "第一步折出的正方形 $MNCB$ 边长就是 $2$，所以 $BC=NC=2$。",
        "at": [
          [
            2,
            "正方形 $MNCB$ 的边长为 $2$"
          ]
        ]
      },
      {
        "q": "折成两个相等的矩形",
        "m": "点 $A$ 是 $NC$ 的中点，所以 $NA=AC=1$。",
        "at": [
          [
            2,
            "$NA=AC=\\dfrac{1}{2}NC=1$"
          ]
        ]
      },
      {
        "q": "把 $AB$ 折到图中所示的 $AD$ 处",
        "m": "折叠不改变线段长度，得 $AD=AB=\\sqrt{5}$，由此可以算出图 $4$ 中所有横边长度。",
        "at": [
          [
            3,
            "由折叠得 $AD=AB=\\sqrt{5}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "图 $4$ 中所有的黄金矩形",
        "m": "逐一检查图 $4$ 里不同竖线围成的矩形，别漏掉其中一个。"
      }
    ],
    "idea": "第（1）问直接代入黄金比并分母有理化求 $AC$。第（2）问①在直角三角形 $ABC$ 中用勾股定理求 $AB$；②由折叠得 $AD=\\sqrt{5}$，算出图 $4$ 各段横边，逐个检验宽与长的比是不是 $\\dfrac{\\sqrt{5}-1}{2}$。",
    "steps": [
      {
        "title": "（1）代入黄金比求 $AC$",
        "work": [
          "将 $CB=6$ 代入 $\\dfrac{CB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$，得 $\\dfrac{6}{AC}=\\dfrac{\\sqrt{5}-1}{2}$",
          "$(\\sqrt{5}-1)AC=12$（交叉相乘）",
          "$AC=\\dfrac{12}{\\sqrt{5}-1}$（两边都除以 $\\sqrt{5}-1$）",
          "$=\\dfrac{12(\\sqrt{5}+1)}{(\\sqrt{5}-1)(\\sqrt{5}+1)}$（分子、分母同乘 $\\sqrt{5}+1$）",
          "$=\\dfrac{12(\\sqrt{5}+1)}{5-1}=\\dfrac{12(\\sqrt{5}+1)}{4}=3(\\sqrt{5}+1)=3\\sqrt{5}+3$"
        ],
        "why": "题目要求保留根号，不能用 $0.618$ 近似算，必须用精确根式并分母有理化。"
      },
      {
        "title": "（2）① 用勾股定理求图 $3$ 中的 $AB$",
        "work": [
          "由第一步折出正方形，得正方形 $MNCB$ 的边长为 $2$，即 $MN=NC=BC=2$，$\\angle ACB=90^\\circ$",
          "由第二步把正方形折成两个相等的矩形，得点 $A$ 是 $NC$ 的中点，故 $NA=AC=\\dfrac{1}{2}NC=1$",
          "在 $\\text{Rt}\\triangle ABC$ 中，$AB=\\sqrt{AC^2+BC^2}=\\sqrt{1^2+2^2}=\\sqrt{5}$（勾股定理）"
        ],
        "why": "$AB$ 是内侧小矩形 $ACBF$ 的对角线，$\\text{Rt}\\triangle ABC$ 的两条直角边 $AC=1$、$BC=2$ 已经知道，直接用勾股定理。"
      },
      {
        "title": "（2）② 逐一检验图 $4$ 中的矩形，找出所有黄金矩形",
        "work": [
          "由折叠得 $AD=AB=\\sqrt{5}$，且 $DE=BC=FA=MN=2$",
          "算出底边各段长：$ND=NA+AD=1+\\sqrt{5}$，$CD=AD-AC=\\sqrt{5}-1$",
          "检验矩形 $MNDE$：较短边 $MN=2$，较长边 $ND=\\sqrt{5}+1$，宽与长的比为 $\\dfrac{2}{\\sqrt{5}+1}=\\dfrac{2(\\sqrt{5}-1)}{(\\sqrt{5}+1)(\\sqrt{5}-1)}=\\dfrac{2(\\sqrt{5}-1)}{4}=\\dfrac{\\sqrt{5}-1}{2}$，是黄金矩形",
          "检验矩形 $BCDE$：较短边 $CD=\\sqrt{5}-1$（因为 $\\sqrt{5}-1<2$），较长边 $DE=2$，宽与长的比为 $\\dfrac{\\sqrt{5}-1}{2}$，是黄金矩形",
          "检验其余矩形：矩形 $MNAF$ 与 $FACB$ 宽长比均为 $\\dfrac{1}{2}$，正方形 $MNCB$ 宽长比为 $1$，矩形 $FADE$ 宽长比为 $\\dfrac{2}{\\sqrt{5}}$，都不是黄金矩形",
          "$\\therefore$ 图 $4$ 中所有的黄金矩形是矩形 $MNDE$ 和矩形 $BCDE$"
        ],
        "why": "题目问“所有的黄金矩形”，把图 $4$ 里由竖线分出的几个矩形都算一遍宽长比，就能保证既不多写也不漏写。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "矩形 $MNDE$ 和矩形 $BCDE$"
    ],
    "pitfalls": [
      "第（2）问②只写出大矩形 $MNDE$，漏掉从黄金矩形中剪去正方形后剩下的小黄金矩形 $BCDE$。",
      "写矩形 $BCDE$ 的宽长比时没注意 $\\sqrt{5}-1<2$，把宽和长颠倒。"
    ],
    "summary": "黄金分割计算用精确根式与平方差有理化；从黄金矩形中剪去一个以宽为边的正方形，剩下的矩形仍是黄金矩形。"
  },
  "23": {
    "answer": "（1）$\\triangle ABP\\sim\\triangle PDC$；（2）$BE = \\dfrac{7}{4}$ 或 $BE = \\dfrac{4}{3}$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "两个直角三角形已经有一组直角相等，只要两条直角边对应成比例，就能判定相似（SAS）。"
      },
      {
        "name": "直角三角形相似的分类讨论",
        "content": "题目写“$\\triangle ABE$ 与 $\\triangle ABP$ 相似”而没有用“$\\sim$”固定对应顺序时，直角顶点 $B$ 一定对应直角顶点 $B$，但两条直角边有两种对应方式，必须分两种情况讨论，并检验自变量的范围。"
      }
    ],
    "keys": [
      {
        "q": "$AB \\perp BD$ 于点 $B$，$CD \\perp BD$ 于点 $D$",
        "m": "给出三个直角：$\\angle ABP=\\angle ABE=\\angle PDC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore\\angle ABP=\\angle PDC=90^\\circ$"
          ],
          [
            2,
            "$\\angle ABE=\\angle CDP=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$AB = 2$，$BD = 7$，$CD = 6$",
        "m": "三条固定线段长，用来写 $BP=7-3t$ 和相似比 $\\dfrac{AB}{CD}=\\dfrac{1}{3}$。",
        "at": [
          [
            1,
            "$BP=BD-DP=7-3=4$"
          ],
          [
            2,
            "$\\dfrac{BE}{3t}=\\dfrac{2}{6}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "q": "沿 $DB$ 方向以每秒 $3$ 个单位长度的速度向终点 $B$ 匀速运动",
        "m": "运动 $t$ 秒时 $DP=3t$，$BP=7-3t$；到达终点 $B$ 时 $t=\\dfrac{7}{3}$，故 $t<\\dfrac{7}{3}$。",
        "at": [
          [
            1,
            "当 $t=1$ 时，$DP=3\\times 1=3$"
          ],
          [
            2,
            "$DP=3t$，$BP=7-3t$"
          ]
        ]
      },
      {
        "q": "$AE \\parallel CP$",
        "m": "由平行线同位角相等得 $\\angle AEB=\\angle CPD$，证 $\\triangle ABE\\sim\\triangle CDP$，把 $BE$ 用 $t$ 表示出来。",
        "at": [
          [
            2,
            "$\\because AE\\parallel CP$"
          ]
        ]
      },
      {
        "q": "当 $t > 1$ 时",
        "m": "易漏范围限制：解出 $t$ 后，必须检验是否满足 $1<t<\\dfrac{7}{3}$，把 $t=1$ 舍去。",
        "at": [
          [
            3,
            "$\\because t_1=1$ 不满足 $t>1$，舍去"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle ABE$ 与 $\\triangle ABP$ 相似，求线段 $BE$ 的长",
        "m": "没有固定顶点顺序，要分 $\\triangle ABE\\sim\\triangle ABP$ 和 $\\triangle ABE\\sim\\triangle PBA$ 两种情况求解。"
      }
    ],
    "idea": "第（1）问代入 $t=1$ 算出 $DP=3$、$BP=4$，用 SAS 证相似。第（2）问先借 $AE\\parallel CP$ 证 $\\triangle ABE\\sim\\triangle CDP$ 得出 $BE=t$，再按直角边两种对应方式列方程求 $t$，结合 $1<t<\\dfrac{7}{3}$ 筛选。",
    "steps": [
      {
        "title": "（1）计算 $t=1$ 时的线段长并证 $\\triangle ABP\\sim\\triangle PDC$",
        "work": [
          "当 $t=1$ 时，$DP=3\\times 1=3$，$BP=BD-DP=7-3=4$",
          "$\\because AB=2$，$CD=6$",
          "$\\therefore\\dfrac{AB}{PD}=\\dfrac{2}{3}$，$\\dfrac{BP}{DC}=\\dfrac{4}{6}=\\dfrac{2}{3}$",
          "$\\therefore\\dfrac{AB}{PD}=\\dfrac{BP}{DC}$",
          "$\\because AB\\perp BD$，$CD\\perp BD$",
          "$\\therefore\\angle ABP=\\angle PDC=90^\\circ$（垂直的定义）",
          "$\\therefore\\triangle ABP\\sim\\triangle PDC$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "直角已经相等，算出两条直角边 $BP=4$、$DP=3$，就能直接比较直角边的比。"
      },
      {
        "title": "（2）用 $t$ 表示线段 $BE$ 和 $BP$",
        "work": [
          "点 $P$ 运动 $t$ 秒时，$DP=3t$，$BP=7-3t$；因为 $t>1$ 且点 $P$ 未到达终点 $B$，所以 $1<t<\\dfrac{7}{3}$",
          "$\\because AE\\parallel CP$，且点 $E$、$B$、$P$、$D$ 顺次在同一直线上",
          "$\\therefore\\angle AEB=\\angle CPD$（两直线平行，同位角相等；图解 1 中绿色角）",
          "又 $\\angle ABE=\\angle CDP=90^\\circ$",
          "$\\therefore\\triangle ABE\\sim\\triangle CDP$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{BE}{DP}=\\dfrac{AB}{CD}$（相似三角形的对应边成比例）",
          "$\\dfrac{BE}{3t}=\\dfrac{2}{6}=\\dfrac{1}{3}$（代入 $DP=3t$，$AB=2$，$CD=6$）",
          "$\\therefore BE=t$"
        ],
        "why": "要研究 $\\triangle ABE$ 与 $\\triangle ABP$ 的相似，必须先把 $BE$ 也用 $t$ 表示出来，$AE\\parallel CP$ 正是为此准备的条件。"
      },
      {
        "title": "（2）分两种对应方式讨论 $\\triangle ABE$ 与 $\\triangle ABP$ 相似",
        "work": [
          "在 $\\text{Rt}\\triangle ABE$（图中蓝色三角形）与 $\\text{Rt}\\triangle ABP$（图中橙色三角形）中，$\\angle ABE=\\angle ABP=90^\\circ$，直角顶点 $B$ 对应直角顶点 $B$，分两种情况：",
          "情况一（见图解 1）：当 $\\triangle ABE\\sim\\triangle ABP$ 时，$\\dfrac{AB}{AB}=\\dfrac{BE}{BP}$（相似三角形的对应边成比例），即 $BE=BP$（图中红色等长刻度）",
          "代入 $BE=t$，$BP=7-3t$，得 $t=7-3t$",
          "$4t=7$（移项、合并同类项）",
          "$t=\\dfrac{7}{4}$（满足 $1<\\dfrac{7}{4}<\\dfrac{7}{3}$），此时 $BE=t=\\dfrac{7}{4}$",
          "情况二（见图解 2）：当 $\\triangle ABE\\sim\\triangle PBA$ 时，$\\dfrac{BE}{BA}=\\dfrac{BA}{BP}$（相似三角形的对应边成比例；图中红色角 $\\angle AEB=\\angle BAP$，绿色双弧角 $\\angle BAE=\\angle BPA$）",
          "代入 $BE=t$，$BA=2$，$BP=7-3t$，得 $t(7-3t)=2^2$",
          "$7t-3t^2=4$（去括号）",
          "$3t^2-7t+4=0$（移项整理）",
          "$(3t-4)(t-1)=0$（因式分解）",
          "解得 $t_1=1$，$t_2=\\dfrac{4}{3}$",
          "$\\because t_1=1$ 不满足 $t>1$，舍去；$t_2=\\dfrac{4}{3}$ 满足 $1<\\dfrac{4}{3}<\\dfrac{7}{3}$",
          "此时 $BE=t=\\dfrac{4}{3}$",
          "合起来，线段 $BE$ 的长为 $\\dfrac{7}{4}$ 或 $\\dfrac{4}{3}$"
        ],
        "why": "两个直角三角形共有一条直角边 $AB$，另一条直角边可以互相对应（情况一），也可以交叉对应（情况二）。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "线段 $BE$ 的长为 $\\dfrac{7}{4}$ 或 $\\dfrac{4}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 338.24\"><polygon points=\"111.76,199.71 111.76,276.18 44.85,276.18\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"111.76,199.71 111.76,276.18 178.68,276.18\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"44.85\" y1=\"276.18\" x2=\"379.41\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.76\" y1=\"199.71\" x2=\"111.76\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.41\" y1=\"46.76\" x2=\"379.41\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.76\" y1=\"199.71\" x2=\"178.68\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.41\" y1=\"46.76\" x2=\"178.68\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.76\" y1=\"199.71\" x2=\"44.85\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"111.76,267.18 120.76,267.18 120.76,276.18\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"379.41,267.18 370.41,267.18 370.41,276.18\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"78.31\" y1=\"281.18\" x2=\"78.31\" y2=\"271.18\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"145.22\" y1=\"271.18\" x2=\"145.22\" y2=\"281.18\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M56.05,263.38 A17,17 0 0,1 61.85,276.18\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M189.87,263.38 A17,17 0 0,1 195.68,276.18\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"111.76\" cy=\"199.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.76\" y=\"189.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"111.76\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.76\" y=\"294.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"379.41\" cy=\"46.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"385.41\" y=\"44.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"379.41\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"385.41\" y=\"290.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"44.85\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"28.85\" y=\"290.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"178.68\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.68\" y=\"294.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text></svg>",
        "caption": "情况一（$t=\\dfrac{7}{4}$）：$\\triangle ABE\\sim\\triangle ABP$，两条底直角边相等 $BE=BP=\\dfrac{7}{4}$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle ABE$（直角边 $AB=2$，$BE=t$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle ABP$（直角边 $AB=2$，$BP=7-3t$）"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "对应直角边相等 $BE=BP$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "平行线同位角 $\\angle AEB=\\angle CPD$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 338.24\"><polygon points=\"111.76,199.71 111.76,276.18 60.78,276.18\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"111.76,199.71 111.76,276.18 226.47,276.18\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"60.78\" y1=\"276.18\" x2=\"379.41\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.76\" y1=\"199.71\" x2=\"111.76\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.41\" y1=\"46.76\" x2=\"379.41\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.76\" y1=\"199.71\" x2=\"226.47\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.41\" y1=\"46.76\" x2=\"226.47\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.76\" y1=\"199.71\" x2=\"60.78\" y2=\"276.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"111.76,267.18 120.76,267.18 120.76,276.18\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"379.41,267.18 370.41,267.18 370.41,276.18\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M69.66,262.86 A16,16 0 0,1 76.78,276.18\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M125.08,208.58 A16,16 0 0,1 111.76,215.71\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M111.76,217.71 A18,18 0 0,1 101.78,214.68\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M111.76,221.71 A22,22 0 0,1 99.56,218.01\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M208.47,276.18 A18,18 0 0,1 211.49,266.19\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M204.47,276.18 A22,22 0 0,1 208.17,263.97\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"111.76\" cy=\"199.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.76\" y=\"189.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"111.76\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.76\" y=\"294.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"379.41\" cy=\"46.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"385.41\" y=\"44.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"379.41\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"385.41\" y=\"290.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"60.78\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.78\" y=\"290.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"226.47\" cy=\"276.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.47\" y=\"294.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text></svg>",
        "caption": "情况二（$t=\\dfrac{4}{3}$）：$\\triangle ABE\\sim\\triangle PBA$，直角边交叉成比例 $BE\\cdot BP=AB^2$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle ABE$（$BE=\\dfrac{4}{3}$，$AB=2$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\text{Rt}\\triangle ABP$（$AB=2$，$BP=3$）"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "第一组对应锐角 $\\angle AEB=\\angle BAP$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "第二组对应锐角 $\\angle BAE=\\angle BPA$"
          }
        ]
      }
    ],
    "check": "将两个答案代回验证：当 $t=\\dfrac{7}{4}$ 时，$BE=\\dfrac{7}{4}$，$BP=7-\\dfrac{21}{4}=\\dfrac{7}{4}$，两直角三角形全等从而相似；当 $t=\\dfrac{4}{3}$ 时，$BE=\\dfrac{4}{3}$，$BP=7-4=3$，$\\dfrac{BE}{AB}=\\dfrac{4/3}{2}=\\dfrac{2}{3}$，而 $\\dfrac{AB}{BP}=\\dfrac{2}{3}$，两直角边对应成比例，相似成立。",
    "pitfalls": [
      "忘记分类讨论，只写出 $\\triangle ABE\\sim\\triangle ABP$ 一种情况，漏掉 $BE=\\dfrac{4}{3}$。",
      "解出 $t=1$ 后忘记看条件“当 $t>1$ 时”，把 $BE=1$ 也写进了答案。"
    ],
    "summary": "动点相似问题：先用已知平行线把未知线段都用 $t$ 表示，看到文字“与……相似”务必按对应边分类讨论并检验 $t$ 的范围。"
  },
  "24": {
    "answer": "（1）$4.8\\text{m}$；（2）$24\\text{m}^2$；（3）$7.68\\text{m}^2$",
    "knowledge": [
      {
        "name": "相似三角形对应高的比等于相似比",
        "content": "三角形内部截出与底边平行的线段 $PN\\parallel BC$ 时，$\\triangle APN\\sim\\triangle ABC$，且 $\\dfrac{PN}{BC}=\\dfrac{AE}{AD}$（$AE$、$AD$ 分别是两三角形的高）。三角形内接正方形、矩形、平行四边形问题都用这一关系。"
      },
      {
        "name": "二次函数求图形面积的最大值",
        "content": "把矩形面积表示为宽（或长）的二次函数 $S=ah^2+bh+c$（$a<0$），配方成顶点式即可求出最大面积，并检验自变量的取值范围。"
      }
    ],
    "keys": [
      {
        "q": "$BC = 12\\text{m}$，高 $AD = 8\\text{m}$",
        "m": "第（1）（2）问中 $\\triangle ABC$ 的底和高，用来列 $\\dfrac{PN}{12}=\\dfrac{8-ED}{8}$。",
        "at": [
          [
            1,
            "代入 $BC=12$，$AD=8$"
          ],
          [
            2,
            "$\\dfrac{PN}{12}=\\dfrac{8-h}{8}$"
          ]
        ]
      },
      {
        "q": "加工成正方形零件",
        "m": "正方形四边相等，所以 $PN=ED=x$，上高 $AE=8-x$。",
        "at": [
          [
            1,
            "设正方形零件的边长为 $x\\text{m}$"
          ]
        ]
      },
      {
        "q": "矩形的面积有最大值",
        "m": "设矩形的高 $PQ=h\\text{m}$，用相似把长 $PN$ 用 $h$ 表示，写出面积关于 $h$ 的二次函数再配方求最值。",
        "at": [
          [
            2,
            "设矩形宽 $PQ=h\\text{m}$（$0<h<8$）"
          ]
        ]
      },
      {
        "q": "$\\angle A = 90^{\\circ}$，$AB = 8\\text{m}$，$AC = 6\\text{m}$",
        "m": "第（3）问先用勾股定理求斜边 $BC=10\\text{m}$，再用等面积法求斜边上的高 $AD=4.8\\text{m}$。",
        "at": [
          [
            3,
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle A=90^\\circ$"
          ]
        ]
      },
      {
        "q": "平行四边形 $PQMN$ 的工件，使 $MQ$ 在 $BC$ 上，$P$、$N$ 两点分别在 $AB$，$AC$ 上，且 $PN = 8\\text{m}$",
        "m": "平行四边形对边平行且相等，得 $PN\\parallel BC$ 且底 $QM=PN=8\\text{m}$，高就是 $PN$ 到 $BC$ 的垂线段 $ED$。",
        "at": [
          [
            4,
            "$\\because$ 四边形 $PQMN$ 是平行四边形"
          ]
        ]
      },
      {
        "goal": true,
        "q": "平行四边形 $PQMN$ 的面积",
        "m": "用底 $QM$ 乘高 $ED$ 算出面积。"
      }
    ],
    "idea": "三问的核心都是 $PN\\parallel BC$ 推出 $\\triangle APN\\sim\\triangle ABC$，用“对应高的比等于底边比”建立方程、二次函数，以及第（3）问里求平行四边形的高 $ED$。",
    "steps": [
      {
        "title": "（1）列相似比例式求正方形边长",
        "work": [
          "设正方形零件的边长为 $x\\text{m}$，则 $PN=PQ=x\\text{m}$",
          "$\\because$ 四边形 $PQMN$ 是正方形，点 $Q$、$M$ 在 $BC$ 上，$AD\\perp BC$",
          "$\\therefore PN\\parallel BC$，$AE\\perp PN$，且 $ED=PQ=x\\text{m}$（正方形对边平行，两条平行线间的距离处处相等），故 $AE=AD-ED=(8-x)\\text{m}$",
          "$\\because PN\\parallel BC$",
          "$\\therefore\\angle APN=\\angle B$，$\\angle ANP=\\angle C$（两直线平行，同位角相等）",
          "$\\therefore\\triangle APN\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{PN}{BC}=\\dfrac{AE}{AD}$（相似三角形对应高的比等于相似比）",
          "$\\dfrac{x}{12}=\\dfrac{8-x}{8}$（代入 $BC=12$，$AD=8$）",
          "$8x=12(8-x)$（交叉相乘）",
          "$8x=96-12x$（去括号）",
          "$20x=96$（移项、合并同类项）",
          "$x=4.8$（两边都除以 $20$）",
          "答：加工成的正方形零件的边长为 $4.8\\text{m}$"
        ],
        "why": "正方形的边长同时决定了相似三角形的底边 $PN$ 和下方减掉的高度 $ED$，所以用一个未知数 $x$ 就能列出一元一次方程。"
      },
      {
        "title": "（2）建立面积的二次函数，配方求最大值",
        "work": [
          "设矩形宽 $PQ=h\\text{m}$（$0<h<8$），则 $ED=h\\text{m}$，$AE=(8-h)\\text{m}$",
          "与第（1）问一样，由 $PN\\parallel BC$ 得 $\\triangle APN\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{PN}{BC}=\\dfrac{AE}{AD}$，即 $\\dfrac{PN}{12}=\\dfrac{8-h}{8}$",
          "$PN=\\dfrac{12(8-h)}{8}=\\dfrac{3}{2}(8-h)=12-\\dfrac{3}{2}h$",
          "设矩形的面积为 $S\\text{m}^2$，则 $S=PQ\\cdot PN=h\\left(12-\\dfrac{3}{2}h\\right)$",
          "$S=-\\dfrac{3}{2}h^2+12h$（去括号）",
          "$=-\\dfrac{3}{2}(h^2-8h)$（提取二次项系数 $-\\dfrac{3}{2}$）",
          "$=-\\dfrac{3}{2}(h^2-8h+16-16)$（括号内加 $16$ 再减 $16$ 配方）",
          "$=-\\dfrac{3}{2}(h-4)^2+24$",
          "$\\because -\\dfrac{3}{2}<0$，且 $h=4$ 满足 $0<4<8$",
          "$\\therefore$ 当 $h=4$ 时，$S$ 取得最大值 $24$",
          "答：这个矩形面积的最大值为 $24\\text{m}^2$"
        ],
        "why": "矩形长与宽不相等，设高为 $h$ 把长用 $h$ 表示后，面积就是关于 $h$ 的二次函数，配方即得最大值。"
      },
      {
        "title": "（3）求 $\\text{Rt}\\triangle ABC$ 的斜边 $BC$ 与斜边上的高 $AD$",
        "work": [
          "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle A=90^\\circ$，$AB=8\\text{m}$，$AC=6\\text{m}$",
          "$BC=\\sqrt{AB^2+AC^2}=\\sqrt{8^2+6^2}=\\sqrt{100}=10\\text{m}$（勾股定理）",
          "过点 $A$ 作 $AD\\perp BC$ 于点 $D$，交 $PN$ 于点 $E$（图中蓝色虚线 $AE$ 与红色虚线 $ED$）",
          "由三角形面积公式得 $\\dfrac{1}{2}AB\\cdot AC=\\dfrac{1}{2}BC\\cdot AD$",
          "$AD=\\dfrac{AB\\cdot AC}{BC}=\\dfrac{8\\times 6}{10}=4.8\\text{m}$"
        ],
        "why": "要套用前两问的相似模型，先得求出底边 $BC$ 和这条底边上的高 $AD$。"
      },
      {
        "title": "（3）用相似求平行四边形的高 $ED$ 并算面积",
        "work": [
          "$\\because$ 四边形 $PQMN$ 是平行四边形，$MQ$ 在 $BC$ 上",
          "$\\therefore PN\\parallel BC$，$QM=PN=8\\text{m}$（平行四边形对边平行且相等）",
          "由 $PN\\parallel BC$ 且 $AD\\perp BC$，得 $AE\\perp PN$，平行四边形 $PQMN$（图中橙色区域）的高就是垂线段 $ED$（图中红色虚线）",
          "由 $PN\\parallel BC$ 得 $\\triangle APN\\sim\\triangle ABC$（两直线平行得同位角相等，由两角分别相等证得；图中蓝色三角形）",
          "$\\therefore\\dfrac{AE}{AD}=\\dfrac{PN}{BC}$（相似三角形对应高的比等于相似比）",
          "$\\dfrac{AE}{4.8}=\\dfrac{8}{10}=\\dfrac{4}{5}$（代入 $AD=4.8$，$PN=8$，$BC=10$）",
          "$AE=4.8\\times\\dfrac{4}{5}=3.84\\text{m}$",
          "$\\therefore ED=AD-AE=4.8-3.84=0.96\\text{m}$",
          "$\\therefore S_{\\text{平行四边形}PQMN}=QM\\cdot ED=8\\times 0.96=7.68\\text{m}^2$",
          "答：平行四边形 $PQMN$ 的面积为 $7.68\\text{m}^2$"
        ],
        "why": "不管平行四边形 $PQMN$ 左右怎么倾斜，平行四边形 $PQMN$ 的高始终等于平行线 $PN$ 与 $BC$ 之间的距离 $ED$，所以面积完全确定。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "$\\therefore S_{\\text{平行四边形}PQMN}=QM\\cdot ED=8\\times 0.96=7.68\\text{m}^2$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 268.5\"><polygon points=\"269,45 89.8,179.4 369.8,179.4\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"89.8,179.4 72.3,213 352.3,213 369.8,179.4\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"269,45 45,213 395,213\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"89.8,179.4 72.3,213 352.3,213 369.8,179.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269\" y1=\"45\" x2=\"269\" y2=\"179.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269\" y1=\"179.4\" x2=\"269\" y2=\"213\" stroke=\"#e11d48\" stroke-width=\"2.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"261,51 267,59 275,53\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"269,171.4 261,171.4 261,179.4\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"269,205 277,205 277,213\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"269\" cy=\"45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265\" y=\"35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"45\" cy=\"213\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"29\" y=\"227\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"395\" cy=\"213\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"401\" y=\"227\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"89.8\" cy=\"179.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"72.8\" y=\"175.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"369.8\" cy=\"179.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.8\" y=\"175.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"72.3\" cy=\"213\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"68.3\" y=\"231\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"352.3\" cy=\"213\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"344.3\" y=\"231\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"269\" cy=\"213\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"265\" y=\"231\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"269\" cy=\"179.4\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"276\" y=\"173.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text></svg>",
        "caption": "第（3）问：作斜边上的高 $AD$ 交 $PN$ 于点 $E$，垂线段 $ED$ 就是平行四边形 $PQMN$ 的高",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "上三角形高 $AE$ 与相似三角形 $\\triangle APN$（浅蓝填充）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "平行四边形 $PQMN$ 的高 $ED=AD-AE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "加工出的平行四边形工件 $PQMN$"
          }
        ]
      }
    ],
    "check": "第（2）问最大面积规律检验：三角形内接矩形的最大面积总是原三角形面积的一半。原 $\\triangle ABC$ 面积为 $\\dfrac{1}{2}\\times 12\\times 8=48\\text{m}^2$，一半正好是 $24\\text{m}^2$，正确。",
    "pitfalls": [
      "第（2）问配方提取 $-\\dfrac{3}{2}$ 时，把 $-\\dfrac{3}{2}\\times(-16)$ 错算成 $-24$ 而不是 $+24$。",
      "第（3）问把平行四边形的斜边 $PQ$ 当成高，不知道从顶点 $A$ 作斜边 $BC$ 的高 $AD$ 来求两条平行线间的距离 $ED$。"
    ],
    "summary": "三角形内接正方形、矩形、平行四边形：统一用 $PN\\parallel BC$ 得 $\\triangle APN\\sim\\triangle ABC$，抓住“对应高的比等于底边比”。"
  },
  "25": {
    "answer": "（1）① $\\triangle ADM\\sim\\triangle CED$；② $2$；③ $AB = \\dfrac{3\\sqrt{10}}{4}$；（2）$\\dfrac{2\\sqrt{5}}{5}$",
    "knowledge": [
      {
        "name": "旋转的性质",
        "content": "旋转前后的两个图形全等，对应边相等、对应角相等。本题将 $\\triangle ABC$ 绕点 $C$ 旋转得到 $\\triangle EDC$，立刻得出 $AC=EC$、$AB=ED$、$BC=DC$、$\\angle EDC=\\angle B=90^\\circ$。"
      },
      {
        "name": "等腰三角形“三线合一”",
        "content": "等腰三角形底边上的高也是底边上的中线。若又是等腰直角三角形，斜边上的高还等于斜边的一半。"
      },
      {
        "name": "双直角三角形共用一条直角边列方程",
        "content": "两条斜边长度已知（或相等）时，在两个共直角边（或斜边相等）的直角三角形里分别用勾股定理表示同一条边，就能列出方程求出未知线段。"
      }
    ],
    "keys": [
      {
        "q": "将 $\\triangle ABC$ 绕点 $C$ 顺时针旋转 $\\alpha$（$0^{\\circ} < \\alpha < 90^{\\circ}$）得到 $\\triangle EDC$",
        "m": "旋转得 $\\triangle ABC\\cong\\triangle EDC$，所以 $AC=EC$、$AB=ED$、$\\angle CDE=\\angle B=90^\\circ$。",
        "at": [
          [
            1,
            "由旋转的性质得 $\\triangle ABC\\cong\\triangle EDC$"
          ],
          [
            3,
            "$CE=AC=3$，$AB=DE$"
          ],
          [
            5,
            "由旋转得 $AC=EC$，$AB=ED$"
          ]
        ]
      },
      {
        "q": "$AD = AE$",
        "m": "$\\triangle ADE$ 是等腰三角形，配合 $AM\\perp DE$ 推出 $M$ 是 $DE$ 的中点；第（2）问配合 $\\angle DAE=90^\\circ$ 推出等腰直角三角形。",
        "at": [
          [
            2,
            "$\\because AD=AE$，$AM\\perp DE$"
          ],
          [
            4,
            "$\\because AD=AE$"
          ]
        ]
      },
      {
        "q": "$AD \\parallel CE$",
        "m": "平行线带来内错角相等，既用于①证 $\\triangle ADM\\sim\\triangle CED$，又用于②证“8”字形 $\\triangle ADF\\sim\\triangle CEF$。",
        "at": [
          [
            1,
            "$\\because AD\\parallel CE$"
          ],
          [
            2,
            "$\\because AD\\parallel CE$"
          ]
        ]
      },
      {
        "q": "$AC = 3$",
        "m": "推出 $CE=3$、$AD=\\dfrac{3}{2}$，并把 $AC$ 按 $1:2$ 分成 $AF=1$、$CF=2$。",
        "at": [
          [
            3,
            "$\\because AC=3$"
          ]
        ]
      },
      {
        "q": "$\\angle DAE = 90^{\\circ}$",
        "m": "第（2）问的关键：作 $AM\\perp DE$ 和 $AH\\perp CD$ 延长线，构造出正方形 $AMDH$，把 $AC^2=EC^2$ 写成勾股方程。",
        "at": [
          [
            4,
            "$\\angle DAE=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $\\frac{AB}{AC}$ 的值",
        "m": "转化为求 $\\dfrac{ED}{EC}$，求出 $CD$ 与 $ED$ 的数量关系即可。"
      }
    ],
    "idea": "第（1）问：①用直角和平行线内错角证相似；②由三线合一得 $DM=\\dfrac{1}{2}ED$，先由①算出 $CE:AD=2$，再用“8”字形相似传给 $EF:DF$；③在 $\\text{Rt}\\triangle AMD$ 与 $\\text{Rt}\\triangle AMF$ 中用公共边 $AM^2$ 列勾股方程求 $DE$。第（2）问作 $AM\\perp DE$ 与 $AH\\perp CD$ 延长线构造正方形 $AMDH$，用 $AC^2=EC^2$ 算出 $CD=\\dfrac{1}{2}ED$，进而求出 $\\dfrac{AB}{AC}$。",
    "steps": [
      {
        "title": "（1）① 证明 $\\triangle ADM\\sim\\triangle CED$",
        "work": [
          "由旋转的性质得 $\\triangle ABC\\cong\\triangle EDC$",
          "$\\therefore\\angle CDE=\\angle B=90^\\circ$（全等三角形的对应角相等）",
          "$\\because AM\\perp DE$，垂足为 $M$",
          "$\\therefore\\angle AMD=90^\\circ=\\angle CDE$（垂直的定义与等量代换）",
          "$\\because AD\\parallel CE$（图中红色平行线段）",
          "$\\therefore\\angle ADM=\\angle CED$（两直线平行，内错角相等，图中绿色角）",
          "$\\therefore\\triangle ADM\\sim\\triangle CED$（两角分别相等的两个三角形相似，图中蓝色三角形与 $\\triangle CED$）"
        ],
        "why": "题目要求证两个直角三角形相似，已经有直角相等，只需借助 $AD\\parallel CE$ 找一组内错角。"
      },
      {
        "title": "（1）② 求 $\\dfrac{EF}{DF}$ 的值",
        "work": [
          "$\\because AD=AE$，$AM\\perp DE$",
          "$\\therefore DM=EM=\\dfrac{1}{2}ED$（等腰三角形底边上的高也是底边上的中线，图中红色刻度）",
          "$\\because\\triangle ADM\\sim\\triangle CED$（第（1）①问已证）",
          "$\\therefore\\dfrac{AD}{CE}=\\dfrac{DM}{ED}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
          "$\\therefore\\dfrac{CE}{AD}=2$",
          "$\\because AD\\parallel CE$",
          "$\\therefore\\angle DAF=\\angle ECF$，$\\angle ADF=\\angle CEF$（两直线平行，内错角相等）",
          "$\\therefore\\triangle ADF\\sim\\triangle CEF$（两角分别相等的两个三角形相似，图中橙色为 $\\triangle CEF$）",
          "$\\therefore\\dfrac{EF}{DF}=\\dfrac{CE}{AD}=2$（相似三角形的对应边成比例）"
        ],
        "why": "$EF$ 和 $DF$ 在 $AD\\parallel CE$ 夹出的“8”字形相似里，$EF:DF$ 等于 $CE:AD$，而 $CE:AD$ 刚好可以由①的相似和 $M$ 是中点算出来。"
      },
      {
        "title": "（1）③ 由 $AC=3$ 求 $AB$ 的值",
        "work": [
          "$\\because AC=3$，由旋转得 $CE=AC=3$，$AB=DE$",
          "由第（1）②问 $\\dfrac{AD}{CE}=\\dfrac{1}{2}$，得 $AD=\\dfrac{1}{2}CE=\\dfrac{3}{2}$",
          "由 $\\triangle ADF\\sim\\triangle CEF$ 得 $\\dfrac{AF}{CF}=\\dfrac{AD}{CE}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
          "$\\because AF+CF=AC=3$",
          "$\\therefore AF=\\dfrac{1}{3}AC=1$，$CF=2$",
          "设 $DF=k$（$k>0$），由 $\\dfrac{EF}{DF}=2$ 得 $EF=2k$，故 $DE=DF+EF=3k$",
          "$\\because M$ 是 $DE$ 中点，$\\therefore DM=\\dfrac{1}{2}DE=\\dfrac{3}{2}k$",
          "$\\because DF=k<\\dfrac{3}{2}k=DM$，点 $F$ 在线段 $DM$ 上，$\\therefore FM=DM-DF=\\dfrac{3}{2}k-k=\\dfrac{1}{2}k$",
          "在 $\\text{Rt}\\triangle AMD$ 中，$AM^2=AD^2-DM^2=\\left(\\dfrac{3}{2}\\right)^2-\\left(\\dfrac{3}{2}k\\right)^2=\\dfrac{9}{4}-\\dfrac{9}{4}k^2$（勾股定理）",
          "在 $\\text{Rt}\\triangle AMF$ 中，$AM^2=AF^2-FM^2=1^2-\\left(\\dfrac{1}{2}k\\right)^2=1-\\dfrac{1}{4}k^2$（勾股定理）",
          "$\\therefore\\dfrac{9}{4}-\\dfrac{9}{4}k^2=1-\\dfrac{1}{4}k^2$",
          "$\\dfrac{9}{4}-1=\\dfrac{9}{4}k^2-\\dfrac{1}{4}k^2$（移项）",
          "$\\dfrac{5}{4}=2k^2$（合并同类项）",
          "$k^2=\\dfrac{5}{8}$（两边都除以 $2$）",
          "$k=\\dfrac{\\sqrt{5}}{\\sqrt{8}}=\\dfrac{\\sqrt{5}}{2\\sqrt{2}}=\\dfrac{\\sqrt{10}}{4}$（$k>0$，分母有理化）",
          "$\\therefore AB=DE=3k=\\dfrac{3\\sqrt{10}}{4}$"
        ],
        "why": "$\\text{Rt}\\triangle AMD$ 和 $\\text{Rt}\\triangle AMF$ 共用直角边 $AM$，且两条斜边 $AD=\\dfrac{3}{2}$、$AF=1$ 都已知，另两条直角边都能用 $k$ 表示，联立就能求出 $k$。"
      },
      {
        "title": "（2）作垂线构造正方形 $AMDH$",
        "work": [
          "见图解 2：过点 $A$ 作 $AM\\perp DE$ 于点 $M$，延长 $CD$ 并过点 $A$ 作 $AH\\perp CD$ 的延长线于点 $H$（图中三条红色虚线）",
          "$\\because\\angle CDE=90^\\circ$，点 $H$ 在 $CD$ 的延长线上",
          "$\\therefore\\angle MDH=180^\\circ-90^\\circ=90^\\circ$（邻补角互补）",
          "又 $\\angle AMD=90^\\circ$，$\\angle AHD=90^\\circ$",
          "$\\therefore$ 四边形 $AMDH$ 是矩形（有三个角是直角的四边形是矩形）",
          "$\\because AD=AE$，$\\angle DAE=90^\\circ$，$AM\\perp DE$",
          "$\\therefore DM=EM=\\dfrac{1}{2}DE$，$\\angle ADM=45^\\circ$，$\\angle DAM=90^\\circ-45^\\circ=45^\\circ$（等腰直角三角形的性质）",
          "$\\therefore AM=DM$（等角对等边）",
          "$\\therefore$ 矩形 $AMDH$ 是正方形（有一组邻边相等的矩形是正方形，图中橙色正方形）"
        ],
        "why": "仿照第（1）问作 $AM\\perp DE$，发现 $AM\\perp DE$ 且 $CD\\perp DE$，再向 $CD$ 延长线作垂线 $AH$ 就把零散的直角拼成了正方形 $AMDH$。"
      },
      {
        "title": "（2）用 $AC^2=EC^2$ 求 $CD$ 与 $ED$ 的关系，再算 $\\dfrac{AB}{AC}$",
        "work": [
          "设正方形 $AMDH$ 的边长为 $a$（$a>0$），即 $AH=DH=AM=DM=a$，则 $DE=2DM=2a$",
          "设 $CD=b$（$b>0$），则 $CH=CD+DH=b+a$",
          "在 $\\text{Rt}\\triangle AHC$ 中，$AC^2=AH^2+CH^2=a^2+(a+b)^2$（勾股定理）",
          "在 $\\text{Rt}\\triangle EDC$ 中，$EC^2=ED^2+CD^2=(2a)^2+b^2=4a^2+b^2$（勾股定理）",
          "由旋转得 $AC=EC$，$AB=ED$（图中蓝色双刻度标出 $AC=EC$）",
          "$\\therefore AC^2=EC^2$",
          "$a^2+(a+b)^2=4a^2+b^2$",
          "$a^2+a^2+2ab+b^2=4a^2+b^2$（展开完全平方式）",
          "$2ab=2a^2$（两边同时减去 $2a^2+b^2$）",
          "$b=a$（因为 $a>0$，两边都除以 $2a$）",
          "$\\therefore EC=\\sqrt{ED^2+CD^2}=\\sqrt{(2a)^2+a^2}=\\sqrt{5a^2}=\\sqrt{5}a$（勾股定理）",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{ED}{EC}=\\dfrac{2a}{\\sqrt{5}a}=\\dfrac{2}{\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{5}$"
        ],
        "why": "通过正方形 $AMDH$ 把斜线段 $AC$ 放进了 $\\text{Rt}\\triangle AHC$ 里，再利用旋转给的 $AC=EC$ 列方程，平方项 $b^2$ 自动消掉，直接得出 $b=a$。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "$\\therefore\\dfrac{AB}{AC}=\\dfrac{ED}{EC}=\\dfrac{2a}{\\sqrt{5}a}=\\dfrac{2}{\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{5}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 515.82\"><polygon points=\"80.24,145.09 109.13,331.59 181.36,201.04\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"311.38,443.49 253.6,70.49 157.29,244.55\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"80.24,145.09 80.24,443.49 311.38,443.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"253.6,70.49 109.13,331.59 311.38,443.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"80.24\" y1=\"145.09\" x2=\"253.6\" y2=\"70.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"80.24\" y1=\"145.09\" x2=\"181.36\" y2=\"201.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"80.24\" y1=\"145.09\" x2=\"109.13\" y2=\"331.59\" stroke=\"#e11d48\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"311.38\" y1=\"443.49\" x2=\"253.6\" y2=\"70.49\" stroke=\"#e11d48\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.87\" y1=\"263.89\" x2=\"149.62\" y2=\"268.73\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"221.86\" y1=\"138.18\" x2=\"213.11\" y2=\"133.34\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"80.24,434.49 89.24,434.49 89.24,443.49\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"113.49,323.71 121.36,328.07 117.01,335.95\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"173.49,196.68 169.13,204.56 177.01,208.91\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M105.76,309.85 A22,22 0 0,1 119.78,312.34\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M256.96,92.23 A22,22 0 0,1 242.95,89.74\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"80.24\" cy=\"145.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"63.24\" y=\"147.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"80.24\" cy=\"443.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"64.24\" y=\"455.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"311.38\" cy=\"443.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"317.38\" y=\"455.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"109.13\" cy=\"331.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"94.13\" y=\"345.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"253.6\" cy=\"70.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"258.6\" y=\"64.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"181.36\" cy=\"201.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.36\" y=\"207.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"157.29\" cy=\"244.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"140.29\" y=\"248.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "第（1）问：由 $AD\\parallel CE$ 得 $\\triangle ADM\\sim\\triangle CED$ 与 $\\triangle ADF\\sim\\triangle CEF$，再在 $\\text{Rt}\\triangle AMD$ 与 $\\text{Rt}\\triangle AMF$ 中共用 $AM$ 求解",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "平行线段 $AD\\parallel CE$ 及中点等长标记 $DM=EM$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ADM$（与 $\\triangle CED$ 相似）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle CEF$（与 $\\triangle ADF$ 相似，对应边比 $2:1$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "平行线内错角 $\\angle ADM=\\angle CED$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\"><polygon points=\"150.9,89.52 249.1,163.17 175.45,261.38 77.24,187.72\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"150.9,89.52 150.9,335.03 273.66,335.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"322.76,64.97 175.45,261.38 273.66,335.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.9\" y1=\"89.52\" x2=\"175.45\" y2=\"261.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.9\" y1=\"89.52\" x2=\"322.76\" y2=\"64.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.9\" y1=\"89.52\" x2=\"249.1\" y2=\"163.17\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.45\" y1=\"261.38\" x2=\"77.24\" y2=\"187.72\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.9\" y1=\"89.52\" x2=\"77.24\" y2=\"187.72\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"230.79\" y1=\"260.49\" x2=\"239.74\" y2=\"256.02\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"229.01\" y1=\"256.92\" x2=\"237.95\" y2=\"252.44\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"284.09\" y1=\"249.69\" x2=\"293.93\" y2=\"251.47\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"284.81\" y1=\"245.75\" x2=\"294.65\" y2=\"247.54\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><polyline points=\"150.9,326.03 159.9,326.03 159.9,335.03\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"152.17,98.43 161.08,97.15 159.81,88.24\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"180.85,254.18 188.05,259.58 182.65,266.78\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"242.7,158.37 237.9,164.77 244.3,169.57\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"82.04,181.32 88.44,186.12 83.64,192.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"150.9\" cy=\"89.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.9\" y=\"83.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"150.9\" cy=\"335.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.9\" y=\"347.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"273.66\" cy=\"335.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"279.66\" y=\"347.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"175.45\" cy=\"261.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166.45\" y=\"278.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"322.76\" cy=\"64.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"328.76\" y=\"60.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"249.1\" cy=\"163.17\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"257.1\" y=\"171.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"77.24\" cy=\"187.72\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"59.24\" y=\"191.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "第（2）问：作 $AM\\perp DE$ 与 $AH\\perp CD$ 延长线构造正方形 $AMDH$，在 $\\text{Rt}\\triangle AHC$ 与 $\\text{Rt}\\triangle EDC$ 中利用 $AC=EC$ 列方程",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $AM\\perp DE$、延长 $CD$ 并作 $AH\\perp CD$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "正方形 $AMDH$（四边长均为 $a$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "旋转所得的等长线段 $AC=EC$"
          }
        ]
      }
    ],
    "check": "第（1）③问检验：算出 $AB=DE=\\dfrac{3\\sqrt{10}}{4}$，由 $\\text{Rt}\\triangle AMD$ 得 $AM=\\sqrt{\\dfrac{9}{4}-\\dfrac{45}{32}}=\\sqrt{\\dfrac{27}{32}}=\\dfrac{3\\sqrt{6}}{8}$，由相似比 $1:2$ 得 $CD=2AM=\\dfrac{3\\sqrt{6}}{4}$。验证 $DE^2+CD^2=\\dfrac{90}{16}+\\dfrac{54}{16}=\\dfrac{144}{16}=9=CE^2$，完全吻合。",
    "pitfalls": [
      "第（1）③问求 $FM$ 时忘记 $F$ 在 $D$、$M$ 之间，把 $FM$ 错算成 $DM+DF$。",
      "第（2）问想不到把斜边 $AC$ 放入直角三角形中，借助第（1）问已经提示的 $AM\\perp DE$ 再补一条垂线就能构成正方形 $AMDH$。"
    ],
    "summary": "旋转综合压轴题：先标出旋转的全等边角，第（2）问常沿用第（1）问的辅助线思路（作高 $AM\\perp DE$）再补垂线构造矩形或正方形，借 $AC=EC$ 列勾股方程。"
  }
}
};
