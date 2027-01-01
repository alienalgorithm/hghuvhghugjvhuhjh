/* 2025年9月济南市市中区育英教育集团九年级上学期开学测试数学试题 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yuying-sep-2025"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "成比例线段与比例的基本性质",
          "content": "四条线段 $a$，$b$，$c$，$d$ 按给定顺序成比例，是指 $a$ 与 $b$ 的比等于 $c$ 与 $d$ 的比，即 $\\dfrac{a}{b}=\\dfrac{c}{d}$，等价于 $ad=bc$；若题目未限定顺序、只问四条线段能否组成比例线段，可以把四个数从小到大排好，看“最小乘最大”与“中间两数相乘”是否相等。"
        }
      ],
      "keys": [
        {
          "q": "四条线段 $a, b, c, d$",
          "m": "要检验四个数能不能配成 $\\dfrac{a}{b}=\\dfrac{c}{d}$，也就是看 $ad$ 和 $bc$ 相不相等。",
          "at": [
            [
              1,
              "分别算出 $ad$ 和 $bc$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "成比例线段",
          "m": "找出满足 $\\dfrac{a}{b}=\\dfrac{c}{d}$（即 $ad=bc$）的那一组。"
        }
      ],
      "idea": "逐项计算外项之积 $ad$ 与内项之积 $bc$，看哪一项相等。",
      "steps": [
        {
          "title": "逐项比较 $ad$ 与 $bc$",
          "work": [
            "分别算出 $ad$ 和 $bc$，看两个乘积是否相等",
            "A 项：$ad=4\\times10=40$，$bc=6\\times5=30$，$40\\ne30$，不成比例",
            "B 项：$ad=1\\times4=4$，$bc=2\\times3=6$，$4\\ne6$，不成比例",
            "C 项：$ad=\\sqrt{2}\\times\\sqrt{3}=\\sqrt{6}$，$bc=3\\times2=6$，$\\sqrt{6}\\ne6$，不成比例",
            "D 项：$ad=2\\times\\sqrt{15}=2\\sqrt{15}$，$bc=\\sqrt{5}\\times2\\sqrt{3}=2\\sqrt{15}$，所以 $ad=bc$，即 $\\dfrac{a}{b}=\\dfrac{c}{d}$，成比例"
          ],
          "why": "直接比较带根号的分数容易出错，改成算 $ad$ 和 $bc$ 两个乘积更不容易算错。"
        }
      ],
      "end": [
        1,
        "即 $\\dfrac{a}{b}=\\dfrac{c}{d}$，成比例"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "无论按原顺序算 $4\\times10=40$、$6\\times5=30$，还是从小到大排成 $4,5,6,10$ 算 $4\\times10=40$、$5\\times6=30$，乘积都不相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把四个数看成等差关系（相邻都差 $1$）容易误选，但成比例看的是比值相等，$1\\times4=4$ 不等于 $2\\times3=6$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "容易把 $\\sqrt{2}\\times\\sqrt{3}=\\sqrt{6}$ 和 $2\\times3=6$ 混成同一个数，其实 $\\sqrt{6}\\ne6$；从小到大排成 $\\sqrt{2},\\sqrt{3},2,3$，首尾积 $3\\sqrt{2}$ 也不等于中间积 $2\\sqrt{3}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$\\dfrac{2}{\\sqrt{5}}$ 与 $\\dfrac{2\\sqrt{3}}{\\sqrt{15}}=\\dfrac{2\\sqrt{3}}{\\sqrt{3}\\times\\sqrt{5}}=\\dfrac{2}{\\sqrt{5}}$ 相等，四条线段成比例。"
        }
      ],
      "pitfalls": [
        "把“相邻两数差相等”（如 B 项 $1,2,3,4$）当成成比例，成比例要求的是商相等，不是差相等。",
        "算 C 项时把 $\\sqrt{2}\\times\\sqrt{3}$ 错算成 $6$，忘记保留根号。"
      ],
      "summary": "判断四条线段是否成比例，用 $ad=bc$ 验证；带二次根式时把根号里的数相乘并化简再比较。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "比例的基本性质与合比性质",
          "content": "如果 $ac=bd$ 且 $a,b,c,d$ 都不为 $0$，两边同时除以 $cd$ 可得 $\\dfrac{a}{d}=\\dfrac{b}{c}$；再在等式两边同时加 $1$，可得 $\\dfrac{a+d}{d}=\\dfrac{b+c}{c}$。把乘积式改写成比例式并变形时用。"
        }
      ],
      "keys": [
        {
          "q": "$ac=bd\\ (ac\\ne 0)$",
          "m": "$ac\\ne0$ 说明 $a,b,c,d$ 四个数都不为 $0$，可以放心作分母，且能化成 $\\dfrac{a}{d}=\\dfrac{b}{c}$ 或 $\\dfrac{a}{b}=\\dfrac{d}{c}$。",
          "at": [
            [
              1,
              "$\\because ac=bd$ 且 $ac\\ne0$"
            ],
            [
              1,
              "$\\therefore\\dfrac{a}{d}=\\dfrac{b}{c}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "一定成立",
          "m": "不管取哪组满足 $ac=bd$ 的非零数都必须成立，只要能举出一个反例就不成立。"
        }
      ],
      "idea": "先把 $ac=bd$ 化成比例式 $\\dfrac{a}{d}=\\dfrac{b}{c}$，再两边同时加 $1$ 得到 C 项，其余选项用具体数字验证即可排除。",
      "steps": [
        {
          "title": "由乘积式化出比例式",
          "work": [
            "$\\because ac=bd$ 且 $ac\\ne0$",
            "$\\therefore a,b,c,d$ 均不为 $0$（乘积不为 $0$，每个因数都不为 $0$）",
            "$\\therefore\\dfrac{a}{d}=\\dfrac{b}{c}$（等式两边同时除以 $cd$）"
          ],
          "why": "观察 C 项的分母分别是 $d$ 和 $c$，所以先把已知等式变成分母为 $d$ 和 $c$ 的比例式。"
        },
        {
          "title": "两边同时加 $1$ 化出 C 项",
          "work": [
            "$\\dfrac{a}{d}+1=\\dfrac{b}{c}+1$（等式两边同时加 $1$）",
            "$\\dfrac{a+d}{d}=\\dfrac{b+c}{c}$（分别把 $1$ 写成 $\\dfrac{d}{d}$ 和 $\\dfrac{c}{c}$ 后通分）",
            "$\\therefore\\dfrac{a+d}{d}=\\dfrac{c+b}{c}$（加法交换律）"
          ],
          "why": "分子出现“原分子加分母”的形式，用两边同时加 $1$ 就能一步到位。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\dfrac{a+d}{d}=\\dfrac{c+b}{c}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "交叉相乘得 $ad=bc$，把原等式里的 $a$、$c$ 拆开了；取 $a=1,c=6,b=2,d=3$，左边 $\\dfrac{1}{2}$ 不等于右边 $\\dfrac{6}{3}=2$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "左边约去 $\\dfrac{a}{d}$ 后等价于 $\\dfrac{b}{c}=1$，即 $b=c$，并不一定成立；取 $a=1,c=6,b=2,d=3$，左边为 $\\dfrac{1}{9}$，右边为 $\\dfrac{1}{3}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\dfrac{a}{d}=\\dfrac{b}{c}$ 两边加 $1$ 恒成立。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "由 $ac=bd$ 得 $\\dfrac{a}{b}=\\dfrac{d}{c}$，两边平方应得 $\\dfrac{a^2}{b^2}=\\dfrac{d^2}{c^2}$，右式漏掉了平方；取 $a=1,c=6,b=2,d=3$，左边为 $\\dfrac{1}{4}$，右边为 $\\dfrac{1}{2}$。"
        }
      ],
      "check": "取 $a=1,c=6,b=2,d=3$（满足 $ac=bd=6$）代入 C 项：左边 $\\dfrac{1+3}{3}=\\dfrac{4}{3}$，右边 $\\dfrac{6+2}{6}=\\dfrac{8}{6}=\\dfrac{4}{3}$，两边相等。",
      "pitfalls": [
        "把 $ac=bd$ 误记成 $\\dfrac{a}{b}=\\dfrac{c}{d}$，错选 A。记法：$a$ 和 $c$ 在乘积里相乘，写成比例式时必须站在对角线上。"
      ],
      "summary": "把 $ac=bd$ 化比例式时，相乘的两个字母必须放在对角位置；不确定的选项可以代入 $a=1,c=6,b=2,d=3$ 检验。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "比例尺与长度单位换算",
          "content": "比例尺等于图上距离与实际距离的比，即 $\\text{比例尺}=\\dfrac{\\text{图上距离}}{\\text{实际距离}}$，列式时分子、分母的单位必须统一。换算公式：$1\\text{ m}=100\\text{ cm}$，$1\\text{ km}=1000\\text{ m}=100000\\text{ cm}$。"
        }
      ],
      "keys": [
        {
          "q": "$1:500000$",
          "m": "图上 $1\\text{ cm}$ 相当于实际 $500000\\text{ cm}$，也就是 $5\\text{ km}$。",
          "at": [
            [
              1,
              "已知比例尺为 $1:500000$"
            ]
          ]
        },
        {
          "q": "$11.7\\text{cm}$",
          "m": "$11.7\\text{ cm}$ 是图上距离，单位是厘米，算出实际厘米数后再换算成千米。",
          "at": [
            [
              1,
              "图上距离为 $11.7\\text{ cm}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "实际长度",
          "m": "选项单位都是 $\\text{km}$，最后要把厘米换算成千米。"
        }
      ],
      "idea": "先用比例尺算出实际长度的厘米数，再除以 $100000$ 换算成千米。",
      "steps": [
        {
          "title": "由比例尺算实际厘米数",
          "work": [
            "已知比例尺为 $1:500000$，图上距离为 $11.7\\text{ cm}$",
            "设两地的实际长度为 $x\\text{ cm}$",
            "$\\dfrac{11.7}{x}=\\dfrac{1}{500000}$（比例尺等于图上距离除以实际距离）",
            "$x=11.7\\times500000=5850000$（交叉相乘）"
          ],
          "why": "图上距离的单位是厘米，先设实际长度也为厘米，单位统一才能直接列比例。"
        },
        {
          "title": "把厘米换算成千米",
          "work": [
            "$\\because 1\\text{ km}=1000\\text{ m}$，$1\\text{ m}=100\\text{ cm}$",
            "$\\therefore 5850000\\text{ cm}=58500\\text{ m}=58.5\\text{ km}$（先除以 $100$ 化成米，再除以 $1000$ 化成千米）"
          ],
          "why": "四个选项的数字都是 $585$ 的小数点移动，关键在于厘米换千米要除以 $100000$（小数点左移 $5$ 位）。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore 5850000\\text{ cm}=58500\\text{ m}=58.5\\text{ km}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $5850000\\text{ cm}$ 除以了 $10000000$（多去了两个 $0$），缩小了 $100$ 倍。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $1\\text{ km}$ 错记成 $1000000\\text{ cm}$（多去了一个 $0$），把 $5850000$ 除以了 $1000000$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$11.7\\times500000=5850000$（$\\text{cm}$），换算得 $58500\\text{ m}=58.5\\text{ km}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $1\\text{ km}$ 错记成 $10000\\text{ cm}$（少去了一个 $0$），把 $5850000$ 除以了 $10000$。"
        }
      ],
      "check": "先把比例尺换算：图上 $1\\text{ cm}$ 表示实际 $500000\\text{ cm}=5000\\text{ m}=5\\text{ km}$，图上 $11.7\\text{ cm}$ 对应的实际长度是 $11.7\\times5=58.5$（$\\text{km}$），一致。",
      "pitfalls": [
        "厘米换千米时数错 $0$ 的个数。记住 $1\\text{ km}=1000\\text{ m}=100000\\text{ cm}$，小数点向左移动 $5$ 位。"
      ],
      "summary": "比例尺求实际距离，先统一单位乘比例尺分母，再把厘米的小数点左移 $5$ 位化成千米。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例；同时截得的小三角形与原三角形相似，所以平行边之比等于“小三角形的边比大三角形的整条边”，不等于“上段比下段”。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "能推出 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$，且 $\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$EF\\parallel AB$",
          "m": "截两边 $CA$ 和 $CB$，直接推出 $\\dfrac{AE}{EC}=\\dfrac{BF}{FC}$，且 $\\dfrac{EF}{AB}=\\dfrac{CE}{CA}$。",
          "at": [
            [
              1,
              "$\\because EF\\parallel AB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列比例式正确的是",
          "m": "逐项核对左边和右边的两条线段是不是同一组对应线段。"
        }
      ],
      "idea": "由 $EF\\parallel AB$ 直接写出对应的线段比例，即可确认 C 项正确，再结合 $DE\\parallel BC$ 逐一核对 A、B、D 项。",
      "steps": [
        {
          "title": "用两条平行线写出正确的比例式",
          "work": [
            "$\\because EF\\parallel AB$，点 $E$ 在 $AC$ 上，点 $F$ 在 $BC$ 上",
            "$\\therefore\\dfrac{AE}{EC}=\\dfrac{BF}{FC}$（平行于三角形一边的直线截其他两边，所得对应线段成比例）",
            "$\\because DE\\parallel BC$",
            "$\\therefore\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$（由 $\\triangle ADE\\sim\\triangle ABC$ 得对应边成比例）",
            "又由 $EF\\parallel AB$ 得 $\\triangle CEF\\sim\\triangle CAB$，所以 $\\dfrac{EF}{AB}=\\dfrac{CE}{CA}=\\dfrac{CF}{CB}$"
          ],
          "why": "先把两组平行线对应的标准比例式全部列清，再对照四个选项就能一眼找出哪项正确。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\dfrac{AE}{EC}=\\dfrac{BF}{FC}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把整条边 $AB$ 错写成了下段 $DB$。$\\dfrac{DE}{BC}$ 应等于 $\\dfrac{AD}{AB}$，不等于 $\\dfrac{AD}{DB}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "四边形 $BDEF$ 是平行四边形，所以 $BF=DE$、$EF=DB$；左边 $\\dfrac{BF}{BC}=\\dfrac{AD}{AB}$，右边 $\\dfrac{EF}{AD}=\\dfrac{DB}{AD}$，例如当 $AD:DB=1:2$ 时，左边是 $\\dfrac{1}{3}$，右边是 $2$，不相等。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $EF\\parallel AB$ 截 $AC$、$BC$ 两边直接得到 $\\dfrac{AE}{EC}=\\dfrac{BF}{FC}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "左边 $\\dfrac{EF}{AB}=\\dfrac{CE}{AC}$，右边 $\\dfrac{DE}{BC}=\\dfrac{AE}{AC}$，只有当 $E$ 是 $AC$ 中点时才相等，一般情况不相等。"
        }
      ],
      "pitfalls": [
        "见到 $DE\\parallel BC$ 就误写 $\\dfrac{AD}{DB}=\\dfrac{DE}{BC}$ 而错选 A。涉及平行底边 $DE$ 和 $BC$ 时，必须用小三角形的边比大三角形的整条边。"
      ],
      "summary": "平行线截三角形两边时，两边分段之比用“上比下”，平行底边之比必须用“上比全”。"
    },
    "5": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等。题目给出平行四边形时，先由对边平行找相似三角形，再用对边相等把边的比传递到同一条直线上。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "由平行线得到两组内错角相等，即可判定“X 型”相似三角形，进而由对应边成比例求线段的比。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "得到 $AB\\parallel CD$ 且 $AB=CD$，这是下面两对“X 型”相似的依据。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              2,
              "$\\because CD=AB$"
            ]
          ]
        },
        {
          "q": "$AF=2FD$",
          "m": "推出 $\\dfrac{DF}{AF}=\\dfrac{1}{2}$，能求出延长出来的 $DG$ 占 $AB$ 的几分之几。",
          "at": [
            [
              1,
              "$\\because AF=2FD$"
            ]
          ]
        },
        {
          "q": "点 $E$ 是对角线 $AC$ 与线段 $BF$ 的交点",
          "src": "题图",
          "m": "$BE$ 和 $EG$ 正好是 $\\triangle ABE$ 与 $\\triangle CGE$ 的一对对应边。",
          "at": [
            [
              3,
              "$\\therefore\\triangle ABE\\sim\\triangle CGE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{BE}{EG}$ 的值",
          "m": "把 $\\dfrac{BE}{EG}$ 转化成 $\\dfrac{AB}{CG}$ 来算。"
        }
      ],
      "idea": "先用 $\\triangle ABF\\sim\\triangle DGF$ 求出 $DG$ 是 $AB$ 的一半，算出 $CG$ 与 $AB$ 的关系，再用 $\\triangle ABE\\sim\\triangle CGE$ 求 $\\dfrac{BE}{EG}$。",
      "steps": [
        {
          "title": "证明 $\\triangle ABF\\sim\\triangle DGF$，求 $DG$ 与 $AB$ 的关系",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AB\\parallel CD$，$AB=CD$（平行四边形的对边平行且相等）",
            "$\\because$ 点 $G$ 在 $CD$ 的延长线上",
            "$\\therefore AB\\parallel DG$",
            "$\\therefore\\angle BAF=\\angle GDF$（两直线平行，内错角相等）",
            "$\\because\\angle AFB=\\angle DFG$（对顶角相等）",
            "$\\therefore\\triangle ABF\\sim\\triangle DGF$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DG}{AB}=\\dfrac{DF}{AF}$（相似三角形的对应边成比例）",
            "$\\because AF=2FD$",
            "$\\therefore\\dfrac{DG}{AB}=\\dfrac{1}{2}$，即 $DG=\\dfrac{1}{2}AB$"
          ],
          "why": "$AF=2FD$ 在 $\\triangle ABF$ 和 $\\triangle DGF$ 里，先利用这对“X 型”相似把比例传到边 $DG$ 和 $AB$ 上。"
        },
        {
          "title": "用 $AB$ 表示 $CG$",
          "work": [
            "$\\because CD=AB$，点 $D$ 在线段 $CG$ 上",
            "$\\therefore CG=CD+DG=AB+\\dfrac{1}{2}AB=\\dfrac{3}{2}AB$"
          ],
          "why": "下一步要用到 $\\triangle CGE$ 的边 $CG$，先把 $CG$ 和 $AB$ 统一成同一个字母的倍数。"
        },
        {
          "title": "证明 $\\triangle ABE\\sim\\triangle CGE$，求 $\\dfrac{BE}{EG}$",
          "work": [
            "$\\because AB\\parallel CG$",
            "$\\therefore\\angle BAE=\\angle GCE$，$\\angle ABE=\\angle CGE$（两直线平行，内错角相等）",
            "$\\therefore\\triangle ABE\\sim\\triangle CGE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BE}{EG}=\\dfrac{AB}{CG}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{BE}{EG}=\\dfrac{AB}{\\frac{3}{2}AB}=\\dfrac{2}{3}$"
          ],
          "why": "$BE$ 和 $EG$ 分别在 $\\triangle ABE$ 与 $\\triangle CGE$ 中，且 $AB\\parallel CG$，用这对“X 型”相似就能直接求出比值。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore\\dfrac{BE}{EG}=\\dfrac{AB}{\\frac{3}{2}AB}=\\dfrac{2}{3}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$\\dfrac{1}{2}$ 是 $\\dfrac{DG}{AB}$ 和 $\\dfrac{FG}{BF}$ 的值，不是 $\\dfrac{BE}{EG}$ 的值。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{1}{3}$ 是 $\\dfrac{FD}{AD}$ 和 $\\dfrac{FG}{BG}$ 的值，漏掉了 $EF$ 这一段。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\triangle ABE\\sim\\triangle CGE$ 得 $\\dfrac{BE}{EG}=\\dfrac{AB}{CG}=\\dfrac{2}{3}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $CG$ 错算成 $\\dfrac{4}{3}AB$ 才会得出 $\\dfrac{3}{4}$，实际 $CG=AB+\\dfrac{1}{2}AB=\\dfrac{3}{2}AB$。"
        }
      ],
      "check": "换一条路验：由 $AF\\parallel BC$ 得 $\\triangle AEF\\sim\\triangle CEB$，设 $AF=2m$，则 $BC=3m$，所以 $\\dfrac{EF}{BE}=\\dfrac{2}{3}$；设 $EF=2t$、$BE=3t$，则 $BF=5t$。由 $\\triangle DGF\\sim\\triangle ABF$ 得 $FG=\\dfrac{1}{2}BF=2.5t$，于是 $EG=EF+FG=4.5t$，$\\dfrac{BE}{EG}=\\dfrac{3t}{4.5t}=\\dfrac{2}{3}$，一致。",
      "pitfalls": [
        "把 $\\dfrac{BE}{EG}$ 误看成 $\\dfrac{BE}{BG}$，算出 $\\dfrac{2}{5}$ 或错选 $\\dfrac{1}{2}$。看清分母是 $EG$，不是整条 $BG$。"
      ],
      "summary": "平行四边形里带延长线的比值题，抓住平行边找两组“X 型”相似，把线段统一用同一条边表示。",
      "stemIssue": "题干文字未写明点 $E$ 的位置，由原卷配图可知点 $E$ 是对角线 $AC$ 与线段 $BF$ 的交点。"
    },
    "6": {
      "answer": "B",
      "knowledge": [
        {
          "name": "相似多边形的性质",
          "content": "两个相似长方形的长与宽对应成比例，即 $\\dfrac{\\text{原长}}{\\text{原宽}}=\\dfrac{\\text{新长}}{\\text{新宽}}$。对折长方形求边长关系时，必须先分清对折后哪条边是新长、哪条边是新宽。"
        }
      ],
      "keys": [
        {
          "q": "长为 $a$、宽为 $b$",
          "m": "原长方形的长是 $a$，宽是 $b$，满足 $a>b>0$。",
          "at": [
            [
              1,
              "原长方形的长为 $a$、宽为 $b$"
            ]
          ]
        },
        {
          "q": "对折两次",
          "m": "结合题图，两次都是沿长为 $a$ 的边对折，所以这条边先变成 $\\dfrac{a}{2}$，再变成 $\\dfrac{a}{4}$，而宽 $b$ 始终不变。",
          "at": [
            [
              1,
              "第一次对折后边长变为 $\\dfrac{a}{2}$ 和 $b$"
            ],
            [
              1,
              "第二次对折后边长变为 $\\dfrac{a}{4}$ 和 $b$"
            ]
          ]
        },
        {
          "q": "两次都是沿长为 $a$ 的边竖直对折",
          "src": "题图",
          "m": "不能以为第二次是横着对折；题图里的两条虚折痕都是竖直的。",
          "at": [
            [
              1,
              "按题图方向沿长为 $a$ 的边连续对折两次"
            ]
          ]
        },
        {
          "goal": true,
          "q": "小长方形与原长方形相似",
          "m": "列出“长比宽等于长比宽”的方程，求出 $a$ 与 $b$ 的关系。"
        }
      ],
      "idea": "先根据题图算出对折两次后小长方形的两条边长，再判断哪条边作长、哪条边作宽，按对应边成比例列方程。",
      "steps": [
        {
          "title": "算出小长方形的两条边长",
          "work": [
            "原长方形的长为 $a$、宽为 $b$（$a>b>0$）",
            "按题图方向沿长为 $a$ 的边连续对折两次",
            "第一次对折后边长变为 $\\dfrac{a}{2}$ 和 $b$",
            "第二次对折后边长变为 $\\dfrac{a}{4}$ 和 $b$"
          ],
          "why": "每沿长为 $a$ 的边对折一次，这条边就折成原来的一半，另一条边 $b$ 保持不变。"
        },
        {
          "title": "按相似对应边列方程求 $a$ 与 $b$ 的关系",
          "work": [
            "若 $\\dfrac{a}{4}$ 对应 $a$、$b$ 对应 $b$，则 $\\dfrac{\\frac{a}{4}}{a}=\\dfrac{1}{4}$，而 $\\dfrac{b}{b}=1$，两个比值不相等，不能相似",
            "$\\therefore$ 小长方形中 $b$ 对应原长 $a$，$\\dfrac{a}{4}$ 对应原宽 $b$",
            "$\\therefore\\dfrac{a}{b}=\\dfrac{b}{\\frac{a}{4}}$（相似多边形的对应边成比例）",
            "$\\dfrac{a^2}{4}=b^2$（交叉相乘）",
            "$a^2=4b^2$（两边同时乘 $4$）",
            "$\\because a>0$，$b>0$",
            "$\\therefore a=2b$"
          ],
          "why": "一条边不变、另一条边缩成原来的 $\\dfrac{1}{4}$，只有原宽 $b$ 变成新长、$\\dfrac{a}{4}$ 变成新宽，两个长方形才能相似。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore a=2b$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把对折两次当成对折一次，还把长和宽写反了（算得 $a=\\dfrac{\\sqrt{2}}{2}b<b$，长反而比宽短）。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "当 $a=2b$ 时，原长方形长宽比为 $2b:b=2:1$；对折两次后两边为 $b$ 和 $\\dfrac{2b}{4}=\\dfrac{b}{2}$，长宽比也是 $2:1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "只算了对折一次的情况：由 $\\dfrac{a}{b}=\\dfrac{b}{\\frac{a}{2}}$ 解得 $a=\\sqrt{2}b$，漏掉了第二次对折。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "错算成了对折三次的情况：由 $\\dfrac{a}{b}=\\dfrac{b}{\\frac{a}{8}}$ 解得 $a=2\\sqrt{2}b$。"
        }
      ],
      "pitfalls": [
        "背诵“长方形对折相似就是 $a=\\sqrt{2}b$”而错选 C。$a=\\sqrt{2}b$ 是对折一次的结论，本题对折了两次。"
      ],
      "summary": "长方形连续沿长边对折 $n$ 次后与原图形相似，边长变为 $\\dfrac{a}{2^n}$ 和 $b$，由 $\\dfrac{a}{b}=\\dfrac{b}{a/2^n}$ 列式求解。"
    },
    "7": {
      "answer": "B",
      "knowledge": [
        {
          "name": "三边成比例的两个三角形相似",
          "content": "如果两个三角形的三条边分别对应成比例，那么这两个三角形相似。网格中的三角形先用勾股定理算出三边长，再把三边从小到大排列，检查三个比值是否相等。"
        }
      ],
      "keys": [
        {
          "q": "小正方形边长均为 $1$",
          "m": "每个小格的横、竖边长都是 $1$，斜线段的长度可以用勾股定理直接算出来。",
          "at": [
            [
              1,
              "由网格和小正方形边长为 $1$"
            ]
          ]
        },
        {
          "q": "网格中 $\\triangle ABC$ 的三个顶点位置",
          "src": "题图",
          "m": "数格点得到 $AB$ 跨 $1$ 格和 $1$ 格，$BC$ 占 $2$ 格，$AC$ 跨 $3$ 格和 $1$ 格。",
          "at": [
            [
              1,
              "$AB=\\sqrt{1^2+1^2}=\\sqrt{2}$"
            ],
            [
              1,
              "$BC=2$"
            ],
            [
              1,
              "$AC=\\sqrt{3^2+1^2}=\\sqrt{10}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "与 $\\triangle ABC$ 相似",
          "m": "找出三边从小到大排列后，比值同样是 $1:\\sqrt{2}:\\sqrt{5}$ 的那个阴影三角形。"
        }
      ],
      "idea": "先用勾股定理求出 $\\triangle ABC$ 的三边长和最简三边比，再逐一算出四个选项阴影三角形的三边长并比较比值。",
      "steps": [
        {
          "title": "求 $\\triangle ABC$ 的三边长和三边比",
          "work": [
            "由网格和小正方形边长为 $1$，用勾股定理求三边：",
            "$AB=\\sqrt{1^2+1^2}=\\sqrt{2}$",
            "$BC=2$",
            "$AC=\\sqrt{3^2+1^2}=\\sqrt{10}$",
            "三边长从小到大排列的比为 $\\sqrt{2}:2:\\sqrt{10}=1:\\sqrt{2}:\\sqrt{5}$（三项同时除以 $\\sqrt{2}$）"
          ],
          "why": "网格里的三角形顶点都在格点上，求三边长比求角度更直接、最不容易看走眼。"
        },
        {
          "title": "求 B 项阴影三角形的三边长并检验",
          "work": [
            "在 B 项网格中，阴影三角形的水平底边长为 $1$",
            "左侧倾斜的边跨 $1$ 格和 $1$ 格，长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$",
            "右侧倾斜的边跨 $2$ 格和 $1$ 格，长为 $\\sqrt{2^2+1^2}=\\sqrt{5}$",
            "三边从小到大为 $1$，$\\sqrt{2}$，$\\sqrt{5}$",
            "$\\because\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{5}}{\\sqrt{10}}=\\dfrac{\\sqrt{2}}{2}$",
            "$\\therefore$ B 项中的阴影三角形与 $\\triangle ABC$ 相似（三边成比例的两个三角形相似）"
          ],
          "why": "把三边按从小到大对齐，最短对最短、中等对中等、最长对最长，三组比都相等就能判定相似。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ B 项中的阴影三角形与 $\\triangle ABC$ 相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "三边长为 $\\sqrt{2}$、$\\sqrt{5}$、$3$；短边比 $\\dfrac{\\sqrt{2}}{\\sqrt{2}}=1$，中边比 $\\dfrac{\\sqrt{5}}{2}\\ne1$，不成比例。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "三边长为 $1$、$\\sqrt{2}$、$\\sqrt{5}$，与 $\\triangle ABC$ 的三边 $\\sqrt{2}$、$2$、$\\sqrt{10}$ 的比都是 $\\dfrac{\\sqrt{2}}{2}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "三边长为 $1$、$\\sqrt{5}$、$2\\sqrt{2}$；短边比 $\\dfrac{1}{\\sqrt{2}}$，中边比 $\\dfrac{\\sqrt{5}}{2}$，两比不相等。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "三边长为 $2$、$\\sqrt{5}$、$\\sqrt{13}$；短边比 $\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$，中边比 $\\dfrac{\\sqrt{5}}{2}$，两比不相等。"
        }
      ],
      "check": "换用夹角验 B 项：$\\triangle ABC$ 中 $\\angle B=180^\\circ-45^\\circ=135^\\circ$，夹边比 $\\dfrac{AB}{BC}=\\dfrac{\\sqrt{2}}{2}$；B 项阴影三角形左下角也是 $180^\\circ-45^\\circ=135^\\circ$，夹边为 $1$ 和 $\\sqrt{2}$，比值 $\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$，由两边成比例且夹角相等也能判定相似。",
      "pitfalls": [
        "凭眼睛看“差不多像”就选 C 或 D，或者数错斜着画的边跨越的格数。每条倾斜的边都要数清横向和纵向各占几格。"
      ],
      "summary": "网格中找相似三角形，用勾股定理算出三边并从小到大排序，三组对应边比值全相等即相似。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "相似菱形与等边三角形",
          "content": "两个相似菱形的对应角相等，且菱形四条边相等、对角相等。有一个内角是 $60^\\circ$ 的菱形，连接较短的对角线后就会分成两个等边三角形。"
        },
        {
          "name": "“一线三等角”相似模型",
          "content": "同一条直线上依次出现三个相等的角（如三个 $60^\\circ$ 角）时，利用平角和三角形内角和容易推出另外一对角相等，从而得到两个三角形相似。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD\\sim$ 菱形 $AEFG$",
          "m": "对应角相等，顶点 $B$ 对应 $E$，所以 $\\angle B=\\angle E=60^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 菱形 $ABCD\\sim$ 菱形 $AEFG$"
            ]
          ]
        },
        {
          "q": "$\\angle E=60^\\circ$",
          "m": "推出 $\\angle B=60^\\circ$，且菱形 $AEFG$ 中对角相等得 $\\angle AGF=60^\\circ$，连接 $AC$ 可造等边三角形。",
          "at": [
            [
              1,
              "$\\therefore\\angle B=\\angle E=60^\\circ$"
            ],
            [
              1,
              "$\\angle AGF=\\angle E=60^\\circ$"
            ]
          ]
        },
        {
          "q": "$CG=6$，$AH=14$",
          "m": "设菱形边长为 $a$，则 $BG=a-6$、$BH=a-14$，代入相似比列方程。",
          "at": [
            [
              3,
              "$BG=BC-CG=a-6$，$BH=AB-AH=a-14$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "菱形 $ABCD$ 的边长",
          "m": "设边长为 $a$，解方程后要检查 $a>14$（因为点 $H$ 在 $AB$ 上且 $AH=14$）。"
        }
      ],
      "idea": "连接 $AC$ 构造等边三角形 $ABC$，利用边 $BC$ 上的三个 $60^\\circ$ 角证明 $\\triangle BGH\\sim\\triangle CAG$，列方程求出边长。",
      "steps": [
        {
          "title": "连接 $AC$，构造等边三角形 $ABC$",
          "work": [
            "连接 $AC$（图中红色虚线）",
            "$\\because$ 菱形 $ABCD\\sim$ 菱形 $AEFG$，$\\angle E=60^\\circ$",
            "$\\therefore\\angle B=\\angle E=60^\\circ$（相似多边形的对应角相等）",
            "$\\angle AGF=\\angle E=60^\\circ$（菱形的对角相等），即 $\\angle AGH=60^\\circ$",
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AB=BC$（菱形的四条边相等）",
            "$\\therefore\\triangle ABC$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore AC=AB=BC$，$\\angle ACB=60^\\circ$（等边三角形的三条边相等，三个角都是 $60^\\circ$）"
          ],
          "why": "菱形里出现 $60^\\circ$ 角，连接较短的对角线 $AC$ 立刻得到等边三角形，把 $60^\\circ$ 角搬到了点 $C$ 处。"
        },
        {
          "title": "证明 $\\triangle BGH\\sim\\triangle CAG$",
          "work": [
            "$\\because$ 点 $G$ 在线段 $BC$ 上，$\\angle AGH=60^\\circ$",
            "$\\therefore\\angle BGH+\\angle AGC=180^\\circ-\\angle AGH=180^\\circ-60^\\circ=120^\\circ$（平角是 $180^\\circ$）",
            "在 $\\triangle ACG$ 中，$\\angle ACG=\\angle ACB=60^\\circ$",
            "$\\therefore\\angle CAG+\\angle AGC=180^\\circ-60^\\circ=120^\\circ$（三角形内角和是 $180^\\circ$）",
            "$\\therefore\\angle BGH=\\angle CAG$（等量代换：$\\angle BGH$ 与 $\\angle CAG$ 加上同一个角 $\\angle AGC$ 都等于 $120^\\circ$）",
            "又 $\\angle B=\\angle ACG=60^\\circ$",
            "$\\therefore\\triangle BGH\\sim\\triangle CAG$（两角分别相等的两个三角形相似，见图中橙色与蓝色三角形）"
          ],
          "why": "线段 $BC$ 上依次有 $\\angle B=\\angle AGH=\\angle ACG=60^\\circ$（图中三个绿色角），正好构成“一线三等角”模型。"
        },
        {
          "title": "列方程求菱形边长",
          "work": [
            "设菱形 $ABCD$ 的边长为 $a$，则 $AB=BC=CA=a$",
            "$BG=BC-CG=a-6$，$BH=AB-AH=a-14$",
            "$\\because\\triangle BGH\\sim\\triangle CAG$",
            "$\\therefore\\dfrac{BG}{CA}=\\dfrac{BH}{CG}$（相似三角形的对应边成比例）",
            "$\\dfrac{a-6}{a}=\\dfrac{a-14}{6}$（代入 $BG=a-6$，$CA=a$，$BH=a-14$，$CG=6$）",
            "$6(a-6)=a(a-14)$（交叉相乘）",
            "$6a-36=a^2-14a$",
            "$a^2-20a+36=0$（移项、合并同类项）",
            "$(a-2)(a-18)=0$（因式分解）",
            "$a_1=2$，$a_2=18$",
            "$\\because$ 点 $H$ 在边 $AB$ 上且 $AH=14$",
            "$\\therefore a>14$，舍去 $a=2$，得 $a=18$"
          ],
          "why": "$\\triangle BGH$ 和 $\\triangle CAG$ 的四条对应边都能用边长 $a$ 表示，代入比例式就能列出关于 $a$ 的方程。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "得 $a=18$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "见到 $60^\\circ$ 误乘了 $\\sqrt{3}$，把边长 $18$ 错算成 $18\\sqrt{3}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "既算错了方程的根，又多乘了 $\\sqrt{3}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\dfrac{a-6}{a}=\\dfrac{a-14}{6}$ 且 $a>14$ 解得边长为 $18$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若边长为 $16$，则 $BG=10$、$BH=2$，$\\dfrac{BG}{CA}=\\dfrac{10}{16}=\\dfrac{5}{8}$，而 $\\dfrac{BH}{CG}=\\dfrac{2}{6}=\\dfrac{1}{3}$，不相等。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400.42\"><polygon points=\"57.4,258.95 159.13,317.68 91.31,239.37\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"210,347.05 210,170.84 159.13,317.68\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"210,170.84 57.4,258.95 210,347.05 362.6,258.95\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"210,170.84 108.26,53.37 57.4,200.21 159.13,317.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"170.84\" x2=\"210\" y2=\"347.05\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M71.25,250.95 A16,16 0 0,1 71.25,266.95\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M148.66,305.59 A16,16 0 0,1 164.37,302.57\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M196.14,339.05 A16,16 0 0,1 210,331.05\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"210\" cy=\"170.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217\" y=\"164.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.4\" cy=\"258.95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.4\" y=\"263.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"347.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"206\" y=\"365.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"362.6\" cy=\"258.95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"369.6\" y=\"263.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"108.26\" cy=\"53.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"103.26\" y=\"44.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"57.4\" cy=\"200.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.4\" y=\"204.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"159.13\" cy=\"317.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147.13\" y=\"333.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"91.31\" cy=\"239.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"87.31\" y=\"228.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
          "caption": "连接 $AC$ 构造等边 $\\triangle ABC$，在 $BC$ 上形成三个 $60^\\circ$ 角",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AC$，构造等边 $\\triangle ABC$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似三角形 $\\triangle BGH$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "相似三角形 $\\triangle CAG$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "三个 $60^\\circ$ 角：$\\angle B$、$\\angle AGH$、$\\angle ACG$"
            }
          ]
        }
      ],
      "check": "将 $a=18$ 代回检验：$BG=12$，$BH=4$，$CA=18$，$CG=6$，$\\dfrac{BG}{CA}=\\dfrac{12}{18}=\\dfrac{2}{3}$，$\\dfrac{BH}{CG}=\\dfrac{4}{6}=\\dfrac{2}{3}$，比例相等。",
      "pitfalls": [
        "解出 $a=2$ 和 $a=18$ 后忘记用 $a>14$ 检验；或者写比例式时把对应边弄混，写成 $\\dfrac{BG}{CG}=\\dfrac{BH}{CA}$。"
      ],
      "summary": "含 $60^\\circ$ 角的相似菱形问题，先连较短对角线造等边三角形，再用“一线三等角”证相似列方程。"
    },
    "9": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似三角形的判定定理",
          "content": "判定两个三角形相似的常用方法有：（1）两角分别相等；（2）两边成比例且夹角相等；（3）三边成比例。用“两边成比例且夹角相等”时，相等的角必须是这两组比例边的夹角。"
        }
      ],
      "keys": [
        {
          "q": "$P$ 为 $AB$ 上的一点",
          "m": "点 $P$ 在边 $AB$ 上，说明 $\\triangle APC$ 与 $\\triangle ACB$ 共用 $\\angle A$，已经有一对相等的角。",
          "at": [
            [
              1,
              "$\\angle A=\\angle A$（公共角）"
            ]
          ]
        },
        {
          "q": "① $\\angle ACP=\\angle B$；② $\\angle APC=\\angle ACB$",
          "m": "各提供一对相等的角，配上公共角 $\\angle A$ 就能用“两角分别相等”判定相似。",
          "at": [
            [
              1,
              "条件①：$\\angle ACP=\\angle B$"
            ],
            [
              1,
              "条件②：$\\angle APC=\\angle ACB$"
            ]
          ]
        },
        {
          "q": "③ $AC^2=AP\\cdot AB$",
          "m": "改写成比例式 $\\dfrac{AP}{AC}=\\dfrac{AC}{AB}$，恰好是夹公共角 $\\angle A$ 的两组边成比例。",
          "at": [
            [
              1,
              "条件③：$AC^2=AP\\cdot AB$"
            ]
          ]
        },
        {
          "q": "④ $AB\\cdot CP=AP\\cdot CB$",
          "m": "改写成比例式 $\\dfrac{AP}{AB}=\\dfrac{CP}{CB}$，夹角不是公共角 $\\angle A$，不能判定相似。",
          "at": [
            [
              1,
              "条件④：$AB\\cdot CP=AP\\cdot CB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "能满足 $\\triangle APC\\sim\\triangle ACB$ 的条件",
          "m": "顶点对应顺序是 $A$ 对 $A$、$P$ 对 $C$、$C$ 对 $B$，把①②③④逐一结合公共角 $\\angle A$ 检验。"
        }
      ],
      "idea": "先找出公共角 $\\angle A$，再用“两角分别相等”检验①②，用“两边成比例且夹角相等”检验③④。",
      "steps": [
        {
          "title": "逐个检验四个条件",
          "work": [
            "在 $\\triangle APC$ 和 $\\triangle ACB$ 中，$\\angle A=\\angle A$（公共角），顶点对应顺序为 $A$ 对 $A$、$P$ 对 $C$、$C$ 对 $B$",
            "条件①：$\\angle ACP=\\angle B$，结合 $\\angle A=\\angle A$，可得 $\\triangle APC\\sim\\triangle ACB$（两角分别相等的两个三角形相似），满足",
            "条件②：$\\angle APC=\\angle ACB$，结合 $\\angle A=\\angle A$，可得 $\\triangle APC\\sim\\triangle ACB$（两角分别相等的两个三角形相似），满足",
            "条件③：$AC^2=AP\\cdot AB$ 变形得 $\\dfrac{AP}{AC}=\\dfrac{AC}{AB}$，且 $\\angle A$ 正是 $AP$、$AC$ 与 $AC$、$AB$ 的夹角，可得 $\\triangle APC\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似），满足",
            "条件④：$AB\\cdot CP=AP\\cdot CB$ 变形得 $\\dfrac{AP}{AB}=\\dfrac{CP}{CB}$，公共角 $\\angle A$ 不是 $AP$ 与 $CP$ 的夹角，也不是 $AB$ 与 $CB$ 的夹角，且对应边应是 $\\dfrac{AP}{AC}=\\dfrac{PC}{CB}$，不满足",
            "$\\therefore$ 能满足的条件是①②③"
          ],
          "why": "两个三角形已经有公共角 $\\angle A$，再补一对角，或者补上夹 $\\angle A$ 的两边成比例，就能判定相似。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 能满足的条件是①②③"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "包含了不成立的④，漏掉了成立的③。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "包含了不成立的④，漏掉了成立的②。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "包含了不成立的④，漏掉了成立的①。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "①②满足两角分别相等，③满足两边成比例且夹角相等，④不是夹角两边的比例。"
        }
      ],
      "pitfalls": [
        "看到④里有乘积式 $AB\\cdot CP=AP\\cdot CB$，没检查哪两条边夹公共角 $\\angle A$ 就误以为成立。记住“边边角”不能判定相似。"
      ],
      "summary": "已知公共角判相似，优先找另一对等角（AA）或夹公共角的两边成比例（SAS），警惕“两边及其中一边的对角”。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "矩形的性质",
          "content": "矩形的四个角都是直角，对边相等，对角线相等且互相平分。题目给出对角线交点 $O$ 时，常利用 $OA=OB=OC=OD=\\dfrac{1}{2}AC$ 找等腰或等边三角形。"
        },
        {
          "name": "线段垂直平分线的性质与勾股定理",
          "content": "线段垂直平分线上的点到这条线段两个端点的距离相等；直角三角形中两直角边的平方和等于斜边的平方。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "推出 $\\angle ABC=90^\\circ$，$AD=BC$，且对角线相等并互相平分（$AO=BO=\\dfrac{1}{2}AC$）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              2,
              "$AD=BC$"
            ]
          ]
        },
        {
          "q": "$BE\\perp AC$",
          "m": "$BE$ 垂直于 $AO$，再发现 $AE=OE$ 就能说明 $BE$ 垂直平分 $AO$。",
          "at": [
            [
              1,
              "$\\because BE\\perp AC$ 且 $AE=OE$"
            ]
          ]
        },
        {
          "q": "$CE=3AE=6$",
          "m": "一下给出两个数：$CE=6$，由 $3AE=6$ 得 $AE=2$，于是 $AC=8$。",
          "at": [
            [
              1,
              "$\\because CE=3AE=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "边 $AD$ 的长",
          "m": "矩形中 $AD=BC$，在直角三角形 $ABC$ 里求出 $BC$ 就是 $AD$。"
        }
      ],
      "idea": "先由 $CE=3AE=6$ 算出 $AE=2$ 和 $AC=8$，利用矩形对角线得出 $AO=BO=4$、$AE=OE=2$，由垂直平分线得 $AB=4$，再用勾股定理求 $BC$。",
      "steps": [
        {
          "title": "求 $AC$、$AO$，推出 $AB=4$",
          "work": [
            "$\\because CE=3AE=6$",
            "$\\therefore CE=6$，$AE=6\\div3=2$",
            "$\\therefore AC=AE+CE=2+6=8$",
            "$\\because$ 四边形 $ABCD$ 是矩形，对角线 $AC$、$BD$ 相交于点 $O$",
            "$\\therefore AO=BO=\\dfrac{1}{2}AC=4$（矩形的对角线相等且互相平分）",
            "$\\therefore OE=AO-AE=4-2=2=AE$",
            "$\\because BE\\perp AC$ 且 $AE=OE$",
            "$\\therefore BE$ 是线段 $AO$ 的垂直平分线",
            "$\\therefore AB=BO=4$（线段垂直平分线上的点到线段两个端点的距离相等）"
          ],
          "why": "发现 $AE=2$ 刚好是 $AO=4$ 的一半，结合 $BE\\perp AC$，立刻得到 $AB=BO=4$，省去了先求 $BE$ 的麻烦。"
        },
        {
          "title": "用勾股定理求 $BC$ 和 $AD$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle ABC=90^\\circ$，$AD=BC$（矩形的四个角都是直角，对边相等）",
            "在 $\\text{Rt}\\triangle ABC$ 中，$BC=\\sqrt{AC^2-AB^2}$（勾股定理）",
            "$BC=\\sqrt{8^2-4^2}=\\sqrt{64-16}=\\sqrt{48}=4\\sqrt{3}$",
            "$\\therefore AD=BC=4\\sqrt{3}$"
          ],
          "why": "直角三角形 $ABC$ 的斜边 $AC=8$ 和直角边 $AB=4$ 都已知，直接用勾股定理求出另一条直角边 $BC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AD=BC=4\\sqrt{3}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $AC$ 误算成 $4$，按 $\\sqrt{2\\times4}=2\\sqrt{2}$ 计算会得到这个数。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$2\\sqrt{3}$ 是高 $BE$ 的长（$BE=\\sqrt{BO^2-OE^2}=\\sqrt{4^2-2^2}=2\\sqrt{3}$），不是边 $AD$ 的长。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "直角三角形 $ABC$ 中 $AC=8$、$AB=4$，得 $AD=BC=4\\sqrt{3}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "直接把 $CE=6$ 当成了边 $AD$（即 $BC$）的长，实际 $CE$ 只是直角三角形 $BCE$ 的一条直角边，斜边 $BC$ 必须大于 $6$。"
        }
      ],
      "check": "用相似再验一遍：由 $\\angle BEC=\\angle ABC=90^\\circ$ 和公共角 $\\angle BCE=\\angle ACB$ 得 $\\triangle CBE\\sim\\triangle CAB$，所以 $\\dfrac{BC}{AC}=\\dfrac{CE}{BC}$，即 $BC^2=CE\\cdot AC=6\\times8=48$，得 $BC=4\\sqrt{3}$，与前面一致。",
      "pitfalls": [
        "把 $CE=3AE=6$ 误读成 $AE=6$、$CE=18$；连等式 $CE=3AE=6$ 表示 $CE=6$ 且 $3AE=6$。",
        "算出 $BE=2\\sqrt{3}$ 后直接错选 B，没看清题目求的是 $AD$。"
      ],
      "summary": "矩形里对角线交点与垂线结合时，先算对角线的一半看是否平分垂足段；也可以用直角三角形相似直接列 $BC^2=CE\\cdot AC$。"
    },
    "11": {
      "answer": "$\\dfrac{4}{5}$",
      "knowledge": [
        {
          "name": "等比性质（代入消元法）",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}=k$，那么 $a=kb$，$c=kd$。求形如 $\\dfrac{ma+nc}{mb+nd}$（分母不为 $0$）的值时，把分子里的 $a$、$c$ 分别换成 $kb$、$kd$，提取公因式 $k$ 约分即可。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=\\frac{c}{d}=\\frac{4}{5}\\ (b-2d\\ne 0)$",
          "m": "推出 $a=\\dfrac{4}{5}b$ 且 $c=\\dfrac{4}{5}d$，$b-2d\\ne0$ 保证后面可以约去分母 $b-2d$。",
          "at": [
            [
              1,
              "$\\therefore a=\\dfrac{4}{5}b$"
            ],
            [
              1,
              "$\\because b-2d\\ne0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a-2c}{b-2d}=$",
          "m": "把分子中的 $a$、$c$ 用 $b$、$d$ 表示后约分。"
        }
      ],
      "idea": "用 $b$ 表示 $a$，用 $d$ 表示 $c$，代入分子后提取公因数 $\\dfrac{4}{5}$ 再约分。",
      "steps": [
        {
          "title": "用 $b$、$d$ 表示 $a$、$c$ 并代入约分",
          "work": [
            "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{4}{5}$",
            "$\\therefore a=\\dfrac{4}{5}b$，$c=\\dfrac{4}{5}d$（分别在等式两边乘 $b$ 和乘 $d$）",
            "$\\therefore\\dfrac{a-2c}{b-2d}=\\dfrac{\\frac{4}{5}b-2\\times\\frac{4}{5}d}{b-2d}$",
            "$=\\dfrac{\\frac{4}{5}(b-2d)}{b-2d}$（分子提取公因数 $\\dfrac{4}{5}$）",
            "$\\because b-2d\\ne0$",
            "$\\therefore\\dfrac{a-2c}{b-2d}=\\dfrac{4}{5}$（分子、分母约去 $b-2d$）"
          ],
          "why": "不能直接令 $a=c=4$、$b=d=5$，因为 $a$ 与 $c$ 未必相等，用 $a=\\dfrac{4}{5}b$ 和 $c=\\dfrac{4}{5}d$ 才对所有情况都成立。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\dfrac{a-2c}{b-2d}=\\dfrac{4}{5}$"
      ],
      "check": "取一组不相等的数 $b=10,a=8$ 和 $d=3,c=2.4$（都满足比值为 $\\dfrac{4}{5}$），则 $\\dfrac{a-2c}{b-2d}=\\dfrac{8-4.8}{10-6}=\\dfrac{3.2}{4}=\\dfrac{4}{5}$，正确。",
      "pitfalls": [
        "盲目取 $a=4,b=5,c=4,d=5$ 来算，虽然碰巧算得 $\\dfrac{4-8}{5-10}=\\dfrac{4}{5}$，但写解答过程时这样假设会丢分，因为题目没说 $a=c$。"
      ],
      "summary": "已知几个比都等于同一个常数 $k$，把每个分子写成 $k$ 乘分母再代入提取公因数。"
    },
    "12": {
      "answer": "$83^\\circ$",
      "knowledge": [
        {
          "name": "相似多边形的对应角相等与四边形内角和",
          "content": "两个相似多边形的对应角相等（按字母书写顺序一一对应）；任意四边形的内角和都等于 $(4-2)\\times180^\\circ=360^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$",
          "m": "按字母顺序 $A$ 对 $A'$、$B$ 对 $B'$，所以 $\\angle A'=\\angle A$、$\\angle B'=\\angle B$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$"
            ]
          ]
        },
        {
          "q": "$\\angle A=62^\\circ$，$\\angle B=75^\\circ$，$\\angle D'=140^\\circ$",
          "src": "题图",
          "m": "把 $\\angle A$ 和 $\\angle B$ 传到四边形 $A'B'C'D'$ 里，三个角都知道了，就能算第四个角 $\\angle C'$。",
          "at": [
            [
              1,
              "$\\therefore\\angle A'=\\angle A=62^\\circ$，$\\angle B'=\\angle B=75^\\circ$"
            ],
            [
              2,
              "$\\alpha=\\angle C'=360^\\circ-62^\\circ-75^\\circ-140^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\alpha=$",
          "m": "在四边形 $A'B'C'D'$ 里用 $360^\\circ$ 减去其余三个内角。"
        }
      ],
      "idea": "先由相似多边形对应角相等求出 $\\angle A'$ 和 $\\angle B'$，再用四边形内角和是 $360^\\circ$ 求出 $\\alpha$。",
      "steps": [
        {
          "title": "由相似求出 $\\angle A'$ 和 $\\angle B'$",
          "work": [
            "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$",
            "$\\therefore\\angle A'=\\angle A=62^\\circ$，$\\angle B'=\\angle B=75^\\circ$（相似多边形的对应角相等）"
          ],
          "why": "$\\alpha$ 在四边形 $A'B'C'D'$ 中，先把已知的 $\\angle A$、$\\angle B$ 转到同一个四边形里。"
        },
        {
          "title": "用四边形内角和求 $\\alpha$",
          "work": [
            "在四边形 $A'B'C'D'$ 中，$\\angle A'+\\angle B'+\\angle C'+\\angle D'=360^\\circ$（四边形内角和是 $360^\\circ$）",
            "$\\alpha=\\angle C'=360^\\circ-62^\\circ-75^\\circ-140^\\circ$（代入 $\\angle A'=62^\\circ$，$\\angle B'=75^\\circ$，$\\angle D'=140^\\circ$）",
            "$\\alpha=83^\\circ$"
          ],
          "why": "四边形四个内角中已知三个，用 $360^\\circ$ 依次减去这三个角即可。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\alpha=83^\\circ$"
      ],
      "check": "把四个内角相加验算：$62^\\circ+75^\\circ+83^\\circ+140^\\circ=360^\\circ$，正确。",
      "pitfalls": [
        "把四边形内角和误用成 $180^\\circ$，或漏写度符号“$^\\circ$”。"
      ],
      "summary": "相似多边形求角度，先按字母对应把已知角搬到同一个多边形里，再用多边形内角和公式求解。"
    },
    "13": {
      "answer": "$\\dfrac{6}{5}$",
      "knowledge": [
        {
          "name": "平行线构成的“X 型”与“A 型”相似",
          "content": "一组平行线夹着对顶三角形形成“X 型”相似（$\\triangle ABG\\sim\\triangle CDG$），平行线截三角形两边形成“A 型”相似（$\\triangle CGH\\sim\\triangle CAB$）。两步接力可以把两端的边长传到中间的平行线段上。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel GH\\parallel CD$",
          "m": "$AB\\parallel CD$ 给出 $\\triangle ABG\\sim\\triangle CDG$，$GH\\parallel AB$ 给出 $\\triangle CGH\\sim\\triangle CAB$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD$"
            ],
            [
              2,
              "$\\because GH\\parallel AB$"
            ]
          ]
        },
        {
          "q": "$AB=2$，$CD=3$",
          "m": "先确定 $\\dfrac{AG}{CG}=\\dfrac{2}{3}$，进而得到 $\\dfrac{CG}{CA}=\\dfrac{3}{5}$，最后乘 $AB=2$ 算出 $GH$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AG}{CG}=\\dfrac{AB}{CD}=\\dfrac{2}{3}$"
            ],
            [
              2,
              "$\\dfrac{GH}{2}=\\dfrac{3}{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$GH$ 的长",
          "m": "利用 $\\triangle CGH\\sim\\triangle CAB$ 列关于 $GH$ 的比例式。"
        }
      ],
      "idea": "先由 $AB\\parallel CD$ 得 $\\triangle ABG\\sim\\triangle CDG$，求出 $CG$ 占 $AC$ 的比例；再由 $GH\\parallel AB$ 得 $\\triangle CGH\\sim\\triangle CAB$，算出 $GH$。",
      "steps": [
        {
          "title": "由 $\\triangle ABG\\sim\\triangle CDG$ 求 $\\dfrac{CG}{CA}$",
          "work": [
            "$\\because AB\\parallel CD$",
            "$\\therefore\\angle BAG=\\angle DCG$，$\\angle ABG=\\angle CDG$（两直线平行，内错角相等）",
            "$\\therefore\\triangle ABG\\sim\\triangle CDG$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AG}{CG}=\\dfrac{AB}{CD}=\\dfrac{2}{3}$（相似三角形的对应边成比例，代入 $AB=2$，$CD=3$）",
            "设 $AG=2k$（$k>0$），则 $CG=3k$，$CA=AG+CG=5k$",
            "$\\therefore\\dfrac{CG}{CA}=\\dfrac{3k}{5k}=\\dfrac{3}{5}$"
          ],
          "why": "$GH$ 在 $\\triangle CAB$ 里面，想用 $GH\\parallel AB$ 求 $GH$，就需要知道 $\\dfrac{CG}{CA}$ 的值。"
        },
        {
          "title": "由 $\\triangle CGH\\sim\\triangle CAB$ 求 $GH$",
          "work": [
            "$\\because GH\\parallel AB$",
            "$\\therefore\\angle CGH=\\angle CAB$，$\\angle CHG=\\angle CBA$（两直线平行，同位角相等）",
            "$\\therefore\\triangle CGH\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{GH}{AB}=\\dfrac{CG}{CA}$（相似三角形的对应边成比例）",
            "$\\dfrac{GH}{2}=\\dfrac{3}{5}$（代入 $AB=2$，$\\dfrac{CG}{CA}=\\dfrac{3}{5}$）",
            "$GH=2\\times\\dfrac{3}{5}=\\dfrac{6}{5}$（两边同时乘 $2$）"
          ],
          "why": "点 $G$ 在 $AC$ 上、点 $H$ 在 $BC$ 上且 $GH\\parallel AB$，用“A 型”相似就能把 $\\dfrac{CG}{CA}$ 转化成 $\\dfrac{GH}{AB}$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$GH=2\\times\\dfrac{3}{5}=\\dfrac{6}{5}$"
      ],
      "check": "换用倒数和公式验一遍：由 $GH\\parallel AB$ 得 $\\dfrac{GH}{AB}=\\dfrac{CH}{BC}$，由 $GH\\parallel CD$ 得 $\\dfrac{GH}{CD}=\\dfrac{BH}{BC}$，两式相加得 $\\dfrac{GH}{2}+\\dfrac{GH}{3}=\\dfrac{CH+BH}{BC}=1$，即 $\\dfrac{5}{6}GH=1$，解得 $GH=\\dfrac{6}{5}$，一致。",
      "pitfalls": [
        "把 $\\dfrac{GH}{AB}$ 错写成 $\\dfrac{AG}{CG}=\\dfrac{2}{3}$，算出 $GH=\\dfrac{4}{3}$。$GH$ 和 $AB$ 是平行底边，对应的比必须是 $\\dfrac{CG}{CA}=\\dfrac{3}{5}$。"
      ],
      "summary": "三条平行线加对角线交点模型，先由“X 型”求分段比，再用“A 型”求中间平行线，也满足 $\\dfrac{1}{GH}=\\dfrac{1}{AB}+\\dfrac{1}{CD}$。"
    },
    "14": {
      "answer": "$10$",
      "knowledge": [
        {
          "name": "作平行线转移线段比",
          "content": "三角形中给出中线和线段分点、但没有现成平行线时，常过中点作平行于已知截线的辅助线，利用平行线分线段成比例把两条线上的比例连起来。"
        }
      ],
      "keys": [
        {
          "q": "$AD$ 是 $\\triangle ABC$ 的中线",
          "m": "点 $D$ 是 $BC$ 的中点，即 $BD=CD$，过点 $D$ 作 $CF$ 的平行线后就能平分 $BF$。",
          "at": [
            [
              2,
              "$\\because AD$ 是 $\\triangle ABC$ 的中线"
            ]
          ]
        },
        {
          "q": "$AE=\\frac{1}{3}AD$",
          "m": "有 $DG\\parallel EF$ 时，点 $F$ 也会把 $AG$ 分成 $AF=\\dfrac{1}{3}AG$。",
          "at": [
            [
              1,
              "$\\because AE=\\dfrac{1}{3}AD$"
            ]
          ]
        },
        {
          "q": "$AF=2\\text{cm}$",
          "m": "代入 $\\dfrac{AF}{AG}=\\dfrac{1}{3}$ 算出 $AG=6\\text{ cm}$，再往下算 $FG$ 和 $BG$。",
          "at": [
            [
              1,
              "$\\dfrac{2}{AG}=\\dfrac{1}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AB=$",
          "m": "求出 $AG$ 和 $BG$ 两段后相加（注意填数值，横线后已有单位 $\\text{cm}$）。"
        }
      ],
      "idea": "过中点 $D$ 作 $DG\\parallel CF$ 交 $AB$ 于点 $G$，先在 $\\triangle ADG$ 中由 $AE=\\dfrac{1}{3}AD$ 求出 $AG$ 和 $FG$，再在 $\\triangle BCF$ 中由 $BD=CD$ 得出 $BG=FG$，最后相加求 $AB$。",
      "steps": [
        {
          "title": "过点 $D$ 作 $DG\\parallel CF$，求 $AG$ 和 $FG$",
          "work": [
            "过点 $D$ 作 $DG\\parallel CF$，交 $AB$ 于点 $G$（图中红色虚线）",
            "$\\because EF\\parallel DG$（点 $E$、$F$ 在直线 $CF$ 上）",
            "$\\therefore\\dfrac{AF}{AG}=\\dfrac{AE}{AD}$（平行于三角形一边的直线截其他两边，所得对应线段成比例，见图中橙色 $\\triangle AEF$ 与 $\\triangle ADG$）",
            "$\\because AE=\\dfrac{1}{3}AD$",
            "$\\therefore\\dfrac{AE}{AD}=\\dfrac{1}{3}$",
            "$\\dfrac{2}{AG}=\\dfrac{1}{3}$（代入 $AF=2\\text{ cm}$）",
            "$AG=6\\text{ cm}$（交叉相乘）",
            "$\\therefore FG=AG-AF=6-2=4\\text{ cm}$"
          ],
          "why": "已知比 $AE:AD$ 在中线 $AD$ 上，要求的线段在边 $AB$ 上，过点 $D$ 作 $CF$ 的平行线就能把 $AD$ 上的比直接搬到 $AB$ 上。"
        },
        {
          "title": "求 $BG$，再求 $AB$",
          "work": [
            "$\\because AD$ 是 $\\triangle ABC$ 的中线",
            "$\\therefore BD=CD$（三角形中线的定义，图中绿色短刻度）",
            "$\\because DG\\parallel CF$",
            "$\\therefore\\dfrac{BG}{FG}=\\dfrac{BD}{CD}=1$（平行线分线段成比例，见图中蓝色 $\\triangle BDG$ 与 $\\triangle BCF$）",
            "$\\therefore BG=FG=4\\text{ cm}$",
            "$\\therefore AB=AG+BG=6+4=10\\text{ cm}$"
          ],
          "why": "点 $D$ 是 $BC$ 中点且 $DG\\parallel CF$，所以点 $G$ 恰好是 $BF$ 的中点，于是 $BG$ 等于刚才求出的 $FG$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AB=AG+BG=6+4=10\\text{ cm}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 308.74\"><polygon points=\"245.63,56.59 229.33,121.78 206.52,95.7\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"50.07,252.15 196.74,252.15 128.3,173.93\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"245.63,56.59 50.07,252.15 343.41,252.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"245.63\" y1=\"56.59\" x2=\"196.74\" y2=\"252.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.41\" y1=\"252.15\" x2=\"206.52\" y2=\"95.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.74\" y1=\"252.15\" x2=\"128.3\" y2=\"173.93\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.41\" y1=\"247.15\" x2=\"123.41\" y2=\"257.15\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"270.07\" y1=\"247.15\" x2=\"270.07\" y2=\"257.15\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"245.63\" cy=\"56.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"241.63\" y=\"47.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"50.07\" cy=\"252.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.07\" y=\"258.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"343.41\" cy=\"252.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.41\" y=\"258.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"196.74\" cy=\"252.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192.74\" y=\"269.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"229.33\" cy=\"121.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236.33\" y=\"121.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"206.52\" cy=\"95.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"191.52\" y=\"90.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"128.3\" cy=\"173.93\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"112.3\" y=\"170.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
          "caption": "过点 $D$ 作 $DG\\parallel CF$ 交 $AB$ 于点 $G$，把 $AD$ 与 $BC$ 上的比都转移到 $AB$ 上",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $DG\\parallel CF$，交 $AB$ 于点 $G$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle AEF$，与 $\\triangle ADG$ 构成“A 型”比例"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BDG$，与 $\\triangle BCF$ 构成“A 型”比例"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "等长标记：$BD=CD$"
            }
          ]
        }
      ],
      "check": "换一条辅助线验：过点 $A$ 作 $AH\\parallel BC$ 交 $CF$ 延长线于点 $H$，由 $\\triangle AHE\\sim\\triangle DCE$ 得 $\\dfrac{AH}{DC}=\\dfrac{AE}{ED}=\\dfrac{1}{2}$，又 $DC=\\dfrac{1}{2}BC$，所以 $AH=\\dfrac{1}{4}BC$；再由 $\\triangle AHF\\sim\\triangle BCF$ 得 $\\dfrac{AF}{BF}=\\dfrac{AH}{BC}=\\dfrac{1}{4}$，得 $BF=8\\text{ cm}$，$AB=2+8=10\\text{ cm}$，一致。",
      "pitfalls": [
        "算出 $AG=6\\text{ cm}$ 后误以为 $BG=AG=6\\text{ cm}$，错填 $12$。点 $G$ 平分的是 $BF$，不是 $AB$，所以 $BG=FG=4\\text{ cm}$。"
      ],
      "summary": "三角形里同时出现中线和线段分点求比例，常过中点作截线的平行线，连续用两次平行线分线段成比例。"
    },
    "15": {
      "answer": "$16$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一组互相平行的格线截直角三角形的斜边，截出的各个小直角三角形都与大直角三角形相似，它们的竖直直角边与水平直角边的比都相等。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle C=90^\\circ$",
          "m": "$\\triangle ABC$ 是直角三角形，算出直角边 $AC$ 和 $BC$ 后就能用 $\\dfrac{1}{2}AC\\cdot BC$ 求面积。",
          "at": [
            [
              1,
              "$\\angle C=90^\\circ$"
            ],
            [
              2,
              "$\\because\\angle C=\\angle PRQ=90^\\circ$"
            ]
          ]
        },
        {
          "q": "棱长为 $1$ 的立方体展开图",
          "m": "展开图由 $6$ 个边长为 $1$ 的小正方形拼成，图里每一格横、竖长度都是 $1$。",
          "at": [
            [
              1,
              "$PR=1$，$RQ=2$，$DP=2$，$DC=3$"
            ]
          ]
        },
        {
          "q": "有两个顶点在斜边 $AB$ 上",
          "m": "这两个格点就是图解中的点 $P$ 和点 $Q$，点 $P$、$Q$ 与格点 $R$ 围出的直角三角形 $\\triangle PRQ$ 两条直角边分别是 $1$ 和 $2$。",
          "at": [
            [
              1,
              "记斜边 $AB$ 上的两个展开图顶点分别为 $P$、$Q$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ABC$ 的面积",
          "m": "先由相似求出 $AC$ 和 $BC$，再求面积。"
        }
      ],
      "idea": "给斜边上的两个顶点和对应格点标上字母，先数出小直角三角形 $\\triangle PRQ$ 的两条直角边 $PR=1$、$RQ=2$，再用相似分别求出 $AD$、$AC$ 和 $BC$，最后算面积。",
      "steps": [
        {
          "title": "标出格点字母，用 $\\triangle ADP\\sim\\triangle PRQ$ 求 $AC$",
          "work": [
            "见图解，记斜边 $AB$ 上的两个展开图顶点分别为 $P$、$Q$，展开图左上角在 $AC$ 上的顶点为 $D$，点 $P$ 正下方 $1$ 格、点 $Q$ 正左方 $2$ 格处的格点为 $R$",
            "由小正方形边长为 $1$，数格子得 $PR=1$，$RQ=2$，$DP=2$，$DC=3$",
            "$\\because$ 展开图的小正方形网格线分别平行于 $AC$、$BC$，且 $\\angle C=90^\\circ$",
            "$\\therefore\\angle ADP=\\angle PRQ=90^\\circ$，$DP\\parallel RQ$",
            "$\\therefore\\angle APD=\\angle PQR$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ADP\\sim\\triangle PRQ$（两角分别相等的两个三角形相似，见图中橙色与蓝色三角形）",
            "$\\therefore\\dfrac{AD}{PR}=\\dfrac{DP}{RQ}$（相似三角形的对应边成比例）",
            "$\\dfrac{AD}{1}=\\dfrac{2}{2}$（代入 $PR=1$，$DP=2$，$RQ=2$）",
            "$AD=1$",
            "$\\therefore AC=AD+DC=1+3=4$"
          ],
          "why": "$\\triangle PRQ$ 的两条直角边 $PR=1$ 和 $RQ=2$ 都已知，用 $\\triangle PRQ$ 与顶部的 $\\triangle ADP$ 相似就能算出 $AC$ 上方露出来的 $AD$。"
        },
        {
          "title": "用 $\\triangle ACB\\sim\\triangle PRQ$ 求 $BC$",
          "work": [
            "$\\because\\angle C=\\angle PRQ=90^\\circ$，$RQ\\parallel BC$",
            "$\\therefore\\angle B=\\angle PQR$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ACB\\sim\\triangle PRQ$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AC}{PR}=\\dfrac{BC}{RQ}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{1}=\\dfrac{BC}{2}$（代入 $AC=4$，$PR=1$，$RQ=2$）",
            "$BC=8$（两边同时乘 $2$）"
          ],
          "why": "大直角三角形 $\\triangle ACB$ 也和 $\\triangle PRQ$ 相似，直角边之比同样是 $1:2$，知道了 $AC=4$ 立刻得到 $BC=8$。"
        },
        {
          "title": "计算 $\\triangle ABC$ 的面积",
          "work": [
            "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AC\\times BC=\\dfrac{1}{2}\\times4\\times8=16$"
          ],
          "why": "两条直角边 $AC$、$BC$ 已经求出，直接代入直角三角形面积公式。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times AC\\times BC=\\dfrac{1}{2}\\times4\\times8=16$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 267.28\"><polygon points=\"51.41,55.33 51.41,94.48 129.73,94.48\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"129.73,94.48 129.73,133.64 208.04,133.64\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"51.41,133.64 90.57,133.64 90.57,94.48 51.41,94.48\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"90.57,133.64 129.73,133.64 129.73,94.48 90.57,94.48\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"90.57,172.8 129.73,172.8 129.73,133.64 90.57,133.64\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"129.73,172.8 168.88,172.8 168.88,133.64 129.73,133.64\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"168.88,172.8 208.04,172.8 208.04,133.64 168.88,133.64\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"90.57,211.96 129.73,211.96 129.73,172.8 90.57,172.8\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"51.41,55.33 364.67,211.96 51.41,211.96\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"51.41,201.96 61.41,201.96 61.41,211.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"51.41,86.48 59.41,86.48 59.41,94.48\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"129.73,125.64 137.73,125.64 137.73,133.64\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"51.41\" cy=\"55.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.41\" y=\"46.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"364.67\" cy=\"211.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.67\" y=\"216.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"51.41\" cy=\"211.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.41\" y=\"225.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"51.41\" cy=\"94.48\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"35.41\" y=\"99.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"129.73\" cy=\"94.48\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"133.73\" y=\"85.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"129.73\" cy=\"133.64\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"115.73\" y=\"148.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">R</text><circle cx=\"208.04\" cy=\"133.64\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"213.04\" y=\"125.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text></svg>",
          "caption": "标出展开图上的关键格点 $D$、$P$、$R$、$Q$，得到 $\\triangle ADP\\sim\\triangle PRQ\\sim\\triangle ACB$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "顶部小直角三角形 $\\triangle ADP$（$DP=2$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "中间基准直角三角形 $\\triangle PRQ$（$PR=1$，$RQ=2$，含蓝色点 $R$、$Q$ 与直角 $\\angle PRQ$）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "辅助标注点 $D$、$P$ 与直角 $\\angle ADP$"
            }
          ]
        }
      ],
      "check": "从点 $Q$ 往右看：$Q$ 离 $BC$ 的高度是 $2$（两格），由直角边比 $1:2$ 得 $Q$ 垂足到点 $B$ 的水平距离是 $2\\times2=4$，加上 $Q$ 离 $AC$ 的水平距离 $4$，得 $BC=4+4=8$，与前面一致。",
      "pitfalls": [
        "把左下角 $1\\times2$ 的空白长方形误数成展开图的小正方形，会数错 $DC$ 或 $RQ$ 的格数。先数清展开图恰好有 $6$ 个小正方形，左下角紧挨直角 $\\angle C$ 的部分是空白。"
      ],
      "summary": "直角三角形内接方格图形求边长，先找到斜边上两个格点夹出的小直角三角形，用这个小直角三角形的两直角边之比去相似求解大三角形的直角边。"
    },
    "16": {
      "answer": "$10-5\\sqrt{2}$",
      "knowledge": [
        {
          "name": "平移的性质与相似三角形面积比",
          "content": "图形平移后，对应边互相平行（$A'C'\\parallel AC$）；两个相似三角形面积的比等于相似比的平方。已知面积比求边长时，要把面积比开平方得到相似比。"
        }
      ],
      "keys": [
        {
          "q": "沿 $AB$ 边平移到 $\\triangle A'B'C'$",
          "m": "平移得到 $A'C'\\parallel AC$，从而重叠部分的小三角形与 $\\triangle ABC$ 相似，且移动的距离就是 $AA'$。",
          "at": [
            [
              1,
              "$\\because\\triangle A'B'C'$ 是由 $\\triangle ABC$ 沿 $AB$ 边平移得到的"
            ]
          ]
        },
        {
          "q": "面积是 $\\triangle ABC$ 面积的一半",
          "m": "重叠三角形与 $\\triangle ABC$ 的面积比是 $\\dfrac{1}{2}$，开平方得到边长比 $\\dfrac{A'B}{AB}=\\dfrac{\\sqrt{2}}{2}$。",
          "at": [
            [
              2,
              "$\\because$ 重叠部分 $\\triangle A'BE$ 的面积是 $\\triangle ABC$ 面积的一半"
            ]
          ]
        },
        {
          "q": "$AB=10$",
          "m": "代入边长比求出 $A'B$ 后，再用 $AB-A'B$ 求 $AA'$。",
          "at": [
            [
              2,
              "$A'B=10\\times\\dfrac{\\sqrt{2}}{2}=5\\sqrt{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "移动的距离 $AA'$",
          "m": "题目问的是 $AA'$，不是重叠的底边 $A'B$。"
        }
      ],
      "idea": "先由平移得到 $A'C'\\parallel AC$ 证出重叠三角形与 $\\triangle ABC$ 相似，再由面积比等于相似比的平方算出 $A'B$，最后用 $AB-A'B$ 求 $AA'$。",
      "steps": [
        {
          "title": "证明重叠三角形与 $\\triangle ABC$ 相似",
          "work": [
            "设线段 $A'C'$ 与线段 $BC$ 相交于点 $E$，则重叠部分是 $\\triangle A'BE$",
            "$\\because\\triangle A'B'C'$ 是由 $\\triangle ABC$ 沿 $AB$ 边平移得到的",
            "$\\therefore A'C'\\parallel AC$（平移前后对应线段平行）",
            "$\\therefore\\angle EA'B=\\angle CAB$（两直线平行，同位角相等）",
            "又 $\\angle B=\\angle B$（公共角）",
            "$\\therefore\\triangle A'BE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "题目给出两个三角形的面积关系，先证明 $\\triangle A'BE$ 与 $\\triangle ABC$ 相似，才能把面积比转化成边长比。"
        },
        {
          "title": "由面积比求 $A'B$ 和 $AA'$",
          "work": [
            "$\\because$ 重叠部分 $\\triangle A'BE$ 的面积是 $\\triangle ABC$ 面积的一半",
            "$\\therefore\\dfrac{S_{\\triangle A'BE}}{S_{\\triangle ABC}}=\\dfrac{1}{2}$",
            "$\\because\\triangle A'BE\\sim\\triangle ABC$",
            "$\\therefore\\left(\\dfrac{A'B}{AB}\\right)^2=\\dfrac{S_{\\triangle A'BE}}{S_{\\triangle ABC}}=\\dfrac{1}{2}$（相似三角形面积的比等于相似比的平方）",
            "$\\therefore\\dfrac{A'B}{AB}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$（边长为正数，取算术平方根并分母有理化）",
            "$A'B=10\\times\\dfrac{\\sqrt{2}}{2}=5\\sqrt{2}$（代入 $AB=10$）",
            "$\\because$ 点 $A'$ 在线段 $AB$ 上",
            "$\\therefore AA'=AB-A'B=10-5\\sqrt{2}$"
          ],
          "why": "先求出相似三角形的对应边 $A'B$，再看线段 $AB$ 由 $AA'$ 和 $A'B$ 两段拼成，相减就得到移动的距离 $AA'$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore AA'=AB-A'B=10-5\\sqrt{2}$"
      ],
      "check": "反推检验：若 $AA'=10-5\\sqrt{2}$，则 $A'B=5\\sqrt{2}$，相似比为 $\\dfrac{5\\sqrt{2}}{10}=\\dfrac{\\sqrt{2}}{2}$，面积比为 $\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2=\\dfrac{2}{4}=\\dfrac{1}{2}$，与已知条件吻合。",
      "pitfalls": [
        "算出 $A'B=5\\sqrt{2}$ 就当成最终答案，忘记求 $AA'=AB-A'B$。",
        "把面积比直接当成边长比，算出 $A'B=5$、$AA'=5$。面积比是相似比的平方，必须先开平方。"
      ],
      "summary": "平移重叠求移动距离：先证重叠三角形与原三角形相似，将面积比开平方求重叠边，再用原边长减去重叠边。"
    },
    "17": {
      "answer": "$\\dfrac{10}{3}$",
      "knowledge": [
        {
          "name": "折叠的性质",
          "content": "折叠前后的两个图形全等，对应边相等、对应角相等，折痕平分对应角。连续多次折叠时，先用字母标出边长，把所有能转到同一条线段上的长度拼在一起。"
        },
        {
          "name": "直角三角形中 $30^\\circ$ 角的性质与相似三角形",
          "content": "直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半；两角分别相等的两个三角形相似，对应边成比例。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "四条边相等，对边平行，邻角互补；由 $\\angle A=60^\\circ$ 可得 $\\angle B=\\angle D=120^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ],
            [
              3,
              "$\\because$ 菱形 $ABCD$ 中 $CD\\parallel AB$"
            ]
          ]
        },
        {
          "q": "点 $A$ 的对应点 $A'$ 与点 $D'$ 重合",
          "m": "两段折叠过来的边在 $CF$ 上首尾相连，于是 $CF=CD'+D'F=CD+AF$。",
          "at": [
            [
              1,
              "$CF=CD'+D'F=2x+a$"
            ]
          ]
        },
        {
          "q": "$\\angle A=60^\\circ$",
          "m": "过点 $C$ 作 $AB$ 延长线的垂线 $CH$ 后，得到含 $60^\\circ$ 角的直角三角形 $\\triangle CBH$，且 $\\angle B=\\angle D=120^\\circ$。",
          "at": [
            [
              2,
              "$\\therefore\\angle CBH=\\angle A=60^\\circ$"
            ],
            [
              3,
              "$\\therefore\\angle B=\\angle D=180^\\circ-60^\\circ=120^\\circ$"
            ]
          ]
        },
        {
          "q": "$FG=2$",
          "m": "代入相似三角形 $\\triangle ECD'\\sim\\triangle GFB'$ 的边长比，算出 $CE$。",
          "at": [
            [
              3,
              "$\\dfrac{2}{CE}=\\dfrac{3}{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$CE$ 的值",
          "m": "先算出 $B'F$ 与 $CD'$ 的比值，再用相似求出 $CE$。"
        }
      ],
      "idea": "设菱形边长为 $2x$、$AF=a$，过点 $C$ 作 $CH\\perp AB$ 的延长线于点 $H$，在 $\\text{Rt}\\triangle FCH$ 中用勾股定理求出 $a=\\dfrac{4}{5}x$，得到 $B'F=\\dfrac{6}{5}x$；再由平行线和折叠角平分证 $\\triangle ECD'\\sim\\triangle GFB'$，用对应边比算出 $CE$。",
      "steps": [
        {
          "title": "由三次折叠写出相等的线段，用字母表示 $CF$ 和 $B'F$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore AB=BC=CD=DA$，$AD\\parallel BC$，$CD\\parallel AB$",
            "设菱形边长为 $2x$（$x>0$），$AF=a$（$0<a<2x$），则 $BF=AB-AF=2x-a$",
            "由第一次折叠（沿 $CE$）得 $CD'=CD=2x$；由第二次折叠（沿 $EF$）得 $A'F=AF=a$",
            "$\\because$ 点 $A'$ 与点 $D'$ 重合且点 $D'$ 在线段 $CF$ 上",
            "$\\therefore D'F=A'F=a$，$CF=CD'+D'F=2x+a$",
            "由第三次折叠（沿 $FG$）得 $B'F=BF=2x-a$"
          ],
          "why": "点 $A'$ 与点 $D'$ 重合在 $CF$ 上，恰好把 $CF$ 拼成了 $CD+AF$，设出 $2x$ 和 $a$ 后就能把 $CF$、$BF$、$B'F$ 都表示出来。"
        },
        {
          "title": "作高 $CH\\perp AB$ 延长线，用勾股定理求 $a$ 与 $x$ 的关系",
          "work": [
            "过点 $C$ 作 $CH\\perp AB$ 的延长线于点 $H$（图中红色虚线）",
            "$\\because AD\\parallel BC$，$\\angle A=60^\\circ$",
            "$\\therefore\\angle CBH=\\angle A=60^\\circ$（两直线平行，同位角相等）",
            "在 $\\text{Rt}\\triangle CBH$ 中，$\\angle BCH=90^\\circ-60^\\circ=30^\\circ$",
            "$\\therefore BH=\\dfrac{1}{2}BC=\\dfrac{1}{2}\\times2x=x$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
            "$CH=\\sqrt{BC^2-BH^2}=\\sqrt{(2x)^2-x^2}=\\sqrt{3}x$（勾股定理）",
            "$\\therefore FH=FB+BH=(2x-a)+x=3x-a$",
            "在 $\\text{Rt}\\triangle FCH$ 中，$FH^2+CH^2=CF^2$（勾股定理）",
            "$(3x-a)^2+(\\sqrt{3}x)^2=(2x+a)^2$",
            "$9x^2-6ax+a^2+3x^2=4x^2+4ax+a^2$（展开完全平方）",
            "$12x^2-6ax=4x^2+4ax$（两边消去 $a^2$）",
            "$8x^2=10ax$（移项、合并同类项）",
            "$a=\\dfrac{4}{5}x$（$x>0$，两边同时除以 $10x$）",
            "$\\therefore B'F=BF=2x-\\dfrac{4}{5}x=\\dfrac{6}{5}x$"
          ],
          "why": "$CF$ 和 $BF$ 都含同一个未知数 $a$，在 $\\triangle CBF$ 里作高 $CH$ 造出直角三角形 $FCH$，用勾股定理消掉 $a^2$ 就能解出 $a$。"
        },
        {
          "title": "证明 $\\triangle ECD'\\sim\\triangle GFB'$，求 $CE$",
          "work": [
            "$\\because$ 菱形 $ABCD$ 中 $CD\\parallel AB$，$\\angle A=60^\\circ$",
            "$\\therefore\\angle B=\\angle D=180^\\circ-60^\\circ=120^\\circ$（两直线平行，同旁内角互补；菱形的对角相等）",
            "$\\angle DCF=\\angle BFC$（两直线平行，内错角相等）",
            "由第一次折叠得 $\\angle ED'C=\\angle D=120^\\circ$，$\\angle ECD=\\angle ECD'=\\dfrac{1}{2}\\angle DCF$",
            "由第三次折叠得 $\\angle FB'G=\\angle B=120^\\circ$，$\\angle GFB=\\angle GFB'=\\dfrac{1}{2}\\angle BFC$",
            "$\\therefore\\angle ED'C=\\angle FB'G=120^\\circ$，$\\angle ECD'=\\angle GFB'$（图中两个绿色角）",
            "$\\therefore\\triangle ECD'\\sim\\triangle GFB'$（两角分别相等的两个三角形相似，见图中蓝色与橙色三角形）",
            "$\\therefore\\dfrac{FG}{CE}=\\dfrac{B'F}{CD'}$（相似三角形的对应边成比例）",
            "$\\dfrac{2}{CE}=\\dfrac{\\frac{6}{5}x}{2x}$（代入 $FG=2$，$B'F=\\dfrac{6}{5}x$，$CD'=2x$）",
            "$\\dfrac{2}{CE}=\\dfrac{3}{5}$（约去 $x$ 并化简）",
            "$3CE=10$（交叉相乘）",
            "$CE=\\dfrac{10}{3}$"
          ],
          "why": "折痕 $CE$ 和 $FG$ 恰好各平分一对相等的内错角，且两个折过来的角都是 $120^\\circ$，所以 $\\triangle ECD'$ 与 $\\triangle GFB'$ 相似，把 $FG=2$ 直接联系到 $CE$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$CE=\\dfrac{10}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 300.47\"><polygon points=\"105.94,145.14 382.78,49.24 208.77,186.24\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"305.27,183.5 139.16,241.04 243.57,158.84\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"50.58\" y1=\"241.04\" x2=\"105.94\" y2=\"145.14\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.94\" y1=\"145.14\" x2=\"161.31\" y2=\"49.24\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"161.31\" y1=\"49.24\" x2=\"382.78\" y2=\"49.24\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.58\" y1=\"241.04\" x2=\"139.16\" y2=\"241.04\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.16\" y1=\"241.04\" x2=\"272.05\" y2=\"241.04\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272.05\" y1=\"241.04\" x2=\"305.27\" y2=\"183.5\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.78\" y1=\"49.24\" x2=\"305.27\" y2=\"183.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.78\" y1=\"49.24\" x2=\"105.94\" y2=\"145.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.94\" y1=\"145.14\" x2=\"139.16\" y2=\"241.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.78\" y1=\"49.24\" x2=\"139.16\" y2=\"241.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.94\" y1=\"145.14\" x2=\"208.77\" y2=\"186.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.16\" y1=\"241.04\" x2=\"305.27\" y2=\"183.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"243.57\" y1=\"158.84\" x2=\"305.27\" y2=\"183.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272.05\" y1=\"241.04\" x2=\"382.78\" y2=\"241.04\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.78\" y1=\"49.24\" x2=\"382.78\" y2=\"241.04\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"382.78,231.04 372.78,231.04 372.78,241.04\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M349.78,75.22 A42,42 0 0,1 343.09,62.99\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M172.16,215.06 A42,42 0 0,1 178.85,227.29\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"50.58\" cy=\"241.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.58\" y=\"247.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"272.05\" cy=\"241.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"268.05\" y=\"258.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"382.78\" cy=\"49.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"388.78\" y=\"45.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"161.31\" cy=\"49.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"146.31\" y=\"45.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"105.94\" cy=\"145.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"89.94\" y=\"149.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"139.16\" cy=\"241.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"135.16\" y=\"258.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"305.27\" cy=\"183.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"312.27\" y=\"191.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"208.77\" cy=\"186.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.5\" y=\"164.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\">D'(A')</text><circle cx=\"243.57\" cy=\"158.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"227.57\" y=\"148.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B'</text><circle cx=\"382.78\" cy=\"241.04\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"388.78\" y=\"247.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "过点 $C$ 作 $CH\\perp AB$ 的延长线于点 $H$，并找出相似三角形 $\\triangle ECD'$ 与 $\\triangle GFB'$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线：延长 $AB$ 并作 $CH\\perp AB$ 于点 $H$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "相似三角形 $\\triangle ECD'$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似三角形 $\\triangle GFB'$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的对应角 $\\angle ECD'=\\angle GFB'$"
            }
          ]
        }
      ],
      "check": "把 $a=\\dfrac{4}{5}x$ 代回 $\\text{Rt}\\triangle FCH$ 验算：$FH=3x-\\dfrac{4}{5}x=\\dfrac{11}{5}x$，$CH=\\sqrt{3}x$，$CF=2x+\\dfrac{4}{5}x=\\dfrac{14}{5}x$，$FH^2+CH^2=\\dfrac{121}{25}x^2+\\dfrac{75}{25}x^2=\\dfrac{196}{25}x^2=\\left(\\dfrac{14}{5}x\\right)^2=CF^2$，完全成立。",
      "pitfalls": [
        "找不到 $a$ 和 $x$ 的方程而卡住。看到菱形 $60^\\circ$ 角，作高 $CH$ 构造直角三角形就能列出勾股方程。",
        "写相似比例式时把对应边弄反，错写成 $\\dfrac{FG}{CE}=\\dfrac{CD'}{B'F}$，会算成 $CE=\\dfrac{6}{5}$。按 $\\triangle ECD'\\sim\\triangle GFB'$，$EC$ 对 $GF$，$CD'$ 对 $FB'$。"
      ],
      "summary": "菱形折叠求折痕长：先用折叠拼线段、借 $60^\\circ$ 角作高列勾股方程求边的比，再用折痕平分内错角证相似。"
    },
    "18": {
      "answer": "$BC=8$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组对应边成比例，并且它们的夹角相等，那么这两个三角形相似。当两条边长不按“左对左、右对右”成比例时，要交换顺序试一试“左对右、右对左”。"
        }
      ],
      "keys": [
        {
          "q": "$BD=7$，$AD=3$",
          "m": "点 $D$ 在 $AB$ 上，两段相加得到整条边 $AB=3+7=10$。",
          "at": [
            [
              1,
              "$\\therefore AB=AD+BD=3+7=10$"
            ]
          ]
        },
        {
          "q": "$AE=5$，$AC=6$",
          "m": "算出 $\\dfrac{AD}{AC}=\\dfrac{3}{6}=\\dfrac{1}{2}$，$\\dfrac{AE}{AB}=\\dfrac{5}{10}=\\dfrac{1}{2}$，两边交叉对应成比例。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AD}{AC}=\\dfrac{3}{6}=\\dfrac{1}{2}$"
            ],
            [
              1,
              "$\\dfrac{AE}{AB}=\\dfrac{5}{10}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$DE=4$",
          "m": "代入相似比 $\\dfrac{DE}{BC}=\\dfrac{1}{2}$ 就能求出 $BC$。",
          "at": [
            [
              2,
              "$\\dfrac{4}{BC}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $BC$ 的长",
          "m": "先证 $\\triangle ADE\\sim\\triangle ACB$，再由对应边成比例求 $BC$。"
        }
      ],
      "idea": "先算出 $AB=10$，发现 $\\dfrac{AD}{AC}=\\dfrac{AE}{AB}=\\dfrac{1}{2}$ 且有公共角 $\\angle A$，证出 $\\triangle ADE\\sim\\triangle ACB$ 后求出 $BC$。",
      "steps": [
        {
          "title": "证明 $\\triangle ADE\\sim\\triangle ACB$",
          "work": [
            "$\\because AD=3$，$BD=7$，点 $D$ 在线段 $AB$ 上",
            "$\\therefore AB=AD+BD=3+7=10$",
            "$\\because AD=3$，$AC=6$，$AE=5$，$AB=10$",
            "$\\therefore\\dfrac{AD}{AC}=\\dfrac{3}{6}=\\dfrac{1}{2}$，$\\dfrac{AE}{AB}=\\dfrac{5}{10}=\\dfrac{1}{2}$",
            "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$",
            "又 $\\angle DAE=\\angle CAB$（公共角）",
            "$\\therefore\\triangle ADE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "题目只给边长没有给平行线，且 $\\dfrac{AD}{AB}=\\dfrac{3}{10}\\ne\\dfrac{5}{6}=\\dfrac{AE}{AC}$，所以换一个方向配对，让 $AD$ 对应 $AC$、$AE$ 对应 $AB$。"
        },
        {
          "title": "由对应边成比例求 $BC$",
          "work": [
            "$\\because\\triangle ADE\\sim\\triangle ACB$",
            "$\\therefore\\dfrac{DE}{CB}=\\dfrac{AD}{AC}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{BC}=\\dfrac{1}{2}$（代入 $DE=4$）",
            "$BC=8$（交叉相乘）"
          ],
          "why": "在 $\\triangle ADE\\sim\\triangle ACB$ 中，$D$ 对 $C$、$E$ 对 $B$，所以 $DE$ 对应 $CB$（即 $BC$）。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$BC=8$"
      ],
      "check": "看三边长度：$\\triangle ADE$ 三边为 $3,4,5$，$\\triangle ACB$ 三边为 $6,8,10$，恰好都是勾股数且各边长翻倍，正确。",
      "pitfalls": [
        "误以为 $DE\\parallel BC$ 而写 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$，会错算成 $BC=\\dfrac{40}{3}$。题目没有给 $DE\\parallel BC$，这里 $AD$ 对应的是 $AC$，不是 $AB$。"
      ],
      "summary": "有公共角的两个三角形没给平行线时，把夹公共角的两边交换顺序算比值，常常能用“两边成比例且夹角相等”证相似。"
    },
    "19": {
      "answer": "$AD=\\dfrac{16}{5}\\text{ cm}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个三角形有两对角分别相等就相似。写相似符号时要把相等角的顶点放在相同位置，这样写出的对应边比例才不会颠倒。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ABC=\\angle ADB=90^\\circ$",
          "m": "第一对相等的角，直角顶点 $B$ 对应直角顶点 $D$。",
          "at": [
            [
              1,
              "$\\because\\angle ABC=\\angle ADB=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle C=\\angle ABD$",
          "m": "第二对相等的角，顶点 $C$ 对应顶点 $B$，两对角就能证相似。",
          "at": [
            [
              1,
              "$\\angle C=\\angle ABD$"
            ]
          ]
        },
        {
          "q": "$AC=5\\text{cm}$，$AB=4\\text{cm}$",
          "m": "$AC$ 是 $\\triangle ABC$ 的斜边，$AB$ 在 $\\triangle ABC$ 中是直角边、在 $\\triangle ADB$ 中是斜边，代入比例式就能求 $AD$。",
          "at": [
            [
              2,
              "$\\dfrac{4}{AD}=\\dfrac{5}{4}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $AD$ 的长",
          "m": "结果别忘了写单位 $\\text{cm}$。"
        }
      ],
      "idea": "由已知的两对相等的角直接证明 $\\triangle ABC\\sim\\triangle ADB$，再按对应顶点顺序写出比例式求 $AD$。",
      "steps": [
        {
          "title": "证明 $\\triangle ABC\\sim\\triangle ADB$",
          "work": [
            "在 $\\triangle ABC$ 和 $\\triangle ADB$ 中",
            "$\\because\\angle ABC=\\angle ADB=90^\\circ$（已知）",
            "$\\angle C=\\angle ABD$（已知）",
            "$\\therefore\\triangle ABC\\sim\\triangle ADB$（两角分别相等的两个三角形相似）"
          ],
          "why": "两对相等的角题目已经直接给出，注意按对应顶点写顺序：$B$ 对 $D$，$C$ 对 $B$，剩下的 $A$ 对 $A$。"
        },
        {
          "title": "由对应边成比例求 $AD$",
          "work": [
            "$\\because\\triangle ABC\\sim\\triangle ADB$",
            "$\\therefore\\dfrac{AB}{AD}=\\dfrac{AC}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{AD}=\\dfrac{5}{4}$（代入 $AC=5\\text{ cm}$，$AB=4\\text{ cm}$）",
            "$5AD=16$（交叉相乘）",
            "$AD=\\dfrac{16}{5}\\text{ cm}$（两边同时除以 $5$）"
          ],
          "why": "$AB$ 既是 $\\triangle ABC$ 的直角边，又是 $\\triangle ADB$ 的斜边，写比例式时 $AB$ 出现两次，正好连起已知的 $AC$ 和所求的 $AD$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$AD=\\dfrac{16}{5}\\text{ cm}$"
      ],
      "check": "先求 $BC=\\sqrt{5^2-4^2}=3\\text{ cm}$，由 $\\dfrac{BD}{BC}=\\dfrac{AB}{AC}$ 得 $BD=\\dfrac{12}{5}\\text{ cm}$，在 $\\text{Rt}\\triangle ADB$ 中 $AD^2+BD^2=\\left(\\dfrac{16}{5}\\right)^2+\\left(\\dfrac{12}{5}\\right)^2=\\dfrac{256+144}{25}=16=AB^2$，满足勾股定理。",
      "pitfalls": [
        "没有按对应顶点写比例，误把 $\\triangle ABC$ 的斜边 $AC$ 和 $\\triangle ADB$ 的直角边 $AD$ 当成对应边，列成 $\\dfrac{AC}{AD}=\\dfrac{AB}{AB}$ 会直接出错。"
      ],
      "summary": "证完相似后，严格照着字母的第 1、2、3 位顺序找对应边，避免把斜边和直角边配错。"
    },
    "20": {
      "answer": "$DE=3$，$CE=\\dfrac{12}{5}$",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例。利用两组平行线可以接力把一边上的比传到另一边上。"
        },
        {
          "name": "平行四边形的判定与性质",
          "content": "两组对边分别平行的四边形是平行四边形，平行四边形的对边相等。常用来把三角形内部的线段换成底边上的一段。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "把 $AD:DB=3:2$ 传到边 $AC$ 上，得到 $AE:CE=3:2$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ],
            [
              2,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$EF\\parallel AB$",
          "m": "既把 $AE:CE=3:2$ 传到边 $BC$ 上求 $BF$，又和 $DE\\parallel BC$ 一起围出平行四边形 $BDEF$。",
          "at": [
            [
              2,
              "$\\because EF\\parallel AB$"
            ],
            [
              2,
              "$EF\\parallel AB$"
            ]
          ]
        },
        {
          "q": "$AD:DB=3:2$",
          "m": "推出 $AE:CE=3:2$，从而 $CE$ 占 $AC$ 的 $\\dfrac{2}{5}$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AE}{CE}=\\dfrac{AD}{DB}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "q": "$FC=2$，$AC=6$",
          "m": "$AC=6$ 用来求 $CE$，$FC=2$ 用来求 $BF$（也就是 $DE$）。",
          "at": [
            [
              1,
              "$\\therefore 3k+2k=6$"
            ],
            [
              2,
              "$\\dfrac{BF}{2}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $DE$ 和 $CE$ 长",
          "m": "两个长度都要算出，不要漏求其中一个。"
        }
      ],
      "idea": "先用 $DE\\parallel BC$ 把 $AD:DB$ 传到 $AC$ 上求出 $CE$，再用 $EF\\parallel AB$ 把比传到 $BC$ 上求出 $BF$，最后由平行四边形 $BDEF$ 得到 $DE=BF$。",
      "steps": [
        {
          "title": "由 $DE\\parallel BC$ 求 $CE$",
          "work": [
            "$\\because DE\\parallel BC$",
            "$\\therefore\\dfrac{AE}{CE}=\\dfrac{AD}{DB}=\\dfrac{3}{2}$（平行于三角形一边的直线截其他两边，所得对应线段成比例）",
            "设 $AE=3k$（$k>0$），则 $CE=2k$",
            "$\\because AE+CE=AC=6$",
            "$\\therefore 3k+2k=6$",
            "$5k=6$（合并同类项）",
            "$k=\\dfrac{6}{5}$（两边同时除以 $5$）",
            "$\\therefore CE=2k=2\\times\\dfrac{6}{5}=\\dfrac{12}{5}$"
          ],
          "why": "已知 $AC$ 的总长和两段的比 $AE:CE=3:2$，设份数 $k$ 最不容易算错。"
        },
        {
          "title": "由 $EF\\parallel AB$ 和平行四边形 $BDEF$ 求 $DE$",
          "work": [
            "$\\because EF\\parallel AB$",
            "$\\therefore\\dfrac{BF}{FC}=\\dfrac{AE}{CE}=\\dfrac{3}{2}$（平行于三角形一边的直线截其他两边，所得对应线段成比例）",
            "$\\dfrac{BF}{2}=\\dfrac{3}{2}$（代入 $FC=2$）",
            "$BF=3$（两边同时乘 $2$）",
            "$\\because DE\\parallel BC$，$EF\\parallel AB$",
            "$\\therefore$ 四边形 $BDEF$ 是平行四边形（两组对边分别平行的四边形是平行四边形）",
            "$\\therefore DE=BF=3$（平行四边形的对边相等）"
          ],
          "why": "题目给了底边上的 $FC=2$，先求出 $BF$，再用平行四边形对边相等就把 $BF$ 换成了 $DE$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore DE=BF=3$"
      ],
      "check": "用 $\\triangle ADE\\sim\\triangle ABC$ 验 $DE$：$BC=BF+FC=3+2=5$，$\\dfrac{DE}{BC}=\\dfrac{AD}{AB}=\\dfrac{3}{5}$，得 $DE=\\dfrac{3}{5}\\times5=3$，一致。",
      "pitfalls": [
        "求 $CE$ 时把 $CE$ 当成占 $AC$ 的 $\\dfrac{3}{5}$，错算成 $\\dfrac{18}{5}$。$AD$ 在上面、$DB$ 在下面，所以 $AE:CE=3:2$，$CE$ 对应的是 $2$ 份。"
      ],
      "summary": "三角形里同时出现两条平行于两边的截线，先用平行线接力传递线段比，再用中间的平行四边形转化边长。"
    },
    "21": {
      "answer": "（1）$\\triangle AEF\\sim\\triangle CDF$（证明见步骤）；（2）$AC=21$",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等。对边平行用来证相似，对边相等用来把一边上的比例转成与对边的比。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似；相似三角形的对应边成比例。"
        }
      ],
      "keys": [
        {
          "q": "$\\square ABCD$",
          "m": "推出 $AB\\parallel CD$ 且 $AB=CD$，第（1）问用平行证相似，第（2）问用相等求 $AE:CD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              2,
              "$\\therefore CD=AB=5k$"
            ]
          ]
        },
        {
          "q": "$AE:EB=2:3$",
          "m": "$AE$ 占 $2$ 份、$EB$ 占 $3$ 份，整条边 $AB$ 占 $5$ 份，所以 $AE:CD=2:5$。",
          "at": [
            [
              2,
              "$\\because AE:EB=2:3$"
            ]
          ]
        },
        {
          "q": "$AF=6$",
          "m": "代入 $\\dfrac{AF}{CF}=\\dfrac{2}{5}$ 求出 $CF$，再加 $AF$ 得 $AC$。",
          "at": [
            [
              2,
              "$\\dfrac{6}{CF}=\\dfrac{2}{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle AEF\\sim\\triangle CDF$",
          "m": "由 $AB\\parallel CD$ 找两对相等的内错角。"
        },
        {
          "goal": true,
          "q": "求 $AC$",
          "m": "先求 $CF$，再算 $AC=AF+CF$。"
        }
      ],
      "idea": "第（1）问用 $AB\\parallel CD$ 找两对内错角相等证相似；第（2）问把 $AE:EB=2:3$ 转化成 $AE:CD=2:5$，用第（1）问的相似求出 $CF$，再与 $AF$ 相加。",
      "steps": [
        {
          "title": "（1）由平行找内错角，证明 $\\triangle AEF\\sim\\triangle CDF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AB\\parallel CD$（平行四边形的对边平行）",
            "$\\because$ 点 $E$ 在边 $AB$ 上",
            "$\\therefore AE\\parallel CD$",
            "$\\therefore\\angle EAF=\\angle DCF$，$\\angle AEF=\\angle CDF$（两直线平行，内错角相等）",
            "$\\therefore\\triangle AEF\\sim\\triangle CDF$（两角分别相等的两个三角形相似）"
          ],
          "why": "平行四边形对边平行，两条线段 $AC$ 和 $DE$ 相交于点 $F$，直接形成典型的“X 型”相似。"
        },
        {
          "title": "（2）先求 $\\dfrac{AE}{CD}$，再求 $CF$ 和 $AC$",
          "work": [
            "$\\because AE:EB=2:3$",
            "设 $AE=2k$（$k>0$），则 $EB=3k$，$AB=AE+EB=5k$",
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore CD=AB=5k$（平行四边形的对边相等）",
            "$\\therefore\\dfrac{AE}{CD}=\\dfrac{2k}{5k}=\\dfrac{2}{5}$",
            "$\\because\\triangle AEF\\sim\\triangle CDF$（第（1）问已证）",
            "$\\therefore\\dfrac{AF}{CF}=\\dfrac{AE}{CD}=\\dfrac{2}{5}$（相似三角形的对应边成比例）",
            "$\\dfrac{6}{CF}=\\dfrac{2}{5}$（代入 $AF=6$）",
            "$2CF=30$（交叉相乘）",
            "$CF=15$（两边同时除以 $2$）",
            "$\\because$ 点 $F$ 在线段 $AC$ 上",
            "$\\therefore AC=AF+CF=6+15=21$"
          ],
          "why": "第（1）问的相似比是 $\\dfrac{AE}{CD}$，不能直接拿 $\\dfrac{AE}{EB}=\\dfrac{2}{3}$ 来当相似比，必须先把 $CD$ 换成整条边 $AB$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore AC=AF+CF=6+15=21$"
      ],
      "check": "反代检验：$AF=6$，$CF=15$，则 $\\dfrac{AF}{CF}=\\dfrac{6}{15}=\\dfrac{2}{5}$，恰好等于 $\\dfrac{AE}{CD}=\\dfrac{2}{5}$，且 $6+15=21$，正确。",
      "pitfalls": [
        "把 $AE:EB=2:3$ 错当成 $AE:CD=2:3$，会错算出 $CF=9$、$AC=15$。$CD$ 等于 $AB=AE+EB$，占 $5$ 份。",
        "求出 $CF=15$ 就停笔，忘记题目要求的是整条对角线 $AC=AF+CF$。"
      ],
      "summary": "平行四边形中“X 型”相似求对角线，关键是把边上的分段比化成“一段比整边”，最后把对角线两段相加。"
    },
    "22": {
      "answer": "（1）$x=\\dfrac{10}{3}$；（2）能相似，$AP$ 的长为 $\\dfrac{40}{9}\\text{ cm}$ 或 $20\\text{ cm}$",
      "knowledge": [
        {
          "name": "等腰三角形的性质与相似三角形分类讨论",
          "content": "等腰三角形的两个底角相等（等边对等角）。题目问“$\\triangle APQ$ 与 $\\triangle CQB$ 能否相似”且没有写符号“$\\sim$”时，顶点的对应关系没有固定，需要按夹等角的两边对应顺序分情况讨论。"
        }
      ],
      "keys": [
        {
          "q": "$BA=BC=20\\text{cm}$，$AC=30\\text{cm}$",
          "m": "三角形是等腰三角形，得到 $\\angle A=\\angle C$，并且确定两边的总长。",
          "at": [
            [
              1,
              "$AB=20\\text{ cm}$，$AC=30\\text{ cm}$"
            ],
            [
              3,
              "$\\because BA=BC$"
            ]
          ]
        },
        {
          "q": "沿 $AB$ 以 $4\\text{cm/s}$ 的速度向点 $B$ 运动",
          "m": "$AP=4x$，点 $P$ 到达终点 $B$ 需要 $20\\div4=5\\text{ s}$。",
          "at": [
            [
              1,
              "$AP=4x$，点 $P$ 到达点 $B$ 需 $20\\div4=5\\text{ s}$"
            ]
          ]
        },
        {
          "q": "沿 $CA$ 以 $3\\text{cm/s}$ 的速度向点 $A$ 运动",
          "m": "$CQ=3x$，剩下的 $AQ=30-3x$，点 $Q$ 到达终点 $A$ 需要 $30\\div3=10\\text{ s}$。",
          "at": [
            [
              1,
              "$CQ=3x$，$AQ=30-3x$，点 $Q$ 到达点 $A$ 需 $30\\div3=10\\text{ s}$"
            ]
          ]
        },
        {
          "q": "当其中一点到达终点时，另一点也停止运动",
          "m": "点 $P$ 先到达，所以时间范围是 $0<x\\le5$，解出的 $x$ 必须在这个范围内才保留。",
          "at": [
            [
              1,
              "$\\therefore$ 运动时间 $x$ 满足 $0<x\\le5$"
            ],
            [
              3,
              "满足 $0<x\\le5$"
            ]
          ]
        },
        {
          "q": "$PQ\\parallel BC$",
          "m": "直接推出 $\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$，列出关于 $x$ 的方程。",
          "at": [
            [
              2,
              "$\\because PQ\\parallel BC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $x$ 的值",
          "m": "解出 $x$ 后检验是否满足 $0<x\\le5$。"
        },
        {
          "goal": true,
          "q": "$\\triangle APQ$ 与 $\\triangle CQB$ 能否相似？若能，求出 $AP$ 的长",
          "m": "没有写“$\\sim$”，要分两种对应顺序讨论，并且算出 $x$ 后还要乘 $4$ 求 $AP$。"
        }
      ],
      "idea": "先用 $x$ 表示 $AP$、$CQ$、$AQ$ 并定出 $0<x\\le5$。第（1）问由 $PQ\\parallel BC$ 列比例式求 $x$；第（2）问由 $BA=BC$ 得 $\\angle A=\\angle C$，分 $\\triangle APQ\\sim\\triangle CQB$ 和 $\\triangle APQ\\sim\\triangle CBQ$ 两种情况列方程求 $x$ 和 $AP$。",
      "steps": [
        {
          "title": "用 $x$ 表示线段长，确定 $x$ 的范围",
          "work": [
            "已知 $AB=20\\text{ cm}$，$AC=30\\text{ cm}$，运动时间为 $x\\text{ s}$",
            "由题意得 $AP=4x$，点 $P$ 到达点 $B$ 需 $20\\div4=5\\text{ s}$",
            "$CQ=3x$，$AQ=30-3x$，点 $Q$ 到达点 $A$ 需 $30\\div3=10\\text{ s}$",
            "$\\because$ 点 $P$ 先到达终点",
            "$\\therefore$ 运动时间 $x$ 满足 $0<x\\le5$"
          ],
          "why": "动点题第一步先确定时间范围，避免后面算出超出停止时间的解却没舍去。"
        },
        {
          "title": "（1）当 $PQ\\parallel BC$ 时求 $x$",
          "work": [
            "$\\because PQ\\parallel BC$",
            "$\\therefore\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$（平行于三角形一边的直线截其他两边，所得对应线段成比例）",
            "$\\dfrac{4x}{20}=\\dfrac{30-3x}{30}$（代入 $AP=4x$，$AB=20$，$AQ=30-3x$，$AC=30$）",
            "$\\dfrac{x}{5}=\\dfrac{10-x}{10}$（两边分别约分）",
            "$2x=10-x$（两边同时乘 $10$）",
            "$3x=10$（移项、合并同类项）",
            "$x=\\dfrac{10}{3}$（两边同时除以 $3$）",
            "检验：$0<\\dfrac{10}{3}\\le5$，符合时间范围，所以 $x=\\dfrac{10}{3}$"
          ],
          "why": "$PQ\\parallel BC$ 直接给出 $\\triangle APQ$ 与 $\\triangle ABC$ 的边成比例，代入含 $x$ 的代数式即可解出一元一次方程。"
        },
        {
          "title": "（2）情况一：$\\triangle APQ\\sim\\triangle CQB$（见图解 1）",
          "work": [
            "$\\because BA=BC$",
            "$\\therefore\\angle A=\\angle C$（等边对等角，图中红色角）",
            "若 $\\triangle APQ\\sim\\triangle CQB$（点 $A$ 对 $C$、$P$ 对 $Q$、$Q$ 对 $B$），则夹等角的两边成比例：",
            "$\\dfrac{AP}{CQ}=\\dfrac{AQ}{CB}$",
            "$\\dfrac{4x}{3x}=\\dfrac{30-3x}{20}$（代入 $AP=4x$，$CQ=3x$，$AQ=30-3x$，$CB=20$）",
            "$\\dfrac{4}{3}=\\dfrac{30-3x}{20}$（$x>0$，左边约去 $x$）",
            "$80=90-9x$（交叉相乘）",
            "$9x=10$（移项、合并同类项）",
            "$x=\\dfrac{10}{9}$（两边同时除以 $9$）",
            "$\\dfrac{10}{9}$ 满足 $0<x\\le5$，此时 $AP=4x=4\\times\\dfrac{10}{9}=\\dfrac{40}{9}\\text{ cm}$"
          ],
          "why": "两个三角形已经有 $\\angle A=\\angle C$，要判定相似需让夹这两个角的两边对应成比例，先讨论 $AP$ 对 $CQ$、$AQ$ 对 $CB$ 的情况。"
        },
        {
          "title": "（2）情况二：$\\triangle APQ\\sim\\triangle CBQ$（见图解 2）",
          "work": [
            "若 $\\triangle APQ\\sim\\triangle CBQ$（点 $A$ 对 $C$、$P$ 对 $B$、$Q$ 对 $Q$），则夹等角的两边成比例：",
            "$\\dfrac{AP}{CB}=\\dfrac{AQ}{CQ}$",
            "$\\dfrac{4x}{20}=\\dfrac{30-3x}{3x}$（代入各线段表达式）",
            "$\\dfrac{x}{5}=\\dfrac{10-x}{x}$（两边分别约分）",
            "$x^2=50-5x$（交叉相乘）",
            "$x^2+5x-50=0$（移项）",
            "$(x+10)(x-5)=0$（因式分解）",
            "$x_1=5$，$x_2=-10$（$x>0$，舍去 $x=-10$）",
            "当 $x=5$ 时，点 $P$ 恰好到达点 $B$，点 $Q$ 到达 $AC$ 的中点（图中绿色短刻度），公共边 $BQ$（图中红色虚线）即 $PQ$，$\\triangle APQ$ 即 $\\triangle ABQ$，与 $\\triangle CBQ$ 全等（也是相似），满足 $0<x\\le5$",
            "此时 $AP=4\\times5=20\\text{ cm}$",
            "综上，$\\triangle APQ$ 与 $\\triangle CQB$ 能相似，$AP$ 的长为 $\\dfrac{40}{9}\\text{ cm}$ 或 $20\\text{ cm}$"
          ],
          "why": "交换夹等角两边的对应顺序，让 $AP$ 对应 $CB$、$AQ$ 对应 $CQ$，再列方程；注意 $x=5$ 是允许的终点时刻且能构成三角形，不能随意舍去。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$AP$ 的长为 $\\dfrac{40}{9}\\text{ cm}$ 或 $20\\text{ cm}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 241.21\"><polygon points=\"45.84,191.04 81.96,159.18 334.79,191.04\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"370.91,191.04 334.79,191.04 208.37,47.69\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"45.84,191.04 208.37,47.69 370.91,191.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"81.96\" y1=\"159.18\" x2=\"334.79\" y2=\"191.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.37\" y1=\"47.69\" x2=\"334.79\" y2=\"191.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60.84,177.81 A20,20 0 0,1 65.84,191.04\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M350.91,191.04 A20,20 0 0,1 355.91,177.81\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"45.84\" cy=\"191.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.84\" y=\"197.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"208.37\" cy=\"47.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"204.37\" y=\"39.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"370.91\" cy=\"191.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.91\" y=\"197.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"81.96\" cy=\"159.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"67.96\" y=\"153.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"334.79\" cy=\"191.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"329.79\" y=\"208.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text></svg>",
          "caption": "第（2）问情况一：$x=\\dfrac{10}{9}$ 时，$\\triangle APQ\\sim\\triangle CQB$（$AP=\\dfrac{40}{9}\\text{ cm}$）",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle APQ$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle CQB$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等的底角 $\\angle A=\\angle C$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 241.21\"><polygon points=\"45.84,191.04 208.37,47.69 208.37,191.04\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"370.91,191.04 208.37,47.69 208.37,191.04\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"45.84,191.04 208.37,47.69 370.91,191.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"208.37\" y1=\"47.69\" x2=\"208.37\" y2=\"191.04\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60.84,177.81 A20,20 0 0,1 65.84,191.04\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M350.91,191.04 A20,20 0 0,1 355.91,177.81\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"127.11\" y1=\"186.04\" x2=\"127.11\" y2=\"196.04\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"289.64\" y1=\"186.04\" x2=\"289.64\" y2=\"196.04\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"45.84\" cy=\"191.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.84\" y=\"197.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"208.37\" cy=\"47.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"195.37\" y=\"38.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">B(P)</text><circle cx=\"370.91\" cy=\"191.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"376.91\" y=\"197.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"208.37\" cy=\"191.04\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"204.37\" y=\"208.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
          "caption": "第（2）问情况二：$x=5$ 时，点 $P$ 与点 $B$ 重合，$Q$ 为 $AC$ 中点，$\\triangle APQ\\sim\\triangle CBQ$（$AP=20\\text{ cm}$）",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle APQ$（此时即 $\\triangle ABQ$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle CBQ$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "重合时的公共边 $BQ$（即 $PQ$）及等角 $\\angle A=\\angle C$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "等长标记：$AQ=CQ=15\\text{ cm}$"
            }
          ]
        }
      ],
      "check": "将 $x=\\dfrac{10}{9}$ 代回情况一：$AP=\\dfrac{40}{9}$，$CQ=\\dfrac{10}{3}$，$AQ=\\dfrac{80}{3}$，$CB=20$，$\\dfrac{AP}{CQ}=\\dfrac{4}{3}$，$\\dfrac{AQ}{CB}=\\dfrac{80}{60}=\\dfrac{4}{3}$，相等；将 $x=5$ 代回情况二：$AP=20=CB$，$AQ=15=CQ$，两三角形全等即相似比为 $1$。",
      "pitfalls": [
        "题目只问“能否相似”没写“$\\sim$”，漏掉第二种对应顺序会少算一个答案。",
        "求出 $x=\\dfrac{10}{9}$ 和 $x=5$ 后直接当成最终答案，忘记题目求的是 $AP=4x$ 的长。",
        "把 $0<x\\le5$ 错写成 $0<x<5$，误把 $x=5$ 舍去。点 $P$ 刚到达 $B$ 时 $Q$ 在 $AC$ 中点，两个三角形都存在且全等。"
      ],
      "summary": "动点题中“两个三角形相似”没有写相似符号时，先找固定等角，再按夹等角两边的两种对应顺序分别列方程，最后检验时间范围并回求所问线段。"
    },
    "23": {
      "answer": "$CD=8$",
      "knowledge": [
        {
          "name": "等腰直角三角形的性质",
          "content": "含 $45^\\circ$ 角的直角三角形是等腰直角三角形，两条直角边相等，斜边是直角边的 $\\sqrt{2}$ 倍。遇到 $45^\\circ$ 角和斜边长时，常作垂线构造等腰直角三角形。"
        },
        {
          "name": "直角三角形的等面积法与勾股定理",
          "content": "直角三角形的面积既等于两直角边乘积的一半，也等于斜边与斜边上高的乘积的一半，即 $ab=ch$。把 $ab=ch$ 与勾股定理 $a^2+b^2=c^2$ 结合，可以把中间未知数整体替换掉。"
        }
      ],
      "keys": [
        {
          "q": "$AB=3\\sqrt{2}$，$\\angle B=45^\\circ$",
          "m": "过点 $A$ 作 $AF\\perp BC$ 后，立刻得到等腰直角三角形 $ABF$，算出高 $AF=3$。",
          "at": [
            [
              1,
              "$\\because\\angle B=45^\\circ$"
            ],
            [
              1,
              "$2AF^2=(3\\sqrt{2})^2=18$"
            ]
          ]
        },
        {
          "q": "以 $A$ 为直角顶点作等腰直角三角形 $ADE$",
          "m": "得到 $\\angle DAE=90^\\circ$ 且 $AD=AE$；又点 $E$ 在 $AC$ 上，所以 $\\triangle ADC$ 也是以 $A$ 为直角的直角三角形。",
          "at": [
            [
              2,
              "$\\because\\triangle ADE$ 是以 $A$ 为直角顶点的等腰直角三角形，点 $E$ 在 $AC$ 上"
            ]
          ]
        },
        {
          "q": "$CE=4$",
          "m": "设 $AD=AE=x$，则直角边 $AC=x+4$，两条直角边就只差一个常数 $4$。",
          "at": [
            [
              2,
              "$AC=AE+CE=x+4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $CD$ 的长",
          "m": "用等面积法表示 $x^2+4x=3CD$，再代入勾股定理直接解出 $CD$，不必先求 $x$。"
        }
      ],
      "idea": "过点 $A$ 作 $AF\\perp BC$ 于点 $F$，由 $\\angle B=45^\\circ$ 和 $AB=3\\sqrt{2}$ 算出高 $AF=3$；再看直角三角形 $ADC$，设 $AD=AE=x$，联立等面积法和勾股定理，整体代换 $x^2+4x=3CD$ 即可直接解出 $CD$。",
      "steps": [
        {
          "title": "作高 $AF\\perp BC$，利用 $\\angle B=45^\\circ$ 求 $AF$",
          "work": [
            "过点 $A$ 作 $AF\\perp BC$ 于点 $F$（图中红色虚线）",
            "在 $\\text{Rt}\\triangle ABF$ 中，$\\angle AFB=90^\\circ$",
            "$\\because\\angle B=45^\\circ$（图中蓝色角）",
            "$\\therefore\\angle BAF=90^\\circ-45^\\circ=45^\\circ=\\angle B$（直角三角形的两个锐角互余）",
            "$\\therefore AF=BF$（等角对等边）",
            "由勾股定理得 $AF^2+BF^2=AB^2$",
            "$2AF^2=(3\\sqrt{2})^2=18$（代入 $BF=AF$，$AB=3\\sqrt{2}$）",
            "$AF^2=9$（两边同时除以 $2$）",
            "$AF=3$（$AF>0$）"
          ],
          "why": "看见 $45^\\circ$ 角和 $AB=3\\sqrt{2}$，作高 $AF\\perp BC$ 立刻构造出等腰直角三角形 $ABF$，而且 $AF$ 同时是直角三角形 $ADC$ 斜边 $CD$ 上的高。"
        },
        {
          "title": "在 $\\text{Rt}\\triangle ADC$ 中用等面积法列出 $x^2+4x=3CD$",
          "work": [
            "$\\because\\triangle ADE$ 是以 $A$ 为直角顶点的等腰直角三角形，点 $E$ 在 $AC$ 上",
            "$\\therefore\\angle DAC=\\angle DAE=90^\\circ$，$AD=AE$",
            "设 $AD=AE=x$（$x>0$），则 $AC=AE+CE=x+4$",
            "在 $\\text{Rt}\\triangle ADC$ 中，$S_{\\triangle ADC}=\\dfrac{1}{2}AD\\cdot AC=\\dfrac{1}{2}CD\\cdot AF$（同一三角形用不同底和高算面积相等）",
            "$\\therefore AD\\cdot AC=CD\\cdot AF$（两边同时乘 $2$）",
            "$x(x+4)=3CD$（代入 $AD=x$，$AC=x+4$，$AF=3$）",
            "$x^2+4x=3CD$（去括号）"
          ],
          "why": "直接去算 $x$ 会出现带根号的数，把 $x^2+4x$ 看成一个整体用 $CD$ 表示，下一步就能直接消掉 $x$。"
        },
        {
          "title": "用勾股定理并整体代换，解出 $CD$",
          "work": [
            "在 $\\text{Rt}\\triangle ADC$ 中，$CD^2=AD^2+AC^2$（勾股定理）",
            "$CD^2=x^2+(x+4)^2$（代入 $AD=x$，$AC=x+4$）",
            "$CD^2=x^2+x^2+8x+16$（展开完全平方）",
            "$CD^2=2(x^2+4x)+16$（合并同类项并提取 $2$）",
            "$CD^2=2\\times3CD+16$（把第 2 步的 $x^2+4x=3CD$ 整体代入）",
            "$CD^2-6CD-16=0$（移项）",
            "$(CD-8)(CD+2)=0$（因式分解）",
            "$CD=8$ 或 $CD=-2$",
            "$\\because CD>0$",
            "$\\therefore CD=8$"
          ],
          "why": "展开 $x^2+(x+4)^2$ 后正好出现 $2(x^2+4x)$，把 $3CD$ 代入就变成关于 $CD$ 的一元二次方程。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore CD=8$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 204.63\"><polygon points=\"148,50.11 103.81,148 364.86,148\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"148,50.11 50.11,148 148,148\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"148,50.11 50.11,148 364.86,148\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"148\" y1=\"50.11\" x2=\"103.81\" y2=\"148\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.81\" y1=\"148\" x2=\"245.89\" y2=\"94.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"148\" y1=\"50.11\" x2=\"148\" y2=\"148\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"143.89,59.22 153,63.33 157.11,54.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"148,139 157,139 157,148\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M62.83,135.27 A18,18 0 0,1 68.11,148\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"148\" cy=\"50.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144\" y=\"42.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"50.11\" cy=\"148\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"35.11\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"364.86\" cy=\"148\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.86\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"103.81\" cy=\"148\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"97.81\" y=\"165\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"245.89\" cy=\"94.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.89\" y=\"87.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"148\" cy=\"148\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"145\" y=\"165\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text></svg>",
          "caption": "过点 $A$ 作 $AF\\perp BC$ 于点 $F$，构造等腰直角 $\\triangle ABF$ 与 $\\text{Rt}\\triangle ADC$ 斜边上的高",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线：高 $AF\\perp BC$，$AF=3$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "等腰直角三角形 $\\triangle ABF$（$\\angle B=45^\\circ$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "直角三角形 $\\triangle ADC$（$\\angle DAC=90^\\circ$）"
            }
          ]
        }
      ],
      "check": "将 $CD=8$ 代回 $x^2+4x=24$，配方得 $(x+2)^2=28$，解得 $x=-2+2\\sqrt{7}=-2+\\sqrt{28}>-2+5=3$，满足 $AD=x>AF=3$；再算 $DF=\\sqrt{x^2-9}=\\sqrt{23-8\\sqrt{7}}=4-\\sqrt{7}<4-2=2<BF=3$，点 $D$ 确在线段 $BF$ 上，$CF=\\sqrt{(x+4)^2-9}=\\sqrt{23+8\\sqrt{7}}=4+\\sqrt{7}$，$DF+CF=(4-\\sqrt{7})+(4+\\sqrt{7})=8=CD$，完全吻合。",
      "pitfalls": [
        "没有发现点 $E$ 在 $AC$ 上意味着 $\\angle DAC=90^\\circ$，错失直角三角形 $ADC$ 这个关键条件。",
        "列完 $x(x+4)=3CD$ 后硬要把 $x$ 解出来再代入，计算又长又容易算错，整体代换 $x^2+4x=3CD$ 简洁得多。"
      ],
      "summary": "已知直角三角形两条直角边的差以及斜边上的高，用等面积法和勾股定理联立、整体代换，可以直接求出斜边长。"
    },
    "24": {
      "answer": "（1）$1$；（2）$\\dfrac{3}{4}$",
      "knowledge": [
        {
          "name": "正方形与矩形中的“十字架”模型",
          "content": "正方形内两条互相垂直的线段分别连接两组对边时，过端点作垂线（或直接利用正方形的边）构造出的两个直角三角形全等，所以两条线段之比等于 $1$；在矩形中，构造出的两个直角三角形相似，两条线段之比等于矩形相邻两边的比。"
        }
      ],
      "keys": [
        {
          "q": "正方形",
          "m": "四条边相等、四个角都是直角，给出 $AD=DC$ 与 $\\angle ADE=\\angle DCF=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$AE\\perp DF$",
          "m": "两条线段垂直给出 $\\angle AGD=90^\\circ$，利用同角的余角相等推出 $\\angle EAD=\\angle FDC$。",
          "at": [
            [
              1,
              "$\\because AE\\perp DF$，垂足为 $G$"
            ]
          ]
        },
        {
          "q": "矩形 $ABCD$",
          "m": "四个角都是直角，对边平行且相等，过点 $E$ 作 $EH\\perp BC$ 后可得 $EH=AB=3$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              3,
              "$\\therefore$ 四边形 $ABHE$ 是矩形"
            ]
          ]
        },
        {
          "q": "图 2 中点 $E$ 在边 $AD$ 上、点 $F$ 在边 $BC$ 上",
          "src": "题图",
          "m": "按图 2 的实际位置过点 $E$ 向 $BC$ 作垂线 $EH$，构造出直角三角形 $\\triangle EHF$。",
          "at": [
            [
              3,
              "过点 $E$ 作 $EH\\perp BC$ 于点 $H$（图中红色虚线）"
            ]
          ]
        },
        {
          "q": "$BD\\perp EF$，$AB=3$，$BD=5$",
          "m": "先用勾股定理算出 $AD=4$，再由 $BD\\perp EF$ 证 $\\triangle EHF\\sim\\triangle DAB$，求 $\\dfrac{EF}{BD}$。",
          "at": [
            [
              2,
              "$AD=\\sqrt{BD^2-AB^2}=\\sqrt{5^2-3^2}=4$"
            ],
            [
              4,
              "$\\because BD\\perp EF$，交点为 $G$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{AE}{DF}=$",
          "m": "证明 $\\triangle ADE\\cong\\triangle DCF$ 得出 $AE=DF$，比值为 $1$。"
        },
        {
          "goal": true,
          "q": "求 $\\frac{EF}{BD}$",
          "m": "把 $\\dfrac{EF}{BD}$ 转化成 $\\dfrac{EH}{AD}$ 即可得出结果。"
        }
      ],
      "idea": "第（1）问用“同角的余角相等”证 $\\triangle ADE\\cong\\triangle DCF$，得 $\\dfrac{AE}{DF}=1$；第（2）问按图 2 位置先算 $AD=4$，再过点 $E$ 作 $EH\\perp BC$ 于点 $H$，证 $\\triangle EHF\\sim\\triangle DAB$，得 $\\dfrac{EF}{BD}=\\dfrac{EH}{AD}=\\dfrac{3}{4}$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ADE\\cong\\triangle DCF$，求 $\\dfrac{AE}{DF}$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD=DC$，$\\angle ADE=\\angle DCF=\\angle ADC=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because AE\\perp DF$，垂足为 $G$",
            "$\\therefore\\angle AGD=90^\\circ$",
            "在 $\\text{Rt}\\triangle AGD$ 中，$\\angle EAD+\\angle ADG=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\angle FDC+\\angle ADG=\\angle ADC=90^\\circ$",
            "$\\therefore\\angle EAD=\\angle FDC$（同角的余角相等）",
            "在 $\\triangle ADE$ 和 $\\triangle DCF$ 中，$\\angle EAD=\\angle FDC$，$AD=DC$，$\\angle ADE=\\angle DCF=90^\\circ$",
            "$\\therefore\\triangle ADE\\cong\\triangle DCF$（ASA）",
            "$\\therefore AE=DF$（全等三角形的对应边相等）",
            "$\\therefore\\dfrac{AE}{DF}=1$"
          ],
          "why": "正方形两条邻边相等、角都是直角，加上垂直给出的等角，直接构成 ASA 全等。"
        },
        {
          "title": "（2）用勾股定理求矩形的边 $AD$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle DAB=\\angle ABC=90^\\circ$，$AD\\parallel BC$",
            "在 $\\text{Rt}\\triangle DAB$ 中，$AD=\\sqrt{BD^2-AB^2}=\\sqrt{5^2-3^2}=4$（勾股定理）"
          ],
          "why": "矩形的两条邻边不相等，需要先把 $AD$ 算出来，才能知道后面相似三角形的边长比。"
        },
        {
          "title": "（2）过点 $E$ 作 $EH\\perp BC$，得到 $EH=3$",
          "work": [
            "按图 2 中点 $E$ 在边 $AD$ 上、点 $F$ 在边 $BC$ 上的位置，过点 $E$ 作 $EH\\perp BC$ 于点 $H$（图中红色虚线）",
            "$\\therefore\\angle EHB=\\angle EHF=90^\\circ$",
            "$\\because\\angle DAB=\\angle ABC=\\angle EHB=90^\\circ$",
            "$\\therefore$ 四边形 $ABHE$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore EH=AB=3$（矩形的对边相等）"
          ],
          "why": "$EF$ 的两个端点不在矩形顶点上，作垂线 $EH$ 就能把 $EF$ 放进直角三角形 $EHF$ 中，并让直角边 $EH$ 等于已知的 $AB$。"
        },
        {
          "title": "（2）证明 $\\triangle EHF\\sim\\triangle DAB$，求 $\\dfrac{EF}{BD}$",
          "work": [
            "$\\because BD\\perp EF$，交点为 $G$",
            "$\\therefore\\angle EGD=90^\\circ$",
            "在 $\\text{Rt}\\triangle EGD$ 中，$\\angle DEF+\\angle ADB=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because AD\\parallel BC$",
            "$\\therefore\\angle HFE=\\angle DEF$（两直线平行，内错角相等）",
            "$\\therefore\\angle HFE+\\angle ADB=90^\\circ$（等量代换）",
            "在 $\\text{Rt}\\triangle DAB$ 中，$\\angle ABD+\\angle ADB=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle HFE=\\angle ABD$（同角的余角相等，图中两个绿色角）",
            "又 $\\angle EHF=\\angle DAB=90^\\circ$",
            "$\\therefore\\triangle EHF\\sim\\triangle DAB$（两角分别相等的两个三角形相似，见图中橙色与蓝色三角形）",
            "$\\therefore\\dfrac{EF}{DB}=\\dfrac{EH}{DA}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{EF}{BD}=\\dfrac{3}{4}$（代入 $EH=3$，$AD=4$）"
          ],
          "why": "按对应顶点 $E$ 对 $D$、$H$ 对 $A$、$F$ 对 $B$ 写出比例式，正好把 $\\dfrac{EF}{BD}$ 变成已知的两边之比 $\\dfrac{EH}{AD}$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore\\dfrac{EF}{BD}=\\dfrac{3}{4}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 311.09\"><polygon points=\"312.15,61.58 61.58,61.58 61.58,249.51\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"117.96,61.58 117.96,249.51 258.91,249.51\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"61.58,61.58 61.58,249.51 312.15,249.51 312.15,61.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.58\" y1=\"249.51\" x2=\"312.15\" y2=\"61.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.96\" y1=\"61.58\" x2=\"258.91\" y2=\"249.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.96\" y1=\"61.58\" x2=\"117.96\" y2=\"249.51\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"179.87,160.8 185.87,168.8 193.87,162.8\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"117.96,239.51 127.96,239.51 127.96,249.51\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M236.91,249.51 A22,22 0 0,1 245.71,231.91\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M61.58,227.51 A22,22 0 0,1 79.18,236.31\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"61.58\" cy=\"61.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.58\" y=\"64.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"61.58\" cy=\"249.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.58\" y=\"255.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"312.15\" cy=\"249.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.15\" y=\"255.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"312.15\" cy=\"61.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"318.15\" y=\"64.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"117.96\" cy=\"61.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"113.96\" y=\"53.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"258.91\" cy=\"249.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254.91\" y=\"266.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"187.87\" cy=\"154.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"183.87\" y=\"143.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"117.96\" cy=\"249.51\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"113.96\" y=\"266.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（2）问：过点 $E$ 作 $EH\\perp BC$ 于点 $H$，构造 $\\triangle EHF\\sim\\triangle DAB$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线：垂线 $EH\\perp BC$，$EH=AB=3$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似三角形 $\\triangle EHF$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "相似三角形 $\\triangle DAB$（$AD=4$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的锐角 $\\angle HFE=\\angle ABD$"
            }
          ]
        }
      ],
      "pitfalls": [
        "写第（2）问相似时弄错对应顶点，把 $EH$ 错配给 $AB$，会错算出 $\\dfrac{EF}{BD}=1$。$\\triangle EHF$ 中 $EH$ 垂直于 $BC$，$\\triangle DAB$ 中对应直角边是水平边 $DA$，不是竖直边 $AB$。"
      ],
      "summary": "矩形内两条垂直线段求比值，过端点向对边作垂线把线段放进直角三角形，用“同角的余角相等”证相似，比值等于对应的邻边比。",
      "stemIssue": "第（2）问文字印作“点 $E, F$ 分别在边 $AB$、$CD$ 上”，与图 2 不符；按 $AB=3$、$BD=5$（即 $AD=4$）计算，垂直于 $BD$ 的线段跨越宽度 $4$ 时竖直落差需 $\\dfrac{16}{3}>3$，无法同时落在边 $AB$、$CD$ 上。本题解答按图 2 实际位置（点 $E$ 在边 $AD$ 上、点 $F$ 在边 $BC$ 上）求解，可得 $\\dfrac{EF}{BD}=\\dfrac{3}{4}$。"
    },
    "25": {
      "answer": "（1）$BE=AD$；（2）$BE=\\sqrt{2}AD$；（3）$\\dfrac{27-9\\sqrt{3}}{2}$ 或 $\\dfrac{27+9\\sqrt{3}}{2}$",
      "knowledge": [
        {
          "name": "旋转与“手拉手”全等/相似模型",
          "content": "两个共顶点的相似（或全等）三角形绕公共顶点旋转后，对应边之比保持不变，且两对边分别转过相同的旋转角，常由 SAS 证得拉手三角形全等或相似。"
        },
        {
          "name": "勾股定理的逆定理与含 $30^\\circ$ 角的直角三角形",
          "content": "如果三角形三边满足 $a^2+b^2=c^2$，那么它是直角三角形；直角三角形中，如果一条直角边等于斜边的一半，那么这条直角边所对的锐角等于 $30^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "$AB=AC$，$\\frac{AB}{BC}=k$",
          "m": "$k=1$ 时三边相等得等边三角形；$k=\\dfrac{\\sqrt{2}}{2}$ 时 $BC=\\sqrt{2}AB$，由勾股定理逆定理得等腰直角三角形。",
          "at": [
            [
              1,
              "$\\because AB=AC$，$\\dfrac{AB}{BC}=k=1$"
            ],
            [
              2,
              "$\\because AB=AC$，$\\dfrac{AB}{BC}=k=\\dfrac{\\sqrt{2}}{2}$"
            ],
            [
              3,
              "$BC=\\sqrt{2}AB=6\\sqrt{2}$"
            ]
          ]
        },
        {
          "q": "点 $D$ 为 $AC$ 的中点，过点 $D$ 作 $DE\\parallel AB$",
          "m": "旋转前 $\\triangle CDE\\sim\\triangle CAB$ 且相似比为 $\\dfrac{1}{2}$，所以 $CD=DE=\\dfrac{1}{2}AC$，$\\angle CDE=\\angle BAC$。",
          "at": [
            [
              1,
              "$\\because$ 旋转前 $DE\\parallel AB$"
            ],
            [
              2,
              "$\\because$ 旋转前 $DE\\parallel AB$"
            ],
            [
              3,
              "$\\therefore CD=DE=\\dfrac{1}{2}AC=3$，$\\angle CDE=\\angle BAC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "绕点 $C$ 顺时针旋转 $\\alpha$",
          "m": "旋转不改变 $\\triangle CDE$ 的边长和角度，且 $CD$ 与 $CE$ 分别从 $CA$、$CB$ 转过同样的角，所以 $\\angle ACD=\\angle BCE$。",
          "at": [
            [
              1,
              "由旋转的性质得 $CD=CE$"
            ],
            [
              1,
              "$\\angle ACD=\\angle BCE$"
            ],
            [
              2,
              "由旋转的性质得 $\\dfrac{CD}{CE}=\\dfrac{\\sqrt{2}}{2}$，$\\angle ACD=\\angle BCE$"
            ]
          ]
        },
        {
          "q": "$AB=6$",
          "m": "确定 $AC=6$、$BC=6\\sqrt{2}$、$CD=DE=3$，进而算出 $AD=3\\sqrt{3}$ 与高 $BG=3\\sqrt{3}$。",
          "at": [
            [
              3,
              "在（2）的条件下，$AB=AC=6$"
            ],
            [
              4,
              "$\\therefore AG=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times6=3$"
            ]
          ]
        },
        {
          "q": "$A$、$D$、$E$ 三点共线",
          "m": "因为 $\\angle CDE=90^\\circ$，三点共线就推出 $\\angle ADC=90^\\circ$，且要分“点 $E$ 在线段 $AD$ 上”和“点 $D$ 在线段 $AE$ 上”两种位置。",
          "at": [
            [
              3,
              "$\\because A$、$D$、$E$ 三点共线，$\\angle CDE=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\triangle ABE$ 的面积",
          "m": "分别算出两种共线情况下的底 $AE$ 和高 $BG$，再用 $\\dfrac{1}{2}AE\\cdot BG$ 求面积。"
        }
      ],
      "idea": "第（1）问由 $k=1$ 得两个等边三角形，用 SAS 证 $\\triangle ACD\\cong\\triangle BCE$；第（2）问由 $k=\\dfrac{\\sqrt{2}}{2}$ 得边比相等，用 SAS 证 $\\triangle ACD\\sim\\triangle BCE$；第（3）问由共线推出 $\\angle ADC=90^\\circ$，算出 $\\angle CAD=30^\\circ$ 和 $AD=3\\sqrt{3}$，分点 $E$ 在 $AD$ 上与点 $D$ 在 $AE$ 上两种位置，分别作 $BG\\perp$ 直线 $AE$ 求高和面积。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ACD\\cong\\triangle BCE$，得出 $BE=AD$",
          "work": [
            "$\\because AB=AC$，$\\dfrac{AB}{BC}=k=1$",
            "$\\therefore AB=AC=BC$，即 $\\triangle ABC$ 是等边三角形，$\\angle A=\\angle B=\\angle ACB=60^\\circ$",
            "$\\because$ 旋转前 $DE\\parallel AB$",
            "$\\therefore\\angle CDE=\\angle A=60^\\circ$，$\\angle CED=\\angle B=60^\\circ$（两直线平行，同位角相等）",
            "$\\therefore\\triangle CDE$ 也是等边三角形（三个角都是 $60^\\circ$ 的三角形是等边三角形），得 $CD=CE$，$\\angle DCE=60^\\circ=\\angle ACB$",
            "将 $\\triangle CDE$ 绕点 $C$ 顺时针旋转 $\\alpha$ 后，由旋转的性质得 $CD=CE$，且 $CD$、$CE$ 分别由 $CA$、$CB$ 绕点 $C$ 顺时针旋转相同角度 $\\alpha$ 得到，故 $\\angle ACD=\\angle BCE$（在图①中，也可由 $\\angle DCE-\\angle ACE=\\angle ACB-\\angle ACE$ 得到）",
            "在 $\\triangle ACD$ 和 $\\triangle BCE$ 中，$CA=CB$，$\\angle ACD=\\angle BCE$，$CD=CE$",
            "$\\therefore\\triangle ACD\\cong\\triangle BCE$（SAS）",
            "$\\therefore BE=AD$（全等三角形的对应边相等）"
          ],
          "why": "$k=1$ 把两个三角形都变成了等边三角形，绕公共顶点 $C$ 旋转构成标准的“手拉手”全等。"
        },
        {
          "title": "（2）证明 $\\triangle ACD\\sim\\triangle BCE$，得出 $BE=\\sqrt{2}AD$",
          "work": [
            "$\\because AB=AC$，$\\dfrac{AB}{BC}=k=\\dfrac{\\sqrt{2}}{2}$",
            "$\\therefore\\dfrac{CA}{CB}=\\dfrac{AB}{BC}=\\dfrac{\\sqrt{2}}{2}$",
            "$\\because$ 旋转前 $DE\\parallel AB$",
            "$\\therefore\\angle CDE=\\angle A$，$\\angle CED=\\angle B$（两直线平行，同位角相等）",
            "$\\therefore\\triangle CDE\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CD}{CA}=\\dfrac{CE}{CB}$（相似三角形的对应边成比例），变形得 $\\dfrac{CD}{CE}=\\dfrac{CA}{CB}=\\dfrac{\\sqrt{2}}{2}$",
            "将 $\\triangle CDE$ 绕点 $C$ 顺时针旋转 $\\alpha$ 后，由旋转的性质得 $\\dfrac{CD}{CE}=\\dfrac{\\sqrt{2}}{2}$，$\\angle ACD=\\angle BCE$",
            "在 $\\triangle ACD$ 和 $\\triangle BCE$ 中，$\\dfrac{CA}{CB}=\\dfrac{CD}{CE}=\\dfrac{\\sqrt{2}}{2}$，$\\angle ACD=\\angle BCE$",
            "$\\therefore\\triangle ACD\\sim\\triangle BCE$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\dfrac{AD}{BE}=\\dfrac{CA}{CB}=\\dfrac{\\sqrt{2}}{2}$（相似三角形的对应边成比例）",
            "$\\therefore BE=\\sqrt{2}AD$"
          ],
          "why": "和第（1）问思路完全相同，只是把全等换成相似：两条对应边的比都是 $\\dfrac{\\sqrt{2}}{2}$，夹角依然相等。"
        },
        {
          "title": "（3）求固定边长，并在共线时求出 $AD$ 与 $\\angle CAD$",
          "work": [
            "在（2）的条件下，$AB=AC=6$，$BC=\\sqrt{2}AB=6\\sqrt{2}$",
            "$\\because AB^2+AC^2=6^2+6^2=72=(6\\sqrt{2})^2=BC^2$",
            "$\\therefore\\angle BAC=90^\\circ$（勾股定理的逆定理）",
            "$\\because$ 点 $D$ 是 $AC$ 的中点，且旋转前 $\\triangle CDE\\sim\\triangle CAB$、$AB=AC$",
            "$\\therefore CD=DE=\\dfrac{1}{2}AC=3$，$\\angle CDE=\\angle BAC=90^\\circ$（相似三角形对应边成比例、对应角相等，旋转过程中保持不变）",
            "$\\because A$、$D$、$E$ 三点共线，$\\angle CDE=90^\\circ$",
            "$\\therefore\\angle ADC=90^\\circ$（平角是 $180^\\circ$ 或同一个直角）",
            "在 $\\text{Rt}\\triangle ADC$ 中，$AC=6$，$CD=3=\\dfrac{1}{2}AC$",
            "$\\therefore\\angle CAD=30^\\circ$（直角三角形中，一条直角边等于斜边的一半，这条直角边所对的锐角等于 $30^\\circ$）",
            "$AD=\\sqrt{AC^2-CD^2}=\\sqrt{6^2-3^2}=\\sqrt{27}=3\\sqrt{3}$（勾股定理）"
          ],
          "why": "$\\angle CDE=90^\\circ$ 决定了 $A$、$D$、$E$ 共线时 $CD$ 必然垂直于 $AD$，立刻在 $\\text{Rt}\\triangle ADC$ 里算出 $30^\\circ$ 角和 $AD=3\\sqrt{3}$。"
        },
        {
          "title": "（3）情况一：点 $E$ 在线段 $AD$ 上（见图解 1）",
          "work": [
            "当点 $D$ 旋转到直线 $AC$ 的右侧（$\\triangle ABC$ 外部）时，射线 $DE$ 指向点 $A$，点 $E$ 落在线段 $AD$ 上",
            "$\\therefore AE=AD-DE=3\\sqrt{3}-3$（点 $E$ 在线段 $AD$ 上）",
            "$\\angle BAE=\\angle BAC+\\angle CAD=90^\\circ+30^\\circ=120^\\circ$",
            "过点 $B$ 作 $BG\\perp DA$ 的延长线于点 $G$（图中红色虚线）",
            "$\\therefore\\angle BAG=180^\\circ-120^\\circ=60^\\circ$（邻补角互补，图中蓝色角）",
            "在 $\\text{Rt}\\triangle ABG$ 中，$\\angle ABG=90^\\circ-60^\\circ=30^\\circ$",
            "$\\therefore AG=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times6=3$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
            "$BG=\\sqrt{AB^2-AG^2}=\\sqrt{6^2-3^2}=3\\sqrt{3}$（勾股定理）",
            "$\\therefore S_{\\triangle ABE}=\\dfrac{1}{2}\\times AE\\times BG=\\dfrac{1}{2}\\times(3\\sqrt{3}-3)\\times3\\sqrt{3}=\\dfrac{27-9\\sqrt{3}}{2}$（三角形面积等于底乘高除以 $2$）"
          ],
          "why": "平面旋转不翻折三角形，点 $D$ 转到 $AC$ 右侧时点 $E$ 必在线段 $AD$ 上；用 $AE$ 作底，过点 $B$ 作高 $BG$，利用 $60^\\circ$ 角算出 $BG=3\\sqrt{3}$。"
        },
        {
          "title": "（3）情况二：点 $D$ 在线段 $AE$ 上（见图解 2）",
          "work": [
            "当点 $D$ 旋转到直线 $AC$ 的左侧时，射线 $DE$ 背离点 $A$，点 $D$ 落在线段 $AE$ 上",
            "$\\therefore AE=AD+DE=3\\sqrt{3}+3$（点 $D$ 在线段 $AE$ 上）",
            "$\\angle BAE=\\angle BAC-\\angle CAD=90^\\circ-30^\\circ=60^\\circ$",
            "过点 $B$ 作 $BG\\perp AE$ 于点 $G$（图中红色虚线）",
            "在 $\\text{Rt}\\triangle ABG$ 中，$\\angle BAG=60^\\circ$（图中蓝色角），$\\angle ABG=90^\\circ-60^\\circ=30^\\circ$",
            "$\\therefore AG=\\dfrac{1}{2}AB=3$，$BG=\\sqrt{AB^2-AG^2}=\\sqrt{6^2-3^2}=3\\sqrt{3}$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半；勾股定理）",
            "$\\therefore S_{\\triangle ABE}=\\dfrac{1}{2}\\times AE\\times BG=\\dfrac{1}{2}\\times(3\\sqrt{3}+3)\\times3\\sqrt{3}=\\dfrac{27+9\\sqrt{3}}{2}$（三角形面积等于底乘高除以 $2$）",
            "综上，$\\triangle ABE$ 的面积为 $\\dfrac{27-9\\sqrt{3}}{2}$ 或 $\\dfrac{27+9\\sqrt{3}}{2}$"
          ],
          "why": "把 $\\triangle CDE$ 绕点 $C$ 旋转到直线 $AC$ 另一侧（左下方）时，同样能使 $\\angle ADC=90^\\circ$ 且 $A$、$D$、$E$ 共线，此时射线 $DE$ 朝向远离点 $A$ 的一侧，因此出现点 $D$ 在线段 $AE$ 上的第二种情况。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "$\\triangle ABE$ 的面积为 $\\dfrac{27-9\\sqrt{3}}{2}$ 或 $\\dfrac{27+9\\sqrt{3}}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 279.32\"><polygon points=\"190.95,93.12 62.95,221.12 254.95,110.27\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"190.95,93.12 62.95,221.12 318.95,221.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"318.95,221.12 342.37,133.69 254.95,110.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190.95\" y1=\"93.12\" x2=\"342.37\" y2=\"133.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.95\" y1=\"221.12\" x2=\"254.95\" y2=\"110.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190.95\" y1=\"93.12\" x2=\"103.52\" y2=\"69.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.95\" y1=\"221.12\" x2=\"103.52\" y2=\"69.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"340.04,142.39 331.35,140.06 333.68,131.36\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"112.22,72.02 109.89,80.72 101.2,78.39\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M179.64,104.43 A16,16 0 0,1 175.49,88.98\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"190.95\" cy=\"93.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185.95\" y=\"84.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.95\" cy=\"221.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.95\" y=\"227.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"318.95\" cy=\"221.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"324.95\" y=\"227.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"342.37\" cy=\"133.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.37\" y=\"135.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"254.95\" cy=\"110.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"259.95\" y=\"101.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"103.52\" cy=\"69.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"88.52\" y=\"63.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
          "caption": "第（3）问情况一：点 $E$ 在线段 $AD$ 上（$\\alpha=60^\\circ$），作 $BG\\perp DA$ 的延长线于点 $G$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线：延长 $DA$ 并作高 $BG\\perp DA$ 于点 $G$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "所求面积的 $\\triangle ABE$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "$\\angle BAG=60^\\circ$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 355.5\"><polygon points=\"200,52.43 65.14,187.29 267.43,304.07\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"200,52.43 65.14,187.29 334.86,187.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"334.86,187.29 242.75,211.97 267.43,304.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"52.43\" x2=\"267.43\" y2=\"304.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.14\" y1=\"187.29\" x2=\"267.43\" y2=\"304.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.14\" y1=\"187.29\" x2=\"224.68\" y2=\"144.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"251.44,209.64 253.77,218.33 245.08,220.66\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"222.35,135.84 213.66,138.17 215.99,146.87\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M204.14,67.89 A16,16 0 0,1 188.69,63.74\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"200\" cy=\"52.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"196\" y=\"43.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.14\" cy=\"187.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.14\" y=\"192.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"334.86\" cy=\"187.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"340.86\" y=\"192.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"242.75\" cy=\"211.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226.75\" y=\"216.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"267.43\" cy=\"304.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271.43\" y=\"320.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"224.68\" cy=\"144.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"230.68\" y=\"140.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
          "caption": "第（3）问情况二：点 $D$ 在线段 $AE$ 上（$\\alpha=300^\\circ$），作 $BG\\perp AE$ 于点 $G$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线：高 $BG\\perp AE$ 于点 $G$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "所求面积的 $\\triangle ABE$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "$\\angle BAG=60^\\circ$"
            }
          ]
        }
      ],
      "check": "检验两个面积之和：$S_1+S_2=\\dfrac{27-9\\sqrt{3}}{2}+\\dfrac{27+9\\sqrt{3}}{2}=27$，而两种情况高都是 $3\\sqrt{3}$、底边之和是 $(3\\sqrt{3}-3)+(3\\sqrt{3}+3)=6\\sqrt{3}$，$\\dfrac{1}{2}\\times6\\sqrt{3}\\times3\\sqrt{3}=27$，吻合。",
      "pitfalls": [
        "旋转共线只画出点 $E$ 在 $AD$ 上的一种情况，漏掉旋转到直线 $AC$ 另一侧时点 $D$ 在 $AE$ 上的第二种情况。",
        "把高 $BG$ 算成 $3$ 而不是 $3\\sqrt{3}$：$60^\\circ$ 所对的直角边是 $BG$，$30^\\circ$ 所对的直角边才是 $AG=3$。"
      ],
      "summary": "旋转“手拉手”题先由对应边比和旋转角证全等或相似；求三点共线面积时，先定直角和 $30^\\circ$ 角，再分共线点的两种顺序画图求底和高。"
    }
  }
};
