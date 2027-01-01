/* 2023 年 10 月济南市长清区崮云湖初级中学九年级（上）第一次月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-guyunhu-oct-2023"] = {
  q: {
  "1": {
    "answer": "C",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "先把方程右边化成 $0$，再把左边分解成两个一次因式的乘积，若 $A\\cdot B=0$，则 $A=0$ 或 $B=0$。方程没有常数项、各项都能提出公因式 $x$ 时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^2=3x$",
        "m": "方程两边都含有 $x$，不能直接除以 $x$，要把右边的 $3x$ 移到左边再提公因式。",
        "at": [
          [
            1,
            "$x^2-3x=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解是",
        "m": "求出所有满足方程的 $x$ 的值，注意不要漏根。"
      }
    ],
    "idea": "把 $3x$ 移到左边，提取公因式 $x$，化为两个因式相乘等于 $0$ 再分别求解。",
    "steps": [
      {
        "title": "移项并提取公因式",
        "work": [
          "$x^2-3x=0$（把右边的 $3x$ 移到左边，变号）",
          "$x(x-3)=0$（提取公因式 $x$）"
        ],
        "why": "只有一边是 $0$ 时，才能利用“两个数的积为 $0$，至少有一个数是 $0$”来降次。"
      },
      {
        "title": "分别令每个因式等于 $0$",
        "work": [
          "$x=0$ 或 $x-3=0$（若 $A\\cdot B=0$，则 $A=0$ 或 $B=0$）",
          "解得 $x_1=3$，$x_2=0$"
        ],
        "why": "把一元二次方程拆成两个一元一次方程，就能直接算出两个解。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "解得 $x_1=3$，$x_2=0$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把方程两边直接除以 $x$ 会得到 $x=3$，漏掉了 $x=0$ 这个解。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "只留下了 $x=0$，漏掉了 $x-3=0$ 得到的解 $x=3$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "把 $x=3$ 和 $x=0$ 分别代入原方程，左右两边都相等，两个解齐全。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "移项时没有把 $3x$ 变号，写成 $x^2+3x=0$ 才会错算出 $x_1=-3$。"
      }
    ],
    "check": "分别代入检验：$x=3$ 时，左边 $3^2=9$，右边 $3\\times3=9$；$x=0$ 时，左边 $0^2=0$，右边 $3\\times0=0$，都成立。",
    "pitfalls": [
      "方程两边同时除以未知数 $x$，当 $x=0$ 时除数为 $0$ 是不合法的，会直接漏掉解 $x=0$，错选 A。"
    ],
    "summary": "方程两边都有公因式 $x$ 时，先移项使一边为 $0$，再提公因式，绝不能两边同除以 $x$。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "配方法解一元二次方程",
        "content": "二次项系数为 $1$ 时，把常数项移到等号右边，再在等号两边同时加上一次项系数一半的平方，左边就配成完全平方式 $(x+m)^2$。题目要求把一元二次方程配方变形时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^2+4x=-3$",
        "m": "二次项系数已经是 $1$，常数项 $-3$ 已经在右边，一次项系数 $4$ 的一半是 $2$，$2$ 的平方是 $4$。",
        "at": [
          [
            1,
            "$x^2+4x+4=-3+4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "用配方法变形正确的是",
        "m": "在两边加上同一个数，把左边写成完全平方的形式。"
      }
    ],
    "idea": "一次项系数 $4$ 的一半的平方是 $4$，方程两边同时加 $4$，再把左边写成完全平方式。",
    "steps": [
      {
        "title": "两边同时加上 $2^2$，配成完全平方",
        "work": [
          "一次项系数 $4$ 的一半是 $2$，平方是 $2^2=4$",
          "$x^2+4x+4=-3+4$（等式两边同时加 $4$）",
          "$(x+2)^2=1$（左边用完全平方公式 $a^2+2ab+b^2=(a+b)^2$，右边计算 $-3+4=1$）"
        ],
        "why": "二次项系数为 $1$ 且常数项已在右边，直接两边加上一次项系数一半的平方即可配成完全平方式。"
      }
    ],
    "end": [
      1,
      "$(x+2)^2=1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "一次项 $+4x$ 前面是加号，配成的应是 $(x+2)^2$，展开 $(x-2)^2$ 得 $x^2-4x+4$，符号不对。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "展开 $(x+2)^2=1$ 得 $x^2+4x+4=1$，两边减 $4$ 正好回到原方程 $x^2+4x=-3$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "括号里的符号写成减号不对，右边 $-3+4$ 应等于 $1$ 而不是 $-1$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "左边加了 $4$，右边却错加了 $2$（$-3+2=-1$），等式两边加的数不相等。"
      }
    ],
    "pitfalls": [
      "配方时只在左边加一次项系数一半的平方，右边忘记加或加成了“一半”而不是“一半的平方”，容易错选 D。"
    ],
    "summary": "配方法变形：二次项系数化为 $1$ 后，两边同时加上一次项系数一半的平方，括号里的符号与一次项符号一致。"
  },
  "3": {
    "answer": "C",
    "knowledge": [
      {
        "name": "设 $k$ 法处理比例问题",
        "content": "已知 $a:b=m:n$（线段长度均为正数）时，可设 $a=mk$，$b=nk$（$k>0$），代入各式化简就能判断等式是否对任意正数 $k$ 都成立。判断比例变形是否正确时用。"
      },
      {
        "name": "比例的基本性质",
        "content": "如果 $a:b=c:d$（$b\\ne0$，$d\\ne0$），那么 $ad=bc$（两外项的积等于两内项的积）。把比例式化成乘积式时用。"
      }
    ],
    "keys": [
      {
        "q": "线段 $a$、$b$",
        "m": "$a$、$b$ 表示线段长度，所以 $a>0$、$b>0$，分母不为 $0$。",
        "at": [
          [
            1,
            "设 $a=5k$，$b=2k$（$k>0$）"
          ]
        ]
      },
      {
        "q": "$a:b=5:2$",
        "m": "只知道 $a$ 与 $b$ 的比是 $5:2$，不知道具体长度，不能当成 $a=5$、$b=2$。",
        "at": [
          [
            1,
            "设 $a=5k$，$b=2k$（$k>0$）"
          ]
        ]
      },
      {
        "q": "一定正确",
        "m": "无论比例倍数 $k$ 取什么正数都成立才叫“一定正确”，只要有一个反例就不对。",
        "at": [
          [
            2,
            "不是对所有 $k>0$ 都成立"
          ]
        ]
      },
      {
        "goal": true,
        "q": "下列各式中一定正确的是",
        "m": "把 $a=5k$、$b=2k$ 代入四个式子，看哪一个能约掉 $k$ 并且左右相等。"
      }
    ],
    "idea": "设 $a=5k$、$b=2k$（$k>0$），分别代入各选项化简，能消去 $k$ 且恒成立的就是正确答案。",
    "steps": [
      {
        "title": "用设 $k$ 法表示 $a$ 和 $b$",
        "work": [
          "$\\because a:b=5:2$，且 $a$、$b$ 是线段的长度",
          "$\\therefore$ 设 $a=5k$，$b=2k$（$k>0$）"
        ],
        "why": "$a$ 和 $b$ 的具体长度不确定，用正数 $k$ 表示倍数就能涵盖所有可能情况。"
      },
      {
        "title": "检验各选项是否恒成立",
        "work": [
          "对于 A：$a+b=5k+2k=7k$，当 $k=2$ 时 $a+b=14\\ne7$，不是对所有 $k>0$ 都成立",
          "对于 B：$5a=25k$，$2b=4k$，$25k\\ne4k$（由比例基本性质应为 $2a=5b$）",
          "对于 C：$\\dfrac{a+b}{b}=\\dfrac{5k+2k}{2k}=\\dfrac{7k}{2k}=\\dfrac{7}{2}$，对任意 $k>0$ 都成立",
          "对于 D：$\\dfrac{a+5}{b+2}=\\dfrac{5k+5}{2k+2}=\\dfrac{5(k+1)}{2(k+1)}=\\dfrac{5}{2}\\ne1$"
        ],
        "why": "代入 $k$ 后，只有 C 能约去 $k$ 且左右两边完全相等。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "对于 C：$\\dfrac{a+b}{b}=\\dfrac{5k+2k}{2k}=\\dfrac{7k}{2k}=\\dfrac{7}{2}$，对任意 $k>0$ 都成立"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把比值当成了具体长度（错以为 $a=5$、$b=2$），实际上 $a=10$、$b=4$ 时 $a+b=14\\ne7$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "交叉相乘时把内项和外项配反了，由 $\\dfrac{a}{b}=\\dfrac{5}{2}$ 交叉相乘应得 $2a=5b$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "把 $\\dfrac{a+b}{b}$ 拆成 $\\dfrac{a}{b}+1=\\dfrac{5}{2}+1=\\dfrac{7}{2}$，与 $k$ 无关，一定成立。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "分子分母同时加上对应的份数后，比值仍等于原来的 $\\dfrac{5}{2}$，不等于 $1$。"
      }
    ],
    "pitfalls": [
      "看到 $a:b=5:2$ 就直接取 $a=5$、$b=2$ 代入判断，会把只对特殊值成立的 A 错当成“一定正确”。"
    ],
    "summary": "判断比例变形是否一定成立：设 $a=5k$、$b=2k$（$k>0$），代入后能消去 $k$ 且左右相等才一定正确。"
  },
  "4": {
    "answer": "D",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "大量重复试验时，事件发生的频率会稳定在它的概率附近，可以把稳定值作为概率的估计值。摸球问题中，摸到白球的概率等于白球个数除以球的总个数。"
      }
    ],
    "keys": [
      {
        "q": "$16$ 个红球和若干个白球",
        "m": "设白球有 $x$ 个，那么袋中球的总个数是 $(16+x)$ 个，不是 $16$ 个。",
        "at": [
          [
            1,
            "球的总个数为 $(16+x)$ 个"
          ]
        ]
      },
      {
        "q": "经过多次重复试验",
        "m": "重复试验次数很多，可以把稳定的频率当作摸到白球的概率。",
        "at": [
          [
            1,
            "摸到白球的概率约是 $0.6$"
          ]
        ]
      },
      {
        "q": "摸到白球的频率稳定在 $0.6$",
        "m": "白球个数占球的总个数的比例约为 $0.6$。",
        "at": [
          [
            1,
            "$\\dfrac{x}{16+x}=0.6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计袋中白球有",
        "m": "列方程求出白球个数 $x$。"
      }
    ],
    "idea": "把稳定频率 $0.6$ 当作摸到白球的概率，设白球有 $x$ 个，用“白球个数除以总个数等于 $0.6$”列方程求解。",
    "steps": [
      {
        "title": "列方程求白球个数",
        "work": [
          "经过多次重复试验，摸到白球的概率约是 $0.6$",
          "设袋中约有 $x$ 个白球，则球的总个数为 $(16+x)$ 个",
          "$\\dfrac{x}{16+x}=0.6$（白球个数除以球的总个数等于摸到白球的概率）",
          "$x=0.6(16+x)$（方程两边同乘 $16+x$）",
          "$x=9.6+0.6x$（去括号）",
          "$x-0.6x=9.6$（移项）",
          "$0.4x=9.6$（合并同类项）",
          "$x=24$（两边同除以 $0.4$）",
          "经检验，$x=24$ 使分母 $16+x=40\\ne0$，是原方程的解"
        ],
        "why": "袋中只有红球和白球，每个球被摸到的机会相同，白球占比就等于摸到白球的概率。"
      }
    ],
    "end": [
      1,
      "$x=24$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$40$ 是袋中红球和白球的总个数（$16+24=40$），忘记减去 $16$ 个红球会错选 A。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若有 $38$ 个白球，总球数为 $54$ 个，摸到白球的概率为 $\\dfrac{38}{54}\\approx0.70$，不等于 $0.6$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若有 $26$ 个白球，总球数为 $42$ 个，摸到白球的概率为 $\\dfrac{26}{42}\\approx0.62$，不等于 $0.6$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "$24$ 个白球加上 $16$ 个红球共 $40$ 个球，白球占 $\\dfrac{24}{40}=0.6$。"
      }
    ],
    "check": "换一种算法验：袋中只有红球和白球，摸到红球的频率约是 $1-0.6=0.4$，所以球的总个数约为 $16\\div0.4=40$（个），白球约为 $40-16=24$（个），正确。",
    "pitfalls": [
      "用 $16\\div0.4=40$ 算出总球数后忘记减去 $16$ 个红球，会错选 A。",
      "把分母错写成 $16$（列成 $\\dfrac{x}{16}=0.6$），分母应是总球数 $16+x$。"
    ],
    "summary": "已知一种球的个数和另一种球的频率求个数：设未知个数为 $x$，分母一定要写两种球的总个数。"
  },
  "5": {
    "answer": "C",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角分别与另一个三角形的两个角相等，那么这两个三角形相似。图中已知一组等角且有公共角时优先使用。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。写比例式前要先把对应顶点按相同顺序对齐。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ADE=\\angle ACB$",
        "m": "这是已知的一组对应角，说明点 $D$ 对应点 $C$，不是点 $D$ 对应点 $B$。",
        "at": [
          [
            1,
            "$\\because\\angle ADE=\\angle ACB$（已知）"
          ]
        ]
      },
      {
        "q": "$\\angle A$ 是 $\\triangle ADE$ 和 $\\triangle ACB$ 的公共角",
        "src": "题图",
        "m": "公共角给出第二组相等的角，可以直接判定相似。",
        "at": [
          [
            1,
            "$\\angle DAE=\\angle CAB$（公共角）"
          ]
        ]
      },
      {
        "q": "$AD=2$，$AB=6$，$AC=4$",
        "m": "把这三条已知边代入相似三角形的对应边比例式，就能求出 $AE$。",
        "at": [
          [
            2,
            "$\\dfrac{2}{4}=\\dfrac{AE}{6}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AE$ 的长是",
        "m": "找到与 $AE$ 对应的边 $AB$，列比例式求 $AE$。"
      }
    ],
    "idea": "用已知等角和公共角 $\\angle A$ 证明 $\\triangle ADE\\sim\\triangle ACB$，再按对应顶点顺序写出比例式求 $AE$。",
    "steps": [
      {
        "title": "证明 $\\triangle ADE\\sim\\triangle ACB$",
        "work": [
          "在 $\\triangle ADE$ 和 $\\triangle ACB$ 中",
          "$\\because\\angle ADE=\\angle ACB$（已知）",
          "$\\angle DAE=\\angle CAB$（公共角）",
          "$\\therefore\\triangle ADE\\sim\\triangle ACB$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个三角形共用顶点 $A$，加上已知的一组等角，正好凑齐两对相等的角；点 $D$ 与点 $C$ 对应，所以点 $E$ 与点 $B$ 对应。"
      },
      {
        "title": "按对应边列比例式求 $AE$",
        "work": [
          "$\\because\\triangle ADE\\sim\\triangle ACB$",
          "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$（相似三角形的对应边成比例）",
          "$\\dfrac{2}{4}=\\dfrac{AE}{6}$（代入 $AD=2$，$AC=4$，$AB=6$）",
          "$\\dfrac{1}{2}=\\dfrac{AE}{6}$（左边约分）",
          "$AE=3$（两边同乘 $6$）"
        ],
        "why": "$A$ 对 $A$、$D$ 对 $C$、$E$ 对 $B$，所以 $AD$ 的对应边是 $AC$，$AE$ 的对应边是 $AB$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$AE=3$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $AE$ 算成 $1$ 时，$\\dfrac{AE}{AB}=\\dfrac{1}{6}$，不等于 $\\dfrac{AD}{AC}=\\dfrac{2}{4}=\\dfrac{1}{2}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "误把 $AE$ 当作 $AC-AD=4-2=2$，没有用相似三角形的对应边比例。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "由 $\\dfrac{AD}{AC}=\\dfrac{2}{4}=\\dfrac{1}{2}$ 和 $\\dfrac{AE}{AB}=\\dfrac{3}{6}=\\dfrac{1}{2}$，对应边成比例。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$4$ 是整条边 $AC$ 的长，点 $E$ 在边 $AC$ 上，与点 $C$ 不重合，且 $\\dfrac{4}{6}\\ne\\dfrac{2}{4}$。"
      }
    ],
    "pitfalls": [
      "受“平行型”图形习惯影响，不看 $\\angle ADE=\\angle ACB$ 的对应关系，把 $AD$ 与 $AB$ 当成对应边，列成 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 会算错。"
    ],
    "summary": "反 A 型相似三角形：先按相等的角把对应顶点写对齐，再由字母顺序写比例式。"
  },
  "6": {
    "answer": "D",
    "knowledge": [
      {
        "name": "平均增长率模型",
        "content": "若基数为 $a$，每次增长率均为 $x$，则增长一次后为 $a(1+x)$，增长两次后为 $a(1+x)^2$。题目问“累计总量”时，要把每一期的量全部相加。"
      }
    ],
    "keys": [
      {
        "q": "第一天票房约 $3$ 亿元",
        "m": "第一天票房是 $3$ 亿元，这也是后面增长的基数。",
        "at": [
          [
            1,
            "第一天票房为 $3$ 亿元"
          ]
        ]
      },
      {
        "q": "以后每天票房按相同的增长率增长",
        "m": "第二天在前一天基础上乘 $(1+x)$，第三天再乘 $(1+x)$。",
        "at": [
          [
            1,
            "第二天票房为 $3(1+x)$ 亿元"
          ],
          [
            1,
            "第三天票房为 $3(1+x)\\cdot(1+x)=3(1+x)^2$ 亿元"
          ]
        ]
      },
      {
        "q": "三天后累计票房收入达 $10$ 亿元",
        "m": "“累计”是指第一天、第二天、第三天三天票房的总和等于 $10$ 亿元，不是第三天单独等于 $10$ 亿元。",
        "at": [
          [
            2,
            "三天累计票房等于三天票房之和"
          ]
        ]
      },
      {
        "goal": true,
        "q": "方程可以列为",
        "m": "把三天的票房加起来，令三天总和等于 $10$。"
      }
    ],
    "idea": "分别写出第一天、第二天、第三天的票房，再根据“三天累计票房达 $10$ 亿元”把三天相加。",
    "steps": [
      {
        "title": "表示每天的票房",
        "work": [
          "第一天票房为 $3$ 亿元",
          "第二天票房为 $3(1+x)$ 亿元（在第一天基础上增长 $x$）",
          "第三天票房为 $3(1+x)\\cdot(1+x)=3(1+x)^2$ 亿元（在第二天基础上再增长 $x$）"
        ],
        "why": "增长率 $x$ 是每天相对于前一天增长的比例，所以每过一天都要在前一天的基础上乘 $(1+x)$。"
      },
      {
        "title": "根据累计票房列方程",
        "work": [
          "三天累计票房等于三天票房之和，达 $10$ 亿元",
          "$\\therefore 3+3(1+x)+3(1+x)^2=10$"
        ],
        "why": "题目说的是“累计票房收入”，必须把三天全部相加。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore 3+3(1+x)+3(1+x)^2=10$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$3(1+x)$ 只是第二天的票房，不是三天累计票房。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$3(1+x)^2$ 只是第三天单日的票房，漏看了“累计”二字。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "只加了第一天和第三天的票房，漏掉了第二天的票房 $3(1+x)$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "把第一天 $3$、第二天 $3(1+x)$、第三天 $3(1+x)^2$ 全部相加等于 $10$。"
      }
    ],
    "pitfalls": [
      "没看清“累计”二字，把三天总票房当成第三天单日票房，会错选 B。"
    ],
    "summary": "增长率列方程先看清等量关系是“某一天单独的量”还是“几天累计的总量”，累计就把每一天都加起来。"
  },
  "7": {
    "answer": "B",
    "knowledge": [
      {
        "name": "一元二次方程的定义",
        "content": "形如 $ax^2+bx+c=0$ 的方程是一元二次方程时，二次项系数必须满足 $a\\ne0$。二次项系数含有字母参数时，一定要先写 $a\\ne0$。"
      },
      {
        "name": "一元二次方程根的判别式",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne0$），$\\Delta=b^2-4ac$。当 $\\Delta>0$ 时有两个不相等的实数根；当 $\\Delta=0$ 时有两个相等的实数根；方程“有实数根”包含这两种情况，条件是 $\\Delta\\ge0$。"
      }
    ],
    "keys": [
      {
        "q": "一元二次方程",
        "m": "二次项系数不能为 $0$，所以必须有 $k+1\\ne0$。",
        "at": [
          [
            1,
            "$\\because$ 方程是一元二次方程，$\\therefore k+1\\ne0$"
          ]
        ]
      },
      {
        "q": "$(k+1)x^2+2x-1=0$",
        "m": "读出三个系数：$a=k+1$，$b=2$，$c=-1$，注意常数项带负号。",
        "at": [
          [
            2,
            "这里 $a=k+1$，$b=2$，$c=-1$"
          ]
        ]
      },
      {
        "q": "有实数根",
        "m": "包括两个不相等和两个相等的实数根，所以判别式 $\\Delta\\ge0$。",
        "at": [
          [
            2,
            "$\\because$ 方程有实数根，$\\therefore\\Delta\\ge0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$k$ 的取值范围是",
        "m": "把二次项系数不为 $0$ 和 $\\Delta\\ge0$ 两个条件合起来写。"
      }
    ],
    "idea": "先由“一元二次方程”得出 $k+1\\ne0$，再由“有实数根”列 $\\Delta\\ge0$ 解不等式，最后把两个范围在数轴上合并。",
    "steps": [
      {
        "title": "由一元二次方程定义限制二次项系数",
        "work": [
          "$\\because$ 方程是一元二次方程，$\\therefore k+1\\ne0$（二次项系数不能为 $0$）",
          "解得 $k\\ne-1$"
        ],
        "why": "如果 $k=-1$，二次项系数为 $0$，原方程就变成一元一次方程 $2x-1=0$，不再是一元二次方程。"
      },
      {
        "title": "由判别式 $\\Delta\\ge0$ 列不等式求解",
        "work": [
          "这里 $a=k+1$，$b=2$，$c=-1$",
          "$\\Delta=b^2-4ac=2^2-4(k+1)(-1)$",
          "$=4+4(k+1)$（$-4$ 乘 $-1$ 得 $+4$）",
          "$=4+4k+4$（去括号）",
          "$=4k+8$（合并同类项）",
          "$\\because$ 方程有实数根，$\\therefore\\Delta\\ge0$",
          "$4k+8\\ge0$",
          "$4k\\ge-8$（移项）",
          "$k\\ge-2$（两边同除以 $4$）"
        ],
        "why": "题目说“有实数根”而没说“两个不相等”，所以 $\\Delta$ 可以等于 $0$，列 $\\Delta\\ge0$。"
      },
      {
        "title": "合并两个条件",
        "work": [
          "结合 $k\\ge-2$（图中红色区域）和 $k\\ne-1$（图中 $-1$ 处蓝色空心圆圈）",
          "$\\therefore k$ 的取值范围是 $k\\ge-2$ 且 $k\\ne-1$"
        ],
        "why": "$-1$ 在 $k\\ge-2$ 的范围内，必须单独挖去，不能漏掉。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore k$ 的取值范围是 $k\\ge-2$ 且 $k\\ne-1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只算了 $\\Delta\\ge0$，漏掉了二次项系数 $k+1\\ne0$，把 $k=-1$ 也包含进去了。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "同时满足 $\\Delta\\ge0$（即 $k\\ge-2$）和二次项系数不为 $0$（即 $k\\ne-1$）。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "解 $4k+8\\ge0$ 移项时没有变号，把 $-8$ 错写成 $8$ 才会得到 $k\\ge2$，且还漏了 $k\\ne-1$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "解 $4k+8\\ge0$ 移项后得到 $4k\\ge-8$，两边同除以正数 $4$ 时不等号方向不变，误把不等号方向写反才会得到 $k\\le-2$；取 $k=-3$ 代入得 $\\Delta=4\\times(-3)+8=-4<0$，方程无实数根。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 162.67\"><polygon points=\"106.76,95.46 358.22,95.46 358.22,54.77 106.76,54.77\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"27.7\" y1=\"95.5\" x2=\"372.3\" y2=\"95.5\" stroke=\"#1f2937\" stroke-width=\"1.5\"/><path d=\"M372.3,95.5 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><line x1=\"50.3\" y1=\"91.5\" x2=\"50.3\" y2=\"99.5\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"106.8\" y1=\"91.5\" x2=\"106.8\" y2=\"99.5\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"163.3\" y1=\"91.5\" x2=\"163.3\" y2=\"99.5\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"219.8\" y1=\"91.5\" x2=\"219.8\" y2=\"99.5\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"276.3\" y1=\"91.5\" x2=\"276.3\" y2=\"99.5\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"332.8\" y1=\"91.5\" x2=\"332.8\" y2=\"99.5\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"106.76\" y1=\"95.46\" x2=\"106.76\" y2=\"54.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"106.76\" y1=\"54.77\" x2=\"358.22\" y2=\"54.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M358.2,54.8 l-7,-3.5 l0,7 z\" fill=\"#e11d48\"/><line x1=\"106.76\" y1=\"95.46\" x2=\"358.22\" y2=\"95.46\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"163.3\" y1=\"90.5\" x2=\"163.3\" y2=\"54.8\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\"/><text x=\"370.3\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">k</text><text x=\"50.3\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−3</text><text x=\"106.8\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−2</text><text x=\"163.3\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">−1</text><text x=\"219.8\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">0</text><text x=\"276.3\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">1</text><text x=\"332.8\" y=\"117.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><circle cx=\"106.8\" cy=\"95.5\" r=\"4.5\" fill=\"#e11d48\"/><circle cx=\"163.3\" cy=\"95.5\" r=\"5\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"163.3\" y=\"45.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\" text-anchor=\"middle\"><tspan font-style=\"italic\">k</tspan> ≠ −1</text></svg>",
        "caption": "在数轴上表示 $k\\ge-2$ 且 $k\\ne-1$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "满足 $\\Delta\\ge0$ 的范围 $k\\ge-2$（$-2$ 处实心点表示包含 $-2$）"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "$-1$ 处空心圆圈表示排除 $k=-1$"
          }
        ]
      }
    ],
    "check": "代特殊值验：$k=-2$ 时原方程为 $-x^2+2x-1=0$，即 $-(x-1)^2=0$，有实数根 $x=1$；$k=-1$ 时方程变成 $2x-1=0$，不是一元二次方程，所以 $-2$ 要取、$-1$ 要挖去。",
    "pitfalls": [
      "忘记检查二次项系数 $k+1\\ne0$，会错选 A。",
      "代入 $c=-1$ 时漏掉负号，把 $-4(k+1)(-1)$ 算成 $-4(k+1)$。"
    ],
    "summary": "含参数的一元二次方程有实数根，两步都要查：一看二次项系数不为 $0$，二看判别式 $\\Delta\\ge0$。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "在平面直角坐标系中，以原点 $O$ 为位似中心，相似比为 $k$ 把图形变换时，若未限定新图形在原点的哪一侧，就有同侧和异侧两种情况：同侧时点 $(x,y)$ 对应 $(kx,ky)$，异侧时点 $(x,y)$ 对应 $(-kx,-ky)$。"
      }
    ],
    "keys": [
      {
        "q": "点 $A(-4,2)$",
        "m": "把点 $A$ 的横坐标 $-4$ 和纵坐标 $2$ 同时乘对应的位似系数。",
        "at": [
          [
            1,
            "由 $A(-4,2)$ 得"
          ]
        ]
      },
      {
        "q": "以原点 $O$ 为位似中心，相似比为 $\\frac{1}{2}$，把 $\\triangle ABO$ 缩小",
        "m": "“缩小”说明新图形与原图形的相似比是 $\\dfrac{1}{2}$；题目没说在原点的同侧还是异侧，两种位置都符合要求。",
        "at": [
          [
            1,
            "新图形可能在原点 $O$ 的同侧，也可能在原点 $O$ 的异侧"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $A$ 的对应点 $A'$ 的坐标是",
        "m": "把同侧和异侧两个对应点的坐标都算出来。"
      }
    ],
    "idea": "题目未规定同侧还是异侧，把点 $A(-4,2)$ 的横、纵坐标分别乘 $\\dfrac{1}{2}$ 和 $-\\dfrac{1}{2}$，得到两个答案。",
    "steps": [
      {
        "title": "分同侧、异侧两种情况求 $A'$ 的坐标",
        "work": [
          "题目未限定位置，新图形可能在原点 $O$ 的同侧，也可能在原点 $O$ 的异侧",
          "① 在原点 $O$ 的同侧时（图中蓝色虚线 $\\triangle A_1B_1O$），横、纵坐标都乘 $\\dfrac{1}{2}$",
          "由 $A(-4,2)$ 得 $A_1\\left(-4\\times\\dfrac{1}{2},\\ 2\\times\\dfrac{1}{2}\\right)$，即 $(-2,1)$",
          "② 在原点 $O$ 的异侧时（图中红色虚线 $\\triangle A_2B_2O$），横、纵坐标都乘 $-\\dfrac{1}{2}$",
          "由 $A(-4,2)$ 得 $A_2\\left(-4\\times\\left(-\\dfrac{1}{2}\\right),\\ 2\\times\\left(-\\dfrac{1}{2}\\right)\\right)$，即 $(2,-1)$",
          "$\\therefore$ 点 $A'$ 的坐标是 $(-2,1)$ 或 $(2,-1)$"
        ],
        "why": "过原点 $O$ 作射线 $OA$ 及其反向延长线，在两侧距原点为 $OA$ 一半的地方各有一个对应点。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 点 $A'$ 的坐标是 $(-2,1)$ 或 $(2,-1)$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只算了与原三角形在原点同侧的情况，漏掉了在原点异侧的 $(2,-1)$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把“缩小”当成了放大为原来的 $2$ 倍（乘了 $2$），并且漏掉了异侧情况。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "包含了同侧乘 $\\dfrac{1}{2}$ 得到的 $(-2,1)$ 和异侧乘 $-\\dfrac{1}{2}$ 得到的 $(2,-1)$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把坐标乘了 $2$ 和 $-2$，这是把三角形放大为原来的 $2$ 倍，与题目“缩小”相反。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 312.14\"><polygon points=\"190.97,102.14 159.24,197.31 254.41,133.86\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"317.86,165.59 349.59,70.41 254.41,133.86\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"26\" y1=\"133.86\" x2=\"394\" y2=\"133.86\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"254.41\" y1=\"286.14\" x2=\"254.41\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,133.86 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M254.41,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"127.52,70.41 64.07,260.76 254.41,133.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190.97,102.14 159.24,197.31 254.41,133.86\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"317.86,165.59 349.59,70.41 254.41,133.86\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"390\" y=\"151.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"262.41\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"254.41\" cy=\"133.86\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"239.41\" y=\"157.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"127.52\" cy=\"70.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"111.52\" y=\"62.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"64.07\" cy=\"260.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.07\" y=\"266.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"190.97\" cy=\"102.14\" r=\"3\" fill=\"#2563eb\"/><text x=\"184.97\" y=\"88.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"159.24\" cy=\"197.31\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"165.24\" y=\"213.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"317.86\" cy=\"165.59\" r=\"3\" fill=\"#e11d48\"/><text x=\"323.86\" y=\"181.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"349.59\" cy=\"70.41\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"355.59\" y=\"64.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"71.52\" y=\"84.41\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(−4, 2)</text><text x=\"198.97\" y=\"76.14\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">(−2, 1)</text><text x=\"321.86\" y=\"195.59\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">(2, −1)</text></svg>",
        "caption": "以原点 $O$ 为位似中心缩小 $\\triangle ABO$ 的两种位置",
        "legend": [
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "原点同侧缩小后的 $\\triangle A_1B_1O$，对应点 $A_1(-2,1)$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "原点异侧缩小后的 $\\triangle A_2B_2O$，对应点 $A_2(2,-1)$"
          }
        ]
      }
    ],
    "pitfalls": [
      "忘记分类讨论，只写同侧的 $(-2,1)$，会错选 A。",
      "没有看清“缩小”，误把坐标除以 $\\dfrac{1}{2}$（即乘 $2$），会错选 D。"
    ],
    "summary": "以原点为位似中心求对应点坐标：先看是放大还是缩小，再看题目有没有限定“同侧”或“第几象限”，没限定就写正负两个结果。"
  },
  "9": {
    "answer": "A",
    "knowledge": [
      {
        "name": "平行线分线段成比例的基本事实",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。只要 $A$、$D$ 在第一条平行线上，$B$、$E$ 在第二条平行线上，$C$、$F$ 在第三条平行线上，无论两条截线是否相交，都有 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$ 和 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$。"
      }
    ],
    "keys": [
      {
        "q": "$l_1\\parallel l_2\\parallel l_3$",
        "m": "三条直线互相平行，截得的对应线段成比例。",
        "at": [
          [
            2,
            "$\\because l_1\\parallel l_2\\parallel l_3$"
          ]
        ]
      },
      {
        "q": "$\\frac{AB}{BC}=\\frac{5}{4}$",
        "m": "把 $AB$ 看成 $5$ 份、$BC$ 看成 $4$ 份，整条线段 $AC$ 就是 $5+4=9$ 份。",
        "at": [
          [
            1,
            "设 $AB=5k$，$BC=4k$（$k>0$）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{DE}{DF}$ 的值为",
        "m": "$DE$ 对应 $AB$，$DF$ 是整段，对应整段 $AC$，不是对应 $BC$。"
      }
    ],
    "idea": "先由 $AB:BC=5:4$ 算出 $AB:AC=5:9$，再用平行线分线段成比例得出 $\\dfrac{DE}{DF}=\\dfrac{AB}{AC}$。",
    "steps": [
      {
        "title": "先求 $\\dfrac{AB}{AC}$",
        "work": [
          "$\\because\\dfrac{AB}{BC}=\\dfrac{5}{4}$",
          "设 $AB=5k$，$BC=4k$（$k>0$）",
          "$\\therefore AC=AB+BC=5k+4k=9k$（题图中点 $B$ 在线段 $AC$ 上）",
          "$\\therefore\\dfrac{AB}{AC}=\\dfrac{5k}{9k}=\\dfrac{5}{9}$"
        ],
        "why": "要求的分母是整条线段 $DF$，所以先算出对应一侧的整条线段 $AC$ 与 $AB$ 的比。"
      },
      {
        "title": "用平行线分线段成比例求 $\\dfrac{DE}{DF}$",
        "work": [
          "$\\because l_1\\parallel l_2\\parallel l_3$",
          "$\\therefore\\dfrac{DE}{DF}=\\dfrac{AB}{AC}=\\dfrac{5}{9}$（两条直线被一组平行线所截，所得的对应线段成比例）"
        ],
        "why": "尽管两条截线在 $l_1$ 和 $l_2$ 之间相交，但 $A$、$D$ 在 $l_1$ 上，$B$、$E$ 在 $l_2$ 上，$C$、$F$ 在 $l_3$ 上，所以 $DE$ 与 $AB$ 对应，$DF$ 与 $AC$ 对应。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\dfrac{DE}{DF}=\\dfrac{AB}{AC}=\\dfrac{5}{9}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$DE$ 占 $5$ 份，$DF=DE+EF$ 占 $5+4=9$ 份，所以 $\\dfrac{DE}{DF}=\\dfrac{5}{9}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$\\dfrac{4}{9}$ 是 $\\dfrac{EF}{DF}$ 的值，把分子 $DE$ 错看成了 $EF$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$\\dfrac{5}{4}$ 是 $\\dfrac{DE}{EF}$ 的值，把分母 $DF$ 错看成了 $EF$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{4}{5}$ 是 $\\dfrac{EF}{DE}$ 的值，分子分母都没和 $DE$、$DF$ 对上。"
      }
    ],
    "pitfalls": [
      "没看清分母是整段 $DF$ 而不是下半段 $EF$，直接填 $\\dfrac{5}{4}$ 会错选 C。"
    ],
    "summary": "平行线分线段成比例：先看清要求的是“上比下”还是“上比全”，用份数相加算出整段再对应。"
  },
  "10": {
    "answer": "D",
    "knowledge": [
      {
        "name": "勾股定理求网格线段长",
        "content": "在边长为 $1$ 的正方形网格中，如果一条斜线段水平跨 $a$ 格、竖直跨 $b$ 格，那么它的长度是 $\\sqrt{a^2+b^2}$。网格中比较三角形形状时用。"
      },
      {
        "name": "三边成比例的两个三角形相似",
        "content": "把两个三角形的三边都按从小到大排列，如果最短边之比、中间边之比、最长边之比全部相等，那么这两个三角形相似。网格中判断两个三角形是否相似时用。"
      }
    ],
    "keys": [
      {
        "q": "题图中的三角形顶点都在 $4\\times4$ 网格的格点上，三条边跨过的格数分别是 $(1,1)$、$(2,2)$、$(3,1)$",
        "src": "题图",
        "m": "设每个小方格边长为 $1$，用勾股定理可算出三边长分别为 $\\sqrt{2}$、$2\\sqrt{2}$、$\\sqrt{10}$。",
        "at": [
          [
            1,
            "题图三角形的三边长从小到大依次为 $\\sqrt{2}$，$2\\sqrt{2}$，$\\sqrt{10}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "三角形相似的是",
        "m": "算出每个选项三角形的三边长（从小到大排列），找与 $\\sqrt{2}$、$2\\sqrt{2}$、$\\sqrt{10}$ 成比例的那一个。"
      }
    ],
    "idea": "设每个小正方形的边长为 $1$，先用勾股定理求出题图三角形的三边长，再分别求出四个选项三角形的三边长，比较三边之比。",
    "steps": [
      {
        "title": "求题图三角形的三边长",
        "work": [
          "设网格中每个小正方形的边长为 $1$",
          "左上边水平占 $1$ 格、竖直占 $1$ 格，长为 $\\sqrt{1^2+1^2}=\\sqrt{2}$",
          "右上边水平占 $2$ 格、竖直占 $2$ 格，长为 $\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$",
          "下边水平占 $3$ 格、竖直占 $1$ 格，长为 $\\sqrt{3^2+1^2}=\\sqrt{10}$",
          "题图三角形的三边长从小到大依次为 $\\sqrt{2}$，$2\\sqrt{2}$，$\\sqrt{10}$"
        ],
        "why": "只有算出具体边长，才能准确比较各选项三角形与题图三角形的三边是否成比例。"
      },
      {
        "title": "计算各选项三边长并检验比例",
        "work": [
          "选项 A：下边长 $2$，右边长 $\\sqrt{1^2+3^2}=\\sqrt{10}$，左边长 $\\sqrt{3^2+3^2}=3\\sqrt{2}$；$\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$，但 $\\dfrac{\\sqrt{10}}{2\\sqrt{2}}=\\dfrac{\\sqrt{5}}{2}\\ne\\sqrt{2}$，不相似",
          "选项 B：左边长 $\\sqrt{1^2+2^2}=\\sqrt{5}$，右边长 $\\sqrt{3^2+2^2}=\\sqrt{13}$，下边长 $4$；$\\dfrac{\\sqrt{5}}{\\sqrt{2}}=\\dfrac{\\sqrt{20}}{2\\sqrt{2}}\\ne\\dfrac{\\sqrt{13}}{2\\sqrt{2}}$，不相似",
          "选项 C：下边长 $2$，左边长 $3$，斜边长 $\\sqrt{2^2+3^2}=\\sqrt{13}$；$\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$，但 $\\dfrac{3}{2\\sqrt{2}}=\\dfrac{3\\sqrt{2}}{4}\\ne\\sqrt{2}$，不相似",
          "选项 D：左边长 $2$，下边长 $4$，斜边长 $\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$",
          "检验选项 D：$\\dfrac{2}{\\sqrt{2}}=\\sqrt{2}$，$\\dfrac{4}{2\\sqrt{2}}=\\sqrt{2}$，$\\dfrac{2\\sqrt{5}}{\\sqrt{10}}=\\sqrt{2}$",
          "$\\therefore$ 选项 D 中的三角形与题图中的三角形相似（三边成比例的两个三角形相似）"
        ],
        "why": "把每个三角形的三边都按从小到大排列，对应相比就能很快排除不相似的选项。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore$ 选项 D 中的三角形与题图中的三角形相似"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "题图三边满足 $(\\sqrt{2})^2+(2\\sqrt{2})^2=10=(\\sqrt{10})^2$，由勾股定理的逆定理知题图是两直角边之比为 $1:2$ 的直角三角形；而 A 中 $2^2+(\\sqrt{10})^2=14\\ne(3\\sqrt{2})^2=18$，不是直角三角形，与题图不相似。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "三边长为 $\\sqrt{5}$、$\\sqrt{13}$、$4$，满足 $(\\sqrt{5})^2+(\\sqrt{13})^2=18\\ne4^2=16$，不是直角三角形，与题图的直角三角形不相似。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "虽是直角三角形，但两条直角边长 $2$ 和 $3$ 的比是 $2:3$，不等于题图两直角边 $\\sqrt{2}$ 与 $2\\sqrt{2}$ 的比 $1:2$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "三边长为 $2$、$4$、$2\\sqrt{5}$，分别是题图三边 $\\sqrt{2}$、$2\\sqrt{2}$、$\\sqrt{10}$ 的 $\\sqrt{2}$ 倍。"
      }
    ],
    "check": "换一个角度验：题图三角形满足 $(\\sqrt{2})^2+(2\\sqrt{2})^2=2+8=10=(\\sqrt{10})^2$，是两条直角边之比为 $\\sqrt{2}:2\\sqrt{2}=1:2$ 的直角三角形。选项 D 也是直角三角形，两条直角边长 $2$ 和 $4$，之比也是 $2:4=1:2$，两边成比例且夹角（$90^\\circ$）相等，所以相似。",
    "pitfalls": [
      "不数网格格数，只凭眼睛看图形的“高矮胖瘦”来猜，因为选项网格在印刷时横向偏窄，目测很容易选错。",
      "化简 $\\sqrt{8}$ 或 $\\sqrt{20}$ 时算错，导致看不出三边之比都是 $\\sqrt{2}$。"
    ],
    "summary": "网格判相似：设每格边长为 $1$，用勾股定理算出三边，从小到大排列后比较对应边的比。"
  },
  "11": {
    "answer": "B",
    "knowledge": [
      {
        "name": "菱形的性质",
        "content": "菱形的四条边都相等，对边互相平行，两条对角线互相垂直且平分。看到菱形和垂线时，优先想到连接另一条对角线构造平行线。"
      },
      {
        "name": "平行四边形的判定与性质",
        "content": "两组对边分别平行的四边形是平行四边形，平行四边形的对边相等。需要把一条线段的长度搬到对边上时用。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "两条平行线和两条相交直线围成的“8 字形”三角形中，内错角相等，两三角形相似，对应边成比例。"
      }
    ],
    "keys": [
      {
        "q": "菱形 $ABCD$",
        "m": "对角线 $AC\\perp BD$，对边 $AD\\parallel BC$ 且 $AD=BC$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是菱形"
          ],
          [
            2,
            "$\\because BC=AD$"
          ]
        ]
      },
      {
        "q": "$EF\\perp AC$",
        "m": "连接对角线 $BD$ 后，$BD\\perp AC$ 且 $EF\\perp AC$，就能得到 $EF\\parallel BD$。",
        "at": [
          [
            1,
            "$\\because EF\\perp AC$，$BD\\perp AC$"
          ]
        ]
      },
      {
        "q": "$AE:FB=1:2$",
        "m": "设 $AE=k$、$FB=2k$，再用平行四边形把 $FB$ 搬到 $DE$ 上，就能用 $k$ 表示 $AD$ 和 $CF$。",
        "at": [
          [
            2,
            "$\\because AE:FB=1:2$，设 $AE=k$（$k>0$），则 $FB=2k$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$AH:AC$ 的值为",
        "m": "先由相似求出 $AH:CH$，再用 $AC=AH+CH$ 换算成 $AH:AC$。"
      }
    ],
    "idea": "连接对角线 $BD$，利用 $EF\\parallel BD$ 证明四边形 $BDEF$ 是平行四边形，得 $DE=FB$；再用 $k$ 表示 $AE$ 和 $CF$，由 $\\triangle AEH\\sim\\triangle CFH$ 求出 $AH:CH$，进而得到 $AH:AC$。",
    "steps": [
      {
        "title": "连接 $BD$，证明四边形 $BDEF$ 是平行四边形",
        "work": [
          "连接 $BD$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是菱形",
          "$\\therefore AC\\perp BD$，$AD\\parallel BC$，$AD=BC$（菱形的对角线互相垂直，对边平行且相等）",
          "$\\because$ 点 $E$ 在 $AD$ 上，点 $F$ 在 $CB$ 的延长线上",
          "$\\therefore ED\\parallel FB$，$AE\\parallel CF$",
          "$\\because EF\\perp AC$，$BD\\perp AC$",
          "$\\therefore EF\\parallel BD$（同一平面内，垂直于同一条直线的两条直线平行）",
          "$\\because ED\\parallel FB$，$EF\\parallel BD$",
          "$\\therefore$ 四边形 $BDEF$ 是平行四边形（两组对边分别平行的四边形是平行四边形）",
          "$\\therefore DE=FB$（平行四边形的对边相等）"
        ],
        "why": "题目给了 $EF\\perp AC$，菱形的另一条对角线 $BD$ 也垂直于 $AC$，连接 $BD$ 立刻出现平行线，把分散的 $AE$ 和 $FB$ 联系到同一条边 $AD$ 上。"
      },
      {
        "title": "设 $k$ 表示 $AE$ 和 $CF$",
        "work": [
          "$\\because AE:FB=1:2$，设 $AE=k$（$k>0$），则 $FB=2k$",
          "$\\therefore DE=FB=2k$（第 1 步已证 $DE=FB$）",
          "$\\therefore AD=AE+DE=k+2k=3k$",
          "$\\because BC=AD$，$\\therefore BC=3k$",
          "$\\therefore CF=BC+FB=3k+2k=5k$"
        ],
        "why": "要求 $AH$ 与 $AC$ 的比，需要把 $AH$ 和 $CH$ 放进一对以 $AE$、$CF$ 为底的相似三角形中，所以先用同一个 $k$ 表示 $AE$ 和 $CF$。"
      },
      {
        "title": "证明 $\\triangle AEH\\sim\\triangle CFH$，求 $AH:AC$",
        "work": [
          "$\\because AE\\parallel CF$",
          "$\\therefore\\angle EAH=\\angle FCH$，$\\angle AEH=\\angle CFH$（两直线平行，内错角相等）",
          "$\\therefore\\triangle AEH\\sim\\triangle CFH$（两角分别相等的两个三角形相似，图中蓝色与绿色三角形）",
          "$\\therefore\\dfrac{AH}{CH}=\\dfrac{AE}{CF}=\\dfrac{k}{5k}=\\dfrac{1}{5}$（相似三角形的对应边成比例）",
          "设 $AH=m$（$m>0$），则 $CH=5m$",
          "$\\therefore AC=AH+CH=m+5m=6m$",
          "$\\therefore AH:AC=m:6m=\\dfrac{1}{6}$"
        ],
        "why": "点 $H$ 把 $AC$ 分成 $AH$ 和 $CH$ 两段，算出 $AH:CH=1:5$ 后，把 $1$ 和 $5$ 相加得 $6$ 份，就得到 $AH:AC$。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore AH:AC=m:6m=\\dfrac{1}{6}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把 $CF$ 错当成 $BC=3k$（忘记加 $FB$），算出 $AH:CH=1:3$ 再换算成 $AH:AC=\\dfrac{1}{4}$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "由 $AH:CH=1:5$，点 $H$ 在 $AC$ 上，所以 $AH:AC=1:(1+5)=\\dfrac{1}{6}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$\\dfrac{2}{5}$ 是 $FB:CF$ 的比值，不是 $AH:AC$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{1}{5}$ 是 $AH:CH$ 的值，忘记把 $AH$ 加进分母 $AC=AH+CH$ 中。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 233.84\"><polygon points=\"230.49,49.91 282.11,49.91 243.39,72.26\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"307.92,184.03 49.81,184.03 243.39,72.26\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"230.49,49.91 153.05,184.03 307.92,184.03 385.35,49.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.81\" y1=\"184.03\" x2=\"153.05\" y2=\"184.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"230.49\" y1=\"49.91\" x2=\"307.92\" y2=\"184.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.11\" y1=\"49.91\" x2=\"49.81\" y2=\"184.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.05\" y1=\"184.03\" x2=\"385.35\" y2=\"49.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"251.19,67.76 255.69,75.56 247.89,80.06\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"277,112.47 281.5,120.26 273.7,124.76\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"335.73\" y1=\"54.91\" x2=\"335.73\" y2=\"44.91\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"331.73\" y1=\"54.91\" x2=\"331.73\" y2=\"44.91\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"99.43\" y1=\"179.03\" x2=\"99.43\" y2=\"189.03\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"103.43\" y1=\"179.03\" x2=\"103.43\" y2=\"189.03\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"230.49\" cy=\"49.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.49\" y=\"39.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"153.05\" cy=\"184.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"149.05\" y=\"202.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"307.92\" cy=\"184.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"313.92\" y=\"198.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"385.35\" cy=\"49.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"391.35\" y=\"43.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"282.11\" cy=\"49.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"280.11\" y=\"39.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"49.81\" cy=\"184.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.81\" y=\"196.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"243.39\" cy=\"72.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"258.39\" y=\"84.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"204.68\" cy=\"94.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184.68\" y=\"90.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text></svg>",
        "caption": "连接菱形的对角线 $BD$，构造平行四边形 $BDEF$ 和相似三角形",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $BD$，与 $EF$ 平行，得平行四边形 $BDEF$ 与 $DE=FB$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle AEH$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "$\\triangle CFH$，与 $\\triangle AEH$ 相似"
          }
        ]
      }
    ],
    "check": "换一种办法验：设 $AC$ 与 $BD$ 交于点 $O$。由 $AE\\parallel FB$ 得 $\\triangle AEM\\sim\\triangle BFM$，所以 $AM:BM=AE:FB=1:2$，故 $AM:AB=1:3$。又 $HM\\parallel OB$，得 $\\triangle AHM\\sim\\triangle AOB$，所以 $AH:AO=AM:AB=1:3$。菱形对角线互相平分，$AO=\\dfrac{1}{2}AC$，所以 $AH:AC=\\dfrac{1}{3}\\times\\dfrac{1}{2}=\\dfrac{1}{6}$，结果一致。",
    "pitfalls": [
      "算出 $AH:CH=1:5$ 后直接当成 $AH:AC$，会错选 D。",
      "算 $CF$ 时漏加延长出去的 $FB$，只用 $BC=3k$ 去比，会错选 A。"
    ],
    "summary": "菱形里遇到与对角线垂直的线段，连接另一条对角线就能造出平行线，再结合平行四边形和相似三角形传递比例。"
  },
  "12": {
    "answer": "C",
    "knowledge": [
      {
        "name": "全等三角形的判定（SAS 与 ASA）",
        "content": "两边和它们的夹角分别相等的两个三角形全等（SAS）；两角和它们的夹边分别相等的两个三角形全等（ASA）。正方形里邻边相等、四个角都是 $90^\\circ$，经常用这两条判定全等。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "直角三角形中过直角顶点作斜边的高，分出的小直角三角形与原三角形互相相似，由对应边成比例可得乘积等式。"
      },
      {
        "name": "线段垂直平分线的性质",
        "content": "线段垂直平分线上的点到这条线段两个端点的距离相等。可以用来反证两条线段不相等。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$ 的边长是 $3$",
        "m": "四条边 $AB=BC=CD=DA=3$，四个内角都是 $90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ],
          [
            3,
            "$DA=CD$，$\\angle ADF=\\angle DCE=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$BP=CQ$",
        "m": "在相等的边 $AB$、$BC$ 上各加上相等的 $BP$、$CQ$，得 $AP=BQ$，用来证 $\\triangle ABQ\\cong\\triangle DAP$。",
        "at": [
          [
            1,
            "$\\because BP=CQ$，$AB=BC$，$\\therefore AP=BQ$"
          ]
        ]
      },
      {
        "q": "连接 $AE$",
        "m": "$AE$ 是直角三角形 $ABE$ 的斜边，满足 $AE>AB=AD$，正好用来否定结论②。",
        "at": [
          [
            2,
            "在直角三角形 $ABE$ 中，$\\angle ABE=90^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "其中正确结论的个数",
        "m": "逐一严格检验①②③三个结论，再数出正确的个数。"
      }
    ],
    "idea": "先证 $\\triangle ABQ\\cong\\triangle DAP$ 得等角，推出 $AQ\\perp DP$（判断①）；再在直角三角形 $DAP$ 中由相似得 $OA^2=OD\\cdot OP$，用 $AE>AB=AD$ 说明 $OD\\ne OE$（判断②）；最后证 $\\triangle DAF\\cong\\triangle CDE$，同减去公共部分 $\\triangle DOF$ 的面积（判断③）。",
    "steps": [
      {
        "title": "判断结论①：$AQ\\perp DP$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AB=BC=CD=DA=3$，$\\angle DAB=\\angle ABC=\\angle BCD=\\angle CDA=90^\\circ$（正方形的四条边相等，四个角都是直角）",
          "$\\because$ 点 $P$ 在 $AB$ 的延长线上，点 $Q$ 在 $BC$ 的延长线上",
          "$\\therefore AP=AB+BP$，$BQ=BC+CQ$，$\\angle DAP=\\angle ABQ=90^\\circ$",
          "$\\because BP=CQ$，$AB=BC$，$\\therefore AP=BQ$",
          "在 $\\triangle ABQ$ 和 $\\triangle DAP$ 中，$AB=DA$，$\\angle ABQ=\\angle DAP=90^\\circ$，$BQ=AP$",
          "$\\therefore\\triangle ABQ\\cong\\triangle DAP$（SAS）",
          "$\\therefore\\angle BAQ=\\angle ADP$（全等三角形的对应角相等）",
          "$\\because\\angle DAO+\\angle BAQ=\\angle DAB=90^\\circ$",
          "$\\therefore\\angle DAO+\\angle ADP=90^\\circ$（等量代换）",
          "在 $\\triangle AOD$ 中，$\\angle AOD=180^\\circ-(\\angle DAO+\\angle ADP)=180^\\circ-90^\\circ=90^\\circ$（三角形内角和定理）",
          "$\\therefore AQ\\perp DP$（垂直的定义，图中绿色直角符号），结论①正确"
        ],
        "why": "$AQ$ 和 $DP$ 分别是 $\\triangle ABQ$ 和 $\\triangle DAP$ 的斜边，证出这两个直角三角形全等，就能把一对锐角互余转成 $\\angle AOD=90^\\circ$。"
      },
      {
        "title": "判断结论②：$OA^2=OE\\cdot OP$",
        "work": [
          "$\\because\\angle AOD=90^\\circ$（第 1 步已证），点 $O$ 在线段 $DP$ 上",
          "$\\therefore\\angle POA=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$），$\\therefore\\angle AOD=\\angle POA$",
          "$\\because\\angle OAD+\\angle OAP=\\angle DAB=90^\\circ$，$\\angle OPA+\\angle OAP=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle OAD=\\angle OPA$（同角的余角相等）",
          "$\\therefore\\triangle AOD\\sim\\triangle POA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{OA}{OP}=\\dfrac{OD}{OA}$（相似三角形的对应边成比例）",
          "$\\therefore OA^2=OD\\cdot OP$",
          "假设 $OA^2=OE\\cdot OP$ 成立，由 $OP>0$ 可得 $OE=OD$",
          "又 $\\because AO\\perp DE$（第 1 步已证 $AQ\\perp DP$），$\\therefore AO$ 垂直平分线段 $DE$",
          "$\\therefore AE=AD$（线段垂直平分线上的点到线段两个端点的距离相等）",
          "但在直角三角形 $ABE$ 中，$\\angle ABE=90^\\circ$，点 $E$ 在边 $BC$ 上且不与点 $B$ 重合，$AE$ 是斜边，$AB$ 是直角边",
          "$\\therefore AE>AB$（直角三角形的斜边大于直角边）",
          "$\\because AB=AD$，$\\therefore AE>AD$，与 $AE=AD$ 矛盾",
          "$\\therefore OE\\ne OD$，$OA^2\\ne OE\\cdot OP$，结论②错误"
        ],
        "why": "先算出 $OA^2$ 真正等于 $OD\\cdot OP$，再检验 $OE$ 能不能等于 $OD$；题目专门画出的线段 $AE$ 就是用来导出 $AE>AD$ 这一矛盾的。"
      },
      {
        "title": "判断结论③：$S_{\\triangle AOD}=S_{\\text{四边形}OECF}$",
        "work": [
          "$\\because$ 点 $F$ 在 $AQ$ 上，点 $E$ 在 $DP$ 上，$\\therefore\\angle DAF+\\angle BAQ=90^\\circ$，$\\angle CDE+\\angle ADP=90^\\circ$，且 $\\angle BAQ=\\angle ADP$（第 1 步已证）",
          "$\\therefore\\angle DAF=\\angle CDE$（等角的余角相等）",
          "在 $\\triangle DAF$ 和 $\\triangle CDE$ 中，$\\angle DAF=\\angle CDE$，$DA=CD$，$\\angle ADF=\\angle DCE=90^\\circ$",
          "$\\therefore\\triangle DAF\\cong\\triangle CDE$（ASA）",
          "$\\therefore S_{\\triangle DAF}=S_{\\triangle CDE}$（全等三角形的面积相等）",
          "两边同时减去公共部分 $\\triangle DOF$（图中橙色区域）的面积：",
          "$S_{\\triangle DAF}-S_{\\triangle DOF}=S_{\\triangle CDE}-S_{\\triangle DOF}$",
          "即 $S_{\\triangle AOD}=S_{\\text{四边形}OECF}$（图中红色区域与蓝色区域面积相等），结论③正确",
          "综上，正确的结论是①③，共 $2$ 个"
        ],
        "why": "$\\triangle AOD$ 和四边形 $OECF$ 形状不同、不好直接求面积，各自加上中间的 $\\triangle DOF$ 后正好拼成两个全等的直角三角形 $\\triangle DAF$ 和 $\\triangle CDE$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "综上，正确的结论是①③，共 $2$ 个"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "漏判了正确的结论③（没有发现 $\\triangle DAF\\cong\\triangle CDE$ 同减 $\\triangle DOF$）。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "误把结论②也当成正确，没有看出 $OA^2$ 等于 $OD\\cdot OP$ 而不是 $OE\\cdot OP$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "结论①和③正确，结论②错误，共有 $2$ 个正确结论。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "①和③都可以严格证明成立，正确个数不是 $0$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 384\"><polygon points=\"60,324 143.08,199.38 60,144\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"143.08,199.38 240,264 240,144 180,144\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60,144 143.08,199.38 180,144\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60,324 240,324 240,144 60,144\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"240\" y1=\"324\" x2=\"330\" y2=\"324\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"240\" y1=\"144\" x2=\"240\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60\" y1=\"324\" x2=\"240\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60\" y1=\"144\" x2=\"330\" y2=\"324\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60\" y1=\"324\" x2=\"240\" y2=\"264\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"134.76,193.84 129.21,202.16 137.53,207.71\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"60\" cy=\"324\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44\" y=\"338\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"240\" cy=\"324\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"236\" y=\"342\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"240\" cy=\"144\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248\" y=\"148\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"60\" cy=\"144\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44\" y=\"138\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"330\" cy=\"324\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336\" y=\"338\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"240\" cy=\"54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"246\" y=\"48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"240\" cy=\"264\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248\" y=\"260\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"180\" cy=\"144\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166\" y=\"134\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"143.08\" cy=\"199.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"141.08\" y=\"219.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text></svg>",
        "caption": "垂直关系 $AQ\\perp DP$ 与面积转化：$S_{\\triangle DAF}=S_{\\triangle CDE}$ 同减 $S_{\\triangle DOF}$",
        "legend": [
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "$\\angle AOD=90^\\circ$（结论①）"
          },
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle AOD$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "四边形 $OECF$，与 $\\triangle AOD$ 面积相等（结论③）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "公共部分 $\\triangle DOF$"
          }
        ]
      }
    ],
    "check": "取特殊值 $BP=CQ=1$ 检验结论②：此时 $AP=4$，$AD=3$，由勾股定理得 $DP=5$。在直角三角形 $DAP$ 中，由面积的两种算法得 $OA=\\dfrac{AD\\cdot AP}{DP}=\\dfrac{3\\times4}{5}=\\dfrac{12}{5}$，所以 $OA^2=\\dfrac{144}{25}=5.76$；由 $\\triangle AOD\\sim\\triangle PAD$ 得 $OD=\\dfrac{AD^2}{DP}=\\dfrac{9}{5}$，由 $\\triangle POA\\sim\\triangle PAD$ 得 $OP=\\dfrac{AP^2}{DP}=\\dfrac{16}{5}$。又由 $BE\\parallel AD$ 得 $\\triangle PBE\\sim\\triangle PAD$，所以 $PE=\\dfrac{PB}{PA}\\cdot DP=\\dfrac{1}{4}\\times5=\\dfrac{5}{4}$，于是 $OE=OP-PE=\\dfrac{16}{5}-\\dfrac{5}{4}=\\dfrac{39}{20}$，因此 $OE\\cdot OP=\\dfrac{39}{20}\\times\\dfrac{16}{5}=\\dfrac{156}{25}=6.24\\ne5.76$，确认结论②不成立。",
    "pitfalls": [
      "看到 $OA^2=OE\\cdot OP$ 形式很像直角三角形斜边高推出的结论，没仔细看字母 $E$ 和 $D$ 的区别，会误以为②正确而错选 B。",
      "注意选项顺序是 A. $1$、B. $3$、C. $2$，算出 $2$ 个后切勿习惯性地选 B。"
    ],
    "summary": "正方形中垂直线段多结论判断：先由全等得垂直，再用斜边高相似核对乘积式中的字母，不规则面积相等常通过同减公共三角形转化。"
  },
  "13": {
    "answer": "$-1$",
    "knowledge": [
      {
        "name": "连比设 $k$ 法",
        "content": "遇到 $\\dfrac{a}{m}=\\dfrac{b}{n}=\\dfrac{c}{p}$ 这样的连等比例式，设它们的比值都等于 $k$，得到 $a=mk$、$b=nk$、$c=pk$，把多个未知数统一成一个字母 $k$ 后代入已知等式求解。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{3}=\\frac{b}{5}=\\frac{c}{7}$",
        "m": "三个比相等，设它们都等于 $k$，就能用 $k$ 表示 $a$、$b$、$c$。",
        "at": [
          [
            1,
            "设 $\\dfrac{a}{3}=\\dfrac{b}{5}=\\dfrac{c}{7}=k$"
          ]
        ]
      },
      {
        "q": "$3a+2b-4c=9$",
        "m": "把 $a$、$b$、$c$ 都换成含 $k$ 的式子代入，就能算出 $k$。",
        "at": [
          [
            2,
            "把 $a=3k$，$b=5k$，$c=7k$ 代入 $3a+2b-4c=9$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$a+b-c$ 的值为",
        "m": "把 $a+b-c$ 也用 $k$ 表示，再代入求出的 $k$。"
      }
    ],
    "idea": "设三个比的比值都为 $k$，把 $a$、$b$、$c$ 换成 $3k$、$5k$、$7k$，代入已知等式算出 $k$，再求 $a+b-c$。",
    "steps": [
      {
        "title": "设 $k$ 表示 $a$、$b$、$c$",
        "work": [
          "设 $\\dfrac{a}{3}=\\dfrac{b}{5}=\\dfrac{c}{7}=k$",
          "$\\therefore a=3k$，$b=5k$，$c=7k$（分别乘分母 $3$、$5$、$7$）"
        ],
        "why": "三个未知数变成一个未知数 $k$，就能用一个等式求出 $k$。"
      },
      {
        "title": "代入求 $k$，再求 $a+b-c$",
        "work": [
          "把 $a=3k$，$b=5k$，$c=7k$ 代入 $3a+2b-4c=9$",
          "$3\\times3k+2\\times5k-4\\times7k=9$",
          "$9k+10k-28k=9$",
          "$-9k=9$（合并同类项）",
          "$k=-1$（两边同除以 $-9$）",
          "$\\therefore a+b-c=3k+5k-7k=k=-1$"
        ],
        "why": "先化简 $a+b-c=(3+5-7)k=k$，直接代入 $k=-1$ 比分别算出 $a$、$b$、$c$ 再加减更不容易算错。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore a+b-c=3k+5k-7k=k=-1$"
    ],
    "check": "当 $k=-1$ 时，$a=-3$，$b=-5$，$c=-7$，代入检验：$3\\times(-3)+2\\times(-5)-4\\times(-7)=-9-10+28=9$；$a+b-c=-3+(-5)-(-7)=-1$，正确。",
    "pitfalls": [
      "计算 $9k+10k-28k$ 时漏掉负号，错算成 $9k=9$ 得 $k=1$，会错填 $1$。"
    ],
    "summary": "见到连等比例式就设比值为 $k$，全部换成 $k$ 后代入已知等式求 $k$。"
  },
  "14": {
    "answer": "$2020$",
    "knowledge": [
      {
        "name": "一元二次方程的根与整体代入法",
        "content": "若 $m$ 是方程的一个根，则把 $x=m$ 代入方程后等式一定成立。求含 $m^2$ 的代数式的值时，先从方程中把 $m^2-m$ 当成一个整体求出来，再整体代入，不需要解出 $m$。"
      }
    ],
    "keys": [
      {
        "q": "$m$ 是一元二次方程 $x^2-x-2019=0$ 的一个根",
        "m": "把 $x=m$ 代入方程，就能得到 $m^2-m-2019=0$。",
        "at": [
          [
            1,
            "$\\therefore m^2-m-2019=0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$m^2-m+1$ 的值为",
        "m": "这个式子前面正好有 $m^2-m$，把方程变形得到 $m^2-m$ 的值再整体代入。"
      }
    ],
    "idea": "把 $x=m$ 代入方程得 $m^2-m=2019$，再整体代入 $m^2-m+1$ 计算。",
    "steps": [
      {
        "title": "代入方程并整体求值",
        "work": [
          "$\\because m$ 是一元二次方程 $x^2-x-2019=0$ 的一个根",
          "$\\therefore m^2-m-2019=0$（方程的根使方程左右两边相等）",
          "$\\therefore m^2-m=2019$（移项）",
          "$\\therefore m^2-m+1=2019+1=2020$（整体代入）"
        ],
        "why": "方程 $x^2-x-2019=0$ 的根带有根号，硬算非常麻烦；所求式子与方程前两项完全相同，整体代入一步就出结果。"
      }
    ],
    "end": [
      1,
      "$\\therefore m^2-m+1=2019+1=2020$"
    ],
    "pitfalls": [
      "移项时忘记把 $-2019$ 变号，写成 $m^2-m=-2019$，会错算出 $-2018$。",
      "尝试用求根公式先解出 $m$ 再平方，既费时又容易算错。"
    ],
    "summary": "已知根求二次代数式的值：把根代入原方程，凑出与所求式子相同的二次部分，整体代入。"
  },
  "15": {
    "answer": "$0.95$",
    "knowledge": [
      {
        "name": "用大量重复试验的频率估计概率",
        "content": "在相同条件下进行大量重复试验，随着试验次数不断增大，某个事件发生的频率会逐渐稳定在一个常数附近，这个常数就是该事件概率的估计值。"
      }
    ],
    "keys": [
      {
        "q": "相同的实验条件下",
        "m": "试验条件保持一致，试验次数越多，频率越接近真实概率。",
        "at": [
          [
            1,
            "在相同的实验条件下"
          ]
        ]
      },
      {
        "q": "随着种子数 $n$ 增大到 $856$、$1250$、$2300$，发芽频率依次为 $0.9509$、$0.9496$、$0.9500$",
        "src": "题干表格",
        "m": "看表格右侧试验次数最多的几组数据，发芽频率都紧紧围绕在 $0.95$ 附近。",
        "at": [
          [
            1,
            "发芽频率依次为 $0.9509$、$0.9496$、$0.9500$"
          ]
        ]
      },
      {
        "q": "结果精确到 $0.01$",
        "m": "要保留两位小数，写成 $0.95$。",
        "at": [
          [
            1,
            "精确到 $0.01$ 约为 $0.95$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "发芽的概率约是",
        "m": "找出大量试验后频率稳定在的数值。"
      }
    ],
    "idea": "观察表格中试验次数较大时的发芽频率，找出它们稳定在的数值，再按要求精确到 $0.01$。",
    "steps": [
      {
        "title": "观察频率稳定值并按精度作答",
        "work": [
          "在相同的实验条件下，随着种子数 $n$ 增大到 $856$、$1250$、$2300$，发芽频率依次为 $0.9509$、$0.9496$、$0.9500$",
          "可见发芽频率逐渐稳定在 $0.95$ 附近",
          "$\\therefore$ 估计这种植物种子发芽的概率精确到 $0.01$ 约为 $0.95$"
        ],
        "why": "试验次数越少（如 $n=30$ 时 $0.9333$、$n=130$ 时 $0.9615$），频率波动越大；应重点看 $n$ 最大时的稳定趋势。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 估计这种植物种子发芽的概率精确到 $0.01$ 约为 $0.95$"
    ],
    "pitfalls": [
      "把表格中所有 $8$ 个频率直接求平均数，或者照抄最后一个 $0.9500$ 而没有按要求精确到 $0.01$。"
    ],
    "summary": "看频率表估计概率：看试验次数最大时频率稳定在哪个常数附近，再按题目要求保留小数位数。"
  },
  "16": {
    "answer": "$\\angle D=\\angle B$（答案不唯一，也可填 $\\angle C=\\angle AED$ 或 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 等）",
    "knowledge": [
      {
        "name": "三角形相似的判定（AA 与 SAS）",
        "content": "两角分别相等的两个三角形相似；两边成比例且夹角相等的两个三角形相似。题目已经有一对相等的角时，只需再补一对对应角相等，或补夹这个角的两组对应边成比例。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle DAB=\\angle CAE$",
        "m": "两个角都加上中间的公共部分 $\\angle BAE$，就得到 $\\triangle ABC$ 和 $\\triangle ADE$ 的一对相等内角 $\\angle BAC=\\angle DAE$。",
        "at": [
          [
            1,
            "$\\because\\angle DAB=\\angle CAE$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "使 $\\triangle ABC\\sim\\triangle ADE$",
        "m": "对应顶点已按字母顺序写明：$A$ 对 $A$、$B$ 对 $D$、$C$ 对 $E$，补充条件必须符合这个顺序。"
      }
    ],
    "idea": "先由 $\\angle DAB=\\angle CAE$ 同加 $\\angle BAE$ 推出 $\\angle BAC=\\angle DAE$，再按对应顶点顺序补一组等角或夹角两边成比例。",
    "steps": [
      {
        "title": "先推出一对相等的内角",
        "work": [
          "$\\because\\angle DAB=\\angle CAE$",
          "$\\therefore\\angle DAB+\\angle BAE=\\angle CAE+\\angle BAE$（等式两边同时加 $\\angle BAE$）",
          "即 $\\angle DAE=\\angle BAC$"
        ],
        "why": "$\\angle DAB$ 和 $\\angle CAE$ 都不是两个三角形的内角，各自加上中间的 $\\angle BAE$ 才拼出两个三角形的内角。"
      },
      {
        "title": "按顶点对应顺序补充条件",
        "work": [
          "要使 $\\triangle ABC\\sim\\triangle ADE$，对应顶点为 $A$ 对 $A$、$B$ 对 $D$、$C$ 对 $E$",
          "方法一（两角分别相等）：补充 $\\angle D=\\angle B$（或补充 $\\angle AED=\\angle C$），即可得 $\\triangle ABC\\sim\\triangle ADE$",
          "方法二（两边成比例且夹角相等）：补充 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$（也可写成 $AD\\cdot AC=AB\\cdot AE$），即可得 $\\triangle ABC\\sim\\triangle ADE$"
        ],
        "why": "填空只需写出其中任意一个即可，推荐填 $\\angle D=\\angle B$，书写最简洁也不易写反。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "补充 $\\angle D=\\angle B$"
    ],
    "pitfalls": [
      "不看字母顺序，把对应角错填成 $\\angle D=\\angle C$。",
      "用两边成比例时写成 $\\dfrac{AB}{AD}=\\dfrac{BC}{DE}$，但 $BC$ 与 $DE$ 不是夹 $\\angle BAC$ 和 $\\angle DAE$ 的两边，不能判定相似。"
    ],
    "summary": "开放题补条件证相似：先挖出已有的一对等角，再按目标相似式的字母顺序，优先补另一对对应角相等。"
  },
  "17": {
    "answer": "$13.5$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "标杆和建筑物都垂直于地面，得到两个直角，再加上太阳光线与地面形成的公共角，就能判定两个直角三角形相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "利用相似三角形对应边成比例列方程，把未知的建筑物高度求出来。"
      }
    ],
    "keys": [
      {
        "q": "标杆顶端的影子与建筑物顶端的影子恰好落在地面的同一点 $E$",
        "m": "点 $E$、$C$、$A$ 在同一条直线上，点 $E$、$D$、$B$ 在同一条水平线上，$\\angle E$ 是公共角。",
        "at": [
          [
            1,
            "$\\because\\angle CED=\\angle AEB$（公共角）"
          ]
        ]
      },
      {
        "q": "$CD\\perp EB$，$AB\\perp EB$",
        "src": "题图",
        "m": "题图在点 $D$ 和点 $B$ 处都标有直角符号，给出第二对相等的角。",
        "at": [
          [
            1,
            "$\\because CD\\perp EB$，$AB\\perp EB$"
          ]
        ]
      },
      {
        "q": "标杆 $CD$ 的高为 $1.5$ 米，测得 $DE=2$ 米，$BD=16$ 米",
        "m": "$DE$ 和 $BD$ 在同一条线段 $EB$ 上，整条水平边 $EB=DE+BD=18$ 米，不要错用 $BD=16$ 米作对应边。",
        "at": [
          [
            2,
            "$\\therefore EB=DE+BD=2+16=18$（米）"
          ],
          [
            2,
            "$\\dfrac{1.5}{AB}=\\dfrac{2}{18}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "建筑物的高 $AB$ 为",
        "m": "列出比例式求出 $AB$。"
      }
    ],
    "idea": "先证 $\\triangle ECD\\sim\\triangle EAB$，算出整条边 $EB=DE+BD=18$ 米，再用对应边成比例求 $AB$。",
    "steps": [
      {
        "title": "证明 $\\triangle ECD\\sim\\triangle EAB$",
        "work": [
          "$\\because CD\\perp EB$，$AB\\perp EB$（标杆和建筑物均垂直于地面）",
          "$\\therefore\\angle EDC=\\angle EBA=90^\\circ$（垂直的定义）",
          "又 $\\because\\angle CED=\\angle AEB$（公共角）",
          "$\\therefore\\triangle ECD\\sim\\triangle EAB$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个三角形共用顶点 $E$ 且各有一个直角，立刻满足两角相等相似。"
      },
      {
        "title": "求 $EB$，列比例式求 $AB$",
        "work": [
          "由题图知点 $D$ 在线段 $EB$ 上，$\\therefore EB=DE+BD=2+16=18$（米）",
          "$\\because\\triangle ECD\\sim\\triangle EAB$",
          "$\\therefore\\dfrac{CD}{AB}=\\dfrac{DE}{EB}$（相似三角形的对应边成比例）",
          "$\\dfrac{1.5}{AB}=\\dfrac{2}{18}$（代入 $CD=1.5$，$DE=2$，$EB=18$）",
          "$\\dfrac{1.5}{AB}=\\dfrac{1}{9}$（右边约分）",
          "$AB=1.5\\times9=13.5$（米）（交叉相乘）"
        ],
        "why": "$\\triangle EAB$ 的底边是整条 $EB$ 而不是 $BD$，所以必须先把 $DE$ 和 $BD$ 加起来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$AB=1.5\\times9=13.5$"
    ],
    "pitfalls": [
      "直接把 $BD=16$ 当成 $\\triangle EAB$ 的水平直角边，列成 $\\dfrac{1.5}{AB}=\\dfrac{2}{16}$，会错填 $12$。"
    ],
    "summary": "标杆测高问题：先由垂直和公共角证相似，再把两段地面距离相加得到大三角形的底边，最后列比例式。"
  },
  "18": {
    "answer": "$10$",
    "knowledge": [
      {
        "name": "等腰三角形“三线合一”",
        "content": "等腰三角形顶角的平分线、底边上的中线和底边上的高互相重合。看到等腰三角形又出现顶角平分线时，马上能得到底边的中点。"
      },
      {
        "name": "三角形中位线定理",
        "content": "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。出现两条边的中点连线时用。"
      },
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "若两个三角形的相似比是 $1:2$，则它们的面积比是 $1:4$，剩下的四边形面积就占大三角形面积的 $\\dfrac{3}{4}$。"
      }
    ],
    "keys": [
      {
        "q": "$BD=BA$，$\\angle ABC$ 的平分线 $BE$ 交 $AD$ 于点 $E$",
        "m": "$\\triangle ABD$ 是等腰三角形，$BE$ 是顶角平分线，由三线合一可知点 $E$ 是 $AD$ 的中点。",
        "at": [
          [
            1,
            "$\\because BD=BA$，$BE$ 平分 $\\angle ABD$"
          ]
        ]
      },
      {
        "q": "点 $F$ 是 $AC$ 的中点，连接 $EF$",
        "m": "$E$ 是 $AD$ 中点、$F$ 是 $AC$ 中点，说明 $EF$ 是 $\\triangle ADC$ 的中位线。",
        "at": [
          [
            2,
            "$\\because$ 点 $E$ 是 $AD$ 的中点，点 $F$ 是 $AC$ 的中点"
          ]
        ]
      },
      {
        "q": "四边形 $CDEF$ 和 $\\triangle BDE$ 的面积都为 $3$",
        "m": "由 $S_{\\triangle BDE}=3$ 可求 $S_{\\triangle ABD}$，由 $S_{\\text{四边形}CDEF}=3$ 可求 $S_{\\triangle ADC}$。",
        "at": [
          [
            1,
            "$\\therefore S_{\\triangle ABE}=S_{\\triangle BDE}=3$"
          ],
          [
            2,
            "$\\because S_{\\text{四边形}CDEF}=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle ABC$ 的面积为",
        "m": "把 $\\triangle ABC$ 分成 $\\triangle ABD$ 和 $\\triangle ADC$ 两块，分别算出面积再相加。"
      }
    ],
    "idea": "把 $\\triangle ABC$ 沿 $AD$ 分成 $\\triangle ABD$ 和 $\\triangle ADC$：先用等腰三角形三线合一得出 $E$ 是 $AD$ 中点，算出 $S_{\\triangle ABD}=6$；再用中位线和相似面积比算出 $S_{\\triangle ADC}=4$，最后相加。",
    "steps": [
      {
        "title": "由三线合一求 $S_{\\triangle ABD}$",
        "work": [
          "$\\because BD=BA$，$BE$ 平分 $\\angle ABD$",
          "$\\therefore AE=DE$（等腰三角形顶角的平分线平分底边）",
          "$\\triangle ABE$ 与 $\\triangle BDE$ 的底 $AE=DE$，过点 $B$ 向直线 $AD$ 作的高是同一条线段",
          "$\\therefore S_{\\triangle ABE}=S_{\\triangle BDE}=3$（等底同高的两个三角形面积相等）",
          "$\\therefore S_{\\triangle ABD}=S_{\\triangle ABE}+S_{\\triangle BDE}=3+3=6$"
        ],
        "why": "因为 $E$ 是 $AD$ 的中点，中线 $BE$ 把 $\\triangle ABD$ 分成了面积相等的两半。"
      },
      {
        "title": "由中位线与相似面积比求 $S_{\\triangle ADC}$",
        "work": [
          "$\\because$ 点 $E$ 是 $AD$ 的中点，点 $F$ 是 $AC$ 的中点",
          "$\\therefore EF$ 是 $\\triangle ADC$ 的中位线",
          "$\\therefore EF\\parallel DC$，$EF=\\dfrac{1}{2}DC$（三角形中位线定理）",
          "$\\because EF\\parallel DC$",
          "$\\therefore\\angle AEF=\\angle ADC$，$\\angle AFE=\\angle ACD$（两直线平行，同位角相等）",
          "$\\therefore\\triangle AEF\\sim\\triangle ADC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{S_{\\triangle AEF}}{S_{\\triangle ADC}}=\\left(\\dfrac{EF}{DC}\\right)^2=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$（相似三角形面积的比等于相似比的平方）",
          "$\\therefore S_{\\text{四边形}CDEF}=S_{\\triangle ADC}-S_{\\triangle AEF}=S_{\\triangle ADC}-\\dfrac{1}{4}S_{\\triangle ADC}=\\dfrac{3}{4}S_{\\triangle ADC}$",
          "$\\because S_{\\text{四边形}CDEF}=3$",
          "$\\therefore\\dfrac{3}{4}S_{\\triangle ADC}=3$",
          "$S_{\\triangle ADC}=4$（两边同乘 $\\dfrac{4}{3}$）"
        ],
        "why": "知道四边形 $CDEF$ 占 $\\triangle ADC$ 的 $\\dfrac{3}{4}$，就能反推出整个 $\\triangle ADC$ 的面积。"
      },
      {
        "title": "相加求 $S_{\\triangle ABC}$",
        "work": [
          "$\\therefore S_{\\triangle ABC}=S_{\\triangle ABD}+S_{\\triangle ADC}=6+4=10$"
        ],
        "why": "线段 $AD$ 把 $\\triangle ABC$ 恰好分成不重叠的 $\\triangle ABD$ 和 $\\triangle ADC$ 两部分。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore S_{\\triangle ABC}=S_{\\triangle ABD}+S_{\\triangle ADC}=6+4=10$"
    ],
    "pitfalls": [
      "把相似比 $1:2$ 直接当成面积比，以为 $S_{\\triangle AEF}=\\dfrac{1}{2}S_{\\triangle ADC}$，就会错算出 $S_{\\triangle ADC}=6$、总面积 $12$。",
      "看不出 $E$ 是 $AD$ 的中点，从而找不到中位线 $EF$。"
    ],
    "summary": "等腰三角形顶角平分线出中点，两个中点出中位线，中位线截出的小三角形面积占原三角形的 $\\dfrac{1}{4}$、四边形占 $\\dfrac{3}{4}$。"
  },
  "19": {
    "answer": "（1）$x_1=2$，$x_2=6$；（2）$x_1=-3$，$x_2=-1$；（3）$x_1=\\dfrac{3+\\sqrt{29}}{2}$，$x_2=\\dfrac{3-\\sqrt{29}}{2}$",
    "knowledge": [
      {
        "name": "因式分解法解一元二次方程",
        "content": "若左边能拆成 $(x+p)(x+q)=0$ 或提取公因式化为乘积等于 $0$，则分别令两个因式等于 $0$ 求解。系数简单、能凑出乘积等于常数项且和等于一次项系数时优先用。"
      },
      {
        "name": "公式法解一元二次方程",
        "content": "对于 $ax^2+bx+c=0$（$a\\ne0$），先算 $\\Delta=b^2-4ac$；当 $\\Delta\\ge0$ 时，求根公式为 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。不容易因式分解时用。"
      }
    ],
    "keys": [
      {
        "q": "$x^2-8x+12=0$",
        "m": "$-2$ 和 $-6$ 相乘等于 $12$，相加等于 $-8$，可以直接因式分解。",
        "at": [
          [
            1,
            "$(x-2)(x-6)=0$"
          ]
        ]
      },
      {
        "q": "$(x+3)^2=2x+6$",
        "m": "右边 $2x+6=2(x+3)$ 与左边有公因式 $(x+3)$，移到左边再提公因式，不要直接展开也不要同除以 $(x+3)$。",
        "at": [
          [
            2,
            "$(x+3)^2=2(x+3)$"
          ]
        ]
      },
      {
        "q": "$x^2-3x-5=0$",
        "m": "常数项 $-5$ 无法用整数因式凑出一次项系数 $-3$，改用公式法求解。",
        "at": [
          [
            3,
            "这里 $a=1$，$b=-3$，$c=-5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "解方程",
        "m": "按三道方程各自的特点选用最简便的方法，并把两个根分别标为 $x_1$、$x_2$。"
      }
    ],
    "idea": "第（1）题用十字相乘因式分解，第（2）题提取公因式 $(x+3)$，第（3）题用求根公式。",
    "steps": [
      {
        "title": "（1）因式分解解 $x^2-8x+12=0$",
        "work": [
          "$(x-2)(x-6)=0$（$-2\\times(-6)=12$，$-2+(-6)=-8$）",
          "$x-2=0$ 或 $x-6=0$（若 $A\\cdot B=0$，则 $A=0$ 或 $B=0$）",
          "$\\therefore x_1=2$，$x_2=6$"
        ],
        "why": "二次项系数为 $1$，常数项 $12$ 容易拆成 $(-2)\\times(-6)$ 且和正好为 $-8$，因式分解最快。"
      },
      {
        "title": "（2）移项提公因式解 $(x+3)^2=2x+6$",
        "work": [
          "$(x+3)^2=2(x+3)$（右边提取公因数 $2$）",
          "$(x+3)^2-2(x+3)=0$（移项，使右边为 $0$）",
          "$(x+3)(x+3-2)=0$（提取公因式 $x+3$）",
          "$(x+3)(x+1)=0$（括号内合并常数项）",
          "$x+3=0$ 或 $x+1=0$",
          "$\\therefore x_1=-3$，$x_2=-1$"
        ],
        "why": "右边提出 $2$ 后出现与左边相同的整式 $(x+3)$，移项提公因式既快又不会漏掉 $x=-3$。"
      },
      {
        "title": "（3）公式法解 $x^2-3x-5=0$",
        "work": [
          "这里 $a=1$，$b=-3$，$c=-5$",
          "$\\Delta=b^2-4ac=(-3)^2-4\\times1\\times(-5)=9+20=29>0$",
          "$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}=\\dfrac{-(-3)\\pm\\sqrt{29}}{2\\times1}=\\dfrac{3\\pm\\sqrt{29}}{2}$",
          "$\\therefore x_1=\\dfrac{3+\\sqrt{29}}{2}$，$x_2=\\dfrac{3-\\sqrt{29}}{2}$"
        ],
        "why": "$\\Delta=29$ 不是完全平方数，说明方程没有有理数根，直接套求根公式最稳妥。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore x_1=\\dfrac{3+\\sqrt{29}}{2}$，$x_2=\\dfrac{3-\\sqrt{29}}{2}$"
    ],
    "check": "用根与系数的关系验：（1）$2+6=8$，$2\\times6=12$；（2）$(-3)+(-1)=-4$，$(-3)\\times(-1)=3$，而原方程展开是 $x^2+4x+3=0$；（3）两根之和为 $3$，两根之积为 $\\dfrac{9-29}{4}=-5$，三题全部吻合。",
    "pitfalls": [
      "第（2）题两边直接除以 $(x+3)$，会漏掉根 $x=-3$。",
      "第（3）题代入求根公式时，忘记 $-b=-(-3)=3$，把分子开头的 $3$ 错写成 $-3$。"
    ],
    "summary": "解一元二次方程先观察结构：有公因式先移项提公因式，能凑整数乘积用因式分解，其余用公式法。"
  },
  "20": {
    "answer": "（1）$\\dfrac{1}{2}$；（2）$\\dfrac{2}{3}$",
    "knowledge": [
      {
        "name": "等可能事件的概率公式",
        "content": "如果一次试验有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么事件 $A$ 发生的概率 $P(A)=\\dfrac{m}{n}$。"
      },
      {
        "name": "用列表法求两步试验的概率",
        "content": "试验分两步进行时，用表格列出所有等可能的结果。注意区分“放回”和“不放回”：不放回时，表格主对角线上两次相同的格子要划掉，不算在总结果数内。"
      }
    ],
    "keys": [
      {
        "q": "$4$ 个大小、质地完全相同的乒乓球，球面上分别标有数 $-1$，$2$，$-3$，$4$",
        "m": "每个球被摸到的可能性相同；$4$ 个数里有 $-1$、$-3$ 共 $2$ 个负数。",
        "at": [
          [
            1,
            "共有 $4$ 种等可能的结果，其中是负数的有 $-1$、$-3$，共 $2$ 种"
          ]
        ]
      },
      {
        "q": "不放回",
        "m": "第一次摸出的球不再放回袋中，第二次只能从余下的 $3$ 个球里摸，不可能两次摸到同一个球，总结果数是 $4\\times3=12$ 种，不是 $16$ 种。",
        "at": [
          [
            2,
            "第一次摸出 $1$ 个球后不放回，第二次只能从余下的 $3$ 个球中摸"
          ]
        ]
      },
      {
        "goal": true,
        "q": "摸出的乒乓球球面上的数是负数的概率为",
        "m": "用负数的个数除以球的总个数。"
      },
      {
        "goal": true,
        "q": "两次摸出的乒乓球球面上的数之和是正数的概率",
        "m": "列表写出所有 $12$ 种结果，逐一算出两数之和，数出和大于 $0$ 的种数再除以 $12$。"
      }
    ],
    "idea": "第（1）问直接数负数个数除以 $4$；第（2）问列出 $4\\times4$ 表格并划掉主对角线（不放回），逐格算两数之和，数出和为正数的结果数再除以 $12$。",
    "steps": [
      {
        "title": "（1）求摸出负数的概率",
        "work": [
          "任意摸出 $1$ 个球，共有 $4$ 种等可能的结果，其中是负数的有 $-1$、$-3$，共 $2$ 种",
          "$\\therefore P(\\text{摸出负数})=\\dfrac{2}{4}=\\dfrac{1}{2}$"
        ],
        "why": "$4$ 个球大小、质地完全相同，每个球被摸到的机会相等。"
      },
      {
        "title": "（2）列表求两数之和为正数的概率",
        "work": [
          "第一次摸出 $1$ 个球后不放回，第二次只能从余下的 $3$ 个球中摸，列表见图解",
          "由表格可知，共有 $12$ 种等可能的结果（表格主对角线打“$\\times$”的 $4$ 格因不放回不会出现）",
          "两数之和是正数的结果有 $(-1,2)$、$(-1,4)$、$(2,-1)$、$(2,4)$、$(-3,4)$、$(4,-1)$、$(4,2)$、$(4,-3)$（图中红色填充的 $8$ 格），共 $8$ 种",
          "$\\therefore P(\\text{两数之和是正数})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
        ],
        "why": "列表能把不放回的所有有序组合全部摆出来，并在每个格子里直接算出两数之和，不容易漏数。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore P(\\text{两数之和是正数})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 444 250\"><rect x=\"104\" y=\"54\" width=\"82\" height=\"46\" fill=\"#1f2937\" fill-opacity=\"0.12\"/><rect x=\"186\" y=\"54\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"350\" y=\"54\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"104\" y=\"100\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"186\" y=\"100\" width=\"82\" height=\"46\" fill=\"#1f2937\" fill-opacity=\"0.12\"/><rect x=\"350\" y=\"100\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"268\" y=\"146\" width=\"82\" height=\"46\" fill=\"#1f2937\" fill-opacity=\"0.12\"/><rect x=\"350\" y=\"146\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"104\" y=\"192\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"186\" y=\"192\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"268\" y=\"192\" width=\"82\" height=\"46\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"350\" y=\"192\" width=\"82\" height=\"46\" fill=\"#1f2937\" fill-opacity=\"0.12\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"104\" y1=\"12\" x2=\"104\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"12\" x2=\"186\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"268\" y1=\"12\" x2=\"268\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"350\" y1=\"12\" x2=\"350\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"432\" y1=\"12\" x2=\"432\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"432\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"54\" x2=\"432\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"100\" x2=\"432\" y2=\"100\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"146\" x2=\"432\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"192\" x2=\"432\" y2=\"192\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"238\" x2=\"432\" y2=\"238\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"104\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"98\" y=\"28\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"18\" y=\"48\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\">第一次</text><text x=\"145\" y=\"38\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−1</text><text x=\"58\" y=\"82\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−1</text><text x=\"227\" y=\"38\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><text x=\"58\" y=\"128\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><text x=\"309\" y=\"38\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−3</text><text x=\"58\" y=\"174\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">−3</text><text x=\"391\" y=\"38\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">4</text><text x=\"58\" y=\"220\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">4</text><text x=\"145\" y=\"82\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">×</text><text x=\"227\" y=\"73\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(−1, 2)</text><text x=\"227\" y=\"91\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 1</text><text x=\"309\" y=\"73\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(−1, −3)</text><text x=\"309\" y=\"91\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1f2937\">和 = −4</text><text x=\"391\" y=\"73\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(−1, 4)</text><text x=\"391\" y=\"91\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 3</text><text x=\"145\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(2, −1)</text><text x=\"145\" y=\"137\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 1</text><text x=\"227\" y=\"128\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">×</text><text x=\"309\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(2, −3)</text><text x=\"309\" y=\"137\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1f2937\">和 = −1</text><text x=\"391\" y=\"119\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(2, 4)</text><text x=\"391\" y=\"137\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 6</text><text x=\"145\" y=\"165\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(−3, −1)</text><text x=\"145\" y=\"183\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1f2937\">和 = −4</text><text x=\"227\" y=\"165\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(−3, 2)</text><text x=\"227\" y=\"183\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#1f2937\">和 = −1</text><text x=\"309\" y=\"174\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">×</text><text x=\"391\" y=\"165\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(−3, 4)</text><text x=\"391\" y=\"183\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 1</text><text x=\"145\" y=\"211\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(4, −1)</text><text x=\"145\" y=\"229\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 3</text><text x=\"227\" y=\"211\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(4, 2)</text><text x=\"227\" y=\"229\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 6</text><text x=\"309\" y=\"211\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(4, −3)</text><text x=\"309\" y=\"229\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"middle\" fill=\"#e11d48\">和 = 1</text><text x=\"391\" y=\"220\" font-family=\"sans-serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">×</text></svg>",
        "caption": "第（2）问不放回摸两次的列表（“$\\times$”表示不放回不能重复摸同一球）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两数之和为正数的 $8$ 种结果"
          }
        ]
      }
    ],
    "check": "反面检验：两数之和不是正数（即小于或等于 $0$）的结果只有 $(-1,-3)$ 和为 $-4$、$(2,-3)$ 和为 $-1$、$(-3,-1)$ 和为 $-4$、$(-3,2)$ 和为 $-1$，共 $4$ 种；$8+4=12$ 种，且 $1-\\dfrac{4}{12}=\\dfrac{2}{3}$，正确。",
    "pitfalls": [
      "没看清“不放回”，把主对角线的 $(-1,-1)$、$(2,2)$、$(-3,-3)$、$(4,4)$ 也算进去，会错算成 $\\dfrac{10}{16}=\\dfrac{5}{8}$。",
      "没有考虑抽取的先后顺序，只算 $6$ 种组合时把分子漏除以 $2$ 或配错，列表按有序数对来数最不容易出错。"
    ],
    "summary": "两步概率题先圈出“放回”还是“不放回”，不放回在表格中把对角线划掉，再数满足条件的格子数除以总格子数。"
  },
  "21": {
    "answer": "$1$ 米",
    "knowledge": [
      {
        "name": "平移转化求矩形面积",
        "content": "矩形内修建互相垂直的等宽道路时，把道路分别平移到矩形的一组邻边上，道路的总面积不变，剩余绿化部分恰好拼成一个完整的矩形，可以直接用“长 $\\times$ 宽”表示绿化面积。"
      },
      {
        "name": "一元二次方程实际问题的检验",
        "content": "解出未知数后，必须结合实际尺寸范围（路宽应大于 $0$ 且小于矩形的宽）检验，舍去不合题意的解。"
      }
    ],
    "keys": [
      {
        "q": "长 $15$ 米、宽 $10$ 米的矩形空地",
        "m": "平移道路后，绿化矩形的长是 $(15-x)$ 米、宽是 $(10-x)$ 米，且路宽 $x$ 必须满足 $0<x<10$。",
        "at": [
          [
            1,
            "剩余绿化部分拼成一个长为 $(15-x)$ 米、宽为 $(10-x)$ 米的矩形"
          ],
          [
            3,
            "$\\because$ 矩形空地的宽为 $10$ 米，路宽须满足 $0<x<10$"
          ]
        ]
      },
      {
        "q": "两条同样宽的相互垂直的道路",
        "m": "两条路宽都是 $x$ 米，分别沿长和宽的方向平移到矩形的右边和底边，不改变面积。",
        "at": [
          [
            1,
            "设修建的路宽为 $x$ 米"
          ]
        ]
      },
      {
        "q": "绿化面积为 $126$ 平方米",
        "m": "这是列方程的等量关系：绿化矩形的长 $\\times$ 宽 $=126$。",
        "at": [
          [
            2,
            "$(15-x)(10-x)=126$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "修建的路宽应是多少米",
        "m": "求出符合实际范围的 $x$ 并写出“答”。"
      }
    ],
    "idea": "设路宽为 $x$ 米，把两条道路平移到空地的右边和底边，把剩余绿化部分拼成一个长 $(15-x)$ 米、宽 $(10-x)$ 米的矩形，再根据面积为 $126$ 平方米列方程求解并检验。",
    "steps": [
      {
        "title": "设未知数，平移道路转化绿化面积",
        "work": [
          "设修建的路宽为 $x$ 米（$0<x<10$）",
          "把两条道路分别平移到矩形空地的右边和底边（图中红色区域）",
          "剩余绿化部分拼成一个长为 $(15-x)$ 米、宽为 $(10-x)$ 米的矩形（图中绿色区域）"
        ],
        "why": "直接用大矩形减去两条道路的面积时容易重复减去十字交叉处的小正方形，把道路平移到边缘就能一次写出拼合后的绿化矩形面积。"
      },
      {
        "title": "列方程并求解",
        "work": [
          "根据“绿化矩形的长 $\\times$ 宽 $=$ 绿化面积”列方程：",
          "$(15-x)(10-x)=126$",
          "$150-15x-10x+x^2=126$（多项式相乘展开）",
          "$x^2-25x+150-126=0$（移项）",
          "$x^2-25x+24=0$（合并同类项）",
          "$(x-1)(x-24)=0$（因式分解）",
          "$x-1=0$ 或 $x-24=0$",
          "解得 $x_1=1$，$x_2=24$"
        ],
        "why": "整理成一般式后常数项 $24=1\\times24$ 且 $-1+(-24)=-25$，因式分解最简便。"
      },
      {
        "title": "检验并作答",
        "work": [
          "$\\because$ 矩形空地的宽为 $10$ 米，路宽须满足 $0<x<10$",
          "$\\therefore x=24$ 不合题意，舍去；$x=1$ 符合题意",
          "答：修建的路宽应是 $1$ 米"
        ],
        "why": "解应用题一定要检查两个解是否都在实际允许的范围内。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "答：修建的路宽应是 $1$ 米"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 312.3\"><polygon points=\"64.71,239.47 349.2,239.47 349.2,56.58 64.71,56.58\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"64.71,259.79 369.52,259.79 369.52,56.58 349.2,56.58 349.2,239.47 64.71,239.47\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"64.71,259.79 369.52,259.79 369.52,56.58 64.71,56.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"349.2\" y1=\"259.79\" x2=\"349.2\" y2=\"56.58\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.71\" y1=\"239.47\" x2=\"369.52\" y2=\"239.47\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"207.0\" y=\"153.0\" font-family=\"sans-serif\" font-size=\"15\" fill=\"#16a34a\" text-anchor=\"middle\">绿化区域（126 m²）</text><text x=\"207.0\" y=\"46.6\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"middle\">15 − <tspan font-style=\"italic\">x</tspan></text><text x=\"359.4\" y=\"46.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">x</text><text x=\"54.7\" y=\"153.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#16a34a\" text-anchor=\"end\">10 − <tspan font-style=\"italic\">x</tspan></text><text x=\"54.7\" y=\"254.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"end\">x</text><text x=\"217.1\" y=\"279.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">15</text><text x=\"383.5\" y=\"163.2\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">10</text></svg>",
        "caption": "将两条相互垂直的道路平移至空地边缘",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "平移后的两条道路（宽均为 $x$ 米，红色虚线为分界线）"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "拼成的矩形绿化区域，长 $(15-x)$ 米，宽 $(10-x)$ 米"
          }
        ]
      }
    ],
    "check": "直接按原图验证：空地总面积 $15\\times10=150$（平方米），横向道路面积 $15\\times1=15$（平方米），纵向道路面积 $10\\times1=10$（平方米），交叉重叠部分面积 $1\\times1=1$（平方米），所以绿化面积为 $150-15-10+1=126$（平方米），符合题意。",
    "pitfalls": [
      "不平移道路，列成 $15\\times10-15x-10x=126$，忘记把重复减去的交叉口 $x^2$ 加回来。",
      "解出 $x_1=1$、$x_2=24$ 后忘记舍去大于宽 $10$ 米的 $x=24$。"
    ],
    "summary": "矩形内修十字路求路宽：把路平移到邻边，剩余面积就是 $(a-x)(b-x)$，解完一定要检验是否小于矩形的宽。"
  },
  "22": {
    "answer": "（1）证明见解析；（2）$\\dfrac{3}{2}$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "平行于三角形一边的直线截其他两边，由同位角相等可立刻判定截得的小三角形与原三角形相似。"
      },
      {
        "name": "相似三角形对应高的比等于相似比",
        "content": "两个三角形相似时，对应边上的高之比等于对应边之比。三角形内接矩形求边长时，用高与底边的比例建立方程。"
      }
    ],
    "keys": [
      {
        "q": "矩形 $EFGH$ 内接于 $\\triangle ABC$，且边 $FG$ 落在 $BC$ 上",
        "m": "矩形的对边平行，所以 $EH\\parallel BC$；四个角都是直角，可构造矩形 $EFDM$ 得 $MD=EF$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $EFGH$ 是矩形"
          ],
          [
            2,
            "$\\because$ 四边形 $EFGH$ 是矩形"
          ]
        ]
      },
      {
        "q": "$AD\\perp BC$，$BC=3$，$AD=2$",
        "m": "$AD=2$ 是 $\\triangle ABC$ 中 $BC$ 边上的高，$AD$ 减去 $MD$ 就是 $\\triangle AEH$ 中 $EH$ 边上的高 $AM$。",
        "at": [
          [
            2,
            "$\\because AD\\perp BC$"
          ],
          [
            3,
            "$AM=AD-MD=2-2x$"
          ]
        ]
      },
      {
        "q": "$EF=\\frac{2}{3}EH$",
        "m": "设 $EF=2x$、$EH=3x$，可以避免在比例式里出现分数嵌套，计算更简便。",
        "at": [
          [
            3,
            "设 $EF=2x$（$x>0$），则 $EH=3x$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\triangle AEH\\sim\\triangle ABC$",
        "m": "由 $EH\\parallel BC$ 找两对相等的同位角。"
      },
      {
        "goal": true,
        "q": "求矩形 $EFGH$ 的面积",
        "m": "先利用相似三角形对应高的比求出 $x$，算出 $EF$ 和 $EH$ 再相乘。"
      }
    ],
    "idea": "第（1）问由矩形对边平行得 $EH\\parallel BC$，用同位角相等证相似；第（2）问设 $AD$ 交 $EH$ 于点 $M$，证明 $AM\\perp EH$ 且 $MD=EF$，设 $EF=2x$、$EH=3x$，用“对应高的比等于相似比”列方程求 $x$，再算面积。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle AEH\\sim\\triangle ABC$",
        "work": [
          "$\\because$ 四边形 $EFGH$ 是矩形",
          "$\\therefore EH\\parallel FG$（矩形的对边平行）",
          "$\\because$ 边 $FG$ 落在 $BC$ 上，$\\therefore EH\\parallel BC$",
          "$\\therefore\\angle AEH=\\angle B$，$\\angle AHE=\\angle C$（两直线平行，同位角相等）",
          "$\\therefore\\triangle AEH\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "矩形上下对边平行，直接产生与底边 $BC$ 平行的线段 $EH$，同位角相等即可证相似。"
      },
      {
        "title": "（2）标出交点 $M$，证明 $AM\\perp EH$ 且 $MD=EF$",
        "work": [
          "设 $AD$ 与 $EH$ 交于点 $M$（图中红色点 $M$）",
          "$\\because AD\\perp BC$，$\\therefore\\angle ADB=90^\\circ$，即 $\\angle MDF=90^\\circ$（垂直的定义）",
          "$\\because EH\\parallel BC$",
          "$\\therefore\\angle EMD+\\angle MDF=180^\\circ$（两直线平行，同旁内角互补）",
          "$\\therefore\\angle EMD=180^\\circ-90^\\circ=90^\\circ$",
          "$\\therefore\\angle AME=180^\\circ-\\angle EMD=90^\\circ$（平角是 $180^\\circ$），即 $AM\\perp EH$",
          "$\\because$ 四边形 $EFGH$ 是矩形，$\\therefore\\angle EFG=90^\\circ$，即 $\\angle EFD=90^\\circ$（矩形的四个角都是直角）",
          "$\\because\\angle EFD=\\angle MDF=\\angle EMD=90^\\circ$",
          "$\\therefore$ 四边形 $EFDM$（图中蓝色区域）是矩形（有三个角是直角的四边形是矩形）",
          "$\\therefore MD=EF$（矩形的对边相等）"
        ],
        "why": "要把矩形的高 $EF$ 和大三角形的高 $AD$ 放到同一条直线 $AD$ 上相减，必须先说明 $MD=EF$ 且 $AM$ 是 $\\triangle AEH$ 的高。"
      },
      {
        "title": "（2）列比例式求矩形的长、宽与面积",
        "work": [
          "$\\because EF=\\dfrac{2}{3}EH$，设 $EF=2x$（$x>0$），则 $EH=3x$",
          "$\\therefore MD=EF=2x$，$AM=AD-MD=2-2x$",
          "$\\because\\triangle AEH\\sim\\triangle ABC$（第（1）问已证），$AM\\perp EH$，$AD\\perp BC$",
          "$\\therefore\\dfrac{AM}{AD}=\\dfrac{EH}{BC}$（相似三角形对应高的比等于相似比）",
          "$\\dfrac{2-2x}{2}=\\dfrac{3x}{3}$（代入 $AM=2-2x$，$AD=2$，$EH=3x$，$BC=3$）",
          "$1-x=x$（左右两边分别约分）",
          "$2x=1$（移项、合并）",
          "$x=\\dfrac{1}{2}$（两边同除以 $2$）",
          "$\\therefore EF=2x=1$，$EH=3x=\\dfrac{3}{2}$",
          "$\\therefore S_{\\text{矩形}EFGH}=EF\\cdot EH=1\\times\\dfrac{3}{2}=\\dfrac{3}{2}$"
        ],
        "why": "设 $EF=2x$、$EH=3x$ 后，代入比例式刚好和分母 $2$、$3$ 约分，一下子就能解出 $x$。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore S_{\\text{矩形}EFGH}=EF\\cdot EH=1\\times\\dfrac{3}{2}=\\dfrac{3}{2}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 303.78\"><polygon points=\"171.14,55.68 113.41,151.89 257.73,151.89\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"113.41,151.89 113.41,248.11 171.14,248.11 171.14,151.89\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"171.14,55.68 55.68,248.11 344.32,248.11\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"113.41,151.89 113.41,248.11 257.73,248.11 257.73,151.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"171.14\" y1=\"55.68\" x2=\"171.14\" y2=\"248.11\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"171.14,239.11 180.14,239.11 180.14,248.11\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"171.14,142.89 180.14,142.89 180.14,151.89\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"171.14\" cy=\"151.89\" r=\"3\" fill=\"#e11d48\"/><text x=\"152.14\" y=\"143.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"171.14\" cy=\"55.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166.14\" y=\"45.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.68\" cy=\"248.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.68\" y=\"260.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"344.32\" cy=\"248.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"350.32\" y=\"260.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"171.14\" cy=\"248.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166.14\" y=\"266.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"113.41\" cy=\"151.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"95.41\" y=\"149.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"113.41\" cy=\"248.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"108.41\" y=\"266.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"257.73\" cy=\"248.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"252.73\" y=\"266.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"257.73\" cy=\"151.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.73\" y=\"149.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text></svg>",
        "caption": "标出 $AD$ 与 $EH$ 的交点 $M$，得到 $\\triangle AEH$ 的高 $AM$ 与矩形 $EFDM$",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AEH$，与 $\\triangle ABC$ 相似，高为 $AM$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "矩形 $EFDM$，得 $MD=EF$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "交点 $M$ 与直角符号（$AM\\perp EH$）"
          }
        ]
      }
    ],
    "check": "回代检查：$EF=1$，$EH=\\dfrac{3}{2}$，满足 $EF=\\dfrac{2}{3}EH$；$AM=2-1=1$，$\\dfrac{AM}{AD}=\\dfrac{1}{2}$，$\\dfrac{EH}{BC}=\\dfrac{3/2}{3}=\\dfrac{1}{2}$，两个比相等，正确。",
    "pitfalls": [
      "把比例式写错成 $\\dfrac{EF}{AD}=\\dfrac{EH}{BC}$，忘记 $\\triangle AEH$ 的高是 $AM=AD-EF$ 而不是 $EF$。",
      "求出 $x=\\dfrac{1}{2}$ 后忘记算出 $EF=2x$、$EH=3x$ 再相乘，把 $x$ 或边长当成面积。"
    ],
    "summary": "三角形内接矩形求边长：由相似三角形“对应高的比等于对应边的比”，把矩形的宽用大高减去小高表示，列方程求解。"
  },
  "23": {
    "answer": "（1）$(600-10x)$；（2）售价应定为 $50$ 元，这时应进台灯 $500$ 个",
    "knowledge": [
      {
        "name": "销售利润的数量关系",
        "content": "单个商品利润 $=$ 售价 $-$ 进货价；总利润 $=$ 单个利润 $\\times$ 销售量。涨价 $x$ 元时，单个利润增加 $x$ 元，销售量按规律减少，相乘得到利润方程。"
      }
    ],
    "keys": [
      {
        "q": "进货价为 $30$ 元的台灯以 $40$ 元售出，平均每月能售出 $600$ 个",
        "m": "原来每个台灯赚 $40-30=10$ 元，涨价 $x$ 元后每个赚 $(10+x)$ 元。",
        "at": [
          [
            2,
            "原来每个台灯的利润是 $40-30=10$（元），售价上涨 $x$ 元后，每个台灯的利润为 $(10+x)$ 元"
          ]
        ]
      },
      {
        "q": "售价每上涨 $1$ 元，其销售量就将减少 $10$ 个",
        "m": "上涨 $x$ 元就减少 $10x$ 个，月销售量变为 $(600-10x)$ 个。",
        "at": [
          [
            1,
            "售价上涨 $x$ 元，销售量减少 $10x$ 个"
          ]
        ]
      },
      {
        "q": "$x\\ (0<x<20)$ 元",
        "m": "解出两个 $x$ 后必须用 $0<x<20$ 筛选，超过范围的解要舍去。",
        "at": [
          [
            3,
            "$\\because$ 题目限定 $0<x<20$"
          ]
        ]
      },
      {
        "q": "平均每月 $10000$ 元的销售利润",
        "m": "列方程的等量关系：单个利润 $\\times$ 月销售量 $=10000$。",
        "at": [
          [
            2,
            "$(10+x)(600-10x)=10000$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "这种台灯的售价应定为多少元？这时应进台灯多少个",
        "m": "题目有两问：求出涨价 $x$ 后，既要算定价 $40+x$，又要算进货个数 $600-10x$。"
      }
    ],
    "idea": "第（1）问用原销量减去减少的销量；第（2）问用“单个利润 $\\times$ 月销售量 $=10000$”列方程求出 $x$，用 $0<x<20$ 取舍，再算售价和进货个数。",
    "steps": [
      {
        "title": "（1）表示涨价后的月销售量",
        "work": [
          "售价上涨 $x$ 元，销售量减少 $10x$ 个",
          "$\\therefore$ 平均每月可售出 $(600-10x)$ 个台灯"
        ],
        "why": "每涨 $1$ 元少售 $10$ 个，涨 $x$ 元就是少售 $x$ 个 $10$。"
      },
      {
        "title": "（2）列利润方程并求解",
        "work": [
          "原来每个台灯的利润是 $40-30=10$（元），售价上涨 $x$ 元后，每个台灯的利润为 $(10+x)$ 元",
          "根据“单个利润 $\\times$ 月销售量 $=$ 月销售利润”列方程：",
          "$(10+x)(600-10x)=10000$",
          "$6000-100x+600x-10x^2=10000$（多项式相乘展开）",
          "$-10x^2+500x+6000=10000$（合并同类项）",
          "$-10x^2+500x-4000=0$（移项、合并）",
          "$x^2-50x+400=0$（两边同除以 $-10$）",
          "$(x-10)(x-40)=0$（因式分解）",
          "$x-10=0$ 或 $x-40=0$",
          "解得 $x_1=10$，$x_2=40$"
        ],
        "why": "两边同除以 $-10$ 可以把二次项系数化为 $1$ 且数字变小，方便因式分解。"
      },
      {
        "title": "（2）按范围取舍，求售价和进货量",
        "work": [
          "$\\because$ 题目限定 $0<x<20$",
          "$\\therefore x=40$ 不合题意，舍去；取 $x=10$",
          "售价为 $40+10=50$（元）",
          "应进台灯 $600-10\\times10=500$（个）",
          "答：这种台灯的售价应定为 $50$ 元，这时应进台灯 $500$ 个"
        ],
        "why": "$x$ 是涨价的金额，不是售价本身，还要加上原来的 $40$ 元才是定价；月销售量就是应进台灯个数。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "答：这种台灯的售价应定为 $50$ 元，这时应进台灯 $500$ 个"
    ],
    "check": "代入题意验：售价 $50$ 元（在 $40$～$60$ 元内），每个赚 $50-30=20$（元），售出 $500$ 个，总利润 $20\\times500=10000$（元），正确。",
    "pitfalls": [
      "把 $x=10$ 直接当成售价写答，忘记加原来的 $40$ 元。",
      "漏看条件 $0<x<20$，把 $x=40$（定价 $80$ 元）也保留为答案。"
    ],
    "summary": "销售利润应用题：写清“单件利润”和“销售量”再相乘列方程，解出涨价金额后别忘按售价范围取舍，并还原出实际售价和数量。"
  },
  "24": {
    "answer": "（1）$2t$，$(5-t)$；（2）$t=2$ 或 $t=3$；（3）$t=\\dfrac{5}{2}$ 或 $t=1$",
    "knowledge": [
      {
        "name": "割补法求四边形面积",
        "content": "坐标系中不规则四边形 $PABQ$ 可以看成大直角三角形 $AOB$ 减去小直角三角形 $POQ$，两个直角三角形的两条直角边都在坐标轴上，面积最容易算。"
      },
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "两个直角三角形已经有一对直角相等，只要两条直角边对应成比例就相似。题目用文字说“与……相似”而没有用符号“$\\sim$”固定对应顺序时，必须把直角边的两种对应关系都算一遍。"
      }
    ],
    "keys": [
      {
        "q": "$OA=10\\text{cm}$，$OB=5\\text{cm}$",
        "m": "大直角三角形 $AOB$ 的两条直角边分别是 $10$ cm 和 $5$ cm，面积是 $25\\ \\text{cm}^2$。",
        "at": [
          [
            1,
            "$\\therefore OQ=OB-BQ=(5-t)$"
          ],
          [
            2,
            "$S_{\\triangle AOB}=\\dfrac{1}{2}\\times OA\\times OB=\\dfrac{1}{2}\\times10\\times5=25$"
          ]
        ]
      },
      {
        "q": "点 $P$ 从点 $O$ 开始沿 $OA$ 边向点 $A$ 以 $2\\text{cm/s}$ 的速度移动；点 $Q$ 从点 $B$ 开始沿 $BO$ 边向点 $O$ 以 $1\\text{cm/s}$ 的速度移动",
        "m": "$P$ 从 $O$ 出发，所以 $PO=2t$；$Q$ 从 $B$ 出发走向 $O$，所以走过的路程 $BQ=t$，剩下的 $OQ=5-t$。",
        "at": [
          [
            1,
            "点 $P$ 从 $O$ 出发，速度为 $2\\text{cm/s}$"
          ],
          [
            1,
            "点 $Q$ 从 $B$ 出发向 $O$ 移动，速度为 $1\\text{cm/s}$"
          ]
        ]
      },
      {
        "q": "$0\\le t\\le 5$",
        "m": "解出 $t$ 后要检查在这个范围内；第（3）问要构成 $\\triangle POQ$，还需 $0<t<5$。",
        "at": [
          [
            2,
            "$2$ 和 $3$ 都满足 $0\\le t\\le 5$"
          ],
          [
            3,
            "要构成 $\\triangle POQ$ 需 $0<t<5$"
          ]
        ]
      },
      {
        "q": "四边形 $PABQ$ 的面积为 $19\\text{cm}^2$",
        "m": "用 $S_{\\triangle AOB}-S_{\\triangle POQ}=19$ 列方程，比直接把四边形拆开算简单得多。",
        "at": [
          [
            2,
            "$S_{\\text{四边形}PABQ}=S_{\\triangle AOB}-S_{\\triangle POQ}=25-t(5-t)$"
          ]
        ]
      },
      {
        "q": "$\\triangle POQ$ 与 $\\triangle AOB$ 相似",
        "m": "文字表述没有固定对应顶点，直角 $\\angle POQ$ 对直角 $\\angle AOB$，另外两组直角边有两种对应方式，要分类讨论。",
        "at": [
          [
            3,
            "题目未固定对应顶点，分两种对应关系讨论"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出 $t$ 的值",
        "m": "第（2）（3）问都要把符合范围的所有 $t$ 值找全。"
      }
    ],
    "idea": "第（1）问由路程 $=$ 速度 $\\times$ 时间表示 $PO$ 和 $OQ$；第（2）问用 $S_{\\triangle AOB}-S_{\\triangle POQ}=19$ 列方程；第（3）问抓住共用直角 $\\angle O=90^\\circ$，按两条直角边的两种对应关系分类列比例式。",
    "steps": [
      {
        "title": "（1）用含 $t$ 的代数式表示 $PO$ 和 $OQ$",
        "work": [
          "点 $P$ 从 $O$ 出发，速度为 $2\\text{cm/s}$，运动 $t\\text{s}$ 后，$PO=2t$（cm）",
          "点 $Q$ 从 $B$ 出发向 $O$ 移动，速度为 $1\\text{cm/s}$，运动 $t\\text{s}$ 后，$BQ=t$（cm）",
          "$\\therefore OQ=OB-BQ=(5-t)$（cm）"
        ],
        "why": "点 $Q$ 不是从原点出发，而是从点 $B$ 向点 $O$ 移动，所以 $OQ$ 要用总长 $OB$ 减去走过的 $BQ$。"
      },
      {
        "title": "（2）用割补法列面积方程求 $t$",
        "work": [
          "$\\because OA$ 在 $x$ 轴上，$OB$ 在 $y$ 轴上，$\\therefore\\angle AOB=90^\\circ$",
          "$S_{\\triangle AOB}=\\dfrac{1}{2}\\times OA\\times OB=\\dfrac{1}{2}\\times10\\times5=25$（$\\text{cm}^2$）",
          "$S_{\\triangle POQ}=\\dfrac{1}{2}\\times PO\\times OQ=\\dfrac{1}{2}\\times2t(5-t)=t(5-t)$（$\\text{cm}^2$）",
          "$S_{\\text{四边形}PABQ}=S_{\\triangle AOB}-S_{\\triangle POQ}=25-t(5-t)$",
          "令 $25-t(5-t)=19$",
          "$25-5t+t^2=19$（去括号）",
          "$t^2-5t+6=0$（移项、合并）",
          "$(t-2)(t-3)=0$（因式分解）",
          "解得 $t_1=2$，$t_2=3$",
          "$2$ 和 $3$ 都满足 $0\\le t\\le 5$",
          "$\\therefore$ 当 $t=2$ 或 $t=3$ 时，四边形 $PABQ$ 的面积为 $19\\text{cm}^2$"
        ],
        "why": "四边形 $PABQ$ 的四条边都不平行，用大直角三角形减去小直角三角形能直接把面积写成含 $t$ 的式子。"
      },
      {
        "title": "（3）分两种对应关系求相似时的 $t$",
        "work": [
          "要构成 $\\triangle POQ$ 需 $0<t<5$，且 $\\angle POQ=\\angle AOB=90^\\circ$",
          "题目未固定对应顶点，分两种对应关系讨论：",
          "① 当 $\\triangle POQ\\sim\\triangle AOB$ 时（第一幅图中红色虚线），$\\dfrac{PO}{AO}=\\dfrac{OQ}{BO}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{10}=\\dfrac{5-t}{5}$（代入 $PO=2t$，$AO=10$，$OQ=5-t$，$BO=5$）",
          "$2t=2(5-t)$（两边同乘 $10$）",
          "$2t=10-2t$（去括号）",
          "$4t=10$（移项、合并）",
          "$t=\\dfrac{5}{2}$（符合 $0<t<5$）",
          "② 当 $\\triangle POQ\\sim\\triangle BOA$ 时（第二幅图中蓝色虚线），$\\dfrac{PO}{BO}=\\dfrac{OQ}{AO}$（相似三角形的对应边成比例）",
          "$\\dfrac{2t}{5}=\\dfrac{5-t}{10}$（代入各边长）",
          "$4t=5-t$（两边同乘 $10$）",
          "$5t=5$（移项、合并）",
          "$t=1$（符合 $0<t<5$）",
          "$\\therefore$ 当 $\\triangle POQ$ 与 $\\triangle AOB$ 相似时，$t=\\dfrac{5}{2}$ 或 $t=1$"
        ],
        "why": "两个直角三角形夹角都是 $90^\\circ$，$PO$ 既可以对应 $AO$，也可以对应 $BO$，两种情况都要列式求解。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore$ 当 $\\triangle POQ$ 与 $\\triangle AOB$ 相似时，$t=\\dfrac{5}{2}$ 或 $t=1$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 245.24\"><polygon points=\"96.14,186.17 228.54,186.17 96.14,119.97\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"186.17\" x2=\"398\" y2=\"186.17\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"96.14\" y1=\"223.24\" x2=\"96.14\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,186.17 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M96.14,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"360.93\" y1=\"186.17\" x2=\"96.14\" y2=\"53.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.54\" y1=\"186.17\" x2=\"96.14\" y2=\"119.97\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"104.14\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"96.14\" cy=\"186.17\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"80.14\" y=\"202.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"360.93\" cy=\"186.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336.93\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"348.93\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(10, 0)</text><circle cx=\"96.14\" cy=\"53.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.14\" y=\"57.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"56.14\" y=\"57.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(0, 5)</text><circle cx=\"228.54\" cy=\"186.17\" r=\"3\" fill=\"#e11d48\"/><text x=\"208.54\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"220.54\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(5, 0)</text><circle cx=\"96.14\" cy=\"119.97\" r=\"3\" fill=\"#e11d48\"/><text x=\"34.14\" y=\"123.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"48.14\" y=\"123.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">(0, 2.5)</text></svg>",
        "caption": "第（3）问情况①：$t=\\dfrac{5}{2}$ 时，$\\triangle POQ\\sim\\triangle AOB$（$PQ\\parallel AB$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "$\\triangle POQ$（红色虚线 $PQ$，$PO=5$，$OQ=2.5$，满足 $\\dfrac{5}{10}=\\dfrac{2.5}{5}$）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 245.24\"><polygon points=\"96.14,186.17 149.1,186.17 96.14,80.25\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"186.17\" x2=\"398\" y2=\"186.17\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"96.14\" y1=\"223.24\" x2=\"96.14\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,186.17 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M96.14,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"360.93\" y1=\"186.17\" x2=\"96.14\" y2=\"53.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.1\" y1=\"186.17\" x2=\"96.14\" y2=\"80.25\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"104.14\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"96.14\" cy=\"186.17\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"80.14\" y=\"202.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"360.93\" cy=\"186.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336.93\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"348.93\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(10, 0)</text><circle cx=\"96.14\" cy=\"53.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.14\" y=\"51.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"56.14\" y=\"51.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">(0, 5)</text><circle cx=\"149.1\" cy=\"186.17\" r=\"3\" fill=\"#2563eb\"/><text x=\"133.1\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><text x=\"145.1\" y=\"204.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(2, 0)</text><circle cx=\"96.14\" cy=\"80.25\" r=\"3\" fill=\"#2563eb\"/><text x=\"44.14\" y=\"90.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text><text x=\"58.14\" y=\"90.25\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">(0, 4)</text></svg>",
        "caption": "第（3）问情况②：$t=1$ 时，$\\triangle POQ\\sim\\triangle BOA$",
        "legend": [
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle POQ$（蓝色虚线 $PQ$，$PO=2$，$OQ=4$，满足 $\\dfrac{2}{5}=\\dfrac{4}{10}$）"
          }
        ]
      }
    ],
    "check": "检验第（2）问：$t=2$ 时 $PO=4$，$OQ=3$，$S_{\\triangle POQ}=6$，$25-6=19$；$t=3$ 时 $PO=6$，$OQ=2$，$S_{\\triangle POQ}=6$，$25-6=19$。检验第（3）问：$t=\\dfrac{5}{2}$ 时两直角边为 $5$ 和 $2.5$，比值为 $2:1$；$t=1$ 时两直角边为 $2$ 和 $4$，比值为 $1:2$；都与 $\\triangle AOB$ 的两直角边 $10$ 和 $5$ 对应成比例。",
    "pitfalls": [
      "第（1）问把 $OQ$ 错写成 $t$，忘记点 $Q$ 是从点 $B$ 出发走向点 $O$。",
      "第（3）问只算 $PQ\\parallel AB$ 这一种情况（$t=\\dfrac{5}{2}$），漏掉直角边交叉对应的 $t=1$。"
    ],
    "summary": "动点相似问题看到文字“与……相似”就要分类讨论：先固定相等的角（如直角），再把夹这个角的两条边按正对和交叉对各列一次比例式。"
  },
  "25": {
    "answer": "（1）$75$，$4\\sqrt{3}$；（2）$4\\sqrt{13}$",
    "knowledge": [
      {
        "name": "作平行线构造“8 字形”相似",
        "content": "题目给出一条线段上两段的比（如 $BO:OD=1:3$）时，过其中一个端点作另一条已知线段的平行线，就能构造出“8 字形”相似三角形，把已知的线段比转化到其他边上。"
      },
      {
        "name": "含 $30^\\circ$ 角的直角三角形性质",
        "content": "在直角三角形中，如果一个锐角等于 $30^\\circ$，那么它所对的直角边等于斜边的一半。结合勾股定理，只要知道任意一条边就能求出其余两条边。"
      },
      {
        "name": "等腰三角形的判定（等角对等边）",
        "content": "如果一个三角形有两个角相等，那么这两个角所对的边也相等。算出两个角都是 $75^\\circ$ 时，马上得到两条边相等。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle BAO=30^\\circ$，$\\angle OAC=75^\\circ$，$AO=3\\sqrt{3}$，$BO:CO=1:3$",
        "m": "第（1）问中，利用 $BD\\parallel AC$ 把 $BO:CO=1:3$ 传给 $OD:OA$，再结合 $30^\\circ$ 和 $75^\\circ$ 得到等腰三角形 $ABD$。",
        "at": [
          [
            1,
            "$\\therefore\\angle ADB=\\angle OAC=75^\\circ$"
          ],
          [
            2,
            "$\\therefore\\dfrac{OD}{OA}=\\dfrac{BO}{CO}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "q": "过点 $B$ 作 $BD\\parallel AC$，交 $AO$ 的延长线于点 $D$",
        "m": "这就是第（2）问要仿照的辅助线思路：过点 $B$ 作平行线构造“8 字形”相似。",
        "at": [
          [
            3,
            "仿照第（1）问的思路，过点 $B$ 作 $BE\\parallel AD$，交 $AC$ 于点 $E$"
          ]
        ]
      },
      {
        "q": "$AC\\perp AD$，$AO=3\\sqrt{3}$",
        "m": "过点 $B$ 作 $BE\\parallel AD$ 后，既能把直角 $\\angle OAD=90^\\circ$ 传成 $\\angle AEB=90^\\circ$，又能由 $AO=3\\sqrt{3}$ 算出 $OE$ 和 $AE$。",
        "at": [
          [
            3,
            "$\\because OA=3\\sqrt{3}$，$\\therefore OE=\\dfrac{1}{3}\\times3\\sqrt{3}=\\sqrt{3}$"
          ],
          [
            4,
            "$\\because AC\\perp AD$，$\\therefore\\angle OAD=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle ABC=\\angle ACB=75^\\circ$",
        "m": "由等角对等边得 $AB=AC$，由三角形内角和得 $\\angle BAC=30^\\circ$，正好在直角三角形 $ABE$ 里用含 $30^\\circ$ 角的性质。",
        "at": [
          [
            4,
            "$\\because\\angle ABC=\\angle ACB=75^\\circ$"
          ]
        ]
      },
      {
        "q": "$BO:OD=1:3$",
        "m": "在对角线 $BD$ 上给出两段的比，作 $BE\\parallel AD$ 构成“8 字形”相似后，可把 $1:3$ 传给 $OE:OA$ 和 $BE:AD$。",
        "at": [
          [
            3,
            "$\\therefore\\dfrac{OE}{OA}=\\dfrac{BE}{AD}=\\dfrac{BO}{OD}=\\dfrac{1}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $DC$ 的长",
        "m": "$DC$ 是直角三角形 $ADC$ 的斜边，求出两条直角边 $AC$ 和 $AD$ 后用勾股定理即可。"
      }
    ],
    "idea": "第（1）问由 $BD\\parallel AC$ 得内错角 $\\angle ADB=75^\\circ$ 和 $\\triangle BOD\\sim\\triangle COA$，算出 $AD=4\\sqrt{3}$，再由等角对等边得 $AB=AD$。第（2）问仿照这一思路，过点 $B$ 作 $BE\\parallel AD$ 交 $AC$ 于点 $E$，由 $\\triangle BOE\\sim\\triangle DOA$ 算出 $AE=4\\sqrt{3}$ 并得 $AD=3BE$、$\\angle AEB=90^\\circ$，在含 $30^\\circ$ 角的直角三角形 $ABE$ 中算出 $BE=4$、$AB=8$，从而得到 $AC=8$、$AD=12$，最后在直角三角形 $ADC$ 中用勾股定理求 $DC$。",
    "steps": [
      {
        "title": "（1）求 $\\angle ADB$ 的度数",
        "work": [
          "$\\because BD\\parallel AC$（已知作法）",
          "$\\therefore\\angle ADB=\\angle OAC=75^\\circ$（两直线平行，内错角相等）"
        ],
        "why": "$AO$ 的延长线交 $BD$ 于 $D$，直线 $AD$ 截平行线 $BD$ 和 $AC$，得到相等的内错角。"
      },
      {
        "title": "（1）证明 $AB=AD$，用相似求 $AB$",
        "work": [
          "在 $\\triangle ABD$ 中，$\\angle BAD=\\angle BAO=30^\\circ$，$\\angle ADB=75^\\circ$",
          "$\\therefore\\angle ABD=180^\\circ-30^\\circ-75^\\circ=75^\\circ$（三角形内角和定理）",
          "$\\therefore\\angle ABD=\\angle ADB$",
          "$\\therefore AB=AD$（等角对等边）",
          "$\\because BD\\parallel AC$",
          "$\\therefore\\angle DBO=\\angle ACO$，$\\angle BDO=\\angle CAO$（两直线平行，内错角相等）",
          "$\\therefore\\triangle BOD\\sim\\triangle COA$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{OD}{OA}=\\dfrac{BO}{CO}=\\dfrac{1}{3}$（相似三角形的对应边成比例）",
          "$\\because OA=3\\sqrt{3}$，$\\therefore OD=\\dfrac{1}{3}\\times3\\sqrt{3}=\\sqrt{3}$",
          "$\\therefore AD=AO+OD=3\\sqrt{3}+\\sqrt{3}=4\\sqrt{3}$",
          "$\\therefore AB=AD=4\\sqrt{3}$"
        ],
        "why": "先发现 $\\triangle ABD$ 是等腰三角形，把求腰 $AB$ 转化成求 $AD=AO+OD$，再用“8 字形”相似求出 $OD$。"
      },
      {
        "title": "（2）作辅助线 $BE\\parallel AD$，证 $\\triangle BOE\\sim\\triangle DOA$",
        "work": [
          "仿照第（1）问的思路，过点 $B$ 作 $BE\\parallel AD$，交 $AC$ 于点 $E$（图中红色虚线）",
          "$\\because BE\\parallel AD$",
          "$\\therefore\\angle OBE=\\angle ODA$，$\\angle OEB=\\angle OAD$（两直线平行，内错角相等）",
          "$\\therefore\\triangle BOE\\sim\\triangle DOA$（两角分别相等的两个三角形相似，图中橙色与蓝色三角形）",
          "$\\therefore\\dfrac{OE}{OA}=\\dfrac{BE}{AD}=\\dfrac{BO}{OD}=\\dfrac{1}{3}$（相似三角形的对应边成比例）",
          "$\\because OA=3\\sqrt{3}$，$\\therefore OE=\\dfrac{1}{3}\\times3\\sqrt{3}=\\sqrt{3}$",
          "$\\therefore AE=AO+OE=3\\sqrt{3}+\\sqrt{3}=4\\sqrt{3}$（点 $B$ 与点 $D$ 分别在直线 $AC$ 两侧，故点 $O$ 在线段 $AE$ 上）"
        ],
        "why": "已知 $BO:OD=1:3$ 在对角线 $BD$ 上，过端点 $B$ 作边 $AD$ 的平行线，正好把 $1:3$ 传到 $AC$ 边上求出 $AE$，同时建立 $BE$ 与 $AD$ 的 $1:3$ 关系。"
      },
      {
        "title": "（2）在直角三角形 $ABE$ 中求 $BE$、$AC$ 和 $AD$",
        "work": [
          "$\\because AC\\perp AD$，$\\therefore\\angle OAD=90^\\circ$（垂直的定义）",
          "$\\because\\angle OEB=\\angle OAD$（第 3 步已证），$\\therefore\\angle OEB=90^\\circ$，即 $\\angle AEB=90^\\circ$（图中红色直角符号）",
          "在 $\\triangle ABC$ 中，$\\because\\angle ABC=\\angle ACB=75^\\circ$",
          "$\\therefore AB=AC$（等角对等边）",
          "$\\angle BAC=180^\\circ-75^\\circ-75^\\circ=30^\\circ$（三角形内角和定理），即 $\\angle BAE=30^\\circ$（图中绿色角弧）",
          "在直角三角形 $ABE$ 中，$\\angle AEB=90^\\circ$，$\\angle BAE=30^\\circ$",
          "$\\therefore AB=2BE$（在直角三角形中，如果一个锐角等于 $30^\\circ$，那么它所对的直角边等于斜边的一半）",
          "设 $BE=x$（$x>0$），则 $AB=2x$",
          "由勾股定理得 $BE^2+AE^2=AB^2$",
          "$x^2+(4\\sqrt{3})^2=(2x)^2$（代入 $BE=x$，$AE=4\\sqrt{3}$，$AB=2x$）",
          "$x^2+48=4x^2$",
          "$3x^2=48$（移项、合并）",
          "$x^2=16$（两边同除以 $3$）",
          "$x=4$（$x>0$，取正数）",
          "$\\therefore BE=4$，$AB=2\\times4=8$",
          "$\\therefore AC=AB=8$（且 $AE=4\\sqrt{3}<8=AC$，点 $E$ 确在线段 $OC$ 上）",
          "由第 3 步 $\\dfrac{BE}{AD}=\\dfrac{1}{3}$，得 $AD=3BE=3\\times4=12$"
        ],
        "why": "直角三角形 $ABE$ 里有 $30^\\circ$ 角和已知直角边 $AE=4\\sqrt{3}$，设 $BE=x$、$AB=2x$ 用勾股定理就能一次算出 $BE$ 和 $AB$，进而同时拿到 $AC$ 和 $AD$。"
      },
      {
        "title": "（2）在直角三角形 $ADC$ 中用勾股定理求 $DC$",
        "work": [
          "$\\because AC\\perp AD$，$\\therefore\\angle DAC=90^\\circ$",
          "在直角三角形 $ADC$ 中，$AD=12$，$AC=8$",
          "$\\therefore DC=\\sqrt{AD^2+AC^2}=\\sqrt{12^2+8^2}=\\sqrt{144+64}=\\sqrt{208}=4\\sqrt{13}$（勾股定理；$208=16\\times13$）"
        ],
        "why": "$\\triangle ADC$ 两条直角边 $AD$ 和 $AC$ 都已经求出，直接用勾股定理算斜边 $DC$。"
      }
    ],
    "crux": 3,
    "end": [
      5,
      "$\\therefore DC=\\sqrt{AD^2+AC^2}=\\sqrt{12^2+8^2}=\\sqrt{144+64}=\\sqrt{208}=4\\sqrt{13}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 255.83\"><polygon points=\"36.51,179.29 130.07,156.98 123.43,194.62\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"410.74,90.04 130.07,156.98 149.98,44.07\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"149.98,44.07 36.51,179.29 119.33,217.91 410.74,90.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"149.98\" y1=\"44.07\" x2=\"119.33\" y2=\"217.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"36.51\" y1=\"179.29\" x2=\"410.74\" y2=\"90.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"36.51\" y1=\"179.29\" x2=\"123.43\" y2=\"194.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"159.83,45.8 158.09,55.65 148.24,53.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"114.57,193.05 116.13,184.19 125,185.75\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M145.12,71.64 A28,28 0 0,1 131.98,65.51\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"149.98\" cy=\"44.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.98\" y=\"34.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"36.51\" cy=\"179.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"18.51\" y=\"183.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"119.33\" cy=\"217.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"113.33\" y=\"235.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"410.74\" cy=\"90.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"418.74\" y=\"94.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"130.07\" cy=\"156.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"109.07\" y=\"151.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"123.43\" cy=\"194.62\" r=\"3\" fill=\"#e11d48\"/><text x=\"134.43\" y=\"203.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
        "caption": "第（2）问：过点 $B$ 作 $BE\\parallel AD$ 交 $AC$ 于点 $E$，构造 $\\triangle BOE\\sim\\triangle DOA$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $BE\\parallel AD$，交 $AC$ 于点 $E$，得 $\\angle AEB=90^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle BOE$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle DOA$，与 $\\triangle BOE$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "$\\angle BAE=30^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问受第（1）问图 2 的方向影响，盲目去作 $BC$ 的平行线，反而用不上 $AC\\perp AD$ 和 $BO:OD=1:3$；应盯住已知比例 $BO:OD$，过端点 $B$ 作 $AD$ 的平行线。",
      "在直角三角形 $ABE$ 中把 $AE=4\\sqrt{3}$ 误当成斜边或 $30^\\circ$ 所对的直角边，$30^\\circ$ 对的是 $BE$，$AE$ 是 $60^\\circ$ 所对的直角边。",
      "化简 $\\sqrt{208}$ 时算错，把 $208$ 拆成 $16\\times13$ 即可开出 $4\\sqrt{13}$。"
    ],
    "summary": "压轴探究题“类比思路”：第（1）问用“过比例线段端点作平行线构造 8 字形相似”，第（2）问就照搬这一作法，把已知比例和垂直、$30^\\circ$ 角串成一条线。"
  }
}
};
