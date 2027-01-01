/* 2024 年 10 月济南市天桥区第十三中学九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-13z-oct-2024"] = { q: {
  "1": {
    "answer": "B",
    "knowledge": [
      {
        "name": "比例的基本性质",
        "content": "若 $\\dfrac{m}{n}=\\dfrac{p}{q}$（$n\\ne 0$，$q\\ne 0$），则交叉相乘得 $mq=np$；反过来，只要等积式成立且分母不为 $0$，对应的比例式就成立。把等积式改写成比例式，或检验比例式是否成立时用。"
      }
    ],
    "keys": [
      {
        "q": "$2a=3b\\ (ab\\ne 0)$",
        "m": "$ab\\ne 0$ 说明 $a$ 和 $b$ 都不是 $0$，可以放在分母上；正确的比例式交叉相乘后必须回到 $2a=3b$。",
        "at": [
          [
            1,
            "将四个选项的比例式分别交叉相乘，看哪一个得到 $2a=3b$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列比例式成立的是",
        "m": "逐项交叉相乘，选出化简后与 $2a=3b$ 相同的比例式。"
      }
    ],
    "idea": "把四个选项的比例式分别交叉相乘化成等积式，找出结果为 $2a=3b$ 的那一项。",
    "steps": [
      {
        "title": "用比例的基本性质逐项检验",
        "work": [
          "将四个选项的比例式分别交叉相乘，看哪一个得到 $2a=3b$",
          "由 $\\dfrac{a}{2}=\\dfrac{3}{b}$ 交叉相乘，得 $ab=6$（比例的基本性质），与 $2a=3b$ 不同",
          "由 $\\dfrac{a}{3}=\\dfrac{b}{2}$ 交叉相乘，得 $2a=3b$（比例的基本性质），成立",
          "由 $\\dfrac{a}{b}=\\dfrac{2}{3}$ 交叉相乘，得 $3a=2b$（比例的基本性质），与 $2a=3b$ 不同",
          "由 $\\dfrac{b}{a}=\\dfrac{3}{2}$ 交叉相乘，得 $2b=3a$（比例的基本性质），与 $2a=3b$ 不同"
        ],
        "why": "直接从 $2a=3b$ 变形容易把 $2$ 和 $3$ 写反，反过来把每个选项交叉相乘最稳妥，不会出错。"
      }
    ],
    "end": [
      1,
      "由 $\\dfrac{a}{3}=\\dfrac{b}{2}$ 交叉相乘，得 $2a=3b$（比例的基本性质），成立"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "交叉相乘得到 $ab=6$。取 $a=6$，$b=4$ 满足 $2a=3b$，代入 $\\dfrac{a}{2}=\\dfrac{3}{b}$ 左边是 $3$，右边是 $\\dfrac{3}{4}$，两边不相等。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "交叉相乘正好回到已知的 $2a=3b$，且 $a$、$b$ 与分母都不为 $0$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $2$ 和 $3$ 的位置写反了，交叉相乘得到 $3a=2b$。$2a=3b$ 中 $a$ 更大，$\\dfrac{a}{b}$ 应是 $\\dfrac{3}{2}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "同样得到 $3a=2b$，误把 $\\dfrac{a}{b}=\\dfrac{3}{2}$ 写成了 $\\dfrac{b}{a}=\\dfrac{3}{2}$。"
      }
    ],
    "check": "取 $a=6$，$b=4$，满足 $2\\times 6=3\\times 4=12$。代入 B 项得 $\\dfrac{6}{3}=2$，$\\dfrac{4}{2}=2$，两边相等。",
    "pitfalls": [
      "看到 $2a=3b$ 就顺手写成 $\\dfrac{a}{b}=\\dfrac{2}{3}$，没有核对交叉相乘，会错选 C。",
      "只用 $a=3$，$b=2$ 去代 A 项会碰巧算出 $\\dfrac{3}{2}=\\dfrac{3}{2}$，必须用交叉相乘检验，或换一组数如 $a=6$，$b=4$。"
    ],
    "summary": "判断由等积式改写的比例式对不对，把比例式交叉相乘，看是否还原成原来的等积式。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "配方法变形一元二次方程",
        "content": "对于二次项系数为 $1$ 的方程 $x^2+bx+c=0$，先把常数项移到等号右边，再在等号两边同时加上一次项系数一半的平方 $\\left(\\dfrac{b}{2}\\right)^2$，左边就能写成 $\\left(x+\\dfrac{b}{2}\\right)^2$。题目要求配方变形或用配方法解方程时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^2+4x-5=0$",
        "m": "二次项系数已经是 $1$，一次项系数是 $+4$，常数项是 $-5$，移项后两边都加上 $4$ 的一半的平方。",
        "at": [
          [
            1,
            "由 $x^2+4x-5=0$ 移项，得 $x^2+4x=5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "经过配方后，可变形为",
        "m": "把方程化成 $(x+m)^2=n$ 的形式。"
      }
    ],
    "idea": "先把常数项 $-5$ 移到等号右边，再在两边都加上 $2^2=4$，把左边写成完全平方式。",
    "steps": [
      {
        "title": "移项",
        "work": [
          "由 $x^2+4x-5=0$ 移项，得 $x^2+4x=5$（移项要改变符号）"
        ],
        "why": "先把不含未知数的常数项移到等号右边，方便左边专心凑成完全平方式。"
      },
      {
        "title": "两边同加一次项系数一半的平方",
        "work": [
          "一次项系数 $4$ 的一半是 $2$，$2$ 的平方是 $2^2=4$",
          "$x^2+4x+4=5+4$（等式两边同时加 $4$，等式仍然成立）",
          "$(x+2)^2=9$（左边按完全平方公式 $a^2+2ab+b^2=(a+b)^2$ 变形，右边合并）"
        ],
        "why": "$x^2+4x$ 缺常数项 $4$ 才能写成 $(x+2)^2$，右边也要同步加 $4$ 才能保持等式成立。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$(x+2)^2=9$（左边按完全平方公式 $a^2+2ab+b^2=(a+b)^2$ 变形，右边合并）"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把一次项 $+4x$ 的符号写错成减号，并且右边没有加 $4$ 反而用 $5-4$ 得到 $1$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $-5$ 移到右边时忘记变号，算成 $-5+4=-1$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "移项变号得 $5$，两边同加 $4$ 后左边为 $(x+2)^2$、右边为 $9$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "右边算对了，但左边把 $x^2+4x+4$ 错写成了 $(x-2)^2$，一次项 $+4x$ 对应的是加号。"
      }
    ],
    "check": "把 $(x+2)^2=9$ 展开得 $x^2+4x+4=9$，两边减 $9$ 得 $x^2+4x-5=0$，与原方程一致。",
    "pitfalls": [
      "把 $-5$ 移到等号右边忘记变号，算成 $-5+4=-1$，会错选 B。",
      "左边加了 $4$，右边忘记加 $4$，或者把完全平方式里的加号错写成减号，会错选 D。"
    ],
    "summary": "二次项系数为 $1$ 的方程配方：一移常数项，二在两边同加一次项系数一半的平方，三把左边写成完全平方式。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。图形中出现三条平行线截两条直线，已知其中三条线段的长或比、求第四条线段的长时用。"
      }
    ],
    "keys": [
      {
        "q": "两条直线被三条平行线所截",
        "m": "满足平行线分线段成比例定理的条件，两条截线上夹在相同平行线之间的线段成比例。",
        "at": [
          [
            1,
            "$\\because$ 两条直线被三条平行线所截"
          ]
        ]
      },
      {
        "q": "点 $A$、$B$、$C$ 在左截线上依次对应右截线上的点 $D$、$E$、$F$",
        "src": "题图",
        "m": "$AB$ 对应 $DE$，$BC$ 对应 $EF$，写比例式时要把对应线段放在同一边或相同位置。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$"
          ]
        ]
      },
      {
        "q": "$AB:BC=2:3$",
        "m": "给出了左边截线上两段的比例，代入比例式左侧。",
        "at": [
          [
            2,
            "$\\dfrac{AB}{BC}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "q": "$DE=4$",
        "m": "已知右截线上段的长，代入比例式就能解出 $EF$。",
        "at": [
          [
            2,
            "$DE=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$EF$",
        "m": "列比例式解出线段 $EF$ 的长度。"
      }
    ],
    "idea": "先根据平行线分线段成比例列出 $AB$、$BC$ 与 $DE$、$EF$ 的比例式，再代入已知数据求出 $EF$。",
    "steps": [
      {
        "title": "列出对应线段的比例式",
        "work": [
          "$\\because$ 两条直线被三条平行线所截",
          "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）"
        ],
        "why": "三条平行线从上到下把两条直线各分成上下两段，$AB$ 与 $DE$ 同在上层，$BC$ 与 $EF$ 同在下层，正好一一对应。"
      },
      {
        "title": "代入数据求 $EF$",
        "work": [
          "将 $\\dfrac{AB}{BC}=\\dfrac{2}{3}$ 和 $DE=4$ 代入，得 $\\dfrac{2}{3}=\\dfrac{4}{EF}$",
          "$2\\cdot EF=3\\times 4$（比例的基本性质，交叉相乘）",
          "$2\\cdot EF=12$",
          "$EF=6$（两边都除以 $2$）"
        ],
        "why": "比例式里只剩 $EF$ 一个未知数，交叉相乘就能直接解出。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$EF=6$（两边都除以 $2$）"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把比值当成差值，看到 $3-2=1$ 就用 $4+1=5$。平行线分线段成比例不是相差相等，而是比值相等。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$DE:EF=4:6=2:3$，与 $AB:BC=2:3$ 相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若 $EF=7$，则 $DE:EF=4:7$，不等于 $2:3$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $EF=8$，则 $DE:EF=4:8=1:2$，误把 $AB:BC=2:3$ 当成了 $1:2$。"
      }
    ],
    "pitfalls": [
      "列比例式时顺序写反，写成 $\\dfrac{AB}{BC}=\\dfrac{EF}{DE}$，会错算出 $EF=\\dfrac{8}{3}$。",
      "把比 $2:3$ 错当成 $BC$ 比 $AB$ 多 $1$，直接用 $4+1=5$，会错选 A。"
    ],
    "summary": "三条平行线截两条直线求线段长，先找准同一层的对应线段列比例式，再交叉相乘求解。"
  },
  "4": {
    "answer": "B",
    "knowledge": [
      {
        "name": "成比例线段的判定",
        "content": "四条线段 $a$、$b$、$c$、$d$ 中，若其中两条线段长度的比等于另外两条线段长度的比，则这四条线段叫做成比例线段。快速判断法：把四条线段按从小到大排好，只要最短与最长的乘积等于中间两条的乘积，这四条线段就成比例。"
      }
    ],
    "keys": [
      {
        "q": "四条线段",
        "m": "只需把每组四个数从小到大排好，比较首尾两数之积与中间两数之积是否相等。",
        "at": [
          [
            1,
            "将每组四条线段按从小到大排列，比较最短与最长之积和中间两条之积"
          ]
        ]
      },
      {
        "goal": true,
        "q": "是成比例线段的是",
        "m": "找出首尾之积等于中间之积的那一组。"
      }
    ],
    "idea": "每组数据都已经按从小到大排好了，逐项比较第一个数与第四个数的积，和中间两个数的积是否相等。",
    "steps": [
      {
        "title": "逐组检验首尾之积与中间之积",
        "work": [
          "将每组四条线段按从小到大排列，比较最短与最长之积和中间两条之积",
          "A 组：$1\\times 4=4$，$2\\times 3=6$，$4\\ne 6$，不成比例",
          "B 组：$1\\times 6=6$，$2\\times 3=6$，$1\\times 6=2\\times 3$，即 $\\dfrac{1}{2}=\\dfrac{3}{6}$，成比例",
          "C 组：$2\\times 5=10$，$3\\times 4=12$，$10\\ne 12$，不成比例",
          "D 组：$1\\times 7=7$，$3\\times 4=12$，$7\\ne 12$，不成比例"
        ],
        "why": "四条线段若能组成比例 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$a\\le b\\le c\\le d$），由比例的基本性质必有 $ad=bc$，所以只要验这一对乘积就足够。"
      }
    ],
    "end": [
      1,
      "B 组：$1\\times 6=6$，$2\\times 3=6$，$1\\times 6=2\\times 3$，即 $\\dfrac{1}{2}=\\dfrac{3}{6}$，成比例"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "这四个数相邻每次加 $1$，容易误以为规律整齐就成比例，实际 $1\\times 4=4\\ne 2\\times 3=6$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$1:2=3:6$，最短与最长之积 $1\\times 6=6$ 等于中间两项之积 $2\\times 3=6$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "相邻每次加 $1$ 不是成比例，$2\\times 5=10\\ne 3\\times 4=12$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "虽然 $1+3=4$、$3+4=7$ 看似有相加规律，但成比例看的是首尾之积等于中间之积，而 $1\\times 7=7\\ne 3\\times 4=12$。"
      }
    ],
    "pitfalls": [
      "把“成比例”误记成“相邻两数的差相等”，会错选 $1$，$2$，$3$，$4$ 或 $2$，$3$，$4$，$5$。"
    ],
    "summary": "判断四条线段是否成比例：先从小到大排列，再看“首×尾”是否等于“中×中”。"
  },
  "5": {
    "answer": "C",
    "knowledge": [
      {
        "name": "一元二次方程的解的定义",
        "content": "能使一元二次方程左右两边相等的未知数的值，叫做方程的解（或根）。已知方程的一个解、求方程中字母系数的值时，直接把这个解代入原方程即可。"
      }
    ],
    "keys": [
      {
        "q": "$x=1$",
        "m": "把方程中所有的 $x$ 都换成 $1$，就能得到只含 $m$ 的一元一次方程。",
        "at": [
          [
            1,
            "$x=1$"
          ]
        ]
      },
      {
        "q": "$x^2-mx+3=0$ 的一个解",
        "m": "代入 $x=1$ 后，方程左右两边必须相等。",
        "at": [
          [
            1,
            "方程的解使等式左右两边相等"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m$ 的值",
        "m": "解出代入后得到的一元一次方程。"
      }
    ],
    "idea": "直接把 $x=1$ 代入方程 $x^2-mx+3=0$，得到关于 $m$ 的一元一次方程再求解。",
    "steps": [
      {
        "title": "代入 $x=1$ 求 $m$",
        "work": [
          "将 $x=1$ 代入方程 $x^2-mx+3=0$，得 $1^2-m\\times 1+3=0$（方程的解使等式左右两边相等）",
          "$1-m+3=0$（计算 $1^2=1$，$m\\times 1=m$）",
          "$4-m=0$（合并常数项 $1+3=4$）",
          "$m=4$（移项）"
        ],
        "why": "题目已经告诉我们 $x=1$ 是方程的解，不需要去解原来的二次方程，代入就能直接求 $m$。"
      }
    ],
    "end": [
      1,
      "$m=4$（移项）"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $m=6$ 代回得 $1-6+3=-2\\ne 0$，方程不成立。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把 $1^2$ 错算成 $2$，得到 $2-m+3=0$ 才会误算出 $m=5$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "把 $m=4$、$x=1$ 代回原方程得 $1-4+3=0$，左右两边相等。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "代入时漏掉了第一项 $1^2$，只算 $-m+3=0$ 才会误得出 $m=3$。"
      }
    ],
    "pitfalls": [
      "把 $1^2$ 算成 $2$ 错选 B，或漏写常数 $1$ 错选 D。"
    ],
    "summary": "已知方程的解求字母参数，直接把解代入方程，化为关于参数的一元一次方程求解。"
  },
  "6": {
    "answer": "B",
    "knowledge": [
      {
        "name": "特殊平行四边形的对角线判定定理",
        "content": "平行四边形：对角线互相平分的四边形是平行四边形。矩形：对角线相等的平行四边形是矩形。菱形：对角线互相垂直的平行四边形是菱形。正方形：对角线互相垂直平分且相等的四边形是正方形。判断几何真假命题时，必须盯紧前提是“四边形”还是“平行四边形”。"
      }
    ],
    "keys": [
      {
        "q": "对角线相等的平行四边形是矩形",
        "src": "选项 B",
        "m": "前提已经是平行四边形（对角线互相平分），再加对角线相等，正好满足矩形的判定定理。",
        "at": [
          [
            "B",
            "前提已经是平行四边形，再加上对角线相等"
          ]
        ]
      },
      {
        "q": "四边形",
        "src": "选项 A、C、D",
        "m": "这三个选项的前提都只是普通四边形，缺少“平行四边形”（即对角线互相平分）的条件，因此都不是真命题。",
        "at": [
          [
            1,
            "仅对角线相等不一定是平行四边形"
          ],
          [
            1,
            "仅对角线互相垂直而不互相平分的四边形不是菱形"
          ],
          [
            1,
            "缺少“互相平分”时"
          ]
        ]
      },
      {
        "goal": true,
        "q": "真命题是",
        "m": "逐项核对四个判定语句的前提条件是否齐全，选出没有漏掉“平行四边形”或“互相平分”的那一项。"
      }
    ],
    "idea": "对照平行四边形、矩形、菱形、正方形的对角线判定定理，检查每项有没有漏掉“互相平分”或“平行四边形”这个前提。",
    "steps": [
      {
        "title": "对照判定定理逐项判断",
        "work": [
          "平行四边形的对角线判定是：对角线互相平分的四边形是平行四边形；仅对角线相等不一定是平行四边形（例如等腰梯形的对角线也相等），所以 A 是假命题",
          "矩形的对角线判定是：对角线相等的平行四边形是矩形，所以 B 是真命题",
          "菱形的对角线判定是：对角线互相垂直的平行四边形是菱形；仅对角线互相垂直而不互相平分的四边形不是菱形，所以 C 是假命题",
          "正方形的对角线判定是：对角线互相垂直平分且相等的四边形是正方形；缺少“互相平分”时，把两条等长木条垂直交叉但不在中点相交，连成的四边形不是正方形，所以 D 是假命题"
        ],
        "why": "这类命题辨析题最常在“四边形”和“平行四边形”上设陷阱，逐条补齐判定定理的前提就能一眼看穿真假。"
      }
    ],
    "end": [
      1,
      "矩形的对角线判定是：对角线相等的平行四边形是矩形，所以 B 是真命题"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把“互相平分”说成了“相等”。等腰梯形的对角线也相等，但等腰梯形不是平行四边形。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "前提已经是平行四边形，再加上对角线相等，正好满足矩形的判定定理。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "前提是“四边形”而不是“平行四边形”，缺少对角线互相平分，例如风筝形状的四边形对角线也互相垂直，但不是菱形。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "前提是“四边形”，缺少“互相平分”，两条等长且互相垂直但不平分的线段所围成的四边形不是正方形。"
      }
    ],
    "pitfalls": [
      "没有注意 C、D 的前提写的是“四边形”而不是“平行四边形”，看到“对角线互相垂直”“垂直且相等”就草率认为正确。"
    ],
    "summary": "用对角线判定矩形、菱形、正方形，必须先满足“平行四边形”（即对角线互相平分），缺少这一条就是假命题。"
  },
  "7": {
    "answer": "D",
    "knowledge": [
      {
        "name": "相似三角形的对应角相等",
        "content": "两个三角形相似时，对应角相等。书写 $\\triangle AOB\\sim\\triangle DOC$ 时，相同位置上的字母代表对应顶点。已知一个三角形的角求另一个相似三角形的角时用。"
      },
      {
        "name": "三角形内角和定理",
        "content": "任意三角形的三个内角之和等于 $180^\\circ$。已知三角形的两个内角求第三个内角时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\triangle AOB\\sim\\triangle DOC$",
        "m": "两个相似三角形的对应角相等，按字母位置可得 $\\angle D=\\angle A$。",
        "at": [
          [
            1,
            "$\\because\\triangle AOB\\sim\\triangle DOC$"
          ]
        ]
      },
      {
        "q": "点 $A$ 的对应点为点 $D$",
        "m": "再次确认 $\\angle D$ 与 $\\angle A$ 是对应角，不会把 $\\angle C$ 错当成 $\\angle A$ 的对应角。",
        "at": [
          [
            1,
            "点 $A$ 的对应点为点 $D$"
          ]
        ]
      },
      {
        "q": "$\\angle A=30^\\circ$",
        "m": "由对应角相等立即得到 $\\angle D=30^\\circ$。",
        "at": [
          [
            1,
            "$\\therefore\\angle D=\\angle A=30^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle COD=100^\\circ$",
        "m": "$\\angle COD$ 与 $\\angle D$、$\\angle C$ 同在 $\\triangle DOC$ 中，用内角和就能求 $\\angle C$。",
        "at": [
          [
            2,
            "在 $\\triangle DOC$ 中，$\\angle COD=100^\\circ$，$\\angle D=30^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle C$ 的度数",
        "m": "在 $\\triangle DOC$ 里用 $180^\\circ$ 减去另外两个角。"
      }
    ],
    "idea": "先根据相似三角形对应角相等求出 $\\angle D$，再在 $\\triangle DOC$ 中利用内角和等于 $180^\\circ$ 求出 $\\angle C$。",
    "steps": [
      {
        "title": "由相似求出 $\\angle D$",
        "work": [
          "$\\because\\triangle AOB\\sim\\triangle DOC$，点 $A$ 的对应点为点 $D$",
          "$\\therefore\\angle D=\\angle A=30^\\circ$（相似三角形的对应角相等）"
        ],
        "why": "要求的 $\\angle C$ 在 $\\triangle DOC$ 里，已经知道 $\\angle COD=100^\\circ$，只要再把 $\\angle D$ 算出来就能求 $\\angle C$。"
      },
      {
        "title": "在 $\\triangle DOC$ 中求 $\\angle C$",
        "work": [
          "在 $\\triangle DOC$ 中，$\\angle COD=100^\\circ$，$\\angle D=30^\\circ$",
          "$\\therefore\\angle C=180^\\circ-\\angle COD-\\angle D$（三角形内角和等于 $180^\\circ$）",
          "$=180^\\circ-100^\\circ-30^\\circ$",
          "$=50^\\circ$"
        ],
        "why": "三个角都在同一个三角形 $\\triangle DOC$ 里，知道两个角，用 $180^\\circ$ 相减即可。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$=50^\\circ$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把内角和减法算错，如多减了一个 $30^\\circ$（$180^\\circ-100^\\circ-60^\\circ=20^\\circ$）才会得到 $20^\\circ$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$30^\\circ$ 是 $\\angle D$ 的度数，误把 $\\angle C$ 当成了 $\\angle A$ 的对应角，没有看清“点 $A$ 的对应点为点 $D$”。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把 $\\triangle DOC$ 错当成等腰三角形，用 $(180^\\circ-100^\\circ)\\div 2=40^\\circ$，没有用到 $\\angle A=30^\\circ$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$\\angle D=30^\\circ$，$\\angle COD=100^\\circ$，三内角之和为 $30^\\circ+100^\\circ+50^\\circ=180^\\circ$。"
      }
    ],
    "pitfalls": [
      "不看对应顶点顺序，把 $\\angle C$ 当作 $\\angle A$ 的对应角，直接错选 B。"
    ],
    "summary": "由相似三角形求角度：先按对应顶点找到等角，把已知角转移到目标三角形里，再用内角和求解。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "用列表法求等可能事件的概率",
        "content": "如果一次试验涉及两步，且每一步都有有限个等可能结果，可以列出所有等可能的结果总数 $n$，数出满足条件的结果数 $m$，则事件发生的概率为 $P=\\dfrac{m}{n}$。求两步随机摸球或抽签的概率时用。"
      }
    ],
    "keys": [
      {
        "q": "$2$ 个黑色棋子和 $1$ 个白色棋子",
        "m": "两个黑色棋子虽然颜色相同，但摸到的机会各占一份，要分别记成黑 1 和黑 2，共 $3$ 个等可能棋子。",
        "at": [
          [
            1,
            "将 $2$ 个黑色棋子分别记为黑 1、黑 2，$1$ 个白色棋子记为白"
          ]
        ]
      },
      {
        "q": "记下颜色后放回",
        "m": "放回后盒子里仍然是 $3$ 个棋子，所以第二次摸棋也有 $3$ 种可能，可以摸到同一个棋子。",
        "at": [
          [
            1,
            "因为第一次摸出后放回，第二次仍有 $3$ 种等可能结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两次摸到相同颜色的棋子的概率",
        "m": "找出所有结果中同为黑色或同为白色的种数，再除以总结果数。"
      }
    ],
    "idea": "把两个黑子区分成黑 1 和黑 2，列出放回摸两次的全部 $9$ 种等可能结果，数出同色的结果个数再求比值。",
    "steps": [
      {
        "title": "列表写出所有等可能结果",
        "work": [
          "将 $2$ 个黑色棋子分别记为黑 1、黑 2，$1$ 个白色棋子记为白",
          "因为第一次摸出后放回，第二次仍有 $3$ 种等可能结果，见图解中的列表",
          "两次摸棋共有 $3\\times 3=9$ 种等可能的结果"
        ],
        "why": "两个黑子被摸到的机会比白子大，必须编上号（黑 1、黑 2）才能保证列表里的每一格机会完全相等。"
      },
      {
        "title": "数出同色结果数并计算概率",
        "work": [
          "列表中红色填充的格是两次摸到相同颜色的结果：（黑 1，黑 1）、（黑 1，黑 2）、（黑 2，黑 1）、（黑 2，黑 2）、（白，白），共 $5$ 种",
          "$\\therefore P(\\text{两次摸到相同颜色})=\\dfrac{5}{9}$（概率等于满足条件的结果数除以等可能结果总数）"
        ],
        "why": "“相同颜色”既包括两次都是黑色，也包括两次都是白色，把这两种情况合在一起数才不会漏。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore P(\\text{两次摸到相同颜色})=\\dfrac{5}{9}$（概率等于满足条件的结果数除以等可能结果总数）"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只算了两次都是黑色的 $4$ 种结果，漏掉了两次都是白色的（白，白）这 $1$ 种，得到 $\\dfrac{4}{9}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "没有把两个黑子区分成黑 1、黑 2，误把结果只列成（黑，黑）、（黑，白）、（白，黑）、（白，白）共 $4$ 种，算出 $\\dfrac{2}{4}=\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "放回摸两次共 $9$ 种等可能结果，同色有 $4$ 种双黑加 $1$ 种双白共 $5$ 种，概率为 $\\dfrac{5}{9}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把摸一次得到黑子的概率 $\\dfrac{2}{3}$ 直接当成了两次同色的概率。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 188\"><rect x=\"110\" y=\"60\" width=\"92\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"202\" y=\"60\" width=\"92\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"110\" y=\"98\" width=\"92\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"202\" y=\"98\" width=\"92\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"294\" y=\"136\" width=\"92\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><rect x=\"14\" y=\"14\" width=\"372\" height=\"46\" fill=\"#f3f4f6\" fill-opacity=\"0.7\" stroke=\"none\"/><rect x=\"14\" y=\"60\" width=\"96\" height=\"114\" fill=\"#f3f4f6\" fill-opacity=\"0.7\" stroke=\"none\"/><rect x=\"14\" y=\"14\" width=\"372\" height=\"160\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"14\" y1=\"14\" x2=\"110\" y2=\"60\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"14\" y1=\"60\" x2=\"386\" y2=\"60\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"14\" y1=\"98\" x2=\"386\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"14\" y1=\"136\" x2=\"386\" y2=\"136\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"110\" y1=\"14\" x2=\"110\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"202\" y1=\"14\" x2=\"202\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"294\" y1=\"14\" x2=\"294\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"104\" y=\"31\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">第二次</text><text x=\"20\" y=\"53\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"start\">第一次</text><text x=\"156\" y=\"42\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">黑1</text><text x=\"248\" y=\"42\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">黑2</text><text x=\"340\" y=\"42\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">白</text><text x=\"62\" y=\"84\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">黑1</text><text x=\"62\" y=\"122\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">黑2</text><text x=\"62\" y=\"160\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">白</text><text x=\"156\" y=\"84\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(黑1, 黑1)</text><text x=\"248\" y=\"84\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(黑1, 黑2)</text><text x=\"340\" y=\"84\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(黑1, 白)</text><text x=\"156\" y=\"122\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(黑2, 黑1)</text><text x=\"248\" y=\"122\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(黑2, 黑2)</text><text x=\"340\" y=\"122\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(黑2, 白)</text><text x=\"156\" y=\"160\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(白, 黑1)</text><text x=\"248\" y=\"160\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(白, 黑2)</text><text x=\"340\" y=\"160\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(白, 白)</text></svg>",
        "caption": "有放回摸两次棋子的所有 $9$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两次摸到相同颜色的 $5$ 种结果"
          }
        ]
      }
    ],
    "pitfalls": [
      "不给两个黑子编号，错把“黑”和“白”当成机会相等的 $2$ 种情况，会错选 B。",
      "数相同颜色时只数“双黑”漏掉“双白”，会错选 A。"
    ],
    "summary": "摸球概率题遇到同色多个球，必须先编号保证等可能，再看清“放回”还是“不放回”，列表数清所有符合条件的结果。"
  },
  "9": {
    "answer": "D",
    "knowledge": [
      {
        "name": "增长率问题与累计求和",
        "content": "若基数为 $a$，每次增长率均为 $x$，则增长一次后的量是 $a(1+x)$，增长两次后的量是 $a(1+x)^2$。题目问“累计”或“一共”时，必须把各天的量全部加起来等于总量。"
      }
    ],
    "keys": [
      {
        "q": "第一天票房约 $2$ 亿元",
        "m": "第一天票房是 $2$ 亿元，这是增长的起点。",
        "at": [
          [
            1,
            "第一天票房为 $2$ 亿元"
          ]
        ]
      },
      {
        "q": "以后每天票房按相同的增长率增长",
        "m": "增长率记作 $x$，则第二天票房是第一天的 $(1+x)$ 倍，第三天票房是第二天的 $(1+x)$ 倍。",
        "at": [
          [
            1,
            "第二天票房为 $2(1+x)$ 亿元"
          ],
          [
            1,
            "第三天票房为 $2(1+x)(1+x)=2(1+x)^2$ 亿元"
          ]
        ]
      },
      {
        "q": "三天后累计票房收入达 $10$ 亿元",
        "m": "“累计”指第一天、第二天、第三天三天的票房加起来等于 $10$ 亿元，不是第三天单天等于 $10$ 亿元。",
        "at": [
          [
            2,
            "第一天票房 $+$ 第二天票房 $+$ 第三天票房 $=10$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "方程可以列为",
        "m": "把三天的票房表达式相加，使和等于 $10$。"
      }
    ],
    "idea": "分别写出第一天、第二天、第三天的票房表达式，再把三天的票房相加等于累计票房 $10$ 亿元。",
    "steps": [
      {
        "title": "分别表示三天的票房",
        "work": [
          "设每天票房的增长率为 $x$",
          "第一天票房为 $2$ 亿元",
          "第二天票房为 $2(1+x)$ 亿元（在第一天基础上增长 $x$）",
          "第三天票房为 $2(1+x)(1+x)=2(1+x)^2$ 亿元（在第二天基础上再增长 $x$）"
        ],
        "why": "先一天一天把票房写清楚，就不会漏掉哪一天，也不会把第二天误写成 $2x$。"
      },
      {
        "title": "根据累计票房列方程",
        "work": [
          "由三天累计票房为 $10$ 亿元，得：第一天票房 $+$ 第二天票房 $+$ 第三天票房 $=10$",
          "列出方程：$2+2(1+x)+2(1+x)^2=10$"
        ],
        "why": "关键词是“累计”，所以要把三天的票房全部加起来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "列出方程：$2+2(1+x)+2(1+x)^2=10$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只算了增长倍率 $(1+x)^2$，既漏乘了第一天票房 $2$ 亿元，也没有把前两天加进去。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把“三天累计票房 $10$ 亿元”误读成“第三天当天票房 $10$ 亿元”，漏加了第一天和第二天。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把第二天的票房错写成了增长量 $2x$，漏掉了原来的 $2$ 亿元，第二天票房应是 $2+2x=2(1+x)$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "把第一天 $2$、第二天 $2(1+x)$、第三天 $2(1+x)^2$ 全部相加等于 $10$。"
      }
    ],
    "pitfalls": [
      "没看清“累计”二字，把第三天单天票房令成 $10$，会错选 B。",
      "把第二天票房写成 $2x$ 而不是 $2(1+x)$，会错选 C。"
    ],
    "summary": "增长率应用题分清两个词：说“第三天达到”只列 $a(1+x)^2=b$，说“三天累计达到”要把三天相加 $a+a(1+x)+a(1+x)^2=b$。"
  },
  "10": {
    "answer": "C",
    "knowledge": [
      {
        "name": "正方形的性质与三角形全等",
        "content": "正方形四条边相等、四个角都是 $90^\\circ$。当在正方形两条相邻边的延长线上截取相等线段时，常构造出全等直角三角形（SAS 或 ASA），进而得到垂直或面积相等。"
      },
      {
        "name": "直角三角形斜边上的高带来的相似",
        "content": "在直角三角形中，从直角顶点向斜边作垂线，分出的两个小直角三角形彼此相似，且都与原直角三角形相似。由此常得乘积式如 $OA^2=OD\\cdot OP$。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$ 的边长是 $3$",
        "m": "四条边都等于 $3$（$AB=BC=CD=DA$），四个内角都是 $90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ],
          [
            3,
            "$\\because$ 四边形 $ABCD$ 是正方形，边 $AD=CD$"
          ]
        ]
      },
      {
        "q": "点 $P$ 在 $AB$ 的延长线上，点 $Q$ 在 $BC$ 的延长线上",
        "src": "题图",
        "m": "线段 $AP=AB+BP$，$BQ=BC+CQ$，并且 $\\angle ABQ=\\angle DAP=90^\\circ$。",
        "at": [
          [
            1,
            "点 $P$ 在 $AB$ 的延长线上，点 $Q$ 在 $BC$ 的延长线上"
          ]
        ]
      },
      {
        "q": "$BP=CQ$",
        "m": "结合 $AB=BC$ 可得 $AP=BQ$，成为证明 $\\triangle ABQ\\cong\\triangle DAP$ 的关键边条件。",
        "at": [
          [
            1,
            "$\\because AB=BC$，$BP=CQ$"
          ]
        ]
      },
      {
        "q": "连接 $AQ$，$DP$ 交于点 $O$，并分别与边 $CD$，$BC$ 交于点 $F$，$E$",
        "m": "点 $O$ 是两线交点，点 $F$ 在 $CD$ 上、点 $E$ 在 $BC$ 上，说明 $E$ 不与 $B$ 重合（$BE>0$），且 $\\triangle DAF$ 与 $\\triangle CDE$ 共用 $\\triangle DOF$。",
        "at": [
          [
            2,
            "$\\because$ 点 $E$ 在边 $BC$ 上且不与点 $B$ 重合"
          ],
          [
            3,
            "两边同时减去公共部分 $\\triangle DOF$ 的面积"
          ]
        ]
      },
      {
        "goal": true,
        "q": "正确结论的个数",
        "m": "逐一验证①②③三个结论，再数出正确的个数。"
      }
    ],
    "idea": "先证 $\\triangle ABQ\\cong\\triangle DAP$ 得出①垂直；再在 $\\mathrm{Rt}\\triangle DAP$ 中由相似得出 $OA^2=OD\\cdot OP$，通过比较 $OE$ 与 $OD$ 的大小判断②；最后证 $\\triangle DAF\\cong\\triangle CDE$ 同减公共三角形面积判断③。",
    "steps": [
      {
        "title": "证明 $\\triangle ABQ\\cong\\triangle DAP$，判断结论①",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AB=BC=DA$，$\\angle ABC=\\angle DAB=90^\\circ$（正方形四条边相等，四个角都是直角）",
          "点 $P$ 在 $AB$ 的延长线上，点 $Q$ 在 $BC$ 的延长线上，故 $\\angle ABQ=\\angle DAP=90^\\circ$，$AP=AB+BP$，$BQ=BC+CQ$",
          "$\\because AB=BC$，$BP=CQ$",
          "$\\therefore AP=BQ$（等量加等量，和相等）",
          "在 $\\triangle ABQ$ 和 $\\triangle DAP$ 中，$AB=DA$，$\\angle ABQ=\\angle DAP=90^\\circ$，$BQ=AP$",
          "$\\therefore\\triangle ABQ\\cong\\triangle DAP$（SAS）",
          "$\\therefore\\angle BAQ=\\angle ADP$（全等三角形的对应角相等，图中红色单弧角）",
          "在 $\\mathrm{Rt}\\triangle DAP$ 中，$\\angle ADP+\\angle APD=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle OAP+\\angle OPA=90^\\circ$（将 $\\angle ADP$ 替换为 $\\angle BAQ$，点 $O$ 在 $AQ$ 与 $DP$ 上，故 $\\angle BAQ$ 即 $\\angle OAP$、$\\angle APD$ 即 $\\angle OPA$）",
          "在 $\\triangle AOP$ 中，$\\angle AOP=180^\\circ-(\\angle OAP+\\angle OPA)=90^\\circ$（三角形内角和等于 $180^\\circ$）",
          "$\\therefore AQ\\perp DP$（垂直的定义，图中红色直角标记），结论①正确"
        ],
        "why": "要证两条线段互相垂直，先找分别包含 $AQ$ 和 $DP$ 的直角三角形 $\\triangle ABQ$ 与 $\\triangle DAP$，证全等把角倒过去。"
      },
      {
        "title": "由相似得 $OA^2=OD\\cdot OP$，比较 $OE$ 与 $OD$ 判断结论②",
        "work": [
          "$\\because AQ\\perp DP$，点 $D$、$O$、$P$ 共线",
          "$\\therefore\\angle AOD=\\angle POA=90^\\circ$（垂直的定义）",
          "$\\because\\angle OAD+\\angle OAP=\\angle DAB=90^\\circ$，且 $\\angle OPA+\\angle OAP=90^\\circ$",
          "$\\therefore\\angle OAD=\\angle OPA$（同角的余角相等）",
          "$\\therefore\\triangle AOD\\sim\\triangle POA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{OA}{OP}=\\dfrac{OD}{OA}$（相似三角形的对应边成比例）",
          "$\\therefore OA^2=OD\\cdot OP$（比例的基本性质）",
          "$\\because$ 点 $E$ 在边 $BC$ 上且不与点 $B$ 重合，$\\angle ABE=90^\\circ$",
          "$\\therefore$ 在 $\\mathrm{Rt}\\triangle ABE$ 中，$AE^2=AB^2+BE^2>AB^2=AD^2$（勾股定理，且 $BE>0$，$AB=AD$）",
          "$\\because$ 点 $O$ 在正方形内部、点 $E$ 在边 $BC$ 上，且点 $D$、$O$、$E$、$P$ 共线，$AQ\\perp DP$，$\\therefore\\angle AOE=90^\\circ$（垂直的定义）",
          "在 $\\mathrm{Rt}\\triangle AOE$ 和 $\\mathrm{Rt}\\triangle AOD$ 中，$OE^2=AE^2-OA^2$，$OD^2=AD^2-OA^2$（勾股定理）",
          "$\\because AE^2>AD^2$",
          "$\\therefore OE^2>OD^2$，从而 $OE>OD$（$OE$、$OD$ 均为正数）",
          "$\\therefore OE\\cdot OP>OD\\cdot OP=OA^2$（不等式两边同乘正数 $OP$），即 $OA^2\\ne OE\\cdot OP$，结论②错误"
        ],
        "why": "看到乘积式 $OA^2=OE\\cdot OP$，先由 $\\mathrm{Rt}\\triangle DAP$ 斜边上的高 $OA$ 写出真正的乘积式 $OA^2=OD\\cdot OP$，再比较 $OE$ 和 $OD$ 是否相等。"
      },
      {
        "title": "证明 $\\triangle DAF\\cong\\triangle CDE$，判断结论③",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形，边 $AD=CD$，角 $\\angle ADF=\\angle DCE=90^\\circ$",
          "$\\because\\angle DAF+\\angle BAQ=\\angle DAB=90^\\circ$，$\\angle CDE+\\angle ADP=\\angle ADC=90^\\circ$，且第 1 步已证 $\\angle BAQ=\\angle ADP$",
          "$\\therefore\\angle DAF=\\angle CDE$（等角的余角相等，图中绿色双弧角）",
          "在 $\\triangle DAF$（图中淡橙色）和 $\\triangle CDE$（图中淡蓝色）中，$\\angle ADF=\\angle DCE=90^\\circ$，$AD=CD$，$\\angle DAF=\\angle CDE$",
          "$\\therefore\\triangle DAF\\cong\\triangle CDE$（ASA）",
          "$\\therefore S_{\\triangle DAF}=S_{\\triangle CDE}$（全等三角形的面积相等）",
          "两边同时减去公共部分 $\\triangle DOF$ 的面积，得 $S_{\\triangle DAF}-S_{\\triangle DOF}=S_{\\triangle CDE}-S_{\\triangle DOF}$",
          "即 $S_{\\triangle AOD}=S_{\\text{四边形}OECF}$，结论③正确",
          "综上，正确的结论有①③，共 $2$ 个"
        ],
        "why": "四边形 $OECF$ 是不规则图形，给四边形 $OECF$ 和 $\\triangle AOD$ 都补上公共的 $\\triangle DOF$，就变成了两个容易证全等的直角三角形 $\\triangle CDE$ 和 $\\triangle DAF$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "综上，正确的结论有①③，共 $2$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只看出了①垂直，没有想到给 $\\triangle AOD$ 和四边形 $OECF$ 补上公共的 $\\triangle DOF$ 去证明③，会漏选③。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把结论②里的 $OE$ 误当成了 $OD$，或者误以为 $OD=OE$，把错误结论②也算进了正确个数。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "①③正确，②错误，正确的结论共有 $2$ 个。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "①由 $\\triangle ABQ\\cong\\triangle DAP$ 必然成立，正确个数不可能是 $0$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\"><polygon points=\"60.41,154.48 60.41,336.55 179.15,154.48\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"242.48,154.48 60.41,154.48 242.48,273.22\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"60.41,336.55 242.48,336.55 242.48,154.48 60.41,154.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.48\" y1=\"336.55\" x2=\"339.59\" y2=\"336.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.48\" y1=\"154.48\" x2=\"242.48\" y2=\"57.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.41\" y1=\"336.55\" x2=\"242.48\" y2=\"57.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.41\" y1=\"154.48\" x2=\"339.59\" y2=\"336.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.41\" y1=\"336.55\" x2=\"242.48\" y2=\"273.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"138.26,217.19 129.88,211.73 135.35,203.35\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M72.43,318.12 A22,22 0 0,1 82.41,336.55\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M78.84,166.5 A22,22 0 0,1 60.41,176.48\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M60.41,308.55 A28,28 0 0,1 75.71,313.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M60.41,304.55 A32,32 0 0,1 77.89,309.75\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M88.41,154.48 A28,28 0 0,1 83.87,169.78\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M92.41,154.48 A32,32 0 0,1 87.22,171.96\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"60.41\" cy=\"336.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.41\" y=\"350.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"242.48\" cy=\"336.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"237.48\" y=\"354.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"242.48\" cy=\"154.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.48\" y=\"159.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"60.41\" cy=\"154.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.41\" y=\"148.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"339.59\" cy=\"336.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"345.59\" y=\"350.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"242.48\" cy=\"57.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.48\" y=\"59.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"179.15\" cy=\"154.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"163.15\" y=\"146.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"242.48\" cy=\"273.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"251.48\" y=\"269.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"143.72\" cy=\"208.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"141.72\" y=\"230.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text></svg>",
        "caption": "正方形中的垂直关系与全等三角形 $\\triangle DAF$、$\\triangle CDE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "由 $\\triangle ABQ\\cong\\triangle DAP$ 得 $\\angle BAQ=\\angle ADP$ 及直角 $\\angle AOD=90^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle DAF$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle CDE$，与 $\\triangle DAF$ 全等，同减 $\\triangle DOF$ 得面积相等"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "等角的余角 $\\angle DAF=\\angle CDE$"
          }
        ]
      }
    ],
    "pitfalls": [
      "看到 $OA^2=OE\\cdot OP$ 觉得像直角三角形斜边上高对应的相似乘积式就误判②正确，其实真正成立的是 $OA^2=OD\\cdot OP$，而 $OE>OD$。",
      "证③时想直接分别算 $\\triangle AOD$ 和四边形 $OECF$ 的面积会算得很繁琐，用“全等三角形面积同减公共部分”一步就能解决。"
    ],
    "summary": "正方形中不规则图形面积相等问题，常补上一块公共图形转化为全等三角形；判断乘积式先用相似写出确切等式再比线段大小。"
  },
  "11": {
    "answer": "$\\dfrac{5}{3}$",
    "knowledge": [
      {
        "name": "设参数法求分式的值",
        "content": "已知 $\\dfrac{a}{m}=\\dfrac{b}{n}$ 时，可以设 $\\dfrac{a}{m}=\\dfrac{b}{n}=k$（$k\\ne 0$），从而得到 $a=mk$、$b=nk$，再代入所求分式消去 $k$。已知两个字母的比例关系求齐次分式的值时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{2}=\\frac{b}{3}$",
        "m": "可设比值为 $k$（$k\\ne 0$），得 $a=2k$，$b=3k$。",
        "at": [
          [
            1,
            "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a+b}{b}=$",
        "m": "把 $a=2k$，$b=3k$ 代入分式 $\\dfrac{a+b}{b}$ 并约分。"
      }
    ],
    "idea": "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$，把 $a$ 和 $b$ 都用 $k$ 表示出来，代入分式约去 $k$。",
    "steps": [
      {
        "title": "设参数 $k$ 代入化简",
        "work": [
          "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$（$k\\ne 0$，因为 $b$ 在所求分式的分母上，$b\\ne 0$）",
          "$\\therefore a=2k$，$b=3k$",
          "$\\dfrac{a+b}{b}=\\dfrac{2k+3k}{3k}$",
          "$=\\dfrac{5k}{3k}$",
          "$=\\dfrac{5}{3}$（分子分母同除以 $k$）"
        ],
        "why": "设同一个字母 $k$ 后，分子和分母都变成含 $k$ 的单项式，直接约掉 $k$ 就不会算错。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{5}{3}$（分子分母同除以 $k$）"
    ],
    "check": "也可以拆分子：由 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 得 $\\dfrac{a}{b}=\\dfrac{2}{3}$，故 $\\dfrac{a+b}{b}=\\dfrac{a}{b}+1=\\dfrac{2}{3}+1=\\dfrac{5}{3}$。",
    "pitfalls": [
      "把 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 误看成 $a=3$、$b=2$，会错算出 $\\dfrac{3+2}{2}=\\dfrac{5}{2}$。"
    ],
    "summary": "看到比例式 $\\dfrac{a}{2}=\\dfrac{b}{3}$，可设比值等于 $k$（即 $a=2k$、$b=3k$），代入所求分式约去 $k$ 最不容易出错。"
  },
  "12": {
    "answer": "$\\dfrac{3}{2}$",
    "knowledge": [
      {
        "name": "平行线分线段成比例的推论",
        "content": "平行于三角形一边的直线截其他两边（或两边的延长线），所得的对应线段成比例。图形中出现多条平行线且两条截线相交时，可按每对平行线分段找比例，再统一用同一条线段表示。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\parallel EF\\parallel CD$",
        "m": "上方 $AB\\parallel EF$ 构成“8 字”比例，下方 $EF\\parallel CD$ 构成“A 字”比例，能把 $BO$、$EC$ 都用 $OE$ 表示出来。",
        "at": [
          [
            1,
            "$\\because AB\\parallel EF$"
          ],
          [
            2,
            "$\\because EF\\parallel CD$"
          ]
        ]
      },
      {
        "q": "点 $O$ 在平行线 $AB$ 与 $EF$ 之间，直线 $AD$ 上依次为 $A$、$O$、$F$、$D$，直线 $BC$ 上依次为 $B$、$O$、$E$、$C$",
        "src": "题图",
        "m": "点 $O$ 在线段 $BE$ 上，所以 $BE=BO+OE$，而点 $E$ 在线段 $OC$ 上。",
        "at": [
          [
            1,
            "$\\therefore BE=BO+OE=2OE+OE=3OE$"
          ]
        ]
      },
      {
        "q": "$AO=2$，$OF=1$，$FD=2$",
        "m": "给出了截线 $AD$ 上三段的长度，先用 $AO$、$OF$ 求 $BO$ 与 $OE$ 的比，再用 $OF$、$FD$ 求 $OE$ 与 $EC$ 的比。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{BO}{OE}=\\dfrac{AO}{OF}=\\dfrac{2}{1}=2$"
          ],
          [
            2,
            "$\\therefore\\dfrac{OE}{EC}=\\dfrac{OF}{FD}=\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{BE}{EC}$ 的值",
        "m": "把 $BE$ 和 $EC$ 都用 $OE$ 表示后相除。"
      }
    ],
    "idea": "以中间线段 $OE$ 为桥梁，先由 $AB\\parallel EF$ 把 $BO$ 和 $BE$ 用 $OE$ 表示，再由 $EF\\parallel CD$ 把 $EC$ 用 $OE$ 表示，最后作比消去 $OE$。",
    "steps": [
      {
        "title": "由 $AB\\parallel EF$ 用 $OE$ 表示 $BE$",
        "work": [
          "$\\because AB\\parallel EF$",
          "$\\therefore\\dfrac{BO}{OE}=\\dfrac{AO}{OF}=\\dfrac{2}{1}=2$（平行于三角形一边的直线截其他两边的延长线，所得对应线段成比例）",
          "$\\therefore BO=2OE$",
          "$\\therefore BE=BO+OE=2OE+OE=3OE$"
        ],
        "why": "交点 $O$ 在线段 $BE$ 内部，所以必须先把 $BO$ 求出来，再加上 $OE$ 才能得到整段 $BE$。"
      },
      {
        "title": "由 $EF\\parallel CD$ 用 $OE$ 表示 $EC$，求比值",
        "work": [
          "$\\because EF\\parallel CD$",
          "$\\therefore\\dfrac{OE}{EC}=\\dfrac{OF}{FD}=\\dfrac{1}{2}$（平行于三角形一边的直线截其他两边，所得对应线段成比例）",
          "$\\therefore EC=2OE$",
          "$\\therefore\\dfrac{BE}{EC}=\\dfrac{3OE}{2OE}=\\dfrac{3}{2}$（分子分母同除以 $OE$）"
        ],
        "why": "$BE$ 和 $EC$ 都写成 $OE$ 的倍数后，作比时未知的 $OE$ 直接约掉。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\dfrac{BE}{EC}=\\dfrac{3OE}{2OE}=\\dfrac{3}{2}$（分子分母同除以 $OE$）"
    ],
    "check": "也可以直接看三条平行线 $AB\\parallel EF\\parallel CD$ 截直线 $AD$、$BC$：在 $AB$ 与 $EF$ 之间的线段 $AF=AO+OF=2+1=3$，在 $EF$ 与 $CD$ 之间的线段 $FD=2$，对应 $\\dfrac{BE}{EC}=\\dfrac{AF}{FD}=\\dfrac{3}{2}$。",
    "pitfalls": [
      "忘记 $BE=BO+OE$，把 $BO$ 当成 $BE$，算出 $\\dfrac{BO}{EC}=\\dfrac{2OE}{2OE}=1$。",
      "把 $\\dfrac{OE}{EC}=\\dfrac{OF}{FD}$ 错写成 $\\dfrac{OE}{EC}=\\dfrac{OF}{OD}=\\dfrac{1}{3}$，导致把 $EC$ 算成 $3OE$。"
    ],
    "summary": "三条平行线截相交直线时，先看清交点 $O$ 落在哪两条平行线之间，以公用段 $OE$ 为桥梁把所求两段表示出来再作比。"
  },
  "13": {
    "answer": "$2000$",
    "knowledge": [
      {
        "name": "用频率估计概率（标记重捕法）",
        "content": "多次试验中，带标记个体出现的频率稳定在 $p$ 附近，说明带标记个体约占总体的 $p$，即 $\\dfrac{\\text{带标记个体数}}{\\text{总体总数}}\\approx p$。已知标记数和稳定频率、估计总数时用。"
      }
    ],
    "keys": [
      {
        "q": "捕获 $50$ 条鱼，在每一条鱼身上做好标记",
        "m": "鱼塘里做过记号的鱼共有 $50$ 条，做分子。",
        "at": [
          [
            1,
            "$\\dfrac{50}{x}=2.5\\%$"
          ]
        ]
      },
      {
        "q": "频率稳定在 $2.5\\%$ 左右",
        "m": "用频率估计概率，说明做记号的鱼约占鱼塘总鱼数的 $2.5\\%$。",
        "at": [
          [
            1,
            "有记号的鱼占鱼塘总鱼数的比例约是 $2.5\\%$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "鱼塘中估计有鱼",
        "m": "设鱼塘里大约有 $x$ 条鱼，列方程解出 $x$。"
      }
    ],
    "idea": "用稳定频率 $2.5\\%$ 估计做记号的鱼占总数的比例，由“$50$ 条除以总鱼数等于 $2.5\\%$”列方程求出总鱼数。",
    "steps": [
      {
        "title": "列方程估计总鱼数",
        "work": [
          "设鱼塘中大约有鱼 $x$ 条",
          "由多次试验的频率稳定在 $2.5\\%$，可知有记号的鱼占鱼塘总鱼数的比例约是 $2.5\\%$",
          "$\\dfrac{50}{x}=2.5\\%$（用样本频率估计总体比例）",
          "$\\dfrac{50}{x}=0.025$（把百分数化成小数：$2.5\\%=\\dfrac{2.5}{100}=0.025$）",
          "$x=50\\div 0.025=2000$（两边同乘 $x$ 再除以 $0.025$）"
        ],
        "why": "$50$ 条鱼是总体里的一部分，占总体的 $2.5\\%$，已知部分和占比求总体要用除法。"
      }
    ],
    "end": [
      1,
      "$x=50\\div 0.025=2000$（两边同乘 $x$ 再除以 $0.025$）"
    ],
    "check": "$2000$ 条鱼里有 $50$ 条带记号，占比为 $\\dfrac{50}{2000}=\\dfrac{1}{40}=0.025=2.5\\%$，与题意一致。",
    "pitfalls": [
      "把 $2.5\\%$ 错化成 $0.25$，会少算一个 $0$，错填 $200$。",
      "把除法算成乘法 $50\\times 2.5\\%=1.25$，总鱼数不可能比捕获的 $50$ 条还少。"
    ],
    "summary": "标记重捕估总数：总数约等于“标记数量除以稳定频率”，百分数化小数时小数点要向左移两位。"
  },
  "14": {
    "answer": "①③",
    "knowledge": [
      {
        "name": "三边成比例的两个三角形相似",
        "content": "如果两个三角形的三组对应边的比都相等，那么这两个三角形相似。网格中找相似三角形时，先用勾股定理把每个三角形的三边按从小到大算出来，再检验三组边之比是否相等。"
      }
    ],
    "keys": [
      {
        "q": "四个三角形都在边长为 $1$ 的小正方形网格的格点上",
        "src": "题图",
        "m": "每条斜边都可以看作某个格点直角三角形的斜边，用勾股定理就能算出精确边长。",
        "at": [
          [
            1,
            "设每个小正方形的边长为 $1$，用勾股定理分别求出四个三角形的三边长"
          ]
        ]
      },
      {
        "goal": true,
        "q": "网格中相似的两个三角形是",
        "m": "把每个三角形的三边从小到大排列，找出三边之比完全相同的两个序号。"
      }
    ],
    "idea": "设每个小格边长为 $1$，先用勾股定理求出四个三角形各自的三边长并从小到大排好，再计算三组对应边的比值，找出比值完全相等的两个三角形。",
    "steps": [
      {
        "title": "用勾股定理分别求出四个三角形的三边长",
        "work": [
          "设每个小正方形的边长为 $1$，用勾股定理分别求出四个三角形的三边长（按从小到大排列）",
          "图①：右短斜边 $\\sqrt{1^2+1^2}=\\sqrt{2}$，水平底边 $2$，左长斜边 $\\sqrt{3^2+1^2}=\\sqrt{10}$，三边为 $\\sqrt{2}$，$2$，$\\sqrt{10}$",
          "图②：右斜边 $\\sqrt{1^2+1^2}=\\sqrt{2}$，左斜边 $\\sqrt{2^2+1^2}=\\sqrt{5}$，水平底边 $3$，三边为 $\\sqrt{2}$，$\\sqrt{5}$，$3$",
          "图③：左竖边 $2$，下斜边 $\\sqrt{2^2+2^2}=2\\sqrt{2}$，上长斜边 $\\sqrt{2^2+4^2}=2\\sqrt{5}$，三边为 $2$，$2\\sqrt{2}$，$2\\sqrt{5}$",
          "图④：上短斜边 $\\sqrt{1^2+1^2}=\\sqrt{2}$，左竖边 $3$，右长斜边 $\\sqrt{1^2+4^2}=\\sqrt{17}$，三边为 $\\sqrt{2}$，$3$，$\\sqrt{17}$"
        ],
        "why": "网格里的三角形没有直接标出角度，但顶点全在格点上，数出水平和竖直格数就能立刻用勾股定理算出三边长。"
      },
      {
        "title": "比较三边之比确定相似的三角形",
        "work": [
          "将图①的三边与图③的三边按从小到大分别作比：",
          "$\\dfrac{\\sqrt{2}}{2}=\\dfrac{\\sqrt{2}}{2}$，$\\dfrac{2}{2\\sqrt{2}}=\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}$，$\\dfrac{\\sqrt{10}}{2\\sqrt{5}}=\\dfrac{\\sqrt{2}}{2}$",
          "$\\therefore$ 图①与图③的三边对应成比例，图①与图③相似（三边成比例的两个三角形相似）",
          "图②三边之比为 $\\sqrt{2}:\\sqrt{5}:3$，图④三边之比为 $\\sqrt{2}:3:\\sqrt{17}$，与其他三角形均不成比例",
          "$\\therefore$ 网格中相似的两个三角形是①③"
        ],
        "why": "三边都按从小到大排好后再作比，就能保证最短边对最短边、最长边对最长边，不会找错对应边。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 网格中相似的两个三角形是①③"
    ],
    "pitfalls": [
      "不计算三边长，只凭眼睛觉得图①和图②都是钝角三角形且底边水平，容易错填①②。",
      "化简二次根式出错，如忘记把 $\\sqrt{8}$ 化为 $2\\sqrt{2}$、$\\sqrt{20}$ 化为 $2\\sqrt{5}$，导致看不出 $\\dfrac{2}{2\\sqrt{2}}=\\dfrac{\\sqrt{10}}{2\\sqrt{5}}$。"
    ],
    "summary": "网格判相似，先用勾股定理算三边、再从小到大排好、最后逐对求比值，看三组比是否完全相等。"
  },
  "15": {
    "answer": "$8.4$ 或 $2$ 或 $12$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "两个直角三角形已经有一组直角相等，只要夹直角的两组直角边对应成比例，这两个直角三角形就相似。题目没有用“$\\sim$”固定顶点顺序时，必须分两种直角边对应关系讨论。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\perp BD$，$CD\\perp BD$",
        "m": "$\\angle B=\\angle D=90^\\circ$，两个三角形都是直角三角形，直角顶点 $B$ 一定对应直角顶点 $D$。",
        "at": [
          [
            1,
            "$\\because AB\\perp BD$，$CD\\perp BD$"
          ]
        ]
      },
      {
        "q": "$AB=6$，$CD=4$，$BD=14$",
        "m": "设 $PB=x$，则 $PD=14-x$，两条已知直角边分别是 $6$ 和 $4$。",
        "at": [
          [
            1,
            "设 $PB=x$（$0<x<14$），则 $PD=BD-PB=14-x$"
          ]
        ]
      },
      {
        "q": "以 $P$，$C$，$D$ 为顶点的三角形与 $\\triangle ABP$ 相似",
        "m": "没有写明符号“$\\sim$”的顺序，所以直角边 $AB$ 可能对应 $CD$，也可能对应 $PD$，必须分两种情况讨论。",
        "at": [
          [
            2,
            "情况一：$\\triangle ABP\\sim\\triangle CDP$"
          ],
          [
            3,
            "情况二：$\\triangle ABP\\sim\\triangle PDC$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$PB$ 的长",
        "m": "把两种情况算出的满足 $0<x<14$ 的值全部写出来。"
      }
    ],
    "idea": "两个三角形的直角 $\\angle B$ 与 $\\angle D$ 一定对应，但其余两对顶点可以有两种配对方式。设 $PB=x$，分别按 $\\triangle ABP\\sim\\triangle CDP$ 和 $\\triangle ABP\\sim\\triangle PDC$ 列方程求解。",
    "steps": [
      {
        "title": "设未知数并确定直角对应",
        "work": [
          "$\\because AB\\perp BD$，$CD\\perp BD$",
          "$\\therefore\\angle B=\\angle D=90^\\circ$（垂直的定义）",
          "设 $PB=x$（$0<x<14$），则 $PD=BD-PB=14-x$"
        ],
        "why": "点 $P$ 在线段 $BD$ 上移动，设 $PB=x$ 就能把 $PD$ 也表示出来，同时明确 $x$ 必须大于 $0$ 且小于 $14$。"
      },
      {
        "title": "情况一：按 $\\triangle ABP\\sim\\triangle CDP$ 求解",
        "work": [
          "情况一：$\\triangle ABP\\sim\\triangle CDP$（见图解 1，此时 $AB$ 对应 $CD$，$BP$ 对应 $DP$）",
          "$\\therefore\\dfrac{AB}{CD}=\\dfrac{BP}{DP}$（相似三角形的对应边成比例）",
          "$\\dfrac{6}{4}=\\dfrac{x}{14-x}$（代入 $AB=6$，$CD=4$，$BP=x$，$DP=14-x$）",
          "$6(14-x)=4x$（交叉相乘）",
          "$84-6x=4x$（去括号）",
          "$10x=84$（移项、合并同类项）",
          "$x=8.4$（两边都除以 $10$，满足 $0<8.4<14$）"
        ],
        "why": "先算 $AB$ 对 $CD$（竖直边对竖直边、水平边对水平边）的情形。"
      },
      {
        "title": "情况二：按 $\\triangle ABP\\sim\\triangle PDC$ 求解",
        "work": [
          "情况二：$\\triangle ABP\\sim\\triangle PDC$（见图解 2，此时 $AB$ 对应 $PD$，$BP$ 对应 $DC$）",
          "$\\therefore\\dfrac{AB}{PD}=\\dfrac{BP}{DC}$（相似三角形的对应边成比例）",
          "$\\dfrac{6}{14-x}=\\dfrac{x}{4}$（代入 $AB=6$，$PD=14-x$，$BP=x$，$DC=4$）",
          "$x(14-x)=24$（交叉相乘）",
          "$x^2-14x+24=0$（展开并移项整理）",
          "$(x-2)(x-12)=0$（因式分解）",
          "$x_1=2$，$x_2=12$（两个值均满足 $0<x<14$）",
          "$\\therefore PB$ 的长为 $8.4$ 或 $2$ 或 $12$"
        ],
        "why": "再算 $AB$ 对 $PD$（竖直边对水平边）的情形，得到一元二次方程，有两个满足范围的解（图解 2 中红色 $P_1$ 与蓝色 $P_2$）。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore PB$ 的长为 $8.4$ 或 $2$ 或 $12$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 238.64\"><polygon points=\"55.18,48.54 55.18,181.25 240.96,181.25\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"364.82,92.78 364.82,181.25 240.96,181.25\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"55.18\" y1=\"181.25\" x2=\"364.82\" y2=\"181.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.18\" y1=\"48.54\" x2=\"55.18\" y2=\"181.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"364.82\" y1=\"92.78\" x2=\"364.82\" y2=\"181.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.18\" y1=\"48.54\" x2=\"240.96\" y2=\"181.25\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"364.82\" y1=\"92.78\" x2=\"240.96\" y2=\"181.25\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"55.18,171.25 65.18,171.25 65.18,181.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"364.82,171.25 354.82,171.25 354.82,181.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M218.96,181.25 A22,22 0 0,1 223.06,168.46\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M258.87,168.46 A22,22 0 0,1 262.96,181.25\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"55.18\" cy=\"48.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.18\" y=\"52.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.18\" cy=\"181.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.18\" y=\"195.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"364.82\" cy=\"92.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.82\" y=\"96.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"364.82\" cy=\"181.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.82\" y=\"195.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"240.96\" cy=\"181.25\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"236.96\" y=\"199.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"39.18\" y=\"119.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"372.82\" y=\"142.01\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"138.07\" y=\"197.25\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">8.4</text><text x=\"292.89\" y=\"197.25\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">5.6</text></svg>",
        "caption": "情况一：$\\triangle ABP\\sim\\triangle CDP$，此时 $PB=8.4$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "蓝色虚线 $AP$ 及淡蓝色 $\\triangle ABP$（$AB=6$，$PB=8.4$）"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "红色虚线 $CP$ 及淡红色 $\\triangle CDP$（$CD=4$，$PD=5.6$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应角 $\\angle APB=\\angle CPD$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 243.06\"><polygon points=\"55.18,48.54 55.18,181.25 99.41,181.25\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"99.41,181.25 364.82,181.25 364.82,92.78\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"55.18\" y1=\"181.25\" x2=\"364.82\" y2=\"181.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.18\" y1=\"48.54\" x2=\"55.18\" y2=\"181.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"364.82\" y1=\"92.78\" x2=\"364.82\" y2=\"181.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.18\" y1=\"48.54\" x2=\"99.41\" y2=\"181.25\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"364.82\" y1=\"92.78\" x2=\"99.41\" y2=\"181.25\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.18\" y1=\"48.54\" x2=\"320.59\" y2=\"181.25\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"364.82\" y1=\"92.78\" x2=\"320.59\" y2=\"181.25\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"55.18,171.25 65.18,171.25 65.18,181.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"364.82,171.25 354.82,171.25 354.82,181.25\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M62.13,69.41 A22,22 0 0,1 55.18,70.54\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M124.08,173.03 A26,26 0 0,1 125.41,181.25\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"55.18\" cy=\"48.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.18\" y=\"52.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.18\" cy=\"181.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.18\" y=\"195.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"364.82\" cy=\"92.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.82\" y=\"96.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"364.82\" cy=\"181.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"370.82\" y=\"195.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"99.41\" cy=\"181.25\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"91.41\" y=\"200.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"320.59\" cy=\"181.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"312.59\" y=\"200.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"39.18\" y=\"119.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"372.82\" y=\"142.01\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text></svg>",
        "caption": "情况二：$\\triangle ABP\\sim\\triangle PDC$，得 $P_1$（$PB=2$）和 $P_2$（$PB=12$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "$PB=2$ 时的 $AP_1$、$CP_1$（红色淡色为 $\\triangle ABP_1$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle P_1DC$，与 $\\triangle ABP_1$ 相似"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "$PB=12$ 时的 $AP_2$、$CP_2$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应角 $\\angle BAP_1=\\angle CP_1D$"
          }
        ]
      }
    ],
    "check": "验三个解：① $PB=8.4$，$PD=5.6$，$\\dfrac{6}{4}=1.5$，$\\dfrac{8.4}{5.6}=1.5$；② $PB=2$，$PD=12$，$\\dfrac{6}{12}=\\dfrac{2}{4}=\\dfrac{1}{2}$；③ $PB=12$，$PD=2$，$\\dfrac{6}{2}=\\dfrac{12}{4}=3$，均相似。",
    "pitfalls": [
      "只写 $\\triangle ABP\\sim\\triangle CDP$ 算出 $8.4$，忘记“以 $P$，$C$，$D$ 为顶点的三角形”没有固定对应顺序，漏掉 $2$ 和 $12$。",
      "解 $x^2-14x+24=0$ 时把 $24$ 错拆成 $4\\times 6$，漏找 $2\\times 12=24$ 且 $2+12=14$。"
    ],
    "summary": "题目写“以三点为顶点的三角形与已知三角形相似”且没用“$\\sim$”连写时，确定唯一对应的角后，把夹这个角的两边分两种顺序讨论。"
  },
  "16": {
    "answer": "（1）$x_1=0$，$x_2=7$；（2）$x_1=\\dfrac{3+\\sqrt{7}}{2}$，$x_2=\\dfrac{3-\\sqrt{7}}{2}$",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "当方程一边为 $0$，另一边容易提取公因式或分解为两个一次因式的乘积时，令每个因式分别为 $0$ 求解。如缺常数项的方程 $ax^2+bx=0$ 最适合提公因式。"
      },
      {
        "name": "公式法解一元二次方程",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne 0$），先算判别式 $\\Delta=b^2-4ac$；当 $\\Delta\\ge 0$ 时，根为 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。方程不容易因式分解时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-7x=0$",
        "m": "没有常数项，左边两项都有公因式 $x$，直接提公因式最快。",
        "at": [
          [
            1,
            "方程 $x^2-7x=0$ 左边提取公因式 $x$"
          ]
        ]
      },
      {
        "q": "$2x^2-6x+1=0$",
        "m": "不容易直接拆成整数因式，确定 $a=2$、$b=-6$、$c=1$ 用公式法最稳妥。",
        "at": [
          [
            2,
            "方程 $2x^2-6x+1=0$ 中，$a=2$，$b=-6$，$c=1$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解方程",
        "m": "分别求出两个一元二次方程的全部实数根。"
      }
    ],
    "idea": "第（1）题缺常数项，提取公因式 $x$ 求解；第（2）题不易因式分解，用求根公式先算判别式再化简根式。",
    "steps": [
      {
        "title": "（1）用因式分解法解 $x^2-7x=0$",
        "work": [
          "方程 $x^2-7x=0$ 左边提取公因式 $x$，得 $x(x-7)=0$",
          "$\\therefore x=0$ 或 $x-7=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
          "$\\therefore x_1=0$，$x_2=7$"
        ],
        "why": "切忌两边直接除以 $x$，因为 $x$ 可能等于 $0$；提取公因式才能把 $x=0$ 这个根完整留下来。"
      },
      {
        "title": "（2）用公式法解 $2x^2-6x+1=0$",
        "work": [
          "方程 $2x^2-6x+1=0$ 中，$a=2$，$b=-6$，$c=1$",
          "$\\Delta=b^2-4ac=(-6)^2-4\\times 2\\times 1=36-8=28>0$（方程有两个不相等的实数根）",
          "$x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}=\\dfrac{-(-6)\\pm\\sqrt{28}}{2\\times 2}$（一元二次方程求根公式）",
          "$=\\dfrac{6\\pm 2\\sqrt{7}}{4}$（化简 $\\sqrt{28}=\\sqrt{4\\times 7}=2\\sqrt{7}$）",
          "$=\\dfrac{3\\pm\\sqrt{7}}{2}$（分子分母同时除以 $2$）",
          "$\\therefore x_1=\\dfrac{3+\\sqrt{7}}{2}$，$x_2=\\dfrac{3-\\sqrt{7}}{2}$"
        ],
        "why": "先算 $\\Delta=28>0$ 确认有实数根，代入公式后把 $\\sqrt{28}$ 化成最简二次根式 $2\\sqrt{7}$，再与分母 $4$ 约分。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore x_1=\\dfrac{3+\\sqrt{7}}{2}$，$x_2=\\dfrac{3-\\sqrt{7}}{2}$"
    ],
    "check": "第（1）题：$0^2-7\\times 0=0$，$7^2-7\\times 7=0$。第（2）题：两根之和为 $\\dfrac{3+\\sqrt{7}}{2}+\\dfrac{3-\\sqrt{7}}{2}=3$（等于 $-\\dfrac{b}{a}=-\\dfrac{-6}{2}=3$），两根之积为 $\\dfrac{3+\\sqrt{7}}{2}\\times\\dfrac{3-\\sqrt{7}}{2}=\\dfrac{9-7}{4}=\\dfrac{1}{2}$（等于 $\\dfrac{c}{a}=\\dfrac{1}{2}$），均正确。",
    "pitfalls": [
      "第（1）题把方程两边同时除以 $x$，只写出 $x=7$，漏掉了根 $x=0$。",
      "第（2）题约分时只把 $6$ 和 $4$ 约分，忘记把 $2\\sqrt{7}$ 也同时除以 $2$，或把 $b=-6$ 的负号丢掉写成 $\\dfrac{-6\\pm 2\\sqrt{7}}{4}$。"
    ],
    "summary": "解一元二次方程先观察特征：缺常数项用提公因式法，难分解用公式法，最后记得把根式和分数化到最简。"
  },
  "17": {
    "answer": "$\\triangle ABE\\cong\\triangle ADF$",
    "knowledge": [
      {
        "name": "菱形的性质",
        "content": "菱形的四条边都相等，菱形的对角相等。题目给出四边形是菱形时，可立刻写出四边相等和对角相等作为证明条件。"
      },
      {
        "name": "角角边（AAS）判定三角形全等",
        "content": "两角分别相等且其中一组等角的对边相等的两个三角形全等。两个直角三角形已有一组锐角相等和斜边相等时，常用 AAS 证明全等。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD$ 是菱形",
        "m": "菱形四条边相等，得 $AB=AD$；菱形对角相等，得 $\\angle B=\\angle D$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ]
        ]
      },
      {
        "q": "$AE\\perp BC$ 于点 $E$，$AF\\perp CD$ 于点 $F$",
        "m": "垂直带来两个直角 $\\angle AEB=\\angle AFD=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because AE\\perp BC$，$AF\\perp CD$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\triangle ABE\\cong\\triangle ADF$",
        "m": "找齐这两个三角形的两组等角和一组等边，用 AAS 证明。"
      }
    ],
    "idea": "由菱形的性质得到 $AB=AD$ 和 $\\angle B=\\angle D$，由两条垂线得到 $\\angle AEB=\\angle AFD=90^\\circ$，再用 AAS 证明两三角形全等。",
    "steps": [
      {
        "title": "整理边角条件并由 AAS 证全等",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore AB=AD$，$\\angle B=\\angle D$（菱形的四条边相等，菱形的对角相等）",
          "$\\because AE\\perp BC$，$AF\\perp CD$",
          "$\\therefore\\angle AEB=\\angle AFD=90^\\circ$（垂直的定义）",
          "在 $\\triangle ABE$ 和 $\\triangle ADF$ 中：",
          "$\\begin{cases} \\angle AEB=\\angle AFD=90^\\circ \\\\ \\angle B=\\angle D \\\\ AB=AD \\end{cases}$",
          "$\\therefore\\triangle ABE\\cong\\triangle ADF$（AAS）"
        ],
        "why": "边 $AB$ 是 $\\angle AEB$ 的对边，边 $AD$ 是 $\\angle AFD$ 的对边，两组角分别相等且一组等角的对边相等，正好满足 AAS。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\triangle ABE\\cong\\triangle ADF$（AAS）"
    ],
    "pitfalls": [
      "把判定依据误写成 HL 或 ASA。HL 需要一条直角边和斜边相等，本题没有给出直角边相等；ASA 需要两角的夹边相等，而 $AB$ 不是 $\\angle B$ 与 $\\angle AEB$ 的夹边，本题应写 AAS。"
    ],
    "summary": "菱形里向两边作高证两个直角三角形全等，直接用“对角相等 + 直角相等 + 邻边相等”构成 AAS。"
  },
  "18": {
    "answer": "$\\angle B=\\angle D$",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形的两组边对应成比例，并且这两组边的夹角相等，那么这两个三角形相似。当两条线段相交构成对顶角、且给出四条线段长度时，优先用这个定理证明相似。"
      }
    ],
    "keys": [
      {
        "q": "$AB$、$CD$ 相交于点 $O$",
        "m": "交点 $O$ 处形成一对相等的对顶角 $\\angle DOA=\\angle BOC$。",
        "at": [
          [
            1,
            "$\\because\\angle DOA=\\angle BOC$"
          ]
        ]
      },
      {
        "q": "$OA=6$，$OD=8$，$OB=4$，$OC=3$",
        "m": "在 $\\triangle DOA$ 中两边是 $OA=6$、$OD=8$，在 $\\triangle BOC$ 中两边是 $OC=3$、$OB=4$，按短对短、长对长作比都等于 $2$。",
        "at": [
          [
            1,
            "$\\dfrac{OA}{OC}=\\dfrac{6}{3}=2$，$\\dfrac{OD}{OB}=\\dfrac{8}{4}=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\angle B=\\angle D$",
        "m": "先证 $\\triangle DOA\\sim\\triangle BOC$，再由相似三角形对应角相等得出结论。"
      }
    ],
    "idea": "先分别计算 $\\dfrac{OA}{OC}$ 与 $\\dfrac{OD}{OB}$ 验证比值相等，结合对顶角 $\\angle DOA=\\angle BOC$ 证 $\\triangle DOA\\sim\\triangle BOC$，从而得出对应角 $\\angle B=\\angle D$。",
    "steps": [
      {
        "title": "计算边比并证明 $\\triangle DOA\\sim\\triangle BOC$",
        "work": [
          "在 $\\triangle DOA$ 和 $\\triangle BOC$ 中：",
          "$\\dfrac{OA}{OC}=\\dfrac{6}{3}=2$，$\\dfrac{OD}{OB}=\\dfrac{8}{4}=2$",
          "$\\therefore\\dfrac{OA}{OC}=\\dfrac{OD}{OB}$（等量代换）",
          "又 $\\because\\angle DOA=\\angle BOC$（对顶角相等）",
          "$\\therefore\\triangle DOA\\sim\\triangle BOC$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "$\\triangle DOA$ 里的较短边 $OA=6$ 对应 $\\triangle BOC$ 里的较短边 $OC=3$，较长边 $OD=8$ 对应较长边 $OB=4$，夹角又是对顶角。"
      },
      {
        "title": "由相似得出对应角相等",
        "work": [
          "$\\because\\triangle DOA\\sim\\triangle BOC$",
          "$\\therefore\\angle B=\\angle D$（相似三角形的对应角相等）"
        ],
        "why": "在 $\\triangle DOA\\sim\\triangle BOC$ 中，第一个字母 $D$ 对应第一个字母 $B$，所以 $\\angle D$ 与 $\\angle B$ 是对应角。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\angle B=\\angle D$（相似三角形的对应角相等）"
    ],
    "pitfalls": [
      "把同一直线上的线段拿去配对，错算 $\\dfrac{OA}{OB}=\\dfrac{6}{4}=\\dfrac{3}{2}$ 和 $\\dfrac{OD}{OC}=\\dfrac{8}{3}$，发现不相等就卡住。写比时要“短边比短边、长边比长边”。",
      "写相似时字母顺序不对应，如错写成 $\\triangle DOA\\sim\\triangle COB$，会导致对应角找错。"
    ],
    "summary": "“8 字型”相交线给四边长证角相等，把两个三角形夹对顶角的两边按“短对短、长对长”分别作比，相等即可用“两边成比例且夹角相等”证相似。"
  },
  "19": {
    "answer": "（1）$69$；（2）$x=4$，$y=18$",
    "knowledge": [
      {
        "name": "相似多边形的性质",
        "content": "相似多边形的对应角相等，对应边的比相等。已知两个相似四边形的部分角和边、求未知角和边长时用。"
      },
      {
        "name": "四边形内角和",
        "content": "任意四边形的四个内角之和等于 $360^\\circ$。已知四边形的三个内角求第四个内角时用。"
      }
    ],
    "keys": [
      {
        "q": "四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$",
        "m": "顶点按字母顺序一一对应：$A$ 对 $A'$、$B$ 对 $B'$、$C$ 对 $C'$、$D$ 对 $D'$，对应角相等、对应边成比例。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$"
          ],
          [
            2,
            "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$"
          ]
        ]
      },
      {
        "q": "$\\angle A=60^\\circ$，$\\angle D=96^\\circ$，$\\angle C'=135^\\circ$",
        "src": "题图",
        "m": "由对应角相等先得 $\\angle C=135^\\circ$，再结合 $\\angle A$、$\\angle D$ 用四边形内角和求 $\\angle B$。",
        "at": [
          [
            1,
            "$\\therefore\\angle C=\\angle C'=135^\\circ$"
          ],
          [
            1,
            "$\\angle B=360^\\circ-60^\\circ-96^\\circ-135^\\circ$"
          ]
        ]
      },
      {
        "q": "$AD=12$，$BC=6$，$AB=y$，$A'D'=8$，$B'C'=x$，$A'B'=12$",
        "src": "题图",
        "m": "已知完整对应边 $AD$ 与 $A'D'$ 的比是 $12:8=3:2$，其余两组对应边的比都等于 $\\dfrac{3}{2}$。",
        "at": [
          [
            2,
            "$\\dfrac{12}{8}=\\dfrac{6}{x}=\\dfrac{y}{12}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle B=$",
        "m": "先由相似多边形对应角相等求 $\\angle C$，再用四边形内角和求 $\\angle B$。"
      },
      {
        "goal": true,
        "q": "求边 $x$，$y$ 的长度",
        "m": "由已知对应边 $AD$ 与 $A'D'$ 的比列比例式分别求 $x$ 和 $y$。"
      }
    ],
    "idea": "第（1）问先由相似得到 $\\angle C=\\angle C'=135^\\circ$，再用四边形内角和 $360^\\circ$ 求 $\\angle B$；第（2）问由已知对应边 $AD:A'D'=12:8$ 定出相似比，分别列比例式求 $x$ 和 $y$。",
    "steps": [
      {
        "title": "（1）求 $\\angle B$ 的度数",
        "work": [
          "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$",
          "$\\therefore\\angle C=\\angle C'=135^\\circ$（相似多边形的对应角相等）",
          "在四边形 $ABCD$ 中，$\\angle A+\\angle B+\\angle C+\\angle D=360^\\circ$（四边形内角和等于 $360^\\circ$）",
          "$\\angle B=360^\\circ-60^\\circ-96^\\circ-135^\\circ$",
          "$=69^\\circ$",
          "所以第（1）空填 $69$"
        ],
        "why": "$\\angle B$ 所在的四边形 $ABCD$ 里还差 $\\angle C$ 不知道，而另一个相似四边形正好给出了对应角 $\\angle C'$。"
      },
      {
        "title": "（2）用对应边成比例求 $x$ 和 $y$",
        "work": [
          "$\\because$ 四边形 $ABCD\\sim$ 四边形 $A'B'C'D'$",
          "$\\therefore\\dfrac{AD}{A'D'}=\\dfrac{BC}{B'C'}=\\dfrac{AB}{A'B'}$（相似多边形的对应边成比例）",
          "代入题图中的各边长，得 $\\dfrac{12}{8}=\\dfrac{6}{x}=\\dfrac{y}{12}$",
          "先化简已知比：$\\dfrac{12}{8}=\\dfrac{3}{2}$",
          "由 $\\dfrac{6}{x}=\\dfrac{3}{2}$，交叉相乘得 $3x=12$，解得 $x=4$",
          "由 $\\dfrac{y}{12}=\\dfrac{3}{2}$，交叉相乘得 $2y=36$，解得 $y=18$",
          "$\\therefore x=4$，$y=18$"
        ],
        "why": "分子全写大四边形 $ABCD$ 的边、分母全写小四边形 $A'B'C'D'$ 的对应边，这样统一顺序就不会把分子分母写颠倒。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore x=4$，$y=18$"
    ],
    "check": "检验三组对应边之比：$\\dfrac{AD}{A'D'}=\\dfrac{12}{8}=1.5$，$\\dfrac{BC}{B'C'}=\\dfrac{6}{4}=1.5$，$\\dfrac{AB}{A'B'}=\\dfrac{18}{12}=1.5$，完全一致。",
    "pitfalls": [
      "列比例式时把某一组分子分母写反，比如把 $\\dfrac{6}{x}$ 错写成 $\\dfrac{x}{6}=\\dfrac{3}{2}$，会错算出 $x=9$。",
      "第（1）问空后面已经印了度数符号“$^\\circ$”，填 $69$ 即可，不要重复写度数符号。"
    ],
    "summary": "相似多边形计算：先按顶点顺序对齐角和边，分子统一放第一个图形的边、分母统一放第二个图形的对应边。"
  },
  "20": {
    "answer": "生物园的长为 $6\\text{m}$，宽为 $5\\text{m}$",
    "knowledge": [
      {
        "name": "一元二次方程解围栏面积应用题",
        "content": "一面靠墙围长方形时，篱笆只围三条边（两条垂直于墙的边和一条平行于墙的边）。列出方程解出未知数后，必须检验平行于墙的边长是否不超过墙长，超过墙长的解要舍去。"
      }
    ],
    "keys": [
      {
        "q": "$16\\text{m}$ 的篱笆",
        "m": "三条围栏的总长度是 $16\\text{m}$，设垂直于墙的一边长为 $x\\text{m}$，则平行于墙的一边长为 $(16-2x)\\text{m}$。",
        "at": [
          [
            1,
            "则平行于墙的一边长为 $(16-2x)\\text{m}$"
          ]
        ]
      },
      {
        "q": "生物园的一面靠墙",
        "m": "靠墙的那一边不需要篱笆，所以篱笆只围出两条宽和一条长（两条垂边加一条平边）。",
        "at": [
          [
            1,
            "设垂直于墙的一边长为 $x\\text{m}$"
          ]
        ]
      },
      {
        "q": "墙长 $8\\text{m}$",
        "m": "平行于墙的那条边不能比墙更长，即必须满足 $16-2x\\le 8$，解完方程一定要用这个条件筛选。",
        "at": [
          [
            3,
            "墙长只有 $8\\text{m}$"
          ]
        ]
      },
      {
        "q": "长方形的面积是 $30\\text{m}^2$",
        "m": "等量关系是“垂直于墙的边长 $\\times$ 平行于墙的边长 $=30$”。",
        "at": [
          [
            2,
            "$x(16-2x)=30$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求生物园的长和宽",
        "m": "舍去不合墙长限制的解后，写出长和宽（较长边为长、较短边为宽）并带单位作答。"
      }
    ],
    "idea": "设垂直于墙的边长为 $x\\text{m}$，用 $(16-2x)\\text{m}$ 表示平行于墙的边长，根据面积为 $30\\text{m}^2$ 列一元二次方程求解，最后用“墙长 $8\\text{m}$”检验取舍。",
    "steps": [
      {
        "title": "设未知数并表示另一条边",
        "work": [
          "设垂直于墙的一边长为 $x\\text{m}$",
          "因为篱笆总长 $16\\text{m}$ 且一面靠墙，需围两条垂直于墙的边和一条平行于墙的边",
          "则平行于墙的一边长为 $(16-2x)\\text{m}$"
        ],
        "why": "设垂直于墙的边长为 $x$，另一条边写出来是 $16-2x$，没有分数，列方程最简洁。"
      },
      {
        "title": "列方程并求解",
        "work": [
          "根据“垂直于墙的边长 $\\times$ 平行于墙的边长 $=$ 长方形面积”，列方程：",
          "$x(16-2x)=30$",
          "$16x-2x^2=30$（去括号）",
          "$2x^2-16x+30=0$（移项整理）",
          "$x^2-8x+15=0$（两边都除以 $2$）",
          "$(x-3)(x-5)=0$（因式分解）",
          "$x_1=3$，$x_2=5$"
        ],
        "why": "两边先同除以 $2$ 把二次项系数变成 $1$，再用十字相乘因式分解最不容易算错。"
      },
      {
        "title": "结合墙长限制检验并作答",
        "work": [
          "当 $x=3$ 时，平行于墙的一边长为 $16-2\\times 3=10\\text{m}$",
          "$\\because$ 墙长只有 $8\\text{m}$，$10>8$，超过墙长，故 $x=3$ 舍去",
          "当 $x=5$ 时，平行于墙的一边长为 $16-2\\times 5=6\\text{m}$",
          "$\\because 6\\le 8$，满足墙长限制，此时两条邻边长分别为 $6\\text{m}$ 和 $5\\text{m}$",
          "答：生物园的长为 $6\\text{m}$，宽为 $5\\text{m}$"
        ],
        "why": "应用题的两个正数解不一定都能用，必须把平行于墙的边长算出来和墙长 $8\\text{m}$ 比较。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "答：生物园的长为 $6\\text{m}$，宽为 $5\\text{m}$"
    ],
    "check": "两条垂直于墙的边各长 $5\\text{m}$，平行于墙的边长 $6\\text{m}\\le 8\\text{m}$，篱笆总长 $5+5+6=16\\text{m}$，面积 $6\\times 5=30\\text{m}^2$，全部满足条件。",
    "pitfalls": [
      "解出 $x=3$ 和 $x=5$ 后忘记检验墙长 $8\\text{m}$，误把“长 $10\\text{m}$、宽 $3\\text{m}$”也保留下来。",
      "把平行于墙的边长错写成 $16-x$，忘记了垂直于墙的边有两条。"
    ],
    "summary": "靠墙围长方形应用题：设垂墙边为 $x$ 则平墙边为 $L-2x$，解方程后一定要把平墙边长与墙长作比较进行取舍。"
  },
  "21": {
    "answer": "（1）① $240$；② $36^\\circ$；（2）$600$ 人；（3）$\\dfrac{1}{6}$",
    "knowledge": [
      {
        "name": "条形统计图与扇形统计图综合读数",
        "content": "用“某一类的人数 $\\div$ 这一类所占百分比 $=$ 调查总人数”；某类对应扇形的圆心角 $=360^\\circ\\times$ 该类所占比例。两类统计图配合缺数时，先找两张图都给出数据的那一类。"
      },
      {
        "name": "用样本估计总体",
        "content": "总体中某类个体的估计数量 $=$ 总体总数 $\\times$ 样本中该类所占的比例。由抽样结果估算全校人数时用。"
      },
      {
        "name": "列表法求不放回抽样概率",
        "content": "从 $n$ 个不同对象中不放回任选两个，列表时去掉对角线上重复的自身配对，共有 $n(n-1)$ 种等可能结果，再用满足条件的结果数除以总结果数。"
      }
    ],
    "keys": [
      {
        "q": "条形统计图中 $B$ 类有 $84$ 人、$D$ 类有 $24$ 人；扇形统计图中 $A$ 类占 $25\\%$、$B$ 类占 $35\\%$",
        "src": "题图",
        "m": "$B$ 类在两张图里都有数据，先用 $B$ 类算出调查总人数，再依次算出 $D$ 类圆心角和 $C$ 类人数。",
        "at": [
          [
            1,
            "由条形图知最喜欢 $B$ 课程的有 $84$ 人，由扇形图知 $B$ 占 $35\\%$"
          ],
          [
            1,
            "由条形图知最喜欢 $D$ 课程的有 $24$ 人"
          ],
          [
            2,
            "样本中最喜欢 $A$ 课程的人数为 $240\\times 25\\%=60$（人）"
          ]
        ]
      },
      {
        "q": "该校共有学生 $2000$ 名",
        "m": "全校总人数是 $2000$，乘样本中 $C$ 课程所占的比例即可估计全校最喜欢 $C$ 课程的人数。",
        "at": [
          [
            2,
            "估计全校最喜欢 $C$ 课程的学生人数为 $2000\\times\\dfrac{72}{240}=600$（人）"
          ]
        ]
      },
      {
        "q": "甲、乙、丙、丁四名学生中任选两人",
        "m": "任选两人搭档不能选同一个人，属于不放回抽取，列表中要划掉对角线。",
        "at": [
          [
            3,
            "从甲、乙、丙、丁四名学生中不放回任选两人"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求“恰好甲和丁同学被选到”的概率",
        "m": "数出列表里同时包含甲和丁的结果数，再除以全部等可能结果数。"
      }
    ],
    "idea": "第（1）问用 $B$ 类人数和百分比求出总人数，再算 $D$ 类圆心角；第（2）问先算出样本中 $C$ 类人数，再用样本比例乘 $2000$ 估算全校；第（3）问列 $4\\times 4$ 表格去掉对角线后求概率。",
    "steps": [
      {
        "title": "（1）求调查总人数和 $D$ 对应圆心角",
        "work": [
          "由条形图知最喜欢 $B$ 课程的有 $84$ 人，由扇形图知 $B$ 占 $35\\%$",
          "参加问卷调查的学生总人数为 $84\\div 35\\%=84\\div 0.35=240$（人）",
          "由条形图知最喜欢 $D$ 课程的有 $24$ 人",
          "“$D$”对应扇形的圆心角为 $360^\\circ\\times\\dfrac{24}{240}=360^\\circ\\times\\dfrac{1}{10}=36^\\circ$"
        ],
        "why": "两张图里只有 $B$ 课程既知道具体人数又知道百分比，$B$ 课程是打开整道题的突破口。"
      },
      {
        "title": "（2）估计全校最喜欢 $C$ 课程的人数",
        "work": [
          "样本中最喜欢 $A$ 课程的人数为 $240\\times 25\\%=60$（人）",
          "样本中最喜欢 $C$ 课程的人数为 $240-60-84-24=72$（人）",
          "估计全校最喜欢 $C$ 课程的学生人数为 $2000\\times\\dfrac{72}{240}=600$（人）",
          "答：估计该校全体学生中最喜欢 $C$ 课程的学生有 $600$ 人"
        ],
        "why": "先用总人数减去 $A$、$B$、$D$ 三类的人数算出样本里 $C$ 类人数，再按同样比例推算全校 $2000$ 人。"
      },
      {
        "title": "（3）用列表法求恰好选到甲和丁的概率",
        "work": [
          "从甲、乙、丙、丁四名学生中不放回任选两人，见图解中的 $4\\times 4$ 列表（对角线打斜线表示不能重复选同一人）",
          "由列表可知，共有 $4\\times 3=12$ 种等可能的结果",
          "其中恰好甲和丁同学被选到的结果有（甲，丁）、（丁，甲），共 $2$ 种（表中红色填充的两格）",
          "$\\therefore P(\\text{恰好甲和丁被选到})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
        ],
        "why": "列表时区分第一人和第二人能清晰展现所有 $12$ 种等可能搭配，且“甲和丁”既包括（甲，丁）也包括（丁，甲）。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore P(\\text{恰好甲和丁被选到})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 216\"><line x1=\"118\" y1=\"84\" x2=\"168\" y2=\"68\" stroke=\"#9ca3af\" stroke-width=\"1.3\"/><rect x=\"328\" y=\"58\" width=\"74\" height=\"36\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"192\" y1=\"120\" x2=\"242\" y2=\"104\" stroke=\"#9ca3af\" stroke-width=\"1.3\"/><line x1=\"266\" y1=\"156\" x2=\"316\" y2=\"140\" stroke=\"#9ca3af\" stroke-width=\"1.3\"/><rect x=\"106\" y=\"166\" width=\"74\" height=\"36\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"340\" y1=\"192\" x2=\"390\" y2=\"176\" stroke=\"#9ca3af\" stroke-width=\"1.3\"/><rect x=\"18\" y=\"14\" width=\"384\" height=\"44\" fill=\"#f3f4f6\" fill-opacity=\"0.7\" stroke=\"none\"/><rect x=\"18\" y=\"58\" width=\"88\" height=\"144\" fill=\"#f3f4f6\" fill-opacity=\"0.7\" stroke=\"none\"/><rect x=\"18\" y=\"14\" width=\"384\" height=\"188\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"18\" y1=\"14\" x2=\"106\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"18\" y1=\"58\" x2=\"402\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"18\" y1=\"94\" x2=\"402\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"18\" y1=\"130\" x2=\"402\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"18\" y1=\"166\" x2=\"402\" y2=\"166\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"106\" y1=\"14\" x2=\"106\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"180\" y1=\"14\" x2=\"180\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"254\" y1=\"14\" x2=\"254\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><line x1=\"328\" y1=\"14\" x2=\"328\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"100\" y=\"31\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"end\">第二人</text><text x=\"24\" y=\"51\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"start\">第一人</text><text x=\"143\" y=\"41\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">甲</text><text x=\"217\" y=\"41\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">乙</text><text x=\"291\" y=\"41\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丙</text><text x=\"365\" y=\"41\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丁</text><text x=\"62\" y=\"81\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">甲</text><text x=\"62\" y=\"117\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">乙</text><text x=\"62\" y=\"153\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丙</text><text x=\"62\" y=\"189\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#1f2937\" text-anchor=\"middle\">丁</text><text x=\"217\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(甲, 乙)</text><text x=\"291\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(甲, 丙)</text><text x=\"365\" y=\"81\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(甲, 丁)</text><text x=\"143\" y=\"117\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(乙, 甲)</text><text x=\"291\" y=\"117\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(乙, 丙)</text><text x=\"365\" y=\"117\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(乙, 丁)</text><text x=\"143\" y=\"153\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(丙, 甲)</text><text x=\"217\" y=\"153\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(丙, 乙)</text><text x=\"365\" y=\"153\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(丙, 丁)</text><text x=\"143\" y=\"189\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#e11d48\" font-weight=\"700\" text-anchor=\"middle\">(丁, 甲)</text><text x=\"217\" y=\"189\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(丁, 乙)</text><text x=\"291\" y=\"189\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" font-weight=\"400\" text-anchor=\"middle\">(丁, 丙)</text></svg>",
        "caption": "第（3）问：从四人中不放回任选两人的 $12$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好选到甲和丁的 $2$ 种结果"
          }
        ]
      }
    ],
    "check": "第（2）问也可以先算百分比：$D$ 占 $\\dfrac{24}{240}=10\\%$，所以 $C$ 占 $1-25\\%-35\\%-10\\%=30\\%$，$2000\\times 30\\%=600$ 人，结果一致。",
    "pitfalls": [
      "第（3）问列表时忘记划掉（甲，甲）等对角线，把总结果数错算成 $16$，得到 $\\dfrac{2}{16}=\\dfrac{1}{8}$。",
      "第（3）问漏数（丁，甲），只算了 $1$ 种，错得 $\\dfrac{1}{12}$。"
    ],
    "summary": "双统计图先找“人数与百分比全知道”的那一类求总数；不放回选两人的列表题要划掉对角线并注意正反两种顺序都算符合条件。"
  },
  "22": {
    "answer": "（1）$3$；（2）最大值为 $10$",
    "knowledge": [
      {
        "name": "配方法求二次三项式的最值",
        "content": "利用 $(x+m)^2\\ge 0$ 的非负性：若代数式配成 $(x+m)^2+k$，则当 $x=-m$ 时有最小值 $k$；若二次项系数为 $-1$，先提出负号再配方成 $-(x+m)^2+k$，由 $-(x+m)^2\\le 0$ 知当 $x=-m$ 时有最大值 $k$。"
      }
    ],
    "keys": [
      {
        "q": "利用公式 $a^2\\pm 2ab+b^2=(a\\pm b)^2$",
        "m": "模仿材料把二次三项式拆出完全平方式加一个常数。",
        "at": [
          [
            1,
            "将 $x^2+6x+12$ 按完全平方公式配方"
          ]
        ]
      },
      {
        "q": "$x^2+6x+12$",
        "m": "二次项系数是 $+1$，一次项系数 $6$ 的一半的平方是 $3^2=9$，把 $12$ 拆成 $9+3$。",
        "at": [
          [
            1,
            "$x^2+6x+12=x^2+6x+9+3$"
          ]
        ]
      },
      {
        "q": "$-x^2+2x+9$",
        "m": "二次项系数是 $-1$，一定要先把前两项提出负号变成 $-(x^2-2x)+9$，再在括号内配方。",
        "at": [
          [
            2,
            "$-x^2+2x+9=-(x^2-2x)+9$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "最大或最小值",
        "m": "不仅要算出最值，还要写明是最大值还是最小值。"
      }
    ],
    "idea": "第（1）问直接把常数 $12$ 拆成 $9+3$ 配成 $(x+3)^2+3$ 求最小值；第（2）问先把前两项提出负号，在括号内配成完全平方式，再由 $-(x-1)^2\\le 0$ 判断有最大值。",
    "steps": [
      {
        "title": "（1）配方求 $x^2+6x+12$ 的最小值",
        "work": [
          "将 $x^2+6x+12$ 按完全平方公式配方：",
          "$x^2+6x+12=x^2+6x+9+3$（一次项系数 $6$ 的一半的平方是 $3^2=9$，把 $12$ 拆成 $9+3$）",
          "$=(x+3)^2+3$",
          "$\\because (x+3)^2\\ge 0$（任意实数的平方都大于或等于 $0$）",
          "$\\therefore (x+3)^2+3\\ge 3$（不等式两边同加 $3$）",
          "当 $x=-3$ 时，$(x+3)^2+3=3$",
          "$\\therefore$ 代数式 $x^2+6x+12$ 的最小值为 $3$"
        ],
        "why": "和阅读材料完全一样，平方项前面是正号，平方最小取 $0$，所以整个式子有最小值。"
      },
      {
        "title": "（2）提负号配方求 $-x^2+2x+9$ 的最大值",
        "work": [
          "$-x^2+2x+9=-(x^2-2x)+9$（前两项提出负号，括号内各项变号）",
          "$=-(x^2-2x+1-1)+9$（括号内加上 $-2$ 的一半的平方 $1$，再减去 $1$ 保持值不变）",
          "$=-[(x-1)^2-1]+9$（括号内前三项写成完全平方式）",
          "$=-(x-1)^2+1+9$（去中括号，负负得正）",
          "$=-(x-1)^2+10$",
          "$\\because (x-1)^2\\ge 0$（任意实数的平方都大于或等于 $0$）",
          "$\\therefore -(x-1)^2\\le 0$（不等式两边同乘 $-1$，不等号方向改变）",
          "$\\therefore -(x-1)^2+10\\le 10$（不等式两边同加 $10$）",
          "当 $x=1$ 时，$-(x-1)^2+10=10$",
          "$\\therefore$ 代数式 $-x^2+2x+9$ 有最大值，最大值为 $10$"
        ],
        "why": "二次项前面有负号，直接配不了平方，先提负号再在括号里加 $1$ 减 $1$；去括号时 $-(-1)=+1$，千万不能漏变号。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore$ 代数式 $-x^2+2x+9$ 有最大值，最大值为 $10$"
    ],
    "check": "将 $x=1$ 代入原式 $-x^2+2x+9=-1+2+9=10$；再任取 $x=0$ 得 $9<10$，取 $x=2$ 得 $-4+4+9=9<10$，确认 $10$ 是最大值。",
    "pitfalls": [
      "第（2）问括号内减去 $1$ 后，去中括号时忘记前面有负号，错写成 $-(x-1)^2-1+9=-(x-1)^2+8$，会错算出最大值 $8$。",
      "第（2）问只写了“$10$”而没有写明是“最大值”，不符合题目问“最大或最小值”的要求。"
    ],
    "summary": "配方法求二次式最值：二次项为正配成 $(x+m)^2+k$ 求最小值，二次项为负先提负号配成 $-(x+m)^2+k$ 求最大值，去括号注意变号。"
  },
  "23": {
    "answer": "（1）$2t$，$8-t$；（2）$t=0.2$ 或 $3$ 秒；（3）$t=2$ 或 $\\dfrac{24}{7}$",
    "knowledge": [
      {
        "name": "动点问题中的时间取值范围",
        "content": "多个动点同时运动且遇端点即停时，分别算出每个动点到达终点所需的时间，取较小的那个时间作为运动停止的时刻。解题后必须检验所求 $t$ 是否不超过这个停止时刻。"
      },
      {
        "name": "勾股定理与一元二次方程结合",
        "content": "在直角三角形中，用含 $t$ 的代数式表示两条直角边，代入“两条直角边的平方和等于斜边的平方”即可列方程求 $t$。"
      },
      {
        "name": "直角三角形相似的分类讨论",
        "content": "两个直角三角形已有直角相等，未固定字母对应顺序时，必须分两组直角边“顺序对应”和“交叉对应”两种情况列比例式。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$，$AC=12\\text{cm}$，$BC=8\\text{cm}$",
        "m": "$\\angle C$ 是 $\\triangle CPQ$ 与 $\\triangle ABC$ 的公共直角；$AC=12$、$BC=8$ 决定动点行程与相似比。",
        "at": [
          [
            1,
            "点 $P$ 走完 $AC=12\\text{cm}$ 需要 $12\\div 2=6$ 秒"
          ],
          [
            2,
            "在 $\\mathrm{Rt}\\triangle PCQ$ 中，$\\angle C=90^\\circ$"
          ],
          [
            3,
            "$\\because\\angle C=90^\\circ$ 是 $\\triangle CPQ$ 与 $\\triangle ABC$ 的公共直角"
          ]
        ]
      },
      {
        "q": "点 $P$ 的速度是 $2\\text{cm/s}$，点 $Q$ 的速度是 $1\\text{cm/s}$",
        "m": "经过 $t$ 秒，$P$ 走过的路程 $CP=2t$，$Q$ 从 $B$ 出发走过的路程 $BQ=t$，剩余的 $CQ=8-t$。",
        "at": [
          [
            1,
            "经过 $t$ 秒，$CP=2t$（$\\text{cm}$），$BQ=t$（$\\text{cm}$）"
          ]
        ]
      },
      {
        "q": "当有一点到达所在线段的端点时，点 $P$，$Q$ 就停止运动",
        "m": "点 $P$ 到达 $A$ 用 $6$ 秒，点 $Q$ 到达 $C$ 用 $8$ 秒，所以 $6$ 秒时就停止，时间范围是 $0\\le t\\le 6$（形成三角形时 $0<t\\le 6$）。",
        "at": [
          [
            1,
            "所以运动在 $t=6$ 秒时停止，即 $0\\le t\\le 6$"
          ]
        ]
      },
      {
        "q": "$PQ$ 的长度等于 $\\sqrt{61}$",
        "m": "在 $\\mathrm{Rt}\\triangle PCQ$ 中利用勾股定理 $CP^2+CQ^2=PQ^2$ 列方程求 $t$。",
        "at": [
          [
            2,
            "$(2t)^2+(8-t)^2=(\\sqrt{61})^2$"
          ]
        ]
      },
      {
        "q": "以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似",
        "m": "没有固定 $P$、$Q$ 的对应点，要分 $\\triangle CPQ\\sim\\triangle CAB$ 和 $\\triangle CPQ\\sim\\triangle CBA$ 两种情况讨论。",
        "at": [
          [
            3,
            "情况①：$\\triangle CPQ\\sim\\triangle CAB$"
          ],
          [
            3,
            "情况②：$\\triangle CPQ\\sim\\triangle CBA$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "当 $t$ 为多少时",
        "m": "分别求出第（2）问和第（3）问所有在 $0<t\\le 6$ 内的 $t$ 值。"
      }
    ],
    "idea": "先根据“速度×时间”写出 $CP=2t$、$CQ=8-t$ 并算出停止时刻 $t=6$；第（2）问在 $\\mathrm{Rt}\\triangle PCQ$ 中用勾股定理列方程；第（3）问以公共直角 $\\angle C$ 为对应角，分两种直角边对应顺序分别求解。",
    "steps": [
      {
        "title": "（1）表示 $CP$、$CQ$ 并确定时间范围",
        "work": [
          "点 $P$ 从 $C$ 向 $A$ 运动，点 $Q$ 从 $B$ 向 $C$ 运动",
          "经过 $t$ 秒，$CP=2t$（$\\text{cm}$），$BQ=t$（$\\text{cm}$）",
          "$\\therefore CQ=BC-BQ=8-t$（$\\text{cm}$）",
          "点 $P$ 走完 $AC=12\\text{cm}$ 需要 $12\\div 2=6$ 秒，点 $Q$ 走完 $BC=8\\text{cm}$ 需要 $8\\div 1=8$ 秒",
          "因为有一点到达端点就停止，所以运动在 $t=6$ 秒时停止，即 $0\\le t\\le 6$（形成 $\\triangle CPQ$ 时 $0<t\\le 6$）",
          "故 $CP=2t$，$CQ=8-t$"
        ],
        "why": "先定出 $0\\le t\\le 6$ 的时间范围，后面两问解出的 $t$ 值都要对照 $0<t\\le 6$ 检查有没有超时。"
      },
      {
        "title": "（2）用勾股定理求 $PQ=\\sqrt{61}$ 时的 $t$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle PCQ$ 中，$\\angle C=90^\\circ$，由勾股定理得 $CP^2+CQ^2=PQ^2$",
          "代入 $CP=2t$，$CQ=8-t$，$PQ=\\sqrt{61}$，得 $(2t)^2+(8-t)^2=(\\sqrt{61})^2$",
          "$4t^2+64-16t+t^2=61$（分别展开平方）",
          "$5t^2-16t+3=0$（移项合并同类项）",
          "$(5t-1)(t-3)=0$（因式分解）",
          "$t_1=0.2$（即 $\\dfrac{1}{5}$），$t_2=3$",
          "因为 $0.2$ 和 $3$ 都满足 $0<t\\le 6$，所以当 $t=0.2$ 或 $3$ 秒时，$PQ$ 的长度等于 $\\sqrt{61}$"
        ],
        "why": "$PQ$ 是直角三角形 $PCQ$ 的斜边，直角边 $CP$、$CQ$ 都已用 $t$ 表示，用勾股定理直接转化成一元二次方程。"
      },
      {
        "title": "（3）分两种情况求相似时的 $t$",
        "work": [
          "$\\because\\angle C=90^\\circ$ 是 $\\triangle CPQ$ 与 $\\triangle ABC$ 的公共直角，故分两种对应关系讨论：",
          "情况①：$\\triangle CPQ\\sim\\triangle CAB$（见图解 1，此时 $CP$ 对应 $CA$，$CQ$ 对应 $CB$，图中红色虚线 $PQ\\parallel AB$）",
          "$\\therefore\\dfrac{CP}{CA}=\\dfrac{CQ}{CB}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{12}=\\dfrac{8-t}{8}$（代入各边长）",
          "$16t=12(8-t)$（交叉相乘）",
          "$16t=96-12t$（去括号）",
          "$28t=96$（移项合并），解得 $t=\\dfrac{24}{7}$（满足 $0<\\dfrac{24}{7}\\le 6$）",
          "情况②：$\\triangle CPQ\\sim\\triangle CBA$（见图解 2，此时 $CP$ 对应 $CB$，$CQ$ 对应 $CA$，图中蓝色虚线）",
          "$\\therefore\\dfrac{CP}{CB}=\\dfrac{CQ}{CA}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{8}=\\dfrac{8-t}{12}$（代入各边长）",
          "$24t=8(8-t)$（交叉相乘）",
          "$24t=64-8t$（去括号）",
          "$32t=64$（移项合并），解得 $t=2$（满足 $0<2\\le 6$）",
          "$\\therefore$ 当 $t=2$ 或 $\\dfrac{24}{7}$ 时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
        ],
        "why": "两个三角形共用直角 $\\angle C$，但动点 $P$ 既可能对应 $A$（平行 A 字形）也可能对应 $B$（反 A 字形），必须把这两种都算出来。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore$ 当 $t=2$ 或 $\\dfrac{24}{7}$ 时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 249.48\"><polygon points=\"264.63,54.25 141.96,136.04 319.16,136.04\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"49.95,197.37 360.05,197.37 264.63,54.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.96\" y1=\"136.04\" x2=\"319.16\" y2=\"136.04\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"256.31,59.8 261.86,68.12 270.18,62.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M158.6,124.94 A20,20 0 0,1 161.96,136.04\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M69.92,184.06 A24,24 0 0,1 73.95,197.37\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"49.95\" cy=\"197.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.95\" y=\"209.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"360.05\" cy=\"197.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"367.05\" y=\"209.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"264.63\" cy=\"54.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"260.63\" y=\"44.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"141.96\" cy=\"136.04\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"123.96\" y=\"134.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"319.16\" cy=\"136.04\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"328.16\" y=\"134.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
        "caption": "第（3）问情况①：$\\triangle CPQ\\sim\\triangle CAB$（$t=\\dfrac{24}{7}$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "$t=\\dfrac{24}{7}$ 时的 $PQ$，淡红色为 $\\triangle CPQ$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应角 $\\angle CPQ=\\angle A$（此时 $PQ\\parallel AB$）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 249.48\"><polygon points=\"264.63,54.25 193.07,101.96 336.19,161.59\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"49.95,197.37 360.05,197.37 264.63,54.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"193.07\" y1=\"101.96\" x2=\"336.19\" y2=\"161.59\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"256.31,59.8 261.86,68.12 270.18,62.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M209.71,90.87 A20,20 0 0,1 211.53,109.65\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M336.05,197.37 A24,24 0 0,1 346.74,177.4\" stroke=\"#f59e0b\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"49.95\" cy=\"197.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.95\" y=\"209.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"360.05\" cy=\"197.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"367.05\" y=\"209.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"264.63\" cy=\"54.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"260.63\" y=\"44.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"193.07\" cy=\"101.96\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"175.07\" y=\"97.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"336.19\" cy=\"161.59\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"346.19\" y=\"156.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text></svg>",
        "caption": "第（3）问情况②：$\\triangle CPQ\\sim\\triangle CBA$（$t=2$）",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "$t=2$ 时的 $PQ$，淡蓝色为 $\\triangle CPQ$"
          },
          {
            "color": "#f59e0b",
            "style": "mark",
            "label": "对应角 $\\angle CPQ=\\angle B$"
          }
        ]
      }
    ],
    "check": "验第（3）问：① $t=\\dfrac{24}{7}$ 时，$CP=\\dfrac{48}{7}$，$CQ=\\dfrac{32}{7}$，$\\dfrac{CP}{CA}=\\dfrac{4}{7}$，$\\dfrac{CQ}{CB}=\\dfrac{4}{7}$；② $t=2$ 时，$CP=4$，$CQ=6$，$\\dfrac{CP}{CB}=\\dfrac{1}{2}$，$\\dfrac{CQ}{CA}=\\dfrac{1}{2}$，均相似。",
    "pitfalls": [
      "把 $CQ$ 错写成 $t$，没有看清点 $Q$ 是从点 $B$ 向点 $C$ 运动，走过的路程是 $BQ=t$，不是 $CQ$。",
      "第（3）问只算 $PQ\\parallel AB$ 的情形得出 $\\dfrac{24}{7}$，漏掉反 A 字形 $\\triangle CPQ\\sim\\triangle CBA$ 对应的 $t=2$。"
    ],
    "summary": "双动点题先看清各自起点和方向写出线段长与停止时刻；涉及直角三角形相似且未固定字母顺序，必分“正对应”和“交叉对应”两类。"
  },
  "24": {
    "answer": "（1）$y=-\\dfrac{3}{4}x+6$；（2）$(14, 8)$；（3）存在，点 $N$ 的坐标为 $(-4, 3)$ 或 $\\left(\\dfrac{144}{25}, \\dfrac{192}{25}\\right)$ 或 $\\left(\\dfrac{24}{5}, -\\dfrac{18}{5}\\right)$",
    "knowledge": [
      {
        "name": "待定系数法求一次函数解析式",
        "content": "已知直线 $y=kx+b$ 经过两个点时，将两点的横、纵坐标分别代入解析式，解关于 $k$、$b$ 的方程组即可求出一次函数解析式。"
      },
      {
        "name": "一线三垂直构造全等求坐标",
        "content": "平面直角坐标系中正方形的一边倾斜放置时，过顶点向坐标轴作垂线，利用正方形的直角和等边构造全等直角三角形（AAS），即可把未知点的坐标转化为已知直角边长。"
      },
      {
        "name": "菱形存在性的分类讨论",
        "content": "已知两定点 $O$、$B$，找动点 $M$ 与第四点 $N$ 构成菱形时，按 $OB$ 的角色分成三类：① $OB$ 为对角线（$OM=BM$）；② $OB$、$OM$ 为邻边（$OM=OB$）；③ $OB$、$BM$ 为邻边（$BM=OB$）。再用菱形对边平行且相等确定点 $N$ 的坐标。"
      }
    ],
    "keys": [
      {
        "q": "分别与 $x$ 轴、$y$ 轴交于点 $A(8,0)$、$B(0,6)$",
        "m": "既可代入 $y=kx+b$ 求解析式，又得到 $OA=8$，$OB=6$。",
        "at": [
          [
            1,
            "将 $A(8,0)$，$B(0,6)$ 分别代入 $y=kx+b$"
          ],
          [
            2,
            "$\\because A(8,0)$，$B(0,6)$，故 $OA=8$，$OB=6$"
          ]
        ]
      },
      {
        "q": "四边形 $ABCD$ 是正方形",
        "m": "提供 $AB=AD$ 和 $\\angle BAD=90^\\circ$，向 $x$ 轴作垂线就能构成“一线三垂直”全等。",
        "at": [
          [
            2,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ]
        ]
      },
      {
        "q": "正方形 $ABCD$ 位于线段 $AB$ 的右上方，点 $D$ 在第一象限",
        "src": "题图",
        "m": "点 $E$ 在点 $A$ 右侧，因此 $OE=OA+AE$，且点 $D$ 横、纵坐标都是正数。",
        "at": [
          [
            2,
            "点 $D$ 在第一象限，点 $E$ 在点 $A$ 右侧"
          ]
        ]
      },
      {
        "q": "点 $M$ 是线段 $AB$ 上的一个动点（点 $A$、$B$ 除外）",
        "m": "设点 $M$ 横坐标为 $a$，则 $0<a<8$，解出 $a=0$ 或负数时必须舍去。",
        "at": [
          [
            4,
            "设点 $M$ 的坐标为 $\\left(a,-\\dfrac{3}{4}a+6\\right)$（$0<a<8$）"
          ],
          [
            5,
            "设点 $M$ 的坐标为 $\\left(a,-\\dfrac{3}{4}a+6\\right)$（$0<a<8$）"
          ]
        ]
      },
      {
        "q": "以 $O$、$B$、$M$、$N$ 为顶点的四边形是菱形",
        "m": "顶点顺序未定，按 $OB$ 是对角线还是边分成三类：$OM=BM$、$OM=OB$、$BM=OB$。",
        "at": [
          [
            3,
            "情况①：以 $OB$ 为对角线（菱形 $OMBN$"
          ],
          [
            4,
            "情况②：以 $OB$ 和 $OM$ 为邻边（菱形 $OBNM$"
          ],
          [
            5,
            "情况③：以 $OB$ 和 $BM$ 为邻边（菱形 $OBMN$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "请求出点 $N$ 的坐标",
        "m": "依次算出三种菱形对应的点 $N$ 的坐标并汇总。"
      }
    ],
    "idea": "第（1）问代入 $A$、$B$ 求解析式；第（2）问过 $D$ 作 $DE\\perp x$ 轴证 $\\triangle AOB\\cong\\triangle DEA$ 求坐标；第（3）问按 $OB$ 为对角线、$OB=OM$、$OB=BM$ 分三类求出 $M$，再利用菱形的对称性或对边平行且相等平移得到 $N$。",
    "steps": [
      {
        "title": "（1）求一次函数解析式",
        "work": [
          "将 $A(8,0)$，$B(0,6)$ 分别代入 $y=kx+b$，得：",
          "$\\begin{cases} 8k+b=0 \\\\ b=6 \\end{cases}$",
          "将 $b=6$ 代入 $8k+b=0$，得 $8k+6=0$",
          "$8k=-6$（移项）",
          "$k=-\\dfrac{3}{4}$（两边都除以 $8$ 并约分）",
          "$\\therefore$ 一次函数解析式为 $y=-\\dfrac{3}{4}x+6$"
        ],
        "why": "两个已知点正好对应两个未知系数 $k$ 和 $b$，直接代入解方程组即可。"
      },
      {
        "title": "（2）作垂线证全等求点 $D$ 的坐标",
        "work": [
          "过点 $D$ 作 $DE\\perp x$ 轴于点 $E$（见图解 1 中红色虚线），则 $\\angle DEA=90^\\circ$",
          "$\\because A(8,0)$，$B(0,6)$，故 $OA=8$，$OB=6$，$\\angle AOB=90^\\circ$",
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AB=DA$，$\\angle BAD=90^\\circ$（正方形的四条边相等，四个角都是直角）",
          "$\\because$ 点 $O$、$A$、$E$ 在 $x$ 轴上，$\\angle OAB+\\angle BAD+\\angle DAE=180^\\circ$（平角的定义）",
          "$\\therefore\\angle OAB+\\angle DAE=90^\\circ$（等式两边同减 $\\angle BAD=90^\\circ$）",
          "在 $\\mathrm{Rt}\\triangle AOB$ 中，$\\angle OAB+\\angle OBA=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle OBA=\\angle DAE$（同角的余角相等，图中绿色单弧角）",
          "在 $\\triangle AOB$（图中淡橙色）和 $\\triangle DEA$（图中淡蓝色）中，$\\angle AOB=\\angle DEA=90^\\circ$，$\\angle OBA=\\angle DAE$，$AB=DA$",
          "$\\therefore\\triangle AOB\\cong\\triangle DEA$（AAS）",
          "$\\therefore DE=OA=8$，$AE=OB=6$（全等三角形的对应边相等）",
          "$\\because$ 点 $D$ 在第一象限，点 $E$ 在点 $A$ 右侧",
          "$\\therefore OE=OA+AE=8+6=14$，点 $D$ 的纵坐标等于 $DE=8$",
          "$\\therefore$ 点 $D$ 的坐标为 $(14,8)$"
        ],
        "why": "求点 $D$ 的坐标就是要找点 $D$ 到 $x$ 轴、$y$ 轴的距离，过点 $D$ 向 $x$ 轴作垂线正好与直角 $\\angle AOB$、$\\angle BAD$ 组成“一线三垂直”。"
      },
      {
        "title": "（3）情况①：$OB$ 为对角线时求点 $N$",
        "work": [
          "存在。由 $O(0,0)$、$B(0,6)$ 得 $OB=6$，分三种情况讨论：",
          "情况①：以 $OB$ 为对角线（菱形 $OMBN$，见图解 2 中红色虚线菱形 $OM_1BN_1$）",
          "$\\because$ 菱形的四条边相等，$\\therefore OM=BM$",
          "$\\therefore$ 点 $M$ 在线段 $OB$ 的垂直平分线上（到线段两端距离相等的点在线段的垂直平分线上）",
          "$\\because O(0,0)$，$B(0,6)$，$\\therefore$ 线段 $OB$ 的垂直平分线是直线 $y=3$（线段 $OB$ 在 $y$ 轴上，中点纵坐标为 $\\dfrac{0+6}{2}=3$，垂直于 $y$ 轴的直线为水平线）",
          "把 $y=3$ 代入 $y=-\\dfrac{3}{4}x+6$，得 $-\\dfrac{3}{4}x+6=3$",
          "$-\\dfrac{3}{4}x=-3$（移项），解得 $x=4$，故 $M_1(4,3)$（满足 $0<4<8$）",
          "$\\because$ 菱形的对角线互相垂直平分，$OB$ 在 $y$ 轴上",
          "$\\therefore$ 点 $N_1$ 与点 $M_1$ 关于 $y$ 轴对称，得 $N_1(-4,3)$（关于 $y$ 轴对称的点横坐标互为相反数、纵坐标不变）"
        ],
        "why": "$OB$ 在 $y$ 轴上，线段 $OB$ 的垂直平分线是一条水平线 $y=3$，和直线 $AB$ 求交点非常方便，再关于 $y$ 轴对称就得到 $N_1$。"
      },
      {
        "title": "（3）情况②：$OB$、$OM$ 为邻边时求点 $N$",
        "work": [
          "情况②：以 $OB$ 和 $OM$ 为邻边（菱形 $OBNM$，见图解 2 中蓝色虚线菱形 $OBN_2M_2$），此时 $OM=OB=6$",
          "设点 $M$ 的坐标为 $\\left(a,-\\dfrac{3}{4}a+6\\right)$（$0<a<8$）",
          "由勾股定理得 $OM^2=a^2+\\left(-\\dfrac{3}{4}a+6\\right)^2$",
          "$\\because OM=6$，$\\therefore a^2+\\left(-\\dfrac{3}{4}a+6\\right)^2=36$",
          "$a^2+\\dfrac{9}{16}a^2-9a+36=36$（展开完全平方）",
          "$\\dfrac{25}{16}a^2-9a=0$（两边减 $36$ 并合并同类项）",
          "$a\\left(\\dfrac{25}{16}a-9\\right)=0$（提取公因式 $a$）",
          "解得 $a_1=0$（此时点 $M$ 与点 $B$ 重合，舍去），$a_2=\\dfrac{144}{25}$（满足 $0<\\dfrac{144}{25}<8$）",
          "当 $a=\\dfrac{144}{25}$ 时，$y=-\\dfrac{3}{4}\\times\\dfrac{144}{25}+6=-\\dfrac{108}{25}+\\dfrac{150}{25}=\\dfrac{42}{25}$，即 $M_2\\left(\\dfrac{144}{25},\\dfrac{42}{25}\\right)$",
          "$\\because$ 四边形 $OBN_2M_2$ 是菱形，$\\therefore M_2N_2\\parallel OB$ 且 $M_2N_2=OB=6$（菱形的对边平行且相等）",
          "点 $B$ 在点 $O$ 正上方 $6$ 个单位长度处，故点 $N_2$ 在点 $M_2$ 正上方 $6$ 个单位长度处（横坐标不变，纵坐标加 $6$）",
          "$\\therefore N_2\\left(\\dfrac{144}{25},\\ \\dfrac{42}{25}+6\\right)$，即 $N_2\\left(\\dfrac{144}{25},\\ \\dfrac{192}{25}\\right)$"
        ],
        "why": "因为 $OB$ 竖直放在 $y$ 轴上，和 $OB$ 平行且相等的对边 $M_2N_2$ 也竖直，求出 $M_2$ 后纵坐标直接加 $6$ 就能得出 $N_2$。"
      },
      {
        "title": "（3）情况③：$OB$、$BM$ 为邻边时求点 $N$",
        "work": [
          "情况③：以 $OB$ 和 $BM$ 为邻边（菱形 $OBMN$，见图解 2 中绿色虚线菱形 $OBM_3N_3$），此时 $BM=OB=6$",
          "设点 $M$ 的坐标为 $\\left(a,-\\dfrac{3}{4}a+6\\right)$（$0<a<8$），过点 $M$ 作 $MH\\perp y$ 轴于点 $H$",
          "则 $MH=a$，$BH=6-\\left(-\\dfrac{3}{4}a+6\\right)=\\dfrac{3}{4}a$",
          "在 $\\mathrm{Rt}\\triangle BHM$ 中，由勾股定理得 $BM^2=MH^2+BH^2=a^2+\\left(\\dfrac{3}{4}a\\right)^2=\\dfrac{25}{16}a^2$",
          "$\\because BM=6$，$\\therefore\\dfrac{25}{16}a^2=36$",
          "$a^2=\\dfrac{576}{25}$（两边同乘 $\\dfrac{16}{25}$），解得 $a=\\dfrac{24}{5}$（满足 $0<\\dfrac{24}{5}<8$）或 $a=-\\dfrac{24}{5}$（不满足 $0<a<8$，舍去）",
          "当 $a=\\dfrac{24}{5}$ 时，$y=-\\dfrac{3}{4}\\times\\dfrac{24}{5}+6=-\\dfrac{18}{5}+\\dfrac{30}{5}=\\dfrac{12}{5}$，即 $M_3\\left(\\dfrac{24}{5},\\dfrac{12}{5}\\right)$",
          "$\\because$ 四边形 $OBM_3N_3$ 是菱形，$\\therefore M_3N_3\\parallel BO$ 且 $M_3N_3=BO=6$（菱形的对边平行且相等）",
          "点 $O$ 在点 $B$ 正下方 $6$ 个单位长度处，故点 $N_3$ 在点 $M_3$ 正下方 $6$ 个单位长度处（横坐标不变，纵坐标减 $6$）",
          "$\\therefore N_3\\left(\\dfrac{24}{5},\\ \\dfrac{12}{5}-6\\right)$，即 $N_3\\left(\\dfrac{24}{5},\\ -\\dfrac{18}{5}\\right)$",
          "综上，存在点 $N$，点 $N$ 的坐标为 $(-4,3)$ 或 $\\left(\\dfrac{144}{25},\\dfrac{192}{25}\\right)$ 或 $\\left(\\dfrac{24}{5},-\\dfrac{18}{5}\\right)$"
        ],
        "why": "情况③中 $OB$ 和 $BM$ 是邻边，点 $O$ 在点 $B$ 正下方 $6$ 个单位处，所以把点 $M_3$ 向下平移 $6$ 个单位就得到 $N_3$。"
      }
    ],
    "crux": 4,
    "end": [
      5,
      "综上，存在点 $N$，点 $N$ 的坐标为 $(-4,3)$ 或 $\\left(\\dfrac{144}{25},\\dfrac{192}{25}\\right)$ 或 $\\left(\\dfrac{24}{5},-\\dfrac{18}{5}\\right)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 401.9\"><polygon points=\"227.09,339.69 66.24,339.69 66.24,219.05\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"347.73,178.83 347.73,339.69 227.09,339.69\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"22\" y1=\"339.69\" x2=\"398\" y2=\"339.69\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"66.24\" y1=\"379.9\" x2=\"66.24\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,339.69 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M66.24,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"227.09,339.69 66.24,219.05 186.88,58.19 347.73,178.83\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.73\" y1=\"178.83\" x2=\"347.73\" y2=\"339.69\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"357.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"74.24\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"52.24\" y=\"355.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"347.73,329.69 337.73,329.69 337.73,339.69\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"219.09,333.69 225.09,325.69 233.09,331.69\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M83.84,232.25 A22,22 0 0,1 66.24,241.05\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M240.29,322.09 A22,22 0 0,1 249.09,339.69\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"227.09\" cy=\"339.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"223.09\" y=\"357.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"66.24\" cy=\"219.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.24\" y=\"223.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"186.88\" cy=\"58.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"192.88\" y=\"52.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"347.73\" cy=\"178.83\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.73\" y=\"176.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"347.73\" cy=\"339.69\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"343.73\" y=\"357.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
        "caption": "第（2）问：过点 $D$ 作 $DE\\perp x$ 轴构造 $\\triangle AOB\\cong\\triangle DEA$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "垂线段 $DE$，垂足为 $E$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AOB$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle DEA$，与 $\\triangle AOB$ 全等"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "同角的余角 $\\angle OBA=\\angle DAE$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 456 424.96\"><polygon points=\"168.74,273.15 281.62,188.49 168.74,103.84 55.86,188.49\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"168.74,273.15 168.74,103.84 331.28,56.43 331.28,225.74\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"168.74,273.15 168.74,103.84 304.19,205.42 304.19,374.74\" fill=\"#16a34a\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"22\" y1=\"273.15\" x2=\"434\" y2=\"273.15\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"168.74\" y1=\"402.96\" x2=\"168.74\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M434,273.15 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M168.74,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"394.49\" y1=\"273.15\" x2=\"168.74\" y2=\"103.84\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"168.74,273.15 281.62,188.49 168.74,103.84 55.86,188.49\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"168.74,273.15 168.74,103.84 331.28,56.43 331.28,225.74\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"168.74,273.15 168.74,103.84 304.19,205.42 304.19,374.74\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"430\" y=\"291.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"176.74\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"154.74\" y=\"289.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"394.49\" cy=\"273.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"400.49\" y=\"289.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"168.74\" cy=\"103.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"150.74\" y=\"98.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"281.62\" cy=\"188.49\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"287.62\" y=\"178.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"55.86\" cy=\"188.49\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"31.86\" y=\"184.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"331.28\" cy=\"225.74\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"339.28\" y=\"223.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"331.28\" cy=\"56.43\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"338.28\" y=\"51.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"304.19\" cy=\"205.42\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"278.19\" y=\"220.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"304.19\" cy=\"374.74\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"312.19\" y=\"380.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N<tspan font-size=\"11\" dy=\"4\">3</tspan></text></svg>",
        "caption": "第（3）问：以 $O$、$B$、$M$、$N$ 为顶点的三种菱形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况①：$OB$ 为对角线，菱形 $OM_1BN_1$，$N_1(-4,3)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况②：$OB=OM_2=6$，菱形 $OBN_2M_2$，$N_2\\left(\\dfrac{144}{25},\\dfrac{192}{25}\\right)$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "情况③：$OB=BM_3=6$，菱形 $OBM_3N_3$，$N_3\\left(\\dfrac{24}{5},-\\dfrac{18}{5}\\right)$"
          }
        ]
      }
    ],
    "check": "验四边长：① $N_1(-4,3)$ 与 $O(0,0)$、$B(0,6)$ 距离均为 $\\sqrt{4^2+3^2}=5$；② $N_2\\left(\\dfrac{144}{25},\\dfrac{192}{25}\\right)$ 到 $B(0,6)$ 的距离平方为 $\\left(\\dfrac{144}{25}\\right)^2+\\left(\\dfrac{42}{25}\\right)^2=\\dfrac{22500}{625}=36=6^2$；③ $N_3\\left(\\dfrac{24}{5},-\\dfrac{18}{5}\\right)$ 到 $O(0,0)$ 的距离平方为 $\\left(\\dfrac{24}{5}\\right)^2+\\left(-\\dfrac{18}{5}\\right)^2=\\dfrac{900}{25}=36=6^2$，均构成菱形。",
    "pitfalls": [
      "第（3）问只讨论 $OB$ 作为边或只讨论 $OB$ 作为对角线，漏掉三类中的某一类。",
      "情况②和情况③把平移方向弄反（应该加 $6$ 的减了 $6$，或应该减 $6$ 的加了 $6$），会导致画出的四边形不是菱形。"
    ],
    "summary": "坐标系中菱形存在性问题，以已知线段 $OB$ 为基准分“$OB$ 为对角线”和“$OB$ 分别与另外两条边为邻边”三类，算出动点后再利用对边平行且相等平移求第四点。"
  },
  "25": {
    "answer": "问题背景：① $\\triangle ABD\\cong\\triangle ACE$；② $\\triangle ABC\\sim\\triangle ADE$；尝试应用：证明见解析；问题解决：$3$",
    "knowledge": [
      {
        "name": "“手拉手”旋转全等与相似模型",
        "content": "两个相似（或全等）三角形共用一个顶点，并且其中一个绕公共顶点旋转一定角度时，连结另外两组对应顶点得到的两个新三角形也相似（两边成比例且夹角相等）。遇到共顶点的两个特殊直角三角形时优先使用。"
      },
      {
        "name": "含 $30^\\circ$ 角的直角三角形的三边关系",
        "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半；由勾股定理可得，较长直角边是较短直角边的 $\\sqrt{3}$ 倍。题目给出 $90^\\circ$ 和 $30^\\circ$ 角时，可由此直接写出边的比值 $\\sqrt{3}$。"
      }
    ],
    "keys": [
      {
        "q": "在 $\\mathrm{Rt}\\triangle ABC$ 和 $\\mathrm{Rt}\\triangle ADE$ 中，$AB=AC$，$AD=AE$",
        "m": "直角三角形中斜边大于直角边，所以相等的两边一定是直角边，即 $\\angle BAC=\\angle DAE=90^\\circ$，两三角形都是等腰直角三角形。",
        "at": [
          [
            1,
            "$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中 $AB=AC$，在 $\\mathrm{Rt}\\triangle ADE$ 中 $AD=AE$"
          ]
        ]
      },
      {
        "q": "$\\angle ACB=\\angle AED=90^\\circ$，$\\angle ABC=\\angle ADE=30^\\circ$",
        "m": "先由两角相等得 $\\triangle ABC\\sim\\triangle ADE$，再把比例式改写成 $\\dfrac{AC}{AB}=\\dfrac{AE}{AD}$，结合共顶点 $A$ 的等角推手拉手相似。",
        "at": [
          [
            2,
            "$\\because\\angle ACB=\\angle AED=90^\\circ$，$\\angle ABC=\\angle ADE=30^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle BAC=\\angle DAE=90^\\circ$，$\\angle ABC=\\angle ADE=30^\\circ$",
        "m": "两个共顶点 $A$ 的含 $30^\\circ$ 角的直角三角形，不仅有 $\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{3}$，还有 $\\angle BAD=\\angle CAE$。",
        "at": [
          [
            3,
            "$\\because\\angle BAC=\\angle DAE=90^\\circ$，$\\angle ABC=\\angle ADE=30^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\frac{AD}{BD}=\\sqrt{3}$",
        "m": "把 $AD=\\sqrt{3}\\,BD$ 与手拉手相似得到的 $BD=\\sqrt{3}\\,CE$ 衔接起来，就能算出 $\\dfrac{AD}{CE}=3$。",
        "at": [
          [
            4,
            "$\\because\\dfrac{AD}{BD}=\\sqrt{3}$，即 $AD=\\sqrt{3}\\,BD$"
          ]
        ]
      },
      {
        "q": "$AC$ 与 $DE$ 相交于点 $F$",
        "m": "两线段相交于点 $F$，形成对顶角 $\\angle AFD=\\angle EFC$，从而构成 $\\triangle ADF\\sim\\triangle ECF$。",
        "at": [
          [
            4,
            "又 $\\because\\angle AFD=\\angle EFC$（对顶角相等）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $\\frac{DF}{CF}$ 的值",
        "m": "先连接 $CE$ 证手拉手相似得等角与边比，再证 $\\triangle ADF\\sim\\triangle ECF$ 把 $\\dfrac{DF}{CF}$ 转化成 $\\dfrac{AD}{EC}$。"
      }
    ],
    "idea": "三部分一脉相承：都是共顶点 $A$ 的两个相似直角三角形。问题解决中连接 $CE$ 构造出 $\\triangle ABD\\sim\\triangle ACE$，由此同时得到 $BD=\\sqrt{3}\\,CE$ 和 $\\angle ACE=30^\\circ=\\angle ADF$，再证 $\\triangle ADF\\sim\\triangle ECF$ 即可把 $\\dfrac{DF}{CF}$ 换成 $\\dfrac{AD}{EC}$ 算出结果。",
    "steps": [
      {
        "title": "【问题背景】证全等与相似",
        "work": [
          "$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中 $AB=AC$，在 $\\mathrm{Rt}\\triangle ADE$ 中 $AD=AE$",
          "$\\therefore\\angle BAC=\\angle DAE=90^\\circ$（直角三角形中斜边大于直角边，故相等的两条边必为直角边）",
          "两边同减公共角 $\\angle CAD$，得 $\\angle BAC-\\angle CAD=\\angle DAE-\\angle CAD$（等量减等量，差相等），即 $\\angle BAD=\\angle CAE$",
          "在 $\\triangle ABD$ 和 $\\triangle ACE$ 中，$AB=AC$，$\\angle BAD=\\angle CAE$，$AD=AE$",
          "$\\therefore\\triangle ABD\\cong\\triangle ACE$（SAS），故①填 $ABD$，$ACE$",
          "$\\because\\triangle ABC$ 与 $\\triangle ADE$ 都是等腰直角三角形，$\\angle BAC=\\angle DAE=90^\\circ$，$\\angle ABC=\\angle ADE=45^\\circ$",
          "$\\therefore\\triangle ABC\\sim\\triangle ADE$（两角分别相等的两个三角形相似），故②填 $ABC$，$ADE$"
        ],
        "why": "两个等腰直角三角形共顶点 $A$，旋转后夹角 $\\angle BAD$ 与 $\\angle CAE$ 都等于 $90^\\circ-\\angle CAD$，直接形成“手拉手”全等。"
      },
      {
        "title": "【尝试应用】证明 $\\triangle ACE\\sim\\triangle ABD$",
        "work": [
          "$\\because\\angle ACB=\\angle AED=90^\\circ$，$\\angle ABC=\\angle ADE=30^\\circ$",
          "$\\therefore\\triangle ABC\\sim\\triangle ADE$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AC}{AE}=\\dfrac{AB}{AD}$，$\\angle BAC=\\angle DAE$（相似三角形的对应边成比例，对应角相等）",
          "由 $\\dfrac{AC}{AE}=\\dfrac{AB}{AD}$ 交叉变形，得 $\\dfrac{AC}{AB}=\\dfrac{AE}{AD}$（比例的基本性质）",
          "在尝试应用图中，射线 $AE$ 在 $\\angle BAC$ 内部，射线 $AB$ 在 $\\angle DAE$ 内部",
          "$\\therefore\\angle BAC-\\angle BAE=\\angle DAE-\\angle BAE$（等量减等量，差相等），即 $\\angle CAE=\\angle BAD$",
          "在 $\\triangle ACE$ 和 $\\triangle ABD$ 中，$\\dfrac{AC}{AB}=\\dfrac{AE}{AD}$ 且 $\\angle CAE=\\angle BAD$",
          "$\\therefore\\triangle ACE\\sim\\triangle ABD$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "和问题背景完全一样，只是两三角形不再全等而是相似；把 $\\dfrac{AC}{AE}=\\dfrac{AB}{AD}$ 换成 $\\dfrac{AC}{AB}=\\dfrac{AE}{AD}$，就能让分子是 $\\triangle ACE$ 的两边、分母是 $\\triangle ABD$ 的对应两边。"
      },
      {
        "title": "【问题解决】连接 $CE$，证明 $\\triangle ABD\\sim\\triangle ACE$",
        "work": [
          "连接 $CE$（见图解 1 中红色虚线）",
          "$\\because\\angle BAC=\\angle DAE=90^\\circ$，$\\angle ABC=\\angle ADE=30^\\circ$",
          "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ABC=30^\\circ$ 的对边是 $AC$，设 $AC=m$（$m>0$），则斜边 $BC=2m$（在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
          "由勾股定理得 $AB=\\sqrt{BC^2-AC^2}=\\sqrt{(2m)^2-m^2}=\\sqrt{3}\\,m$，故 $\\dfrac{AB}{AC}=\\sqrt{3}$",
          "在 $\\mathrm{Rt}\\triangle ADE$ 中，$\\angle ADE=30^\\circ$ 的对边是 $AE$，设 $AE=n$（$n>0$），由 $30^\\circ$ 角所对的直角边等于斜边的一半得 $DE=2n$",
          "由勾股定理得 $AD=\\sqrt{DE^2-AE^2}=\\sqrt{(2n)^2-n^2}=\\sqrt{3}\\,n$，故 $\\dfrac{AD}{AE}=\\sqrt{3}$",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{3}$（等量代换）",
          "又 $\\because\\angle BAD+\\angle DAC=\\angle BAC=90^\\circ$，$\\angle CAE+\\angle DAC=\\angle DAE=90^\\circ$",
          "$\\therefore\\angle BAD=\\angle CAE$（同角的余角相等）",
          "在 $\\triangle ABD$（图解 1 淡橙色）和 $\\triangle ACE$（图解 1 淡蓝色）中，$\\dfrac{AB}{AC}=\\dfrac{AD}{AE}$ 且 $\\angle BAD=\\angle CAE$",
          "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似）",
          "$\\therefore\\angle ACE=\\angle ABD=30^\\circ$（图解 1 绿色单弧角），$\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\sqrt{3}$（相似三角形的对应角相等，对应边成比例）",
          "$\\therefore BD=\\sqrt{3}\\,CE$"
        ],
        "why": "看见共顶点 $A$ 的两个含 $30^\\circ$ 角的直角三角形，受前两问启发立刻连接 $CE$ 构造手拉手相似，把 $BD$ 转化成 $CE$，同时得到关键的 $30^\\circ$ 角 $\\angle ACE$。"
      },
      {
        "title": "【问题解决】证 $\\triangle ADF\\sim\\triangle ECF$ 并求 $\\dfrac{DF}{CF}$",
        "work": [
          "在 $\\triangle ADF$（图解 2 淡橙色）和 $\\triangle ECF$（图解 2 淡绿色）中：",
          "$\\angle ADF=\\angle ADE=30^\\circ$，$\\angle ECF=\\angle ACE=30^\\circ$，故 $\\angle ADF=\\angle ECF$（图解 2 蓝色单弧角）",
          "又 $\\because\\angle AFD=\\angle EFC$（对顶角相等）",
          "$\\therefore\\triangle ADF\\sim\\triangle ECF$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{DF}{CF}=\\dfrac{AD}{EC}$（相似三角形的对应边成比例）",
          "$\\because\\dfrac{AD}{BD}=\\sqrt{3}$，即 $AD=\\sqrt{3}\\,BD$，且上一步已证 $BD=\\sqrt{3}\\,CE$",
          "$\\therefore AD=\\sqrt{3}\\times\\sqrt{3}\\,CE=3\\,CE$",
          "$\\therefore\\dfrac{DF}{CF}=\\dfrac{AD}{CE}=\\dfrac{3\\,CE}{CE}=3$"
        ],
        "why": "有了 $\\angle ECF=30^\\circ=\\angle ADF$ 和对顶角，含 $DF$ 和 $CF$ 的两个小三角形正好构成“8 字”相似，把所求比值转化到已知关系的 $AD$ 与 $CE$ 上。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore\\dfrac{DF}{CF}=\\dfrac{AD}{CE}=\\dfrac{3\\,CE}{CE}=3$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 251.83\"><polygon points=\"306.15,49.72 49.9,197.67 167.11,197.67\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"306.15,49.72 391.56,197.67 391.56,129.99\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"306.15,49.72 49.9,197.67 391.56,197.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"306.15,49.72 167.11,197.67 391.56,129.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"391.56\" y1=\"197.67\" x2=\"391.56\" y2=\"129.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"298.35,54.22 302.85,62.01 310.65,57.51\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M74.14,183.67 A28,28 0 0,1 77.9,197.67\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M383.56,183.81 A16,16 0 0,1 391.56,181.67\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"306.15\" cy=\"49.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.15\" y=\"39.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"49.9\" cy=\"197.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.9\" y=\"211.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"391.56\" cy=\"197.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"398.56\" y=\"211.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"167.11\" cy=\"197.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.11\" y=\"215.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"391.56\" cy=\"129.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"399.56\" y=\"131.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"358.28\" cy=\"140.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"346.28\" y=\"160.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "【问题解决】第一步：连接 $CE$，证明 $\\triangle ABD\\sim\\triangle ACE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $CE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABD$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle ACE$，与 $\\triangle ABD$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "对应角 $\\angle ABD=\\angle ACE=30^\\circ$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 251.83\"><polygon points=\"306.15,49.72 167.11,197.67 358.28,140.03\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"391.56,129.99 391.56,197.67 358.28,140.03\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"306.15,49.72 49.9,197.67 391.56,197.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"306.15,49.72 167.11,197.67 391.56,129.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"391.56\" y1=\"197.67\" x2=\"391.56\" y2=\"129.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M183.55,180.18 A24,24 0 0,1 190.09,190.74\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M383.56,183.81 A16,16 0 0,1 391.56,181.67\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"306.15\" cy=\"49.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.15\" y=\"39.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"49.9\" cy=\"197.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.9\" y=\"211.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"391.56\" cy=\"197.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"398.56\" y=\"211.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"167.11\" cy=\"197.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.11\" y=\"215.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"391.56\" cy=\"129.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"399.56\" y=\"131.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"358.28\" cy=\"140.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"346.28\" y=\"160.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
        "caption": "【问题解决】第二步：由 $\\triangle ADF\\sim\\triangle ECF$ 求 $\\dfrac{DF}{CF}$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $CE$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ADF$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle ECF$，与 $\\triangle ADF$ 相似"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "相等的角 $\\angle ADF=\\angle ECF=30^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "【尝试应用】直接写由 $\\dfrac{AC}{AE}=\\dfrac{AB}{AD}$ 和 $\\angle CAE=\\angle BAD$ 得相似，虽然等价，但容易混淆对应边顺序，写成 $\\dfrac{AC}{AB}=\\dfrac{AE}{AD}$ 再配夹角最清楚。",
      "【问题解决】证 $\\triangle ADF\\sim\\triangle ECF$ 时把字母顺序错写成 $\\triangle ADF\\sim\\triangle CEF$，会错写出 $\\dfrac{DF}{EF}=\\dfrac{AD}{CE}$ 而求不出 $\\dfrac{DF}{CF}$。"
    ],
    "summary": "压轴题前两问给的“手拉手”相似就是第三问的脚手架：缺线就连接对应顶点 $CE$ 补全手拉手模型，既转角又转边。"
  }
} };
